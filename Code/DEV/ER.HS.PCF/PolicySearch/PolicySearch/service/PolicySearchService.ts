import { CONFIG } from "../constants/config";
import { LABELS } from "../constants/labels";
import { OPERATOR } from "../constants/operator";
import { IInputs } from "../generated/ManifestTypes";
import { MESSAGES } from "../constants/messages";
import { formatDate, isValidGUID } from "../utility/utility";
import { ENTITIES, ENTITY_NAME } from "../constants/entity";
import { IPolicyRecord, IPolicyFilters, PolicyEntityDefination } from "../componentproperties/IPolicySearch";

export class PolicySearchService {

    private entityName = ENTITY_NAME.POLICY;
    _context: ComponentFramework.Context<IInputs>;

    constructor(context: ComponentFramework.Context<IInputs>) {
        this._context = context;
    }

    public async GetPolicyRecords(filters: IPolicyFilters): Promise<IPolicyRecord[]> {

        const fetchXml = this.buildPolicyFetchXML(filters);
        const plicyList = await this.fetchPolicyRecords(fetchXml);
        return plicyList;
    }

    private async fetchPolicyRecords(fetchXml: string): Promise<IPolicyRecord[]> {

        try {
            const encodedFetchXML = encodeURIComponent(fetchXml);
            const response = await this._context.webAPI.retrieveMultipleRecords(this.entityName, `?fetchXml=${encodedFetchXML}`);
            const policyRecords: IPolicyRecord[] = this.mapEntityToPolicyRecord(response.entities as PolicyEntityDefination[]);
            return policyRecords;

        } catch (error) {
            console.log(MESSAGES.fetchPolicyErrorMessage, error);
            return []
        }
    }

    private buildPolicyFetchXML(filters: IPolicyFilters): string {

        const carrier = isValidGUID(filters.carrier)
            ? this.createFilterConditionString(ENTITIES.HSL_POLICY.Er_commissioncarrierid, OPERATOR.Equal, filters.carrier)
            : filters.carrier?.length > 0
                ? this.createFilterConditionString(ENTITIES.HSL_POLICY.Er_commissioncarrieridname, OPERATOR.Equal, filters.carrier)
                : '';

        const validPolicyNumber = filters.policy ? `${filters.policy}%` : '';
        const policyNumber = this.createFilterConditionString(ENTITIES.HSL_POLICY.Hsl_policynumber, OPERATOR.Like, validPolicyNumber);
        const insured = this.createFiltersConditionString([ENTITIES.HSL_POLICY.Er_insuredname, ENTITIES.HSL_POLICY.Hsl_groupidname], OPERATOR.Like, `${this.replaceAsteriksWithPercent(filters.insured) ?? ''}%`);
        const agency = this.createFilterConditionString(ENTITIES.HSL_POLICY.Er_agencyidname, OPERATOR.Like, `${this.replaceAsteriksWithPercent(filters.agency) ?? ''}%`);
        const lineOfCoverageCondition = this.createConditionString(ENTITIES.HSL_POLICY.Er_lineofcoveragecode, filters.insuranceType);
        const effectivedate = this.createFiltersConditionString([ENTITIES.HSL_POLICY.Hsl_effectivedate, ENTITIES.HSL_POLICY.Er_newbusinesseffectivedate], `${OPERATOR.OnOrAfter}`, `${formatDate(filters.createdOn)}`);
        const branch = this.createFilterConditionString(ENTITIES.HSL_POLICY.Er_branch, OPERATOR.Equal, filters.branch ?? '');
        const stateCondition = this.createConditionString(ENTITIES.HSL_POLICY.Er_stateid, filters.states);
        const officeCondition = this.createConditionString(ENTITIES.HSL_POLICY.Er_officeid, filters.offices);
        const statecode = this.createFilterConditionString(ENTITIES.HSL_POLICY.Statecode, OPERATOR.Equal, '0');
        const lastpaidto = filters.paymentStatus == LABELS.unpaid.toLowerCase()
            ? `<condition attribute="${ENTITIES.HSL_POLICY.Er_lastpaidto}" operator=${OPERATOR.Null} />`
            : '';

        const fetchXml = CONFIG.FETCHXML.HSL_POLICY_FILTER_TEMPLATE
            .replace('{resultsize}', filters.policySearchConfiguration?.resultsize?.toString() || "")
            .replace('{entityName}', this.entityName)
            .replace('{customFilters}', `
                ${carrier}
                ${policyNumber}
                ${insured}
                ${agency}
                ${lineOfCoverageCondition}
                ${effectivedate}
                ${lastpaidto}
                ${branch}
                ${stateCondition}
                ${officeCondition}
                ${statecode}
            `);
        return fetchXml;
    }

    private createFilterConditionString(attributeName: string, operator: string, value: string): string {

        if (this.isInvalidValue(value))
            return ``;

        return this.prepareFilterCondition(attributeName, operator, value);
    }

    private createFiltersConditionString(attributeNames: string[], operator: string, value: string): string {

        if (this.isInvalidValue(value))
            return ``;

        return `<filter type="or">` +
            attributeNames.map(attributeName => this.prepareFilterCondition(attributeName, operator, value)).join('') +
            `</filter>`;
    }

    private createConditionString(attributeName: string, attributeValues: string[]): string {

        if (attributeValues.includes("select all") || attributeValues.length == 0)
            return ``;

        return `<filter type="or">` +
            attributeValues.map(value => this.prepareFilterCondition(attributeName, OPERATOR.Equal, value)).join('') +
            `</filter>`;;
    }

    private prepareFilterCondition(attributeName: string, operator: string, value: string): string {
        return `<condition attribute="${attributeName}" operator=${operator} value="${this.escapeXML(value)}" />`
    }


    private isInvalidValue(value: string | null | undefined): boolean {
        const invalidValues = new Set(['', '%', 'undefined', null, undefined]);
        return invalidValues.has(value) || !value;
    }

    private escapeXML(value: string): string {
        const stringValue = value !== undefined && value !== null ? String(value) : "";
        return stringValue.replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&apos;');
    }
    private replaceAsteriksWithPercent(value: string) {
        const stringValue = value !== undefined && value !== null ? String(value) : "";
        return stringValue?.replace(/\*/g, '%');
    }
    private mapEntityToPolicyRecord(entities: PolicyEntityDefination[]): IPolicyRecord[] {

        const policies = entities.map(entity => ({
            policyId: entity["hsl_policyid"],
            policyNumber: entity["hsl_policynumber"],
            policyName: entity["hsl_name"],
            insuredName: entity["er_insuredname"],
            effectiveDate: entity["hsl_effectivedate"],
            lastPaidTo: entity["er_lastpaidto"] ?? null,
            caseCoverageId: entity["er_case_cov_id"],
            createdBy: entity["createdby"],
            lineOfCoverageCode: entity["er_lineofcoveragecode"],
            lineOfCoverageCodeName: entity["er_lineofcoveragecode@OData.Community.Display.V1.FormattedValue"],
            newBusinessEffectiveDate: entity["er_newbusinesseffectivedate"],
            branch: entity["er_branch"],
            createdOn: entity["createdon"],
            officeName: entity["offices.er_name"] ?? null,
            officeId: entity["offices.er_officeid"] ?? null,
            stateName: entity["states.hsl_name"] ?? null,
            stateId: entity["states.hsl_stateid"] ?? null,
            agencyAccountId: entity["agency.accountid"] ?? null,
            agencyName: entity["agency.name"] ?? null,
            groupAccountId: entity["group.accountid"] ?? null,
            groupName: entity["group.name"] ?? null,
            carrierAccountId: entity["carrier.accountid"] ?? null,
            carrierName: entity["carrier.name"] ?? null,
            createdByUserId: entity["createdbyuser.systemuserid"] ?? null,
            createdByUserFullName: entity["createdbyuser.fullname"] ?? null,
            insurerAccountId: entity["insurred.accountid"] ?? null,
            insurerName: entity["insurred.name"] ?? null,
        }));

        return policies;
    }
}
import { LABELS } from "../constants/labels";
import { CONFIG } from "../constants/config";
import { IInputs } from "../generated/ManifestTypes";
import { MESSAGES } from "../constants/messages";
import { OPERATOR } from "../constants/operator";
import { ENTITIES, ENTITY_NAME } from "../constants/entity";
import { AccountType } from "../constants/enum";
import { IAccountRecord, ISearchFilters, ISearchRecord, IPolicyEntityDefination, IFlowQueueRespone, IFlowQueueRequest } from "../componentproperties/ICometAccountSearch";

export class CometAccountSearchService {

    private entityName = ENTITY_NAME.POLICY;
    _context: ComponentFramework.Context<IInputs>;

    constructor(context: ComponentFramework.Context<IInputs>) {
        this._context = context;
    }

    public async GetAccountDetails(accountId: string): Promise<IAccountRecord> {

        let accountRecord: IAccountRecord = { accountName: '', cometAccountNumber: '', branch: "", street: "", city: "", stateName: "", stateId: "", zip: "", sic: "", accountType: 0, employerGroupName: "", division: "" };

        try {
            if (accountId) {
                const accountFileds = `?$select=${ENTITIES.ACCOUNT.AccountName},${ENTITIES.ACCOUNT.CometAccountNumber}, ${ENTITIES.ACCOUNT.Street},${ENTITIES.ACCOUNT.City}, 
                                                ${ENTITIES.ACCOUNT.Branch}, ${ENTITIES.ACCOUNT.State}, ${ENTITIES.ACCOUNT.Zip}, ${ENTITIES.ACCOUNT.Sic},
                                                ${ENTITIES.ACCOUNT.AccountType},${ENTITIES.ACCOUNT.EmployerGroupName}`;

                await this._context.webAPI.retrieveRecord(ENTITY_NAME.ACCOUNT, accountId, accountFileds).then(
                    (result) => {
                        accountRecord = {
                            accountName: result[ENTITIES.ACCOUNT.AccountName],
                            cometAccountNumber: result[ENTITIES.ACCOUNT.CometAccountNumber],
                            street: result[ENTITIES.ACCOUNT.Street],
                            city: result[ENTITIES.ACCOUNT.City],
                            stateName: result[ENTITIES.ACCOUNT.StateName],
                            stateId: result[ENTITIES.ACCOUNT.State],
                            zip: result[ENTITIES.ACCOUNT.Zip],
                            sic: result[ENTITIES.ACCOUNT.Sic],
                            branch: result[ENTITIES.ACCOUNT.Branch],
                            accountType: result[ENTITIES.ACCOUNT.AccountType],
                            employerGroupName: result[ENTITIES.ACCOUNT.EmployerGroupName],
                            division: result[ENTITIES.ACCOUNT.Division]
                        }
                        return accountRecord;
                    },
                    (error) => {
                        console.log(error.message);
                    }
                );
            }
        } catch (error) {
            console.log(error);
        }
        return accountRecord;
    }

    public async GetPolicyRecords(filters: ISearchFilters): Promise<ISearchRecord[]> {

        const fetchXml = this.buildPolicyFetchXML(filters);
        const plicyList = await this.fetchPolicyRecords(fetchXml);
        return plicyList;
    }

    private async fetchPolicyRecords(fetchXml: string): Promise<ISearchRecord[]> {

        try {
            const encodedFetchXML = encodeURIComponent(fetchXml);
            const response = await this._context.webAPI.retrieveMultipleRecords(this.entityName, `?fetchXml=${encodedFetchXML}`);
            const policyRecords: ISearchRecord[] = this.mapEntityToPolicyRecord(response.entities as IPolicyEntityDefination[]);
            return policyRecords;

        } catch (error) {
            console.log(MESSAGES.fetchPolicyErrorMessage, error);
            return []
        }
    }

    private buildPolicyFetchXML(filters: ISearchFilters): string {

        const cometAccountNumber = this.accountNumberFilterConditionString('', ENTITIES.ACCOUNT.CometAccountNumber, OPERATOR.Equal, `${filters.cometAccountNumber ?? ''}`);
        const branch = this.accountNumberFilterConditionString('', ENTITIES.HSL_POLICY.Er_branch, OPERATOR.Equal, `${filters.branch ?? ''}`);
        const accountName = this.accountFilterConditionString(`${this.replaceAsteriskAndQuestionMark(filters.accountName) ?? ''}%`, filters.accountType);
        const accountType = this.accountTypeFilterConditionString(filters.accountType);
        const street = this.createFilterConditionString(ENTITY_NAME.ACCOUNT, ENTITIES.ACCOUNT.Street, OPERATOR.Like, `%${this.replaceAsteriskAndQuestionMark(filters.street) ?? ''}%`);
        const city = this.createFilterConditionString(ENTITY_NAME.ACCOUNT, ENTITIES.ACCOUNT.City, OPERATOR.Like, `%${this.replaceAsteriskAndQuestionMark(filters.city) ?? ''}%`);
        const zip = this.createFilterConditionString(ENTITY_NAME.ACCOUNT, ENTITIES.ACCOUNT.Zip, OPERATOR.Like, `${this.replaceAsteriskAndQuestionMark(filters.zip) ?? ''}%`);
        const sic = this.createFilterConditionString(ENTITY_NAME.ACCOUNT, ENTITIES.ACCOUNT.Sic, OPERATOR.Like, `${this.replaceAsteriskAndQuestionMark(filters.sic) ?? ''}%`);
        const states = this.createStateFilterConditionString(ENTITY_NAME.ACCOUNT, ENTITIES.ACCOUNT.StateId, filters.states);

        const fetchXml = CONFIG.FETCHXML.HSL_POLICY_FILTER_TEMPLATE
            .replace('{resultsize}', filters.searchConfiguration?.resultSize?.toString() || "")
            .replace('{entityName}', this.entityName)
            .replace('{customFilters}', `${cometAccountNumber} ${accountType} ${branch} ${accountName} ${street} ${city} ${zip} ${sic} ${states}`);
        return fetchXml;
    }

    private createFilterConditionString(entityName: string, attributeName: string, operator: string, value: string): string {

        if (this.isInvalidValue(value))
            return ``;

        const conditionWithValue = this.prepareFilterCondition(entityName, attributeName, operator, value);
        const sconditionWithNull = this.prepareNullFilterCondition(entityName, attributeName, OPERATOR.Null);
        return this.groupFilterConditions([conditionWithValue, sconditionWithNull]);
    }

    private createStateFilterConditionString(entityName: string, attributeName: string, attributeValues: string[]): string {

        if (!attributeValues || (attributeValues.includes("select all") || attributeValues.length == 0))
            return ``;

        const accountState = this.prepareFilterCondition(entityName, attributeName, OPERATOR.Equal, attributeValues[0]);
        const policyState = this.prepareFilterCondition('', ENTITIES.HSL_POLICY.Er_stateid, OPERATOR.Equal, attributeValues[0]);
        return this.groupFilterConditions([accountState, policyState]);
    }

    private accountFilterConditionString(value: string, accountType: number): string {

        if (this.isInvalidValue(value))
            return ``;

        const accountNameFiled = accountType == AccountType.EmployerGroup ? ENTITIES.ACCOUNT.EmployerGroupName : ENTITIES.ACCOUNT.AccountName
        const groupOrName = this.prepareFilterCondition(ENTITY_NAME.ACCOUNT, accountNameFiled, OPERATOR.Like, value);
        const insuredName = this.prepareFilterCondition('', ENTITIES.HSL_POLICY.Er_insuredname, OPERATOR.Like, value);
        return this.groupFilterConditions([groupOrName, insuredName]);
    }

    private accountTypeFilterConditionString(accountType: AccountType): string {

        if (accountType != AccountType.EmployerGroup && accountType != AccountType.Individual && accountType != AccountType.Medicare) {
            return ``;
        }

        let insuredTypeConditon = '';
        let accountTypeConditon = '';

        if (accountType == AccountType.EmployerGroup) {
            insuredTypeConditon = this.prepareFilterCondition(ENTITY_NAME.HSL_LINEOFBUSINESSES, ENTITIES.HSL_LINEOFBUSINESSES.Er_InsuredType, OPERATOR.Equal, accountType.toString());
            accountTypeConditon = this.prepareFilterCondition(ENTITY_NAME.ACCOUNT, ENTITIES.ACCOUNT.AccountType, OPERATOR.Equal, accountType.toString());
        }
        else if (accountType == AccountType.Individual || accountType == AccountType.Medicare) {
            insuredTypeConditon = this.prepareAccountTypeFilterCondition(ENTITY_NAME.HSL_LINEOFBUSINESSES, ENTITIES.HSL_LINEOFBUSINESSES.Er_InsuredType, OPERATOR.In);
            accountTypeConditon = this.prepareAccountTypeFilterCondition(ENTITY_NAME.ACCOUNT, ENTITIES.ACCOUNT.AccountType, OPERATOR.In);
        }

        return this.groupFilterConditions([insuredTypeConditon, accountTypeConditon]);
    }

    private accountNumberFilterConditionString(entityName: string, attributeName: string, operator: string, value: string): string {

        if (this.isInvalidValue(value))
            return ``;

        return this.prepareFilterCondition(entityName, attributeName, operator, value);
    }

    private prepareFilterCondition(entityName: string, attributeName: string, operator: string, value: string): string {
        const entityNameClause = entityName ? `entityname='${entityName}'` : ''
        return `<condition ${entityNameClause} attribute="${attributeName}" operator=${operator} value="${this.escapeXML(value)}" />`
    }

    private prepareAccountTypeFilterCondition(entityName: string, attributeName: string, operator: string): string {
        const entityNameClause = entityName ? `entityname='${entityName}'` : ''
        return `<condition ${entityNameClause} attribute="${attributeName}" operator=${operator} >`
            + '<value>' + AccountType.Individual.toString() + '</value>'
            + '<value>' + AccountType.Medicare.toString() + '</value>'
            + '</condition>';
    }

    private prepareNullFilterCondition(entityName: string, attributeName: string, operator: string): string {
        const entityNameClause = entityName ? `entityname="account"` : ''
        return `<condition ${entityNameClause} attribute="${attributeName}" operator=${operator} />`
    }

    private groupFilterConditions(conditions: string[]): string {
        return `<filter type="or">` +
            conditions.map(condition => condition).join('') +
            `</filter>`;;
    }

    private isInvalidValue(value: string | null | undefined): boolean {
        const invalidValues = new Set(['', '%', '%%', '% %', 'undefined', null, undefined]);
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

    private replaceAsteriskAndQuestionMark(value: string) {
        const stringValue = value != null ? String(value) : "";
        return stringValue
            .replace(/\*/g, '%')
            .replace(/\?/g, '_');
    }

    private mapEntityToPolicyRecord(entities: IPolicyEntityDefination[]): ISearchRecord[] {

        const policies = entities.map(entity => ({
            policyId: entity["hsl_policyid"],
            policyNumber: entity["hsl_policynumber"],
            policyName: entity["hsl_name"],
            branch: entity["er_branch"],
            branchname: entity["er_cometbranchname"],
            accountNumber: entity["er_acct_num"],
            insuredName: entity["er_insuredname"],
            originationDate: entity["er_originationdate"],
            caseCoverageId: entity["er_case_cov_id"],
            erStatus: entity["er_status"],
            accountType: entity["account.er_accounttypechoice"],
            statusCode: entity["statuscode"],
            statusCodeName: entity["statuscodename"],
            officeName: entity["offices.er_name"] ?? null,
            officeId: entity["offices.er_officeid"] ?? null,
            accountStateName: entity["accountstate.hsl_abbreviation"] ?? null,
            accountStateId: entity["account.hsl_stateid"] ?? null,
            policyStateName: entity["policystate.hsl_abbreviation"] ?? null,
            policyStateId: entity["_er_stateid_value"] ?? null,
            agencyAccountId: entity["agency.accountid"] ?? null,
            agencyName: entity["agency.name"] ?? null,
            groupAccountId: entity["group.accountid"] ?? null,
            groupName: entity["account.er_employergroupname"] ?? null,
            lineOfBusinessId: entity["lineofbusiness.hsl_lineofbusinessid"] ?? null,
            lineOfBusinessIdName: entity["lineofbusiness.hsl_name"] ?? null,
            accountId: entity["account.accountid"] ?? null,
            accountName: entity["account.name"] ?? null,
            street: entity["account.address1_line1"] ?? null,
            street2: entity["account.address1_line2"] ?? null,
            street3: entity["account.address1_line3"] ?? null,
            city: entity["account.address1_city"] ?? null,
            zip: entity["account.address1_postalcode"] ?? null,
            sic: entity["account.sic"] ?? null,
            insuredCarrier: entity["carrier.name"] ?? null,
            insuredCarrierId: entity["carrier.accountid"] ?? null,
        }));

        return policies;
    }


    public async GetFlowQueueRecordStatus(accountId: string): Promise<IFlowQueueRespone> {

        const flowQueueRecord: IFlowQueueRespone = {
            flowqueueid: null, entityid: null, errormeesage: "", flowsignature: "", endtime: null, request: "", response: null, statecode: 0, statuscode: 0, statuscodename: ''
        }

        const selectColumns = `?$select=${ENTITIES.ER_FLOWQUEUE.ER_EndTime},${ENTITIES.ER_FLOWQUEUE.ER_EntityId_Value} ,${ENTITIES.ER_FLOWQUEUE.ER_ErrorMeesage},
                                        ${ENTITIES.ER_FLOWQUEUE.ER_FlowSignature},${ENTITIES.ER_FLOWQUEUE.ER_Response},${ENTITIES.ER_FLOWQUEUE.Statecode},
                                        ${ENTITIES.ER_FLOWQUEUE.Statuscode}&$filter=${ENTITIES.ER_FLOWQUEUE.ER_EntityId_Value} eq ${accountId} and ${ENTITIES.ER_FLOWQUEUE.ER_FlowSignature} eq '${LABELS.flowSignature}' 
                                        &$orderby=${ENTITIES.ER_FLOWQUEUE.Modifiedon} desc&$top=1`;

        try {

            const results = await this._context.webAPI.retrieveMultipleRecords(ENTITY_NAME.ER_FLOWQUEUE, selectColumns);

            if (results.entities.length > 0) {
                flowQueueRecord.flowqueueid = results.entities[0].er_flowqueueid;
                flowQueueRecord.endtime = results.entities[0].er_endtime;
                flowQueueRecord.entityid = results.entities[0]._er_entityid_value;
                flowQueueRecord.errormeesage = results.entities[0].er_errormeesage;
                flowQueueRecord.flowsignature = results.entities[0].er_flowsignature;
                flowQueueRecord.response = JSON.parse(results.entities[0].er_response ?? null);
                flowQueueRecord.statecode = results.entities[0].statecode;
                flowQueueRecord.statuscode = results.entities[0].statuscode;
                flowQueueRecord.statuscodename = results.entities[0]['statuscode@OData.Community.Display.V1.FormattedValue']
            }
        } catch (error) {
            console.log(error);
        }
        return flowQueueRecord;
    }

    public async CreateFlowQueueEntry(accountId: string): Promise<string> {
        let er_flowqueueid = '';
        const record: IFlowQueueRequest = {
            er_errormeesage: "",
            er_flowsignature: LABELS.flowSignature,
            er_endtime: null,
            er_request: `{'accountid':'${accountId}'}`,
            er_response: "",
            statecode: 0,
            statuscode: 1,
            "er_EntityId_account@odata.bind": `/${ENTITY_NAME.ACCOUNTS}(${accountId})`,
        };

        await this._context.webAPI.createRecord(ENTITY_NAME.ER_FLOWQUEUE, record).then(
            (result) => {
                er_flowqueueid = result.id;
                return er_flowqueueid;
            },
            (error) => {
                console.log(error.message);
            }
        );
        return er_flowqueueid;
    }

}

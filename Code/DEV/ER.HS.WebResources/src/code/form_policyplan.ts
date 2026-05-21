import EventContext = Xrm.Events.EventContext;
import { convertToEdmDate, displayAlert } from "./common";

interface IPolicyRecord {
    groupSizeCode: number | null;
    policyId: string | null;
    fundingTypecode: string | null;
    stateId: string | null;
    state_code: string | null;
    insuranceCarrierId: string | null;
    effectiveDate: Date | null;
    eligibleemployees: number | null;
}

const FIELD = {
    er_policyid: 'er_policyid',
    er_planid: 'er_planid',
    er_fundingtypecode: 'er_fundingtypecode',
    er_groupsizecode: 'er_groupsizecode',
    er_stateid: 'er_stateid',
    er_insurancecarrierid: 'er_insurancecarrierid',
    hsl_effectivedate: 'hsl_effectivedate',
    er_insurancecarrierid_value: '_er_insurancecarrierid_value',
    er_stateid_value: '_er_stateid_value',
    er_StateId: 'er_StateId',
    er_statecode: 'er_statecode',
    hsl_policyid: 'hsl_policyid',
    er_eligibleemployees: 'er_eligibleemployees'
}

const ENTITY = {
    hsl_policy: 'hsl_policy',
    hsl_plan: 'hsl_plan'
}

const MESSAGES = {
    ok: 'Ok',
    planFilterErrorTitle: 'Filter Plans',
    planFilterError: 'Failed to filter the plan :',
    policyRetrieveErrorTitle: 'Retrieve policy details',
    policyRetrieveError: 'Failed to retrieve policy details',
}
const LABELS = {
    viewId: "{00000000-0000-0000-0000-000000000001}",
    viewName: "Policy Plan Lookup View"
}
export function onLoad(context: EventContext) {
    const formContext = context.getFormContext();
    formContext.getAttribute(FIELD.er_policyid).addOnChange(filterPlanLookupFromPolicy);
    filterPlanLookupFromPolicy(context);
}

async function getPolicyDetails(context: EventContext): Promise<IPolicyRecord | null> {
    try {
        const formContext = context.getFormContext();
        const policy = formContext.getAttribute(FIELD.er_policyid).getValue() as any;
        if (policy) {
            const policyId = policy[0].id.replace(/[{}]/g, "");
            const result = await Xrm.WebApi.retrieveRecord(
                ENTITY.hsl_policy,
                policyId,
                `?$select=${FIELD.hsl_policyid},${FIELD.hsl_effectivedate},${FIELD.er_fundingtypecode},${FIELD.er_groupsizecode},${FIELD.er_insurancecarrierid_value},${FIELD.er_stateid_value},${FIELD.er_eligibleemployees}&$expand=${FIELD.er_StateId}($select=${FIELD.er_statecode})`
            );

            const policyRecord: IPolicyRecord = {
                policyId: policyId,
                effectiveDate: result[FIELD.hsl_effectivedate],
                fundingTypecode: result[FIELD.er_fundingtypecode],
                groupSizeCode: result[FIELD.er_groupsizecode],
                insuranceCarrierId: result[FIELD.er_insurancecarrierid_value],
                stateId: result[FIELD.er_stateid_value],
                state_code: result[FIELD.er_StateId] != null ? result[FIELD.er_StateId][FIELD.er_statecode] : null,
                eligibleemployees: result[FIELD.er_eligibleemployees],
            };

            return policyRecord;
        }
    } catch (error) {
        displayAlert(MESSAGES.policyRetrieveErrorTitle, MESSAGES.policyRetrieveError + error?.message, MESSAGES.ok);
    }
}


async function filterPlanLookupFromPolicy(context: any,) {
    const formContext = context.getFormContext();
    const planLookupControl = formContext.getControl(FIELD.er_planid);

    try {
        const policyRecord = await getPolicyDetails(context);

        const viewId = LABELS.viewId
        const entityName = ENTITY.hsl_plan;
        const viewDisplayName = LABELS.viewName;

        if (policyRecord === null || policyRecord === void 0 ? void 0 : policyRecord.policyId) {

            let fetchXMLFilter = `<filter type="and">`;

            if (policyRecord.state_code)
                fetchXMLFilter += `<condition attribute="er_states_code" operator="contain-values">
                            <value>${policyRecord.state_code}</value></condition>`

            if (policyRecord.insuranceCarrierId)
                fetchXMLFilter += `<condition attribute='er_carrierid' operator="eq" value='${policyRecord.insuranceCarrierId}'></condition>`;


            if (policyRecord.fundingTypecode)
                fetchXMLFilter += `<condition attribute='er_fundingtypecode' operator="eq" value='${policyRecord.fundingTypecode}'></condition>`;


            if (policyRecord.effectiveDate) {

                fetchXMLFilter += `<filter type="and">`;
                fetchXMLFilter += `<condition attribute='er_effectivedatestart' operator="on-or-before" value='${policyRecord.effectiveDate}'></condition>`;
                fetchXMLFilter += `<condition attribute='er_effectivedateend' operator="on-or-after" value='${policyRecord.effectiveDate}'></condition>`;
                fetchXMLFilter += `</filter>`;
            }

            if (policyRecord.eligibleemployees !== null) {
                fetchXMLFilter += `<filter type="and">`;
                fetchXMLFilter += `<condition attribute='er_mingroupsize' operator="le" value='${policyRecord.eligibleemployees}'></condition>`;
                fetchXMLFilter += `<condition attribute='er_maxgroupsize' operator="ge" value='${policyRecord.eligibleemployees}'></condition>`;
                fetchXMLFilter += `</filter>`;
            }

            fetchXMLFilter += `</filter>`;

            const fetchXml =
                `<fetch version="1.0" mapping="logical" savedqueryid="6aa7df2c-2056-4124-8bcc-d29843865cf0" returntotalrecordcount="true" page="1" count="25" no-lock="false">
                    <entity name="hsl_plan">
                        <attribute name="statecode" />
                        <attribute name="hsl_planid" />
                        <attribute name="hsl_name" />
                        <attribute name="er_carrierid" />
                        <attribute name="er_fundingtypecode" />
                        <attribute name="er_effectivedatestart" />
                        <attribute name="er_effectivedateend" />
                        <attribute name="er_mingroupsize" />
                        <attribute name="er_maxgroupsize" />
                        <filter type="and">
                        <condition attribute="statecode" operator="eq" value="0" />
                        </filter>
                        <attribute name="er_carrierid" />
                        <attribute name="hsl_plannumber" />
                        ${fetchXMLFilter}
                        <order attribute="hsl_name" descending="false" />
                    </entity>
                </fetch>`;

            const layoutXml =
                "<grid name='resultset' object='1' select='1' icon='1' preview='1'>" +
                "<row name='result' id='hsl_planid'>" +
                "<cell name='hsl_name' width='150' />" +
                "<cell name='er_stateid' width='50' />" +
                "<cell name='er_carrierid' width='150' />" +
                "<cell name='er_fundingtypecode' width='70' />" +
                "<cell name='er_effectivedatestart' width='100' />" +
                "<cell name='er_effectivedateend' width='100' />" +
                "<cell name='er_mingroupsize' width='100' />" +
                "<cell name='er_maxgroupsize' width='100' />" +
                "</row>" +
                "</grid>";

            planLookupControl.addCustomView(viewId, entityName, viewDisplayName, fetchXml, layoutXml, true);
        }
    }
    catch (error) {
        displayAlert(MESSAGES.planFilterErrorTitle, MESSAGES.planFilterError + error?.message, MESSAGES.ok);
    }
}
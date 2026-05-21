import { promises } from "dns";
import EventContext = Xrm.Events.EventContext;
import { displayAlert, showAlert, refreshGrid, displayAlertPromise } from "./common";

interface Agents {
    er_agentid: string | null,
    er_accountid: string | null,
}


interface BrokerOfRecordRequest {
    er_brokerId: string | null,
    er_policyid: string | null,
    er_DepartmentId: string | null,
    er_AgencyId: string | null,
    er_AccountExecutiveId: string | null,
    er_ncsrequestid: string | null,
    er_groupid: string | null,
    er_acct_num: string | null,
    er_insuredname: string | null,
    er_officeid: string | null,
    group_name: string | null,
    group_acc_num: string | null,
}


interface BrokerOfRecordRequestAgent {
    er_brokerId: string | null,
    er_brokerofrecordrequestagentid: string | null,
    er_CommissionsId: string;
    er_AgentId: string;
    er_AgentRole: number;
    er_IsReplacingAgent: boolean;
    er_CommissionType: number;
    er_EffectiveDate: Date;
    er_name: string | null,
    er_cometid: string | null,
    er_agent_cov_comm_id: string | null

}


const FIELDS = {
    er_policyid: "er_policyid",
    er_AccountExecutive_value: "_er_accountexecutiveid_value",
    er_AccountExecutiveId: "er_accountexecutiveid",
    er_Agency_value: "_er_agencyid_value",
    er_AgencyId: "er_agencyid",
    er_accountid_value: '_er_accountid_value',
    er_brokerofrecordrequestagentid: 'er_brokerofrecordrequestagentid',
    er_BrokerOfRecordRequestid_value: '_er_BrokerOfRecordRequestid_value',
    er_IsPrimary: 'er_isprimary',
    er_agentrole: 'er_agentrole',
    er_agentid: 'er_agentid',
    er_departmentid_value: '_er_departmentid_value',
    er_ncsrequestid: 'er_ncsrequestid',
    er_policyid_value: '_er_policyid_value',
    er_agentid_value: '_er_agentid_value',
    er_commissiontype: 'er_commissiontype',
    er_effectivedate: 'er_effectivedate',
    er_commissionid_value: '_er_commissionid_value',
    er_commissionsid: 'er_commissionsid',
    er_isreplacingagent: 'er_isreplacingagent',
    er_name: 'er_name',
    er_agent_cov_comm_id: 'commission.er_agent_cov_comm_id',
    er_cometid: 'agent.er_cometid',
    statecode: 'statecode',
    er_officeid: 'er_officeid',
    er_groupid: 'er_groupid',
    er_officeid_value: '_er_officeid_value',
    er_groupid_value: '_er_groupid_value',
    er_acct_num: 'er_acct_num',
    er_insuredname: 'er_insuredname',
    er_BrokerOfRecordRequestId: 'er_BrokerOfRecordRequestId',
    er_nonpay: 'er_nonpay'
}

const FIELDS_ACCOUNT = {
    er_currentbroker: "er_currentbroker",
    er_officeid: 'er_officeid',
    name: 'name',
    er_acct_num: 'er_acct_num'
}
const ODATABINDKEYS = {
    er_AgentId: "er_AgentId@odata.bind",
    er_BrokerOfRecordRequestId: "er_BrokerOfRecordRequestId@odata.bind",
    er_commissionid: 'er_CommissionId@odata.bind'
}

const ENTITIES = {
    er_agent: 'er_agent',
    er_brokerofrecordrequest: 'er_brokerofrecordrequest',
    er_brokerofrecordrequests: 'er_brokerofrecordrequests',
    er_brokerofrecordrequestagent: 'er_brokerofrecordrequestagent',
    er_agents: 'er_agents',
    hsl_policy: 'hsl_policy',
    environmentvariablevalue: 'environmentvariablevalue',
    account: 'account',
    er_commissions: 'er_commissions',
    er_commissionses: 'er_commissionses'
}

const AGENTROLES = {
    broker: 1,
    accountExecutive: 2
}

const MESSAGES = {
    borRequestAgentTitle: 'Broker Of Record Request Agent',
    borRequestAgentMessage: 'Broker Of Record Request Agent update :',
    ok: 'OK',
    commissionCaseTitle: 'Commission Case',
    commissionCaseMEssage: 'Effective Date on the Broker of Record Request Agent is prior to the Last Paid To date on the policy. Hence, a commission case will be created.',
    sendToNCSRequestTitle: "Send Policy to NCS Validation",
    sendToNCSURLMissing: 'Send NCS Request URL is not avaialble',
    flowErrorMessage: "Error triggering flow: ",
    sendToNCSRequestMessage: `The Broker of Record(BOR) Request is being sent to NCS.  You should see the NCS Request Id in a few minutes. If the NCS Request Id doesn't appear, please contact your CRM Administrator`,
    accountExecutiveRequiredMessage: 'BOR Account Executive is required.',
    policyRequiredMessage: 'BOR Policy is required.',
    departmentRequiredMessage: 'BOR Department is required.',
    ncsrequestRequiredMessage: 'There is already an active NCS Request for this BOR.',
    agencyRequiredMessage: 'BOR Agency is required.',
    brokerAgentsRequiredMessage: 'At least one Broker Of Record Request Agent is required.',
    brokerAgentCommissionsRequiredMessage: 'Agent commission is required.',
    brokerAgentRequiredMessage: 'Agent is required.',
    brokerAgentRoleRequiredMessage: 'Agent role is required.',
    brokerAgentCommissionTypeRequiredMessage: 'Agent commission type is required.',
    brokerAgentEffectiveDateRequiredMessage: 'Agent effective date is required.',
    brokerAgentCometIdRequiredMessage: 'BOR Agent -> Er_Agent -> Comet id is required.',
    replacingAgentRequiredMessage: 'Requires at least one agent to be replaced.',

    accNumNotMatched: 'The Comet Account # {acc_er_acct_num} on \'{account_name}\' doesn\'t match the Comet Account # on the Policy {policy_er_Acct_num}.',
    accNumMissingOnGroup: '\'{account_name}\' doesn\'t have a Comet Account # and will be assign to {policy_er_Acct_num} \'{policy_er_InsuredName}\'. Are you sure to continue?.',
    accNumNoGroup: 'After the BOR Request is processed, a new account for {policy_er_Acct_num} \'{policy_er_InsuredName}\' will be created. Are you sure to continue?.'
}


const FETCHXML = {
    AGENCY_TEMPLATE:
        `<fetch>
                <entity name="er_agent">
                    <attribute name="er_agentid" />
                    <attribute name="er_name" />
                    <attribute name="er_cometid" />
                    <attribute name="er_accountid" />
                    <filter type="and">
                        <condition attribute="statecode" operator="eq" value="0" />
                        <condition attribute="er_cometid" operator="not-null" />
                        <condition attribute="er_agenttype" operator="eq" value="122210002" />
                    </filter>
                    <link-entity name="er_account_er_agent" from="er_agentid" to="er_agentid" link-type="inner" alias="related">
                    <filter>
                        <condition attribute="accountid" operator="eq" value="{accountId}" />
                    </filter>
                    </link-entity>
                </entity>
            </fetch>`,
    IMPLICIT_AGENCY_TEMPLATE: `<fetch>
                <entity name="er_agent">
                     <attribute name="er_agentid" />
                    <attribute name="er_name" />
                    <attribute name="er_cometid" />
                    <attribute name="er_accountid" />
                    <filter type="or">
                        <condition attribute="er_accountid" operator="eq" value="{accountId}" />
                        <condition entityname="parent" attribute="accountid" operator="eq" value="{accountId}" />
                        <condition entityname="grandparent" attribute="accountid" operator="eq" value="{accountId}" />
                        <condition entityname="greatgrandparent" attribute="accountid" operator="eq" value="{accountId}" />
                    </filter>
                    <filter>
                         <condition attribute="statecode" operator="eq" value="0" />
                    </filter>
                    <link-entity name="account" from="accountid" to="er_accountid" link-type="outer" alias="child">
                         <attribute name="name" />
                    <link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="parent">
                        <attribute name="name" />
                        <link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="grandparent">
                        <attribute name="name" />
                        <link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="greatgrandparent">
                            <attribute name="name" />
                        </link-entity>
                        </link-entity>
                    </link-entity>
                    </link-entity>
                </entity>
                </fetch>`,
    SYSTEMUSER_TEMPLATE:
        `<fetch>
                <entity name="er_agent">
                    <attribute name="er_agentid" />
                    <attribute name="er_name" />
                    <attribute name="er_cometid" />
                    <filter type="and">
                        <condition attribute="statecode" operator="eq" value="0" />
                        <condition attribute="er_cometid" operator="not-null" />
                        <condition attribute="er_agenttype" operator="eq" value="122210001" />
                        <filter type="or">
                            <condition attribute="er_teamoruserid" operator="eq" value="{sytemUserId}" />
                        </filter>
                    </filter>
                </entity>
            </fetch>`,
    ENVIRONMENTVARIABLE_TEPLATE:
        `<fetch>
            <entity name="environmentvariablevalue">
                <attribute name="environmentvariablevalueid" />
                <attribute name="value" />
                <link-entity name="environmentvariabledefinition" from="environmentvariabledefinitionid" to="environmentvariabledefinitionid" link-type="inner" alias="ab">
                <filter type="and">
                    <condition attribute="schemaname" operator="eq" value="{variable_name}" />
                </filter>
                </link-entity>
            </entity>
        </fetch>`,
    BROKERAGENTS_TEMPLATE:
        `<fetch>
            <entity name="er_brokerofrecordrequestagent">
                <attribute name="er_agentid" />
                <attribute name="er_agentrole" />
                <attribute name="er_brokerofrecordrequestagentid" />
                <attribute name="er_commissionid" />
                <attribute name="er_commissiontype" />
                <attribute name="er_effectivedate" />
                <attribute name="er_isprimary" />
                <attribute name="er_isreplacingagent" />
                <attribute name="er_name" />
                <attribute name="er_BrokerOfRecordRequestid" />
                <filter>
                    <condition attribute="er_BrokerOfRecordRequestid" operator="eq" value="{brokerId}" />
                    <condition attribute="statecode" operator="eq" value="0" />
                </filter>
                <link-entity name="er_commissions" from="er_commissionsid" to="er_commissionid" link-type="outer" alias="commission">
                    <attribute name="er_agent_cov_comm_id" />
                </link-entity>
                <link-entity name="er_agent" from="er_agentid" to="er_agentid" link-type="outer" alias="agent">
                    <attribute name="er_cometid" />
                </link-entity>
            </entity>
        </fetch>`,
    COMMISSIONS_TEMPLATE: `<fetch>
            <entity name='er_commissions'>
                <attribute name='er_agentrole' />
                <attribute name='er_commissionsid' />
                <attribute name='er_commissiontype' />
                <attribute name='er_isprimary' />
                <attribute name='er_nonpay' />
                {filterXml}
            </entity>
            </fetch>`
}

const CONFIG = {
    environmentVariables: {
        sendPolicyToNCS: 'er_SendBORRequestToNCSTrigger',
    },
    HttpRequestParameters: {
        Method: 'POST',
        ContentType: "Content-Type",
        ApplicationType: "application/json"
    },
    EmptyGuid: '00000000-0000-0000-0000-000000000000'
}
const FORM = {
    Agents_SubGrid: "agents"
}

export function onLoad(context: EventContext) {
    const formContext = context.getFormContext();
    formContext.getAttribute(FIELDS.er_AgencyId).addOnChange(onAgencyChange);
    formContext.getAttribute(FIELDS.er_AccountExecutiveId).addOnChange(onAccountExecutiveChange);
    const groupFilterHandler = new GroupLookupHandler(context);
    groupFilterHandler.filterGroupLookup();
}

async function onAgencyChange(executionContext) {
    await UpdateAgency(executionContext, AGENTROLES.broker);
}

async function onAccountExecutiveChange(executionContext) {
    await UpdateAgency(executionContext, AGENTROLES.accountExecutive);
}

async function UpdateAgency(executionContext: Xrm.Events.EventContext, agentrole: number) {

    try {

        const formContext = executionContext.getFormContext();
        const borRequestid = formContext.data.entity.getId().replace(/[{}]/g, "");
        const agency = formContext.getAttribute(FIELDS.er_AgencyId).getValue();
        const accountExecutive = formContext.getAttribute(FIELDS.er_AccountExecutiveId).getValue();
        let agencyOrUserId = null;

        //Skip this if AccountExecutive or Agency changes on new BOR Request form.
        if (borRequestid) {

            if (agentrole == AGENTROLES.broker)
                agencyOrUserId = agency ? agency[0]?.id.replace(/[{}]/g, "") : null;
            else
                agencyOrUserId = accountExecutive ? accountExecutive[0]?.id.replace(/[{}]/g, "") : null;

            let errorMessages: string[] = [];

            await saveIfDirtyForm(formContext);
            let er_agents = agencyOrUserId ? await getERAgents(agencyOrUserId, agentrole) : null;

            const selectQuery = `?$select=${FIELDS.er_brokerofrecordrequestagentid}&$filter=(${FIELDS.er_BrokerOfRecordRequestid_value} eq ${borRequestid} and ${FIELDS.er_IsPrimary} eq true and ${FIELDS.er_agentrole} eq ${agentrole})`;

            await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.er_brokerofrecordrequestagent, selectQuery).then(
                async (results) => {
                    if (results?.entities.length == 0 && agencyOrUserId) {

                        createBORAgent(formContext, agentrole, er_agents);

                    }
                    else {
                        for (let borRequestAgent of results.entities) {

                            const borRequestAgentid = borRequestAgent[FIELDS.er_brokerofrecordrequestagentid];

                            let record = {
                                er_isreplacingagent: true
                            };

                            record[ODATABINDKEYS.er_AgentId] = null;

                            if (er_agents && er_agents.length == 1) {
                                record[ODATABINDKEYS.er_AgentId] = `/${ENTITIES.er_agents}(${er_agents[0].er_agentid})`;
                            }

                            await Xrm.WebApi.updateRecord(ENTITIES.er_brokerofrecordrequestagent, borRequestAgentid, record).then(
                                (result) => {
                                    console.log(result.id);
                                    refreshGrid(formContext, FORM.Agents_SubGrid);
                                },
                                (error) => {
                                    let message = error?.message ? error.message : error;
                                    if (!errorMessages.includes(message)) {
                                        errorMessages.push(message);
                                    }
                                }
                            );
                        }
                    }
                },
                (error) => {
                    displayAlert(MESSAGES.borRequestAgentTitle, MESSAGES.borRequestAgentMessage + error.message, MESSAGES.ok);
                }
            );

            if (errorMessages?.length > 0) {
                displayAlert(MESSAGES.borRequestAgentTitle, errorMessages.reverse().join('\n'), MESSAGES.ok);
            }
        }
    } catch (error) {
        displayAlert(MESSAGES.borRequestAgentTitle, MESSAGES.borRequestAgentMessage + error.message, MESSAGES.ok);
    }
}

async function createBORAgent(formContext, agentrole, er_agents) {

    let errorMessages: string[] = [];
    const borRequestid = formContext.data.entity.getId().replace(/[{}]/g, "");
    const policy = formContext.getAttribute(FIELDS.er_policyid)?.getValue();
    const policyid = policy[0].id.replace(/[{}]/g, '');
    const filterXml = ` <filter>
                        <condition attribute='er_policyid' operator='eq' value='${policyid}' />
                        <condition attribute='er_isprimary' operator='eq' value='1' />
                        <condition attribute='er_agentrole' operator='eq' value='${agentrole}' />
                    </filter>`

    const fetchXml = FETCHXML.COMMISSIONS_TEMPLATE.replace('{filterXml}', filterXml);

    const result = await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.er_commissions, `?fetchXml=${encodeURIComponent(fetchXml)}`)
    if (result && result.entities.length > 0) {
        const record = {
            er_isprimary: true,
            er_agentrole: result.entities[0][FIELDS.er_agentrole],
            er_nonpay: result.entities[0][FIELDS.er_nonpay],
            er_commissiontype: result.entities[0][FIELDS.er_commissiontype],
            er_isreplacingagent: true
        }

        record[ODATABINDKEYS.er_BrokerOfRecordRequestId] = `/${ENTITIES.er_brokerofrecordrequests}(${borRequestid})`
        record[ODATABINDKEYS.er_commissionid] = `/${ENTITIES.er_commissionses}(${result.entities[0][FIELDS.er_commissionsid]})`

        record[ODATABINDKEYS.er_AgentId] = null;

        if (er_agents && er_agents.length == 1) {
            record[ODATABINDKEYS.er_AgentId] = `/${ENTITIES.er_agents}(${er_agents[0].er_agentid})`;
        }


        await Xrm.WebApi.createRecord(ENTITIES.er_brokerofrecordrequestagent, record).then(
            (result) => {
                console.log(result.id);
                refreshGrid(formContext, FORM.Agents_SubGrid);
            },
            (error) => {
                let message = error?.message ? error.message : error;
                if (!errorMessages.includes(message)) {
                    errorMessages.push(message);
                }
            }
        );

        if (errorMessages?.length > 0) {
            displayAlert(MESSAGES.borRequestAgentTitle, errorMessages.reverse().join('\n'), MESSAGES.ok);
        }
    }
}

async function saveIfDirtyForm(formContext: Xrm.FormContext) {
    try {
        if (formContext.data?.entity?.getIsDirty()) {
            await formContext.data.save().then(() => {
                console.log('saved');
            });
        }
    } catch (error) {
        console.log(error.message);
    }
}


async function getERAgents(accountId: string, agentrole: number): Promise<Agents[]> {

    let agents: Agents[] = [];
    let fetchXml: string
    let results: any
    if (agentrole == AGENTROLES.broker) {

        fetchXml = FETCHXML.AGENCY_TEMPLATE.replace(/{accountId}/g, accountId);

        results = await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.er_agent, `?fetchXml=${encodeURIComponent(fetchXml)}`);

        if (results.entities.length == 0) {
            fetchXml = FETCHXML.IMPLICIT_AGENCY_TEMPLATE.replace(/{accountId}/g, accountId);
            results = await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.er_agent, `?fetchXml=${encodeURIComponent(fetchXml)}`);
        }

    }
    else {
        fetchXml = FETCHXML.SYSTEMUSER_TEMPLATE.replace(/{sytemUserId}/g, accountId);
        results = await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.er_agent, `?fetchXml=${encodeURIComponent(fetchXml)}`)
    }

    for (let agent of results.entities) {
        agents.push({
            er_agentid: agent[FIELDS.er_agentid],
            er_accountid: agent[FIELDS.er_accountid_value]
        })
    }


    return agents;
}

export async function EnableSendToNCStButton(formContext): Promise<boolean> {

    if (formContext.ui.getFormType() == 2) {
        const er_ncsrequestid = formContext.getAttribute(FIELDS.er_ncsrequestid).getValue();
        const statecode = formContext.getAttribute(FIELDS.statecode).getValue();

        if (!er_ncsrequestid && statecode == 0)
            return true;
    }
    return false;
}

export async function sendToNCS(formContext): Promise<void> {
    processSendToNCSRequest(formContext);

}

async function processSendToNCSRequest(formContext) {


    try {
        let policyId, policyRec;
        const borRequestid = formContext.data.entity.getId().replace(/[{}]/g, "");
        const policy = formContext.getAttribute(FIELDS.er_policyid)?.getValue();
        if (policy) {
            policyId = policy[0].id.replace(/[{}]/g, '');

            policyRec = await Xrm.WebApi.retrieveRecord(ENTITIES.hsl_policy, policyId, `?$select=er_lastpaidto&$filter=(hsl_policyid eq ${policyId})`)
        }

        if (borRequestid) {
            await saveIfDirtyForm(formContext);
            const service = new BrokerOfRecordService(borRequestid);
            await service.RetrieveBORRequest();
            await service.RetieveBORRequestAgents();
            const validationMessages = service.ValidateBORRequestAndAgents();

            const validationMessagesForAccNum = service.ValidateBORRequestGroupAccNum();

            const hasAgents = service.IsCreateCommissionCase(policyRec);


            if (validationMessages?.length > 0) {
                displayAlert(MESSAGES.sendToNCSRequestTitle, validationMessages.join('\n'), MESSAGES.ok);
            }
            else if (validationMessagesForAccNum.accNumNotMatched) {
                displayAlert(MESSAGES.sendToNCSRequestTitle, validationMessagesForAccNum.accNumNotMatched, MESSAGES.ok);
            }
            else if (validationMessagesForAccNum.accNumMissingOnGroup || validationMessagesForAccNum.accNumNoGroup) {
                const confimStatus = await displayAlertPromise(MESSAGES.sendToNCSRequestTitle, validationMessagesForAccNum.accNumMissingOnGroup ?? validationMessagesForAccNum.accNumNoGroup, MESSAGES.ok)
                if (confimStatus.confirmed) {

                    await service.TriggerNCSRequestFlow(formContext, hasAgents);
                }
            }
            else {

                await service.TriggerNCSRequestFlow(formContext, hasAgents);
            }
        }

    } catch (error) {
        displayAlert(MESSAGES.sendToNCSRequestTitle, error.message, MESSAGES.ok);
    }
}

class BrokerOfRecordService {

    private borRequest: BrokerOfRecordRequest | null = null;
    private borAgents: BrokerOfRecordRequestAgent[] = [];
    private borRequestid: string = "";

    constructor(BorRequestid: string) {
        this.borRequestid = BorRequestid;
    }

    async RetrieveBORRequest(): Promise<void> {

        const brokerSelectQuery = `?$select=${FIELDS.er_AccountExecutive_value},${FIELDS.er_Agency_value},${FIELDS.er_departmentid_value},${FIELDS.er_ncsrequestid},${FIELDS.er_policyid_value},${FIELDS.er_groupid_value},${FIELDS.er_officeid_value},${FIELDS.er_acct_num},${FIELDS.er_insuredname}&$expand=${FIELDS.er_groupid}($select=${FIELDS_ACCOUNT.er_acct_num},${FIELDS_ACCOUNT.name})`;
        const result = await Xrm.WebApi.retrieveRecord(ENTITIES.er_brokerofrecordrequest, this.borRequestid, brokerSelectQuery);
        if (result) {
            this.borRequest = {
                er_brokerId: this.borRequestid,
                er_policyid: result[FIELDS.er_policyid_value],
                er_DepartmentId: result[FIELDS.er_departmentid_value] || null,
                er_AgencyId: result[FIELDS.er_Agency_value] || null,
                er_AccountExecutiveId: result[FIELDS.er_AccountExecutive_value] || null,
                er_ncsrequestid: result[FIELDS.er_ncsrequestid] || null,
                er_groupid: result[FIELDS.er_groupid_value] || null,
                er_officeid: result[FIELDS.er_officeid_value] || null,
                er_acct_num: result[FIELDS.er_acct_num] || null,
                er_insuredname: result[FIELDS.er_insuredname] || null,
                group_name: result[FIELDS.er_groupid]?.[FIELDS_ACCOUNT.name] ?? null,
                group_acc_num: result[FIELDS.er_groupid]?.[FIELDS_ACCOUNT.er_acct_num] || null
            };
        }
    }

    async RetieveBORRequestAgents(): Promise<void> {

        const fetchXml = FETCHXML.BROKERAGENTS_TEMPLATE.replace('{brokerId}', this.borRequestid);
        const encodedFetch = encodeURIComponent(fetchXml);
        const records = await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.er_brokerofrecordrequestagent, `?fetchXml=${encodedFetch}`);

        if (records.entities.length > 0) {

            this.borAgents = records.entities.map((result) => ({
                er_brokerId: this.borRequestid,
                er_brokerofrecordrequestagentid: result[FIELDS.er_brokerofrecordrequestagentid],
                er_name: result[FIELDS.er_name],
                er_CommissionsId: result[FIELDS.er_commissionid_value],
                er_AgentId: result[FIELDS.er_agentid_value],
                er_AgentRole: result[FIELDS.er_agentrole],
                er_IsReplacingAgent: result[FIELDS.er_isreplacingagent],
                er_CommissionType: result[FIELDS.er_commissiontype],
                er_EffectiveDate: result[FIELDS.er_effectivedate] ? new Date(result[FIELDS.er_effectivedate]) : null,
                er_cometid: result[FIELDS.er_cometid],
                er_agent_cov_comm_id: result[FIELDS.er_agent_cov_comm_id],
            }));
        }
    }

    IsCreateCommissionCase(policyRec): boolean {
        let hasAgents = false
        if (policyRec.er_lastpaidto)
            hasAgents = this.borAgents?.some(agent => agent?.er_EffectiveDate?.toISOString() <= new Date(policyRec.er_lastpaidto).toISOString() && agent.er_IsReplacingAgent);
        return hasAgents;
    }

    ValidateBORRequestAndAgents(): string[] {

        const invalidFields: string[] = [];

        const brokerValidations: { [key: string]: string | null } = {
            policyRequiredMessage: this.borRequest.er_policyid,
            departmentRequiredMessage: this.borRequest.er_DepartmentId,
            agencyRequiredMessage: this.borRequest.er_AgencyId,
            //accountExecutiveRequiredMessage: this.borRequest.er_AccountExecutiveId
        };

        if (this.borRequest.er_ncsrequestid)
            invalidFields.push(MESSAGES.ncsrequestRequiredMessage);

        for (const [messageKey, value] of Object.entries(brokerValidations)) {
            if (!value) {
                invalidFields.push(MESSAGES[messageKey as keyof typeof MESSAGES]);
            }
        }

        if (this.borAgents.length == 0)
            invalidFields.push(MESSAGES.brokerAgentsRequiredMessage);
        else if (!this.borAgents.find(agent => agent.er_IsReplacingAgent))
            invalidFields.push(MESSAGES.replacingAgentRequiredMessage);
        else {

            for (const agent of this.borAgents) {

                if (!agent.er_CommissionsId)
                    invalidFields.push(agent.er_name + ' : ' + MESSAGES.brokerAgentCommissionsRequiredMessage);

                if (agent.er_IsReplacingAgent) {
                    const agentValidations: { [key: string]: string | number | boolean | Date | null } = {
                        brokerAgentRequiredMessage: agent.er_AgentId,
                        brokerAgentRoleRequiredMessage: agent.er_AgentRole,
                        brokerAgentCommissionTypeRequiredMessage: agent.er_CommissionType,
                        brokerAgentEffectiveDateRequiredMessage: agent.er_EffectiveDate,
                        brokerAgentCometIdRequiredMessage: agent.er_cometid,
                    };

                    for (const [messageKey, value] of Object.entries(agentValidations)) {
                        if (!value) {
                            invalidFields.push(agent.er_name + ' : ' + MESSAGES[messageKey as keyof typeof MESSAGES]);
                        }
                    }
                }
            }
        }

        return invalidFields;
    }

    ValidateBORRequestGroupAccNum(): { [key: string]: string | null } {

        const accNumValidations: { [key: string]: string | null } = {
            accNumNotMatched: null,
            accNumMissingOnGroup: null,
            accNumNoGroup: null,
        }
        if (this.borRequest.er_acct_num && this.borRequest.group_acc_num && this.borRequest.er_acct_num != this.borRequest.group_acc_num) {
            const accNumNotMatchedMsg = MESSAGES.accNumNotMatched.replace('{acc_er_acct_num}', this.borRequest.group_acc_num).replace('{account_name}', this.borRequest.group_name?.toUpperCase().trim()).replace('{policy_er_Acct_num}', this.borRequest.er_acct_num);
            accNumValidations.accNumNotMatched = accNumNotMatchedMsg;
        }
        else if (this.borRequest.er_groupid && !this.borRequest.group_acc_num) {
            const accNumMissingOnGroupmsg = MESSAGES.accNumMissingOnGroup.replace('{account_name}', this.borRequest.group_name?.toUpperCase().trim()).replace('{policy_er_Acct_num}', this.borRequest.er_acct_num).replace('{policy_er_InsuredName}', this.borRequest.er_insuredname?.toUpperCase().trim());
            accNumValidations.accNumMissingOnGroup = accNumMissingOnGroupmsg;
        }
        else if (!this.borRequest.er_groupid) {
            const accNumNoGroupMsg = MESSAGES.accNumNoGroup.replace('{policy_er_Acct_num}', this.borRequest.er_acct_num).replace('{policy_er_InsuredName}', this.borRequest.er_insuredname?.toUpperCase().trim());
            accNumValidations.accNumNoGroup = accNumNoGroupMsg;
        }

        return accNumValidations;
    }

    async TriggerNCSRequestFlow(formContext, createCommission): Promise<void> {

        let policyId;

        let sentAlertMessage;

        if (createCommission)
            sentAlertMessage = MESSAGES.sendToNCSRequestMessage + "\n\n" + MESSAGES.commissionCaseMEssage
        else
            sentAlertMessage = MESSAGES.sendToNCSRequestMessage;

        const flowURL = await this.RetrieveSentToNCSFlowUrl();

        const policy = formContext.getAttribute(FIELDS.er_policyid)?.getValue();
        const ncsrequestid = formContext.getAttribute(FIELDS.er_ncsrequestid)?.getValue()
        if (policy)
            policyId = policy[0].id.replace(/[{}]/g, '');

        if (flowURL) {

            const requestBody = {
                brokerofrecordrequestid: this.borRequest.er_brokerId,
                triggeredby: Xrm.Utility.getGlobalContext().userSettings.userId.replace('{', '').replace('}', ''),
                policyid: policyId,
                createcommission: createCommission
            }

            let request = new XMLHttpRequest();
            request.open(CONFIG.HttpRequestParameters.Method, flowURL, false);
            request.setRequestHeader(CONFIG.HttpRequestParameters.ContentType, CONFIG.HttpRequestParameters.ApplicationType);

            request.onreadystatechange = async () => {
                if (request.readyState === 4) {
                    showAlert(MESSAGES.sendToNCSRequestTitle, sentAlertMessage, MESSAGES.ok)
                        .then(async ({ confirmed, reason }) => {
                            if (confirmed) {
                                formContext.data.refresh().then(() => {
                                    formContext.ui.refreshRibbon(true);
                                });
                            }
                        })
                        .catch(error => {
                            displayAlert(MESSAGES.sendToNCSRequestTitle, error?.message ? error.message : error, MESSAGES.ok);
                        });
                }
                else {
                    displayAlert(MESSAGES.sendToNCSRequestTitle, MESSAGES.flowErrorMessage + request.statusText, MESSAGES.ok);
                }
            };
            request.send(JSON.stringify(requestBody));
        }
        else {
            displayAlert(MESSAGES.sendToNCSRequestTitle, MESSAGES.sendToNCSURLMissing, MESSAGES.ok);
        }
    }

    private async RetrieveSentToNCSFlowUrl(): Promise<string> {

        let flowURL: string;
        const fetchXml = FETCHXML.ENVIRONMENTVARIABLE_TEPLATE.replace('{variable_name}', CONFIG.environmentVariables.sendPolicyToNCS);
        const encodedFetch = encodeURIComponent(fetchXml);

        await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.environmentvariablevalue, `?fetchXml=${encodedFetch}`).then(
            (result) => {
                if (result.entities.length > 0) {
                    flowURL = result.entities[0].value;
                }
            },
            (error) => {
                displayAlert(MESSAGES.sendToNCSRequestTitle, error.message, MESSAGES.ok);
            }
        );

        return flowURL;
    }

}


class GroupLookupHandler {
    private formContext: Xrm.FormContext;
    private searchFilterCondition: string;
    private agencyId: string | null;
    private officeId: string | null;
    constructor(executionContext: Xrm.Events.EventContext) {
        this.formContext = executionContext.getFormContext();
        this.initialize();
    }

    private initialize() {
        const officeControl = this.formContext.getAttribute(FIELDS.er_officeid);
        if (officeControl) {
            officeControl.addOnChange(() => this.filterGroupLookup(true));
        }
        const agencyControl = this.formContext.getAttribute(FIELDS.er_AgencyId);
        if (agencyControl) {
            agencyControl.addOnChange(() => this.filterGroupLookup(true));
        }
    }

    public async filterGroupLookup(isLookupChanged: boolean = false) {
        if (isLookupChanged)
            this.formContext.getAttribute(FIELDS.er_groupid).setValue(null);
        const agency = this.formContext.getAttribute(FIELDS.er_AgencyId)?.getValue();
        const office = this.formContext.getAttribute(FIELDS.er_officeid)?.getValue();
        this.agencyId = null;
        this.officeId = null;
        if (agency)
            this.agencyId = agency[0].id.replace(/[{}}]/g, '');
        if (office)
            this.officeId = office[0].id.replace(/[{}}]/g, '');
        this.setOfficeLookup();
        return;
    }

    private setOfficeLookup() {
        const groupControl = this.formContext.getControl<Xrm.Controls.LookupControl>(FIELDS.er_groupid);
        groupControl.removePreSearch(this.preSearchHandler);

        let conditions = '';

        if (!this.officeId && !this.agencyId) {
            conditions += this.getFilterCondition(FIELDS_ACCOUNT.er_currentbroker, CONFIG.EmptyGuid);
        }
        else {
            if (this.officeId) {
                conditions += this.getFilterCondition(FIELDS_ACCOUNT.er_officeid, this.officeId);
            }
            if (this.agencyId) {
                conditions += this.getFilterCondition(FIELDS_ACCOUNT.er_currentbroker, this.agencyId);
            }
        }
        //Included type-Emp group/Individual/medicare
        this.searchFilterCondition = `<filter type="and"><condition attribute="er_accounttypechoice" operator="in"><value>4</value><value>5</value><value>6</value></condition><filter type="and"> ${conditions}</filter></filter>`
        groupControl.addPreSearch(this.preSearchHandler);
    }

    private preSearchHandler = () => {
        const groupControl = this.formContext.getControl<Xrm.Controls.LookupControl>(FIELDS.er_groupid);
        groupControl.addCustomFilter(this.searchFilterCondition, ENTITIES.account);
    };

    private getFilterCondition(fieldName, fieldValue): string {
        return `<condition attribute='${fieldName}' operator="eq" value="${fieldValue}"></condition>`;
    }
}

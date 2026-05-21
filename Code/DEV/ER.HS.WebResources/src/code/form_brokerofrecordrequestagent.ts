import { exec } from "child_process";
import EventContext = Xrm.Events.EventContext;
import { displayAlert, getValue } from "./common";
import { FIELD } from "./ribbon_callactivity";


interface BrokerOfRecordRequest {
    er_BrokerId: string | null,
    er_AgencyId: string | null,
    er_AccountExecutiveId: string | null,
}

const FIELDS = {
    er_AccountExecutive_value: "_er_accountexecutiveid_value",
    er_AccountExecutiveId: "er_accountexecutiveid",
    er_Agency_value: "_er_agencyid_value",
    er_AgencyId: "er_agencyid",
    er_brokerofrecordrequestid: 'er_BrokerOfRecordRequestid',
    er_brokerofrecordrequestagentid: 'er_brokerofrecordrequestagentid',
    er_BrokerOfRecordRequestid_value: '_er_BrokerOfRecordRequestid_value',
    er_agentrole: 'er_agentrole',
    er_agentid: 'er_agentid',
    er_isprimary: 'er_isprimary',
    er_isreplacingagent: 'er_isreplacingagent',
    er_commissionid: 'er_commissionid',
    er_commissiontype: 'er_commissiontype',
    er_nonpay: 'er_nonpay',
    er_effectivedate: 'er_effectivedate',
    er_expirationdate: 'er_expirationdate',
    er_policy_value: '_er_policyid_value',
    er_commission: {
        er_agentid: 'er_agentid',
        _er_agentid_value: '_er_agentid_value',
        er_agentrole: 'er_agentrole',
        er_commissiontype: 'er_commissiontype',
        er_isprimary: 'er_isprimary',
        er_nonpay: 'er_nonpay'
    }

}
const ENTITIES = {
    er_agent: 'er_agent',
    er_brokerofrecordrequest: 'er_brokerofrecordrequest',
    er_brokerofrecordrequestagent: 'er_brokerofrecordrequestagent',
    er_agents: 'er_agents',
    er_account_er_agent: 'er_account_er_agent',
    er_commissions: 'er_commissions'
}

const AGENTROLES = {
    broker: 1,
    accountExecutive: 2
}
const CONFIG = {
    EXPLICIT_AGENTS_VIEW_ID: '331D2A58-606D-45DD-8BAC-DC6941AFA8A7',
    EXPLICIT_AGENTS_VIEW_NAME: 'Explicit Comet Agents',
    FILTER_COMETAGENT_BY_AGENCY_NO_PRIMARY: `<condition attribute="er_agenttype" operator="eq" value="122210002"/>`,
    FILTER_COMETAGENT_BY_ACCOUNTEXECUTIVE_NO_PRIMARY: `<condition attribute="er_agenttype" operator="eq" value="122210001"/>`,
    FILTER_COMETAGENT_BY_AGENCY: `<condition attribute="er_accountid" operator="eq" value="{agencyId}"/>`,
    FILTER_COMETAGENT_BY_ACCOUNTEXECUTIVE: `<condition attribute="er_teamoruserid" operator="eq" value="{accountExecutiveId}"/>`,
    DEFAULT_RECORD_ID: '00000000-0000-0000-0000-000000000000',
    ADVANCE_SEARCH_VIEWS_FILTER_CONDITION: `
            <filter type="and">
                <condition attribute="statecode" operator="eq" value="0" /> 
                {condition}
            </filter>`,
    VIEW_FETCH_XML: `<fetch>
            <entity name="er_agent">
                 <attribute name="er_name" />
                <attribute name="er_cometid" />
                <attribute name="er_branchname" />
                <attribute name="er_agenttype" />
                <attribute name="er_description" />
                {filterXml}
            </entity>
            </fetch>`,
    EXPLICIT_FETCH_XML: `<fetch>
                        <entity name="er_agent">
                            <attribute name="er_name" />
                            <attribute name="er_cometid" />
                            <attribute name="er_branchname" />
                            <attribute name="er_agenttype" />
                            <attribute name="er_description" />
                             <filter>
                          <condition attribute="statecode" operator="eq" value="0" />
                        </filter>
                            <link-entity name="er_account_er_agent" from="er_agentid" to="er_agentid" intersect="true">
                            <filter>
                                <condition attribute="accountid" operator="eq" value="{agencyId}" />
                            </filter>
                            </link-entity>
                        </entity>
                    </fetch>`,
    IMPLICIT_FETCH_XML: `<fetch>
                    <entity name="er_agent">
                        <attribute name="er_name" />
                            <attribute name="er_cometid" />
                            <attribute name="er_branchname" />
                            <attribute name="er_agenttype" />
                            <attribute name="er_description" />
                        <filter type="or">
                        <condition attribute="er_accountid" operator="eq" value="{agencyId}" />
                        <condition entityname="parent" attribute="accountid" operator="eq" value="{agencyId}" />
                        <condition entityname="grandparent" attribute="accountid" operator="eq" value="{agencyId}" />
                        <condition entityname="greatgrandparent" attribute="accountid" operator="eq" value="{agencyId}" />
                        </filter>
                         <filter>
                          <condition attribute="statecode" operator="eq" value="0" />
                        </filter>
                        <link-entity name="account" from="accountid" to="er_accountid" link-type="outer" alias="child">
                        <link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="parent">
                            <link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="grandparent">
                            <link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="greatgrandparent" />
                            </link-entity>
                        </link-entity>
                        </link-entity>
                    </entity>
                    </fetch>`,
    LAYOUT_XML: `<grid name="resultset" object="11524" jump="er_name" select="1" icon="1" preview="1">
                    <row name="result" id="er_agentid">
                     <cell name="er_name" width="150" />
                    <cell name="er_cometid" width="76" />
                    <cell name="er_agenttype" width="76" />
                    <cell name="er_branchname" width="76" />
                    <cell name="er_description" width="144" />
                    </row>
                </grid>`,
    PLACEHOLDERS: {
        ACCOUNT_EXECUTIVE_ID: '{accountExecutiveId}',
        CONDITION: '{condition}',
        AGENT_ID: '{agencyId}',
        filterXml: '{filterXml}'
    }
}

const MESSAGES = {
    ok: 'OK',
    BORRequestFieldValidationTitle: 'Broker Of Record Request Configuration',
    EmpltyAgencyOnBORRequest: 'Please set Agency on selected Broker Of Record Request.',
    EmpltyAccountExecutiveOnBORRequest: 'Please set Account Executive on selected Broker Of Record Request .',
}

export async function onLoad(context: EventContext) {

    const formContext = context.getFormContext();
    const cometAgent = new CometAgentHandler(context);
    cometAgent.filterCometAgentLookup(true);
    filterCommissionsLookup(formContext);
}

async function filterCommissionsLookup(formContext) {
    const bor = formContext.getAttribute(FIELDS.er_brokerofrecordrequestid)?.getValue();
    const commissionLookup = formContext.getControl(FIELDS.er_commissionid);

    if (bor) {
        const borid = bor[0].id.replace(/[{}]/g, '');

        const result = await Xrm.WebApi.retrieveRecord(ENTITIES.er_brokerofrecordrequest, borid, `?$select=${FIELDS.er_policy_value}`)
        if (result) {
            const filterXml = `<filter>
                               <condition attribute="er_policyid" operator="eq" value="${result[FIELDS.er_policy_value]}" />
                            </filter>`


            if (commissionLookup._customPreSearchHandler) {
                commissionLookup.removePreSearch(commissionLookup._customPreSearchHandler);
            }

            const newHandler = function () {
                commissionLookup.addCustomFilter(filterXml, ENTITIES.er_commissions);
            };

            commissionLookup._customPreSearchHandler = newHandler;

            commissionLookup.addPreSearch(newHandler);


        }
    }
}

class CometAgentHandler {
    private formContext: Xrm.FormContext;
    private advanceSearchFilterCondition: string;
    private agentRoleId: number;
    private isPrimary: number;
    private isReplacingAgent: number;

    constructor(executionContext: Xrm.Events.EventContext) {
        this.formContext = executionContext.getFormContext();
        this.initialize();
    }

    private initialize() {

        const agentRoleControl = this.formContext.getAttribute(FIELDS.er_agentrole);
        const isPrimaryControl = this.formContext.getAttribute(FIELDS.er_isprimary)
        const commissionControl = this.formContext.getAttribute(FIELDS.er_commissionid);

        if (agentRoleControl) {
            agentRoleControl.addOnChange(() => this.filterCometAgentLookup(false));
        }

        if (isPrimaryControl) {
            isPrimaryControl.addOnChange(() => this.filterCometAgentLookup(false));
        }
        if (commissionControl) {
            commissionControl.addOnChange(() => this.onCommissionChange());
        }

        if (this.formContext.ui.getFormType() == 1)
            this.setDetaultValues();
    }

    private setDetaultValues() {

        this.formContext.getAttribute(FIELDS.er_isprimary)?.setValue(false);

        this.formContext.getAttribute(FIELDS.er_agentrole)?.setValue(null);
        this.formContext.getAttribute(FIELDS.er_isreplacingagent)?.setValue(false);
        this.formContext.getAttribute(FIELDS.er_agentid)?.setValue(null);
        this.formContext.getAttribute(FIELDS.er_commissiontype)?.setValue(null);
        this.formContext.getAttribute(FIELDS.er_nonpay)?.setValue(false);
        this.formContext.getAttribute(FIELDS.er_effectivedate)?.setValue(null);
        this.formContext.getAttribute(FIELDS.er_expirationdate)?.setValue(null);

        //lock controls
        this.formContext.getControl<Xrm.Controls.StandardControl>(FIELDS.er_isreplacingagent)?.setDisabled(true);
        this.formContext.getControl<Xrm.Controls.StandardControl>(FIELDS.er_agentid)?.setDisabled(true);
        this.formContext.getControl<Xrm.Controls.StandardControl>(FIELDS.er_commissiontype)?.setDisabled(true);
        this.formContext.getControl<Xrm.Controls.StandardControl>(FIELDS.er_nonpay)?.setDisabled(true);
        this.formContext.getControl<Xrm.Controls.StandardControl>(FIELDS.er_effectivedate)?.setDisabled(true);
        this.formContext.getControl<Xrm.Controls.StandardControl>(FIELDS.er_expirationdate)?.setDisabled(true);

        this.formContext.getAttribute(FIELDS.er_agentid)?.setRequiredLevel('none');
        this.formContext.getAttribute(FIELDS.er_commissiontype)?.setRequiredLevel('none');
        this.formContext.getAttribute(FIELDS.er_effectivedate)?.setRequiredLevel('none');
    }

    private async onCommissionChange() {

        await this.setFieldsByCommission();

        this.filterCometAgentLookup(false);

    }

    private async setFieldsByCommission() {

        const commission = this.formContext.getAttribute(FIELDS.er_commissionid)?.getValue();
        if (commission) {
            const commsionId = commission[0].id.replace(/[{}]/g, '');
            const result = await Xrm.WebApi.retrieveRecord(ENTITIES.er_commissions, commsionId, `?$select=${FIELDS.er_commission._er_agentid_value},${FIELDS.er_commission.er_agentrole},${FIELDS.er_commission.er_commissiontype},${FIELDS.er_commission.er_isprimary},${FIELDS.er_commission.er_nonpay}`);

            if (result) {
                const agent = [{
                    id: result[FIELDS.er_commission._er_agentid_value],
                    name: result[`${FIELDS.er_commission._er_agentid_value}@OData.Community.Display.V1.FormattedValue`],
                    entityType: ENTITIES.er_agent
                }];


                this.formContext.getAttribute(FIELDS.er_isprimary)?.setValue(result[FIELDS.er_commission.er_isprimary]);
                this.formContext.getAttribute(FIELDS.er_agentrole)?.setValue(result[FIELDS.er_commission.er_agentrole]);
                this.formContext.getAttribute(FIELDS.er_isreplacingagent)?.setValue(true);
                this.formContext.getAttribute(FIELDS.er_agentid)?.setValue(agent);
                this.formContext.getAttribute(FIELDS.er_commissiontype)?.setValue(result[FIELDS.er_commission.er_commissiontype]);
                this.formContext.getAttribute(FIELDS.er_nonpay)?.setValue(result[FIELDS.er_commission.er_nonpay]);
            }

            this.formContext.getControl<Xrm.Controls.StandardControl>(FIELDS.er_agentid)?.setDisabled(false);
            this.formContext.getControl<Xrm.Controls.StandardControl>(FIELDS.er_commissiontype)?.setDisabled(false);
            this.formContext.getControl<Xrm.Controls.StandardControl>(FIELDS.er_effectivedate)?.setDisabled(false);
            this.formContext.getControl<Xrm.Controls.StandardControl>(FIELDS.er_nonpay)?.setDisabled(false);
            this.formContext.getControl<Xrm.Controls.StandardControl>(FIELDS.er_expirationdate)?.setDisabled(false);

            this.formContext.getAttribute(FIELDS.er_agentid)?.setRequiredLevel('required');
            this.formContext.getAttribute(FIELDS.er_commissiontype)?.setRequiredLevel('required');
            this.formContext.getAttribute(FIELDS.er_effectivedate)?.setRequiredLevel('required');
        }
        else {
            this.setDetaultValues();
        }
    }

    public async filterCometAgentLookup(isFormLoad: boolean = false) {

        const commission = this.formContext.getAttribute(FIELDS.er_commissionid).getValue();

        if (commission) {
            this.formContext.getControl<Xrm.Controls.StandardControl>(FIELDS.er_agentid)?.setDisabled(true);
            try {

                Xrm.Utility.showProgressIndicator('Please Wait...');

                this.agentRoleId = this.formContext.getAttribute(FIELDS.er_agentrole).getValue();
                this.isPrimary = this.formContext.getAttribute(FIELDS.er_isprimary).getValue();
                this.isReplacingAgent = this.formContext.getAttribute(FIELDS.er_isreplacingagent).getValue();
                const bor = this.formContext.getAttribute(FIELDS.er_brokerofrecordrequestid).getValue();
                let borRequestId;
                if (bor)
                    borRequestId = bor[0].id.replace(/[{}]/g, '');

                if (!this.agentRoleId || !this.isPrimary) {
                    this.setCometAgentLookup();
                    Xrm.Utility.closeProgressIndicator();
                    return;
                }


                if (borRequestId) {
                    await this.fetchPolicyDetailsAndApplyFilter(borRequestId, isFormLoad);
                    Xrm.Utility.closeProgressIndicator();
                }
            }

            finally {
                this.formContext.getControl<Xrm.Controls.StandardControl>(FIELDS.er_agentid)?.setDisabled(false);
            }
        }
    }

    private async getBrokerOfRecordRequestFromAgent(borRequestAgentId: string): Promise<string> {

        try {

            const result = await Xrm.WebApi.retrieveRecord(
                ENTITIES.er_brokerofrecordrequestagent,
                borRequestAgentId,
                `?$select=${FIELDS.er_BrokerOfRecordRequestid_value}`
            );

            return result[FIELDS.er_BrokerOfRecordRequestid_value] || '';

        } catch (error) {
            console.log(error);
            return '';
        }
    }

    private async fetchPolicyDetailsAndApplyFilter(borRequestId: string, isFormLoad: boolean) {

        try {

            const selectQuery = `?$select=${FIELDS.er_AccountExecutive_value},${FIELDS.er_Agency_value}`;

            await Xrm.WebApi.retrieveRecord(ENTITIES.er_brokerofrecordrequest, borRequestId, selectQuery).then(
                (result) => {
                    const borRequestResult: BrokerOfRecordRequest = {
                        er_BrokerId: borRequestId,
                        er_AccountExecutiveId: result[FIELDS.er_AccountExecutive_value],
                        er_AgencyId: result[FIELDS.er_Agency_value]
                    };

                    if (!isFormLoad)
                        this.formContext.getAttribute(FIELDS.er_agentid).setValue(null);

                    let agencyOrAccountExecutiveId =
                        (this.agentRoleId == AGENTROLES.broker && borRequestResult.er_AgencyId)
                            ? borRequestResult.er_AgencyId
                            : (this.agentRoleId == AGENTROLES.accountExecutive && borRequestResult.er_AccountExecutiveId)
                                ? borRequestResult.er_AccountExecutiveId
                                : null;

                    if (this.agentRoleId == AGENTROLES.broker && !borRequestResult.er_AgencyId && this.isReplacingAgent) {
                        displayAlert(MESSAGES.BORRequestFieldValidationTitle, MESSAGES.EmpltyAgencyOnBORRequest, MESSAGES.ok);
                        agencyOrAccountExecutiveId = CONFIG.DEFAULT_RECORD_ID;
                    } else if (this.agentRoleId == AGENTROLES.accountExecutive && !borRequestResult.er_AccountExecutiveId && this.isReplacingAgent) {
                        displayAlert(MESSAGES.BORRequestFieldValidationTitle, MESSAGES.EmpltyAccountExecutiveOnBORRequest, MESSAGES.ok);
                        agencyOrAccountExecutiveId = CONFIG.DEFAULT_RECORD_ID;
                    }

                    if (this.agentRoleId == AGENTROLES.broker && borRequestResult.er_AgencyId)
                        this.setCometAgentLookupForAgency(borRequestResult.er_AgencyId)
                    else
                        this.setCometAgentLookup(agencyOrAccountExecutiveId);
                },
                (error) => {
                    this.setCometAgentLookup();
                    console.log(error.message);
                }
            );
        } catch (error) {
            console.log(error);
            this.setCometAgentLookup();
        }
    }

    private async setCometAgentLookupForAgency(agencyId) {
        try {

            const er_agentControl = this.formContext.getControl<Xrm.Controls.LookupControl>(FIELDS.er_agentid);

            const accounts = await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.er_account_er_agent, `?$select=accountid,er_account_er_agentid,er_agentid&$filter=(accountid eq '${agencyId}')`)
            let fetchXml
            if (accounts?.entities.length > 0)
                fetchXml = CONFIG.EXPLICIT_FETCH_XML.replace(CONFIG.PLACEHOLDERS.AGENT_ID, agencyId);
            else
                fetchXml = CONFIG.IMPLICIT_FETCH_XML.replace(new RegExp(CONFIG.PLACEHOLDERS.AGENT_ID, 'g'), agencyId);
            er_agentControl.addCustomView(CONFIG.EXPLICIT_AGENTS_VIEW_ID, ENTITIES.er_agent, CONFIG.EXPLICIT_AGENTS_VIEW_NAME, fetchXml, CONFIG.LAYOUT_XML, true);

        } catch (error) {
            console.log(error);
        }
    }

    private setCometAgentLookup(agencyIdOrAccountExecutiveId = null) {

        const filterCondition = this.getFilterCondition(agencyIdOrAccountExecutiveId);
        const er_agentControl = this.formContext.getControl<Xrm.Controls.LookupControl>(FIELDS.er_agentid);

        if ((this.agentRoleId === AGENTROLES.broker || this.agentRoleId === AGENTROLES.accountExecutive)) {

            this.advanceSearchFilterCondition = CONFIG.ADVANCE_SEARCH_VIEWS_FILTER_CONDITION.replace(CONFIG.PLACEHOLDERS.CONDITION, filterCondition);

            const fetchXml = CONFIG.VIEW_FETCH_XML.replace(CONFIG.PLACEHOLDERS.filterXml, this.advanceSearchFilterCondition);

            er_agentControl.addCustomView(CONFIG.EXPLICIT_AGENTS_VIEW_ID, ENTITIES.er_agent, CONFIG.EXPLICIT_AGENTS_VIEW_NAME, fetchXml, CONFIG.LAYOUT_XML, true);
        }
    }

    private getFilterCondition(agencyIdOrAccountExecutiveId: string): string {

        let filterCondition = '';

        if (this.agentRoleId === AGENTROLES.broker && this.isPrimary) {
            filterCondition = CONFIG.FILTER_COMETAGENT_BY_AGENCY.replace(CONFIG.PLACEHOLDERS.AGENT_ID, agencyIdOrAccountExecutiveId);
        } else if (this.agentRoleId === AGENTROLES.accountExecutive && this.isPrimary) {
            filterCondition = CONFIG.FILTER_COMETAGENT_BY_ACCOUNTEXECUTIVE.replace(CONFIG.PLACEHOLDERS.ACCOUNT_EXECUTIVE_ID, agencyIdOrAccountExecutiveId);
        } else if (this.agentRoleId === AGENTROLES.broker && !this.isPrimary) {
            filterCondition = CONFIG.FILTER_COMETAGENT_BY_AGENCY_NO_PRIMARY;
        } else if (this.agentRoleId === AGENTROLES.accountExecutive && !this.isPrimary) {
            filterCondition = CONFIG.FILTER_COMETAGENT_BY_ACCOUNTEXECUTIVE_NO_PRIMARY;
        }

        return filterCondition;
    }

    private preSearchHandler = () => {
        const er_agentControl = this.formContext.getControl<Xrm.Controls.LookupControl>(FIELDS.er_agentid);
        er_agentControl.addCustomFilter(this.advanceSearchFilterCondition, ENTITIES.er_agent);
    };
}
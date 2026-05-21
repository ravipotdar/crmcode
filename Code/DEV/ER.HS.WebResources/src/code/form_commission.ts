import { displayAlert, progressIndicator } from "./common";

interface PolicyResult {
    hsl_policyid: string;
    accountexecutiveid: string;
    agencyid: string;
    er_acct_num: string;
    er_case_cov_id: string;
}

const ENTITIES = {
    hsl_policy: 'hsl_policy',
    er_agent: 'er_agent',
    er_account_er_agent: 'er_account_er_agent'
}

const POLICY_FIELDS = {
    policyId: "hsl_policyid",
    accountExecutiveId: "_er_accountexecutiveid_value",
    agencyId: "_er_agencyid_value",
    accountNum: "er_acct_num",
    caseCovId: "er_case_cov_id",
    er_agentrole: 'er_agentrole',
    er_policyid: 'er_policyid',
    er_isprimary: 'er_isprimary',
};
const COMMISSION_FIELDS = {
    er_agentid: 'er_agentid'
}

const AGENTROLES = {
    broker: 1,
    accountExecutive: 2,
}

const CONFIG = {
    EXPLICIT_AGENTS_VIEW_ID_BROKER: '331D2A58-606D-45DD-8BAC-DC6941AFA8A7',
    EXPLICIT_AGENTS_VIEW_ID_AE: '3f2504e0-4f89-11d3-9a0c-0305e82c3301',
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
                </grid>`

}

const MESSAGES = {
    Ok: 'Ok',
    PolicyFieldValidationTitle: 'Policy Configuration',
    EmpltyAgencyOnPolicy: 'Please set agency on selected policy.',
    EmpltyAccountExecutiveOnPolicy: 'Please set account executive on selected policy.',
}

const PLACEHOLDERS = {
    ACCOUNT_EXECUTIVE_ID: '{accountExecutiveId}',
    CONDITION: '{condition}',
    AGENT_ID: '{agencyId}',
    filterXml: '{filterXml}'
};

export async function onLoad(executionContext) {

    const cometAgent = new CometAgentHandler(executionContext);
    await cometAgent.filterCometAgentLookup(true);
}

class CometAgentHandler {
    private formContext: Xrm.FormContext;
    private advanceSearchFilterCondition: string;
    private agentRoleId: number;
    private isPrimary: number;

    constructor(executionContext: Xrm.Events.EventContext) {
        this.formContext = executionContext.getFormContext();
        this.initialize();
    }

    private initialize() {

        const policyField = this.formContext.getAttribute(POLICY_FIELDS.er_policyid);
        const agentRole = this.formContext.getAttribute(POLICY_FIELDS.er_agentrole);
        const isPrimaryControl = this.formContext.getAttribute(POLICY_FIELDS.er_isprimary);

        if (policyField) {
            policyField.addOnChange(() => this.filterCometAgentLookup(false));
        }

        if (agentRole) {
            agentRole.addOnChange(() => this.filterCometAgentLookup(false));
        }

        if (isPrimaryControl) {
            isPrimaryControl.addOnChange(() => this.filterCometAgentLookup(false));
        }
    }

    public async filterCometAgentLookup(isFormLoad: boolean = false) {

        try {

            this.formContext.getControl<Xrm.Controls.StandardControl>(COMMISSION_FIELDS.er_agentid)?.setDisabled(true);

            const policy = this.formContext.getAttribute(POLICY_FIELDS.er_policyid).getValue();
            this.agentRoleId = this.formContext.getAttribute(POLICY_FIELDS.er_agentrole).getValue();
            this.isPrimary = this.formContext.getAttribute(POLICY_FIELDS.er_isprimary).getValue();

            if ((!policy || policy.length === 0) || !this.agentRoleId || !this.isPrimary) {
                this.setCometAgentLookup();
                return;
            }


            const policyId = policy[0].id.replace(/[{}}]/g, '');
            await this.fetchPolicyDetailsAndApplyFilter(policyId, isFormLoad);
        }
        catch (error) {
            console.log(error.message);
        }
        finally {

            this.formContext.getControl<Xrm.Controls.StandardControl>(COMMISSION_FIELDS.er_agentid)?.setDisabled(false);
        }
    }

    private async fetchPolicyDetailsAndApplyFilter(policyId: string, isFormLoad: boolean) {

        try {
            const selectQuery = `?$select=${POLICY_FIELDS.policyId},${POLICY_FIELDS.accountExecutiveId},${POLICY_FIELDS.agencyId},${POLICY_FIELDS.accountNum},${POLICY_FIELDS.caseCovId}`;

            const result = await Xrm.WebApi.retrieveRecord(ENTITIES.hsl_policy, policyId, selectQuery);
            if (result) {
                const policyResult: PolicyResult = {
                    hsl_policyid: result[POLICY_FIELDS.policyId],
                    accountexecutiveid: result[POLICY_FIELDS.accountExecutiveId],
                    agencyid: result[POLICY_FIELDS.agencyId],
                    er_acct_num: result[POLICY_FIELDS.accountNum],
                    er_case_cov_id: result[POLICY_FIELDS.caseCovId]
                };

                if (!isFormLoad)
                    this.formContext.getAttribute(COMMISSION_FIELDS.er_agentid).setValue(null);

                let agencyOrAccountExecutiveId = (this.agentRoleId == AGENTROLES.broker && policyResult.agencyid) ? policyResult.agencyid
                    : (this.agentRoleId == AGENTROLES.accountExecutive && policyResult.accountexecutiveid) ? policyResult.accountexecutiveid : null;

                if (this.agentRoleId == AGENTROLES.broker && !policyResult.agencyid && this.isPrimary) {
                    displayAlert(MESSAGES.PolicyFieldValidationTitle, MESSAGES.EmpltyAgencyOnPolicy, MESSAGES.Ok);
                    agencyOrAccountExecutiveId = CONFIG.DEFAULT_RECORD_ID;
                }
                else if (this.agentRoleId == AGENTROLES.accountExecutive && !policyResult.accountexecutiveid && this.isPrimary) {
                    displayAlert(MESSAGES.PolicyFieldValidationTitle, MESSAGES.EmpltyAccountExecutiveOnPolicy, MESSAGES.Ok);
                    agencyOrAccountExecutiveId = CONFIG.DEFAULT_RECORD_ID;
                }

                if (this.agentRoleId == AGENTROLES.broker && policyResult.agencyid)
                    await this.setCometAgentLookupForAgency(policyResult.agencyid)
                else
                    this.setCometAgentLookup(agencyOrAccountExecutiveId);
            }

        } catch (error) {
            console.log(error);
            this.setCometAgentLookup();
        }
    }

    private async setCometAgentLookupForAgency(agencyId) {
        try {
            let preAgentSearchHandler;
            const er_agentControl = this.formContext.getControl<Xrm.Controls.LookupControl>(COMMISSION_FIELDS.er_agentid);

            er_agentControl.removePreSearch(this.preAgentSearchHandler);

            const accounts = await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.er_account_er_agent, `?$select=accountid,er_account_er_agentid,er_agentid&$filter=(accountid eq '${agencyId}')`)
            let fetchXml
            if (accounts?.entities.length > 0)
                fetchXml = CONFIG.EXPLICIT_FETCH_XML.replace(PLACEHOLDERS.AGENT_ID, agencyId);
            else
                fetchXml = CONFIG.IMPLICIT_FETCH_XML.replace(new RegExp(PLACEHOLDERS.AGENT_ID, 'g'), agencyId);

            preAgentSearchHandler = () => this.preAgentSearchHandler(fetchXml);

            er_agentControl.removePreSearch(preAgentSearchHandler);
            er_agentControl.addPreSearch(preAgentSearchHandler)

        } catch (error) {
            console.log(error);
        }
    }

    private preAgentSearchHandler = (fetchXml) => {
        const er_agentControl = this.formContext.getControl<Xrm.Controls.LookupControl>(COMMISSION_FIELDS.er_agentid);
        const viewId = this.agentRoleId === AGENTROLES.broker ? CONFIG.EXPLICIT_AGENTS_VIEW_ID_BROKER : CONFIG.EXPLICIT_AGENTS_VIEW_ID_AE;
        er_agentControl.addCustomView(viewId, ENTITIES.er_agent, CONFIG.EXPLICIT_AGENTS_VIEW_NAME, fetchXml, CONFIG.LAYOUT_XML, true);
    };

    private setCometAgentLookup(agencyIdOrAccountExecutiveId = null) {

        const filterCondition = this.getFilterCondition(agencyIdOrAccountExecutiveId);
        const er_agentControl = this.formContext.getControl<Xrm.Controls.LookupControl>(COMMISSION_FIELDS.er_agentid);

        let preAgentSearchHandler;

        if (this.agentRoleId === AGENTROLES.broker || this.agentRoleId === AGENTROLES.accountExecutive) {

            this.advanceSearchFilterCondition = CONFIG.ADVANCE_SEARCH_VIEWS_FILTER_CONDITION.replace(PLACEHOLDERS.CONDITION, filterCondition);

            const fetchXml = CONFIG.VIEW_FETCH_XML.replace(PLACEHOLDERS.filterXml, this.advanceSearchFilterCondition);

            preAgentSearchHandler = () => this.preAgentSearchHandler(fetchXml);

            er_agentControl.removePreSearch(preAgentSearchHandler);
            er_agentControl.addPreSearch(preAgentSearchHandler)
        }
    }
    private getFilterCondition(agencyIdOrAccountExecutiveId: string): string {

        let filterCondition = '';

        if (this.agentRoleId === AGENTROLES.broker && this.isPrimary) {
            filterCondition = CONFIG.FILTER_COMETAGENT_BY_AGENCY.replace(PLACEHOLDERS.AGENT_ID, agencyIdOrAccountExecutiveId);
        } else if (this.agentRoleId === AGENTROLES.accountExecutive && this.isPrimary) {
            filterCondition = CONFIG.FILTER_COMETAGENT_BY_ACCOUNTEXECUTIVE.replace(PLACEHOLDERS.ACCOUNT_EXECUTIVE_ID, agencyIdOrAccountExecutiveId);
        } else if (this.agentRoleId === AGENTROLES.broker && !this.isPrimary) {
            filterCondition = CONFIG.FILTER_COMETAGENT_BY_AGENCY_NO_PRIMARY;
        } else if (this.agentRoleId === AGENTROLES.accountExecutive && !this.isPrimary) {
            filterCondition = CONFIG.FILTER_COMETAGENT_BY_ACCOUNTEXECUTIVE_NO_PRIMARY;
        }

        return filterCondition;
    }

    private preSearchHandler = () => {
        const er_agentControl = this.formContext.getControl<Xrm.Controls.LookupControl>(COMMISSION_FIELDS.er_agentid);
        er_agentControl.addCustomFilter(this.advanceSearchFilterCondition, ENTITIES.er_agent);
    };
}



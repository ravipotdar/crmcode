import EventContext = Xrm.Events.EventContext;
import { COMMON_LABELS, validateAndFormatPhone, CONFIG as commmonConfig, getRelatedParentAndLocations } from "./common";


const FIELD = {
	er_mcode: 'er_mcode',
	er_accounttypechoice: 'er_accounttypechoice',
	accountid: 'accountid',
	er_acct_num: 'er_acct_num',
	telephone1: 'telephone1',
	telephone2: 'telephone2',
	telephone3: 'telephone3',
	fax: 'fax',
	er_account_er_agentid: 'er_account_er_agentid',
	er_agentid: 'er_agentid',
	er_divisioncode: 'er_divisioncode',
	er_currentbroker: 'er_currentbroker',

}
const GRIDOPTION = {
	createButtonLocationToolbar: 'Toolbar',
	quickcreate: 'quickcreate',
	accountRelationshipPrimary: 'er_account_er_accountrelationship_PrimaryAccountId'
}
const VIEW = {
	agencyCometAgentView: '{558a61ed-ef34-f011-8c4e-000d3a310c66}',
	allPoliciesFromAllAgencies: '{33bfb3cc-91ff-f011-8406-7c1e527ee24f}',
	accountRelationshipsView: '{927f5e88-0401-f111-8406-7ced8d1e51eb}'
}
const ENTITY = {
	account: 'account',
	er_agent: 'er_agent',
	er_accountrelationship: 'er_accountrelationship',
	er_account_er_agent: 'er_account_er_agent',
	contact: 'contact'
}

const FORMID = {
	QuickCreateAccountRelationship: '5fcbebcd-dae0-4c54-a025-78b803307f6c'
}

enum ACCOUNT_TYPE {
	Agency = 1,
	AgencyLocation = 2,
	EmployerGroup = 4,
	Individual = 5,
	Medicare = 6
}

const PLACEHOLDERS = {
	ACCOUNT_ID: '{accountid}',
};



const CONFIG = {
	CometAgentMainFormId: '55a119f8-9048-4341-98f7-fb0241b23554',
	AccountSearchTab: 'tab_AccountSearch',
	MESSAGE: {
		PhoneValidationMessage: "Invalid phone number. Please use the format (xxx) xxx-xxxx or (xxx) xxx-xxxx ext. xxxxx.",
		FaxValidationMessage: "Invalid fax number. Please use the format (xxx) xxx-xxxx or (xxx) xxx-xxxx ext. xxxxx."
	}
}
const FETCH_XML_FILTER_BY_MCODE_TEMPLATE = `<filter type='or'> 
               <condition attribute='er_mcode' operator='eq' value='{mocodevalue}'/>
			   <condition attribute='er_accountid' operator='eq' value='{agencyId}'/>
           </filter>`;
const FETCH_XML_FILTER_BY_ACCT_NUM_TEMPLATE = `<filter> 
			<condition attribute='er_branch' operator='eq' value='51'/>
			<condition attribute='er_acct_num' operator='eq' value='{er_acct_num}'/>
		</filter>`;

const FETCHXML = {
	GET_TOP_AGENCY_MCODE:
		`<fetch>
			<entity name="account">
				<attribute name="er_mcode" />
				<attribute name="accountid" />
				<attribute name="parentaccountid" />
				<filter type="and">
				<filter type="or">
					<condition attribute="accountid" operator="eq" value="{accountId}" />
					<condition entityname="parent" attribute="accountid" operator="eq" value="{accountId}" />
					<condition entityname="grandparent" attribute="accountid" operator="eq" value="{accountId}" />
					<condition entityname="greatgrandparent" attribute="accountid" operator="eq" value="{accountId}" />
				</filter>
				<filter type="and">
					<condition attribute="er_mcode" operator="not-null" />
				</filter>
				</filter>
				<order attribute="parentaccountid" />
				<link-entity name="account" from="accountid" to="accountid" link-type="outer" alias="child">
				<link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="parent">
					<link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="grandparent">
					<link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="greatgrandparent" />
					</link-entity>
				</link-entity>
				</link-entity>
			</entity>
			</fetch>`,
	GET_RELATED_ACCOUNTS: `<fetch>
			<entity name="er_accountrelationship">
				<attribute name="er_primaryaccountid" />
				<attribute name="er_releatedaccountid" />
				<attribute name="er_accountrelationshiptypecode" />
				<filter type="and">
				<condition attribute="statuscode" operator="eq" value="1" />
				<filter type="or">
					<condition attribute="er_primaryaccountid" operator="eq" value="{accountId}" />
					<condition attribute="er_releatedaccountid" operator="eq" value="{accountId}" />
				</filter>
				</filter>
			</entity>
			</fetch>`,
	RELATED_ACCOUNTS_LAYOUTXML: `<grid name="resultset" object="11713" jump="er_name" select="1" icon="1" preview="1">
			<row name="result" id="er_accountrelationshipid">
				<cell name="er_primaryaccountid" width="250" />
				<cell name="er_releatedaccountid" width="250" />
				<cell name="er_accountrelationshiptypecode" width="250" />
			</row>
			</grid>`,
	EXPLICIT_COMMISSIONS_TEMPLATE:
		`<fetch>
			<entity name="er_commissions">
				<attribute name="er_name" />
				<attribute name="er_policyid" />
				<attribute name="er_agentid" />
				<attribute name="er_agentrole" />
				<attribute name="er_commissiontype" />
				<attribute name="er_effectivedate" />
				<attribute name="er_expirationdate" />
				<attribute name="er_nonpay" />
				<attribute name="er_payablepct_yr1" />
				<attribute name="er_payablepepm_yr1" />
				<order attribute="er_name" />
				<link-entity name="er_agent" from="er_agentid" to="er_agentid" link-type="inner" alias="cometagent">
					<attribute name="er_cometid" />
					<attribute name="er_mcode" />
					<attribute name="er_agent" />
				<link-entity name="er_account_er_agent" from="er_agentid" to="er_agentid" intersect="true">
				<filter>
					<condition attribute="accountid" operator="eq" value="{accountid}" />
				</filter>
				</link-entity>
				</link-entity>
			</entity>
		</fetch>`,
	IMPLICIT_COMMISSIONS_TEMPLATE:
		`<fetch>
			<entity name="er_commissions">
				<attribute name="er_commissionsid" />
				<attribute name="er_name" />
				<attribute name="er_policyid" />
				<attribute name="er_agentid" />
				<attribute name="er_agentrole" />
				<attribute name="er_commissiontype" />
				<attribute name="er_effectivedate" />
				<attribute name="er_expirationdate" />
				<attribute name="er_nonpay" />
				<attribute name="er_payablepct_yr1" />
				<attribute name="er_payablepepm_yr1" />
				<order attribute="er_name" />
				<filter type="or">
					<condition entityname="cometagent" attribute="er_accountid" operator="eq" value="{accountid}" />
					<condition entityname="parent" attribute="accountid" operator="eq" value="{accountid}" />
					<condition entityname="grandparent" attribute="accountid" operator="eq" value="{accountid}" />
					<condition entityname="greatgrandparent" attribute="accountid" operator="eq" value="{accountid}" />
				</filter>				
				<!-- join to agent -->
				<link-entity name="er_agent" from="er_agentid" to="er_agentid" link-type="inner" alias="cometagent">
				<attribute name="er_cometid" />
				<attribute name="er_mcode" />
				<attribute name="er_agent" />
				<!-- account hierarchy: child -> parent -> grandparent -> greatgrandparent -->
				<link-entity name="account" from="accountid" to="er_accountid" link-type="outer" alias="child">
					<link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="parent">
					<link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="grandparent">
						<link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="greatgrandparent" />
					</link-entity>
					</link-entity>
				</link-entity>
				</link-entity>
			</entity>
			</fetch>`,
	SHOW_COMMISSION_LAYOUTXML: `<grid name="resultset" object="11520" jump="er_name" select="1" icon="1" preview="1">
							<row name="result" id="er_commissionsid">
								<cell name="er_name" width="220" />
								<cell name="er_policyid" width="220" />
								<cell name="er_agentid" width="220" />
								<cell name="cometagent.er_cometid" width="80" />
								<cell name="er_agentrole" width="80" />
								<cell name="er_effectivedate" width="100" />
								<cell name="er_expirationdate" width="100" />
								<cell name="er_commissiontype" width="150" />
								<cell name="er_nonpay" width="60" />
								<cell name="er_payablepct_yr1" width="100" />
								<cell name="er_payablepepm_yr1" width="100" />
							</row>
						</grid>`
};

let previousValues: number[] | null = null;

export function onLoad(executionContext: EventContext) {
	const formContext = executionContext.getFormContext();
	formContext.getAttribute(FIELD.telephone1)?.addOnChange(validateTelephone1);
	formContext.getAttribute(FIELD.telephone2)?.addOnChange(validateTelephone2);
	formContext.getAttribute(FIELD.telephone3)?.addOnChange(validateTelephone3);
	formContext.getAttribute(FIELD.fax)?.addOnChange(validateFax);
	formContext.getAttribute(FIELD.er_divisioncode)?.addOnChange(onDivisionChange);
	formContext.getAttribute(FIELD.er_accounttypechoice)?.addOnChange(onAccountTypeChange);
	formContext.getAttribute(FIELD.er_currentbroker)?.addOnChange(onAgencyChange);

	const division = formContext.getAttribute(FIELD.er_divisioncode)?.getValue();
	previousValues = division;
	filterAgentByAgency(executionContext);
}

function onAgencyChange(executionContext: Xrm.Events.EventContext) {
	try {
		Xrm.Utility.showProgressIndicator(COMMON_LABELS.loadingMessage);
		filterAgentByAgency(executionContext);
	}
	catch (error) {
		console.log(error);
	}
	finally {
		Xrm.Utility.closeProgressIndicator();
	}

}

async function filterAgentByAgency(context) {

	const formContext = context.getFormContext();
	const agency = formContext.getAttribute(FIELD.er_currentbroker).getValue();
	const AgentIdLookupControl = formContext.getControl(FIELD.er_agentid);
	let parentAccountId;
	let filterFetchXml;

	if (agency) {
		const agencyId = agency[0]?.id;

		parentAccountId = await getRelatedParentAndLocations(agencyId);
	}

	filterFetchXml = commmonConfig.AgencyHierarchyContacts.replace(/{topParent}/g, parentAccountId ?? COMMON_LABELS.dummyGuid);
	filterFetchXml = filterFetchXml.replace(/{unknownAgentId}/g, COMMON_LABELS.UnknownAgentId);

	AgentIdLookupControl?.addCustomView(COMMON_LABELS.agentViewId, ENTITY.contact, COMMON_LABELS.agentViewName, filterFetchXml, commmonConfig.AgentLayoutXml, true);
}

function onAccountTypeChange(executionContext: Xrm.Events.EventContext) {
	onDivisionChange(executionContext)
}

function onDivisionChange(executionContext: Xrm.Events.EventContext) {

	const formContext = executionContext.getFormContext();

	const division = formContext.getAttribute<Xrm.Attributes.MultiSelectOptionSetAttribute>(FIELD.er_divisioncode);
	const accountType = formContext.getAttribute<Xrm.Attributes.OptionSetAttribute>(FIELD.er_accounttypechoice)?.getValue();

	if (division && (accountType == ACCOUNT_TYPE.EmployerGroup || accountType == ACCOUNT_TYPE.Individual || accountType == ACCOUNT_TYPE.Medicare)) {
		const selectedValues = division.getValue();

		if (previousValues && selectedValues && selectedValues.length > 1) {
			const newlySelected = selectedValues.filter(v => !previousValues!.includes(v));

			if (newlySelected.length > 0) {
				division.setValue([newlySelected[0]]);

			} else {
				division.setValue([selectedValues[0]]);
			}
		}
		if (!previousValues) {
			const allOptions = division.getOptions();

			if (selectedValues && allOptions && selectedValues.length == allOptions.length) {
				division.setValue([selectedValues[0]]);
			}
		}
		previousValues = division.getValue();
	}
}



export function validateTelephone1(executionContext: Xrm.Events.EventContext): void {
	validateAndFormatPhone(executionContext, FIELD.telephone1, CONFIG.MESSAGE.PhoneValidationMessage);
}

export function validateTelephone2(executionContext: Xrm.Events.EventContext): void {
	validateAndFormatPhone(executionContext, FIELD.telephone2, CONFIG.MESSAGE.PhoneValidationMessage)
}

export function validateTelephone3(executionContext: Xrm.Events.EventContext): void {
	validateAndFormatPhone(executionContext, FIELD.telephone3, CONFIG.MESSAGE.PhoneValidationMessage)
}

export function validateFax(executionContext: Xrm.Events.EventContext): void {
	validateAndFormatPhone(executionContext, FIELD.fax, CONFIG.MESSAGE.FaxValidationMessage)
}

class GridAccountRelationshipConfig {
	async loadGridConfig(e: EventContext) {
		const formContext = e.getFormContext();
		const accountid = formContext.data.entity.getId().replace(/[{}]/g, '');
		const name = formContext.data.entity.getEntityName();

		let fetchXml = FETCHXML.GET_RELATED_ACCOUNTS.replace(/{accountId}/g, accountid);

		return {
			allowCreate: true,
			allowDelete: false,
			allowUpdate: false,
			pageSize: 250,
			createMode: GRIDOPTION.quickcreate,
			createLocation: GRIDOPTION.createButtonLocationToolbar,
			fetchXml: fetchXml,
			layoutXml: FETCHXML.RELATED_ACCOUNTS_LAYOUTXML,
			createButtonAction: function (gridCtx: any) {

				const entityFormOptions: Record<string, any> = {};
				const entityFormParams: Record<string, any> = {};
				entityFormOptions['useQuickCreateForm'] = true;
				entityFormOptions['entityName'] = ENTITY.er_accountrelationship;
				entityFormOptions['formId'] = FORMID.QuickCreateAccountRelationship;
				entityFormOptions['createFromEntity'] = { entityType: ENTITY.account, id: accountid, name: "" };
				entityFormParams['er_primaryaccountid'] = { entityType: ENTITY.account, id: accountid, name: name };
				entityFormParams['er_releatedaccountid'] = { entityType: ENTITY.account, id: accountid, name: name };
				Xrm.Navigation.openForm(entityFormOptions, entityFormParams).then(
					function (success) {
						gridCtx.grid.refresh();

						console.log(success);
					},
					function (error) {
						console.log(error);
					});

			}

		};
	}


}

class GridAllPoliciesAllAgenciesConfig {
	async loadGridConfig(e: EventContext) {
		const formContext = e.getFormContext();
		let acct_num = formContext.getAttribute(FIELD.er_acct_num)?.getValue() || '';

		let additionalFilter = FETCH_XML_FILTER_BY_ACCT_NUM_TEMPLATE.replace('{er_acct_num}', acct_num);

		return {
			view: VIEW.allPoliciesFromAllAgencies,
			allowCreate: false,
			allowDelete: false,
			allowUpdate: false,
			pageSize: 250,
			additionalFilterXml: additionalFilter
		};
	}


}

class GridCometAgentsConfig {
	async loadGridConfig(e: EventContext) {
		const formContext = e.getFormContext();
		let mcode = formContext.getAttribute(FIELD.er_mcode)?.getValue() || '';
		const accountId = formContext.data.entity.getId().replace(/[{}]/g, "");
		const accountType = formContext.getAttribute(FIELD.er_accounttypechoice)?.getValue();
		if (accountType == ACCOUNT_TYPE.AgencyLocation) {
			mcode = await this.getParentWithMCode(accountId);
		}
		let additionalFilter = FETCH_XML_FILTER_BY_MCODE_TEMPLATE.replace('{mocodevalue}', mcode).replace('{agencyId}', accountId);

		return {
			view: VIEW.agencyCometAgentView,
			allowCreate: accountType == ACCOUNT_TYPE.Agency ? true : false,
			allowDelete: false,
			allowUpdate: false,
			pageSize: 250,
			createLocation: GRIDOPTION.createButtonLocationToolbar,
			createButtonAction: async function (gridCtx: any) {
				const entityFormOptions: Record<string, any> = {};
				entityFormOptions['entityName'] = ENTITY.er_agent;
				entityFormOptions['formId'] = CONFIG.CometAgentMainFormId;
				entityFormOptions['createFromEntity'] = { entityType: ENTITY.account, id: accountId, name: "" };
				Xrm.Navigation.openForm(entityFormOptions, {}).then(
					function (success) {
						console.log(success);
					},
					function (error) {
						console.log(error);
					});

			},
			columnSettings: {
				er_name: {
					width: '200px',
					allowEdit: false
				},
				statecode: {
					width: '75px',
					allowEdit: false
				},
				er_cometid: {
					width: '75px',
					allowEdit: false
				},
				er_description: {
					width: '300px',
					allowEdit: false
				},
				er_branchchoice: {
					width: '100px',
					allowEdit: false
				},
				er_revenuebucket: {
					width: '150px',
					allowEdit: false
				},
				er_special: {
					width: '100px',
					allowEdit: false
				},
			},
			additionalFilterXml: additionalFilter
		};
	}

	async getParentWithMCode(accountId: string): Promise<string | null> {
		let mcode: string | null = '';
		const fetchXml = FETCHXML.GET_TOP_AGENCY_MCODE.replace(/{accountId}/g, accountId)
		await Xrm.WebApi.retrieveMultipleRecords(ENTITY.account, `?fetchXml=${encodeURIComponent(fetchXml)}`).then(
			(results) => {
				if (results.entities.length > 0) {
					mcode = results.entities[0][FIELD.er_mcode];
				}
			},
			(error) => {
				console.log(error.message);
			}
		);
		return mcode;
	}
}

class GridPoliciesWithoutCurrentAgencyConfig {
	async loadGridConfig(e: EventContext) {
		const formContext = e.getFormContext();
		const accountId = formContext.data.entity.getId().replace(/[{}]/g, "");
		return {
			allowCreate: false,
			allowDelete: false,
			allowUpdate: false,
			filteringSearch: true,
			virtualScrolling: true,
			fetchXml: `<fetch >
				<entity name="hsl_policy">
					<attribute name="hsl_name" />
					<attribute name="hsl_policynumber" />
					<attribute name="er_agencyid" />
					<attribute name="hsl_groupid" />
					<attribute name="er_est_prem" />
					<attribute name="er_renewaldate" />
					<attribute name="ownerid" />
					<filter>
					<condition attribute="er_agencyid" operator="ne" value="${accountId}" />
					<condition entityname="agent" attribute="er_accountid" operator="eq" value="${accountId}" />
					<condition entityname="commissions" attribute="er_expirationdate" operator="not-null" />
					</filter>
					<link-entity name="account" from="accountid" to="hsl_groupid" link-type="outer" alias="ac">
					<attribute name="er_accounttypechoice" />
					</link-entity>
					<link-entity name="er_commissions" from="er_policyid" to="hsl_policyid" alias="commissions">
					<attribute name="er_expirationdate" />
					<attribute name="er_effectivedate" />
					<link-entity name="er_agent" from="er_agentid" to="er_agentid" alias="agent" />
					</link-entity>
				</entity>
				</fetch>`,
			layoutXml: `<grid name="resultset" object="11148" jump="hsl_name" select="1" icon="1" preview="1">
 				 <row name="result" id="hsl_policyid">
				 	<cell name="hsl_name" width="200" />
					<cell name="hsl_policynumber" width="100" />
					<cell name="er_agencyid" width="150" />
					<cell name="hsl_groupid" width="150" />
					<cell name="ac.er_accounttypechoice" width="100" />
					<cell name="commissions.er_effectivedate" width="100" />
					<cell name="commissions.er_expirationdate" width="100" />					
					<cell name="er_renewaldate" width="100" />
					<cell name="er_est_prem" width="100" />
					<cell name="ownerid" width="100" />
				</row>
				</grid>`

		}
	}
}

class GridCommissionsConfig {
	async loadGridConfig(e: EventContext) {
		const formContext = e.getFormContext();
		const accountid = formContext.data.entity.getId().replace(/[{}]/g, "");
		const accounts = await Xrm.WebApi.retrieveMultipleRecords(ENTITY.er_account_er_agent, `?$select=${FIELD.accountid},${FIELD.er_account_er_agentid},${FIELD.er_agentid}&$filter=(${FIELD.accountid} eq '${accountid}')`)

		let fetchXml: string;

		if (accounts?.entities.length > 0)
			fetchXml = FETCHXML.EXPLICIT_COMMISSIONS_TEMPLATE.replace(PLACEHOLDERS.ACCOUNT_ID, accountid);
		else
			fetchXml = FETCHXML.IMPLICIT_COMMISSIONS_TEMPLATE.replace(new RegExp(PLACEHOLDERS.ACCOUNT_ID, 'g'), accountid);

		return {
			allowCreate: false,
			allowDelete: false,
			allowUpdate: false,
			filteringSearch: true,
			virtualScrolling: true,
			fetchXml: fetchXml,
			layoutXml: FETCHXML.SHOW_COMMISSION_LAYOUTXML
		}
	}
}

const gridCometAgentsConfig = new GridCometAgentsConfig();
const gridAccountRelationshipConfig = new GridAccountRelationshipConfig()
const gridPoliciesWithoutCurrentAgencyConfig = new GridPoliciesWithoutCurrentAgencyConfig()
const gridAllPoliciesAllAgenciesConfig = new GridAllPoliciesAllAgenciesConfig()
const gridCommissionsConfig = new GridCommissionsConfig()
export { gridCometAgentsConfig, gridPoliciesWithoutCurrentAgencyConfig, gridAllPoliciesAllAgenciesConfig, gridAccountRelationshipConfig, gridCommissionsConfig };

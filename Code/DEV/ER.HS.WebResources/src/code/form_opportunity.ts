import { FILE } from "dns";
import { displayAlert, setLookupField, setRequiredLevelAndNotification, setAnnualRevenueRequired } from "./common";
import { config, off } from "process";

const MESSAGES = {
    exception: 'Sales stage options loading error:',
    ok: 'OK',
    effectiveDateMessageTitle: 'Update Requested Effective Date',
    effectiveDateMsgMBA: 'The Requested Effective Date entered is too far in the past.  Update the date to a more recent date or the Opportunity will be automatically closed in the next 24 hours.',
    effectiveDateMsgER: 'The Requested Effective Date entered is too far in the past.  Update the date to a more recent date or the Opportunity will be automatically closed in the next 24 hours.',
    quoteAcceptValidationMsg: 'There are no related Quotes marked as Accepted.  In order to set Client Accepted to Yes, there must be at least one related Quote marked as Accepted',
    quoteAcceptValidationTitle: 'Quote Accepted Validation',
    getStatusQuery: '?$select=quoteid,statuscode&$filter=_opportunityid_value eq',
    requiredFieldMessage: 'Required fields must be filled in.',
    required: 'required',
    none: 'none'
};

const QUOTESTATUSCODE = {
    Accepted: 122210001,
}

const CLOSEAS = {
    Won: 1
}

const ACCOUNT_TYPE = {
    Agency: 1,
    AgencyLocation: 2,
    EmployerGroup: 4,
    Individual: 5,
    Medicare: 6
}

const ENTITY = {
    Quote: 'quote',
    account: 'account',
    Contact: 'contact',
    Hsl_State: 'hsl_state',
    systemuser: 'systemuser'
}

const STAGES = {
    Deciding: "Deciding",
    Installing: "Installing",
    Closed: "Closed",
    Quoting: "Quoting",
    New: "New",

}
const LABELS = {
    agentViewId: "{00000000-0000-0000-0000-000000000001}",
    agentContactViewId: "{00000000-0000-0000-0000-000000000011}",
    primaryAssociationViewId: "{00000000-0000-0000-0000-000000000111}",
    viewName: "Active Association",
    agentViewName: "Related Agents"
}

const SALESSTAGEPICKLISTLABES = {
    Qualify: "Qualify",
    GatheringInfo: "Gathering Info",
    Quoting: "Quoting",
    UWNegotiations: "UW Negotiations",
    Requoting: "Requoting",
    Deciding: "Deciding",
    Installing: "Installing",
    Closed: "Closed",
    New: "New",
    BrokerMeetingReview: "Broker Meeting/Review",
    CarrierUWLastLook: "Carrier/UW Last Look",
    EmployerPresentation: "Employer Presentation",
    FinalNegotiationsReview: "Final Negotiations/Review"
}

const SYSTEMUSER_FIELDS = {
    agentcontactid: "_er_agentcontactid_value",
    agencyid: "_er_agencyid_value",
};

const FIELDS = {
    er_closeas: 'er_closeas',
    stepname: 'stepname',
    er_salesstagecode: 'er_salesstagecode',
    ProcessId: 'cfc36f6a-7427-f011-8c4e-000d3a310c66',
    PotentialCustomer: "customerid",
    Summary: "description",
    CurrentCarrier: 'er_currentcarrierid',
    AppointmentDate: "er_appointmentdate",
    ConsumerConsentForm: "er_consumerconsentform",
    QuoteSentOn: "er_quotesenton",
    HowQuotesSent: "er_howquotessent",
    FollowUpDate: "er_followupdate",
    ERSummary: "er_summary",
    State: 'er_stateid',
    AllBenefitsAdded: "er_allbenefitsadded",
    QuotesAccepted: "er_clientacceptedcode",
    CreateInstallationCase: "er_iscreateinstallationcase",
    CloseAs: "er_closeas",
    Division: "er_branchcode", //MBA 52
    OpportunityType: "hsl_opportunitytypecode", //Individual - 122210003 - Medicare -122210004
    RequestedEffectiveDate: 'hsl_plannedeffectivedate',
    Parentcontactid: "parentcontactid",
    Parentaccountid: "parentaccountid",
    CustomerNeed: "customerneed",
    Proposedsolution: "proposedsolution",
    Identifypursuitteam: "identifypursuitteam",
    Developproposal: "developproposal",
    Completeinternalreview: "completeinternalreview",
    Presentproposal: "presentproposal",
    Currentsituation: "currentsituation",
    Currentsituation_1: "currentsituation_1",
    Currentsituation_2: "currentsituation_2",

    PermissionToContactMethod: "er_permissiontocontactmethod",
    PermissionToContactDate: "er_permissiontocontactdate",
    DateSOACompleted: "er_datesoacompleted",
    Vantage65Profile: "er_vantage65profile",
    ConsumerConsentFormDateReceived: "er_consumerconsentformdatereceived",
    ConsumerConsentFormDateSent: "er_consumerconsentformdatesent",
    InformationVerified: "er_informationverified",
    er_primaryassociation: 'er_primaryassociation',
    er_agencyid: 'er_agencyid',
    er_agency: 'er_agency',
    customerid: 'customerid',
    er_officeid: 'er_officeid',
    AgentId: 'er_agentid',
    AgentContactId: 'er_agencycontactid',
    CreateCarrierQuotes: 'er_iscreatecarrierquotes',
    AnnualRevenue: 'hsl_annualincome'
};

enum DIVISION {
    EmersonRogers = 51,
    Mba = 52
};


enum OPPORTUNITYTYPE {
    EmployerGroup = 122210001,
    Individual = 122210003,
    Medicare = 122210004,
    NewBusiness = 864630000,
    Renewal = 864630001
}
const CONFIG = {
    //#200397 UnknownAgentId is a contact “Unknown Agent” (ID: 6376d36c-cfa9-f011-bbd2-000d3a5a058f) master data used to filter Agents based on Agency on Opportunity.
    UnknownAgentId: "6376d36c-cfa9-f011-bbd2-000d3a5a058f",
    dummyGuid: '00000000-0000-0000-0000-000000000000',
    PrimaryAssociationsByAgency: `<fetch>
                                    <entity name="account">
                                        <attribute name="name" />
                                        <attribute name="accountid" />
                                         <link-entity name="contact" from="contactid" to="primarycontactid" link-type="outer" alias='contact'>
                                            <attribute name="emailaddress1" />
                                         </link-entity>
                                        <link-entity name="er_accountassociation" from="er_associationid" to="accountid">
                                        <filter>
                                            <condition attribute="er_accountid" operator="eq" value="{potentialCustomerId}" />
                                        </filter>
                                        </link-entity>
                                    </entity>
                                </fetch>`,
    PrimaryAssociationAdvanceFormLayoutXml: `<grid name='resultset' object='1' select='1' icon='1' preview='1'> 
                                                <row name='result' id='accountid'> 
                                                    <cell name='accountnumber'/> 
                                                    <cell name='name' width='50' /> 
                                                    <cell name='telephone1'  /> 
                                                    <cell name='address1_city' /> 
                                                    <cell name='address1_stateorprovince' /> 
                                                    <cell name='primarycontactid' /> 
                                                    <cell name='contact.emailaddress1' /> 
                                                    <cell name='emailaddress1' /> 
                                                    <cell name='ownerid' /> 
                                                </row> 
                                            </grid>`    ,
    AgentLayoutXml: `<grid name="resultset" object="2" jump="fullname" select="1" icon="1" preview="1">
                        <row name="result" id="contactid">
                            <cell name="fullname" width="100" />
                            <cell name="customertypecode" width="100" />
                            <cell name="address1_city" width="100" />
                            <cell name="emailaddress1" width="100" />
                            <cell name="parentcustomerid" width="100" />
                            <cell name="telephone1" width="100" />
                        </row>
                    </grid>`,
    AgentFilterFetchXml: `<fetch>
                            <entity name="contact">
                                <attribute name="contactid" />
                                <attribute name="firstname" />
                                <attribute name="lastname" />
                                <attribute name="address1_city" />
                                <attribute name="emailaddress1" />
                                <attribute name="fullname" />
                                <attribute name="parentcustomerid" />
                                <attribute name="telephone1" />
                                <attribute name="customertypecode" />
                                <filter>
                                    <condition attribute="statecode" operator="eq" value="0" />
                                    <filter type="or">
                                    <condition attribute="contactid" operator="eq" value="{UnknownAgentId}" />
                                        {listOfRelatedAccounts}
                                    </filter>
                                </filter>
                            </entity>
                        </fetch>`,
    TopParentFetchXml: `<fetch distinct="true">
            <entity name="account">
                <attribute name="accountid" />
                <attribute name="name" />
                <filter type="and">
                <condition attribute="parentaccountid" operator="null" />
                <filter type="or">
                    <condition attribute="accountid" operator="eq" value="{agencyId}" />
                    <condition entityname="child" attribute="accountid" operator="eq" value="{agencyId}" />
                    <condition entityname="grandchild" attribute="accountid" operator="eq" value="{agencyId}" />
                    <condition entityname="greatgrandchild" attribute="accountid" operator="eq" value="{agencyId}" />
                </filter>
                </filter>
                <link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="child">
                <link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="grandchild">
                    <link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="greatgrandchild" />
                </link-entity>
                </link-entity>
            </entity>
            </fetch>`,
    AgencyContactFetchXml: `<fetch>
  <entity name="contact">
    <attribute name="fullname" />
    <attribute name="parentcustomerid" />
    <filter type="or">
      <filter type="and">
        <condition attribute="statecode" operator="eq" value="0" />
        <filter type="or">
          <condition attribute="parentcustomerid" operator="eq" value="{parentAgency}" />
          <condition entityname="parent" attribute="accountid" operator="eq" value="{parentAgency}" />
          <condition entityname="grandparent" attribute="accountid" operator="eq" value="{parentAgency}" />
          <condition entityname="greatgrandparent" attribute="accountid" operator="eq" value="{parentAgency}" />
        </filter>
      </filter>
      <condition attribute="contactid" operator="eq" value="{UnknownAgentId}" />
    </filter>
    <link-entity name="account" from="accountid" to="parentcustomerid" link-type="outer" alias="agency">
      <attribute name="name" />
      <attribute name="er_officeid" />
      <link-entity name="account" from="accountid" to="parentaccountid" link-type="outer" alias="parent">
        <attribute name="name" />
        <link-entity name="account" from="accountid" to="parentaccountid" link-type="outer" alias="grandparent">
          <attribute name="name" />
          <link-entity name="account" from="accountid" to="parentaccountid" link-type="outer" alias="greatgrandparent">
            <attribute name="name" />
          </link-entity>
        </link-entity>
      </link-entity>
    </link-entity>
  </entity>
</fetch>
`,
    MBA_Ind_Medi_contactsFetch: `<fetch>
        <entity name="contact">
             <attribute name="contactid" />
            <attribute name="firstname" />
            <attribute name="lastname" />
            <attribute name="address1_city" />
            <attribute name="emailaddress1" />
            <attribute name="fullname" />
            <attribute name="parentcustomerid" />
            <attribute name="telephone1" />
            <attribute name="customertypecode" />
            <filter type="or">
            <filter type="and">
                <condition attribute="statecode" operator="eq" value="0" />
                <filter type="or">
                <condition attribute="parentcustomerid" operator="eq" value="{accountId}" />
                <condition entityname="parent" attribute="accountid" operator="eq" value="{accountId}" />
                <condition entityname="grandparent" attribute="accountid" operator="eq" value="{accountId}" />
                <condition entityname="greatgrandparent" attribute="accountid" operator="eq" value="{accountId}" />
                </filter>
            </filter>
            <condition attribute="contactid" operator="eq" value="{UnknownAgentId}" />
            </filter>
            <link-entity name="account" from="accountid" to="parentcustomerid" link-type="outer" alias="agency">
            <attribute name="name" />
            <attribute name="er_officeid" />
            <link-entity name="account" from="accountid" to="parentaccountid" link-type="outer" alias="parent">
                <attribute name="name" />
                <link-entity name="account" from="accountid" to="parentaccountid" link-type="outer" alias="grandparent">
                <attribute name="name" />
                <link-entity name="account" from="accountid" to="parentaccountid" link-type="outer" alias="greatgrandparent">
                    <attribute name="name" />
                </link-entity>
                </link-entity>
            </link-entity>
            </link-entity>
        </entity>
        </fetch>`
}

export async function onLoad(executionContext: Xrm.Events.EventContext) {
    const formContext = executionContext.getFormContext();
    await onPipelinePhaseChange(executionContext);
    formContext.getAttribute(FIELDS.stepname).addOnChange(onPipelinePhaseChange);
    hideShowFieldsForERSalesBPF(executionContext);
    formContext.getAttribute(FIELDS.Division)?.addOnChange(hideShowFieldsForERSalesBPF);
    formContext.getAttribute(FIELDS.OpportunityType)?.addOnChange(hideShowFieldsForERSalesBPF);
    formContext.getAttribute(FIELDS.QuotesAccepted)?.addOnChange(onChangeQuoteAcceptedOnBPF);
    formContext.getAttribute(FIELDS.QuotesAccepted)?.addOnChange(validateQuoteAccepted);
    formContext.getAttribute(FIELDS.CloseAs)?.addOnChange(validateQuoteAccepted);
    formContext.getAttribute(FIELDS.CreateCarrierQuotes).addOnChange(OnCreateCarrierQuoteSet);
    formContext.data.process.addOnPreStageChange(validateQuoteAccepted);

    formContext.getAttribute(FIELDS.customerid).addOnChange(onPotentialCustomerChange);
    filterPrimaryAssociationsByAgency(executionContext);

    formContext.getAttribute(FIELDS.er_agency).addOnChange(onAgencyChange);
    formContext.getAttribute(FIELDS.er_officeid).addOnChange(onOfficeChange);
    formContext.getAttribute(FIELDS.Division).addOnChange(onDivisionChange);
    formContext.getAttribute(FIELDS.RequestedEffectiveDate).addOnChange(onChangeofEffectiveDate);
    filterCustomerLookup(executionContext);

    filterAgentByAgency(executionContext);

    const agencyAgentLookupHandler = new AgencyAgentLookupHandler();
    formContext.getAttribute(FIELDS.Division)?.addOnChange(agencyAgentLookupHandler.setAgencyAgentLookup.bind(agencyAgentLookupHandler));

    onAnnualRevenueChange(executionContext);
    formContext.getAttribute(FIELDS.AnnualRevenue)?.addOnChange(onAnnualRevenueChange);
    // Added Parent contact changes event to clear the validation message when opportunity type changes from Indivisual/medicate to employer group. 
    formContext.getAttribute(FIELDS.Parentcontactid)?.addOnChange(onAnnualRevenueChange);
}

function onChangeofEffectiveDate(executionContext) {
    getEffectiveDateDifference(executionContext)
}

function onDivisionChange(executionContext) {
    getEffectiveDateDifference(executionContext);
    filterAgentByAgency(executionContext);
}

async function onAnnualRevenueChange(executionContext: Xrm.Events.EventContext) {
    const isAnyQuoteAccepted = await anyQuoteAccepted(executionContext);
    setAnnualRevenueRequired(executionContext.getFormContext(), isAnyQuoteAccepted);
}

function getEffectiveDateDifference(executionContext) {
    const formContext = executionContext.getFormContext();
    const division = formContext.getAttribute(FIELDS.Division)?.getValue();
    const effDate = formContext.getAttribute(FIELDS.RequestedEffectiveDate)?.getValue();
    const today = new Date();

    if (division == null || effDate == null)
        return

    const alertStrings = {
        confirmButtonLabel: MESSAGES.ok,
        text: '',
        title: MESSAGES.effectiveDateMessageTitle
    };

    const eff_date = new Date(effDate.getFullYear(), effDate.getMonth(), effDate.getDate());
    const cur_date = new Date(today.getFullYear(), today.getMonth(), today.getDate());

    const diffTime = cur_date.getTime() - eff_date.getTime();
    const days = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (division == DIVISION.EmersonRogers && days >= 45) {
        alertStrings.text = MESSAGES.effectiveDateMsgER;
        Xrm.Navigation.openAlertDialog(alertStrings);

    }
    else if (division == DIVISION.Mba && days >= 90) {
        alertStrings.text = MESSAGES.effectiveDateMsgMBA
        Xrm.Navigation.openAlertDialog(alertStrings);
    }
}

async function onPotentialCustomerChange(context) {
    const formContext = context.getFormContext();
    const division = formContext.getAttribute(FIELDS.Division)?.getValue();
    const agent = formContext.getAttribute(FIELDS.AgentId)?.getValue();

    await filterPrimaryAssociationsByAgency(context, true);
    await filterAgentByAgency(context);

    const modifiedAgent = formContext.getAttribute(FIELDS.AgentId)?.getValue();

    if (formContext.ui.getFormType() == 1 && agent) {
        if (division == DIVISION.Mba && (!modifiedAgent || agent[0].id != modifiedAgent[0].id)) {
            setLookupField(context, agent[0].id, agent[0].name, ENTITY.Contact, FIELDS.AgentId);
        }
    }
    const isAnyQuoteAccepted = await anyQuoteAccepted(context);
    setAnnualRevenueRequired(context, isAnyQuoteAccepted);
}

function OnCreateCarrierQuoteSet(context) {
    const formContext = context.getFormContext();

    const isCreateQuote = formContext.getAttribute(FIELDS.CreateCarrierQuotes).getValue();
    if (isCreateQuote)
        formContext.data.entity.save();

}

async function filterPrimaryAssociationsByAgency(context, isPotentialCustomerChange = false) {

    const formContext = context.getFormContext();
    const potentialCustomer = formContext.getAttribute(FIELDS.customerid).getValue();

    if (potentialCustomer) {
        if (isPotentialCustomerChange)
            formContext.getAttribute(FIELDS.er_primaryassociation).setValue(null);
        const potentialCustomerId = potentialCustomer[0]?.id;
        const filterFetchXml = CONFIG.PrimaryAssociationsByAgency.replace("{potentialCustomerId}", potentialCustomerId);
        const advanceFormLayoutXml = CONFIG.PrimaryAssociationAdvanceFormLayoutXml;
        const primaryAssociationLookupControl = formContext.getControl(FIELDS.er_primaryassociation);
        primaryAssociationLookupControl.addCustomView(LABELS.primaryAssociationViewId, ENTITY.account, LABELS.viewName, filterFetchXml, advanceFormLayoutXml, true);
    }
}

function onOfficeChange(executionContext) {
    filterCustomerLookup(executionContext);
    filterAgentByAgency(executionContext);
}

function onAgencyChange(context) {
    filterAgentByAgency(context);
    filterCustomerLookup(context);
}

function filterCustomerLookup(executionContext) {
    const formContext = executionContext.getFormContext();
    const office = formContext.getAttribute(FIELDS.er_officeid).getValue();
    const agency = formContext.getAttribute(FIELDS.er_agency).getValue();

    let filterXml = `<filter>
        <condition attribute="accountid" operator="not-null" />
      <condition attribute="er_accounttypechoice" operator="in">
        <value>4</value>
        <value>5</value>
        <value>6</value>
      </condition>`

    let officeId, agencyId;

    if (office) {
        officeId = office[0].id.replace(/[{}]/g, "");

        filterXml += `<filter type="or">
        <condition attribute="er_officeid" operator="eq" value="${officeId}" />
        <condition attribute="er_accounttypechoice" operator="ne" value="4" />
      </filter>`

    }
    if (agency) {
        agencyId = agency[0].id.replace(/[{}]/g, "");

        filterXml += ` <filter type="and">
        <condition attribute="er_currentbroker" operator="eq" value="${agencyId}" />
      </filter>`
    }
    filterXml += `</filter>`;

    const customerCtrl = formContext.getControl(FIELDS.customerid);

    customerCtrl.setEntityTypes(["account"])

    if (customerCtrl._customPreSearchHandler) {
        customerCtrl.removePreSearch(customerCtrl._customPreSearchHandler);
    }

    const newHandler = function () {
        customerCtrl.addCustomFilter(filterXml, "account");
    };

    customerCtrl._customPreSearchHandler = newHandler;

    customerCtrl.addPreSearch(newHandler);
}

async function filterAgentByAgency(context) {

    const formContext = context.getFormContext();
    const agency = formContext.getAttribute(FIELDS.er_agency).getValue();
    const AgentContactIdLookupControl = formContext.getControl(FIELDS.AgentContactId);
    const AgentIdLookupControl = formContext.getControl(FIELDS.AgentId);
    const division = formContext.getAttribute(FIELDS.Division)?.getValue();
    let accType;

    const parentCustomer = formContext.getAttribute(FIELDS.customerid)?.getValue();

    if (parentCustomer) {
        let parentCustomerId = parentCustomer[0].id.replace(/[{}]/g, '');

        const parentAcc = await Xrm.WebApi.retrieveRecord(ENTITY.account, parentCustomerId, `?$select=er_accounttypechoice&$filter=(accountid eq ${parentCustomerId})`);
        accType = parentAcc?.er_accounttypechoice;
    }


    let parentAccountId;
    let filterFetchXml;

    if (agency) {
        const agencyId = agency[0]?.id;

        parentAccountId = await getRelatedParentAndLocations(agencyId);
    }

    if (division == DIVISION.Mba || (accType == ACCOUNT_TYPE.Individual || accType == ACCOUNT_TYPE.Medicare)) {
        filterFetchXml = CONFIG.MBA_Ind_Medi_contactsFetch.replace(/{accountId}/g, parentAccountId ?? CONFIG.dummyGuid);
        filterFetchXml = filterFetchXml.replace(/{UnknownAgentId}/g, CONFIG.UnknownAgentId);
    }
    else {
        filterFetchXml = CONFIG.AgencyContactFetchXml.replace(/{parentAgency}/g, parentAccountId ?? CONFIG.dummyGuid);
        filterFetchXml = filterFetchXml.replace(/{UnknownAgentId}/g, CONFIG.UnknownAgentId);
    }

    AgentIdLookupControl?.addCustomView(LABELS.agentViewId, ENTITY.Contact, LABELS.agentViewName, filterFetchXml, CONFIG.AgentLayoutXml, true);
    AgentContactIdLookupControl?.addCustomView(LABELS.agentContactViewId, ENTITY.Contact, LABELS.agentViewName, filterFetchXml, CONFIG.AgentLayoutXml, true);
}

async function getRelatedParentAndLocations(accountId) {
    const accountIds: string[] = [];
    accountIds.push(accountId.replace(/[{}}]/g, ''));
    let parentAccountId;

    const fetchXml = CONFIG.TopParentFetchXml.replace(/{agencyId}/g, accountId);

    const result = await Xrm.WebApi.retrieveMultipleRecords(ENTITY.account, `?fetchXml=${encodeURIComponent(fetchXml)}`)
    if (result && result?.entities.length > 0) {
        parentAccountId = result.entities[0]['accountid'];
    }

    return parentAccountId;

}

async function validateQuoteAccepted(executionContext: any) {

    const formContext = executionContext.getFormContext();
    const clientacceptedcode = formContext.getAttribute(FIELDS.QuotesAccepted);
    const clientacceptedcodeValue = clientacceptedcode?.getValue();
    const closeas = formContext.getAttribute(FIELDS.CloseAs).getValue();

    const process = formContext.data.process;
    const activeStage = process?.getActiveStage();
    const activeStageName = activeStage?.getName();

    if (clientacceptedcodeValue || closeas == CLOSEAS.Won) {

        const result = await anyQuoteAccepted(executionContext);
        if (!result) {

            if (clientacceptedcode) {
                clientacceptedcode.setValue(false);
                onChangeQuoteAcceptedOnBPF(executionContext);
            }

            if (closeas)
                formContext.getAttribute(FIELDS.CloseAs).setValue(null);

            if (executionContext.getFormContext().data?.entity?.getIsDirty()
                && typeof (executionContext.getEventArgs()?.getSaveMode) != 'undefined'
                && executionContext.getEventArgs()?.getSaveMode() !== 70
                && executionContext.getEventArgs()?.getSaveMode() !== 1)
                formContext.data.save();

            displayAlert(MESSAGES.quoteAcceptValidationTitle, MESSAGES.quoteAcceptValidationMsg, MESSAGES.ok);
        }
    }
}

async function anyQuoteAccepted(executionContext: any) {

    const formContext = executionContext.getFormContext();
    const recordId = formContext.data.entity.getId();

    if (!recordId)
        return false;

    const opportunityId = recordId.replace(/[{}]/g, "");
    const queryOptions = `${MESSAGES.getStatusQuery} '${opportunityId}'`;
    const results = await Xrm.WebApi.retrieveMultipleRecords(ENTITY.Quote, queryOptions);
    const hasAccepted = results.entities.some(result => result.statuscode === QUOTESTATUSCODE.Accepted);

    return hasAccepted;
}

export async function onPipelinePhaseChange(executionContext: Xrm.Events.EventContext) {
    //ER-Opportunity - Sales Process - cfc36f6a-7427-f011-8c4e-000d3a310c66
    if (getActiveBPFStageId(executionContext) == FIELDS.ProcessId) {
        const formContext = executionContext.getFormContext();
        const stepNameAttr = formContext.getAttribute(FIELDS.stepname);
        const salesStageAttr = formContext.getAttribute(FIELDS.er_salesstagecode);
        const salesStageCtrl = formContext.getControl<Xrm.Controls.OptionSetControl>(FIELDS.er_salesstagecode);

        if (!stepNameAttr || !salesStageAttr || !salesStageCtrl) return;

        const stepName: any = stepNameAttr.getValue();

        const quotingStages = [SALESSTAGEPICKLISTLABES.Quoting, SALESSTAGEPICKLISTLABES.UWNegotiations, SALESSTAGEPICKLISTLABES.Requoting];
        const decidingStages = [SALESSTAGEPICKLISTLABES.Deciding, SALESSTAGEPICKLISTLABES.BrokerMeetingReview, SALESSTAGEPICKLISTLABES.CarrierUWLastLook, SALESSTAGEPICKLISTLABES.EmployerPresentation, SALESSTAGEPICKLISTLABES.FinalNegotiationsReview];

        try {

            const options = [
                { value: 122210000, label: SALESSTAGEPICKLISTLABES.Qualify },
                { value: 122210001, label: SALESSTAGEPICKLISTLABES.GatheringInfo },
                { value: 122210002, label: SALESSTAGEPICKLISTLABES.Quoting },
                { value: 122210003, label: SALESSTAGEPICKLISTLABES.UWNegotiations },
                { value: 122210004, label: SALESSTAGEPICKLISTLABES.Requoting },
                { value: 122210005, label: SALESSTAGEPICKLISTLABES.Deciding },
                { value: 122210006, label: SALESSTAGEPICKLISTLABES.BrokerMeetingReview },
                { value: 122210007, label: SALESSTAGEPICKLISTLABES.CarrierUWLastLook },
                { value: 122210008, label: SALESSTAGEPICKLISTLABES.EmployerPresentation },
                { value: 122210009, label: SALESSTAGEPICKLISTLABES.FinalNegotiationsReview },
                { value: 122210010, label: SALESSTAGEPICKLISTLABES.Installing },
                { value: 122210011, label: SALESSTAGEPICKLISTLABES.Closed },
                { value: 122210012, label: SALESSTAGEPICKLISTLABES.New }
            ]


            if (!options) return;

            (salesStageCtrl as any).clearOptions?.();

            let filteredOptions: any[] = [];

            if (quotingStages.includes(stepName) || (stepName && stepName.toLowerCase().includes(STAGES.Quoting.toLowerCase()))) {
                filteredOptions = options.filter((o: any) =>
                    quotingStages.includes(o.label)
                );

                const value = getOptionValueByLabel(options, STAGES.Quoting);

                if (value !== null) salesStageAttr.setValue(value);
                (salesStageCtrl as any).setDisabled?.(false);

            } else if (decidingStages.includes(stepName) || (stepName && stepName.toLowerCase().includes(STAGES?.Deciding?.toLowerCase()))) {

                filteredOptions = options.filter((o: any) =>
                    decidingStages.includes(o.label)
                );

                const value = getOptionValueByLabel(options, STAGES.Deciding);

                if (value !== null) salesStageAttr.setValue(value);
                (salesStageCtrl as any).setDisabled?.(false);

            } else {
                filteredOptions = options;
                (salesStageCtrl as any).setDisabled?.(true);
            }

            filteredOptions.forEach((option: any) => {

                if (!option.value || !option.label) {
                    return;
                }

                (salesStageCtrl as any).addOption?.({
                    text: option.label,
                    value: option.value
                });
            });


        } catch (error) {
            displayAlert(MESSAGES.exception, error, MESSAGES.ok);
        }
    }
}


export async function hideShowFieldsForERSalesBPF(executionContext: Xrm.Events.EventContext) {

    //Ref: 200814: MBA Individual Happy Path Requirements
    const formContext = executionContext.getFormContext();
    const attrDivision = formContext.getAttribute(FIELDS.Division);
    const attrOpportunityType = formContext.getAttribute(FIELDS.OpportunityType);


    const commonFields: string[] =
        [`header_process_${FIELDS.PotentialCustomer}`,
        `header_process_${FIELDS.Summary}`,
        `header_process_${FIELDS.AppointmentDate}`,
        `header_process_${FIELDS.QuoteSentOn}`,
        `header_process_${FIELDS.HowQuotesSent}`,
        `header_process_${FIELDS.FollowUpDate}`,
        `header_process_${FIELDS.ERSummary}`,
        `header_process_${FIELDS.QuotesAccepted}`,
        `header_process_${FIELDS.CreateInstallationCase}`,
        `header_process_${FIELDS.CloseAs}`,
        `header_process_${FIELDS.Currentsituation_1}`,
        `header_process_${FIELDS.InformationVerified}`
        ];

    const mbaMedicareFields: string[] =
        [`header_process_${FIELDS.PermissionToContactMethod}`,
        `header_process_${FIELDS.PermissionToContactDate}`,
        `header_process_${FIELDS.DateSOACompleted}`,
        `header_process_${FIELDS.Vantage65Profile}`,
        `header_process_${FIELDS.AllBenefitsAdded}`,
        ];

    const mbaIndividualFields: string[] =
        [
            `header_process_${FIELDS.ConsumerConsentForm}`,
            `header_process_${FIELDS.ConsumerConsentFormDateSent}`,
            `header_process_${FIELDS.ConsumerConsentFormDateReceived}`,
            `header_process_${FIELDS.AllBenefitsAdded}`
        ];
    try {
        //MBA and Individual
        const isMBAIndividual = attrDivision?.getValue() == 52 && attrOpportunityType?.getValue() == 122210003;
        console.log("isMBAIndividual : " + isMBAIndividual);

        const isMBAMedicare = attrDivision?.getValue() == 52 && attrOpportunityType?.getValue() == 122210004;
        console.log("isMBAMedicare : " + isMBAMedicare);

        if (isMBAIndividual == true) {
            const fieldsToShow: string[] = [...commonFields, ...mbaIndividualFields];
            showHideFieldBPFFields(executionContext, fieldsToShow, true);

        }
        else if (isMBAMedicare == true) {
            const fieldsToShow: string[] = [...commonFields, ...mbaMedicareFields];
            showHideFieldBPFFields(executionContext, fieldsToShow, true);
        }
        else {
            //SHOW or HIDE all fields 
            showHideFieldBPFFields(executionContext, commonFields, true);
        }

        const isAnyQuoteAccepted = await anyQuoteAccepted(executionContext);
        setAnnualRevenueRequired(formContext, isAnyQuoteAccepted);
    }
    catch (e) {
        console.log(e);
    }

}

function showHideFieldBPFFields(executionContext, fields: string[], showField: boolean) {
    const formContext = executionContext.getFormContext();
    formContext.ui.controls.forEach(function (control) {
        const controlName = control.getName();
        if (controlName.toLowerCase().startsWith('header_process_')) { //Consider onlt BPF fields
            if (fields.includes(controlName)) {
                if (controlName == `header_process_${FIELDS.HowQuotesSent}`) {
                    const QuoteSentOnAttrValue = formContext.getControl(`header_process_${FIELDS.QuoteSentOn}`).getAttribute()?.getValue();
                    if (QuoteSentOnAttrValue) {
                        control.setVisible(showField);
                    }
                    else {
                        control.setVisible(false);
                    }
                }
                else if (controlName == `header_process_${FIELDS.InformationVerified}`) {
                    onChangeQuoteAcceptedOnBPF(executionContext);
                }
                else {
                    control.setVisible(showField);
                    formContext.getControl(`${controlName}`).setVisible(showField);
                }
            }
            else {
                control.setVisible(!showField);  //false for MBA
                formContext.getControl(`${controlName}`).setVisible(!showField);
            }
        }
    });
}

function onChangeQuoteAcceptedOnBPF(executionContext) {
    const formContext = executionContext.getFormContext();
    const informationVerifiedControl = formContext.getControl(`header_process_${FIELDS.InformationVerified}`);
    const QuotesAcceptedAttrValue = formContext.getControl(`header_process_${FIELDS.QuotesAccepted}`)?.getAttribute()?.getValue();
    if (informationVerifiedControl) {
        if (QuotesAcceptedAttrValue) {
            informationVerifiedControl.setVisible(true);
            informationVerifiedControl.getAttribute().setRequiredLevel('required');
            informationVerifiedControl.setDisabled(false);
        }
        else {
            informationVerifiedControl.setVisible(true);
            informationVerifiedControl.getAttribute().setRequiredLevel('none');
            informationVerifiedControl.getAttribute().setValue(null);
            informationVerifiedControl.setDisabled(true);
        }
    }
}

function getActiveBPFStageId(executionContext) {
    var formContext = executionContext.getFormContext();
    const activeProcess = formContext.data.process.getActiveProcess();
    if (activeProcess) {
        const bpfName = activeProcess.getName();
        return activeProcess.getId();
    }

    return null;

}
function getOptionValueByLabel(options: any[], label: string): number | null {
    const match = options.find(
        o => o.Label?.UserLocalizedLabel?.Label === label
    );
    return match ? match.Value : null;
}

class AgencyAgentLookupHandler {
    // Bug# 265419
    // This is a class so we can preserve the previousValue across multiple calls to setAgencyAgentLookup when the branch field changes.
    // We need to know if the previous value was MBA so we can clear the agency and agent fields if the user changes away from MBA.   
    // We DONT want to clear if the fields if the division was initially blank and the user selects Emerson Rogers.
    private previousValue: number | undefined | null = undefined
    async setAgencyAgentLookup(executionContext: Xrm.Events.EventContext): Promise<void> {
        const formContext = executionContext.getFormContext();
        try {

            const division = formContext.getAttribute(FIELDS.Division)?.getValue();
            const currentUserId = Xrm.Utility.getGlobalContext().userSettings.userId;
            if (formContext.ui.getFormType() == 1) {
                if (division == DIVISION.Mba) {
                    const selectQuery = `?$select=${SYSTEMUSER_FIELDS.agencyid},${SYSTEMUSER_FIELDS.agentcontactid}`;
                    await Xrm.WebApi.retrieveRecord(ENTITY.systemuser, currentUserId, selectQuery).then(
                        (result) => {
                            const agencyid = result[SYSTEMUSER_FIELDS.agencyid];
                            const agencyid_name = result[`${SYSTEMUSER_FIELDS.agencyid}@OData.Community.Display.V1.FormattedValue`];
                            const agentcontactid = result[SYSTEMUSER_FIELDS.agentcontactid];
                            const agentcontactid_name = result[`${SYSTEMUSER_FIELDS.agentcontactid}@OData.Community.Display.V1.FormattedValue`];
                            if (agencyid && formContext.getAttribute(FIELDS.er_agency)) {
                                setLookupField(executionContext, agencyid, agencyid_name, ENTITY.account, FIELDS.er_agency);
                            }
                            if (agentcontactid && formContext.getAttribute(FIELDS.AgentId)) {
                                setLookupField(executionContext, agentcontactid, agentcontactid_name, ENTITY.Contact, FIELDS.AgentId);
                            }
                        },
                        (error) => {
                            console.log(error?.message);
                        }
                    );
                }
                else if (this.previousValue === DIVISION.Mba) {
                    formContext.getAttribute(FIELDS.er_agency)?.setValue(null);
                    formContext.getAttribute(FIELDS.AgentId)?.setValue(null);
                }
                this.previousValue = division;
            }
        } catch (error) {
            console.log(error);
        }
    }
}

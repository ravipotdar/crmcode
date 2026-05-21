import { displayAlert } from "./common";
import { PhoneCallActivity, PHONETYPE, Operation } from './ribbon_callactivity';

const FIELDS = {
    name: 'name',
    er_agencycontactid_value: '_er_agencycontactid_value',
    er_agentid: '_er_agentid_value',
    er_teamcode: 'er_teamcode',
    er_numeeeligible: 'er_numeeeligible',
    er_numeeenrolling: 'er_numeeenrolling',
    er_numeeonpayroll: 'er_numeeonpayroll',
    _er_agency_value: '_er_agency_value',
    _parentcontactid_value: '_parentcontactid_value',
    hsl_annualincome: 'hsl_annualincome',
    er_branchcode: 'er_branchcode',
    er_marketsegmentsizecode: 'er_marketsegmentsizecode',
    er_incumbentcode: 'er_incumbentcode',
    er_linesofcoveragecode: 'er_linesofcoveragecode',
    er_opportunitysubtypecode: 'er_opportunitysubtypecode',
    hsl_opportunitytypecode: 'hsl_opportunitytypecode',
    _customerid_value: '_customerid_value',
    er_probabilitycode: 'er_probabilitycode',

    NumEOnPayroll: "er_numeeonpayroll",
    NumOfWaiversCensus: "er_numofwaiverscensus",
    AtNefteWn: "er_atnefte_wn",
    BenefitsServiceTeamIdValue: "_er_benefitsserviceteamid_value",
    CoBrokerValue: "_er_cobroker_value",
    County: "er_county",
    DateOfBirth: "er_dateofbirth",
    ExternalReferralSource: "er_externalreferralsource",
    PayingReferral: "er_payingreferral",
    PrimaryAssociationIdValue: "_er_primaryassociation_value",
    ReferralContactValue: "_er_referralcontact_value",
    ReferralType: "er_referraltype",
    ReferredByAgencyValue: "_er_referredbyagency_value",
    AssociationValue: "_er_association_value",
    PlannedEffectiveDate: "hsl_plannedeffectivedate",
    SicCode: "er_siccode",
    Zip: "er_zip",
    Sateid_value: '_er_stateid_value',
    Referredbyinternaluser_value: '_er_referredbyinternaluser_value',
    OfficeId: "_er_officeid_value",
    er_followupdate: 'er_followupdate',
    description: 'description',
    agentid_value: '_er_agentid_value',
    parentcontactid_value: '_parentcontactid_value'

}

const ACCOUNTFIELDS = {
    telephone1: 'telephone1',
    mobilephone: 'mobilephone',
}

const ODATABINDINGS = {
    CoBroker: "er_cobroker@odata.bind",
    StateId: "er_stateid@odata.bind",
    PrimaryAssociationId: "er_PrimaryAssociation@odata.bind",
    BenefitsServiceTeamId: "er_BenefitsServiceTeamId@odata.bind",
    Association: "er_Association@odata.bind",
    ReferredByAgency: "er_ReferredbyAgency@odata.bind",
    ReferredByInternalUser: "er_ReferredbyInternalUser@odata.bind",
    ReferralContact: "er_ReferralContact@odata.bind",
    OfficeId: 'er_OfficeId@odata.bind',
};

const ENTITYPATHS = {
    Account: "/accounts",
    State: "/hsl_states",
    AccountAssociation: "/er_accountassociations",
    BenefitsServiceTeam: "/er_benefitsserviceteams",
    SystemUser: "/systemusers",
    Contact: "/contacts",
    Offices: 'er_offices'
};

const RELATEDFIELDS = {
    customerlookuplogicalname: "_customerid_value@Microsoft.Dynamics.CRM.lookuplogicalname",
    customerid_account: "customerid_account@odata.bind",
    customerid_contact: "customerid_contact@odata.bind",
    er_Agency: "er_Agency@odata.bind",
    er_AgentId: "er_AgentId@odata.bind",
    parentcontactid: "parentcontactid@odata.bind",
    er_AgencyContactId: "er_AgencyContactId@odata.bind",
}

const ENTITIES = {
    opportunity: 'opportunity',
    account: 'account',
    accounts: 'accounts',
    contact: 'contact',
    contacts: 'contacts',
    offices: 'er_offices',
    phonecall: 'phonecall',
    appointment: 'appointment',
    systemuser: 'systemuser'
}

const MESSAGES = {
    notFound: "Opportunity ID not found.",
    exception: 'Exception',
    error: "Error",
    ok: 'OK',
    Clone: ' - Clone',
    InProgress: 'Opportunity is being cloned. Please wait...',
    errorMessagePrefix: 'An error occurred while cloning the opportunity. Please try again. If the issue persists, refer to the following error for more details: ',
    telephoneRequired: 'Telephone1 number cannot be blank on associated'
}

let CONFIG = {
    commandId: "opportunity|NoRelationship|form|er.opportunity.ClickToCall.Command",
    AgentBusinessPhone: 'opportunity_agent_telephone1',
    AgentMobilePhone: 'opportunity_agent_mobilephone',
    CustomerBusinessPhone: 'opportunity_customer_telephone1',
    CustomerMobilePhone: 'opportunity_customer_mobilephone',
    PrefixBusiness: 'Business',
    PrefixMobile: 'Mobile',
    PrefixAgentBusiness: 'Agent Business',
    PrefixAgentMobile: 'Agent Mobile',
    PrefixCustomerBusiness: 'Customer Business',
    PrefixCustomerMobile: 'Customer Mobile',
}

export function cloneOpportunity(formContext: Xrm.FormContext) {
    try {
        progressIndicator(true);

        const opportunityId = formContext.data.entity.getId()?.replace("{", "").replace("}", "");

        if (!opportunityId) {
            displayAlert(MESSAGES.error, MESSAGES.notFound, MESSAGES.ok);
            progressIndicator(false);
            return;
        }

        const opportunitySelectQuery = Object.values(FIELDS).join(",");

        Xrm.WebApi.retrieveRecord("opportunity", opportunityId, `?$select=${opportunitySelectQuery}`)
            .then(

                function success(result) {

                    const er_agencycontactid = result[FIELDS.er_agencycontactid_value];
                    const er_agencyid = result[FIELDS._er_agency_value];
                    const er_agentid = result[FIELDS.er_agentid];
                    const parentcontactid = result[FIELDS._parentcontactid_value];
                    const customerid = result[FIELDS._customerid_value];
                    const customerid_lookuplogicalname = result[RELATEDFIELDS.customerlookuplogicalname];
                    const coBrokerId = result[FIELDS.CoBrokerValue];
                    const stateId = result[FIELDS.Sateid_value];
                    const primaryAssociationId = result[FIELDS.PrimaryAssociationIdValue];
                    const benefitsServiceTeamId = result[FIELDS.BenefitsServiceTeamIdValue];
                    const associationId = result[FIELDS.AssociationValue];
                    const referredByAgencyId = result[FIELDS.ReferredByAgencyValue];
                    const referredByInternalUserId = result[FIELDS.Referredbyinternaluser_value];
                    const referralContactId = result[FIELDS.ReferralContactValue];
                    const officeId = result[FIELDS.OfficeId];
                    let opportunityName = result?.name;

                    if (opportunityName && !opportunityName.includes(MESSAGES.Clone))
                        opportunityName += MESSAGES.Clone;

                    let record = {
                        name: opportunityName,
                        er_branchcode: result[FIELDS.er_branchcode],
                        hsl_opportunitytypecode: result[FIELDS.hsl_opportunitytypecode],
                        er_opportunitysubtypecode: result[FIELDS.er_opportunitysubtypecode],
                        er_marketsegmentsizecode: result[FIELDS.er_marketsegmentsizecode],
                        er_linesofcoveragecode: result[FIELDS.er_linesofcoveragecode],
                        er_numeeeligible: result[FIELDS.er_numeeeligible],
                        er_numeeenrolling: result[FIELDS.er_numeeenrolling],
                        er_numeeonpayroll: result[FIELDS.er_numeeonpayroll],
                        hsl_annualincome: result[FIELDS.hsl_annualincome],
                        er_incumbentcode: result[FIELDS.er_incumbentcode],
                        er_probabilitycode: result[FIELDS.er_probabilitycode],
                        er_teamcode: result[FIELDS.er_teamcode],
                        hsl_plannedeffectivedate: result[FIELDS.PlannedEffectiveDate],
                        er_county: result[FIELDS.County],
                        er_zip: result[FIELDS.Zip],
                        er_siccode: result[FIELDS.SicCode],
                        er_dateofbirth: result[FIELDS.DateOfBirth],
                        er_referraltype: result[FIELDS.ReferralType],
                        er_externalreferralsource: result[FIELDS.ExternalReferralSource],
                        er_payingreferral: result[FIELDS.PayingReferral],
                        er_atnefte_wn: result[FIELDS.AtNefteWn],
                        er_numofwaiverscensus: result[FIELDS.NumOfWaiversCensus]
                        //er_agentid:result[FIELDS.er_agentid]
                    };

                    if (customerid_lookuplogicalname === ENTITIES.account)
                        record[RELATEDFIELDS.customerid_account] = customerid != null ? `${ENTITYPATHS.Account}(${customerid})` : null;
                    else
                        record[RELATEDFIELDS.customerid_contact] = customerid != null ? `${ENTITYPATHS.Contact}(${customerid})` : null;

                    record[RELATEDFIELDS.er_Agency] = er_agencyid != null ? `${ENTITYPATHS.Account}(${er_agencyid})` : null;
                    record[RELATEDFIELDS.er_AgentId] = er_agentid != null ? `${ENTITYPATHS.Contact}(${er_agentid})` : null;
                    record[RELATEDFIELDS.parentcontactid] = parentcontactid != null ? `${ENTITYPATHS.Contact}(${parentcontactid})` : null;
                    record[RELATEDFIELDS.er_AgencyContactId] = er_agencycontactid != null ? `${ENTITYPATHS.Contact}(${er_agencycontactid})` : null;
                    record[ODATABINDINGS.CoBroker] = coBrokerId != null ? `${ENTITYPATHS.Account}(${coBrokerId})` : null;
                    record[ODATABINDINGS.StateId] = stateId != null ? `${ENTITYPATHS.State}(${stateId})` : null;
                    record[ODATABINDINGS.PrimaryAssociationId] = primaryAssociationId != null ? `${ENTITYPATHS.AccountAssociation}(${primaryAssociationId})` : null;
                    record[ODATABINDINGS.BenefitsServiceTeamId] = benefitsServiceTeamId != null ? `${ENTITYPATHS.BenefitsServiceTeam}(${benefitsServiceTeamId})` : null;
                    record[ODATABINDINGS.Association] = associationId != null ? `${ENTITYPATHS.Account}(${associationId})` : null;
                    record[ODATABINDINGS.ReferredByAgency] = referredByAgencyId != null ? `${ENTITYPATHS.Account}(${referredByAgencyId})` : null;
                    record[ODATABINDINGS.ReferredByInternalUser] = referredByInternalUserId != null ? `${ENTITYPATHS.SystemUser}(${referredByInternalUserId})` : null;
                    record[ODATABINDINGS.ReferralContact] = referralContactId != null ? `${ENTITYPATHS.Contact}(${referralContactId})` : null;
                    record[ODATABINDINGS.OfficeId] = officeId != null ? `${ENTITYPATHS.Offices}(${officeId})` : null;

                    Xrm.WebApi.createRecord(ENTITIES.opportunity, record).then(
                        function success(result) {
                            progressIndicator(false);
                            Xrm.Navigation.openForm({
                                entityName: ENTITIES.opportunity,
                                entityId: result.id
                            });
                        },
                        function (error) {
                            progressIndicator(false);
                            displayAlert(MESSAGES.error, `${MESSAGES.errorMessagePrefix} ${error.message ?? error}`, MESSAGES.ok);
                        }
                    );
                },
                function (error) {
                    progressIndicator(false);
                    displayAlert(MESSAGES.error, `${MESSAGES.errorMessagePrefix} ${error.message ?? error}`, MESSAGES.ok);
                }
            );

    } catch (error: any) {
        progressIndicator(false);
        displayAlert(MESSAGES.exception, `${MESSAGES.errorMessagePrefix} ${error.message ?? error}`, MESSAGES.ok);
    }
}

export function progressIndicator(isShow: boolean) {
    if (isShow)
        Xrm.Utility.showProgressIndicator(MESSAGES.InProgress);
    else
        Xrm.Utility.closeProgressIndicator();
}

export async function noContact(formContext: Xrm.FormContext, selectedIds: string[]) {
    const selectedId = selectedIds?.length > 0 ? selectedIds[0] : null;
    const phone = new PhoneCallActivity(formContext, Operation.NoContact, ENTITIES.opportunity, selectedId);
    await phone.performOperation();
}
export async function contactNoAppt(formContext: Xrm.FormContext, selectedIds: string[]) {
    const selectedId = selectedIds?.length > 0 ? selectedIds[0] : null;
    const phone = new PhoneCallActivity(formContext, Operation.ContactNoAppt, ENTITIES.opportunity, selectedId);
    await phone.performOperation();
}
export async function callAndAppointment(formContext: Xrm.FormContext, selectedIds: string[]) {
    const selectedId = selectedIds?.length > 0 ? selectedIds[0] : null;
    const phone = new PhoneCallActivity(formContext, Operation.CallAndAppointment, ENTITIES.opportunity, selectedId);
    await phone.performOperation();
}
export async function clickToCall(formContext: Xrm.FormContext, CommandProperties, selectedIds: string[]) {

    const controlId = CommandProperties.SourceControlId;
    const selectedId = selectedIds?.length > 0 ? selectedIds[0] : null;

    const phoneMap = new Map<string, string>([
        [CONFIG.AgentBusinessPhone, PHONETYPE.opportunity_agent_telephone1],
        [CONFIG.AgentMobilePhone, PHONETYPE.opportunity_agent_mobilephone],
        [CONFIG.CustomerBusinessPhone, PHONETYPE.opportunity_customer_telephone1],
        [CONFIG.CustomerMobilePhone, PHONETYPE.opportunity_customer_mobilephone]
    ]);

    const match = [...phoneMap.keys()].find(key => controlId.endsWith(key));
    const phoneType = match ? phoneMap.get(match) : null;

    if (phoneType) {
        const phone = new PhoneCallActivity(formContext, Operation.ClickToCall, ENTITIES.opportunity, selectedId, phoneType);
        await phone.performOperation();
    }
}

export async function populateDynamicMenu(formContext, commandProperties, selectedIds: string[] = null) {

    let contactTelephone1 = '';
    let contactMobilePhone = '';
    let agentTelephone1 = '';
    let agentMobilePhone = '';

    const agentContactViewCtrl = formContext.ui.quickForms.get("AgentContactPhoneDetails");
    const parentContactViewCtrl = formContext.ui.quickForms.get("ParentContactPhoneDetails");

    if (agentContactViewCtrl && agentContactViewCtrl.isLoaded()) {

        const telephone1Attr = agentContactViewCtrl.getAttribute(ACCOUNTFIELDS.telephone1);
        const mainPhoneAttr = agentContactViewCtrl.getAttribute(ACCOUNTFIELDS.mobilephone);

        if (telephone1Attr) {
            agentTelephone1 = telephone1Attr.getValue() ? CONFIG.PrefixAgentBusiness + ' ' + telephone1Attr.getValue() : null;
        }

        if (mainPhoneAttr) {
            agentMobilePhone = mainPhoneAttr.getValue() ? CONFIG.PrefixAgentMobile + ' ' + mainPhoneAttr.getValue() : null;
        }
    }

    if (parentContactViewCtrl && parentContactViewCtrl.isLoaded()) {

        const telephone1Attr = parentContactViewCtrl.getAttribute(ACCOUNTFIELDS.telephone1);
        const mainPhoneAttr = parentContactViewCtrl.getAttribute(ACCOUNTFIELDS.mobilephone);

        if (telephone1Attr) {
            contactTelephone1 = telephone1Attr.getValue() ? CONFIG.PrefixCustomerBusiness + ' ' + telephone1Attr.getValue() : null;
        }

        if (mainPhoneAttr) {
            contactMobilePhone = mainPhoneAttr.getValue() ? CONFIG.PrefixCustomerMobile + ' ' + mainPhoneAttr.getValue() : null;
        }
    }

    let menuButtonXml = '';

    if (agentTelephone1 || agentMobilePhone || contactTelephone1 || contactMobilePhone) {

        if (agentTelephone1)
            menuButtonXml += `<Button Alt="${agentTelephone1}" ModernImage="$webresource:er_/image/ClickToCall_Select.svg" Command="${CONFIG.commandId}" Id="er.account.Section10.Section.Controls.opportunity_agent_telephone1" LabelText="${agentTelephone1}" Sequence="${agentTelephone1}" TemplateAlias="o1" ToolTipTitle="${agentTelephone1}" ToolTipDescription="${agentTelephone1}" />`;

        if (agentMobilePhone)
            menuButtonXml += `<Button Alt="${agentMobilePhone}" ModernImage="$webresource:er_/image/ClickToCall_Select.svg" Command="${CONFIG.commandId}" Id="er.account.Section10.Section.Controls.opportunity_agent_mobilephone" LabelText="${agentMobilePhone}" Sequence="${agentMobilePhone}" TemplateAlias="o1" ToolTipTitle="${agentMobilePhone}" ToolTipDescription="${agentMobilePhone}" />`;

        if (contactTelephone1)
            menuButtonXml += `<Button Alt="${contactTelephone1}" ModernImage="$webresource:er_/image/ClickToCall_Select.svg" Command="${CONFIG.commandId}" Id="er.account.Section10.Section.Controls.opportunity_customer_telephone1" LabelText="${contactTelephone1}" Sequence="${contactTelephone1}" TemplateAlias="o1" ToolTipTitle="${contactTelephone1}" ToolTipDescription="${contactTelephone1}" />`;

        if (contactMobilePhone)
            menuButtonXml += `<Button Alt="${contactMobilePhone}" ModernImage="$webresource:er_/image/ClickToCall_Select.svg" Command="${CONFIG.commandId}" Id="er.account.Section10.Section.Controls.opportunity_customer_mobilephone" LabelText="${contactMobilePhone}" Sequence="${contactMobilePhone}" TemplateAlias="o1" ToolTipTitle="${contactMobilePhone}" ToolTipDescription="${contactMobilePhone}" />`;
    }
    else
        menuButtonXml += `<Button Alt="No Phone # Available" ModernImage="$webresource:er_/image/ClickToCall_Select.svg" Command="opportunity|NoRelationship|form|er.opportunity.NoPhoneAvailable.Command" Id="er.account.Section10.Section.Controls.nophone" LabelText="No Phone # Available" Sequence="10" TemplateAlias="o1" ToolTipTitle="No Phone # Available" ToolTipDescription="No Phone # Available" />`;


    let menuXml = `<Menu Id="er.account.Flyout.AccountPhonecall.Menu">`;
    menuXml += `<MenuSection Id="er.account.Section10.SectionAccountPhonecall" Sequence="11" DisplayMode="Menu16">`;
    menuXml += '<Controls Id="er.account.Section10.SectionAccountPhonecall.ControlsAccountPhonecall">';
    menuXml += menuButtonXml;
    menuXml += `</Controls>`;
    menuXml += `</MenuSection>`;
    menuXml += `</Menu>`;
    commandProperties["PopulationXML"] = menuXml;
}



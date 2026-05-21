/* eslint no-unused-vars: 0 */
/* eslint @typescript-eslint/no-unused-vars: 0 */
import EventContext = Xrm.Events.EventContext;
import FormContext = Xrm.FormContext;
import * as Common from './common';
import { ROLES } from "./common";
import { PhoneCallActivity, PHONETYPE, Operation, MadeContact, BranchCode, EntityDetails } from './ribbon_callactivity';
const OPTIONSETS = {
    BrokerLeadType: {
        relationshipType: 'customertypecode',
        brokerTypeCode: 'er_brokerleadtypecode',
        leadtypecode: 'er_leadtypecode'
    },

    LeadTypeCode: {
        Agency: 1,
        CoBroker_Aquisition: 11,
        CoBroker_Partnership: 12
    },

    StatusCode: {
        PendingCRMChampion: 122210004
    },

    StateCode: {
        Open: 0
    }

}
export const ENTITY = {
    lead: 'lead',
    phonecall: 'phonecall',
    appointment: 'appointment',
    account: 'account',
    contact: 'contact',
    systemuser: 'systemuser'
}
interface ILead {
    telephone1: string | null;
    mobilephone: string | null;
}
const FIELD = {
    brokerTypeCode: 'er_brokerleadtypecode',
    leadtypecode: 'er_leadtypecode',
    status: 'statecode',
    statusreason: 'statuscode',
    telephone1: 'telephone1',
    mobilephone: 'mobilephone',
    leadid: 'leadid',
    subject: 'subject',
    parentaccountid: 'parentaccountid',
    parentcontactid: 'parentcontactid',
    description: 'description'
}
const CONFIG = {
    commandId: 'er.lead.Command.ClickToCall',
    PrefixBusiness: 'Business',
    PrefixMobile: 'Mobile',
    FlyoutHomeGridId: 'lead|NoRelationship|home|',
    FlyoutFormId: 'lead|NoRelationship|form|',
    FlyoutButtonBusinessPhoneId: 'BusinessPhone',
    FlyoutButtonMobilePhoneId: 'MobilePhone'
}

export function leadQualifyButtonCheck(context) {
    const formContext = context;
    var leadType = formContext.getAttribute(FIELD.leadtypecode).getValue();

    if ((leadType === OPTIONSETS.LeadTypeCode.Agency)) {
        if (Common.hasRole(ROLES.erCrmChampion) || Common.hasRole(ROLES.systemAdmin)) {
            return true;
        }
        else {
            return false;
        }
    }
    else {
        return true;
    }
}

export function leadApprovebuttonCheck(context) {
    const formContext = context;
    var leadType = formContext.getAttribute(FIELD.leadtypecode).getValue();
    console.log("Lead type -- " + leadType);

    if ((leadType === OPTIONSETS.LeadTypeCode.Agency)) {
        if (Common.hasRole(ROLES.erCrmChampion) || Common.hasRole(ROLES.systemAdmin)) {
            return false;
        }
        else {
            return true;
        }
    }
    else {
        return false;
    }
}

export function ClickApproveButton(context) {
    var formContext = context;
    formContext.getAttribute(FIELD.status).setValue(OPTIONSETS.StateCode.Open);
    formContext.getAttribute(FIELD.statusreason).setValue(OPTIONSETS.StatusCode.PendingCRMChampion);
    formContext.data.entity.save();
}

export async function OpenClickToCallFlyout(commandProperties, formContext, selectedControlAllItemIds: string[]) {
    let commandIdFormatted;
    let businessPhone: string | null;
    let mobilePhone: string | null;
    if (formContext.getGrid && selectedControlAllItemIds?.length > 0) {
        const leadId = selectedControlAllItemIds[0];
        const leadDetails = await getLeadRecord(leadId);
        if (leadDetails) {
            businessPhone = leadDetails.telephone1;
            mobilePhone = leadDetails.mobilephone;
        }
        commandIdFormatted = CONFIG.FlyoutHomeGridId + CONFIG.commandId;
    }
    else {
        businessPhone = formContext.getAttribute(FIELD.telephone1)?.getValue();
        mobilePhone = formContext.getAttribute(FIELD.mobilephone)?.getValue();
        commandIdFormatted = CONFIG.FlyoutFormId + CONFIG.commandId;
    }

 let menuButtonXml = '';
    if (businessPhone || mobilePhone) {
        if (businessPhone) {
            businessPhone = `${CONFIG.PrefixBusiness} ${businessPhone}`;
        }
        if (mobilePhone) {
            mobilePhone = `${CONFIG.PrefixMobile} ${mobilePhone}`;
        }

        if (businessPhone) {
            menuButtonXml += `<Button Alt="${businessPhone}" ModernImage="$webresource:er_/image/ClickToCall_Select.svg" Command="${commandIdFormatted}" Id="er.lead.Section10.Section.Controls.BusinessPhone" LabelText="${businessPhone}" Sequence="10" TemplateAlias="o1" ToolTipTitle="${businessPhone}" ToolTipDescription="${businessPhone}" />`;
        }
        if (mobilePhone) {
            menuButtonXml += `<Button Alt="${mobilePhone}" ModernImage="$webresource:er_/image/ClickToCall_Select.svg" Command="${commandIdFormatted}" Id="er.lead.Section10.Section.Controls.MobilePhone" LabelText="${mobilePhone}" Sequence="10" TemplateAlias="o1" ToolTipTitle="${mobilePhone}" ToolTipDescription="${mobilePhone}" />`;
        }
    }
    else
        menuButtonXml += `<Button Alt="No Phone # Available" ModernImage="$webresource:er_/image/ClickToCall_Select.svg" Command="lead|NoRelationship|form|er.lead.NoPhoneAvailable.Command" Id="er.account.Section10.Section.Controls.nophone" LabelText="No Phone # Available" Sequence="10" TemplateAlias="o1" ToolTipTitle="No Phone # Available" ToolTipDescription="No Phone # Available" />`;


    let menuXml = `<Menu Id="er.lead.Flyout.LeadPhonecall.Menu">`;
    menuXml += `<MenuSection Id="er.lead.Section10.SectionLeadPhonecall" Sequence="11" DisplayMode="Menu16">`;
    menuXml += '<Controls Id="er.lead.Section10.SectionLeadPhonecall.ControlsLeadPhonecall">';
    menuXml += menuButtonXml;
    menuXml += `</Controls>`;
    menuXml += `</MenuSection>`;
    menuXml += `</Menu>`;
    commandProperties["PopulationXML"] = menuXml;
}

export async function clickToCall(CommandProperties, formContext, selectedIds: string[]) {
    var controlId = CommandProperties.SourceControlId;
    const selectedId = selectedIds?.length > 0 ? selectedIds[0] : null;
    let phoneType;
    if (controlId.endsWith(CONFIG.FlyoutButtonBusinessPhoneId)) {
        phoneType = PHONETYPE.lead_telephone1;
    }
    else if (controlId.endsWith(CONFIG.FlyoutButtonMobilePhoneId)) {
        phoneType = PHONETYPE.lead_mobilephone;
    }
    if (phoneType) {
        const phone = new PhoneCallActivity(formContext, Operation.ClickToCall, ENTITY.lead, selectedId, phoneType);
        await phone.performOperation();
        await phone.openClickToCallActivity();
    }
}

export async function noContact(formContext, selectedIds: string[]) {
    const selectedId = selectedIds?.length > 0 ? selectedIds[0] : null;
    const phone = new PhoneCallActivity(formContext, Operation.NoContact, ENTITY.lead, selectedId);
    await phone.performOperation();
}

export async function contactNoAppt(formContext, selectedIds: string[]) {
    const selectedId = selectedIds?.length > 0 ? selectedIds[0] : null;
    const phone = new PhoneCallActivity(formContext, Operation.ContactNoAppt, ENTITY.lead, selectedId);
    await phone.performOperation();
}
export async function callAndAppointment(formContext, selectedIds: string[]) {
    const selectedId = selectedIds?.length > 0 ? selectedIds[0] : null;
    const phone = new PhoneCallActivity(formContext, Operation.CallAndAppointment, ENTITY.lead, selectedId);
    await phone.performOperation();
}

export function hideFlyout() {
    return false;
}

export async function getLeadRecord(leadId: string): Promise<ILead> {
    let leadDetails: ILead = {
        telephone1: null, mobilephone: null
    };
    try {
        await Xrm.WebApi.retrieveRecord(ENTITY.lead, leadId, `?$select=telephone1,mobilephone`).then(
            async (result) => {
                if (result) {
                    leadDetails = {
                        telephone1: result[FIELD.telephone1],
                        mobilephone: result[FIELD.mobilephone],
                    }

                }
            },
            async (error) => {
                console.log(error);
            }
        );
    } catch (error) {
        console.log(error);
    }
    return leadDetails;
}











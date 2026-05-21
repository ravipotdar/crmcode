/* eslint no-unused-vars: 0 */
/* eslint @typescript-eslint/no-unused-vars: 0 */
import EventContext = Xrm.Events.EventContext;
import FormContext = Xrm.FormContext;
//import { Operation, MadeContact, BranchCode, EntityDetails } from './callactivitybase';
import { PhoneCallActivity, PHONETYPE, Operation, MadeContact, BranchCode, EntityDetails, ENTITY, FIELD } from './ribbon_callactivity';

const VIEW = {
    MyActiveContact: {
        Name: "My Active Contacts",
        Id: "00000000-0000-0000-00aa-000010001003"
    }
}

const FIELDS = {
    fullName: 'fullName',
    firstname: 'firstname',
    lastname: 'lastname',
    parentcustomerid: 'parentcustomerid',
    telephone1: 'telephone1',
    mobilephone: 'mobilephone',
    description: 'description'
}

const LABEL = {
    madeContact: 'Made Contact',
    noContact: 'No Contact',
    pcButton: 'PC Button',
    appointmentWith: 'Appointment with',
    agent: 'Agent',
    customerContact: 'Customer Contact',
    controlEndsWithBusinessPhone: 'BusinessPhone',
    controlEndsWithMobilePhone: 'MobilePhone',
    phoneTypeBusiness: 'Business',
    phoneTypeMobile: 'Mobile',
    commandForm: 'contact|NoRelationship|form|',
    commandHome: 'contact|NoRelationship|home|',
    commandClickToCall: 'er.contact.Command.ClickToCall'

}

const ENTITIES = {
    Contact: 'contact',
    Account: 'account',
    Systemuser: 'systemuser',
    Appointment: 'appointment',
    Phonecall: 'phonecall'
}

const FORMID = {
    appointmentFormId: "f5af0c79-97db-4c3f-8d7e-62b53d9062d4",
    phonecallFormId: "a91390a5-99bb-4d10-9eee-3a5c87f841f1",
}

interface IContact {
    telephone1?: string,
    mobilephone?: string
}


export function IsValidViewToShowSendEmailButton(context) {
    return context.getViewSelector().getCurrentView().name.toLowerCase() == VIEW.MyActiveContact.Name.toLowerCase();
}

export async function noContact(formContext: Xrm.FormContext, selectedIds: string[]) {
    const selectedId = selectedIds?.length > 0 ? selectedIds[0] : null;
    const phone = new PhoneCallActivity(formContext, Operation.NoContact, ENTITY.contact, selectedId);
    await phone.performOperation();
}

export async function contactNoAppt(formContext: Xrm.FormContext, selectedIds: string[]) {
    const selectedId = selectedIds?.length > 0 ? selectedIds[0] : null;
    const phone = new PhoneCallActivity(formContext, Operation.ContactNoAppt, ENTITY.contact, selectedId);
    await phone.performOperation();
}

export async function callAndAppointment(formContext: Xrm.FormContext, selectedIds: string[]) {
    const selectedId = selectedIds?.length > 0 ? selectedIds[0] : null;
    const phone = new PhoneCallActivity(formContext, Operation.CallAndAppointment, ENTITY.contact, selectedId);
    await phone.performOperation();
}


export function hideFlyout() {
    return false;
}

export async function getContactRecord(contactid: string): Promise<IContact> {
    let leadDetails: IContact = {
        telephone1: null, mobilephone: null
    };
    try {
        await Xrm.WebApi.retrieveRecord(ENTITY.contact, contactid, `?$select=${FIELD.telephone1},${FIELD.mobilephone}`).then(
            async (result) => {
                if (result) {
                    leadDetails = {
                        telephone1: result[FIELDS.telephone1],
                        mobilephone: result[FIELDS.mobilephone],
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

export async function OpenClickToCallFlyout(commandProperties, formContext, selectedControlAllItemIds: string[]) {
    var commandId = LABEL.commandClickToCall;//'er.contact.Command.ClickToCall';
    let commandIdFormatted = "contact|NoRelationship|home|" + commandId;

    let contactId: string | null;
    let businessPhone: string | null;
    let mobilePhone: string | null;
    if (formContext.getGrid && selectedControlAllItemIds?.length > 0) {
        contactId = selectedControlAllItemIds[0];
        const contactDetail = await getContactRecord(contactId);
        if (contactDetail) {
            businessPhone = contactDetail.telephone1;
            mobilePhone = contactDetail.mobilephone;
        }
        commandIdFormatted = LABEL.commandHome + commandId//"contact|NoRelationship|home|" + commandId;
    }
    else {
        contactId = formContext.data.entity.getId().replace(/[{}]/g, "");
        businessPhone = formContext.getAttribute(FIELDS.telephone1)?.getValue();
        mobilePhone = formContext.getAttribute(FIELDS.mobilephone)?.getValue();
        commandIdFormatted = LABEL.commandForm + commandId //"contact|NoRelationship|form|" + commandId;
    }

    let menuButtonXml = '';

    if (businessPhone || mobilePhone) {

        if (businessPhone) {
            businessPhone = `${LABEL.phoneTypeBusiness} ${businessPhone}`;
        }
        if (mobilePhone) {
            mobilePhone = `${LABEL.phoneTypeMobile} ${mobilePhone}`;
        }

        if (businessPhone) {
            menuButtonXml += `<Button Alt="${businessPhone}" ModernImage="$webresource:er_/image/ClickToCall_Select.svg" Command="${commandIdFormatted}" Id="er.contact.Section10.Section.Controls.1BusinessPhone" LabelText="${businessPhone}" Sequence="10" TemplateAlias="o1" ToolTipTitle="${businessPhone}" ToolTipDescription="${businessPhone}" />`;
        }
        if (mobilePhone) {
            menuButtonXml += `<Button Alt="${mobilePhone}" ModernImage="$webresource:er_/image/ClickToCall_Select.svg" Command="${commandIdFormatted}" Id="er.contact.Section10.Section.Controls.1MobilePhone" LabelText="${mobilePhone}" Sequence="10" TemplateAlias="o1" ToolTipTitle="${mobilePhone}" ToolTipDescription="${mobilePhone}" />`;
        }
    }
   else
        menuButtonXml += `<Button Alt="No Phone # Available" ModernImage="$webresource:er_/image/ClickToCall_Select.svg" Command="contact|NoRelationship|form|er.contact.NoPhoneAvailable.Command" Id="er.account.Section10.Section.Controls.nophone" LabelText="No Phone # Available" Sequence="10" TemplateAlias="o1" ToolTipTitle="No Phone # Available" ToolTipDescription="No Phone # Available" />`;

    let menuXml = `<Menu Id="er.contact.Flyout.ContactPhonecall.Menu">`;
    menuXml += `<MenuSection Id="er.contact.Section10.SectionContactPhonecall" Sequence="11" DisplayMode="Menu16">`;
    menuXml += '<Controls Id="er.contact.Section10.SectionContactPhonecall.ControlsLeadPhonecall">'
    menuXml += menuButtonXml;
    menuXml += `</Controls>`;
    menuXml += `</MenuSection>`;
    menuXml += `</Menu>`;
    commandProperties["PopulationXML"] = menuXml;
}

export async function clickToCall(CommandProperties, formContext, selectedIds: string[]) {
    const controlId = CommandProperties.SourceControlId;
    const selectedId = selectedIds?.length > 0 ? selectedIds[0] : null;
    let phoneType;
    if (controlId.endsWith(LABEL.controlEndsWithBusinessPhone)) {
        phoneType = PHONETYPE.contact_telephone1;
    }
    else if (controlId.endsWith(LABEL.controlEndsWithMobilePhone)) {
        phoneType = PHONETYPE.contact_mobilephone;
    }
    if (phoneType) {
        const phone = new PhoneCallActivity(formContext, Operation.ClickToCall, ENTITY.contact, selectedId, phoneType);
        await phone.performOperation();
        await phone.openClickToCallActivity();
    }
}



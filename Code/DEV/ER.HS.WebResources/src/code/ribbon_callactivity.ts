import { FILE } from "dns";

export enum Operation {
    NoContact = 1,
    ContactNoAppt = 2,
    CallAndAppointment = 3,
    ClickToCall = 4
}

export enum MadeContact {
    No = 0,
    Yes = 1
}

export enum BranchCode {
    EmersonRogers = 51,
    MBA = 52
}

export class EntityDetails {
    id: string;
    name: string;
    entityType: string;

    constructor(id: string, name: string, entityType: string) {
        this.id = id;
        this.name = name;
        this.entityType = entityType;
    }
}
export const ENTITY = {
    lead: 'lead',
    phonecall: 'phonecall',
    appointment: 'appointment',
    account: 'account',
    contact: 'contact',
    systemuser: 'systemuser',
    opportunity: 'opportunity'
}
export const FIELD = {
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
    description: 'description',
    fullName: 'fullname',
    firstname: 'firstname',
    lastname: 'lastname',
    parentcustomerid: 'parentcustomerid',
    contactid: 'contactid',
    er_followupdate: 'er_followupdate',
    agentid_value: '_er_agentid_value',
    parentcontactid_value: '_parentcontactid_value',
    name: 'name',
    er_agentid: '_er_agentid_value',
    er_teamcode: 'er_teamcode',
    er_branchcode: 'er_branchcode',
    customerid_value: '_customerid_value',
    agentid: 'er_agentid',
    customerid: 'customerid',
    primarycontactid_value: '_primarycontactid_value',
    primarycontactid: 'primarycontactid'
}
export const ODATANAMEBINDINGS = {
    parentaccountidname: '_parentaccountid_value@OData.Community.Display.V1.FormattedValue',
    parentcontactidname: '_parentcontactid_value@OData.Community.Display.V1.FormattedValue',
    parentcustomeridname: '_parentcustomerid_value@OData.Community.Display.V1.FormattedValue',
    customername: '_customerid_value@OData.Community.Display.V1.FormattedValue',
    agentname: '_er_agentid_value@OData.Community.Display.V1.FormattedValue',
    primarycontactidname: '_primarycontactid_value@OData.Community.Display.V1.FormattedValue'

}
export const FORMID = {
    appointmentFormId: "f5af0c79-97db-4c3f-8d7e-62b53d9062d4",
    phonecallFormId: "a91390a5-99bb-4d10-9eee-3a5c87f841f1",
}
export const PHONETYPE = {
    lead_telephone1: 'lead_telephone1',
    lead_mobilephone: 'lead_mobilephone',
    contact_telephone1: 'contact_telephone1',
    contact_mobilephone: 'contact_mobilephone',
    account_mainphone: 'account_mainphone',
    account_telephone1: 'account_telephone1',
    account_mobilephone: 'account_mobilephone',
    opportunity_agent_telephone1: 'opportunity_agent_telephone1',
    opportunity_agent_mobilephone: 'opportunity_agent_mobilephone',
    opportunity_customer_telephone1: 'opportunity_customer_telephone1',
    opportunity_customer_mobilephone: 'opportunity_customer_mobilephone',
}

export interface IActivity {
    id: string | null;
    telephone1: string | null;
    mobilephone: string | null;
    businessphone: string | null;
    subject: string | null;
    regardingaccountid: string | null;
    regardingcontactid: string | null;
    description: string | null;
    regardingaccountidname: string | null;
    regardingcontactidname: string | null;
    businessmobilephone: string | null,
}

export const LABEL = {
    madeContact: 'Made Contact',
    noContact: 'No Contact',
    pcButton: 'PC Button',
    appointmentWith: 'Appointment with',
    agent: 'Agent',
    customerContact: 'Customer Contact'
}

export class FormContextHelper {
    private formContext;
    private gridRecordId: string;
    public activity: IActivity;
    public entityName: string = "";
    public branchCode: string = "";
    public followupdate: string = "";


    constructor(formContext, entityName: string, gridRecordId: string) {
        this.formContext = formContext;
        this.gridRecordId = gridRecordId;
        this.entityName = entityName;

        this.activity = {
            id: null,
            subject: null,
            telephone1: null,
            mobilephone: null,
            regardingaccountid: null,
            regardingcontactid: null,
            description: null,
            regardingaccountidname: null,
            regardingcontactidname: null,
            businessphone: null,
            businessmobilephone: null,
        }
    }

    async initializeActivity(): Promise<void> {
        switch (this.entityName) {
            case ENTITY.account: {
                if (this.gridRecordId) {

                    const result = await Xrm.WebApi.retrieveRecord(ENTITY.account, this.gridRecordId, `?$select=${FIELD.name},${FIELD.telephone1},${FIELD.description},${FIELD.primarycontactid_value}`);

                    if (result) {
                        this.activity = {
                            id: this.gridRecordId,
                            subject: result[FIELD.name],
                            telephone1: result[FIELD.telephone1],
                            mobilephone: '',//result[FIELD.mobilephone],
                            description: result[FIELD.description],
                            regardingaccountid: this.gridRecordId,
                            regardingaccountidname: result[FIELD.name],
                            regardingcontactid: result[FIELD.primarycontactid_value],
                            regardingcontactidname: result[ODATANAMEBINDINGS.primarycontactidname],
                            businessphone: null,
                            businessmobilephone: null,
                        }
                    }
                }
                else {
                    let contactTelephone1 = '';
                    let contactMobilePhone = '';

                    const quickViewCtrl = this.formContext.ui.quickForms.get("contactquickform");
                    if (quickViewCtrl && quickViewCtrl.isLoaded()) {
                        contactTelephone1 = quickViewCtrl.getAttribute(FIELD.telephone1)?.getValue();
                        contactMobilePhone = quickViewCtrl.getAttribute(FIELD.mobilephone)?.getValue();
                    }

                    const primarycontact = this.formContext.getAttribute(FIELD.primarycontactid).getValue();
                    this.activity = {
                        id: this.formContext.data.entity.getId(),
                        subject: this.formContext.data.entity.getPrimaryAttributeValue(),
                        telephone1: this.formContext.getAttribute(FIELD.telephone1).getValue(),
                        mobilephone: contactMobilePhone,
                        description: this.formContext.getAttribute(FIELD.description).getValue(),
                        regardingaccountid: this.formContext.data.entity.getId(),
                        regardingaccountidname: this.formContext.data.entity.getPrimaryAttributeValue(),
                        regardingcontactid: primarycontact ? primarycontact[0].id : null,
                        regardingcontactidname: primarycontact ? primarycontact[0].name : null,
                        businessphone: contactTelephone1,
                        businessmobilephone: null,
                    }
                }
            }
                break;
            case ENTITY.opportunity: {
                let rcontactid: string;
                let rcontactidname: string;
                if (this.gridRecordId) {
                    const result = await Xrm.WebApi.retrieveRecord(ENTITY.opportunity, this.gridRecordId, `?$select=${FIELD.name},${FIELD.er_branchcode},${FIELD.er_followupdate},${FIELD.description},${FIELD.parentcontactid_value},${FIELD.agentid_value}, ${FIELD.customerid_value}`);
                    if (result) {
                        this.branchCode = result[FIELD.er_branchcode];
                        this.followupdate = result[FIELD.er_followupdate];

                        if (this.branchCode == BranchCode.EmersonRogers.toString()) {
                            rcontactid = result[FIELD.agentid_value];
                            rcontactidname == result[ODATANAMEBINDINGS.agentname];
                        }
                        else {
                            rcontactid = result[FIELD.parentcontactid_value];
                            rcontactidname = result[ODATANAMEBINDINGS.parentcontactidname];
                        }

                        this.activity = {
                            id: this.gridRecordId,
                            subject: result[FIELD.name],
                            telephone1: '',// result[FIELD.telephone1],
                            mobilephone: '',//result[FIELD.mobilephone],
                            description: result[FIELD.description],
                            regardingaccountid: result[FIELD.customerid_value],
                            regardingaccountidname: result[ODATANAMEBINDINGS.customername],
                            regardingcontactid: rcontactid,
                            regardingcontactidname: rcontactidname,
                            businessphone: null,
                            businessmobilephone: null,
                        }
                    }
                }
                else {

                    let contactTelephone1 = '';
                    let contactMobilePhone = '';
                    let agentTelephone1 = '';
                    let agentMobilePhone = '';

                    const agentContactViewCtrl = this.formContext.ui.quickForms.get("AgentContactPhoneDetails");
                    const parentContactViewCtrl = this.formContext.ui.quickForms.get("ParentContactPhoneDetails");

                    if (agentContactViewCtrl && agentContactViewCtrl.isLoaded()) {
                        agentTelephone1 = agentContactViewCtrl.getAttribute(FIELD.telephone1)?.getValue();
                        agentMobilePhone = agentContactViewCtrl.getAttribute(FIELD.mobilephone)?.getValue();
                    }

                    if (parentContactViewCtrl && parentContactViewCtrl.isLoaded()) {
                        contactTelephone1 = parentContactViewCtrl.getAttribute(FIELD.telephone1)?.getValue();
                        contactMobilePhone = parentContactViewCtrl.getAttribute(FIELD.mobilephone)?.getValue();
                    }

                    this.branchCode = this.formContext.getAttribute(FIELD.er_branchcode).getValue();
                    this.followupdate = this.formContext.getAttribute(FIELD.er_followupdate).getValue();
                    const customer = this.formContext.getAttribute(FIELD.customerid).getValue();
                    const agent = this.formContext.getAttribute(FIELD.agentid).getValue();
                    const parentcontact = this.formContext.getAttribute(FIELD.parentcontactid).getValue();

                    if (this.branchCode == BranchCode.EmersonRogers.toString()) {
                        rcontactid = agent ? agent[0].id : null;
                        rcontactidname == agent ? agent[0].name : null;
                    }
                    else {
                        rcontactid = parentcontact ? parentcontact[0].id : null;
                        rcontactidname = parentcontact ? parentcontact[0].name : null;
                    }

                    this.activity = {
                        id: this.formContext.data.entity.getId(),
                        subject: this.formContext.data.entity.getPrimaryAttributeValue(),
                        telephone1: agentTelephone1,
                        mobilephone: agentMobilePhone,
                        regardingaccountid: customer ? customer[0].id : null,
                        regardingcontactid: rcontactid,
                        description: this.formContext.getAttribute(FIELD.description)?.getValue(),
                        regardingaccountidname: customer ? customer[0].name : null,
                        regardingcontactidname: rcontactidname,
                        businessphone: contactTelephone1,
                        businessmobilephone: contactMobilePhone,
                    }
                }
            }
                break;
            case ENTITY.contact: {
                if (this.gridRecordId) {
                    const result = await Xrm.WebApi.retrieveRecord(ENTITY.contact, this.gridRecordId, `?$select=${FIELD.fullName},_${FIELD.parentcustomerid}_value,${FIELD.mobilephone},${FIELD.telephone1},${FIELD.description},${FIELD.telephone1},${FIELD.mobilephone}`);
                    if (result) {
                        this.activity = {
                            id: this.gridRecordId,
                            subject: result[FIELD.fullName],
                            telephone1: result[FIELD.telephone1],
                            mobilephone: result[FIELD.mobilephone],
                            regardingaccountid: result[`_${FIELD.parentcustomerid}_value`],
                            regardingcontactid: result[FIELD.contactid],
                            description: result[FIELD.description],
                            regardingaccountidname: result[ODATANAMEBINDINGS.parentcustomeridname],
                            regardingcontactidname: result[FIELD.fullName],
                            businessphone: null,
                            businessmobilephone: null,
                        }
                    }
                }
                else {
                    const contactid = this.formContext.data.entity.getId();
                    const name = this.formContext.data.entity.getPrimaryAttributeValue();
                    const parentAccount = this.formContext.getAttribute(FIELD.parentcustomerid)?.getValue();

                    this.activity = {
                        id: this.formContext.data.entity.getId(),
                        subject: name,
                        telephone1: this.formContext.getAttribute(FIELD.telephone1)?.getValue(),
                        mobilephone: this.formContext.getAttribute(FIELD.mobilephone)?.getValue(),
                        regardingaccountid: parentAccount ? parentAccount[0].id : null,
                        regardingcontactid: contactid,
                        description: this.formContext.getAttribute(FIELD.description)?.getValue(),
                        regardingaccountidname: parentAccount ? parentAccount[0].name : null,
                        regardingcontactidname: name,
                        businessphone: null,
                        businessmobilephone: null,
                    }
                }
            }
                break;
            case ENTITY.lead: {
                if (this.gridRecordId) {

                    const result = await Xrm.WebApi.retrieveRecord(ENTITY.lead, this.gridRecordId, `?$select=${FIELD.subject},${FIELD.leadid},${FIELD.telephone1},${FIELD.mobilephone},_${FIELD.parentaccountid}_value,_${FIELD.parentcontactid}_value,${FIELD.description}`);
                    if (result) {
                        this.activity = {
                            id: this.gridRecordId,
                            subject: result[FIELD.subject],
                            telephone1: result[FIELD.telephone1],
                            mobilephone: result[FIELD.mobilephone],
                            regardingaccountid: result[`_${FIELD.parentaccountid}_value`],
                            regardingcontactid: result[`_${FIELD.parentcontactid}_value`],
                            description: result[FIELD.description],
                            regardingaccountidname: result[ODATANAMEBINDINGS.parentaccountidname],
                            regardingcontactidname: result[ODATANAMEBINDINGS.parentcontactidname],
                            businessphone: null,
                            businessmobilephone: null,
                        }
                    }
                }
                else {
                    const parentAccount = this.formContext.getAttribute(FIELD.parentaccountid)?.getValue();
                    const parentContact = this.formContext.getAttribute(FIELD.parentcontactid)?.getValue()
                    this.activity = {
                        id: this.formContext.data.entity.getId(),
                        subject: this.formContext.getAttribute(FIELD.subject)?.getValue(),
                        telephone1: this.formContext.getAttribute(FIELD.telephone1)?.getValue(),
                        mobilephone: this.formContext.getAttribute(FIELD.mobilephone)?.getValue(),
                        regardingaccountid: parentAccount ? parentAccount[0].id : null,
                        regardingcontactid: parentContact ? parentContact[0].id : null,
                        description: this.formContext.getAttribute(FIELD.description)?.getValue(),
                        regardingaccountidname: parentAccount ? parentAccount[0].name : null,
                        regardingcontactidname: parentContact ? parentContact[0].name : null,
                        businessphone: null,
                        businessmobilephone: null,
                    }
                }
            }
        }
    }

    async regardingEntityDetails() {
        const id = this.activity.id;
        const name = this.activity.subject;
        return new EntityDetails(id, name, this.entityName);
    }
}

export class PhoneCallActivity {
    private operation: Operation
    private formContextHelper: FormContextHelper;
    private phoneType: string;
    constructor(formContext: Xrm.FormContext, operation: Operation, entityName: string, gridRecordId: string = null, phoneType: string = null) {
        this.formContextHelper = new FormContextHelper(formContext, entityName, gridRecordId);
        this.operation = operation;
        this.phoneType = phoneType;
    }

    public async performOperation(): Promise<void> {

        await this.formContextHelper.initializeActivity();

        switch (this.operation) {
            case Operation.NoContact:
                this.openPhoneCallActivity(MadeContact.No);
                break;
            case Operation.ContactNoAppt:
                this.openPhoneCallActivity(MadeContact.Yes);
                break;
            case Operation.CallAndAppointment:
                this.openAppointment();
                break;
            case Operation.ClickToCall:
                this.openClickToCallActivity();
                break;
            default:
                console.log("Unknown operation");
        }
    }


    async openPhoneCallActivity(madeContact: MadeContact = MadeContact.No): Promise<void> {
        try {
            const globalContext = Xrm.Utility.getGlobalContext();
            const regarding = await this.formContextHelper.regardingEntityDetails();
            const parameters = this.buildPhoneCallParameters(madeContact, globalContext, regarding);

            const entityFormOptions: Xrm.Navigation.EntityFormOptions = {
                entityName: ENTITY.phonecall,
                formId: FORMID.phonecallFormId,
                openInNewWindow: true
            };


            if (parameters) {
                const success = await Xrm.Navigation.openForm(entityFormOptions, parameters);
                console.log(success);
            }
        } catch (error) {
            console.log(error);
        }
    }

    private buildPhoneCallParameters(madeContact: MadeContact, globalContext: Xrm.GlobalContext, regarding: EntityDetails): Record<string, any> {

        const parameters: Record<string, any> = {
            subject: madeContact === MadeContact.Yes ? `${LABEL.madeContact} - ${regarding.name}` : `${LABEL.noContact} - ${regarding.name}`,
            regardingobjectid: regarding,
            er_regardingaccountid: this.getAccountEntityDetails(),
            er_regardingcontactid: this.getContactEntityDetails(),
            category: LABEL.pcButton,
            subcategory: this.operation == Operation.NoContact ? LABEL.noContact : (this.operation == Operation.ContactNoAppt ? LABEL.madeContact : null),
            from: this.operation != Operation.ContactNoAppt ? { id: globalContext.userSettings.userId, entityType: ENTITY.systemuser, name: globalContext.userSettings.userName } : null,
            ownerid: this.operation != Operation.ContactNoAppt ? { id: globalContext.userSettings.userId, entityType: ENTITY.systemuser, name: globalContext.userSettings.userName } : null,
            description: this.formContextHelper.activity.description,
            er_followupdate: this.formContextHelper.followupdate ? this.formContextHelper.followupdate : null,
        };

        if (madeContact) {
            parameters.er_ismadecontact = madeContact;
        }

        return parameters;
    }

    async openAppointment(): Promise<void> {
        try {
            const regarding = await this.formContextHelper.regardingEntityDetails();

            const parameters: Record<string, any> = {
                regardingobjectid: { id: regarding.id, entityType: ENTITY.lead, name: regarding.name },
                er_regardingaccountid: this.getAccountEntityDetails(),
                er_regardingcontactid: this.getContactEntityDetails(),
            };

            const entityFormOptions: Xrm.Navigation.EntityFormOptions = {
                entityName: ENTITY.appointment,
                formId: FORMID.appointmentFormId,
                openInNewWindow: true
            };

            const success = await Xrm.Navigation.openForm(entityFormOptions, parameters);
            console.log(success);
        } catch (error) {
            console.log(error);
        }
    }

    private getAccountEntityDetails() {
        if (this.formContextHelper.activity.regardingaccountid) {
            const customerId = this.formContextHelper.activity.regardingaccountid;
            const customerName = this.formContextHelper.activity.regardingaccountidname;
            return { id: customerId, entityType: ENTITY.account, name: customerName };
        }
        return null;
    }

    private getContactEntityDetails() {
        if (this.formContextHelper.activity.regardingcontactid) {
            const customerId = this.formContextHelper.activity.regardingcontactid;
            const customerName = this.formContextHelper.activity.regardingcontactidname;
            return { id: customerId, entityType: ENTITY.contact, name: customerName };
        }
        return null;
    }

    public async openClickToCallActivity() {

        switch (this.formContextHelper.entityName) {
            case ENTITY.lead:
            case ENTITY.contact:
                if (this.phoneType == PHONETYPE.lead_telephone1 || this.phoneType == PHONETYPE.contact_telephone1) {
                    this.openCallLink(this.formContextHelper.activity.telephone1);
                }
                if (this.phoneType == PHONETYPE.lead_mobilephone || this.phoneType == PHONETYPE.contact_mobilephone) {
                    this.openCallLink(this.formContextHelper.activity.mobilephone);
                }
                break;
            case ENTITY.account:
                {
                    switch (this.phoneType) {
                        case PHONETYPE.account_mainphone:
                            this.openCallLink(this.formContextHelper.activity.telephone1);
                            break;
                        case PHONETYPE.account_telephone1:
                            this.openCallLink(this.formContextHelper.activity.businessphone);
                            break;
                        case PHONETYPE.account_mobilephone:
                            this.openCallLink(this.formContextHelper.activity.mobilephone);
                            break;
                        default:
                            break;
                    }
                }
                break;
            case ENTITY.opportunity:
                {
                    switch (this.phoneType) {
                        case PHONETYPE.opportunity_agent_telephone1:
                            this.openCallLink(this.formContextHelper.activity.telephone1);
                            break;
                        case PHONETYPE.opportunity_agent_mobilephone:
                            this.openCallLink(this.formContextHelper.activity.mobilephone);
                            break;
                        case PHONETYPE.opportunity_customer_telephone1:
                            this.openCallLink(this.formContextHelper.activity.businessphone);
                            break;
                        case PHONETYPE.opportunity_customer_mobilephone:
                            this.openCallLink(this.formContextHelper.activity.businessmobilephone);
                            break;
                        default:
                            break;
                    }
                }
                break;
            default:
                break;
        }
    }

    private openCallLink(phoneNumber: string) {
        const callLink = "tel:+1" + phoneNumber.replace(/\D/g , "");
        window.open(callLink, '_blank');
    }
}

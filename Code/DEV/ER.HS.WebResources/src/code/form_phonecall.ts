import {validateAndFormatPhone } from "./common"; 

const FIELDS = {
    SubCategory: 'subcategory',
    MadeContact: 'er_ismadecontact',
    RegardingObject: 'regardingobjectid',
    Subject:'subject',
    phonenumber:'phonenumber'
}
 
const CONFIG = {
	MESSAGE: {
        PhoneValidationMessage:"Invalid phone number. Please use the format (xxx) xxx-xxxx or (xxx) xxx-xxxx ext. xxxxx.",
    }
}

export function onLoad(executionContext) {

    var formContext = executionContext.getFormContext();

    formContext.getAttribute(FIELDS.SubCategory).addOnChange(onSubCategoryChange);
    formContext.getAttribute(FIELDS.MadeContact).addOnChange(onMadeContactChange);

    onSubCategoryChange(executionContext);
    onMadeContactChange(executionContext);
    formContext.getAttribute(FIELDS.phonenumber)?.addOnChange(validatePhoneNumber);
}

function onMadeContactChange(executionContext) {
    try {
        const formContext = executionContext.getFormContext();
        const regardingObject = formContext.getAttribute(FIELDS.RegardingObject).getValue();
        const subject = formContext.getAttribute(FIELDS.Subject);
        const madeContact = formContext.getAttribute(FIELDS.MadeContact).getValue();

        if (regardingObject && regardingObject[0]?.name) {
            if (madeContact) {
                 subject.setValue(`Made Contact - ${regardingObject[0]?.name}`);
            } else {
               subject.setValue(`No Contact - ${regardingObject[0]?.name}`);
            }
        }
    } catch (error) {
        console.log(error);
    }
}


function onSubCategoryChange(executionContext) {
    try {
        const formContext = executionContext.getFormContext();
        const subCategoryValue = formContext.getAttribute(FIELDS.SubCategory).getValue();
        const madeContact = formContext.getControl(FIELDS.MadeContact);

        if (subCategoryValue) {
            madeContact.setDisabled?.(true);
        } else {
            madeContact.setDisabled?.(false);
        }
    } catch (error) {
        console.log(error);
    }
}

export function validatePhoneNumber(executionContext: Xrm.Events.EventContext): void {
    validateAndFormatPhone(executionContext,FIELDS.phonenumber,CONFIG.MESSAGE.PhoneValidationMessage);
}
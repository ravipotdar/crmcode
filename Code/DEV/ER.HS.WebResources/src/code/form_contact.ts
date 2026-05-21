import EventContext = Xrm.Events.EventContext;
import {validateAndFormatPhone } from "./common"; 
 
const FIELD = {
	telephone1: 'telephone1',
    mobilephone: 'mobilephone',
	fax: 'fax'
}

const CONFIG = {
	MESSAGE: {
        PhoneValidationMessage:"Invalid phone number. Please use the format (xxx) xxx-xxxx or (xxx) xxx-xxxx ext. xxxxx.",
		FaxValidationMessage:"Invalid fax number. Please use the format (xxx) xxx-xxxx or (xxx) xxx-xxxx ext. xxxxx."
    }
}

export function onLoad(context: EventContext) {
	const formContext = context.getFormContext();
	formContext.getAttribute(FIELD.telephone1)?.addOnChange(validateTelephone1);
	formContext.getAttribute(FIELD.mobilephone)?.addOnChange(validateMobilePhone);
	formContext.getAttribute(FIELD.fax)?.addOnChange(validateFax);
}

export function validateTelephone1(executionContext: Xrm.Events.EventContext): void {
	validateAndFormatPhone(executionContext,FIELD.telephone1,CONFIG.MESSAGE.PhoneValidationMessage);
}

export function validateMobilePhone(executionContext: Xrm.Events.EventContext): void {
	validateAndFormatPhone(executionContext,FIELD.mobilephone,CONFIG.MESSAGE.PhoneValidationMessage)
}

export function validateFax(executionContext: Xrm.Events.EventContext): void {
	validateAndFormatPhone(executionContext,FIELD.fax,CONFIG.MESSAGE.FaxValidationMessage)
}


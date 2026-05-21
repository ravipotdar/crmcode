var er;
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/code/ribbon_callactivity.ts":
/*!*****************************************!*\
  !*** ./src/code/ribbon_callactivity.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BranchCode: () => (/* binding */ BranchCode),
/* harmony export */   ENTITY: () => (/* binding */ ENTITY),
/* harmony export */   EntityDetails: () => (/* binding */ EntityDetails),
/* harmony export */   FIELD: () => (/* binding */ FIELD),
/* harmony export */   FORMID: () => (/* binding */ FORMID),
/* harmony export */   FormContextHelper: () => (/* binding */ FormContextHelper),
/* harmony export */   LABEL: () => (/* binding */ LABEL),
/* harmony export */   MadeContact: () => (/* binding */ MadeContact),
/* harmony export */   ODATANAMEBINDINGS: () => (/* binding */ ODATANAMEBINDINGS),
/* harmony export */   Operation: () => (/* binding */ Operation),
/* harmony export */   PHONETYPE: () => (/* binding */ PHONETYPE),
/* harmony export */   PhoneCallActivity: () => (/* binding */ PhoneCallActivity)
/* harmony export */ });
var Operation;
(function (Operation) {
    Operation[Operation["NoContact"] = 1] = "NoContact";
    Operation[Operation["ContactNoAppt"] = 2] = "ContactNoAppt";
    Operation[Operation["CallAndAppointment"] = 3] = "CallAndAppointment";
    Operation[Operation["ClickToCall"] = 4] = "ClickToCall";
})(Operation || (Operation = {}));
var MadeContact;
(function (MadeContact) {
    MadeContact[MadeContact["No"] = 0] = "No";
    MadeContact[MadeContact["Yes"] = 1] = "Yes";
})(MadeContact || (MadeContact = {}));
var BranchCode;
(function (BranchCode) {
    BranchCode[BranchCode["EmersonRogers"] = 51] = "EmersonRogers";
    BranchCode[BranchCode["MBA"] = 52] = "MBA";
})(BranchCode || (BranchCode = {}));
class EntityDetails {
    constructor(id, name, entityType) {
        this.id = id;
        this.name = name;
        this.entityType = entityType;
    }
}
const ENTITY = {
    lead: 'lead',
    phonecall: 'phonecall',
    appointment: 'appointment',
    account: 'account',
    contact: 'contact',
    systemuser: 'systemuser',
    opportunity: 'opportunity'
};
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
};
const ODATANAMEBINDINGS = {
    parentaccountidname: '_parentaccountid_value@OData.Community.Display.V1.FormattedValue',
    parentcontactidname: '_parentcontactid_value@OData.Community.Display.V1.FormattedValue',
    parentcustomeridname: '_parentcustomerid_value@OData.Community.Display.V1.FormattedValue',
    customername: '_customerid_value@OData.Community.Display.V1.FormattedValue',
    agentname: '_er_agentid_value@OData.Community.Display.V1.FormattedValue',
    primarycontactidname: '_primarycontactid_value@OData.Community.Display.V1.FormattedValue'
};
const FORMID = {
    appointmentFormId: "f5af0c79-97db-4c3f-8d7e-62b53d9062d4",
    phonecallFormId: "a91390a5-99bb-4d10-9eee-3a5c87f841f1",
};
const PHONETYPE = {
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
};
const LABEL = {
    madeContact: 'Made Contact',
    noContact: 'No Contact',
    pcButton: 'PC Button',
    appointmentWith: 'Appointment with',
    agent: 'Agent',
    customerContact: 'Customer Contact'
};
class FormContextHelper {
    constructor(formContext, entityName, gridRecordId) {
        this.entityName = "";
        this.branchCode = "";
        this.followupdate = "";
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
        };
    }
    async initializeActivity() {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s;
        switch (this.entityName) {
            case ENTITY.account:
                {
                    if (this.gridRecordId) {
                        const result = await Xrm.WebApi.retrieveRecord(ENTITY.account, this.gridRecordId, `?$select=${FIELD.name},${FIELD.telephone1},${FIELD.description},${FIELD.primarycontactid_value}`);
                        if (result) {
                            this.activity = {
                                id: this.gridRecordId,
                                subject: result[FIELD.name],
                                telephone1: result[FIELD.telephone1],
                                mobilephone: '',
                                description: result[FIELD.description],
                                regardingaccountid: this.gridRecordId,
                                regardingaccountidname: result[FIELD.name],
                                regardingcontactid: result[FIELD.primarycontactid_value],
                                regardingcontactidname: result[ODATANAMEBINDINGS.primarycontactidname],
                                businessphone: null,
                                businessmobilephone: null,
                            };
                        }
                    }
                    else {
                        let contactTelephone1 = '';
                        let contactMobilePhone = '';
                        const quickViewCtrl = this.formContext.ui.quickForms.get("contactquickform");
                        if (quickViewCtrl && quickViewCtrl.isLoaded()) {
                            contactTelephone1 = (_a = quickViewCtrl.getAttribute(FIELD.telephone1)) === null || _a === void 0 ? void 0 : _a.getValue();
                            contactMobilePhone = (_b = quickViewCtrl.getAttribute(FIELD.mobilephone)) === null || _b === void 0 ? void 0 : _b.getValue();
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
                        };
                    }
                }
                break;
            case ENTITY.opportunity:
                {
                    let rcontactid;
                    let rcontactidname;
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
                                telephone1: '',
                                mobilephone: '',
                                description: result[FIELD.description],
                                regardingaccountid: result[FIELD.customerid_value],
                                regardingaccountidname: result[ODATANAMEBINDINGS.customername],
                                regardingcontactid: rcontactid,
                                regardingcontactidname: rcontactidname,
                                businessphone: null,
                                businessmobilephone: null,
                            };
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
                            agentTelephone1 = (_c = agentContactViewCtrl.getAttribute(FIELD.telephone1)) === null || _c === void 0 ? void 0 : _c.getValue();
                            agentMobilePhone = (_d = agentContactViewCtrl.getAttribute(FIELD.mobilephone)) === null || _d === void 0 ? void 0 : _d.getValue();
                        }
                        if (parentContactViewCtrl && parentContactViewCtrl.isLoaded()) {
                            contactTelephone1 = (_e = parentContactViewCtrl.getAttribute(FIELD.telephone1)) === null || _e === void 0 ? void 0 : _e.getValue();
                            contactMobilePhone = (_f = parentContactViewCtrl.getAttribute(FIELD.mobilephone)) === null || _f === void 0 ? void 0 : _f.getValue();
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
                            description: (_g = this.formContext.getAttribute(FIELD.description)) === null || _g === void 0 ? void 0 : _g.getValue(),
                            regardingaccountidname: customer ? customer[0].name : null,
                            regardingcontactidname: rcontactidname,
                            businessphone: contactTelephone1,
                            businessmobilephone: contactMobilePhone,
                        };
                    }
                }
                break;
            case ENTITY.contact:
                {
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
                            };
                        }
                    }
                    else {
                        const contactid = this.formContext.data.entity.getId();
                        const name = this.formContext.data.entity.getPrimaryAttributeValue();
                        const parentAccount = (_h = this.formContext.getAttribute(FIELD.parentcustomerid)) === null || _h === void 0 ? void 0 : _h.getValue();
                        this.activity = {
                            id: this.formContext.data.entity.getId(),
                            subject: name,
                            telephone1: (_j = this.formContext.getAttribute(FIELD.telephone1)) === null || _j === void 0 ? void 0 : _j.getValue(),
                            mobilephone: (_k = this.formContext.getAttribute(FIELD.mobilephone)) === null || _k === void 0 ? void 0 : _k.getValue(),
                            regardingaccountid: parentAccount ? parentAccount[0].id : null,
                            regardingcontactid: contactid,
                            description: (_l = this.formContext.getAttribute(FIELD.description)) === null || _l === void 0 ? void 0 : _l.getValue(),
                            regardingaccountidname: parentAccount ? parentAccount[0].name : null,
                            regardingcontactidname: name,
                            businessphone: null,
                            businessmobilephone: null,
                        };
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
                        };
                    }
                }
                else {
                    const parentAccount = (_m = this.formContext.getAttribute(FIELD.parentaccountid)) === null || _m === void 0 ? void 0 : _m.getValue();
                    const parentContact = (_o = this.formContext.getAttribute(FIELD.parentcontactid)) === null || _o === void 0 ? void 0 : _o.getValue();
                    this.activity = {
                        id: this.formContext.data.entity.getId(),
                        subject: (_p = this.formContext.getAttribute(FIELD.subject)) === null || _p === void 0 ? void 0 : _p.getValue(),
                        telephone1: (_q = this.formContext.getAttribute(FIELD.telephone1)) === null || _q === void 0 ? void 0 : _q.getValue(),
                        mobilephone: (_r = this.formContext.getAttribute(FIELD.mobilephone)) === null || _r === void 0 ? void 0 : _r.getValue(),
                        regardingaccountid: parentAccount ? parentAccount[0].id : null,
                        regardingcontactid: parentContact ? parentContact[0].id : null,
                        description: (_s = this.formContext.getAttribute(FIELD.description)) === null || _s === void 0 ? void 0 : _s.getValue(),
                        regardingaccountidname: parentAccount ? parentAccount[0].name : null,
                        regardingcontactidname: parentContact ? parentContact[0].name : null,
                        businessphone: null,
                        businessmobilephone: null,
                    };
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
class PhoneCallActivity {
    constructor(formContext, operation, entityName, gridRecordId = null, phoneType = null) {
        this.formContextHelper = new FormContextHelper(formContext, entityName, gridRecordId);
        this.operation = operation;
        this.phoneType = phoneType;
    }
    async performOperation() {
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
    async openPhoneCallActivity(madeContact = MadeContact.No) {
        try {
            const globalContext = Xrm.Utility.getGlobalContext();
            const regarding = await this.formContextHelper.regardingEntityDetails();
            const parameters = this.buildPhoneCallParameters(madeContact, globalContext, regarding);
            const entityFormOptions = {
                entityName: ENTITY.phonecall,
                formId: FORMID.phonecallFormId,
                openInNewWindow: true
            };
            if (parameters) {
                const success = await Xrm.Navigation.openForm(entityFormOptions, parameters);
                console.log(success);
            }
        }
        catch (error) {
            console.log(error);
        }
    }
    buildPhoneCallParameters(madeContact, globalContext, regarding) {
        const parameters = {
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
    async openAppointment() {
        try {
            const regarding = await this.formContextHelper.regardingEntityDetails();
            const parameters = {
                regardingobjectid: { id: regarding.id, entityType: ENTITY.lead, name: regarding.name },
                er_regardingaccountid: this.getAccountEntityDetails(),
                er_regardingcontactid: this.getContactEntityDetails(),
            };
            const entityFormOptions = {
                entityName: ENTITY.appointment,
                formId: FORMID.appointmentFormId,
                openInNewWindow: true
            };
            const success = await Xrm.Navigation.openForm(entityFormOptions, parameters);
            console.log(success);
        }
        catch (error) {
            console.log(error);
        }
    }
    getAccountEntityDetails() {
        if (this.formContextHelper.activity.regardingaccountid) {
            const customerId = this.formContextHelper.activity.regardingaccountid;
            const customerName = this.formContextHelper.activity.regardingaccountidname;
            return { id: customerId, entityType: ENTITY.account, name: customerName };
        }
        return null;
    }
    getContactEntityDetails() {
        if (this.formContextHelper.activity.regardingcontactid) {
            const customerId = this.formContextHelper.activity.regardingcontactid;
            const customerName = this.formContextHelper.activity.regardingcontactidname;
            return { id: customerId, entityType: ENTITY.contact, name: customerName };
        }
        return null;
    }
    async openClickToCallActivity() {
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
    openCallLink(phoneNumber) {
        const callLink = "tel:+1" + phoneNumber.replace(/\D/g, "");
        window.open(callLink, '_blank');
    }
}


/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!************************************!*\
  !*** ./src/code/ribbon_Account.ts ***!
  \************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   callAndAppointment: () => (/* binding */ callAndAppointment),
/* harmony export */   clickToCall: () => (/* binding */ clickToCall),
/* harmony export */   contactNoAppt: () => (/* binding */ contactNoAppt),
/* harmony export */   filterAddExistingCometAgents: () => (/* binding */ filterAddExistingCometAgents),
/* harmony export */   noContact: () => (/* binding */ noContact),
/* harmony export */   populateDynamicMenu: () => (/* binding */ populateDynamicMenu)
/* harmony export */ });
/* harmony import */ var _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ribbon_callactivity */ "./src/code/ribbon_callactivity.ts");

let FIELDS = {
    agent: {
        er_accountid: 'er_accountid'
    },
    agency: {
        er_accounttypechoice: 'er_accounttypechoice'
    },
    name: 'name',
    description: 'description',
    primarycontactid_value: '_primarycontactid_value',
    primarycontactid: 'primarycontactid',
    telephone1: 'telephone1',
    mobilephone: 'mobilephone'
};
const ODATANAMEBINDINGS = {
    primarycontactname: '_parentcontactid_value@OData.Community.Display.V1.FormattedValue'
};
var AccountType;
(function (AccountType) {
    AccountType[AccountType["Agency"] = 1] = "Agency";
    AccountType[AccountType["AgencyLocation"] = 2] = "AgencyLocation";
})(AccountType || (AccountType = {}));
let CONFIG = {
    account_comet_relationship: 'er_Account_er_Agent_er_Agent',
    primary_Entity: 'er_agent',
    related_entity: 'account',
    agencyFilterXml: ` <filter type="or">
      <condition attribute="accountid" operator="eq" value="{agency}" />
      <condition attribute="parentaccountid" operator="eq" value="{agency}" />
    </filter>`,
    commandId: "account|NoRelationship|home|er.account.ClickToCall.Command",
    MainPhone: 'account_mainphone',
    BusinessPhone: 'account_telephone1',
    MobilePhone: 'account_mobilephone',
    PrefixBusiness: 'Business',
    PrefixMobile: 'Mobile',
    PrefixMMain: 'Main',
};
const ENTITIES = {
    Account: 'account',
    Contact: 'contact',
    Systemuser: 'systemuser',
    Appointment: 'appointment',
    Phonecall: 'phonecall'
};
const FORMID = {
    appointmentFormId: "f5af0c79-97db-4c3f-8d7e-62b53d9062d4",
    phonecallFormId: "a91390a5-99bb-4d10-9eee-3a5c87f841f1",
};
const LABEL = {
    noContact: 'No Contact',
    pcButton: 'PC Button',
    appointmentWith: 'Appointment with',
};
async function filterAddExistingCometAgents(selectedEntityTypeName, selectedControl, firstPrimaryItemId) {
    var _a;
    //@ts-ignore
    const formContext = selectedControl.formContext;
    const relationshipName = selectedControl.getRelationship().name;
    if (relationshipName !== CONFIG.account_comet_relationship) {
        return;
    }
    try {
        const agency = (_a = formContext.getAttribute(FIELDS.agent.er_accountid)) === null || _a === void 0 ? void 0 : _a.getValue();
        let accountType;
        if (agency) {
            const agencyId = agency[0].id.replace(/[{}}]/g, '');
            await Xrm.WebApi.retrieveRecord(CONFIG.related_entity, agencyId, `?$select=${FIELDS.agency.er_accounttypechoice}`).then(function success(result) {
                accountType = result.er_accounttypechoice;
            }, function (error) {
                console.error("Error retrieving record:", error.message);
            });
            let filterxml;
            if (accountType == AccountType.Agency) {
                //@ts-ignore
                filterxml = CONFIG.agencyFilterXml.replaceAll('{agency}', agencyId);
            }
            else if (accountType == AccountType.AgencyLocation) {
                await getTopmostParentAccount(agencyId).then(function success(result) {
                    if (result) {
                        const accountid = result.last_account.accountid;
                        let filter = ` <filter type="or">
                                    <condition attribute="accountid" operator="eq" value="${result.last_account.accountid}" />`;
                        for (const accId of result.parent_accounts) {
                            filter += `<condition attribute="parentaccountid" operator="eq" value="${accId}" />`;
                        }
                        filter += `</filter>`;
                        filterxml = filter;
                    }
                }, function error(err) {
                    console.log(err.message);
                });
            }
            const lookupOptions = {
                allowMultiSelect: true,
                defaultEntityType: CONFIG.related_entity,
                entityTypes: [CONFIG.related_entity],
                disableMru: true,
                filters: [
                    {
                        entityLogicalName: CONFIG.related_entity,
                        filterXml: filterxml
                    }
                ]
            };
            const results = await Xrm.Utility.lookupObjects(lookupOptions);
            if (!results || results.length === 0)
                return;
            await associateSelectedCometAgents(relationshipName, CONFIG.primary_Entity, // primary entity set name
            CONFIG.related_entity, // related entity set name 
            firstPrimaryItemId.replace("{", "").replace("}", ""), selectedControl, results);
        }
    }
    catch (error) {
        console.error("Error in filterAddExistingCometAgents:", error);
    }
}
async function getTopmostParentAccount(accountId) {
    let obj = {};
    let currentId = accountId;
    let lastAccount = null;
    let parentAccounts = [];
    while (currentId) {
        const account = await Xrm.WebApi.retrieveRecord(CONFIG.related_entity, currentId, "?$select=name,_parentaccountid_value");
        lastAccount = account;
        currentId = account["_parentaccountid_value"];
        if (account["_parentaccountid_value"])
            parentAccounts.push(account["_parentaccountid_value"]);
    }
    return {
        last_account: lastAccount,
        parent_accounts: parentAccounts
    };
}
async function associateSelectedCometAgents(relationshipName, primaryEntitySetName, relatedEntitySetName, parentRecordId, gridControl, results) {
    //@ts-ignore
    const formContext = gridControl.formContext;
    formContext.ui.setFormNotification(`Associating ${results.length} Comet Agent(s)...`, "INFO", "assoc");
    for (const record of results) {
        const recordid = record.id.replace("{", "").replace("}", "");
        var associateRequest = {
            target: { entityType: primaryEntitySetName, id: parentRecordId },
            relatedEntities: [
                { entityType: relatedEntitySetName, id: recordid }
            ],
            relationship: CONFIG.account_comet_relationship,
            getMetadata: function () { return { boundParameter: null, parameterTypes: {}, operationType: 2, operationName: "Associate" }; }
        };
        //@ts-ignore
        await Xrm.WebApi.execute(associateRequest).then(function success(response) {
            if (response.ok) {
                gridControl.refresh();
                console.log(`Associated Comet Agent: ${record.name}`);
            }
        }).catch(function (error) {
            var _a;
            if ((_a = error.message) === null || _a === void 0 ? void 0 : _a.includes("matching key values already exists")) {
                console.log("Skipping duplicate association:", record.name);
            }
            else {
                throw error;
            }
        });
    }
    formContext.ui.clearFormNotification("assoc");
    formContext.ui.setFormNotification("Comet Agents associated successfully!", "SUCCESS", "assocDone");
    gridControl.refresh();
    setTimeout(() => formContext.ui.clearFormNotification("assocDone"), 3000);
}
async function noContact(formContext, selectedIds) {
    const selectedId = (selectedIds === null || selectedIds === void 0 ? void 0 : selectedIds.length) > 0 ? selectedIds[0] : null;
    const phone = new _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_0__.PhoneCallActivity(formContext, _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_0__.Operation.NoContact, ENTITIES.Account, selectedId);
    await phone.performOperation();
}
async function contactNoAppt(formContext, selectedIds) {
    const selectedId = (selectedIds === null || selectedIds === void 0 ? void 0 : selectedIds.length) > 0 ? selectedIds[0] : null;
    const phone = new _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_0__.PhoneCallActivity(formContext, _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_0__.Operation.ContactNoAppt, ENTITIES.Account, selectedId);
    await phone.performOperation();
}
async function callAndAppointment(formContext, selectedIds) {
    const selectedId = (selectedIds === null || selectedIds === void 0 ? void 0 : selectedIds.length) > 0 ? selectedIds[0] : null;
    const phone = new _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_0__.PhoneCallActivity(formContext, _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_0__.Operation.CallAndAppointment, ENTITIES.Account, selectedId);
    await phone.performOperation();
}
async function clickToCall(formContext, CommandProperties, selectedIds) {
    const controlId = CommandProperties.SourceControlId;
    const selectedId = (selectedIds === null || selectedIds === void 0 ? void 0 : selectedIds.length) > 0 ? selectedIds[0] : null;
    const phoneMap = new Map([
        [CONFIG.MainPhone, _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_0__.PHONETYPE.account_mainphone],
        [CONFIG.BusinessPhone, _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_0__.PHONETYPE.account_telephone1],
        [CONFIG.MobilePhone, _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_0__.PHONETYPE.account_mobilephone]
    ]);
    const match = [...phoneMap.keys()].find(key => controlId.endsWith(key));
    const phoneType = match ? phoneMap.get(match) : null;
    if (phoneType) {
        const phone = new _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_0__.PhoneCallActivity(formContext, _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_0__.Operation.ClickToCall, ENTITIES.Account, selectedId, phoneType);
        await phone.performOperation();
    }
}
async function populateDynamicMenu(formContext, commandProperties) {
    var _a;
    let contactTelephone1 = '';
    let contactMobilePhone = '';
    let telephone1 = (_a = formContext.getAttribute(FIELDS.telephone1)) === null || _a === void 0 ? void 0 : _a.getValue();
    const quickViewCtrl = formContext.ui.quickForms.get("contactquickform");
    if (quickViewCtrl && quickViewCtrl.isLoaded()) {
        const telephone1Attr = quickViewCtrl.getAttribute(FIELDS.telephone1);
        const mainPhoneAttr = quickViewCtrl.getAttribute(FIELDS.mobilephone);
        if (telephone1Attr) {
            contactTelephone1 = telephone1Attr.getValue() ? CONFIG.PrefixBusiness + ' ' + telephone1Attr.getValue() : null;
        }
        if (mainPhoneAttr) {
            contactMobilePhone = mainPhoneAttr.getValue() ? CONFIG.PrefixMobile + ' ' + mainPhoneAttr.getValue() : null;
        }
    }
    let menuButtonXml = '';
    if (telephone1 || contactTelephone1 || contactMobilePhone) {
        if (telephone1) {
            telephone1 = `${CONFIG.PrefixMMain} ${telephone1}`;
            menuButtonXml += `<Button Alt="${telephone1}" ModernImage="$webresource:er_/image/ClickToCall_Select.svg" Command="${CONFIG.commandId}" Id="er.account.Section10.Section.Controls.${CONFIG.MainPhone}" LabelText="${telephone1}" Sequence="${telephone1}" TemplateAlias="o1" ToolTipTitle="${telephone1}" ToolTipDescription="${telephone1}" />`;
        }
        if (contactTelephone1) {
            menuButtonXml += `<Button Alt="${contactTelephone1}" ModernImage="$webresource:er_/image/ClickToCall_Select.svg" Command="${CONFIG.commandId}" Id="er.account.Section10.Section.Controls.${CONFIG.BusinessPhone}" LabelText="${contactTelephone1}" Sequence="${contactTelephone1}" TemplateAlias="o1" ToolTipTitle="${contactTelephone1}" ToolTipDescription="${contactTelephone1}" />`;
        }
        if (contactMobilePhone) {
            menuButtonXml += `<Button Alt="${contactMobilePhone}" ModernImage="$webresource:er_/image/ClickToCall_Select.svg" Command="${CONFIG.commandId}" Id="er.account.Section10.Section.Controls.${CONFIG.MobilePhone}" LabelText="${contactMobilePhone}" Sequence="${contactMobilePhone}" TemplateAlias="o1" ToolTipTitle="${contactMobilePhone}" ToolTipDescription="${contactMobilePhone}" />`;
        }
    }
    else
        menuButtonXml += `<Button Alt="No Phone # Available" ModernImage="$webresource:er_/image/ClickToCall_Select.svg" Command="account|NoRelationship|form|er.account.NoPhoneAvailable.Command" Id="er.account.Section10.Section.Controls.nophone" LabelText="No Phone # Available" Sequence="10" TemplateAlias="o1" ToolTipTitle="No Phone # Available" ToolTipDescription="No Phone # Available" />`;
    let menuXml = `<Menu Id="er.account.Flyout.AccountPhonecall.Menu">`;
    menuXml += `<MenuSection Id="er.account.Section10.SectionAccountPhonecall" Sequence="11" DisplayMode="Menu16">`;
    menuXml += '<Controls Id="er.account.Section10.SectionAccountPhonecall.ControlsAccountPhonecall">';
    menuXml += menuButtonXml;
    menuXml += `</Controls>`;
    menuXml += `</MenuSection>`;
    menuXml += `</Menu>`;
    commandProperties["PopulationXML"] = menuXml;
}

})();

(er = typeof er === "undefined" ? {} : er).ribbon_Account = __webpack_exports__;
/******/ })()
;
//# sourceMappingURL=maps/ribbon_Account.js.map
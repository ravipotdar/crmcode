var er;
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/code/common.ts":
/*!****************************!*\
  !*** ./src/code/common.ts ***!
  \****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ROLES: () => (/* binding */ ROLES),
/* harmony export */   addHoursToDate: () => (/* binding */ addHoursToDate),
/* harmony export */   addPreSearch: () => (/* binding */ addPreSearch),
/* harmony export */   areGuidsEqual: () => (/* binding */ areGuidsEqual),
/* harmony export */   attachEvent: () => (/* binding */ attachEvent),
/* harmony export */   convertToEdmDate: () => (/* binding */ convertToEdmDate),
/* harmony export */   disableFormFields: () => (/* binding */ disableFormFields),
/* harmony export */   displayAlert: () => (/* binding */ displayAlert),
/* harmony export */   displayAlertPromise: () => (/* binding */ displayAlertPromise),
/* harmony export */   enableFieldsForUserRoles: () => (/* binding */ enableFieldsForUserRoles),
/* harmony export */   getFormattedPhoneNumer: () => (/* binding */ getFormattedPhoneNumer),
/* harmony export */   getNextBusinessDay: () => (/* binding */ getNextBusinessDay),
/* harmony export */   getValue: () => (/* binding */ getValue),
/* harmony export */   hasRole: () => (/* binding */ hasRole),
/* harmony export */   isRoleAssigned: () => (/* binding */ isRoleAssigned),
/* harmony export */   lookupValueEquals: () => (/* binding */ lookupValueEquals),
/* harmony export */   progressIndicator: () => (/* binding */ progressIndicator),
/* harmony export */   refreshGrid: () => (/* binding */ refreshGrid),
/* harmony export */   requireAttribute: () => (/* binding */ requireAttribute),
/* harmony export */   saveIfIsDirtyForm: () => (/* binding */ saveIfIsDirtyForm),
/* harmony export */   setDisabled: () => (/* binding */ setDisabled),
/* harmony export */   setFieldEnabled: () => (/* binding */ setFieldEnabled),
/* harmony export */   setLookupField: () => (/* binding */ setLookupField),
/* harmony export */   showAlert: () => (/* binding */ showAlert),
/* harmony export */   showHideAttribute: () => (/* binding */ showHideAttribute),
/* harmony export */   showHideCreateNewSection: () => (/* binding */ showHideCreateNewSection),
/* harmony export */   validateAndFormatPhone: () => (/* binding */ validateAndFormatPhone)
/* harmony export */ });
const CONFIG = {
    RoleFetchXml: `<fetch distinct="true">
                        <entity name="role">
                            <attribute name="roleid" />
                            <attribute name="name" />
                            <attribute name="parentrootroleid" />
                            <filter>
                                <condition attribute="roleid" operator="in">
                                    {roleids}
                                </condition>
                            </filter>
                        </entity>
                    </fetch>`,
};
const ROLES = {
    systemAdmin: 'System Administrator',
    customerServiceRep: 'Customer Service Representitive',
    salesRep: 'Sales Representitive',
    erCrmChampion: 'er - crm champion'
};
function addPreSearch(formContext, attributeName, method) {
    const attribute = formContext.getAttribute(attributeName);
    attribute.controls.forEach((control) => {
        control.addPreSearch(method);
    });
}
function lookupValueEquals(lookupValue, guid) {
    let results = false;
    if (lookupValue && lookupValue.length > 0) {
        results = areGuidsEqual(lookupValue[0].id, guid);
    }
    return results;
}
function areGuidsEqual(left, right) {
    const separators = /[{\-}]/g;
    const txtLeft = left.replace(separators, '').toLowerCase();
    const txtRight = right.replace(separators, '').toLowerCase();
    return txtLeft === txtRight;
}
function getNextBusinessDay() {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    if (date.getDay() === 6) {
        date.setDate(date.getDate() + 2);
    }
    else if (date.getDay() === 0) {
        date.setDate(date.getDate() + 1);
    }
    return date;
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getValue(formContext, attributeName, warnIfEmpty) {
    const attribute = formContext.getAttribute(attributeName);
    if (!attribute) {
        displayAlert("Error", `'${attributeName}'' is missing from the form.  Please contact the help desk to get this issue resolved`, 'Ok');
    }
    const value = attribute.getValue();
    if (value === null && warnIfEmpty) {
        const label = attribute.controls.get()[0].getLabel();
        displayAlert("Warning", `'${label}'' has not been set yet.`, 'Ok');
    }
    return value;
}
function displayAlert(titleText, bodyText, buttonText) {
    const alertStrings = { confirmButtonLabel: buttonText, text: bodyText, title: titleText };
    const alertOptions = { height: 350, width: 625 };
    Xrm.Navigation.openAlertDialog(alertStrings, alertOptions).then(function success(result) {
        console.log("Alert dialog closed");
    }, function (error) {
        console.log(error.message);
    });
}
function showAlert(titleText, bodyText, buttonText) {
    const alertStrings = { confirmButtonLabel: buttonText, text: bodyText, title: titleText };
    const alertOptions = { height: 350, width: 625 };
    return new Promise((resolve) => {
        Xrm.Navigation.openAlertDialog(alertStrings, alertOptions)
            .then((result) => {
            resolve({ confirmed: true });
        })
            .catch(error => {
            resolve({ confirmed: false, reason: 'error' });
        });
    });
}
function displayAlertPromise(titleText, bodyText, buttonText) {
    const alertStrings = { confirmButtonLabel: buttonText, text: bodyText, title: titleText };
    const alertOptions = { height: 350, width: 625 };
    return new Promise((resolve) => {
        Xrm.Navigation.openConfirmDialog(alertStrings, alertOptions)
            .then((result) => {
            resolve({ confirmed: result.confirmed });
        })
            .catch(error => {
            resolve({ confirmed: false, reason: 'error' });
        });
    });
}
function showHideAttribute(formContext, attributeName, isVisible) {
    const attr = formContext.getAttribute(attributeName);
    if (attr) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        attr.controls.forEach((control) => {
            if (control.setVisible) {
                control.setVisible(isVisible);
            }
        });
    }
}
function requireAttribute(formContext, attributeName, isRequired) {
    const attr = formContext.getAttribute(attributeName);
    if (attr) {
        const requirementLevel = isRequired ? "required" : "none";
        attr.setRequiredLevel(requirementLevel);
    }
}
function showHideCreateNewSection(formContext, isCreateForm) {
    formContext.ui.tabs.forEach((tab) => {
        if (tab.getName() === 'tab_createnew') {
            tab.setVisible(isCreateForm);
        }
        else {
            tab.setVisible(!isCreateForm);
            if (tab.getName() === 'tab_hidden') {
                tab.setVisible(false);
            }
        }
    });
}
function refreshGrid(formContext, gridName) {
    const grid = formContext.getControl(gridName);
    if (grid) {
        grid.refresh();
    }
    else {
        displayAlert("Warning", `Grid '${gridName}'' is missing from the form.  Please contact the help desk to get this issue resolved`, 'Ok');
    }
}
function hasRole(roleName) {
    const roles = Xrm.Utility.getGlobalContext().userSettings.roles;
    const role = roles.get(x => x.name.toUpperCase() === roleName.toUpperCase());
    const result = role.length > 0;
    return result;
}
function setFieldEnabled(formContext, fieldName, enabled) {
    const attribute = formContext.getAttribute(fieldName);
    const disableableControlTypes = [
        "standard" /* StandardControlType.Standard */,
        "lookup" /* StandardControlType.Lookup */,
        "optionset" /* StandardControlType.OptionSet */,
        "subgrid" /* StandardControlType.SubGrid */
    ];
    if (attribute) {
        attribute.controls.forEach((control) => {
            if (disableableControlTypes.includes(control.getControlType())) {
                const canDisable = control;
                canDisable.setDisabled(!enabled);
            }
        });
    }
}
function enableFieldsForUserRoles(formContext, requiredRoles, fieldNames) {
    const canEdit = requiredRoles.some(hasRole);
    fieldNames.forEach(fieldNames => setFieldEnabled(formContext, fieldNames, canEdit));
}
function disableFormFields(formContext, shouldDisable) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any 
    formContext.ui.controls.forEach((control) => {
        if (control.setDisabled) {
            control.setDisabled(shouldDisable);
        }
    });
}
function setDisabled(formContext, fieldName, isDisabled) {
    const attribute = formContext.getAttribute(fieldName);
    if (attribute) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any 
        attribute.controls.forEach((control) => {
            if (control.setDisabled) {
                control.setDisabled(isDisabled);
            }
        });
    }
}
function attachEvent(formContext, attributeName, method) {
    const attribute = formContext.getAttribute(attributeName);
    if (attribute) {
        attribute.addOnChange(method);
    }
}
function setLookupField(executionContext, id, name, entityType, fieldName) {
    const formContext = executionContext.getFormContext();
    const lookupItem = {
        id: id,
        name: name,
        entityType: entityType
    };
    const lookupData = [lookupItem];
    formContext.getAttribute(fieldName).setValue(lookupData);
}
function convertToEdmDate(datetimeStr) {
    if (!datetimeStr) {
        return null;
    }
    const dateObj = new Date(datetimeStr);
    const year = dateObj.getUTCFullYear();
    const month = String(dateObj.getUTCMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getUTCDate()).padStart(2, '0');
    return `${year}-${month}-${day}`; // Format as 'YYYY-MM-DD' to get valid Edm.Date.
}
function progressIndicator(isShow, message) {
    if (isShow)
        Xrm.Utility.showProgressIndicator(message);
    else
        Xrm.Utility.closeProgressIndicator();
}
async function saveIfIsDirtyForm(formContext) {
    var _a, _b;
    try {
        if ((_b = (_a = formContext.data) === null || _a === void 0 ? void 0 : _a.entity) === null || _b === void 0 ? void 0 : _b.getIsDirty()) {
            await formContext.data.save().then(() => {
                console.log('saved');
            });
        }
    }
    catch (error) {
        console.log(error.message);
    }
}
function addHoursToDate(date, hours) {
    const newDate = new Date(date);
    newDate.setHours(date.getHours() + hours);
    return newDate;
}
;
function getFormattedPhoneNumer(phoneNumber) {
    const PhoneOnlyRegex = /(?:(?:^[1\s.\(-]*)|(?:\+1\s*[\s.\(-]*))(\d{3})\D*(\d{3})\D*(\d{4})\D*$/;
    const PhoneWithExtRegex = /(?:(?:^[1\s.\(-]*)|(?:\+1\s*[\s.\(-]*))(\d{3})\D*(\d{3})\D*(\d{4})(?:\D*(?:#|x\.?|ext\.?|extension|)?\D*(\d{1,5}))\D*$/i;
    const value = phoneNumber.trim();
    let formttedNumber;
    if (!value)
        return formttedNumber;
    // Try with extension first
    let match = value.match(PhoneWithExtRegex);
    if (match && match[4]) {
        formttedNumber = `(${match[1]}) ${match[2]}-${match[3]} ext. ${match[4]}`;
    }
    // Try phone only
    match = value.match(PhoneOnlyRegex);
    if (match) {
        formttedNumber = `(${match[1]}) ${match[2]}-${match[3]}`;
    }
    return formttedNumber;
}
function validateAndFormatPhone(executionContext, fieldName, phoneValidationMessage) {
    const formContext = executionContext.getFormContext();
    const phoneAttr = formContext.getAttribute(fieldName);
    const phoneControl = formContext.getControl(fieldName);
    if (!phoneAttr || !phoneControl)
        return;
    const phone = phoneAttr.getValue();
    phoneControl.clearNotification();
    if (phone === null) {
        phoneControl.clearNotification();
        return;
    }
    const formattedPhone = getFormattedPhoneNumer(phone);
    if (formattedPhone) {
        phoneAttr.setValue(formattedPhone);
    }
    else {
        phoneControl.setNotification(phoneValidationMessage);
    }
}
async function isRoleAssigned(roleId) {
    let roleIds = [];
    let rootRoleIds = [];
    Xrm.Utility.getGlobalContext().userSettings.roles.forEach(function (role) {
        roleIds.push(role.id);
    });
    if ((roleIds === null || roleIds === void 0 ? void 0 : roleIds.length) > 0) {
        const values = roleIds
            .map(id => `<value>${id}</value>`)
            .join("");
        const fetchXml = CONFIG.RoleFetchXml.replace('{roleids}', values);
        await Xrm.WebApi.retrieveMultipleRecords('role', `?fetchXml=${encodeURIComponent(fetchXml)}`).then((results) => {
            if (results.entities.length > 0) {
                results.entities.forEach(function (entity) {
                    rootRoleIds.push(entity['_parentrootroleid_value']);
                });
            }
        }, (error) => {
            console.log(error.message);
        });
    }
    return rootRoleIds.includes(roleId);
}


/***/ }),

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
/*!****************************************!*\
  !*** ./src/code/ribbon_opportunity.ts ***!
  \****************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   callAndAppointment: () => (/* binding */ callAndAppointment),
/* harmony export */   clickToCall: () => (/* binding */ clickToCall),
/* harmony export */   cloneOpportunity: () => (/* binding */ cloneOpportunity),
/* harmony export */   contactNoAppt: () => (/* binding */ contactNoAppt),
/* harmony export */   noContact: () => (/* binding */ noContact),
/* harmony export */   populateDynamicMenu: () => (/* binding */ populateDynamicMenu),
/* harmony export */   progressIndicator: () => (/* binding */ progressIndicator)
/* harmony export */ });
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./common */ "./src/code/common.ts");
/* harmony import */ var _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ribbon_callactivity */ "./src/code/ribbon_callactivity.ts");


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
};
const ACCOUNTFIELDS = {
    telephone1: 'telephone1',
    mobilephone: 'mobilephone',
};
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
};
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
};
const MESSAGES = {
    notFound: "Opportunity ID not found.",
    exception: 'Exception',
    error: "Error",
    ok: 'OK',
    Clone: ' - Clone',
    InProgress: 'Opportunity is being cloned. Please wait...',
    errorMessagePrefix: 'An error occurred while cloning the opportunity. Please try again. If the issue persists, refer to the following error for more details: ',
    telephoneRequired: 'Telephone1 number cannot be blank on associated'
};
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
};
function cloneOpportunity(formContext) {
    var _a, _b;
    try {
        progressIndicator(true);
        const opportunityId = (_a = formContext.data.entity.getId()) === null || _a === void 0 ? void 0 : _a.replace("{", "").replace("}", "");
        if (!opportunityId) {
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.error, MESSAGES.notFound, MESSAGES.ok);
            progressIndicator(false);
            return;
        }
        const opportunitySelectQuery = Object.values(FIELDS).join(",");
        Xrm.WebApi.retrieveRecord("opportunity", opportunityId, `?$select=${opportunitySelectQuery}`)
            .then(function success(result) {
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
            let opportunityName = result === null || result === void 0 ? void 0 : result.name;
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
            Xrm.WebApi.createRecord(ENTITIES.opportunity, record).then(function success(result) {
                progressIndicator(false);
                Xrm.Navigation.openForm({
                    entityName: ENTITIES.opportunity,
                    entityId: result.id
                });
            }, function (error) {
                var _a;
                progressIndicator(false);
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.error, `${MESSAGES.errorMessagePrefix} ${(_a = error.message) !== null && _a !== void 0 ? _a : error}`, MESSAGES.ok);
            });
        }, function (error) {
            var _a;
            progressIndicator(false);
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.error, `${MESSAGES.errorMessagePrefix} ${(_a = error.message) !== null && _a !== void 0 ? _a : error}`, MESSAGES.ok);
        });
    }
    catch (error) {
        progressIndicator(false);
        (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.exception, `${MESSAGES.errorMessagePrefix} ${(_b = error.message) !== null && _b !== void 0 ? _b : error}`, MESSAGES.ok);
    }
}
function progressIndicator(isShow) {
    if (isShow)
        Xrm.Utility.showProgressIndicator(MESSAGES.InProgress);
    else
        Xrm.Utility.closeProgressIndicator();
}
async function noContact(formContext, selectedIds) {
    const selectedId = (selectedIds === null || selectedIds === void 0 ? void 0 : selectedIds.length) > 0 ? selectedIds[0] : null;
    const phone = new _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_1__.PhoneCallActivity(formContext, _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_1__.Operation.NoContact, ENTITIES.opportunity, selectedId);
    await phone.performOperation();
}
async function contactNoAppt(formContext, selectedIds) {
    const selectedId = (selectedIds === null || selectedIds === void 0 ? void 0 : selectedIds.length) > 0 ? selectedIds[0] : null;
    const phone = new _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_1__.PhoneCallActivity(formContext, _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_1__.Operation.ContactNoAppt, ENTITIES.opportunity, selectedId);
    await phone.performOperation();
}
async function callAndAppointment(formContext, selectedIds) {
    const selectedId = (selectedIds === null || selectedIds === void 0 ? void 0 : selectedIds.length) > 0 ? selectedIds[0] : null;
    const phone = new _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_1__.PhoneCallActivity(formContext, _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_1__.Operation.CallAndAppointment, ENTITIES.opportunity, selectedId);
    await phone.performOperation();
}
async function clickToCall(formContext, CommandProperties, selectedIds) {
    const controlId = CommandProperties.SourceControlId;
    const selectedId = (selectedIds === null || selectedIds === void 0 ? void 0 : selectedIds.length) > 0 ? selectedIds[0] : null;
    const phoneMap = new Map([
        [CONFIG.AgentBusinessPhone, _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_1__.PHONETYPE.opportunity_agent_telephone1],
        [CONFIG.AgentMobilePhone, _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_1__.PHONETYPE.opportunity_agent_mobilephone],
        [CONFIG.CustomerBusinessPhone, _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_1__.PHONETYPE.opportunity_customer_telephone1],
        [CONFIG.CustomerMobilePhone, _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_1__.PHONETYPE.opportunity_customer_mobilephone]
    ]);
    const match = [...phoneMap.keys()].find(key => controlId.endsWith(key));
    const phoneType = match ? phoneMap.get(match) : null;
    if (phoneType) {
        const phone = new _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_1__.PhoneCallActivity(formContext, _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_1__.Operation.ClickToCall, ENTITIES.opportunity, selectedId, phoneType);
        await phone.performOperation();
    }
}
async function populateDynamicMenu(formContext, commandProperties, selectedIds = null) {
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

})();

(er = typeof er === "undefined" ? {} : er).ribbon_opportunity = __webpack_exports__;
/******/ })()
;
//# sourceMappingURL=maps/ribbon_opportunity.js.map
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
/* harmony export */   COMMON_LABELS: () => (/* binding */ COMMON_LABELS),
/* harmony export */   CONFIG: () => (/* binding */ CONFIG),
/* harmony export */   DIVISION: () => (/* binding */ DIVISION),
/* harmony export */   OPPORTUNITY: () => (/* binding */ OPPORTUNITY),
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
/* harmony export */   getRelatedParentAndLocations: () => (/* binding */ getRelatedParentAndLocations),
/* harmony export */   getValue: () => (/* binding */ getValue),
/* harmony export */   hasRole: () => (/* binding */ hasRole),
/* harmony export */   isRoleAssigned: () => (/* binding */ isRoleAssigned),
/* harmony export */   lookupValueEquals: () => (/* binding */ lookupValueEquals),
/* harmony export */   progressIndicator: () => (/* binding */ progressIndicator),
/* harmony export */   refreshGrid: () => (/* binding */ refreshGrid),
/* harmony export */   requireAttribute: () => (/* binding */ requireAttribute),
/* harmony export */   saveIfIsDirtyForm: () => (/* binding */ saveIfIsDirtyForm),
/* harmony export */   setAnnualRevenueRequired: () => (/* binding */ setAnnualRevenueRequired),
/* harmony export */   setDisabled: () => (/* binding */ setDisabled),
/* harmony export */   setFieldEnabled: () => (/* binding */ setFieldEnabled),
/* harmony export */   setLookupField: () => (/* binding */ setLookupField),
/* harmony export */   setRequiredLevelAndNotification: () => (/* binding */ setRequiredLevelAndNotification),
/* harmony export */   showAlert: () => (/* binding */ showAlert),
/* harmony export */   showHideAttribute: () => (/* binding */ showHideAttribute),
/* harmony export */   showHideCreateNewSection: () => (/* binding */ showHideCreateNewSection),
/* harmony export */   validateAndFormatPhone: () => (/* binding */ validateAndFormatPhone)
/* harmony export */ });
var DIVISION;
(function (DIVISION) {
    DIVISION[DIVISION["EmersonRogers"] = 51] = "EmersonRogers";
    DIVISION[DIVISION["Mba"] = 52] = "Mba";
})(DIVISION || (DIVISION = {}));
;
var OPPORTUNITYTYPE;
(function (OPPORTUNITYTYPE) {
    OPPORTUNITYTYPE[OPPORTUNITYTYPE["EmployerGroup"] = 122210001] = "EmployerGroup";
    OPPORTUNITYTYPE[OPPORTUNITYTYPE["Individual"] = 122210003] = "Individual";
    OPPORTUNITYTYPE[OPPORTUNITYTYPE["Medicare"] = 122210004] = "Medicare";
    OPPORTUNITYTYPE[OPPORTUNITYTYPE["NewBusiness"] = 864630000] = "NewBusiness";
    OPPORTUNITYTYPE[OPPORTUNITYTYPE["Renewal"] = 864630001] = "Renewal";
})(OPPORTUNITYTYPE || (OPPORTUNITYTYPE = {}));
const OPPORTUNITY = {
    FIELD: {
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
        Division: "er_branchcode",
        OpportunityType: "hsl_opportunitytypecode",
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
    }
};
const MESSAGES = {
    ok: 'OK',
    requiredFieldMessage: 'Required fields must be filled in.',
};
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
    AgencyHierarchyContacts: `<fetch distinct="true">
            <entity name="contact">
                <attribute name="fullname" />
                <attribute name="parentcustomerid" />
                <filter type="or">
                <filter type="and">
                    <condition attribute="statecode" operator="eq" value="0" />
                    <filter type="or">
                    <condition attribute="parentcustomerid" operator="eq" value="{topParent}" />
                    <condition entityname="parent" attribute="accountid" operator="eq" value="{topParent}" />
                    <condition entityname="grandparent" attribute="accountid" operator="eq" value="{topParent}" />
                    <condition entityname="greatgrandparent" attribute="accountid" operator="eq" value="{topParent}" />
                    </filter>
                </filter>
                <condition attribute="contactid" operator="eq" value="{unknownAgentId}" />
                </filter>
                <link-entity name="account" from="accountid" to="parentcustomerid" link-type="outer" alias="agency">
                <link-entity name="account" from="accountid" to="parentaccountid" link-type="outer" alias="parent">
                    <link-entity name="account" from="accountid" to="parentaccountid" link-type="outer" alias="grandparent">
                    <link-entity name="account" from="accountid" to="parentaccountid" link-type="outer" alias="greatgrandparent" />
                    </link-entity>
                </link-entity>
                </link-entity>
            </entity>
            </fetch>`,
    AgentLayoutXml: `<grid name="resultset" object="2" jump="fullname" select="1" icon="1" preview="1">
                        <row name="result" id="contactid">
                            <cell name="fullname" width="100" />
                            <cell name="customertypecode" width="100" />
                            <cell name="address1_city" width="100" />
                            <cell name="emailaddress1" width="100" />
                            <cell name="parentcustomerid" width="100" />
                            <cell name="telephone1" width="100" />
                        </row>
                    </grid>`
};
const ROLES = {
    systemAdmin: 'System Administrator',
    customerServiceRep: 'Customer Service Representitive',
    salesRep: 'Sales Representitive',
    erCrmChampion: 'er - crm champion'
};
const COMMON_LABELS = {
    UnknownAgentId: "6376d36c-cfa9-f011-bbd2-000d3a5a058f",
    agentViewId: "{00000000-0000-0000-0000-000000000001}",
    agentViewName: "Related Agents",
    dummyGuid: '00000000-0000-0000-0000-000000000000',
    loadingMessage: 'Please Wait...'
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
        return false;
    }
    return true;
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
function setAnnualRevenueRequired(formContext, isAnyQuoteAccepted) {
    var _a, _b, _c, _d;
    try {
        const FIELD = OPPORTUNITY.FIELD;
        const division = (_a = formContext.getAttribute(FIELD.Division)) === null || _a === void 0 ? void 0 : _a.getValue();
        const opportunityType = (_b = formContext.getAttribute(FIELD.OpportunityType)) === null || _b === void 0 ? void 0 : _b.getValue();
        const annualRevenue = (_c = formContext.getAttribute(FIELD.AnnualRevenue)) === null || _c === void 0 ? void 0 : _c.getValue();
        const parentAccount = (_d = formContext.getAttribute(FIELD.Parentcontactid)) === null || _d === void 0 ? void 0 : _d.getValue();
        let isAnnaulRevenueRequired = false;
        let isContactRequired = false;
        if (division === DIVISION.Mba) {
            switch (opportunityType) {
                case OPPORTUNITYTYPE.EmployerGroup:
                    isAnnaulRevenueRequired = true;
                    isContactRequired = false;
                    break;
                case OPPORTUNITYTYPE.Individual:
                case OPPORTUNITYTYPE.Medicare:
                    isAnnaulRevenueRequired = isAnyQuoteAccepted;
                    isContactRequired = isAnyQuoteAccepted;
                    break;
            }
        }
        setRequiredLevelAndNotification(formContext, isAnnaulRevenueRequired, annualRevenue, FIELD.AnnualRevenue);
        setRequiredLevelAndNotification(formContext, isContactRequired, parentAccount, FIELD.Parentcontactid);
    }
    catch (error) {
        console.log(error === null || error === void 0 ? void 0 : error.message);
    }
}
function setRequiredLevelAndNotification(formContext, isRequired, fieldValue, fieldName) {
    const control = formContext.getControl(fieldName);
    const controlAttr = formContext.getAttribute(fieldName);
    if (isRequired) {
        controlAttr.setRequiredLevel("required" /* XrmEnum.AttributeRequirementLevel.Required */);
        if (fieldValue == null)
            control.setNotification(MESSAGES.requiredFieldMessage, MESSAGES.requiredFieldMessage);
        else
            control.clearNotification();
    }
    else {
        controlAttr.setRequiredLevel("none" /* XrmEnum.AttributeRequirementLevel.None */);
        control.clearNotification();
    }
}
async function getRelatedParentAndLocations(accountId) {
    const accountIds = [];
    accountIds.push(accountId.replace(/[{}}]/g, ''));
    let parentAccountId;
    const fetchXml = CONFIG.TopParentFetchXml.replace(/{agencyId}/g, accountId);
    const result = await Xrm.WebApi.retrieveMultipleRecords('account', `?fetchXml=${encodeURIComponent(fetchXml)}`);
    if (result && (result === null || result === void 0 ? void 0 : result.entities.length) > 0) {
        parentAccountId = result.entities[0]['accountid'];
    }
    return parentAccountId;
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
/*!*******************************!*\
  !*** ./src/code/form_lead.ts ***!
  \*******************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   onLoad: () => (/* binding */ onLoad),
/* harmony export */   setAddStateLookup: () => (/* binding */ setAddStateLookup),
/* harmony export */   validateMobilePhone: () => (/* binding */ validateMobilePhone),
/* harmony export */   validateSIC: () => (/* binding */ validateSIC),
/* harmony export */   validateTelephone1: () => (/* binding */ validateTelephone1)
/* harmony export */ });
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./common */ "./src/code/common.ts");
/* harmony import */ var _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ribbon_callactivity */ "./src/code/ribbon_callactivity.ts");


let FIELDS = {
    er_leadtypecode: 'er_leadtypecode',
    er_branch: 'er_branch',
    er_office: 'er_office',
    parentaccountid: 'parentaccountid',
    er_agency: 'er_agency',
    telephone1: 'telephone1',
    mobilephone: 'mobilephone',
    sic: 'sic',
    address1_state: 'address1_stateorprovince',
    er_state: 'er_state',
    er_agentid: 'er_agentid'
};
const Entity = {
    hsl_state: 'hsl_state',
    systemuser: 'systemuser',
    account: 'account',
    contact: 'contact'
};
const SYSTEMUSER_FIELDS = {
    agentcontactid: "_er_agentcontactid_value",
    agencyid: "_er_agencyid_value",
};
var leadTypes;
(function (leadTypes) {
    leadTypes[leadTypes["Agency"] = 1] = "Agency";
    leadTypes[leadTypes["Co_Broker_Aquisition"] = 11] = "Co_Broker_Aquisition";
    leadTypes[leadTypes["Co_Broker_Partnership"] = 12] = "Co_Broker_Partnership";
    leadTypes[leadTypes["Employer_Group"] = 4] = "Employer_Group";
})(leadTypes || (leadTypes = {}));
var divisions;
(function (divisions) {
    divisions[divisions["Emerson_Rogers"] = 51] = "Emerson_Rogers";
    divisions[divisions["MBA"] = 52] = "MBA";
})(divisions || (divisions = {}));
const CONFIG = {
    MESSAGE: {
        PhoneValidationMessage: "Invalid phone number. Please use the format (xxx) xxx-xxxx or (xxx) xxx-xxxx ext. xxxxx."
    }
};
function onLoad(executionContext) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j;
    const formContext = executionContext.getFormContext();
    (_a = formContext.getAttribute(FIELDS.er_leadtypecode)) === null || _a === void 0 ? void 0 : _a.addOnChange(onLeadTypeChange);
    (_b = formContext.getAttribute(FIELDS.er_branch)) === null || _b === void 0 ? void 0 : _b.addOnChange(onDivisionChange);
    (_c = formContext.getAttribute(FIELDS.er_office)) === null || _c === void 0 ? void 0 : _c.addOnChange(onOfficeChange);
    (_d = formContext.getAttribute(FIELDS.er_agency)) === null || _d === void 0 ? void 0 : _d.addOnChange(onAgencyChange);
    (_e = formContext.getAttribute(FIELDS.mobilephone)) === null || _e === void 0 ? void 0 : _e.addOnChange(validateMobilePhone);
    (_f = formContext.getAttribute(FIELDS.telephone1)) === null || _f === void 0 ? void 0 : _f.addOnChange(validateTelephone1);
    (_g = formContext.getAttribute(FIELDS.sic)) === null || _g === void 0 ? void 0 : _g.addOnChange(validateSIC);
    (_h = formContext.getAttribute(FIELDS.address1_state)) === null || _h === void 0 ? void 0 : _h.addOnChange(setAddStateLookup);
    filterExistingAccountLookup(formContext);
    filterAgentLookup(formContext);
    const agencyAgentLookupHandler = new AgencyAgentLookupHandler();
    (_j = formContext.getAttribute(FIELDS.er_branch)) === null || _j === void 0 ? void 0 : _j.addOnChange(agencyAgentLookupHandler.setAgencyAgentLookup.bind(agencyAgentLookupHandler));
}
function validateSIC(executionContext) {
    const formContext = executionContext.getFormContext();
    const sicAttr = formContext.getAttribute(FIELDS.sic); //<string>("sic");
    const sicControl = formContext.getControl(FIELDS.sic);
    const sicnumber = sicAttr === null || sicAttr === void 0 ? void 0 : sicAttr.getValue();
    if (sicnumber === null) {
        sicControl.clearNotification();
        return;
    }
    const sic_regex = /^\d{4}$/;
    if (sic_regex.test(sicnumber) &&
        ((+sicnumber >= 100 && +sicnumber <= 9999) || sicnumber === "0000")) {
        sicControl.clearNotification();
    }
    else {
        sicControl.setNotification("Invalid SIC number");
    }
}
function validateTelephone1(executionContext) {
    (0,_common__WEBPACK_IMPORTED_MODULE_0__.validateAndFormatPhone)(executionContext, FIELDS.telephone1, CONFIG.MESSAGE.PhoneValidationMessage);
}
function validateMobilePhone(executionContext) {
    (0,_common__WEBPACK_IMPORTED_MODULE_0__.validateAndFormatPhone)(executionContext, FIELDS.mobilephone, CONFIG.MESSAGE.PhoneValidationMessage);
}
function onLeadTypeChange(executionContext) {
    const formContext = executionContext.getFormContext();
    filterExistingAccountLookup(formContext);
}
function onDivisionChange(executionContext) {
    const formContext = executionContext.getFormContext();
    filterExistingAccountLookup(formContext);
}
function onOfficeChange(executionContext) {
    const formContext = executionContext.getFormContext();
    filterExistingAccountLookup(formContext);
}
function onAgencyChange(executionContext) {
    try {
        Xrm.Utility.showProgressIndicator(_common__WEBPACK_IMPORTED_MODULE_0__.COMMON_LABELS.loadingMessage);
        const formContext = executionContext.getFormContext();
        filterExistingAccountLookup(formContext);
        filterAgentLookup(formContext);
    }
    catch (error) {
        console.log(error);
    }
    finally {
        Xrm.Utility.closeProgressIndicator();
    }
}
async function filterAgentLookup(formContext) {
    const agency = formContext.getAttribute(FIELDS.er_agency).getValue();
    const AgentIdLookupControl = formContext.getControl(FIELDS.er_agentid);
    let filterFetchXml;
    let topParent;
    if (agency) {
        const id = agency[0].id.replace(/[{}]/g, '');
        topParent = await (0,_common__WEBPACK_IMPORTED_MODULE_0__.getRelatedParentAndLocations)(id);
    }
    filterFetchXml = _common__WEBPACK_IMPORTED_MODULE_0__.CONFIG.AgencyHierarchyContacts.replace(/{topParent}/g, topParent !== null && topParent !== void 0 ? topParent : _common__WEBPACK_IMPORTED_MODULE_0__.COMMON_LABELS.dummyGuid);
    filterFetchXml = filterFetchXml.replace(/{unknownAgentId}/g, _common__WEBPACK_IMPORTED_MODULE_0__.COMMON_LABELS.UnknownAgentId);
    AgentIdLookupControl === null || AgentIdLookupControl === void 0 ? void 0 : AgentIdLookupControl.addCustomView(_common__WEBPACK_IMPORTED_MODULE_0__.COMMON_LABELS.agentViewId, _ribbon_callactivity__WEBPACK_IMPORTED_MODULE_1__.ENTITY.contact, _common__WEBPACK_IMPORTED_MODULE_0__.COMMON_LABELS.agentViewName, filterFetchXml, _common__WEBPACK_IMPORTED_MODULE_0__.CONFIG.AgentLayoutXml, true);
}
function filterExistingAccountLookup(formContext) {
    var _a, _b, _c, _d;
    const leadType = (_a = formContext.getAttribute(FIELDS.er_leadtypecode)) === null || _a === void 0 ? void 0 : _a.getValue();
    const office = (_b = formContext.getAttribute(FIELDS.er_office)) === null || _b === void 0 ? void 0 : _b.getValue();
    const division = (_c = formContext.getAttribute(FIELDS.er_branch)) === null || _c === void 0 ? void 0 : _c.getValue();
    const agency = (_d = formContext.getAttribute(FIELDS.er_agency)) === null || _d === void 0 ? void 0 : _d.getValue();
    let filterXml = "";
    let leadTypeCode = (leadType == leadTypes.Agency ||
        leadType == leadTypes.Co_Broker_Aquisition ||
        leadType == leadTypes.Co_Broker_Partnership) ? 1 : leadType;
    filterXml = `<filter>
                    <condition attribute="er_accounttypechoice" operator="eq" value="${leadTypeCode}" />`;
    if (leadType == leadTypes.Employer_Group && division == divisions.Emerson_Rogers) {
        if (office) {
            const officeId = office[0].id.replace(/[{}}]/g, '');
            filterXml += `<condition attribute="er_officeid" operator="eq" value="${officeId}" />`;
        }
        if (agency) {
            const agencyId = agency[0].id.replace(/[{}}]/g, '');
            filterXml += `<condition attribute="er_currentbroker" operator="eq" value="${agencyId}" />`;
        }
    }
    filterXml += `</filter>`;
    const existingAccountControl = formContext.getControl(FIELDS.parentaccountid);
    if (existingAccountControl._customPreSearchHandler) {
        existingAccountControl.removePreSearch(existingAccountControl._customPreSearchHandler);
    }
    const newHandler = function () {
        existingAccountControl.addCustomFilter(filterXml, "account");
    };
    existingAccountControl._customPreSearchHandler = newHandler;
    existingAccountControl.addPreSearch(newHandler);
}
async function setAddStateLookup(executionContext) {
    try {
        const formContext = executionContext.getFormContext();
        const stateProvince = formContext.getAttribute(FIELDS.address1_state).getValue();
        const stateAttribute = formContext.getAttribute(FIELDS.er_state);
        if (stateProvince) {
            const entityName = Entity.hsl_state;
            const selectQuery = "?$select=hsl_stateid,hsl_name,er_statecode&$filter=hsl_abbreviation eq '" + stateProvince + "'";
            await Xrm.WebApi.retrieveMultipleRecords(entityName, selectQuery).then((result) => {
                if (result.entities.length > 0) {
                    const targetRecord = result.entities[0];
                    const lookupValue = [{
                            id: targetRecord.hsl_stateid,
                            name: targetRecord.hsl_name,
                            entityType: entityName
                        }];
                    if (stateAttribute)
                        stateAttribute.setValue(lookupValue);
                }
                else {
                    if (stateAttribute)
                        stateAttribute.setValue(null);
                }
            }, (error) => {
                console.log(error === null || error === void 0 ? void 0 : error.message);
            });
        }
        else if (stateAttribute)
            stateAttribute.setValue(null);
    }
    catch (error) {
        console.log(error);
    }
}
class AgencyAgentLookupHandler {
    constructor() {
        // # 265057 
        // This is a class so we can preserve the previousValue across multiple calls to setAgencyAgentLookup when the branch field changes.
        // We need to know if the previous value was MBA so we can clear the agency and agent fields if the user changes away from MBA.   
        // We DONT want to clear if the fields if the division was initially blank and the user selects Emerson Rogers.
        this.previousValue = undefined;
    }
    async setAgencyAgentLookup(executionContext) {
        var _a, _b, _c;
        const formContext = executionContext.getFormContext();
        try {
            const division = (_a = formContext.getAttribute(FIELDS.er_branch)) === null || _a === void 0 ? void 0 : _a.getValue();
            const currentUserId = Xrm.Utility.getGlobalContext().userSettings.userId;
            if (formContext.ui.getFormType() == 1) {
                if (division == divisions.MBA) {
                    const selectQuery = `?$select=${SYSTEMUSER_FIELDS.agencyid},${SYSTEMUSER_FIELDS.agentcontactid}`;
                    await Xrm.WebApi.retrieveRecord(Entity.systemuser, currentUserId, selectQuery).then((result) => {
                        const agencyid = result[SYSTEMUSER_FIELDS.agencyid];
                        const agencyid_name = result[`${SYSTEMUSER_FIELDS.agencyid}@OData.Community.Display.V1.FormattedValue`];
                        const agentcontactid = result[SYSTEMUSER_FIELDS.agentcontactid];
                        const agentcontactid_name = result[`${SYSTEMUSER_FIELDS.agentcontactid}@OData.Community.Display.V1.FormattedValue`];
                        if (agencyid && formContext.getAttribute(FIELDS.er_agency)) {
                            (0,_common__WEBPACK_IMPORTED_MODULE_0__.setLookupField)(executionContext, agencyid, agencyid_name, Entity.account, FIELDS.er_agency);
                        }
                        if (agentcontactid && formContext.getAttribute(FIELDS.er_agentid)) {
                            (0,_common__WEBPACK_IMPORTED_MODULE_0__.setLookupField)(executionContext, agentcontactid, agentcontactid_name, Entity.contact, FIELDS.er_agentid);
                        }
                    }, (error) => {
                        console.log(error === null || error === void 0 ? void 0 : error.message);
                    });
                }
                else if (this.previousValue === divisions.MBA) {
                    (_b = formContext.getAttribute(FIELDS.er_agency)) === null || _b === void 0 ? void 0 : _b.setValue(null);
                    (_c = formContext.getAttribute(FIELDS.er_agentid)) === null || _c === void 0 ? void 0 : _c.setValue(null);
                }
                this.previousValue = division;
            }
        }
        catch (error) {
            console.log(error);
        }
    }
}

})();

(er = typeof er === "undefined" ? {} : er).form_lead = __webpack_exports__;
/******/ })()
;
//# sourceMappingURL=maps/form_lead.js.map
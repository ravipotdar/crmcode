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
/*!********************************!*\
  !*** ./src/code/form_email.ts ***!
  \********************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   onLoad: () => (/* binding */ onLoad),
/* harmony export */   setDefaultFromWithQueueForCase: () => (/* binding */ setDefaultFromWithQueueForCase),
/* harmony export */   setFilterAndDefaultsForToAndCc: () => (/* binding */ setFilterAndDefaultsForToAndCc)
/* harmony export */ });
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./common */ "./src/code/common.ts");

const FIELD = {
    RegardingObjectId: 'regardingobjectid',
    To: 'to',
    Cc: 'cc',
    From: 'from',
    State: 'statecode'
};
const ODATAFIELDS = {
    CustomerContactName: '_er_customercontactid_value@OData.Community.Display.V1.FormattedValue',
    AgentName: '_er_agentid_value@OData.Community.Display.V1.FormattedValue'
};
const ENTITY = {
    Contact: 'contact',
    Account: 'account',
    AccountAssociation: 'er_accountassociation',
    Queue: 'queue',
    QueueItem: 'queueitem',
    Case: 'incident',
    SystemUser: 'systemuser'
};
var DIVISION;
(function (DIVISION) {
    DIVISION[DIVISION["EmersonRogers"] = 51] = "EmersonRogers";
    DIVISION[DIVISION["MBA"] = 52] = "MBA";
})(DIVISION || (DIVISION = {}));
var State;
(function (State) {
    State[State["Open"] = 0] = "Open";
    State[State["Completed"] = 1] = "Completed";
    State[State["Cancelled"] = 2] = "Cancelled";
})(State || (State = {}));
async function onLoad(executionContext) {
    const formContext = executionContext.getFormContext();
    await setFilterAndDefaultsForToAndCc(executionContext); //Ref: 202292, 198433 = set to and filter to and cc fields
    await setDefaultFromWithQueueForCase(executionContext); //Ref:200814 - default queue
    formContext.getAttribute(FIELD.RegardingObjectId).addOnChange(setDefaultFromWithQueueForCase);
    formContext.getAttribute(FIELD.RegardingObjectId).addOnChange(setFilterAndDefaultsForToAndCc);
}
async function setFilterAndDefaultsForToAndCc(executionContext) {
    await setToAndCcFields(executionContext, FIELD.To);
    await setToAndCcFields(executionContext, FIELD.Cc);
}
async function setDefaultFromWithQueueForCase(executionContext) {
    const formContext = executionContext.getFormContext();
    const stateCode = formContext.getAttribute(FIELD.State).getValue();
    if (formContext.ui.getFormType() == 1 || stateCode == State.Open) //CREATE
     {
        const regardingobjectidAttr = formContext.getAttribute(FIELD.RegardingObjectId);
        const regardingobjectidValue = regardingobjectidAttr.getValue();
        if (regardingobjectidValue != null && regardingobjectidValue.length > 0 && regardingobjectidValue[0].entityType == ENTITY.Case) {
            const queueDetails = await getRelatedQueue(regardingobjectidValue[0].id);
            if (queueDetails) {
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.setLookupField)(executionContext, queueDetails.queueid, queueDetails.name, ENTITY.Queue, FIELD.From);
            }
            else {
                const userSettings = Xrm.Utility.getGlobalContext().userSettings;
                const currentuserid = userSettings.userId;
                const username = userSettings.userName;
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.setLookupField)(executionContext, currentuserid, username, ENTITY.SystemUser, FIELD.From);
            }
        }
    }
}
async function setToAndCcFields(executionContext, fieldName) {
    var _a;
    const formContext = executionContext.getFormContext();
    const regardingobjectidAttr = formContext.getAttribute(FIELD.RegardingObjectId);
    const regardingobjectidValue = regardingobjectidAttr.getValue();
    if (regardingobjectidValue != null && regardingobjectidValue.length > 0) {
        const regardingobjectId = regardingobjectidValue[0].id;
        const regardingobjectEntityType = regardingobjectidValue[0].entityType;
        const regardingobjectLabel = regardingobjectidValue[0].name;
        //if email created from account
        if (regardingobjectEntityType == ENTITY.Account) {
            const filterWithAccountIds = await getAllRelatedAccounts(regardingobjectId);
            filterContactLookup(executionContext, filterWithAccountIds, fieldName);
            if (formContext.ui.getFormType() == 1 && fieldName == FIELD.To) //on create
             {
                const contact = await getPrimaryContact(regardingobjectId);
                if (contact && contact.emailaddress1) {
                    (0,_common__WEBPACK_IMPORTED_MODULE_0__.setLookupField)(executionContext, contact.contactid, contact.fullname, ENTITY.Contact, fieldName);
                }
                else {
                    const account = await getAccount(regardingobjectId);
                    if (account && account.emailaddress1) {
                        (0,_common__WEBPACK_IMPORTED_MODULE_0__.setLookupField)(executionContext, regardingobjectId, regardingobjectLabel, ENTITY.Account, fieldName);
                    }
                    else {
                        formContext.getAttribute(fieldName).setValue(null);
                    }
                }
            }
        }
        //if email created from contact
        if (regardingobjectEntityType == ENTITY.Contact) {
            const accountId = await getRelatedAccount(regardingobjectId);
            if (accountId) {
                const filterWithAccountIds = await getAllRelatedAccounts(accountId);
                filterContactLookup(executionContext, filterWithAccountIds, fieldName);
            }
            const contact = await getContact(regardingobjectId);
            if (formContext.ui.getFormType() == 1 && fieldName == FIELD.To) {
                if (contact && contact.emailaddress1) {
                    (0,_common__WEBPACK_IMPORTED_MODULE_0__.setLookupField)(executionContext, contact.contactid, contact.fullname, ENTITY.Contact, fieldName);
                }
                else {
                    formContext.getAttribute(fieldName).setValue(null);
                }
            }
        }
        //If email is created from case
        if (regardingobjectEntityType == ENTITY.Case) {
            const regObject = (_a = formContext.getAttribute(FIELD.RegardingObjectId)) === null || _a === void 0 ? void 0 : _a.getValue();
            if (regObject) {
                const id = regObject[0].id.replace(/[{}}]/g, '');
                const caseObj = await Xrm.WebApi.retrieveRecord(ENTITY.Case, id, `?$select=_er_agentid_value,er_branchcode,_er_customercontactid_value&$filter=(incidentid eq ${id})`);
                if (caseObj) {
                    if (formContext.ui.getFormType() == 1 && fieldName == FIELD.To) {
                        if (caseObj.er_branchcode == DIVISION.EmersonRogers) {
                            if (caseObj._er_agentid_value)
                                (0,_common__WEBPACK_IMPORTED_MODULE_0__.setLookupField)(executionContext, caseObj._er_agentid_value, caseObj[ODATAFIELDS.AgentName], ENTITY.Contact, fieldName);
                            else
                                formContext.getAttribute(fieldName).setValue(null);
                        }
                        else if (caseObj.er_branchcode == DIVISION.MBA) {
                            if (caseObj._er_customercontactid_value)
                                (0,_common__WEBPACK_IMPORTED_MODULE_0__.setLookupField)(executionContext, caseObj._er_customercontactid_value, caseObj[ODATAFIELDS.CustomerContactName], ENTITY.Contact, fieldName);
                            else
                                formContext.getAttribute(fieldName).setValue(null);
                        }
                    }
                }
            }
        }
    }
}
async function getPrimaryContact(accountId) {
    let contact;
    await Xrm.WebApi.retrieveRecord(ENTITY.Account, accountId, "?$select=name&$expand=primarycontactid($select=contactid,emailaddress1,fullname)").then(function success(result) {
        contact = result.primarycontactid;
    }, function (error) {
        console.log(error.message);
    });
    return contact;
}
async function getChildAccounts(accountId) {
    let accountids = [];
    await Xrm.WebApi.retrieveMultipleRecords(ENTITY.Account, `?$select=accountid,_parentaccountid_value&$filter=(_parentaccountid_value eq ${accountId})`).then(function success(result) {
        for (let i = 0; i < result.entities.length; i++) {
            accountids.push(`${result.entities[i].accountid.replace(/[{}}]/g, '')}`);
        }
    }, function (error) {
        console.log(error.message);
    });
    return accountids;
}
async function getRelatedAccount(contactId) {
    let accountId;
    await Xrm.WebApi.retrieveRecord(ENTITY.Contact, contactId, "?$select=contactid,emailaddress1,fullname,_parentcustomerid_value").then(function success(result) {
        accountId = result._parentcustomerid_value;
    }, function (error) {
        console.log(error.message);
    });
    return accountId;
}
async function getContact(contactId) {
    let contact;
    await Xrm.WebApi.retrieveRecord(ENTITY.Contact, contactId, "?$select=contactid,emailaddress1,fullname").then(function success(result) {
        contact = result;
    }, function (error) {
        console.log(error.message);
    });
    return contact;
}
async function getAccount(accountId) {
    let account;
    await Xrm.WebApi.retrieveRecord(ENTITY.Account, accountId, "?$select=accountid,emailaddress1,name,customertypecode,er_accounttypechoice,_parentaccountid_value,_er_currentbroker_value,_er_activega_value").then(function success(result) {
        account = result;
    }, function (error) {
        console.log(error.message);
    });
    return account;
}
async function getAssociation(accountId) {
    let accountids = [];
    await Xrm.WebApi.retrieveMultipleRecords(ENTITY.AccountAssociation, `?$select=er_accountassociationid,_er_associationid_value&$filter=(_er_accountid_value eq ${accountId})`).then(function success(result) {
        for (let i = 0; i < result.entities.length; i++) {
            accountids.push(`${result.entities[i]._er_associationid_value.replace(/[{}}]/g, '')}`);
        }
    }, function (error) {
        console.log(error.message);
    });
    return accountids;
}
async function getAllRelatedAccounts(accountId) {
    let accountids = [];
    let inClause = '';
    if (accountId) {
        accountids.push(`${accountId.replace(/[{}}]/g, '')}`);
        const currentAccount = await getAccount(accountId);
        if (currentAccount.er_accounttypechoice == 1) //Agency
         {
            const ids1 = await getAccountsRelatedToAgency(currentAccount, accountId);
            accountids.push(...ids1);
        }
        if (currentAccount.er_accounttypechoice == 4) //Group
         {
            const ids1 = await getAccountsRelatedToGroups(currentAccount, accountId);
            accountids.push(...ids1);
        }
        if (currentAccount.er_accounttypechoice == 2) //Agency location
         {
            const ids1 = await getAccountsRelatedToAgencyLocation(currentAccount, accountId);
            accountids.push(...ids1);
        }
        if (currentAccount.er_accounttypechoice == 7) //carrier
         {
            const ids1 = await getAccountsRelatedToCarrier(currentAccount, accountId);
            accountids.push(...ids1);
        }
        if (currentAccount.er_accounttypechoice == 8) //carrier location
         {
            const ids1 = await getAccountsRelatedToCarrierLocation(currentAccount, accountId);
            accountids.push(...ids1);
        }
        if (currentAccount.er_accounttypechoice == 6) //medicare
         {
            const ids1 = await getAccountsRelatedToMedicare(currentAccount, accountId);
            accountids.push(...ids1);
        }
        if (currentAccount.er_accounttypechoice == 5) //Individual
         {
            const ids1 = await getAccountsRelatedToIndividual(currentAccount, accountId);
            accountids.push(...ids1);
        }
        if (currentAccount.er_accounttypechoice == 10) //association
         {
            const ids1 = await getAccountsRelatedToAssociation(currentAccount, accountId);
            accountids.push(...ids1);
        }
        if (currentAccount.er_accounttypechoice == 9) //vendor
         {
            const ids1 = await getAccountsRelatedToVendor(currentAccount, accountId);
            accountids.push(...ids1);
        }
    }
    if (accountids.length > 0) {
        accountids.forEach(function (currentValue) {
            inClause += `<value>${currentValue}</value>`;
        });
    }
    return inClause;
}
async function getAccountsRelatedToAgency(currentAccount, accountId) {
    let accountids = [];
    const ids1 = await getChildAccounts(accountId); //Child could be Locations
    accountids.push(...ids1);
    if (currentAccount._parentaccountid_value) {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`);
    }
    return accountids;
}
async function getAccountsRelatedToGroups(currentAccount, accountId) {
    let accountids = [];
    const ids1 = await getChildAccounts(accountId); //Child could be Locations
    if (ids1.length > 0) {
        accountids.push(...ids1);
    }
    if (currentAccount._er_currentbroker_value && currentAccount._er_currentbroker_value) //Agency
     {
        accountids.push(`${currentAccount._er_currentbroker_value.replace(/[{}}]/g, '')}`);
    }
    const ids2 = await getAssociation(accountId); //related associations
    if (ids2.length > 0) {
        accountids.push(...ids2);
    }
    if (currentAccount._parentaccountid_value) {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`);
    }
    return accountids;
}
async function getAccountsRelatedToAgencyLocation(currentAccount, accountId) {
    let accountids = [];
    const ids1 = await getChildAccounts(accountId); //Child could be agency Locations
    if (ids1.length > 0)
        accountids.push(...ids1);
    if (currentAccount._er_activega_value && currentAccount._er_activega_value) {
        accountids.push(`${currentAccount._er_activega_value.replace(/[{}}]/g, '')}`);
    }
    if (currentAccount._parentaccountid_value) {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`);
    }
    return accountids;
}
async function getAccountsRelatedToCarrier(currentAccount, accountId) {
    let accountids = [];
    const ids1 = await getChildAccounts(accountId); //Child could be agency Locations
    if (ids1.length > 0)
        accountids.push(...ids1);
    if (currentAccount._parentaccountid_value) {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`);
    }
    return accountids;
}
async function getAccountsRelatedToCarrierLocation(currentAccount, accountId) {
    let accountids = [];
    const ids1 = await getChildAccounts(accountId); //Child could be agency Locations
    if (ids1.length > 0)
        accountids.push(...ids1);
    if (currentAccount._parentaccountid_value) {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`); //parent agency
    }
    return accountids;
}
async function getAccountsRelatedToMedicare(currentAccount, accountId) {
    let accountids = [];
    const ids1 = await getChildAccounts(accountId); //Child if any
    if (ids1.length > 0) {
        accountids.push(...ids1);
    }
    if (currentAccount._er_activega_value && currentAccount._er_activega_value) //Active GA
     {
        accountids.push(`${currentAccount._er_activega_value.replace(/[{}}]/g, '')}`);
    }
    if (currentAccount._er_currentbroker_value && currentAccount._er_currentbroker_value) //Agency
     {
        accountids.push(`${currentAccount._er_currentbroker_value.replace(/[{}}]/g, '')}`);
    }
    if (currentAccount._parentaccountid_value) {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`); //parent if any
    }
    return accountids;
}
async function getAccountsRelatedToIndividual(currentAccount, accountId) {
    let accountids = [];
    const ids1 = await getChildAccounts(accountId); //Child if any
    if (ids1.length > 0) {
        accountids.push(...ids1);
    }
    if (currentAccount._er_activega_value && currentAccount._er_activega_value) //Active GA
     {
        accountids.push(`${currentAccount._er_activega_value.replace(/[{}}]/g, '')}`);
    }
    if (currentAccount._er_currentbroker_value && currentAccount._er_currentbroker_value) //Agency
     {
        accountids.push(`${currentAccount._er_currentbroker_value.replace(/[{}}]/g, '')}`);
    }
    if (currentAccount._parentaccountid_value) {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`); //parent if any
    }
    return accountids;
}
async function getAccountsRelatedToAssociation(currentAccount, accountId) {
    let accountids = [];
    const ids1 = await getChildAccounts(accountId); //Child if any
    if (ids1.length > 0) {
        accountids.push(...ids1);
    }
    if (currentAccount._parentaccountid_value) {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`); //parent if any
    }
    return accountids;
}
async function getAccountsRelatedToVendor(currentAccount, accountId) {
    let accountids = [];
    const ids1 = await getChildAccounts(accountId); //Child if any
    if (ids1.length > 0) {
        accountids.push(...ids1);
    }
    if (currentAccount._parentaccountid_value) {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`); //parent if any
    }
    return accountids;
}
function filterContactLookup(executionContext, filterWithAccountIds, fieldName) {
    const formContext = executionContext.getFormContext();
    const toLookupControl = formContext.getControl(fieldName);
    toLookupControl.addPreSearch(function () {
        const fetchXML = `<filter> <condition attribute='parentcustomerid' operator="in" >${filterWithAccountIds}</condition></filter>`;
        toLookupControl.addCustomFilter(fetchXML, "contact");
    });
}
async function getRelatedQueue(caseId) {
    let caseData;
    await Xrm.WebApi.retrieveRecord(ENTITY.Case, caseId, `?$select=_er_originatingemailqueue_value&$expand=er_OriginatingEmailQueue($select=name,queueid)&$filter=(er_OriginatingEmailQueue/queueid ne null)`).then(function success(result) {
        caseData = result.er_OriginatingEmailQueue;
    }, function (error) {
        console.log(error.message);
    });
    return caseData;
}

})();

(er = typeof er === "undefined" ? {} : er).form_email = __webpack_exports__;
/******/ })()
;
//# sourceMappingURL=maps/form_email.js.map
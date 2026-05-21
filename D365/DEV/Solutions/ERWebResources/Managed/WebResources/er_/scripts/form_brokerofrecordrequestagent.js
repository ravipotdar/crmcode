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
/*!*****************************************************!*\
  !*** ./src/code/form_brokerofrecordrequestagent.ts ***!
  \*****************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   onLoad: () => (/* binding */ onLoad)
/* harmony export */ });
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./common */ "./src/code/common.ts");

const FIELDS = {
    er_AccountExecutive_value: "_er_accountexecutiveid_value",
    er_AccountExecutiveId: "er_accountexecutiveid",
    er_Agency_value: "_er_agencyid_value",
    er_AgencyId: "er_agencyid",
    er_brokerofrecordrequestid: 'er_BrokerOfRecordRequestid',
    er_brokerofrecordrequestagentid: 'er_brokerofrecordrequestagentid',
    er_BrokerOfRecordRequestid_value: '_er_BrokerOfRecordRequestid_value',
    er_agentrole: 'er_agentrole',
    er_agentid: 'er_agentid',
    er_isprimary: 'er_isprimary',
    er_isreplacingagent: 'er_isreplacingagent',
    er_commissionid: 'er_commissionid',
    er_commissiontype: 'er_commissiontype',
    er_nonpay: 'er_nonpay',
    er_effectivedate: 'er_effectivedate',
    er_expirationdate: 'er_expirationdate',
    er_policy_value: '_er_policyid_value',
    er_commission: {
        er_agentid: 'er_agentid',
        _er_agentid_value: '_er_agentid_value',
        er_agentrole: 'er_agentrole',
        er_commissiontype: 'er_commissiontype',
        er_isprimary: 'er_isprimary',
        er_nonpay: 'er_nonpay'
    }
};
const ENTITIES = {
    er_agent: 'er_agent',
    er_brokerofrecordrequest: 'er_brokerofrecordrequest',
    er_brokerofrecordrequestagent: 'er_brokerofrecordrequestagent',
    er_agents: 'er_agents',
    er_account_er_agent: 'er_account_er_agent',
    er_commissions: 'er_commissions'
};
const AGENTROLES = {
    broker: 1,
    accountExecutive: 2
};
const CONFIG = {
    EXPLICIT_AGENTS_VIEW_ID: '331D2A58-606D-45DD-8BAC-DC6941AFA8A7',
    EXPLICIT_AGENTS_VIEW_NAME: 'Explicit Comet Agents',
    FILTER_COMETAGENT_BY_AGENCY_NO_PRIMARY: `<condition attribute="er_agenttype" operator="eq" value="122210002"/>`,
    FILTER_COMETAGENT_BY_ACCOUNTEXECUTIVE_NO_PRIMARY: `<condition attribute="er_agenttype" operator="eq" value="122210001"/>`,
    FILTER_COMETAGENT_BY_AGENCY: `<condition attribute="er_accountid" operator="eq" value="{agencyId}"/>`,
    FILTER_COMETAGENT_BY_ACCOUNTEXECUTIVE: `<condition attribute="er_teamoruserid" operator="eq" value="{accountExecutiveId}"/>`,
    DEFAULT_RECORD_ID: '00000000-0000-0000-0000-000000000000',
    ADVANCE_SEARCH_VIEWS_FILTER_CONDITION: `
            <filter type="and">
                <condition attribute="statecode" operator="eq" value="0" /> 
                {condition}
            </filter>`,
    VIEW_FETCH_XML: `<fetch>
            <entity name="er_agent">
                 <attribute name="er_name" />
                <attribute name="er_cometid" />
                <attribute name="er_branchname" />
                <attribute name="er_agenttype" />
                <attribute name="er_description" />
                {filterXml}
            </entity>
            </fetch>`,
    EXPLICIT_FETCH_XML: `<fetch>
                        <entity name="er_agent">
                            <attribute name="er_name" />
                            <attribute name="er_cometid" />
                            <attribute name="er_branchname" />
                            <attribute name="er_agenttype" />
                            <attribute name="er_description" />
                             <filter>
                          <condition attribute="statecode" operator="eq" value="0" />
                        </filter>
                            <link-entity name="er_account_er_agent" from="er_agentid" to="er_agentid" intersect="true">
                            <filter>
                                <condition attribute="accountid" operator="eq" value="{agencyId}" />
                            </filter>
                            </link-entity>
                        </entity>
                    </fetch>`,
    IMPLICIT_FETCH_XML: `<fetch>
                    <entity name="er_agent">
                        <attribute name="er_name" />
                            <attribute name="er_cometid" />
                            <attribute name="er_branchname" />
                            <attribute name="er_agenttype" />
                            <attribute name="er_description" />
                        <filter type="or">
                        <condition attribute="er_accountid" operator="eq" value="{agencyId}" />
                        <condition entityname="parent" attribute="accountid" operator="eq" value="{agencyId}" />
                        <condition entityname="grandparent" attribute="accountid" operator="eq" value="{agencyId}" />
                        <condition entityname="greatgrandparent" attribute="accountid" operator="eq" value="{agencyId}" />
                        </filter>
                         <filter>
                          <condition attribute="statecode" operator="eq" value="0" />
                        </filter>
                        <link-entity name="account" from="accountid" to="er_accountid" link-type="outer" alias="child">
                        <link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="parent">
                            <link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="grandparent">
                            <link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="greatgrandparent" />
                            </link-entity>
                        </link-entity>
                        </link-entity>
                    </entity>
                    </fetch>`,
    LAYOUT_XML: `<grid name="resultset" object="11524" jump="er_name" select="1" icon="1" preview="1">
                    <row name="result" id="er_agentid">
                     <cell name="er_name" width="150" />
                    <cell name="er_cometid" width="76" />
                    <cell name="er_agenttype" width="76" />
                    <cell name="er_branchname" width="76" />
                    <cell name="er_description" width="144" />
                    </row>
                </grid>`,
    PLACEHOLDERS: {
        ACCOUNT_EXECUTIVE_ID: '{accountExecutiveId}',
        CONDITION: '{condition}',
        AGENT_ID: '{agencyId}',
        filterXml: '{filterXml}'
    }
};
const MESSAGES = {
    ok: 'OK',
    BORRequestFieldValidationTitle: 'Broker Of Record Request Configuration',
    EmpltyAgencyOnBORRequest: 'Please set Agency on selected Broker Of Record Request.',
    EmpltyAccountExecutiveOnBORRequest: 'Please set Account Executive on selected Broker Of Record Request .',
};
async function onLoad(context) {
    const formContext = context.getFormContext();
    const cometAgent = new CometAgentHandler(context);
    cometAgent.filterCometAgentLookup(true);
    filterCommissionsLookup(formContext);
}
async function filterCommissionsLookup(formContext) {
    var _a;
    const bor = (_a = formContext.getAttribute(FIELDS.er_brokerofrecordrequestid)) === null || _a === void 0 ? void 0 : _a.getValue();
    const commissionLookup = formContext.getControl(FIELDS.er_commissionid);
    if (bor) {
        const borid = bor[0].id.replace(/[{}]/g, '');
        const result = await Xrm.WebApi.retrieveRecord(ENTITIES.er_brokerofrecordrequest, borid, `?$select=${FIELDS.er_policy_value}`);
        if (result) {
            const filterXml = `<filter>
                               <condition attribute="er_policyid" operator="eq" value="${result[FIELDS.er_policy_value]}" />
                            </filter>`;
            if (commissionLookup._customPreSearchHandler) {
                commissionLookup.removePreSearch(commissionLookup._customPreSearchHandler);
            }
            const newHandler = function () {
                commissionLookup.addCustomFilter(filterXml, ENTITIES.er_commissions);
            };
            commissionLookup._customPreSearchHandler = newHandler;
            commissionLookup.addPreSearch(newHandler);
        }
    }
}
class CometAgentHandler {
    constructor(executionContext) {
        this.preSearchHandler = () => {
            const er_agentControl = this.formContext.getControl(FIELDS.er_agentid);
            er_agentControl.addCustomFilter(this.advanceSearchFilterCondition, ENTITIES.er_agent);
        };
        this.formContext = executionContext.getFormContext();
        this.initialize();
    }
    initialize() {
        const agentRoleControl = this.formContext.getAttribute(FIELDS.er_agentrole);
        const isPrimaryControl = this.formContext.getAttribute(FIELDS.er_isprimary);
        const commissionControl = this.formContext.getAttribute(FIELDS.er_commissionid);
        if (agentRoleControl) {
            agentRoleControl.addOnChange(() => this.filterCometAgentLookup(false));
        }
        if (isPrimaryControl) {
            isPrimaryControl.addOnChange(() => this.filterCometAgentLookup(false));
        }
        if (commissionControl) {
            commissionControl.addOnChange(() => this.onCommissionChange());
        }
        if (this.formContext.ui.getFormType() == 1)
            this.setDetaultValues();
    }
    setDetaultValues() {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s;
        (_a = this.formContext.getAttribute(FIELDS.er_isprimary)) === null || _a === void 0 ? void 0 : _a.setValue(false);
        (_b = this.formContext.getAttribute(FIELDS.er_agentrole)) === null || _b === void 0 ? void 0 : _b.setValue(null);
        (_c = this.formContext.getAttribute(FIELDS.er_isreplacingagent)) === null || _c === void 0 ? void 0 : _c.setValue(false);
        (_d = this.formContext.getAttribute(FIELDS.er_agentid)) === null || _d === void 0 ? void 0 : _d.setValue(null);
        (_e = this.formContext.getAttribute(FIELDS.er_commissiontype)) === null || _e === void 0 ? void 0 : _e.setValue(null);
        (_f = this.formContext.getAttribute(FIELDS.er_nonpay)) === null || _f === void 0 ? void 0 : _f.setValue(false);
        (_g = this.formContext.getAttribute(FIELDS.er_effectivedate)) === null || _g === void 0 ? void 0 : _g.setValue(null);
        (_h = this.formContext.getAttribute(FIELDS.er_expirationdate)) === null || _h === void 0 ? void 0 : _h.setValue(null);
        //lock controls
        (_j = this.formContext.getControl(FIELDS.er_isreplacingagent)) === null || _j === void 0 ? void 0 : _j.setDisabled(true);
        (_k = this.formContext.getControl(FIELDS.er_agentid)) === null || _k === void 0 ? void 0 : _k.setDisabled(true);
        (_l = this.formContext.getControl(FIELDS.er_commissiontype)) === null || _l === void 0 ? void 0 : _l.setDisabled(true);
        (_m = this.formContext.getControl(FIELDS.er_nonpay)) === null || _m === void 0 ? void 0 : _m.setDisabled(true);
        (_o = this.formContext.getControl(FIELDS.er_effectivedate)) === null || _o === void 0 ? void 0 : _o.setDisabled(true);
        (_p = this.formContext.getControl(FIELDS.er_expirationdate)) === null || _p === void 0 ? void 0 : _p.setDisabled(true);
        (_q = this.formContext.getAttribute(FIELDS.er_agentid)) === null || _q === void 0 ? void 0 : _q.setRequiredLevel('none');
        (_r = this.formContext.getAttribute(FIELDS.er_commissiontype)) === null || _r === void 0 ? void 0 : _r.setRequiredLevel('none');
        (_s = this.formContext.getAttribute(FIELDS.er_effectivedate)) === null || _s === void 0 ? void 0 : _s.setRequiredLevel('none');
    }
    async onCommissionChange() {
        await this.setFieldsByCommission();
        this.filterCometAgentLookup(false);
    }
    async setFieldsByCommission() {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q;
        const commission = (_a = this.formContext.getAttribute(FIELDS.er_commissionid)) === null || _a === void 0 ? void 0 : _a.getValue();
        if (commission) {
            const commsionId = commission[0].id.replace(/[{}]/g, '');
            const result = await Xrm.WebApi.retrieveRecord(ENTITIES.er_commissions, commsionId, `?$select=${FIELDS.er_commission._er_agentid_value},${FIELDS.er_commission.er_agentrole},${FIELDS.er_commission.er_commissiontype},${FIELDS.er_commission.er_isprimary},${FIELDS.er_commission.er_nonpay}`);
            if (result) {
                const agent = [{
                        id: result[FIELDS.er_commission._er_agentid_value],
                        name: result[`${FIELDS.er_commission._er_agentid_value}@OData.Community.Display.V1.FormattedValue`],
                        entityType: ENTITIES.er_agent
                    }];
                (_b = this.formContext.getAttribute(FIELDS.er_isprimary)) === null || _b === void 0 ? void 0 : _b.setValue(result[FIELDS.er_commission.er_isprimary]);
                (_c = this.formContext.getAttribute(FIELDS.er_agentrole)) === null || _c === void 0 ? void 0 : _c.setValue(result[FIELDS.er_commission.er_agentrole]);
                (_d = this.formContext.getAttribute(FIELDS.er_isreplacingagent)) === null || _d === void 0 ? void 0 : _d.setValue(true);
                (_e = this.formContext.getAttribute(FIELDS.er_agentid)) === null || _e === void 0 ? void 0 : _e.setValue(agent);
                (_f = this.formContext.getAttribute(FIELDS.er_commissiontype)) === null || _f === void 0 ? void 0 : _f.setValue(result[FIELDS.er_commission.er_commissiontype]);
                (_g = this.formContext.getAttribute(FIELDS.er_nonpay)) === null || _g === void 0 ? void 0 : _g.setValue(result[FIELDS.er_commission.er_nonpay]);
            }
            (_h = this.formContext.getControl(FIELDS.er_agentid)) === null || _h === void 0 ? void 0 : _h.setDisabled(false);
            (_j = this.formContext.getControl(FIELDS.er_commissiontype)) === null || _j === void 0 ? void 0 : _j.setDisabled(false);
            (_k = this.formContext.getControl(FIELDS.er_effectivedate)) === null || _k === void 0 ? void 0 : _k.setDisabled(false);
            (_l = this.formContext.getControl(FIELDS.er_nonpay)) === null || _l === void 0 ? void 0 : _l.setDisabled(false);
            (_m = this.formContext.getControl(FIELDS.er_expirationdate)) === null || _m === void 0 ? void 0 : _m.setDisabled(false);
            (_o = this.formContext.getAttribute(FIELDS.er_agentid)) === null || _o === void 0 ? void 0 : _o.setRequiredLevel('required');
            (_p = this.formContext.getAttribute(FIELDS.er_commissiontype)) === null || _p === void 0 ? void 0 : _p.setRequiredLevel('required');
            (_q = this.formContext.getAttribute(FIELDS.er_effectivedate)) === null || _q === void 0 ? void 0 : _q.setRequiredLevel('required');
        }
        else {
            this.setDetaultValues();
        }
    }
    async filterCometAgentLookup(isFormLoad = false) {
        var _a, _b;
        const commission = this.formContext.getAttribute(FIELDS.er_commissionid).getValue();
        if (commission) {
            (_a = this.formContext.getControl(FIELDS.er_agentid)) === null || _a === void 0 ? void 0 : _a.setDisabled(true);
            try {
                Xrm.Utility.showProgressIndicator('Please Wait...');
                this.agentRoleId = this.formContext.getAttribute(FIELDS.er_agentrole).getValue();
                this.isPrimary = this.formContext.getAttribute(FIELDS.er_isprimary).getValue();
                this.isReplacingAgent = this.formContext.getAttribute(FIELDS.er_isreplacingagent).getValue();
                const bor = this.formContext.getAttribute(FIELDS.er_brokerofrecordrequestid).getValue();
                let borRequestId;
                if (bor)
                    borRequestId = bor[0].id.replace(/[{}]/g, '');
                if (!this.agentRoleId || !this.isPrimary) {
                    this.setCometAgentLookup();
                    Xrm.Utility.closeProgressIndicator();
                    return;
                }
                if (borRequestId) {
                    await this.fetchPolicyDetailsAndApplyFilter(borRequestId, isFormLoad);
                    Xrm.Utility.closeProgressIndicator();
                }
            }
            finally {
                (_b = this.formContext.getControl(FIELDS.er_agentid)) === null || _b === void 0 ? void 0 : _b.setDisabled(false);
            }
        }
    }
    async getBrokerOfRecordRequestFromAgent(borRequestAgentId) {
        try {
            const result = await Xrm.WebApi.retrieveRecord(ENTITIES.er_brokerofrecordrequestagent, borRequestAgentId, `?$select=${FIELDS.er_BrokerOfRecordRequestid_value}`);
            return result[FIELDS.er_BrokerOfRecordRequestid_value] || '';
        }
        catch (error) {
            console.log(error);
            return '';
        }
    }
    async fetchPolicyDetailsAndApplyFilter(borRequestId, isFormLoad) {
        try {
            const selectQuery = `?$select=${FIELDS.er_AccountExecutive_value},${FIELDS.er_Agency_value}`;
            await Xrm.WebApi.retrieveRecord(ENTITIES.er_brokerofrecordrequest, borRequestId, selectQuery).then((result) => {
                const borRequestResult = {
                    er_BrokerId: borRequestId,
                    er_AccountExecutiveId: result[FIELDS.er_AccountExecutive_value],
                    er_AgencyId: result[FIELDS.er_Agency_value]
                };
                if (!isFormLoad)
                    this.formContext.getAttribute(FIELDS.er_agentid).setValue(null);
                let agencyOrAccountExecutiveId = (this.agentRoleId == AGENTROLES.broker && borRequestResult.er_AgencyId)
                    ? borRequestResult.er_AgencyId
                    : (this.agentRoleId == AGENTROLES.accountExecutive && borRequestResult.er_AccountExecutiveId)
                        ? borRequestResult.er_AccountExecutiveId
                        : null;
                if (this.agentRoleId == AGENTROLES.broker && !borRequestResult.er_AgencyId && this.isReplacingAgent) {
                    (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.BORRequestFieldValidationTitle, MESSAGES.EmpltyAgencyOnBORRequest, MESSAGES.ok);
                    agencyOrAccountExecutiveId = CONFIG.DEFAULT_RECORD_ID;
                }
                else if (this.agentRoleId == AGENTROLES.accountExecutive && !borRequestResult.er_AccountExecutiveId && this.isReplacingAgent) {
                    (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.BORRequestFieldValidationTitle, MESSAGES.EmpltyAccountExecutiveOnBORRequest, MESSAGES.ok);
                    agencyOrAccountExecutiveId = CONFIG.DEFAULT_RECORD_ID;
                }
                if (this.agentRoleId == AGENTROLES.broker && borRequestResult.er_AgencyId)
                    this.setCometAgentLookupForAgency(borRequestResult.er_AgencyId);
                else
                    this.setCometAgentLookup(agencyOrAccountExecutiveId);
            }, (error) => {
                this.setCometAgentLookup();
                console.log(error.message);
            });
        }
        catch (error) {
            console.log(error);
            this.setCometAgentLookup();
        }
    }
    async setCometAgentLookupForAgency(agencyId) {
        try {
            const er_agentControl = this.formContext.getControl(FIELDS.er_agentid);
            const accounts = await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.er_account_er_agent, `?$select=accountid,er_account_er_agentid,er_agentid&$filter=(accountid eq '${agencyId}')`);
            let fetchXml;
            if ((accounts === null || accounts === void 0 ? void 0 : accounts.entities.length) > 0)
                fetchXml = CONFIG.EXPLICIT_FETCH_XML.replace(CONFIG.PLACEHOLDERS.AGENT_ID, agencyId);
            else
                fetchXml = CONFIG.IMPLICIT_FETCH_XML.replace(new RegExp(CONFIG.PLACEHOLDERS.AGENT_ID, 'g'), agencyId);
            er_agentControl.addCustomView(CONFIG.EXPLICIT_AGENTS_VIEW_ID, ENTITIES.er_agent, CONFIG.EXPLICIT_AGENTS_VIEW_NAME, fetchXml, CONFIG.LAYOUT_XML, true);
        }
        catch (error) {
            console.log(error);
        }
    }
    setCometAgentLookup(agencyIdOrAccountExecutiveId = null) {
        const filterCondition = this.getFilterCondition(agencyIdOrAccountExecutiveId);
        const er_agentControl = this.formContext.getControl(FIELDS.er_agentid);
        if ((this.agentRoleId === AGENTROLES.broker || this.agentRoleId === AGENTROLES.accountExecutive)) {
            this.advanceSearchFilterCondition = CONFIG.ADVANCE_SEARCH_VIEWS_FILTER_CONDITION.replace(CONFIG.PLACEHOLDERS.CONDITION, filterCondition);
            const fetchXml = CONFIG.VIEW_FETCH_XML.replace(CONFIG.PLACEHOLDERS.filterXml, this.advanceSearchFilterCondition);
            er_agentControl.addCustomView(CONFIG.EXPLICIT_AGENTS_VIEW_ID, ENTITIES.er_agent, CONFIG.EXPLICIT_AGENTS_VIEW_NAME, fetchXml, CONFIG.LAYOUT_XML, true);
        }
    }
    getFilterCondition(agencyIdOrAccountExecutiveId) {
        let filterCondition = '';
        if (this.agentRoleId === AGENTROLES.broker && this.isPrimary) {
            filterCondition = CONFIG.FILTER_COMETAGENT_BY_AGENCY.replace(CONFIG.PLACEHOLDERS.AGENT_ID, agencyIdOrAccountExecutiveId);
        }
        else if (this.agentRoleId === AGENTROLES.accountExecutive && this.isPrimary) {
            filterCondition = CONFIG.FILTER_COMETAGENT_BY_ACCOUNTEXECUTIVE.replace(CONFIG.PLACEHOLDERS.ACCOUNT_EXECUTIVE_ID, agencyIdOrAccountExecutiveId);
        }
        else if (this.agentRoleId === AGENTROLES.broker && !this.isPrimary) {
            filterCondition = CONFIG.FILTER_COMETAGENT_BY_AGENCY_NO_PRIMARY;
        }
        else if (this.agentRoleId === AGENTROLES.accountExecutive && !this.isPrimary) {
            filterCondition = CONFIG.FILTER_COMETAGENT_BY_ACCOUNTEXECUTIVE_NO_PRIMARY;
        }
        return filterCondition;
    }
}

})();

(er = typeof er === "undefined" ? {} : er).form_brokerofrecordrequestagent = __webpack_exports__;
/******/ })()
;
//# sourceMappingURL=maps/form_brokerofrecordrequestagent.js.map
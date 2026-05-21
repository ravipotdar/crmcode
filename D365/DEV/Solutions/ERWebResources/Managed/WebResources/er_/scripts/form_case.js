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
/*!*******************************!*\
  !*** ./src/code/form_case.ts ***!
  \*******************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   casePoliciesConfig: () => (/* binding */ casePoliciesConfig),
/* harmony export */   majorMissingItems: () => (/* binding */ majorMissingItems),
/* harmony export */   minorMissingItems: () => (/* binding */ minorMissingItems),
/* harmony export */   onLoad: () => (/* binding */ onLoad)
/* harmony export */ });
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./common */ "./src/code/common.ts");

const VIEWS = {
    activePolicy: 'fc29b43f-01ea-ef11-9341-000d3a34d472',
    activeMajorMissingItems: 'f4901633-f792-f011-b4cb-0022482d3fe4',
    activeMinorMissingItems: '9dc0f600-f892-f011-b4cb-7c1e520b2561',
    completedMajorMissingItems: '3909d684-f792-f011-b4cc-7c1e520b432e',
    compleedMinorMissingItems: 'd19b03c2-f792-f011-b4cb-7c1e520d719c',
    groupCaseInstallationPolicies: 'b0272cc1-78f1-f011-8407-7c1e520d74b2',
    indMedCaseInstallationPolicies: '2e077e0e-76f1-f011-8407-002248246798'
};
const GRIDOPTION = {
    toolbar: 'Toolbar',
    quickcreate: 'quickcreate',
    case_policy: 'er_hsl_policy_InstallationCaseId_incident',
    case_missing_items: 'er_casemissingitem_CaseId_incident',
    updatePolicy: 'UpdatePolicy',
    updatePolicyTxt: 'Update Policies',
    createPolicies: 'CreatePolicies',
    createPoliciesTxt: 'Create Policies',
};
const INCIDENTFIELDS = {
    incidentId: "incidentid",
    accountExecutiveId: "_er_accountexecutiveid_value",
    agencyId: "_er_agencyid_value",
    agentId: "_er_agentid_value",
    branchCode: "er_branchcode",
    state: "er_state",
    departmentId: "_er_departmentid_value",
    requestedEffectiveDate: "er_requestedeffectivedate",
    eligibleLives: "er_eligiblelives",
    groupIndividualId: "_er_groupindividualid_value",
    insuranceCarrierId: "_er_insurancecarrierid_value",
    officeId: "_er_officeid_value",
    originatingOpportunityId: "_er_originatingopportunityid_value",
    renewalDate: "er_renewaldate2",
    groupsizecode: "er_groupsizecode",
    stateId: '_er_state_value',
    teamCode: 'er_teamcode',
    renewaldate2: 'er_renewaldate2',
    policylength: 'er_policylength',
    linesofcoveragecode: 'er_linesofcoveragecode',
    fundingtypecode: 'er_fundingtypecode',
    title: 'title',
    customerContact: '_er_customercontactid_value',
    association: '_er_associationid_value',
    cobrokerid: '_er_cobrokerid_value'
};
const POLICYFIELDS = {
    hsl_policyid: 'hsl_policyid',
    er_installationcaseid: '_er_installationcaseid_value',
    er_case_cov_id: 'er_case_cov_id',
    hsl_lineofbusinessid: 'hsl_lineofbusinessid'
};
const LOBFIELDS = {
    hsl_lineofbusinessid: 'hsl_lineofbusinessid',
    createdon: 'createdon',
    er_linesofcoveragecode: 'er_linesofcoveragecode',
    statecode: 'statecode'
};
const MISSINGCASEFIELDS = {
    er_casemissingitem: 'er_casemissingitem',
    er_type: 'er_type',
    er_caseid: 'er_caseid',
    er_caseidname: 'er_caseidname',
    er_caseidtype: 'er_caseidtype'
};
var caseType;
(function (caseType) {
    caseType[caseType["Major"] = 1] = "Major";
    caseType[caseType["Minor"] = 2] = "Minor";
})(caseType || (caseType = {}));
var GROUP_INDIVIDUAL_TYPE;
(function (GROUP_INDIVIDUAL_TYPE) {
    GROUP_INDIVIDUAL_TYPE[GROUP_INDIVIDUAL_TYPE["EmployerGroup"] = 4] = "EmployerGroup";
    GROUP_INDIVIDUAL_TYPE[GROUP_INDIVIDUAL_TYPE["Individual"] = 5] = "Individual";
    GROUP_INDIVIDUAL_TYPE[GROUP_INDIVIDUAL_TYPE["Medicare"] = 6] = "Medicare";
})(GROUP_INDIVIDUAL_TYPE || (GROUP_INDIVIDUAL_TYPE = {}));
var Status;
(function (Status) {
    Status[Status["Failed"] = 0] = "Failed";
    Status[Status["Success"] = 1] = "Success";
})(Status || (Status = {}));
var Branchcode;
(function (Branchcode) {
    Branchcode[Branchcode["EmersonRogers"] = 51] = "EmersonRogers";
    Branchcode[Branchcode["MBA"] = 52] = "MBA";
})(Branchcode || (Branchcode = {}));
const ODATABINDKEYS = {
    hsl_groupid: 'hsl_groupid@odata.bind',
    er_AgencyId: 'er_AgencyId@odata.bind',
    er_BrokerId: 'er_BrokerId@odata.bind',
    er_DepartmentId: 'er_DepartmentId@odata.bind',
    er_OfficeId: 'er_OfficeId@odata.bind',
    er_AccountExecutiveid: 'er_AccountExecutiveid@odata.bind',
    er_InsuranceCarrierId: "er_InsuranceCarrierId@odata.bind",
    hsl_opportunityid: 'hsl_opportunityid@odata.bind',
    er_InstallationCaseId: 'er_InstallationCaseId@odata.bind',
    er_stateId: 'er_StateId@odata.bind',
    hsl_lineofbusinessid: 'hsl_lineofbusinessid@odata.bind',
    er_CustomerContactid: 'er_CustomerContactid@odata.bind',
    er_AssociationId: 'er_AssociationId@odata.bind',
    er_cobrokerid: 'er_CoBrokerid@odata.bind'
};
const ENTITY = {
    accounts: 'accounts',
    account: 'account',
    er_departments: 'er_departments',
    er_offices: 'er_offices',
    systemusers: 'systemusers',
    opportunities: 'opportunities',
    incidents: 'incidents',
    incident: 'incident',
    hsl_policy: 'hsl_policy',
    contacts: 'contacts',
    hsl_states: 'hsl_states',
    hsl_lineofbusinesses: 'hsl_lineofbusinesses',
    hsl_lineofbusiness: 'hsl_lineofbusiness',
    contact: 'contact',
    hsl_state: 'hsl_state'
};
const CASEFIELDS = {
    subjectid: 'subjectid',
    er_agencyid: 'er_agencyid',
    er_officeid: 'er_officeid',
    groupIndividual: 'er_groupindividualid',
    er_agentid: 'er_agentid',
    er_sendmiautomatically: 'er_sendmiautomatically',
    er_insurancecarrierid: 'er_insurancecarrierid',
    er_ismbabstgrouprenewal: 'er_ismbabstgrouprenewal',
    er_policyid: 'er_policyid'
};
const BPFIDS = {
    CaseInstallation: "D275F672-D479-43C5-8866-5466645845FF",
    DefaultCase: "ae3f6869-66dc-f011-8544-0022482d3fe4",
    OnlineEnrollmentBuildServiceProcess: "E4928A80-A1DC-F011-8544-0022482D3FE4",
    EligibilityServiceProcess: "EC0DE195-A4DC-F011-8544-6045BDEF42FA",
    MBABSTGroupRenewal: "02f4bbe7-e91b-f111-8341-7c1e520b100a", // MBA - BST Group Renewal
};
const SUBJECTOPTIONIDS = {
    caseInstallationId: '4F1D118B-F36D-F011-BEC2-6045BDED4DBA',
    OnlineEnrollmentBuildServiceId: '31A26A04-66DC-F011-8544-000D3A332B4B',
    EligibilityServiceId: '631C6F0A-66DC-F011-8544-000D3A332B4B',
    PolicyRrenewal: "750636e5-ae76-f011-b4cc-6045bded4dba",
    BORNewCustomer: 'AF79CCEE-7A3A-F111-88B4-00224802F389'
};
const MESSAGE = {
    updatePolicyDialogTitle: 'Update Policies',
    updatePolicyErrorTitle: 'Unable to Update Policies',
    updatePolicyMessage: 'The Update Policies process will only update the related Policies that have not been processed in Comet. The fields in the Information section of the Case Installation will overwrite what is currently on the Policies. Click on OK to proceed.',
    incidentRetrieveErrorMessage: 'Failed to retrieve the incident record',
    ok: 'Ok',
    updateInProgress: 'Update policies in-progress',
    createInProgress: 'Create policies in-progress',
    errorDetails: 'Error details:',
    failedCount: 'Policy record(s) update failed.',
    updatedCount: 'Policy record(s) update successfully',
    lineOfCoverageMsg: "Please select at least one Line of Coverage before creating a policy.",
    createPolicyDialogTitle: 'Create Policies',
    deletePolicyDialogTitle: 'Delete Policies',
    configureLineOfBusiness: 'Please configure the line of business for selected line(s) of coverage.',
    missingAgentOrEmail: 'Missing Agent, or the Agent set does not have an email set. Set an Agent that has an email set to be able to run the Send MI Automatically automation.',
};
const FETCH_POLICIES_XML_TEMPLATE = `
    <fetch version="1.0" output-format="xml-platform" mapping="logical" distinct="false">
        <entity name="hsl_policy">
            <attribute name="hsl_policyid" />
            <attribute name="er_installationcaseid" />
            <attribute name="er_lineofcoveragecode" />
            <attribute name="hsl_lineofbusinessid" />
            <attribute name="er_case_cov_id" />
            <attribute name="er_ncsrequestid" />
            <filter type="and">
                <condition attribute="er_installationcaseid" operator="eq" value="{incidentId}" />
            </filter>
        </entity>
    </fetch>`;
const FETCH_LOBS_XML_TEMPLATE = `
    <fetch version="1.0" output-format="xml-platform" mapping="logical" distinct="false">
        <entity name="hsl_lineofbusiness">
          <attribute name="hsl_lineofbusinessid" />
          <attribute name="createdon" />
          <attribute name="er_linesofcoveragecode" />
          <attribute name="statecode" />
            <filter type="or">
              <condition attribute="er_linesofcoveragecode" operator="contain-values">
              {values}
              </condition>
            </filter>
          <order attribute="createdon" />
        </entity>
      </fetch>`;
const OPERATIONS = {
    skip: 'skip',
    delete: 'delete',
    insert: 'insert'
};
async function onLoad(executionContext) {
    var _a, _b, _c, _d, _e, _f, _g;
    const formContext = executionContext.getFormContext();
    (_a = formContext.getAttribute(CASEFIELDS.subjectid)) === null || _a === void 0 ? void 0 : _a.addOnChange(onSubjectChange);
    (_b = formContext.getAttribute(CASEFIELDS.er_policyid)) === null || _b === void 0 ? void 0 : _b.addOnChange(onPolicyChange);
    (_c = formContext.getAttribute(CASEFIELDS.er_agencyid)) === null || _c === void 0 ? void 0 : _c.addOnChange(onAgencyChange);
    (_d = formContext.getAttribute(CASEFIELDS.er_officeid)) === null || _d === void 0 ? void 0 : _d.addOnChange(onOfficeChange);
    (_e = formContext.getAttribute(CASEFIELDS.er_sendmiautomatically)) === null || _e === void 0 ? void 0 : _e.addOnChange(onSendMIChange);
    (_f = formContext.getAttribute(INCIDENTFIELDS.branchCode)) === null || _f === void 0 ? void 0 : _f.addOnChange(onDivisionChange);
    (_g = formContext.getAttribute(INCIDENTFIELDS.state)) === null || _g === void 0 ? void 0 : _g.addOnChange(onStateChange);
    filterGroupIndividualLookup(executionContext);
    filterAgentLookup(executionContext);
    setBPFBySubject(executionContext);
    filterInsCarrier(executionContext);
}
function onDivisionChange(executionContext) {
    filterInsCarrier(executionContext);
    setBPFBySubject(executionContext, true);
}
function onPolicyChange(executionContext) {
    var _a, _b;
    const formContext = executionContext.getFormContext();
    const division = (_a = formContext.getAttribute(INCIDENTFIELDS.branchCode)) === null || _a === void 0 ? void 0 : _a.getValue();
    const subjectValue = formContext.getAttribute(CASEFIELDS.subjectid).getValue();
    const selectedSubjectId = subjectValue !== null ? subjectValue[0].id.replace(/[{}]/g, "") : null;
    const ismbabstgrouprenewal = (_b = formContext.getAttribute(CASEFIELDS.er_ismbabstgrouprenewal)) === null || _b === void 0 ? void 0 : _b.getValue();
    if (selectedSubjectId && ismbabstgrouprenewal && division == Branchcode.MBA && (0,_common__WEBPACK_IMPORTED_MODULE_0__.areGuidsEqual)(selectedSubjectId, SUBJECTOPTIONIDS.PolicyRrenewal)) {
        setBPFBySubject(executionContext, true);
    }
}
function onStateChange(executionContext) {
    filterInsCarrier(executionContext);
}
async function filterInsCarrier(executionContext) {
    var _a, _b;
    const formContext = executionContext.getFormContext();
    const divisionVal = (_a = formContext.getAttribute(INCIDENTFIELDS.branchCode)) === null || _a === void 0 ? void 0 : _a.getValue();
    const stateVal = (_b = formContext.getAttribute(INCIDENTFIELDS.state)) === null || _b === void 0 ? void 0 : _b.getValue();
    let filter = `<filter>
                    <condition attribute="statecode" operator="eq" value="0" />
                    <condition attribute="er_accounttypechoice" operator="eq" value="7" />
                     <condition attribute="er_divisioncode" operator="contain-values">
                            <value>${divisionVal}</value></condition>`;
    if (stateVal) {
        const id = stateVal[0].id.replace(/[{}}]/g, '');
        const result = await Xrm.WebApi.retrieveRecord(ENTITY.hsl_state, id, "?$select=er_statecode");
        const stateCode = result.er_statecode;
        filter += ` <condition attribute="er_contractsbystate" operator="contain-values">
                            <value>${stateCode}</value></condition>`;
    }
    filter += `</filter>`;
    const insuranceCtrl = formContext.getControl(CASEFIELDS.er_insurancecarrierid);
    if (insuranceCtrl._customPreSearchHandler) {
        insuranceCtrl.removePreSearch(insuranceCtrl._customPreSearchHandler);
    }
    const newHandler = function () {
        insuranceCtrl.addCustomFilter(filter, "account");
    };
    insuranceCtrl._customPreSearchHandler = newHandler;
    insuranceCtrl.addPreSearch(newHandler);
}
class CasePoliciesConfig {
    async loadGridConfig(e) {
        var _a;
        const formContext = e.getFormContext();
        const incidentId = formContext.data.entity.getId().replace(/[{}]/g, "");
        const groupIndividual = (_a = formContext.getAttribute(CASEFIELDS.groupIndividual)) === null || _a === void 0 ? void 0 : _a.getValue();
        let groupIndividualType;
        if (groupIndividual) {
            const id = groupIndividual[0].id.replace(/[{}]/g, '');
            const result = await Xrm.WebApi.retrieveRecord(ENTITY.account, id, `?$select=er_accounttypechoice&$filter=(accountid eq ${id})`);
            if (result) {
                groupIndividualType = result.er_accounttypechoice;
            }
        }
        return {
            view: (groupIndividualType == GROUP_INDIVIDUAL_TYPE.Individual || groupIndividualType == GROUP_INDIVIDUAL_TYPE.Medicare) ? VIEWS.indMedCaseInstallationPolicies : VIEWS.groupCaseInstallationPolicies,
            allowCreate: false,
            allowUpdate: true,
            allowDelete: false,
            pageSize: 250,
            batchEdit: true,
            clientSideOperations: true,
            crossPageSelection: true,
            createLocation: GRIDOPTION.toolbar,
            selectionMode: 2,
            relationship: GRIDOPTION.case_policy,
            createMode: GRIDOPTION.quickcreate,
            toolbarCommands: [
                {
                    text: GRIDOPTION.createPoliciesTxt,
                    name: GRIDOPTION.createPolicies,
                    textWidth: 10,
                    click: async (gridCtx) => {
                        formContext.data.save().then(async () => {
                            const currentCase = await this.retrieveCaseRecord(incidentId);
                            const linesofCoverage = formContext.getAttribute(INCIDENTFIELDS.linesofcoveragecode);
                            const coverageCodes = linesofCoverage.getValue();
                            if (coverageCodes) {
                                (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(true, MESSAGE.createInProgress);
                                const linesofCoverageCodeValues = Array.isArray(coverageCodes) && coverageCodes.every(val => typeof val === 'number') ? coverageCodes : [];
                                await this.processPolicies(currentCase, linesofCoverageCodeValues, gridCtx);
                                gridCtx.grid.refresh();
                                (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
                            }
                            else
                                (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGE.createPolicyDialogTitle, MESSAGE.lineOfCoverageMsg, MESSAGE.ok);
                        }).catch(error => { (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGE.createPolicyDialogTitle, error.message, MESSAGE.ok); });
                    }
                },
                {
                    text: GRIDOPTION.updatePolicyTxt,
                    name: GRIDOPTION.updatePolicy,
                    textWidth: 10,
                    click: async (ctx) => {
                        (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlertPromise)(MESSAGE.updatePolicyDialogTitle, MESSAGE.updatePolicyMessage, MESSAGE.ok)
                            .then(async ({ confirmed, reason }) => {
                            if (confirmed) {
                                formContext.data.save().then(async () => {
                                    (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(true, MESSAGE.updateInProgress);
                                    let currentCase = await this.retrieveCaseRecord(incidentId);
                                    await this.updatePolicies(currentCase);
                                    (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
                                    ctx.grid.refresh();
                                }).catch(error => {
                                    (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGE.updatePolicyErrorTitle, `Unable to save case: ${error.message}`, MESSAGE.ok);
                                });
                            }
                        })
                            .catch(error => {
                            (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
                            (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGE.updatePolicyErrorTitle, (error === null || error === void 0 ? void 0 : error.message) ? error.message : error, MESSAGE.ok);
                        });
                    }
                }
            ]
        };
    }
    async retrieveCaseRecord(incidentId) {
        const selectFields = Object.values(INCIDENTFIELDS).join(',');
        try {
            const result = await Xrm.WebApi.retrieveRecord(ENTITY.incident, incidentId, `?$select=${selectFields}`);
            return {
                incidentId: result[INCIDENTFIELDS.incidentId],
                accountExecutiveId: result[INCIDENTFIELDS.accountExecutiveId] || null,
                agencyId: result[INCIDENTFIELDS.agencyId] || null,
                agentId: result[INCIDENTFIELDS.agentId] || null,
                branchCode: result[INCIDENTFIELDS.branchCode] || null,
                departmentId: result[INCIDENTFIELDS.departmentId] || null,
                requestedEffectiveDate: result[INCIDENTFIELDS.requestedEffectiveDate] ? new Date(result[INCIDENTFIELDS.requestedEffectiveDate]) : null,
                eligibleLives: result[INCIDENTFIELDS.eligibleLives] || null,
                groupIndividualId: result[INCIDENTFIELDS.groupIndividualId] || null,
                insuranceCarrierId: result[INCIDENTFIELDS.insuranceCarrierId] || null,
                officeId: result[INCIDENTFIELDS.officeId] || null,
                originatingOpportunityId: result[INCIDENTFIELDS.originatingOpportunityId] || null,
                renewalDate: result[INCIDENTFIELDS.renewalDate] ? new Date(result[INCIDENTFIELDS.renewalDate]) : null,
                groupsizecode: result[INCIDENTFIELDS.groupsizecode] || null,
                stateid: result[INCIDENTFIELDS.stateId] || null,
                teamcode: result[INCIDENTFIELDS.teamCode] || null,
                renewaldate2: result[INCIDENTFIELDS.renewaldate2] || null,
                policylength: result[INCIDENTFIELDS.policylength] || null,
                fundingtypecode: result[INCIDENTFIELDS.fundingtypecode],
                customerContact: result[INCIDENTFIELDS.customerContact],
                association: result[INCIDENTFIELDS.association],
                er_cobrokerid: result[INCIDENTFIELDS.cobrokerid]
            };
        }
        catch (error) {
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
            throw new Error(MESSAGE.incidentRetrieveErrorMessage + error.message);
        }
    }
    async updatePolicies(currentCase) {
        let errorMessages = [];
        await Xrm.WebApi.retrieveMultipleRecords(ENTITY.hsl_policy, `?$select=${POLICYFIELDS.hsl_policyid}&$filter=${POLICYFIELDS.er_installationcaseid} eq ${currentCase.incidentId} and ${POLICYFIELDS.er_case_cov_id} eq null`).then(async (results) => {
            for (let i in results.entities) {
                let result = results.entities[i];
                let hsl_policyid = result[POLICYFIELDS.hsl_policyid];
                const record = {
                    er_branch: currentCase.branchCode,
                    er_eligibleemployees: currentCase.eligibleLives,
                    hsl_effectivedate: (0,_common__WEBPACK_IMPORTED_MODULE_0__.convertToEdmDate)(currentCase.requestedEffectiveDate),
                    er_renewaldate: (0,_common__WEBPACK_IMPORTED_MODULE_0__.convertToEdmDate)(currentCase.renewalDate),
                    er_groupsizecode: currentCase.groupsizecode,
                    er_teamcode: currentCase.teamcode,
                    er_policylength: currentCase.policylength
                };
                record[ODATABINDKEYS.hsl_groupid] = currentCase.groupIndividualId ? `/${ENTITY.accounts}(${currentCase.groupIndividualId})` : null;
                record[ODATABINDKEYS.er_AgencyId] = currentCase.agencyId ? `/${ENTITY.accounts}(${currentCase.agencyId})` : null;
                record[ODATABINDKEYS.er_BrokerId] = currentCase.agentId ? `/${ENTITY.contacts}(${currentCase.agentId})` : null;
                record[ODATABINDKEYS.er_DepartmentId] = currentCase.departmentId ? `/${ENTITY.er_departments}(${currentCase.departmentId})` : null;
                record[ODATABINDKEYS.er_OfficeId] = currentCase.officeId ? `/${ENTITY.er_offices}(${currentCase.officeId})` : null;
                record[ODATABINDKEYS.er_AccountExecutiveid] = currentCase.accountExecutiveId ? `/${ENTITY.systemusers}(${currentCase.accountExecutiveId})` : null;
                record[ODATABINDKEYS.er_stateId] = currentCase.stateid ? `/${ENTITY.hsl_states}(${currentCase.stateid})` : null;
                record[ODATABINDKEYS.er_InsuranceCarrierId] = currentCase.insuranceCarrierId ? `/${ENTITY.accounts}(${currentCase.insuranceCarrierId})` : null;
                record[ODATABINDKEYS.hsl_opportunityid] = currentCase.originatingOpportunityId ? `/${ENTITY.opportunities}(${currentCase.originatingOpportunityId})` : null;
                record[ODATABINDKEYS.er_InstallationCaseId] = currentCase.incidentId ? `/${ENTITY.incidents}(${currentCase.incidentId})` : null;
                record[ODATABINDKEYS.er_CustomerContactid] = currentCase.customerContact ? `/${ENTITY.contacts}(${currentCase.customerContact})` : null;
                record[ODATABINDKEYS.er_AssociationId] = currentCase.association ? `/${ENTITY.accounts}(${currentCase.association})` : null;
                record[ODATABINDKEYS.er_cobrokerid] = currentCase.er_cobrokerid ? `/${ENTITY.accounts}(${currentCase.er_cobrokerid})` : null;
                await Xrm.WebApi.updateRecord(ENTITY.hsl_policy, hsl_policyid, record).then((result) => {
                    console.log(result.id);
                }, (error) => {
                    let message = (error === null || error === void 0 ? void 0 : error.message) ? error.message : error;
                    if (!errorMessages.includes(message)) {
                        errorMessages.push(message);
                    }
                });
            }
            if ((errorMessages === null || errorMessages === void 0 ? void 0 : errorMessages.length) > 0) {
                const errorCount = errorMessages.length;
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
                errorMessages.push(MESSAGE.errorDetails);
                errorMessages.push(`${errorCount} ${MESSAGE.failedCount}`);
                errorMessages.push(`${results.entities.length - errorCount} ${MESSAGE.updatedCount}`);
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGE.updatePolicyDialogTitle, errorMessages.reverse().join('\n'), MESSAGE.ok);
            }
        }, (error) => {
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGE.updatePolicyDialogTitle, (error === null || error === void 0 ? void 0 : error.message) ? error.message : error, MESSAGE.ok);
        });
    }
    async processPolicies(currentCase, selectedCoverageCodes, gridCtx) {
        try {
            const fetchXml = FETCH_POLICIES_XML_TEMPLATE.replace("{incidentId}", currentCase.incidentId);
            const policiesResult = await Xrm.WebApi.retrieveMultipleRecords(ENTITY.hsl_policy, `?fetchXml=${encodeURIComponent(fetchXml)}`);
            const lineOfBusiness = await this.getLineOfBusinesses(selectedCoverageCodes);
            if ((lineOfBusiness === null || lineOfBusiness === void 0 ? void 0 : lineOfBusiness.length) > 0) {
                const lineOfBusinessWithOperation = this.setOperationForLineOfBusiness(lineOfBusiness, selectedCoverageCodes, policiesResult.entities);
                if (lineOfBusinessWithOperation) {
                    if (lineOfBusinessWithOperation.some(record => record.operationStatus === OPERATIONS.delete)) {
                        const recordsToDelete = lineOfBusinessWithOperation.filter(record => record.operationStatus === OPERATIONS.delete);
                        await this.deletePolicies(recordsToDelete, gridCtx);
                    }
                    if (lineOfBusinessWithOperation.some(record => record.operationStatus === OPERATIONS.insert)) {
                        const recordsToinsert = lineOfBusinessWithOperation.filter(record => record.operationStatus === OPERATIONS.insert);
                        await this.createPolicies(currentCase, recordsToinsert, gridCtx);
                    }
                }
            }
            else
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGE.createPolicyDialogTitle, MESSAGE.configureLineOfBusiness, MESSAGE.ok);
        }
        catch (error) {
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGE.createPolicyDialogTitle, (error === null || error === void 0 ? void 0 : error.message) ? error.message : error, MESSAGE.ok);
        }
    }
    async getLineOfBusinesses(selectedCoverageCodes) {
        let lineofbusinesses = [];
        try {
            const coverageCodes = selectedCoverageCodes.map(code => `<value>${code}</value>`).join('');
            let fetchXml = FETCH_LOBS_XML_TEMPLATE.replace("{values}", coverageCodes);
            const results = await Xrm.WebApi.retrieveMultipleRecords(ENTITY.hsl_lineofbusiness, `?fetchXml=${encodeURIComponent(fetchXml)}`);
            lineofbusinesses = results.entities.map((result) => {
                return {
                    hsl_lineofbusinessid: result[LOBFIELDS.hsl_lineofbusinessid] || null,
                    createdon: result[LOBFIELDS.createdon] ? new Date(result[LOBFIELDS.createdon]) : null,
                    er_linesofcoveragecode: result[LOBFIELDS.er_linesofcoveragecode] || null,
                    statecode: result[LOBFIELDS.statecode] || null,
                };
            });
        }
        catch (error) {
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGE.createPolicyDialogTitle, (error === null || error === void 0 ? void 0 : error.message) ? error.message : error, MESSAGE.ok);
        }
        return lineofbusinesses;
    }
    findOldestActiveLOBRecordByCoverageCode(lineOfBusiness, selectedCoverageCode) {
        let oldestActiveRecord = null;
        lineOfBusiness.forEach(record => {
            const matchesCoverageCode = record.er_linesofcoveragecode.includes(selectedCoverageCode.toString());
            if (matchesCoverageCode) {
                if (!oldestActiveRecord ||
                    (record.createdon && (!oldestActiveRecord.createdon || record.createdon < oldestActiveRecord.createdon))) {
                    oldestActiveRecord = record;
                }
            }
        });
        return oldestActiveRecord;
    }
    setOperationForLineOfBusiness(lineOfBusiness, selectedCoverageCodes, policies) {
        const operationRecord = [];
        const existingPolicies = new Set();
        const hasPolicies = (policies === null || policies === void 0 ? void 0 : policies.length) > 0;
        if (hasPolicies) {
            policies.forEach(policy => {
                existingPolicies.add({
                    er_linesofcoveragecode: policy.er_lineofcoveragecode,
                    er_installationcaseid: policy._er_installationcaseid_value,
                    er_case_cov_id: policy.er_case_cov_id,
                    er_ncsrequestid: policy.er_ncsrequestid
                });
            });
        }
        selectedCoverageCodes.forEach(async (selectedCoverageCode) => {
            const oldestLOB = this.findOldestActiveLOBRecordByCoverageCode(lineOfBusiness, selectedCoverageCode);
            if (this.existsInPolicies(existingPolicies, selectedCoverageCode)) {
                // If both tables(selected coverages and existing policies) have the same coverage code and  mark as 'skip'
                operationRecord.push({
                    er_linesofcoveragecode: null,
                    hsl_lineofbusinessid: null,
                    selectedCoverageCode: selectedCoverageCode,
                    hsl_policyid: '',
                    operationStatus: OPERATIONS.skip
                });
            }
            else if (oldestLOB) {
                // If `lineOfBusiness` has the coverage code and `results.entities` doesn't, mark as 'insert'
                operationRecord.push({
                    er_linesofcoveragecode: oldestLOB.er_linesofcoveragecode,
                    hsl_lineofbusinessid: oldestLOB.hsl_lineofbusinessid,
                    selectedCoverageCode: selectedCoverageCode,
                    hsl_policyid: '',
                    operationStatus: OPERATIONS.insert
                });
            }
        });
        // Mark records as 'delete' where `results.entities` has the  coverage code and `lineOfBusiness` doesn't or
        // if  er_case_cov_id and er_ncsrequestid dont have value
        if (hasPolicies) {
            policies.forEach(policy => {
                let markPolicyAsDelete = false;
                if (!selectedCoverageCodes.includes(policy.er_lineofcoveragecode) && (!policy.er_case_cov_id && !policy.er_ncsrequestid))
                    markPolicyAsDelete = true;
                if (markPolicyAsDelete) {
                    operationRecord.push({
                        er_linesofcoveragecode: null,
                        hsl_lineofbusinessid: null,
                        selectedCoverageCode: 0,
                        hsl_policyid: policy.hsl_policyid,
                        operationStatus: OPERATIONS.delete
                    });
                }
            });
        }
        return operationRecord;
    }
    existsInPolicies(policies, selectedCoverageCode) {
        for (const policy of policies) {
            if (policy.er_linesofcoveragecode === selectedCoverageCode) {
                return true;
            }
        }
        return false;
    }
    async deletePolicies(deletePolicies, gridCtx) {
        let errorMessages = [];
        try {
            const policyIdArray = deletePolicies.map(x => x.hsl_policyid);
            const commaSeparatedPolicyId = policyIdArray.join(', ');
            var request = {
                getMetadata: function () {
                    return {
                        boundParameter: null,
                        parameterTypes: {
                            "PolicyIds": {
                                typeName: "Edm.String",
                                structuralProperty: 1
                            }
                        },
                        operationType: 0,
                        operationName: 'er_DeletePolicies'
                    };
                },
                PolicyIds: commaSeparatedPolicyId
            };
            await Xrm.WebApi.online.execute(request).then(function success(response) {
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
                if (response.ok) {
                    response.json().then(function (data) {
                        gridCtx.grid.refresh();
                        if (data.Status) {
                            const status = JSON.parse(data.Status);
                            if (status.result === Status.Failed)
                                (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGE.deletePolicyDialogTitle, status.message.split(',').join("\n"), MESSAGE.ok);
                        }
                    });
                }
                else {
                    console.log(response);
                    (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
                }
            }, function (error) {
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGE.deletePolicyDialogTitle, error.messag, MESSAGE.ok);
            });
        }
        catch (error) {
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGE.deletePolicyDialogTitle, errorMessages.reverse().join('\n'), MESSAGE.ok);
        }
    }
    async createPolicies(currentCase, recordsToinsert, gridCtx) {
        let errorMessages = [];
        recordsToinsert.forEach(async (policy) => {
            const newPolicy = {
                er_branch: currentCase.branchCode,
                er_eligibleemployees: currentCase.eligibleLives,
                hsl_effectivedate: (0,_common__WEBPACK_IMPORTED_MODULE_0__.convertToEdmDate)(currentCase.requestedEffectiveDate),
                er_renewaldate: (0,_common__WEBPACK_IMPORTED_MODULE_0__.convertToEdmDate)(currentCase.renewaldate2),
                er_groupsizecode: currentCase.groupsizecode,
                er_teamcode: currentCase.teamcode,
                er_policylength: currentCase.policylength,
                er_lineofcoveragecode: policy.selectedCoverageCode,
                er_fundingtypecode: currentCase.fundingtypecode
            };
            newPolicy[ODATABINDKEYS.hsl_groupid] = currentCase.groupIndividualId ? `/${ENTITY.accounts}(${currentCase.groupIndividualId})` : null;
            newPolicy[ODATABINDKEYS.er_AgencyId] = currentCase.agencyId ? `/${ENTITY.accounts}(${currentCase.agencyId})` : null;
            newPolicy[ODATABINDKEYS.er_BrokerId] = currentCase.agentId ? `/${ENTITY.contacts}(${currentCase.agentId})` : null;
            newPolicy[ODATABINDKEYS.er_DepartmentId] = currentCase.departmentId ? `/${ENTITY.er_departments}(${currentCase.departmentId})` : null;
            newPolicy[ODATABINDKEYS.er_OfficeId] = currentCase.officeId ? `/${ENTITY.er_offices}(${currentCase.officeId})` : null;
            newPolicy[ODATABINDKEYS.er_AccountExecutiveid] = currentCase.accountExecutiveId ? `/${ENTITY.systemusers}(${currentCase.accountExecutiveId})` : null;
            newPolicy[ODATABINDKEYS.er_stateId] = currentCase.stateid ? `/${ENTITY.hsl_states}(${currentCase.stateid})` : null;
            newPolicy[ODATABINDKEYS.er_InsuranceCarrierId] = currentCase.insuranceCarrierId ? `/${ENTITY.accounts}(${currentCase.insuranceCarrierId})` : null;
            newPolicy[ODATABINDKEYS.hsl_opportunityid] = currentCase.originatingOpportunityId ? `/${ENTITY.opportunities}(${currentCase.originatingOpportunityId})` : null;
            newPolicy[ODATABINDKEYS.er_InstallationCaseId] = currentCase.incidentId ? `/${ENTITY.incidents}(${currentCase.incidentId})` : null;
            newPolicy[ODATABINDKEYS.hsl_lineofbusinessid] = policy.hsl_lineofbusinessid ? `/${ENTITY.hsl_lineofbusinesses}(${policy.hsl_lineofbusinessid})` : null;
            newPolicy[ODATABINDKEYS.er_CustomerContactid] = currentCase.customerContact ? `/${ENTITY.contacts}(${currentCase.customerContact})` : null;
            newPolicy[ODATABINDKEYS.er_AssociationId] = currentCase.association ? `/${ENTITY.accounts}(${currentCase.association})` : null;
            newPolicy[ODATABINDKEYS.er_cobrokerid] = currentCase.er_cobrokerid ? `/${ENTITY.accounts}(${currentCase.er_cobrokerid})` : null;
            await Xrm.WebApi.createRecord(ENTITY.hsl_policy, newPolicy).then((result) => {
                console.log(result.id);
                gridCtx.grid.refresh();
            }, (error) => {
                let message = (error === null || error === void 0 ? void 0 : error.message) ? error.message : error;
                if (!errorMessages.includes(message)) {
                    errorMessages.push(message);
                }
            });
        });
        if ((errorMessages === null || errorMessages === void 0 ? void 0 : errorMessages.length) > 0) {
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGE.createPolicyDialogTitle, errorMessages.reverse().join('\n'), MESSAGE.ok);
        }
    }
}
class MajorMissingItems {
    loadGridConfig(e) {
        const formContext = e.getFormContext();
        return {
            entityName: MISSINGCASEFIELDS.er_casemissingitem,
            allowCreate: true,
            allowUpdate: true,
            batchEdit: true,
            relationship: GRIDOPTION.case_missing_items,
            //createMode: GRIDOPTION.quickcreate,
            pageSize: 5,
            columnSettings: {
                er_missingitem: { width: '700px' },
                er_name: { allowEdit: false }
            },
            createButtonAction: async function (e) {
                await OpenQuickCreateForm(formContext, caseType.Major);
                e.grid.refresh();
            },
            viewSelector: {
                defaultViewId: VIEWS.activeMajorMissingItems,
                systemViewIds: [VIEWS.activeMajorMissingItems, VIEWS.completedMajorMissingItems]
            }
        };
    }
}
class MinorMissingItems {
    async loadGridConfig(e) {
        const formContext = e.getFormContext();
        return {
            entityName: MISSINGCASEFIELDS.er_casemissingitem,
            allowCreate: true,
            allowUpdate: true,
            batchEdit: true,
            relationship: GRIDOPTION.case_missing_items,
            //createMode: GRIDOPTION.quickcreate,
            pageSize: 20,
            columnSettings: {
                er_missingitem: { width: '700px' },
                er_name: { allowEdit: false }
            },
            createButtonAction: async function (e) {
                const entityName = formContext.data.entity.getEntityName();
                await OpenQuickCreateForm(formContext, caseType.Minor);
                e.grid.refresh();
            },
            viewSelector: {
                defaultViewId: VIEWS.activeMinorMissingItems,
                systemViewIds: [VIEWS.activeMinorMissingItems, VIEWS.compleedMinorMissingItems]
            }
        };
    }
}
function onAgencyChange(executionContext) {
    try {
        Xrm.Utility.showProgressIndicator(_common__WEBPACK_IMPORTED_MODULE_0__.COMMON_LABELS.loadingMessage);
        filterGroupIndividualLookup(executionContext);
        filterAgentLookup(executionContext);
    }
    catch (error) {
        console.log(error);
    }
    finally {
        Xrm.Utility.closeProgressIndicator();
    }
}
async function filterAgentLookup(executionContext) {
    const formContext = executionContext.getFormContext();
    const agency = formContext.getAttribute(CASEFIELDS.er_agencyid).getValue();
    const AgentIdLookupControl = formContext.getControl(CASEFIELDS.er_agentid);
    let filterFetchXml;
    let topParent;
    if (agency) {
        const id = agency[0].id.replace(/[{}]/g, '');
        topParent = await (0,_common__WEBPACK_IMPORTED_MODULE_0__.getRelatedParentAndLocations)(id);
    }
    filterFetchXml = _common__WEBPACK_IMPORTED_MODULE_0__.CONFIG.AgencyHierarchyContacts.replace(/{topParent}/g, topParent !== null && topParent !== void 0 ? topParent : _common__WEBPACK_IMPORTED_MODULE_0__.COMMON_LABELS.dummyGuid);
    filterFetchXml = filterFetchXml.replace(/{unknownAgentId}/g, _common__WEBPACK_IMPORTED_MODULE_0__.COMMON_LABELS.UnknownAgentId);
    AgentIdLookupControl === null || AgentIdLookupControl === void 0 ? void 0 : AgentIdLookupControl.addCustomView(_common__WEBPACK_IMPORTED_MODULE_0__.COMMON_LABELS.agentViewId, ENTITY.contact, _common__WEBPACK_IMPORTED_MODULE_0__.COMMON_LABELS.agentViewName, filterFetchXml, _common__WEBPACK_IMPORTED_MODULE_0__.CONFIG.AgentLayoutXml, true);
}
function onOfficeChange(executionContext) {
    filterGroupIndividualLookup(executionContext);
}
function filterGroupIndividualLookup(executionContext) {
    const formContext = executionContext.getFormContext();
    const office = formContext.getAttribute(CASEFIELDS.er_officeid).getValue();
    const agency = formContext.getAttribute(CASEFIELDS.er_agencyid).getValue();
    let filterXml = `<filter>
      <condition attribute="er_accounttypechoice" operator="in">
        <value>4</value>
        <value>5</value>
        <value>6</value>
      </condition>`;
    let officeId, agencyId;
    if (office) {
        officeId = office[0].id.replace(/[{}]/g, "");
        filterXml += `<filter type="or">
        <condition attribute="er_officeid" operator="eq" value="${officeId}" />
        <condition attribute="er_accounttypechoice" operator="ne" value="4" />
      </filter>`;
    }
    if (agency) {
        agencyId = agency[0].id.replace(/[{}]/g, "");
        filterXml += ` <filter type="and">
        <condition attribute="er_currentbroker" operator="eq" value="${agencyId}" />
      </filter>`;
    }
    filterXml += `</filter>`;
    const groupIndividualCtrl = formContext.getControl(CASEFIELDS.groupIndividual);
    if (groupIndividualCtrl._customPreSearchHandler) {
        groupIndividualCtrl.removePreSearch(groupIndividualCtrl._customPreSearchHandler);
    }
    const newHandler = function () {
        groupIndividualCtrl.addCustomFilter(filterXml, "account");
    };
    groupIndividualCtrl._customPreSearchHandler = newHandler;
    groupIndividualCtrl.addPreSearch(newHandler);
}
async function OpenQuickCreateForm(formContext, type) {
    var _a;
    let closed = false;
    const entityName = formContext.data.entity.getEntityName();
    const entityId = formContext.data.entity.getId().replace(/[{}]/g, ""); // remove curly braces
    const entityPrimaryName = ((_a = formContext.getAttribute(INCIDENTFIELDS.title)) === null || _a === void 0 ? void 0 : _a.getValue()) || "";
    const formParameters = {};
    const entityFormOptions = {};
    entityFormOptions['entityName'] = MISSINGCASEFIELDS.er_casemissingitem,
        entityFormOptions['useQuickCreateForm'] = true;
    formParameters[MISSINGCASEFIELDS.er_type] = type;
    formParameters[MISSINGCASEFIELDS.er_caseid] = entityId;
    formParameters[MISSINGCASEFIELDS.er_caseidname] = entityPrimaryName;
    formParameters[MISSINGCASEFIELDS.er_caseidtype] = entityName;
    await Xrm.Navigation.openForm(entityFormOptions, formParameters).then(function success() {
        return true;
    });
}
async function onSubjectChange(executionContext) {
    setBPFBySubject(executionContext, true);
}
async function setBPFBySubject(executionContext, isSubjectChange = false) {
    var _a;
    const formContext = executionContext.getFormContext();
    if (formContext.ui.getFormType() === 2 /* XrmEnum.FormType.Update */) {
        const subjectValue = formContext.getAttribute(CASEFIELDS.subjectid).getValue();
        const defaultCaseBPFId = BPFIDS.DefaultCase;
        const activeProcess = formContext.data.process.getActiveProcess();
        const activeProcessId = activeProcess === null || activeProcess === void 0 ? void 0 : activeProcess.getId();
        const selectedSubjectId = subjectValue !== null ? subjectValue[0].id.replace(/[{}]/g, "") : null;
        const ismbabstgrouprenewal = (_a = formContext.getAttribute(CASEFIELDS.er_ismbabstgrouprenewal)) === null || _a === void 0 ? void 0 : _a.getValue();
        const division = formContext.getAttribute(INCIDENTFIELDS.branchCode).getValue();
        let bpfId = defaultCaseBPFId;
        if (selectedSubjectId) {
            switch (true) {
                case (0,_common__WEBPACK_IMPORTED_MODULE_0__.areGuidsEqual)(selectedSubjectId, SUBJECTOPTIONIDS.BORNewCustomer):
                case (0,_common__WEBPACK_IMPORTED_MODULE_0__.areGuidsEqual)(selectedSubjectId, SUBJECTOPTIONIDS.caseInstallationId):
                    bpfId = BPFIDS.CaseInstallation;
                    break;
                case (ismbabstgrouprenewal && division === Branchcode.MBA &&
                    (0,_common__WEBPACK_IMPORTED_MODULE_0__.areGuidsEqual)(selectedSubjectId, SUBJECTOPTIONIDS.PolicyRrenewal)):
                    bpfId = BPFIDS.MBABSTGroupRenewal;
                    break;
                case (0,_common__WEBPACK_IMPORTED_MODULE_0__.areGuidsEqual)(selectedSubjectId, SUBJECTOPTIONIDS.EligibilityServiceId):
                    bpfId = BPFIDS.EligibilityServiceProcess;
                    break;
                case (0,_common__WEBPACK_IMPORTED_MODULE_0__.areGuidsEqual)(selectedSubjectId, SUBJECTOPTIONIDS.OnlineEnrollmentBuildServiceId):
                    bpfId = BPFIDS.OnlineEnrollmentBuildServiceProcess;
                    break;
            }
            if (activeProcessId == null || !(0,_common__WEBPACK_IMPORTED_MODULE_0__.areGuidsEqual)(activeProcessId, bpfId)) {
                //  If the firm is Dirty, the setActiveProcess will trigger to prompt the user to save
                //  if we try to call .save() here, there is a good chance we'll get "This form can’t be saved due to a custom setting."
                //  The save error can even happen when we delay with .setTimeout()
                setTimeout(async () => {
                    await setActiveProcess(formContext, bpfId, isSubjectChange);
                }, 500);
                return;
            }
        }
    }
}
async function setActiveProcess(formContext, processId, isSubjectChange = false) {
    try {
        await new Promise(async (resolve, reject) => {
            await formContext.data.process.setActiveProcess(processId, async () => {
                if (isSubjectChange) {
                    //To set Active Process we need to et active process instance too
                    const activeProcessInstanceId = await getActiveProcessInstance(formContext, processId);
                    if (activeProcessInstanceId) {
                        await formContext.data.process.setActiveProcessInstance(activeProcessInstanceId, async () => {
                            console.log(activeProcessInstanceId);
                        });
                        resolve(true);
                    }
                }
            }, (error) => {
                reject(new Error(error.message));
            });
        });
    }
    catch (error) {
        console.log(error.message);
    }
}
async function getActiveProcessInstance(formContext, processId) {
    return await new Promise(async (resolve, reject) => {
        await formContext.data.process.getProcessInstances((processInstances) => {
            if (processInstances != null) {
                for (let key in processInstances) {
                    if (processInstances.hasOwnProperty(key)) {
                        let instance = processInstances[key];
                        if ((0,_common__WEBPACK_IMPORTED_MODULE_0__.areGuidsEqual)(instance.ProcessDefinitionID, processId)) {
                            resolve(instance.ProcessInstanceID);
                            return;
                        }
                    }
                }
            }
            resolve(null); // Resolve with null if no matching instance is found
        }, (error) => {
            reject(error);
        });
    });
}
async function onSendMIChange(executionContext) {
    var _a, _b;
    const formContext = executionContext.getFormContext();
    const agentLookupValue = (_a = formContext.getAttribute(CASEFIELDS.er_agentid)) === null || _a === void 0 ? void 0 : _a.getValue();
    const sendMIValue = (_b = formContext.getAttribute(CASEFIELDS.er_sendmiautomatically)) === null || _b === void 0 ? void 0 : _b.getValue();
    let showAlert = !agentLookupValue && sendMIValue;
    if (agentLookupValue && sendMIValue && !showAlert) {
        const agent = await Xrm.WebApi.retrieveRecord(ENTITY.contact, agentLookupValue[0].id, `?$select=emailaddress1`);
        showAlert = !agent.emailaddress1;
    }
    if (showAlert) {
        const alertStrings = { confirmButtonLabel: 'Ok', text: MESSAGE.missingAgentOrEmail, title: '' };
        const alertOptions = { height: 200, width: 625 };
        Xrm.Navigation.openAlertDialog(alertStrings, alertOptions).then(function success(result) {
            console.log("Alert dialog closed");
            formContext.getAttribute(CASEFIELDS.er_sendmiautomatically).setValue(false);
        }, function (error) {
            console.log(error.message);
        });
    }
}
const casePoliciesConfig = new CasePoliciesConfig();
const majorMissingItems = new MajorMissingItems();
const minorMissingItems = new MinorMissingItems();


})();

(er = typeof er === "undefined" ? {} : er).form_case = __webpack_exports__;
/******/ })()
;
//# sourceMappingURL=maps/form_case.js.map
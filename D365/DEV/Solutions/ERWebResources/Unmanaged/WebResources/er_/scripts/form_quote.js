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
/*!********************************!*\
  !*** ./src/code/form_quote.ts ***!
  \********************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   onLoad: () => (/* binding */ onLoad),
/* harmony export */   opportunityQuotesConfig: () => (/* binding */ opportunityQuotesConfig)
/* harmony export */ });
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./common */ "./src/code/common.ts");

var xrm = Xrm;
const MESSAGES = {
    retrieveOpportunity: 'Retrieve Opportunity',
    retrieveOpportunityError: `Error retrieving opportunity record: `,
    exception: 'Exception',
    ok: 'OK',
    requote: 'Requote',
    clone: 'Clone',
    reQuoteError: `Error while requote: `,
    cloneQuoteError: `Error while clone: `,
    inProgress: 'Requote in progress...',
    toolbar: 'Toolbar',
    quickcreate: 'quickcreate',
    opportunity_quotes: 'opportunity_quotes',
    EntityType: 'entityType',
    AcceptQuoteErrorMsg: "Quotes may not be marked as Accepted if the Coverage Sold is not filled in. Please update the quote(s) that are missing the Coverage Sold and try again.",
    AcceptQuoteException: 'An error occurred while accepting quotes: ',
    NoStatusReason: "No status codes found.",
    RetrieveRequoteNumbersError: "Error retrieving requote numbers:",
    updateQuotes: 'Update',
    dataValidation: ' Data Validation',
    noFieldPopulated: 'The Bulk Update Quotes automation only runs if there is at least one Quote field to be updated.  Update at least one of the Quote fields and try again, or set the Bulk Update Quotes toggle back to No.',
    noQuoteTitle: 'Select Quote(s)',
    noQuoteMessage: 'Please select atleaset one quote to run the bulk update quotes automation.',
    bulkUpdateTitle: 'Quote Bulk Update',
    bulkUpdateMessage: 'To Bulk Update Quotes, you must set the Bulk Update Quotes toggle on the form to Yes and set at least one Quote field to be updated first.',
    requiredFieldMessage: 'Required fields must be filled in.',
    required: 'required',
    none: 'none'
};
const QUOTEFIELDS = {
    Name: "name",
    CarrierIdValue: "_er_carrierid_value",
    Description: "description",
    EffectiveDate: "er_effectivedate",
    FundingQuotedCode: "er_fundingquotedcode",
    LinesOfCoverageCode: "er_linesofcoveragecode",
    QuoteTypeCode: "er_quotetypecode",
    QuotedLives: "er_quotedlives",
    RevisionNumber: "revisionnumber",
    StateCode: "statecode",
    StatusCode: "statuscode",
    DueDateFromCarrier: 'er_duedatefromcarrier',
    ResponseFromCarrierOn: 'er_responsefromcarrieron',
    Opportunity: 'opportunityid',
    Carrier: 'er_carrierid',
    QuoteSource: 'er_quotesourcecode',
    QuoteFundingRequested: 'er_fundingquotedcode',
    IncomingRFP: 'er_receivedon',
    SentToCarrier: 'er_senttocarrieron',
    DueDateToCarrier: 'er_duedatefromcarrier',
    VendorRequest: 'er_vendorrequest',
    OurSourceVendor: 'er_outsourcevendorcode',
    DueDateFromVendor: 'er_duedatefromvendor',
    DueDateToAE: 'er_duedatetoaccountexecutive',
    DueDateToAgent: 'er_duedatetoagent',
    ReceivedOn: 'er_receivedon'
};
const CSSCLASSES = {
    dueRecord: 'dueRecord',
    lateRecord: 'lateRecord',
    showBulkUpdate: 'showBulkUpdate',
    hideBulkUpdate: 'hideBulkUpdate'
};
const CLONEFIELDS = {
    Er_carrierid: "er_carrierid",
    Er_receivedon: 'er_receivedon',
    Customerid: "customerid",
    Opportunityid: "opportunityid",
    Er_agencyaccountid: "er_agencyaccountid",
    Er_primaryagentid: "er_primaryagentid",
    Er_divisioncode: "er_divisioncode",
    Er_stateid: "er_stateid",
    Id: "id"
};
// Define constants for @odata.bind keys
const ODATABINDKEYS = {
    CustomerAccount: "customerid_account@odata.bind",
    CustomerContact: "customerid_contact@odata.bind",
    OwnerTeam: "ownerid@odata.bind",
    OwnerUser: "ownerid@odata.bind",
    Opportunity: "opportunityid@odata.bind",
    AgencyAccount: "er_agencyaccountid@odata.bind",
    PrimaryAgent: "er_primaryagentid@odata.bind",
    State: "er_stateid@odata.bind",
    Carrier: "er_carrierid@odata.bind",
    ParentQuote: "er_parentquote@odata.bind"
};
const OPPORTUNITYFIELDS = {
    Name: "name",
    DateReceived: "er_datereceived",
    AgencyValue: "_er_agency_value",
    ParentContactValue: "_parentcontactid_value",
    OwnerValue: "_ownerid_value",
    CustomerValue: "_customerid_value",
    EffectiveDate: "hsl_plannedeffectivedate",
    StateValue: "_er_stateid_value",
    QuotedLives: "er_numeeeligible",
    BranchCode: "er_branchcode",
    Er_clientacceptedcode: "er_clientacceptedcode",
    Er_isbulkupdatequotes: 'er_isbulkupdatequotes',
    er_quotesourcecode: 'er_quotesourcecode',
    er_quotefundingrequestedcode: 'er_quotefundingrequestedcode',
    er_quotetypecode: 'er_quotetypecode',
    er_quotedatereceived: 'er_quotedatereceived',
    er_quotestatusreasoncode: 'er_quotestatusreasoncode',
    er_quotedatesenttocarrier: 'er_quotedatesenttocarrier',
    er_quoteduedatefromcarrier: 'er_quoteduedatefromcarrier',
    er_quotevendorrequestcode: 'er_quotevendorrequestcode',
    er_quoteoutsourcevendorcode: 'er_quoteoutsourcevendorcode',
    er_quoteduedatefromvendor: 'er_quoteduedatefromvendor',
    er_quoteduedatetoaccountexecutive: 'er_quoteduedatetoaccountexecutive',
    er_quoteduedatetoagency: 'er_quoteduedatetoagency'
};
const ENTITY = {
    quote: 'quote',
    quotes: 'quotes',
    account: 'account',
    accounts: 'accounts',
    contacts: 'contacts',
    teams: 'teams',
    team: 'team',
    systemusers: 'systemusers',
    opportunities: 'opportunities',
    hsl_states: 'hsl_states',
    opportunity: 'opportunity'
};
const SUFFIXES = {
    DynamicsCRM: "@Microsoft.Dynamics.CRM.lookuplogicalname",
    ODataCommunity: "@OData.Community.Display.V1.FormattedValue"
};
const VIEWS = {
    quote: '61a4c932-d775-e211-b420-00155d806600',
    quoteLookup: '3693a5c7-a455-f011-877a-7ced8d21b8eb'
};
const FILTERS = {
    accountType: `<filter type="and">
                  <condition attribute="statecode" operator="eq" value="0"/>
                  <condition attribute="er_accounttypechoice" operator="in"><value>7</value><value>8</value>
                  </condition>
                </filter>`,
    getStatusQuery: '?$select=quoteid,statuscode&$filter=_opportunityid_value eq',
};
const PICKLISTS = {
    StatusCode: {
        Requote: 122210007,
        New: 1
    },
    StateCode: {
        Draft: 0
    },
    QuoteStatusCode: {
        Accepted: 122210001
    }
};
const OPPORTNITY_FIELD = {
    Division: "er_branchcode",
    OpportunityType: "hsl_opportunitytypecode",
    AnnualRevenue: 'hsl_annualincome'
};
var DIVISION;
(function (DIVISION) {
    DIVISION[DIVISION["EmersonRogers"] = 51] = "EmersonRogers";
    DIVISION[DIVISION["Mba"] = 52] = "Mba";
})(DIVISION || (DIVISION = {}));
const BPFIDS = {
    EROpportunitySalesProcessId: "cfc36f6a-7427-f011-8c4e-000d3a310c66"
};
const FORMID = {
    QuoteQuickCreateFormId: '04110678-9b68-f011-bec2-6045bded4dba'
};
var OPPORTUNITYTYPE;
(function (OPPORTUNITYTYPE) {
    OPPORTUNITYTYPE[OPPORTUNITYTYPE["EmployerGroup"] = 122210001] = "EmployerGroup";
    OPPORTUNITYTYPE[OPPORTUNITYTYPE["Individual"] = 122210003] = "Individual";
    OPPORTUNITYTYPE[OPPORTUNITYTYPE["Medicare"] = 122210004] = "Medicare";
    OPPORTUNITYTYPE[OPPORTUNITYTYPE["NewBusiness"] = 864630000] = "NewBusiness";
    OPPORTUNITYTYPE[OPPORTUNITYTYPE["Renewal"] = 864630001] = "Renewal";
})(OPPORTUNITYTYPE || (OPPORTUNITYTYPE = {}));
class OpportunityQuotesConfig {
    async loadGridConfig(e) {
        const formContext = e.getFormContext();
        const opportunityId = formContext.data.entity.getId().replace(/[{}]/g, "");
        const logicalName = formContext.data.entity.getEntityName();
        return {
            view: VIEWS.quote,
            allowCreate: true,
            allowUpdate: true,
            allowDelete: false,
            pageSize: 250,
            batchEdit: true,
            clientSideOperations: true,
            crossPageSelection: true,
            createLocation: MESSAGES.toolbar,
            selectionMode: 2,
            relationship: MESSAGES.opportunity_quotes,
            columnSettings: {
                er_linesofcoveragecode: {
                    allowEdit: false
                },
                er_requestedoutputfromvendor: {
                    allowEdit: false
                },
                er_linesofcoveragesoldcode: {
                    allowEdit: false
                },
                statuscode: {
                    allowEdit: false
                },
                er_requotenumber: {
                    allowEdit: false
                },
                er_carrierid: {
                    lookupOptions: {
                        defaultTarget: ENTITY.account,
                        defaultViewId: VIEWS.quoteLookup,
                        availableViewIds: [VIEWS.quoteLookup],
                        showNewButton: false,
                        disableViewPicker: false,
                        disableQuickFind: false,
                        additionalFilterXml: FILTERS.accountType
                    }
                },
            },
            configureClasses: {
                field: [QUOTEFIELDS.DueDateFromCarrier, QUOTEFIELDS.ResponseFromCarrierOn],
                callback: (ctx) => {
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    const CarrierDueDate = ctx.entity.get(QUOTEFIELDS.DueDateFromCarrier);
                    const CarrierResponseDate = ctx.entity.get(QUOTEFIELDS.ResponseFromCarrierOn);
                    ctx.entity.setClass(CSSCLASSES.dueRecord, false);
                    ctx.entity.setClass(CSSCLASSES.lateRecord, false);
                    if (CarrierDueDate && !CarrierResponseDate && CarrierDueDate < today) {
                        ctx.entity.setClass(CSSCLASSES.dueRecord, true);
                    }
                    else if (CarrierDueDate && CarrierResponseDate && CarrierDueDate < CarrierResponseDate) {
                        ctx.entity.setClass(CSSCLASSES.lateRecord, true);
                    }
                }
            },
            customCss: '.lateRecord { background-color: #FFA500 !important; } .dueRecord { background-color: #fb0c0cff !important; } .showBulkUpdate {display:block} .hideBulkUpdate {display:none !important }',
            createButtonAction: async (gridCtx) => {
                const entityFormOptions = {};
                entityFormOptions['useQuickCreateForm'] = true;
                entityFormOptions['entityName'] = ENTITY.quote;
                entityFormOptions['formId'] = FORMID.QuoteQuickCreateFormId;
                entityFormOptions['createFromEntity'] = { entityType: ENTITY.opportunity, id: opportunityId, name: "" };
                await Xrm.Navigation.openForm(entityFormOptions, {}).then(async (success) => {
                    gridCtx.grid.refresh();
                    await formContext.data.refresh(true).then((result) => {
                        console.log('Refresh After Quote Create of Quote - done');
                    }, (e) => {
                        console.log(`Refresh After Quote Create of Quote - failed ${e}`);
                    });
                    const quoteAcceptedExists = await this.anyQuoteAccepted(e);
                    if (quoteAcceptedExists === true) {
                        (0,_common__WEBPACK_IMPORTED_MODULE_0__.setAnnualRevenueRequired)(formContext, quoteAcceptedExists);
                    }
                    console.log(success);
                }, function (error) {
                    console.log(error);
                });
            },
            toolbarCommands: [
                {
                    text: MESSAGES.clone,
                    name: MESSAGES.clone,
                    textWidth: 8,
                    click: async (ctx) => {
                        let selectedIds = ctx.grid.getSelectionIds();
                        for (let i = 0; i < selectedIds.length; i++) {
                            const quoteId = selectedIds[i];
                            if (quoteId) {
                                await this.cloneRecords(quoteId, ENTITY.quote);
                            }
                        }
                        ctx.grid.refresh();
                        await formContext.data.refresh(true);
                    }
                },
                {
                    text: MESSAGES.requote,
                    name: MESSAGES.requote,
                    textWidth: 8,
                    click: async (ctx) => {
                        const opportunityDetails = await this.getOpportunityDetails(logicalName, opportunityId);
                        const reasons = await this.getQuoteStatusReasons(ENTITY.quote, QUOTEFIELDS.StatusCode);
                        let selectedIds = ctx.grid.getSelectionIds();
                        if (selectedIds.length === 0)
                            return;
                        const requoteNumber = await this.getMaxRequoteNumber(opportunityId);
                        const requoteExtended = await this.showRequotePrompt(reasons, requoteNumber, opportunityDetails.er_quotedatereceived);
                        if (!requoteExtended.requoteNumber || !requoteExtended.reason || !requoteExtended.incomingRfpDate)
                            return;
                        for (let i = 0; i < selectedIds.length; i++) {
                            const quoteId = selectedIds[i];
                            if (quoteId) {
                                await this.requoteRecords(quoteId, opportunityDetails, requoteExtended);
                            }
                        }
                        ctx.grid.refresh();
                        await formContext.data.refresh(true);
                    }
                },
                {
                    text: MESSAGES.updateQuotes,
                    name: MESSAGES.updateQuotes,
                    click: async (ctx) => {
                        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
                        const isBulkUpdateOn = formContext.getAttribute(OPPORTUNITYFIELDS.Er_isbulkupdatequotes).getValue();
                        if (!isBulkUpdateOn) {
                            (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.bulkUpdateTitle, MESSAGES.bulkUpdateMessage, MESSAGES.ok);
                            return;
                        }
                        else if (!(((_a = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotesourcecode)) === null || _a === void 0 ? void 0 : _a.getValue()) ||
                            ((_b = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotefundingrequestedcode)) === null || _b === void 0 ? void 0 : _b.getValue()) ||
                            ((_c = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotetypecode)) === null || _c === void 0 ? void 0 : _c.getValue()) ||
                            ((_d = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotedatereceived)) === null || _d === void 0 ? void 0 : _d.getValue()) ||
                            ((_e = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotestatusreasoncode)) === null || _e === void 0 ? void 0 : _e.getValue()) ||
                            ((_f = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotedatesenttocarrier)) === null || _f === void 0 ? void 0 : _f.getValue()) ||
                            ((_g = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatefromcarrier)) === null || _g === void 0 ? void 0 : _g.getValue()) ||
                            ((_h = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotevendorrequestcode)) === null || _h === void 0 ? void 0 : _h.getValue()) ||
                            ((_j = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteoutsourcevendorcode)) === null || _j === void 0 ? void 0 : _j.getValue()) ||
                            ((_k = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatefromvendor)) === null || _k === void 0 ? void 0 : _k.getValue()) ||
                            ((_l = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatetoaccountexecutive)) === null || _l === void 0 ? void 0 : _l.getValue()) ||
                            ((_m = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatetoagency)) === null || _m === void 0 ? void 0 : _m.getValue()))) {
                            (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.dataValidation, MESSAGES.noFieldPopulated, MESSAGES.ok);
                            return;
                        }
                        let selectedIds = ctx.grid.getSelectionIds();
                        if (selectedIds.length === 0) {
                            (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.noQuoteTitle, MESSAGES.noQuoteMessage, MESSAGES.ok);
                            return;
                        }
                        this.progressIndicator(true);
                        try {
                            for (let i = 0; i < selectedIds.length; i++) {
                                const quoteId = selectedIds[i];
                                await this.updateQuote(formContext, quoteId);
                            }
                            ctx.grid.refresh();
                            await this.clearValuesAndSaveOpportunity(formContext);
                            this.progressIndicator(false);
                            await formContext.data.refresh(true);
                            //clear values
                        }
                        catch (error) {
                            this.progressIndicator(false);
                            const errorMessage = this.getInnerException(error);
                            (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.exception, (MESSAGES.reQuoteError + errorMessage), MESSAGES.ok);
                        }
                    },
                },
            ]
        };
    }
    async updateQuote(formContext, id) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o;
        const record = {};
        if ((_a = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotesourcecode)) === null || _a === void 0 ? void 0 : _a.getValue())
            record[QUOTEFIELDS.QuoteSource] = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotesourcecode).getValue();
        if ((_b = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotefundingrequestedcode)) === null || _b === void 0 ? void 0 : _b.getValue())
            record[QUOTEFIELDS.FundingQuotedCode] = (_c = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotefundingrequestedcode)) === null || _c === void 0 ? void 0 : _c.getValue();
        if ((_d = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotetypecode)) === null || _d === void 0 ? void 0 : _d.getValue())
            record[QUOTEFIELDS.QuoteTypeCode] = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotetypecode).getValue();
        if ((_e = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotedatereceived)) === null || _e === void 0 ? void 0 : _e.getValue())
            record[QUOTEFIELDS.IncomingRFP] = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotedatereceived).getValue();
        if ((_f = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotestatusreasoncode)) === null || _f === void 0 ? void 0 : _f.getValue())
            record[QUOTEFIELDS.StatusCode] = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotestatusreasoncode).getValue();
        if ((_g = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotedatesenttocarrier)) === null || _g === void 0 ? void 0 : _g.getValue())
            record[QUOTEFIELDS.SentToCarrier] = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotedatesenttocarrier).getValue();
        if ((_h = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatefromcarrier)) === null || _h === void 0 ? void 0 : _h.getValue())
            record[QUOTEFIELDS.DueDateFromCarrier] = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatefromcarrier).getValue();
        if ((_j = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotevendorrequestcode)) === null || _j === void 0 ? void 0 : _j.getValue())
            record[QUOTEFIELDS.VendorRequest] = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotevendorrequestcode).getValue();
        if ((_k = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteoutsourcevendorcode)) === null || _k === void 0 ? void 0 : _k.getValue())
            record[QUOTEFIELDS.OurSourceVendor] = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteoutsourcevendorcode).getValue();
        if ((_l = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatefromvendor)) === null || _l === void 0 ? void 0 : _l.getValue())
            record[QUOTEFIELDS.DueDateFromVendor] = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatefromvendor).getValue();
        if ((_m = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatetoaccountexecutive)) === null || _m === void 0 ? void 0 : _m.getValue())
            record[QUOTEFIELDS.DueDateToAE] = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatetoaccountexecutive).getValue();
        if ((_o = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatetoagency)) === null || _o === void 0 ? void 0 : _o.getValue())
            record[QUOTEFIELDS.DueDateToAgent] = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatetoagency).getValue();
        await xrm.WebApi.updateRecord(ENTITY.quote, id, record);
    }
    async clearValuesAndSaveOpportunity(formContext) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r;
        (_a = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotesourcecode)) === null || _a === void 0 ? void 0 : _a.setValue(null);
        (_b = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotefundingrequestedcode)) === null || _b === void 0 ? void 0 : _b.setValue(null);
        (_c = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotetypecode)) === null || _c === void 0 ? void 0 : _c.setValue(null);
        (_d = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotedatereceived)) === null || _d === void 0 ? void 0 : _d.setValue(null);
        (_e = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotestatusreasoncode)) === null || _e === void 0 ? void 0 : _e.setValue(null);
        (_f = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotedatesenttocarrier)) === null || _f === void 0 ? void 0 : _f.setValue(null);
        (_g = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatefromcarrier)) === null || _g === void 0 ? void 0 : _g.setValue(null);
        (_h = formContext.getAttribute(OPPORTUNITYFIELDS.er_quotevendorrequestcode)) === null || _h === void 0 ? void 0 : _h.setValue(null);
        (_j = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteoutsourcevendorcode)) === null || _j === void 0 ? void 0 : _j.setValue(null);
        (_k = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatefromvendor)) === null || _k === void 0 ? void 0 : _k.setValue(null);
        (_l = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatetoaccountexecutive)) === null || _l === void 0 ? void 0 : _l.setValue(null);
        (_m = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatetoagency)) === null || _m === void 0 ? void 0 : _m.setValue(null);
        formContext.getAttribute(OPPORTUNITYFIELDS.Er_isbulkupdatequotes).setValue(false);
        (_o = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteoutsourcevendorcode)) === null || _o === void 0 ? void 0 : _o.setRequiredLevel('none');
        (_p = formContext.getAttribute(OPPORTUNITYFIELDS.er_quoteduedatefromvendor)) === null || _p === void 0 ? void 0 : _p.setRequiredLevel('none');
        (_q = formContext.getControl(OPPORTUNITYFIELDS.er_quoteoutsourcevendorcode)) === null || _q === void 0 ? void 0 : _q.setDisabled(true);
        (_r = formContext.getControl(OPPORTUNITYFIELDS.er_quoteduedatefromvendor)) === null || _r === void 0 ? void 0 : _r.setDisabled(true);
        await formContext.data.save();
    }
    async anyQuoteAccepted(executionContext) {
        const formContext = executionContext.getFormContext();
        const recordId = formContext.data.entity.getId();
        if (!recordId)
            return false;
        const opportunityId = recordId.replace(/[{}]/g, "");
        const queryOptions = `${FILTERS.getStatusQuery} '${opportunityId}'`;
        const results = await Xrm.WebApi.retrieveMultipleRecords(ENTITY.quote, queryOptions);
        const hasAccepted = results.entities.some(result => result.statuscode === PICKLISTS.QuoteStatusCode.Accepted);
        return hasAccepted;
    }
    async getOpportunityDetails(logicalName, opportunityId) {
        try {
            const opportunitySelectQuery = Object.values(OPPORTUNITYFIELDS).join(",");
            const result = await Xrm.WebApi.retrieveRecord(logicalName, opportunityId, `?$select=${opportunitySelectQuery}`);
            const opportunityDetails = {
                opportunityId: opportunityId,
                logicalName: { value: logicalName },
                opportunityName: { value: result[OPPORTUNITYFIELDS.Name] },
                owner: {
                    entityType: result[OPPORTUNITYFIELDS.OwnerValue + SUFFIXES.DynamicsCRM],
                    id: result[OPPORTUNITYFIELDS.OwnerValue],
                    name: result[OPPORTUNITYFIELDS.OwnerValue + SUFFIXES.ODataCommunity]
                },
                customer: {
                    entityType: result[OPPORTUNITYFIELDS.CustomerValue + SUFFIXES.DynamicsCRM],
                    id: result[OPPORTUNITYFIELDS.CustomerValue],
                    name: result[OPPORTUNITYFIELDS.CustomerValue + SUFFIXES.ODataCommunity]
                },
                er_agencyaccount: {
                    entityType: result[OPPORTUNITYFIELDS.AgencyValue + SUFFIXES.DynamicsCRM],
                    id: result[OPPORTUNITYFIELDS.AgencyValue],
                    name: result[OPPORTUNITYFIELDS.AgencyValue + SUFFIXES.ODataCommunity]
                },
                er_primaryagent: {
                    entityType: result[OPPORTUNITYFIELDS.ParentContactValue + SUFFIXES.DynamicsCRM],
                    id: result[OPPORTUNITYFIELDS.ParentContactValue],
                    name: result[OPPORTUNITYFIELDS.ParentContactValue + SUFFIXES.ODataCommunity]
                },
                er_state: {
                    entityType: result[OPPORTUNITYFIELDS.StateValue + SUFFIXES.DynamicsCRM],
                    id: result[OPPORTUNITYFIELDS.StateValue],
                    name: result[OPPORTUNITYFIELDS.StateValue + SUFFIXES.ODataCommunity]
                },
                er_effectivedate: {
                    value: result[OPPORTUNITYFIELDS.EffectiveDate] ? new Date(result[OPPORTUNITYFIELDS.EffectiveDate]) : null
                },
                er_quotedlives: { value: result[OPPORTUNITYFIELDS.QuotedLives] },
                er_branchcode: { value: result[OPPORTUNITYFIELDS.BranchCode] },
                er_datereceived: {
                    value: result[OPPORTUNITYFIELDS.DateReceived] ? new Date(result[OPPORTUNITYFIELDS.DateReceived]) : null
                },
                er_quotedatereceived: result[OPPORTUNITYFIELDS.er_quotedatereceived]
            };
            return opportunityDetails;
        }
        catch (error) {
            const errorMessage = (error === null || error === void 0 ? void 0 : error.title) + this.getInnerException(error);
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.retrieveOpportunity, (MESSAGES.retrieveOpportunityError + errorMessage), MESSAGES.ok);
        }
    }
    async requoteRecords(quoteId, opportunityDetails, requoteExtended) {
        try {
            this.progressIndicator(true);
            const quoteSelectQuery = Object.values(QUOTEFIELDS).join(",");
            await Xrm.WebApi.retrieveRecord(ENTITY.quote, quoteId, `?$select=${quoteSelectQuery}`).then(async (result) => {
                const erCarrierId = result[QUOTEFIELDS.CarrierIdValue];
                const record = {
                    [QUOTEFIELDS.Name]: this.updateRequoteName(result[QUOTEFIELDS.Name], requoteExtended.requoteNumber),
                    [QUOTEFIELDS.LinesOfCoverageCode]: result[QUOTEFIELDS.LinesOfCoverageCode],
                    [QUOTEFIELDS.FundingQuotedCode]: result[QUOTEFIELDS.FundingQuotedCode],
                    [QUOTEFIELDS.QuoteTypeCode]: result[QUOTEFIELDS.QuoteTypeCode],
                    [QUOTEFIELDS.StateCode]: PICKLISTS.StateCode.Draft,
                    [QUOTEFIELDS.StatusCode]: PICKLISTS.StatusCode.New,
                    [QUOTEFIELDS.Description]: result[QUOTEFIELDS.Description],
                    [QUOTEFIELDS.ReceivedOn]: (0,_common__WEBPACK_IMPORTED_MODULE_0__.addHoursToDate)(requoteExtended.incomingRfpDate, 12),
                    er_effectivedate: this.convertToEdmDate(opportunityDetails.er_effectivedate.value),
                    er_quotedlives: opportunityDetails.er_quotedlives.value,
                    er_divisioncode: opportunityDetails.er_branchcode.value,
                    er_isrequote: false,
                    er_requotenumber: requoteExtended.requoteNumber
                };
                if (opportunityDetails.customer.entityType === ENTITY.account) {
                    record[ODATABINDKEYS.CustomerAccount] = opportunityDetails.customer.id ? `/${ENTITY.accounts}(${opportunityDetails.customer.id})` : null;
                }
                else {
                    record[ODATABINDKEYS.CustomerContact] = opportunityDetails.customer.id ? `/${ENTITY.contacts}(${opportunityDetails.customer.id})` : null;
                }
                // if (opportunityDetails.owner.entityType === ENTITY.team) {
                //   record[ODATABINDKEYS.OwnerTeam] = opportunityDetails.owner.id ? `/${ENTITY.teams}(${opportunityDetails.owner.id})` : null;
                // } else {
                //   record[ODATABINDKEYS.OwnerUser] = opportunityDetails.owner.id ? `/${ENTITY.systemusers}(${opportunityDetails.owner.id})` : null;
                // }
                record[ODATABINDKEYS.Opportunity] = opportunityDetails.opportunityId ? `/${ENTITY.opportunities}(${opportunityDetails.opportunityId})` : null;
                record[ODATABINDKEYS.AgencyAccount] = opportunityDetails.er_agencyaccount.id ? `/${ENTITY.accounts}(${opportunityDetails.er_agencyaccount.id})` : null;
                record[ODATABINDKEYS.PrimaryAgent] = opportunityDetails.er_primaryagent.id ? `/${ENTITY.contacts}(${opportunityDetails.er_primaryagent.id})` : null;
                record[ODATABINDKEYS.State] = opportunityDetails.er_state.id ? `/${ENTITY.hsl_states}(${opportunityDetails.er_state.id})` : null;
                record[ODATABINDKEYS.Carrier] = erCarrierId ? `/${ENTITY.accounts}(${erCarrierId})` : null;
                record[ODATABINDKEYS.ParentQuote] = `/${ENTITY.quotes}(${quoteId})`;
                await Xrm.WebApi.createRecord(ENTITY.quote, record).then(async (result) => {
                    await this.updateExistingQuoteStatus(quoteId, requoteExtended.reason);
                    this.progressIndicator(false);
                }, async (error) => {
                    this.progressIndicator(false);
                    const errorMessage = this.getInnerException(error);
                    (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.requote, (MESSAGES.reQuoteError + errorMessage), MESSAGES.ok);
                });
            }, async (error) => {
                this.progressIndicator(false);
                const errorMessage = this.getInnerException(error);
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.requote, (MESSAGES.reQuoteError + errorMessage), MESSAGES.ok);
            });
        }
        catch (error) {
            this.progressIndicator(false);
            const errorMessage = this.getInnerException(error);
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.exception, (MESSAGES.reQuoteError + errorMessage), MESSAGES.ok);
        }
    }
    async updateExistingQuoteStatus(quoteId, requoteReason) {
        const record = {
            [QUOTEFIELDS.StateCode]: PICKLISTS.StateCode.Draft,
            [QUOTEFIELDS.StatusCode]: PICKLISTS.StatusCode.Requote,
            er_requotereasoncode: requoteReason,
            er_isrequote: true,
        };
        await Xrm.WebApi.updateRecord(ENTITY.quote, quoteId, record);
    }
    async cloneRecords(quoteId, enityName) {
        try {
            const includeQuoteColumns = new Set([
                QUOTEFIELDS.Name,
                CLONEFIELDS.Er_carrierid,
                QUOTEFIELDS.FundingQuotedCode,
                QUOTEFIELDS.QuoteTypeCode,
                QUOTEFIELDS.LinesOfCoverageCode,
                QUOTEFIELDS.EffectiveDate,
                QUOTEFIELDS.QuotedLives,
                CLONEFIELDS.Er_receivedon,
                CLONEFIELDS.Customerid,
                CLONEFIELDS.Opportunityid,
                CLONEFIELDS.Er_agencyaccountid,
                CLONEFIELDS.Er_primaryagentid,
                CLONEFIELDS.Er_divisioncode,
                CLONEFIELDS.Er_stateid
            ]);
            //@ts-ignore
            await Hsl.Cloning.cloneTree({
                target: { entityType: enityName, id: quoteId },
                onCloneCreating: {
                    quote: async function (ctx) {
                        let clone = ctx.cloneRecord;
                        Object.keys(clone).forEach(function (attr) {
                            if (attr != MESSAGES.EntityType && attr != CLONEFIELDS.Id) {
                                if (!includeQuoteColumns.has(attr))
                                    delete clone[attr];
                            }
                            if (attr === QUOTEFIELDS.Name && !clone[attr].includes(MESSAGES.clone)) {
                                clone[attr] = clone[attr] + ` - ${MESSAGES.clone}`;
                            }
                        });
                    }
                },
                onSuccess: async function (ctx) {
                    if (ctx.success && ctx.primaryClone) {
                        ctx.disableDefaultDialog();
                    }
                }
            });
        }
        catch (error) {
            const errorMessage = this.getInnerException(error);
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.clone, (MESSAGES.cloneQuoteError + errorMessage), MESSAGES.ok);
        }
    }
    getInnerException(error) {
        var _a, _b;
        const innerExceptionRegex = /InnerException\s*:\s*(.*?)\s*---/;
        const match = (_a = error === null || error === void 0 ? void 0 : error.message) === null || _a === void 0 ? void 0 : _a.match(innerExceptionRegex);
        const errorTitle = error === null || error === void 0 ? void 0 : error.title;
        if (match && match[1]) {
            return errorTitle + match[1];
        }
        return errorTitle + ((_b = error === null || error === void 0 ? void 0 : error.message) === null || _b === void 0 ? void 0 : _b.trim());
    }
    convertToEdmDate(datetimeStr) {
        if (!datetimeStr) {
            return null;
        }
        const dateObj = new Date(datetimeStr);
        const year = dateObj.getUTCFullYear();
        const month = String(dateObj.getUTCMonth() + 1).padStart(2, '0');
        const day = String(dateObj.getUTCDate()).padStart(2, '0');
        return `${year}-${month}-${day}`; // Format as 'YYYY-MM-DD' to get valid Edm.Date.
    }
    progressIndicator(isShow) {
        if (isShow)
            Xrm.Utility.showProgressIndicator(MESSAGES.inProgress);
        else
            Xrm.Utility.closeProgressIndicator();
    }
    async getQuoteStatusReasons(entityName, attributeName) {
        var _a;
        const fetchXML = `<fetch>
          <entity name="stringmap">
              <attribute name="attributevalue" />
              <attribute name="value" />
              <filter>
                  <condition attribute="objecttypecode" operator="eq" value="1084" />
                  <condition attribute="attributename" operator="eq" value="er_requotereasoncode" />
              </filter>
          </entity>
      </fetch>`;
        const encodedFetchXML = encodeURIComponent(fetchXML);
        try {
            const response = await Xrm.WebApi.retrieveMultipleRecords("stringmap", `?fetchXml=${encodedFetchXML}`);
            if (response.entities && response.entities.length > 0) {
                const statusCodes = response.entities.map(entity => ({
                    code: entity.attributevalue,
                    label: entity.value
                }));
                return statusCodes;
            }
            else {
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.requote, (MESSAGES.reQuoteError + MESSAGES.NoStatusReason), MESSAGES.ok);
                return [];
            }
        }
        catch (error) {
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.requote, (MESSAGES.reQuoteError + ((_a = error.message) !== null && _a !== void 0 ? _a : error)), MESSAGES.ok);
            return [];
        }
    }
    async getMaxRequoteNumber(opportunityId) {
        var _a;
        try {
            const query = `?$select=quoteid,er_requotenumber&$filter=_opportunityid_value eq ${opportunityId}`;
            const response = await Xrm.WebApi.retrieveMultipleRecords("quote", query);
            if (response.entities.length === 0) {
                return 0;
            }
            const maxRequoteNumber = response.entities.reduce((max, quote) => {
                const requoteNumber = quote.er_requotenumber;
                return requoteNumber > max ? requoteNumber : max;
            }, Number.NEGATIVE_INFINITY);
            return maxRequoteNumber !== null && maxRequoteNumber !== void 0 ? maxRequoteNumber : 0;
        }
        catch (error) {
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.requote, (MESSAGES.RetrieveRequoteNumbersError + ((_a = error.message) !== null && _a !== void 0 ? _a : error)), MESSAGES.ok);
            return 0;
        }
    }
    async showRequotePrompt(requoteReasons, requoteNumber, quotedatereceived) {
        return new Promise((resolve) => {
            var _a;
            const overlay = document.createElement('div');
            overlay.style.position = 'fixed';
            overlay.style.top = '0';
            overlay.style.left = '0';
            overlay.style.width = '100%';
            overlay.style.height = '100%';
            overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
            overlay.style.zIndex = '999';
            const dialog = document.createElement('div');
            dialog.style.width = '300px';
            dialog.style.height = '350px';
            dialog.style.position = 'fixed';
            dialog.style.left = '50%';
            dialog.style.top = '50%';
            dialog.style.transform = 'translate(-50%, -50%)';
            dialog.style.backgroundColor = '#fff';
            dialog.style.boxShadow = '0 0 15px rgba(0,0,0,0.2)';
            dialog.style.padding = '20px';
            dialog.style.boxSizing = 'border-box';
            dialog.style.zIndex = '1000';
            const title = document.createElement('h3');
            title.textContent = 'Requote Options';
            title.style.marginTop = '0';
            const statusReasonLabel = document.createElement('label');
            statusReasonLabel.textContent = 'Requote Reason';
            statusReasonLabel.style.display = 'block';
            statusReasonLabel.style.marginTop = '5px';
            statusReasonLabel.style.marginBottom = '5px';
            const dropdown = document.createElement('select');
            dropdown.id = 'requotereason';
            dropdown.style.width = '100%';
            dropdown.style.padding = '5px';
            dropdown.style.marginBottom = '10px';
            dropdown.style.border = '1px solid #ccc';
            dropdown.style.borderRadius = '4px';
            requoteReasons.forEach(reason => {
                const option = document.createElement('option');
                option.value = reason.code;
                option.textContent = reason.label;
                dropdown.appendChild(option);
            });
            const incomingRfpDateLabel = document.createElement('label');
            incomingRfpDateLabel.textContent = 'Incoming RFP date';
            incomingRfpDateLabel.style.display = 'block';
            incomingRfpDateLabel.style.marginTop = '5px';
            incomingRfpDateLabel.style.marginBottom = '5px';
            let today = new Date(quotedatereceived);
            if (isNaN(today.getTime()) || !quotedatereceived) {
                today = new Date();
            }
            const year = today.getFullYear();
            const month = String(today.getMonth() + 1).padStart(2, '0');
            const day = String(today.getDate()).padStart(2, '0');
            const dateInput = document.createElement('input');
            dateInput.type = 'date';
            dateInput.value = `${year}-${month}-${day}`;
            dateInput.style.width = '95%';
            dateInput.style.padding = '5px';
            dateInput.style.marginBottom = '10px';
            dateInput.style.border = '1px solid #ccc';
            dateInput.style.borderRadius = '4px';
            const maxNumberLabel = document.createElement('label');
            maxNumberLabel.textContent = 'Current Requote Number : ' + (requoteNumber === null || requoteNumber === void 0 ? void 0 : requoteNumber.toString());
            maxNumberLabel.style.display = 'block';
            maxNumberLabel.style.marginTop = '5px';
            maxNumberLabel.style.fontWeight = 'bold';
            const numberLabel = document.createElement('label');
            numberLabel.textContent = 'Requote Number';
            numberLabel.style.display = 'block';
            numberLabel.style.marginTop = '10px';
            numberLabel.style.marginBottom = '5px';
            const numberInput = document.createElement('input');
            numberInput.type = 'number';
            numberInput.value = (_a = (requoteNumber + 1)) === null || _a === void 0 ? void 0 : _a.toString(); // Convert the number to a string
            numberInput.style.width = '100%';
            numberInput.style.padding = '5px';
            numberInput.style.marginBottom = '10px';
            numberInput.style.border = '1px solid #ccc';
            numberInput.style.borderRadius = '4px';
            const submitBtn = document.createElement('button');
            submitBtn.textContent = 'Submit';
            submitBtn.style.padding = '5px 15px';
            submitBtn.style.border = 'none';
            submitBtn.style.borderRadius = '4px';
            submitBtn.style.backgroundColor = '#007bff';
            submitBtn.style.color = '#fff';
            submitBtn.style.cursor = 'pointer';
            const cancelBtn = document.createElement('button');
            cancelBtn.textContent = 'Cancel';
            cancelBtn.style.padding = '5px 15px';
            cancelBtn.style.marginLeft = '10px';
            cancelBtn.style.border = 'none';
            cancelBtn.style.borderRadius = '4px';
            cancelBtn.style.backgroundColor = '#6c757d';
            cancelBtn.style.color = '#fff';
            cancelBtn.style.cursor = 'pointer';
            const errorMessage = document.createElement('div');
            errorMessage.style.color = 'red';
            errorMessage.style.marginTop = '10px';
            errorMessage.style.visibility = 'hidden'; // Initially hidden
            submitBtn.onclick = function () {
                var _a;
                const selectedReason = dropdown.value;
                const requoteNumber = parseInt(numberInput.value, 10); // Convert the string value back to a number
                const incomingRfpDate = new Date((_a = dateInput.value) !== null && _a !== void 0 ? _a : null);
                if (selectedReason && !isNaN(requoteNumber) && requoteNumber > 0 && incomingRfpDate instanceof Date && !isNaN(incomingRfpDate.getTime())) {
                    resolve({ reason: selectedReason, requoteNumber, incomingRfpDate });
                    document.body.removeChild(overlay);
                    document.body.removeChild(dialog);
                }
                else {
                    errorMessage.textContent = "Please select a Requote reason, Incoming RFP date and enter a valid Requote number.";
                    errorMessage.style.visibility = 'visible'; // Show error message
                }
            };
            cancelBtn.onclick = function () {
                resolve({ reason: null, requoteNumber: null, incomingRfpDate: null });
                document.body.removeChild(overlay);
                document.body.removeChild(dialog);
            };
            dialog.appendChild(title);
            dialog.appendChild(statusReasonLabel);
            dialog.appendChild(dropdown);
            dialog.appendChild(incomingRfpDateLabel);
            dialog.appendChild(dateInput);
            dialog.appendChild(maxNumberLabel);
            dialog.appendChild(numberLabel);
            dialog.appendChild(numberInput);
            dialog.appendChild(submitBtn);
            dialog.appendChild(cancelBtn);
            dialog.appendChild(errorMessage);
            document.body.appendChild(overlay);
            document.body.appendChild(dialog);
        });
    }
    updateRequoteName(existingName, requoteNumber) {
        const regex = /R\d+/;
        if (regex.test(existingName)) {
            return existingName.replace(regex, `R${requoteNumber}`);
        }
        const dashPattern = /(-\s+R\d+|R\d+)$/;
        if (!dashPattern.test(existingName)) {
            if (!existingName.endsWith(' ') && !existingName.endsWith('-')) {
                existingName += ' -';
            }
        }
        return `${existingName} R${requoteNumber}`;
    }
}
async function onLoad(executionContext) {
    const formContext = executionContext.getFormContext();
    let division, statecode;
    const opportunity = formContext.getAttribute(QUOTEFIELDS.Opportunity).getValue();
    if (opportunity) {
        const oppId = opportunity[0].id.replace(/[{}}]/g, '');
        await Xrm.WebApi.retrieveRecord(ENTITY.opportunity, oppId, "?$select=er_branchcode&$expand=er_stateid($select=er_statecode)").then(function success(result) {
            var _a;
            console.log(result);
            division = result.er_branchcode;
            statecode = (_a = result.er_stateid) === null || _a === void 0 ? void 0 : _a.er_statecode;
        }, function error(er) {
            console.log(er.message);
        });
    }
    filterCarrierLookup(executionContext, division, statecode, QUOTEFIELDS.Carrier);
}
function filterCarrierLookup(executionContext, division, statecode, fieldName) {
    const formContext = executionContext.getFormContext();
    const toLookupControl = formContext.getControl(fieldName);
    toLookupControl.addPreSearch(function () {
        const fetchXML = ` <filter>
                <condition attribute="er_divisioncode" operator="like" value="%${division}%" />
                <condition attribute="er_contractsbystate" operator="like" value="%${statecode}%" />
                <filter type="or">
                  <condition attribute="er_accounttypechoice" operator="eq" value="7" />
                  <condition attribute="er_accounttypechoice" operator="eq" value="8" />
                </filter>
              </filter>`;
        toLookupControl.addCustomFilter(fetchXML, ENTITY.account);
    });
}
// Exporting an instance of the class
const opportunityQuotesConfig = new OpportunityQuotesConfig();


})();

(er = typeof er === "undefined" ? {} : er).form_quote = __webpack_exports__;
/******/ })()
;
//# sourceMappingURL=maps/form_quote.js.map
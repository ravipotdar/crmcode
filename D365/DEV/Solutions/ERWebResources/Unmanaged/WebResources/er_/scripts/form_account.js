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
/*!**********************************!*\
  !*** ./src/code/form_account.ts ***!
  \**********************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   gridAccountRelationshipConfig: () => (/* binding */ gridAccountRelationshipConfig),
/* harmony export */   gridAllPoliciesAllAgenciesConfig: () => (/* binding */ gridAllPoliciesAllAgenciesConfig),
/* harmony export */   gridCometAgentsConfig: () => (/* binding */ gridCometAgentsConfig),
/* harmony export */   gridCommissionsConfig: () => (/* binding */ gridCommissionsConfig),
/* harmony export */   gridPoliciesWithoutCurrentAgencyConfig: () => (/* binding */ gridPoliciesWithoutCurrentAgencyConfig),
/* harmony export */   onLoad: () => (/* binding */ onLoad),
/* harmony export */   validateFax: () => (/* binding */ validateFax),
/* harmony export */   validateTelephone1: () => (/* binding */ validateTelephone1),
/* harmony export */   validateTelephone2: () => (/* binding */ validateTelephone2),
/* harmony export */   validateTelephone3: () => (/* binding */ validateTelephone3)
/* harmony export */ });
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./common */ "./src/code/common.ts");

const FIELD = {
    er_mcode: 'er_mcode',
    er_accounttypechoice: 'er_accounttypechoice',
    accountid: 'accountid',
    er_acct_num: 'er_acct_num',
    telephone1: 'telephone1',
    telephone2: 'telephone2',
    telephone3: 'telephone3',
    fax: 'fax',
    er_account_er_agentid: 'er_account_er_agentid',
    er_agentid: 'er_agentid',
    er_divisioncode: 'er_divisioncode',
    er_currentbroker: 'er_currentbroker',
};
const GRIDOPTION = {
    createButtonLocationToolbar: 'Toolbar',
    quickcreate: 'quickcreate',
    accountRelationshipPrimary: 'er_account_er_accountrelationship_PrimaryAccountId'
};
const VIEW = {
    agencyCometAgentView: '{558a61ed-ef34-f011-8c4e-000d3a310c66}',
    allPoliciesFromAllAgencies: '{33bfb3cc-91ff-f011-8406-7c1e527ee24f}',
    accountRelationshipsView: '{927f5e88-0401-f111-8406-7ced8d1e51eb}'
};
const ENTITY = {
    account: 'account',
    er_agent: 'er_agent',
    er_accountrelationship: 'er_accountrelationship',
    er_account_er_agent: 'er_account_er_agent',
    contact: 'contact'
};
const FORMID = {
    QuickCreateAccountRelationship: '5fcbebcd-dae0-4c54-a025-78b803307f6c'
};
var ACCOUNT_TYPE;
(function (ACCOUNT_TYPE) {
    ACCOUNT_TYPE[ACCOUNT_TYPE["Agency"] = 1] = "Agency";
    ACCOUNT_TYPE[ACCOUNT_TYPE["AgencyLocation"] = 2] = "AgencyLocation";
    ACCOUNT_TYPE[ACCOUNT_TYPE["EmployerGroup"] = 4] = "EmployerGroup";
    ACCOUNT_TYPE[ACCOUNT_TYPE["Individual"] = 5] = "Individual";
    ACCOUNT_TYPE[ACCOUNT_TYPE["Medicare"] = 6] = "Medicare";
})(ACCOUNT_TYPE || (ACCOUNT_TYPE = {}));
const PLACEHOLDERS = {
    ACCOUNT_ID: '{accountid}',
};
const CONFIG = {
    CometAgentMainFormId: '55a119f8-9048-4341-98f7-fb0241b23554',
    AccountSearchTab: 'tab_AccountSearch',
    MESSAGE: {
        PhoneValidationMessage: "Invalid phone number. Please use the format (xxx) xxx-xxxx or (xxx) xxx-xxxx ext. xxxxx.",
        FaxValidationMessage: "Invalid fax number. Please use the format (xxx) xxx-xxxx or (xxx) xxx-xxxx ext. xxxxx."
    }
};
const FETCH_XML_FILTER_BY_MCODE_TEMPLATE = `<filter type='or'> 
               <condition attribute='er_mcode' operator='eq' value='{mocodevalue}'/>
			   <condition attribute='er_accountid' operator='eq' value='{agencyId}'/>
           </filter>`;
const FETCH_XML_FILTER_BY_ACCT_NUM_TEMPLATE = `<filter> 
			<condition attribute='er_branch' operator='eq' value='51'/>
			<condition attribute='er_acct_num' operator='eq' value='{er_acct_num}'/>
		</filter>`;
const FETCHXML = {
    GET_TOP_AGENCY_MCODE: `<fetch>
			<entity name="account">
				<attribute name="er_mcode" />
				<attribute name="accountid" />
				<attribute name="parentaccountid" />
				<filter type="and">
				<filter type="or">
					<condition attribute="accountid" operator="eq" value="{accountId}" />
					<condition entityname="parent" attribute="accountid" operator="eq" value="{accountId}" />
					<condition entityname="grandparent" attribute="accountid" operator="eq" value="{accountId}" />
					<condition entityname="greatgrandparent" attribute="accountid" operator="eq" value="{accountId}" />
				</filter>
				<filter type="and">
					<condition attribute="er_mcode" operator="not-null" />
				</filter>
				</filter>
				<order attribute="parentaccountid" />
				<link-entity name="account" from="accountid" to="accountid" link-type="outer" alias="child">
				<link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="parent">
					<link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="grandparent">
					<link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="greatgrandparent" />
					</link-entity>
				</link-entity>
				</link-entity>
			</entity>
			</fetch>`,
    GET_RELATED_ACCOUNTS: `<fetch>
			<entity name="er_accountrelationship">
				<attribute name="er_primaryaccountid" />
				<attribute name="er_releatedaccountid" />
				<attribute name="er_accountrelationshiptypecode" />
				<filter type="and">
				<condition attribute="statuscode" operator="eq" value="1" />
				<filter type="or">
					<condition attribute="er_primaryaccountid" operator="eq" value="{accountId}" />
					<condition attribute="er_releatedaccountid" operator="eq" value="{accountId}" />
				</filter>
				</filter>
			</entity>
			</fetch>`,
    RELATED_ACCOUNTS_LAYOUTXML: `<grid name="resultset" object="11713" jump="er_name" select="1" icon="1" preview="1">
			<row name="result" id="er_accountrelationshipid">
				<cell name="er_primaryaccountid" width="250" />
				<cell name="er_releatedaccountid" width="250" />
				<cell name="er_accountrelationshiptypecode" width="250" />
			</row>
			</grid>`,
    EXPLICIT_COMMISSIONS_TEMPLATE: `<fetch>
			<entity name="er_commissions">
				<attribute name="er_name" />
				<attribute name="er_policyid" />
				<attribute name="er_agentid" />
				<attribute name="er_agentrole" />
				<attribute name="er_commissiontype" />
				<attribute name="er_effectivedate" />
				<attribute name="er_expirationdate" />
				<attribute name="er_nonpay" />
				<attribute name="er_payablepct_yr1" />
				<attribute name="er_payablepepm_yr1" />
				<order attribute="er_name" />
				<link-entity name="er_agent" from="er_agentid" to="er_agentid" link-type="inner" alias="cometagent">
					<attribute name="er_cometid" />
					<attribute name="er_mcode" />
					<attribute name="er_agent" />
				<link-entity name="er_account_er_agent" from="er_agentid" to="er_agentid" intersect="true">
				<filter>
					<condition attribute="accountid" operator="eq" value="{accountid}" />
				</filter>
				</link-entity>
				</link-entity>
			</entity>
		</fetch>`,
    IMPLICIT_COMMISSIONS_TEMPLATE: `<fetch>
			<entity name="er_commissions">
				<attribute name="er_commissionsid" />
				<attribute name="er_name" />
				<attribute name="er_policyid" />
				<attribute name="er_agentid" />
				<attribute name="er_agentrole" />
				<attribute name="er_commissiontype" />
				<attribute name="er_effectivedate" />
				<attribute name="er_expirationdate" />
				<attribute name="er_nonpay" />
				<attribute name="er_payablepct_yr1" />
				<attribute name="er_payablepepm_yr1" />
				<order attribute="er_name" />
				<filter type="or">
					<condition entityname="cometagent" attribute="er_accountid" operator="eq" value="{accountid}" />
					<condition entityname="parent" attribute="accountid" operator="eq" value="{accountid}" />
					<condition entityname="grandparent" attribute="accountid" operator="eq" value="{accountid}" />
					<condition entityname="greatgrandparent" attribute="accountid" operator="eq" value="{accountid}" />
				</filter>				
				<!-- join to agent -->
				<link-entity name="er_agent" from="er_agentid" to="er_agentid" link-type="inner" alias="cometagent">
				<attribute name="er_cometid" />
				<attribute name="er_mcode" />
				<attribute name="er_agent" />
				<!-- account hierarchy: child -> parent -> grandparent -> greatgrandparent -->
				<link-entity name="account" from="accountid" to="er_accountid" link-type="outer" alias="child">
					<link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="parent">
					<link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="grandparent">
						<link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="greatgrandparent" />
					</link-entity>
					</link-entity>
				</link-entity>
				</link-entity>
			</entity>
			</fetch>`,
    SHOW_COMMISSION_LAYOUTXML: `<grid name="resultset" object="11520" jump="er_name" select="1" icon="1" preview="1">
							<row name="result" id="er_commissionsid">
								<cell name="er_name" width="220" />
								<cell name="er_policyid" width="220" />
								<cell name="er_agentid" width="220" />
								<cell name="cometagent.er_cometid" width="80" />
								<cell name="er_agentrole" width="80" />
								<cell name="er_effectivedate" width="100" />
								<cell name="er_expirationdate" width="100" />
								<cell name="er_commissiontype" width="150" />
								<cell name="er_nonpay" width="60" />
								<cell name="er_payablepct_yr1" width="100" />
								<cell name="er_payablepepm_yr1" width="100" />
							</row>
						</grid>`
};
let previousValues = null;
function onLoad(executionContext) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    const formContext = executionContext.getFormContext();
    (_a = formContext.getAttribute(FIELD.telephone1)) === null || _a === void 0 ? void 0 : _a.addOnChange(validateTelephone1);
    (_b = formContext.getAttribute(FIELD.telephone2)) === null || _b === void 0 ? void 0 : _b.addOnChange(validateTelephone2);
    (_c = formContext.getAttribute(FIELD.telephone3)) === null || _c === void 0 ? void 0 : _c.addOnChange(validateTelephone3);
    (_d = formContext.getAttribute(FIELD.fax)) === null || _d === void 0 ? void 0 : _d.addOnChange(validateFax);
    (_e = formContext.getAttribute(FIELD.er_divisioncode)) === null || _e === void 0 ? void 0 : _e.addOnChange(onDivisionChange);
    (_f = formContext.getAttribute(FIELD.er_accounttypechoice)) === null || _f === void 0 ? void 0 : _f.addOnChange(onAccountTypeChange);
    (_g = formContext.getAttribute(FIELD.er_currentbroker)) === null || _g === void 0 ? void 0 : _g.addOnChange(onAgencyChange);
    const division = (_h = formContext.getAttribute(FIELD.er_divisioncode)) === null || _h === void 0 ? void 0 : _h.getValue();
    previousValues = division;
    filterAgentByAgency(executionContext);
}
function onAgencyChange(executionContext) {
    try {
        Xrm.Utility.showProgressIndicator(_common__WEBPACK_IMPORTED_MODULE_0__.COMMON_LABELS.loadingMessage);
        filterAgentByAgency(executionContext);
    }
    catch (error) {
        console.log(error);
    }
    finally {
        Xrm.Utility.closeProgressIndicator();
    }
}
async function filterAgentByAgency(context) {
    var _a;
    const formContext = context.getFormContext();
    const agency = formContext.getAttribute(FIELD.er_currentbroker).getValue();
    const AgentIdLookupControl = formContext.getControl(FIELD.er_agentid);
    let parentAccountId;
    let filterFetchXml;
    if (agency) {
        const agencyId = (_a = agency[0]) === null || _a === void 0 ? void 0 : _a.id;
        parentAccountId = await (0,_common__WEBPACK_IMPORTED_MODULE_0__.getRelatedParentAndLocations)(agencyId);
    }
    filterFetchXml = _common__WEBPACK_IMPORTED_MODULE_0__.CONFIG.AgencyHierarchyContacts.replace(/{topParent}/g, parentAccountId !== null && parentAccountId !== void 0 ? parentAccountId : _common__WEBPACK_IMPORTED_MODULE_0__.COMMON_LABELS.dummyGuid);
    filterFetchXml = filterFetchXml.replace(/{unknownAgentId}/g, _common__WEBPACK_IMPORTED_MODULE_0__.COMMON_LABELS.UnknownAgentId);
    AgentIdLookupControl === null || AgentIdLookupControl === void 0 ? void 0 : AgentIdLookupControl.addCustomView(_common__WEBPACK_IMPORTED_MODULE_0__.COMMON_LABELS.agentViewId, ENTITY.contact, _common__WEBPACK_IMPORTED_MODULE_0__.COMMON_LABELS.agentViewName, filterFetchXml, _common__WEBPACK_IMPORTED_MODULE_0__.CONFIG.AgentLayoutXml, true);
}
function onAccountTypeChange(executionContext) {
    onDivisionChange(executionContext);
}
function onDivisionChange(executionContext) {
    var _a;
    const formContext = executionContext.getFormContext();
    const division = formContext.getAttribute(FIELD.er_divisioncode);
    const accountType = (_a = formContext.getAttribute(FIELD.er_accounttypechoice)) === null || _a === void 0 ? void 0 : _a.getValue();
    if (division && (accountType == ACCOUNT_TYPE.EmployerGroup || accountType == ACCOUNT_TYPE.Individual || accountType == ACCOUNT_TYPE.Medicare)) {
        const selectedValues = division.getValue();
        if (previousValues && selectedValues && selectedValues.length > 1) {
            const newlySelected = selectedValues.filter(v => !previousValues.includes(v));
            if (newlySelected.length > 0) {
                division.setValue([newlySelected[0]]);
            }
            else {
                division.setValue([selectedValues[0]]);
            }
        }
        if (!previousValues) {
            const allOptions = division.getOptions();
            if (selectedValues && allOptions && selectedValues.length == allOptions.length) {
                division.setValue([selectedValues[0]]);
            }
        }
        previousValues = division.getValue();
    }
}
function validateTelephone1(executionContext) {
    (0,_common__WEBPACK_IMPORTED_MODULE_0__.validateAndFormatPhone)(executionContext, FIELD.telephone1, CONFIG.MESSAGE.PhoneValidationMessage);
}
function validateTelephone2(executionContext) {
    (0,_common__WEBPACK_IMPORTED_MODULE_0__.validateAndFormatPhone)(executionContext, FIELD.telephone2, CONFIG.MESSAGE.PhoneValidationMessage);
}
function validateTelephone3(executionContext) {
    (0,_common__WEBPACK_IMPORTED_MODULE_0__.validateAndFormatPhone)(executionContext, FIELD.telephone3, CONFIG.MESSAGE.PhoneValidationMessage);
}
function validateFax(executionContext) {
    (0,_common__WEBPACK_IMPORTED_MODULE_0__.validateAndFormatPhone)(executionContext, FIELD.fax, CONFIG.MESSAGE.FaxValidationMessage);
}
class GridAccountRelationshipConfig {
    async loadGridConfig(e) {
        const formContext = e.getFormContext();
        const accountid = formContext.data.entity.getId().replace(/[{}]/g, '');
        const name = formContext.data.entity.getEntityName();
        let fetchXml = FETCHXML.GET_RELATED_ACCOUNTS.replace(/{accountId}/g, accountid);
        return {
            allowCreate: true,
            allowDelete: false,
            allowUpdate: false,
            pageSize: 250,
            createMode: GRIDOPTION.quickcreate,
            createLocation: GRIDOPTION.createButtonLocationToolbar,
            fetchXml: fetchXml,
            layoutXml: FETCHXML.RELATED_ACCOUNTS_LAYOUTXML,
            createButtonAction: function (gridCtx) {
                const entityFormOptions = {};
                const entityFormParams = {};
                entityFormOptions['useQuickCreateForm'] = true;
                entityFormOptions['entityName'] = ENTITY.er_accountrelationship;
                entityFormOptions['formId'] = FORMID.QuickCreateAccountRelationship;
                entityFormOptions['createFromEntity'] = { entityType: ENTITY.account, id: accountid, name: "" };
                entityFormParams['er_primaryaccountid'] = { entityType: ENTITY.account, id: accountid, name: name };
                entityFormParams['er_releatedaccountid'] = { entityType: ENTITY.account, id: accountid, name: name };
                Xrm.Navigation.openForm(entityFormOptions, entityFormParams).then(function (success) {
                    gridCtx.grid.refresh();
                    console.log(success);
                }, function (error) {
                    console.log(error);
                });
            }
        };
    }
}
class GridAllPoliciesAllAgenciesConfig {
    async loadGridConfig(e) {
        var _a;
        const formContext = e.getFormContext();
        let acct_num = ((_a = formContext.getAttribute(FIELD.er_acct_num)) === null || _a === void 0 ? void 0 : _a.getValue()) || '';
        let additionalFilter = FETCH_XML_FILTER_BY_ACCT_NUM_TEMPLATE.replace('{er_acct_num}', acct_num);
        return {
            view: VIEW.allPoliciesFromAllAgencies,
            allowCreate: false,
            allowDelete: false,
            allowUpdate: false,
            pageSize: 250,
            additionalFilterXml: additionalFilter
        };
    }
}
class GridCometAgentsConfig {
    async loadGridConfig(e) {
        var _a, _b;
        const formContext = e.getFormContext();
        let mcode = ((_a = formContext.getAttribute(FIELD.er_mcode)) === null || _a === void 0 ? void 0 : _a.getValue()) || '';
        const accountId = formContext.data.entity.getId().replace(/[{}]/g, "");
        const accountType = (_b = formContext.getAttribute(FIELD.er_accounttypechoice)) === null || _b === void 0 ? void 0 : _b.getValue();
        if (accountType == ACCOUNT_TYPE.AgencyLocation) {
            mcode = await this.getParentWithMCode(accountId);
        }
        let additionalFilter = FETCH_XML_FILTER_BY_MCODE_TEMPLATE.replace('{mocodevalue}', mcode).replace('{agencyId}', accountId);
        return {
            view: VIEW.agencyCometAgentView,
            allowCreate: accountType == ACCOUNT_TYPE.Agency ? true : false,
            allowDelete: false,
            allowUpdate: false,
            pageSize: 250,
            createLocation: GRIDOPTION.createButtonLocationToolbar,
            createButtonAction: async function (gridCtx) {
                const entityFormOptions = {};
                entityFormOptions['entityName'] = ENTITY.er_agent;
                entityFormOptions['formId'] = CONFIG.CometAgentMainFormId;
                entityFormOptions['createFromEntity'] = { entityType: ENTITY.account, id: accountId, name: "" };
                Xrm.Navigation.openForm(entityFormOptions, {}).then(function (success) {
                    console.log(success);
                }, function (error) {
                    console.log(error);
                });
            },
            columnSettings: {
                er_name: {
                    width: '200px',
                    allowEdit: false
                },
                statecode: {
                    width: '75px',
                    allowEdit: false
                },
                er_cometid: {
                    width: '75px',
                    allowEdit: false
                },
                er_description: {
                    width: '300px',
                    allowEdit: false
                },
                er_branchchoice: {
                    width: '100px',
                    allowEdit: false
                },
                er_revenuebucket: {
                    width: '150px',
                    allowEdit: false
                },
                er_special: {
                    width: '100px',
                    allowEdit: false
                },
            },
            additionalFilterXml: additionalFilter
        };
    }
    async getParentWithMCode(accountId) {
        let mcode = '';
        const fetchXml = FETCHXML.GET_TOP_AGENCY_MCODE.replace(/{accountId}/g, accountId);
        await Xrm.WebApi.retrieveMultipleRecords(ENTITY.account, `?fetchXml=${encodeURIComponent(fetchXml)}`).then((results) => {
            if (results.entities.length > 0) {
                mcode = results.entities[0][FIELD.er_mcode];
            }
        }, (error) => {
            console.log(error.message);
        });
        return mcode;
    }
}
class GridPoliciesWithoutCurrentAgencyConfig {
    async loadGridConfig(e) {
        const formContext = e.getFormContext();
        const accountId = formContext.data.entity.getId().replace(/[{}]/g, "");
        return {
            allowCreate: false,
            allowDelete: false,
            allowUpdate: false,
            filteringSearch: true,
            virtualScrolling: true,
            fetchXml: `<fetch >
				<entity name="hsl_policy">
					<attribute name="hsl_name" />
					<attribute name="hsl_policynumber" />
					<attribute name="er_agencyid" />
					<attribute name="hsl_groupid" />
					<attribute name="er_est_prem" />
					<attribute name="er_renewaldate" />
					<attribute name="ownerid" />
					<filter>
					<condition attribute="er_agencyid" operator="ne" value="${accountId}" />
					<condition entityname="agent" attribute="er_accountid" operator="eq" value="${accountId}" />
					<condition entityname="commissions" attribute="er_expirationdate" operator="not-null" />
					</filter>
					<link-entity name="account" from="accountid" to="hsl_groupid" link-type="outer" alias="ac">
					<attribute name="er_accounttypechoice" />
					</link-entity>
					<link-entity name="er_commissions" from="er_policyid" to="hsl_policyid" alias="commissions">
					<attribute name="er_expirationdate" />
					<attribute name="er_effectivedate" />
					<link-entity name="er_agent" from="er_agentid" to="er_agentid" alias="agent" />
					</link-entity>
				</entity>
				</fetch>`,
            layoutXml: `<grid name="resultset" object="11148" jump="hsl_name" select="1" icon="1" preview="1">
 				 <row name="result" id="hsl_policyid">
				 	<cell name="hsl_name" width="200" />
					<cell name="hsl_policynumber" width="100" />
					<cell name="er_agencyid" width="150" />
					<cell name="hsl_groupid" width="150" />
					<cell name="ac.er_accounttypechoice" width="100" />
					<cell name="commissions.er_effectivedate" width="100" />
					<cell name="commissions.er_expirationdate" width="100" />					
					<cell name="er_renewaldate" width="100" />
					<cell name="er_est_prem" width="100" />
					<cell name="ownerid" width="100" />
				</row>
				</grid>`
        };
    }
}
class GridCommissionsConfig {
    async loadGridConfig(e) {
        const formContext = e.getFormContext();
        const accountid = formContext.data.entity.getId().replace(/[{}]/g, "");
        const accounts = await Xrm.WebApi.retrieveMultipleRecords(ENTITY.er_account_er_agent, `?$select=${FIELD.accountid},${FIELD.er_account_er_agentid},${FIELD.er_agentid}&$filter=(${FIELD.accountid} eq '${accountid}')`);
        let fetchXml;
        if ((accounts === null || accounts === void 0 ? void 0 : accounts.entities.length) > 0)
            fetchXml = FETCHXML.EXPLICIT_COMMISSIONS_TEMPLATE.replace(PLACEHOLDERS.ACCOUNT_ID, accountid);
        else
            fetchXml = FETCHXML.IMPLICIT_COMMISSIONS_TEMPLATE.replace(new RegExp(PLACEHOLDERS.ACCOUNT_ID, 'g'), accountid);
        return {
            allowCreate: false,
            allowDelete: false,
            allowUpdate: false,
            filteringSearch: true,
            virtualScrolling: true,
            fetchXml: fetchXml,
            layoutXml: FETCHXML.SHOW_COMMISSION_LAYOUTXML
        };
    }
}
const gridCometAgentsConfig = new GridCometAgentsConfig();
const gridAccountRelationshipConfig = new GridAccountRelationshipConfig();
const gridPoliciesWithoutCurrentAgencyConfig = new GridPoliciesWithoutCurrentAgencyConfig();
const gridAllPoliciesAllAgenciesConfig = new GridAllPoliciesAllAgenciesConfig();
const gridCommissionsConfig = new GridCommissionsConfig();


})();

(er = typeof er === "undefined" ? {} : er).form_account = __webpack_exports__;
/******/ })()
;
//# sourceMappingURL=maps/form_account.js.map
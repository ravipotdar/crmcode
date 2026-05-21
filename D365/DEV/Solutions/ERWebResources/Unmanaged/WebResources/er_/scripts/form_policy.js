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
/*!*********************************!*\
  !*** ./src/code/form_policy.ts ***!
  \*********************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   onLoad: () => (/* binding */ onLoad),
/* harmony export */   onSave: () => (/* binding */ onSave)
/* harmony export */ });
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./common */ "./src/code/common.ts");

var FIELD = {
    sendPolicyToNCS: 'er_addpolicyinncs',
    er_policyaddedbyid: 'er_policyaddedbyid',
    er_policyaddedon: 'er_policyaddedon',
    hsl_groupid: 'hsl_groupid',
    er_ncsrequestid: 'er_ncsrequestid',
    er_previouspolicyid: 'er_previouspolicyid',
    er_BrokerOfRecordRequestid: '_er_BrokerOfRecordRequestid_value',
    er_agencyid: 'er_agencyid',
    er_brokerid: 'er_brokerid',
    er_officeid: 'er_officeid',
    er_accountexecutiveid: 'er_accountexecutiveid',
    er_branch: 'er_branch',
    hsl_lineofbusinessid: 'hsl_lineofbusinessid',
    er_commissioncarrierid: 'er_commissioncarrierid',
    er_stateid: 'er_stateid',
    er_insurancecarrierid: 'er_insurancecarrierid',
    er_departmentid_update: 'er_departmentid_update',
    er_commissioncarrierid_update: 'er_commissioncarrierid_update',
    er_insurancecarrierid_update: 'er_insurancecarrierid_update',
    er_eligibleemployees_update: 'er_eligibleemployees_update',
    er_numenrolled_update: 'er_numenrolled_update',
    er_policynumberupdate: 'er_policynumberupdate',
    er_carrier_customer_id_update: 'er_carrier_customer_id_update',
    er_effectivedate_update: 'er_effectivedate_update',
    er_renewaldate_update: 'er_renewaldate_update',
    er_paymentfrequencyid_update: 'er_paymentfrequencyid_update',
    er_associationid_update: 'er_associationid_update',
    er_addpolicyinncs: 'er_addpolicyinncs',
    statuscode: 'statuscode'
};
var POLICY = {
    GROUP: {
        ACCOUNT_TYPE: {
            employerGroup: 4,
            individual: 5,
            medicare: 6
        }
    },
    DIVISION: {
        emersonRogers: 51,
        mba: 52
    },
    COMMISSION_TYPE: {
        pemp: 3
    }
};
var CONFIG = {
    envVariables: {
        sendPolicyToNCS: 'er_SendPolicyToNCSTrigger',
        sendRewritePolicyToNCS: 'er_SendRewritePolicyToNCSTrigger',
        createPolicyDocumentLocation: 'er_CreatePolicyDocumentLocationTrigger'
    },
    PolicyDocumentCreationNotificationId: "PolicyDocumentLocationWarning",
    CarrierLayoutXml: `<grid name="resultset" object="1" jump="name" select="1" icon="1" preview="1">
                        <row name="result" id="accountid">
                            <cell name="name" width="100" />
                            <cell name="accountnumber" width="100" />
                            <cell name="address1_city" width="100" />
                            <cell name="address1_stateorprovince" width="100" />
                            <cell name="customertypecode" width="100" />
                            <cell name="primarycontactid" width="100" />
                        </row>
                        </grid>`,
    CarrierLookupilterXml: `<fetch>
                    <entity name="account">
                        <attribute name="name" />
                        <attribute name="accountnumber" />
                        <attribute name="address1_city" />
                        <attribute name="address1_stateorprovince" />
                        <attribute name="customertypecode" />
                        <attribute name="primarycontactid" />
                        {customfilter}
                    </entity>
                    </fetch>`,
    BrokerAECommissionFetch: `<fetch>
                            <entity name="er_commissions">
                            <attribute name="er_commissionsid" />
                            <attribute name="er_name" />
                            <attribute name="er_agentrole" />
                            <attribute name="er_agentid" />
                            <filter>
                            <condition attribute="er_isprimary" operator="eq" value="1" />
                            <condition attribute="er_policyid" operator="eq" value="{policyid}" />
                            <condition attribute="er_agentrole" operator="in">
                                <value>1</value>
                                <value>2</value>
                            </condition>
                            </filter>
                        </entity>
                        </fetch>`,
    EnvironmentVariableFetch: `<fetch>
                            <entity name="environmentvariablevalue">
                                <attribute name="environmentvariablevalueid" />
                                <attribute name="value" />
                                <link-entity name="environmentvariabledefinition" from="environmentvariabledefinitionid" to="environmentvariabledefinitionid" link-type="inner" alias="ab">
                                <filter type="and">
                                    <condition attribute="schemaname" operator="eq" value="{variable_name}" />
                                </filter>
                                </link-entity>
                            </entity>
                            </fetch>`,
    PolicySharePointLocation: `<fetch>
                        <entity name="sharepointdocumentlocation">
                            <attribute name="parentsiteorlocation" />
                            <attribute name="sharepointdocumentlocationid" />
                            <filter>
                            <condition attribute="regardingobjectid" operator="eq" value="{policyid}" />
                            <condition entityname="grandparentsp" attribute="regardingobjectid" operator="eq" value="{groupid}" />
                            <condition entityname="grandparentsp" attribute="regardingobjecttypecode" operator="eq" value="1" />
                            </filter>
                            <link-entity name="sharepointdocumentlocation" from="sharepointdocumentlocationid" to="parentsiteorlocation" link-type="inner" alias="parentsp">
                            <attribute name="relativeurl" alias="parent_relativeurl" />
                            <link-entity name="sharepointdocumentlocation" from="sharepointdocumentlocationid" to="parentsiteorlocation" link-type="inner" alias="grandparentsp">
                                <attribute name="regardingobjectid" alias="gparent_regardingobjectid" />
                                <attribute name="relativeurl" alias="gparent_relativeurl" />
                            </link-entity>
                            </link-entity>
                        </entity>
                        </fetch>`
};
var DIVISION;
(function (DIVISION) {
    DIVISION[DIVISION["EmersonRogers"] = 51] = "EmersonRogers";
    DIVISION[DIVISION["Mba"] = 52] = "Mba";
})(DIVISION || (DIVISION = {}));
var SAVEMODE;
(function (SAVEMODE) {
    SAVEMODE[SAVEMODE["AutoSave"] = 70] = "AutoSave";
})(SAVEMODE || (SAVEMODE = {}));
var POLICY_STATUS;
(function (POLICY_STATUS) {
    POLICY_STATUS[POLICY_STATUS["Active"] = 1] = "Active";
})(POLICY_STATUS || (POLICY_STATUS = {}));
const ENTITIES = {
    hsl_policy: 'hsl_policy',
    account: 'account',
    hsl_state: 'hsl_state',
    sharepointdocumentlocation: 'sharepointdocumentlocation',
    environmentvariablevalue: 'environmentvariablevalue',
    contact: 'contact'
};
const MESSAGES = {
    openBORRequestMessage: "There is an open BOR request on this policy",
    createPolicyDocumentLocationProgress: "Creating SharePoint Document Location.... If you need to add documents, please refresh the form.",
    createPolicyDocumentLocationError: "Error while sending reqeust to create Policy SharePoint Document Location. Please refresh to try again.",
    createPolicyDocumentLocationFlowUrlError: "Create Policy Document Location Request URL is not available. Please setup and refresh to try again.",
    createPolicyDocumentLocationFlowValidation: "Create Policy Document Location Validation",
    createPolicyDocumentLocationGroupNotExists: "Group/Individual is missing on Policy. Can not create SharePoint Document Location.",
    ncsFormNotification: 'ncsFormNotification',
    ok: 'OK',
    sendToNCSTitle: 'Send Policy to NCS Validation',
    invalidStatusMessage: 'Staus Reason is not active. The policy will not be sent to NCS'
};
const LABELS = {
    OpenBORRequest: 'OpenBORRequest',
    Warning: 'WARNING'
};
function onLoad(context) {
    var formContext = context.getFormContext();
    formContext.getAttribute(FIELD.er_branch).addOnChange(onDivisionChange);
    formContext.getAttribute(FIELD.hsl_lineofbusinessid).addOnChange(onLOBChange);
    formContext.getAttribute(FIELD.er_stateid).addOnChange(onStateChange);
    formContext.getAttribute(FIELD.er_agencyid).addOnChange(onAgencyChange);
    formContext.getAttribute(FIELD.er_officeid).addOnChange(onOfficeChange);
    formContext.data.entity.addOnSave(onSaveValidatePolicyUpdate);
    filterGroupIndividualLookup(context);
    filterAgentLookup(context);
    checkForCommission(formContext);
    notifyOpenBORRequest(formContext);
    filterCarriers(formContext);
    onLoadCreateSharePointLocation(context);
}
async function onLoadCreateSharePointLocation(executionContext) {
    var _a;
    const formContext = executionContext.getFormContext();
    var tabName = "tab_documents";
    var tab = formContext.ui.tabs.get(tabName);
    if (tab) {
        tab.setVisible(false);
        if (formContext.ui.getFormType() !== 1) {
            const group = (_a = formContext.getAttribute(FIELD.hsl_groupid)) === null || _a === void 0 ? void 0 : _a.getValue();
            if (!group) {
                formContext.ui.setFormNotification(MESSAGES.createPolicyDocumentLocationGroupNotExists, 'INFO', CONFIG.PolicyDocumentCreationNotificationId);
            }
            else if (group && await IsPolicyDocumentLocationExists(executionContext)) {
                formContext.ui.clearFormNotification(CONFIG.PolicyDocumentCreationNotificationId);
                tab.setVisible(true);
            }
            else {
                //Trigger SPL creation
                await sendCreatePolicyDocumentHttpRequest(formContext, group[0].id, CONFIG.envVariables.createPolicyDocumentLocation);
            }
        }
    }
}
async function IsPolicyDocumentLocationExists(executionContext) {
    var _a;
    const formContext = executionContext.getFormContext();
    const group = (_a = formContext.getAttribute(FIELD.hsl_groupid)) === null || _a === void 0 ? void 0 : _a.getValue();
    var isLocationExists = false;
    if (group) {
        var fetchXML = CONFIG.PolicySharePointLocation.replace('{policyid}', formContext.data.entity.getId()).replace('{groupid}', group[0].id);
        var encodedFetchXml = encodeURIComponent(fetchXML);
        await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.sharepointdocumentlocation, `?fetchXml=${encodedFetchXml}`).then(function success(result) {
            if (result.entities.length > 0 && result.entities[0]['gparent_relativeurl']) {
                isLocationExists = true;
            }
            else {
                isLocationExists = false;
            }
        }, function error(e) {
            console.log(e);
        });
    }
    return isLocationExists;
}
async function GetEnvironmentVariableValue(variable_name) {
    const fetchXml = CONFIG.EnvironmentVariableFetch.replace('{variable_name}', variable_name);
    var encodedFetch = encodeURIComponent(fetchXml);
    var url = null;
    await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.environmentvariablevalue, `?fetchXml=${encodedFetch}`).then(function success(result) {
        if (result.entities.length > 0) {
            url = result.entities[0].value;
        }
    }, function error(error) {
        Xrm.Utility.closeProgressIndicator();
    });
    return url;
}
async function sendCreatePolicyDocumentHttpRequest(formContext, groupId, variable_name) {
    var flowUrl = await GetEnvironmentVariableValue(variable_name);
    if (flowUrl) {
        var requestBody = {
            policyid: formContext.data.entity.getId().replace('{', '').replace('}', ''),
            accountid: groupId.replace('{', '').replace('}', '')
        };
        var request = new XMLHttpRequest();
        request.open('POST', flowUrl, false);
        request.setRequestHeader("Content-Type", "application/json");
        request.onreadystatechange = function () {
            if (request.readyState === 4) {
                formContext.ui.setFormNotification(MESSAGES.createPolicyDocumentLocationProgress, 'INFO', CONFIG.PolicyDocumentCreationNotificationId);
                console.log("Policy Document Location: Flow successfully triggered:", request.responseText);
            }
            else {
                formContext.ui.setFormNotification(MESSAGES.createPolicyDocumentLocationError, 'WARNING', CONFIG.PolicyDocumentCreationNotificationId);
                console.error("Policy Document Location: Error triggering flow:", request.statusText);
            }
        };
        request.send(JSON.stringify(requestBody));
    }
    else {
        formContext.ui.setFormNotification(MESSAGES.createPolicyDocumentLocationFlowUrlError, 'WARNING', CONFIG.PolicyDocumentCreationNotificationId);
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
    const agency = formContext.getAttribute(FIELD.er_agencyid).getValue();
    const AgentIdLookupControl = formContext.getControl(FIELD.er_brokerid);
    let filterFetchXml;
    let topParent;
    if (agency) {
        const id = agency[0].id.replace(/[{}]/g, '');
        topParent = await _common__WEBPACK_IMPORTED_MODULE_0__.getRelatedParentAndLocations(id);
    }
    filterFetchXml = _common__WEBPACK_IMPORTED_MODULE_0__.CONFIG.AgencyHierarchyContacts.replace(/{topParent}/g, topParent !== null && topParent !== void 0 ? topParent : _common__WEBPACK_IMPORTED_MODULE_0__.COMMON_LABELS.dummyGuid);
    filterFetchXml = filterFetchXml.replace(/{unknownAgentId}/g, _common__WEBPACK_IMPORTED_MODULE_0__.COMMON_LABELS.UnknownAgentId);
    AgentIdLookupControl === null || AgentIdLookupControl === void 0 ? void 0 : AgentIdLookupControl.addCustomView(_common__WEBPACK_IMPORTED_MODULE_0__.COMMON_LABELS.agentViewId, ENTITIES.contact, _common__WEBPACK_IMPORTED_MODULE_0__.COMMON_LABELS.agentViewName, filterFetchXml, _common__WEBPACK_IMPORTED_MODULE_0__.CONFIG.AgentLayoutXml, true);
}
function onOfficeChange(executionContext) {
    filterGroupIndividualLookup(executionContext);
}
function filterGroupIndividualLookup(executionContext) {
    const formContext = executionContext.getFormContext();
    const office = formContext.getAttribute(FIELD.er_officeid).getValue();
    const agency = formContext.getAttribute(FIELD.er_agencyid).getValue();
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
    const groupIndividualCtrl = formContext.getControl(FIELD.hsl_groupid);
    if (groupIndividualCtrl._customPreSearchHandler) {
        groupIndividualCtrl.removePreSearch(groupIndividualCtrl._customPreSearchHandler);
    }
    const newHandler = function () {
        groupIndividualCtrl.addCustomFilter(filterXml, "account");
    };
    groupIndividualCtrl._customPreSearchHandler = newHandler;
    groupIndividualCtrl.addPreSearch(newHandler);
}
function onStateChange(context) {
    var formContext = context.getFormContext();
    filterCarriers(formContext);
}
function onDivisionChange(context) {
    var formContext = context.getFormContext();
    filterCarriers(formContext);
}
function onLOBChange(context) {
    var formContext = context.getFormContext();
    filterCarriers(formContext);
}
async function filterCarriers(formContext) {
    var _a, _b, _c;
    const insuranceViewId = 'a1943dc5-9d90-4b40-b19f-7f2de9fca549';
    const insuranceViewDisplayName = 'Insurance Carriers';
    const commissionViewId = 'c19eaca7-f2fc-489a-ac6b-1df8f528ba8c';
    const commissionViewDisplayName = 'Commission Carriers';
    const division = (_a = formContext.getAttribute(FIELD.er_branch)) === null || _a === void 0 ? void 0 : _a.getValue();
    const lob = (_b = formContext.getAttribute(FIELD.hsl_lineofbusinessid)) === null || _b === void 0 ? void 0 : _b.getValue();
    const state = (_c = formContext.getAttribute(FIELD.er_stateid)) === null || _c === void 0 ? void 0 : _c.getValue();
    let insuranceFilter, commissionFilter;
    if (state && division) {
        const id = state[0].id.replace(/[{}}]/g, '');
        const result = await Xrm.WebApi.retrieveRecord(ENTITIES.hsl_state, id, "?$select=er_statecode");
        const stateCode = result.er_statecode;
        const filter = `<filter>
                            <condition attribute="statecode" operator="eq" value="0" />
                            <condition attribute="er_accounttypechoice" operator="eq" value="7" />
                            <condition attribute="er_contractsbystate" operator="contain-values">
                            <value>${stateCode}</value></condition>`;
        if (division == DIVISION.EmersonRogers && lob) {
            const lobid = lob[0].id.replace(/[{}}]/g, '');
            insuranceFilter = filter + `<condition entityname="er_carrierlineofbusiness" attribute="er_lineofbusinessid" operator="eq" value="${lobid}" />
                            <condition entityname="er_carrierlineofbusiness" attribute="er_isvalidforinsurance" operator="eq" value="1" /></filter>
                            <link-entity name="er_carrierlineofbusiness" from="er_carrierid" to="accountid" /> `;
            commissionFilter = filter + `<condition entityname="er_carrierlineofbusiness" attribute="er_lineofbusinessid" operator="eq" value="${lobid}" />
                            <condition entityname="er_carrierlineofbusiness" attribute="er_isvalidforcommission" operator="eq" value="1" /></filter>
                            <link-entity name="er_carrierlineofbusiness" from="er_carrierid" to="accountid" />`;
        }
        else {
            insuranceFilter = filter + `<condition attribute="er_divisioncode" operator="contain-values">
                <value>${division}</value></condition></filter>`;
            commissionFilter = filter + `<condition attribute="er_divisioncode" operator="contain-values">
                <value>${division}</value></condition></filter>`;
        }
        const carrierInsuranceFetchXml = CONFIG.CarrierLookupilterXml.replace('{customfilter}', insuranceFilter);
        const carrierCommissionFetchXml = CONFIG.CarrierLookupilterXml.replace('{customfilter}', commissionFilter);
        const insuranceCarrierCtrl = formContext.getControl(FIELD.er_insurancecarrierid);
        const commissionCarrierCtrl = formContext.getControl(FIELD.er_commissioncarrierid);
        insuranceCarrierCtrl.addCustomView(insuranceViewId, ENTITIES.account, insuranceViewDisplayName, carrierInsuranceFetchXml, CONFIG.CarrierLayoutXml, true);
        commissionCarrierCtrl.addCustomView(commissionViewId, ENTITIES.account, commissionViewDisplayName, carrierCommissionFetchXml, CONFIG.CarrierLayoutXml, true);
    }
}
function onSave(context) {
    var _a;
    var formContext = context.getFormContext();
    formContext.data.entity.removeOnPostSave(postSaveHandler);
    const agency = formContext.getAttribute(FIELD.er_agencyid);
    const accountExecutive = formContext.getAttribute(FIELD.er_accountexecutiveid);
    const isAddToNCS = formContext.getAttribute(FIELD.er_addpolicyinncs);
    const isAddToNCSVal = (_a = formContext.getAttribute(FIELD.er_addpolicyinncs)) === null || _a === void 0 ? void 0 : _a.getValue();
    const addedBy = formContext.getAttribute(FIELD.er_policyaddedbyid);
    const addedOn = formContext.getAttribute(FIELD.er_policyaddedon);
    const statusReason = formContext.getAttribute(FIELD.statuscode).getValue();
    if (isAddToNCSVal && isAddToNCS.getIsDirty()) {
        if (statusReason != POLICY_STATUS.Active) {
            isAddToNCS.setValue(false);
            formContext.ui.clearFormNotification(MESSAGES.ncsFormNotification);
            _common__WEBPACK_IMPORTED_MODULE_0__.displayAlert(MESSAGES.sendToNCSTitle, MESSAGES.invalidStatusMessage, MESSAGES.ok);
        }
        else {
            const userId = Xrm.Utility.getGlobalContext().userSettings.userId;
            const userName = Xrm.Utility.getGlobalContext().userSettings.userName;
            const addedByUser = [{
                    id: userId,
                    name: userName,
                    entityType: 'systemuser'
                }];
            const addedOnDate = new Date();
            addedBy === null || addedBy === void 0 ? void 0 : addedBy.setValue(addedByUser);
            addedOn === null || addedOn === void 0 ? void 0 : addedOn.setValue(addedOnDate);
            formContext.ui.clearFormNotification(MESSAGES.ncsFormNotification);
        }
    }
    if (agency.getIsDirty() || accountExecutive.getIsDirty()) {
        formContext.data.entity.addOnPostSave(postSaveHandler);
    }
}
function postSaveHandler(executionContext) {
    const formContext = executionContext.getFormContext();
    formContext.data.refresh(true).then(function () {
        try {
            checkForCommission(formContext);
        }
        catch (error) {
            console.error(error);
        }
    }).catch(function (error) {
        console.error(error);
    });
}
async function retrieveCommissions(formContext) {
    var commissions;
    var commissionXml = CONFIG.BrokerAECommissionFetch.replace('{policyid}', formContext.data.entity.getId());
    var encodedComXml = encodeURIComponent(commissionXml);
    await Xrm.WebApi.retrieveMultipleRecords("er_commissions", `?fetchXml=${encodedComXml}`).then(function success(result) {
        if (result && result.entities.length > 0) {
            commissions = result.entities;
        }
    }, function error(er) {
        console.log(er);
    });
    return commissions;
}
function checkForCommission(formContext) {
    var fetchXml = CONFIG.BrokerAECommissionFetch.replace('{policyid}', formContext.data.entity.getId());
    var encodedFetchXml = encodeURIComponent(fetchXml);
    Xrm.WebApi.retrieveMultipleRecords("er_commissions", `?fetchXml=${encodedFetchXml}`).then(function success(result) {
        formContext.ui.clearFormNotification("NoAgentBroker");
        formContext.ui.clearFormNotification("NoAgentExecutive");
        if (result && result.entities.length > 0) {
            var brokers = result.entities.filter(function (record) {
                return record.er_agentrole == 1 && record._er_agentid_value == null;
            });
            if (brokers && brokers.length > 0) {
                formContext.ui.setFormNotification("The COMET Agent is missing from the Broker's commission on this policy", "WARNING", "NoAgentBroker");
            }
            var executives = result.entities.filter(function (record) {
                return record.er_agentrole == 2 && record._er_agentid_value == null;
            });
            if (executives && executives.length > 0) {
                formContext.ui.setFormNotification("The COMET Agent is missing from the Account Executive's commission on this policy", "WARNING", "NoAgentExecutive");
            }
        }
    }, function error(er) {
        console.log(er);
    });
}
async function notifyOpenBORRequest(formContext) {
    if (formContext.ui.getFormType() == 2) {
        const policyId = formContext.data.entity.getId().replace(/[{}]/g, "") || null;
        await Xrm.WebApi.retrieveRecord(ENTITIES.hsl_policy, policyId, `?$select=${FIELD.er_BrokerOfRecordRequestid}`).then((result) => {
            const er_BrokerOfRecordRequestid = result[`${FIELD.er_BrokerOfRecordRequestid}`];
            formContext.ui.clearFormNotification(LABELS.OpenBORRequest);
            if (er_BrokerOfRecordRequestid) {
                formContext.ui.setFormNotification(MESSAGES.openBORRequestMessage, LABELS.Warning, LABELS.OpenBORRequest);
            }
        }, (error) => {
            console.log(error.message);
        });
    }
}
function onSaveValidatePolicyUpdate(context) {
    const eventArgs = context.getEventArgs();
    if (eventArgs.getSaveMode() == SAVEMODE.AutoSave && isAnyPolicyUpdateFieldChanged(context)) {
        eventArgs.preventDefault();
    }
}
function isAnyPolicyUpdateFieldChanged(context) {
    var formContext = context.getFormContext();
    const policyUpdateFields = [FIELD.er_departmentid_update,
        FIELD.er_commissioncarrierid_update,
        FIELD.er_insurancecarrierid_update,
        FIELD.er_eligibleemployees_update,
        FIELD.er_numenrolled_update,
        FIELD.er_policynumberupdate,
        FIELD.er_carrier_customer_id_update,
        FIELD.er_effectivedate_update,
        FIELD.er_renewaldate_update,
        FIELD.er_paymentfrequencyid_update,
        FIELD.er_associationid_update];
    for (var i = 0; i < policyUpdateFields.length; i++) {
        var attr = formContext.getAttribute(policyUpdateFields[i]);
        var isDirty = attr === null || attr === void 0 ? void 0 : attr.getIsDirty();
        if (isDirty) {
            return true;
        }
    }
    return false;
}

})();

(er = typeof er === "undefined" ? {} : er).form_policy = __webpack_exports__;
/******/ })()
;
//# sourceMappingURL=maps/form_policy.js.map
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
/*!************************************************!*\
  !*** ./src/code/form_brokerofrecordrequest.ts ***!
  \************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EnableSendToNCStButton: () => (/* binding */ EnableSendToNCStButton),
/* harmony export */   onLoad: () => (/* binding */ onLoad),
/* harmony export */   sendToNCS: () => (/* binding */ sendToNCS)
/* harmony export */ });
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./common */ "./src/code/common.ts");

const FIELDS = {
    er_policyid: "er_policyid",
    er_AccountExecutive_value: "_er_accountexecutiveid_value",
    er_AccountExecutiveId: "er_accountexecutiveid",
    er_Agency_value: "_er_agencyid_value",
    er_AgencyId: "er_agencyid",
    er_accountid_value: '_er_accountid_value',
    er_brokerofrecordrequestagentid: 'er_brokerofrecordrequestagentid',
    er_BrokerOfRecordRequestid_value: '_er_BrokerOfRecordRequestid_value',
    er_IsPrimary: 'er_isprimary',
    er_agentrole: 'er_agentrole',
    er_agentid: 'er_agentid',
    er_departmentid_value: '_er_departmentid_value',
    er_ncsrequestid: 'er_ncsrequestid',
    er_policyid_value: '_er_policyid_value',
    er_agentid_value: '_er_agentid_value',
    er_commissiontype: 'er_commissiontype',
    er_effectivedate: 'er_effectivedate',
    er_commissionid_value: '_er_commissionid_value',
    er_commissionsid: 'er_commissionsid',
    er_isreplacingagent: 'er_isreplacingagent',
    er_name: 'er_name',
    er_agent_cov_comm_id: 'commission.er_agent_cov_comm_id',
    er_cometid: 'agent.er_cometid',
    statecode: 'statecode',
    er_officeid: 'er_officeid',
    er_groupid: 'er_groupid',
    er_officeid_value: '_er_officeid_value',
    er_groupid_value: '_er_groupid_value',
    er_acct_num: 'er_acct_num',
    er_insuredname: 'er_insuredname',
    er_BrokerOfRecordRequestId: 'er_BrokerOfRecordRequestId',
    er_nonpay: 'er_nonpay'
};
const FIELDS_ACCOUNT = {
    er_currentbroker: "er_currentbroker",
    er_officeid: 'er_officeid',
    name: 'name',
    er_acct_num: 'er_acct_num'
};
const ODATABINDKEYS = {
    er_AgentId: "er_AgentId@odata.bind",
    er_BrokerOfRecordRequestId: "er_BrokerOfRecordRequestId@odata.bind",
    er_commissionid: 'er_CommissionId@odata.bind'
};
const ENTITIES = {
    er_agent: 'er_agent',
    er_brokerofrecordrequest: 'er_brokerofrecordrequest',
    er_brokerofrecordrequests: 'er_brokerofrecordrequests',
    er_brokerofrecordrequestagent: 'er_brokerofrecordrequestagent',
    er_agents: 'er_agents',
    hsl_policy: 'hsl_policy',
    environmentvariablevalue: 'environmentvariablevalue',
    account: 'account',
    er_commissions: 'er_commissions',
    er_commissionses: 'er_commissionses'
};
const AGENTROLES = {
    broker: 1,
    accountExecutive: 2
};
const MESSAGES = {
    borRequestAgentTitle: 'Broker Of Record Request Agent',
    borRequestAgentMessage: 'Broker Of Record Request Agent update :',
    ok: 'OK',
    commissionCaseTitle: 'Commission Case',
    commissionCaseMEssage: 'Effective Date on the Broker of Record Request Agent is prior to the Last Paid To date on the policy. Hence, a commission case will be created.',
    sendToNCSRequestTitle: "Send Policy to NCS Validation",
    sendToNCSURLMissing: 'Send NCS Request URL is not avaialble',
    flowErrorMessage: "Error triggering flow: ",
    sendToNCSRequestMessage: `The Broker of Record(BOR) Request is being sent to NCS.  You should see the NCS Request Id in a few minutes. If the NCS Request Id doesn't appear, please contact your CRM Administrator`,
    accountExecutiveRequiredMessage: 'BOR Account Executive is required.',
    policyRequiredMessage: 'BOR Policy is required.',
    departmentRequiredMessage: 'BOR Department is required.',
    ncsrequestRequiredMessage: 'There is already an active NCS Request for this BOR.',
    agencyRequiredMessage: 'BOR Agency is required.',
    brokerAgentsRequiredMessage: 'At least one Broker Of Record Request Agent is required.',
    brokerAgentCommissionsRequiredMessage: 'Agent commission is required.',
    brokerAgentRequiredMessage: 'Agent is required.',
    brokerAgentRoleRequiredMessage: 'Agent role is required.',
    brokerAgentCommissionTypeRequiredMessage: 'Agent commission type is required.',
    brokerAgentEffectiveDateRequiredMessage: 'Agent effective date is required.',
    brokerAgentCometIdRequiredMessage: 'BOR Agent -> Er_Agent -> Comet id is required.',
    replacingAgentRequiredMessage: 'Requires at least one agent to be replaced.',
    accNumNotMatched: 'The Comet Account # {acc_er_acct_num} on \'{account_name}\' doesn\'t match the Comet Account # on the Policy {policy_er_Acct_num}.',
    accNumMissingOnGroup: '\'{account_name}\' doesn\'t have a Comet Account # and will be assign to {policy_er_Acct_num} \'{policy_er_InsuredName}\'. Are you sure to continue?.',
    accNumNoGroup: 'After the BOR Request is processed, a new account for {policy_er_Acct_num} \'{policy_er_InsuredName}\' will be created. Are you sure to continue?.'
};
const FETCHXML = {
    AGENCY_TEMPLATE: `<fetch>
                <entity name="er_agent">
                    <attribute name="er_agentid" />
                    <attribute name="er_name" />
                    <attribute name="er_cometid" />
                    <attribute name="er_accountid" />
                    <filter type="and">
                        <condition attribute="statecode" operator="eq" value="0" />
                        <condition attribute="er_cometid" operator="not-null" />
                        <condition attribute="er_agenttype" operator="eq" value="122210002" />
                    </filter>
                    <link-entity name="er_account_er_agent" from="er_agentid" to="er_agentid" link-type="inner" alias="related">
                    <filter>
                        <condition attribute="accountid" operator="eq" value="{accountId}" />
                    </filter>
                    </link-entity>
                </entity>
            </fetch>`,
    IMPLICIT_AGENCY_TEMPLATE: `<fetch>
                <entity name="er_agent">
                     <attribute name="er_agentid" />
                    <attribute name="er_name" />
                    <attribute name="er_cometid" />
                    <attribute name="er_accountid" />
                    <filter type="or">
                        <condition attribute="er_accountid" operator="eq" value="{accountId}" />
                        <condition entityname="parent" attribute="accountid" operator="eq" value="{accountId}" />
                        <condition entityname="grandparent" attribute="accountid" operator="eq" value="{accountId}" />
                        <condition entityname="greatgrandparent" attribute="accountid" operator="eq" value="{accountId}" />
                    </filter>
                    <filter>
                         <condition attribute="statecode" operator="eq" value="0" />
                    </filter>
                    <link-entity name="account" from="accountid" to="er_accountid" link-type="outer" alias="child">
                         <attribute name="name" />
                    <link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="parent">
                        <attribute name="name" />
                        <link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="grandparent">
                        <attribute name="name" />
                        <link-entity name="account" from="parentaccountid" to="accountid" link-type="outer" alias="greatgrandparent">
                            <attribute name="name" />
                        </link-entity>
                        </link-entity>
                    </link-entity>
                    </link-entity>
                </entity>
                </fetch>`,
    SYSTEMUSER_TEMPLATE: `<fetch>
                <entity name="er_agent">
                    <attribute name="er_agentid" />
                    <attribute name="er_name" />
                    <attribute name="er_cometid" />
                    <filter type="and">
                        <condition attribute="statecode" operator="eq" value="0" />
                        <condition attribute="er_cometid" operator="not-null" />
                        <condition attribute="er_agenttype" operator="eq" value="122210001" />
                        <filter type="or">
                            <condition attribute="er_teamoruserid" operator="eq" value="{sytemUserId}" />
                        </filter>
                    </filter>
                </entity>
            </fetch>`,
    ENVIRONMENTVARIABLE_TEPLATE: `<fetch>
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
    BROKERAGENTS_TEMPLATE: `<fetch>
            <entity name="er_brokerofrecordrequestagent">
                <attribute name="er_agentid" />
                <attribute name="er_agentrole" />
                <attribute name="er_brokerofrecordrequestagentid" />
                <attribute name="er_commissionid" />
                <attribute name="er_commissiontype" />
                <attribute name="er_effectivedate" />
                <attribute name="er_isprimary" />
                <attribute name="er_isreplacingagent" />
                <attribute name="er_name" />
                <attribute name="er_BrokerOfRecordRequestid" />
                <filter>
                    <condition attribute="er_BrokerOfRecordRequestid" operator="eq" value="{brokerId}" />
                    <condition attribute="statecode" operator="eq" value="0" />
                </filter>
                <link-entity name="er_commissions" from="er_commissionsid" to="er_commissionid" link-type="outer" alias="commission">
                    <attribute name="er_agent_cov_comm_id" />
                </link-entity>
                <link-entity name="er_agent" from="er_agentid" to="er_agentid" link-type="outer" alias="agent">
                    <attribute name="er_cometid" />
                </link-entity>
            </entity>
        </fetch>`,
    COMMISSIONS_TEMPLATE: `<fetch>
            <entity name='er_commissions'>
                <attribute name='er_agentrole' />
                <attribute name='er_commissionsid' />
                <attribute name='er_commissiontype' />
                <attribute name='er_isprimary' />
                <attribute name='er_nonpay' />
                {filterXml}
            </entity>
            </fetch>`
};
const CONFIG = {
    environmentVariables: {
        sendPolicyToNCS: 'er_SendBORRequestToNCSTrigger',
    },
    HttpRequestParameters: {
        Method: 'POST',
        ContentType: "Content-Type",
        ApplicationType: "application/json"
    },
    EmptyGuid: '00000000-0000-0000-0000-000000000000'
};
const FORM = {
    Agents_SubGrid: "agents"
};
function onLoad(context) {
    const formContext = context.getFormContext();
    formContext.getAttribute(FIELDS.er_AgencyId).addOnChange(onAgencyChange);
    formContext.getAttribute(FIELDS.er_AccountExecutiveId).addOnChange(onAccountExecutiveChange);
    const groupFilterHandler = new GroupLookupHandler(context);
    groupFilterHandler.filterGroupLookup();
}
async function onAgencyChange(executionContext) {
    await UpdateAgency(executionContext, AGENTROLES.broker);
}
async function onAccountExecutiveChange(executionContext) {
    await UpdateAgency(executionContext, AGENTROLES.accountExecutive);
}
async function UpdateAgency(executionContext, agentrole) {
    var _a, _b;
    try {
        const formContext = executionContext.getFormContext();
        const borRequestid = formContext.data.entity.getId().replace(/[{}]/g, "");
        const agency = formContext.getAttribute(FIELDS.er_AgencyId).getValue();
        const accountExecutive = formContext.getAttribute(FIELDS.er_AccountExecutiveId).getValue();
        let agencyOrUserId = null;
        //Skip this if AccountExecutive or Agency changes on new BOR Request form.
        if (borRequestid) {
            if (agentrole == AGENTROLES.broker)
                agencyOrUserId = agency ? (_a = agency[0]) === null || _a === void 0 ? void 0 : _a.id.replace(/[{}]/g, "") : null;
            else
                agencyOrUserId = accountExecutive ? (_b = accountExecutive[0]) === null || _b === void 0 ? void 0 : _b.id.replace(/[{}]/g, "") : null;
            let errorMessages = [];
            await saveIfDirtyForm(formContext);
            let er_agents = agencyOrUserId ? await getERAgents(agencyOrUserId, agentrole) : null;
            const selectQuery = `?$select=${FIELDS.er_brokerofrecordrequestagentid}&$filter=(${FIELDS.er_BrokerOfRecordRequestid_value} eq ${borRequestid} and ${FIELDS.er_IsPrimary} eq true and ${FIELDS.er_agentrole} eq ${agentrole})`;
            await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.er_brokerofrecordrequestagent, selectQuery).then(async (results) => {
                if ((results === null || results === void 0 ? void 0 : results.entities.length) == 0 && agencyOrUserId) {
                    createBORAgent(formContext, agentrole, er_agents);
                }
                else {
                    for (let borRequestAgent of results.entities) {
                        const borRequestAgentid = borRequestAgent[FIELDS.er_brokerofrecordrequestagentid];
                        let record = {
                            er_isreplacingagent: true
                        };
                        record[ODATABINDKEYS.er_AgentId] = null;
                        if (er_agents && er_agents.length == 1) {
                            record[ODATABINDKEYS.er_AgentId] = `/${ENTITIES.er_agents}(${er_agents[0].er_agentid})`;
                        }
                        await Xrm.WebApi.updateRecord(ENTITIES.er_brokerofrecordrequestagent, borRequestAgentid, record).then((result) => {
                            console.log(result.id);
                            (0,_common__WEBPACK_IMPORTED_MODULE_0__.refreshGrid)(formContext, FORM.Agents_SubGrid);
                        }, (error) => {
                            let message = (error === null || error === void 0 ? void 0 : error.message) ? error.message : error;
                            if (!errorMessages.includes(message)) {
                                errorMessages.push(message);
                            }
                        });
                    }
                }
            }, (error) => {
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.borRequestAgentTitle, MESSAGES.borRequestAgentMessage + error.message, MESSAGES.ok);
            });
            if ((errorMessages === null || errorMessages === void 0 ? void 0 : errorMessages.length) > 0) {
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.borRequestAgentTitle, errorMessages.reverse().join('\n'), MESSAGES.ok);
            }
        }
    }
    catch (error) {
        (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.borRequestAgentTitle, MESSAGES.borRequestAgentMessage + error.message, MESSAGES.ok);
    }
}
async function createBORAgent(formContext, agentrole, er_agents) {
    var _a;
    let errorMessages = [];
    const borRequestid = formContext.data.entity.getId().replace(/[{}]/g, "");
    const policy = (_a = formContext.getAttribute(FIELDS.er_policyid)) === null || _a === void 0 ? void 0 : _a.getValue();
    const policyid = policy[0].id.replace(/[{}]/g, '');
    const filterXml = ` <filter>
                        <condition attribute='er_policyid' operator='eq' value='${policyid}' />
                        <condition attribute='er_isprimary' operator='eq' value='1' />
                        <condition attribute='er_agentrole' operator='eq' value='${agentrole}' />
                    </filter>`;
    const fetchXml = FETCHXML.COMMISSIONS_TEMPLATE.replace('{filterXml}', filterXml);
    const result = await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.er_commissions, `?fetchXml=${encodeURIComponent(fetchXml)}`);
    if (result && result.entities.length > 0) {
        const record = {
            er_isprimary: true,
            er_agentrole: result.entities[0][FIELDS.er_agentrole],
            er_nonpay: result.entities[0][FIELDS.er_nonpay],
            er_commissiontype: result.entities[0][FIELDS.er_commissiontype],
            er_isreplacingagent: true
        };
        record[ODATABINDKEYS.er_BrokerOfRecordRequestId] = `/${ENTITIES.er_brokerofrecordrequests}(${borRequestid})`;
        record[ODATABINDKEYS.er_commissionid] = `/${ENTITIES.er_commissionses}(${result.entities[0][FIELDS.er_commissionsid]})`;
        record[ODATABINDKEYS.er_AgentId] = null;
        if (er_agents && er_agents.length == 1) {
            record[ODATABINDKEYS.er_AgentId] = `/${ENTITIES.er_agents}(${er_agents[0].er_agentid})`;
        }
        await Xrm.WebApi.createRecord(ENTITIES.er_brokerofrecordrequestagent, record).then((result) => {
            console.log(result.id);
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.refreshGrid)(formContext, FORM.Agents_SubGrid);
        }, (error) => {
            let message = (error === null || error === void 0 ? void 0 : error.message) ? error.message : error;
            if (!errorMessages.includes(message)) {
                errorMessages.push(message);
            }
        });
        if ((errorMessages === null || errorMessages === void 0 ? void 0 : errorMessages.length) > 0) {
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.borRequestAgentTitle, errorMessages.reverse().join('\n'), MESSAGES.ok);
        }
    }
}
async function saveIfDirtyForm(formContext) {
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
async function getERAgents(accountId, agentrole) {
    let agents = [];
    let fetchXml;
    let results;
    if (agentrole == AGENTROLES.broker) {
        fetchXml = FETCHXML.AGENCY_TEMPLATE.replace(/{accountId}/g, accountId);
        results = await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.er_agent, `?fetchXml=${encodeURIComponent(fetchXml)}`);
        if (results.entities.length == 0) {
            fetchXml = FETCHXML.IMPLICIT_AGENCY_TEMPLATE.replace(/{accountId}/g, accountId);
            results = await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.er_agent, `?fetchXml=${encodeURIComponent(fetchXml)}`);
        }
    }
    else {
        fetchXml = FETCHXML.SYSTEMUSER_TEMPLATE.replace(/{sytemUserId}/g, accountId);
        results = await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.er_agent, `?fetchXml=${encodeURIComponent(fetchXml)}`);
    }
    for (let agent of results.entities) {
        agents.push({
            er_agentid: agent[FIELDS.er_agentid],
            er_accountid: agent[FIELDS.er_accountid_value]
        });
    }
    return agents;
}
async function EnableSendToNCStButton(formContext) {
    if (formContext.ui.getFormType() == 2) {
        const er_ncsrequestid = formContext.getAttribute(FIELDS.er_ncsrequestid).getValue();
        const statecode = formContext.getAttribute(FIELDS.statecode).getValue();
        if (!er_ncsrequestid && statecode == 0)
            return true;
    }
    return false;
}
async function sendToNCS(formContext) {
    processSendToNCSRequest(formContext);
}
async function processSendToNCSRequest(formContext) {
    var _a, _b;
    try {
        let policyId, policyRec;
        const borRequestid = formContext.data.entity.getId().replace(/[{}]/g, "");
        const policy = (_a = formContext.getAttribute(FIELDS.er_policyid)) === null || _a === void 0 ? void 0 : _a.getValue();
        if (policy) {
            policyId = policy[0].id.replace(/[{}]/g, '');
            policyRec = await Xrm.WebApi.retrieveRecord(ENTITIES.hsl_policy, policyId, `?$select=er_lastpaidto&$filter=(hsl_policyid eq ${policyId})`);
        }
        if (borRequestid) {
            await saveIfDirtyForm(formContext);
            const service = new BrokerOfRecordService(borRequestid);
            await service.RetrieveBORRequest();
            await service.RetieveBORRequestAgents();
            const validationMessages = service.ValidateBORRequestAndAgents();
            const validationMessagesForAccNum = service.ValidateBORRequestGroupAccNum();
            const hasAgents = service.IsCreateCommissionCase(policyRec);
            if ((validationMessages === null || validationMessages === void 0 ? void 0 : validationMessages.length) > 0) {
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.sendToNCSRequestTitle, validationMessages.join('\n'), MESSAGES.ok);
            }
            else if (validationMessagesForAccNum.accNumNotMatched) {
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.sendToNCSRequestTitle, validationMessagesForAccNum.accNumNotMatched, MESSAGES.ok);
            }
            else if (validationMessagesForAccNum.accNumMissingOnGroup || validationMessagesForAccNum.accNumNoGroup) {
                const confimStatus = await (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlertPromise)(MESSAGES.sendToNCSRequestTitle, (_b = validationMessagesForAccNum.accNumMissingOnGroup) !== null && _b !== void 0 ? _b : validationMessagesForAccNum.accNumNoGroup, MESSAGES.ok);
                if (confimStatus.confirmed) {
                    await service.TriggerNCSRequestFlow(formContext, hasAgents);
                }
            }
            else {
                await service.TriggerNCSRequestFlow(formContext, hasAgents);
            }
        }
    }
    catch (error) {
        (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.sendToNCSRequestTitle, error.message, MESSAGES.ok);
    }
}
class BrokerOfRecordService {
    constructor(BorRequestid) {
        this.borRequest = null;
        this.borAgents = [];
        this.borRequestid = "";
        this.borRequestid = BorRequestid;
    }
    async RetrieveBORRequest() {
        var _a, _b, _c;
        const brokerSelectQuery = `?$select=${FIELDS.er_AccountExecutive_value},${FIELDS.er_Agency_value},${FIELDS.er_departmentid_value},${FIELDS.er_ncsrequestid},${FIELDS.er_policyid_value},${FIELDS.er_groupid_value},${FIELDS.er_officeid_value},${FIELDS.er_acct_num},${FIELDS.er_insuredname}&$expand=${FIELDS.er_groupid}($select=${FIELDS_ACCOUNT.er_acct_num},${FIELDS_ACCOUNT.name})`;
        const result = await Xrm.WebApi.retrieveRecord(ENTITIES.er_brokerofrecordrequest, this.borRequestid, brokerSelectQuery);
        if (result) {
            this.borRequest = {
                er_brokerId: this.borRequestid,
                er_policyid: result[FIELDS.er_policyid_value],
                er_DepartmentId: result[FIELDS.er_departmentid_value] || null,
                er_AgencyId: result[FIELDS.er_Agency_value] || null,
                er_AccountExecutiveId: result[FIELDS.er_AccountExecutive_value] || null,
                er_ncsrequestid: result[FIELDS.er_ncsrequestid] || null,
                er_groupid: result[FIELDS.er_groupid_value] || null,
                er_officeid: result[FIELDS.er_officeid_value] || null,
                er_acct_num: result[FIELDS.er_acct_num] || null,
                er_insuredname: result[FIELDS.er_insuredname] || null,
                group_name: (_b = (_a = result[FIELDS.er_groupid]) === null || _a === void 0 ? void 0 : _a[FIELDS_ACCOUNT.name]) !== null && _b !== void 0 ? _b : null,
                group_acc_num: ((_c = result[FIELDS.er_groupid]) === null || _c === void 0 ? void 0 : _c[FIELDS_ACCOUNT.er_acct_num]) || null
            };
        }
    }
    async RetieveBORRequestAgents() {
        const fetchXml = FETCHXML.BROKERAGENTS_TEMPLATE.replace('{brokerId}', this.borRequestid);
        const encodedFetch = encodeURIComponent(fetchXml);
        const records = await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.er_brokerofrecordrequestagent, `?fetchXml=${encodedFetch}`);
        if (records.entities.length > 0) {
            this.borAgents = records.entities.map((result) => ({
                er_brokerId: this.borRequestid,
                er_brokerofrecordrequestagentid: result[FIELDS.er_brokerofrecordrequestagentid],
                er_name: result[FIELDS.er_name],
                er_CommissionsId: result[FIELDS.er_commissionid_value],
                er_AgentId: result[FIELDS.er_agentid_value],
                er_AgentRole: result[FIELDS.er_agentrole],
                er_IsReplacingAgent: result[FIELDS.er_isreplacingagent],
                er_CommissionType: result[FIELDS.er_commissiontype],
                er_EffectiveDate: result[FIELDS.er_effectivedate] ? new Date(result[FIELDS.er_effectivedate]) : null,
                er_cometid: result[FIELDS.er_cometid],
                er_agent_cov_comm_id: result[FIELDS.er_agent_cov_comm_id],
            }));
        }
    }
    IsCreateCommissionCase(policyRec) {
        var _a;
        let hasAgents = false;
        if (policyRec.er_lastpaidto)
            hasAgents = (_a = this.borAgents) === null || _a === void 0 ? void 0 : _a.some(agent => { var _a; return ((_a = agent === null || agent === void 0 ? void 0 : agent.er_EffectiveDate) === null || _a === void 0 ? void 0 : _a.toISOString()) <= new Date(policyRec.er_lastpaidto).toISOString() && agent.er_IsReplacingAgent; });
        return hasAgents;
    }
    ValidateBORRequestAndAgents() {
        const invalidFields = [];
        const brokerValidations = {
            policyRequiredMessage: this.borRequest.er_policyid,
            departmentRequiredMessage: this.borRequest.er_DepartmentId,
            agencyRequiredMessage: this.borRequest.er_AgencyId,
            //accountExecutiveRequiredMessage: this.borRequest.er_AccountExecutiveId
        };
        if (this.borRequest.er_ncsrequestid)
            invalidFields.push(MESSAGES.ncsrequestRequiredMessage);
        for (const [messageKey, value] of Object.entries(brokerValidations)) {
            if (!value) {
                invalidFields.push(MESSAGES[messageKey]);
            }
        }
        if (this.borAgents.length == 0)
            invalidFields.push(MESSAGES.brokerAgentsRequiredMessage);
        else if (!this.borAgents.find(agent => agent.er_IsReplacingAgent))
            invalidFields.push(MESSAGES.replacingAgentRequiredMessage);
        else {
            for (const agent of this.borAgents) {
                if (!agent.er_CommissionsId)
                    invalidFields.push(agent.er_name + ' : ' + MESSAGES.brokerAgentCommissionsRequiredMessage);
                if (agent.er_IsReplacingAgent) {
                    const agentValidations = {
                        brokerAgentRequiredMessage: agent.er_AgentId,
                        brokerAgentRoleRequiredMessage: agent.er_AgentRole,
                        brokerAgentCommissionTypeRequiredMessage: agent.er_CommissionType,
                        brokerAgentEffectiveDateRequiredMessage: agent.er_EffectiveDate,
                        brokerAgentCometIdRequiredMessage: agent.er_cometid,
                    };
                    for (const [messageKey, value] of Object.entries(agentValidations)) {
                        if (!value) {
                            invalidFields.push(agent.er_name + ' : ' + MESSAGES[messageKey]);
                        }
                    }
                }
            }
        }
        return invalidFields;
    }
    ValidateBORRequestGroupAccNum() {
        var _a, _b, _c, _d;
        const accNumValidations = {
            accNumNotMatched: null,
            accNumMissingOnGroup: null,
            accNumNoGroup: null,
        };
        if (this.borRequest.er_acct_num && this.borRequest.group_acc_num && this.borRequest.er_acct_num != this.borRequest.group_acc_num) {
            const accNumNotMatchedMsg = MESSAGES.accNumNotMatched.replace('{acc_er_acct_num}', this.borRequest.group_acc_num).replace('{account_name}', (_a = this.borRequest.group_name) === null || _a === void 0 ? void 0 : _a.toUpperCase().trim()).replace('{policy_er_Acct_num}', this.borRequest.er_acct_num);
            accNumValidations.accNumNotMatched = accNumNotMatchedMsg;
        }
        else if (this.borRequest.er_groupid && !this.borRequest.group_acc_num) {
            const accNumMissingOnGroupmsg = MESSAGES.accNumMissingOnGroup.replace('{account_name}', (_b = this.borRequest.group_name) === null || _b === void 0 ? void 0 : _b.toUpperCase().trim()).replace('{policy_er_Acct_num}', this.borRequest.er_acct_num).replace('{policy_er_InsuredName}', (_c = this.borRequest.er_insuredname) === null || _c === void 0 ? void 0 : _c.toUpperCase().trim());
            accNumValidations.accNumMissingOnGroup = accNumMissingOnGroupmsg;
        }
        else if (!this.borRequest.er_groupid) {
            const accNumNoGroupMsg = MESSAGES.accNumNoGroup.replace('{policy_er_Acct_num}', this.borRequest.er_acct_num).replace('{policy_er_InsuredName}', (_d = this.borRequest.er_insuredname) === null || _d === void 0 ? void 0 : _d.toUpperCase().trim());
            accNumValidations.accNumNoGroup = accNumNoGroupMsg;
        }
        return accNumValidations;
    }
    async TriggerNCSRequestFlow(formContext, createCommission) {
        var _a, _b;
        let policyId;
        let sentAlertMessage;
        if (createCommission)
            sentAlertMessage = MESSAGES.sendToNCSRequestMessage + "\n\n" + MESSAGES.commissionCaseMEssage;
        else
            sentAlertMessage = MESSAGES.sendToNCSRequestMessage;
        const flowURL = await this.RetrieveSentToNCSFlowUrl();
        const policy = (_a = formContext.getAttribute(FIELDS.er_policyid)) === null || _a === void 0 ? void 0 : _a.getValue();
        const ncsrequestid = (_b = formContext.getAttribute(FIELDS.er_ncsrequestid)) === null || _b === void 0 ? void 0 : _b.getValue();
        if (policy)
            policyId = policy[0].id.replace(/[{}]/g, '');
        if (flowURL) {
            const requestBody = {
                brokerofrecordrequestid: this.borRequest.er_brokerId,
                triggeredby: Xrm.Utility.getGlobalContext().userSettings.userId.replace('{', '').replace('}', ''),
                policyid: policyId,
                createcommission: createCommission
            };
            let request = new XMLHttpRequest();
            request.open(CONFIG.HttpRequestParameters.Method, flowURL, false);
            request.setRequestHeader(CONFIG.HttpRequestParameters.ContentType, CONFIG.HttpRequestParameters.ApplicationType);
            request.onreadystatechange = async () => {
                if (request.readyState === 4) {
                    (0,_common__WEBPACK_IMPORTED_MODULE_0__.showAlert)(MESSAGES.sendToNCSRequestTitle, sentAlertMessage, MESSAGES.ok)
                        .then(async ({ confirmed, reason }) => {
                        if (confirmed) {
                            formContext.data.refresh().then(() => {
                                formContext.ui.refreshRibbon(true);
                            });
                        }
                    })
                        .catch(error => {
                        (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.sendToNCSRequestTitle, (error === null || error === void 0 ? void 0 : error.message) ? error.message : error, MESSAGES.ok);
                    });
                }
                else {
                    (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.sendToNCSRequestTitle, MESSAGES.flowErrorMessage + request.statusText, MESSAGES.ok);
                }
            };
            request.send(JSON.stringify(requestBody));
        }
        else {
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.sendToNCSRequestTitle, MESSAGES.sendToNCSURLMissing, MESSAGES.ok);
        }
    }
    async RetrieveSentToNCSFlowUrl() {
        let flowURL;
        const fetchXml = FETCHXML.ENVIRONMENTVARIABLE_TEPLATE.replace('{variable_name}', CONFIG.environmentVariables.sendPolicyToNCS);
        const encodedFetch = encodeURIComponent(fetchXml);
        await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.environmentvariablevalue, `?fetchXml=${encodedFetch}`).then((result) => {
            if (result.entities.length > 0) {
                flowURL = result.entities[0].value;
            }
        }, (error) => {
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.sendToNCSRequestTitle, error.message, MESSAGES.ok);
        });
        return flowURL;
    }
}
class GroupLookupHandler {
    constructor(executionContext) {
        this.preSearchHandler = () => {
            const groupControl = this.formContext.getControl(FIELDS.er_groupid);
            groupControl.addCustomFilter(this.searchFilterCondition, ENTITIES.account);
        };
        this.formContext = executionContext.getFormContext();
        this.initialize();
    }
    initialize() {
        const officeControl = this.formContext.getAttribute(FIELDS.er_officeid);
        if (officeControl) {
            officeControl.addOnChange(() => this.filterGroupLookup(true));
        }
        const agencyControl = this.formContext.getAttribute(FIELDS.er_AgencyId);
        if (agencyControl) {
            agencyControl.addOnChange(() => this.filterGroupLookup(true));
        }
    }
    async filterGroupLookup(isLookupChanged = false) {
        var _a, _b;
        if (isLookupChanged)
            this.formContext.getAttribute(FIELDS.er_groupid).setValue(null);
        const agency = (_a = this.formContext.getAttribute(FIELDS.er_AgencyId)) === null || _a === void 0 ? void 0 : _a.getValue();
        const office = (_b = this.formContext.getAttribute(FIELDS.er_officeid)) === null || _b === void 0 ? void 0 : _b.getValue();
        this.agencyId = null;
        this.officeId = null;
        if (agency)
            this.agencyId = agency[0].id.replace(/[{}}]/g, '');
        if (office)
            this.officeId = office[0].id.replace(/[{}}]/g, '');
        this.setOfficeLookup();
        return;
    }
    setOfficeLookup() {
        const groupControl = this.formContext.getControl(FIELDS.er_groupid);
        groupControl.removePreSearch(this.preSearchHandler);
        let conditions = '';
        if (!this.officeId && !this.agencyId) {
            conditions += this.getFilterCondition(FIELDS_ACCOUNT.er_currentbroker, CONFIG.EmptyGuid);
        }
        else {
            if (this.officeId) {
                conditions += this.getFilterCondition(FIELDS_ACCOUNT.er_officeid, this.officeId);
            }
            if (this.agencyId) {
                conditions += this.getFilterCondition(FIELDS_ACCOUNT.er_currentbroker, this.agencyId);
            }
        }
        //Included type-Emp group/Individual/medicare
        this.searchFilterCondition = `<filter type="and"><condition attribute="er_accounttypechoice" operator="in"><value>4</value><value>5</value><value>6</value></condition><filter type="and"> ${conditions}</filter></filter>`;
        groupControl.addPreSearch(this.preSearchHandler);
    }
    getFilterCondition(fieldName, fieldValue) {
        return `<condition attribute='${fieldName}' operator="eq" value="${fieldValue}"></condition>`;
    }
}

})();

(er = typeof er === "undefined" ? {} : er).form_brokerofrecordrequest = __webpack_exports__;
/******/ })()
;
//# sourceMappingURL=maps/form_brokerofrecordrequest.js.map
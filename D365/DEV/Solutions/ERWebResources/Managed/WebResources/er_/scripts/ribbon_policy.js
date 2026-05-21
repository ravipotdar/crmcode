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
/*!***********************************!*\
  !*** ./src/code/ribbon_policy.ts ***!
  \***********************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EnableBORRequestButton: () => (/* binding */ EnableBORRequestButton),
/* harmony export */   EnableRewriteButton: () => (/* binding */ EnableRewriteButton),
/* harmony export */   EnableSendToNCS: () => (/* binding */ EnableSendToNCS),
/* harmony export */   NewAgentNewCarrier: () => (/* binding */ NewAgentNewCarrier),
/* harmony export */   SameAgentNewCarrier: () => (/* binding */ SameAgentNewCarrier),
/* harmony export */   SameAgentSameCarrier: () => (/* binding */ SameAgentSameCarrier),
/* harmony export */   createBORRequestAndAgent: () => (/* binding */ createBORRequestAndAgent),
/* harmony export */   executePolicyMerge: () => (/* binding */ executePolicyMerge),
/* harmony export */   getPolicyDetails: () => (/* binding */ getPolicyDetails),
/* harmony export */   onSendToNCSClicked: () => (/* binding */ onSendToNCSClicked),
/* harmony export */   processPolicyMerge: () => (/* binding */ processPolicyMerge),
/* harmony export */   validatePolicyMerge: () => (/* binding */ validatePolicyMerge)
/* harmony export */ });
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./common */ "./src/code/common.ts");

//#endregion
//#region  Enum
var DIVISION;
(function (DIVISION) {
    DIVISION[DIVISION["EmersonRogers"] = 51] = "EmersonRogers";
    DIVISION[DIVISION["Mba"] = 52] = "Mba";
})(DIVISION || (DIVISION = {}));
var ACCOUNT_TYPE;
(function (ACCOUNT_TYPE) {
    ACCOUNT_TYPE[ACCOUNT_TYPE["EmployerGroup"] = 4] = "EmployerGroup";
    ACCOUNT_TYPE[ACCOUNT_TYPE["Individual"] = 5] = "Individual";
    ACCOUNT_TYPE[ACCOUNT_TYPE["Medicare"] = 6] = "Medicare";
})(ACCOUNT_TYPE || (ACCOUNT_TYPE = {}));
var COMMISSION_TYPE;
(function (COMMISSION_TYPE) {
    COMMISSION_TYPE[COMMISSION_TYPE["Pemp"] = 3] = "Pemp";
})(COMMISSION_TYPE || (COMMISSION_TYPE = {}));
var POLICY_STATUS;
(function (POLICY_STATUS) {
    POLICY_STATUS[POLICY_STATUS["Active"] = 1] = "Active";
})(POLICY_STATUS || (POLICY_STATUS = {}));
//endregion
//#region Constants
let FIELDS = {
    policy: {
        er_case_cov_id: 'er_case_cov_id',
        hsl_effectivedate: 'hsl_effectivedate',
        er_addpolicyinncs: 'er_addpolicyinncs',
        er_ncsrequestid: 'er_ncsrequestid',
        er_premiumpayment: 'er_premiumpayment',
        er_paymentfrequencyid: 'er_paymentfrequencyid',
        er_accountexecutiveid: 'er_accountexecutiveid',
        er_acct_num: 'er_acct_num',
        er_acq_type: 'er_acq_type',
        er_associationid: 'er_associationid',
        er_renewaldate: 'er_renewaldate',
        er_departmentgrouping: 'er_departmentgrouping',
        er_branch: 'er_branch',
        er_brokerid: 'er_brokerid',
        er_isstandardcommission: 'er_isstandardcommission',
        er_carrier_customer_id: 'er_carrier_customer_id',
        er_commissioncarrierid: 'er_commissioncarrierid',
        er_commissiontype: 'er_commissiontype',
        er_departmentid: 'er_departmentid',
        er_eligibleemployees: 'er_eligibleemployees',
        er_insurancecarrierid: 'er_insurancecarrierid',
        er_newbusinesseffectivedate: 'er_newbusinesseffectivedate',
        er_standardcommissiontypecode: 'er_standardcommissiontypecode',
        er_numenrolled: 'er_numenrolled',
        er_option: 'er_option',
        er_originationdate: 'er_originationdate',
        er_ren_mode: 'er_ren_mode',
        er_stateid: 'er_stateid',
        er_agencyid: 'er_agencyid',
        hsl_groupid: 'hsl_groupid',
        hsl_lineofbusinessid: 'hsl_lineofbusinessid',
        hsl_policynumber: 'hsl_policynumber',
        ownerid: 'ownerid',
        owningbusinessunit: 'owningbusinessunit',
        transactioncurrencyid: 'transactioncurrencyid',
        er_officeid: 'er_officeid',
        er_previouspolicyid: 'er_previouspolicyid',
        er_AccountExecutiveType: "_er_accountexecutiveid_value@Microsoft.Dynamics.CRM.lookuplogicalname",
        er_groupsizecode: 'er_groupsizecode',
        statecode: 'statecode',
        statuscode: 'statuscode'
    },
    commissions: {
        er_agentid: 'er_agentid',
        er_agentrole: 'er_agentrole',
        er_isprimary: 'er_isprimary',
        er_nonpay: 'er_nonpay',
        ownerid: 'ownerid',
        owneridtype: 'owneridtype',
        owningbusinessunit: 'owningbusinessunit',
        transactioncurrencyid: 'transactioncurrencyid',
        er_policyid: 'er_policyid'
    }
};
const ENTITIES = {
    hsl_policy: 'hsl_policy',
    er_brokerofrecordrequest: 'er_brokerofrecordrequest',
    er_brokerofrecordrequests: 'er_brokerofrecordrequests',
    er_brokerofrecordrequestagent: 'er_brokerofrecordrequestagent',
    er_commissions: 'er_commissions',
    er_commissionses: 'er_commissionses',
    hsl_policies: 'hsl_policies',
    er_departments: 'er_departments',
    er_department: 'er_department',
    accounts: 'accounts',
    systemusers: 'systemusers',
    er_agents: 'er_agents',
    hsl_state: 'hsl_state',
    er_offices: 'er_offices',
    er_office: 'er_office',
    account: 'account',
    er_carrierlineofbusiness: 'er_carrierlineofbusiness',
    er_paymentfrequency: 'er_paymentfrequency',
    hsl_lineofbusiness: 'hsl_lineofbusiness'
};
const POLICYFIELDS = {
    hsl_PolicyId: "hsl_policyid",
    er_AccountExecutiveId: "_er_accountexecutiveid_value",
    er_AgencyId: "_er_agencyid_value",
    er_CaseCovId: "er_case_cov_id",
    er_DepartmentId: "_er_departmentid_value",
    er_NcsRequestId: "er_ncsrequestid",
    er_BrokerOfRecordRequestid: '_er_BrokerOfRecordRequestid_value',
    er_acct_num: "er_acct_num",
    er_insuredname: "er_insuredname",
    hsl_groupid: "_hsl_groupid_value",
    er_officeid: "_er_officeid_value",
    hsl_name: "hsl_name",
    hsl_policynumber: "hsl_policynumber"
};
const COMMISSIONFIELDS = {
    er_CommissionsId: "er_commissionsid",
    er_AgentId: "_er_agentid_value",
    er_AgentRole: "er_agentrole",
    er_AgentCovCommId: "er_agent_cov_comm_id",
    er_CommissionType: "er_commissiontype",
    er_EffectiveDate: "er_effectivedate",
    er_ExpirationDate: "er_expirationdate",
    er_NonPay: "er_nonpay",
    er_IsPrimary: "er_isprimary",
    er_policyid_value: '_er_policyid_value'
};
const BINDINGFIELDS = {
    er_PolicyId: "er_PolicyId@odata.bind",
    er_DepartmentId: "er_DepartmentId@odata.bind",
    er_AgencyId: "er_AgencyId@odata.bind",
    er_AccountExecutiveId: "er_AccountExecutiveId@odata.bind",
    er_CommissionId: "er_CommissionId@odata.bind",
    er_AgentId: "er_AgentId@odata.bind",
    er_BrokerOfRecordRequestId: "er_BrokerOfRecordRequestId@odata.bind",
    er_officeid: "er_officeid@odata.bind",
    er_groupid: "er_groupid@odata.bind",
    er_insuredname: "er_insuredname",
    er_acct_num: "er_acct_num"
};
const MESSAGES = {
    brokerMissing: `Broker's commission is missing on this policy.`,
    nonPrimaryCommissionTypeMissing: 'Commission Type is missing for Non Primary Commission(s).',
    agentMissingInBroker: `The COMET Agent is missing from Broker's commission on this policy.`,
    accountExecutiveMissing: `Account Executive's commission is missing on this policy.`,
    agentMissingInAE: `The COMET Agent is missing from the Account Executive's commission on this policy.`,
    brokerAndAEMissing: `Broker's commission and Account Executive's commission are missing on this policy.`,
    invalidLOBInsurance: `Insurance Carrier and Lines of Business are not listed in Carrier Lines of Business as Valid for Insurance.`,
    invalidLOBCommission: `Commission Carrier and Lines of Business are not listed in Carrier Lines of Business as Valid for Commission.`,
    cometAccountMissingNotification: 'Group/Individual is missing an Comet Account Number',
    formNotificationTypeInfo: 'INFO',
    ncsFormNotification: 'ncsFormNotification',
    cometAccountNotificationId: 'CometAccountNumberInfo',
    ncsSaveNotification: 'Policy will be sent to NCS once it is saved',
    ok: 'OK',
    sendToNCSTitle: 'Send Policy to NCS Validation',
    invalidStatusMessage: 'Staus Reason is not active. The policy will not be sent to NCS',
    ncsRequestIDExists: 'This policy is already in NCS under request# {requestid}',
    policyValidateProgress: 'Validating Policy...',
    createBrokerOfRecordRequestTitle: 'Create Broker Of Record Request',
    enableBORRequestButtonTitle: 'Enable BOR Request Button',
    updatePolicyWithBORRequestTitle: 'Update Policy With BOR Request',
    createBrokerOfRecordRequestAgentTitle: 'Create Broker Of Record Request Agent',
    createBORRequestInProgress: 'Creation of BOR Request is in Progress',
    agencyIdRequiredMessage: 'Agency (er_agencyid) required',
    departmentIdRequiredMessage: 'Department (er_departmentid) required',
    policyIdRequiredMessage: 'Policy (hsl_policyid) required',
    completeRequiredFields: 'All required fields must be completed before proceeding BOR Request.',
    processPolicyMergeTitle: 'Process Policy Merge',
    processPolicyMergeConfirmation: 'Are you sure you want to merge the selected policies?.  \n\nPrimary/Master Policy: {primarypolicyno}\nSecondary Policy: {secondarypolicyno}',
    processPolicyMergeInProgress: 'Please wait. Policy Merge is in process.',
    processPolicyMergeApi: 'er_MergePolicy',
    processPolicyMergeSelectTwoAlert: 'Please select exactly two Policy rows to proceed.',
    processPolicyMergeSelectOneCometIdAlert: 'Only one record can have a Comet Coverage Id (er_case_cov_id). It is acceptable if neither record has a Comet Coverage Id.',
    processPolicyMergeSuccess: 'Policy merge completed successfully.',
    processPolicyMergeNotes: 'If you need to switch the Master and Secondary, change the sort order of the view and then re-select for merge.',
    processPolicyMergeFailure: 'Failed to processed Policy Merge. Please try again.\n\n Error: {errormessage}',
    cometAccNumberMissing: 'Comet Account is Missing.  Do you want to search or create one now?',
    cometAccNumberTitle: 'Comet Account Number',
    policyGroupMissing: 'Policy is missing Group.',
    agencyAccountTypeMissing: 'Agency does not have account type.',
    agencyInvalidAccountType: `Agency account type should be either Employer Group, Individual or Medicare.`,
    stateEmpty: 'Group/Individual state cannot be empty.',
    zipCodeEmpty: 'Group/Individual Zip Code cannot be empty.',
    employerGroupNameEempty: 'Employer Group Name cannot be empty on Group/Individual.',
    primaryContactNameEmpty: 'Primary Contact First Name and Last Name cannot be blank on Group/Individual.',
    divisionEmpty: 'Policy division cannot be empty.',
    paymentFrequencyEmpty: 'Payment Frequency cannot be empty.',
    renModeIdMissing: `Payment Frequency of {frequencyName} is missing the NCS/Comet ren_mode_id.`,
    premiumPaymentEmpty: `Premium Payment cannot be null.`,
    acquisitionEmpty: 'Acquisition Type cannot be empty.',
    departmentEmpty: 'Department(with department type) cannot be empty.',
    officeEmpty: 'Office cannot be empty.',
    policyStateEmpty: 'State cannot be empty.',
    stateAbrEmpty: 'State abbreviation cannot be empty.',
    lobEmpty: 'Line of Business is missing.',
    lobInsTypeMissing: `The '{lob}' line of business is not valid for NCS/Comet.`,
    commissionCarrierEmpty: 'Commission Carrier(with carrier comet id) cannot be empty.',
    insuranceCarrierEmpty: 'Insurance Carrier(with carrier comet id) cannot be empty.',
    commissionTypeEmpty: 'Commission Type cannot be empty.',
    eligibleEmpNumberEmpty: 'Number of Eligible Employees cannot be empty.',
    enrolledNumberEmpty: 'Number of Enrolled cannot be empty.',
    policyNumberEpty: 'Policy Number cannot be empty.',
    newBusinessEffDateEmpty: 'New Business Effective Date cannot be empty.',
    originationDateEmpty: 'Origination Date cannot be empty.',
    renewalDateEmpty: 'Renewal Date cannot be empty.',
    departmentGroupingEmpty: 'Department Grouping cannot be empty.',
    standardCommissionEmpty: 'Is Standard Commission cannot be empty.',
    standardCommissionTypeEmpty: 'Standard Commission Type cannot be empty.',
    previousCometIdEmpty: 'Previous policy comet coverage id cannot be empty.',
    policyEffectiveDateEmpty: 'Effective Date cannot be empty.',
    associationEmpty: 'Association(with Association Comet ID) cannot be empty.',
    policyCometAccEmpty: 'Policy comet account number cannot be empty',
};
//#endregion
//#region Config
const CONFIG = {
    NnonPrimaryComissions: `<fetch>
                      <entity name="er_commissions">
                        <attribute name="er_commissionsid" />
                        <filter>
                          <condition attribute="er_isprimary" operator="eq" value="0" />
                          <condition attribute="er_agent_cov_comm_id" operator="null" />
                          <condition attribute="statecode" operator="eq" value="0" />
                          <condition attribute="er_commissiontype" operator="null" />
                          <condition attribute="er_policyid" operator="eq" value="{policyid}" />
                        </filter>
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
    policyGroupFetch: `<fetch>
                    <entity name="account">
                      <attribute name="address1_postalcode" />
                      <attribute name="er_accounttypechoice" />
                      <attribute name="er_acct_num" />
                      <attribute name="er_employergroupname" />
                      <attribute name="hsl_stateid" />
                      <attribute name="name" />
                      <attribute name="primarycontactid" />
                      <filter>
                        <condition attribute="accountid" operator="eq" value="{accountid}" />
                      </filter>
                      <link-entity name="hsl_state" from="hsl_stateid" to="hsl_stateid" link-type="outer" alias="ac_st">
                        <attribute name="hsl_abbreviation" />
                      </link-entity>
                      <link-entity name="contact" from="contactid" to="primarycontactid" link-type="outer" alias="ac_con">
                        <attribute name="firstname" />
                        <attribute name="lastname" />
                      </link-entity>
                    </entity>
                  </fetch>`
};
//#region functions
function SameAgentSameCarrier(formContext) {
    let includePolicyColumns = new Set([FIELDS.policy.er_accountexecutiveid, FIELDS.policy.er_acct_num, FIELDS.policy.er_associationid,
        FIELDS.policy.er_branch, FIELDS.policy.er_brokerid, FIELDS.policy.er_commissiontype, FIELDS.policy.er_carrier_customer_id, FIELDS.policy.er_commissioncarrierid,
        FIELDS.policy.er_departmentid, FIELDS.policy.er_eligibleemployees, FIELDS.policy.er_insurancecarrierid,
        FIELDS.policy.er_newbusinesseffectivedate, FIELDS.policy.er_numenrolled, FIELDS.policy.er_option, FIELDS.policy.er_originationdate, FIELDS.policy.er_ren_mode, FIELDS.policy.er_stateid,
        FIELDS.policy.hsl_groupid, FIELDS.policy.hsl_lineofbusinessid, FIELDS.policy.er_agencyid,
        FIELDS.policy.hsl_policynumber, FIELDS.policy.ownerid, FIELDS.policy.owningbusinessunit, FIELDS.policy.transactioncurrencyid, FIELDS.policy.er_officeid,
        FIELDS.policy.er_previouspolicyid, FIELDS.policy.er_groupsizecode
    ]);
    let includeCommissionsColumn = new Set([FIELDS.commissions.er_agentid, FIELDS.commissions.er_agentrole, FIELDS.commissions.er_isprimary, FIELDS.commissions.er_nonpay,
        FIELDS.commissions.ownerid, FIELDS.commissions.owneridtype, FIELDS.commissions.owningbusinessunit, FIELDS.commissions.transactioncurrencyid,
        FIELDS.commissions.er_policyid
    ]);
    clonePolicy(formContext, includePolicyColumns, includeCommissionsColumn);
}
function SameAgentNewCarrier(formContext) {
    let includePolicyColumns = new Set([FIELDS.policy.er_accountexecutiveid, FIELDS.policy.er_acct_num, FIELDS.policy.er_associationid,
        FIELDS.policy.er_branch, FIELDS.policy.er_brokerid, FIELDS.policy.er_commissiontype, FIELDS.policy.er_departmentid, FIELDS.policy.er_eligibleemployees,
        FIELDS.policy.er_newbusinesseffectivedate, FIELDS.policy.er_numenrolled, FIELDS.policy.er_option, FIELDS.policy.er_ren_mode, FIELDS.policy.er_stateid,
        FIELDS.policy.hsl_groupid, FIELDS.policy.hsl_lineofbusinessid, FIELDS.policy.er_agencyid,
        FIELDS.policy.hsl_policynumber, FIELDS.policy.ownerid, FIELDS.policy.owningbusinessunit, FIELDS.policy.transactioncurrencyid, FIELDS.policy.er_officeid,
        FIELDS.policy.er_previouspolicyid, FIELDS.policy.er_groupsizecode
    ]);
    let includeCommissionsColumn = new Set([FIELDS.commissions.er_agentid, FIELDS.commissions.er_agentrole, FIELDS.commissions.er_isprimary, FIELDS.commissions.er_nonpay,
        FIELDS.commissions.ownerid, FIELDS.commissions.owneridtype, FIELDS.commissions.owningbusinessunit, FIELDS.commissions.transactioncurrencyid,
        FIELDS.commissions.er_policyid
    ]);
    clonePolicy(formContext, includePolicyColumns, includeCommissionsColumn);
}
function NewAgentNewCarrier(formContext) {
    let includePolicyColumns = new Set([FIELDS.policy.er_acct_num, FIELDS.policy.er_associationid,
        FIELDS.policy.er_branch, FIELDS.policy.er_commissiontype, FIELDS.policy.er_departmentid, FIELDS.policy.er_eligibleemployees,
        FIELDS.policy.er_newbusinesseffectivedate, FIELDS.policy.er_numenrolled, FIELDS.policy.er_option, FIELDS.policy.er_ren_mode, FIELDS.policy.er_stateid,
        FIELDS.policy.hsl_groupid, FIELDS.policy.hsl_lineofbusinessid,
        FIELDS.policy.hsl_policynumber, FIELDS.policy.ownerid, FIELDS.policy.owningbusinessunit, FIELDS.policy.transactioncurrencyid, FIELDS.policy.er_officeid,
        FIELDS.policy.er_previouspolicyid, FIELDS.policy.er_groupsizecode
    ]);
    //@ts-ignore
    Hsl.Cloning.cloneTree({
        target: { entityType: formContext.data.entity.getEntityName(), id: formContext.data.entity.getId() },
        //showCrudStatsOnFinish: true, // useful during development
        onCloneCreating: {
            hsl_policy: function (ctx) {
                const previousPolicyRef = {
                    id: ctx.sourceRecord.id,
                    entityType: ctx.sourceRecord.entityType
                    //name:ctx.sourceRecord.hsl_name
                };
                ctx.cloneRecord.er_previouspolicyid = previousPolicyRef;
                let clone = ctx.cloneRecord;
                Object.keys(clone).forEach(function (attr) {
                    if (attr != 'entityType' && attr != 'id') {
                        if (!includePolicyColumns.has(attr))
                            delete clone[attr];
                    }
                });
            },
        },
        onSuccess: function (ctx) {
            // If the clone was successful, disable the default dialog and 
            // open the cloned record in a new window.
            if (ctx.success && ctx.primaryClone) {
                ctx.disableDefaultDialog();
                formContext.data.entity.save();
                let entityFormOptions = {};
                entityFormOptions["entityName"] = ctx.primaryClone.entityType;
                entityFormOptions["entityId"] = ctx.primaryClone.id;
                entityFormOptions["openInNewWindow"] = false;
                Xrm.Navigation.openForm(entityFormOptions);
            }
        }
    });
}
function clonePolicy(formContext, includePolicyColumns, includeCommissionsColumn) {
    //@ts-ignore
    Hsl.Cloning.cloneTree({
        target: { entityType: formContext.data.entity.getEntityName(), id: formContext.data.entity.getId() },
        children: [
            {
                entity: "er_commissions", parentLookup: FIELDS.commissions.er_policyid,
            }
        ],
        //showCrudStatsOnFinish: true, // useful during development
        onCloneCreating: {
            hsl_policy: function (ctx) {
                const previousPolicyRef = {
                    id: ctx.sourceRecord.id,
                    entityType: ctx.sourceRecord.entityType
                };
                ctx.cloneRecord.er_previouspolicyid = previousPolicyRef;
                let clone = ctx.cloneRecord;
                Object.keys(clone).forEach(function (attr) {
                    if (attr != 'entityType' && attr != 'id') {
                        if (!includePolicyColumns.has(attr))
                            delete clone[attr];
                    }
                });
            },
            er_commissions: function (ctx) {
                const nameAttr = ctx.entityMetadata.PrimaryNameAttribute;
                ctx.cloneRecord[nameAttr] = "Clone - " + ctx.cloneRecord[nameAttr];
                let clone = ctx.cloneRecord;
                Object.keys(clone).forEach(function (attr) {
                    if (attr != 'entityType' && attr != 'id') {
                        if (!includeCommissionsColumn.has(attr))
                            delete clone[attr];
                    }
                });
            },
        },
        onSuccess: function (ctx) {
            // If the clone was successful, disable the default dialog and 
            // open the cloned record in a new window.
            if (ctx.success && ctx.primaryClone) {
                ctx.disableDefaultDialog();
                formContext.data.entity.save();
                let entityFormOptions = {};
                entityFormOptions["entityName"] = ctx.primaryClone.entityType;
                entityFormOptions["entityId"] = ctx.primaryClone.id;
                entityFormOptions["openInNewWindow"] = false;
                Xrm.Navigation.openForm(entityFormOptions);
            }
        }
    });
}
async function createBORRequestAndAgent(formContext) {
    try {
        const isValid = formContext.data.entity.isValid();
        // verify the all the required fields are completed.
        if (isValid) {
            await (0,_common__WEBPACK_IMPORTED_MODULE_0__.saveIfIsDirtyForm)(formContext);
            const policyId = formContext.data.entity.getId().replace(/[{}]/g, "") || null;
            const policySelectQuery = Object.values(POLICYFIELDS).join(",");
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(true, MESSAGES.createBORRequestInProgress);
            await Xrm.WebApi.retrieveRecord(ENTITIES.hsl_policy, policyId, `?$select=${policySelectQuery}`).then(async (result) => {
                const policy = {
                    hsl_policyid: policyId,
                    er_accountexecutiveid: result[POLICYFIELDS.er_AccountExecutiveId] || null,
                    er_accountexecutivetype: result[FIELDS.policy.er_AccountExecutiveType] || null,
                    er_agencyid: result[POLICYFIELDS.er_AgencyId] || null,
                    er_case_cov_id: result[POLICYFIELDS.er_CaseCovId] || null,
                    er_departmentid: result[POLICYFIELDS.er_DepartmentId] || null,
                    er_ncsrequestid: result[POLICYFIELDS.er_NcsRequestId] || null,
                    er_acct_num: result[POLICYFIELDS.er_acct_num] || null,
                    er_insuredname: result[POLICYFIELDS.er_insuredname] || null,
                    hsl_groupid: result[POLICYFIELDS.hsl_groupid] || null,
                    er_officeid: result[POLICYFIELDS.er_officeid] || null
                };
                const errors = validatePolicyFields(policy);
                if (errors.length > 0) {
                    (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
                    (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.createBrokerOfRecordRequestTitle, errors.join('\n'), MESSAGES.ok);
                }
                else {
                    await createBrokerOfRecordRequest(policy);
                    (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
                }
            }, (error) => {
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.createBrokerOfRecordRequestTitle, error.message, MESSAGES.ok);
            });
        }
        else {
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.createBrokerOfRecordRequestTitle, MESSAGES.completeRequiredFields, MESSAGES.ok);
        }
    }
    catch (error) {
        (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
        (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.createBrokerOfRecordRequestTitle, error.message, MESSAGES.ok);
    }
}
function validatePolicyFields(policy) {
    const missingFields = [];
    if (!policy.er_agencyid)
        missingFields.push(MESSAGES.agencyIdRequiredMessage);
    if (!policy.er_departmentid)
        missingFields.push(MESSAGES.departmentIdRequiredMessage);
    if (!policy.hsl_policyid)
        missingFields.push(MESSAGES.policyIdRequiredMessage);
    return missingFields;
}
async function createBrokerOfRecordRequest(policy) {
    let record = {};
    record[BINDINGFIELDS.er_PolicyId] = `/${ENTITIES.hsl_policies}(${policy.hsl_policyid})`;
    record[BINDINGFIELDS.er_DepartmentId] = `/${ENTITIES.er_departments}(${policy.er_departmentid})`;
    record[BINDINGFIELDS.er_AgencyId] = `/${ENTITIES.accounts}(${policy.er_agencyid})`;
    if (policy.er_officeid) {
        record[BINDINGFIELDS.er_officeid] = `/${ENTITIES.er_offices}(${policy.er_officeid})`;
    }
    if (policy.hsl_groupid) {
        record[BINDINGFIELDS.er_groupid] = `/${ENTITIES.accounts}(${policy.hsl_groupid})`;
    }
    record[BINDINGFIELDS.er_insuredname] = policy.er_insuredname;
    record[BINDINGFIELDS.er_acct_num] = policy.er_acct_num;
    if (policy.er_accountexecutiveid)
        record[BINDINGFIELDS.er_AccountExecutiveId] = `/${ENTITIES.systemusers}(${policy.er_accountexecutiveid})`;
    await Xrm.WebApi.createRecord(ENTITIES.er_brokerofrecordrequest, record).then(async (result) => {
        const brokerOfRecordRequestId = result.id;
        await UpdatePolicyWithBORRequest(policy.hsl_policyid, brokerOfRecordRequestId);
        const entityFormOptions = {
            entityName: ENTITIES.er_brokerofrecordrequest,
            entityId: brokerOfRecordRequestId
        };
        await Xrm.Navigation.openForm(entityFormOptions);
    }, (error) => {
        (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.createBrokerOfRecordRequestTitle, error.message, MESSAGES.ok);
    });
}
async function getCommissionForPolicy(policyId) {
    const commissionSelectFields = Object.values(COMMISSIONFIELDS).join(",");
    const result = await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.er_commissions, `?$select=${commissionSelectFields} &$filter= ${COMMISSIONFIELDS.er_policyid_value} eq  ${policyId}`);
    let commissions = [];
    for (let commission of result.entities) {
        commissions.push({
            er_CommissionsId: commission[COMMISSIONFIELDS.er_CommissionsId],
            er_AgentId: commission[COMMISSIONFIELDS.er_AgentId],
            er_AgentRole: commission[COMMISSIONFIELDS.er_AgentRole],
            er_AgentCovCommId: commission[COMMISSIONFIELDS.er_AgentCovCommId],
            er_CommissionType: commission[COMMISSIONFIELDS.er_CommissionType],
            er_EffectiveDate: new Date(commission[COMMISSIONFIELDS.er_EffectiveDate]),
            er_ExpirationDate: new Date(commission[COMMISSIONFIELDS.er_ExpirationDate]),
            er_NonPay: commission[COMMISSIONFIELDS.er_NonPay],
            er_IsPrimary: commission[COMMISSIONFIELDS.er_IsPrimary]
        });
    }
    return commissions;
}
async function UpdatePolicyWithBORRequest(policyId, borRequestid) {
    let record = {};
    record[BINDINGFIELDS.er_BrokerOfRecordRequestId] = `/${ENTITIES.er_brokerofrecordrequests}(${borRequestid})`;
    await Xrm.WebApi.updateRecord(ENTITIES.hsl_policy, policyId, record).then((result) => {
        console.log(result.id);
    }, (error) => {
        (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.updatePolicyWithBORRequestTitle, error.message, MESSAGES.ok);
    });
}
async function EnableBORRequestButton(formContext) {
    try {
        let shouldEnableButton = false;
        if (formContext.ui.getFormType() == 2) {
            const policyId = formContext.data.entity.getId().replace(/[{}]/g, "") || null;
            await Xrm.WebApi.retrieveRecord(ENTITIES.hsl_policy, policyId, `?$select=${POLICYFIELDS.hsl_PolicyId},${POLICYFIELDS.er_BrokerOfRecordRequestid},${POLICYFIELDS.er_CaseCovId}`).then(async (result) => {
                const brokerOfRecordRequestid = result[POLICYFIELDS.er_BrokerOfRecordRequestid];
                const caseCovId = result[POLICYFIELDS.er_CaseCovId];
                if (!brokerOfRecordRequestid && caseCovId !== null)
                    shouldEnableButton = true;
            }, (error) => {
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.enableBORRequestButtonTitle, error.message, MESSAGES.ok);
            });
        }
        return shouldEnableButton;
    }
    catch (error) {
        (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.enableBORRequestButtonTitle, error.message, MESSAGES.ok);
    }
}
async function EnableRewriteButton(formContext) {
    try {
        let shouldEnableButton = false;
        if (formContext.ui.getFormType() == 2) {
            const policyId = formContext.data.entity.getId().replace(/[{}]/g, "") || null;
            await Xrm.WebApi.retrieveRecord(ENTITIES.hsl_policy, policyId, `?$select=${POLICYFIELDS.hsl_PolicyId},${POLICYFIELDS.er_CaseCovId}`).then(async (result) => {
                const caseCovId = result[POLICYFIELDS.er_CaseCovId];
                if (caseCovId !== null)
                    shouldEnableButton = true;
            }, (error) => {
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.enableBORRequestButtonTitle, error.message, MESSAGES.ok);
            });
        }
        return shouldEnableButton;
    }
    catch (error) {
        (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.enableBORRequestButtonTitle, error.message, MESSAGES.ok);
    }
}
async function processPolicyMerge(formContext, selectedControlAllItemIds) {
    var _a;
    const validationResult = await validatePolicyMerge(formContext, selectedControlAllItemIds);
    if (((_a = validationResult.errorMessages) === null || _a === void 0 ? void 0 : _a.length) > 0) {
        (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.processPolicyMergeTitle, validationResult.errorMessages[0], MESSAGES.ok);
    }
    else if (validationResult.firstPolicy && validationResult.secondPolicy) {
        let primaryPolicy = null;
        let secondaryPolicy = null;
        if (!validationResult.firstPolicy.er_case_cov_id && !validationResult.secondPolicy.er_case_cov_id) {
            primaryPolicy = validationResult.firstPolicy;
            secondaryPolicy = validationResult.secondPolicy;
        }
        else if (validationResult.firstPolicy.er_case_cov_id) {
            primaryPolicy = validationResult.firstPolicy;
            secondaryPolicy = validationResult.secondPolicy;
        }
        else if (validationResult.secondPolicy.er_case_cov_id) {
            primaryPolicy = validationResult.secondPolicy;
            secondaryPolicy = validationResult.firstPolicy;
        }
        let message = MESSAGES.processPolicyMergeConfirmation.replace('{primarypolicyno}', primaryPolicy.hsl_policynumber).replace('{secondarypolicyno}', secondaryPolicy.hsl_policynumber);
        if (!primaryPolicy.er_case_cov_id && !secondaryPolicy.er_case_cov_id) {
            message += `\n\n ${MESSAGES.processPolicyMergeNotes}`;
        }
        const confimStatus = await (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlertPromise)(MESSAGES.processPolicyMergeTitle, message, MESSAGES.ok);
        if (confimStatus.confirmed) {
            await executePolicyMerge(formContext, primaryPolicy.hsl_policyid, secondaryPolicy.hsl_policyid);
        }
    }
}
async function executePolicyMerge(formContext, primaryPolicyId, secondaryPolicyId) {
    try {
        (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(true, MESSAGES.processPolicyMergeInProgress);
        var request = {
            getMetadata: function () {
                return {
                    boundParameter: null,
                    parameterTypes: {
                        "PrimaryPolicyId": {
                            typeName: "Edm.String",
                            structuralProperty: 1
                        },
                        "SecondaryPolicyId": {
                            typeName: "Edm.String",
                            structuralProperty: 1
                        }
                    },
                    operationType: 0,
                    operationName: MESSAGES.processPolicyMergeApi
                };
            },
            PrimaryPolicyId: primaryPolicyId,
            SecondaryPolicyId: secondaryPolicyId
        };
        // Execute the request
        await Xrm.WebApi.online.execute(request).then(function success(response) {
            if (response.ok) {
                response.json().then(function (data) {
                    console.log("Success:", data);
                    (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
                    (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.processPolicyMergeTitle, MESSAGES.processPolicyMergeSuccess, MESSAGES.ok);
                    if (formContext && formContext.refresh) {
                        formContext.refresh();
                    }
                });
            }
            else {
                console.error(MESSAGES.processPolicyMergeFailure.replace('{errormessage}', response.statusText), response.statusText);
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.processPolicyMergeTitle, MESSAGES.processPolicyMergeFailure.replace('{errormessage}', response.statusText), MESSAGES.ok);
            }
        }, function (error) {
            console.error(MESSAGES.processPolicyMergeFailure.replace('{errormessage}', error.message));
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.processPolicyMergeTitle, MESSAGES.processPolicyMergeFailure.replace('{errormessage}', error.message), MESSAGES.ok);
        });
    }
    catch (e) {
        console.error("Unexpected error:", e);
        (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
        (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.processPolicyMergeTitle, MESSAGES.processPolicyMergeFailure.replace('{errormessage}', e.message), MESSAGES.ok);
    }
}
async function validatePolicyMerge(formContext, selectedControlAllItemIds) {
    let validationResult = {};
    let errorMessages = [];
    if ((selectedControlAllItemIds === null || selectedControlAllItemIds === void 0 ? void 0 : selectedControlAllItemIds.length) != 2) {
        errorMessages.push(MESSAGES.processPolicyMergeSelectTwoAlert);
    }
    if ((selectedControlAllItemIds === null || selectedControlAllItemIds === void 0 ? void 0 : selectedControlAllItemIds.length) == 2) {
        let firstPolicy = await getPolicyDetails(formContext, selectedControlAllItemIds[0]);
        let secondPolicy = await getPolicyDetails(formContext, selectedControlAllItemIds[1]);
        validationResult.firstPolicy = firstPolicy;
        validationResult.secondPolicy = secondPolicy;
        if (firstPolicy.er_case_cov_id && secondPolicy.er_case_cov_id) {
            errorMessages.push(MESSAGES.processPolicyMergeSelectOneCometIdAlert);
        }
    }
    validationResult.errorMessages = errorMessages;
    return validationResult;
}
async function getPolicyDetails(formContext, policyId) {
    let policy = {};
    await Xrm.WebApi.retrieveRecord(ENTITIES.hsl_policy, policyId, `?$select=${POLICYFIELDS.hsl_PolicyId},${POLICYFIELDS.er_CaseCovId},${POLICYFIELDS.hsl_name},${POLICYFIELDS.hsl_policynumber}`).then(async (result) => {
        policy = {
            hsl_policyid: policyId,
            er_case_cov_id: result[POLICYFIELDS.er_CaseCovId] || null,
            hsl_name: result[POLICYFIELDS.hsl_name] || null,
            hsl_policynumber: result[POLICYFIELDS.hsl_policynumber] || null,
        };
    }, (error) => {
        (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.processPolicyMergeTitle, `Retrieve First Policy Error:${error.message}`, MESSAGES.ok);
    });
    return policy;
}
function onSendToNCSClicked(context) {
    const ncsHandler = new SendPolicyToNCSHandler(context);
    ncsHandler.validateSendPolicyToNCS();
}
function EnableSendToNCS(formContext) {
    var _a, _b, _c;
    const status = (_a = formContext.getAttribute(FIELDS.policy.statecode)) === null || _a === void 0 ? void 0 : _a.getValue();
    const ncsReqId = (_b = formContext.getAttribute(FIELDS.policy.er_ncsrequestid)) === null || _b === void 0 ? void 0 : _b.getValue();
    const case_cov_id = (_c = formContext.getAttribute(FIELDS.policy.er_case_cov_id)) === null || _c === void 0 ? void 0 : _c.getValue();
    if (ncsReqId == null && case_cov_id == null && status == 0) {
        return true;
    }
    else {
        return false;
    }
}
//#endregion
class SendPolicyToNCSHandler {
    constructor(formContext) {
        this.formContext = formContext;
    }
    validateSendPolicyToNCS() {
        const prevPolicy = this.formContext.getAttribute(FIELDS.policy.er_previouspolicyid).getValue();
        if (prevPolicy) {
            this.validateRewritePolicy();
        }
        else {
            this.validateNewPolicy();
        }
    }
    async validateNewPolicy() {
        var _a, _b;
        try {
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(true, MESSAGES.policyValidateProgress);
            var group = (_a = this.formContext.getAttribute(FIELDS.policy.hsl_groupid)) === null || _a === void 0 ? void 0 : _a.getValue();
            var branch = (_b = this.formContext.getAttribute(FIELDS.policy.er_branch)) === null || _b === void 0 ? void 0 : _b.getValue();
            const requestId = this.formContext.getAttribute(FIELDS.policy.er_ncsrequestid).getValue();
            let accountNumber;
            if (this.isInvalidPolicyStatus()) {
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.sendToNCSTitle, MESSAGES.invalidStatusMessage, MESSAGES.ok);
            }
            else if (requestId) {
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
                const message = MESSAGES.ncsRequestIDExists.replace('{requestid}', requestId);
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.sendToNCSTitle, message, MESSAGES.ok);
            }
            else {
                accountNumber = await this.getCometAccountNumber();
                if (!accountNumber && branch == DIVISION.EmersonRogers) {
                    (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
                    const response = await (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlertPromise)(MESSAGES.cometAccNumberTitle, MESSAGES.cometAccNumberMissing, MESSAGES.ok);
                    if (response.confirmed)
                        this.formContext.ui.tabs.get("tab_search").setFocus();
                    else
                        this.formContext.ui.setFormNotification(MESSAGES.cometAccountMissingNotification, MESSAGES.formNotificationTypeInfo, MESSAGES.cometAccountNotificationId);
                }
                else {
                    let errors;
                    const [commissionErrors, carrierErrors, relatedErrors] = await Promise.all([
                        this.validateCommissionsForNCSRequest(),
                        this.validateCarriers(),
                        this.validateNewPolicyRelatedFields(accountNumber)
                    ]);
                    const policyErrors = this.validateNewPolicyFields();
                    errors = [...commissionErrors, ...carrierErrors, ...policyErrors, ...relatedErrors];
                    if (errors.length > 0) {
                        (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.sendToNCSTitle, errors.join('\n'), MESSAGES.ok);
                    }
                    else {
                        this.formContext.getAttribute(FIELDS.policy.er_addpolicyinncs).setValue(true);
                        this.formContext.ui.setFormNotification(MESSAGES.ncsSaveNotification, MESSAGES.formNotificationTypeInfo, MESSAGES.ncsFormNotification);
                    }
                }
            }
        }
        catch (error) {
            console.log(error);
        }
        finally {
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
        }
    }
    async validateRewritePolicy() {
        try {
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(true, MESSAGES.policyValidateProgress);
            const requestId = this.formContext.getAttribute(FIELDS.policy.er_ncsrequestid).getValue();
            let accountNumber;
            if (this.isInvalidPolicyStatus()) {
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.sendToNCSTitle, MESSAGES.invalidStatusMessage, MESSAGES.ok);
            }
            else if (requestId) {
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
                const message = MESSAGES.ncsRequestIDExists.replace('{requestid}', requestId);
                (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.sendToNCSTitle, message, MESSAGES.ok);
            }
            else {
                let errors;
                const [commissionErrors, carrierErrors, relatedErrors] = await Promise.all([this.validateCommissionsForNCSRequest(),
                    this.validateCarriers(),
                    this.validateRewritePolicyRelatedFields()]);
                const policyErrors = this.validateRewritePolicyFields();
                errors = [...commissionErrors, ...carrierErrors, ...policyErrors, ...relatedErrors];
                if (errors.length > 0) {
                    (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.sendToNCSTitle, errors.join('\n'), MESSAGES.ok);
                }
                else {
                    this.formContext.getAttribute(FIELDS.policy.er_addpolicyinncs).setValue(true);
                    this.formContext.ui.setFormNotification(MESSAGES.ncsSaveNotification, MESSAGES.formNotificationTypeInfo, MESSAGES.ncsFormNotification);
                }
            }
        }
        catch (error) {
            console.log(error);
        }
        finally {
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.progressIndicator)(false, '');
        }
    }
    isInvalidPolicyStatus() {
        const status = this.formContext.getAttribute(FIELDS.policy.statuscode).getValue();
        const cometCovId = this.formContext.getAttribute(FIELDS.policy.er_case_cov_id).getValue();
        if (status != POLICY_STATUS.Active && cometCovId == null) {
            return true;
        }
        else
            return false;
    }
    async getCometAccountNumber() {
        var _a;
        let accountNumber = null;
        const group = (_a = this.formContext.getAttribute(FIELDS.policy.hsl_groupid)) === null || _a === void 0 ? void 0 : _a.getValue();
        if (group) {
            const groupId = group[0].id.replace(/[{}]/g, "");
            const acct = await Xrm.WebApi.retrieveRecord(ENTITIES.account, groupId, '?$select=er_acct_num');
            accountNumber = acct.er_acct_num;
        }
        return accountNumber;
    }
    async validateCommissionsForNCSRequest() {
        let errors = [];
        const [commissions, nonPrimaryCommissions] = await Promise.all([this.retrieveCommissions(), this.retrieveNonPrimaryCommissions()]);
        if (nonPrimaryCommissions && nonPrimaryCommissions.length > 0) {
            errors.push(MESSAGES.nonPrimaryCommissionTypeMissing);
        }
        if (commissions && commissions.length > 0) {
            var brokers = commissions.filter(function (record) {
                return record.er_agentrole == 1;
            });
            if (brokers && brokers.length == 0)
                errors.push(MESSAGES.brokerMissing);
            else if (brokers[0]._er_agentid_value == null)
                errors.push(MESSAGES.agentMissingInBroker);
            var executives = commissions.filter(function (record) {
                return record.er_agentrole == 2;
            });
            if (executives && executives.length == 0)
                errors.push(MESSAGES.accountExecutiveMissing);
            else if (executives[0]._er_agentid_value == null)
                errors.push(MESSAGES.agentMissingInAE);
        }
        else
            errors.push(MESSAGES.brokerAndAEMissing);
        return errors;
    }
    async retrieveCommissions() {
        var commissions;
        var commissionXml = CONFIG.BrokerAECommissionFetch.replace('{policyid}', this.formContext.data.entity.getId());
        var encodedComXml = encodeURIComponent(commissionXml);
        await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.er_commissions, `?fetchXml=${encodedComXml}`).then(function success(result) {
            if (result && result.entities.length > 0) {
                commissions = result.entities;
            }
        }, function error(er) {
            console.log(er);
        });
        return commissions;
    }
    async retrieveNonPrimaryCommissions() {
        var commissions;
        var commissionXml = CONFIG.NnonPrimaryComissions.replace('{policyid}', this.formContext.data.entity.getId());
        var encodedComXml = encodeURIComponent(commissionXml);
        await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.er_commissions, `?fetchXml=${encodedComXml}`).then(function success(result) {
            if (result && result.entities.length > 0) {
                commissions = result.entities;
            }
        }, function error(er) {
            console.log(er);
        });
        return commissions;
    }
    async validateCarriers() {
        var _a, _b, _c, _d;
        let errors = [];
        const promises = [];
        const division = (_a = this.formContext.getAttribute(FIELDS.policy.er_branch)) === null || _a === void 0 ? void 0 : _a.getValue();
        if (division == DIVISION.EmersonRogers) {
            const lob = (_b = this.formContext.getAttribute(FIELDS.policy.hsl_lineofbusinessid)) === null || _b === void 0 ? void 0 : _b.getValue();
            const insurancCarrier = (_c = this.formContext.getAttribute(FIELDS.policy.er_insurancecarrierid)) === null || _c === void 0 ? void 0 : _c.getValue();
            const commissionCarrier = (_d = this.formContext.getAttribute(FIELDS.policy.er_commissioncarrierid)) === null || _d === void 0 ? void 0 : _d.getValue();
            if (insurancCarrier && lob) {
                const insuranceId = insurancCarrier[0].id.replace(/[{}}]/g, '');
                const lobId = lob[0].id.replace(/[{}}]/g, '');
                promises.push(Xrm.WebApi.retrieveMultipleRecords(ENTITIES.er_carrierlineofbusiness, `?$select=er_carrierlineofbusinessid&$filter=(_er_carrierid_value eq ${insuranceId} and _er_lineofbusinessid_value eq ${lobId} and er_isvalidforinsurance eq true)`).then(function success(result) {
                    if (result.entities.length == 0)
                        errors.push(MESSAGES.invalidLOBInsurance);
                }));
            }
            if (commissionCarrier && lob) {
                const commissionId = commissionCarrier[0].id.replace(/[{}}]/g, '');
                const lobId = lob[0].id.replace(/[{}}]/g, '');
                promises.push(Xrm.WebApi.retrieveMultipleRecords(ENTITIES.er_carrierlineofbusiness, `?$select=er_carrierlineofbusinessid&$filter=(_er_carrierid_value eq ${commissionId} and _er_lineofbusinessid_value eq ${lobId} and er_isvalidforcommission eq true)`).then(function success(result) {
                    if (result.entities.length == 0)
                        errors.push(MESSAGES.invalidLOBCommission);
                }));
            }
        }
        await Promise.all(promises);
        return errors;
    }
    validateNewPolicyFields() {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q;
        let errors = [];
        const group = (_a = this.formContext.getAttribute(FIELDS.policy.hsl_groupid)) === null || _a === void 0 ? void 0 : _a.getValue();
        const branch = (_b = this.formContext.getAttribute(FIELDS.policy.er_branch)) === null || _b === void 0 ? void 0 : _b.getValue();
        const paymentFreq = (_c = this.formContext.getAttribute(FIELDS.policy.er_paymentfrequencyid)) === null || _c === void 0 ? void 0 : _c.getValue();
        const premiumPayment = (_d = this.formContext.getAttribute(FIELDS.policy.er_premiumpayment)) === null || _d === void 0 ? void 0 : _d.getValue();
        const acqType = (_e = this.formContext.getAttribute(FIELDS.policy.er_acq_type)) === null || _e === void 0 ? void 0 : _e.getValue();
        const office = (_f = this.formContext.getAttribute(FIELDS.policy.er_officeid)) === null || _f === void 0 ? void 0 : _f.getValue();
        const commissionType = (_g = this.formContext.getAttribute(FIELDS.policy.er_commissiontype)) === null || _g === void 0 ? void 0 : _g.getValue();
        const eligibleEmployee = (_h = this.formContext.getAttribute(FIELDS.policy.er_eligibleemployees)) === null || _h === void 0 ? void 0 : _h.getValue();
        const enrolled = (_j = this.formContext.getAttribute(FIELDS.policy.er_numenrolled)) === null || _j === void 0 ? void 0 : _j.getValue();
        const policyNumber = (_k = this.formContext.getAttribute(FIELDS.policy.hsl_policynumber)) === null || _k === void 0 ? void 0 : _k.getValue();
        const newBusinessDate = (_l = this.formContext.getAttribute(FIELDS.policy.er_newbusinesseffectivedate)) === null || _l === void 0 ? void 0 : _l.getValue();
        const originationDate = (_m = this.formContext.getAttribute(FIELDS.policy.er_originationdate)) === null || _m === void 0 ? void 0 : _m.getValue();
        const renewalDate = this.formContext.getAttribute(FIELDS.policy.er_renewaldate).getValue();
        const deptGrouping = (_o = this.formContext.getAttribute(FIELDS.policy.er_departmentgrouping)) === null || _o === void 0 ? void 0 : _o.getValue();
        const isStdCommission = (_p = this.formContext.getAttribute(FIELDS.policy.er_isstandardcommission)) === null || _p === void 0 ? void 0 : _p.getValue();
        const stdCommissionType = (_q = this.formContext.getAttribute(FIELDS.policy.er_standardcommissiontypecode)) === null || _q === void 0 ? void 0 : _q.getValue();
        const department = this.formContext.getAttribute(FIELDS.policy.er_departmentid).getValue();
        const state = this.formContext.getAttribute(FIELDS.policy.er_stateid).getValue();
        const lob = this.formContext.getAttribute(FIELDS.policy.hsl_lineofbusinessid).getValue();
        const commission = this.formContext.getAttribute(FIELDS.policy.er_commissioncarrierid).getValue();
        const insurance = this.formContext.getAttribute(FIELDS.policy.er_insurancecarrierid).getValue();
        if (group == null)
            errors.push(MESSAGES.policyGroupMissing);
        if (branch == null)
            errors.push(MESSAGES.divisionEmpty);
        if (paymentFreq == null)
            errors.push(MESSAGES.paymentFrequencyEmpty);
        if (premiumPayment == null)
            errors.push(MESSAGES.premiumPaymentEmpty);
        if (acqType == null)
            errors.push(MESSAGES.acquisitionEmpty);
        if (office == null)
            errors.push(MESSAGES.officeEmpty);
        if (commissionType == null)
            errors.push(MESSAGES.commissionTypeEmpty);
        if (eligibleEmployee == null)
            errors.push(MESSAGES.eligibleEmpNumberEmpty);
        if (enrolled == null)
            errors.push(MESSAGES.enrolledNumberEmpty);
        if (policyNumber == null)
            errors.push(MESSAGES.policyNumberEpty);
        if (newBusinessDate == null)
            errors.push(MESSAGES.newBusinessEffDateEmpty);
        if (originationDate == null)
            errors.push(MESSAGES.originationDateEmpty);
        if (renewalDate == null)
            errors.push(MESSAGES.renewalDateEmpty);
        if (deptGrouping == null)
            errors.push(MESSAGES.departmentGroupingEmpty);
        if (isStdCommission == null)
            errors.push(MESSAGES.standardCommissionEmpty);
        if (isStdCommission == true && stdCommissionType == null)
            errors.push(MESSAGES.standardCommissionTypeEmpty);
        if (department == null)
            errors.push(MESSAGES.departmentEmpty);
        if (state == null)
            errors.push(MESSAGES.policyStateEmpty);
        if (lob == null)
            errors.push(MESSAGES.lobEmpty);
        if (commission == null)
            errors.push(MESSAGES.commissionCarrierEmpty);
        if (insurance == null)
            errors.push(MESSAGES.insuranceCarrierEmpty);
        return errors;
    }
    validateRewritePolicyFields() {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j;
        let errors = [];
        const acctNum = (_a = this.formContext.getAttribute(FIELDS.policy.er_acct_num)) === null || _a === void 0 ? void 0 : _a.getValue();
        const acqtype = (_b = this.formContext.getAttribute(FIELDS.policy.er_acq_type)) === null || _b === void 0 ? void 0 : _b.getValue();
        const commissionType = (_c = this.formContext.getAttribute(FIELDS.policy.er_commissiontype)) === null || _c === void 0 ? void 0 : _c.getValue();
        const effectiveDate = (_d = this.formContext.getAttribute(FIELDS.policy.hsl_effectivedate)) === null || _d === void 0 ? void 0 : _d.getValue();
        const originationDate = (_e = this.formContext.getAttribute(FIELDS.policy.er_originationdate)) === null || _e === void 0 ? void 0 : _e.getValue();
        const newBusinessDate = (_f = this.formContext.getAttribute(FIELDS.policy.er_newbusinesseffectivedate)) === null || _f === void 0 ? void 0 : _f.getValue();
        const renewalDate = (_g = this.formContext.getAttribute(FIELDS.policy.er_renewaldate)) === null || _g === void 0 ? void 0 : _g.getValue();
        const paymentFreq = (_h = this.formContext.getAttribute(FIELDS.policy.er_paymentfrequencyid)) === null || _h === void 0 ? void 0 : _h.getValue();
        const premiumPayment = (_j = this.formContext.getAttribute(FIELDS.policy.er_premiumpayment)) === null || _j === void 0 ? void 0 : _j.getValue();
        const elegibleEmployee = this.formContext.getAttribute(FIELDS.policy.er_eligibleemployees).getValue();
        const numEnrolled = this.formContext.getAttribute(FIELDS.policy.er_numenrolled).getValue();
        const department = this.formContext.getAttribute(FIELDS.policy.er_departmentid).getValue();
        const lob = this.formContext.getAttribute(FIELDS.policy.hsl_lineofbusinessid).getValue();
        const commission = this.formContext.getAttribute(FIELDS.policy.er_commissioncarrierid).getValue();
        const insurance = this.formContext.getAttribute(FIELDS.policy.er_insurancecarrierid).getValue();
        if (acctNum == null)
            errors.push(MESSAGES.policyCometAccEmpty);
        if (acqtype == null)
            errors.push(MESSAGES.acquisitionEmpty);
        if (commissionType == null)
            errors.push(MESSAGES.commissionTypeEmpty);
        if (effectiveDate == null)
            errors.push(MESSAGES.policyEffectiveDateEmpty);
        if (originationDate == null)
            errors.push(MESSAGES.originationDateEmpty);
        if (newBusinessDate == null)
            errors.push(MESSAGES.newBusinessEffDateEmpty);
        if (renewalDate == null)
            errors.push(MESSAGES.renewalDateEmpty);
        if (paymentFreq == null)
            errors.push(MESSAGES.paymentFrequencyEmpty);
        if (premiumPayment == null)
            errors.push(MESSAGES.premiumPaymentEmpty);
        if (elegibleEmployee == null)
            errors.push(MESSAGES.eligibleEmpNumberEmpty);
        if (numEnrolled == null)
            errors.push(MESSAGES.enrolledNumberEmpty);
        if (department == null)
            errors.push(MESSAGES.departmentEmpty);
        if (lob == null)
            errors.push(MESSAGES.lobEmpty);
        if (commission == null)
            errors.push(MESSAGES.commissionCarrierEmpty);
        if (insurance == null)
            errors.push(MESSAGES.insuranceCarrierEmpty);
        return errors;
    }
    async validateNewPolicyRelatedFields(accountNumber) {
        var _a;
        let errors = [];
        const paymentFreq = (_a = this.formContext.getAttribute(FIELDS.policy.er_paymentfrequencyid)) === null || _a === void 0 ? void 0 : _a.getValue();
        const group = this.formContext.getAttribute(FIELDS.policy.hsl_groupid).getValue();
        const branch = this.formContext.getAttribute(FIELDS.policy.er_branch).getValue();
        const department = this.formContext.getAttribute(FIELDS.policy.er_departmentid).getValue();
        const state = this.formContext.getAttribute(FIELDS.policy.er_stateid).getValue();
        const office = this.formContext.getAttribute(FIELDS.policy.er_officeid).getValue();
        const lob = this.formContext.getAttribute(FIELDS.policy.hsl_lineofbusinessid).getValue();
        const commission = this.formContext.getAttribute(FIELDS.policy.er_commissioncarrierid).getValue();
        const insurance = this.formContext.getAttribute(FIELDS.policy.er_insurancecarrierid).getValue();
        let paymentFreqName;
        try {
            const promises = [];
            if (paymentFreq) {
                paymentFreqName = paymentFreq[0].name;
                const id = paymentFreq[0].id.replace(/[{}]/g, '');
                promises.push(Xrm.WebApi.retrieveRecord(ENTITIES.er_paymentfrequency, id, `?$select=er_ren_mode_id`).then(result => {
                    if (result.er_ren_mode_id == null) {
                        const messages = MESSAGES.renModeIdMissing.replace('{frequencyName}', paymentFreqName);
                        errors.push(messages);
                    }
                }));
            }
            if (group) {
                const groupId = group[0].id.replace(/[{}]/g, '');
                const fetchXML = CONFIG.policyGroupFetch.replace('{accountid}', groupId);
                const encodedFetchXml = encodeURIComponent(fetchXML);
                promises.push(Xrm.WebApi.retrieveMultipleRecords(ENTITIES.account, `?fetchXml=${encodedFetchXml}`).then(result => {
                    const entity = result.entities[0];
                    if (entity.er_accounttypechoice == null)
                        errors.push(MESSAGES.agencyAccountTypeMissing);
                    else if (![ACCOUNT_TYPE.EmployerGroup, ACCOUNT_TYPE.Individual, ACCOUNT_TYPE.Medicare].includes(entity.er_accounttypechoice)) {
                        errors.push(MESSAGES.agencyInvalidAccountType);
                    }
                    if (accountNumber == null && branch == DIVISION.Mba) {
                        if (entity.er_accounttypechoice == ACCOUNT_TYPE.EmployerGroup) {
                            if (entity['ac_st.hsl_abbreviation'] == null)
                                errors.push(MESSAGES.stateAbrEmpty);
                            if (entity.address1_postalcode == null)
                                errors.push(MESSAGES.zipCodeEmpty);
                            if (entity.er_employergroupname == null)
                                errors.push(MESSAGES.employerGroupNameEempty);
                        }
                        else if ([ACCOUNT_TYPE.Individual, ACCOUNT_TYPE.Medicare].includes(entity.er_accounttypechoice)) {
                            if (entity['ac_st.hsl_abbreviation'] == null)
                                errors.push(MESSAGES.stateAbrEmpty);
                            if (entity.address1_postalcode == null)
                                errors.push(MESSAGES.zipCodeEmpty);
                            if (entity['ac_con.firstname'] == null || entity['ac_con.lastname'] == null)
                                errors.push(MESSAGES.primaryContactNameEmpty);
                        }
                    }
                }));
            }
            if (department) {
                const deptId = department[0].id.replace(/[{}]/g, '');
                promises.push(Xrm.WebApi.retrieveRecord(ENTITIES.er_department, deptId, `?$select=er_dept_type`).then(result => {
                    if (result.er_dept_type == null)
                        errors.push(MESSAGES.departmentEmpty);
                }));
            }
            if (state) {
                const id = state[0].id.replace(/[{}]/g, '');
                promises.push(Xrm.WebApi.retrieveRecord(ENTITIES.hsl_state, id, `?$select=hsl_abbreviation`).then(result => {
                    if (result.hsl_abbreviation == null)
                        errors.push(MESSAGES.stateAbrEmpty);
                }));
            }
            if (lob) {
                const id = lob[0].id.replace(/[{}]/g, '');
                promises.push(Xrm.WebApi.retrieveRecord(ENTITIES.hsl_lineofbusiness, id, `?$select=er_instype,hsl_name`).then(result => {
                    if (result.er_instype == null) {
                        const message = MESSAGES.lobInsTypeMissing.replace('{lob}', result.hsl_name);
                        errors.push(message);
                        ;
                    }
                }));
            }
            if (commission) {
                const id = commission[0].id.replace(/[{}]/g, '');
                promises.push(Xrm.WebApi.retrieveRecord(ENTITIES.account, id, `?$select=er_agent_carr_id`).then(result => {
                    if (result.er_agent_carr_id == null)
                        errors.push(MESSAGES.commissionCarrierEmpty);
                }));
            }
            if (insurance) {
                const id = insurance[0].id.replace(/[{}]/g, '');
                promises.push(Xrm.WebApi.retrieveRecord(ENTITIES.account, id, `?$select=er_agent_carr_id`).then(result => {
                    if (result.er_agent_carr_id == null)
                        errors.push(MESSAGES.insuranceCarrierEmpty);
                }));
            }
            // Wait for all promises to resolve
            await Promise.all(promises);
        }
        catch (error) {
            console.error(error);
        }
        return errors;
    }
    async validateRewritePolicyRelatedFields() {
        var _a, _b;
        let errors = [];
        let promises = [];
        let paymentFreqName, freqquencyRenMode, er_associationcometid;
        const paymentFreq = (_a = this.formContext.getAttribute(FIELDS.policy.er_paymentfrequencyid)) === null || _a === void 0 ? void 0 : _a.getValue();
        const association = (_b = this.formContext.getAttribute(FIELDS.policy.er_associationid)) === null || _b === void 0 ? void 0 : _b.getValue();
        const previousPolicy = this.formContext.getAttribute(FIELDS.policy.er_previouspolicyid).getValue();
        const department = this.formContext.getAttribute(FIELDS.policy.er_departmentid).getValue();
        const lob = this.formContext.getAttribute(FIELDS.policy.hsl_lineofbusinessid).getValue();
        const commission = this.formContext.getAttribute(FIELDS.policy.er_commissioncarrierid).getValue();
        const insurance = this.formContext.getAttribute(FIELDS.policy.er_insurancecarrierid).getValue();
        if (paymentFreq) {
            paymentFreqName = paymentFreq[0].name;
            const id = paymentFreq[0].id.replace(/[{}]/g, '');
            promises.push(Xrm.WebApi.retrieveRecord(ENTITIES.er_paymentfrequency, id, `?$select=er_ren_mode_id`).then(function success(result) {
                if (result.er_ren_mode_id == null) {
                    const messages = MESSAGES.renModeIdMissing.replace('{frequencyName}', paymentFreqName);
                    errors.push(messages);
                }
            }));
        }
        if (association) {
            const id = association[0].id.replace(/[{}]/g, '');
            promises.push(Xrm.WebApi.retrieveRecord(ENTITIES.account, id, `?$select=er_associationcometid`).then(function success(result) {
                if (result.er_associationcometid == null)
                    errors.push(MESSAGES.associationEmpty);
            }));
        }
        if (previousPolicy) {
            const id = previousPolicy[0].id.replace(/[{}]/g, '');
            promises.push(Xrm.WebApi.retrieveRecord(ENTITIES.hsl_policy, id, `?$select=er_case_cov_id`).then(function success(result) {
                if (result.er_case_cov_id == null)
                    errors.push(MESSAGES.previousCometIdEmpty);
            }));
        }
        if (department) {
            const deptId = department[0].id.replace(/[{}]/g, '');
            promises.push(Xrm.WebApi.retrieveRecord(ENTITIES.er_department, deptId, `?$select=er_dept_type`).then(result => {
                if (result.er_dept_type == null)
                    errors.push(MESSAGES.departmentEmpty);
            }));
        }
        if (lob) {
            const id = lob[0].id.replace(/[{}]/g, '');
            promises.push(Xrm.WebApi.retrieveRecord(ENTITIES.hsl_lineofbusiness, id, `?$select=er_instype,hsl_name`).then(result => {
                if (result.er_instype == null) {
                    const message = MESSAGES.lobInsTypeMissing.replace('{lob}', result.hsl_name);
                    errors.push(message);
                    ;
                }
            }));
        }
        if (commission) {
            const id = commission[0].id.replace(/[{}]/g, '');
            promises.push(Xrm.WebApi.retrieveRecord(ENTITIES.account, id, `?$select=er_agent_carr_id`).then(result => {
                if (result.er_agent_carr_id == null)
                    errors.push(MESSAGES.commissionCarrierEmpty);
            }));
        }
        if (insurance) {
            const id = insurance[0].id.replace(/[{}]/g, '');
            promises.push(Xrm.WebApi.retrieveRecord(ENTITIES.account, id, `?$select=er_agent_carr_id`).then(result => {
                if (result.er_agent_carr_id == null)
                    errors.push(MESSAGES.insuranceCarrierEmpty);
            }));
        }
        await Promise.all(promises);
        return errors;
    }
}

})();

(er = typeof er === "undefined" ? {} : er).ribbon_policy = __webpack_exports__;
/******/ })()
;
//# sourceMappingURL=maps/ribbon_policy.js.map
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
/*!**************************************!*\
  !*** ./src/code/form_opportunity.ts ***!
  \**************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   hideShowFieldsForERSalesBPF: () => (/* binding */ hideShowFieldsForERSalesBPF),
/* harmony export */   onLoad: () => (/* binding */ onLoad),
/* harmony export */   onPipelinePhaseChange: () => (/* binding */ onPipelinePhaseChange)
/* harmony export */ });
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./common */ "./src/code/common.ts");

const MESSAGES = {
    exception: 'Sales stage options loading error:',
    ok: 'OK',
    effectiveDateMessageTitle: 'Update Requested Effective Date',
    effectiveDateMsgMBA: 'The Requested Effective Date entered is too far in the past.  Update the date to a more recent date or the Opportunity will be automatically closed in the next 24 hours.',
    effectiveDateMsgER: 'The Requested Effective Date entered is too far in the past.  Update the date to a more recent date or the Opportunity will be automatically closed in the next 24 hours.',
    quoteAcceptValidationMsg: 'There are no related Quotes marked as Accepted.  In order to set Client Accepted to Yes, there must be at least one related Quote marked as Accepted',
    quoteAcceptValidationTitle: 'Quote Accepted Validation',
    getStatusQuery: '?$select=quoteid,statuscode&$filter=_opportunityid_value eq',
    requiredFieldMessage: 'Required fields must be filled in.',
    required: 'required',
    none: 'none'
};
const QUOTESTATUSCODE = {
    Accepted: 122210001,
};
const CLOSEAS = {
    Won: 1
};
const ACCOUNT_TYPE = {
    Agency: 1,
    AgencyLocation: 2,
    EmployerGroup: 4,
    Individual: 5,
    Medicare: 6
};
const ENTITY = {
    Quote: 'quote',
    account: 'account',
    Contact: 'contact',
    Hsl_State: 'hsl_state',
    systemuser: 'systemuser'
};
const STAGES = {
    Deciding: "Deciding",
    Installing: "Installing",
    Closed: "Closed",
    Quoting: "Quoting",
    New: "New",
};
const LABELS = {
    agentViewId: "{00000000-0000-0000-0000-000000000001}",
    agentContactViewId: "{00000000-0000-0000-0000-000000000011}",
    primaryAssociationViewId: "{00000000-0000-0000-0000-000000000111}",
    viewName: "Active Association",
    agentViewName: "Related Agents"
};
const SALESSTAGEPICKLISTLABES = {
    Qualify: "Qualify",
    GatheringInfo: "Gathering Info",
    Quoting: "Quoting",
    UWNegotiations: "UW Negotiations",
    Requoting: "Requoting",
    Deciding: "Deciding",
    Installing: "Installing",
    Closed: "Closed",
    New: "New",
    BrokerMeetingReview: "Broker Meeting/Review",
    CarrierUWLastLook: "Carrier/UW Last Look",
    EmployerPresentation: "Employer Presentation",
    FinalNegotiationsReview: "Final Negotiations/Review"
};
const SYSTEMUSER_FIELDS = {
    agentcontactid: "_er_agentcontactid_value",
    agencyid: "_er_agencyid_value",
};
const FIELDS = {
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
};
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
const CONFIG = {
    //#200397 UnknownAgentId is a contact “Unknown Agent” (ID: 6376d36c-cfa9-f011-bbd2-000d3a5a058f) master data used to filter Agents based on Agency on Opportunity.
    UnknownAgentId: "6376d36c-cfa9-f011-bbd2-000d3a5a058f",
    dummyGuid: '00000000-0000-0000-0000-000000000000',
    PrimaryAssociationsByAgency: `<fetch>
                                    <entity name="account">
                                        <attribute name="name" />
                                        <attribute name="accountid" />
                                         <link-entity name="contact" from="contactid" to="primarycontactid" link-type="outer" alias='contact'>
                                            <attribute name="emailaddress1" />
                                         </link-entity>
                                        <link-entity name="er_accountassociation" from="er_associationid" to="accountid">
                                        <filter>
                                            <condition attribute="er_accountid" operator="eq" value="{potentialCustomerId}" />
                                        </filter>
                                        </link-entity>
                                    </entity>
                                </fetch>`,
    PrimaryAssociationAdvanceFormLayoutXml: `<grid name='resultset' object='1' select='1' icon='1' preview='1'> 
                                                <row name='result' id='accountid'> 
                                                    <cell name='accountnumber'/> 
                                                    <cell name='name' width='50' /> 
                                                    <cell name='telephone1'  /> 
                                                    <cell name='address1_city' /> 
                                                    <cell name='address1_stateorprovince' /> 
                                                    <cell name='primarycontactid' /> 
                                                    <cell name='contact.emailaddress1' /> 
                                                    <cell name='emailaddress1' /> 
                                                    <cell name='ownerid' /> 
                                                </row> 
                                            </grid>`,
    AgentLayoutXml: `<grid name="resultset" object="2" jump="fullname" select="1" icon="1" preview="1">
                        <row name="result" id="contactid">
                            <cell name="fullname" width="100" />
                            <cell name="customertypecode" width="100" />
                            <cell name="address1_city" width="100" />
                            <cell name="emailaddress1" width="100" />
                            <cell name="parentcustomerid" width="100" />
                            <cell name="telephone1" width="100" />
                        </row>
                    </grid>`,
    AgentFilterFetchXml: `<fetch>
                            <entity name="contact">
                                <attribute name="contactid" />
                                <attribute name="firstname" />
                                <attribute name="lastname" />
                                <attribute name="address1_city" />
                                <attribute name="emailaddress1" />
                                <attribute name="fullname" />
                                <attribute name="parentcustomerid" />
                                <attribute name="telephone1" />
                                <attribute name="customertypecode" />
                                <filter>
                                    <condition attribute="statecode" operator="eq" value="0" />
                                    <filter type="or">
                                    <condition attribute="contactid" operator="eq" value="{UnknownAgentId}" />
                                        {listOfRelatedAccounts}
                                    </filter>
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
    AgencyContactFetchXml: `<fetch>
  <entity name="contact">
    <attribute name="fullname" />
    <attribute name="parentcustomerid" />
    <filter type="or">
      <filter type="and">
        <condition attribute="statecode" operator="eq" value="0" />
        <filter type="or">
          <condition attribute="parentcustomerid" operator="eq" value="{parentAgency}" />
          <condition entityname="parent" attribute="accountid" operator="eq" value="{parentAgency}" />
          <condition entityname="grandparent" attribute="accountid" operator="eq" value="{parentAgency}" />
          <condition entityname="greatgrandparent" attribute="accountid" operator="eq" value="{parentAgency}" />
        </filter>
      </filter>
      <condition attribute="contactid" operator="eq" value="{UnknownAgentId}" />
    </filter>
    <link-entity name="account" from="accountid" to="parentcustomerid" link-type="outer" alias="agency">
      <attribute name="name" />
      <attribute name="er_officeid" />
      <link-entity name="account" from="accountid" to="parentaccountid" link-type="outer" alias="parent">
        <attribute name="name" />
        <link-entity name="account" from="accountid" to="parentaccountid" link-type="outer" alias="grandparent">
          <attribute name="name" />
          <link-entity name="account" from="accountid" to="parentaccountid" link-type="outer" alias="greatgrandparent">
            <attribute name="name" />
          </link-entity>
        </link-entity>
      </link-entity>
    </link-entity>
  </entity>
</fetch>
`,
    MBA_Ind_Medi_contactsFetch: `<fetch>
        <entity name="contact">
             <attribute name="contactid" />
            <attribute name="firstname" />
            <attribute name="lastname" />
            <attribute name="address1_city" />
            <attribute name="emailaddress1" />
            <attribute name="fullname" />
            <attribute name="parentcustomerid" />
            <attribute name="telephone1" />
            <attribute name="customertypecode" />
            <filter type="or">
            <filter type="and">
                <condition attribute="statecode" operator="eq" value="0" />
                <filter type="or">
                <condition attribute="parentcustomerid" operator="eq" value="{accountId}" />
                <condition entityname="parent" attribute="accountid" operator="eq" value="{accountId}" />
                <condition entityname="grandparent" attribute="accountid" operator="eq" value="{accountId}" />
                <condition entityname="greatgrandparent" attribute="accountid" operator="eq" value="{accountId}" />
                </filter>
            </filter>
            <condition attribute="contactid" operator="eq" value="{UnknownAgentId}" />
            </filter>
            <link-entity name="account" from="accountid" to="parentcustomerid" link-type="outer" alias="agency">
            <attribute name="name" />
            <attribute name="er_officeid" />
            <link-entity name="account" from="accountid" to="parentaccountid" link-type="outer" alias="parent">
                <attribute name="name" />
                <link-entity name="account" from="accountid" to="parentaccountid" link-type="outer" alias="grandparent">
                <attribute name="name" />
                <link-entity name="account" from="accountid" to="parentaccountid" link-type="outer" alias="greatgrandparent">
                    <attribute name="name" />
                </link-entity>
                </link-entity>
            </link-entity>
            </link-entity>
        </entity>
        </fetch>`
};
async function onLoad(executionContext) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    const formContext = executionContext.getFormContext();
    await onPipelinePhaseChange(executionContext);
    formContext.getAttribute(FIELDS.stepname).addOnChange(onPipelinePhaseChange);
    hideShowFieldsForERSalesBPF(executionContext);
    (_a = formContext.getAttribute(FIELDS.Division)) === null || _a === void 0 ? void 0 : _a.addOnChange(hideShowFieldsForERSalesBPF);
    (_b = formContext.getAttribute(FIELDS.OpportunityType)) === null || _b === void 0 ? void 0 : _b.addOnChange(hideShowFieldsForERSalesBPF);
    (_c = formContext.getAttribute(FIELDS.QuotesAccepted)) === null || _c === void 0 ? void 0 : _c.addOnChange(onChangeQuoteAcceptedOnBPF);
    (_d = formContext.getAttribute(FIELDS.QuotesAccepted)) === null || _d === void 0 ? void 0 : _d.addOnChange(validateQuoteAccepted);
    (_e = formContext.getAttribute(FIELDS.CloseAs)) === null || _e === void 0 ? void 0 : _e.addOnChange(validateQuoteAccepted);
    formContext.getAttribute(FIELDS.CreateCarrierQuotes).addOnChange(OnCreateCarrierQuoteSet);
    formContext.data.process.addOnPreStageChange(validateQuoteAccepted);
    formContext.getAttribute(FIELDS.customerid).addOnChange(onPotentialCustomerChange);
    filterPrimaryAssociationsByAgency(executionContext);
    formContext.getAttribute(FIELDS.er_agency).addOnChange(onAgencyChange);
    formContext.getAttribute(FIELDS.er_officeid).addOnChange(onOfficeChange);
    formContext.getAttribute(FIELDS.Division).addOnChange(onDivisionChange);
    formContext.getAttribute(FIELDS.RequestedEffectiveDate).addOnChange(onChangeofEffectiveDate);
    filterCustomerLookup(executionContext);
    filterAgentByAgency(executionContext);
    const agencyAgentLookupHandler = new AgencyAgentLookupHandler();
    (_f = formContext.getAttribute(FIELDS.Division)) === null || _f === void 0 ? void 0 : _f.addOnChange(agencyAgentLookupHandler.setAgencyAgentLookup.bind(agencyAgentLookupHandler));
    onAnnualRevenueChange(executionContext);
    (_g = formContext.getAttribute(FIELDS.AnnualRevenue)) === null || _g === void 0 ? void 0 : _g.addOnChange(onAnnualRevenueChange);
    // Added Parent contact changes event to clear the validation message when opportunity type changes from Indivisual/medicate to employer group. 
    (_h = formContext.getAttribute(FIELDS.Parentcontactid)) === null || _h === void 0 ? void 0 : _h.addOnChange(onAnnualRevenueChange);
}
function onChangeofEffectiveDate(executionContext) {
    getEffectiveDateDifference(executionContext);
}
function onDivisionChange(executionContext) {
    getEffectiveDateDifference(executionContext);
    filterAgentByAgency(executionContext);
}
async function onAnnualRevenueChange(executionContext) {
    const isAnyQuoteAccepted = await anyQuoteAccepted(executionContext);
    (0,_common__WEBPACK_IMPORTED_MODULE_0__.setAnnualRevenueRequired)(executionContext.getFormContext(), isAnyQuoteAccepted);
}
function getEffectiveDateDifference(executionContext) {
    var _a, _b;
    const formContext = executionContext.getFormContext();
    const division = (_a = formContext.getAttribute(FIELDS.Division)) === null || _a === void 0 ? void 0 : _a.getValue();
    const effDate = (_b = formContext.getAttribute(FIELDS.RequestedEffectiveDate)) === null || _b === void 0 ? void 0 : _b.getValue();
    const today = new Date();
    if (division == null || effDate == null)
        return;
    const alertStrings = {
        confirmButtonLabel: MESSAGES.ok,
        text: '',
        title: MESSAGES.effectiveDateMessageTitle
    };
    const eff_date = new Date(effDate.getFullYear(), effDate.getMonth(), effDate.getDate());
    const cur_date = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const diffTime = cur_date.getTime() - eff_date.getTime();
    const days = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    if (division == DIVISION.EmersonRogers && days >= 45) {
        alertStrings.text = MESSAGES.effectiveDateMsgER;
        Xrm.Navigation.openAlertDialog(alertStrings);
    }
    else if (division == DIVISION.Mba && days >= 90) {
        alertStrings.text = MESSAGES.effectiveDateMsgMBA;
        Xrm.Navigation.openAlertDialog(alertStrings);
    }
}
async function onPotentialCustomerChange(context) {
    var _a, _b, _c;
    const formContext = context.getFormContext();
    const division = (_a = formContext.getAttribute(FIELDS.Division)) === null || _a === void 0 ? void 0 : _a.getValue();
    const agent = (_b = formContext.getAttribute(FIELDS.AgentId)) === null || _b === void 0 ? void 0 : _b.getValue();
    await filterPrimaryAssociationsByAgency(context, true);
    await filterAgentByAgency(context);
    const modifiedAgent = (_c = formContext.getAttribute(FIELDS.AgentId)) === null || _c === void 0 ? void 0 : _c.getValue();
    if (formContext.ui.getFormType() == 1 && agent) {
        if (division == DIVISION.Mba && (!modifiedAgent || agent[0].id != modifiedAgent[0].id)) {
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.setLookupField)(context, agent[0].id, agent[0].name, ENTITY.Contact, FIELDS.AgentId);
        }
    }
    const isAnyQuoteAccepted = await anyQuoteAccepted(context);
    (0,_common__WEBPACK_IMPORTED_MODULE_0__.setAnnualRevenueRequired)(context, isAnyQuoteAccepted);
}
function OnCreateCarrierQuoteSet(context) {
    const formContext = context.getFormContext();
    const isCreateQuote = formContext.getAttribute(FIELDS.CreateCarrierQuotes).getValue();
    if (isCreateQuote)
        formContext.data.entity.save();
}
async function filterPrimaryAssociationsByAgency(context, isPotentialCustomerChange = false) {
    var _a;
    const formContext = context.getFormContext();
    const potentialCustomer = formContext.getAttribute(FIELDS.customerid).getValue();
    if (potentialCustomer) {
        if (isPotentialCustomerChange)
            formContext.getAttribute(FIELDS.er_primaryassociation).setValue(null);
        const potentialCustomerId = (_a = potentialCustomer[0]) === null || _a === void 0 ? void 0 : _a.id;
        const filterFetchXml = CONFIG.PrimaryAssociationsByAgency.replace("{potentialCustomerId}", potentialCustomerId);
        const advanceFormLayoutXml = CONFIG.PrimaryAssociationAdvanceFormLayoutXml;
        const primaryAssociationLookupControl = formContext.getControl(FIELDS.er_primaryassociation);
        primaryAssociationLookupControl.addCustomView(LABELS.primaryAssociationViewId, ENTITY.account, LABELS.viewName, filterFetchXml, advanceFormLayoutXml, true);
    }
}
function onOfficeChange(executionContext) {
    filterCustomerLookup(executionContext);
    filterAgentByAgency(executionContext);
}
function onAgencyChange(context) {
    filterAgentByAgency(context);
    filterCustomerLookup(context);
}
function filterCustomerLookup(executionContext) {
    const formContext = executionContext.getFormContext();
    const office = formContext.getAttribute(FIELDS.er_officeid).getValue();
    const agency = formContext.getAttribute(FIELDS.er_agency).getValue();
    let filterXml = `<filter>
        <condition attribute="accountid" operator="not-null" />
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
    const customerCtrl = formContext.getControl(FIELDS.customerid);
    customerCtrl.setEntityTypes(["account"]);
    if (customerCtrl._customPreSearchHandler) {
        customerCtrl.removePreSearch(customerCtrl._customPreSearchHandler);
    }
    const newHandler = function () {
        customerCtrl.addCustomFilter(filterXml, "account");
    };
    customerCtrl._customPreSearchHandler = newHandler;
    customerCtrl.addPreSearch(newHandler);
}
async function filterAgentByAgency(context) {
    var _a, _b, _c;
    const formContext = context.getFormContext();
    const agency = formContext.getAttribute(FIELDS.er_agency).getValue();
    const AgentContactIdLookupControl = formContext.getControl(FIELDS.AgentContactId);
    const AgentIdLookupControl = formContext.getControl(FIELDS.AgentId);
    const division = (_a = formContext.getAttribute(FIELDS.Division)) === null || _a === void 0 ? void 0 : _a.getValue();
    let accType;
    const parentCustomer = (_b = formContext.getAttribute(FIELDS.customerid)) === null || _b === void 0 ? void 0 : _b.getValue();
    if (parentCustomer) {
        let parentCustomerId = parentCustomer[0].id.replace(/[{}]/g, '');
        const parentAcc = await Xrm.WebApi.retrieveRecord(ENTITY.account, parentCustomerId, `?$select=er_accounttypechoice&$filter=(accountid eq ${parentCustomerId})`);
        accType = parentAcc === null || parentAcc === void 0 ? void 0 : parentAcc.er_accounttypechoice;
    }
    let parentAccountId;
    let filterFetchXml;
    if (agency) {
        const agencyId = (_c = agency[0]) === null || _c === void 0 ? void 0 : _c.id;
        parentAccountId = await getRelatedParentAndLocations(agencyId);
    }
    if (division == DIVISION.Mba || (accType == ACCOUNT_TYPE.Individual || accType == ACCOUNT_TYPE.Medicare)) {
        filterFetchXml = CONFIG.MBA_Ind_Medi_contactsFetch.replace(/{accountId}/g, parentAccountId !== null && parentAccountId !== void 0 ? parentAccountId : CONFIG.dummyGuid);
        filterFetchXml = filterFetchXml.replace(/{UnknownAgentId}/g, CONFIG.UnknownAgentId);
    }
    else {
        filterFetchXml = CONFIG.AgencyContactFetchXml.replace(/{parentAgency}/g, parentAccountId !== null && parentAccountId !== void 0 ? parentAccountId : CONFIG.dummyGuid);
        filterFetchXml = filterFetchXml.replace(/{UnknownAgentId}/g, CONFIG.UnknownAgentId);
    }
    AgentIdLookupControl === null || AgentIdLookupControl === void 0 ? void 0 : AgentIdLookupControl.addCustomView(LABELS.agentViewId, ENTITY.Contact, LABELS.agentViewName, filterFetchXml, CONFIG.AgentLayoutXml, true);
    AgentContactIdLookupControl === null || AgentContactIdLookupControl === void 0 ? void 0 : AgentContactIdLookupControl.addCustomView(LABELS.agentContactViewId, ENTITY.Contact, LABELS.agentViewName, filterFetchXml, CONFIG.AgentLayoutXml, true);
}
async function getRelatedParentAndLocations(accountId) {
    const accountIds = [];
    accountIds.push(accountId.replace(/[{}}]/g, ''));
    let parentAccountId;
    const fetchXml = CONFIG.TopParentFetchXml.replace(/{agencyId}/g, accountId);
    const result = await Xrm.WebApi.retrieveMultipleRecords(ENTITY.account, `?fetchXml=${encodeURIComponent(fetchXml)}`);
    if (result && (result === null || result === void 0 ? void 0 : result.entities.length) > 0) {
        parentAccountId = result.entities[0]['accountid'];
    }
    return parentAccountId;
}
async function validateQuoteAccepted(executionContext) {
    var _a, _b, _c, _d, _e;
    const formContext = executionContext.getFormContext();
    const clientacceptedcode = formContext.getAttribute(FIELDS.QuotesAccepted);
    const clientacceptedcodeValue = clientacceptedcode === null || clientacceptedcode === void 0 ? void 0 : clientacceptedcode.getValue();
    const closeas = formContext.getAttribute(FIELDS.CloseAs).getValue();
    const process = formContext.data.process;
    const activeStage = process === null || process === void 0 ? void 0 : process.getActiveStage();
    const activeStageName = activeStage === null || activeStage === void 0 ? void 0 : activeStage.getName();
    if (clientacceptedcodeValue || closeas == CLOSEAS.Won) {
        const result = await anyQuoteAccepted(executionContext);
        if (!result) {
            if (clientacceptedcode) {
                clientacceptedcode.setValue(false);
                onChangeQuoteAcceptedOnBPF(executionContext);
            }
            if (closeas)
                formContext.getAttribute(FIELDS.CloseAs).setValue(null);
            if (((_b = (_a = executionContext.getFormContext().data) === null || _a === void 0 ? void 0 : _a.entity) === null || _b === void 0 ? void 0 : _b.getIsDirty())
                && typeof ((_c = executionContext.getEventArgs()) === null || _c === void 0 ? void 0 : _c.getSaveMode) != 'undefined'
                && ((_d = executionContext.getEventArgs()) === null || _d === void 0 ? void 0 : _d.getSaveMode()) !== 70
                && ((_e = executionContext.getEventArgs()) === null || _e === void 0 ? void 0 : _e.getSaveMode()) !== 1)
                formContext.data.save();
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.quoteAcceptValidationTitle, MESSAGES.quoteAcceptValidationMsg, MESSAGES.ok);
        }
    }
}
async function anyQuoteAccepted(executionContext) {
    const formContext = executionContext.getFormContext();
    const recordId = formContext.data.entity.getId();
    if (!recordId)
        return false;
    const opportunityId = recordId.replace(/[{}]/g, "");
    const queryOptions = `${MESSAGES.getStatusQuery} '${opportunityId}'`;
    const results = await Xrm.WebApi.retrieveMultipleRecords(ENTITY.Quote, queryOptions);
    const hasAccepted = results.entities.some(result => result.statuscode === QUOTESTATUSCODE.Accepted);
    return hasAccepted;
}
async function onPipelinePhaseChange(executionContext) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j;
    //ER-Opportunity - Sales Process - cfc36f6a-7427-f011-8c4e-000d3a310c66
    if (getActiveBPFStageId(executionContext) == FIELDS.ProcessId) {
        const formContext = executionContext.getFormContext();
        const stepNameAttr = formContext.getAttribute(FIELDS.stepname);
        const salesStageAttr = formContext.getAttribute(FIELDS.er_salesstagecode);
        const salesStageCtrl = formContext.getControl(FIELDS.er_salesstagecode);
        if (!stepNameAttr || !salesStageAttr || !salesStageCtrl)
            return;
        const stepName = stepNameAttr.getValue();
        const quotingStages = [SALESSTAGEPICKLISTLABES.Quoting, SALESSTAGEPICKLISTLABES.UWNegotiations, SALESSTAGEPICKLISTLABES.Requoting];
        const decidingStages = [SALESSTAGEPICKLISTLABES.Deciding, SALESSTAGEPICKLISTLABES.BrokerMeetingReview, SALESSTAGEPICKLISTLABES.CarrierUWLastLook, SALESSTAGEPICKLISTLABES.EmployerPresentation, SALESSTAGEPICKLISTLABES.FinalNegotiationsReview];
        try {
            const options = [
                { value: 122210000, label: SALESSTAGEPICKLISTLABES.Qualify },
                { value: 122210001, label: SALESSTAGEPICKLISTLABES.GatheringInfo },
                { value: 122210002, label: SALESSTAGEPICKLISTLABES.Quoting },
                { value: 122210003, label: SALESSTAGEPICKLISTLABES.UWNegotiations },
                { value: 122210004, label: SALESSTAGEPICKLISTLABES.Requoting },
                { value: 122210005, label: SALESSTAGEPICKLISTLABES.Deciding },
                { value: 122210006, label: SALESSTAGEPICKLISTLABES.BrokerMeetingReview },
                { value: 122210007, label: SALESSTAGEPICKLISTLABES.CarrierUWLastLook },
                { value: 122210008, label: SALESSTAGEPICKLISTLABES.EmployerPresentation },
                { value: 122210009, label: SALESSTAGEPICKLISTLABES.FinalNegotiationsReview },
                { value: 122210010, label: SALESSTAGEPICKLISTLABES.Installing },
                { value: 122210011, label: SALESSTAGEPICKLISTLABES.Closed },
                { value: 122210012, label: SALESSTAGEPICKLISTLABES.New }
            ];
            if (!options)
                return;
            (_b = (_a = salesStageCtrl).clearOptions) === null || _b === void 0 ? void 0 : _b.call(_a);
            let filteredOptions = [];
            if (quotingStages.includes(stepName) || (stepName && stepName.toLowerCase().includes(STAGES.Quoting.toLowerCase()))) {
                filteredOptions = options.filter((o) => quotingStages.includes(o.label));
                const value = getOptionValueByLabel(options, STAGES.Quoting);
                if (value !== null)
                    salesStageAttr.setValue(value);
                (_d = (_c = salesStageCtrl).setDisabled) === null || _d === void 0 ? void 0 : _d.call(_c, false);
            }
            else if (decidingStages.includes(stepName) || (stepName && stepName.toLowerCase().includes((_e = STAGES === null || STAGES === void 0 ? void 0 : STAGES.Deciding) === null || _e === void 0 ? void 0 : _e.toLowerCase()))) {
                filteredOptions = options.filter((o) => decidingStages.includes(o.label));
                const value = getOptionValueByLabel(options, STAGES.Deciding);
                if (value !== null)
                    salesStageAttr.setValue(value);
                (_g = (_f = salesStageCtrl).setDisabled) === null || _g === void 0 ? void 0 : _g.call(_f, false);
            }
            else {
                filteredOptions = options;
                (_j = (_h = salesStageCtrl).setDisabled) === null || _j === void 0 ? void 0 : _j.call(_h, true);
            }
            filteredOptions.forEach((option) => {
                var _a, _b;
                if (!option.value || !option.label) {
                    return;
                }
                (_b = (_a = salesStageCtrl).addOption) === null || _b === void 0 ? void 0 : _b.call(_a, {
                    text: option.label,
                    value: option.value
                });
            });
        }
        catch (error) {
            (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.exception, error, MESSAGES.ok);
        }
    }
}
async function hideShowFieldsForERSalesBPF(executionContext) {
    //Ref: 200814: MBA Individual Happy Path Requirements
    const formContext = executionContext.getFormContext();
    const attrDivision = formContext.getAttribute(FIELDS.Division);
    const attrOpportunityType = formContext.getAttribute(FIELDS.OpportunityType);
    const commonFields = [`header_process_${FIELDS.PotentialCustomer}`,
        `header_process_${FIELDS.Summary}`,
        `header_process_${FIELDS.AppointmentDate}`,
        `header_process_${FIELDS.QuoteSentOn}`,
        `header_process_${FIELDS.HowQuotesSent}`,
        `header_process_${FIELDS.FollowUpDate}`,
        `header_process_${FIELDS.ERSummary}`,
        `header_process_${FIELDS.QuotesAccepted}`,
        `header_process_${FIELDS.CreateInstallationCase}`,
        `header_process_${FIELDS.CloseAs}`,
        `header_process_${FIELDS.Currentsituation_1}`,
        `header_process_${FIELDS.InformationVerified}`
    ];
    const mbaMedicareFields = [`header_process_${FIELDS.PermissionToContactMethod}`,
        `header_process_${FIELDS.PermissionToContactDate}`,
        `header_process_${FIELDS.DateSOACompleted}`,
        `header_process_${FIELDS.Vantage65Profile}`,
        `header_process_${FIELDS.AllBenefitsAdded}`,
    ];
    const mbaIndividualFields = [
        `header_process_${FIELDS.ConsumerConsentForm}`,
        `header_process_${FIELDS.ConsumerConsentFormDateSent}`,
        `header_process_${FIELDS.ConsumerConsentFormDateReceived}`,
        `header_process_${FIELDS.AllBenefitsAdded}`
    ];
    try {
        //MBA and Individual
        const isMBAIndividual = (attrDivision === null || attrDivision === void 0 ? void 0 : attrDivision.getValue()) == 52 && (attrOpportunityType === null || attrOpportunityType === void 0 ? void 0 : attrOpportunityType.getValue()) == 122210003;
        console.log("isMBAIndividual : " + isMBAIndividual);
        const isMBAMedicare = (attrDivision === null || attrDivision === void 0 ? void 0 : attrDivision.getValue()) == 52 && (attrOpportunityType === null || attrOpportunityType === void 0 ? void 0 : attrOpportunityType.getValue()) == 122210004;
        console.log("isMBAMedicare : " + isMBAMedicare);
        if (isMBAIndividual == true) {
            const fieldsToShow = [...commonFields, ...mbaIndividualFields];
            showHideFieldBPFFields(executionContext, fieldsToShow, true);
        }
        else if (isMBAMedicare == true) {
            const fieldsToShow = [...commonFields, ...mbaMedicareFields];
            showHideFieldBPFFields(executionContext, fieldsToShow, true);
        }
        else {
            //SHOW or HIDE all fields 
            showHideFieldBPFFields(executionContext, commonFields, true);
        }
        const isAnyQuoteAccepted = await anyQuoteAccepted(executionContext);
        (0,_common__WEBPACK_IMPORTED_MODULE_0__.setAnnualRevenueRequired)(formContext, isAnyQuoteAccepted);
    }
    catch (e) {
        console.log(e);
    }
}
function showHideFieldBPFFields(executionContext, fields, showField) {
    const formContext = executionContext.getFormContext();
    formContext.ui.controls.forEach(function (control) {
        var _a;
        const controlName = control.getName();
        if (controlName.toLowerCase().startsWith('header_process_')) { //Consider onlt BPF fields
            if (fields.includes(controlName)) {
                if (controlName == `header_process_${FIELDS.HowQuotesSent}`) {
                    const QuoteSentOnAttrValue = (_a = formContext.getControl(`header_process_${FIELDS.QuoteSentOn}`).getAttribute()) === null || _a === void 0 ? void 0 : _a.getValue();
                    if (QuoteSentOnAttrValue) {
                        control.setVisible(showField);
                    }
                    else {
                        control.setVisible(false);
                    }
                }
                else if (controlName == `header_process_${FIELDS.InformationVerified}`) {
                    onChangeQuoteAcceptedOnBPF(executionContext);
                }
                else {
                    control.setVisible(showField);
                    formContext.getControl(`${controlName}`).setVisible(showField);
                }
            }
            else {
                control.setVisible(!showField); //false for MBA
                formContext.getControl(`${controlName}`).setVisible(!showField);
            }
        }
    });
}
function onChangeQuoteAcceptedOnBPF(executionContext) {
    var _a, _b;
    const formContext = executionContext.getFormContext();
    const informationVerifiedControl = formContext.getControl(`header_process_${FIELDS.InformationVerified}`);
    const QuotesAcceptedAttrValue = (_b = (_a = formContext.getControl(`header_process_${FIELDS.QuotesAccepted}`)) === null || _a === void 0 ? void 0 : _a.getAttribute()) === null || _b === void 0 ? void 0 : _b.getValue();
    if (informationVerifiedControl) {
        if (QuotesAcceptedAttrValue) {
            informationVerifiedControl.setVisible(true);
            informationVerifiedControl.getAttribute().setRequiredLevel('required');
            informationVerifiedControl.setDisabled(false);
        }
        else {
            informationVerifiedControl.setVisible(true);
            informationVerifiedControl.getAttribute().setRequiredLevel('none');
            informationVerifiedControl.getAttribute().setValue(null);
            informationVerifiedControl.setDisabled(true);
        }
    }
}
function getActiveBPFStageId(executionContext) {
    var formContext = executionContext.getFormContext();
    const activeProcess = formContext.data.process.getActiveProcess();
    if (activeProcess) {
        const bpfName = activeProcess.getName();
        return activeProcess.getId();
    }
    return null;
}
function getOptionValueByLabel(options, label) {
    const match = options.find(o => { var _a, _b; return ((_b = (_a = o.Label) === null || _a === void 0 ? void 0 : _a.UserLocalizedLabel) === null || _b === void 0 ? void 0 : _b.Label) === label; });
    return match ? match.Value : null;
}
class AgencyAgentLookupHandler {
    constructor() {
        // Bug# 265419
        // This is a class so we can preserve the previousValue across multiple calls to setAgencyAgentLookup when the branch field changes.
        // We need to know if the previous value was MBA so we can clear the agency and agent fields if the user changes away from MBA.   
        // We DONT want to clear if the fields if the division was initially blank and the user selects Emerson Rogers.
        this.previousValue = undefined;
    }
    async setAgencyAgentLookup(executionContext) {
        var _a, _b, _c;
        const formContext = executionContext.getFormContext();
        try {
            const division = (_a = formContext.getAttribute(FIELDS.Division)) === null || _a === void 0 ? void 0 : _a.getValue();
            const currentUserId = Xrm.Utility.getGlobalContext().userSettings.userId;
            if (formContext.ui.getFormType() == 1) {
                if (division == DIVISION.Mba) {
                    const selectQuery = `?$select=${SYSTEMUSER_FIELDS.agencyid},${SYSTEMUSER_FIELDS.agentcontactid}`;
                    await Xrm.WebApi.retrieveRecord(ENTITY.systemuser, currentUserId, selectQuery).then((result) => {
                        const agencyid = result[SYSTEMUSER_FIELDS.agencyid];
                        const agencyid_name = result[`${SYSTEMUSER_FIELDS.agencyid}@OData.Community.Display.V1.FormattedValue`];
                        const agentcontactid = result[SYSTEMUSER_FIELDS.agentcontactid];
                        const agentcontactid_name = result[`${SYSTEMUSER_FIELDS.agentcontactid}@OData.Community.Display.V1.FormattedValue`];
                        if (agencyid && formContext.getAttribute(FIELDS.er_agency)) {
                            (0,_common__WEBPACK_IMPORTED_MODULE_0__.setLookupField)(executionContext, agencyid, agencyid_name, ENTITY.account, FIELDS.er_agency);
                        }
                        if (agentcontactid && formContext.getAttribute(FIELDS.AgentId)) {
                            (0,_common__WEBPACK_IMPORTED_MODULE_0__.setLookupField)(executionContext, agentcontactid, agentcontactid_name, ENTITY.Contact, FIELDS.AgentId);
                        }
                    }, (error) => {
                        console.log(error === null || error === void 0 ? void 0 : error.message);
                    });
                }
                else if (this.previousValue === DIVISION.Mba) {
                    (_b = formContext.getAttribute(FIELDS.er_agency)) === null || _b === void 0 ? void 0 : _b.setValue(null);
                    (_c = formContext.getAttribute(FIELDS.AgentId)) === null || _c === void 0 ? void 0 : _c.setValue(null);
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

(er = typeof er === "undefined" ? {} : er).form_opportunity = __webpack_exports__;
/******/ })()
;
//# sourceMappingURL=maps/form_opportunity.js.map
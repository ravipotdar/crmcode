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
/* harmony export */   getValue: () => (/* binding */ getValue),
/* harmony export */   hasRole: () => (/* binding */ hasRole),
/* harmony export */   isRoleAssigned: () => (/* binding */ isRoleAssigned),
/* harmony export */   lookupValueEquals: () => (/* binding */ lookupValueEquals),
/* harmony export */   progressIndicator: () => (/* binding */ progressIndicator),
/* harmony export */   refreshGrid: () => (/* binding */ refreshGrid),
/* harmony export */   requireAttribute: () => (/* binding */ requireAttribute),
/* harmony export */   saveIfIsDirtyForm: () => (/* binding */ saveIfIsDirtyForm),
/* harmony export */   setDisabled: () => (/* binding */ setDisabled),
/* harmony export */   setFieldEnabled: () => (/* binding */ setFieldEnabled),
/* harmony export */   setLookupField: () => (/* binding */ setLookupField),
/* harmony export */   showAlert: () => (/* binding */ showAlert),
/* harmony export */   showHideAttribute: () => (/* binding */ showHideAttribute),
/* harmony export */   showHideCreateNewSection: () => (/* binding */ showHideCreateNewSection),
/* harmony export */   validateAndFormatPhone: () => (/* binding */ validateAndFormatPhone)
/* harmony export */ });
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
};
const ROLES = {
    systemAdmin: 'System Administrator',
    customerServiceRep: 'Customer Service Representitive',
    salesRep: 'Sales Representitive',
    erCrmChampion: 'er - crm champion'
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
/*!****************************************!*\
  !*** ./src/code/ribbon_comet_agent.ts ***!
  \****************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   disableSendToAgentButton: () => (/* binding */ disableSendToAgentButton),
/* harmony export */   filterAddExistingCometAgents: () => (/* binding */ filterAddExistingCometAgents),
/* harmony export */   sendAgentToNCS: () => (/* binding */ sendAgentToNCS)
/* harmony export */ });
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./common */ "./src/code/common.ts");

let FIELDS = {
    agent: {
        er_accountid: 'er_accountid',
        er_cometid: 'er_cometid',
        er_branchchoice: 'er_branchchoice',
        er_departmentgrouping: 'er_departmentgrouping'
    },
    agency: {
        er_address_w9_zip: 'er_address_w9_zip',
        er_address2_stateid: 'er_address2_stateid',
        er_affiliateidcode: 'er_affiliateidcode',
        er_parentagency: 'er_parentagency',
        parentaccountid: 'parentaccountid',
        er_mcode: 'er_mcode',
        er_accounttypechoice: 'er_accounttypechoice'
    }
};
var AccountType;
(function (AccountType) {
    AccountType[AccountType["Agency"] = 1] = "Agency";
    AccountType[AccountType["AgencyLocation"] = 2] = "AgencyLocation";
})(AccountType || (AccountType = {}));
var Division;
(function (Division) {
    Division[Division["EmersonRogers"] = 51] = "EmersonRogers";
    Division[Division["MBA"] = 52] = "MBA";
})(Division || (Division = {}));
const ROLES = {
    ERPermissionAddAgentToComet: '8699d024-df9a-f011-b4cc-0022482d373f' //ER - Permission - Add Agent to Comet
};
let CONFIG = {
    account_comet_relationship: 'er_Account_er_Agent_er_Agent',
    primary_Entity: 'account',
    related_entity: 'er_agent',
    agencyLocationFetchXml: `<fetch>
                    <entity name="account">
                        <attribute name="er_mcode" />
                        <filter>
                            <condition attribute="accountid" operator="eq" value="{accountid}" />
                        </filter>
                    </entity>
                    </fetch>`,
    cometAgentFilterXml: `<filter type='and'>
                            <condition attribute='er_mcode' operator='eq' value='{mcode}' />
                        </filter>`,
    agencyFetchXml: `<fetch>
                <entity name="account">
                    <attribute name="er_address_w9_state" />
                    <attribute name="er_address_w9_zip" />
                    <attribute name="er_affiliateidcode" />
                    <attribute name="er_agencynpn" />
                    <attribute name="er_tintypecode" />
                    <attribute name="parentaccountid" />
                    <attribute name="er_cometsupport1" />
                    <attribute name="er_cometsupport2" />
                    <filter>
                        <condition attribute="accountid" operator="eq" value="{accountid}" />
                    </filter>
                    <link-entity name="account" from="accountid" to="parentaccountid" link-type="outer" alias="parent">
                    <attribute name="er_address_w9_state" />
                    <attribute name="er_address_w9_zip" />
                    <attribute name="er_affiliateidcode" />
                    <attribute name="er_agencynpn" />
                    <attribute name="er_tintypecode" />
                    <attribute name="parentaccountid" />
                    <attribute name="er_cometsupport1" />
                    <attribute name="er_cometsupport2" />
                    <link-entity name="contact" from="contactid" to="primarycontactid" link-type="outer" alias="parent_contact">
                        <attribute name="emailaddress1" />
                    </link-entity>
                    <link-entity name="er_agent" from="er_agentid" to="er_cometsupport1" link-type="outer" alias="parent_support1">
                        <attribute name="er_cometid" />
                    </link-entity>
                    <link-entity name="er_agent" from="er_agentid" to="er_cometsupport2" link-type="outer" alias="parent_support2">
                        <attribute name="er_cometid" />
                    </link-entity>
                    </link-entity>
                    <link-entity name="contact" from="contactid" to="primarycontactid" link-type="outer" alias="ac_contact">
                    <attribute name="emailaddress1" />
                    </link-entity>
                    <link-entity name="er_agent" from="er_agentid" to="er_cometsupport1" link-type="outer" alias="ac_support1">
                    <attribute name="er_cometid" />
                    </link-entity>
                    <link-entity name="er_agent" from="er_agentid" to="er_cometsupport2" link-type="outer" alias="ac_support2">
                    <attribute name="er_cometid" />
                    </link-entity>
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
            </fetch>`
};
async function sendAgentToNCS(formContext) {
    let isValid = true;
    isValid = await validateAgent(formContext);
    if (isValid) {
        sendHttpRequest(formContext, "er_SendAgentToNCSTrigger");
    }
}
async function validateAgent(formContext) {
    let isValid = true;
    Xrm.Utility.showProgressIndicator('Validating Agent...');
    var valMessage = '';
    var alertStrings = {
        confirmButtonLabel: "OK",
        text: '',
        title: "Send Agent to NCS Validation"
    };
    const agency = formContext.getAttribute(FIELDS.agent.er_accountid).getValue();
    const division = formContext.getAttribute(FIELDS.agent.er_branchchoice).getValue();
    const departmentGrouping = formContext.getAttribute(FIELDS.agent.er_departmentgrouping).getValue();
    if (division == null)
        valMessage += 'Division cannot be empty on Agent.\n';
    if (division == Division.MBA && departmentGrouping != null)
        valMessage += 'Department Grouping cannot have value when division is MBA.\n';
    else if (departmentGrouping == null && division != Division.MBA)
        valMessage += 'Department Grouping cannot be empty.\n';
    let parentAgency = null;
    if (agency) {
        const fetchXml = CONFIG.agencyFetchXml.replace('{accountid}', agency[0].id);
        const encodedFetchXml = encodeURIComponent(fetchXml);
        await Xrm.WebApi.retrieveMultipleRecords('account', `?fetchXml=${encodedFetchXml}`).then(function success(result) {
            if (result.entities.length > 0) {
                const entity = result.entities[0];
                if (entity._parentaccountid_value) {
                    if (entity['parent.er_tintypecode'] == null)
                        valMessage += 'TIN Type cannot be empty on parent agency.\n';
                    if (entity['parent.er_address_w9_state'] == null)
                        valMessage += 'W9 Address State cannot be empty on parent agency.\n';
                    if (entity['parent.er_address_w9_zip'] == null)
                        valMessage += 'W9 Address Zip cannot be empty on parent agency.\n';
                    if (entity['parent_contact.emailaddress1'] == null)
                        valMessage += 'Email address for primary contact cannot be empty on parent agency.\n';
                    //if(entity['parent.er_affiliateidcode']==null)
                    //  valMessage+='Affiliate ID cannot be empty on parent agency.\n'
                    if (entity['parent.er_agencynpn'] == null)
                        valMessage += 'Agency NPN cannot be empty on parent agency.\n';
                }
                else {
                    if (entity.er_tintypecode == null)
                        valMessage += 'TIN Type cannot be empty on agency.\n';
                    if (entity.er_address_w9_state == null)
                        valMessage += 'W9 Address State cannot be empty on agency.\n';
                    if (entity.er_address_w9_zip == null)
                        valMessage += 'W9 Address Zip cannot be empty on agency.\n';
                    if (entity['ac_contact.emailaddress1'] == null)
                        valMessage += 'Email address for primary contact cannot be empty on agency.\n';
                    // if(entity.er_affiliateidcode==null)
                    //   valMessage+='Affiliate ID cannot be empty on agency.\n'
                    if (entity.er_agencynpn == null)
                        valMessage += 'Agency NPN cannot be empty on agency.\n';
                }
                if (entity['ac_support1.er_cometid'] == null && entity['parent_support1.er_cometid'] == null)
                    valMessage += 'Comet Support 1 (AE) (having comet id) cannot be empty on agency or parent agency.\n'; //console.log(result);
                if (entity['ac_support2.er_cometid'] == null && entity['parent_support2.er_cometid'] == null)
                    valMessage += 'Comet Support 2 (BC) (having comet id) cannot be empty on agency or parent agency.\n';
            }
        }, function error(error) {
            Xrm.Utility.closeProgressIndicator();
            console.log(error.message);
        });
    }
    else
        valMessage += 'Agency cannot be empty.\n';
    Xrm.Utility.closeProgressIndicator();
    if (valMessage != '') {
        alertStrings.text = valMessage;
        if (valMessage != '') {
            isValid = false;
            Xrm.Utility.closeProgressIndicator();
            Xrm.Navigation.openAlertDialog(alertStrings);
        }
    }
    return isValid;
}
async function sendHttpRequest(formContext, variable_name) {
    var flowUrl;
    Xrm.Utility.showProgressIndicator('Sending Request...');
    const fetchXml = CONFIG.EnvironmentVariableFetch.replace('{variable_name}', variable_name);
    var encodedFetch = encodeURIComponent(fetchXml);
    await Xrm.WebApi.retrieveMultipleRecords("environmentvariablevalue", `?fetchXml=${encodedFetch}`).then(function success(result) {
        if (result.entities.length > 0) {
            flowUrl = result.entities[0].value;
        }
    }, function error(error) {
        Xrm.Utility.closeProgressIndicator();
    });
    if (flowUrl) {
        var requestBody = {
            er_agentid: formContext.data.entity.getId().replace('{', '').replace('}', ''),
            triggeredby: Xrm.Utility.getGlobalContext().userSettings.userId.replace('{', '').replace('}', '')
        };
        var request = new XMLHttpRequest();
        request.open('POST', flowUrl, false);
        request.setRequestHeader("Content-Type", "application/json");
        request.onreadystatechange = function () {
            if (request.readyState === 4) {
                formContext.data.entity.save();
                console.log("Flow successfully triggered:", request.responseText);
            }
            else {
                console.error("Error triggering flow:", request.statusText);
            }
            Xrm.Utility.closeProgressIndicator();
        };
        request.send(JSON.stringify(requestBody));
    }
    else {
        Xrm.Utility.closeProgressIndicator();
        var alertStrings = {
            confirmButtonLabel: "OK",
            text: 'Send NCS Request URL is not avaialble',
            title: "Send Agent to NCS Validation"
        };
        Xrm.Navigation.openAlertDialog(alertStrings);
    }
}
async function disableSendToAgentButton(formContext) {
    const cometId = formContext.getAttribute(FIELDS.agent.er_cometid).getValue();
    const hasRole = await (0,_common__WEBPACK_IMPORTED_MODULE_0__.isRoleAssigned)(ROLES.ERPermissionAddAgentToComet); //ER - Permission - Add Agent to Comet
    return cometId == null && hasRole === true;
}
async function filterAddExistingCometAgents(selectedEntityTypeName, selectedControl, firstPrimaryItemId) {
    var _a, _b;
    //@ts-ignore
    const formContext = selectedControl.formContext;
    const relationshipName = selectedControl.getRelationship().name;
    if (relationshipName !== CONFIG.account_comet_relationship) {
        return;
    }
    try {
        const accountType = (_a = formContext.getAttribute(FIELDS.agency.er_accounttypechoice)) === null || _a === void 0 ? void 0 : _a.getValue();
        let mcode = (_b = formContext.getAttribute(FIELDS.agency.er_mcode)) === null || _b === void 0 ? void 0 : _b.getValue();
        if (mcode == null) {
            mcode = await getMcodeFromParentAccount(formContext.data.entity.getId().replace(/[{}}]/g, ''));
            if (mcode == null) {
                var alertStrings = {
                    confirmButtonLabel: "OK",
                    text: 'No MCode found. Please set it before adding Comet Agents.',
                    title: "Missing MCode Value"
                };
                Xrm.Navigation.openAlertDialog(alertStrings);
                return;
            }
        }
        const filterxml = CONFIG.cometAgentFilterXml.replace('{mcode}', mcode);
        const lookupOptions = {
            allowMultiSelect: true,
            defaultEntityType: CONFIG.related_entity,
            entityTypes: [CONFIG.related_entity],
            disableMru: true,
            filters: [
                {
                    entityLogicalName: CONFIG.related_entity,
                    filterXml: filterxml
                }
            ]
        };
        const results = await Xrm.Utility.lookupObjects(lookupOptions);
        if (!results || results.length === 0)
            return;
        await associateSelectedCometAgents(relationshipName, CONFIG.primary_Entity, // primary entity set name
        CONFIG.related_entity, // related entity set name 
        firstPrimaryItemId.replace("{", "").replace("}", ""), selectedControl, results);
    }
    catch (error) {
        console.error("Error in filterAddExistingCometAgents:", error);
    }
}
async function getMcodeFromParentAccount(accountId) {
    let obj = {};
    let currentId = accountId;
    let mcode = null;
    while (mcode == null && currentId != null) {
        const account = await Xrm.WebApi.retrieveRecord(CONFIG.primary_Entity, currentId, "?$select=name,_parentaccountid_value,er_mcode");
        mcode = account.er_mcode;
        currentId = account["_parentaccountid_value"];
    }
    return mcode;
}
async function associateSelectedCometAgents(relationshipName, primaryEntitySetName, relatedEntitySetName, parentRecordId, gridControl, results) {
    //@ts-ignore
    const formContext = gridControl.formContext;
    formContext.ui.setFormNotification(`Associating ${results.length} Comet Agent(s)...`, "INFO", "assoc");
    for (const record of results) {
        const recordid = record.id.replace("{", "").replace("}", "");
        var associateRequest = {
            target: { entityType: primaryEntitySetName, id: parentRecordId },
            relatedEntities: [
                { entityType: relatedEntitySetName, id: recordid }
            ],
            relationship: CONFIG.account_comet_relationship,
            getMetadata: function () { return { boundParameter: null, parameterTypes: {}, operationType: 2, operationName: "Associate" }; }
        };
        //@ts-ignore
        await Xrm.WebApi.execute(associateRequest).then(function success(response) {
            if (response.ok) {
                gridControl.refresh();
                console.log(`Associated Comet Agent: ${record.name}`);
            }
        }).catch(function (error) {
            var _a;
            if ((_a = error.message) === null || _a === void 0 ? void 0 : _a.includes("matching key values already exists")) {
                console.log("Skipping duplicate association:", record.name);
            }
            else {
                throw error;
            }
        });
    }
    formContext.ui.clearFormNotification("assoc");
    formContext.ui.setFormNotification("Comet Agents associated successfully!", "SUCCESS", "assocDone");
    gridControl.refresh();
    setTimeout(() => formContext.ui.clearFormNotification("assocDone"), 3000);
}

})();

(er = typeof er === "undefined" ? {} : er).ribbon_comet_agent = __webpack_exports__;
/******/ })()
;
//# sourceMappingURL=maps/ribbon_comet_agent.js.map
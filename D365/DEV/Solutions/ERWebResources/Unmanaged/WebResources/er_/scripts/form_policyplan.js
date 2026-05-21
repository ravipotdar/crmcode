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
/* harmony export */   addPreSearch: () => (/* binding */ addPreSearch),
/* harmony export */   areGuidsEqual: () => (/* binding */ areGuidsEqual),
/* harmony export */   attachEvent: () => (/* binding */ attachEvent),
/* harmony export */   convertToEdmDate: () => (/* binding */ convertToEdmDate),
/* harmony export */   disableFormFields: () => (/* binding */ disableFormFields),
/* harmony export */   displayAlert: () => (/* binding */ displayAlert),
/* harmony export */   displayAlertPromise: () => (/* binding */ displayAlertPromise),
/* harmony export */   enableFieldsForUserRoles: () => (/* binding */ enableFieldsForUserRoles),
/* harmony export */   getNextBusinessDay: () => (/* binding */ getNextBusinessDay),
/* harmony export */   getValue: () => (/* binding */ getValue),
/* harmony export */   hasRole: () => (/* binding */ hasRole),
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
/* harmony export */   showHideCreateNewSection: () => (/* binding */ showHideCreateNewSection)
/* harmony export */ });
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
/*!*************************************!*\
  !*** ./src/code/form_policyplan.ts ***!
  \*************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   onLoad: () => (/* binding */ onLoad)
/* harmony export */ });
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./common */ "./src/code/common.ts");

const FIELD = {
    er_policyid: 'er_policyid',
    er_planid: 'er_planid',
    er_fundingtypecode: 'er_fundingtypecode',
    er_groupsizecode: 'er_groupsizecode',
    er_stateid: 'er_stateid',
    er_insurancecarrierid: 'er_insurancecarrierid',
    hsl_effectivedate: 'hsl_effectivedate',
    er_insurancecarrierid_value: '_er_insurancecarrierid_value',
    er_stateid_value: '_er_stateid_value',
    er_StateId: 'er_StateId',
    er_statecode: 'er_statecode',
    hsl_policyid: 'hsl_policyid',
    er_eligibleemployees: 'er_eligibleemployees'
};
const ENTITY = {
    hsl_policy: 'hsl_policy',
    hsl_plan: 'hsl_plan'
};
const MESSAGES = {
    ok: 'Ok',
    planFilterErrorTitle: 'Filter Plans',
    planFilterError: 'Failed to filter the plan :',
    policyRetrieveErrorTitle: 'Retrieve policy details',
    policyRetrieveError: 'Failed to retrieve policy details',
};
const LABELS = {
    viewId: "{00000000-0000-0000-0000-000000000001}",
    viewName: "Policy Plan Lookup View"
};
function onLoad(context) {
    const formContext = context.getFormContext();
    formContext.getAttribute(FIELD.er_policyid).addOnChange(filterPlanLookupFromPolicy);
    filterPlanLookupFromPolicy(context);
}
async function getPolicyDetails(context) {
    try {
        const formContext = context.getFormContext();
        const policy = formContext.getAttribute(FIELD.er_policyid).getValue();
        if (policy) {
            const policyId = policy[0].id.replace(/[{}]/g, "");
            const result = await Xrm.WebApi.retrieveRecord(ENTITY.hsl_policy, policyId, `?$select=${FIELD.hsl_policyid},${FIELD.hsl_effectivedate},${FIELD.er_fundingtypecode},${FIELD.er_groupsizecode},${FIELD.er_insurancecarrierid_value},${FIELD.er_stateid_value},${FIELD.er_eligibleemployees}&$expand=${FIELD.er_StateId}($select=${FIELD.er_statecode})`);
            const policyRecord = {
                policyId: policyId,
                effectiveDate: result[FIELD.hsl_effectivedate],
                fundingTypecode: result[FIELD.er_fundingtypecode],
                groupSizeCode: result[FIELD.er_groupsizecode],
                insuranceCarrierId: result[FIELD.er_insurancecarrierid_value],
                stateId: result[FIELD.er_stateid_value],
                state_code: result[FIELD.er_StateId] != null ? result[FIELD.er_StateId][FIELD.er_statecode] : null,
                eligibleemployees: result[FIELD.er_eligibleemployees],
            };
            return policyRecord;
        }
    }
    catch (error) {
        (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.policyRetrieveErrorTitle, MESSAGES.policyRetrieveError + (error === null || error === void 0 ? void 0 : error.message), MESSAGES.ok);
    }
}
async function filterPlanLookupFromPolicy(context) {
    debugger;
    const formContext = context.getFormContext();
    const planLookupControl = formContext.getControl(FIELD.er_planid);
    try {
        const policyRecord = await getPolicyDetails(context);
        const viewId = LABELS.viewId;
        const entityName = ENTITY.hsl_plan;
        const viewDisplayName = LABELS.viewName;
        if (policyRecord === null || policyRecord === void 0 ? void 0 : policyRecord.policyId) {
            let fetchXMLFilter = `<filter type="and">`;
            if (policyRecord.state_code)
                fetchXMLFilter += `<condition attribute="er_states_code" operator="contain-values">
                            <value>${policyRecord.state_code}</value></condition>`;
            // if (policyRecord.stateId)
            //     fetchXMLFilter += `<condition attribute='er_stateid' operator="eq" value='${policyRecord.stateId}'></condition>`;
            // else
            //     fetchXMLFilter += `<condition attribute="er_stateid" operator="null" value=""></condition>`;
            if (policyRecord.insuranceCarrierId)
                fetchXMLFilter += `<condition attribute='er_carrierid' operator="eq" value='${policyRecord.insuranceCarrierId}'></condition>`;
            else
                fetchXMLFilter += `<condition attribute="er_carrierid" operator="null" value=""></condition>`;
            if (policyRecord.fundingTypecode)
                fetchXMLFilter += `<condition attribute='er_fundingtypecode' operator="eq" value='${policyRecord.fundingTypecode}'></condition>`;
            else
                fetchXMLFilter += `<condition attribute="er_fundingtypecode" operator="null" value=""></condition>`;
            if (policyRecord.effectiveDate) {
                fetchXMLFilter += `<filter type="and">`;
                fetchXMLFilter += `<condition attribute='er_effectivedatestart' operator="on-or-before" value='${policyRecord.effectiveDate}'></condition>`;
                fetchXMLFilter += `<condition attribute='er_effectivedateend' operator="on-or-after" value='${policyRecord.effectiveDate}'></condition>`;
                fetchXMLFilter += `</filter>`;
            }
            if (policyRecord.eligibleemployees !== null) {
                fetchXMLFilter += `<filter type="and">`;
                fetchXMLFilter += `<condition attribute='er_mingroupsize' operator="le" value='${policyRecord.eligibleemployees}'></condition>`;
                fetchXMLFilter += `<condition attribute='er_maxgroupsize' operator="ge" value='${policyRecord.eligibleemployees}'></condition>`;
                fetchXMLFilter += `</filter>`;
            }
            fetchXMLFilter += `</filter>`;
            const fetchXml = `<fetch version="1.0" mapping="logical" savedqueryid="6aa7df2c-2056-4124-8bcc-d29843865cf0" returntotalrecordcount="true" page="1" count="25" no-lock="false">
                    <entity name="hsl_plan">
                        <attribute name="statecode" />
                        <attribute name="hsl_planid" />
                        <attribute name="hsl_name" />
                        <attribute name="er_stateid" />
                        <attribute name="er_carrierid" />
                        <attribute name="er_fundingtypecode" />
                        <attribute name="er_effectivedatestart" />
                        <attribute name="er_effectivedateend" />
                        <attribute name="er_mingroupsize" />
                        <attribute name="er_maxgroupsize" />
                        <filter type="and">
                        <condition attribute="statecode" operator="eq" value="0" />
                        </filter>
                        <attribute name="er_carrierid" />
                        <attribute name="hsl_plannumber" />
                        ${fetchXMLFilter}
                        <order attribute="hsl_name" descending="false" />
                    </entity>
                </fetch>`;
            const layoutXml = "<grid name='resultset' object='1' select='1' icon='1' preview='1'>" +
                "<row name='result' id='hsl_planid'>" +
                "<cell name='hsl_name' width='150' />" +
                "<cell name='er_stateid' width='50' />" +
                "<cell name='er_carrierid' width='150' />" +
                "<cell name='er_fundingtypecode' width='70' />" +
                "<cell name='er_effectivedatestart' width='100' />" +
                "<cell name='er_effectivedateend' width='100' />" +
                "<cell name='er_mingroupsize' width='100' />" +
                "<cell name='er_maxgroupsize' width='100' />" +
                "</row>" +
                "</grid>";
            planLookupControl.addCustomView(viewId, entityName, viewDisplayName, fetchXml, layoutXml, true);
        }
    }
    catch (error) {
        (0,_common__WEBPACK_IMPORTED_MODULE_0__.displayAlert)(MESSAGES.planFilterErrorTitle, MESSAGES.planFilterError + (error === null || error === void 0 ? void 0 : error.message), MESSAGES.ok);
    }
}

})();

(er = typeof er === "undefined" ? {} : er).form_policyplan = __webpack_exports__;
/******/ })()
;
//# sourceMappingURL=maps/form_policyplan.js.map
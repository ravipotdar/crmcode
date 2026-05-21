var er;
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	// The require scope
/******/ 	var __webpack_require__ = {};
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
/*!***************************************!*\
  !*** ./src/code/form_brokeroffice.ts ***!
  \***************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   onLoad: () => (/* binding */ onLoad)
/* harmony export */ });
const ENTITY = {
    er_office: 'er_office',
    account: 'account',
    er_agencyoffice: 'er_agencyoffice',
    contact: "contact"
};
const BROKEROFFICE_FIELD = {
    er_officeid: 'er_officeid',
    er_brokerid: 'er_brokerid'
};
const OFFICE_FIELD = {
    er_officeid: 'er_officeid',
};
const CONFIG = {
    EmptyGuid: '00000000-0000-0000-0000-000000000000'
};
async function onLoad(executionContext) {
    const brokerOffice = new BrokerOfficeHandler(executionContext);
    brokerOffice.filterOfficeLookup();
}
class BrokerOfficeHandler {
    constructor(executionContext) {
        this.preSearchHandler = () => {
            const officeControl = this.formContext.getControl(BROKEROFFICE_FIELD.er_officeid);
            officeControl.addCustomFilter(this.searchFilterCondition, ENTITY.er_office);
        };
        this.formContext = executionContext.getFormContext();
        this.initialize();
    }
    initialize() {
        const brokerControl = this.formContext.getAttribute(BROKEROFFICE_FIELD.er_brokerid);
        if (brokerControl) {
            brokerControl.addOnChange(() => this.filterOfficeLookup(true));
        }
    }
    //#220828: JS to filter Office selection on Broker Office.
    async filterOfficeLookup(isLookupChanged = false) {
        var _a;
        const broker = (_a = this.formContext.getAttribute(BROKEROFFICE_FIELD.er_brokerid)) === null || _a === void 0 ? void 0 : _a.getValue();
        if (broker) {
            if (isLookupChanged)
                this.formContext.getAttribute(BROKEROFFICE_FIELD.er_officeid).setValue(null);
            await this.getOfficesRelatedToAgency();
            this.setOfficeLookup();
            return;
        }
    }
    async getOfficesRelatedToAgency() {
        var _a;
        this.officeIds = [];
        const offices = [];
        const contact = (_a = this.formContext.getAttribute(BROKEROFFICE_FIELD.er_brokerid)) === null || _a === void 0 ? void 0 : _a.getValue();
        if (contact) {
            let accountId = null;
            const contactId = contact[0].id.replace(/[{}}]/g, '');
            await Xrm.WebApi.retrieveRecord(ENTITY.contact, contactId, "?$select=_parentcustomerid_value").then(function success(result) {
                if (result._parentcustomerid_value) {
                    accountId = result._parentcustomerid_value.replace(/[{}}]/g, '');
                }
            }, function (error) {
                console.log(error.message);
            });
            if (accountId) {
                //Get primary office if it is active 
                await Xrm.WebApi.retrieveRecord(ENTITY.account, accountId, "?$select=_er_officeid_value&$expand=er_OfficeId($select=er_officeid)&$filter=(er_OfficeId/statecode eq 0)").then(function success(result) {
                    if (result._er_officeid_value) {
                        offices.push(result._er_officeid_value.replace(/[{}}]/g, ''));
                    }
                }, function (error) {
                    console.log(error.message);
                });
                //Get Related Agency offices for selected Agency
                await Xrm.WebApi.retrieveMultipleRecords(ENTITY.er_agencyoffice, `?$select=_er_officeid_value&$filter=(_er_agencyid_value eq ${accountId}  and statecode eq 0)`).then(function success(result) {
                    for (let i = 0; i < result.entities.length; i++) {
                        if (result.entities[i]._er_officeid_value) {
                            offices.push(`${result.entities[i]._er_officeid_value.replace(/[{}}]/g, '')}`);
                        }
                    }
                }, function (error) {
                    console.log(error.message);
                });
            }
        }
        this.officeIds.push(...offices);
        if (this.officeIds.length == 0) {
            this.officeIds.push(CONFIG.EmptyGuid);
        }
    }
    setOfficeLookup() {
        const officeControl = this.formContext.getControl(BROKEROFFICE_FIELD.er_officeid);
        officeControl.removePreSearch(this.preSearchHandler);
        let inClause = '';
        this.officeIds.forEach(function (currentValue) {
            inClause += `<value>${currentValue}</value>`;
        });
        this.searchFilterCondition = `<filter> <condition attribute='${OFFICE_FIELD.er_officeid}' operator="in" >${inClause}</condition></filter>`;
        officeControl.addPreSearch(this.preSearchHandler);
    }
}

(er = typeof er === "undefined" ? {} : er).form_brokeroffice = __webpack_exports__;
/******/ })()
;
//# sourceMappingURL=maps/form_brokeroffice.js.map
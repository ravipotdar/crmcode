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
/*!****************************************************!*\
  !*** ./src/code/form_opportunitycurrentcarrier.ts ***!
  \****************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   onLoad: () => (/* binding */ onLoad)
/* harmony export */ });
const FIELDS = {
    er_opportunityid: 'er_opportunityid',
    er_currentcarrierid: 'er_currentcarrierid'
};
const ENTITY = {
    account: 'account',
    opportunity: 'opportunity'
};
function onLoad(executionContext) {
    const formContext = executionContext.getFormContext();
    formContext.getAttribute(FIELDS.er_opportunityid).addOnChange(onOpportunityChange);
    filterCurrentCarrier(executionContext);
}
function onOpportunityChange(executionContext) {
    filterCurrentCarrier(executionContext);
}
async function filterCurrentCarrier(executionContext) {
    var _a;
    const formContext = executionContext.getFormContext();
    const opportunity = (_a = formContext.getAttribute(FIELDS.er_opportunityid)) === null || _a === void 0 ? void 0 : _a.getValue();
    if (opportunity) {
        const id = opportunity[0].id.replace(/[{}}]/g, '');
        const result = await Xrm.WebApi.retrieveRecord(ENTITY.opportunity, id, `?$select=er_branchcode,_er_stateid_value&$expand=er_stateid($select=er_statecode)&$filter=(opportunityid eq ${id})`);
        if (result) {
            let filter = `<filter>
                                <condition attribute="statecode" operator="eq" value="0" />
                                <condition attribute="er_accounttypechoice" operator="eq" value="7" />`;
            if (result.er_branchcode) {
                filter += `<condition attribute="er_divisioncode" operator="contain-values">
                                        <value>${result.er_branchcode}</value>
                                </condition>`;
            }
            else {
                filter += `<condition attribute="er_divisioncode" operator="eq" value="000"/>`;
            }
            if (result.er_stateid && result.er_stateid['er_statecode']) {
                filter += `<condition attribute="er_contractsbystate" operator="contain-values">
                                    <value>${result.er_stateid['er_statecode']}</value>
                                </condition>`;
            }
            else {
                filter += `<condition attribute="er_contractsbystate" operator="eq" value="0000"/>`;
            }
            filter += `</filter>`;
            const curCarrierCtrl = formContext.getControl(FIELDS.er_currentcarrierid);
            if (curCarrierCtrl._customPreSearchHandler) {
                curCarrierCtrl.removePreSearch(curCarrierCtrl._customPreSearchHandler);
            }
            const newHandler = function () {
                curCarrierCtrl.addCustomFilter(filter, ENTITY.account);
            };
            curCarrierCtrl._customPreSearchHandler = newHandler;
            curCarrierCtrl.addPreSearch(newHandler);
        }
    }
}

(er = typeof er === "undefined" ? {} : er).form_opportunitycurrentcarrier = __webpack_exports__;
/******/ })()
;
//# sourceMappingURL=maps/form_opportunitycurrentcarrier.js.map
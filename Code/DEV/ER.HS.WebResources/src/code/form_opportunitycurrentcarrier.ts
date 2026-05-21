import { debug } from 'console';
import EventContext = Xrm.Events.EventContext;
import FormContext = Xrm.FormContext;
import * as Common from './common';
import { exec } from 'child_process';

const FIELDS = {
    er_opportunityid: 'er_opportunityid',
    er_currentcarrierid: 'er_currentcarrierid'
}

const ENTITY = {
    account: 'account',
    opportunity: 'opportunity'
}

export function onLoad(executionContext) {

    const formContext = executionContext.getFormContext();
    formContext.getAttribute(FIELDS.er_opportunityid).addOnChange(onOpportunityChange)

    filterCurrentCarrier(executionContext);
}

function onOpportunityChange(executionContext) {
    filterCurrentCarrier(executionContext);
}


async function filterCurrentCarrier(executionContext) {
    const formContext = executionContext.getFormContext();

    const opportunity = formContext.getAttribute(FIELDS.er_opportunityid)?.getValue();
    if (opportunity) {
        const id = opportunity[0].id.replace(/[{}}]/g, '');
        const result = await Xrm.WebApi.retrieveRecord(ENTITY.opportunity, id, `?$select=er_branchcode,_er_stateid_value&$expand=er_stateid($select=er_statecode)&$filter=(opportunityid eq ${id})`);

        if (result) {
            let filter = `<filter>
                                <condition attribute="statecode" operator="eq" value="0" />
                                <condition attribute="er_accounttypechoice" operator="eq" value="7" />`

            if (result.er_branchcode) {
                filter += `<condition attribute="er_divisioncode" operator="contain-values">
                                        <value>${result.er_branchcode}</value>
                                </condition>`
            }
            else {
                filter += `<condition attribute="er_divisioncode" operator="eq" value="000"/>`
            }

            if (result.er_stateid && result.er_stateid['er_statecode']) {
                filter += `<condition attribute="er_contractsbystate" operator="contain-values">
                                    <value>${result.er_stateid['er_statecode']}</value>
                                </condition>`
            }
            else {
                filter += `<condition attribute="er_contractsbystate" operator="eq" value="0000"/>`
            }
            filter += `</filter>`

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
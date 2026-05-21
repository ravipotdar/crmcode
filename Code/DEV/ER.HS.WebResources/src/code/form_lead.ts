import EventContext = Xrm.Events.EventContext;
import { setLookupField, validateAndFormatPhone, getRelatedParentAndLocations, CONFIG as commmonConfig, COMMON_LABELS } from "./common";
import xrm = Xrm.Controls.StandardControl;
import { ENTITY, LABEL } from "./ribbon_callactivity";

let FIELDS = {
    er_leadtypecode: 'er_leadtypecode',
    er_branch: 'er_branch',
    er_office: 'er_office',
    parentaccountid: 'parentaccountid',
    er_agency: 'er_agency',
    telephone1: 'telephone1',
    mobilephone: 'mobilephone',
    sic: 'sic',
    address1_state: 'address1_stateorprovince',
    er_state: 'er_state',
    er_agentid: 'er_agentid'
}

const Entity = {
    hsl_state: 'hsl_state',
    systemuser: 'systemuser',
    account: 'account',
    contact: 'contact'
}

const SYSTEMUSER_FIELDS = {
    agentcontactid: "_er_agentcontactid_value",
    agencyid: "_er_agencyid_value",
};

enum leadTypes {
    Agency = 1,
    Co_Broker_Aquisition = 11,
    Co_Broker_Partnership = 12,
    Employer_Group = 4
}

enum divisions {
    Emerson_Rogers = 51,
    MBA = 52
}
const CONFIG = {
    MESSAGE: {
        PhoneValidationMessage: "Invalid phone number. Please use the format (xxx) xxx-xxxx or (xxx) xxx-xxxx ext. xxxxx."
    }
}

export function onLoad(executionContext: EventContext) {

    const formContext = executionContext.getFormContext();

    formContext.getAttribute(FIELDS.er_leadtypecode)?.addOnChange(onLeadTypeChange);
    formContext.getAttribute(FIELDS.er_branch)?.addOnChange(onDivisionChange);
    formContext.getAttribute(FIELDS.er_office)?.addOnChange(onOfficeChange);
    formContext.getAttribute(FIELDS.er_agency)?.addOnChange(onAgencyChange);
    formContext.getAttribute(FIELDS.mobilephone)?.addOnChange(validateMobilePhone);
    formContext.getAttribute(FIELDS.telephone1)?.addOnChange(validateTelephone1);
    formContext.getAttribute(FIELDS.sic)?.addOnChange(validateSIC);
    formContext.getAttribute(FIELDS.address1_state)?.addOnChange(setAddStateLookup);
    filterExistingAccountLookup(formContext);
    filterAgentLookup(formContext);
    const agencyAgentLookupHandler = new AgencyAgentLookupHandler();
    formContext.getAttribute(FIELDS.er_branch)?.addOnChange(agencyAgentLookupHandler.setAgencyAgentLookup.bind(agencyAgentLookupHandler));
}



export function validateSIC(executionContext: Xrm.Events.EventContext): void {
    const formContext = executionContext.getFormContext();
    const sicAttr = formContext.getAttribute(FIELDS.sic);//<string>("sic");
    const sicControl = formContext.getControl<any>(FIELDS.sic);


    const sicnumber = sicAttr?.getValue();

    if (sicnumber === null) {
        sicControl.clearNotification();
        return;
    }

    const sic_regex = /^\d{4}$/;

    if (sic_regex.test(sicnumber) &&
        ((+sicnumber >= 100 && +sicnumber <= 9999) || sicnumber === "0000")
    ) {
        sicControl.clearNotification();
    } else {
        sicControl.setNotification("Invalid SIC number");
    }
}

export function validateTelephone1(executionContext: Xrm.Events.EventContext): void {
    validateAndFormatPhone(executionContext, FIELDS.telephone1, CONFIG.MESSAGE.PhoneValidationMessage);
}

export function validateMobilePhone(executionContext: Xrm.Events.EventContext): void {
    validateAndFormatPhone(executionContext, FIELDS.mobilephone, CONFIG.MESSAGE.PhoneValidationMessage)
}


function onLeadTypeChange(executionContext: EventContext) {
    const formContext = executionContext.getFormContext();
    filterExistingAccountLookup(formContext);
}

function onDivisionChange(executionContext: EventContext) {
    const formContext = executionContext.getFormContext();
    filterExistingAccountLookup(formContext);
}

function onOfficeChange(executionContext: EventContext) {
    const formContext = executionContext.getFormContext();
    filterExistingAccountLookup(formContext);
}

function onAgencyChange(executionContext: EventContext) {
    try {
        Xrm.Utility.showProgressIndicator(COMMON_LABELS.loadingMessage);
        const formContext = executionContext.getFormContext();
        filterExistingAccountLookup(formContext);
        filterAgentLookup(formContext)
    }
    catch (error) {
        console.log(error);
    }
    finally {
        Xrm.Utility.closeProgressIndicator();
    }
}


async function filterAgentLookup(formContext: Xrm.FormContext) {
    const agency = formContext.getAttribute(FIELDS.er_agency).getValue();
    const AgentIdLookupControl: Xrm.Controls.LookupControl = formContext.getControl(FIELDS.er_agentid);
    let filterFetchXml;
    let topParent;

    if (agency) {
        const id = agency[0].id.replace(/[{}]/g, '');
        topParent = await getRelatedParentAndLocations(id);
    }

    filterFetchXml = commmonConfig.AgencyHierarchyContacts.replace(/{topParent}/g, topParent ?? COMMON_LABELS.dummyGuid);
    filterFetchXml = filterFetchXml.replace(/{unknownAgentId}/g, COMMON_LABELS.UnknownAgentId);

    AgentIdLookupControl?.addCustomView(COMMON_LABELS.agentViewId, ENTITY.contact, COMMON_LABELS.agentViewName, filterFetchXml, commmonConfig.AgentLayoutXml, true);

}

function filterExistingAccountLookup(formContext) {

    const leadType = formContext.getAttribute(FIELDS.er_leadtypecode)?.getValue();
    const office = formContext.getAttribute(FIELDS.er_office)?.getValue();
    const division = formContext.getAttribute(FIELDS.er_branch)?.getValue();
    const agency = formContext.getAttribute(FIELDS.er_agency)?.getValue();

    let filterXml = "";

    let leadTypeCode = (leadType == leadTypes.Agency ||
        leadType == leadTypes.Co_Broker_Aquisition ||
        leadType == leadTypes.Co_Broker_Partnership) ? 1 : leadType;

    filterXml = `<filter>
                    <condition attribute="er_accounttypechoice" operator="eq" value="${leadTypeCode}" />`;

    if (leadType == leadTypes.Employer_Group && division == divisions.Emerson_Rogers) {

        if (office) {
            const officeId = office[0].id.replace(/[{}}]/g, '');
            filterXml += `<condition attribute="er_officeid" operator="eq" value="${officeId}" />`;
        }
        if (agency) {
            const agencyId = agency[0].id.replace(/[{}}]/g, '');
            filterXml += `<condition attribute="er_currentbroker" operator="eq" value="${agencyId}" />`;
        }
    }

    filterXml += `</filter>`;

    const existingAccountControl = formContext.getControl(FIELDS.parentaccountid);

    if (existingAccountControl._customPreSearchHandler) {
        existingAccountControl.removePreSearch(existingAccountControl._customPreSearchHandler);
    }

    const newHandler = function () {
        existingAccountControl.addCustomFilter(filterXml, "account");
    };

    existingAccountControl._customPreSearchHandler = newHandler;

    existingAccountControl.addPreSearch(newHandler);
}

export async function setAddStateLookup(executionContext: Xrm.Events.EventContext): Promise<void> {

    try {
        const formContext = executionContext.getFormContext();
        const stateProvince = formContext.getAttribute(FIELDS.address1_state).getValue();
        const stateAttribute = formContext.getAttribute(FIELDS.er_state);

        if (stateProvince) {
            const entityName = Entity.hsl_state;
            const selectQuery = "?$select=hsl_stateid,hsl_name,er_statecode&$filter=hsl_abbreviation eq '" + stateProvince + "'";

            await Xrm.WebApi.retrieveMultipleRecords(entityName, selectQuery).then(
                (result) => {

                    if (result.entities.length > 0) {
                        const targetRecord = result.entities[0];
                        const lookupValue = [{
                            id: targetRecord.hsl_stateid,
                            name: targetRecord.hsl_name,
                            entityType: entityName
                        }];

                        if (stateAttribute)
                            stateAttribute.setValue(lookupValue);

                    } else {
                        if (stateAttribute)
                            stateAttribute.setValue(null);
                    }
                },
                (error) => {
                    console.log(error?.message);
                }
            );
        }
        else if (stateAttribute)
            stateAttribute.setValue(null);
    } catch (error) {
        console.log(error);
    }
}


class AgencyAgentLookupHandler {
    // # 265057 
    // This is a class so we can preserve the previousValue across multiple calls to setAgencyAgentLookup when the branch field changes.
    // We need to know if the previous value was MBA so we can clear the agency and agent fields if the user changes away from MBA.   
    // We DONT want to clear if the fields if the division was initially blank and the user selects Emerson Rogers.
    private previousValue: number | undefined | null = undefined

    async setAgencyAgentLookup(executionContext: Xrm.Events.EventContext): Promise<void> {
        const formContext = executionContext.getFormContext();
        try {
            const division = formContext.getAttribute(FIELDS.er_branch)?.getValue();
            const currentUserId = Xrm.Utility.getGlobalContext().userSettings.userId;
            if (formContext.ui.getFormType() == 1) {
                if (division == divisions.MBA) {
                    const selectQuery = `?$select=${SYSTEMUSER_FIELDS.agencyid},${SYSTEMUSER_FIELDS.agentcontactid}`;
                    await Xrm.WebApi.retrieveRecord(Entity.systemuser, currentUserId, selectQuery).then(
                        (result) => {
                            const agencyid = result[SYSTEMUSER_FIELDS.agencyid];
                            const agencyid_name = result[`${SYSTEMUSER_FIELDS.agencyid}@OData.Community.Display.V1.FormattedValue`];
                            const agentcontactid = result[SYSTEMUSER_FIELDS.agentcontactid];
                            const agentcontactid_name = result[`${SYSTEMUSER_FIELDS.agentcontactid}@OData.Community.Display.V1.FormattedValue`];
                            if (agencyid && formContext.getAttribute(FIELDS.er_agency)) {
                                setLookupField(executionContext, agencyid, agencyid_name, Entity.account, FIELDS.er_agency);
                            }
                            if (agentcontactid && formContext.getAttribute(FIELDS.er_agentid)) {
                                setLookupField(executionContext, agentcontactid, agentcontactid_name, Entity.contact, FIELDS.er_agentid);
                            }
                        },
                        (error) => {
                            console.log(error?.message);
                        }
                    );
                } else if (this.previousValue === divisions.MBA) {
                    formContext.getAttribute(FIELDS.er_agency)?.setValue(null);
                    formContext.getAttribute(FIELDS.er_agentid)?.setValue(null);
                }
                this.previousValue = division;
            }
        } catch (error) {
            console.log(error);
        }
    }
}







import { debug } from 'console';
import EventContext = Xrm.Events.EventContext;
import FormContext = Xrm.FormContext;
import * as Common from './common';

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
}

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
}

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
}

enum DIVISION {
    EmersonRogers = 51,
    Mba = 52
}

enum SAVEMODE {
    AutoSave = 70
}

enum POLICY_STATUS {
    Active = 1
}

const ENTITIES = {
    hsl_policy: 'hsl_policy',
    account: 'account',
    hsl_state: 'hsl_state',
    sharepointdocumentlocation: 'sharepointdocumentlocation',
    environmentvariablevalue: 'environmentvariablevalue',
    contact: 'contact'
}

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
}

const LABELS = {
    OpenBORRequest: 'OpenBORRequest',
    Warning: 'WARNING'
}

export function onLoad(context: EventContext) {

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
    const formContext = executionContext.getFormContext();
    var tabName = "tab_documents";
    var tab = formContext.ui.tabs.get(tabName);
    if (tab) {
        tab.setVisible(false);

        if (formContext.ui.getFormType() !== 1) {
            const group = formContext.getAttribute(FIELD.hsl_groupid)?.getValue();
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

async function IsPolicyDocumentLocationExists(executionContext): Promise<boolean> {
    const formContext = executionContext.getFormContext();
    const group = formContext.getAttribute(FIELD.hsl_groupid)?.getValue();
    var isLocationExists = false;
    if (group) {
        var fetchXML = CONFIG.PolicySharePointLocation.replace('{policyid}', formContext.data.entity.getId()).replace('{groupid}', group[0].id);
        var encodedFetchXml = encodeURIComponent(fetchXML)
        await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.sharepointdocumentlocation, `?fetchXml=${encodedFetchXml}`).then(
            function success(result) {
                if (result.entities.length > 0 && result.entities[0]['gparent_relativeurl']) {
                    isLocationExists = true;
                }
                else {
                    isLocationExists = false;
                }
            },
            function error(e) {
                console.log(e);
            }
        )
    }
    return isLocationExists;
}

async function GetEnvironmentVariableValue(variable_name: string): Promise<any> {
    const fetchXml = CONFIG.EnvironmentVariableFetch.replace('{variable_name}', variable_name)
    var encodedFetch = encodeURIComponent(fetchXml);
    var url = null;
    await Xrm.WebApi.retrieveMultipleRecords(ENTITIES.environmentvariablevalue, `?fetchXml=${encodedFetch}`).then(
        function success(result) {
            if (result.entities.length > 0) {
                url = result.entities[0].value;
            }
        },
        function error(error) {
            Xrm.Utility.closeProgressIndicator();
        }
    );
    return url;
}
async function sendCreatePolicyDocumentHttpRequest(formContext, groupId, variable_name): Promise<void> {
    var flowUrl = await GetEnvironmentVariableValue(variable_name);
    if (flowUrl) {
        var requestBody = {
            policyid: formContext.data.entity.getId().replace('{', '').replace('}', ''),
            accountid: groupId.replace('{', '').replace('}', '')
        }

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


function onAgencyChange(executionContext: Xrm.Events.EventContext) {
    try {
        Xrm.Utility.showProgressIndicator(Common.COMMON_LABELS.loadingMessage)
        filterGroupIndividualLookup(executionContext);
        filterAgentLookup(executionContext)
    }
    catch (error) {
        console.log(error);
    }
    finally {
        Xrm.Utility.closeProgressIndicator();
    }
}


async function filterAgentLookup(executionContext: Xrm.Events.EventContext) {
    const formContext = executionContext.getFormContext();
    const agency = formContext.getAttribute(FIELD.er_agencyid).getValue();
    const AgentIdLookupControl: Xrm.Controls.LookupControl = formContext.getControl(FIELD.er_brokerid);
    let filterFetchXml;
    let topParent;

    if (agency) {
        const id = agency[0].id.replace(/[{}]/g, '');
        topParent = await Common.getRelatedParentAndLocations(id);
    }

    filterFetchXml = Common.CONFIG.AgencyHierarchyContacts.replace(/{topParent}/g, topParent ?? Common.COMMON_LABELS.dummyGuid);
    filterFetchXml = filterFetchXml.replace(/{unknownAgentId}/g, Common.COMMON_LABELS.UnknownAgentId);

    AgentIdLookupControl?.addCustomView(Common.COMMON_LABELS.agentViewId, ENTITIES.contact, Common.COMMON_LABELS.agentViewName, filterFetchXml, Common.CONFIG.AgentLayoutXml, true);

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
      </condition>`

    let officeId, agencyId;

    if (office) {
        officeId = office[0].id.replace(/[{}]/g, "");

        filterXml += `<filter type="or">
        <condition attribute="er_officeid" operator="eq" value="${officeId}" />
        <condition attribute="er_accounttypechoice" operator="ne" value="4" />
      </filter>`

    }
    if (agency) {
        agencyId = agency[0].id.replace(/[{}]/g, "");

        filterXml += ` <filter type="and">
        <condition attribute="er_currentbroker" operator="eq" value="${agencyId}" />
      </filter>`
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

function onStateChange(context: EventContext) {
    var formContext = context.getFormContext();
    filterCarriers(formContext);
}

function onDivisionChange(context: EventContext) {
    var formContext = context.getFormContext();
    filterCarriers(formContext);
}

function onLOBChange(context: EventContext) {
    var formContext = context.getFormContext();
    filterCarriers(formContext);
}

async function filterCarriers(formContext) {
    const insuranceViewId = 'a1943dc5-9d90-4b40-b19f-7f2de9fca549';
    const insuranceViewDisplayName = 'Insurance Carriers';
    const commissionViewId = 'c19eaca7-f2fc-489a-ac6b-1df8f528ba8c';
    const commissionViewDisplayName = 'Commission Carriers';


    const division = formContext.getAttribute(FIELD.er_branch)?.getValue();
    const lob = formContext.getAttribute(FIELD.hsl_lineofbusinessid)?.getValue();
    const state = formContext.getAttribute(FIELD.er_stateid)?.getValue();

    let insuranceFilter, commissionFilter;

    if (state && division) {
        const id = state[0].id.replace(/[{}}]/g, '');
        const result = await Xrm.WebApi.retrieveRecord(ENTITIES.hsl_state, id, "?$select=er_statecode");
        const stateCode = result.er_statecode;

        const filter = `<filter>
                            <condition attribute="statecode" operator="eq" value="0" />
                            <condition attribute="er_accounttypechoice" operator="eq" value="7" />
                            <condition attribute="er_contractsbystate" operator="contain-values">
                            <value>${stateCode}</value></condition>`


        if (division == DIVISION.EmersonRogers && lob) {
            const lobid = lob[0].id.replace(/[{}}]/g, '');

            insuranceFilter = filter + `<condition entityname="er_carrierlineofbusiness" attribute="er_lineofbusinessid" operator="eq" value="${lobid}" />
                            <condition entityname="er_carrierlineofbusiness" attribute="er_isvalidforinsurance" operator="eq" value="1" /></filter>
                            <link-entity name="er_carrierlineofbusiness" from="er_carrierid" to="accountid" /> `

            commissionFilter = filter + `<condition entityname="er_carrierlineofbusiness" attribute="er_lineofbusinessid" operator="eq" value="${lobid}" />
                            <condition entityname="er_carrierlineofbusiness" attribute="er_isvalidforcommission" operator="eq" value="1" /></filter>
                            <link-entity name="er_carrierlineofbusiness" from="er_carrierid" to="accountid" />`
        }
        else {
            insuranceFilter = filter + `<condition attribute="er_divisioncode" operator="contain-values">
                <value>${division}</value></condition></filter>`
            commissionFilter = filter + `<condition attribute="er_divisioncode" operator="contain-values">
                <value>${division}</value></condition></filter>`
        }

        const carrierInsuranceFetchXml = CONFIG.CarrierLookupilterXml.replace('{customfilter}', insuranceFilter);
        const carrierCommissionFetchXml = CONFIG.CarrierLookupilterXml.replace('{customfilter}', commissionFilter);

        const insuranceCarrierCtrl = formContext.getControl(FIELD.er_insurancecarrierid);
        const commissionCarrierCtrl = formContext.getControl(FIELD.er_commissioncarrierid);

        insuranceCarrierCtrl.addCustomView(insuranceViewId, ENTITIES.account, insuranceViewDisplayName, carrierInsuranceFetchXml, CONFIG.CarrierLayoutXml, true);
        commissionCarrierCtrl.addCustomView(commissionViewId, ENTITIES.account, commissionViewDisplayName, carrierCommissionFetchXml, CONFIG.CarrierLayoutXml, true);

    }

}

export function onSave(context: Xrm.Events.SaveEventContext) {

    var formContext = context.getFormContext();
    formContext.data.entity.removeOnPostSave(postSaveHandler);

    const agency = formContext.getAttribute(FIELD.er_agencyid);
    const accountExecutive = formContext.getAttribute(FIELD.er_accountexecutiveid);
    const isAddToNCS = formContext.getAttribute(FIELD.er_addpolicyinncs);
    const isAddToNCSVal = formContext.getAttribute(FIELD.er_addpolicyinncs)?.getValue();
    const addedBy = formContext.getAttribute(FIELD.er_policyaddedbyid);
    const addedOn = formContext.getAttribute(FIELD.er_policyaddedon);
    const statusReason = formContext.getAttribute(FIELD.statuscode).getValue();

    if (isAddToNCSVal && isAddToNCS.getIsDirty()) {

        if (statusReason != POLICY_STATUS.Active) {

            isAddToNCS.setValue(false);
            formContext.ui.clearFormNotification(MESSAGES.ncsFormNotification);
            Common.displayAlert(MESSAGES.sendToNCSTitle, MESSAGES.invalidStatusMessage, MESSAGES.ok);

        }
        else {
            const userId = Xrm.Utility.getGlobalContext().userSettings.userId;
            const userName = Xrm.Utility.getGlobalContext().userSettings.userName;

            const addedByUser = [{
                id: userId,
                name: userName,
                entityType: 'systemuser'
            }]
            const addedOnDate = new Date();

            addedBy?.setValue(addedByUser);
            addedOn?.setValue(addedOnDate);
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
        } catch (error) {
            console.error(error);
        }
    }).catch(function (error) {
        console.error(error);
    });

}

async function retrieveCommissions(formContext): Promise<any> {
    var commissions;
    var commissionXml = CONFIG.BrokerAECommissionFetch.replace('{policyid}', formContext.data.entity.getId());
    var encodedComXml = encodeURIComponent(commissionXml)
    await Xrm.WebApi.retrieveMultipleRecords("er_commissions", `?fetchXml=${encodedComXml}`).then(
        function success(result) {
            if (result && result.entities.length > 0) {
                commissions = result.entities;
            }
        },
        function error(er) {
            console.log(er);
        }
    );
    return commissions;
}

function checkForCommission(formContext) {

    var fetchXml = CONFIG.BrokerAECommissionFetch.replace('{policyid}', formContext.data.entity.getId());
    var encodedFetchXml = encodeURIComponent(fetchXml)

    Xrm.WebApi.retrieveMultipleRecords("er_commissions", `?fetchXml=${encodedFetchXml}`).then(
        function success(result) {

            formContext.ui.clearFormNotification("NoAgentBroker");
            formContext.ui.clearFormNotification("NoAgentExecutive");
            if (result && result.entities.length > 0) {

                var brokers = result.entities.filter(function (record) {
                    return record.er_agentrole == 1 && record._er_agentid_value == null
                });
                if (brokers && brokers.length > 0) {
                    formContext.ui.setFormNotification("The COMET Agent is missing from the Broker's commission on this policy", "WARNING", "NoAgentBroker")
                }
                var executives = result.entities.filter(function (record) {
                    return record.er_agentrole == 2 && record._er_agentid_value == null
                });
                if (executives && executives.length > 0) {
                    formContext.ui.setFormNotification("The COMET Agent is missing from the Account Executive's commission on this policy", "WARNING", "NoAgentExecutive")
                }
            }
        },
        function error(er) {
            console.log(er);
        }
    );
}

async function notifyOpenBORRequest(formContext) {
    if (formContext.ui.getFormType() == 2) {
        const policyId = formContext.data.entity.getId().replace(/[{}]/g, "") || null;
        await Xrm.WebApi.retrieveRecord(ENTITIES.hsl_policy, policyId, `?$select=${FIELD.er_BrokerOfRecordRequestid}`).then(
            (result) => {
                const er_BrokerOfRecordRequestid = result[`${FIELD.er_BrokerOfRecordRequestid}`];
                formContext.ui.clearFormNotification(LABELS.OpenBORRequest);
                if (er_BrokerOfRecordRequestid) {
                    formContext.ui.setFormNotification(MESSAGES.openBORRequestMessage, LABELS.Warning, LABELS.OpenBORRequest);
                }
            },
            (error) => {
                console.log(error.message);
            }
        );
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
    const policyUpdateFields = [FIELD.er_departmentid_update
        , FIELD.er_commissioncarrierid_update
        , FIELD.er_insurancecarrierid_update
        , FIELD.er_eligibleemployees_update
        , FIELD.er_numenrolled_update
        , FIELD.er_policynumberupdate
        , FIELD.er_carrier_customer_id_update
        , FIELD.er_effectivedate_update
        , FIELD.er_renewaldate_update
        , FIELD.er_paymentfrequencyid_update
        , FIELD.er_associationid_update];
    for (var i = 0; i < policyUpdateFields.length; i++) {
        var attr = formContext.getAttribute(policyUpdateFields[i]);
        var isDirty = attr?.getIsDirty();
        if (isDirty) {
            return true;
        }
    }
    return false;
}


import { debug } from "console";
import { displayAlert,isRoleAssigned } from "./common";
import { FILE } from "dns";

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

}

enum AccountType {
    Agency = 1,
    AgencyLocation = 2
}

enum Division {
    EmersonRogers = 51,
    MBA = 52
}
const ROLES = {
    ERPermissionAddAgentToComet: '8699d024-df9a-f011-b4cc-0022482d373f' //ER - Permission - Add Agent to Comet
}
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
}

export async function sendAgentToNCS(formContext) {
    let isValid = true;
    isValid = await validateAgent(formContext);
    if (isValid) {
        sendHttpRequest(formContext, "er_SendAgentToNCSTrigger");
    }

}

async function validateAgent(formContext): Promise<boolean> {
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
        valMessage += 'Department Grouping cannot have value when division is MBA.\n'
    else if (departmentGrouping == null && division != Division.MBA)
        valMessage += 'Department Grouping cannot be empty.\n';

    let parentAgency = null;
    if (agency) {
        const fetchXml = CONFIG.agencyFetchXml.replace('{accountid}', agency[0].id);
        const encodedFetchXml = encodeURIComponent(fetchXml);
        await Xrm.WebApi.retrieveMultipleRecords('account', `?fetchXml=${encodedFetchXml}`).then(
            function success(result) {
                if (result.entities.length > 0) {
                    const entity = result.entities[0];

                    if (entity._parentaccountid_value) {
                        if (entity['parent.er_tintypecode'] == null)
                            valMessage += 'TIN Type cannot be empty on parent agency.\n'
                        if (entity['parent.er_address_w9_state'] == null)
                            valMessage += 'W9 Address State cannot be empty on parent agency.\n'
                        if (entity['parent.er_address_w9_zip'] == null)
                            valMessage += 'W9 Address Zip cannot be empty on parent agency.\n'
                        if (entity['parent_contact.emailaddress1'] == null)
                            valMessage += 'Email address for primary contact cannot be empty on parent agency.\n'
                        //if(entity['parent.er_affiliateidcode']==null)
                        //  valMessage+='Affiliate ID cannot be empty on parent agency.\n'
                        if (entity['parent.er_agencynpn'] == null)
                            valMessage += 'Agency NPN cannot be empty on parent agency.\n'
                    }
                    else {
                        if (entity.er_tintypecode == null)
                            valMessage += 'TIN Type cannot be empty on agency.\n'
                        if (entity.er_address_w9_state == null)
                            valMessage += 'W9 Address State cannot be empty on agency.\n'
                        if (entity.er_address_w9_zip == null)
                            valMessage += 'W9 Address Zip cannot be empty on agency.\n'
                        if (entity['ac_contact.emailaddress1'] == null)
                            valMessage += 'Email address for primary contact cannot be empty on agency.\n'
                        // if(entity.er_affiliateidcode==null)
                        //   valMessage+='Affiliate ID cannot be empty on agency.\n'
                        if (entity.er_agencynpn == null)
                            valMessage += 'Agency NPN cannot be empty on agency.\n'
                    }
                    if (entity['ac_support1.er_cometid'] == null && entity['parent_support1.er_cometid'] == null)
                        valMessage += 'Comet Support 1 (AE) (having comet id) cannot be empty on agency or parent agency.\n'                    //console.log(result);
                    if (entity['ac_support2.er_cometid'] == null && entity['parent_support2.er_cometid'] == null)
                        valMessage += 'Comet Support 2 (BC) (having comet id) cannot be empty on agency or parent agency.\n'

                }

            },
            function error(error) {
                Xrm.Utility.closeProgressIndicator();
                console.log(error.message);
            }
        )
    }
    else
        valMessage += 'Agency cannot be empty.\n'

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
    const fetchXml = CONFIG.EnvironmentVariableFetch.replace('{variable_name}', variable_name)
    var encodedFetch = encodeURIComponent(fetchXml);

    await Xrm.WebApi.retrieveMultipleRecords("environmentvariablevalue", `?fetchXml=${encodedFetch}`).then(
        function success(result) {
            if (result.entities.length > 0) {
                flowUrl = result.entities[0].value;
            }
        },
        function error(error) {
            Xrm.Utility.closeProgressIndicator();
        }
    );

    if (flowUrl) {
        var requestBody = {
            er_agentid: formContext.data.entity.getId().replace('{', '').replace('}', ''),
            triggeredby: Xrm.Utility.getGlobalContext().userSettings.userId.replace('{', '').replace('}', '')

        }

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

export async function disableSendToAgentButton(formContext) {
    const cometId = formContext.getAttribute(FIELDS.agent.er_cometid).getValue();
    const hasRole = await isRoleAssigned(ROLES.ERPermissionAddAgentToComet); //ER - Permission - Add Agent to Comet
    return cometId == null && hasRole === true;
}

export async function filterAddExistingCometAgents(
    selectedEntityTypeName: string,
    selectedControl: Xrm.Controls.GridControl,
    firstPrimaryItemId: string
): Promise<void> {

    //@ts-ignore
    const formContext = selectedControl.formContext;
    const relationshipName = selectedControl.getRelationship().name;

    if (relationshipName !== CONFIG.account_comet_relationship) {

        return;
    }

    try {

        const accountType = formContext.getAttribute(FIELDS.agency.er_accounttypechoice)?.getValue();
        let mcode = formContext.getAttribute(FIELDS.agency.er_mcode)?.getValue();

        if (mcode == null) {

            mcode = await getMcodeFromParentAccount(formContext.data.entity.getId().replace(/[{}}]/g, ''))

            if (mcode == null) {
                var alertStrings = {
                    confirmButtonLabel: "OK",
                    text: 'No MCode found. Please set it before adding Comet Agents.',
                    title: "Missing MCode Value"
                };
                Xrm.Navigation.openAlertDialog(alertStrings)
                return;
            }
        }

        const filterxml = CONFIG.cometAgentFilterXml.replace('{mcode}', mcode);

        const lookupOptions: Xrm.LookupOptions = {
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
        if (!results || results.length === 0) return;

        await associateSelectedCometAgents(
            relationshipName,
            CONFIG.primary_Entity, // primary entity set name
            CONFIG.related_entity, // related entity set name 
            firstPrimaryItemId.replace("{", "").replace("}", ""),
            selectedControl,
            results
        );

    } catch (error: any) {
        console.error("Error in filterAddExistingCometAgents:", error);
    }
}

async function getMcodeFromParentAccount(accountId) {
    let obj = {};
    let currentId = accountId;
    let mcode = null;

    while (mcode == null && currentId != null) {
        const account = await Xrm.WebApi.retrieveRecord(
            CONFIG.primary_Entity,
            currentId,
            "?$select=name,_parentaccountid_value,er_mcode"
        );

        mcode = account.er_mcode;
        currentId = account["_parentaccountid_value"];

    }

    return mcode;
}

async function associateSelectedCometAgents(
    relationshipName: string,
    primaryEntitySetName: string,
    relatedEntitySetName: string,
    parentRecordId: string,
    gridControl: Xrm.Controls.GridControl,
    results: Xrm.LookupValue[]
): Promise<void> {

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
        await Xrm.WebApi.execute(associateRequest).then(
            function success(response) {
                if (response.ok) {
                    gridControl.refresh();
                    console.log(`Associated Comet Agent: ${record.name}`);
                }
            }
        ).catch(function (error) {
            if (error.message?.includes("matching key values already exists")) {
                console.log("Skipping duplicate association:", record.name);
            } else {
                throw error;
            }
        });
    }

    formContext.ui.clearFormNotification("assoc");
    formContext.ui.setFormNotification("Comet Agents associated successfully!", "SUCCESS", "assocDone");
    gridControl.refresh();

    setTimeout(() => formContext.ui.clearFormNotification("assocDone"), 3000);
}
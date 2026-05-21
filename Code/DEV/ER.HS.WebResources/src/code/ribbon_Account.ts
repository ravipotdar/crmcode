import { debug } from "console";
import { displayAlert } from "./common";
import { FILE } from "dns";

import { PhoneCallActivity, PHONETYPE, Operation } from './ribbon_callactivity';

let FIELDS = {
    agent: {
        er_accountid: 'er_accountid'
    },
    agency: {
        er_accounttypechoice: 'er_accounttypechoice'
    },
    name: 'name',
    description: 'description',
    primarycontactid_value: '_primarycontactid_value',
    primarycontactid: 'primarycontactid',
    telephone1: 'telephone1',
    mobilephone: 'mobilephone'
}

const ODATANAMEBINDINGS = {
    primarycontactname: '_parentcontactid_value@OData.Community.Display.V1.FormattedValue'
}

enum AccountType {
    Agency = 1,
    AgencyLocation = 2
}


let CONFIG = {
    account_comet_relationship: 'er_Account_er_Agent_er_Agent',
    primary_Entity: 'er_agent',
    related_entity: 'account',
    agencyFilterXml: ` <filter type="or">
      <condition attribute="accountid" operator="eq" value="{agency}" />
      <condition attribute="parentaccountid" operator="eq" value="{agency}" />
    </filter>`,
    commandId: "account|NoRelationship|home|er.account.ClickToCall.Command",
    MainPhone: 'account_mainphone',
    BusinessPhone: 'account_telephone1',
    MobilePhone: 'account_mobilephone',
    PrefixBusiness: 'Business',
    PrefixMobile: 'Mobile',
    PrefixMMain: 'Main',
}

const ENTITIES = {
    Account: 'account',
    Contact: 'contact',
    Systemuser: 'systemuser',
    Appointment: 'appointment',
    Phonecall: 'phonecall'
}

const FORMID = {
    appointmentFormId: "f5af0c79-97db-4c3f-8d7e-62b53d9062d4",
    phonecallFormId: "a91390a5-99bb-4d10-9eee-3a5c87f841f1",
}


const LABEL = {
    noContact: 'No Contact',
    pcButton: 'PC Button',
    appointmentWith: 'Appointment with',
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
        const agency = formContext.getAttribute(FIELDS.agent.er_accountid)?.getValue();
        let accountType: AccountType

        if (agency) {
            const agencyId = agency[0].id.replace(/[{}}]/g, '')
            await Xrm.WebApi.retrieveRecord(CONFIG.related_entity, agencyId, `?$select=${FIELDS.agency.er_accounttypechoice}`).then(
                function success(result) {
                    accountType = result.er_accounttypechoice;
                },
                function (error) {
                    console.error("Error retrieving record:", error.message);
                }
            );

            let filterxml;
            if (accountType == AccountType.Agency) {
                //@ts-ignore
                filterxml = CONFIG.agencyFilterXml.replaceAll('{agency}', agencyId);
            } else if (accountType == AccountType.AgencyLocation) {

                await getTopmostParentAccount(agencyId).then(
                    function success(result) {
                        if (result) {
                            const accountid = result.last_account.accountid

                            let filter = ` <filter type="or">
                                    <condition attribute="accountid" operator="eq" value="${result.last_account.accountid}" />`
                            for (const accId of result.parent_accounts) {
                                filter += `<condition attribute="parentaccountid" operator="eq" value="${accId}" />`
                            }
                            filter += `</filter>`;
                            filterxml = filter;
                        }
                    },
                    function error(err) {
                        console.log(err.message)
                    }
                );

            }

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
        }

    } catch (error: any) {
        console.error("Error in filterAddExistingCometAgents:", error);
    }
}

async function getTopmostParentAccount(accountId) {
    let obj = {};
    let currentId = accountId;
    let lastAccount = null;
    let parentAccounts = [];

    while (currentId) {
        const account = await Xrm.WebApi.retrieveRecord(
            CONFIG.related_entity,
            currentId,
            "?$select=name,_parentaccountid_value"
        );

        lastAccount = account;
        currentId = account["_parentaccountid_value"];
        if (account["_parentaccountid_value"])
            parentAccounts.push(account["_parentaccountid_value"])
    }

    return {
        last_account: lastAccount,
        parent_accounts: parentAccounts
    };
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

export async function noContact(formContext: Xrm.FormContext, selectedIds: string[]) {
    const selectedId = selectedIds?.length > 0 ? selectedIds[0] : null;
    const phone = new PhoneCallActivity(formContext, Operation.NoContact, ENTITIES.Account, selectedId);
    await phone.performOperation();
}
export async function contactNoAppt(formContext: Xrm.FormContext, selectedIds: string[]) {
    const selectedId = selectedIds?.length > 0 ? selectedIds[0] : null;
    const phone = new PhoneCallActivity(formContext, Operation.ContactNoAppt, ENTITIES.Account, selectedId);
    await phone.performOperation();
}
export async function callAndAppointment(formContext: Xrm.FormContext, selectedIds: string[]) {
    const selectedId = selectedIds?.length > 0 ? selectedIds[0] : null;
    const phone = new PhoneCallActivity(formContext, Operation.CallAndAppointment, ENTITIES.Account, selectedId);
    await phone.performOperation();
}
export async function clickToCall(formContext: Xrm.FormContext, CommandProperties, selectedIds: string[]) {

    const controlId = CommandProperties.SourceControlId;
    const selectedId = selectedIds?.length > 0 ? selectedIds[0] : null;

    const phoneMap = new Map<string, string>([
        [CONFIG.MainPhone, PHONETYPE.account_mainphone],
        [CONFIG.BusinessPhone, PHONETYPE.account_telephone1],
        [CONFIG.MobilePhone, PHONETYPE.account_mobilephone]
    ]);

    const match = [...phoneMap.keys()].find(key => controlId.endsWith(key));
    const phoneType = match ? phoneMap.get(match) : null;

    if (phoneType) {
        const phone = new PhoneCallActivity(formContext, Operation.ClickToCall, ENTITIES.Account, selectedId, phoneType);
        await phone.performOperation();
    }
}


export async function populateDynamicMenu(formContext, commandProperties) {

    let contactTelephone1 = '';
    let contactMobilePhone = '';
    let telephone1 = formContext.getAttribute(FIELDS.telephone1)?.getValue();
    const quickViewCtrl = formContext.ui.quickForms.get("contactquickform");

    if (quickViewCtrl && quickViewCtrl.isLoaded()) {

        const telephone1Attr = quickViewCtrl.getAttribute(FIELDS.telephone1);
        const mainPhoneAttr = quickViewCtrl.getAttribute(FIELDS.mobilephone);

        if (telephone1Attr) {
            contactTelephone1 = telephone1Attr.getValue() ? CONFIG.PrefixBusiness + ' ' + telephone1Attr.getValue() : null;
        }
        if (mainPhoneAttr) {
            contactMobilePhone = mainPhoneAttr.getValue() ? CONFIG.PrefixMobile + ' ' + mainPhoneAttr.getValue() : null;
        }
    }

    let menuButtonXml = '';

    if (telephone1 || contactTelephone1 || contactMobilePhone) {


        if (telephone1) {
            telephone1 = `${CONFIG.PrefixMMain} ${telephone1}`;
            menuButtonXml += `<Button Alt="${telephone1}" ModernImage="$webresource:er_/image/ClickToCall_Select.svg" Command="${CONFIG.commandId}" Id="er.account.Section10.Section.Controls.${CONFIG.MainPhone}" LabelText="${telephone1}" Sequence="${telephone1}" TemplateAlias="o1" ToolTipTitle="${telephone1}" ToolTipDescription="${telephone1}" />`;
        }

        if (contactTelephone1) {
            menuButtonXml += `<Button Alt="${contactTelephone1}" ModernImage="$webresource:er_/image/ClickToCall_Select.svg" Command="${CONFIG.commandId}" Id="er.account.Section10.Section.Controls.${CONFIG.BusinessPhone}" LabelText="${contactTelephone1}" Sequence="${contactTelephone1}" TemplateAlias="o1" ToolTipTitle="${contactTelephone1}" ToolTipDescription="${contactTelephone1}" />`;
        }

        if (contactMobilePhone) {
            menuButtonXml += `<Button Alt="${contactMobilePhone}" ModernImage="$webresource:er_/image/ClickToCall_Select.svg" Command="${CONFIG.commandId}" Id="er.account.Section10.Section.Controls.${CONFIG.MobilePhone}" LabelText="${contactMobilePhone}" Sequence="${contactMobilePhone}" TemplateAlias="o1" ToolTipTitle="${contactMobilePhone}" ToolTipDescription="${contactMobilePhone}" />`;
        }
    }
    else
        menuButtonXml += `<Button Alt="No Phone # Available" ModernImage="$webresource:er_/image/ClickToCall_Select.svg" Command="account|NoRelationship|form|er.account.NoPhoneAvailable.Command" Id="er.account.Section10.Section.Controls.nophone" LabelText="No Phone # Available" Sequence="10" TemplateAlias="o1" ToolTipTitle="No Phone # Available" ToolTipDescription="No Phone # Available" />`;

    let menuXml = `<Menu Id="er.account.Flyout.AccountPhonecall.Menu">`;
    menuXml += `<MenuSection Id="er.account.Section10.SectionAccountPhonecall" Sequence="11" DisplayMode="Menu16">`;
    menuXml += '<Controls Id="er.account.Section10.SectionAccountPhonecall.ControlsAccountPhonecall">';
    menuXml += menuButtonXml;
    menuXml += `</Controls>`;
    menuXml += `</MenuSection>`;
    menuXml += `</Menu>`;
    commandProperties["PopulationXML"] = menuXml;
}


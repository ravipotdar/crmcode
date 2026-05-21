/* eslint no-unused-vars: 0 */
/* eslint @typescript-eslint/no-unused-vars: 0 */
import FormContext = Xrm.FormContext;
import Control = Xrm.Controls.Control;
import UiCanSetDisabledElement = Xrm.Controls.UiCanSetDisabledElement;
import StandardControlType = XrmEnum.StandardControlType;

export enum DIVISION {
    EmersonRogers = 51,
    Mba = 52
};

enum OPPORTUNITYTYPE {
    EmployerGroup = 122210001,
    Individual = 122210003,
    Medicare = 122210004,
    NewBusiness = 864630000,
    Renewal = 864630001
}

export const OPPORTUNITY = {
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
        Division: "er_branchcode", //MBA 52
        OpportunityType: "hsl_opportunitytypecode", //Individual - 122210003 - Medicare -122210004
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
    } as const
};

const MESSAGES = {
    ok: 'OK',
    requiredFieldMessage: 'Required fields must be filled in.',
};

interface DialogResult {
    confirmed: boolean;
    reason?: string;
}
export const CONFIG = {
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
}
export const ROLES = {
    systemAdmin: 'System Administrator',
    customerServiceRep: 'Customer Service Representitive',
    salesRep: 'Sales Representitive',
    erCrmChampion: 'er - crm champion'
};

export const COMMON_LABELS = {
    UnknownAgentId: "6376d36c-cfa9-f011-bbd2-000d3a5a058f",
    agentViewId: "{00000000-0000-0000-0000-000000000001}",
    agentViewName: "Related Agents",
    dummyGuid: '00000000-0000-0000-0000-000000000000',
    loadingMessage: 'Please Wait...'
}

export function addPreSearch(formContext: FormContext, attributeName: string, method: Xrm.Events.ContextSensitiveHandler) {
    const attribute = formContext.getAttribute<Xrm.Attributes.LookupAttribute>(attributeName);
    attribute.controls.forEach((control) => {
        control.addPreSearch(method)
    });
}

export function lookupValueEquals(lookupValue: Xrm.LookupValue[], guid: string) {
    let results = false;
    if (lookupValue && lookupValue.length > 0) {
        results = areGuidsEqual(lookupValue[0].id, guid);
    }
    return results;
}

export function areGuidsEqual(left, right) {
    const separators = /[{\-}]/g;
    const txtLeft = left.replace(separators, '').toLowerCase();
    const txtRight = right.replace(separators, '').toLowerCase();
    return txtLeft === txtRight;
}

export function getNextBusinessDay(): Date {
    const date = new Date();

    date.setDate(date.getDate() + 1);
    if (date.getDay() === 6) {
        date.setDate(date.getDate() + 2)
    }
    else if (date.getDay() === 0) {
        date.setDate(date.getDate() + 1)
    }
    return date;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getValue(formContext: FormContext, attributeName: string, warnIfEmpty: boolean): any {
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
export function displayAlert(titleText: string, bodyText: string, buttonText: string) {
    const alertStrings = { confirmButtonLabel: buttonText, text: bodyText, title: titleText };
    const alertOptions = { height: 350, width: 625 };

    Xrm.Navigation.openAlertDialog(alertStrings, alertOptions).then(
        function success(result) {
            console.log("Alert dialog closed");
        },
        function (error) {
            console.log(error.message);
        }
    );
}

export function showAlert(titleText: string, bodyText: string, buttonText: string) {
    const alertStrings = { confirmButtonLabel: buttonText, text: bodyText, title: titleText };
    const alertOptions = { height: 350, width: 625 };

    return new Promise<DialogResult>((resolve) => {
        Xrm.Navigation.openAlertDialog(alertStrings, alertOptions)
            .then((result) => {
                resolve({ confirmed: true });
            })
            .catch(error => {
                resolve({ confirmed: false, reason: 'error' });
            });
    });
}



export function displayAlertPromise(titleText: string, bodyText: string, buttonText: string): Promise<DialogResult> {
    const alertStrings = { confirmButtonLabel: buttonText, text: bodyText, title: titleText };
    const alertOptions = { height: 350, width: 625 };

    return new Promise<DialogResult>((resolve) => {
        Xrm.Navigation.openConfirmDialog(alertStrings, alertOptions)
            .then((result) => {
                resolve({ confirmed: result.confirmed });
            })
            .catch(error => {
                resolve({ confirmed: false, reason: 'error' });
            });
    });
}

export function showHideAttribute(formContext: Xrm.FormContext, attributeName: string, isVisible: boolean) {
    const attr = formContext.getAttribute(attributeName);
    if (attr) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        attr.controls.forEach((control: any) => {
            if (control.setVisible) {
                control.setVisible(isVisible)
            }
        });
    }
}
export function requireAttribute(formContext: FormContext, attributeName: string, isRequired: boolean) {
    const attr = formContext.getAttribute(attributeName);
    if (attr) {
        const requirementLevel = isRequired ? "required" : "none"
        attr.setRequiredLevel(requirementLevel);
    }
}
export function showHideCreateNewSection(formContext: Xrm.FormContext, isCreateForm: boolean) {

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
export function refreshGrid(formContext: FormContext, gridName: string) {
    const grid = formContext.getControl<Xrm.Controls.GridControl>(gridName);
    if (grid) {
        grid.refresh();
    } else {
        displayAlert("Warning", `Grid '${gridName}'' is missing from the form.  Please contact the help desk to get this issue resolved`, 'Ok');
    }
}
export function hasRole(roleName: string): boolean {
    const roles = Xrm.Utility.getGlobalContext().userSettings.roles;
    const role = roles.get(x => x.name.toUpperCase() === roleName.toUpperCase());
    const result = role.length > 0;
    return result;
}

export function setFieldEnabled(formContext: Xrm.FormContext, fieldName: string, enabled: boolean) {
    const attribute = formContext.getAttribute(fieldName);
    const disableableControlTypes: string[] = [
        StandardControlType.Standard,
        StandardControlType.Lookup,
        StandardControlType.OptionSet,
        StandardControlType.SubGrid
    ]

    if (attribute) {
        attribute.controls.forEach((control: Control) => {
            if (disableableControlTypes.includes(control.getControlType())) {
                const canDisable = control as unknown as UiCanSetDisabledElement;
                canDisable.setDisabled(!enabled);
            }
        });
    }
}

export function enableFieldsForUserRoles(formContext: Xrm.FormContext, requiredRoles: string[], fieldNames: string[]): void {
    const canEdit = requiredRoles.some(hasRole);
    fieldNames.forEach(fieldNames => setFieldEnabled(formContext, fieldNames, canEdit));
}

export function disableFormFields(formContext: FormContext, shouldDisable: boolean) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any 
    formContext.ui.controls.forEach((control: any) => {
        if (control.setDisabled) {
            control.setDisabled(shouldDisable);
        }
    });
}

export function setDisabled(formContext: Xrm.FormContext, fieldName, isDisabled: boolean) {
    const attribute = formContext.getAttribute(fieldName);
    if (attribute) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any 
        attribute.controls.forEach((control: any) => {
            if (control.setDisabled) {
                control.setDisabled(isDisabled);
            }
        });
    }
}

export function attachEvent(formContext: FormContext, attributeName: string, method: (eventContext: Xrm.Events.EventContext) => void) {
    const attribute = formContext.getAttribute(attributeName);
    if (attribute) {
        attribute.addOnChange(method);
    }
}

export function setLookupField(executionContext: Xrm.Events.EventContext, id: string, name: string, entityType: string, fieldName: string) {
    const formContext = executionContext.getFormContext();
    const lookupItem: Xrm.LookupValue = {
        id: id,
        name: name,
        entityType: entityType
    };
    const lookupData: Xrm.LookupValue[] = [lookupItem];
    formContext.getAttribute(fieldName).setValue(lookupData);
}

export function convertToEdmDate(datetimeStr: Date | string | null | undefined): string | null {
    if (!datetimeStr) {
        return null;
    }
    const dateObj = new Date(datetimeStr);
    const year = dateObj.getUTCFullYear();
    const month = String(dateObj.getUTCMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getUTCDate()).padStart(2, '0');
    return `${year}-${month}-${day}`; // Format as 'YYYY-MM-DD' to get valid Edm.Date.
}

export function progressIndicator(isShow: boolean, message: string) {
    if (isShow)
        Xrm.Utility.showProgressIndicator(message);
    else
        Xrm.Utility.closeProgressIndicator();
}

export async function saveIfIsDirtyForm(formContext): Promise<boolean> {
    try {
        if (formContext.data?.entity?.getIsDirty()) {
            await formContext.data.save().then(() => {
                console.log('saved');
            });
        }
    } catch (error) {
        console.log(error.message);
        return false;
    }
    return true
}

export function addHoursToDate(date: Date, hours: number): Date {
    const newDate = new Date(date);
    newDate.setHours(date.getHours() + hours);
    return newDate;
};

export function getFormattedPhoneNumer(phoneNumber: string): any {
    const PhoneOnlyRegex =
        /(?:(?:^[1\s.\(-]*)|(?:\+1\s*[\s.\(-]*))(\d{3})\D*(\d{3})\D*(\d{4})\D*$/;

    const PhoneWithExtRegex =
        /(?:(?:^[1\s.\(-]*)|(?:\+1\s*[\s.\(-]*))(\d{3})\D*(\d{3})\D*(\d{4})(?:\D*(?:#|x\.?|ext\.?|extension|)?\D*(\d{1,5}))\D*$/i;

    const value = phoneNumber.trim();
    let formttedNumber;
    if (!value) return formttedNumber;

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

export function validateAndFormatPhone(executionContext: Xrm.Events.EventContext, fieldName: string, phoneValidationMessage: string): void {
    const formContext = executionContext.getFormContext();
    const phoneAttr = formContext.getAttribute(fieldName);
    const phoneControl = formContext.getControl<any>(fieldName);

    if (!phoneAttr || !phoneControl) return;

    const phone = phoneAttr.getValue();
    phoneControl.clearNotification();

    if (phone === null) {
        phoneControl.clearNotification();
        return;
    }
    const formattedPhone = getFormattedPhoneNumer(phone);
    if (formattedPhone) {
        phoneAttr.setValue(formattedPhone);
    } else {
        phoneControl.setNotification(phoneValidationMessage);
    }

}

export async function isRoleAssigned(roleId: string): Promise<boolean> {
    let roleIds: string[] = [];
    let rootRoleIds: string[] = [];

    Xrm.Utility.getGlobalContext().userSettings.roles.forEach(function (role) {
        roleIds.push(role.id);
    });
    if (roleIds?.length > 0) {
        const values = roleIds
            .map(id => `<value>${id}</value>`)
            .join("");
        const fetchXml = CONFIG.RoleFetchXml.replace('{roleids}', values);
        await Xrm.WebApi.retrieveMultipleRecords('role', `?fetchXml=${encodeURIComponent(fetchXml)}`).then(
            (results) => {
                if (results.entities.length > 0) {
                    results.entities.forEach(function (entity) {
                        rootRoleIds.push(entity['_parentrootroleid_value']);
                    });
                }
            },
            (error) => {
                console.log(error.message);
            }
        );
    }
    return rootRoleIds.includes(roleId);
}

export function setAnnualRevenueRequired(formContext: Xrm.FormContext, isAnyQuoteAccepted: boolean) {
    try {
        const FIELD = OPPORTUNITY.FIELD;
        const division = formContext.getAttribute(FIELD.Division)?.getValue();
        const opportunityType = formContext.getAttribute(FIELD.OpportunityType)?.getValue();
        const annualRevenue = formContext.getAttribute(FIELD.AnnualRevenue)?.getValue();
        const parentAccount = formContext.getAttribute(FIELD.Parentcontactid)?.getValue();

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

    } catch (error) {
        console.log(error?.message);
    }
}

export function setRequiredLevelAndNotification(formContext: FormContext, isRequired: boolean, fieldValue: string, fieldName: string) {
    const control = formContext.getControl<Xrm.Controls.StandardControl>(fieldName);
    const controlAttr = formContext.getAttribute(fieldName);

    if (isRequired) {
        controlAttr.setRequiredLevel(XrmEnum.AttributeRequirementLevel.Required);
        if (fieldValue == null)
            control.setNotification(MESSAGES.requiredFieldMessage, MESSAGES.requiredFieldMessage);
        else
            control.clearNotification();
    }
    else {
        controlAttr.setRequiredLevel(XrmEnum.AttributeRequirementLevel.None);
        control.clearNotification();
    }
}
export async function getRelatedParentAndLocations(accountId) {
    const accountIds: string[] = [];
    accountIds.push(accountId.replace(/[{}}]/g, ''));
    let parentAccountId;

    const fetchXml = CONFIG.TopParentFetchXml.replace(/{agencyId}/g, accountId);

    const result = await Xrm.WebApi.retrieveMultipleRecords('account', `?fetchXml=${encodeURIComponent(fetchXml)}`)
    if (result && result?.entities.length > 0) {
        parentAccountId = result.entities[0]['accountid'];
    }

    return parentAccountId;

}
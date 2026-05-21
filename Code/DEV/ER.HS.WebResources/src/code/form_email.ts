import EventContext = Xrm.Events.EventContext;
import { setLookupField } from "./common";

const FIELD = {
    RegardingObjectId: 'regardingobjectid',
    To: 'to',
    Cc: 'cc',
    From: 'from',
    Status: 'statuscode'
}

const ODATAFIELDS = {
    CustomerContactName: '_er_customercontactid_value@OData.Community.Display.V1.FormattedValue',
    AgentName: '_er_agentid_value@OData.Community.Display.V1.FormattedValue'
}
const ENTITY = {
    Contact: 'contact',
    Account: 'account',
    AccountAssociation: 'er_accountassociation',
    Queue: 'queue',
    QueueItem: 'queueitem',
    Case: 'incident',
    SystemUser: 'systemuser'
}

enum DIVISION {
    EmersonRogers = 51,
    MBA = 52
}
enum Status {
    Draft = 1
}

export async function onLoad(executionContext: EventContext) {
    const formContext = executionContext.getFormContext();
    await setFilterAndDefaultsForToAndCc(executionContext); //Ref: 202292, 198433 = set to and filter to and cc fields
    await setDefaultFromWithQueueForCase(executionContext); //Ref:200814 - default queue
    formContext.getAttribute(FIELD.RegardingObjectId).addOnChange(setDefaultFromWithQueueForCase);
    formContext.getAttribute(FIELD.RegardingObjectId).addOnChange(setFilterAndDefaultsForToAndCc);
}

export async function setFilterAndDefaultsForToAndCc(executionContext: EventContext) {
    await setToAndCcFields(executionContext, FIELD.To);
    await setToAndCcFields(executionContext, FIELD.Cc);
}

export async function setDefaultFromWithQueueForCase(executionContext: EventContext) {
    const formContext = executionContext.getFormContext();
    const statusCode = formContext.getAttribute(FIELD.Status).getValue()
    //CREATE or Draft in Edit mode
    if (formContext.ui.getFormType() == 1 || (statusCode == Status.Draft && formContext.ui.getFormType() == 2)) {
        const regardingobjectidAttr = formContext.getAttribute(FIELD.RegardingObjectId);
        const regardingobjectidValue: any = regardingobjectidAttr.getValue();
        if (regardingobjectidValue != null && regardingobjectidValue.length > 0 && regardingobjectidValue[0].entityType == ENTITY.Case) {
            const queueDetails = await getRelatedQueue(regardingobjectidValue[0].id);
            if (queueDetails) {
                setLookupField(executionContext, queueDetails.queueid, queueDetails.name, ENTITY.Queue, FIELD.From);
            }
            else {
                const userSettings = Xrm.Utility.getGlobalContext().userSettings;
                const currentuserid = userSettings.userId;
                const username = userSettings.userName;
                setLookupField(executionContext, currentuserid, username, ENTITY.SystemUser, FIELD.From);
            }
        }
    }
}

async function setToAndCcFields(executionContext, fieldName) {
    const formContext = executionContext.getFormContext();
    const regardingobjectidAttr = formContext.getAttribute(FIELD.RegardingObjectId);
    const regardingobjectidValue = regardingobjectidAttr.getValue();
    if (regardingobjectidValue != null && regardingobjectidValue.length > 0) {
        const regardingobjectId = regardingobjectidValue[0].id;
        const regardingobjectEntityType = regardingobjectidValue[0].entityType;
        const regardingobjectLabel = regardingobjectidValue[0].name;

        //if email created from account
        if (regardingobjectEntityType == ENTITY.Account) {
            const filterWithAccountIds = await getAllRelatedAccounts(regardingobjectId);
            filterContactLookup(executionContext, filterWithAccountIds, fieldName);
            if (formContext.ui.getFormType() == 1 && fieldName == FIELD.To) //on create
            {
                const contact = await getPrimaryContact(regardingobjectId);
                if (contact && contact.emailaddress1) {
                    setLookupField(executionContext, contact.contactid, contact.fullname, ENTITY.Contact, fieldName);
                }
                else {
                    const account = await getAccount(regardingobjectId);
                    if (account && account.emailaddress1) {
                        setLookupField(executionContext, regardingobjectId, regardingobjectLabel, ENTITY.Account, fieldName);
                    }
                    else {
                        formContext.getAttribute(fieldName).setValue(null);
                    }

                }
            }
        }

        //if email created from contact
        if (regardingobjectEntityType == ENTITY.Contact) {
            const accountId = await getRelatedAccount(regardingobjectId);
            if (accountId) {
                const filterWithAccountIds = await getAllRelatedAccounts(accountId);
                filterContactLookup(executionContext, filterWithAccountIds, fieldName);
            }
            const contact = await getContact(regardingobjectId);
            if (formContext.ui.getFormType() == 1 && fieldName == FIELD.To) {
                if (contact && contact.emailaddress1) {
                    setLookupField(executionContext, contact.contactid, contact.fullname, ENTITY.Contact, fieldName);
                }
                else {
                    formContext.getAttribute(fieldName).setValue(null);
                }
            }
        }

        //If email is created from case
        if (regardingobjectEntityType == ENTITY.Case) {
            const regObject = formContext.getAttribute(FIELD.RegardingObjectId)?.getValue();
            if (regObject) {
                const id = regObject[0].id.replace(/[{}}]/g, '');

                const caseObj = await Xrm.WebApi.retrieveRecord(ENTITY.Case, id, `?$select=_er_agentid_value,er_branchcode,_er_customercontactid_value&$filter=(incidentid eq ${id})`);

                if (caseObj) {
                    if (formContext.ui.getFormType() == 1 && fieldName == FIELD.To) {
                        if (caseObj.er_branchcode == DIVISION.EmersonRogers) {
                            if (caseObj._er_agentid_value)
                                setLookupField(executionContext, caseObj._er_agentid_value, caseObj[ODATAFIELDS.AgentName], ENTITY.Contact, fieldName);
                            else
                                formContext.getAttribute(fieldName).setValue(null);
                        }
                        else if (caseObj.er_branchcode == DIVISION.MBA) {
                            if (caseObj._er_customercontactid_value)
                                setLookupField(executionContext, caseObj._er_customercontactid_value, caseObj[ODATAFIELDS.CustomerContactName], ENTITY.Contact, fieldName);
                            else
                                formContext.getAttribute(fieldName).setValue(null);
                        }
                    }
                }
            }
        }
    }
}


async function getPrimaryContact(accountId) {
    let contact;
    await Xrm.WebApi.retrieveRecord(ENTITY.Account, accountId, "?$select=name&$expand=primarycontactid($select=contactid,emailaddress1,fullname)").then(
        function success(result) {
            contact = result.primarycontactid;
        },
        function (error) {
            console.log(error.message);
        }
    );
    return contact;
}

async function getChildAccounts(accountId) {
    let accountids: string[] = [];
    await Xrm.WebApi.retrieveMultipleRecords(ENTITY.Account, `?$select=accountid,_parentaccountid_value&$filter=(_parentaccountid_value eq ${accountId})`).then(
        function success(result) {
            for (let i = 0; i < result.entities.length; i++) {
                accountids.push(`${result.entities[i].accountid.replace(/[{}}]/g, '')}`);
            }
        },
        function (error) {
            console.log(error.message);
        }
    );
    return accountids;
}

async function getRelatedAccount(contactId) {
    let accountId;
    await Xrm.WebApi.retrieveRecord(ENTITY.Contact, contactId, "?$select=contactid,emailaddress1,fullname,_parentcustomerid_value").then(
        function success(result) {
            accountId = result._parentcustomerid_value;
        },
        function (error) {
            console.log(error.message);
        }
    );
    return accountId;
}

async function getContact(contactId) {
    let contact;
    await Xrm.WebApi.retrieveRecord(ENTITY.Contact, contactId, "?$select=contactid,emailaddress1,fullname").then(
        function success(result) {
            contact = result;
        },
        function (error) {
            console.log(error.message);
        }
    );
    return contact;
}

async function getAccount(accountId) {
    let account;
    await Xrm.WebApi.retrieveRecord(ENTITY.Account, accountId, "?$select=accountid,emailaddress1,name,customertypecode,er_accounttypechoice,_parentaccountid_value,_er_currentbroker_value,_er_activega_value").then(
        function success(result) {
            account = result;
        },
        function (error) {
            console.log(error.message);
        }
    );
    return account;
}
async function getAssociation(accountId) {
    let accountids: string[] = [];
    await Xrm.WebApi.retrieveMultipleRecords(ENTITY.AccountAssociation, `?$select=er_accountassociationid,_er_associationid_value&$filter=(_er_accountid_value eq ${accountId})`).then(
        function success(result) {
            for (let i = 0; i < result.entities.length; i++) {
                accountids.push(`${result.entities[i]._er_associationid_value.replace(/[{}}]/g, '')}`);
            }
        },
        function (error) {
            console.log(error.message);
        }
    );

    return accountids;
}

async function getAllRelatedAccounts(accountId) {
    let accountids: string[] = [];
    let inClause = '';
    if (accountId) {
        accountids.push(`${accountId.replace(/[{}}]/g, '')}`);
        const currentAccount = await getAccount(accountId);
        if (currentAccount.er_accounttypechoice == 1) //Agency
        {
            const ids1 = await getAccountsRelatedToAgency(currentAccount, accountId);
            accountids.push(...ids1);
        }
        if (currentAccount.er_accounttypechoice == 4) //Group
        {
            const ids1 = await getAccountsRelatedToGroups(currentAccount, accountId);
            accountids.push(...ids1);
        }
        if (currentAccount.er_accounttypechoice == 2) //Agency location
        {
            const ids1 = await getAccountsRelatedToAgencyLocation(currentAccount, accountId);
            accountids.push(...ids1);
        }
        if (currentAccount.er_accounttypechoice == 7) //carrier
        {
            const ids1 = await getAccountsRelatedToCarrier(currentAccount, accountId);
            accountids.push(...ids1);
        }
        if (currentAccount.er_accounttypechoice == 8) //carrier location
        {
            const ids1 = await getAccountsRelatedToCarrierLocation(currentAccount, accountId);
            accountids.push(...ids1);
        }
        if (currentAccount.er_accounttypechoice == 6) //medicare
        {
            const ids1 = await getAccountsRelatedToMedicare(currentAccount, accountId);
            accountids.push(...ids1);
        }
        if (currentAccount.er_accounttypechoice == 5) //Individual
        {
            const ids1 = await getAccountsRelatedToIndividual(currentAccount, accountId);
            accountids.push(...ids1);
        }
        if (currentAccount.er_accounttypechoice == 10) //association
        {
            const ids1 = await getAccountsRelatedToAssociation(currentAccount, accountId);
            accountids.push(...ids1);
        }
        if (currentAccount.er_accounttypechoice == 9) //vendor
        {
            const ids1 = await getAccountsRelatedToVendor(currentAccount, accountId);
            accountids.push(...ids1);
        }
    }
    if (accountids.length > 0) {
        accountids.forEach(function (currentValue) {
            inClause += `<value>${currentValue}</value>`;
        });
    }
    return inClause;
}

async function getAccountsRelatedToAgency(currentAccount, accountId) {
    let accountids: string[] = [];
    const ids1 = await getChildAccounts(accountId);//Child could be Locations
    accountids.push(...ids1);
    if (currentAccount._parentaccountid_value) {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`)
    }
    return accountids;
}

async function getAccountsRelatedToGroups(currentAccount, accountId) {
    let accountids: string[] = [];
    const ids1 = await getChildAccounts(accountId);//Child could be Locations
    if (ids1.length > 0) {
        accountids.push(...ids1);
    }
    if (currentAccount._er_currentbroker_value && currentAccount._er_currentbroker_value) //Agency
    {
        accountids.push(`${currentAccount._er_currentbroker_value.replace(/[{}}]/g, '')}`)
    }
    const ids2 = await getAssociation(accountId);//related associations
    if (ids2.length > 0) {
        accountids.push(...ids2);
    }
    if (currentAccount._parentaccountid_value) {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`)
    }
    return accountids;
}

async function getAccountsRelatedToAgencyLocation(currentAccount, accountId) {
    let accountids: string[] = [];
    const ids1 = await getChildAccounts(accountId);//Child could be agency Locations
    if (ids1.length > 0)
        accountids.push(...ids1);
    if (currentAccount._er_activega_value && currentAccount._er_activega_value) {
        accountids.push(`${currentAccount._er_activega_value.replace(/[{}}]/g, '')}`)
    }
    if (currentAccount._parentaccountid_value) {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`)
    }
    return accountids;
}

async function getAccountsRelatedToCarrier(currentAccount, accountId) {
    let accountids: string[] = [];
    const ids1 = await getChildAccounts(accountId);//Child could be agency Locations
    if (ids1.length > 0)
        accountids.push(...ids1);
    if (currentAccount._parentaccountid_value) {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`)
    }
    return accountids;
}

async function getAccountsRelatedToCarrierLocation(currentAccount, accountId) {
    let accountids: string[] = [];
    const ids1 = await getChildAccounts(accountId);//Child could be agency Locations
    if (ids1.length > 0)
        accountids.push(...ids1);
    if (currentAccount._parentaccountid_value) {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`) //parent agency
    }
    return accountids;
}

async function getAccountsRelatedToMedicare(currentAccount, accountId) {
    let accountids: string[] = [];
    const ids1 = await getChildAccounts(accountId);//Child if any
    if (ids1.length > 0) {
        accountids.push(...ids1);
    }
    if (currentAccount._er_activega_value && currentAccount._er_activega_value) //Active GA
    {
        accountids.push(`${currentAccount._er_activega_value.replace(/[{}}]/g, '')}`)
    }
    if (currentAccount._er_currentbroker_value && currentAccount._er_currentbroker_value) //Agency
    {
        accountids.push(`${currentAccount._er_currentbroker_value.replace(/[{}}]/g, '')}`)
    }
    if (currentAccount._parentaccountid_value) {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`) //parent if any
    }
    return accountids;
}

async function getAccountsRelatedToIndividual(currentAccount, accountId) {
    let accountids: string[] = [];
    const ids1 = await getChildAccounts(accountId);//Child if any
    if (ids1.length > 0) {
        accountids.push(...ids1);
    }
    if (currentAccount._er_activega_value && currentAccount._er_activega_value) //Active GA
    {
        accountids.push(`${currentAccount._er_activega_value.replace(/[{}}]/g, '')}`)
    }
    if (currentAccount._er_currentbroker_value && currentAccount._er_currentbroker_value) //Agency
    {
        accountids.push(`${currentAccount._er_currentbroker_value.replace(/[{}}]/g, '')}`)
    }
    if (currentAccount._parentaccountid_value) {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`) //parent if any
    }
    return accountids;
}

async function getAccountsRelatedToAssociation(currentAccount, accountId) {
    let accountids: string[] = [];
    const ids1 = await getChildAccounts(accountId);//Child if any
    if (ids1.length > 0) {
        accountids.push(...ids1);
    }
    if (currentAccount._parentaccountid_value) {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`) //parent if any
    }
    return accountids;
}

async function getAccountsRelatedToVendor(currentAccount, accountId) {
    let accountids: string[] = [];
    const ids1 = await getChildAccounts(accountId);//Child if any
    if (ids1.length > 0) {
        accountids.push(...ids1);
    }
    if (currentAccount._parentaccountid_value) {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`) //parent if any
    }
    return accountids;
}

function filterContactLookup(executionContext, filterWithAccountIds, fieldName) {
    const formContext = executionContext.getFormContext();
    const toLookupControl = formContext.getControl(fieldName);
    toLookupControl.addPreSearch(function () {
        const fetchXML = `<filter> <condition attribute='parentcustomerid' operator="in" >${filterWithAccountIds}</condition></filter>`;
        toLookupControl.addCustomFilter(fetchXML, "contact");
    });
}

async function getRelatedQueue(caseId) {
    let caseData;
    await Xrm.WebApi.retrieveRecord(ENTITY.Case, caseId, `?$select=_er_originatingemailqueue_value&$expand=er_OriginatingEmailQueue($select=name,queueid)&$filter=(er_OriginatingEmailQueue/queueid ne null)`).then(
        function success(result) {
            caseData = result.er_OriginatingEmailQueue;
        },
        function (error) {
            console.log(error.message);
        }
    );
    return caseData;
}
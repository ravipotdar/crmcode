import EventContext = Xrm.Events.EventContext;
import FormContext = Xrm.FormContext;
import * as Common from './common';


const FIELDS={
    requiredAttendees:'requiredattendees',
    optionalAttendees:'optionalattendees',
    regardingaccount:'er_regardingaccountid',
    subject: 'subject',
    appointmenttypecode:'er_appointmenttypecode',
    regardingObject: 'regardingobjectid',
}

const ENTITY = {
    Contact: 'contact',
    Account: 'account',
    AccountAssociation:'er_accountassociation',
    Queue:'queue',
    QueueItem:'queueitem',
    Case:'incident'
}

export async function onLoad(executionContext){
    var formContext = executionContext.getFormContext();

    var requiredAttendeesControl = formContext.getControl(FIELDS.requiredAttendees);
    var optionalAttendeesControl = formContext.getControl(FIELDS.optionalAttendees);

    var requiredEntities=["account","contact","systemuser"]

    requiredAttendeesControl.setEntityTypes(requiredEntities);
    optionalAttendeesControl.setEntityTypes(requiredEntities);

    formContext.getAttribute(FIELDS.regardingaccount).addOnChange(filterAttendees);

     await filterAttendees(executionContext);

     formContext.getAttribute(FIELDS.appointmenttypecode).addOnChange(onAppointmentTypeChange);
	 onAppointmentTypeChange(executionContext);
}

async function filterAttendees(executionContext){
    await filterContacts(executionContext,FIELDS.requiredAttendees);
    await filterContacts(executionContext,FIELDS.optionalAttendees);
}

async function filterContacts(executionContext,fieldName){
    var formContext=executionContext.getFormContext();

    const regardingaccountidAttr = formContext.getAttribute(FIELDS.regardingaccount);
    const regardingaccountidValue = regardingaccountidAttr.getValue();
    if (regardingaccountidValue != null && regardingaccountidValue.length > 0) {

        const regardingaccountId = regardingaccountidValue[0].id;
        const regardingaccountEntityType = regardingaccountidValue[0].entityType;
        const regardingaccountLabel = regardingaccountidValue[0].name;

        if(regardingaccountEntityType==ENTITY.Account) {
             const filterWithAccountIds= await getAllRelatedAccounts(regardingaccountId);
            filterContactLookup(executionContext,filterWithAccountIds,fieldName);
        }
    }

}

async function getAllRelatedAccounts(accountId){
    let accountids: string[]=[];
    let inClause='';
    if(accountId)
    { 
        accountids.push(`${accountId.replace(/[{}}]/g, '')}`);
        const currentAccount= await getAccount(accountId);
        if(currentAccount.er_accounttypechoice==1) //Agency
        {
            const ids1 = await getAccountsRelatedToAgency(currentAccount, accountId);
            accountids.push(...ids1);
        }
        if(currentAccount.er_accounttypechoice==4) //Group
        {
            const ids1 =await getAccountsRelatedToGroups(currentAccount, accountId);
            accountids.push(...ids1);
        }
        if(currentAccount.er_accounttypechoice==2) //Agency location
        {
            const ids1 =await getAccountsRelatedToAgencyLocation(currentAccount, accountId);
            accountids.push(...ids1);
        }
        if(currentAccount.er_accounttypechoice==7) //carrier
        {
            const ids1 =await getAccountsRelatedToCarrier(currentAccount, accountId);
            accountids.push(...ids1);
        }
        if(currentAccount.er_accounttypechoice==8) //carrier location
        {
            const ids1 =await getAccountsRelatedToCarrierLocation(currentAccount, accountId);
            accountids.push(...ids1);
        }
        if(currentAccount.er_accounttypechoice==6) //medicare
        {
            const ids1 =await getAccountsRelatedToMedicare(currentAccount, accountId);
            accountids.push(...ids1);
        }
        if(currentAccount.er_accounttypechoice==5) //Individual
        {
            const ids1 =await getAccountsRelatedToIndividual(currentAccount, accountId);
            accountids.push(...ids1);
        }
         if(currentAccount.er_accounttypechoice==10) //association
        {
            const ids1 =await getAccountsRelatedToAssociation(currentAccount, accountId);
            accountids.push(...ids1);
        }
          if(currentAccount.er_accounttypechoice==9) //vendor
        {
            const ids1 =await getAccountsRelatedToVendor(currentAccount, accountId);
            accountids.push(...ids1);
        }
    }
    if(accountids.length>0)
    {
        accountids.forEach(function(currentValue) {
            inClause+=`<value>${currentValue}</value>`;
        });
    }
    return inClause;
}

async function getAccountsRelatedToAgency(currentAccount, accountId) {
    let accountids: string[] = [];
    const ids1 = await getChildAccounts(accountId);//Child could be Locations
    accountids.push(...ids1);
    if(currentAccount._parentaccountid_value)
    {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`)
    }
    return accountids;
}

async function getAccount(accountId)
{ 
    let account;  
    await Xrm.WebApi.retrieveRecord(ENTITY.Account, accountId, "?$select=accountid,emailaddress1,name,customertypecode,er_accounttypechoice,_parentaccountid_value,_er_currentbroker_value,_er_activega_value").then(
        function success(result) {
            account =result;
        },
        function (error) {
            console.log(error.message);
        }
    );
    return account;
}
async function getAccountsRelatedToGroups(currentAccount, accountId) {
    let accountids: string[] = [];
    const ids1 = await getChildAccounts(accountId);//Child could be Locations
    if(ids1.length>0){
        accountids.push(...ids1);
    }
    if(currentAccount._er_currentbroker_value && currentAccount._er_currentbroker_value) //Agency
    {
        accountids.push(`${currentAccount._er_currentbroker_value.replace(/[{}}]/g, '')}`)
    }
    const ids2 = await getAssociation(accountId);//related associations
    if(ids2.length>0){
        accountids.push(...ids2); 
    }
    if(currentAccount._parentaccountid_value)
    {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`)
    }
    return accountids;
}

async function getAssociation(accountId) {
    let accountids: string[]=[];
    await Xrm.WebApi.retrieveMultipleRecords(ENTITY.AccountAssociation, `?$select=er_accountassociationid,_er_associationid_value&$filter=(_er_accountid_value eq ${accountId})`).then(
        function success(result) {
            for (let i = 0; i < result.entities.length; i++) {
                if (result.entities[i]?._er_associationid_value)
                    accountids.push(`${result.entities[i]._er_associationid_value.replace(/[{}}]/g, '')}`);
            }   
        },
        function (error) {
            console.log(error.message);
        }
    );
    
    return accountids;
}

async function getAccountsRelatedToAgencyLocation(currentAccount, accountId) {
    let accountids: string[] = [];
    const ids1 = await getChildAccounts(accountId);//Child could be agency Locations
    if(ids1.length>0)
        accountids.push(...ids1);
    if(currentAccount._er_activega_value && currentAccount._er_activega_value)
    {
        accountids.push(`${currentAccount._er_activega_value.replace(/[{}}]/g, '')}`)
    }
    if(currentAccount._parentaccountid_value)
    {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`)
    }
    return accountids;
}

async function getAccountsRelatedToCarrier(currentAccount, accountId) {
    let accountids: string[] = [];
    const ids1 = await getChildAccounts(accountId);//Child could be agency Locations
    if(ids1.length>0)
        accountids.push(...ids1);
    if(currentAccount._parentaccountid_value)
    {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`)
    }
    return accountids;
}

async function getAccountsRelatedToCarrierLocation(currentAccount, accountId) {
    let accountids: string[] = [];
    const ids1 = await getChildAccounts(accountId);//Child could be agency Locations
    if(ids1.length>0)
        accountids.push(...ids1);
    if(currentAccount._parentaccountid_value)
    {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`) //parent agency
    }
    return accountids;
}

async function getAccountsRelatedToMedicare(currentAccount, accountId) {
    let accountids: string[] = [];
    const ids1 = await getChildAccounts(accountId);//Child if any
    if(ids1.length>0){
        accountids.push(...ids1);
    }
    if(currentAccount._er_activega_value && currentAccount._er_activega_value) //Active GA
    {
        accountids.push(`${currentAccount._er_activega_value.replace(/[{}}]/g, '')}`)
    }
    if(currentAccount._er_currentbroker_value && currentAccount._er_currentbroker_value) //Agency
    {
        accountids.push(`${currentAccount._er_currentbroker_value.replace(/[{}}]/g, '')}`)
    }
    if(currentAccount._parentaccountid_value)
    {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`) //parent if any
    }
    return accountids;
}

async function getAccountsRelatedToIndividual(currentAccount, accountId) {
    let accountids: string[] = [];
    const ids1 = await getChildAccounts(accountId);//Child if any
    if(ids1.length>0){
        accountids.push(...ids1);
    }
    if(currentAccount._er_activega_value && currentAccount._er_activega_value) //Active GA
    {
        accountids.push(`${currentAccount._er_activega_value.replace(/[{}}]/g, '')}`)
    }
    if(currentAccount._er_currentbroker_value && currentAccount._er_currentbroker_value) //Agency
    {
        accountids.push(`${currentAccount._er_currentbroker_value.replace(/[{}}]/g, '')}`)
    }
    if(currentAccount._parentaccountid_value)
    {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`) //parent if any
    }
    return accountids;
}

async function getAccountsRelatedToAssociation(currentAccount, accountId) {
    let accountids: string[] = [];
    const ids1 = await getChildAccounts(accountId);//Child if any
    if(ids1.length>0){
        accountids.push(...ids1);
    }
    if(currentAccount._parentaccountid_value)
    {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`) //parent if any
    }
    return accountids;
}

async function getAccountsRelatedToVendor(currentAccount, accountId) {
    let accountids: string[] = [];
    const ids1 = await getChildAccounts(accountId);//Child if any
    if(ids1.length>0){
        accountids.push(...ids1);
    }
    if(currentAccount._parentaccountid_value)
    {
        accountids.push(`${currentAccount._parentaccountid_value.replace(/[{}}]/g, '')}`) //parent if any
    }
    return accountids;
}

function filterContactLookup(executionContext, filterWithAccountIds,fieldName) {
    const formContext = executionContext.getFormContext();
    const toLookupControl = formContext.getControl(fieldName);  
    toLookupControl.addPreSearch(function () {
            const fetchXML = `<filter> <condition attribute='parentcustomerid' operator="in" >${filterWithAccountIds}</condition></filter>`;  
            toLookupControl.addCustomFilter(fetchXML, "contact");  
    });
}

async function  getChildAccounts(accountId)
{ 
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

function onAppointmentTypeChange(executionContext) {
    try {
        const formContext = executionContext.getFormContext();
        const regardingObject = formContext.getAttribute(FIELDS.regardingObject).getValue();
        const appointmenttypecode = formContext.getAttribute(FIELDS.appointmenttypecode).getText();
        const subject = formContext.getAttribute(FIELDS.subject);

        if (regardingObject && regardingObject[0]?.name) {
            const subjectValue = appointmenttypecode ? `${appointmenttypecode} - ${regardingObject[0]?.name}` :`${regardingObject[0]?.name}`;
            subject.setValue(subjectValue);
        }
    } catch (error) {
        console.log(error);
    }
}
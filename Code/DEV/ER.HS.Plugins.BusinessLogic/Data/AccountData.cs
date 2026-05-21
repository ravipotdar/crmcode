namespace ER.HS.Plugins.BusinessLogic.Data;
using ER.HS.Dataverse.Model;
using Microsoft.Xrm.Sdk.Query;
using System;

public interface IAccountData
{
    List<Account> GetActiveAccountByContact(Guid contactId, params string[] columns);
    Account GetAccountById(Guid accountId, params string[] columns);


    Account GetAccountByRegEdProfileId(Guid regEdProfileId, params string[] columns);


}
public class AccountData(IXrmContext context) : IAccountData
{


    private readonly IXrmContext _context = context;
    private readonly IHslLogger _logger = context.Logger;

    public List<Account>? GetActiveAccountByContact(Guid contactId, params string[] columns)
    {
        _logger.LogTrace("Columns :  :: " + columns);
        using var scope = _logger.BeginMethodScope();

        var fetchXml = $@"
        <fetch>
            <entity name='{Account.EntityLogicalName}'>
                <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                <link-entity name='contact' from='parentcustomerid' to='accountid' link-type='inner' alias='ab'>
                  <filter type='and'>
                    <condition attribute='{Contact.Fields.ContactId}' operator='eq' value='{contactId}' />
                  </filter>
                </link-entity>
            </entity>
        </fetch>";

        _context.Logger.LogTrace(fetchXml);

        var accountsList = _context.SystemOrgService.Fetch(fetchXml);
        return accountsList?.Entities?.Count > 0 ? accountsList.ToEntitiesList<Account>() : null;
    }
   
    public Account GetAccountById(Guid accountId, params string[] columns)
    {
        _logger.LogTrace("Columns :  :: " + columns);
        using var scope = _logger.BeginMethodScope();

        var fetchXml = $@"<fetch>
                  <entity name='{Account.EntityLogicalName}'>
                  <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                    <filter>
                      <condition attribute='accountid' operator='eq' value='{accountId}' />
                    </filter>
                  </entity>
                </fetch>";

        _context.Logger.LogTrace(fetchXml);
        var accountList = _context.SystemOrgService.Fetch(fetchXml);
        return accountList?.Entities?.Count > 0 ? accountList.ToEntitiesList<Account>().FirstOrDefault() : null;
    }

    public List<Account> GetAccountsByPrimaryContact(Guid contactId, params string[] columns)
    {
        _logger.LogTrace("Columns :  :: " + columns);
        using var scope = _logger.BeginMethodScope();

        var fetchXml = $@"
        <fetch>
            <entity name='{Account.EntityLogicalName}'>
                <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                  <filter type='and'>
                    <condition attribute='{Account.Fields.PrimaryContactId}' operator='eq' value='{contactId}' />
                    <condition attribute='er_regedprofileid' operator='null' />
                    <condition attribute='statecode' operator='eq' value='0' />
                    <filter type='or'>
                       <condition attribute='er_accounttypechoice' operator='eq' value='1' />
                       <condition attribute='er_accounttypechoice' operator='eq' value='2' />
                    </filter>
                  </filter>
            </entity>
        </fetch>";

        _context.Logger.LogTrace(fetchXml);

        var accountsList = _context.SystemOrgService.Fetch(fetchXml);
        return accountsList?.Entities?.Count > 0 ? accountsList.ToEntitiesList<Account>() : null;
    }

    /// <summary>
    /// This method used to get account associated with RegEdProfileId
    /// </summary>
    /// <param name="regEdProfileId"></param>
    /// <returns></returns>
    public Account GetAccountByRegEdProfileId(Guid regEdProfileId, params string[] columns)
    {
        _logger.LogTrace("Columns :  :: " + columns);
        using IDisposable scope = _logger.BeginMethodScope();

        string fetchXml = $@"
        <fetch>
            <entity name='{Account.EntityLogicalName}'>
                <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                <filter type='and'>
                    <condition attribute='{Account.Fields.ER_RegEDProfileId}' operator='eq' value='{regEdProfileId}' />
                </filter>
            </entity>
        </fetch>";

        _context.Logger.LogTrace(fetchXml);

        var accountsList = _context.SystemOrgService.Fetch(fetchXml);
        return accountsList.ToEntitiesList<Account>().FirstOrDefault();
    }
}


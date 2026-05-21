namespace ER.HS.Plugins.BusinessLogic.Data;
using ER.HS.Dataverse.Model;
using System;

public interface IContactData
{
    List<Contact> GetActiveContactsByEmail(string emailId, params string[] columns);

    List<Contact> GetActiveContactsByNPN(string npnNumber, params string[] columns);

    List<Contact> GetActiveContactsById(Guid contactId, params string[] columns);

    Contact GetContactByRegEdProfileId(Guid regEdProfileId, params string[] columns);
}
public class ContactData(IXrmContext context) : IContactData
{


    private readonly IXrmContext _context = context;
    private readonly IHslLogger _logger = context.Logger;
   
    public List<Contact>? GetActiveContactsByEmail(string emailId, params string[] columns)
    {
        _logger.LogTrace("Columns :  :: " + columns);
        using var scope = _logger.BeginMethodScope();

        var fetchXml = $@"
        <fetch>
            <entity name='{Contact.EntityLogicalName}'>
                <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                <filter type='and'>
                    <condition attribute='{Contact.Fields.EmailAddress1}' operator='eq' value='{emailId}' />
                </filter>
            </entity>
        </fetch>";

        _context.Logger.LogTrace(fetchXml);

        var contactsList = _context.SystemOrgService.Fetch(fetchXml);
        return contactsList?.Entities?.Count > 0 ? contactsList.ToEntitiesList<Contact>() : null;
    }

    public List<Contact>? GetActiveContactsByNPN(string npnNumber, params string[] columns)
    {
        using var scope = _logger.BeginMethodScope();

        var fetchXml = $@"
        <fetch>
            <entity name='{Contact.EntityLogicalName}'>
                <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                <filter type='and'>
                    <condition attribute='{Contact.Fields.ER_NPn}' operator='eq' value='{npnNumber}' />
                </filter>
            </entity>
        </fetch>";

        _context.Logger.LogTrace(fetchXml);

        var contactsList = _context.SystemOrgService.Fetch(fetchXml);
        return contactsList?.Entities?.Count > 0 ? contactsList.ToEntitiesList<Contact>() : null;
    }

    public List<Contact>? GetActiveContactsById(Guid contactId, params string[] columns)
    {
        using var scope = _logger.BeginMethodScope();

        var fetchXml = $@"
        <fetch>
            <entity name='{Contact.EntityLogicalName}'>
                <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                <filter type='and'>
                    <condition attribute='{Contact.Fields.Id}' operator='eq' value='{contactId}' />
                </filter>
            </entity>
        </fetch>";

        _context.Logger.LogTrace(fetchXml);
        var contactsList = _context.SystemOrgService.Fetch(fetchXml);
        return contactsList?.Entities?.Count > 0 ? contactsList.ToEntitiesList<Contact>() : null;

    }

    /// <summary>
    /// This method used to get Contact associated with RegEdProfileId
    /// </summary>
    /// <param name="regEdProfileId"></param>
    /// <param name="columns"></param>
    /// <returns></returns>
    public Contact GetContactByRegEdProfileId(Guid regEdProfileId, params string[] columns)
    {
        _logger.LogTrace("Columns :  :: " + columns);
        using var scope = _logger.BeginMethodScope();

        var fetchXml = $@"
        <fetch>
            <entity name='{Contact.EntityLogicalName}'>
                <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                <filter type='and'>
                    <condition attribute='{Contact.Fields.ER_RegEDProfileId}' operator='eq' value='{regEdProfileId}' />
                </filter>
            </entity>
        </fetch>";

        _context.Logger.LogTrace(fetchXml);

        var contactsList = _context.SystemOrgService.Fetch(fetchXml);
        return contactsList.ToEntitiesList<Contact>().FirstOrDefault();

    }
}


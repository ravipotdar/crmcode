using ER.HS.Plugins.BusinessLogic.Data;
using Microsoft.Xrm.Sdk;
using System.Security.Cryptography.Pkcs;

namespace ER.HS.Plugins.BusinessLogic.Lead;

public interface ILeadLogic
{
    void UpdateEmailNPNAndPrimaryContactOnLead(Dataverse.Model.Lead leadEntityTarget, Dataverse.Model.Lead leadEntityPostImage);

    void PopulateParentContactIdOnLead(Dataverse.Model.Lead leadEntityTarget);
    public void PopulateExistingAccountOnLead(Dataverse.Model.Lead leadEntity);

}
public class LeadLogic(IXrmContext context) : ILeadLogic
{
    private readonly IXrmContext _context = context;
    private readonly IHslLogger _logger = context.Logger;

    public void PopulateExistingAccountOnLead(Dataverse.Model.Lead leadEntity)
    {
        if (leadEntity.Contains(Dataverse.Model.Lead.Fields.ParentContactId))
        {
            AccountData accountInfo = new AccountData(_context);
            var accounts = accountInfo.GetActiveAccountByContact(leadEntity.ParentContactId.Id, Account.Fields.AccountId);
            if (accounts?.Any() == true)
            {
                leadEntity[Dataverse.Model.Lead.Fields.ParentAccountId] = accounts.First().ToEntityReference();
            }
        }
    }


    /// <summary>
    /// PopulateParentContactIdOnLead - is responsible for populating the Prmary Contact on Lead Entitiy on Pre Create
    /// </summary>
    /// <param name="leadEntityTarget"></param>
    public void PopulateParentContactIdOnLead(Dataverse.Model.Lead leadEntityTarget)
    {
        if (leadEntityTarget.Contains(Dataverse.Model.Lead.Fields.ParentContactId) &&
            !leadEntityTarget.Contains(Dataverse.Model.Lead.Fields.EmailAddress1))
        {
            leadEntityTarget.ER_RelationshipTypeCodeEnum = ER_RelationshipType.Existing;
        }
        else if (leadEntityTarget.Contains(Dataverse.Model.Lead.Fields.ParentContactId) &&
                leadEntityTarget.Contains(Dataverse.Model.Lead.Fields.EmailAddress1))
        {
            leadEntityTarget.ER_RelationshipTypeCodeEnum = ER_RelationshipType.Existing;
        }
        else if (!leadEntityTarget.Contains(Dataverse.Model.Lead.Fields.ParentContactId) &&
                 leadEntityTarget.Contains(Dataverse.Model.Lead.Fields.EmailAddress1))
        {
            _context.Logger.LogTrace("Inside Email block from logger info");
            var contactData = new ContactData(_context);
            var contacts = contactData.GetActiveContactsByEmail(leadEntityTarget.EmailAddress1, Contact.Fields.ContactId);
            if (contacts?.Any() == true)
            {
                var contact = contacts.First();
                leadEntityTarget[Dataverse.Model.Lead.Fields.ParentContactId] = contact.ToEntityReference();
                leadEntityTarget[Dataverse.Model.Lead.Fields.ER_RelationshipTypeCode] = new OptionSetValue((int)ER_RelationshipType.Existing);
            }
            else
            {
                leadEntityTarget.ER_RelationshipTypeCodeEnum = ER_RelationshipType.New;
            }
        }
        else if (!leadEntityTarget.Contains(Dataverse.Model.Lead.Fields.ParentContactId) &&
                 !leadEntityTarget.Contains(Dataverse.Model.Lead.Fields.EmailAddress1) &&
                  leadEntityTarget.Contains(Dataverse.Model.Lead.Fields.ER_NPnNumber))
        {
            _context.Logger.LogTrace("Inside NPN block");
            var contactData = new ContactData(_context);
            var contacts = contactData.GetActiveContactsByNPN(leadEntityTarget.ER_NPnNumber, Contact.Fields.ContactId,
                                                                                                Contact.Fields.ParentCustomerId);
            if (contacts?.Any() == true)
            {
                var contact = contacts.First();
                leadEntityTarget[Dataverse.Model.Lead.Fields.ParentContactId] = contact.ToEntityReference();
                leadEntityTarget.ER_RelationshipTypeCodeEnum = ER_RelationshipType.Existing;
            }
            else
            {
                leadEntityTarget.ER_RelationshipTypeCodeEnum = ER_RelationshipType.New;
            }

        }
        else
        {
            leadEntityTarget.ER_RelationshipTypeCodeEnum = ER_RelationshipType.New;
        }
    }

    /// <summary>
    /// UpdateEmailNPNAndPrimaryContactOnLead is responsible for handling logic on update of primary contact, email and npn number on lead.
    /// On Update of Email.Primary Contact or NPN Number - this will take care of updating contact information and Account information on lead
    /// </summary>
    /// <param name="leadEntityTarget"></param>
    /// <param name="leadEntityPostImage"></param>
    public void UpdateEmailNPNAndPrimaryContactOnLead(Dataverse.Model.Lead leadEntityTarget, Dataverse.Model.Lead leadEntityPostImage)
    {
        if (leadEntityTarget.Contains(Dataverse.Model.Lead.Fields.EmailAddress1))
        {
            _logger.LogTrace("Inside Email block from logger info");

            ContactData contactInfo = new ContactData(_context);
            var contacts = contactInfo.GetActiveContactsByEmail(leadEntityPostImage.EmailAddress1,
                                                        Contact.Fields.ContactId, Dataverse.Model.Contact.Fields.ParentCustomerId);
            if (contacts?.Any() == true)
            {
                var contact = contacts.First();
                Entity updateLead = new Entity();
                updateLead.Id = leadEntityTarget.Id;
                updateLead.LogicalName = leadEntityPostImage.LogicalName;
                updateLead[Dataverse.Model.Lead.Fields.ParentContactId] = contact.ToEntityReference();
                updateLead[Dataverse.Model.Lead.Fields.ER_RelationshipTypeCode] = new OptionSetValue((int)ER_RelationshipType.Existing);

                if (contact.ParentCustomerId != null)
                    updateLead[Dataverse.Model.Lead.Fields.ParentAccountId] = new EntityReference(Dataverse.Model.Account.EntityLogicalName,
                                                                            contact.ParentCustomerId.Id);
                if (contact.ER_NPn != null)
                    updateLead[Dataverse.Model.Lead.Fields.ER_NPnNumber] = contact.ER_NPn;

                _context.SystemOrgService.Update(updateLead);
            }
        }

        else if (leadEntityTarget.Contains(Dataverse.Model.Lead.Fields.ER_NPnNumber))
        {
            _logger.LogTrace("Inside NPN block");

            ContactData contactInfo = new ContactData(_context);
            var contacts = contactInfo.GetActiveContactsByNPN(leadEntityPostImage.ER_NPnNumber, Dataverse.Model.Contact.Fields.ContactId,
                                                        Dataverse.Model.Contact.Fields.ParentCustomerId, Dataverse.Model.Contact.Fields.ER_NPn);
            if (contacts?.Any() == true)
            {
                var contact = contacts.First();
                Entity updateLead = new Entity();
                updateLead.Id = leadEntityTarget.Id;
                updateLead.LogicalName = leadEntityPostImage.LogicalName;
                updateLead[Dataverse.Model.Lead.Fields.ER_RelationshipTypeCode] = new OptionSetValue((int)ER_RelationshipType.Existing);

                if (contact.ParentCustomerId != null)
                    updateLead[Dataverse.Model.Lead.Fields.ParentAccountId] = new EntityReference(Dataverse.Model.Account.EntityLogicalName,
                                                                            contact.ParentCustomerId.Id);
                if (contact.EmailAddress1 != null)
                    updateLead[Dataverse.Model.Lead.Fields.EmailAddress1] = contact.EmailAddress1;

                updateLead[Dataverse.Model.Lead.Fields.ParentContactId] = contact.ToEntityReference();

                _context.SystemOrgService.Update(updateLead);
            }
        }

        else if (leadEntityTarget.Contains(Dataverse.Model.Lead.Fields.ParentContactId))
        {
            _logger.LogTrace("Inside Account block");
            ContactData contactInfo = new ContactData(_context);
            if (leadEntityPostImage.Contains(Dataverse.Model.Lead.Fields.ParentContactId))
            {
                var contacts = contactInfo.GetActiveContactsById(leadEntityPostImage.ParentContactId.Id,
                                                    Contact.Fields.ParentCustomerId, Contact.Fields.EmailAddress1,
                                                    Contact.Fields.ER_NPn);
                if (contacts?.Any() == true)
                {
                    var contact = contacts.First();
                    Entity updateLead = new Entity();
                    updateLead.Id = leadEntityTarget.Id;
                    updateLead.LogicalName = leadEntityPostImage.LogicalName;
                    updateLead[Dataverse.Model.Lead.Fields.ER_RelationshipTypeCode] = new OptionSetValue((int)ER_RelationshipType.Existing);

                    if (contact.ParentCustomerId != null)
                        updateLead[Dataverse.Model.Lead.Fields.ParentAccountId] = new EntityReference(Dataverse.Model.Account.EntityLogicalName,
                                                                                contact.ParentCustomerId.Id);
                    if (contact.EmailAddress1 != null)
                        updateLead[Dataverse.Model.Lead.Fields.EmailAddress1] = contact.EmailAddress1;

                    if (contact.ER_NPn != null)
                        updateLead[Dataverse.Model.Lead.Fields.ER_NPnNumber] = contact.ER_NPn;

                    _context.SystemOrgService.Update(updateLead);
                }
            }
            else
            {
                Entity updateLead = new Entity();
                updateLead.Id = leadEntityTarget.Id;
                updateLead.LogicalName = leadEntityPostImage.LogicalName;
                updateLead[Dataverse.Model.Lead.Fields.ER_RelationshipTypeCode] = null;
                updateLead[Dataverse.Model.Lead.Fields.ParentAccountId] = null;
                updateLead[Dataverse.Model.Lead.Fields.EmailAddress1] = null;
                updateLead[Dataverse.Model.Lead.Fields.ER_NPnNumber] = null;
                updateLead[Dataverse.Model.Lead.Fields.ER_RelationshipTypeCode] = new OptionSetValue((int)ER_RelationshipType.New);

                _context.SystemOrgService.Update(updateLead);
            }
        }
        else
        {
            return;
        }

    }

}
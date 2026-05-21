using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.Remoting.Contexts;
using System.Text;
using System.Threading.Tasks;
using System.Xml.Linq;
using ER.HS.Dataverse.Model;
using ER.HS.Plugins.BusinessLogic.Common;
using ER.HS.Plugins.BusinessLogic.Data;
using Microsoft.Crm.Sdk;
using Microsoft.Xrm.Sdk;

namespace ER.HS.Plugins.BusinessLogic.Services
{
    public interface IEmailLogic
    {
        void CreateCase(Email target, Email PostImage, EmailUnsecureConfigSettings emailUnsecureConfigSettings, string message);
    }

    public class EmailLogic(IXrmContext context) : IEmailLogic
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;

        public void CreateCase(Email target,Email PostImage, EmailUnsecureConfigSettings emailUnsecureConfigSettings, string message)
        {
            _logger.LogTrace("Inside Email - CreateCase block");
            using var scope = _logger.BeginMethodScope();
            var email = message.IsCreate() ? target : PostImage;
             
            if (
                email.RegardingObjectId == null //Is Regarding is null
                && !string.IsNullOrEmpty(email.Subject)
                && email.Subject.ToLower().Contains(emailUnsecureConfigSettings.PhishingEmailSubject.ToLower()) == false 
                && email.DirectionCode == false //incoming
                )
            {
                EntityReference parentAccount = null;
                int accountype = 0;
                //If the ToReceipient is Queue
                var queue = GetToRecepient(email.Id, (int)ActivityParty_ParticipationTypeMask.ToRecipient);
                var senderAsContact = GetSender(email.Id, (int)ActivityParty_ParticipationTypeMask.Sender,emailUnsecureConfigSettings, out bool isValidFrom);
                if (queue != null && isValidFrom)
                {
                    //Check If Sender is Resolved Contact
                    if (senderAsContact != null)
                    {
                        //Check If Sender Resolved Contact has Parent Account and its Type
                        var account = GetRelatedAccount(senderAsContact.Id);
                        if (account != null)
                        {
                            parentAccount = new EntityReference(Account.EntityLogicalName, account.Id);
                            accountype = account.ER_AccountTypeChoice?.Value ?? 0;
                        }
                    }

                    Entity incident = new Entity(Incident.EntityLogicalName);
                    incident[Incident.Fields.Title] = email.Subject;
                    incident[Incident.Fields.ER_BranchCode] = ER_Branch.EmersonRogers.ToOptionSetValue(); //51:Emerson roger 
                    incident[Incident.Fields.CaseOriginCode] = Incident_CaseOriginCode.Email.ToOptionSetValue(); //2:Email 
                    incident[Incident.Fields.ER_OriginatingEmailQueue] = new EntityReference(Queue.EntityLogicalName, queue.Id);
                    incident[Incident.Fields.ER_CustomerContactId] = senderAsContact != null ? new EntityReference(Contact.EntityLogicalName, senderAsContact.Id) : null;
                    incident[Incident.Fields.SubjectId] = queue.ER_DefaultSubjectId;
                    incident[Incident.Fields.ER_TerritoryId] = queue.ER_RegionId;
                    incident[Incident.Fields.ER_State] = queue.ER_StateId;
                    incident[Incident.Fields.ER_OfficeId] = queue.ER_OfficeId;

                    if (accountype == (int)ER_AccountType.EmployerGroup || accountype == (int)ER_AccountType.Individual || accountype == (int)ER_AccountType.Medicare)
                    {
                        //set er_groupindividualid
                        incident[Incident.Fields.ER_GroupIndividualId] = parentAccount;
                    }
                    else if (accountype == (int)ER_AccountType.Agency || accountype == (int)ER_AccountType.AgencyLocation)
                    {
                        //set er_agencyid
                        incident[Incident.Fields.ER_AgencyId] = parentAccount;
                    }
                    else if (accountype == (int)ER_AccountType.Carrier)
                    {
                        //er_insurancecarrierid
                        incident[Incident.Fields.ER_InsuranceCarrierId] = parentAccount;
                    }
                    else if (accountype == (int)ER_AccountType.Association)
                    {
                        //er_Associationid
                        incident[Incident.Fields.ER_AssociationId] = parentAccount;
                    }
                    else {
                        //If any other account type exists, the consider NO ACCOUNT SELECTED as default customer
                        parentAccount = null;
                    }

                    //This is system required field.
                    incident[Incident.Fields.CustomerId] = parentAccount == null ? new EntityReference(Account.EntityLogicalName, new Guid(emailUnsecureConfigSettings.DefaultCaseAccountId)) : parentAccount;
                    Guid incidentId = _context.SystemOrgService.Create(incident);

                    //Update Email with Case as Regarding
                    Entity emailToUpdate = new Entity(Email.EntityLogicalName, email.Id);
                    emailToUpdate[Email.Fields.RegardingObjectId] = new EntityReference(Incident.EntityLogicalName, incidentId);
                    _context.SystemOrgService.Update(emailToUpdate);
                }
            }
        }

        /// <summary>
        /// Get To Recepient
        /// </summary>
        /// <param name="activityId"></param>
        /// <param name="type"></param>
        /// <returns></returns>
        private Queue GetToRecepient(Guid activityId, int type)
        {
            _logger.LogTrace("Inside Email - GetToRecepient block");
            using var scope = _logger.BeginMethodScope();

            ActivityPartyData queueActivityPartyData = new ActivityPartyData(_context);
            var partyToAsQueue = queueActivityPartyData.GetActivityPartyQueueByActivityIdAndType(activityId, type, ActivityParty.Fields.ActivityPartyId, ActivityParty.Fields.ActivityId,
                ActivityParty.Fields.AddressUsed, ActivityParty.Fields.ParticipationTypeMask, ActivityParty.Fields.PartyId, ActivityParty.Fields.PartyIdName);//2: To
            _logger.LogTrace("Inside Email - GetToRecepient block - Retrieved activityParty ");

            QueueData queueData = new QueueData(_context);
            if (partyToAsQueue?.PartyId != null && string.Equals(partyToAsQueue.PartyId.LogicalName, "queue", StringComparison.OrdinalIgnoreCase))//Resolved Queue with Email
            {
                _logger.LogTrace($"Inside Email - GetToRecepient block - activityParty PartyId As Queue, Retrieve Queue By Id {partyToAsQueue.PartyId.Id}");
                return queueData.GetQueueById(partyToAsQueue.PartyId.Id, Queue.Fields.ER_DefaultSubjectId, Queue.Fields.ER_OfficeId, Queue.Fields.ER_RegionId, Queue.Fields.ER_StateId, Queue.Fields.QueueId);
            }
            else {
                //UnResolved Queue with Email
                ActivityPartyData activityPartyData = new ActivityPartyData(_context);
                var partyToReceipient = activityPartyData.GetActivityPartyByActivityIdAndType(activityId, type, ActivityParty.Fields.ActivityPartyId, ActivityParty.Fields.ActivityId,
                    ActivityParty.Fields.AddressUsed, ActivityParty.Fields.ParticipationTypeMask, ActivityParty.Fields.PartyId, ActivityParty.Fields.PartyIdName);//2: To
                if (!string.IsNullOrEmpty(partyToReceipient?.AddressUsed)) //UnResolved Queue with Email
                {
                    _logger.LogTrace($"Inside Email - GetToRecepient block - activityParty Email Address As Queue, Retrieve Queue By Email {partyToReceipient.AddressUsed}");
                    return queueData.GetQueueByEmailAddress(partyToReceipient.AddressUsed, Queue.Fields.ER_DefaultSubjectId, Queue.Fields.ER_OfficeId, Queue.Fields.ER_RegionId, Queue.Fields.ER_StateId, Queue.Fields.QueueId);
                }
            }

            return null;
        }

        /// <summary>
        /// Get Sender and valid if it not related to "IT" email
        /// </summary>
        /// <param name="activityId"></param>
        /// <param name="type"></param>
        /// <param name="isValid"></param>
        /// <returns></returns>
        private EntityReference GetSender(Guid activityId, int type,EmailUnsecureConfigSettings emailUnsecureConfigSettings, out bool isValid)
        {
            _logger.LogTrace("Inside Email - GetSender block");
            using var scope = _logger.BeginMethodScope();

            ActivityPartyData activityPartyData = new ActivityPartyData(_context);
            var party = activityPartyData.GetActivityPartyByActivityIdAndType(activityId, type, ActivityParty.Fields.ActivityPartyId, ActivityParty.Fields.ActivityId,
                ActivityParty.Fields.AddressUsed, ActivityParty.Fields.ParticipationTypeMask, ActivityParty.Fields.PartyId, ActivityParty.Fields.PartyIdName);//1: sender

            isValid = !string.Equals(party.AddressUsed, emailUnsecureConfigSettings.ITEmailAddress, StringComparison.OrdinalIgnoreCase);  
            _logger.LogTrace($"Inside Email - GetSender block isValid={isValid}");

            if (party.PartyId != null && party.PartyId.LogicalName == "contact")
            {
                _logger.LogTrace($"Inside Email - GetSender block party.PartyId.LogicalName={party.PartyId.LogicalName}");
                return party.PartyId;
            }
            return null;
        }

        private Account GetRelatedAccount(Guid contactId)
        {
            _logger.LogTrace("Inside Email - GetRelatedAccount block");
            using var scope = _logger.BeginMethodScope();
            ContactData contactData = new ContactData(_context);

            var contact = contactData.GetActiveContactsById(contactId, Contact.Fields.ParentCustomerId);
            if (contact != null && contact.Count > 0 && contact.FirstOrDefault().ParentCustomerId != null)
            {
                _logger.LogTrace("Inside Email - GetRelatedAccount block - Account Found.");
                AccountData accountData = new AccountData(_context);
                var account = accountData.GetAccountById(contact.FirstOrDefault().ParentCustomerId.Id, Account.Fields.AccountId, Account.Fields.ER_AccountTypeChoice);
                return account;
            }
            return null;
        }

    }
}

using ER.HS.Plugins.BusinessLogic.Common;
using ER.HS.Plugins.BusinessLogic.Data;
using Hsl.Logging;
using Microsoft.Crm.Sdk.Messages;
using Microsoft.Extensions.Logging;
using Microsoft.SqlServer.Server;
using Microsoft.Xrm.Sdk;
using System;
using System.Collections.Generic;
using System.Data.SqlTypes;
using System.IdentityModel;
using System.Net.NetworkInformation;
using System.ServiceModel.Channels;
using System.Text.RegularExpressions;
using System.Web.UI.WebControls;
using System.Xml.Linq;

namespace ER.HS.Plugins.BusinessLogic.Services
{
    public interface IContactLogic
    {
        void CreateUpdateRegEdProfile(ITargetItem<Contact> target, string message);
    }

    public class ContactLogic(IXrmContext context) : IContactLogic
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;

        /// <summary>
        /// Associate existing RegEd Profile or Create new RegEd profile to Contact.
        /// </summary>
        /// <param name="target">Current target</param>
        /// <param name="message">Plugin Message - Create/Update</param>
        public void CreateUpdateRegEdProfile(ITargetItem<Contact> target, string message)
        {
            _logger.LogTrace("Inside Contact - CreateUpdateRegEdProfile block");
            using var scope = _logger.BeginMethodScope();
            var accountLogic = new AccountLogic(_context);

            var contactEntity = target.Input;
            var contactPreImage = target.PreImage;

            var ssn = (contactEntity.HsL_SSn ?? contactPreImage?.HsL_SSn)?.ToStrippedSSN();
            var npn = contactEntity.ER_NPn ?? contactPreImage?.ER_NPn;
            var regEdProfile = contactEntity.ER_RegEDProfileId ?? contactPreImage?.ER_RegEDProfileId;
            var firstName = contactEntity.FirstName ?? contactPreImage?.FirstName;
            var lastName = contactEntity.LastName ?? contactPreImage?.LastName;
            var email = contactEntity.EmailAddress1 ?? contactPreImage?.EmailAddress1;

            //SSN or NPN changed
            var isSSNChanged = regEdProfile != null
                && contactEntity.Contains(Contact.Fields.HsL_SSn)
                  && !string.Equals(contactEntity.HsL_SSn, contactPreImage?.HsL_SSn, StringComparison.OrdinalIgnoreCase)
                && message.IsUpdate();
            var isNPNChanged = regEdProfile != null
                 && contactEntity.Contains(Contact.Fields.ER_NPn)
                && !string.Equals(contactEntity.ER_NPn, contactPreImage?.ER_NPn, StringComparison.OrdinalIgnoreCase)
                && message.IsUpdate();

            _logger.LogTrace($"isSSNChanged-{isSSNChanged}, isNPNChanged-{isNPNChanged}.");
            //Create/Update or Set the existing RegEd Profile on account if valid data exists.
            if (isValidToCreateProfile(contactEntity, contactPreImage) && (regEdProfile == null || isSSNChanged || isNPNChanged))
            {
                var ProfileType = ER_RegEDProfileType.Individual;
                _logger.LogTrace($"message-{message},ProfileType - {ProfileType}");

                //If SSN/NPN has Changed.
                if (isSSNChanged || isNPNChanged)
                {
                    _logger.LogTrace($"Contact SSN or NPN has changed.");
                    //Find out if any Appointment/license exists or not. Then only update the existing RegEd Profile Record to set new SSN and NPN
                    if (!IsAppointmentOrLiceseExists(regEdProfile.Id) && !accountLogic.IsRegEdProfileExistsOnAccountContact(regEdProfile.Id))
                    {
                        //update the current with new SSN/NPN
                        _logger.LogTrace($"SSN/NPN Change - Update current Profile - {regEdProfile.Id}.");
                        var existingRegEdProfile = GetExistingRegEdProfile(ssn, ProfileType);

                        if (existingRegEdProfile == null)
                        {
                            _logger.LogTrace($"new TIN is not used on any other profile, Update Profile with new TIN");
                            // new TIN is not used on any other profile, Update Profile with new TIN
                            UpdateRegEdProfile(regEdProfile.Id, ssn, npn);
                        }
                        else
                        {
                            _logger.LogTrace($"If TIN on used on another profile, link account to existing Profile ");
                            //If TIN on used on another profile, link account to existing Profile 
                            SetRegEdProfileOnContact(contactEntity.Id, existingRegEdProfile.Id);
                        }
                    }
                    else  // If RegEd Profile is shared,
                    {
                        //Check if able to get any existing RegEdProfile by new SSN
                        var newRegEdProfile = GetExistingRegEdProfile(ssn, ProfileType);
                        _logger.LogTrace($" If RegEd Profile is shared - Check if able to get any existing RegEdProfile by new SSN");
                        if (newRegEdProfile == null)
                        {
                            _logger.LogTrace($"then create a new profile");
                            // then create a new profile
                            _logger.LogTrace($"Create new Profile - on SSN/NPN change.");
                            Guid newRegEdProfielId = CreateProfile(ssn, npn, firstName, lastName, email, ProfileType);
                            _logger.LogTrace($"Profile Created - on SSN/NPN change.");
                            //update the existing with new SSN/NPN
                            SetRegEdProfileOnContact(contactEntity.Id, newRegEdProfielId);
                        }
                        else
                        {
                            _logger.LogTrace($"if existing RegEd profile with TIN, link account to existing profile");
                            // if existing RegEd profile with TIN, link account to existing profile
                            SetRegEdProfileOnContact(contactEntity.Id, newRegEdProfile.Id);
                            _logger.LogTrace($"Contact SSN/NPN Change - Found existing Profile - {newRegEdProfile.Id}.");
                        }
                    }
                }
                else
                {
                    _logger.LogTrace($"If No RegEd profile exists agaist the curent contact, then create it or associate the exisiting which able to match with SSN.");
                    //If No RegEd profile exists agaist the curent contact, then create it or associate the exisiting which able to match with SSN.
                    //Try to fetch the RegEd Profile having SSN and Profile Type
                    var existingRegEdProfile = GetExistingRegEdProfile(ssn, ProfileType);
                    if (existingRegEdProfile != null)
                    {
                        _logger.LogTrace($"Found existing Profile.");
                        SetRegEdProfileOnContact(contactEntity.Id, existingRegEdProfile.Id);
                    }
                    else
                    {
                        _logger.LogTrace($"Create new Profile.If SSN/NPN has not Changed and existingRegEdProfile not found");
                        Guid newRegEdProfielId = CreateProfile(ssn, npn, firstName,  lastName,  email, ProfileType);
                        SetRegEdProfileOnContact(contactEntity.Id, newRegEdProfielId);
                    }
                }
            }

            if (message.IsUpdate() && !string.IsNullOrWhiteSpace(firstName) && !string.IsNullOrWhiteSpace(lastName) && !string.IsNullOrWhiteSpace(email))
            {
                _logger.LogTrace("Create RegEd profile for account");
                AccountData accountData = new AccountData(_context);

                List<Account> accounts = accountData.GetAccountsByPrimaryContact(contactEntity.Id, new string[] { Account.Fields.PrimaryContactId, Account.Fields.ER_AccountTypeChoice, Account.Fields.ER_AgeNcYnPn, Account.Fields.ER_AccountTypeChoice, Account.Fields.ER_TintypeCode, Account.Fields.ER_TinNumber, Account.Fields.ER_RegEDProfileId, Account.Fields.Name });

                _logger.LogTrace($"Accounts count {accounts?.Count}");
                if (accounts?.Count > 0)
                {
                    foreach (var item in accounts)
                    {
                        accountLogic.CreateUpdateRegEdProfile(null, message, item);
                    }
                }
            }
        }

        private Guid CreateProfile(string? ssn, string? npn, string firstName, string lastName, string email, ER_RegEDProfileType ProfileType)
        {
            using var scope = _logger.BeginMethodScope();
            Entity newRegEdProfile = new Entity(ER_RegEDProfile.EntityLogicalName);
            newRegEdProfile[ER_RegEDProfile.Fields.ER_Name] = string.Concat(firstName, " ", lastName);
            newRegEdProfile[ER_RegEDProfile.Fields.ER_Tin] = ssn;
            newRegEdProfile[ER_RegEDProfile.Fields.ER_ProfileTypeChoice] = ProfileType.ToOptionSetValue();
            newRegEdProfile[ER_RegEDProfile.Fields.ER_NPn] = npn;
            newRegEdProfile[ER_RegEDProfile.Fields.StateCode] = ER_RegEDProfileState.Active.ToOptionSetValue();
            newRegEdProfile[ER_RegEDProfile.Fields.StatusCode] = ER_RegEDProfile_StatusCode.PendingNew.ToOptionSetValue();
            newRegEdProfile[ER_RegEDProfile.Fields.ER_FirstName] = firstName;
            newRegEdProfile[ER_RegEDProfile.Fields.ER_LastName] = lastName;
            newRegEdProfile[ER_RegEDProfile.Fields.ER_Email] = email;
            return _context.SystemOrgService.Create(newRegEdProfile);
        }

        private bool isValidToCreateProfile(Contact contactEntity, Contact contactPreImage)
        {
            using var scope = _logger.BeginMethodScope();
            var ssn = contactEntity.HsL_SSn ?? contactPreImage?.HsL_SSn;
            _logger.LogTrace($"Original SSN -{ssn}");
            ssn = ssn?.ToStrippedSSN();
            var npn = contactEntity.ER_NPn ?? contactPreImage?.ER_NPn;
            var regEdProfile = contactEntity.ER_RegEDProfileId ?? contactPreImage?.ER_RegEDProfileId;
            var firstName = contactEntity.FirstName ?? contactPreImage?.FirstName;
            var lastName = contactEntity.LastName ?? contactPreImage?.LastName;
            var email = contactEntity.EmailAddress1 ?? contactPreImage?.EmailAddress1;

            _logger.LogTrace($"ssn - {ssn}, " +
                $"npn-{npn}, " +
                 $"firstname-{firstName}, " +
                  $"lastName-{lastName}, " +
                   $"email-{email}, " +
                $"regEdProfile-{regEdProfile != null}.");
            return (!string.IsNullOrWhiteSpace(firstName)
                && !string.IsNullOrWhiteSpace(lastName)
                && !string.IsNullOrWhiteSpace(email)
                && !string.IsNullOrWhiteSpace(ssn)
                && !string.IsNullOrWhiteSpace(npn)
               );
        }

        private bool IsAppointmentOrLiceseExists(Guid regedProfileId)
        {
            using var scope = _logger.BeginMethodScope();
            var carrierAppointmentData = new CarrierAppointmentData(_context);
            int appointmentCount = carrierAppointmentData.GetCarrierAppointmentCountByRegEdId(regedProfileId);
            _logger.LogTrace($"appointmentCount > 0-{appointmentCount > 0}");
            if (appointmentCount > 0)
            {
                return true;
            }
            else
            {
                var brokerLicenseData = new BrokerLicenseData(_context);
                int licenseCount = brokerLicenseData.GetBrokerLicensesCountByRegEdId(regedProfileId);
                _logger.LogTrace($"licenseCount > 0-{licenseCount > 0}");
                return licenseCount > 0;
            }
        }

        private void UpdateRegEdProfile(Guid regEdProfileId, string ssn, string npn)
        {
            using var scope = _logger.BeginMethodScope();
            Entity regEdProfile = new Entity(ER_RegEDProfile.EntityLogicalName, regEdProfileId);
            regEdProfile[Dataverse.Model.ER_RegEDProfile.Fields.ER_Tin] = ssn;
            regEdProfile[Dataverse.Model.ER_RegEDProfile.Fields.ER_NPn] = npn;
            _context.SystemOrgService.Update(regEdProfile);
        }

        private void SetRegEdProfileOnContact(Guid contactId, Guid? regEdProfileId)
        {
            using var scope = _logger.BeginMethodScope();
            Entity contact = new Entity(Contact.EntityLogicalName, contactId);
            contact[Dataverse.Model.Contact.Fields.ER_RegEDProfileId] = regEdProfileId.HasValue ? regEdProfileId.ToEntityReference(ER_RegEDProfile.EntityLogicalName) : null;
            _context.SystemOrgService.Update(contact);
        }

        private ER_RegEDProfile GetExistingRegEdProfile(string ssn, ER_RegEDProfileType profileType)
        {
            using var scope = _logger.BeginMethodScope();
            var regEdProfileData = new RegEdProfileData(_context);
            var regEdProfiles = regEdProfileData.GetRegEdProfileBySSN(ssn, (int)profileType, ER_RegEDProfile.Fields.ER_Name, ER_RegEDProfile.Fields.StateCode);
            if (regEdProfiles?.Count > 0)
            {
                var regEdProfile = regEdProfiles.First();
                if (regEdProfile.StateCode.Value == (int)ER_RegEDProfileState.Inactive) 
                {
                    _logger.LogTrace($"Profile - {regEdProfile.Id} is Inactive.");
                    Entity updateProfile = new Entity(ER_RegEDProfile.EntityLogicalName, regEdProfile.Id);
                    updateProfile[ER_RegEDProfile.Fields.StateCode] = ER_RegEDProfileState.Active.ToOptionSetValue(); 
                    updateProfile[ER_RegEDProfile.Fields.StatusCode] = ER_RegEDProfile_StatusCode.PendingNew.ToOptionSetValue(); 
                    _context.SystemOrgService.Update(updateProfile);
                }
                return regEdProfile;
            }
            return null;
        }

        /// <summary>
        /// Contact record is created and is related to an Employer Group Account AND Contact is related to a Lead coming from Rating Hub.
        /// Condition - If the Last Name of the Contact is the same as the name of the Employer Group Name
        /// Action - Deactivate the Contact record
        /// </summary>
        /// <param name="target"></param>
        /// <param name="isRemovePrimaryContact"></param>
        public void DeActivateContactOnLeadQualifyFromRatingHub(ITargetItem<Contact> target,Boolean isRemovePrimaryContact)
        {
            try
            {
                var contactEntity = !isRemovePrimaryContact ? target.Input : target.PreImage;

                if (contactEntity?.OriginatingLeadId is not null && contactEntity.ParentCustomerId is not null)
                {
                    var account = new AccountData(_context);
                    var accountRecord = account.GetAccountById(contactEntity.ParentCustomerId.Id, new string[] { Account.Fields.AccountId, Account.Fields.ER_AccountTypeChoice, Account.Fields.PrimaryContactId });
                    var lead = new LeadData(_context);
                    var leadRecord = lead.GetLeadById(contactEntity.OriginatingLeadId.Id, [Dataverse.Model.Lead.Fields.ER_RatingHubQuoteId, Dataverse.Model.Lead.Fields.CompanyName]);

                    bool isRatingHubLead = leadRecord?.ER_RatingHubQuoteId != null;
                    bool isEmployerGroup = accountRecord?.ER_AccountTypeChoice?.Value == (int)ER_AccountType.EmployerGroup;
                    var companyName = leadRecord?.CompanyName ?? string.Empty;
                   
                    _logger.LogInfo("-> isRatingHubLead : " + isRatingHubLead + " -> isEmployerGroup : " + isEmployerGroup + " -> companyName : " + companyName + " -> LastName : " + contactEntity.LastName);

                    if (isRatingHubLead && isEmployerGroup && companyName.Equals(contactEntity.LastName) && !isRemovePrimaryContact)
                    {
                        Entity contact = new Entity(Contact.EntityLogicalName, contactEntity.Id);
                        contact[Contact.Fields.StateCode] = new OptionSetValue((int)ContactState.Inactive);
                        contact[Contact.Fields.StatusCode] = new OptionSetValue((int)Contact_StatusCode.Inactive);
                        _context.SystemOrgService.Update(contact);
                    }

                    /// <summary>
                    /// This piece of code is executed from the PostUpdateAsync event, 
                    /// as accountRecord?.PrimaryContactId is null during the PostCreateSync event.
                    /// </summary>
                    if (isRatingHubLead && isEmployerGroup && companyName.Equals(contactEntity.LastName) && isRemovePrimaryContact)
                    {

                        if (accountRecord?.PrimaryContactId?.Id is not null)
                        {
                            Entity updateAccount = new Entity(Account.EntityLogicalName, contactEntity.ParentCustomerId.Id);
                            updateAccount[Account.Fields.PrimaryContactId] = null;
                            _context.SystemOrgService.Update(updateAccount);
                            _logger.LogInfo("Removed Primary Contact from Account Id :" + contactEntity.ParentCustomerId.Id);

                        }
                    }
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, ex.Message);
            }
        }
    }
}

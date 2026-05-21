using ER.HS.Plugins.BusinessLogic.Common;
using ER.HS.Plugins.BusinessLogic.Data;
using ER.HS.Plugins.BusinessLogic.Lead;
using Hsl.Logging;
using Microsoft.Crm.Sdk.Messages;
using Microsoft.SqlServer.Server;
using Microsoft.Xrm.Sdk;
using System;
using System.Data.SqlTypes;
using System.IdentityModel;
using System.Net.NetworkInformation;
using System.ServiceModel.Channels;
using System.Text.RegularExpressions;
using System.Web.UI.WebControls;

namespace ER.HS.Plugins.BusinessLogic.Services
{
    public interface IAccountLogic
    {
        void CreateUpdateRegEdProfile(ITargetItem<Account> target, string message, Account account);
        void SetFieldsFromLead(ITargetItem<Account> target, string message);
    }

    public class AccountLogic(IXrmContext context) : IAccountLogic
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;

        /// <summary>
        /// When Agency/Agency Location records has TIN or SSN
        /// And NPN
        /// And is er_Agencystage is Prospect, Onboard, New, Developing, Partner, Partner + Cross-sell
        /// ref #148544 
        /// Then look to see if there is a matching er_RegEdProfile(SSN/TIN  & Profile Type)
        /// If Matching
        /// Ensure er_RegEdProfile is active;  statecode =0(active) & statuscode = 3(Active)
        /// add it to the account.er_RegRedProfileId
        /// If No matching
        /// Create er_RegEdProfile with the required fields (see mapping)
        /// Status Code = "NEW"
        /// add new er_RegEdProfile to account.er_RegRedProfileId
        /// </summary>
        /// <param name="target"></param>
        /// <param name="message"></param>
        public void CreateUpdateRegEdProfile(ITargetItem<Account> target, string message, Account account=null)
        {
            //ITargetItem<Account> target
            _logger.LogTrace("Inside Account - CreateUpdateRegEdProfile block");
            using var scope = _logger.BeginMethodScope();

            var acccountEntity = target?.Input ?? account;
            var accountPreImage = target?.PreImage ?? account;

            var ssn = (acccountEntity.ER_TinNumber ?? accountPreImage?.ER_TinNumber)?.ToStrippedSSN();
            var tinType = acccountEntity.ER_TintypeCode?.Value ?? accountPreImage?.ER_TintypeCode?.Value;
            var npn = acccountEntity.ER_AgeNcYnPn ?? accountPreImage?.ER_AgeNcYnPn;
            var primaryContact = acccountEntity.PrimaryContactId ?? accountPreImage?.PrimaryContactId;
            var regEdProfile = acccountEntity.ER_RegEDProfileId ?? accountPreImage?.ER_RegEDProfileId;
            var name = acccountEntity.Name ?? accountPreImage?.Name;

            //SSN or NPN changed
            var isSSNChanged = regEdProfile != null
                && acccountEntity.Contains(Account.Fields.ER_TinNumber)
                && !string.Equals(acccountEntity.ER_TinNumber, accountPreImage?.ER_TinNumber, StringComparison.OrdinalIgnoreCase)
                && message.IsUpdate();
            var isNPNChanged = regEdProfile != null
                 && acccountEntity.Contains(Account.Fields.ER_AgeNcYnPn)
                && !string.Equals(acccountEntity.ER_AgeNcYnPn, accountPreImage?.ER_AgeNcYnPn, StringComparison.OrdinalIgnoreCase)
                && message.IsUpdate();
            //If TIN Type has changed then clear the existing RegEd Profile on account and if all valid data exists create the new RegEdProfile. 
            var isTINTypeChanged = regEdProfile != null
                && acccountEntity.Contains(Account.Fields.ER_TintypeCode)
                && acccountEntity.ER_TintypeCode?.Value != accountPreImage?.ER_TintypeCode?.Value
                && message.IsUpdate();

            _logger.LogTrace($"isSSNChanged-{isSSNChanged}, isNPNChanged-{isNPNChanged}, isTINTypeChanged-{isTINTypeChanged}.");

            //if someone changed the TIN Type. If there valid data exists and user able to set SSN/EIN then it will create/link Profile.
            if (isTINTypeChanged)
            {
                SetRegEdProfileOnAccount(acccountEntity.Id, null);
                _logger.LogTrace($"Clear ER_RegEDProfileId if TIN Type changed.");
            }

            var ProfileType = tinType == (int)ER_TaxIdentificationNumberType.SSN ? ER_RegEDProfileType.Individual : ER_RegEDProfileType.Firm;
            //Get the Contact FirstName LastName and email and mark if first and last name is empty.
            var contact = GetPrimaryContactData(ProfileType, primaryContact);

            //Create/Update or Set the existing RegEd Profile on account if valid data exists.
            if (isValidToCreateProfile(acccountEntity, accountPreImage, contact) && (regEdProfile == null || isTINTypeChanged || isSSNChanged || isNPNChanged))
            {
                _logger.LogTrace($"message-{message},ProfileType - {ProfileType}");

                //If SSN/NPN has Changed.
                if (!isTINTypeChanged && (isSSNChanged || isNPNChanged))
                {
                    _logger.LogTrace($"SSN or NPN has changed.");
                    //Find out if any Appointment/license exists or not. Then only update the existing RegEd Profile Record to set new SSN and NPN
                    //RegEd Profile is not shared with another account/contact                    
                    if (!IsAppointmentOrLiceseExists(regEdProfile.Id) && !IsRegEdProfileExistsOnAccountContact(regEdProfile.Id))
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
                            _logger.LogTrace($"If TIN on used on another profile, link account to existing Profile.");
                            //If TIN on used on another profile, link account to existing Profile 
                            SetRegEdProfileOnAccount(acccountEntity.Id, existingRegEdProfile.Id);
                        }
                    }
                    else  // If RegEd Profile is shared,
                    {
                        //Check if able to get any existing RegEdProfile by new SSN, If no other RegEd profile has new TIN
                        var existingRegEdProfile = GetExistingRegEdProfile(ssn, ProfileType);
                      
                        if (existingRegEdProfile == null)
                        {
                            // then create a new profile
                            _logger.LogTrace($"Create new Profile - on SSN/NPN change.");
                            Guid newRegEdProfielId = CreateProfile(ssn, npn, contact, name, ProfileType);
                            _logger.LogTrace($"Profile Created - on SSN/NPN change.");
                            //update the existing with new SSN/NPN
                            SetRegEdProfileOnAccount(acccountEntity.Id, newRegEdProfielId);
                        }
                        else
                        {
                            // if existing RegEd profile with TIN, link account to existing profile
                            SetRegEdProfileOnAccount(acccountEntity.Id, existingRegEdProfile.Id);
                            _logger.LogTrace($"SSN/NPN Change - Found existing Profile - {existingRegEdProfile.Id}.");
                        }
                    }                   
                }
                else
                {
                    //If No RegEd profile exists agaist the curent account, then create it or associate the exisiting which able to match with SSN.
                    //Try to fetch the RegEd Profile having SSN and Profile Type
                    var existingRegEdProfile = GetExistingRegEdProfile(ssn, ProfileType);
                    if (existingRegEdProfile != null)
                    {
                        _logger.LogTrace($"Found existing Profile.");
                        SetRegEdProfileOnAccount(acccountEntity.Id, existingRegEdProfile.Id);
                    }
                    else
                    {
                        _logger.LogTrace($"Create new Profile.If SSN/NPN has not Changed and existingRegEdProfile not found");
                        Guid newRegEdProfielId = CreateProfile(ssn, npn, contact, name, ProfileType);
                        SetRegEdProfileOnAccount(acccountEntity.Id, newRegEdProfielId);
                    }
                }
            }
        }

        private Guid CreateProfile(string? ssn, string? npn, Contact? contact, string? name, ER_RegEDProfileType ProfileType)
        {
            using var scope = _logger.BeginMethodScope();
            Entity newRegEdProfile = new Entity(ER_RegEDProfile.EntityLogicalName);
            newRegEdProfile[ER_RegEDProfile.Fields.ER_Name] = name;
            newRegEdProfile[ER_RegEDProfile.Fields.ER_Tin] = ssn;
            newRegEdProfile[ER_RegEDProfile.Fields.ER_ProfileTypeChoice] = ProfileType.ToOptionSetValue();
            newRegEdProfile[ER_RegEDProfile.Fields.ER_NPn] = npn;
            newRegEdProfile[ER_RegEDProfile.Fields.StateCode] = ER_RegEDProfileState.Active.ToOptionSetValue();
            newRegEdProfile[ER_RegEDProfile.Fields.StatusCode] = ER_RegEDProfile_StatusCode.PendingNew.ToOptionSetValue();
            if (ProfileType == ER_RegEDProfileType.Individual && contact != null)
            {
                newRegEdProfile[ER_RegEDProfile.Fields.ER_FirstName] = contact.FirstName;
                newRegEdProfile[ER_RegEDProfile.Fields.ER_LastName] = contact.LastName;
                newRegEdProfile[ER_RegEDProfile.Fields.ER_Email] = contact.EmailAddress1;
            }
            return _context.SystemOrgService.Create(newRegEdProfile);
        }

        private bool isValidToCreateProfile(Account acccountEntity, Account accountPreImage, Contact primaryContact)
        {
            using var scope = _logger.BeginMethodScope();
            var ssn = acccountEntity.ER_TinNumber ?? accountPreImage?.ER_TinNumber;
            _logger.LogTrace($"Original SSN -{ssn}");
            ssn = ssn?.ToStrippedSSN();
            var tinType = acccountEntity.ER_TintypeCode?.Value ?? accountPreImage?.ER_TintypeCode?.Value;
            var accountType = acccountEntity.ER_AccountTypeChoice?.Value ?? accountPreImage?.ER_AccountTypeChoice?.Value;
            var npn = acccountEntity.ER_AgeNcYnPn ?? accountPreImage?.ER_AgeNcYnPn;
            // var agencyStage = acccountEntity.ER_AgencyStage?.Value ?? accountPreImage?.ER_AgencyStage?.Value;
            //var primaryContact = acccountEntity.PrimaryContactId ?? accountPreImage?.PrimaryContactId;
            var regEdProfile = acccountEntity.ER_RegEDProfileId ?? accountPreImage?.ER_RegEDProfileId;
            var name = acccountEntity.Name ?? accountPreImage?.Name;

            _logger.LogTrace($"accountType-{accountType}," +
                $"ssn - {ssn}, tinType - {tinType}," +
                $"npn-{npn}, " +
                //$"agencyStage-{agencyStage}," +
                $"primaryContact-{primaryContact != null}," +
                $"primaryContactFirstName-{!string.IsNullOrWhiteSpace(primaryContact.FirstName)}," +
                $"primaryContactLastName-{!string.IsNullOrWhiteSpace(primaryContact.LastName)}," +
                $"primaryContactEmail-{!string.IsNullOrWhiteSpace(primaryContact.EmailAddress1)}," +
                $"regEdProfile-{regEdProfile != null}," +
                $"name-{name}.");
            
            return (!string.IsNullOrWhiteSpace(name)
                && !string.IsNullOrWhiteSpace(ssn)
                && tinType.HasValue
                && (accountType == (int)ER_AccountType.Agency || accountType == (int)ER_AccountType.AgencyLocation)
                && !string.IsNullOrWhiteSpace(npn)
                && (
                    (tinType == (int)ER_TaxIdentificationNumberType.SSN &&
                        primaryContact != null && !string.IsNullOrWhiteSpace(primaryContact.FirstName) && !string.IsNullOrWhiteSpace(primaryContact.LastName) && !string.IsNullOrWhiteSpace(primaryContact.EmailAddress1))
                    || tinType == (int)ER_TaxIdentificationNumberType.EIN
                   )
               );
        }
        private Contact GetPrimaryContactData(ER_RegEDProfileType ProfileType, EntityReference primaryContact)
        {
            using var scope = _logger.BeginMethodScope();
            var contact = new Contact();
            if (ProfileType == ER_RegEDProfileType.Individual && primaryContact != null)
            {
                var contactData = new ContactData(_context);
                var contacts = contactData.GetActiveContactsById(primaryContact.Id, Contact.Fields.FirstName, Contact.Fields.LastName, Contact.Fields.EmailAddress1);
                contact = contacts?.FirstOrDefault();
                _logger.LogTrace($"FirstName-{contact?.FirstName}, LastName-{contact?.LastName}, Email-{contact?.EmailAddress1}");
            }
            return contact;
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

        public bool IsRegEdProfileExistsOnAccountContact(Guid regedProfileId)
        {
            var accountData = new AccountData(_context);
            var account = accountData.GetAccountByRegEdProfileId(regedProfileId,
                new[] { Account.Fields.ER_RegEDProfileId, Account.Fields.AccountId });

            if (account?.ER_RegEDProfileId != null) return true;

            var contactData = new ContactData(_context);
            var contact = contactData.GetContactByRegEdProfileId(regedProfileId,
                new[] { Contact.Fields.ER_RegEDProfileId, Contact.Fields.AccountId });

            return contact?.ER_RegEDProfileId != null;
        }


        private void UpdateRegEdProfile(Guid regEdProfileId, string ssn, string npn)
        {
            using var scope = _logger.BeginMethodScope();
            Entity regEdProfile = new Entity(ER_RegEDProfile.EntityLogicalName, regEdProfileId);
            regEdProfile[Dataverse.Model.ER_RegEDProfile.Fields.ER_Tin] = ssn;

            if(npn is not null)
                regEdProfile[Dataverse.Model.ER_RegEDProfile.Fields.ER_NPn] = npn;

            _context.SystemOrgService.Update(regEdProfile);
        }

        private void SetRegEdProfileOnAccount(Guid accountId, Guid? regEdProfileId)
        {
            using var scope = _logger.BeginMethodScope();
            Entity account = new Entity(Account.EntityLogicalName, accountId);
            account[Dataverse.Model.Account.Fields.ER_RegEDProfileId] = regEdProfileId.HasValue ? regEdProfileId.ToEntityReference(ER_RegEDProfile.EntityLogicalName) : null;
            _context.SystemOrgService.Update(account);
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
                    updateProfile[ER_RegEDProfile.Fields.StatusCode] = ER_RegEDProfile_StatusCode.PendingNew.ToOptionSetValue();
                    updateProfile[ER_RegEDProfile.Fields.StateCode] = ER_RegEDProfileState.Active.ToOptionSetValue();
                    _context.SystemOrgService.Update(updateProfile);
                }
                return regEdProfile;
            }
            return null;
        }

        public void SetFieldsFromLead(ITargetItem<Account> target, string message)
        {
            _logger.LogTrace("Inside SetFieldsFromLead block");
            using var scope = _logger.BeginMethodScope();
            var acccountEntity = target.Input;
            //lead conversion and Type is Employer Group
            if (message.IsCreate()
                && acccountEntity.ER_AccountTypeChoice?.Value == (int)ER_AccountType.EmployerGroup
                && acccountEntity.OriginatingLeadId != null)
            {
                //Check if Lead Type is Rating Hub
                LeadData leadData = new LeadData(_context);
                var originatingLead = leadData.GetLeadById(acccountEntity.OriginatingLeadId.Id, ER.HS.Dataverse.Model.Lead.Fields.LeadSourceCode, ER.HS.Dataverse.Model.Lead.Fields.CompanyName, ER.HS.Dataverse.Model.Lead.Fields.ER_Agency, ER.HS.Dataverse.Model.Lead.Fields.ER_LeadTypeCode);
                if (originatingLead?.LeadSourceCode?.Value == (int)Lead_LeadSourceCode.RatingHub || originatingLead?.ER_LeadTypeCode?.Value == (int)ER_LeadTypeCode.EmployerGroup)
                {
                    _logger.LogTrace($"Valid Account for update");
                    acccountEntity.ER_EmployerGroupName = originatingLead.CompanyName;
                    if (originatingLead.ER_Agency != null)
                    {
                        _logger.LogTrace($"Inside Get Owner OF agency");
                        AccountData accountData = new AccountData(_context);
                        var agency = accountData.GetAccountById(originatingLead.ER_Agency.Id, Account.Fields.OwnerId);
                        acccountEntity.OwnerId = agency.OwnerId;

                    }

                }
            }
        }
    }
}

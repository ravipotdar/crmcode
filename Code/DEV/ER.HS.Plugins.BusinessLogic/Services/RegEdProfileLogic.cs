using ER.HS.Plugins.BusinessLogic.Common;
using ER.HS.Plugins.BusinessLogic.Data;
using Microsoft.Crm.Sdk.Messages;
using Microsoft.Xrm.Sdk;
using System.Data.SqlTypes;
using System.Text.RegularExpressions;

namespace ER.HS.Plugins.BusinessLogic.Services
{
    public interface IRegEdProfileLogic
    {
        void ValidateAndStripSSN(Dataverse.Model.ER_RegEDProfile regEdProfileEntity, Dataverse.Model.ER_RegEDProfile regEdProfileEntityPreImage, string message);
    }

    public class RegEdProfileLogic(IXrmContext context) : IRegEdProfileLogic
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;

        /// <summary>
        /// This method usedto validate SSN and strip the nonnjmber ic chars fro SSN
        /// Plugin should strip the TIN of all non-numeric characters.  (RegEd will throw 500 error if TIN/SSN has dashes, 
        /// Plugin should throw InvalidPluginExecutionException
        /// When the TIN is duplicates include the message of "This TIN/SSN (xxxxxxxxxx) is already being used on RegEd Profile (er_name)"
        /// When the TIN is missing include the message of "RegEd Profile requires there to be a TIN/SSN"
        /// </summary>
        /// <param name="regEdProfileEntity"></param>
        /// <param name="regEdProfileEntityPreImage"></param>
        /// <param name="message"></param>
        public void ValidateAndStripSSN(ER_RegEDProfile regEdProfileEntity, ER_RegEDProfile regEdProfileEntityPreImage, string message)
        {
            _logger.LogTrace("Inside ValidateAndStripSSN block");
            string strippedSSN = string.Empty;
            var regEdProfileData = new RegEdProfileData(_context);
            var profileType = regEdProfileEntity.ER_ProfileTypeChoice?.Value ?? regEdProfileEntityPreImage?.ER_ProfileTypeChoice?.Value;
            string SSNOrEINMessage = "EIN/TIN";
            if (profileType?.ToOptionSetValue().Value == (int)ER_RegEDProfileType.Individual)
            {
                SSNOrEINMessage = "TIN";
            }
            else if (profileType?.ToOptionSetValue().Value == (int)ER_RegEDProfileType.Firm)
            {
                SSNOrEINMessage = "EIN";
            }

            //If No SSN Provided
            var ssn = regEdProfileEntity.ER_Tin ?? regEdProfileEntityPreImage?.ER_Tin;
            if (string.IsNullOrWhiteSpace(ssn))
            {
                throw new InvalidPluginExecutionException($"RegEd Profile requires there to be a {SSNOrEINMessage}.");
            }
            _logger.LogTrace($"message-{message}, EIN/SSN-{ssn}");

            //If SSN Provided but it contains  non-numeric chars, strip it.
            strippedSSN = ssn.ToStrippedSSN();
            _logger.LogTrace($"message-{message}, Input EIN/SSN-{regEdProfileEntity.ER_Tin} Stripped SSN-{strippedSSN}");
            if (ssn.Length != strippedSSN.Length)//Reset only if changed
                regEdProfileEntity.ER_Tin = strippedSSN;
            if (string.IsNullOrWhiteSpace(strippedSSN))
            {
                throw new InvalidPluginExecutionException($"This EIN/SSN '{ssn}' is invalid. Please provide valid {SSNOrEINMessage}.");
            }
            _logger.LogTrace($"message-{message}, EIN/SSN is valid.");

            //Validate The SSN/EIN exists or not as duplicate without Profile Type.
            //Check duplicate SSN
            var profileListWithTIN = regEdProfileData.GetRegEdProfileBySSN(strippedSSN, ER_RegEDProfile.Fields.ER_RegEDProfileId, ER_RegEDProfile.Fields.ER_Name);
            var regEdProfileWithTIN = profileListWithTIN?.Where(x => x.ER_RegEDProfileId != regEdProfileEntity.ER_RegEDProfileId).FirstOrDefault();
            _logger.LogTrace($"message-{message}, SSN profile current - {regEdProfileEntity.ER_RegEDProfileId}, SSN profile existing - {regEdProfileWithTIN?.ER_RegEDProfileId}.");
            if (regEdProfileWithTIN != null)
            {
                throw new InvalidPluginExecutionException($"This {SSNOrEINMessage} ({strippedSSN}) is already being used on RegEd Profile ({regEdProfileWithTIN?.ER_Name}).");
            }

            //Validate if profile type is not selected
            if (profileType == null)
            {
                throw new InvalidPluginExecutionException("Unable to determine the Profile Type");
            }
            _logger.LogTrace($"profiletype-{profileType}");

            //Check duplicate SSN
            var profileList = regEdProfileData.GetRegEdProfileBySSN(strippedSSN, profileType.Value, ER_RegEDProfile.Fields.ER_RegEDProfileId, ER_RegEDProfile.Fields.ER_Name);
            var regEdProfile = profileList?.Where(x => x.ER_RegEDProfileId != regEdProfileEntity.ER_RegEDProfileId).FirstOrDefault();
            _logger.LogTrace($"message-{message}, SSN profile current - {regEdProfileEntity.ER_RegEDProfileId}, SSN profile existing - {regEdProfile?.ER_RegEDProfileId}.");
            if (regEdProfile != null)
            {
                throw new InvalidPluginExecutionException($"This {SSNOrEINMessage} ({strippedSSN}) is already being used on RegEd Profile ({regEdProfile?.ER_Name}).");
            }
            _logger.LogTrace($"message-{message}, EIN/SSN is valid and has no duplicates.");
        }
    }
}

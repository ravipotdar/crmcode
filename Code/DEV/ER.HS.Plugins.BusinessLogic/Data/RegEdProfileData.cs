using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.Remoting.Contexts;
using System.Text;
using System.Threading.Tasks;
using ER.HS.Dataverse.Model;

namespace ER.HS.Plugins.BusinessLogic.Data
{
    public interface IRegEdProfileData
    {
        List<ER_RegEDProfile> GetRegEdProfileBySSN(string ssn, int profileType, params string[] columns);
    }

    public class RegEdProfileData(IXrmContext context) : IRegEdProfileData
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;
        public List<ER_RegEDProfile> GetRegEdProfileBySSN(string ssn, int profileType, params string[] columns)
        {
            _logger.LogTrace("Columns :  :: " + columns);
            using var scope = _logger.BeginMethodScope();
            var fetchXml = $@"
            <fetch>
                <entity name='{ER_RegEDProfile.EntityLogicalName}'>
                    <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                    <filter type='and'>
                        <condition attribute='{ER_RegEDProfile.Fields.ER_Tin}' operator='eq' value='{ssn}' />
                       <condition attribute='{ER_RegEDProfile.Fields.ER_ProfileTypeChoice}' operator='eq' value='{profileType}' />
                    </filter>
                </entity>
            </fetch>";

            _logger.LogTrace(fetchXml);

            var regEdProfileList = _context.SystemOrgService.Fetch(fetchXml);
            return regEdProfileList?.Entities?.Count > 0 ? regEdProfileList.ToEntitiesList<ER_RegEDProfile>() : null;
        }

        public List<ER_RegEDProfile> GetRegEdProfileBySSN(string ssn,  params string[] columns)
        {
            _logger.LogTrace("Columns :  :: " + columns);
            using var scope = _logger.BeginMethodScope();
            var fetchXml = $@"
            <fetch>
                <entity name='{ER_RegEDProfile.EntityLogicalName}'>
                    <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                    <filter type='and'>
                        <condition attribute='{ER_RegEDProfile.Fields.ER_Tin}' operator='eq' value='{ssn}' />
                    </filter>
                </entity>
            </fetch>";

            _logger.LogTrace(fetchXml);

            var regEdProfileList = _context.SystemOrgService.Fetch(fetchXml);
            return regEdProfileList?.Entities?.Count > 0 ? regEdProfileList.ToEntitiesList<ER_RegEDProfile>() : null;
        }
    }
}

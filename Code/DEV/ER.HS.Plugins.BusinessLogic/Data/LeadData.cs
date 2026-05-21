using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using ER.HS.Dataverse.Model;
namespace ER.HS.Plugins.BusinessLogic.Data
{
     
    public interface ILeadData
    {
        ER.HS.Dataverse.Model.Lead GetLeadById(Guid leadId, params string[] columns);
    }

    public class LeadData(IXrmContext context) : ILeadData
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;

        public ER.HS.Dataverse.Model.Lead GetLeadById(Guid leadId, params string[] columns)
        {
            _logger.LogTrace("Columns :  :: " + columns);
            using var scope = _logger.BeginMethodScope();

            var fetchXml = $@"<fetch>
                  <entity name='{ER.HS.Dataverse.Model.Lead.EntityLogicalName}'>
                  <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                    <filter>
                      <condition attribute='leadid' operator='eq' value='{leadId}' />
                    </filter>
                  </entity>
                </fetch>";

            _context.Logger.LogTrace(fetchXml);
            var leadList = _context.SystemOrgService.Fetch(fetchXml);
            return leadList?.Entities?.Count > 0 ? leadList.ToEntitiesList<ER.HS.Dataverse.Model.Lead>().FirstOrDefault() : null;
        }
    }
}

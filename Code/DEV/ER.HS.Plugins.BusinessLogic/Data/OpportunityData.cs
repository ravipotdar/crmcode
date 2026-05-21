using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ER.HS.Plugins.BusinessLogic.Data
{
    public interface IOpportunityData
    {
        Opportunity GetOpportunityById(Guid opportunityId, params string[] columns);
    }
    public class OpportunityData(IXrmContext context) : IOpportunityData
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;

        public Opportunity GetOpportunityById(Guid opportunityId, params string[] columns)
        {
            _logger.LogTrace("Columns :  :: " + columns);
            using var scope = _logger.BeginMethodScope();

            var fetchXml = $@"<fetch>
                  <entity name='{Opportunity.EntityLogicalName}'>
                  <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                    <filter>
                      <condition attribute='{Opportunity.Fields.OpportunityId}' operator='eq' value='{opportunityId}' />
                    </filter>
                  </entity>
                </fetch>";

            _context.Logger.LogTrace(fetchXml);
            var opportunities = _context.SystemOrgService.Fetch(fetchXml);
            return opportunities?.Entities?.Count > 0 ? opportunities.ToEntitiesList<Opportunity>().FirstOrDefault() : null;
        }
 
    }
}

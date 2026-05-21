using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ER.HS.Plugins.BusinessLogic.Data
{
    public interface IEROpportunitySaleProcessData
    {
        ER_OpportunitySalesProcess GetOpportunitySaleProcess(Guid opportunityId, Guid processId, params string[] columns);
    }
    public class EROpportunitySaleProcessData(IXrmContext context) : IEROpportunitySaleProcessData
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;

        public ER_OpportunitySalesProcess GetOpportunitySaleProcess(Guid opportunityId,Guid processId, params string[] columns)
        {
            _logger.LogTrace("Columns :  :: " + columns);
            using var scope = _logger.BeginMethodScope();

            var fetchXml = $@"<fetch>
                  <entity name='{ER_OpportunitySalesProcess.EntityLogicalName}'>
                  <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                    <filter>
                      <condition attribute='{ER_OpportunitySalesProcess.Fields.Bpf_OpportunityId}' operator='eq' value='{opportunityId}' />
                      <condition attribute='{ER_OpportunitySalesProcess.Fields.ProcessId}' operator='eq' value='{processId}' />
                      <condition attribute='{ER_OpportunitySalesProcess.Fields.StateCode}' operator='eq' value='0' />
                    </filter>
                  </entity>
                </fetch>";

            _context.Logger.LogTrace(fetchXml);
            var OpportunitySalesProcesses = _context.SystemOrgService.Fetch(fetchXml);
            return OpportunitySalesProcesses?.Entities?.Count > 0 ? OpportunitySalesProcesses.ToEntitiesList<ER_OpportunitySalesProcess>().FirstOrDefault() : null;
        }
 
    }
}

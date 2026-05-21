using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ER.HS.Plugins.BusinessLogic.Data
{
    public interface IBrokerOfRecordRequestData
    {
        List<ER_BrokerOfRecordRequest> GetBrokerOfRecordRequests(Guid regardingObjectId, params string[] columns);
    }
    public class BrokerOfRecordRequestData(IXrmContext context) : IBrokerOfRecordRequestData
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;

        public List<ER_BrokerOfRecordRequest> GetBrokerOfRecordRequests(Guid policyId, params string[] columns)
        {
            _logger.LogTrace("Inside GetBrokerOfRecordRequests -  BrokerOfRecordRequests by PolicyId block");
            _logger.LogTrace("Columns :  :: " + columns);
            using var scope = _logger.BeginMethodScope();
            var fetchXml = $@"<fetch>
                                  <entity name=""{ER_BrokerOfRecordRequest.EntityLogicalName}"">
                                    <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                                    <filter>
                                      <condition attribute=""{ER_BrokerOfRecordRequest.Fields.ER_PolicyId}"" operator=""eq"" value=""{policyId}"" />
                                    </filter>
                                  </entity>
                                </fetch>
                            ";
            EntityCollection brokerOfRecordRequestList = _context.SystemOrgService.RetrieveMultiple(new FetchExpression(fetchXml));
            _logger.LogTrace($"Retrieved {brokerOfRecordRequestList?.Entities?.Count} BOR Requests");
            return brokerOfRecordRequestList?.Entities?.Count > 0 ? brokerOfRecordRequestList.ToEntitiesList<ER_BrokerOfRecordRequest>() : null;
        }
        
    }
}

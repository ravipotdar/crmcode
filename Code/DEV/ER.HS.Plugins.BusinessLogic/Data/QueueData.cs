using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ER.HS.Plugins.BusinessLogic.Data
{
    public interface IQueueData
    {
        Queue GetQueueById(Guid queueId, params string[] columns);
        Queue GetQueueByEmailAddress(string emailAddress, params string[] columns);
    }
    public class QueueData(IXrmContext context) : IQueueData
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;

        public Queue GetQueueById(Guid queueId, params string[] columns)
        {
            _logger.LogTrace("Columns :  :: " + columns);
            using var scope = _logger.BeginMethodScope();

            var fetchXml = $@"<fetch>
                  <entity name='{Queue.EntityLogicalName}'>
                  <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                    <filter>
                      <condition attribute='{Queue.Fields.QueueId}' operator='eq' value='{queueId}' />
                    </filter>
                  </entity>
                </fetch>";

            _context.Logger.LogTrace(fetchXml);
            var queues = _context.SystemOrgService.Fetch(fetchXml);
            return queues?.Entities?.Count > 0 ? queues.ToEntitiesList<Queue>().FirstOrDefault() : null;
        }

        public Queue GetQueueByEmailAddress(string emailAddress, params string[] columns)
        {
            _logger.LogTrace("Columns :  :: " + columns);
            using var scope = _logger.BeginMethodScope();

            var fetchXml = $@"<fetch>
                  <entity name='{Queue.EntityLogicalName}'>
                  <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                    <filter>
                      <condition attribute='{Queue.Fields.EmailAddress}' operator='eq' value='{emailAddress}' />
                      <condition attribute='{Queue.Fields.StateCode}' operator='eq' value='0' />
                    </filter>
                  </entity>
                </fetch>";

            _context.Logger.LogTrace(fetchXml);
            var queues = _context.SystemOrgService.Fetch(fetchXml);
            return queues?.Entities?.Count > 0 ? queues.ToEntitiesList<Queue>().FirstOrDefault() : null;
        }
    }
}

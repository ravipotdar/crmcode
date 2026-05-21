using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ER.HS.Plugins.BusinessLogic.Data
{
    public interface IAgentData
    {
        List<ER_Agent> GetAgentsByAgency(Guid agencyId, params string[] columns);
        List<ER_Agent> GetAgentsAccountExecutive(Guid executiveID, params string[] columns);
    }

    public class AgentData(IXrmContext context) : IAgentData
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;

        public List<ER_Agent> GetAgentsByAgency(Guid agencyId, params string[] columns)
        {
            _logger.LogTrace("Columns :  :: " + columns);
            using var scope = _logger.BeginMethodScope();

            var fetchXml = $@"<fetch>
                  <entity name='{ER_Agent.EntityLogicalName}'>
                   <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                    <link-entity name='er_account_er_agent' from='er_agentid' to='er_agentid' link-type='outer' alias='related' intersect='true' />
                    <filter type='and'>
                      <condition attribute='statecode' operator='eq' value='0' />
                      <condition entityname='related' attribute='accountid' operator='eq' value='{agencyId}' />
                    </filter>
                  </entity>
                </fetch>";

            _context.Logger.LogTrace(fetchXml);

            var agentsList = _context.SystemOrgService.Fetch(fetchXml);
            return agentsList?.Entities?.Count > 0 ? agentsList.ToEntitiesList<ER_Agent>() : null;
        }

        public List<ER_Agent> GetAgentsByAgencyOrParent(Guid agencyId, params string[] columns)
        {
            _logger.LogTrace("Columns :  :: " + columns);
            using var scope = _logger.BeginMethodScope();

            var fetchXml = $@"<fetch>
                  <entity name='{ER_Agent.EntityLogicalName}'>
                   <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                    <filter type='or'>
                        <condition attribute='er_accountid' operator='eq' value='{agencyId}' />
                        <condition entityname='parent' attribute='accountid' operator='eq' value='{agencyId}' />
                        <condition entityname='grandparent' attribute='accountid' operator='eq' value='{agencyId}' />
                        <condition entityname='greatgrandparent' attribute='accountid' operator='eq' value='{agencyId}' />
                    </filter>
	                <filter>
                        <condition attribute='statecode' operator='eq' value='0' />
                    </filter>
                    <link-entity name='account' from='accountid' to='er_accountid' link-type='outer' alias='child'>
                        <link-entity name='account' from='parentaccountid' to='accountid' link-type='outer' alias='parent'>
                        <link-entity name='account' from='parentaccountid' to='accountid' link-type='outer' alias='grandparent'>
                            <link-entity name='account' from='parentaccountid' to='accountid' link-type='outer' alias='greatgrandparent'>
                            </link-entity>
                        </link-entity>
                        </link-entity>
                    </link-entity>
                  </entity>
                </fetch>";

            _context.Logger.LogTrace(fetchXml);

            var agentsList = _context.SystemOrgService.Fetch(fetchXml);
            return agentsList?.Entities?.Count > 0 ? agentsList.ToEntitiesList<ER_Agent>() : null;
        }

        public List<ER_Agent> GetAgentsAccountExecutive(Guid executiveID, params string[] columns)
        {
            _logger.LogTrace("Columns :  :: " + columns);
            using var scope = _logger.BeginMethodScope();

            var fetchXml = $@"
        <fetch>
            <entity name='{ER_Agent.EntityLogicalName}'>
                <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                  <filter type='and'>
                    <condition attribute='{ER_Agent.Fields.ER_TeamOrUserId}' operator='eq' value='{executiveID}' />
                  </filter>
            </entity>
        </fetch>";

            _context.Logger.LogTrace(fetchXml);

            var agentsList = _context.SystemOrgService.Fetch(fetchXml);
            return agentsList?.Entities?.Count > 0 ? agentsList.ToEntitiesList<ER_Agent>() : null;
        }
    }
}

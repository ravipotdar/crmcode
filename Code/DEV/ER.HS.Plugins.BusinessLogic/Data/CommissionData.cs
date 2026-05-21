using Microsoft.Xrm.Sdk.Query;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ER.HS.Plugins.BusinessLogic.Data
{
    public interface ICommissionData
    {
        List<ER_Commissions> GetPrimaryBrokerCommission(Guid policyId, params string[] columns);
        List<ER_Commissions> GetPrimaryAccountExecutiveCommission(Guid policyId, params string[] columns);
    }
    public class CommissionData(IXrmContext context) : ICommissionData
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;

        public List<ER_Commissions> GetPrimaryAccountExecutiveCommission(Guid policyId, params string[] columns)
        {
            _logger.LogTrace("Columns :  :: " + columns);
            using var scope = _logger.BeginMethodScope();

            var fetchXml = $@"
            <fetch>
                <entity name='{ER_Commissions.EntityLogicalName}'>
                    <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                   <filter type='and'>
                        <condition attribute='{ER_Commissions.Fields.ER_IsPrimary}' operator='eq' value='1' />
                        <condition attribute='{ER_Commissions.Fields.ER_AgentRole}' operator='eq' value='2' />
                        <condition attribute='{ER_Commissions.Fields.ER_PolicyId}' operator='eq' value='{policyId}' />
                      </filter>
                </entity>
            </fetch>";

            _context.Logger.LogTrace(fetchXml);

            var commissionList = _context.SystemOrgService.Fetch(fetchXml);
            return commissionList?.Entities?.Count > 0 ? commissionList.ToEntitiesList<ER_Commissions>() : null;
        }

        public List<ER_Commissions> GetPrimaryBrokerCommission(Guid policyId, params string[] columns)
        {
            _logger.LogTrace("Columns :  :: " + columns);
            using var scope = _logger.BeginMethodScope();

            var fetchXml = $@"
            <fetch>
                <entity name='{ER_Commissions.EntityLogicalName}'>
                    <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                   <filter type='and'>
                        <condition attribute='{ER_Commissions.Fields.ER_IsPrimary}' operator='eq' value='1' />
                        <condition attribute='{ER_Commissions.Fields.ER_AgentRole}' operator='eq' value='1' />
                        <condition attribute='{ER_Commissions.Fields.ER_PolicyId}' operator='eq' value='{policyId}' />
                      </filter>
                </entity>
            </fetch>";

            _context.Logger.LogTrace(fetchXml);

            var commissionList = _context.SystemOrgService.Fetch(fetchXml);
            return commissionList?.Entities?.Count > 0 ? commissionList.ToEntitiesList<ER_Commissions>() : null;
        }
    }
}

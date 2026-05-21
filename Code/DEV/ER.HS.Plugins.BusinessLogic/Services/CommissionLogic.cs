using ER.HS.Plugins.BusinessLogic.Data;
using Microsoft.Xrm.Sdk.Query;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ER.HS.Plugins.BusinessLogic.Services
{
    public interface ICommissionLogic
    {
        List<ER_Commissions> GetPrimaryBrokerCommission(Guid policyId, params string[] columns);
        List<ER_Commissions> GetPrimaryAccountExecutiveCommission(Guid policyId, params string[] columns);
    }

    public class CommissionLogic(IXrmContext context) : ICommissionLogic
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;

        public List<ER_Commissions> GetPrimaryAccountExecutiveCommission(Guid policyId, params string[] columns)
        {
            _logger.LogTrace("Inside Commssion - GetPrimaryAccountExecutiveCommission block");
            using var scope = _logger.BeginMethodScope();

            CommissionData commissionData = new CommissionData(_context);
            return commissionData.GetPrimaryAccountExecutiveCommission(policyId,columns);
        }

        public List<ER_Commissions> GetPrimaryBrokerCommission(Guid policyId, params string[] columns)
        {
            _logger.LogTrace("Inside Commssion - GetPrimaryBrokerCommission block");
            using var scope = _logger.BeginMethodScope();

            CommissionData commissionData = new CommissionData(_context);
            return commissionData.GetPrimaryBrokerCommission(policyId, columns);
        }
    }
}

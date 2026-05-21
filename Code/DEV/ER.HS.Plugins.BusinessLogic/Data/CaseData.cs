using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ER.HS.Plugins.BusinessLogic.Data
{
    public interface ICaseData
    {
        List<Incident> GetCases(Guid policyId, params string[] columns);
    }
    public class CaseData(IXrmContext context) : ICaseData
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;

        public List<Incident> GetCases(Guid policyId, params string[] columns)
        {
            _logger.LogTrace("Inside GetCases - GetCases by PolicyId block");
            _logger.LogTrace("Columns :  :: " + columns);
            using var scope = _logger.BeginMethodScope();
          
            var fetchXml = $@"<fetch>
                                  <entity name=""{Incident.EntityLogicalName}"">
                                      <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                                    <filter>
                                      <condition attribute=""{Incident.Fields.ER_PolicyId}"" operator=""eq"" value=""{policyId}"" />
                                    </filter>
                                  </entity>
                                </fetch>
                            ";
            EntityCollection caseList = _context.SystemOrgService.RetrieveMultiple(new FetchExpression(fetchXml));
            _logger.LogTrace($"Retrieved {caseList?.Entities?.Count} cases");
            return caseList?.Entities?.Count > 0 ? caseList.ToEntitiesList<Incident>() : null;
        }
        
    }
}

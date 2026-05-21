using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ER.HS.Plugins.BusinessLogic.Data
{
    public interface IPolicyData
    {
        string GetCurrentCarriersByCoverageType(Guid groupId, int[] converageTypes);
        DateTime? GetMedicalRenewalDateByCoverageType(Guid groupId, int[] converageTypes);
        DateTime? GetMedicalEffectiveDateByCoverageType(Guid groupId, int[] converageTypes);
        List<HsL_Policy> GetPolicyByParentPolicyId(Guid policyId, params string[] columns);
        List<HsL_Policy> GetPolicyByPreviousePolicyId(Guid policyId, params string[] columns);
        Entity GetPolicyById(Guid policyId, params string[] columns);
    }
    public class PolicyData(IXrmContext context) : IPolicyData
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;

        public  string GetCurrentCarriersByCoverageType(Guid groupId, int[] converageTypes)
        {
            _logger.LogTrace("Inside Policy - GetCurrentCarrierByCoverageType block");
            using var scope = _logger.BeginMethodScope();
            string carrierNames = string.Empty;
          // bool isMedical = converageTypes.Any(x => x == (int)ER_PrimaryProduct.Medical);


            var fetchXml = $@"<?xml version=""1.0"" encoding=""utf-16""?>
                                <fetch>
                                  <entity name=""hsl_policy"">
                                    <attribute name=""er_case_cov_id"" />
                                    <attribute name=""hsl_name"" />
                                    <attribute name=""er_agencyid"" />
                                    <attribute name=""hsl_groupid"" />
                                    <filter>
                                      <condition entityname=""LOB"" attribute=""er_linesofcoveragecode"" operator=""contain-values"">
                                       {string.Join(string.Empty, converageTypes.Select(x => $"<value>{x.ToString()}</value>").ToArray())}
                                      </condition>
                                      <condition attribute=""hsl_groupid"" operator=""eq"" value=""{groupId}"" />
                                      <condition attribute=""statuscode"" operator=""eq"" value=""{(int)HsL_Policy_StatusCode.Active}"" />
                                      <condition attribute=""er_originationdate"" operator=""not-null"" />
                                      <condition attribute=""er_originationdate"" operator=""on-or-before"" value=""{DateTime.Now.ToString("yyyy-MM-dd")}"" />
                                    </filter>
                                    <link-entity name=""hsl_lineofbusiness"" from=""hsl_lineofbusinessid"" to=""hsl_lineofbusinessid"" link-type=""inner"" alias=""LOB"">
                                      <attribute name=""er_linesofcoveragecode"" />
                                      <attribute name=""hsl_name"" />
                                    </link-entity>
                                    <link-entity name=""account"" from=""accountid"" to=""er_insurancecarrierid"" alias=""insurancecarrier"">
                                          <attribute name=""name"" />
                                    </link-entity>
                                  </entity>
                                </fetch>
            ";

            EntityCollection results = _context.SystemOrgService.RetrieveMultiple(new FetchExpression(fetchXml));
            _logger.LogTrace($"Retrieved {results?.Entities?.Count} policies:");
            if (results?.Entities?.Count > 0)
            {
                List<string> names = new List<string>();
                foreach (Entity account in results.Entities)
                {
                    var val = account.GetAttributeValue<AliasedValue>("insurancecarrier.name");
                    if (val != null && !string.IsNullOrWhiteSpace(Convert.ToString(val.Value)))
                        names.Add(Convert.ToString(val.Value));
                }
                if (names.Count > 0)
                    carrierNames = string.Join(", ", names.ToArray().Distinct());

            }
            return carrierNames;
        }

        public DateTime? GetMedicalRenewalDateByCoverageType(Guid groupId, int[] converageTypes)
        {

            _logger.LogTrace("Inside Policy - GetMedicalRenewalDateByCoverageType block");
            using var scope = _logger.BeginMethodScope();
            DateTime? minRenewwalDate = null;

            var fetchXml = $@"<fetch aggregate=""true"">
                                  <entity name=""hsl_policy"">
                                    <attribute name=""er_renewaldate"" aggregate=""min"" alias=""renewaldate"" />
                                    <filter>
                                      <condition entityname=""LOB"" attribute=""er_linesofcoveragecode"" operator=""contain-values"">
                                         {string.Join(string.Empty, converageTypes.Select(x => $"<value>{x.ToString()}</value>").ToArray())}
                                      </condition>
                                      <condition attribute=""hsl_groupid"" operator=""eq"" value=""{groupId}"" />
                                      <condition attribute=""statuscode"" operator=""eq"" value=""{(int)HsL_Policy_StatusCode.Active}"" />
                                      <condition attribute=""er_originationdate"" operator=""not-null"" />
                                      <condition attribute=""er_originationdate"" operator=""on-or-before"" value=""{DateTime.Now.ToString("yyyy-MM-dd")}"" />
                                      <condition attribute=""er_renewaldate"" operator=""not-null"" />
                                    </filter>
                                    <link-entity name=""hsl_lineofbusiness"" from=""hsl_lineofbusinessid"" to=""hsl_lineofbusinessid"" link-type=""inner"" alias=""LOB"" />
                                  </entity>
                                </fetch>
                              ";

            EntityCollection results = _context.SystemOrgService.RetrieveMultiple(new FetchExpression(fetchXml));
            _logger.LogTrace($"Retrieved {results?.Entities?.Count} Policies");
            if (results?.Entities?.Count > 0)
            {
                var val = results?.Entities.First().GetAttributeValue<AliasedValue>("renewaldate");
                if (val != null)
                    minRenewwalDate = Convert.ToDateTime(val.Value);
                minRenewwalDate= minRenewwalDate == DateTime.MinValue?null : minRenewwalDate;
            }
            return minRenewwalDate;
        }


        public  DateTime? GetMedicalEffectiveDateByCoverageType(Guid groupId, int[] converageTypes)
        {
            _logger.LogTrace("Inside Policy - GetMedicalEffectiveDateByCoverageType block");
            using var scope = _logger.BeginMethodScope();
            DateTime? minOriginalEffectiveDate = null;

            var fetchXml = $@"<fetch aggregate=""true"">
                              <entity name=""hsl_policy"">
                                <attribute name=""er_originationdate"" aggregate=""min"" alias=""originationdate"" />
                                <filter>
                                  <condition entityname=""LOB"" attribute=""er_linesofcoveragecode"" operator=""contain-values"">
                                     {string.Join(string.Empty, converageTypes.Select(x => $"<value>{x.ToString()}</value>").ToArray())}
                                  </condition>
                                  <condition attribute=""hsl_groupid"" operator=""eq"" value=""{groupId}"" />
                                  <condition attribute=""statuscode"" operator=""eq"" value=""{(int)HsL_Policy_StatusCode.Active}"" />
                                  <condition attribute=""er_originationdate"" operator=""not-null"" />
                                  <condition attribute=""er_originationdate"" operator=""on-or-before"" value=""{DateTime.Now.ToString("yyyy-MM-dd")}"" />
                                </filter>
                                <link-entity name=""hsl_lineofbusiness"" from=""hsl_lineofbusinessid"" to=""hsl_lineofbusinessid"" link-type=""inner"" alias=""LOB"" />
                              </entity>
                            </fetch>
                            ";

            EntityCollection results = _context.SystemOrgService.RetrieveMultiple(new FetchExpression(fetchXml));
            _logger.LogTrace($"Retrieved {results?.Entities?.Count} Policies");
            if (results?.Entities?.Count > 0)
            {
                var val = results?.Entities.First().GetAttributeValue<AliasedValue>("originationdate");
                if (val != null)
                    minOriginalEffectiveDate = Convert.ToDateTime(val.Value);
                minOriginalEffectiveDate = minOriginalEffectiveDate == DateTime.MinValue ? null : minOriginalEffectiveDate;
            }
            return minOriginalEffectiveDate;
        }

        public List<HsL_Policy> GetPolicyByPreviousePolicyId(Guid policyId, params string[] columns)
        {
            _logger.LogTrace("Inside GetPolicyByPreviousePolicyId -  Policy By Previouse PolicyId block");
            _logger.LogTrace("Columns :  :: " + columns);
            using var scope = _logger.BeginMethodScope();
            var fetchXml = $@"<fetch>
                                  <entity name=""{HsL_Policy.EntityLogicalName}"">
                                    <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                                    <filter>
                                      <condition attribute=""{HsL_Policy.Fields.ER_PreviousPolicyId}"" operator=""eq"" value=""{policyId}"" />
                                    </filter>
                                  </entity>
                                </fetch>
                            ";
            EntityCollection policyList = _context.SystemOrgService.RetrieveMultiple(new FetchExpression(fetchXml));
            _logger.LogTrace($"Retrieved {policyList?.Entities?.Count} Previouse Policies");
            return policyList?.Entities?.Count > 0 ? policyList.ToEntitiesList<HsL_Policy>() : null;
        }

        public List<HsL_Policy> GetPolicyByParentPolicyId(Guid policyId, params string[] columns)
        {
            _logger.LogTrace("Inside GetPolicyByParentPolicyId -  Policy By Parent PolicyId block");
            _logger.LogTrace("Columns :  :: " + columns);
            using var scope = _logger.BeginMethodScope();
            var fetchXml = $@"<fetch>
                                  <entity name=""{HsL_Policy.EntityLogicalName}"">
                                    <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                                    <filter>
                                      <condition attribute=""{HsL_Policy.Fields.ER_ParentPolicyId}"" operator=""eq"" value=""{policyId}"" />
                                    </filter>
                                  </entity>
                                </fetch>
                            ";
            EntityCollection policyList = _context.SystemOrgService.RetrieveMultiple(new FetchExpression(fetchXml));
            _logger.LogTrace($"Retrieved {policyList?.Entities?.Count} Parent Policies");
            return policyList?.Entities?.Count > 0 ? policyList.ToEntitiesList<HsL_Policy>() : null;
        }

        public Entity GetPolicyById(Guid policyId, params string[] columns)
        {
            ColumnSet columnSet = columns.Length == 0 ? new ColumnSet(true) : new ColumnSet(columns);
            _logger.LogTrace("Inside GetPolicyById -  All Policy  Columns By PolicyId block");
            Entity policy = _context.SystemOrgService.Retrieve(HsL_Policy.EntityLogicalName, policyId, columnSet);
            _logger.LogTrace($"Retrieved Policy");
            return policy;
        }
    }
}

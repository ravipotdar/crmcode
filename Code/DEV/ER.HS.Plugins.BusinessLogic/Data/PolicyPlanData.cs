using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ER.HS.Plugins.BusinessLogic.Data
{
    public interface IPolicyPlanData
    {
        List<ER_PolicyPlan> GetPolicyPlans(Guid groupid, int[] converageTypes);
        List<ER_PolicyPlan> GetPolicyPlans(Guid policyId, params string[] columns);
    }
    public class PolicyPlanData(IXrmContext context) : IPolicyPlanData
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;

        public List<ER_PolicyPlan> GetPolicyPlans(Guid groupid, int[] converageTypes)
        {
            _logger.LogTrace("Inside Policy - GetPolicyPlans block");
            using var scope = _logger.BeginMethodScope();
            var fetchXml = $@"<fetch>
                                  <entity name=""er_policyplan"">
                                    <attribute name=""er_ecenrolled"" />
                                    <attribute name=""er_ecnenrolled"" />
                                    <attribute name=""er_ecnrate"" />
                                    <attribute name=""er_ecrate"" />
                                    <attribute name=""er_eeenrolled"" />
                                    <attribute name=""er_eerate"" />
                                    <attribute name=""er_esenrolled"" />
                                    <attribute name=""er_esrate"" />
                                    <attribute name=""er_famenrolled"" />
                                    <attribute name=""er_famrate"" />
                                    <filter>
                                      <condition entityname=""LOB"" attribute=""er_linesofcoveragecode"" operator=""contain-values"">
                                        {string.Join(string.Empty, converageTypes.Select(x => $"<value>{x.ToString()}</value>").ToArray())}
                                      </condition>
                                      <condition entityname=""policy"" attribute=""hsl_groupid"" operator=""eq"" value=""{groupid}"" />
                                      <condition entityname=""policy"" attribute=""statuscode"" operator=""eq"" value=""{(int)HsL_Policy_StatusCode.Active}"" />
                                      <condition entityname=""policy"" attribute=""er_originationdate"" operator=""not-null"" />
                                      <condition entityname=""policy"" attribute=""er_originationdate"" operator=""on-or-before"" value=""{DateTime.Now.ToString("yyyy-MM-dd")}"" />
                                    </filter>
                                    <link-entity name=""hsl_policy"" from=""hsl_policyid"" to=""er_policyid"" alias=""policy"">
                                      <link-entity name=""hsl_lineofbusiness"" from=""hsl_lineofbusinessid"" to=""hsl_lineofbusinessid"" link-type=""inner"" alias=""LOB"" />
                                    </link-entity>
                                    <link-entity name=""hsl_plan"" from=""hsl_planid"" to=""er_planid"" alias=""plan"">
                                      <attribute name=""er_ratinghubplanid"" />
                                    </link-entity>
                                  </entity>
                                </fetch>
                            ";

            EntityCollection policyPlanList = _context.SystemOrgService.RetrieveMultiple(new FetchExpression(fetchXml));
            _logger.LogTrace($"Retrieved {policyPlanList?.Entities?.Count} Policy plans:");
            return policyPlanList?.Entities?.Count > 0 ? policyPlanList.ToEntitiesList<ER_PolicyPlan>() : null;
        }

        public List<ER_PolicyPlan> GetPolicyPlans(Guid policyId, params string[] columns)
        {
            _logger.LogTrace("Inside GetPolicyPlans - Get Policy Plans By PolicyId block");
            _logger.LogTrace("Columns :  :: " + columns);
            using var scope = _logger.BeginMethodScope();
            var fetchXml = $@"<fetch>
                                  <entity name=""{ER_PolicyPlan.EntityLogicalName}"">
                                    <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                                    <filter>
                                      <condition  attribute=""{ER_PolicyPlan.Fields.ER_PolicyId}"" operator=""eq"" value=""{policyId}"" />
                                    </filter>
                                  </entity>
                                </fetch>
                            ";

            EntityCollection policyPlanList = _context.SystemOrgService.RetrieveMultiple(new FetchExpression(fetchXml));
            _logger.LogTrace($"Retrieved {policyPlanList?.Entities?.Count} Policy plans");
            return policyPlanList?.Entities?.Count > 0 ? policyPlanList.ToEntitiesList<ER_PolicyPlan>() : null;
        }
    }
}

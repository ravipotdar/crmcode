using ER.HS.Plugins.BusinessLogic.Common;
using ER.HS.Plugins.BusinessLogic.Services;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ER.HS.Plugins.CustomApi
{
    public class MergePolicy : PluginBase2, IPlugin
    {
        public override void ExecuteAction(IPluginEventContext2 pluginEventContext)
        {
            using var scope = pluginEventContext.Logger.BeginMethodScope();
            var context = pluginEventContext.XrmContext;
            
            var primaryPolicyId = (string)pluginEventContext.PluginContext.InputParameters["PrimaryPolicyId"];
            var secondaryPolicyId = (string)pluginEventContext.PluginContext.InputParameters["SecondaryPolicyId"];
            context.Logger.LogInfo($"Input data: primaryPolicyId->{primaryPolicyId}, secondaryPolicyId->{secondaryPolicyId}");
            string policyMergeResult = string.Empty;
            if (!string.IsNullOrEmpty(primaryPolicyId) && !string.IsNullOrEmpty(secondaryPolicyId))
            {
                pluginEventContext.Logger.LogInfo($"Input Param exists");
                PolicyLogic policyLogic=new PolicyLogic(context);
                policyMergeResult = policyLogic.MergePolicies(Guid.Parse(primaryPolicyId),Guid.Parse(secondaryPolicyId));
            }
            pluginEventContext.PluginContext.OutputParameters["PolicyMergeResult"] = policyMergeResult;
            pluginEventContext.Logger.LogInfo($"ExecuteAction Completed");
        }
    }
}

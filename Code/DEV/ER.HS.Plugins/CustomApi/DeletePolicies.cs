using ER.HS.Plugins.BusinessLogic.Services;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ER.HS.Plugins.CustomApi
{
    public class DeletePolicies : PluginBase2, IPlugin
    {
        public override void ExecuteAction(IPluginEventContext2 pluginEventContext)
        {
            using var scope = pluginEventContext.Logger.BeginMethodScope();
            var context = pluginEventContext.XrmContext;

            var policyIds = (string)pluginEventContext.PluginContext.InputParameters["PolicyIds"];
            context.Logger.LogInfo($"Input data: PolicyIds->{policyIds}");
            string result = string.Empty;

            if (!string.IsNullOrEmpty(policyIds))
            {
                pluginEventContext.Logger.LogInfo($"Input Param exists");
                var policyLogic = new PolicyLogic(context);
                var recordIds = policyIds.Split(',');
                if (recordIds.Length > 0)
                {
                    result = policyLogic.DeletePolicies(recordIds);
                }
            }

            pluginEventContext.PluginContext.OutputParameters["Status"] = result;
            pluginEventContext.Logger.LogInfo($"ExecuteAction Completed");
        }
    }
}

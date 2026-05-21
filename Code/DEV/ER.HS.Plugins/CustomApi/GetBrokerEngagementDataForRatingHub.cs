using ER.HS.Plugins.BusinessLogic.Common;
using ER.HS.Plugins.BusinessLogic.Services;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ER.HS.Plugins.CustomApi
{
    public class GetBrokerEngagementDataForRatingHub : PluginBase2, IPlugin
    {
        public override void ExecuteAction(IPluginEventContext2 pluginEventContext)
        {
            using var scope = pluginEventContext.Logger.BeginMethodScope();
            var context = pluginEventContext.XrmContext;
            
            var groupId = (string)pluginEventContext.PluginContext.InputParameters["GroupId"];
            context.Logger.LogInfo($"Input data: {groupId}");
            string BrokerEngagementData = JsonSerializer.Serialize(new BrokerEngagementDetails());
            if (!string.IsNullOrEmpty(groupId))
            {
                pluginEventContext.Logger.LogInfo($"Input Param exists");
                BrokerEngagementLogic brokerEngagementLogic=new BrokerEngagementLogic(context);

                BrokerEngagementData = brokerEngagementLogic.GetBrokerEngagementDetails(Guid.Parse(groupId));
            }
            pluginEventContext.PluginContext.OutputParameters["BrokerEngagementData"] = BrokerEngagementData;
            pluginEventContext.Logger.LogInfo($"ExecuteAction Completed");
        }
    }
}

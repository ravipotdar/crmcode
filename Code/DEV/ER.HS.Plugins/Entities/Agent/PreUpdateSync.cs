using ER.HS.Plugins.BusinessLogic.Services;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.Remoting.Contexts;
using System.Text;
using System.Threading.Tasks;

namespace ER.HS.Plugins.Entities.Agent
{
    /// <summary>
    /// This sample leverages the new PluginBase2<T> which supports and has helpers for plugins
    /// written for CreateMultiple and UpdateMultiple.
    /// More info: https://docs.hitachisolutions.com/hslxrmsdk/articles/upgrading-pluginbase-to-pluginbase2.html
    /// 
    /// <EntityName><Pre|Post><Message><Sync|Async> is a naming convention and registration style 
    /// that works well when you want to implement multiple business requirements against the 
    /// same event.
    /// </summary>
    public class PreUpdateSync : PluginBase2<Dataverse.Model.ER_Agent>, IPlugin
    {

        #region Configuration/Fields
        protected override void LoadConfiguration(string? unsecureConfig, string? secureConfig)
        {
            // https://docs.hitachisolutions.com/hslxrmsdk/articles/getting-started-plugins.html#configuration
            // Recommended approach is to use LoadConfiguration to deserialize the configuration.
            // The platform gives a confusing error if the constructor throws an exception.
            // LoadConfiguration will surface an error with a reasonable message to the user.
            // Recommended approach is to use System.Text.Json.JsonSerializer to deserialize the configuration.
            if (unsecureConfig == null)
            {
                throw new InvalidPluginExecutionException("Unsecure configuration is required for this plugin.");
            }

        }
        #endregion


        public override void ExecuteAction(IPluginEventContext2<Dataverse.Model.ER_Agent> pluginEventContext)
        {
            try
            {
                var targets = pluginEventContext.Targets;
                IHslLogger _logger = pluginEventContext.XrmContext.Logger;
                foreach (var target in targets)
                {
                    var agent = target.Input;
                    if (agent.ER_BranchChoice?.Value != target.PreImage?.ER_BranchChoice?.Value)
                    {
                        var agentLogic = new AgentLogic(pluginEventContext.XrmContext);
                        agentLogic.SetOwnerAsTeamByDivision(target);
                    }
                }
            }
            catch (Exception ex)
            {
                throw new InvalidPluginExecutionException(ex.Message);
            }
        }

        #region Constructors
        public PreUpdateSync()
        {
        }

        public PreUpdateSync(string unsecureConfig, string secureConfig)
            : base(unsecureConfig, secureConfig)
        {
        }
        #endregion
    }
}

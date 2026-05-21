using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using ER.HS.Plugins.BusinessLogic.Data;
using ER.HS.Plugins.BusinessLogic.Lead;
using ER.HS.Plugins.BusinessLogic;
namespace ER.HS.Plugins.Entities.Lead
{

    public class PostUpdateSync : PluginBase2<Dataverse.Model.Lead>, IPlugin
    {
        #region Constructors
        public PostUpdateSync()
        {
        }

        public PostUpdateSync(string unsecureConfig, string secureConfig)
            : base(unsecureConfig, secureConfig)
        {
        }
        #endregion
        #region Configuration/Fields
        private int combinedSettingsNumber = 0;
        private SecureConfigSettings? apiConfig;

        // Any configuration that is sensitive OR that differs between environments should be stored in the secure configuration
        public class SecureConfigSettings
        {
        }

        // The unsecure configuration is moved with solutions so don't include information that differs between environments.
        public class UnsecureConfigSettings
        {
        }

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

            var unsecureConfigObj = JsonSerializer.Deserialize<UnsecureConfigSettings>(unsecureConfig,
                new JsonSerializerOptions
                {
                    AllowTrailingCommas = true,
                    ReadCommentHandling = JsonCommentHandling.Skip,
                });

            //if (secureConfig == null)
            //{
            //    throw new InvalidPluginExecutionException("Secure configuration is required for this plugin.");
            //}

            //apiConfig = JsonSerializer.Deserialize<SecureConfigSettings>(secureConfig);

            // You can have validation logic in LoadConfiguration.
            //if (unsecureConfigObj?.SomeNumber <= 0)
            //{
            //    throw new InvalidPluginExecutionException($"Invalid plugin configuration. {nameof(unsecureConfigObj.SomeNumber)} must be positive. Please contact a system administrator");
            //}

            //// You can also do calculations or other actions based on the config.
            //if (unsecureConfigObj != null)
            //{
            //    combinedSettingsNumber = unsecureConfigObj.SomeNumber + unsecureConfigObj.SomeNumber2;
            //}

            // To control LogLevel via config, see https://docs.hitachisolutions.com/hslxrmsdk/articles/getting-started-plugins.html#trace-configuration
        }
        #endregion

        public override void ExecuteAction(IPluginEventContext2<Dataverse.Model.Lead> pluginEventContext)
        {
            try
            {
                pluginEventContext.XrmContext.Logger.LogTrace("Depth -- " + pluginEventContext.ExecutionContext.Depth);
                if (pluginEventContext.ExecutionContext.Depth > 2)
                {
                    return;
                }
                var targets = pluginEventContext.Targets;

                foreach (var target in targets) {
                    Dataverse.Model.Lead? leadEntityPostImage = target.PostImage;
                    Dataverse.Model.Lead? leadEntityTarget = target.Input;
                    LeadLogic leadLogic = new LeadLogic(pluginEventContext.XrmContext);

                    //Responsible for handling logic on update of primary contact, email and npn number on lead.
                    leadLogic.UpdateEmailNPNAndPrimaryContactOnLead(leadEntityTarget, leadEntityPostImage);
                }
            }
            catch (Exception ex)
            {
                throw new InvalidPluginExecutionException(ex.Message);
            }
        }
        

    }
}

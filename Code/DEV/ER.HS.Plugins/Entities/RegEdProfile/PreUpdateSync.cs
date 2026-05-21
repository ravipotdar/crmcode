using ER.HS.Plugins.BusinessLogic.Lead;
using ER.HS.Plugins.BusinessLogic.Services;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ER.HS.Plugins.Entities.RegEdProfile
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
    public class PreUpdateSync : PluginBase2<Dataverse.Model.ER_RegEDProfile>, IPlugin
    {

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


        public override void ExecuteAction(IPluginEventContext2<Dataverse.Model.ER_RegEDProfile> pluginEventContext)
        {

            try
            {
                pluginEventContext.XrmContext.Logger.LogTrace("Depth -- " + pluginEventContext.ExecutionContext.Depth);
                //if (pluginEventContext.ExecutionContext.Depth > 2)
                //{
                //    return;
                //}
                var targets = pluginEventContext.Targets;
                foreach (var target in targets)
                {
                    var regEdProfileEntity = target.Input;
                    var regEdProfileEntityPreImage = target.PreImage;
                     
                    pluginEventContext.XrmContext.Logger.LogTrace($"target.PreImage -- {target.PreImage==null} SSN- {target.PreImage?.Attributes.Contains(Dataverse.Model.ER_RegEDProfile.Fields.ER_Tin)}, ProfileType- {target.PreImage?.Attributes.Contains(Dataverse.Model.ER_RegEDProfile.Fields.ER_ProfileTypeChoice)} ");
                    RegEdProfileLogic regEdProfileLogic = new RegEdProfileLogic(pluginEventContext.XrmContext);
                    
                    //#174267: Valdiate and Strip SSN/TIN Number
                    regEdProfileLogic.ValidateAndStripSSN(regEdProfileEntity, regEdProfileEntityPreImage, pluginEventContext.PluginContext.MessageName);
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

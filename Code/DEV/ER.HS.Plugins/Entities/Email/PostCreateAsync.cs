using ER.HS.Plugins.BusinessLogic.Common;
using ER.HS.Plugins.BusinessLogic.Services;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.Remoting.Contexts;
using System.Text;
using System.Threading.Tasks;

namespace ER.HS.Plugins.Entities.Email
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
    public class PostCreateAsync : PluginBase
    {
        private EmailUnsecureConfigSettings? emailUnSecureConfig;
        // The unsecure configuration is moved with solutions so don't include information that differs between environments.

        public override void ExecuteAction(IPluginEventContext pluginEventContext)
        {
            try
            {
                var target = pluginEventContext.TargetInput.ToEntity<Dataverse.Model.Email>();
                var targetPostImage = pluginEventContext.TargetPostImage?.ToEntity<Dataverse.Model.Email>();
                var emailLogic = new EmailLogic(pluginEventContext.XrmContext);
                emailLogic.CreateCase(target, targetPostImage, emailUnSecureConfig, pluginEventContext.PluginContext.MessageName);
            }
            catch (Exception ex)
            {
                throw new InvalidPluginExecutionException(ex.Message);
            }
        }

        #region Constructors
        public PostCreateAsync()
        {
        }

        public PostCreateAsync(string unsecureConfig, string secureConfig)
            : base(unsecureConfig, secureConfig)
        {
            if (unsecureConfig == null)
            {
                throw new InvalidPluginExecutionException($"Unsecure configuration is required for this plugin.");
            }

            emailUnSecureConfig = JsonSerializer.Deserialize<EmailUnsecureConfigSettings>(unsecureConfig,
            new JsonSerializerOptions
            {
                AllowTrailingCommas = true,
                ReadCommentHandling = JsonCommentHandling.Skip,
            });

        }
        #endregion
    }
}

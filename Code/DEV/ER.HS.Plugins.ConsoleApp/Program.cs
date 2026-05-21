// See https://aka.ms/new-console-template for more information

using ER.HS.Plugins.BusinessLogic.Data;
using ER.HS.Plugins.BusinessLogic.Lead;
using ER.HS.Plugins.BusinessLogic.Services;
using ER.HS.Plugins.ConsoleApp.Core;
using Microsoft.Crm.Sdk.Messages;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.PowerPlatform.Dataverse.Client;


var updateLead = new ER.HS.Dataverse.Model.Lead();
//updateLead.Id = leadEntityTarget.Id;
//updateLead.LogicalName = leadEntityPostImage.LogicalName;
updateLead.ER_RelationshipTypeCode = null;
updateLead.ParentAccountId = null;
updateLead.EmailAddress1 = null;
updateLead.ER_NPnNumber = null;
updateLead.ER_RelationshipTypeCodeEnum = ER_RelationshipType.New;
//_context.OrgService.Update(updateLead);

var configuration = new ConfigurationBuilder()
    .AddJsonFile("developerSettings.json", optional: false, reloadOnChange: true)
    .Build();

var developerSettings = configuration.GetSection("DeveloperSettings").Get<DeveloperSettings>();
developerSettings = developerSettings ?? throw new InvalidOperationException("DeveloperSettings not found.");
developerSettings.Validate();

var type = Type.GetType(developerSettings.TestClass) ??
    throw new InvalidOperationException($"Type '{developerSettings.TestClass}' not found.");

var serviceCollection = new ServiceCollection();

ServiceClient? serviceClient = null;

var consoleLogger = new ConsoleLogger(developerSettings.LogLevel, developerSettings.Indent);
var fileLogger = new FileLogger(LogLevel.Trace, developerSettings.Indent,
    $@"ER.HS.Plugins.ConsoleApp-{DateTime.Now:yyyy-MM-dd}.log", FileWriteMode.Append);
var multiLogger = new MultiLogger(consoleLogger, fileLogger);

//serviceCollection.AddTransient<ILeadData, LeadData>();
serviceCollection.AddTransient<ILeadLogic, LeadLogic>();
serviceCollection.AddTransient<IPolicyService, PolicyLogic>();
serviceCollection.AddSingleton(provider =>
{
    var connectionString = $@"AuthType=ClientSecret;url=https://{developerSettings.OrgName}.crm.dynamics.com;ClientId={developerSettings.ClientId};ClientSecret={developerSettings.ClientSecret};TenantId={developerSettings.TenantId}";
    /*
    var connectionString = $"AuthType=OAuth;" +
        $"Username={developerSettings.UserName};" +
        $"Url=https://{developerSettings.OrgName}.crm.dynamics.com;" +
        "RequireNewInstance=True;" +
        // AppId and RedirectUri provided by MS for dev purposes only
        // https://docs.microsoft.com/en-us/powerapps/developer/data-platform/xrm-tooling/use-connection-strings-xrm-tooling-connect
        "AppId=51f81489-12ee-4a9e-aaae-a2591f45987d; " +
        "RedirectUri=http://localhost;" +

        // Stores auth token so you don't have to authenticate over and over
        "TokenCacheStorePath=C:\\XrmToolingTokenCache\\ER.HS_serviceclient_cache.data;" +

        // Displays standard login dialog
        "LoginPrompt=auto";
    */
    serviceClient = new ServiceClient(connectionString);
    var context = new XrmContext(serviceClient, serviceClient, serviceClient, multiLogger);

    using (multiLogger.BeginModifiedLogLevel(LogLevel.None))
    {
        // validate connection
        _ = context.OrgService.Execute(new WhoAmIRequest());
    }
   
    context.Logger.LogInfo($"Successfully connected");

    return context as IXrmContext;
});

serviceCollection.AddTransient(type);

var serviceProvider = serviceCollection.BuildServiceProvider();

var instance = (IDeveloperTests)serviceProvider.GetRequiredService(type);

instance.Run(developerSettings);

serviceClient?.Dispose();

if (developerSettings.LaunchLogFile)
{
    fileLogger.LaunchLogFile();
}
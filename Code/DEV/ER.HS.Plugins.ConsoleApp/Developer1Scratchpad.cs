using ER.HS.Dataverse.Model;
using ER.HS.Plugins.BusinessLogic.Common;
using ER.HS.Plugins.BusinessLogic.Lead;
using ER.HS.Plugins.BusinessLogic.Services;
using ER.HS.Plugins.ConsoleApp.Core;

namespace ER.HS.Plugins.ConsoleApp;

public class Developer1Scratchpad(
    IXrmContext context,
    //IContactData sampleContactData,
    //ILeadLogic sampleContactLogic,
    IPolicyService policyLogic
    ) : IDeveloperTests
{
    public void Run(DeveloperSettings developerSettings)
    {
        using var scope = context.Logger.BeginMethodScope();
        policyLogic.MergePolicies(Guid.Parse("2d1827fa-eff2-f011-8407-002248246798"), Guid.Parse("abb78234-f0f2-f011-8407-002248246798"));

        //new: 3c423631 - bcfd - f011 - 8406 - 7c1e520b100a
        //Requoted: a9f9091f - bcfd - f011 - 8406 - 7c1e520b100a
        //7e551283 - c1fd - f011 - 8406 - 0022482dc935
        Quote quote = new Quote();
        quote.QuoteId = Guid.Parse("e5da5d4c-d0fd-f011-8406-0022482dc935");
        quote.OpportunityId = new Microsoft.Xrm.Sdk.EntityReference("opportunity", Guid.Parse("3acdaad0-28dd-4cd4-914d-ef939e232d8c"));
        quote.StatusCode = Quote_StatusCode.DTQ.ToOptionSetValue();
        // quoteLogic.SetOpportunityBPFStageAndQuoteStage(quote, "create", quote);

        //var account = RetrieveAnyAccount();
        //var contacts = sampleContactData.GetActiveByParentAccount(
        //    account.Id,
        //    Contact.Fields.ContactId,
        //    Contact.Fields.FullName,
        //    Contact.Fields.ParentCustomerId,
        //    Contact.Fields.LastUsedInCampaign);

        //sampleContactLogic.UpdateParentAccountDateFromChildContacts(contacts, null, null, 3);
    }

    //private Account RetrieveAnyAccount()
    //{
    //    using var scope = context.Logger.BeginMethodScope();
    //    var fetchXml = $@"
    //    <fetch top='1'>
    //        <entity name='{Account.EntityLogicalName}'>
    //            <attribute name='{Account.Fields.AccountId}' />
    //            <filter>
    //                <condition attribute='{Account.Fields.StateCode}' operator='eq' value='{Account_StateCode.Active}'/>
    //            </filter>
    //        </entity>
    //    </fetch>";

    //    context.Logger.LogTrace(fetchXml);

    //    return context.OrgService.Fetch(fetchXml).ToEntitiesList<Account>().FirstOrDefault() ??
    //        throw new Exception("no accounts found");
    //}
}
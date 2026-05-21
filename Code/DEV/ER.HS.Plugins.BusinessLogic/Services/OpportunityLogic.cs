using ER.HS.Dataverse.Model;
using ER.HS.Plugins.BusinessLogic.Common;
using ER.HS.Plugins.BusinessLogic.Data;
using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Messages;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Text.Json;
using System.Threading.Tasks;

namespace ER.HS.Plugins.BusinessLogic.Services
{
    public interface IOpportunityLogic
    {
        void CreateQuote(ITargetItem<Opportunity> opportunity, string message,EntityReference userRef);
    }

    public class OpportunityLogic(IXrmContext context) : IOpportunityLogic
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;

        public void CreateQuote(ITargetItem<Opportunity> target, string message, EntityReference userRef)
        {
            _logger.LogTrace("Inside Opportunity - CreateQuote block");
            using var scope = _logger.BeginMethodScope();

            var opportunity = message.IsCreate() ? target.Input : target.PostImage;

            if (opportunity.ER_CarrierJsOn != null && opportunity.ER_IsCreateCarrierQuotes == true)
            {
                var carrierJson = JsonSerializer.Deserialize<List<Carriers>>(opportunity.ER_CarrierJsOn);

                foreach (var item in carrierJson)
                {
                    _logger.LogTrace($"Carrier: Name={item.name} and Id:{item.id}");

                   
                    var quote = new Entity(Quote.EntityLogicalName);

                    quote[Quote.Fields.Name] = string.Concat(opportunity.Name, " | ", item.name);
                    quote[Quote.Fields.ER_EffectiveDate] = opportunity.HsL_PlannedEffectiveDate;
                    quote[Quote.Fields.ER_QuotedLives] = opportunity.ER_NUMeEEligible;
                    quote[Quote.Fields.CustomerId] = opportunity.CustomerId;
                    quote[Quote.Fields.OpportunityId] = opportunity.ToEntityReference();
                    quote[Quote.Fields.ER_AgencyAccountId] = opportunity.ER_Agency;
                    quote[Quote.Fields.ER_PrimaryAgentId] = opportunity.GetAttributeValue<EntityReference>(Opportunity.Fields.ER_AgentId);
                    quote[Quote.Fields.ER_DivisionCode] = opportunity.ER_BranchCode;
                    quote[Quote.Fields.ER_StateId] = opportunity.ER_StateId;
                    quote[Quote.Fields.ER_CarrierId] = new EntityReference(Account.EntityLogicalName, new Guid(item.id));
                    quote[Quote.Fields.ER_QuoteTypeCode] = opportunity.ER_QuoteTypeCode;
                    quote[Quote.Fields.ER_FundingQuotedCode]=opportunity.ER_QuoteFundingRequestedCode;
                    quote[Quote.Fields.ER_ReceivedOn] = opportunity.ER_QuotedAteReceived??opportunity.ER_DateReceived;
                    quote[Quote.Fields.ER_QuoteSourceCode]=opportunity.ER_QuoteSourceCode;
                    quote[Quote.Fields.ER_DueDateFromCarrier] = opportunity.ER_QuoteDueDateFromCarrier;
                    quote[Quote.Fields.ER_DueDateToAgent]=opportunity.ER_QuoteDueDateToAgency;
                    quote[Quote.Fields.ER_SentToCarrierOn] = opportunity.ER_QuotedAteSentToCarrier;
                    quote[Quote.Fields.ER_VendorRequest] = opportunity.ER_QuoteVendorRequestCode;
                    quote[Quote.Fields.ER_DueDateFromVendor]=opportunity.ER_QuoteDueDateFromVendor; 
                    quote[Quote.Fields.ER_OutSourceVendorCode]=opportunity.ER_QuoteOutSourceVendorCode;
                    quote[Quote.Fields.ER_DueDateToAccountExecutive]=opportunity.ER_QuoteDueDateToAccountExecutive;
                    quote[Quote.Fields.StatusCode] = opportunity.ER_QuoteStatusReasonCode;
                    quote[Quote.Fields.OwnerId] = userRef;

                    var oppCoverage = opportunity.GetAttributeValue<OptionSetValueCollection>(Opportunity.Fields.ER_LinesOfCoverageCode);

                    if (oppCoverage != null)
                    {
                        quote[Quote.Fields.ER_LinesOfCoverageCode] = new OptionSetValueCollection(
                            oppCoverage.Select(x => new OptionSetValue(x.Value)).ToList()
                        );
                    }

                    _context.SystemOrgService.Create(quote);
                }

                //Clear fields from opportunity
                var opportunityUpdate = new Entity(Opportunity.EntityLogicalName, opportunity.Id);
                opportunityUpdate[Opportunity.Fields.ER_IsCreateCarrierQuotes] = false;
                opportunityUpdate[Opportunity.Fields.ER_CarrierJsOn] = null;
                opportunityUpdate[Opportunity.Fields.ER_QuoteSourceCode] = null;
                opportunityUpdate[Opportunity.Fields.ER_QuoteTypeCode] = null;
                //opportunityUpdate[Opportunity.Fields.ER_QuoteStageCode] = null;
                opportunityUpdate[Opportunity.Fields.ER_QuoteFundingRequestedCode] = null;
                opportunityUpdate[Opportunity.Fields.ER_QuotedAteReceived] = null;

                _context.SystemOrgService.Update(opportunityUpdate);
            }
        }
    }
}

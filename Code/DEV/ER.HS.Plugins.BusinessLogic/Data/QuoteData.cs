using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ER.HS.Plugins.BusinessLogic.Data
{
    public interface IQuoteData
    {
        List<Quote> GetQuotesByOpportunityId(Guid opportunityId, params string[] columns);
    }
    public class QuoteData(IXrmContext context) : IQuoteData
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;

        public List<Quote> GetQuotesByOpportunityId(Guid opportunityId, params string[] columns)
        {
            _logger.LogTrace("Columns :  :: " + columns);
            using var scope = _logger.BeginMethodScope();

            var fetchXml = $@"<fetch>
                  <entity name='{Quote.EntityLogicalName}'>
                  <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                    <filter>
                      <condition attribute='{Quote.Fields.OpportunityId}' operator='eq' value='{opportunityId}' />
                    </filter>
                  </entity>
                </fetch>";
         
            _context.Logger.LogTrace(fetchXml);
            var quotes = _context.SystemOrgService.Fetch(fetchXml);
            return quotes?.Entities?.Count > 0 ? quotes.ToEntitiesList<Quote>() : null;
        }
    }
}

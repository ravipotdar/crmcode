using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ER.HS.Plugins.BusinessLogic.Data
{
    public interface ISharePointDocumentLocationData
    {
        List<SharePointDocumentLocation> GetSharePointDocumentLocations(Guid regardingObjectId, params string[] columns);
    }
    public class SharePointDocumentLocationData(IXrmContext context) : ISharePointDocumentLocationData
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;

        public List<SharePointDocumentLocation> GetSharePointDocumentLocations(Guid regardingObjectId, params string[] columns)
        {
            _logger.LogTrace("Inside GetSharePointDocumentLocations -  SharePointDocumentLocation by RegardingObjectId block");
            _logger.LogTrace("Columns :  :: " + columns);
            using var scope = _logger.BeginMethodScope();
            var fetchXml = $@"<fetch>
                                  <entity name=""{SharePointDocumentLocation.EntityLogicalName}"">
                                    <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                                    <filter>
                                      <condition attribute=""{SharePointDocumentLocation.Fields.RegardingObjectId}"" operator=""eq"" value=""{regardingObjectId}"" />
                                    </filter>
                                  </entity>
                                </fetch>
                            ";
            EntityCollection sharePointDocumentLocationList = _context.SystemOrgService.RetrieveMultiple(new FetchExpression(fetchXml));
            _logger.LogTrace($"Retrieved {sharePointDocumentLocationList?.Entities?.Count} SP Documents");
            return sharePointDocumentLocationList?.Entities?.Count > 0 ? sharePointDocumentLocationList.ToEntitiesList<SharePointDocumentLocation>() : null;
        }
        
    }
}

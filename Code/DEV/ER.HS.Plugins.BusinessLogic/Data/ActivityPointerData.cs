using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ER.HS.Plugins.BusinessLogic.Data
{
    public interface IActivityPointerData
    {
        List<ActivityPointer> GetActivityPointerRecords(Guid regardingObjectId, params string[] columns);
    }
    public class ActivityPointerData(IXrmContext context) : IActivityPointerData
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;

        public List<ActivityPointer> GetActivityPointerRecords(Guid regardingObjectId, params string[] columns)
        {
            _logger.LogTrace("Inside GetActivityPointerRecords -  ActivityPointer by RegardingObjectId block");
            _logger.LogTrace("Columns :  :: " + columns);
            using var scope = _logger.BeginMethodScope();
            var fetchXml = $@"<fetch>
                                  <entity name=""{ActivityPointer.EntityLogicalName}"">
                                    <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                                    <filter>
                                      <condition attribute=""{ActivityPointer.Fields.RegardingObjectId}"" operator=""eq"" value=""{regardingObjectId}"" />
                                    </filter>
                                  </entity>
                                </fetch>
                            ";  
            EntityCollection activityPointerList = _context.SystemOrgService.RetrieveMultiple(new FetchExpression(fetchXml));
            _logger.LogTrace($"Retrieved {activityPointerList?.Entities?.Count} ActivityPointer Records");
            return activityPointerList?.Entities?.Count > 0 ? activityPointerList.ToEntitiesList<ActivityPointer>() : null;
        }

    }
}

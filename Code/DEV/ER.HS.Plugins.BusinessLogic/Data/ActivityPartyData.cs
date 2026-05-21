using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using ER.HS.Dataverse.Model;
using Microsoft.Xrm.Sdk.Query;
namespace ER.HS.Plugins.BusinessLogic.Data
{
    public interface IActivityPartyData
    {
        ActivityParty GetActivityPartyByActivityIdAndType(Guid activityId, int participationType, params string[] columns);
        ActivityParty GetActivityPartyQueueByActivityIdAndType(Guid activityId, int participationType, params string[] columns);
    }

    public class ActivityPartyData(IXrmContext context) : IActivityPartyData
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;

        public ActivityParty GetActivityPartyByActivityIdAndType(Guid activityId, int participationType, params string[] columns)
        {
            _logger.LogTrace("Columns :  :: " + columns);
            using var scope = _logger.BeginMethodScope();
            /*
              <attribute name=""activityid"" />
             <attribute name=""activitypartyid"" />
             <attribute name=""addressused"" />
             <attribute name=""addressusedemailcolumnnumber"" />
             <attribute name=""participationtypemask"" />
             <attribute name=""partyid"" />
             <attribute name=""partyidname"" />
             */
            var fetchXml = $@"<fetch>
                  <entity name='{ER.HS.Dataverse.Model.ActivityParty.EntityLogicalName}'>
                  <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                     <filter>
                        <condition attribute=""{ActivityParty.Fields.ActivityId}"" operator=""eq"" value=""{activityId}"" />
                        <condition attribute=""{ActivityParty.Fields.ParticipationTypeMask}"" operator=""eq"" value=""{participationType}"" />
                     </filter>
                  </entity>
                </fetch>";
            _context.Logger.LogTrace(fetchXml);
            var activityParties = _context.SystemOrgService.Fetch(fetchXml);
            return activityParties?.Entities?.Count > 0 ? activityParties.ToEntitiesList<ActivityParty>().FirstOrDefault() : null;
        }

        public ActivityParty GetActivityPartyQueueByActivityIdAndType(Guid activityId, int participationType, params string[] columns)
        {
            _logger.LogTrace("Columns :  :: " + columns);
            using var scope = _logger.BeginMethodScope();
            /*
              <attribute name=""activityid"" />
             <attribute name=""activitypartyid"" />
             <attribute name=""addressused"" />
             <attribute name=""addressusedemailcolumnnumber"" />
             <attribute name=""participationtypemask"" />
             <attribute name=""partyid"" />
             <attribute name=""partyidname"" />
             */
            var fetchXml = $@"<fetch>
                  <entity name='{ER.HS.Dataverse.Model.ActivityParty.EntityLogicalName}'>
                  <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                     <filter>
                        <condition attribute=""{ActivityParty.Fields.ActivityId}"" operator=""eq"" value=""{activityId}"" />
                        <condition attribute=""{ActivityParty.Fields.ParticipationTypeMask}"" operator=""eq"" value=""{participationType}"" />
                     </filter>
                     <link-entity name=""queue"" from=""queueid"" to=""partyid"" link-type=""inner"">
                        <attribute name=""name"" />
                     </link-entity>
                  </entity>
                </fetch>";
            _context.Logger.LogTrace(fetchXml);
            var activityParties = _context.SystemOrgService.Fetch(fetchXml);
            return activityParties?.Entities?.Count > 0 ? activityParties.ToEntitiesList<ActivityParty>().FirstOrDefault() : null;
        }
    }
}

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ER.HS.Plugins.BusinessLogic.Data
{
    public interface IAnnotationData 
    {
        List<Annotation> GetNotesByPolicy(Guid policyId,params string[] columns);
    }
    public class AnnotationData(IXrmContext context) : IAnnotationData
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;

        public List<Annotation> GetNotesByPolicy(Guid policyId, params string[] columns)
        {
            _logger.LogTrace("Columns :  :: " + columns);
            using var scope = _logger.BeginMethodScope();

            var fetchXml = $@"<fetch>
                                  <entity name=""{Annotation.EntityLogicalName}"">
                                    <attribute name='{string.Join("'/><attribute name='", columns)}'/>
                                    <filter>
                                      <condition attribute=""{Annotation.Fields.ObjectId}"" operator=""eq"" value=""{policyId}"" />
                                    </filter>
                                  </entity>
                                </fetch>
                            ";

            _context.Logger.LogTrace(fetchXml);

            var agentsList = _context.SystemOrgService.Fetch(fetchXml);
            return agentsList?.Entities?.Count > 0 ? agentsList.ToEntitiesList<Annotation>() : null;
        }
    }
}

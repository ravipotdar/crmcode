using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.Remoting.Contexts;
using System.Text;
using System.Threading.Tasks;
using ER.HS.Dataverse.Model;
using Microsoft.Xrm.Sdk;

namespace ER.HS.Plugins.BusinessLogic.Data
{
    public interface ICarrierAppointmentData
    {
        int GetCarrierAppointmentCountByRegEdId(Guid RegEdProfileId);
    }

    public class CarrierAppointmentData(IXrmContext context) : ICarrierAppointmentData
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;
        public int GetCarrierAppointmentCountByRegEdId(Guid RegEdProfileId)
        {
            _logger.LogTrace($"RegEdProfileId :  :: {RegEdProfileId}");

            using var scope = _logger.BeginMethodScope();
            int count = 0;
            var fetchXml = $@"<fetch aggregate='true'>
                              <entity name='{ER_CarrierAppointment.EntityLogicalName}'>
                                <attribute name='{ER_CarrierAppointment.Fields.ER_CarrierAppointmentId}' alias='count' aggregate='count' />
                                <filter>
                                  <condition attribute='{ER_CarrierAppointment.Fields.ER_RegEDProfileId}' operator='eq' value='{RegEdProfileId}' />
                                </filter>
                              </entity>
                            </fetch>";

            _logger.LogTrace(fetchXml);

            var licenseCountEntities = _context.SystemOrgService.Fetch(fetchXml);
            var countEntity = licenseCountEntities?.Entities?.FirstOrDefault();
            if (countEntity != null)
                count = (int)((AliasedValue)countEntity["count"]).Value;
            _logger.LogTrace($"count-{count}");
            return count;
        }
    }
}


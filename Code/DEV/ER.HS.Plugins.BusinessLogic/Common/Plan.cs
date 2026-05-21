using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ER.HS.Plugins.BusinessLogic.Common
{
    public class Plan
    {
        public string PlanId { get; set; } = string.Empty;
        public Rates Rates { get; set; }
    }
    public class Rates
    {
        public RateDetails EE { get; set; }
        public RateDetails ES { get; set; }
        public RateDetails EC { get; set; }
        public RateDetails ECn { get; set; }
        public RateDetails FAM { get; set; }

    }

    public class RateDetails
    {
        public int? Count { get; set; }
        public decimal? Rate { get; set; }
    }

    public class BrokerEngagementDetails
    {
        public string? CurrentDentalCarrier { get; set; } = string.Empty;
        public string? CurrentLifeCarrier { get; set; } = string.Empty;
        public string? CurrentVisionCarrier { get; set; } = string.Empty;
        public DateTime? MedicalRenewalDate { get; set; }
        public DateTime? MedicalEffectiveDate { get; set; }
        public string? CurrentMedicalCarrier { get; set; } = string.Empty;
        public string? CurrentMedicalPlanIDs { get; set; } = string.Empty;
        public string? CurrentMedicalPlanRates { get; set; } = string.Empty;
    }
}

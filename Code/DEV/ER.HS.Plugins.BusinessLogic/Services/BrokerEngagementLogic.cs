using ER.HS.Dataverse.Model;
using ER.HS.Plugins.BusinessLogic.Common;
using ER.HS.Plugins.BusinessLogic.Data;
using Microsoft.Crm.Sdk;
using Microsoft.Xrm.Sdk;
using System;
using System.Collections.Generic;
using System.Diagnostics.Metrics;
using System.IO;
using System.Linq;
using System.Runtime.Remoting.Contexts;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using System.Threading.Tasks;

namespace ER.HS.Plugins.BusinessLogic.Services
{
    public interface IBrokerEngagementLogic
    {
        string GetBrokerEngagementDetails(Guid groupId);
    }

    public class BrokerEngagementLogic(IXrmContext context) : IBrokerEngagementLogic
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;

        public string GetBrokerEngagementDetails(Guid groupId)
        {
            _logger.LogTrace("Inside - GetBrokerEngagementDetails block");
            using var scope = _logger.BeginMethodScope();
            BrokerEngagementDetails brokerEngagementDetails = new BrokerEngagementDetails();

            var policyData = new PolicyData(_context);

            brokerEngagementDetails.CurrentDentalCarrier = policyData.GetCurrentCarriersByCoverageType(groupId, GetDentalProducts());
            brokerEngagementDetails.CurrentLifeCarrier = policyData.GetCurrentCarriersByCoverageType(groupId, GetLifeProduct());
            brokerEngagementDetails.CurrentVisionCarrier = policyData.GetCurrentCarriersByCoverageType(groupId, GetVisionProduct());
            brokerEngagementDetails.MedicalRenewalDate = policyData.GetMedicalRenewalDateByCoverageType(groupId, GetMedicalProducts());
            brokerEngagementDetails.MedicalEffectiveDate = policyData.GetMedicalEffectiveDateByCoverageType(groupId, GetMedicalProducts());
            brokerEngagementDetails.CurrentMedicalCarrier = policyData.GetCurrentCarriersByCoverageType(groupId, GetMedicalProducts());

            _logger.LogTrace("Inside - GetBrokerEngagementDetails - Get Medical Policy Plans");
            var policyPlanDAta = new PolicyPlanData(_context);

            List<ER_PolicyPlan> policPlans = policyPlanDAta.GetPolicyPlans(groupId, GetMedicalProducts());
            if (policPlans?.Count > 0)
            {
                brokerEngagementDetails.CurrentMedicalPlanIDs = GetPlanIds(policPlans);
                brokerEngagementDetails.CurrentMedicalPlanRates = GetPlanDetails(policPlans);
            }
            
            _logger.LogInfo($"Inside - GetBrokerEngagementDetails - Data - {JsonSerializer.Serialize(brokerEngagementDetails)}");
            return JsonSerializer.Serialize(brokerEngagementDetails);
        }
        private int[] GetDentalProducts()
        {
            return new int[] {
                (int)ER_PrimaryProduct.GroupDental,
                (int)ER_PrimaryProduct.GroupDentalAffinityACUPlans,
                (int)ER_PrimaryProduct.GroupDentalAffinityMetLife,
                (int)ER_PrimaryProduct.GroupDentalCBBTPlans,
                (int)ER_PrimaryProduct.GroupDentalCBDIPlans,
                (int)ER_PrimaryProduct.GroupDentalCCSCPlans,
                (int)ER_PrimaryProduct.GroupDentalCOBRA,
                (int)ER_PrimaryProduct.GroupDentalColumbiaCountyCoCPlans,
                (int)ER_PrimaryProduct.GroupDentalDental,
                (int)ER_PrimaryProduct.GroupDentalGPCCPlans,
                (int)ER_PrimaryProduct.GroupDentalJCHP,
                (int)ER_PrimaryProduct.GroupDentalJCHPMEWA,
                (int)ER_PrimaryProduct.GroupDentalPBIPPlans,
                (int)ER_PrimaryProduct.GroupDentalPediatricDental,
                (int)ER_PrimaryProduct.GroupDentalPTCPlans,
                (int)ER_PrimaryProduct.VoluntaryGroupDental
            };

        }

        private int[] GetLifeProduct()
        {
            return new int[] {
                (int)ER_PrimaryProduct.GroupAccidentalDeathDismemberment,
                (int)ER_PrimaryProduct.GroupLife,
                (int)ER_PrimaryProduct.GroupLifeAnnuity,
                (int)ER_PrimaryProduct.GroupLifeDependentLife,
                (int)ER_PrimaryProduct.GroupLifeLife,
                (int)ER_PrimaryProduct.GroupLifeLifeandADD,
                (int)ER_PrimaryProduct.GroupLifeSpousal,
                (int)ER_PrimaryProduct.GroupLifeSupplemental,
                (int)ER_PrimaryProduct.GroupLifeTerm,
                (int)ER_PrimaryProduct.GroupLifeUniversal,
                (int)ER_PrimaryProduct.GroupLifeWhole,
                (int)ER_PrimaryProduct.VoluntaryGroupLife,
                (int)ER_PrimaryProduct.VoluntaryLifeADD,
                (int)ER_PrimaryProduct.VoluntaryLifeADDSupplementalLife,
            };
        }

        private int[] GetVisionProduct()
        {
            return new[] {
                (int)ER_PrimaryProduct.GroupVision,
                (int)ER_PrimaryProduct.GroupVisionACBA,
                (int)ER_PrimaryProduct.GroupVisionACMS,
                (int)ER_PrimaryProduct.GroupVisionAffinityMetLife,
                (int)ER_PrimaryProduct.GroupVisionCBBT,
                (int)ER_PrimaryProduct.GroupVisionCCSC,
                (int)ER_PrimaryProduct.GroupVisionCOBRA,
                (int)ER_PrimaryProduct.GroupVisionColumbiaCountyCoC,
                (int)ER_PrimaryProduct.GroupVisionJCHP,
                (int)ER_PrimaryProduct.GroupVisionMEWA,
                (int)ER_PrimaryProduct.GroupVisionOOA,
                (int)ER_PrimaryProduct.GroupVisionPBIP,
                (int)ER_PrimaryProduct.GroupVisionPediatricVision,
                (int)ER_PrimaryProduct.GroupVisionPTC,
                (int)ER_PrimaryProduct.GroupVisionVision,
                (int)ER_PrimaryProduct.GroupVisionYCGA,
                (int)ER_PrimaryProduct.VoluntaryGroupVision
            };
        }

        private int[] GetMedicalProducts()
        {
            return new[] {
                (int)ER_PrimaryProduct.GroupMedicalGap,
                (int)ER_PrimaryProduct.GroupMedicalCBBTMEWA,
                (int)ER_PrimaryProduct.GroupMedicalCOBRA,
                (int)ER_PrimaryProduct.GroupMedicalColumbiaCountyCoCplans,
                (int)ER_PrimaryProduct.GroupMedicalDomesticPartner,
                (int)ER_PrimaryProduct.GroupMedicalEPO,
                (int)ER_PrimaryProduct.GroupMedicalFixedFundedMedical,
                (int)ER_PrimaryProduct.GroupMedicalFlexibleSpendingAccount,
                (int)ER_PrimaryProduct.GroupMedicalHealthSavingsAccount,
                (int)ER_PrimaryProduct.GroupMedicalHMO,
                (int)ER_PrimaryProduct.GroupMedicalHRA,
                (int)ER_PrimaryProduct.GroupMedicalHSA,
                (int)ER_PrimaryProduct.GroupMedicalJCHPMEWA,
                (int)ER_PrimaryProduct.GroupMedicalLevelFunded,
                (int)ER_PrimaryProduct.GroupMedicalLimited,
                (int)ER_PrimaryProduct.GroupMedicalMedical,
                (int)ER_PrimaryProduct.GroupMedicalMEWA,
                (int)ER_PrimaryProduct.GroupMedicalNarrowNetwork,
                (int)ER_PrimaryProduct.GroupMedicalOOA,
                (int)ER_PrimaryProduct.GroupMedicalPAAct4,
                (int)ER_PrimaryProduct.GroupMedicalPOS,
                (int)ER_PrimaryProduct.GroupMedicalPPO,
                (int)ER_PrimaryProduct.GroupMedicalReimbursement,
                (int)ER_PrimaryProduct.GroupMedicalSelfFunded,
                (int)ER_PrimaryProduct.GroupMedicalTelemedicine
            };
        }

        private string GetPlanIds(List<ER_PolicyPlan> policPlans)
        {
            _logger.LogTrace("Inside - GetBrokerEngagementDetails block");
            using var scope = _logger.BeginMethodScope();
            string planids = string.Empty;
            List<string> ratingHubPlanIds = new List<string>();

            foreach (var policPlan in policPlans)
            {
                var val = policPlan.GetAttributeValue<AliasedValue>("plan.er_ratinghubplanid");
                if (val != null && !string.IsNullOrWhiteSpace(Convert.ToString(val.Value)))
                    ratingHubPlanIds.Add(Convert.ToString(val.Value));
            }

            _logger.LogTrace($"Inside - GetPlanIds - Count{ratingHubPlanIds.Count}");
            if (ratingHubPlanIds.Count > 0)
            {
                planids = JsonSerializer.Serialize(ratingHubPlanIds.ToArray());
            }
            _logger.LogInfo($"Inside - GetPlanIds - planids{planids}");
            return planids;
        }

        public string GetPlanDetails(List<ER_PolicyPlan> policPlans)
        {
            _logger.LogTrace("Inside - GetPlanDetails block");
            using var scope = _logger.BeginMethodScope();
            string planDetails = string.Empty;
            List<Plan> plans = new List<Plan>();
            foreach (ER_PolicyPlan policPlan in policPlans)
            {
                var val = policPlan.GetAttributeValue<AliasedValue>("plan.er_ratinghubplanid");
                if (val != null && !string.IsNullOrWhiteSpace(Convert.ToString(val.Value)))
                {
                    var plan = new Plan();
                    plan.PlanId = Convert.ToString(val.Value);
                    plan.Rates = new Rates();
                    plan.Rates.EE = new RateDetails();
                    plan.Rates.ES = new RateDetails();
                    plan.Rates.EC = new RateDetails();
                    plan.Rates.ECn = new RateDetails();
                    plan.Rates.FAM = new RateDetails();
                    decimal? EE_Rate = policPlan.ER_EERate?.Value;
                    decimal? ES_Rate = policPlan.ER_ESRate?.Value;
                    decimal? EC_Rate = policPlan.ER_ECrate?.Value;
                    decimal? ECn_Rate = policPlan.ER_ECNRate?.Value;
                    decimal? FAM_Rate = policPlan.ER_FAmRate?.Value;

                    plan.Rates.EE.Count = policPlan.ER_EEEnrolled ?? 0;
                    plan.Rates.EE.Rate = EE_Rate.HasValue ? Math.Round(EE_Rate.Value, 2) : 0;

                    plan.Rates.ES.Count = policPlan.ER_ESEnrolled ?? 0;
                    plan.Rates.ES.Rate = ES_Rate.HasValue ? Math.Round(ES_Rate.Value, 2) : 0;

                    plan.Rates.EC.Count = policPlan.ER_ECEnrolled ?? 0;
                    plan.Rates.EC.Rate = EC_Rate.HasValue ? Math.Round(EC_Rate.Value, 2) : 0;

                    plan.Rates.ECn.Count = policPlan.ER_ECNEnrolled ?? 0;
                    plan.Rates.ECn.Rate = ECn_Rate.HasValue ? Math.Round(ECn_Rate.Value, 2) : 0;

                    plan.Rates.FAM.Count = policPlan.ER_FAmEnrolled ?? 0;
                    plan.Rates.FAM.Rate = FAM_Rate.HasValue ? Math.Round(FAM_Rate.Value, 2) : 0;
                    plans.Add(plan);
                }
            }
            _logger.LogTrace($"Inside - GetPlanDetails .Count -{plans.Count}");
            if (plans.Count > 0)
            {
                planDetails = JsonSerializer.Serialize(plans);
            }
            _logger.LogInfo($"Inside - GetPlanDetails - GetPlanDetails ->{planDetails}");
            return planDetails;
        }
    }
}

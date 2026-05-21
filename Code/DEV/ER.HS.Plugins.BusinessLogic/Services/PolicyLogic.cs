using ER.HS.Dataverse.Model;
using ER.HS.Plugins.BusinessLogic.Common;
using ER.HS.Plugins.BusinessLogic.Data;
using Microsoft.Crm.Sdk;
using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Messages;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.Remoting.Contexts;
using System.Security.Cryptography;
using System.Security.Principal;
using System.ServiceModel;
using System.Text;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;

namespace ER.HS.Plugins.BusinessLogic.Services
{
    public interface IPolicyService
    {
        void CreateCommission(ITargetItem<HsL_Policy> target, string message, HsL_Policy policyPostImage = null);
        string MergePolicies(Guid primaryPolicyId, Guid secondaryPolicyId);
        string DeletePolicies(string[] policyIds);
    }

    public class PolicyLogic(IXrmContext context) : IPolicyService
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;

        public void CreateCommission(ITargetItem<HsL_Policy> target, string message, HsL_Policy policyPostImage = null)
        {
            _logger.LogTrace("Inside Policy - CreateCommission block");
            using var scope = _logger.BeginMethodScope();

            var policy = target.Input;
            var commissionLogic = new CommissionLogic(_context);

            var primaryBrokerCommissions = commissionLogic.GetPrimaryBrokerCommission(policy.Id, ER_Commissions.Fields.ER_CommissionsId);
            var primaryAccountExecutiveCommissions = commissionLogic.GetPrimaryAccountExecutiveCommission(policy.Id, ER_Commissions.Fields.ER_CommissionsId);

            if (policy.Contains(HsL_Policy.Fields.ER_AgencyId) && policy.ER_AgencyId != null && (primaryBrokerCommissions == null || primaryBrokerCommissions.Count() == 0))
            {
                CreateBrokerCommission(policy, policyPostImage);
            }
            if (policy.Contains(HsL_Policy.Fields.ER_AccountExecutiveId) && policy.ER_AccountExecutiveId != null && (primaryAccountExecutiveCommissions == null || primaryAccountExecutiveCommissions.Count() == 0))
            {
                CreateAccExeCommission(policy, policyPostImage);
            }

            if (message.IsUpdate() && policyPostImage.ER_NcSRequestId == null && policyPostImage.ER_Case_CoV_Id == null)
            {
                if (policy.Contains(HsL_Policy.Fields.ER_AgencyId) && policy.ER_AgencyId != null && primaryBrokerCommissions != null)
                {
                    UpdateBrokerCommission(policy, primaryBrokerCommissions.FirstOrDefault());
                }
                if (policy.Contains(HsL_Policy.Fields.ER_AccountExecutiveId) && policy.ER_AccountExecutiveId != null && primaryAccountExecutiveCommissions != null)
                {
                    UpdateAccountExecutiveCommission(policy, primaryAccountExecutiveCommissions.FirstOrDefault());
                }
            }
        }

        private Guid CreateBrokerCommission(HsL_Policy policy, HsL_Policy policyPostImage = null)
        {
            _logger.LogTrace("Inside Policy - CreateBrokerCommission block");
            using var scope = _logger.BeginMethodScope();

            var accountData = new AccountData(_context);
            var account = accountData.GetAccountById(policy.ER_AgencyId.Id, new string[] { Account.Fields.ParentAccountId });

            var commission = new Entity(ER_Commissions.EntityLogicalName);
            commission[ER_Commissions.Fields.ER_AgentRole] = ER_AgentRole.Broker.ToOptionSetValue();
            commission[ER_Commissions.Fields.ER_PolicyId] = policy.ToEntityReference();
            commission[ER_Commissions.Fields.ER_IsPrimary] = true;

            var ownerRef = policyPostImage == null ? policy.OwnerId : policyPostImage.OwnerId;
            commission[ER_Commissions.Fields.OwnerId] = ownerRef;

            var agentData = new AgentData(_context);

            var agents = agentData.GetAgentsByAgency(policy.ER_AgencyId.Id, ER_Agent.Fields.ER_AgentId);


            if (agents == null)
            {
                agents = agentData.GetAgentsByAgencyOrParent(policy.ER_AgencyId.Id, ER_Agent.Fields.ER_AgentId);
            }

            if (agents != null && agents.Count == 1)
                commission[ER_Commissions.Fields.ER_AgentId] = agents[0].ToEntityReference();

            return _context.SystemOrgService.Create(commission);
        }

        private Guid CreateAccExeCommission(HsL_Policy policy, HsL_Policy policyPostImage = null)
        {
            _logger.LogTrace("Inside Policy - CreateAccExeCommission block");
            using var scope = _logger.BeginMethodScope();

            var commission = new Entity(ER_Commissions.EntityLogicalName);
            commission[ER_Commissions.Fields.ER_AgentRole] = ER_AgentRole.AccountExecutive.ToOptionSetValue();
            commission[ER_Commissions.Fields.ER_PolicyId] = policy.ToEntityReference();
            commission[ER_Commissions.Fields.ER_IsPrimary] = true;

            var ownerRef = policyPostImage == null ? policy.OwnerId : policyPostImage.OwnerId;
            commission[ER_Commissions.Fields.OwnerId] = ownerRef;

            var agentData = new AgentData(_context);

            var agents = agentData.GetAgentsAccountExecutive(policy.ER_AccountExecutiveId.Id, ER_Agent.Fields.ER_AgentId);
            if (agents != null && agents.Count == 1)
                commission[ER_Commissions.Fields.ER_AgentId] = agents[0].ToEntityReference();

            return _context.SystemOrgService.Create(commission);
        }

        private void UpdateBrokerCommission(HsL_Policy policy, ER_Commissions brokerCommission)
        {
            _logger.LogTrace("Inside Policy - UpdateBrokerCommission block");
            using var scope = _logger.BeginMethodScope();

            var commission = new Entity(ER_Commissions.EntityLogicalName, brokerCommission.Id);

            var agentData = new AgentData(_context);
            var accountData = new AccountData(_context);

            var account = accountData.GetAccountById(policy.ER_AgencyId.Id, new string[] { Account.Fields.ParentAccountId });

            var agents = agentData.GetAgentsByAgency(policy.ER_AgencyId.Id, ER_Agent.Fields.ER_AgentId);

            if (agents == null)
            {
                agents = agentData.GetAgentsByAgencyOrParent(policy.ER_AgencyId.Id, ER_Agent.Fields.ER_AgentId);
            }

            if (agents != null && agents.Count == 1)
                commission[ER_Commissions.Fields.ER_AgentId] = agents[0].ToEntityReference();
            else if (agents != null && agents.Count > 1)
                commission[ER_Commissions.Fields.ER_AgentId] = null;

            _context.SystemOrgService.Update(commission);
        }

        private void UpdateAccountExecutiveCommission(HsL_Policy policy, ER_Commissions AccountExecutiveCommissions)
        {
            _logger.LogTrace("Inside Policy - UpdateAccountExecutiveCommission block");
            using var scope = _logger.BeginMethodScope();

            var commission = new Entity(ER_Commissions.EntityLogicalName, AccountExecutiveCommissions.Id);

            var agentData = new AgentData(_context);

            var agents = agentData.GetAgentsAccountExecutive(policy.ER_AccountExecutiveId.Id, ER_Agent.Fields.ER_AgentId);
            if (agents != null && agents.Count == 1)
                commission[ER_Commissions.Fields.ER_AgentId] = agents[0].ToEntityReference();
            else if (agents != null && agents.Count > 1)
                commission[ER_Commissions.Fields.ER_AgentId] = null;

            _context.SystemOrgService.Update(commission);
        }

        public void SetOwnerAsTeamByDivision(ITargetItem<HsL_Policy> target, bool isPostCreate = false)
        {
            _logger.LogTrace("Inside Policy - SetOwnerAsTeamByDivision block");
            using var scope = _logger.BeginMethodScope();
            var policy = target.Input;
            if (policy.ER_Branch != null)
            {
                Guid teamId = policy.ER_Branch.Value == (int)ER_Branch.MBA
                        ? Guid.Parse("3c9aa632-07ec-f011-8544-0022480c2e81")//MBA - Service Team : This TeamId is part of SEED data so hardcoded
                        : Guid.Parse("316c7ecb-07ec-f011-8544-000d3a311731");//National - Service Team : This TeamId is part of SEED data so hardcoded

                if (isPostCreate)
                {
                    var newPolicy = new Entity(HsL_Policy.EntityLogicalName, policy.Id);
                    newPolicy.Attributes[HsL_Policy.Fields.OwnerId] = new EntityReference(Team.EntityLogicalName, teamId);
                    _context.SystemOrgService.Update(newPolicy);// post create
                }
                else
                {
                    policy.OwnerId = new EntityReference(Team.EntityLogicalName, teamId);
                }
            }
        }

        public string MergePolicies(Guid primaryPolicyId, Guid secondaryPolicyId)
        {
            _logger.LogTrace("Inside Policy - MergePolicies block");
            using var scope = _logger.BeginMethodScope();
            StringBuilder policyMergeResult = new StringBuilder();

            try
            {
                // Validate Policy before to perform merge
                ValidatePolicyMerge(secondaryPolicyId);

                BrokerOfRecordRequestData brokerOfRecordRequestData = new BrokerOfRecordRequestData(_context);
                var brokerOfRecordRequests = brokerOfRecordRequestData.GetBrokerOfRecordRequests(secondaryPolicyId, ER_BrokerOfRecordRequest.Fields.ER_BrokerOfRecordRequestId, ER_BrokerOfRecordRequest.Fields.ER_PolicyId);
                policyMergeResult.AppendLine($"Updates::BOR:{brokerOfRecordRequests?.Count},");
                _logger.LogInfo($"Updates::BOR:{brokerOfRecordRequests?.Count},");

                PolicyPlanData policyPlanData = new PolicyPlanData(_context);
                var policyPlans = policyPlanData.GetPolicyPlans(secondaryPolicyId, ER_PolicyPlan.Fields.ER_PolicyPlanId, ER_PolicyPlan.Fields.ER_PolicyId);
                policyMergeResult.AppendLine($"Updates::policyPlans:{policyPlans?.Count},");
                _logger.LogInfo($"Updates::policyPlans:{policyPlans?.Count},");

                PolicyData policyData = new PolicyData(_context);
                var previousePolicies = policyData.GetPolicyByPreviousePolicyId(secondaryPolicyId, HsL_Policy.Fields.HsL_PolicyId, HsL_Policy.Fields.ER_PreviousPolicyId);
                var parentPolicies = policyData.GetPolicyByParentPolicyId(secondaryPolicyId, HsL_Policy.Fields.HsL_PolicyId, HsL_Policy.Fields.ER_ParentPolicyId);
                policyMergeResult.AppendLine($"Updates::previousePolicies:{previousePolicies?.Count},");
                _logger.LogInfo($"Updates::previousePolicies:{previousePolicies?.Count},");
                policyMergeResult.AppendLine($"Updates::parentPolicies:{parentPolicies?.Count},");
                _logger.LogInfo($"Updates::parentPolicies:{parentPolicies?.Count},");

                CaseData caseData = new CaseData(_context);
                var cases = caseData.GetCases(secondaryPolicyId, Incident.Fields.IncidentId, Incident.Fields.ER_PolicyId);
                policyMergeResult.AppendLine($"Updates::cases:{cases?.Count}");
                _logger.LogInfo($"Updates::cases:{cases?.Count}");

                ActivityPointerData activityPointerData = new ActivityPointerData(_context);
                var activities = activityPointerData.GetActivityPointerRecords(secondaryPolicyId, ActivityPointer.Fields.ActivityId, ActivityPointer.Fields.ActivityTypeCode,
                      ActivityPointer.Fields.ActivityTypeCodename, ActivityPointer.Fields.RegardingObjectId, ActivityPointer.Fields.StateCode, ActivityPointer.Fields.StatusCode);
                policyMergeResult.AppendLine($"Updates::activities:{activities?.Count}");
                _logger.LogInfo($"Updates::activities:{activities?.Count}");

                SharePointDocumentLocationData sharePointDocumentLocationData = new SharePointDocumentLocationData(_context);
                var spDocumentLocations = sharePointDocumentLocationData.GetSharePointDocumentLocations(secondaryPolicyId, SharePointDocumentLocation.Fields.SharePointDocumentLocationId, SharePointDocumentLocation.Fields.RegardingObjectId);
                policyMergeResult.AppendLine($"Updates::spDocumentLocations:{spDocumentLocations?.Count}");
                _logger.LogInfo($"Updates::spDocumentLocations:{spDocumentLocations?.Count}");

                AnnotationData annotationData = new AnnotationData(_context);
                var annotations = annotationData.GetNotesByPolicy(secondaryPolicyId, Annotation.Fields.AnnotationId, Annotation.Fields.ObjectId);
                policyMergeResult.AppendLine($"Updates::Notes:{annotations?.Count}");
                _logger.LogInfo($"Updates::Notes:{annotations?.Count}");

                var tasks = new List<Task>();
                if (brokerOfRecordRequests?.Count > 0
                    || policyPlans?.Count > 0
                    || previousePolicies?.Count > 0
                    || parentPolicies?.Count > 0
                    || cases?.Count > 0
                    || activities?.Count > 0
                    || spDocumentLocations?.Count > 0
                    || annotations?.Count > 0)
                {
                    ExecuteMultipleInBatches(activities?.ToList<Entity>(), tasks, primaryPolicyId, ActivityPointer.EntityLogicalName, 100);
                    ExecuteMultipleInBatches(brokerOfRecordRequests?.ToList<Entity>(), tasks, primaryPolicyId, ER_BrokerOfRecordRequest.EntityLogicalName, 50);
                    ExecuteMultipleInBatches(policyPlans?.ToList<Entity>(), tasks, primaryPolicyId, ER_PolicyPlan.EntityLogicalName, 50);
                    ExecuteMultipleInBatches(previousePolicies?.ToList<Entity>(), tasks, primaryPolicyId, $"{HsL_Policy.EntityLogicalName}-Previouse", 50);
                    ExecuteMultipleInBatches(parentPolicies?.ToList<Entity>(), tasks, primaryPolicyId, $"{HsL_Policy.EntityLogicalName}-Parent", 50);
                    ExecuteMultipleInBatches(cases?.ToList<Entity>(), tasks, primaryPolicyId, Incident.EntityLogicalName, 50);
                    ExecuteMultipleInBatches(spDocumentLocations?.ToList<Entity>(), tasks, primaryPolicyId, SharePointDocumentLocation.EntityLogicalName, 50);
                    ExecuteMultipleInBatches(annotations?.ToList<Entity>(), tasks, primaryPolicyId, Annotation.EntityLogicalName, 50);
                    Task.WhenAll(tasks).Wait();
                }
                _logger.LogInfo($"****************** Completed Related Entities Update **********************");

                // Merge Sec Policy to Pri Policy
                UpdatePrimaryPolicy(primaryPolicyId, secondaryPolicyId, policyMergeResult);
                _logger.LogInfo($"****************** Completed Primary Policy Update **********************");

                // Mark Secondary Policy As Inactive and Set MasterId on it
                UpdateSecondaryPolicyAsInactive(primaryPolicyId, secondaryPolicyId);
                _logger.LogInfo($"****************** Completed Secondary Policy Update **********************");

                _logger.LogInfo($"policyMergeResult: {policyMergeResult.ToString()}");
                return policyMergeResult.ToString();
            }
            catch (Exception ex)
            {
                throw new InvalidPluginExecutionException(ex.Message, ex);
            }
        }

        private void UpdatePrimaryPolicy(Guid primaryPolicyId, Guid secondaryPolicyId, StringBuilder policyMergeResult)
        {
            _logger.LogTrace("Inside Policy Merge - UpdatePrimaryPolicy block");
            using var scope = _logger.BeginMethodScope();
            var policyData = new PolicyData(_context);
            var primaryPolicy = policyData.GetPolicyById(primaryPolicyId);
            var secondaryPolicy = policyData.GetPolicyById(secondaryPolicyId);
            var primaryUpdate = new Entity(HsL_Policy.EntityLogicalName, primaryPolicyId);

            string[] skipColumns = ["er_case_cov_id", "hsl_policynumber", "hsl_policyid", "hsl_name",
                "createdby", "createdon", "importsequencenumber", "modifiedby", "modifiedon",
                "overriddencreatedon", "statecode", "statuscode", "timezoneruleversionnumber",
                "utcconversiontimezonecode", "versionnumber",
                "er_associationid_update", "er_carrier_customer_id_update", "er_commissioncarrierid_update",
                "er_departmentid_update", "er_effectivedate_update", "er_eligibleemployees_update",
                "er_insurancecarrierid_update", "er_numenrolled_update", "er_paymentfrequencyid_update",
                "er_policynumberupdate", "er_renewaldate_update", "er_masterid"];

            // Copy value from Secondary -> Primary
            foreach (var attribute in secondaryPolicy.Attributes)
            {
                var attributeName = attribute.Key;
                var attributeValue = attribute.Value;

                // Skip unwanted/null columns 
                if (skipColumns.Contains(attributeName) || attributeValue == null)
                    continue;

                // Skip same value
                if (primaryPolicy.Attributes.TryGetValue(attributeName, out var primaryValue))
                {
                    if (primaryValue.AreValuesEqual(attributeValue))
                        continue;
                }
                primaryUpdate[attributeName] = attributeValue;
            }

            MapOtherFieldsOnPrimaryPolicy(primaryPolicy, secondaryPolicy, primaryUpdate, policyMergeResult);

            if (primaryUpdate.Attributes.Count > 0)
            {
                _context.SystemOrgService.Update(primaryUpdate);
                policyMergeResult.AppendLine($"Primary Policy Attributes Update Count:: {primaryUpdate.Attributes.Count}");
            }
        }
        private void MapOtherFieldsOnPrimaryPolicy(Entity primaryPolicy, Entity secondaryPolicy, Entity primaryUpdate, StringBuilder policyMergeResult)
        {
            var priCometId = primaryPolicy.GetAttributeValue<string>(HsL_Policy.Fields.ER_Case_CoV_Id);
            var secCometId = secondaryPolicy.GetAttributeValue<string>(HsL_Policy.Fields.ER_Case_CoV_Id);
            var priPolicyNumber = primaryPolicy.GetAttributeValue<string>(HsL_Policy.Fields.HsL_PolicyNumber);
            var secPolicyNumber = secondaryPolicy.GetAttributeValue<string>(HsL_Policy.Fields.HsL_PolicyNumber);
            if (!string.IsNullOrEmpty(priCometId) && string.IsNullOrEmpty(priPolicyNumber))
            {
                primaryUpdate[HsL_Policy.Fields.HsL_PolicyNumber] = secPolicyNumber;
                policyMergeResult.AppendLine($"PolicyNumber Updated(Primary CometId Exists):: {secPolicyNumber}");
            }
            else if (string.IsNullOrEmpty(priCometId) && string.IsNullOrEmpty(secCometId))
            {
                var priStatusReason = primaryPolicy.GetAttributeValue<OptionSetValue>(HsL_Policy.Fields.StatusCode);
                var secStatusReason = secondaryPolicy.GetAttributeValue<OptionSetValue>(HsL_Policy.Fields.StatusCode);
                var priStateCode = primaryPolicy.GetAttributeValue<OptionSetValue>(HsL_Policy.Fields.StateCode);
                var secStateCode = secondaryPolicy.GetAttributeValue<OptionSetValue>(HsL_Policy.Fields.StateCode);
                if (!priPolicyNumber.AreValuesEqual(secPolicyNumber))
                {
                    string newPolicyNumber = !string.IsNullOrEmpty(secPolicyNumber) ? secPolicyNumber : priPolicyNumber;
                    primaryUpdate[HsL_Policy.Fields.HsL_PolicyNumber] = newPolicyNumber;
                    policyMergeResult.AppendLine($"PolicyNumber Updated(Both CometId Empty):: newPolicyNumber: {newPolicyNumber}");
                }
                if (!priStatusReason.AreValuesEqual(secStatusReason) || !priStateCode.AreValuesEqual(secStateCode))
                {
                    primaryUpdate[HsL_Policy.Fields.StateCode] = secStateCode;
                    primaryUpdate[HsL_Policy.Fields.StatusCode] = secStatusReason;
                    policyMergeResult.AppendLine($"StateCode/StatusCode Updated(Both CometId Empty):: NewStatus:{secStateCode.Value}, New StatusReason:{secStatusReason.Value}");
                }
            }
        }
        private void UpdateSecondaryPolicyAsInactive(Guid primaryPolicyId, Guid secondaryPolicyId)
        {
            _logger.LogTrace("Inside Policy Merge - UpdateSecondaryPolicyAsInactive block");
            using var scope = _logger.BeginMethodScope();
            var secondaryUpdate = new Entity(HsL_Policy.EntityLogicalName, secondaryPolicyId);
            //if there are not fields to update on Primary policy then update secondary policy as inactive and set master id
            secondaryUpdate[HsL_Policy.Fields.StateCode] = HsL_PolicyState.Inactive.ToOptionSetValue();
            secondaryUpdate[HsL_Policy.Fields.StatusCode] = HsL_Policy_StatusCode.Inactive.ToOptionSetValue();
            secondaryUpdate[HsL_Policy.Fields.ER_MasterId] = new EntityReference(HsL_Policy.EntityLogicalName, primaryPolicyId);
            _context.SystemOrgService.Update(secondaryUpdate);
        }

        private void UpdateBORRequests(List<Entity> brokerOfRecordRequests, Guid primaryPolicyId, int batchSize = 50)
        {
            _logger.LogTrace("Inside Policy Merge - UpdateBORRequests block");
            using var scope = _logger.BeginMethodScope();
            try
            {
                if (brokerOfRecordRequests?.Count > 0)
                {
                    foreach (var bor in brokerOfRecordRequests)
                    {
                        var borToUpdate = new Entity(ER_BrokerOfRecordRequest.EntityLogicalName, bor.Id);
                        borToUpdate[ER_BrokerOfRecordRequest.Fields.ER_PolicyId] = new EntityReference(HsL_Policy.EntityLogicalName, primaryPolicyId);
                        _context.SystemOrgService.Update(borToUpdate);
                    }
                    _logger.LogInfo($"Updates::brokerOfRecordRequests:Success:{brokerOfRecordRequests?.Count}");
                }
            }
            catch (Exception ex)
            {
                _logger.LogInfo($"Updates::brokerOfRecordRequests:ERROR-> {ex.Message}");
                throw new Exception(ex.Message, ex);
            }
        }

        private void UpdatePolicyPlanRequests(List<Entity> policyPlans, Guid primaryPolicyId, int batchSize = 50)
        {
            _logger.LogTrace("Inside Policy Merge - UpdatePolicyPlanRequests block");
            using var scope = _logger.BeginMethodScope();
            try
            {
                if (policyPlans?.Count > 0)
                {
                    foreach (var policPlan in policyPlans)
                    {
                        var policPlanToUpdate = new Entity(ER_PolicyPlan.EntityLogicalName, policPlan.Id);
                        policPlanToUpdate[ER_PolicyPlan.Fields.ER_PolicyId] = new EntityReference(ER_PolicyPlan.EntityLogicalName, primaryPolicyId);
                        _context.SystemOrgService.Update(policPlanToUpdate);
                    }
                    _logger.LogInfo($"Updates::policyPlans:Success:{policyPlans?.Count}");
                }
            }
            catch (Exception ex)
            {
                _logger.LogInfo($"Updates::policyPlans:ERROR-> {ex.Message}");
                throw new Exception(ex.Message, ex);
            }
        }

        private void UpdatePreviousePolicyRequests(List<Entity> previousePolicies, Guid primaryPolicyId, int batchSize = 50)
        {
            _logger.LogTrace("Inside Policy Merge - UpdatePreviousePolicyRequests block");
            using var scope = _logger.BeginMethodScope();
            try
            {
                if (previousePolicies?.Count > 0)
                {
                    foreach (var policy in previousePolicies)
                    {
                        var prePolicyToUpdate = new Entity(HsL_Policy.EntityLogicalName, policy.Id);
                        prePolicyToUpdate[HsL_Policy.Fields.ER_PreviousPolicyId] = new EntityReference(HsL_Policy.EntityLogicalName, primaryPolicyId);
                        _context.SystemOrgService.Update(prePolicyToUpdate);
                    }
                    _logger.LogInfo($"Updates::previousePolicies:Success:{previousePolicies?.Count}");
                }
            }
            catch (Exception ex)
            {
                _logger.LogInfo($"Updates::previousePolicies:ERROR-> {ex.Message}");
                throw new Exception(ex.Message, ex);
            }
        }
        private void UpdateParentPolicyRequests(List<Entity> parentPolicies, Guid primaryPolicyId, int batchSize = 50)
        {
            _logger.LogTrace("Inside Policy Merge - UpdateParentPolicyRequests block");
            using var scope = _logger.BeginMethodScope();
            try
            {
                if (parentPolicies?.Count > 0)
                {
                    foreach (var policy in parentPolicies)
                    {
                        var parPolicyToUpdate = new Entity(HsL_Policy.EntityLogicalName, policy.Id);
                        parPolicyToUpdate[HsL_Policy.Fields.ER_ParentPolicyId] = new EntityReference(HsL_Policy.EntityLogicalName, primaryPolicyId);
                        _context.SystemOrgService.Update(parPolicyToUpdate);
                    }
                    _logger.LogInfo($"Updates::parentPolicies:Success:{parentPolicies?.Count}");
                }
            }
            catch (Exception ex)
            {
                _logger.LogInfo($"Updates::parentPolicies:ERROR-> {ex.Message}");
                throw new Exception(ex.Message, ex);
            }
        }

        private void UpdateCaseRequests(List<Entity> cases, Guid primaryPolicyId, int batchSize = 50)
        {
            _logger.LogTrace("Inside Policy Merge - UpdateCaseRequests block");
            using var scope = _logger.BeginMethodScope();
            try
            {
                if (cases?.Count > 0)
                {
                    foreach (var incident in cases)
                    {
                        var incidentToUpdate = new Entity(Incident.EntityLogicalName, incident.Id);
                        incidentToUpdate[Incident.Fields.ER_PolicyId] = new EntityReference(HsL_Policy.EntityLogicalName, primaryPolicyId);
                        _context.SystemOrgService.Update(incidentToUpdate);
                    }
                    _logger.LogInfo($"Updates::cases:Success:{cases?.Count}");
                }
            }
            catch (Exception ex)
            {
                _logger.LogInfo($"Updates::cases:ERROR-> {ex.Message}");
                throw new Exception(ex.Message, ex);
            }
        }

        private void UpdateSPLocationRequests(List<Entity> spDocumentLocations, Guid primaryPolicyId, int batchSize = 50)
        {
            _logger.LogTrace("Inside Policy Merge - UpdateSPLocationRequests block");
            using var scope = _logger.BeginMethodScope();
            try
            {
                if (spDocumentLocations?.Count > 0)
                {
                    foreach (var spLocation in spDocumentLocations)
                    {
                        var spLocationToUpdate = new Entity(SharePointDocumentLocation.EntityLogicalName, spLocation.Id);
                        spLocationToUpdate[SharePointDocumentLocation.Fields.RegardingObjectId] = new EntityReference(HsL_Policy.EntityLogicalName, primaryPolicyId);
                        _context.SystemOrgService.Update(spLocationToUpdate);
                    }
                    _logger.LogInfo($"Updates::spDocumentLocations:Success:{spDocumentLocations?.Count}");
                }
            }
            catch (Exception ex)
            {
                _logger.LogInfo($"Updates::spDocumentLocations:ERROR-> {ex.Message}");
                throw new Exception(ex.Message, ex);
            }

        }

        private void UpdateActivityRequests(List<Entity> activities, Guid primaryPolicyId, int batchSize = 50)
        {
            _logger.LogTrace("Inside Policy Merge - UpdateActivityRequests block");
            using var scope = _logger.BeginMethodScope();
            try
            {

                if (activities?.Count > 0)
                {
                    foreach (var activity in activities)
                    {
                        ActivityPointer ap = activity.ToEntity<ActivityPointer>();
                        if (ap.StateCode.Value == (int)ActivityPointerState.Open)
                        {
                            var activityToUpdate = new Entity(ap.ActivityTypeCode, activity.Id);
                            activityToUpdate[ActivityPointer.Fields.RegardingObjectId] = new EntityReference(HsL_Policy.EntityLogicalName, primaryPolicyId);
                            _context.SystemOrgService.Update(activityToUpdate);
                        }
                        else
                        {
                            var activityToUpdateForOpen = new Entity(ap.ActivityTypeCode, activity.Id);
                            activityToUpdateForOpen[ActivityPointer.Fields.StateCode] = ActivityPointerState.Open.ToOptionSetValue();
                            _context.SystemOrgService.Update(activityToUpdateForOpen);
                            _logger.LogInfo($"Updates::activities:Open Success:{ap.ActivityTypeCode}{activity.Id}");

                            var activityToUpdateForSetOldStatus = new Entity(ap.ActivityTypeCode, activity.Id);
                            activityToUpdateForSetOldStatus[ActivityPointer.Fields.StateCode] = ap.StateCode;
                            activityToUpdateForSetOldStatus[ActivityPointer.Fields.StatusCode] = ap.StatusCode;
                            activityToUpdateForSetOldStatus[ActivityPointer.Fields.RegardingObjectId] = new EntityReference(HsL_Policy.EntityLogicalName, primaryPolicyId);
                            _context.SystemOrgService.Update(activityToUpdateForSetOldStatus);
                            _logger.LogInfo($"Updates::activities:Set Old Status Success:{activities?.Count}");
                        }

                    }
                    _logger.LogInfo($"Updates::activities:Success:{activities?.Count}");
                }
            }
            catch (Exception ex)
            {
                _logger.LogInfo($"Updates::activities:ERROR-> {ex.Message}");
                throw new Exception(ex.Message, ex);
            }

        }

        private void UpdateAnnotations(List<Entity> notes, Guid primaryPolicyId, int batchSize = 50)
        {
            _logger.LogTrace("Inside Policy Merge - UpdateAnnotations block");
            using var scope = _logger.BeginMethodScope();
            try
            {
                if (notes?.Count > 0)
                {
                    foreach (var note in notes)
                    {
                        var noteToUpdate = new Entity(Annotation.EntityLogicalName, note.Id);
                        noteToUpdate[Annotation.Fields.ObjectId] = new EntityReference(HsL_Policy.EntityLogicalName, primaryPolicyId);
                        _context.SystemOrgService.Update(noteToUpdate);
                    }
                    _logger.LogInfo($"Updates::notes:Success:{notes?.Count}");
                }
            }
            catch (Exception ex)
            {
                _logger.LogInfo($"Updates::notes:ERROR-> {ex.Message}");
                throw new Exception(ex.Message, ex);
            }
        }

        private void ExecuteMultipleInBatches(List<Entity> entityList, List<Task> tasks, Guid primaryPolicyId, string targetEntity, int batchSize = 50)
        {
            if (entityList != null)
            {
                for (int i = 0; i < entityList.Count; i += batchSize)
                {
                    var batch = entityList
                        .Skip(i)
                        .Take(batchSize)
                        .ToList();
                    _logger.LogInfo($"Updates::targetEntity:{targetEntity}:Batch:{batch?.Count}");
                    switch (targetEntity)
                    {
                        case ER_BrokerOfRecordRequest.EntityLogicalName: tasks.Add(Task.Run(() => UpdateBORRequests(batch, primaryPolicyId))); break;
                        case ER_PolicyPlan.EntityLogicalName: tasks.Add(Task.Run(() => UpdatePolicyPlanRequests(batch, primaryPolicyId))); break;
                        case $"{HsL_Policy.EntityLogicalName}-Previouse": tasks.Add(Task.Run(() => UpdatePreviousePolicyRequests(batch, primaryPolicyId))); break;
                        case $"{HsL_Policy.EntityLogicalName}-Parent": tasks.Add(Task.Run(() => UpdateParentPolicyRequests(batch, primaryPolicyId))); break;
                        case Incident.EntityLogicalName: tasks.Add(Task.Run(() => UpdateCaseRequests(batch, primaryPolicyId))); break;
                        case ActivityPointer.EntityLogicalName: tasks.Add(Task.Run(() => UpdateActivityRequests(batch, primaryPolicyId))); break;
                        case SharePointDocumentLocation.EntityLogicalName: tasks.Add(Task.Run(() => UpdateSPLocationRequests(batch, primaryPolicyId))); break;
                        case Annotation.EntityLogicalName: tasks.Add(Task.Run(() => UpdateAnnotations(batch, primaryPolicyId))); break;
                        default: break;
                    }
                }
            }
        }

        private void ValidatePolicyMerge(Guid secondaryPolicyId)
        {
            var policyData1 = new PolicyData(_context);
            var secondaryPolicy = policyData1.GetPolicyById(secondaryPolicyId, HsL_Policy.Fields.ER_Case_CoV_Id);
            if (!string.IsNullOrEmpty(secondaryPolicy.GetAttributeValue<string>(HsL_Policy.Fields.ER_Case_CoV_Id)))
            {
                throw new Exception("The Secondary Policy must not have a Comet Coverage ID.");
            }
        }

        public string DeletePolicies(string[] policyIds)
        {
            string result = JsonSerializer.Serialize(new { result = 1, message = string.Empty });
            var errors = new List<string>();

            _logger.LogTrace("Inside Policy Delete - Start");

            foreach (var policyId in policyIds)
            {
                try
                {
                    _context.SystemOrgService.Delete(HsL_Policy.EntityLogicalName, new Guid(policyId));
                    _logger.LogTrace(string.Format("Inside Policy Delete - Policy with Id {0} got deleted", policyId));
                }
                catch (Exception ex)
                {
                    _logger.LogInfo($"DeletePolicies::notes:ERROR-> {ex.Message}");
                    errors.Add(ex.Message);
                }
            }

            if (errors.Count > 0)
                return JsonSerializer.Serialize(new { result = 0, message = String.Join(", ", errors) });

            _logger.LogTrace("Inside Policy Delete - End");
            return result;
        }
    }
}

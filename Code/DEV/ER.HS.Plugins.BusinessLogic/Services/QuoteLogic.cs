using ER.HS.Plugins.BusinessLogic.Common;
using ER.HS.Plugins.BusinessLogic.Data;
using ER.HS.Plugins.BusinessLogic.Services;
using Microsoft.Xrm.Sdk;
using System;
using System.Security.Cryptography.Pkcs;

namespace ER.HS.Plugins.BusinessLogic.Lead;

public interface IQuoteLogic
{
    //  void SetOpportunityBPFStageAndQuoteStage(Quote target, string message, Quote quotePostImage = null);
    void SetOpportunityBPFStageAndQuoteStage(ITargetItem<Quote> target, string message, Quote quotePostImage = null);
}
public class QuoteLogic(IXrmContext context) : IQuoteLogic
{
    private readonly IXrmContext _context = context;
    private readonly IHslLogger _logger = context.Logger;

    public void SetOpportunityBPFStageAndQuoteStage(ITargetItem<Quote> target, string message, Quote quotePostImage = null)
    {
        _logger.LogTrace("Inside Quote - SetOpportunityBPFStageAndQuoteStage block");
        using var scope = _logger.BeginMethodScope();
        var quoteEntity = target.Input;

        Guid? opportunityId = quoteEntity.OpportunityId != null ? quoteEntity.OpportunityId.Id : quotePostImage?.OpportunityId?.Id;
        //Ignore Requote as on Requote we are creating new Quote with Status as New
        if (opportunityId.HasValue && quoteEntity.StatusCode.Value != (int)Quote_StatusCode.Requoted)
        {

            OpportunityData oppData = new OpportunityData(_context);
            var opportunity = oppData.GetOpportunityById(opportunityId.Value, Opportunity.Fields.StateCode, Opportunity.Fields.StatusCode, Opportunity.Fields.ER_InformationVerified, Opportunity.Fields.ER_EarliestQuoteStageCode);
            if (opportunity != null && opportunity.ER_InformationVerified?.Value == (int)Opportunity_ER_InformationVerified.Yes)
            {
                _logger.LogInfo($"Inside Quote - ER_InformationVerified - {(int)Opportunity_ER_InformationVerified.Yes}");
                return;
            }

            if (opportunity.StateCode.Value == (int)OpportunityState.Lost || opportunity.StateCode.Value == (int)OpportunityState.Won)
            {
                _logger.LogInfo($"Inside Quote - Found Opportunity as  Won/Lost- {opportunity.StateCode.Value}");
                throw new Exception("The related Opportunity is already Closed. Please reopen the Opportunity to proceeed.");
            }

            int? lowestQuoteStatusValue = GetLowestQuoteStatusCode(opportunityId.Value);
            _logger.LogInfo($"Inside Quote - lowestQuoteStatusValue - {lowestQuoteStatusValue}");

            if (lowestQuoteStatusValue.HasValue && lowestQuoteStatusValue > 0)
            {
                if (lowestQuoteStatusValue != opportunity.ER_EarliestQuoteStageCode?.Value)
                {
                    Entity opportunityEntity = new Entity(Opportunity.EntityLogicalName, opportunity.Id);
                    opportunityEntity[Opportunity.Fields.ER_EarliestQuoteStageCode] = new OptionSetValue(lowestQuoteStatusValue.Value);
                    _context.SystemOrgService.Update(opportunityEntity);
                    _logger.LogInfo($"Inside Quote - Update Earliest Quote Stage on Oportunity - completed.");
                }
                var bpfQuoteStatusCodes = GetBPFStageAndQuoteStatusCodeList();
                Guid? stageId = bpfQuoteStatusCodes.FirstOrDefault(s => s.quotestatuscode.Contains(lowestQuoteStatusValue.Value))?.stageid;
                if (stageId.HasValue)
                {
                    _logger.LogInfo($"Inside Quote - stageId - {lowestQuoteStatusValue}");
                    EROpportunitySaleProcessData erOpportunitySaleProcessData = new EROpportunitySaleProcessData(_context);
                    //NOTE: BPF ID found same accross all environemnts - "cfc36f6a-7427-f011-8c4e-000d3a310c66", varified on DEV vs QA.
                    var bpfProcess = erOpportunitySaleProcessData.GetOpportunitySaleProcess(opportunityId.Value, Guid.Parse("cfc36f6a-7427-f011-8c4e-000d3a310c66"), ER_OpportunitySalesProcess.Fields.ActiveStageId);
                    if (bpfProcess != null && bpfProcess.ActiveStageId?.Id != stageId.Value)
                    {
                        _logger.LogInfo($"Inside Quote - Set Process Active Stage- {stageId.Value}");
                        Entity entity = new Entity(ER_OpportunitySalesProcess.EntityLogicalName, bpfProcess.Id);
                        entity[ER_OpportunitySalesProcess.Fields.ActiveStageId] = new EntityReference("processstage", stageId.Value);
                        _context.SystemOrgService.Update(entity);
                    }
                }
            }
        }
    }

    private int? GetLowestQuoteStatusCode(Guid opportunityId)
    {
        _logger.LogTrace("Inside Quote - GetLowestQuoteStatusCode block");
        using var scope = _logger.BeginMethodScope();
        QuoteData quoteData = new QuoteData(_context);
        var quotes = quoteData.GetQuotesByOpportunityId(opportunityId, Quote.Fields.StatusCode);
        int[] quoteStatusCodes = quotes?.Where(x => x.StatusCode.Value != (int)Quote_StatusCode.Requoted)?.Select(x => x.StatusCode.Value)?.ToArray();

        int[] lowToHighQuoteStatusCode = GetLowToHighQuoteStatusCodes();
        int? lowestQuoteStatusValue = quoteStatusCodes?
           .Where(v => lowToHighQuoteStatusCode.Contains(v))
           .OrderBy(v => Array.IndexOf(lowToHighQuoteStatusCode, v))
           .FirstOrDefault();
        return lowestQuoteStatusValue;
    }

    private ERProcessStageQuoteStatusCode[] GetBPFStageAndQuoteStatusCodeList()
    {
        //NOTE: BPF Id and stageid found same through out the environments, verified on DEV vs QA, so hardcoded here.
        _logger.LogTrace("Inside Quote - GetBPFStageAndQuoteStatusCodeList block");
        using var scope = _logger.BeginMethodScope();
        return new ERProcessStageQuoteStatusCode[] {
              new ERProcessStageQuoteStatusCode{
                stagename= "New",
                stageid= EROpportunitySalesProcessParam.ProcessStage_New_Id,
                quotestatuscode = [(int)Quote_StatusCode.New]
              },
              new ERProcessStageQuoteStatusCode{
                stagename= "Gathering Info",
                stageid= EROpportunitySalesProcessParam.ProcessStage_GatheringInfo_Id,
                quotestatuscode = [(int)Quote_StatusCode.ReviewinProgress, (int)Quote_StatusCode.PendingInfofromAgency]
              },
              new ERProcessStageQuoteStatusCode{
                stagename= "Quoting",
                stageid= EROpportunitySalesProcessParam.ProcessStage_Quoting_Id,
                quotestatuscode = [(int)Quote_StatusCode.InternalQuoting,
                                                (int)Quote_StatusCode.SubmittedtoCarrier,
                                                (int)Quote_StatusCode.SubmittedPendingInfofromAgency,
                                                (int)Quote_StatusCode.ReceivedfromCarrier,
                                                (int)Quote_StatusCode.ProposalBuild]
              },
              new ERProcessStageQuoteStatusCode{
                stagename= "Deciding",
                stageid= EROpportunitySalesProcessParam.ProcessStage_Deciding_Id,
                quotestatuscode = [(int)Quote_StatusCode.ProposalSenttoAgencyAE,
                                                (int)Quote_StatusCode.Accepted,
                                                (int)Quote_StatusCode.DTQ,
                                                (int)Quote_StatusCode.RejectedLost]
              }
            };
    }

    private int[] GetLowToHighQuoteStatusCodes()
    {
        _logger.LogTrace("Inside Quote - GetLowToHighQuoteStatusCodes block");
        using var scope = _logger.BeginMethodScope();
        return [(int)Quote_StatusCode.New,
                (int)Quote_StatusCode.ReviewinProgress,
                (int)Quote_StatusCode.PendingInfofromAgency,
                (int)Quote_StatusCode.InternalQuoting,
                (int)Quote_StatusCode.SubmittedtoCarrier,
                (int)Quote_StatusCode.SubmittedPendingInfofromAgency,
                (int)Quote_StatusCode.ReceivedfromCarrier,
                (int)Quote_StatusCode.ProposalBuild,
                (int)Quote_StatusCode.ProposalSenttoAgencyAE,
                (int)Quote_StatusCode.Accepted,
                (int)Quote_StatusCode.DTQ,
                (int)Quote_StatusCode.RejectedLost]
         ;
    }
}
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
using System.ServiceModel;
using System.Security.Principal;
using System.Text;
using System.Threading;
using System.Threading.Tasks;

namespace ER.HS.Plugins.BusinessLogic.Services
{
    public interface IAgentService
    {
        void SetOwnerAsTeamByDivision(ITargetItem<ER_Agent> target);
    }

    public class AgentLogic(IXrmContext context) : IAgentService
    {
        private readonly IXrmContext _context = context;
        private readonly IHslLogger _logger = context.Logger;


        public void SetOwnerAsTeamByDivision(ITargetItem<ER_Agent> target)
        {
            _logger.LogTrace("Inside agent - SetOwnerAsTeamByDivision block");
            using var scope = _logger.BeginMethodScope();
            var agent = target.Input;
            Guid teamId = agent.ER_BranchChoice?.Value == (int)ER_Branch.MBA
                    ? Guid.Parse("3c9aa632-07ec-f011-8544-0022480c2e81")//MBA - Service Team : This TeamId is part of SEED data so hardcoded
                    : Guid.Parse("316c7ecb-07ec-f011-8544-000d3a311731");//National - Service Team : This TeamId is part of SEED data so hardcoded

            agent.OwnerId = new EntityReference(Team.EntityLogicalName, teamId);
        }

    }
}

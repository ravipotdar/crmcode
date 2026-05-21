using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ER.HS.Plugins.BusinessLogic.Common
{
    internal class ERProcessStageQuoteStatusCode
    {
        public string stagename { get; set; }
        public Guid stageid { get; set; }
        public int[] quotestatuscode { get; set; }
    }

    /// <summary>
    /// //NOTE: BPF Id and stageid found same through out the environments, verified on DEV vs QA, so hardcoded here.
    /// </summary>
    internal static class EROpportunitySalesProcessParam
    {
        public static Guid ProcessId = Guid.Parse("cfc36f6a-7427-f011-8c4e-000d3a310c66");
        public static Guid ProcessStage_New_Id = Guid.Parse("925666a2-baf9-43a7-b1b8-b8e058268f9d");
        public static Guid ProcessStage_GatheringInfo_Id = Guid.Parse("2338f779-0222-4062-9299-1fd82fd2a05e");
        public static Guid ProcessStage_Quoting_Id = Guid.Parse("450801b4-e143-44e4-9678-6a72197a5578");
        public static Guid ProcessStage_Deciding_Id = Guid.Parse("fcfa4d30-1cc9-4620-b4a7-ec179ea87b93");
    }
}

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ER.HS.Plugins.BusinessLogic.Common
{
    public class EmailUnsecureConfigSettings
    {
        public string ITEmailAddress { get; set; }
        public string PhishingEmailSubject { get; set; }
        public string DefaultCaseAccountId { get; set; }
    }
}

using System.Diagnostics.CodeAnalysis;

namespace ER.HS.Plugins.ConsoleApp.Core;

public class DeveloperSettings
{
    public string TestClass { get; set; } = null!;
    public string OrgName { get; set; } = null!;
    public string UserName { get; set; } = null!;
    public LogLevel LogLevel { get; set; } = LogLevel.Info;
    public string? Indent { get; set; } = "  ";
    public bool LaunchLogFile { get; set; } = true;

    public string? ClientId { get; set; } = null!;
    public string? ClientSecret { get; set; } = null!;
    public string? TenantId { get; set; } = null!;
    

    [MemberNotNull(nameof(TestClass))]
    [MemberNotNull(nameof(OrgName))]
    [MemberNotNull(nameof(UserName))]
    public void Validate()
    {
        if (TestClass == null)
        {
            throw new InvalidOperationException("TestClass is not set");
        }

        if (OrgName == null)
        {
            throw new InvalidOperationException("OrgName is not set");
        }

        if (UserName == null)
        {
            throw new InvalidOperationException("UserName is not set");
        }
    }
}
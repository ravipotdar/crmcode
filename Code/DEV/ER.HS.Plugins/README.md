# ER.HS.Plugins 
- Traditional style plugins assembly that merges all assemblies down into one.
- `ER.HS.Plugins.csproj` file is in the new SDK-style format
- [LangVersion](https://docs.microsoft.com/en-us/dotnet/csharp/language-reference/configure-language-version) in the csproj file is set to `Latest` and [PolySharp](https://github.com/Sergio0694/PolySharp) is installed, so you can use nearly all of the latest C# features. If some team members cannot compile the project, you can try downgrading to `<LangVersion>11.0</LangVersion>`.
- Nullability is enabled in the csproj file. 
  - [Nullable reference types](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/nullable-reference-types) 
  - [Embracing nullable reference types](https://devblogs.microsoft.com/dotnet/embracing-nullable-reference-types/)
- To easily push the assembly to the org, update the url in `deployPluginAssembly.ps1`.  Open a terminal to the `ER.HS.Plugins` directory and run the script with `. .\deployPluginAssembly.ps1`.  Note that the command begins with a `. ` (dot then a space); calling it this way will keep your connection available in session which will be reused the next time you run the script.



Add some pros/cons to Stage-based named vs Logic named plugins
- Async plugins
	- We don't want a failure in one plugin to stop the execution of the other plugins.

- Sync
	Pros to stage-based naming
		- fewer registrations
		- If in a VERY simple implementation, then it can be clean and easy.
	Cons
		- Debugging - I want to debug one aspect of the plugin, but I have to step through all of the plugins to get to the one I want to debug.
		- Extra handling of filtering attributes
		- Less granular control over what business logic can be easily enabled/disabled.
		- Can't control the execution order of underlying business logic.
		- I want my plugins to be named meaningfully
		- Filtering Plugin trace viewer - analyzing the trace logs is next to impossible.
		- Could potentially lead to poor performance.
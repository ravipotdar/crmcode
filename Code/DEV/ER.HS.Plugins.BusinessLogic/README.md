# Introduction 
This is a dual-build project intended to share business logic between .NET Framework 4.6.2 (for plugin development) and the latest .NET versions.

If you are building business logic to be shared outside of plugins (e.g. shared by different Azure functions), then it is recommended that you create a class library and use the latest version of .NET (.NET 8 at the time of writing).

## Limitations
We are limited to C# version 7.3 because that is the latest version supported by .NET Framework 4.6.2.

# Getting Started
Most business logic should reside in this library.  Your classes should be implemented to support constructor dependency injection (DI).  You may not benefit from this when making calls from a plugin, but if the same logic is being called from an Azure function, then you will be able to benefit from DI.

This class library will not be deployed directly to any destinations.  It will be compiled into the output of your primary logic.  Typically this will be either a plugin or an Azure function.

# Build and Test
Most logic in this class library should be covered by automated unit tests.  The project may have different code coverage requirements.  You can run the automated unit tests in Visual Studio via your favorite test runner.  The automated unit tests should also be executed as part of the pipeline build process - primarily to ensure that your changes have not introduced a regression.

# Contribute
Contributions to this project can be made in a feature branch created from the main branch.  Once testing and documentation are complete, then you can submit a Pull Request (PR) to request that your changes be merged in to the main branch.  Best practice is to ensure that your feature branch is up-to-date (i.e., 0 commits behind the PR destination branch - typically the main branch).

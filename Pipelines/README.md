# Purpose
The pipelines here were copied from Hitachi ALM Templates as defined in the [Environment Strategy](https://dev.azure.com/usii/Hitachi/_wiki/wikis/Hitachi%20ALM%20Best%20Practices/2728/Environment-Strategy?anchor=option-1%3A-simple) wiki.

# /Templates Folder
These are all template pipelines.  A template pipeline is just a yml file that defines a either a set of steps, jobs, or stages.  You should not need to edit any of these, just copy them to your project and then use the DEV/CORE pipelines listed below as examples.

# How do I implement the templates in my project?
Please review the [Getting Started](https://dev.azure.com/usii/Hitachi/_wiki/wikis/Hitachi%20ALM%20Best%20Practices/2729/Getting-Started-with-ALM) wiki to see what setup is required before using these templates.

To use the yml pipelines here, you should do the following:
- Copy all the yml files in `/Pipelines` including the `/Pipelines/Templates` folder
- Modify the `core-*` and `dev-*` templates with your parameters
- If you have additional _source_ environments, copy the `dev-*` yml files and adjust the parameters
- Then in Azure DevOps create new YAML-based pipelines for each of the `core-*` and `dev-*` pipelines you created (you don't need to create one for the `*-build-crm-code-steps-template.yml`)
- Update the `*-build-crm-code-steps-template.yml` file to contain your project's code build steps

The idea is that the /Templates yml files are 100% parameterized so it should be rare that they need to be modifed, but there's nothing preventing you from doing so if you need something outside of the default.

Instead, you create _new_ yml files for each _source_ environment.  In this project you can see that there's only `core-*` and `dev-*` yml files because CORE and DEV are both unmanaged with all other environments managed.  These pipelines already contain all the _target_ environments to deploy to.

# How do I use the pipelines?
- (MANUAL/NIGHTLY) Use the `*-extract-crm.yml` pipeline to export, extract, and check in solutions/data.  This will trigger a PR to the source branch (typically `develop`)
- (AUTOMATIC) When the PR completes, the `*-build-deploy-crm-nightly.yml` will trigger which will re-build the solutions from source control, publish them as artifacts, and queue them up for deployment to test environments
- (MANUAL) When you want to go to PROD or environments higher than QA, you manually create a PR from `develop` to `main`.
- (AUTOMATIC) When the PR from `develop` to `main` completes, the `*-tag-crm.yml` will trigger and tag the branch with the version of the solutions
- (AUTOMATIC) When tag creation is complete, the `*-build-deploy-crm.yml` will trigger which will re-build the solutions from that tag, publish them as artifacts, and queue them up for deployment to _all_ environments
- (MANUAL/PR) Use the `*-build-crm-code.yml` pipeline to trigger on PR to verify developer PRs for code compile before PRs can complete.

NOTE: the `*-build-crm-code-steps-template.yml` file is used to add your code-build steps - buliding a VS solution, VSCode project, or whatever you need.

# How do I sequence the CORE/DEV pipelines?
You may run into the situation where you need to deploy both CORE and DEV for a deployment.  This can be tricky because these solutions must be imported in a specific order.

For nightly deployments of both CORE and DEV, a simple solution is to stagger the schedule for CORE and DEV by a few hours - this is what this sample project does.  For example, CORE can execute at 1 AM ET and DEV can execute at 4 AM ET.  This gives CORE a full 3 hours to complete before the DEV process begins.  Another option would be to sequence the steps in a _combined_ CORE+DEV pipeline.  This takes a little more knowledge of YML and you may run into issues with auto-completion of PRs and PR creation being asynchronous.

For your STG, UAT, or PROD deployments, you merge `develop` into `main` (as described in the ALM standards) which may trigger _both_ the CORE and DEV deployment pipelines at the same time.  You can overcome this by applying a manual validation task in your manual deployment pipeline to always require a user to allow an import to proceed - this is the approach this sample project uses.  In this scenario it may _not_ be a good idea to combine the CORE+DEV pipelines since the merge may pick up the wrong version of CORE to deploy.  For example, you may want to deploy latest DEV with a 2-versions-back CORE.

Finally, a last resort would be to place a manual validation on all environments to ensure nothing is auto-deployed.  This works great for your go-lives, but not great for nightly builds. If you have some questions, please reach out to the Quality Review team for guidance.

# Examples
This project contains a working example of the templates.  Below is a quick description of the example pipelines setup for testing the templates.

## DEV
There are 6 pipelines for DEV:

- `dev-build-crm-code-steps-template.yml` - Template is used to perform Visual Studio builds or other code-build steps and will be used as part of the CRM Solution build pipeline
- `dev-build-crm-code.yml` - Pipeline used to build all code to validate build success. Triggered when a PR is _created_ to DEV.
- `dev-build-deploy-crm-nightly.yml` - Pipeline used to build and deploy nightly from develop the DEV solutions to QA.  Triggered when a PR completes against develop.
- `dev-build-deploy-crm.yml` - Pipeline used to build and deploy from a tag in main the DEV solutions to QA, UAT, and PROD.  Triggered when a new tag is created in main.
- `dev-extract-crm.yml` - Pipeline used to export, extract, and check-in the solutions from DEV.  Scheduled nightly.
- `dev-tag-crm.yml` - Pipeline used to tag main when a PR completes in main.  Triggered when a PR is completed against main.

## CORE
There are 4 pipelines for CORE since we aren't doing any development in CORE (only schema changes)

- `core-build-deploy-crm-nightly.yml` - Pipeline used to build and deploy nightly from develop the CORE solution(s) to DEV and QA.  Triggered when a PR completes against develop.
- `core-build-deploy-crm.yml` - Pipeline used to build and deploy from a tag in main the CORE solutions to DEV, QA, UAT, and PROD.  Triggered when a new tag is created in main.
- `core-extract-crm.yml` - Pipeline used to export, extract, and check-in the solution(s) from CORE.  Scheduled nightly.
- `core-tag-crm.yml` - Pipeline used to tag main when a PR completes in main.  Triggered when a PR is completed against main.

# General
If you have more DEV-QA environments, please duplicate the DEV pattern above.
If you have a CORE QA environment, then the CORE pipelines should mirror what the DEV pipelines do
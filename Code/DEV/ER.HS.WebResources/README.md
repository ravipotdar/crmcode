# Overview
This project is for transpiling typescript into javascript that will be unsed in Model Driven Apps on the Power Platform.
### Benefits
* Type checking when writing code (no more typos)
* Intellisense when writing code (includes Xrm intellisense and the code you write)
* Automatic namespaces (using the publisher prefix & filename)
* Code bundling to allow code re-use  
* Code bundling to reduces the number webresources that need to be included on a form to 1
* es-linting specific to the PowerPlatform
### How it works
1. You create **TyepScript** (*.ts) files in the `src\code` folder.   
1. npm is then used execute webpack
1. Webpack will transpile the **TypeScript**, bundle the code into one javascript file, place that file in  the `er_\scripts`.
# Requirements
* node & npm  (https://nodejs.org/en/download/)
* VS Code (recommended) (https://code.visualstudio.com/)
  * ESLint extension (https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)
# How to Build
1. 'abc' is just placeholder text for your publisher prefix, do a find and replace to set it to the value you will be using 
1. `npm install`
1. `npm run build`  
To auto build on save use `npm run start`  
To build the production version use `npm run dist`
### Building from Visual Studio Code
`<ctrl><shift>b` - This automatically runs the `npm install`  and `npm run build` commands.

`<alt>t` then `r` - to see all build tasks
### Building from Visual Studio 2022
The .esproj file can be opened by VS2022 (17.5).  Visual Studio will execute `npm install` & `npm run build` when building.

### Building with MSBUILD or dotnet
`msbuild` & `dotnet build` will also execute `npm install` & `npm run build`.

# Adding a new javascript file
1. Create the file in `src/code` folder as typescript file (.ts).  
The filename (minus extension) will also be the module name (aka namespace).   So if you add `account.ts`,  you get a file named `er_/scripts/account.js` that has a namespace of `abc.account.*`  
**NOTE:** the casing on the filename is important, as it will carry over to the namespace (eg `workOrder.ts` will have the namespace `abc.workOrder`)
1. `npm run build` 
# Using the javascript WebResource in a Model Driven form
1. After executing `npm run build` and generating your .js file, add/update that .js file as web resource in Dynamics
2. Navigate to the form editor for the form you are working with, go to "Form Properties" and then "Events".
3. Add an event handler. Specify event type "On Load" (for example) and pick the web resource library from step 1.
4. Function will be defined as "{namespace}.{tableSchemaName}.{onLoadFunctionName}". For example, "abc.account.onLoad". NOTE: "tableSchemaName" is actually the name of the typescript file, which should be identical.
5. Make sure both "Enabled" and "Pass execution context as first parameter" are checked.
6. Save and publish the form.
# Using Fiddler to test 
In the AutoResponder tab
1. Check Enable rules
1. Check Unmatched requests passthrough
1. Rule Editor
    1. ``` REGEX:.+/er_\/(scripts|assets)/(.*)```
    1. ``` c:\workspace\projects\ABC\System\Development\Source\WebResources\er_\$1\$2 ```  
    (update the folder location to match your system)


# CI/CD (DevOps) Pipelines 
You can/should transplie the typescript in your CI/CD pipeline (and don't checkin the ```er_``` folder).  

Sample of what I use in DevOps pipelines
```
parameters:
  - name: WebResourcesDir
    displayName: WebResourcesDir
    type: string
    default: Source/WebResources


- task: NodeTool@0
  displayName: Install Node JS tools
  inputs:
    versionSpec: '20.x'
- script: npm install
  workingDirectory: ${{ parameters.WebResourcesDir }}
  displayName: "WebResources Restore"
## Fail the build if there are any ESLint errors
#- script: npx eslint ./src/code/**
#  workingDirectory: ${{ parameters.WebResourcesDir }}
#  displayName: "WebResources ESLint"
- script: npm run dist
  workingDirectory: ${{ parameters.WebResourcesDir }}
  displayName: "WebResources Build"
```
The transpiled javascript should then be mapped into you solution file  [see more info](https://docs.microsoft.com/en-us/power-platform/alm/solution-packager-tool#use-the-map-command-argument)

# ECMAScript version
The traget version in the tsconfig.json is set to the lowest common supported device by Microsoft. If your implementation supports all newer devices this can be changed to a later version.

# package.json & package-lock.json
The original template of this project didn't include a package-lock.json.   When you first execute `npm install` you will get the latest compatible version of the dependencies.  This will also generate a package-lock.json and it should be checked into your code repository. This will help ensure all transpiles use the same libraries.

# Using with the HSL Javascript Library
If you want to use the HSL Javascript library,  you'll need first connected to the HSL NPM feed, then use this command to have the type definitions added to the project. 

```npm install --save-dev @hsl-opic/hsljslibrarytypes```

You also need to manually include the HSL library on the form configuration.
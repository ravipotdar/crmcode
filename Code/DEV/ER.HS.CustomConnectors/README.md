# Editing a Custom Connector using Paconn CLI

This guide explains how to edit and update a custom connector in
Microsoft Power Platform using the [Paconn CLI](https://learn.microsoft.com/en-us/connectors/custom-connectors/paconn-cli).
Refer Power Platform Sample [Samples](https://github.com/microsoft/PowerPlatformConnectors/tree/dev)
------------------------------------------------------------------------

## Prerequisites

-   [Visual Studio Code](https://code.visualstudio.com/) installed
-   [Python](https://www.python.org/downloads/) installed
-   [paconn](https://learn.microsoft.com/en-us/connectors/custom-connectors/paconn-cli) installed

------------------------------------------------------------------------

## Steps

### 1. Install Paconn CLI

Follow the installation guide here:\
[Paconn CLI
Documentation](https://learn.microsoft.com/en-us/connectors/custom-connectors/paconn-cli)

### 2. Log in

Run the following command to authenticate:

``` bash
paconn login
```

### 3. Download the Connector

Use the command below to download an existing connector:

``` bash
paconn download
```

### 4. Validate Connector Files

Validate the definition and settings files using:

``` bash
paconn validate --api-def apiDefinition.swagger.json
paconn validate -s settings.json
```

### 5. Update Connector

Make changes to the connector's settings, definition, or icon, then run:

``` bash
paconn update --api-prop apiProperties.json --api-def apiDefinition.swagger.json --icon icon.png -s settings.json
```

------------------------------------------------------------------------

## Notes

-   Ensure you have the correct file paths for `apiProperties.json`,
    `apiDefinition.swagger.json`, `settings.json`, and `icon.png`.
-   Run validation before updating to avoid errors.
-   The custom connectors under `Code\DEV\ER.HS.CustomConnectors` are for reference only and may not always be in sync with those in the Solution. Always refer to the connectors in the Solution, and update this folder whenever possible to maintain consistency.
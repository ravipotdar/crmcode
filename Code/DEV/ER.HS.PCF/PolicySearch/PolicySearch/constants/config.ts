export const CONFIG = {
    CARRIER_ENTITY: "account",
    CARRIER_MIN_CHARS: 2,
    CARRIER_FETCH_TOP: 10,
    DEBOUNCE_MS: 300,
    DATE_FORMAT: "MM/dd/yyyy",
    MAX_RESULTS: 100,
    DEFAULT: {
        PolicySearchConfiguration: "{\"pagesize\":10,\"resultsize\":100}"
    },
    GRID_COLUMN: {
        CommissionCarrierField: 'commissionCarrier',
        PolicyNumberField: 'policyNumber',
        InsuredField: 'insured',
        InsuranceTypeField: 'insuranceType',
        CreatedOnField: 'createdOn',
        CreatedByField: 'createdBy',
        AgencyField: 'agency',
        EffectiveDateField: 'effectiveDate',
        CometIdField: 'cometId',
        LastPaidToField: 'lastPaidTo',
        StateField: 'state',
        OfficeField: 'office',
        NBEffectiveDate: 'nbEffectiveDate'
    },
    FETCHXML: {
        LINEOFCOVERAGECODE__TEPLATE:
            `<fetch>
                <entity name="stringmap">
                <attribute name="attributevalue" />
                <attribute name="value" />
                <filter>
                    <condition attribute="objecttypecode" operator="eq" value="11162" />
                    <condition attribute="langid" operator="eq" value="1033" />
                    <condition attribute="attributename" operator="eq" value="er_lineofcoveragecode" />
                </filter>
                <order attribute="value" />
                </entity>
            </fetch>`,
        HSL_STATE_TEMPLATE:
            `<fetch>
                <entity name="hsl_state">
                    <attribute name="hsl_name" />
                    <attribute name="hsl_stateid" />
                    <filter>
                    <condition attribute="statecode" operator="eq" value="0" />
                    </filter>
                    <order attribute="hsl_name" />
                </entity>
            </fetch>`,
        ER_OFFICE_TEMPLATE:
            `<fetch>
                <entity name="er_office">
                    <attribute name="er_name" />
                    <attribute name="er_officeid" />
                    <filter>
                    <condition attribute="statecode" operator="eq" value="0" />
                    </filter>
                    <order attribute="er_name" />
                </entity>
            </fetch>`,
        ACTIVECARRIER_FILTER_TEMPLATE: `"<filter type='and'><condition attribute='{valueField}' operator='like' value='{sValue}' /></filter>"`,
        HSL_POLICY_FILTER_TEMPLATE:
            `<fetch top="{resultsize}">
                <entity name="{entityName}">
                    <attribute name="hsl_policyid" />
                    <attribute name="hsl_policynumber" />
                    <attribute name="hsl_name" />
                    <attribute name="er_insuredname" />
                    <attribute name="hsl_effectivedate" />
                    <attribute name="er_lastpaidto" />
                    <attribute name="er_case_cov_id" />
                    <attribute name="createdby" />
                    <attribute name="er_lineofcoveragecode" />
                    <attribute name="er_lineofcoveragecodename" />
                    <attribute name="er_newbusinesseffectivedate" />
                    <attribute name="er_branch" />
                    <attribute name="createdon" />
                    <filter type="and">
                        {customFilters}
                    </filter>
                     <link-entity name="er_office" from="er_officeid" to="er_officeid" link-type="outer" alias="offices">
                        <attribute name="er_name" />
                        <attribute name="er_officeid" />
                    </link-entity>
                    <link-entity name="hsl_state" from="hsl_stateid" to="er_stateid" link-type="outer" alias="states">
                        <attribute name="hsl_name" />
                        <attribute name="hsl_stateid" />
                    </link-entity>
                    <link-entity name="account" from="accountid" to="er_agencyid" link-type="outer" alias="agency">
                        <attribute name="name" />
                        <attribute name="accountid" />
                    </link-entity>
                    <link-entity name="account" from="accountid" to="hsl_groupid" link-type="outer" alias="group">
                        <attribute name="accountid" />
                        <attribute name="name" />
                    </link-entity>
                    <link-entity name="account" from="accountid" to="er_commissioncarrierid" link-type="outer" alias="carrier">
                        <attribute name="accountid" />
                        <attribute name="name" />
                    </link-entity>
                    <link-entity name="systemuser" from="systemuserid" to="createdby" link-type="outer" alias="createdbyuser">
                        <attribute name="systemuserid" />
                        <attribute name="fullname" />
                    </link-entity>
                    <link-entity name="account" from="accountid" to="er_insurancecarrierid" link-type="outer" alias="insurred">
                        <attribute name="accountid" />
                        <attribute name="name" />
                    </link-entity>
                </entity>
            </fetch>`
    },
    VIEWS: {
        ActiveCarrierId: '3693a5c7-a455-f011-877a-7ced8d21b8eb' // Active Carriers default view
    }
};
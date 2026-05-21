import { IDropdownOption } from "@fluentui/react";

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
        PolicyStatus: 'policyStatus',
        InsuredCarrierField: 'insuredCarrier',
        OriginationDateField: 'originationDate',
        PolicyNumberField: 'policyNumber',
        AgencyField: 'agency',
        CometAccountField: 'cometAccount',
        InsuredField: "insured",
        SicField: 'sic',
        LineOfBusinessField: 'lineOfBusiness',
        StreetField: 'street',
        CityField: 'city',
        ZipField: 'zip',
        PolicyStateField: 'policyState',
        OfficeField: 'office',
        AccountStateField: "accountState",
    },
    FETCHXML: {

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
        HSL_POLICY_FILTER_TEMPLATE:
            `<fetch top="{resultsize}">
                <entity name="{entityName}">
                <attribute name="hsl_policyid" />
                    <attribute name="er_branch" />
                    <attribute name="er_branchname" />
                    <attribute name="statuscode" />
                    <attribute name="er_case_cov_id" />
                    <attribute name="er_insurancecarrierid" />
                    <attribute name="er_insurancecarrieridname" />
                    <attribute name="er_originationdate" />
                    <attribute name="hsl_policynumber" />
                    <attribute name="hsl_name" />
                    <attribute name="er_agencyid" />
                    <attribute name="er_officeid" />
                    <attribute name="er_acct_num" />
                    <attribute name="er_insuredname" />
                    <attribute name="er_stateid" />
                    <attribute name="hsl_lineofbusinessid" />
                    <attribute name="hsl_lineofbusinessidname" />
                    <attribute name="er_status" />                    
                    <filter type="and">
                        <condition attribute="er_acct_num" operator="not-null" />
                        {customFilters}
                    </filter>
                    <order attribute="er_originationdate" descending="true" />
                    <link-entity name="account" from="accountid" to="hsl_groupid" link-type="outer" alias="account">
                        <attribute name="accountid" />
                        <attribute name="address1_city" />
                        <attribute name="address1_line1" />
                        <attribute name="address1_line2" />
                        <attribute name="address1_line3" />
                        <attribute name="address1_postalcode" />
                        <attribute name="name" />
                        <attribute name="sic" />
                        <attribute name="hsl_stateid" />
                        <attribute name="er_accounttypechoice" />
                        <attribute name="er_employergroupname" />
                        <link-entity name="hsl_state" from="hsl_stateid" to="hsl_stateid" link-type="outer" alias="accountstate">
                            <attribute name="hsl_abbreviation" />
                        </link-entity>
                    </link-entity>
                    <link-entity name="er_office" from="er_officeid" to="er_officeid" link-type="outer" alias="offices">
                        <attribute name="er_name" />
                        <attribute name="er_officeid" />
                    </link-entity>
                    <link-entity name="hsl_state" from="hsl_stateid" to="er_stateid" link-type="outer" alias="policystate">
                        <attribute name="hsl_stateid" />
                        <attribute name="hsl_abbreviation" />
                    </link-entity>
                    <link-entity name="account" from="accountid" to="er_agencyid" link-type="outer" alias="agency">
                        <attribute name="name" />
                        <attribute name="accountid" />
                    </link-entity>
                    <link-entity name="account" from="accountid" to="hsl_groupid" link-type="outer" alias="group">
                        <attribute name="accountid" />
                        <attribute name="name" />
                    </link-entity>
                    <link-entity name="account" from="accountid" to="er_insurancecarrierid" link-type="outer" alias="carrier">
                        <attribute name="name" />
                        <attribute name="accountid" />
                    </link-entity>
                    <link-entity name="systemuser" from="systemuserid" to="createdby" link-type="outer" alias="createdbyuser">
                        <attribute name="systemuserid" />
                        <attribute name="fullname" />
                    </link-entity>
                    <link-entity name="hsl_lineofbusiness" from="hsl_lineofbusinessid" to="hsl_lineofbusinessid" link-type="outer" alias="lineofbusiness">
                        <attribute name="hsl_lineofbusinessid" />
                        <attribute name="hsl_name" />
                    </link-entity>
                </entity>
            </fetch>`,

    },
};

export const BranchOptions: IDropdownOption[] = [
    { key: '51', text: 'Emerson Rogers' },
    { key: '52', text: 'MBA' },
];
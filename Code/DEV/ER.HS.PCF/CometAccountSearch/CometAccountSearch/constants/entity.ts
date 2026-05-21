export const ENTITY_NAME = {
  ACCOUNT: "account",
  ACCOUNTS: "accounts",
  POLICY: "hsl_policy",
  POLICIES: "hsl_policies",
  HSL_STATE: 'hsl_state',
  HSL_STATES: 'hsl_states',
  ER_OFFICE: 'er_office',
  ER_FLOWQUEUE: 'er_flowqueue',
  ENVIRONMENTVARIAVLEVALUE: 'environmentvariablevalue',
  HSL_LINEOFBUSINESSES: 'hsl_lineofbusiness'

};

export const ENTITIES = {
  ACCOUNT: {
    AccountName: 'name',
    AccountType: 'er_accounttypechoice',
    CometAccountNumber: 'er_acct_num',
    Street: 'address1_line1',
    City: 'address1_city',
    State: '_hsl_stateid_value',
    StateName: '_hsl_stateid_value@OData.Community.Display.V1.FormattedValue',
    Zip: 'address1_postalcode',
    Sic: 'sic',
    Branch: 'er_divisioncode',
    StateId: 'hsl_stateid',
    EmployerGroupName: 'er_employergroupname',
    Division: 'er_divisioncode',
    StateLookup: 'hsl_stateid@odata.bind',
  },
  HSL_STATE: {
    Name: 'hsl_name',
    StateId: 'hsl_stateid'
  },
  ER_OFFICE: {
    Name: 'er_name',
    OfficeId: 'er_officeid'
  },
  ER_FLOWQUEUE: {
    ER_EndTime: 'er_endtime',
    ER_EntityId: 'er_entityid',
    ER_EntityIdName: 'er_entityidname',
    ER_ErrorMeesage: 'er_errormeesage',
    ER_FlowQueueId: 'er_flowqueueid',
    ER_FlowSignature: 'er_flowsignature',
    ER_Name: 'er_name',
    ER_Request: 'er_request',
    ER_Response: 'er_response',
    ER_EntityId_Account: 'er_entityid@odata.bind',
    ER_EntityId_Value: '_er_entityid_value',
    Statecode: 'statecode',
    Statuscode: 'statuscode',
    Modifiedon: 'modifiedon'
  },
  HSL_POLICY: {
    Hsl_policyid: 'hsl_policyid',
    Er_lineofcoveragecode: 'er_lineofcoveragecode',
    Er_lineofcoveragecodename: 'er_lineofcoveragecodename',
    Er_stateid: 'er_stateid',
    Er_stateidname: 'er_stateidname',
    Er_officeid: 'er_officeid',
    Er_officeidname: 'er_officeidname',
    Er_commissioncarrieridname: 'er_commissioncarrieridname',
    Er_commissioncarrierid: 'er_commissioncarrierid',
    Hsl_policynumber: 'hsl_policynumber',
    Er_agencyidname: 'er_agencyidname',
    Er_branch: 'er_branch',
    Er_branchName: 'er_branchname',
    Er_lastpaidto: 'er_lastpaidto',
    Er_insuredname: 'er_insuredname',
    Hsl_groupidname: 'hsl_groupidname',
    Hsl_effectivedate: 'hsl_effectivedate',
    Er_newbusinesseffectivedate: 'er_newbusinesseffectivedate',
    Statecode: 'statecode',
    Name: 'hsl_name'
  },
  HSL_LINEOFBUSINESSES: {
    Er_InsuredType: 'er_insuredtype'
  }
}
export const ENTITY_NAME = {
  ACCOUNT: "account",
  POLICY: "hsl_policy",
  POLICIES: "hsl_policies",
  LINE_OF_COVERAGE: "er_lineofcoveragecode",
  STRINGMAP: "stringmap",
  HSL_STATE: 'hsl_state',
  ER_OFFICE: 'er_office',
  ER_UNASSIGNEDBUSSINESS: 'er_unassignedbusiness',
};

export const ENTITIES = {
  ACCOUNT: {
    Name: 'name'
  },
  HSL_STATE: {
    Name: 'hsl_name',
    StateId: 'hsl_stateid'
  },
  ER_OFFICE: {
    Name: 'er_name',
    OfficeId: 'er_officeid'
  },
  ER_UNASSIGNEDBUSSINESS: {
    ER_PolicyId: 'er_policyid@odata.bind'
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
  }
}
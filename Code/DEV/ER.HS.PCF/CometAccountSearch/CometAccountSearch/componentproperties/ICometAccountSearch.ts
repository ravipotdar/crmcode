import { IColumn, Sticky } from "@fluentui/react";
import { IInputs } from "../generated/ManifestTypes";

export interface ICometAccountSearchProp {
  context: ComponentFramework.Context<IInputs>;
  name: string,
  accountId: ComponentFramework.PropertyTypes.Property,
  branch: string,
  configuration: string
}

export interface ISearchFilters {
  accountName: string;
  street: string;
  city: string;
  states: string[];
  sic: string;
  zip: string;
  branch: string;
  cometAccountNumber: string;
  accountType: number;
  searchConfiguration: ISearchConfiguration
}

export interface IAccountRecord {
  accountName: string,
  cometAccountNumber: string,
  branch: string,
  street: string
  city: string,
  stateName: string,
  stateId: string,
  zip: string,
  sic: string
  accountType: number,
  employerGroupName: string,
  division: string
}

export interface EntityData {
  id: string;
  name: string;
  entityType: string
}

export interface ISearchConfiguration {
  pageSize: number;
  resultSize: number;
  filterDelay: number;
  flowQStatusSyncDelay: number;
  flowQStatusSyncAttempts: number;
  minCharactersForSearch: number;
}

export interface ISortDetailsListColumns {
  sortedItems: IGridRecord[];
  columns: IColumn[];
}

export interface IEnabledFilters {
  accountName: boolean;
  street: boolean;
  city: boolean;
  states: boolean;
  sic: boolean;
  zip: boolean;
  branch: boolean;
  cometAccountNumber: boolean;
  accountType: boolean;
  searchConfiguration: boolean;
}

export interface ITextFieldFilters {
  accountName: string;
  street: string;
  city: string;
  zip: string;
  sic: string;
}

export interface IGridRecord {
  policyId: string;
  policyStatus: string;
  originationDate: string;
  policyNumber: string | undefined;
  policyName: string;
  employerName: string;
  insuredName: string;
  accountName: string;
  agency: string | null;
  cometAccount: string | null;
  cometAccountId: string | null;
  insured: string;
  sic: string | null;
  policyState: string | null;
  policyStateId: string | null;
  lineOfBusiness: string | null;
  city: string | null;
  street: string | null;
  zip: string | null;
  office: string | null;
  accountType: number;
  accountState: string | null;
  accountStateId: string | null;
  insuredCarrier: string | null;
  insuredCarrierId: string | null;
}


export interface ISearchRecord {
  policyId: string;
  policyNumber: string;
  policyName: string;
  branch: string;
  branchname: string;
  accountNumber: string;
  insuredName: string;
  originationDate: string;
  statusCode: string;
  statusCodeName: string;
  caseCoverageId: string;
  erStatus: string;
  accountType: string;
  officeName: string | null;
  officeId: string | null;
  accountStateName: string | null;
  accountStateId: string | null;
  policyStateName: string | null;
  policyStateId: string | null;

  agencyAccountId: string | null;
  agencyName: string | null;
  groupAccountId: string | null;
  groupName: string | null;
  lineOfBusinessId: string | null;
  lineOfBusinessIdName: string | null;

  accountId: string | null;
  accountName: string | null;
  street: string | null;
  street2: string | null;
  street3: string | null;
  city: string | null;
  zip: string | null;
  sic: string | null;
  insuredCarrier: string | null;
  insuredCarrierId: string | null;
}

export interface IPolicyEntityDefination {
  "hsl_policyid": string;
  "hsl_policynumber": string;
  "hsl_name": string;
  "er_branch": string;
  "er_cometbranchname": string;
  "er_acct_num": string;
  "er_insuredname": string;
  "er_stateid": string;
  "_er_stateid_value": string;
  "policystate.hsl_stateid": string;
  "policystate.hsl_abbreviation"?: string;
  "er_originationdate": string;
  "er_case_cov_id": string;
  "statuscode": string;
  "statuscodename": string;
  "er_status": string;
  "offices.er_name"?: string;
  "offices.er_officeid"?: string;
  "account.hsl_stateid"?: string;
  "accountstate.hsl_abbreviation"?: string;
  "agency.accountid"?: string;
  "agency.name"?: string;
  "group.accountid"?: string;
  "carrier.accountid"?: string;
  "carrier.name"?: string;
  "insurred.accountid"?: string;
  "insurred.name"?: string;
  "lineofbusiness.hsl_lineofbusinessid"?: string;
  "lineofbusiness.hsl_name"?: string;
  "account.accountid": string;
  "account.name": string;
  "account.address1_line1": string;
  "account.address1_line2": string;
  "account.address1_line3": string;
  "account.address1_city": string;
  "account.address1_postalcode": string;
  "account.sic": string;
  "account.er_accounttypechoice": string;
  "account.er_employergroupname"?: string;

}

export interface IFlowQueueRequest {
  er_errormeesage: string;
  er_flowsignature: string;
  er_endtime: string | null;
  er_request: string;
  er_response: string;
  statecode: number;
  statuscode: number;
  [key: string]: string | number | null; // Index signature allows dynamic properties if needed
}

export interface IFlowQueueRespone {
  flowqueueid: string | null,
  errormeesage: string;
  flowsignature: string;
  endtime: string | null;
  request: string;
  response: IRespose | null;
  statecode: number;
  statuscode: number;
  statuscodename: string;
  [key: string]: string | number | null | IRespose; // Index signature allows dynamic properties if needed
}

export interface IRespose {
  acct_num: string,
  message: string,
  success: string;
}

export interface IAccountUpdateRecord {
  er_acct_num: string;
  er_skipsendtoncs: boolean;
  [key: string]: string | number | boolean | null;
}

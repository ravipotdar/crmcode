import { IColumn } from "@fluentui/react";
import { IInputs } from "../generated/ManifestTypes";

export interface IGridPolicyRecord {
  policyId: string;
  commissionCarrier: string | null;
  policyNumber: string | undefined;
  policyName:string;
  insured: string;
  insuranceType: string;
  createdOn: string | null;
  createdBy: string | null;
  agency: string | null;
  effectiveDate: string;
  nbEffectiveDate: string;
  cometId: string;
  lastPaidTo: string | null;
  state: string | null;
  office: string | null;

}

export interface IPolicyRecord {
  policyId: string;
  policyNumber: string;
  policyName:string;
  insuredName: string;
  effectiveDate: string;
  lastPaidTo: string | null;
  caseCoverageId: string;
  createdBy: string;
  lineOfCoverageCode: string;
  lineOfCoverageCodeName: string;
  newBusinessEffectiveDate: string;
  branch: string;
  createdOn: string;

  officeName: string | null;
  officeId: string | null;
  stateName: string | null;
  stateId: string | null;

  agencyAccountId: string | null;
  agencyName: string | null;
  groupAccountId: string | null;
  groupName: string | null;
  carrierAccountId: string | null;
  carrierName: string | null;

  createdByUserId: string | null;
  createdByUserFullName: string | null;

  insurerAccountId: string | null;
  insurerName: string | null;
}
export interface PolicyEntityDefination {
  "hsl_policyid": string;
  "hsl_policynumber": string;
  "hsl_name": string;
  "er_insuredname": string;
  "hsl_effectivedate": string;
  "er_lastpaidto": string | null;
  "er_case_cov_id": string;
  "createdby": string;
  "er_lineofcoveragecode": string;
  "er_lineofcoveragecode@OData.Community.Display.V1.FormattedValue": string;
  "er_newbusinesseffectivedate": string;
  "er_branch": string;
  "createdon": string;
  "offices.er_name"?: string;
  "offices.er_officeid"?: string;

  "states.hsl_name"?: string;
  "states.hsl_stateid"?: string;

  "agency.accountid"?: string;
  "agency.name"?: string;

  "group.accountid"?: string;
  "group.name"?: string;

  "carrier.accountid"?: string;
  "carrier.name"?: string;

  "createdbyuser.systemuserid"?: string;
  "createdbyuser.fullname"?: string;

  "insurred.accountid"?: string;
  "insurred.name"?: string;
}
export interface IPolicyFilters {
  carrier: string;
  policy: string;
  agency: string;
  insured: string;
  branch: string;
  createdOn: Date | undefined;
  insuranceType: string[];
  paymentStatus: string;
  states: string[];
  offices: string[];
  policySearchConfiguration: IPolicySearchConfiguration
}
export interface PolicyEntityRecord {
  er_commissioncarrierid: string;
  hsl_policynumber: string;
  er_insuredname: string;
  er_agencyid: string;
  er_lineofcoveragecode: string;
  hsl_effectivedate: string;
  er_lastpaidto?: string;
  er_branch: string;
  er_stateid: string;
  er_officeid: string;
}

export interface IPolicySearchProps {
  carrier?: string;
  policyNumber?: string;
  agency?: string;
  insured?: string;
  branch: string;
  effectiveDate?: Date | undefined;
  onSelectPolicy?: (policyId: ComponentFramework.LookupValue) => void;
  context: ComponentFramework.Context<IInputs>;
  policySearchConfiguration: string
}

export interface OptionSetOption {
  key: number;
  text: string;
}

export interface IPolicySearchConfiguration {
  pagesize: number;
  resultsize: number;
  filterdelay:number
}
export interface ISortDetailsListColumns {
  sortedItems: IGridPolicyRecord[];
  columns: IColumn[];
}

export interface IEnabledFilters {
  carrier: boolean;
  policy: boolean;
  agency: boolean;
  insured: boolean;
  createdOn: boolean;
  insuranceType: boolean;
  paymentStatus: boolean;
  states: boolean;
  offices: boolean;
  branch: boolean;
  policySearchConfiguration: boolean;
}
export interface ITextFieldPolicyFilters {
  policy: number;
  agency: string;
  insured: string;
}
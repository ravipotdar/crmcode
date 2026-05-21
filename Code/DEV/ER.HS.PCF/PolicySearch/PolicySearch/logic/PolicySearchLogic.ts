import * as React from "react";
import { LABELS } from "../constants/labels";
import { parsePolicySearchConfiguration } from "../utility/utility";
import { IEnabledFilters, IGridPolicyRecord, IPolicyFilters, IPolicyRecord, IPolicySearchConfiguration, IPolicySearchProps } from "../componentproperties/IPolicySearch";

export class PolicySearchLogic {
    _props: IPolicySearchProps;
    constructor(props: IPolicySearchProps) {
        this._props = props;
    }

    public InitializePolicyFilters() {
        return React.useState<IPolicyFilters>({
            carrier: this._props.carrier ?? "",
            policy: this._props.policyNumber ?? "",
            agency: this._props.agency ?? "",
            insured: this._props.insured ?? "",
            branch: this._props.branch ?? [],
            createdOn: this._props.effectiveDate,
            insuranceType: [],
            paymentStatus: "unpaid",
            states: [],
            offices: [],
            policySearchConfiguration: parsePolicySearchConfiguration(this._props.policySearchConfiguration) ?? { pagesize: 10, resultsize: 500, filterdelay:300 }
        });

    }

    public InitializeEnableFilters() {
        return React.useState<IEnabledFilters>({
            carrier: true,
            policy: true,
            agency: true,
            insured: true,
            createdOn: true,
            insuranceType: true,
            paymentStatus: true,
            states: true,
            offices: true,
            branch: true,
            policySearchConfiguration: true
        });
    }

    public GetActiveFilters(filters: IPolicyFilters, enabledFilters: IEnabledFilters) {
        return Object.keys(filters).reduce((acc, key) => {
            if (enabledFilters[key as keyof typeof enabledFilters]) {
                switch (key) {
                    case LABELS.carrierKey:
                    case LABELS.policyKey:
                    case LABELS.agencyKey:
                    case LABELS.insuredKey:
                    case LABELS.branchKey:
                    case LABELS.paymentStatusKey:
                        acc[key] = filters[key] as string;
                        break;
                    case LABELS.createdOnKey:
                        acc[key] = filters[key] as Date | undefined;
                        break;
                    case LABELS.insuranceTypeKey:
                    case LABELS.statesKey:
                    case LABELS.officesKey:
                        acc[key] = filters[key] as string[];
                        break;
                    case LABELS.policySearchConfigurationKey:
                        acc[key] = filters[key] as IPolicySearchConfiguration;
                        break;
                    default:
                        break;
                }
            }
            return acc;
        }, {} as IPolicyFilters);
    }

    public MapFilteredPolicyRecords(records: IPolicyRecord[]) {
        return records.map(item => {
            const policy: IGridPolicyRecord = {
                policyId: item.policyId,
                commissionCarrier: item.carrierName,
                policyNumber: item.policyNumber,
                policyName:item.policyName,
                insured: item.insuredName ?? item.groupName,
                insuranceType: item.lineOfCoverageCodeName,
                createdOn: item.effectiveDate,
                createdBy: item.createdByUserFullName,
                agency: item.agencyName,
                effectiveDate: item.effectiveDate,
                nbEffectiveDate: item.newBusinessEffectiveDate,
                cometId: item.caseCoverageId,
                lastPaidTo: item.lastPaidTo,
                state: item.stateName,
                office: item.officeName,
            };
            return policy;
        });
    }

    public CopyAndSort<T>(items: T[], columnKey?: string, isSortedDescending?: boolean): T[] {
        const key = columnKey as keyof T;
        return [...items].sort((a: T, b: T) => {
            if (a[key] < b[key]) {
                return isSortedDescending ? 1 : -1;
            }
            if (a[key] > b[key]) {
                return isSortedDescending ? -1 : 1;
            }
            return 0;
        });
    }
}
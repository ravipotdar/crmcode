import { LABELS } from "../constants/labels";
import { ENTITIES, ENTITY_NAME } from "../constants/entity";
import { parseSearchConfiguration } from "../utility/utility";
import { CometAccountSearchService } from "../service/CometAccountSearchService";
import { AccountType, AccountUpdateBy } from "../constants/enum";
import { IAccountRecord, IAccountUpdateRecord, ICometAccountSearchProp, IEnabledFilters, IFlowQueueRequest, IFlowQueueRespone, IGridRecord, ISearchConfiguration, ISearchFilters, ISearchRecord } from "../componentproperties/ICometAccountSearch";

export class CometAccountSearchLogic {
    _props: ICometAccountSearchProp;
    _searchService: CometAccountSearchService;
    _searchConfiguration: ISearchConfiguration;

    constructor(props: ICometAccountSearchProp) {
        this._props = props;
        this._searchService = new CometAccountSearchService(props.context);
        this._searchConfiguration = parseSearchConfiguration(this._props.configuration) ?? this.InitializeSearchConfiguration();
    }

    private InitializeSearchConfiguration(): ISearchConfiguration {
        return { pageSize: 10, resultSize: 500, filterDelay: 400, flowQStatusSyncDelay: 5000, flowQStatusSyncAttempts: 5000, minCharactersForSearch: 2 }
    }

    public InitializeFilters(accountRecord: IAccountRecord | undefined, branch: string): ISearchFilters {
        const accountName = accountRecord?.accountType == AccountType.EmployerGroup && accountRecord?.employerGroupName ? accountRecord?.employerGroupName : accountRecord?.accountName;
        return {
            accountName: accountName ?? "",
            street: accountRecord?.street ?? "",
            city: accountRecord?.city ?? "",
            states: accountRecord?.stateId ? [accountRecord.stateId] : [],
            branch: branch,
            sic: accountRecord?.sic ?? "",
            zip: accountRecord?.zip ?? "",
            cometAccountNumber: accountRecord?.cometAccountNumber ?? "",
            accountType: accountRecord?.accountType ?? 0,
            searchConfiguration: this._searchConfiguration
        };

    }

    public InitializeEnableFilters(accountRecord: IAccountRecord | undefined): IEnabledFilters {
        return {
            accountName: !!accountRecord?.accountName,
            street: false,
            city: false,
            states: !!accountRecord?.stateId,
            sic: !!accountRecord?.sic,
            zip: !!accountRecord?.zip,
            branch: true,
            cometAccountNumber: true,
            accountType: true,
            searchConfiguration: true
        };

    }

    public GetActiveFilters(filters: ISearchFilters, enabledFilters: IEnabledFilters) {
        return Object.keys(filters).reduce((acc, key) => {
            if (enabledFilters[key as keyof typeof enabledFilters]) {
                switch (key) {
                    case LABELS.accountNameKey:
                    case LABELS.streetKey:
                    case LABELS.cityKey:
                    case LABELS.branchKey:
                        acc[key] = filters[key] as string;
                        break;
                    case LABELS.zipKey:
                    case LABELS.sicKey:
                        acc[key] = filters[key];
                        break;
                    case LABELS.statesKey:
                        acc[key] = filters[key] as string[];
                        break;
                    case LABELS.searchConfigurationKey:
                        acc[key] = filters[key] as ISearchConfiguration;
                        break;
                    case LABELS.accountTypeKey:
                        acc[key] = filters[key] as number;
                        break;
                    case LABELS.cometAccountNumberKey:
                        acc[key] = filters[key];
                        break;
                    default:
                        break;
                }
            }
            return acc;
        }, {} as ISearchFilters);
    }

    public MapFilteredRecords(records: ISearchRecord[]) {
        return records.map(item => {
            const policy: IGridRecord = {
                policyId: item.policyId,
                policyNumber: item.policyNumber,
                policyName: item.policyName,
                insured: item.groupName ?? item.accountName ?? item.insuredName,
                lineOfBusiness: item.lineOfBusinessIdName,
                agency: item.agencyName,
                originationDate: item.originationDate,
                policyState: item.policyStateName,
                policyStateId: item.policyStateId,
                policyStatus: item.erStatus,
                cometAccount: item.accountNumber,
                cometAccountId: item.accountId,
                sic: item.sic,
                city: item.city,
                street: [item.street, item.street2, item.street3].filter(Boolean).join(" "),
                zip: item.zip,
                office: item.officeName,
                insuredName: item.insuredName ?? '',
                employerName: item.groupName ?? '',
                accountName: item.accountName ?? '',
                accountType: item.accountType as unknown as number ?? 0,
                accountStateId: item.accountStateId,
                accountState: item.accountStateName,
                insuredCarrier: item.insuredCarrier,
                insuredCarrierId: item.insuredCarrierId
            };
            return policy;
        });
    }

    public CopyAndSort<T>(items: T[], columnKey?: string, isSortedDescending?: boolean): T[] {
        const key = columnKey as keyof T;
        return [...items].sort((a: T, b: T) => {
            const aValue = a[key];
            const bValue = b[key];

            // Handle null or undefined values
            const aIsNull = aValue == null || aValue === '';
            const bIsNull = bValue == null || bValue === '';

            if (aIsNull && !bIsNull) return 1;  // a is null, b is not
            if (!aIsNull && bIsNull) return -1; // b is null, a is not

            // If both are null or non-null, perform normal comparison
            if (aValue < bValue) return isSortedDescending ? 1 : -1;
            if (aValue > bValue) return isSortedDescending ? -1 : 1;
            return 0;
        });
    }


    public async GetAccountDetails(accountId: string): Promise<[IAccountRecord, IFlowQueueRespone]> {
        const flowQueueRespone = await this.GetFlowQueueRecordStatus(accountId);
        const accountRecord = await this._searchService.GetAccountDetails(accountId);
        return [accountRecord, flowQueueRespone]
    }

    public async GetPolicyRecords(filters: ISearchFilters): Promise<ISearchRecord[]> {
        const policyRecords = await this._searchService.GetPolicyRecords(filters);
        return this.sortSearchRecords(policyRecords, filters);
    }

    public async CreateNCSCometAccount(accountId: string): Promise<string> {
        let flowQueueId = '';
        try {
            flowQueueId = await this._searchService.CreateFlowQueueEntry(accountId);
        } catch (error) {
            console.log(error);
        }
        return flowQueueId;
    }

    public async GetFlowQueueRecordStatus(accountId: string): Promise<IFlowQueueRespone> {

        return await this._searchService.GetFlowQueueRecordStatus(accountId);
    }

    public async LinkCometAccount(accountId: string, policyRecord: IGridRecord, accountUpdateBy: AccountUpdateBy, accountType: AccountType | undefined): Promise<boolean> {

        try {

            const record: IAccountUpdateRecord = {
                er_acct_num: policyRecord.cometAccount ?? '',
                er_skipsendtoncs: true
            };

            if (accountUpdateBy === AccountUpdateBy.InsuredName) {

                switch (accountType) {
                    case AccountType.Individual:
                    case AccountType.Medicare:
                        record.name = policyRecord.accountName != "" && policyRecord.accountName ? policyRecord.accountName : policyRecord.insuredName;
                        break;
                    case AccountType.EmployerGroup:
                        record.er_employergroupname = policyRecord.employerName != "" && policyRecord.employerName ? policyRecord.employerName : policyRecord.insuredName;
                }

                if (policyRecord.accountState)
                    record.address1_stateorprovince = policyRecord.accountState;

                if (policyRecord.accountStateId)
                    record[ENTITIES.ACCOUNT.StateLookup] = `/${ENTITY_NAME.HSL_STATES}(${policyRecord.accountStateId})`;

            } else if (accountUpdateBy === AccountUpdateBy.AccountName) {
                record.er_skipsendtoncs = false;
                record.er_activepolicies = 1;
            }

            if (policyRecord.zip)
                record.address1_postalcode = policyRecord.zip ?? ''

            const result = await this._props.context.webAPI.updateRecord(ENTITY_NAME.ACCOUNT, accountId, record);
            const updatedId = result.id;
            console.log(`Record updated: ${updatedId}`);
            return true;
        } catch (error) {
            console.log(error);
        }

        return false;
    }

    public sortSearchRecords(records: ISearchRecord[], filters: ISearchFilters): ISearchRecord[] {
        const fieldMapping: { hasValue: boolean; sortField: keyof ISearchRecord }[] = [
            { hasValue: !!filters.street?.trim(), sortField: "street" },
            { hasValue: !!filters.city?.trim(), sortField: "city" },
            { hasValue: !!(filters.states && filters.states.length > 0), sortField: "accountStateId" },
            { hasValue: !!filters.zip?.trim(), sortField: "zip" },
            { hasValue: !!filters.sic?.trim(), sortField: "sic" },
        ];

        const entry = fieldMapping.find(x => x.hasValue);
        if (!entry) return records; // no relevant filter → no sort

        const { sortField } = entry;

        return [...records].sort((a, b) => {
            const rawA = a[sortField];
            const rawB = b[sortField];

            const aHasValue = rawA != null && String(rawA).trim() !== "";
            const bHasValue = rawB != null && String(rawB).trim() !== "";

            // Records with value first, records without value last
            if (aHasValue && !bHasValue) return -1;
            if (!aHasValue && bHasValue) return 1;
            if (!aHasValue && !bHasValue) return 0; // both empty → equal

            // Both have value → sort alphabetically (case‑insensitive)
            const aVal = String(rawA).toLowerCase();
            const bVal = String(rawB).toLowerCase();
            return aVal.localeCompare(bVal);
        });
    }
}
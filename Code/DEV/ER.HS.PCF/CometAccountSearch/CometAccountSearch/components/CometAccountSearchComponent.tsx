import * as React from "react"
import { useBoolean, useId } from '@fluentui/react-hooks';
import { Delay } from "../utility/utility";
import { LABELS } from "../constants/labels";
import { DropdownComponent } from "./DropdownComponent";
import { BranchOptions, CONFIG } from "../constants/config";
import { CometAccountSearchLogic } from "../logic/CometAccountSearchLogic";
import { AccountType, AccountUpdateBy, DropdownType, FlowQueueStatusCode } from "../constants/enum";
import { IAccountRecord, ICometAccountSearchProp, IEnabledFilters, IFlowQueueRespone, IGridRecord, ISearchFilters, ISortDetailsListColumns, ITextFieldFilters } from "../componentproperties/ICometAccountSearch";
import { Checkbox, ComboBox, DetailsList, DetailsListLayoutMode, IColumn, IComboBox, IComboBoxOption, IComboBoxStyles, IDropdownOption, ITooltipHostStyles, IconButton, Label, Link, Overlay, PrimaryButton, SelectionMode, Spinner, SpinnerSize, Stack, TextField, TooltipDelay, TooltipHost, classNamesFunction } from "@fluentui/react"
import "../css/style.css";
import { MESSAGES } from "../constants/messages";

export const CometAccountSearchComponent: React.FC<ICometAccountSearchProp> = (props) => {

    const tooltipId = useId('tooltip');
    const styles: Partial<ITooltipHostStyles> = { root: { display: 'block' } };
    const calloutProps = { gapSpace: 0 };
    // const [isOverlayVisible, { toggle: toggleIsOverlayVisible }] = useBoolean(false);
    const [isOverlayVisible, setIsOverlayVisible] = React.useState<boolean>(false);
    const comboBoxStyles: Partial<IComboBoxStyles> = { root: { maxWidth: 300 } };

    const searchLogic = React.useMemo(() => new CometAccountSearchLogic(props), [props]);
    const accountIdValue = React.useMemo(() => { return props.accountId?.raw?.[0]?.id ?? props.accountId?.raw ?? ''; }, [props.accountId]);

    const [accountRecord, setAccountRecord] = React.useState<IAccountRecord>();
    const [loading, setLoading] = React.useState<boolean>(false);
    const [localZip, setLocalZip] = React.useState<string>();
    const [localSic, setLocalSic] = React.useState<string>();
    const [localCity, setLocalCity] = React.useState<string>();
    const [localStreet, setLocalStreet] = React.useState<string>();
    const [currentPage, setCurrentPage] = React.useState<number>(0);
    const [localStateId, setLocalStateId] = React.useState<string>();
    const [flowQResponse, setFlowQResponse] = React.useState<IFlowQueueRespone>();
    const [selectedBranch, setSelectedBranch] = React.useState<string>('');
    const [isPopupVisible, setIsPopupVisible] = React.useState<boolean>(false);
    const [selectedItemId, setItemPolicyId] = React.useState<string>('');
    const [isWaitingForCAN, setIsWaitingForCAN] = React.useState<boolean>(false);
    const [localAccountName, setLocalAccountName] = React.useState<string>();
    const [areFiltersLoaded, setAreFiltersLoaded] = React.useState(false);
    const [noExistingAccount, setNoExistingAccount] = React.useState<boolean>(false);
    const [localAccountNumber, setLocalAccountNumber] = React.useState<string>();
    const [selectedAccountName, setSelectedAccountName] = React.useState<string>('');
    const [selectedInsurredName, setSelectedInsurredName] = React.useState<string>('');
    const [selectedAccountNumber, setSelectedAccountNumber] = React.useState<string>('');
    const [selectedGridRecord, setSelectedGridRecord] = React.useState<IGridRecord>();
    const [hasAccountNumber, setHasAccountNumber] = React.useState<boolean>();
    const [showMinSearchCharacterMessage, setShowMinSearchCharacterMessage] = React.useState<boolean>(false);

    const [enabledFilters, setEnabledFilters] = React.useState<IEnabledFilters>(searchLogic.InitializeEnableFilters(accountRecord));
    const [filters, setFilters] = React.useState<ISearchFilters>(searchLogic.InitializeFilters(accountRecord, selectedBranch));

    const selectedItemIdRef = React.useRef(selectedItemId);
    const noExistingAccountRef = React.useRef(noExistingAccount);
    const hasAccountNumberRef = React.useRef(hasAccountNumber);

    const debounceTimeoutRefs = React.useRef<{
        accountName: ReturnType<typeof setTimeout> | null;
        street: ReturnType<typeof setTimeout> | null;
        city: ReturnType<typeof setTimeout> | null;
        zip: ReturnType<typeof setTimeout> | null;
        sic: ReturnType<typeof setTimeout> | null;
    }>({
        accountName: null,
        street: null,
        city: null,
        zip: null,
        sic: null,
    });

    const setKey = `${selectedItemIdRef.current + noExistingAccountRef.current}`;

    let paginatedItems: IGridRecord[] = [];

    const columns: IColumn[] = React.useMemo(() => {
        return [
            {
                key: LABELS.selectKey, name: LABELS.select, fieldName: LABELS.selectKey, minWidth: 40, maxWidth: 40,
                onRender: (item: IGridRecord) => (
                    <Checkbox
                        className="policyCheckBox"
                        disabled={hasAccountNumberRef.current}
                        id={item.policyId}
                        checked={(selectedItemIdRef.current === item.policyId) && !noExistingAccountRef.current}
                        onChange={async () => {
                            selectedItemIdRef.current = handleGridCheckboxChange(item)
                        }}
                    />
                ),
            },
            { key: LABELS.cometAccountKey, name: LABELS.cometAccount, fieldName: CONFIG.GRID_COLUMN.CometAccountField, minWidth: 80, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: handleColumnClick, showSortIconWhenUnsorted: true },
            { key: LABELS.insuredKey, name: LABELS.insured, fieldName: CONFIG.GRID_COLUMN.InsuredField, minWidth: 250, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: handleColumnClick, showSortIconWhenUnsorted: true },
            { key: LABELS.streetKey, name: LABELS.street, fieldName: CONFIG.GRID_COLUMN.StreetField, minWidth: 80, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: handleColumnClick, showSortIconWhenUnsorted: true },
            { key: LABELS.cityKey, name: LABELS.city, fieldName: CONFIG.GRID_COLUMN.CityField, minWidth: 120, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: handleColumnClick, showSortIconWhenUnsorted: true },
            { key: LABELS.statesKey, name: LABELS.state, fieldName: CONFIG.GRID_COLUMN.AccountStateField, minWidth: 80, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: handleColumnClick, showSortIconWhenUnsorted: true },
            { key: LABELS.zipKey, name: LABELS.zip, fieldName: CONFIG.GRID_COLUMN.ZipField, minWidth: 80, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: handleColumnClick, showSortIconWhenUnsorted: true },
            { key: LABELS.sicKey, name: LABELS.sic, fieldName: CONFIG.GRID_COLUMN.SicField, minWidth: 80, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: handleColumnClick, showSortIconWhenUnsorted: true },
            { key: LABELS.agencyKey, name: LABELS.agency, fieldName: CONFIG.GRID_COLUMN.AgencyField, minWidth: 120, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: handleColumnClick, showSortIconWhenUnsorted: true },
            { key: LABELS.officesKey, name: LABELS.office, fieldName: CONFIG.GRID_COLUMN.OfficeField, minWidth: 120, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: handleColumnClick, showSortIconWhenUnsorted: true },
            { key: LABELS.insuredCarrierKey, name: LABELS.carrier, fieldName: CONFIG.GRID_COLUMN.InsuredCarrierField, minWidth: 120, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: handleColumnClick, showSortIconWhenUnsorted: true },
            { key: LABELS.policyNumberKey, name: LABELS.policyNumber, fieldName: CONFIG.GRID_COLUMN.PolicyNumberField, minWidth: 100, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: handleColumnClick, showSortIconWhenUnsorted: true },
            { key: LABELS.policyStateKey, name: LABELS.state, fieldName: CONFIG.GRID_COLUMN.PolicyStateField, minWidth: 70, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: handleColumnClick, showSortIconWhenUnsorted: true },
            { key: LABELS.lineOfBusinessKey, name: LABELS.lineOfBusiness, fieldName: CONFIG.GRID_COLUMN.LineOfBusinessField, minWidth: 80, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: handleColumnClick, showSortIconWhenUnsorted: true },
            { key: LABELS.originationDateKey, name: LABELS.origionalDate, fieldName: CONFIG.GRID_COLUMN.OriginationDateField, minWidth: 80, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: handleColumnClick, showSortIconWhenUnsorted: true },
        ]
    }, [hasAccountNumberRef.current, selectedItemIdRef.current, paginatedItems, noExistingAccountRef.current, setKey]);

    const [policyRecords, setPolicyRecords] = React.useState<ISortDetailsListColumns>({
        columns: columns,
        sortedItems: paginatedItems
    });


    function setBranchPopup(branch: string) {

        const branchArray = branch.split(',').map(value => value.trim());

        if (branchArray.length === 1 && branchArray[0]) {
            setSelectedBranch(branchArray[0]);
            setFilters(prev => ({
                ...prev,
                branch: branchArray[0]
            }));
            setIsPopupVisible(false);

        } else {
            setIsPopupVisible(true);
            setSelectedBranch('');
        }
    };

    const handleGridCheckboxChange = (selectedPolicy: IGridRecord) => {
        let currentItemId = '';
        setNoExistingAccount(false);
        setItemPolicyId(prevId => {
            currentItemId = selectedPolicy.policyId;
            const newSelectedId = prevId === currentItemId ? '' : currentItemId;
            selectedItemIdRef.current = currentItemId = newSelectedId;
            return newSelectedId;
        });
        noExistingAccountRef.current = false;
        let accountname: string | undefined = accountRecord?.accountType == AccountType.EmployerGroup ? selectedPolicy.employerName : selectedPolicy.accountName;

        if (accountname == '')
            accountname = accountRecord?.accountName;

        setSelectedInsurredName(prevId => { return currentItemId ? selectedPolicy.insuredName : '' });
        setSelectedAccountName(prevId => { return currentItemId ? accountname ?? accountRecord?.accountName ?? '' : '' });
        setSelectedAccountNumber(prevId => { return currentItemId ? selectedPolicy.cometAccount ?? '' : '' });
        setSelectedGridRecord(undefined);

        if (currentItemId) {
            setSelectedGridRecord(selectedPolicy);
        }
        return currentItemId;
    };

    const handleNoMatchingAccountChange = React.useCallback(() => {
        setNoExistingAccount(prev => {
            const newState = !prev;
            if (newState === true) {
                setItemPolicyId('');
                selectedItemIdRef.current = '';
            }
            noExistingAccountRef.current = newState;
            clearSelectedValues();
            return newState;
        });
    }, []);

    function clearSelectedValues() {
        setSelectedInsurredName('');
        setSelectedAccountName('');
        setSelectedAccountNumber('');
    }

    const handleBranchChange = (event: React.FormEvent<IComboBox>, option?: IComboBoxOption, index?: number, value?: string): void => {
        if (option) {
            const selectedDivision = (option.key as string)
            setSelectedBranch(selectedDivision);
            setFilters(prev => ({
                ...prev,
                branch: selectedDivision
            }));
            setIsPopupVisible(false);
        }
    };

    const fetchFilterDetails = React.useCallback(async () => {
        try {
            const [accountRecord, flowQueueRespone] = await searchLogic.GetAccountDetails(accountIdValue);
            setFilters(searchLogic.InitializeFilters(accountRecord, selectedBranch));
            setAccountRecord(accountRecord);
            setLocalAccountName(getEmployerOrAccountName(accountRecord));
            setLocalAccountNumber(accountRecord.cometAccountNumber);
            setHasAccountNumber(accountRecord?.cometAccountNumber ? true : false);
            hasAccountNumberRef.current = accountRecord?.cometAccountNumber ? true : false;
            setLocalStreet(accountRecord.street);
            setLocalCity(accountRecord.city);
            setLocalZip(accountRecord.zip);
            setLocalSic(accountRecord.sic);
            setLocalStateId(accountRecord.stateId);
            setFlowQResponse(flowQueueRespone);
            setEnabledFilters(searchLogic.InitializeEnableFilters(accountRecord))
            setBranchPopup(props.branch);

            if (accountRecord.accountName)
                setAreFiltersLoaded(true);

            if (flowQueueRespone?.statuscode === 1 || flowQueueRespone?.statuscode === 2) {
                setIsWaitingForCAN(true);
                triggerFlowQStatusRetrieveLogic();
            }

        } catch (err) {
            console.log(err);
        }
    }, [accountIdValue, searchLogic, props.branch]);

    const fetchPolicyRecords = React.useCallback(async () => {
        setLoading(true);
        setNoExistingAccount(false);
        setItemPolicyId('');
        clearSelectedValues();

        // Increment and capture the request ID
        const requestId = ++currentRequestIdRef.current;

        const activeFilters = searchLogic.GetActiveFilters(filters, enabledFilters);

        try {
            const records = await searchLogic.GetPolicyRecords(activeFilters);

            // Process results only if requestId matches the currentRequestId
            if (requestId === currentRequestIdRef.current) {
                const policyrecords = searchLogic.MapFilteredRecords(records);
                setPolicyRecords(prev => ({
                    ...prev,
                    sortedItems: policyrecords,
                    columns: columns.map(col => ({
                        ...col,
                        onColumnClick: handleColumnClick
                    })),
                }));

                setCurrentPage(0);
            }
        } catch (error) {
            console.log(error);
        } finally {
            // Update loading state only for the current request
            if (requestId === currentRequestIdRef.current) {
                setLoading(false);
            }
        }
    }, [filters, enabledFilters, props.context]);


    React.useEffect(() => {
        fetchFilterDetails();
    }, [fetchFilterDetails]);

    React.useEffect(() => {
        if (areFiltersLoaded)
            fetchPolicyRecords();
    }, [areFiltersLoaded, fetchPolicyRecords]);

    React.useEffect(() => {
        selectedItemIdRef.current = selectedItemId;
    }, [selectedItemId]);

    React.useEffect(() => {
        noExistingAccountRef.current = noExistingAccount;
    }, [noExistingAccount]);

    function handleFilterInput<K extends keyof typeof filters>(key: K, value: typeof filters[K]) {
        setFilters((prev) => ({ ...prev, [key]: value }));
    }

    // Declare `currentRequestId` as a ref to persist its value across renders without causing re-renders
    const currentRequestIdRef = React.useRef(0);

    // Debounce timeout references for each filter key

    const handleInputChange = (key: keyof ITextFieldFilters, value: string) => {

        switch (key) {
            case LABELS.accountNameKey:
                setLocalAccountName(value);

                if (value.length < filters.searchConfiguration.minCharactersForSearch) {
                    setShowMinSearchCharacterMessage(true);
                    setIsOverlayVisible(true);
                }
                else {
                    setShowMinSearchCharacterMessage(false);
                    setIsOverlayVisible(false);
                }
                break;
            case LABELS.streetKey:
                setLocalStreet(value);
                break;
            case LABELS.cityKey:
                setLocalCity(value);
                break;
            case LABELS.zipKey:
                setLocalZip(value);
                break;
            case LABELS.sicKey:
                if (value.length > 4) return; // Limit to 4 digits
                setLocalSic(value);
                break;
            default:
                break;
        }

        // Clear existing timeout for the key
        if (debounceTimeoutRefs.current[key]) {
            clearTimeout(debounceTimeoutRefs.current[key]);
        }

        // Set a new debounce timeout
        debounceTimeoutRefs.current[key] = setTimeout(() => {
            setFilters((prev) => ({ ...prev, [key]: value }));
            fetchPolicyRecords(); // Call fetch after debounce
        }, filters.searchConfiguration.filterDelay ?? 400);
    };

    const toggleIsOverlayVisible = () => {
        setIsOverlayVisible(prev => !prev);
    };

    function handleEnableFilter<K extends keyof typeof enabledFilters>(key: K, checked: boolean) {
        setEnabledFilters((prev) => ({ ...prev, [key]: checked }));
    }

    const recordsPerPage = filters.searchConfiguration?.pageSize ?? 10;
    const totalRecords = policyRecords.sortedItems.length ?? 0;
    const totalPages = Math.ceil(policyRecords.sortedItems.length / recordsPerPage);
    paginatedItems = policyRecords.sortedItems.slice(currentPage * recordsPerPage, (currentPage + 1) * recordsPerPage);

    function handlePageChange(newPage: number) {
        if (newPage >= 0 && newPage < totalPages) {
            setCurrentPage(newPage);
        }
    }

    function renderItemColumn(item: IGridRecord, index?: number, column?: IColumn): React.ReactNode {

        if (!column) return null;

        const fieldContent = item[column.fieldName as keyof IGridRecord] as string || '';

        switch (column.key) {
            case LABELS.policyNumberKey: {
                const baseUrl = `${window.location.origin}`;
                const policyUrl = `${baseUrl}/main.aspx?etn=hsl_policy&id=${item.policyId}&pagetype=entityrecord`;
                return (
                    <Link href={policyUrl} underline target="_blank" rel="noopener noreferrer">{fieldContent}</Link>
                );
            }
            case LABELS.cometAccountKey: {
                if (!item.cometAccountId) {
                    return <span>{item.cometAccount}</span>;
                }
                const baseUrl = `${window.location.origin}`;
                const accountUrl = `${baseUrl}/main.aspx?etn=account&id=${item.cometAccountId}&pagetype=entityrecord`;
                return (
                    <Link href={accountUrl} underline target="_blank" rel="noopener noreferrer">{fieldContent}</Link>
                );
            }
            default:
                return <span>{fieldContent}</span>;
        }
    }

    const handleColumnClick = (event?: React.MouseEvent<HTMLElement>, column?: IColumn) => {

        if (!column || !column.fieldName || totalRecords === 0) return;
        const newIsSortedDescending = column.isSorted ? !column.isSortedDescending : false;
        const sortedItems = searchLogic.CopyAndSort(policyRecords.sortedItems, column.fieldName, newIsSortedDescending);
        const updatedColumns = policyRecords.columns.map((col) => ({
            ...col,
            isSorted: col.key === column.key,
            isSortedDescending: col.key === column.key ? newIsSortedDescending : false,
        }));

        setPolicyRecords({
            columns: updatedColumns,
            sortedItems,
        });
    };

    const linkCometAccountNumberToInssured = async () => {

        if (selectedGridRecord) {
            const isAccountUpdated = await searchLogic.LinkCometAccount(accountIdValue, selectedGridRecord, AccountUpdateBy.InsuredName, accountRecord?.accountType);

            if (isAccountUpdated) {
                setHasAccountNumber(isAccountUpdated);
                hasAccountNumberRef.current = isAccountUpdated;
                setLocalAccountNumber(selectedGridRecord.cometAccount ?? '');

                if (accountRecord)
                    accountRecord.cometAccountNumber = selectedGridRecord.cometAccount ?? '';
            }
        }
    }

    const linkCometAccountNumberToEmployerGroup = async () => {

        if (selectedGridRecord) {

            if (selectedGridRecord.accountName == '')
                selectedGridRecord.accountName = (accountRecord?.accountType == AccountType.EmployerGroup ? accountRecord?.employerGroupName : accountRecord?.accountName) as string;

            const isAccountUpdated = await searchLogic.LinkCometAccount(accountIdValue, selectedGridRecord, AccountUpdateBy.AccountName, accountRecord?.accountType);

            if (isAccountUpdated) {
                setHasAccountNumber(isAccountUpdated);
                hasAccountNumberRef.current = isAccountUpdated;
                setLocalAccountNumber(selectedGridRecord.cometAccount ?? '');

                if (accountRecord)
                    accountRecord.cometAccountNumber = selectedGridRecord.cometAccount ?? '';
            }
        }
    }

    const processNCSCometAccountRequest = async () => {
        const flowQueueId = await searchLogic.CreateNCSCometAccount(accountIdValue);
        setIsWaitingForCAN(true);
        triggerFlowQStatusRetrieveLogic();
    }

    async function triggerFlowQStatusRetrieveLogic() {

        let currentAttempts = 0;

        while (currentAttempts < filters.searchConfiguration.flowQStatusSyncAttempts) {

            currentAttempts++;
            const flowResultResponse = await searchLogic.GetFlowQueueRecordStatus(accountIdValue);
            setLocalAccountNumber(flowResultResponse?.response?.acct_num);
            setFlowQResponse(flowResultResponse);

            if (flowResultResponse.statuscode > FlowQueueStatusCode.InProgress) {
                setIsWaitingForCAN(false);

                if (flowResultResponse?.statuscode == FlowQueueStatusCode.Completed)
                    if (accountRecord && flowResultResponse?.response) {
                        setHasAccountNumber(true);
                        accountRecord.cometAccountNumber = flowResultResponse.response.acct_num;
                        hasAccountNumberRef.current = flowResultResponse.response.acct_num ? true : false;
                        setLocalAccountNumber(flowResultResponse.response.acct_num);
                    }

                return;
            }

            if (currentAttempts < filters.searchConfiguration.flowQStatusSyncAttempts) {
                await Delay(filters.searchConfiguration.flowQStatusSyncDelay);
            }
        }
    }

    const getEmployerOrAccountName = (accountRecord: IAccountRecord | undefined) => {
        return accountRecord?.accountType == AccountType.EmployerGroup && accountRecord?.employerGroupName ? accountRecord?.employerGroupName : accountRecord?.accountName;
    }

    return (

        <Stack tokens={{ childrenGap: 16 }} styles={{ root: { padding: 12, background: "#fff", width: "100%" } }} className="pcfcontainer">

            {isPopupVisible && !accountRecord?.cometAccountNumber ? (
                <Overlay >
                    <Stack className="branchgoverlay">
                        <ComboBox
                            placeholder="Select Division"
                            options={BranchOptions}
                            onChange={handleBranchChange}
                            required={false}
                            styles={comboBoxStyles}
                        />
                    </Stack>
                </Overlay>
            ) : (
                <>
                    <Stack horizontal horizontalAlign="space-between" verticalAlign="start">
                        <Label styles={{ root: { fontWeight: 800, fontSize: 'x-large' } }}>
                            {
                                `${LABELS.AccountSearch} ${getEmployerOrAccountName(accountRecord)}`
                            }
                        </Label>
                    </Stack>

                    <Stack horizontal tokens={{ childrenGap: 48 }}>
                        <Stack tokens={{ childrenGap: 12 }} styles={{ root: { flexGrow: 1 } }} className="accfromwrapper">
                            <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 6 }}>
                                <Checkbox checked={enabledFilters.accountName} disabled className='checkbox1 checkbox' />
                                <TooltipHost content={`${MESSAGES.tooltip}`} id={tooltipId} delay={TooltipDelay.medium} calloutProps={calloutProps}                                 >
                                    <TextField
                                        label={`${LABELS.accountName}`}
                                        placeholder={`${LABELS.accountName}`}
                                        value={localAccountName}
                                        onChange={(_, v) => handleInputChange("accountName", v || "")}
                                        styles={{ root: { width: '100%' } }}
                                        className='inputbox'
                                        disabled={hasAccountNumber}
                                    />
                                </TooltipHost>
                            </Stack>

                            <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 6 }} >
                                <Checkbox checked={enabledFilters.street} onChange={(_, c) => handleEnableFilter("street", !!c)} className='checkbox' disabled={hasAccountNumber} />
                                <TooltipHost content={`${MESSAGES.tooltip}`} id={tooltipId} delay={TooltipDelay.medium} calloutProps={calloutProps}                                >
                                    <TextField
                                        disabled={!enabledFilters.street || hasAccountNumber}
                                        label={`${LABELS.street}`}
                                        placeholder={`${LABELS.streetKey}`}
                                        value={localStreet ?? ''}
                                        onChange={(_, v) => handleInputChange("street", v || "")}
                                        styles={{ root: { width: '100%' } }}
                                        className='inputbox'
                                    />
                                </TooltipHost>
                            </Stack>

                            <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 6 }}>
                                <Checkbox checked={enabledFilters.city} onChange={(_, c) => handleEnableFilter("city", !!c)} className='checkbox' disabled={hasAccountNumber} />
                                <TooltipHost content={`${MESSAGES.tooltip}`} id={tooltipId} delay={TooltipDelay.medium} calloutProps={calloutProps}                               >
                                    <TextField
                                        disabled={!enabledFilters.city || hasAccountNumber}
                                        label={`${LABELS.city}`}
                                        placeholder={`${LABELS.city}`}
                                        value={localCity ?? ''}
                                        onChange={(_, v) => handleInputChange("city", v || "")}
                                        styles={{ root: { width: '100%' } }}
                                        className='inputbox'
                                    />
                                </TooltipHost>
                            </Stack>
                        </Stack>

                        <Stack tokens={{ childrenGap: 12 }} styles={{ root: { flexGrow: 1 } }} className="accfromwrapper">
                            <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 6 }}>
                                <Checkbox checked={enabledFilters.states} onChange={(_, c) => handleEnableFilter("states", !!c)} className='checkbox' disabled={hasAccountNumber} />
                                <Stack styles={{ root: { flexGrow: 1 } }}>
                                    <DropdownComponent
                                        context={props.context}
                                        onSelectionChange={(selectedStateOptions: IDropdownOption[]) => {
                                            const selectedStates = selectedStateOptions?.map(opt => opt.key as string);
                                            handleFilterInput("states", selectedStates);
                                        }}
                                        dropdownType={DropdownType.hsl_State}
                                        isMultiSelect={false}
                                        isDisabled={!enabledFilters.states || (hasAccountNumber ?? false)}
                                        selectedStateId={localStateId}
                                    />
                                </Stack>
                            </Stack>

                            <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 6 }}>
                                <Checkbox checked={enabledFilters.zip} onChange={(_, c) => handleEnableFilter("zip", !!c)} className='checkbox' disabled={hasAccountNumber} />
                                <TooltipHost content={`${MESSAGES.tooltip}`} id={tooltipId} delay={TooltipDelay.medium} calloutProps={calloutProps}                                 >
                                    <TextField
                                        disabled={!enabledFilters.zip || hasAccountNumber}
                                        label={`${LABELS.zip}`}
                                        placeholder={`${LABELS.zip}`}
                                        value={localZip ?? ''}
                                        onChange={(_, v) => handleInputChange("zip", v || "")}
                                        styles={{ root: { width: '100%' } }}
                                        className='inputbox'
                                    />
                                </TooltipHost>
                            </Stack>

                            <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 6 }}>
                                <Checkbox checked={enabledFilters.sic} onChange={(_, c) => handleEnableFilter("sic", !!c)} className='checkbox' disabled={hasAccountNumber} />
                                <TooltipHost content={`${MESSAGES.tooltip}`} id={tooltipId} delay={TooltipDelay.medium} calloutProps={calloutProps}                                 >
                                    <TextField
                                        type="number"
                                        disabled={!enabledFilters.sic || hasAccountNumber}
                                        label={`${LABELS.sic}`}
                                        placeholder={`${LABELS.sic}`}
                                        value={localSic ?? ''}
                                        onChange={(_, v) => handleInputChange("sic", v || "")}
                                        styles={{ root: { width: '100%' } }}
                                        className='inputbox'
                                    />
                                </TooltipHost>
                            </Stack>
                        </Stack>
                        <Stack horizontalAlign="space-between" verticalAlign="start" tokens={{ childrenGap: 8 }} className="accfromwrapper">
                            {hasAccountNumber && (
                                <Stack>
                                    <Label>{`${LABELS.cometAccountNumber}`}</Label>
                                    <Label className='inputbox'>{`${localAccountNumber ?? ''}`}</Label>
                                </Stack>
                            )}
                        </Stack>
                        <Stack tokens={{ childrenGap: 12 }} styles={{ root: { flexGrow: 1 } }} className="accfromwrapper">
                            <Stack horizontal tokens={{ childrenGap: 6 }} className="accinsbuttobbox">
                                <PrimaryButton
                                    text={`Link to Comet Account # ${selectedAccountNumber} ${selectedInsurredName}`}
                                    disabled={noExistingAccount || !!localAccountNumber || !selectedItemId || !!accountRecord?.cometAccountNumber}
                                    onClick={linkCometAccountNumberToInssured}
                                    allowDisabledFocus />
                            </Stack>
                            <Stack horizontal tokens={{ childrenGap: 6 }}>
                                <PrimaryButton
                                    text={`Link to Comet Account# ${selectedAccountNumber} using '${getEmployerOrAccountName(accountRecord)}' as the account name`}
                                    disabled={noExistingAccount || !!localAccountNumber || !selectedItemId || !!accountRecord?.cometAccountNumber}
                                    onClick={linkCometAccountNumberToEmployerGroup}
                                    allowDisabledFocus />
                            </Stack>
                            <Stack horizontal tokens={{ childrenGap: 6 }}>
                                <PrimaryButton
                                    text="Create new Comet Account"
                                    disabled={isWaitingForCAN || !noExistingAccount || !!localAccountNumber || !!accountRecord?.cometAccountNumber}
                                    onClick={processNCSCometAccountRequest}
                                    allowDisabledFocus />
                            </Stack>
                        </Stack>

                    </Stack>
                    <Stack style={{ position: 'relative' }}>
                        {
                            loading ? (
                                <Label styles={{ root: { fontWeight: 800, textAlign: 'center' } }}><b>Loading policies.....</b></Label>
                            ) : (
                                <Stack >
                                    {isOverlayVisible && showMinSearchCharacterMessage && (
                                        <Overlay className="accountnameoverlay">
                                            <Stack className="accountnameoverlay-content" onClick={e => e.stopPropagation()}>
                                                <IconButton
                                                    iconProps={{ iconName: 'Cancel' }}
                                                    ariaLabel="Close"
                                                    className="accountnameoverlay-close"
                                                    onClick={toggleIsOverlayVisible}
                                                />

                                                <Stack>
                                                    <b>
                                                        Please enter at least {filters.searchConfiguration.minCharactersForSearch}{' '}
                                                        character(s) in the Account Name to begin the search.
                                                    </b>
                                                </Stack>
                                            </Stack>
                                        </Overlay>
                                    )}
                                    <DetailsList
                                        items={paginatedItems}
                                        columns={policyRecords.columns}
                                        setKey={setKey}
                                        selectionMode={SelectionMode.none}
                                        layoutMode={DetailsListLayoutMode.fixedColumns}
                                        isHeaderVisible
                                        onRenderItemColumn={renderItemColumn}
                                        onColumnHeaderClick={handleColumnClick}
                                        ariaLabelForSelectionColumn="Toggle selection"
                                        checkButtonAriaLabel="select row"
                                        selectionPreservedOnEmptyClick={true}
                                    />
                                </Stack>
                            )
                        }

                        <Stack horizontal tokens={{ childrenGap: 8 }} horizontalAlign="center" className="main-ctn">
                            <Stack className="child-ctn">
                                <Checkbox label={LABELS.NoMatchingAccountMessage} checked={noExistingAccount || isWaitingForCAN} disabled={!!localAccountNumber} onChange={handleNoMatchingAccountChange} />
                            </Stack>

                            <Stack horizontal tokens={{ childrenGap: 8 }} className="child-ctn">
                                <Label styles={{ root: { fontWeight: 600 } }}>Page: {currentPage + 1} of {totalPages}</Label>
                                <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage <= 0}>
                                    Previous
                                </button>
                                <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage >= totalPages - 1}>
                                    Next
                                </button>
                                <Label> Total Records: {totalRecords}</Label>

                            </Stack>
                            <Stack className="child-ctnright">
                                {
                                    flowQResponse?.statuscodename && (
                                        <Stack>
                                            <Label> Flow Queue: {flowQResponse?.statuscodename + ' ' + (flowQResponse?.endtime ?? '')}</Label>
                                            <Label> Message: {flowQResponse?.errormeesage ?? ''}</Label>
                                        </Stack>
                                    )
                                }

                            </Stack>
                        </Stack>
                        <Stack>
                            {isWaitingForCAN && (
                                <Overlay className="loadingoverlay">
                                    <Spinner size={SpinnerSize.large} label={"New Comet Account status : " + flowQResponse?.statuscodename + "..."} />
                                </Overlay>
                            )}
                        </Stack>
                    </Stack>
                </>
            )}
        </Stack>
    )
}
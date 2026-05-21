import * as React from "react";
import { useId } from '@fluentui/react-hooks';
import { LABELS } from "../constants/labels";
import { CONFIG } from "../constants/config";
import { MESSAGES } from "../constants/messages";
import { formatDate } from "../utility/utility";
import { EntityData } from "../componentproperties/ICarrierLookup";
import { DropdownType } from "../constants/enum";
import { InsuranceType } from "./InsuranceType";
import { PolicySearchLogic } from "../logic/PolicySearchLogic"
import { DropdownComponent } from "./DropdownComponent";
import { PolicySearchService } from "../service/PolicySearchService";
import CarrierLookupComponent from "./CarrierLookupComponent";
import { ENTITY_NAME, ENTITIES } from "../constants/entity";
import { IPolicySearchProps, IPolicyRecord, IGridPolicyRecord, ISortDetailsListColumns, ITextFieldPolicyFilters } from "../componentproperties/IPolicySearch";
import { ChoiceGroup, TextField, Checkbox, IDropdownOption, DetailsList, DetailsListLayoutMode, SelectionMode, IColumn, Stack, Label, DatePicker, mergeStyleSets, IComboBoxOption, TooltipHost, ITooltipHostStyles, Link } from "@fluentui/react";
import "../css/style.css";

const classNames = mergeStyleSets({ datePicker: { zIndex: 9999, } });
const calloutProps = { gapSpace: 0 };
const hostStyles: Partial<ITooltipHostStyles> = { root: { display: 'inline-block' } };

export const PolicySearchComponent: React.FC<IPolicySearchProps> = (props) => {

  const policyLogic = new PolicySearchLogic(props);
  const service = new PolicySearchService(props.context);
  const policyTooltipId = useId('tooltip');

  const [filters, setFilters] = policyLogic.InitializePolicyFilters();
  const [enabledFilters, setEnabledFilters] = policyLogic.InitializeEnableFilters();
  const [carrier, setCarrier] = React.useState<EntityData[]>([{ id: '', name: props.carrier || '', entityType: '' }]);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [currentPage, setCurrentPage] = React.useState<number>(0);
  const [selectedItemId, setItemPolicyId] = React.useState<string>('');
  const [selectedPolicyName, setPolicyName] = React.useState<string>('');
  const [policyItems, setPolicyItems] = React.useState<IGridPolicyRecord[]>([]);
  const [localPolicy, setLocalPolicy] = React.useState<string>(filters.policy);
  const [localAgency, setLocalAgency] = React.useState<string>(filters.agency);
  const [localInsured, setLocalInsured] = React.useState<string>(filters.insured);
  const debounceTimeoutRefs = {
    policy: React.useRef<ReturnType<typeof setTimeout> | null>(null),
    agency: React.useRef<ReturnType<typeof setTimeout> | null>(null),
    insured: React.useRef<ReturnType<typeof setTimeout> | null>(null),
  };

  let paginatedItems: IGridPolicyRecord[] = [];

  const columns: IColumn[] = React.useMemo(() => {
    const newPolicyState = { selectedItemId };
    return [
      {
        key: LABELS.selectKey, name: LABELS.select, fieldName: LABELS.selectKey, minWidth: 40, maxWidth: 40,
        onRender: (item: IPolicyRecord) => (
          <Checkbox className="policyCheckBox"
            id={item.policyId}
            checked={newPolicyState.selectedItemId === item.policyId}
            ariaLabel={`${LABELS.selectPolicy} ${item.policyNumber}`}
            onChange={() => {

              setItemPolicyId(prevId => {
                const currentItemId = item.policyId;
                const newSelectedId = prevId === currentItemId ? '' : currentItemId;
                newPolicyState.selectedItemId = newSelectedId;
                handleRowCheckboxChange(newSelectedId, item.policyName);
                return newPolicyState.selectedItemId;
              });
            }}
          />
        ),
      },
      { key: LABELS.commissionCarrierKey, name: LABELS.carrier, fieldName: CONFIG.GRID_COLUMN.CommissionCarrierField, minWidth: 120, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: undefined, showSortIconWhenUnsorted: true },
      { key: LABELS.policyNumberKey, name: LABELS.policyNumber, fieldName: CONFIG.GRID_COLUMN.PolicyNumberField, minWidth: 100, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: undefined, showSortIconWhenUnsorted: true },
      { key: LABELS.employerGroupKey, name: LABELS.insured, fieldName: CONFIG.GRID_COLUMN.InsuredField, minWidth: 120, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: undefined, showSortIconWhenUnsorted: true },
      { key: LABELS.agencyKey, name: LABELS.agency, fieldName: CONFIG.GRID_COLUMN.AgencyField, minWidth: 120, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: undefined, showSortIconWhenUnsorted: true },
      { key: LABELS.insuranceTypeKey, name: LABELS.insuranceType, fieldName: CONFIG.GRID_COLUMN.InsuranceTypeField, minWidth: 120, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: undefined, showSortIconWhenUnsorted: true },
      { key: LABELS.effectiveDateKey, name: LABELS.effectiveDate, fieldName: CONFIG.GRID_COLUMN.EffectiveDateField, minWidth: 80, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: undefined, showSortIconWhenUnsorted: true },
      { key: LABELS.newBusinessEffectiveDateKey, name: LABELS.newBusinessEffectiveDate, fieldName: CONFIG.GRID_COLUMN.NBEffectiveDate, minWidth: 80, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: undefined, showSortIconWhenUnsorted: true },
      { key: LABELS.cometIdKey, name: LABELS.cometId, fieldName: CONFIG.GRID_COLUMN.CometIdField, minWidth: 80, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: undefined, showSortIconWhenUnsorted: true },
      { key: LABELS.lastPaidToKey, name: LABELS.lastPaidTo, fieldName: CONFIG.GRID_COLUMN.LastPaidToField, minWidth: 80, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: undefined, showSortIconWhenUnsorted: true },
      { key: LABELS.statesKey, name: LABELS.state, fieldName: CONFIG.GRID_COLUMN.StateField, minWidth: 80, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: undefined, showSortIconWhenUnsorted: true },
      { key: LABELS.officesKey, name: LABELS.office, fieldName: CONFIG.GRID_COLUMN.OfficeField, minWidth: 120, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: undefined, showSortIconWhenUnsorted: true },
      { key: LABELS.createdOnKey, name: LABELS.createdOn, fieldName: CONFIG.GRID_COLUMN.CreatedOnField, minWidth: 80, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: undefined, showSortIconWhenUnsorted: true },
      { key: LABELS.createdByKey, name: LABELS.createdBy, fieldName: CONFIG.GRID_COLUMN.CreatedByField, minWidth: 120, isResizable: true, isSorted: false, isSortedDescending: false, onColumnClick: undefined, showSortIconWhenUnsorted: true },
    ]
  }, [selectedItemId, paginatedItems]);


  const [policyRecords, setPolicyRecords] = React.useState<ISortDetailsListColumns>({
    columns: columns,
    sortedItems: paginatedItems
  });

  const fetchPolicyRecords = React.useCallback(() => {
    setLoading(true);

    const activeFilters = policyLogic.GetActiveFilters(filters, enabledFilters);

    service.GetPolicyRecords(activeFilters)
      .then((records) => {
        const policyrecords = policyLogic.MapFilteredPolicyRecords(records);
        setPolicyItems(policyrecords);
        setPolicyRecords((prev) => ({
          ...prev,
          sortedItems: policyrecords,
          columns: columns.map(col => ({
            ...col,
            onColumnClick: handleColumnClick
          })),
        }));
        setCurrentPage(0);
        setLoading(false);
        return policyrecords;
      })
      .catch((error) => {
        console.log(MESSAGES.fetchPolicyErrorMessage, error);
        setLoading(false);
      });
  }, [filters, enabledFilters, props.context]);

  React.useEffect(() => {
    fetchPolicyRecords();
  }, [fetchPolicyRecords]);

  async function handleRowCheckboxChange(policyId: string, policyName: string) {
    try {

      if (props.onSelectPolicy) {

        const newLookupValue: ComponentFramework.LookupValue = {
          id: policyId,
          name: policyName,
          entityType: ENTITY_NAME.POLICY
        };
        setPolicyName(policyName);
        props.onSelectPolicy(newLookupValue);
      }
    } catch (error) {
      console.log(error);
    }
  }


  const handleInputChange = (key: keyof ITextFieldPolicyFilters, value: string) => {

    if (key === LABELS.policyKey) setLocalPolicy(value);
    if (key === LABELS.agencyKey) setLocalAgency(value);
    if (key === LABELS.insuredKey) setLocalInsured(value);

    if (debounceTimeoutRefs[key].current) {
      clearTimeout(debounceTimeoutRefs[key].current);
    }

    debounceTimeoutRefs[key].current = setTimeout(() => {
      setFilters(prev => ({ ...prev, [key]: value }));
    }, filters.policySearchConfiguration.filterdelay ?? 300);
  };

  function handleFilterInput<K extends keyof typeof filters>(key: K, value: typeof filters[K]) {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }

  function handleEnableFilter<K extends keyof typeof enabledFilters>(key: K, checked: boolean) {
    setEnabledFilters((prev) => ({ ...prev, [key]: checked }));
  }

  const recordsPerPage = filters.policySearchConfiguration?.pagesize ?? 10;
  const totalRecords = policyRecords.sortedItems.length ?? 0;
  const totalPages = Math.ceil(policyRecords.sortedItems.length / recordsPerPage);
  paginatedItems = policyRecords.sortedItems.slice(currentPage * recordsPerPage, (currentPage + 1) * recordsPerPage);

  function handlePageChange(newPage: number) {
    if (newPage >= 0 && newPage < totalPages) {
      setCurrentPage(newPage);
    }
  }

  function renderItemColumn(item: IGridPolicyRecord, index?: number, column?: IColumn): React.ReactNode {

    if (!column) return null;

    const fieldContent = item[column.fieldName as keyof IGridPolicyRecord] as string || '';

    switch (column.key) {
      case LABELS.policyNumberKey: {
        const baseUrl = `${window.location.origin}`;
        const policyUrl = `${baseUrl}/main.aspx?etn=hsl_policy&id=${item.policyId}&pagetype=entityrecord`;
        return (
          <Link href={policyUrl} underline target="_blank" rel="noopener noreferrer">{fieldContent}</Link>
        );
      }
      default:
        return <span>{fieldContent}</span>;
    }
  }

  const handleColumnClick = (event?: React.MouseEvent<HTMLElement>, column?: IColumn) => {
    if (!column || !column.fieldName || totalRecords === 0) return;
    const newIsSortedDescending = column.isSorted ? !column.isSortedDescending : false;
    const sortedItems = policyLogic.CopyAndSort(policyRecords.sortedItems, column.fieldName, newIsSortedDescending);
    const updatedColumns = policyRecords.columns.map((col) => {
      return {
        ...col,
        isSorted: col.key === column.key,
        isSortedDescending: col.key === column.key && newIsSortedDescending,
      };
    });

    setPolicyRecords({
      columns: updatedColumns,
      sortedItems,
    });
  };

  return (
    <Stack tokens={{ childrenGap: 12 }} styles={{ root: { padding: 12, background: "#fff", width: "100%" } }}>
      <Stack horizontal wrap tokens={{ childrenGap: 12 }}>
        <Stack className='lookupcomponent'>
          <Checkbox
            checked={enabledFilters.carrier}
            onChange={(_, c) => handleEnableFilter("carrier", !!c)}
            className='checkbox' />
          <CarrierLookupComponent
            entityName={`${ENTITY_NAME.ACCOUNT}`}
            fieldName={`${ENTITIES.ACCOUNT.Name}`}
            label={`${LABELS.carrier}: `}
            placeHolder={`${LABELS.carrierId}: `}
            isRequired={false}
            onItemChange={(value: EntityData[]): void => {
              const selectedRecord = value?.length > 0 ? value[0] : null;
              setCarrier([{ id: selectedRecord?.id ?? "", name: selectedRecord?.name ?? "", entityType: "" }]);
              const selectedValue = selectedRecord?.id != null || selectedRecord?.id != undefined ? selectedRecord?.id : selectedRecord?.name ? selectedRecord?.name : '';
              handleFilterInput("carrier", selectedValue);
            }}
            disabled={!enabledFilters.carrier}
            pcfContext={props.context}
            allowMultiSelect={false}
            value={carrier}
          />
        </Stack>

        <Stack horizontal verticalAlign="end" tokens={{ childrenGap: 6 }}>
          <Checkbox checked={enabledFilters.policy} onChange={(_, c) => handleEnableFilter("policy", !!c)} className='checkbox' />
          <TooltipHost content={`${MESSAGES.policyTooltipMessage}`} id={policyTooltipId} calloutProps={calloutProps} styles={hostStyles}>
            <TextField
              disabled={!enabledFilters.policy}
              label={`${LABELS.policyNumber}`}
              placeholder={`${LABELS.policyNumber}`}
              value={localPolicy}
              onChange={(_, v) => handleInputChange("policy", v || "")}
              styles={{ root: { width: 160 } }}
              className='inputbox' />
          </TooltipHost>
        </Stack>

        <Stack horizontal verticalAlign="end" tokens={{ childrenGap: 6 }}>
          <Checkbox checked={enabledFilters.agency} onChange={(_, c) => handleEnableFilter("agency", !!c)} className='checkbox' />
          <TextField
            disabled={!enabledFilters.agency}
            label={`${LABELS.agency}`}
            placeholder={`${LABELS.agency}`}
            value={localAgency}
            onChange={(_, v) => handleInputChange("agency", v || "")}
            styles={{ root: { width: 200 } }}
            className='inputbox'
          />
        </Stack>

        <Stack horizontal verticalAlign="end" tokens={{ childrenGap: 6 }}>
          <Checkbox checked={enabledFilters.insured} onChange={(_, c) => handleEnableFilter("insured", !!c)} className='checkbox' />
          <TextField
            disabled={!enabledFilters.insured}
            label={`${LABELS.insured}`}
            placeholder={`${LABELS.insured}`}
            value={localInsured}
            onChange={(_, v) => handleInputChange("insured", v || "")}
            styles={{ root: { width: 200 } }}
            className='inputbox'
          />
        </Stack>

        <Stack horizontal verticalAlign="end" tokens={{ childrenGap: 6 }} >
          <Checkbox checked={enabledFilters.createdOn} onChange={(_, c) => handleEnableFilter("createdOn", !!c)} className='checkbox' />
          <DatePicker
            disabled={!enabledFilters.createdOn}
            label={`${LABELS.onOrAfter}`}
            placeholder={`${LABELS.selectDate}`}
            formatDate={formatDate}
            value={filters.createdOn}
            onSelectDate={(date) => handleFilterInput("createdOn", date ?? undefined)}
            styles={{ root: { width: 200, position: 'relative', top: 5 } }}
            className={classNames.datePicker}
          />
        </Stack>
      </Stack>
      <Stack horizontal wrap tokens={{ childrenGap: 12 }} styles={{ root: { marginLeft: 33 } }}>
        <Stack horizontal verticalAlign="end" tokens={{ childrenGap: 6 }} styles={{ root: { marginRight: 4 } }}>
          <Stack>
            <InsuranceType
              disabled={!enabledFilters.insuranceType}
              context={props.context}
              onSelectionChange={(selectedOptions: IComboBoxOption[]) => {
                const selectedValues = selectedOptions.map(opt => opt.key as string);
                handleFilterInput("insuranceType", selectedValues);
              }}
            />
          </Stack>
        </Stack>
        <Stack>
          <DropdownComponent
            context={props.context}
            onSelectionChange={(selectedStatesOptions: IDropdownOption[]) => {
              const selectedStates = selectedStatesOptions?.map(opt => opt.key as string);
              handleFilterInput("states", selectedStates);
            }}
            dropdownType={DropdownType.hsl_State}
            isMultiSelect={true}
          />
        </Stack>
        <Stack>
          <DropdownComponent
            context={props.context}
            onSelectionChange={(selectedOfficeOptions: IDropdownOption[]) => {
              const selectedOffices = selectedOfficeOptions?.map(opt => opt.key as string);
              handleFilterInput("offices", selectedOffices);
            }}
            dropdownType={DropdownType.er_Office}
            isMultiSelect={true}
          />
        </Stack>

        <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 12 }}>
          <Stack>
            <ChoiceGroup
              label={`${LABELS.paymentStatus}`}
              selectedKey={filters.paymentStatus}
              options={[
                { key: LABELS.all.toLowerCase(), text: LABELS.all },
                { key: LABELS.unpaid.toLowerCase(), text: LABELS.unpaid },
              ]}
              onChange={(_, opt) => handleFilterInput("paymentStatus", (opt?.key as string) || LABELS.unpaid.toLowerCase())}
              className='choicegroup'
            />
          </Stack>
        </Stack>
      </Stack>

      {
        loading ? (
          <Label styles={{ root: { fontWeight: 800, textAlign: 'center' } }}><b>Loading policy.....</b></Label>
        ) : (
          <DetailsList
            items={paginatedItems}
            columns={policyRecords.columns}
            setKey="filtered"
            selectionMode={SelectionMode.none}
            layoutMode={DetailsListLayoutMode.fixedColumns}
            isHeaderVisible
            onRenderItemColumn={renderItemColumn}
            onColumnHeaderClick={handleColumnClick}
            ariaLabelForSelectionColumn="Toggle selection"
            checkButtonAriaLabel="select row"
            selectionPreservedOnEmptyClick={true}
          />
        )
      }

      <Stack horizontal tokens={{ childrenGap: 8 }} horizontalAlign="center">
        <Label styles={{ root: { fontWeight: 600 } }}>Page: {currentPage + 1} of {totalPages}</Label>
        <Stack horizontal tokens={{ childrenGap: 8 }}>
          <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage <= 0}>
            Previous
          </button>
          <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage >= totalPages - 1}>
            Next
          </button>
        </Stack>
        <Label> Total Records: {totalRecords}</Label>
      </Stack>

      <Stack horizontal tokens={{ childrenGap: 8 }}>
        <Label styles={{ root: { fontWeight: 600 } }}>Selected Policy Name:</Label>
        <Label>{selectedPolicyName ?? "---"}</Label>
      </Stack>
    </Stack >
  );
};

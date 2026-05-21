import * as React from "react";
import { CONFIG } from "../constants/config";
import { MESSAGES } from "../constants/messages";
import { EntityData, ICarrierLookupProps } from "../componentproperties/ICarrierLookup";
import { PrimaryButton, Stack, StackItem, TooltipHost, Label } from "@fluentui/react";

const CarrierLookupComponent: React.FC<ICarrierLookupProps> = (props) => {
  const { pcfContext, value, entityName, fieldName, label, placeHolder, isRequired, disabled, allowMultiSelect, onItemChange } = props;

  const [searchText, setSearchText] = React.useState<string>("");
  const [suggestions, setSuggestions] = React.useState<EntityData[]>([]);
  const [showSuggestions, setShowSuggestions] = React.useState<boolean>(false);

  // Memoize props.value to prevent unnecessary re-renders
  const memoizedValue = React.useMemo(() => value, [JSON.stringify(value)]);

  React.useEffect(() => {
    const initializeComponent = async () => {
      if (memoizedValue?.length && memoizedValue[0].name.trim()) {
        setSearchText(memoizedValue[0].name);

        try {
          const response = await pcfContext.webAPI.retrieveMultipleRecords(
            entityName,
            `?$select=${fieldName}&$filter=${fieldName} eq '${memoizedValue[0].name.trim()}'&$top=1`
          );

          if (response.entities.length) {
            const matchedCarrier: EntityData = {
              id: response.entities[0][`${entityName}id`],
              name: response.entities[0][fieldName],
              entityType: entityName,
            };
            onItemChange?.([matchedCarrier]);
          } else {
            console.log(`${MESSAGES.carrierNoFound} "${memoizedValue[0].name}"`);
          }
        } catch (error) {
          console.error(MESSAGES.carrierInitializingError, error);
        }
      }
    };

    initializeComponent();
  }, [memoizedValue, entityName, fieldName, pcfContext]);

  const fetchCarrierSuggestions = React.useCallback(async (query: string) => {
    if (!query || query.length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    try {
      const response = await pcfContext.webAPI.retrieveMultipleRecords(
        entityName,
        `?$select=${fieldName}&$filter=startswith(${fieldName},'${query}') and statecode eq 0 and er_accounttypechoice eq 7 &$top=10`
      );

      const carriers: EntityData[] = response.entities.map((record) => ({
        id: record[`${entityName}id`],
        name: record[fieldName],
        entityType: entityName,
      }));

      setSuggestions(carriers);
      setShowSuggestions(true);
    } catch (error) {
      console.error(MESSAGES.carrierSuggestionsFetchErrorMessage, error);
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [pcfContext, entityName, fieldName]);

  const openAdvancedLookup = async (sValue: string, callback: (result: EntityData[]) => void): Promise<void> => {
    try {
      const entityNames = entityName.includes(",") ? entityName.split(",").map((e) => e.trim()) : [entityName];

      const lookupOptions = {
        entityTypes: entityNames,
        disableMru: false,
        allowMultiSelect: allowMultiSelect,
        defaultViewId: CONFIG.VIEWS.ActiveCarrierId,
        viewIds: [CONFIG.VIEWS.ActiveCarrierId],
        searchText: sValue,
        filters: [
          {
            filterXml: CONFIG.FETCHXML.ACTIVECARRIER_FILTER_TEMPLATE.replace('{valueField}', fieldName).replace('{sValue}', `${sValue}%`),
            entityLogicalName: entityNames[0],
          },
        ],
      };

      const selectedItems = await pcfContext.utils.lookupObjects(lookupOptions);

      if (selectedItems && selectedItems.length > 0) {
        const entityData: EntityData[] = selectedItems.map((item) => ({
          id: item.id,
          name: item.name ?? "(Unnamed)",
          entityType: item.entityType,
        }));

        setSuggestions([]);
        setShowSuggestions(false);
        callback(entityData);
      }
    } catch (error) {
      console.error(MESSAGES.lookupLoadfailed, error);
      callback([]);
    }
  };

  const setSearchBoxValue = (values: EntityData[]): void => {
    const selectedValuesNames: string[] = values.map((item) => item.name);
    const namesString = selectedValuesNames.join(";");
    setSearchText(namesString);
    onItemChange?.(values);
  };

  const handleInputChange = (newValue: string) => {
    setSearchText(newValue);
    fetchCarrierSuggestions(newValue);
    onItemChange?.([{ name: newValue } as EntityData]);
  };

  const handleSuggestionSelect = (selected: EntityData) => {
    setSearchText(selected.name);
    setSuggestions([]);
    setShowSuggestions(false);
    onItemChange?.([selected]);
  };

  return (
    <Stack tokens={{ childrenGap: 15 }} verticalAlign="space-evenly" horizontalAlign="space-evenly">
      <StackItem>
        <Label required={isRequired} disabled={disabled} styles={{ root: { marginBottom: 4 } }}>
          {label}
        </Label>

        <TooltipHost content={placeHolder} id={`${entityName}lookup`}>
          <div style={{ position: "relative", display: "flex", flexDirection: "column", width: "100%" }}>
            <div style={{ display: "flex", alignItems: "center", background: "#f5f5f5", border: "none", height: 31 }}>
              <input
                type="text"
                aria-describedby={`${entityName}lookup`}
                aria-label={label}
                required={isRequired}
                placeholder={placeHolder}
                disabled={disabled}
                value={searchText}
                onChange={(e) => handleInputChange(e.target.value)}
                style={{ flex: 1, border: "none", outline: "none", paddingLeft: 12, paddingRight: 8, fontSize: 15, background: "transparent", height: "100%" }}
              />
              <PrimaryButton
                iconProps={{ iconName: "Search" }}
                onClick={() => openAdvancedLookup(searchText, setSearchBoxValue)}
                disabled={disabled}
                styles={{ root: { minWidth: 36, height: 31, borderRadius: 0, background: "#fff", border: "none", boxShadow: "none" }, rootHovered: { background: "#e1dfdd" }, icon: { fontSize: 16, color: "#605e5c" } }}
                ariaLabel="Search"
              />
            </div>

            {showSuggestions && suggestions.length > 0 && (
              <div style={{ position: "absolute", top: 38, left: 0, right: 0, background: "#fff", border: "1px solid #ccc", borderTop: "none", zIndex: "10001", maxHeight: 150, overflowY: "auto", height: "auto" }}>
                {suggestions.map((s) => (
                  <div key={s.id} onClick={() => handleSuggestionSelect(s)} style={{ padding: "6px 10px", cursor: "pointer" }} onMouseDown={(e) => e.preventDefault()}>
                    {s.name}
                  </div>
                ))}
              </div>
            )}
          </div>
        </TooltipHost>
      </StackItem>
    </Stack>
  );
};

export default CarrierLookupComponent;

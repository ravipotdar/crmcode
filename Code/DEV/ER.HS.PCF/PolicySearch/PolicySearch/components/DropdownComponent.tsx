import * as React from 'react';
import { CONFIG } from "../constants/config";
import { LABELS } from "../constants/labels";
import { MESSAGES } from "../constants/messages";
import { DropdownType } from "../constants/enum";
import { ENTITIES, ENTITY_NAME } from "../constants/entity";
import { IDropdownControlProps } from '../componentproperties/IDropdownControl';
import { Dropdown, DropdownMenuItemType, IDropdownOption, IDropdownStyles } from '@fluentui/react/lib/Dropdown';

const dropdownStyles: Partial<IDropdownStyles> = { dropdown: { width: 300, background: '#f5f5f5', } };

export const DropdownComponent: React.FC<IDropdownControlProps> = (props) => {
    const [selectedKeys, setSelectedKeys] = React.useState<string[]>([]);
    const [options, setOptions] = React.useState<IDropdownOption[]>([]);
    const [dropdownName, setDropdownName] = React.useState<string>();

    React.useEffect(() => {
        const fetchDropdownOptions = async () => {
            try {

                let encodedFetchXML: string;
                let entityName: string;
                let recordName: string;
                let recordId: string;
                let dropdownHeader: string;

                switch (props.dropdownType) {
                    case DropdownType.hsl_State:
                        encodedFetchXML = encodeURIComponent(CONFIG.FETCHXML.HSL_STATE_TEMPLATE);
                        entityName = encodeURIComponent(ENTITY_NAME.HSL_STATE);
                        recordId = ENTITIES.HSL_STATE.StateId;
                        recordName = ENTITIES.HSL_STATE.Name;
                        dropdownHeader = LABELS.states
                        setDropdownName(LABELS.state);
                        break;
                    case DropdownType.er_Office:
                        encodedFetchXML = encodeURIComponent(CONFIG.FETCHXML.ER_OFFICE_TEMPLATE);
                        entityName = encodeURIComponent(ENTITY_NAME.ER_OFFICE);
                        recordId = ENTITIES.ER_OFFICE.OfficeId;
                        recordName = ENTITIES.ER_OFFICE.Name;
                        dropdownHeader = LABELS.offices
                        setDropdownName(LABELS.office);
                        break;
                }

                if (entityName && encodedFetchXML) {

                    const response = await props.context?.webAPI.retrieveMultipleRecords(entityName, `?fetchXml=${encodedFetchXML}`);

                    if (response?.entities?.length > 0) {
                        const dynamicOptions: IDropdownOption[] = response.entities.map((opt) => ({
                            key: opt[recordId],
                            text: opt[recordName],
                        }));

                        const staticOptions: IDropdownOption[] = [
                            { key: LABELS.header, text: dropdownHeader, itemType: DropdownMenuItemType.Header },
                            { key: LABELS.divider, text: '-', itemType: DropdownMenuItemType.Divider },
                            { key: LABELS.selectAllKey, text: LABELS.selectAll, itemType: DropdownMenuItemType.SelectAll },
                            { key: LABELS.divider, text: '-', itemType: DropdownMenuItemType.Divider },
                        ];

                        setOptions([...staticOptions, ...dynamicOptions]);
                    }
                }
            } catch (error) {
                console.error(MESSAGES.globalOptionSetErrorMessage, error);
            }
        };

        fetchDropdownOptions();
    }, [props.context]);

    const handleDropdownChange = (event: React.FormEvent<HTMLDivElement>, option: IDropdownOption | undefined): void => {
        
        if (option) {

            const selectableOptions = options.filter(
                (o) => o.itemType === DropdownMenuItemType.Normal || o.itemType === undefined
            );

            const isSelectAll = option.key === LABELS.selectAllKey;
            let updatedKeys: string[] = [];

            if (isSelectAll) {

                const allSelected = selectedKeys.length >= selectableOptions.length;
                updatedKeys = allSelected ? [] : selectableOptions.map(o => o.key as string);
                if (!allSelected) updatedKeys.push(LABELS.selectAllKey);
            } else {

                const alreadySelected = selectedKeys.includes(option.key as string);
                updatedKeys = alreadySelected ? selectedKeys.filter(k => k !== option.key && k !== LABELS.selectAllKey) : [...selectedKeys.filter(k => k !== LABELS.selectAllKey), option.key as string];

                if (updatedKeys.length === selectableOptions.length) {
                    updatedKeys.push(LABELS.selectAllKey);
                }
            }

            setSelectedKeys(updatedKeys);

            // Callback: return selected *actual* options (not including divider or selectAll)
            const selectedOptions = options.filter(
                (opt) => updatedKeys.includes(opt.key as string) && opt.itemType !== DropdownMenuItemType.Divider && opt.key !== LABELS.selectAllKey
            );

            props.onSelectionChange?.(selectedOptions);
        }
    };

    return (
        <Dropdown
            placeholder={`Select ${dropdownName}`}
            label={`${dropdownName}`}
            selectedKeys={selectedKeys}
            onChange={handleDropdownChange}
            multiSelect={props.isMultiSelect}
            options={options}
            styles={dropdownStyles}
            className='inputbox'
        />
    );
};

import * as React from 'react';
import { LABELS } from "../constants/labels";
import { CONFIG } from "../constants/config";
import { MESSAGES } from "../constants/messages";
import { ENTITY_NAME } from "../constants/entity";
import { InsuranceTypeProps } from "../componentproperties/IInsuranceType";
import { ComboBox, IComboBox, IComboBoxOption, IComboBoxStyles, SelectableOptionMenuItemType } from '@fluentui/react';

const comboBoxStyles: Partial<IComboBoxStyles> = { root: { maxWidth: 300 } };

export const InsuranceType: React.FC<InsuranceTypeProps> = (props) => {
    const [options, setOptions] = React.useState<IComboBoxOption[]>([]);
    const [selectedKeys, setSelectedKeys] = React.useState<string[]>([]);

    React.useEffect(() => {
        const fetchLineOfCoverageOptions = async () => {
            try {

                const encodedFetchXML = encodeURIComponent(CONFIG.FETCHXML.LINEOFCOVERAGECODE__TEPLATE);
                const response = await props.context?.webAPI.retrieveMultipleRecords(ENTITY_NAME.STRINGMAP, `?fetchXml=${encodedFetchXML}`);

                if (response?.entities?.length > 0) {
                    const dynamicOptions: IComboBoxOption[] = response.entities.map((opt) => ({
                        key: opt.attributevalue,
                        text: opt.value
                    }));

                    const staticOptions: IComboBoxOption[] = [
                        { key: LABELS.header, text: LABELS.insuranceType, itemType: SelectableOptionMenuItemType.Header },
                        { key: LABELS.divider, text: '-', itemType: SelectableOptionMenuItemType.Divider },
                        { key: LABELS.selectAllKey, text: LABELS.selectAll, itemType: SelectableOptionMenuItemType.SelectAll },
                        { key: LABELS.divider, text: '-', itemType: SelectableOptionMenuItemType.Divider }
                    ];

                    setOptions([...staticOptions, ...dynamicOptions]);
                }
            } catch (error) {
                console.error(MESSAGES.globalOptionSetErrorMessage, error);
            }
        };

        fetchLineOfCoverageOptions();
    }, [props.context]);


    const onChange = (
        event: React.FormEvent<IComboBox>,
        option?: IComboBoxOption
    ): void => {
        if (!option) return;

        const selectableOptions = options.filter(
            (o) => o.itemType === SelectableOptionMenuItemType.Normal || o.itemType === undefined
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
            (opt) => updatedKeys.includes(opt.key as string) && opt.itemType !== SelectableOptionMenuItemType.Divider && opt.key !== LABELS.selectAllKey
        );

        props.onSelectionChange?.(selectedOptions);
    };

    return (
        <div>
            <ComboBox
                disabled={props.disabled}
                label={LABELS.insuranceType}
                placeholder={LABELS.selectInsuranceType}
                multiSelect
                options={options}
                selectedKey={selectedKeys}
                onChange={onChange}
                styles={comboBoxStyles}
                className='inputbox'
            />
        </div>
    );
};

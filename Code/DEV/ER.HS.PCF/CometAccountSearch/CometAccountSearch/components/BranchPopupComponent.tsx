import * as React from "react"
import { Layer, Popup, Overlay, FocusTrapZone, Dropdown, IDropdownOption, Stack, } from '@fluentui/react';
import "../css/style.css";


interface PopupComponentProps {
    isVisible: boolean;
    onBranchSelect: (branch: string) => void;
}

const branchOptions: IDropdownOption[] = [
    { key: '51', text: 'Emerson Rogers' },
    { key: '52', text: 'MBA' },
];

export const BranchPopupComponent: React.FC<PopupComponentProps> = (props) => {
    const handleBranchChange = (event: React.FormEvent<HTMLDivElement>, option?: IDropdownOption) => {
        if (option) {
            props.onBranchSelect(option.key as string);
        }
    };

    return (
        props.isVisible ? (
            <Layer>
                <Popup className="branchpopuproot" role="dialog" aria-modal="true"                >
                    <Overlay />
                    <FocusTrapZone>
                        <Stack role="document" className="branchpopupcontent">
                            <h3>Branch</h3>
                            <Dropdown
                                placeholder="select"
                                options={branchOptions}
                                onChange={handleBranchChange}
                                required={true}
                            />
                            {/* <DefaultButton onClick={() => props.onBranchSelect('')}>Select</DefaultButton> */}
                        </Stack>
                    </FocusTrapZone>
                </Popup>
            </Layer>
        ) : null
    );
};

import { IDropdownOption } from "@fluentui/react";
import { IInputs } from "../generated/ManifestTypes";
import { DropdownType } from "../constants/enum";


export interface IDropdownControlProps {
  context: ComponentFramework.Context<IInputs>;
  dropdownType: DropdownType,
  isMultiSelect: boolean,
  selectedStateId: string | undefined,
  isDisabled:boolean,
  onSelectionChange?: (selectedOptions: IDropdownOption[]) => void;
}
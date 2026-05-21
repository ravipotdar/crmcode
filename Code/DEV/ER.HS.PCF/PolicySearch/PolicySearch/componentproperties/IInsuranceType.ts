import { IComboBoxOption } from "@fluentui/react";
import { IInputs } from "../generated/ManifestTypes";


export interface OptionSetOption {
  key: number;
  text: string;
}

export interface InsuranceTypeProps {
  context: ComponentFramework.Context<IInputs>;
  disabled:boolean;
  onSelectionChange?: (selectedOptions: IComboBoxOption[]) => void; 
}
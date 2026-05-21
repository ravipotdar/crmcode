import { IComboBox, IComboBoxOption } from "@fluentui/react";
import { IInputs } from "../generated/ManifestTypes";

export interface ICarrierLookupProps {
	entityName: string,
	fieldName: string,
	label: string,
	placeHolder: string,
	pcfContext: ComponentFramework.Context<IInputs>
	isRequired?: boolean,
	onItemChange?: (value: EntityData[]) => void,
	disabled?: boolean,
	allowMultiSelect?: boolean,
	value?: EntityData[] | undefined
}
export interface EntityData {
	id: string;
	name: string;
	entityType: string
}
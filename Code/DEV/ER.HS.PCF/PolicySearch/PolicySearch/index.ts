import * as React from "react";
import { Root } from "react-dom/client";
import { createRoot } from "react-dom/client";
import { IInputs, IOutputs } from "./generated/ManifestTypes";
import { PolicySearchComponent } from "./components/PolicySearchComponent";

export class PolicySearch implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    private _container: HTMLDivElement;
    private _notifyOutputChanged: () => void;
    private _context: ComponentFramework.Context<IInputs>;
    private _root: Root | undefined;
    private _selectedPolicy:ComponentFramework.LookupValue | null

    constructor() {
        // Empty
    }

    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
        state: ComponentFramework.Dictionary,
        container: HTMLDivElement
    ): void {
        this._context = context;
        this._notifyOutputChanged = notifyOutputChanged;
        this._container = container;
        this._root = createRoot(container);
    }


    public updateView(context: ComponentFramework.Context<IInputs>): void {
        this._context = context;
        const props = {
            carrier: context.parameters.carrierOnStatement.raw || "",
            policyNumber: context.parameters.policyNumber.raw || "",
            agency: context.parameters.agencyOnStatement.raw || "",
            insured: context.parameters.insuredOnStatement.raw || "",
            branch: context.parameters.branch.raw?.toString() || "",
            effectiveDate: context.parameters.effectiveDate.raw || undefined,
            context: this._context,
            onSelectPolicy: (policy: ComponentFramework.LookupValue ) => {
                this._selectedPolicy = policy;
                this._notifyOutputChanged();
            },
            policySearchConfiguration: context.parameters.policySearchConfiguration.raw || "",
        };

        this._root?.render(React.createElement(PolicySearchComponent, props));
    }

    public getOutputs(): IOutputs {
         const output: ComponentFramework.LookupValue[] | undefined = this._selectedPolicy?.id
        ? [this._selectedPolicy]
        : undefined;

    return {
        selectedPolicy: output
    };
    }

    public destroy(): void {
        // ReactDOM.unmountComponentAtNode(this._container);
    }
}

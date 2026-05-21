import * as React from "react";
import { Root, createRoot } from "react-dom/client";
import { IInputs, IOutputs } from "./generated/ManifestTypes";
import { CometAccountSearchComponent } from "./components/CometAccountSearchComponent";

export class CometAccountSearch implements ComponentFramework.StandardControl<IInputs, IOutputs> {

    private _container: HTMLDivElement;
    private _notifyOutputChanged: () => void;
    private _context: ComponentFramework.Context<IInputs>;
    private _root: Root | undefined;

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
            name: context.parameters.name.raw || "",
            accountId: context.parameters.accountId,
            branch: context.parameters.branch.raw?.toString() || "",
            configuration: context.parameters.configuration.raw || "",
            context: this._context,
        };

        this._root?.render(React.createElement(CometAccountSearchComponent, props));
    }




    public getOutputs(): IOutputs {
        return {};
    }


    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

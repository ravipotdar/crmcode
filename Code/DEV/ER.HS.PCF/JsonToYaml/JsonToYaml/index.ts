
import { sampleJsonData,sampleLabelData, Utility } from "../Common/Utility";
import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as YAML from 'yaml'
 
export class JsonToYaml implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    
    // Value of the field is stored and used inside the control
	private _legacyDataJsonValue: string;
    private _headerLabelJsonValue: string;
    private textAreaElement: HTMLTextAreaElement;
	// Reference to the control container HTMLDivElement
	// This element contains all elements of our custom control example
	private _container: HTMLDivElement;
 

    /**
     * Empty constructor.
     */
    constructor() {
        // Empty
    }

    /**
     * Used to initialize the control instance. Controls can kick off remote server calls and other initialization actions here.
     * Data-set values are not initialized here, use updateView.
     * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to property names defined in the manifest, as well as utility functions.
     * @param notifyOutputChanged A callback method to alert the framework that the control has new outputs ready to be retrieved asynchronously.
     * @param state A piece of data that persists in one session for a single user. Can be set at any point in a controls life cycle by calling 'setControlState' in the Mode interface.
     * @param container If a control is marked control-type='standard', it will receive an empty div element within which it can render its content.
     */
    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
        state: ComponentFramework.Dictionary,
        container: HTMLDivElement
    ): void {
        // Add control initialization code
		this._container = document.createElement("div");
        this.textAreaElement = document.createElement("textarea");
        this.textAreaElement.setAttribute("rows","25");
        this.textAreaElement.setAttribute("cols","60");
        this.textAreaElement.setAttribute("readonly","true");
        this.textAreaElement.setAttribute("style","width:100%");
        this._legacyDataJsonValue = context.parameters.legacyDataJsonValue.raw!; //Bounded field
        this._headerLabelJsonValue = context.parameters.headerLabelJsonValue.raw!; //Static parameter 
        const utility=new Utility();
        
        try{
            console.log(this._legacyDataJsonValue);
            console.log(this._headerLabelJsonValue);
            //this._legacyDataJsonValue=JSON.stringify(sampleJsonData);//TODO: TO DELETE AFTER TESTING
            //this._headerLabelJsonValue=JSON.stringify(sampleLabelData);//TODO: TO DELETE AFTER TESTING
            if(this._legacyDataJsonValue && this._headerLabelJsonValue){
                const inputJson=JSON.parse(this._legacyDataJsonValue);
                console.log('Parsed:inputJson');
                const labelJson=JSON.parse(this._headerLabelJsonValue);
                console.log('Parsed:labelJson');
                const cleanJson= utility.performJsonCleanup(inputJson,labelJson);
                console.log('Parsed:cleanJson');
                this.textAreaElement.value=YAML.stringify(cleanJson);
                console.log('Parsed:cleanJson');
            }
        }
        catch(e:any)
        {
            console.log(e.message);
        }
        this._container.appendChild(this.textAreaElement);
		container.appendChild(this._container);
    }

       
    /**
     * Called when any value in the property bag has changed. This includes field values, data-sets, global values such as container height and width, offline status, control metadata values such as label, visible, etc.
     * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to names defined in the manifest, as well as utility functions
     */
    public updateView(context: ComponentFramework.Context<IInputs>): void {
        // Add code to update control view
        // storing the latest context from the control.
    }

    

    /**
     * It is called by the framework prior to a control receiving new data.
     * @returns an object based on nomenclature defined in manifest, expecting object[s] for property marked as "bound" or "output"
     */
    public getOutputs(): IOutputs {
        return {
           // legacyDataJsonValue: this._legacyDataJsonValue
        };
    }

    /**
     * Called when the control is to be removed from the DOM tree. Controls should use this call for cleanup.
     * i.e. cancelling any pending remote calls, removing listeners, etc.
     */
    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}
 
 
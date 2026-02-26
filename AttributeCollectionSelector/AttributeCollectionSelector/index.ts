import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { ProcessingTimeAdjusterComponent, IProcessingTimeAdjusterProps } from "./ProcessingTimeAdjusterComponent";

export class ProcessingTimeAdjuster implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private currentValue: number;

    constructor() {
        this.currentValue = 0;
    }

    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
        state: ComponentFramework.Dictionary
    ): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.context = context;
        this.currentValue = context.parameters.ProcessingTime.raw ?? 0;
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const isEditable = context.parameters.IsEditable?.raw !== false;
        const allowDirectEdit = context.parameters.AllowDirectEdit?.raw === true;
        const showLabel = context.parameters.ShowLabel?.raw !== false;
        const fieldLabel = context.parameters.FieldLabel?.raw || "Processing Time";

        const props: IProcessingTimeAdjusterProps = {
            value: context.parameters.ProcessingTime.raw ?? 0,
            disabled: context.mode.isControlDisabled,
            isEditable: isEditable,
            allowDirectEdit: allowDirectEdit,
            showLabel: showLabel,
            fieldLabel: fieldLabel,
            onChange: this.onChange.bind(this)
        };

        return React.createElement(ProcessingTimeAdjusterComponent, props);
    }

    public getOutputs(): IOutputs {
        return {
            ProcessingTime: this.currentValue
        };
    }

    public destroy(): void {
        // Cleanup if needed
    }

    private onChange(newValue: number): void {
        this.currentValue = newValue;
        this.notifyOutputChanged();
    }
}

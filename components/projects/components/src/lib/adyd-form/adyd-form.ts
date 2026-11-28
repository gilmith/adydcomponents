import {Component, contentChild, effect, input} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule} from "@angular/forms";
import {FormlyFieldConfig, FormlyFormOptions, FormlyModule} from "@ngx-formly/core";
import {AdydFormField} from "../model/AdydFormField";



@Component({
    imports: [
        ReactiveFormsModule,
        FormlyModule
    ],
    selector: 'adyd-form',
    styleUrl: './adyd-form.css',
    templateUrl: './adyd-form.html',
})
export class AdydForm<T extends Record<string, any> = Record<string, any>> {
    public formGroupInputSignal = input.required<FormGroup>();
    public formlyFields = input.required<FormlyFieldConfig[]>();
    public editableModel = input.required<T>();

    /** Componente proyectado que aporta valores extra al formulario. */
    public readonly projectedField = contentChild(AdydFormField);

    /** Opciones de Formly. `formState` queda disponible en `field.options.formState`. */
    public readonly options: FormlyFormOptions = {formState: {}};

    constructor() {
        effect(() => {
            const field = this.projectedField();
            if (!field) {
                return;
            }

            const name = field.fieldName();
            const value = field.fieldValue();

            this.options.formState = {
                ...(this.options.formState as Record<string, unknown>),
                [name]: value,
            };

            const group = this.formGroupInputSignal();
            const control = group.get(name);
            if (control) {
                control.setValue(value, {emitEvent: false});
            } else {
                group.addControl(name, new FormControl(value));
            }
        });
    }
}

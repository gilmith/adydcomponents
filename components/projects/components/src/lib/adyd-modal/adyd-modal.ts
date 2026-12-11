import {
    Component,
    ComponentRef,
    ElementRef,
    input,
    inputBinding,
    output, Type,
    viewChild,
    ViewContainerRef
} from '@angular/core';

@Component({
    imports: [],
    selector: 'lib-adyd-modal',
    styleUrl: './adyd-modal.css',
    templateUrl: './adyd-modal.html',
})
export class AdydModal {
    public readonly title = input.required<string>();
    public readonly dialogId = input<string>('adydDialog');
    public readonly closed = output<void>();

    private readonly dialogRef = viewChild<ElementRef<HTMLDialogElement>>('dialogEl');
    private readonly bodyHost = viewChild('bodyHost', {read: ViewContainerRef});

    private contentRef?: ComponentRef<unknown>;

    protected readonly titleId = () => `${this.dialogId()}Label`;

    public openWithComponent<T extends object>(
        component: Type<T>,
        inputs?: Record<string, unknown>
    ): ComponentRef<T> | undefined {
        const host = this.bodyHost();
        if (!host) {
            return undefined;
        }

        host.clear();

        const bindings = Object.entries(inputs ?? {}).map(([key, value]) =>
            inputBinding(key, () => value)
        );

        const ref = host.createComponent(component, {bindings});
        this.contentRef = ref;

        this.dialogRef()?.nativeElement.showModal();
        return ref;

    }

    public close(): void {
        this.dialogRef()?.nativeElement.close();
        this.contentRef?.destroy();
        this.contentRef = undefined;
        this.closed.emit();
    }

    protected onBackdropClick(event: MouseEvent): void {
        const dialog = this.dialogRef()?.nativeElement;
        if (dialog && event.target === dialog) {
            this.close();
        }
    }
}

import {Component, HostListener, input, output, signal} from '@angular/core';
import {NgClass} from '@angular/common';
import {AdydMessageType} from '../model/adyd-message-type';

@Component({
  imports: [NgClass],
  selector: 'adyd-toast',
  styleUrl: './adyd-toast.css',
  templateUrl: './adyd-toast.html',
})
export class AdydToast {

  public title = input.required<string>();
  public message = input.required<string>();
  public type = input.required<AdydMessageType>();

  protected readonly hidden = signal(false);
  public onClosed = output<void>();

  /** Cierre instantáneo: quita el toast del DOM sin esperar la transición de Bootstrap. */
  protected onClose(): void {
    this.hidden.set(true);
    this.onClosed.emit();
  }

  /** Red de seguridad si el host cierra el toast vía API JS de Bootstrap (Toast.hide()). */
  @HostListener('hidden.bs.toast')
  protected onHiddenBsToast(): void {
    this.hidden.set(true);
    this.onClosed.emit();
  }

  protected getType(): string {
    const type = this.type();
    if (type === 'success') {
      return 'adnd-toast--success';
    }
    if (type === 'info') {
      return 'adnd-toast--info';
    }
    return 'adnd-toast--error';
  }
}
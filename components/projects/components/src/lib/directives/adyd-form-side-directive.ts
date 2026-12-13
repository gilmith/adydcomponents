import {Directive} from '@angular/core';

/**
 * Marca contenido proyectado que debe colocarse en la columna lateral de
 * `<adyd-form>` (por ejemplo, imágenes) en lugar del flujo normal sobre el formulario.
 *
 * ```html
 * <adyd-form ...>
 *   <adyd-img-editable adydFormSide fieldName="imagen" imageUrl="..." />
 * </adyd-form>
 * ```
 *
 * El layout lateral se aplica con puro CSS (`grid` + `:has()`) mediante el
 * selector de atributo `[adydFormSide]`, así que la directiva es opcional:
 * basta añadir el atributo al elemento proyectado. Esta directiva existe para
 * documentar la convención y permitir tooling estático sobre el marcador.
 */
@Directive({
    selector: '[adydFormSide]',
})
export class AdydFormSideDirective {
}
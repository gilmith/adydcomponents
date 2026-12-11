/** Botón de la barra de navegación custom (no es un campo Formly). */
export interface NavBarButton {
    /** Identificador de la acción: el padre la usa para distinguir el botón pulsado. */
    action: string;
    /** Texto visible del botón. */
    label: string;
    /** Variante Bootstrap: primary, secondary, danger, ... */
    variant?: string;
    /** Clase(s) del icono, p. ej. `bi bi-check-lg`. */
    icon?: string;
    /** Estado deshabilitado. */
    disabled?: boolean;
}

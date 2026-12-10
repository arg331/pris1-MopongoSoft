import { Directive, ElementRef, effect, inject, input } from '@angular/core';

/**
 * Lleva a la vista un aviso cada vez que cambia su contenido, para que un error
 * mostrado arriba de la página no pase desapercibido si el usuario está abajo.
 */
@Directive({ selector: '[sdAvisoVisible]' })
export class AvisoVisible {
  readonly sdAvisoVisible = input<unknown>();
  private readonly elemento = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    effect(() => {
      if (this.sdAvisoVisible() == null) {
        return;
      }
      this.elemento.nativeElement.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
    });
  }
}

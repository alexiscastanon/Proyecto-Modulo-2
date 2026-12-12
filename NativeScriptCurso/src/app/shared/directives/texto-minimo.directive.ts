import { Directive, forwardRef, Input } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

@Directive({
  selector: '[appTextoMinimo]',
  providers: [{ provide: NG_VALIDATORS, useExisting: forwardRef(() => TextoMinimoDirective), multi: true }]
})
export class TextoMinimoDirective implements Validator {
  @Input('appTextoMinimo') minimo = 3;

  validate(control: AbstractControl): ValidationErrors | null {
    const texto = String(control.value ?? '').trim();
    if (!texto) return null;
    const longitud = Number(this.minimo) || 3;
    return texto.length >= longitud
      ? null
      : { textoMinimo: { requiredLength: longitud, actualLength: texto.length } };
  }
}

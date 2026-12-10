import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { mensajeDeError } from '../../core/errores';

/** Obligatorio y no solo espacios. */
function obligatorio(c: AbstractControl): ValidationErrors | null {
  return String(c.value ?? '').trim() ? null : { required: true };
}

/** Sin marcado HTML en nombres y apellidos (el backend aplica la misma regla). */
const SIN_ETIQUETAS = Validators.pattern(/^[^<>]*$/);

/**
 * P17 · Autorregistro de usuarios externos: tutores legales (para inscribir a menores en las escuelas)
 * y representantes de entidades con convenio (para solicitar reservas institucionales).
 * La comunidad universitaria no se registra aquí: la da de alta la administración (P16).
 */
@Component({
  selector: 'app-registro',
  imports: [ReactiveFormsModule, RouterLink, MatButtonModule, MatButtonToggleModule, MatFormFieldModule, MatIconModule,
    MatInputModule],
  templateUrl: './registro.html',
  styleUrl: '../login/login.scss',
})
export class RegistroPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly enviando = signal(false);
  protected readonly error = signal<string | null>(null);
  /** P23: el representante queda pendiente de validación por la administración. */
  protected readonly pendiente = signal(false);

  protected readonly form = inject(FormBuilder).nonNullable.group({
    tipo: ['TUTOR' as 'TUTOR' | 'REPRESENTANTE', Validators.required],
    nombre: ['', [obligatorio, Validators.maxLength(60), SIN_ETIQUETAS]],
    apellidos: ['', [obligatorio, Validators.maxLength(100), SIN_ETIQUETAS]],
    email: ['', [Validators.required, Validators.email]],
    telefono: [''],
    password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(72)]],
    cifEntidad: [''],
  });

  constructor() {
    // Las reglas del teléfono y del CIF dependen del tipo de cuenta. Se recalculan al cambiarlo para que
    // un error del tipo anterior (p. ej. el CIF vacío de representante) no bloquee el formulario.
    this.ajustarValidadores();
    this.form.controls.tipo.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => this.ajustarValidadores());
  }

  private ajustarValidadores(): void {
    const { telefono, cifEntidad } = this.form.controls;
    if (this.esRepresentante()) {
      // P24: teléfono opcional para los representantes; el CIF de la entidad, obligatorio
      telefono.setValidators([Validators.maxLength(20), Validators.pattern(/^[+]?[0-9][0-9 ()-]{5,19}$/)]);
      cifEntidad.setValidators([obligatorio, Validators.pattern(/^\s*[A-Za-z0-9]{9}\s*$/)]);
    } else {
      // P24: teléfono obligatorio para los tutores; sin CIF
      telefono.setValidators([obligatorio, Validators.maxLength(20), Validators.pattern(/^[+]?[0-9][0-9 ()-]{5,19}$/)]);
      cifEntidad.clearValidators();
    }
    telefono.updateValueAndValidity({ emitEvent: false });
    cifEntidad.updateValueAndValidity({ emitEvent: false });
  }

  protected esRepresentante(): boolean {
    return this.form.controls.tipo.value === 'REPRESENTANTE';
  }

  protected registrar(): void {
    if (this.form.invalid || this.enviando()) {
      this.form.markAllAsTouched();
      return;
    }
    this.enviando.set(true);
    this.error.set(null);
    const v = this.form.getRawValue();
    this.auth
      .registrar({
        tipo: v.tipo,
        nombre: v.nombre.trim(),
        apellidos: v.apellidos.trim(),
        email: v.email.trim(),
        password: v.password,
        telefono: v.telefono.trim() || null,
        cifEntidad: v.tipo === 'REPRESENTANTE' ? v.cifEntidad.trim().toUpperCase() : null,
      })
      .subscribe({
        next: (r) => {
          if (r.pendienteValidacion) {
            this.enviando.set(false);
            this.pendiente.set(true);
          } else {
            void this.router.navigateByUrl('/escuelas');
          }
        },
        error: (err: unknown) => {
          this.error.set(mensajeDeError(err));
          this.enviando.set(false);
        },
      });
  }
}

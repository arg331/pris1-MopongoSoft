package es.ual.sadual.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/** P52 · Corrección por el tutor del teléfono y del contacto de emergencia del menor (P44). */
public record ContactoMenorRequest(
        @NotBlank(message = "El teléfono de contacto del tutor es obligatorio") @Pattern(regexp = "^$|^[+]?[0-9][0-9 ()-]{5,19}$", message = "El teléfono solo puede contener números, espacios, +, guiones y paréntesis") @Size(max = 20) String telefonoTutor,
        @NotBlank(message = "Indica una persona de contacto de emergencia") @Size(max = 120) String contactoEmergenciaNombre,
        @NotBlank(message = "Indica el teléfono del contacto de emergencia") @Pattern(regexp = "^$|^[+]?[0-9][0-9 ()-]{5,19}$", message = "El teléfono solo puede contener números, espacios, +, guiones y paréntesis") @Size(max = 20) String contactoEmergenciaTelefono) {
}

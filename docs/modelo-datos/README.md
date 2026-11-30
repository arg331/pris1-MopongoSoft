# Modelo de datos de SAD-UAL · versión 1.3

Responsable: **Javier Zúñiga Carmona (Base de Datos)**. Última revisión: **30/11/2026**.

Este documento describe el Modelo Entidad-Relación (MER) y el modelo relacional **v1.3** de SAD-UAL, que
corresponden al esquema que se ejecuta en producción (`database/01_schema.sql`, versión 1.3). Es la base
del artefacto 4 del expediente (G4 · Preparación técnica) para el Hito 2.

| Diagrama | PNG | PDF |
|---|---|---|
| Modelo Entidad-Relación v1.3 | [MER.png](MER.png) | [MER.pdf](MER.pdf) |
| Modelo relacional v1.3 (PostgreSQL) | [ModeloRelacional.png](ModeloRelacional.png) | [ModeloRelacional.pdf](ModeloRelacional.pdf) |

**Actualización del 30/11/2026:** los diagramas publicados hasta ahora eran los de la v1.1 (Hito 1). Se ha
actualizado `fuentes/generar_diagramas.py` a la v1.3 y se han regenerado el MER y el modelo relacional. Las
15 tablas y todas sus columnas coinciden con `database/01_schema.sql`.
Las respuestas del cliente del 18/11 (P47–P60) no cambian el modelo: P52 (contacto de emergencia visible
para la administración) se resolvió en la API y la pantalla, sin columnas nuevas.

## 1. Cómo regenerar los diagramas

La fuente de verdad es `database/01_schema.sql`. Si cambia el esquema, hay que actualizar
`fuentes/generar_diagramas.py` y volver a generar:

```bash
cd docs/modelo-datos/fuentes
python3 generar_diagramas.py   # requiere Graphviz (dot y neato)
```

Genera `MER.dot` y `ModeloRelacional.dot` en `fuentes/` y sus `.png` y `.pdf` en `docs/modelo-datos/`.

**Leyenda de colores** (igual en los dos diagramas): azul, Release V1; verde, Incremento 2 / Variación 7;
naranja, añadido tras la validación del cliente del 25/10/2026; morado, modelo v1.2–v1.3 (decisiones del
cliente del 09–11/11/2026). En el MER, el borde doble indica entidad débil.

## 2. Modelo Entidad-Relación

### 2.1 Entidades

| Entidad | Atributos (clave primaria en primer lugar) | Incremento |
|---|---|---|
| ROL | id_rol, codigo, nombre, max_reservas_semana, antelacion_max_dias | Release V1 |
| USUARIO | id_usuario, nombre, apellidos, email, password_hash, telefono, activo, fecha_alta | Release V1 |
| TIPO_INSTALACION | id_tipo, nombre, descripcion | Release V1 |
| INSTALACION | id_instalacion, nombre, ubicacion, aforo, duracion_franja_min, activa, descripcion | Release V1 |
| HORARIO_INSTALACION *(débil)* | id_horario, dia_semana, hora_apertura, hora_cierre | Release V1 |
| RESERVA | id_reserva, fecha, hora_inicio, hora_fin, estado, fecha_creacion, fecha_cancelacion, fecha_resolucion, motivo_rechazo | Release V1 (+ v1.2) |
| BLOQUEO | id_bloqueo, inicio, fin, motivo, observaciones | Release V1 |
| ENTIDAD_CONVENIO | id_entidad, nombre, cif, email_contacto, telefono, fecha_inicio, fecha_fin, activa, suspendida_hasta, motivo_suspension | Variación 7 (+ v1.3) |
| SANCION | id_sancion, motivo, fecha_inicio, fecha_fin | Variación 7 |
| EVENTO | id_evento, nombre, descripcion, inicio, fin, aforo_maximo, estado, publico | Variación 7 (+ v1.3) |
| ESCUELA | id_escuela, nombre, temporada, fecha_inicio, fecha_fin, edad_min, edad_max, plazas, dias_horario, estado | Variación 7 (+ v1.2) |
| HORARIO_ESCUELA *(débil)* | id_horario_escuela, dia_semana, hora_inicio, hora_fin | v1.2 |
| MENOR | id_menor, nombre, apellidos, fecha_nacimiento, consentimiento_rgpd, fecha_consentimiento, telefono_tutor, contacto_emergencia_nombre, contacto_emergencia_telefono | Variación 7 (+ v1.2–v1.3) |

### 2.2 Relaciones

Se usa la misma notación que en la entrega G4 y en el diagrama: el par (mín., máx.) escrito junto a una
entidad indica cuántas instancias de esa entidad se asocian con **una** instancia de la otra. Por ejemplo,
en *realiza*, USUARIO (1,1) significa que cada reserva la hace exactamente un usuario, y RESERVA (0,n), que
un usuario puede tener ninguna o muchas reservas.

| Relación | Entidades y participación | Tipo | Atributos propios |
|---|---|---|---|
| pertenece | ROL (1,1) — USUARIO (0,n) | N:1 | — |
| representa | USUARIO (0,n) — ENTIDAD_CONVENIO (0,1) | N:1 | — |
| realiza | USUARIO (1,1) — RESERVA (0,n) | 1:N | — |
| autoriza | USUARIO (0,1) — RESERVA (0,n) | 1:N | — |
| en nombre de | ENTIDAD_CONVENIO (0,1) — RESERVA (0,n) | 1:N | — |
| se reserva | RESERVA (0,n) — INSTALACION (1,1) | N:1 | — |
| es de tipo | INSTALACION (0,n) — TIPO_INSTALACION (1,1) | N:1 | — |
| abre en *(identificadora)* | INSTALACION (1,1) — HORARIO_INSTALACION (0,n) | 1:N | — |
| bloquea | BLOQUEO (0,n) — INSTALACION (1,1) | 1:N | — |
| crea | BLOQUEO (0,n) — USUARIO (1,1) | 1:N | — |
| genera (evento) | EVENTO (0,1) — BLOQUEO (0,n) | 1:N | — |
| genera (escuela) | ESCUELA (0,1) — BLOQUEO (0,n) | 1:N | — |
| recibe | USUARIO (1,1) — SANCION (0,n) | 1:N | — |
| origina | SANCION (0,1) — RESERVA (0,1) | 1:1 | — |
| organiza | EVENTO (0,n) — USUARIO (1,1) | 1:N | — |
| se inscribe | EVENTO (0,n) — USUARIO (0,n) | N:M | fecha_inscripcion, estado |
| tutela | USUARIO (1,1) — MENOR (0,n) | 1:N | — |
| se matricula | MENOR (0,n) — ESCUELA (0,n) | N:M | fecha_inscripcion, estado |
| se imparte en | ESCUELA (0,n) — INSTALACION (1,1) | N:1 | — |
| tiene sesiones *(identificadora)* | ESCUELA (1,1) — HORARIO_ESCUELA (0,n) | 1:N | — |

## 3. Modelo relacional (PostgreSQL)

Notación: **PK** en negrita, *FK* en cursiva con la tabla a la que apunta, `?` = admite nulo. Todas las
claves primarias simples son `GENERATED ALWAYS AS IDENTITY`.

| Tabla | Columnas |
|---|---|
| rol | **id_rol**, codigo (UQ), nombre, max_reservas_semana, antelacion_max_dias |
| entidad_convenio | **id_entidad**, nombre, cif (UQ), email_contacto?, telefono?, fecha_inicio, fecha_fin?, activa, suspendida_hasta?, motivo_suspension? |
| usuario | **id_usuario**, *id_rol* → rol, *id_entidad?* → entidad_convenio, nombre, apellidos, email (UQ), password_hash, telefono?, activo, fecha_alta |
| tipo_instalacion | **id_tipo**, nombre (UQ), descripcion? |
| instalacion | **id_instalacion**, *id_tipo* → tipo_instalacion, nombre (UQ), ubicacion?, aforo, duracion_franja_min, activa, descripcion? |
| horario_instalacion | **id_horario**, *id_instalacion* → instalacion, dia_semana, hora_apertura, hora_cierre |
| reserva | **id_reserva**, *id_usuario* → usuario, *id_instalacion* → instalacion, *id_entidad?* → entidad_convenio, *id_autorizador?* → usuario, fecha, hora_inicio, hora_fin, estado, fecha_creacion, fecha_cancelacion?, fecha_resolucion?, motivo_rechazo? |
| evento | **id_evento**, *id_organizador* → usuario, nombre, descripcion?, inicio, fin, aforo_maximo, estado, publico |
| escuela | **id_escuela**, *id_instalacion* → instalacion, nombre, temporada, fecha_inicio, fecha_fin, edad_min, edad_max, plazas, dias_horario?, estado |
| horario_escuela | **id_horario_escuela**, *id_escuela* → escuela, dia_semana, hora_inicio, hora_fin |
| bloqueo | **id_bloqueo**, *id_instalacion* → instalacion, *id_creador* → usuario, *id_evento?* → evento, *id_escuela?* → escuela, inicio, fin, motivo, observaciones? |
| inscripcion_evento | ***id_evento*** → evento, ***id_usuario*** → usuario, fecha_inscripcion, estado |
| menor | **id_menor**, *id_tutor* → usuario, nombre, apellidos, fecha_nacimiento, consentimiento_rgpd, fecha_consentimiento, telefono_tutor, contacto_emergencia_nombre, contacto_emergencia_telefono |
| inscripcion_escuela | ***id_escuela*** → escuela, ***id_menor*** → menor, fecha_inscripcion, estado |
| sancion | **id_sancion**, *id_usuario* → usuario, *id_reserva?* → reserva (UQ), motivo, fecha_inicio, fecha_fin |

Paso del MER al relacional:

- Las relaciones 1:N se implementan con una clave foránea en el lado N (por ejemplo, `reserva.id_usuario`).
- Las dos N:M (`se inscribe` y `se matricula`) generan las tablas `inscripcion_evento` e
  `inscripcion_escuela`, con clave primaria compuesta y sus atributos propios.
- La 1:1 `origina` es la clave foránea `sancion.id_reserva` con restricción `UNIQUE`.
- Las entidades débiles (`horario_instalacion`, `horario_escuela`) borran en cascada con su entidad fuerte.

## 4. Restricciones e integridad

| Restricción | Tabla | Qué garantiza | Regla |
|---|---|---|---|
| `ex_reserva_sin_solape` (EXCLUDE con `btree_gist`) | reserva | Dos reservas activas (`PENDIENTE`, `CONFIRMADA`) de la misma instalación no se solapan, también con peticiones concurrentes. | Cero dobles reservas (P10) |
| `uq_reserva_usuario_dia` (índice único parcial) | reserva | Una sola reserva activa por usuario y día; las institucionales quedan fuera. | P1 |
| `ex_bloqueo_sin_solape` (EXCLUDE) | bloqueo | Dos bloqueos de la misma instalación no se solapan. | P7, P11 |
| `ck_reserva_estado` | reserva | Estados válidos: PENDIENTE, CONFIRMADA, CANCELADA, NO_PRESENTADO, FINALIZADA, RECHAZADA. | P21 |
| `ck_reserva_rechazo` | reserva | Solo se rechaza una reserva institucional, y siempre con autorizador y fecha de resolución. | P21 |
| `ck_bloqueo_motivo`, `ck_bloqueo_evento`, `ck_bloqueo_escuela` | bloqueo | Motivo válido; un bloqueo EVENTO o ESCUELA lleva su evento o escuela, y solo ellos. | P11, P19 |
| `ck_menor_consentimiento` | menor | No se guardan datos de un menor sin el consentimiento RGPD del tutor. | P22 |
| `publico` (CHECK) | evento | Quién puede inscribirse: COMUNIDAD_UAL o COMUNIDAD_Y_EXTERNOS. | P33 |
| `ck_rol_codigo` | rol | Perfiles: ALUMNADO, PDI, PAS, EXTERNO, ADMIN. | P15 |
| `duracion_franja_min` (CHECK 15–240) | instalacion | Duración de franja configurable por instalación. | P12 |

## 5. Reglas de negocio en la base de datos

| Objeto | Tipo | Qué hace | Regla |
|---|---|---|---|
| `tg_validar_reserva` | Trigger | Rechaza reservas en franjas bloqueadas o fuera del horario de apertura. | P7, P11 |
| `tg_sancionar_no_presentado` | Trigger | Al marcar NO_PRESENTADO, crea la sanción hasta el domingo de esa semana. No sanciona al representante en reservas institucionales. | P3, P32 |
| `tg_bloqueo_cancela_reservas` | Trigger | Un bloqueo de la administración cancela las reservas activas que pisa. | P7 |
| `tg_validar_representante` | Trigger | Solo un usuario EXTERNO puede representar a una entidad con convenio. | P17 |
| `tg_aforo_evento` | Trigger | No permite superar el aforo de un evento (solo cuentan inscripciones ACTIVAS). | P18 |
| `tg_validar_inscripcion_escuela` | Trigger | Comprueba la edad del menor a la fecha de inscripción y las plazas libres. | P20 |
| `fn_franjas_disponibles` | Función | Devuelve las franjas de una instalación en una fecha y si están libres. | F03 |
| `fn_cerrar_instalaciones` | Función | Cierra todas las instalaciones en un periodo (festivo o cierre). Cubre los huecos alrededor de bloqueos previos (corrección de la INC-04) y cancela las sesiones de escuela que pisa. | P11, P42 |
| `fn_generar_bloqueos_escuela` | Función | Crea los bloqueos ESCUELA de toda la temporada a partir del horario semanal. | P19 |
| `v_reservas_detalle` | Vista | Listado de reservas con datos legibles para «Mis reservas» y el panel de administración. | F05, F10 |

## 6. Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 1.0 | 19/10/2026 | Modelo inicial de la Release V1 con las tablas de la Variación 7 preparadas. |
| 1.1 | 26/10/2026 | Reglas validadas por el cliente el 25/10 (P1–P22): `usuario.id_entidad` (representantes), motivo CIERRE, `fn_cerrar_instalaciones` y `tg_validar_representante`. |
| 1.2 | 09/11/2026 | Estado RECHAZADA y datos de resolución en `reserva` (P21); motivo ESCUELA e `id_escuela` en `bloqueo`; tabla `horario_escuela` y fechas de temporada (P19); consentimiento RGPD del menor (P22); estado en `inscripcion_evento` (P18); edad a la fecha de inscripción (P20); `fn_generar_bloqueos_escuela`. |
| 1.3 | 11/11/2026 | Suspensión de entidades (P32); público de cada evento (P33); teléfono del tutor y contacto de emergencia del menor (P44); las ausencias institucionales no sancionan al representante (P32); un cierre cancela las sesiones de escuela que pisa (P42). Corrección de la INC-04 en `fn_cerrar_instalaciones` (13/11, PR #20). |
| 1.3 (diagramas) | 30/11/2026 | Sin cambios de esquema. MER y modelo relacional regenerados a la v1.3 (antes mostraban la v1.1), comprobados frente a `01_schema.sql`, y documentación del modelo añadida. |

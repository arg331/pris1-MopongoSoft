# Hito 2 (14/12/2026) · Expediente de gestión: 11 artefactos en PDF

> ✅ **Lista confirmada con la profesora (INC-07 cerrada).** El enunciado exige «11 artefactos de gestión
> en PDF» sin enumerarlos; esta es la lista acordada, construida con lo ya entregado (G1–G6), lo que pidió
> el cliente el 25/10 («alcance, EDT/WBS, planificación y siguientes entregables») y las plantillas del Bloque 4.

**Además del expediente, el Hito 2 exige:** el código completo en el repositorio del equipo
(`arg331/pris1-MopongoSoft`, aceptado en la INC-02) y una demo en vivo.

**Estado a 30/11/2026:** 3 artefactos terminados, 7 por actualizar y 1 sin empezar. Fecha límite interna
para tener los 11 PDF: **07/12/2026**. Del 08/12 al 13/12 solo se corrigen erratas.

| # | Artefacto | Base disponible | Estado a 30/11 | Responsable | Qué falta (fecha límite 07/12) |
|---|---|---|---|---|---|
| 1 | G1 · Procesos software | PDF de G1 | ✅ entregado (Hito 1) | AR | Revisar solo si la profesora hizo correcciones |
| 2 | G2 · Propuesta técnica y estrategia de desarrollo (Scrum + incremental) | `G2_Grupo07_EstrategiaDesarrollo.pdf` | ✅ entregado | AR | — |
| 3 | G3 · Alcance, stakeholders, preguntas al cliente y riesgos | `G3_Grupo07.pdf`, `docs/requisitos-cliente.md`, `docs/cliente/` | 🟡 desactualizado | DA | Añadir las respuestas del cliente a las 60 preguntas (P1–P22 el 25/10, P23–P46 el 11/11, P47–P60 el 18/11) y el alcance real de cada incremento. Los riesgos R1–R7 se remiten al informe G6 (artefacto 7) |
| 4 | G4 · Preparación técnica (MoSCoW, roles, MER, modelo relacional, SQL, repositorio) | `G4_Grupo07_PreparacionTecnica.pdf`, `docs/modelo-datos/` (README, MER y modelo relacional v1.3) y `database/01_schema.sql` v1.3 | 🟡 diagramas y documentación v1.3 listos (30/11); el PDF de G4 sigue con el modelo v1.1 | JZ | Sustituir en el PDF de G4 el MER, el modelo relacional y el resumen del SQL por la v1.3 (`docs/modelo-datos/README.md`). Diagramas regenerados a la v1.3 y comprobados frente al esquema el 30/11 |
| 5 | Especificación de requisitos y Product Backlog (historias con criterios de aceptación) | `docs/requisitos-cliente.md`, `docs/hito2/analisis-validacion-reglas.md`, `docs/seguimiento/01_registro-tareas-y-sprints.md` | 🟡 60 reglas validadas; backlog HU-01–HU-22 | DA (PO) | Criterios de aceptación de cada historia, alineados con las pruebas de aceptación por perfil (INC-10) |
| 6 | EDT/WBS y cronograma (planificación de sprints e hitos) | Plan de sprints en `01_registro-tareas-y-sprints.md` | ⏳ sin empezar | AR | Descomponer en paquetes de trabajo y hacer el diagrama de Gantt con los Sprints 1–4 y los hitos |
| 7 | Plan y seguimiento de riesgos | Informe G6 (23/11): riesgos R1–R6, matriz de probabilidad e impacto y plan de respuesta | ✅ entregado (G6) | AR | Al cierre, actualizar el estado de cada riesgo (abierto, mitigado o materializado) |
| 8 | Registro de tareas y seguimiento del sprint (Anexo C) | `docs/seguimiento/01_registro-tareas-y-sprints.md` | 🟡 última actualización 09/11 | AR | HU-17–HU-22 entraron en `main` con el PR #20 (13/11) y siguen en «Pruebas»: pasarlas a «Finalizada». Añadir el cierre del Sprint 3 y el Sprint 4 |
| 9 | Registro de incidencias (Anexo A) | `docs/seguimiento/02_registro-incidencias.md` | 🟡 última actualización 09/11 | AR | Añadir INC-10 (pruebas de aceptación aplazadas) e INC-11 (documentación desfasada), ya recogidas en G5, y el estado final de las abiertas (INC-03 e INC-05) |
| 10 | Registro de solicitudes de cambio (Anexo B) | `docs/seguimiento/03_registro-cambios.md` | 🟡 última actualización 18/11 (CAM-01–CAM-12) | AR / DA | Revisar el estado final de cada cambio al cierre |
| 11 | **G5 · Informe de seguimiento y replanificación** (estado, incidencias, cambios, métricas del Bloque 4 y plan), ampliado con el cierre del proyecto (retrospectiva y lecciones aprendidas) | G5 (PDF, 22/11), `docs/seguimiento/04_metricas-y-control.md` y retrospectiva del Bloque 7 (30/11) | 🟡 G5 entregado; falta el cierre | AR | Después de la demo, actualizar las métricas (el corte actual es del 09/11) y añadir la retrospectiva y las lecciones aprendidas |

## Plan de cierre del expediente

| Fecha | Tarea | Responsable |
|---|---|---|
| 30/11 | MER y modelo relacional regenerados a la v1.3 y documentados (`docs/modelo-datos/README.md`) | JZ |
| Semana del 30/11 | Actualizar los registros de seguimiento (artefactos 8, 9 y 10) y cerrar las issues ya terminadas (INC-11) | AR |
| Semana del 30/11 | G3 con las 60 respuestas del cliente y criterios de aceptación del backlog (artefactos 3 y 5) | DA |
| Antes del 07/12 | G4 con el modelo v1.3 (artefacto 4) | JZ |
| Antes del 07/12 | EDT/WBS y Gantt (artefacto 6) | AR |
| 07/12 | Los 11 PDF terminados y revisados por otro integrante | Todo el equipo |
| 11/12 | Ensayo de la demo con los datos de la defensa | Todo el equipo |
| 14/12 | Hito 2: entrega del expediente, código y demo | Todo el equipo |

Responsables: AR = Abel Rodríguez (Scrum Master) · DA = Daniel Almendros (Product Owner) ·
CS = María Camila Soto · JZ = Javier Zúñiga.


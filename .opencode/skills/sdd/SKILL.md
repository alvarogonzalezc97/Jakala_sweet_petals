---
name: sdd
description: Usar al trabajar con especificaciones SDD, planes o tareas en specs/
---

# SDD (Spec-Driven Development)

Loop para features reales. Para cambios triviales, spec-first o directo
según `specs/constitution.md`.

## Flujo

Constitución → Spec → Clarificación → Plan → Tareas → Implementación → Validación.

- Los cambios de requisitos siguen un flujo específico: actualizar spec, plan y tareas antes de modificar el código.
- Nunca pases a la siguiente fase sin la aprobación explícita del usuario.
- La spec manda: si algo no está en la spec, no se implementa. Si falta una decisión, para y pregunta.
- Un cambio de requisitos se hace primero en la spec, luego en el plan y las tareas, y por último en el código.
- Cada spec vive en su carpeta: `specs/NNN-nombre/` con `spec.md`, `plan.md` y `tasks.md`.
- Actualiza `MEMORY.md` cuando haya decisiones relevantes, cambios de estado o información necesaria para continuar el trabajo en otra sesión.

## Plantilla de spec (spec.md)

```
# Spec NNN — <Nombre>
Estado: borrador | aprobada | implementada
## Contexto y objetivo
## Usuarios
## Historias de usuario
- HU-1. Como <rol>, quiero <acción> para <beneficio>.
## Definiciones (solo si hay términos que puedan interpretarse de varias formas)
## Requisitos funcionales
## Requisitos no funcionales
## Casos límite
## Fuera de alcance
## Criterios de finalización
## Dudas abiertas
- [NECESITA ACLARACIÓN] <duda>
```

La spec describe el QUÉ y el POR QUÉ. Nada de stack, arquitectura ni nombres de archivos.

## Requisitos en EARS (en español)

- RF-x: CUANDO <evento>, EL SISTEMA <respuesta>.
- RF-x: SI <condición no deseada>, ENTONCES EL SISTEMA <respuesta>.
- RF-x: MIENTRAS <estado>, EL SISTEMA <respuesta>.
- RF-x: EL SISTEMA <comportamiento permanente>.

Cada RF debe ser verificable: nada de "rápido", "intenso" o "bonito" sin un criterio medible.

## Plan (plan.md)

- Partes del proyecto afectadas y responsabilidades.
- Organización de la solución y flujo de funcionamiento.
- Algoritmos o pseudocódigo cuando exista lógica que lo justifique.
- Interfaz y comportamiento esperado.
- Decisiones técnicas justificadas y alternativas descartadas.
- Estrategia de tests con `npm test`.
- Indica qué RF cubre cada parte.

## Tareas (tasks.md)

```
- [ ] **Tn. <Descripción>.** RF-x, RF-y
- Hecho cuando: <comprobación verificable>.
```

Máximo 20-30 min por tarea, en orden de dependencia. Si salen más de 10, propón dividir la spec.

## Implementación

- Una sola tarea cada vez.
- Por defecto TDD: tests primero (en rojo), después el código y `npm test` en verde.
- Si una tarea no necesita TDD (documentación, configuración o maquetado trivial), justifica brevemente el motivo.
- Al terminar una tarea, verifica el resultado, marca la tarea y detente.
- Nunca continúes con la siguiente tarea sin aprobación explícita.

## Errores a evitar

- Escribir código sin spec aprobada en features reales.
- Meter CÓMO en la spec o criterios no comprobables.
- Implementar varias tareas de golpe sin validar cada una.
- Cambiar código sin actualizar la spec cuando cambia el criterio.

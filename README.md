# AniScope

**Estudiante:** [Tu nombre]
**Fecha:** 17 de abril de 2026

## Decisiones arquitectónicas
Se siguió la arquitectura del curso para separar infraestructura, diseño y dominio.
Eso hace que `core/` resuelva lo transversal, `design/` concentre componentes reutilizables y `modules/` agrupe cada feature sin mezclar capas.

## Cómo correr el proyecto
```bash
npm install
npm run dev
```

## Decisiones técnicas relevantes
- Axios centraliza la comunicación con Jikan y transforma errores HTTP en mensajes legibles.
- Zod valida respuestas en `services/` para que los hooks reciban datos confiables.
- TanStack Query cachea por filtros completos y mantiene la página anterior visible.
- Favoritos usa `localStorage` solo desde `use-favorites`.
- Tailwind se usa en toda la UI sin estilos inline ni librerías de componentes.

# hearthline-operator-console

> Léelo en: [English](README.md)

Hearthline es una plataforma de administración de propiedades residenciales
(ficticia). Este repo es la **consola del operador**: la herramienta interna
que el propio personal de Hearthline usa para vigilar cómo se mueve el
dinero: pagos, reembolsos, desembolsos.

> Repo de estudio de caso para un taller no oficial de Cursor. Todos los
> datos son generados; Hearthline y sus comerciantes son ficticios.

## Inicio rápido (Paso 2: tu primer ticket es HLN-101)

```bash
npm install
npm run dev
# abre http://localhost:3000
npm test
```

Requiere Node.js >= 22.12.

## Convenciones (las únicas dos que importan)

1. El dinero son centavos enteros. Nunca flotantes.
2. Las marcas de tiempo son UTC. Agrupa a hora local solo en el borde.

Ambas viven en `.cursor/rules/`. Tres defectos plantados rompen cada una;
encontrarlos es el taller (HLN-102).

## Distribución

- `src/domains/` — Property, Leasing, Operations, Payments (solo `index.ts` público)
- `src/app/` — cinco pantallas + rutas de API validadas con Zod
- `src/data/` — semilla en memoria determinista (se reinicia al arrancar)
- `docs/tickets/` — HLN-101–109
- `docs/tickets/es/` — espejos en español de los tickets (HLN-101–109)
- `.cursor/` — reglas, skills, agentes y hook de bloqueo de push

## Lo orientado al código permanece en inglés

El código, los nombres de archivo, `.cursor/rules/`, los skills, los agentes,
los hooks y los identificadores de dominio permanecen en inglés. Los tickets
en español de `docs/tickets/es/` son espejos de significado idéntico; los
criterios de aceptación en inglés son la fuente de verdad de la paridad
(verifícalos con `npm run check:parity`).

## Minitermbase de la consola

| English | Español |
|---|---|
| cents | centavos |
| UTC bucketing | agrupamiento por UTC |
| lease | arrendamiento |
| rent roll | rent roll |
| work order | orden de trabajo |
| delinquency | morosidad |
| occupancy | ocupación |
| Payments screen | pantalla de Pagos |
| export | exportación |
| seed data | semilla |
| planted bug | defecto plantado |
| acceptance criteria | criterios de aceptación |

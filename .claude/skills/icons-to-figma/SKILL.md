---
name: icons-to-figma
description: Lleva a una página Icons de Figma los iconos de Tabler Icons (solo outline) que usan los componentes de src/components, y solo esos, como un componente de Figma por icono. Úsala después de tokens-to-figma y antes de components-to-figma, y cada vez que un componente empiece a usar un icono nuevo. No pasa tokens ni componentes.
---

# icons-to-figma

## Alcance

Pasa a Figma **los iconos que usan los componentes**, no toda la librería de Tabler, y **solo en versión outline** (nunca los `…Filled`).

- **Se usa antes de `components-to-figma`**: los componentes cambian de icono con un intercambio de instancia y necesitan que los iconos ya existan.
- **Requisito: `tokens-to-figma` ya ejecutada.** Los iconos enlazan a `color/icon/neutral` y `border-width/strong`. Si esas variables no existen en el archivo, para y dilo: no crees iconos con valores sueltos.
- Los tokens los pasa `tokens-to-figma` y los componentes, `components-to-figma`.

Usa el conector de Figma que esté conectado (el MCP de Figma o figma-cli). Con el MCP: `create_session`, y cargar `figma-use` antes de cada `use_figma`. Si no hay ninguno, para y dilo; no inventes un resultado.

## Archivos que lee

- `src/components/*.tsx`: qué iconos importan de `@tabler/icons-react`. Cuentan los componentes y sus historias, porque ahí es donde cada componente recibe sus iconos (`iconStart={IconPlus}`). No cuentan los tipos (`import type { Icon }`).
- `node_modules/@tabler/icons-react/dist/esm/icons/Icon<Nombre>.mjs`: el dibujo de cada icono, en su `__iconNode` (sus paths).

Para sacar la lista y los paths sin copiar nada a mano:

```bash
# Iconos que importan los componentes
node -e "
const fs=require('fs');const n=new Set();
for(const f of fs.readdirSync('src/components').filter(x=>x.endsWith('.tsx'))){
  const s=fs.readFileSync('src/components/'+f,'utf8');
  for(const m of s.matchAll(/import\s*(type\s*)?\{([^}]*)\}\s*from\s*'@tabler\/icons-react'/g)){
    if(m[1])continue;for(const x of m[2].split(','))n.add(x.trim().split(/\s+as\s+/)[0])}}
console.log([...n].filter(Boolean).sort().join('\n'))"

# Los paths de un icono
node -e "import('@tabler/icons-react/dist/esm/icons/IconPlus.mjs').then(m=>console.log(JSON.stringify(m.__iconNode)))"
```

Si en la lista aparece un icono `…Filled`, no lo pases: dilo en el resultado.

## Pasos

### 1. Qué falta

Antes de crear nada, mira la página **Icons** (créala si no existe). Lee los componentes que ya tiene y crea **solo los iconos que falten**. Nunca dupliques ni reordenes los que ya están. Así, cuando un componente use un icono nuevo, basta con volver a usar esta skill.

### 2. Nombre

El del código sin el prefijo `Icon`: `IconPlus` → `Plus`, `IconAlertCircle` → `AlertCircle`. Nunca `IconPlus` ni `tabler/Plus`.

### 3. Un componente nativo de 24 × 24

Cada icono es un **componente nativo de Figma** (`figma.createComponent()`) de **24 × 24 px**, sin relleno, listo para intercambiarse dentro de otros componentes.

### 4. El dibujo, tal cual

- Todos los paths del icono, **sin cambiar nada**: el mismo `d`, con el mismo trazo redondeado de Tabler (`stroke-linecap` y `stroke-linejoin` redondos, sin relleno).
- Se juntan en **un único trazo vectorizado**, en **una sola capa que se llama siempre `SVG`**. Con la API de Figma: crear el SVG con `figma.createNodeFromSvg` (`viewBox="0 0 24 24"`, `fill="none"`) y unir sus capas con `figma.flatten` para que quede un solo vector.
- El **color** del trazo usa el token semántico `color/icon/neutral` (enlazado con `figma.variables.setBoundVariableForPaint`, no un color fijo).
- El vector **conserva su tamaño y su posición naturales** dentro de los 24 px: no se estira, no se deforma y no se recoloca. Escala con el componente (restricciones de escala en horizontal y en vertical).

### 5. Grosor

El grosor del trazo se enlaza a la variable **`border-width/strong`** (en las cuatro propiedades `strokeTopWeight`, `strokeRightWeight`, `strokeBottomWeight` y `strokeLeftWeight`, con `setBoundVariable`).

### 6. Descripción

La descripción del componente dice que es un icono outline de Tabler Icons, su nombre completo y su trazo, **sin los componentes que lo usan**:

> Icono outline de Tabler Icons · IconPlus · trazo 2px

El trazo sale del valor de `border-width/strong`, no de un número escrito a mano.

### 7. Cuadrícula

Los iconos van **directamente en la página, sin marcos que los agrupen**, en una cuadrícula con **24 px entre uno y otro**, ordenados por nombre. Un icono nuevo ocupa la primera celda libre; no se recolocan los demás.

### 8. Devolver la lista

Al terminar, devuelve la lista **nombre → componente** (el nombre del icono y su componente de Figma, con el id) para que `components-to-figma` los use en el intercambio de instancia. Añade qué componentes del código usa cada icono.

```json
{ "Plus": { "componentId": "12:34", "usedBy": ["Button"] } }
```

## Resultado

La página **Icons** en Figma, con **un componente por icono** y la lista nombre → componente.

## Checklist

Antes de terminar, comprueba y cuenta en el resultado:

- [ ] Los nombres no llevan prefijo (`Plus`, no `IconPlus` ni `tabler/Plus`).
- [ ] Cada icono es un **componente** de **24 × 24 px**.
- [ ] Cada icono tiene **una sola capa** llamada `SVG`, con **un único trazo vectorizado**.
- [ ] El dibujo es igual que el de Tabler Icons: los mismos paths, sin retocar.
- [ ] Ningún icono está deformado: el vector no se ha estirado ni movido.
- [ ] El grosor está enlazado a `border-width/strong` y el color a `color/icon/neutral`.
- [ ] La descripción lleva el nombre completo y el trazo, y ningún componente.
- [ ] Ningún duplicado: un nombre, un componente.
- [ ] Solo hay iconos que importan los componentes, y ninguno `Filled`.
- [ ] Los iconos están sueltos en la página, en cuadrícula, con 24 px entre uno y otro.
- [ ] Se ha devuelto la lista nombre → componente.

# Web de Geraldine Santillana Armas

Sitio de una sola página publicado con GitHub Pages:
https://gersantars.github.io/website/

## Estructura

```
index.html            estructura de la página (casi nunca hay que tocarlo)
css/style.css         diseño: colores, tipografías, medidas
js/content.js         TODOS LOS TEXTOS: bio, CV, contacto, proyectos, archivo, noticias
js/main.js            funcionamiento (acordeón, filtros, idioma, ventana "See more")
aboutimages/          imagen de fondo del About (también se usa en móvil)
projectsimages/       fotos de proyectos
videos/               video de fondo del About
```

## Cómo editar contenido

Abre `js/content.js` (en GitHub: clic en el archivo → ícono del lápiz → editar → "Commit changes").

Cada texto tiene dos versiones:

```js
{ en: "Text in English", es: "Texto en español" }
```

- Si un campo está vacío (`""`), no aparece en la web.
- Las líneas que empiezan con `//` son notas: la web las ignora.
- Cuidado con las comas entre elementos y con cerrar bien las comillas `"`.
  Si después de un cambio la página aparece en blanco, casi siempre es una coma o una comilla.

### Añadir un proyecto

Copia uno de los bloques de `projects: [ ... ]` (desde `{` hasta `},`) y cambia:

- `id`: palabra corta sin espacios ni tildes (se usa en el enlace: `.../website/#p/mi-proyecto`)
- `category`: `"individual"`, `"collective"` o `"mediation"`
- `images`: sube primero las fotos a `projectsimages/`. La primera imagen es la que se ve en la tabla.
- `long`: texto largo de la ventana "See more". Para separar párrafos deja una línea en blanco (`\n\n`).
- `credits`: ficha técnica (medio, lugar, colaboradores, nota).

### Piezas dentro de un proyecto

Si un proyecto tiene varias obras, cada una va en `pieces: [ ... ]` con su propio
`title`, `year`, `medium`, `text`, `videos` e `images`. Arriba del proyecto se muestra
un índice numerado (01, 02…) que lleva a cada pieza. Si no tiene piezas: `pieces: []`.

### Tipografía

Toda la web usa Inter. Para cambiarla, edita `--font-display` y `--font-body` al inicio
de `css/style.css` y el enlace de Google Fonts en `index.html`.

### Imágenes

Usa `.webp` o `.jpg` de máximo ~1800 px de lado y menos de 500 KB.
Puedes convertir y reducir en https://squoosh.app

### Enlaces directos que puedes compartir

- `#bio`, `#cv`, `#contact`
- `#projects`, `#archive`
- `#p/orquidarium` (abre directamente un proyecto desplegado)

## Idioma

El botón EN / ES arriba a la derecha cambia todos los textos. La primera vez, la web elige
el idioma según el navegador de quien la visita, y luego recuerda la elección.

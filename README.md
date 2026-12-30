# Edificio Rodríguez Pinto, versión 2

Sitio web hecho con [Astro](https://astro.build) (Node.js 22.12 o superior).

```bash
npm install
npm start        # servidor en vivo: abre el navegador y recarga al guardar
npm run build    # genera la web final en dist/
npm run preview  # revisa la versión final
npm run logos    # regenera los logos SVG
npm run og       # regenera la imagen para compartir
```

| Carpeta | Contenido |
| --- | --- |
| `src/data/` | Teléfonos, dirección, textos y fotos |
| `src/components/` | Una sección de la página por archivo |
| `src/styles/tokens.css` | Colores, tipografías y espacios |
| `src/scripts/` | Cielo, menú, video, fotos y formulario |
| `src/assets/` | Fotos y logos |
| `scripts/` | Generadores de logos e imagen para compartir |

La página `/logo` presenta el logo nuevo. Se puede borrar antes de publicar.

# 🏠 Lilo Celis Home | Todo para tu hogar

Nueva versión del sitio de **Lilo Celis**, ahora como **Lilo Celis Home**:
escaparate juvenil y de alto impacto (tema claro **verde salvia + arena**, a juego
con el logo) para un catálogo de productos de importación para el hogar
(organización, cocina, electrodomésticos, belleza, juguetes, juegos y movilidad).
100% en español y totalmente responsive.

> **Sin carrito ni pasarela de pagos.** El único canal de contacto y conversión
> es WhatsApp: **+57 315 298 5298**, con mensaje predefinido que incluye el
> nombre exacto de cada producto. Incluye la sección **«Vende Conmigo»** para
> distribuidores y revendedores.

Reutiliza íntegramente la arquitectura de `lilo-celis-web` / `lilo-celis-importaciones`
(mismos `app.js`, `styles.css`, panel admin y lógica de stock). El catálogo
**suma** las novedades de `Fotos_GC5` a los productos ya existentes.

---

## 🚀 Cómo verla

```bash
# Opción 1: abre index.html con doble clic
# Opción 2: servidor local (recomendado)
npx serve .        # o: python -m http.server 8080
```

## 📁 Estructura

```
lilo-celis-home/
├── index.html            # Página (aviso "Nuevos Productos", hero, catálogo, Vende Conmigo, footer)
├── css/styles.css        # Estilos tema "verde salvia + arena", responsive
├── js/products-data.js   # 📦 Catálogo de 49 productos (edita aquí)
├── js/app.js             # Lógica: filtros, modal, stock, WhatsApp, panel admin, chip "Nuevo"
└── images/               # Fotos de productos con nombres SEO + logo-lilo-home.jpg
```

## 📦 Gestionar el catálogo (productos)

Todo el catálogo vive en **`js/products-data.js`**. Cada producto:

```js
{
  id: "p20",
  nombre: "Hervidora eléctrica plegable",
  categoria: "electrodomesticos",   // hogar | cocina | electrodomesticos | belleza | deporte | juguetes | juegos | movilidad
  imagen: "images/hervidora-electrica-plegable.jpg",
  precio: "$ 40.000",                // visible en tarjeta y modal (null = "por consultar")
  alt: "Texto alternativo descriptivo (SEO)",
  descripcion: "Copia breve de marketing...",
  tags: ["portátil", "viaje", "práctico"],
  nuevo: true,                       // muestra el chip "🆕 Nuevo"
  disponible: true                   // estado inicial: true / false
}
```

## 🟢 Gestión de stock (Disponible / Agotado)

1. **Panel de administración:** abre la página y agrega `#admin` a la URL (o toca
   «⚙️ Admin» en el footer). PIN por defecto: **1234**. Interruptores por producto,
   cambio de PIN, restaurar stock y **Exportar JSON**.
2. **Editar el archivo:** `disponible: true → false` en `js/products-data.js` y republicar.
3. **LocalStorage:** clave `lilo_stock_v1`.

## 🤝 "Vende Conmigo"

El botón del menú, la sección `#vende` y el CTA final abren WhatsApp con el mensaje
para distribuidores. Edita los enlaces `wa.me/573152985298?text=...` en `index.html`.

## 🛠 Tecnologías

HTML5 · CSS3 (variables, grid, animaciones) · JavaScript vanilla (sin dependencias
ni build). 100% estático: GitHub Pages, QwenWork Pages, Netlify, Vercel, etc.

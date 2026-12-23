# Que Rinda

App web instalable (PWA) para anotar gastos e ingresos de la familia, con cuentas, transferencias y resumen mensual por categoría.

- Datos compartidos en Supabase (proyecto `gastos-familia`), con acceso solo para los miembros de cada familia.
- Funciona sin conexión y sube los cambios cuando vuelve la señal.
- Se publica con GitHub Pages desde la rama `main`.
- `index.html` es la portada (landing) y `app.html` es la app. Quien ya usa la app pasa directo de la portada a la app; `./?info` muestra siempre la portada. `conoce.html` solo redirige.
- `privacidad.html` es la política de privacidad. Usa `paginas.css`, igual que el manual de marca. La portada tiene sus propios `portada.css` y `portada.js`.
- `capturas/` tiene pantallas reales de la app con datos inventados. En la portada, los dos primeros teléfonos muestran la app funcionando (`demo-telefono.js`) y el 3D sale de `fuente/`.
- El borrado de cuenta necesita la función `eliminar_cuenta()` de `supabase/migrations/`: aplicarla antes de publicar.
- `marca.html` es el manual de marca; los logos están en `marca/`.
- `correo/acceso.html` es el correo con el código de entrada (se pega en Supabase). `CNAME` define la dirección pública.
- Sincronización: `movimientos.act` lo pone el servidor en cada cambio, y la app baja solo lo posterior a su última lectura.
- La persona de cada movimiento es opcional. Cada teléfono recuerda quién lo usa en `gf.yo.<familia>` (solo en ese equipo). La vista clara es la de fábrica.

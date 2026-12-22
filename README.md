# Que Rinda

App web instalable (PWA) para anotar gastos e ingresos de la familia, con cuentas, transferencias y resumen mensual por categoría.

- Datos compartidos en Supabase (proyecto `gastos-familia`), con acceso solo para los miembros de cada familia.
- Funciona sin conexión y sube los cambios cuando vuelve la señal.
- Se publica con GitHub Pages desde la rama `main`.
- `conoce.html` es la página de presentación y `privacidad.html` la política de privacidad; las dos usan `paginas.css`.
- El borrado de cuenta necesita la función `eliminar_cuenta()` de `supabase/migrations/`: aplicarla antes de publicar.
- `marca.html` es el manual de marca; los logos están en `marca/`.
- `correo/acceso.html` es el correo con el código de entrada (se pega en Supabase). `CNAME` define la dirección pública.

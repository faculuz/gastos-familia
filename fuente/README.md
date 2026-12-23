# Cómo se arma el 3D de la portada

`portada-3d.js` sale de estos archivos. Solo hay que rehacerlo si se cambia `escena.js` o `tierra.json`:

    npm i three esbuild world-atlas topojson-client d3-geo
    node puntos-tierra.mjs tierra.json   # solo si cambia la cantidad de puntos
    npx esbuild escena.js --bundle --minify --format=esm --outfile=../portada-3d.js

Los teléfonos de la portada usan la app real: `portada.js` toma `app.html`, le agrega `demo-telefono.js` y la muestra aislada.

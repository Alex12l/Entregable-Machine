# Trabajo final - Visión por computadora con ML5

Proyecto web (p5.js + ml5.js) con 4 ejercicios desplegados desde `index.html`.

| # | Archivo | Descripción |
|---|---------|-------------|
| 1 | `ejercicio1.html` | Clasificador de imágenes (3 miniaturas, etiqueta + % de confianza) |
| 2 | `ejercicio2.html` | Partes del rostro (`<select>`: ojos, boca, todo el rostro) |
| 3 | `ejercicio3.html` | Filtro de lentes (2 círculos sobre los ojos, botones encender/apagar) |
| 4 | `ejercicio4.html` | Línea entre índices; al juntarlos guarda PNG con marco grueso |

## Ejecutar en local
La cámara solo funciona en `localhost` o HTTPS. Usa la extensión **Live Server** de VS Code
o `python -m http.server 8000` y abre http://localhost:8000.

## Publicar en GitHub
```
git init
git add .
git commit -m "Trabajo final"
git branch -M main
git remote add origin https://github.com/Alex12l/<nombre-repo>.git
git push -u origin main
```
Luego activa **Settings > Pages > Deploy from branch (main / root)** para tener HTTPS y usar la cámara.

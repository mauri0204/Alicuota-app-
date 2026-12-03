# Alícuota · Lab Solutions

App web instalable (Android e iOS) para el laboratorio: medios de cultivo, reactivos, buffers y mezclas de reacción escalados a tu volumen, con recetas trazables a papers y manuales oficiales, variantes propias, checklist con temporizadores y registro en PDF. Funciona sin internet.

Versión 1.1.0. © 2026 Mauricio Salas-Salinas. Todos los derechos reservados.

## Estructura

| Archivo | Contenido |
| --- | --- |
| `index.html` | Estructura, estilos y pantalla de carga |
| `js/datos.js` | Recetas básicas y referencias (APA 7) |
| `js/datos_en.js` | Traducción al inglés de las recetas (solo texto) |
| `js/motor.js` | Cálculos |
| `js/pdf.js` | Generador de PDF propio (sin librerías externas) |
| `js/app.js` | Pantallas |
| `sw.js` | Modo sin internet |
| `fuentes_verificacion.json` | Registro de verificación de cada valor |

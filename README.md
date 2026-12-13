# ASTRO · Archivo de expedición

Abre **ASTRO.html** con todos los archivos de la aplicación en la misma carpeta. Para la versión instalable usa Node.js y ejecuta `npm start`. Visita [ASTRO local](http://127.0.0.1:4173/ASTRO.html) en Chrome o Edge, espera el indicador «Disponible sin conexión» y usa la opción de instalación del navegador.

## Tus datos

- En **Partidas** puedes crear partidas, cambiar de planeta y exportar a JSON. La importación crea una copia. Los datos se guardan en el navegador, sin conexión con el juego.
- Cada dirección y perfil de navegador tiene almacenamiento independiente. Exporta antes de cambiar de equipo, de abrir el archivo directamente a usar el servidor, o de borrar el almacenamiento del navegador.
- La primera partida recupera el inventario y el plan de la versión anterior si están en el mismo almacenamiento. Se asignan a Sylva. Los registros de avance son anotaciones, no copias restaurables.
- En **Planificador**, el inventario del planeta activo se descuenta de los ingredientes una sola vez. El cálculo no modifica existencias. Un objetivo indica unidades nuevas.
- En **Industria**, elige un producto y crea una cadena. Arrastra las cabeceras, ajusta máquinas y tiempos. Las entradas sin conexión requieren suministro externo. Las cantidades representan ciclos por minuto en condiciones ideales. Los brazos solo contribuyen a la demanda eléctrica.
- En **Expediciones**, introduce el espacio libre real de la nave tras cargar tu equipo. El cálculo supone un vuelo de ida y vuelta entre dos mundos del sistema base. Las rutas no transfieren inventario.

## Desarrollo

Los archivos de ejecución son HTML, CSS y JavaScript sin dependencias externas. Para desarrollo instala las dependencias con `npm install` y utiliza Chrome.

- `npm test` regenera el índice de imágenes y la caché. Después ejecuta las pruebas con un perfil temporal aislado y un servidor de prueba en la interfaz local.
- `npm run imagenes` busca los archivos que faltan. Respeta la pausa por límites de la wiki y regenera la caché. Las iniciales identifican objetos pendientes de imagen.
- Modifica el registro base en `datos.js` o los ajustes y ampliaciones en `catalogo.js`. Ejecuta `npm run build` después de cambiar contenido para actualizar `locales.js` y `sw.js`.
- Las reglas de almacenamiento están en `campanas.js`, las herramientas en `operaciones.js`, el editor en `industria.js` y la inicialización en `inicio.js`.

El alcance de la guía es parcial. Incluye una selección de misiones, flora y eventos. Los tiempos de proceso son editables. Consulta [las fuentes y limitaciones](FUENTES.md).

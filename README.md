Emergencias y Rescates — Salvamento Marítimo

Este repositorio contiene un pequeño dashboard estático que muestra en un mapa interactivo las ubicaciones de emergencias y rescates responsables de Salvamento Marítimo en España.

Estructura relevante
- src/components/EmergencyMap.astro: Componente principal del mapa. Incluye un selector de "Tipo" (EMERGENCIAS / RESCATES) y selector de año. Cuando cambias el tipo, la aplicación oculta los años que no tienen fichero GeoJSON disponible.
- scripts/fetch-geojson.js: Script que predescarga los GeoJSON oficiales desde datos.salvamentomaritimo.es y los guarda en public/geojson/. Descarga tanto EMERGENCIAS_xxxx.geojson como RESCATES_xxxx.geojson para los 10 años (año actual y 9 anteriores) y continúa si falta algún fichero.
- public/geojson/: Carpeta donde se guardan los GeoJSON descargados.

Cómo ejecutar
1. Instalar dependencias
   npm install

2. Descargar GeoJSON (prebuild)
   npm run prebuild

3. Levantar servidor de desarrollo
   npm run dev

Notas de implementación
- La lista de años que se muestra en el selector se filtra dinámicamente según el tipo seleccionado comprobando la existencia de los ficheros `geojson/{TIPO}_{AÑO}.geojson` en el servidor (o en la carpeta public/geojson en entorno local). Los años sin fichero se ocultan.
- Meta tags Open Graph y Twitter se han añadido en `src/components/PageLayout.astro` para mejorar el preview cuando se comparte la página.

Problemas conocidos
- El filtrado de años realiza peticiones HTTP para verificar la existencia de los GeoJSON; en conexiones lentas puede tardar un poco al cambiar el tipo. Se intenta usar HEAD y cae a GET si el servidor no admite HEAD.

Contribuciones
- Pull requests bienvenidos. Si quieres mejorar el comportamiento (por ejemplo cache de disponibilidad, mostrar un spinner por cada comprobación, o una API que liste los años disponibles), propón un cambio.

Licencia
- Código bajo licencia MIT (si quieres cambiarla, indica la licencia deseada).

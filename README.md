<div align="center">

# 🚢 Emergencias y Rescates — Salvamento Marítimo

![Astro](https://img.shields.io/badge/Astro-7.2.0-FF5D01?style=for-the-badge&logo=astro&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-1.9.4-199900?style=for-the-badge&logo=leaflet&logoColor=white)
![Chart.js](https://img.shields.io/badge/Chart.js-4.4.4-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-latest-F69220?style=for-the-badge&logo=pnpm&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)

**Dashboard interactivo para la visualización geoespacial y estadística en tiempo real de emergencias y rescates marítimos en las costas de España.**

[🌐 Ver Demo en Vivo](https://alexVaquero19.github.io/Emergencias-Salvamento-Maritimo/) · [📊 Estadísticas](https://alexVaquero19.github.io/Emergencias-Salvamento-Maritimo/estadisticas/) · [📑 Datos Oficiales](https://datos.salvamentomaritimo.es)

---

</div>

## 📌 Visión General

Este proyecto proporciona una interfaz moderna y rápida para consultar el histórico de actuaciones de **Salvamento Marítimo** en las aguas territoriales españolas. Incluye dos secciones principales:

- **🗺️ Mapa** — Visualización geoespacial interactiva de emergencias y rescates con Leaflet.js.
- **📊 Estadísticas** — Gráficas y KPIs con Chart.js: distribución mensual, tipos, subtipos, centros coordinadores y comparativa anual.

> [!NOTE]
> Los datos proceden del portal público oficial [datos.salvamentomaritimo.es](https://datos.salvamentomaritimo.es) y se procesan en tiempo real a través de un proxy Cloudflare Worker, sin almacenamiento intermediario.

---

## ✨ Características Principales

| Característica | Descripción |
| :--- | :--- |
| 🗺️ **Mapa Interactivo** | Integración con Leaflet.js, marcadores de color según el tipo y *popups* informativos con los atributos GeoJSON. |
| 📊 **Página de Estadísticas** | KPIs, gráfica mensual, dona por tipo, top subtipos, ranking de CCS y comparativa anual Emergencias vs Rescates. |
| 🎛️ **Filtros Dinámicos** | Alterna entre **Emergencias** (2017 - Actualidad) y **Rescates** (2018 - Actualidad). El selector ajusta los años disponibles. |
| ⚡ **Rendimiento Ultrarrápido** | Desarrollado con **Astro 7** estático + **Tailwind CSS v4** para una carga de página casi instantánea. |
| 📱 **Diseño Responsive & Fullscreen** | Adaptado a móvil, tablet y escritorio, con modo mapa a pantalla completa. |
| ☁️ **Proxy Cloudflare Worker** | Bypass CORS eficiente que conecta el cliente con la API oficial en tiempo real. |

---

## ⚙️ Arquitectura del Sistema

```mermaid
flowchart LR
    A[📱 Usuario / Navegador] -->|Filtro Tipo & Año| B[⚡ Astro · Leaflet + Chart.js]
    B -->|Fetch GeoJSON| C[☁️ Cloudflare Worker Proxy]
    C -->|Consulta HTTP| D[🏢 datos.salvamentomaritimo.es]
    D -->|Respuesta GeoJSON| C
    C -->|CORS Enabled JSON| B
    B -->|Renderiza Mapa / Gráficas| A
```

---

## 📂 Estructura del Proyecto

```text
Emergencias-Salvamento-Maritimo/
├── .github/workflows/    # CI/CD Despliegue automático en GitHub Pages
│   └── deploy.yml
└── src/
    ├── components/       # Componentes modulares Astro
    │   ├── EmergencyMap.astro  # Lógica Leaflet y selectores de mapa
    │   ├── InfoPanel.astro     # Panel explicativo desplegable
    │   ├── PageLayout.astro    # Shell base, navegación, SEO y Open Graph
    │   └── YearSelector.astro  # Selector estilizado de año
    ├── pages/            # Rutas de Astro
    │   ├── index.astro         # Página del mapa (/)
    │   └── estadisticas.astro  # Página de estadísticas (/estadisticas/)
    └── styles/           # Estilos globales y utilidades Tailwind
        └── global.css
```

---

## 📊 Página de Estadísticas

La sección `/estadisticas/` incluye las siguientes visualizaciones generadas con **Chart.js**:

| # | Widget | Descripción |
|---|---|---|
| 1 | 🔢 **KPI Cards** | Total de incidentes · Personas rescatadas · Tipo más frecuente · CCS más activo |
| 2 | 📊 **Barras mensuales** | Distribución de incidentes por mes del año seleccionado |
| 3 | 🍩 **Dona por tipo** | Proporción entre SALVAMENTO, SEGURIDAD, COMPLEMENTARIO y MEDIOAMBIENTE |
| 4 | 📊 **Top 10 subtipos** | Barras horizontales con los subtipos de incidente más frecuentes |
| 5 | 🏆 **Ranking de CCS** | Centros coordinadores con mayor número de operaciones |
| 6 | 📈 **Comparativa anual** | Evolución Emergencias vs Rescates para todos los años disponibles |

---

## 🚀 Guía de Inicio Rápido

### Prerrequisitos
- **Node.js** v22+
- **pnpm** habilitado (`corepack enable`)

### Pasos de Instalación

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/AlexVaquero19/Emergencias-Salvamento-Maritimo.git
   cd Emergencias-Salvamento-Maritimo
   ```

2. **Instalar dependencias:**
   ```bash
   pnpm install
   ```

3. **Iniciar el servidor de desarrollo:**
   ```bash
   pnpm dev
   ```
   Abre [http://localhost:4321](http://localhost:4321) en tu navegador.

4. **Compilar para producción:**
   ```bash
   pnpm build
   ```

---

## 🤖 CI/CD y Despliegue

El proyecto cuenta con integración continua automatizada con **GitHub Actions** ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)):

> [!TIP]
> Cada commit en la rama `main` activa el pipeline que instala dependencias con `pnpm`, compila la aplicación en la nube y despliega el sitio estático directamente a **GitHub Pages** mediante artefactos nativos, manteniendo el repositorio completamente limpio sin carpetas ni archivos compilados.

---

## 📄 Licencia

Este proyecto está licenciado bajo la **Licencia MIT**. Siéntete libre de usarlo y mejorarlo.

<div align="center">
  <sub>Desarrollado con ❤️ por Alejandro Vaquero Toba · Datos por <a href="https://datos.salvamentomaritimo.es">Salvamento Marítimo</a></sub>
</div>

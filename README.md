<div align="center">

# 🚢 Emergencias y Rescates — Salvamento Marítimo

![Astro](https://img.shields.io/badge/Astro-7.2.0-FF5D01?style=for-the-badge&logo=astro&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-1.9.4-199900?style=for-the-badge&logo=leaflet&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-latest-F69220?style=for-the-badge&logo=pnpm&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)

**Dashboard interactivo para la visualización geoespacial en tiempo real de emergencias y rescates marítimos en las costas de España.**

[🌐 Ver Demo en Vivo](https://alexVaquero19.github.io/Emergencias-Salvamento-Maritimo/) · [📑 Datos Oficiales](https://datos.salvamentomaritimo.es)

---

</div>

## 📌 Visión General

Este proyecto proporciona una interfaz moderna y rápida para consultar el histórico de actuaciones de **Salvamento Marítimo** en las aguas territoriales españolas. Mediante capas dinámicas **GeoJSON** servidas a través de un proxy de alto rendimiento, los usuarios pueden filtrar por año y tipo de intervención directamente en un mapa interactivo.

> [!NOTE]
> Los datos proceden del portal público oficial [datos.salvamentomaritimo.es](https://datos.salvamentomaritimo.es) y se procesan en tiempo real sin almacenamiento intermediario rígido.

---

## ✨ Características Principales

| Característica | Descripción |
| :--- | :--- |
| 🗺️ **Mapa Interactivo** | Integración fluida con Leaflet.js, soporte para marcadores de color según el tipo y ventanas emergentes (*popups*) informativas con los atributos GeoJSON. |
| 🎛️ **Filtros Dinámicos** | Alterna entre **Emergencias** (2017 - Actualidad) y **Rescates** (2018 - Actualidad). El selector ajusta dinámicamente los años disponibles. |
| ⚡ **Rendimiento Ultrarrápido** | Desarrollado con **Astro 7** estático + **Tailwind CSS v4** para una carga de página casi instantánea. |
| 📱 **Diseño Responsive & Fullscreen** | Adaptado a dispositivos móviles, tablets y escritorio, incluyendo modo mapa a pantalla completa. |
| ☁️ **Proxy Cloudflare Worker** | Bypass CORS eficiente y rápido que conecta el cliente con la API oficial en tiempo real. |

---

## ⚙️ Arquitectura del Sistema

```mermaid
flowchart LR
    A[📱 Usuario / Navegador] -->|Filtro Tipo & Año| B[⚡ Astro SPA + Leaflet]
    B -->|Fetch GeoJSON| C[☁️ Cloudflare Worker Proxy]
    C -->|Consulta HTTP| D[🏢 datos.salvamentomaritimo.es]
    D -->|Respuesta GeoJSON| C
    C -->|CORS Enabled JSON| B
    B -->|Renderiza Marcadores| A
```

---

## 📂 Estructura del Proyecto

```text
Emergencias-Salvamento-Maritimo/
├── .github/workflows/    # CI/CD Despliegue automático en GitHub Pages
│   └── deploy.yml
├── scripts/              # Scripts auxiliares de post-compilación
│   └── create-nojekyll.js
└── src/
    ├── components/       # Componentes modulares Astro
    │   ├── EmergencyMap.astro  # Lógica Leaflet y selectores de mapa
    │   ├── InfoPanel.astro     # Panel explicativo desplegable
    │   ├── PageLayout.astro    # Shell base, metas SEO y Open Graph
    │   └── YearSelector.astro  # Selector estilizado de año
    ├── pages/            # Rutas de Astro
    │   └── index.astro
    └── styles/           # Estilos globales y utilidades Tailwind
        └── global.css
```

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

El proyecto cuenta con integración continua automatizada con **GitHub Actions** ([`.github/workflows/deploy.yml`](file:///.github/workflows/deploy.yml)):

> [!TIP]
> Cada commit en la rama `main` activa el pipeline que instala dependencias con `pnpm`, compila la aplicación en la nube y despliega el sitio web estático directamente a **GitHub Pages** mediante artefactos nativos, manteniendo el repositorio de Git completamente limpio sin carpetas ni archivos compilados.


---

## 📄 Licencia

Este proyecto está licenciado bajo la **Licencia MIT**. Siéntete libre de usarlo y mejorarlo.

<div align="center">
  <sub>Desarrollado con ❤️ por Alejandro Vaquero Toba · Datos por <a href="https://datos.salvamentomaritimo.es">Salvamento Marítimo</a></sub>
</div>



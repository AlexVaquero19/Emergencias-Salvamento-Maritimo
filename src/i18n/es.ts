export const es = {
  // ── Header ──────────────────────────────────────────────────────────────
  'header.badge':       'Salvamento Marítimo · Emergencias y Rescates',
  'header.title':       'Emergencias y Rescates de Salvamento Marítimo',
  'nav.map':            'Mapa',
  'nav.stats':          'Estadísticas',
  'lang.switch':        'English',
  'lang.switch.label':  'Cambiar a inglés',
  'theme.toggle.label': 'Cambiar tema claro/oscuro',

  // ── Footer ───────────────────────────────────────────────────────────────
  'footer.text': 'Este dashboard muestra las ubicaciones de Emergencias y Rescates de Salvamento Marítimo, cargadas desde los ficheros GeoJSON oficiales. Los datos originales proceden de',

  // ── Map page ─────────────────────────────────────────────────────────────
  'map.page.title':       'Emergencias y Rescates - Salvamento Marítimo',
  'map.page.description': 'Mapa de España con las ubicaciones de emergencias y rescates por año, usando GeoJSON oficial.',
  'map.type.label':       'Mapa de Emergencias',
  'map.subtitle':         'Explora las ubicaciones de emergencias o rescates en España para el año seleccionado.',
  'map.select.type':      'Tipo',
  'map.select.year':      'Año',
  'map.option.emergencias': 'Emergencias',
  'map.option.rescates':    'Rescates',
  'map.loading':          'Cargando datos {year}...',
  'map.geojson.link':     'GeoJSON {year}',
  'map.status.nodata':    'No hay datos disponibles para {type} {year}',
  'map.status.error':     'Error cargando GeoJSON: {code}',
  'map.status.errorInvalid': 'Error cargando GeoJSON: respuesta no válida',
  'map.status.loaded':    'Cargado {count} puntos para {type} {year}',
  'map.status.errorInit': 'Error inicializando el mapa.',
  'map.status.noContainer': 'Error: contenedor de mapa no encontrado.',
  'map.fullscreen.open':  'Abrir mapa en pantalla completa',
  'map.fullscreen.close': 'Cerrar vista de mapa',
  'map.popup.rescue':     'Rescate',
  'map.popup.emergency':  'Emergencia',

  // ── InfoPanel ────────────────────────────────────────────────────────────
  'info.toggle':          'Mostrar / ocultar',
  'info.title':           'Información del mapa',
  'info.desc.heading':    'Descripción del proyecto',
  'info.desc.body':       'Este mapa muestra las ubicaciones tanto de emergencias como de rescates atendidos por Salvamento Marítimo en España para el año seleccionado. Elige el tipo y el año para cambiar la capa mostrada.',
  'info.source.heading':  'Fuente de datos',
  'info.source.body':     'Los datos oficiales están disponibles en los ficheros GeoJSON con los patrones',
  'info.source.suffix':   'Selecciona Tipo y Año para cargar la capa correspondiente.',
  'info.years.heading':   'Años disponibles',
  'info.years.body':      'Emergencias: habitualmente desde 2017 hasta el año actual. Rescates: la disponibilidad puede empezar algo más tarde (por ejemplo 2018). El selector muestra los años disponibles (año actual y 9 anteriores) y si falta algún fichero se mostrará una advertencia en el estado.',

  // ── Stats page ───────────────────────────────────────────────────────────
  'stats.page.title':       'Estadísticas - Salvamento Marítimo',
  'stats.page.description': 'Gráficas y estadísticas de emergencias y rescates de Salvamento Marítimo en España.',
  'stats.select.type':      'Tipo',
  'stats.select.year':      'Año',
  'stats.option.emergencias': 'Emergencias',
  'stats.option.rescates':    'Rescates',
  'stats.loading':          'Cargando datos...',
  'stats.kpi.total':        'Total incidentes',
  'stats.kpi.rescued':      'Personas rescatadas',
  'stats.kpi.rescued.rescates': 'Personas rescatadas',
  'stats.kpi.rescued.emergencias': 'Personas rescatadas / afectadas',
  'stats.kpi.type':         'Tipo más frecuente',
  'stats.kpi.type.rescates': 'Destino más frecuente',
  'stats.kpi.center':       'Centro más activo',
  'stats.chart.monthly':    'Incidentes por mes',
  'stats.chart.types':      'Distribución por tipo',
  'stats.chart.types.rescates': 'Destinos principales',
  'stats.chart.subtipos':   'Top 10 subtipos',
  'stats.chart.subtipos.rescates': 'Top destinos por personas rescatadas',
  'stats.chart.centers':    'Top centros coordinadores',
  'stats.comparison.title': 'Comparativa anual — Emergencias vs Rescates',
  'stats.comparison.loading': 'Cargando comparativa...',
  'stats.comparison.loaded': 'Datos cargados',
  'stats.status.loading':   'Cargando {type} {year}...',
  'stats.status.nodata':    'Sin datos disponibles para {type} {year}',
  'stats.status.loaded':    '{count} registros · {type} {year}',
  'stats.chart.emergencias.label': 'Emergencias',
  'stats.chart.rescates.label':    'Rescates',
  'stats.chart.incidents':  'Incidentes',

  // ── Chart months ─────────────────────────────────────────────────────────
  'months': 'Ene,Feb,Mar,Abr,May,Jun,Jul,Ago,Sep,Oct,Nov,Dic',

  // ── Emergency type labels ─────────────────────────────────────────────────
  'type.SALVAMENTO-MARITIMO':     'Salvamento Marítimo',
  'type.SEGURIDAD-MARITIMA':      'Seguridad Marítima',
  'type.SERVICIO-COMPLEMENTARIO': 'Servicio Complementario',
  'type.MEDIO-AMBIENTE':          'Medio Ambiente',
} as const;

export type TranslationKey = keyof typeof es;

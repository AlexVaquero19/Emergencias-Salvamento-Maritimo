import type { TranslationKey } from './es';

export const en: Record<TranslationKey, string> = {
  // ── Header ──────────────────────────────────────────────────────────────
  'header.badge':       'Maritime Rescue · Emergencies & Rescues',
  'header.title':       'Maritime Rescue Emergencies & Rescues',
  'nav.map':            'Map',
  'nav.stats':          'Statistics',
  'lang.switch':        'Español',
  'lang.switch.label':  'Switch to Spanish',
  'theme.toggle.label': 'Toggle light/dark theme',

  // ── Footer ───────────────────────────────────────────────────────────────
  'footer.text': 'This dashboard displays the locations of Maritime Rescue Emergencies and Rescues, loaded from official GeoJSON files. Original data from',

  // ── Map page ─────────────────────────────────────────────────────────────
  'map.page.title':       'Emergencies & Rescues - Maritime Rescue Spain',
  'map.page.description': 'Map of Spain showing emergency and rescue locations by year, using official GeoJSON data.',
  'map.type.label':       'Emergency Map',
  'map.subtitle':         'Explore emergency or rescue locations in Spain for the selected year.',
  'map.select.type':      'Type',
  'map.select.year':      'Year',
  'map.option.emergencias': 'Emergencies',
  'map.option.rescates':    'Rescues',
  'map.loading':          'Loading data {year}...',
  'map.geojson.link':     'GeoJSON {year}',
  'map.status.nodata':    'No data available for {type} {year}',
  'map.status.error':     'Error loading GeoJSON: {code}',
  'map.status.errorInvalid': 'Error loading GeoJSON: invalid response',
  'map.status.loaded':    'Loaded {count} points for {type} {year}',
  'map.status.errorInit': 'Error initialising the map.',
  'map.status.noContainer': 'Error: map container not found.',
  'map.fullscreen.open':  'Open map fullscreen',
  'map.fullscreen.close': 'Close fullscreen map',
  'map.popup.rescue':     'Rescue',
  'map.popup.emergency':  'Emergency',

  // ── InfoPanel ────────────────────────────────────────────────────────────
  'info.toggle':          'Show / hide',
  'info.title':           'Map information',
  'info.desc.heading':    'About this project',
  'info.desc.body':       'This map shows the locations of both emergencies and rescues attended by Maritime Rescue in Spain for the selected year. Choose the type and year to change the displayed layer.',
  'info.source.heading':  'Data source',
  'info.source.body':     'Official data is available in GeoJSON files with the patterns',
  'info.source.suffix':   'Select Type and Year to load the corresponding layer.',
  'info.years.heading':   'Available years',
  'info.years.body':      'Emergencies: usually from 2017 to the current year. Rescues: availability may start slightly later (e.g. 2018). The selector shows available years (current year and the previous 9); if a file is missing, a warning will appear in the status.',

  // ── Stats page ───────────────────────────────────────────────────────────
  'stats.page.title':       'Statistics - Maritime Rescue Spain',
  'stats.page.description': 'Charts and statistics of Maritime Rescue emergencies and rescues in Spain.',
  'stats.select.type':      'Type',
  'stats.select.year':      'Year',
  'stats.option.emergencias': 'Emergencies',
  'stats.option.rescates':    'Rescues',
  'stats.loading':          'Loading data...',
  'stats.kpi.total':        'Total incidents',
  'stats.kpi.rescued':      'Persons rescued',
  'stats.kpi.rescued.rescates': 'Persons rescued',
  'stats.kpi.rescued.emergencias': 'Persons rescued / involved',
  'stats.kpi.type':         'Most frequent type',
  'stats.kpi.type.rescates': 'Most frequent destination',
  'stats.kpi.center':       'Most active centre',
  'stats.chart.monthly':    'Incidents per month',
  'stats.chart.types':      'Distribution by type',
  'stats.chart.types.rescates': 'Main destinations',
  'stats.chart.subtipos':   'Top 10 subtypes',
  'stats.chart.subtipos.rescates': 'Top destinations by persons rescued',
  'stats.chart.centers':    'Top coordination centres',
  'stats.comparison.title': 'Annual comparison — Emergencies vs Rescues',
  'stats.comparison.loading': 'Loading comparison...',
  'stats.comparison.loaded': 'Data loaded',
  'stats.status.loading':   'Loading {type} {year}...',
  'stats.status.nodata':    'No data available for {type} {year}',
  'stats.status.loaded':    '{count} records · {type} {year}',
  'stats.chart.emergencias.label': 'Emergencies',
  'stats.chart.rescates.label':    'Rescues',
  'stats.chart.incidents':  'Incidents',

  // ── Chart months ─────────────────────────────────────────────────────────
  'months': 'Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec',

  // ── Emergency type labels ─────────────────────────────────────────────────
  'type.SALVAMENTO-MARITIMO':     'Maritime Rescue',
  'type.SEGURIDAD-MARITIMA':      'Maritime Safety',
  'type.SERVICIO-COMPLEMENTARIO': 'Complementary Service',
  'type.MEDIO-AMBIENTE':          'Environment',
};

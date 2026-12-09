// Syntetyczne instalacje Home Assistanta do testów (bez prawdziwych danych użytkowników).
// makeHass({areas, devices, entities}):
//   areas:    [{id, name, floor?}]
//   devices:  [{id, area?, name?, manufacturer?, model?}]
//   entities: [{id, state, attrs?, area?, device?, platform?, category?, hidden?, noRegistry?}]
export function makeHass({areas = [], devices = [], entities = [], floors = {}, language = 'pl'} = {}) {
  const hass = {
    states: {}, entities: {}, devices: {}, areas: {}, floors,
    language, locale: {language}, config: {version:'2026.11.0', unit_system:{temperature:'°C'}},
    user: {id:'u1', name:'Test', is_admin:true}, connected: true,
    callWS: async () => ({}), callService: async () => {},
  };
  for (const a of areas) hass.areas[a.id] = {area_id:a.id, name:a.name, floor_id:a.floor || null};
  for (const d of devices) hass.devices[d.id] = {id:d.id, area_id:d.area || null, name:d.name || d.id, name_by_user:null, manufacturer:d.manufacturer || null, model:d.model || null, entry_type:null};
  for (const e of entities) {
    const attrs = {friendly_name: e.name || e.id, ...(e.attrs || {})};
    hass.states[e.id] = {entity_id:e.id, state:e.state ?? 'on', attributes:attrs, last_changed:'2026-11-30T10:00:00Z', last_updated:'2026-11-30T10:00:00Z'};
    if (!e.noRegistry) hass.entities[e.id] = {entity_id:e.id, device_id:e.device || null, area_id:e.area || null, platform:e.platform || 'demo', entity_category:e.category || null, hidden:Boolean(e.hidden), translation_key:e.tkey || null};
  }
  return hass;
}

const pos = n => ({current_position:n, supported_features:15});

// garaż z Teslą, brama bez device_class, rolety z klasą i bez klasy
export function garageAndCar() {
  return makeHass({
    areas: [{id:'garage', name:'Garaż'}, {id:'living', name:'Salon'}, {id:'bed', name:'Sypialnia'}],
    devices: [
      {id:'car', area:'garage', name:'Model Y', manufacturer:'Tesla', model:'Model Y'},
      {id:'pw', area:'garage', name:'Powerwall', manufacturer:'Tesla', model:'Powerwall 2'},
      {id:'gdoor', area:'garage', name:'Garage door', manufacturer:'Shelly', model:'Plus 1'},
      {id:'blind1', area:'living', name:'Roleta salon', manufacturer:'IKEA', model:'FYRTUR'},
      {id:'blind2', area:'bed', name:'Roleta sypialnia', manufacturer:'Tuya'},
    ],
    entities: [
      // Tesla (Tesla Fleet / Teslemetry): okna, szyberdach, klapka, bagażnik, klimat, lokalizacja, czujniki
      {id:'cover.model_y_windows', name:'Model Y Windows', state:'closed', attrs:{device_class:'window', supported_features:3}, device:'car', platform:'tesla_fleet'},
      {id:'cover.model_y_sunroof', name:'Model Y Sunroof', state:'closed', attrs:{device_class:'window', supported_features:3}, device:'car', platform:'tesla_fleet'},
      {id:'cover.model_y_charge_port_door', name:'Model Y Charge port door', state:'open', attrs:{device_class:'door', supported_features:3}, device:'car', platform:'tesla_fleet'},
      {id:'cover.model_y_trunk', name:'Model Y Trunk', state:'closed', attrs:{device_class:'door', supported_features:1}, device:'car', platform:'tesla_fleet'},
      {id:'climate.model_y_climate', name:'Model Y Climate', state:'off', attrs:{hvac_modes:['off','heat_cool'], current_temperature:31}, device:'car', platform:'tesla_fleet'},
      {id:'device_tracker.model_y_location', name:'Model Y Location', state:'home', device:'car', platform:'tesla_fleet'},
      {id:'sensor.model_y_odometer', name:'Model Y Odometer', state:'12034', attrs:{unit_of_measurement:'km'}, device:'car', platform:'tesla_fleet', tkey:'odometer'},
      {id:'sensor.model_y_inside_temperature', name:'Model Y Inside temperature', state:'28', attrs:{device_class:'temperature', unit_of_measurement:'°C'}, device:'car', platform:'tesla_fleet'},
      {id:'binary_sensor.model_y_front_driver_window', name:'Model Y Front driver window', state:'off', attrs:{device_class:'window'}, device:'car', platform:'tesla_fleet'},
      {id:'lock.model_y_lock', name:'Model Y Lock', state:'locked', device:'car', platform:'tesla_fleet'},
      // Powerwall (Tesla, ale nie samochód)
      {id:'sensor.powerwall_battery_power', name:'Powerwall Battery power', state:'-1.2', attrs:{device_class:'power', unit_of_measurement:'kW'}, device:'pw', platform:'tesla_fleet'},
      // brama garażowa na przekaźniku: bez device_class, bez pozycji
      {id:'cover.garage_door', name:'Garage door', state:'closed', attrs:{supported_features:3}, device:'gdoor', platform:'shelly'},
      // rolety: z klasą i bez klasy (Zigbee2MQTT / Tuya często bez klasy, ale z pozycją)
      {id:'cover.roleta_salon', name:'Salon Roleta', state:'open', attrs:{device_class:'shade', ...pos(70)}, device:'blind1', platform:'zha'},
      {id:'cover.sypialnia_rolety', name:'Sypialnia rolety', state:'closed', attrs:{...pos(0)}, device:'blind2', platform:'mqtt'},
      {id:'cover.salon_markiza', name:'Salon Markiza', state:'closed', attrs:{device_class:'awning', ...pos(0)}, area:'living', platform:'somfy'},
      {id:'cover.salon_okno_dachowe', name:'Salon Okno dachowe', state:'closed', attrs:{device_class:'window', ...pos(0)}, area:'living', platform:'velux'},
      {id:'light.salon', name:'Salon Lampa', state:'off', area:'living'},
      {id:'climate.salon', name:'Salon Termostat', state:'heat', attrs:{hvac_modes:['off','heat'], current_temperature:21.5}, area:'living', platform:'tado'},
    ],
  });
}

// pokoje z wieloma czujnikami temperatury: elektronika, nazwa pokoju ze „złym” słowem, chwilowa niedostępność
export function roomTemps() {
  const t = (id, name, state, device, extra = {}) => ({id, name, state, attrs:{device_class:'temperature', unit_of_measurement:'°C', state_class:'measurement'}, device, ...extra});
  const h = (id, name, state, device) => ({id, name, state, attrs:{device_class:'humidity', unit_of_measurement:'%', state_class:'measurement'}, device});
  const many = (device, n) => Array.from({length:n}, (_, i) => ({id:`sensor.${device}_extra_${i}`, name:`${device} extra ${i}`, state:'1', device}));
  return makeHass({
    areas: [{id:'office', name:'Ground floor office'}, {id:'living', name:'Salon'}, {id:'bath', name:'Łazienka'}, {id:'bed', name:'Sypialnia'}, {id:'cinema', name:'Cinema'}],
    devices: [
      {id:'nas', area:'office', name:'NAS', manufacturer:'Synology', model:'DS920+'},
      {id:'aqara_office', area:'office', name:'Office sensor', manufacturer:'Aqara'},
      {id:'amp', area:'living', name:'Amplituner', manufacturer:'Denon'},
      {id:'salon_sensor', area:'living', name:'Czujnik salon', manufacturer:'Sonoff'},
      {id:'salon_hum', area:'living', name:'Higrometr salon', manufacturer:'Xiaomi'},
      {id:'bath_sensor', area:'bath', name:'Czujnik łazienka', manufacturer:'Aqara'},
      {id:'trv', area:'bath', name:'Głowica', manufacturer:'Tado'},
      {id:'bed_sensor', area:'bed', name:'Czujnik sypialnia', manufacturer:'Aqara'},
      {id:'bed_plug', area:'bed', name:'Ładowarka', manufacturer:'Tuya'},
      {id:'cinema_sensor', area:'cinema', name:'Cinema sensor', manufacturer:'Aqara'},
      {id:'boiler', name:'Nest', manufacturer:'Google'},
      {id:'ac', area:'living', name:'Klimatyzacja', manufacturer:'Daikin'},
    ],
    entities: [
      t('sensor.a_nas_temperature', 'A NAS Temperature', '48', 'nas', {platform:'synology_dsm'}), ...many('nas', 14),
      t('sensor.office_temperature', 'Office Temperature', '20.5', 'aqara_office', {platform:'zha'}),
      t('sensor.amplituner_temperatura', 'Salon Amplituner temperatura', '38', 'amp', {platform:'denonavr'}), ...many('amp', 14),
      t('sensor.salon_czujnik_temperatura', 'Salon Czujnik temperatura', '21.4', 'salon_sensor', {platform:'mqtt'}),
      h('sensor.salon_wilgotnosc', 'Salon Wilgotność', '44', 'salon_hum'),
      t('sensor.lazienka_temperatura', 'Łazienka Temperatura', '23.1', 'bath_sensor', {platform:'zha'}),
      h('sensor.lazienka_wilgotnosc', 'Łazienka Wilgotność', '61', 'bath_sensor'),
      {id:'climate.lazienka_glowica', name:'Łazienka Głowica', state:'heat', attrs:{hvac_modes:['off','heat'], current_temperature:24, temperature:22}, device:'trv', platform:'tado'},
      t('sensor.sypialnia_temperatura', 'Sypialnia Temperatura', 'unavailable', 'bed_sensor', {platform:'zha'}),
      h('sensor.sypialnia_wilgotnosc', 'Sypialnia Wilgotność', '50', 'bed_sensor'),
      t('sensor.ladowarka_temperatura', 'Ładowarka temperatura', '31', 'bed_plug', {platform:'tuya'}),
      t('sensor.cinema_temperature', 'Cinema Temperature', '19.8', 'cinema_sensor', {platform:'zha'}),
      {id:'light.cinema', name:'Cinema light', state:'off', area:'cinema'},
      {id:'climate.a_klimatyzacja', name:'A Klimatyzacja', state:'cool', attrs:{hvac_modes:['off','cool','heat','dry','fan_only'], current_temperature:26}, device:'ac', platform:'daikin'},
      {id:'climate.nest', name:'Nest', state:'heat', attrs:{hvac_modes:['off','heat'], current_temperature:20.2, preset_modes:['eco','none']}, device:'boiler', area:'living', platform:'nest'},
    ],
  });
}

// kamery: dzwonek UniFi (3 strumienie + wersja insecure + kamera paczkowa), Reolink (Clear / Fluent / Snapshots), zwykła kamera
export function cameras() {
  const cam = (id, name, device, platform) => ({id, name, state:'idle', attrs:{entity_picture:`/api/camera_proxy/${id}?token=x`}, device, platform});
  return makeHass({
    areas: [{id:'hall', name:'Wejście'}, {id:'yard', name:'Podwórko'}],
    devices: [{id:'g4', area:'hall', name:'Doorbell', manufacturer:'Ubiquiti'}, {id:'reo', area:'yard', name:'Front', manufacturer:'Reolink'}, {id:'tapo', area:'yard', name:'Garden', manufacturer:'TP-Link'}],
    entities: [
      cam('camera.doorbell_high_resolution_channel', 'Doorbell High resolution channel', 'g4', 'unifiprotect'),
      cam('camera.doorbell_medium_resolution_channel', 'Doorbell Medium resolution channel', 'g4', 'unifiprotect'),
      cam('camera.doorbell_low_resolution_channel', 'Doorbell Low resolution channel', 'g4', 'unifiprotect'),
      cam('camera.doorbell_high_resolution_channel_insecure', 'Doorbell High resolution channel (insecure)', 'g4', 'unifiprotect'),
      cam('camera.doorbell_package_camera', 'Doorbell Package camera', 'g4', 'unifiprotect'),
      cam('camera.front_clear', 'Front Clear', 'reo', 'reolink'),
      cam('camera.front_fluent', 'Front Fluent', 'reo', 'reolink'),
      cam('camera.front_snapshots_clear', 'Front Snapshots Clear', 'reo', 'reolink'),
      cam('camera.garden', 'Garden', 'tapo', 'tapo'),
    ],
  });
}

// instalacja o zadanej liczbie encji (do benchmarku)
export function sized(n) {
  const areas = Array.from({length:12}, (_, i) => ({id:`a${i}`, name:`Pokój ${i}`}));
  const devices = Array.from({length:Math.ceil(n / 6)}, (_, i) => ({id:`d${i}`, area:`a${i % 12}`, name:`Urządzenie ${i}`}));
  const doms = ['sensor','sensor','sensor','binary_sensor','switch','light','sensor','update','button','number'];
  const dcs = ['temperature','power','energy','humidity','battery'];
  const entities = Array.from({length:n}, (_, i) => {
    const dom = doms[i % 10];
    return {id:`${dom}.e${i}`, name:`E ${i}`, state: dom === 'sensor' ? String(20 + i % 7) : 'off', attrs: dom === 'sensor' ? {device_class:dcs[i % 5], unit_of_measurement:['°C','W','kWh','%','%'][i % 5]} : {}, device:`d${Math.floor(i / 6)}`, area: i % 3 ? null : `a${i % 12}`, category: i % 4 === 0 ? 'diagnostic' : null};
  });
  return makeHass({areas, devices, entities});
}

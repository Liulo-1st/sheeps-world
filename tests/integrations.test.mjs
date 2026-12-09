// Nazwy i typy encji jak w prawdziwych integracjach (sprawdzone w kodzie integracji):
// Dreame/Mova (camera.<odkurzacz>_map), Philips Hue (czujnik ruchu z temperaturą), Tesla Wall Connector (temperatury
// uchwytu i płytki), Teslemetry (okna = window, klapka/bagażnik = door), UniFi Protect („High/Medium/Low resolution channel”)
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith} from './harness.mjs';
import {makeHass} from './fixtures.mjs';
const plain = x => JSON.parse(JSON.stringify(x));

const home = ({wallCategory = 'diagnostic'} = {}) => makeHass({
  areas:[{id:'hallway', name:'Hallway'}, {id:'garage', name:'Garage'}],
  devices:[
    {id:'mova', area:'hallway', name:'Mova P10', manufacturer:'Mova'},
    {id:'hue', area:'hallway', name:'Hallway sensor', manufacturer:'Signify Netherlands B.V.', model:'Hue motion sensor'},
    {id:'twc', area:'garage', name:'Tesla Wall Connector', manufacturer:'Tesla', model:'Gen 3'},
    {id:'hue2', area:'garage', name:'Garage sensor', manufacturer:'Signify Netherlands B.V.', model:'Hue outdoor motion sensor'},
    {id:'car', area:'garage', name:'Model 3', manufacturer:'Tesla'},
    {id:'g4', area:'hallway', name:'Front Doorbell', manufacturer:'Ubiquiti'},
  ],
  entities:[
    {id:'vacuum.mova_p10', name:'Mova P10', state:'docked', device:'mova', platform:'dreame_vacuum'},
    {id:'camera.mova_p10_map', name:'Mova P10 Map', state:'idle', device:'mova', platform:'dreame_vacuum'},
    {id:'camera.mova_p10_map_data', name:'Mova P10 Map data', state:'idle', device:'mova', platform:'dreame_vacuum', category:'config'},
    // hipotetyczny czujnik temperatury stacji odkurzacza — nie może być temperaturą korytarza
    {id:'sensor.mova_p10_station_temperature', name:'Mova P10 Station temperature', state:'24', attrs:{device_class:'temperature', unit_of_measurement:'°C'}, device:'mova', platform:'dreame_vacuum'},
    {id:'binary_sensor.hallway_sensor_motion', name:'Hallway sensor Motion', state:'off', attrs:{device_class:'motion'}, device:'hue', platform:'hue'},
    {id:'sensor.hallway_sensor_temperature', name:'Hallway sensor Temperature', state:'19.6', attrs:{device_class:'temperature', unit_of_measurement:'°C', state_class:'measurement'}, device:'hue', platform:'hue'},
    {id:'sensor.hallway_sensor_illuminance', name:'Hallway sensor Illuminance', state:'12', attrs:{device_class:'illuminance', unit_of_measurement:'lx'}, device:'hue', platform:'hue'},
    {id:'sensor.hallway_sensor_battery', name:'Hallway sensor Battery', state:'90', attrs:{device_class:'battery', unit_of_measurement:'%'}, device:'hue', platform:'hue', category:'diagnostic'},
    {id:'sensor.tesla_wall_connector_handle_temperature', name:'Tesla Wall Connector Handle temperature', state:'31', attrs:{device_class:'temperature', unit_of_measurement:'°C'}, device:'twc', platform:'tesla_wall_connector', category:wallCategory},
    {id:'sensor.tesla_wall_connector_pcba_temperature', name:'Tesla Wall Connector PCBA temperature', state:'38', attrs:{device_class:'temperature', unit_of_measurement:'°C'}, device:'twc', platform:'tesla_wall_connector', category:wallCategory},
    {id:'sensor.tesla_wall_connector_power', name:'Tesla Wall Connector Power', state:'11.0', attrs:{device_class:'power', unit_of_measurement:'kW'}, device:'twc', platform:'tesla_wall_connector'},
    {id:'sensor.garage_sensor_temperature', name:'Garage sensor Temperature', state:'8.4', attrs:{device_class:'temperature', unit_of_measurement:'°C', state_class:'measurement'}, device:'hue2', platform:'hue'},
    {id:'device_tracker.model_3_location', name:'Model 3 Location', state:'home', device:'car', platform:'teslemetry'},
    {id:'cover.model_3_windows', name:'Model 3 Windows', state:'closed', attrs:{device_class:'window', supported_features:3}, device:'car', platform:'teslemetry'},
    {id:'cover.model_3_charge_port_door', name:'Model 3 Charge port door', state:'closed', attrs:{device_class:'door', supported_features:3}, device:'car', platform:'teslemetry'},
    {id:'sensor.model_3_inside_temperature', name:'Model 3 Inside temperature', state:'27', attrs:{device_class:'temperature', unit_of_measurement:'°C'}, device:'car', platform:'teslemetry'},
    {id:'sensor.model_3_battery_level', name:'Model 3 Battery level', state:'71', attrs:{device_class:'battery', unit_of_measurement:'%'}, device:'car', platform:'teslemetry'},
    {id:'camera.front_doorbell_high_resolution_channel', name:'Front Doorbell High resolution channel', state:'idle', device:'g4', platform:'unifiprotect'},
    {id:'camera.front_doorbell_medium_resolution_channel', name:'Front Doorbell Medium resolution channel', state:'idle', device:'g4', platform:'unifiprotect'},
    {id:'camera.front_doorbell_low_resolution_channel', name:'Front Doorbell Low resolution channel', state:'idle', device:'g4', platform:'unifiprotect'},
    {id:'camera.front_doorbell_package_camera', name:'Front Doorbell Package Camera', state:'idle', device:'g4', platform:'unifiprotect'},
  ],
});
const room = (c, id) => { c.getModel(); return c.auto.rooms.find(r=>r.id === id) || {}; };

test('mapa odkurzacza Mova/Dreame nie jest kamerą (ani w pokoju, ani w Ochronie)', () => {
  const c = cardWith(home());
  assert.deepEqual(plain((room(c,'hallway').cameras || []).map(x=>x.entity)), ['camera.front_doorbell_high_resolution_channel','camera.front_doorbell_package_camera']);
  assert.ok(!JSON.stringify(c.auto.security_page).includes('mova'));
});

test('korytarz: temperatura z czujnika Hue, nie z odkurzacza', () => {
  assert.equal(room(cardWith(home()),'hallway').temperature, 'sensor.hallway_sensor_temperature');
});

test('garaż: temperatura z czujnika Hue, nie z Wall Connectora ani z auta — także gdy temperatury ładowarki nie są diagnostyczne', () => {
  assert.equal(room(cardWith(home()),'garage').temperature, 'sensor.garage_sensor_temperature');
  assert.equal(room(cardWith(home({wallCategory:null})),'garage').temperature, 'sensor.garage_sensor_temperature');
});

test('Teslemetry: okna i klapka auta nie są roletami ani bramą; auto i Wall Connector w Energii', () => {
  const c = cardWith(home());
  assert.deepEqual(plain(c.shadeRows().map(r=>r.id)), []);
  assert.ok(!JSON.stringify(c.auto).includes('model_3'));
  assert.deepEqual(plain(c.evList().map(e=>[e.name, e.soc, e.power])), [['Model 3', 'sensor.model_3_battery_level', null], ['Tesla Wall Connector', null, 'sensor.tesla_wall_connector_power']]);
});

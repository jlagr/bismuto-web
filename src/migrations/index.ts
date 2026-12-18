import * as migration_20261215_134518_initial from './20261215_134518_initial';
import * as migration_20261218_153252_quitar_aviso_sanitario_pie from './20261218_153252_quitar_aviso_sanitario_pie';

export const migrations = [
  {
    up: migration_20261215_134518_initial.up,
    down: migration_20261215_134518_initial.down,
    name: '20261215_134518_initial',
  },
  {
    up: migration_20261218_153252_quitar_aviso_sanitario_pie.up,
    down: migration_20261218_153252_quitar_aviso_sanitario_pie.down,
    name: '20261218_153252_quitar_aviso_sanitario_pie'
  },
];

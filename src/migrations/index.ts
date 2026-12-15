import * as migration_20261215_134518_initial from './20261215_134518_initial';

export const migrations = [
  {
    up: migration_20261215_134518_initial.up,
    down: migration_20261215_134518_initial.down,
    name: '20261215_134518_initial'
  },
];

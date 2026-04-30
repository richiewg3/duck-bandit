export const SceneKeys = {
  Boot: 'boot',
  Preload: 'preload',
  Title: 'title',
  Level1: 'level1',
  Level2: 'level2',
  Level3: 'level3',
  Victory: 'victory',
  UI: 'ui'
} as const;

export type SceneKey = (typeof SceneKeys)[keyof typeof SceneKeys];

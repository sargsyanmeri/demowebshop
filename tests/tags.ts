export const TAGS = {
  home: '@home',
  menu: '@menu',
  search: '@search',
  login: '@login',
  positive: '@positive',
  negative: '@negative',
  smoke: '@smoke',
} as const;

export type TestTag = (typeof TAGS)[keyof typeof TAGS];

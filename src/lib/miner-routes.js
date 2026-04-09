export const START_ENTRY_PATH = '/start';

export const START_ENTRY_ALIAS_PATHS = [
  '/begin/go',
  '/open/go',
  '/launch/start',
  '/go/start',
  '/goes',
  '/goes/start',
  '/launch/go',
  '/init/go',
  '/initialize/start',
  '/startup/go',
  '/boot/start',
  '/boot/go',
  '/start/now',
  '/execute/go',
  '/trigger/go',
  '/fire/start',
  '/system/go'
];

export const STARTED_ROUTE_PATHS = [
  '/started/go',
  '/status/go',
  '/started/live',
  '/status/live',
  '/live/go',
  '/ready/go',
  '/status/ready',
  '/started/ok',
  '/running',
  '/running/go',
  '/run/live',
  '/goes/live',
  '/working',
  '/kuning',
  '/suerving',
  '/learing',
  '/work',
  '/startup/live',
  '/setup/ready',
  '/wake/live',
  '/begin/live',
  '/launch/ready',
  '/exec/live'
];

export const DEFAULT_STARTED_PATH = '/started/go';

export function isStartedRoutePath(path) {
  return STARTED_ROUTE_PATHS.includes(path);
}

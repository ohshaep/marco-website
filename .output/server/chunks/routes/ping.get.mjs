import { c as defineEventHandler, h as setResponseHeader } from '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'vue';
import 'consola';
import 'node:fs';
import 'node:path';
import 'vue-router';
import 'node:url';
import 'nuxtseo-shared/utils';
import 'node:crypto';
import 'unhead/server';
import 'unhead/utils';
import 'unhead/plugins';
import 'nostics';
import 'vue/server-renderer';
import 'vue-bundle-renderer/runtime';
import 'unhead/legacy';
import 'ipx';

const ping_get = defineEventHandler((event) => {
  setResponseHeader(event, "Content-Type", "Text/Plain");
  return "pong";
});

export { ping_get as default };
//# sourceMappingURL=ping.get.mjs.map

import { r as ro } from '../virtual/entry.mjs';
import { useSSRContext } from 'vue';
import { ssrRenderAttrs } from 'vue/server-renderer';
import 'node:module';
import 'node:buffer';
import 'node:http';
import 'node:https';
import 'node:zlib';
import 'node:stream';
import 'node:util';
import 'node:url';
import 'node:net';
import 'node:fs';
import 'node:path';
import '../_/nitro.mjs';
import 'node:events';
import 'consola';
import 'vue-router';
import 'nuxtseo-shared/utils';
import 'node:crypto';
import 'unhead/server';
import 'unhead/utils';
import 'unhead/plugins';
import 'nostics';
import 'vue-bundle-renderer/runtime';
import 'unhead/legacy';
import 'ipx';
import 'lodash-unified';
import 'pinia';

var s={};function _(t,e,r,a){e(`<div${ssrRenderAttrs(a)}></div>`);}var o=s.setup;s.setup=(t,e)=>{const r=useSSRContext();return (r.modules||(r.modules=new Set)).add("pages/promo/cashback/index.vue"),o?o(t,e):void 0};var f=ro(s,[["ssrRender",_]]);

export { f as default };
//# sourceMappingURL=cashback.UOMygi-H.mjs.map

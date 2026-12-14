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

var s={};function p(t,e,r,n){e(`<div${ssrRenderAttrs(n)}></div>`);}var o=s.setup;s.setup=(t,e)=>{const r=useSSRContext();return (r.modules||(r.modules=new Set)).add("pages/promo/bonus/index.vue"),o?o(t,e):void 0};var m=ro(s,[["ssrRender",p]]);

export { m as default };
//# sourceMappingURL=bonus.BewG4F5D.mjs.map

import { a as ao, H as He } from '../virtual/entry.mjs';
import { defineComponent, unref, defineAsyncComponent, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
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

var y=defineAsyncComponent(()=>import('./academy.2S2Nk0tn.mjs').then(e=>e.default||e)),x=defineAsyncComponent(()=>import('./academy.r71y8ypd.mjs').then(e=>e.default||e)),o=defineComponent({__name:"index",__ssrInlineRender:true,setup(e){const{isMobile:n}=ao(),{t}=He();return (C,s,_,r)=>{const p=y,d=x;unref(n)?s(ssrRenderComponent(p,r,null,_)):s(ssrRenderComponent(d,r,null,_));}}}),u=o.setup;o.setup=(e,n)=>{const t=useSSRContext();return (t.modules||(t.modules=new Set)).add("pages/academy/index.vue"),u?u(e,n):void 0};var b=o;

export { b as default };
//# sourceMappingURL=academy.BYHB9FGs.mjs.map

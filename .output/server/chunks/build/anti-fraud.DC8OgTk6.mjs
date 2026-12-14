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

var x=defineAsyncComponent(()=>import('./anti-fraud.BYl-Diz1.mjs').then(e=>e.default||e)),y=defineAsyncComponent(()=>import('./anti-fraud.Cj2MUMvM.mjs').then(e=>e.default||e)),o=defineComponent({__name:"index",__ssrInlineRender:true,setup(e){const{isMobile:n}=ao(),{t}=He();return (C,r,u,s)=>{const p=x,d=y;unref(n)?r(ssrRenderComponent(p,s,null,u)):r(ssrRenderComponent(d,s,null,u));}}}),a=o.setup;o.setup=(e,n)=>{const t=useSSRContext();return (t.modules||(t.modules=new Set)).add("pages/about/anti-fraud/index.vue"),a?a(e,n):void 0};var S=o;

export { S as default };
//# sourceMappingURL=anti-fraud.DC8OgTk6.mjs.map

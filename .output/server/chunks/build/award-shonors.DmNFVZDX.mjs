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

var x=defineAsyncComponent(()=>import('./award-shonors.1wpryScT.mjs').then(e=>e.default||e)),y=defineAsyncComponent(()=>import('./award-shonors.Cnh5Fjr4.mjs').then(e=>e.default||e)),t=defineComponent({__name:"index",__ssrInlineRender:true,setup(e){const{isMobile:n}=ao(),{t:o}=He();return (C,s,r,_)=>{const d=x,l=y;unref(n)?s(ssrRenderComponent(d,_,null,r)):s(ssrRenderComponent(l,_,null,r));}}}),u=t.setup;t.setup=(e,n)=>{const o=useSSRContext();return (o.modules||(o.modules=new Set)).add("pages/about/award-shonors/index.vue"),u?u(e,n):void 0};var b=t;

export { b as default };
//# sourceMappingURL=award-shonors.DmNFVZDX.mjs.map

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

var x=defineAsyncComponent(()=>import('./video.B1uD2YTF.mjs').then(e=>e.default||e)),y=defineAsyncComponent(()=>import('./video.DTpbCr8x.mjs').then(e=>e.default||e)),t=defineComponent({__name:"index",__ssrInlineRender:true,setup(e){const{isMobile:n}=ao(),{t:o}=He();return (C,s,_,r)=>{const i=x,p=y;unref(n)?s(ssrRenderComponent(i,r,null,_)):s(ssrRenderComponent(p,r,null,_));}}}),a=t.setup;t.setup=(e,n)=>{const o=useSSRContext();return (o.modules||(o.modules=new Set)).add("pages/academy/video/index.vue"),a?a(e,n):void 0};var g=t;

export { g as default };
//# sourceMappingURL=video.Da1esPjh.mjs.map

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

var x=defineAsyncComponent(()=>import('./video.B1uD2YTF.mjs').then(e=>e.default||e)),y=defineAsyncComponent(()=>import('./video.DTpbCr8x.mjs').then(e=>e.default||e)),o=defineComponent({__name:"index",__ssrInlineRender:true,setup(e){const{isMobile:n}=ao(),{t}=He();return (C,_,s,r)=>{const a=x,i=y;unref(n)?_(ssrRenderComponent(a,r,null,s)):_(ssrRenderComponent(i,r,null,s));}}}),p=o.setup;o.setup=(e,n)=>{const t=useSSRContext();return (t.modules||(t.modules=new Set)).add("pages/academy/video/[typeId]/index.vue"),p?p(e,n):void 0};var b=o;

export { b as default };
//# sourceMappingURL=_typeId_.DQdDXsio.mjs.map

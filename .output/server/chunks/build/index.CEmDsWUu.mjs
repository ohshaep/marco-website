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

var x=defineAsyncComponent(()=>import('./home.CthingQp.mjs').then(e=>e.default||e)),y=defineAsyncComponent(()=>import('./home.BLgiGl3Z.mjs').then(e=>e.default||e)),o=defineComponent({__name:"index",__ssrInlineRender:true,setup(e){const{isMobile:n}=ao(),{t}=He();return (C,s,_,r)=>{const a=x,i=y;unref(n)?s(ssrRenderComponent(a,r,null,_)):s(ssrRenderComponent(i,r,null,_));}}}),p=o.setup;o.setup=(e,n)=>{const t=useSSRContext();return (t.modules||(t.modules=new Set)).add("pages/index/index.vue"),p?p(e,n):void 0};var g=o;

export { g as default };
//# sourceMappingURL=index.CEmDsWUu.mjs.map

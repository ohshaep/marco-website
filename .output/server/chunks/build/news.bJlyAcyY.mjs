import { a as ao, H as He } from '../virtual/entry.mjs';
import { defineComponent, unref, defineAsyncComponent, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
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

var y=defineAsyncComponent(()=>import('./news.Da4PUB2V.mjs').then(e=>e.default||e)),C=defineAsyncComponent(()=>import('./news.BNTyv25Y.mjs').then(e=>e.default||e)),s=defineComponent({__name:"index",__ssrInlineRender:true,setup(e){const{isMobile:t}=ao(),{t:o}=He();return (w,n,r,a)=>{const d=y,i=C;n(`<div${ssrRenderAttrs(a)}>`),unref(t)?n(ssrRenderComponent(d,null,null,r)):n(ssrRenderComponent(i,null,null,r)),n("</div>");}}}),u=s.setup;s.setup=(e,t)=>{const o=useSSRContext();return (o.modules||(o.modules=new Set)).add("pages/market/news/index.vue"),u?u(e,t):void 0};var g=s;

export { g as default };
//# sourceMappingURL=news.bJlyAcyY.mjs.map

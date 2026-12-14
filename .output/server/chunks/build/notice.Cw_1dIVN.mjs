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

var x=defineAsyncComponent(()=>import('./notice.D3u83hO-.mjs').then(e=>e.default||e)),y=defineAsyncComponent(()=>import('./notice.D7-uPVmn.mjs').then(e=>e.default||e)),o=defineComponent({__name:"index",__ssrInlineRender:true,setup(e){const{isMobile:t}=ao(),{t:n}=He();return (C,s,_,r)=>{const a=x,l=y;unref(t)?s(ssrRenderComponent(a,r,null,_)):s(ssrRenderComponent(l,r,null,_));}}}),i=o.setup;o.setup=(e,t)=>{const n=useSSRContext();return (n.modules||(n.modules=new Set)).add("pages/about/notice/index.vue"),i?i(e,t):void 0};var g=o;

export { g as default };
//# sourceMappingURL=notice.Cw_1dIVN.mjs.map

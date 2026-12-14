import { a as ao, H as He } from '../virtual/entry.mjs';
import { defineComponent, resolveComponent, unref, defineAsyncComponent, useSSRContext } from 'vue';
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

var y=defineAsyncComponent(()=>import('./Invite.Dz0RZGbp.mjs').then(e=>e.default||e)),o=defineComponent({__name:"index",__ssrInlineRender:true,setup(e){const{isMobile:n}=ao(),{t}=He();return (C,s,r,i)=>{const p=resolveComponent("LazyMobileInvite"),a=y;unref(n)?s(ssrRenderComponent(p,i,null,r)):s(ssrRenderComponent(a,i,null,r));}}}),_=o.setup;o.setup=(e,n)=>{const t=useSSRContext();return (t.modules||(t.modules=new Set)).add("pages/promo/invite/index.vue"),_?_(e,n):void 0};var L=o;

export { L as default };
//# sourceMappingURL=invite.5z8ysUru.mjs.map

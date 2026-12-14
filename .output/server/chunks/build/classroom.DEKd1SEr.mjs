import { a as ao, H as He } from '../virtual/entry.mjs';
import { defineComponent, resolveComponent, unref, useSSRContext } from 'vue';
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

var s=defineComponent({__name:"index",__ssrInlineRender:true,setup(n){const{isMobile:e}=ao(),{t:o}=He();return (C,t,r,a)=>{const _=resolveComponent("LazyMobileClassroom"),c=resolveComponent("LazyPcClassroom");unref(e)?t(ssrRenderComponent(_,a,null,r)):t(ssrRenderComponent(c,a,null,r));}}}),m=s.setup;s.setup=(n,e)=>{const o=useSSRContext();return (o.modules||(o.modules=new Set)).add("pages/academy/classroom/index.vue"),m?m(n,e):void 0};var L=s;

export { L as default };
//# sourceMappingURL=classroom.DEKd1SEr.mjs.map

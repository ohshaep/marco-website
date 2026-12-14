import { ap as E, aq as B, ar as M, as as Fd, at as I, i as ie, au as wi } from '../virtual/entry.mjs';
import { defineComponent, onErrorCaptured, createVNode } from 'vue';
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
import 'vue/server-renderer';
import 'vue-bundle-renderer/runtime';
import 'unhead/legacy';
import 'ipx';
import 'lodash-unified';
import 'pinia';

var a=E({docsBase:M,reporters:B});

function l(t,e){if(!t||typeof t!="object"||Array.isArray(t)||!Object.hasOwn(t,"as"))return;const n=e;if(!(n.inheritAttrs===false||x(n.props,"as")))return "as"}function x(t,e){return t?Array.isArray(t)?t.includes(e):Object.hasOwn(t,e):false}var y="page_",R=defineComponent({name:"IslandRenderer",props:{context:{type:Object,required:true}},async setup(t){const e=t.context.name,n=Object.hasOwn(Fd,e)?Fd[e]:void 0;if(!n)throw I({status:404,statusText:`Island component not found: ${t.context.name}`});t.context.name.startsWith(y)&&(ie(),wi[t.context.name]),onErrorCaptured(o=>{a.NUXT_E4015({name:e,cause:o});});const r=n.__asyncLoader;if(l(t.context.props,r?await r():n))throw I({status:400,statusText:"Invalid island request props"});return ()=>createVNode(n||"span",{...t.context.props,"data-island-uid":""})}});

export { R as default };
//# sourceMappingURL=island-renderer.DIdXVoHO.mjs.map

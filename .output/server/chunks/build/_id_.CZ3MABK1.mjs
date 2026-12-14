import { a as ao, H as He, c as ce } from '../virtual/entry.mjs';
import { defineComponent, ref, unref, mergeProps, defineAsyncComponent, useSSRContext } from 'vue';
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

var S=defineAsyncComponent(()=>import('./video-text.BoWakn0N.mjs').then(e=>e.default||e)),g=defineAsyncComponent(()=>import('./video-text.BOuBOHsk.mjs').then(e=>e.default||e)),s=defineComponent({__name:"[id]",__ssrInlineRender:true,setup(e){const{isMobile:o}=ao(),{t:n}=He(),t=ref({title:"marco",description:"",keywords:""});ce({title:()=>t.value.title,description:()=>t.value.description,keywords:()=>t.value.keywords});function r(d){t.value=d;}return (d,i,_,a)=>{const c=S,f=g;unref(o)?i(ssrRenderComponent(c,mergeProps({"onUpdate:keywords":r},a),null,_)):i(ssrRenderComponent(f,mergeProps({"onUpdate:keywords":r},a),null,_));}}}),l=s.setup;s.setup=(e,o)=>{const n=useSSRContext();return (n.modules||(n.modules=new Set)).add("pages/academy/videotext/[id].vue"),l?l(e,o):void 0};var L=s;

export { L as default };
//# sourceMappingURL=_id_.CZ3MABK1.mjs.map

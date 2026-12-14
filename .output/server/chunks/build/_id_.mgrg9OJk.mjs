import { a as ao, H as He, c as ce } from '../virtual/entry.mjs';
import { O } from './web.MDlOjroz.mjs';
import { defineComponent, reactive, ref, unref, mergeProps, defineAsyncComponent, useSSRContext } from 'vue';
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

var z=defineAsyncComponent(()=>import('./detail.DwcFz1pZ.mjs').then(e=>e.default||e)),M=defineAsyncComponent(()=>import('./detail.C8N91L98.mjs').then(e=>e.default||e)),s=defineComponent({__name:"index",__ssrInlineRender:true,setup(e){const{isMobile:r}=ao(),{t}=He(),a=reactive([{title:`${t("router.home")}/`,path:"/"},{title:`${t("router.flash-a")}/`,path:"/market/flash"},{title:t("breadcrumbs.mainText"),path:"#"}]),n=ref({title:"marco",description:"",keywords:""});ce({title:()=>n.value.title,description:()=>n.value.description,keywords:()=>n.value.keywords});function i(l){n.value=l;}return (l,u,p,d)=>{const h=z,w=M;unref(r)?u(ssrRenderComponent(h,mergeProps({"nav-list":unref(a),"show-switch":true,api:unref(O),"onUpdate:keywords":i},d),null,p)):u(ssrRenderComponent(w,mergeProps({"nav-list":unref(a),"show-switch":true,api:unref(O),"onUpdate:keywords":i},d),null,p));}}}),f=s.setup;s.setup=(e,r)=>{const t=useSSRContext();return (t.modules||(t.modules=new Set)).add("pages/market/flash/[id]/index.vue"),f?f(e,r):void 0};var $=s;

export { $ as default };
//# sourceMappingURL=_id_.mgrg9OJk.mjs.map

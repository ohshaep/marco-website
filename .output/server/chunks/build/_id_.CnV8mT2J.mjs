import { a as ao, H as He, c as ce } from '../virtual/entry.mjs';
import { W } from './web.MDlOjroz.mjs';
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

var D=defineAsyncComponent(()=>import('./detail.DwcFz1pZ.mjs').then(e=>e.default||e)),S=defineAsyncComponent(()=>import('./detail.C8N91L98.mjs').then(e=>e.default||e)),r=defineComponent({__name:"index",__ssrInlineRender:true,setup(e){const{isMobile:s}=ao(),{t}=He(),a=reactive([{title:`${t("router.home")}/`,path:"/"},{title:`${t("router.analyze")}/`,path:"/market"},{title:t("breadcrumbs.mainText"),path:"#"}]),n=ref({title:"marco",description:"",keywords:""});ce({title:()=>n.value.title,description:()=>n.value.description,keywords:()=>n.value.keywords});function i(l){n.value=l;}return (l,p,u,d)=>{const y=D,w=S;unref(s)?p(ssrRenderComponent(y,mergeProps({"nav-list":unref(a),"show-switch":false,api:unref(W),"onUpdate:keywords":i},d),null,u)):p(ssrRenderComponent(w,mergeProps({"nav-list":unref(a),"show-switch":false,api:unref(W),"onUpdate:keywords":i},d),null,u));}}}),f=r.setup;r.setup=(e,s)=>{const t=useSSRContext();return (t.modules||(t.modules=new Set)).add("pages/market/[id]/index.vue"),f?f(e,s):void 0};var U=r;

export { U as default };
//# sourceMappingURL=_id_.CnV8mT2J.mjs.map

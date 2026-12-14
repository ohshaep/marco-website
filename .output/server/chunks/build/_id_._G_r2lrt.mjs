import { a as ao, H as He, c as ce } from '../virtual/entry.mjs';
import { B } from './web.MDlOjroz.mjs';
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

var D=defineAsyncComponent(()=>import('./detail.DwcFz1pZ.mjs').then(e=>e.default||e)),S=defineAsyncComponent(()=>import('./detail.C8N91L98.mjs').then(e=>e.default||e)),r=defineComponent({__name:"index",__ssrInlineRender:true,setup(e){const{isMobile:s}=ao(),{t}=He(),a=reactive([{title:`${t("router.home")}/`,path:"/"},{title:`${t("router.new")}/`,path:"/market/news"},{title:t("breadcrumbs.mainText"),path:"#"}]),n=ref({title:"marco",description:"",keywords:""});ce({title:()=>n.value.title,description:()=>n.value.description,keywords:()=>n.value.keywords});function i(u){n.value=u;}return (u,l,p,d)=>{const w=D,y=S;unref(s)?l(ssrRenderComponent(w,mergeProps({"nav-list":unref(a),"show-switch":true,api:unref(B),"onUpdate:keywords":i},d),null,p)):l(ssrRenderComponent(y,mergeProps({"nav-list":unref(a),"show-switch":true,api:unref(B),"onUpdate:keywords":i},d),null,p));}}}),v=r.setup;r.setup=(e,s)=>{const t=useSSRContext();return (t.modules||(t.modules=new Set)).add("pages/market/news/[id]/index.vue"),v?v(e,s):void 0};var T=r;

export { T as default };
//# sourceMappingURL=_id_._G_r2lrt.mjs.map

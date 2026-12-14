import { a as ao, H as He, i as ie, w as we, c as ce } from '../virtual/entry.mjs';
import { A, T as T$1 } from './web.MDlOjroz.mjs';
import { defineComponent, withAsyncContext, ref, reactive, unref, mergeProps, defineAsyncComponent, useSSRContext } from 'vue';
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

var N=defineAsyncComponent(()=>import('./detail.DwcFz1pZ.mjs').then(e=>e.default||e)),T=defineAsyncComponent(()=>import('./detail.C8N91L98.mjs').then(e=>e.default||e)),r=defineComponent({__name:"[id]",__ssrInlineRender:true,async setup(e){let t,a;const{isMobile:k}=ao(),{t:i,locale:c}=He(),u=ie(),l=u.params.code,D=u.params.category,{data:$}=([t,a]=withAsyncContext(async()=>we(`academy-${c.value}-aa`,async()=>(await A()).data||[{}],{watch:[c]})),t=await t,a(),t),d=ref("");$.value.forEach(o=>{o.code===l&&(d.value=o.name);});const m=reactive([{title:`${i("router.home")}/`,path:"/"},{title:`${d.value}/`,path:`/academy/${l}/${D}`},{title:i("breadcrumbs.mainText"),path:"#"}]),n=ref({title:"marco",description:"",keywords:""});ce({title:()=>n.value.title,description:()=>n.value.description,keywords:()=>n.value.keywords});function p(o){n.value=o;}return (o,_,y,v)=>{const b=N,z=T;unref(k)?_(ssrRenderComponent(b,mergeProps({"nav-list":unref(m),"show-switch":true,api:unref(T$1),"onUpdate:keywords":p},v),null,y)):_(ssrRenderComponent(z,mergeProps({"nav-list":unref(m),"show-switch":true,api:unref(T$1),"onUpdate:keywords":p},v),null,y));}}}),x=r.setup;r.setup=(e,t)=>{const a=useSSRContext();return (a.modules||(a.modules=new Set)).add("pages/academy/[code]/[category]/[id].vue"),x?x(e,t):void 0};var Q=r;

export { Q as default };
//# sourceMappingURL=_id_.Z2clm5G4.mjs.map

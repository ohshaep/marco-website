import { r as ro, H as He, i as ie, w as we, at as I$1, F as Fe } from '../virtual/entry.mjs';
import { defineComponent, withAsyncContext, mergeProps, withCtx, unref, createTextVNode, toDisplayString, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';
import j from 'dayjs';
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

var P=defineComponent({__name:"detail",__ssrInlineRender:true,props:{navList:{type:Array,required:false,default:()=>[{titleKey:"detailPage.breadcrumb.home",path:"/help"},{titleKey:"detailPage.breadcrumb.academy",path:"#"},{titleKey:"detailPage.breadcrumb.support",path:"#"},{titleKey:"detailPage.breadcrumb.article",path:"#"}]},showSwitch:{type:Boolean,required:false,default:true},api:{type:Function,required:true}},emits:["update:keywords"],async setup(p,{emit:v}){let l,$;const c=p,k=v,{locale:L,t:s}=He(),f=ie(),N=Number(f.params.id),{data:t,error:x}=([l,$]=withAsyncContext(async()=>we(`${f.path}`,async()=>{const d=await c.api(N);return d.data||d.rows||[]},{watch:[L]})),l=await l,$(),l);if(x.value||!t.value)throw I$1({statusCode:404,statusMessage:"Page Not Found",fatal:true});if(!t.value||x.value)throw I$1({statusCode:404,statusMessage:"Page Not Found",fatal:true});k("update:keywords",{title:t.value.seoTitle||t.value.title,description:t.value.description||t.value.synopsis||t.value.summary||"",keywords:t.value.keywords||t.value.seoKeywords||""});function h(d){return d?f.path.replace(/\/\d+$/,`/${d}`):"#"}return (d,a,m,R)=>{const y=Fe;a(`<main${ssrRenderAttrs(mergeProps({class:"detail"},R))} data-v-aeeae78e><section class="s1" data-v-aeeae78e><div class="s1-container w1200" data-v-aeeae78e><div class="nav-bars" data-v-aeeae78e><!--[-->`),ssrRenderList(c.navList,(i,n)=>{a("<!--[-->"),n!==c.navList.length-1?a(ssrRenderComponent(y,{class:"nav-bar",to:i.path},{default:withCtx((b,o,z,G)=>{if(o)o(`${ssrInterpolate(i.titleKey?unref(s)(i.titleKey):i.title)}`);else return [createTextVNode(toDisplayString(i.titleKey?unref(s)(i.titleKey):i.title),1)]}),_:2},m)):a(`<span data-v-aeeae78e>${ssrInterpolate(i.titleKey?unref(s)(i.titleKey):i.title)}</span>`),a("<!--]-->");}),a(`<!--]--></div><h1 class="s1-title" data-v-aeeae78e>${ssrInterpolate(unref(t).title)}</h1><div class="s1-date" data-v-aeeae78e>${ssrInterpolate(c.showSwitch?unref(s)("detailPage.published"):unref(s)("detailPage.updated"))} ${ssrInterpolate(unref(j)(unref(t).publishTs).format("YYYY-MM-DD"))}</div>`),unref(t).contentType==="html"?a(`<div class="s1-html" data-v-aeeae78e><iframe${ssrRenderAttr("src",unref(t).content)} data-v-aeeae78e></iframe></div>`):unref(t).contentType==="pdf"?a(`<div class="s1-pdf" data-v-aeeae78e><iframe${ssrRenderAttr("src",unref(t).content)} data-v-aeeae78e></iframe></div>`):a(`<div class="s1-content" data-v-aeeae78e>${unref(t).content??""}</div>`),c.showSwitch?(a('<div class="s1-switch" data-v-aeeae78e>'),a(ssrRenderComponent(y,{to:h(unref(t).lastId),class:["s1-switch-item",{"is-null":!unref(t).lastId}]},{default:withCtx((i,n,b,o)=>{if(n)n(`${ssrInterpolate(unref(s)("detailPage.previous"))} <span data-v-aeeae78e${o}>${ssrInterpolate(unref(t).lastTitle||unref(s)("detailPage.none"))}</span>`);else return [createTextVNode(toDisplayString(unref(s)("detailPage.previous"))+" ",1),createVNode("span",null,toDisplayString(unref(t).lastTitle||unref(s)("detailPage.none")),1)]}),_:1},m)),a(ssrRenderComponent(y,{to:h(unref(t).nextId),class:["s1-switch-item",{"is-null":!unref(t).nextId}]},{default:withCtx((i,n,b,o)=>{if(n)n(`${ssrInterpolate(unref(s)("detailPage.next"))} <span data-v-aeeae78e${o}>${ssrInterpolate(unref(t).nextTitle||unref(s)("detailPage.none"))}</span>`);else return [createTextVNode(toDisplayString(unref(s)("detailPage.next"))+" ",1),createVNode("span",null,toDisplayString(unref(t).nextTitle||unref(s)("detailPage.none")),1)]}),_:1},m)),a("</div>")):a("<!---->"),a("</div></section></main>");}}}),I=P.setup;P.setup=(p,v)=>{const l=useSSRContext();return (l.modules||(l.modules=new Set)).add("components/pc/detail.vue"),I?I(p,v):void 0};var te=Object.assign(ro(P,[["__scopeId","data-v-aeeae78e"]]),{__name:"PcDetail"});

export { te as default };
//# sourceMappingURL=detail.C8N91L98.mjs.map

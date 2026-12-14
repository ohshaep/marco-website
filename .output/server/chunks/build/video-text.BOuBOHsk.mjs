import { r as ro, H as He, W as Wa, i as ie, w as we, at as I, F as Fe } from '../virtual/entry.mjs';
import { R } from './web.MDlOjroz.mjs';
import { defineComponent, withAsyncContext, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, useSSRContext } from 'vue';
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

var _=defineComponent({__name:"video-text",__ssrInlineRender:true,props:{navList:{type:Array,required:false,default:()=>[{titleKey:"videoText.breadcrumb.home",path:"/"},{titleKey:"videoText.breadcrumb.videos",path:"/academy/video"},{titleKey:"videoText.breadcrumb.article",path:"#"}]}},emits:["update:keywords"],async setup(c,{emit:v}){let i,$;const w=c,h=v,{t:a,locale:T}=He(),k=Wa(),I$1=ie(),u=I$1.params.id,{data:t,error:L}=([i,$]=withAsyncContext(async()=>we(`getVideoDetail-${u}-${T.value}`,async()=>(await R(Number(u)))?.data||"",{watch:[()=>u,()=>T.value],lazy:false,server:true})),i=await i,$(),i);if(L.value||!t.value)throw I({statusCode:404,statusMessage:"Page Not Found",fatal:true});h("update:keywords",{title:t.value.seoTitle||t.value.title,description:t.value.description||t.value.synopsis||t.value.summary||"",keywords:t.value.keywords||t.value.seoKeywords||""});function K(p){if(p)return I$1.path.replace(/\/\d+$/,`/${p}`)}return (p,s,m,R)=>{const x=Fe;s(`<main${ssrRenderAttrs(mergeProps({class:"detail"},R))} data-v-cba92dc5><section class="s1" data-v-cba92dc5><div class="s1-container w1200" data-v-cba92dc5><div class="nav-bars" data-v-cba92dc5><!--[-->`),ssrRenderList(w.navList,(o,d)=>{s("<!--[-->"),d!==w.navList.length-1?s(ssrRenderComponent(x,{class:"nav-bar",to:unref(k)(o.path)},{default:withCtx((g,n,H,J)=>{if(n)n(`${ssrInterpolate(o.titleKey?unref(a)(o.titleKey):o.title)}`);else return [createTextVNode(toDisplayString(o.titleKey?unref(a)(o.titleKey):o.title),1)]}),_:2},m)):s(`<span data-v-cba92dc5>${ssrInterpolate(o.titleKey?unref(a)(o.titleKey):o.title)}</span>`),s("<!--]-->");}),s(`<!--]--></div><h1 class="s1-title" data-v-cba92dc5>${ssrInterpolate(unref(t).intro)}</h1><div class="s1-date" data-v-cba92dc5>${ssrInterpolate(unref(a)("videoText.published"))} ${ssrInterpolate(unref(j)(unref(t).publishTs).format("YYYY-MM-DD"))}</div><div class="s1-content" data-v-cba92dc5>`),unref(t).videoUrl?s(`<video class="text-video-player"${ssrRenderAttr("poster",unref(t).coverObjectKey)} controls preload="metadata" playsinline webkit-playsinline x5-playsinline data-v-cba92dc5><source${ssrRenderAttr("src",unref(t).videoUrl)} data-v-cba92dc5></video>`):s("<!---->"),s('</div><div class="s1-switch" data-v-cba92dc5>'),s(ssrRenderComponent(x,{to:K(unref(t).lastId),class:["s1-switch-item",{"is-null":!unref(t).lastId}]},{default:withCtx((o,d,g,n)=>{if(d)d(`${ssrInterpolate(unref(a)("videoText.previous"))} <span data-v-cba92dc5${n}>${ssrInterpolate(unref(t).lastIntro||unref(a)("videoText.none"))}</span>`);else return [createTextVNode(toDisplayString(unref(a)("videoText.previous"))+" ",1),createVNode("span",null,toDisplayString(unref(t).lastIntro||unref(a)("videoText.none")),1)]}),_:1},m)),s(ssrRenderComponent(x,{class:["s1-switch-item",{"is-null":!unref(t).nextId}],to:K(unref(t).nextId)},{default:withCtx((o,d,g,n)=>{if(d)d(`${ssrInterpolate(unref(a)("videoText.next"))} <span data-v-cba92dc5${n}>${ssrInterpolate(unref(t).nextIntro||unref(a)("videoText.none"))}</span>`);else return [createTextVNode(toDisplayString(unref(a)("videoText.next"))+" ",1),createVNode("span",null,toDisplayString(unref(t).nextIntro||unref(a)("videoText.none")),1)]}),_:1},m)),s("</div></div></section></main>");}}}),N=_.setup;_.setup=(c,v)=>{const i=useSSRContext();return (i.modules||(i.modules=new Set)).add("components/pc/video-text.vue"),N?N(c,v):void 0};var re=Object.assign(ro(_,[["__scopeId","data-v-cba92dc5"]]),{__name:"PcVideoText"});

export { re as default };
//# sourceMappingURL=video-text.BOuBOHsk.mjs.map

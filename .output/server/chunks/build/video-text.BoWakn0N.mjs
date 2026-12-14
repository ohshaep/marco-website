import { r as ro, H as He, W as Wa, i as ie, w as we, at as I, F as Fe } from '../virtual/entry.mjs';
import { R } from './web.MDlOjroz.mjs';
import { defineComponent, withAsyncContext, mergeProps, withCtx, createTextVNode, toDisplayString, unref, createVNode, useSSRContext } from 'vue';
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

var $=defineComponent({__name:"video-text",__ssrInlineRender:true,props:{navList:{type:Array,required:false,default:()=>[{title:"",path:"/"}]}},async setup(c){let o,d;const y=c,{t:l,locale:w}=He();Wa();const I$1=ie(),u=I$1.params.id,{data:t,error:L}=([o,d]=withAsyncContext(async()=>we(`getVideoDetail-${u}-${w.value}`,async()=>(await R(Number(u)))?.data||"",{watch:[()=>u,()=>w.value],lazy:false,server:true})),o=await o,d(),o);if(L.value||!t.value)throw I({statusCode:404,statusMessage:"Page Not Found",fatal:true});function g(f){if(f)return I$1.path.replace(/\/\d+$/,`/${f}`)}return (f,a,p,R)=>{const m=Fe;a(`<main${ssrRenderAttrs(mergeProps({class:"detail"},R))} data-v-1a9bfad2><section class="s1" data-v-1a9bfad2><div class="s1-container w375" data-v-1a9bfad2><div class="nav-bars" data-v-1a9bfad2><!--[-->`),ssrRenderList(y.navList,(n,r)=>{a("<!--[-->"),r!==y.navList.length-1?a(ssrRenderComponent(m,{class:"nav-bar",to:n.path},{default:withCtx((C,i,K,B)=>{if(i)i(`${ssrInterpolate(n.title)}`);else return [createTextVNode(toDisplayString(n.title),1)]}),_:2},p)):a(`<span data-v-1a9bfad2>${ssrInterpolate(n.title)}</span>`),a("<!--]-->");}),a(`<!--]--></div><h1 class="s1-title" data-v-1a9bfad2>${ssrInterpolate(unref(t).intro)}</h1><div class="s1-date" data-v-1a9bfad2>${ssrInterpolate(unref(l)("videoText.published"))} ${ssrInterpolate(unref(j)(unref(t).publishTs).format("YYYY-MM-DD"))}</div><div class="s1-content" data-v-1a9bfad2>`),unref(t).videoUrl?a(`<video class="text-video-player"${ssrRenderAttr("poster",unref(t).coverObjectKey)} controls preload="metadata" playsinline webkit-playsinline x5-playsinline data-v-1a9bfad2><source${ssrRenderAttr("src",unref(t).videoUrl)} data-v-1a9bfad2></video>`):a("<!---->"),a('</div><div class="s1-switch" data-v-1a9bfad2>'),a(ssrRenderComponent(m,{to:g(unref(t).lastId),class:["s1-switch-item",{"is-null":!unref(t).lastId}]},{default:withCtx((n,r,C,i)=>{if(r)r(`${ssrInterpolate(unref(l)("videoText.previous"))} <span data-v-1a9bfad2${i}>${ssrInterpolate(unref(t).lastIntro)}</span>`);else return [createTextVNode(toDisplayString(unref(l)("videoText.previous"))+" ",1),createVNode("span",null,toDisplayString(unref(t).lastIntro),1)]}),_:1},p)),a(ssrRenderComponent(m,{class:["s1-switch-item",{"is-null":!unref(t).nextId}],to:g(unref(t).nextId)},{default:withCtx((n,r,C,i)=>{if(r)r(`${ssrInterpolate(unref(l)("videoText.next"))} <span data-v-1a9bfad2${i}>${ssrInterpolate(unref(t).nextIntro)}</span>`);else return [createTextVNode(toDisplayString(unref(l)("videoText.next"))+" ",1),createVNode("span",null,toDisplayString(unref(t).nextIntro),1)]}),_:1},p)),a("</div></div></section></main>");}}}),T=$.setup;$.setup=(c,o)=>{const d=useSSRContext();return (d.modules||(d.modules=new Set)).add("components/mobile/video-text.vue"),T?T(c,o):void 0};var ae=Object.assign(ro($,[["__scopeId","data-v-1a9bfad2"]]),{__name:"MobileVideoText"});

export { ae as default };
//# sourceMappingURL=video-text.BoWakn0N.mjs.map

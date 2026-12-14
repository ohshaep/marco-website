import { r as ro, W as Wa, H as He, i as ie, w as we, e as Wt, F as Fe } from '../virtual/entry.mjs';
import { I } from './svgIcon.Q9kkkO99.mjs';
import { n as ne } from './pagination.C06-v8Bn.mjs';
import { i } from './lazyLoadHtmlImages.C0Flth_Z.mjs';
import { M, D } from './web.MDlOjroz.mjs';
import { defineComponent, computed, ref, withAsyncContext, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, isRef, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderAttr } from 'vue/server-renderer';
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

var P=defineComponent({__name:"notice",__ssrInlineRender:true,async setup(R){let c,i$1;const L=Wa(),{t:d,locale:f}=He(),_=ie(),Y=s=>Array.isArray(s)?s[0]||"":s||"",v=computed(()=>String(Y(_.query.code))),$=computed(()=>String(Y(_.query.title))),p=ref(Number(_.query.page)||1),u=ref(Number(_.query.pageSize)||6),U=ref($.value),{data:Q}=([c,i$1]=withAsyncContext(async()=>we(`pc-notice-types-${f.value}`,async()=>((await M())?.data||[]).map(({name:s,code:a})=>({name:s,code:a})),{default:()=>[],watch:[f]})),c=await c,i$1(),c),{data:k}=([c,i$1]=withAsyncContext(async()=>we(`pc-notice-list-${f.value}`,async()=>{const s=await D({pageSize:u.value,pageNum:p.value,...v.value?{code:v.value}:{},...$.value?{title:$.value}:{}});return {rows:(s?.rows||[]).map(({id:a,typeName:o,title:N,synopsis:S,publishTs:g,typeId:I})=>({id:a,typeName:o,title:N,synopsis:S,publishTs:g,typeId:I})),total:s?.total||0}},{default:()=>({rows:[],total:0}),watch:[f,v,$,p,u]})),c=await c,i$1(),c),B=computed(()=>k.value?.rows||[]),E=computed(()=>k.value?.total||0);return (s,a,o,N)=>{const S=Wt,g=Fe,I$1=I,F=ne;a(`<main${ssrRenderAttrs(mergeProps({class:"notice"},N))} data-v-2e2bc4dc><section class="s1" data-v-2e2bc4dc><div class="s1-container" data-v-2e2bc4dc><div class="w375" data-v-2e2bc4dc><h1 class="banner-title" data-v-2e2bc4dc>${ssrInterpolate(unref(d)("noticePage.title"))}</h1><p class="s1-desc" data-v-2e2bc4dc>${ssrInterpolate(unref(d)("noticePage.description"))}</p><div class="s1-bg" data-v-2e2bc4dc>`),a(ssrRenderComponent(S,{alt:unref(d)("alt.macro"),loading:"lazy",decoding:"async",src:"https://jyweb.hdbtkj.com/web/macro/h5-notice-1-bg.webp"},null,o)),a('</div></div></div></section><section class="s2" data-v-2e2bc4dc><div class="s2-container" data-v-2e2bc4dc><div class="s2-head" data-v-2e2bc4dc><div class="s2-tags" data-v-2e2bc4dc>'),a(ssrRenderComponent(g,{class:["s2-tag",{active:unref(v)===""}],to:unref(L)("/about/notice")},{default:withCtx((e,w,l,C)=>{if(w)w(`${ssrInterpolate(unref(d)("noticePage.all"))}`);else return [createTextVNode(toDisplayString(unref(d)("noticePage.all")),1)]}),_:1},o)),a("<!--[-->"),ssrRenderList(unref(Q),e=>{a(ssrRenderComponent(g,{key:e.code,class:["s2-tag",{active:unref(v)===e.code}],to:unref(L)(`/about/notice?code=${e.code}`)},{default:withCtx((w,l,C,r)=>{if(l)l(`${ssrInterpolate(e.name)}`);else return [createTextVNode(toDisplayString(e.name),1)]}),_:2},o));}),a('<!--]--></div><div class="s2-search" data-v-2e2bc4dc>'),a(ssrRenderComponent(I$1,{name:"search",size:"16rem"},null,o)),a(`<input${ssrRenderAttr("value",unref(U))} type="text"${ssrRenderAttr("placeholder",unref(d)("noticePage.search"))} data-v-2e2bc4dc></div></div><div class="s2-list" data-v-2e2bc4dc><!--[-->`),ssrRenderList(unref(B),e=>{a(ssrRenderComponent(g,{key:e.id,class:"s2-item",to:unref(L)(`/about/notice/${e.id}`)},{default:withCtx((w,l,C,r)=>{if(l)l(`<div class="s2-item-head" data-v-2e2bc4dc${r}><div class="s2-item-tag" data-v-2e2bc4dc${r}>${ssrInterpolate(e.typeName)}</div><h3 class="s2-item-title clip-1" data-v-2e2bc4dc${r}>${ssrInterpolate(e.title)}</h3></div><p class="s2-item-desc" data-v-2e2bc4dc${r}>${("lazyLoadHtmlImages"in s?s.lazyLoadHtmlImages:unref(i))(e.synopsis?.replace?.(/<[^>]*>/g,""))??""}</p><div class="s2-item-date" data-v-2e2bc4dc${r}>${ssrInterpolate(unref(j)(e.publishTs).format("YYYY-MM-DD"))}</div>`);else return [createVNode("div",{class:"s2-item-head"},[createVNode("div",{class:"s2-item-tag"},toDisplayString(e.typeName),1),createVNode("h3",{class:"s2-item-title clip-1"},toDisplayString(e.title),1)]),createVNode("p",{class:"s2-item-desc",innerHTML:("lazyLoadHtmlImages"in s?s.lazyLoadHtmlImages:unref(i))(e.synopsis?.replace?.(/<[^>]*>/g,""))},null,8,["innerHTML"]),createVNode("div",{class:"s2-item-date"},toDisplayString(unref(j)(e.publishTs).format("YYYY-MM-DD")),1)]}),_:2},o));}),a("<!--]--></div>"),a(ssrRenderComponent(F,{"current-page":unref(p),"onUpdate:currentPage":e=>isRef(p)?p.value=e:null,"page-size":unref(u),"onUpdate:pageSize":e=>isRef(u)?u.value=e:null,"page-sizes":[6,12,24,48],background:"",layout:"sizes, prev, pager, next",total:unref(E)},null,o)),a("</div></section></main>");}}}),O=P.setup;P.setup=(R,c)=>{const i=useSSRContext();return (i.modules||(i.modules=new Set)).add("components/mobile/notice.vue"),O?O(R,c):void 0};var $e=Object.assign(ro(P,[["__scopeId","data-v-2e2bc4dc"]]),{__name:"MobileNotice"});

export { $e as default };
//# sourceMappingURL=notice.D3u83hO-.mjs.map

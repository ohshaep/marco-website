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

var h=defineComponent({__name:"notice",__ssrInlineRender:true,async setup(R){let o,n;const L=Wa(),{t:l,locale:b}=He(),_=ie(),Y=s=>Array.isArray(s)?s[0]||"":s||"",m=computed(()=>String(Y(_.query.code))),$=computed(()=>String(Y(_.query.title))),v=ref(Number(_.query.page)||1),p=ref(Number(_.query.pageSize)||6),U=ref($.value),{data:Q}=([o,n]=withAsyncContext(async()=>we(`pc-notice-types-${b.value}`,async()=>((await M())?.data||[]).map(({name:s,code:e})=>({name:s,code:e})),{default:()=>[],watch:[b]})),o=await o,n(),o),{data:k}=([o,n]=withAsyncContext(async()=>we(`pc-notice-list-${b.value}`,async()=>{const s=await D({pageSize:p.value,pageNum:v.value,...m.value?{code:m.value}:{},...$.value?{title:$.value}:{}});return {rows:(s?.rows||[]).map(({id:e,typeName:i,title:N,synopsis:S,publishTs:u,typeId:I})=>({id:e,typeName:i,title:N,synopsis:S,publishTs:u,typeId:I})),total:s?.total||0}},{default:()=>({rows:[],total:0}),watch:[b,m,$,v,p]})),o=await o,n(),o),B=computed(()=>k.value?.rows||[]),E=computed(()=>k.value?.total||0);return (s,e,i$1,N)=>{const S=Wt,u=Fe,I$1=I,F=ne;e(`<main${ssrRenderAttrs(mergeProps({class:"notice"},N))} data-v-baf85f28><section class="s1" data-v-baf85f28><div class="s1-container" data-v-baf85f28><div class="w1200" data-v-baf85f28><h1 class="banner-title" data-v-baf85f28>${ssrInterpolate(unref(l)("noticePage.title"))}</h1><p class="s1-desc" data-v-baf85f28>${ssrInterpolate(unref(l)("noticePage.description"))}</p></div></div><div class="s1-bg" data-v-baf85f28>`),e(ssrRenderComponent(S,{alt:unref(l)("alt.macro"),loading:"lazy",decoding:"async",src:"https://jyweb.hdbtkj.com/web/macro/notice-1-bg.webp"},null,i$1)),e('</div></section><section class="s2" data-v-baf85f28><div class="s2-container w1200" data-v-baf85f28><div class="s2-head" data-v-baf85f28><div class="s2-tags" data-v-baf85f28>'),e(ssrRenderComponent(u,{class:["s2-tag",{active:unref(m)===""}],to:unref(L)("/about/notice")},{default:withCtx((a,w,r,C)=>{if(w)w(`${ssrInterpolate(unref(l)("noticePage.all"))}`);else return [createTextVNode(toDisplayString(unref(l)("noticePage.all")),1)]}),_:1},i$1)),e("<!--[-->"),ssrRenderList(unref(Q),a=>{e(ssrRenderComponent(u,{key:a.code,class:["s2-tag",{active:unref(m)===a.code}],to:unref(L)(`/about/notice?code=${a.code}`)},{default:withCtx((w,r,C,d)=>{if(r)r(`${ssrInterpolate(a.name)}`);else return [createTextVNode(toDisplayString(a.name),1)]}),_:2},i$1));}),e('<!--]--></div><div class="s2-search" data-v-baf85f28>'),e(ssrRenderComponent(I$1,{name:"search",size:"16rem"},null,i$1)),e(`<input${ssrRenderAttr("value",unref(U))} type="text"${ssrRenderAttr("placeholder",unref(l)("noticePage.search"))} data-v-baf85f28></div></div><div class="s2-list" data-v-baf85f28><!--[-->`),ssrRenderList(unref(B),a=>{e(ssrRenderComponent(u,{key:a.id,class:"s2-item",to:unref(L)(`/about/notice/${a.id}`)},{default:withCtx((w,r,C,d)=>{if(r)r(`<div class="s2-item-head" data-v-baf85f28${d}><div class="s2-item-tag" data-v-baf85f28${d}>${ssrInterpolate(a.typeName)}</div><h3 class="s2-item-title clip-1" data-v-baf85f28${d}>${ssrInterpolate(a.title)}</h3></div><p class="s2-item-desc" data-v-baf85f28${d}>${("lazyLoadHtmlImages"in s?s.lazyLoadHtmlImages:unref(i))(a.synopsis?.replace?.(/<[^>]*>/g,""))??""}</p><div class="s2-item-date" data-v-baf85f28${d}>${ssrInterpolate(unref(j)(a.publishTs).format("YYYY-MM-DD"))}</div>`);else return [createVNode("div",{class:"s2-item-head"},[createVNode("div",{class:"s2-item-tag"},toDisplayString(a.typeName),1),createVNode("h3",{class:"s2-item-title clip-1"},toDisplayString(a.title),1)]),createVNode("p",{class:"s2-item-desc",innerHTML:("lazyLoadHtmlImages"in s?s.lazyLoadHtmlImages:unref(i))(a.synopsis?.replace?.(/<[^>]*>/g,""))},null,8,["innerHTML"]),createVNode("div",{class:"s2-item-date"},toDisplayString(unref(j)(a.publishTs).format("YYYY-MM-DD")),1)]}),_:2},i$1));}),e("<!--]--></div>"),e(ssrRenderComponent(F,{"current-page":unref(v),"onUpdate:currentPage":a=>isRef(v)?v.value=a:null,"page-size":unref(p),"onUpdate:pageSize":a=>isRef(p)?p.value=a:null,"page-sizes":[6,12,24,48],background:"",layout:"sizes, prev, pager, next",total:unref(E)},null,i$1)),e("</div></section></main>");}}}),O=h.setup;h.setup=(R,o)=>{const n=useSSRContext();return (n.modules||(n.modules=new Set)).add("components/pc/notice.vue"),O?O(R,o):void 0};var $a=Object.assign(ro(h,[["__scopeId","data-v-baf85f28"]]),{__name:"PcNotice"});

export { $a as default };
//# sourceMappingURL=notice.D7-uPVmn.mjs.map

import { r as ro, H as He, W as Wa, i as ie, w as we, e as Wt, F as Fe } from '../virtual/entry.mjs';
import { n as ne } from './pagination.C06-v8Bn.mjs';
import { i } from './lazyLoadHtmlImages.C0Flth_Z.mjs';
import { V, F } from './web.MDlOjroz.mjs';
import { defineComponent, ref, withAsyncContext, mergeProps, unref, withCtx, createVNode, toDisplayString, isRef, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
import j$1 from 'dayjs';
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

var M=defineComponent({__name:"flash",__ssrInlineRender:true,async setup(D){let l,d;const k=ref(20);ref("Option1");const{t:p,locale:Y}=He(),T=Wa(),_=ie(),v=ref(Number(_.query.page)||1),f=ref(Number(_.query.pageSize)||6),{data:I}=([l,d]=withAsyncContext(async()=>we(`${_.fullPath}`,async()=>{const t={pageSize:f.value,pageNum:v.value},s=await V(t,{title:"",typeId:"2"}),n=(s?.data?.records||[]).map(({id:u,type:r,typeId:h,title:b,synopsis:a,publishTs:g,image:w})=>({id:u,type:r,typeId:h,title:b,synopsis:a,publishTs:g,image:w}));return k.value=s?.data?.total||0,n},{watch:[v,f,Y]})),l=await l,d(),l);console.log(I.value);const{data:A}=([l,d]=withAsyncContext(async()=>we(`market-topic-${Y.value}`,async()=>((await F())?.data||[]).map(({id:t,title:s,synopsis:n,publishTs:u,type:r})=>({id:t,title:s,synopsis:n,publishTs:u,type:r})),{watch:[Y]})),l=await l,d(),l);return (t,s,n,u)=>{const r=Wt,h=Fe,b=ne;s(`<main${ssrRenderAttrs(mergeProps({class:"flash"},u))} data-v-14fe9681><section class="s1" data-v-14fe9681><div class="s1-container w375" data-v-14fe9681><div class="s1-head" data-v-14fe9681>`),s(ssrRenderComponent(r,{alt:unref(p)("alt.macro"),loading:"lazy",decoding:"async",src:"https://jyweb.hdbtkj.com/web/macro/flash-icon.webp"},null,n)),s(`<h1 class="s1-title" data-v-14fe9681>${ssrInterpolate(unref(p)("flash.title"))}</h1></div><div class="s1-desc" data-v-14fe9681>${ssrInterpolate(unref(p)("flash.description"))}</div><div class="s1-content" data-v-14fe9681><div class="s1-list" data-v-14fe9681><!--[-->`),ssrRenderList(unref(I),(a,g)=>{s(ssrRenderComponent(h,{key:g,class:"s1-item",to:unref(T)(`/market/flash/${a.id}`)},{default:withCtx((w,c,N,i$1)=>{if(c)c(`<div class="s1-item-img" data-v-14fe9681${i$1}>`),c(ssrRenderComponent(r,{alt:unref(p)("alt.macro"),loading:"lazy",decoding:"async",src:a.img||a.image},null,N,i$1)),c(`</div><div class="s1-item-text" data-v-14fe9681${i$1}><h4 class="s1-item-title clip-1" data-v-14fe9681${i$1}>${ssrInterpolate(a.title)}</h4><p class="s1-item-desc clip-2" data-v-14fe9681${i$1}>${("lazyLoadHtmlImages"in t?t.lazyLoadHtmlImages:unref(i))(a.synopsis?.replace?.(/<[^>]*>/g,""))??""}</p><div class="s1-item-date" data-v-14fe9681${i$1}>${ssrInterpolate(unref(j$1)(a.publishTs).format("YYYY-MM-DD HH:mm"))}</div></div>`);else return [createVNode("div",{class:"s1-item-img"},[createVNode(r,{alt:unref(p)("alt.macro"),loading:"lazy",decoding:"async",src:a.img||a.image},null,8,["alt","src"])]),createVNode("div",{class:"s1-item-text"},[createVNode("h4",{class:"s1-item-title clip-1"},toDisplayString(a.title),1),createVNode("p",{class:"s1-item-desc clip-2",innerHTML:("lazyLoadHtmlImages"in t?t.lazyLoadHtmlImages:unref(i))(a.synopsis?.replace?.(/<[^>]*>/g,""))},null,8,["innerHTML"]),createVNode("div",{class:"s1-item-date"},toDisplayString(unref(j$1)(a.publishTs).format("YYYY-MM-DD HH:mm")),1)])]}),_:2},n));}),s("<!--]--></div>"),s(ssrRenderComponent(b,{"current-page":unref(v),"onUpdate:currentPage":a=>isRef(v)?v.value=a:null,"page-size":unref(f),"onUpdate:pageSize":a=>isRef(f)?f.value=a:null,"page-sizes":[6,9,12,24,48],total:unref(k)||0,background:"",layout:"sizes, prev, pager, next"},null,n)),s(`<div class="s1-side" data-v-14fe9681><h4 class="s1-side-title" data-v-14fe9681>${ssrInterpolate(unref(p)("flash.recommended"))}</h4><div class="s1-side-list" data-v-14fe9681><!--[-->`),ssrRenderList(unref(A),(a,g)=>{s(ssrRenderComponent(h,{key:g,class:"s1-side-item",to:unref(T)(`/academy/${a.type}/${a.id}`)},{default:withCtx((w,c,N,i$1)=>{if(c)c(`<h5 class="s1-side-item-title clip-2" data-v-14fe9681${i$1}>${ssrInterpolate(a.title)}</h5><p class="s1-side-item-desc clip-2" data-v-14fe9681${i$1}>${("lazyLoadHtmlImages"in t?t.lazyLoadHtmlImages:unref(i))(a.synopsis?.replace?.(/<[^>]*>/g,""))??""}</p><div class="s1-side-item-date" data-v-14fe9681${i$1}>${ssrInterpolate(unref(j$1)(a.publishTs).format("YYYY-MM-DD"))}</div>`);else return [createVNode("h5",{class:"s1-side-item-title clip-2"},toDisplayString(a.title),1),createVNode("p",{class:"s1-side-item-desc clip-2",innerHTML:("lazyLoadHtmlImages"in t?t.lazyLoadHtmlImages:unref(i))(a.synopsis?.replace?.(/<[^>]*>/g,""))},null,8,["innerHTML"]),createVNode("div",{class:"s1-side-item-date"},toDisplayString(unref(j$1)(a.publishTs).format("YYYY-MM-DD")),1)]}),_:2},n));}),s("<!--]--></div></div></div></div></section></main>");}}}),j=M.setup;M.setup=(D,l)=>{const d=useSSRContext();return (d.modules||(d.modules=new Set)).add("components/mobile/flash.vue"),j?j(D,l):void 0};var ca=Object.assign(ro(M,[["__scopeId","data-v-14fe9681"]]),{__name:"MobileFlash"});

export { ca as default };
//# sourceMappingURL=flash.CawyltlT.mjs.map

import { r as ro, H as He, W as Wa, i as ie, w as we, e as Wt, F as Fe } from '../virtual/entry.mjs';
import { n as ne } from './pagination.C06-v8Bn.mjs';
import { i } from './lazyLoadHtmlImages.C0Flth_Z.mjs';
import { V } from './web.MDlOjroz.mjs';
import { defineComponent, ref, withAsyncContext, mergeProps, unref, withCtx, createVNode, toDisplayString, isRef, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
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

var $=defineComponent({__name:"flash",__ssrInlineRender:true,async setup(w){let s,i$1;const b=ref(20),{t:r,locale:C}=He(),H=Wa(),g=ie(),c=ref(Number(g.query.page)||1),d=ref(Number(g.query.pageSize)||6),{data:M}=([s,i$1]=withAsyncContext(async()=>we(`${g.fullPath}`,async()=>{const l={pageSize:d.value,pageNum:c.value},t=await V(l,{title:"",typeId:"2"}),m=(t?.data?.records||[]).map(({id:y,type:f,typeId:_,title:h,synopsis:a,publishTs:z,image:x})=>({id:y,type:f,typeId:_,title:h,synopsis:a,publishTs:z,image:x}));return b.value=t?.data?.total||0,m},{watch:[c,d,C]})),s=await s,i$1(),s);return (l,t,m,y)=>{const f=Wt,_=Fe,h=ne;t(`<main${ssrRenderAttrs(mergeProps({class:"flash"},y))} data-v-fe8fa281><section class="s1" data-v-fe8fa281><div class="s1-container w1200" data-v-fe8fa281><div class="s1-head" data-v-fe8fa281>`),t(ssrRenderComponent(f,{alt:unref(r)("alt.macro"),loading:"lazy",decoding:"async",src:"https://jyweb.hdbtkj.com/web/macro/flash-icon.webp"},null,m)),t(`<h1 class="s1-title" data-v-fe8fa281>${ssrInterpolate(unref(r)("flash.title"))}</h1></div><div class="s1-desc" data-v-fe8fa281>${ssrInterpolate(unref(r)("flash.description"))}</div><div class="s1-content" data-v-fe8fa281><div class="s1-list" data-v-fe8fa281><!--[-->`),ssrRenderList(unref(M),(a,z)=>{t(ssrRenderComponent(_,{key:z,class:"s1-item",to:unref(H)(`/market/flash/${a.id}`)},{default:withCtx((x,p,D,n)=>{if(p)p(`<div class="s1-item-img" data-v-fe8fa281${n}>`),p(ssrRenderComponent(f,{alt:unref(r)("alt.macro"),loading:"lazy",decoding:"async",src:a.img||a.image},null,D,n)),p(`</div><div class="s1-item-text" data-v-fe8fa281${n}><h4 class="s1-item-title" data-v-fe8fa281${n}>${ssrInterpolate(a.title)}</h4><p class="s1-item-desc clip-2" data-v-fe8fa281${n}>${("lazyLoadHtmlImages"in l?l.lazyLoadHtmlImages:unref(i))(a.synopsis?.replace?.(/<[^>]*>/g,""))??""}</p><div class="s1-item-date" data-v-fe8fa281${n}>${ssrInterpolate(unref(j)(a.publishTs).format("YYYY-MM-DD"))}</div></div>`);else return [createVNode("div",{class:"s1-item-img"},[createVNode(f,{alt:unref(r)("alt.macro"),loading:"lazy",decoding:"async",src:a.img||a.image},null,8,["alt","src"])]),createVNode("div",{class:"s1-item-text"},[createVNode("h4",{class:"s1-item-title"},toDisplayString(a.title),1),createVNode("p",{class:"s1-item-desc clip-2",innerHTML:("lazyLoadHtmlImages"in l?l.lazyLoadHtmlImages:unref(i))(a.synopsis?.replace?.(/<[^>]*>/g,""))},null,8,["innerHTML"]),createVNode("div",{class:"s1-item-date"},toDisplayString(unref(j)(a.publishTs).format("YYYY-MM-DD")),1)])]}),_:2},m));}),t("<!--]--></div></div>"),t(ssrRenderComponent(h,{"current-page":unref(c),"onUpdate:currentPage":a=>isRef(c)?c.value=a:null,"page-size":unref(d),"onUpdate:pageSize":a=>isRef(d)?d.value=a:null,"page-sizes":[6,9,12,24,48],total:unref(b)||0,background:"",layout:"sizes, prev, pager, next"},null,m)),t("</div></section></main>");}}}),k=$.setup;$.setup=(w,s)=>{const i=useSSRContext();return (i.modules||(i.modules=new Set)).add("components/pc/flash.vue"),k?k(w,s):void 0};var ra=Object.assign(ro($,[["__scopeId","data-v-fe8fa281"]]),{__name:"PcFlash"});

export { ra as default };
//# sourceMappingURL=flash.KGJMY-ov.mjs.map

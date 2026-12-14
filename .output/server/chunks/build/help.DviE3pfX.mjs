import { r as ro, H as He, ax as g$1, W as Wa, w as we, F as Fe } from '../virtual/entry.mjs';
import { I } from './svgIcon.Q9kkkO99.mjs';
import { s } from './useDebounceFn.CcfIvx8K.mjs';
import { i } from './lazyLoadHtmlImages.C0Flth_Z.mjs';
import { E, z as z$1 } from './web.MDlOjroz.mjs';
import { defineComponent, ref, withAsyncContext, watch, reactive, mergeProps, unref, withCtx, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderAttr, ssrRenderList, ssrRenderComponent } from 'vue/server-renderer';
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

var g=defineComponent({__name:"help",__ssrInlineRender:true,async setup(f){let s$1,o;const{locale:d,t:a}=He();g$1();const A=Wa(),v=ref(),_=ref(null),r=ref(false),p=ref([]),y=ref(0),P=ref();s(async()=>{if(!v.value){r.value=false;return}const i=await E({title:v.value});P.value=v.value,p.value=i?.rows||[],y.value=i?.total||0,r.value=true;},1e3);const{data:q}=([s$1,o]=withAsyncContext(async()=>we(`faq-type-${d.value}`,async()=>(await z$1())?.data||[],{watch:[d],default:()=>[]})),s$1=await s$1,o(),s$1),{data:T}=([s$1,o]=withAsyncContext(async()=>we(`help-${d.value}`,async()=>(await E({pageSize:5,pageNum:1}))?.rows||[],{watch:[d]})),s$1=await s$1,o(),s$1);function $(i){_.value&&!_.value.contains(i.target)&&(r.value=false);}watch(r,i=>{i?(void 0).addEventListener("click",$,true):(void 0).removeEventListener("click",$,true);});const b=reactive([{title:a("helpPage.categories.download"),icon:"help1"},{title:a("helpPage.categories.account"),icon:"help2"},{title:a("helpPage.categories.deposit"),icon:"help3"},{title:a("helpPage.categories.trading"),icon:"help4"},{title:a("helpPage.categories.promo"),icon:"help5"},{title:a("helpPage.categories.other"),icon:"help6"}]);return (i$1,t,D,H)=>{const N=Fe,w=I;t(`<main${ssrRenderAttrs(mergeProps({class:"help"},H))} data-v-046e5c03><section class="help-1" data-v-046e5c03><div class="help-1-container w375" data-v-046e5c03><div class="help-1-banner" data-v-046e5c03><h1 class="banner-title" data-v-046e5c03>${ssrInterpolate(unref(a)("helpPage.title"))}</h1><div class="banner-subtitle" data-v-046e5c03>${ssrInterpolate(unref(a)("helpPage.subtitle"))}</div></div><div class="help-1-search" data-v-046e5c03><input${ssrRenderAttr("value",unref(v))} type="text"${ssrRenderAttr("placeholder",unref(a)("helpPage.searchPlaceholder"))} data-v-046e5c03><button data-v-046e5c03>${ssrInterpolate(unref(a)("helpPage.search"))}</button>`),unref(r)?(t('<div class="search-box" data-v-046e5c03>'),unref(p).length?(t('<div class="search-list-box" data-v-046e5c03><div class="search-list" data-v-046e5c03><!--[-->'),ssrRenderList(unref(p),l=>{t(`<div class="search-item" data-v-046e5c03>${ssrInterpolate(l.title)}<span data-v-046e5c03>${ssrInterpolate(l.name)}</span></div>`);}),t("<!--]--></div></div>")):t(`<div class="search-null" data-v-046e5c03>${ssrInterpolate(unref(a)("helpPage.noSearch",{empty:unref(P)}))}</div>`),t(`<div class="search-tips" data-v-046e5c03>${ssrInterpolate(unref(a)("helpPage.total",{total:unref(y)}))}</div></div>`)):t("<!---->"),t('</div><div class="help-1-tags" data-v-046e5c03><!--[-->'),ssrRenderList(unref(q),(l,h)=>{t(ssrRenderComponent(N,{key:l.id,to:unref(A)(`/help/${l.id}`),class:"help-1-tag"},{default:withCtx((te,m,E,x)=>{if(m)m(ssrRenderComponent(w,{name:unref(b)[h].icon,size:"30rem"},null,E,x)),m(`<h4 class="help-1-tag-title" data-v-046e5c03${x}>${ssrInterpolate(l.name)}</h4>`);else return [createVNode(w,{name:unref(b)[h].icon,size:"30rem"},null,8,["name"]),createVNode("h4",{class:"help-1-tag-title"},toDisplayString(l.name),1)]}),_:2},D));}),t(`<!--]--></div><h2 class="h2" data-v-046e5c03>${ssrInterpolate(unref(a)("helpPage.faqTitle"))}</h2><div class="help-1-list" data-v-046e5c03><!--[-->`),ssrRenderList(unref(T),(l,h)=>{t(`<div class="help-1-item" data-v-046e5c03><h4 class="help-1-item-title" data-v-046e5c03>${ssrInterpolate(l.title||" ")}</h4><div class="help-1-item-desc" data-v-046e5c03><p data-v-046e5c03>${("lazyLoadHtmlImages"in i$1?i$1.lazyLoadHtmlImages:unref(i))(l.content?.replace?.(/<[^>]*>/g,""))??""}</p></div><button class="help-1-item-btn" data-v-046e5c03></button></div>`);}),t("<!--]--></div></div></section></main>");}}}),z=g.setup;g.setup=(f,s)=>{const o=useSSRContext();return (o.modules||(o.modules=new Set)).add("components/mobile/help.vue"),z?z(f,s):void 0};var me=Object.assign(ro(g,[["__scopeId","data-v-046e5c03"]]),{__name:"MobileHelp"});

export { me as default };
//# sourceMappingURL=help.DviE3pfX.mjs.map

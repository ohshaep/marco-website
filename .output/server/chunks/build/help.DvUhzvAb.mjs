import { r as ro, H as He, ax as g, W as Wa, w as we, F as Fe } from '../virtual/entry.mjs';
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

var u=defineComponent({__name:"help",__ssrInlineRender:true,async setup(g$1){let s$1,d;const{locale:r,t}=He();g();const A=Wa(),v=ref(),f=ref(null),o=ref(false),p=ref([]),_=ref(0),y=ref();s(async()=>{if(!v.value){o.value=false;return}const i=await E({title:v.value});y.value=v.value,p.value=i?.rows||[],_.value=i?.total||0,o.value=true;},1e3);const{data:q}=([s$1,d]=withAsyncContext(async()=>we(`faq-type-${r.value}`,async()=>(await z$1())?.data||[],{watch:[r],default:()=>[]})),s$1=await s$1,d(),s$1),{data:T}=([s$1,d]=withAsyncContext(async()=>we(`help-${r.value}`,async()=>(await E({pageSize:5,pageNum:1}))?.rows||[],{watch:[r]})),s$1=await s$1,d(),s$1);function P(i){f.value&&!f.value.contains(i.target)&&(o.value=false);}watch(o,i=>{i?(void 0).addEventListener("click",P,true):(void 0).removeEventListener("click",P,true);});const $=reactive([{title:t("helpPage.categories.download"),icon:"help1"},{title:t("helpPage.categories.account"),icon:"help2"},{title:t("helpPage.categories.deposit"),icon:"help3"},{title:t("helpPage.categories.trading"),icon:"help4"},{title:t("helpPage.categories.promo"),icon:"help5"},{title:t("helpPage.categories.other"),icon:"help6"}]);return (i$1,a,D,H)=>{const N=Fe,w=I;a(`<main${ssrRenderAttrs(mergeProps({class:"help"},H))} data-v-2bb7e0dc><section class="help-1" data-v-2bb7e0dc><div class="help-1-container w1200" data-v-2bb7e0dc><h1 class="banner-title" data-v-2bb7e0dc>${ssrInterpolate(unref(t)("helpPage.title"))}</h1><div class="banner-subtitle mt-80" data-v-2bb7e0dc>${ssrInterpolate(unref(t)("helpPage.subtitle"))}</div><div class="help-1-search" data-v-2bb7e0dc><div class="help-1-input" data-v-2bb7e0dc><input${ssrRenderAttr("value",unref(v))} type="text"${ssrRenderAttr("placeholder",unref(t)("helpPage.searchPlaceholder"))} data-v-2bb7e0dc>`),unref(o)?(a('<div class="search-box" data-v-2bb7e0dc>'),unref(p).length?(a('<div class="search-list-box" data-v-2bb7e0dc><div class="search-list" data-v-2bb7e0dc><!--[-->'),ssrRenderList(unref(p),l=>{a(`<div class="search-item" data-v-2bb7e0dc>${ssrInterpolate(l.title)}<span data-v-2bb7e0dc>${ssrInterpolate(l.name)}</span></div>`);}),a("<!--]--></div></div>")):a(`<div class="search-null" data-v-2bb7e0dc>${ssrInterpolate(unref(t)("helpPage.noSearch",{empty:unref(y)}))}</div>`),a(`<div class="search-tips" data-v-2bb7e0dc>${ssrInterpolate(unref(t)("helpPage.total",{total:unref(_)}))}</div></div>`)):a("<!---->"),a(`</div><button data-v-2bb7e0dc>${ssrInterpolate(unref(t)("helpPage.search"))}</button></div><div class="help-1-tags" data-v-2bb7e0dc><!--[-->`),ssrRenderList(unref(q),(l,b)=>{a(ssrRenderComponent(N,{key:l.id,to:unref(A)(`/help/${l.id}`),class:"help-1-tag"},{default:withCtx((ae,h,E,x)=>{if(h)h(ssrRenderComponent(w,{name:unref($)[b].icon,size:"62rem"},null,E,x)),h(`<h4 class="help-1-tag-title" data-v-2bb7e0dc${x}>${ssrInterpolate(l.name)}</h4>`);else return [createVNode(w,{name:unref($)[b].icon,size:"62rem"},null,8,["name"]),createVNode("h4",{class:"help-1-tag-title"},toDisplayString(l.name),1)]}),_:2},D));}),a(`<!--]--></div><h2 class="h2" data-v-2bb7e0dc>${ssrInterpolate(unref(t)("helpPage.faqTitle"))}</h2><div class="help-1-list" data-v-2bb7e0dc><!--[-->`),ssrRenderList(unref(T),(l,b)=>{a(`<div class="help-1-item" data-v-2bb7e0dc><h4 class="help-1-item-title" data-v-2bb7e0dc>${ssrInterpolate(l.title||" ")}</h4><div class="help-1-item-desc" data-v-2bb7e0dc><p data-v-2bb7e0dc>${("lazyLoadHtmlImages"in i$1?i$1.lazyLoadHtmlImages:unref(i))(l.content?.replace?.(/<[^>]*>/g,""))??""}</p></div><button class="help-1-item-btn" data-v-2bb7e0dc></button></div>`);}),a("<!--]--></div></div></section></main>");}}}),z=u.setup;u.setup=(g,s)=>{const d=useSSRContext();return (d.modules||(d.modules=new Set)).add("components/pc/help.vue"),z?z(g,s):void 0};var he=Object.assign(ro(u,[["__scopeId","data-v-2bb7e0dc"]]),{__name:"PcHelp"});

export { he as default };
//# sourceMappingURL=help.DvUhzvAb.mjs.map

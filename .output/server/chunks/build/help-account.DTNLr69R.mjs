import { r as ro, H as He, W as Wa, i as ie, w as we, at as I, F as Fe } from '../virtual/entry.mjs';
import { I as I$1 } from './svgIcon.Q9kkkO99.mjs';
import { i } from './lazyLoadHtmlImages.C0Flth_Z.mjs';
import { z, E } from './web.MDlOjroz.mjs';
import { defineComponent, ref, withAsyncContext, mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';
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

var $=defineComponent({__name:"help-account",__ssrInlineRender:true,props:{navList:{type:Array,required:false,default:()=>[{titleKey:"helpAccount.breadcrumb.academy",path:"/help"},{titleKey:"helpAccount.breadcrumb.account",path:"#"}]}},async setup(p){let c,l;const w=p,{locale:d,t:o}=He(),k=Wa(),m=ie(),r=ref(Number(m.params.category)||11),A=ref(m.query.title),f=ref(m.query.title),{data:I$2}=([c,l]=withAsyncContext(async()=>we(`faq-type-${d.value}`,async()=>(await z())?.data||[],{watch:[d],default:()=>[]})),c=await c,l(),c);if(!I$2.value.some(s=>s.id===r.value))throw I({statusCode:404,statusMessage:"Page Not Found",fatal:true});const{data:L}=([c,l]=withAsyncContext(async()=>we(`pc-faq-list-${r.value}-${A.value}-${d.value}`,async()=>{const s=await E({...r.value>0?{typeId:r.value}:{},...f.value?{title:f.value}:{}});return {rows:(s?.rows||[]).map(({id:t,title:i,content:y})=>({id:t,title:i,content:y})),total:s?.total||0}},{default:()=>({rows:[],total:0}),watch:[d,r,f]})),c=await c,l(),c);function H(s){const t=s.target.closest(".account-1-item");t&&t.classList.toggle("active");}return (s,t,i$1,y)=>{const q=Fe,x=I$1;t(`<main${ssrRenderAttrs(mergeProps({class:"account"},y))} data-v-3222ab01><section class="account-1" data-v-3222ab01><div class="account-1-content w1200" data-v-3222ab01><div class="account-tags" data-v-3222ab01><!--[-->`),ssrRenderList(unref(I$2),a=>{t(ssrRenderComponent(q,{key:a.id,class:["account-tag",{active:a.id===unref(r)}],to:unref(k)(`/help/${a.id}`)},{default:withCtx((u,b,g,T)=>{if(b)b(`${ssrInterpolate(a.name)}`);else return [createTextVNode(toDisplayString(a.name),1)]}),_:2},i$1));}),t('<!--]--></div><div class="nav-bars" data-v-3222ab01><!--[-->'),ssrRenderList(w.navList,(a,u)=>{t("<!--[-->"),u!==w.navList.length-1?t(ssrRenderComponent(q,{class:"nav-bar",to:a.path},{default:withCtx((b,g,T,Y)=>{if(g)g(`${ssrInterpolate(a.titleKey?unref(o)(a.titleKey):a.title)}`);else return [createTextVNode(toDisplayString(a.titleKey?unref(o)(a.titleKey):a.title),1)]}),_:2},i$1)):t(`<span data-v-3222ab01>${ssrInterpolate(a.titleKey?unref(o)(a.titleKey):a.title)}</span>`),t("<!--]-->");}),t('<!--]--></div><div class="account-1-top" data-v-3222ab01>'),t(ssrRenderComponent(x,{name:"help2",size:"62rem"},null,i$1)),t(`<div class="account-1-top-text" data-v-3222ab01><h1 class="account-1-title" data-v-3222ab01>${ssrInterpolate(unref(o)("helpAccount.title"))}</h1><div class="account-1-desc" data-v-3222ab01>${ssrInterpolate(unref(o)("helpAccount.description"))}</div></div></div><div class="account-1-search" data-v-3222ab01><input${ssrRenderAttr("value",unref(A))} type="text"${ssrRenderAttr("placeholder",unref(o)("helpAccount.searchPlaceholder"))} data-v-3222ab01><button data-v-3222ab01>${ssrInterpolate(unref(o)("helpAccount.search"))}</button></div><div class="account-1-list-num" data-v-3222ab01>${ssrInterpolate(unref(o)("helpAccount.faqCount",{count:unref(L).total}))}</div><div class="account-1-list" data-v-3222ab01><!--[-->`),ssrRenderList(unref(L).rows,a=>{t(`<div class="account-1-item" data-v-3222ab01><h4 class="account-1-item-title" data-v-3222ab01>${ssrInterpolate(a.title)}</h4><div class="account-1-item-desc" data-v-3222ab01><p data-v-3222ab01>${("lazyLoadHtmlImages"in s?s.lazyLoadHtmlImages:unref(i))(a.content?.replace?.(/<[^>]*>/g,""))??""}</p></div>`),t(ssrRenderComponent(x,{class:"icon",name:"right-arrow",size:"32rem",onClick:u=>H(u)},null,i$1)),t("</div>");}),t("<!--]--></div></div></section></main>");}}}),S=$.setup;$.setup=(p,c)=>{const l=useSSRContext();return (l.modules||(l.modules=new Set)).add("components/pc/help-account.vue"),S?S(p,c):void 0};var it=Object.assign(ro($,[["__scopeId","data-v-3222ab01"]]),{__name:"PcHelpAccount"});

export { it as default };
//# sourceMappingURL=help-account.DTNLr69R.mjs.map

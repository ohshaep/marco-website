import { r as ro, H as He, W as Wa, i as ie, w as we, at as I, F as Fe } from '../virtual/entry.mjs';
import { I as I$1 } from './svgIcon.Q9kkkO99.mjs';
import { i } from './lazyLoadHtmlImages.C0Flth_Z.mjs';
import { z, E } from './web.MDlOjroz.mjs';
import { defineComponent, ref, withAsyncContext, mergeProps, withCtx, unref, createTextVNode, toDisplayString, useSSRContext } from 'vue';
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

var $=defineComponent({__name:"help-account",__ssrInlineRender:true,props:{navList:{type:Array,required:false,default:()=>[{titleKey:"helpAccount.breadcrumb.academy",path:"/help"},{titleKey:"helpAccount.breadcrumb.account",path:"#"}]}},async setup(p){let c,l;const w=p,{locale:d,t:o}=He(),k=Wa(),m=ie(),r=ref(Number(m.params.category)||11),A=ref(m.query.title),f=ref(m.query.title),{data:I$2}=([c,l]=withAsyncContext(async()=>we(`faq-type-${d.value}`,async()=>(await z())?.data||[],{watch:[d],default:()=>[]})),c=await c,l(),c);if(!I$2.value.some(s=>s.id===r.value))throw I({statusCode:404,statusMessage:"Page Not Found",fatal:true});const{data:L}=([c,l]=withAsyncContext(async()=>we(`pc-faq-list-${r.value}-${A.value}-${d.value}`,async()=>{const s=await E({...r.value>0?{typeId:r.value}:{},...f.value?{title:f.value}:{}});return {rows:(s?.rows||[]).map(({id:t,title:i,content:b})=>({id:t,title:i,content:b})),total:s?.total||0}},{default:()=>({rows:[],total:0}),watch:[d,r,f]})),c=await c,l(),c);function H(s){const t=s.target.closest(".account-1-item");t&&t.classList.toggle("active");}return (s,t,i$1,b)=>{const q=Fe,x=I$1;t(`<main${ssrRenderAttrs(mergeProps({class:"account"},b))} data-v-24b854a1><section class="account-1" data-v-24b854a1><div class="account-1-content w375" data-v-24b854a1><div class="nav-bars" data-v-24b854a1><!--[-->`),ssrRenderList(w.navList,(e,u)=>{t("<!--[-->"),u!==w.navList.length-1?t(ssrRenderComponent(q,{class:"nav-bar",to:e.path},{default:withCtx((y,g,T,Y)=>{if(g)g(`${ssrInterpolate(unref(o)(e.titleKey))}`);else return [createTextVNode(toDisplayString(unref(o)(e.titleKey)),1)]}),_:2},i$1)):t(`<span data-v-24b854a1>${ssrInterpolate(unref(o)(e.titleKey))}</span>`),t("<!--]-->");}),t('<!--]--></div><div class="account-1-top" data-v-24b854a1>'),t(ssrRenderComponent(x,{name:"help2",size:"40rem"},null,i$1)),t(`<div class="account-1-top-text" data-v-24b854a1><h1 class="account-1-title" data-v-24b854a1>${ssrInterpolate(unref(o)("helpAccount.title"))}</h1><div class="account-1-desc" data-v-24b854a1>${ssrInterpolate(unref(o)("helpAccount.description"))}</div></div></div><div class="account-1-search" data-v-24b854a1><input${ssrRenderAttr("value",unref(A))} type="text"${ssrRenderAttr("placeholder",unref(o)("helpAccount.searchPlaceholder"))} data-v-24b854a1><button data-v-24b854a1>${ssrInterpolate(unref(o)("helpAccount.search"))}</button></div><div class="account-tags" data-v-24b854a1><!--[-->`),ssrRenderList(unref(I$2),e=>{t(ssrRenderComponent(q,{key:e.id,class:["account-tag",{active:e.id===unref(r)}],to:unref(k)(`/help/${e.id}`)},{default:withCtx((u,y,g,T)=>{if(y)y(`${ssrInterpolate(e.name)}`);else return [createTextVNode(toDisplayString(e.name),1)]}),_:2},i$1));}),t(`<!--]--></div><div class="account-1-list-num" data-v-24b854a1>${ssrInterpolate(unref(o)("helpAccount.faqCount",{count:unref(L).total}))}</div><div class="account-1-list" data-v-24b854a1><!--[-->`),ssrRenderList(unref(L).rows,e=>{t(`<div class="account-1-item" data-v-24b854a1><h4 class="account-1-item-title" data-v-24b854a1>${ssrInterpolate(e.title)}</h4><div class="account-1-item-desc" data-v-24b854a1><p data-v-24b854a1>${("lazyLoadHtmlImages"in s?s.lazyLoadHtmlImages:unref(i))(e.content?.replace?.(/<[^>]*>/g,""))??""}</p></div>`),t(ssrRenderComponent(x,{class:"icon",name:"right-arrow",size:"14rem",onClick:u=>H(u)},null,i$1)),t("</div>");}),t("<!--]--></div></div></section></main>");}}}),S=$.setup;$.setup=(p,c)=>{const l=useSSRContext();return (l.modules||(l.modules=new Set)).add("components/mobile/help-account.vue"),S?S(p,c):void 0};var it=Object.assign(ro($,[["__scopeId","data-v-24b854a1"]]),{__name:"MobileHelpAccount"});

export { it as default };
//# sourceMappingURL=help-account.ZzHjdAO1.mjs.map

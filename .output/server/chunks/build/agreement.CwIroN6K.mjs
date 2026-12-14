import { r as ro, W as Wa, H as He, i as ie, w as we, at as I, F as Fe } from '../virtual/entry.mjs';
import { J } from './web.MDlOjroz.mjs';
import { defineComponent, reactive, computed, withAsyncContext, mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList, ssrRenderComponent } from 'vue/server-renderer';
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

var i=defineComponent({__name:"agreement",__ssrInlineRender:true,async setup(m){let a,r;const v=Wa(),{locale:g,t:s}=He(),f=reactive([{titleKey:"agreement.tabs.user",code:1},{titleKey:"agreement.tabs.privacy",code:2},{titleKey:"agreement.tabs.risk",code:3},{titleKey:"agreement.tabs.product",code:4}]),l=ie(),d=computed(()=>Number(l.params.code)||""),{data:o,error:y}=([a,r]=withAsyncContext(async()=>we(`${l.fullPath}`,async()=>(await J(d.value))?.data,{watch:[g,d]})),a=await a,r(),a);if(!o.value||y.value)throw I({statusCode:404,statusMessage:"Page Not Found",fatal:true});return (O,c,$,x)=>{const h=Fe;c(`<main${ssrRenderAttrs(mergeProps({class:"agreement"},x))} data-v-1036d952><section class="s1" data-v-1036d952><div class="s1-container w1200" data-v-1036d952><h1 class="banner-title" data-v-1036d952>${ssrInterpolate(unref(s)("agreement.title"))}</h1><p class="s1-desc" data-v-1036d952>${ssrInterpolate(unref(s)("agreement.description"))}</p><div class="s1-tags" data-v-1036d952><!--[-->`),ssrRenderList(unref(f),n=>{c(ssrRenderComponent(h,{key:n.code,class:["s1-tag",{active:n.code===unref(d)}],to:unref(v)(`/about/agreement/${n.code}`)},{default:withCtx((V,p,q,z)=>{if(p)p(`${ssrInterpolate(unref(s)(n.titleKey))}`);else return [createTextVNode(toDisplayString(unref(s)(n.titleKey)),1)]}),_:2},$));}),c(`<!--]--></div><h3 class="s1-title" data-v-1036d952>${ssrInterpolate(unref(o).title)}</h3><p class="s1-date" data-v-1036d952>${ssrInterpolate(unref(s)("agreement.updatedAt"))}${ssrInterpolate(unref(j)(unref(o).updateTs).format("YYYY-MM-DD HH:mm"))} | ${ssrInterpolate(unref(s)("agreement.effectiveAt"))}${ssrInterpolate(unref(j)(unref(o).createTs).format("YYYY-MM-DD HH:mm"))}</p><div class="s1-content" data-v-1036d952>${unref(o).value??""}</div></div></section></main>`);}}}),_=i.setup;i.setup=(m,a)=>{const r=useSSRContext();return (r.modules||(r.modules=new Set)).add("components/pc/agreement.vue"),_?_(m,a):void 0};var te=Object.assign(ro(i,[["__scopeId","data-v-1036d952"]]),{__name:"PcAgreement"});

export { te as default };
//# sourceMappingURL=agreement.CwIroN6K.mjs.map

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

var c=defineComponent({__name:"agreement",__ssrInlineRender:true,async setup(i){let s,r;const _=Wa(),{locale:v,t}=He(),g=reactive([{title:t("agreement.tabs.user"),code:1},{title:t("agreement.tabs.privacy"),code:2},{title:t("agreement.tabs.risk"),code:3},{title:t("agreement.tabs.product"),code:4}]),m=ie(),f=computed(()=>Number(m.params.code)||""),{data:o,error:$}=([s,r]=withAsyncContext(async()=>we(`${m.fullPath}`,async()=>(await J(f)).data,{watch:[v]})),s=await s,r(),s);if(!o.value||$.value)throw I({statusCode:404,statusMessage:"Page Not Found",fatal:true});return (V,d,x,b)=>{const y=Fe;d(`<main${ssrRenderAttrs(mergeProps({class:"agreement"},b))} data-v-28fdfaee><section class="s1" data-v-28fdfaee><div class="s1-container" data-v-28fdfaee><h1 class="banner-title" data-v-28fdfaee>${ssrInterpolate(unref(t)("agreement.title"))}</h1><p class="s1-desc" data-v-28fdfaee>${ssrInterpolate(unref(t)("agreement.description"))}</p><div class="s1-tags" data-v-28fdfaee><!--[-->`),ssrRenderList(unref(g),n=>{d(ssrRenderComponent(y,{key:n.code,class:["s1-tag",{active:n.code===unref(f)}],to:unref(_)(`/about/agreement/${n.code}`)},{default:withCtx((q,l,z,B)=>{if(l)l(`${ssrInterpolate(n.title)}`);else return [createTextVNode(toDisplayString(n.title),1)]}),_:2},x));}),d(`<!--]--></div><div class="w375" data-v-28fdfaee><h3 class="s1-title" data-v-28fdfaee>${ssrInterpolate(unref(o).title)}</h3><p class="s1-date" data-v-28fdfaee>${ssrInterpolate(unref(t)("agreement.updatedAt"))}${ssrInterpolate(unref(j)(unref(o).updateTs).format("YYYY-MM-DD HH:mm"))} | ${ssrInterpolate(unref(t)("agreement.effectiveAt"))}${ssrInterpolate(unref(j)(unref(o).createTs).format("YYYY-MM-DD HH:mm"))}</p><div class="s1-content" data-v-28fdfaee>${unref(o).value??""}</div></div></div></section></main>`);}}}),u=c.setup;c.setup=(i,s)=>{const r=useSSRContext();return (r.modules||(r.modules=new Set)).add("components/mobile/agreement.vue"),u?u(i,s):void 0};var te=Object.assign(ro(c,[["__scopeId","data-v-28fdfaee"]]),{__name:"MobileAgreement"});

export { te as default };
//# sourceMappingURL=agreement.YgaBMFTm.mjs.map

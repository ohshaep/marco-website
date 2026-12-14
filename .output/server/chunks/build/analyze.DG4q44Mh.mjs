import { r as ro, H as He, i as ie, w as we, e as Wt, F as Fe } from '../virtual/entry.mjs';
import { n as ne } from './pagination.C06-v8Bn.mjs';
import { o } from './useRegister.WZi81elc.mjs';
import { K, Q } from './web.MDlOjroz.mjs';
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

var g=defineComponent({__name:"analyze",__ssrInlineRender:true,async setup(z){let l,n;const {t:s,locale:_}=He(),f=ie();o();const $=ref(20),o$1=ref(Number(f.query.page)||1),d=ref(Number(f.query.pageSize)||6),{data:Y}=([l,n]=withAsyncContext(async()=>we(`${f.fullPath}-1`,async()=>{const u={pageNum:o$1.value,pageSize:d.value},e=await K(u);return $.value=e?.total||20,e.rows||[]},{watch:[_]})),l=await l,n(),l),{data:c}=([l,n]=withAsyncContext(async()=>we("analyze-name",async()=>(await Q()).data||{name:"",tags:"",intro:""},{watch:[_]})),l=await l,n(),l);return (u,e,r,k)=>{const h=Wt,A=Fe,D=ne;e(`<main${ssrRenderAttrs(mergeProps({class:"analyze"},k))} data-v-2996fa83><section class="s1" data-v-2996fa83><div class="s1-container w1200" data-v-2996fa83><div class="s1-head" data-v-2996fa83>`),e(ssrRenderComponent(h,{alt:unref(s)("alt.macro"),loading:"lazy",decoding:"async",src:"https://jyweb.hdbtkj.com/web/macro/analyze-s1-icon.webp"},null,r)),e(`<h1 class="s1-title" data-v-2996fa83>${ssrInterpolate(unref(s)("analyze.title"))}</h1></div><p class="s1-desc" data-v-2996fa83>${ssrInterpolate(unref(s)("analyze.description"))}</p><div class="s1-person" data-v-2996fa83>`),e(ssrRenderComponent(h,{alt:unref(s)("alt.macro"),loading:"lazy",decoding:"async",src:unref(c).image},null,r)),e(`<div class="s1-person-detail" data-v-2996fa83><h4 class="s1-person-title" data-v-2996fa83>${ssrInterpolate(unref(c).name)}</h4><div class="s1-person-job" data-v-2996fa83>${ssrInterpolate(unref(c).tags)}</div><p class="s1-person-desc" data-v-2996fa83>${ssrInterpolate(unref(c).intro)}</p></div></div><div class="s1-time-list" data-v-2996fa83><div class="s1-time-item" data-v-2996fa83><h4 class="s1-time-item-title" data-v-2996fa83>${ssrInterpolate(unref(s)("analyze.stats.experience.value"))}</h4><p class="s1-time-item-desc" data-v-2996fa83>${ssrInterpolate(unref(s)("analyze.stats.experience.label"))}</p></div><div class="s1-time-item" data-v-2996fa83><h4 class="s1-time-item-title" data-v-2996fa83>${ssrInterpolate(unref(s)("analyze.stats.subscribers.value"))}</h4><p class="s1-time-item-desc" data-v-2996fa83>${ssrInterpolate(unref(s)("analyze.stats.subscribers.label"))}</p></div><div class="s1-time-item" data-v-2996fa83><h4 class="s1-time-item-title" data-v-2996fa83>${ssrInterpolate(unref(s)("analyze.stats.reports.value"))}</h4><p class="s1-time-item-desc" data-v-2996fa83>${ssrInterpolate(unref(s)("analyze.stats.reports.label"))}</p></div></div><h6 class="s1-list-title" data-v-2996fa83>${ssrInterpolate(unref(s)("analyze.dailyColumn"))}</h6><div class="s1-list" data-v-2996fa83><!--[-->`),ssrRenderList(unref(Y),i=>{e(ssrRenderComponent(A,{key:i.id,to:u.$localePath(`/market/${i.id}`),class:"s1-item"},{default:withCtx((K,w,Q,m)=>{if(w)w(`<div class="s1-item-head" data-v-2996fa83${m}><h4 class="s1-item-title" data-v-2996fa83${m}>${ssrInterpolate(i.title)}</h4><div class="s1-item-date" data-v-2996fa83${m}>${ssrInterpolate(unref(j)(i.publishTs).format("YYYY-MM-DD HH:mm"))}</div></div><p class="s1-item-desc clip-1" data-v-2996fa83${m}>${ssrInterpolate(i.description)}</p>`);else return [createVNode("div",{class:"s1-item-head"},[createVNode("h4",{class:"s1-item-title"},toDisplayString(i.title),1),createVNode("div",{class:"s1-item-date"},toDisplayString(unref(j)(i.publishTs).format("YYYY-MM-DD HH:mm")),1)]),createVNode("p",{class:"s1-item-desc clip-1"},toDisplayString(i.description),1)]}),_:2},r));}),e(`<!--]--></div><p class="s1-list-info" data-v-2996fa83>${ssrInterpolate(unref(s)("analyze.disclaimer"))}</p>`),e(ssrRenderComponent(D,{"current-page":unref(o$1),"onUpdate:currentPage":i=>isRef(o$1)?o$1.value=i:null,"page-size":unref(d),"onUpdate:pageSize":i=>isRef(d)?d.value=i:null,"page-sizes":[6,9,12,24,48],total:unref($)||0,background:"",layout:"sizes, prev, pager, next"},null,r)),e(`<div class="s1-bottom" data-v-2996fa83><div class="s1-bottom-left" data-v-2996fa83><h5 class="s1-bottom-title" data-v-2996fa83>${ssrInterpolate(unref(s)("analyze.subscribe.title"))}</h5><p class="s1-bottom-desc" data-v-2996fa83>${ssrInterpolate(unref(s)("analyze.subscribe.description"))}</p></div><div class="s1-bottom-right" data-v-2996fa83><button class="s1-bottom-btn" data-v-2996fa83>${ssrInterpolate(unref(s)("analyze.subscribe.action"))}</button></div></div></div></section></main>`);}}}),S=g.setup;g.setup=(z,l)=>{const n=useSSRContext();return (n.modules||(n.modules=new Set)).add("components/pc/analyze.vue"),S?S(z,l):void 0};var da=Object.assign(ro(g,[["__scopeId","data-v-2996fa83"]]),{__name:"PcAnalyze"});

export { da as default };
//# sourceMappingURL=analyze.DG4q44Mh.mjs.map

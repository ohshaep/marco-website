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

var z=defineComponent({__name:"analyze",__ssrInlineRender:true,async setup(_){let d,l;const {t:s,locale:f}=He(),m=ie();o();const $=ref(20),n=ref(Number(m.query.page)||1),o$1=ref(Number(m.query.pageSize)||6),{data:Y}=([d,l]=withAsyncContext(async()=>we(`${m.fullPath}-1`,async()=>{const p={pageNum:n.value,pageSize:o$1.value},e=await K(p);return $.value=e?.total||20,e.rows||[]},{watch:[f]})),d=await d,l(),d),{data:c}=([d,l]=withAsyncContext(async()=>we("analyze-name",async()=>(await Q()).data||{name:"阿彩",tags:"季礼敦",intro:"天灵灵地灵灵"},{watch:[f]})),d=await d,l(),d);return (p,e,r,k)=>{const h=Wt,A=Fe,D=ne;e(`<main${ssrRenderAttrs(mergeProps({class:"analyze"},k))} data-v-1d80bb09><section class="s1" data-v-1d80bb09><div class="s1-container w375" data-v-1d80bb09><div class="s1-head" data-v-1d80bb09>`),e(ssrRenderComponent(h,{alt:unref(s)("alt.macro"),loading:"lazy",decoding:"async",src:"https://jyweb.hdbtkj.com/web/macro/analyze-s1-icon.webp"},null,r)),e(`<h1 class="s1-title" data-v-1d80bb09>${ssrInterpolate(unref(s)("analyze.title"))}</h1></div><p class="s1-desc" data-v-1d80bb09>${ssrInterpolate(unref(s)("analyze.description"))}</p><div class="s1-person" data-v-1d80bb09>`),e(ssrRenderComponent(h,{alt:unref(s)("alt.macro"),loading:"lazy",decoding:"async",src:unref(c).image},null,r)),e(`<div class="s1-person-detail" data-v-1d80bb09><h4 class="s1-person-title" data-v-1d80bb09>${ssrInterpolate(unref(c).name)}</h4><div class="s1-person-job" data-v-1d80bb09>${ssrInterpolate(unref(c).tags)}</div></div><p class="s1-person-desc" data-v-1d80bb09>${ssrInterpolate(unref(c).intro)}</p></div><div class="s1-time-list" data-v-1d80bb09><div class="s1-time-item" data-v-1d80bb09><h4 class="s1-time-item-title" data-v-1d80bb09>${ssrInterpolate(unref(s)("analyze.stats.experience.value"))}</h4><p class="s1-time-item-desc" data-v-1d80bb09>${ssrInterpolate(unref(s)("analyze.stats.experience.label"))}</p></div><div class="s1-time-item" data-v-1d80bb09><h4 class="s1-time-item-title" data-v-1d80bb09>${ssrInterpolate(unref(s)("analyze.stats.subscribers.value"))}</h4><p class="s1-time-item-desc" data-v-1d80bb09>${ssrInterpolate(unref(s)("analyze.stats.subscribers.label"))}</p></div><div class="s1-time-item" data-v-1d80bb09><h4 class="s1-time-item-title" data-v-1d80bb09>${ssrInterpolate(unref(s)("analyze.stats.reports.value"))}</h4><p class="s1-time-item-desc" data-v-1d80bb09>${ssrInterpolate(unref(s)("analyze.stats.reports.label"))}</p></div></div><h6 class="s1-list-title" data-v-1d80bb09>${ssrInterpolate(unref(s)("analyze.dailyColumn"))}</h6><div class="s1-list" data-v-1d80bb09><!--[-->`),ssrRenderList(unref(Y),i=>{e(ssrRenderComponent(A,{key:i.id,to:p.$localePath(`/market/${i.id}`),class:"s1-item"},{default:withCtx((K,w,Q,v)=>{if(w)w(`<h4 class="s1-item-title" data-v-1d80bb09${v}>${ssrInterpolate(i.title)}</h4><p class="s1-item-desc clip-1" data-v-1d80bb09${v}>${ssrInterpolate(i.description)}</p><div class="s1-item-date" data-v-1d80bb09${v}>${ssrInterpolate(unref(j)(i.publishTs).format("YYYY-MM-DD HH:mm"))}</div>`);else return [createVNode("h4",{class:"s1-item-title"},toDisplayString(i.title),1),createVNode("p",{class:"s1-item-desc clip-1"},toDisplayString(i.description),1),createVNode("div",{class:"s1-item-date"},toDisplayString(unref(j)(i.publishTs).format("YYYY-MM-DD HH:mm")),1)]}),_:2},r));}),e(`<!--]--></div><p class="s1-list-info" data-v-1d80bb09>${ssrInterpolate(unref(s)("analyze.disclaimer"))}</p>`),e(ssrRenderComponent(D,{"current-page":unref(n),"onUpdate:currentPage":i=>isRef(n)?n.value=i:null,"page-size":unref(o$1),"onUpdate:pageSize":i=>isRef(o$1)?o$1.value=i:null,"page-sizes":[6,9,12,24,48],total:unref($)||0,background:"",layout:"sizes, prev, pager, next"},null,r)),e(`<div class="s1-bottom" data-v-1d80bb09><div class="s1-bottom-left" data-v-1d80bb09><h5 class="s1-bottom-title" data-v-1d80bb09>${ssrInterpolate(unref(s)("analyze.subscribe.title"))}</h5><p class="s1-bottom-desc" data-v-1d80bb09>${ssrInterpolate(unref(s)("analyze.subscribe.description"))}</p></div><div class="s1-bottom-right" data-v-1d80bb09><button class="s1-bottom-btn" data-v-1d80bb09>${ssrInterpolate(unref(s)("analyze.subscribe.action"))}</button></div></div></div></section></main>`);}}}),S=z.setup;z.setup=(_,d)=>{const l=useSSRContext();return (l.modules||(l.modules=new Set)).add("components/mobile/analyze.vue"),S?S(_,d):void 0};var oa=Object.assign(ro(z,[["__scopeId","data-v-1d80bb09"]]),{__name:"MobileAnalyze"});

export { oa as default };
//# sourceMappingURL=analyze.CVJfT_FN.mjs.map

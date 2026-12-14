import { r as ro, H as He, W as Wa, i as ie, w as we, at as I, F as Fe, e as Wt, ay as pe } from '../virtual/entry.mjs';
import { I as I$2 } from './svgIcon.Q9kkkO99.mjs';
import { H, P, I as I$1 } from './web.MDlOjroz.mjs';
import { defineComponent, computed, ref, withAsyncContext, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList } from 'vue/server-renderer';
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

var M=defineComponent({__name:"video",__ssrInlineRender:true,async setup(Y){let s,l;const{t:o,locale:P$1}=He(),f=Wa(),g=ie(),r=computed(()=>{const m=g.params.typeId;return Number(m)||0}),B=ref(20),z=ref(Number(g.query.page)||1),R=ref(Number(g.query.pageSize)||6),{data:D}=([s,l]=withAsyncContext(async()=>we(`video-${P$1.value}`,async()=>(await H()).data||[],{watch:[P$1]})),s=await s,l(),s);if(!D.value.some(m=>m.id===r.value)&&r.value!==0)throw I({statusCode:404,statusMessage:"Page Not Found",fatal:true});const{data:H$1}=([s,l]=withAsyncContext(async()=>we(`${g.fullPath}`,async()=>{if(r.value===0)return (await P(3)).data||[];{const m={pageSize:R.value,pageNum:z.value,typeId:r.value},a=await I$1(m),d=D.value.filter(C=>C.id===r.value);return d.length?(B.value=a?.total||6,d[0].videos=a?.rows||[],d):[]}},{watch:[P$1,r,z,R]})),s=await s,l(),s);ref();return (m,a,d,C)=>{const y=Fe,k=I$2,L=Wt,T=pe;a(`<main${ssrRenderAttrs(mergeProps({class:"video"},C))} data-v-697b6ab4><section class="s1" data-v-697b6ab4><div class="s1-container w1200" data-v-697b6ab4><div class="s1-banner" data-v-697b6ab4><h1 class="banner-title" data-v-697b6ab4>${ssrInterpolate(unref(o)("videoPage.title"))}</h1><p class="s1-desc" data-v-697b6ab4>${ssrInterpolate(unref(o)("videoPage.desc"))}</p></div><div class="s1-tags" data-v-697b6ab4>`),a(ssrRenderComponent(y,{to:unref(f)("/academy/video"),class:{active:unref(r)===0}},{default:withCtx((i,_,t,u)=>{if(_)_(`${ssrInterpolate(unref(o)("videoPage.all"))}`);else return [createTextVNode(toDisplayString(unref(o)("videoPage.all")),1)]}),_:1},d)),a("<!--[-->"),ssrRenderList(unref(D),i=>{a(ssrRenderComponent(y,{key:i.id,to:unref(f)(`/academy/video/${i.id}`),class:{active:unref(r)===i.id}},{default:withCtx((_,t,u,c)=>{if(t)t(`${ssrInterpolate(i.typeDescription)}`);else return [createTextVNode(toDisplayString(i.typeDescription),1)]}),_:2},d));}),a('<!--]--></div><div class="s1-list" data-v-697b6ab4><!--[-->'),ssrRenderList(unref(H$1),(i,_)=>{a(`<div class="s1-item" data-v-697b6ab4><div class="s1-item-head" data-v-697b6ab4><div class="s1-item-text" data-v-697b6ab4><h3 class="s1-item-title" data-v-697b6ab4>${ssrInterpolate(i.typeDescription)}</h3><p class="s1-item-desc" data-v-697b6ab4>${ssrInterpolate(unref(o)("videoPage.description"))}</p></div>`),unref(r)===0?a(ssrRenderComponent(y,{to:unref(f)(`/academy/video/${i.typeId}`)},{default:withCtx((t,u,c,N)=>{if(u)u(`${ssrInterpolate(unref(o)("videoPage.viewMore"))}`),u(ssrRenderComponent(k,{name:"right-arrow",size:"16rem"},null,c,N));else return [createTextVNode(toDisplayString(unref(o)("videoPage.viewMore")),1),createVNode(k,{name:"right-arrow",size:"16rem"})]}),_:2},d)):a("<!---->"),a('</div><div class="s1-item-ul" data-v-697b6ab4><!--[-->'),ssrRenderList(i.videos,t=>{a(ssrRenderComponent(y,{key:t.id,to:unref(f)(`/academy/videotext/${t.id}`),class:"s1-item-li"},{default:withCtx((u,c,N,w)=>{if(c)c(`<div class="s1-item-video" data-v-697b6ab4${w}>`),c(ssrRenderComponent(L,{alt:unref(o)("alt.macro"),loading:"lazy",decoding:"async",src:t.coverObjectKey},null,N,w)),c(`</div><h4 class="s1-item-li-title clip-2" data-v-697b6ab4${w}>${ssrInterpolate(t.intro)}</h4><p class="s1-item-li-date" data-v-697b6ab4${w}>${ssrInterpolate(unref(j$1)(t.publishTs).format("YYYY-MM-DD HH:mm"))}</p>`);else return [createVNode("div",{class:"s1-item-video"},[createVNode(L,{alt:unref(o)("alt.macro"),loading:"lazy",decoding:"async",src:t.coverObjectKey},null,8,["alt","src"])]),createVNode("h4",{class:"s1-item-li-title clip-2"},toDisplayString(t.intro),1),createVNode("p",{class:"s1-item-li-date"},toDisplayString(unref(j$1)(t.publishTs).format("YYYY-MM-DD HH:mm")),1)]}),_:2},d));}),a("<!--]--></div></div>");}),a("<!--]--></div>"),a(ssrRenderComponent(T,null,{},d)),a("</div></section></main>");}}}),j=M.setup;M.setup=(Y,s)=>{const l=useSSRContext();return (l.modules||(l.modules=new Set)).add("components/pc/video.vue"),j?j(Y,s):void 0};var xe=Object.assign(ro(M,[["__scopeId","data-v-697b6ab4"]]),{__name:"PcVideo"});

export { xe as default };
//# sourceMappingURL=video.DTpbCr8x.mjs.map

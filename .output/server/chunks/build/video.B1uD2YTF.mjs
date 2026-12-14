import { r as ro, H as He, W as Wa, i as ie, w as we, at as I, F as Fe, e as Wt } from '../virtual/entry.mjs';
import { I as I$2 } from './svgIcon.Q9kkkO99.mjs';
import { n as ne } from './pagination.C06-v8Bn.mjs';
import { H, P, I as I$1 } from './web.MDlOjroz.mjs';
import { defineComponent, computed, ref, withAsyncContext, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, isRef, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList } from 'vue/server-renderer';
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

var Y=defineComponent({__name:"video",__ssrInlineRender:true,async setup(R){let i,l;const{t:r,locale:z}=He(),b=Wa(),_=ie(),o=computed(()=>{const m=_.params.typeId;return Number(m)||0}),L=ref(20),p=ref(Number(_.query.page)||1),g=ref(Number(_.query.pageSize)||6),{data:D}=([i,l]=withAsyncContext(async()=>we(`video-${z.value}`,async()=>(await H()).data||[],{watch:[z]})),i=await i,l(),i);if(!D.value.some(m=>m.id===o.value)&&o.value!==0)throw I({statusCode:404,statusMessage:"Page Not Found",fatal:true});const{data:q}=([i,l]=withAsyncContext(async()=>we(`${_.fullPath}`,async()=>{if(o.value===0)return (await P(3)).data||[];{const m={pageSize:g.value,pageNum:p.value,typeId:o.value},t=await I$1(m),d=D.value.filter(I=>I.id===o.value);return d.length?(L.value=t?.total||6,d[0].videos=t?.rows||[],d):[]}},{watch:[z,o,p,g]})),i=await i,l(),i);return (m,t,d,I)=>{const w=Fe,k=I$2,A=Wt,B=ne;t(`<main${ssrRenderAttrs(mergeProps({class:"video"},I))} data-v-70b88e78><section class="s1" data-v-70b88e78><div class="s1-container" data-v-70b88e78><div class="s1-banner" data-v-70b88e78><h1 class="banner-title" data-v-70b88e78>${ssrInterpolate(unref(r)("videoPage.title"))}</h1><p class="s1-desc" data-v-70b88e78>${ssrInterpolate(unref(r)("videoPage.desc"))}</p></div><div class="s1-tags" data-v-70b88e78>`),t(ssrRenderComponent(w,{to:unref(b)("/academy/video"),class:{active:unref(o)===0}},{default:withCtx((a,$,s,u)=>{if($)$(`${ssrInterpolate(unref(r)("videoPage.all"))}`);else return [createTextVNode(toDisplayString(unref(r)("videoPage.all")),1)]}),_:1},d)),t("<!--[-->"),ssrRenderList(unref(D),a=>{t(ssrRenderComponent(w,{key:a.id,to:unref(b)(`/academy/video/${a.id}`),class:{active:unref(o)===a.id}},{default:withCtx(($,s,u,c)=>{if(s)s(`${ssrInterpolate(a.typeDescription)}`);else return [createTextVNode(toDisplayString(a.typeDescription),1)]}),_:2},d));}),t('<!--]--></div><div class="s1-list w375" data-v-70b88e78><!--[-->'),ssrRenderList(unref(q),(a,$)=>{t(`<div class="s1-item" data-v-70b88e78><div class="s1-item-head" data-v-70b88e78><div class="s1-item-text" data-v-70b88e78><h3 class="s1-item-title" data-v-70b88e78>${ssrInterpolate(a.typeDescription)}</h3><p class="s1-item-desc" data-v-70b88e78>${ssrInterpolate(unref(r)("videoPage.description"))}</p></div>`),unref(o)===0?t(ssrRenderComponent(w,{to:unref(b)(`/academy/video/${a.typeId}`)},{default:withCtx((s,u,c,N)=>{if(u)u(`${ssrInterpolate(unref(r)("videoPage.viewMore"))}`),u(ssrRenderComponent(k,{name:"right-arrow",size:"16rem"},null,c,N));else return [createTextVNode(toDisplayString(unref(r)("videoPage.viewMore")),1),createVNode(k,{name:"right-arrow",size:"16rem"})]}),_:2},d)):t("<!---->"),t('</div><div class="s1-item-ul" data-v-70b88e78><!--[-->'),ssrRenderList(a.videos,s=>{t(ssrRenderComponent(w,{key:s.id,to:unref(b)(`/academy/videotext/${s.id}`),class:"s1-item-li"},{default:withCtx((u,c,N,x)=>{if(c)c(`<div class="s1-item-video" data-v-70b88e78${x}>`),c(ssrRenderComponent(A,{alt:unref(r)("alt.macro"),loading:"lazy",decoding:"async",src:s.coverObjectKey},null,N,x)),c(`</div><h4 class="s1-item-li-title clip-2" data-v-70b88e78${x}>${ssrInterpolate(s.intro)}</h4><p class="s1-item-li-date" data-v-70b88e78${x}>${ssrInterpolate(unref(j)(s.publishTs).format("YYYY-MM-DD HH:mm"))}</p>`);else return [createVNode("div",{class:"s1-item-video"},[createVNode(A,{alt:unref(r)("alt.macro"),loading:"lazy",decoding:"async",src:s.coverObjectKey},null,8,["alt","src"])]),createVNode("h4",{class:"s1-item-li-title clip-2"},toDisplayString(s.intro),1),createVNode("p",{class:"s1-item-li-date"},toDisplayString(unref(j)(s.publishTs).format("YYYY-MM-DD HH:mm")),1)]}),_:2},d));}),t("<!--]--></div></div>");}),t("<!--]--></div>"),unref(o)!==0?t(ssrRenderComponent(B,{"current-page":unref(p),"onUpdate:currentPage":a=>isRef(p)?p.value=a:null,"page-size":unref(g),"onUpdate:pageSize":a=>isRef(g)?g.value=a:null,"page-sizes":[6,9,12,24,48],total:unref(L)||0,background:"",layout:"sizes, prev, pager, next"},null,d)):t("<!---->"),t("</div></section></main>");}}}),O=Y.setup;Y.setup=(R,i)=>{const l=useSSRContext();return (l.modules||(l.modules=new Set)).add("components/mobile/video.vue"),O?O(R,i):void 0};var ye=Object.assign(ro(Y,[["__scopeId","data-v-70b88e78"]]),{__name:"MobileVideo"});

export { ye as default };
//# sourceMappingURL=video.B1uD2YTF.mjs.map

import { r as ro, H as He, i as ie, w as we, at as I, F as Fe } from '../virtual/entry.mjs';
import { defineComponent, ref, withAsyncContext, watch, mergeProps, withCtx, createTextVNode, toDisplayString, unref, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';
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

var de=__buildAssetsURL("pdf.worker.min.Cpi8b8z3.mjs"),N=defineComponent({__name:"detail",__ssrInlineRender:true,props:{navList:{type:Array,required:false,default:()=>[{title:"",path:"/help"}]},showSwitch:{type:Boolean,required:false,default:true},api:{type:Function,required:true}},async setup(D){let p,x;const y=D,{locale:O,t:v}=He(),R=ie(),W=Number(R.params.id),S=ref(null),u=ref(false),P=ref(false);let _,m,l=0;const{data:a,error:z}=([p,x]=withAsyncContext(async()=>we(`${R.path}`,async()=>{const r=await y.api(W);return r.data||r.rows||[]},{watch:[O]})),p=await p,x(),p);if(!a.value||z.value)throw I({statusCode:404,statusMessage:"Page Not Found",fatal:true});function A(r){return r?R.path.replace(/\/\d+$/,`/${r}`):"#"}async function B(r){const e=++l;m?.cancel(),m=void 0;const w=_;if(_=void 0,w)try{await w.destroy();}catch(s){console.error("Failed to release previous PDF preview resources:",s);}if(e!==l)return;const c=S.value;if(!c)return;u.value=true,P.value=false,c.replaceChildren();const g=typeof r=="string"?r.trim():"";if(!g){console.error("PDF preview URL is missing or empty."),u.value=false,P.value=true;return}try{const{GlobalWorkerOptions:s,getDocument:o}=await import('pdfjs-dist');if(e!==l)return;s.workerSrc=de;const d=new URL(g,(void 0).location.href);let i=d.href;if(d.origin!==(void 0).location.origin){if(d.origin!=="https://oss.macrope.cc")throw new Error("PDF preview is only supported for same-origin URLs and oss.macrope.cc.");const f=new URL("/api/pdf-proxy",(void 0).location.origin);f.searchParams.set("url",d.href),i=f.href;}const C=o(i);_=C;const k=await C.promise;for(let f=1;f<=k.numPages;f++){if(e!==l)return;const F=await k.getPage(f),H=F.getViewport({scale:1}),J=Math.min(Math.max(c.clientWidth,1)/H.width,2),L=F.getViewport({scale:J}),$=Math.min((void 0).devicePixelRatio||1,2),h=(void 0).createElement("canvas"),q=h.getContext("2d");if(!q)throw new Error("Unable to create a canvas context for the PDF preview.");h.className="s1-pdf-page",h.setAttribute("aria-label",`PDF page ${f}`),h.width=Math.ceil(L.width*$),h.height=Math.ceil(L.height*$),c.append(h);const E=F.render({canvasContext:q,viewport:L,transform:$===1?void 0:[$,0,0,$,0,0]});m=E,await E.promise,m=void 0;}e===l&&(u.value=!1);}catch(s){if(e!==l)return;console.error("Failed to render PDF preview:",s),c.replaceChildren(),u.value=false,P.value=true;}}function G(){l++,m?.cancel(),m=void 0;const r=_;_=void 0,r&&r.destroy().catch(e=>{console.error("Failed to release PDF preview resources:",e);}),u.value=false,P.value=false,S.value?.replaceChildren();}return watch(()=>[a.value?.contentType,a.value?.content],([r,e])=>{r==="pdf"?B(e):G();},{flush:"post"}),(r,e,w,c)=>{const g=Fe;e(`<main${ssrRenderAttrs(mergeProps({class:"detail"},c))} data-v-48f427fc><section class="s1" data-v-48f427fc><div class="s1-container w375" data-v-48f427fc><div class="nav-bars" data-v-48f427fc><!--[-->`),ssrRenderList(y.navList,(s,o)=>{e("<!--[-->"),o!==y.navList.length-1?e(ssrRenderComponent(g,{class:"nav-bar",to:s.path},{default:withCtx((d,i,C,k)=>{if(i)i(`${ssrInterpolate(s.title)}`);else return [createTextVNode(toDisplayString(s.title),1)]}),_:2},w)):e(`<span data-v-48f427fc>${ssrInterpolate(s.title)}</span>`),e("<!--]-->");}),e(`<!--]--></div><h1 class="s1-title" data-v-48f427fc>${ssrInterpolate(unref(a).title)}</h1><div class="s1-date" data-v-48f427fc>${ssrInterpolate(y.showSwitch?unref(v)("detailPage.published"):unref(v)("detailPage.updated"))} ${ssrInterpolate(unref(j$1)(unref(a).publishTs).format("YYYY-MM-DD"))}</div>`),unref(a).contentType==="html"?e(`<div class="s1-html" data-v-48f427fc><iframe${ssrRenderAttr("src",unref(a).content)} data-v-48f427fc></iframe></div>`):unref(a).contentType==="pdf"?(e('<div class="s1-pdf" data-v-48f427fc>'),unref(u)?e('<p class="s1-pdf-status" aria-live="polite" data-v-48f427fc> PDF 加载中… </p>'):e("<!---->"),unref(P)?(e('<div class="s1-pdf-error" role="alert" data-v-48f427fc><span data-v-48f427fc>PDF 暂时无法预览，请尝试打开原文件。</span>'),unref(a).content?e(`<a${ssrRenderAttr("href",unref(a).content)} target="_blank" rel="noopener noreferrer" data-v-48f427fc> 打开/下载原文件 </a>`):e("<!---->"),e("</div>")):e("<!---->"),e('<div class="s1-pdf-pages" data-v-48f427fc></div></div>')):e(`<div class="s1-content" data-v-48f427fc>${unref(a).content??""}</div>`),y.showSwitch?(e('<div class="s1-switch" data-v-48f427fc>'),e(ssrRenderComponent(g,{to:A(unref(a).lastId),class:["s1-switch-item",{"is-null":!unref(a).lastId}]},{default:withCtx((s,o,d,i)=>{if(o)o(`${ssrInterpolate(unref(v)("detailPage.previous"))} <span data-v-48f427fc${i}>${ssrInterpolate(unref(a).lastTitle||"无")}</span>`);else return [createTextVNode(toDisplayString(unref(v)("detailPage.previous"))+" ",1),createVNode("span",null,toDisplayString(unref(a).lastTitle||"无"),1)]}),_:1},w)),e(ssrRenderComponent(g,{to:A(unref(a).nextId),class:["s1-switch-item",{"is-null":!unref(a).nextId}]},{default:withCtx((s,o,d,i)=>{if(o)o(`${ssrInterpolate(unref(v)("detailPage.next"))} <span data-v-48f427fc${i}>${ssrInterpolate(unref(a).nextTitle||"无")}</span>`);else return [createTextVNode(toDisplayString(unref(v)("detailPage.next"))+" ",1),createVNode("span",null,toDisplayString(unref(a).nextTitle||"无"),1)]}),_:1},w)),e("</div>")):e("<!---->"),e("</div></section></main>");}}}),j=N.setup;N.setup=(D,p)=>{const x=useSSRContext();return (x.modules||(x.modules=new Set)).add("components/mobile/detail.vue"),j?j(D,p):void 0};var xe=Object.assign(ro(N,[["__scopeId","data-v-48f427fc"]]),{__name:"MobileDetail"});

export { xe as default };
//# sourceMappingURL=detail.DwcFz1pZ.mjs.map

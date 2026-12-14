import { r as ro, W as Wa, H as He, w as we, e as Wt, F as Fe } from '../virtual/entry.mjs';
import { I } from './svgIcon.Q9kkkO99.mjs';
import { A as A$1 } from './web.MDlOjroz.mjs';
import { o } from './router-footer.5ugjnBrt.mjs';
import { defineComponent, withAsyncContext, computed, mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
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

var u=defineComponent({__name:"foot",__ssrInlineRender:true,async setup(b){let i,v;const{routesList:h}=o(),m=Wa(),{t:e,locale:w}=He();function x(d){return d.path?m(d.path):"#"}const{data:E}=([i,v]=withAsyncContext(async()=>we(`academy-${w.value}-aa`,async()=>(await A$1()).data||[{}],{watch:[w]})),i=await i,v(),i),I$1=computed(()=>h.value.map(d=>{if(d.name==="academy"){const a=JSON.parse(JSON.stringify(d)),r=E.value.map(l=>({path:m(`/academy/${l.code}/${l.investmentClass[0].code}`),name:`academy${l.code}`,meta:{title:l.name}}));return a.children.splice(1,0,...r),a}return d}));return (d,a,r,l)=>{const L=Wt,f=I,g=Fe;a(`<footer${ssrRenderAttrs(mergeProps({class:"w-full"},l))} data-v-6634f103><div class="w1200" data-v-6634f103><div class="footer-top" data-v-6634f103><div class="left" data-v-6634f103><div class="footer-logo" data-v-6634f103>`),a(ssrRenderComponent(L,{alt:unref(e)("alt.macro"),loading:"lazy",decoding:"async",width:"384",height:"72",src:"https://jyweb.hdbtkj.com/web/macro/footer-logo.webp"},null,r)),a(`</div><div class="footer-desc-item" data-v-6634f103>${ssrInterpolate(unref(e)("navbar.serverEmail"))}</div><div class="footer-desc-item" data-v-6634f103>${ssrInterpolate(unref(e)("navbar.webEmail"))}</div><div class="flex gap-64 mt-80" data-v-6634f103><a href="https://www.douyin.com/user/MS4wLjABAAAABR_A3owltT-bx7vtMrms1Mhy6vmBtqdB3eLZK1_-knOdBXfo-ypAQYETQi5KfNLY?from_tab_name=main" target="_blank" data-v-6634f103>`),a(ssrRenderComponent(f,{name:"tiktok",size:"24rem"},null,r)),a('</a><a href="https://www.facebook.com/p/%E6%97%BA%E6%97%BA%E9%87%91%E6%A5%AD-61583252661008/" target="_blank" data-v-6634f103>'),a(ssrRenderComponent(f,{name:"facebook",size:"24rem"},null,r)),a('</a><a href="https://www.instagram.com/wwjy_vip/" target="_blank" data-v-6634f103>'),a(ssrRenderComponent(f,{name:"phone",size:"24rem"},null,r)),a('</a><a href="https://xhslink.com/m/7oChLKJwUJl" target="_blank" data-v-6634f103>'),a(ssrRenderComponent(f,{name:"rednote",size:"24rem"},null,r)),a('</a><a href="https://weibo.com/u/8233625455" target="_blank" data-v-6634f103>'),a(ssrRenderComponent(f,{name:"weibo",size:"24rem"},null,r)),a('</a><a href="https://v.kuaishou.com/f/YeGbcBy42" target="_blank" data-v-6634f103>'),a(ssrRenderComponent(f,{name:"kwai",size:"24rem"},null,r)),a('</a><a href="https://www.youtube.com/@%E6%97%BA%E6%97%BA%E9%87%91%E6%A5%AD/shorts" target="_blank" data-v-6634f103>'),a(ssrRenderComponent(f,{name:"youtube",size:"24rem"},null,r)),a('</a></div></div><div class="right" data-v-6634f103><div class="footer-nav" data-v-6634f103><div class="footer-item" data-v-6634f103>'),a(ssrRenderComponent(g,{to:unref(m)("/")},{default:withCtx((c,n,B,p)=>{if(n)n(`${ssrInterpolate(unref(e)("router.home"))}`);else return [createTextVNode(toDisplayString(unref(e)("router.home")),1)]}),_:1},r)),a("</div><!--[-->"),ssrRenderList(unref(I$1),c=>{a(`<div class="footer-item" data-v-6634f103><span data-v-6634f103>${ssrInterpolate(c.meta.title)}</span><!--[-->`),ssrRenderList(c.children,n=>{a(ssrRenderComponent(g,{key:n.name,class:"bottom",to:x(n),target:n.meta?.isExternal?"_blank":"_self"},{default:withCtx((B,p,Q,q)=>{if(p)p(`${ssrInterpolate(n.meta.title)}`);else return [createTextVNode(toDisplayString(n.meta.title),1)]}),_:2},r));}),a("<!--]--></div>");}),a(`<!--]--></div></div></div><div class="footer-message" data-v-6634f103><p data-v-6634f103>${ssrInterpolate(unref(e)("navbar.footer1"))} <span data-v-6634f103>${ssrInterpolate(unref(e)("navbar.footer2"))}</span> ${ssrInterpolate(unref(e)("navbar.footer3"))}</p><p data-v-6634f103>${ssrInterpolate(unref(e)("navbar.footer4"))} <br data-v-6634f103><br data-v-6634f103> ${ssrInterpolate(unref(e)("navbar.footer5"))} <br data-v-6634f103><br data-v-6634f103> ${ssrInterpolate(unref(e)("navbar.footer6"))} <br data-v-6634f103><br data-v-6634f103> ${ssrInterpolate(unref(e)("navbar.footer7"))}</p><p data-v-6634f103>${ssrInterpolate(unref(e)("navbar.footer8"))}</p><p data-v-6634f103>${ssrInterpolate(unref(e)("navbar.footer9"))}</p></div><div class="hr" data-v-6634f103></div><div class="filing" data-v-6634f103><span data-v-6634f103>${ssrInterpolate(unref(e)("navbar.copyRight"))}</span></div></div></footer>`);}}}),A=u.setup;u.setup=(b,i)=>{const v=useSSRContext();return (v.modules||(v.modules=new Set)).add("components/frame/pc/foot.vue"),A?A(b,i):void 0};var ea=Object.assign(ro(u,[["__scopeId","data-v-6634f103"]]),{__name:"FramePcFoot"});

export { ea as default };
//# sourceMappingURL=foot.CawFuDvj.mjs.map

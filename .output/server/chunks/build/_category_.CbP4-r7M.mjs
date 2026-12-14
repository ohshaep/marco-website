import { a as ao, H as He, i as ie } from '../virtual/entry.mjs';
import { defineComponent, reactive, unref, mergeProps, defineAsyncComponent, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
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

var k=defineAsyncComponent(()=>import('./guide.HYxwgEzI.mjs').then(a=>a.default||a)),v=defineAsyncComponent(()=>import('./guide.vqzxdnzc.mjs').then(a=>a.default||a)),s=defineComponent({__name:"index",__ssrInlineRender:true,setup(a){const{isMobile:n}=ao(),{t}=He(),c=ie().params.code,e=reactive({title:t("academy.bannerTitle"),desc:t("academy.bannerDesc"),backImg:"https://jyweb.hdbtkj.com/web/macro/guide-bg-1.webp"});return n?c==="TS"?(e.title=t("academy.bannerTitle1"),e.desc=t("academy.bannerDesc1"),e.backImg="https://jyweb.hdbtkj.com/web/macro/h5-guide-bg-2.webp"):c==="UG"?(e.title=t("academy.bannerTitle2"),e.desc=t("academy.bannerDesc2"),e.backImg="https://jyweb.hdbtkj.com/web/macro/h5-guide-bg-3.webp"):(e.title=t("academy.bannerTitle"),e.desc=t("academy.bannerDesc"),e.backImg="https://jyweb.hdbtkj.com/web/macro/h5-guide-bg-1.webp"):c==="TS"?(e.title=t("academy.bannerTitle1"),e.desc=t("academy.bannerDesc1"),e.backImg="https://jyweb.hdbtkj.com/web/macro/guide-bg-2.webp"):c==="UG"&&(e.title=t("academy.bannerTitle2"),e.desc=t("academy.bannerDesc2"),e.backImg="https://jyweb.hdbtkj.com/web/macro/guide-bg-3.webp"),(x,r,d,m)=>{const l=k,_=v;unref(n)?r(ssrRenderComponent(l,mergeProps({"banner-data":unref(e)},m),null,d)):r(ssrRenderComponent(_,mergeProps({"banner-data":unref(e)},m),null,d));}}}),p=s.setup;s.setup=(a,n)=>{const t=useSSRContext();return (t.modules||(t.modules=new Set)).add("pages/academy/[code]/[category]/index.vue"),p?p(a,n):void 0};var z=s;

export { z as default };
//# sourceMappingURL=_category_.CbP4-r7M.mjs.map

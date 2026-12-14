import { r as ro, H as He, W as Wa, h as hd, m, N as Ne, e as Wt, F as Fe } from '../virtual/entry.mjs';
import { defineComponent, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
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

var r=defineComponent({__name:"[...slug]",__ssrInlineRender:true,setup(a){const {t:s}=He(),t=Wa();hd();const o=m();return o&&Ne(o,404,"Page Not Found"),(L,e,n,c)=>{const i=Wt,v=Fe;e(`<div${ssrRenderAttrs(mergeProps({class:"error"},c))} data-v-60abd083><div class="error-img" data-v-60abd083>`),e(ssrRenderComponent(i,{alt:unref(s)("alt.macro"),loading:"lazy",decoding:"async",src:"https://jyweb.hdbtkj.com/web/macro/error.webp"},null,n)),e('</div><div class="error-text" data-v-60abd083><h4 class="error-title" data-v-60abd083> 404 </h4><p class="error-desc" data-v-60abd083> 抱歉，您访问的页面地址有误，或 者该页面不存在。 </p>'),e(ssrRenderComponent(v,{to:unref(t)("/"),class:"error-btn"},{default:withCtx((j,d,T,q)=>{if(d)d(" 重新访问 ");else return [createTextVNode(" 重新访问 ")]}),_:1},n)),e('</div><div class="error-server" data-v-60abd083> 联系我们 </div></div>');}}}),u=r.setup;r.setup=(a,s)=>{const t=useSSRContext();return (t.modules||(t.modules=new Set)).add("pages/[...slug].vue"),u?u(a,s):void 0};var $=ro(r,[["__scopeId","data-v-60abd083"]]);

export { $ as default };
//# sourceMappingURL=_...slug_.DxPADi_K.mjs.map

import { r as ro, H as He, e as Wt } from '../virtual/entry.mjs';
import { defineComponent, ref, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderClass, ssrRenderAttr } from 'vue/server-renderer';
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

var r=defineComponent({__name:"contact",__ssrInlineRender:true,setup(m){const{t}=He(),o=ref(""),g=ref(""),p=ref(""),u=ref(""),n=ref(false),$=ref(t("contactPage.submitSuccess")),h=ref(false),w=computed(()=>!!o.value.trim()),x=computed(()=>{const s=g.value.trim(),e=s.replace(/\D/g,"").length;return /^\+?[\d\s()-]+$/.test(s)&&e>=7&&e<=15}),y=computed(()=>{const s=u.value.trim(),e=s.indexOf("@"),c=s.slice(e+1);return e>0&&e===s.lastIndexOf("@")&&!/\s/.test(s)&&c.includes(".")&&!c.startsWith(".")&&!c.endsWith(".")}),_=computed(()=>{const s=p.value.trim().length;return s>=10&&s<=500});return (s,e,c,I)=>{const v=Wt;e(`<main${ssrRenderAttrs(mergeProps({class:"contact"},I))} data-v-dbbf16a8><section class="s1" data-v-dbbf16a8><div class="s1-container" data-v-dbbf16a8><div class="w1200" data-v-dbbf16a8><h1 class="banner-title" data-v-dbbf16a8>${ssrInterpolate(unref(t)("contactPage.title"))}</h1><p class="s1-desc" data-v-dbbf16a8>${ssrInterpolate(unref(t)("contactPage.description"))}</p></div></div><div class="s1-bg" data-v-dbbf16a8>`),e(ssrRenderComponent(v,{alt:unref(t)("alt.macro"),loading:"lazy",decoding:"async",src:"https://jyweb.hdbtkj.com/web/macro/contact-1-bg.webp"},null,c)),e(`</div></section><section class="s3" data-v-dbbf16a8><div class="s3-container w1200" data-v-dbbf16a8><div class="s3-content" data-v-dbbf16a8><div class="s3-left" data-v-dbbf16a8><div class="s3-left-tag" data-v-dbbf16a8>${ssrInterpolate(unref(t)("contactPage.title"))}</div><h3 class="s3-left-title" data-v-dbbf16a8>${ssrInterpolate(unref(t)("contactPage.s3title"))}</h3><div class="s3-left-content" data-v-dbbf16a8><div class="s3-left-top" data-v-dbbf16a8>`),e(ssrRenderComponent(v,{alt:unref(t)("alt.macro"),loading:"lazy",decoding:"async",src:"https://jyweb.hdbtkj.com/web/macro/contact-2-img2.webp"},null,c)),e(`<div class="s3-left-text" data-v-dbbf16a8><h5 class="s3-left-email" data-v-dbbf16a8>${ssrInterpolate(unref(t)("contactPage.email.title"))}</h5><p class="s3-left-desc" data-v-dbbf16a8>${ssrInterpolate(unref(t)("contactPage.s3leftdesc"))}</p></div></div><div class="s3-left-ul" data-v-dbbf16a8><div class="s3-left-li" data-v-dbbf16a8><div class="s3-left-li-label" data-v-dbbf16a8>${ssrInterpolate(unref(t)("contactPage.email.service"))}</div><div class="s3-left-li-value" data-v-dbbf16a8> cs@macrobullion.com </div></div><div class="s3-left-li" data-v-dbbf16a8><div class="s3-left-li-label" data-v-dbbf16a8>${ssrInterpolate(unref(t)("contactPage.email.official"))}</div><div class="s3-left-li-value" data-v-dbbf16a8> support@macrogm.com </div></div></div></div></div><div class="${ssrRenderClass([{active:unref(h)},"s3-right"])}" data-v-dbbf16a8><h3 class="s3-title" data-v-dbbf16a8>`),e(ssrRenderComponent(v,{alt:unref(t)("alt.macro"),loading:"lazy",decoding:"async",src:"https://jyweb.hdbtkj.com/web/macro/contact-2-icon1.webp"},null,c)),e(` ${ssrInterpolate(unref(t)("contactPage.form.title"))}</h3><p class="s3-right-desc" data-v-dbbf16a8>${ssrInterpolate(unref(t)("contactPage.s3rightdesc"))}</p><div class="form-content" data-v-dbbf16a8><div class="form-list" data-v-dbbf16a8><div class="form-item" data-v-dbbf16a8><div class="form-item-label" data-v-dbbf16a8>${ssrInterpolate(unref(t)("contactPage.form.nameLabel"))}</div><div class="form-item-input" data-v-dbbf16a8><input${ssrRenderAttr("value",unref(o))} type="text"${ssrRenderAttr("placeholder",unref(t)("contactPage.form.namePlaceholder"))} data-v-dbbf16a8></div>`),unref(n)&&!unref(w)?e(`<p class="form-item-warn" data-v-dbbf16a8>${ssrInterpolate(unref(t)("contactPage.form.nameWarning"))}</p>`):e("<!---->"),e(`</div><div class="form-item" data-v-dbbf16a8><div class="form-item-label" data-v-dbbf16a8>${ssrInterpolate(unref(t)("contactPage.form.phoneLabel"))}</div><div class="form-item-input" data-v-dbbf16a8><input${ssrRenderAttr("value",unref(g))} type="text"${ssrRenderAttr("placeholder",unref(t)("contactPage.form.phonePlaceholder"))} data-v-dbbf16a8></div>`),unref(n)&&!unref(x)?e(`<p class="form-item-warn" data-v-dbbf16a8>${ssrInterpolate(unref(t)("contactPage.form.phoneWarning"))}</p>`):e("<!---->"),e(`</div><div class="form-item" data-v-dbbf16a8><div class="form-item-label" data-v-dbbf16a8>${ssrInterpolate(unref(t)("contactPage.form.emailLabel"))}</div><div class="form-item-input" data-v-dbbf16a8><input${ssrRenderAttr("value",unref(u))} type="text"${ssrRenderAttr("placeholder",unref(t)("contactPage.form.emailPlaceholder"))} data-v-dbbf16a8></div>`),unref(n)&&!unref(y)?e(`<p class="form-item-warn" data-v-dbbf16a8>${ssrInterpolate(unref(t)("contactPage.form.emailWarning"))}</p>`):e("<!---->"),e(`</div><div class="form-item" data-v-dbbf16a8><div class="form-item-label" data-v-dbbf16a8>${ssrInterpolate(unref(t)("contactPage.form.issueLabel"))}</div><div class="form-item-input" data-v-dbbf16a8><textarea${ssrRenderAttr("placeholder",unref(t)("contactPage.form.issuePlaceholder"))} rows="6" data-v-dbbf16a8>${ssrInterpolate(unref(p))}</textarea></div>`),unref(n)&&!unref(_)?e(`<p class="form-item-warn" data-v-dbbf16a8>${ssrInterpolate(unref(t)("contactPage.form.issueWarning"))}</p>`):e("<!---->"),e(`</div></div><button class="button" data-v-dbbf16a8>${ssrInterpolate(unref(t)("contactPage.form.submit"))}</button></div><div class="diag" data-v-dbbf16a8><div class="diag-content" data-v-dbbf16a8><div class="diag-title" data-v-dbbf16a8>${ssrInterpolate(unref($))}</div><button class="diag-btn" data-v-dbbf16a8>${ssrInterpolate(unref(t)("contactPage.form.confirm"))}</button></div></div></div></div></div></section></main>`);}}}),P=r.setup;r.setup=(m,t)=>{const o=useSSRContext();return (o.modules||(o.modules=new Set)).add("components/pc/contact.vue"),P?P(m,t):void 0};var D=Object.assign(ro(r,[["__scopeId","data-v-dbbf16a8"]]),{__name:"PcContact"});

export { D as default };
//# sourceMappingURL=contact.X1l6vRR8.mjs.map

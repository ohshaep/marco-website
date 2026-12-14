import { ref, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs } from 'vue/server-renderer';
import * as n from 'echarts';

var i={__name:"VChartIsland",__ssrInlineRender:true,props:{option:{type:null,required:false},initOptions:{type:null,required:false},theme:{type:null,required:false}},setup(s){const e=s,t=ref(""),u=n.util.merge({renderer:"svg",ssr:true},e.initOptions||{}),r=n.init(null,e.theme,u);return r.setOption(e.option||{}),t.value=r.renderToSVGString(),r.dispose(),(v,a,_,d)=>{a(`<div${ssrRenderAttrs(mergeProps({class:"vue-echarts-container"},d))}><div class="vue-echarts-inner">${t.value??""}</div></div>`);}}},o=i.setup;i.setup=(s,e)=>{const t=useSSRContext();return (t.modules||(t.modules=new Set)).add("../node_modules/.pnpm/nuxt-echarts@1.0.1_@nuxt+sc_025cdd79835a8f893dc1f1033b54e9bc/node_modules/nuxt-echarts/dist/runtime/components/VChartIsland.server.vue"),o?o(s,e):void 0};

export { i as default };
//# sourceMappingURL=VChartIsland.server.B3buVk36.mjs.map

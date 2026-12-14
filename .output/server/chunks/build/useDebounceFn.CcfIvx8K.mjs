import { onScopeDispose } from 'vue';

function s(i,u=300,r={}){let e=null,t=true;const l=(...o)=>{if(e&&clearTimeout(e),r.immediate&&t)return t=false,i(...o);e=setTimeout(()=>{i(...o),e=null,t=true;},u);};return onScopeDispose(()=>{e&&clearTimeout(e);}),l}

export { s };
//# sourceMappingURL=useDebounceFn.CcfIvx8K.mjs.map

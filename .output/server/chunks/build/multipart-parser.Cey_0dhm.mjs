import { av as Sn, aw as ds } from '../virtual/entry.mjs';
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
import 'vue';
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
import 'vue/server-renderer';
import 'vue-bundle-renderer/runtime';
import 'unhead/legacy';
import 'ipx';
import 'lodash-unified';
import 'pinia';

var V=Object.defineProperty,l=(R,o)=>V(R,"name",{value:o,configurable:true}),_=0,t={START_BOUNDARY:_++,HEADER_FIELD_START:_++,HEADER_FIELD:_++,HEADER_VALUE_START:_++,HEADER_VALUE:_++,HEADER_VALUE_ALMOST_DONE:_++,HEADERS_ALMOST_DONE:_++,PART_DATA_START:_++,PART_DATA:_++,END:_++},k=1,u={PART_BOUNDARY:k,LAST_BOUNDARY:k*=2},y=10,N=13,Y=32,S=45,x=58,M=97,I=122,C=l(R=>R|32,"lower"),b=l(()=>{},"noop"),m=class{constructor(o){this.index=0,this.flags=0,this.onHeaderEnd=b,this.onHeaderField=b,this.onHeadersEnd=b,this.onHeaderValue=b,this.onPartBegin=b,this.onPartData=b,this.onPartEnd=b,this.boundaryChars={},o=`\r
--`+o;const r=new Uint8Array(o.length);for(let a=0;a<o.length;a++)r[a]=o.charCodeAt(a),this.boundaryChars[r[a]]=true;this.boundary=r,this.lookbehind=new Uint8Array(this.boundary.length+8),this.state=t.START_BOUNDARY;}write(o){let r=0;const a=o.length;let E=this.index,{lookbehind:d,boundary:D,boundaryChars:H,index:e,state:i,flags:A}=this;const L=this.boundary.length,g=L-1,U=o.length;let n,p;const T=l(h=>{this[h+"Mark"]=r;},"mark"),s=l(h=>{delete this[h+"Mark"];},"clear"),c=l((h,O,f,F)=>{(O===void 0||O!==f)&&this[h](F&&F.subarray(O,f));},"callback"),P=l((h,O)=>{const f=h+"Mark";f in this&&(O?(c(h,this[f],r,o),delete this[f]):(c(h,this[f],o.length,o),this[f]=0));},"dataCallback");for(r=0;r<a;r++)switch(n=o[r],i){case t.START_BOUNDARY:if(e===D.length-2){if(n===S)A|=u.LAST_BOUNDARY;else if(n!==N)return;e++;break}else if(e-1===D.length-2){if(A&u.LAST_BOUNDARY&&n===S)i=t.END,A=0;else if(!(A&u.LAST_BOUNDARY)&&n===y)e=0,c("onPartBegin"),i=t.HEADER_FIELD_START;else return;break}n!==D[e+2]&&(e=-2),n===D[e+2]&&e++;break;case t.HEADER_FIELD_START:i=t.HEADER_FIELD,T("onHeaderField"),e=0;case t.HEADER_FIELD:if(n===N){s("onHeaderField"),i=t.HEADERS_ALMOST_DONE;break}if(e++,n===S)break;if(n===x){if(e===1)return;P("onHeaderField",true),i=t.HEADER_VALUE_START;break}if(p=C(n),p<M||p>I)return;break;case t.HEADER_VALUE_START:if(n===Y)break;T("onHeaderValue"),i=t.HEADER_VALUE;case t.HEADER_VALUE:n===N&&(P("onHeaderValue",true),c("onHeaderEnd"),i=t.HEADER_VALUE_ALMOST_DONE);break;case t.HEADER_VALUE_ALMOST_DONE:if(n!==y)return;i=t.HEADER_FIELD_START;break;case t.HEADERS_ALMOST_DONE:if(n!==y)return;c("onHeadersEnd"),i=t.PART_DATA_START;break;case t.PART_DATA_START:i=t.PART_DATA,T("onPartData");case t.PART_DATA:if(E=e,e===0){for(r+=g;r<U&&!(o[r]in H);)r+=L;r-=g,n=o[r];}if(e<D.length)D[e]===n?(e===0&&P("onPartData",true),e++):e=0;else if(e===D.length)e++,n===N?A|=u.PART_BOUNDARY:n===S?A|=u.LAST_BOUNDARY:e=0;else if(e-1===D.length)if(A&u.PART_BOUNDARY){if(e=0,n===y){A&=~u.PART_BOUNDARY,c("onPartEnd"),c("onPartBegin"),i=t.HEADER_FIELD_START;break}}else A&u.LAST_BOUNDARY&&n===S?(c("onPartEnd"),i=t.END,A=0):e=0;if(e>0)d[e-1]=n;else if(E>0){const h=new Uint8Array(d.buffer,d.byteOffset,d.byteLength);c("onPartData",0,E,h),E=0,T("onPartData"),r--;}break;case t.END:break;default:throw new Error(`Unexpected state entered: ${i}`)}P("onHeaderField"),P("onHeaderValue"),P("onPartData"),this.index=e,this.state=i,this.flags=A;}end(){if(this.state===t.HEADER_FIELD_START&&this.index===0||this.state===t.PART_DATA&&this.index===this.boundary.length)this.onPartEnd();else if(this.state!==t.END)throw new Error("MultipartParser.end(): stream ended unexpectedly")}};l(m,"MultipartParser");var $=m;function w(R){const o=R.match(/\bfilename=("(.*?)"|([^()<>@,;:\\"/[\]?={}\s\t]+))($|;\s)/i);if(!o)return;const r=o[2]||o[3]||"";let a=r.slice(r.lastIndexOf("\\")+1);return a=a.replace(/%22/g,'"'),a=a.replace(/&#(\d{4});/g,(E,d)=>String.fromCharCode(d)),a}l(w,"_fileName");async function j(R,o){if(!/multipart/i.test(o))throw new TypeError("Failed to fetch");const r=o.match(/boundary=(?:"([^"]+)"|([^;]+))/i);if(!r)throw new TypeError("no or bad content-type header, no multipart boundary");const a=new $(r[1]||r[2]);let E,d,D,H,e,i;const A=[],L=new Sn,g=l(s=>{D+=T.decode(s,{stream:true});},"onPartData"),U=l(s=>{A.push(s);},"appendToFile"),n=l(()=>{const s=new ds(A,i,{type:e});L.append(H,s);},"appendFileToFormData"),p=l(()=>{L.append(H,D);},"appendEntryToFormData"),T=new TextDecoder("utf-8");T.decode(),a.onPartBegin=function(){a.onPartData=g,a.onPartEnd=p,E="",d="",D="",H="",e="",i=null,A.length=0;},a.onHeaderField=function(s){E+=T.decode(s,{stream:true});},a.onHeaderValue=function(s){d+=T.decode(s,{stream:true});},a.onHeaderEnd=function(){if(d+=T.decode(),E=E.toLowerCase(),E==="content-disposition"){const s=d.match(/\bname=("([^"]*)"|([^()<>@,;:\\"/[\]?={}\s\t]+))/i);s&&(H=s[2]||s[3]||""),i=w(d),i&&(a.onPartData=U,a.onPartEnd=n);}else E==="content-type"&&(e=d);d="",E="";};for await(const s of R)a.write(s);return a.end(),L}l(j,"toFormData");

export { j as toFormData };
//# sourceMappingURL=multipart-parser.Cey_0dhm.mjs.map

import { y as ye } from '../virtual/entry.mjs';
import { ref, readonly } from 'vue';

function N(o){const{url:p=`${ye().public.NUXT_PUBLIC_WWS}/ws/v1/market`,protoUrl:f="/market.proto",messageType:k="market.v1.TickEvent",reconnect:S=true,reconnectInterval:d=3e3,maxReconnectAttempts:y=5,onOpen:v,onMessage:W,onClose:b,onError:n}=o,t=ref("closed");const r=async()=>{},s=a=>{return console.warn("[WebSocket] 当前连接未建立"),false;},c=()=>{t.value="closed";};return {status:readonly(t),connect:r,send:s,close:c}}

export { N };
//# sourceMappingURL=useWebSocket.BYsit1Zw.mjs.map

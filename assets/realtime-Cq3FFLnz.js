import{c as u,s as l}from"./index-BCCHMKmD.js";/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m=u("Minus",[["path",{d:"M5 12h14",key:"1ays0h"}]]);function b(c,i,a){let t=!1,o,r=null;const s=()=>{let e=l.channel(`${c}-${Date.now()}`);for(const n of i)e=e.on("postgres_changes",{event:"*",schema:"public",table:n.table,...n.filter?{filter:n.filter}:{}},()=>a());r=e,e.subscribe((n,f)=>{t||r!==e||(n==="CHANNEL_ERROR"||n==="TIMED_OUT"||n==="CLOSED")&&(window.clearTimeout(o),o=window.setTimeout(()=>{t||r!==e||(r=null,l.removeChannel(e),s())},5e3))})};return s(),()=>{t=!0,window.clearTimeout(o);const e=r;r=null,e&&l.removeChannel(e)}}export{m as M,b as s};

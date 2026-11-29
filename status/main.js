(()=>{var u="openchamber.sdk",T=1;var Qe=`
:root {
  /* Quiet at rest like the app's own thumbs; hover gives a clear grab target. */
  --oc-scrollbar-thumb: color-mix(in srgb, var(--oc-muted, currentColor) 18%, transparent);
  --oc-scrollbar-thumb-hover: color-mix(in srgb, var(--oc-muted, currentColor) 36%, transparent);
  scrollbar-gutter: stable;
}
* {
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
}
:hover, [data-oc-scrolling] {
  scrollbar-color: var(--oc-scrollbar-thumb) transparent;
}
/* Chromium's standard scrollbar properties otherwise override its pseudo-elements. */
@supports selector(::-webkit-scrollbar) {
  *, :hover, [data-oc-scrolling] { scrollbar-width: auto; scrollbar-color: auto; }
  ::-webkit-scrollbar { width: 6px; height: 6px; background: transparent; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 999px;
    min-width: 24px;
    min-height: 24px;
  }
  :hover::-webkit-scrollbar-thumb, [data-oc-scrolling]::-webkit-scrollbar-thumb { background: var(--oc-scrollbar-thumb); }
  ::-webkit-scrollbar-thumb:hover { background: var(--oc-scrollbar-thumb-hover); }
  ::-webkit-scrollbar-corner { background: transparent; }
  ::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
}
@media (forced-colors: active) {
  *, :hover, [data-oc-scrolling] { scrollbar-color: auto; }
  ::-webkit-scrollbar-thumb, ::-webkit-scrollbar-thumb:hover { background: CanvasText; }
}
`;function eo(e){let r=e.documentElement;if(r.hasAttribute("data-oc-scrollbar-activity"))return;r.setAttribute("data-oc-scrollbar-activity","");let s=new WeakMap;e.addEventListener("scroll",(_)=>{let d=_.target===e?r:_.target;if(!(d instanceof Element))return;if(!d.hasAttribute("data-oc-scrolling"))d.setAttribute("data-oc-scrolling","");let S=s.get(d);if(S!==void 0)clearTimeout(S);s.set(d,setTimeout(()=>{s.delete(d),d.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Jo=`(${eo.toString()})(document);`;var Ze=128,qe=65536;var Ie=128;var xe=65536;var et=8000,tt=192000,ot=120000;var to=(e)=>{let r=[],s=0,_=0;return{push:(d)=>{r.push(d),_+=d.length;while(_-s>e&&r.length>1){let S=r.shift();_-=S?.length??0,s=0}},pull:(d)=>{let S=0;while(S<d.length&&r.length>0){let U=r[0],C=Math.min(d.length-S,U.length-s);if(d.set(U.subarray(s,s+C),S),S+=C,s+=C,s>=U.length)r.shift(),_-=U.length,s=0}d.fill(0,S)},clear:()=>{r.length=0,s=0,_=0},get size(){return _-s}}};var so=/^[a-z][a-z0-9-]{0,39}$/;var oo=(e)=>Object(e)===e&&!Array.isArray(e),rt=(e,r)=>Object.keys(e).every((s)=>r.includes(s)),ro=(e)=>String(e)===e&&e.length>=1&&e.length<=60,no=(e)=>String(e)===e&&e.length>=1&&e.length<=80,io=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let r=new Set;for(let s of e){if(!oo(s)||!so.test(s.id)||!ro(s.label))return!1;if(s.disabled!==void 0&&s.disabled!==!0&&s.disabled!==!1)return!1;if(r.has(s.id))return!1;if(r.add(s.id),s.kind==="button"){if(!rt(s,["kind","id","label","disabled"]))return!1;continue}if(s.kind!=="select"||!rt(s,["kind","id","label","value","options","disabled"]))return!1;if(!no(s.value)||!Array.isArray(s.options)||s.options.length<1||s.options.length>16)return!1;let _=new Set;for(let d of s.options){if(!oo(d)||!rt(d,["value","label"])||!no(d.value)||!ro(d.label)||_.has(d.value))return!1;_.add(d.value)}if(!_.has(s.value))return!1}return!0};var ao=["{id}","{segment}","{segments+}"];var Cr=new Set(ao);var co=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var Nr=new Set(co);var ge=20000000,Ue=256;var nt=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,lo=(e,r)=>{if(e.path!==r.path||e.readOnly!==r.readOnly)return!1;if(e.encoding==="text"||r.encoding==="text")return e.encoding==="text"&&r.encoding==="text"&&e.content===r.content;if(e.bytes.byteLength!==r.bytes.byteLength)return!1;for(let s=0;s<e.bytes.byteLength;s+=1)if(e.bytes[s]!==r.bytes[s])return!1;return!0};var _o=/^[A-Za-z0-9_-]{1,80}$/;var po=["left","right","top","bottom"];var Eo=(e,r=0,s={remaining:16000})=>{if(--s.remaining<0||r>=32)return!1;if(e===null)return!0;let _=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let d of _)if(!Eo(d,r+1,s))return!1;return!0},st=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((r)=>/^(0|[1-9]\d*)$/.test(r)&&Number(r)<e.length)&&e.every(st);if(Object(e)===e){let r=Object.getPrototypeOf(e);return(r===null||r===Object.prototype)&&Object.values(e).every(st)}return String(e)===e||Number.isFinite(e)},it=(e)=>{try{if(String(e.id)!==e.id||!_o.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!po.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Eo(e.data)||!st(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var uo=/^[0-9a-f]{7,64}$/i,To=(e)=>uo.test(e),at=255,So=(e,r,s)=>({openCommit:(_)=>To(_)?e({channel:u,v:T,type:"open-commit",id:r(),payload:{sha:_}}):s("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:_})=>{let d=_.trim();if(!d||d.length>at)return s(`Base must contain 1 to ${at} characters.`);return e({channel:u,v:T,type:"open-walkthrough",id:r(),payload:{base:d}})}});var dt=2000;var Ao=["file","directory","other","missing"],lt=(e)=>Boolean(e&&"sessionId"in e),_t=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Ce=500,be=32000,Oo=16000,Ro=128,ho=200,mo=2000,Io=16000,xo=80,go=200,Uo=16000;var Co=2000;var pt=20000,Me=1024,ke=2000000;var Ne=64000,ye=8000,Et=4000;var ut=960000;var bo=999,Mo=1e4,Ee=500,ko=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],No=["stopped","starting","ready","failed"],qo=new Set(ko),yo=(e)=>qo.has(e),Lo=(e)=>e&&yo(e)?e:"HOST_REJECTED",oe=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(oe);if(Object(e)===e)return Object.values(e).every(oe);return!1},vo=(e)=>oe(e)&&JSON.stringify(e).length<=Uo,fo=(e)=>e?.trim().slice(0,go)??"",re=(e)=>{let r=e.id.trim().slice(0,Ro),s=e.title.trim().slice(0,ho),_=e.url.trim().slice(0,mo),d=e.text?.trim().slice(0,Io),S=e.author?.trim().slice(0,xo),U=e.kind==="pull"?"pull":"issue",C={providerId:e.providerId.trim(),id:r,title:s||r,url:_,kind:U};if(d)C.text=d;if(S)C.author=S;if(U==="pull"){let X=fo(e.branches?.head),v=fo(e.branches?.base);if(X&&v)C.branches={head:X,base:v}}if(vo(e.data))C.data=e.data;return C},Tt=(e)=>{let r=re(e);if(e.projectId)r.projectId=e.projectId;if(e.navigation)r.navigation=e.navigation;if(e.worktree)r.worktree=e.worktree;return r},St=(e)=>{let r={text:e.text.trim().slice(0,Oo)};if(e.send)r.send=!0;return r},ft=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(bo,Math.max(0,Math.round(e)))},At=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Mo,Math.max(0,Math.ceil(e)))};var ne=(e)=>e.length>0&&e.length<=Me&&!e.includes("\x00")&&!e.includes("\\");var Le=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>Co)return!1;return!e.split("/").some((s)=>s==="."||s==="..")},er=new Set(No),Ot=(e)=>Boolean(e&&"status"in e&&er.has(String(e.status))&&!("body"in e)),ve=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Rt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),ht=(e)=>Boolean(e&&"written"in e&&e.written===!0),mt=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),tr=new Set(Ao),It=(e)=>Boolean(e&&"kind"in e&&"size"in e&&tr.has(String(e.kind))&&Number.isFinite(e.size)),xt=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),or=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),rr=(e)=>Object(e)===e?e:null,ct=(e)=>String(e)===e&&e.length>0,nr=(e)=>{if(!ct(e.id))return null;if(e.ok===!0){let r={channel:u,v:T,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)r.payload=e.payload;return r}if(e.ok===!1&&ct(e.error))return{channel:u,v:T,type:"result",id:e.id,ok:!1,error:e.error,code:Lo(ct(e.code)?e.code:void 0)};return null},gt=(e)=>{let r=rr(e);if(!r||r.channel!==u||r.v!==T)return null;if(r.type==="result")return nr(r);if(!or.has(String(r.type))||Object(r.payload)!==r.payload)return null;return r};var Po=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),sr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class c extends Error{code;constructor(e,r){super(r);this.name="HostRequestError",this.code=e}}var wo=()=>Promise.reject(new c("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Pe=()=>Promise.reject(new c("BAD_PATH",`File path must be 1 to ${Me} characters without NUL or backslash.`)),we=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new c("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},E=(e)=>(e.value+=1,`oc-${e.value}`),Ut=(e={})=>{let r=e.target??("window"in globalThis?window:null);if(!r)throw new c("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let s=e.acceptSource??((t)=>t===r.parent),_=e.requestTimeoutMs??pt,d=new Set,S=new Set,U=new Set,C=new Set,X=new Set,v=new Set,H=new Set,z=new Set,Te=new Set,Se=new Set,fe=new Set,Q=new Set,Ke=[],ae=null,ce=null,Ae=new Set,Oe=new Set,de=null,le=null,We=!1,Z=new Map,q=new Map,ee=new Map,V=!1,p={value:0},l=null,B=null,_e=!1,pe=!1,Vt=null,P=null,Ft=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},k=(t)=>{r.parent.postMessage(t,"*")},Bt=()=>{if(V||r.parent===r||Q.size===0||l?.features?.lateGenerateResults!==!0)return;k({channel:u,v:T,type:"generate-late-listen"})},O=(t,o)=>{for(let a of t)try{a(o)}catch(i){console.error(i)}},Kt=(t)=>{if(!(t instanceof MessageEvent))return;if(!s(t.source))return;let o=gt(t.data);if(!o)return;if(o.type==="workspace"){let i=q.get(o.payload.subscriptionId);if(i)O([i],o.payload.snapshot);return}if(o.type==="shells"){let i=ee.get(o.payload.subscriptionId);if(i)O([i],o.payload.snapshot);return}if(o.type==="microphone-audio"){P?.queue.push(o.payload.samples);return}if(o.type==="microphone-ended"){let i=P;if(!i)return;P=null,i.release(),O(i.endedListeners,o.payload.reason);return}if(o.type==="ready"){if(l=o.payload,B=Ft(o.payload.session),O(d,o.payload),O(S,o.payload.directory),O(U,o.payload.session),B)O(C,B);if(O(X,o.payload.connection),O(v,o.payload.settings),O(H,o.payload.item),o.payload.block)O(z,o.payload.block);Bt();return}if(o.type==="service-event"){O(Te,o.payload);return}if(o.type==="generate-late"){if(Q.size===0)Ke.push(o.payload);else O(Q,o.payload);return}if(o.type==="directory"){if(l)l={...l,directory:o.payload.directory};O(S,o.payload.directory);return}if(o.type==="session"){if(l)l={...l,session:o.payload.session};if(!o.payload.session)B=null;else if(B?.sessionId!==o.payload.session.id)B=Ft(o.payload.session);O(U,o.payload.session);return}if(o.type==="session-lifecycle"){B=o.payload,O(C,o.payload);return}if(o.type==="connection"){if(l)l={...l,connection:o.payload.connection};O(X,o.payload.connection);return}if(o.type==="settings"){if(l)l={...l,settings:o.payload.settings};O(v,o.payload.settings);return}if(o.type==="item"){if(l)l={...l,item:o.payload.item};O(H,o.payload.item);return}if(o.type==="status-control-event"){O(Se,o.payload);return}if(o.type==="popover-closed"){O(fe,o.payload);return}if(o.type==="action"){let i=(A)=>{if(!V)k({channel:u,v:T,type:"action-result",id:o.id,payload:A})},f=ce;if(!f){i({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>f(o.payload)).then(()=>i({ok:!0}),(A)=>{let R=(A instanceof Error?A.message:String(A)).trim();i({ok:!1,error:(R||"Action failed.").slice(0,Ee)})});return}if(o.type==="file-open"){let i=o.payload;if(le&&lo(le,i))return;le=i,O(Ae,o.payload);return}if(o.type==="file-saved"){O(Oe,o.payload.version);return}if(o.type==="file-snapshot"){let i=(R)=>{if(!V)k({channel:u,v:T,type:"file-snapshot-result",id:o.id,payload:R})},f=(R)=>i({error:(R.trim()||"Could not read the edited file.").slice(0,Ee)}),A=de;if(!A){f("This extension does not edit files.");return}Promise.resolve().then(()=>A(o.payload.purpose)).then((R)=>{if(nt(R)>ge){f(`The file is over ${ge} ${"bytes"in R?"bytes":"characters"}.`);return}if(R.version.length>Ue){f(`The snapshot version is over ${Ue} characters.`);return}i({snapshot:"bytes"in R?{bytes:R.bytes,version:R.version}:{content:R.content,version:R.version}})},(R)=>f(R instanceof Error?R.message:String(R)));return}if(o.type==="resolve"){let i=(A)=>{k({channel:u,v:T,type:"resolve-result",id:o.id,payload:A})},f=ae;if(!f){i({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>f(o.payload)).then((A)=>i({item:A?re(A):null}),(A)=>{let R=(A instanceof Error?A.message:String(A)).trim();i({error:(R||"Command failed.").slice(0,Ee)})});return}let a=Z.get(o.id);if(!a)return;if(clearTimeout(a.timer),Z.delete(o.id),o.ok){a.resolve(o.payload);return}a.reject(new c(o.code,o.error))};r.addEventListener("message",Kt),k({channel:u,v:T,type:"hello"});let b=(t,o=_)=>{if(V||r.parent===r)return Promise.reject(new c("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((a,i)=>{let f=setTimeout(()=>{Z.delete(t.id),i(new c("HOST_TIMEOUT","Host did not answer in time."))},o);Z.set(t.id,{resolve:a,reject:i,timer:f}),k(t)})},g=(t)=>b(t).then(()=>{return}),m={channel:u,v:T},je=(t)=>{if(!V&&r.parent!==r)k(t)},Wt=()=>je({...m,type:"file-save"}),ze=()=>{if(!V&&r.parent!==r)k({...m,type:"microphone-close",id:E(p)})},zo=async()=>{if(P)throw new c("HOST_REJECTED","The microphone is already open in this frame.");if(l?.features?.microphone!==!0)throw new c("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let t=globalThis.AudioContext;if(typeof t!=="function")throw new c("UNSUPPORTED","This frame has no Web Audio.");let o=new t;if(o.sampleRate<et||o.sampleRate>tt)throw o.close().catch(()=>{return}),new c("UNSUPPORTED",`Audio at ${o.sampleRate} Hz is not supported.`);let a=o.state==="suspended"?o.resume().catch(()=>{return}):void 0,i=to(Math.round(o.sampleRate/4)),f=o.createScriptProcessor(1024,1,1);f.onaudioprocess=(G)=>i.pull(G.outputBuffer.getChannelData(0));let A=o.createMediaStreamDestination();f.connect(A);let R=new Set,te={queue:i,endedListeners:R,release:()=>{f.onaudioprocess=null,f.disconnect(),i.clear();for(let G of A.stream.getTracks())G.stop();o.close().catch(()=>{return})}};P=te;try{let G=await b({...m,type:"microphone-open",id:E(p),payload:{sampleRate:o.sampleRate}},ot);if(!G||!("opened"in G)||G.opened!==!0)throw new c("HOST_REJECTED","Host did not open the microphone.");if(await a,P!==te)throw new c("DISCONNECTED","The microphone closed while it was opening.")}catch(G){if(P===te)P=null;throw te.release(),ze(),G}return{stream:A.stream,close:()=>{if(P!==te)return;P=null,te.release(),ze()},onEnded:(G)=>(R.add(G),()=>{R.delete(G)})}},jt=(t)=>{if(!Po(t)||!sr(t))return;t.preventDefault(),Wt()},zt=(t)=>{if(!Po(t)||t.key!=="Escape"||l?.surface!=="popover"||!l.popover)return;t.preventDefault(),Zt(l.popover.id,"escape").catch(()=>{return})},Re=()=>{let t=l?.surface==="popover"?l.popover:void 0;if(!t)return;let o=_e||pe;if(Vt===o)return;Vt=o,qt(t.id,o).catch(()=>{return})},he=()=>{if(l?.surface!=="popover"||_e)return;_e=!0,Re()},Yt=(t)=>{if(l?.surface!=="popover"||t.relatedTarget!==null||!_e)return;_e=!1,Re()},Jt=()=>{if(l?.surface!=="popover"||pe)return;pe=!0,Re()},Qt=()=>{if(l?.surface!=="popover"||!pe)return;pe=!1,Re()},F=(t,o=1024)=>{if(!t.trim()||t.length>o)throw new c("HOST_REJECTED",`Identity must contain 1 to ${o} characters.`)},Ye=async(t)=>{if(t.kind!=="projects")F(t.projectId);let o=await b({...m,type:"workspace-read",id:E(p),payload:t});if(!o||!("kind"in o)||!("state"in o)||o.kind!==t.kind)throw new c("HOST_REJECTED","Host did not return workspace data.");return o},Je=async(t,o)=>{if(t.kind!=="projects")F(t.projectId);let a=E(p);q.set(a,o);try{await g({...m,type:"workspace-subscribe",id:E(p),payload:{subscriptionId:a,query:t}})}catch(i){if(q.delete(a),!V)k({...m,type:"workspace-unsubscribe",id:E(p),payload:{subscriptionId:a}});throw i}return()=>{if(!q.delete(a)||V)return;k({...m,type:"workspace-unsubscribe",id:E(p),payload:{subscriptionId:a}})}},Yo=async(t,o)=>{if(t.kind==="session")F(t.sessionId);if(t.kind==="project")F(t.projectId);let a=E(p);ee.set(a,o);try{await g({...m,type:"shells-subscribe",id:E(p),payload:{subscriptionId:a,scope:t}})}catch(i){if(ee.delete(a),!V)k({...m,type:"shells-unsubscribe",id:E(p),payload:{subscriptionId:a}});throw i}return()=>{if(!ee.delete(a)||V)return;k({...m,type:"shells-unsubscribe",id:E(p),payload:{subscriptionId:a}})}},me=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>Ze))throw new c("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!oe(t.value))throw new c("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>qe)throw new c("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&l?.features?.deviceStorage!==!0)throw new c("UNSUPPORTED","This host does not support device storage.");let o=await b({...m,type:"storage",id:E(p),payload:t});if(!o||!("storage"in o)||o.op!==t.op)throw new c("HOST_REJECTED","Host did not return storage data.");return o},Zt=(t,o)=>l?.features?.popovers!==!0&&!(l?.surface==="popover"&&l.popover?.id===t)?Promise.reject(new c("UNSUPPORTED","This host does not support popovers.")):g({...m,type:"popover-close",id:E(p),payload:o?{id:t,reason:o}:{id:t}}),qt=(t,o)=>l?.features?.popovers!==!0&&!(l?.surface==="popover"&&l.popover?.id===t)?Promise.reject(new c("UNSUPPORTED","This host does not support popovers.")):g({...m,type:"popover-anchor",id:E(p),payload:{id:t,active:o}});return r.addEventListener("keydown",zt,!0),r.addEventListener("pointerover",he),r.addEventListener("pointermove",he),r.addEventListener("pointerout",Yt),r.addEventListener("focus",Jt),r.addEventListener("blur",Qt),{onAction:(t)=>(ce=t,()=>{if(ce===t)ce=null}),listProjects:async()=>{let t=await Ye({kind:"projects"});if(t.kind!=="projects")throw new c("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let o=await Ye({kind:"worktrees",projectId:t});if(o.kind!=="worktrees")throw new c("HOST_REJECTED","Expected worktrees.");return o},listSessions:async(t)=>{let o=await Ye({kind:"sessions",projectId:t});if(o.kind!=="sessions")throw new c("HOST_REJECTED","Expected sessions.");return o},onProjects:(t)=>Je({kind:"projects"},(o)=>{if(o.kind==="projects")t(o)}),onWorktrees:(t,o)=>Je({kind:"worktrees",projectId:t},(a)=>{if(a.kind==="worktrees")o(a)}),onSessions:(t,o)=>Je({kind:"sessions",projectId:t},(a)=>{if(a.kind==="sessions")o(a)}),onRunningShells:(t,o)=>Yo(t,o),readShellOutput:async(t,o)=>{F(t,Ie);let a=o?.cursor;if(a!==void 0&&(!Number.isInteger(a)||a<0))throw new c("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let i=o?.tailBytes;if(i!==void 0&&(!Number.isInteger(i)||i<1||i>xe))throw new c("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${xe}.`);let A=await b({...m,type:"shell-output",id:E(p),payload:{shellId:t,cursor:a,tailBytes:i}});if(!A||typeof A.output!=="string"||!Number.isFinite(A.cursor))throw new c("HOST_REJECTED","Host did not return shell output.");return A},stopShell:async(t)=>{if(F(t,Ie),(await b({...m,type:"shell-stop",id:E(p),payload:{shellId:t}}))?.stopped!==!0)throw new c("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{F(t),await g({...m,type:"open-session",id:E(p),payload:{sessionId:t}})},storage:{get:async(t,o)=>{let a=we(o),i={op:"get",key:t};if(a)i.scope=a;let f=await me(i);return f.op==="get"&&f.found?f.value:void 0},set:async(t,o,a)=>{let i=we(a),f={op:"set",key:t,value:o};if(i)f.scope=i;await me(f)},delete:async(t,o)=>{let a=we(o),i={op:"delete",key:t};if(a)i.scope=a;await me(i)},keys:async(t)=>{let o=we(t),a={op:"keys"};if(o)a.scope=o;let i=await me(a);if(i.op!=="keys")throw new c("HOST_REJECTED","Expected storage keys.");return i.keys}},onReady:(t)=>{if(d.add(t),l)t(l);return()=>{d.delete(t)}},onDirectory:(t)=>{if(S.add(t),l)t(l.directory);return()=>{S.delete(t)}},onSession:(t)=>{if(U.add(t),l)t(l.session);return()=>{U.delete(t)}},onSessionLifecycle:(t)=>{if(C.add(t),B)t(B);return()=>{C.delete(t)}},onConnection:(t)=>{if(X.add(t),l)t(l.connection);return()=>{X.delete(t)}},onSettings:(t)=>{if(v.add(t),l)t(l.settings);return()=>{v.delete(t)}},onItem:(t)=>{if(H.add(t),l)t(l.item);return()=>{H.delete(t)}},onBlock:(t)=>{if(z.add(t),l?.block)t(l.block);return()=>{z.delete(t)}},onServiceEvent:(t)=>(Te.add(t),()=>{Te.delete(t)}),onStatusControl:(t)=>(Se.add(t),()=>{Se.delete(t)}),onPopoverClosed:(t)=>(fe.add(t),()=>{fe.delete(t)}),setStatusControls:(t)=>{if(l?.features?.statusControls!==!0)return Promise.reject(new c("UNSUPPORTED","This host does not support status controls."));if(!io(t))return Promise.reject(new c("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return g({...m,type:"status-controls",id:E(p),payload:{controls:t}})},openPopover:(t)=>{if(l?.features?.popovers!==!0)return Promise.reject(new c("UNSUPPORTED","This host does not support popovers."));if(!it(t))return Promise.reject(new c("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return g({...m,type:"popover-open",id:E(p),payload:t})},closePopover:Zt,setPopoverAnchorActive:qt,onResolve:(t)=>(ae=t,()=>{if(ae===t)ae=null}),toast:(t)=>{let o=t.message.trim();if(!o||o.length>Ce)return Promise.reject(new c("HOST_REJECTED",`Toast message must contain 1 to ${Ce} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>be))return Promise.reject(new c("HOST_REJECTED",`Toast copy text must contain 1 to ${be} characters.`));return g({channel:u,v:T,type:"toast",id:E(p),payload:{...t,message:o}})},openUrl:(t)=>g({channel:u,v:T,type:"open-url",id:E(p),payload:{url:t}}),...So(g,()=>E(p),(t)=>Promise.reject(new c("HOST_REJECTED",t))),answerBlock:(t)=>g({channel:u,v:T,type:"block-answer",id:E(p),payload:{text:t.trim().slice(0,dt)}}),openSurface:(t)=>g({channel:u,v:T,type:"open-surface",id:E(p),payload:{surfaceId:t}}),writeClipboard:(t)=>g({channel:u,v:T,type:"clipboard-write",id:E(p),payload:{text:t}}),compose:(t)=>g({channel:u,v:T,type:"compose",id:E(p),payload:t}),attach:(t)=>g({channel:u,v:T,type:"attach",id:E(p),payload:re(t)}),startSession:async(t)=>{if(t.projectId!==void 0)F(t.projectId);let o=t.worktree;if(o&&o!==!0)if(o.kind==="existing")F(o.directory);else{if(o.name!==void 0)F(o.name,200);if(o.baseBranch!==void 0)F(o.baseBranch,200)}let a=await b({channel:u,v:T,type:"start-session",id:E(p),payload:Tt(t)},e.requestTimeoutMs??180000);if(!lt(a))throw new c("HOST_REJECTED","Host did not return a session.");return a},prompt:(t)=>b({channel:u,v:T,type:"prompt",id:E(p),payload:St(t)}).then((o)=>{if(!_t(o))throw new c("HOST_REJECTED","Host did not return a prompt result.");return o}),sessionLink:(t)=>g({channel:u,v:T,type:"session-link",id:E(p),payload:re(t)}),close:()=>g({channel:u,v:T,type:"close",id:E(p)}),oauthStart:()=>g({channel:u,v:T,type:"oauth-start",id:E(p)}),oauthDisconnect:()=>g({channel:u,v:T,type:"oauth-disconnect",id:E(p)}),request:(t)=>(Le(t.path)?b({channel:u,v:T,type:"request",id:E(p),payload:t}):wo()).then((o)=>{if(!ve(o))throw new c("HOST_REJECTED","Host request result was empty.");return o}),serviceRequest:(t)=>(Le(t.path)?b({channel:u,v:T,type:"service-request",id:E(p),payload:t}):wo()).then((o)=>{if(!ve(o))throw new c("HOST_REJECTED","Host service request result was empty.");return o}),serviceStatus:()=>b({channel:u,v:T,type:"service-status",id:E(p)}).then((t)=>{if(!Ot(t))throw new c("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(ne(t)?b({channel:u,v:T,type:"file-read",id:E(p),payload:{path:t}}):Pe()).then((o)=>{if(!Rt(o))throw new c("HOST_REJECTED","Host did not return file content.");return o}),writeFile:(t,o)=>{if(!ne(t))return Pe();if(o.length>ke)return Promise.reject(new c("FILE_TOO_LARGE",`Content is over ${ke} characters.`));return b({channel:u,v:T,type:"file-write",id:E(p),payload:{path:t,content:o}}).then((a)=>{if(!ht(a))throw new c("HOST_REJECTED","Host did not confirm the write.");return a})},listDir:(t)=>(ne(t)?b({channel:u,v:T,type:"file-list",id:E(p),payload:{path:t}}):Pe()).then((o)=>{if(!mt(o))throw new c("HOST_REJECTED","Host did not return directory entries.");return o}),stat:(t)=>(ne(t)?b({channel:u,v:T,type:"file-stat",id:E(p),payload:{path:t}}):Pe()).then((o)=>{if(!It(o))throw new c("HOST_REJECTED","Host did not return file status.");return o}),generate:(t)=>{let o=t.prompt.trim(),a=t.system?.trim();if(o.length===0||o.length>Ne)return Promise.reject(new c("HOST_REJECTED",`Prompt must be 1 to ${Ne} characters.`));if(a!==void 0&&(a.length===0||a.length>ye))return Promise.reject(new c("HOST_REJECTED",`System prompt must be 1 to ${ye} characters.`));let i=t.maxOutputTokens===void 0?void 0:Math.min(Et,Math.max(1,Math.floor(t.maxOutputTokens)));if(i!==void 0&&!Number.isFinite(i))return Promise.reject(new c("HOST_REJECTED","maxOutputTokens must be a number."));let f={prompt:o};if(a!==void 0)f.system=a;if(i!==void 0)f.maxOutputTokens=i;return b({channel:u,v:T,type:"generate",id:E(p),payload:f},e.requestTimeoutMs??ut).then((A)=>{if(!xt(A))throw new c("HOST_REJECTED","Host did not return generated text.");return A})},onLateGenerateResult:(t)=>{Q.add(t);for(let o of Ke.splice(0))O([t],o);return Bt(),()=>{Q.delete(t)}},openMicrophone:zo,setBadge:(t)=>g({channel:u,v:T,type:"badge",id:E(p),payload:{count:ft(t)}}),setHeight:(t)=>g({channel:u,v:T,type:"resize",id:E(p),payload:{height:At(t)}}),onFileOpen:(t)=>{if(Ae.add(t),!We)We=!0,r.addEventListener("keydown",jt,!0);if(le)t(le);return()=>{Ae.delete(t)}},onFileSnapshot:(t)=>(de=t,()=>{if(de===t)de=null}),onFileSaved:(t)=>(Oe.add(t),()=>{Oe.delete(t)}),reportFileChange:(t)=>je({...m,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:Wt,reportFileUnsupported:()=>je({...m,type:"file-unsupported"}),dispose:()=>{for(let t of q.keys())k({...m,type:"workspace-unsubscribe",id:E(p),payload:{subscriptionId:t}});q.clear();for(let t of ee.keys())k({...m,type:"shells-unsubscribe",id:E(p),payload:{subscriptionId:t}});if(ee.clear(),P)ze(),P.release(),P=null;if(V=!0,ae=null,ce=null,de=null,Ae.clear(),Oe.clear(),We)r.removeEventListener("keydown",jt,!0);r.removeEventListener("message",Kt),r.removeEventListener("keydown",zt,!0),r.removeEventListener("pointerover",he),r.removeEventListener("pointermove",he),r.removeEventListener("pointerout",Yt),r.removeEventListener("focus",Jt),r.removeEventListener("blur",Qt);for(let t of Z.values())clearTimeout(t.timer),t.reject(new c("HOST_UNAVAILABLE","Host client was disposed."));Z.clear(),d.clear(),S.clear(),U.clear(),C.clear(),X.clear(),v.clear(),H.clear(),z.clear(),Te.clear(),Se.clear(),fe.clear(),Q.clear(),Ke.length=0}}};var Do=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Qr=new Set(Do);var Go=["none","agent","user"];var qr=new Set(Go);var ir=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],ar=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Xo=(e,r)=>{r.style.colorScheme=e.mode;for(let[s,_]of ir)r.style.setProperty(s,e.tokens[_]);for(let[s,_,d]of ar){let S=e.tokens[d]??"";r.style.setProperty(s,S),r.style.setProperty(_,S)}r.style.setProperty("font-family",e.tokens.font),r.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),r.style.setProperty("line-height","1.45"),r.style.setProperty("color",e.tokens.foreground)},Ct=(e,r)=>{if(Xo(e.theme,r),r.dataset)r.dataset.ocSurface=e.surface,r.dataset.ocTheme=e.theme.mode};var cr={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},h=(e,r)=>`var(--${e}, var(--oc-${cr[e]}, ${r}))`,W=h("surface-background","transparent"),Ge=h("surface-elevated","transparent"),se=h("surface-elevated-foreground","inherit"),w=h("surface-foreground","inherit"),I=h("surface-muted-foreground","gray"),dr=h("surface-muted","transparent"),Y=h("interactive-border","currentColor"),N=h("interactive-hover","transparent"),J=h("interactive-active","transparent"),bt=h("interactive-selection","transparent"),Mt=h("interactive-selection-foreground","inherit"),K=h("primary","currentColor"),kt=h("primary-text","inherit"),Nt=h("error-text","inherit"),lr=h("font-sans","inherit"),yt=h("font-mono","monospace"),Fo=h("radius","9px"),Lt=`calc(${Fo} - 2px)`,$o=`calc(${Fo} - 4px)`,x=(e,r,s="transparent")=>`color-mix(in srgb, ${e} ${r}%, ${s})`,Ho=`background-image: linear-gradient(${N}, ${N});`,vt=(e,r="0.5px")=>`box-shadow: inset 0 0 0 ${r} ${e}, var(--oc-sdk-field-lift);`,Pt="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Vo="box-shadow: var(--oc-sdk-lit);",wt=`inset 0 0.5px 0 0 ${x(w,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,_r=`
:root {
  --oc-sdk-edge: ${x(w,16)};
  --oc-sdk-field-bg: ${Ge};
  --oc-sdk-raised-bg: ${W};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${x(w,14)};
  --oc-sdk-field-bg: ${x(W,50,Ge)};
  --oc-sdk-raised-bg: ${Ge};
  --oc-sdk-field-lift: ${wt};
  --oc-sdk-raised-lift: ${wt};
  --oc-sdk-lit: ${wt};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,De=(e)=>{let r=h(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${r}; --oc-sdk-tone-text: ${h(`${e}-text`,"inherit")}; }`},n=(e)=>`calc(${e}rem / 14)`,pr=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${n(8)}; height: ${n(32)}; padding: 0 ${n(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${n(6)}; height: ${n(28)}; padding: 0 ${n(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${n(4)}; height: ${n(24)}; padding: 0 ${n(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${n(14)}; height: ${n(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${n(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${n(32)}; padding: 0 ${n(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${n(8)} ${n(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${n(34)}; padding-right: ${n(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${n(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${n(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${n(24)}; height: ${n(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${n(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${n(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${n(28)}; padding: 0 ${n(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${n(2)}; min-width: ${n(160)}; max-width: calc(100vw - ${n(16)}); max-height: min(${n(320)}, calc(100vh - ${n(16)})); overflow: auto; padding: ${n(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${n(2)} ${n(2)} ${n(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${n(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${n(8)}; width: 100%; padding: ${n(6)} ${n(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${n(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${n(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${n(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${n(14)}; height: ${n(14)}; margin-top: ${n(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${n(36)}; height: ${n(20)}; --oc-sdk-thumb-travel: ${n(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${n(2)}; left: ${n(2)}; width: ${n(16)}; height: ${n(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${n(2)}; padding: ${n(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${n(6)}; height: ${n(28)}; padding: 0 ${n(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${n(1)} ${n(6)}; font-size: ${n(11)}; font-weight: 500; line-height: ${n(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${n(8)}; width: 100%; padding: ${n(6)} ${n(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${n(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${n(16)} ${n(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${n(4)}; padding: ${n(40)} ${n(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${n(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${n(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${n(16)}; height: ${n(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${n(12)}; height: ${n(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${n(12)}; padding: ${n(8)} ${n(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${n(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${n(8)}; width: 100%; margin: ${n(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${n(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${n(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${n(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${n(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${n(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${n(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${n(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${n(36)}; height: ${n(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${n(44)}; }
  .oc-sdk-check { min-height: ${n(36)}; padding: ${n(8)} 0; }
}
`,Bo=`${_r}
.oc-sdk { color: ${w}; font-family: ${lr}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Ho} }
.oc-sdk-mono { font-family: ${yt}; }
.oc-sdk-muted { color: ${I}; }
${De("success")}${De("warning")}${De("error")}${De("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${K}; --oc-sdk-tone-text: ${kt}; }

.oc-sdk-btn { border-radius: ${Lt}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${$o}; }
.oc-sdk-btn[data-variant="default"] { color: ${kt}; background: ${x(K,10,W)}; border-color: ${x(K,12)}; ${Vo} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${x(K,16,W)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${x(K,22,W)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${dr}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${N}, ${N}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${J}, ${J}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${se}; ${Pt} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${N}, ${N}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${J}, ${J}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${N}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${J}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${h("status-error","red")}; color: ${Nt}; background: ${x("var(--oc-sdk-tone)",7,W)}; border-color: ${x("var(--oc-sdk-tone)",12)}; ${Vo} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${x("var(--oc-sdk-tone)",9,W)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${x("var(--oc-sdk-tone)",11,W)}; box-shadow: none; }

.oc-sdk-field-note { color: ${I}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Nt}; }
.oc-sdk-input { border-radius: ${Lt}; background: var(--oc-sdk-field-bg); color: ${se}; ${vt("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${I}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${N}, ${N}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${vt(x(w,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${vt(h("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${yt}; }

.oc-sdk-search-icon { color: ${I}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${K}; }
.oc-sdk-search-clear { border-radius: ${$o}; color: ${I}; }
.oc-sdk-search-clear:hover { background: ${N}; color: ${w}; }

.oc-sdk-trigger { border-radius: ${Lt}; background: var(--oc-sdk-raised-bg); color: ${se}; ${Pt} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${N}, ${N}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${J}, ${J}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${I}; }
.oc-sdk-trigger-chevron { color: ${I}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${se}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Ge}; background-clip: padding-box; color: ${se}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${N}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${bt}; color: ${Mt}; }
.oc-sdk-option-check { color: ${w}; }
.oc-sdk-option[data-destructive="true"] { color: ${Nt}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${x(h("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${I}; }
.oc-sdk-popup-empty { color: ${I}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Y}; border-radius: 4px; color: ${w}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${x(w,60,Y)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Y}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${W}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${K}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Ho} }
.oc-sdk-check-desc { color: ${I}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${x(w,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${I}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${w}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Mt}; background: ${bt}; border-color: ${Y}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${se}; background: var(--oc-sdk-raised-bg); ${Pt} }
.oc-sdk-tab-count { color: ${I}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${x(w,6)}; color: ${I}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${x("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${N}; }
.oc-sdk-row[aria-selected="true"] { background: ${bt}; color: ${Mt}; }
.oc-sdk-row-lead { font-family: ${yt}; color: ${I}; }
.oc-sdk-row-sub { color: ${I}; }
.oc-sdk-row-meta { color: ${I}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${I}; }

.oc-sdk-empty-body { color: ${I}; }

.oc-sdk-spinner { color: ${I}; }
.oc-sdk-spinner-ring { border-color: ${Y}; border-top-color: ${K}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${x("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${I}; }

.oc-sdk-separator { color: ${I}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${x(Y,40)}; }

.oc-sdk-progress-label { color: ${I}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${x(w,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${K}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${h("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${h("success-text","inherit")}; }

.oc-sdk-text a { color: ${kt}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${x(Y,60)}; }
`,M=`
${Qe}
${pr}
${Bo}`;function Fe(e){if(!Number.isFinite(e)||e<=0)return"$0.00";if(e<0.01)return`$${e.toFixed(4)}`;if(e<10)return`$${e.toFixed(2)}`;return`$${e.toLocaleString("en-US",{maximumFractionDigits:0})}`}function Ko(e,r=Date.now()){let s=Math.max(0,r-e);if(s<45000)return"just now";let _=Math.round(s/60000);if(_<60)return`${_}m ago`;let d=Math.round(_/60);if(d<24)return`${d}h ago`;return`${Math.round(d/24)}d ago`}function Gt(e,r=Date.now()){let s=e-r;if(s<=0)return"reset due";let _=Math.floor(s/60000);if(_<60)return`${_}m`;let d=Math.floor(_/60);if(d<48)return`${d}h ${_%60}m`;return`${Math.floor(d/24)}d ${d%24}h`}var Be=Ut(),Xt=document.querySelector("#root"),D=(e,r,s)=>{let _=document.createElement(e);if(r)_.className=r;if(s!==void 0)_.textContent=s;return _},Wo=!1,$t=0,Ht="";async function jo(){let e=++$t;try{let r={days:"14"};if(Ht)r.path=Ht;let s=await Be.serviceRequest({method:"GET",path:"/summary",query:r});if(e!==$t)return;let _=JSON.parse(s.body);if(!_.ok){Xt.replaceChildren(D("div","empty",_.error.code==="DB_MISSING"?"Tracker database not found.":_.error.message));return}let d=_.data,S=d.plan,U=S?.weeklyPercent??null,C=D("div","row1");C.append(D("span","name","Muse"),D("span","today",`${Fe(d.spend.today)} today`));let X=D("div","row2");X.append(D("span","",U===null?"no weekly limit":`${Math.round(U)}% of week`),D("span","",S?.weeklyResetsAt?Gt(S.weeklyResetsAt)==="reset due"?"reset due":`resets in ${Gt(S.weeklyResetsAt)}`:`${Fe(d.spend.last7)} / 7d`));let v=[C,X];if(U!==null){let H=D("div","bar"),z=D("div",U>=90?"fill warning":"fill");z.style.width=`${Math.max(2,Math.min(100,U))}%`,H.append(z),v.push(H)}if(S){let H=D("div","row2");H.append(D("span","",`${Fe(d.spend.last30)} / 30d`),D("span","",`pushed ${Ko(S.recordedAt)}`)),v.push(H)}Xt.replaceChildren(...v),Be.setHeight(v.length>2?92:64).catch(()=>{return})}catch(r){if(e!==$t)return;let s=r instanceof c?r.code:"";Xt.replaceChildren(D("div","empty",s==="NO_SERVICE"?"Approve the Muse Spend service.":"Muse spend unavailable."))}}Be.onReady((e)=>{if(Ct(e,document.documentElement),Wo)return;Wo=!0,(async()=>{let r=await Be.storage.get("settings");if(r&&typeof r.dbPath==="string")Ht=r.dbPath;await jo()})(),window.setInterval(()=>{if(document.visibilityState==="visible")jo()},120000)});})();

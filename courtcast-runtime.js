/* CourtCast 13 shared browser runtime. No external requests or media storage. */
(function(root){'use strict';
function text(el,value){if(el&&el.textContent!==value)el.textContent=value}
function live(video){return !!video?.srcObject?.getVideoTracks?.().some(t=>t.readyState==='live')}
function play(video){try{return Promise.resolve(video.play()).then(()=>true,()=>false)}catch{return Promise.resolve(false)}}
function cleanPairUrl(href){const u=new URL(href);for(const key of ['r','k','cc_receiver','cc_key','receiver','key'])u.searchParams.delete(key);const h=new URLSearchParams(u.hash.slice(1));if(h.has('receiver')||h.has('key'))u.hash='';return u.pathname+u.search+u.hash}
function captureError(e){switch(e?.name){case 'NotAllowedError':return 'Screen sharing was canceled, denied or blocked. Tap Start sharing to try again.';case 'InvalidStateError':return 'Open CourtCast in the foreground and tap Start sharing again.';case 'NotReadableError':return 'The operating system could not start capture. Close other capture apps and retry.';case 'NotFoundError':return 'No shareable screen or window was found.';case 'OverconstrainedError':return 'This capture quality is not supported. Try a different quality preset.';default:return 'Capture failed: '+String(e?.message||'Unknown browser error')}}
function preference(key,fallback){try{const v=root.localStorage.getItem(key);return v==='on'?true:v==='off'?false:fallback}catch{return fallback}}
function savePreference(key,value){try{root.localStorage.setItem(key,value?'on':'off')}catch{}}
Object.defineProperty(root,'CCRuntime',{value:Object.freeze({text,live,play,cleanPairUrl,captureError,preference,savePreference}),writable:false,configurable:false});
})(globalThis);

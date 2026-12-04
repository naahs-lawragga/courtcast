(function(root){'use strict';
const peer=v=>typeof v==='string'&&/^[A-Za-z0-9_-]{1,100}$/.test(v);
const token=v=>typeof v==='string'&&/^[a-f0-9]{32}$/.test(v);
function makePairUrl(receiver,key,base){if(!peer(receiver)||!token(key))throw Error('Invalid invitation');const u=new URL('pair.html',base);u.search='';u.hash='';u.searchParams.set('receiver',receiver);u.searchParams.set('key',key);return u.href}
function readPairUrl(href){try{const u=new URL(href),receiver=u.searchParams.get('receiver'),key=u.searchParams.get('key');return peer(receiver)&&token(key)?{receiver,key}:null}catch{return null}}
Object.defineProperty(root,'CCPairLink',{value:Object.freeze({makePairUrl,readPairUrl}),configurable:false,writable:false});
})(globalThis);
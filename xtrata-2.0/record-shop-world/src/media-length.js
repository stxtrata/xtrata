// Running length of a song from the start of its file, so the shop can learn a length from a cued opening without
// downloading the whole song. WebM/Matroska only: the header's Segment Info carries Duration (in TimecodeScale units).
// Returns seconds, or null when the header does not say (e.g. a live-recorded WebM, or any other format).
export function webmSeconds(bytes){
  if(!bytes||bytes.length<16||bytes[0]!==0x1a||bytes[1]!==0x45||bytes[2]!==0xdf||bytes[3]!==0xa3)return null; // EBML magic
  const lim=Math.min(bytes.length,16384);let scale=1e6,dur=null;
  const vsize=i=>{const b=bytes[i];let len=1,m=0x80;while(len<=8&&!(b&m)){m>>=1;len++;}if(len>8)return null;let v=b&(m-1);for(let k=1;k<len;k++)v=v*256+bytes[i+k];return {len,v};};
  for(let i=4;i<lim-12;i++){
    if(bytes[i]===0x1f&&bytes[i+1]===0x43&&bytes[i+2]===0xb6&&bytes[i+3]===0x75)break;                          // first Cluster: header is over
    if(bytes[i]===0x2a&&bytes[i+1]===0xd7&&bytes[i+2]===0xb1){const s=vsize(i+3);if(s&&s.v>=1&&s.v<=8){let v=0;for(let k=0;k<s.v;k++)v=v*256+bytes[i+3+s.len+k];if(v>0)scale=v;}}
    else if(bytes[i]===0x44&&bytes[i+1]===0x89){const s=vsize(i+2);if(s&&(s.v===4||s.v===8)){const at=i+2+s.len,dv=new DataView(bytes.buffer,bytes.byteOffset+at,s.v);dur=s.v===4?dv.getFloat32(0):dv.getFloat64(0);}}
  }
  if(dur==null||!isFinite(dur))return null;const sec=dur*scale/1e9;return sec>=1&&sec<=3*3600?Math.round(sec*10)/10:null;
}
export function b64Head(b64,n=16384){const s=b64.slice(0,Math.ceil(n/3)*4).replace(/[^A-Za-z0-9+/]/g,'');const t=s.slice(0,s.length-s.length%4),bin=atob(t),u=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)u[k]=bin.charCodeAt(k);return u;}

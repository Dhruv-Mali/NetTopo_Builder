import type {Neighbor} from './types';
export function parseGeneric(raw:string):Neighbor[]{
 const lines=raw.split(/\r?\n/); const out:Neighbor[]=[]; let cur:Partial<Neighbor>={vendor:'Generic'};
 const push=()=>{if(cur.hostname){out.push({localPort:cur.localPort||'unknown',hostname:cur.hostname,remotePort:cur.remotePort||'unknown',capabilities:cur.capabilities||'',managementIp:cur.managementIp||'',description:cur.description||'',vendor:cur.vendor||'Generic'});}cur={vendor:'Generic'};};
 for(const line of lines){let m:RegExpMatchArray|null;
 if((m=line.match(/^\s*(?:Local Intf|Local Intrfce|Local Interface|Local Port|Local Port ID)\s*[:.]\s*(.+)$/i))){if(cur.hostname)push();cur.localPort=m[1].trim();}
 else if((m=line.match(/^\s*(?:System Name|Neighbor|Remote System Name|System name)\s*[:.]\s*(.+)$/i))){if(cur.hostname)push();cur.hostname=m[1].trim();}
 else if((m=line.match(/^\s*(?:Port id|Port ID|Port Description|Remote Port|Port)\s*[:.]\s*(.+)$/i)))cur.remotePort=m[1].trim();
 else if((m=line.match(/^\s*(?:Management Address|Management IP|IP address)\s*[:.]\s*(.+)$/i)))cur.managementIp=m[1].trim().replace(/[(),]/g,'');
 else if((m=line.match(/^\s*(?:System Description|Description|Platform)\s*[:.]\s*(.+)$/i)))cur.description=m[1].trim();
 else if((m=line.match(/^\s*(?:System Capabilities|Capabilities)\s*[:.]\s*(.+)$/i)))cur.capabilities=m[1].trim();
 }
 push();
 // Cisco table fallback: Device ID / Local Intrfce / Hold-time / Capability / Port ID
 if(!out.length){for(const line of lines){const m=line.match(/^\s*(\S+)\s+(Gi\S+|Te\S+|Eth\S+|Fa\S+|Po\S+|1\/\S+)\s+\d+\s+([BRW]\S*)\s+(\S+)\s*$/i);if(m)out.push({hostname:m[1],localPort:m[2],capabilities:m[3],remotePort:m[4],managementIp:'',description:'',vendor:'Generic'});}}
 return out;
}

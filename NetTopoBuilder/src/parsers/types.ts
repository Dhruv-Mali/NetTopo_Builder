export type DeviceType='Switch'|'Firewall'|'Router'|'Server'|'Cloud'|'Generic';
export interface Neighbor {localPort:string;hostname:string;remotePort:string;capabilities:string;managementIp:string;description:string;vendor:string}
export interface ParseResult {vendor:string;neighbors:Neighbor[]}

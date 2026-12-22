/// <reference types="vite/client" />
declare global { interface Window { desktop?: { save:(data:unknown)=>Promise<string|null>; saveAs:(data:unknown)=>Promise<string|null>; open:()=>Promise<{path:string;data:any}|null> } } }
export {};

import {contextBridge,ipcRenderer} from 'electron';
contextBridge.exposeInMainWorld('desktop',{save:(data:unknown)=>ipcRenderer.invoke('project:save',data),saveAs:(data:unknown)=>ipcRenderer.invoke('project:saveAs',data),open:()=>ipcRenderer.invoke('project:open')});

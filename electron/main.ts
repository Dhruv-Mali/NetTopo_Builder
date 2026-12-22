import { app, BrowserWindow, dialog, ipcMain } from 'electron';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
let win: BrowserWindow;
function createWindow(){win=new BrowserWindow({width:1500,height:950,minWidth:1100,minHeight:700,backgroundColor:'#0b1220',title:'NetTopo Builder',webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,nodeIntegration:false}}); if(!app.isPackaged) win.loadURL('http://localhost:5173'); else win.loadFile(path.join(__dirname,'../dist/index.html'));}
app.whenReady().then(()=>{createWindow();app.on('activate',()=>{if(BrowserWindow.getAllWindows().length===0)createWindow();});}); app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit();});
ipcMain.handle('project:save',async(_e,data)=>{const r=await dialog.showSaveDialog(win,{title:'Save NetTopo project',defaultPath:'network.ntopo',filters:[{name:'NetTopo Project',extensions:['ntopo']}]});if(r.canceled||!r.filePath)return null;await writeFile(r.filePath,JSON.stringify(data,null,2),'utf8');return r.filePath;});
ipcMain.handle('project:open',async()=>{const r=await dialog.showOpenDialog(win,{filters:[{name:'NetTopo Project',extensions:['ntopo','json']}] ,properties:['openFile']});if(r.canceled||!r.filePaths[0])return null;return {path:r.filePaths[0],data:JSON.parse(await readFile(r.filePaths[0],'utf8'))};});
ipcMain.handle('project:saveAs',async(_e,data)=>{const r=await dialog.showSaveDialog(win,{defaultPath:'network.ntopo',filters:[{name:'NetTopo Project',extensions:['ntopo']}]});if(r.canceled||!r.filePath)return null;await writeFile(r.filePath,JSON.stringify(data,null,2),'utf8');return r.filePath;});

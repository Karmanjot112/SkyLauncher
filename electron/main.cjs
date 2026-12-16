const {app,BrowserWindow,ipcMain,dialog,shell}=require('electron');
const path=require('path'), fs=require('fs');
const dataDir=path.join(app.getPath('userData'),'SkyLauncher');
const profilesFile=path.join(dataDir,'profiles.json');
function ensure(){fs.mkdirSync(dataDir,{recursive:true});if(!fs.existsSync(profilesFile))fs.writeFileSync(profilesFile,JSON.stringify([{id:'default',name:'My Minecraft',username:'Player',type:'offline',version:'1.20.4',created:Date.now()}],null,2));}
function read(){ensure();return JSON.parse(fs.readFileSync(profilesFile,'utf8'))}
function write(p){ensure();fs.writeFileSync(profilesFile,JSON.stringify(p,null,2))}
function win(){const w=new BrowserWindow({width:1440,height:900,minWidth:1050,minHeight:680,backgroundColor:'#080d1c',webPreferences:{preload:path.join(__dirname,'preload.cjs'),contextIsolation:true,nodeIntegration:false}});if(!app.isPackaged)w.loadURL('http://localhost:5173');else w.loadFile(path.join(__dirname,'../dist/index.html'));}
app.whenReady().then(()=>{ensure();win();app.on('activate',()=>{if(!BrowserWindow.getAllWindows().length)win()})});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()});
ipcMain.handle('profiles:list',()=>read());
ipcMain.handle('profiles:save',(_,p)=>{if(!Array.isArray(p))throw Error('Invalid profile data');write(p);return true});
ipcMain.handle('files:skin',async()=>{const r=await dialog.showOpenDialog({properties:['openFile'],filters:[{name:'Minecraft skin',extensions:['png']}]});return r.canceled?null:r.filePaths[0]});
ipcMain.handle('app:dataDir',()=>dataDir);
ipcMain.handle('app:openPath',(_,p)=>shell.openPath(p));

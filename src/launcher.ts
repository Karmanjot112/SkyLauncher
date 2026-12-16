import {Client} from 'minecraft-launcher-core';
export async function launchMinecraft(username:string,version:string,onStatus:(s:string)=>void){
 const launcher=new Client();
 const root=window.localStorage.getItem('sky-game-dir')||undefined;
 const opts:any={authorization:{access_token:'',client_token:'skylauncher-local',uuid:'00000000-0000-0000-0000-000000000000',name:username,user_properties:'{}',meta:{type:'offline',username}},root,version:{number:version,type:'release'},memory:{max:'4G',min:'1G'},javaPath:undefined};
 launcher.on('debug',(e:string)=>onStatus(String(e).slice(0,180)));
 launcher.on('progress',(e:any)=>onStatus(`Downloading ${e.type||'Minecraft'}: ${e.task||''} ${e.total?Math.round(e.task/e.total*100)+'%':''}`));
 launcher.on('data',(e:string)=>onStatus(String(e).slice(0,180)));
 launcher.on('close',()=>onStatus('Minecraft closed.'));
 launcher.on('error',(e:Error)=>onStatus('Minecraft error: '+e.message));
 onStatus('Downloading required Minecraft files if needed…');
 await launcher.launch(opts);
}
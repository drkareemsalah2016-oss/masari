import {safeState,diffStates,applyOperations} from './sync-data.js';
const CONFIG_KEY='masariSyncV1',QUEUE_KEY='masariSyncOutboxV1',BACKUP_KEY='masariBeforeSyncV1';
export class SyncClient{
 constructor({getState,onRemote,onStatus=()=>{},fetcher=globalThis.fetch.bind(globalThis),storage=globalThis.localStorage,online=()=>globalThis.navigator?.onLine!==false,autoPoll=true}){
  Object.assign(this,{getState,onRemote,onStatus,fetcher,storage,online,autoPoll});this.config=this.read(CONFIG_KEY,{token:null,revision:-1});this.queue=this.read(QUEUE_KEY,[]);if(!Array.isArray(this.queue))this.queue=[];this.lastLocal=safeState(getState());this.phase=this.config.token?'syncing':'disconnected';this.busy=false;this.emit();
 }
 read(key,fallback){try{return JSON.parse(this.storage.getItem(key)||'null')||fallback}catch{return fallback}}
 persist(){this.storage.setItem(CONFIG_KEY,JSON.stringify(this.config));this.storage.setItem(QUEUE_KEY,JSON.stringify(this.queue))}
 get connected(){return !!this.config.token}
 emit(message=''){this.message=message;this.onStatus({connected:this.connected,phase:this.phase,pending:this.queue.length,lastSync:this.lastSync||null,message})}
 async request(path,{token=this.config.token,method='GET',body=null,revision=null}={}){
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12000),headers={};if(token)headers.Authorization='Bearer '+token;if(body)headers['Content-Type']='application/json';if(revision!==null)headers['If-None-Match']='"'+revision+'"';
  try{const response=await this.fetcher('/api/sync/'+path,{method,headers,body:body?JSON.stringify(body):undefined,signal:controller.signal,credentials:'omit',cache:'no-store'});if(response.status===304)return null;let data;try{data=await response.json()}catch{throw new Error('تعذر قراءة رد المزامنة.')}if(!response.ok)throw new Error(data.error||'تعذرت المزامنة.');return data}finally{clearTimeout(timeout)}
 }
 accept(data){if(!data)return;let merged=safeState(data.state);for(const item of this.queue)merged=applyOperations(merged,item.operations);this.config.revision=data.revision;this.config.updatedAt=data.updatedAt;this.lastLocal=safeState(merged);this.onRemote(merged);this.lastSync=new Date().toISOString();this.phase='connected';this.persist();this.emit()}
 record(value){const next=safeState(value),operations=diffStates(this.lastLocal,next);this.lastLocal=next;if(!this.connected||!operations.length)return;
  let chunk=[];for(const op of operations){if(chunk.length>=180||JSON.stringify([...chunk,op]).length>180000){this.enqueue(chunk);chunk=[]}chunk.push(op)}if(chunk.length)this.enqueue(chunk);this.persist();this.phase=this.online()?'syncing':'offline';this.emit();clearTimeout(this.flushTimer);this.flushTimer=setTimeout(()=>this.flush(),180);
 }
 enqueue(operations){const last=this.queue.at(-1);if(last&&!last.sent){const combined=new Map([...last.operations,...operations].map(op=>[JSON.stringify(op.path),op]));if(combined.size<=180&&JSON.stringify([...combined.values()]).length<180000){last.operations=[...combined.values()];return}}this.queue.push({mutationId:crypto.randomUUID(),operations,sent:false})}
 async create(){this.phase='syncing';this.emit();try{const data=await this.request('create',{token:null,method:'POST',body:{state:safeState(this.getState())}});this.config={token:data.token,revision:data.revision};this.queue=[];this.accept(data);return this.shareLink()}catch(error){this.phase=this.online()?'error':'offline';this.emit(error.message);throw error}}
 async join(value){let token=String(value).trim();try{const url=new URL(token);token=new URLSearchParams(url.hash.slice(1)).get('sync')||''}catch{}if(!/^[A-Za-z0-9_-]{43}$/.test(token))throw new Error('الصق رابط المزامنة الخاص كاملًا.');if(token===this.config.token){await this.refresh();return}
  this.phase='syncing';this.emit();try{const data=await this.request('state',{token});this.storage.setItem(BACKUP_KEY,JSON.stringify({state:safeState(this.getState()),date:new Date().toISOString()}));this.config={token,revision:data.revision};this.queue=[];this.accept(data)}catch(error){this.phase=this.online()?'error':'offline';this.emit(error.message);throw error}
 }
 shareLink(){if(!this.connected)return '';const url=new URL(globalThis.location?.href||'https://masari.invalid/');url.hash='sync='+this.config.token;return url.href}
 disconnect(){this.config={token:null,revision:-1};this.queue=[];this.phase='disconnected';this.lastLocal=safeState(this.getState());this.persist();this.emit()}
 restoreBackup(){const backup=this.read(BACKUP_KEY,null);if(!backup?.state)return false;this.disconnect();this.lastLocal=safeState(backup.state);this.onRemote(this.lastLocal);this.emit();return true}
 hasBackup(){return !!this.read(BACKUP_KEY,null)?.state}
 async flush(){if(this.busy||!this.connected)return;if(!this.online()){this.phase='offline';this.emit();return}this.busy=true;const token=this.config.token;
  try{while(this.queue.length&&token===this.config.token){const item=this.queue[0];item.sent=true;this.persist();this.phase='syncing';this.emit();const data=await this.request('state',{token,method:'PATCH',body:{mutationId:item.mutationId,operations:item.operations}});if(token!==this.config.token)break;this.queue.shift();this.accept(data)}}catch(error){this.phase=this.online()?'error':'offline';this.emit(error.message)}finally{this.busy=false}
 }
 async refresh(){if(!this.connected||this.busy)return;if(!this.online()){this.phase='offline';this.emit();return}await this.flush();if(this.queue.length||this.busy||!this.connected)return;this.busy=true;const token=this.config.token;try{const data=await this.request('state',{token,revision:this.config.revision});if(token!==this.config.token)return;if(data)this.accept(data);else{this.lastSync=new Date().toISOString();this.phase='connected';this.emit()}}catch(error){this.phase=this.online()?'error':'offline';this.emit(error.message)}finally{this.busy=false}}
 start(){if(this.autoPoll){this.poll=setInterval(()=>{if(!globalThis.document||document.visibilityState==='visible')this.refresh()},4500);this.wake=()=>this.refresh();globalThis.addEventListener?.('online',this.wake);globalThis.addEventListener?.('focus',this.wake);globalThis.document?.addEventListener('visibilitychange',this.wake)}this.refresh()}
 dispose(){clearInterval(this.poll);clearTimeout(this.flushTimer);globalThis.removeEventListener?.('online',this.wake);globalThis.removeEventListener?.('focus',this.wake);globalThis.document?.removeEventListener('visibilitychange',this.wake)}
}

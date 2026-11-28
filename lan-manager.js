'use strict';
const $=id=>document.getElementById(id), key='lele.lan.v1.';
function read(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
function write(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
let logs=read(key+'logs',[]);if(!Array.isArray(logs))logs=[];logs=logs.filter(x=>typeof x==='string').slice(0,30);
const oldName=read('lele.wifi.v1.name','樂樂的家');const data=read(key+'data',{});$('name').value=typeof data?.name==='string'?data.name:typeof oldName==='string'?oldName:'樂樂的家';$('wifi').value=['same','different','unknown'].includes(data?.wifi)?data.wifi:'unknown';
function render(){ $('logs').replaceChildren(...logs.map(x=>{const li=document.createElement('li');li.textContent=x;return li})) }
function log(s){logs.unshift(new Date().toLocaleString('zh-TW')+' · '+s);logs=logs.slice(0,30);write(key+'logs',logs);render()}
function check(){const s=navigator.onLine?'瀏覽器顯示可能在線':'瀏覽器顯示離線';$('network').textContent=s;$('cache').textContent=navigator.serviceWorker?.controller?'Service Worker 已接管頁面（離線可用性仍須測試）':'Service Worker 尚未接管頁面';log(s)}
$('check').onclick=check;window.addEventListener('online',check);window.addEventListener('offline',check);
$('save').onclick=()=>{$('saved').textContent=write(key+'data',{name:$('name').value.trim()||'樂樂的家',wifi:$('wifi').value})?'已儲存於此瀏覽器':'儲存失敗'};
$('simulate').onclick=()=>{const s={online:'模擬在線',offline:'模擬離線',unknown:'模擬狀態未知'}[$('scenario').value];$('result').textContent=s+'（非實體設備）';log(s)};
$('clear').onclick=()=>{logs=[];write(key+'logs',logs);render()};check();

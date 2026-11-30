'use strict';
const LeleData=(()=>{
const categories=['其他','照明','冷氣','捲門','感測器','插座'];
const norm=s=>s.trim().normalize('NFKC').toLowerCase();
function category(d){if(categories.includes(d.category))return d.category;const s=d.name+' '+d.model;return /AiGuard|AiG2|捲門|車庫/i.test(s)?'捲門':/LED|照明|燈/i.test(s)?'照明':/冷氣|空調/i.test(s)?'冷氣':'其他'}
function device(d){if(!d||typeof d.name!=='string'||typeof d.model!=='string'||!d.name.trim()||!d.model.trim()||d.name.trim().length>80||d.model.trim().length>80)throw Error('設備名稱或型號格式不符');return {name:d.name.trim(),model:d.model.trim(),category:category(d),...Object.fromEntries(["room","location","brand","note"].map(k=>{const v=d[k]??"";if(typeof v!=="string"||v.length>(k==="note"?300:80))throw Error("設備補充資料格式不符");return [k,v.trim()]}))}}
function inventory(x){if(!x||!['2.6','2.7','2.8','2.9'].includes(x.version)||x.source!=='manual'||!Array.isArray(x.devices)||x.devices.length>100)throw Error('清冊格式不符');return x.devices.map(device)}
function readOnly(d){return Object.freeze({name:d.name,source:'manual',status:'實體狀態：未知',connected:false})}
function download(name,x){const u=URL.createObjectURL(new Blob([JSON.stringify(x,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
async function file(input){const f=input.files[0];if(!f||f.size>1000000)throw Error('請選擇小於 1 MB 的 JSON');return JSON.parse(await f.text())}
return {categories,norm,category,device,inventory,readOnly,download,file};})();

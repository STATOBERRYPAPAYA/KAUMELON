/* Relay anonymous reader context through an existing password-gate iframe. */
(() => {
 'use strict';
 const allowedParents=['https://www.agrinoteskau.com','https://agrinoteskau.com'];
 function standaloneContext(){
  try{
   const disabled=navigator.doNotTrack==='1'||navigator.globalPrivacyControl===true||localStorage.getItem('melon-analytics-optout')==='1';
   if(disabled)return{type:'melon-context',disabled:true};
   let visitor=localStorage.getItem('melon-analytics-visitor');if(!visitor){visitor=crypto.randomUUID();localStorage.setItem('melon-analytics-visitor',visitor);}
   let session=sessionStorage.getItem('melon-analytics-session');if(!session){session=crypto.randomUUID();sessionStorage.setItem('melon-analytics-session',session);}
   return{type:'melon-context',visitor,session,disabled:false};
  }catch{return{type:'melon-context',disabled:true};}
 }
 window.addEventListener('message',event=>{
  const frame=document.getElementById('frame');
  if(!frame)return;
  if(event.source===frame.contentWindow&&event.origin===location.origin&&event.data?.type==='melon-context-request'){
   if(window.parent===window){frame.contentWindow.postMessage(standaloneContext(),location.origin);return;}
   for(const origin of allowedParents)window.parent.postMessage({type:'melon-context-request'},origin);
  }else if(event.source===window.parent&&allowedParents.includes(event.origin)&&event.data?.type==='melon-context'){
   const {visitor,session,disabled}=event.data;
   frame.contentWindow.postMessage({type:'melon-context',visitor,session,disabled},location.origin);
  }
 });
})();

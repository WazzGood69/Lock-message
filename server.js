const express=require('express');
const crypto=require('crypto');
const path=require('path');
const app=express();
app.use(express.json({limit:'32kb'}));
app.use(express.static(__dirname));
const shares=new Map();
const TOKEN=/^[A-Za-z0-9_-]{16,80}$/;
app.post('/api/location-share',(req,res)=>{
 const {token,body}=req.body||{};
 if(!TOKEN.test(token||'')||!body||!Array.isArray(body.iv)||!Array.isArray(body.cipher)||!Number.isFinite(body.expires))return res.status(400).json({error:'invalid payload'});
 if(body.expires<=Date.now()||body.expires>Date.now()+3600000)return res.status(400).json({error:'invalid expiry'});
 shares.set(token,{body,consumed:false});
 res.status(201).json({ok:true});
});
app.post('/api/location-share/:token/consume',(req,res)=>{
 const token=req.params.token;
 if(!TOKEN.test(token))return res.status(404).json({error:'not found'});
 const item=shares.get(token);
 if(!item||item.consumed||item.body.expires<Date.now()) {shares.delete(token);return res.status(410).json({error:'link expired or already opened'});}
 item.consumed=true; shares.delete(token);
 res.set('Cache-Control','no-store').json(item.body);
});
setInterval(()=>{for(const [k,v] of shares)if(v.body.expires<Date.now())shares.delete(k)},30000).unref();
const port=process.env.PORT||3000;
app.listen(port,()=>console.log('VaultChat server listening on '+port));
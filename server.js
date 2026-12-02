const express = require('express')
const {MongoClient, ObjectId} = require('mongodb')
const {models,statuses,seed} = require('./public/data')

// Fiyat tam TL, kilometre tam sayı olarak saklanır.
function valid(p){
  const between=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max
  return !!p && between(p.model,0,models.length-1) && statuses.includes(p.status)
    && between(p.year,1990,new Date().getFullYear()+1)
    && between(p.price,1,999999999) && between(p.km,0,9999999)
}

function createApp(cars) {
  const app = express()
  app.use((req,res,next)=>{
    if (!['localhost','127.0.0.1'].includes(req.hostname)) return res.sendStatus(403)
    next()
  })
  app.use(express.static(__dirname+'/public'))
  app.use(express.json({limit:'4kb'}))
  const path='/api/cars'
  app.param('id',(req,res,next,id)=>{
    if(!ObjectId.isValid(id)) return res.status(400).json({error:'Geçersiz araç kimliği.'})
    req.filter={_id:new ObjectId(id)}
    next()
  })
  function check(req,res,next){
    if(!valid(req.body)) return res.status(400).json({error:'Model, yıl, kilometre, fiyat ve durum alanlarını kontrol et.'})
    const {model,year,km,price,status}=req.body
    req.car={model,year,km,price,status}
    next()
  }
  app.get(path,async(req,res)=>{
    res.json(await cars.find().sort({_id:-1}).toArray())
  })
  app.post(path,check,async(req,res)=>{
    const result=await cars.insertOne(req.car)
    res.status(201).json({_id:result.insertedId,...req.car})
  })
  app.put(path+'/:id',check,async(req,res)=>{
    const result=await cars.updateOne(req.filter,{$set:req.car})
    if(!result.matchedCount) return res.status(404).json({error:'Araç bulunamadı. Sayfayı yenile.'})
    res.json({...req.filter,...req.car})
  })
  app.delete(path+'/:id',async(req,res)=>{
    const result=await cars.deleteOne(req.filter)
    if(!result.deletedCount) return res.status(404).json({error:'Araç bulunamadı. Sayfayı yenile.'})
    res.json({ok:true})
  })
  app.use((err,req,res,next)=>{
    console.error(err.message)
    res.status(err.status||500).json({error:'İşlem tamamlanamadı. Verileri ve bağlantıyı kontrol et.'})
  })
  return app
}

async function start(){
  const client=new MongoClient('mongodb://127.0.0.1:27017',{serverSelectionTimeoutMS:5000})
  await client.connect()
  const db=client.db('neon_garaj_demo')
  const cars=db.collection('cars')
  // Son araç silinse bile sonraki açılışta örnekleri geri yükleme.
  if(!await db.listCollections({name:'cars'}).hasNext()){
    await cars.insertMany([...seed].reverse())
  }
  createApp(cars).listen(3100,'127.0.0.1',err=>{
    if(err){console.error('3100 numaralı portu kontrol et.',err.message);process.exit(1)}
    console.log('Enes Malik hazır → http://127.0.0.1:3100')
  })
}
module.exports={valid,createApp}
if(require.main===module) start().catch(err=>{
  console.error('MongoDB hizmetini kontrol et.',err.message)
  process.exit(1)
})

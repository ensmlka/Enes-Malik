const {test}=require('node:test')
const assert=require('node:assert/strict')
const {valid,createApp}=require('./server')
const {seed}=require('./public/data')
const {ObjectId}=require('mongodb')

test('Örnek araçlar geçerli',()=>assert.ok(seed.every(valid)))
test('Geçersiz alanlar reddedilir',()=>{
  for(const patch of [{model:6},{status:' '},{year:1900},{price:0},{price:2.4},{km:-1},{km:'3'}])
    assert.equal(valid({...seed[0],...patch}),false)
})
test('Bellekte örnek koleksiyon ile araç işlemleri',async()=>{
  const id=new ObjectId()
  let row
  const app=createApp({
    insertOne(p){row={...p,_id:id};return {insertedId:id}},
    find(){return {sort(){return {toArray:()=>row?[row]:[]}}}},
    updateOne(filter,change){assert.ok(filter._id.equals(id));Object.assign(row,change.$set);return {matchedCount:1}},
    deleteOne(filter){assert.ok(filter._id.equals(id));row=null;return {deletedCount:1}}
  })
  // HTTP bağlantısı açmadan Express işlem fonksiyonlarını çağır.
  function run(method,car){
    const route=app.router.stack.find(layer=>layer.route?.methods[method]).route
    return new Promise((resolve,reject)=>{
      route.dispatch({method:method.toUpperCase(),body:car,filter:{_id:id}},
        {status(){return this},json:resolve},reject)
    })
  }
  assert.equal((await run('post',seed[0]))._id,id)
  assert.equal((await run('get')).length,1)
  await run('put',{...seed[0],km:0})
  assert.equal((await run('get'))[0].km,0)
  await run('delete')
  assert.equal((await run('get')).length,0)
})

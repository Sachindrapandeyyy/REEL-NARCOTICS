const {test} = require('node:test')
const assert = require('node:assert/strict')
const crypto = require('node:crypto')
const fs = require('node:fs')
const path = require('node:path')
const home = path.resolve(__dirname,'..')
const serve = require('../api/release.js')
const stable = require('../latest/update.json')
const next = {...stable, versionCode:stable.versionCode + 1, versionName:'3.1.1', apk:{
  ...stable.apk, url:'https://github.com/Sachindrapandeyyy/REEL-NARCOTICS-APPLICATION/releases/download/v3.1.1/reel-narcotics-3.1.1.apk'
}}

async function request(t, payload, download) {
  t.mock.method(globalThis,'fetch',async url=>{
    assert.equal(url,'https://github.com/Sachindrapandeyyy/REEL-NARCOTICS-APPLICATION/releases/latest/download/update.json')
    if (!payload) throw new Error('offline')
    return {ok:true,json:async()=>payload}
  })
  const res = {headers:{},setHeader(k,v){this.headers[k]=v},status(code){this.code=code;return this},json(data){this.body=data},end(){}}
  await serve({method:'GET',query:{download}},res)
  return res
}

test('versioned and stable downloads match the checked-in manifest',()=>{
  assert.deepEqual(stable, require('../releases/'+stable.versionName+'/update.json'))
  assert.equal(stable.packageName,'com.zenith.focus')
  assert.ok(stable.versionCode >= 42)
  assert.match(stable.versionName,/^3\./)
  for(const file of ['reel-narcotics-latest.apk','assets/reel-narcotics-latest.apk',new URL(stable.apk.url).pathname.slice(1)]){
    const bytes=fs.readFileSync(path.join(home,file))
    assert.equal(bytes.length,stable.apk.sizeBytes)
    assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),stable.apk.sha256)
  }
})
for (const [label,entry] of Object.entries({
  offline:null, old:{...next,versionCode:41}, preview:{...next,packageName:'com.zenith.focus.preview'},
  insecure:{...next,apk:{...next.apk,url:'http://example.com/update.apk'}},
  unknown:{...next,apk:{...next.apk,url:'https://example.com/update.apk'}},
  malformed:{...next,apk:{...next.apk,sha256:''}}
})) test('use stable fallback when '+label,async t=>{
  const res=await request(t,entry)
  assert.equal(res.code,200)
  assert.deepEqual(res.body,stable)
})
test('accept a higher build and only return known distribution URLs',async t=>{
  const res=await request(t,next)
  assert.equal(res.body.versionCode,next.versionCode)
  assert.equal(res.body.apk.url,next.apk.url)
  assert.equal(res.body.apk.fallbackUrl,undefined)
})
test('download URL follows a new version',async t=>{
  const res=await request(t,next,'apk')
  assert.equal(res.code,307)
  assert.equal(res.headers.Location,next.apk.url)
})
test('existing downloads survive a GitHub outage',async t=>{
  const res=await request(t,null,'apk')
  assert.equal(res.headers.Location,stable.apk.url)
})

test('the no-script download page matches the bundled release',()=>{
  const page=fs.readFileSync(path.join(home,'index.html'),'utf8')
  assert.ok(page.includes('data-version>v'+stable.versionName+'<'))
  assert.ok(page.includes('id="build">'+stable.versionCode+'<'))
  assert.ok(!page.includes('id="pending"'))
  assert.equal(page.split('href="/reel-narcotics-latest.apk" download').length-1,3)
})

test('the same build keeps the verified website download',async t=>{
  const res=await request(t,{...next,versionCode:stable.versionCode},'apk')
  assert.equal(res.headers.Location,stable.apk.url)
})

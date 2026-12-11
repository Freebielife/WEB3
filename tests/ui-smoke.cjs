const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'..');
const snapshot=JSON.parse(fs.readFileSync(path.join(root,'data/snapshot.json')));
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
 try{
  for(const width of [320,390,800,1280]){
   const page=await browser.newPage({viewport:{width,height:900},permissions:['clipboard-read','clipboard-write']});
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('request',req=>{if(/^https?:/.test(req.url())&&['script','stylesheet','image','font'].includes(req.resourceType()))errors.push('External rendering dependency');});
   await page.route('http**/*',route=>route.request().url().includes('snapshot.json')?route.fulfill({json:snapshot}):route.abort());
   await page.goto(pathToFileURL(path.join(root,'index.html')).href);
   await page.locator('#views button').first().waitFor();
   for(const lang of ['ru','en']){
    await page.locator('#'+lang).click();
    assert.equal(await page.locator('.brand .brandMark > *').count(),0,'Header logo must not contain a flag');
    assert.match(await page.locator('.headerProjectLogo').evaluate(node=>getComputedStyle(node).backgroundImage),/^url\("data:image\/webp;base64,/);
    assert.ok(await page.locator('.heroChain [data-brand="project"] .flagFace').isVisible(),'Project flag remains next to ticker');
    assert.equal(await page.locator('#marketFacts, .marketFact, .marketFactNote').count(),0,'No extra market cards');
    assert.ok(await page.locator('#plot svg').isVisible(),'Chart remains visible');
    assert.equal(await page.locator('#supply + #burnSummary + #pools').count(),1);
    assert.equal(await page.locator('#burnAmounts > div').count(),3);
    assert.equal(await page.locator('#burnSummary details').count(),0);
    assert.equal(await page.locator('#burnAmounts dt .oldIcon').count(),3);
    const burnJump=page.locator('#nav a[href="#burnSummary"]');
    assert.equal(await burnJump.textContent(),lang==='ru'?'Сожжено':'Burned');
    assert.notEqual(await burnJump.evaluate(a=>getComputedStyle(a,'::before').backgroundImage),'none');
    await burnJump.click();
    await page.waitForFunction(()=>location.hash==='#burnSummary' && document.querySelector('#burnSummary').getBoundingClientRect().top>=document.querySelector('header').getBoundingClientRect().bottom);
    const details=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,lang:document.documentElement.lang,links:[...document.querySelectorAll('.tradeActions a, .contractActions a[href*=TrenchingApp]')].map(a=>a.href),sizes:[...document.querySelectorAll('.tradeActions a')].map(a=>[a.offsetWidth,a.offsetHeight]),venues:[...document.querySelectorAll('.venue')].map(d=>[d.dataset.venue,d.open]),ranks:document.querySelector('#rank').children.length,supply:document.querySelector('.supplyAmount')?.innerText,brokenAnchors:[...document.querySelectorAll('a[href^="#"]')].filter(a=>!document.getElementById(a.hash.slice(1))).length}));
    assert.equal(details.lang,lang);assert.equal(details.overflow,false);assert.equal(details.brokenAnchors,0);assert.deepEqual(details.sizes[0],details.sizes[1]);assert.equal(details.links.length,3);assert.equal(details.links[1],details.links[2]);assert.ok(details.links[1].endsWith('ref_freebie_'+snapshot.token));assert.deepEqual(details.venues.map(v=>v[0]),['STON.fi','DeDust','TONCO','Moon.cx']);assert.ok(details.supply.includes('WEB3'));
    if(await page.locator('#holdersMore').isVisible()){await page.locator('#holdersMore').click();assert.equal(await page.locator('#holdersMore').getAttribute('aria-expanded'),'true');await page.locator('#holdersMore').click();assert.equal(await page.locator('#holdersMore').getAttribute('aria-expanded'),'false');}
    await page.locator('.venue summary').first().click();assert.equal(await page.locator('.venue').first().getAttribute('open'),'');
    await page.evaluate(()=>{window.savedFeed=document.querySelector('#feed').firstElementChild;window.savedPool=document.querySelector('.venue');});
    await page.locator('#periods button').last().click();assert.ok(await page.evaluate(()=>window.savedFeed===document.querySelector('#feed').firstElementChild));
    await page.locator('#refreshData').click();await page.waitForFunction(()=>!document.querySelector('#refreshData').disabled);assert.ok(await page.evaluate(()=>window.savedPool===document.querySelector('.venue')));
    await page.locator('.venue summary').first().click();
   }
   await page.evaluate(()=>{
    const saved=snapshot;
    const row=(tx,tokenAmount)=>({tx,tokenAmount});
    snapshot={...saved,burns:{since:1,asOf:saved.updated,rows:[row('a','0.501')]},zeroBurns:{since:1,asOf:saved.updated,rows:[{...row('A','0.501'),method:'zero'},{...row('b','0.029'),method:'zero'}]}};
    renderBurnSummary();
    snapshot=saved;
   });
   assert.deepEqual(await page.locator('#burnAmounts strong').allTextContents(),['0.029 WEB3','0.501 WEB3','0.53 WEB3']);
   assert.equal(await page.locator('#burnAmounts dd .brand-project .flagFace').count(),3);
   assert.deepEqual(errors,[]);console.log(width,'OK');await page.close();
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});

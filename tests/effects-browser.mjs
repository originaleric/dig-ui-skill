import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {build} from 'esbuild';
import {readEffectArchive,unzipFiles} from '../assets/effects/archive.mjs';
import {labHTML} from '../assets/effects/export.mjs';
import {buildLab,readEffect,runEffectCLI,packageRoot} from '../bin/effects-cli.mjs';
const dir=await fs.mkdtemp(path.join(os.tmpdir(),'dig-effects-browser-'));
process.env.DIG_UI_CONFIG_HOME=path.join(dir,'config');
const reportDir=path.join(packageRoot,'tests/2026-10-14/effects');await fs.mkdir(reportDir,{recursive:true});
await buildLab(path.join(dir,'index.html'));
const ribbon=await readEffect('flowing-ribbon');
await build({stdin:{contents:`import React from 'react';import{createRoot}from'react-dom/client';import{DigEffect}from'${path.join(packageRoot,'adapters/react/DigEffect.jsx')}';const root=createRoot(document.getElementById('root'));let recipe=${JSON.stringify(ribbon)};window.removeEffect=()=>root.unmount();root.render(<React.StrictMode><DigEffect recipe={recipe}><button id="react-action">React action</button></DigEffect></React.StrictMode>);`,resolveDir:packageRoot,loader:'jsx'},bundle:true,format:'esm',external:['./shaders-js.mjs'],outfile:path.join(dir,'react.mjs')});
await fs.writeFile(path.join(dir,'react.html'),'<html><head><style>:root{--dig-bg:#fff;--dig-bg-soft:#eee;--dig-accent:#0071e3;--dig-accent-2:#4fb3ff}#root>div{height:300px}button{min-height:44px}</style></head><body><div id="root"></div><script type="module" src="/react.mjs"></script></body></html>');
const server=http.createServer(async(req,res)=>{try{let request=decodeURIComponent(new URL(req.url,'http://local').pathname);let p;if(request==='/shaders-js.mjs')p=path.join(packageRoot,'assets/effects/shaders-js.mjs');else if(request.startsWith('/assets/'))p=path.join(packageRoot,request);else p=path.join(dir,request==='/'?'index.html':request);if(!p.startsWith(dir+path.sep)&&!p.startsWith(path.join(packageRoot,'assets')+path.sep))throw new Error('outside');res.setHeader('Content-Type',p.endsWith('.mjs')?'text/javascript':p.endsWith('.html')?'text/html':'application/octet-stream');res.end(await fs.readFile(p));}catch{res.statusCode=404;res.end();}});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const origin=`http://127.0.0.1:${server.address().port}`;
let browser;const results=[],errors=[];
async function check(name,fn){const start=performance.now();await fn();results.push({name,status:'passed',duration_ms:Math.round(performance.now()-start)});console.log('PASS '+name);}
async function chooseDropdown(page,id,value){
 const dropdown=page.locator('#dropdown-'+id);
 if (await dropdown.getAttribute('open')===null) await dropdown.locator('summary').click();
 await dropdown.locator('button[data-value='+JSON.stringify(value)+']').click();
}
try{
 browser=await chromium.launch({headless:true,executablePath:process.env.DIG_EFFECT_CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-webgpu'],ignoreDefaultArgs:['--disable-back-forward-cache']});
 const mainContext=await browser.newContext({viewport:{width:1280,height:960},acceptDownloads:true});const page=await mainContext.newPage();page.on('pageerror',e=>errors.push(e.message));
 await page.goto(origin);await page.locator('#parameters input').first().waitFor();
 await check('real provider starts and native controls remain usable',async()=>{await page.waitForFunction(()=>document.querySelector('#runtime-status').dataset.state!=='loading');const state=await page.locator('[data-dig-effect]').getAttribute('data-state');assert.equal(state,'running',await page.locator('[data-dig-effect]').getAttribute('data-reason'));await page.locator('#sample-form input').fill('Native form');await page.locator('#sample-form button').click();await page.getByText('项目已保存',{exact:true}).waitFor();});
 await check('cross-catalog light/dark and local custom theme reuse',async()=>{for(const id of ['dig','apple','palette01','monochrome','hologram-moire']){await chooseDropdown(page,'catalog',id);for(const mode of ['light','dark']){await page.locator('#'+mode).click();await page.waitForFunction(()=>document.querySelector('[data-dig-effect]').dataset.state==='running');assert.equal(await page.locator('[data-dig-effect]').count(),1);const contrasts=await page.evaluate(async()=>{const {default:Color}=await import('/assets/effects/color.mjs');const body=new Color(getComputedStyle(document.body).backgroundColor).to('srgb');const linear=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4;const lum=rgb=>rgb.map(linear).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);return [...document.querySelectorAll('#catalog,#recipe,#sample-form input,#pause')].map(el=>{const s=getComputedStyle(el),fg=new Color(s.color).to('srgb'),bg=new Color(s.backgroundColor).to('srgb'),back=bg.coords.map((v,i)=>v*bg.alpha+body.coords[i]*(1-bg.alpha)),a=lum(fg.coords),b=lum(back);return(Math.max(a,b)+.05)/(Math.min(a,b)+.05);});});assert.ok(contrasts.every(c=>c>=4.5),id+' '+mode+' control contrast '+contrasts);}}await page.locator('#theme-import').setInputFiles({name:'custom.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({schema:'dig.palette.export.v1',tokens:{'--dig-bg':'#fafafa','--dig-text':'#101010','--dig-accent':'#226688','--dig-accent-2':'#775599'}}))});await page.waitForFunction(()=>document.querySelector('#catalog').value.startsWith('custom-'));await page.locator('#light').click();await page.screenshot({path:path.join(reportDir,'lab-light.png'),fullPage:true});await page.locator('#dark').click();await page.screenshot({path:path.join(reportDir,'lab-dark.png'),fullPage:true});});
 await check('Lab dropdown keeps its inset and the theme indicator fills the selected button',async()=>{
  await chooseDropdown(page,'catalog','dig');
  await page.locator('#dropdown-trigger-catalog').click();
  await page.waitForFunction(()=>document.querySelector('#dropdown-catalog .lab-dropdown-options').scrollTop>0);
  const spacing=await page.locator('#dropdown-catalog .lab-dropdown-surface').evaluate(surface=>{
   const selected=surface.querySelector('[aria-pressed="true"]');
   return {gap:selected.getBoundingClientRect().top-surface.getBoundingClientRect().top,padding:parseFloat(getComputedStyle(surface).paddingTop)};
  });
  assert.ok(spacing.padding>0 && spacing.gap>=spacing.padding);
  await page.locator('#dropdown-trigger-catalog').press('Escape');
  for (const mode of ['dark','light']) {
   await page.locator('#'+mode).click();
   await page.waitForFunction(()=>{
    const button=document.querySelector('.theme-button[aria-pressed="true"]').getBoundingClientRect();
    const indicator=document.querySelector('.theme-indicator').getBoundingClientRect();
    return ['left','top','width','height'].every(key=>Math.abs(button[key]-indicator[key])<0.5);
   });
  }
 });
 await check('Lab dropdown fits the viewport when opening, scrolling and resizing',async()=>{
  const context=await browser.newContext({viewport:{width:390,height:320},reducedMotion:'reduce'});
  try {
   const narrow=await context.newPage();
   await narrow.goto(origin);
   const trigger=narrow.locator('#dropdown-trigger-catalog');
   const surface=narrow.locator('#dropdown-catalog .lab-dropdown-surface');
   await trigger.evaluate(el=>el.scrollIntoView({block:'end'}));
   await trigger.click();
   await surface.locator('button[aria-pressed="true"]').waitFor({state:'visible'});
   await narrow.locator('#dropdown-catalog .lab-dropdown-surface[data-above]').waitFor();
   const reads=()=>surface.evaluate(el=>{
    const box=el.getBoundingClientRect();
    const option=el.querySelector('button[aria-pressed="true"]').getBoundingClientRect();
    return {panelFits:box.top>=0 && box.bottom<=innerHeight,selectedFits:option.top>=box.top && option.bottom<=box.bottom};
   });
   assert.deepEqual(await reads(),{panelFits:true,selectedFits:true});
   await trigger.evaluate(el=>el.scrollIntoView({block:'start'}));
   await narrow.locator('#dropdown-catalog .lab-dropdown-surface:not([data-above])').waitFor();
   assert.deepEqual(await reads(),{panelFits:true,selectedFits:true});
   await narrow.setViewportSize({width:390,height:280});
   await narrow.waitForFunction(()=>document.querySelector('#dropdown-catalog .lab-dropdown-surface').getBoundingClientRect().bottom<=innerHeight);
   assert.deepEqual(await reads(),{panelFits:true,selectedFits:true});
   await trigger.press('Escape');
   assert.equal(await surface.isVisible(),false);
  } finally{await context.close();}
 });
 await check('visible dropdowns retain the selected row during resize and pinch zoom',async()=>{
  const context=await browser.newContext({viewport:{width:390,height:460},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  try {
   const mobile=await context.newPage();
   const cdp=await context.newCDPSession(mobile);
   const controls=[
    {url:'/',id:'#dropdown-width',surface:'.lab-dropdown-surface',key:'data-value',values:['wide','narrow']},
    {url:'/assets/demos/liquid-glass/index.html',id:'#backdrop',surface:'.backdrop-option-panel',key:'data-backdrop-choice',values:['photo','split']},
   ];
   for (const {url,id,surface,key,values} of controls) {
    await mobile.goto(origin+url);
    const dropdown=mobile.locator(id);
    const trigger=dropdown.locator('summary');
    const menu=dropdown.locator(surface);
    const contained=()=>menu.evaluate(el=>{
     const frame=el.getBoundingClientRect();
     const list=el.firstElementChild.getBoundingClientRect();
     const selected=el.querySelector('button[aria-pressed="true"]').getBoundingClientRect();
     const view=window.visualViewport;
     const within=(start,end,low,high)=>start>=low-.75 && end<=high+.75;
     return within(frame.left,frame.right,view.offsetLeft,view.offsetLeft+view.width)
      && within(frame.top,frame.bottom,view.offsetTop,view.offsetTop+view.height)
      && within(selected.top,selected.bottom,list.top,list.bottom);
    });
    for (const value of values) {
     await trigger.click();
     await dropdown.locator('['+key+'='+JSON.stringify(value)+']').click();
     await trigger.evaluate(el=>el.scrollIntoView({block:'start'}));
     await trigger.click();
     await menu.waitFor();
     for (const scale of [2,3,4]) {
      await cdp.send('Emulation.setPageScaleFactor',{pageScaleFactor:scale});
      await mobile.waitForFunction(expected=>window.visualViewport.scale===expected,scale);
      await mobile.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
      assert.equal(await contained(),true,id+' '+value+' at '+scale+'x');
     }
     await cdp.send('Emulation.setPageScaleFactor',{pageScaleFactor:1});
     await mobile.setViewportSize({width:390,height:220});
     await mobile.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
     assert.equal(await contained(),true,id+' '+value+' after resize');
     await trigger.press('Escape');
     assert.equal(await menu.isVisible(),false);
     await mobile.setViewportSize({width:390,height:460});
    }
   }
  } finally{await context.close();}
 });
 await check('native parameter editing, undo/redo, drafts and reset',async()=>{await chooseDropdown(page,'recipe','flowing-ribbon');const slider=page.locator('[data-parameter="speed"]');await slider.focus();await slider.press('End');await page.locator('#dropdown-trigger-catalog').focus();await page.waitForFunction(()=>document.querySelector('[data-parameter="speed"]').value==='2');await page.locator('#undo').click();assert.equal(await slider.inputValue(),'0.2');await page.locator('#redo').click();assert.equal(await slider.inputValue(),'2');await page.reload();await page.locator('[data-parameter="speed"]').waitFor();await chooseDropdown(page,'recipe','flowing-ribbon');assert.equal(await slider.inputValue(),'2');await page.locator('#reset').click();assert.equal(await slider.inputValue(),'0.2');});
 await check('browser download, CLI import and exported preview reopen',async()=>{const slider=page.locator('[data-parameter="speed"]');await slider.focus();await slider.press('ArrowRight');const expected=await slider.inputValue();const downloadPromise=page.waitForEvent('download');await page.locator('#export').click();const download=await downloadPromise,file=path.join(dir,'export.zip');await download.saveAs(file);const archive=readEffectArchive(await fs.readFile(file));assert.equal(archive.recipe.composition[0].props.speed,Number(expected));await runEffectCLI(['import',file]);assert.deepEqual(await readEffect(archive.recipe.id),archive.recipe);await fs.writeFile(path.join(dir,'roundtrip.html'),archive.files['preview.html']);await page.goto(origin+'/roundtrip.html');await page.locator('[data-parameter="speed"]').waitFor();assert.equal(await page.locator('[data-parameter="speed"]').inputValue(),expected);await page.locator('#import').setInputFiles(file);await page.waitForFunction(()=>!document.querySelector('#message').classList.contains('error'));assert.equal(await page.locator('[data-parameter="speed"]').inputValue(),expected);});
 await check('style Markdown import skips example sections inside fences',async()=>{
  const isolated=await browser.newContext({reducedMotion:'reduce'});
  try {
   const preview=await isolated.newPage();
   await preview.goto(origin);
   const style=await fs.readFile(path.join(packageRoot,'references/catalogs/styles/paper-infographic.md'),'utf8');
   const fence='```';
   const example=[fence+'`markdown','## Dig UI CSS Tokens',fence+'css',
    '--dig-bg: #121212;','--dig-text: #eeeeee;','--dig-accent: #ae33bf;',fence,fence+'`',''].join('\n');
   const fixture=style.replace('## Style Contract',example+'\n## Style Contract')
    .replace('--dig-accent: #efbb41;', '--dig-accent: #efbb41;\n/* --dig-accent: #ae33bf; */\n--dig-label: "/* literal; */";');
   await preview.locator('#theme-import').setInputFiles({name:'paper.md',mimeType:'text/markdown',buffer:Buffer.from(fixture)});
   await preview.waitForFunction(()=>document.getElementById('catalog').value.startsWith('custom-'));
   for(const [mode,accent] of [['light','#efbb41'],['dark','#f3c65b']]){
    await preview.locator('#'+mode).click();
    assert.equal(await preview.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--dig-accent').trim()),accent);
   }
   await preview.locator('#light').click();
   assert.equal(await preview.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--dig-label').trim()),'"/* literal; */"');
   const selected=await preview.locator('#catalog').inputValue();
   const malformed=fixture.replace('--dig-accent: #f3c65b;', '/* --dig-accent: #ff0000;');
   await preview.locator('#theme-import').setInputFiles({name:'malformed.md',mimeType:'text/markdown',buffer:Buffer.from(malformed)});
   await preview.waitForFunction(()=>document.querySelector('#message').textContent.includes('unterminated CSS comment'));
   assert.match(await preview.locator('#message').textContent(), /malformed\.md: ## Dig UI Dark Tokens/);
   assert.equal(await preview.locator('#catalog').inputValue(),selected);
  }finally{await isolated.close();}
 });
 await check('Style Lab controls follow a multiline RGB colour across a full theme switch',async()=>{
  const isolated=await browser.newContext({reducedMotion:'reduce'});
  try {
   const preview=await isolated.newPage();
   const render=await fs.readFile(path.join(packageRoot,'renders/styles/paper-infographic.html'),'utf8');
   const css=await fs.readFile(path.join(packageRoot,'assets/catalog-preview.css'),'utf8');
   const fixture=render.replaceAll('--dig-accent: #efbb41;', '--dig-accent: rgb(\n  239 187 65\n);')
    .replace('<link rel="stylesheet" href="../../assets/catalog-preview.css" />',()=>'<style>'+css+'</style>');
   await fs.writeFile(path.join(dir,'style-rgb.html'),fixture);
   await preview.goto(origin+'/style-rgb.html');
   for(const [mode,value] of [['light','#EFBB41'],['dark','#F3C65B'],['light','#EFBB41']]){
    await preview.locator('[data-theme-mode='+mode+']').click();
    assert.equal(await preview.locator('[data-style-input=primary]').inputValue(),value);
    assert.equal(await preview.locator('[data-style-color=primary]').inputValue(),value.toLowerCase());
   }
  }finally{await isolated.close();}
 });
 await check('consecutive exports keep identical revisions and advance edits across reload/reset',async()=>{
  async function save(name){const event=page.waitForEvent('download');await page.locator('#export').click();const download=await event,file=path.join(dir,name+'.zip');await download.saveAs(file);return{file,...readEffectArchive(await fs.readFile(file))};}
  const first=await save('repeat-first');const slider=page.locator('[data-parameter="speed"]');await slider.focus();await slider.press('ArrowRight');await page.locator('#dropdown-trigger-catalog').focus();const edited=await save('repeat-edited');assert.equal(edited.recipe.revision,first.recipe.revision+1);await runEffectCLI(['import',edited.file]);
  const same=await save('repeat-same');assert.deepEqual(same.recipe,edited.recipe);await runEffectCLI(['import',same.file]);await page.reload();await page.locator('[data-parameter="speed"]').waitFor();const reopened=await save('repeat-reload');assert.deepEqual(reopened.recipe,edited.recipe);await page.locator('#reset').click();const reset=await save('repeat-reset');assert.equal(reset.recipe.revision,edited.recipe.revision+1);await runEffectCLI(['import',reset.file]);
  for(const [name,bytes] of Object.entries(reset.files)){const file=path.join(dir,'exported',name);await fs.mkdir(path.dirname(file),{recursive:true});await fs.writeFile(file,bytes);}
  const mounted=await page.evaluate(async()=>{const {mount,recipe}=await import('/exported/mount.mjs');const host=document.createElement('div');host.style.cssText='position:relative;height:180px';document.body.prepend(host);const c=mount(host);await c.ready;const state=c.getState();c.destroy();host.remove();return{state,id:recipe.id};});assert.equal(mounted.state.state,'running');assert.equal(mounted.id,reset.recipe.id);
 });
 await check('same-origin concurrent exports serialize revisions across tabs',async()=>{
  const pages=await Promise.all([page.context().newPage(),page.context().newPage()]);
  try{
   await Promise.all(pages.map(async(p,i)=>{await p.goto(origin);await chooseDropdown(p,'recipe','flowing-ribbon');const range=p.locator('[data-parameter="speed"]');await range.focus();await range.press('Home');for(let n=0;n<4+i;n++)await range.press('ArrowRight');await p.locator('#dropdown-trigger-catalog').focus();}));
   assert.equal(await pages[0].evaluate(()=>Boolean(navigator.locks)),true);const events=pages.map(p=>p.waitForEvent('download'));await Promise.all(pages.map(p=>p.locator('#export').click()));const downloads=await Promise.all(events),archives=[];
   for(let i=0;i<downloads.length;i++){const file=path.join(dir,'parallel-'+i+'.zip');await downloads[i].saveAs(file);archives.push({file,recipe:readEffectArchive(await fs.readFile(file)).recipe});}
   assert.notEqual(archives[0].recipe.revision,archives[1].recipe.revision);assert.equal(Math.abs(archives[0].recipe.revision-archives[1].recipe.revision),1);for(const item of archives.sort((a,b)=>a.recipe.revision-b.recipe.revision))await runEffectCLI(['import',item.file]);
  }finally{await Promise.all(pages.map(p=>p.close()));}
 });
 await check('exported React entry compiles from effect.json and mounts in a host',async()=>{
  const code=`import React from 'react';import{createRoot}from'react-dom/client';import Effect from '${path.join(dir,'exported/Effect.jsx')}';createRoot(document.getElementById('root')).render(<Effect><button id="exported-react-action">Action</button></Effect>);`;
  await build({stdin:{contents:code,resolveDir:packageRoot,loader:'jsx'},nodePaths:[path.join(packageRoot,'node_modules')],bundle:true,format:'esm',external:['./shaders-js.mjs'],outfile:path.join(dir,'exported-react.mjs')});
  await fs.writeFile(path.join(dir,'exported-react.html'),'<html><head><style>:root{--dig-bg:#fff;--dig-bg-soft:#eee;--dig-accent:#0071e3;--dig-accent-2:#4fb3ff}#root>div{height:250px}</style></head><body><div id="root"></div><script type="module" src="/exported-react.mjs"></script></body></html>');
  const p=await browser.newPage();try{await p.goto(origin+'/exported-react.html');await p.waitForFunction(()=>document.querySelector('[data-dig-effect]')?.dataset.state==='running');await p.locator('#exported-react-action').click();assert.equal(await p.locator('[data-dig-effect]').count(),1);}finally{await p.close();}
 });
 await check('pause/static/reduced motion and narrow viewport preserve DOM',async()=>{await page.locator('#pause').click();await page.waitForFunction(()=>document.querySelector('[data-dig-effect]').dataset.state==='static');await page.locator('#pause').click();await page.locator('#static').click();await page.waitForFunction(()=>document.querySelector('[data-dig-effect]').dataset.state==='static');await page.locator('#static').click();await page.emulateMedia({reducedMotion:'reduce'});await page.waitForFunction(()=>document.querySelector('[data-dig-effect]').dataset.reason==='reduced-motion');await page.setViewportSize({width:390,height:844});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));await page.locator('#sample-form input').fill('Mobile');await page.locator('#sample-form button').click();await page.screenshot({path:path.join(reportDir,'lab-mobile-reduced-motion.png'),fullPage:true});await page.emulateMedia({reducedMotion:'no-preference'});});
 await page.goto(origin);
 await check('all original recipes render and real cursor feedback is accepted',async()=>{for(const id of ['flowing-ribbon','dot-field','cursor-ripples','soft-grain','radial-halo']){await chooseDropdown(page,'recipe',id);await page.locator('#preview').scrollIntoViewIfNeeded();await page.waitForFunction(()=>document.querySelector('[data-dig-effect]').dataset.state==='running');const rect=await page.locator('#preview').boundingBox();await page.mouse.move(rect.x+30,rect.y+30);await page.mouse.move(rect.x+180,rect.y+120,{steps:12});assert.equal(await page.locator('[data-dig-effect]').getAttribute('data-state'),'running');}});
 await check('JS multi-instance dependency failure and destroy-during-init',async()=>{
  const outcome=await page.evaluate(async recipe=>{const {mountEffect}=await import('/assets/effects/runtime.mjs');const hosts=Array.from({length:3},()=>{const el=document.createElement('div');Object.assign(el.style,{position:'relative',height:'100px'});document.body.prepend(el);return el;});const tokens=()=>({'--dig-bg':'#fff','--dig-bg-soft':'#eee','--dig-accent':'#09f','--dig-accent-2':'#9ff'});let release,entered,complete;const enteredPromise=new Promise(r=>entered=r);const initPromise=new Promise(r=>complete=r);let destroys=0;const a=mountEffect(hosts[0],recipe,{tokens,loadProvider:async()=>({createShader:async()=>{entered();await initPromise;return{destroy(){destroys++;},resize(){},getFailureReason(){return null;}};}})});await enteredPromise;a.destroy();complete();await new Promise(r=>setTimeout(r,0));const b=mountEffect(hosts[1],recipe,{tokens,loadProvider:async()=>{throw new Error('offline');}});await b.ready;const state=b.getState();b.destroy();const c=mountEffect(hosts[2],recipe,{tokens,loadProvider:async()=>({createShader:async(canvas,preset,o)=>{o.onError('no-adapter');return {destroy(){destroys++;},getFailureReason(){return'no-adapter';}};}})});await c.ready;const unavailable=c.getState();c.destroy();await new Promise(requestAnimationFrame);const count=hosts.reduce((sum,h)=>sum+h.querySelectorAll('[data-dig-effect]').length,0);hosts.forEach(h=>h.remove());return{destroys,state,unavailable,count};},ribbon);
  assert.equal(outcome.count,0);assert.ok(outcome.destroys>=2);assert.equal(outcome.state.state,'static');assert.equal(outcome.unavailable.reason,'no-adapter');
 });
 await check('theme changes during GPU initialization commit latest props and clear removed overrides',async()=>{
  const outcome=await page.evaluate(async recipe=>{
   const {mountEffect}=await import('/assets/effects/runtime.mjs');const host=document.createElement('div');host.style.cssText='position:relative;height:150px';document.body.prepend(host);
   recipe.theme_bindings={light:{'ribbon.colorB':'#ff0000'},dark:{'ribbon.colorB':'#0000ff'}};delete recipe.composition[0].props.seed;recipe.parameters=recipe.parameters.filter(p=>p.id!=='seed');recipe.theme_bindings.light['ribbon.seed']=77;
   let enter,release,calls=0,destroys=0,active=0,maxActive=0,props;const entered=new Promise(r=>enter=r),gate=new Promise(r=>release=r);const provider={createShader:async(canvas,preset,o)=>{calls++;active++;maxActive=Math.max(maxActive,active);props={seed:0,...preset.components[0].props};if(calls===1){o.onReady();enter();await gate;}return{destroy(){active--;destroys++;},resize(){},update(id,next){Object.assign(props,next);},getFailureReason(){return null;}};}};
   const c=mountEffect(host,recipe,{mode:'light',tokens:()=>({'--dig-bg':'#fff','--dig-bg-soft':'#eee','--dig-accent':'#09f','--dig-accent-2':'#9ff'}),loadProvider:async()=>provider});await entered;c.refreshTheme('dark');release();await c.ready;const dark={...props};c.refreshTheme('light');await new Promise(requestAnimationFrame);const light={...props};const next=structuredClone(recipe);next.theme_bindings.light={};c.update(next);await new Promise(requestAnimationFrame);const removed={...props};c.destroy();host.remove();return{dark,light,removed,calls,destroys,active,maxActive};
  },ribbon);assert.equal(outcome.dark.colorB,'#0000ff');assert.equal(outcome.dark.seed,0);assert.equal(outcome.light.seed,77);assert.equal(outcome.removed.seed,0);assert.equal(outcome.active,0);assert.equal(outcome.maxActive,1);assert.equal(outcome.calls,outcome.destroys);
 });
 await check('real provider gracefully handles missing WebGPU',async()=>{const context=await browser.newContext();await context.addInitScript(()=>Object.defineProperty(navigator,'gpu',{value:undefined}));const noGPU=await context.newPage();await noGPU.goto(origin);await noGPU.locator('#preview').scrollIntoViewIfNeeded();await noGPU.waitForFunction(()=>document.querySelector('[data-dig-effect]')?.dataset.reason==='unsupported');await noGPU.locator('#sample-form input').fill('No GPU');await noGPU.locator('#sample-form button').click();assert.equal(await noGPU.locator('[data-dig-effect]').getAttribute('data-state'),'static');await context.close();});
 await check('scoped CSS token inheritance, scene dials and pixel budget',async()=>{await page.setViewportSize({width:1280,height:960});await page.goto(origin);const outcome=await page.evaluate(async recipe=>{const {mountEffect}=await import('/assets/effects/runtime.mjs');const parent=document.createElement('div'),host=document.createElement('div');parent.dataset.theme='dark';parent.style.cssText='--dig-bg:#000;--dig-bg-soft:#222;--dig-accent:color-mix(in srgb, #09f, #fff 20%);--dig-accent-2:#9ff';host.style.cssText='position:relative;width:900px;height:360px';parent.append(host);document.body.prepend(parent);const c=mountEffect(host,recipe);await c.ready;const canvas=host.querySelector('canvas'),pixels=canvas.width*canvas.height,bg=host.querySelector('[data-dig-effect]').style.background;c.setContext({OPERATIONAL_CRITICALITY:9});const state=c.getState();const updated=structuredClone(recipe);updated.composition[0].props.speed=.9;updated.mount.scroll='viewport';c.update(updated);const afterUpdate=c.getState(),fixed=host.querySelector('[data-dig-effect]');const fixedPosition=getComputedStyle(fixed).position,fixedTop=fixed.getBoundingClientRect().top;c.destroy();parent.remove();return{pixels,bg,state,afterUpdate,fixedPosition,fixedTop};},ribbon);assert.ok(outcome.pixels<=ribbon.runtime.max_pixels);assert.match(outcome.bg,/gradient/);assert.equal(outcome.state.state,'static');assert.equal(outcome.afterUpdate.state,'static');assert.equal(outcome.fixedPosition,'fixed');assert.equal(outcome.fixedTop,0);});
 await check('React StrictMode and unmount leave one then zero effect layers',async()=>{await page.goto(origin+'/react.html');await page.locator('#react-action').waitFor();await page.waitForFunction(()=>document.querySelector('[data-dig-effect]')?.dataset.state==='running');assert.equal(await page.locator('[data-dig-effect]').count(),1);await page.locator('#react-action').click();await page.evaluate(()=>window.removeEffect());assert.equal(await page.locator('[data-dig-effect]').count(),0);});
 await check('imported asset drafts reopen after reload/reimport without crossing changed baselines',async()=>{
  const context=await browser.newContext({reducedMotion:'reduce'}),p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));
  try{
   const custom=structuredClone(ribbon);custom.id='browser-personal';const input=()=>({name:'personal.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(custom))});
   await p.goto(origin);await p.locator('#import').setInputFiles(input());await p.waitForFunction(()=>document.querySelector('#recipe').value==='browser-personal');const slider=p.locator('[data-parameter="speed"]');await slider.focus();await slider.press('End');await p.locator('#dropdown-trigger-catalog').focus();assert.equal(await slider.inputValue(),'2');
   await p.reload();await p.waitForFunction(()=>document.querySelector('#recipe').value==='browser-personal');assert.equal(await slider.inputValue(),'2');await p.locator('#import').setInputFiles(input());await p.waitForFunction(()=>document.querySelector('#message').textContent==='已恢复草稿');assert.equal(await slider.inputValue(),'2');
   const reordered=Object.fromEntries(Object.entries(custom).reverse());reordered.composition=custom.composition.map(n=>({...n,props:Object.fromEntries(Object.entries(n.props).reverse())}));await p.locator('#import').setInputFiles({name:'reordered.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(reordered))});await p.waitForFunction(()=>document.querySelector('#message').textContent==='已恢复草稿');assert.equal(await slider.inputValue(),'2');
   custom.revision++;custom.composition[0].props.speed=.6;await p.locator('#import').setInputFiles(input());await p.waitForFunction(()=>document.querySelector('[data-parameter="speed"]').value==='0.6');assert.ok((await p.locator('#message').textContent()).includes('不匹配'));assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('dig-ui-effect-draft:browser-personal')).recipe.composition[0].props.speed),2);
   await p.reload();assert.notEqual(await p.locator('#recipe').inputValue(),'browser-personal');await p.locator('#import').setInputFiles(input());await p.waitForFunction(()=>document.querySelector('#recipe').value==='browser-personal');assert.equal(await slider.inputValue(),'0.6');
   await p.evaluate(()=>{const key='dig-ui-effect-draft:browser-personal',draft=JSON.parse(localStorage.getItem(key));draft.recipe.id='another-asset';localStorage.setItem(key,JSON.stringify(draft));});await p.locator('#import').setInputFiles(input());await p.waitForFunction(()=>document.querySelector('#message').textContent.includes('不匹配'));assert.equal(await p.locator('[data-dig-effect]').getAttribute('data-dig-effect'),'browser-personal');
  }finally{await context.close();}
 });
 await check('real back-forward cache restores one controller and preserves edits/theme/controls',async()=>{
  await fs.writeFile(path.join(dir,'other.html'),'<html><body>Other page</body></html>');const context=await browser.newContext({reducedMotion:'reduce'}),p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));
  await context.addInitScript(()=>window.addEventListener('pageshow',e=>window.lastPageShowPersisted=e.persisted));
  try{
   await p.goto(origin);await chooseDropdown(p,'recipe','flowing-ribbon');await chooseDropdown(p,'catalog','apple');await p.locator('#language button[data-lang="en"]').click();await p.locator('#dark').click();await chooseDropdown(p,'width','narrow');await p.locator('#pause').click();await p.locator('#static').click();await p.locator('#sample-form input').fill('Keep this text');const slider=p.locator('[data-parameter="speed"]');await slider.focus();await slider.press('End');await p.locator('#dropdown-trigger-catalog').focus();
   for(let n=0;n<2;n++){await p.goto(origin+'/other.html');await p.goBack({waitUntil:'commit'});await p.waitForFunction(()=>window.lastPageShowPersisted===true);assert.equal(await p.locator('[data-dig-effect]').count(),1);assert.equal(await p.evaluate(()=>{const layer=document.querySelector('[data-dig-effect]');window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}));return layer===document.querySelector('[data-dig-effect]');}),true);assert.equal(await slider.inputValue(),'2');assert.equal(await p.locator('#catalog').inputValue(),'apple');assert.equal(await p.locator('#width').inputValue(),'narrow');assert.equal(await p.locator('#sample-form input').inputValue(),'Keep this text');assert.equal(await p.locator('#static').getAttribute('aria-pressed'),'true');assert.equal(await p.locator('#pause').textContent(),'Play');assert.equal(await p.locator('html').getAttribute('lang'),'en');await slider.focus();await slider.press('Home');await p.locator('#dropdown-trigger-catalog').focus();assert.equal(await slider.inputValue(),'0');await p.locator('#undo').click();assert.equal(await slider.inputValue(),'2');assert.ok(!(await p.locator('#message').textContent()).includes('destroyed'));}
   await p.locator('#pause').click();await p.locator('#static').click();await p.emulateMedia({reducedMotion:'no-preference'});await p.waitForFunction(()=>document.querySelector('[data-dig-effect]')?.dataset.state==='running');assert.equal(await p.locator('[data-dig-effect]').count(),1);
  }finally{await context.close();}
 });
 await check('late imports and page-hidden exports cannot replace newer UI state or commit downloads',async()=>{
  const context=await browser.newContext({reducedMotion:'reduce',acceptDownloads:true}),p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));let downloads=0;p.on('download',()=>downloads++);
  try{
   await p.goto(origin);await chooseDropdown(p,'recipe','flowing-ribbon');
   await p.evaluate(()=>{const original=File.prototype.arrayBuffer;window.releaseOldImport=null;const gate=new Promise(r=>window.releaseOldImport=r);File.prototype.arrayBuffer=async function(){if(this.name==='slow.json'){window.oldImportEntered=true;await gate;}return original.call(this);};});
   const slow=structuredClone(ribbon),fast=structuredClone(ribbon);slow.id='slow-import';fast.id='latest-import';await p.locator('#import').setInputFiles({name:'slow.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(slow))});await p.waitForFunction(()=>window.oldImportEntered);await p.locator('#import').setInputFiles({name:'fast.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(fast))});await p.waitForFunction(()=>document.querySelector('#recipe').value==='latest-import');await p.evaluate(()=>window.releaseOldImport());await p.evaluate(()=>new Promise(requestAnimationFrame));assert.equal(await p.locator('#recipe').inputValue(),'latest-import');
   await p.evaluate(()=>{const original=crypto.subtle.digest.bind(crypto.subtle);const gate=new Promise(r=>window.releaseExport=r);let first=true;crypto.subtle.digest=async(...args)=>{if(first){first=false;window.exportEntered=true;await gate;}return original(...args);};});await p.locator('#export').click();await p.waitForFunction(()=>window.exportEntered);await p.evaluate(()=>{window.dispatchEvent(new PageTransitionEvent('pagehide',{persisted:true}));window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}));window.releaseExport();});await p.waitForFunction(()=>!document.querySelector('#export').disabled);assert.equal(await p.evaluate(()=>localStorage.getItem('dig-ui-effect-export:latest-import')),null);assert.equal(downloads,0);assert.equal(await p.locator('[data-dig-effect]').count(),1);assert.notEqual(await p.locator('#message').textContent(),'特效已导出');
  }finally{await context.close();}
 });
 await check('SDK map channels and numeric/position drivers run through real Shaders rendering',async()=>{
  const outcome=await page.evaluate(async original=>{
   const {mountEffect}=await import('/assets/effects/runtime.mjs');const host=document.createElement('div');host.style.cssText='position:relative;width:420px;height:200px';document.body.prepend(host);let c;const states=[];const tokens=()=>({'--dig-bg':'#fff','--dig-bg-soft':'#eee','--dig-accent':'#09f','--dig-accent-2':'#9ff'});
   try{
    for(const channel of ['alpha','alphaInverted','luminance','luminanceInverted']){const recipe=structuredClone(original);recipe.composition.unshift({id:'source',type:'FlowingGradient',props:{}});recipe.composition.find(n=>n.id==='ribbon').props.speed={type:'map',source:'source',channel,inputMin:0,inputMax:1,outputMin:0,outputMax:.5,curve:.2};c=mountEffect(host,recipe,{tokens});await c.ready;await new Promise(requestAnimationFrame);await new Promise(requestAnimationFrame);states.push(c.getState());c.destroy();c=null;}
    const recipe=structuredClone(original);recipe.composition=[{id:'gradient',type:'RadialGradient',props:{center:{type:'mouse-position',x:'mouse',y:.5,invertX:true,smoothing:.1},radius:{type:'auto-animate',mode:'ping-pong',outputMin:.3,outputMax:1,easing:'sine'}}}];recipe.parameters=[];recipe.theme_bindings={};c=mountEffect(host,recipe,{tokens});await c.ready;await new Promise(requestAnimationFrame);states.push(c.getState());
   }finally{c?.destroy();host.remove();}return states;
  },ribbon);assert.equal(outcome.length,5);assert.ok(outcome.every(s=>s.state==='running'),JSON.stringify(outcome));
 });
 await check('same-ID imported draft survives refresh while newer packaged sources and single previews stay authoritative',async()=>{
  const originalHTML=await fs.readFile(path.join(dir,'index.html'),'utf8'),payload=JSON.parse(originalHTML.match(/<script id="effect-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
  const context=await browser.newContext({reducedMotion:'reduce',acceptDownloads:true}),p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));
  try{
   const imported=structuredClone(ribbon);imported.revision=2;imported.composition[0].props.speed=.6;
   await p.goto(origin);await p.locator('#import').setInputFiles({name:'same-id.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(imported))});await p.waitForFunction(()=>document.querySelector('[data-parameter="speed"]').value==='0.6');
   const slider=p.locator('[data-parameter="speed"]');await slider.focus();await slider.press('End');await p.locator('#dropdown-trigger-catalog').focus();assert.equal(await slider.inputValue(),'2');
   // Compatibility with selections written before the package baseline marker existed.
   await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('dig-ui-effect-selection'));delete s.packagedBaseline;localStorage.setItem('dig-ui-effect-selection',JSON.stringify(s));});
   await p.reload();assert.equal(await slider.inputValue(),'2');assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('dig-ui-effect-draft:flowing-ribbon')).recipe.revision),2);
   const reordered=structuredClone(payload);reordered.effects=reordered.effects.map(r=>({...r,composition:r.composition.map(n=>({...n,props:Object.fromEntries(Object.entries(n.props).reverse())}))}));await fs.writeFile(path.join(dir,'index.html'),labHTML(reordered,reordered.resources));await p.reload();assert.equal(await slider.inputValue(),'2');
   const event=p.waitForEvent('download');await p.locator('#export').click();const download=await event,file=path.join(dir,'same-id-draft.zip');await download.saveAs(file);assert.equal((await readEffect(file)).composition[0].props.speed,2);
   const updated=structuredClone(payload),r=updated.effects.find(r=>r.id===ribbon.id);r.revision=3;r.composition[0].props.speed=.8;await fs.writeFile(path.join(dir,'index.html'),labHTML(updated,updated.resources));await p.reload();assert.equal(await slider.inputValue(),'0.8');assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('dig-ui-effect-draft:flowing-ribbon')).recipe.revision),2);await p.reload();assert.equal(await slider.inputValue(),'0.8');
   await fs.writeFile(path.join(dir,'single-original.html'),labHTML({effects:[ribbon],themes:payload.themes,selection:{effect:ribbon.id,theme:'dig'}},payload.resources));await p.goto(origin+'/single-original.html');assert.equal(await slider.inputValue(),'0.2');assert.equal(await p.locator('#recipe option').count(),1);
  }finally{await fs.writeFile(path.join(dir,'index.html'),originalHTML);await context.close();}
 });
 await check('language and import preserve native host/control state without a second shell lifecycle',async()=>{
  const context=await browser.newContext({reducedMotion:'reduce'}),p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));
  try{
   await p.goto(origin);await chooseDropdown(p,'recipe','flowing-ribbon');await chooseDropdown(p,'width','narrow');await p.locator('#sample-form input').fill('Keep user input');await p.locator('#pause').click();await p.locator('#static').click();await p.locator('details:has(> #diff)').evaluate(el=>el.open=false);
   await p.evaluate(()=>{window.savedNativeInput=document.querySelector('#sample-form input');window.savedHost=document.querySelector('#preview');window.savedLayer=document.querySelector('[data-dig-effect]');window.savedParameter=document.querySelector('[data-parameter="speed"]');});
   await p.locator('#language button[data-lang="en"]').click();assert.equal(await p.locator('html').getAttribute('lang'),'en');assert.equal(await p.locator('#width').inputValue(),'narrow');assert.equal(await p.locator('#sample-form input').inputValue(),'Keep user input');assert.equal(await p.locator('#pause').textContent(),'Play');assert.equal(await p.locator('#sample-form button').textContent(),'Save project');assert.equal(await p.locator('#diff').textContent(),'Same as original');assert.equal(await p.locator('#static').getAttribute('aria-pressed'),'true');assert.equal(await p.locator('details:has(> #diff)').evaluate(el=>el.open),false);assert.equal(await p.locator('[data-parameter="speed"]').getAttribute('aria-label'),'Speed');
   assert.equal(await p.evaluate(()=>window.savedNativeInput===document.querySelector('#sample-form input')&&window.savedHost===document.querySelector('#preview')&&window.savedLayer===document.querySelector('[data-dig-effect]')&&window.savedParameter===document.querySelector('[data-parameter="speed"]')),true);
   await p.locator('#language button[data-lang="zh-CN"]').click();assert.equal(await p.locator('[data-parameter="speed"]').getAttribute('aria-label'),'速度');assert.equal(await p.locator('#sample-form input').inputValue(),'Keep user input');
   const imported=structuredClone(ribbon);imported.id='native-host-import';
   imported.parameters.push({id:'color-space',label:{en:'Color space','zh-CN':'色彩空间'},group:'Color',layer:'ribbon',prop:'colorSpace',control:'select',options:['oklch','oklab'],default:'oklch'});
   await p.locator('#import').setInputFiles({name:'host.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(imported))});await p.waitForFunction(()=>document.querySelector('#recipe').value==='native-host-import');assert.equal(await p.locator('#width').inputValue(),'narrow');assert.equal(await p.locator('#sample-form input').inputValue(),'Keep user input');assert.equal(await p.evaluate(()=>window.savedNativeInput===document.querySelector('#sample-form input')&&window.savedHost===document.querySelector('#preview')),true);assert.equal(await p.locator('[data-dig-effect]').count(),1);assert.equal(await p.locator('#static').getAttribute('aria-pressed'),'true');
   const colorSpace=p.locator('#dropdown-trigger-parameter-color-space');
   await colorSpace.press('ArrowDown');
   await p.locator('#dropdown-parameter-color-space [data-value="oklch"]').press('ArrowDown');
   await p.locator('#dropdown-parameter-color-space [data-value="oklab"]').press('Enter');
   assert.equal(await colorSpace.textContent(),'oklab');
   assert.equal(await colorSpace.evaluate(el=>el===document.activeElement),true);
   await p.locator('#undo').click();
   assert.equal(await colorSpace.textContent(),'oklch');
   await chooseDropdown(p,'mount','illustration');
   assert.equal(await p.locator('#preview').getAttribute('data-slot'),'illustration');
   await p.locator('#undo').click();
   assert.equal(await p.locator('#mount').inputValue(),ribbon.mount.slot);
  }finally{await context.close();}
 });
 await check('new compositor enums mount through the Dig adapter and reopen from Lab ZIP export',async()=>{
  const outcome=await page.evaluate(async original=>{
   const {mountEffect}=await import('/assets/effects/runtime.mjs'),states=[];const host=document.createElement('div');host.style.cssText='position:relative;width:420px;height:200px';document.body.prepend(host);let c;
   try{for(const props of [{blendMode:'normal-oklch'},{blendMode:'normal-oklab'},{maskType:'alphaInverted'},{maskType:'luminanceInverted'}]){const recipe=structuredClone(original);recipe.composition.unshift({id:'mask',type:'RadialGradient',props:{}});Object.assign(recipe.composition[1].props,{maskSource:'mask',...props});c=mountEffect(host,recipe,{tokens:()=>({'--dig-bg':'#fff','--dig-bg-soft':'#eee','--dig-accent':'#09f','--dig-accent-2':'#9ff'})});await c.ready;await new Promise(requestAnimationFrame);await new Promise(requestAnimationFrame);states.push(c.getState());c.destroy();c=null;if(host.querySelector('[data-dig-effect]'))throw Error('Compositor layer leaked');}}finally{c?.destroy();host.remove();}return states;
  },ribbon);assert.equal(outcome.length,4);assert.ok(outcome.every(s=>s.state==='running'),JSON.stringify(outcome));
  const context=await browser.newContext({acceptDownloads:true}),p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));
  try{const recipe=structuredClone(ribbon);recipe.id='browser-compositor';recipe.composition.unshift({id:'mask',type:'RadialGradient',props:{}});Object.assign(recipe.composition[1].props,{maskSource:'mask',maskType:'alphaInverted',blendMode:'normal-oklch'});await p.goto(origin);await p.locator('#import').setInputFiles({name:'compositor.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(recipe))});await p.waitForFunction(()=>document.querySelector('[data-dig-effect]')?.dataset.digEffect==='browser-compositor'&&document.querySelector('[data-dig-effect]').dataset.state==='running');const event=p.waitForEvent('download');await p.locator('#export').click();const download=await event,file=path.join(dir,'compositor.zip');await download.saveAs(file);const archive=readEffectArchive(await fs.readFile(file));assert.equal(archive.recipe.composition[1].props.maskType,'alphaInverted');assert.equal(archive.recipe.composition[1].props.blendMode,'normal-oklch');await runEffectCLI(['import',file]);await fs.writeFile(path.join(dir,'compositor-preview.html'),archive.files['preview.html']);await p.goto(origin+'/compositor-preview.html');await p.waitForFunction(()=>document.querySelector('[data-dig-effect]')?.dataset.state==='running');assert.equal(await p.locator('[data-dig-effect]').count(),1);}finally{await context.close();}
 });
 await check('complete replacement matches fresh GPU rendering for nested transform and boundingBox edits',async()=>{
  await fs.writeFile(path.join(dir,'replacement.html'),'<html><head><style>body{margin:0}#replacement{position:relative;width:240px;height:160px;background:#000}</style></head><body><div id="replacement"></div></body></html>');
  const context=await browser.newContext({reducedMotion:'no-preference'}),p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));await p.goto(origin+'/replacement.html');
  const full={offsetX:.2,offsetY:.1,rotation:25,scale:.6,anchorX:.3,anchorY:.7,edges:'transparent'};
  try{for(const nested of [false,true])for(const field of [...Object.keys(full),'transform-null','boundingBox-null','boundingBox-false','boundingBox-partial']){
   const recipe=structuredClone(ribbon),paint={id:'paint',type:'SolidColor',props:{color:'#ff0000',transform:{...full}}};if(field==='edges')paint.props.transform.edges='mirror';if(field.startsWith('boundingBox')){delete paint.props.transform;paint.props.boundingBox={x:{value:.2,unit:'uv'},width:{value:.6,unit:'uv'},height:{value:.7,unit:'uv'},rotation:20};}recipe.composition=nested?[{id:'group',type:'Group',props:{},children:[paint]}]:[paint];recipe.parameters=[];recipe.theme_bindings={};recipe.fallback={type:'css-gradient',colors:['#000000','#000000']};
   await p.evaluate(async recipe=>{const {mountEffect}=await import('/assets/effects/runtime.mjs');window.mountEffect=mountEffect;window.recipe=recipe;window.host=document.getElementById('replacement');window.c=mountEffect(host,recipe);await c.ready;await new Promise(requestAnimationFrame);await new Promise(requestAnimationFrame);},recipe);
   await p.evaluate(async({field,nested})=>{const next=structuredClone(recipe),target=nested?next.composition[0].children[0]:next.composition[0];if(field==='transform-null')target.props.transform=null;else if(field==='boundingBox-null')target.props.boundingBox=null;else if(field==='boundingBox-false')target.props.boundingBox=false;else if(field==='boundingBox-partial')target.props.boundingBox={width:{value:.6,unit:'uv'}};else delete target.props.transform[field];window.next=next;c.update(next);await new Promise(requestAnimationFrame);await new Promise(requestAnimationFrame);},{field,nested});
   await p.waitForFunction(()=>document.querySelector('[data-dig-effect]')?.dataset.state==='running');const updated=await p.locator('#replacement').screenshot();
   await p.evaluate(async()=>{c.destroy();c=mountEffect(host,next);await c.ready;await new Promise(requestAnimationFrame);await new Promise(requestAnimationFrame);});await p.waitForFunction(()=>document.querySelector('[data-dig-effect]')?.dataset.state==='running');const fresh=await p.locator('#replacement').screenshot();assert.ok(updated.equals(fresh),'updated/fresh pixels differ: '+nested+' '+field);await p.evaluate(()=>c.destroy());assert.equal(await p.locator('[data-dig-effect]').count(),0);
  }}finally{await context.close();}
 });
 await check('React recipe replacement resets transform while preserving native child state',async()=>{
  const recipe=structuredClone(ribbon);recipe.composition=[{id:'paint',type:'SolidColor',props:{color:'#ff0000',transform:{offsetX:.3,scale:.6}}}];recipe.parameters=[];recipe.theme_bindings={};recipe.fallback={type:'css-gradient',colors:['#000000','#000000']};
  await build({stdin:{contents:`import React from 'react';import{createRoot}from'react-dom/client';import{DigEffect}from'${path.join(packageRoot,'adapters/react/DigEffect.jsx')}';let root=createRoot(document.getElementById('root'));window.renderRecipe=(recipe,fresh=false)=>{if(fresh){root.unmount();root=createRoot(document.getElementById('root'));}root.render(<React.StrictMode><DigEffect recipe={recipe} style={{width:240,height:160}}><input id="native-child" aria-label="Native child" /></DigEffect></React.StrictMode>);};window.renderRecipe(${JSON.stringify(recipe)});window.unmount=()=>root.unmount();`,resolveDir:packageRoot,loader:'jsx'},bundle:true,format:'esm',external:['./shaders-js.mjs'],outfile:path.join(dir,'replacement-react.mjs')});
  await fs.writeFile(path.join(dir,'replacement-react.html'),'<html><head><style>body{margin:0}input{opacity:0;position:absolute}</style></head><body><div id="root"></div><script type="module" src="/replacement-react.mjs"></script></body></html>');
  const context=await browser.newContext({reducedMotion:'no-preference'}),p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));
  try{await p.goto(origin+'/replacement-react.html');await p.waitForFunction(()=>document.querySelector('[data-dig-effect]')?.dataset.state==='running');await p.locator('#native-child').fill('kept');await p.evaluate(()=>window.nativeChild=document.getElementById('native-child'));const next=structuredClone(recipe);delete next.composition[0].props.transform.offsetX;await p.evaluate(async next=>{renderRecipe(next);await new Promise(requestAnimationFrame);await new Promise(requestAnimationFrame);},next);assert.equal(await p.locator('#native-child').inputValue(),'kept');assert.ok(await p.evaluate(()=>nativeChild===document.getElementById('native-child')));const updated=await p.locator('#root').screenshot();await p.evaluate(next=>renderRecipe(next,true),next);await p.waitForFunction(()=>document.querySelector('[data-dig-effect]')?.dataset.state==='running');const fresh=await p.locator('#root').screenshot();assert.ok(updated.equals(fresh),'React updated/fresh pixels differ');await p.evaluate(()=>unmount());assert.equal(await p.locator('[data-dig-effect]').count(),0);}finally{await context.close();}
 });
 assert.deepEqual(errors,[]);
 const info={date:'2026-10-14',device:os.platform()+' '+os.arch(),browser:await browser.version(),provider:'shaders 4.0.4',viewport:'1280x960 and 390x844',results,errors,performance_note:'Durations measure complete test scenarios; they are not GPU frame timings or a universal performance guarantee.'};await fs.writeFile(path.join(reportDir,'browser-results.json'),JSON.stringify(info,null,2));
 console.log(JSON.stringify({passed:results.length,browser:info.browser,report:reportDir}));
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve));await fs.rm(dir,{recursive:true,force:true});}

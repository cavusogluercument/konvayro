import {createRequire} from 'node:module';
import {mkdtempSync,rmSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {makeServer} from '../src/server.mjs';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const tmp=mkdtempSync(join(tmpdir(),'sv-screenshots-'));
const server=makeServer({dbPath:join(tmp,'db.json')});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
mkdirSync('docs/screenshots',{recursive:true});
const capture=async(page,name)=>{await page.screenshot({path:'docs/screenshots/'+name+'.jpg',type:'jpeg',quality:91});console.log('Screenshot:',name)};
const page=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
try{
 await page.goto(url);await page.locator('.conversation').first().waitFor();
 await capture(page,'01-messages-desktop');
 await page.locator('[data-chat="team"]').click();await page.getByRole('heading',{name:'Studio Ekibi'}).first().waitFor();await capture(page,'02-group-chat');
 await page.getByLabel('Yeni sohbet').click();await page.getByRole('dialog').waitFor();await capture(page,'03-create-chat');
 await page.getByLabel('Kapat').last().click();
 await page.locator('[data-tab=people]').click();await page.locator('.person-card').first().waitFor();await capture(page,'04-contacts');
 await page.locator('[data-tab=stories]').click();await page.locator('.story-card').first().waitFor();await capture(page,'05-status');
 await page.locator('[data-story=s1]').click();await page.locator('.story-view').waitFor();await capture(page,'06-status-view');await page.keyboard.press('Escape');
 await page.locator('.rail [data-tab=settings]').first().click();await page.locator('#profile-form').waitFor();await capture(page,'07-settings');
 await page.locator('.setting-row').click();await page.locator('[data-tab=chats]').click();await capture(page,'08-dark-theme');await page.locator('.rail-bottom [data-action=theme]').click();
 // Functional check from two independent browser contexts.
 await page.locator('[data-chat=selin]').click();
 const receiver=await browser.newPage({viewport:{width:1280,height:800}});receiver.on('pageerror',e=>errors.push(e.message));
 await receiver.goto(url);await receiver.locator('.conversation').first().waitFor();await receiver.locator('.rail [data-tab=settings]').first().click();await receiver.locator('#account').selectOption('selin');await receiver.waitForTimeout(200);await receiver.locator('[data-tab=chats]').click();await receiver.locator('[data-chat=selin]').click();
 await page.locator('#message').fill('Canlı mesaj testi — merhaba!');await page.getByRole('button',{name:'Gönder',exact:true}).click();
 await receiver.locator('.message-text').filter({hasText:'Canlı mesaj testi — merhaba!'}).waitFor();
 await page.locator('#file').setInputFiles({name:'proje-notu.txt',mimeType:'text/plain',buffer:Buffer.from('KONVAYRO test file')});await page.locator('.pending-file').waitFor();await page.getByRole('button',{name:'Gönder',exact:true}).click();await receiver.locator('.attachment').filter({hasText:'proje-notu.txt'}).waitFor();await capture(page,'09-file-sharing');
 await page.locator('#search').fill('Selin');if(await page.locator('.conversation').count()!==1)throw Error('Search filtering failed');await page.locator('#search').fill('');
 const mobile=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});await mobile.goto(url);await mobile.locator('.conversation').first().waitFor();await capture(mobile,'10-mobile-inbox');await mobile.locator('[data-chat=selin]').click();await mobile.locator('.chat-header').waitFor();await capture(mobile,'11-mobile-chat');
 if(errors.length)throw Error(errors.join('; '));
 console.log('Browser smoke: PASS — navigation, two-context realtime delivery, attachment, search, mobile layout.');
}finally{await browser.close();await new Promise(r=>server.close(r));rmSync(tmp,{recursive:true,force:true})}

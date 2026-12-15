import test from "node:test";
import assert from "node:assert/strict";
import {createLocalTestServer} from "../server/local-server.mjs";

test("local Test Lab serves UI, rejects arbitrary content, persists only sanitized events", async t => {
  const server=createLocalTestServer();
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  t.after(()=>new Promise(resolve=>server.close(resolve)));
  const root="http://127.0.0.1:"+server.address().port;
  const health=await fetch(root+"/api/health");
  assert.equal(health.status,200);
  const meta=await health.json();
  assert.equal(meta.ownerAuth,"not_available");
  assert.equal(meta.centralSiteStorage,false);
  const html=await fetch(root+"/");
  assert.equal(html.status,200);
  assert.match(await html.text(),/GS Pen \| Your video workspace/);
  const helper=await fetch(root+"/modules/recovery-guidance.mjs");
  assert.equal(helper.status,200);
  assert.match(helper.headers.get("content-type"),/text\/javascript/);
  assert.match(await helper.text(),/export function recoveryGuidance/);
  for (const [icon,type] of [["/brand-logo.png","image/png"],["/favicon-16.png","image/png"],["/favicon-32.png","image/png"],["/apple-touch-icon.png","image/png"],["/favicon.ico","image/x-icon"]]) {
    const image=await fetch(root+icon);
    assert.equal(image.status,200,icon);
    assert.equal(image.headers.get("content-type"),type,icon);
    assert.ok((await image.arrayBuffer()).byteLength>0,icon);
  }
  const arbitrary=await fetch(root+"/modules/not-approved.mjs");
  assert.equal(arbitrary.status,404);
  const otherImage=await fetch(root+"/docs/brand/full-logo-512.png");
  assert.equal(otherImage.status,404);
  const blocked=await fetch(root+"/api/diagnostics",{
    method:"POST",headers:{"Content-Type":"application/json","Origin":"https://evil.test"},
    body:JSON.stringify({traceId:"testing",stage:"finished"})
  });
  assert.equal(blocked.status,403);
  const event={
    traceId:"server_test_001",platform:"tiktok",sourceDomain:"www.tiktok.com",
    linkType:"creator_video",stage:"provider_page_fetch",status:"failed",code:"PROVIDER_BLOCKED",
    source:"browser",build:"testlab_v1",httpStatus:403,captionText:"DO NOT STORE SECRET",
    url:"https://www.tiktok.com/@creator/video/7538539956029902111"
  };
  const saved=await fetch(root+"/api/diagnostics",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(event)});
  assert.equal(saved.status,200);
  assert.equal((await saved.json()).saved,true);
  const logs=await fetch(root+"/api/diagnostics");
  const body=await logs.text();
  assert.equal(body.includes("DO NOT STORE SECRET"),false);
  assert.equal(body.includes("7538539956029902111"),false);
  assert.ok(body.includes("creator_video"));
  assert.ok(body.includes("www.tiktok.com"));
  const unsupported=await fetch(root+"/api/captions",{
    method:"POST",headers:{"Content-Type":"application/json"},
    body:JSON.stringify({url:"https://www.instagram.com/reel/C9abcdEFG12/",traceId:"server_test_002"})
  });
  const response=await unsupported.json();
  assert.equal(response.code,"NOT_IMPLEMENTED");
  assert.equal(response.diagnosticsStored,true);
  const clear=await fetch(root+"/api/diagnostics",{method:"DELETE"});
  assert.equal(clear.status,200);
});


test("development access key protects all diagnostic reads and caption requests", async t => {
  const key="a".repeat(48);
  const server=createLocalTestServer({developmentKey:key});
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  t.after(()=>new Promise(resolve=>server.close(resolve)));
  const root="http://127.0.0.1:"+server.address().port;
  const health=await (await fetch(root+"/api/health")).json();
  assert.equal(health.authRequired,true);
  assert.equal((await fetch(root+"/api/diagnostics")).status,401);
  assert.equal((await fetch(root+"/api/diagnostics",{headers:{"X-GS-Pen-Dev-Key":"b".repeat(48)}})).status,401);
  assert.equal((await fetch(root+"/api/diagnostics",{headers:{"X-GS-Pen-Dev-Key":key}})).status,200);
  const blocked=await fetch(root+"/api/captions",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({url:"https://www.tiktok.com/@example/video/7538539956029902111",traceId:"short"})});
  assert.equal(blocked.status,401);
});

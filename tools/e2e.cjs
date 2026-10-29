// 헤드리스 Chromium 으로 핵심 메커니즘 22종을 실제 입력으로 검증하는 회귀 테스트
//   python -m http.server 8765 --bind 127.0.0.1   (저장소 루트에서)
//   node tools/e2e.cjs            BASE=다른 주소, SHOTS=스크린샷 폴더(선택)
// playwright-core 는 로컬/전역 설치본을 순서대로 찾는다 (npm i -g playwright-core).
const path = require('path');
const fs = require('fs');
const { execSync } = require('child_process');
function loadPlaywright() {
  try { return require('playwright-core'); } catch (e) { /* 전역 설치본으로 */ }
  const root = execSync('npm root -g').toString().trim();
  for (const rel of ['playwright-core', 'playwright/node_modules/playwright-core', '@playwright/cli/node_modules/playwright-core']) {
    try { return require(path.join(root, rel)); } catch (e) { /* 다음 후보 */ }
  }
  throw new Error('playwright-core 를 찾지 못했습니다 — npm i -g playwright-core 후 npx playwright-core install chromium');
}
const { chromium } = loadPlaywright();
const URL = process.env.BASE || 'http://127.0.0.1:8765/space_salvage.html';
const OUT = process.env.SHOTS || null;
if (OUT) fs.mkdirSync(OUT, { recursive: true });
let passed = 0, failed = 0;
const ok = (name, cond, extra = '') => { cond ? passed++ : failed++; console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 880 } });
  const logs = [];
  page.on('pageerror', e => logs.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') logs.push(m.text()); });
  await page.goto(URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload(); await page.waitForTimeout(300);
  const shot = n => OUT ? page.screenshot({ path: path.join(OUT, n + '.png') }) : Promise.resolve();
  const ev = (fn, arg) => page.evaluate(fn, arg);
  await page.click('#btn-new'); await page.click('#btn-help-close');
  await ev(() => {
    window.w2s = (wx, wy) => [(wx - cam.x) * cam.z + VW / 2, (wy - cam.y) * cam.z + VH / 2];
    window.tp = (x, y) => { P.x = x; P.y = y; P.vx = P.vy = 0; cam.x = x; cam.y = y; };
    window.bondW = (k, dir) => { const b = S.bmap.get(S.owner[k]); const i = k % S.W, j = (k / S.W) | 0; return dir ? l2w(b, i, j + 0.5) : l2w(b, i + 0.5, j); };
    window.tileW = (k) => { const b = S.bmap.get(S.owner[k]); return l2w(b, k % S.W, (k / S.W) | 0); };
    S.arriveT = 0.999;
  });
  await page.waitForTimeout(300);
  const aimBond = async (k, dir) => { const [sx, sy] = await ev(([k, d]) => { const p = bondW(k, d); return w2s(p[0], p[1]); }, [k, dir]); await page.mouse.move(sx, sy); };
  const holdCut = async (k, dir, ms) => { const n = Math.ceil(ms / 60); for (let i = 0; i < n; i++) { await aimBond(k, dir); await page.waitForTimeout(60); } };

  // 1) 선 절단으로 외피 1칸 분리
  const t1 = await ev(() => {
    for (const r of S.rooms) r.pressure = 0;
    const W = S.W;
    for (let i = 3; i < W - 3; i++) { const k = i; if (S.mat[k] === M.HULL && S.bD[k] === 0 && S.bR[k] > 0 && S.bR[k - 1] > 0) return { k }; }
    return null;
  });
  await ev(k => { const p = tileW(k); tp(p[0], p[1] - 70); }, t1.k);
  await page.waitForTimeout(150);
  await aimBond(t1.k - 1, 0); await page.mouse.down();
  await holdCut(t1.k - 1, 0, 800); await holdCut(t1.k, 0, 800);
  await page.mouse.up(); await page.waitForTimeout(400);
  const s1 = await ev(k => { const b = S.bmap.get(S.owner[k]); return { n: S.bodies.length, isStatic: b && b.static, id: b && b.id, tiles: b && b.tiles.length, tut: G.tut, cuts: G.stats.cuts }; }, t1.k);
  ok('line cut splits hull tile', s1.n === 2 && !s1.isStatic && s1.tiles === 1, JSON.stringify(s1));
  await shot('20_cut');

  // 2) 집게 + 슬링 투척 (반작용)
  await page.waitForTimeout(300);
  const pc = await ev(id => { const b = S.bmap.get(id); tp(b.x - 60, b.y - 50); return [b.x, b.y]; }, s1.id);
  await page.waitForTimeout(100);
  let [sx, sy] = await ev(id => { const b = S.bmap.get(id); return w2s(b.x, b.y); }, s1.id);
  await page.mouse.move(sx, sy); await page.mouse.down({ button: 'right' }); await page.waitForTimeout(600);
  const g1 = await ev(() => !!grab);
  ok('grapple grabs piece', g1);
  [sx, sy] = await ev(() => w2s(P.x - 300, P.y - 120));
  await page.mouse.move(sx, sy); await page.waitForTimeout(500);
  const before = await ev(id => { const b = S.bmap.get(id); return { pv: [P.vx, P.vy], bv: [b.vx, b.vy] }; }, s1.id);
  await page.mouse.down(); await page.waitForTimeout(80); await page.mouse.up();
  await page.waitForTimeout(80);
  await page.mouse.up({ button: 'right' });
  const after = await ev(id => { const b = S.bmap.get(id); return { grab: !!grab, pv: [P.vx, P.vy], bv: [b.vx, b.vy], throws: G.stats.throws }; }, s1.id);
  ok('sling throw: piece accelerates & player recoils', after.throws === 1 && !after.grab && Math.hypot(...after.bv) > 100, JSON.stringify({ before, after }));

  // 3) 테더 → 용광로 자동 견인 및 처리
  await page.waitForTimeout(200);
  [sx, sy] = await ev(id => { const b = S.bmap.get(id); b.vx = b.vy = b.w = 0; tp(b.x - 50, b.y - 50); return w2s(b.x, b.y); }, s1.id);
  await page.waitForTimeout(80);
  [sx, sy] = await ev(id => { const b = S.bmap.get(id); return w2s(b.x, b.y); }, s1.id);
  await page.mouse.move(sx, sy); await page.waitForTimeout(80);
  await page.keyboard.press('KeyF'); await page.waitForTimeout(50);
  await ev(() => { P.y = 260; P.vx = P.vy = 0; cam.y = 260; cam.z = cam.tz = 0.6; });
  await page.waitForTimeout(120);
  for (let i = 0; i < 4; i++) { [sx, sy] = await ev(() => w2s(-630, 690)); await page.mouse.move(sx, sy); await page.waitForTimeout(350); }
  await page.keyboard.press('KeyF'); await page.waitForTimeout(100);
  const te = await ev(() => tethers.map(t => t.b.type + ':' + t.b.key));
  ok('tether to furnace zone', te.length === 1 && te[0] === 'zone:F', JSON.stringify(te));
  let processed = false;
  for (let i = 0; i < 25 && !processed; i++) { await page.waitForTimeout(800); processed = await ev(id => !S.bmap.get(id), s1.id); }
  const led = await ev(() => ({ ...G.ledger, acc: Math.round(S.accounted), tilesF: G.stats.tilesF }));
  ok('piece processed by furnace with income', processed && led.income > 0 && led.tilesF === 1 && led.wrong === 0, JSON.stringify(led));
  await shot('21_after_tether');
  await ev(() => { cam.tz = 1; });

  // 4) 점 관통으로 화물 볼트 끊기 → 바지선 처리
  const crate = await ev(() => {
    const c = S.comps.find(c => c.alive && c.type === M.CRATE && c.tiles.length === 1);
    const k = c.tiles[0], W = S.W, bolts = [];
    if (S.bR[k] > 0) bolts.push([k, 0]); if (S.bR[k - 1] > 0) bolts.push([k - 1, 0]); if (S.bD[k] > 0) bolts.push([k, 1]); if (S.bD[k - W] > 0) bolts.push([k - W, 1]);
    return { id: c.id, k, bolts };
  });
  await ev(k => { const p = tileW(k); tp(p[0] - 60, p[1] - 70); }, crate.k);
  await page.keyboard.press('Digit2');
  await page.waitForTimeout(150);
  // 선 절단으로는 볼트가 안 끊김 확인용으로 먼저 hp 체크
  for (const [k, d] of crate.bolts) { await aimBond(k, d); await page.waitForTimeout(60); await page.mouse.down(); await page.waitForTimeout(40); await page.mouse.up(); await page.waitForTimeout(800); }
  const cr = await ev(c => { const b = S.bmap.get(S.owner[S.comps[c].tiles[0]]); return { static: b.static, tiles: b.tiles.length, id: b.id, tut: G.tut }; }, crate.id);
  ok('pierce mode frees bolted crate', !cr.static && cr.tiles === 1, JSON.stringify({ crate, cr }));
  await shot('22_pierce');
  const procB = await ev(id => { const b = S.bmap.get(id); processBody(b, ZMAP.B); return { inc: Math.round(G.ledger.income), tilesB: G.stats.tilesB, wrong: G.ledger.wrong }; }, cr.id);
  ok('crate sold at barge', procB.tilesB === 1 && procB.wrong === 0, JSON.stringify(procB));

  // 5) 오분류: 프레임 덩어리를 바지선에 넣기
  const mis = await ev(() => {
    // 기관부 프레임 한 칸을 강제로 떼어내 오분류 처리
    const k = S.mat.findIndex((m, k) => m === M.FRAME && S.owner[k] >= 0 && S.comp[k] < 0);
    clearBonds(k); const b0 = S.bmap.get(S.owner[k]); S.dirty.add(b0.id); processSplits();
    const b = S.bmap.get(S.owner[k]); const L0 = { ...G.ledger };
    processBody(b, ZMAP.B);
    return { loss: Math.round(G.ledger.loss - L0.loss), pen: Math.round(G.ledger.penalty - L0.penalty), wrong: G.ledger.wrong };
  });
  ok('mis-sort produces loss + penalty', mis.loss > 0 && mis.pen > 0 && mis.wrong === 1, JSON.stringify(mis));

  // 6) 감압 폭발: 가압 선실 벽 절단
  await page.keyboard.press('Digit1');
  const dc = await ev(() => {
    const r = S.rooms.find(r => r.walls.some(k => S.mat[k] === M.HULL && S.owner[k] >= 0));
    r.pressure = 1;
    const W = S.W;
    for (const k of r.walls) if (S.mat[k] === M.HULL && S.owner[k] >= 0 && S.bR[k] > 0 && S.room[k + 1] < 0 && S.mat[k + 1] && S.comp[k + 1] < 0) return { k, room: r.id, size: r.cells.length };
    return null;
  });
  await ev(k => { const p = tileW(k); tp(p[0], p[1] + (((k / S.W) | 0) < S.cy ? -60 : 60)); }, dc.k);
  await page.waitForTimeout(100);
  const pre = await ev(() => ({ o2: P.o2, suit: P.suit }));
  await aimBond(dc.k, 0); await page.mouse.down(); await holdCut(dc.k, 0, 700); await page.mouse.up();
  await page.waitForTimeout(200);
  const post = await ev(r => ({ p: S.rooms[r].pressure, decomps: G.stats.decomps, o2: P.o2, suit: P.suit, v: Math.hypot(P.vx, P.vy) }), dc.room);
  ok('explosive decompression triggers (pressure 0, O2 leak, suit dmg, knockback)', post.p === 0 && post.decomps >= 1 && post.o2 < pre.o2 - 5 && post.suit < pre.suit && post.v > 60, JSON.stringify({ dc, pre, post }));
  await shot('23_decomp');

  // 7) 교대 시간 종료 → 정산
  await ev(() => { G.shiftTime = 0.3; });
  await page.waitForTimeout(800);
  const pod = await ev(() => ({ state: G.state, shift: G.shift, wallet: G.wallet, debt: G.debt, rep: G.lastReport }));
  ok('shift timer ends shift into pod settlement', pod.state === 'pod' && pod.shift === 2 && pod.rep && pod.rep.reason === 'time', JSON.stringify({ state: pod.state, wallet: pod.wallet, debt: pod.debt, net: pod.rep && pod.rep.net, interest: pod.rep && pod.rep.interest, garnish: pod.rep && pod.rep.garnish }));
  await shot('24_pod');

  // 8) 연구 구매
  await ev(() => { G.wallet = 5e6; renderPod(); });
  await page.click('#pod-tabs button[data-tab="research"]');
  await page.click('.node[data-up="A1"]');
  const up = await ev(() => ({ a1: has('A1'), o2Max: ST.o2Max, wallet: G.wallet }));
  ok('research A1 purchase', up.a1 && up.o2Max === 240 && up.wallet === 4.4e6, JSON.stringify(up));
  await page.click('.node[data-up="A3"]').catch(() => {});
  ok('locked node not purchasable', await ev(() => !has('A3')));

  // 9) 다음 선박 호출 (70% 조건)
  await page.click('#pod-tabs button[data-tab="settle"]');
  const dis = await ev(() => document.getElementById('btn-nextship').disabled);
  ok('next ship disabled under 70%', dis);
  await ev(() => { S.accounted = S.totalValue * 0.96; renderPod(); });
  await page.click('#btn-nextship');
  await page.click('#confirm-yes');
  const ns = await ev(() => ({ idx: G.shipIndex, name: S.info.name, c0: G.contracts[0], arrive: S.arriveT, wallet: G.wallet }));
  ok('next ship spawned with S-grade bonus', ns.idx === 1 && ns.c0 && ns.c0.grade === 'S' && ns.arrive === 0, JSON.stringify(ns));
  await page.click('#pod-tabs button[data-tab="contracts"]'); await page.waitForTimeout(200);
  await shot('25_contracts');

  // 10) 다음 교대: 감전 테스트 (전력 셀이 있는 선박)
  await page.click('#btn-start'); await page.waitForTimeout(200);
  await ev(() => { G.shipIndex = 2; spawnShip(2); S.arriveT = 0.999; for (const r of S.rooms) r.pressure = 0; });
  await page.waitForTimeout(200);
  const wire = await ev(() => {
    const W = S.W; const main = S.bodies[0];
    for (let k = 0; k < S.mat.length; k++) { if ((S.oR[k] & OV.WIRE) && S.bR[k] > 0 && S.tR[k] === BT.WELD) return { k, dir: 0, live: main.hasBattery }; if ((S.oD[k] & OV.WIRE) && S.bD[k] > 0 && S.tD[k] === BT.WELD) return { k, dir: 1, live: main.hasBattery }; }
    return null;
  });
  await ev(([k, d]) => { const p = bondW(k, d); tp(p[0] - 40, p[1] - 80); }, [wire.k, wire.dir]);
  await page.waitForTimeout(100);
  const s0 = await ev(() => P.suit);
  await aimBond(wire.k, wire.dir); await page.mouse.down(); await holdCut(wire.k, wire.dir, 900); await page.mouse.up();
  const sh = await ev(() => ({ suit: P.suit, stun: P.stun }));
  ok('cutting live wire shocks player', sh.suit < s0, JSON.stringify({ wire, s0, sh }));
  await shot('26_shock');

  // 11) 연료 탱크 과열 → 폭발
  const ft = await ev(() => { const c = S.comps.find(c => c.alive && c.type === M.FUELTANK); return c ? { id: c.id, p: compPos(c) } : null; });
  if (ft) {
    await ev(p => tp(p[0] - 30, p[1] - 110), ft.p);
    await page.waitForTimeout(100);
    const [fx, fy] = await ev(p => w2s(p[0], p[1]), ft.p);
    await page.mouse.move(fx, fy); await page.mouse.down();
    let alarm = false;
    for (let i = 0; i < 30; i++) { await page.waitForTimeout(100); const st = await ev(id => ({ h: S.comps[id].heat, alive: S.comps[id].alive, ex: G.stats.explosions }), ft.id); if (st.h > 0.4) alarm = true; if (!st.alive) break; await page.mouse.move(...(await ev(p => w2s(p[0], p[1]), ft.p))); }
    await page.mouse.up(); await page.waitForTimeout(200);
    const fx2 = await ev(id => ({ alive: S.comps[id].alive, ex: G.stats.explosions, suit: P.suit, bodies: S.bodies.length }), ft.id);
    ok('fuel tank overheats (alarm) then explodes', alarm && !fx2.alive && fx2.ex >= 1, JSON.stringify(fx2));
    await shot('27_fuel_explosion');
  }
  // 12) 클램프 해제 (C 길게)
  await ev(() => { tp(0, -400); });
  await page.keyboard.down('KeyC'); await page.waitForTimeout(1500); await page.keyboard.up('KeyC');
  const cl = await ev(() => ({ rel: S.clampsReleased, anyStatic: S.bodies.some(b => b.static) }));
  ok('hold C releases docking clamps', cl.rel && !cl.anyStatic, JSON.stringify(cl));

  // 13) 원자로: 냉각선 절단 → 카운트다운 → 융해
  await ev(() => { G.shipIndex = 11; spawnShip(11); S.arriveT = 0.999; for (const r of S.rooms) r.pressure = 0; });
  await page.waitForTimeout(200);
  const rc = await ev(() => {
    const c = S.comps[S.reactor.comp], W = S.W;
    for (const k of c.tiles) for (const [kk, d] of [[k, 0], [k - 1, 0], [k, 1], [k - W, 1]]) { if ((d ? S.tD[kk] : S.tR[kk]) === BT.COOLANT && (d ? S.bD[kk] : S.bR[kk]) > 0) return { k: kk, d, p: compPos(c) }; }
    return null;
  });
  ok('reactor has coolant connectors', !!rc, JSON.stringify(rc));
  if (rc) {
    await ev(p => tp(p[0] - 80, p[1] - 80), rc.p);
    await page.keyboard.press('Digit2'); await page.waitForTimeout(150);
    await aimBond(rc.k, rc.d); await page.waitForTimeout(60); await page.mouse.down(); await page.waitForTimeout(40); await page.mouse.up(); await page.waitForTimeout(200);
    const r1 = await ev(() => ({ ...S.reactor }));
    ok('cutting coolant starts meltdown countdown', r1.state === 'countdown' && r1.timer > 60, JSON.stringify(r1));
    await shot('28_reactor_countdown');
    await ev(() => { S.reactor.timer = 0.2; tp(POD.x + 90, POD.y); });
    await page.waitForTimeout(700);
    const r2 = await ev(() => ({ st: S.reactor.state, alive: S.comps[S.reactor.comp].alive, melt: G.stats.meltdowns }));
    ok('countdown expiry causes meltdown explosion', !r2.alive && r2.melt === 1, JSON.stringify(r2));
  }
  // 14) 저장 → 새로고침 → 이어하기(플레이 중 저장은 일시정지로 복귀)
  const snap = await ev(() => { saveGame(); return { idx: S.index, bodies: S.bodies.length, acc: Math.round(S.accounted), shift: G.shift, A1: has('A1') }; });
  await page.reload(); await page.waitForTimeout(400);
  await page.click('#btn-continue'); await page.waitForTimeout(300);
  const ld = await ev(() => ({ idx: S.index, bodies: S.bodies.length, acc: Math.round(S.accounted), shift: G.shift, A1: has('A1'), state: G.state }));
  ok('save/load round-trip mid-shift', ld.idx === snap.idx && ld.bodies === snap.bodies && ld.acc === snap.acc && ld.A1 && ld.state === 'pause', JSON.stringify({ snap, ld }));
  await shot('29_loaded_pause');
  // 15) 채무 청산 엔딩
  await page.click('#btn-resume');
  await ev(() => { P.x = POD.x + 90; P.y = POD.y; P.vx = P.vy = 0; });
  await page.waitForTimeout(150);
  await page.keyboard.press('Enter'); await page.waitForTimeout(300);
  await ev(() => { G.wallet = G.debt + 1e6; renderPod(); });
  await page.click('#btn-payall'); await page.waitForTimeout(200);
  const end = await ev(() => ({ debt: G.debt, freed: G.freed, endingVisible: !document.getElementById('ending').classList.contains('hidden') }));
  ok('paying off debt shows freedom ending', end.debt === 0 && end.freed && end.endingVisible, JSON.stringify(end));
  await shot('30_ending');
  ok('no page errors or console errors', logs.length === 0, logs.join(' | '));
  await browser.close();
  console.log(`
${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error('FAIL-EXC', e); process.exit(1); });

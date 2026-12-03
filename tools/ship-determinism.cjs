// 선박 설계도(genShip) 결정성 회귀 테스트.
// 세이브는 원본 대신 변경분만 저장하고 불러올 때 genShip(index)로 설계도를 다시 만든다. 그래서 genShip 출력이
// 조금이라도 바뀌면 기존 세이브가 다른 선체 위에 복원된다. 이 스크립트는 선박 0~39의 설계도 지문을
//   1) Node(vm)에서 계산해 tools/ship-fingerprints.json 과 비교하고
//   2) BASE 가 주어지면 같은 계산을 Chromium 페이지 안에서도 해 Node 결과와 비교한다.
//   node tools/ship-determinism.cjs                         (Node 만)
//   BASE=http://127.0.0.1:8765/space_salvage.html node tools/ship-determinism.cjs   (Node + Chromium)
//   UPDATE=1 node tools/ship-determinism.cjs                (설계도를 일부러 바꿨을 때 지문 갱신 — 기존 세이브가 깨진다)
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const FIXTURE = path.join(__dirname, 'ship-fingerprints.json');
const COUNT = 40; // 30척 + 엔딩 뒤 이어지는 선박 일부(tier 상한 29 이후 구간 포함)

// 설계도 중 세이브 복원(deserializeShip)이 기대는 구조만 순환 참조 없이 직렬화한다.
// 같은 함수 소스를 Node 와 브라우저 양쪽에서 쓴다.
const CANON_SRC = `(function canon(S) {
  const keys = ['W', 'H', 'mat', 'comp', 'owner', 'room', 'doorId', 'valveRoom', 'bR', 'bD', 'tR', 'tD', 'comps', 'rooms', 'doors', 'bodies', 'nextId'];
  const pick = {}; for (const k of keys) pick[k] = S[k];
  const seen = new WeakSet();
  return JSON.stringify(pick, function (k, v) {
    if (typeof v === 'function') return undefined;
    if (ArrayBuffer.isView(v)) return Array.from(v);
    if (v instanceof Map) return ['Map', ...v.entries()];
    if (v instanceof Set) return ['Set', ...v.values()];
    if (v && typeof v === 'object') { if (seen.has(v)) return '[ref]'; seen.add(v); }
    return v;
  });
})`;

function nodeShips() {
  const html = fs.readFileSync(path.join(ROOT, 'space_salvage.html'), 'utf8');
  const m = html.match(/<script>([\s\S]*)\nboot\(\);\n<\/script>/);
  if (!m) throw new Error('space_salvage.html 에서 게임 스크립트를 찾지 못했습니다');
  // 설계도 생성은 DOM 을 쓰지 않는다. 최상위 초기화 코드만 통과시키는 빈 껍데기를 넣는다.
  const stub = () => new Proxy(function () {}, {
    get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : stub()),
    apply: () => stub(), construct: () => stub(), set: () => true,
  });
  const ctx = {
    console, window: stub(), document: stub(), localStorage: stub(), navigator: stub(), AudioContext: stub(),
    requestAnimationFrame: () => 0, setTimeout: () => 0, clearTimeout: () => 0, addEventListener: () => {},
    matchMedia: () => ({ matches: false, addEventListener() {} }), performance: { now: () => 0 },
    innerWidth: 1440, innerHeight: 880, devicePixelRatio: 1,
  };
  vm.createContext(ctx);
  vm.runInContext(m[1] + `\n;globalThis.__ships = n => { const c = ${CANON_SRC}; const out = []; for (let i = 0; i < n; i++) out.push(c(genShip(i))); return out; };`, ctx);
  return ctx.__ships(COUNT);
}

// e2e.cjs 와 같은 순서로 playwright-core 를 찾는다(로컬 → 전역 설치본).
function loadPlaywright() {
  try { return require('playwright-core'); } catch (e) { /* 전역 설치본으로 */ }
  const root = require('child_process').execSync('npm root -g').toString().trim();
  for (const rel of ['playwright-core', 'playwright/node_modules/playwright-core', '@playwright/cli/node_modules/playwright-core']) {
    try { return require(path.join(root, rel)); } catch (e) { /* 다음 후보 */ }
  }
  throw new Error('playwright-core 를 찾지 못했습니다 — npm i -g playwright-core 후 npx playwright-core install chromium');
}

async function browserShips(url) {
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    await page.goto(url);
    return await page.evaluate(([src, n]) => { const c = eval(src); const out = []; for (let i = 0; i < n; i++) out.push(c(genShip(i))); return out; }, [CANON_SRC, COUNT]);
  } finally { await browser.close(); }
}

const sha = s => crypto.createHash('sha256').update(s).digest('hex').slice(0, 16);

(async () => {
  let failed = 0;
  const node = nodeShips();
  const again = nodeShips();
  const nodeFp = node.map(sha);
  const unstable = nodeFp.filter((h, i) => h !== sha(again[i])).length;
  console.log((unstable ? 'FAIL' : 'PASS') + ` genShip 이 같은 실행 환경에서 같은 결과를 냄 (${COUNT}척)`);
  if (unstable) failed++;

  if (process.env.UPDATE) {
    fs.writeFileSync(FIXTURE, JSON.stringify(nodeFp, null, 1) + '\n');
    console.log(`지문 갱신: ${path.relative(ROOT, FIXTURE)}`);
  } else {
    const want = JSON.parse(fs.readFileSync(FIXTURE, 'utf8'));
    const diff = nodeFp.map((h, i) => (h === want[i] ? null : i)).filter(i => i !== null);
    const sameCount = want.length === nodeFp.length;
    console.log((diff.length || !sameCount ? 'FAIL' : 'PASS') + ' 설계도 지문이 저장된 값과 같음' + (diff.length ? ` — 달라진 선박: ${diff.join(', ')} (기존 세이브가 깨집니다)` : ''));
    if (diff.length || !sameCount) failed++;
  }

  if (process.env.BASE) {
    const br = (await browserShips(process.env.BASE)).map(sha);
    const diff = br.map((h, i) => (h === nodeFp[i] ? null : i)).filter(i => i !== null);
    console.log((diff.length ? 'FAIL' : 'PASS') + ' Chromium 과 Node 의 설계도가 같음' + (diff.length ? ` — 달라진 선박: ${diff.join(', ')}` : ''));
    if (diff.length) failed++;
  }
  console.log(failed ? `${failed}건 실패` : '모두 통과');
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });

<div align="center">

# 🛰️ 오비탈 리클레임 42

### Orbital Reclaim 42 — 무중력 우주 고철 인양 시뮬레이터 & 처리장 타이쿤

**플라즈마 커터로 폐선을 잘라 무중력 속에 던지고, 12억 크레딧의 빚을 갚으세요.**

[![지금 플레이](https://img.shields.io/badge/%E2%96%B6%20PLAY%20NOW-jeiel85.github.io%2Forbital--reclaim--42-ff9a3c?style=for-the-badge&labelColor=03060c)](https://jeiel85.github.io/orbital-reclaim-42/)

[![single HTML](https://img.shields.io/badge/single%20file-HTML-5fd4ff?style=flat-square&labelColor=0c1624)](space_salvage.html)
[![dependencies](https://img.shields.io/badge/dependencies-0-6dffa8?style=flat-square&labelColor=0c1624)](#-기술-메모)
[![Canvas 2D](https://img.shields.io/badge/Canvas%202D-Vanilla%20JS-ffd25a?style=flat-square&labelColor=0c1624)](#-기술-메모)
[![Web Audio](https://img.shields.io/badge/Web%20Audio-procedural-ff8a3c?style=flat-square&labelColor=0c1624)](#-사운드)
[![release](https://img.shields.io/github/v/release/jeiel85/orbital-reclaim-42?style=flat-square&labelColor=0c1624&color=c3cedd)](https://github.com/jeiel85/orbital-reclaim-42/releases)
[![license](https://img.shields.io/github/license/jeiel85/orbital-reclaim-42?style=flat-square&labelColor=0c1624&color=7d95b1)](LICENSE)

<img src="docs/demo.webp" width="760" alt="외벽을 잘라 떼어낸 조각을 중력 집게로 휘둘러 던지고, X-RAY 스캐너로 배관을 본 뒤 연료 탱크를 과열시켜 폭발시키는 플레이 장면">

<sub>선 절단 → 중력 집게 슬링 투척 → X-RAY 스캐너 → 연료 탱크 과열 폭발 (실제 플레이 녹화)</sub>

</div>

---

## 📡 이야기

> 지구 저궤도 400 km, 고철 처리 궤도 시설 **오비탈 리클레임 42**.
> 우주복 대여료, 궤도 운송비, 훈련비, 그리고 '고용 계약금'. 당신이 서명한 서류 끝에는 **12억 크레딧**의 채무가 적혀 있었다.
> 채권자는 이 시설을 소유한 코바스 궤도 재생 공사. 이자는 교대마다 붙는다.
>
> 플라즈마 커터 하나, 중력 집게 하나. 버려진 화물선과 탐사선, 퇴역 군함을 한 조각씩 잘라 용광로와 처리기, 바지선에 밀어 넣어라. 자유는 그 끝에 있다.

설치 없이 **링크 하나로 PC 브라우저에서 바로** 플레이합니다. 진행 상황은 브라우저에 자동 저장되어, 창을 닫았다 열어도 해체하던 선박의 조각 하나하나가 그 자리에 그대로 떠 있습니다.

> [!NOTE]
> 키보드와 마우스가 필요합니다(PC 전용). 사운드는 첫 클릭 이후 재생되며 헤드폰을 권장합니다.

## 🔁 플레이 루프

**✂️ 자르기 → 🧲 옮기기 → ♻️ 분류 → 💰 정산 → 🔬 연구 → 🚢 다음 선박**

1. **잘라낸다** — 용접선을 따라 커터를 끌면 선체가 실제로 갈라지고, 떨어진 조각은 관성대로 표류합니다.
2. **옮긴다** — 중력 집게로 붙잡아 휘둘러 던지거나(나도 반대로 밀려납니다), 자기 테더를 걸어 수거 구역까지 자동 견인합니다.
3. **분류한다** — 재질에 맞는 구역에 넣어야 제값을 받습니다. 잘못 넣으면 소각 손실에 오염 처리비까지 물어냅니다.
4. **정산한다** — 10분 교대가 끝나면 거주 포드에서 정산. 수익의 25%는 채무에 강제 상환되고 남은 채무엔 이자가 붙습니다.
5. **연구한다** — 남은 크레딧으로 장비를 개선하고, 선박의 70% 이상을 처리하면 다음 계약 선박을 호출합니다.

## 🖼️ 스크린샷

<table>
  <tr>
    <td colspan="2"><img src="docs/hero.jpg" alt="선수부를 통째로 잘라 떼어내고, 하부 외벽 조각을 테더로 용광로까지 견인하며 커터로 용접선을 녹이는 장면"></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><sub>선수부를 통째로 잘라내 표류시키고, 외벽 조각은 테더로 용광로까지 견인 중</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/scanner.jpg" alt="X-RAY 스캐너로 가압 선실, 전선관, 연료 파이프, 볼트를 투시한 채굴선"></td>
    <td width="50%"><img src="docs/research.jpg" alt="거주 포드의 4계열 24종 연구 개발 화면"></td>
  </tr>
  <tr>
    <td align="center"><sub>X-RAY 스캐너 — 가압 선실·전선관·연료 파이프·볼트 투시</sub></td>
    <td align="center"><sub>거주 포드 — 정산 · 연구 24종 · 계약 보드 · 통계</sub></td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/title.jpg" alt="천천히 자전하는 지구를 배경으로 한 타이틀 화면"></td>
  </tr>
</table>

## 🎮 조작

| 입력 | 동작 |
|---|---|
| `W` `A` `S` `D` | RCS 추진 — 진공에는 마찰이 없습니다. 관성을 기억하세요 |
| `Shift` / `Space` | 부스트 추진 (연료 소모 증가) / 관성 제동 |
| 마우스 | 조준 |
| **좌클릭** | 플라즈마 커터 — 선 절단: 누른 채 드래그 · 점 관통: 클릭 |
| `Q` · `1` `2` | 커터 모드 전환 (선 절단 ↔ 점 관통) |
| **우클릭(유지)** | 중력 집게로 붙잡기 · 휠로 거리 조절 |
| 집게 중 좌클릭 | 반작용 슬링 투척 — 당신도 반대로 밀려납니다 |
| `F` | 자기 테더 — 조각에 걸고, 다시 `F`로 수거 구역·다른 조각·허공에 연결하면 자동 견인 |
| `X` | 마지막 테더 해제 / 대기 중 테더 취소 |
| `T` | X-RAY 스캐너 |
| `E` | 상호작용 — 감압 밸브(길게), 에어록 도어, 산소 캔, 거주 포드 보급 |
| `Enter` | 거주 포드 근처에서 교대 종료 & 정산 |
| `C` (길게) | 도킹 클램프 해제 — 고정된 선체 골격도 움직일 수 있게 됩니다 |
| 휠 · `M` · `Esc` | 카메라 줌 · 음소거 · 일시정지 |

## ⚙️ 핵심 시스템

### ✂️ 플라즈마 커터와 무중력 분해
선체는 타일 격자로 이루어져 있고, 이웃한 타일 사이의 **결합(용접·강화 용접·볼트·내부·냉각선)** 마다 내구도가 있습니다. 빔이 지나간 결합은 주황빛으로 달아오르다 끊어지고, 결합이 끊겨 고립된 덩어리는 그 순간의 선속도와 회전을 이어받아 별개의 강체로 떠나갑니다.

- **선 절단** — 누른 채 드래그해 용접선을 녹입니다. 볼트는 끊지 못하고, 군함의 강화 장갑은 매우 느리게 잘립니다.
- **점 관통** — 클릭 한 번의 펄스로 볼트·용접·냉각선을 끊습니다. 연료 파이프를 압착해 안전하게 끊을 수 있습니다.

### 🧲 중력 집게 · 슬링 · 자기 테더
집게로 잡은 조각은 스프링처럼 따라오고, 휘두르다 좌클릭하면 던집니다. 작용·반작용이 그대로 적용돼 무거운 조각을 던지면 당신이 더 크게 밀려납니다. 고정된 선체를 잡고 던지면 **반작용 도약**이 됩니다. 테더는 조각을 수거 구역까지 감아 당기지만 직선으로만 당기므로, 중간에 선체가 있으면 걸릴 수 있습니다.

### ☢️ 위험 요소

| 위험 | 원인 | 결과 · 대처 |
|---|---|---|
| 💨 **폭발적 감압** | 가압 선실의 벽을 그대로 절단 | 파편 비산, 플레이어 튕겨 나감, 산소 누출 → 빨간 감압 밸브에서 `E`를 길게 눌러 먼저 감압 |
| ⚡ **감전** | 전력 셀이 연결된 전선관 절단 | 우주복 손상·경직 → 전력 셀부터 떼어내기 |
| 🔥 **연료 화염** | 연료 파이프를 선 절단 | 화염 폭발 → 파이프는 점 관통으로 압착 절단 |
| 💥 **과열 폭발** | 연료 탱크·전력 셀·산소 캔에 빔을 댐 | 과열 경보 후 폭발, 주변 선체 파괴 |
| ☢️ **핵융합로 융해** | 냉각선(청록 연결부)을 하나라도 절단하거나 빔으로 과열 | **75초 카운트다운** + 방사선 피폭 → 시간 안에 바지선으로 인양하지 못하면 대폭발 |

### ♻️ 3대 수거 구역

| 구역 | 받는 재질 |
|---|---|
| 🟧 **용광로** | 나노 합금 외벽, 강화 장갑판, 에어록 도어, 밸브 패널, 추진 노즐 |
| 🟩 **처리기** | 탄소 나노튜브 구조 프레임, 도킹 클램프 프레임 |
| 🟦 **바지선** | 온전한 부품 — 컴퓨터 랙, 콕핏 좌석, 화물 컨테이너, 전력 셀, 산소 캔, 연료 탱크, 핵융합로 |

여러 재질이 섞인 조각은 맞는 재질만 값을 받고, 맞지 않는 재질은 **가치 손실 + 그 25%의 처리비**를 냅니다. 연료 탱크를 용광로·처리기에 넣으면 그 자리에서 폭발하고, 핵융합로를 잘못 넣으면 오염 벌금이 붙습니다.

### 💰 교대와 채무

| 항목 | 내용 |
|---|---|
| 교대 | 10분. 거주 포드에서 `Enter`로 조기 종료 가능 |
| 강제 상환 | 교대 수익의 **25%** |
| 이자 | 남은 채무의 **0.12%** / 교대 |
| 차감 | 포드 임대료, 오분류 처리비, 현장 보급비(산소·연료·우주복), 우주복 수리비, 구조 견인비 |
| 다음 선박 | 수거율 70% 이상. 95% 이상 **S등급 +10%**, 85% 이상 **A등급 +5%** 보너스 |

초반엔 이자 때문에 빚이 오히려 늘어납니다. 연구로 장비를 키우고 더 비싼 선박으로 넘어가야 비로소 빚이 줄기 시작합니다.

### 🔬 연구 24종

| 🫁 생명 유지 | 🚀 RCS 기동 | 🔥 플라즈마 커터 | 🧲 집게 · 테더 |
|---|---|---|---|
| 산소 탱크 확장 I | 고성능 분사 노즐 | 플라즈마 집속 렌즈 | 중력 집게 인장력 I |
| 산소 효율화 필터 | RCS 연료 탱크 확장 | 빔 사거리 확장 | 테더 슬롯 확장 |
| 강화 우주복 라이너 | 관성 댐퍼 | 원자 커터 빔 분할기 | 집게 사거리 확장 |
| 방사능 차폐 장갑 | 연료 재순환기 | 고출력 플라즈마 코어 | 중력 집게 인장력 II |
| 산소 탱크 확장 II | 애프터버너 부스터 | 관통 펄스 충전기 | 고장력 테더 케이블 |
| 감압 안정 하네스 | 궤도 귀환 비컨 | 위험물 안전 차단기 | 인양 시장 라이선스 |

계열마다 위에서부터 차례로 열리며, 비용은 ₡60만부터 ₡6,000만까지 올라갑니다.

### 🚢 4대 기업의 폐선 30척

| 기업 | 선박 | 특징 |
|---|---|---|
| **HFS** 헬리오스 화물운송 | #1–8 연락 셔틀 → 대형 컨테이너선 | 정비 기록은 늘 "해당 없음" |
| **NRV** 노바텍 심우주 연구소 | #9–15 과학·관측·심우주 탐사선 | 비싼 연구 장비 — 버려진 탐사선 안에는 아직 데이터가 살아 있다 |
| **CMV** 칼데라 채굴 연합 | #16–22 채굴선·정유선 | 거미줄 같은 연료 계통 |
| **IVS** 아이언베일 방위산업 | #23–30 호위함 → 기함급 순양함 | 강화 장갑과 불안정한 핵융합로 |

선박은 시드로 절차 생성되며 갈수록 커지고 위험해집니다(#1 약 ₡375만 → #30 약 ₡1.96억). 30척을 넘기면 무명 폐선 자유 계약이 계속 이어집니다.

## 🎧 사운드

모든 소리는 Web Audio로 실시간 합성합니다. 오디오 파일은 하나도 없습니다.

- 헬멧 속 **호흡음**(산소가 바닥나거나 다치면 가빠짐), 추진기 쉭 소리, 플라즈마 커터의 지글거림, 테더 연결음 '징—', 폭발·감압·경보음
- 배경음악: **Karplus–Strong 플럭 기타** + 딜레이 + 컨볼루션 리버브 + 패드로 만든 몽환적인 앰비언트 (Em9 – Cmaj7♯11 – Gmaj7 – Dsus2)
- 일시정지 메뉴에서 마스터·음악·효과음 볼륨을 따로 조절할 수 있습니다

## 🛠️ 기술 메모

`space_salvage.html` 파일 하나(약 3,200줄)에 라이브러리 없이 **Canvas 2D · Vanilla JS · Web Audio · CSS3**만 씁니다. 이미지·폰트·사운드 등 외부 에셋은 없습니다.

- **강체 물리** — 120 Hz 고정 스텝. 작은 쪽 물체의 경계 타일을 원으로, 큰 쪽을 격자로 보고 순차 임펄스(마찰 포함)로 충돌을 풉니다. 모든 조각이 질량·관성모멘트·각속도를 가집니다.
- **분해** — 결합이 끊길 때마다 살아 있는 결합만 따라 flood fill로 덩어리를 다시 나누고, 새 강체는 `v + ω × r`을 이어받습니다.
- **절차 생성** — 시드 고정 난수(mulberry32)로 선체 외형·데크·선실·도어·배선·배관·부품 배치를 만듭니다. 생성이 결정적이라 세이브에는 원본 대신 *변경분*만 저장하고 불러올 때 설계도를 다시 생성합니다(Node와 Chromium에서 동일함을 `tools/ship-determinism.cjs`로 검사).
- **렌더링** — 조각마다 오프스크린 캐시, 달아오른 결합은 가산 합성으로 그립니다. 배경의 지구는 fbm 노이즈로 만든 텍스처를 구면에 감아 0.25초마다 갱신합니다.
- **저장** — `localStorage`(`orbitalReclaim42.save.v1`)에 4초마다, 그리고 주요 사건마다 자동 저장. 저장 실패는 화면에 알립니다.

## 🧪 개발

빌드 단계는 없습니다. `space_salvage.html`을 브라우저로 열면 됩니다(`index.html`은 데모 주소용 리다이렉트).

헤드리스 Chromium이 실제 마우스·키보드 입력으로 핵심 메커니즘 22종(절단·투척·테더·관통·오분류·감압·감전·폭발·클램프·융해·정산·연구·다음 선박·저장/불러오기·엔딩)과 콘솔 오류 여부를 검증합니다.

```bash
python -m http.server 8765 --bind 127.0.0.1
```

```bash
node tools/e2e.cjs
```

`playwright-core`(로컬 또는 전역 설치)와 Chromium이 필요합니다. `BASE`로 테스트할 주소를, `SHOTS`로 단계별 스크린샷 폴더를 지정할 수 있습니다.

선박 설계도(`genShip`)는 세이브 복원의 기준이라 출력이 바뀌면 기존 세이브가 다른 선체 위에 복원됩니다. 아래 스크립트가 선박 0~39의 설계도 지문을 `tools/ship-fingerprints.json`과 비교하고, `BASE`를 주면 Chromium 안에서 만든 설계도가 Node와 같은지도 확인합니다. 설계도를 일부러 바꿨다면 `UPDATE=1`로 지문을 갱신합니다(기존 세이브는 깨집니다).

```bash
node tools/ship-determinism.cjs
```

두 검사는 PR과 `main` 푸시마다 GitHub Actions(`.github/workflows/e2e.yml`)에서도 돕니다.

## 📜 라이선스

[MIT](LICENSE) © 2026 박용은 (jeiel85)

---

<details>
<summary><b>English</b></summary>

**Orbital Reclaim 42** is a zero-G spaceship salvage physics sim and scrapyard tycoon in a single HTML file. You are a salvage worker on a low-orbit scrapyard who owes 1.2 billion credits. Slice derelict ships apart with a plasma cutter, sling the pieces with a gravity grapple (Newton's third law included), tow them with magnetic tethers, and sort every chunk into the furnace, processor or barge — while avoiding explosive decompression, live wiring, fuel fires and reactor meltdowns.

- 30 procedurally generated ships from 4 megacorps, 24 upgrades, 10-minute shifts with interest and wage garnishing
- Tile-grid rigid bodies with breakable bonds, fixed-step impulse physics, deterministic seeded generation
- All audio synthesized live with Web Audio (breathing, thrusters, cutter sizzle, Karplus–Strong ambient guitar)
- Auto-saves to localStorage; no build step, no dependencies, no external assets
- Requires keyboard and mouse (desktop browsers). The UI is in Korean.

**▶ Play: https://jeiel85.github.io/orbital-reclaim-42/**

</details>

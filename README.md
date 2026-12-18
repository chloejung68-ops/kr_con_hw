# C:US — Convenience Store Adventure (kr_con_hw)

Figma 디자인(webtoon v2 시작·캐릭터 선택 + v3 만화 칸 상세)을 HTML/CSS/JS로 옮긴 버전이에요.

## 실행
- `index.html`을 브라우저로 열면 바로 동작해요.
- VS Code에서는 **Live Server** 확장으로 `index.html` → "Open with Live Server"를 추천해요.
- 폰트(Black Han Sans, Noto Sans KR, Comic Neue)는 Google Fonts에서 불러오므로 인터넷 연결이 필요해요.
- **전체화면:** 오른쪽 아래 버튼 또는 키보드 `F`. 화면 비율에 맞춰 여백 없이 꽉 차요
  (가운데 1440 × 900 레이아웃은 그대로, 남는 공간은 배경·상단 바·모서리 요소가 채움).

## 흐름
1. **PRESS START** → `LET’S GO INSIDE!`
2. **캐릭터 선택** — 카드 호버: 칸이 들리고, 캐릭터가 튀어나오고, 이름표가 노란색, 효과음과 낙서 스티커가 뜨고, 나머지 카드는 흐려짐
3. **캐릭터 상세** — 칸이 순서대로 등장(캐릭터 → 고민 → 콤보 → GO SHOPPING → 말풍선)
   - 콤보 호버 시 그 칸이 넓어지고, 클릭하면 선택 + GO SHOPPING 활성화
   - GO SHOPPING 호버: 오른쪽 속도선 + 장바구니 흔들림
   - ‹ › 버튼(또는 키보드 ← →)으로 다음 캐릭터, BACK(또는 Esc)으로 캐릭터 선택

4. **EP.2 SHOP** (현재 SWEET 01 콤보만) — 진열대에서 반짝이는 바나나우유·초코에몽을 누르면 장바구니로 날아가 담기고, 둘 다 담으면 GO TO CHECKOUT 활성화
   - 다른 캐릭터/콤보는 `js/data.js`의 `CUS_SHOPS`에 같은 형식으로 추가하면 됨

5. **EP.3 PAY** (SWEET 01) — 바구니 물건이 하나씩 스캐너로 날아가 "삑" 소리와 함께 영수증에 찍히고, 엄마 카드를 단말기에 대면 APPROVED + PAID 도장
   - 엄마 카드 사진: `img/mom_card.png`(또는 `img/엄마카드.png`)를 넣으면 그 사진으로 바뀜

6. **EP.4 MAKE** (SWEET 01) — 창가 책상에서 바나나우유를 눌러 기울여 붓고(노란색 2/3), 초코에몽을 눌러 꼴꼴 부으면 초콜릿이 마블처럼 섞이며 바나나-초코 우유 완성
   - 테스트용 바로가기: `index.html#shop`, `#pay`, `#make`

7. **SWEET 02 · Yonsei Cream Bread** — 크림빵 진열대(`img/sweet_kid/02_cream_bread/shop/크림빵_진열대.webp`)에서 우유생크림빵·초코생크림빵을 담고(2개), 같은 계산대에서 ₩6,200 결제 → `LET’S DIG IN!`
   - **EP.4 EAT** — 빵 봉지를 누르면 찢어지며(RIIIP!) 만화 컷이 크게 튀어나와 단면(`크림반갈` / `초코반갈`)을 보여주고(우유=하늘색 집중선, 초코=코코아색 집중선), 봉지 자리로 작아져 붙은 뒤 아이가 한입(`우유크림먹방` / `초코크림먹방`) → COMBO COMPLETE
   - 테스트용 바로가기: `index.html#shop2`, `#pay2`, `#eat2`

8. **FUEL 01 · Kimchi Ramen + Rice Ball** (지친 고등학생, 진행 중) — 라면 진열대(`img/fuel_student/01_kimchi_ramen/shop/라면진열대.webp`)에서 오모리 김치찌개라면을 담으면(1/2) `FIND A RICE BALL`
   - 찾는 동안 `고민하는 표정.webp`, 찾으면 캐릭터 그림으로 바뀜 (칸 안 위치는 `data.js`의 `kidFit`)
   - 2단계: 삼각김밥 진열대(`삼김_진열대.webp`)에서 참치마요 삼각김밥(`ㅊㅊㅁㅇ_삼각김밥.webp`)을 담으면 2/2 → GO TO CHECKOUT
   - **EP.3 PAY**: 같은 계산대에서 ₩3,000 → 본인 학생증 체크카드(`학생체크카드_crop.webp`, 원본에서 투명 여백만 잘라냄)를 단말기에 대면 APPROVED → `LET’S COOK IT!` (EP.4는 다음 단계)
   - **EP.4 COOK**: 초딩 MAKE와 같은 창가 책상 — 뚜껑 탭을 잡고 위로 당기면(또는 탭) 뚜껑이 젖혀짐(`오모리라면` → `뜯은 오모리`) → 김치스프·분말스프를 아무 순서로 탭하면 찢어져 컵 위로 기울어지며 김치 조각·분말이 쏟아지고 면 위에 `김치스프`/`라면스프`가 쌓임 → 컵을 탭하면 각진 만화 컷(`정수기.webp`)이 크게 떠서 물줄기·물방울·김 애니메이션 + 물 소리 → 컷이 컵 옆에 작게 붙고 컵에서 김이 모락모락 → `LET IT COOK!` → 젓가락으로 뚜껑 고정(`젓가락 고정.webp`) + 타이머 03:00에서 몇 초 흐르다가 `A LITTLE WHILE LATER…` 컷 → 00:00 삐삐삐 → `LET’S EAT!`
   - **EP.5 EAT**: 매장 테이블(`뷰.webp`)에 젓가락 고정 라면 + 삼각김밥 — 젓가락 탭하면 젓가락이 날아가고 뚜껑이 젖혀져 `조리완 오모리` → 삼김은 진짜처럼 ① 가운데 띠지를 아래로 당겨 뜯고(`삼김_뜯1` + `삼김_뜯1(뜯긴 부분)`) ② 오른쪽 비닐(`삼김_뜯2_비닐_오른쪽`)을 오른쪽으로 밀어 빼고 ③ 왼쪽 비닐(`왼쪽비닐`)을 왼쪽으로 → 김(`비닐 다 벗긴 삼각김밥`) → `DIG IN!`
   - **EP.6 BREAK**: `싱긋` + "Ahh… now I feel alive again." → NEXT → `물음표` + 오른쪽에서 신나는 허밍(코드로 합성, 음표·HMM-HMM~) → NEXT → 각진 컷 `남초딩신남`(Figma AI로 만든 큼직한 파스텔 크림빵·사탕 패턴 배경 `kid_panel_bg.webp`) → NEXT → 컷 `회상`(위를 올려다보는 상반신, 하늘색 + 흰 크레파스 낙서 `cloud_sky_bg.svg`) "I used to smile like that over little things too…" heh. → NEXT → `헉` "It’s already 3:30?? NO WAY!! I’m gonna be late!!" → THE END
   - 배경음악: `sound/2am-lofi-vibes.mp3`
   - 테스트용 바로가기: `index.html#fuel`, `#fuelpay`, `#fuelcook`, `#fuelmeal`, `#fuelstory`

9. **MIX 01 · Mark’s Meal + Dessert** (중학생 여자애 셋, 진행 중) — GO SHOPPING → **EP.2 PLAN** 웹툰 컷 대화(1번 왼쪽 → 3번 오른쪽 → 2번 가운데, NEXT로 진행, 말풍선은 Figma로 만든 아래꼬리 `talk_down.svg`) → **SHOP** 4단계(단계마다 말하는 친구가 바뀜)
   - ① 라면 진열대: "Where are the tteokbokki and spaghetti?" 떡볶이 + 콕콕콕 스파게티 (1번) ② 3번(`3_상반신1`) "I brought string cheese and a hot bar!" — 가운데에 스트링치즈 → 핫바가 하나씩 뜨고 저절로 장바구니로 ③ 스낵 코너: 빵부장 소금빵 + 초코빵 (2번, 초코 봉지는 `초코빵_스낵.webp` — 진열대 사진에서 잘라냄) ④ 아이스크림 냉동고 열고 빵또아 (3번 `3_상반신2`) → 7/7
   - **PAY**: 라면 2개 스캔 뒤 2번 "Wait— this too!"(이때만 `2_상반신`) + 크런키(`디저트/초콜렛.webp`)를 계산대에 올림 → 1번(`1_상반신`) "Chocolate…?" → 2번(`2.webp`) "We’ll need it later~" → 나머지 스캔 ₩14,100 → 2번이 카드(`images.webp`)로 결제, "Let’s split it — ₩4,700 each!" → `LET’S COOK!` (요리는 다음 단계)
     - 크런키가 들어온 뒤에는 CTA 자리에 `SKIP · SCAN THE REST ⏩` 버튼이 떠서, 누르면 남은 물건이 삑삑삑 한 번에 계산되고 바로 카드 결제 단계로 넘어감
   - **EP.4 COOK**: 초딩 창가 책상 위 떡볶이·콕콕콕·핫바·스트링치즈 → 스파게티 탭(1번) → 떡볶이 탭(3번) → 타이머 3초 → A LITTLE WHILE LATER → 00:00 삐삐 → TA-DA `tb_완성1`·`sp_완성2` → 스파게티 붓기(`얹음`) → **마우스로 원 그리며 젓기** 3바퀴(젓가락이 커서 따라다님, 진행 바, 탭 = 1바퀴, `얹음`→`섞임` 점점 바뀜) → 2번 "I heated up the hot bar!" (다음 재료는 차례가 오면 그릇 바로 오른쪽으로 미끄러져 옴) 핫바 뜯기 → 꺼내기 → 막대에서 소시지 빼서 얹기(`소세지추가`, `핫바나무막대기.webp`가 테이블에 넘어져 남음) → **점선 눈금 3개**를 탭/스와이프해서 자르기(`소세지자름`) → 스트링치즈(진열·바구니는 포장된 `스트링치즈.webp`, 뜯을 땐 `스트링치즈_뜯음.webp`)를 **위에서 아래로 끌어 4가닥 벗기기**(결 따라 휘며 벗겨지고 섬유 표현, 탭하면 한 가닥 자동, 벗긴 가닥은 그릇 위에 기다랗게 걸쳐짐) → `치즈 올려놓음` → 탭 → 전자레인지 뷰(`전자레인지닫힘`→`열림`, 그릇이 회전판 위로) → 문 탭해서 닫기 → `전자레인지작동중` 0:30 카운트·윙 소리 → DING → 문 탭해서 열기 → `치즈녹음` → `DIG IN!` → 고등학생 먹던 매장 테이블(`fuel_student/…/eat/뷰.webp`)에 완성품 → `LET’S EAT!` → **EP.5 먹방**: `맛잇다.webp` 장면에서 말풍선이 1번(SLURRRP) → 2번(치즈 늘어남) → 3번(핫바+치즈) 순서로 옮겨 다니고 → "MARK’S MEAL = THE BEST!!" → `DESSERT TIME!` → 각진 웹툰 패널(차분한 파스텔 배경 `bt_panel_bg.webp`, Figma AI gpt-image-2.5-flare)에서 2번(`2.webp` 상반신)이 빵또아 제조: 크런키(`초콜렛.webp`)를 빵또아(`빵또아1`)로 드래그 → 반짝반짝 → `빵또아2` → 3번 눌러 납작하게 → `빵또아3` → 뚜껑 아래로 드래그 → `빵또아4` 완성(크런키 층이 끼워진 채 닫힌 빵또아, 반짝) → `LET’S EAT IT!` → `디저트타임.webp` + 수다 웹툰 컷 2개: 3번(`3_수다`) "doesn’t the clerk look like Jax from GG Boys?" (가운데에 작은 웹툰 컷으로 `잭스.webp`가 1.5초쯤 떴다 사라짐, + JAX · GG BOYS 이름표, 반짝이) → 2번(`2_신남`) "I thought he was an idol trainee!" → COMBO COMPLETE
   - 이미지: `img/여중딩/` (1·2·3.webp, 마크정식/, 디저트/), 계산대는 초등학생 것 재사용
   - 테스트용 바로가기: `index.html#mix`(대화), `#mixshop`, `#mixpay`, `#mixcook`

10. **TRY IT FOR REAL** (모든 엔딩 공통) — SWEET 01·02 콤보 카드, MIX 01 COMBO COMPLETE, FUEL 01 THE END에 `🛒 TRY IT FOR REAL ↗` 버튼 → 웹툰 카드 팝업(`#real-panel`)에 음식별 레시피 카드가 그대로 보이고, 카드마다 동그란 저장(↓) 아이콘 버튼으로 PNG 저장(`cus-recipe-<콤보>[-번호].webp`). 맨 아래 작은 링크 `Not in Korea? Find a Korean grocery store ↗`는 새 탭 Google 지도 검색 (Esc·X·바깥 클릭으로 닫기)
   - 레시피 카드(canvas로 그림): 큰 실제 상품 사진 + 영어·한국어 이름 + HOW TO MAKE IT 3단계 (가격·캐릭터·링크 없음)
   - SWEET 01: 바나나+초코 우유 1장 · SWEET 02: 우유크림빵 / 초코크림빵 2장 · FUEL 01: 오모리 라면 / 참치마요 삼각김밥 2장 · MIX 01: 마크정식 / 크런키 빵또아 디저트 2장
   - 한국어 이름은 `js/data.js` 각 콤보 `pay.ko`, 레시피 카드는 `pay.recipes`(`title`, `items`, `steps`)

## 폴더
- 이미지는 모두 WebP (원본 PNG를 화면 크기에 맞게 줄여서 변환, 큰 장면 최대 1600px · 나머지 최대 1100px, 품질 86). 원본 PNG는 git 기록(커밋 b2b6d32 이전)에 남아 있음
```
kr_con_hw/
├─ index.html
├─ css/style.css
├─ js/data.js      ← 캐릭터별 문구·색·위치 데이터 (여기만 고치면 내용 수정)
├─ js/app.js       ← 화면 전환, 호버, 등장 애니메이션
└─ img/
   ├─ storefront.webp            시작 화면 가게
   ├─ char_*.webp                캐릭터 컷아웃
   ├─ bg_*.webp                  캐릭터 칸 배경 (Figma AI)
   ├─ stickers/*.webp            호버 낙서 스티커 (투명 배경)
   ├─ source/doodles_*.webp      스티커 원본 시트
   ├─ sweet_kid/                초등학생(SWEET) 섹션 전용
   │  ├─ common/                두 콤보 공용: 고민 얼굴, 계산대, 마지막 배경, 장바구니
   │  ├─ bubbles/               말풍선 (말풍선1_blank·2·3, eat_line.svg, eat_round.svg)
   │  ├─ 01_banana_milk/        SWEET 01 바나나-초코 우유
   │  │  ├─ shop/               음료·얼음컵 진열대, 바나나우유, 초코에몽, 얼음컵
   │  │  ├─ make/               책상, 뜯은 병·컵, 쪼르르 줄기, 2/3컵, 섞임, 완성컵
   │  │  └─ sip/                mmm_초딩, 머리띵
   │  └─ 02_cream_bread/        SWEET 02 연세 크림빵
   │     ├─ shop/               크림빵 진열대, 우유·초코 크림빵
   │     └─ eat/                단면(크림반갈·초코반갈), 먹방 컷
   ├─ office_worker/            회사원 김대리(THE OFFICE ESCAPEE) 섹션 전용
   │  ├─ common/                한숨(목 주무르기)·고민 컷아웃, 계산 제조(미소 상반신: 밀키스 고를 때·계산·제조)
   │  ├─ 01_milkis_lemonade/    밀키스 + 블루레몬에이드 (#office · #officepay · #officemake · #officestory)
   │  │  ├─ shop/               밀키스 캔 넣은 음료 진열대, 밀키스, 블루레몬에이드
   │  │  ├─ make/               밀키스만 담긴 컵 → 완성품(빨대 없이 끝), 밀키스·레몬에이드 붓는 그림(줄기 끝은 CSS 그라데이션으로 흐려짐)
   │  │  └─ story/              마시는중·마시고 맛있다, 아련(+아련_front 옆모습만), 놀람(폰 진동에 살짝 놀란 옆모습), 띠링(야근 빌딩 배경 · Figma AI · 메시지 뒤 골치 아픈 표정 + 한숨 소리로 끝), 여고생들, 학생때
   │  └─ 02_jollypong_latte/    바닐라라떼 + 죠리퐁 "오후 3시, 유주 생각나는 맛" (#latte · #lattepay · #lattemake · #lattestory)
   │     ├─ shop/               과자 진열대(죠리퐁), 죠리퐁, 바닐라라떼(delaffe 파우치)
   │     ├─ make/               실내 제조 배경, 라떼만 담긴 컵 → 완성품(죠리퐁 산), 뜯은 바닐라라떼, 바닐라라떼 붓기, 죠리퐁 붓기(+알갱이는 CSS로 우수수)
   │     └─ story/              냠냠·사진찍는 중·가보자(실내 배경 합성), 사진(찍은 사진 · 카톡 첨부), 음미(첫 모금 · 파스텔 노랑 디저트 패턴 위), 유주(오프닝 판넬), 유주신남("Loves sweets!" 낙서 화살표 판넬), yuju_panel_bg(파스텔 노랑 디저트 패턴 · Figma AI), yuju_pink_bg(연핑크 낙서 꽃 패턴 · Figma AI), 카톡보냄(엔딩: 유주에게 보낸 카톡 · 알콩달콩 하트 패턴 배경 · Figma AI), 커플톡방 배경(카톡 배경)
   └─ fuel_student/             고등학생(FUEL) 섹션 전용
      ├─ common/                고민하는 표정, 무표정, 회상 (상반신)
      └─ 01_kimchi_ramen/       FUEL 01 김치찌개라면 + 삼각김밥
         ├─ shop/               라면·삼김 진열대, 오모리라면, 참치마요 삼각김밥
         ├─ pay/                학생체크카드_crop
         ├─ cook/               뜯은 오모리, 김치·분말 스프(봉지/뜯은 봉지/면 위 토핑), 정수기, 젓가락 고정
         ├─ eat/                뷰(매장 테이블), 조리완 오모리, 삼김 띠지·오른쪽/왼쪽 비닐·벗긴 삼김
         └─ story/              싱긋, 물음표, 헉(+헉_front), 남초딩신남, kid_panel_bg, cloud_sky_bg.svg
```

모든 좌표는 Figma 1440 × 900 프레임 기준이고, 창 크기에 맞춰 통째로 확대·축소돼요.

## 사운드 출처
- `sound/cute-music.mp3` (크림빵 콤보 배경음악) — "Cute Music" by danyvin, [Pixabay](https://pixabay.com/music/happy-childrens-tunes-cute-music-635209/), Pixabay Content License
- `sound/pour-hot-water.mp3` (라면 뜨거운 물) — "Pour Hot Water In Cup" by freesound_community, [Pixabay](https://pixabay.com/sound-effects/film-special-effects-pour-hot-water-in-cup-104070/), Pixabay Content License
- `sound/kpop-girls.mp3` (중학생 MIX 01 배경음악) — "k-pop background music - no copyright" by PoorArtistt, [Pixabay](https://pixabay.com/music/upbeat-k-pop-background-music-no-copyright-342890/), Pixabay Content License
- `sound/2am-lofi-vibes.mp3` (고등학생 FUEL 01 배경음악) — "2AM Lofi Vibes | Soft Ambient Chill | Study Sleep Flow" by Music-for-Videos, [Pixabay](https://pixabay.com/music/beats-2am-lofi-vibes-soft-ambient-chill-study-sleep-flow-340654/), Pixabay Content License
- `sound/happy-pop.mp3` + `sound/spring-boing.mp3` (크림빵 컷 등장 "뽀잉~") — "Happy Pop 2" by floraphonic ([Pixabay](https://pixabay.com/sound-effects/film-special-effects-happy-pop-2-185287/)) + "Spring Boing" by universfield ([Pixabay](https://pixabay.com/sound-effects/film-special-effects-spring-boing-229170/)), Pixabay Content License
- `sound/hurry-up-to-be-in-time.m4a` (회사원 BREAK 01 배경음악, 128k AAC로 변환) — "Hurry up to be in time" by Music_for_Creators, [Pixabay](https://pixabay.com/music/modern-jazz-hurry-up-to-be-in-time-126334/), Pixabay Content License
- `sound/morning-coffee-shop.m4a` (회사원 BREAK 02 죠리퐁 라떼 배경음악, 128k AAC로 변환) — "Coffee - Morning Coffee Shop Music" by MondaMusic, [Pixabay](https://pixabay.com/music/ambient-coffee-morning-coffee-shop-music-499186/), Pixabay Content License
- `sound/girls-giggling.m4a` (회사원 스토리 여학생들 웃음, 앞 10초만 잘라 음량 키움) — "046547_young girls giggling and laughing.wav" by freesound_community, [Pixabay](https://pixabay.com/sound-effects/people-046547-young-girls-giggling-and-laughingwav-71639/), Pixabay Content License
- `sound/kids-playful.mp3` (배경음악) — "Kids Playful" by The_Mountain, [Pixabay](https://pixabay.com/music/happy-childrens-tunes-kids-playful-634008/), Pixabay Content License
- `sound/ice-shake.mp3` (원본) / `sound/ice-shake-2s.m4a` (앞 2초) — "Ice Cubes" by VoiceBosch, [Pixabay](https://pixabay.com/sound-effects/film-special-effects-ice-cubes-201294/), Pixabay Content License
- `sound/ice-cubes-in-cup.mp3` (예비) — "Ice Cubes In Cup" by chocoholic, [SoundBible](https://soundbible.com/1545-Ice-Cubes-In-Cup.html), Public Domain
- `sound/pouring-drink-with-ice.mp3` — "Pouring drink with ice", [Mixkit](https://mixkit.co/free-sound-effects/discover/ice/), Mixkit License
- 문 차임·자동문·뿅/퐁·드르륵·바코드 삑·승인음·봉지 찢는 소리·초딩 허밍(EP.6)·타이머 삑삑삑은 Web Audio로 코드에서 직접 생성

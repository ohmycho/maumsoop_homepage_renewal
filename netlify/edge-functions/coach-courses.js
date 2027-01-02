// 마음숲 코치 강의 목록 · v1.4 (2027-01-02) — 머니마인드 코칭(김경은 코치) 추가. 제목 칸이 'N강 강의안내'여도 N강으로 읽음, #shorts는 미리보기, sort:'num'이면 강의 번호 순서 + 쇼츠는 뒤로, note = 강의별 안내 줄
// v1.3 (2026-12-26) — 북코칭(김유정 코치) 추가. 'N강'이 없는 제목도 읽음(맛보기 쇼츠=미리보기, 나머지=강의), 해시태그·코치 이름 칸은 소제목에서 뺌, 강의 수 = 미리보기 아닌 영상 수, coverPick은 제목 글자로도 찾음
// v1.2 (2026-12-20) — 영상마다 회원 전용(멤버십) 여부(members)·길이를 재생목록에서 읽음. 회원 전용이면 화면에서 🔒 + 유튜브로 이동
// v1.1 강의 안내(미리보기) 영상 표시를 '소개' → '미리보기'
// 유튜브 재생목록 페이지를 읽어 영상(일부공개 포함) 목록을 돌려줌 → 홈페이지·라이브러리가 함께 씀
// 새 강의(재생목록)가 생기면 아래 COURSES에 한 줄 추가. 기존 강의에 영상을 넣는 건 유튜브 재생목록에 넣기만 하면 반영됨.
// 유튜브를 못 읽을 때는 SNAPSHOT(마지막으로 확인한 목록)을 돌려줌.

const COURSES = [
  {
    id: 'wooden-doll',
    playlist: 'PLIFgoIcjiJDo',
    title: '나무인형 치유기법',
    coach: '김보윤 코치',
    field: '마음인형 코칭',
    with: '김지연 박사',
    photo: '/coach-10.jpg',
    summary: '직접 칠한 나무 인형으로 나와 가족을 세워 보며, 말로는 닿지 않던 마음을 눈으로 보고 느껴 보는 강의예요.',
    status: 'preview',          // preview = 1월까지 미리 공개 · plus = 마음숲플러스 전용
    coverPick: '1강'             // 대표 이미지: 제목에 이 말이 들어간 영상의 썸네일 (코치 얼굴이 보이게)
  },
  {
    id: 'book-coaching',
    playlist: 'PLRYiaF256mo8',
    title: '마음숲 북코칭',
    coach: '김유정 코치',
    field: '북코칭',
    photo: '/coach-8.jpg',
    summary: '마음을 움직인 책 한 권을 함께 읽으며, 흔들리는 엄마의 마음을 스스로 일으켜 세우는 힘을 기르는 강의예요.',
    status: 'preview',
    coverPick: '입시'            // '아이의 입시 앞에서…' 썸네일 (대표님 선택 12-26)
  },
  {
    id: 'money-mind',
    playlist: 'PLI2fF6HAZM2Y',
    title: '머니마인드(Money Mind) 코칭',
    coach: '김경은 코치',
    field: '머니마인드 코칭',
    photo: '/coach-11.jpg',
    summary: '돈 앞에서 올라오는 불안과 죄책감의 뿌리를 어린 시절 부모와의 관계에서 찾아보고, 마음을 알아차리며 다시 나아가는 강의예요.',
    status: 'preview',
    note: '1강은 누구나 볼 수 있고, 2강부터는 멤버십 회원이 유튜브에서 볼 수 있어요',
    sort: 'num',                 // 재생목록이 최신순이라 1강·2강… 순서로 다시 세움
    coverPick: '1강'
  }
];

const SNAPSHOT = {
  'wooden-doll': [
    { id: 'e0YM1FAmnrw', title: '[멤버십] ▶️ 나무인형 치유기법 | 강의 안내 | 김지연 박사 | 미리보기', len: '5:25' },
    { id: 'I8QgJ_aLgtM', title: '[마음숲멤버십] 나무인형 치유기법 1강 | 내 안의 가족 | 김보윤 코치', len: '11:01' },
    { id: 'o0_x6I3vWqo', title: '[마음숲멤버십] 나무인형 치유기법 2강 | 나를 만나다 | 김지연 박사, 김보윤 코치 | 📋 워크시트 다운로드 가능', len: '10:44' },
    { id: 'VhAkBQHlUiw', title: '[마음숲멤버십] 나무인형 치유기법 3강 | 우리 사이, 마음의 거리 | 김지연 박사, 김보윤 코치 | 📋워크시트 다운로드 가능', len: '20:54' }
  ],
  'book-coaching': [
    { id: 'iGQx0HH7eEY', title: '[마음숲멤버십] 맛보기 | 알을 깨는 데도 온기가 필요해요 | 김유정 코치 #Shorts #긍정의한줄', len: '0:42' },
    { id: 'SlXllhzvAoA', title: '[마음숲멤버십] 맛보기 | 불안과 친구가 되는 법 | 김유정 코치 #Shorts #분리불안훈련 #멘탈트레이닝', len: '0:54' },
    { id: 'mvHT6iDtU0E', title: '[마음숲멤버십] 스스로 알을 깨는 데도 온기가 필요하다 | 코치 소개 | 김유정 코치', len: '8:34', members: true },
    { id: 'wFPjQSzFBhw', title: '[마음숲멤버십] 아이의 입시 앞에서 나는 다시 고3이 되었다 | 김유정 코치 #마음숲북코칭 #SelfHelp #셀프헬프 #가브리엘번스타인', len: '10:00', members: true }
  ],
  'money-mind': [
    { id: 'ZB5meX8nnZ0', title: '[마음숲멤버십] 돈의 상처는 부모와의 관계에서 시작됩니다 | 1강 강의안내 | 김경은 코치', len: '9:44' },
    { id: '69uJYTQU-b8', title: '[마음숲심리코칭] 월급이 올라도 마음은 왜 불안할까요? | 1월 2일 1강 공개 예정 | 김경은 코치 #shorts', len: '0:51' },
    { id: 'sgXtG197Nf0', title: '[마음숲멤버십] 맛보기 | 나는 돈을 언제, 누구에게서 배웠을까요? | 1월 3일 2강 공개 예정 | 김경은 코치 #shorts', len: '0:48' }
  ]
};

const ALLOW = ['https://maumsoop.com', 'https://www.maumsoop.com', 'https://library.maumsoop.com'];

function walk(o, out) {
  if (Array.isArray(o)) { for (const v of o) walk(v, out); return; }
  if (!o || typeof o !== 'object') return;
  const r = o.playlistVideoRenderer;
  if (r && r.videoId) {
    const t = r.title && (r.title.runs ? r.title.runs.map(x => x.text).join('') : r.title.simpleText);
    out.push({ id: r.videoId, title: t || '', len: (r.lengthText && r.lengthText.simpleText) || '', members: /MEMBERS_ONLY/.test(JSON.stringify(r.badges || '')) });
  }
  const l = o.lockupViewModel;
  if (l && l.contentId && l.contentType && /VIDEO/.test(l.contentType)) {
    const t = l.metadata && l.metadata.lockupMetadataViewModel && l.metadata.lockupMetadataViewModel.title && l.metadata.lockupMetadataViewModel.title.content;
    const js = JSON.stringify(l);
    const len = (js.match(/"text":"(\d{1,2}:\d{2}(?::\d{2})?)"/) || [])[1] || '';
    out.push({ id: l.contentId, title: t || '', len, members: /MEMBERS_ONLY/.test(js) });
  }
  for (const k in o) if (k !== 'playlistVideoRenderer' && k !== 'lockupViewModel') walk(o[k], out);
}

async function readPlaylist(pl) {
  const res = await fetch(`https://www.youtube.com/playlist?list=${pl}&hl=ko&gl=KR`, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36',
      'Accept-Language': 'ko-KR,ko;q=0.9',
      'Cookie': 'CONSENT=YES+cb; SOCS=CAI'
    }
  });
  if (!res.ok) throw new Error('yt ' + res.status);
  const h = await res.text();
  const m = h.match(/var ytInitialData = (\{.*?\});<\/script>/s);
  if (!m) throw new Error('no data');
  const out = [];
  walk(JSON.parse(m[1]), out);
  const seen = new Set();
  return out.filter(v => !seen.has(v.id) && seen.add(v.id));
}

// "[마음숲멤버십] 나무인형 치유기법 2강 | 나를 만나다 | 김지연 박사, 김보윤 코치 | 📋 …" → { label: '2강', name: '나를 만나다' }
function shape(v, course) {
  const clean = x => x.replace(/#\S+/g, '').replace(/📋\s*/g, '').trim();
  let t = v.title.replace(/^\s*\[[^\]]*\]\s*/, '').replace(/[▶️►]\s*/g, '').trim();
  const parts = t.split('|').map(clean).filter(Boolean);
  let head = parts[0] || '', name = parts[1] || '';
  let num = (head.match(/(\d+)\s*강/) || [])[1];
  if (!num) { const k = parts.findIndex(x => /^\d+\s*강$/.test(x)); if (k >= 0) { num = parts[k].match(/\d+/)[0]; head = parts[k]; name = parts[k + 1] || parts[0]; } }
  if (!num && !/#shorts/i.test(v.title)) { const k = parts.findIndex(x => /^\d+\s*강\s+\S/.test(x)); if (k >= 0) { const m = parts[k].match(/^(\d+)\s*강\s+(.+)$/); num = m[1]; head = parts[k]; name = m[2].replace(/^강의안내$/, '강의 안내'); } }
  let label;
  if (num) {
    label = `${num}강`;
    if (!name) name = head.replace(course.title, '').trim() || head;
  } else {
    // v1.3 'N강'이 없는 제목: 강의명·코치·함께하는 분·안내 말은 빼고 남은 첫 칸이 소제목
    const tag = /^(맛보기|미리보기|강의 안내|안내|코치 소개|소개)$/;
    const who = [course.coach, course.with, course.coach && course.coach.replace(/\s*코치$/, '')].filter(Boolean);
    const rest = parts.filter(x => !tag.test(x) && x !== course.title && !who.some(w => x.includes(w)));
    const pre = !v.members && /안내|소개|미리보기|맛보기|#shorts/i.test(t);
    label = pre ? '미리보기' : (/코치 소개/.test(t) ? '코치 소개' : '');
    name = rest[0] || (pre ? '강의 안내' : head);
  }
  return { id: v.id, label, name, len: v.len, members: !!v.members, full: v.title };
}

async function build() {
  const list = [];
  for (const c of COURSES) {
    let vids, live = true;
    try { vids = await readPlaylist(c.playlist); if (!vids.length) throw new Error('empty'); }
    catch (e) { vids = SNAPSHOT[c.id] || []; live = false; }
    const items = vids.map(v => shape(v, c));
    if (c.sort === 'num') { const no = i => /^\d+강$/.test(i.label) ? parseInt(i.label) : 900; items.sort((a, b) => no(a) - no(b)); }
    const lenMap = Object.fromEntries((SNAPSHOT[c.id] || []).map(v => [v.id, v.len]));
    items.forEach(i => { if (!i.len && lenMap[i.id]) i.len = lenMap[i.id]; });
    const cover = (items.find(i => i.label === c.coverPick) || items.find(i => c.coverPick && i.full.includes(c.coverPick)) || items.find(i => /^\d+강$/.test(i.label)) || items[0] || {}).id || '';
    list.push({
      id: c.id, title: c.title, coach: c.coach, field: c.field, with: c.with, photo: c.photo,
      summary: c.summary, note: c.note, status: c.status, playlist: `https://www.youtube.com/playlist?list=${c.playlist}`,
      cover, lessons: items.filter(i => i.label !== '미리보기').length, members: items.some(i => i.members), items, live
    });
  }
  return { ok: true, at: new Date().toISOString(), courses: list };
}

export default async (req) => {
  const origin = req.headers.get('origin') || '';
  const cors = ALLOW.includes(origin) || /^https?:\/\/localhost(:\d+)?$/.test(origin) ? origin : 'https://maumsoop.com';
  let body;
  try { body = await build(); } catch (e) { body = { ok: false, courses: [] }; }
  return new Response(JSON.stringify(body), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'access-control-allow-origin': cors,
      'vary': 'origin',
      // 브라우저 10분, Netlify 1시간 (그 사이엔 저장본, 뒤에서 새로 읽음)
      'cache-control': 'public, max-age=600',
      'netlify-cdn-cache-control': 'public, s-maxage=3600, stale-while-revalidate=86400'
    }
  });
};

export const config = { path: '/api/coach-courses', cache: 'manual' };

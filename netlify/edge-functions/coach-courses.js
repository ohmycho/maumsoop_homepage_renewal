// 마음숲 코치 강의 목록 · v1.2 (2026-12-20) — 영상마다 회원 전용(멤버십) 여부(members)·길이를 재생목록에서 읽음. 회원 전용이면 화면에서 🔒 + 유튜브로 이동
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
  }
];

const SNAPSHOT = {
  'wooden-doll': [
    { id: 'e0YM1FAmnrw', title: '[멤버십] ▶️ 나무인형 치유기법 | 강의 안내 | 김지연 박사 | 미리보기', len: '5:25' },
    { id: 'I8QgJ_aLgtM', title: '[마음숲멤버십] 나무인형 치유기법 1강 | 내 안의 가족 | 김보윤 코치', len: '11:01' },
    { id: 'o0_x6I3vWqo', title: '[마음숲멤버십] 나무인형 치유기법 2강 | 나를 만나다 | 김지연 박사, 김보윤 코치 | 📋 워크시트 다운로드 가능', len: '10:44' },
    { id: 'VhAkBQHlUiw', title: '[마음숲멤버십] 나무인형 치유기법 3강 | 우리 사이, 마음의 거리 | 김지연 박사, 김보윤 코치 | 📋워크시트 다운로드 가능', len: '20:54' }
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
  let t = v.title.replace(/^\s*\[[^\]]*\]\s*/, '').replace(/[▶️►]\s*/g, '').trim();
  const parts = t.split('|').map(s => s.trim()).filter(Boolean);
  let head = parts[0] || '', name = parts[1] || '';
  let num = (head.match(/(\d+)\s*강/) || [])[1];
  if (!num) { const k = parts.findIndex(x => /^\d+\s*강$/.test(x)); if (k >= 0) { num = parts[k].match(/\d+/)[0]; head = parts[k]; name = parts[k + 1] || parts[0]; } }
  let label = num ? `${num}강` : (/안내|소개|미리보기/.test(t) ? '미리보기' : '');
  if (!num && label === '미리보기') name = name || '강의 안내';
  if (!name) name = head.replace(course.title, '').trim() || head;
  return { id: v.id, label, name, len: v.len, members: !!v.members, full: v.title };
}

async function build() {
  const list = [];
  for (const c of COURSES) {
    let vids, live = true;
    try { vids = await readPlaylist(c.playlist); if (!vids.length) throw new Error('empty'); }
    catch (e) { vids = SNAPSHOT[c.id] || []; live = false; }
    const items = vids.map(v => shape(v, c));
    const lenMap = Object.fromEntries((SNAPSHOT[c.id] || []).map(v => [v.id, v.len]));
    items.forEach(i => { if (!i.len && lenMap[i.id]) i.len = lenMap[i.id]; });
    const cover = (items.find(i => i.label === c.coverPick) || items.find(i => /^\d+강$/.test(i.label)) || items[0] || {}).id || '';
    list.push({
      id: c.id, title: c.title, coach: c.coach, field: c.field, with: c.with, photo: c.photo,
      summary: c.summary, status: c.status, playlist: `https://www.youtube.com/playlist?list=${c.playlist}`,
      cover, lessons: items.filter(i => /^\d+강$/.test(i.label)).length, members: items.some(i => i.members), items, live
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

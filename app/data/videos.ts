import type { Video, Category } from '../types';


export const CATEGORIES: Category[] = [
  'ALL',
  'Sports',
  '인터뷰 촬영',
  '메디컬 숏폼',
  'Vlog',
  '예능',
  'AI',
  '스케치 코미디',
  '숏폼',
  '현장 스케치',
  '모션그래픽',
  '라이브 방송',
];

export const videos: Video[] = [
  // ── Sports ────────────────────────────────────────────────────
  {
    id: '22',
    youtubeId: 'dl61ar2oyz0',
    title: '최대심박 204bpm… 하이록스 대회 1등 했습니다',
    client: '힙으뜸',
    category: 'Sports',
    year: 2026,
    details: [
      { label: '기여도', value: '기획 100%, 촬영 50%, 편집 100%' },
      { label: '사용 툴', value: '프리미어 프로, 아트리스트' },
    ],
    equipment: {
      카메라: ['SONY PXW-Z90 (핸디캠)', 'DJI Osmo Pocket 4', 'iPhone 15 Pro'],
      마이크: ['녹음기'],
    },
  },
  {
    id: '23',
    youtubeId: 'HR2RSizqAj4',
    title: '심으뜸×홍범석, 하이록스 풀 시뮬레이션 기록은?',
    client: '힙으뜸',
    category: 'Sports',
    year: 2026,
    details: [
      { label: '기여도', value: '기획 100%, 촬영 50%, 편집 100%' },
      { label: '사용 툴', value: '프리미어 프로, 아트리스트' },
    ],
    equipment: {
      카메라: ['SONY PXW-Z90 (핸디캠)', 'DJI Osmo Pocket 4', 'iPhone 15 Pro'],
      마이크: ['녹음기'],
    },
  },
  {
    id: '24',
    youtubeId: 'vdhbKMsOz20',
    title: '10K 페이스메이커 하고 왔습니다',
    client: '힙으뜸',
    category: 'Sports',
    year: 2026,
    details: [
      { label: '기여도', value: '편집 100%' },
      { label: '사용 툴', value: '프리미어 프로, 아트리스트' },
    ],
  },

  // ── 인터뷰 촬영 ───────────────────────────────────────────────
  {
    id: '1',
    youtubeId: 'UBF8lMbPLXQ',
    title: '엄마 말 들을걸! 엎질러진 물 여드름 흉터! 피부과 전문의가 확실히 닦아낼 방법을 알려드립니다.',
    client: '피부멜로디 | 피부고민해결',
    category: '인터뷰 촬영',
    year: 2025,
    featured: true,
    details: [
      { label: '기여도', value: '기획 50%, 촬영 100%, 편집 100%, 썸네일 제작 100%' },
      { label: '사용 툴', value: '프리미어 프로, 힉스필드, 포토샵' },
    ],
    equipment: {
      카메라: ['SONY A7S III ×2'],
      렌즈: ['FE 24-70mm F2.8 GM II ×2'],
      조명: ['Nanlite Alien 150C ×2'],
      기타: ['17인치 프롬프터 KSH17', 'Sachtler Ace M MS Mk II 1001M'],
    },
  },
  {
    id: '2',
    youtubeId: 'bgdQR1viLI4',
    title: '치과의사가 1등으로 뽑은 올리브영 칫솔 Best5 🪥 I 칫솔 유목민 다 모여라!',
    client: '닥터치카푸',
    category: '인터뷰 촬영',
    year: 2025,
    details: [
      { label: '기여도', value: '기획 100%, 촬영 100%, 편집 100%, 썸네일 제작 100%' },
      { label: '사용 툴', value: '프리미어 프로, 포토샵' },
    ],
    equipment: {
      카메라: ['EOS 5D Mark Ⅳ ×2'],
      렌즈: ['FE 24-70mm F2.8 GM II ×2'],
      기타: ['17인치 프롬프터 KSH17'],
    },
  },
  {
    id: '13',
    youtubeId: 'oD7up76JcR8',
    title: '골드PTT의 모든 것, 이 영상만 확인하세요!',
    client: '피부과전문의 이선복',
    category: '인터뷰 촬영',
    year: 2025,
    details: [
      { label: '기여도', value: '촬영 50%, 편집 100%, 썸네일 제작 100%' },
      { label: '사용 툴', value: '프리미어 프로, 포토샵' },
    ],
    equipment: {
      카메라: ['SONY A7S III ×3'],
      렌즈: ['FE 24-70mm F2.8 GM II ×2', 'FE 70-200mm F2.8 GM OSS'],
      조명: ['Aputure 300X Bi ×3'],
      마이크: ['SONY UWP-D21'],
    },
  },
  {
    id: '18',
    youtubeId: 'mCmIunm-BP4',
    title: 'AI는 기미에 대해 어디까지 알고 있을까요? 이 정보 확실할까? 피부과 전문의가 검증해드리겠습니다!',
    client: '피부킹 김동하박사',
    category: '인터뷰 촬영',
    year: 2025,
    details: [
      { label: '기여도', value: '기획 100%, 촬영 50%, 편집 100%, 썸네일 제작 100%' },
      { label: '사용 툴', value: '프리미어 프로, 포토샵, chat GPT' },
    ],
    equipment: {
      카메라: ['SONY A7S III ×2'],
      렌즈: ['FE 24-70mm F2.8 GM II ×2'],
      조명: ['Nanlite Alien 150C ×2'],
      마이크: ['SONY UWP-D21'],
      기타: ['17인치 프롬프터 KSH17'],
    },
  },

  {
    id: '32',
    youtubeId: 'LuB6EP68YsI',
    title: '실펌엑스, 왜 효과가 다를까? 피부 결과를 극대화하는 비밀 공개!',
    client: '클림의원 최호연 원장 | 클림 Kleam',
    category: '인터뷰 촬영',
    year: 2025,
    details: [
      { label: '기여도', value: '편집 100%, 썸네일 제작 100%' },
      { label: '사용 툴', value: '프리미어 프로, 포토샵' },
    ],
  },

  // ── 메디컬 숏폼 ───────────────────────────────────────────────
  {
    id: '28',
    youtubeId: 'uY3a3ZAz118',
    title: '내시경이마거상술 VLOG(브이로그)',
    client: '닥터훈트',
    category: '메디컬 숏폼',
    year: 2026,
    vertical: true,
    details: [
      { label: '기여도', value: '편집 100%' },
      { label: '사용 툴', value: '프리미어 프로' },
    ],
  },
  {
    id: '29',
    youtubeId: '7KPG-AVxb4c',
    title: '쌍꺼풀 크기는 어떻게 정해질까?',
    client: '닥터훈트',
    category: '메디컬 숏폼',
    year: 2025,
    vertical: true,
    details: [
      { label: '기여도', value: '편집 100%' },
      { label: '사용 툴', value: '프리미어 프로' },
    ],
  },
  {
    id: '30',
    youtubeId: '33rBqGbmQ4s',
    title: '모공/잔주름/건조함 모두 잡은 HOT한 시술!',
    client: '닥터 시보경',
    category: '메디컬 숏폼',
    year: 2025,
    vertical: true,
    details: [
      { label: '기여도', value: '기획 50%, 편집 100%' },
    ],
  },
  {
    id: '31',
    youtubeId: 'MSeoakbnp9U',
    title: '여드름 흉터 3대장? 제대로 덤벼야 해치울 수 있다',
    client: '피부멜로디 | 피부고민해결',
    category: '메디컬 숏폼',
    year: 2026,
    vertical: true,
    details: [
      { label: '기여도', value: '기획 50%, 촬영 50%, 편집 100%' },
      { label: '사용 툴', value: '프리미어 프로' },
    ],
    equipment: {
      카메라: ['SONY A7S III'],
      렌즈: ['FE 24-70mm F2.8 GM II'],
      조명: ['Nanlite Alien 150C'],
      마이크: ['SONY UWP-D21'],
      기타: ['17인치 프롬프터 KSH17'],
    },
  },

  // ── Vlog ──────────────────────────────────────────────────────
  {
    id: '25',
    youtubeId: '3I2dA5boK5M',
    title: '풀코스 후 심으뜸이 꼭 하는 회복 루틴',
    client: '힙으뜸',
    category: 'Vlog',
    year: 2026,
    details: [
      { label: '기여도', value: '편집 100%' },
      { label: '사용 툴', value: '프리미어 프로, 아트리스트' },
    ],
  },

  // ── 스케치 코미디 ─────────────────────────────────────────────
  {
    id: '3',
    youtubeId: 'dSPB_YJ_Rsc',
    title: '스타킹이 찢어졌다',
    client: '원픽스',
    category: '스케치 코미디',
    year: 2025,
    details: [
      { label: '기여도', value: '편집 100%, 음향 100%' },
      { label: '사용 툴', value: '프리미어 프로' },
    ],
    equipment: {
      조명: ['Nanlite Alien 300C ×2'],
      마이크: ['SENNHEISER MKH-416P Boom Set', 'SONY UWP-D21'],
      기타: ['Zoom F6 Recorder'],
    },
  },
  {
    id: '16',
    youtubeId: 'fllDXukVcPw',
    title: '챗GPT',
    client: '원픽스',
    category: '스케치 코미디',
    year: 2025,
    details: [
      { label: '기여도', value: '편집 100%, 음향 100%' },
      { label: '사용 툴', value: '프리미어 프로' },
    ],
    equipment: {
      조명: ['Nanlite Alien 300C ×2'],
      마이크: ['SENNHEISER MKH-416P Boom Set', 'SONY UWP-D21'],
      기타: ['Zoom F6 Recorder'],
    },
  },
  {
    id: '17',
    youtubeId: '9xsQc73xJCs',
    title: '다이어트',
    client: '원픽스',
    category: '스케치 코미디',
    year: 2025,
    details: [
      { label: '기여도', value: '편집 100%, 음향 100%' },
      { label: '사용 툴', value: '프리미어 프로' },
    ],
    equipment: {
      조명: ['Nanlite Alien 300C ×2'],
      마이크: ['SENNHEISER MKH-416P Boom Set', 'SONY UWP-D21'],
      기타: ['Zoom F6 Recorder'],
    },
  },

  // ── 라이브 방송 ───────────────────────────────────────────────
  {
    id: '21',
    youtubeId: 'Zb1bER3hCvk',
    title: 'MZ세대 무당에게 듣는 앞으로의 미래?ㅣ아침부터 쌉소리 EP.2',
    client: '아침부터 쌉소리',
    category: '라이브 방송',
    year: 2025,
    details: [
      { label: '기여도', value: '라이브 송출, 기획 50%, 조연출, 게스트 섭외, 대본 작성' },
    ],
  },
  {
    id: '4',
    youtubeId: 'jioH_jP6w5w',
    title: '꽈추형과 진중한(?) 꽈추 토크 시작합니다｜아침부터 쌉소리 EP.5',
    client: '아침부터 쌉소리',
    category: '라이브 방송',
    year: 2025,
    details: [
      { label: '기여도', value: '라이브 송출, 기획 50%, 조연출, 게스트 섭외, 대본 작성' },
    ],
  },

  // ── 숏폼 ──────────────────────────────────────────────────────
  // 외부 링크 영상: thumbnail 필드에 '/thumbnails/파일명.jpg' 경로를 추가하면 썸네일이 표시됩니다.
  // 스크린샷을 public/thumbnails/ 폴더에 저장하세요.
  {
    id: '5',
    externalUrl: 'https://www.instagram.com/reel/DJGn0eeyNcP/',
    videoFile: '/videos/5.mp4',
    thumbnail: '/thumbnails/5.jpg',
    title: '최고의 남편ㅋㅋ',
    client: '개그맨 박성호',
    category: '숏폼',
    year: 2025,
    vertical: true,
    details: [
      { label: '기여도', value: '개그맨 박성호 개그 채널 관리, 촬영 50%, 편집 100%' },
      { label: '사용 툴', value: '프리미어 프로' },
    ],
    equipment: {
      카메라: ['DJI Osmo Pocket 3 크리에이터 콤보'],
    },
  },
  {
    id: '19',
    externalUrl: 'https://www.instagram.com/reel/DaCvuq4vbi_/',
    videoFile: '/videos/19.mp4',
    thumbnail: '/thumbnails/19.jpg',
    title: '직원 퇴근 후, 원장님의 은밀한 비밀?',
    client: '진주 미피부과성형외과',
    category: '숏폼',
    year: 2026,
    vertical: true,
    details: [
      { label: '기여도', value: '기획 50%, 편집 100%' },
      { label: '사용 툴', value: '프리미어 프로, 포토샵, 캡컷' },
    ],
  },
  {
    id: '20',
    externalUrl: 'https://www.instagram.com/reel/DREjAQPgcZW/',
    videoFile: '/videos/20.mp4',
    thumbnail: '/thumbnails/20.jpg',
    title: '이거 찾으려고 세 군데 돌아다녔어요 진짜ㅋㅋ',
    client: '로로멜로',
    category: '숏폼',
    year: 2025,
    vertical: true,
    details: [
      { label: '기여도', value: '촬영 100%, 기획 100%, 편집 100%' },
      { label: '사용 툴', value: '프리미어 프로, 아이폰 15pro' },
    ],
  },

  // ── 예능 ──────────────────────────────────────────────────────
  {
    id: '15',
    youtubeId: 'UZDEoyScu2E',
    title: "[EP.01] 미스코리아 찐친들의 휴가 '美친휴가'",
    client: '미스코리아 라이프 | MISSKOREA LIFE',
    category: '예능',
    year: 2025,
    details: [
      { label: '기여도', value: '기획 50%, 음향 100%, 1차 가편집, 조연출 (장소 섭외, 미스코리아 촬영 디렉팅, 소품 관리), 인트로·예고편·썸네일 제작' },
      { label: '사용 툴', value: '프리미어 프로, 캡컷, 힉스필드, 포토샵' },
    ],
  },
  {
    id: '6',
    youtubeId: '3b_JjyXdoKs',
    title: "[EP.02] 미스코리아 찐친들의 휴가 '美친휴가'",
    client: '미스코리아 라이프 | MISSKOREA LIFE',
    category: '예능',
    year: 2025,
    details: [
      { label: '기여도', value: '기획 50%, 음향 100%, 1차 가편집, 조연출 (장소 섭외, 미스코리아 촬영 디렉팅, 소품 관리), 인트로·예고편·썸네일 제작' },
      { label: '사용 툴', value: '프리미어 프로, 캡컷, 힉스필드, 포토샵' },
    ],
  },

  // ── 모션그래픽 ────────────────────────────────────────────────
  {
    id: '7',
    youtubeId: '4eWhDzDpMB8',
    title: '포트폴리오_법무법인 아리율 홈피영상',
    client: '법무법인 아리율',
    category: '모션그래픽',
    year: 2025,
    details: [
      { label: '기여도', value: '기획 100%, 편집 100%' },
      { label: '사용 툴', value: '애프터 이펙트' },
    ],
  },
  {
    id: '8',
    youtubeId: 'gfZj0M25BFg',
    title: '넓어진 모공, 얼룩덜룩한 여드름 흉터 개선할 수 있을까?',
    client: '가미의원',
    category: '모션그래픽',
    year: 2025,
    details: [
      { label: '기여도', value: '기획 50%, 편집 100%' },
      { label: '사용 툴', value: '포토샵, 애프터 이펙트, 프리미어 프로' },
    ],
  },
  {
    id: '14',
    youtubeId: 'hIcbrQGzOiQ',
    title: '멍 붓기😱빨리 없애는 방법👍 피부과전문의',
    client: '엘케이 피부과',
    category: '모션그래픽',
    year: 2025,
    details: [
      { label: '기여도', value: '기획 50% (소스 제작), 편집 100%' },
      { label: '사용 툴', value: '프리미어 프로, 포토샵' },
    ],
  },

  // ── 현장 스케치 ───────────────────────────────────────────────
  {
    id: '9',
    youtubeId: '29HZdMjsRBk',
    title: 'Wellcomet at KIMES 2026',
    client: 'LDM® OFFICIAL',
    category: '현장 스케치',
    year: 2026,
    details: [
      { label: '기여도', value: '기획 100%, 촬영 100%, 편집 100%' },
      { label: '사용 툴', value: '프리미어 프로' },
    ],
    equipment: {
      카메라: ['SONY A7S III', 'DJI Osmo Action 6'],
      렌즈: ['FE 16-35mm F2.8 GM', 'FE 24-70mm F2.8 GM', 'FE 70-200mm F2.8 GM OSS'],
      마이크: ['DJI Mic Mini'],
      기타: ['DJI RS 4 Pro Combo', 'Sachtler Ace M MS Mk II 1001M'],
    },
  },

  // ── AI ────────────────────────────────────────────────────────
  {
    id: '26',
    externalUrl: 'https://www.instagram.com/reel/DeodS00RLFc/',
    videoFile: '/videos/26.mp4',
    thumbnail: '/thumbnails/26.jpg',
    title: 'A2O lite_neon 챌린지',
    client: '심으뜸',
    category: 'AI',
    year: 2026,
    details: [
      { label: '기여도', value: '기획 100%, 편집 100%' },
      { label: '사용 툴', value: '힉스필드' },
    ],
  },
  {
    id: '27',
    externalUrl: 'https://www.instagram.com/reel/DgJKWeIPmKJ/',
    videoFile: '/videos/27.mp4',
    thumbnail: '/thumbnails/27.jpg',
    title: '라잇나우 대표님',
    client: '심으뜸',
    category: 'AI',
    year: 2026,
    vertical: true,
    details: [
      { label: '기여도', value: '기획 100%, 편집 100%' },
      { label: '사용 툴', value: '힉스필드' },
    ],
  },
  {
    id: '12',
    externalUrl: 'https://www.instagram.com/reel/DX3XtBzz38z/',
    videoFile: '/videos/12.mp4',
    thumbnail: '/thumbnails/12-v2.jpg',
    title: '자취 5년 차도 모르는 꿀팁 5가지',
    client: '개인 채널',
    category: 'AI',
    year: 2026,
    vertical: true,
    details: [
      { label: '기여도', value: '기획 100%, 편집 100%' },
      { label: '사용 툴', value: '힉스필드, 프리미어 프로, 타입캐스트' },
    ],
  },
  {
    id: '11',
    externalUrl: 'https://www.instagram.com/reel/DXvAaPMz3Qm/',
    videoFile: '/videos/11.mp4',
    thumbnail: '/thumbnails/11-v2.jpg',
    title: '전자레인지로 3분 만에 계란찜 완성?!',
    client: '개인 채널',
    category: 'AI',
    year: 2026,
    vertical: true,
    details: [
      { label: '기여도', value: '기획 100%, 편집 100%' },
      { label: '사용 툴', value: '힉스필드, 프리미어 프로, 타입캐스트' },
    ],
  },
  {
    id: '10',
    externalUrl: 'https://www.instagram.com/reel/DV7cmt2jzA3/',
    videoFile: '/videos/10.mp4',
    thumbnail: '/thumbnails/10-v2.jpg',
    title: '색소의 종결자, 색소 치료 레이저 크롬레이저(CHROME LASER)',
    client: '메디우스',
    category: 'AI',
    year: 2026,
    details: [
      { label: '기여도', value: '기획 100%, 편집 100%' },
      { label: '사용 툴', value: '힉스필드 나노바나나, 클링' },
    ],
  },
];

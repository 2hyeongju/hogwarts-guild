import React, { useState, useEffect, useMemo } from 'react';
import {
  Sparkles, Shield, Trophy, Gift, BookOpen, ShoppingBag,
  Users, Crown, Heart, Plus, Trash2, Edit3, Check,
  Settings, LogOut, Search, Clock, Upload,
  CheckCircle2, Dices, ChevronRight, RotateCcw, Award
} from 'lucide-react';
import { initializeApp } from 'firebase/app';
import {
  getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged
} from 'firebase/auth';
import {
  getFirestore, doc, setDoc, updateDoc, deleteDoc, addDoc,
  onSnapshot, collection
} from 'firebase/firestore';

// ============================================================================
// FIREBASE INITIALIZATION (OUTSIDE COMPONENT - MANDATORY)
// ============================================================================
const firebaseConfig = typeof __firebase_config !== 'undefined'
  ? JSON.parse(__firebase_config)
  : { apiKey: "demo", authDomain: "demo", projectId: "demo" };

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = typeof __app_id !== 'undefined' ? __app_id : 'hogwarts-classic-maple';

const DISCORD_SERVER_ID = '1581650273330397186';
const TARGET_LEVEL = 70;

// ============================================================================
// CLASSIC MAPLESTORY REUSABLE UI PRIMITIVES
// ============================================================================

/** Classic MapleStory Blue-Header Window Panel */
function MapleWindow({ title, icon, rightExtra, children, className = "" }) {
  return (
    <div className={`border-2 border-[#08111F] bg-[#112138] shadow-[3px_3px_0px_rgba(0,0,0,0.55)] ${className}`}>
      {/* Classic Maple Blue Gradient Title Bar */}
      <div
        className="flex items-center justify-between px-3 py-1.5 border-b-2 border-[#08111F] select-none"
        style={{ background: 'linear-gradient(180deg, #3A7BD5 0%, #245BA6 55%, #1A467A 100%)' }}
      >
        <div className="flex items-center gap-2 min-w-0">
          {icon && <span className="shrink-0 text-sm leading-none">{icon}</span>}
          <h3 className="text-xs sm:text-sm font-extrabold text-white tracking-tight truncate drop-shadow-[1px_1px_0px_rgba(0,0,0,0.7)]">
            {title}
          </h3>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {rightExtra}
          {/* Classic square window control button */}
          <div className="w-4 h-4 bg-[#C8D9EE] border border-[#0B1626] shadow-[inset_1px_1px_0px_#FFFFFF,inset_-1px_-1px_0px_#6B8BB3] flex items-center justify-center">
            <div className="w-2 h-2 border border-[#1A467A]" />
          </div>
        </div>
      </div>
      {/* Dark Navy Inset Body */}
      <div className="p-4 border border-[#2A4A73]/80">
        {children}
      </div>
    </div>
  );
}

/** Classic MapleStory Orange Bevel Button */
function MapleButton({ children, onClick, type = "button", variant = "orange", disabled = false, className = "" }) {
  const styles = {
    orange: "bg-gradient-to-b from-[#FFB347] via-[#F2992E] to-[#D97706] hover:brightness-105 text-white border-[#0B1626] shadow-[inset_1px_1px_0px_#FFE0A3,inset_-1px_-1px_0px_#9A4D00,2px_2px_0px_rgba(0,0,0,0.5)]",
    blue: "bg-gradient-to-b from-[#4E8FE0] via-[#2F6DB8] to-[#1E4F8F] hover:brightness-105 text-white border-[#0B1626] shadow-[inset_1px_1px_0px_#9CC4F5,inset_-1px_-1px_0px_#12325C,2px_2px_0px_rgba(0,0,0,0.5)]",
    discord: "bg-gradient-to-b from-[#6B77F5] via-[#5865F2] to-[#4752C4] hover:brightness-105 text-white border-[#0B1626] shadow-[inset_1px_1px_0px_#A3ACFF,inset_-1px_-1px_0px_#2E358A,2px_2px_0px_rgba(0,0,0,0.5)]",
    danger: "bg-gradient-to-b from-[#EF5350] via-[#D93832] to-[#B71C1C] hover:brightness-105 text-white border-[#0B1626] shadow-[inset_1px_1px_0px_#FF9E9E,inset_-1px_-1px_0px_#7A1111,2px_2px_0px_rgba(0,0,0,0.5)]",
    ghost: "bg-[#1B3354] hover:bg-[#24436D] text-[#D7E6F7] border-[#0B1626] shadow-[inset_1px_1px_0px_#3A6196,inset_-1px_-1px_0px_#0D1B2E]"
  };
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`border-2 font-extrabold tracking-tight transition active:translate-y-[1px] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed drop-shadow-[1px_1px_0px_rgba(0,0,0,0.45)] ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

// ============================================================================
// CUSTOM CUTE HOGWARTS + CLASSIC MAPLESTORY SVG MASCOTS
// ============================================================================

/** 1. Wizard Orange Mushroom (마법사 주황버섯) */
function WizardMushroomSVG({ className = "w-20 h-20" }) {
  return (
    <svg viewBox="0 0 120 120" className={`${className} drop-shadow-[0_2px_4px_rgba(0,0,0,0.55)]`} fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="110" rx="30" ry="6" fill="#000000" fillOpacity="0.35" />
      <path d="M88 78 L108 54" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
      <path d="M108 54 L111 49" stroke="#FDE047" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M108 42 L110 47 L115 49 L110 51 L108 56 L106 51 L101 49 L106 47 Z" fill="#FEF08A" />
      <circle cx="99" cy="44" r="2.2" fill="#F5B942" />
      <circle cx="114" cy="60" r="1.8" fill="#FEF08A" />
      <path d="M34 68 C34 98 38 106 60 106 C82 106 86 98 86 68 Z" fill="#FFFBEB" stroke="#1E1B4B" strokeWidth="3" />
      <ellipse cx="47" cy="105" rx="7" ry="4.5" fill="#FEF3C7" stroke="#1E1B4B" strokeWidth="2.5" />
      <ellipse cx="73" cy="105" rx="7" ry="4.5" fill="#FEF3C7" stroke="#1E1B4B" strokeWidth="2.5" />
      <path d="M35 74 Q60 85 85 74 L84 84 Q60 94 36 84 Z" fill="#B91C1C" stroke="#1E1B4B" strokeWidth="2.5" />
      <path d="M44 78 L46 86 M56 81 L56 89 M68 80 L67 88 M77 77 L76 85" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M68 82 L75 100 L64 101 L60 84 Z" fill="#B91C1C" stroke="#1E1B4B" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M64 93 L72 93" stroke="#FBBF24" strokeWidth="2.2" />
      <circle cx="49" cy="67" r="3.4" fill="#1E1B4B" />
      <circle cx="50" cy="65.8" r="1.1" fill="#FFFFFF" />
      <circle cx="71" cy="67" r="3.4" fill="#1E1B4B" />
      <circle cx="72" cy="65.8" r="1.1" fill="#FFFFFF" />
      <ellipse cx="42" cy="70" rx="4" ry="2.3" fill="#FB7185" fillOpacity="0.65" />
      <ellipse cx="78" cy="70" rx="4" ry="2.3" fill="#FB7185" fillOpacity="0.65" />
      <path d="M56 69 Q60 74 64 69" stroke="#1E1B4B" strokeWidth="2.3" strokeLinecap="round" fill="none" />
      <path d="M22 65 C22 36 98 36 98 65 C98 71 84 62 60 62 C36 62 22 71 22 65 Z" fill="#F97316" stroke="#1E1B4B" strokeWidth="3" />
      <ellipse cx="38" cy="54" rx="6" ry="5" fill="#FFF7ED" />
      <ellipse cx="82" cy="54" rx="6.5" ry="5" fill="#FFF7ED" />
      <ellipse cx="60" cy="48" rx="7" ry="4.5" fill="#FFF7ED" />
      <path d="M27 45 Q60 53 93 45 Q84 38 75 37 L69 13 Q60 8 54 18 L43 37 Q34 38 27 45 Z" fill="#78350F" stroke="#1E1B4B" strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M47 34 Q60 39 73 34" stroke="#451A03" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M52 27 L57 29 M68 27 L63 29" stroke="#451A03" strokeWidth="2" strokeLinecap="round" />
      <path d="M55 38 Q60 41 65 38" stroke="#451A03" strokeWidth="2" strokeLinecap="round" fill="none" />
      <rect x="64" y="20" width="7" height="6" rx="1" transform="rotate(12 64 20)" fill="#92400E" stroke="#451A03" strokeWidth="1.5" />
    </svg>
  );
}

/** 2. Hogwarts Slime (안경 쓴 슬라임 마법사) */
function HogwartsSlimeSVG({ className = "w-16 h-16" }) {
  return (
    <svg viewBox="0 0 100 100" className={`${className} drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]`} fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="88" rx="28" ry="6" fill="#000000" fillOpacity="0.3" />
      <path d="M20 74 C18 46 32 34 50 34 C68 34 82 46 80 74 C79 84 68 87 50 87 C32 87 21 84 20 74 Z" fill="#86EFAC" stroke="#064E3B" strokeWidth="3" />
      <ellipse cx="36" cy="48" rx="7" ry="4" transform="rotate(-25 36 48)" fill="#DCFCE7" />
      <circle cx="40" cy="60" r="8" fill="#FFFFFF" fillOpacity="0.5" stroke="#1E293B" strokeWidth="2.3" />
      <circle cx="60" cy="60" r="8" fill="#FFFFFF" fillOpacity="0.5" stroke="#1E293B" strokeWidth="2.3" />
      <line x1="48" y1="60" x2="52" y2="60" stroke="#1E293B" strokeWidth="2.3" />
      <circle cx="40" cy="60" r="2.8" fill="#064E3B" />
      <circle cx="60" cy="60" r="2.8" fill="#064E3B" />
      <path d="M46 69 Q50 73 54 69" stroke="#064E3B" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <ellipse cx="30" cy="66" rx="3.5" ry="2" fill="#FB7185" fillOpacity="0.55" />
      <ellipse cx="70" cy="66" rx="3.5" ry="2" fill="#FB7185" fillOpacity="0.55" />
      <path d="M29 38 Q50 43 71 38 L53 10 Z" fill="#312E81" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="50" cy="24" r="2" fill="#FDE047" />
      <circle cx="44" cy="32" r="1.5" fill="#FBBF24" />
      <circle cx="57" cy="31" r="1.5" fill="#FDE047" />
      <path d="M77 65 L82 58 L85 63 L91 61 L87 68 L91 72 L84 72 L82 77 L80 72 L74 71 Z" fill="#F97316" stroke="#7C2D12" strokeWidth="1.5" />
    </svg>
  );
}

/** 3. Owl Post Snowy Owl (부엉이 우편부) */
function SnowyOwlSVG({ className = "w-16 h-16" }) {
  return (
    <svg viewBox="0 0 100 100" className={`${className} drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]`} fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="90" rx="22" ry="5" fill="#000000" fillOpacity="0.3" />
      <path d="M24 52 C14 58 14 74 26 78" fill="#F8FAFC" stroke="#334155" strokeWidth="2.5" />
      <path d="M76 52 C86 58 86 74 74 78" fill="#F8FAFC" stroke="#334155" strokeWidth="2.5" />
      <ellipse cx="50" cy="54" rx="26" ry="30" fill="#FFFFFF" stroke="#334155" strokeWidth="2.8" />
      <path d="M36 62 Q39 65 42 62 M58 62 Q61 65 64 62 M47 68 Q50 71 53 68" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
      <circle cx="40" cy="43" r="6" fill="#FDE047" stroke="#334155" strokeWidth="2" />
      <circle cx="40" cy="43" r="2.8" fill="#0F172A" />
      <circle cx="60" cy="43" r="6" fill="#FDE047" stroke="#334155" strokeWidth="2" />
      <circle cx="60" cy="43" r="2.8" fill="#0F172A" />
      <path d="M47 49 L53 49 L50 55 Z" fill="#F59E0B" stroke="#78350F" strokeWidth="1.8" strokeLinejoin="round" />
      <rect x="33" y="65" width="34" height="22" rx="3" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.2" />
      <path d="M34 66 L50 77 L66 66" stroke="#B45309" strokeWidth="2" fill="none" />
      <circle cx="50" cy="76" r="4.2" fill="#DC2626" />
    </svg>
  );
}

/** 4. Hogwarts Ribbon Pig (리본돼지 마법사) */
function RibbonPigSVG({ className = "w-16 h-16" }) {
  return (
    <svg viewBox="0 0 100 100" className={`${className} drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]`} fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="86" rx="28" ry="5" fill="#000000" fillOpacity="0.3" />
      <path d="M27 42 L22 25 L39 34 Z" fill="#FBCFE8" stroke="#831843" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M73 42 L78 25 L61 34 Z" fill="#FBCFE8" stroke="#831843" strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="50" cy="58" rx="29" ry="24" fill="#FBCFE8" stroke="#831843" strokeWidth="2.8" />
      <path d="M41 32 L50 37 L41 42 Z" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M59 32 L50 37 L59 42 Z" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="50" cy="37" r="3.5" fill="#FBBF24" stroke="#7F1D1D" strokeWidth="1.5" />
      <ellipse cx="50" cy="60" rx="10" ry="7" fill="#F472B6" stroke="#831843" strokeWidth="2" />
      <circle cx="46.5" cy="60" r="1.8" fill="#831843" />
      <circle cx="53.5" cy="60" r="1.8" fill="#831843" />
      <circle cx="37" cy="52" r="2.8" fill="#1E1B4B" />
      <circle cx="63" cy="52" r="2.8" fill="#1E1B4B" />
      <path d="M46 72 L54 72 L52 84 L50 87 L48 84 Z" fill="#B91C1C" stroke="#1E1B4B" strokeWidth="1.6" />
      <line x1="48" y1="77" x2="52" y2="77" stroke="#FBBF24" strokeWidth="1.8" />
      <line x1="48.5" y1="81" x2="51.5" y2="81" stroke="#FBBF24" strokeWidth="1.8" />
    </svg>
  );
}

/** 5. Wizard Blue Snail (마법사 파란달팽이) */
function BlueSnailSVG({ className = "w-14 h-14" }) {
  return (
    <svg viewBox="0 0 100 100" className={`${className} drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]`} fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="84" rx="30" ry="5" fill="#000000" fillOpacity="0.3" />
      <path d="M22 76 C22 66 36 66 56 66 C74 66 84 62 84 74 C84 82 68 83 48 83 C30 83 22 82 22 76 Z" fill="#FEF9C3" stroke="#1E3A8A" strokeWidth="2.5" />
      <circle cx="44" cy="56" r="21" fill="#38BDF8" stroke="#1E3A8A" strokeWidth="2.8" />
      <path d="M44 56 m-9 0 a9 9 0 1 0 18 0 a6 6 0 1 0 -12 0" stroke="#0369A1" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M30 38 Q44 42 58 38 L45 16 Z" fill="#7C3AED" stroke="#1E1B4B" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="44" cy="29" r="2" fill="#FDE047" />
      <circle cx="72" cy="70" r="2.2" fill="#1E293B" />
      <circle cx="79" cy="70" r="2.2" fill="#1E293B" />
      <path d="M74 75 Q76 77 78 75" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

// ============================================================================
// TRANSLATIONS (KR / EN)
// ============================================================================
const T = {
  kr: {
    guildName: '[GL] Hogwarts',
    classicSub: 'Classic World',
    ticker: '🪄 Hogwarts 길드 포털 오픈!  •  매주 월요일 09:00 KST 갈레온 & 코디 추천 초기화  •  매주 미스터리 크레이트박스 드로우  •  길드 목표 평균 레벨 Lv.70 달성!  •  🪎 드랍자랑 · 🧥 코디자랑 · 📝 팁공략 · 🪙 당근마켓 디스코드 실시간 연동!',
    loginWindowTitle: '호그와트 마법학교 디스코드 인증 로그인',
    loginDesc: '디스코드 서버 멤버 인증 후 모든 길드 기능을 이용할 수 있습니다.',
    serverVerify: '인증 대상 디스코드 서버',
    serverVerified: '서버 멤버십 확인 완료',
    loginAsAdmin: '디스코드 관리자(덤블도어)로 로그인',
    loginAsMember: '디스코드 길드원으로 로그인',
    loginBtn: 'Log in with Discord',
    ignPlaceholder: '인게임 닉네임 (예: NUBCHI)',
    levelLabel: '레벨',
    jobLabel: '직업',
    editProfile: '내 정보',
    webhookSettings: '웹훅 설정',
    logout: '로그아웃',
    tabHome: 'Home',
    tabPlay: 'Play & Event',
    tabRanks: 'Guild',
    tabGuides: 'Guides',
    tabMarket: 'Market',
    subDraw: 'Weekly Draw',
    subDrops: 'Drop Flex',
    subDrip: 'Best Dresser',
    subGuidesRank: 'Tip King',
    subDonate: 'Donation',
    notices: '공지사항 (Owl Post)',
    rules: '길드 규칙 (Guild Rules)',
    events: '이벤트 현황 (Events)',
    addNotice: '공지 작성',
    addRule: '규칙 추가',
    addEvent: '이벤트 추가',
    myGalleons: '내 갈레온',
    totalGalleons: '이번 주 총 갈레온',
    resetCountdown: '초기화 (매주 월 09:00 KST)',
    resetWeek: '주간 초기화',
    topCollector: '현재 갈레온 1위',
    lastWinner: '저번 주 당첨자',
    winProb: '내 당첨 확률',
    prizeBox: '이번 주 상품: 미스터리 크레이트박스',
    prizeQty: '지급 갯수',
    practiceDrawTitle: '직접 돌려보는 연습 드로우 (Try the draw yourself)',
    pressDraw: 'Press DRAW!',
    practiceSub: '이번 주 갈레온 비율로 재미삼아 추첨해 보세요! 공식 추첨은 월요일 09:00 KST 기준 관리자가 진행합니다.',
    drawBtn: 'DRAW!',
    officialDrawBtn: '공식 추첨 실행 (관리자)',
    drawing: '추첨 중...',
    drawWinners: '당첨자 발표',
    setAsLastWinner: '저번 주 당첨자로 등록',
    adminDrawPanel: '이번 주 갈레온 현황 & 드로우 명단',
    addEntry: '추가/수정',
    dropFlexTitle: '드랍 자랑 (주 1회 +1 갈레온)',
    dropLocation: '드랍 위치 (사냥터/보스)',
    dropComment: '비틱 한마디',
    uploadPhoto: '사진 업로드',
    postDrop: '드랍 자랑 등록',
    claimedThisWeek: '이번 주 획득 완료',
    claimable: '등록 시 +1 갈레온!',
    dripTitle: '말킨부인 코디자랑 (매주 월 09시 추천 초기화 · 1위 +1 갈레온)',
    bestDresser: '이번 주 베스트 드레서',
    dripCaption: '코디 컨셉 한마디',
    postDrip: '코디 등록',
    weeklyVotes: '이번 주 추천',
    allTimeVotes: '누적',
    recommend: '이번 주 추천',
    recommended: '추천 완료',
    resetDripVotes: '추천 수동 초기화',
    awardBestDresser: '1위 +1 갈레온 지급',
    guidesRankTitle: '이번 주 팁 & 공략 작성왕 (+1 갈레온)',
    goWriteGuide: '공략 작성하러 가기',
    donateTitle: '길드 운영비 도네이션 (길드 마크 유지비)',
    donateDesc: '50,000 메소 후원당 +1 갈레온이 지급됩니다!',
    mesoAmount: '후원 메소 (5만 단위)',
    expectedGalleons: '지급 예정 갈레온',
    submitDonate: '후원 신청하기',
    donateHistory: '도네이션 내역',
    approve: '승인 (+갈레온)',
    approved: '승인 완료',
    pending: '승인 대기',
    ranksTitle: '호그와트 길드 등급표 (덤블도어 → 도비)',
    ranksDesc: '덤블도어 → 스네이프 → 해그리드 → 머글 → 도비 순으로 이어지는 호그와트 계급도입니다.',
    addMember: '길드원 추가',
    guidesTitle: '도서관 공략집 (📝║팁-공략-guides)',
    searchGuides: '공략 검색...',
    writeGuide: '공략 작성',
    marketTitle: '호그와트 당근마켓 (🪙║당근마켓-market)',
    postMarket: '매물 등록',
    sell: '판매',
    buy: '구매',
    share: '무료나눔',
    available: '거래가능',
    completed: '거래완료',
    priceMeso: '가격 (메소)',
    freeShare: '무료 나눔',
    save: '저장',
    cancel: '취소',
    noData: '아직 등록된 항목이 없습니다.',
  },
  en: {
    guildName: '[GL] Hogwarts',
    classicSub: 'Classic World',
    ticker: '🪄 Hogwarts Guild Portal Open!  •  Weekly Galleons & Drip votes reset Mon 09:00 KST  •  Weekly Mystery Crate Box Draw  •  Guild Goal: Average Lv.70!  •  Live Discord Sync for Drops, Drip, Guides & Market!',
    loginWindowTitle: 'Hogwarts Discord Verification Login',
    loginDesc: 'Verify your Discord server membership to access all guild features.',
    serverVerify: 'Required Discord Server',
    serverVerified: 'Server Membership Verified',
    loginAsAdmin: 'Login as Discord Admin (Dumbledore)',
    loginAsMember: 'Login as Guild Member',
    loginBtn: 'Log in with Discord',
    ignPlaceholder: 'In-Game Name (e.g. NUBCHI)',
    levelLabel: 'Level',
    jobLabel: 'Job',
    editProfile: 'Profile',
    webhookSettings: 'Webhooks',
    logout: 'Logout',
    tabHome: 'Home',
    tabPlay: 'Play & Event',
    tabRanks: 'Guild',
    tabGuides: 'Guides',
    tabMarket: 'Market',
    subDraw: 'Weekly Draw',
    subDrops: 'Drop Flex',
    subDrip: 'Best Dresser',
    subGuidesRank: 'Tip King',
    subDonate: 'Donation',
    notices: 'Notices (Owl Post)',
    rules: 'Guild Rules',
    events: 'Event Status',
    addNotice: 'Add Notice',
    addRule: 'Add Rule',
    addEvent: 'Add Event',
    myGalleons: 'My Galleons',
    totalGalleons: 'Total Weekly Galleons',
    resetCountdown: 'Reset (Every Mon 09:00 KST)',
    resetWeek: 'Reset Week',
    topCollector: 'Current #1 Collector',
    lastWinner: "Last Week's Winner",
    winProb: 'My Win Probability',
    prizeBox: 'Weekly Prize: Mystery Crate Box',
    prizeQty: 'Prize Qty',
    practiceDrawTitle: 'Try the draw yourself',
    pressDraw: 'Press DRAW!',
    practiceSub: "Practice draw with this week's Galleons! Just for fun — the official draw is run by Admin every Monday 09:00 KST.",
    drawBtn: 'DRAW!',
    officialDrawBtn: 'Run Official Draw (Admin)',
    drawing: 'Drawing...',
    drawWinners: 'Draw Winner(s)',
    setAsLastWinner: 'Save as Last Winner',
    adminDrawPanel: 'Weekly Galleons & Draw Roster',
    addEntry: 'Add/Update',
    dropFlexTitle: 'Drop Flex (+1 Galleon / Week)',
    dropLocation: 'Drop Location (Map/Boss)',
    dropComment: 'Flex Comment',
    uploadPhoto: 'Upload Photo',
    postDrop: 'Post Drop Flex',
    claimedThisWeek: 'Claimed This Week',
    claimable: '+1 Galleon on Post!',
    dripTitle: "Madam Malkin's Drip (Resets Mon 09:00 KST · #1 = +1 Galleon)",
    bestDresser: "This Week's Best Dresser",
    dripCaption: 'Outfit Concept / Caption',
    postDrip: 'Post Outfit',
    weeklyVotes: 'Weekly Votes',
    allTimeVotes: 'All-time',
    recommend: 'Vote This Week',
    recommended: 'Voted',
    resetDripVotes: 'Reset Votes',
    awardBestDresser: 'Award +1 Galleon to #1',
    guidesRankTitle: 'Weekly Top Guide Writer (+1 Galleon)',
    goWriteGuide: 'Write a Guide',
    donateTitle: 'Guild Fund Donation (Guild Mark Upkeep)',
    donateDesc: 'Every 50,000 Mesos donated grants +1 Galleon!',
    mesoAmount: 'Meso Amount (multiples of 50k)',
    expectedGalleons: 'Galleons to Earn',
    submitDonate: 'Submit Donation',
    donateHistory: 'Donation History',
    approve: 'Approve (+Galleons)',
    approved: 'Approved',
    pending: 'Pending',
    ranksTitle: 'Hogwarts Guild Hierarchy (Dumbledore → Dobby)',
    ranksDesc: 'Dumbledore → Snape → Hagrid → Muggle → Dobby guild rank hierarchy.',
    addMember: 'Add Member',
    guidesTitle: 'Restricted Section (📝║팁-공략-guides)',
    searchGuides: 'Search guides...',
    writeGuide: 'Write Guide',
    marketTitle: 'Hogwarts Flea Market (🪙║당근마켓-market)',
    postMarket: 'New Listing',
    sell: 'Sell',
    buy: 'Buy',
    share: 'Free Share',
    available: 'Available',
    completed: 'Completed',
    priceMeso: 'Price (Mesos)',
    freeShare: 'Free Share',
    save: 'Save',
    cancel: 'Cancel',
    noData: 'No entries yet.',
  }
};

const JOBS = [
  'Cleric', 'Wizard (I/L)', 'Wizard (F/P)', 'Assassin', 'Bandit',
  'Spearman', 'Fighter', 'Page', 'Hunter', 'Crossbowman', 'Beginner'
];

// Exact 5-Tier Hierarchy: 덤블도어 -> 스네이프 -> 해그리드 -> 머글 -> 도비
const RANKS = [
  {
    id: 'dumbledore', kr: '덤블도어', en: 'Dumbledore',
    roleKr: '길드 마스터', roleEn: 'Guild Master',
    badge: 'bg-[#F2B705] text-[#0B1626]',
    descKr: '호그와트를 이끄는 위대한 교장', descEn: 'Headmaster leading Hogwarts',
    mascot: 'mushroom'
  },
  {
    id: 'snape', kr: '스네이프', en: 'Snape',
    roleKr: '부길드 마스터', roleEn: 'Vice Master',
    badge: 'bg-[#5CB85C] text-[#0B1626]',
    descKr: '길드 운영과 규율을 총괄하는 수석 교수', descEn: 'Senior Professor overseeing guild ops',
    mascot: 'owl'
  },
  {
    id: 'hagrid', kr: '해그리드', en: 'Hagrid',
    roleKr: '핵심 임원', roleEn: 'Core Officer',
    badge: 'bg-[#F2992E] text-[#0B1626]',
    descKr: '신입생을 챙기고 사냥·파퀘를 이끄는 든든한 열쇠지기', descEn: 'Keeper of Keys guiding hunts & recruits',
    mascot: 'slime'
  },
  {
    id: 'muggle', kr: '머글', en: 'Muggle',
    roleKr: '일반 길드원', roleEn: 'Regular Member',
    badge: 'bg-[#3B9AE1] text-white',
    descKr: '호그와트에서 자유롭게 글클메를 즐기는 정식 길드원', descEn: 'Regular members enjoying Classic Maple',
    mascot: 'pig'
  },
  {
    id: 'dobby', kr: '도비', en: 'Dobby',
    roleKr: '신입 길드원', roleEn: 'New Recruit',
    badge: 'bg-[#A78BFA] text-[#0B1626]',
    descKr: '양말을 기다리는 귀여운 신입 마법사', descEn: 'New recruits waiting for a sock',
    mascot: 'snail'
  },
];

// ============================================================================
// KST WEEKLY BOUNDARY UTILITIES (Monday 09:00 KST)
// ============================================================================
function getCurrentKSTWeekKey() {
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const kstShifted = new Date(utcMs);
  const d = new Date(Date.UTC(kstShifted.getUTCFullYear(), kstShifted.getUTCMonth(), kstShifted.getUTCDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

function getNextMonday9AMKST() {
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const kstNow = new Date(utcMs + 9 * 3600000);
  const day = kstNow.getDay();
  let daysUntilMon = (1 - day + 7) % 7;
  if (daysUntilMon === 0 && kstNow.getHours() >= 9) daysUntilMon = 7;
  const nextMonKST = new Date(kstNow);
  nextMonKST.setDate(kstNow.getDate() + daysUntilMon);
  nextMonKST.setHours(9, 0, 0, 0);
  const diffMs = nextMonKST.getTime() - kstNow.getTime();
  const d = Math.floor(diffMs / 86400000);
  const h = Math.floor((diffMs % 86400000) / 3600000);
  const m = Math.floor((diffMs % 3600000) / 60000);
  const s = Math.floor((diffMs % 60000) / 1000);
  return `${d}d ${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
}

// ============================================================================
// SEED DATA
// ============================================================================
const CURRENT_WEEK_INIT = getCurrentKSTWeekKey();

const SEED_SETTINGS = {
  maxMembers: 60,
  lastWeekWinner: 'NUBCHI',
  prizeQty: 1,
  dripResetEpoch: 1,
  webhooks: { drops: '', drip: '', guides: '', market: '' }
};

const SEED_MEMBERS = [
  { id: 'm1', ign: 'NUBCHI', level: 68, job: 'Cleric', rank: 'dumbledore', galleons: 8, dropClaimed: true, guidesCount: 2, isAdmin: true },
  { id: 'm2', ign: 'Hermione', level: 64, job: 'Wizard (I/L)', rank: 'snape', galleons: 6, dropClaimed: true, guidesCount: 3, isAdmin: false },
  { id: 'm3', ign: 'Sirius', level: 62, job: 'Assassin', rank: 'hagrid', galleons: 5, dropClaimed: false, guidesCount: 1, isAdmin: false },
  { id: 'm4', ign: 'Garam', level: 55, job: 'Spearman', rank: 'hagrid', galleons: 4, dropClaimed: true, guidesCount: 1, isAdmin: false },
  { id: 'm5', ign: 'Sora', level: 48, job: 'Hunter', rank: 'muggle', galleons: 2, dropClaimed: false, guidesCount: 0, isAdmin: false },
  { id: 'm6', ign: 'DobbyFree', level: 31, job: 'Bandit', rank: 'dobby', galleons: 1, dropClaimed: false, guidesCount: 0, isAdmin: false },
];

const SEED_NOTICES = [
  { id: 'n1', titleKr: '🪄 Hogwarts 길드 포털 오픈!', titleEn: '🪄 Hogwarts Guild Portal Launch!', bodyKr: '복잡한 규칙 없이 편하게 즐기는 자유 길드 호그와트입니다. 매주 월요일 09:00(KST) 갈레온과 코디 추천이 자동 초기화되며, 미스터리 크레이트박스 드로우가 진행됩니다!', bodyEn: 'Welcome to Hogwarts! Weekly Galleons & Drip votes reset every Monday 09:00 KST with our Mystery Crate Box draw.', date: '2026-12-14' },
  { id: 'n2', titleKr: '🗝️ 커닝 파퀘(KPQ) & 포가튼할로우(FHPQ) 상시 모집', titleEn: '🗝️ KPQ & FHPQ Party Recruitment', bodyKr: '디스코드 #파퀘모집-jpq 채널과 음성채널 커파포파1~2를 자유롭게 이용해 주세요.', bodyEn: 'Use #파퀘모집-jpq and voice channels jpq1~2 anytime to form parties!', date: '2026-12-13' },
];

const SEED_RULES = [
  { id: 'r1', titleKr: '🚫 분쟁 및 어그로 금지', titleEn: '🚫 No Drama or Toxicity', bodyKr: '이유 없는 시비, 욕설, 정치/성별/종교 갈라치기 금지. 문제 발생 시 덤블도어(길마)에게 DM 주세요.', bodyEn: 'No harassment, hate speech, or drama. DM Dumbledore (GM) privately if an issue arises.' },
  { id: 'r2', titleKr: '🚫 과도한 직업 갈라치기 금지', titleEn: '🚫 No Excessive Class Bashing', bodyKr: '가벼운 농담은 좋지만 특정 직업을 진지하게 비하하거나 파티에서 배척하지 마세요.', bodyEn: 'Light banter is fine, but do not seriously mock or exclude anyone based on class.' },
  { id: 'r3', titleKr: '🚫 스틸(KS) 및 비매너 금지', titleEn: '🚫 No KS, Scamming, or Griefing', bodyKr: '길드 이름에 먹칠하는 스틸·사기·먹튀는 즉시 아즈카반행(제명)입니다.', bodyEn: 'KS, scamming, or griefing results in an immediate ban (straight to Azkaban!).' },
  { id: 'r4', titleKr: '🚫 과도한 구걸 금지', titleEn: '🚫 No Excessive Begging', bodyKr: '가벼운 장난(Spare a few Galleons?)은 유쾌하게 넘기지만 지속적인 구걸은 지양해 주세요.', bodyEn: 'Joking around is cool, but please do not spam requests for mesos or items.' },
];

const SEED_EVENTS = [
  { id: 'e1', titleKr: '🎁 매주 미스터리 크레이트박스 드로우', titleEn: '🎁 Weekly Mystery Crate Box Draw', statusKr: '진행 중', statusEn: 'Active', descKr: '갈레온을 모아 당첨 확률을 높이세요! 매주 월요일 오전 9시 초기화.', descEn: 'Collect Galleons to boost your odds! Resets every Monday 09:00 KST.' },
  { id: 'e2', titleKr: '🧥 말킨부인 주간 베스트 드레서', titleEn: "🧥 Madam Malkin's Weekly Best Dresser", statusKr: '진행 중', statusEn: 'Active', descKr: '매주 월요일 09시 추천수 초기화! 이번 주 최다 추천 코디 +1 갈레온 지급!', descEn: 'Votes reset every Mon 09:00 KST! Weekly #1 earns +1 Galleon!' },
];

const SEED_DROPS = [
  { id: 'd1', author: 'Sirius', location: '죽은 나무의 숲 3 (Dead Mine)', comment: '좀비 잡다가 장공 60% 먹었습니다 ㅋㅋㅋ 오늘 치킨 각!', image: '', date: '2026-12-14' },
  { id: 'd2', author: 'NUBCHI', location: '커닝시티 파퀘 보너스', comment: '전신 민첩 10% 득템! 호그와트 기운 미쳤다 🍁', image: '', date: '2026-12-13' },
];

const SEED_DRIPS = [
  { id: 'dr1', author: 'Hermione', caption: '그리핀도르 목도리 + 마법사 모자 근본 코디 ✨', image: '', weeklyVotes: { [CURRENT_WEEK_INIT]: ['NUBCHI', 'Sirius', 'Garam'] }, allTimeVotes: 12, date: '2026-12-14' },
  { id: 'dr2', author: 'Sora', caption: '단풍잎 컨셉 가을 헌터 룩 🍁', image: '', weeklyVotes: { [CURRENT_WEEK_INIT]: ['NUBCHI'] }, allTimeVotes: 5, date: '2026-12-13' },
];

const SEED_GUIDES = [
  { id: 'g1', author: 'Hermione', category: 'training', title: 'Lv.30~50 마법사/클레릭 꿀 사냥터 정리', content: '30~35 개미굴 / 35~45 루디브리엄 테라스홀 / 45~50 죽숲 심알바 및 파티사냥 추천합니다. 물약값 아끼려면 클레릭은 힐 사냥이 최고!', date: '2026-12-14' },
  { id: 'g2', author: 'NUBCHI', category: 'meso', title: '초반 5만 메소 쉽게 모으고 길드 도네이션하기', content: '헤네시스 사냥터 전리품 + 커닝 파퀘 보상 주문서 판매하면 금방 모입니다. 자유시장 시세 꼭 확인하세요!', date: '2026-12-13' },
];

const SEED_MARKET = [
  { id: 'mk1', type: 'sell', item: '장갑 공격력 주문서 60% (GFA 60%)', price: '4,500,000', desc: '길드원 할인가! 귓말 주세요', seller: 'Sirius', status: 'available', date: '2026-12-14' },
  { id: 'mk2', type: 'share', item: 'Lv.35 법사 완드 (정옵)', price: '0', desc: '도비 신입 마법사분 무료 나눔합니다 🧦', seller: 'Hermione', status: 'available', date: '2026-12-14' },
  { id: 'mk3', type: 'buy', item: '뇌전 수리검 (Ilbi)', price: '8,000,000', desc: '1통 구합니다! DM 부탁드려요', seller: 'Garam', status: 'available', date: '2026-12-13' },
];

function normalizeRankId(rankId) {
  if (rankId === 'professor') return 'snape';
  if (rankId === 'prefect') return 'hagrid';
  if (rankId === 'student') return 'muggle';
  return RANKS.some(r => r.id === rankId) ? rankId : 'dobby';
}

function compressImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX = 600;
        let w = img.width;
        let h = img.height;
        if (w > MAX) { h = Math.round((h * MAX) / w); w = MAX; }
        if (h > MAX) { w = Math.round((w * MAX) / h); h = MAX; }
        canvas.width = w;
        canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.65));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function sendDiscordWebhook(url, title, description, colorHex = 0xf2992e) {
  if (!url || !url.startsWith('https://discord.com/api/webhooks/')) return false;
  try {
    await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: 'Hogwarts Owl Post 🦉',
        embeds: [{
          title,
          description,
          color: colorHex,
          footer: { text: '[GL] Hogwarts | Classic Maple Guild Portal' },
          timestamp: new Date().toISOString()
        }]
      })
    });
    return true;
  } catch (err) {
    console.error('Webhook error:', err);
    return false;
  }
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================
export default function App() {
  const [lang, setLang] = useState('kr');
  const t = T[lang];

  const [fbUser, setFbUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loginIgn, setLoginIgn] = useState('NUBCHI');
  const [loginLevel, setLoginLevel] = useState(68);
  const [loginJob, setLoginJob] = useState('Cleric');

  const [activeTab, setActiveTab] = useState('play');
  const [playSubTab, setPlaySubTab] = useState('draw');
  const [toast, setToast] = useState(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showWebhookModal, setShowWebhookModal] = useState(false);
  const [countdown, setCountdown] = useState(getNextMonday9AMKST());
  const [currentWeekKey, setCurrentWeekKey] = useState(getCurrentKSTWeekKey());

  const [settings, setSettings] = useState(SEED_SETTINGS);
  const [members, setMembers] = useState(SEED_MEMBERS);
  const [notices, setNotices] = useState(SEED_NOTICES);
  const [rules, setRules] = useState(SEED_RULES);
  const [events, setEvents] = useState(SEED_EVENTS);
  const [drops, setDrops] = useState(SEED_DROPS);
  const [drips, setDrips] = useState(SEED_DRIPS);
  const [guides, setGuides] = useState(SEED_GUIDES);
  const [donations, setDonations] = useState([]);
  const [market, setMarket] = useState(SEED_MARKET);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getNextMonday9AMKST());
      setCurrentWeekKey(getCurrentKSTWeekKey());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // 1. Firebase Auth (RULE 3)
  useEffect(() => {
    const initAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (e) {
        console.error('Auth error:', e);
      }
    };
    initAuth();
    return onAuthStateChanged(auth, (u) => setFbUser(u));
  }, []);

  // 2. Firestore Listeners (RULES 1 & 2)
  useEffect(() => {
    if (!fbUser) return;
    const base = (col) => collection(db, 'artifacts', appId, 'public', 'data', col);

    const unsubSettings = onSnapshot(
      doc(db, 'artifacts', appId, 'public', 'data', 'settings', 'main'),
      (snap) => {
        if (snap.exists()) setSettings({ ...SEED_SETTINGS, ...snap.data() });
        else setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'settings', 'main'), SEED_SETTINGS).catch(() => {});
      },
      (err) => console.error(err)
    );

    const sub = (colName, setter, seedData, transform) => onSnapshot(
      base(colName),
      (snap) => {
        if (!snap.empty) {
          const list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
          setter(transform ? list.map(transform) : list);
        } else if (seedData?.length) {
          seedData.forEach(item => {
            const { id, ...rest } = item;
            setDoc(doc(db, 'artifacts', appId, 'public', 'data', colName, id), rest).catch(() => {});
          });
        }
      },
      (err) => console.error(err)
    );

    const unsubs = [
      unsubSettings,
      sub('members', setMembers, SEED_MEMBERS, (m) => ({ ...m, rank: normalizeRankId(m.rank) })),
      sub('notices', setNotices, SEED_NOTICES, (n) => (
        n.id === 'n1' && n.titleKr?.includes('밝은 햇살')
          ? { ...n, titleKr: '🪄 Hogwarts 길드 포털 오픈!', titleEn: '🪄 Hogwarts Guild Portal Launch!' }
          : n
      )),
      sub('rules', setRules, SEED_RULES),
      sub('events', setEvents, SEED_EVENTS),
      sub('drops', setDrops, SEED_DROPS),
      sub('drips', setDrips, SEED_DRIPS),
      sub('guides', setGuides, SEED_GUIDES),
      sub('donations', setDonations, []),
      sub('market', setMarket, SEED_MARKET),
    ];
    return () => unsubs.forEach(u => u && u());
  }, [fbUser]);

  const avgLevel = useMemo(() => {
    if (!members.length) return 0;
    return (members.reduce((a, m) => a + (Number(m.level) || 0), 0) / members.length).toFixed(1);
  }, [members]);

  const totalWeeklyGalleons = useMemo(
    () => members.reduce((a, m) => a + (Number(m.galleons) || 0), 0),
    [members]
  );

  const topCollector = useMemo(() => {
    if (!members.length) return null;
    return [...members].sort((a, b) => (b.galleons || 0) - (a.galleons || 0))[0];
  }, [members]);

  const currentMember = useMemo(() => {
    if (!session) return null;
    return members.find(m => m.ign.toLowerCase() === session.ign.toLowerCase()) || null;
  }, [members, session]);

  const activeDripWeekKey = `${currentWeekKey}-e${settings.dripResetEpoch || 1}`;

  const updateSettings = async (patch) => {
    const next = { ...settings, ...patch };
    setSettings(next);
    if (fbUser) {
      await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'settings', 'main'), next);
    }
  };

  const handleDiscordLogin = async (asAdmin) => {
    const cleanIgn = (loginIgn || (asAdmin ? 'NUBCHI' : 'Wizard')).trim();
    const existing = members.find(m => m.ign.toLowerCase() === cleanIgn.toLowerCase());
    if (!existing && fbUser) {
      await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'members'), {
        ign: cleanIgn, level: Number(loginLevel) || 30, job: loginJob,
        rank: asAdmin ? 'dumbledore' : 'dobby', galleons: 1,
        dropClaimed: false, guidesCount: 0, isAdmin: asAdmin
      });
    }
    setSession({
      ign: cleanIgn,
      level: existing ? existing.level : Number(loginLevel) || 30,
      job: existing ? existing.job : loginJob,
      isAdmin: asAdmin
    });
    showToast(lang === 'kr' ? `환영합니다, ${cleanIgn} 마법사님! 🪄` : `Welcome to Hogwarts, ${cleanIgn}! 🪄`);
  };

  const handleSaveProfile = async (newIgn, newLevel, newJob) => {
    if (!session) return;
    if (currentMember && fbUser) {
      await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'members', currentMember.id), {
        ign: newIgn, level: Number(newLevel), job: newJob
      });
    }
    setSession({ ...session, ign: newIgn, level: Number(newLevel), job: newJob });
    setShowProfileModal(false);
    showToast(lang === 'kr' ? '프로필이 저장되었습니다!' : 'Profile updated!');
  };

  const handleResetWeek = async () => {
    if (!session?.isAdmin || !fbUser) return;
    for (const m of members) {
      await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'members', m.id), {
        galleons: 0, dropClaimed: false, guidesCount: 0
      });
    }
    await updateSettings({ dripResetEpoch: (settings.dripResetEpoch || 1) + 1 });
    showToast(lang === 'kr' ? '이번 주 갈레온 & 코디 추천이 초기화되었습니다!' : 'Weekly Galleons & Drip votes reset!');
  };

  const globalRetroCSS = `
    .maple-grid-bg {
      background-color: #0E1D34;
      background-image:
        linear-gradient(rgba(58, 123, 213, 0.08) 1px, transparent 1px),
        linear-gradient(90deg, rgba(58, 123, 213, 0.08) 1px, transparent 1px);
      background-size: 16px 16px;
    }
    @keyframes mapleTicker {
      0% { transform: translateX(0%); }
      100% { transform: translateX(-50%); }
    }
    .animate-ticker {
      display: inline-flex;
      white-space: nowrap;
      animation: mapleTicker 28s linear infinite;
    }
    .animate-ticker:hover {
      animation-play-state: paused;
    }
  `;

  // ============================================================================
  // CLASSIC MAPLESTORY LOGIN GATE
  // ============================================================================
  if (!session) {
    return (
      <div className="min-h-screen maple-grid-bg text-[#E8F1FC] flex flex-col items-center justify-center p-4">
        <style>{globalRetroCSS}</style>

        {/* Top Right Classic [EN | 한국어] Toggle */}
        <div className="fixed top-4 right-4 z-20 flex border-2 border-[#08111F] shadow-[2px_2px_0px_rgba(0,0,0,0.5)]">
          <button
            onClick={() => setLang('en')}
            className={`px-3 py-1 text-xs font-extrabold cursor-pointer ${lang === 'en' ? 'bg-[#F2992E] text-white' : 'bg-[#2B64A3] text-[#CFE2F7] hover:brightness-110'}`}
          >
            EN
          </button>
          <button
            onClick={() => setLang('kr')}
            className={`px-3 py-1 text-xs font-extrabold border-l-2 border-[#08111F] cursor-pointer ${lang === 'kr' ? 'bg-[#F2992E] text-white' : 'bg-[#2B64A3] text-[#CFE2F7] hover:brightness-110'}`}
          >
            한국어
          </button>
        </div>

        <div className="w-full max-w-md">
          <MapleWindow title={t.loginWindowTitle} icon="🍁">
            <div className="flex items-end justify-center gap-2 mb-3">
              <HogwartsSlimeSVG className="w-12 h-12" />
              <WizardMushroomSVG className="w-20 h-20" />
              <SnowyOwlSVG className="w-12 h-12" />
            </div>

            <div className="text-center mb-4">
              <h1 className="text-2xl font-extrabold text-[#FFD54F] tracking-tight drop-shadow-[2px_2px_0px_#08111F]">
                🪄 {t.guildName} 🍁
              </h1>
              <p className="text-xs text-[#9BB8D9] mt-0.5">{t.loginDesc}</p>
            </div>

            {/* Discord Server Verification Box */}
            <div className="bg-[#091220] border-2 border-[#2A4A73] p-3 mb-4">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-[#FFD54F] font-bold flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5" /> {t.serverVerify}
                </span>
                <span className="px-2 py-0.5 bg-[#5CB85C] text-[#08111F] text-[10px] font-extrabold">
                  ✓ {t.serverVerified}
                </span>
              </div>
              <div className="font-mono text-xs text-[#CFE2F7] bg-[#112138] px-2.5 py-1.5 border border-[#2A4A73] flex items-center justify-between">
                <span>Server ID: {DISCORD_SERVER_ID}</span>
                <span>🍁</span>
              </div>
            </div>

            {/* Character Inputs */}
            <div className="space-y-2.5 mb-5">
              <div>
                <label className="block text-xs font-bold text-[#9BB8D9] mb-1">IGN (MapleStory Nickname)</label>
                <input
                  type="text"
                  value={loginIgn}
                  onChange={(e) => setLoginIgn(e.target.value)}
                  placeholder={t.ignPlaceholder}
                  className="w-full bg-[#091220] border-2 border-[#2A4A73] px-3 py-2 text-sm text-white focus:outline-none focus:border-[#F2992E]"
                />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-[#9BB8D9] mb-1">{t.levelLabel}</label>
                  <input
                    type="number" min="1" max="200" value={loginLevel}
                    onChange={(e) => setLoginLevel(e.target.value)}
                    className="w-full bg-[#091220] border-2 border-[#2A4A73] px-3 py-2 text-sm text-white focus:outline-none focus:border-[#F2992E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#9BB8D9] mb-1">{t.jobLabel}</label>
                  <select
                    value={loginJob}
                    onChange={(e) => setLoginJob(e.target.value)}
                    className="w-full bg-[#091220] border-2 border-[#2A4A73] px-3 py-2 text-sm text-white focus:outline-none focus:border-[#F2992E]"
                  >
                    {JOBS.map(j => <option key={j} value={j}>{j}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <MapleButton variant="orange" onClick={() => handleDiscordLogin(true)} className="w-full py-2.5 text-sm flex items-center justify-center gap-2">
                <Crown className="w-4 h-4" /> {t.loginAsAdmin}
              </MapleButton>
              <MapleButton variant="discord" onClick={() => handleDiscordLogin(false)} className="w-full py-2.5 text-sm flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4" /> {t.loginAsMember}
              </MapleButton>
            </div>
          </MapleWindow>
        </div>
      </div>
    );
  }

  // ============================================================================
  // MAIN LOGGED-IN CLASSIC MAPLESTORY PORTAL
  // ============================================================================
  const memberPct = Math.min(100, Math.round((members.length / (settings.maxMembers || 60)) * 100));
  const levelPct = Math.min(100, Math.round((Number(avgLevel) / TARGET_LEVEL) * 100));
  const myGal = currentMember?.galleons || 0;
  const galleonPct = totalWeeklyGalleons > 0 ? Math.min(100, Math.max(12, Math.round((myGal / totalWeeklyGalleons) * 100))) : 0;
  const myRankObj = RANKS.find(r => r.id === normalizeRankId(currentMember?.rank)) || RANKS[4];

  return (
    <div className="min-h-screen maple-grid-bg text-[#E8F1FC] pb-14">
      <style>{globalRetroCSS}</style>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#112138] border-2 border-[#F2992E] text-white px-4 py-2.5 shadow-[4px_4px_0px_rgba(0,0,0,0.65)] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#5CB85C] shrink-0" />
          <span className="text-xs font-extrabold">{toast}</span>
        </div>
      )}

      {/* 1. TOP HEADER BAR (Classic Maple Blue #1A467A with crisp bevel) */}
      <header className="bg-[#1A467A] border-b-2 border-[#08111F] shadow-[inset_0_2px_0px_#3A7BD5]">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          {/* Left: Mushroom + [GL] Hogwarts + Classic World */}
          <div className="flex items-center gap-2.5">
            <WizardMushroomSVG className="w-10 h-10 shrink-0" />
            <div className="flex items-baseline gap-2">
              <h1 className="text-lg sm:text-xl font-black text-white tracking-tight drop-shadow-[2px_2px_0px_#08111F]">
                {t.guildName}
              </h1>
              <span className="text-xs sm:text-sm font-serif italic text-[#FFD54F] drop-shadow-[1px_1px_0px_#08111F]">
                {t.classicSub}
              </span>
            </div>
          </div>

          {/* Right: [EN | 한국어] + Webhooks + Discord Auth Box */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Square Bevelled [ EN | 한국어 ] */}
            <div className="flex border-2 border-[#08111F] shadow-[1px_1px_0px_rgba(0,0,0,0.45)]">
              <button
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 text-xs font-extrabold cursor-pointer ${lang === 'en' ? 'bg-[#F2992E] text-white' : 'bg-[#2B64A3] text-[#D7E6F7] hover:brightness-110'}`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('kr')}
                className={`px-2.5 py-1 text-xs font-extrabold border-l-2 border-[#08111F] cursor-pointer ${lang === 'kr' ? 'bg-[#F2992E] text-white' : 'bg-[#2B64A3] text-[#D7E6F7] hover:brightness-110'}`}
              >
                한국어
              </button>
            </div>

            {session.isAdmin && (
              <MapleButton variant="blue" onClick={() => setShowWebhookModal(true)} className="px-2.5 py-1 text-xs flex items-center gap-1">
                <Settings className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t.webhookSettings}</span>
              </MapleButton>
            )}

            {/* Logged-in Discord Bar */}
            <div className="flex items-center bg-[#5865F2] border-2 border-[#08111F] shadow-[inset_1px_1px_0px_#9BA3FF,2px_2px_0px_rgba(0,0,0,0.45)]">
              <button
                onClick={() => setShowProfileModal(true)}
                className="px-2.5 py-1 text-xs font-extrabold text-white flex items-center gap-1.5 hover:bg-white/10 cursor-pointer"
                title={t.editProfile}
              >
                <span className={`px-1.5 py-0.2 text-[10px] font-black ${myRankObj.badge}`}>
                  {lang === 'kr' ? myRankObj.kr : myRankObj.en}
                </span>
                <span>{session.ign}</span>
                <span className="hidden md:inline text-[#DCE1FF] font-semibold">
                  (Lv.{currentMember ? currentMember.level : session.level} {currentMember ? currentMember.job : session.job})
                </span>
              </button>
              <button
                onClick={() => setSession(null)}
                className="px-2 py-1 border-l-2 border-[#08111F] bg-[#4752C4] hover:bg-[#D93832] text-white cursor-pointer"
                title={t.logout}
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 2. CLASSIC MAPLESTORY HP / EXP / GALLEON / MP STATUS BAR (#090E1A) */}
      <section className="bg-[#090E1A] border-b-2 border-[#000000]">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 py-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {/* MEMBERS (Red HP Bar #E0443E) */}
            <div className="flex items-center gap-2">
              <span className="px-1.5 py-0.5 bg-[#E0443E] text-white text-[10px] font-black tracking-wider border border-black shrink-0">
                MEMBERS
              </span>
              <div className="flex-1 h-3.5 bg-[#1B2436] border border-[#475569] p-[1px]">
                <div className="h-full bg-gradient-to-b from-[#FF6B66] to-[#C62828]" style={{ width: `${memberPct}%` }} />
              </div>
              <span className="text-xs font-mono font-extrabold text-white shrink-0">
                {members.length}/{settings.maxMembers}
              </span>
            </div>

            {/* AVG LV (Yellow/Gold EXP Bar #F2B705) */}
            <div className="flex items-center gap-2">
              <span className="px-1.5 py-0.5 bg-[#F2B705] text-[#08111F] text-[10px] font-black tracking-wider border border-black shrink-0">
                AVG LV
              </span>
              <div className="flex-1 h-3.5 bg-[#1B2436] border border-[#475569] p-[1px]">
                <div className="h-full bg-gradient-to-b from-[#FFE066] to-[#D99B00]" style={{ width: `${levelPct}%` }} />
              </div>
              <span className="text-xs font-mono font-extrabold text-[#FFE066] shrink-0">
                Lv.{avgLevel}/{TARGET_LEVEL}
              </span>
            </div>

            {/* GALLEONS (Green Bar #5CB85C) */}
            <div className="flex items-center gap-2">
              <span className="px-1.5 py-0.5 bg-[#5CB85C] text-[#08111F] text-[10px] font-black tracking-wider border border-black shrink-0">
                GALLEONS
              </span>
              <div className="flex-1 h-3.5 bg-[#1B2436] border border-[#475569] p-[1px]">
                <div className="h-full bg-gradient-to-b from-[#8CE08C] to-[#3D8B3D]" style={{ width: `${galleonPct}%` }} />
              </div>
              <span className="text-xs font-mono font-extrabold text-[#8CE08C] shrink-0">
                🪙{myGal}/{totalWeeklyGalleons}
              </span>
            </div>

            {/* NEXT DRAW (Blue MP Bar #3B9AE1) */}
            <div className="flex items-center gap-2">
              <span className="px-1.5 py-0.5 bg-[#3B9AE1] text-white text-[10px] font-black tracking-wider border border-black shrink-0">
                NEXT DRAW
              </span>
              <div className="flex-1 h-3.5 bg-[#1B2436] border border-[#475569] p-[1px]">
                <div className="h-full bg-gradient-to-b from-[#74C0FC] to-[#1E6FB8] w-full" />
              </div>
              <span className="text-[11px] font-mono font-extrabold text-[#74C0FC] shrink-0">
                Mon·월 09:00
              </span>
            </div>
          </div>

          {/* Compact Character + Server Info Sub-strip */}
          <div className="mt-1.5 pt-1 border-t border-[#1E293B] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#94A3B8]">
            <span>
              Server ID: <strong className="text-[#CBD5E1] font-mono">{DISCORD_SERVER_ID}</strong> • {lang === 'kr' ? '내 캐릭터' : 'My Char'}:{' '}
              <strong className="text-[#FFD54F]">{session.ign}</strong> (Lv.{currentMember ? currentMember.level : session.level} / {currentMember ? currentMember.job : session.job}) •{' '}
              {lang === 'kr' ? '보유 갈레온' : 'My Galleons'}: <strong className="text-[#8CE08C]">🪙 {myGal}</strong>
            </span>
            <span className="font-mono text-[#74C0FC]">⏰ {countdown}</span>
          </div>
        </div>
      </section>

      {/* 3. CLASSIC FOLDER-STYLE MAIN NAVIGATION TABS (#E5ECF4 strip) */}
      <nav className="bg-[#E5ECF4] border-b-2 border-[#08111F] pt-2">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 flex overflow-x-auto gap-1.5">
          {[
            { id: 'home', icon: '🏠', label: t.tabHome },
            { id: 'play', icon: '🎁', label: t.tabPlay },
            { id: 'ranks', icon: '🏰', label: t.tabRanks },
            { id: 'guides', icon: '📝', label: t.tabGuides },
            { id: 'market', icon: '🪙', label: t.tabMarket },
          ].map(tab => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-extrabold flex items-center gap-1.5 whitespace-nowrap border-t-2 border-l-2 border-r-2 border-[#08111F] cursor-pointer transition ${
                  active
                    ? 'bg-white text-[#0B1626] -mb-[2px] pb-[10px] z-10 shadow-[inset_0_2px_0px_#F2992E]'
                    : 'bg-[#3B78B8] hover:bg-[#4989CC] text-white shadow-[inset_1px_1px_0px_#7BB0E8,inset_-1px_0px_0px_#1E4C80]'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* 4. SUB-TAB BAR (when Play & Event is active, crisp #F4F7FA strip) */}
      {activeTab === 'play' && (
        <div className="bg-[#F4F7FA] border-b-2 border-[#08111F]">
          <div className="max-w-6xl mx-auto px-3 sm:px-4 py-1.5 flex overflow-x-auto gap-1.5">
            {[
              { id: 'draw', label: `🎲 ${t.subDraw}` },
              { id: 'drops', label: `💎 ${t.subDrops}` },
              { id: 'drip', label: `🧥 ${t.subDrip}` },
              { id: 'guidesRank', label: `📝 ${t.subGuidesRank}` },
              { id: 'donate', label: `💰 ${t.subDonate}` },
            ].map(st => {
              const active = playSubTab === st.id;
              return (
                <button
                  key={st.id}
                  onClick={() => setPlaySubTab(st.id)}
                  className={`px-3 py-1 text-xs font-extrabold border-2 whitespace-nowrap cursor-pointer transition ${
                    active
                      ? 'bg-[#FFFCE0] border-[#D97706] text-[#7A4A00] shadow-[inset_1px_1px_0px_#FFFFFF]'
                      : 'bg-white border-[#B8C7D9] text-[#334E68] hover:bg-[#E8F0F8]'
                  }`}
                >
                  {st.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 5. CLASSIC SCROLLING / TICKER NOTICE BAR (#FFFCE0 pale yellow) */}
      <div className="bg-[#FFFCE0] border-b-2 border-[#08111F] overflow-hidden py-1.5">
        <div className="animate-ticker text-xs font-bold text-[#8A6D3B]">
          <span className="px-6">{t.ticker}</span>
          <span className="px-6">{t.ticker}</span>
        </div>
      </div>

      {/* 6. MAIN WINDOW CONTENT AREA */}
      <main className="max-w-6xl mx-auto px-3 sm:px-4 mt-5">
        {activeTab === 'home' && (
          <HomeTab lang={lang} t={t} session={session} fbUser={fbUser} notices={notices} rules={rules} events={events} showToast={showToast} />
        )}

        {activeTab === 'play' && (
          <PlayEventTab
            lang={lang} t={t} session={session} fbUser={fbUser}
            subTab={playSubTab}
            members={members} currentMember={currentMember}
            totalWeeklyGalleons={totalWeeklyGalleons} topCollector={topCollector}
            settings={settings} updateSettings={updateSettings}
            countdown={countdown} activeDripWeekKey={activeDripWeekKey}
            handleResetWeek={handleResetWeek}
            drops={drops} drips={drips} guides={guides} donations={donations}
            onGoGuides={() => setActiveTab('guides')} showToast={showToast}
          />
        )}

        {activeTab === 'ranks' && (
          <RanksTab lang={lang} t={t} session={session} fbUser={fbUser} members={members} showToast={showToast} />
        )}

        {activeTab === 'guides' && (
          <GuidesTab
            lang={lang} t={t} session={session} fbUser={fbUser}
            guides={guides} currentMember={currentMember}
            webhookUrl={settings.webhooks?.guides} showToast={showToast}
          />
        )}

        {activeTab === 'market' && (
          <MarketTab
            lang={lang} t={t} session={session} fbUser={fbUser}
            market={market} webhookUrl={settings.webhooks?.market} showToast={showToast}
          />
        )}
      </main>

      {showProfileModal && (
        <ProfileModal
          t={t}
          initialIgn={session.ign}
          initialLevel={currentMember ? currentMember.level : session.level}
          initialJob={currentMember ? currentMember.job : session.job}
          onSave={handleSaveProfile}
          onClose={() => setShowProfileModal(false)}
        />
      )}

      {showWebhookModal && session.isAdmin && (
        <WebhookModal
          t={t} lang={lang} settings={settings}
          onSave={(webhooks) => {
            updateSettings({ webhooks });
            setShowWebhookModal(false);
            showToast(lang === 'kr' ? '디스코드 웹훅 설정이 저장되었습니다!' : 'Discord webhooks saved!');
          }}
          onClose={() => setShowWebhookModal(false)}
        />
      )}
    </div>
  );
}

// ============================================================================
// TAB 1: HOME
// ============================================================================
function HomeTab({ lang, t, session, fbUser, notices, rules, events, showToast }) {
  const [modalType, setModalType] = useState(null);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!title.trim() || !fbUser) return;
    const today = new Date().toISOString().slice(0, 10);
    if (modalType === 'notice') {
      await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'notices'), {
        titleKr: title, titleEn: title, bodyKr: body, bodyEn: body, date: today
      });
    } else if (modalType === 'rule') {
      await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'rules'), {
        titleKr: title, titleEn: title, bodyKr: body, bodyEn: body
      });
    } else if (modalType === 'event') {
      await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'events'), {
        titleKr: title, titleEn: title, descKr: body, descEn: body, statusKr: '진행 중', statusEn: 'Active'
      });
    }
    setTitle(''); setBody(''); setModalType(null);
    showToast(lang === 'kr' ? '등록되었습니다!' : 'Added!');
  };

  const handleDelete = async (col, id) => {
    if (!session.isAdmin || !fbUser) return;
    await deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', col, id));
    showToast(lang === 'kr' ? '삭제되었습니다.' : 'Deleted.');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="lg:col-span-2 space-y-4">
        <MapleWindow
          title={t.notices}
          icon="🦉"
          rightExtra={session.isAdmin && (
            <MapleButton variant="orange" onClick={() => setModalType('notice')} className="px-2 py-0.5 text-[11px] flex items-center gap-1">
              <Plus className="w-3 h-3" /> {t.addNotice}
            </MapleButton>
          )}
        >
          <div className="space-y-2.5">
            {notices.map(n => (
              <div key={n.id} className="bg-[#0B1729] border border-[#2A4A73] p-3">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-extrabold text-[#FFD54F] text-sm">{lang === 'kr' ? n.titleKr : n.titleEn}</h4>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[11px] font-mono text-[#7C9BC0]">{n.date}</span>
                    {session.isAdmin && (
                      <button onClick={() => handleDelete('notices', n.id)} className="text-[#7C9BC0] hover:text-[#EF5350] cursor-pointer">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
                <p className="text-xs text-[#D7E6F7] mt-1.5 leading-relaxed">{lang === 'kr' ? n.bodyKr : n.bodyEn}</p>
              </div>
            ))}
          </div>
        </MapleWindow>

        <MapleWindow
          title={t.rules}
          icon="📜"
          rightExtra={session.isAdmin && (
            <MapleButton variant="orange" onClick={() => setModalType('rule')} className="px-2 py-0.5 text-[11px] flex items-center gap-1">
              <Plus className="w-3 h-3" /> {t.addRule}
            </MapleButton>
          )}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {rules.map(r => (
              <div key={r.id} className="bg-[#0B1729] border border-[#4A2A3B] p-3">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-extrabold text-[#FF8A80] text-xs sm:text-sm">{lang === 'kr' ? r.titleKr : r.titleEn}</h4>
                  {session.isAdmin && (
                    <button onClick={() => handleDelete('rules', r.id)} className="text-[#7C9BC0] hover:text-[#EF5350] cursor-pointer">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <p className="text-xs text-[#D7E6F7] mt-1 leading-relaxed">{lang === 'kr' ? r.bodyKr : r.bodyEn}</p>
              </div>
            ))}
          </div>
        </MapleWindow>
      </div>

      <MapleWindow
        title={t.events}
        icon="🏆"
        rightExtra={session.isAdmin && (
          <MapleButton variant="orange" onClick={() => setModalType('event')} className="px-2 py-0.5 text-[11px] flex items-center gap-1">
            <Plus className="w-3 h-3" /> {t.addEvent}
          </MapleButton>
        )}
      >
        <div className="space-y-3">
          {events.map(ev => (
            <div key={ev.id} className="bg-[#0B1729] border border-[#2A4A73] p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="px-1.5 py-0.5 bg-[#5CB85C] text-[#08111F] text-[10px] font-black">
                  ● {lang === 'kr' ? ev.statusKr : ev.statusEn}
                </span>
                {session.isAdmin && (
                  <button onClick={() => handleDelete('events', ev.id)} className="text-[#7C9BC0] hover:text-[#EF5350] cursor-pointer">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <h4 className="font-extrabold text-white text-sm">{lang === 'kr' ? ev.titleKr : ev.titleEn}</h4>
              <p className="text-xs text-[#B8D0EB] mt-1">{lang === 'kr' ? ev.descKr : ev.descEn}</p>
            </div>
          ))}
          <div className="pt-3 border-t border-[#2A4A73] flex items-center justify-center gap-4">
            <SnowyOwlSVG className="w-12 h-12" />
            <HogwartsSlimeSVG className="w-12 h-12" />
            <BlueSnailSVG className="w-12 h-12" />
          </div>
        </div>
      </MapleWindow>

      {modalType && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="w-full max-w-md">
            <MapleWindow title={modalType === 'notice' ? t.addNotice : modalType === 'rule' ? t.addRule : t.addEvent} icon="✏️">
              <form onSubmit={handleAdd} className="space-y-3">
                <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder={lang === 'kr' ? '제목 입력' : 'Title'} className="w-full bg-[#091220] border-2 border-[#2A4A73] px-3 py-2 text-sm text-white" />
                <textarea required rows={4} value={body} onChange={(e) => setBody(e.target.value)} placeholder={lang === 'kr' ? '내용 입력' : 'Content'} className="w-full bg-[#091220] border-2 border-[#2A4A73] px-3 py-2 text-sm text-white" />
                <div className="flex justify-end gap-2">
                  <MapleButton variant="ghost" onClick={() => setModalType(null)} className="px-4 py-1.5 text-xs">{t.cancel}</MapleButton>
                  <MapleButton type="submit" variant="orange" className="px-4 py-1.5 text-xs">{t.save}</MapleButton>
                </div>
              </form>
            </MapleWindow>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// TAB 2: PLAY & EVENT (Galleons, Classic DRAW!, Drops, Weekly Drip, Tip King, Donate)
// ============================================================================
function PlayEventTab({
  lang, t, session, fbUser, subTab,
  members, currentMember, totalWeeklyGalleons, topCollector,
  settings, updateSettings, countdown, activeDripWeekKey, handleResetWeek,
  drops, drips, guides, donations, onGoGuides, showToast
}) {
  const [editingWinner, setEditingWinner] = useState(false);
  const [winnerInput, setWinnerInput] = useState(settings.lastWeekWinner || '');

  const [isDrawing, setIsDrawing] = useState(false);
  const [drawResult, setDrawResult] = useState([]);
  const [drawMode, setDrawMode] = useState('practice');
  const [newEntryIgn, setNewEntryIgn] = useState('');
  const [newEntryGal, setNewEntryGal] = useState(1);

  const [dropLoc, setDropLoc] = useState('');
  const [dropComment, setDropComment] = useState('');
  const [dropImg, setDropImg] = useState('');

  const [dripCaption, setDripCaption] = useState('');
  const [dripImg, setDripImg] = useState('');

  const [donateMeso, setDonateMeso] = useState(50000);

  const myGal = currentMember?.galleons || 0;
  const winProb = totalWeeklyGalleons > 0 ? ((myGal / totalWeeklyGalleons) * 100).toFixed(1) : '0.0';

  const runWeightedDraw = (mode) => {
    const pool = members.filter(m => (m.galleons || 0) > 0);
    if (!pool.length) {
      showToast(lang === 'kr' ? '갈레온을 보유한 길드원이 없습니다!' : 'No members with Galleons!');
      return;
    }
    setDrawMode(mode);
    setIsDrawing(true);
    setDrawResult([]);
    setTimeout(() => {
      const qty = Math.min(Number(settings.prizeQty) || 1, pool.length);
      let remaining = [...pool];
      const winners = [];
      for (let i = 0; i < qty; i++) {
        const totalW = remaining.reduce((s, m) => s + (m.galleons || 0), 0);
        let r = Math.random() * totalW;
        let picked = remaining[0];
        for (const m of remaining) {
          r -= (m.galleons || 0);
          if (r <= 0) { picked = m; break; }
        }
        winners.push(picked);
        remaining = remaining.filter(m => m.id !== picked.id);
      }
      setDrawResult(winners);
      setIsDrawing(false);
    }, 1000);
  };

  const handleAddDrawEntry = async (e) => {
    e.preventDefault();
    if (!newEntryIgn.trim() || !fbUser) return;
    const existing = members.find(m => m.ign.toLowerCase() === newEntryIgn.trim().toLowerCase());
    if (existing) {
      await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'members', existing.id), { galleons: Number(newEntryGal) });
    } else {
      await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'members'), {
        ign: newEntryIgn.trim(), level: 50, job: 'Cleric', rank: 'muggle',
        galleons: Number(newEntryGal), dropClaimed: false, guidesCount: 0, isAdmin: false
      });
    }
    setNewEntryIgn(''); setNewEntryGal(1);
    showToast(lang === 'kr' ? '갈레온 명단이 업데이트되었습니다!' : 'Draw roster updated!');
  };

  const handlePostDrop = async (e) => {
    e.preventDefault();
    if (!dropLoc.trim() || !dropComment.trim() || !fbUser) return;
    await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'drops'), {
      author: session.ign, location: dropLoc, comment: dropComment, image: dropImg,
      date: new Date().toISOString().slice(0, 10)
    });
    if (currentMember && !currentMember.dropClaimed) {
      await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'members', currentMember.id), {
        galleons: (currentMember.galleons || 0) + 1, dropClaimed: true
      });
      showToast(lang === 'kr' ? '드랍 자랑 등록 완료! +1 갈레온 지급 🪙' : 'Drop posted! +1 Galleon earned 🪙');
    } else {
      showToast(lang === 'kr' ? '드랍 자랑이 등록되었습니다!' : 'Drop posted!');
    }
    if (settings.webhooks?.drops) {
      sendDiscordWebhook(settings.webhooks.drops, `🪎 새 드랍 자랑! - ${session.ign}`, `**위치:** ${dropLoc}\n**한마디:** ${dropComment}`);
    }
    setDropLoc(''); setDropComment(''); setDropImg('');
  };

  const handlePostDrip = async (e) => {
    e.preventDefault();
    if (!dripCaption.trim() || !fbUser) return;
    await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'drips'), {
      author: session.ign, caption: dripCaption, image: dripImg,
      weeklyVotes: { [activeDripWeekKey]: [] }, allTimeVotes: 0,
      date: new Date().toISOString().slice(0, 10)
    });
    if (settings.webhooks?.drip) {
      sendDiscordWebhook(settings.webhooks.drip, `🧥 말킨부인 새 코디 등록! - ${session.ign}`, dripCaption, 0xf2992e);
    }
    setDripCaption(''); setDripImg('');
    showToast(lang === 'kr' ? '코디가 등록되었습니다! ✨' : 'Outfit posted! ✨');
  };

  const handleVoteDrip = async (drip) => {
    if (!fbUser) return;
    const weeklyMap = drip.weeklyVotes || {};
    const currentWeekVoters = weeklyMap[activeDripWeekKey] || [];
    const hasVoted = currentWeekVoters.includes(session.ign);
    const nextVoters = hasVoted ? currentWeekVoters.filter(u => u !== session.ign) : [...currentWeekVoters, session.ign];
    const nextAllTime = Math.max(0, (drip.allTimeVotes || 0) + (hasVoted ? -1 : 1));
    await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'drips', drip.id), {
      weeklyVotes: { ...weeklyMap, [activeDripWeekKey]: nextVoters },
      allTimeVotes: nextAllTime
    });
  };

  const getWeeklyVoteList = (drip) => (drip.weeklyVotes && drip.weeklyVotes[activeDripWeekKey]) ? drip.weeklyVotes[activeDripWeekKey] : [];

  const bestDresser = useMemo(() => {
    if (!drips.length) return null;
    return [...drips].sort((a, b) => getWeeklyVoteList(b).length - getWeeklyVoteList(a).length)[0];
  }, [drips, activeDripWeekKey]);

  const handleAwardBestDresser = async () => {
    if (!session.isAdmin || !bestDresser || !fbUser) return;
    const target = members.find(m => m.ign.toLowerCase() === bestDresser.author.toLowerCase());
    if (target) {
      await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'members', target.id), {
        galleons: (target.galleons || 0) + 1
      });
      showToast(lang === 'kr' ? `👑 ${bestDresser.author}님께 베스트 드레서 +1 갈레온 지급!` : `👑 Awarded +1 Galleon to ${bestDresser.author}!`);
    }
  };

  const handleSubmitDonation = async (e) => {
    e.preventDefault();
    const meso = Number(donateMeso);
    const earned = Math.floor(meso / 50000);
    if (earned < 1 || !fbUser) {
      showToast(lang === 'kr' ? '최소 50,000 메소 이상 입력해 주세요.' : 'Minimum 50,000 Mesos required.');
      return;
    }
    await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'donations'), {
      donor: session.ign, meso, galleons: earned, approved: false,
      date: new Date().toISOString().slice(0, 10)
    });
    showToast(lang === 'kr' ? `도네이션 신청 완료! 승인 시 +${earned} 갈레온` : `Donation submitted! +${earned} Galleons upon approval`);
  };

  const handleApproveDonation = async (don) => {
    if (!session.isAdmin || !fbUser || don.approved) return;
    await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'donations', don.id), { approved: true });
    const target = members.find(m => m.ign.toLowerCase() === don.donor.toLowerCase());
    if (target) {
      await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'members', target.id), {
        galleons: (target.galleons || 0) + don.galleons
      });
    }
    showToast(lang === 'kr' ? `${don.donor}님께 +${don.galleons} 갈레온 지급 완료!` : `Awarded +${don.galleons} Galleons to ${don.donor}!`);
  };

  const guidesLeaderboard = useMemo(() => {
    const counts = {};
    guides.forEach(g => { counts[g.author] = (counts[g.author] || 0) + 1; });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [guides]);

  return (
    <div className="space-y-4">
      {/* TOP GALLEON STATUS BAR (Left: My/Total + Reset | Right: #1 + Last Winner) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-[#112138] border-2 border-[#08111F] p-3.5 shadow-[3px_3px_0px_rgba(0,0,0,0.45)] flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div>
                <p className="text-[11px] font-bold text-[#9BB8D9]">{t.myGalleons}</p>
                <p className="text-xl font-black text-[#FFD54F]">🪙 {myGal}</p>
              </div>
              <div className="h-7 w-[2px] bg-[#2A4A73]" />
              <div>
                <p className="text-[11px] font-bold text-[#9BB8D9]">{t.totalGalleons}</p>
                <p className="text-xl font-black text-white">🪙 {totalWeeklyGalleons}</p>
              </div>
              <div className="h-7 w-[2px] bg-[#2A4A73]" />
              <div>
                <p className="text-[11px] font-bold text-[#9BB8D9]">{t.winProb}</p>
                <p className="text-xl font-black text-[#8CE08C]">{winProb}%</p>
              </div>
            </div>
            {session.isAdmin && (
              <MapleButton variant="danger" onClick={handleResetWeek} className="px-2.5 py-1 text-[11px]">
                {t.resetWeek}
              </MapleButton>
            )}
          </div>
          <div className="bg-[#091220] border border-[#2A4A73] px-2.5 py-1.5 text-xs flex items-center justify-between">
            <span className="text-[#9BB8D9] flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#74C0FC]" /> {t.resetCountdown}</span>
            <span className="font-mono font-extrabold text-[#FFD54F]">{countdown}</span>
          </div>
        </div>

        <div className="bg-[#112138] border-2 border-[#08111F] p-3.5 shadow-[3px_3px_0px_rgba(0,0,0,0.45)] grid grid-cols-2 gap-3">
          <div className="bg-[#091220] border border-[#2A4A73] p-2.5">
            <p className="text-[11px] font-bold text-[#FFD54F] flex items-center gap-1">
              <Crown className="w-3.5 h-3.5" /> {t.topCollector}
            </p>
            <p className="text-base font-black text-white mt-0.5 truncate">{topCollector ? topCollector.ign : '-'}</p>
            <p className="text-xs font-bold text-[#8CE08C]">🪙 {topCollector?.galleons || 0} Galleons</p>
          </div>
          <div className="bg-[#091220] border border-[#2A4A73] p-2.5">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold text-[#A78BFA] flex items-center gap-1">
                <Gift className="w-3.5 h-3.5" /> {t.lastWinner}
              </p>
              {session.isAdmin && !editingWinner && (
                <button onClick={() => { setWinnerInput(settings.lastWeekWinner || ''); setEditingWinner(true); }} className="text-[#A78BFA] hover:text-white cursor-pointer">
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            {editingWinner ? (
              <div className="mt-1 flex gap-1">
                <input value={winnerInput} onChange={(e) => setWinnerInput(e.target.value)} className="w-full bg-[#112138] border border-[#A78BFA] px-1.5 py-0.5 text-xs text-white" />
                <button onClick={() => { updateSettings({ lastWeekWinner: winnerInput }); setEditingWinner(false); }} className="px-2 bg-[#A78BFA] text-[#08111F] text-xs font-bold cursor-pointer">
                  <Check className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <p className="text-base font-black text-[#E9D5FF] mt-0.5 truncate">🎉 {settings.lastWeekWinner || '-'}</p>
            )}
            <p className="text-[10px] text-[#9BB8D9]">Mystery Crate Box</p>
          </div>
        </div>
      </div>

      {/* 2-1 WEEKLY DRAW (chillmaple.com inspired Press DRAW! box + Big Orange DRAW! button) */}
      {subTab === 'draw' && (
        <div className="space-y-4">
          <MapleWindow title={t.practiceDrawTitle} icon="🎁">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
              {/* Left: Classic Dark Inset Box ("Press DRAW!") */}
              <div className="bg-[#08111F] border-2 border-[#2A4A73] min-h-[150px] p-5 flex flex-col items-center justify-center text-center">
                {isDrawing ? (
                  <div className="space-y-2">
                    <Dices className="w-10 h-10 text-[#FFD54F] animate-spin mx-auto" />
                    <p className="text-xl font-black text-[#FFD54F] tracking-wide">{t.drawing}</p>
                  </div>
                ) : drawResult.length > 0 ? (
                  <div className="space-y-2">
                    <span className="px-2 py-0.5 text-[10px] font-black uppercase bg-[#2B64A3] text-white">
                      {drawMode === 'official' ? '🏆 OFFICIAL DRAW' : '🎲 PRACTICE DRAW'}
                    </span>
                    <div className="flex flex-wrap justify-center gap-2 pt-1">
                      {drawResult.map(w => (
                        <span key={w.id} className="px-3 py-1 bg-[#F2992E] text-white border-2 border-black font-black text-lg shadow-[2px_2px_0px_#000]">
                          🎉 {w.ign}
                        </span>
                      ))}
                    </div>
                    {session.isAdmin && drawMode === 'official' && (
                      <button
                        onClick={() => {
                          updateSettings({ lastWeekWinner: drawResult.map(w => w.ign).join(', ') });
                          showToast(lang === 'kr' ? '저번 주 당첨자로 등록되었습니다!' : 'Saved as Last Winner!');
                        }}
                        className="mt-2 px-3 py-1 bg-[#1B3354] hover:bg-[#24436D] border border-[#FFD54F] text-[#FFD54F] text-xs font-bold cursor-pointer"
                      >
                        {t.setAsLastWinner}
                      </button>
                    )}
                  </div>
                ) : (
                  <div>
                    <p className="text-3xl sm:text-4xl font-black text-white tracking-tight drop-shadow-[2px_2px_0px_#000]">
                      {t.pressDraw}
                    </p>
                    <p className="text-xs text-[#7C9BC0] mt-1.5">
                      {t.prizeBox} ({settings.prizeQty || 1} EA)
                    </p>
                  </div>
                )}
              </div>

              {/* Right: Big Classic Maple Orange DRAW! Button */}
              <div className="space-y-3">
                <MapleButton
                  variant="orange"
                  disabled={isDrawing}
                  onClick={() => runWeightedDraw('practice')}
                  className="w-full py-4 text-xl tracking-wider"
                >
                  {t.drawBtn}
                </MapleButton>
                <p className="text-xs text-[#9BB8D9] leading-relaxed">{t.practiceSub}</p>

                {session.isAdmin && (
                  <div className="pt-2 border-t border-[#2A4A73] flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#FFD54F]">{t.prizeQty}:</span>
                      <button onClick={() => updateSettings({ prizeQty: Math.max(1, (settings.prizeQty || 1) - 1) })} className="w-6 h-6 bg-[#091220] border border-[#2A4A73] text-white font-bold cursor-pointer">-</button>
                      <span className="font-mono font-extrabold text-white w-5 text-center">{settings.prizeQty || 1}</span>
                      <button onClick={() => updateSettings({ prizeQty: (settings.prizeQty || 1) + 1 })} className="w-6 h-6 bg-[#091220] border border-[#2A4A73] text-white font-bold cursor-pointer">+</button>
                    </div>
                    <MapleButton variant="blue" disabled={isDrawing} onClick={() => runWeightedDraw('official')} className="px-3 py-1.5 text-xs">
                      👑 {t.officialDrawBtn}
                    </MapleButton>
                  </div>
                )}
              </div>
            </div>
          </MapleWindow>

          <MapleWindow title={t.adminDrawPanel} icon="🪙">
            {session.isAdmin && (
              <form onSubmit={handleAddDrawEntry} className="flex flex-wrap gap-2 mb-3">
                <input value={newEntryIgn} onChange={(e) => setNewEntryIgn(e.target.value)} placeholder="IGN" className="flex-1 min-w-[140px] bg-[#091220] border-2 border-[#2A4A73] px-3 py-1.5 text-xs text-white" />
                <input type="number" min="0" value={newEntryGal} onChange={(e) => setNewEntryGal(e.target.value)} className="w-20 bg-[#091220] border-2 border-[#2A4A73] px-2.5 py-1.5 text-xs text-white" />
                <MapleButton type="submit" variant="orange" className="px-3 py-1.5 text-xs">{t.addEntry}</MapleButton>
              </form>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {[...members].sort((a, b) => (b.galleons || 0) - (a.galleons || 0)).map(m => {
                const prob = totalWeeklyGalleons > 0 ? (((m.galleons || 0) / totalWeeklyGalleons) * 100).toFixed(1) : '0.0';
                return (
                  <div key={m.id} className="flex items-center justify-between bg-[#091220] border border-[#2A4A73] px-3 py-2">
                    <div>
                      <span className="font-extrabold text-xs text-white">{m.ign}</span>
                      <span className="text-[11px] font-mono text-[#74C0FC] ml-1.5">({prob}%)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-extrabold text-[#FFD54F]">🪙 {m.galleons || 0}</span>
                      {session.isAdmin && fbUser && (
                        <button
                          onClick={() => updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'members', m.id), { galleons: (m.galleons || 0) + 1 })}
                          className="w-5 h-5 bg-[#2B64A3] hover:bg-[#F2992E] text-white text-xs font-black cursor-pointer"
                        >+</button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </MapleWindow>
        </div>
      )}

      {/* 2-2 DROP FLEX */}
      {subTab === 'drops' && (
        <div className="space-y-4">
          <MapleWindow
            title={t.dropFlexTitle}
            icon="💎"
            rightExtra={
              <span className={`px-2 py-0.5 text-[10px] font-black ${currentMember?.dropClaimed ? 'bg-[#1B3354] text-[#9BB8D9]' : 'bg-[#F2B705] text-[#08111F]'}`}>
                {currentMember?.dropClaimed ? t.claimedThisWeek : t.claimable}
              </span>
            }
          >
            <form onSubmit={handlePostDrop} className="space-y-3">
              <div className="text-[11px] text-[#9BB8D9] font-bold">🔗 Syncs with Discord: <span className="text-[#FFD54F]">🪎║드랍자랑-drops</span></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <input required value={dropLoc} onChange={(e) => setDropLoc(e.target.value)} placeholder={t.dropLocation} className="bg-[#091220] border-2 border-[#2A4A73] px-3 py-2 text-xs text-white" />
                <input required value={dropComment} onChange={(e) => setDropComment(e.target.value)} placeholder={t.dropComment} className="bg-[#091220] border-2 border-[#2A4A73] px-3 py-2 text-xs text-white" />
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <label className="px-3 py-1.5 bg-[#1B3354] hover:bg-[#24436D] border-2 border-[#08111F] text-xs font-bold text-[#CFE2F7] flex items-center gap-1.5 cursor-pointer">
                  <Upload className="w-3.5 h-3.5 text-[#FFD54F]" /> {t.uploadPhoto}
                  <input type="file" accept="image/*" className="hidden" onChange={async (e) => { if (e.target.files?.[0]) setDropImg(await compressImage(e.target.files[0])); }} />
                </label>
                {dropImg && <span className="text-xs font-bold text-[#8CE08C]">✓ Image Ready</span>}
                <MapleButton type="submit" variant="orange" className="ml-auto px-4 py-1.5 text-xs">{t.postDrop}</MapleButton>
              </div>
            </form>
          </MapleWindow>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {drops.map(d => (
              <MapleWindow key={d.id} title={`🪄 ${d.author} — ${d.location}`} icon="💎" rightExtra={<span className="text-[10px] font-mono text-[#CFE2F7]">{d.date}</span>}>
                {d.image && <img src={d.image} alt="drop" className="w-full h-44 object-cover bg-[#08111F] border border-[#2A4A73] mb-3" />}
                <p className="text-sm text-white font-medium">{d.comment}</p>
              </MapleWindow>
            ))}
          </div>
        </div>
      )}

      {/* 2-3 BEST DRESSER (Weekly Reset Mon 09:00 KST) */}
      {subTab === 'drip' && (
        <div className="space-y-4">
          <MapleWindow
            title={t.bestDresser}
            icon="👑"
            rightExtra={session.isAdmin && (
              <div className="flex gap-1.5">
                <MapleButton variant="orange" onClick={handleAwardBestDresser} className="px-2 py-0.5 text-[10px] flex items-center gap-1">
                  <Award className="w-3 h-3" /> {t.awardBestDresser}
                </MapleButton>
                <MapleButton
                  variant="danger"
                  onClick={() => {
                    updateSettings({ dripResetEpoch: (settings.dripResetEpoch || 1) + 1 });
                    showToast(lang === 'kr' ? '이번 주 코디 추천수가 초기화되었습니다!' : 'Weekly drip votes reset!');
                  }}
                  className="px-2 py-0.5 text-[10px] flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" /> {t.resetDripVotes}
                </MapleButton>
              </div>
            )}
          >
            <div className="flex flex-wrap items-center gap-3">
              <WizardMushroomSVG className="w-14 h-14 shrink-0" />
              <div>
                <p className="text-sm font-extrabold text-[#FFD54F]">
                  {bestDresser ? `${bestDresser.author} — "${bestDresser.caption}"` : t.noData}
                </p>
                {bestDresser && (
                  <p className="text-xs font-bold text-[#FF8A80] mt-0.5">
                    ❤️ {t.weeklyVotes}: {getWeeklyVoteList(bestDresser).length} • 🔗 🧥║코디자랑-drip
                  </p>
                )}
              </div>
            </div>
          </MapleWindow>

          <MapleWindow title={t.dripTitle} icon="🧥">
            <form onSubmit={handlePostDrip} className="space-y-2.5">
              <input required value={dripCaption} onChange={(e) => setDripCaption(e.target.value)} placeholder={t.dripCaption} className="w-full bg-[#091220] border-2 border-[#2A4A73] px-3 py-2 text-xs text-white" />
              <div className="flex items-center gap-2.5">
                <label className="px-3 py-1.5 bg-[#1B3354] hover:bg-[#24436D] border-2 border-[#08111F] text-xs font-bold text-[#CFE2F7] flex items-center gap-1.5 cursor-pointer">
                  <Upload className="w-3.5 h-3.5 text-[#FFD54F]" /> {t.uploadPhoto}
                  <input type="file" accept="image/*" className="hidden" onChange={async (e) => { if (e.target.files?.[0]) setDripImg(await compressImage(e.target.files[0])); }} />
                </label>
                {dripImg && <span className="text-xs font-bold text-[#8CE08C]">✓ Image Ready</span>}
                <MapleButton type="submit" variant="orange" className="ml-auto px-4 py-1.5 text-xs">{t.postDrip}</MapleButton>
              </div>
            </form>
          </MapleWindow>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...drips].sort((a, b) => getWeeklyVoteList(b).length - getWeeklyVoteList(a).length).map(dr => {
              const voters = getWeeklyVoteList(dr);
              const voted = voters.includes(session.ign);
              return (
                <MapleWindow key={dr.id} title={dr.author} icon="🧥" rightExtra={<span className="text-[10px] font-mono text-[#CFE2F7]">{dr.date}</span>}>
                  {dr.image ? (
                    <img src={dr.image} alt="drip" className="w-full h-44 object-cover bg-[#08111F] border border-[#2A4A73] mb-2.5" />
                  ) : (
                    <div className="w-full h-28 bg-[#08111F] border border-[#2A4A73] mb-2.5 flex items-center justify-center">
                      <RibbonPigSVG className="w-16 h-16" />
                    </div>
                  )}
                  <p className="text-xs text-white mb-2.5">{dr.caption}</p>
                  <div className="flex items-center justify-between text-[11px] text-[#9BB8D9] mb-2">
                    <span className="font-bold text-[#FFD54F]">✨ {t.weeklyVotes}: {voters.length}</span>
                    <span>({t.allTimeVotes}: {dr.allTimeVotes || voters.length})</span>
                  </div>
                  <MapleButton variant={voted ? 'danger' : 'orange'} onClick={() => handleVoteDrip(dr)} className="w-full py-1.5 text-xs flex items-center justify-center gap-1.5">
                    <Heart className={`w-3.5 h-3.5 ${voted ? 'fill-white' : ''}`} />
                    {voted ? t.recommended : t.recommend} ({voters.length})
                  </MapleButton>
                </MapleWindow>
              );
            })}
          </div>
        </div>
      )}

      {/* 2-4 TIP KING */}
      {subTab === 'guidesRank' && (
        <MapleWindow
          title={t.guidesRankTitle}
          icon="📝"
          rightExtra={
            <MapleButton variant="orange" onClick={onGoGuides} className="px-2.5 py-0.5 text-[11px] flex items-center gap-1">
              {t.goWriteGuide} <ChevronRight className="w-3.5 h-3.5" />
            </MapleButton>
          }
        >
          <div className="space-y-2">
            {guidesLeaderboard.map(([author, count], idx) => (
              <div key={author} className={`flex items-center justify-between px-3.5 py-2.5 border ${idx === 0 ? 'bg-[#1D3557] border-[#F2B705]' : 'bg-[#091220] border-[#2A4A73]'}`}>
                <div className="flex items-center gap-2.5">
                  <span className="text-base font-bold w-6 text-center">{idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `${idx + 1}.`}</span>
                  <span className="font-extrabold text-sm text-white">{author}</span>
                </div>
                <span className="text-xs font-extrabold text-[#FFD54F]">{count} Guides</span>
              </div>
            ))}
          </div>
        </MapleWindow>
      )}

      {/* 2-5 DONATION */}
      {subTab === 'donate' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <MapleWindow title={t.donateTitle} icon="💰">
            <form onSubmit={handleSubmitDonation} className="space-y-3">
              <p className="text-xs text-[#9BB8D9]">{t.donateDesc}</p>
              <div>
                <label className="block text-xs font-bold text-[#CFE2F7] mb-1">{t.mesoAmount}</label>
                <input type="number" step="50000" min="50000" value={donateMeso} onChange={(e) => setDonateMeso(e.target.value)} className="w-full bg-[#091220] border-2 border-[#2A4A73] px-3 py-2 text-base font-extrabold text-[#FFD54F]" />
              </div>
              <div className="bg-[#091220] border border-[#2A4A73] p-3 flex items-center justify-between">
                <span className="text-xs font-bold text-[#CFE2F7]">{t.expectedGalleons}</span>
                <span className="text-lg font-black text-[#8CE08C]">+ {Math.floor(Number(donateMeso || 0) / 50000)} 🪙</span>
              </div>
              <MapleButton type="submit" variant="orange" className="w-full py-2.5 text-sm">{t.submitDonate}</MapleButton>
            </form>
          </MapleWindow>

          <MapleWindow title={t.donateHistory} icon="📜">
            {donations.length === 0 ? (
              <p className="text-xs text-[#7C9BC0]">{t.noData}</p>
            ) : (
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {donations.map(don => (
                  <div key={don.id} className="flex items-center justify-between bg-[#091220] border border-[#2A4A73] px-3 py-2">
                    <div>
                      <p className="text-xs font-extrabold text-white">{don.donor}</p>
                      <p className="text-[11px] text-[#9BB8D9]">{Number(don.meso).toLocaleString()} Mesos → +{don.galleons} 🪙</p>
                    </div>
                    {don.approved ? (
                      <span className="px-2 py-0.5 bg-[#5CB85C] text-[#08111F] text-[10px] font-black">✓ {t.approved}</span>
                    ) : session.isAdmin ? (
                      <MapleButton variant="orange" onClick={() => handleApproveDonation(don)} className="px-2.5 py-1 text-[11px]">{t.approve}</MapleButton>
                    ) : (
                      <span className="px-2 py-0.5 bg-[#1B3354] text-[#9BB8D9] text-[10px] font-bold">{t.pending}</span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </MapleWindow>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// TAB 3: GUILD RANKS (덤블도어 -> 스네이프 -> 해그리드 -> 머글 -> 도비)
// ============================================================================
function RanksTab({ lang, t, session, fbUser, members, showToast }) {
  const [newIgn, setNewIgn] = useState('');
  const [newLvl, setNewLvl] = useState(40);
  const [newJob, setNewJob] = useState('Cleric');
  const [newRank, setNewRank] = useState('dobby');

  const renderMascot = (type) => {
    if (type === 'mushroom') return <WizardMushroomSVG className="w-11 h-11 shrink-0" />;
    if (type === 'owl') return <SnowyOwlSVG className="w-11 h-11 shrink-0" />;
    if (type === 'slime') return <HogwartsSlimeSVG className="w-11 h-11 shrink-0" />;
    if (type === 'pig') return <RibbonPigSVG className="w-11 h-11 shrink-0" />;
    return <BlueSnailSVG className="w-11 h-11 shrink-0" />;
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    if (!newIgn.trim() || !fbUser) return;
    await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'members'), {
      ign: newIgn.trim(), level: Number(newLvl), job: newJob, rank: newRank,
      galleons: 0, dropClaimed: false, guidesCount: 0, isAdmin: newRank === 'dumbledore'
    });
    setNewIgn('');
    showToast(lang === 'kr' ? '길드원이 추가되었습니다!' : 'Member added!');
  };

  const handleChangeRank = async (memberId, rankId) => {
    if (!session.isAdmin || !fbUser) return;
    await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'members', memberId), { rank: rankId });
    showToast(lang === 'kr' ? '등급이 변경되었습니다!' : 'Rank updated!');
  };

  return (
    <div className="space-y-4">
      <MapleWindow title={t.ranksTitle} icon="🏰">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-[#B8D0EB]">{t.ranksDesc}</p>
          {session.isAdmin && (
            <form onSubmit={handleAddMember} className="flex flex-wrap gap-1.5">
              <input value={newIgn} onChange={(e) => setNewIgn(e.target.value)} placeholder="IGN" className="w-24 bg-[#091220] border border-[#2A4A73] px-2 py-1 text-xs text-white" />
              <input type="number" value={newLvl} onChange={(e) => setNewLvl(e.target.value)} className="w-14 bg-[#091220] border border-[#2A4A73] px-2 py-1 text-xs text-white" />
              <select value={newJob} onChange={(e) => setNewJob(e.target.value)} className="bg-[#091220] border border-[#2A4A73] px-2 py-1 text-xs text-white">
                {JOBS.map(j => <option key={j} value={j}>{j}</option>)}
              </select>
              <select value={newRank} onChange={(e) => setNewRank(e.target.value)} className="bg-[#091220] border border-[#2A4A73] px-2 py-1 text-xs text-white">
                {RANKS.map(r => <option key={r.id} value={r.id}>{lang === 'kr' ? r.kr : r.en}</option>)}
              </select>
              <MapleButton type="submit" variant="orange" className="px-2.5 py-1 text-xs">+ {t.addMember}</MapleButton>
            </form>
          )}
        </div>
      </MapleWindow>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {RANKS.map((r, idx) => {
          const rankMembers = members.filter(m => normalizeRankId(m.rank) === r.id);
          return (
            <MapleWindow
              key={r.id}
              title={`#${idx + 1} ${lang === 'kr' ? r.kr : r.en} (${lang === 'kr' ? r.roleKr : r.roleEn})`}
              icon="⭐"
              rightExtra={<span className="px-1.5 py-0.5 bg-[#091220] text-[#FFD54F] text-[10px] font-mono font-black">{rankMembers.length}</span>}
            >
              <div className="flex items-center gap-3 mb-3 pb-2.5 border-b border-[#2A4A73]">
                {renderMascot(r.mascot)}
                <p className="text-xs text-[#B8D0EB]">{lang === 'kr' ? r.descKr : r.descEn}</p>
              </div>
              <div className="space-y-1.5">
                {rankMembers.length === 0 ? (
                  <p className="text-xs text-[#7C9BC0] italic">{t.noData}</p>
                ) : (
                  rankMembers.map(m => (
                    <div key={m.id} className="flex items-center justify-between bg-[#091220] border border-[#2A4A73] px-3 py-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-xs text-white">{m.ign}</span>
                        <span className="text-[10px] px-1.5 py-0.5 bg-[#1A467A] text-[#FFD54F] font-mono font-bold">Lv.{m.level}</span>
                        <span className="text-[11px] text-[#9BB8D9]">{m.job}</span>
                      </div>
                      {session.isAdmin && (
                        <select value={normalizeRankId(m.rank)} onChange={(e) => handleChangeRank(m.id, e.target.value)} className="bg-[#112138] border border-[#3A7BD5] px-1.5 py-0.5 text-[11px] text-white">
                          {RANKS.map(opt => <option key={opt.id} value={opt.id}>{lang === 'kr' ? opt.kr : opt.en}</option>)}
                        </select>
                      )}
                    </div>
                  ))
                )}
              </div>
            </MapleWindow>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// TAB 4: GUIDES
// ============================================================================
function GuidesTab({ lang, t, session, fbUser, guides, currentMember, webhookUrl, showToast }) {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('training');
  const [content, setContent] = useState('');

  const filtered = guides.filter(g => {
    const matchCat = catFilter === 'all' || g.category === catFilter;
    const matchText = g.title.toLowerCase().includes(search.toLowerCase()) || g.content.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchText;
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim() || !fbUser) return;
    await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'guides'), {
      author: session.ign, category, title, content, date: new Date().toISOString().slice(0, 10)
    });
    if (currentMember) {
      await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'members', currentMember.id), {
        guidesCount: (currentMember.guidesCount || 0) + 1
      });
    }
    if (webhookUrl) {
      sendDiscordWebhook(webhookUrl, `📝 새 공략: ${title}`, `작성자: ${session.ign}\n\n${content.slice(0, 200)}`, 0x3b9ae1);
    }
    setTitle(''); setContent(''); setShowForm(false);
    showToast(lang === 'kr' ? '공략이 등록되었습니다!' : 'Guide published!');
  };

  return (
    <div className="space-y-4">
      <MapleWindow
        title={t.guidesTitle}
        icon="📝"
        rightExtra={
          <MapleButton variant="orange" onClick={() => setShowForm(!showForm)} className="px-2.5 py-0.5 text-[11px] flex items-center gap-1">
            <Plus className="w-3.5 h-3.5" /> {t.writeGuide}
          </MapleButton>
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: lang === 'kr' ? '전체' : 'All' },
              { id: 'training', label: lang === 'kr' ? '사냥터' : 'Training' },
              { id: 'skill', label: lang === 'kr' ? '스킬트리' : 'Skill Build' },
              { id: 'quest', label: lang === 'kr' ? '퀘스트' : 'Quests' },
              { id: 'meso', label: lang === 'kr' ? '메소 벌기' : 'Meso Tips' },
            ].map(c => (
              <button key={c.id} onClick={() => setCatFilter(c.id)} className={`px-2.5 py-1 text-xs font-extrabold border cursor-pointer ${catFilter === c.id ? 'bg-[#F2992E] border-black text-white' : 'bg-[#091220] border-[#2A4A73] text-[#B8D0EB]'}`}>
                {c.label}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#7C9BC0] absolute left-2.5 top-2" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t.searchGuides} className="bg-[#091220] border border-[#2A4A73] pl-8 pr-3 py-1 text-xs text-white" />
          </div>
        </div>
      </MapleWindow>

      {showForm && (
        <MapleWindow title={t.writeGuide} icon="✏️">
          <form onSubmit={handleSubmit} className="space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder={lang === 'kr' ? '공략 제목' : 'Guide Title'} className="sm:col-span-2 bg-[#091220] border-2 border-[#2A4A73] px-3 py-2 text-xs text-white" />
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="bg-[#091220] border-2 border-[#2A4A73] px-3 py-2 text-xs text-white">
                <option value="training">Training / 사냥터</option>
                <option value="skill">Skill Build / 스킬트리</option>
                <option value="quest">Quest / 퀘스트</option>
                <option value="meso">Meso / 메소 벌기</option>
              </select>
            </div>
            <textarea required rows={4} value={content} onChange={(e) => setContent(e.target.value)} placeholder={lang === 'kr' ? '유용한 팁과 공략을 작성해 주세요!' : 'Write your guide here...'} className="w-full bg-[#091220] border-2 border-[#2A4A73] px-3 py-2 text-xs text-white" />
            <div className="flex justify-end gap-2">
              <MapleButton variant="ghost" onClick={() => setShowForm(false)} className="px-3 py-1.5 text-xs">{t.cancel}</MapleButton>
              <MapleButton type="submit" variant="orange" className="px-4 py-1.5 text-xs">{t.save}</MapleButton>
            </div>
          </form>
        </MapleWindow>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map(g => (
          <MapleWindow key={g.id} title={g.title} icon="📖" rightExtra={<span className="text-[10px] font-mono text-[#FFD54F] uppercase">{g.category}</span>}>
            <p className="text-xs text-[#D7E6F7] leading-relaxed whitespace-pre-line">{g.content}</p>
            <div className="mt-3 pt-2 border-t border-[#2A4A73] flex justify-between text-[11px] text-[#7C9BC0]">
              <span className="font-bold text-[#FFD54F]">🪄 {g.author}</span>
              <span>{g.date}</span>
            </div>
          </MapleWindow>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// TAB 5: USED MARKET
// ============================================================================
function MarketTab({ lang, t, session, fbUser, market, webhookUrl, showToast }) {
  const [showForm, setShowForm] = useState(false);
  const [type, setType] = useState('sell');
  const [item, setItem] = useState('');
  const [price, setPrice] = useState('');
  const [desc, setDesc] = useState('');

  const handlePost = async (e) => {
    e.preventDefault();
    if (!item.trim() || !fbUser) return;
    await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'market'), {
      type, item, price: type === 'share' ? '0' : price, desc,
      seller: session.ign, status: 'available', date: new Date().toISOString().slice(0, 10)
    });
    if (webhookUrl) {
      sendDiscordWebhook(webhookUrl, `🪙 당근마켓 [${type.toUpperCase()}] ${item}`, `작성자: ${session.ign}\n가격: ${type === 'share' ? '무료 나눔' : price + ' Mesos'}\n설명: ${desc}`, 0x5cb85c);
    }
    setItem(''); setPrice(''); setDesc(''); setShowForm(false);
    showToast(lang === 'kr' ? '당근마켓에 매물이 등록되었습니다!' : 'Listing posted!');
  };

  const toggleStatus = async (mk) => {
    if (!fbUser || (mk.seller !== session.ign && !session.isAdmin)) return;
    await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'market', mk.id), {
      status: mk.status === 'available' ? 'completed' : 'available'
    });
  };

  return (
    <div className="space-y-4">
      <MapleWindow
        title={t.marketTitle}
        icon="🪙"
        rightExtra={
          <MapleButton variant="orange" onClick={() => setShowForm(!showForm)} className="px-2.5 py-0.5 text-[11px] flex items-center gap-1">
            <Plus className="w-3.5 h-3.5" /> {t.postMarket}
          </MapleButton>
        }
      >
        <p className="text-xs text-[#9BB8D9]">
          {lang === 'kr' ? '길드원끼리 자유롭게 아이템을 사고팔고 나누는 공간입니다.' : 'Buy, sell, or share items freely with guildmates.'}
        </p>
      </MapleWindow>

      {showForm && (
        <MapleWindow title={t.postMarket} icon="🥕">
          <form onSubmit={handlePost} className="space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <select value={type} onChange={(e) => setType(e.target.value)} className="bg-[#091220] border-2 border-[#2A4A73] px-3 py-2 text-xs text-white">
                <option value="sell">{t.sell} (Sell)</option>
                <option value="buy">{t.buy} (Buy)</option>
                <option value="share">{t.share} (Free)</option>
              </select>
              <input required value={item} onChange={(e) => setItem(e.target.value)} placeholder={lang === 'kr' ? '아이템 이름' : 'Item Name'} className="bg-[#091220] border-2 border-[#2A4A73] px-3 py-2 text-xs text-white" />
              <input disabled={type === 'share'} value={type === 'share' ? t.freeShare : price} onChange={(e) => setPrice(e.target.value)} placeholder={t.priceMeso} className="bg-[#091220] border-2 border-[#2A4A73] px-3 py-2 text-xs text-white disabled:opacity-50" />
            </div>
            <input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder={lang === 'kr' ? '옵션 및 거래 설명' : 'Stats / Description'} className="w-full bg-[#091220] border-2 border-[#2A4A73] px-3 py-2 text-xs text-white" />
            <div className="flex justify-end gap-2">
              <MapleButton variant="ghost" onClick={() => setShowForm(false)} className="px-3 py-1.5 text-xs">{t.cancel}</MapleButton>
              <MapleButton type="submit" variant="orange" className="px-4 py-1.5 text-xs">{t.save}</MapleButton>
            </div>
          </form>
        </MapleWindow>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {market.map(mk => {
          const isDone = mk.status === 'completed';
          const tagBg = mk.type === 'sell' ? 'bg-[#F2992E] text-[#08111F]' : mk.type === 'buy' ? 'bg-[#3B9AE1] text-white' : 'bg-[#5CB85C] text-[#08111F]';
          return (
            <MapleWindow
              key={mk.id}
              title={mk.item}
              icon={mk.type === 'share' ? '🎁' : '🪙'}
              className={isDone ? 'opacity-55' : ''}
              rightExtra={
                <span className={`px-1.5 py-0.5 text-[10px] font-black ${tagBg}`}>
                  {mk.type === 'sell' ? t.sell : mk.type === 'buy' ? t.buy : t.share}
                </span>
              }
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-black text-[#FFD54F]">
                  {mk.type === 'share' ? `🎁 ${t.freeShare}` : `🪙 ${mk.price} Mesos`}
                </span>
                <button onClick={() => toggleStatus(mk)} className={`px-2 py-0.5 text-[10px] font-black cursor-pointer ${isDone ? 'bg-[#1B3354] text-[#9BB8D9]' : 'bg-[#5CB85C] text-[#08111F]'}`}>
                  {isDone ? t.completed : t.available}
                </button>
              </div>
              <p className="text-xs text-[#D7E6F7] mb-3">{mk.desc}</p>
              <div className="pt-2 border-t border-[#2A4A73] flex justify-between text-[11px] text-[#7C9BC0]">
                <span className="font-bold text-white">🪄 {mk.seller}</span>
                <span>{mk.date}</span>
              </div>
            </MapleWindow>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// MODALS
// ============================================================================
function ProfileModal({ t, initialIgn, initialLevel, initialJob, onSave, onClose }) {
  const [ign, setIgn] = useState(initialIgn);
  const [level, setLevel] = useState(initialLevel);
  const [job, setJob] = useState(initialJob);
  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <MapleWindow title={t.editProfile} icon="🧙">
          <div className="space-y-3">
            <input value={ign} onChange={(e) => setIgn(e.target.value)} placeholder="IGN" className="w-full bg-[#091220] border-2 border-[#2A4A73] px-3 py-2 text-xs text-white" />
            <input type="number" min="1" max="200" value={level} onChange={(e) => setLevel(e.target.value)} className="w-full bg-[#091220] border-2 border-[#2A4A73] px-3 py-2 text-xs text-white" />
            <select value={job} onChange={(e) => setJob(e.target.value)} className="w-full bg-[#091220] border-2 border-[#2A4A73] px-3 py-2 text-xs text-white">
              {JOBS.map(j => <option key={j} value={j}>{j}</option>)}
            </select>
            <div className="flex justify-end gap-2 pt-1">
              <MapleButton variant="ghost" onClick={onClose} className="px-3 py-1.5 text-xs">{t.cancel}</MapleButton>
              <MapleButton variant="orange" onClick={() => onSave(ign, level, job)} className="px-4 py-1.5 text-xs">{t.save}</MapleButton>
            </div>
          </div>
        </MapleWindow>
      </div>
    </div>
  );
}

function WebhookModal({ t, lang, settings, onSave, onClose }) {
  const [wh, setWh] = useState(settings.webhooks || { drops: '', drip: '', guides: '', market: '' });
  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <MapleWindow title={t.webhookSettings} icon="🔗">
          <p className="text-xs text-[#9BB8D9] mb-3">
            {lang === 'kr'
              ? '각 디스코드 채널의 웹훅 URL을 입력하면 웹사이트 글 작성 시 디스코드로 실시간 자동 전송됩니다.'
              : 'Paste Discord Channel Webhook URLs to auto-sync posts live to your Discord channels.'}
          </p>
          <div className="space-y-2.5 mb-4">
            {[
              { key: 'drops', label: '🪎║드랍자랑-drops Webhook URL' },
              { key: 'drip', label: '🧥║코디자랑-drip Webhook URL' },
              { key: 'guides', label: '📝║팁-공략-guides Webhook URL' },
              { key: 'market', label: '🪙║당근마켓-market Webhook URL' },
            ].map(item => (
              <div key={item.key}>
                <label className="text-xs font-bold text-[#CFE2F7]">{item.label}</label>
                <input value={wh[item.key] || ''} onChange={(e) => setWh({ ...wh, [item.key]: e.target.value })} placeholder="https://discord.com/api/webhooks/..." className="w-full mt-1 bg-[#091220] border-2 border-[#2A4A73] px-2.5 py-1.5 text-xs text-white" />
              </div>
            ))}
          </div>
          <div className="flex justify-end gap-2">
            <MapleButton variant="ghost" onClick={onClose} className="px-3 py-1.5 text-xs">{t.cancel}</MapleButton>
            <MapleButton variant="discord" onClick={() => onSave(wh)} className="px-4 py-1.5 text-xs">{t.save}</MapleButton>
          </div>
        </MapleWindow>
      </div>
    </div>
  );
}
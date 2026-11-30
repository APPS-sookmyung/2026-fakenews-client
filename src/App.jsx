import { useEffect, useMemo, useRef, useState } from 'react'
import { BarChart3, Bell, Bookmark, ChevronDown, ChevronRight, Clock3, FileText, Globe2, Hash, Heart, Home, Image, LogOut, Menu, MessageCircle, MoreHorizontal, Paperclip, PlusCircle, RefreshCw, Search, Send, Settings, User, Users, Video, X } from 'lucide-react'
import './App.css'
import PostCreatePage from './pages/PostCreatePage.jsx'
import PostDetailPage from './pages/PostDetailPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import SignupPage from './pages/SignupPage.jsx'
import { createPost, selectFeed, updateOwnPost, addComment, togglePost, emptyDraft } from './lib/posts.js'
import ProfilePage from './pages/ProfilePage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import SettingsPage from './pages/SettingsPage.jsx'
import { loadPreferences } from './lib/preferences.js'
import NotificationsPage from './pages/NotificationsPage.jsx'
import { starterNotifications } from './content/notifications.js'
import ScenarioSelectPage from './pages/ScenarioSelectPage.jsx'
import SimulationSettingsPage from './pages/SimulationSettingsPage.jsx'

const currentPage = () => window.location.hash.startsWith('#/posts/') && window.location.hash !== '#/posts/new' ? 'detail' : ({ '#/login': 'login', '#/signup': 'signup', '#/posts/new': 'create', '#/profile': 'profile', '#/notifications': 'notifications', '#/dashboard': 'dashboard', '#/settings': 'settings', '#/scenario': 'scenario', '#/simulation-settings': 'simulation-settings' }[window.location.hash] || 'home')

const starterPosts = [
  { id: 1, author: '김기자', role: '기자', tone: 'blue', time: '34분 전', avatar: 'blue', content: '[단독] 김도현 대선 후보가 비공개 간담회에서 “청년 지원금은 대폭 줄여야 한다”고 발언한 영상이 공개됐습니다.\n해당 후보는 그동안 청년 복지 확대를 주요 공약으로 내세워 온 만큼, 발언을 둘러싼 논란이 커질 것으로 보입니다.', media: true, comments: 13, reposts: 30, likes: 224 },
  { id: 2, author: '이송이', role: '일반 사용자', tone: 'green', time: '12분 전', avatar: 'green', content: '청년 표 달라고 할 땐 지원 늘린다더니 뒤에서는 “지원금 줄여야 한다”고 하네ㅋㅋ\n이게 진짜 본심이냐?', comments: 4, reposts: 5, likes: 2 },
  { id: 3, author: '박민준', role: '일반 사용자', tone: 'gray', time: '8분 전', avatar: 'gray', content: '영상의 전체 맥락도 함께 확인해 봐야 할 것 같습니다. 짧게 편집된 부분만으로 판단하기에는 이르지 않을까요?', comments: 8, reposts: 3, likes: 17 },
  { id: 4, author: '정하늘', role: '일반 사용자', tone: 'green', time: '5분 전', avatar: 'green', content: '', comments: 0, reposts: 0, likes: 0, empty: true },
  { id: 5, author: '눈송이', role: '인플루언서', tone: 'blue', time: '3분 전', avatar: 'blue', content: '', comments: 0, reposts: 0, likes: 0, empty: true },
  { id: 6, author: '최송이', role: '일반 사용자', tone: 'gray', time: '1분 전', avatar: 'gray', content: '', comments: 0, reposts: 0, likes: 0, empty: true },
].map((post, index) => ({ ...post, createdAt: Date.now() - [34, 12, 8, 5, 3, 1][index] * 60000, followed: [1, 3].includes(post.id), commentList: Array.from({ length: post.comments }, (_, i) => ({ id: `sample-${post.id}-${i}`, author: ['이송이', '박민준', '눈송이'][i % 3], content: ['출처와 전체 맥락을 함께 확인해 봐야겠네요.', '다른 자료도 함께 살펴보겠습니다.', '다양한 의견을 듣고 싶습니다.'][i % 3], time: '조금 전' })), liked: false, reposted: false, bookmarked: false }))

const nav = [[Home, '홈'], [Bell, '알림'], [MessageCircle, '채팅'], [User, '프로필'], [BarChart3, '대시보드'], [Settings, '설정']]

function Avatar({ tone = 'blue', small = false }) {
  const colors = { blue: 'bg-blue-200 text-blue-500', green: 'bg-green-200 text-green-600', gray: 'bg-slate-200 text-slate-600', dark: 'bg-slate-200 text-slate-900' }
  return <div className={`${small ? 'size-8' : 'size-10'} ${colors[tone]} grid shrink-0 place-items-center rounded-full`}><User className="size-3/5" fill="currentColor" /></div>
}

function Logo() {
  return <div className="flex items-center gap-2.5 font-bold leading-[1.05]"><div className="relative size-11 rounded-full border border-slate-400">{[0, 60, 120].map((d) => <span key={d} className="absolute left-1/2 top-1/2 h-px w-10 bg-slate-700" style={{ transform: `translate(-50%,-50%) rotate(${d}deg)` }} />)}<span className="absolute inset-[9px] rounded-full border border-slate-500" /></div><span>FakeNews<br />Simulator</span></div>
}

function Header({ query, setQuery, profile, onProfile, onNotifications, onLogin, unread }) {
  const [accountOpen, setAccountOpen] = useState(false)
  return <header className="sticky top-0 z-30 flex h-[78px] items-center border-b border-slate-200 bg-white px-4 sm:px-7"><div className="hidden w-[208px] sm:block"><Logo /></div><button aria-label="메뉴" className="mr-3 rounded-lg p-2 hover:bg-slate-100"><Menu /></button><label className="flex h-11 max-w-[560px] flex-1 items-center gap-3 rounded-2xl border border-slate-300 px-4 focus-within:border-slate-500"><Search className="size-5 text-slate-400" /><input value={query} onChange={(e) => setQuery(e.target.value)} className="w-full bg-transparent text-sm outline-none" placeholder="검색어를 입력하세요" />{query && <button onClick={() => setQuery('')} aria-label="검색어 지우기"><X className="size-4" /></button>}</label><div className="relative ml-auto flex items-center gap-2 pl-4"><button onClick={onNotifications} aria-label={`알림, 읽지 않은 알림 ${unread}개`} className="relative rounded-xl p-2 hover:bg-slate-100"><Bell className="size-6" />{unread > 0 && <b className="absolute -right-0.5 -top-0.5 grid min-w-4 place-items-center rounded-full bg-black px-1 text-[10px] text-white">{unread}</b>}</button><button onClick={() => setAccountOpen((open) => !open)} aria-expanded={accountOpen} className="flex items-center gap-3 rounded-xl p-1.5 hover:bg-slate-100"><Avatar tone="dark" /><span className="hidden text-left text-xs md:block"><b className="block max-w-28 truncate text-sm">{profile.name}</b><span className="text-slate-500">일반 사용자</span></span><ChevronDown className={`hidden size-4 text-slate-400 transition-transform md:block ${accountOpen ? 'rotate-180' : ''}`} /></button>{accountOpen && <div className="absolute right-0 top-14 w-48 rounded-xl border border-slate-200 bg-white p-2 text-sm shadow-lg"><button onClick={() => { onProfile(); setAccountOpen(false) }} className="w-full rounded-lg px-3 py-2 text-left hover:bg-slate-100">내 프로필</button><button className="w-full rounded-lg px-3 py-2 text-left hover:bg-slate-100">역할 변경</button><button onClick={() => { onLogin(); setAccountOpen(false) }} className="w-full rounded-lg px-3 py-2 text-left text-red-600 hover:bg-red-50">로그인 화면</button></div>}</div></header>
}

function Sidebar({ page, navigate, unread }) {
  return <aside className="sticky top-[78px] hidden h-[calc(100vh-78px)] w-[218px] shrink-0 flex-col border-r border-slate-200 bg-white px-4 py-5 lg:flex"><nav className="space-y-2">{nav.map(([Icon, label]) => <button key={label} onClick={() => { if (label === '홈') navigate('home'); if (label === '프로필') navigate('profile'); if (label === '알림') navigate('notifications'); if (label === '대시보드') navigate('dashboard'); if (label === '설정') navigate('settings') }} className={`flex w-full items-center gap-5 rounded-lg px-4 py-3 text-sm ${({ home: '홈', profile: '프로필', notifications: '알림', dashboard: '대시보드', settings: '설정' }[page] === label) ? 'bg-slate-200 font-semibold' : 'hover:bg-slate-100'}`}><Icon className="size-5" />{label}{label === '알림' && unread > 0 && <b className="ml-auto grid min-w-5 place-items-center rounded-full bg-black px-1 text-xs text-white">{unread}</b>}</button>)}</nav><div className="mt-auto rounded-2xl border border-slate-300 p-4 text-xs"><p className="mb-2 text-slate-500">현재 역할</p><div className="mb-4 flex items-center gap-2"><Avatar tone="dark" small /><b className="text-sm">일반 사용자</b></div><p className="mb-4 leading-relaxed">피드를 탐색하고<br />게시글에 반응하며<br />정보 확산에 영향을 미칩니다</p><button className="w-full rounded-xl border border-slate-300 py-2.5 font-semibold">역할 변경</button></div><button onClick={() => navigate('login')} className="mt-3 flex items-center justify-center gap-3 rounded-xl bg-black py-3 text-sm text-white"><LogOut className="size-5" />로그인 화면</button></aside>
}

function Simulation() {
  return <section className="rounded-2xl border border-slate-300 bg-white px-5 py-5 sm:px-7"><div className="mb-4 flex items-center gap-3 text-sm"><span className="size-3 rounded-full bg-green-500" /><b className="font-medium text-green-600">SIMULATION RUNNING</b><span className="text-slate-400">· 12 : 23</span></div><div className="grid grid-cols-2 gap-4 sm:grid-cols-4"><div><p className="text-sm">진행 상황</p><p className="text-xl">STEP 12 / 30</p><div className="mt-2 h-2 rounded bg-slate-200"><div className="h-full w-[44%] rounded bg-green-500" /></div></div>{[[FileText, '게시글 수', '328'], [RefreshCw, '리포스트 수', '821'], [Users, '활성 에이전트', '20']].map(([Icon, label, value]) => <div key={label} className="border-l border-slate-200 text-center"><Icon className="mx-auto mb-1 size-5" /><p className="text-xs">{label}</p><b className="text-lg font-medium">{value}</b></div>)}</div></section>
}

function Composer({ onSubmit, onCreate, draft, setDraft }) {
  const text = draft.content
  const publicity = draft.visibility
  const file = draft.attachments.length ? { name: draft.attachments.map((item) => item.name).join(', ') } : null
  const fileRef = useRef(null)
  const setText = (value) => setDraft((previous) => ({ ...previous, content: (typeof value === 'function' ? value(previous.content) : value).slice(0, 500) }))
  const setPublicity = (value) => setDraft((previous) => ({ ...previous, visibility: value(previous.visibility) }))
  const setFile = (value) => setDraft((previous) => ({ ...previous, attachments: value ? [{ id: crypto.randomUUID(), name: value.name, type: value.type }] : [] }))
  const submit = () => { onSubmit(draft) }
  return <section className="rounded-2xl border border-slate-300 bg-white p-5"><div className="flex gap-4"><Avatar tone="dark" /><textarea value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => (e.ctrlKey || e.metaKey) && e.key === 'Enter' && submit()} rows="2" maxLength="500" placeholder="무슨 일이 있었나요?" className="min-h-16 w-full resize-none bg-transparent pt-2 outline-none placeholder:text-slate-400" /></div>{file && <div className="ml-14 mt-2 flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-xs"><Paperclip className="size-4" /><span className="truncate">{file.name}</span><button className="ml-auto" onClick={() => setFile(null)}><X className="size-4" /></button></div>}<div className="mt-3 flex items-center gap-1 pl-12 text-slate-500"><input ref={fileRef} type="file" accept="image/*,video/*" className="hidden" onChange={(e) => { setFile(e.target.files?.[0] || null); e.target.value = '' }} /><button onClick={() => fileRef.current?.click()} className="icon-button"><Image /></button><button onClick={() => fileRef.current?.click()} className="icon-button"><Video /></button><button onClick={() => setText((v) => `${v}${v ? ' ' : ''}#`)} className="icon-button"><Hash /></button><button onClick={() => setText((v) => `${v}${v ? '\n' : ''}📊 투표: `)} className="icon-button"><BarChart3 /></button><div className="ml-auto flex flex-wrap gap-2"><button onClick={onCreate} className="rounded-lg border border-slate-300 px-3 py-2 text-xs">상세 작성</button><button onClick={() => setPublicity((v) => v === '전체 공개' ? '팔로워 공개' : '전체 공개')} className="hidden items-center gap-1 rounded-lg border border-slate-300 px-3 py-2 text-xs sm:flex"><Globe2 className="size-4" />{publicity}<ChevronDown className="size-3" /></button><button onClick={submit} disabled={!text.trim()} className="flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-sm text-white disabled:opacity-40"><Send className="size-4" />게시하기</button></div></div></section>
}

function NewsMedia() {
  return <div className="news-media mt-4 overflow-hidden rounded-sm text-white"><div className="relative flex h-full items-center justify-center bg-[radial-gradient(circle_at_75%_30%,#5fd4d0_0,#2fa7a8_34%,#177d87_100%)]"><div className="absolute inset-0 opacity-20 [background-image:linear-gradient(25deg,transparent_45%,white_46%,transparent_48%)] [background-size:70px_70px]" /><div className="relative -translate-y-4 text-center"><p className="skew-x-[-8deg] bg-red-600 px-6 py-2 text-3xl font-black italic shadow-lg">BREAKING</p><p className="mt-2 text-4xl font-black text-slate-900">NEWS</p></div><div className="absolute bottom-0 inset-x-0 bg-slate-900/90 px-5 py-3 text-center text-xs font-bold tracking-[.25em]">SPECIAL REPORT · LIVE UPDATE</div></div></div>
}

function Post({ post, toggle, onOpen, onEdit, onDelete, onFollow }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return <article className="rounded-2xl border border-slate-300 bg-white p-5 sm:p-7"><div className="flex gap-4"><Avatar tone={post.avatar} /><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><b className="text-lg">{post.author}</b>{!post.isOwn && <button onClick={() => onFollow(post.id)} aria-pressed={!!post.followed} className="text-xs text-blue-600">{post.followed ? '팔로잉' : '팔로우'}</button>}<span className={`role role-${post.tone}`}>{post.role}</span><span className="text-xs text-slate-400">· {post.time}</span><button aria-pressed={post.bookmarked} aria-label={`${post.author} 북마크`} onClick={() => toggle(post.id, 'bookmarked')} className={`ml-auto ${post.bookmarked ? 'text-blue-600' : 'text-slate-600'}`}><Bookmark className="size-6" fill={post.bookmarked ? 'currentColor' : 'none'} /></button>{post.isOwn && <div className="relative"><button aria-label={`${post.author} 더 보기`} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}><MoreHorizontal /></button>{menuOpen && <div className="absolute right-0 z-10 w-28 rounded-lg border bg-white p-1 shadow-lg"><button className="w-full p-2 text-left text-sm" onClick={() => { setMenuOpen(false); onEdit(post) }}>수정</button><button className="w-full p-2 text-left text-sm text-red-600" onClick={() => { setMenuOpen(false); onDelete(post.id) }}>삭제</button></div>}</div>}</div><button type="button" onClick={() => onOpen(post.id)} className="block w-full text-left" aria-label={`${post.author} 게시글 상세 보기`}><p className={`${post.empty ? 'min-h-16' : 'mt-3'} whitespace-pre-line text-[15px] leading-[1.45]`}>{post.content}</p></button>{post.edited && <span className="text-xs text-slate-400">수정됨</span>}{post.postType && <p className="mt-2 text-xs text-slate-500">{post.postType} · {post.visibility}</p>}{post.hashtags?.length > 0 && <p className="mt-2 text-sm text-blue-600">{post.hashtags.map((tag) => `#${tag}`).join(' ')}</p>}{post.attachment && <p className="mt-3 rounded-lg bg-slate-100 p-3 text-xs">📎 {post.attachment}</p>}{post.media && <NewsMedia />}<div className="mt-5 flex max-w-[560px] items-center justify-between text-slate-700"><button onClick={() => onOpen(post.id)} className="action" aria-label={`${post.author} 댓글 ${post.comments}`}><MessageCircle /><span>{post.comments}</span></button><button onClick={() => toggle(post.id, 'reposted')} className={`action ${post.reposted ? 'text-green-600' : ''}`} aria-pressed={post.reposted} aria-label={`${post.author} 리포스트 ${post.reposts}`}><RefreshCw /><span>{post.reposts}</span></button><button onClick={() => toggle(post.id, 'liked')} className={`action ${post.liked ? 'text-red-500' : ''}`} aria-pressed={post.liked} aria-label={`${post.author} 좋아요 ${post.likes}`}><Heart fill={post.liked ? 'currentColor' : 'none'} /><span>{post.likes}</span></button><button className="action" aria-label={`${post.author} 반응 추가`}><PlusCircle /></button></div></div></div></article>
}

function Panel({ title, meta, expanded, onArrow, children, extra }) { return <section className="rounded-2xl border border-slate-300 bg-white p-4"><div className="mb-2 flex items-center border-b border-slate-200 pb-2"><b className="text-sm">{title}</b>{meta ? <span className="ml-auto text-[9px] text-slate-400">{meta}</span> : <button onClick={onArrow} aria-label={`${title} ${expanded ? '접기' : '더 보기'}`} className="ml-auto rounded-md p-1 hover:bg-slate-100"><ChevronRight className={`size-4 transition-transform ${expanded ? 'rotate-90' : ''}`} /></button>}</div>{children}{expanded && <div className="mt-2 border-t border-slate-100 pt-2 text-[10px] text-slate-500">{extra}</div>}</section> }
function RightPanel({ onSearch, notifications, onNotifications }) {
  const trends = [['청년 지원금', '120 posts'], ['공약', '102 posts'], ['김도현', '72 posts'], ['대선후보', '15 posts']]
  const [expanded, setExpanded] = useState({})
  const flip = (key) => setExpanded((value) => ({ ...value, [key]: !value[key] }))
  return <aside className="hidden w-[230px] shrink-0 space-y-3 xl:block"><Panel title="실시간 현황" meta="(Step 12 기준)">{[[FileText, '전체 게시글 수', '328'], [RefreshCw, '전체 리포스트 수', '821'], [Users, '활성 에이전트 수', '20'], [Clock3, '현재 시간', '00 : 12 : 23']].map(([Icon, l, v]) => <div className="flex items-center gap-2 py-1.5 text-xs" key={l}><Icon className="size-5" />{l}<b className="ml-auto">{v}</b></div>)}</Panel><Panel title="현재 영향력 순위" expanded={expanded.rank} onArrow={() => flip('rank')} extra="전체 순위 화면은 추후 라우터 연결 시 이동할 수 있습니다.">{[['김기자', '12,540'], ['눈송이', '9,880'], ['최송이', '7,940']].map((x, i) => <button onClick={() => onSearch(x[0])} className="flex w-full items-center gap-2 rounded-lg py-2 text-xs hover:bg-slate-50" key={x[0]}><b>{i + 1}</b><Avatar small /><b>{x[0]}</b><span className="ml-auto text-slate-400">{x[1]}</span></button>)}</Panel><Panel title="실시간 트렌드" expanded={expanded.trend} onArrow={() => flip('trend')} extra="검색어를 누르면 해당 키워드가 포함된 피드만 표시됩니다.">{trends.map(([l, v]) => <button onClick={() => onSearch(l)} key={l} className="flex w-full rounded-lg py-1.5 text-xs hover:bg-slate-50"><span>{l}</span><span className="ml-auto text-slate-400">{v}</span></button>)}</Panel><Panel title="최근 알림" onArrow={onNotifications}>{notifications.slice(0, 3).map((item) => <button onClick={onNotifications} key={item.id} className="flex w-full items-start gap-2 border-b border-slate-100 py-3 text-left last:border-0 hover:bg-slate-50"><Bell className="size-4 shrink-0 text-slate-500" /><p className="text-[11px] leading-relaxed text-slate-600">{item.actor}{item.message}</p>{!item.read && <span className="mt-1 size-1.5 shrink-0 rounded-full bg-green-500" />}</button>)}</Panel></aside>
}

function DeletePostDialog({ onCancel, onConfirm }) {
  const ref = useRef(null)
  useEffect(() => { ref.current.showModal() }, [])
  return <dialog ref={ref} onCancel={onCancel} aria-labelledby="delete-title" className="profile-dialog rounded-2xl border bg-white p-6">
    <h2 id="delete-title" className="text-lg font-bold">게시글을 삭제할까요?</h2>
    <p className="mt-3 text-sm text-slate-500">삭제한 게시글과 댓글은 복구할 수 없습니다.</p>
    <div className="mt-6 flex justify-end gap-3"><button autoFocus onClick={onCancel}>취소</button><button className="rounded-lg bg-red-600 px-4 py-2 text-white" onClick={onConfirm}>삭제</button></div>
  </dialog>
}

export default function App() {
  const [page, setPage] = useState(currentPage)
  const [scenario, setScenario] = useState(null)
  const [preferences, setPreferences] = useState(loadPreferences)
  const savePreferences = (next) => { setPreferences(next); localStorage.setItem('fakenews-preferences', JSON.stringify(next)); setDraft((previous) => ({ ...previous, visibility: next.visibility })) }
  const [selectedId, setSelectedId] = useState(() => window.location.hash.slice('#/posts/'.length))
  const [draft, setDraft] = useState(() => ({ ...emptyDraft(), visibility: preferences.visibility }))
  const [editDraft, setEditDraft] = useState(emptyDraft)
  const [editingId, setEditingId] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const [notifications, setNotifications] = useState(starterNotifications)
  const visibleNotifications = notifications.filter((item) => item.type === 'comment' ? preferences.comments : ['like', 'repost'].includes(item.type) ? preferences.reactions : preferences.simulation)
  const unread = visibleNotifications.filter((item) => !item.read).length
  const readNotification = (id) => setNotifications((items) => items.map((item) => item.id === id ? { ...item, read: true } : item))
  const readAllNotifications = () => setNotifications((items) => items.map((item) => ({ ...item, read: true })))
  const [profile, setProfile] = useState({ name: '김송이', bio: '다양한 시선으로 뉴스를 읽고, 함께 생각합니다.\n공유하기 전에 한 번 더 확인하는 습관을 만들어가는 중입니다.' })
  useEffect(() => {
    const sync = () => { setEditingId(null); setDeleteId(null); setPage(currentPage()); setSelectedId(window.location.hash.slice('#/posts/'.length)) }
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  const navigate = (next) => { setEditingId(null); setDeleteId(null); window.location.hash = next === 'create' ? '/posts/new' : next === 'home' ? '/' : `/${next}`; setPage(next.startsWith('posts/') ? 'detail' : next); setQuery(''); window.scrollTo(0, 0) }
  const saveProfile = (next) => { setProfile(next); setPosts((list) => list.map((post) => post.isOwn ? { ...post, author: next.name } : post)) }
  const [query, setQuery] = useState(''); const [tab, setTab] = useState('추천'); const [posts, setPosts] = useState(starterPosts)
  const filtered = useMemo(() => selectFeed(posts, tab, query), [posts, query, tab])
  const addPost = (draft) => {
    const post = createPost(draft, profile)
    if (!post) return false
    setPosts((list) => [post, ...list])
    setDraft({ ...emptyDraft(), visibility: preferences.visibility })
    setTab('최신')
    navigate('home')
    return true
  }
  const toggle = (id, key) => setPosts((list) => togglePost(list, id, key))
  const follow = (id) => setPosts((list) => {
    const author = list.find((post) => post.id === id)?.author
    const next = !list.find((post) => post.id === id)?.followed
    return list.map((post) => post.author === author ? { ...post, followed: next } : post)
  })
  const openPost = (id) => { setSelectedId(String(id)); navigate(`posts/${id}`) }
  const editPost = (post) => {
    setEditingId(post.id)
    setEditDraft({ content: post.content, postType: post.postType || '일반 사용자 글', visibility: post.visibility || '전체 공개', hashtags: [...(post.hashtags || [])], attachments: (post.attachments || []).map((item) => ({ ...item })) })
  }
  const saveEdit = (next) => {
    if (!next.content.trim() || next.content.trim().length > 500) return false
    setPosts((list) => updateOwnPost(list, editingId, next))
    setEditingId(null)
    return true
  }
  const renderPost = (post) => <Post key={post.id} post={post} toggle={toggle} onOpen={openPost} onEdit={editPost} onDelete={setDeleteId} onFollow={follow} />
  const selectedPost = posts.find((post) => String(post.id) === selectedId)
  if (page === 'login') return <LoginPage onSignup={() => navigate('signup')} onHome={() => navigate('home')} />
  if (page === 'signup') return <SignupPage onLogin={() => navigate('login')} onHome={() => navigate('home')} />
  if (page === 'scenario') return <ScenarioSelectPage logo={<Logo />} scenario={scenario} onBack={() => navigate('login')} onNext={(id) => { setScenario(id); navigate('simulation-settings')}} />
  if (page === 'simulation-settings') return <SimulationSettingsPage logo={<Logo />} scenario={scenario} onBack={() => navigate('scenario')} onStart={() => navigate('home')} />
  return <div className="min-h-screen bg-slate-100"><Header query={query} setQuery={setQuery} profile={profile} onProfile={() => navigate('profile')} onNotifications={() => navigate('notifications')} onLogin={() => navigate('login')} unread={unread} /><div className="mx-auto flex max-w-[1400px]"><Sidebar page={page} navigate={navigate} unread={unread} /><main className="min-w-0 flex-1 p-3 sm:p-4"><div className="mx-auto flex max-w-[1090px] items-start gap-3"><div className="min-w-0 flex-1 space-y-4"><nav className="flex flex-wrap gap-2 lg:hidden" aria-label="페이지 이동">{[['home', '홈'], ['notifications', '알림'], ['profile', '프로필'], ['dashboard', '대시보드'], ['settings', '설정']].map(([key, label]) => <button key={key} onClick={() => navigate(key)} aria-current={page === key ? 'page' : undefined} className={`rounded-xl px-4 py-2 text-sm ${page === key ? 'bg-black text-white' : 'bg-white text-slate-600'}`}>{label}</button>)}</nav>{editingId !== null ? <PostCreatePage profile={profile} draft={editDraft} setDraft={setEditDraft} editing onSubmit={saveEdit} onHome={() => setEditingId(null)} /> : page === 'detail' ? <PostDetailPage key={selectedId} post={selectedPost} profile={profile} renderPost={renderPost} onHome={() => navigate('home')} onComment={(content) => setPosts((list) => addComment(list, selectedPost.id, content, profile.name))} /> : page === 'create' ? <PostCreatePage profile={profile} draft={draft} setDraft={setDraft} onSubmit={addPost} onHome={() => navigate('home')} /> : page === 'notifications' ? <NotificationsPage notifications={visibleNotifications} query={query} onRead={readNotification} onReadAll={readAllNotifications} onHome={() => navigate('home')} /> : page === 'dashboard' ? <DashboardPage posts={posts} profile={profile} onOpen={openPost} onProfile={() => navigate('profile')} /> : page === 'settings' ? <SettingsPage profile={profile} onSaveProfile={saveProfile} onProfile={() => navigate('profile')} preferences={preferences} onSavePreferences={savePreferences} /> : page === 'profile' ? <ProfilePage profile={profile} onSave={saveProfile} posts={posts} query={query} onHome={() => navigate('home')} renderPost={renderPost} /> : <><Simulation /><Composer draft={draft} setDraft={setDraft} onSubmit={addPost} onCreate={() => navigate('create')} /><div className="flex h-11 items-end gap-4 px-2 sm:gap-8 sm:px-4">{['추천', '최신', '팔로잉', '인기'].map((item) => <button key={item} onClick={() => setTab(item)} className={`h-full border-b-2 px-2 text-lg ${tab === item ? 'border-black font-bold' : 'border-transparent text-slate-400'}`}>{item}</button>)}</div>{filtered.length ? filtered.map(renderPost) : <div className="rounded-2xl border bg-white p-16 text-center text-slate-400">{tab === '팔로잉' && !query ? '팔로우한 작성자의 게시글이 없습니다. 다른 탭에서 작성자를 팔로우해 보세요.' : '검색 결과가 없습니다.'}</div>}</>}</div><RightPanel onSearch={(value) => { navigate('home'); setQuery(value) }} notifications={visibleNotifications} onNotifications={() => navigate('notifications')} /></div></main></div>{deleteId !== null && <DeletePostDialog onCancel={() => setDeleteId(null)} onConfirm={() => {
    setPosts((list) => list.filter((post) => post.id !== deleteId || !post.isOwn))
    setDeleteId(null)
    if (page === 'detail' && String(deleteId) === selectedId) navigate('home')
  }} />}</div>
}

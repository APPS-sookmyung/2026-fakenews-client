import SimulationHeader from "../components/SimulationHeader";
import { useState } from "react";
import { User, Users, Newspaper, Megaphone, GraduationCap, Video, Eye, CheckCircle, Circle, ArrowLeft, Play, ClipboardList, FileText } from 'lucide-react'

const roles = [
  { id: 'user', title: '일반 사용자', icon: User, description: '게시글 탐색 및 정보 공유' },
  { id: 'reporter', title: '기자', icon: Newspaper, description: '뉴스 작성 및 정보 전달' },
  { id: 'influencer', title: '인플루언서', icon: Megaphone, description: '정보 공유 및 여론 형성' },
  { id: 'expert', title: '전문가 계정', icon: GraduationCap, description: '전문 지식 전달 및 정보 검증' },
  { id: 'youtuber', title: '렉카 유튜버', icon: Video, description: '자극적인 정보 재구성' },
  { id: 'observer', title: '운영자 / 관찰자', icon: Eye, description: '시뮬레이션 관찰 및 관리' }
]

const agentFields = [
    { key: 'personality', title: '에이전트 성격', description: '정보를 접했을 때 나타나는 기본적인 반응 성향', options: ['의심형', '중립형', '신뢰형'] },
    { key: 'politics', title: '정치 성향', description: '정치 및 사회적 이슈에 대한 관점', options: ['진보', '중도', '보수'] },
    { key: 'trust', title: '정보 신뢰도', description: '다른 사용자가 전달한 정보를 신뢰하는 정도', options: ['낮음', '보통', '높음'] },
    { key: 'sharing', title: '정보 공유 성향', description: '접한 정보를 다른 사용자에게 공유하려는 정도', options: ['낮음', '보통', '높음'] },
    { key: 'following', title: '팔로우 관계', description: '에이전트 간 팔로우 관계를 구성하는 방식', options: ['무작위형', '균형형', '유사 성향 중심'] },
    { key: 'occupation', title: '직업 유형', description: '시뮬레이션에 참여할 에이전트의 직업 유형', options: ['일반 사용자', '기자', '인플루언서', '전문가', '렉카 유튜버'] }
]

const scenarioNames = {
    election: '선거 가짜뉴스',
    celebrity: '연예인 루머',
    'ai-image': 'AI 이미지 조작',
    social: '사회 이슈 관련 허위 정보',
    company: '기업 관련 악성 루머'
}

export default function SimulationSettingsPage({ logo, scenario, onBack, onStart }) {
    const [selectedRole, setSelectedRole] = useState(null)

    const [agentSettings, setAgentSettings] = useState({
        personality: '중립형',
        politics: '중도',
        trust: '보통',
        sharing: '보통',
        following: '무작위형',
        occupation: '일반 사용자'
    })

    const updateAgent = (key, value) => {
        setAgentSettings((previous) => ({ ...previous, [key]: value }))
    }

    return (
        <div className="min-h-screen bg-slate-100">
            <SimulationHeader logo={logo} />
            <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
                {/* 진행 단계 */}
                <div className="mb-8 flex items-center justify-center gap-3">
                    <div className="flex items-center gap-2">
                        <span className="grid size-7 place-items-center rounded-full bg-slate-200 text-xs text-slate-500">1</span>
                        <span className="text-sm text-slate-500">시나리오 선택</span>
                    </div>
                    <div className="h-px w-10 bg-slate-300 sm:w-20" />
                    <div className="flex items-center gap-2">
                        <span className="grid size-7 place-items-center rounded-full bg-black text-xs text-white">2</span>
                        <span className="text-sm font-semibold">시뮬레이션 설정</span>
                    </div>
                </div>

                {/*페이지 제목*/}
                <div className="px-1 py-2">
                    <p className="mb-1 text-xs tracking-widest text-slate-400">SIMULATION SETTINGS</p>
                    <h1 className="text-2xl font-bold">시뮬레이션 설정</h1>
                    <p className="mt-2 text-sm text-slate-500">시뮬레이션에서 활동할 역할과 에이전트 환경을 설정해주세요.</p>
                </div>

                {/* 선택한 시나리오 */}
                <section className="mt-4 flex items-center gap-3 rounded-2xl border border-slate-300 bg-white p-5">
                    <div className="grid size-10 place-items-center rounded-xl bg-slate-100">
                        <FileText className="size-5 text-slate-600"/>
                    </div>
                    <div>
                        <p className="text-xs text-slate-500">선택한 시나리오</p>
                        <h2 className="mt-1 text-sm font-semibold">{scenarioNames[scenario] || "선택한 시나리오 없음"}</h2>
                    </div>
                    <button type="button" onClick={onBack} className="ml-auto text-xs text-slate-500 hover:text-black">변경하기</button>
                </section>

                {/*유저 역할 선택*/}
                <section className="mt-6 rounded-2xl border border-slate-300 bg-white p-5 sm:p-6">
                    <div className="mb-4 flex items-center gap-3 border-b border-slate-200 pb-4">
                        <div className="grid size-9 place-items-center rounded-xl bg-slate-100">
                            <User className="size-4" />
                        </div>
                        <div>
                            <h2 className="text-sm font-semibold">유저 역할 선택</h2>
                            <p className="mt-1 text-xs text-slate-400">시뮬레이션에서 활동할 역할을 선택해주세요.</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {roles.map((role) => {
                            const Icon = role.icon
                            const isSelected = selectedRole === role.id
                            return (
                                <button key={role.id} type="button" aria-pressed={isSelected}
                                onClick={() => setSelectedRole(role.id)}
                                className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-colors ${isSelected ? 'border-slate-500 bg-slate-100' : 'border-slate-300 bg-white hover:bg-slate-50'}`}>
                                    <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-600">
                                        <Icon className="size-5"/>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-sm font-semibold">{role.title}</h3>
                                        <p className="mt-1 text-xs text-slate-500">{role.description}</p>
                                    </div>
                                    {isSelected ? <CheckCircle className="size-5 shrink-0 text-slate-700" /> : <Circle className="size-5 shrink-0 text-slate-300" />}
                                </button>
                            )
                        })}
                    </div>
                </section>

                {/* 에이전트 관리*/}
                <section className="mt-4 rounded-2xl border border-slate-300 bg-white p-5 sm:p-6">
                    <div className="mb-4 flex items-center gap-3 border-b border-slate-200 pb-4">
                        <div className="grid size-9 place-items-center rounded-xl bg-slate-100">
                            <Users className="size-4" />
                        </div>
                        <div>
                            <h2 className="text-sm font-semibold">에이전트 관리</h2>
                            <p className="mt-1 text-xs text-slate-400">시뮬레이션에 참여할 에이전트의 특성을 설정헤주세요.</p>
                        </div>
                    </div>
                    <div className="divide-y divide-slate-100">
                        {agentFields.map((field) => (
                            <div key={field.key} className="py-4">
                                <h3 className="text-sm font-medium">{field.title}</h3>
                                <p className="mt-1 text-xs text-slate-500">{field.description}</p>
                                {field.key === 'following' || field.key === 'occupation' ? (
                                    <select aria-label={field.title} value={agentSettings[field.key]}
                                        onChange={(event) => updateAgent(field.key, event.target.value)}
                                        className="mt-3 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm">
                                            {field.options.map((option) => <option key={option} value={option}>{option}</option>)}
                                    </select>
                                ) : (
                                    <div className="mt-3 grid grid-cols-3 gap-2">
                                        {field.options.map((option) => (
                                            <button key={option} type="button" aria-pressed={agentSettings[field.key] === option}
                                                onClick={() => updateAgent(field.key, option)}
                                                className={`rounded-lg border px-3 py-2.5 text-sm ${agentSettings[field.key] === option ? 'border-slate-500 bg-slate-200 font-medium' : 'border-slate-300 bg-white hover:bg-slate-50'}`}>
                                                    {option}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>

                {/* 에이전트 설정 미리보기 */}
                <section className="mt-4 rounded-2xl border border-slate-300 bg-white p-5 sm:p-6">
                    <div className="mb-4 flex items-center gap-3 border-b border-slate-200 pb-4">
                        <div className="grid size-9 place-items-center rounded-xl bg-slate-100">
                            <ClipboardList className="size-4" />
                        </div>
                        <div>
                            <h2 className="text-sm font-semibold">에이전트 설정 미리보기</h2>
                            <p className="mt-1 text-xs text-slate-400">현재 선택한 에이전트 속성을 확인할 수 있습니다.</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {agentFields.map((field) => (
                            <div key={field.key} className="rounded-xl bg-slate-50 p-4">
                                <p className="text-xs text-slate-500">{field.title}</p>
                                <p className="mt-2 text-sm font-semibold">{agentSettings[field.key]}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/*페이지 이동 버튼*/}
                <div className="mt-6 flex items-center justify-between">
                    <button type="button" onClick={onBack}
                        className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm">
                        <ArrowLeft className="size-4" /> 이전 단계
                    </button>
                    <button type="button" disabled={!selectedRole}
                        onClick={() => onStart({ scenario, role: selectedRole, agents: agentSettings })}
                        className="flex items-center gap-2 rounded-xl bg-black px-5 py-3 text-sm text-white disabled:opacity-40">
                        <Play className="size-4" /> 시뮬레이션 시작
                    </button>
                </div>
            </main>
        </div>
    )
}
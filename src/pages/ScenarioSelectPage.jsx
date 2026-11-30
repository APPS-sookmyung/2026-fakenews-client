import { useState } from 'react'
import { ArrowLeft, ArrowRight, Vote, Users, Image, MessageCircle, Building2, Info, CheckCircle, Circle } from 'lucide-react' 
import SimulationHeader from '../components/SimulationHeader'

const scenarios = [
  {
    id: 'election',
    title: '선거 가짜뉴스',
    icon: Vote,
    description: '선거 관련 허위 정보와 여론의 변화',
    detail: '선거 후보자와 관련된 허위 정보가 확산되는 과정을 관찰합니다. 에이전트의 정치 성향과 정보 신뢰도에 따른 반응을 확인할 수 있습니다.'
  },
  {
    id: 'celebrity',
    title: '연예인 루머',
    icon: Users,
    description: '연예인 관련 루머와 팬덤의 반응',
    detail: '확인되지 않은 연예인 관련 소문이 팬덤과 일반 사용자 사이에서 확산되는 과정을 관찰합니다.'
  },
  {
    id: 'ai-image',
    title: 'AI 이미지 조작',
    icon: Image,
    description: '조작된 이미지로 인한 정보 왜곡',
    detail: 'AI로 조작된 이미지가 공유되면서 정보가 왜곡되는 과정과 사용자 반응을 확인할 수 있습니다.'
  },
  {
    id: 'social',
    title: '사회 이슈 관련 허위 정보',
    icon: MessageCircle,
    description: '사회적 이슈에 대한 허위 정보 확산',
    detail: '사회적 관심이 높은 이슈에 대한 허위 정보가 확산되는 과정과 다양한 사용자 반응을 관찰합니다.'
  },
  {
    id: 'company',
    title: '기업 관련 악성 루머',
    icon: Building2,
    description: '기업 관련 루머와 신뢰도의 변화',
    detail: '기업에 대한 확인되지 않은 정보가 확산되면서 기업의 신뢰도와 여론에 미치는 영향을 확인할 수 있습니다.'
  }
]

export default function ScenarioSelectPage({ onBack, onNext, logo, scenario }) {
    const [selectedScenario, setSelectedScenario] = useState(scenario)
    const selected = scenarios.find((scenario) => scenario.id === selectedScenario)

    return (
        <div className="min-h-screen bg-slate-100">
            <SimulationHeader logo={logo} />
            <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
                {/*진행 단계*/}
                <div className="mb-5 flex items-center justify-center gap-3">
                    <div className="flex items-center gap-2">
                        <span className="grid size-7 place-items-center rounded-full bg-black text-xs text-white">1</span>
                        <span className="text-sm font-semibold">시나리오 선택</span>
                    </div>
                    <div className="h-px w-10 bg-slate-300 sm:w-20" />
                    <div className="flex items-center gap-2">
                        <span className="grid size-7 place-items-center rounded-full bg-slate-200 text-xs text-slate-500">2</span>
                        <span className="text-sm text-slate-400">시뮬레이션 설정</span>
                    </div>
                </div>
                {/*페이지 제목*/}
                <div className="px-1 py-2">
                    <p className="mb-1 text-xs tracking-widest text-slate-400">
                        SCENARIO SELECTION
                    </p>

                    <h1 className="text-2xl font-bold">
                        시나리오 선택
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        시뮬레이션에서 경험하고 싶은 주제를 선택해주세요.
                    </p>
                </div>

                {/*시나리오 목록*/}
                <section className="mt-6 rounded-2xl border border-slate-300 bg-white p-5 sm:p-6">
                    <div className="mb-4 border-b border-slate-200 pb-4">
                        <h2 className="text-sm font-semibold">
                            시나리오 목록
                        </h2>
                        <p className="mt-1 text-xs text-slate-400">
                            진행할 시나리오를 선택해주세요.
                        </p>
                    </div>

                    <div className="space-y-3">
                        {scenarios.map((scenario) => {
                            const Icon = scenario.icon
                            const isSelected = selectedScenario === scenario.id
                            
                            return (
                                <button key={scenario.id} type="button" aria-pressed={isSelected}
                                onClick={() => setSelectedScenario(scenario.id)}
                                className={`flex w-full items-center gap-4 rounded-xl border px-4 py-3 text-left transition-colors ${
                                    isSelected ? 'border-slate-500 bg-slate-100' : 'border-slate-300 bg-white hover:bg-slate-50'}`}
                                >
                                    <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-600">
                                        <Icon className="size-5" />
                                    </div>

                                    <div className="flex-1">
                                        <h3 className="text-sm font-semibold">
                                            {scenario.title}
                                        </h3>
                                        <p className="mt-1 text-xs text-slate-500">
                                            {scenario.description}
                                        </p>
                                    </div>

                                    {isSelected ? (
                                        <CheckCircle className="size-5 shrink-0 text-slate-700" />
                                    ) : (
                                        <Circle className="size-5 shrink-0 text-slate-300" />
                                    )}
                                </button>
                            )
                        })}
                    </div>
                </section>

                {/*시나리오 상세 설명 */}
                <section className="mt-4 rounded-2xl border border-slate-300 bg-white p-5 sm:p-6">
                    <div className="mb-4 flex items-center gap-3 border-b border-slate-200 pb-4">
                        <div className="grid size-9 place-items-center rounded-xl bg-slate-100">
                            <Info className="size-4" />
                        </div>
                        <h2 className="text-sm font-semibold">시나리오 설명</h2>
                    </div>
                    {selected ? (
                        <div>
                            <h3 className="text-sm font-semibold">{selected.title}</h3>
                            <p className="mt-2 text-sm leading-6 text-slate-500">{selected.detail}</p>
                        </div>
                    ) : (
                        <p className="py-4 text-center text-sm text-slate-400">
                            시나리오 선택 시 상세 설명을 확인할 수 있습니다.
                        </p>
                    )}
                </section>

                {/*페이지 이동 버튼*/}
                <div className="mt-6 flex items-center justify-between">
                    <button type="button" onClick={onBack}
                        className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm">
                        <ArrowLeft className="size-4" /> 이전으로
                    </button>

                    <button type="button" onClick={() => onNext(selectedScenario)} disabled={!selectedScenario}
                        className="flex items-center gap-2 rounded-xl bg-black px-5 py-3 text-sm text-white disabled:opacity-40">
                        다음 단계 <ArrowRight className="size-4" />
                    </button>
                </div>
            </main>
        </div>
    )
}
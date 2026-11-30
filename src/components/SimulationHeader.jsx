export default function SimulationHeader({ logo }){
    return (
        <header className="flex h-[78px] items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-7">
            {logo}
            <span className="text-sm text-slate-500">시뮬레이션 준비</span>
        </header>
    )
}
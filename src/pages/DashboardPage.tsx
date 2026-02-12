import { Link } from 'react-router-dom';

export const DashboardPage = () => {
  return (
    <div className="flex flex-col gap-6 p-4">
      {/* Header */}
      <header className="flex items-center justify-between sticky top-0 z-40 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md -mx-4 px-4 pb-2 pt-2 border-b border-transparent">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-slate-200 dark:bg-slate-800">
          <span className="material-symbols-outlined text-primary">person</span>
        </div>
        <div className="flex flex-1 flex-col px-3 text-center">
          <h2 className="text-[10px] font-bold uppercase tracking-widest text-primary dark:text-primary leading-tight">대한민국 예비군</h2>
          <h1 className="text-base font-bold leading-tight">훈련 대시보드</h1>
        </div>
        <div className="flex gap-2">
          <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            <span className="material-symbols-outlined">notifications</span>
          </button>
        </div>
      </header>

      {/* Hero Card */}
      <div className="flex flex-col gap-4 rounded-xl bg-primary p-5 text-white shadow-lg shadow-primary/20">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-white/70">현재 진행 일정</p>
            <h3 className="mt-1 text-2xl font-bold tracking-tight">1일차: 기본훈련</h3>
          </div>
          <span className="rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider">진행중</span>
        </div>

        <div className="flex gap-3 pt-2">
          {['00', '15', '24'].map((val, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-white/10 bg-white/10 py-3 backdrop-blur-sm">
              <p className="text-2xl font-black leading-none">{val}</p>
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">{['시간', '분', '초'][i]}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 rounded-lg bg-black/10 py-2 text-xs font-medium">
          <span className="material-symbols-outlined text-[16px]">info</span>
          다음 활동: 사격장 안전 교육
        </div>
      </div>

      {/* QR Scan Button */}
      <button className="flex w-full items-center justify-between rounded-xl bg-slate-900 p-4 text-white shadow-md transition-transform active:scale-[0.98] dark:bg-slate-100 dark:text-slate-900">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-primary p-2">
            <span className="material-symbols-outlined text-white">qr_code_scanner</span>
          </div>
          <div className="text-left">
            <p className="text-base font-bold leading-none">출석 QR 스캔</p>
            <p className="mt-1 text-xs opacity-70">현재 세션 참석 확인을 위해 스캔하세요</p>
          </div>
        </div>
        <span className="material-symbols-outlined opacity-50">chevron_right</span>
      </button>

      {/* Important Notices */}
      <section>
        <div className="mb-3 flex items-center justify-between px-1">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">중요 공지사항</h4>
          <button className="text-xs font-bold text-primary">전체보기</button>
        </div>
        <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2 snap-x">
           {/* Notice Cards */}
           <div className="flex min-w-[280px] snap-center flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
             <div className="flex items-center gap-2">
               <span className="flex h-2 w-2 rounded-full bg-red-500"></span>
               <span className="text-[10px] font-bold uppercase tracking-widest text-red-500">긴급</span>
             </div>
             <h5 className="text-sm font-bold leading-snug">기상 상황으로 인해 사격 안전 교육 장소가 B강당으로 변경되었습니다.</h5>
             <p className="text-xs text-slate-500 dark:text-slate-400">13:30까지 개인 장구류를 지참하여 집결 바랍니다.</p>
           </div>

           <div className="flex min-w-[280px] snap-center flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
             <div className="flex items-center gap-2">
               <span className="flex h-2 w-2 rounded-full bg-secondary"></span>
               <span className="text-[10px] font-bold uppercase tracking-widest text-secondary">일반</span>
             </div>
             <h5 className="text-sm font-bold leading-snug">전자 식권 업데이트 안내</h5>
             <p className="text-xs text-slate-500 dark:text-slate-400">'식단' 탭에서 디지털 식권을 확인하실 수 있습니다.</p>
           </div>
        </div>
      </section>

      {/* Quick Actions Grid */}
      <section>
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: '식단안내', icon: 'restaurant', to: '/meal' },
            { label: '부대지도', icon: 'map', to: '/directions' },
            { label: '분대관리', icon: 'groups', to: '/team' },
            { label: '물자관리', icon: 'backpack', to: '#' },
          ].map((action) => (
            <Link key={action.label} to={action.to} className="flex flex-col items-center gap-2">
              <div className="flex size-14 items-center justify-center rounded-xl bg-slate-200 transition-colors hover:bg-primary/10 dark:bg-slate-800">
                <span className="material-symbols-outlined text-slate-700 dark:text-slate-300">{action.icon}</span>
              </div>
              <span className="text-[11px] font-bold">{action.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Upcoming Schedule */}
      <section className="pb-4">
        <div className="mb-4 flex items-center justify-between px-1">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">예정된 일정</h4>
          <span className="rounded bg-slate-200 px-2 py-0.5 text-[10px] font-medium text-slate-500 dark:bg-slate-800">업데이트: 13:00</span>
        </div>
        <div className="space-y-4">
           {/* Item 1 */}
           <div className="relative flex gap-4">
             <div className="flex flex-col items-center">
               <div className="z-10 size-3 rounded-full bg-primary ring-4 ring-primary/20"></div>
               <div className="absolute bottom-0 top-3 h-full w-0.5 bg-slate-200 dark:bg-slate-800"></div>
             </div>
             <div className="flex-1 pb-4">
               <div className="flex items-start justify-between">
                 <div>
                   <p className="mb-0.5 text-xs font-bold text-primary">13:30 - 15:30</p>
                   <h6 className="text-sm font-bold">사격 안전 교육 및 실사격</h6>
                   <p className="mt-1 text-xs text-slate-500">제2사격장 (B-4 구역)</p>
                 </div>
                 <span className="rounded bg-primary/10 px-2 py-1 text-[10px] font-bold text-primary">진행중</span>
               </div>
             </div>
           </div>

           {/* Item 2 */}
           <div className="relative flex gap-4">
             <div className="flex flex-col items-center">
               <div className="z-10 size-3 rounded-full bg-slate-300 dark:bg-slate-700"></div>
               <div className="absolute bottom-0 top-3 h-full w-0.5 bg-slate-200 dark:bg-slate-800"></div>
             </div>
             <div className="flex-1 pb-4">
               <div className="flex items-start justify-between">
                 <div>
                   <p className="mb-0.5 text-xs font-bold text-slate-400">15:30 - 17:00</p>
                   <h6 className="text-sm font-bold">전술 기동 훈련</h6>
                   <p className="mt-1 text-xs text-slate-500">제3야외훈련장</p>
                 </div>
                 <span className="rounded bg-slate-100 px-2 py-1 text-[10px] font-bold text-slate-400 dark:bg-slate-800">대기</span>
               </div>
             </div>
           </div>

           {/* Item 3 */}
           <div className="relative flex gap-4">
             <div className="flex flex-col items-center">
               <div className="z-10 size-3 rounded-full bg-slate-300 dark:bg-slate-700"></div>
             </div>
             <div className="flex-1">
               <div className="flex items-start justify-between">
                 <div>
                   <p className="mb-0.5 text-xs font-bold text-slate-400">17:00 - 18:00</p>
                   <h6 className="text-sm font-bold">석식 및 개인 정비</h6>
                   <p className="mt-1 text-xs text-slate-500">병영식당</p>
                 </div>
                 <span className="rounded bg-slate-100 px-2 py-1 text-[10px] font-bold text-slate-400 dark:bg-slate-800">대기</span>
               </div>
             </div>
           </div>
        </div>
      </section>
    </div>
  );
};

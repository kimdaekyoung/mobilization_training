export const TeamPage = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-background-light p-4 pb-2 sticky top-0 z-50 dark:border-slate-800 dark:bg-background-dark">
        <button className="flex size-12 shrink-0 items-center justify-center text-slate-900 dark:text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="flex-1 text-center text-lg font-bold leading-tight tracking-tight text-slate-900 dark:text-white">팀 관리</h2>
        <div className="flex w-12 items-center justify-end">
          <button className="flex size-12 items-center justify-center text-slate-900 dark:text-white">
            <span className="material-symbols-outlined">sync</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-4 p-4">
        {/* Squad Card */}
        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="flex size-20 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 bg-cover bg-center bg-no-repeat text-primary" style={{ backgroundImage: 'url(https://placehold.co/80)' }}>
             <span className="material-symbols-outlined text-4xl opacity-50">groups</span>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <p className="text-xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">2소대 3분대</p>
            </div>
            <p className="text-sm font-normal leading-normal text-slate-500 dark:text-[#92adc9]">위치: A 훈련장</p>
            <div className="mt-1 flex items-center gap-1">
              <span className="size-2 rounded-full bg-green-500"></span>
              <p className="text-xs font-normal leading-normal text-slate-500 dark:text-[#92adc9]">12명 활동 중</p>
            </div>
          </div>
        </div>

        {/* Readiness Bar */}
        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-800/20">
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-sm text-primary">fact_check</span>
              <p className="text-base font-medium leading-normal text-slate-900 dark:text-white">나의 분대 준비 현황</p>
            </div>
            <p className="text-sm font-bold leading-normal text-primary">상태: 75% (9/12)</p>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-[#324d67]">
            <div className="h-full rounded-full bg-primary" style={{ width: '75%' }}></div>
          </div>
          <div className="flex justify-between">
            <p className="text-xs font-normal text-slate-500 dark:text-[#92adc9]">오전 훈련 인원 체크 완료</p>
            <p className="text-[10px] text-slate-400 dark:text-slate-500">업데이트: 08:42</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="pb-2">
          <h3 className="mb-3 px-1 text-sm font-bold uppercase tracking-wider text-slate-900 opacity-60 dark:text-white">빠른 협조</h3>
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
            <button className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white">
              <span className="material-symbols-outlined text-lg">campaign</span>
              분대 호출
            </button>
            <button className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-slate-200 px-4 py-2 text-sm font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white">
              <span className="material-symbols-outlined text-lg">restaurant</span>
              급식 보고
            </button>
            <button className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-slate-200 px-4 py-2 text-sm font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white">
              <span className="material-symbols-outlined text-lg">inventory_2</span>
              장비 점검
            </button>
          </div>
        </div>

        {/* Member List */}
        <div className="flex flex-col mt-2">
          <div className="flex items-center justify-between px-1 pb-2 pt-4">
            <h3 className="text-lg font-bold leading-tight tracking-tight text-slate-900 dark:text-white">분대원 명단</h3>
            <span className="text-xs font-bold text-primary">정렬: 직책순</span>
          </div>

          {/* Member 1 (Leader) */}
          <div className="flex min-h-[80px] items-center justify-between border-y border-primary/20 bg-primary/5 px-4 py-3 dark:bg-primary/10 -mx-4">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="h-14 w-14 rounded-full border-2 border-primary bg-cover bg-center bg-no-repeat bg-slate-300" style={{ backgroundImage: 'url(https://placehold.co/60)' }}></div>
                <div className="absolute -bottom-1 -right-1 rounded-full bg-primary px-1.5 py-0.5 text-[8px] font-bold uppercase text-white">분대장</div>
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-base font-bold leading-normal text-slate-900 dark:text-white">김민준</p>
                <p className="text-xs font-semibold tracking-wide text-primary">병장 / 분대장</p>
              </div>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1">
              <div className="rounded bg-green-500/20 px-2 py-0.5 text-[10px] font-bold text-green-500">대기</div>
              <div className="flex items-center gap-1">
                <span className="text-[10px] font-medium text-primary">메시지</span>
                <span className="material-symbols-outlined text-lg text-primary">chat_bubble</span>
              </div>
            </div>
          </div>

          {/* Member 2 */}
          <div className="flex min-h-[72px] items-center justify-between border-b border-slate-100 px-4 py-2 dark:border-slate-800/50 -mx-4">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full border border-slate-200 bg-cover bg-center bg-no-repeat grayscale bg-slate-300 dark:border-slate-700" style={{ backgroundImage: 'url(https://placehold.co/50)' }}></div>
              <div className="flex flex-col justify-center">
                <p className="text-base font-medium leading-normal text-slate-900 dark:text-white">박지훈</p>
                <p className="text-xs font-normal leading-normal text-slate-500 dark:text-[#92adc9]">소총수 / 상병</p>
              </div>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1">
              <div className="rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-500">훈련중</div>
              <p className="text-[10px] text-slate-400">09:15 부터</p>
            </div>
          </div>

           {/* Member 3 (Self) */}
           <div className="flex min-h-[72px] items-center justify-between border-b border-slate-100 px-4 py-2 dark:border-slate-800/50 -mx-4">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full border border-slate-200 bg-cover bg-center bg-no-repeat bg-slate-300 dark:border-slate-700" style={{ backgroundImage: 'url(https://placehold.co/52)' }}></div>
              <div className="flex flex-col justify-center">
                <div className="flex items-center gap-1">
                  <p className="text-base font-medium leading-normal text-slate-900 dark:text-white">최현우</p>
                  <span className="rounded bg-primary/20 px-1 text-[8px] text-primary">본인</span>
                </div>
                <p className="text-xs font-normal leading-normal text-slate-500 dark:text-[#92adc9]">의무병 / 일병</p>
              </div>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1">
              <div className="rounded bg-green-500/20 px-2 py-0.5 text-[10px] font-bold text-green-500">대기</div>
            </div>
          </div>
        </div>
      </div>

      {/* FAB */}
      <div className="fixed bottom-24 right-6 z-[60]">
        <button className="flex size-14 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-transform hover:scale-105 active:scale-95">
          <span className="material-symbols-outlined text-3xl">forum</span>
          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-background-dark bg-red-500 text-[10px] font-bold text-white">3</span>
        </button>
      </div>
    </div>
  );
};

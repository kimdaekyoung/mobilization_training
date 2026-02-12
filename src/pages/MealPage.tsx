import { useState } from 'react';
import { clsx } from 'clsx';

export const MealPage = () => {
  const [selectedDay, setSelectedDay] = useState('day1');

  return (
    <div className="flex flex-col gap-6 p-4">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background-light dark:bg-background-dark/95 backdrop-blur-md -mx-4 px-4 pb-0 pt-2 border-b border-transparent">
        <div className="flex items-center justify-between pb-2">
          <div className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-primary transition-colors hover:bg-slate-100 dark:hover:bg-slate-800">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </div>
          <h2 className="flex-1 pr-10 text-center text-lg font-bold leading-tight tracking-tight">식단 안내</h2>
        </div>
        <div className="pb-1">
          <div className="flex border-b border-slate-200 px-4 dark:border-slate-800">
            {['1일차', '2일차', '3일차'].map((day, idx) => {
              const dayKey = `day${idx + 1}`;
              const isActive = selectedDay === dayKey;
              return (
                <button
                  key={dayKey}
                  onClick={() => setSelectedDay(dayKey)}
                  className={clsx(
                    "flex flex-1 flex-col items-center justify-center pb-3 pt-4 transition-all border-b-[3px]",
                    isActive ? "border-primary text-primary" : "border-transparent text-slate-400 dark:text-slate-500"
                  )}
                >
                  <p className="text-sm font-bold tracking-wide">{day}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Congestion Card */}
      <section className="flex flex-col gap-3 rounded-xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-surface-dark">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="mb-1 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">식당 혼잡도</h3>
            <p className="flex items-center gap-2 text-2xl font-bold">
              보통
              <span className="inline-block h-3 w-3 rounded-full bg-orange-500"></span>
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">예상 대기시간</p>
            <p className="text-xl font-bold text-primary">약 12분</p>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-sm font-medium">
            <span className="text-slate-500 dark:text-slate-400">식당 점유율</span>
            <span className="font-bold text-primary">65%</span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
            <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: '65%' }}></div>
          </div>
        </div>
        <div className="mt-1 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="material-symbols-outlined text-[16px]">info</span>
          <span>피크 시간대는 보통 오후 12:15분부터 시작됩니다.</span>
        </div>
      </section>

      {/* Menu Cards */}
      {/* Breakfast */}
      <article className="flex flex-col overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm dark:border-slate-800 dark:bg-surface-dark">
        <div className="relative h-48 w-full bg-slate-200">
           {/* Placeholder for image */}
           <div className="absolute inset-0 flex items-center justify-center text-slate-400">
              <span className="material-symbols-outlined text-6xl">bakery_dining</span>
           </div>
           <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-widest backdrop-blur-sm dark:bg-background-dark/90">
             조식 (07:00 - 08:30)
           </div>
        </div>
        <div className="flex flex-col gap-3 p-4">
          <div>
            <h4 className="text-lg font-bold">소고기 미역국 & 쌀밥</h4>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">멸치볶음, 시금치나물, 배추김치, 오렌지 주스</p>
          </div>
          <div className="flex gap-2">
            <span className="rounded bg-slate-100 px-2 py-1 text-[10px] font-bold text-slate-600 dark:bg-slate-700 dark:text-slate-300">780 칼로리</span>
            <span className="rounded bg-slate-100 px-2 py-1 text-[10px] font-bold text-slate-600 dark:bg-slate-700 dark:text-slate-300">고단백</span>
          </div>
          <div className="my-1 h-px bg-slate-100 dark:bg-slate-700"></div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[20px] text-yellow-500">star</span>
              <span className="text-sm font-bold">4.2</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">(평점 128명)</span>
            </div>
            <button className="flex items-center gap-1 text-sm font-bold text-primary">
              평가하기 <span className="material-symbols-outlined text-[18px]">add_circle</span>
            </button>
          </div>
        </div>
      </article>

      {/* Lunch */}
      <article className="flex flex-col overflow-hidden rounded-xl border-2 border-primary bg-white shadow-md dark:bg-surface-dark">
        <div className="relative h-48 w-full bg-slate-200">
           <div className="absolute inset-0 flex items-center justify-center text-slate-400">
              <span className="material-symbols-outlined text-6xl">restaurant_menu</span>
           </div>
           <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">
             <span className="material-symbols-outlined text-[14px]">schedule</span> 중식 (12:00 - 13:30)
           </div>
        </div>
        <div className="flex flex-col gap-3 p-4">
          <div className="flex items-start justify-between">
            <div>
              <h4 className="text-lg font-bold">한돈 제육볶음</h4>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">모둠쌈, 두부 된장찌개, 감자채볶음, 배추김치</p>
            </div>
          </div>
          <div className="flex gap-2">
            <span className="rounded bg-primary/10 px-2 py-1 text-[10px] font-bold uppercase text-primary">오늘의 인기 메뉴</span>
            <span className="rounded bg-slate-100 px-2 py-1 text-[10px] font-bold text-slate-600 dark:bg-slate-700 dark:text-slate-300">920 칼로리</span>
          </div>
          <div className="my-1 h-px bg-slate-100 dark:bg-slate-700"></div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[20px] text-slate-300 dark:text-slate-600">star</span>
              <span className="text-sm font-bold">평점 없음</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">(첫 번째로 평가해보세요)</span>
            </div>
            <button className="rounded-lg bg-primary px-4 py-1.5 text-sm font-bold text-white">
              평가하기
            </button>
          </div>
        </div>
      </article>

      {/* Dinner */}
      <article className="flex flex-col overflow-hidden rounded-xl border border-slate-100 bg-white opacity-80 shadow-sm dark:border-slate-800 dark:bg-surface-dark">
        <div className="relative h-48 w-full bg-slate-200 grayscale-[50%]">
           <div className="absolute inset-0 flex items-center justify-center text-slate-400">
              <span className="material-symbols-outlined text-6xl">dinner_dining</span>
           </div>
           <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-widest backdrop-blur-sm dark:bg-background-dark/90">
             석식 (18:00 - 19:30)
           </div>
        </div>
        <div className="flex flex-col gap-3 p-4">
          <div>
            <h4 className="text-lg font-bold">양념 치킨 & 단무지</h4>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">콘샐러드, 맑은 콩나물국, 쌀밥, 배추김치</p>
          </div>
          <div className="flex gap-2">
            <span className="rounded bg-slate-100 px-2 py-1 text-[10px] font-bold text-slate-600 dark:bg-slate-700 dark:text-slate-300">850 칼로리</span>
          </div>
          <div className="my-1 h-px bg-slate-100 dark:bg-slate-700"></div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500">
              <span className="material-symbols-outlined text-[18px]">lock</span>
              <span className="text-xs font-medium">평가는 18:00부터 가능합니다</span>
            </div>
            <span className="material-symbols-outlined text-slate-300">more_horiz</span>
          </div>
        </div>
      </article>

      {/* Allergy Warning */}
      <div className="mb-8 rounded-lg bg-slate-100 p-4 dark:bg-slate-800/50">
        <h5 className="mb-2 flex items-center gap-1 text-xs font-bold uppercase text-slate-500">
          <span className="material-symbols-outlined text-[14px]">warning</span> 알레르기 유발 물질 안내
        </h5>
        <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
          본 식단은 대두, 밀, 땅콩, 해산물, 유제품을 포함할 수 있습니다. 특정 음식에 심한 알레르기가 있는 경우 배식 전 당직사관에게 반드시 알려주시기 바랍니다.
        </p>
      </div>

      {/* FAB */}
      <div className="fixed bottom-24 right-6 z-20">
        <button className="flex items-center justify-center rounded-full bg-primary p-4 text-white shadow-lg transition-transform hover:scale-105 active:scale-95">
          <span className="material-symbols-outlined">notifications_active</span>
        </button>
      </div>
    </div>
  );
};

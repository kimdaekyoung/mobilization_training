import { useState } from 'react';
import { clsx } from 'clsx';

export const SchedulePage = () => {
  const [selectedDay, setSelectedDay] = useState('day2');

  return (
    <div className="flex flex-col gap-6 p-4">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md -mx-4 px-4 pb-2 pt-2 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="-ml-2 rounded-full p-2 transition-colors hover:bg-slate-200 dark:hover:bg-slate-800">
              <span className="material-symbols-outlined text-2xl">arrow_back_ios</span>
            </button>
            <h1 className="text-xl font-bold tracking-tight">훈련 일정</h1>
          </div>
          <div className="flex gap-2">
            <button className="relative rounded-full p-2 transition-colors hover:bg-slate-200 dark:hover:bg-slate-800">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute right-2 top-2 flex h-2 w-2 rounded-full bg-red-500"></span>
            </button>
          </div>
        </div>

        {/* Day Selector */}
        <div className="mt-2 flex h-11 items-center justify-center rounded-xl bg-slate-200 p-1 dark:bg-[#1e293b]">
          {['day1', 'day2', 'day3'].map((day, idx) => (
            <label key={day} className={clsx(
              "flex h-full grow cursor-pointer items-center justify-center rounded-lg px-2 transition-all duration-200",
              selectedDay === day
                ? "bg-white text-primary shadow-sm dark:bg-primary dark:text-white"
                : "text-slate-500 dark:text-slate-400"
            )}>
              <span className="text-sm font-semibold">{idx + 1}일차</span>
              <input
                type="radio"
                name="day-selector"
                value={day}
                className="hidden"
                checked={selectedDay === day}
                onChange={() => setSelectedDay(day)}
              />
            </label>
          ))}
        </div>
      </div>

      {/* Current Activity Card */}
      <div className="relative overflow-hidden rounded-xl bg-primary p-4 text-white shadow-lg shadow-primary/20">
        <div className="absolute right-0 top-0 p-4 opacity-10">
          <span className="material-symbols-outlined text-8xl">target</span>
        </div>
        <div className="mb-2 flex items-center gap-2">
          <span className="flex h-2 w-2 animate-pulse rounded-full bg-red-400"></span>
          <span className="text-xs font-bold tracking-widest opacity-90 uppercase">진행중</span>
        </div>
        <h3 className="mb-1 text-lg font-bold">사격 훈련</h3>
        <p className="mb-4 text-sm opacity-90">제1사격장 · 09:00 - 11:30</p>
        <div className="flex items-end justify-between">
          <div className="flex -space-x-2">
            {[1, 2].map((i) => (
              <div key={i} className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border-2 border-primary bg-slate-300 text-[10px] font-bold text-slate-800">
                 {/* Placeholder Avatar */}
                 <span className="material-symbols-outlined text-xs">person</span>
              </div>
            ))}
            <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-primary bg-slate-300 text-[10px] font-bold text-slate-800">
              +12
            </div>
          </div>
          <button className="rounded-lg bg-white/20 px-4 py-2 text-sm font-bold transition-colors hover:bg-white/30">
            상세 정보
          </button>
        </div>
      </div>

      {/* Timeline */}
      <div className="relative space-y-0 pb-20">
        <div className="absolute bottom-0 left-[11px] top-0 w-0.5 bg-slate-200 dark:bg-slate-800"></div>

        {/* Timeline Items */}
        {[
          { time: '07:00 - 08:30', title: '조식 및 점호', loc: '병영식당 A동', icon: 'check', active: false, done: true },
          { time: '09:00 - 11:30 (진행 중)', title: '사격 훈련', loc: '실탄 10발 사격 및 영점 조절. 보호의 착용 필수.', icon: 'target', active: true, done: false },
          { time: '12:00 - 13:00', title: '중식', loc: '메뉴: 닭갈비, 된장찌개, 김치, 김', icon: 'restaurant', active: false, done: false },
          { time: '13:30 - 15:30', title: '화생방 훈련', loc: '방독면 착용 및 정화통 교체 실습', icon: 'masks', active: false, done: false },
          { time: '16:00 - 17:30', title: '안보 교육', loc: '제2강당 (정신전력 교육 및 시청각 교육)', icon: 'menu_book', active: false, done: false },
          { time: '18:00 - 19:00', title: '석식 및 개인정비', loc: '병영식당 A동', icon: 'restaurant', active: false, done: false },
        ].map((item, idx) => (
          <div key={idx} className="relative pb-8 pl-10 last:pb-0">
            <div className={clsx(
              "absolute left-0 top-1 z-10 flex h-6 w-6 items-center justify-center rounded-full shadow-sm ring-4 ring-background-light dark:ring-background-dark",
              item.done ? "bg-green-500 text-white" :
              item.active ? "bg-primary text-white ring-primary/20" :
              "bg-slate-200 text-slate-400 dark:bg-slate-700 dark:text-slate-500"
            )}>
              <span className="material-symbols-outlined text-sm font-bold">{item.icon}</span>
            </div>

            {item.active ? (
              <div className="flex flex-col rounded-lg border border-primary/30 bg-slate-100 p-3 dark:bg-slate-800/50">
                <div className="mb-1 flex items-start justify-between">
                  <span className="text-xs font-bold text-primary">{item.time}</span>
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">진행중</span>
                </div>
                <h4 className="mb-1 text-base font-bold">{item.title}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">{item.loc}</p>
              </div>
            ) : (
               <div className="flex flex-col">
                <span className="mb-1 text-xs font-semibold text-slate-500 dark:text-slate-400">{item.time}</span>
                {item.done ? (
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-lg text-slate-400">restaurant</span>
                    <h4 className="text-base font-bold text-slate-400 line-through">{item.title}</h4>
                  </div>
                ) : (
                  <h4 className="text-base font-bold">{item.title}</h4>
                )}
                <p className="text-xs text-slate-500 dark:text-slate-400">{item.loc}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Next Schedule Preview Card (Bottom) */}
      <div className="mb-20 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-100 p-4 dark:border-slate-800 dark:bg-slate-800/50">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-primary/10 p-2">
            <span className="material-symbols-outlined text-primary">arrow_forward</span>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">다음 일정</p>
            <p className="text-sm font-bold">화생방 훈련 - 13:30</p>
          </div>
        </div>
        <span className="material-symbols-outlined text-slate-400">chevron_right</span>
      </div>

      {/* FAB */}
      <button className="fixed bottom-24 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-xl transition-transform active:scale-95">
        <span className="material-symbols-outlined text-2xl">map</span>
      </button>
    </div>
  );
};

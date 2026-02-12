export const MorePage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#111418] text-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 pb-2">
        <div className="flex size-12 shrink-0 items-center justify-center text-white">
          <span className="material-symbols-outlined text-2xl">menu</span>
        </div>
        <h2 className="flex-1 pr-12 text-center text-lg font-bold leading-tight tracking-tight text-white">더보기</h2>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3 p-4">
        {[
          { label: '내 정보', icon: 'person' },
          { label: '부대 정보', icon: 'info' },
          { label: '훈련 자료실', icon: 'description' },
          { label: 'PX 안내', icon: 'storefront' },
          { label: '불침번 편성표', icon: 'calendar_today' },
          { label: '여비 지급 안내', icon: 'attach_money' },
          { label: '설정', icon: 'settings' },
        ].map((item) => (
          <div key={item.label} className="flex flex-1 gap-3 rounded-lg border border-[#3b4754] bg-[#1c2127] p-4 items-center transition-colors hover:bg-[#283039]">
            <div className="text-white">
              <span className="material-symbols-outlined text-2xl">{item.icon}</span>
            </div>
            <h2 className="text-base font-bold leading-tight text-white">{item.label}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

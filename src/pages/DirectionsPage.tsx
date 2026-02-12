export const DirectionsPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#111418] text-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 pb-2">
        <div className="flex size-12 shrink-0 items-center justify-center text-white cursor-pointer">
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </div>
        <h2 className="flex-1 pr-12 text-center text-lg font-bold leading-tight tracking-tight text-white">인도인접 및 길찾기</h2>
      </div>

      {/* Map Placeholder */}
      <div className="px-4 py-3">
        <div className="w-full aspect-video rounded-lg bg-cover bg-center bg-slate-700" style={{ backgroundImage: 'url(https://placehold.co/400x225)' }}>
          <div className="w-full h-full flex items-center justify-center">
             <span className="material-symbols-outlined text-4xl text-white/50">map</span>
          </div>
        </div>
      </div>

      {/* Status */}
      <h2 className="px-4 pb-3 pt-5 text-[22px] font-bold leading-tight tracking-tight text-white">인도인접 상태</h2>
      <div className="flex min-h-[72px] items-center gap-4 bg-[#111418] px-4 py-2">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-[#283039] text-white">
          <span className="material-symbols-outlined text-2xl">location_on</span>
        </div>
        <div className="flex flex-col justify-center">
          <p className="line-clamp-1 text-base font-medium leading-normal text-white">인도인접 진행 중</p>
          <p className="line-clamp-2 text-sm font-normal leading-normal text-[#9dabb9]">인도인접 중</p>
        </div>
      </div>

      {/* Address */}
      <h2 className="px-4 pb-3 pt-5 text-[22px] font-bold leading-tight tracking-tight text-white">훈련장 주소</h2>
      <p className="px-4 pb-3 pt-1 text-base font-normal leading-normal text-white">전라북도 임실군 신흥동</p>
      <div className="flex justify-center">
        <div className="flex max-w-[480px] flex-1 flex-wrap justify-center gap-3 px-4 py-3">
          <button className="flex h-10 grow cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-[#283039] px-4 text-sm font-bold leading-normal tracking-[0.015em] text-white transition-colors hover:bg-[#3b4754]">
            <span className="truncate">카카오맵에서 열기</span>
          </button>
          <button className="flex h-10 grow cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-[#283039] px-4 text-sm font-bold leading-normal tracking-[0.015em] text-white transition-colors hover:bg-[#3b4754]">
            <span className="truncate">네이버맵에서 열기</span>
          </button>
        </div>
      </div>

      {/* Transport Info */}
      <h2 className="px-4 pb-3 pt-5 text-[22px] font-bold leading-tight tracking-tight text-white">대중교통 안내</h2>

      {/* Subway */}
      <div className="flex min-h-[72px] items-center gap-4 bg-[#111418] px-4 py-2">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-[#283039] text-white">
          <span className="material-symbols-outlined text-2xl">train</span>
        </div>
        <div className="flex flex-col justify-center">
          <p className="line-clamp-1 text-base font-medium leading-normal text-white">지하철</p>
          <p className="line-clamp-2 text-sm font-normal leading-normal text-[#9dabb9]">지하철 2호선 신천역 4번 출구</p>
        </div>
      </div>

      {/* Bus */}
      <div className="flex min-h-[72px] items-center gap-4 bg-[#111418] px-4 py-2">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-[#283039] text-white">
          <span className="material-symbols-outlined text-2xl">directions_bus</span>
        </div>
        <div className="flex flex-col justify-center">
          <p className="line-clamp-1 text-base font-medium leading-normal text-white">버스</p>
          <p className="line-clamp-2 text-sm font-normal leading-normal text-[#9dabb9]">간선버스 123번, 지선버스 456번</p>
        </div>
      </div>
    </div>
  );
};

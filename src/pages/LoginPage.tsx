import { useNavigate } from 'react-router-dom';

export const LoginPage = () => {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="relative flex h-screen w-full flex-col bg-[#111a22] text-white">
      <div className="flex flex-col justify-center flex-1 px-4">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold leading-tight tracking-tight">로그인</h2>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <label className="flex flex-col">
            <input
              placeholder="군번"
              className="form-input h-14 w-full rounded-lg bg-[#233648] p-4 text-base font-normal text-white placeholder-[#92adc9] focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </label>
          <label className="flex flex-col">
            <input
              placeholder="이름"
              className="form-input h-14 w-full rounded-lg bg-[#233648] p-4 text-base font-normal text-white placeholder-[#92adc9] focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </label>

          <button
            type="submit"
            className="mt-4 flex h-12 w-full items-center justify-center rounded-lg bg-[#1172d4] text-base font-bold text-white transition-colors hover:bg-blue-600 active:scale-95"
          >
            로그인
          </button>
        </form>

        <div className="mt-6 flex flex-col items-center gap-3 text-sm text-[#92adc9]">
          <button className="underline">생체 인증 로그인</button>
          <button className="underline">계정 찾기</button>
        </div>
      </div>
    </div>
  );
};

import { Outlet } from 'react-router-dom';
import { BottomNav } from './BottomNav';

export const MainLayout = () => {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[480px] flex-col border-x border-slate-200 bg-background-light shadow-2xl dark:border-slate-800 dark:bg-background-dark">
      <main className="flex-1 pb-24">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
};

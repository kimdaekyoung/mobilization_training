import { NavLink } from 'react-router-dom';
import { clsx } from 'clsx';

const navItems = [
  { to: '/dashboard', label: '홈', icon: 'home' },
  { to: '/schedule', label: '일정', icon: 'calendar_month' },
  { to: '/team', label: '팀', icon: 'groups' },
  { to: '/meal', label: '식단', icon: 'restaurant' },
  { to: '/more', label: '더보기', icon: 'more_horiz' },
];

export const BottomNav = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 mx-auto w-full max-w-[480px] border-t border-slate-200 bg-white/90 px-4 pb-6 pt-3 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/90">
      <div className="flex justify-around items-center">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              clsx(
                "flex flex-col items-center gap-1 transition-colors",
                isActive ? "text-primary" : "text-slate-400 hover:text-primary dark:text-slate-500 dark:hover:text-slate-300"
              )
            }
          >
            <span className="material-symbols-outlined text-2xl">{item.icon}</span>
            <span className="text-[10px] font-bold">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

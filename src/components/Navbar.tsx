import { Link, useNavigate } from 'react-router-dom';
import { removeToken } from '../utils/auth';

interface NavbarProps {
  title: string;
  homePath: string;
}

export function Navbar({ title, homePath }: NavbarProps) {
  const navigate = useNavigate();

  function handleLogout() {
    removeToken();
    navigate('/login', { replace: true });
  }

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <Link to={homePath} className="text-lg font-bold text-indigo-700">
          {title}
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          Cerrar sesión
        </button>
      </div>
    </header>
  );
}
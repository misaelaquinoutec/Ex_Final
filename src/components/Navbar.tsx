import { Link, NavLink, useNavigate } from 'react-router-dom';
import { removeToken } from '../utils/auth';

interface NavbarProps {
  title?: string;
  homePath?: string;
}

export function Navbar({
  title = 'BibliotecaActiva',
  homePath = '/materials',
}: NavbarProps) {
  const navigate = useNavigate();

  function handleLogout() {
    removeToken();
    navigate('/login', { replace: true });
  }

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-3 py-1.5 text-sm font-medium transition ${
      isActive
        ? 'bg-indigo-50 text-indigo-700'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-6">
          <Link to={homePath} className="text-lg font-bold text-indigo-700">
            {title}
          </Link>

          <nav aria-label="Navegación principal" className="flex items-center gap-1">
            <NavLink to="/materials" className={navLinkClass}>
              Materiales
            </NavLink>
            <NavLink to="/my-loans" className={navLinkClass}>
              Mis préstamos
            </NavLink>
          </nav>
        </div>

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

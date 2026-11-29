import { NavLink, Outlet } from 'react-router';

function Layout() {
  const navLinkClass = ({ isActive }) =>
    `rounded-xl px-4 py-2 text-sm font-semibold transition ${
      isActive ? 'bg-emerald-600 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'
    }`;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="mx-auto flex-wrap sm:flex max-w-5xl items-center justify-between px-4 py-4">
          <h1 className="text-lg font-extrabold text-gray-900 text-center">
            React Optimization & Form
          </h1>
          <nav className="flex gap-2 mt-2 sm:mt-0 justify-center">
            <NavLink to="/" className={navLinkClass} end>
              Sản phẩm
            </NavLink>
            <NavLink to="/register" className={navLinkClass}>
              Đăng ký
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;

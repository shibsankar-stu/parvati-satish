import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  BarChart3,
  LayoutDashboard,
  LogOut,
  Package,
  ShoppingBag,
  Users,
  Store,
} from 'lucide-react'
import Logo from '../components/common/Logo'
import { useAuth } from '../context/AuthContext'

const links = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/products', label: 'Products', icon: Package },
  { to: '/admin/orders', label: 'Orders', icon: ShoppingBag },
  { to: '/admin/customers', label: 'Customers', icon: Users },
  { to: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
]

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="flex min-h-screen bg-[#16110d] text-cream">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-white/10 lg:flex">
        <div className="px-5 py-5">
          <Logo light />
          <p className="mt-2 text-[10px] uppercase tracking-[0.28em] text-brass">Staff console</p>
        </div>
        <nav className="flex-1 space-y-1 px-3">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm ${
                  isActive ? 'bg-white/10 text-cream' : 'text-stone hover:bg-white/5 hover:text-cream'
                }`
              }
            >
              <l.icon className="h-4 w-4" />
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="space-y-2 border-t border-white/10 p-4 text-sm">
          <p className="truncate text-stone">{user?.name}</p>
          <button
            type="button"
            onClick={() => {
              logout()
              navigate('/admin/login')
            }}
            className="flex items-center gap-2 text-stone hover:text-cream"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col bg-cream text-ink">
        <header className="flex items-center justify-between border-b border-stone px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3 lg:hidden">
            <Logo compact />
            <span className="text-sm font-medium">Admin</span>
          </div>
          <nav className="flex gap-1 overflow-x-auto no-scrollbar lg:hidden">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `whitespace-nowrap rounded-full px-3 py-1.5 text-xs ${isActive ? 'bg-ink text-cream' : 'text-muted'}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <a href="/" className="ml-auto hidden items-center gap-2 text-sm text-muted hover:text-ink sm:flex">
            <Store className="h-4 w-4" /> View store
          </a>
        </header>
        <div className="flex-1 overflow-auto p-4 sm:p-6">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

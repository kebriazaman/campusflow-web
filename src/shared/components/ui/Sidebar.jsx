import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { AppButton } from './AppButton'
import { LogOut } from 'lucide-react'
import { decodeToken, logoutUser } from '../../../modules/auth/services/auth.service'
import { ConfirmModal } from '../ui/ConfimModal';
import { useAuth } from '../../../shared/hooks/use.auth';
import { sidebarConfig } from '../../constants/sidebarConfig'

export const Sidebar = () => {
  const { user, logout } = useAuth();
  const menu = sidebarConfig[user?.role] || [];
  const [openModal, setOpenModal] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <aside className="w-64 h-full bg-sidebar text-white flex flex-col border-r border-slate-800">

        <div className="p-5 border-b border-slate-800 shrink-0">
          <h2 className="text-xl font-bold mb-1 tracking-tight">Campusflow</h2>
          <p className="text-sm text-slate-400 capitalize">
            {user?.role?.replace('_', ' ')}: {user?.name || "User"}
          </p>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-2 min-h-0">
          {menu.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `px-3 py-2.5 rounded-btn text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "bg-sidebar-hover text-brand-300"
                    : "text-slate-300 hover:bg-sidebar-hover hover:text-white"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-slate-800 p-4 shrink-0">

          <NavLink
            to="/profile"
            className="block px-3 py-2 rounded-btn text-sm text-slate-300 font-medium hover:bg-sidebar-hover hover:text-white mb-3"
          >
            Profile
          </NavLink>

          <AppButton
            onClick={() => setOpenModal(true)}
            className="w-full bg-slate-800 text-slate-300 hover:bg-red-500 hover:text-white flex items-center justify-center gap-2"
          >
            <LogOut size={16} />
            Logout
          </AppButton>

        </div>

      </aside>

      <ConfirmModal
        isOpen={openModal}
        title="Logout"
        message="Are you sure you want to logout?"
        confirmText="Logout"
        cancelText="Cancel"
        onCancel={() => setOpenModal(false)}
        onConfirm={() => {
          logout();
          setOpenModal(false);
          navigate("/login");
        }}
      />
    </>
  );
};
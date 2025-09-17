import React, { useMemo, memo, useState, useEffect } from 'react';
import '../../assets/css/sidebar.css';
import { Link, useLocation } from 'react-router-dom';

// Tableaux statiques (sans la propriété active)
const navItems = [
  { icon: 'chart-pie', text: "Vue d'ensemble", href: '/admin/dashboard' },
  { icon: 'users', text: 'Utilisateurs', href: '/admin/users' },
  { icon: 'building', text: 'Entreprises', href: '/admin/companies' },
  { icon: 'star', text: 'Avis & Commentaires', href: '/admin/reviews' },
];

const workspaceItems = [
  { icon: 'folder-open', text: 'Abonnements', href: '/admin/subscriptions' },
  { icon: 'credit-card', text: 'Paiements', href: '/admin/payments' },
  { icon: 'history', text: 'Activité', href: '/admin/activity-logs' },
  { icon: 'chart-line', text: 'Statistiques', href: '/admin/statistics' },
];

const toolsItems = [
  { icon: 'robot', text: 'IA Assistant', badge: 'Beta' },
  { icon: 'download', text: 'Exportation' },
];

const bottomItems = [
  { icon: 'cog', text: 'Paramètres', href: '/admin/setting' },
];

// Sous-composant NavItem
const NavItem = memo(({ item, isOpen, isActive, onClick }) => {
  const sidebarTextStyle = {
    opacity: isOpen ? 1 : 0,
    visibility: isOpen ? 'visible' : 'hidden',
  };

  return (
    <Link
      to={item.href}
      className={`nav-item ${isActive ? 'active' : ''} flex items-center px-3 sm:px-4 py-2.5 sm:py-3.5 text-sm font-medium group`}
      onClick={onClick}
    >
      <div className="w-5 h-5 mr-3 flex items-center justify-center">
        <i className={`fas fa-${item.icon} text-current`}></i>
      </div>
      <span className="sidebar-text" style={sidebarTextStyle}>
        {item.text}
      </span>
      <div className="ml-auto">
        {item.badge && (['Pro','1.2k','Beta'].includes(item.badge)) && (
          <span
            className={`bg-indigo-100 text-blue-500 text-xs font-semibold px-2 py-1 rounded-full sidebar-text ${item.badge === 'Beta' ? 'bg-blue-500 text-white' : ''}`}
            style={sidebarTextStyle}
          >
            {item.badge}
          </span>
        )}
        {item.badge === 'dot' && <div className="notification-dot w-2 h-2 rounded-full"></div>}
      </div>
    </Link>
  );
});
NavItem.displayName = 'NavItem';

// SideBarContent
const SideBarContent = memo(({ isOpen, sidebarTextStyle, activeItem, setActiveItem }) => {
  const location = useLocation();
  
  // Mettre à jour l'élément actif lorsque l'URL change
  useEffect(() => {
    const currentPath = location.pathname;
    const allItems = [...navItems, ...workspaceItems, ...toolsItems, ...bottomItems];
    const active = allItems.find(item => item.href === currentPath);
    if (active) {
      setActiveItem(active.href);
    }
  }, [location, setActiveItem]);

  return (
    <div className="h-full flex flex-col">
      {/* Partie scrollable */}
      <div className="flex-1 overflow-y-auto sidebar-scroll px-0">
        <nav className="py-4 sm:py-6 px-3 sm:px-4 space-y-1 sm:space-y-2">
          {/* Navigation */}
          <div className="space-y-1">
            {navItems.map((item, index) => (
              <NavItem 
                key={`nav-${index}`} 
                item={item} 
                isOpen={isOpen} 
                isActive={activeItem === item.href}
                onClick={() => setActiveItem(item.href)}
              />
            ))}
          </div>

          {/* Workspace */}
          <div className="pt-4 sm:pt-6">
            <div className="px-3 sm:px-4 mb-2 sm:mb-3">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider sidebar-text" style={sidebarTextStyle}>
                Finances & Statistiques
              </h3>
            </div>
            <div className="space-y-1">
              {workspaceItems.map((item, index) => (
                <NavItem 
                  key={`workspace-${index}`} 
                  item={item} 
                  isOpen={isOpen} 
                  isActive={activeItem === item.href}
                  onClick={() => setActiveItem(item.href)}
                />
              ))}
            </div>
          </div>

          {/* Tools */}
          <div className="pt-4 sm:pt-6">
            <div className="px-3 sm:px-4 mb-2 sm:mb-3">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider sidebar-text" style={sidebarTextStyle}>
                Outils
              </h3>
            </div>
            <div className="space-y-1">
              {toolsItems.map((item, index) => (
                <NavItem 
                  key={`tool-${index}`} 
                  item={item} 
                  isOpen={isOpen} 
                  isActive={activeItem === item.href}
                  onClick={() => setActiveItem(item.href)}
                />
              ))}
            </div>
          </div>
        </nav>
      </div>
      <hr className='text-gradient-to-r from-sky-500 to-blue-600 '/>
      {/* Bottom Section fixe */}
      <div className="border-t border-gray-100 mb-12 p-3 sm:p-4">
        <div className="space-y-1 mb-3 sm:mb-4">
          {bottomItems.map((item, index) => (
            <NavItem 
              key={`bottom-${index}`} 
              item={item} 
              isOpen={isOpen} 
              isActive={activeItem === item.href}
              onClick={() => setActiveItem(item.href)}
            />
          ))}
        </div>
      </div>
    </div>
  );
});
SideBarContent.displayName = 'SideBarContent';

// Sidebar principal
const SideBarAdmin = ({ isOpen, isMobile }) => {
  const [activeItem, setActiveItem] = useState('/admin/dashboard');
  const sidebarTextStyle = useMemo(() => ({
    opacity: isOpen ? 1 : 0,
    visibility: isOpen ? 'visible' : 'hidden',
  }), [isOpen]);

  return (
    <>
      {/* Overlay */}
      <div
        id="overlay"
        className={`fixed inset-0 bg-black/20 backdrop-blur-sm z-30 ${isMobile && isOpen ? 'block' : 'hidden'}`}
      ></div>

      {/* Sidebar */}
      <aside
        id="sidebar"
        className={`fixed left-0 top-16 h-full glassmorphism enterprise-shadow-lg z-40 border-r border-white/20 sidebar-transition ${isMobile ? (isOpen ? 'sidebar-mobile-visible' : '') : ''}`}
        style={{ width: isMobile ? '280px' : isOpen ? '300px' : '83px', backgroundColor: '#F0F9FF' }}
      >
        <SideBarContent 
          isOpen={isOpen} 
          sidebarTextStyle={sidebarTextStyle} 
          activeItem={activeItem}
          setActiveItem={setActiveItem}
        />
      </aside>
    </>
  );
};

export default memo(SideBarAdmin);
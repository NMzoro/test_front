import React, { useState, useEffect, useRef, useCallback, memo } from 'react';
import { Link } from 'react-router-dom';

// Dropdown Notifications optimisé
const NotificationsDropdown = memo(({ notifications }) => (
  <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl z-50 border border-gray-200 slide-in">
    <div className="p-4 border-b border-gray-100">
      <h3 className="font-semibold text-gray-900">Notifications</h3>
      <p className="text-xs text-gray-500">{notifications.length} nouvelles notifications</p>
    </div>

    <div className="max-h-96 overflow-y-auto">
      {notifications.map(notification => (
        <div key={notification.id} className="p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors duration-150">
          <div className="flex items-start space-x-3">
            <div className={`p-2 rounded-lg ${notification.iconColor} bg-opacity-10`}>
              <i className={`${notification.icon} ${notification.iconColor}`}></i>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-900 text-sm">{notification.title}</p>
              <p className="text-gray-600 text-xs mt-1">{notification.content}</p>
              <p className="text-gray-400 text-xs mt-2">{notification.time}</p>
            </div>
          </div>
        </div>
      ))}
    </div>

    <div className="p-3 bg-gray-50 rounded-b-xl">
      <button className="w-full text-center text-indigo-600 hover:text-indigo-700 text-sm font-medium py-2">
        Voir toutes les notifications
      </button>
    </div>
  </div>
));

NotificationsDropdown.displayName = 'NotificationsDropdown';

// Dropdown Profile optimisé
const ProfileDropdown = memo(({ profileOptions,user,logout }) => (
  <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl z-50 border border-gray-200 slide-in">
    <div className="p-4 border-b border-gray-100 flex items-center space-x-3">
      <div className="avatar-ring rounded-full">
        <img 
          src="https://img.freepik.com/vecteurs-premium/image-profil-avatar-homme-isolee-arriere-plan-image-profil-avatar-pour-homme_1293239-4866.jpg?semt=ais_hybrid&w=740&q=80" 
          alt="Avatar" 
          className="w-10 h-10 rounded-full"
        />
      </div>
      <div>
        
        <p className="font-semibold text-gray-900">{user?.first_name} {user?.last_name}</p>
        <p className="text-xs text-gray-500">{user?.email}</p>
      </div>
    </div>

    <div className="py-2">
{profileOptions.map((option, index) =>
        option.type === "divider" ? (
          <hr key={index} className="my-2 border-gray-200" />
        ) : (
          <Link
            key={index}
            to={option.link}
            onClick={(e) => {
              if (option.isLogout) {
                e.preventDefault(); // empêche la redirection automatique
                logout(); // on appelle directement le props logout
              }
            }}
            className={`flex items-center px-4 py-3 text-sm transition-colors duration-150 ${
              option.isLogout
                ? "text-red-600 hover:bg-red-50"
                : "text-gray-700 hover:bg-gray-50"
            }`}
          >
            {option.icon && (
              <i
                className={`${option.icon} w-5 ${
                  option.isLogout ? "text-red-500" : "text-gray-400"
                }`}
              ></i>
            )}
            <span className="ml-3">{option.label}</span>
          </Link>
        )
      )}
    </div>
  </div>
));

ProfileDropdown.displayName = 'ProfileDropdown';

const MobileSearch = memo(({ isOpen, onClose }) => {
  if (!isOpen) return null;
  
  return (
    <div className="mobile-search-container active">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <i className="fas fa-search text-gray-400"></i>
        </div>
        <input 
          type="text" 
          placeholder="Rechercher..." 
          className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
        />
        <div className="absolute inset-y-0 right-0 flex items-center pr-3">
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500">
            <i className="fas fa-times"></i>
          </button>
        </div>
      </div>
    </div>
  );
});

MobileSearch.displayName = 'MobileSearch';

const HeaderAdmin = ({ toggleSidebar,user,logout }) => {
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const notificationRef = useRef(null);
  const profileRef = useRef(null);

  const openMobileSearch = useCallback(() => setIsMobileSearchOpen(true), []);
  const closeMobileSearch = useCallback(() => setIsMobileSearchOpen(false), []);
  const toggleNotifications = useCallback(() => setIsNotificationOpen(prev => !prev), []);
  const toggleProfile = useCallback(() => setIsProfileOpen(prev => !prev), []);

  // Fermer les dropdowns au clic en dehors
  useEffect(() => {
    const handleClickOutside = event => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setIsNotificationOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const notifications = [
    { id: 1, title: "Nouveau message", content: "Vous avez reçu un message de l'équipe technique", time: "Il y a 5 min", icon: "fas fa-envelope", iconColor: "text-blue-500" },
    { id: 2, title: "Mise à jour système", content: "Une nouvelle mise à jour est disponible", time: "Il y a 1 heure", icon: "fas fa-sync", iconColor: "text-green-500" },
    { id: 3, title: "Alerte de sécurité", content: "Connexion détectée depuis un nouvel appareil", time: "Il y a 2 heures", icon: "fas fa-shield-alt", iconColor: "text-red-500" },
  ];

  const profileOptions = [
    { icon: "fas fa-cog", label: "Paramètres", link: "/admin/setting" },
    { type: "divider" },
    { icon: "fas fa-sign-out-alt", label: "Déconnexion", link: "/", isLogout: true }
  ];

  return (
    <>
      <MobileSearch isOpen={isMobileSearchOpen} onClose={closeMobileSearch} />
      
      {/* Header */}
      <header className="glassmorphism enterprise-shadow-lg fixed top-0 left-0 right-0 z-50 border-b border-white/20">
        <div className="flex items-center justify-between h-16 px-4 sm:px-6 header-container">
          {/* Brand & Sidebar Toggle */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button 
              onClick={toggleSidebar}
              className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 group"
            >
              <i className="fas fa-bars text-lg group-hover:scale-110 transition-transform duration-200"></i>
            </button>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-8 h-8 sm:w-9 sm:h-9 bg-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                <i className="fas fa-infinity text-white text-sm sm:text-lg"></i>
              </div>
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-bold text-blue-500 tracking-tight logo-text">Review</span>
                <span className="text-xs text-gray-500 font-medium -mt-1 logo-subtext">DASHBOARD</span>
              </div>
            </div>
          </div>

          {/* Desktop Search */}
          <div className="hidden lg:flex items-center flex-1 max-w-2xl mx-8 search-bar-desktop">
            <div className="relative w-full group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <i className="fas fa-search text-gray-400 text-sm group-focus-within:text-indigo-500 transition-colors duration-200"></i>
              </div>
              <input 
                type="text" 
                placeholder="Rechercher dans Enterprise..." 
                className="search-focus block w-full pl-11 pr-4 py-3 rounded-xl leading-5 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 text-sm font-medium transition-all duration-300"
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-4">
                <kbd className="inline-flex items-center px-2 py-1 rounded-md bg-gray-100 text-gray-600 text-xs font-medium">⌘K</kbd>
              </div>
            </div>
          </div>

          {/* Mobile Search Button */}
          <button onClick={openMobileSearch} className="mobile-search-button p-2.5 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all duration-200 ml-2">
            <i className="fas fa-search text-lg"></i>
          </button>

          {/* User Section */}
          <div className="flex items-center space-x-2 sm:space-x-4 header-user-section">
            <div className="relative" ref={notificationRef}>
              <button 
                onClick={toggleNotifications}
                className="p-2 text-gray-600 hover:text-blue-600 hover:bg-indigo-50 rounded-lg transition-all duration-200 group relative"
              >
                <i className="fas fa-bell text-lg group-hover:scale-110 transition-transform duration-200"></i>
                <div className="notification-dot absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full"></div>
              </button>
              {isNotificationOpen && <NotificationsDropdown notifications={notifications} />}
            </div>

            <div className="h-6 sm:h-8 w-px bg-gradient-to-b from-transparent via-gray-300 to-transparent"></div>

            <div className="relative" ref={profileRef}>
              <div 
                onClick={toggleProfile}
                className="flex items-center space-x-2 sm:space-x-3 cursor-pointer hover:bg-gray-50 rounded-xl px-2 sm:px-3 py-1.5 sm:py-2 transition-all duration-200 group"
              >
                <div className="avatar-ring rounded-full">
                  <img 
                    src="https://img.freepik.com/vecteurs-premium/image-profil-avatar-homme-isolee-arriere-plan-image-profil-avatar-pour-homme_1293239-4866.jpg?semt=ais_hybrid&w=740&q=80" 
                    alt="Avatar" 
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full"
                  />
                </div>
                <div className="hidden sm:block text-left header-user-info">
                  <p className="text-sm font-semibold text-gray-900 header-user-name">{user?.first_name} {user?.last_name}</p>
                  <p className="text-xs text-gray-500">{user?.role=== 'admin'?'Administrateur':'Client'}</p>
                </div>
                <i className="fas fa-chevron-down text-gray-400 text-xs hidden sm:block group-hover:text-indigo-500 transition-colors duration-200"></i>
              </div>
              {isProfileOpen && <ProfileDropdown user={user} logout={logout} profileOptions={profileOptions} />}
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default memo(HeaderAdmin);
// components/Navbar.jsx
import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslation } from '../hooks/useTranslation';
import { Link } from 'react-router-dom';

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const { changeLanguage, language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);


  const languageRefDesktop = useRef(null);
  const languageRefMobile = useRef(null);
  const [isLanguageOpenDesktop, setIsLanguageOpenDesktop] = useState(false);
  const [isLanguageOpenMobile, setIsLanguageOpenMobile] = useState(false);
  
  
  
  const languageRef = useRef(null);
  const { t } = useTranslation();

  const languages = [
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'ar', name: 'العربية', flag: '🇲🇦' }
  ];

  // Gestion du scroll pour effet de navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fermer le menu langue en cliquant à l'extérieur
// Effet pour Desktop uniquement
useEffect(() => {
  const handleClickOutside = (event) => {
    if (languageRefDesktop.current && !languageRefDesktop.current.contains(event.target)) {
      setIsLanguageOpenDesktop(false);
    }
  };
  document.addEventListener('mousedown', handleClickOutside);
  return () => document.removeEventListener('mousedown', handleClickOutside);
}, []);

// Effet pour Mobile uniquement
useEffect(() => {
  const handleClickOutsideMobile = (event) => {
    if (languageRefMobile.current && !languageRefMobile.current.contains(event.target)) {
      setIsLanguageOpenMobile(false);
    }
  };
  document.addEventListener('mousedown', handleClickOutsideMobile);
  return () => document.removeEventListener('mousedown', handleClickOutsideMobile);
}, []);

const handleLanguageChange = (langCode, isDesktop = true) => {
  changeLanguage(langCode);

  // Fermer le dropdown selon Desktop ou Mobile
  if (isDesktop) {
    setIsLanguageOpenDesktop(false);
  } else {
    setIsLanguageOpenMobile(false);
  }

  // Changer la direction pour l'arabe
  if (langCode === 'ar') {
    document.documentElement.dir = 'rtl';
  } else {
    document.documentElement.dir = 'ltr';
  }
};


  const currentLanguage = languages.find(lang => lang.code === language);

const navItems = [
  { key: 'solutions', href: '#solutions' },      // scroll vers section interne
  { key: 'features', href: '#fonctionnalites' }, // scroll vers section interne
  { key: 'pricing', href: '#tarifs' },           // scroll vers section interne
  { key: 'contact', href: '/contact' }           // navigation vers route externe
];


  return (
    <nav 
      id="navbar" 
      className={`sticky-nav border-b transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-lg border-neutral-200/50 dark:border-slate-700/50' 
          : 'bg-white dark:bg-slate-900 border-neutral-100 dark:border-slate-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
              R
            </span>
          </div>
          
          {/* Navigation Desktop */}
          <div className="hidden lg:flex items-center space-x-8">
        {navItems.map((item) => (
          item.href.startsWith('#') ? (
            <a
              key={item.key}
              href={item.href}
              className="text-neutral-600 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors"
            >
              {t(item.key)}
            </a>
          ) : (
            <Link
              key={item.key}
              to={item.href}
              className="text-neutral-600 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors"
            >
              {t(item.key)}
            </Link>
          )
        ))}

          </div>
          
          {/* Actions Desktop */}
          <div className="flex items-center space-x-4">
            

            
            <button onClick={()=>window.location.href='/auth/login'} className="text-neutral-600 whitespace-nowrap break-words dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors hidden md:block">
              {t('login')}
            </button>
            
            <button onClick={()=>window.location.href='/auth/register'}  className="btn-primary whitespace-nowrap break-words text-white px-6 py-3 rounded-lg font-semibold">
              {t('startFree')}
            </button>
                        {/* Sélecteur de langue avec le design demandé partie du desktop */}
            <div className="relative mr-4 hidden lg:flex" ref={languageRefDesktop}>
              <button
                onClick={() => setIsLanguageOpenDesktop(!isLanguageOpenDesktop)}
                className="px-1.5 py-0.5 rounded-full border-none flex items-center justify-center bg-transparent hover:bg-primary/20"
              >
                {/* Conteneur globe + drapeau */}
                <div className="relative w-8 h-6 flex items-center justify-center">
                  {/* Globe */}
                  <i className="text-3xl fa-solid fa-earth-americas dark:text-neutral-300" style={{ fontStyle: 'normal' }}></i>

                  {/* Drapeau en petit en haut à droite */}
                  <span className="absolute -top-5 -right-1 text-[24px]">
                    {language === "fr" && <img className='w-8' src='https://www.svgrepo.com/show/405485/flag-for-flag-france.svg'/>}
                    {language === "ar" && <img className='w-8'  src='https://www.svgrepo.com/show/405555/flag-for-flag-morocco.svg'/>}
                    {language === "en" && <img className='w-8'  src='https://www.svgrepo.com/show/405648/flag-for-flag-us-outlying-islands.svg'/>}
                  </span>
                </div>
              </button>
              
              {isLanguageOpenDesktop  && (
                <div className="absolute right-0 mt-10 w-40 bg-white dark:bg-slate-800 rounded-md shadow-lg overflow-hidden z-50 border border-neutral-200 dark:border-slate-700">
                  <button
                    className="w-full px-4 py-2 dark:text-neutral-300 hover:bg-primary/20 text-left text-sm transition-colors flex items-center"
                    onClick={() => handleLanguageChange("fr",true)}
                  >
                    <i className="mr-2 text-lg" style={{ fontStyle: 'normal' }}><img className='w-6' src='https://www.svgrepo.com/show/405485/flag-for-flag-france.svg'/></i> Français
                  </button>
                  <button
                    className="w-full px-4 py-2 dark:text-neutral-300 hover:bg-primary/20 text-left text-sm transition-colors flex items-center"
                    onClick={() => handleLanguageChange("ar",true)}
                  >
                    <i className="mr-2 text-lg" style={{ fontStyle: 'normal' }}><img className='w-6' src='https://www.svgrepo.com/show/405555/flag-for-flag-morocco.svg'/></i> العربية
                  </button>
                  <button
                    className="w-full px-4 py-2 dark:text-neutral-300 hover:bg-primary/20 text-left text-sm transition-colors flex items-center"
                    onClick={() => handleLanguageChange("en",true)}
                  >
                    <i className="mr-2 text-lg" style={{ fontStyle: 'normal' }}><img className='w-6' src='https://www.svgrepo.com/show/405648/flag-for-flag-us-outlying-islands.svg'/></i> English
                  </button>
                </div>
              )}
            </div>

            {/* Nouveau Toggle Dark Mode avec le design demandé */}
            <label className="theme-switch mr-4">
              <input 
                type="checkbox" 
                className="theme-switch__checkbox" 
                checked={darkMode}
                onChange={toggleDarkMode}
              />
              <div className="theme-switch__container">
                <div className="theme-switch__clouds"></div>
                <div className="theme-switch__stars-container">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 55" fill="none">
                    <path fillRule="evenodd" clipRule="evenodd" d="M135.831 3.00688C135.055 3.85027 134.111 4.29946 133 4.35447C134.111 4.40947 135.055 4.85867 135.831 5.71123C136.607 6.55462 136.996 7.56303 136.996 8.72727C136.996 7.95722 137.172 7.25134 137.525 6.59129C137.886 5.93124 138.372 5.39954 138.98 5.00535C139.598 4.60199 140.268 4.39114 141 4.35447C139.88 4.2903 138.936 3.85027 138.160 3.00688C137.384 2.16348 136.996 1.16425 136.996 0C136.996 1.16425 136.607 2.16348 135.831 3.00688ZM31 23.3545C32.1114 23.2995 33.0551 22.8503 33.8313 22.0069C34.6075 21.1635 34.9956 20.1642 34.9956 19C34.9956 20.1642 35.3837 21.1635 36.1599 22.0069C36.9361 22.8503 37.8798 23.2903 39 23.3545C38.2679 23.3911 37.5976 23.602 36.9802 24.0053C36.3716 24.3995 35.8864 24.9312 35.5248 25.5913C35.172 26.2513 34.9956 26.9572 34.9956 27.7273C34.9956 26.563 34.6075 25.5546 33.8313 24.7112C33.0551 23.8587 32.1114 23.4095 31 23.3545ZM0 36.3545C1.11136 36.2995 2.05513 35.8503 2.83131 35.0069C3.6075 34.1635 3.99559 33.1642 3.99559 32C3.99559 33.1642 4.38368 34.1635 5.15987 35.0069C5.93605 35.8503 6.87982 36.2903 8 36.3545C7.26792 36.3911 6.59757 36.602 5.98015 37.0053C5.37155 37.3995 4.88644 37.9312 4.52481 38.5913C4.172 39.2513 3.99559 39.9572 3.99559 40.7273C3.99559 39.563 3.6075 38.5546 2.83131 37.7112C2.05513 36.8587 1.11136 36.4095 0 36.3545ZM56.8313 24.0069C56.0551 24.8503 55.1114 25.2995 54 25.3545C55.1114 25.4095 56.0551 25.8587 56.8313 26.7112C57.6075 27.5546 57.9956 28.563 57.9956 29.7273C57.9956 28.9572 58.172 28.2513 58.5248 27.5913C58.8864 26.9312 59.3716 26.3995 59.9802 26.0053C60.5976 25.602 61.2679 25.3911 62 25.3545C60.8798 25.2903 59.9361 24.8503 59.1599 24.0069C58.3837 23.1635 57.9956 22.1642 57.9956 21C57.9956 22.1642 57.6075 23.1635 56.8313 24.0069ZM81 25.3545C82.1114 25.2995 83.0551 24.8503 83.8313 24.0069C84.6075 23.1635 84.9956 22.1642 84.9956 21C84.9956 22.1642 85.3837 23.1635 86.1599 24.0069C86.9361 24.8503 87.8798 25.2903 89 25.3545C88.2679 25.3911 87.5976 25.602 86.9802 26.0053C86.3716 26.3995 85.8864 26.9312 85.5248 27.5913C85.172 28.2513 84.9956 28.9572 84.9956 29.7273C84.9956 28.563 84.6075 27.5546 83.8313 26.7112C83.0551 25.8587 82.1114 25.4095 81 25.3545ZM136 36.3545C137.111 36.2995 138.055 35.8503 138.831 35.0069C139.607 34.1635 139.996 33.1642 139.996 32C139.996 33.1642 140.384 34.1635 141.16 35.0069C141.936 35.8503 142.88 36.2903 144 36.3545C143.268 36.3911 142.598 36.602 141.98 37.0053C141.372 37.3995 140.886 37.9312 140.525 38.5913C140.172 39.2513 139.996 39.9572 139.996 40.7273C139.996 39.563 139.607 38.5546 138.831 37.7112C138.055 36.8587 137.111 36.4095 136 36.3545ZM101.831 49.0069C101.055 49.8503 100.111 50.2995 99 50.3545C100.111 50.4095 101.055 50.8587 101.831 51.7112C102.607 52.5546 102.996 53.563 102.996 54.7273C102.996 53.9572 103.172 53.2513 103.525 52.5913C103.886 51.9312 104.372 51.3995 104.98 51.0053C105.598 50.602 106.268 50.3911 107 50.3545C105.88 50.2903 104.936 49.8503 104.160 49.0069C103.384 48.1635 102.996 47.1642 102.996 46C102.996 47.1642 102.607 48.1635 101.831 49.0069Z" fill="currentColor"></path>
                  </svg>
                </div>
                <div className="theme-switch__circle-container">
                  <div className="theme-switch__sun-moon-container">
                    <div className="theme-switch__moon">
                      <div className="theme-switch__spot"></div>
                      <div className="theme-switch__spot"></div>
                      <div className="theme-switch__spot"></div>
                    </div>
                  </div>
                </div>
              </div>
            </label>

            {/* Styles pour le theme switch */}
            <style jsx>{`
              .theme-switch {
                --toggle-size: 10px;
                --container-width: 5.625em;
                --container-height: 2.5em;
                --container-radius: 6.25em;
                --container-light-bg: #3D7EAE;
                --container-night-bg: #1D1F2C;
                --circle-container-diameter: 3.375em;
                --sun-moon-diameter: 2.125em;
                --sun-bg: #ECCA2F;
                --moon-bg: #C4C9D1;
                --spot-color: #959DB1;
                --circle-container-offset: calc((var(--circle-container-diameter) - var(--container-height)) / 2 * -1);
                --stars-color: #fff;
                --clouds-color: #F3FDFF;
                --back-clouds-color: #AACADF;
                --transition: .5s cubic-bezier(0, -0.02, 0.4, 1.25);
                --circle-transition: .3s cubic-bezier(0, -0.02, 0.35, 1.17);
              }

              .theme-switch, .theme-switch *, .theme-switch *::before, .theme-switch *::after {
                box-sizing: border-box;
                margin: 0;
                padding: 0;
                font-size: var(--toggle-size);
              }

              .theme-switch__container {
                width: var(--container-width);
                height: var(--container-height);
                background-color: var(--container-light-bg);
                border-radius: var(--container-radius);
                overflow: hidden;
                cursor: pointer;
                box-shadow: 0em -0.062em 0.062em rgba(0, 0, 0, 0.25), 0em 0.062em 0.125em rgba(255, 255, 255, 0.94);
                transition: var(--transition);
                position: relative;
              }

              .theme-switch__container::before {
                content: "";
                position: absolute;
                z-index: 1;
                inset: 0;
                box-shadow: 0em 0.05em 0.187em rgba(0, 0, 0, 0.25) inset, 0em 0.05em 0.187em rgba(0, 0, 0, 0.25) inset;
                border-radius: var(--container-radius)
              }

              .theme-switch__checkbox {
                display: none;
              }

              .theme-switch__circle-container {
                width: var(--circle-container-diameter);
                height: var(--circle-container-diameter);
                background-color: rgba(255, 255, 255, 0.1);
                position: absolute;
                left: var(--circle-container-offset);
                top: var(--circle-container-offset);
                border-radius: var(--container-radius);
                box-shadow: inset 0 0 0 3.375em rgba(255, 255, 255, 0.1), inset 0 0 0 3.375em rgba(255, 255, 255, 0.1), 0 0 0 0.625em rgba(255, 255, 255, 0.1), 0 0 0 1.25em rgba(255, 255, 255, 0.1);
                display: flex;
                transition: var(--circle-transition);
                pointer-events: none;
              }

              .theme-switch__sun-moon-container {
                pointer-events: auto;
                position: relative;
                z-index: 2;
                width: var(--sun-moon-diameter);
                height: var(--sun-moon-diameter);
                margin: auto;
                border-radius: var(--container-radius);
                background-color: var(--sun-bg);
                box-shadow: 0.062em 0.062em 0.062em 0em rgba(254, 255, 239, 0.61) inset, 0em -0.062em 0.062em 0em #a1872a inset;
                filter: drop-shadow(0.062em 0.125em 0.125em rgba(0, 0, 0, 0.25)) drop-shadow(0em 0.062em 0.125em rgba(0, 0, 0, 0.25));
                overflow: hidden;
                transition: var(--transition);
              }

              .theme-switch__moon {
                transform: translateX(100%);
                width: 100%;
                height: 100%;
                background-color: var(--moon-bg);
                border-radius: inherit;
                box-shadow: 0.062em 0.062em 0.062em 0em rgba(254, 255, 239, 0.61) inset, 0em -0.062em 0.062em 0em #969696 inset;
                transition: var(--transition);
                position: relative;
              }

              .theme-switch__spot {
                position: absolute;
                top: 0.75em;
                left: 0.312em;
                width: 0.75em;
                height: 0.75em;
                border-radius: var(--container-radius);
                background-color: var(--spot-color);
                box-shadow: 0em 0.0312em 0.062em rgba(0, 0, 0, 0.25) inset;
              }

              .theme-switch__spot:nth-of-type(2) {
                width: 0.375em;
                height: 0.375em;
                top: 0.937em;
                left: 1.375em;
              }

              .theme-switch__spot:nth-last-of-type(3) {
                width: 0.25em;
                height: 0.25em;
                top: 0.312em;
                left: 0.812em;
              }

              .theme-switch__clouds {
                width: 1.25em;
                height: 1.25em;
                background-color: var(--clouds-color);
                border-radius: var(--container-radius);
                position: absolute;
                bottom: -0.625em;
                left: 0.312em;
                box-shadow: 0.937em 0.312em var(--clouds-color), -0.312em -0.312em var(--back-clouds-color), 1.437em 0.375em var(--clouds-color), 0.5em -0.125em var(--back-clouds-color), 2.187em 0 var(--clouds-color), 1.25em -0.062em var(--back-clouds-color), 2.937em 0.312em var(--clouds-color), 2em -0.312em var(--back-clouds-color), 3.625em -0.062em var(--clouds-color), 2.625em 0em var(--back-clouds-color), 4.5em -0.312em var(--clouds-color), 3.375em -0.437em var(--back-clouds-color), 4.625em -1.75em 0 0.437em var(--clouds-color), 4em -0.625em var(--back-clouds-color), 4.125em -2.125em 0 0.437em var(--back-clouds-color);
                transition: 0.5s cubic-bezier(0, -0.02, 0.4, 1.25);
              }

              .theme-switch__stars-container {
                position: absolute;
                color: var(--stars-color);
                top: -100%;
                left: 0.312em;
                width: 2.75em;
                height: auto;
                transition: var(--transition);
              }

              /* actions */
              .theme-switch__checkbox:checked + .theme-switch__container {
                background-color: var(--container-night-bg);
              }

              .theme-switch__checkbox:checked + .theme-switch__container .theme-switch__circle-container {
                left: calc(100% - var(--circle-container-offset) - var(--circle-container-diameter));
              }

              .theme-switch__checkbox:checked + .theme-switch__container .theme-switch__circle-container:hover {
                left: calc(100% - var(--circle-container-offset) - var(--circle-container-diameter) - 0.187em)
              }

              .theme-switch__circle-container:hover {
                left: calc(var(--circle-container-offset) + 0.187em);
              }

              .theme-switch__checkbox:checked + .theme-switch__container .theme-switch__moon {
                transform: translate(0);
              }

              .theme-switch__checkbox:checked + .theme-switch__container .theme-switch__clouds {
                bottom: -4.062em;
              }

              .theme-switch__checkbox:checked + .theme-switch__container .theme-switch__stars-container {
                top: 50%;
                transform: translateY(-50%);
              }
            `}</style>
            
            <button
              className="lg:hidden text-neutral-600 dark:text-neutral-300"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? (
                <i className="text-xl" style={{ fontStyle: 'normal' }}>✕</i>
              ) : (
                <i className="text-xl" style={{ fontStyle: 'normal' }}>☰</i>
              )}
            </button>
          </div>
        </div>
      </div>
      
{/* Menu Mobile */}
<div
  className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
    isOpen ? "max-h-96 opacity-100 translate-y-0" : "max-h-0 opacity-0 -translate-y-5"
  } bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800`}
>
  <div className="px-4 py-6 space-y-4">
      {navItems.map((item) => (
        item.href.startsWith('#') ? (
          <a
            key={item.key}
            href={item.href}
            onClick={() => setIsOpen(false)}
            className="block text-neutral-600 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors"
          >
            {t(item.key)}
          </a>
        ) : (
          <Link
            key={item.key}
            to={item.href}
            onClick={() => setIsOpen(false)}
            className="block text-neutral-600 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors"
          >
            {t(item.key)}
          </Link>
        )
      ))}


    {/* Sélecteur de langue pour mobile seulement */}
    <div className="relative" ref={languageRefMobile}>
      <button
        onClick={() => setIsLanguageOpenMobile(!isLanguageOpenMobile)}
        className="px-1.5 py-0.5  rounded-full border-none flex items-center justify-center bg-transparent hover:bg-primary/20 w-full"
      >
        <div className="relative w-8 h-6 flex items-center justify-center">
          <i className="text-xl fa-solid fa-earth-americas dark:text-neutral-300" style={{ fontStyle: 'normal' }}></i>
          <span className="absolute -top-1 -right-1 text-[20px]">
            {language === "fr" && <img className='w-5' src='https://www.svgrepo.com/show/405485/flag-for-flag-france.svg'/>}
            {language === "ar" && <img className='w-5' src='https://www.svgrepo.com/show/405555/flag-for-flag-morocco.svg'/>}
            {language === "en" && <img className='w-5' src='https://www.svgrepo.com/show/405648/flag-for-flag-us-outlying-islands.svg'/>}
          </span>
        </div>
      </button>

      {isLanguageOpenMobile  && (
        <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-slate-800 rounded-md shadow-lg overflow-hidden z-50 border border-neutral-200 dark:border-slate-700">
          <button
            className="w-full px-4 py-2 dark:text-neutral-300 hover:bg-primary/20 text-left text-sm transition-colors flex items-center"
            onClick={() => handleLanguageChange("fr",false)}
          >
            🇫🇷 Français
          </button>
          <button
            className="w-full px-4 py-2 dark:text-neutral-300 hover:bg-primary/20 text-left text-sm transition-colors flex items-center"
            onClick={() => handleLanguageChange("ar",false)}
          >
            🇲🇦 العربية
          </button>
          <button
            className="w-full px-4 py-2 dark:text-neutral-300 hover:bg-primary/20 text-left text-sm transition-colors flex items-center"
            onClick={() => handleLanguageChange("en",false)}
          >
            🇺🇸 English
          </button>
        </div>
      )}
    </div>

    <button onClick={()=>window.location.href='/auth/register'}  className="w-full btn-primary text-white px-6 py-3 rounded-lg font-semibold">
      {t('startFree')}
    </button>
    <button onClick={()=>window.location.href='/auth/login'}  className="w-full text-neutral-600 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors">
      {t('login')}
    </button>
  </div>
</div>

    </nav>
  );
};

export default Navbar;
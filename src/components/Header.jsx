import { useState, useEffect, useRef } from "react";
import { Search, Upload, Menu, X, User, Globe } from "lucide-react";

export default function Header() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const dropdownRef = useRef();
  const langRef = useRef();
  const [language, setLanguage] = useState("English");

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
      if (langRef.current && !langRef.current.contains(e.target)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    window.location.href = "/";
  };

  const languages = ["English", "Português (BR)", "Español", "Français", "Deutsch", "日本語"];

  return (
    <header className="navbar bg-base-300/80 backdrop-blur px-6 shadow-sm relative z-[50]">
      <div className="navbar-start gap-2">
        <button
          className="btn btn-ghost btn-circle lg:hidden"
          onClick={() => setIsDrawerOpen(!isDrawerOpen)}
        >
          <Menu className="h-6 w-6" />
        </button>

        <a href="/" className="flex items-center">
          <img
            src="https://static.itch.io/images/logo-black-new.svg"
            className="h-10 w-auto pointer-events-none"
            alt="logo"
          />
        </a>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-2 text-sm font-medium">
          <li><a>Games</a></li>
          <li><a href="/gamejams">Game Jams</a></li>
          <li><a>Community</a></li>
          <li><a>Developer Logs</a></li>
          <li>
            <a className="flex items-center gap-2 font-semibold">
              <Upload className="w-4 h-4" />
              Upload Game
            </a>
          </li>
        </ul>
      </div>

      <div className="navbar-end hidden lg:flex items-center gap-4">

        {/* Search */}
        <div className="flex items-center input input-bordered w-56 px-2 rounded-lg">
          <input type="text" placeholder="Search" className="w-full bg-base-100" />
          <Search className="w-5 h-5 cursor-pointer opacity-70 hover:opacity-100" />
        </div>

        {/* Language Selector */}
        <div className="dropdown dropdown-end" ref={langRef}>
          <button
            onClick={() => setIsLangOpen(!isLangOpen)}
            className="btn btn-ghost gap-2 flex items-center rounded-lg px-3 py-2 hover:bg-base-200 transition"
          >
            <Globe className="w-5 h-5" />
            <span className="hidden md:inline">{language}</span>
          </button>

          {isLangOpen && (
            <ul className="dropdown-content menu bg-base-100 rounded-lg shadow-xl border border-base-200 w-44 z-[9999] animate-fade-in">
              {languages.map((lang) => (
                <li key={lang}>
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-base-200 transition"
                    onClick={() => {
                      setLanguage(lang);
                      setIsLangOpen(false);
                    }}
                  >
                    {lang}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Login / Register / Profile */}
        {!user ? (
          <div className="flex items-center gap-3">
            <a href="/login" className="btn btn-outline">Login</a>
            <a href="/signup" className="btn btn-primary">Register</a>
          </div>
        ) : (
          <div className="dropdown dropdown-end" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="btn btn-ghost gap-2 flex items-center rounded-full px-4 py-2 hover:bg-base-200 transition"
            >
              <User className="w-5 h-5" />
              <span className="hidden md:inline font-medium">{user.username}</span>
            </button>

            {isDropdownOpen && (
              <div className="dropdown-content bg-base-100 rounded-xl shadow-xl border border-base-200 w-64 z-[9999] overflow-hidden animate-fade-in">
                <div className="px-4 py-3">
                  <ul className="space-y-1">
                    <li><a href="#" className="block px-3 py-2 rounded-md hover:bg-base-200 transition">Profile</a></li>
                    <li><a href="/user/settings" className="block px-3 py-2 rounded-md hover:bg-base-200 transition">Settings</a></li>
                    <li>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-3 py-2 rounded-md hover:bg-base-200 transition"
                      >
                        Log out
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Drawer Mobile */}
      {isDrawerOpen && (
        <div className="absolute top-full left-0 w-screen bg-base-100 z-[9999] shadow-md flex flex-col p-4 gap-4">
          <div className="flex justify-between items-center">
            <span className="text-lg font-bold">Menu</span>
            <button
              className="btn btn-ghost btn-circle"
              onClick={() => setIsDrawerOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <ul className="flex flex-col gap-3">
            <li><a className="text-base">Games</a></li>
            <li><a className="text-base">Game Jams</a></li>
            <li><a className="text-base">Community</a></li>
            <li><a className="text-base">Developer Logs</a></li>
            <li>
              <a className="flex items-center gap-2 font-semibold bg-base-200 rounded-lg py-2 px-3">
                <Upload className="w-5 h-5" />
                Upload Game
              </a>
            </li>
          </ul>

          <div className="flex items-center gap-2 w-full mt-2">
            <input
              type="text"
              placeholder="Search"
              className="input input-bordered w-full rounded-lg"
            />
            <button className="btn btn-square btn-ghost">
              <Search className="w-5 h-5" />
            </button>
          </div>

          {!user ? (
            <div className="flex flex-col gap-2 mt-2">
              <a className="btn btn-outline w-full" href="/login">Login</a>
              <a href="/signup" className="btn btn-primary w-full">Register</a>
            </div>
          ) : (
            <div className="flex flex-col gap-2 mt-2">
              <a href="/profile" className="btn btn-ghost w-full flex items-center gap-2">
                <User className="w-4 h-4" /> {user.username}
              </a>
            </div>
          )}
        </div>
      )}
    </header>
  );
}

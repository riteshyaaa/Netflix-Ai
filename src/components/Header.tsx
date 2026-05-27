import React, { useEffect, useState } from "react";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useNavigate, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { LOGO, SUPPORTED_LANGUAGES } from "../utils/constants";
import { addUser, removeUser } from "../utils/userSlice";
import { toggleGptSearch } from "../utils/gptSlice";
import { changeLanguage } from "../utils/configLanguage";
import type { RootState } from "../utils/appStore";

const Header: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const user = useSelector((store: RootState) => store.user);
  const showGptSearch = useSelector((store: RootState) => store.gpt.showGptSearch);

  const handleSignOut = (): void => {
    signOut(auth)
      .then(() => {})
      .catch(() => {
        navigate("/error");
      });
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName, photoURL } = user;
        dispatch(addUser({ uid, email, displayName, photoURL }));
        navigate("/browse");
      } else {
        dispatch(removeUser());
        navigate("/");
      }
    });
    return () => unsubscribe();
  }, []);

  const handleGptSearchClick = (): void => {
    dispatch(toggleGptSearch());
    setIsMobileMenuOpen(false);
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    dispatch(changeLanguage(e.target.value));
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 px-4 md:px-8 w-full py-2 bg-gradient-to-b from-black via-black/80 to-transparent z-50"
      role="banner"
    >
      <div className="flex justify-between items-center max-w-screen-2xl mx-auto">
        <Link to="/browse" aria-label="Netflix AI Home">
          <img className="w-24 xs:w-28 md:w-36" src={LOGO} alt="Netflix AI Logo" />
        </Link>

        {user && (
          <>
            {/* Mobile menu button */}
            <button
              className="md:hidden text-white p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>

            {/* Desktop navigation */}
            <nav className="hidden md:flex items-center gap-3" aria-label="Main navigation">
              <Link to="/browse" className="text-gray-300 hover:text-white text-sm transition-colors">
                Home
              </Link>
              <Link to="/search" className="text-gray-300 hover:text-white text-sm transition-colors">
                Search
              </Link>
              <Link to="/watchlist" className="text-gray-300 hover:text-white text-sm transition-colors">
                My List
              </Link>

              {showGptSearch && (
                <select
                  className="p-1.5 bg-gray-900 text-white text-sm rounded-md border border-gray-600"
                  onChange={handleLanguageChange}
                  aria-label="Select language"
                >
                  {SUPPORTED_LANGUAGES.map((lang) => (
                    <option key={lang.identifier} value={lang.identifier}>
                      {lang.name}
                    </option>
                  ))}
                </select>
              )}

              <button
                className="py-1.5 px-4 bg-purple-700 text-white text-sm rounded-lg hover:bg-purple-600 transition-colors"
                onClick={handleGptSearchClick}
              >
                {showGptSearch ? "Browse" : "AI Search"}
              </button>

              <img
                className="w-8 h-8 rounded-md object-cover"
                alt={`${user.displayName || "User"} avatar`}
                src={user.photoURL || ""}
              />

              <button
                className="text-gray-300 hover:text-red-400 text-sm transition-colors"
                onClick={handleSignOut}
                aria-label="Sign out"
              >
                Sign Out
              </button>
            </nav>

            {/* Mobile navigation */}
            {isMobileMenuOpen && (
              <nav
                className="absolute top-full left-0 right-0 bg-black/95 border-t border-gray-800 p-4 md:hidden animate-fade-in"
                aria-label="Mobile navigation"
              >
                <div className="flex flex-col gap-4">
                  <Link
                    to="/browse"
                    className="text-gray-300 hover:text-white text-base py-2 border-b border-gray-800"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Home
                  </Link>
                  <Link
                    to="/search"
                    className="text-gray-300 hover:text-white text-base py-2 border-b border-gray-800"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Search
                  </Link>
                  <Link
                    to="/watchlist"
                    className="text-gray-300 hover:text-white text-base py-2 border-b border-gray-800"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    My List
                  </Link>

                  <button
                    className="w-full py-2 px-4 bg-purple-700 text-white rounded-lg hover:bg-purple-600 transition-colors text-left"
                    onClick={handleGptSearchClick}
                  >
                    {showGptSearch ? "Browse Movies" : "AI Search"}
                  </button>

                  {showGptSearch && (
                    <select
                      className="p-2 bg-gray-900 text-white rounded-md border border-gray-600"
                      onChange={handleLanguageChange}
                      aria-label="Select language"
                    >
                      {SUPPORTED_LANGUAGES.map((lang) => (
                        <option key={lang.identifier} value={lang.identifier}>
                          {lang.name}
                        </option>
                      ))}
                    </select>
                  )}

                  <div className="flex items-center justify-between pt-2 border-t border-gray-800">
                    <div className="flex items-center gap-3">
                      <img
                        className="w-8 h-8 rounded-md object-cover"
                        alt={`${user.displayName || "User"} avatar`}
                        src={user.photoURL || ""}
                      />
                      <span className="text-white text-sm">{user.displayName || user.email}</span>
                    </div>
                    <button
                      className="text-red-400 hover:text-red-300 text-sm font-medium"
                      onClick={handleSignOut}
                      aria-label="Sign out"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              </nav>
            )}
          </>
        )}
      </div>
    </header>
  );
};

export default Header;

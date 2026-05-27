import React, { useState, useRef } from "react";
import Header from "./Header";
import { checkValidData } from "../utils/validate";
import { auth } from "../utils/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { addUser } from "../utils/userSlice";
import { useDispatch } from "react-redux";
import { BG_URL, USER_AVATAR } from "../utils/constants";

const Login: React.FC = () => {
  const [isSignIn, setIsSignIn] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const dispatch = useDispatch();

  const name = useRef<HTMLInputElement>(null);
  const email = useRef<HTMLInputElement>(null);
  const password = useRef<HTMLInputElement>(null);

  const handleBtnClick = async (): Promise<void> => {
    const message = checkValidData(
      email.current?.value || "",
      password.current?.value || ""
    );
    setErrorMessage(message);
    if (message) return;

    setIsLoading(true);

    try {
      if (!isSignIn) {
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          email.current!.value,
          password.current!.value
        );
        const user = userCredential.user;
        await updateProfile(user, {
          displayName: name.current?.value || "User",
          photoURL: USER_AVATAR,
        });
        const { uid, email: userEmail, displayName, photoURL } = auth.currentUser!;
        dispatch(addUser({ uid, email: userEmail, displayName, photoURL }));
      } else {
        await signInWithEmailAndPassword(auth, email.current!.value, password.current!.value);
      }
    } catch (error) {
      setErrorMessage((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleSignIn = (): void => {
    setIsSignIn(!isSignIn);
    setErrorMessage(null);
  };

  return (
    <div className="relative min-h-screen" id="main-content">
      <Header />
      <div className="absolute inset-0" aria-hidden="true">
        <img className="w-full h-full object-cover" src={BG_URL} alt="" />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <main className="relative z-10 flex items-center justify-center min-h-screen px-4 py-20">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="w-full max-w-md p-6 sm:p-8 md:p-12 bg-black/85 text-white rounded-lg animate-fade-in"
          aria-labelledby="auth-heading"
        >
          <h1 id="auth-heading" className="font-bold text-2xl md:text-3xl text-white mb-6">
            {isSignIn ? "Sign In" : "Sign Up"}
          </h1>

          {!isSignIn && (
            <div className="mb-4">
              <label htmlFor="name-input" className="sr-only">
                Full Name
              </label>
              <input
                id="name-input"
                ref={name}
                type="text"
                placeholder="Full Name"
                className="p-3 sm:p-4 w-full bg-gray-700/80 rounded-md border border-gray-600 focus:outline-none focus:border-white focus:ring-1 focus:ring-white text-sm sm:text-base"
                aria-required="true"
              />
            </div>
          )}

          <div className="mb-4">
            <label htmlFor="email-input" className="sr-only">
              Email Address
            </label>
            <input
              id="email-input"
              ref={email}
              type="email"
              placeholder="Email Address"
              className="p-3 sm:p-4 w-full bg-gray-700/80 rounded-md border border-gray-600 focus:outline-none focus:border-white focus:ring-1 focus:ring-white text-sm sm:text-base"
              autoComplete="email"
              aria-required="true"
              aria-invalid={errorMessage?.includes("Email") ? "true" : "false"}
            />
          </div>

          <div className="mb-4">
            <label htmlFor="password-input" className="sr-only">
              Password
            </label>
            <input
              id="password-input"
              ref={password}
              type="password"
              placeholder="Password"
              className="p-3 sm:p-4 w-full bg-gray-700/80 rounded-md border border-gray-600 focus:outline-none focus:border-white focus:ring-1 focus:ring-white text-sm sm:text-base"
              autoComplete={isSignIn ? "current-password" : "new-password"}
              aria-required="true"
              aria-invalid={errorMessage?.includes("Password") ? "true" : "false"}
              aria-describedby="password-hint"
            />
            {!isSignIn && (
              <p id="password-hint" className="text-gray-400 text-xs mt-1">
                8+ characters with uppercase, lowercase, and a number
              </p>
            )}
          </div>

          {errorMessage && (
            <div className="bg-red-900/30 border border-red-500/50 rounded-md p-3 mb-4" role="alert" aria-live="polite">
              <p className="text-red-400 text-sm">{errorMessage}</p>
            </div>
          )}

          <button
            type="submit"
            className="p-3 sm:p-4 mt-2 bg-red-700 w-full rounded-lg font-semibold hover:bg-red-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
            onClick={handleBtnClick}
            disabled={isLoading}
            aria-busy={isLoading}
          >
            {isLoading ? "Please wait..." : isSignIn ? "Sign In" : "Sign Up"}
          </button>

          <p
            className="py-4 cursor-pointer text-gray-300 hover:text-white transition-colors text-sm sm:text-base text-center"
            onClick={toggleSignIn}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && toggleSignIn()}
          >
            {isSignIn ? "New to Netflix? Sign Up Now" : "Already registered? Sign In Now"}
          </p>
        </form>
      </main>
    </div>
  );
};

export default Login;

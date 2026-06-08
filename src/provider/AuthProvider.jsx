"use client";

import React, { createContext, useEffect } from "react";
import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { app } from "@/firebase/firebase.config";
import axios from "axios";
import { useDispatch } from "react-redux";
import {
  setUser as setUserAction,
  setRole,
  setAuthLoading,
  setRoleLoading,
  clearAuth,
} from "@/redux/features/auth/authSlice";

// Context now only carries the imperative auth *methods*; reactive state
// (user, role, loading) lives in the Redux store.
export const AuthContext = createContext();
const auth = getAuth(app);

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// Keep only serializable fields in Redux.
const serializeUser = (fbUser, overrides = {}) =>
  fbUser
    ? {
        uid: fbUser.uid,
        email: fbUser.email,
        displayName: fbUser.displayName,
        photoURL: fbUser.photoURL,
        ...overrides,
      }
    : null;

const AuthProvider = ({ children }) => {
  const dispatch = useDispatch();
  const provider = new GoogleAuthProvider();

  // Persist/refresh the user record on the backend using the Firebase ID token.
  const syncUser = async (firebaseUser, fallback = {}) => {
    const idToken = await firebaseUser.getIdToken();
    await axios.post(`${API_URL}/api/users`, {
      idToken,
      email: firebaseUser.email,
      name: fallback.name ?? firebaseUser.displayName,
      photoURL: fallback.photoURL ?? firebaseUser.photoURL,
    });
  };

  // Exchange the Firebase ID token for the backend session cookie.
  const getAndStoreToken = async (firebaseUser) => {
    const idToken = await firebaseUser.getIdToken();
    await axios.post(
      `${API_URL}/api/jwt`,
      { idToken, email: firebaseUser.email },
      { withCredentials: true }
    );
  };

  const fetchRole = async (email) => {
    dispatch(setRoleLoading(true));
    try {
      const res = await axios.get(
        `${API_URL}/api/users/role/${encodeURIComponent(email)}`,
        { withCredentials: true }
      );
      dispatch(setRole(res.data.role || "user"));
    } catch (error) {
      console.error("Role fetch error:", error.message);
      dispatch(setRole("user"));
    } finally {
      dispatch(setRoleLoading(false));
    }
  };

  const refreshRole = async () => {
    if (auth.currentUser?.email) await fetchRole(auth.currentUser.email);
  };

  const createUser = async (email, password, name, photoURL) => {
    dispatch(setAuthLoading(true));
    try {
      const { user } = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(user, { displayName: name, photoURL });
      await syncUser(user, { name, photoURL });
      return user;
    } catch (error) {
      console.error("Email registration error:", error.message);
      throw error;
    } finally {
      dispatch(setAuthLoading(false));
    }
  };

  const createUserGoogle = async () => {
    dispatch(setAuthLoading(true));
    try {
      const result = await signInWithPopup(auth, provider);
      await syncUser(result.user);
      return result.user;
    } catch (error) {
      console.error("Google Sign-In error:", error.message);
      throw error;
    } finally {
      dispatch(setAuthLoading(false));
    }
  };

  const logoutUser = async () => {
    dispatch(setAuthLoading(true));
    await signOut(auth);
    try {
      await axios.get(`${API_URL}/api/logout`, { withCredentials: true });
    } catch (error) {
      console.error("Logout error:", error.message);
    }
    dispatch(clearAuth());
  };

  const updateUser = (updatedData) => updateProfile(auth.currentUser, updatedData);

  const signInUser = async (email, password) => {
    dispatch(setAuthLoading(true));
    const cred = await signInWithEmailAndPassword(auth, email, password);
    // Set the backend session cookie BEFORE the caller navigates, otherwise the
    // dashboard proxy sees no cookie and bounces back to login.
    try {
      await getAndStoreToken(cred.user);
    } catch (e) {
      console.error("Token exchange after login failed:", e.message);
    }
    return cred;
  };

  const resetPassword = (email) => {
    dispatch(setAuthLoading(true));
    return sendPasswordResetEmail(auth, email);
  };

  // Compatibility wrappers so existing callers (`setUser`, `setLoading`) keep working.
  const setUser = (value) =>
    dispatch(
      setUserAction(
        value && typeof value === "object" && !value.uid
          ? value // already a plain object
          : serializeUser(value)
      )
    );
  const setLoading = (value) => dispatch(setAuthLoading(value));

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        // Set the session cookie BEFORE exposing the user, so authenticated
        // queries never fire before the cookie exists.
        try {
          await getAndStoreToken(currentUser);
        } catch (error) {
          console.error("Token exchange error:", error.message);
        }
        dispatch(setUserAction(serializeUser(currentUser)));
        await fetchRole(currentUser.email);
        dispatch(setAuthLoading(false));
      } else {
        dispatch(clearAuth());
      }
    });
    return () => unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const authMethods = {
    createUser,
    createUserGoogle,
    signInUser,
    logoutUser,
    updateUser,
    resetPassword,
    refreshRole,
    setUser,
    setLoading,
  };

  return (
    <AuthContext.Provider value={authMethods}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;

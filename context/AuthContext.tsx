"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { User, onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import {
  AdminProfile,
  CustomerProfile,
  UserDeviceSummary,
  WaitlistEntry,
  fetchUserDevices,
  getCustomerDisplayName,
} from "@/lib/userDevices";

interface AuthContextValue {
  user: User | null;
  admin: AdminProfile | null;
  isAdmin: boolean;
  customerId: string | null;
  customer: CustomerProfile | null;
  customers: CustomerProfile[];
  waitlist: WaitlistEntry[];
  waitlistError: boolean;
  displayName: string;
  devices: UserDeviceSummary[];
  loading: boolean;
  devicesLoading: boolean;
  devicesError: boolean;
  refreshDevices: () => Promise<void>;
  removeWaitlistEntry: (id: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  admin: null,
  isAdmin: false,
  customerId: null,
  customer: null,
  customers: [],
  waitlist: [],
  waitlistError: false,
  displayName: "User",
  devices: [],
  loading: true,
  devicesLoading: false,
  devicesError: false,
  refreshDevices: async () => {},
  removeWaitlistEntry: async () => {},
  logout: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [admin, setAdmin] = useState<AdminProfile | null>(null);
  const [customerId, setCustomerId] = useState<string | null>(null);
  const [customer, setCustomer] = useState<CustomerProfile | null>(null);
  const [customers, setCustomers] = useState<CustomerProfile[]>([]);
  const [waitlist, setWaitlist] = useState<WaitlistEntry[]>([]);
  const [waitlistError, setWaitlistError] = useState(false);
  const [devices, setDevices] = useState<UserDeviceSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [devicesLoading, setDevicesLoading] = useState(false);
  const [devicesError, setDevicesError] = useState(false);

  const loadUserScope = useCallback(async (firebaseUser: User) => {
    setDevicesLoading(true);
    setDevicesError(false);
    setWaitlistError(false);
    try {
      const result = await fetchUserDevices(firebaseUser);
      setAdmin(result.admin);
      setCustomerId(result.customerId);
      setCustomer(result.customer);
      setCustomers(result.customers);
      setDevices(result.devices);

      if (result.admin) {
        try {
          const token = await firebaseUser.getIdToken();
          const res = await fetch("/api/admin/waitlist", {
            headers: { Authorization: `Bearer ${token}` },
            cache: "no-store",
          });
          if (!res.ok) throw new Error(`Waitlist HTTP ${res.status}`);
          const data = (await res.json()) as { entries?: WaitlistEntry[] };
          setWaitlist(Array.isArray(data.entries) ? data.entries : []);
        } catch (err) {
          console.warn("Failed to load waitlist entries:", err);
          setWaitlistError(true);
          setWaitlist([]);
        }
      } else {
        setWaitlist([]);
      }
    } catch (err) {
      console.error("Failed to load user devices:", err);
      setDevicesError(true);
      setAdmin(null);
      setCustomerId(null);
      setCustomer(null);
      setCustomers([]);
      setWaitlist([]);
      setDevices([]);
    } finally {
      setDevicesLoading(false);
    }
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        await loadUserScope(firebaseUser);
      } else {
        setAdmin(null);
        setCustomerId(null);
        setCustomer(null);
        setCustomers([]);
        setWaitlist([]);
        setWaitlistError(false);
        setDevices([]);
      }
      setLoading(false);
    });
    return () => unsub();
  }, [loadUserScope]);

  const refreshDevices = useCallback(async () => {
    if (user) {
      await loadUserScope(user);
    }
  }, [user, loadUserScope]);

  const removeWaitlistEntry = useCallback(
    async (id: string) => {
      if (!user) throw new Error("Not authenticated");
      const token = await user.getIdToken();
      const res = await fetch("/api/admin/waitlist", {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });
      if (!res.ok) {
        throw new Error(`Waitlist delete HTTP ${res.status}`);
      }
      setWaitlist((prev) => prev.filter((entry) => entry.id !== id));
    },
    [user]
  );

  const logout = useCallback(async () => {
    await signOut(auth);
  }, []);

  const displayName = getCustomerDisplayName(
    customer,
    admin?.email ?? user?.email
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        admin,
        isAdmin: Boolean(admin),
        customerId,
        customer,
        customers,
        waitlist,
        waitlistError,
        displayName,
        devices,
        loading,
        devicesLoading,
        devicesError,
        refreshDevices,
        removeWaitlistEntry,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

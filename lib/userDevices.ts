import { User } from "firebase/auth";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { db } from "./firebase";

export interface FirestoreTimestamp {
  toDate?: () => Date;
  toMillis?: () => number;
}

export type TimestampValue = FirestoreTimestamp | string | number | Date | null | undefined;

export interface AdminProfile {
  id: string;
  email?: string;
  role?: string;
}

export interface WaitlistEntry {
  id: string;
  name: string;
  email: string;
  joinedAt: string | null;
}

export interface CustomerProfile {
  id: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  status?: string;
  createdAt?: TimestampValue;
  devices?: unknown[];
  uid?: string;
}

export interface UserDeviceSummary {
  id: string;
  name?: string;
  status: "online" | "offline";
  battery?: number;
  firmwareVersion?: string;
  owner?: string;
  ownerName?: string;
  ownerEmail?: string;
  lastSeen?: TimestampValue;
  live?: {
    temperature?: number;
    moisture?: number;
    ph?: number;
    ec?: number;
    n?: number;
    p?: number;
    k?: number;
    battery?: number;
    latitude?: number;
    longitude?: number;
    updatedAt?: TimestampValue;
  };
}

export function extractDeviceIds(devicesField: unknown): string[] {
  if (!Array.isArray(devicesField)) return [];
  const ids = new Set<string>();
  for (const item of devicesField) {
    let idStr = "";
    if (typeof item === "object" && item !== null) {
      const obj = item as Record<string, unknown>;
      if (obj.deviceId) idStr = String(obj.deviceId);
      else if (obj.id) idStr = String(obj.id);
    } else if (item !== null && item !== undefined) {
      idStr = String(item);
    }
    idStr = idStr.trim();
    if (idStr && idStr !== "[object Object]") {
      ids.add(idStr);
    }
  }
  return Array.from(ids);
}

export function getCustomerDisplayName(
  customer: CustomerProfile | null,
  fallbackEmail?: string | null
): string {
  if (customer) {
    const combined = `${customer.firstName || ""} ${customer.lastName || ""}`.trim();
    if (combined) return combined;
    if (customer.name && customer.name.trim()) return customer.name.trim();
  }
  if (fallbackEmail) return fallbackEmail.split("@")[0];
  return "User";
}

export async function findCustomerForUser(
  user: User
): Promise<{ customerId: string; customer: CustomerProfile } | null> {
  // 1. Direct match by document ID === user.uid
  const directSnap = await getDoc(doc(db, "customers", user.uid));
  if (directSnap.exists()) {
    return {
      customerId: directSnap.id,
      customer: { id: directSnap.id, ...directSnap.data() } as CustomerProfile,
    };
  }

  // 2. Match by uid field
  const byUidSnap = await getDocs(
    query(collection(db, "customers"), where("uid", "==", user.uid))
  );
  if (!byUidSnap.empty) {
    const d = byUidSnap.docs[0];
    return {
      customerId: d.id,
      customer: { id: d.id, ...d.data() } as CustomerProfile,
    };
  }

  // 3. Match by email field
  if (user.email) {
    const emailCandidates = Array.from(
      new Set([user.email, user.email.toLowerCase(), user.email.trim()])
    );
    for (const emailVal of emailCandidates) {
      const byEmailSnap = await getDocs(
        query(collection(db, "customers"), where("email", "==", emailVal))
      );
      if (!byEmailSnap.empty) {
        const d = byEmailSnap.docs[0];
        return {
          customerId: d.id,
          customer: { id: d.id, ...d.data() } as CustomerProfile,
        };
      }
    }
  }

  return null;
}

export async function resolveOwnedDeviceIds(
  user: User,
  customerResult?: { customerId: string; customer: CustomerProfile } | null
): Promise<{
  customerId: string | null;
  customer: CustomerProfile | null;
  deviceIds: string[];
}> {
  const resolvedCustomer =
    customerResult !== undefined ? customerResult : await findCustomerForUser(user);

  const ownedIds = new Set<string>();

  if (resolvedCustomer?.customer?.devices) {
    for (const devId of extractDeviceIds(resolvedCustomer.customer.devices)) {
      ownedIds.add(devId);
    }
  }

  // Also check two-way linkage via devices.owner
  const ownerCandidates = Array.from(
    new Set(
      [user.uid, resolvedCustomer?.customerId].filter(
        (v): v is string => Boolean(v)
      )
    )
  );

  for (const ownerId of ownerCandidates) {
    try {
      const ownedSnap = await getDocs(
        query(collection(db, "devices"), where("owner", "==", ownerId))
      );
      ownedSnap.docs.forEach((d) => ownedIds.add(d.id));
    } catch (err) {
      console.warn("Could not query devices by owner:", ownerId, err);
    }
  }

  return {
    customerId: resolvedCustomer?.customerId ?? null,
    customer: resolvedCustomer?.customer ?? null,
    deviceIds: Array.from(ownedIds).sort((a, b) => a.localeCompare(b)),
  };
}

export async function findAdminForUser(user: User): Promise<AdminProfile | null> {
  try {
    const adminSnap = await getDoc(doc(db, "admins", user.uid));
    if (!adminSnap.exists()) return null;
    return {
      id: adminSnap.id,
      ...(adminSnap.data() as Omit<AdminProfile, "id">),
    };
  } catch (err) {
    console.warn("Could not check admin record:", err);
    return null;
  }
}

async function fetchSingleDeviceSummary(
  deviceId: string,
  preloadedDevData?: Record<string, unknown>,
  ownerMeta?: { owner?: string; ownerName?: string; ownerEmail?: string }
): Promise<UserDeviceSummary> {
  let devData: Record<string, unknown> = preloadedDevData ?? {};
  let statusData: Record<string, unknown> = {};
  let liveData: Record<string, unknown> = {};

  if (!preloadedDevData) {
    try {
      const devSnap = await getDoc(doc(db, "devices", deviceId));
      if (devSnap.exists()) {
        devData = devSnap.data();
      }
    } catch (e) {
      console.warn("Failed to read device doc:", deviceId, e);
    }
  }

  try {
    const stSnap = await getDoc(doc(db, "devices", deviceId, "status", "current"));
    if (stSnap.exists()) {
      statusData = stSnap.data();
    }
  } catch {}

  try {
    const liveSnap = await getDoc(doc(db, "devices", deviceId, "live", "latest"));
    if (liveSnap.exists()) {
      liveData = liveSnap.data();
    }
  } catch {}

  const rawStatus = String(
    devData.status || statusData.status || "offline"
  ).toLowerCase();
  const status: "online" | "offline" = rawStatus === "online" ? "online" : "offline";
  const rawName = typeof devData.name === "string" ? devData.name.trim() : "";

  return {
    id: deviceId,
    name: rawName || undefined,
    status,
    battery: (liveData.battery ?? statusData.battery ?? devData.battery) as number | undefined,
    firmwareVersion: devData.firmwareVersion as string | undefined,
    owner: (devData.owner as string | undefined) ?? ownerMeta?.owner,
    ownerName: ownerMeta?.ownerName,
    ownerEmail: ownerMeta?.ownerEmail,
    lastSeen: (
      statusData.lastOnlineAt ||
      statusData.updatedAt ||
      liveData.updatedAt ||
      devData.lastSeen ||
      devData.updatedAt
    ) as TimestampValue,
    live: {
      temperature: liveData.temperature as number | undefined,
      moisture: liveData.moisture as number | undefined,
      ph: liveData.ph as number | undefined,
      ec: liveData.ec as number | undefined,
      n: liveData.n as number | undefined,
      p: liveData.p as number | undefined,
      k: liveData.k as number | undefined,
      battery: (liveData.battery ?? statusData.battery) as number | undefined,
      latitude: liveData.latitude as number | undefined,
      longitude: liveData.longitude as number | undefined,
      updatedAt: liveData.updatedAt as TimestampValue,
    },
  };
}

export async function fetchUserDevices(user: User): Promise<{
  admin: AdminProfile | null;
  customerId: string | null;
  customer: CustomerProfile | null;
  customers: CustomerProfile[];
  devices: UserDeviceSummary[];
}> {
  const [admin, customerMatch] = await Promise.all([
    findAdminForUser(user),
    findCustomerForUser(user).catch(() => null),
  ]);

  if (admin) {
    const [devicesSnap, customersResult] = await Promise.all([
      getDocs(collection(db, "devices")),
      getDocs(collection(db, "customers")).catch((err) => {
        console.warn("Could not list customers:", err);
        return null;
      }),
    ]);

    const customers: CustomerProfile[] = customersResult
      ? customersResult.docs
          .map((d) => ({ id: d.id, ...d.data() } as CustomerProfile))
          .sort((a, b) =>
            getCustomerDisplayName(a, a.email).localeCompare(
              getCustomerDisplayName(b, b.email)
            )
          )
      : [];

    const customersByKey = new Map<string, CustomerProfile>();
    const customersByDeviceId = new Map<string, CustomerProfile>();

    for (const c of customers) {
      customersByKey.set(c.id, c);
      if (c.uid) customersByKey.set(c.uid, c);
      for (const devId of extractDeviceIds(c.devices)) {
        if (!customersByDeviceId.has(devId)) {
          customersByDeviceId.set(devId, c);
        }
      }
    }

    const deviceDocsMap = new Map<string, Record<string, unknown>>();
    const allDeviceIds = new Set<string>();

    for (const d of devicesSnap.docs) {
      allDeviceIds.add(d.id);
      deviceDocsMap.set(d.id, d.data());
    }
    for (const devId of customersByDeviceId.keys()) {
      allDeviceIds.add(devId);
    }

    const sortedIds = Array.from(allDeviceIds).sort((a, b) => a.localeCompare(b));
    const devices = await Promise.all(
      sortedIds.map((deviceId) => {
        const preloaded = deviceDocsMap.get(deviceId);
        const ownerKey =
          typeof preloaded?.owner === "string" ? preloaded.owner.trim() : "";
        const matchedCustomer =
          (ownerKey ? customersByKey.get(ownerKey) : undefined) ??
          customersByDeviceId.get(deviceId);
        const ownerMeta = matchedCustomer
          ? {
              owner: ownerKey || matchedCustomer.id,
              ownerName: getCustomerDisplayName(matchedCustomer, matchedCustomer.email),
              ownerEmail: matchedCustomer.email,
            }
          : ownerKey
            ? { owner: ownerKey }
            : undefined;

        return fetchSingleDeviceSummary(deviceId, preloaded, ownerMeta);
      })
    );

    return {
      admin,
      customerId: customerMatch?.customerId ?? null,
      customer: customerMatch?.customer ?? null,
      customers,
      devices,
    };
  }

  const { customerId, customer, deviceIds } = await resolveOwnedDeviceIds(
    user,
    customerMatch
  );

  const devices = await Promise.all(
    deviceIds.map((deviceId) =>
      fetchSingleDeviceSummary(deviceId, undefined, {
        owner: customerId ?? undefined,
      })
    )
  );

  return {
    admin: null,
    customerId,
    customer,
    customers: [],
    devices,
  };
}

export async function verifyDeviceOwnership(
  user: User,
  deviceId: string
): Promise<boolean> {
  if (await findAdminForUser(user)) return true;

  const { customerId, deviceIds } = await resolveOwnedDeviceIds(user);
  if (deviceIds.includes(deviceId)) return true;

  try {
    const devSnap = await getDoc(doc(db, "devices", deviceId));
    if (!devSnap.exists()) return false;
    const owner = devSnap.data()?.owner;
    return owner === user.uid || (customerId !== null && owner === customerId);
  } catch {
    return false;
  }
}

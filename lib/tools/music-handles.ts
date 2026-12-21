"use client";

import type { DirHandleLike } from "./music-types";

const IDB_NAME = "alma-tools";
const IDB_STORE = "fs-handles";
const IDB_KEY = "music-root";

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(IDB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveRootHandle(handle: DirHandleLike): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).put(handle, IDB_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // 隐私模式 / 配额满 → 忽略，只是下次要重选
  }
}

export async function loadRootHandle(): Promise<DirHandleLike | null> {
  try {
    const db = await openDb();
    const value = await new Promise<unknown>((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readonly");
      const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return (value as DirHandleLike) ?? null;
  } catch {
    return null;
  }
}

/**
 * 弹出文件夹选择框。必须在**用户手势**里调用，否则浏览器直接拒。
 * 只申请 mode: "read" —— 连写入能力都不要。
 */
export async function pickDirectory(): Promise<DirHandleLike | null> {
  if (typeof window === "undefined" || !window.showDirectoryPicker) return null;
  return window.showDirectoryPicker({ mode: "read", id: "music-root" });
}

export function supportsFileSystemAccess(): boolean {
  return typeof window !== "undefined" && typeof window.showDirectoryPicker === "function";
}

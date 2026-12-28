// Sổ đơn lưu trên Firebase (dự án so-don-hoa-1998), cùng dữ liệu với trang Sổ đơn hoa cũ.
// Các giá trị cấu hình này không phải mật khẩu; dữ liệu được bảo vệ bằng đăng nhập + Firestore Rules.
import { getApps, initializeApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import {
  addDoc, collection, deleteDoc, doc, initializeFirestore, onSnapshot, persistentLocalCache,
  persistentMultipleTabManager, setDoc, updateDoc, writeBatch, type Firestore,
} from 'firebase/firestore';
import type { LedgerBody, LedgerOrder, Shop } from './types';

const firebaseConfig = {
  apiKey: 'AIzaSyCZQ_VR4GTKlgkGCH-HW3x5c5fcS2jT2fI',
  authDomain: 'so-don-hoa-1998.firebaseapp.com',
  projectId: 'so-don-hoa-1998',
  storageBucket: 'so-don-hoa-1998.firebasestorage.app',
  messagingSenderId: '495363458577',
  appId: '1:495363458577:web:9b50d697ebabc95db493b0',
};

let fdb: Firestore | null = null;
function init() {
  const app = getApps()[0] ?? initializeApp(firebaseConfig);
  fdb ??= initializeFirestore(app, {
    localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
  });
  return { auth: getAuth(app), orders: collection(fdb, 'orders'), shop: doc(fdb, 'settings', 'shop'), db: fdb };
}

export const watchUser = (cb: (email: string | null) => void) =>
  onAuthStateChanged(init().auth, (u) => cb(u ? u.email || 'đã đăng nhập' : null));

export async function login(email: string, password: string): Promise<string> {
  try {
    await signInWithEmailAndPassword(init().auth, email, password);
    return '';
  } catch (err) {
    const c = String((err as { code?: string })?.code || '');
    if (/invalid-credential|wrong-password|user-not-found|invalid-email/.test(c)) return 'Sai email hoặc mật khẩu.';
    if (c.includes('too-many-requests')) return 'Đăng nhập sai quá nhiều lần. Đợi vài phút rồi thử lại.';
    if (c.includes('network')) return 'Không có mạng. Kiểm tra kết nối rồi thử lại.';
    return `Không đăng nhập được (${c}).`;
  }
}
export const logout = () => signOut(init().auth);

export function watchOrders(onData: (list: LedgerOrder[], online: boolean) => void, onError: (msg: string) => void) {
  return onSnapshot(
    init().orders,
    { includeMetadataChanges: true },
    (snap) => onData(snap.docs.map((d) => ({ ...(d.data() as LedgerBody), id: d.id })), !snap.metadata.fromCache),
    (err) => onError(err.code === 'permission-denied'
      ? 'Tài khoản này chưa được cấp quyền xem sổ đơn.'
      : 'Mất kết nối với sổ đơn. Tải lại trang để thử lại.')
  );
}
export const watchShop = (cb: (s: Partial<Shop>) => void) =>
  onSnapshot(init().shop, (s) => cb(s.exists() ? (s.data() as Partial<Shop>) : {}), () => {});

export const addOrder = (body: LedgerBody) => addDoc(init().orders, body);
export const putOrder = (id: string, body: LedgerBody) => setDoc(doc(init().orders, id), body);
export const patchOrder = (id: string, patch: Partial<LedgerBody>) => updateDoc(doc(init().orders, id), patch);
export const removeOrder = (id: string) => deleteDoc(doc(init().orders, id));
export const saveShop = (s: Shop) => setDoc(init().shop, s);

export async function importOrders(list: LedgerOrder[]) {
  const { db, orders } = init();
  for (let i = 0; i < list.length; i += 400) {
    const batch = writeBatch(db);
    list.slice(i, i + 400).forEach(({ id, ...body }) => batch.set(doc(orders, String(id).replace(/\//g, '_')), body));
    await batch.commit();
  }
}

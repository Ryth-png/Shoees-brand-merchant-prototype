import fs from 'fs';
import path from 'path';

export interface RoleRecord {
  id: string;
  name: string;
  description: string;
  permissions: string[] | string;
  is_system: boolean;
  created_at: string;
}

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  role_id: string; // 'admin' | 'user'
  status: 'active' | 'inactive';
  created_at: string;
  updated_at: string;
}

export interface NewsRecord {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  thumbnail_path: string;
  status: 'draft' | 'published';
  author_id: string;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  name: string;
  size?: string;
  quantity: number;
  price: number;
  image?: string;
}

export interface OrderRecord {
  id: string;
  order_number: string;
  user_id: string;
  user_name: string;
  user_whatsapp: string;
  items_json: OrderItem[] | string;
  total_amount: number;
  shipping_address: string;
  shipping_courier?: string;
  qris_path: string;
  status: 'menunggu_konfirmasi' | 'dikonfirmasi' | 'dibatalkan';
  notes?: string;
  rejection_reason?: string;
  created_at: string;
  updated_at: string;
}

const APPS_SCRIPT_URL = process.env.APPS_SCRIPT_URL;
const APPS_SCRIPT_SECRET = process.env.APPS_SCRIPT_SECRET || 'shoees_secure_local_dev_secret_2026';

const LOCAL_DB_PATH = path.join(process.cwd(), '.local_database.json');

interface LocalDBData {
  Roles: RoleRecord[];
  Users: UserRecord[];
  News: NewsRecord[];
  Orders: OrderRecord[];
}

function getInitialLocalData(): LocalDBData {
  const now = new Date().toISOString();
  return {
    Roles: [
      {
        id: 'role-admin',
        name: 'admin',
        description: 'Administrator sistem dengan hak akses penuh',
        permissions: ['*'],
        is_system: true,
        created_at: now,
      },
      {
        id: 'role-user',
        name: 'user',
        description: 'Pengguna terdaftar / member Shoees',
        permissions: ['read', 'order'],
        is_system: true,
        created_at: now,
      },
    ],
    Users: [
      {
        id: 'user-admin-default',
        name: 'Administrator Shoees',
        email: 'admin@gmail.com',
        password_hash: '$2a$10$tFx1PqQWk.9gaCp.OEIJn.l6aatTNqTxWFHKLDHTCq7WImjixcpGe',
        role_id: 'admin',
        status: 'active',
        created_at: now,
        updated_at: now,
      },
    ],
    News: [
      {
        id: 'news-1',
        title: "Shoees 'AeroStride Neo': Sneaker Harian Paling Ringan Tahun Ini",
        slug: 'shoees-aerostride-neo-sneaker-harian',
        excerpt:
          'Eksplorasi material rajutan daur ulang berpadu dengan midsole responsif untuk pecinta jalan kaki perkotaan yang butuh ketahanan dan kelenturan luar biasa...',
        content:
          'Eksplorasi material rajutan daur ulang berpadu dengan midsole responsif untuk pecinta jalan kaki perkotaan yang butuh ketahanan dan kelenturan luar biasa. Menggunakan material breathable berpori mikro yang nyaman dipakai seharian.',
        thumbnail_path: '/images/hero-sneaker.png',
        status: 'published',
        author_id: 'user-admin-default',
        created_at: now,
        updated_at: now,
      },
      {
        id: 'news-2',
        title: 'Kolaborasi Istimewa Shoees x Seniman Grafiti Lokal di Art Jakarta',
        slug: 'kolaborasi-shoees-seniman-grafiti-art-jakarta',
        excerpt:
          'Menghadirkan sentuhan seni jalanan autentik ke dalam 500 pasang edisi terbatas bernomor seri khusus...',
        content:
          'Menghadirkan sentuhan seni jalanan autentik ke dalam 500 pasang edisi terbatas bernomor seri khusus, mengawinkan grafis kultur jalanan dengan konstruksi tahan lama kreasi sentra pengrajin Bandung.',
        thumbnail_path: '/images/artisan-workshop.png',
        status: 'published',
        author_id: 'user-admin-default',
        created_at: now,
        updated_at: now,
      },
    ],
    Orders: [
      {
        id: 'order-demo-1',
        order_number: '#SHOEES-2026-89412',
        user_id: 'user-admin-default',
        user_name: 'Budi Santoso',
        user_whatsapp: '081234567890',
        items_json: [
          {
            name: 'Shoees Aura 01 Kinetic (Cyber Neon White)',
            size: '42 EUR',
            quantity: 1,
            price: 599000,
            image: '/images/hero-sneaker.png',
          },
        ],
        total_amount: 599000,
        shipping_address: 'Jl. Senopati Raya No. 42, Kebayoran Baru, Jakarta Selatan, 12190',
        shipping_courier: 'SiCepat Kilat Express (Bebas Ongkir)',
        qris_path: '/images/qris-shoees.svg',
        status: 'menunggu_konfirmasi',
        notes: 'Packing double box mohon dipastikan rapi ya min.',
        created_at: now,
        updated_at: now,
      },
    ],
  };
}

function readLocalDB(): LocalDBData {
  if (!fs.existsSync(LOCAL_DB_PATH)) {
    const initData = getInitialLocalData();
    fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(initData, null, 2), 'utf-8');
    return initData;
  }
  try {
    const raw = fs.readFileSync(LOCAL_DB_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    if (!parsed.Orders) parsed.Orders = [];
    return parsed;
  } catch {
    const initData = getInitialLocalData();
    fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(initData, null, 2), 'utf-8');
    return initData;
  }
}

function writeLocalDB(data: LocalDBData) {
  fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

async function callAppsScript<T>(payload: any): Promise<T> {
  const response = await fetch(APPS_SCRIPT_URL!, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      secret: APPS_SCRIPT_SECRET,
      ...payload,
    }),
    cache: 'no-store',
  });

  const resJson = await response.json();
  if (!resJson.success) {
    throw new Error(resJson.error || 'Gagal memproses data di Google Apps Script');
  }
  return resJson.data as T;
}

export const db = {
  // ROLES
  async listRoles(): Promise<RoleRecord[]> {
    if (APPS_SCRIPT_URL) {
      return callAppsScript<RoleRecord[]>({ action: 'list', table: 'Roles' });
    }
    const local = readLocalDB();
    return local.Roles;
  },

  async createRole(data: Partial<RoleRecord>): Promise<RoleRecord> {
    const id = data.id || `role-${Date.now()}`;
    const newRole: RoleRecord = {
      id,
      name: data.name!,
      description: data.description || '',
      permissions: data.permissions || ['read'],
      is_system: false,
      created_at: new Date().toISOString(),
    };

    if (APPS_SCRIPT_URL) {
      return callAppsScript<RoleRecord>({
        action: 'create',
        table: 'Roles',
        data: newRole,
      });
    }

    const local = readLocalDB();
    local.Roles.push(newRole);
    writeLocalDB(local);
    return newRole;
  },

  async updateRole(id: string, updates: Partial<RoleRecord>): Promise<RoleRecord> {
    if (APPS_SCRIPT_URL) {
      return callAppsScript<RoleRecord>({
        action: 'update',
        table: 'Roles',
        id,
        data: updates,
      });
    }

    const local = readLocalDB();
    const idx = local.Roles.findIndex((r) => r.id === id);
    if (idx === -1) throw new Error('Role tidak ditemukan');
    local.Roles[idx] = { ...local.Roles[idx], ...updates };
    writeLocalDB(local);
    return local.Roles[idx];
  },

  // USERS
  async listUsers(): Promise<UserRecord[]> {
    if (APPS_SCRIPT_URL) {
      return callAppsScript<UserRecord[]>({ action: 'list', table: 'Users' });
    }
    const local = readLocalDB();
    return local.Users;
  },

  async getUserByEmail(email: string): Promise<UserRecord | null> {
    if (APPS_SCRIPT_URL) {
      return callAppsScript<UserRecord | null>({
        action: 'get',
        table: 'Users',
        key: 'email',
        value: email.toLowerCase().trim(),
      });
    }
    const local = readLocalDB();
    const found = local.Users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase().trim()
    );
    return found || null;
  },

  async getUserById(id: string): Promise<UserRecord | null> {
    if (APPS_SCRIPT_URL) {
      return callAppsScript<UserRecord | null>({
        action: 'get',
        table: 'Users',
        id,
      });
    }
    const local = readLocalDB();
    const found = local.Users.find((u) => u.id === id);
    return found || null;
  },

  async createUser(data: Omit<UserRecord, 'id' | 'created_at' | 'updated_at'>): Promise<UserRecord> {
    const now = new Date().toISOString();
    const newUser: UserRecord = {
      id: `user-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      name: data.name,
      email: data.email.toLowerCase().trim(),
      password_hash: data.password_hash,
      role_id: data.role_id || 'user',
      status: data.status || 'active',
      created_at: now,
      updated_at: now,
    };

    if (APPS_SCRIPT_URL) {
      return callAppsScript<UserRecord>({
        action: 'create',
        table: 'Users',
        data: newUser,
      });
    }

    const local = readLocalDB();
    local.Users.push(newUser);
    writeLocalDB(local);
    return newUser;
  },

  async updateUser(id: string, updates: Partial<UserRecord>): Promise<UserRecord> {
    if (APPS_SCRIPT_URL) {
      return callAppsScript<UserRecord>({
        action: 'update',
        table: 'Users',
        id,
        data: updates,
      });
    }

    const local = readLocalDB();
    const idx = local.Users.findIndex((u) => u.id === id);
    if (idx === -1) throw new Error('Pengguna tidak ditemukan');
    local.Users[idx] = {
      ...local.Users[idx],
      ...updates,
      updated_at: new Date().toISOString(),
    };
    writeLocalDB(local);
    return local.Users[idx];
  },

  async deleteUser(id: string): Promise<boolean> {
    if (APPS_SCRIPT_URL) {
      await callAppsScript({
        action: 'delete',
        table: 'Users',
        id,
      });
      return true;
    }

    const local = readLocalDB();
    const initialLen = local.Users.length;
    local.Users = local.Users.filter((u) => u.id !== id);
    writeLocalDB(local);
    return local.Users.length < initialLen;
  },

  // NEWS (BERITA)
  async listNews(status?: 'draft' | 'published'): Promise<NewsRecord[]> {
    if (APPS_SCRIPT_URL) {
      const filter = status ? { status } : {};
      return callAppsScript<NewsRecord[]>({ action: 'list', table: 'News', filter });
    }
    const local = readLocalDB();
    if (status) {
      return local.News.filter((n) => n.status === status);
    }
    return local.News;
  },

  async getNewsById(id: string): Promise<NewsRecord | null> {
    if (APPS_SCRIPT_URL) {
      return callAppsScript<NewsRecord | null>({ action: 'get', table: 'News', id });
    }
    const local = readLocalDB();
    return local.News.find((n) => n.id === id) || null;
  },

  async createNews(data: Omit<NewsRecord, 'id' | 'created_at' | 'updated_at'>): Promise<NewsRecord> {
    const now = new Date().toISOString();
    const newArticle: NewsRecord = {
      id: `news-${Date.now()}`,
      title: data.title,
      slug:
        data.slug ||
        data.title
          .toLowerCase()
          .replace(/[^\w ]+/g, '')
          .replace(/ +/g, '-'),
      excerpt: data.excerpt,
      content: data.content,
      thumbnail_path: data.thumbnail_path || '/images/hero-sneaker.png',
      status: data.status || 'published',
      author_id: data.author_id,
      created_at: now,
      updated_at: now,
    };

    if (APPS_SCRIPT_URL) {
      return callAppsScript<NewsRecord>({
        action: 'create',
        table: 'News',
        data: newArticle,
      });
    }

    const local = readLocalDB();
    local.News.unshift(newArticle);
    writeLocalDB(local);
    return newArticle;
  },

  async updateNews(id: string, updates: Partial<NewsRecord>): Promise<NewsRecord> {
    if (APPS_SCRIPT_URL) {
      return callAppsScript<NewsRecord>({
        action: 'update',
        table: 'News',
        id,
        data: updates,
      });
    }

    const local = readLocalDB();
    const idx = local.News.findIndex((n) => n.id === id);
    if (idx === -1) throw new Error('Berita tidak ditemukan');
    local.News[idx] = {
      ...local.News[idx],
      ...updates,
      updated_at: new Date().toISOString(),
    };
    writeLocalDB(local);
    return local.News[idx];
  },

  async deleteNews(id: string): Promise<boolean> {
    if (APPS_SCRIPT_URL) {
      await callAppsScript({
        action: 'delete',
        table: 'News',
        id,
      });
      return true;
    }

    const local = readLocalDB();
    const initialLen = local.News.length;
    local.News = local.News.filter((n) => n.id !== id);
    writeLocalDB(local);
    return local.News.length < initialLen;
  },

  // ORDERS (STEP 3)
  async listOrders(userId?: string): Promise<OrderRecord[]> {
    if (APPS_SCRIPT_URL) {
      const filter = userId ? { user_id: userId } : {};
      return callAppsScript<OrderRecord[]>({ action: 'list', table: 'Orders', filter });
    }
    const local = readLocalDB();
    if (userId) {
      return local.Orders.filter((o) => o.user_id === userId);
    }
    return local.Orders;
  },

  async getOrderById(id: string): Promise<OrderRecord | null> {
    if (APPS_SCRIPT_URL) {
      return callAppsScript<OrderRecord | null>({ action: 'get', table: 'Orders', id });
    }
    const local = readLocalDB();
    return local.Orders.find((o) => o.id === id || o.order_number === id) || null;
  },

  async createOrder(data: Omit<OrderRecord, 'id' | 'order_number' | 'created_at' | 'updated_at'>): Promise<OrderRecord> {
    const now = new Date().toISOString();
    const randomCode = Math.floor(10000 + Math.random() * 90000);
    const orderNumber = `#SHOEES-${new Date().getFullYear()}-${randomCode}`;
    const id = `order-${Date.now()}`;

    const newOrder: OrderRecord = {
      id,
      order_number: orderNumber,
      user_id: data.user_id,
      user_name: data.user_name,
      user_whatsapp: data.user_whatsapp,
      items_json: data.items_json,
      total_amount: data.total_amount,
      shipping_address: data.shipping_address,
      shipping_courier: data.shipping_courier || 'SiCepat Kilat Express (Bebas Ongkir)',
      qris_path: data.qris_path || '/images/qris-shoees.svg',
      status: 'menunggu_konfirmasi',
      notes: data.notes || '',
      rejection_reason: '',
      created_at: now,
      updated_at: now,
    };

    if (APPS_SCRIPT_URL) {
      return callAppsScript<OrderRecord>({
        action: 'create',
        table: 'Orders',
        data: newOrder,
      });
    }

    const local = readLocalDB();
    local.Orders.unshift(newOrder);
    writeLocalDB(local);
    return newOrder;
  },

  async updateOrderStatus(
    id: string,
    status: 'menunggu_konfirmasi' | 'dikonfirmasi' | 'dibatalkan',
    rejectionReason?: string
  ): Promise<OrderRecord> {
    const updates: Partial<OrderRecord> = {
      status,
      updated_at: new Date().toISOString(),
    };
    if (rejectionReason !== undefined) {
      updates.rejection_reason = rejectionReason;
    }

    if (APPS_SCRIPT_URL) {
      return callAppsScript<OrderRecord>({
        action: 'update',
        table: 'Orders',
        id,
        data: updates,
      });
    }

    const local = readLocalDB();
    const idx = local.Orders.findIndex((o) => o.id === id);
    if (idx === -1) throw new Error('Pesanan tidak ditemukan');
    local.Orders[idx] = { ...local.Orders[idx], ...updates };
    writeLocalDB(local);
    return local.Orders[idx];
  },
};

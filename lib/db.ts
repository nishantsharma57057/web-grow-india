import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

export type InquiryStatus = "new" | "contacted" | "closed";

export type Inquiry = {
  id: string;
  name: string;
  businessName: string;
  phone: string;
  email: string;
  category: string;
  websiteType: string;
  packageInterest: string;
  features: string;
  message: string;
  status: InquiryStatus;
  createdAt: string;
  updatedAt: string;
};

type InquiryRow = {
  id: string;
  name: string;
  business_name: string;
  phone: string;
  email: string;
  category: string;
  website_type: string;
  package_interest: string;
  features: string;
  message: string;
  status: string;
  created_at: string;
  updated_at: string;
};

const globalForDb = globalThis as unknown as { __webGrowDb?: DatabaseSync };

const DB_FILE =
  process.env.DB_PATH && process.env.DB_PATH.trim().length > 0
    ? path.resolve(process.env.DB_PATH)
    : path.join(process.cwd(), "data", "webgrow.db");

export function getDb(): DatabaseSync {
  if (globalForDb.__webGrowDb) return globalForDb.__webGrowDb;

  fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });

  const db = new DatabaseSync(DB_FILE);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA foreign_keys = ON;");
  db.exec(`
    CREATE TABLE IF NOT EXISTS inquiries (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      business_name TEXT NOT NULL DEFAULT '',
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      category TEXT NOT NULL,
      website_type TEXT NOT NULL,
      package_interest TEXT NOT NULL,
      features TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);
  db.exec(
    "CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON inquiries (created_at DESC);",
  );
  db.exec("CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries (status);");

  globalForDb.__webGrowDb = db;
  return db;
}

const toInquiry = (row: InquiryRow): Inquiry => ({
  id: row.id,
  name: row.name,
  businessName: row.business_name,
  phone: row.phone,
  email: row.email,
  category: row.category,
  websiteType: row.website_type,
  packageInterest: row.package_interest,
  features: row.features,
  message: row.message,
  status: (row.status as InquiryStatus) || "new",
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

export type NewInquiry = Omit<Inquiry, "id" | "status" | "createdAt" | "updatedAt">;

function makeInquiryId(): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-4);
  const random = Math.floor(Math.random() * 1_679_616)
    .toString(36)
    .toUpperCase()
    .padStart(4, "0");
  return `WG-${stamp}${random}`;
}

export function createInquiry(input: NewInquiry): Inquiry {
  const db = getDb();
  const now = new Date().toISOString();
  const id = makeInquiryId();

  db.prepare(
    `INSERT INTO inquiries
      (id, name, business_name, phone, email, category, website_type, package_interest, features, message, status, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', ?, ?)`,
  ).run(
    id,
    input.name,
    input.businessName,
    input.phone,
    input.email,
    input.category,
    input.websiteType,
    input.packageInterest,
    input.features,
    input.message,
    now,
    now,
  );

  const created = getInquiry(id);
  if (!created) throw new Error("Inquiry could not be saved.");
  return created;
}

export function getInquiry(id: string): Inquiry | null {
  const row = getDb()
    .prepare("SELECT * FROM inquiries WHERE id = ?")
    .get(id) as InquiryRow | undefined;
  return row ? toInquiry(row) : null;
}

export function listInquiries(status?: InquiryStatus): Inquiry[] {
  const db = getDb();
  const rows = (
    status
      ? db
          .prepare(
            "SELECT * FROM inquiries WHERE status = ? ORDER BY created_at DESC LIMIT 500",
          )
          .all(status)
      : db
          .prepare("SELECT * FROM inquiries ORDER BY created_at DESC LIMIT 500")
          .all()
  ) as InquiryRow[];
  return rows.map(toInquiry);
}

export function countInquiries(): {
  total: number;
  new: number;
  contacted: number;
  closed: number;
} {
  const db = getDb();
  const rows = db
    .prepare("SELECT status, COUNT(*) as count FROM inquiries GROUP BY status")
    .all() as { status: string; count: number }[];
  const byStatus = new Map(rows.map((r) => [r.status, Number(r.count)]));
  const total = rows.reduce((sum, r) => sum + Number(r.count), 0);
  return {
    total,
    new: byStatus.get("new") ?? 0,
    contacted: byStatus.get("contacted") ?? 0,
    closed: byStatus.get("closed") ?? 0,
  };
}

export function updateInquiryStatus(
  id: string,
  status: InquiryStatus,
): Inquiry | null {
  const db = getDb();
  db.prepare("UPDATE inquiries SET status = ?, updated_at = ? WHERE id = ?").run(
    status,
    new Date().toISOString(),
    id,
  );
  return getInquiry(id);
}

export function deleteInquiry(id: string): boolean {
  const result = getDb().prepare("DELETE FROM inquiries WHERE id = ?").run(id);
  return Number(result.changes) > 0;
}

import postgres from "postgres";
import fs from "node:fs";
import path from "node:path";

function loadDotEnv() {
  const envPath = path.resolve(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) return;

  const envContent = fs.readFileSync(envPath, "utf-8");
  const lines = envContent.split(/\r?\n/);

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;

    const equalsIndex = line.indexOf("=");
    if (equalsIndex <= 0) continue;

    const key = line.slice(0, equalsIndex).trim();
    let value = line.slice(equalsIndex + 1).trim();

    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }

    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

loadDotEnv();

const databaseUrl = process.env.DATABASE_URL;
const tableName = process.env.DB_TABLE || "infomation";
const limit = Number.parseInt(process.env.DB_LIMIT || "20", 10);

function normalizeDatabaseUrl(value) {
  if (!value) return value;

  try {
    new URL(value);
    return value;
  } catch {
    const match = value.match(/^(postgres(?:ql)?:\/\/)([^:]+):([^@]+)@(.+)$/i);
    if (!match) return value;

    const [, protocol, user, rawPassword, rest] = match;
    const unwrapped = rawPassword.startsWith("[") && rawPassword.endsWith("]")
      ? rawPassword.slice(1, -1)
      : rawPassword;

    const encodedPassword = encodeURIComponent(unwrapped);
    return `${protocol}${user}:${encodedPassword}@${rest}`;
  }
}

if (!databaseUrl) {
  console.error("Missing DATABASE_URL in environment.");
  console.error("Example:");
  console.error("DATABASE_URL=postgresql://postgres:<YOUR-PASSWORD>@db.pdjsbawevrycxrzilfsp.supabase.co:5432/postgres");
  process.exit(1);
}

async function fetchViaSupabaseRest() {
  const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error(
      "Supabase REST fallback requires a Supabase URL and key (VITE_* or NEXT_PUBLIC_* or SUPABASE_SERVICE_ROLE_KEY)",
    );
  }

  const endpoint = `${supabaseUrl}/rest/v1/${tableName}?select=*&limit=${Number.isFinite(limit) ? limit : 20}`;
  const response = await fetch(endpoint, {
    headers: {
      apikey: supabaseKey,
      Authorization: `Bearer ${supabaseKey}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`REST fetch failed (${response.status}): ${body}`);
  }

  const rows = await response.json();
  console.log(JSON.stringify(rows, null, 2));
}

async function fetchViaPostgres() {
  const normalizedDatabaseUrl = normalizeDatabaseUrl(databaseUrl);

  const sql = postgres(normalizedDatabaseUrl, {
    ssl: "require",
    connect_timeout: 10,
    idle_timeout: 5,
    max: 1,
  });

  try {
    const rows = await sql.unsafe(`select * from ${tableName} limit ${Number.isFinite(limit) ? limit : 20}`);
    console.log(JSON.stringify(rows, null, 2));
  } finally {
    await sql.end({ timeout: 3 });
  }
}

try {
  await fetchViaPostgres();
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error("DB connection/query failed:");
  console.error(message);

  if (message.includes("CONNECT_TIMEOUT") || message.includes("ENETUNREACH") || message.includes("EHOSTUNREACH")) {
    console.error("\nTrying Supabase REST fallback over HTTPS (443)...");
    try {
      await fetchViaSupabaseRest();
    } catch (restError) {
      console.error("REST fallback failed:");
      console.error(restError instanceof Error ? restError.message : String(restError));
      console.error("\nIf your network is IPv4-only, use Supabase Session Pooler URL or enable IPv4 add-on in Supabase.");
      process.exit(1);
    }
  } else {
    process.exit(1);
  }
}

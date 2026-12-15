import { Pool, type QueryResultRow } from "pg";
import { shortCodeFromString } from "../helpers/shortening_service.js";

export interface UrlOriginRow {
  url_origin: string;
}

export interface FullEntryRow {
  id: number;
  url_origin: string;
  url_short: string;
  created_at: string | null;
  updated_at: string | null;
}

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,
});

export async function url_origin_fetch(
  urlShort: string,
): Promise<string | null> {
  const { rows } = await pool.query<UrlOriginRow>(
    "SELECT url_origin FROM url_table WHERE url_short = $1",
    [urlShort],
  );
  if (rows[0]?.url_origin) {
    console.log("url_origin: ", rows[0].url_origin);
  }
  return rows[0]?.url_origin ?? null;
}

export async function create_url_short(
  urlOrigin: string,
): Promise<FullEntryRow | null> {
  const { rows } = await pool.query<FullEntryRow>(
    "INSERT INTO url_table (url_origin, url_short) VALUES ($1, $2) RETURNING id, url_origin, url_short, created_at, updated_at",
    [urlOrigin, shortCodeFromString(urlOrigin)],
  );
  return rows[0] ?? null;
}

export async function fetch_all(
  urlOrigin: string,
): Promise<FullEntryRow | null> {
  const { rows } = await pool.query<FullEntryRow>(
    "SELECT * FROM url_table WHERE url_origin = $1",
    [urlOrigin],
  );
  if (rows[0]?.url_origin!) {
    console.log("url_origin: ", rows[0].url_origin);
  }
  return rows[0] ?? null;
}

export async function create_url_short_self(
  urlOrigin: string,
  urlShort_self: string,
): Promise<FullEntryRow | null> {
  const { rows } = await pool.query<FullEntryRow>(
    "INSERT INTO url_table (url_origin, url_short) VALUES ($1, $2) RETURNING id, url_origin, url_short, created_at, updated_at",
    [urlOrigin, urlShort_self],
  );
  if (rows[0]) {
    console.log("fetch_all: ", rows[0]);
  }
  return rows[0] ?? null;
}

export async function update_url(
  urlOrigin: string,
  urlShort_new: string,
): Promise<FullEntryRow | null> {
  const { rows } = await pool.query<FullEntryRow>(
    "UPDATE url_table SET url_short = $1 WHERE url_origin = $2",
    [urlShort_new, urlOrigin],
  );
  return rows[0] ?? null;
}

export async function delete_url(urlOrigin: string): Promise<void> {
  const { rows } = await pool.query<FullEntryRow>(
    "DELETE FROM url_table WHERE url_origin = $1",
    [urlOrigin],
  );
}

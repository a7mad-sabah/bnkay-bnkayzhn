import { BASE_URL } from "../config/api";

const MEDIA_KEYS = ["balganama", "files", "file_path"];

export const resolveMediaFolder = (table = "", fieldKey = "") => {
  const t = String(table || "")
    .trim()
    .toLowerCase();
  const f = String(fieldKey || "")
    .trim()
    .toLowerCase();

  if (f === "balganama" || t === "file" || t === "files" || f === "file_path") {
    return "file";
  }
  if (t === "videos") return "video";
  if (t === "paragraphs") return "paragraph";
  if (t === "manuscripts") return "dastnows";
  if (t === "audios") return "deng";
  if (t === "books") return "keteb";
  return t || "file";
};

export const normalizeMediaEntry = (entry) => {
  if (!entry) return "";
  if (typeof entry === "object") {
    return String(entry.url || entry.path || entry.name || "").trim();
  }
  return String(entry).trim();
};

export const parseMediaList = (rawVal) => {
  if (!rawVal) return [];
  if (Array.isArray(rawVal)) {
    return Array.from(
      new Set(
        rawVal
          .filter((item) => !(item instanceof File))
          .map(normalizeMediaEntry)
          .filter(Boolean),
      ),
    );
  }
  if (typeof rawVal === "string") {
    const trimmed = rawVal.trim();
    if (!trimmed || trimmed === "[]" || trimmed.toLowerCase() === "null") {
      return [];
    }
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        return Array.from(
          new Set(parsed.map(normalizeMediaEntry).filter(Boolean)),
        );
      }
    } catch {
      // ئەگەر JSON نەبوو بە کۆما جیا دەکرێتەوە
    }
    return Array.from(
      new Set(
        trimmed
          .split(/[،,]+/)
          .map((s) => s.replace(/^\[|\]|"/g, "").trim())
          .filter(Boolean),
      ),
    );
  }
  return [];
};

export const buildFileProxyUrl = (rawItem, table = "", fieldKey = "") => {
  const raw = normalizeMediaEntry(rawItem);
  if (!raw) return "";

  const cleanBase = String(BASE_URL || "").replace(/\/+$/, "");

  // ئەگەر خۆی لینکی get_file.php بوو وەک خۆی بیهێڵەوە
  if (/get_file\.php\?file=/i.test(raw)) {
    return raw;
  }

  // ئەگەر URLـی تەواو بوو و /uploads/ لەناودا بوو، بیگۆڕە بۆ get_file.php
  if (/^https?:\/\//i.test(raw)) {
    const afterUploads = raw.split(/\/uploads\//i)[1];
    if (afterUploads) {
      const rel = decodeURIComponent(afterUploads.split("?")[0]).replace(
        /^\/+/,
        "",
      );
      return `${cleanBase}/get_file.php?file=${encodeURIComponent(rel)}`;
    }
    return encodeURI(raw);
  }

  const folder = resolveMediaFolder(table, fieldKey);
  const noDrive = raw.replace(/^[a-zA-Z]:[\\/]+/i, "");
  let rel = noDrive
    .replace(/\\/g, "/")
    .replace(/^(\.\.\/)+|^(api\/)?uploads\/|^\//i, "")
    .replace(/^(files|balganama)\//i, "file/");

  if (!rel) return "";

  const prefix = `${folder}/`;
  if (!rel.toLowerCase().startsWith(prefix.toLowerCase())) {
    rel = `${prefix}${rel}`;
  }

  return `${cleanBase}/get_file.php?file=${encodeURIComponent(rel)}`;
};

export const getRowMediaUrls = (row = {}, table = "") => {
  if (Array.isArray(row.files_urls) && row.files_urls.length > 0) {
    return row.files_urls
      .map((u) => buildFileProxyUrl(u, table))
      .filter(Boolean);
  }

  if (row.media_urls && typeof row.media_urls === "object") {
    const merged = Object.entries(row.media_urls).flatMap(([col, list]) =>
      (Array.isArray(list) ? list : []).map((u) =>
        buildFileProxyUrl(u, table, col),
      ),
    );
    if (merged.length > 0) return Array.from(new Set(merged));
  }

  const fallback = MEDIA_KEYS.flatMap((col) =>
    parseMediaList(row[col]).map((item) => buildFileProxyUrl(item, table, col)),
  );
  return Array.from(new Set(fallback.filter(Boolean)));
};

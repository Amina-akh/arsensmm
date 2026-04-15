import "server-only";

import fs from "fs";
import path from "path";

const RASTER = /\.(jpe?g|png|webp|gif)$/i;

function toPublicPath(...segments: string[]) {
  return "/" + segments.map((s) => encodeURIComponent(s)).join("/");
}

/** Только файлы в корне папки (без вложенных каталогов). */
function listRasterFiles(absDir: string, ...urlSegments: string[]): string[] {
  if (!fs.existsSync(absDir)) return [];
  let names: string[];
  try {
    names = fs.readdirSync(absDir);
  } catch {
    return [];
  }
  const files = names.filter((name) => {
    if (!RASTER.test(name)) return false;
    try {
      return fs.statSync(path.join(absDir, name)).isFile();
    } catch {
      return false;
    }
  });
  files.sort((a, b) => a.localeCompare(b, "ru", { sensitivity: "base", numeric: true }));
  return files.map((f) => toPublicPath(...urlSegments, f));
}

/** Сначала каталог с хотя бы одним растровым файлом, иначе первый существующий (пустой). */
function pickCaseSubdir(parentAbs: string, candidates: string[]): string | null {
  const existing: string[] = [];
  for (const name of candidates) {
    const abs = path.join(parentAbs, name);
    try {
      if (!fs.existsSync(abs) || !fs.statSync(abs).isDirectory()) continue;
      existing.push(name);
      const urls = listRasterFiles(abs, "cases", name);
      if (urls.length > 0) return name;
    } catch {
      /* skip */
    }
  }
  return existing[0] ?? null;
}

export type CaseImageSet = {
  urls: string[];
  /** Реальное имя каталога под public/cases (для подписи) */
  dirName: string | null;
};

export type AllCaseImages = {
  gid: CaseImageSet;
  albina: CaseImageSet;
  farid: CaseImageSet;
  moodboard: string[];
};

/**
 * Сканирует `public/cases` и `public/moodboard` на сервере (Node).
 * Пути вида `/cases/<папка>/<файл>` или `/moodboard/<файл>`.
 */
export function getAllCaseImages(): AllCaseImages {
  const root = process.cwd();
  const casesRoot = path.join(root, "public", "cases");

  const gidDir = pickCaseSubdir(casesRoot, ["gid"]);
  const gidAbs = gidDir ? path.join(casesRoot, gidDir) : "";
  const gid: CaseImageSet = {
    dirName: gidDir,
    urls: gidDir ? listRasterFiles(gidAbs, "cases", gidDir) : [],
  };

  const albinaDir = pickCaseSubdir(casesRoot, [
    "albina",
    "albina-turagent",
    "альбина-турагент",
  ]);
  const albinaAbs = albinaDir ? path.join(casesRoot, albinaDir) : "";
  const albina: CaseImageSet = {
    dirName: albinaDir,
    urls: albinaDir ? listRasterFiles(albinaAbs, "cases", albinaDir) : [],
  };

  const faridDir = pickCaseSubdir(casesRoot, [
    "farid",
    "nedvizhimost-farid",
    "недвижимость-фарид",
  ]);
  const faridAbs = faridDir ? path.join(casesRoot, faridDir) : "";
  const farid: CaseImageSet = {
    dirName: faridDir,
    urls: faridDir ? listRasterFiles(faridAbs, "cases", faridDir) : [],
  };

  const moodboardRoot = path.join(root, "public", "moodboard");
  const moodboardCases = path.join(casesRoot, "moodboard");
  let moodboard: string[] = [];
  if (fs.existsSync(moodboardRoot) && fs.statSync(moodboardRoot).isDirectory()) {
    moodboard = listRasterFiles(moodboardRoot, "moodboard");
  } else if (fs.existsSync(moodboardCases) && fs.statSync(moodboardCases).isDirectory()) {
    moodboard = listRasterFiles(moodboardCases, "cases", "moodboard");
  }

  return { gid, albina, farid, moodboard };
}

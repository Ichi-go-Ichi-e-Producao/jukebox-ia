import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

type MediaEntry = {
  file: string;
  url: string;
  bytes: number;
  sha256: string;
};

type TributeManifest = {
  title: string;
  dedication: string;
  source_duration_seconds: number;
  audio: MediaEntry;
  cover: MediaEntry & { dimensions: number[] };
};

const root = resolve(import.meta.dirname, "../../..");
const manifest = JSON.parse(
  readFileSync(resolve(root, "docs/estrela-do-meio-20261218/manifest.json"), "utf8"),
) as TributeManifest;

describe("Mídias da homenagem a Sayuri", () => {
  it("preserva a identificação e a duração da música completa", () => {
    expect(manifest.title).toBe("A Estrela do Meio");
    expect(manifest.dedication).toBe("Homenagem a Adriana Sayuri");
    expect(manifest.source_duration_seconds).toBe(292.2);
    expect(manifest.cover.dimensions).toEqual([960, 960]);
  });

  for (const kind of ["audio", "cover"] as const) {
    it(`confere os bytes e o SHA256 do arquivo de ${kind}`, () => {
      const entry = manifest[kind];
      const file = readFileSync(resolve(root, entry.file));
      expect(file.byteLength).toBe(entry.bytes);
      expect(createHash("sha256").update(file).digest("hex")).toBe(entry.sha256);
      expect(entry.url).toBe(
        "https://ichi-go-ichi-e-producao.github.io/jukebox-ia/" +
          entry.file.replace("client/public/", ""),
      );
    });
  }
});

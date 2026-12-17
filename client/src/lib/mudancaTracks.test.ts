import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import catalogoAntesMudanca from "./__fixtures__/catalogoAntesMudanca.json";
import { mudancaTracks } from "./mudancaTracks";
import { getTracksByTheme, tracks, type Track } from "./musicData";

type AudioManifest = {
  displayOrder: string[];
  tracks: Array<{
    id: string;
    file: string;
    bytes: number;
    sha256: string;
    audioUrl: string;
    instrumental: boolean;
  }>;
};

const manifest = JSON.parse(
  readFileSync(resolve(import.meta.dirname, "../../../docs/mudanca-20261212/audios-manifest.json"), "utf8"),
) as AudioManifest;

const audioRoot = resolve(import.meta.dirname, "../../public/audio/mudanca-20261212");


describe("Coleção Mudança · Pelo Mundo", () => {
  it("tem sete IDs e URLs distintos na ordem editorial da coleção", () => {
    expect(mudancaTracks).toHaveLength(7);
    expect(new Set(mudancaTracks.map((track) => track.id)).size).toBe(7);
    expect(new Set(mudancaTracks.map((track) => track.audioUrl)).size).toBe(7);
    expect(getTracksByTheme("mudanca-mundo")).toEqual(mudancaTracks);
    expect(getTracksByTheme("mudanca-mundo").map((track) => track.id)).toEqual(manifest.displayOrder);
    expect(mudancaTracks[0].id).toBe("mudanca-04-espanhol");
    expect(mudancaTracks.at(-1)?.id).toBe("mudanca-07-hebraico");
  });

  it("rotula o instrumental sem voz e mantém as novas faixas fora de distribuição", () => {
    const instrumental = mudancaTracks.find((track) => track.id === "mudanca-02-aramaico");
    expect(instrumental).toMatchObject({
      style: "Instrumental cinematográfico",
      language: "Instrumental · sem voz",
      country: "Sem idioma cantado",
    });
    expect(instrumental?.title).toContain("Instrumental");
    expect(instrumental?.reviewNote).toContain("a letra não foi cantada");
    expect(manifest.tracks.find((track) => track.id === instrumental?.id)?.instrumental).toBe(true);

    for (const track of mudancaTracks as Track[]) {
      expect(track.isOfficial).toBeUndefined();
      expect(track.isStreamingOnly).toBeUndefined();
      expect(track.spotifyUrl).toBeUndefined();
      expect(track.appleMusicUrl).toBeUndefined();
      expect(track.audioUrl).toMatch(/^https:\/\/ichi-go-ichi-e-producao\.github\.io\/jukebox-ia\/audio\/mudanca-20261212\//);
    }
  });

  it("confere bytes e SHA256 dos sete MP3s com o manifesto", () => {
    expect(manifest.tracks).toHaveLength(7);
    for (const entry of manifest.tracks) {
      const audio = readFileSync(resolve(audioRoot, entry.file));
      expect(audio.byteLength).toBe(entry.bytes);
      expect(createHash("sha256").update(audio).digest("hex")).toBe(entry.sha256);
      expect(mudancaTracks.find((track) => track.id === entry.id)?.audioUrl).toBe(entry.audioUrl);
    }
  });

  it("preserva exatamente as 48 faixas anteriores", () => {
    const anteriores = tracks.filter((track) => !track.id.startsWith("mudanca-") && track.id !== "lumen-a-estrela-do-meio");
    expect(catalogoAntesMudanca).toHaveLength(48);
    expect(anteriores).toHaveLength(catalogoAntesMudanca.length);
    expect(anteriores).toEqual(catalogoAntesMudanca);
  });
});

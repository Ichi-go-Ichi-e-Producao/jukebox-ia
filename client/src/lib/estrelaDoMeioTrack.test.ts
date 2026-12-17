import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { EstrelaDoMeioTribute, getInitialTheme } from "../pages/Home";
import catalogoAntesMudanca from "./__fixtures__/catalogoAntesMudanca.json";
import { estrelaDoMeioCoverUrl, estrelaDoMeioTrack } from "./estrelaDoMeioTrack";
import { mudancaTracks } from "./mudancaTracks";
import { getTracksByTheme, THEMES, tracks } from "./musicData";

const publicRoot = resolve(import.meta.dirname, "../../public");
const audioUrl =
  "https://ichi-go-ichi-e-producao.github.io/jukebox-ia/audio/estrela-do-meio/a-estrela-do-meio.mp3";
const coverUrl =
  "https://ichi-go-ichi-e-producao.github.io/jukebox-ia/covers/estrela-do-meio/a-estrela-do-meio.jpg";

describe("Minha Eterna Estrela do Meio", () => {
  it("acrescenta exatamente uma faixa ao fim do catálogo, com 56 IDs únicos", () => {
    expect(tracks).toHaveLength(56);
    expect(new Set(tracks.map((track) => track.id)).size).toBe(56);
    expect(tracks.filter((track) => track.id === "lumen-a-estrela-do-meio")).toEqual([
      estrelaDoMeioTrack,
    ]);
    expect(tracks.at(-1)).toEqual(estrelaDoMeioTrack);
    expect(getTracksByTheme("estrela-do-meio")).toEqual([estrelaDoMeioTrack]);
  });

  it("preserva as sete Mudança e as 48 anteriores, incluindo dados e ordem", () => {
    expect(mudancaTracks).toHaveLength(7);
    expect(getTracksByTheme("mudanca-mundo")).toEqual(mudancaTracks);
    expect(catalogoAntesMudanca).toHaveLength(48);
    expect(tracks.slice(0, 55)).toEqual([...mudancaTracks, ...catalogoAntesMudanca]);
  });

  it("mantém os 18 temas e insere a homenagem após as exclusivas", () => {
    const themeIds = Object.keys(THEMES);
    expect(themeIds).toHaveLength(19);
    expect(themeIds.filter((id) => id !== "estrela-do-meio")).toEqual([
      "mudanca-mundo",
      "familia-mundo",
      "amizade-mundo",
      "familia",
      "amizade",
      "brasil-em-festa",
      "lumen-trap-oficiais",
      "lumen-trap-exclusivas",
      "ser-feliz",
      "resiliencia",
      "luz-interior",
      "esperanca",
      "forca-interior",
      "transformacao",
      "liberdade",
      "conexao",
      "evolucao",
      "harmonia",
    ]);
    expect(themeIds[themeIds.indexOf("lumen-trap-exclusivas") + 1]).toBe("estrela-do-meio");
    expect(THEMES["estrela-do-meio"]).toEqual({
      id: "estrela-do-meio",
      title: "Minha Eterna Estrela do Meio",
      subtitle: "Homenagem a Adriana Sayuri",
      description:
        "Para Sayuri, a estrela do meio das Três Marias. Uma canção de saudade e gratidão pela luz que permanece.",
      icon: "✦",
    });
  });

  it("usa somente os metadados aprovados da homenagem", () => {
    expect(estrelaDoMeioTrack).toEqual({
      id: "lumen-a-estrela-do-meio",
      title: "A Estrela do Meio",
      style: "MPB acústica",
      language: "Português brasileiro",
      flag: "",
      country: "Brasil",
      durationSeconds: 292.2,
      theme: "estrela-do-meio",
      neonColor: "#e5bd78",
      neonColorRgb: "229, 189, 120",
      reviewNote: "Homenagem a Adriana Sayuri",
      audioUrl,
    });
  });

  it("não adiciona marcações de distribuição ou links de streaming à homenagem", () => {
    const [track] = getTracksByTheme("estrela-do-meio");
    expect(track.isOfficial).toBeUndefined();
    expect(track.isExclusive).toBeUndefined();
    expect(track.isStreamingOnly).toBeUndefined();
    expect(track.spotifyUrl).toBeUndefined();
    expect(track.appleMusicUrl).toBeUndefined();
    expect(track.audioUrlAlt).toBeUndefined();
  });

  it("aponta áudio e capa para os arquivos públicos duráveis da Jukeboxia", () => {
    expect(estrelaDoMeioTrack.audioUrl).toBe(audioUrl);
    expect(estrelaDoMeioCoverUrl).toBe(coverUrl);
    expect(new URL(audioUrl).pathname).toBe(
      "/jukebox-ia/audio/estrela-do-meio/a-estrela-do-meio.mp3",
    );
    expect(new URL(coverUrl).pathname).toBe(
      "/jukebox-ia/covers/estrela-do-meio/a-estrela-do-meio.jpg",
    );
    expect(
      readFileSync(resolve(publicRoot, "audio/estrela-do-meio/a-estrela-do-meio.mp3")).byteLength,
    ).toBeGreaterThan(0);
    expect(
      readFileSync(resolve(publicRoot, "covers/estrela-do-meio/a-estrela-do-meio.jpg")).byteLength,
    ).toBeGreaterThan(0);
  });
});

describe("Bloco da homenagem", () => {
  it("exibe a capa inteira quadrada e a coda como HTML normal, sem promoção ou autoplay", () => {
    const html = renderToStaticMarkup(createElement(EstrelaDoMeioTribute));
    expect(html).toContain(`src="${coverUrl}"`);
    expect(html).toContain('alt="Capa de A Estrela do Meio, homenagem a Adriana Sayuri"');
    expect(html).toContain('width="960"');
    expect(html).toContain('height="960"');
    expect(html).toContain("aspect-square");
    expect(html).toContain("object-contain");
    expect(html).not.toContain("object-cover");
    expect(html).toContain("<figcaption");
    expect(html).toContain("Ela é sua, Sayuri. Pra sempre.");
    expect(html).not.toMatch(/<(?:a|button|audio)\b|autoplay|lançamento|\bNovo\b/i);
  });
});

describe("Seleção inicial por tema", () => {
  it("abre a homenagem pelo deep link sem modificar os outros temas válidos", () => {
    expect(getInitialTheme("?tema=estrela-do-meio")).toBe("estrela-do-meio");
    for (const themeId of Object.keys(THEMES)) {
      expect(getInitialTheme(`?tema=${themeId}`)).toBe(themeId);
    }
    expect(getInitialTheme("?origem=juk&tema=estrela-do-meio")).toBe("estrela-do-meio");
  });

  it("mantém Mudança como padrão para query ausente, vazia ou inválida", () => {
    for (const search of ["", "?origem=juk", "?tema=", "?tema=inexistente", "?tema=__proto__", "?tema=constructor"]) {
      expect(getInitialTheme(search)).toBe("mudanca-mundo");
    }
  });
});

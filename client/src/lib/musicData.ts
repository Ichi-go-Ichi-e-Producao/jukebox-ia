/**
 * LÚMEN Jukeboxia — catálogo temático de IA e lançamentos Lúmen Trap.
 * A coleção Família e Amizade permanece separada das faixas distribuídas.
 */

import { familiaAmizadeTracks } from "./familiaAmizadeTracks";
import { familiaAmizadeIdiomasTracks } from "./familiaAmizadeIdiomasTracks";
import { mudancaTracks } from "./mudancaTracks";
import { estrelaDoMeioTrack } from "./estrelaDoMeioTrack";

const CDN = "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031543551";

export interface Track {
  id: string;
  title: string;
  style: string;
  language: string;
  flag: string;
  country: string;
  neonColor: string;
  neonColorRgb: string;
  audioUrl?: string;
  audioUrlAlt?: string;
  durationSeconds?: number;
  theme: ThemeId;
  isOfficial?: boolean;
  isExclusive?: boolean;
  isStreamingOnly?: boolean;
  spotifyUrl?: string;
  appleMusicUrl?: string;
  reviewNote?: string;
}

export type ThemeId =
  | "ser-feliz"
  | "resiliencia"
  | "luz-interior"
  | "esperanca"
  | "forca-interior"
  | "transformacao"
  | "liberdade"
  | "conexao"
  | "evolucao"
  | "harmonia"
  | "lumen-trap-oficiais"
  | "lumen-trap-exclusivas"
  | "estrela-do-meio"
  | "familia"
  | "amizade"
  | "brasil-em-festa"
  | "familia-mundo"
  | "amizade-mundo"
  | "mudanca-mundo";

export const THEMES: Record<ThemeId, { id: ThemeId; title: string; subtitle: string; description: string; icon: string }> = {
  "mudanca-mundo": {
    id: "mudanca-mundo",
    title: "Mudança · Pelo Mundo",
    subtitle: "Sete faixas sobre recomeçar",
    description: "Mudança, arrependimento e novos caminhos em seis faixas vocais e uma instrumental. Volver a Vivir abre a coleção com violão e palmas; o bônus em hebraico encerra a viagem. Gravações de IA do laboratório criativo, ainda não distribuídas nas lojas e sem revisão linguística nativa. A tentativa em aramaico/siríaco foi mantida como instrumental, sem letra cantada.",
    icon: "↗",
  },
  "familia-mundo": {
    id: "familia-mundo",
    title: "Família · Pelo Mundo",
    subtitle: "Tema, ritmo e idioma de cada país",
    description: "Adaptações experimentais em Kriolu de Santiago, espanhol cubano e isiZulu, inspiradas no funaná, no son e no kwela. Estas são escolhas entre a diversidade de línguas de cada país, não sua única representação. Faixas de IA ainda não distribuídas; as versões PT-BR foram preservadas em categoria separada.",
    icon: "⌂",
  },
  "amizade-mundo": {
    id: "amizade-mundo",
    title: "Amizade · Pelo Mundo",
    subtitle: "Três países, encontros sem fronteiras",
    description: "Adaptações experimentais em inglês jamaicano, espanhol colombiano e japonês, inspiradas no ska, na cumbia e em texturas festivas do Japão. Faixas de IA ainda não distribuídas; as versões PT-BR continuam disponíveis separadamente.",
    icon: "∞",
  },
  "familia": {
    id: "familia",
    title: "Família · Versões PT-BR",
    subtitle: "As gravações em português preservadas",
    description: "Três composições originais geradas com IA, em português, com inspirações no funaná de Cabo Verde, no son cubano e no kwela sul-africano. Novas faixas do laboratório criativo, ainda não distribuídas.",
    icon: "⌂",
  },
  "amizade": {
    id: "amizade",
    title: "Amizade · Versões PT-BR",
    subtitle: "As gravações em português preservadas",
    description: "Três composições originais geradas com IA, em português, inspiradas no ska jamaicano, na cumbia colombiana e em texturas festivas do Japão. Novas faixas do laboratório criativo, ainda não distribuídas.",
    icon: "∞",
  },
  "brasil-em-festa": {
    id: "brasil-em-festa",
    title: "Brasil em Festa",
    subtitle: "Bônus: forró de homenagem ao Nordeste",
    description: "Janelas em Compasso celebra a diversidade, a cultura, o trabalho e a alegria do Nordeste com forró pé de serra. Composição original gerada com IA, ainda não distribuída nas plataformas.",
    icon: "♫",
  },
  "lumen-trap-oficiais": {
    id: "lumen-trap-oficiais",
    title: "Lúmen Trap · Oficiais",
    subtitle: "Lançamentos oficiais já distribuídos",
    description: "Faixas oficiais da Lúmen Trap disponíveis nas plataformas de streaming.",
    icon: "✦",
  },
  "lumen-trap-exclusivas": {
    id: "lumen-trap-exclusivas",
    title: "Lúmen Trap · Exclusivas",
    subtitle: "Versões especiais que vivem primeiro aqui",
    description: "Masters e versões exclusivas da Lúmen Trap disponíveis somente no Jukeboxia.",
    icon: "◈",
  },
  "estrela-do-meio": {
    id: "estrela-do-meio",
    title: "Minha Eterna Estrela do Meio",
    subtitle: "Homenagem a Adriana Sayuri",
    description: "Para Sayuri, a estrela do meio das Três Marias. Uma canção de saudade e gratidão pela luz que permanece.",
    icon: "✦",
  },
  "ser-feliz": {
    id: "ser-feliz",
    title: "Ser Feliz",
    subtitle: "Alegria mesmo quando tudo não está bom",
    description: "Músicas que lembram que a felicidade é uma escolha, mesmo nos dias difíceis.",
    icon: "☀️",
  },
  "resiliencia": {
    id: "resiliencia",
    title: "Resiliência",
    subtitle: "Nunca desistir, perseverar",
    description: "Músicas que dão força pra continuar quando tudo parece difícil demais.",
    icon: "🔥",
  },
  "luz-interior": {
    id: "luz-interior",
    title: "Luz Interior",
    subtitle: "Encontrar a luz dentro de si",
    description: "Músicas que iluminam o caminho de dentro pra fora.",
    icon: "✨",
  },
  "esperanca": {
    id: "esperanca",
    title: "Esperança",
    subtitle: "Manter a esperança viva",
    description: "Músicas que acendem a luz no fim do túnel.",
    icon: "🌱",
  },
  "forca-interior": {
    id: "forca-interior",
    title: "Força Interior",
    subtitle: "A força que vem de dentro",
    description: "Músicas que despertam o poder que já existe em você.",
    icon: "⚡",
  },
  "transformacao": {
    id: "transformacao",
    title: "Transformação",
    subtitle: "Renascer e se transformar",
    description: "Músicas sobre a beleza de mudar, crescer e se reinventar.",
    icon: "🦋",
  },
  "liberdade": {
    id: "liberdade",
    title: "Liberdade",
    subtitle: "Ser livre, quebrar correntes",
    description: "Músicas que celebram a liberdade em todas as suas formas.",
    icon: "🕊️",
  },
  "conexao": {
    id: "conexao",
    title: "Conexão",
    subtitle: "Conexão entre pessoas",
    description: "Músicas sobre o poder de se conectar com o outro.",
    icon: "🤝",
  },
  "evolucao": {
    id: "evolucao",
    title: "Evolução",
    subtitle: "Crescer e evoluir",
    description: "Músicas que celebram o crescimento e a jornada de evoluir.",
    icon: "🚀",
  },
  "harmonia": {
    id: "harmonia",
    title: "Harmonia",
    subtitle: "Equilíbrio e paz",
    description: "Músicas que trazem equilíbrio, paz e serenidade.",
    icon: "🎵",
  },
};

export const tracks: Track[] = [
  ...mudancaTracks,
  ...familiaAmizadeIdiomasTracks,
  ...familiaAmizadeTracks,
  // ========== TEMA 1: SER FELIZ ==========
  {
    id: "ser-feliz-1",
    title: "Felicidade Mesmo Assim",
    style: "Samba",
    language: "Português",
    flag: "🇧🇷",
    country: "Brasil",
    neonColor: "#ffd740",
    neonColorRgb: "255, 215, 64",
    audioUrl: `${CDN}/RlZVLUAnmcXlodFf.mp3`,
    audioUrlAlt: `${CDN}/NCbaOKQEHmomsqFo.mp3`,
    theme: "ser-feliz",
  },
  {
    id: "ser-feliz-2",
    title: "Joy in the Storm",
    style: "Soul",
    language: "English",
    flag: "🇺🇸",
    country: "USA",
    neonColor: "#ff6ec7",
    neonColorRgb: "255, 110, 199",
    audioUrl: `${CDN}/HzkCgkTOkLupNnof.mp3`,
    audioUrlAlt: `${CDN}/UyWiMWDdFgOqjORo.mp3`,
    theme: "ser-feliz",
  },

  // ========== TEMA 2: RESILIÊNCIA ==========
  {
    id: "resiliencia-1",
    title: "Nunca Desisto",
    style: "Flamenco",
    language: "Español",
    flag: "🇪🇸",
    country: "Espanha",
    neonColor: "#ff5722",
    neonColorRgb: "255, 87, 34",
    audioUrl: `${CDN}/XnrUDZcxUoHBvpUd.mp3`,
    audioUrlAlt: `${CDN}/XBjRfjaMlAxbrdLL.mp3`,
    theme: "resiliencia",
  },
  {
    id: "resiliencia-2",
    title: "Persévérance",
    style: "Chanson",
    language: "Français",
    flag: "🇫🇷",
    country: "França",
    neonColor: "#9c27b0",
    neonColorRgb: "156, 39, 176",
    audioUrl: `${CDN}/zTAHSbNWpyyRlYnc.mp3`,
    audioUrlAlt: `${CDN}/EkiIPEYZWKTjmOqA.mp3`,
    theme: "resiliencia",
  },

  // ========== TEMA 3: LUZ INTERIOR ==========
  {
    id: "luz-interior-1",
    title: "Inner Light",
    style: "J-Pop",
    language: "日本語",
    flag: "🇯🇵",
    country: "Japão",
    neonColor: "#ffc107",
    neonColorRgb: "255, 193, 7",
    audioUrl: `${CDN}/jsmIOTbaOdthITPz.mp3`,
    audioUrlAlt: `${CDN}/jsmIOTbaOdthITPz.mp3`,
    theme: "luz-interior",
  },
  {
    id: "luz-interior-2",
    title: "Love Yourself Always",
    style: "Afrobeat",
    language: "Pidgin English",
    flag: "🇳🇬",
    country: "Nigéria",
    neonColor: "#4caf50",
    neonColorRgb: "76, 175, 80",
    audioUrl: `${CDN}/mFVhcaNAHtaowdUt.mp3`,
    audioUrlAlt: `${CDN}/ojXDZhQZimvZuSqe.mp3`,
    theme: "luz-interior",
  },

  // ========== TEMA 4: ESPERANÇA ==========
  {
    id: "esperanca-1",
    title: "Hope Song",
    style: "K-Pop",
    language: "한국어",
    flag: "🇰🇷",
    country: "Coreia do Sul",
    neonColor: "#00bcd4",
    neonColorRgb: "0, 188, 212",
    audioUrl: `${CDN}/XxWLYTIutKQovvEg.mp3`,
    audioUrlAlt: `${CDN}/XxWLYTIutKQovvEg.mp3`,
    theme: "esperanca",
  },
  {
    id: "esperanca-2",
    title: "Irie Vibes",
    style: "Reggae",
    language: "English",
    flag: "🇯🇲",
    country: "Jamaica",
    neonColor: "#8bc34a",
    neonColorRgb: "139, 195, 74",
    audioUrl: `${CDN}/qPqdbFMRKpIKmvQA.mp3`,
    audioUrlAlt: `${CDN}/SHXNQqRKCwReNFxb.mp3`,
    theme: "esperanca",
  },

  // ========== TEMA 5: FORÇA INTERIOR ==========
  {
    id: "forca-interior-1",
    title: "Forza Dentro",
    style: "Ópera",
    language: "Italiano",
    flag: "🇮🇹",
    country: "Itália",
    neonColor: "#e91e63",
    neonColorRgb: "233, 30, 99",
    audioUrl: `${CDN}/oNgGLhfuhHljjTUQ.mp3`,
    audioUrlAlt: `${CDN}/aLcLhHgeZLVseXbC.mp3`,
    theme: "forca-interior",
  },
  {
    id: "forca-interior-2",
    title: "Mi Fuerza",
    style: "Tango",
    language: "Español",
    flag: "🇦🇷",
    country: "Argentina",
    neonColor: "#f44336",
    neonColorRgb: "244, 67, 54",
    audioUrl: `${CDN}/RlZVLUAnmcXlodFf.mp3`,
    audioUrlAlt: `${CDN}/NCbaOKQEHmomsqFo.mp3`,
    theme: "forca-interior",
  },

  // ========== TEMA 6: TRANSFORMAÇÃO ==========
  {
    id: "transformacao-1",
    title: "Metamorphosis",
    style: "Rock",
    language: "English",
    flag: "🇺🇸",
    country: "USA",
    neonColor: "#2196f3",
    neonColorRgb: "33, 150, 243",
    audioUrl: `${CDN}/HzkCgkTOkLupNnof.mp3`,
    audioUrlAlt: `${CDN}/UyWiMWDdFgOqjORo.mp3`,
    theme: "transformacao",
  },
  {
    id: "transformacao-2",
    title: "Renascimento",
    style: "Bossa Nova",
    language: "Português",
    flag: "🇧🇷",
    country: "Brasil",
    neonColor: "#ff1744",
    neonColorRgb: "255, 23, 68",
    audioUrl: `${CDN}/XnrUDZcxUoHBvpUd.mp3`,
    audioUrlAlt: `${CDN}/XBjRfjaMlAxbrdLL.mp3`,
    theme: "transformacao",
  },

  // ========== TEMA 7: LIBERDADE ==========
  {
    id: "liberdade-1",
    title: "Libertad",
    style: "Reggaeton",
    language: "Español",
    flag: "🇪🇸",
    country: "Espanha",
    neonColor: "#00e676",
    neonColorRgb: "0, 230, 118",
    audioUrl: `${CDN}/zTAHSbNWpyyRlYnc.mp3`,
    audioUrlAlt: `${CDN}/EkiIPEYZWKTjmOqA.mp3`,
    theme: "liberdade",
  },
  {
    id: "liberdade-2",
    title: "Liberté",
    style: "Eletrônica",
    language: "Français",
    flag: "🇫🇷",
    country: "França",
    neonColor: "#ffc107",
    neonColorRgb: "255, 193, 7",
    audioUrl: `${CDN}/jsmIOTbaOdthITPz.mp3`,
    audioUrlAlt: `${CDN}/mFVhcaNAHtaowdUt.mp3`,
    theme: "liberdade",
  },

  // ========== TEMA 8: CONEXÃO ==========
  {
    id: "conexao-1",
    title: "つながり (Tsunagari)",
    style: "Ambient",
    language: "日本語",
    flag: "🇯🇵",
    country: "Japão",
    neonColor: "#9c27b0",
    neonColorRgb: "156, 39, 176",
    audioUrl: `${CDN}/ojXDZhQZimvZuSqe.mp3`,
    audioUrlAlt: `${CDN}/XxWLYTIutKQovvEg.mp3`,
    theme: "conexao",
  },
  {
    id: "conexao-2",
    title: "Connection Strong",
    style: "Highlife",
    language: "Yoruba/English",
    flag: "🇳🇬",
    country: "Nigéria",
    neonColor: "#4caf50",
    neonColorRgb: "76, 175, 80",
    audioUrl: `${CDN}/qPqdbFMRKpIKmvQA.mp3`,
    audioUrlAlt: `${CDN}/SHXNQqRKCwReNFxb.mp3`,
    theme: "conexao",
  },

  // ========== TEMA 9: EVOLUÇÃO ==========
  {
    id: "evolucao-1",
    title: "Evolution Sound",
    style: "Dancehall",
    language: "English",
    flag: "🇯🇲",
    country: "Jamaica",
    neonColor: "#ff6ec7",
    neonColorRgb: "255, 110, 199",
    audioUrl: `${CDN}/oNgGLhfuhHljjTUQ.mp3`,
    audioUrlAlt: `${CDN}/oNgGLhfuhHljjTUQ.mp3`,
    theme: "evolucao",
  },
  {
    id: "evolucao-2",
    title: "진화 (Jinhwa)",
    style: "Trap",
    language: "한국어",
    flag: "🇰🇷",
    country: "Coreia do Sul",
    neonColor: "#00bcd4",
    neonColorRgb: "0, 188, 212",
    audioUrl: `${CDN}/aLcLhHgeZLVseXbC.mp3`,
    audioUrlAlt: `${CDN}/RlZVLUAnmcXlodFf.mp3`,
    theme: "evolucao",
  },

  // ========== TEMA 10: HARMONIA ==========
  {
    id: "harmonia-1",
    title: "Armonia Perfetta",
    style: "Clássica",
    language: "Italiano",
    flag: "🇮🇹",
    country: "Itália",
    neonColor: "#e91e63",
    neonColorRgb: "233, 30, 99",
    audioUrl: `${CDN}/NCbaOKQEHmomsqFo.mp3`,
    audioUrlAlt: `${CDN}/HzkCgkTOkLupNnof.mp3`,
    theme: "harmonia",
  },
  {
    id: "harmonia-2",
    title: "Armonia",
    style: "Milonga",
    language: "Español",
    flag: "🇦🇷",
    country: "Argentina",
    neonColor: "#f44336",
    neonColorRgb: "244, 67, 54",
    audioUrl: `${CDN}/UyWiMWDdFgOqjORo.mp3`,
    audioUrlAlt: `${CDN}/XnrUDZcxUoHBvpUd.mp3`,
    theme: "harmonia",
  },

  // ========== BÔNUS: FADO ESPECIAL ==========
  {
    id: "fado-felicidade",
    title: "Fado da Felicidade",
    style: "Fado",
    language: "Português",
    flag: "🇵🇹",
    country: "Portugal",
    neonColor: "#2196f3",
    neonColorRgb: "33, 150, 243",
    audioUrl: `${CDN}/XBjRfjaMlAxbrdLL.mp3`,
    audioUrlAlt: `${CDN}/zTAHSbNWpyyRlYnc.mp3`,
    theme: "harmonia",
  },

  // ========== LÚMEN TRAP · LANÇAMENTOS OFICIAIS ==========
  {
    id: "lumen-trap-quando-o-amor-responde-oficial",
    title: "Quando O Amor Responde",
    style: "Lúmen Trap",
    language: "Português",
    flag: "🇧🇷",
    country: "Brasil",
    neonColor: "#1ed760",
    neonColorRgb: "30, 215, 96",
    audioUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031543551/UXKYbJVfWePIHQnm.mp3",
    audioUrlAlt: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031543551/UXKYbJVfWePIHQnm.mp3",
    durationSeconds: 293,
    theme: "lumen-trap-oficiais",
    isOfficial: true,
    spotifyUrl: "https://open.spotify.com/track/4p9rYCcHhsFJg6HZxWpjbf",
    appleMusicUrl: "https://music.apple.com/us/album/quando-o-amor-responde-single/6827410725",
  },
  {
    id: "lumen-trap-mesmo-depois-de-tanto-tempo",
    title: "Mesmo Depois De Tanto Tempo",
    style: "Lúmen Trap",
    language: "Português",
    flag: "🇧🇷",
    country: "Brasil",
    neonColor: "#c084fc",
    neonColorRgb: "192, 132, 252",
    audioUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031543551/fgXFCOnFxZpCWLjj.mp3",
    audioUrlAlt: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031543551/fgXFCOnFxZpCWLjj.mp3",
    theme: "lumen-trap-oficiais",
    isOfficial: true,
    spotifyUrl: "https://open.spotify.com/track/5v1C4UqAZ1EXWZN4h8aN7q",
  },
  {
    id: "lumen-trap-seu-nome-no-meu-silencio-522",
    title: "Seu Nome No Meu Silêncio — Radio Edit",
    style: "Lúmen Trap",
    language: "Português",
    flag: "🇧🇷",
    country: "Brasil",
    neonColor: "#f472b6",
    neonColorRgb: "244, 114, 182",
    audioUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031543551/PrfDvadfEojmYoXV.mp3",
    audioUrlAlt: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031543551/PrfDvadfEojmYoXV.mp3",
    theme: "lumen-trap-oficiais",
    isOfficial: true,
    spotifyUrl: "https://open.spotify.com/track/1nD95ZkhORuJ7xipcDWxGV",
  },
  {
    id: "lumen-trap-em-todas-as-vidas",
    title: "Em Todas As Vidas — Radio Edit",
    style: "Lúmen Trap",
    language: "Português",
    flag: "🇧🇷",
    country: "Brasil",
    neonColor: "#22d3ee",
    neonColorRgb: "34, 211, 238",
    audioUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031543551/SilxUpUrYwsRxmoT.mp3",
    audioUrlAlt: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031543551/SilxUpUrYwsRxmoT.mp3",
    theme: "lumen-trap-oficiais",
    isOfficial: true,
    spotifyUrl: "https://open.spotify.com/track/4LMUCJfzHwAC1aWNWyNDWH",
  },
  {
    id: "lumen-trap-barulho-na-cabeca",
    title: "Barulho Na Cabeça",
    style: "Lúmen Trap",
    language: "Português",
    flag: "🇧🇷",
    country: "Brasil",
    neonColor: "#facc15",
    neonColorRgb: "250, 204, 21",
    audioUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031543551/gtEYpZWwBperuWxX.mp3",
    audioUrlAlt: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031543551/gtEYpZWwBperuWxX.mp3",
    theme: "lumen-trap-oficiais",
    isOfficial: true,
    spotifyUrl: "https://open.spotify.com/track/3wLERXZAfkQJyKQSJ90PXg",
  },
  {
    id: "lumen-trap-a-ultima-cancao-de-amor",
    title: "A Última Canção de Amor — Radio Edit",
    style: "Lúmen Trap",
    language: "Português",
    flag: "🇧🇷",
    country: "Brasil",
    neonColor: "#a3e635",
    neonColorRgb: "163, 230, 53",
    audioUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031543551/fVhyaBCwhlQfvNoV.mp3",
    audioUrlAlt: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031543551/fVhyaBCwhlQfvNoV.mp3",
    theme: "lumen-trap-oficiais",
    isOfficial: true,
    spotifyUrl: "https://open.spotify.com/track/2PfSFdImeGKpmSRMqPRY3Z",
  },
  {
    id: "lumen-trap-te-esquecer-por-mim",
    title: "Te Esquecer Por Mim",
    style: "Lúmen Trap",
    language: "Português",
    flag: "🇧🇷",
    country: "Brasil",
    neonColor: "#fb7185",
    neonColorRgb: "251, 113, 133",
    durationSeconds: 309,
    theme: "lumen-trap-oficiais",
    isOfficial: true,
    isStreamingOnly: true,
    spotifyUrl: "https://open.spotify.com/track/4NziFN59irlEz7Q8jgy0fS",
  },
  {
    id: "lumen-trap-quem-aguenta-o-peso",
    title: "Quem Aguenta O Peso Aprende A Voar",
    style: "Lúmen Trap",
    language: "Português",
    flag: "🇧🇷",
    country: "Brasil",
    neonColor: "#f97316",
    neonColorRgb: "249, 115, 22",
    durationSeconds: 231,
    theme: "lumen-trap-oficiais",
    isOfficial: true,
    isStreamingOnly: true,
    spotifyUrl: "https://open.spotify.com/track/169QWFHcxNUPolAzjZsBPE",
  },
  {
    id: "lumen-trap-nosso-sol-gunesimiz",
    title: "Nosso Sol (GÜNEŞİMİZ)",
    style: "Lúmen Trap",
    language: "Português · Türkçe",
    flag: "🇧🇷",
    country: "Brasil · Turquia",
    neonColor: "#fbbf24",
    neonColorRgb: "251, 191, 36",
    durationSeconds: 272,
    theme: "lumen-trap-oficiais",
    isOfficial: true,
    isStreamingOnly: true,
    spotifyUrl: "https://open.spotify.com/track/63ZdWETRdgIIVOUfVvR20a",
  },
  {
    id: "lumen-trap-vindo-de-vagarinho",
    title: "Vindo De Vagarinho",
    style: "Lúmen Trap",
    language: "Português",
    flag: "🇧🇷",
    country: "Brasil",
    neonColor: "#38bdf8",
    neonColorRgb: "56, 189, 248",
    durationSeconds: 132,
    theme: "lumen-trap-oficiais",
    isOfficial: true,
    isStreamingOnly: true,
    spotifyUrl: "https://open.spotify.com/track/78jU6WNSixafZUVLkFszcX",
  },
  {
    id: "lumen-trap-quando-so-resta-a-fe",
    title: "Quando Só Resta A Fé",
    style: "Lúmen Trap",
    language: "Português",
    flag: "🇧🇷",
    country: "Brasil",
    neonColor: "#a3e635",
    neonColorRgb: "163, 230, 53",
    durationSeconds: 266,
    theme: "lumen-trap-oficiais",
    isOfficial: true,
    isStreamingOnly: true,
    spotifyUrl: "https://open.spotify.com/track/3rMgWsMOPVONI8hCkDRQSy",
  },
  {
    id: "lumen-trap-nosso-sol-radio-edit",
    title: "Nosso Sol — Radio Edit",
    style: "Lúmen Trap",
    language: "Português",
    flag: "🇧🇷",
    country: "Brasil",
    neonColor: "#c084fc",
    neonColorRgb: "192, 132, 252",
    durationSeconds: 211,
    theme: "lumen-trap-oficiais",
    isOfficial: true,
    isStreamingOnly: true,
    spotifyUrl: "https://open.spotify.com/track/7pbZJAlV2ld18aoABkTsze",
  },
  {
    id: "lumen-trap-soeu-e-voce",
    title: "SÓEu E VOCÉ",
    style: "Lúmen Trap",
    language: "Português",
    flag: "🇧🇷",
    country: "Brasil",
    neonColor: "#e879f9",
    neonColorRgb: "232, 121, 249",
    durationSeconds: 157,
    theme: "lumen-trap-oficiais",
    isOfficial: true,
    isStreamingOnly: true,
    spotifyUrl: "https://open.spotify.com/track/45fq33bcx8AhZk68ihLGzq",
  },
  // ========== LÚMEN TRAP · VERSÕES EXCLUSIVAS DO JUKEBOXIA ==========
  {
    id: "lumen-trap-quando-o-amor-responde-exclusiva",
    title: "Quando o Amor Responde — Versão Exclusiva",
    style: "Lúmen Trap",
    language: "Português",
    flag: "🇧🇷",
    country: "Brasil",
    neonColor: "#fb7185",
    neonColorRgb: "251, 113, 133",
    audioUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031543551/lkNyxFwqFWbXGAfL.mp3",
    audioUrlAlt: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031543551/lkNyxFwqFWbXGAfL.mp3",
    durationSeconds: 305,
    theme: "lumen-trap-exclusivas",
    isExclusive: true,
  },
  estrelaDoMeioTrack,
];

export function getTracksByTheme(themeId: ThemeId): Track[] {
  return tracks.filter((track) => track.theme === themeId);
}

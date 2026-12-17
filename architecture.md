# Jukeboxia — arquitetura existente

O projeto usa React e TypeScript, Vite e Tailwind, com estilo Neon Vinyl Lounge já estabelecido: fundo escuro, acentos neon por tema, animações de vinil e tipografia Righteous com Space Grotesk. A atualização de catálogo reaproveita esse visual, sem redesenho.

`client/src/lib/musicData.ts` centraliza temas e o catálogo. Coleções são módulos tipados pelo contrato `Track`, importados nesse catálogo; `getTracksByTheme` alimenta a página inicial. `Home.tsx` mantém a seleção de tema; `TrackCard.tsx` apresenta informações, notas e ação de tocar; `useAudioPlayer.ts` controla o elemento HTMLAudioElement e os controles atuais.

A publicação oficial deste site usa o repositório `Ichi-go-Ichi-e-Producao/jukebox-ia` e o workflow de GitHub Pages existente, acionado por push na branch `main`. O Vite usa o caminho base de produção `/jukebox-ia/` e gera `dist/public`. Esta atualização não pertence ao projeto separado Lúmen Hub, não cria um site substituto nem altera a configuração de hospedagem.

A coleção Mudança usa `client/src/lib/mudancaTracks.ts`. Seus sete MP3s ficam em `client/public/audio/mudanca-20261212/`, copiados pelo build para a saída estática e servidos por URLs absolutas do próprio GitHub Pages. Fontes, traduções e o manifesto com hashes ficam em `docs/mudanca-20261212/`. As 48 faixas anteriores e seus destinos permanecem intactos.

O deploy existente executa TypeScript, testes do catálogo e das salvaguardas de segurança, verificações operacionais e build. Testes da nova coleção verificam identidade, ordem, rótulo instrumental, preservação do catálogo e integridade dos MP3s. A confirmação de publicação exige resposta pública da página e dos áudios, além de verificar reprodução real no player.

## Coleção de homenagem a Sayuri

`client/src/lib/estrelaDoMeioTrack.ts` mantém a faixa única e a URL da capa da homenagem. O catálogo importa esse módulo e adiciona exatamente uma música às 55 anteriores. O novo tema `estrela-do-meio` aparece próximo às coleções Lúmen, com cor dourada discreta. A página Home exibe a capa inteira e a coda da homenagem quando esse tema está ativo, reutilizando TrackCard e useAudioPlayer.

Os arquivos de reprodução ficam em `client/public/audio/estrela-do-meio/` e `client/public/covers/estrela-do-meio/`. `docs/estrela-do-meio-20261218/manifest.json` registra hashes das fontes e das cópias publicáveis, dimensões e tratamento técnico. A seleção inicial aceita `?tema=estrela-do-meio`, mantendo Mudança quando o parâmetro é ausente ou inválido. Não há mudança de rotas, contas, hospedagem, player ou links externos existentes.

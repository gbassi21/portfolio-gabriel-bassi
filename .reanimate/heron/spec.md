# Medidas do clone (referência: heronaiapp.com, vista em 2026-12-13)

Altura total da página, original e clone:

| Tela | Original | Clone |
|---|---|---|
| Desktop 2400×1068 | 19.703 px | 19.701 px |
| Tablet 820×1060 | 14.289 px | 14.233 px |
| Celular 390×844 | 11.850 px | 11.741 px |

- Unidade `rem`: largura/172,8 no desktop; /83,4 até 991 px; /39,3 até 767 px.
- Cores: papel `#f5f4ef`, tinta `#282828`, laranja `#fa3600`, linhas `#b3b3af`.
- Abertura: 7,3 s. Contador 0→60% em 3 s e 60→100% em 2,5 s; cortina abre aos 6 s por 0,8 s.
- Textos: palavras sobem 100% em 0,8 s, intervalo 0,02 s, `power2.out`.
- Botões: preenchimento em pixels, 0,58 s, 20 quadros.
- Mapa: cena presa, ligada à rolagem; no desktop ocupa 7.481 px.
- Mudanças por tela: menu em painel até 991 px; "problema" e "como trabalho" viram carrossel até 767 px.

## Provisório
Textos, logo, logos de clientes, contatos, fontes e ilustrações. O selo Awwwards, os créditos da Bearplus e o aviso de cookies ficaram fora.

## Manutenção
- `?semloader` no endereço pula a abertura.
- `node tools/gen-art.mjs` recria as ilustrações. A máscara dos botões está embutida no fim de `css/style.css`: se mudar `pixel-mask.svg`, atualize lá também.
- `node tools/gen-forma.mjs` recria `forma/Gabriel Bassi.html`, a versão parada para o editor Forma. Com o servidor ligado, `/editor` abre o Forma já com ela.
- A página tem `noindex`; retire ao publicar com conteúdo próprio.

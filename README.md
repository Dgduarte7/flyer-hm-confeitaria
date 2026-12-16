# HM Confeitaria · Flyers 3D e vídeos

Flyers 3D e vídeos de 15 s para os stories de uma confeitaria, usando as fotos do próprio Instagram da cliente.

**[▶ Ver a galeria](https://dgduarte7.github.io/flyer-hm-confeitaria/)**

![Flyer](flyer-doces.png)

## O que foi feito
- **Docinhos**: flyer em PNG + vídeo em MP4 (`flyer-doces.html`)
- **Bolos**: flyer em PNG + vídeo em MP4 (`flyer-bolos.html`)
- **Salgados e festa na caixa**: flyer em PNG + vídeo em MP4 (`flyer-salgados.html`)

Visual: rosa e chocolate, com calda escorrendo no topo e granulado e corações no vídeo. Tudo no formato dos stories do Instagram (1080×1920).

## Como funciona
1. Cada flyer é uma **página HTML + CSS** com efeitos 3D (perspectiva, extrusão do texto, sombras e brilho).
2. A mesma página vira vídeo ao abrir com `?video` na URL, que liga as animações.
3. O script **`video-render/render.js`** (Node.js + Puppeteer) abre a página num Chrome sem janela e:
   - tira uma captura para gerar o **PNG**;
   - ou "congela" a animação em cada um dos 30 quadros por segundo e manda as capturas para
     `encoder.html`, que codifica em **H.264 com a API WebCodecs** e monta o **MP4** com `mp4-muxer`.

Assim o vídeo sai sem engasgos e **sem precisar do ffmpeg**.

## Estrutura
```
flyer-doces.html              docinhos
flyer-bolos.html              bolos
flyer-salgados.html           salgados e festa na caixa
hm.css + hm-anim.css          visual e animações da marca
hm.js                         recorte das fotos (data-crop), contato e modo vídeo
anim.css                      animações (ligadas com ?video na URL)
fotos/                        fotos do Instagram da cliente
video-render/render.js        gera PNG e MP4 (comentado)
video-render/encoder.html     codificador H.264 que roda no Chrome
index.html                    galeria publicada no GitHub Pages
```

## Como gerar de novo
Requisitos: Node.js e Google Chrome instalados.
```bash
cd video-render && npm install && cd ..
node video-render/render.js png flyer-doces.html flyer-doces.png
node video-render/render.js video "flyer-salgados.html?video" video-salgados.mp4 15
```

## Tecnologias
HTML5 · CSS3 (3D transforms, animações) · JavaScript · Node.js · Puppeteer · WebCodecs · mp4-muxer

---
Trabalho feito para um negócio local de Porto Alegre. Feito por **Douglas Duarte** · [Outros projetos](https://github.com/Dgduarte7)

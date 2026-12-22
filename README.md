# Portfólio — Paulo Henrique Sendas

Site de página única em HTML, CSS e JavaScript puros. Não precisa de build.

```
index.html       → estrutura e textos
css/style.css    → visual (cores, tipografia, layout)
js/script.js     → dados de projetos/habilidades + interações
assets/          → cv.pdf e og-image.png (adicione você)
```

## 1. Preencher os placeholders

Procure por `EDITAR` (Ctrl+F) nos arquivos. Em `index.html`:

- **Cargo e bio** (seção Hero), **Sobre**, **Formação & Experiência** (timeline): troque os textos entre `[colchetes]`.
- **E-mail**: troque `seu-email@exemplo.com` (aparece 2x na seção Contato).
- **SEO / Open Graph**: título, descrição e URLs no `<head>`.
- **Currículo**: salve o PDF em `assets/cv.pdf`.
- **Imagem de compartilhamento**: `assets/og-image.png` (1200×630).

Para adicionar uma etapa na timeline, copie um `<li class="timeline-item">` inteiro.

**Cor de destaque**: em `css/style.css`, altere `--accent` no bloco do tema escuro e no do tema claro.

## 2. Adicionar projetos

Em `js/script.js`, edite o array `projects`. Cada objeto vira um card:

```js
{
  title: "Meu Projeto",
  description: "O que ele faz.",
  tags: ["Java", "Spring"],
  repo: "https://github.com/sendaspaulo/meu-projeto", // "" esconde o link
  demo: "",                                          // "" esconde o link
  icon: "java", // chave do objeto `icons`
},
```

Opcionais: `featured: true` (card grande em destaque, no topo), `tagline`, `highlights: [...]` e `private: true` (mostra "Repositório privado" quando `repo` está vazio).

Clicar num card abre um modal com mais detalhes. O conteúdo vem do campo `details` do projeto:

```js
details: {
  about: ["Parágrafo 1", "Parágrafo 2"],  // Sobre o projeto
  features: ["..."],                        // Funcionalidades
  tech: ["..."],                            // Arquitetura e decisões
  role: "O que você fez no projeto.",       // Meu papel
},
```

Habilidades funcionam igual, no array `skills`. Para um ícone novo, adicione um SVG ao objeto `icons` e use a chave dele.

### Páginas de projeto (estudos de caso)

Projetos com `page` no array viram um link para uma página própria em `projetos/`
(hoje: `projetos/tennix.html`, `projetos/vivanti.html`, `projetos/nazza.html` e `projetos/frota.html`). Para criar outra, copie uma delas,
troque os textos e as imagens e aponte `page` para o novo arquivo.

- Capturas ficam em `assets/projetos/<projeto>/`, em WebP, em dois tamanhos: `nome.webp`
  (grande, usada no zoom) e `nome-sm.webp` (miniatura).
- Coloque cada imagem dentro de `<button class="zoom" data-full="...">` para ela abrir ampliada ao clicar.
- Os campos `[Seu papel]`, `[Início — atual]` e "O que eu fiz" estão marcados com `EDITAR`.
- As capturas atuais foram feitas em ambiente local com dados fictícios. No Vivanti, os nomes de clientes
  foram trocados e as telas fiscais e financeiras ficaram de fora.

### Pesquisa e trabalhos acadêmicos

Os cards da seção "Pesquisa" vêm do array `research` em `js/script.js`. Cada um leva a uma página em `projetos/`
(`tcc.html`, `xg.html`, `footure.html`, `cpm.html`, `paralela.html`) que reúne artigo, código e vídeo do mesmo trabalho.

- PDFs dos artigos: `assets/docs/`. Figuras e capas de vídeo: `assets/projetos/academicos/`.
- Vídeo: `<div class="video" data-yt="ID_DO_YOUTUBE" data-start="segundos">`. O player só carrega quando a pessoa clica.
- Os gráficos são SVG dentro do HTML. Cada marca com `data-tip="..."` mostra uma dica ao passar o mouse,
  e o "Ver os dados em tabela" logo abaixo traz os mesmos números.
- O currículo do botão "Baixar CV" é `assets/cv.pdf`. Substitua o arquivo para atualizar.

## 3. Visualizar localmente

Abra o `index.html` direto no navegador, ou rode um servidor local:

```bash
python3 -m http.server 8000
# acesse http://localhost:8000
```

## 4. Publicar no GitHub Pages

1. Crie um repositório chamado **`sendaspaulo.github.io`** (fica em `https://sendaspaulo.github.io/`).
   Com outro nome, o site fica em `https://sendaspaulo.github.io/<nome-do-repo>/`; nesse caso, ajuste as URLs do `<head>`.
2. Envie os arquivos:
   ```bash
   git init
   git add .
   git commit -m "Primeira versão do portfólio"
   git branch -M main
   git remote add origin https://github.com/sendaspaulo/sendaspaulo.github.io.git
   git push -u origin main
   ```
3. No GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, pasta `/ (root)`.
4. Em 1–2 minutos o site estará no ar.

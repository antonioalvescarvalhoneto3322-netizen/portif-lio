# Portfólio — Antônio Alves

Site pessoal para compartilhar meus projetos, downloads e contatos.
Estudante de Ciência da Computação e desenvolvedor.

## Projetos em produção

| Projeto | Plataforma | Acesso | Código |
|---|---|---|---|
| **Daily Maromba** (app de treinos) | Android | [APK mais recente](https://github.com/antonioalvescarvalhoneto3322-netizen/dayli-maromba/releases/latest/download/daily-maromba.apk) | [dayli-maromba](https://github.com/antonioalvescarvalhoneto3322-netizen/dayli-maromba) |
| **Ninho** (rotina e controle de tempo com IA) | Windows | [Instalador mais recente](https://github.com/antonioalvescarvalhoneto3322-netizen/Ninho/releases/latest/download/Ninho-Setup.exe) | [Ninho](https://github.com/antonioalvescarvalhoneto3322-netizen/Ninho) |
| **Extensão Suporte Genesys** (saudação automática no Genesys Cloud) | Google Chrome | Sem pacote publicado ainda | [extens-o-suporte-Genezys](https://github.com/antonioalvescarvalhoneto3322-netizen/extens-o-suporte-Genezys) |
| **Rumo ao Estrelato** (jogo de futebol) | Navegador | https://rumo-ao-estrelato.antonioalvescarvalho3322.workers.dev/ | [rumo-ao-estrelato-jogo](https://github.com/antonioalvescarvalhoneto3322-netizen/rumo-ao-estrelato-jogo) |

Outros projetos:

- **Agenda de Estudos** — https://agenda-estudos-8id2.onrender.com/

## Contato

- GitHub: https://github.com/antonioalvescarvalhoneto3322-netizen
- LinkedIn: https://www.linkedin.com/in/ant%C3%B4nio-alves-17a51b261/
- Instagram: https://www.instagram.com/antonioalvescarv/
- WhatsApp: (62) 98317-7566 — https://wa.me/5562983177566
- E-mail: antonioalvescarvalho3322@gmail.com

## Estrutura

```
index.html                 # Página principal (todas as seções)
css/style.css              # Estilos: tema claro/escuro, cards, responsividade e animações
js/main.js                 # Tema, menu mobile, rolagem, animações e versão das releases
assets/favicon.svg         # Ícone da aba
assets/img/projetos/       # Ícones e capturas de tela dos projetos
```

Seções da página: Início → Projetos em Produção → Downloads → Outros projetos → Sobre → Contato.

## Como manter

### Adicionar um projeto em produção

Copie um bloco `<article class="feature-card ...">` dentro de `.featured-grid` em `index.html` e troque
nome, descrição, funcionalidades, tags e links. A cor do card vem de uma classe própria (veja
`.fc-maromba`, `.fc-ninho`, `.fc-genesys` e `.fc-rumo` em `css/style.css`): crie uma nova com as
variáveis `--accent`, `--accent-text`, `--accent-btn` e `--accent-btn-text`.

Regra: o botão principal só aponta para uma aplicação publicada de verdade. Sem endereço público,
deixe apenas o botão do GitHub.

### Adicionar um download

Copie um bloco `<article class="dl-card" ...>` em `#downloads`. Para instaladores publicados em
**Releases** do GitHub, informe:

- `data-repo="usuario/repositorio"` e `data-asset="nome-do-arquivo"` no `<article>`;
- o link `https://github.com/usuario/repositorio/releases/latest/download/nome-do-arquivo`.

O `js/main.js` consulta a API pública do GitHub e atualiza versão, tamanho e data sozinho
(guarda o resultado por 30 minutos no navegador). Se a API não responder, ficam os valores
escritos no HTML. Se a release mais nova não tiver o arquivo, o botão passa a abrir a lista de versões.

Para um projeto sem instalador, use a classe `dl-card--pending` e explique como usar, sem link de download.

### Adicionar um projeto comum

Copie um bloco `<article class="project-card">` em `#outros-projetos`.

## Como publicar no Cloudflare

1. No painel do Cloudflare, vá em **Workers & Pages → Create** e escolha a opção de
   conectar um repositório do Git (Pages → **Connect to Git**).
2. Selecione o repositório `portif-lio`
   (https://github.com/antonioalvescarvalhoneto3322-netizen/portif-lio) e a branch
   `claude/happy-darwin-3uxnrh`.
3. Em **Framework preset** escolha **None**, deixe o **Build command** vazio e o
   **Build output directory** como `/`.
4. Clique em **Save and Deploy**. O Cloudflare mostra o link do site ao final.

Toda alteração enviada para essa branch atualiza o site automaticamente.

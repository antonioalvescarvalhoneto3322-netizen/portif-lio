# Portfólio — Antônio Alves

Site pessoal para compartilhar meus projetos e contatos.

## Projetos em destaque

- **Agenda de Estudos** — https://agenda-estudos-8id2.onrender.com/
- **Rumo ao Estrelato** (jogo de futebol) — https://rumo-ao-estrelato.antonioalvescarvalho3322.workers.dev/

## Contato

- WhatsApp: (62) 98317-7566 — https://wa.me/5562983177566
- LinkedIn: https://www.linkedin.com/in/ant%C3%B4nio-alves-17a51b261/
- Instagram: https://www.instagram.com/antonioalvescarv/
- E-mail: antonioalvescarvalho3322@gmail.com

## Estrutura

```
index.html      # Página principal
css/style.css   # Estilos (tema claro/escuro, responsivo)
js/main.js      # Menu mobile, tema e animações
```

## Como adicionar um novo projeto em destaque

Copie um bloco `<article class="project-card">` em `index.html`, troque o título,
a descrição, as tags e o link.

## Como publicar no Cloudflare

1. No painel do Cloudflare, vá em **Workers & Pages → Create** e escolha a opção de
   conectar um repositório do Git (Pages → **Connect to Git**).
2. Selecione o repositório `projetos-` e a branch `claude/happy-darwin-3uxnrh`.
3. Em **Framework preset** escolha **None**, deixe o **Build command** vazio e o
   **Build output directory** como `/`.
4. Clique em **Save and Deploy**. O Cloudflare mostra o link do site ao final.

Toda alteração enviada para essa branch atualiza o site automaticamente.

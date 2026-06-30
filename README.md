# Brasil Equipamentos — Site Institucional

Site institucional da **Brasil Equipamentos**, referência em equipamentos e acessórios para caminhões.

## Stack

- HTML5 semântico
- Tailwind CSS (CDN)
- Font Awesome 6 (CDN)
- AOS — Animate On Scroll
- Google Fonts: Bebas Neue + Roboto
- Light/Dark mode
- Popup LGPD
- WhatsApp flutuante

## Páginas

| Página | URL | Arquivo |
|---|---|---|
| Home | `/` | `index.html` |
| Produtos | `/produtos/` | `produtos/index.html` |
| Sobre nós | `/sobre/` | `sobre/index.html` |
| Nossas Unidades | `/nossas-unidades/` | `nossas-unidades/index.html` |
| Trabalhe conosco | `/trabalhe-conosco/` | `trabalhe-conosco/index.html` |
| Contato | `/contato/` | `contato/index.html` |
| Termos e Condições | `/termos-e-condicoes/` | `termos-e-condicoes/index.html` |

## Como visualizar

Use um servidor local (necessário para paths absolutos funcionarem corretamente):

```bash
npx serve .
```

Acesse `http://localhost:3000`

## Estrutura

```
brasilequipamentos/
├── index.html
├── produtos/
│   └── index.html
├── sobre/
│   └── index.html
├── nossas-unidades/
│   └── index.html
├── trabalhe-conosco/
│   └── index.html
├── contato/
│   └── index.html
├── termos-e-condicoes/
│   └── index.html
├── assets/
│   ├── css/custom.css
│   ├── js/main.js
│   └── img/
└── README.md
```

## Pendências para produção

- [ ] Substituir imagens placeholder (Unsplash) por fotos reais do cliente
- [ ] Adicionar logos das transportadoras parceiras em `assets/img/`
- [ ] Integrar formulários de contato e candidatura com backend (Formspree, e-mail SMTP, etc.)
- [ ] Adicionar logo oficial da Brasil Equipamentos no header
- [ ] Configurar domínio `brasilequipamentos.com.br` no hosting

## Desenvolvido por

[Conceito Prime](https://conceitop.com.br)

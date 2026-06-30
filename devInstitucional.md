---
name: site-institucional
description: >
  Cria sites institucionais completos, modernos e responsivos usando HTML semântico, Tailwind CSS e animações AOS.
  Use SEMPRE que o usuário pedir para criar, desenvolver ou construir um site institucional, site para empresa, landing page institucional, site para negócio local, site para clínica, escritório, oficina, loja, restaurante, ou qualquer outro tipo de site de apresentação empresarial.
  Também acione quando o usuário disser "faz um site para meu cliente", "preciso de um site", "cria um site", "desenvolve um site", mesmo sem mencionar explicitamente "institucional".
  Esta skill garante padrão profissional com light/dark mode, menu hamburger no mobile, animações AOS, scroll suave, popup LGPD, barra de scroll customizada, botões animados e commit automático das alterações.
---

# Skill — Desenvolvimento de Sites Institucionais

## Visão Geral

Esta skill define os padrões obrigatórios para criar sites institucionais para clientes. Todo site gerado deve seguir **rigorosamente** todas as diretrizes abaixo, sem exceção.

---

## Stack Obrigatória

- **HTML5 semântico** — tags corretas: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`
- **Tailwind CSS** — via CDN ou configurado via npm/vite dependendo do projeto
- **AOS (Animate On Scroll)** — para todas as animações de entrada de elementos
- **Google Fonts** — fonte escolhida conforme o nicho do cliente
- **Font Awesome 6** — **única biblioteca de ícones permitida** (CDN). Nunca usar SVGs inline ou outras libs de ícones
- **Nenhuma dependência desnecessária** — manter o projeto enxuto

---

## Processo de Criação

### 1. Briefing (perguntar antes de começar)

Antes de criar qualquer código, colete:
- Nome da empresa / marca
- Nicho / segmento de atuação
- Cores da identidade visual (ou sugerir baseado no nicho)
- Seções necessárias (padrão: Hero, Sobre, Serviços, Depoimentos, Contato)
- Informações de contato (telefone, WhatsApp, e-mail, endereço)
- Links de redes sociais
- Preferência de estilo (minimalista, arrojado, elegante, etc.)

Se o usuário já forneceu essas informações na conversa, use-as diretamente sem perguntar novamente.

### 2. Escolha da Fonte

> ⚠️ **Definir antes de qualquer código.** A fonte é parte da identidade visual — nunca usar placeholder genérico e ajustar depois. Se o cliente não tiver preferência, identificar pelo nicho e apresentar a escolha antes de iniciar.

Sempre escolha fontes do Google Fonts adequadas ao nicho. **Priorizar combinações display + body**: uma fonte impactante para títulos, uma legível para corpo de texto.

| Nicho | Display (títulos) | Body (texto) |
|---|---|---|
| Jurídico / Advocacia | Playfair Display | Source Sans 3 |
| Saúde / Clínica / Médico | Lato | Nunito |
| Tecnologia / Software | Inter | JetBrains Mono |
| Beleza / Estética | Cormorant Garamond | Jost |
| Gastronomia / Restaurante | Libre Baskerville | Raleway |
| Automotivo / Mecânica / Caminhão | Barlow Condensed | Inter |
| Construção / Engenharia | Barlow | Open Sans |
| Moda / Lifestyle | Italiana | Poppins |
| Educação / Cursos | Merriweather | Mulish |
| Financeiro / Contabilidade | Libre Franklin | DM Sans |
| Genérico / Corporativo | Plus Jakarta Sans | Inter |

**Evitar fontes excessivamente formais/serifadas em segmentos informais** (ex.: mecânica, varejo, food). A fonte deve refletir a personalidade do negócio — validar com o cliente antes de codar.

### 3. Estrutura de Arquivos

> ⚠️ **URLs limpas:** cada página interna deve ficar em sua própria pasta com `index.html`, evitando `.html` na URL.

```
projeto-cliente/
├── index.html                  ← home (única página na raiz)
├── produtos/
│   └── index.html
├── sobre/
│   └── index.html
├── contato/
│   └── index.html
├── assets/
│   ├── css/
│   │   └── custom.css
│   ├── js/
│   │   └── main.js
│   └── img/
└── README.md
```

**URLs resultantes:** `/` · `/produtos/` · `/sobre/` · `/contato/` (sem `.html`)

Usar caminhos absolutos a partir da raiz para assets e links internos: `/assets/css/custom.css`, `/produtos/`, etc.

---

## Padrões Obrigatórios de Código

### Regras Estruturais (Obrigatórias)

#### IDs em todas as seções

Toda `<section>` do site **deve** ter um atributo `id` único e descritivo (kebab-case):

```html
<section id="hero">...</section>
<section id="sobre-empresa">...</section>
<section id="avaliacoes-google">...</section>
```

#### Largura máxima de 1300px

Todo conteúdo de seção deve ficar dentro de um container com largura máxima de **1300px**:

```html
<section id="servicos" class="py-20">
  <div class="section-container">
    <!-- conteúdo -->
  </div>
</section>
```

```css
/* assets/css/custom.css */
.section-container {
  max-width: 1300px;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1rem;
  padding-right: 1rem;
}
@media (min-width: 640px) {
  .section-container { padding-left: 1.5rem; padding-right: 1.5rem; }
}
```

#### Botão em toda seção / Padrão de CTAs

**Toda seção** deve conter **pelo menos um botão ou link estilizado como CTA** (`<a>` ou `<button>` com classes de botão).

**Linguagem de CTA obrigatória** — usar sempre textos claros e diretos:

| ✅ Usar | ❌ Evitar |
|---|---|
| Falar com Atendente | Clique Aqui |
| Entrar em Contato | Saiba Mais (genérico demais) |
| Solicitar Orçamento | Acesse Agora |
| Falar pelo WhatsApp | Enviar |
| Ver Produtos | Descubra |

**CTAs de WhatsApp obrigatoriamente com ícone** para evitar confusão do usuário (o cliente deve saber que vai abrir o WhatsApp antes de clicar):

```html
<!-- CTA WhatsApp — sempre com ícone fa-whatsapp -->
<a href="https://api.whatsapp.com/send/?phone=NUMERO&text=MENSAGEM"
   target="_blank" rel="noopener"
   class="btn-primary">
  <i class="fa-brands fa-whatsapp"></i>
  Falar com Atendente
</a>
```

> Nunca deixar botão de WhatsApp sem o ícone — usuário pode clicar achando que é formulário e fechar a conversa sem interagir, perdendo a conversão.

#### Header transparente com cor no scroll

O header inicia **totalmente transparente** (sem fundo, sem sombra) e só recebe background + sombra ao rolar a página:

```html
<header id="site-header" class="site-header fixed top-0 left-0 right-0 z-50 transition-all duration-300">
```

```javascript
const header = document.getElementById('site-header');
function updateHeader() {
  header.classList.toggle('header-scrolled', window.scrollY > 50);
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();
```

```css
.site-header { background: transparent; box-shadow: none; }
.site-header.header-scrolled {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
.dark .site-header.header-scrolled { background: rgba(23, 23, 23, 0.95); }
/* No topo (sem scroll): links e ícones brancos sobre hero escuro */
.site-header:not(.header-scrolled) .header-nav-link,
.site-header:not(.header-scrolled) .header-icon-btn { color: #fff; }
```

#### Botão flutuante de WhatsApp

Sempre incluir um botão fixo no **canto inferior direito**, estilo chat widget:

```html
<a id="whatsapp-float"
   href="https://api.whatsapp.com/send/?phone=NUMERO&text=MENSAGEM"
   target="_blank" rel="noopener"
   class="whatsapp-float"
   aria-label="Falar no WhatsApp">
  <i class="fa-brands fa-whatsapp"></i>
</a>
```

```css
.whatsapp-float {
  position: fixed;
  bottom: 1.5rem;
  right: 1.5rem;
  z-index: 60;
  width: 3.75rem;
  height: 3.75rem;
  background: #25D366;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1.75rem;
  box-shadow: 0 4px 20px rgba(37, 211, 102, 0.5);
  transition: transform 0.3s ease;
}
.whatsapp-float:hover { transform: scale(1.1); }
```

> Posicionar o popup LGPD no **canto inferior esquerdo** para não conflitar com o WhatsApp.

#### Mapa — Google Maps vinculado ao Google Meu Negócio

**Sempre vincular o mapa ao Google Meu Negócio** usando o nome da empresa na query, não coordenadas brutas. Isso garante que o pin mostre o perfil completo do negócio (avaliações, horários, fotos) quando o usuário clica:

```html
<!-- ✅ CORRETO — vincula ao Google Meu Negócio pelo nome -->
<iframe
  src="https://maps.google.com/maps?q=Nome+da+Empresa+Cidade&output=embed&z=15"
  width="100%" height="400" style="border:0;" allowfullscreen loading="lazy"
  referrerpolicy="no-referrer-when-downgrade">
</iframe>

<!-- ❌ EVITAR — coordenadas sem nome, não vincula ao perfil -->
<iframe src="https://maps.google.com/maps?q=-25.4284,-49.2733&output=embed">
</iframe>
```

**Zoom padrão obrigatório: `z=15`** (mostra bairros próximos e ruas adjacentes). Evitar `z=17` ou superior — o usuário perde referências visuais de localização e precisa ajustar manualmente o mapa.

| Zoom | Resultado |
|---|---|
| `z=13` | Cidade inteira (muito longe) |
| `z=15` | ✅ Bairros + ruas próximas (ideal) |
| `z=17` | Apenas quarteirão (muito perto) |
| `z=19` | Só o endereço (inútil como referência) |

#### Font Awesome — ícones obrigatórios

```html
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
```

Exemplos:
```html
<i class="fa-solid fa-sun"></i>
<i class="fa-solid fa-moon"></i>
<i class="fa-solid fa-bars"></i>
<i class="fa-solid fa-location-dot"></i>
<i class="fa-brands fa-whatsapp"></i>
<i class="fa-brands fa-instagram"></i>
```

**Proibido:** SVGs inline, Heroicons, Lucide ou qualquer outra lib de ícones.

#### Seção de Avaliações Google

A seção de depoimentos/avaliações **deve** ter visual identificável com o Google:

- Logo "G" multicolorido oficial (SVG inline permitido **somente** para o logo Google)
- Estrelas na cor `#FBBC04`
- Cards brancos com borda sutil, avatar com inicial, badge Google
- Cores oficiais: `#4285F4` · `#EA4335` · `#FBBC04` · `#34A853`
- ID obrigatório: `id="avaliacoes-google"`
- **Preferir layout carrossel/scroll horizontal** para exibir mais avaliações sem ocupar muita altura de página (estilo TrustIndex do WordPress)

```html
<section id="avaliacoes-google" class="py-20 bg-[#f8f9fa] dark:bg-gray-900">
  <div class="section-container">
    <!-- Logo G + "Avaliações no Google" + estrelas 5,0 -->

    <!-- Carrossel com scroll horizontal suave -->
    <div class="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth
                [-ms-overflow-style:none] [scrollbar-width:none]
                [&::-webkit-scrollbar]:hidden">
      <div class="google-review-card snap-start flex-shrink-0 w-72">...</div>
      <div class="google-review-card snap-start flex-shrink-0 w-72">...</div>
      <!-- mais cards -->
    </div>
  </div>
</section>
```

> Para projetos com widget externo real, considerar integração via [EmbedSocial](https://embedsocial.com) ou [Elfsight](https://elfsight.com) (widgets de terceiros com feed live do Google).

---

### Light / Dark Mode

```html
<!-- Classe dark no <html> controlada via JS -->
<html lang="pt-BR" class="scroll-smooth">
```

```javascript
// Sempre incluir toggle de tema
const theme = localStorage.getItem('theme') || 'light';
document.documentElement.classList.toggle('dark', theme === 'dark');

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}
```

```html
<!-- Botão de toggle no header (Font Awesome) -->
<button onclick="toggleTheme()" class="header-icon-btn ..." aria-label="Alternar tema">
  <i id="icon-sun" class="fa-solid fa-sun"></i>
  <i id="icon-moon" class="fa-solid fa-moon hidden"></i>
</button>
```

Configuração Tailwind para dark mode:
```html
<script>
  tailwind.config = {
    darkMode: 'class',
    theme: {
      extend: {
        // cores customizadas do projeto
      }
    }
  }
</script>
```

---

### Menu Hamburger (Mobile)

```html
<nav>
  <!-- Desktop: links normais -->
  <div class="hidden md:flex gap-8">
    <a href="#sobre">Sobre</a>
    <!-- ... -->
  </div>

  <!-- Mobile: botão hamburger (Font Awesome) -->
  <button id="menu-toggle" class="md:hidden header-icon-btn text-2xl" aria-label="Abrir menu">
    <i class="fa-solid fa-bars"></i>
  </button>
</nav>

<!-- Drawer lateral mobile -->
<div id="mobile-menu" class="fixed inset-y-0 right-0 w-72 z-50 transform translate-x-full transition-transform duration-300 ease-in-out bg-white dark:bg-gray-900 shadow-2xl">
  <div class="flex flex-col p-8 gap-6 mt-16">
    <a href="#sobre" class="mobile-link text-xl font-medium">Sobre</a>
    <!-- ... -->
  </div>
</div>

<!-- Overlay -->
<div id="overlay" class="fixed inset-0 bg-black/50 z-40 hidden opacity-0 transition-opacity duration-300"></div>
```

```javascript
// Menu hamburger - drawer lateral
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const overlay = document.getElementById('overlay');

function openMenu() {
  mobileMenu.classList.remove('translate-x-full');
  overlay.classList.remove('hidden');
  setTimeout(() => overlay.classList.add('opacity-100'), 10);
  document.body.classList.add('overflow-hidden');
}

function closeMenu() {
  mobileMenu.classList.add('translate-x-full');
  overlay.classList.remove('opacity-100');
  setTimeout(() => overlay.classList.add('hidden'), 300);
  document.body.classList.remove('overflow-hidden');
}

menuToggle.addEventListener('click', openMenu);
overlay.addEventListener('click', closeMenu);

// Fechar ao clicar em link
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', closeMenu);
});
```

> ⚠️ **NUNCA usar dois scroll bars.** O drawer usa `position: fixed` e o body recebe `overflow-hidden` ao abrir. Revisar sempre antes de entregar.

---

### AOS — Animate On Scroll

```html
<!-- No <head> -->
<link rel="stylesheet" href="https://unpkg.com/aos@2.3.1/dist/aos.css" />

<!-- Antes do </body> -->
<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
<script>
  AOS.init({
    duration: 800,
    easing: 'ease-out-cubic',
    once: true,
    offset: 80
  });
</script>
```

Atributos AOS nos elementos:
```html
<section data-aos="fade-up">...</section>
<div data-aos="fade-right" data-aos-delay="100">...</div>
<div data-aos="fade-left" data-aos-delay="200">...</div>
<div data-aos="zoom-in" data-aos-delay="300">...</div>
```

---

### Scroll Smooth + Barra de Scroll Customizada

```html
<html class="scroll-smooth">
```

```css
/* assets/css/custom.css */

/* Barra de scroll na identidade do site */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: var(--color-primary); /* cor primária do projeto */
  border-radius: 100px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--color-primary-dark);
}
```

> Adaptar `--color-primary` para a cor principal do cliente. Exemplo: azul para tecnologia, dourado para advocacia, etc.

---

### Botões Animados

Todos os botões do site devem ter animação. Usar ao menos **uma** das seguintes técnicas:

```html
<!-- Opção 1: Pulse suave (CTA principal) -->
<button class="animate-pulse-soft bg-primary text-white px-8 py-4 rounded-full font-semibold
               hover:scale-105 hover:shadow-lg hover:shadow-primary/40
               transition-all duration-300 cursor-pointer">
  Agende agora
</button>

<!-- Opção 2: Seta animada -->
<button class="group flex items-center gap-2 ...">
  Saiba mais
  <span class="transition-transform duration-300 group-hover:translate-x-2">→</span>
</button>

<!-- Opção 3: Brilho deslizante (shimmer) -->
<button class="relative overflow-hidden ...">
  <span class="relative z-10">Entre em contato</span>
  <span class="absolute inset-0 -translate-x-full hover:translate-x-0
               bg-white/20 transition-transform duration-500 skew-x-12"></span>
</button>
```

Adicionar no Tailwind config para pulse customizado:
```javascript
tailwind.config = {
  theme: {
    extend: {
      animation: {
        'pulse-soft': 'pulse-soft 2s ease-in-out infinite',
      },
      keyframes: {
        'pulse-soft': {
          '0%, 100%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(var(--color-primary-rgb), 0.4)' },
          '50%': { transform: 'scale(1.03)', boxShadow: '0 0 0 8px rgba(var(--color-primary-rgb), 0)' },
        }
      }
    }
  }
}
```

---

### Hover Effects

Aplicar em cards, links de navegação e imagens:

```html
<!-- Card com hover -->
<div class="group bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm
            hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer">
  <div class="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center
              group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
    <!-- ícone -->
  </div>
  <h3 class="mt-4 font-semibold group-hover:text-primary transition-colors duration-300">Título</h3>
</div>

<!-- Link de nav com underline animado -->
<a href="#" class="relative after:absolute after:bottom-0 after:left-0
                   after:w-0 after:h-0.5 after:bg-primary
                   after:transition-all after:duration-300 hover:after:w-full">
  Menu Item
</a>

<!-- Imagem com zoom + overlay no hover — usar classe img-wrap no container -->
<div class="overflow-hidden rounded-2xl img-wrap">
  <img class="w-full h-64 object-cover" src="..." alt="Descrição da imagem" width="800" height="512" loading="lazy">
</div>
<!-- CSS do img-wrap em custom.css: scale(1.06) + overlay diagonal da cor primária -->
```

---

### Popup LGPD

Posicionado no **canto inferior esquerdo** (para não conflitar com o botão flutuante de WhatsApp). Pequeno e discreto.

```html
<!-- Popup LGPD - canto inferior direito -->
<div id="lgpd-popup"
     class="fixed bottom-4 left-4 z-50 max-w-xs bg-white dark:bg-gray-800
            rounded-2xl shadow-2xl p-4 border border-gray-100 dark:border-gray-700
            transform translate-y-4 opacity-0 transition-all duration-500">
  <p class="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
    🍪 Usamos cookies para melhorar sua experiência.
    <a href="/politica-de-privacidade" class="text-primary underline">Saiba mais</a>
  </p>
  <div class="flex gap-2 mt-3">
    <button onclick="acceptLGPD()"
            class="flex-1 bg-primary text-white text-xs py-2 px-3 rounded-lg
                   hover:opacity-90 transition-opacity font-medium">
      Aceitar
    </button>
    <button onclick="closeLGPD()"
            class="flex-1 border border-gray-200 dark:border-gray-600 text-xs py-2 px-3
                   rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
      Fechar
    </button>
  </div>
</div>
```

```javascript
// LGPD Popup
function showLGPD() {
  if (localStorage.getItem('lgpd-accepted')) return;
  const popup = document.getElementById('lgpd-popup');
  setTimeout(() => {
    popup.classList.remove('translate-y-4', 'opacity-0');
    popup.classList.add('translate-y-0', 'opacity-100');
  }, 2000);
}

function acceptLGPD() {
  localStorage.setItem('lgpd-accepted', 'true');
  closeLGPD();
}

function closeLGPD() {
  const popup = document.getElementById('lgpd-popup');
  popup.classList.add('translate-y-4', 'opacity-0');
}

showLGPD();
```

---

### Responsividade

Breakpoints Tailwind obrigatórios em todo componente:

| Prefixo | Tamanho |
|---|---|
| `sm:` | ≥ 640px |
| `md:` | ≥ 768px |
| `lg:` | ≥ 1024px |
| `xl:` | ≥ 1280px |

Sempre testar mentalmente nos tamanhos: **375px (iPhone SE), 768px (iPad), 1280px (Desktop)**.

Grid padrão:
```html
<!-- Cards: 1 col mobile, 2 tablet, 3 desktop -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
```

---

### Git — Commit Automático

Sempre que entregar alterações, incluir no README ou orientar o usuário a rodar:

```bash
# Ao criar o projeto
git init
git add .
git commit -m "feat: criação inicial do site [nome do cliente]"

# A cada alteração significativa
git add .
git commit -m "feat: adiciona seção de serviços"
git commit -m "fix: corrige menu mobile no iOS"
git commit -m "style: ajusta paleta de cores dark mode"
```

Padrão de commits: **Conventional Commits**
- `feat:` — nova funcionalidade/seção
- `fix:` — correção de bug
- `style:` — ajustes visuais
- `refactor:` — melhoria de código sem mudar comportamento
- `docs:` — atualização de README

---

## Seções Padrão de um Site Institucional

Ordem recomendada:

1. **Header/Nav** — Logo + menu + toggle dark/light
2. **Hero** — Headline forte + subtítulo + 2 CTAs (primário e secundário) + imagem/vídeo
3. **Serviços** — Cards com hover effect *(conteúdo que importa logo após o hero)*
4. **Números/Stats** — Contador animado (anos de experiência, clientes, projetos)
5. **Sobre** — História e valores da empresa
6. **Depoimentos / Avaliações Google** — Cards ou carrossel
7. **CTA intermediário** — Banner de conversão com botão pulsante
8. **Galeria ou Portfolio** — Se aplicável ao nicho
9. **Diferenciais** — 3 ícones + texto *(posicionar aqui, próximo ao footer, não logo após o hero — reduz a rolagem até o conteúdo principal)*
10. **FAQ** — Accordion simples
11. **Contato** — Formulário + mapa vinculado ao Google Meu Negócio (`z=15`) + informações de contato
12. **Footer** — Links rápidos + redes sociais + copyright + LGPD link

> ⚠️ **Diferenciais após o Hero aumentam a rolagem até os serviços.** Mover para perto do footer mantém o ritmo de navegação e apresenta serviços/imagens antes de argumentar diferenciais.

---

## SEO — Padrão Obrigatório

Todo site gerado deve atender ao SEO básico desde o início. Não é otimização posterior — é estrutura mínima de entrega.

### Head obrigatório (cada página)

```html
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- Title único e descritivo por página (50-60 chars) -->
  <title>Nome da Empresa — Serviço Principal | Cidade</title>

  <!-- Meta description única por página (150-160 chars) -->
  <meta name="description" content="Descrição clara do que a empresa faz, onde está e por que escolher. Inclui chamada para ação.">

  <!-- Canonical — evita conteúdo duplicado -->
  <link rel="canonical" href="https://www.seusite.com.br/pagina/">

  <!-- Open Graph (compartilhamento social) -->
  <meta property="og:title" content="Nome da Empresa — Página">
  <meta property="og:description" content="Mesma meta description">
  <meta property="og:image" content="https://www.seusite.com.br/assets/img/og-image.jpg">
  <meta property="og:url" content="https://www.seusite.com.br/pagina/">
  <meta property="og:type" content="website">
</head>
```

### Hierarquia de headings

```html
<!-- Apenas 1 H1 por página — nome/serviço principal -->
<h1>Acessórios e Equipamentos para Caminhões em Curitiba</h1>

<!-- H2 para seções principais -->
<h2>Nossos Produtos</h2>
<h2>Por que escolher a Brasil Equipamentos?</h2>

<!-- H3 para itens dentro das seções -->
<h3>Geladeiras Automotivas</h3>
<h3>Estética e Cromados</h3>
```

> **Nunca pular nível:** não usar H3 sem H2 pai, não usar H2 antes de H1.

### Imagens

```html
<!-- alt descritivo — não vazio, não keyword stuffing -->
<img src="/assets/img/loja-curitiba.webp"
     alt="Interior da loja Brasil Equipamentos em Curitiba"
     width="800" height="600"
     loading="lazy">

<!-- Imagens acima da dobra: loading="eager" (não lazy) -->
<img src="/assets/img/hero-bg.webp" alt="..." width="1920" height="1080" loading="eager">
```

**Obrigatório em toda `<img>`:**
- `alt` descritivo e único
- `width` e `height` explícitos (evita layout shift / CLS)
- `loading="lazy"` em imagens fora do viewport inicial
- Formato WebP sempre que possível

### Schema.org (JSON-LD)

Adicionar no `<head>` da home para negócio local:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Nome da Empresa",
  "description": "Descrição do negócio",
  "url": "https://www.seusite.com.br",
  "telephone": "+55 41 XXXXX-XXXX",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Rua Exemplo, 123",
    "addressLocality": "Curitiba",
    "addressRegion": "PR",
    "postalCode": "80000-000",
    "addressCountry": "BR"
  },
  "openingHours": "Mo-Fr 08:00-18:00",
  "image": "https://www.seusite.com.br/assets/img/logo.webp"
}
</script>
```

### Acessibilidade mínima

```html
<!-- Labels sempre associados a inputs -->
<label for="nome">Nome completo</label>
<input id="nome" type="text" name="nome" required>

<!-- Botões sem texto visível precisam de aria-label -->
<button aria-label="Abrir menu de navegação">
  <i class="fa-solid fa-bars"></i>
</button>

<!-- Links "Saiba mais" precisam de contexto -->
<a href="/produtos/" aria-label="Saiba mais sobre nossos produtos">Saiba mais</a>
```

### Arquivos de raiz obrigatórios

**`robots.txt`** (raiz do projeto):
```
User-agent: *
Allow: /
Sitemap: https://www.seusite.com.br/sitemap.xml
```

**`sitemap.xml`** (raiz do projeto):
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://www.seusite.com.br/</loc><priority>1.0</priority></url>
  <url><loc>https://www.seusite.com.br/sobre/</loc><priority>0.8</priority></url>
  <url><loc>https://www.seusite.com.br/produtos/</loc><priority>0.9</priority></url>
  <url><loc>https://www.seusite.com.br/contato/</loc><priority>0.7</priority></url>
</urlset>
```

---

## Checklist Final (Antes de Entregar)

**Estrutura e Layout**
- [ ] Páginas internas em pastas (`/produtos/`, `/sobre/`) — sem `.html` na URL
- [ ] Todas as `<section>` possuem `id` único
- [ ] Todas as seções usam `.section-container` (max-width 1300px)
- [ ] Diferenciais posicionados perto do footer, não logo após o hero
- [ ] Header transparente no topo, com cor ao scroll
- [ ] Botão flutuante de WhatsApp no canto inferior direito
- [ ] Popup LGPD no canto inferior esquerdo

**CTAs e Botões**
- [ ] Toda seção possui pelo menos um botão/CTA
- [ ] CTAs com linguagem direta: "Falar com Atendente", "Solicitar Orçamento", etc.
- [ ] Botões de WhatsApp **sempre** com ícone `fa-brands fa-whatsapp`
- [ ] Botões com animação (pulse, hover scale ou shimmer L→R)
- [ ] Hover nos cards e links de navegação

**Fontes e Visual**
- [ ] Fonte escolhida e validada antes de iniciar o código
- [ ] Fonte adequada ao nicho (não excessivamente formal para segmentos informais)
- [ ] Light mode funcionando corretamente
- [ ] Dark mode funcionando e sem elementos esquecidos
- [ ] Responsivo em mobile, tablet e desktop

**Componentes Interativos**
- [ ] Menu hamburger abre/fecha corretamente no mobile
- [ ] Drawer lateral sem double scrollbar
- [ ] AOS carregando e animando os elementos
- [ ] Scroll smooth funcionando
- [ ] Barra de scroll na cor do projeto
- [ ] Popup LGPD não reaparece após aceitar
- [ ] Seção de avaliações com visual Google (cores, estrelas, logo G) — preferir carrossel

**Mapa**
- [ ] Mapa vinculado ao Google Meu Negócio pelo nome da empresa (não por coordenadas brutas)
- [ ] Zoom do mapa em `z=15` (mostra bairros próximos)

**SEO Básico**
- [ ] `<title>` único e descritivo em cada página (50–60 chars)
- [ ] `<meta name="description">` única por página (150–160 chars)
- [ ] `<meta charset="UTF-8">` e `<meta name="viewport">` presentes
- [ ] `<link rel="canonical">` em cada página
- [ ] Hierarquia correta: 1 H1 por página → H2 para seções → H3 para itens
- [ ] HTML semântico (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- [ ] Todas as `<img>` com `alt` descritivo, `width`, `height` e `loading="lazy"` (exceto hero)
- [ ] Imagens em WebP e otimizadas
- [ ] Links internos entre páginas do site
- [ ] Schema.org `LocalBusiness` no `<head>` da home
- [ ] Labels associados a todos os inputs do formulário
- [ ] Contraste de cores acessível (mínimo 4.5:1)
- [ ] `aria-label` em botões sem texto visível
- [ ] `robots.txt` na raiz
- [ ] `sitemap.xml` na raiz
- [ ] URLs amigáveis (sem parâmetros, sem `.html`)

**Entrega**
- [ ] Sem `console.error` no browser
- [ ] Todos os ícones via Font Awesome (exceto logo Google nas avaliações)
- [ ] Commit feito com mensagem no padrão Conventional Commits

---

## Observações Importantes

- **Nunca** usar dois scroll bars simultâneos. Sempre verificar se o drawer mobile usa `overflow-hidden` no body.
- **Nunca** usar fontes genéricas (Arial, Times New Roman) sem justificativa.
- AOS deve ter `once: true` para não reanimar ao subir a página.
- O toggle de dark/light deve persistir via `localStorage`.
- O popup LGPD deve aparecer apenas uma vez (verificar `localStorage`).
- Sempre testar o site com `prefers-color-scheme: dark` do sistema operacional como fallback.
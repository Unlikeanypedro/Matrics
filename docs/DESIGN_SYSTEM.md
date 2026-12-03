# Design System — Matrics

Sistema visual do **Matrics · Sistema de Matrículas**. A linguagem é editorial: preto
esverdeado, fios de 1px, tipografia serifada nos títulos, rótulos em caixa-alta
espaçada e **verde Ghost Fibers** como único acento cromático. A referência de
composição é editorial (grande respiro, hierarquia por escala e linha, sem cartões
arredondados, sem gradientes chamativos, sem brilho).

> Este documento é a fonte da verdade visual. Tokens, medidas e componentes abaixo
> refletem o código em `codigo/Front/src/index.css` e `codigo/Front/src/App.css`.
> O arquivo `docs/matrics-figma-tokens.json` traz os mesmos tokens prontos para
> importar no Figma (Tokens Studio / variáveis).

---

## 1. Princípios

1. **Editorial, não “dashboard genérico”.** Títulos serifados, texto sans, muito ar,
   divisórias finas no lugar de sombras e caixas.
2. **Uma cor de acento.** O verde `#10b981` marca ação, foco e estado positivo. Nada de
   azul, roxo ou gradientes multicoloridos.
3. **Cantos retos.** Raio `0px` em botões, campos, cards, modais e badges. A única
   exceção são indicadores circulares (pontos de status e spinners).
4. **Hierarquia por escala e espaço.** Rótulos pequenos em caixa-alta espaçada;
   conteúdo em 15px; números e títulos grandes em Playfair Display.
5. **Fios, não sombras.** Bordas de 1px delimitam superfícies. Sombra só em modais
   (profundidade real) e no card de login.
6. **Movimento discreto.** Transições de 160ms em cor/borda/fundo; nenhuma animação
   decorativa além das fibras do login.

---

## 2. Cores

### 2.1 Marca

| Token | Hex / valor | Uso |
| --- | --- | --- |
| `--brand` | `#10b981` | Ação primária, foco, barra de vagas, linha ativa |
| `--brand-mid` | `#34d399` | Hover da ação primária, links |
| `--brand-soft` | `#86efac` | Texto de apoio sobre verde, destaque em hover |
| `--brand-deep` | `#064e3b` | Reserva para superfícies verdes profundas |
| `--brand-tint` | `rgba(16, 185, 129, 0.10)` | Fundo sutil (item ativo, card selecionado) |
| `--brand-tint-forte` | `rgba(16, 185, 129, 0.18)` | Anel de foco |
| `--accent` | `#2dd4bf` | Acento secundário (gráficos, realces pontuais) |

**Contraste:** texto sobre `--brand` deve ser `--text-on-brand` (`#04140d`), nunca
branco puro (branco sobre `#10b981` fica em ~2,7:1).

### 2.2 Superfícies

| Token | Hex | Uso |
| --- | --- | --- |
| `--bg` | `#080b09` | Fundo da aplicação |
| `--bg-deep` | `#050706` | Campos, sidebar, tela de login |
| `--surface` | `#0b100d` | Cards, modais, tabelas |
| `--surface-alt` | `#101712` | Hover de card, superfície secundária |
| `--border` | `#1c241f` | Fio padrão |
| `--border-strong` | `#2b362f` | Fio de destaque (inputs, cards de ação) |
| `--border-brand` | `rgba(16, 185, 129, 0.38)` | Sublinhado de código, foco |

Fundo global: `radial-gradient(circle at 14% -12%, rgba(16,185,129,0.07), transparent 42%), #080b09`
— um halo verde quase imperceptível, nunca um gradiente visível.

### 2.3 Texto

| Token | Hex | Uso |
| --- | --- | --- |
| `--text` | `#eef2ed` | Texto principal e títulos |
| `--text-muted` | `#9aa79e` | Texto secundário, descrições |
| `--text-light` | `#66746b` | Rótulos, legendas, metadados |
| `--text-on-brand` | `#04140d` | Texto sobre verde |

### 2.4 Semânticas

| Token | Cor | Fundo | Borda |
| --- | --- | --- | --- |
| Sucesso | `#4ade80` | `rgba(74,222,128,.10)` | `rgba(74,222,128,.32)` |
| Aviso | `#e2b15c` | `rgba(226,177,92,.10)` | `rgba(226,177,92,.32)` |
| Erro | `#ef8079` | `rgba(239,128,121,.10)` | `rgba(239,128,121,.34)` |
| Info | `#8fb8a8` | `rgba(143,184,168,.10)` | `rgba(143,184,168,.32)` |

Alertas usam borda de 1px com **fio esquerdo de 2px** na cor semântica; nunca fundo
colorido chapado.

---

## 3. Tipografia

| Papel | Fonte | Tamanho | Peso | Detalhes |
| --- | --- | --- | --- | --- |
| Display / hero | Playfair Display | `clamp(2.2rem, 4vw, 3.2rem)` | 500 | `line-height: 1.06` |
| Título de página (`h2`) | Playfair Display | `clamp(1.8rem, 2.6vw, 2.4rem)` | 500 | `-0.01em` |
| Título de seção | Playfair Display | `1.35rem` | 500 | `line-height: 1.2` |
| Título de card | Playfair Display | `1.12rem` | 500 | — |
| Título de item (disciplina/matrícula) | Playfair Display | `1.25rem` | 500 | — |
| Número de métrica | Playfair Display | `2.6rem` | 500 | `line-height: 1` |
| Corpo | Inter | `15px` (`0.9rem` em campos) | 400–500 | `line-height: 1.6` |
| Rótulo / label | Inter | `0.62rem` | 600 | caixa-alta, `letter-spacing: .16em` |
| Botão | Inter | `0.64rem` | 600 | caixa-alta, `letter-spacing: .16em` |
| Metadado | Inter | `0.56–0.6rem` | 600 | caixa-alta, `letter-spacing: .18em` |
| Código | SFMono / Consolas | `0.76rem` | 400 | — |

Regras:

- Playfair Display **nunca** em caixa-alta; Inter **sempre** em caixa-alta para
  rótulos e botões.
- Títulos não usam `font-weight` acima de 600.
- Não usar `text-transform` em nomes de disciplinas, pessoas ou e-mails.

---

## 4. Espaçamento, grid e layout

Escala base de 4px: `4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64`.

| Contexto | Medida |
| --- | --- |
| Padding do conteúdo | `2.75rem 3rem 4rem` (desktop) · `2rem 1.75rem` (≤1080) · `1.5rem 1rem` (≤640) |
| Largura máxima do conteúdo | `1240px` |
| Largura da sidebar | `248px` |
| Altura da topbar | `64px` |
| Gap entre cards | `1.1rem` |
| Gap entre blocos da página | `1.75rem` |
| Padding interno de card | `1.35rem–1.4rem` |
| Padding de modal | `1.6rem 1.75rem` |
| Gap de formulário | `1.1rem` |

Anatomia da tela autenticada:

```
┌───────────────┬──────────────────────────────────────────────┐
│ SIDEBAR 248px │ TOPBAR 64px (título em caixa-alta + período) │
│ marca         ├──────────────────────────────────────────────┤
│ usuário       │ CONTEÚDO  max 1240px, padding 3rem           │
│ navegação     │  hero editorial (título serif + fio)          │
│ sair          │  métricas (faixa com fios verticais)          │
│               │  cards / grids                                │
└───────────────┴──────────────────────────────────────────────┘
```

Quebras: `1080px` (padding menor), `920px` (sidebar vira gaveta; login em coluna
única), `640px` (grids em 1 coluna, métricas em 2).

---

## 5. Raios, fios, sombras e movimento

| Token | Valor |
| --- | --- |
| `--radius-sm` / `--radius` / `--radius-lg` / `--radius-full` | `0px` (exceto pontos e spinners) |
| `--border` | `1px solid #1c241f` |
| `--border-strong` | `1px solid #2b362f` |
| `--shadow-sm` / `--shadow` | `none` |
| `--shadow-lg` | `0 32px 80px -32px rgba(0,0,0,.85)` — apenas modal e card de login |
| `--transition` | `160ms ease` |

Foco visível: `outline: 1px solid var(--brand-mid); outline-offset: 3px`.

---

## 6. Componentes

### Botão

- Altura por padding `0.72rem 1.3rem`; `btn-sm` `0.44rem 0.8rem`; `btn-lg` `0.95rem 1.7rem`.
- Texto `0.64rem`, peso 600, caixa-alta, `letter-spacing .16em`.
- **Primário:** fundo `--brand`, texto `--text-on-brand`, sem gradiente; hover `--brand-mid`.
- **Secundário:** transparente, fio `--border-strong`; hover fio verde e texto `--brand-soft`.
- **Ghost:** só texto `--text-muted`; hover `--brand-soft`.
- **Perigo:** transparente, fio e texto `--danger`; hover fundo `--danger-bg`.
- Proibido: sombra, elevação (`translateY`), brilho, raio.

### Campo de texto

- Fundo `--bg-deep`, fio `--border-strong`, raio 0.
- Label acima em `0.6rem` caixa-alta `letter-spacing .16em`.
- Placeholder `--text-light`; foco borda `--brand` + anel de 1px `--brand-tint-forte`.
- Erro: borda `--danger`; mensagem `0.74rem`.

### Badge de status

- Fio de 1px na cor do status, fundo transparente, texto `0.56rem` caixa-alta
  `letter-spacing .16em`, padding `0.2rem 0.5rem`, raio 0.

### Card

- Superfície `--surface`, fio `--border`, raio 0, sem sombra.
- Cabeçalho: `1.15rem 1.35rem`, título serifado 1.12rem, fio inferior.
- Corpo: `1.35rem`, gap `1rem`.
- Hover (quando clicável): fio `--border-strong` e fundo `--surface-alt`.

### Faixa de métricas

- Container com fio superior e inferior; cada métrica com fio vertical à direita.
- Número em Playfair 2.6rem; rótulo `0.6rem` em `--text-muted`, caixa-alta, `letter-spacing .16em`.
- Sem cartões individuais nem fundo.

### Hero de página (`.boas-vindas`)

- Sem caixa: título serifado grande, subtítulo em caixa-alta e fio inferior forte.
- Ação principal (`Nova matrícula`) alinhada à base, à direita.

### Cabeçalho de página (`.pagina-cabecalho`)

- Título serifado + descrição; ação à direita; fio inferior separando do conteúdo.

### Abas

- Sem pílula: barra com fio inferior; aba inativa em `--text-light`; ativa em
  `--text` com fio inferior de 1px `--brand`.

### Tabela

- Cabeçalho em `0.56rem` caixa-alta, sem fundo; linhas separadas por fio de 1px;
  hover discreto (`rgba(255,255,255,.02)`); paginação com botões quadrados de 30px.

### Modal

- Overlay `rgba(4,7,5,.78)` + blur 3px; painel `--surface`, fio `--border-strong`,
  raio 0, sombra `--shadow-lg`; título serifado 1.45rem; fechar quadrado 30px.

### Card de disciplina

- Fio padrão; código em caixa-alta verde com sublinhado; nome serifado; professor,
  créditos e vagas; barra de vagas de **2px** (verde; vermelha quando lotada).
- Selecionado: fio `--brand` + fundo `--brand-tint`.
- Bloqueado: opacidade 0.66.

### Card de matrícula

- Título serifado, dados em grade 2×2 com rótulos em caixa-alta, ações separadas por fio.
- Inteiro clicável (`cursor: pointer`) com foco de 1px verde.

### Sidebar

- Fundo `--bg-deep`, fio direito, marca serifada de 1.5rem.
- Itens `0.63rem` caixa-alta `letter-spacing .18em`; ativo = texto `--brand-soft`,
  fio esquerdo verde e gradiente sutil para a direita.
- Sem ícones e sem emojis.

### Topbar

- Fundo `rgba(8,11,9,.92)` + blur; fio inferior.
- Título em Inter `0.62rem` caixa-alta `letter-spacing .24em`; período e usuário à direita.

### Tela de autenticação

- Duas colunas: marca (1.1fr) e formulário (1fr), separadas por fio de 1px.
- **Ghost Fibers** desenha o fundo na tela inteira; os painéis são transparentes e o
  card fica acima (`rgba(9,14,11,.86)` + `blur(10px)`), raio 0.
- Marca: logo, tag em caixa-alta verde, “Matrics” em Playfair até 5.6rem, lista com
  marcadores em traço verde.
- Card: título serifado 1.9rem, campos escuros, botão verde chapado.

---

## 7. Ghost Fibers (fundo animado)

| Propriedade | Valor |
| --- | --- |
| Cores | `#10b981` (fibra e brilho) |
| Densidade no login | `0.9` |
| Velocidade | 0.4 px/frame (com oscilação senoidal) |
| Opacidade | 0.08 – 0.50 (pulsação) |
| Comprimento | 50 – 190 px |
| Largura | 0.5 – 2.5 px |
| Rastro | `rgba(5, 7, 6, 0.30)` por frame |
| Camada | `<canvas>` absoluto, `z-index: 0`, `pointer-events: none` |

Só existe na tela de login. Não usar em telas internas.

---

## 8. Acessibilidade

- Contraste mínimo 4.5:1 para texto: `--text` sobre `--bg` (≈17:1), `--text-muted`
  (≈7:1), `--text-light` apenas para rótulos ≥ 12px em maiúsculas.
- Texto sobre verde: `#04140d` (≈7,2:1). Branco sobre verde é proibido.
- Foco sempre visível (1px verde + offset 3px), inclusive em cards clicáveis.
- Status nunca dependem só da cor: acompanham texto (`Confirmada`, `Pendente`).
- Áreas de toque ≥ 32px; sidebar e modais fecham com `Esc`.
- `prefers-reduced-motion` é respeitado pelo navegador nas transições curtas; as
  fibras são puramente decorativas e não bloqueiam leitura.

---

## 9. Figma

### 9.1 Estrutura recomendada

Criar um arquivo **“Matrics — Design System”** com as coleções de variáveis:

| Coleção | Modos | Variáveis |
| --- | --- | --- |
| `Matrics / Cor` | `Dark` | `brand`, `brand-mid`, `brand-soft`, `brand-deep`, `brand-tint`, `accent`, `bg`, `bg-deep`, `surface`, `surface-alt`, `border`, `border-strong`, `text`, `text-muted`, `text-light`, `text-on-brand`, `success`, `warning`, `danger`, `info` |
| `Matrics / Tipografia` | `Único` | `display-xl`, `display`, `heading-1`, `heading-2`, `heading-3`, `body`, `label`, `button`, `meta` |
| `Matrics / Espaço` | `Único` | `4, 8, 12, 16, 20, 24, 32, 40, 48, 64` |
| `Matrics / Raio` | `Único` | `none = 0` |

### 9.2 Estilos de texto

| Estilo | Fonte | Tamanho / linha | Peso | Caixa | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display XL | Playfair Display | 56 / 53 | 500 | normal | -2% |
| Display | Playfair Display | 51 / 54 | 500 | normal | -2% |
| Heading 1 | Playfair Display | 38 / 42 | 500 | normal | -1% |
| Heading 2 | Playfair Display | 22 / 27 | 500 | normal | 0 |
| Heading 3 | Playfair Display | 18 / 22 | 500 | normal | 0 |
| Body | Inter | 15 / 24 | 400 | normal | 0 |
| Label | Inter | 10 / 14 | 600 | MAIÚSCULA | +16% |
| Button | Inter | 10 / 12 | 600 | MAIÚSCULA | +16% |
| Meta | Inter | 10 / 14 | 600 | MAIÚSCULA | +18% |
| Código | SF Mono | 12 / 18 | 400 | normal | 0 |

### 9.3 Componentes no Figma

`Botão` (variantes: primário, secundário, ghost, perigo × tamanhos sm/md/lg),
`Campo` (default, foco, erro, desabilitado), `Badge` (sucesso, aviso, erro, info),
`Card` (padrão, clicável, selecionado), `Modal`, `Sidebar` (item padrão/ativo),
`Topbar`, `Aba` (inativa/ativa), `Métrica`, `Card de disciplina`, `Card de matrícula`.

Todos com raio 0, autolayout e fios de 1px; nenhum efeito de sombra, exceto `Modal`.

### 9.4 Importar os tokens

`docs/matrics-figma-tokens.json` está no formato do **Tokens Studio**:

1. Figma → plugins → **Tokens Studio for Figma**.
2. *Import* → escolher o JSON.
3. Aplicar o set `matrics/global` nas variáveis locais ou nos estilos.
4. Publicar a biblioteca “Matrics — Design System” e habilitar nos arquivos de tela.

Alternativa sem plugin: criar as variáveis com os mesmos nomes da tabela 9.1 e colar
os valores hex do arquivo JSON.

---

## 10. Uso no código

Os tokens vivem em `codigo/Front/src/index.css`; o layout em
`codigo/Front/src/App.css`. Para uma nova tela:

```css
.minha-secao {
  border-top: 1px solid var(--border);
  padding: 1.75rem 0;
}

.minha-secao h2 {
  font-family: var(--font-display); /* Playfair */
  font-size: 1.35rem;
  font-weight: 500;
}

.minha-secao .rotulo {
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--text-light);
}
```

Checklist antes de fechar uma tela:

- [ ] Nenhum hex fora dos tokens (nem azul/roxo residual).
- [ ] Raio 0 em caixas, botões, campos e badges.
- [ ] Títulos em Playfair; rótulos e botões em Inter caixa-alta.
- [ ] Divisórias de 1px em vez de sombras.
- [ ] Verde apenas como acento, nunca como fundo de grandes áreas.
- [ ] Foco visível e contraste conferidos.

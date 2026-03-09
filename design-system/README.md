# Design System Study

## Objetivo do projeto

Este projeto tem como objetivo utilizar os componentes do Base UI como base
para construir um Design System orientado por arquitetura de tokens.
Todos os componentes suportam os temas `light` e `dark`, com geração de
variáveis CSS via `style-dictionary` durante o processo de build.

## Instalação

### Pré-requisitos

- Node.js 20+
- npm 10+

### Passos

1. Instalar dependências:

```bash
npm install
```

2. Rodar ambiente de desenvolvimento:

```bash
npm run dev
```

3. Gerar build de produção da biblioteca:

```bash
npm run build
```

4. Validar lint:

```bash
npm run lint
```

## Arquitetura de build

O fluxo de build é dividido em duas camadas:

1. **Geração de tokens por tema (Style Dictionary)**
	- `npm run build:theme-dark`
	- `npm run build:theme-light`
	- `npm run build:tokens` (dark + light)
	- Saída: `build/css/theme-dark.css` e `build/css/theme-light.css`

2. **Build da biblioteca**
	- `npm run build` executa:
		- geração dos tokens (`build:tokens`)
		- build da aplicação/lib com Vite
		- geração de tipos com TypeScript (`tsc -p tsconfig.lib.json`)
	- Saída final: `dist/` com artefatos ESM, CJS, tipos e estilos exportáveis

## Arquitetura de tokens

Os tokens estão organizados em camadas para separação de responsabilidades:

- `tokens/core/`
	- Tokens fundamentais e base de componentes
	- Arquivos: `colors.json`, `core.json`, `components.json`

- `tokens/alias/`
	- Tokens semânticos intermediários
	- Arquivos: `interactions.json`, `surfaces.json`

- `tokens/themes/`
	- Tokens de tema aplicados por contexto
	- Arquivos: `light.json`, `dark.json`

As configurações do Style Dictionary (`style-dictionary.theme-light.config.json`
e `style-dictionary.theme-dark.config.json`) combinam essas camadas e geram
variáveis CSS sob seletores `[data-theme='light']` e `[data-theme='dark']`.

## Componentes do projeto (Base UI)

Os componentes implementados no projeto seguem o catálogo do Base UI e estão
disponíveis para demonstração:

- Accordion
- AlertDialog
- Autocomplete
- Avatar
- Button
- Checkbox
- CheckboxGroup
- Collapsible
- Combobox
- ContextMenu
- Dialog
- Drawer
- Field
- FieldSet
- Form
- Input
- Menu
- MenuBar
- Meter
- NavigationMenu
- NumberField
- Popover
- PreviewCard
- Progress
- Radio
- ScrollArea
- Select
- Separator
- Slider
- Switch
- Tabs
- Toast
- Toggle
- ToggleGroup
- Toolbar
- Tooltip

## Pontos de melhoria

- **Storybook**
	- Criar ambiente de documentação visual dos componentes
	- Padronizar stories com controles, estados e variações por tema

- **Testes unitários e de integração**
	- Cobrir comportamento dos componentes e contratos de acessibilidade
	- Garantir regressão visual/funcional entre temas `light` e `dark`

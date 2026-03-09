# Protótipo de Design System + Client

## Objetivo do protótipo

Este repositório reúne dois projetos complementares para validar a estratégia
de Design System da equipe:

- `design-system`: biblioteca de componentes baseada em Base UI, com arquitetura
  de tokens e suporte a temas `light` e `dark`
- `client`: micro frontend de consumo usado para validar a integração real da
  biblioteca empacotada

O objetivo principal é garantir que os componentes publicados possam ser
instalados, importados e utilizados de forma consistente em uma aplicação
consumidora.

## Estrutura do repositório

- `design-system/`: desenvolvimento e build da biblioteca
- `client/`: aplicação de teste para consumo da biblioteca empacotada

## Fluxo de teste da biblioteca

### 1) Criar arquivo `.tgz` no Design System

```bash
cd design-system
npm install
npm run build
npm pack
```

Esse processo gera um arquivo `.tgz` (por exemplo,
`design-system-study-<versao>.tgz`) dentro da pasta `design-system`.

### 2) Mover o arquivo para o projeto `client/`

No PowerShell, mova o pacote gerado para a pasta `client`:

```bash
Move-Item .\design-system-study-*.tgz ..\client\
```

> Dica: execute o comando acima estando dentro de `design-system`.

### 3) Instalar a lib no `client`

```bash
cd ../client
npm install
npm install .\design-system-study-<versao>.tgz
```

### 4) Consumir componentes para teste

Após instalar o pacote, importe os componentes no `client`:

```tsx
import { Button } from 'design-system-study'

export function App() {
	return <Button>Teste do Design System</Button>
}
```

Para validar em execução:

```bash
npm run dev
```

Com isso, você consegue verificar integração, estilos e comportamento dos
componentes antes de publicar a biblioteca para outros projetos.

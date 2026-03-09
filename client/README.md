# Client - Micro Frontend de Consumo do Design System

## Instalação

1. Acesse a pasta `client`:

```bash
cd client
```

2. Instale as dependências:

```bash
npm install
```

3. Inicie o projeto em ambiente de desenvolvimento:

```bash
npm run dev
```

## Objetivo do projeto

Este projeto tem como objetivo simular um micro frontend responsável
por consumir, integrar e validar os componentes publicados no Design
System, garantindo que a biblioteca possa ser utilizada em aplicações
reais de forma consistente.

## Arquitetura básica

- O Design System é consumido como pacote local empacotado em `.tgz`,
  por meio da dependência:
  `design-system-study: file:design-system-study-0.5.0.tgz`.
- Após a instalação (`npm install`), os componentes ficam disponíveis
  para importação no micro frontend, por exemplo:
  `import { Button } from 'design-system-study'`.
- O `client` funciona como ambiente de validação visual e funcional,
  permitindo testar integração, estilos e comportamento dos
  componentes antes da adoção em outros projetos.

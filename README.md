# Controle de Vagas — Frontend

SPA em **Angular** para acompanhamento de candidaturas a vagas de emprego
(etapas do processo seletivo) e status profissional (empregado/desempregado,
com cálculo de dias sem trabalhar). Consome a API REST do backend em Spring
Boot: [controle-vagas-backend](https://github.com/andreluis98/controle-vagas-backend).

> **Status:** projeto recém-criado via Angular CLI, com Tailwind CSS
> configurado. A integração com a API do backend ainda está em desenvolvimento.

## Stack

- Angular 19
- TypeScript
- Tailwind CSS
- Angular CLI

## Pré-requisitos

- Node.js (versão compatível com Angular 19 — LTS mais recente recomendada)
- Angular CLI: `npm install -g @angular/cli`

## Instalação

```bash
npm install
```

## Servidor de desenvolvimento

```bash
ng serve
```

Acesse `http://localhost:4200/`. A aplicação recarrega automaticamente a cada
alteração nos arquivos-fonte.

## Build

```bash
ng build
```

Os artefatos de build são gerados em `dist/`. O build de produção já sai
otimizado por padrão.

## Testes

Testes unitários (Karma):

```bash
ng test
```

Testes end-to-end: o projeto ainda não tem um framework configurado — a
escolha (Cypress, Playwright, etc.) fica em aberto.

## Geração de código

Para gerar novos componentes, serviços, etc., usando os schematics do Angular
CLI:

```bash
ng generate component nome-do-componente
ng generate service nome-do-servico
```

Lista completa de schematics disponíveis:

```bash
ng generate --help
```

## Integração com o backend

A API roda em `http://localhost:8080` (backend Spring Boot, repositório
[controle-vagas-backend](https://github.com/andreluis98/controle-vagas-backend)).
CORS já está liberado no backend para `http://localhost:4200` (porta padrão
do `ng serve`).

Endpoints principais que o front vai consumir:

| Recurso              | Rota base                    |
|-----------------------|-------------------------------|
| Vagas                 | `http://localhost:8080/api/jobs` |
| Status de emprego     | `http://localhost:8080/api/employment-status` |

Contrato completo dos endpoints, campos e regras de validação está
documentado no README do [repositório do backend](https://github.com/andreluis98/controle-vagas-backend).

## Estrutura planejada

- `HttpClient` para consumo da API (services com `@Injectable`)
- Interfaces TypeScript espelhando o contrato de dados do backend (`Job`,
  `JobStage`, `EmploymentStatus`)
- Tratamento de erros da API (400/404) exibido de forma amigável na UI

## Recursos adicionais

Para mais informações sobre o Angular CLI, incluindo referência completa de
comandos, consulte a [documentação oficial](https://angular.dev/tools/cli).

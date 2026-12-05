# Masterizando o Tailwind - React

> Estilize com agilidade, crie com precisão – domine o Tailwind CSS.

Projeto desenvolvido durante o curso **Masterizando o Tailwind - React**.

## Preview

| Light | Dark |
| :---: | :---: |
| ![Tema claro](.github/light.png) | ![Tema escuro](.github/dark.png) |

## Funcionalidades

- **Página de configurações (Settings)** com navegação por abas e formulário de dados pessoais (nome, e-mail, foto, cargo, país, fuso horário, bio e portfólio).
- **Sidebar** com logo, campo de busca, navegação principal, widget de espaço utilizado e perfil do usuário.
- **Menu mobile**: a sidebar vira um menu recolhível em telas pequenas.
- **Layout responsivo**, pensado primeiro para mobile e adaptado para telas maiores com os breakpoints do Tailwind.
- **Upload de arquivos** com área de arrastar e soltar, pré-visualização da imagem, lista de arquivos com tamanho formatado, barra de progresso e estado de erro.
- **Selects acessíveis** construídos com Radix UI.
- **Dark mode** com alternância entre tema claro e escuro (`ThemeToggle`), usando a estratégia `class` do Tailwind e `next-themes`.
- **Variantes de estilo** dos componentes com `tailwind-variants` e merge de classes com `tailwind-merge`.
- **Animações** com Framer Motion (indicador da aba ativa) e Auto Animate (lista de arquivos).

## Componentes criados

| Componente | Descrição |
| --- | --- |
| `Button` | Botão com variantes `primary`, `outline` e `ghost` |
| `Input` (`Root`, `Prefix`, `Control`) | Campo de texto composto, com suporte a ícone de prefixo |
| `Textarea` | Área de texto estilizada |
| `Select` / `SelectItem` | Select customizado com Radix UI |
| `FileInput` (`Root`, `Trigger`, `Control`, `ImagePreview`, `FileList`, `FileItem`) | Upload de arquivos seguindo o padrão de composição |
| `SettingsTabs` / `TabItem` | Abas da página de configurações com Radix Tabs e animação |
| `Sidebar` | Barra lateral, recolhível no mobile |
| `Logo` | Logo da aplicação |
| `MainNavigation` / `NavItem` | Itens de navegação da sidebar |
| `UsedSpaceWidget` | Card com o espaço de armazenamento utilizado |
| `Profile` | Avatar, nome e e-mail do usuário |
| `ThemeToggle` | Alterna entre os temas claro e escuro |

## Tecnologias e bibliotecas

- [Next.js 14](https://nextjs.org/) (App Router)
- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [tailwind-variants](https://www.tailwind-variants.org/) e [tailwind-merge](https://github.com/dcastil/tailwind-merge)
- [Radix UI](https://www.radix-ui.com/) (Select, Tabs, Collapsible, Scroll Area)
- [Lucide React](https://lucide.dev/) (ícones)
- [Framer Motion](https://www.framer.com/motion/)
- [Auto Animate](https://auto-animate.formkit.com/)
- [next-themes](https://github.com/pacocoursey/next-themes)
- [Biome](https://biomejs.dev/) (lint e formatação)

## Storybook e testes

Além da aplicação, o projeto também conta com:

- **Storybook**: todos os componentes têm stories em `src/components/__stories__`, incluindo variações no tema escuro. Dá para trocar entre claro e escuro pela barra de ferramentas (`@storybook/addon-themes`).
- **Testes unitários**: os componentes são testados com [Vitest](https://vitest.dev/) e [Testing Library](https://testing-library.com/) em `src/components/__tests__`, incluindo testes de cobertura das classes do dark mode.

## Como executar

```bash
# instalar as dependências
pnpm install

# rodar a aplicação em http://localhost:3000
pnpm dev

# rodar o Storybook em http://localhost:6006
pnpm storybook

# rodar os testes unitários
pnpm test
```

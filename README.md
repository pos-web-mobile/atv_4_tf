# Context Flow — Gerenciador de Contexto Orientado a Funcionalidades

> **Frontend de apresentação** — Esta aplicação é uma demonstração de interface (UI Prototype) e não possui integração com nenhuma API ou banco de dados. Todos os dados são gerenciados em memória (estado React) e são perdidos ao recarregar a página. A integração com backend está planejada para uma versão futura.

---

## 📌 Sobre o Projeto

O **Context Flow** é uma ferramenta de apoio à engenharia de software projetada para a era da IA. Seu objetivo é organizar a documentação técnica de um projeto de forma hierárquica e modular, garantindo que cada funcionalidade tenha sua especificação consolidada **antes** de qualquer linha de código ser gerada.

O fluxo de trabalho segue a metodologia *Feature-Driven Specification*: o desenvolvedor cria um **Projeto**, dentro dele cadastra as **Funcionalidades**, e para cada funcionalidade preenche cinco camadas de documentação — Objetivo de Negócio, Regras de Negócio, Contrato de API, Casos de Teste e Regras do Framework. Somente após a aprovação formal de cada funcionalidade, o sistema libera a geração de um pacote `.zip` contendo artefatos Markdown estruturados e prontos para serem injetados em agentes de IA, que atuam como "digitadores especializados" sob controle total do desenvolvedor.

---

## 🚀 Como Iniciar o Projeto

### Pré-requisitos

- **Node.js** v18 ou superior
- **npm** v9 ou superior

### Instalação

1. Clone o repositório:

```bash
git clone https://github.com/pos-web-mobile/atv_4_tf
cd atv_4_tf
```

2. Instale as dependências:

```bash
npm install
```

3. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

4. Acesse no navegador: [http://localhost:5173](http://localhost:5173)

---

## 🏗️ Estrutura do Projeto

```
src/
├── components/
│   ├── Banner.tsx               # Cabeçalho hero da aplicação
│   ├── About.tsx                # Seção "Sobre o Processo"
│   ├── ProjectForm.tsx          # Formulário de criação de projetos
│   ├── ProjectList.tsx          # Listagem de cards de projetos
│   ├── FeatureForm.tsx          # Formulário de cadastro de funcionalidades
│   └── ContextPayloadViewer.tsx # Card de visualização/edição da documentação técnica
├── types.ts                     # Interfaces TypeScript (Project, Feature, FeatureSpecification)
├── App.tsx                      # Componente raiz e gerenciamento de estado
└── main.tsx                     # Ponto de entrada
```

---

## 🔄 Fluxo de Uso

1. **Crie um Projeto** na tela inicial, informando nome e descrição.
2. **Acesse o Projeto** clicando no card. Você será redirecionado para a tela de funcionalidades.
3. **Cadastre uma Funcionalidade** preenchendo apenas o nome e a descrição brevemente.
4. **Preencha a Documentação Técnica** clicando em "Preencher Documentação" no card da funcionalidade. O editor apresenta os 5 campos estruturados da metodologia Context Flow.
5. **Salve** o rascunho quando quiser ou clique em **Aprovar** para liberar a funcionalidade.
6. **Exporte o Contexto** clicando em "Exportar Projeto (.zip)". O pacote conterá um `README.md` e um arquivo `.md` isolado por funcionalidade aprovada, prontos para uso em agentes de IA.

---

## 🧠 Conceitos React e TypeScript Aplicados

Esta atividade exercita conceitos fundamentais de desenvolvimento frontend moderno com React, TypeScript e Bootstrap. Abaixo estão detalhadas as implementações e a importância de cada conceito no contexto do projeto:

### 1. O Hook `useEffect`: Importância e Utilidade
O `useEffect` serve para lidar com **efeitos colaterais** (side-effects) na aplicação. No React, os componentes devem ser puros em relação à renderização (recebem props/estado e retornam JSX). Qualquer ação que saia desse escopo de UI e interaja com o "mundo externo" precisa do `useEffect`.
*   **No contexto do projeto:** 
    *   **Atualização do Título da Aba (`App.tsx`):** Sempre que o projeto ativo muda, o `useEffect` altera a propriedade `document.title` da janela do navegador de forma reativa.
    *   **Simulação de Carregamento Assíncrono (`ProjectForm.tsx`):** Simula uma chamada de API usando um temporizador (`setTimeout`) para buscar sugestões de projetos na montagem do componente, gerenciando estados de carregamento e limpando recursos no encerramento (*cleanup function*).
    *   **Exibição Temporária de Alertas (`App.tsx`):** Remove o toast de feedback automaticamente após 4 segundos.

### 2. Formulários Controlados com `useState`
No React, um formulário é "controlado" quando o valor dos seus inputs de entrada está diretamente acoplado e sincronizado com variáveis de estado do React (`useState`).
*   **Importância:** Garante que o estado da aplicação seja a "única fonte da verdade" (*Single Source of Truth*). Isso facilita validações em tempo real, manipulação de máscaras e a aplicação de sugestões externas (como a nossa sugestão mágica).

### 3. Captura de Envio com `onSubmit`
A captura do evento de submissão do formulário (`onSubmit` na tag `<form>`) é preferível a colocar eventos de clique no botão de salvar.
*   **Importância:** O `onSubmit` captura tanto o clique no botão quanto a tecla "Enter" pressionada em qualquer campo, oferecendo melhor usabilidade. A chamada inicial de `e.preventDefault()` é crucial para evitar que o navegador recarregue a página (comportamento padrão dos formulários HTML), permitindo que o React gerencie o fluxo dos dados em memória.

### 4. Comunicação Filho para Pai (Callback via Props)
Componentes React seguem um fluxo de dados unidirecional (de cima para baixo). Para que um componente filho (ex: `ProjectForm`) envie dados novos ou ações de volta para o componente pai (ex: `App`), o pai fornece uma função via props.
*   **Importância:** Permite a centralização do estado da aplicação em componentes principais (`App.tsx`), mantendo os formulários desacoplados, altamente reutilizáveis e focados unicamente na captura da entrada do usuário.

### 5. Interfaces e Tipagem Estática com TypeScript
O TypeScript adiciona tipagem estática e segura ao JavaScript.
*   **Importância:** Ao definir interfaces explícitas para as propriedades dos componentes (ex: `ProjectFormProps`, `SubmissionFeedbackProps`) e estruturas de dados (ex: `Project`, `Feature`), garantimos autocomplete completo na IDE, validação em tempo de compilação e prevenção de erros comuns de propriedades nulas ou ausentes (*runtime undefined errors*).

### 6. Estilização Responsiva com Bootstrap
O uso das classes utilitárias do Bootstrap 5 acelera o design visual sem a necessidade de escrever CSS redundante.
*   **Importância:** Utiliza classes de grids (`row`, `col-12 col-md-4`), cards estruturados (`card`, `card-header`, `card-body`), estilizações de formulários (`form-control`, `form-label`) e feedbacks flutuantes (`toast`, `spinner-border`) para criar uma interface visualmente rica, limpa, moderna e totalmente responsiva.

### 7. Organização Arquitetural em Pastas
A estrutura modular adotada separa responsabilidades de forma clara e profissional:
*   **`src/components/`**: Contém arquivos focados em interfaces reutilizáveis e isoladas (views, formulários e feedbacks).
*   **`src/types.ts`**: Centraliza os contratos de dados e modelos da aplicação.
*   **`src/App.tsx`**: Contém a orquestração central de estado, regras de negócio gerais e roteamento condicional de telas.

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Finalidade |
|---|---|---|
| React | 19 | Framework de UI |
| TypeScript | 6 | Tipagem estática |
| Vite | 8 | Build tool e dev server |
| Bootstrap 5 | 5 | Estilização e componentes |
| Bootstrap Icons | — | Ícones da interface |
| JSZip | — | Geração do arquivo `.zip` |
| file-saver | — | Download do arquivo no navegador |


## Link do Vídeo de apresentação
https://youtu.be/FimyqThKIiQ
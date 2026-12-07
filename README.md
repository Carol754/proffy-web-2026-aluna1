# Proffy Web: fluxo "Dar aulas"

Fluxo de cadastro do professor da aplicação Proffy Web, desenvolvido para a disciplina de Programação para Internet (UEMG, Unidade Ituiutaba).

## Como rodar o projeto localmente

Pré-requisitos: [Node.js](https://nodejs.org) (versão LTS) e Git.

```bash
git clone https://github.com/Carol754/proffy-web-2026-aluna1.git
cd proffy-web-2026-aluna1
git checkout feature/perfil-professor
npm install
npm run dev
```

Depois, abra no navegador o endereço exibido no terminal (normalmente `http://localhost:5173`).

Para gerar a versão de produção: `npm run build`.

## Rotas e telas implementadas

| Rota | Tela |
|---|---|
| `/` | Home, com os botões "Estudar" e "Dar aula" |
| `/study` | Lista de professores |
| `/give-classes` | Formulário de cadastro do professor ("Dar aulas") |
| `/give-classes/register-completed` | Confirmação ("Cadastro salvo!") |
| `/profile` | Perfil do professor ("Meu perfil") |

Fluxo: Home → "Dar aula" → formulário → "Salvar cadastro" → "Cadastro salvo!" → "Acessar lista" → perfil.

## Funcionalidades

- Formulário com as seções "Seus dados", "Sobre a aula" e "Horários disponíveis".
- Máscara de telefone no campo Whatsapp, no formato `(99) 99999-9999`.
- Biografia limitada a 300 caracteres.
- Validação de todos os campos obrigatórios, com mensagens de erro claras.
- Horários dinâmicos: é possível adicionar quantos forem necessários e excluir horários (a exclusão aparece quando há mais de um).
- Os dados do formulário são refletidos no perfil: nome, matéria, biografia, custo e horários.

## Stack

React, TypeScript, Vite, Tailwind CSS, React Router, React Hook Form e Zod.

## Decisões técnicas

- **Validação com Zod + React Hook Form:** as regras ficam em um único schema (`src/lib/teacher.ts`), que é a fonte de verdade das mensagens de erro e dos tipos. O formulário usa `noValidate` para a validação do navegador não competir com a do Zod.
- **Campos não controlados:** os componentes `InputCustom`, `TextArea` e `Select` recebem o `register` do React Hook Form, sem `useState` por campo.
- **Lista dinâmica de horários:** `useFieldArray`, com o `id` gerado pela biblioteca como `key`.
- **Componentização:** `PageHeader`, `FormFooter`, `ScheduleFields`, `FieldError`, `InputCustom`, `TextArea` e `Select` são reaproveitados entre o formulário e o perfil. A máscara de telefone está em `src/lib/mask-phone.ts`.
- **Persistência:** como o projeto não tem API, o cadastro é guardado no `localStorage` (`proffy:teacher`) e o perfil lê esses dados.
- **Identidade do usuário:** nome, e-mail e foto são fixos (`TEACHER_IDENTITY`), pois ainda não há autenticação.
- **Cores e tipografia:** paleta roxa (`#7957E0`) e verde (`#04D361`) definidas no tema do Tailwind.
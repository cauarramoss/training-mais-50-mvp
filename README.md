# 🏃‍♂️ Training +50 — Sua vida com mais movimento!

Plataforma multiplataforma (Web e Mobile) desenvolvida para promover saúde, mobilidade, autonomia e qualidade de vida para o público **50+**, utilizando Inteligência Artificial para personalizar treinos seguros de acordo com a anamnese e limitações físicas de cada usuário.

---

## 🎯 Sobre o Projeto

O **Training +50** oferece uma experiência acessível e sincronizada entre navegador e smartphone:

- **Anamnese Individualizada:** coleta de dados físicos, objetivos, disponibilidade e restrições/limitações articulares ou musculares.
- **Treinos Personalizados com IA (Google Gemini):** geração dinâmica de planos de treino com 5 exercícios selecionados e adaptados às condições de saúde do usuário.
- **Demonstrações Visuais (GIFs):** catálogo local de exercícios com visualização detalhada de séries, repetições, descanso e execução em GIF.
- **Acessibilidade Integrada:** interface de alto contraste, tipografia legível, botões amplos e controles dinâmicos de tamanho de fonte (`A−` / `A+`) e alternância de tema (`Modo Escuro` / `Modo Claro`) na versão Web.
- **Sincronização Multiplataforma:** o mesmo cadastro, anamnese, treino do dia e histórico ficam disponíveis tanto na aplicação Web quanto no aplicativo Mobile.

---

## 🛠️ Stack Tecnológica

### Backend (`/backend`)
- **Java 21+** & **Spring Boot 4**
- **Spring Data JPA / Hibernate** & **MySQL 8**
- **Google Gemini API** (integração segura via variável de ambiente `GEMINI_API_KEY`)
- **JUnit 5 & MockMvc** (testes automatizados de integração e regressão)

### Frontend Web (`/web`)
- **React 19** + **Vite**
- **React Router DOM** (navegação SPA)
- **CSS3 Responsivo** com controles nativos de acessibilidade e identidade visual unificada

### Frontend Mobile (`/mobile`)
- **React Native** + **Expo**
- **React Navigation** & **AsyncStorage**
- **Lucide React Native**

---

## 📁 Estrutura do Repositório

```text
training-mais-50-mvp/
├── backend/          # API REST Spring Boot, integração Gemini, catálogo de GIFs e testes
├── mobile/           # Aplicativo React Native (Expo)
├── web/              # Aplicação Web SPA em React (Vite)
└── README.md         # Documentação principal do projeto
```

---

## ⚙️ Pré-requisitos

Antes de iniciar, certifique-se de ter instalado:
- **JDK 21** (ou superior) e **Maven**
- **MySQL 8** rodando localmente na porta `3306`
- **Node.js 20+** e **npm**
- Uma chave de API válida do **Google AI Studio (Gemini)**

---

## 🚀 Como Executar o Projeto

### 1. Banco de Dados e Backend (`Spring Boot`)

1. Garanta que o serviço do **MySQL** esteja ativo (o banco `training50` será criado automaticamente na primeira execução).
2. Configure a variável de ambiente com a sua chave da API do Gemini:
   - **Windows (PowerShell):**
     ```powershell
     $env:GEMINI_API_KEY="sua_chave_aqui"
     ```
   - **IntelliJ IDEA:** acesse *Run > Edit Configurations > Environment variables* e adicione `GEMINI_API_KEY=sua_chave_aqui`.
3. Inicie o servidor backend:
   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```
   A API estará disponível em `http://localhost:8080`.

---

### 2. Frontend Web (`React + Vite`)

Em um novo terminal, execute:

```bash
cd web
npm install
npm run dev
```

Acesse no navegador: **`http://localhost:5173`**

---

### 3. Aplicativo Mobile (`React Native + Expo`)

Em outro terminal, execute:

```bash
cd mobile
npm install
npx expo start
```

- Pressione **`w`** no terminal para abrir a versão Web do app (`http://localhost:8081`), ou escaneie o QR Code com o aplicativo **Expo Go** no celular.
- *Nota:* Caso teste em um dispositivo físico na rede local, ajuste o `BASE_URL` em `mobile/src/services/api.js` para o IP da sua máquina na rede Wi-Fi (ex.: `http://192.168.0.5:8080/api`).

---

## 🧪 Testes Automatizados (Integração e Regressão)

O backend conta com a suíte `IntegracaoFluxoTest`, que valida o fluxo completo de cadastro, bloqueio de duplicidade, autenticação (`HTTP 200` e `HTTP 401`), atualização de anamnese, listagem de exercícios e conclusão de treinos com rollback automático no banco de dados.

Para executar os testes:

```bash
cd backend
./mvnw test
```

---

## 🔗 Principais Endpoints da API

| Método | Endpoint | Descrição |
| :--- | :--- | :--- |
| `POST` | `/api/usuarios/cadastrar` | Cadastra um novo usuário |
| `POST` | `/api/usuarios/login` | Autentica usuário por telefone e senha |
| `PUT` | `/api/usuarios/{id}` | Atualiza dados de perfil e anamnese |
| `GET` | `/api/exercicios` | Lista o catálogo de exercícios e URLs dos GIFs |
| `POST` | `/api/treinos/gerar/{usuarioId}` | Gera treino personalizado via IA (Gemini) |
| `GET` | `/api/treinos/hoje/{usuarioId}` | Retorna o treino atual do usuário |
| `GET` | `/api/treinos/usuario/{usuarioId}` | Lista o histórico de treinos do usuário |
| `PATCH` | `/api/treinos/{treinoId}/concluir` | Marca um treino como concluído |
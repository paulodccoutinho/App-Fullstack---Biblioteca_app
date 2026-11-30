# Biblioteca de Livros — App (Frontend)

App **React Native (Expo)** com CRUD de livros: cadastrar, listar (com filtro por status), editar e excluir (com confirmação). Consome a API do repositório `biblioteca-api`.

## Requisitos
- Node.js 18+
- App **Expo Go** no celular (ou emulador Android/iOS)
- Backend (`biblioteca-api`) rodando

## Como rodar
1. Suba o backend primeiro (veja o README do `biblioteca-api`).
2. Instale as dependências:
   ```bash
   npm install
   npx expo install --fix   # alinha as versões ao SDK do Expo
   ```
   Se o Expo Go pedir uma versão mais nova do SDK, rode antes: `npx expo install expo@latest`.
3. Configure a URL da API:
   ```bash
   cp .env.example .env     # no Windows: copy .env.example .env
   ```
   Edite `EXPO_PUBLIC_API_URL`:

   | Onde o app roda | URL |
   |---|---|
   | Celular físico (Expo Go) | `http://<IP-do-seu-PC>:3000` (ex.: `http://192.168.0.10:3000`) |
   | Emulador Android | `http://10.0.2.2:3000` |
   | Simulador iOS / Web | `http://localhost:3000` |

   O celular e o computador precisam estar na mesma rede Wi-Fi.
4. Inicie o app:
   ```bash
   npx expo start
   ```
   Escaneie o QR code com o Expo Go (Android) ou com a câmera (iOS). Se alterar o `.env`, reinicie com `npx expo start -c`.

## Funcionalidades
- **Create:** botão "Novo livro" abre o formulário
- **Read:** lista com filtro (Todos / Quero ler / Lendo / Lido) e pull-to-refresh
- **Update:** toque em um livro para editar
- **Delete:** botão "Excluir" com confirmação

## Estrutura
```
App.js                  # alterna entre lista e formulário
src/api.js              # chamadas à API (fetch)
src/config.js           # URL da API, cores e status
src/screens/BookList.js
src/screens/BookForm.js
```

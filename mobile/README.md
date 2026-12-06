# Axolot para Android

Interface mobile feita com React Native e Expo. Esta versão é um protótipo de front-end: usa conteúdo fictício e estado temporário em memória, sem API, autenticação ou sincronização.

## Rodar localmente

Requisitos: Node.js e npm. Instale as dependências e inicie o Expo:

```bash
npm install
npx expo start
```

Abra o projeto em um emulador Android ou em um dispositivo com Expo Go. Para iniciar diretamente no emulador Android:

```bash
npm run android
```

Verificações do projeto:

```bash
npm run typecheck
npm run lint
```

## Telas

- Início com feed, filtros, publicações de demonstração e ação de curtir/salvar.
- Explorar com busca local e conteúdo em destaque.
- Vídeos curtos demonstrativos.
- Comunidades com participação local.
- Perfil, publicações salvas e Studio.
- Mensagens de demonstração e notificações.
- Configurações de perfil de demonstração.

As ações e mensagens criadas ficam somente na memória durante a sessão. Não há upload de mídia, pagamentos, login ou persistência entre aberturas.

## Antes da Play Store

O nome e o identificador Android em `app.json` são valores iniciais. Antes de publicar, defina o identificador definitivo, prepare ícones próprios, configure assinatura e builds de produção, teste em aparelhos Android e complete os requisitos de privacidade e segurança do Google Play. A publicação requer também definir os serviços reais necessários ao produto.

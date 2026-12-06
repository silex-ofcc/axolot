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

As telas de demonstração e preferências locais não persistem entre sessões. O feed, a publicação de texto e as curtidas usam o Supabase configurado.

## Supabase e segredos

O app usa Supabase Auth para criar/entrar em contas e conecta o feed, publicação de texto e curtidas. As migrações estão em `../supabase/migrations/` e incluem perfis, publicações, seguidores, curtidas, comentários, comunidades, mensagens diretas, bloqueios, denúncias e o bucket privado de mídia. Mensagens, comunidades, comentários, denúncias e upload ainda não estão ligados às telas do app.

Crie `mobile/.env.local` a partir de `.env.example`, preenchendo a URL e a chave publicável do projeto. Esses valores `EXPO_PUBLIC_*` são incorporados ao APK e podem ser vistos por qualquer pessoa; a chave publicável é apropriada para o cliente somente porque o banco aplica RLS. Não coloque ali a chave `service_role`.

Para aplicar a migração no projeto remoto, rode na raiz do repositório:

```bash
npx --yes supabase@latest login
npx --yes supabase@latest link --project-ref SEU_PROJECT_REF
npx --yes supabase@latest db push
```

O CLI solicitará autenticação e a senha do banco no terminal; não a envie pelo chat nem a salve no repositório. Antes de testar confirmação de e-mail, adicione `axolot://auth/callback` à lista de Redirect URLs em Auth > URL Configuration no dashboard. A configuração local do CLI não altera essas opções do projeto hospedado.

Nunca inclua no app ou no Git a chave `service_role`, a senha PostgreSQL, tokens de acesso do Supabase CLI ou outros segredos. Arquivos `.env` locais são ignorados pelo Git.

## Antes da Play Store

O nome e o identificador Android em `app.json` são valores iniciais. Antes de publicar, defina o identificador definitivo, prepare ícones próprios, configure assinatura e builds de produção, teste em aparelhos Android e complete os requisitos de privacidade e segurança do Google Play. A publicação requer também definir os serviços reais necessários ao produto.

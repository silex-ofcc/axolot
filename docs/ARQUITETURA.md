# Arquitetura do Axolot

Este documento explica como o código está organizado para quem vai manter ou evoluir o projeto.

## Visão geral

O app é uma **single-page app sem framework**. Tudo roda no cliente:

- `index.html` monta a página e carrega `css/styles.css` e `js/app.js`.
- A navegação usa o **hash da URL** (`#/inicio`, `#/perfil/lobo` etc.). `go()` lê o hash e chama `render()`.
- `render()` escolhe a tela pela tabela de rotas e substitui o conteúdo de `#main`.
- Ações (curtir, seguir...) são **delegadas** por atributos `data-a`: um único ouvinte de clique chama `A[data-a](data-i, elemento, evento)`.

## Rotas

| Hash | Tela |
|---|---|
| `#/inicio` | Feed (abas: Para você, Seguindo, Comunidade, Marketplace) |
| `#/videos` | Vídeos curtos em tela cheia |
| `#/assistir/:id` | Player de vídeo longo |
| `#/explorar` | Busca e descoberta |
| `#/comunidades` | Lista de comunidades |
| `#/comunidade/:id` | Página de uma comunidade |
| `#/criarcom` | Criar comunidade |
| `#/mensagens` | Conversas e Instantes |
| `#/notificacoes` | Notificações |
| `#/perfil` | Seu perfil |
| `#/perfil/:usuario` | Perfil de outra pessoa |
| `#/lista/:tipo` | Seguidores, seguindo ou visitas |
| `#/personalizar` | Personalizar perfil |
| `#/resultados` | Estatísticas |
| `#/studio` | Studio (portfólio) |
| `#/config` | Configurações |

A barra inferior (`#gbar`) e a lateral (`nav.sb`) são montadas por `initBar()` e `nav()`.

## Organização do `js/app.js`

O arquivo é dividido em blocos, na ordem em que são carregados:

1. **Dados e constantes:** `P` (ícones SVG), `U` (usuários de exemplo), `POSTS`, `VIDS`, `COMS`, `NOTI`.
2. **Estado persistido:** objeto `D` (veja abaixo) salvo com `save()`.
3. **Ícones e utilidades:** `ic()`, `esc()`, `sc()` (cenas em pixel), `av()` (avatar).
4. **Telas:** `feed()`, `videos()`, `watch()`, `explore()`, `comms()`, `chat()`, `profile()`, `config()`, etc.
5. **Ações:** objeto `A` com um método por `data-a`. Ações que precisam de conta usam `gateA()`.
6. **Ouvintes globais:** clique, teclado, `input`, `submit` e `change`.
7. **Blocos de versões:** os blocos "v7", "v8"... acrescentaram funções. **Quando duas funções têm o mesmo nome, a última declarada é a que vale.** Isso é dívida técnica: ao refatorar, mantenha apenas uma versão de cada função.

### Como adicionar uma ação

1. Crie o método em `A`:
   ```js
   Object.assign(A, { minhaAcao: (id, el) => { /* ... */ save(); render(); } });
   ```
2. Use no HTML: `<button data-a="minhaAcao" data-i="${id}">`.
3. Se a ação precisar de conta, adicione o nome à lista de `gateA` (veja `js/app.js`, bloco de login).

## Modelo de dados (`D`)

`D` é um objeto JSON salvo no `localStorage` com a chave `axolot-v4`. Os campos principais:

| Campo | Conteúdo |
|---|---|
| `pf` | Perfil: nome, usuário, bio, foto, banner, moldura, fonte, efeito, links, cartão de servidor |
| `prefs` | Preferências: tema, cor de destaque, ícones, `msgf`, `priv`, `pause`, `night`, `snd`, `biz` |
| `acc` | Conta de demonstração local: usuário, nome, data de nascimento, `teen`, hash PBKDF2 local e `in` (logado) |
| `mine` | Publicações suas (feed, vídeos curtos, enquetes) |
| `lk`, `sv`, `col` | Curtidas, salvos e coleção de cada publicação |
| `fo` | Quem você segue (`{usuario: true}`) |
| `jn` | Comunidades que você entrou |
| `chats`, `cmt`, `clk` | Conversas, comentários e curtidas de comentários |
| `ct`, `inst`, `iseen`, `ilk` | Personalização de conversa, Instantes, visualizados e curtidas |
| `prods` | Produtos do Carrinho do Criador |
| `coms`, `disc` | Comunidades criadas e discussões |
| `blk`, `rep` | Contas bloqueadas e denúncias |
| `ev`, `wat`, `streak`, `st` | Eventos locais (curtidas, visualizações) e sequência de dias |

Vídeos enviados pelo usuário ficam no **IndexedDB** (banco `axolot`, loja `v`), porque são grandes demais para o localStorage.

## Dados de exemplo

`POSTS`, `VIDS`, `COMS`, `U`, `SEEDV` e as listas de seguidores e visitas são **fictícios** e aparecem marcados como "exemplo". Não os trate como dados reais.

## Limites do protótipo

Estes pontos exigem servidor antes de lançar:

- **Dados locais:** publicações, curtidas, comentários e mensagens não chegam a outras pessoas.
- **Autenticação:** o login web é somente uma demonstração local, não autentica uma conta real. O hash PBKDF2 com salt fica no `localStorage`, que não é criptografado; hashes SHA-256 legados são atualizados após um login bem-sucedido. Não use senha real ou reutilizada. Não há recuperação de senha nem login em outro dispositivo.
- **Armazenamento no navegador:** perfil, conversas e mídia da demonstração ficam no `localStorage`/IndexedDB do navegador e podem ser acessados por outras pessoas com acesso ao mesmo perfil do dispositivo. Limpe os dados do site em aparelhos compartilhados.
- **Serviços externos:** a página web carrega fontes do Google Fonts; isso envia a requisição e metadados de conexão, como o endereço IP, ao Google. Para evitar essa chamada, hospede fontes localmente ou remova a dependência.
- **Verificação de idade:** é só a data informada pela pessoa.
- **Vídeo:** não há transcodificação, então a qualidade é a do arquivo enviado.
- **Denúncias e bloqueios:** ficam no aparelho e não são revisados por ninguém.
- **Pagamentos e pedidos:** o Marketplace só abre o link informado.

## Interface Android

O diretório `mobile/` contém uma interface separada em React Native com Expo e TypeScript. Ela reaproveita o conceito visual e o conteúdo de demonstração do protótipo web, mas não compartilha código de interface com `index.html`, `css/styles.css` ou `js/app.js`.

As telas mobile são navegadas por rotas em `mobile/src/app/`. O cliente Supabase usa Auth e conecta criação/consulta de publicações de texto e curtidas. A sessão nativa fica em SecureStore. As migrações em `supabase/migrations/` definem RLS para perfis, publicações, curtidas, comentários, seguidores, comunidades, mensagens, bloqueios, denúncias e armazenamento privado. Mensagens, comunidades, comentários, denúncias e mídia ainda não estão conectados às telas. As migrações foram criadas localmente; sua aplicação ao projeto hospedado requer autenticação do Supabase CLI e não é automática. A chave publicável pode estar no APK, mas nunca inclua chaves `service_role`, senha PostgreSQL ou tokens de CLI no app/Git. Para configurar e aplicar, consulte `mobile/README.md`.

## Próximos passos sugeridos

1. Separar `app.js` em módulos ES (`data/`, `views/`, `actions/`, `ui/`) e remover as funções duplicadas.
2. Criar um backend com autenticação, publicações, comentários e mensagens em tempo real.
3. Armazenar mídia em um serviço de arquivos e gerar versões em várias resoluções.
4. Revisão de conteúdo e moderação para denúncias.
5. Testes de unidade para `hashPass`, `ageOf`, `mfmt` e `snapAR`.

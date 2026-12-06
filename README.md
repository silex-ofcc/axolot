# Axolot

Rede social de Minecraft para jogadores, criadores e builders: feed com fotos e vídeos, vídeos curtos em tela cheia, perfil personalizável, Studio, Marketplace, comunidades, conversas e Instantes.

> **Estado atual:** há um protótipo web e uma interface Android em React Native/Expo. Ambos usam dados de demonstração e não têm servidor, banco de dados ou autenticação real. A versão web guarda dados no navegador; a versão mobile mantém interações apenas durante a sessão. Veja [docs/ARQUITETURA.md](docs/ARQUITETURA.md#limites-do-protótipo) e [mobile/README.md](mobile/README.md).

## Estrutura do projeto

```
axolot/
├── index.html          # Marcação da página (um único arquivo de entrada)
├── css/
│   └── styles.css      # Todo o estilo (tema, componentes, animações)
├── js/
│   └── app.js          # Lógica: dados, telas, ações e eventos
├── scripts/
│   ├── build.py        # Gera dist/axolot.html (um arquivo só)
│   └── check.sh        # Verifica sintaxe e gera o build
├── tests/
│   └── smoke_test.py   # Abre todas as telas e falha em erros de JS
├── mobile/              # Interface Android em React Native com Expo
├── supabase/            # Migrações e políticas RLS do backend
├── docs/
│   └── ARQUITETURA.md  # Rotas, modelo de dados, como adicionar funções
├── dist/               # Build gerado (não versionar)
└── README.md
```

## Como rodar

Não precisa instalar nada para ver o app:

1. Abra `index.html` no navegador **ou** gere o arquivo único:
   ```bash
   python3 scripts/build.py      # gera dist/axolot.html
   ```
2. Abra `dist/axolot.html` no navegador.

Para desenvolver, edite `css/styles.css` e `js/app.js` e recarregue a página.

## Aplicativo Android (React Native)

A interface mobile está em `mobile/` e usa Expo com TypeScript:

```bash
cd mobile
npm install
npx expo start
```

Use um emulador Android ou Expo Go para testar. O app tem Supabase Auth e feed/publicações/curtidas conectados; comunidades, vídeos, comentários e mensagens ainda são telas de demonstração. As migrações e instruções para aplicar o backend estão em [supabase/](supabase) e [mobile/README.md](mobile/README.md). O banco hospedado só recebe alterações depois de aplicar a migração.

## Verificações

```bash
./scripts/check.sh                # sintaxe do JavaScript + build
pip install playwright && playwright install chromium
python3 tests/smoke_test.py       # telas em desktop e celular, sem erros
```

Requisitos: Python 3.10+, Node.js 18+ (só para `node --check`).

## Principais funções

- **Feed:** abas (Para você, Seguindo, Comunidade, Marketplace), publicações com foto, vídeo, enquete e formatos (quadrado, 4:5, 16:9, vertical).
- **Vídeos curtos:** tela cheia, rolagem com o dedo, toque duplo para curtir, comentários, dueto.
- **Reprodução de vídeo longo:** player, rolagem contínua e seletor de qualidade (mostra só as resoluções reais do arquivo).
- **Perfil:** personalização (foto, banner, molduras, efeitos, cores, fontes, links, cartão de servidor), Studio, conquistas, salvos por coleção.
- **Conta business:** Carrinho do Criador com produtos e links de compra.
- **Comunidades:** criar, entrar, publicações e discussões.
- **Mensagens:** conversas com fundo e cor personalizados, reações com toque longo, editar e excluir, e Instantes (fotos de visualização única).
- **Segurança:** bloquear e denunciar, mensagens só de quem você segue, perfil privado, lembrete de pausa, modo descanso, proteção extra para contas de adolescentes.
- **Conta:** login e criação de conta locais, pedidos na primeira ação que exige conta.

## Contribuindo

1. Crie uma branch a partir de `main`.
2. Rode `./scripts/check.sh` e `python3 tests/smoke_test.py` antes de abrir o pull request.
3. Descreva no PR o que mudou e, se for visual, anexe capturas de tela em celular e desktop.

Veja a arquitetura e como adicionar uma nova função em [docs/ARQUITETURA.md](docs/ARQUITETURA.md).

## Licença

Defina a licença do projeto antes de publicar (por exemplo, MIT ou proprietária).

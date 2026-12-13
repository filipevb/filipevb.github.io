# Demonstrações do artefacto AIIDC

Site estático com o material suplementar da dissertação sobre o artefacto AIIDC. As páginas foram preparadas para GitHub Pages e mantêm caminhos estáveis, mesmo quando os vídeos ou os respetivos metadados forem atualizados.

## Pré-visualização local

Não há dependências nem etapa de build. A partir da raiz do repositório, execute:

```sh
python3 -m http.server 8000
```

Depois abra <http://localhost:8000/aiidc/>. O servidor deve ser iniciado na raiz do repositório, e não dentro de `aiidc/`, porque as ligações usam o prefixo público `/aiidc/`. Não abra os ficheiros diretamente com `file://`.

Para executar as verificações automáticas:

```sh
node aiidc/scripts/check-site.mjs
```

O verificador confirma os caminhos internos, os elementos essenciais das páginas e o formato da configuração dos vídeos. Também pode testar manualmente as páginas com a largura do navegador reduzida (por exemplo, 360 px), navegar apenas com `Tab` e confirmar que o estado sem vídeo não apresenta players nem ligações quebradas.

## Preencher os dados dos vídeos

Todos os dados editáveis estão em [`assets/js/video-config.js`](assets/js/video-config.js). Para cada demonstração, preencha:

- `youtubeId`: apenas o ID do vídeo, e não o URL completo (por exemplo, o segmento após `youtu.be/`);
- `mp4Url`: URL HTTPS absoluto para o ficheiro MP4, ou caminho local no site (por exemplo, `/aiidc/assets/videos/d1-resposta-fonte.mp4`); sem `youtubeId`, o MP4 é apresentado diretamente num player `<video>`;
- `duration`: duração final apresentada ao público, por exemplo `00:19`;
- `version`: versão da demonstração, por exemplo `1.0`;
- `date`: data ISO (`AAAA-MM-DD`), que será formatada em português.

A entrada `overview` corresponde ao vídeo de visão geral da página inicial e aceita ainda `poster` (imagem de capa JPG, PNG ou WebP) e `captions` (legendas WebVTT, apenas se houver locução). Enquanto um campo estiver em `null`, a página mantém o texto de reserva escrito no HTML.

Enquanto um ID ou URL estiver vazio (`null`), a página mostra honestamente “Vídeo em preparação” e não cria o player ou a ligação correspondente. O player usa `youtube-nocookie.com`, não inicia automaticamente e só é criado quando existe um ID válido.

Antes de publicar, execute novamente `node aiidc/scripts/check-site.mjs` a partir da raiz do repositório e abra as quatro páginas no servidor local.

## Alojamento dos MP4

É preferível anexar os MP4 como assets de uma GitHub Release do repositório que irá conservá-los. Depois de criar a release e carregar os ficheiros, copie o URL HTTPS permanente de cada asset para `mp4Url`. Use nomes previsíveis e versionados, como `aiidc-d1-rastreabilidade-v1.0.mp4`, e não substitua silenciosamente um ficheiro já publicado.

O YouTube e os MP4 são meios de distribuição. Os QR codes e o relatório devem apontar sempre para as páginas deste site, para que os vídeos possam ser substituídos sem alterar os caminhos impressos.

## Publicação no GitHub Pages

Este projeto ocupa a subpasta `aiidc/` do repositório especial de utilizador `filipevb.github.io`. Por isso, todas as páginas usam o prefixo público `/aiidc/`. No GitHub:

1. Abra **Settings → Pages**.
2. Em **Build and deployment**, selecione **Deploy from a branch**.
3. Escolha a branch `main` e a pasta `/ (root)`.
4. Guarde e aguarde até o deployment terminar com sucesso.
5. Abra o endereço indicado pelo GitHub e confirme as quatro páginas, o player, “Ver no YouTube” e “Descarregar MP4”.

Não é necessário Jekyll; o ficheiro `.nojekyll` na raiz do repositório garante a publicação direta dos ficheiros estáticos.

## URLs para o relatório

Os caminhos estáveis são:

- `/aiidc/d1-rastreabilidade/`
- `/aiidc/d2-verificacao/`
- `/aiidc/d3-avaliacao-cega/`

Os endereços públicos esperados começam por `https://filipevb.github.io/aiidc/`, mas só devem ser tratados como URLs finais depois de o GitHub Pages estar ativo e de cada endereço responder corretamente. Só então:

1. copie o URL completo de cada página a partir do navegador;
2. teste-o numa janela privada e num telemóvel;
3. confirme que redirecionamentos preservam o caminho e HTTPS;
4. use exatamente esse URL para a referência no relatório e para gerar o QR code.

Não gere QR codes apontados diretamente ao YouTube, a uma Release ou a um MP4.

## Estrutura

```text
aiidc/
├── index.html
├── d1-rastreabilidade/index.html
├── d2-verificacao/index.html
├── d3-avaliacao-cega/index.html
├── assets/css/site.css
├── assets/js/site.js
├── assets/js/video-config.js
└── scripts/check-site.mjs
```

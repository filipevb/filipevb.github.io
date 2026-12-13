# filipevb.github.io

Código-fonte da página pessoal publicada em [https://filipevb.github.io/](https://filipevb.github.io/).

O repositório funciona como um contentor de sites estáticos independentes. A página inicial enumera os projetos publicados e cada subpasta corresponde a um projeto com um caminho próprio e estável.

## Projetos

| Projeto | Pasta | URL pública |
| --- | --- | --- |
| Demonstrações do artefacto AIIDC | [`aiidc/`](aiidc/) | `https://filipevb.github.io/aiidc/` |

As instruções específicas do AIIDC encontram-se em [`aiidc/README.md`](aiidc/README.md).

## Estrutura

```text
/
├── index.html       # índice público dos projetos
├── .nojekyll        # publicação estática direta em todo o repositório
├── README.md
└── aiidc/           # site independente do projeto AIIDC
```

Novos projetos devem ser adicionados numa subpasta com um nome estável e legível. Os respetivos recursos e ligações internas devem incluir esse prefixo, por exemplo `/nome-do-projeto/assets/...`. Depois de criar um projeto, acrescente-o à tabela acima e à página [`index.html`](index.html).

## Pré-visualização local

Execute o servidor a partir da raiz do repositório, para reproduzir os prefixos usados pelo GitHub Pages:

```sh
python3 -m http.server 8000
```

Abra <http://localhost:8000/>. O projeto AIIDC ficará disponível em <http://localhost:8000/aiidc/>.

## Publicação

O GitHub Pages deve publicar a branch `main` a partir da pasta `/ (root)`. O ficheiro `.nojekyll` na raiz impede o processamento por Jekyll e aplica-se a todas as subpastas. A publicação é feita pelo próprio GitHub após alterações na branch configurada; este repositório não necessita de etapa de build.

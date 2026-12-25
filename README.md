# As mortes que marcaram 2026

Retrospectiva interativa com fotos, links para reportagens e filtros por área de atuação. A linha do tempo organiza os registros por mês. O projeto usa React, TypeScript e Vite.

## Como rodar no computador

1. Instale o [Node.js](https://nodejs.org/pt-br/download) com o npm. O projeto foi testado com Node.js 24.
2. [Baixe o ZIP](https://github.com/gabriel12012014/Mortes-do-Ano-2026/archive/refs/heads/main.zip) e extraia os arquivos.
3. Abra o terminal na pasta que contém `package.json` e execute os dois comandos abaixo.

```sh
npm ci
npm run dev
```

Abra o endereço que aparece no terminal, geralmente [http://localhost:5173](http://localhost:5173). Mantenha o terminal aberto enquanto usa a página. Para encerrar, pressione **Ctrl+C**.

Na próxima vez, basta executar `npm run dev` na mesma pasta. As fotos externas e as fontes precisam de acesso à internet.

Se preferir usar Git, clone o projeto e entre na pasta antes de executar os comandos do passo 3.

```sh
git clone https://github.com/gabriel12012014/Mortes-do-Ano-2026.git
cd Mortes-do-Ano-2026
```

## Como atualizar os dados

Edite [public/data/mortes-2026.csv](public/data/mortes-2026.csv), mantenha os nomes das colunas e salve em UTF-8. Atualize a página para ler as alterações.

A coluna `foto` aceita uma URL completa ou o nome de um arquivo dentro de `public/images/`. Crie essa pasta se quiser usar fotos locais. Alguns registros estão sem foto no CSV original.

## Como testar a versão compilada

Para testar com os arquivos e os dados da sua máquina, execute os comandos abaixo e abra o endereço indicado pelo Vite.

```sh
npm run build -- --base=/
npm run preview
```

O comando `npm run build` sem a opção `--base=/` usa o endereço de publicação configurado em [vite.config.ts](vite.config.ts). Consulte [COMO_PUBLICAR.md](COMO_PUBLICAR.md) para publicar em um servidor.

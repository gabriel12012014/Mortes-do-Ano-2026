# Publicando em Servidor Próprio (Custom Server / Vault)

Como você já possui uma infraestrutura (Vault/Servidor Próprio), o processo é focado em **gerar os arquivos estáticos** para serem servidos.

## 1. Gerar o Build (Arquivos Estáticos)
No terminal do seu projeto, rode o comando:

```bash
npm run build
```

## 2. O que será gerado?
Após o comando rodar, uma pasta chamada **`dist`** será criada na raiz do projeto.
Esta pasta contém **TUDO** que o seu site precisa para funcionar:
-   `index.html` (o arquivo principal)
-   Pasta `assets` (com todo o CSS, JavaScript e imagens processadas)
-   Pasta `images` (com as fotos locais)
-   Pasta `data`, com `mortes-2026.csv` (os dados exibidos na página)

## 3. Como subir para o servidor
Você precisa pegar o **conteúdo da pasta `dist`** e colocar no diretório público do seu servidor (ex: Nginx, Apache, S3, ou o local onde seu pipeline do Vault joga os arquivos).

-   **Não** precisa subir a pasta `node_modules`.
-   **Não** precisa subir os arquivos `.ts` ou `.tsx` (eles já foram convertidos para JS na pasta `dist`).

## 4. Endereço dos arquivos no servidor
O `vite.config.ts` já configura o build para carregar os arquivos deste endereço:

```text
https://s3.glbimg.com/v1/AUTH_a6ffa1815e2a466c92e4f50645c1a372/g1/2026/retrospectiva-mortes-2026-teste/
```

Envie todo o conteúdo de `dist` para esse diretório, mantendo as pastas `assets`, `images` e `data`. O build gera os links de JavaScript, CSS e imagens locais com essa base. Fotos com URL completa no CSV continuam usando seus próprios endereços.

Os nomes dos arquivos em `assets` podem mudar a cada build. Publique os arquivos gerados junto com o novo `index.html`.

O comando `npm run dev` continua usando os arquivos locais. Para mudar o endereço de publicação, altere `PRODUCTION_BASE_URL` em `vite.config.ts` e gere o build novamente.

## 5. Atualizar os dados sem gerar outro build

O arquivo fonte fica em `public/data/mortes-2026.csv`. O Vite o copia para `dist/data/mortes-2026.csv` em cada build.

Para atualizar os dados publicados sem enviar o restante do site, substitua no servidor somente o arquivo:

```text
data/mortes-2026.csv
```

No S3 configurado acima, o endereço completo é `https://s3.glbimg.com/v1/AUTH_a6ffa1815e2a466c92e4f50645c1a372/g1/2026/retrospectiva-mortes-2026-teste/data/mortes-2026.csv`. A página acrescenta um parâmetro diferente a cada carregamento para evitar reutilizar uma cópia antiga do CSV no cache do navegador.

Para atualizar também a cópia fonte do projeto, substitua `public/data/mortes-2026.csv`. Assim, os próximos builds já incluirão os novos dados.

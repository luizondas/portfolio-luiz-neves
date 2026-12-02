# SEU PORTFÓLIO — COMECE AQUI

Este é um **modelo inicial funcional**, feito sob medida para evoluir com seus projetos. As imagens e o texto atuais são provisórios. Você **não precisa editar código** depois da configuração inicial.

## O que já está pronto

- Página inicial experimental, tipografia grande, cor vibrante e cursor personalizado.
- Página própria e longa para cada projeto.
- Campos para publicar projetos com capa, ano, categoria, descrição, imagens, galerias e frases grandes.
- Configuração do Pages CMS em `.pages.yml` para atualizar tudo pelo navegador.
- Construção automática do site com um comando sem dependências extras: `npm run build`.
- Layout adaptado para celular.

## Etapa A: conferir o projeto

O arquivo `dist/index.html` é uma prévia já gerada. Para conferir perfeitamente, rode um servidor local ou publique na etapa B. Não precisa instalar Python para o site funcionar na internet.

## Etapa B: colocar na internet (uma vez só)

1. Crie uma conta **pessoal** no https://github.com (gratuita). Ela guardará o projeto.
2. Clique em **New repository**, dê um nome como `meu-portfolio` e escolha **Private** se desejar manter o código não público.
3. Suba os arquivos da pasta deste pacote para a **raiz** do repositório (inclusive `.pages.yml`, que é um arquivo oculto e importante). **Não** suba só a pasta `dist`.
4. Crie uma conta no https://dash.cloudflare.com e abra **Workers & Pages → Create**. Escolha a opção de conectar repositório GitHub a um projeto Pages (os nomes de botões podem variar).
5. Escolha seu repositório. Configuração de build:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Framework preset**: None / None selected
   - **Root directory**: `/` (raiz do repositório)
6. Salve e publique. A Cloudflare exibirá a URL real gerada, normalmente terminada em `.pages.dev`.

A tela da Cloudflare pode mudar e novas contas podem oferecer Workers com integração Git. Caso isso ocorra, configure o build e diretório `dist` segundo as instruções atuais da plataforma.

## Etapa C: editar SEM código (uma vez só)

1. Acesse https://app.pagescms.org.
2. Entre com **GitHub** e autorize o repositório do portfólio.
3. Abra seu repositório. O Pages CMS lerá automaticamente o arquivo `.pages.yml`.
4. Abra **Projetos** → **New**. Preencha título, capa, categoria, ano, textos e seções (blocos).
5. Salve. O Pages CMS enviará a alteração ao GitHub e a Cloudflare publicará o site atualizado. Pode levar alguns instantes.
6. Para mudar o nome, imagem de abertura, texto de apresentação, contato e cursor, entre em **Textos e aparência do site**.

**IMPORTANTE:** A primeira configuração GitHub + Cloudflare + Pages CMS exige seguir os passos de instalação. Depois, adicionar ou editar projetos não exige programar nem abrir o terminal.

## Personalizar cada projeto

No campo **Seções da página longa**, adicione quantos blocos quiser, e em qualquer ordem:
- Imagem grande
- Texto e contexto
- Frase de impacto
- Galeria de imagens

A página será criada automaticamente com URL `/projetos/nome-do-projeto/`.

## Limitações reais

- Cada projeto segue uma linguagem visual-base. Você pode alterar cores e a ordem das seções sem código. Um layout totalmente diferente para um projeto específico requer uma alteração no código.
- Uma assinatura não é necessária para esse protótipo, dentro dos limites dos planos gratuitos. Um domínio como `luizneves.com.br` é comprado separadamente.
- O Pages CMS utiliza seu GitHub e tem limites de uso/plano. Imagens grandes podem precisar de otimização.
- Não coloque material privado no repositório de produção (o site é público, mesmo se o repositório for privado).

## No computador, para gerar outra prévia

Se tiver Node.js instalado e souber abrir o terminal na pasta, digite: `npm run build`. O resultado ficará na pasta `dist`. **Isso não é necessário para cadastrar projetos online**, desde que o site esteja conectado à Cloudflare.

## Contatos

Comece editando o seu e-mail em "Textos e aparência do site"; deixei esse campo vazio para não inventar seus dados.

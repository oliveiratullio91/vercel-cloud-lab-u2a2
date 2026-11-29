# Cloud Lab: demonstração da Vercel

**Atividade:** U2A2 — Serviços de Cloud Computing  
**Grupo:** Tassiana Oliveira e Tullio Oliveira  
**Referências consultadas:** 22/11/2026

Este projeto reúne uma página web e uma função Node.js. Ao clicar em **Consultar a API**, o navegador solicita `/api/info` e exibe a resposta real: horário do servidor em UTC, região de execução quando disponível, ambiente, versão e uma mensagem configurada fora do código.

**Situação da entrega:** código preparado e execução HTTP local verificada. O grupo ainda precisa publicar na própria conta Vercel e gravar a demonstração dessa publicação. O modo local identifica explicitamente que está fora da nuvem.

## 1. O que cada arquivo faz

| Arquivo | Papel |
| --- | --- |
| `public/index.html` | Estrutura da página |
| `public/styles.css` | Aparência e adaptação ao celular |
| `public/app.js` | Consulta HTTP e exibição dos dados |
| `api/info.js` | Função Node.js que produz a resposta JSON |
| `vercel.json` | Define site estático e solicita a região `gru1` para a função |
| `package.json` | Seleciona Node.js 24.x e comandos locais |
| `scripts/local-server.mjs` | Executa localmente a mesma função |
| `.env.example` | Exemplo da mensagem pública de configuração |

Não há banco de dados, conta de IA, serviço externo, dependência npm ou armazenamento de histórico. Na Vercel, os arquivos estáticos são entregues pela CDN e `/api/info` executa código no servidor. A Vercel documenta funções em `/api` e handlers baseados em `Request` e `Response`. [1][2]

## 2. Testar no computador

Instale **Node.js 24.x**. Abra o terminal dentro da pasta que contém `package.json` e execute:

```bash
npm start
```

Abra **http://localhost:3000**. Não é preciso executar `npm install`, pois o projeto não tem dependências. Abrir apenas `index.html` pelo gerenciador de arquivos não executa a API.

Opcionalmente, copie `.env.example` para `.env.local` e altere a frase. O comando `npm start` carrega esse arquivo. Reinicie o servidor após editar `.env.local`.

### Resultado esperado no modo local

- `ambiente` aparece como `local`.
- `plataforma` aparece como `Execução local/fora da Vercel`.
- `regiaoExecucao` aparece como `null`, e a interface mostra **Não informada**.
- Cada consulta gera um horário e um identificador próprios.

Esses valores não simulam a execução na nuvem. A variável `VERCEL_REGION` só será mostrada se estiver disponível no processo real. Na Vercel, ela indica a região da função, como `gru1` para São Paulo. [3][4]

## 3. Publicar pela interface da Vercel

### Preparação antes de gravar

1. Entre na conta pessoal de um dos integrantes na Vercel. O plano **Hobby** atende à demonstração educacional, dentro dos limites incluídos. A finalidade comercial do cenário do professor deve ser discutida separadamente: para uma aplicação comercial real, avaliem Pro ou Enterprise. [5][6]
2. Crie um repositório pessoal no GitHub, por exemplo `vercel-cloud-lab`. Para evitar restrições de colaboração do Hobby em repositórios privados, mantenha os commits desta demonstração na mesma conta GitHub conectada à conta Vercel proprietária do projeto. Confira também se o e-mail dos commits pertence a essa conta. O Hobby não oferece colaboração em repositórios privados. Envie o conteúdo desta pasta para a raiz do repositório, preservando as pastas `public`, `api` e `scripts`. Não envie `.env.local`. [12]
3. No painel da Vercel, escolha **Add New / Project** (os rótulos podem mudar), conecte o GitHub e importe o repositório.
4. Confira as configurações: **Framework Preset = Other**, raiz na pasta do `package.json`, **Output Directory = public**, sem comando de build. O arquivo `vercel.json` já registra essas opções.
5. Adicione a variável **DEMO_MENSAGEM** com o valor `Olá, turma! Nosso exemplo está rodando na Vercel.`. Aplique-a a **Production** e **Preview**, conforme os ambientes usados.
6. Publique com **Deploy** e aguarde o estado **Ready**. Abra a URL `https://…vercel.app` realmente fornecida pela plataforma.
7. Clique em **Consultar a API** e abra `/api/info`. Confira o horário em UTC e o campo de região. O projeto solicita `gru1`, mas a evidência da demonstração é o valor real retornado, não o valor solicitado no arquivo.

O domínio personalizado é opcional. O domínio `vercel.app` fornecido pelo deployment basta para a atividade. A importação do Git integra novas alterações ao fluxo de publicação. [7]

### Configuração para mostrar durante a aula

Abra **Settings / Environment Variables**, altere `DEMO_MENSAGEM` para `Tassiana e Tullio configuraram esta mensagem no painel.` e salve. Faça **Redeploy** do ambiente correspondente. Alterações de variáveis só chegam a novos deployments. Depois de o deployment ficar pronto, abra a URL correta e consulte a API novamente. [8]

`DEMO_MENSAGEM` é intencionalmente pública, porque a API a devolve. Use somente uma frase de apresentação. Senhas e tokens de aplicações reais devem permanecer no backend e não podem ser devolvidos ao navegador.

Se os campos de sistema não aparecerem, confira a opção **Automatically expose System Environment Variables** nas configurações de variáveis e faça novo deployment. [3]

### Logs e observabilidade

Com o projeto aberto, vá a **Logs** ou à área de logs do deployment. Faça uma consulta na página e procure o registro `consulta_info`. O identificador `idConsulta` relaciona a resposta da API à execução registrada. O console registra somente o evento, o identificador e o horário. O painel separa logs de construção e logs de execução. A retenção disponível depende do plano. [9]

## 4. Alternativa: Vercel CLI

O caminho pela interface é melhor para mostrar navegação durante a atividade. Se vocês preferirem publicar diretamente da pasta local, a alternativa oficial é a CLI. Instale-a e autentique a própria conta:

```bash
npm install --global vercel
vercel login
vercel
```

O comando `vercel` inicia a configuração do projeto e cria uma publicação de Preview. Confirme a pasta correta e selecione o projeto desejado. Depois de configurar `DEMO_MENSAGEM` no painel, publique em Production:

```bash
vercel --prod
```

Se o Preview exigir login por proteção de deployment, apresente a URL de produção conforme a configuração de acesso escolhida. Não mostre códigos de login, tokens ou páginas de cobrança na gravação. [10]

## 5. Roteiro de gravação: 7 minutos e 30 segundos

Deixem a conta autenticada e o repositório preparado antes de gravar. Não acelerem a explicação para compensar a espera do build: cortem apenas os trechos de espera e mantenham as ações relevantes.

| Tempo | Integrante | Tela e explicação |
| --- | --- | --- |
| 0:00–0:40 | Tassiana | Painel inicial: projeto, deployments e configurações |
| 0:40–2:10 | Tassiana | Importação do repositório e conferência de `public`, Node.js e região |
| 2:10–3:00 | Tassiana | Criação de `DEMO_MENSAGEM` e publicação do projeto |
| 3:00–4:30 | Tullio | URL real, botão, resposta JSON, região e horário retornados |
| 4:30–5:10 | Tullio | Segunda consulta: comparar horários e identificadores para demonstrar nova execução |
| 5:10–6:00 | Tullio | Logs: localizar `consulta_info` e relacionar o identificador à resposta |
| 6:00–7:00 | Tassiana | Alterar `DEMO_MENSAGEM` no painel e fazer Redeploy |
| 7:00–7:30 | Tassiana | Consultar novamente e conferir a mensagem atualizada |

**Fala curta para o clique:** “O navegador executa a interface e pede informações ao backend. A função gera este horário e lê as variáveis do seu ambiente. O identificador muda a cada consulta. A região corresponde à execução da função, enquanto a CDN distribui os arquivos do site.”

**Fala curta para custos:** “Esta é uma demonstração educacional no plano gratuito. O plano possui franquias e limites. Uma aplicação comercial da empresa precisa de uma análise de plano, consumo, segurança e disponibilidade.”

**Explicação da medida em milissegundos:** o valor mede o tempo desde o início da consulta no navegador até a leitura do JSON. Inclui rede e processamento. Não mede apenas o tempo de execução da função e não é um teste de desempenho comparável entre provedores.

Gravem a tela da publicação real, não apenas a execução local. Guardem o vídeo no computador para apresentar se a conexão da sala falhar. A execução local é útil para estudo, mas não substitui a evidência exigida de um serviço na nuvem.

## 6. Problemas mais prováveis

| Sintoma | Verificação |
| --- | --- |
| O site abre, mas a API retorna 404 | A pasta `api` precisa estar na raiz do projeto importado, ao lado de `public`. Não publiquem só o conteúdo de `public`. |
| A mensagem antiga continua | Confiram Production/Preview, façam Redeploy e abram o deployment atualizado. |
| Aparece `local` | A página está chamando o servidor local ou as variáveis de sistema não foram expostas. Confiram a URL e as configurações. |
| `gru1` não aparece | Verifiquem se o deployment utiliza o `vercel.json` correto e comparem com a região real retornada. |
| A URL exige login | Confiram Deployment Protection e usem a URL/autorização prevista para a demonstração. |
| O plano apresenta limite atingido | Leiam o painel Usage. Não é necessário fazer upgrade para explicar o projeto. Usem a gravação previamente preparada. |
| Não há log antigo | A retenção de logs varia por plano. Façam uma nova consulta durante a gravação. |

O plano Hobby oferece, na documentação consultada, 4 horas de CPU ativa por mês, 360 GB-h de memória provisionada e 1 milhão de invocações incluídas. O uso continua sujeito às demais franquias e aos termos. O excesso pode pausar recursos. Este exemplo foi mantido pequeno para a aula, mas não há promessa de disponibilidade ilimitada. [5]

## 7. Referências oficiais

1. Node.js na Vercel: https://vercel.com/docs/functions/runtimes/node-js
2. Configuração `vercel.json`: https://vercel.com/docs/project-configuration/vercel-json
3. Variáveis de sistema: https://vercel.com/docs/environment-variables/system-environment-variables
4. Regiões de funções: https://vercel.com/docs/functions/configuring-functions/region
5. Plano Hobby e franquias: https://vercel.com/docs/plans/hobby
6. Planos e finalidade de uso: https://vercel.com/pricing
7. Publicação de projetos: https://vercel.com/docs/deployments
8. Variáveis de ambiente e redeploy: https://vercel.com/docs/environment-variables/managing-environment-variables
9. Logs: https://vercel.com/docs/logs
10. CLI: https://vercel.com/docs/cli/deploy
11. Versões Node.js: https://vercel.com/docs/functions/runtimes/node-js/node-js-versions
12. Restrições de colaboração e autoria dos commits: https://vercel.com/docs/deployments/troubleshoot-project-collaboration

O projeto usa `vercel.json` porque basta uma configuração estática curta para a demonstração. A Vercel também oferece configuração programática com `vercel.ts`. Valores, telas e planos podem mudar, por isso confiram as páginas oficiais antes de apresentar.

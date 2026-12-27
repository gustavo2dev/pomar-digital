# POMAR — Caderno de campo digital

Aplicação web estática e responsiva, pensada para celular e computador.

## O que funciona nesta versão
- Cadastro, edição e busca de plantas.
- Ficha individual com espécie, plantio, origem, setor, situação e observações.
- Histórico por planta: poda, floração, frutificação, colheita, irrigação, adubação, pulverização, enxertia, pragas, doenças e observações.
- Fotos de capa reduzidas no navegador.
- Resumo compacto para IA (ficha + até cinco registros recentes).
- Backup e restauração JSON.
- Integração opcional com Gemini por Cloudflare Worker, mantendo a chave fora do site.
- Dados guardados localmente no navegador (LocalStorage). Esta versão não sincroniza entre aparelhos.

## 1. Publicar no GitHub Pages
1. Extraia o ZIP.
2. Crie um repositório público no GitHub, por exemplo `pomar-digital`.
3. Envie o conteúdo desta pasta para a raiz do repositório. `index.html` deve ficar na raiz.
4. Abra **Settings → Pages**.
5. Em **Build and deployment**, selecione **Deploy from a branch**.
6. Selecione `main` e `/(root)` e salve.
7. Aguarde a publicação. O endereço será `https://SEU-USUARIO.github.io/pomar-digital/`.

## 2. Dados e fotos — leia antes de usar
- As fichas, eventos e fotos reduzidas ficam em `localStorage` do navegador.
- Limpar dados do navegador, trocar de navegador ou aparelho pode apagar ou tornar os dados inacessíveis.
- Esta versão não sincroniza celular e computador.
- Faça backup JSON regularmente e guarde-o em local seguro.
- A foto de capa é reduzida e gravada no registro da planta. O `localStorage` tem espaço limitado (varia por navegador); prefira poucas fotos comprimidas e mantenha backup.
- Não use navegação anônima para registros importantes.

## 3. Criar chave Gemini
1. Abra https://aistudio.google.com/apikey.
2. Crie uma chave no Google AI Studio.
3. Não cole a chave no `app.js`, `index.html`, GitHub ou campo de endereço do Worker.
4. Confira modelos e limites disponíveis no seu projeto no AI Studio. O uso gratuito tem limites e condições que podem mudar.

## 4. Publicar o proxy seguro no Cloudflare Workers
A chave fica no Worker, não no GitHub Pages. O Worker está configurado inicialmente para `gemini-3.8-flash`; confirme no AI Studio se o modelo e a cota gratuita estão disponíveis para seu projeto.
1. Crie conta em https://dash.cloudflare.com/ e acesse **Workers & Pages**.
2. Crie um Worker (ex.: `pomar-gemini`).
3. Copie o conteúdo de `worker/worker.js` e cole no editor do Worker.
4. Abra **Settings → Variables and Secrets** (ou **Bindings → Variables and Secrets**, conforme a interface).
5. Adicione uma variável do tipo **Secret** chamada `GEMINI_API_KEY` e cole a chave gerada no AI Studio. Salve.
6. Faça Deploy.
7. Copie o endereço HTTPS do Worker, por exemplo `https://pomar-gemini.seu-subdominio.workers.dev`.
8. No POMAR, abra **Configurações**, cole o endereço no campo **Endereço do Cloudflare Worker** e salve.
9. Clique em **Testar conexão**. Deve indicar que o Worker está alcançável.
10. Abra **Analisar com IA**, selecione uma planta, escreva a observação e envie uma foto opcional.

### Segurança adicional importante
Este Worker de demonstração aceita chamadas públicas e usa CORS aberto para facilitar a primeira configuração. Isso não torna a chave visível, mas alguém que descobrir o endereço poderá tentar consumir sua cota. Antes de uso público, configure controle de origem e limitação de requisições no Cloudflare (ou uma autenticação simples). Não publique o Worker como serviço aberto sem proteção se o endereço for divulgado amplamente.

## 5. Uso no celular
- Abra o endereço do GitHub Pages no Chrome.
- Menu ⋮ → **Adicionar à tela inicial** ou **Instalar app**, se disponível.
- Use o mesmo navegador para manter os dados locais.
- Para transferir registros a outro aparelho, faça backup JSON e restaure no outro navegador.

## Limitações desta primeira versão
- Calendário sazonal é um lembrete geral; ainda não é calendário agronômico validado por espécie/região.
- A análise por IA é auxiliar e não substitui diagnóstico profissional.
- A versão atual não tem sincronização em nuvem, autenticação ou armazenamento central de fotos.
- O manifesto está incluído; a instalação como aplicativo pode variar conforme navegador. Cache offline avançado não está configurado.

## Arquivos
- `index.html`: estrutura da aplicação.
- `styles.css`: aparência responsiva.
- `app.js`: funcionalidades e armazenamento local.
- `worker/worker.js`: proxy Gemini para Cloudflare Workers.

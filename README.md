# POMAR — Caderno de campo digital

Aplicação web estática e responsiva, preparada para GitHub Pages. Fichas, histórico, fotos, lembretes, análises e medições de chuva ficam no IndexedDB do navegador.

## Funcionalidades

- Cadastro, edição, busca, arquivamento/exclusão e ficha individual das plantas.
- Histórico por planta para plantio, floração, frutificação, colheita, poda, irrigação, adubação, pulverização, enxertia, pragas, doenças e observações.
- Galeria de fotos da planta; imagens são reduzidas no navegador.
- Painel de atividades e calendário sazonal genérico (não é recomendação agronômica).
- Assistente Gemini opcional via Cloudflare Worker; a chave fica no Worker.
- QR individual e impressão de etiquetas. A geração usa uma biblioteca CDN; a leitura usa `BarcodeDetector`, disponível em navegadores compatíveis.
- Calculadoras aritméticas/geometria, pluviômetro manual e relatórios baseados nos registros feitos.
- Lembretes locais com concluir/adiar/dispensar; o usuário pode pedir uma notificação pontual para lembretes vencidos. Não há notificações agendadas em segundo plano.
- Backup/restauração JSON, modo de campo, manifesto PWA e cache estático offline após a primeira visita.

## Itens do planejamento que ainda não estão incluídos

- Sincronização entre aparelhos, contas, perfis/permissões e armazenamento central.
- Notificações confiáveis em segundo plano, alertas climáticos automáticos e agendamento de tarefas no servidor.
- Calendário agrícola validado por espécie para Campo Largo, leitura visual com balão sobre a câmera, PDFs de etiqueta com tamanhos configuráveis.
- Relatórios avançados de produtividade/safras, custos, pragas e desenvolvimento; há somente resumos derivados dos registros já feitos.
- Comparação automática de fotos e sugestões de tratamento agronômico (o app não recomenda defensivos nem doses).

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (público ou privado conforme seu plano).
2. Envie **o conteúdo desta pasta** para a raiz do repositório. `index.html`, `app.js`, `styles.css`, `service-worker.js`, `manifest.webmanifest`, `assets/`, `worker/` e `.github/` devem manter essa estrutura.
3. Use a branch `Dev2` (ou altere o arquivo `.github/workflows/pages.yml` para a branch escolhida).
4. No repositório, abra **Settings → Pages** e em **Build and deployment → Source** selecione **GitHub Actions**.
5. Abra a aba **Actions** e aguarde o workflow **Publicar POMAR no GitHub Pages** terminar com sucesso.
6. Abra o endereço mostrado na execução. Para um repositório chamado `pomar-digital`, normalmente será `https://SEU-USUARIO.github.io/pomar-digital/`.
7. Cadastre uma planta e faça um backup de teste. A primeira visita deve ser feita online para instalar o cache offline.

Cada `push` para `Dev2` publica a versão atual automaticamente. O projeto não precisa de Node.js nem de etapa de compilação.

## Configurar a IA (opcional)

1. Crie uma chave no Google AI Studio: <https://aistudio.google.com/apikey>.
2. No Cloudflare, crie/publice um Worker usando `worker/worker.js` (ou publique `worker/` com Wrangler).
3. No Worker, adicione `GEMINI_API_KEY` como **Secret**.
4. Adicione a variável de texto `POMAR_ALLOWED_ORIGINS` com a origem exata do site, sem caminho. Exemplo: `https://SEU-USUARIO.github.io`. Para mais de um domínio, separe por vírgula.
5. Opcionalmente, configure `GEMINI_MODEL` com um modelo disponível para sua chave; o padrão do Worker é `gemini-2.5-flash`.
6. Faça deploy do Worker e copie o endereço HTTPS `*.workers.dev`.
7. No POMAR, abra **Configurações**, cole o endereço e salve. Use **Testar conexão**.

**Proteção da cota:** a chave não fica no site. A lista de origens controla CORS de navegadores, mas não autentica chamadas diretas feitas por scripts/servidores. Configure também uma regra de rate limiting no Cloudflare e monitore o uso/custos da API. Não publique um Worker sem limite de uso.

## Dados, privacidade e limitações

- IndexedDB guarda os dados somente no navegador e aparelho atuais. Não há conta, banco remoto nem sincronização entre celular e computador.
- Faça backups frequentes em **Backup e dados** e guarde cópias em local seguro. Importar substitui os dados atuais.
- Fotografias e análises ficam incluídas no arquivo de backup; ele pode ficar grande. Proteja o arquivo como informação privada.
- Clima regional de Campo Largo/PR usa Open-Meteo e requer internet; é uma estimativa regional, não uma medição no pomar.
- O QR codifica o endereço atual do GitHub Pages e o identificador da planta. Se mudar o domínio ou nome do repositório, reimprima as etiquetas. A leitura da câmera requer HTTPS, permissão e navegador com `BarcodeDetector`.
- As notificações são lembretes locais e não são garantidas com o aplicativo fechado. Para notificações confiáveis em segundo plano seria necessário um serviço/backend.
- O cache offline guarda os arquivos do aplicativo depois da primeira visita. Clima, IA e a biblioteca externa de QR ainda precisam de internet.
- A análise por IA é auxiliar e não substitui diagnóstico profissional. As calculadoras não recomendam insumos, tratamentos ou doses.

## Arquivos principais

- `index.html`, `styles.css`, `app.js`: interface e lógica.
- `service-worker.js`, `manifest.webmanifest`: instalação e cache estático.
- `.github/workflows/pages.yml`: publicação automática no GitHub Pages.
- `worker/worker.js`: proxy opcional para a Gemini API.

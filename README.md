# POMAR — Caderno de campo digital

Aplicação web estática e responsiva, preparada para GitHub Pages. Fichas, histórico, fotos, lembretes, análises e medições de chuva ficam no IndexedDB do navegador.

## Funcionalidades

- Cadastro, edição, busca, arquivamento/exclusão e ficha individual das plantas.
- Histórico por planta para plantio, floração, frutificação, colheita, poda, irrigação, adubação, pulverização, enxertia, pragas, doenças e observações.
- Galeria de fotos da planta; imagens compatíveis com o navegador são reduzidas no aparelho e salvas como JPEG.
- Painel de atividades e calendário sazonal genérico (não é recomendação agronômica).
- Assistente de IA opcional por API compatível com OpenAI; escolha o endereço, modelo e chave do provedor.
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
2. Envie os arquivos do aplicativo para a raiz do repositório. `index.html`, `app.js`, `styles.css`, `service-worker.js`, `manifest.webmanifest` e `assets/` devem ficar diretamente na raiz.
3. No repositório, abra **Settings → Pages**.
4. Em **Build and deployment → Source**, selecione **Deploy from a branch**.
5. Selecione a branch `Dev2` e a pasta `/(root)`, depois clique em **Save**.
6. Aguarde a publicação e abra `https://SEU-USUARIO.github.io/pomar-digital/`.
7. Cadastre uma planta e faça um backup de teste. A primeira visita deve ser feita online para instalar o cache offline.

Cada `push` para `Dev2` atualiza o site automaticamente. Como o aplicativo é estático, não precisa de GitHub Actions, Node.js nem etapa de compilação.

## Configurar um provedor de IA

1. Obtenha uma chave e o identificador exato do modelo no provedor de sua escolha.
2. Abra o POMAR e acesse **Configurações**.
3. Informe o endereço-base da API compatível com OpenAI e a chave. Use **Buscar modelos** para carregar os IDs aceitos pelo provedor, quando esse recurso estiver disponível; também é possível informar um ID manualmente.
4. Selecione o ID exato do modelo e clique em **Salvar e testar**. Para Gemini, o endereço-base padrão é `https://generativelanguage.googleapis.com/v1beta/openai`.

A chave e as preferências ficam no armazenamento local deste navegador. Elas não são enviadas ao GitHub nem incluídas no arquivo de backup. O provedor e o modelo ativos são identificados nas configurações. O provedor precisa oferecer uma API compatível com OpenAI, aceitar chamadas diretas do navegador (CORS) e suportar entrada de imagens para análise visual. Modelos e nomes variam por provedor; use o identificador exato fornecido por ele. Qualquer pessoa com acesso aos dados locais deste navegador pode examinar ou usar a chave. Restrinja a chave e configure limites de uso no painel do provedor.

## Dados, privacidade e limitações

- IndexedDB guarda os dados somente no navegador e aparelho atuais. Não há conta, banco remoto nem sincronização entre celular e computador.
- Faça backups frequentes em **Backup e dados** e guarde cópias em local seguro. Importar substitui os dados atuais.
- Fotografias e análises ficam incluídas no arquivo de backup; ele pode ficar grande. Proteja o arquivo como informação privada.
- A importação de fotos aceita formatos reconhecidos pelo navegador, incluindo HEIC/HEIF quando o aparelho oferece decodificação. Se um arquivo não abrir, exporte-o como JPG, PNG ou WEBP.
- Clima regional de Campo Largo/PR usa Open-Meteo e requer internet; é uma estimativa regional, não uma medição no pomar.
- O QR codifica o endereço atual do GitHub Pages e o identificador da planta. Se mudar o domínio ou nome do repositório, reimprima as etiquetas. A leitura da câmera requer HTTPS, permissão e navegador com `BarcodeDetector`.
- As notificações são lembretes locais e não são garantidas com o aplicativo fechado. Para notificações confiáveis em segundo plano seria necessário um serviço/backend.
- O cache offline guarda os arquivos do aplicativo depois da primeira visita. Clima, IA e a biblioteca externa de QR ainda precisam de internet.
- A análise por IA é auxiliar e não substitui diagnóstico profissional. As calculadoras não recomendam insumos, tratamentos ou doses.

## Arquivos principais

- `index.html`, `styles.css`, `app.js`: interface e lógica.
- `service-worker.js`, `manifest.webmanifest`: instalação e cache estático.

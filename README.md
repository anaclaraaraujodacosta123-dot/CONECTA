# CONECTA RH

Aplicação web demonstrativa para aproximar colaboradores e Recursos Humanos. O projeto foi criado com HTML, CSS e JavaScript puros, sem frameworks, instalação de pacotes ou dependências externas.

## Executar

1. Abra `index.html` em um navegador moderno.
2. Para uma experiência de desenvolvimento mais próxima de um site hospedado, sirva a pasta com qualquer servidor HTTP estático local já disponível. Não é necessário instalar nada.

## Funcionalidades disponíveis

- Página inicial com atalhos e calendário demonstrativo.
- Navegação entre início, assistente virtual, contracheques, solicitações, perguntas frequentes e painel do RH.
- Chatbot interativo com identificação por assunto, respostas com fonte demonstrativa, acesso contextual a áreas do portal e encaminhamento de casos individuais/incertos ao RH.
- Consulta de demonstrativos fictícios por competência, com explicações educativas para cada provento e desconto.
- Criação, acompanhamento e filtragem de protocolos; histórico cronológico de alterações e envio de informações adicionais.
- Painel RH demonstrativo com métricas de solicitações, dúvidas recorrentes, encaminhamentos e exportação agregada em CSV.
- Contagens de perguntas agregadas são armazenadas no navegador; o conteúdo completo das conversas não é salvo em relatórios.
- Busca de perguntas frequentes, filtros por assunto e atalhos de teclado `Ctrl+K`/`⌘K`.
- Layout adaptável para celular, tablet e desktop; navegação por teclado e suporte a movimento reduzido.

## Estrutura

```text
CONNECTA-RH/
├── index.html   # estrutura da interface e navegação
├── styles.css   # identidade visual e layout responsivo
├── app.js       # navegação, interações e estado local
├── data.js      # conteúdo e dados fictícios da demonstração
├── favicon.svg  # marca do portal
└── README.md    # instruções e limites desta versão
```

## Demonstração e limites

O perfil no canto superior direito permite alternar entre a experiência de colaborador e a visualização do RH. Os nomes, protocolos, datas, respostas, métricas e valores de folha desta versão são exemplos inventados. Solicitações, status, perfil e métricas agregadas ficam no `localStorage` do navegador. Limpar os dados do site apaga essas alterações locais.

Esta versão não oferece autenticação real, API, banco de dados compartilhado, controle de acesso de produção, chatbot com modelo de IA/RAG, nem conexão com folha, ponto, calendário corporativo, e-mail ou storage. O encaminhamento é demonstrativo e não envia mensagens a uma equipe real.

Antes de qualquer uso com informações reais, é necessário implementar e validar um backend, autenticação/autorização no servidor, persistência corporativa, integrações aprovadas, controles de segurança e privacidade/LGPD, auditoria, política de retenção e governança do conteúdo. Não coloque dados reais de colaboradores nesta demonstração.

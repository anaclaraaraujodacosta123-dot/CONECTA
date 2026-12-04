(function () {
  "use strict";

  const data = window.CONECTA_DATA;
  const storageKeys = {
    role: "conecta-rh-demo-role",
    requests: "conecta-rh-demo-requests",
    chatMetrics: "conecta-rh-demo-chat-metrics"
  };
  const pageTitles = {
    inicio: "Início",
    assistente: "Assistente virtual",
    contracheques: "Contracheques",
    solicitacoes: "Minhas solicitações",
    perguntas: "Perguntas frequentes",
    "painel-rh": "Painel do RH"
  };
  const iconPaths = {
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10Z"/>',
    chat: '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 4a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.4Z"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
    inbox: '<path d="M4 4h16v16H4z"/><path d="M4 13h4l2 3h4l2-3h4"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3m.1 4h.01"/>',
    chart: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-6 6"/>',
    support: '<path d="M4 14v-3a8 8 0 0 1 16 0v3"/><path d="M4 14h3v6H6a2 2 0 0 1-2-2v-4Zm16 0h-3v6h1a2 2 0 0 0 2-2v-4Z"/><path d="M17 20c-1 1-2.5 1-4 1"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
    chevron: '<path d="m7 10 5 5 5-5"/>',
    arrow: '<path d="M5 12h14m-7-7 7 7-7 7"/>',
    arrowUp: '<path d="M12 19V5m-7 7 7-7 7 7"/>',
    close: '<path d="m18 6-12 12M6 6l12 12"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    calendar: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5m-5 5V3"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4m0-4h.01"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    dots: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'
  };

  const state = {
    role: readStorage(storageKeys.role, "employee"),
    requests: readRequests(),
    chatMetrics: readChatMetrics(),
    chatMessages: [
      {
        role: "assistant",
        text: "Olá, Ana! Sou o assistente do CONECTA RH. Posso orientar você sobre folha, benefícios, jornada e solicitações. Como posso ajudar?",
        source: null
      }
    ],
    faqFilter: "",
    requestFilter: "Todas"
  };

  function readStorage(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (error) {
      console.warn("Armazenamento local indisponível:", error);
      return fallback;
    }
  }

  function readRequests() {
    try {
      const saved = localStorage.getItem(storageKeys.requests);
      return (saved ? JSON.parse(saved) : data.sampleRequests).map(normalizeRequest);
    } catch (error) {
      console.warn("Não foi possível carregar as solicitações demonstrativas:", error);
      return data.sampleRequests.map(normalizeRequest);
    }
  }

  function normalizeRequest(request) {
    if (Array.isArray(request.updates)) return request;
    return {
      ...request,
      updates: [{
        status: request.status,
        date: request.updatedAt || request.createdAt,
        note: request.status === "Concluída" ? "Solicitação concluída no ambiente demonstrativo." : "Status atualizado no ambiente demonstrativo.",
        by: request.assignee || "Equipe de RH"
      }, {
        status: "Em análise",
        date: request.createdAt,
        note: "Protocolo criado no ambiente demonstrativo.",
        by: "Sistema"
      }]
    };
  }

  function readChatMetrics() {
    try {
      const saved = localStorage.getItem(storageKeys.chatMetrics);
      return saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(data.sampleChatMetrics));
    } catch (error) {
      console.warn("Não foi possível carregar as métricas demonstrativas:", error);
      return JSON.parse(JSON.stringify(data.sampleChatMetrics));
    }
  }

  function persist(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      showToast("Não foi possível salvar neste navegador. Verifique as permissões de armazenamento.", "error");
      console.error("Falha ao salvar dados demonstrativos:", error);
    }
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  }

  function icon(name, className) {
    return `<svg class="${className || ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.info}</svg>`;
  }

  function money(value) {
    return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
  }

  function sumRubrics(items) {
    return items.reduce((total, item) => total + item.amount, 0);
  }

  function formatDate(value) {
    return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(value));
  }

  function greeting(name) {
    const hour = new Date().getHours();
    const salutation = hour < 12 ? "Bom dia" : hour < 18 ? "Boa tarde" : "Boa noite";
    return `${salutation}, ${name}`;
  }

  function getCurrentPage() {
    const page = window.location.hash.replace("#", "");
    return pageTitles[page] ? page : "inicio";
  }

  function navigate(page) {
    if (page === "painel-rh" && state.role !== "admin") {
      showToast("O painel é destinado à equipe de RH. Experimente a visualização de demonstração no seu perfil.", "info");
      return;
    }
    window.location.hash = page;
    closeSidebar();
  }

  function setRole(role) {
    state.role = role === "admin" ? "admin" : "employee";
    persist(storageKeys.role, state.role);
    closeProfileMenu();
    render();
    showToast(state.role === "admin" ? "Visualização da equipe de RH ativada." : "Visualização do colaborador ativada.", "success");
  }

  function showToast(message, type) {
    const region = document.getElementById("toast-region");
    const toast = document.createElement("div");
    toast.className = `toast toast-${type || "success"}`;
    toast.innerHTML = `${icon(type === "error" ? "info" : "check")}<span>${escapeHtml(message)}</span>`;
    region.appendChild(toast);
    window.setTimeout(() => {
      toast.classList.add("toast-leaving");
      window.setTimeout(() => toast.remove(), 220);
    }, 3500);
  }

  function setPageContent(markup) {
    document.getElementById("page-content").innerHTML = markup;
  }

  function render() {
    const page = getCurrentPage();
    document.getElementById("breadcrumb-current").textContent = pageTitles[page];
    document.getElementById("profile-name").textContent = state.role === "admin" ? "Mariana Costa" : "Ana Martins";
    document.getElementById("profile-role").textContent = state.role === "admin" ? "Equipe de Recursos Humanos" : "Colaboradora";
    document.getElementById("profile-avatar").textContent = state.role === "admin" ? "MC" : "AM";
    document.getElementById("sidebar-request-count").textContent = state.requests.filter((item) => item.status !== "Concluída").length;
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.classList.toggle("active", link.dataset.route === page);
      link.classList.toggle("nav-link-disabled", link.dataset.route === "painel-rh" && state.role !== "admin");
      link.setAttribute("aria-current", link.dataset.route === page ? "page" : "false");
    });

    const pages = {
      inicio: renderHome,
      assistente: renderChat,
      contracheques: renderPayslips,
      solicitacoes: renderRequests,
      perguntas: renderFaqs,
      "painel-rh": renderAdmin
    };
    pages[page]();
    document.querySelectorAll("[data-icon]").forEach((element) => {
      const name = element.dataset.icon;
      if (iconPaths[name]) element.innerHTML = icon(name);
    });
  }

  function renderDemoNotice() {
    return `<div class="demo-notice">${icon("info")}<span><strong>Ambiente demonstrativo.</strong> Pessoas, solicitações, datas e valores são fictícios e ficam salvos apenas neste navegador. Não há conexão com sistemas da empresa.</span><button type="button" class="notice-dismiss" aria-label="Fechar aviso" data-action="dismiss-notice">${icon("close")}</button></div>`;
  }

  function renderHome() {
    const activeRequests = state.requests.filter((item) => item.status !== "Concluída").length;
    const firstName = state.role === "admin" ? "Mariana" : "Ana";
    const nextEvent = data.calendar[0];
    setPageContent(`
      ${renderDemoNotice()}
      <section class="welcome-row">
        <div><div class="eyebrow"><span class="eyebrow-line"></span> SEU ESPAÇO DO COLABORADOR</div><h1>${greeting(firstName)} <span class="wave" aria-hidden="true">☀</span></h1><p class="welcome-subtitle">Informações e atendimento de RH, com mais clareza e em um só lugar.</p></div>
        <button class="button button-primary" type="button" data-route="assistente">${icon("chat")} Conversar com o assistente</button>
      </section>
      <section class="hero-panel">
        <div class="hero-copy"><span class="hero-kicker">CONECTA RH <span class="hero-kicker-dot"></span> PERTO DE VOCÊ</span><h2>O que você precisa<br />resolver hoje?</h2><p>Encontre orientações rápidas ou fale com a nossa equipe. Estamos aqui para facilitar seu dia.</p><div class="hero-actions"><button class="button button-white" type="button" data-route="assistente">Perguntar ao assistente ${icon("arrow")}</button><button class="button button-hero-link" type="button" data-route="solicitacoes">Acompanhar solicitação</button></div></div>
        <div class="hero-art" aria-hidden="true"><div class="hero-orbit orbit-one"></div><div class="hero-orbit orbit-two"></div><div class="hero-orbit orbit-three"></div><div class="hero-orbit-center"><span class="hero-art-mark">${icon("chat")}</span><span class="hero-orbit-node node-one">${icon("file")}</span><span class="hero-orbit-node node-two">${icon("help")}</span><span class="hero-orbit-node node-three">${icon("inbox")}</span></div><div class="hero-floating-card"><span class="floating-icon">${icon("check")}</span><span><strong>Conte com a gente</strong><small>Atendimento mais simples</small></span></div></div>
      </section>
      <section class="section-block">
        <div class="section-heading"><div><span class="section-eyebrow">ATALHOS</span><h2>Acesso rápido</h2><p>Os serviços mais usados, a poucos cliques de distância.</p></div><a class="inline-link" href="#perguntas" data-route="perguntas">Ver todas as dúvidas ${icon("arrow")}</a></div>
        <div class="service-grid">
          <button class="service-card" type="button" data-route="contracheques"><span class="service-icon icon-blue">${icon("file")}</span><span class="service-card-copy"><strong>Contracheques</strong><small>Consulte seus demonstrativos</small></span><span class="service-arrow">${icon("arrow")}</span></button>
          <button class="service-card" type="button" data-route="assistente"><span class="service-icon icon-teal">${icon("chat")}</span><span class="service-card-copy"><strong>Assistente virtual</strong><small>Tire dúvidas a qualquer hora</small></span><span class="service-arrow">${icon("arrow")}</span></button>
          <button class="service-card" type="button" data-route="solicitacoes"><span class="service-icon icon-violet">${icon("inbox")}</span><span class="service-card-copy"><strong>Solicitações</strong><small>Acompanhe seus protocolos</small></span><span class="service-count">${activeRequests}</span></button>
          <button class="service-card" type="button" data-route="perguntas"><span class="service-icon icon-amber">${icon("help")}</span><span class="service-card-copy"><strong>Perguntas frequentes</strong><small>Encontre respostas rápidas</small></span><span class="service-arrow">${icon("arrow")}</span></button>
        </div>
      </section>
      <section class="home-bottom-grid">
        <div class="surface-card upcoming-card"><div class="surface-heading"><div><span class="section-eyebrow">FIQUE POR DENTRO</span><h2>Próximas datas</h2></div><span class="heading-icon">${icon("calendar")}</span></div><div class="event-list">${data.calendar.map((event) => `<div class="event-row"><span class="event-date"><strong>${event.day}</strong><small>${event.month}</small></span><span class="event-copy"><strong>${escapeHtml(event.title)}</strong><small>${escapeHtml(event.description)}</small></span><span class="event-type event-type-${event.type}">${event.type === "payment" ? "Pagamento" : event.type === "benefit" ? "Benefício" : "Prazo"}</span></div>`).join("")}</div><div class="calendar-note">${icon("info")} Calendário demonstrativo. Confirme as datas nos comunicados oficiais.</div></div>
        <div class="surface-card support-card"><div class="support-decoration support-decoration-one"></div><div class="support-decoration support-decoration-two"></div><div class="support-card-content"><span class="support-badge">${icon("support")} ATENDIMENTO HUMANO</span><h2>Às vezes, conversar faz toda a diferença.</h2><p>Se sua dúvida precisa de atenção individual, nossa equipe de RH está pronta para ajudar.</p><button class="button button-dark" type="button" data-action="contact-rh">Abrir uma solicitação ${icon("arrow")}</button><small>Seu atendimento fica registrado com protocolo.</small></div></div>
      </section>
      <div class="home-footnote">${icon("shield")} Seus dados pessoais devem ser tratados com cuidado. Esta versão utiliza apenas dados fictícios demonstrativos.</div>
    `);
  }

  function renderChat() {
    setPageContent(`
      ${renderDemoNotice()}
      <section class="page-heading"><div><span class="section-eyebrow">ATENDIMENTO INTELIGENTE</span><h1>Assistente virtual</h1><p>Respostas para dúvidas do dia a dia. Se precisar, encaminhamos você para o RH.</p></div><span class="assistant-availability"><span class="status-dot"></span> Disponível agora</span></section>
      <div class="chat-layout">
        <section class="chat-window surface-card" aria-label="Conversa com o assistente">
          <div class="chat-header"><div class="chat-assistant-avatar">${icon("chat")}<i class="avatar-online"></i></div><div><strong>Assistente CONECTA</strong><small><span class="status-dot"></span> Assistente virtual • Demonstração</small></div><button class="icon-button chat-more" type="button" data-action="chat-info" aria-label="Informações do assistente">${icon("dots")}</button></div>
          <div class="chat-messages" id="chat-messages" aria-live="polite">${state.chatMessages.map(renderMessage).join("")}</div>
          <div class="quick-questions"><span>SUGESTÕES</span><div>${["Como vejo meu contracheque?", "Tenho uma dúvida sobre descontos", "Como acompanho uma solicitação?"].map((item) => `<button type="button" class="quick-question" data-chat-prompt="${escapeHtml(item)}">${escapeHtml(item)}</button>`).join("")}</div></div>
          <form class="chat-compose" id="chat-form"><label class="sr-only" for="chat-input">Digite sua dúvida</label><input id="chat-input" name="message" maxlength="500" placeholder="Escreva sua pergunta aqui..." autocomplete="off" required /><button class="send-button" type="submit" aria-label="Enviar mensagem">${icon("send")}</button></form>
          <p class="chat-disclaimer">${icon("shield")} Não compartilhe dados sensíveis. Respostas demonstrativas não substituem a orientação oficial do RH.</p>
        </section>
        <aside class="chat-side">
          <div class="surface-card chat-topics"><div class="surface-heading"><div><span class="section-eyebrow">POSSO AJUDAR COM</span><h2>Assuntos populares</h2></div></div><button type="button" class="topic-link" data-chat-prompt="Como vejo meu contracheque?"><span class="topic-icon icon-blue">${icon("file")}</span><span><strong>Folha de pagamento</strong><small>Contracheque, descontos e rubricas</small></span>${icon("arrow")}</button><button type="button" class="topic-link" data-chat-prompt="Quais são as regras dos benefícios?"><span class="topic-icon icon-teal">${icon("support")}</span><span><strong>Benefícios</strong><small>Vales, elegibilidade e prazos</small></span>${icon("arrow")}</button><button type="button" class="topic-link" data-chat-prompt="Como verifico horas extras e ponto?"><span class="topic-icon icon-violet">${icon("clock")}</span><span><strong>Jornada e ponto</strong><small>Horas extras, faltas e atrasos</small></span>${icon("arrow")}</button><button type="button" class="topic-link" data-chat-prompt="Como acompanho uma solicitação?"><span class="topic-icon icon-amber">${icon("inbox")}</span><span><strong>Solicitações</strong><small>Protocolos e atendimento</small></span>${icon("arrow")}</button></div>
          <div class="human-help-card"><span class="human-help-icon">${icon("support")}</span><div><strong>Prefere falar com uma pessoa?</strong><p>Registre uma solicitação para a equipe de RH.</p><button class="text-button" type="button" data-action="contact-rh">Falar com o RH ${icon("arrow")}</button></div></div>
          <div class="source-note">${icon("info")} <span>Na versão integrada, respostas automáticas devem usar conteúdos aprovados pelo RH e indicar suas fontes.</span></div>
        </aside>
      </div>
    `);
    scrollChatToBottom();
  }

  function renderMessage(message) {
    const user = message.role === "user";
    const action = message.action
      ? `<button type="button" class="text-button message-action" data-action="${message.escalation ? "escalate-chat" : "contact-rh"}"${message.category ? ` data-category="${escapeHtml(message.category)}"` : ""}${message.prefill ? ` data-prefill="${escapeHtml(message.prefill)}"` : ""}>${escapeHtml(message.action)} ${icon("arrow")}</button>`
      : "";
    const route = message.route
      ? `<button type="button" class="text-button message-route" data-route="${escapeHtml(message.route)}">Abrir ${escapeHtml(message.routeLabel || "área relacionada")} ${icon("arrow")}</button>`
      : "";
    return `<div class="message-row ${user ? "message-user" : "message-assistant"}">${user ? "" : `<span class="message-avatar">${icon("chat")}</span>`}<div class="message-content"><div class="message-bubble">${escapeHtml(message.text).replace(/\n/g, "<br>")}</div>${message.source ? `<span class="message-source">${icon("file")} Fonte demonstrativa: ${escapeHtml(message.source)}</span>` : ""}${route}${action}<time>${escapeHtml(message.time || "Agora")}</time></div></div>`;
  }

  function normalize(value) {
    return String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  function findFaq(question) {
    const normalized = normalize(question);
    let best = null;
    let bestScore = 0;
    data.faqs.forEach((faq) => {
      const score = faq.terms.reduce((total, term) => {
        const normalizedTerm = normalize(term);
        return total + (normalized.includes(normalizedTerm) ? Math.max(1, normalizedTerm.split(" ").length) : 0);
      }, 0);
      if (score > bestScore) {
        bestScore = score;
        best = faq;
      }
    });
    return bestScore >= 1 ? best : null;
  }

  function getEscalationCategory(question) {
    const text = normalize(question);
    if (/\b(beneficio|vale|alimentacao|transporte)\b/.test(text) && /\b(nao caiu|nao recebi|nao creditou|errado|indevido|divergencia|contestar|reclamar|menor|diferente|faltou)\b/.test(text)) {
      return "Benefícios";
    }
    if (/\b(ponto|marcacao|jornada|hora extra|horas extras|frequencia)\b/.test(text) && /\b(errado|incorreta|incorreto|indevida|divergencia|contestar|nao pag\w*|nao recebeu|menor|diferente|faltou)\b/.test(text)) {
      return "Jornada";
    }
    if (/\b(nao recebi|recebi a menos|nao caiu|caiu a menos|pagamento nao|salario nao|salario(?:\s+\w+){0,3}\s+(?:errado|incorreto|diferente|menor)|pagamento(?:\s+\w+){0,3}\s+(?:errado|incorreto|diferente|menor)|valor (?:errado|incorreto|menor)|veio errado|veio menor|veio diferente|divergencia|contestar|contestacao|desconto indevido|desconto a mais|nao reconheco|nao reconheci|faltou valor|cobranca indevida|quero reclamar|quero abrir um chamado|abrir protocolo)\b/.test(text)) {
      return "Folha de pagamento";
    }
    if (/\b(beneficio|vale|alimentacao|transporte)\b/.test(text) && /\b(nao caiu|nao recebi|nao creditou|errado|indevido)\b/.test(text)) {
      return "Benefícios";
    }
    if (/\b(ponto errado|marcacao incorreta|marcacao errada|falta indevida|horas extras nao|hora extra nao|atraso indevido)\b/.test(text)) {
      return "Jornada";
    }
    if (/\b(falar com (?:o )?rh|falar com (?:uma )?pessoa|atendente|atendimento humano|preciso de uma pessoa|urgente|assedio)\b/.test(text)) {
      return "Atendimento";
    }
    return null;
  }

  function recordChatMetric(intent, outcome) {
    state.chatMetrics.totalQuestions += 1;
    state.chatMetrics.byIntent[intent] = (state.chatMetrics.byIntent[intent] || 0) + 1;

    if (outcome === "escalated" || outcome === "unanswered") {
      state.chatMetrics.escalations += 1;
    }

    if (outcome === "unanswered") {
      state.chatMetrics.unanswered += 1;
    }

    persist(storageKeys.chatMetrics, JSON.stringify(state.chatMetrics));
  }

  function calculate13thSalary(question) {
    const text = normalize(question);

    const salaryMatch = text.match(/r\$\s*([\d.]+(?:,\d{1,2})?)/i);
    const monthsMatch = text.match(/(\d{1,2})\s*mes(?:es)?/i);

    if (!salaryMatch || !monthsMatch) return null;

    const salary = Number(
      salaryMatch[1].replace(/\./g, "").replace(",", ".")
    );

    const months = Number(monthsMatch[1]);

    if (!Number.isFinite(salary) || salary <= 0 || months < 1 || months > 12) {
      return null;
    }

    const amount = Math.round((salary / 12 * months) * 100) / 100;

    return {
      role: "assistant",
      text:
        `Fiz uma simulação do seu décimo terceiro!\n\n` +
        `Remuneração informada: ${money(salary)}\n` +
        `Meses considerados: ${months}\n` +
        `Valor bruto estimado: ${money(amount)}\n\n` +
        `Esse é um cálculo proporcional antes dos descontos. O resultado real depende da remuneração considerada, dos meses que contam para o cálculo e das regras aplicáveis. Esta simulação não consulta a folha da empresa.`,
      source: "Simulação demonstrativa de décimo terceiro",
      intent: "decimo-terceiro",
      route: "contracheques",
      routeLabel: "contracheques"
    };
  }

  function answerQuestion(question) {
    const escalationCategory = getEscalationCategory(question);

    if (escalationCategory) {
      return {
        role: "assistant",
        text: "Entendi. Essa situação precisa de uma conferência individual do RH; não vou presumir a causa nem afirmar que há um erro. Você pode registrar o relato abaixo e acompanhar a atualização por protocolo. Os dados enviados nesta demonstração ficam apenas neste navegador.",
        source: null,
        action: "Registrar solicitação para o RH",
        escalation: true,
        category: escalationCategory,
        intent: (findFaq(question) || {}).id || "outros",
        prefill: `Relato encaminhado pelo assistente: ${question}\n\nSolicito análise e orientação da equipe responsável.`
      };
    }

    const text = normalize(question);

    const asks13thCalculation =
      /\b(calcular|calculo|simular|simulacao|quanto vou receber|quanto recebo|valor do)\b/.test(text) &&
      /\b(decimo terceiro|13 salario|13º|gratificacao natalina)\b/.test(text);

    if (asks13thCalculation) {
      const calculation = calculate13thSalary(question);

      if (calculation) return calculation;

      return {
        role: "assistant",
        text: "Posso simular seu décimo terceiro! Para isso, preciso que você informe a remuneração mensal e quantos meses foram considerados no ano. Exemplo: salário de R$ 1.500,00 e 8 meses trabalhados.",
        source: "Simulação demonstrativa de décimo terceiro",
        intent: "decimo-terceiro"
      };
    }

    const asksPaymentDate =
      /\b(quando|que dia|qual dia|em que dia)\b/.test(text) &&
      /\b(pagamento|salario|deposito|credito)\b/.test(text);

    const asksPersonalAmount =
      /\b(quanto (?:eu )?(?:recebo|recebi|vou receber)|meu salario|meu pagamento (?:esta|veio|foi)|meus descontos|valor liquido)\b/.test(text);

    const faq = asksPaymentDate
      ? data.faqs.find((item) => item.id === "pagamento")
      : findFaq(question) || (
          asksPersonalAmount
            ? data.faqs.find((item) => item.id === "contracheque")
            : null
        );

    if (!faq) {
      return {
        role: "assistant",
        text: "Não encontrei uma orientação segura para essa pergunta na base demonstrativa. Posso ajudar a registrar sua dúvida para o RH. Não compartilhe CPF, dados bancários ou informações de saúde no chat.",
        source: null,
        action: "Abrir solicitação para o RH",
        escalation: true,
        unanswered: true,
        category: "Atendimento",
        intent: "outros",
        prefill: `Dúvida sem resposta na base demonstrativa: ${question}`
      };
    }

    const personalPayQuestion =
      !asksPaymentDate &&
      (
        asksPersonalAmount ||
        faq.id === "descontos" &&
        /\b(meu|minha|quanto|valor|recebi|receber|descontaram|descontado)\b/.test(text)
      );

    return {
      role: "assistant",
      text: personalPayQuestion
        ? `${faq.answer}\n\nNão consulto dados pessoais da folha nesta demonstração. Para ver um exemplo fictício de valores e rubricas, acesse o demonstrativo; se houver divergência, posso encaminhar ao RH para conferência.`
        : faq.answer,
      source: faq.source,
      intent: faq.id,
      route: personalPayQuestion ? "contracheques" : faq.route,
      routeLabel: personalPayQuestion
        ? "contracheque demonstrativo"
        : faq.route === "contracheques"
          ? "contracheques"
          : faq.route === "solicitacoes"
            ? "solicitações"
            : faq.route === "inicio"
              ? "calendário demonstrativo"
              : ""
    };
  }

  function sendChatMessage(question) {
    const text = String(question || "").trim();
    if (!text) return;

    state.chatMessages.push({ role: "user", text });
    const response = answerQuestion(text);
    state.chatMessages.push(response);
    recordChatMetric(
      response.intent || "outros",
      response.unanswered ? "unanswered" : response.escalation ? "escalated" : "answered"
    );
    renderChat();
  }

  function scrollChatToBottom() {
    const messages = document.getElementById("chat-messages");
    if (messages) messages.scrollTop = messages.scrollHeight;
  }

  function renderPayslips() {
    const latest = data.payslips[0];
    const latestDeductions = sumRubrics(latest.deductions);
    setPageContent(`
      ${renderDemoNotice()}
      <section class="page-heading"><div><span class="section-eyebrow">SEUS DOCUMENTOS</span><h1>Contracheques</h1><p>Consulte seus demonstrativos e entenda os principais itens da remuneração.</p></div><span class="secure-label">${icon("shield")} Acesso demonstrativo</span></section>
      <div class="payroll-warning">${icon("info")}<span><strong>Valores fictícios para demonstração.</strong> Este portal não está conectado à folha de pagamento da empresa. Em produção, os documentos devem vir de uma integração autenticada e autorizada.</span></div>
      <section class="payslip-overview surface-card"><div class="payslip-overview-copy"><span class="section-eyebrow">DEMONSTRATIVO MAIS RECENTE</span><h2>${latest.period}</h2><p>Exemplo ilustrativo • Colaboradora demonstrativa</p><div class="net-pay-label">Valor líquido demonstrativo</div><div class="net-pay">${money(latest.net)}</div><div class="payslip-mini-summary"><span>Proventos <strong>${money(latest.gross)}</strong></span><i></i><span>Descontos <strong>${money(latestDeductions)}</strong></span></div><button type="button" class="button button-primary" data-payslip="${latest.id}">${icon("file")} Ver detalhes e rubricas</button></div><div class="payslip-overview-art"><div class="pay-doc">${icon("file")}<span>COMPROVANTE</span><strong>DE PAGAMENTO</strong><small>DEMONSTRAÇÃO</small><div class="pay-doc-lines"><i></i><i></i><i></i></div><b>${money(latest.net)}</b></div><span class="pay-art-check">${icon("check")}</span></div></section>
      <section class="section-block payslip-history"><div class="section-heading"><div><span class="section-eyebrow">HISTÓRICO</span><h2>Demonstrativos anteriores</h2><p>Escolha uma competência para consultar cada provento e desconto.</p></div></div><div class="table-wrap surface-card"><table><thead><tr><th>COMPETÊNCIA</th><th>PROVENTOS</th><th>DESCONTOS</th><th>VALOR LÍQUIDO</th><th>STATUS</th><th></th></tr></thead><tbody>${data.payslips.map((slip) => `<tr><td><span class="table-primary">${escapeHtml(slip.period)}</span><small class="table-secondary">Competência demonstrativa</small></td><td>${money(slip.gross)}</td><td>${money(sumRubrics(slip.deductions))}</td><td><strong>${money(slip.net)}</strong></td><td><span class="status-pill status-completed"><i></i> Disponível</span></td><td><button class="icon-button table-action" type="button" data-payslip="${slip.id}" aria-label="Visualizar ${escapeHtml(slip.period)}">${icon("arrow")}</button></td></tr>`).join("")}</tbody></table></div></section>
      <section class="payroll-faq-strip"><div class="payroll-faq-icon">${icon("help")}</div><div><strong>Quer entender uma rubrica ou desconto?</strong><p>O assistente pode explicar orientações gerais. Para conferir um lançamento individual, fale com o RH.</p></div><button class="button button-secondary" type="button" data-route="assistente">Tirar uma dúvida ${icon("arrow")}</button></section>
    `);
  }

  function renderStatus(status) {
    const normalized = normalize(status).replace(/\s+/g, "-");
    return `<span class="status-pill status-${normalized}"><i></i>${escapeHtml(status)}</span>`;
  }

  function renderRequests() {
    const filters = ["Todas", "Em análise", "Aguardando colaborador", "Concluída"];
    const visible = state.requests.filter((item) => state.requestFilter === "Todas" || item.status === state.requestFilter);
    setPageContent(`
      ${renderDemoNotice()}
      <section class="page-heading"><div><span class="section-eyebrow">ACOMPANHAMENTO</span><h1>Minhas solicitações</h1><p>Acompanhe seus atendimentos e veja as atualizações da equipe de RH.</p></div><button class="button button-primary" type="button" data-action="new-request">${icon("plus")} Nova solicitação</button></section>
      <div class="request-summary-row"><div class="request-summary-card"><span class="summary-icon icon-blue">${icon("inbox")}</span><span><small>Protocolos ativos</small><strong>${state.requests.filter((item) => item.status !== "Concluída").length}</strong></span></div><div class="request-summary-card"><span class="summary-icon icon-teal">${icon("clock")}</span><span><small>Aguardando retorno</small><strong>${state.requests.filter((item) => item.status === "Em análise").length}</strong></span></div><div class="request-summary-card"><span class="summary-icon icon-violet">${icon("check")}</span><span><small>Concluídas</small><strong>${state.requests.filter((item) => item.status === "Concluída").length}</strong></span></div></div>
      <section class="surface-card requests-panel"><div class="request-panel-heading"><div><h2>Histórico de atendimentos</h2><p>Seus protocolos e atualizações recentes.</p></div><div class="request-filters" role="group" aria-label="Filtrar solicitações">${filters.map((filter) => `<button type="button" class="${state.requestFilter === filter ? "selected" : ""}" data-request-filter="${escapeHtml(filter)}">${filter === "Todas" ? `Todas <span>${state.requests.length}</span>` : filter}</button>`).join("")}</div></div>
        ${visible.length ? `<div class="request-list">${visible.map((request) => `<article class="request-row"><span class="request-category-icon ${request.category === "Benefícios" ? "icon-teal" : request.category === "Jornada" ? "icon-violet" : "icon-blue"}">${icon(request.category === "Benefícios" ? "support" : request.category === "Jornada" ? "clock" : "file")}</span><div class="request-main"><div class="request-title-line"><h3>${escapeHtml(request.subject)}</h3>${renderStatus(request.status)}</div><p>${escapeHtml(request.category)} <span>•</span> Protocolo ${escapeHtml(request.protocol)}</p><span class="request-preview">${escapeHtml(request.description)}</span></div><div class="request-meta"><span>Atualizado ${formatDate(request.updatedAt)}</span><button type="button" class="inline-link request-detail-button" data-request-detail="${escapeHtml(request.id)}">Ver detalhes ${icon("arrow")}</button></div></article>`).join("")}</div>` : `<div class="empty-state">${icon("inbox")}<strong>Nenhuma solicitação neste filtro</strong><p>Escolha outro filtro ou abra uma nova solicitação.</p><button class="button button-secondary" type="button" data-action="new-request">Nova solicitação</button></div>`}
      </section><div class="request-help-note">${icon("info")} Não inclua dados bancários, documentos pessoais ou informações de saúde que não sejam necessários ao atendimento.</div>
    `);
  }

  function renderFaqs() {
    const query = normalize(state.faqFilter);
    const faqs = data.faqs.filter((faq) => !query || normalize(`${faq.question} ${faq.answer} ${faq.category}`).includes(query));
    setPageContent(`
      ${renderDemoNotice()}
      <section class="faq-hero"><span class="section-eyebrow">CENTRAL DE AJUDA</span><h1>Como podemos ajudar?</h1><p>Encontre orientações rápidas para as dúvidas mais comuns do dia a dia.</p><label class="faq-search">${icon("search")}<input type="search" id="faq-search" value="${escapeHtml(state.faqFilter)}" placeholder="Busque por assunto, benefício, pagamento..." /><kbd>⌘ K</kbd></label><div class="faq-categories"><span>ASSUNTOS POPULARES</span>${["Folha de pagamento", "Benefícios", "Jornada", "Atendimento"].map((category) => `<button type="button" data-faq-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`).join("")}</div></section>
      <section class="faq-results"><div class="faq-results-heading"><div><span class="section-eyebrow">RESPOSTAS RÁPIDAS</span><h2>Perguntas frequentes</h2></div><span>${faqs.length} ${faqs.length === 1 ? "resposta" : "respostas"}</span></div>
        ${faqs.length ? `<div class="faq-list">${faqs.map((faq, index) => `<details class="faq-item" ${index === 0 && query ? "open" : ""}><summary><span class="faq-number">${String(index + 1).padStart(2, "0")}</span><span class="faq-question-copy"><strong>${escapeHtml(faq.question)}</strong><small>${escapeHtml(faq.category)}</small></span><span class="faq-toggle">${icon("plus")}</span></summary><div class="faq-answer"><p>${escapeHtml(faq.answer)}</p><span class="faq-source">${icon("file")} Orientação demonstrativa: ${escapeHtml(faq.source)}</span><button type="button" class="text-button" data-chat-prompt="${escapeHtml(faq.question)}">Perguntar ao assistente ${icon("arrow")}</button></div></details>`).join("")}</div>` : `<div class="empty-state">${icon("search")}<strong>Nenhuma resposta encontrada</strong><p>Tente outras palavras ou pergunte ao assistente.</p><button type="button" class="button button-secondary" data-route="assistente">Conversar com o assistente</button></div>`}
      </section><section class="faq-contact"><div class="faq-contact-mark">${icon("support")}</div><div><strong>Não encontrou o que procurava?</strong><p>Nossa equipe pode orientar você em uma situação específica.</p></div><button class="button button-primary" type="button" data-action="contact-rh">Falar com o RH ${icon("arrow")}</button></section>
    `);
  }

  function renderAdmin() {
    if (state.role !== "admin") {
      setPageContent(`<div class="access-denied surface-card">${icon("shield")}<h1>Acesso restrito</h1><p>O painel é destinado à equipe de Recursos Humanos. Use a demonstração de perfil no topo para visualizar a experiência administrativa.</p><button type="button" class="button button-primary" data-role="admin">Visualizar painel do RH</button></div>`);
      return;
    }
    const active = state.requests.filter((item) => item.status !== "Concluída").length;
    const pending = state.requests.filter((item) => item.status === "Em análise").length;
    const solved = state.requests.filter((item) => item.status === "Concluída").length;
    const categoryCounts = ["Folha de pagamento", "Benefícios", "Jornada", "Documentos", "Atendimento", "Outro assunto"].map((category) => ({ category, count: state.requests.filter((request) => request.category === category).length }));
    const maxCategory = Math.max(1, ...categoryCounts.map((item) => item.count));
    const totalQuestions = state.chatMetrics.totalQuestions || 0;
    const handoffRate = totalQuestions ? Math.round((state.chatMetrics.escalations / totalQuestions) * 100) : 0;
    const automatedRate = totalQuestions ? Math.max(0, 100 - handoffRate) : 0;
    const topQuestions = data.faqs
      .map((faq) => ({ faq, count: state.chatMetrics.byIntent[faq.id] || 0 }))
      .sort((first, second) => second.count - first.count)
      .slice(0, 5);
    const maxQuestionCount = Math.max(1, ...topQuestions.map((item) => item.count));
    setPageContent(`
      ${renderDemoNotice()}
      <section class="page-heading admin-heading"><div><span class="section-eyebrow">VISÃO OPERACIONAL</span><h1>Painel do RH</h1><p>Acompanhe atendimentos e identifique temas que merecem atenção.</p></div><span class="admin-profile-label">${icon("shield")} Acesso demonstrativo de RH</span></section>
      <div class="admin-kpi-grid"><div class="admin-kpi"><span class="kpi-icon icon-blue">${icon("inbox")}</span><span class="kpi-label">Solicitações ativas</span><strong>${active}</strong><small><span class="kpi-neutral">No ambiente demonstrativo</span></small></div><div class="admin-kpi"><span class="kpi-icon icon-amber">${icon("clock")}</span><span class="kpi-label">Em análise</span><strong>${pending}</strong><small><span class="kpi-neutral">Aguardando equipe</span></small></div><div class="admin-kpi"><span class="kpi-icon icon-teal">${icon("check")}</span><span class="kpi-label">Concluídas</span><strong>${solved}</strong><small><span class="kpi-neutral">Solicitações demonstrativas</span></small></div><div class="admin-kpi"><span class="kpi-icon icon-violet">${icon("chat")}</span><span class="kpi-label">Dúvidas registradas</span><strong>${totalQuestions}</strong><small><span class="kpi-neutral">Contagem agregada local</span></small></div><div class="admin-kpi"><span class="kpi-icon icon-amber">${icon("support")}</span><span class="kpi-label">Escalonamentos sugeridos</span><strong>${state.chatMetrics.escalations}</strong><small><span class="kpi-neutral">${handoffRate}% das perguntas demonstrativas</span></small></div><div class="admin-kpi"><span class="kpi-icon icon-teal">${icon("check")}</span><span class="kpi-label">Respostas sem escalonamento</span><strong>${automatedRate}%</strong><small><span class="kpi-neutral">${data.faqs.length} orientações disponíveis</span></small></div></div>
      <div class="admin-content-grid"><section class="surface-card admin-requests"><div class="surface-heading"><div><span class="section-eyebrow">ACOMPANHAMENTO</span><h2>Solicitações recentes</h2></div><button class="inline-link" type="button" data-route="solicitacoes">Ver todas ${icon("arrow")}</button></div><div class="admin-request-list">${state.requests.slice().sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)).slice(0, 5).map((request) => `<div class="admin-request-row"><span class="admin-request-avatar">${escapeHtml(request.owner.split(" ").map((part) => part[0]).slice(0, 2).join(""))}</span><div class="admin-request-copy"><strong>${escapeHtml(request.subject)}</strong><small>${escapeHtml(request.protocol)} • ${escapeHtml(request.category)}</small></div><div class="admin-request-status">${renderStatus(request.status)}<select aria-label="Alterar status de ${escapeHtml(request.protocol)}" data-request-status="${escapeHtml(request.id)}"><option ${request.status === "Em análise" ? "selected" : ""}>Em análise</option><option ${request.status === "Aguardando colaborador" ? "selected" : ""}>Aguardando colaborador</option><option ${request.status === "Concluída" ? "selected" : ""}>Concluída</option></select></div></div>`).join("") || `<div class="admin-empty">Nenhuma solicitação registrada na demonstração.</div>`}</div><div class="admin-requests-footnote">${icon("info")} Alterações são salvas somente neste navegador.</div></section>
      <section class="surface-card recurring-card"><div class="surface-heading"><div><span class="section-eyebrow">VISÃO DE TEMAS</span><h2>Assuntos recorrentes</h2></div><span class="heading-icon">${icon("chart")}</span></div><p class="chart-description">Solicitações por categoria na demonstração.</p><div class="topic-bars">${categoryCounts.map((item) => `<div class="topic-bar-item"><div><span>${escapeHtml(item.category)}</span><strong>${item.count}</strong></div><div class="bar-track"><i style="width:${Math.max(item.count ? 10 : 0, Math.round(item.count / maxCategory * 100))}%"></i></div></div>`).join("")}</div><div class="recurring-note">${icon("info")} Dados reais exigem integração e revisão de privacidade.</div></section></div>
      <section class="surface-card query-report-card"><div class="surface-heading"><div><span class="section-eyebrow">RELATÓRIO DE ATENDIMENTO</span><h2>Dúvidas mais recorrentes</h2><p>Temas identificados pelo assistente. Apenas contagens agregadas são armazenadas localmente.</p></div><button class="button button-secondary report-export" type="button" data-action="export-report">${icon("download")} Exportar CSV</button></div><div class="query-report-table">${topQuestions.map(({ faq, count }, index) => `<div class="query-report-row"><span class="query-report-rank">${String(index + 1).padStart(2, "0")}</span><div class="query-report-copy"><strong>${escapeHtml(faq.question)}</strong><small>${escapeHtml(faq.category)}</small></div><div class="query-report-bar"><i style="width:${Math.max(count ? 5 : 0, Math.round(count / maxQuestionCount * 100))}%"></i></div><strong class="query-report-count">${count}</strong></div>`).join("")}<div class="query-report-row query-report-unanswered"><span class="query-report-rank">—</span><div class="query-report-copy"><strong>Dúvidas encaminhadas ou sem resposta automática</strong><small>Revisão humana recomendada</small></div><div class="query-report-bar"><i style="width:${Math.max(state.chatMetrics.unanswered ? 5 : 0, Math.round(state.chatMetrics.unanswered / maxQuestionCount * 100))}%"></i></div><strong class="query-report-count">${state.chatMetrics.unanswered}</strong></div></div><div class="report-footnote">${icon("info")} Os dados iniciais são fictícios. Perguntas e mensagens completas não são incluídas no relatório.</div></section>
      <section class="admin-insight"><span class="insight-icon">${icon("help")}</span><div><span class="section-eyebrow">OPORTUNIDADE DE MELHORIA</span><strong>Use as dúvidas para fortalecer a comunicação.</strong><p>Na operação real, os temas agregados ajudam a identificar onde atualizar políticas e orientações, sem expor dados individuais.</p></div><button class="button button-secondary" type="button" data-route="perguntas">Revisar perguntas frequentes ${icon("arrow")}</button></section>
      <div class="admin-privacy-note">${icon("shield")} Nenhuma métrica desta tela representa dados reais de colaboradores ou da empresa.</div>
    `);
  }

  function exportReport() {
    const rows = [["Tema", "Categoria", "Quantidade"]];
    data.faqs.forEach((faq) => rows.push([faq.question, faq.category, state.chatMetrics.byIntent[faq.id] || 0]));
    rows.push(["Encaminhamentos sugeridos ao RH", "Atendimento humano", state.chatMetrics.escalations]);
    rows.push(["Sem resposta automática", "Revisão humana", state.chatMetrics.unanswered]);
    const csv = `\uFEFF${rows.map((row) => row.map((field) => `"${String(field).replace(/"/g, '""')}"`).join(";")).join("\r\n")}`;
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "conecta-rh-relatorio-demonstrativo.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Relatório demonstrativo exportado em CSV.", "success");
  }

  function openModal(markup) {
    const root = document.getElementById("modal-root");
    root.innerHTML = `<div class="modal-backdrop" data-action="close-modal"><section class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title">${markup}</section></div>`;
    document.body.classList.add("modal-open");
    const firstInput = root.querySelector("input,select,textarea,button");
    if (firstInput) firstInput.focus();
  }

  function closeModal() {
    document.getElementById("modal-root").innerHTML = "";
    document.body.classList.remove("modal-open");
  }

  function openRequestModal(prefill) {
    const options = typeof prefill === "object" && prefill ? prefill : { description: prefill || "" };
    const categories = ["Folha de pagamento", "Benefícios", "Jornada", "Documentos", "Atendimento", "Outro assunto"];
    const categoryOptions = categories.map((category) => `<option ${options.category === category ? "selected" : ""}>${category}</option>`).join("");
    const subject = options.subject || (options.category ? `Solicitação de análise: ${options.category}` : "");
    openModal(`<div class="modal-header"><span class="modal-mark">${icon("inbox")}</span><button class="icon-button" type="button" data-action="close-modal" aria-label="Fechar">${icon("close")}</button></div><span class="section-eyebrow">ATENDIMENTO RH</span><h2 id="modal-title">Nova solicitação</h2><p class="modal-intro">Conte como podemos ajudar. Sua solicitação receberá um protocolo demonstrativo.</p><form id="request-form" class="modal-form"><label>Assunto<select name="category" required><option value="">Selecione um assunto</option>${categoryOptions}</select></label><label>Resumo da solicitação<input name="subject" maxlength="100" placeholder="Ex.: Dúvida sobre meu benefício" value="${escapeHtml(subject)}" required /></label><label>Como podemos ajudar?<textarea name="description" rows="4" maxlength="700" placeholder="Descreva sua dúvida sem incluir informações sensíveis." required>${escapeHtml(options.description || "")}</textarea></label><div class="form-privacy-note">${icon("shield")} Não informe CPF, dados bancários ou dados de saúde neste formulário demonstrativo.</div><div class="modal-actions"><button class="button button-secondary" type="button" data-action="close-modal">Cancelar</button><button class="button button-primary" type="submit">${icon("send")} Enviar solicitação</button></div></form>`);
  }

  function openPayslipModal(id) {
    const slip = data.payslips.find((item) => item.id === id);
    if (!slip) {
      showToast("O demonstrativo solicitado não está disponível.", "error");
      return;
    }
    const renderRubric = (rubric, kind) => `<article class="rubric-row ${kind}"><div class="rubric-row-heading"><strong>${escapeHtml(rubric.label)}</strong><strong>${money(rubric.amount)}</strong></div><p>${escapeHtml(rubric.explanation)}</p>${kind === "deduction" ? `<button type="button" class="text-button" data-chat-prompt="O que significa ${escapeHtml(rubric.label)} no meu contracheque?">Entender este desconto ${icon("arrow")}</button>` : ""}</article>`;
    const totalDeductions = sumRubrics(slip.deductions);
    openModal(`<div class="modal-header"><span class="modal-mark">${icon("file")}</span><button class="icon-button" type="button" data-action="close-modal" aria-label="Fechar">${icon("close")}</button></div><span class="section-eyebrow">DOCUMENTO ILUSTRATIVO</span><h2 id="modal-title">Demonstrativo de pagamento</h2><p class="modal-intro">${escapeHtml(slip.period)} • Dados fictícios</p><div class="payslip-modal-warning">${icon("info")} Nenhum valor exibido corresponde a um pagamento real. As explicações são exemplos educativos, não regras da empresa.</div><section class="rubric-section"><h3>Proventos <strong>${money(sumRubrics(slip.earnings))}</strong></h3>${slip.earnings.map((item) => renderRubric(item, "earning")).join("")}</section><section class="rubric-section"><h3>Descontos <strong>${money(totalDeductions)}</strong></h3>${slip.deductions.map((item) => renderRubric(item, "deduction")).join("")}</section><div class="payslip-net-total"><span>Valor líquido demonstrativo</span><strong>${money(slip.net)}</strong></div><div class="payslip-calculation-note">${money(slip.gross)} em proventos − ${money(totalDeductions)} em descontos = ${money(slip.net)} líquidos demonstrativos.</div><div class="modal-actions"><button class="button button-secondary" type="button" data-action="close-modal">Fechar</button><button class="button button-primary" type="button" data-chat-prompt="Tenho uma dúvida sobre os descontos do meu contracheque">Tirar uma dúvida ${icon("arrow")}</button></div>`);
  }

  function openRequestDetail(id) {
    const request = state.requests.find((item) => item.id === id);
    if (!request) {
      showToast("Não foi possível localizar este protocolo.", "error");
      return;
    }
    const history = request.updates.slice().sort((first, second) => new Date(first.date) - new Date(second.date));
    const historyMarkup = history.map((update, index) => `<div class="request-timeline ${index === history.length - 1 && update.status === "Concluída" ? "timeline-complete" : ""}"><div class="timeline-dot"></div><div><strong>${escapeHtml(update.status)} • ${escapeHtml(update.by)}</strong><small>${formatDate(update.date)} — ${escapeHtml(update.note)}</small></div></div>`).join("");
    const replyButton = request.status !== "Concluída" ? `<button class="button button-secondary" type="button" data-action="reply-request" data-request-id="${escapeHtml(request.id)}">Enviar informação ao RH</button>` : "";
    openModal(`<div class="modal-header"><span class="modal-mark">${icon("inbox")}</span><button class="icon-button" type="button" data-action="close-modal" aria-label="Fechar">${icon("close")}</button></div><span class="section-eyebrow">PROTOCOLO ${escapeHtml(request.protocol)}</span><h2 id="modal-title">${escapeHtml(request.subject)}</h2><div class="request-detail-status">${renderStatus(request.status)}<span>${escapeHtml(request.category)}</span></div><div class="request-detail-copy"><span>Descrição inicial</span><p>${escapeHtml(request.description)}</p></div><section class="request-history"><h3>Histórico do atendimento</h3>${historyMarkup}</section><div class="modal-actions">${replyButton}<button class="button button-primary" type="button" data-action="close-modal">Fechar</button></div>`);
  }

  function openReplyModal(id) {
    const request = state.requests.find((item) => item.id === id);
    if (!request || request.status === "Concluída") {
      showToast("Este protocolo não está aceitando novas informações.", "info");
      return;
    }
    openModal(`<div class="modal-header"><span class="modal-mark">${icon("inbox")}</span><button class="icon-button" type="button" data-action="close-modal" aria-label="Fechar">${icon("close")}</button></div><span class="section-eyebrow">PROTOCOLO ${escapeHtml(request.protocol)}</span><h2 id="modal-title">Enviar informação ao RH</h2><p class="modal-intro">A mensagem ficará registrada no histórico demonstrativo do protocolo.</p><form id="reply-form" class="modal-form" data-request-id="${escapeHtml(request.id)}"><label>Mensagem<textarea name="message" rows="4" maxlength="500" placeholder="Escreva uma atualização para a equipe de RH." required></textarea></label><div class="form-privacy-note">${icon("shield")} Não informe dados sensíveis neste ambiente demonstrativo.</div><div class="modal-actions"><button class="button button-secondary" type="button" data-action="close-modal">Cancelar</button><button class="button button-primary" type="submit">${icon("send")} Enviar atualização</button></div></form>`);
  }

  function addRequest(form) {
    const values = new FormData(form);
    const now = new Date().toISOString();
    let number;
    do {
      number = String(Math.floor(100000 + Math.random() * 900000));
    } while (state.requests.some((request) => request.protocol.endsWith(number)));
    const category = values.get("category");
    const request = {
      id: `local-${Date.now()}`,
      protocol: `RH-${new Date().getFullYear()}-${number}`,
      category,
      subject: String(values.get("subject")).trim(),
      description: String(values.get("description")).trim(),
      status: "Em análise",
      createdAt: now,
      updatedAt: now,
      owner: state.role === "admin" ? "Mariana Costa" : "Ana Martins",
      assignee: "Equipe de RH",
      updates: [{ status: "Em análise", date: now, note: "Protocolo criado e encaminhado para triagem demonstrativa.", by: "Sistema" }]
    };
    state.requests.unshift(request);
    persist(storageKeys.requests, JSON.stringify(state.requests));
    closeModal();
    state.requestFilter = "Todas";
    navigate("solicitacoes");
    render();
    showToast(`Solicitação registrada com o protocolo ${request.protocol}.`, "success");
  }

  function addRequestReply(form) {
    const request = state.requests.find((item) => item.id === form.dataset.requestId);
    if (!request || request.status === "Concluída") {
      showToast("Não foi possível atualizar este protocolo.", "error");
      closeModal();
      return;
    }
    const message = String(new FormData(form).get("message")).trim();
    const now = new Date().toISOString();
    if (request.status === "Aguardando colaborador") request.status = "Em análise";
    request.updatedAt = now;
    request.updates.unshift({
      status: request.status,
      date: now,
      note: `Informação enviada pelo colaborador: ${message}`,
      by: request.owner
    });
    persist(storageKeys.requests, JSON.stringify(state.requests));
    closeModal();
    render();
    openRequestDetail(request.id);
    showToast(`Atualização registrada no protocolo ${request.protocol}.`, "success");
  }

  function updateRequestStatus(id, status) {
    const request = state.requests.find((item) => item.id === id);
    if (!request || state.role !== "admin") {
      showToast("Você não tem permissão para alterar esta solicitação.", "error");
      render();
      return;
    }
    request.status = status;
    const now = new Date().toISOString();
    request.updatedAt = now;
    request.updates.unshift({
      status,
      date: now,
      note: status === "Concluída" ? "Atendimento concluído pela equipe demonstrativa." : `Status atualizado para "${status}" pela equipe demonstrativa.`,
      by: request.assignee || "Equipe de RH"
    });
    persist(storageKeys.requests, JSON.stringify(state.requests));
    render();
    showToast(`Status do protocolo ${request.protocol} atualizado.`, "success");
  }

  function closeProfileMenu() {
    const menu = document.getElementById("profile-menu");
    const button = document.querySelector('[data-action="toggle-profile"]');
    menu.hidden = true;
    button.setAttribute("aria-expanded", "false");
  }

  function closeSidebar() {
    document.getElementById("sidebar").classList.remove("sidebar-open");
    document.getElementById("sidebar-backdrop").classList.remove("visible");
    document.getElementById("menu-toggle").setAttribute("aria-expanded", "false");
  }

  document.addEventListener("click", (event) => {
    const route = event.target.closest("[data-route]");
    if (route) {
      event.preventDefault();
      if (route.dataset.closeAfterRoute) closeModal();
      navigate(route.dataset.route);
      return;
    }

    const roleButton = event.target.closest("[data-role]");
    if (roleButton) {
      setRole(roleButton.dataset.role);
      return;
    }

    const prompt = event.target.closest("[data-chat-prompt]");
    if (prompt) {
      if (prompt.closest(".modal-card")) closeModal();
      navigate("assistente");
      if (getCurrentPage() === "assistente") sendChatMessage(prompt.dataset.chatPrompt);
      return;
    }

    const faqCategory = event.target.closest("[data-faq-category]");
    if (faqCategory) {
      state.faqFilter = faqCategory.dataset.faqCategory;
      renderFaqs();
      return;
    }

    const requestFilter = event.target.closest("[data-request-filter]");
    if (requestFilter) {
      state.requestFilter = requestFilter.dataset.requestFilter;
      renderRequests();
      return;
    }

    const payslip = event.target.closest("[data-payslip]");
    if (payslip) {
      openPayslipModal(payslip.dataset.payslip);
      return;
    }

    const detail = event.target.closest("[data-request-detail]");
    if (detail) {
      openRequestDetail(detail.dataset.requestDetail);
      return;
    }

    const action = event.target.closest("[data-action]");
    if (!action) {
      if (!event.target.closest(".profile-wrap")) closeProfileMenu();
      return;
    }

    switch (action.dataset.action) {
      case "new-request":
        openRequestModal("");
        break;
      case "contact-rh":
        openRequestModal("");
        break;
      case "escalate-chat":
        openRequestModal({
          category: action.dataset.category || "Atendimento",
          description: action.dataset.prefill || ""
        });
        break;
      case "reply-request":
        openReplyModal(action.dataset.requestId);
        break;
      case "export-report":
        exportReport();
        break;
      case "close-modal":
        if (event.target === action || action.closest(".modal-card")) closeModal();
        break;
      case "toggle-profile": {
        const menu = document.getElementById("profile-menu");
        const willOpen = menu.hidden;
        menu.hidden = !willOpen;
        action.setAttribute("aria-expanded", String(willOpen));
        break;
      }
      case "notifications":
        showToast("Você está em um ambiente demonstrativo. Notificações reais ainda não estão conectadas.", "info");
        break;
      case "about-demo":
      case "chat-info":
        showToast("Esta demonstração usa respostas e dados fictícios; não há integração com sistemas corporativos.", "info");
        break;
      case "dismiss-notice":
        action.closest(".demo-notice").remove();
        break;
    }
  });

  document.addEventListener("submit", (event) => {
    if (event.target.id === "chat-form") {
      event.preventDefault();
      const input = event.target.elements.message;
      sendChatMessage(input.value);
      return;
    }
    if (event.target.id === "request-form") {
      event.preventDefault();
      addRequest(event.target);
      return;
    }
    if (event.target.id === "reply-form") {
      event.preventDefault();
      addRequestReply(event.target);
    }
  });

  document.addEventListener("change", (event) => {
    if (event.target.matches("[data-request-status]")) {
      updateRequestStatus(event.target.dataset.requestStatus, event.target.value);
    }
  });

  document.addEventListener("input", (event) => {
    if (event.target.id === "faq-search") {
      const position = event.target.selectionStart;
      state.faqFilter = event.target.value;
      renderFaqs();
      const next = document.getElementById("faq-search");
      next.focus();
      next.setSelectionRange(position, position);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
      closeProfileMenu();
      closeSidebar();
    }
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      navigate("perguntas");
      const search = document.getElementById("faq-search");
      if (search) search.focus();
    }
  });

  document.getElementById("menu-toggle").addEventListener("click", () => {
    const sidebar = document.getElementById("sidebar");
    const isOpen = sidebar.classList.toggle("sidebar-open");
    document.getElementById("sidebar-backdrop").classList.toggle("visible", isOpen);
    document.getElementById("menu-toggle").setAttribute("aria-expanded", String(isOpen));
  });

  document.getElementById("sidebar-backdrop").addEventListener("click", closeSidebar);
  window.addEventListener("hashchange", render);

  if (!window.location.hash || !pageTitles[window.location.hash.slice(1)]) {
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}#inicio`);
  }
  render();
})();

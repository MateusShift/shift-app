const data = {
  projects: [
    {
      id: "portal-assinaturas",
      name: "Portal de Assinaturas B2B",
      client: "Nova Axis",
      type: "Web app",
      total: 42000,
      received: 26000,
      status: "Em andamento",
      deadline: "28 Mai 2026",
      progress: 68,
      owner: "Marina Costa",
      description:
        "Painel para vendas recorrentes, controle de assinaturas, repasses e indicadores de retenção.",
      notes:
        "Cliente aprovou o fluxo financeiro. Próxima reunião focada em permissões e relatório de inadimplência.",
      checklist: [
        ["Briefing e escopo", true],
        ["Protótipo navegável", true],
        ["Modelagem financeira", true],
        ["Integração de pagamentos", false],
        ["Homologação", false],
      ],
    },
    {
      id: "crm-imobiliario",
      name: "CRM Imobiliário Prime",
      client: "Haus & Co.",
      type: "CRM",
      total: 36500,
      received: 15000,
      status: "Planejamento",
      deadline: "14 Jun 2026",
      progress: 32,
      owner: "Rafael Lima",
      description:
        "Central de leads, imóveis, pipeline comercial e agenda de visitas para time de corretores.",
      notes:
        "Levantamento inicial concluído. Aguardando base final de contatos e regras de comissão.",
      checklist: [
        ["Mapear funil comercial", true],
        ["Definir permissões", true],
        ["Desenhar telas principais", false],
        ["Importar contatos", false],
        ["Treinamento interno", false],
      ],
    },
    {
      id: "campanha-growth",
      name: "Campanha Growth Q2",
      client: "Mova Saúde",
      type: "Marketing",
      total: 18500,
      received: 18500,
      status: "Concluído",
      deadline: "03 Abr 2026",
      progress: 100,
      owner: "Lia Barros",
      description:
        "Campanha de aquisição com landing pages, automações, mídia paga e relatório executivo.",
      notes:
        "Projeto entregue. Relatório final enviado com taxa de conversão acima da meta inicial.",
      checklist: [
        ["Plano de mídia", true],
        ["Landing pages", true],
        ["Automações", true],
        ["Otimizações", true],
        ["Relatório final", true],
      ],
    },
    {
      id: "app-operacional",
      name: "App Operacional Campo",
      client: "Volt Energy",
      type: "Mobile app",
      total: 54000,
      received: 24000,
      status: "Em revisão",
      deadline: "18 Jul 2026",
      progress: 51,
      owner: "Igor Martins",
      description:
        "Aplicativo para inspeções em campo, checklist técnico, fotos, geolocalização e assinaturas digitais.",
      notes:
        "Versão alfa em revisão técnica. Pendências concentradas em relatórios offline.",
      checklist: [
        ["Arquitetura mobile", true],
        ["Checklist técnico", true],
        ["Captura de fotos", true],
        ["Modo offline", false],
        ["Publicação assistida", false],
      ],
    },
    {
      id: "site-institucional",
      name: "Site Institucional Premium",
      client: "Atlas Legal",
      type: "Website",
      total: 22500,
      received: 12000,
      status: "Em andamento",
      deadline: "09 Mai 2026",
      progress: 74,
      owner: "Clara Reis",
      description:
        "Website institucional com páginas de prática, artigos, captação qualificada e painel de edição.",
      notes:
        "Conteúdo jurídico validado. Ajustes finais de performance e SEO técnico em andamento.",
      checklist: [
        ["Mapa do site", true],
        ["Design visual", true],
        ["CMS", true],
        ["SEO técnico", false],
        ["Go-live", false],
      ],
    },
  ],
  clients: [
    {
      name: "Marina Costa",
      company: "Nova Axis",
      phone: "(11) 98234-1002",
      city: "São Paulo, SP",
      project: "Portal de Assinaturas B2B",
      status: "Ativo",
      notes: "Contato objetivo, aprova entregas por etapas e prioriza previsibilidade financeira.",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80",
    },
    {
      name: "Rafael Lima",
      company: "Haus & Co.",
      phone: "(21) 97645-8821",
      city: "Rio de Janeiro, RJ",
      project: "CRM Imobiliário Prime",
      status: "Ativo",
      notes: "Precisa de visão semanal de pipeline e datas de treinamento para equipe comercial.",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
    },
    {
      name: "Lia Barros",
      company: "Mova Saúde",
      phone: "(31) 98840-4420",
      city: "Belo Horizonte, MG",
      project: "Campanha Growth Q2",
      status: "Concluído",
      notes: "Tem interesse em novo ciclo de mídia no segundo semestre.",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80",
    },
    {
      name: "Igor Martins",
      company: "Volt Energy",
      phone: "(41) 99112-6781",
      city: "Curitiba, PR",
      project: "App Operacional Campo",
      status: "Ativo",
      notes: "Valida escopo com time técnico. Sensível a prazos de homologação.",
      avatar:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80",
    },
    {
      name: "Clara Reis",
      company: "Atlas Legal",
      phone: "(51) 98431-9010",
      city: "Porto Alegre, RS",
      project: "Site Institucional Premium",
      status: "Ativo",
      notes: "Prefere revisões consolidadas e documentação simples para operação do CMS.",
      avatar:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=160&q=80",
    },
    {
      name: "Thiago Nunes",
      company: "Boreal Foods",
      phone: "(85) 99230-4451",
      city: "Fortaleza, CE",
      project: "Painel de Custos Mensais",
      status: "Pendente",
      notes: "Lead qualificado. Proposta enviada com previsão de início em maio.",
      avatar:
        "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=160&q=80",
    },
  ],
  tasks: [
    {
      id: "task-inadimplencia",
      title: "Fechar escopo de inadimplência",
      project: "Portal de Assinaturas B2B",
      priority: "Alta",
      status: "Pendente",
      due: "22 Abr 2026",
      owner: "Ana",
    },
    {
      id: "task-contrato",
      title: "Revisar contrato de manutenção",
      project: "CRM Imobiliário Prime",
      priority: "Alta",
      status: "Atrasado",
      due: "18 Abr 2026",
      owner: "Ana",
    },
    {
      id: "task-relatorio",
      title: "Enviar relatório executivo",
      project: "Campanha Growth Q2",
      priority: "Média",
      status: "Concluído",
      due: "19 Abr 2026",
      owner: "Lia",
    },
    {
      id: "task-offline",
      title: "Validar fluxo offline",
      project: "App Operacional Campo",
      priority: "Alta",
      status: "Pendente",
      due: "24 Abr 2026",
      owner: "Igor",
    },
    {
      id: "task-seo",
      title: "Ajustar SEO técnico",
      project: "Site Institucional Premium",
      priority: "Média",
      status: "Pendente",
      due: "26 Abr 2026",
      owner: "Clara",
    },
    {
      id: "task-custos",
      title: "Atualizar custos fixos de abril",
      project: "Operação SHIFT",
      priority: "Baixa",
      status: "Pendente",
      due: "30 Abr 2026",
      owner: "Ana",
    },
    {
      id: "task-ata",
      title: "Publicar ata da reunião",
      project: "CRM Imobiliário Prime",
      priority: "Baixa",
      status: "Concluído",
      due: "17 Abr 2026",
      owner: "Rafael",
    },
  ],
  transactions: [
    {
      date: "02 Abr 2026",
      description: "Parcela 2 - Portal de Assinaturas",
      category: "Receita",
      project: "Portal de Assinaturas B2B",
      type: "Entrada",
      status: "Recebido",
      amount: 12000,
    },
    {
      date: "04 Abr 2026",
      description: "Saldo final - Campanha Growth",
      category: "Receita",
      project: "Campanha Growth Q2",
      type: "Entrada",
      status: "Recebido",
      amount: 8500,
    },
    {
      date: "10 Abr 2026",
      description: "Ferramentas SaaS",
      category: "Custo mensal",
      project: "Operação SHIFT",
      type: "Saída",
      status: "Pago",
      amount: -2350,
    },
    {
      date: "12 Abr 2026",
      description: "Freelancer UX",
      category: "Produção",
      project: "CRM Imobiliário Prime",
      type: "Saída",
      status: "Pago",
      amount: -4200,
    },
    {
      date: "20 Abr 2026",
      description: "Parcela 3 - App Operacional",
      category: "Receita",
      project: "App Operacional Campo",
      type: "Entrada",
      status: "Pendente",
      amount: 14000,
    },
    {
      date: "24 Abr 2026",
      description: "Hospedagem e automações",
      category: "Custo mensal",
      project: "Operação SHIFT",
      type: "Saída",
      status: "Pendente",
      amount: -1450,
    },
    {
      date: "30 Abr 2026",
      description: "Parcela final - Site Atlas",
      category: "Receita",
      project: "Site Institucional Premium",
      type: "Entrada",
      status: "Pendente",
      amount: 10500,
    },
  ],
  monthlyCash: [
    { month: "Nov", in: 29000, out: 11800 },
    { month: "Dez", in: 34000, out: 15300 },
    { month: "Jan", in: 31000, out: 12900 },
    { month: "Fev", in: 46000, out: 18100 },
    { month: "Mar", in: 39500, out: 16400 },
    { month: "Abr", in: 45000, out: 8000 },
  ],
  receipts: [],
  counters: {
    receipt: 1,
  },
};

const starterData = JSON.parse(JSON.stringify(data));

const state = {
  loggedIn: false,
  route: "dashboard",
  selectedProjectId: "portal-assinaturas",
  projectSearch: "",
  projectFilter: "Todos",
  financeFilter: "Todos",
  taskFilter: "Todos",
  modal: null,
  receiptClientCompany: null,
  currentReceipt: null,
  receiptCounter: 1,
  accountMessage: "",
  financeBusy: false,
  financeMessage: "",
};

const navItems = [
  { id: "dashboard", label: "Dashboard", short: "DB" },
  { id: "projects", label: "Projetos", short: "PR" },
  { id: "clients", label: "Clientes", short: "CL" },
  { id: "finance", label: "Financeiro", short: "FN" },
  { id: "tasks", label: "Tarefas", short: "TF" },
];

const money = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

const compactMoney = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 1,
  notation: "compact",
  compactDisplay: "short",
});

const app = document.querySelector("#app");

const api = {
  available: false,
  loading: true,
  mode: "local",
  lastError: "",
};

const auth = {
  enabled: false,
  mode: "signin",
  busy: false,
  session: null,
  user: null,
  message: "",
};

function formatMoney(value) {
  return money.format(value);
}

function replaceCollection(name, value) {
  if (Array.isArray(value)) {
    data[name].splice(0, data[name].length, ...value);
  }
}

function applyRemoteState(remote) {
  replaceCollection("projects", remote.projects);
  replaceCollection("clients", remote.clients);
  replaceCollection("tasks", remote.tasks);
  replaceCollection("transactions", remote.transactions);
  replaceCollection("monthlyCash", remote.monthlyCash);
  replaceCollection("receipts", remote.receipts);
  data.counters = remote.counters || data.counters || { receipt: 1 };
  state.receiptCounter = nextReceiptCounter();
}

function nextReceiptCounter() {
  const storedCounter = Number(data.counters?.receipt || 1);
  const usedCounters = data.receipts
    .map((receipt) => Number(String(receipt.id || "").split("-").pop()))
    .filter((value) => Number.isFinite(value));
  return Math.max(storedCounter, ...usedCounters.map((value) => value + 1), 1);
}

function cloneStarterState() {
  return JSON.parse(JSON.stringify(starterData));
}

function applyStarterState() {
  const starter = cloneStarterState();
  replaceCollection("projects", starter.projects);
  replaceCollection("clients", starter.clients);
  replaceCollection("tasks", starter.tasks);
  replaceCollection("transactions", starter.transactions);
  replaceCollection("monthlyCash", starter.monthlyCash);
  replaceCollection("receipts", []);
  data.counters = { receipt: 1 };
  state.selectedProjectId = starter.projects[0]?.id || state.selectedProjectId;
  state.receiptCounter = 1;
}

async function bootstrapUserWorkspace() {
  const hasData =
    data.projects.length ||
    data.clients.length ||
    data.tasks.length ||
    data.transactions.length ||
    data.monthlyCash.length ||
    data.receipts.length;

  if (hasData) return;

  applyStarterState();
  await syncState(["projects", "clients", "tasks", "transactions", "monthlyCash"]);
}

function exportState() {
  data.counters = { receipt: state.receiptCounter };
  return {
    projects: data.projects,
    clients: data.clients,
    tasks: data.tasks,
    transactions: data.transactions,
    monthlyCash: data.monthlyCash,
    receipts: data.receipts,
    counters: data.counters,
  };
}

function apiLabel() {
  if (api.mode === "supabase") return "Supabase ativo";
  if (api.mode === "json") return "Backend local";
  return "Modo local";
}

function setApiError(message) {
  api.lastError = message || "";
  if (message) {
    console.error(message);
  }
}

function setAuthMessage(message) {
  auth.message = message || "";
}

function authStorageKey() {
  return "shift.supabase.session";
}

function decodeJwtPayload(token) {
  try {
    const payload = token.split(".")[1];
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const decoded = atob(normalized);
    return JSON.parse(decoded);
  } catch (error) {
    return null;
  }
}

function normalizeSession(payload) {
  const source = payload?.session || payload;
  if (!source?.access_token) return null;

  const jwtPayload = decodeJwtPayload(source.access_token) || {};
  return {
    access_token: source.access_token,
    refresh_token: source.refresh_token || "",
    token_type: source.token_type || "bearer",
    expires_in: Number(source.expires_in || 0),
    expires_at: Number(source.expires_at || jwtPayload.exp || 0),
    user: source.user || payload?.user || auth.user,
  };
}

function persistSession(session) {
  auth.session = session;
  auth.user = session?.user || auth.user;
  state.loggedIn = Boolean(session?.access_token);

  if (session) {
    localStorage.setItem(authStorageKey(), JSON.stringify(session));
  } else {
    localStorage.removeItem(authStorageKey());
  }
}

function loadStoredSession() {
  try {
    const raw = localStorage.getItem(authStorageKey());
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    return null;
  }
}

function clearSession() {
  persistSession(null);
  auth.user = null;
}

function sessionExpiresSoon(session) {
  if (!session?.access_token) return true;
  const expiresAt = Number(session.expires_at || 0) * 1000;
  return !expiresAt || expiresAt <= Date.now() + 60_000;
}

function supabaseConfig() {
  return window.SHIFT_SUPABASE || {};
}

function hasSupabaseConfig() {
  const config = supabaseConfig();
  return Boolean(config.url && config.anonKey && config.url.startsWith("https://"));
}

function supabaseEndpoint(path) {
  const baseUrl = supabaseConfig().url.replace(/\/$/, "");
  return `${baseUrl}/rest/v1/${path}`;
}

function authEndpoint(path) {
  const baseUrl = supabaseConfig().url.replace(/\/$/, "");
  return `${baseUrl}/auth/v1/${path}`;
}

function supabaseHeaders(extra = {}) {
  const key = supabaseConfig().anonKey;
  const accessToken = auth.session?.access_token || key;
  return {
    apikey: key,
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json",
    ...extra,
  };
}

function authHeaders(extra = {}) {
  const key = supabaseConfig().anonKey;
  return {
    apikey: key,
    "Content-Type": "application/json",
    ...extra,
  };
}

async function authRequest(path, options = {}) {
  const response = await fetch(authEndpoint(path), {
    ...options,
    headers: authHeaders(options.headers || {}),
  });

  if (!response.ok) {
    const details = await response.text();
    try {
      const parsed = JSON.parse(details);
      throw new Error(parsed.msg || parsed.message || parsed.error_description || details);
    } catch (error) {
      if (error instanceof SyntaxError) {
        throw new Error(details || "Erro ao acessar Supabase Auth.");
      }
      throw error;
    }
  }

  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

async function supabaseRequest(path, options = {}) {
  const response = await fetch(supabaseEndpoint(path), {
    ...options,
    headers: supabaseHeaders(options.headers || {}),
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(details || "Erro ao acessar Supabase.");
  }

  if (response.status === 204) return null;
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

async function signInWithSupabase(email, password) {
  const payload = await authRequest("token?grant_type=password", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  const session = normalizeSession(payload);
  if (!session) {
    throw new Error("Sessão inválida recebida do Supabase.");
  }
  persistSession(session);
  setAuthMessage("");
  return session;
}

async function signUpWithSupabase(email, password) {
  const payload = await authRequest("signup", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  const session = normalizeSession(payload);

  if (session) {
    persistSession(session);
    setAuthMessage("");
    return { session, requiresEmailConfirmation: false };
  }

  setAuthMessage("Conta criada. Confirme seu e-mail no link enviado pelo Supabase antes de entrar.");
  return { session: null, requiresEmailConfirmation: true };
}

async function refreshSupabaseSession() {
  if (!auth.session?.refresh_token) return null;
  const payload = await authRequest("token?grant_type=refresh_token", {
    method: "POST",
    body: JSON.stringify({ refresh_token: auth.session.refresh_token }),
  });
  const session = normalizeSession(payload);
  if (!session) {
    throw new Error("Não foi possível renovar a sessão.");
  }
  persistSession(session);
  return session;
}

async function fetchSupabaseUser() {
  if (!auth.session?.access_token) return null;
  const response = await fetch(authEndpoint("user"), {
    headers: {
      ...authHeaders(),
      Authorization: `Bearer ${auth.session.access_token}`,
    },
  });
  if (!response.ok) {
    const details = await response.text();
    throw new Error(details || "Não foi possível carregar o usuário.");
  }
  auth.user = await response.json();
  if (auth.session) {
    auth.session.user = auth.user;
    persistSession(auth.session);
  }
  return auth.user;
}

async function updateSupabasePassword(currentPassword, newPassword) {
  const email = auth.user?.email || auth.session?.user?.email;
  if (!email) {
    throw new Error("Não foi possível identificar o e-mail da sessão.");
  }

  await signInWithSupabase(email, currentPassword);

  const response = await fetch(authEndpoint("user"), {
    method: "PUT",
    headers: {
      ...authHeaders(),
      Authorization: `Bearer ${auth.session.access_token}`,
    },
    body: JSON.stringify({ password: newPassword }),
  });

  if (!response.ok) {
    const details = await response.text();
    try {
      const parsed = JSON.parse(details);
      throw new Error(parsed.msg || parsed.message || parsed.error_description || details);
    } catch (error) {
      if (error instanceof SyntaxError) {
        throw new Error(details || "Não foi possível alterar a senha.");
      }
      throw error;
    }
  }

  await fetchSupabaseUser();
}

async function signOutFromSupabase() {
  if (!auth.session?.access_token) {
    clearSession();
    return;
  }

  try {
    await fetch(authEndpoint("logout"), {
      method: "POST",
      headers: {
        ...authHeaders(),
        Authorization: `Bearer ${auth.session.access_token}`,
      },
    });
  } catch (error) {
    // Ignora falhas de logout remoto em um protótipo local.
  } finally {
    clearSession();
  }
}

function consumeAuthHash() {
  if (!window.location.hash.startsWith("#")) return null;
  const params = new URLSearchParams(window.location.hash.slice(1));
  if (!params.get("access_token")) return null;

  const session = normalizeSession({
    access_token: params.get("access_token"),
    refresh_token: params.get("refresh_token"),
    expires_at: params.get("expires_at"),
    expires_in: params.get("expires_in"),
    token_type: params.get("token_type"),
  });

  window.history.replaceState({}, document.title, window.location.pathname + window.location.search);
  return session;
}

async function supabaseSelect(table, query = "select=*") {
  const joiner = query ? `?${query}` : "";
  return supabaseRequest(`${table}${joiner}`);
}

async function supabaseUpsert(table, rows, conflictKey) {
  if (!rows.length) return [];
  const query = conflictKey ? `?on_conflict=${encodeURIComponent(conflictKey)}` : "";
  return supabaseRequest(`${table}${query}`, {
    method: "POST",
    headers: {
      Prefer: "resolution=merge-duplicates,return=representation",
    },
    body: JSON.stringify(rows),
  });
}

async function supabaseDeleteWhere(table, filters = {}) {
  const query = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    query.set(key, `eq.${value}`);
  });

  const serializedQuery = query.toString();
  return supabaseRequest(`${table}${serializedQuery ? `?${serializedQuery}` : ""}`, {
    method: "DELETE",
    headers: {
      Prefer: "return=minimal",
    },
  });
}

function fromMonthlyCashRow(row) {
  return {
    id: row.id,
    month: row.month,
    in: Number(row.in_value || 0),
    out: Number(row.out_value || 0),
  };
}

function currentUserId() {
  return auth.user?.id || auth.session?.user?.id || null;
}

function toProjectRow(project) {
  return {
    id: project.id,
    user_id: currentUserId(),
    name: project.name,
    client: project.client,
    type: project.type,
    total: Number(project.total || 0),
    received: Number(project.received || 0),
    status: project.status,
    deadline: project.deadline || "",
    progress: Number(project.progress || 0),
    owner: project.owner || "",
    description: project.description || "",
    notes: project.notes || "",
    checklist: Array.isArray(project.checklist) ? project.checklist : [],
  };
}

function toClientRow(client) {
  return {
    company: client.company,
    user_id: currentUserId(),
    name: client.name,
    phone: client.phone || "",
    city: client.city || "",
    project: client.project || "",
    status: client.status || "Ativo",
    notes: client.notes || "",
    avatar: client.avatar || "",
  };
}

function toTaskRow(task) {
  return {
    id: task.id,
    user_id: currentUserId(),
    title: task.title,
    project: task.project || "",
    priority: task.priority || "Média",
    status: task.status || "Pendente",
    due: task.due || "",
    owner: task.owner || "",
  };
}

function toTransactionRow(row, index) {
  return {
    id: row.id || `tx-${String(index + 1).padStart(3, "0")}`,
    user_id: currentUserId(),
    date: row.date || "",
    description: row.description || "",
    category: row.category || "",
    project: row.project || "",
    type: row.type || "",
    status: row.status || "",
    amount: Number(row.amount || 0),
  };
}

function toMonthlyCashRow(row) {
  return {
    id: row.id || normalizeStatus(row.month),
    user_id: currentUserId(),
    month: row.month,
    in_value: Number(row.in || 0),
    out_value: Number(row.out || 0),
  };
}

function fromReceiptRow(row) {
  return {
    id: row.id,
    company: row.company,
    clientName: row.client_name,
    phone: row.phone,
    city: row.city,
    project: row.project,
    referenceMonth: row.reference_month,
    paymentDate: row.payment_date,
    issuedAt: row.issued_at,
    method: row.method,
    amount: Number(row.amount || 0),
    notes: row.notes,
  };
}

function toReceiptRow(receipt) {
  return {
    id: receipt.id,
    user_id: currentUserId(),
    company: receipt.company,
    client_name: receipt.clientName,
    phone: receipt.phone,
    city: receipt.city,
    project: receipt.project,
    reference_month: receipt.referenceMonth,
    payment_date: receipt.paymentDate,
    issued_at: receipt.issuedAt,
    method: receipt.method,
    amount: Number(receipt.amount || 0),
    notes: receipt.notes,
  };
}

async function loadSupabaseState() {
  const [projects, clients, tasks, transactions, monthlyCash, receipts] = await Promise.all([
    supabaseSelect("projects", "select=*&order=created_at.asc"),
    supabaseSelect("clients", "select=*&order=created_at.asc"),
    supabaseSelect("tasks", "select=*&order=created_at.asc"),
    supabaseSelect("transactions", "select=*&order=created_at.asc"),
    supabaseSelect("monthly_cash", "select=*&order=created_at.asc"),
    supabaseSelect("receipts", "select=*&order=created_at.desc"),
  ]);

  applyRemoteState({
    projects: projects || [],
    clients: clients || [],
    tasks: tasks || [],
    transactions: transactions || [],
    monthlyCash: (monthlyCash || []).map(fromMonthlyCashRow),
    receipts: (receipts || []).map(fromReceiptRow),
    counters: { receipt: 1 },
  });
  api.available = true;
  api.mode = "supabase";
  setApiError("");
}

async function syncSupabaseCollection(collectionName) {
  const writers = {
    projects: () => supabaseUpsert("projects", data.projects.map(toProjectRow), "user_id,id"),
    clients: () => supabaseUpsert("clients", data.clients.map(toClientRow), "user_id,company"),
    tasks: () => supabaseUpsert("tasks", data.tasks.map(toTaskRow), "user_id,id"),
    transactions: () => supabaseUpsert("transactions", data.transactions.map(toTransactionRow), "user_id,id"),
    monthlyCash: () => supabaseUpsert("monthly_cash", data.monthlyCash.map(toMonthlyCashRow), "user_id,id"),
    receipts: () => supabaseUpsert("receipts", data.receipts.map(toReceiptRow), "user_id,id"),
  };

  const writer = writers[collectionName];
  if (!writer) return;
  await writer();
}

async function syncSupabaseState(changedCollections = []) {
  const collections = changedCollections.length
    ? changedCollections
    : ["projects", "clients", "tasks", "transactions", "monthlyCash", "receipts"];

  for (const collection of collections) {
    await syncSupabaseCollection(collection);
  }

  setApiError("");
}

function clearLocalFinancialState() {
  replaceCollection("transactions", []);
  replaceCollection("monthlyCash", []);
  replaceCollection("receipts", []);
  data.counters = { receipt: 1 };
  state.currentReceipt = null;
  state.receiptCounter = 1;
  state.financeFilter = "Todos";
}

async function clearSupabaseFinancialState() {
  const userId = currentUserId();
  if (!userId) {
    throw new Error("Não foi possível identificar o usuário autenticado.");
  }

  await Promise.all([
    supabaseDeleteWhere("transactions", { user_id: userId }),
    supabaseDeleteWhere("monthly_cash", { user_id: userId }),
    supabaseDeleteWhere("receipts", { user_id: userId }),
  ]);
}

async function clearFinancialRecords() {
  const snapshot = JSON.parse(
    JSON.stringify({
      transactions: data.transactions,
      monthlyCash: data.monthlyCash,
      receipts: data.receipts,
      counters: data.counters,
      currentReceipt: state.currentReceipt,
      receiptCounter: state.receiptCounter,
      financeFilter: state.financeFilter,
    })
  );
  const activeMode = api.mode;

  clearLocalFinancialState();

  try {
    if (activeMode === "supabase") {
      await clearSupabaseFinancialState();
      setApiError("");
      return true;
    }

    if (activeMode === "json") {
      const response = await fetch("/api/state", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(exportState()),
      });
      if (!response.ok) throw new Error("Não foi possível limpar os lançamentos.");
      applyRemoteState(await response.json());
      setApiError("");
      return true;
    }

    setApiError("");
    return true;
  } catch (error) {
    replaceCollection("transactions", snapshot.transactions);
    replaceCollection("monthlyCash", snapshot.monthlyCash);
    replaceCollection("receipts", snapshot.receipts);
    data.counters = snapshot.counters || { receipt: 1 };
    state.currentReceipt = snapshot.currentReceipt || null;
    state.receiptCounter = Number(snapshot.receiptCounter || 1);
    state.financeFilter = snapshot.financeFilter || "Todos";

    if (activeMode === "json") {
      api.available = false;
      api.mode = "local";
    }

    setApiError(`Falha ao limpar lançamentos: ${error.message || "erro desconhecido"}`);
    return false;
  }
}

async function loadRemoteState() {
  if (hasSupabaseConfig()) {
    if (auth.session?.access_token) {
      await loadSupabaseState();
    }
    api.loading = false;
    return;
  }

  if (!["http:", "https:"].includes(window.location.protocol)) {
    api.loading = false;
    api.available = false;
    api.mode = "local";
    return;
  }

  try {
    const response = await fetch("/api/state", { cache: "no-store" });
    if (!response.ok) throw new Error("Backend indisponível.");
    applyRemoteState(await response.json());
    api.available = true;
    api.mode = "json";
    setApiError("");
  } catch (error) {
    api.available = false;
    api.mode = "local";
    setApiError("");
  } finally {
    api.loading = false;
  }
}

async function syncState(changedCollections = []) {
  if (!api.available) return;

  try {
    if (api.mode === "supabase") {
      await syncSupabaseState(changedCollections);
      return;
    }

    const response = await fetch("/api/state", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(exportState()),
    });
    if (!response.ok) throw new Error("Não foi possível salvar.");
    applyRemoteState(await response.json());
    setApiError("");
  } catch (error) {
    api.available = false;
    api.mode = "local";
    setApiError(`Falha ao salvar no backend: ${error.message || "erro desconhecido"}`);
  }
}

function normalizeStatus(status) {
  return status
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-");
}

function pendingValue(project) {
  return Math.max(project.total - project.received, 0);
}

function totals() {
  const totalPending = data.projects.reduce((sum, project) => sum + pendingValue(project), 0);
  const receivedMonth = data.transactions
    .filter((item) => item.type === "Entrada" && item.status === "Recebido")
    .reduce((sum, item) => sum + item.amount, 0);
  const expensesMonth = Math.abs(
    data.transactions
      .filter((item) => item.type === "Saída")
      .reduce((sum, item) => sum + item.amount, 0)
  );
  const runningProjects = data.projects.filter((project) =>
    ["Em andamento", "Em revisão", "Planejamento"].includes(project.status)
  ).length;
  const pendingTasks = data.tasks.filter((task) => task.status !== "Concluído").length;

  return {
    totalPending,
    receivedMonth,
    expensesMonth,
    estimatedProfit: receivedMonth - expensesMonth,
    runningProjects,
    pendingTasks,
  };
}

function logo({ light = false } = {}) {
  return `
    <div class="brand ${light ? "brand-light" : ""}">
      <span class="brand-mark" aria-hidden="true"></span>
      <span class="brand-copy">
        <strong>SHIFT</strong>
        <small>gestão operacional</small>
      </span>
    </div>
  `;
}

function statusPill(status) {
  return `<span class="status-pill status-${normalizeStatus(status)}">${status}</span>`;
}

function priorityPill(priority) {
  return `<span class="priority-pill priority-${normalizeStatus(priority)}">${priority}</span>`;
}

function topbarCopy() {
  const copy = {
    dashboard: ["Visão geral", "Controle financeiro, projetos e prioridades em um só lugar."],
    projects: ["Projetos", "Acompanhe valores, prazos, status e recebimentos por entrega."],
    details: ["Detalhes do projeto", "Etapas, tarefas e financeiro relacionados ao contrato."],
    clients: ["Clientes", "Contatos, vínculos comerciais e histórico de relacionamento."],
    finance: ["Financeiro", "Entradas, saídas, pendências e custos mensais da operação."],
    tasks: ["Tarefas", "Prioridades, prazos e status por projeto vinculado."],
  };
  return copy[state.route] || copy.dashboard;
}

function navButton(item, mobile = false) {
  const active = state.route === item.id || (state.route === "details" && item.id === "projects");
  return `
    <button class="nav-button ${active ? "active" : ""}" data-action="route" data-route="${item.id}">
      <span class="nav-indicator">${item.short}</span>
      <span>${mobile && item.label === "Financeiro" ? "Finanças" : item.label}</span>
    </button>
  `;
}

function renderLogin() {
  const isSupabaseAuth = auth.enabled;
  const title = isSupabaseAuth
    ? auth.mode === "signup"
      ? "Crie sua conta no SHIFT."
      : "Entre na sua central de controle."
    : "Entre na sua central de controle.";
  const subtitle = isSupabaseAuth
    ? auth.mode === "signup"
      ? "Seu workspace fica isolado por usuário, com autenticação real por e-mail e senha."
      : "Acesse seu workspace pessoal com autenticação real do Supabase."
    : "Acompanhe projetos, clientes, receitas, custos e tarefas com clareza para decidir o próximo movimento.";
  const primaryLabel = isSupabaseAuth ? (auth.mode === "signup" ? "Criar conta" : "Entrar") : "Entrar";

  app.innerHTML = `
    <main class="login-page">
      <section class="login-shell" aria-label="Acesso ao SHIFT">
        <div class="login-panel">
          ${logo()}
          <h1 class="login-title">${title}</h1>
          <p class="login-text">${subtitle}</p>
          ${
            isSupabaseAuth
              ? `
                <div class="auth-toggle">
                  <button class="filter-button ${auth.mode === "signin" ? "active" : ""}" type="button" data-action="auth-mode" data-mode="signin">Entrar</button>
                  <button class="filter-button ${auth.mode === "signup" ? "active" : ""}" type="button" data-action="auth-mode" data-mode="signup">Criar conta</button>
                </div>
              `
              : ""
          }
          <form id="loginForm">
            <div class="form-field">
              <label for="email">E-mail</label>
              <input class="input" id="email" type="email" value="${isSupabaseAuth ? "" : "ana@shift.app"}" autocomplete="email" required />
            </div>
            <div class="form-field">
              <label for="password">Senha</label>
              <input class="input" id="password" type="password" value="${isSupabaseAuth ? "" : "shift2026"}" autocomplete="${auth.mode === "signup" ? "new-password" : "current-password"}" required />
            </div>
            <div class="login-meta">
              <span>${isSupabaseAuth ? "Supabase Auth ativo" : "Acesso seguro"}</span>
              ${
                isSupabaseAuth
                  ? `<span>${auth.mode === "signup" ? "Use um e-mail válido para confirmar sua conta." : "Entre com seu e-mail e senha."}</span>`
                  : `<a href="#" data-action="login">Entrar com conta demo</a>`
              }
            </div>
            ${auth.message ? `<p class="login-alert">${auth.message}</p>` : ""}
            <button class="primary-button" type="submit">${primaryLabel}</button>
          </form>
        </div>
        <aside class="login-visual" aria-label="Indicadores da operação">
          <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1100&q=80" alt="Mesa com indicadores de gestão e análise de dados" />
          <div class="visual-panel">
            <h2>Operação organizada para crescer com segurança.</h2>
            <p>Recebimentos, tarefas e entregas alinhados em uma rotina simples de acompanhar.</p>
            <div class="visual-metrics">
              <div class="visual-metric"><strong>R$ 54k</strong><span>pipeline aberto</span></div>
              <div class="visual-metric"><strong>87%</strong><span>etapas no prazo</span></div>
              <div class="visual-metric"><strong>12</strong><span>tarefas críticas</span></div>
            </div>
          </div>
        </aside>
      </section>
    </main>
  `;
}

function shell(content) {
  const [title, subtitle] = topbarCopy();
  const profileName = auth.user?.email || "Ana Ribeiro";
  const profileRole = auth.enabled ? "Workspace pessoal" : "Gestora";
  return `
    <div class="app-shell">
      <aside class="sidebar">
        ${logo({ light: true })}
        <nav class="sidebar-nav" aria-label="Navegação principal">
          ${navItems.map((item) => navButton(item)).join("")}
        </nav>
        <div class="sidebar-footer">
          <div class="sidebar-card">
            <strong>Resumo de abril</strong>
            <span>${formatMoney(totals().estimatedProfit)} de lucro estimado com ${totals().pendingTasks} tarefas abertas.</span>
          </div>
        </div>
      </aside>
      <div class="workspace">
        <header class="mobile-header">
          ${logo()}
          <div class="mobile-header-actions">
            <button class="secondary-button" data-action="open-account">Conta</button>
            <button class="secondary-button" data-action="logout">Sair</button>
          </div>
        </header>
        <header class="topbar">
          <div>
            <p class="page-kicker">SHIFT</p>
            <h1 class="page-title">${title}</h1>
            <p class="page-subtitle">${subtitle}</p>
            ${api.lastError ? `<p class="page-alert">${api.lastError}</p>` : ""}
          </div>
          <div class="topbar-actions">
            <button class="secondary-button" data-action="open-new-project">Novo projeto</button>
            <button class="secondary-button" data-action="open-account">Minha conta</button>
            <span class="type-pill">${apiLabel()}</span>
            <button class="profile-chip" type="button" data-action="open-account">
              <span class="avatar"><img src="https://images.unsplash.com/photo-1551836022-deb4988cc6c0?auto=format&fit=crop&w=120&q=80" alt="Ana Ribeiro" /></span>
              <span><strong>${profileName}</strong><span>${profileRole}</span></span>
            </button>
          </div>
        </header>
        <main class="content">${content}</main>
      </div>
      <nav class="bottom-nav" aria-label="Navegação mobile">
        ${navItems.map((item) => navButton(item, true)).join("")}
      </nav>
      ${renderModal()}
    </div>
  `;
}

function renderModal() {
  if (state.modal === "newProject") return newProjectModal();
  if (state.modal === "receiptForm") return receiptFormModal();
  if (state.modal === "receiptPreview" && state.currentReceipt) return receiptPreviewModal(state.currentReceipt);
  if (state.modal === "clearFinance") return clearFinanceModal();
  if (state.modal === "account") return accountModal();
  return "";
}

function newProjectModal() {
  return `
    <div class="modal-backdrop" data-action="close-modal">
      <section class="modal" role="dialog" aria-modal="true" aria-labelledby="newProjectTitle" data-modal>
        <div class="modal-header">
          <div>
            <p class="page-kicker">Novo cadastro</p>
            <h2 id="newProjectTitle">Adicionar projeto</h2>
            <p>Registre uma entrega com cliente, valor, prazo e status inicial.</p>
          </div>
          <button class="ghost-button" type="button" data-action="close-modal">Fechar</button>
        </div>
        <form id="newProjectForm">
          <div class="modal-grid">
            <div class="form-field">
              <label for="projectName">Nome do projeto</label>
              <input class="input" id="projectName" name="name" required value="Implantação SHIFT Pro" />
            </div>
            <div class="form-field">
              <label for="projectClient">Cliente</label>
              <input class="input" id="projectClient" name="client" required value="Orion Studio" />
            </div>
            <div class="form-field">
              <label for="projectType">Tipo</label>
              <select class="select" id="projectType" name="type">
                <option>Web app</option>
                <option>Mobile app</option>
                <option>CRM</option>
                <option>Website</option>
                <option>Marketing</option>
              </select>
            </div>
            <div class="form-field">
              <label for="projectStatus">Status</label>
              <select class="select" id="projectStatus" name="status">
                <option>Planejamento</option>
                <option>Em andamento</option>
                <option>Em revisão</option>
              </select>
            </div>
            <div class="form-field">
              <label for="projectTotal">Valor total</label>
              <input class="input" id="projectTotal" name="total" type="number" min="0" step="500" required value="28000" />
            </div>
            <div class="form-field">
              <label for="projectDeadline">Prazo</label>
              <input class="input" id="projectDeadline" name="deadline" type="date" required value="2026-06-30" />
            </div>
          </div>
          <div class="modal-actions">
            <button class="secondary-button" type="button" data-action="close-modal">Cancelar</button>
            <button class="primary-button" type="submit">Cadastrar projeto</button>
          </div>
        </form>
      </section>
    </div>
  `;
}

function receiptFormModal() {
  const client = selectedReceiptClient();
  const suggestedAmount = suggestedReceiptAmount(client);

  return `
    <div class="modal-backdrop" data-action="close-modal">
      <section class="modal" role="dialog" aria-modal="true" aria-labelledby="receiptFormTitle" data-modal>
        <div class="modal-header">
          <div>
            <p class="page-kicker">Comprovante mensal</p>
            <h2 id="receiptFormTitle">Gerar comprovante</h2>
            <p>Preencha os dados do pagamento para emitir um comprovante pronto para PDF.</p>
          </div>
          <button class="ghost-button" type="button" data-action="close-modal">Fechar</button>
        </div>
        <form id="receiptForm">
          <div class="modal-grid">
            <div class="form-field">
              <label for="receiptClient">Cliente</label>
              <select class="select" id="receiptClient" name="company" data-input="receiptClientSelect" required>
                ${data.clients
                  .map(
                    (item) =>
                      `<option value="${item.company}" ${item.company === client.company ? "selected" : ""}>${item.company} - ${item.name}</option>`
                  )
                  .join("")}
              </select>
            </div>
            <div class="form-field">
              <label for="receiptProject">Projeto vinculado</label>
              <input class="input" id="receiptProject" name="project" required value="${client.project}" />
            </div>
            <div class="form-field">
              <label for="receiptMonth">Mês de referência</label>
              <input class="input" id="receiptMonth" name="referenceMonth" type="month" required value="2026-04" />
            </div>
            <div class="form-field">
              <label for="receiptDate">Data do pagamento</label>
              <input class="input" id="receiptDate" name="paymentDate" type="date" required value="2026-04-20" />
            </div>
            <div class="form-field">
              <label for="receiptAmount">Valor pago</label>
              <input class="input" id="receiptAmount" name="amount" type="number" min="0" step="50" required value="${suggestedAmount}" />
            </div>
            <div class="form-field">
              <label for="receiptMethod">Forma de pagamento</label>
              <select class="select" id="receiptMethod" name="method">
                <option>Pix</option>
                <option>Transferência bancária</option>
                <option>Boleto</option>
                <option>Cartão</option>
                <option>Dinheiro</option>
              </select>
            </div>
            <div class="form-field modal-grid-wide">
              <label for="receiptNotes">Observação</label>
              <textarea class="textarea" id="receiptNotes" name="notes">Pagamento referente ao acompanhamento mensal do projeto ${client.project}.</textarea>
            </div>
          </div>
          <div class="modal-actions">
            <button class="secondary-button" type="button" data-action="close-modal">Cancelar</button>
            <button class="primary-button" type="submit">Gerar comprovante</button>
          </div>
        </form>
      </section>
    </div>
  `;
}

function receiptPreviewModal(receipt) {
  return `
    <div class="modal-backdrop receipt-backdrop" data-action="close-modal">
      <section class="modal receipt-modal" role="dialog" aria-modal="true" aria-labelledby="receiptPreviewTitle" data-modal>
        <div class="modal-header no-print">
          <div>
            <p class="page-kicker">Comprovante gerado</p>
            <h2 id="receiptPreviewTitle">Pronto para salvar em PDF</h2>
            <p>Use a impressão do navegador e escolha a opção salvar como PDF.</p>
          </div>
          <button class="ghost-button" type="button" data-action="close-modal">Fechar</button>
        </div>

        <article class="receipt-paper print-surface">
          <header class="receipt-top">
            ${logo()}
            <div class="receipt-id">
              <span>Comprovante</span>
              <strong>${receipt.id}</strong>
            </div>
          </header>

          <div class="receipt-band">
            <span>Pagamento confirmado</span>
            <strong>${formatMoney(receipt.amount)}</strong>
          </div>

          <section class="receipt-intro">
            <h2>Comprovante de pagamento mensal</h2>
            <p>Declaramos o recebimento do pagamento abaixo, referente ao mês de ${receipt.referenceMonth}, vinculado à operação registrada no SHIFT.</p>
          </section>

          <section class="receipt-grid">
            <div><span>Cliente</span><strong>${receipt.clientName}</strong></div>
            <div><span>Empresa</span><strong>${receipt.company}</strong></div>
            <div><span>Telefone</span><strong>${receipt.phone}</strong></div>
            <div><span>Cidade</span><strong>${receipt.city}</strong></div>
            <div><span>Projeto</span><strong>${receipt.project}</strong></div>
            <div><span>Forma de pagamento</span><strong>${receipt.method}</strong></div>
            <div><span>Data do pagamento</span><strong>${receipt.paymentDate}</strong></div>
            <div><span>Data de emissão</span><strong>${receipt.issuedAt}</strong></div>
          </section>

          <section class="receipt-note">
            <span>Observação</span>
            <p>${receipt.notes}</p>
          </section>

          <footer class="receipt-footer">
            <div>
              <strong>SHIFT Gestão Operacional</strong>
              <span>Controle de projetos, clientes e financeiro</span>
            </div>
            <div class="receipt-signature">
              <span></span>
              <strong>Assinatura responsável</strong>
            </div>
          </footer>
        </article>

        <div class="modal-actions no-print">
          <button class="secondary-button" type="button" data-action="open-receipt" data-client="${receipt.company}">Novo com este cliente</button>
          <button class="primary-button" type="button" data-action="print-receipt">Imprimir / salvar PDF</button>
        </div>
      </section>
    </div>
  `;
}

function accountModal() {
  const email = auth.user?.email || auth.session?.user?.email || "Conta local";
  const authStatus = auth.enabled ? "Autenticado com Supabase" : "Sessão local";

  return `
    <div class="modal-backdrop" data-action="close-modal">
      <section class="modal" role="dialog" aria-modal="true" aria-labelledby="accountTitle" data-modal>
        <div class="modal-header">
          <div>
            <p class="page-kicker">Conta</p>
            <h2 id="accountTitle">Minha conta</h2>
            <p>Gerencie sua sessão e altere sua senha sem sair do workspace.</p>
          </div>
          <button class="ghost-button" type="button" data-action="close-modal">Fechar</button>
        </div>

        <div class="modal-grid">
          <div class="field-item">
            <span>E-mail</span>
            <strong>${email}</strong>
          </div>
          <div class="field-item">
            <span>Status</span>
            <strong>${authStatus}</strong>
          </div>
        </div>

        <form id="passwordForm">
          <div class="modal-grid">
            <div class="form-field modal-grid-wide">
              <label for="currentPassword">Senha atual</label>
              <input class="input" id="currentPassword" name="currentPassword" type="password" autocomplete="current-password" ${auth.enabled ? "required" : "disabled"} />
            </div>
            <div class="form-field">
              <label for="newPassword">Nova senha</label>
              <input class="input" id="newPassword" name="newPassword" type="password" autocomplete="new-password" ${auth.enabled ? "required" : "disabled"} />
            </div>
            <div class="form-field">
              <label for="confirmPassword">Confirmar nova senha</label>
              <input class="input" id="confirmPassword" name="confirmPassword" type="password" autocomplete="new-password" ${auth.enabled ? "required" : "disabled"} />
            </div>
          </div>
          <div class="modal-info">
            ${
              auth.enabled
                ? "A alteração de senha valida sua senha atual antes de gravar a nova."
                : "A troca de senha só está disponível quando o app usa Supabase Auth."
            }
          </div>
          ${state.accountMessage ? `<p class="login-alert modal-alert">${state.accountMessage}</p>` : ""}
          <div class="modal-actions">
            <button class="secondary-button" type="button" data-action="logout">Sair da conta</button>
            <button class="primary-button" type="submit" ${auth.enabled ? "" : "disabled"}>Alterar senha</button>
          </div>
        </form>
      </section>
    </div>
  `;
}

function clearFinanceModal() {
  const transactionCount = data.transactions.length;
  const monthlyCashCount = data.monthlyCash.length;
  const receiptCount = data.receipts.length;
  const totalCount = transactionCount + monthlyCashCount + receiptCount;

  return `
    <div class="modal-backdrop" data-action="close-modal">
      <section class="modal" role="dialog" aria-modal="true" aria-labelledby="clearFinanceTitle" data-modal>
        <div class="modal-header">
          <div>
            <p class="page-kicker">Limpeza financeira</p>
            <h2 id="clearFinanceTitle">Limpar lancamentos</h2>
            <p>Isso remove todos os lancamentos financeiros, o historico mensal e os comprovantes da conta logada.</p>
          </div>
          <button class="ghost-button" type="button" data-action="close-modal">Fechar</button>
        </div>

        <div class="modal-grid">
          <div class="field-item">
            <span>Lancamentos</span>
            <strong>${transactionCount}</strong>
          </div>
          <div class="field-item">
            <span>Resumo mensal</span>
            <strong>${monthlyCashCount}</strong>
          </div>
          <div class="field-item modal-grid-wide">
            <span>Comprovantes</span>
            <strong>${receiptCount}</strong>
          </div>
        </div>

        <p class="modal-info">
          Projetos, clientes e tarefas continuam intactos. ${totalCount ? "A exclusao tambem apaga esses registros no Supabase." : "Nao ha registros financeiros para remover neste momento."}
        </p>
        ${state.financeMessage ? `<p class="login-alert modal-alert">${state.financeMessage}</p>` : ""}

        <div class="modal-actions">
          <button class="secondary-button" type="button" data-action="close-modal">Cancelar</button>
          <button class="secondary-button danger-button" type="button" data-action="confirm-clear-finance" ${state.financeBusy || !totalCount ? "disabled" : ""}>
            ${state.financeBusy ? "Limpando..." : "Limpar tudo"}
          </button>
        </div>
      </section>
    </div>
  `;
}

function renderDashboard() {
  const summary = totals();
  const recentProjects = [...data.projects]
    .filter((project) => project.status !== "Concluído")
    .sort((a, b) => b.progress - a.progress)
    .slice(0, 4);
  const priorityTasks = data.tasks
    .filter((task) => task.status !== "Concluído")
    .sort((a, b) => priorityWeight(a.priority) - priorityWeight(b.priority))
    .slice(0, 5);

  return shell(`
    <section class="metric-grid" aria-label="Resumo da operação">
      ${metricCard("Total a receber", formatMoney(summary.totalPending), "Contratos em aberto", "orange")}
      ${metricCard("Recebido no mês", formatMoney(summary.receivedMonth), "Entradas confirmadas", "green")}
      ${metricCard("Despesas mensais", formatMoney(summary.expensesMonth), "Custos pagos e previstos", "red")}
      ${metricCard("Lucro estimado", formatMoney(summary.estimatedProfit), "Receita recebida menos saídas", "blue")}
      ${metricCard("Projetos em andamento", summary.runningProjects, "Entrega ativa", "cyan")}
      ${metricCard("Tarefas pendentes", summary.pendingTasks, "Ações abertas", "orange")}
    </section>

    <section class="section-grid">
      <div class="panel">
        <div class="panel-header">
          <div>
            <h2>Entradas e saídas</h2>
            <p>Comparativo dos últimos seis meses.</p>
          </div>
          <span class="type-pill">Mensal</span>
        </div>
        <div class="chart-wrap">
          <canvas id="cashChart" aria-label="Gráfico de entradas e saídas"></canvas>
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <div>
            <h2>Tarefas prioritárias</h2>
            <p>Itens que exigem atenção na semana.</p>
          </div>
        </div>
        <div class="list-stack">
          ${priorityTasks.map(taskRow).join("")}
        </div>
      </div>
    </section>

    <section class="section-grid">
      <div class="panel">
        <div class="panel-header">
          <div>
            <h2>Projetos recentes</h2>
            <p>Progresso, cliente e prazo das entregas ativas.</p>
          </div>
          <button class="ghost-button" data-action="route" data-route="projects">Ver todos</button>
        </div>
        <div class="list-stack">
          ${recentProjects.map(projectRow).join("")}
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <div>
            <h2>Recebimentos pendentes</h2>
            <p>Próximas entradas previstas.</p>
          </div>
        </div>
        <div class="list-stack">
          ${data.transactions
            .filter((item) => item.type === "Entrada" && item.status === "Pendente")
            .map(financeRow)
            .join("")}
        </div>
      </div>
    </section>
  `);
}

function metricCard(label, value, detail, accent) {
  return `
    <article class="metric-card">
      <div>
        <div class="metric-accent ${accent}"></div>
        <span>${label}</span>
      </div>
      <strong>${value}</strong>
      <small>${detail}</small>
    </article>
  `;
}

function projectRow(project) {
  return `
    <article class="project-row">
      <button data-action="details" data-project="${project.id}">
        <span class="row-title">${project.name}</span>
        <span class="row-meta">
          <span>${project.client}</span>
          <span>${project.deadline}</span>
          <span>${project.progress}% concluído</span>
        </span>
      </button>
      ${statusPill(project.status)}
    </article>
  `;
}

function taskRow(task) {
  return `
    <article class="task-row">
      <div>
        <span class="row-title">${task.title}</span>
        <span class="row-meta">
          <span>${task.project}</span>
          <span>${task.due}</span>
          ${priorityPill(task.priority)}
          ${statusPill(task.status)}
        </span>
      </div>
      <span class="task-check ${task.status === "Concluído" ? "done" : ""}" data-action="toggle-task" data-task="${task.id}" aria-hidden="true">${task.status === "Concluído" ? "✓" : ""}</span>
    </article>
  `;
}

function financeRow(item) {
  const moneyClass =
    item.type === "Saída" ? "money-negative" : item.status === "Pendente" ? "money-pending" : "money-positive";
  return `
    <article class="finance-row">
      <div>
        <span class="row-title">${item.description}</span>
        <span class="row-meta">
          <span>${item.date}</span>
          <span>${item.project}</span>
          ${statusPill(item.status)}
        </span>
      </div>
      <strong class="${moneyClass}">${formatMoney(item.amount)}</strong>
    </article>
  `;
}

function priorityWeight(priority) {
  return { Alta: 1, Média: 2, Baixa: 3 }[priority] || 4;
}

function renderProjects() {
  const filtered = filteredProjects();
  const filters = ["Todos", "Em andamento", "Planejamento", "Em revisão", "Concluído"];

  return shell(`
    <section class="toolbar" aria-label="Filtros de projetos">
      <label class="search-box">
        <span class="sr-only">Buscar projeto</span>
        <span class="search-dot" aria-hidden="true"></span>
        <input class="input" data-input="projectSearch" value="${state.projectSearch}" placeholder="Buscar por projeto, cliente ou tipo" />
      </label>
      <div class="filter-group">
        ${filters
          .map(
            (filter) =>
              `<button class="filter-button ${state.projectFilter === filter ? "active" : ""}" data-action="project-filter" data-filter="${filter}">${filter}</button>`
          )
          .join("")}
      </div>
    </section>

    <section class="panel">
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Projeto</th>
              <th>Cliente</th>
              <th>Tipo</th>
              <th>Valor total</th>
              <th>Recebido</th>
              <th>Pendente</th>
              <th>Status</th>
              <th>Prazo</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${filtered
              .map(
                (project) => `
                  <tr>
                    <td><strong>${project.name}</strong></td>
                    <td>${project.client}</td>
                    <td><span class="type-pill">${project.type}</span></td>
                    <td>${formatMoney(project.total)}</td>
                    <td>${formatMoney(project.received)}</td>
                    <td>${formatMoney(pendingValue(project))}</td>
                    <td>${statusPill(project.status)}</td>
                    <td>${project.deadline}</td>
                    <td><button class="table-action" data-action="details" data-project="${project.id}">Abrir</button></td>
                  </tr>
                `
              )
              .join("")}
          </tbody>
        </table>
      </div>
      <div class="mobile-card-list">
        ${filtered.map(projectCard).join("") || `<div class="empty-state">Nenhum projeto encontrado.</div>`}
      </div>
    </section>
  `);
}

function filteredProjects() {
  const search = state.projectSearch.trim().toLowerCase();
  return data.projects.filter((project) => {
    const matchesFilter = state.projectFilter === "Todos" || project.status === state.projectFilter;
    const matchesSearch = [project.name, project.client, project.type, project.status]
      .join(" ")
      .toLowerCase()
      .includes(search);
    return matchesFilter && matchesSearch;
  });
}

function projectCard(project) {
  return `
    <article class="entity-card">
      <div class="entity-card-header">
        <div>
          <h3>${project.name}</h3>
          <p>${project.client} · ${project.type}</p>
        </div>
        ${statusPill(project.status)}
      </div>
      <dl>
        <div><dt>Total</dt><dd>${formatMoney(project.total)}</dd></div>
        <div><dt>Recebido</dt><dd>${formatMoney(project.received)}</dd></div>
        <div><dt>Pendente</dt><dd>${formatMoney(pendingValue(project))}</dd></div>
        <div><dt>Prazo</dt><dd>${project.deadline}</dd></div>
      </dl>
      <div class="progress-wrap">
        <div class="progress-top"><span>Progresso</span><span>${project.progress}%</span></div>
        <div class="progress-bar"><span style="width:${project.progress}%"></span></div>
      </div>
      <button class="secondary-button" data-action="details" data-project="${project.id}">Abrir projeto</button>
    </article>
  `;
}

function renderDetails() {
  const project = data.projects.find((item) => item.id === state.selectedProjectId) || data.projects[0];
  const client = data.clients.find((item) => item.company === project.client);
  const relatedTasks = data.tasks.filter((task) => task.project === project.name);
  const relatedFinance = data.transactions.filter((item) => item.project === project.name);

  return shell(`
    <section class="detail-layout">
      <div class="detail-main">
        <button class="secondary-button" data-action="route" data-route="projects">Voltar para projetos</button>
        <article class="project-hero">
          <div class="project-hero-top">
            <div>
              <h2>${project.name}</h2>
              <p>${project.description}</p>
            </div>
            ${statusPill(project.status)}
          </div>
          <div class="progress-wrap">
            <div class="progress-top"><span>Progresso geral</span><span>${project.progress}%</span></div>
            <div class="progress-bar"><span style="width:${project.progress}%"></span></div>
          </div>
          <div class="field-grid">
            <div class="field-item"><span>Cliente</span><strong>${project.client}</strong></div>
            <div class="field-item"><span>Responsável</span><strong>${project.owner}</strong></div>
            <div class="field-item"><span>Prazo</span><strong>${project.deadline}</strong></div>
            <div class="field-item"><span>Valor total</span><strong>${formatMoney(project.total)}</strong></div>
            <div class="field-item"><span>Recebido</span><strong>${formatMoney(project.received)}</strong></div>
            <div class="field-item"><span>Pendente</span><strong>${formatMoney(pendingValue(project))}</strong></div>
          </div>
        </article>

        <section class="panel">
          <div class="panel-header">
            <div>
              <h2>Checklist de etapas</h2>
              <p>Marcos principais para fechar a entrega.</p>
            </div>
          </div>
          <div class="checklist">
            ${project.checklist
              .map(
                ([label, done]) => `
                  <div class="check-item">
                    <span class="check-box ${done ? "done" : ""}" aria-hidden="true">${done ? "✓" : ""}</span>
                    <strong>${label}</strong>
                    ${statusPill(done ? "Concluído" : "Pendente")}
                  </div>
                `
              )
              .join("")}
          </div>
        </section>
      </div>

      <aside class="detail-side">
        <section class="panel">
          <div class="panel-header">
            <div>
              <h2>Cliente vinculado</h2>
              <p>Contato principal e contexto de relacionamento.</p>
            </div>
          </div>
          <div class="list-stack">
            <article class="client-row">
              <div class="client-profile">
                <span class="client-avatar"><img src="${client?.avatar || data.clients[0].avatar}" alt="${client?.name || "Cliente"}" /></span>
                <div>
                  <span class="row-title">${client?.name || project.client}</span>
                  <span class="row-meta"><span>${client?.company || project.client}</span><span>${client?.phone || ""}</span></span>
                </div>
              </div>
            </article>
            <div class="client-notes">${client?.notes || "Cliente vinculado ao projeto."}</div>
            <button class="secondary-button" data-action="open-receipt" data-client="${client?.company || project.client}">Gerar comprovante mensal</button>
          </div>
        </section>

        <section class="panel">
          <div class="panel-header">
            <div>
              <h2>Financeiro relacionado</h2>
              <p>Movimentos ligados ao projeto.</p>
            </div>
          </div>
          <div class="list-stack">
            ${relatedFinance.map(financeRow).join("") || `<div class="empty-state">Sem lançamentos vinculados.</div>`}
          </div>
        </section>

        <section class="panel">
          <div class="panel-header">
            <div>
              <h2>Tarefas vinculadas</h2>
              <p>Ações abertas e concluídas.</p>
            </div>
          </div>
          <div class="list-stack">
            ${relatedTasks.map(taskRow).join("") || `<div class="empty-state">Sem tarefas vinculadas.</div>`}
          </div>
        </section>

        <section class="panel">
          <div class="panel-header">
            <div>
              <h2>Observações</h2>
              <p>${project.notes}</p>
            </div>
          </div>
        </section>
      </aside>
    </section>
  `);
}

function renderClients() {
  return shell(`
    <section class="clients-grid" aria-label="Lista de clientes">
      ${data.clients.map(clientCard).join("")}
    </section>
  `);
}

function clientCard(client) {
  return `
    <article class="client-card">
      <div class="client-card-header">
        <div class="client-profile">
          <span class="client-avatar"><img src="${client.avatar}" alt="${client.name}" /></span>
          <div>
            <h3>${client.name}</h3>
            <p>${client.company}</p>
          </div>
        </div>
        ${statusPill(client.status)}
      </div>
      <dl>
        <div><dt>Telefone</dt><dd>${client.phone}</dd></div>
        <div><dt>Cidade</dt><dd>${client.city}</dd></div>
        <div><dt>Projeto vinculado</dt><dd>${client.project}</dd></div>
        <div><dt>Status</dt><dd>${client.status}</dd></div>
      </dl>
      <div class="client-notes">${client.notes}</div>
      <button class="secondary-button" data-action="open-receipt" data-client="${client.company}">Gerar comprovante mensal</button>
    </article>
  `;
}

function renderFinance() {
  const filters = ["Todos", "Entrada", "Saída", "Pendente"];
  const filtered = data.transactions.filter((item) => {
    if (state.financeFilter === "Todos") return true;
    if (state.financeFilter === "Pendente") return item.status === "Pendente";
    return item.type === state.financeFilter;
  });
  const summary = totals();
  const pendingReceipts = data.transactions
    .filter((item) => item.type === "Entrada" && item.status === "Pendente")
    .reduce((sum, item) => sum + item.amount, 0);
  const monthlyCosts = Math.abs(
    data.transactions
      .filter((item) => item.category === "Custo mensal")
      .reduce((sum, item) => sum + item.amount, 0)
  );

  return shell(`
    <section class="finance-grid">
      ${metricCard("Entradas confirmadas", formatMoney(summary.receivedMonth), "Recebido em abril", "green")}
      ${metricCard("Saídas", formatMoney(summary.expensesMonth), "Pagas e previstas", "red")}
      ${metricCard("Recebimentos pendentes", formatMoney(pendingReceipts), "Parcelas próximas", "orange")}
      ${metricCard("Custos mensais", formatMoney(monthlyCosts), "Operação fixa", "blue")}
    </section>

    <section class="split-finance">
      <div class="panel">
        <div class="panel-header">
          <div>
            <h2>Resumo financeiro</h2>
            <p>Composição de entradas e custos por mês.</p>
          </div>
          <span class="type-pill">Fluxo</span>
        </div>
        <div class="chart-wrap small">
          <canvas id="financeChart" aria-label="Gráfico financeiro simples"></canvas>
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <div>
            <h2>Custos mensais</h2>
            <p>Despesas recorrentes da operação.</p>
          </div>
        </div>
        <div class="list-stack">
          ${
            data.transactions
              .filter((item) => item.category === "Custo mensal")
              .map(financeRow)
              .join("") || `<div class="empty-state">Nenhum custo mensal cadastrado.</div>`
          }
        </div>
      </div>
    </section>

    <section class="toolbar" aria-label="Filtros financeiros" style="margin-top:18px">
      <div class="filter-group">
        ${filters
          .map(
            (filter) =>
              `<button class="filter-button ${state.financeFilter === filter ? "active" : ""}" data-action="finance-filter" data-filter="${filter}">${filter}</button>`
          )
          .join("")}
      </div>
      <div class="toolbar-actions">
        <button class="secondary-button" data-action="open-receipt">Gerar comprovante</button>
        <button class="secondary-button danger-button" data-action="open-clear-finance">Limpar lançamentos</button>
      </div>
    </section>

    <section class="panel">
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Data</th>
              <th>Descrição</th>
              <th>Categoria</th>
              <th>Projeto</th>
              <th>Tipo</th>
              <th>Status</th>
              <th>Valor</th>
            </tr>
          </thead>
          <tbody>
            ${filtered
              .map(
                (item) => `
                <tr>
                  <td>${item.date}</td>
                  <td><strong>${item.description}</strong></td>
                  <td>${item.category}</td>
                  <td>${item.project}</td>
                  <td>${item.type}</td>
                  <td>${statusPill(item.status)}</td>
                  <td class="${item.amount < 0 ? "money-negative" : item.status === "Pendente" ? "money-pending" : "money-positive"}">${formatMoney(item.amount)}</td>
                </tr>
              `
              )
              .join("") || `<tr><td class="table-empty-cell" colspan="7">Nenhum lançamento encontrado.</td></tr>`}
          </tbody>
        </table>
      </div>
      <div class="mobile-card-list">
        ${filtered.map(financeEntityCard).join("") || `<div class="empty-state">Nenhum lanÃ§amento encontrado.</div>`}
      </div>
    </section>

    <section class="panel receipt-history">
      <div class="panel-header">
        <div>
          <h2>Comprovantes mensais</h2>
          <p>Comprovantes emitidos durante esta sessão.</p>
        </div>
        <button class="ghost-button" data-action="open-receipt">Novo comprovante</button>
      </div>
      <div class="list-stack">
        ${data.receipts.map(receiptHistoryRow).join("") || `<div class="empty-state">Nenhum comprovante emitido ainda.</div>`}
      </div>
    </section>
  `);
}

function financeEntityCard(item) {
  return `
    <article class="entity-card">
      <div class="entity-card-header">
        <div>
          <h3>${item.description}</h3>
          <p>${item.date} · ${item.project}</p>
        </div>
        ${statusPill(item.status)}
      </div>
      <dl>
        <div><dt>Categoria</dt><dd>${item.category}</dd></div>
        <div><dt>Tipo</dt><dd>${item.type}</dd></div>
        <div><dt>Valor</dt><dd>${formatMoney(item.amount)}</dd></div>
        <div><dt>Status</dt><dd>${item.status}</dd></div>
      </dl>
    </article>
  `;
}

function receiptHistoryRow(receipt) {
  return `
    <article class="finance-row">
      <div>
        <span class="row-title">${receipt.company} · ${receipt.referenceMonth}</span>
        <span class="row-meta">
          <span>${receipt.id}</span>
          <span>${receipt.project}</span>
          <span>${receipt.paymentDate}</span>
        </span>
      </div>
      <button class="table-action" data-action="view-receipt" data-receipt="${receipt.id}">${formatMoney(receipt.amount)}</button>
    </article>
  `;
}

function renderTasks() {
  const filters = ["Todos", "Pendente", "Concluído", "Atrasado"];
  const taskList = data.tasks.filter((task) => state.taskFilter === "Todos" || task.status === state.taskFilter);
  const lanes = ["Alta", "Média", "Baixa"];

  return shell(`
    <section class="toolbar" aria-label="Filtros de tarefas">
      <div class="filter-group">
        ${filters
          .map(
            (filter) =>
              `<button class="filter-button ${state.taskFilter === filter ? "active" : ""}" data-action="task-filter" data-filter="${filter}">${filter}</button>`
          )
          .join("")}
      </div>
    </section>

    <section class="task-board">
      ${lanes
        .map((lane) => {
          const laneTasks = taskList.filter((task) => task.priority === lane);
          return `
            <div class="task-lane">
              <div class="lane-header">
                <h2>Prioridade ${lane}</h2>
                <span class="lane-count">${laneTasks.length}</span>
              </div>
              ${laneTasks.map(taskCard).join("") || `<div class="empty-state">Nenhuma tarefa nesta prioridade.</div>`}
            </div>
          `;
        })
        .join("")}
    </section>
  `);
}

function taskCard(task) {
  return `
    <article class="task-card">
      <div class="task-card-top">
        <div>
          <h3>${task.title}</h3>
          <p>${task.project}</p>
        </div>
        <span class="task-check ${task.status === "Concluído" ? "done" : ""}" data-action="toggle-task" data-task="${task.id}" aria-hidden="true">${task.status === "Concluído" ? "✓" : ""}</span>
      </div>
      <div class="row-meta">
        ${priorityPill(task.priority)}
        ${statusPill(task.status)}
        <span>${task.due}</span>
      </div>
      <div class="task-card-footer">
        <span>Responsável: ${task.owner}</span>
        <button class="ghost-button" data-action="toggle-task" data-task="${task.id}">${task.status === "Concluído" ? "Reabrir" : "Concluir"}</button>
      </div>
    </article>
  `;
}

function createProjectFromForm(form) {
  const formData = new FormData(form);
  const name = String(formData.get("name") || "").trim();
  const client = String(formData.get("client") || "").trim();
  const type = String(formData.get("type") || "Web app").trim();
  const status = String(formData.get("status") || "Planejamento").trim();
  const total = Number(formData.get("total") || 0);
  const deadline = formatDatePt(String(formData.get("deadline") || ""));

  if (!name || !client || !total) return;

  const project = {
    id: uniqueProjectId(name),
    name,
    client,
    type,
    total,
    received: 0,
    status,
    deadline,
    progress: status === "Planejamento" ? 12 : 24,
    owner: "Ana Ribeiro",
    description: `Projeto cadastrado para ${client}, com foco em organização, entrega por etapas e acompanhamento financeiro.`,
    notes: "Projeto criado no protótipo. Próximo passo: detalhar escopo, responsáveis e marcos de entrega.",
    checklist: [
      ["Briefing inicial", true],
      ["Escopo aprovado", false],
      ["Primeira entrega", false],
      ["Revisão do cliente", false],
      ["Fechamento financeiro", false],
    ],
  };

  data.projects.unshift(project);
  const clientWasAdded = addClientIfMissing(client, name);
  state.selectedProjectId = project.id;
  state.route = "details";
  state.modal = null;
  return clientWasAdded ? ["projects", "clients"] : ["projects"];
}

function uniqueProjectId(name) {
  const base =
    name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") || "projeto";
  let id = base;
  let index = 2;
  while (data.projects.some((project) => project.id === id)) {
    id = `${base}-${index}`;
    index += 1;
  }
  return id;
}

function formatDatePt(value) {
  if (!value) return "30 Jun 2026";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  const months = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
  return `${String(date.getDate()).padStart(2, "0")} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

function addClientIfMissing(company, projectName) {
  const exists = data.clients.some((client) => client.company.toLowerCase() === company.toLowerCase());
  if (exists) return false;

  data.clients.unshift({
    name: "Contato principal",
    company,
    phone: "(11) 90000-0000",
    city: "São Paulo, SP",
    project: projectName,
    status: "Ativo",
    notes: "Cliente cadastrado automaticamente a partir de um novo projeto.",
    avatar:
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=160&q=80",
  });
  return true;
}

function toggleTaskStatus(taskId) {
  const task = data.tasks.find((item) => item.id === taskId);
  if (!task) return;
  task.status = task.status === "Concluído" ? "Pendente" : "Concluído";
  return ["tasks"];
}

function selectedReceiptClient() {
  const company = state.receiptClientCompany || data.clients[0].company;
  return data.clients.find((client) => client.company === company) || data.clients[0];
}

function suggestedReceiptAmount(client) {
  const transaction =
    data.transactions.find(
      (item) => item.project === client.project && item.type === "Entrada" && item.status === "Recebido"
    ) ||
    data.transactions.find((item) => item.project === client.project && item.type === "Entrada") ||
    null;
  return Math.abs(transaction?.amount || 3500);
}

function createReceiptFromForm(form) {
  const formData = new FormData(form);
  const company = String(formData.get("company") || "").trim();
  const client = data.clients.find((item) => item.company === company) || data.clients[0];
  const referenceMonthValue = String(formData.get("referenceMonth") || "2026-04");
  const paymentDateValue = String(formData.get("paymentDate") || "2026-04-20");
  const amount = Number(formData.get("amount") || 0);

  if (!company || !amount) return;

  const receipt = {
    id: nextReceiptId(referenceMonthValue),
    company: client.company,
    clientName: client.name,
    phone: client.phone,
    city: client.city,
    project: String(formData.get("project") || client.project).trim(),
    referenceMonth: formatReferenceMonth(referenceMonthValue),
    paymentDate: formatDatePt(paymentDateValue),
    issuedAt: formatDatePt("2026-04-20"),
    method: String(formData.get("method") || "Pix").trim(),
    amount,
    notes: String(formData.get("notes") || "Pagamento mensal registrado no SHIFT.").trim(),
  };

  data.receipts.unshift(receipt);
  state.currentReceipt = receipt;
  state.receiptClientCompany = client.company;
  state.modal = "receiptPreview";
  return ["receipts"];
}

function nextReceiptId(referenceMonthValue) {
  const monthCode = referenceMonthValue.replace("-", "") || "202604";
  const counter = String(state.receiptCounter).padStart(3, "0");
  state.receiptCounter += 1;
  data.counters = { receipt: state.receiptCounter };
  return `SHIFT-${monthCode}-${counter}`;
}

function formatReferenceMonth(value) {
  const [year, month] = value.split("-");
  const months = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
  ];
  const monthName = months[Number(month) - 1] || "Abril";
  return `${monthName} de ${year || "2026"}`;
}

function render() {
  if (!state.loggedIn) {
    renderLogin();
    return;
  }

  const views = {
    dashboard: renderDashboard,
    projects: renderProjects,
    details: renderDetails,
    clients: renderClients,
    finance: renderFinance,
    tasks: renderTasks,
  };

  app.innerHTML = (views[state.route] || renderDashboard)();
  window.requestAnimationFrame(() => {
    if (state.route === "dashboard") drawCashChart();
    if (state.route === "finance") drawFinanceChart();
  });
}

function drawCashChart() {
  const canvas = document.querySelector("#cashChart");
  if (!canvas) return;
  drawGroupedBars(canvas, data.monthlyCash, [
    { key: "in", label: "Entradas", color: "#138a5b" },
    { key: "out", label: "Saídas", color: "#e66e09" },
  ]);
}

function drawFinanceChart() {
  const canvas = document.querySelector("#financeChart");
  if (!canvas) return;
  drawGroupedBars(canvas, data.monthlyCash.slice(2), [
    { key: "in", label: "Entradas", color: "#1b2c43" },
    { key: "out", label: "Saídas", color: "#c2413a" },
  ]);
}

function drawGroupedBars(canvas, rows, series) {
  const ratio = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * ratio;
  canvas.height = rect.height * ratio;
  const ctx = canvas.getContext("2d");
  ctx.scale(ratio, ratio);
  ctx.clearRect(0, 0, rect.width, rect.height);

  if (!rows.length) {
    drawEmptyChartState(ctx, rect, "Sem lançamentos ainda");
    return;
  }

  const padding = { top: 24, right: 18, bottom: 44, left: 58 };
  const chartWidth = rect.width - padding.left - padding.right;
  const chartHeight = rect.height - padding.top - padding.bottom;
  const max = Math.max(...rows.flatMap((row) => series.map((item) => row[item.key])));

  if (!Number.isFinite(max) || max <= 0) {
    drawEmptyChartState(ctx, rect, "Sem dados suficientes");
    return;
  }

  const step = chartWidth / rows.length;
  const barWidth = Math.max(12, Math.min(24, step / 4));

  ctx.strokeStyle = "#e5e7eb";
  ctx.lineWidth = 1;
  ctx.fillStyle = "#6b7280";
  ctx.font = "12px Segoe UI, Arial";
  ctx.textBaseline = "middle";

  for (let i = 0; i <= 4; i += 1) {
    const y = padding.top + chartHeight - (chartHeight / 4) * i;
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(rect.width - padding.right, y);
    ctx.stroke();
    ctx.fillText(compactMoney.format((max / 4) * i), 8, y);
  }

  rows.forEach((row, index) => {
    const x = padding.left + step * index + step / 2;
    series.forEach((item, seriesIndex) => {
      const value = row[item.key];
      const height = (value / max) * chartHeight;
      const barX = x + (seriesIndex - 0.5) * (barWidth + 5);
      const barY = padding.top + chartHeight - height;
      ctx.fillStyle = item.color;
      roundRect(ctx, barX, barY, barWidth, height, 5);
      ctx.fill();
    });

    ctx.fillStyle = "#6b7280";
    ctx.textAlign = "center";
    ctx.fillText(row.month, x, rect.height - 18);
  });

  const legendX = rect.width - padding.right - 180;
  series.forEach((item, index) => {
    const x = legendX + index * 92;
    ctx.fillStyle = item.color;
    roundRect(ctx, x, 6, 12, 12, 3);
    ctx.fill();
    ctx.fillStyle = "#374151";
    ctx.textAlign = "left";
    ctx.fillText(item.label, x + 18, 12);
  });
}

function drawEmptyChartState(ctx, rect, message) {
  ctx.fillStyle = "#6b7280";
  ctx.font = "600 14px Segoe UI, Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(message, rect.width / 2, rect.height / 2);
}

function roundRect(ctx, x, y, width, height, radius) {
  const safeRadius = Math.min(radius, Math.abs(height) / 2, width / 2);
  ctx.beginPath();
  ctx.moveTo(x + safeRadius, y);
  ctx.arcTo(x + width, y, x + width, y + height, safeRadius);
  ctx.arcTo(x + width, y + height, x, y + height, safeRadius);
  ctx.arcTo(x, y + height, x, y, safeRadius);
  ctx.arcTo(x, y, x + width, y, safeRadius);
  ctx.closePath();
}

document.addEventListener("submit", async (event) => {
  if (event.target.id === "loginForm") {
    event.preventDefault();
    const email = String(event.target.querySelector("#email")?.value || "").trim();
    const password = String(event.target.querySelector("#password")?.value || "");

    if (auth.enabled) {
      auth.busy = true;
      setAuthMessage("");

      try {
        if (auth.mode === "signup") {
          const result = await signUpWithSupabase(email, password);
          if (result.session) {
            await fetchSupabaseUser();
            state.loggedIn = true;
            await loadRemoteState();
            await bootstrapUserWorkspace();
            state.route = "dashboard";
          } else {
            state.loggedIn = false;
          }
        } else {
          await signInWithSupabase(email, password);
          await fetchSupabaseUser();
          state.loggedIn = true;
          await loadRemoteState();
          await bootstrapUserWorkspace();
          state.route = "dashboard";
        }
      } catch (error) {
        clearSession();
        setAuthMessage(`Falha na autenticação: ${error.message || "erro desconhecido"}`);
        state.loggedIn = false;
      } finally {
        auth.busy = false;
      }
    } else {
      state.loggedIn = true;
      state.route = "dashboard";
    }

    render();
  }

  if (event.target.id === "newProjectForm") {
    event.preventDefault();
    const changedCollections = createProjectFromForm(event.target);
    await syncState(changedCollections);
    render();
  }

  if (event.target.id === "receiptForm") {
    event.preventDefault();
    const changedCollections = createReceiptFromForm(event.target);
    await syncState(changedCollections);
    render();
  }

  if (event.target.id === "passwordForm") {
    event.preventDefault();
    state.accountMessage = "";

    const currentPassword = String(event.target.querySelector("#currentPassword")?.value || "");
    const newPassword = String(event.target.querySelector("#newPassword")?.value || "");
    const confirmPassword = String(event.target.querySelector("#confirmPassword")?.value || "");

    if (!auth.enabled) {
      state.accountMessage = "A troca de senha está disponível apenas com Supabase Auth.";
      render();
      return;
    }

    if (newPassword.length < 8) {
      state.accountMessage = "A nova senha precisa ter pelo menos 8 caracteres.";
      render();
      return;
    }

    if (newPassword !== confirmPassword) {
      state.accountMessage = "A confirmação da nova senha não confere.";
      render();
      return;
    }

    if (currentPassword === newPassword) {
      state.accountMessage = "A nova senha precisa ser diferente da senha atual.";
      render();
      return;
    }

    try {
      await updateSupabasePassword(currentPassword, newPassword);
      state.accountMessage = "Senha alterada com sucesso.";
      event.target.reset();
    } catch (error) {
      state.accountMessage = `Falha ao alterar a senha: ${error.message || "erro desconhecido"}`;
    }

    render();
  }
});

document.addEventListener("click", async (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;

  if (target.classList.contains("modal-backdrop") && event.target !== target) {
    return;
  }

  if (action === "login") {
    event.preventDefault();
    state.loggedIn = true;
    state.route = "dashboard";
    render();
  }

  if (action === "logout") {
    if (auth.enabled) {
      await signOutFromSupabase();
      setAuthMessage("");
      replaceCollection("projects", []);
      replaceCollection("clients", []);
      replaceCollection("tasks", []);
      replaceCollection("transactions", []);
      replaceCollection("monthlyCash", []);
      replaceCollection("receipts", []);
      data.counters = { receipt: 1 };
    }
    state.loggedIn = false;
    state.modal = null;
    state.accountMessage = "";
    render();
  }

  if (action === "open-account") {
    state.accountMessage = "";
    state.modal = "account";
    render();
  }

  if (action === "auth-mode") {
    auth.mode = target.dataset.mode || "signin";
    setAuthMessage("");
    render();
  }

  if (action === "route") {
    state.route = target.dataset.route;
    render();
  }

  if (action === "open-new-project") {
    state.modal = "newProject";
    render();
  }

  if (action === "open-receipt") {
    state.receiptClientCompany = target.dataset.client || data.clients[0].company;
    state.modal = "receiptForm";
    render();
  }

  if (action === "open-clear-finance") {
    state.financeMessage = "";
    state.modal = "clearFinance";
    render();
  }

  if (action === "view-receipt") {
    state.currentReceipt = data.receipts.find((receipt) => receipt.id === target.dataset.receipt) || state.currentReceipt;
    state.modal = "receiptPreview";
    render();
  }

  if (action === "close-modal") {
    state.modal = null;
    render();
  }

  if (action === "print-receipt") {
    window.print();
  }

  if (action === "confirm-clear-finance") {
    if (state.financeBusy) return;

    state.financeBusy = true;
    state.financeMessage = "";
    render();

    const cleared = await clearFinancialRecords();
    state.financeBusy = false;

    if (cleared) {
      state.modal = null;
      state.route = "finance";
    } else {
      state.financeMessage = api.lastError || "Não foi possível limpar os lançamentos.";
    }

    render();
  }

  if (action === "details") {
    state.selectedProjectId = target.dataset.project;
    state.route = "details";
    render();
  }

  if (action === "project-filter") {
    state.projectFilter = target.dataset.filter;
    render();
  }

  if (action === "finance-filter") {
    state.financeFilter = target.dataset.filter;
    render();
  }

  if (action === "task-filter") {
    state.taskFilter = target.dataset.filter;
    render();
  }

  if (action === "toggle-task") {
    const changedCollections = toggleTaskStatus(target.dataset.task);
    await syncState(changedCollections);
    render();
  }
});

document.addEventListener("input", (event) => {
  const input = event.target.closest("[data-input]");
  if (!input) return;

  if (input.dataset.input === "projectSearch") {
    state.projectSearch = input.value;
    render();
    const nextInput = document.querySelector('[data-input="projectSearch"]');
    if (nextInput) {
      nextInput.focus();
      nextInput.setSelectionRange(nextInput.value.length, nextInput.value.length);
    }
  }

  if (input.dataset.input === "receiptClientSelect") {
    state.receiptClientCompany = input.value;
    state.modal = "receiptForm";
    render();
  }
});

window.addEventListener("resize", () => {
  if (!state.loggedIn) return;
  window.requestAnimationFrame(() => {
    if (state.route === "dashboard") drawCashChart();
    if (state.route === "finance") drawFinanceChart();
  });
});

async function startApp() {
  auth.enabled = hasSupabaseConfig();

  if (auth.enabled) {
    api.mode = "supabase";

    try {
      const hashSession = consumeAuthHash();
      if (hashSession) {
        persistSession(hashSession);
      } else {
        const storedSession = loadStoredSession();
        if (storedSession) {
          persistSession(storedSession);
        }
      }

      if (auth.session?.access_token && sessionExpiresSoon(auth.session)) {
        await refreshSupabaseSession();
      }

      if (auth.session?.access_token) {
        await fetchSupabaseUser();
        state.loggedIn = true;
        await loadRemoteState();
        await bootstrapUserWorkspace();
      } else {
        state.loggedIn = false;
        api.loading = false;
        api.available = true;
        api.mode = "supabase";
      }
    } catch (error) {
      clearSession();
      state.loggedIn = false;
      api.loading = false;
      api.available = false;
      api.mode = "local";
      setAuthMessage(`Falha na autenticação: ${error.message || "erro desconhecido"}`);
    }

    render();
    return;
  }

  await loadRemoteState();
  render();
}

startApp();

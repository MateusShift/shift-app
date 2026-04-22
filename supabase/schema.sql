-- SHIFT Supabase schema
-- MVP/prototipo: estas policies permitem acesso com anon key para o app funcionar direto no navegador.
-- Antes de ir para producao, troque por policies baseadas em Supabase Auth e usuario/organizacao.

create table if not exists public.projects (
  id text primary key,
  name text not null,
  client text not null,
  type text not null,
  total numeric not null default 0,
  received numeric not null default 0,
  status text not null,
  deadline text,
  progress integer not null default 0,
  owner text,
  description text,
  notes text,
  checklist jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.clients (
  company text primary key,
  name text not null,
  phone text,
  city text,
  project text,
  status text not null default 'Ativo',
  notes text,
  avatar text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.tasks (
  id text primary key,
  title text not null,
  project text,
  priority text not null default 'Media',
  status text not null default 'Pendente',
  due text,
  owner text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.transactions (
  id text primary key,
  date text,
  description text not null,
  category text,
  project text,
  type text not null,
  status text not null,
  amount numeric not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.monthly_cash (
  id text primary key,
  month text not null,
  in_value numeric not null default 0,
  out_value numeric not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.receipts (
  id text primary key,
  company text not null,
  client_name text not null,
  phone text,
  city text,
  project text,
  reference_month text not null,
  payment_date text not null,
  issued_at text not null,
  method text not null,
  amount numeric not null default 0,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_projects_updated_at on public.projects;
create trigger set_projects_updated_at
before update on public.projects
for each row execute function public.set_updated_at();

drop trigger if exists set_clients_updated_at on public.clients;
create trigger set_clients_updated_at
before update on public.clients
for each row execute function public.set_updated_at();

drop trigger if exists set_tasks_updated_at on public.tasks;
create trigger set_tasks_updated_at
before update on public.tasks
for each row execute function public.set_updated_at();

drop trigger if exists set_transactions_updated_at on public.transactions;
create trigger set_transactions_updated_at
before update on public.transactions
for each row execute function public.set_updated_at();

drop trigger if exists set_monthly_cash_updated_at on public.monthly_cash;
create trigger set_monthly_cash_updated_at
before update on public.monthly_cash
for each row execute function public.set_updated_at();

drop trigger if exists set_receipts_updated_at on public.receipts;
create trigger set_receipts_updated_at
before update on public.receipts
for each row execute function public.set_updated_at();

do $$
declare
  table_name text;
begin
  foreach table_name in array array['projects', 'clients', 'tasks', 'transactions', 'monthly_cash', 'receipts']
  loop
    execute format('alter table public.%I enable row level security', table_name);

    execute format('drop policy if exists "shift_read" on public.%I', table_name);
    execute format('drop policy if exists "shift_insert" on public.%I', table_name);
    execute format('drop policy if exists "shift_update" on public.%I', table_name);
    execute format('drop policy if exists "shift_delete" on public.%I', table_name);

    execute format('create policy "shift_read" on public.%I for select to anon, authenticated using (true)', table_name);
    execute format('create policy "shift_insert" on public.%I for insert to anon, authenticated with check (true)', table_name);
    execute format('create policy "shift_update" on public.%I for update to anon, authenticated using (true) with check (true)', table_name);
    execute format('create policy "shift_delete" on public.%I for delete to anon, authenticated using (true)', table_name);
  end loop;
end $$;

insert into public.projects
  (id, name, client, type, total, received, status, deadline, progress, owner, description, notes, checklist)
values
  (
    'portal-assinaturas',
    'Portal de Assinaturas B2B',
    'Nova Axis',
    'Web app',
    42000,
    26000,
    'Em andamento',
    '28 Mai 2026',
    68,
    'Marina Costa',
    'Painel para vendas recorrentes, controle de assinaturas, repasses e indicadores de retenção.',
    'Cliente aprovou o fluxo financeiro. Próxima reunião focada em permissões e relatório de inadimplência.',
    '[["Briefing e escopo", true], ["Protótipo navegável", true], ["Modelagem financeira", true], ["Integração de pagamentos", false], ["Homologação", false]]'::jsonb
  ),
  (
    'crm-imobiliario',
    'CRM Imobiliário Prime',
    'Haus & Co.',
    'CRM',
    36500,
    15000,
    'Planejamento',
    '14 Jun 2026',
    32,
    'Rafael Lima',
    'Central de leads, imóveis, pipeline comercial e agenda de visitas para time de corretores.',
    'Levantamento inicial concluído. Aguardando base final de contatos e regras de comissão.',
    '[["Mapear funil comercial", true], ["Definir permissões", true], ["Desenhar telas principais", false], ["Importar contatos", false], ["Treinamento interno", false]]'::jsonb
  ),
  (
    'campanha-growth',
    'Campanha Growth Q2',
    'Mova Saúde',
    'Marketing',
    18500,
    18500,
    'Concluído',
    '03 Abr 2026',
    100,
    'Lia Barros',
    'Campanha de aquisição com landing pages, automações, mídia paga e relatório executivo.',
    'Projeto entregue. Relatório final enviado com taxa de conversão acima da meta inicial.',
    '[["Plano de mídia", true], ["Landing pages", true], ["Automações", true], ["Otimizações", true], ["Relatório final", true]]'::jsonb
  ),
  (
    'app-operacional',
    'App Operacional Campo',
    'Volt Energy',
    'Mobile app',
    54000,
    24000,
    'Em revisão',
    '18 Jul 2026',
    51,
    'Igor Martins',
    'Aplicativo para inspeções em campo, checklist técnico, fotos, geolocalização e assinaturas digitais.',
    'Versão alfa em revisão técnica. Pendências concentradas em relatórios offline.',
    '[["Arquitetura mobile", true], ["Checklist técnico", true], ["Captura de fotos", true], ["Modo offline", false], ["Publicação assistida", false]]'::jsonb
  ),
  (
    'site-institucional',
    'Site Institucional Premium',
    'Atlas Legal',
    'Website',
    22500,
    12000,
    'Em andamento',
    '09 Mai 2026',
    74,
    'Clara Reis',
    'Website institucional com páginas de prática, artigos, captação qualificada e painel de edição.',
    'Conteúdo jurídico validado. Ajustes finais de performance e SEO técnico em andamento.',
    '[["Mapa do site", true], ["Design visual", true], ["CMS", true], ["SEO técnico", false], ["Go-live", false]]'::jsonb
  )
on conflict (id) do nothing;

insert into public.clients
  (company, name, phone, city, project, status, notes, avatar)
values
  ('Nova Axis', 'Marina Costa', '(11) 98234-1002', 'São Paulo, SP', 'Portal de Assinaturas B2B', 'Ativo', 'Contato objetivo, aprova entregas por etapas e prioriza previsibilidade financeira.', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80'),
  ('Haus & Co.', 'Rafael Lima', '(21) 97645-8821', 'Rio de Janeiro, RJ', 'CRM Imobiliário Prime', 'Ativo', 'Precisa de visão semanal de pipeline e datas de treinamento para equipe comercial.', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80'),
  ('Mova Saúde', 'Lia Barros', '(31) 98840-4420', 'Belo Horizonte, MG', 'Campanha Growth Q2', 'Concluído', 'Tem interesse em novo ciclo de mídia no segundo semestre.', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80'),
  ('Volt Energy', 'Igor Martins', '(41) 99112-6781', 'Curitiba, PR', 'App Operacional Campo', 'Ativo', 'Valida escopo com time técnico. Sensível a prazos de homologação.', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80'),
  ('Atlas Legal', 'Clara Reis', '(51) 98431-9010', 'Porto Alegre, RS', 'Site Institucional Premium', 'Ativo', 'Prefere revisões consolidadas e documentação simples para operação do CMS.', 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=160&q=80'),
  ('Boreal Foods', 'Thiago Nunes', '(85) 99230-4451', 'Fortaleza, CE', 'Painel de Custos Mensais', 'Pendente', 'Lead qualificado. Proposta enviada com previsão de início em maio.', 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=160&q=80')
on conflict (company) do nothing;

insert into public.tasks
  (id, title, project, priority, status, due, owner)
values
  ('task-inadimplencia', 'Fechar escopo de inadimplência', 'Portal de Assinaturas B2B', 'Alta', 'Pendente', '22 Abr 2026', 'Ana'),
  ('task-contrato', 'Revisar contrato de manutenção', 'CRM Imobiliário Prime', 'Alta', 'Atrasado', '18 Abr 2026', 'Ana'),
  ('task-relatorio', 'Enviar relatório executivo', 'Campanha Growth Q2', 'Média', 'Concluído', '19 Abr 2026', 'Lia'),
  ('task-offline', 'Validar fluxo offline', 'App Operacional Campo', 'Alta', 'Pendente', '24 Abr 2026', 'Igor'),
  ('task-seo', 'Ajustar SEO técnico', 'Site Institucional Premium', 'Média', 'Pendente', '26 Abr 2026', 'Clara'),
  ('task-custos', 'Atualizar custos fixos de abril', 'Operação SHIFT', 'Baixa', 'Pendente', '30 Abr 2026', 'Ana'),
  ('task-ata', 'Publicar ata da reunião', 'CRM Imobiliário Prime', 'Baixa', 'Concluído', '17 Abr 2026', 'Rafael')
on conflict (id) do nothing;

insert into public.transactions
  (id, date, description, category, project, type, status, amount)
values
  ('tx-001', '02 Abr 2026', 'Parcela 2 - Portal de Assinaturas', 'Receita', 'Portal de Assinaturas B2B', 'Entrada', 'Recebido', 12000),
  ('tx-002', '04 Abr 2026', 'Saldo final - Campanha Growth', 'Receita', 'Campanha Growth Q2', 'Entrada', 'Recebido', 8500),
  ('tx-003', '10 Abr 2026', 'Ferramentas SaaS', 'Custo mensal', 'Operação SHIFT', 'Saída', 'Pago', -2350),
  ('tx-004', '12 Abr 2026', 'Freelancer UX', 'Produção', 'CRM Imobiliário Prime', 'Saída', 'Pago', -4200),
  ('tx-005', '20 Abr 2026', 'Parcela 3 - App Operacional', 'Receita', 'App Operacional Campo', 'Entrada', 'Pendente', 14000),
  ('tx-006', '24 Abr 2026', 'Hospedagem e automações', 'Custo mensal', 'Operação SHIFT', 'Saída', 'Pendente', -1450),
  ('tx-007', '30 Abr 2026', 'Parcela final - Site Atlas', 'Receita', 'Site Institucional Premium', 'Entrada', 'Pendente', 10500)
on conflict (id) do nothing;

insert into public.monthly_cash
  (id, month, in_value, out_value)
values
  ('nov', 'Nov', 29000, 11800),
  ('dez', 'Dez', 34000, 15300),
  ('jan', 'Jan', 31000, 12900),
  ('fev', 'Fev', 46000, 18100),
  ('mar', 'Mar', 39500, 16400),
  ('abr', 'Abr', 45000, 8000)
on conflict (id) do nothing;

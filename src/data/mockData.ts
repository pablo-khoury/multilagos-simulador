import { Plan, AsaasConfig, DiagnosticSheetData } from '../types';

export const MULTILAGOS_INFO = {
  companyName: 'MULTILAGOS – NEGÓCIOS E TECNOLOGIA LTDA',
  brandName: 'MULTILAGOS',
  tagline: 'Negócios & Tecnologia',
  cnpj: '43.153.053/0001-55',
  address: 'Rua Rio de Janeiro, nº 243, sala 802, Centro, Belo Horizonte/MG',
  phone: '(22) 99902-0466',
  whatsapp: '5522999020466',
  email: 'pablo.khoury@multilagos.com.br',
  secondaryEmail: 'pablokhoury94@gmail.com',
  website: 'www.multilagos.com.br',
  partnerUrl: 'asaas.com/parceiros/multilagos',
  representativeName: 'Pablo Hans Miranda Khoury',
  representativeCpf: '133.863.187-03',
  representativeRole: 'Diretor / Sócio-Administrador',
};

export const ASAAS_TRANSACTION_RATES = [
  { method: 'Boleto bancário', rate: 'R$ 1,89', detail: 'Por transação recebida. Sem custo de emissão ou cancelamento.' },
  { method: 'Pix', rate: 'R$ 0,99', detail: 'Por transação recebida. Liquidação imediata na conta digital.' },
  { method: 'Cartão de débito', rate: 'R$ 0,35 + 1,89%', detail: 'Por transação recebida.' },
  { method: 'Cartão de crédito à vista', rate: 'R$ 0,29 + 2,93%', detail: 'Por transação. Parcelado (2 a 21x): sob consulta.' },
];

export const DEFAULT_ASAAS_CONFIG: AsaasConfig = {
  apiKey: '$aact_YTU5YTE0M2M2N2I4MTliNjc0OTQ1NjgzMzFiMzMzMjM6OjAwMDAwMDAwMDAwMDAwNzE0NTg6OiRhYWNoXzM0OTYwMmE3LWMxZDMtNDcxOS1iMDYzLTBmNWE5NDk0MzE4NQ==',
  environment: 'sandbox',
  approvedRatePerLiquidation: 0.99,
  webhookUrl: 'https://www.multilagos.com.br/api/webhooks/asaas',
  autoIssueNfse: true,
  erpIntegration: 'omie',
};

// ESTEIRA 1: Implementação Asaas (Tabela Oficial do Documento da Proposta)
export const ASAAS_PLANS: Plan[] = [
  {
    id: 'essencial',
    track: 'asaas',
    name: 'Essencial',
    headline: 'Conta digital, cobrança automatizada e gestão financeira',
    baseMonthlyPrice: 99,
    baseSetupPrice: 750,
    idealFor: 'Pequenas operações que precisam padronizar recebíveis e sair do manual',
    sla: 'SLA de Atendimento em até 8h úteis',
    features: [
      'Consultoria de setup inicial',
      'Treinamento da equipe',
      'Migração da base de clientes',
      'Régua de cobrança completa',
      'Fatura personalizada',
    ],
  },
  {
    id: 'pro',
    track: 'asaas',
    name: 'PRO',
    headline: 'Tudo do Essencial + Emissão de Nota Fiscal de Serviço (NFS-e) automatizada',
    baseMonthlyPrice: 379,
    baseSetupPrice: 2500,
    recommended: true,
    badge: 'Mais Indicado',
    idealFor: 'A maioria dos negócios de serviços e recorrência que precisam de automação fiscal',
    sla: 'SLA Prioritário em até 4h úteis',
    features: [
      'Consultoria de setup inicial',
      'Treinamento da equipe',
      'Migração da base de clientes',
      'Régua de cobrança completa',
      'Fatura personalizada',
      'Nota fiscal de serviço automática (NFS-e)',
    ],
  },
  {
    id: 'performance',
    track: 'asaas',
    name: 'Performance',
    headline: 'Tudo do PRO + Split de Pagamento, Integração com ERPs e Dashboard',
    baseMonthlyPrice: 599,
    baseSetupPrice: 3500,
    idealFor: 'Empresas em expansão que utilizam ERP e exigem gestão financeira contínua',
    sla: 'SLA Crítico em até 1 hora',
    features: [
      'Consultoria de setup inicial',
      'Treinamento da equipe',
      'Migração da base de clientes',
      'Régua de cobrança completa',
      'Fatura personalizada',
      'Nota fiscal de serviço automática (NFS-e)',
      'Split de pagamento automático',
      'Integração com ERPs (Omie, Conta Azul, etc.)',
      'Dashboard e BI avançado',
      'Consultoria estratégica mensal com Pablo Khoury',
    ],
  },
  {
    id: 'personalizado',
    track: 'asaas',
    name: 'Personalizado',
    headline: 'Integrações necessárias, fluxos personalizados de processos, processos de onboarding e etc.',
    baseMonthlyPrice: 950,
    baseSetupPrice: 4800,
    idealFor: 'Integrações necessárias, fluxos personalizados de processos, processos de onboarding e etc.',
    sla: 'SLA Imediato com Gerente de Contas Dedicado',
    features: [
      'Consultoria de setup inicial',
      'Treinamento da equipe',
      'Migração da base de clientes',
      'Régua de cobrança completa',
      'Fatura personalizada',
      'Nota fiscal de serviço automática (NFS-e)',
      'Split de pagamento automático',
      'Integrações necessárias',
      'Fluxos personalizados de processos',
      'Processos de onboarding e etc.',
      'Consultoria estratégica sob medida com Pablo Khoury',
    ],
  },
];

// TABELA OFICIAL DE PRECIFICAÇÃO POR FAIXA DE CLIENTES (Ajustável no Painel de Configurações)
export const DEFAULT_CLIENT_PRICING_TIERS: import('../types').ClientPricingTier[] = [
  {
    id: 'tier-100',
    minClients: 1,
    maxClients: 100,
    label: '1 a 100 clientes',
    plans: {
      essencial: { monthlyPrice: 99, setupPrice: 750 },
      pro: { monthlyPrice: 379, setupPrice: 2500 },
      performance: { monthlyPrice: 599, setupPrice: 3500 },
      personalizado: { monthlyPrice: 950, setupPrice: 4800 },
    },
  },
  {
    id: 'tier-300',
    minClients: 101,
    maxClients: 300,
    label: '101 a 300 clientes',
    plans: {
      essencial: { monthlyPrice: 149, setupPrice: 950 },
      pro: { monthlyPrice: 449, setupPrice: 2800 },
      performance: { monthlyPrice: 699, setupPrice: 3900 },
      personalizado: { monthlyPrice: 1150, setupPrice: 5200 },
    },
  },
  {
    id: 'tier-500',
    minClients: 301,
    maxClients: 500,
    label: '301 a 500 clientes',
    plans: {
      essencial: { monthlyPrice: 199, setupPrice: 1250 },
      pro: { monthlyPrice: 549, setupPrice: 3200 },
      performance: { monthlyPrice: 849, setupPrice: 4400 },
      personalizado: { monthlyPrice: 1350, setupPrice: 5800 },
    },
  },
  {
    id: 'tier-1000',
    minClients: 501,
    maxClients: 1000,
    label: '501 a 1.000 clientes',
    plans: {
      essencial: { monthlyPrice: 299, setupPrice: 1650 },
      pro: { monthlyPrice: 699, setupPrice: 3800 },
      performance: { monthlyPrice: 1099, setupPrice: 5200 },
      personalizado: { monthlyPrice: 1650, setupPrice: 6800 },
    },
  },
  {
    id: 'tier-2500',
    minClients: 1001,
    maxClients: 2500,
    label: '1.001 a 2.500 clientes',
    plans: {
      essencial: { monthlyPrice: 449, setupPrice: 2200 },
      pro: { monthlyPrice: 949, setupPrice: 4800 },
      performance: { monthlyPrice: 1499, setupPrice: 6500 },
      personalizado: { monthlyPrice: 2250, setupPrice: 8500 },
    },
  },
  {
    id: 'tier-5000',
    minClients: 2501,
    maxClients: 5000,
    label: '2.501 a 5.000 clientes',
    plans: {
      essencial: { monthlyPrice: 599, setupPrice: 2800 },
      pro: { monthlyPrice: 1290, setupPrice: 5800 },
      performance: { monthlyPrice: 1990, setupPrice: 7900 },
      personalizado: { monthlyPrice: 2950, setupPrice: 10500 },
    },
  },
  {
    id: 'tier-10000',
    minClients: 5001,
    maxClients: 10000,
    label: '5.001 a 10.000 clientes',
    plans: {
      essencial: { monthlyPrice: 849, setupPrice: 3600 },
      pro: { monthlyPrice: 1890, setupPrice: 7500 },
      performance: { monthlyPrice: 2790, setupPrice: 9800 },
      personalizado: { monthlyPrice: 3900, setupPrice: 13500 },
    },
  },
  {
    id: 'tier-plus',
    minClients: 10001,
    maxClients: 999999,
    label: 'Acima de 10.000 clientes',
    plans: {
      essencial: { monthlyPrice: 1290, setupPrice: 4800 },
      pro: { monthlyPrice: 2690, setupPrice: 9800 },
      performance: { monthlyPrice: 3990, setupPrice: 13500 },
      personalizado: { monthlyPrice: 5800, setupPrice: 18000 },
    },
  },
];

// ESTEIRA 2: Multicobrança (Tabela Oficial do Documento da Proposta de Multicobrança)
export const MULTICOBRANCA_PLANS: Plan[] = [
  {
    id: 'regua-1k',
    track: 'regua-n8n',
    name: '1.000',
    headline: 'Até 1.000 mensagens automáticas/mês pelo WhatsApp',
    baseMonthlyPrice: 179,
    baseSetupPrice: 650,
    clientPortfolioMonthlyPrice: 119,
    clientPortfolioSetupPrice: 650,
    messageQuota: 1000,
    idealFor: 'Operações com até 300 clientes ativos',
    sla: 'SLA em até 8h úteis',
    features: [
      'Lembretes antes do vencimento e aviso no dia do vencimento',
      'Cobranças e acompanhamento (follow-up) automáticos após o atraso',
      'Envio pelo WhatsApp da própria empresa',
      'Integração com o seu sistema de pagamento atual',
      'Configuração da estratégia e textos validados antes da ativação',
      'Custos da Meta (WhatsApp) incluídos na mensalidade',
    ],
  },
  {
    id: 'regua-3k',
    track: 'regua-n8n',
    name: '3.000',
    headline: 'Até 3.000 mensagens automáticas/mês pelo WhatsApp',
    baseMonthlyPrice: 299,
    baseSetupPrice: 950,
    clientPortfolioMonthlyPrice: 199,
    clientPortfolioSetupPrice: 950,
    messageQuota: 3000,
    recommended: true,
    badge: 'Popular',
    idealFor: 'Empresas em crescimento com até 1.000 contratos',
    sla: 'SLA Prioritário em até 4h úteis',
    features: [
      'Lembretes antes do vencimento e aviso no dia do vencimento',
      'Cobranças e acompanhamento (follow-up) automáticos após o atraso',
      'Envio pelo WhatsApp da própria empresa',
      'Integração com o seu sistema de pagamento atual',
      'Configuração da estratégia e textos validados antes da ativação',
      'Custos da Meta (WhatsApp) incluídos na mensalidade',
    ],
  },
  {
    id: 'regua-5k',
    track: 'regua-n8n',
    name: '5.000',
    headline: 'Até 5.000 mensagens automáticas/mês pelo WhatsApp',
    baseMonthlyPrice: 499,
    baseSetupPrice: 1400,
    clientPortfolioMonthlyPrice: 329,
    clientPortfolioSetupPrice: 1400,
    messageQuota: 5000,
    idealFor: 'Operações robustas com cobrança parcelada ou recorrente',
    sla: 'SLA Prioritário em até 2h úteis',
    features: [
      'Lembretes antes do vencimento e aviso no dia do vencimento',
      'Cobranças e acompanhamento (follow-up) automáticos após o atraso',
      'Envio pelo WhatsApp da própria empresa',
      'Integração com o seu sistema de pagamento atual',
      'Configuração da estratégia e textos validados antes da ativação',
      'Custos da Meta (WhatsApp) incluídos na mensalidade',
    ],
  },
  {
    id: 'regua-10k',
    track: 'regua-n8n',
    name: '10.000',
    headline: 'Até 10.000 mensagens automáticas/mês pelo WhatsApp',
    baseMonthlyPrice: 999,
    baseSetupPrice: 1900,
    clientPortfolioMonthlyPrice: 599,
    clientPortfolioSetupPrice: 1900,
    messageQuota: 10000,
    idealFor: 'Grandes carteiras com carnês, mensalidades e alto fluxo',
    sla: 'SLA Crítico em até 1 hora',
    features: [
      'Lembretes antes do vencimento e aviso no dia do vencimento',
      'Cobranças e acompanhamento (follow-up) automáticos após o atraso',
      'Envio pelo WhatsApp da própria empresa',
      'Integração com o seu sistema de pagamento atual',
      'Configuração da estratégia e textos validados antes da ativação',
      'Custos da Meta (WhatsApp) incluídos na mensalidade',
    ],
  },
];

export const ALL_INITIAL_PLANS: Plan[] = [...ASAAS_PLANS, ...MULTICOBRANCA_PLANS];

// Módulos oficiais do ERP Clube Control (24 módulos em 5 grupos)
export const ERP_CLUBE_CONTROL_MODULE_GROUPS = [
  {
    group: 'Associados e Relacionamento',
    modules: ['Associados', 'CRM / Interessados', 'Planos', 'Adesão Online', 'Ficha Médica', 'Portal do Associado'],
  },
  {
    group: 'Financeiro',
    modules: ['Contribuições', 'Financeiro', 'Conciliação Bancária (OFX)', 'Patrimônio'],
  },
  {
    group: 'Comunicação',
    modules: ['WhatsApp', 'Notificações', 'Boletins e Comunicados'],
  },
  {
    group: 'Documentos e Governança',
    modules: ['Documentos', 'Geração de Documentos', 'Votações e Pesquisas', 'Assembleias e Atas', 'Ocorrências'],
  },
  {
    group: 'Gestão e Institucional',
    modules: ['Calendário', 'Metas / OKRs', 'Relatórios', 'Achados e Perdidos', 'Institucional', 'Painel do Gestor'],
  },
];

// Preset Oficial do Projeto Personalizado: Transformação Digital, Cobrança Automatizada & ERP Clube Control
export const SPEC_PERSONALIZADO_PRESET: import('../types').CustomProjectConfig = {
  templateId: 'spec-clube-control',
  projectTitle: 'Transformação Digital e Automação de Processos',
  projectSubtitle: 'Implantação em duas etapas: digitalização da base de dados e automação de cobranças, seguidos do ERP Clube Control.',
  targetAudienceLabel: 'Base estimada em ~1.200 sócios e 2.400+ documentos físicos (fichas e títulos)',
  whatsappIncludedQuota: 1000,
  stages: [
    {
      stageLabel: 'Etapa 1',
      title: 'Digitalização da Base de Dados e Automação de Cobranças',
      durationLabel: '60 dias (Meses 1 e 2)',
      tablePrice: 2200,
      deliverables: [
        'Marco 1A · Dados: Levantamento e digitalização de ~2.400 arquivos (fichas e títulos), priorizando sócios ativos nos primeiros 30 dias',
        'Marco 1A · Planilha mestra consolidada, validação compartilhada e Google Drive organizado (incluindo pasta dedicada para contabilidade)',
        'Marco 1B · Financeiro: Implantação da Conta Digital Asaas (requer ata registrada em cartório), configuração de cobranças e importação da base validada',
        'Marco 1B · Régua automatizada (SMS e e-mail gratuitos no fluxo; WhatsApp API oficial com até 1.000 msgs/mês inclusas), Google Agenda e treinamento',
      ],
    },
    {
      stageLabel: 'Etapa 2',
      title: 'ERP Clube Control (24 Módulos) & Gestão Contínua',
      durationLabel: '45 a 60 dias (Meses 3 e 4)',
      tablePrice: 1800,
      deliverables: [
        'Marco 2A · Setup (Mês 3): Implantação do ERP Clube Control com 24 módulos, usuários e associados ilimitados, backup automático diário e suporte humano via WhatsApp',
        'Marco 2A · Importação da base validada, plano de contas, conciliação bancária OFX, integração Asaas, fluxos e parâmetros do clube',
        'Marco 2B · Go-live (Mês 4): Testes finais, capacitação completa da equipe, entrada em produção e portais do clube no ar (Portal do Associado e Adesão Online)',
        'Gestão Multilagos contínua pós go-live: acompanhamento, ajustes operacionais, indicadores e apoio estratégico à diretoria',
      ],
    },
  ],
  monthlyPhases: [
    {
      serviceName: 'Cobrança automatizada',
      includes: 'Conta Asaas, régua e 1.000 msgs de WhatsApp/mês',
      startMonthLabel: 'Mês 2',
      monthlyAmount: 179,
    },
    {
      serviceName: 'ERP Clube Control',
      includes: '24 módulos, usuários e associados ilimitados',
      startMonthLabel: 'Mês 3',
      monthlyAmount: 350,
    },
    {
      serviceName: 'Gestão Multilagos',
      includes: 'Gestão tecnológica e apoio estratégico',
      startMonthLabel: 'Mês 4',
      monthlyAmount: 199,
    },
  ],
  multilagosResponsibilities: [
    'Implantação do Asaas, do ERP Clube Control e do Google Workspace',
    'Digitalização e estruturação da base; validação com os dados disponíveis',
    'Desenho e operação técnica da régua de cobrança (WhatsApp, e-mail e SMS)',
    'Treinamento da equipe da contratante e apoio estratégico à diretoria (indicadores e recomendações)',
    'A Multilagos não faz contato direto com os sócios/clientes finais (mensagens disparadas pelo sistema em nome do clube)',
  ],
  clientResponsibilities: [
    'Contato direto com os sócios: visitas, busca ativa e confirmação de dados cadastrais',
    'Validar dados e informações sempre que a Multilagos acionar a equipe',
    'Indicar responsáveis na equipe para dúvidas cadastrais e aprovações operacionais',
    'Decisões sobre negociação, regras de cobrança e operação diária com a equipe treinada',
    'Fornecer ata registrada em cartório e documentos societários para abertura da conta Asaas',
  ],
  premisesAndNotes: [
    'Atualização cadastral: iniciada na Etapa 1, contínua e sem data de término; não trava as entregas das etapas.',
    'Digitalização prioriza os sócios ativos nos primeiros 30 dias; restante do acervo segue em sequência.',
    'Início da Etapa 2 (ERP Clube Control) depende da base importável e da cobrança em operação; prazo estimado de 45 a 60 dias.',
    'Custos operacionais Asaas: R$ 0,99 por Pix recebido; e-mail e SMS gratuitos no fluxo; WhatsApp API oficial até 1.000 msgs/mês inclusas (acima disso, planos escaláveis).',
    'Desconto de pontualidade (até o dia 05) incide apenas sobre as mensalidades recorrentes, mantendo intactos a entrada e as parcelas da implantação.',
  ],
};

export const SPEC_PERSONALIZADO_SERVICES: import('../types').ContractServiceItem[] = [
  {
    id: 'serv-spec-etapa1',
    name: 'Etapa 1 · Digitalização da Base + Asaas & Régua de Cobrança (1.000 msgs/mês)',
    category: 'asaas',
    planId: 'personalizado',
    setupPrice: 2200,
    monthlyPrice: 179,
    description:
      'Digitalização de ~2.400 arquivos, planilha mestra, Google Drive organizado (com pasta para contabilidade), conta Asaas e régua automatizada (SMS, e-mail e WhatsApp até 1.000 msgs/mês). Mensalidade inicia no Mês 2.',
    features: SPEC_PERSONALIZADO_PRESET.stages[0].deliverables,
  },
  {
    id: 'serv-spec-etapa2',
    name: 'Etapa 2 · ERP Clube Control (24 Módulos · Usuários e Sócios Ilimitados)',
    category: 'consultoria',
    planId: 'personalizado',
    setupPrice: 1800,
    monthlyPrice: 350,
    description:
      'Implantação completa do ERP Clube Control com 24 módulos integrados ao Asaas, Portal do Associado, Carteirinha QR Code, Conciliação Bancária OFX e backup diário. Mensalidade inicia no Mês 3.',
    features: SPEC_PERSONALIZADO_PRESET.stages[1].deliverables.slice(0, 3),
  },
  {
    id: 'serv-spec-gestao',
    name: 'Gestão Tecnológica e Apoio Estratégico Multilagos',
    category: 'custom',
    planId: 'personalizado',
    setupPrice: 0,
    monthlyPrice: 199,
    description:
      'Acompanhamento contínuo, ajustes operacionais, indicadores para diretoria e suporte estratégico após o Go-Live. Mensalidade inicia no Mês 4.',
    features: [
      'Gestão tecnológica contínua e apoio estratégico à diretoria',
      'Acompanhamento de indicadores e recomendações de cobrança',
    ],
  },
];

export const SPEC_PERSONALIZADO_FEATURES: string[] = [
  'Etapa 1 (60 dias): Digitalização de ~2.400 arquivos (prioridade sócios ativos nos 1ºs 30 dias)',
  'Planilha mestra consolidada + Google Drive organizado (inclui pasta dedicada para contabilidade)',
  'Conta Digital Asaas + Régua de Cobrança (SMS/e-mail gratuitos no fluxo e 1.000 msgs WhatsApp/mês)',
  'Etapa 2 (45 a 60 dias · Meses 3 e 4): Implantação completa do ERP Clube Control (24 módulos)',
  'Usuários e associados ilimitados, backup automático diário e suporte humano via WhatsApp',
  'Portal do Associado, Adesão Online, Carteirinha Digital QR Code e Ficha Médica',
  'Conciliação Bancária (OFX), Patrimônio, Assembleias/Atas, Votações Online e Painel do Gestor',
  'Gestão tecnológica contínua e apoio estratégico Multilagos (início da cobrança escalonada: Mês 2 / Mês 3 / Mês 4)',
];

// Dados iniciais de exemplo fiéis ao Print da Planilha do Usuário
export const INITIAL_DIAGNOSTIC_SHEET: DiagnosticSheetData = {
  companyName: 'Minha Empresa Ltda',
  segment: 'Prestação de Serviços',
  monthlyRevenue: 30000,
  clientCount: 130,
  delinquentClientCount: 10,
  delinquencyInputMode: 'count',
  delinquencyInputPercent: 7.69,
  newClientsPerMonth: 5,
  churnClientsPerMonth: 3,
  issuesNfse: 'sim',
  hasCommissionOrSplit: 'sim',
  billingModel: 'recorrente',
  financialTeamSize: 3,
  paymentMethods: {
    pix: true,
    pixFee: 1.50,
    pixFeeType: 'fixed',
    boleto: true,
    boletoFee: 3.50,
    creditCard: true,
    creditCardFee: 3.99,
    debitCard: false,
    debitCardFee: 1.99,
  },
  currentSystem: 'Planilhas e ERP',
  collectionMethodNotes: 'Cobrança manual por WhatsApp e conferência de extrato',
  hoursSpentPerWeek: 10,
  reductionGoalPercent: 80,
  generalNotes: 'Cliente busca otimizar a equipe de faturamento, padronizar a emissão fiscal de NFS-e e reduzir atrasos nas mensalidades.',
};

// CONTRATO MESTRE OFICIAL (MSA)
export const MASTER_CONTRACT_FULL_TEXT = {
  title: 'Contrato Mestre de Prestação de Serviços',
  subtitle: 'Consultoria, tecnologia e gestão de cobranças',
  version: '2.0 (Oficial Atualizado)',
  codePrefix: 'MSA-2026',
  parties: {
    contractor: {
      companyName: 'MULTILAGOS – NEGÓCIOS E TECNOLOGIA LTDA',
      cnpj: '43.153.053/0001-55',
      address: 'Rua Rio de Janeiro, nº 243, sala 802, Centro, Belo Horizonte/MG',
      representative: 'Pablo Hans Miranda Khoury',
      cpf: '133.863.187-03',
      channels: 'pablo.khoury@multilagos.com.br / (22) 99902-0466',
    },
  },
  preamble: 'As partes, doravante "Partes", celebram este Contrato Mestre ("Contrato"), que reúne as regras gerais e permanentes da relação entre elas. Os serviços contratados, com seus valores e condições, são definidos em Propostas Comerciais apartadas, na forma da Cláusula Primeira.',
  clauses: [
    {
      num: '1',
      title: 'CLÁUSULA PRIMEIRA – OBJETO E ESTRUTURA CONTRATUAL',
      items: [
        '1.1. O objeto deste Contrato é a prestação, pela CONTRATADA, de serviços de consultoria, parametrização, implantação, integração e gestão de cobranças corporativas, em uma ou mais das seguintes frentes: (i) implantação e gestão de contas digitais e plataformas de cobrança; (ii) régua de cobrança automatizada; e (iii) escolha, implantação e integração de ERP e demais sistemas de gestão.',
        '1.2. Cada serviço é contratado por meio de uma Proposta Comercial ("Proposta"), que define de forma exclusiva e vinculante o escopo, o cronograma, os valores, as franquias, o nível de suporte (SLA) do plano contratado e o prazo mínimo de permanência, quando houver. Este Contrato não fixa essas condições, que constam apenas da Proposta.',
        '1.3. Cada Proposta aceita integra este Contrato, e podem coexistir várias Propostas, cada uma regida por suas condições comerciais. Havendo conflito, a Proposta prevalece sobre escopo, preço, prazo e SLA, e este Contrato prevalece sobre todas as demais matérias. Nenhuma Proposta altera as cláusulas deste Contrato, salvo se indicar expressamente a cláusula derrogada e for assinada pelos representantes legais de ambas as Partes.',
        '1.4. Serviços não previstos em Proposta aceita estão fora do escopo e dependem de orçamento e aprovação prévios da CONTRATANTE.',
        '1.5. Os serviços constituem obrigação de meio. A CONTRATADA empregará diligência e técnica adequadas, mas não garante resultado específico, como percentual de redução de inadimplência, valores recuperados ou prazos de recebimento, os quais dependem de fatores alheios ao seu controle, como a conduta dos clientes finais da CONTRATANTE, sua política de crédito e as Plataformas de Terceiros.',
      ],
    },
    {
      num: '2',
      title: 'CLÁUSULA SEGUNDA – CONTRATAÇÃO E ALTERAÇÃO DE SERVIÇOS',
      items: [
        '2.1. Aceite. A Proposta considera-se aceita mediante (i) assinatura eletrônica ou digital; (ii) aceite em plataforma eletrônica de contratos; ou (iii) confirmação inequívoca, por e-mail ou WhatsApp oficial, do representante legal ou do ponto focal indicado na Proposta.',
        '2.2. Upgrade, serviços adicionais e mudança de plano serão formalizados por nova Proposta, sem necessidade de aditivo a este Contrato. A nova Proposta produz efeitos na data nela indicada e substitui as condições comerciais da anterior relativas ao mesmo serviço, sem novação e sem prejuízo das obrigações já vencidas.',
        '2.3. Redução ou cancelamento de serviço exige aviso prévio escrito de 30 (trinta) dias, observado o prazo mínimo de permanência da Proposta. O valor de implantação já pago não é reembolsável, por remunerar trabalho executado.',
        '2.4. O cancelamento de uma Proposta não afeta as demais. Este Contrato permanece válido, sem ônus, ainda que não haja Proposta ativa.',
      ],
    },
    {
      num: '3',
      title: 'CLÁUSULA TERCEIRA – OBRIGAÇÕES DAS PARTES',
      items: [
        '3.1. A CONTRATADA obriga-se a executar os serviços com diligência, boa técnica e equipe qualificada; adotar boas práticas de segurança no acesso às plataformas, como senhas fortes e autenticação em dois fatores; manter a CONTRATANTE informada sobre o andamento dos serviços; e comunicar incidentes de segurança.',
        '3.2. A CONTRATANTE obriga-se a: (a) fornecer os acessos às plataformas necessários à execução dos serviços; (b) entregar dados e informações corretos e completos, nos prazos combinados; (c) validar textos e regras das réguas de cobrança antes de sua ativação; (d) indicar ponto focal com poder de decisão; (e) abster-se de alterar configurações, integrações ou automações realizadas pela CONTRATADA sem comunicação prévia; e (f) arcar com as taxas e custos das Plataformas de Terceiros, salvo disposição diversa na Proposta.',
        '3.3. As contas mantidas em Plataformas de Terceiros são de titularidade da CONTRATANTE, a quem cabe mantê-las regulares e aceitar diretamente seus termos de uso. Após a validação, a CONTRATANTE é responsável pelo conteúdo das comunicações de cobrança, pela legalidade da cobrança e por suas obrigações fiscais e tributárias.',
        '3.4. Atrasos ou omissões da CONTRATANTE no cumprimento dessas obrigações suspendem os prazos e o SLA da CONTRATADA pelo período correspondente, sem configurar descumprimento.',
      ],
    },
    {
      num: '4',
      title: 'CLÁUSULA QUARTA – PLATAFORMAS DE TERCEIROS',
      items: [
        '4.1. A CONTRATADA é prestadora de serviços e integradora, e utiliza softwares, APIs, gateways de pagamento e infraestruturas de terceiros, como Asaas, N8N, ERPs, WhatsApp/Meta, provedores de SMS, e-mail e nuvem ("Plataformas de Terceiros"). Não é proprietária, desenvolvedora nem garantidora dessas plataformas, ainda que seja parceira oficial de alguma delas.',
        '4.2. A CONTRATADA não responde por fatos originados nas Plataformas de Terceiros ou por decisões de seus operadores, incluindo: (a) indisponibilidade, instabilidade, falhas de API, erros de código (bugs), alterações técnicas ou descontinuidade de funcionalidades; (b) vazamento, perda ou acesso indevido a dados ocorridos na infraestrutura dessas plataformas; (c) alteração de taxas, limites, prazos de liquidação e regras comerciais; (d) recusa de crédito, retenção de valores, bloqueio ou encerramento de contas e intervenção, liquidação ou falência de instituição financeira ou de pagamento; (e) bloqueio ou limitação de números, contas e mensagens por provedores de mensageria; e (f) mudança de licenciamento, preços ou termos de uso.',
        '4.3. Ocorrendo tais eventos, a CONTRATADA prestará assistência razoável, no horário de atendimento, abrindo chamado, acompanhando a solução junto ao terceiro e propondo alternativas técnicas, em obrigação de meio.',
      ],
    },
    {
      num: '5',
      title: 'CLÁUSULA QUINTA – SUPORTE E NÍVEL DE SERVIÇO (SLA)',
      items: [
        '5.1. O suporte é prestado remotamente, em dias úteis, das 09h às 17h, excluídos feriados, pelos canais oficiais indicados na Proposta. Solicitações recebidas fora desse horário consideram-se recebidas no dia útil seguinte.',
        '5.2. Ocorrências críticas, como a paralisação do faturamento por causa atribuível à configuração da CONTRATADA, têm prioridade sobre as demais. Os prazos de resposta e de solução por nível de urgência correspondem ao plano contratado e constam da Proposta.',
        '5.3. Os prazos de solução são estimados e ficam suspensos enquanto a CONTRATADA aguardar informação ou ação da CONTRATANTE ou de terceiro.',
      ],
    },
    {
      num: '6',
      title: 'CLÁUSULA SEXTA – REMUNERAÇÃO E INADIMPLÊNCIA',
      items: [
        '6.1. Os valores de implantação, mensalidades, franquias, excedentes e horas técnicas constam da Proposta. Tributos e custos de Plataformas de Terceiros não estão incluídos, salvo disposição diversa.',
        '6.2. O atraso sujeita a CONTRATANTE a multa de 2% sobre o valor devido, juros de 1% ao mês e correção monetária pelo IPCA. Descontos de pontualidade previstos na Proposta perdem eficácia após o vencimento.',
        '6.3. Os valores recorrentes serão reajustados a cada 12 (doze) meses, pelo IPCA acumulado no período.',
        '6.4. Suspensão por inadimplência. Persistindo atraso superior a 10 (dez) dias corridos, a CONTRATADA poderá suspender imediatamente as automações, réguas, integrações e o suporte, mediante comunicação simultânea por e-mail ou canal oficial.',
      ],
    },
    {
      num: '7',
      title: 'CLÁUSULA SÉTIMA – PROTEÇÃO DE DADOS PESSOAIS (LGPD)',
      items: [
        '7.1. Para os fins da Lei nº 13.709/2018 (LGPD), a CONTRATANTE é controladora dos dados pessoais de seus clientes, devedores e contatos, e a CONTRATADA é operadora, tratando os dados exclusivamente para executar os serviços e conforme instruções lícitas da CONTRATANTE.',
        '7.2. A CONTRATANTE garante que os dados foram coletados de forma lícita e que possui base legal adequada ao tratamento e às ações de cobrança.',
        '7.3. Verificado incidente de segurança que possa acarretar risco ou dano relevante aos titulares, a CONTRATADA notificará a CONTRATANTE imediatamente assim que o incidente for detectado e confirmado, com limite máximo de até 24 (vinte e quatro) horas corridas. O tempo estimado para resolução do incidente é de até 48 (quarenta e oito) horas úteis.',
      ],
    },
    {
      num: '8',
      title: 'CLÁUSULA OITAVA – PROPRIEDADE INTELECTUAL',
      items: [
        '8.1. Pertencem exclusivamente à CONTRATADA as metodologias, fluxos, scripts, workflows e automações, réguas, modelos, dashboards, documentação e know-how, ainda que desenvolvidos sob medida para a CONTRATANTE.',
        '8.2. A CONTRATANTE recebe licença de uso não exclusiva, intransferível e não sublicenciável, restrita à sua operação interna.',
      ],
    },
    {
      num: '9',
      title: 'CLÁUSULA NONA – CONFIDENCIALIDADE E USO DE MARCA',
      items: [
        '9.1. As Partes manterão sigilo mútuo sobre as informações confidenciais a que tiverem acesso durante a vigência e por 5 (cinco) anos após o término.',
        '9.2. A CONTRATANTE autoriza a CONTRATADA a utilizar seu nome empresarial e sua logomarca em cases de sucesso, portfólios e apresentações comerciais.',
      ],
    },
    {
      num: '10',
      title: 'CLÁUSULA DÉCIMA – LIMITAÇÃO DE RESPONSABILIDADE',
      items: [
        '10.1. A responsabilidade total da CONTRATADA perante a CONTRATANTE fica limitada ao valor efetivamente pago nos 12 (doze) meses anteriores ao evento danoso.',
        '10.2. A CONTRATADA não responde por lucros cessantes, perda de receita, de clientes ou de oportunidades, nem pela inadimplência dos clientes finais da CONTRATANTE.',
      ],
    },
    {
      num: '11',
      title: 'CLÁUSULA DÉCIMA PRIMEIRA – VIGÊNCIA E RESCISÃO',
      items: [
        '11.1. Este Contrato vigora por prazo indeterminado, a partir da assinatura.',
        '11.2. Qualquer das Partes pode encerrá-lo sem justificativa, mediante aviso prévio escrito de 30 (trinta) dias, observado o prazo mínimo de permanência da Proposta.',
      ],
    },
    {
      num: '12',
      title: 'CLÁUSULA DÉCIMA SEGUNDA – DISPOSIÇÕES GERAIS E FORO',
      items: [
        '12.1. As Partes reconhecem a validade de assinaturas eletrônicas e digitais, nos termos da MP nº 2.200-2/2001 e da Lei nº 14.063/2020.',
        '12.2. Fica eleito o foro da Comarca de Belo Horizonte/MG, com renúncia a qualquer outro, para dirimir quaisquer controvérsias decorrentes deste Contrato.',
      ],
    },
  ],
};

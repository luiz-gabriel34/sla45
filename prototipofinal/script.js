// ─── DATA ───
const companies = [
  {
    id: 1,
    name: "NordTech Sistemas",
    initials: "NT",
    color: "#0F766E",
    city: "Recife",
    state: "Pernambuco",
    region: "Nordeste",
    porte: "Pequena",
    segment: "Tecnologia",
    segClass: "seg-tech",
    founded: 2016,
    employees: "32",
    site: "nordtech.com.br",
    about: "Empresa de desenvolvimento de software especializada em soluções para gestão empresarial e automação de processos para indústrias e comércio do Nordeste. Com mais de 8 anos de mercado, já atendemos 200+ empresas na região.",
    mission: "Digitalizar processos de empresas regionais com soluções acessíveis e suporte local.",
    diferencial: "Equipe técnica 100% nordestina com profundo conhecimento das necessidades locais e integração com sistemas de nota fiscal eletrônica e marketplaces regionais.",
    ofertas: [
      { label: "Software de Gestão (ERP/CRM)", text: "Plataforma própria de ERP com módulos de estoque, financeiro, vendas e produção. Licenciamento mensal ou por implantação." },
      { label: "Desenvolvimento sob medida", text: "Criação de sistemas personalizados para automação de processos industriais e comerciais." },
      { label: "Suporte e manutenção", text: "Contratos de suporte técnico mensal com SLA garantido e atendimento presencial em Recife e região." },
      { label: "Capacidade de atendimento", text: "Atualmente com capacidade para até 15 novos projetos por trimestre, com equipe de 8 desenvolvedores disponíveis para novos contratos." }
    ],
    demandas: [
      { label: "Distribuidores de Software", text: "Busca revendedores regionais que possam comercializar o ERP para PMEs no interior de PE, PB e AL." },
      { label: "Parceiros de Implantação", text: "Procura empresas de consultoria contábil e administrativa que queiram oferecer o ERP aos seus clientes." },
      { label: "Infraestrutura de TI", text: "Interesse em fornecedores locais de servidores, redes e equipamentos para clientes que não optam por cloud." }
    ],
    objetivo: ["distribuidor","parceiro","fornecedor"],
    ofertaSumario: "ERP e sistemas de gestão empresarial para PMEs",
    demandaSumario: "Busca revendedores e distribuidores regionais de software"
  },
  {
    id: 2,
    name: "Agro Norte Sementes",
    initials: "AN",
    color: "#166534",
    city: "Petrolina",
    state: "Pernambuco",
    region: "Nordeste",
    porte: "Média",
    segment: "Agronegócio",
    segClass: "seg-agronegocio",
    founded: 2008,
    employees: "147",
    site: "agronortesementes.com.br",
    about: "Produtora e distribuidora de sementes certificadas para o semiárido nordestino. Especializada em variedades adaptadas ao clima do Vale do São Francisco, com pesquisa e desenvolvimento próprios em parceria com a Embrapa.",
    mission: "Fortalecer a agricultura familiar e empresarial do semiárido com sementes de alta qualidade adaptadas ao bioma.",
    diferencial: "Único produtor certificado de sementes de feijão-caupi resistente à seca no Nordeste, com 14 variedades próprias homologadas pelo MAPA.",
    ofertas: [
      { label: "Sementes certificadas", text: "Linha completa de sementes de milho, feijão, sorgo, gergelim e hortaliças adaptadas ao semiárido, com certificação MAPA." },
      { label: "Capacidade de produção excedente", text: "Estrutura para produção por encomenda de sementes de variedades específicas para cooperativas e empresas agrícolas." },
      { label: "Armazéns climatizados", text: "Capacidade de armazenamento de 8.000 toneladas em câmaras frias disponíveis para locação a produtores parceiros." }
    ],
    demandas: [
      { label: "Distribuidores regionais", text: "Busca distribuidores em MA, CE, PI e BA para ampliar o alcance dos produtos sem abrir filiais próprias." },
      { label: "Transportadoras especializadas", text: "Precisa de parceiros logísticos com câmaras frias para transporte de sementes certificadas em temperatura controlada." },
      { label: "Agências de marketing rural", text: "Procura agência com experiência em comunicação para o agronegócio do Nordeste para campanha de fortalecimento de marca." }
    ],
    objetivo: ["distribuidor","fornecedor","servicos"],
    ofertaSumario: "Sementes certificadas para o semiárido nordestino",
    demandaSumario: "Distribuidores regionais e transportadoras especializadas"
  },
  {
    id: 3,
    name: "Rota Expressa Logística",
    initials: "RE",
    color: "#92400E",
    city: "Caruaru",
    state: "Pernambuco",
    region: "Nordeste",
    porte: "Média",
    segment: "Logística",
    segClass: "seg-logistica",
    founded: 2011,
    employees: "218",
    site: "rotaexpressal.com.br",
    about: "Empresa de logística com frota própria de 85 veículos, atuando no transporte de cargas fracionadas e lotação no Nordeste. Referência em entregas para o polo de moda de Caruaru e indústrias têxteis da região.",
    mission: "Garantir entregas no prazo e com rastreabilidade total, sendo o braço logístico de empresas que precisam de capilaridade regional.",
    diferencial: "Sistema próprio de rastreamento em tempo real com integração via API para e-commerces e ERPs dos clientes. Frota renovada com veículos 2022 em todos os tamanhos.",
    ofertas: [
      { label: "Transporte de carga fracionada", text: "Coleta e entrega porta-a-porta em todos os municípios de PE, AL, PB e RN. Frequência diária nas capitais." },
      { label: "Armazenagem e fulfillment", text: "Centro de distribuição em Caruaru com 12.000 m² disponível para parceiros de e-commerce e indústrias têxteis." },
      { label: "Última milha", text: "Entrega de pequenos volumes para lojas e consumidores finais no Agreste e Sertão pernambucano." }
    ],
    demandas: [
      { label: "Novos embarcadores", text: "Busca empresas do polo têxtil, alimentício e de materiais de construção para ampliar a ocupação dos veículos." },
      { label: "Parceria com e-commerces regionais", text: "Interesse em contratos de fulfillment com lojas virtuais nordestinas que precisam de logística confiável." },
      { label: "Empresa de tecnologia para WMS", text: "Procura fornecedor para implantação de sistema de gestão de armazém (WMS) integrado ao sistema próprio." }
    ],
    objetivo: ["fornecedor","servicos","produtos"],
    ofertaSumario: "Transporte e logística para o Nordeste, frota própria de 85 veículos",
    demandaSumario: "Novos embarcadores e parceiros de e-commerce regional"
  },
  {
    id: 4,
    name: "Construtora Pedra Viva",
    initials: "PV",
    color: "#374151",
    city: "Salvador",
    state: "Bahia",
    region: "Nordeste",
    porte: "Grande",
    segment: "Construção Civil",
    segClass: "seg-construcao",
    founded: 1998,
    employees: "620",
    site: "pedravivaconstrutora.com.br",
    about: "Uma das maiores construtoras da Bahia, com 26 anos de experiência em edificações residenciais, comerciais e industriais. Mais de 180 obras entregues em 12 estados, com portfólio que inclui conjuntos habitacionais, galpões industriais e edifícios comerciais.",
    mission: "Construir com excelência técnica, prazo e sustentabilidade, sendo referência no setor da construção civil do Nordeste.",
    diferencial: "Certificação ISO 9001 e PBQP-H Nível A. Laboratório próprio de controle de qualidade de materiais. Equipe de projetos BIM integrada.",
    ofertas: [
      { label: "Construção de galpões industriais", text: "Estrutura para obras de grande porte: galpões para indústrias, armazéns e centros de distribuição de até 50.000 m²." },
      { label: "Incorporação residencial", text: "Desenvolvimento de empreendimentos habitacionais, desde projetos populares até médio padrão." },
      { label: "Terceirização de obras", text: "Capacidade de absorver obras por empreitada para incorporadoras e construtoras de menor porte." }
    ],
    demandas: [
      { label: "Fornecedores de materiais locais", text: "Busca fornecedores regionais de aço, cimento, cerâmica, madeira e materiais elétricos para reduzir custos logísticos." },
      { label: "Mão de obra especializada", text: "Procura cooperativas e empresas de terceirização de pedreiros, armadores e eletricistas certificados." },
      { label: "Consultoria ambiental", text: "Busca empresa para elaboração de laudos ambientais e gestão de resíduos de obra em BA, SE e AL." }
    ],
    objetivo: ["fornecedor","servicos"],
    ofertaSumario: "Construção de galpões industriais e edificações comerciais",
    demandaSumario: "Fornecedores de materiais locais e mão de obra especializada"
  },
  {
    id: 5,
    name: "Sabores do Sertão Alimentos",
    initials: "SS",
    color: "#9A3412",
    city: "Mossoró",
    state: "Rio Grande do Norte",
    region: "Nordeste",
    porte: "Pequena",
    segment: "Alimentação",
    segClass: "seg-alimentacao",
    founded: 2014,
    employees: "41",
    site: "saboresdosertao.com.br",
    about: "Indústria de alimentos especializada em produtos típicos do sertão nordestino: carne de sol, paçoca de pilão, tapioca industrializada e doces regionais. Produtos com registro no SIF, exportados para 8 estados e Portugal.",
    mission: "Levar a autenticidade da culinária nordestina para a mesa de brasileiros e do mundo, valorizando o produtor rural local.",
    diferencial: "Única empresa da região com linha completa de produtos típicos nordestinos com SIF, shelf-life controlado e embalagem a vácuo para distribuição nacional. Certificação Kosher em processo.",
    ofertas: [
      { label: "Produtos regionais com SIF", text: "Linha de 38 produtos com registro no SIF: carnes, farináceos, doces e condimentos típicos do Nordeste." },
      { label: "Private label", text: "Produção por encomenda para redes de supermercados e distribuidores que desejam marca própria." },
      { label: "Capacidade de produção excedente", text: "40% da capacidade produtiva disponível para contratos de terceirização ou parceria com outras marcas." }
    ],
    demandas: [
      { label: "Distribuidores no Sul e Sudeste", text: "Busca distribuidores de alimentos em SP, PR, SC e RS para ampliar presença sem custo de filial própria." },
      { label: "Redes de supermercados regionais", text: "Interesse em negociar espaço de gôndola em redes com pelo menos 10 lojas no Nordeste." },
      { label: "Embalagens sustentáveis", text: "Procura fornecedor de embalagens biodegradáveis ou compostáveis para linha de produtos premium." }
    ],
    objetivo: ["distribuidor","servicos","produtos"],
    ofertaSumario: "Produtos alimentícios regionais com SIF para distribuição nacional",
    demandaSumario: "Distribuidores no Sul/Sudeste e redes de supermercados"
  },
  {
    id: 6,
    name: "BrightMind Educação Corporativa",
    initials: "BM",
    color: "#1E40AF",
    city: "Fortaleza",
    state: "Ceará",
    region: "Nordeste",
    porte: "Pequena",
    segment: "Educação",
    segClass: "seg-educacao",
    founded: 2019,
    employees: "28",
    site: "brightmind.edu.br",
    about: "EdTech especializada em treinamento e desenvolvimento corporativo para empresas do Nordeste. Combina metodologias ativas, microlearning e gamificação para capacitação de equipes operacionais, comerciais e de liderança.",
    mission: "Transformar resultados empresariais através do desenvolvimento das pessoas, com tecnologia e pedagogia de ponta acessíveis para empresas de qualquer porte.",
    diferencial: "Plataforma LMS própria com app mobile, relatórios de engajamento e certificados digitais reconhecidos. Única EdTech do Nordeste com metodologia certificada pela ABTD.",
    ofertas: [
      { label: "Treinamentos in company", text: "Programas de capacitação para equipes de vendas, líderes, operadores industriais e atendimento ao cliente." },
      { label: "Plataforma EAD personalizada", text: "LMS white-label para empresas que querem criar e distribuir seus próprios treinamentos online." },
      { label: "Consultoria em T&D", text: "Levantamento de necessidades de treinamento, elaboração de trilhas de aprendizagem e avaliação de impacto." }
    ],
    demandas: [
      { label: "Parceiros empresariais para treinamento", text: "Busca empresas médias e grandes que precisem estruturar programas de T&D e ainda não têm área própria de RH." },
      { label: "Instrutores especializados freelancer", text: "Procura profissionais e consultores especialistas para compor banco de instrutores externos certificados." },
      { label: "Parceria com RH terceirizado", text: "Interesse em empresas de BPO de RH para oferecer serviços complementares de T&D às suas carteiras." }
    ],
    objetivo: ["parceiro","servicos"],
    ofertaSumario: "Treinamentos corporativos e plataforma EAD para empresas",
    demandaSumario: "Parceiros de RH e empresas para programas de capacitação"
  },
  {
    id: 7,
    name: "Nexum Consultoria Estratégica",
    initials: "NX",
    color: "#0C4A6E",
    city: "Belo Horizonte",
    state: "Minas Gerais",
    region: "Sudeste",
    porte: "Média",
    segment: "Consultoria",
    segClass: "seg-consultoria",
    founded: 2012,
    employees: "85",
    site: "nexum.com.br",
    about: "Consultoria especializada em expansão de negócios, M&A e reestruturação empresarial para médias e grandes empresas do Sudeste. Atuamos na assessoria estratégica para internacionalização, fusões e aquisições e transformação digital de processos gerenciais.",
    mission: "Ser o parceiro estratégico que acelera o crescimento empresarial com inteligência de mercado, rigor metodológico e execução comprometida com resultados.",
    diferencial: "Metodologia proprietária de mapeamento de oportunidades regionais com base em dados setoriais e comportamentais. Parceiros em 7 países para assessoria de internacionalização.",
    ofertas: [
      { label: "Expansão regional e nacional", text: "Mapeamento de mercados, análise de concorrência e elaboração de plano go-to-market para novas regiões." },
      { label: "M&A e due diligence", text: "Assessoria completa em fusões, aquisições e desinvestimentos, incluindo due diligence financeira e operacional." },
      { label: "Transformação digital", text: "Diagnóstico e roadmap de digitalização de processos gerenciais, financeiros e comerciais." }
    ],
    demandas: [
      { label: "Empresas em expansão no Nordeste", text: "Busca clientes médias e grandes empresas do Sudeste interessadas em expandir operações para o Nordeste." },
      { label: "Escritórios de advocacia parceiros", text: "Procura parceria com escritórios jurídicos empresariais no Nordeste para assessoria integrada em M&A." },
      { label: "Fintechs e bancos de investimento", text: "Interesse em parcerias para oferecer soluções de crédito empresarial aos clientes em processo de expansão." }
    ],
    objetivo: ["parceiro","servicos"],
    ofertaSumario: "Consultoria em expansão empresarial, M&A e transformação digital",
    demandaSumario: "Clientes em expansão para o Nordeste e parceiros jurídicos"
  },
  {
    id: 8,
    name: "ClínicaNet Saúde Corporativa",
    initials: "CN",
    color: "#9F1239",
    city: "Recife",
    state: "Pernambuco",
    region: "Nordeste",
    porte: "Pequena",
    segment: "Saúde",
    segClass: "seg-saude",
    founded: 2017,
    employees: "54",
    site: "clinicanet.com.br",
    about: "Rede de clínicas de saúde ocupacional e medicina do trabalho com 4 unidades na Grande Recife. Atende mais de 380 empresas com PCMSO, exames admissionais e periódicos, medicina preventiva e programas de qualidade de vida.",
    mission: "Cuidar da saúde dos trabalhadores do Nordeste, reduzindo o absenteísmo e os custos previdenciários das empresas parceiras.",
    diferencial: "Sistema digital de agendamento e resultados de exames online com acesso por app. Médicos do trabalho on-site para contratos corporativos. SLA de 24h para exames admissionais.",
    ofertas: [
      { label: "Medicina do trabalho e SST", text: "PCMSO, PPRA, exames admissionais, periódicos e demissionais, ASO digital, PGR e laudos técnicos." },
      { label: "Atendimento on-site", text: "Médico do trabalho disponível para visitas regulares nas instalações do cliente para empresas com 100+ funcionários." },
      { label: "Plataforma de gestão de saúde", text: "Portal web e app para gestão do calendário de exames, histórico de funcionários e relatórios para eSocial." }
    ],
    demandas: [
      { label: "Empresas com 20+ funcionários", text: "Busca empresas industriais, comerciais e de serviços no Grande Recife que precisem terceirizar a medicina do trabalho." },
      { label: "Parceria com RH e BPO", text: "Interesse em ser o braço de saúde ocupacional de empresas de RH terceirizado e departamentos de DP." },
      { label: "Equipamentos de diagnóstico", text: "Busca fornecedor de audiômetros, espirômetros e equipamentos de medicina ocupacional para expansão das clínicas." }
    ],
    objetivo: ["parceiro","fornecedor","servicos"],
    ofertaSumario: "Medicina do trabalho e saúde ocupacional para empresas",
    demandaSumario: "Empresas com funcionários e parceiros de RH terceirizado"
  },
  {
    id: 9,
    name: "Verde Energia Solar",
    initials: "VE",
    color: "#78350F",
    city: "Juazeiro do Norte",
    state: "Ceará",
    region: "Nordeste",
    porte: "Média",
    segment: "Energia",
    segClass: "seg-energia",
    founded: 2015,
    employees: "93",
    site: "verdeenergia.com.br",
    about: "Integradora de energia solar fotovoltaica líder no Cariri cearense, com mais de 950 sistemas instalados em residências, empresas, agroindústrias e prédios públicos. Equipe própria de engenheiros e eletricistas certificados pelo CREA.",
    mission: "Democratizar o acesso à energia limpa no Nordeste, reduzindo custos de energia para famílias e empresas e fortalecendo a economia local.",
    diferencial: "Único integrador solar do interior do CE com laboratório próprio para testes de equipamentos. Homologação em todas as distribuidoras de CE, PE, PB e PI. Financiamento próprio sem burocracia.",
    ofertas: [
      { label: "Instalação fotovoltaica industrial", text: "Projetos de grande escala para indústrias, frigoríficos, agroindústrias e comércios com geração acima de 100 kWp." },
      { label: "Operação e Manutenção (O&M)", text: "Contratos de manutenção preventiva e corretiva para sistemas instalados por qualquer empresa integradora." },
      { label: "Assessoria de energia para agronegócio", text: "Projetos específicos para irrigação solar, armazenamento de energia e eletrificação rural." }
    ],
    demandas: [
      { label: "Representantes comerciais regionais", text: "Busca representantes em MA, PI e TO para expandir a carteira sem abrir escritórios próprios." },
      { label: "Parceria com bancos e cooperativas", text: "Interesse em ser o parceiro técnico de linhas de crédito verde de bancos para financiamento de energia solar." },
      { label: "Fornecedores de módulos e inversores", text: "Busca distribuidores de painéis solares e inversores com estoque no Nordeste para reduzir tempo de entrega." }
    ],
    objetivo: ["distribuidor","parceiro","fornecedor","servicos"],
    ofertaSumario: "Instalação e manutenção de energia solar fotovoltaica",
    demandaSumario: "Representantes regionais e parcerias com bancos para crédito verde"
  },
  {
    id: 10,
    name: "Criativa Co. Marketing Digital",
    initials: "CC",
    color: "#6B21A8",
    city: "João Pessoa",
    state: "Paraíba",
    region: "Nordeste",
    porte: "Microempresa",
    segment: "Marketing",
    segClass: "seg-marketing",
    founded: 2020,
    employees: "12",
    site: "criativaco.digital",
    about: "Agência de marketing digital especializada em estratégias para o mercado regional nordestino. Combina inteligência de dados com criatividade cultural nordestina para construir marcas autênticas e campanhas de alto impacto.",
    mission: "Tornar as marcas regionais competitivas no ambiente digital, conectando a identidade cultural nordestina com estratégias modernas de marketing.",
    diferencial: "Especialistas em comportamento do consumidor nordestino. Cases de crescimento de 300%+ em e-commerces regionais. Equipe com ex-funcionários de grandes agências de SP.",
    ofertas: [
      { label: "Gestão de tráfego pago", text: "Campanhas em Google, Meta e TikTok Ads com foco em ROAS e custo de aquisição para e-commerces e serviços locais." },
      { label: "Branding regional", text: "Identidade visual, naming e posicionamento de marca com sensibilidade para o mercado nordestino." },
      { label: "Estratégia de conteúdo local", text: "Produção de conteúdo cultural e storytelling de marca que ressoa com o público do Nordeste." }
    ],
    demandas: [
      { label: "Empresas em lançamento de produto", text: "Busca indústrias e e-commerces regionais que estejam lançando produtos e precisem de visibilidade rápida." },
      { label: "Co-marketing cooperado", text: "Interesse em parcerias de co-marketing com empresas complementares para campanhas conjuntas e divisão de custos." },
      { label: "Parceria com produtoras de vídeo", text: "Procura produtoras locais para expandir entregas de vídeo para clientes sem aumentar equipe interna." }
    ],
    objetivo: ["parceiro","servicos"],
    ofertaSumario: "Marketing digital com especialização no consumidor nordestino",
    demandaSumario: "Empresas em crescimento e co-marketing com parceiros regionais"
  },
  {
    id: 11,
    name: "EventPrime Soluções",
    initials: "EP",
    color: "#6B21A8",
    city: "Recife",
    state: "Pernambuco",
    region: "Nordeste",
    porte: "Pequena",
    segment: "Eventos",
    segClass: "seg-eventos",
    founded: 2013,
    employees: "33",
    site: "eventprime.com.br",
    about: "Empresa especializada em eventos corporativos, congressos, feiras de negócios e roadshows. Com infraestrutura própria de som, iluminação e mobiliário, realiza mais de 80 eventos por ano em Pernambuco e estados vizinhos.",
    mission: "Criar experiências corporativas memoráveis que gerem conexões reais entre pessoas e negócios.",
    diferencial: "Único fornecedor do Nordeste com pacote completo: produção, tecnologia de credenciamento, buffet executivo e captação de palestrantes especializados. Estúdio de streaming próprio para eventos híbridos.",
    ofertas: [
      { label: "Eventos corporativos completos", text: "Planejamento e execução de convenções, workshops, cúpulas empresariais e lançamentos de produto." },
      { label: "Infraestrutura de eventos", text: "Locação de palco, estrutura, iluminação, som e mobiliário corporativo para empresas que precisam da estrutura sem o pacote completo." },
      { label: "Streaming e eventos híbridos", text: "Produção de transmissão ao vivo com até 5 câmeras, interação com participantes remotos e gravação profissional." }
    ],
    demandas: [
      { label: "Locais para eventos corporativos", text: "Busca hotéis, centros de convenção e espaços empresariais parceiros para oferecer pacote completo de venue+produção." },
      { label: "Buffet e catering parceiro", text: "Procura empresa de alimentação empresarial para parceria exclusiva em eventos acima de 200 pessoas." },
      { label: "Empresas em expansão", text: "Interesse em empresas que promovam eventos regionais de networking e possam terceirizar a produção completa." }
    ],
    objetivo: ["parceiro","servicos","produtos"],
    ofertaSumario: "Produção de eventos corporativos e infraestrutura completa",
    demandaSumario: "Locais para eventos e buffet corporativo parceiro"
  },
  {
    id: 12,
    name: "IndústriaFlex Têxtil",
    initials: "IF",
    color: "#334155",
    city: "Caruaru",
    state: "Pernambuco",
    region: "Nordeste",
    porte: "Grande",
    segment: "Indústria",
    segClass: "seg-industria",
    founded: 2001,
    employees: "480",
    site: "industriaflex.ind.br",
    about: "Indústria têxtil com 23 anos de atuação no Polo de Caruaru, produzindo jeans, malha e cama-mesa-banho. Segunda maior confecção de Pernambuco, com capacidade de 120.000 peças/mês e certificação ABNT para produtos infantis.",
    mission: "Produzir moda acessível e de qualidade, fortalecendo o polo têxtil nordestino e gerando empregos qualificados na região.",
    diferencial: "Estrutura industrial verticalizada com tecelagem, tingimento, costura e acabamento em um único complexo de 18.000 m². Única do polo com certificação OEKO-TEX para produtos infantis.",
    ofertas: [
      { label: "Terceirização de produção têxtil", text: "Capacidade produtiva excedente para marcas que precisam de produção no Nordeste sem custo fixo industrial." },
      { label: "Private label completo", text: "Desenvolvimento de produto, produção e embalagem para marcas de moda que não possuem fábrica própria." },
      { label: "Matéria-prima regional", text: "Comercialização de tecidos produzidos in-house para confecções menores do polo que compram em pequenos volumes." }
    ],
    demandas: [
      { label: "Marcas de moda para produção", text: "Busca marcas regionais e nacionais que precisem de parceiro industrial confiável no Nordeste." },
      { label: "Fornecedores de algodão local", text: "Procura cooperativas e produtores de algodão de Pernambuco e Paraíba para fornecimento direto e custo menor." },
      { label: "Empresa de logística têxtil", text: "Busca transportadora especializada em cargas têxteis para distribuição para SP, RJ e MG sem avarias." }
    ],
    objetivo: ["fornecedor","distribuidor","servicos","produtos"],
    ofertaSumario: "Terceirização de produção têxtil e private label de moda",
    demandaSumario: "Marcas de moda para produção e fornecedores de algodão local"
  },
  {
    id: 13,
    name: "SoluFin Serviços Financeiros",
    initials: "SF",
    color: "#1E3A8A",
    city: "Fortaleza",
    state: "Ceará",
    region: "Nordeste",
    porte: "Média",
    segment: "Serviços Financeiros",
    segClass: "seg-financeiro",
    founded: 2010,
    employees: "112",
    site: "solufin.com.br",
    about: "Fintech regional especializada em crédito empresarial e antecipação de recebíveis para PMEs do Nordeste. Opera como correspondente bancário de 3 bancos e possui carteira ativa de 1.400 clientes empresariais em 5 estados.",
    mission: "Democratizar o acesso ao crédito inteligente para as PMEs do Nordeste, que historicamente enfrentam barreiras nos grandes bancos.",
    diferencial: "Score de crédito proprietário desenvolvido com dados comportamentais regionais, aprovando 40% mais empresas que os modelos tradicionais. Liberação em até 4 horas após aprovação.",
    ofertas: [
      { label: "Crédito para PMEs", text: "Linhas de capital de giro, crédito para compra de equipamentos e expansão, com taxas regionais competitivas." },
      { label: "Antecipação de recebíveis", text: "Antecipação de boletos, duplicatas e notas fiscais com desconto inteligente baseado no risco real da operação." },
      { label: "Consultoria financeira empresarial", text: "Análise do fluxo de caixa, reestruturação de dívidas e planejamento financeiro para PMEs em crescimento." }
    ],
    demandas: [
      { label: "Parceiros de distribuição (indicadores)", text: "Busca contabilidades, associações comerciais e consultorias que possam indicar clientes para as linhas de crédito." },
      { label: "Plataformas de e-commerce regionais", text: "Interesse em ser a solução financeira embutida de marketplaces regionais que queiram oferecer crédito aos seus vendedores." },
      { label: "Empresa de tecnologia de dados", text: "Procura parceiro para enriquecer modelo de score com dados alternativos (redes sociais, comportamento de compra etc.)." }
    ],
    objetivo: ["distribuidor","parceiro","servicos"],
    ofertaSumario: "Crédito e antecipação de recebíveis para PMEs nordestinas",
    demandaSumario: "Parceiros indicadores e plataformas para distribuição de crédito"
  },
  {
    id: 14,
    name: "Mangue Digital Turismo",
    initials: "MD",
    color: "#134E4A",
    city: "Porto de Galinhas",
    state: "Pernambuco",
    region: "Nordeste",
    porte: "Pequena",
    segment: "Turismo",
    segClass: "seg-turismo",
    founded: 2018,
    employees: "22",
    site: "manguedigital.tur.br",
    about: "Operadora de turismo focada em experiências corporativas e turismo de negócios no litoral pernambucano. Especializada em grupos empresariais para convenções, incentivos e team building em Pernambuco e Alagoas.",
    mission: "Transformar viagens corporativas em experiências que motivam equipes, fortalecem culturas organizacionais e criam memórias que geram resultados.",
    diferencial: "Único operador do Nordeste com sistema de gestão de grupos B2B com portal para RH das empresas parceiras. Parceria com 47 meios de hospedagem no litoral nordestino.",
    ofertas: [
      { label: "Turismo de incentivo corporativo", text: "Pacotes completos de viagens de incentivo para equipes de vendas e melhores funcionários, com tematização." },
      { label: "Team building na natureza", text: "Atividades de integração e desenvolvimento de equipe com trilhas, esportes aquáticos e culinária regional." },
      { label: "Receptivo para convenções", text: "Logística completa de hospedagem, traslado e atividades de lazer para participantes de eventos corporativos." }
    ],
    demandas: [
      { label: "Empresas de médio/grande porte", text: "Busca empresas com equipes de 50+ pessoas que façam convenções anuais e queiram diferencial regional." },
      { label: "Parceria com produtoras de eventos", text: "Interesse em ser o braço receptivo de produtoras de eventos que tragam grupos para o Nordeste." },
      { label: "Hotéis e pousadas parceiros", text: "Busca meios de hospedagem boutique no litoral de PE e AL para compor portfólio premium de destinos." }
    ],
    objetivo: ["parceiro","servicos"],
    ofertaSumario: "Turismo corporativo e team building no litoral nordestino",
    demandaSumario: "Empresas para convenções e parceiros de receptivo turístico"
  },
  {
    id: 15,
    name: "ComercialNorte Distribuidora",
    initials: "CN",
    color: "#7C2D12",
    city: "Campina Grande",
    state: "Paraíba",
    region: "Nordeste",
    porte: "Grande",
    segment: "Comércio",
    segClass: "seg-comercio",
    founded: 2005,
    employees: "312",
    site: "comercialnorte.com.br",
    about: "Maior distribuidora de produtos de higiene, limpeza e alimentos não-perecíveis do interior nordestino. Atende 3.800 pontos de venda em 6 estados com frota própria de 120 veículos e centro de distribuição de 25.000 m².",
    mission: "Ser a ponte mais eficiente entre indústrias nacionais e o comércio varejista do interior do Nordeste, garantindo disponibilidade de produto e prazo confiável.",
    diferencial: "A única distribuidora do interior nordestino com sistema de pedidos mobile para os pontos de venda, roteirização automática de entregas e força de vendas de 85 representantes próprios.",
    ofertas: [
      { label: "Distribuição regional para indústrias", text: "Canal de distribuição para indústrias que querem presença no interior de PE, PB, RN, CE, PI e MA." },
      { label: "Força de vendas para terceiros", text: "Equipe comercial de 85 vendedores externos pode representar marcas complementares aos produtos já distribuídos." },
      { label: "Armazenagem e cross-docking", text: "CD de 25.000 m² disponível para armazenagem de terceiros com cross-docking para entrega no dia seguinte." }
    ],
    demandas: [
      { label: "Novas indústrias para distribuição", text: "Busca indústrias de alimentos, higiene, limpeza e cuidados pessoais para ampliar portfólio sem competição direta." },
      { label: "Tecnologia de gestão de rotas", text: "Procura empresa de TI para modernizar o sistema de roteirização e previsão de demanda por ponto de venda." },
      { label: "Parceria com fintech para crédito", text: "Interesse em oferecer crédito para financiamento de compras dos pequenos varejistas da carteira." }
    ],
    objetivo: ["fornecedor","parceiro","servicos","produtos"],
    ofertaSumario: "Distribuição para 3.800 varejistas no interior do Nordeste",
    demandaSumario: "Indústrias para ampliar portfólio de distribuição regional"
  }
];

// ─── STATE ───
let activePorte = null;
let activeObjetivo = null;
let currentCompanyId = null;

// ─── PAGE ROUTING ───
function showPage(page) {
  if (page === 'register') page = 'register-choice';
  ['home','marketplace','profile','register-choice','register-perfil','register-empresa','login'].forEach(p => {
    const pageEl = document.getElementById('page-' + p);
    if (pageEl) pageEl.style.display = 'none';
  });
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

  const el = document.getElementById('page-' + page);
  if (!el) return;
  el.style.display = 'block';
  window.scrollTo(0,0);

  if (page === 'home') document.querySelectorAll('.nav-link')[0].classList.add('active');
  if (page === 'marketplace') {
    document.querySelectorAll('.nav-link')[1].classList.add('active');
    renderCompanies(companies);
  }
  if (page === 'register-choice') document.querySelectorAll('.nav-link')[2].classList.add('active');
}

// ─── LOGO RENDER ───
function renderLogo(c, size) {
  const sz = size || 52;
  return `<div class="company-logo" style="width:${sz}px;height:${sz}px;background:${c.color}20;color:${c.color};font-size:${sz*0.34}px;">${c.initials}</div>`;
}

// ─── COMPANY CARD ───
function renderCard(c) {
  const segLabel = c.segment;
  return `<div class="company-card" onclick="showProfile(${c.id})">
    <div class="card-header">
      ${renderLogo(c)}
      <div class="card-meta">
        <div class="card-company-name">${c.name}</div>
        <div class="card-location">
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          ${c.city}, ${c.state}
        </div>
      </div>
    </div>
    <div class="card-badges">
      <span class="badge ${c.segClass}">${segLabel}</span>
      <span class="badge badge-gray">${c.porte}</span>
      <span class="badge badge-secondary">${c.region}</span>
    </div>
    <div class="card-body">
      <div class="card-section-label">Oferece</div>
      <div class="card-text">${c.ofertaSumario}</div>
      <div class="card-section-label">Procura</div>
      <div class="card-text">${c.demandaSumario}</div>
    </div>
    <div class="card-footer">
      <span class="card-segment">Desde ${c.founded}</span>
      <button class="btn btn-primary btn-sm">Ver Perfil →</button>
    </div>
  </div>`;
}

// ─── RENDER COMPANIES ───
function renderCompanies(list) {
  const grid = document.getElementById('companies-grid');
  const noRes = document.getElementById('no-results');
  const num = document.getElementById('results-num');
  if (!grid) return;
  if (list.length === 0) {
    grid.innerHTML = '';
    noRes && noRes.classList.remove('hidden');
    num && (num.textContent = '0');
    return;
  }
  noRes && noRes.classList.add('hidden');
  num && (num.textContent = list.length);
  grid.innerHTML = list.map(renderCard).join('');
}

// ─── FILTER ───
function toggleChip(el, group) {
  const siblings = el.parentElement.querySelectorAll('.chip');
  if (el.classList.contains('active')) {
    el.classList.remove('active');
    if (group === 'porte') activePorte = null;
    if (group === 'objetivo') activeObjetivo = null;
  } else {
    siblings.forEach(s => s.classList.remove('active'));
    el.classList.add('active');
    if (group === 'porte') activePorte = el.dataset.value;
    if (group === 'objetivo') activeObjetivo = el.dataset.value;
  }
  filterCompanies();
}

function filterCompanies() {
  const q = (document.getElementById('search-input')?.value || '').toLowerCase();
  const state = document.getElementById('filter-state')?.value || '';
  const seg = document.getElementById('filter-segment')?.value || '';
  const region = document.getElementById('filter-region')?.value || '';

  const filtered = companies.filter(c => {
    const matchQ = !q || c.name.toLowerCase().includes(q) || c.segment.toLowerCase().includes(q) || c.city.toLowerCase().includes(q);
    const matchState = !state || c.state === state;
    const matchSeg = !seg || c.segment === seg;
    const matchRegion = !region || c.region === region;
    const matchPorte = !activePorte || c.porte === activePorte;
    const matchObj = !activeObjetivo || (c.objetivo && c.objetivo.includes(activeObjetivo));
    return matchQ && matchState && matchSeg && matchRegion && matchPorte && matchObj;
  });
  renderCompanies(filtered);
}

function clearFilters() {
  document.getElementById('filter-state').value = '';
  document.getElementById('filter-segment').value = '';
  document.getElementById('filter-region').value = '';
  document.getElementById('search-input').value = '';
  activePorte = null;
  activeObjetivo = null;
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  renderCompanies(companies);
}

// ─── PROFILE ───
function showProfile(id) {
  const c = companies.find(x => x.id === id);
  if (!c) return;
  currentCompanyId = id;

  const hero = document.getElementById('profile-hero-inner');
  hero.innerHTML = `
    <div class="profile-logo-lg" style="background:${c.color}30;color:${c.color};">${c.initials}</div>
    <div class="profile-hero-info">
      <span class="badge badge-gray" style="margin-bottom:10px;">${c.segment}</span>
      <h1>${c.name}</h1>
      <div class="profile-hero-meta">
        <div class="profile-hero-meta-item">
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          ${c.city}, ${c.state} · ${c.region}
        </div>
        <div class="profile-hero-meta-item">
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
          ${c.porte}
        </div>
        <div class="profile-hero-meta-item">
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
          ${c.employees} funcionários
        </div>
        <div class="profile-hero-meta-item">
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          Desde ${c.founded}
        </div>
      </div>
      <div class="profile-actions">
        <button class="btn btn-accent" onclick="showToast('Solicitação de contato enviada!')">Entrar em Contato</button>
        <button class="btn btn-primary" onclick="showToast('Proposta de parceria enviada!')">Solicitar Parceria</button>
        <button class="btn btn-secondary" onclick="showToast('Mensagem enviada!')">Enviar Mensagem</button>
      </div>
    </div>`;

  const main = document.getElementById('profile-main');
  main.innerHTML = `
    <div class="card-box">
      <div class="card-box-header">
        <h3><svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg> Sobre a Empresa</h3>
      </div>
      <div class="card-box-body">
        <p style="font-size:15px;line-height:1.7;color:var(--text-secondary);margin-bottom:20px;">${c.about}</p>
        ${c.mission ? `<div style="background:var(--primary-light);border-left:3px solid var(--primary);border-radius:0 8px 8px 0;padding:14px 18px;margin-bottom:16px;">
          <div style="font-size:11px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--primary);margin-bottom:6px;">Missão</div>
          <p style="font-size:14px;color:var(--primary-dark);line-height:1.6;">${c.mission}</p>
        </div>` : ''}
        ${c.diferencial ? `<div style="background:var(--accent-light);border-left:3px solid var(--accent);border-radius:0 8px 8px 0;padding:14px 18px;">
          <div style="font-size:11px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--accent-dark);margin-bottom:6px;">Diferenciais Competitivos</div>
          <p style="font-size:14px;color:#92400E;line-height:1.6;">${c.diferencial}</p>
        </div>` : ''}
      </div>
    </div>

    <div class="card-box">
      <div class="card-box-header">
        <h3><svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg> O que a empresa oferece</h3>
        <span class="badge badge-primary">${c.ofertas.length} itens</span>
      </div>
      <div class="card-box-body">
        ${c.ofertas.map(o => `
          <div class="offer-item">
            <div class="offer-dot offer-dot-green"></div>
            <div>
              <div class="offer-item-label">${o.label}</div>
              <div class="offer-item-text">${o.text}</div>
            </div>
          </div>`).join('')}
      </div>
    </div>

    <div class="card-box">
      <div class="card-box-header">
        <h3><svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg> O que a empresa procura</h3>
        <span class="badge badge-accent">${c.demandas.length} demandas</span>
      </div>
      <div class="card-box-body">
        ${c.demandas.map(d => `
          <div class="demand-item">
            <div class="offer-dot offer-dot-amber"></div>
            <div>
              <div class="offer-item-label">${d.label}</div>
              <div class="offer-item-text">${d.text}</div>
            </div>
          </div>`).join('')}
      </div>
    </div>`;

  const sidebar = document.getElementById('profile-sidebar');
  sidebar.innerHTML = `
    <div class="card-box">
      <div class="card-box-header"><h3>Informações</h3></div>
      <div class="card-box-body" style="display:flex;flex-direction:column;gap:10px;">
        <div class="info-tag"><svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg><span><strong>${c.city}</strong> · ${c.state}</span></div>
        <div class="info-tag"><svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg><span>${c.employees} funcionários</span></div>
        <div class="info-tag"><svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg><span>Fundada em ${c.founded}</span></div>
        <div class="info-tag"><svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg><span><strong>${c.porte}</strong></span></div>
        <div class="info-tag"><svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg><a href="#" style="color:var(--primary);text-decoration:none;font-size:13px;">${c.site}</a></div>
      </div>
    </div>

    <div class="card-box">
      <div class="card-box-header"><h3>Segmento</h3></div>
      <div class="card-box-body">
        <span class="badge ${c.segClass}" style="font-size:13px;padding:6px 14px;">${c.segment}</span>
        <p style="font-size:13px;color:var(--text-muted);margin-top:10px;">Região: <strong style="color:var(--text-primary);">${c.region}</strong></p>
      </div>
    </div>

    <div class="card-box">
      <div class="card-box-header"><h3>Conecte-se</h3></div>
      <div class="card-box-body" style="display:flex;flex-direction:column;gap:10px;">
        <button class="btn btn-primary" style="width:100%;justify-content:center;" onclick="showToast('Solicitação enviada para ${c.name}!')">
          <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          Entrar em Contato
        </button>
        <button class="btn btn-secondary" style="width:100%;justify-content:center;" onclick="showToast('Parceria solicitada!')">
          <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          Solicitar Parceria
        </button>
        <button class="btn btn-ghost" style="width:100%;justify-content:center;" onclick="showToast('Mensagem enviada!')">
          <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          Enviar Mensagem
        </button>
      </div>
    </div>

    <div class="card-box">
      <div class="card-box-header"><h3>Empresas semelhantes</h3></div>
      <div class="card-box-body" style="display:flex;flex-direction:column;gap:12px;">
        ${companies.filter(x => x.id !== c.id && x.segment === c.segment).slice(0,2).map(x => `
          <div onclick="showProfile(${x.id})" style="display:flex;align-items:center;gap:10px;cursor:pointer;padding:8px;border-radius:8px;transition:background 0.15s;" onmouseover="this.style.background='var(--bg)'" onmouseout="this.style.background='transparent'">
            <div style="width:36px;height:36px;border-radius:8px;background:${x.color}20;color:${x.color};display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0;">${x.initials}</div>
            <div>
              <div style="font-size:13px;font-weight:600;">${x.name}</div>
              <div style="font-size:12px;color:var(--text-muted);">${x.city}, ${x.state}</div>
            </div>
          </div>`).join('') || '<p style="font-size:13px;color:var(--text-muted);">Nenhuma empresa semelhante cadastrada.</p>'}
      </div>
    </div>`;

  showPage('profile');
}

// ─── LOGIN ───
function fazerLogin() {
  const email = document.getElementById('login-email').value.trim();
  const senha = document.getElementById('login-senha').value;
  if (!email || !senha) {
    showToast('Preencha e-mail e senha para entrar.');
    return;
  }
  showToast('Login realizado com sucesso! Bem-vindo à plataforma.');
  setTimeout(() => showPage('marketplace'), 1200);
}

// ─── CADASTRO FINALIZAR ───
function finalizarCadastro() {
  const email = document.getElementById('cad-email').value.trim();
  const email2 = document.getElementById('cad-email2').value.trim();
  const senha = document.getElementById('cad-senha').value;
  const senha2 = document.getElementById('cad-senha2').value;
  if (!email || !senha) {
    showToast('Preencha o e-mail e a senha de acesso para continuar.');
    return;
  }
  if (email !== email2) {
    showToast('Os e-mails informados não coincidem. Verifique.');
    return;
  }
  if (senha.length < 8) {
    showToast('A senha deve ter no mínimo 8 caracteres.');
    return;
  }
  if (senha !== senha2) {
    showToast('As senhas informadas não coincidem. Verifique.');
    return;
  }
  showToast('Empresa cadastrada com sucesso! Acesse com seu e-mail e senha.');
  setTimeout(() => showPage('login'), 1400);
}

// ─── TOGGLE SENHA ───
function toggleSenhaVisLogin() {
  const inp = document.getElementById('login-senha');
  const ico = document.getElementById('eye-icon-login');
  if (inp.type === 'password') {
    inp.type = 'text';
    ico.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>';
  } else {
    inp.type = 'password';
    ico.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
  }
}
function toggleSenhaCad() {
  const inp = document.getElementById('cad-senha');
  const ico = document.getElementById('eye-icon-cad');
  if (inp.type === 'password') {
    inp.type = 'text';
    ico.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>';
  } else {
    inp.type = 'password';
    ico.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
  }
}
function toggleSenhaCad2() {
  const inp = document.getElementById('cad-senha2');
  const ico = document.getElementById('eye-icon-cad2');
  if (inp.type === 'password') {
    inp.type = 'text';
    ico.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>';
  } else {
    inp.type = 'password';
    ico.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
  }
}

function showToast(msg) {
  const t = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

// ─── INIT ───
window.addEventListener('load', () => {
  // Render featured cards on home
  const featured = companies.slice(0, 6);
  document.getElementById('featured-cards').innerHTML = featured.map(renderCard).join('');

  // Observe fade-up
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));

  // Navbar scroll
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
  });
});

// ── LÓGICA DE PASSOS ADICIONADA DO INDEX.HTML ──
let cpStep = 1;
const CP_TOTAL = 4;
const cpNames = ['Sua conta', 'Sobre você', 'Seu perfil', 'Vincular empresa'];

function cpUpdateUI() {
  document.getElementById('cpProgressFill').style.width = (cpStep / CP_TOTAL * 100) + '%';
  document.getElementById('cpStepNum').textContent = cpStep;
  document.getElementById('cpStepName').textContent = cpNames[cpStep - 1];
  
  document.querySelectorAll('[data-cp-step]').forEach(s => s.classList.remove('active'));
  const el = document.querySelector(`[data-cp-step="${cpStep}"]`);
  if (el) el.classList.add('active');
  
  document.getElementById('cpBackBtn').style.visibility = cpStep === 1 ? 'hidden' : 'visible';
  const nb = document.getElementById('cpNextBtn');
  nb.innerHTML = cpStep === CP_TOTAL ? 'Concluir Perfil' : 'Continuar';
}

function cpNext() {
  if (cpStep < CP_TOTAL) {
    cpStep++;
    cpUpdateUI();
  } else {
    document.getElementById('cpFormNav').style.display = 'none';
    document.querySelectorAll('[data-cp-step]').forEach(s => s.style.display = 'none');
    document.getElementById('cpSuccess').classList.add('active');
  }
}

function cpPrev() {
  if (cpStep > 1) {
    cpStep--;
    cpUpdateUI();
  }
}

function cpCheckEmail() {
  const v = document.getElementById('cpEmailField').value;
  const h = document.getElementById('cpEmailHelper');
  if (v && (v.endsWith('@gmail.com') || v.endsWith('@hotmail.com'))) {
    h.textContent = '✗ E-mail pessoal — use corporativo se possível';
    h.style.color = '#ef4444';
  } else if (v && v.includes('@')) {
    h.textContent = '✓ E-mail corporativo válido';
    h.style.color = '#10b981';
  }
}

function cpCheckPwd() {
  const v = document.getElementById('cpPwdField').value;
  const bars = document.querySelectorAll('#page-register-perfil .pwd-bar');
  const label = document.getElementById('cpPwdLabel');
  let s = Math.min(v.length / 2, 4);
  const cls = ['', 'weak', 'weak', 'med', 'strong'];
  const lbl = ['—', 'fraca', 'fraca', 'média', 'forte'];
  bars.forEach((b, i) => {
    b.className = 'pwd-bar';
    if (i < s) b.classList.add('fill', cls[Math.floor(s)]);
  });
  label.textContent = v ? lbl[Math.floor(s)] : '—';
}

function cpFilterCompanies() {
  const q = document.getElementById('cpCompanySearch').value.toLowerCase();
  const res = document.getElementById('cpCompanyResults');
  res.classList.toggle('open', q.length > 0);
}

function cpSelectCompany(name) {
  document.getElementById('cpCompanySearch').value = name;
  document.getElementById('cpCompanyResults').classList.remove('open');
}

let ceStep = 1;
const CE_TOTAL = 6;
const ceNames = ['Dados básicos', 'Localização', 'Sobre a empresa', 'O que oferece', 'O que busca', 'Contato e visual'];

function ceUpdateUI() {
  document.getElementById('ceProgressFill').style.width = (ceStep / CE_TOTAL * 100) + '%';
  document.getElementById('ceStepNum').textContent = ceStep;
  document.getElementById('ceStepName').textContent = ceNames[ceStep - 1];
  
  document.querySelectorAll('[data-ce-step]').forEach(s => s.classList.remove('active'));
  const el = document.querySelector(`[data-ce-step="${ceStep}"]`);
  if (el) el.classList.add('active');
  
  document.getElementById('ceBackBtn').style.visibility = ceStep === 1 ? 'hidden' : 'visible';
  const nb = document.getElementById('ceNextBtn');
  nb.innerHTML = ceStep === CE_TOTAL ? 'Concluir Empresa' : 'Continuar';
}

function ceNext() {
  if (ceStep < CE_TOTAL) {
    ceStep++;
    ceUpdateUI();
  } else {
    document.getElementById('ceFormNav').style.display = 'none';
    document.querySelectorAll('[data-ce-step]').forEach(s => s.style.display = 'none');
    document.getElementById('ceSuccess').classList.add('active');
  }
}

function cePrev() {
  if (ceStep > 1) {
    ceStep--;
    ceUpdateUI();
  }
}

function addListItemCad(type) {
  const list = document.getElementById(type === 'offer' ? 'offerListCad' : 'demandListCad');
  const num = list.children.length + 1;
  const label = type === 'offer' ? 'Oferta Adicional' : 'Demanda Adicional';
  const ph = type === 'offer' ? 'Ex: Título da Solução' : 'Ex: O que procura';
  
  const box = document.createElement('div');
  box.className = 'list-item-box';
  box.innerHTML = `
    <div class="list-item-box-head"><span>${label} ${num}</span><button type="button" class="list-item-remove" onclick="this.parentElement.parentElement.remove()">Remover</button></div>
    <div class="field"><label>Título</label><input type="text" class="form-input" placeholder="${ph}" style="width:100%;"></div>
    <div class="field"><label>Descrição</label><textarea class="form-textarea" rows="2" style="width:100%;"></textarea></div>
  `;
  list.appendChild(box);
}
-- ========================================================
-- SEED SQL: PORTFÓLIO LEONARDO ISAAC
-- Popula todas as tabelas com os dados iniciais do site
-- Execute no SQL Editor do Supabase após o schema.sql
-- ========================================================

-- Limpar dados existentes (ordem importa por causa de constraints)
TRUNCATE TABLE testimonials, clippings, social_initiatives, skills, certificates, projects, profile_settings RESTART IDENTITY CASCADE;

-- ============================================================
-- 1. PROFILE
-- ============================================================
INSERT INTO profile_settings (id, full_name, headline, bio, years_experience, people_impacted, cv_url, avatar_url, whatsapp, email, linkedin, github, instagram, location) VALUES
('profile-leo-1', 'Leonardo Isaac', 'Cientista da Computação & Full-Stack | Pós em Ciência de Dados & IA (UFOP)',
'Profissional com 25 anos de carreira em tecnologia — atuando como Desenvolvedor Full-Stack na AI/R Company (alocado na squad AMS Comercial da Embraer) e na pós-graduação em Ciência de Dados e Inteligência Artificial na UFOP. Especialista em unir engenharia de software de alta criticidade, modelos analíticos e inteligência artificial aplicada.',
25, '+7.000', '/docs/curriculum_LEONARDO_ISAAC.pdf', '/images/profile/foto_perfil.png',
'+5531988527732', 'contato@leoisaac.com.br',
'https://www.linkedin.com/in/leonardo-isaac-76148b52/?isSelfProfile=true',
'https://github.com/leoisf', 'https://www.instagram.com/isaac_leonardo/', 'Ouro Preto - MG, Brasil');

-- ============================================================
-- 2. SKILLS
-- ============================================================
INSERT INTO skills (id, name, category, display_order) VALUES
('sk-data-1', 'Python (Pandas, NumPy, Scikit-learn)', 'Data Science & IA', 1),
('sk-data-2', 'Databricks & Apache Spark', 'Data Science & IA', 2),
('sk-data-3', 'IA Generativa & Prompt Engineering', 'Data Science & IA', 3),
('sk-data-4', 'Agentic AI (Kiro & Cockpit Reasoning)', 'Data Science & IA', 4),
('sk-data-5', 'Recuperação da Informação & NLP', 'Data Science & IA', 5),
('sk-data-6', 'Redução de Dimensão (PCA, t-SNE)', 'Data Science & IA', 6),
('sk-data-7', 'Estatística Descritiva & Visualização', 'Data Science & IA', 7),
('sk-data-8', 'Power BI & Dashboards', 'Data Science & IA', 8),
('sk-agile-1', 'Certified SAFe® 6 Agilist', 'Agile / Gestão', 9),
('sk-agile-2', 'SAFe® 6 POPM', 'Agile / Gestão', 10),
('sk-agile-3', 'Scrum & Kanban', 'Agile / Gestão', 11),
('sk-agile-4', 'Gestão de Projetos & Equipes', 'Agile / Gestão', 12),
('sk-back-java', 'Java', 'Backend', 13),
('sk-back-kt', 'Kotlin', 'Backend', 14),
('sk-back-api', 'API First & RESTful Services', 'Backend', 15),
('sk-back-1', 'Node.js & Express', 'Backend', 16),
('sk-back-2', 'Python (Backend & Scripts)', 'Backend', 17),
('sk-db-1', 'PostgreSQL & AWS Aurora', 'Database', 18),
('sk-db-2', 'MySQL', 'Database', 19),
('sk-db-3', 'Supabase', 'Database', 20),
('sk-db-4', 'Modelagem Relacional', 'Database', 21),
('sk-front-1', 'React & Next.js', 'Frontend', 22),
('sk-front-2', 'TypeScript', 'Frontend', 23),
('sk-front-3', 'JavaScript (ES6+)', 'Frontend', 24),
('sk-front-4', 'Tailwind CSS', 'Frontend', 25),
('sk-front-5', 'WebDev (HTML5 & CSS3)', 'Frontend', 26),
('sk-ops-dd', 'Datadog (Observabilidade & APM)', 'DevOps / Infra', 27),
('sk-ops-lambda', 'AWS Lambda & Secrets Manager', 'DevOps / Infra', 28),
('sk-ops-1', 'Docker & Containers', 'DevOps / Infra', 29),
('sk-ops-2', 'AWS Cloud & Amazon Q', 'DevOps / Infra', 30),
('sk-ops-3', 'Git, GitHub & GitHub Copilot', 'DevOps / Infra', 31),
('sk-ops-4', 'Cloudflare Pages & CDN', 'DevOps / Infra', 32),
('sk-ops-5', 'Linux Server & Redes', 'DevOps / Infra', 33);

-- ============================================================
-- 3. PROJECTS (id text — schema ajustado)
-- ============================================================
INSERT INTO projects (id, title, slug, short_description, full_description, technologies, image_url, github_url, live_url, category, is_featured, display_order, repo_name, repo_type, primary_language, default_branch, highlights, clipping_anchor) VALUES
('proj-data-1', 'Pipeline de Ciência de Dados & Machine Learning (UFOP)', 'pipeline-ciencia-dados-ufop',
'Pipelines analíticos com Python (Pandas, Scikit-learn, Seaborn) para recuperação de informação, redução dimensional (PCA) e modelagem descritiva.',
'Projeto acadêmico e técnico desenvolvido no programa de Pós-Graduação em Ciência de Dados da UFOP (Conceito A). Abrange pré-processamento avançado de dados heterogêneos, engenharia de atributos, redução dimensional com PCA e t-SNE, treinamento de classificadores supervisionados e visualizações interpretáveis em Jupyter Notebooks.',
ARRAY['Python','Pandas','Scikit-learn','PCA','t-SNE','Matplotlib','Seaborn','Jupyter'],
'/images/projects/system.jpg', 'https://github.com/leoisf/CDD106---TECNICAS-DE-REDUCAO-DE-DIMENSAO', NULL,
'Data & IA', true, 1, 'leoisf/CDD106---TECNICAS-DE-REDUCAO-DE-DIMENSAO', 'public', 'Python', 'main',
ARRAY['Pipelines analíticos com Pandas, NumPy, Scikit-learn e visualizações interpretáveis','Redução dimensional avançada com PCA e t-SNE preservando variância estatística','Notebooks reprodutíveis focados em recuperação de informação e estatística descritiva'],
NULL),

('proj-turguides', 'TurGuides - Plataforma Conectando Guias a Turistas', 'turguides-app',
'Aplicativo mobile desenvolvido em Dart/Flutter para intermediação direta entre guias locais e turistas com geolocalização e roteiros.',
'Solução para turismo inteligente com geolocalização de atrativos históricos e conexão entre guias credenciados e visitantes. Construído com arquitetura reativa em Flutter/Dart, integração de APIs de mapas, gerenciamento de estado e interface intuitiva.',
ARRAY['Dart','Flutter','Mobile','REST API','Geolocalização','Git'],
'/images/projects/system.jpg', 'https://github.com/leoisf/TurGuides', NULL,
'Full Stack', true, 2, 'leoisf/TurGuides', 'public', 'Dart', 'main',
ARRAY['Aplicativo móvel multiplataforma com interfaces reativas em Dart e Flutter','Mapeamento de rotas turísticas e conexão dinâmica entre guias e viajantes','Código aberto disponibilizado sob licença MIT no GitHub'],
NULL),

('proj-embraer-ams', 'Sustentação AMS & Engenharia Web Embraer (AI/R)', 'sustentacao-ams-embraer',
'Atuação como Full-Stack Developer na Squad de Sustentação AMS Comercial da Embraer: sistemas web com Java, Kotlin, React, API First e Cloud AWS.',
'Atuação técnica remota como Desenvolvedor Web Full Stack na sustentação contínua de sistemas web de missão crítica para o segmento de aviação comercial da Embraer (sede em São José dos Campos - SP).',
ARRAY['Java','Kotlin','React','AWS Aurora','AWS Lambda','Datadog','PostgreSQL','AWS Secrets Manager','API First','GitHub Copilot','Kiro'],
'/images/projects/system_e.jpg', NULL, NULL,
'Full Stack', true, 3, 'Embraer / Squad AMS Comercial', 'enterprise', 'Java / Kotlin', 'production',
ARRAY['Sustentação de sistemas web críticos de aviação comercial com arquitetura API First','Microsserviços resilientes em Java e Kotlin com AWS Aurora e funções serverless Lambda','Observabilidade APM em tempo real com Datadog e suporte de IA generativa (GitHub Copilot/Kiro)'],
NULL),

('proj-1', 'Portfólio Web Moderno & Painel Dinâmico', 'portfolio-web-moderno',
'Arquitetura Jamstack de alta performance com Next.js 16, TypeScript, Tailwind CSS, Supabase (PostgreSQL + Auth + Storage) e deploy Cloudflare.',
'Refatoração completa do ecossistema do portfólio pessoal migrado de WordPress para uma arquitetura moderna sem custos fixos de servidor.',
ARRAY['Next.js','TypeScript','Tailwind CSS','Supabase','PostgreSQL','Cloudflare Pages'],
'/images/projects/system.jpg', 'https://github.com/leoisf/portfolio-leoisaac', 'https://leoisaac.com.br',
'Full Stack', true, 4, 'leoisf/portfolio-leoisaac', 'public', 'TypeScript', 'master',
ARRAY['Arquitetura Jamstack Next.js 16 com exportação estática ultra-veloz na Cloudflare','Integração híbrida Supabase para persistência de dados, autenticação e storage','Design responsivo com tema Dark/Light, internacionalização (i18n) e SEO técnico'],
NULL),

('proj-api-crud', 'API RESTful Modular com Node.js & TypeScript', 'api-crud-typescript-nodejs',
'Serviço de backend em TypeScript com arquitetura limpa em camadas, validações rigorosas, rotas REST e conteinerização Docker.',
'API desenvolvida aplicando conceitos modernos de tipagem estrita com TypeScript, separação de responsabilidades em camadas de serviço e controlador, tratamento uniforme de exceções e preparação para orquestração em contêineres Docker.',
ARRAY['TypeScript','Node.js','Express','Docker','REST API','Git'],
'/images/projects/system_e.jpg', 'https://github.com/leoisf/api-crud-typescript-nodejs', NULL,
'Full Stack', true, 5, 'leoisf/api-crud-typescript-nodejs', 'public', 'TypeScript', 'master',
ARRAY['Arquitetura em camadas com tipagem rigorosa em TypeScript e Express','Tratamento robusto de requisições RESTful e padronização de respostas JSON','Ambiente padronizado pronto para execução e testes via Docker container'],
NULL),

('proj-compass', 'Transformação Digital & Agilidade Vivo B2B (AI/R)', 'transformacao-digital-vivo-b2b',
'Atuação analítica e técnica no Programa Estruturante Fênix (Vivo B2B) com SAFe® 6, ecossistema CRM Salesforce, Azure Cloud e IA Generativa.',
'Participação de alto nível na governança ágil e entrega contínua de funcionalidades críticas no projeto Vivo Fênix B2B.',
ARRAY['SAFe® 6 Agilist','Salesforce CRM','Microsoft Azure','Jira','Kiro AI','Databricks'],
'/images/projects/system_e.jpg', NULL, NULL,
'Full Stack', true, 6, 'Vivo Fênix B2B / AI/R', 'enterprise', 'Salesforce / SAFe', 'release',
ARRAY['Governança técnica ágil em entregas contínuas em larga escala com SAFe® 6 Agilist','Alinhamento em ecossistema empresarial Salesforce CRM e nuvem Microsoft Azure','Adoção de esteiras com inteligência artificial generativa e Agentic AI para eficiência'],
NULL),

('proj-2', 'Telecentros Comunitários - Inclusão Digital', 'telecentros-comunitarios',
'Coordenação de projeto público pioneiro de inclusão digital que atendeu mais de 7.000 cidadãos com acesso gratuito à internet e cursos.',
'Iniciativa realizada em parceria com a Câmara Municipal de Ouro Preto. Atuação na coordenação geral, capacitação técnica de instrutores, gestão da infraestrutura de redes e laboratórios de informática.',
ARRAY['Gestão de Projetos','Infraestrutura de Redes','LTSP','Linux','Capacitação','Inclusão Digital'],
'/images/projects/tc.jpeg', NULL, NULL,
'Social / Inclusão', true, 7, 'Câmara Municipal de Ouro Preto / Telecentros', 'social', 'Linux / LTSP', 'distritos',
ARRAY['Mais de 7.000 cidadãos certificados em inclusão digital e tecnologias comunitárias','Implantação de redes públicas baseadas em LTSP (Linux Terminal Server) e software livre','Mais de 15 anos de sustentação, com ampla repercussão histórica registrada na imprensa'],
'#clipping'),

('proj-3', 'Projeto Escola Digital', 'projeto-escola-digital',
'Revitalização e automação de laboratórios de informática em escolas municipais para viabilizar novas ferramentas de aprendizagem.',
'Desenvolvido na Prefeitura de Ouro Preto visando reduzir os impactos da era da informação nas instituições municipais.',
ARRAY['Infraestrutura','Hardware','Linux / Windows','Treinamento Técnico','Inclusão Digital'],
'/images/projects/ED.png', NULL, NULL,
'Social / Inclusão', true, 8, 'Secretaria Municipal de Educação / PMOP', 'social', 'Hardware & Redes', 'escolas',
ARRAY['Revitalização de parques de computadores e laboratórios inoperantes na rede municipal','Formação técnica continuada para servidores e corpo docente das escolas públicas','Redução da exclusão digital e modernização dos ambientes pedagógicos comunitários'],
'#clipping');

-- ============================================================
-- 4. CERTIFICATES
-- ============================================================
INSERT INTO certificates (id, title, issuer, issue_date, image_url, category, display_order, is_featured) VALUES
('cert-kiro-agentic','Certified AI/R Kiro Agentic AI','AI/R Company','2026-07','/images/certificates/AIR_Certified_Kiro_Agentic_AI.png','Data & IA',1,true),
('cert-reasoning','AI Cockpit Reasoning Certified','AI/R Company','2026-07','/images/certificates/AIR_AI_Cockpit_Reasoning_Certified.png','Data & IA',2,true),
('cert-kiro-dev','Amazon Kiro: Agentic AI Development','AI/R Company','2026-03','/images/certificates/AIR_Amazon_Kiro_Agentic_AI_Development.png','Data & IA',3,false),
('cert-aws-prompt','Prompt Engineering with Generative AI','AWS Training & Certification','2024','/images/certificates/AWS_Prompt_Engineering_Generative_AI.png','Data & IA',4,true),
('cert-aws-q-fund','Amazon Q Developer Fundamentals','AWS Training & Certification','2024','/images/certificates/AWS_Amazon_Q_Developer_Fundamentals.png','Data & IA',5,true),
('cert-safe-agilist','Certified SAFe® 6 Agilist','Scaled Agile','2025-04','/images/certificates/Certified_SAFe_6_Agilist.png','Metodologias Ágeis',6,true),
('cert-safe-popm','SAFe® 6 Product Owner / Product Manager (POPM)','Scaled Agile','2025','/images/certificates/SAFe_POPM.png','Metodologias Ágeis',7,true),
('cert-gov-mg-projetos','Introdução ao Planejamento e Gerenciamento de Projetos','Governo de Minas / Projeto Estruturador','2006-05','/images/certificates/09.png','Metodologias Ágeis',8,false),
('cert-alura-docker','Docker: Criando Containers sem Dor de Cabeça','Alura','2023-06','/images/certificates/Alura_Docker_Containers.png','Cloud / DevOps',9,false),
('cert-air-software-seguro','Desenvolvimento de Software Seguro','AI/R Company','2026-06','/images/certificates/AIR_Desenvolvimento_Software_Seguro.png','Cloud / DevOps',10,false),
('cert-air-sec-info','Segurança da Informação - AIR 2026','AI/R Company','2026-08','/images/certificates/AIR_Seguranca_da_Informacao_2026.png','Cloud / DevOps',11,false),
('cert-rnp-proinfo','Formação de Suporte Técnico Para Laboratórios Proinfo (32h)','Escola Superior de Redes RNP / IBICT / UnB','2010-10','/images/certificates/16.png','Cloud / DevOps',12,false),
('cert-ufop-linux','Curso de Introdução em Linux (40h)','UFOP - Universidade Federal de Ouro Preto','2004-12','/images/certificates/6.png','Cloud / DevOps',13,false),
('cert-python-ufmg','Composição de Programas em Python (10h)','UFMG - Universidade Federal de Minas Gerais (DCC)','2020-07','/images/certificates/28.png','Desenvolvimento',14,false),
('cert-benchmark','Benchmark Certificate 2023','Compass UOL / AI/R','2023-08','/images/certificates/benchmark_certificate_2023.jpg','Desenvolvimento',15,false),
('cert-alura-typescript','TypeScript: Evoluindo seu JavaScript','Alura','2023-06','/images/certificates/Alura_TypeScript.png','Desenvolvimento',16,false),
('cert-alura-nodejs','Node.js: Streaming de Dados e Repositório','Alura','2023-06','/images/certificates/Alura_NodeJS_Streaming.png','Desenvolvimento',17,false),
('cert-alura-rest','REST com Node.js: API com Express e MySQL','Alura','2023-06','/images/certificates/Alura_Rest_NodeJS_MySQL.png','Desenvolvimento',18,false),
('cert-alura-js-browser','JavaScript: Conhecendo o Browser e Padrões de Projeto','Alura','2023-06','/images/certificates/Alura_JavaScript_Browser.png','Desenvolvimento',19,false),
('cert-dio-es6','JavaScript ES6 Essencial (4h)','Digital Innovation One','2020-04','/images/certificates/24.png','Desenvolvimento',20,false),
('cert-dio-angular','Introdução ao Angular 8 (5h)','Digital Innovation One','2020-04','/images/certificates/26.png','Desenvolvimento',21,false),
('cert-dio-bootstrap','Construindo Páginas para Internet com Bootstrap (4h)','Digital Innovation One','2020-04','/images/certificates/25.png','Desenvolvimento',22,false),
('cert-dio-js-web','Programação para Internet com JavaScript (2h)','Digital Innovation One','2020-04','/images/certificates/27.png','Desenvolvimento',23,false),
('cert-dio-jquery','Introdução à Biblioteca jQuery (2h)','Digital Innovation One','2020-04','/images/certificates/23.png','Desenvolvimento',24,false),
('cert-ufop-android-1','Programação para Dispositivos Móveis Android - Módulo I (32h)','Framework Training Center','2013-12','/images/certificates/20.png','Desenvolvimento',25,false),
('cert-ufop-android-2','Programação para Dispositivos Móveis Android - Módulo II (32h)','Framework Training Center','2013-12','/images/certificates/21.png','Desenvolvimento',26,false),
('cert-ufop-omnet','Curso de Omnet++ (8h) - Laboratório IMÓBILIS','UFOP / DECOM','2014-05','/images/certificates/22.jpeg','Desenvolvimento',27,false),
('cert-ufop-rails','I Workshop da Computação: Ruby on Rails (4h)','UFOP / DECOM','2013-06','/images/certificates/17.png','Desenvolvimento',28,false),
('cert-bb-telecentros-1','Formação Básica de Coordenadores de Telecentros Comunitários','Banco do Brasil & ONG Programando o Futuro','2005-03','/images/certificates/08.png','Inclusão Digital & Social',29,false),
('cert-bb-telecentros-2','Metodologia para Capacitação de Monitores de Telecentros (56h)','Fundação Banco do Brasil & ONG Programando o Futuro','2006-07','/images/certificates/12.png','Inclusão Digital & Social',30,false),
('cert-mct-inclusao','Seminário Inclusão Digital: Impactos e Oportunidades no Sudeste','Ministério da Ciência e Tecnologia & Governo de Minas','2005-09','/images/certificates/10.png','Inclusão Digital & Social',31,false),
('cert-personalidade-2006','Personalidade do Ano 2006 - Destaque Cultura & Telecentros','Comissão de Juventude de Ouro Preto','2006-12','/images/certificates/18.png','Inclusão Digital & Social',32,false),
('cert-ctid-oficina','8ª Oficina para Inclusão Digital - CTID','Comitê Técnico de Inclusão Digital','2009-11','/images/certificates/14.png','Inclusão Digital & Social',33,false),
('cert-minc-cultura','Encontro de Conhecimentos Livres & MetaReciclagem (24h)','Ministério da Cultura - Programa Cultura Viva','2006-06','/images/certificates/13.png','Inclusão Digital & Social',34,false),
('cert-ufop-openoffice','Curso de Treinamento em OpenOffice (40h)','UFOP - Universidade Federal de Ouro Preto','2004-12','/images/certificates/7.png','Inclusão Digital & Social',35,false),
('cert-sebrae-empreender','Aprender a Empreender pela Internet (16h)','SEBRAE','2006-07','/images/certificates/11.png','Inclusão Digital & Social',36,false),
('cert-prodemge-info','Informática Instrumental (80h)','SEE-MG & Prodemge','1998-12','/images/certificates/02.png','Inclusão Digital & Social',37,false),
('cert-unesco-fundamental','1º Ciclo do Ensino Fundamental - UNESCO','E.E. Dom Velloso','1997-12','/images/certificates/01.png','Inclusão Digital & Social',38,false);

-- ============================================================
-- 5. SOCIAL INITIATIVES
-- ============================================================
INSERT INTO social_initiatives (id, title, role, period, impact_metric, description, image_url, achievements, display_order) VALUES
('soc-1','Telecentros Comunitários','Coordenador Geral & Gestor de TI','Aprox. 15 anos de atuação','+7.000 Pessoas Beneficiadas',
'Espaços públicos providos de computadores conectados à Internet em banda larga, com o objetivo de promover a inclusão digital e social através do ensino prático de informática, cidadania e acesso a serviços digitais.',
'/images/projects/tc.jpeg',
ARRAY['Mais de 7.000 pessoas capacitadas com cursos gratuitos de informática','Manutenção e sustentação de unidades de telecentros em distritos e bairros','Formação de instrutores e equipe técnica de apoio comunitário','Parceria pioneira com a Câmara Municipal de Ouro Preto'],
1),
('soc-2','Projeto Escola Digital','Técnico Especialista & Coordenador Técnico','Prefeitura Municipal de Ouro Preto','Centenas de Alunos & Educadores',
'Visando reduzir os impactos gerados pela era da informação nas instituições de ensino municipais, promoveu a revitalização de laboratórios que se encontravam parados ou subutilizados, transformando-os em ferramentas ativas de ensino.',
'/images/projects/ED.png',
ARRAY['Recuperação e reaproveitamento de dezenas de computadores','Instalação e configuração de redes locais e segurança de acesso','Cursos de capacitação e treinamentos para servidores e professores municipais'],
2);

-- ============================================================
-- 6. CLIPPINGS (53 itens)
-- ============================================================
INSERT INTO clippings (id, title, source, date, image_url, category, display_order) VALUES
('clip-1','Inauguração de Unidade de Acesso Digital em Ouro Preto','Jornal de Ouro Preto','Histórico','/images/clipping/1.png','Inclusão Digital',1),
('clip-2','Cursos Gratuitos de Informática nos Distritos de Ouro Preto','Voz Ativa Notícias','Histórico','/images/clipping/2.png','Telecentros',2),
('clip-3','Formatura de Turmas Comunitárias em Cidadania e Tecnologia','Diário de Ouro Preto','Histórico','/images/clipping/3.png','Telecentros',3),
('clip-4','Telecentros Comunitários: Democratizando o Conhecimento Digital','Tribuna Regional','Histórico','/images/clipping/4.png','Telecentros',4),
('clip-5','Inclusão Digital para Jovens e Terceira Idade nos Bairros','Gazeta de Ouro Preto','Histórico','/images/clipping/5.png','Inclusão Digital',5),
('clip-6','Capacitação Profissional Gratuita Impulsiona Jovens no Mercado','Jornal Voz Ativa','Histórico','/images/clipping/6.png','Inclusão Digital',6),
('clip-7','Pioneirismo em Software Livre com Terminais Leves LTSP','Boletim de Tecnologia Municipal','Histórico','/images/clipping/7.png','Telecentros',7),
('clip-8','Laboratório de Informática Comunitário Atende Centenas de Alunos','Comunicação Social','Histórico','/images/clipping/8.png','Telecentros',8),
('clip-9','Revitalização e Manutenção de Equipamentos nas Escolas','Mídia Ouro Preto','Histórico','/images/clipping/9.png','Escola Digital',9),
('clip-10','Inclusão Sociodigital: Transformação Através da Educação e TI','Estado de Minas - Regional','Histórico','/images/clipping/10.png','Inclusão Digital',10),
('clip-11','Novas Turmas de Informática Básica e Ferramentas de Escritório','Diário de Notícias Ouro Preto','Histórico','/images/clipping/11.png','Telecentros',11),
('clip-12','Expansão dos Serviços de Acesso à Internet nos Distritos','Voz Ativa','Histórico','/images/clipping/12.png','Inclusão Digital',12),
('clip-13','Escola Digital Capacita Professores e Servidores da Rede Pública','Jornal Ouro Preto em Foco','Histórico','/images/clipping/13.png','Escola Digital',13),
('clip-14','Modernização Tecnológica e Recuperação de Máquinas Escolares','Informativo Educação Ouro Preto','Histórico','/images/clipping/14.png','Escola Digital',14),
('clip-15','Oficinas Digitais Levam Oportunidades aos Moradores da Região','Gazeta Regional','Histórico','/images/clipping/15.png','Inclusão Digital',15),
('clip-16','Acesso Livre à Informação: O Papel dos Telecentros na Comunidade','Tribuna de Ouro Preto','Histórico','/images/clipping/16.png','Telecentros',16),
('clip-17','Parceria Entre Câmara Municipal e Sociedade Civil em Tecnologia','Jornal da Câmara de Ouro Preto','Histórico','/images/clipping/17.png','Telecentros',17),
('clip-18','Cidadania na Rede: Como o Acesso Digital Reduz Desigualdades','Voz Ativa','Histórico','/images/clipping/18.png','Inclusão Digital',18),
('clip-19','Alunos da Rede Municipal Desenvolvem Projetos em Laboratórios','Boletim Escolar Municipal','Histórico','/images/clipping/19.png','Escola Digital',19),
('clip-20','Entrega de Certificados de Conclusão em Formação Digital','Diário de Ouro Preto','Histórico','/images/clipping/20.png','Telecentros',20),
('clip-21','Tecnologia como Ferramenta Pedagógica nas Escolas Municipais','Revista Educação & Tecnologia','Histórico','/images/clipping/21.png','Escola Digital',21),
('clip-22','Crianças e Jovens Aprendem Informática com Metodologia Prática','Gazeta de Ouro Preto','Histórico','/images/clipping/22.png','Telecentros',22),
('clip-23','Espaços Digitais Promovem Empreendedorismo Comunitário','Mídia Regional','Histórico','/images/clipping/23.png','Inclusão Digital',23),
('clip-24','Ampliação da Rede de Telecentros Leva Cidadania aos Distritos','Jornal de Ouro Preto','Histórico','/images/clipping/24.png','Telecentros',24),
('clip-25','Telecentros Comunitários Levam Cidadania e Tecnologia aos Bairros','Voz Ativa / Notícias Locais','Histórico','/images/clipping/25.png','Telecentros',25),
('clip-26','Integração Comunitária e Cursos Noturnos para Trabalhadores','Diário Regional','Histórico','/images/clipping/26.png','Telecentros',26),
('clip-27','Apoio a Estudantes com Pesquisas Escolares nos Centros Digitais','Informativo Municipal','Histórico','/images/clipping/27.png','Inclusão Digital',27),
('clip-28','Cultura Digital: Exposições e Atividades nos Laboratórios','Jornal Ouro Preto Cultural','Histórico','/images/clipping/28.png','Inclusão Digital',28),
('clip-29','Modernização da Infraestrutura de Redes nas Unidades Educacionais','Boletim Técnico de TI','Histórico','/images/clipping/29.png','Escola Digital',29),
('clip-30','Capacitação Continuada de Instrutores e Monitores Comunitários','Comunicação Municipal','Histórico','/images/clipping/30.png','Telecentros',30),
('clip-31','Democratização da Informática: Histórias de Superação e Aprendizado','Voz Ativa','Histórico','/images/clipping/31.png','Inclusão Digital',31),
('clip-32','Transformação Digital e Apoio às Escolas Públicas','Notícias de Minas','Histórico','/images/clipping/32.png','Escola Digital',32),
('clip-33','Reaproveitamento Inteligente de Hardware em Laboratórios Públicos','EcoTecnologia Regional','Histórico','/images/clipping/33.png','Escola Digital',33),
('clip-34','Cursos Gratuitos de Informática Formam Novas Turmas','Comunicação Social','Histórico','/images/clipping/34.png','Telecentros',34),
('clip-35','Incentivo à Alfabetização Digital para Adultos e Idosos','Gazeta Ouro-Pretana','Histórico','/images/clipping/35.png','Inclusão Digital',35),
('clip-36','Formação de Novos Alunos e Capacitação nos Telecentros','Diário de Ouro Preto','Histórico','/images/clipping/36.png','Telecentros',36),
('clip-37','Seminário Regional Destaca Sucesso dos Telecentros em Minas','Imprensa Mineira','Histórico','/images/clipping/37.png','Inclusão Digital',37),
('clip-38','Projeto de Inclusão Digital Beneficia Milhares de Cidadãos','Jornal Ouro Preto','Histórico','/images/clipping/38.png','Telecentros',38),
('clip-39','Inovação no Ensino: Escolas Integradas com Recursos Digitais','Boletim Municipal','Histórico','/images/clipping/39.png','Escola Digital',39),
('clip-40','Impacto Social: Mais de 7.000 Pessoas Beneficiadas por Cursos de TI','Voz Ativa em Destaque','Histórico','/images/clipping/40.png','Inclusão Digital',40),
('clip-41','Juventude Conectada: Informática Básica e Avançada para Jovens','Jornal da Juventude','Histórico','/images/clipping/41.png','Telecentros',41),
('clip-42','Capacitação Tecnológica de Jovens e Adultos na Comunidade','Imprensa Regional','Histórico','/images/clipping/42.png','Inclusão Digital',42),
('clip-43','Laboratórios Digitais Auxiliam Professores no Planejamento Escolar','Informativo SEMED Ouro Preto','Histórico','/images/clipping/43.png','Escola Digital',43),
('clip-44','Rede Comunitária de Conectividade Ganha Reconhecimento Regional','Tribuna Livre','Histórico','/images/clipping/44.png','Telecentros',44),
('clip-45','Laboratórios Escolares Ativos: Educação e Tecnologia Integradas','Boletim Informativo Municipal','Histórico','/images/clipping/45.png','Escola Digital',45),
('clip-46','Escola Digital: Revitalização de Laboratórios de Informática','Câmara Municipal & Prefeitura de Ouro Preto','Histórico','/images/clipping/46.png','Escola Digital',46),
('clip-47','Oficinas Práticas de Digitação, Internet e Ferramentas Web','Gazeta Notícias','Histórico','/images/clipping/47.png','Telecentros',47),
('clip-48','Cidadania e Inclusão: Ouro Preto na Vanguarda da Educação Digital','Diário de Minas Gerais','Histórico','/images/clipping/48.png','Inclusão Digital',48),
('clip-49','Inovação Social: Da Manutenção de Redes à Gestão de Projetos','Mídia Ouro Preto','Histórico','/images/clipping/49.png','Inclusão Digital',49),
('clip-50','Inclusão Digital e Acesso Gratuito à Internet em Ouro Preto','Jornal de Ouro Preto / Mídia Regional','Histórico','/images/clipping/50.png','Inclusão Digital',50),
('clip-51','Conexão Cidadã: Tecnologia a Serviço das Comunidades Rurais','Voz Ativa dos Distritos','Histórico','/images/clipping/51.png','Inclusão Digital',51),
('clip-52','Modernização e Sustentabilidade de Redes nos Polos Comunitários','Tecnologia & Sociedade','Histórico','/images/clipping/52.png','Telecentros',52),
('clip-53','Registro Histórico: Duas Décadas de Transformação Social com TI','Memória & História Ouro Preto','Histórico','/images/clipping/53.png','Inclusão Digital',53);

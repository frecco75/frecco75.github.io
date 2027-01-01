(function(){
  var EN={
    'e.bnp.t':'Craft Coach',
    'meta.title':'Fabien Recco · Freelance Staff Engineer & Java/Kotlin Architect',
    'meta.desc':'Freelance staff engineer and Java/Kotlin architect with 15 years of experience. Redesign, scaling, craft coaching and AI agent integration. Remote.',
    'skip':'Skip to content',
    'nav.label':'Main navigation',
    'lang.label':'Language',
    'nav.about':'About',
    'nav.skills':'Expertise',
    'nav.experience':'Experience',
    'nav.projects':'Venture',
    'pr.t':'Entrepreneurial project',
    'pr.date':'ongoing',
    'pr.meta':'A complete software platform and its first business web application, built with AI across the whole lifecycle',
    'pr.1':'In-house platform in Kotlin and Spring Boot 4: hexagonal modular monolith, contract-first APIs and code generators.',
    'pr.2':'Next.js, React and Tailwind web application, built on an in-house design system documented in Storybook.',
    'pr.3':'Authentication with Keycloak (Quarkus), custom extensions and a Keycloakify theme.',
    'pr.4':'AI built into the product with Spring AI, and development assisted by an agent harness (specialised roles, guardrails, independent review).',
    'pr.5':'Architecture tests and Playwright journeys, GitHub Actions CI, local environment with Docker Compose.',
    'nav.education':'Education',
    'nav.contact':'Contact',
    'hero.intro':"Backend software engineer specialising in the JVM ecosystem (Kotlin, Java, Spring). For 15 years I have been designing and evolving high-traffic e-commerce platforms, and helping teams write simpler, safer, better-tested code.",
    'hero.ai':"In the age of coding agents, software craftsmanship matters more than ever: it is what keeps AI in check and changes free of regressions.",
    'hero.kicker':'// Staff Engineer · Architect · Lead Developer · Craft Coach',
    'hero.cta':'Get in touch',
    'about.p1':"From Rakuten, Promovacances and Intermarché to Galeries Lafayette and BlaBlaCar, I grew from developer to tech lead, then lead developer.",
    'about.p2':"Freelance since 2020, I work as a lead developer, architect or craft coach.",
    'about.edu':"Educated at Université Paris-Saclay, then ENSIIE; holder of the EUR ING title.",
    'about.p3':"AI is also part of my job. Beyond coding assistants, I work on harness engineering (agents, context, guardrails), with the same standards as for the rest of the code: tests, review, readable architecture.",
    'about.p4':"What drives me is sharing knowledge. Tech talks, pair and mob programming, code reviews and mentoring developers are part of every assignment.",
    'fig.1':'<strong>15 years</strong>in software engineering',
    'fig.2':'<strong>30+ repositories</strong>built on a shared Kotlin/Java foundation at Galeries Lafayette',
    'fig.3':'<strong>~20 microservices</strong>under my responsibility at Intermarché',
    'fig.4':'<strong>10 M</strong>unique visitors per month at Rakuten',
    'fig.5':'<strong>40 M</strong>active members a year at BlaBlaCar',
    'fig.6':'<strong>41 countries</strong>served by BlaBlaCar',
    'sk.jvm':'Kotlin, Java 25, Spring Boot, Spring Batch and Integration, Hibernate, Arrow, Vavr.',
    'sk.archi':'Microservices, event-driven, hexagonal, contract first and schema first, modular monorepo foundations.',
    'sk.ai.t':'Applied AI',
    'sk.ai':'Personal platform run by around 30 AI agents: spec-driven development, ADRs, shared memory, skills, MCP, audits.',
    'sk.cloud.t':'Cloud and data',
    'sk.iam.t':'Security and identity (IAM)',
    'sk.iam':'Keycloak, OAuth2 / OIDC, Spring Security.',
    'sk.lead.t':'Technical leadership',
    'sk.lead':'Scoping, technical choices, coaching and tech talks, in service of clean and tested code: refactoring, TDD/BDD, mutation testing, Railway Oriented Programming, null safety.',
    'd.bbc':'Nov 2025 – present',
    'm.bbc':'<a class="org" href="https://www.blablacar.com" target="_blank" rel="noopener">BlaBlaCar</a> · Freelance · remote',
    'x.bbc':'Backend development for carpooling, first on ride supply (carpool supply), then in the Search squad, before returning to supply. Migrations to Java 25 and Spring Boot 4; introduced JSpecify / NullAway and rolled it out across teams.',
    'd.bnp':'Sep – Nov 2025',
    'x.bnp':'Coaching development teams on software craftsmanship practices.',
    'd.gl2':'Aug 2022 – Jun 2025',
    'x.gl2.1':'Designed a Kotlin/Java technical foundation as a monorepo (libraries, linters, plugins, code generators), adopted by more than 30 repositories.',
    'x.gl2.2':'Migration to Java 21, Kotlin 2 and Spring Boot 3; null safety with JSpecify and NullAway.',
    'x.gl2.3':'E-merchandising overhaul: integration of Attraqt then Grid Dynamics, aggregating stock, product and analytics data feeds.',
    'x.gl2.4':'CIAM: Keycloak upgrade and custom provider development.',
    'x.gl2.5':'POCs on startup time (AOT, CDS, native image) and observability (OpenTelemetry).',
    'd.armis':'Nov 2021 – Jul 2022',
    'm.armis':'<a class="org" href="https://armis.tech" target="_blank" rel="noopener">ARMIS.TECH</a> · Freelance · remote',
    'x.armis':'Technical reboot of a SaaS product: defined the new microservices architecture and the Spring Boot / Kotlin stack, IAM with Keycloak, GraphQL (Netflix DGS) and REST APIs, rebuilt the CI/CD pipelines. Backend tech lead and coach for junior developers.',
    'd.gl1':'Apr 2019 – Oct 2021',
    'm.gl1':'<a class="org" href="https://www.galerieslafayette.com" target="_blank" rel="noopener">Galeries Lafayette</a> · via Publicis Sapient, then freelance',
    'x.gl1':'Rebuild of the e-commerce platform (a programme of 100+ people): cart, order, payment (PSD2 / 3DS2 compliance), delivery and content microservices. I introduced the Kotlin stack, the backend test pyramid (unit, mutation, integration, API) and a microservice generator, and ran workshops on functional programming.',
    'd.itm':'Aug 2017 – Mar 2019',
    'm.itm':'<a class="org" href="https://www.intermarche.com" target="_blank" rel="noopener">Intermarché</a> · via Publicis Sapient (permanent)',
    'x.itm':'Rebuild of Intermarché Drive (mobile apps, website, in-store picking, back office; a programme of 120+ people). Tech lead of the Services team and owner of ~20 microservices deployed on GCP. I managed 4 senior developers and handled scoping, code reviews, production releases and handover.',
    'd.krv':'Jun 2014 – Jul 2017',
    'm.krv':'<a class="org" href="https://www.karavel.com" target="_blank" rel="noopener">Karavel – Promovacances</a> · permanent',
    'x.krv':"Developed the group's B2C websites (Promovacances, Fram, PartirPasCher) and white-label sites for partners (Opodo, GO Voyages, eDreams). In charge of release management, continuous integration and technical mentoring.",
    'd.rkt':'Feb 2011 – May 2014',
    'm.rkt':'<a class="org" href="https://global.rakuten.com/corp/" target="_blank" rel="noopener">Rakuten France</a> · final-year internship, then permanent',
    'x.rkt':'Buyers feature team of a marketplace with 10M+ monthly visitors: checkout optimisation (A/B tests, one-click payment), payment provider and 3-D Secure integration, fraud reduction and launch of the B2B2C business.',
    'x.before.t':'Before 2011',
    'x.before':'<strong><a href="https://www.wonderbox.fr" target="_blank" rel="noopener">Wonderbox</a></strong>, web developer internship (2010): partner availability management tool (PHP, Zend Framework).',
    'x.before2':'<strong>Tigersun Media Group</strong>, PHP developer internship (2009): rebuilt the Centerblog e-ticket system, built a Q&amp;A tool with voting and a configurable FAQ (PHP, CodeIgniter).',
    'e.eur.t':'EUR ING title, European Engineer',
    'e.eur':'Awarded by Engineers Europe (formerly FEANI)',
    'e.ensiie.t':"ENSIIE, Master's degree in engineering",
    'e.ensiie':'Computer science and mathematics',
    'e.ups':'University preparatory programme for the French grandes écoles · two-year higher education level<br>Ranked first in the 2008 national DEUG entrance exam (Concours Communs Polytechniques)',
    'int.t':'Interests',
    'int.p':'Guitar for over 30 years, conservatoire end-of-studies diploma (cycle 3) in 2003.',
    'reco.t':'Recommendations',
    'reco.0':'“Fabien is a committed clean coder who showed me the importance of very readable code […] to ship zero-bug applications that stay maintainable over time. […] I still apply many of the lessons Fabien passed on to me.”',
    'reco.1':'“He initiated the redesign of part of our backend and helped unify our technical stack. Fabien holds the quality and modularity of the code he writes to a very high standard.”',
    'reco.2':'“Fabien is a very professional developer with real architecture skills. He can work on complex subjects and is easy and pleasant to work with.”',
    'reco.3':'“Fabien was deeply focused on code quality […]. What truly set him apart, however, was his ability to balance this dedication to excellence with a keen awareness of business needs and timelines.”',
    'reco.4':'“Fabien showed a level of expertise in backend development (Java, Kotlin, Spring, design…) that I had rarely seen.”',
    'reco.3.role':'Freelance architect',
    'contact.book':'Book a 30-minute call',
    'of.t':'What I offer',
    'of.se.t':'Staff engineer / Architect',
    'of.se':'Platform engineering, redesign and scaling: architecture, migrations and shared foundations, on topics that go beyond a single team.',
    'of.lead.t':'Lead / senior developer',
    'of.lead':'Java and Kotlin backend development within your teams and developer mentoring.',
    'of.craft.t':'Craft coaching',
    'of.craft':'Testing, refactoring, code reviews, pair programming, tech talks and training.',
    'of.ai.t':'AI built into your company',
    'of.ai':'AI agents with a clear frame, from development to your IT systems, connected to your tools, with guardrails and team training.',
    'contact.p':'A mission, a chat or a talk on craft and AI?'
  };

  var ZH={
    'e.bnp.t':'Craft Coach',
    'meta.title':'Fabien Recco · 自由职业 Staff Engineer / Java·Kotlin 架构师',
    'meta.desc':'自由职业 Staff Engineer 与 Java/Kotlin 架构师，15 年经验。系统重构与扩展、软件工艺辅导、AI 智能体集成。',
    'skip':'跳至正文',
    'nav.label':'主导航',
    'lang.label':'语言',
    'nav.about':'关于我',
    'nav.skills':'专业技能',
    'nav.experience':'工作经历',
    'nav.projects':'创业项目',
    'pr.t':'创业项目',
    'pr.date':'进行中',
    'pr.meta':'一套完整的软件平台及其首个业务 Web 应用，AI 贯穿整个开发生命周期',
    'pr.1':'基于 Kotlin 和 Spring Boot 4 的自研平台：六边形模块化单体、契约优先的 API 和代码生成器。',
    'pr.2':'Next.js、React 与 Tailwind 构建的 Web 应用，基于用 Storybook 编写文档的自研设计系统。',
    'pr.3':'使用 Keycloak（Quarkus）实现认证，配有定制扩展和 Keycloakify 主题。',
    'pr.4':'通过 Spring AI 在产品中集成 AI，并借助智能体 harness 辅助开发（分工明确的角色、护栏机制、独立评审）。',
    'pr.5':'架构测试与 Playwright 端到端流程，GitHub Actions CI，基于 Docker Compose 的本地环境。',
    'nav.education':'教育背景',
    'nav.contact':'联系方式',
    'hero.kicker':'// Staff Engineer · 架构师 · 首席开发者 · 软件工艺教练',
    'hero.badge':'自由职业 · 巴黎 / 远程',
    'hero.intro':'专注于 JVM 生态（Kotlin、Java、Spring）的后端软件工程师。15 年来，我持续设计和演进高流量电商平台，帮助团队写出更简洁、更安全、测试更完善的代码。',
    'hero.ai':'在编程智能体时代，软件工艺（software craftsmanship）比以往任何时候都更有价值：它为 AI 划定边界，确保系统在演进中不出现回归。',
    'hero.cta':'联系我',
    'about.p1':'我先后任职于 Rakuten、Promovacances、Intermarché、老佛爷百货（Galeries Lafayette）和 BlaBlaCar，从开发工程师成长为技术负责人，再到首席开发者。',
    'about.p2':'2020 年起成为自由职业者，担任首席开发者、架构师或软件工艺教练。',
    'about.edu':'先后就读于巴黎萨克雷大学（Université Paris-Saclay）和 ENSIIE，持有欧洲工程师（EUR ING）头衔。',
    'about.p3':'AI 也是我工作的一部分。除了使用编程助手，我还在做 harness 工程（智能体、上下文、护栏机制），并沿用与其他代码相同的标准：测试、评审、清晰易读的架构。',
    'about.p4':'我的动力来自知识传承。技术分享、结对编程与群体编程、代码评审和辅导开发者，贯穿我的每一个项目。',
    'fig.1':'<strong>15 年</strong>软件工程经验',
    'fig.2':'<strong>30+ 代码仓库</strong>在老佛爷百货基于统一的 Kotlin/Java 技术底座',
    'fig.3':'<strong>约 20 个微服务</strong>在 Intermarché 由我负责',
    'fig.4':'<strong>1000 万</strong>Rakuten 每月独立访客',
    'fig.5':'<strong>4000 万</strong>BlaBlaCar 每年活跃会员',
    'fig.6':'<strong>41 个国家</strong>BlaBlaCar 业务覆盖范围',
    'sk.jvm.t':'JVM 后端',
    'sk.jvm':'Kotlin、Java 25、Spring Boot、Spring Batch 与 Spring Integration、Hibernate、Arrow、Vavr。',
    'sk.archi.t':'软件架构',
    'sk.archi':'微服务、事件驱动、六边形架构、契约优先与 Schema 优先、基于 monorepo 的模块化技术底座。',
    'sk.ai.t':'应用人工智能',
    'sk.ai':'个人平台由约 30 个 AI 智能体运营：规范驱动开发、架构决策记录（ADR）、共享记忆、技能（skills）、MCP、审计。',
    'sk.cloud.t':'云与数据',
    'sk.cloud':'GCP、Kubernetes、Docker、Kafka、Pub/Sub、PostgreSQL、Redis、OpenTelemetry。',
    'sk.iam.t':'安全与身份管理（IAM）',
    'sk.iam':'Keycloak、OAuth2 / OIDC、Spring Security。',
    'sk.lead.t':'技术领导力',
    'sk.lead':'需求梳理、技术选型、辅导与技术分享，以打造整洁、经过充分测试的代码：重构、TDD/BDD、变异测试、面向铁路编程（ROP）、空安全。',
    'd.bbc':'2025年11月 – 至今',
    'm.bbc':'<a class="org" href="https://www.blablacar.com" target="_blank" rel="noopener">BlaBlaCar</a> · 自由职业 · 远程',
    'x.bbc':'负责拼车业务的后端开发：先在行程供给（carpool supply）团队，随后加入搜索（Search）小组，之后回到供给团队。完成向 Java 25 和 Spring Boot 4 的迁移；引入并在团队间推广 JSpecify / NullAway。',
    'd.bnp':'2025年9月 – 11月',
    'm.bnp':'<a class="org" href="https://group.bnpparibas" target="_blank" rel="noopener">BNP Paribas</a> · CIB Securities Services · 自由职业',
    'x.bnp':'辅导开发团队落实软件工艺实践。',
    'd.gl2':'2022年8月 – 2025年6月',
    'm.gl2':'<a class="org" href="https://www.galerieslafayette.com" target="_blank" rel="noopener">Galeries Lafayette</a> · 自由职业',
    'x.gl2.1':'以 monorepo 形式设计 Kotlin/Java 技术底座（类库、linter、插件、代码生成器），被 30 多个代码仓库采用。',
    'x.gl2.2':'迁移至 Java 21、Kotlin 2 和 Spring Boot 3；借助 JSpecify 与 NullAway 实现空安全。',
    'x.gl2.3':'重构电商商品陈列系统：先后集成 Attraqt 和 Grid Dynamics，聚合库存、商品与分析数据流。',
    'x.gl2.4':'CIAM：升级 Keycloak 版本并开发自定义 provider。',
    'x.gl2.5':'针对启动时间（AOT、CDS、原生镜像）和可观测性（OpenTelemetry）进行概念验证（POC）。',
    'd.armis':'2021年11月 – 2022年7月',
    'm.armis':'<a class="org" href="https://armis.tech" target="_blank" rel="noopener">ARMIS.TECH</a> · 自由职业 · 远程',
    'x.armis':'对一款 SaaS 产品进行技术重构：定义全新的微服务架构与 Spring Boot / Kotlin 技术栈、基于 Keycloak 的 IAM、GraphQL（Netflix DGS）与 REST API，并重建 CI/CD 流水线。担任后端团队技术负责人，辅导初级开发者。',
    'd.gl1':'2019年4月 – 2021年10月',
    'm.gl1':'<a class="org" href="https://www.galerieslafayette.com" target="_blank" rel="noopener">Galeries Lafayette</a> · 先经 Publicis Sapient，后以自由职业身份',
    'x.gl1':'重建电商信息系统（超过 100 人参与的项目群）：购物车、订单、支付（符合 PSD2 / 3DS2 要求）、配送和内容微服务。我引入了 Kotlin 技术栈、后端测试金字塔（单元、变异、集成、API 测试）和微服务生成器，并组织函数式编程工作坊。',
    'd.itm':'2017年8月 – 2019年3月',
    'm.itm':'<a class="org" href="https://www.intermarche.com" target="_blank" rel="noopener">Intermarché</a> · 经 Publicis Sapient（正式员工）',
    'x.itm':'重建 Intermarché Drive 网购自提业务（移动应用、网站、门店拣货、后台系统；超过 120 人参与的项目群）。担任服务团队技术负责人，负责部署在 GCP 上的约 20 个微服务。带领 4 名高级开发者，并负责需求梳理、代码评审、生产发布和项目交接。',
    'd.krv':'2014年6月 – 2017年7月',
    'm.krv':'<a class="org" href="https://www.karavel.com" target="_blank" rel="noopener">Karavel – Promovacances</a> · 正式员工',
    'x.krv':'开发集团旗下 B2C 网站（Promovacances、Fram、PartirPasCher）以及合作伙伴的白标网站（Opodo、GO Voyages、eDreams）。负责发布管理、持续集成和技术指导。',
    'd.rkt':'2011年2月 – 2014年5月',
    'm.rkt':'<a class="org" href="https://global.rakuten.com/corp/" target="_blank" rel="noopener">Rakuten France</a> · 毕业实习后转为正式员工',
    'x.rkt':'任职于月访问量超过 1000 万的电商交易平台的买家（Buyers）功能团队：优化结账流程（A/B 测试、一键支付）、接入支付服务商与 3-D Secure、反欺诈，并启动 B2B2C 业务。',
    'x.before.t':'2011 年以前',
    'x.before':'<strong><a href="https://www.wonderbox.fr" target="_blank" rel="noopener">Wonderbox</a></strong>，Web 开发实习（2010）：合作伙伴可用库存管理工具（PHP、Zend Framework）。',
    'x.before2':'<strong>Tigersun Media Group</strong>，PHP 开发实习（2009）：重构 Centerblog 的电子工单（e-ticket）系统，开发带投票功能的问答工具和可配置的 FAQ（PHP、CodeIgniter）。',
    'e.eur.t':'EUR ING 欧洲工程师称号',
    'e.eur':'由 Engineers Europe（原 FEANI）授予',
    'e.ensiie.t':'ENSIIE 工程师学位',
    'e.ensiie':'计算机科学与数学 · 硕士层次（Bac+5）',
    'e.ups.t':'巴黎-萨克雷大学，大学校预科（CUPGE，DEUG PMCP）',
    'e.ups':'面向法国“大学校”（grandes écoles）的大学预科 · 高等教育两年（bac+2）<br>2008 年全国 DEUG 竞考（Concours Communs Polytechniques）第一名',
    'int.t':'兴趣爱好',
    'int.p':'弹吉他 30 余年，2003 年取得音乐学院第三阶段结业文凭。',
    'reco.t':'推荐语',
    'reco.0':'“Fabien 是一位坚定的 clean coder，他让我认识到代码可读性的重要性……从而向生产环境交付零缺陷、长期可维护的应用。……直到现在，我仍在运用他传授给我的许多经验。”',
    'reco.1':'“他启动了我们部分后端的重构，并推动了技术栈的统一。Fabien 对自己代码的质量和模块化有着很高的要求。”',
    'reco.2':'“Fabien 是一位非常专业的开发者，具备扎实的架构能力。他能胜任复杂的课题，而且随和好相处。”',
    'reco.3':'“Fabien 非常注重代码质量……而他真正与众不同之处，在于能够在追求卓越的同时，敏锐地兼顾业务需求和交付期限。”',
    'reco.4':'“Fabien 在后端开发（Java、Kotlin、Spring、软件设计等）方面展现出我很少见到的专业水准。”',
    'reco.3.role':'自由职业架构师',
    'contact.book':'预约 30 分钟通话',
    'of.t':'服务内容',
    'of.se.t':'Staff Engineer / 架构师',
    'of.se':'平台工程（Platform engineering）、系统重构与扩展：架构、技术迁移与共享底座，解决跨团队的问题。',
    'of.lead.t':'Lead / 高级开发支持',
    'of.lead':'加入您的团队进行 Java 与 Kotlin 后端开发和开发者辅导。',
    'of.craft.t':'软件工艺辅导',
    'of.craft':'测试、重构、代码评审、结对编程、技术分享与培训。',
    'of.ai.t':'AI 融入企业',
    'of.ai':'受控的 AI 智能体，从软件开发延伸到企业信息系统，接入您的工具，配备护栏机制与团队培训。',
    'contact.p':'有项目合作、想聊一聊，或邀请我做软件工艺与 AI 主题的分享？'
  };

  var DICTS={en:EN,zh:ZH};
  var nodes=document.querySelectorAll('[data-i18n]');
  var attrNodes=document.querySelectorAll('[data-i18n-attr]');
  var FR={'meta.title':document.title,'meta.desc':document.querySelector('meta[name="description"]').content};
  nodes.forEach(function(n){FR[n.getAttribute('data-i18n')]=n.innerHTML;});
  attrNodes.forEach(function(n){
    var parts=n.getAttribute('data-i18n-attr').split(':');
    FR[parts[1]]=n.getAttribute(parts[0]);
  });

  // Chaque adresse ?lang= est sa propre version de référence, comme l'annoncent les liens hreflang.
  function canonical(){
    var l=document.querySelector('link[rel="canonical"]');
    if(!l){l=document.createElement('link');l.rel='canonical';document.head.appendChild(l);}
    var v=new URLSearchParams(location.search).get('lang');
    l.href='https://frecco75.github.io/'+(/^(fr|en|zh)$/.test(v)?'?lang='+v:'');
  }

  function apply(lang){
    var dict=DICTS[lang]||FR;
    // Une clé absente retombe sur le français, jamais sur la langue affichée juste avant.
    function t(k){return dict[k]!=null?dict[k]:FR[k];}
    nodes.forEach(function(n){
      n.innerHTML=t(n.getAttribute('data-i18n'));
    });
    attrNodes.forEach(function(n){
      var parts=n.getAttribute('data-i18n-attr').split(':');
      n.setAttribute(parts[0],t(parts[1]));
    });
    document.title=t('meta.title');
    document.querySelector('meta[name="description"]').content=t('meta.desc');
    document.documentElement.lang=lang==='zh'?'zh-CN':lang;
    canonical();
    document.querySelectorAll('.lang-switch button').forEach(function(b){
      b.setAttribute('aria-pressed',String(b.getAttribute('data-lang')===lang));
    });
  }

  document.querySelectorAll('.lang-switch button').forEach(function(b){
    b.addEventListener('click',function(){
      var lang=b.getAttribute('data-lang');
      try{localStorage.setItem('lang',lang);}catch(e){}
      apply(lang);
      // L'adresse suit la langue affichée : un lien copié ou un rechargement la conserve.
      try{
        var url=new URL(location.href);
        url.searchParams.set('lang',lang);
        history.replaceState(null,'',url);
        canonical();
      }catch(e){}
    });
  });

  apply(document.documentElement.lang.slice(0,2));
})();

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowDown, ArrowRight, Check, ChevronDown, ShieldCheck, Sparkles, Star, Trophy, LockKeyhole, X } from 'lucide-react';

const ASSET = 'https://rainbow-brioche-d5ce72.netlify.app/images/';
const HERO_SOURCE = 'https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Mapas%20de%20Metacogni%C3%A7%C3%A3o%20Infogr%C3%A1fica.png';
const optimizeImage = (source: string, width: number, quality: 35 | 40 | 45 | 50 | 60 | 70 | 75 | 80 | 85 = 40) =>
  `https://wsrv.nl/?url=${encodeURIComponent(source)}&w=${width}&q=${quality}&output=webp`;
const HERO_MOCKUP = optimizeImage(HERO_SOURCE, 480, 40);
const HERO_MOCKUP_SRCSET = [
  `${optimizeImage(HERO_SOURCE, 320, 35)} 320w`,
  `${optimizeImage(HERO_SOURCE, 480, 40)} 480w`,
  `${optimizeImage(HERO_SOURCE, 640, 45)} 640w`,
  `${optimizeImage(HERO_SOURCE, 1024, 50)} 1024w`
].join(', ');
const img = (name: string, width = 768) => optimizeImage(ASSET + encodeURIComponent(name), width, 70);
const CHECKOUTS = { ESSENCIAL: 'https://app.zuptos.com.br/checkout/379b8701b0decb56', COMPLETO: 'https://app.zuptos.com.br/checkout/555265f25997ca6c', UPSELL: 'https://app.zuptos.com.br/checkout/3562e3fbe46e2e86' };

/** Repasse ao checkout os parâmetros de campanha recebidos pela página de vendas. */
const checkoutHref = (checkoutUrl: string) => {
  if (typeof window === 'undefined') return checkoutUrl;

  const incomingParams = new URLSearchParams(window.location.search);
  const isTrackingParam = (key: string) =>
    /^(utm_[a-z0-9_]+|fbclid|gclid|gbraid|wbraid|ttclid|twclid|msclkid|xcod|sck|src|sub[_-]?id[_-]?\d*|sub\d+|aff[_-]?sub[_-]?\d*|click[_-]?id|li_fat_id|epik|rdt_cid|sc_cid)$/i.test(key);

  const destination = new URL(checkoutUrl);
  // Remove UTMs antigos que foram copiados quando o componente foi renderizado.
  [...destination.searchParams.keys()].forEach((key) => {
    if (isTrackingParam(key)) destination.searchParams.delete(key);
  });

  // Lê os parâmetros atuais no momento do clique e os envia ao checkout.
  incomingParams.forEach((value, key) => {
    if (isTrackingParam(key) && value.trim() !== '') {
      destination.searchParams.set(key, value);
    }
  });

  return destination.toString();
};
const bonuses = [
  {title:'Checklist de Autoavaliação Cognitiva',description:'Observe seus hábitos mentais e identifique padrões que merecem atenção.',image:'https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Checklist%20de%20Autoavalia%C3%A7%C3%A3o%20Cognitiva.png'},
  {title:'30 Mapas para Destravar Decisões',description:'Organize possibilidades, compare caminhos e escolha com mais clareza.',image:'https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/30%20Mapas%20para%20Destravar%20Decis%C3%B5es.png'},
  {title:'Mapa dos Padrões de Pensamento',description:'Reconheça pensamentos recorrentes e reflita sobre como influenciam suas escolhas.',image:'https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Mapa%20Neon%20dos%20Padr%C3%B5es%20de%20Pensamento.png'},
  {title:'Kit de Clareza Mental e Organização de Ideias',description:'Estruture ideias e transforme pensamentos dispersos em um plano visual.',image:'https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Kit%20de%20Clareza%20Mental%203D.png'},
  {title:'Manual para Questionar as Próprias Conclusões',description:'Use perguntas guiadas para examinar interpretações e conclusões com mais cuidado.',image:'https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Manual%20Para%20Questionar%20Conclus%C3%B5es%20%281%29.png'},
  {title:'Caderno de Exercícios de Metacognição',description:'Caderno de exercícios para praticar a metacognição.',image:'https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/bonus-caderno.png'},
  {title:'Guia Visual do Córtex Pré-Frontal',description:'Guia visual sobre o córtex pré-frontal.',image:'https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/bonus-guia-cortex.png'}
];
const Button=({href,children,muted=false,onClick}:{href?:string;children:React.ReactNode;muted?:boolean;onClick?:()=>void})=>{const isCheckout=Boolean(href&&(href.includes('payfast.greenn.com.br/redirect/')||href.includes('app.zuptos.com.br/checkout/')));const className=`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 text-center font-extrabold uppercase transition ${isCheckout?'go-to-checkout ':''}${muted?'border border-slate-300 bg-white text-slate-900 hover:bg-slate-50':'bg-emerald-600 text-white shadow-pink-cta hover:bg-emerald-700'}`;const inner=<><span className={isCheckout?'go-to-checkout':''} style={isCheckout?{pointerEvents:'none'}:undefined}>{children}</span><ArrowRight className={isCheckout?'h-5 w-5 go-to-checkout':'h-5 w-5'} style={isCheckout?{pointerEvents:'none'}:undefined}/></>;if(isCheckout&&href)return <a href={href} className={className}>{inner}</a>;return <a href={href||'#'} onClick={onClick?e=>{e.preventDefault();onClick()}:undefined} className={className}>{inner}</a>};
function Hero(){return <><aside className="hero-offer-banner w-full bg-[#E53935] px-3 py-2 text-center text-xs font-bold text-white sm:text-sm"><span className="hero-offer-text">Oferta por tempo limitado disponível apenas hoje</span></aside><section id="hero-section" className="bg-[#071329] px-4 pb-12 pt-9 text-slate-100 sm:pb-20 sm:pt-12"><div className="mx-auto max-w-[1229px] text-center"><h1 className="metacognition-headline mx-auto w-full px-1 text-center">
  <span className="headline-main headline-line-one"><span className="headline-number">+150</span><span>Mapas</span></span>
  <span className="headline-main headline-line-two">Mentais</span>
  <span className="headline-script">de Metacognição</span>
</h1><a href="#ofertas" className="hero-mockup-link mx-auto mt-3 block w-full sm:mt-5"><img src={HERO_MOCKUP} srcSet={HERO_MOCKUP_SRCSET} sizes="(max-width: 559px) 320px, (max-width: 1200px) 768px, 1024px" alt="Mockup +150 Mapas de Metacognição" width={1024} height={1024} fetchPriority="high" loading="eager" decoding="async" className="hero-mockup-image mx-auto block h-auto w-full object-contain" onError={(event)=>{const element=event.currentTarget;if(element.dataset.originalFallback==="true")return;element.dataset.originalFallback="true";element.removeAttribute("srcset");element.src=HERO_SOURCE;}}/></a><p className="mx-auto mt-7 max-w-2xl text-base font-medium leading-relaxed text-slate-600 sm:text-xl">Nunca foi tão fácil entender seus padrões de pensamentos que podem estár sabotando a sua vida e complicando ainda mais o seu dia a dia, foi pra isso que foi criado os +150 mapas mentais de metacognição… Um guia completo pra você entender no que está errando, mudar hábitos automáticos destrutivos, e o melhor… tomar decisões mais racionais que vão elevar a sua vida a um nível nunca jamais visto.</p><div className="mx-auto mt-5 max-w-xl"><Button href="#ofertas" onClick={()=>document.getElementById("ofertas")?.scrollIntoView({behavior:"smooth",block:"start"})}>QUERO MEUS MAPAS</Button></div><div className="hero-assurance-strip" aria-label="Garantias da compra"><div className="hero-assurance-item"><ShieldCheck className="hero-assurance-icon hero-assurance-shield" aria-hidden="true"/><span>Compra<br/>Segura</span></div><div className="hero-assurance-item"><Trophy className="hero-assurance-icon hero-assurance-trophy" aria-hidden="true"/><span>Satisfação<br/>Garantida</span></div><div className="hero-assurance-item"><LockKeyhole className="hero-assurance-icon hero-assurance-lock" aria-hidden="true"/><span>Privacidade<br/>Protegida</span></div></div></div></section></>}
function MapsSection(){
  const [previewPaused, setPreviewPaused] = useState(false);
  const previewResumeTimer = useRef<number | null>(null);

  const pausePreview = () => {
    if (previewResumeTimer.current !== null) {
      window.clearTimeout(previewResumeTimer.current);
      previewResumeTimer.current = null;
    }
    setPreviewPaused(true);
  };

  const schedulePreviewResume = () => {
    if (previewResumeTimer.current !== null) {
      window.clearTimeout(previewResumeTimer.current);
    }
    setPreviewPaused(true);
    previewResumeTimer.current = window.setTimeout(() => {
      setPreviewPaused(false);
      previewResumeTimer.current = null;
    }, 1600);
  };

  const handlePreviewScroll = () => {
    schedulePreviewResume();
  };

  useEffect(() => () => {
    if (previewResumeTimer.current !== null) {
      window.clearTimeout(previewResumeTimer.current);
    }
  }, []);
  const previewMaps = [
    {file:"Creating_metacognition_mind_map_2K_20261026003658.jpg",alt:"Mapa mental de metacognição — exemplo 1"},
    {file:"Metacognition_mind_map_creation_…_2K_20261026003713.jpg",alt:"Mapa mental de metacognição — exemplo 2"},
    {file:"Creating_metacognition_mind_map_2K_20261026003725.jpg",alt:"Mapa mental de metacognição — exemplo 3"},
    {file:"Metacognition_mind_map_prompt_ge…_2K_20261026003729.jpg",alt:"Mapa mental de metacognição — exemplo 4"},
    {file:"Scientific_mind_maps_metacogniti…_2K_20261026003733.jpg",alt:"Mapa mental de metacognição — exemplo 5"}
  ];
  const previewImageUrl = (file:string) => `https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/${encodeURIComponent(file)}`;
  const previewImageSrcSet = (file:string) => [
    `${optimizeImage(previewImageUrl(file), 480, 80)} 480w`,
    `${optimizeImage(previewImageUrl(file), 768, 85)} 768w`,
    `${optimizeImage(previewImageUrl(file), 1024, 85)} 1024w`,
    `${optimizeImage(previewImageUrl(file), 1440, 85)} 1440w`,
    `${optimizeImage(previewImageUrl(file), 1920, 85)} 1920w`
  ].join(', ');
  const renderMapGroup = (duplicate:boolean) => (
    <div className="maps-auto-group" aria-hidden={duplicate}>
      {previewMaps.map((map) => (
        <article className="maps-preview-card" key={duplicate ? `duplicate-${map.file}` : map.file}>
          <div className="maps-preview-image">
            <img src={optimizeImage(previewImageUrl(map.file), 1024, 85)} srcSet={previewImageSrcSet(map.file)} sizes="(max-width: 700px) 82vw, (max-width: 1200px) 72vw, 760px" alt={duplicate ? "" : map.alt} width={640} height={480} loading="lazy" fetchPriority="low" decoding="async" onError={(event)=>{const element=event.currentTarget;if(element.dataset.originalFallback==="true")return;element.dataset.originalFallback="true";element.removeAttribute("srcset");element.src=previewImageUrl(map.file);}}/>
          </div>
        </article>
      ))}
    </div>
  );
  return <section id="mapas-preview" className="perf-section bg-[#F7FAFF] px-4 py-12 sm:py-16">
    <div className="mx-auto max-w-6xl">
      <h2 className="maps-preview-title mb-8 text-center text-2xl font-black text-slate-900 sm:text-4xl"><span className="maps-preview-title-line">Uma <span className="maps-preview-title-highlight">faísca</span> do que você vai receber...</span></h2>
      <div className="maps-auto-viewport" aria-label="Carrossel automático com cinco exemplos dos mapas mentais" data-user-interacting={previewPaused ? "true" : "false"} onTouchStart={pausePreview} onTouchEnd={schedulePreviewResume} onTouchCancel={schedulePreviewResume} onScroll={handlePreviewScroll}>
        <div className="maps-auto-track">
          {renderMapGroup(false)}
          {renderMapGroup(true)}
        </div>
      </div>
      
    </div>
  </section>;
}


function ModulesSection(){
  const modules = [
    {number:"01", title:"Fundamentos da Metacognição"},
    {number:"02", title:"Autoconhecimento e Monitoramento Cognitivo"},
    {number:"03", title:"Mapeamento dos Padrões de Pensamento"},
    {number:"04", title:"Estratégias de Regulação e Controle Mental"},
    {number:"05", title:"Neuroplasticidade e Flexibilidade Cognitiva"},
    {number:"06", title:"Atenção, Foco e Funções Executivas"},
    {number:"07", title:"Tomada de Decisão e Escolhas Conscientes"},
    {number:"08", title:"Gestão de Viéses Cognitivos e Crenças"},
    {number:"09", title:"Metacognição Aplicada à Resolução de Problemas"},
    {number:"10", title:"Práticas Diárias de Alta Performance Mental"}
  ];
  return <section id="modulos" className="modules-section px-4">
    <div className="modules-section-inner mx-auto">
      <h2 className="modules-section-title">
        <span>Organizados por um especialista</span>
        <span>em <span className="modules-section-highlight">10 módulos</span> pra você não ficar perdido</span>
      </h2>
      <div className="modules-grid">
        {modules.map(module => <article className="module-card" key={module.number}>
          <span className="module-number">{module.number}</span>
          <div className="module-card-title">{module.title}</div>
        </article>)}
      </div>
    </div>
  </section>;
}

function PainSolutions(){
  const items = [
    {
      pain: "Muito conteúdo espalhado",
      solution: "Reúna os conceitos em mapas visuais organizados por assunto."
    },
    {
      pain: "Relações difíceis de lembrar",
      solution: "Visualize conexões entre pensamentos, emoções e decisões."
    },
    {
      pain: "Revisão que toma tempo",
      solution: "Retome os pontos principais com apoio visual antes de estudar ou praticar."
    }
  ];
  return <section id="pain-solutions" className="pain-solutions-section px-4 py-12 sm:py-16">
    <div className="mx-auto max-w-6xl">
      <div className="pain-solutions-heading">
        <p className="section-kicker section-kicker-centered"><Sparkles className="h-4 w-4"/>ESTUDE COM MAIS CLAREZA</p>
        <h2>Alguns desafios são comuns.<br/><span>Seu estudo pode ser mais visual.</span></h2>
        <p>Os mapas mentais ajudam a organizar informações e facilitam a consulta durante a revisão.</p>
      </div>
      <div className="pain-solutions-grid">
        {items.map((item,index)=><article className="pain-solution-card" key={item.pain}>
          <div className="pain-solution-top">
            <span className="pain-solution-number">0{index+1}</span>
            <span className="pain-solution-label">NA PRÁTICA</span>
          </div>
          <div className="pain-solution-state pain-solution-wrong">
            <div className="pain-solution-state-label"><X className="h-4 w-4"/><span>ERRADO</span></div>
            <h3>{item.pain}</h3>
          </div>
          <div className="pain-solution-divider" aria-hidden="true"><span/><ArrowDown className="h-4 w-4"/><span/></div>
          <div className="pain-solution-state pain-solution-right">
            <div className="pain-solution-state-label"><Check className="h-4 w-4"/><span>CERTO</span></div>
            <p>{item.solution}</p>
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}

function Bonuses(){
  const [bonusProgress, setBonusProgress] = useState(0);
  const handleBonusScroll = (event: React.UIEvent<HTMLDivElement>) => {
    const element = event.currentTarget;
    const maxScroll = element.scrollWidth - element.clientWidth;
    setBonusProgress(maxScroll > 0 ? (element.scrollLeft / maxScroll) * 100 : 0);
  };
  return <section id="bonus-section" className="perf-section px-4 py-12 sm:py-16">
    <div className="mx-auto max-w-6xl">
      <div className="bonus-heading mb-7 text-center">
        <h2 className="bonus-title"><span className="bonus-title-line">E você ainda recebe</span><span className="bonus-title-line">um pacote com <span className="bonus-title-highlight">7 BÔNUS</span></span></h2>
        <p className="bonus-swipe-hint"><span aria-hidden="true">←</span> DESLIZE PARA O LADO PARA VER MAIS <span aria-hidden="true">→</span></p>
      </div>
      <div className="bonus-carousel-viewport" aria-label="Carrossel de sete bônus" onScroll={handleBonusScroll}>
        <div className="bonus-carousel-track">
          {bonuses.map(({title,description,image}, index) => (
            <article key={title} className="bonus-card">
              <div className={`bonus-card-image${image ? '' : ' bonus-card-image-pending'}`}>
                {image ? (
                  <img src={optimizeImage(image, 320, 35)} srcSet={[240, 320, 480].map((width) => `${optimizeImage(image, width, width === 480 ? 40 : 35)} ${width}w`).join(', ')} sizes="(max-width: 700px) 250px, 320px" alt={title} width={720} height={720} loading="lazy" fetchPriority="low" decoding="async" onError={(event)=>{const element=event.currentTarget;if(element.dataset.originalFallback==="true")return;element.dataset.originalFallback="true";element.removeAttribute("srcset");element.src=image;}}/>
                ) : (
                  <div className="bonus-card-image-placeholder" role="img" aria-label={`Imagem pendente para ${title}`} style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:10,width:'100%',height:'100%',minHeight:250,color:'#60748A',background:'#F5F2EB',fontSize:12,fontWeight:800,letterSpacing:'.06em',textTransform:'uppercase'}}>
                    <Sparkles aria-hidden="true" size={34} strokeWidth={1.6}/>
                    <span>Imagem pendente</span>
                  </div>
                )}
              </div>
              <div className="bonus-card-copy">
                <h3>{title}</h3>
                <p className="bonus-card-description">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="bonus-progress-track" role="progressbar" aria-label="Progresso do carrossel de bônus" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(bonusProgress)}>
        <span style={{width: Math.max(16, bonusProgress) + '%'}}/>
      </div>
    </div>
  </section>;
}
function Pricing({onUpgrade}:{onUpgrade:()=>void}){
  const featuresEssential = [
    '+150 Mapas Mentais de Metacognição',
    'Mapas organizados por tema',
    'Conteúdo visual para consulta e revisão',
    'Acesso digital imediato'
  ];
  const featuresComplete = [
    '+150 Mapas Mentais de Metacognição',
    'Checklist de Autoavaliação Cognitiva',
    '30 Mapas para Destravar Decisões',
    'Mapa dos Padrões de Pensamento',
    'Kit de Clareza Mental e Organização de Ideias',
    'Manual para Questionar as Próprias Conclusões',
    'Caderno de Exercícios de Metacognição',
    'Guia Visual do Córtex Pré-Frontal'
  ];
  const Card=({complete}:{complete:boolean})=>{
    const features=complete?featuresComplete:featuresEssential;
    return <article className="pricing-card font-sans relative flex h-full flex-col rounded-3xl bg-white p-6 sm:p-8">
      {complete&&<span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-blue-600 px-4 py-1.5 text-xs font-black uppercase text-white shadow-md"><Star className="mr-1 inline h-3.5 w-3.5 fill-current"/>MAIS ESCOLHIDO</span>}
      <h3 className="text-2xl font-black sm:text-3xl">{complete?'Plano Completo':'Material Essencial'}</h3>
      {!complete&&<p className="pricing-subtitle mt-1 text-xs font-black uppercase tracking-wide">+150 MAPAS MENTAIS DE METACOGNIÇÃO</p>}
      {complete&&<img src={HERO_MOCKUP} srcSet={HERO_MOCKUP_SRCSET} sizes="(max-width: 360px) 90vw, 330px" alt="Plano Completo com +150 Mapas Mentais de Metacognição" width={1024} height={1024} className="mx-auto mt-5 w-full max-w-[330px] object-contain" loading="lazy" decoding="async" fetchPriority="low" onError={(event)=>{const element=event.currentTarget;if(element.dataset.originalFallback==="true")return;element.dataset.originalFallback="true";element.removeAttribute("srcset");element.src=HERO_SOURCE;}}/>}
      <ul className="mt-7 flex-1 space-y-3">
        {features.map((feature,i)=><li key={feature} className="flex items-center gap-3 text-sm font-bold sm:text-base"><Check className="h-5 w-5 shrink-0 text-blue-600"/><span>{feature}</span></li>)}
      </ul>
      <div className="mt-8 border-t border-slate-100 pt-6 text-center">
        <p className="pricing-price-original">{complete?'R$ 67,00':'R$ 37,00'}</p>
        <p className={'pricing-price-current ' + (complete?'pricing-price-premium':'pricing-price-essential')}>{complete?'R$ 27,00':'R$ 14,90'}</p>
        {complete&&<div className="premium-value-note-wrap"><p className="premium-value-note">Com apenas <span>R$ 12,10 a mais</span>, destrave o acervo completo de mapas + 7 materiais práticos para desenvolver sua clareza mental e autoavaliação.</p></div>}
        <p className="mt-1 text-xs font-semibold text-slate-500 sm:text-sm">Pagamento único. Sem mensalidade.</p>
        <div className="mt-6">{complete?<Button href={checkoutHref(CHECKOUTS.COMPLETO)}>QUERO COMPRAR</Button>:<><Button muted onClick={onUpgrade}>QUERO O PLANO ESSENCIAL</Button><div className="pricing-promo-nudge mt-3 flex items-center justify-center gap-1.5 text-xs font-black sm:text-sm">CONFIRA ABAIXO👇</div></>}</div>
        {complete&&<p className="mt-3 text-center text-xs font-semibold text-slate-500">Compra única • Acesso imediato • Garantia de 30 dias</p>}
      </div>
    </article>;
  };
  return <section id="ofertas" className="perf-section bg-[#F0F4FA] px-4 py-14 sm:py-20">
    <div className="mx-auto max-w-6xl">
      <h2 className="text-center text-2xl font-black text-slate-900 sm:text-4xl">ESCOLHA A MELHOR <span className="text-blue-600">OPÇÃO PARA VOCÊ</span></h2>
      <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-2"><Card complete={false}/><Card complete/></div>
    </div>
  </section>;
}
function Guarantee(){return <section id="garantia" className="perf-section bg-[#050914] px-4 py-10 sm:py-14"><div className="guarantee-outer mx-auto max-w-5xl"><h2 className="guarantee-main-title"><span className="guarantee-title-line">Você tem <span className="guarantee-title-cyan">30</span></span><span className="guarantee-title-line"><span className="guarantee-title-cyan">dias</span> para testar</span></h2><div className="guarantee-inner mx-auto grid items-center gap-7 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8"><div className="guarantee-seal flex justify-center" style={{display:"flex",alignItems:"center",justifyContent:"center",width:220,height:220,minWidth:220,minHeight:220,margin:"0 auto",padding:10,boxSizing:"border-box",background:"#FFFFFF",border:"2px solid #D9B45B",borderRadius:"50%",boxShadow:"0 8px 24px rgba(0,0,0,.22)"}}><img src={optimizeImage("https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Selo%20Dourado%20de%20Garantia%2030%20Dias.png?v=20261026", 240, 35)} alt="Selo dourado de garantia de 30 dias" width={320} height={320} className="block h-full w-full object-contain opacity-100" style={{display:"block",width:"100%",height:"100%",padding:4,objectFit:"contain",opacity:1,visibility:"visible",filter:"none",background:"#FFFFFF",borderRadius:"50%"}} loading="lazy" decoding="async" fetchPriority="low" onError={event=>{const image=event.currentTarget;const step=Number(image.dataset.fallbackStep||"0");const fallbacks=["https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Selo30dias.webp?v=20261026","https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Selo%20Dourado%20de%20Garantia%2030%20Dias.png?v=20261026"];if(step<fallbacks.length){image.dataset.fallbackStep=String(step+1);image.src=fallbacks[step];}}}/></div><div className="guarantee-copy"><p className="guarantee-description">Após realizar a compra, você poderá acessar, baixar e explorar todos os +150 Mapas Mentais de Metacognição e todos os bônus. Se por qualquer motivo você achar que o material não atende às suas expectativas, basta solicitar o reembolso integral dentro de 30 dias com apenas 1 clique.</p></div></div></div></section>}
function FAQ(){
  const[open,setOpen]=useState<number|null>(0);
  const items=[
    {question:'O material é físico ou digital?',answer:'O material é 100% digital. Você recebe o acesso aos arquivos para consultar pelo celular, tablet ou computador, sem esperar por entrega física.'},
    {question:'O que vem no Plano Completo?',answer:'O Plano Completo inclui os +150 Mapas Mentais de Metacognição e sete materiais práticos: Checklist de Autoavaliação Cognitiva, 30 Mapas para Destravar Decisões, Mapa dos Padrões de Pensamento, Kit de Clareza Mental e Organização de Ideias, Manual para Questionar as Próprias Conclusões, Caderno de Exercícios de Metacognição e Guia Visual do Córtex Pré-Frontal.'},
    {question:'Qual é a diferença entre o Plano Essencial e o Plano Completo?',answer:'O Plano Essencial reúne os +150 Mapas Mentais de Metacognição organizados por tema. O Plano Completo inclui todo esse acervo mais sete materiais práticos para aprofundar a autoavaliação cognitiva, a clareza mental e a tomada de decisões.'},
    {question:'Quais temas os mapas de metacognição abordam?',answer:'O conteúdo ajuda a refletir sobre padrões de pensamento, autoavaliação cognitiva, clareza mental, tomada de decisões, organização de ideias e os próprios processos de aprendizagem.'},
    {question:'Posso estudar pelo celular?',answer:'Sim. O material é digital e pode ser consultado pelo celular, tablet ou computador.'},
    {question:'Como recebo o acesso ao material?',answer:'Após a confirmação do pagamento, você recebe pelo WhatsApp as instruções para acessar o material digital.'},
    {question:'Como funciona a garantia de 30 dias?',answer:'Você tem 30 dias para conhecer o material. Caso ele não atenda às suas expectativas, poderá solicitar o reembolso dentro das condições da plataforma de pagamento.'}
  ];
  return <section id="faq" className="bg-[#F3F7FC] px-4 py-12 sm:py-16">
    <div className="mx-auto max-w-3xl">
      <h2 className="faq-heading">Perguntas<br/><span>frequentes</span></h2>
      <div className="mx-auto mt-8 max-w-2xl border-t border-slate-300">
        {items.map((item,i)=><div key={item.question} className="faq-row border-b border-slate-300">
          <button type="button" onClick={()=>setOpen(open===i?null:i)} className="faq-question relative flex w-full items-start justify-between gap-4 py-5 pr-9 pl-0 text-left font-extrabold text-slate-900" aria-expanded={open===i}>
            <span>{item.question}</span>
            <span aria-hidden="true" className="faq-plus">{open===i?'−':'+'}</span>
          </button>
          <div className={'grid transition-all duration-300 ' + (open===i?'grid-rows-[1fr] opacity-100':'grid-rows-[0fr] opacity-0')}>
            <div className="min-h-0 overflow-hidden pb-5 text-sm leading-relaxed text-slate-600">{item.answer}</div>
          </div>
        </div>)}
      </div>
      
    </div>
  </section>;
}
function Footer(){return <footer className="site-footer"><div className="site-footer-inner"><h2 className="site-footer-headline">MAPAS MENTAIS <span className="site-footer-metacognition">METACOGNIÇÃO</span></h2><p className="site-footer-description">Material visual e prático para dominar a Metacognição e acelerar a sua aprendizagem.</p><a href={checkoutHref(CHECKOUTS.COMPLETO)} className="site-footer-cta go-to-checkout"><span className="go-to-checkout" style={{pointerEvents:"none"}}>QUERO VER AS OFERTAS</span><ArrowRight className="h-5 w-5 go-to-checkout" style={{pointerEvents:"none"}} aria-hidden="true"/></a><nav className="site-footer-nav" aria-label="Links do rodapé"><a href="#ofertas">Planos e Valores</a><a href="#garantia">Garantia de 30 Dias</a><a href="#faq">Perguntas Frequentes</a></nav><p className="site-footer-copyright">© 2026 Mapas Mentais de Metacognição • Todos os direitos reservados.</p><p className="site-footer-disclaimer">Material digital para estudantes e profissionais.</p></div></footer>}
function UpgradeModal({open,onClose}:{open:boolean;onClose:()=>void}){
  if(!open)return null;
  const completeUrl = checkoutHref(CHECKOUTS.UPSELL);
  const essentialUrl = checkoutHref(CHECKOUTS.ESSENCIAL);
  const modal=<div id="upgrade-modal-overlay" className="fixed inset-0 z-[2147483647] flex items-center justify-center bg-slate-950/70 p-3 font-sans" role="dialog" aria-modal="true" aria-label="Oferta especial do Plano Completo">
    <div id="upgrade-modal-card" className="relative w-full max-w-[330px] rounded-2xl bg-white p-4 shadow-2xl sm:max-w-[350px] sm:p-5">
      <button id="upgrade-modal-close" type="button" onClick={onClose} aria-label="Fechar oferta" className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"><X className="h-4 w-4"/></button>
      <p className="upgrade-modal-label">Oferta especial</p>
      <h2 className="upgrade-modal-title">Leve o Plano Completo por <span>R$ 19,90</span></h2>
      <p className="upgrade-modal-description">Tenha os +150 mapas mentais e mais 7 materiais práticos por apenas <strong>R$ 7,10 a menos</strong> que o preço normal de R$ 27,00.</p>
      <a id="upgrade-modal-primary" href={completeUrl} className="upgrade-modal-primary go-to-checkout"><span className="go-to-checkout" style={{pointerEvents:'none'}}>Quero o Plano Completo</span></a>
      <a id="upgrade-modal-secondary" href={essentialUrl} className="upgrade-modal-secondary go-to-checkout"><span className="go-to-checkout" style={{pointerEvents:'none'}}>Não, prefiro o Essencial por R$ 14,90</span></a>
    </div>
  </div>;
  return typeof document!=='undefined'?createPortal(modal,document.body):null
}
export default function App(){const[upgradeOpen,setUpgradeOpen]=useState(false);useEffect(()=>{window.scrollTo(0,0)},[]);return <main className="dark-tech-shell min-h-screen overflow-x-hidden"><Hero/><MapsSection/><ModulesSection/><Bonuses/><Pricing onUpgrade={()=>setUpgradeOpen(true)}/><Guarantee/><FAQ/><Footer/><UpgradeModal open={upgradeOpen} onClose={()=>setUpgradeOpen(false)}/></main>}

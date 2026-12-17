import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowDown, ArrowRight, Check, ChevronDown, ShieldCheck, Sparkles, Star, Trophy, LockKeyhole, Play, X } from 'lucide-react';

const ASSET = 'https://rainbow-brioche-d5ce72.netlify.app/images/';
const HERO_SOURCE = 'https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Mapas%20de%20Metacogni%C3%A7%C3%A3o%20Infogr%C3%A1fica.png';
const optimizeImage = (source: string, width: number, quality: 35 | 40 | 45 | 50 | 60 | 70 | 75 = 40) =>
  `https://wsrv.nl/?url=${encodeURIComponent(source)}&w=${width}&q=${quality}&output=webp`;
const HERO_MOCKUP = optimizeImage(HERO_SOURCE, 480, 40);
const HERO_MOCKUP_SRCSET = [
  `${optimizeImage(HERO_SOURCE, 320, 35)} 320w`,
  `${optimizeImage(HERO_SOURCE, 480, 40)} 480w`,
  `${optimizeImage(HERO_SOURCE, 640, 45)} 640w`,
  `${optimizeImage(HERO_SOURCE, 1024, 50)} 1024w`
].join(', ');
const img = (name: string, width = 768) => optimizeImage(ASSET + encodeURIComponent(name), width, 70);
const CHECKOUTS = { ESSENCIAL: 'https://app.zuptos.com.br/checkout/379b8701b0decb56', COMPLETO: 'https://app.zuptos.com.br/checkout/80f4fff521cadbcc', UPSELL: 'https://app.zuptos.com.br/checkout/3562e3fbe46e2e86' };

const bonuses = [
  {title:'Checklist de Autoavaliação Cognitiva',description:'Observe seus hábitos mentais e identifique padrões que merecem atenção.',image:'https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Checklist%20de%20Autoavalia%C3%A7%C3%A3o%20Cognitiva.png'},
  {title:'30 Mapas para Destravar Decisões',description:'Organize possibilidades, compare caminhos e escolha com mais clareza.',image:'https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/30%20Mapas%20para%20Destravar%20Decis%C3%B5es.png'},
  {title:'Mapa dos Padrões de Pensamento',description:'Reconheça pensamentos recorrentes e reflita sobre como influenciam suas escolhas.',image:'https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Mapa%20Neon%20dos%20Padr%C3%B5es%20de%20Pensamento.png'},
  {title:'Kit de Clareza Mental e Organização de Ideias',description:'Estruture ideias e transforme pensamentos dispersos em um plano visual.',image:'https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Kit%20de%20Clareza%20Mental%203D.png'},
  {title:'Manual para Questionar as Próprias Conclusões',description:'Use perguntas guiadas para examinar interpretações e conclusões com mais cuidado.',image:'https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Manual%20Para%20Questionar%20Conclus%C3%B5es%20%281%29.png'}
];
const Button=({href,children,muted=false,onClick,heroCta=false}:{href?:string;children:React.ReactNode;muted?:boolean;onClick?:()=>void;heroCta?:boolean})=>{
  const className=`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 text-center font-extrabold uppercase transition ${heroCta?'hero-main-cta':muted?'border border-slate-300 bg-white text-slate-900 hover:bg-slate-50':'bg-emerald-600 text-white shadow-pink-cta hover:bg-emerald-700'}`;
  const inner=<><span>{children}</span><ArrowRight className="h-5 w-5"/></>;
  return <a href={href||'#'} onClick={onClick?e=>{e.preventDefault();onClick()}:undefined} className={className}>{inner}</a>
};
function Hero(){
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoStarted, setVideoStarted] = useState(false);

  const startVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => {
      // Mantém o botão visível caso o navegador não consiga iniciar a reprodução.
    });
  };

  return <section
    id="hero-section"
    className="bg-black px-4 py-8 sm:py-10"
    style={{display:'block', width:'100%', margin:0, padding:'0 16px 38px', background:'#FFFFFF', color:'#111827', fontFamily:'Inter, Arial, Helvetica, sans-serif', textAlign:'center'}}
  >
    <div className="mx-auto max-w-[1229px] text-center" style={{width:'100%', maxWidth:1229, margin:'0 auto', textAlign:'center'}}>
      <div
        className="hero-promo-strip"
        style={{
          position:'relative', left:'50%', display:'flex', width:'100vw', maxWidth:'none',
          minHeight:42, alignItems:'center', justifyContent:'center',
          margin:'0 0 22px -50vw', padding:'9px 16px',
          border:0, borderRadius:0, background:'#D62828', color:'#FFFFFF',
          fontFamily:'Inter, Arial, Helvetica, sans-serif', fontSize:13, fontWeight:900,
          lineHeight:1.25, letterSpacing:'.1em', textAlign:'center',
          textTransform:'uppercase', boxShadow:'none'
        }}
      >
        OFERTA PROMOCIONAL DISPONÍVEL SOMENTE HOJE
      </div>
      <h1
        className="hero-offer-headline mx-auto mb-6 max-w-4xl text-center"
        style={{
          display:'block', width:'100%', maxWidth:900, margin:'0 auto 22px',
          color:'#111827', fontFamily:'Inter, Arial, Helvetica, sans-serif',
          fontSize:'clamp(24px, 3.36vw, 43.2px)', fontWeight:900, lineHeight:1.2,
          letterSpacing:'-.035em', textAlign:'center'
        }}
      >
        +200 formas de você lucrar com higienização de estofados, aluguel de cadeiras e muito mais, sem gastar milhares de reais
      </h1>
      <div
        className="hero-video-frame relative mx-auto w-full"
        style={{
          position:'relative', display:'block', width:'min(100%, 405px)',
          maxWidth:405, aspectRatio:'9 / 16', margin:'0 auto',
          overflow:'hidden', border:'1px solid #E5E7EB', borderRadius:18,
          background:'#000000', boxShadow:'0 12px 34px rgba(0,0,0,.16)'
        }}
      >
        <video
          ref={videoRef}
          className="hero-video"
          src="https://i.imgur.com/ricdoQY.mp4"
          controls
          playsInline
          preload="metadata"
          controlsList="nodownload noplaybackrate"
          disablePictureInPicture
          onPlay={() => setVideoStarted(true)}
          aria-label="Vídeo de apresentação do treinamento"
          style={{display:'block', width:'100%', height:'100%', objectFit:'contain', background:'#000000'}}
        >
          <p>Seu navegador não consegue reproduzir este vídeo.</p>
        </video>
        {!videoStarted && (
          <div
            className="absolute inset-0 z-10 flex items-center justify-center bg-black/35"
            style={{position:'absolute', inset:0, zIndex:10, display:'flex', alignItems:'center', justifyContent:'center', background:'rgba(0,0,0,.35)'}}
          >
            <button
              type="button"
              onClick={startVideo}
              className="inline-flex items-center gap-3 rounded-full border-2 border-[#F0D28A] bg-[#D6B45A] px-8 py-4 text-base font-black uppercase tracking-wide text-black shadow-[0_8px_28px_rgba(0,0,0,0.45)] transition hover:scale-105 hover:bg-[#E5C575] focus:outline-none focus:ring-4 focus:ring-[#D6B45A]/50"
              aria-label="Assistir ao vídeo"
              style={{display:'inline-flex', alignItems:'center', justifyContent:'center', gap:12, border:'2px solid #F0D28A', borderRadius:999, background:'#D6B45A', color:'#071A30', padding:'14px 28px', fontSize:15, fontWeight:900, letterSpacing:'.04em', boxShadow:'0 8px 28px rgba(0,0,0,.45)', cursor:'pointer'}}
            >
              <Play className="h-5 w-5 fill-current" />
              ASSISTIR
            </button>
          </div>
        )}
      </div>
      <div className="hero-cta-wrap mx-auto mt-6" style={{width:'min(100%, 560px)', margin:'24px auto 0'}}>
        <Button href="#ofertas" heroCta>Garanta seu acesso</Button>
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

function ModulesSection(){
  const modules = [
    {number:"01", title:"Tudo sobre o Kit Mínimo para Começar sua renda extra com as limpezas"},
    {number:"02", title:"Como limpar Sofás por Tipo de Tecido sem estragar o sofá de seu cliente"},
    {number:"03", title:"Todos os tipos de serviços com Colchões, Tapetes e Cadeiras"},
    {number:"04", title:"Tudo sobre Manchas e Odores e como tirar"},
    {number:"05", title:"Tudo sobre limpeza de ar-Condicionado Residencial"},
    {number:"06", title:"Aluguel de Mesa e Cadeiras: Como Começar Pequeno"},
    {number:"07", title:"Quanto Cobrar: Como Usar a Tabela de Preços"},
    {number:"08", title:"Pacotes: Como Vender Mais de um Serviço ao Mesmo Cliente"},
    {number:"09", title:"Organize seus Atendimentos com o Calendário de Anotações"},
    {number:"10", title:"Serviços Prontos para Começar: do Primeiro Cliente ao Primeiro Orçamento"}
  ];
  return <section id="modulos" className="modules-section px-4 py-14 sm:py-20">
    <div className="modules-section-inner mx-auto max-w-5xl">
      <h2 className="modules-section-title">
        <span>NOSSOS <span className="modules-section-highlight">MÓDULOS</span></span>
        <span>O que você vai aprender</span>
      </h2>
      <div className="modules-grid">
        {modules.map(module => <article className="module-card" key={module.number}>
          <span className="module-number">{module.number}</span>
          <div className="module-card-title"><span className="module-label">MÓDULO {Number(module.number)}:</span> {module.title}</div>
        </article>)}
      </div>
    </div>
  </section>;
}



const bonusBooks = [
  {
    title: "Checklist Visual de Limpeza de Ar-Condicionado",
    image: "https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Checklist%20Visual%20de%20Limpeza%20do%20Ar-Condicionado.png"
  },
  {
    title: "Checklist de Atendimento ao Cliente",
    image: "https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Checklist%20de%20Atendimento%20ao%20Cliente%20em%203D.png"
  },
  {
    title: "Guia Visual de Higienização de Sofás",
    image: "https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Guia%20Visual%20de%20Higieniza%C3%A7%C3%A3o%20de%20Sof%C3%A1s.png"
  },
  {
    title: "Infográfico dos 3 Serviços de Limpeza",
    image: "https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Infogr%C3%A1fico%20dos%203%20Servi%C3%A7os%20de%20Limpeza.png"
  },
  {
    title: "Modelo de Orçamento e Contrato Simples",
    image: "https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Modelo%20de%20Or%C3%A7amento%20e%20Contrato%20Simples.png"
  }
];

function BonusesSection(){
  const renderBonusGroup = (copy: "first" | "second") => (
    <div className="bonus-carousel-group" aria-hidden={copy === "second"}>
      {bonusBooks.map((book,index)=><div className="bonus-carousel-image" key={copy + "-" + book.title}>
        <img src={book.image} alt={copy === "first" ? book.title : ""} loading={copy === "first" ? "eager" : "lazy"} decoding="async" />
      </div>)}
    </div>
  );
  return <section id="bonus" className="bonus-section" aria-label="Materiais bônus">
    <div className="bonus-section-inner">
      <h2 className="bonus-section-title">MATERIAIS BÔNUS</h2>
      <div className="bonus-carousel-viewport">
        <div className="bonus-carousel-track">
          {renderBonusGroup("first")}
          {renderBonusGroup("second")}
        </div>
      </div>
    </div>
  </section>;
}


function AboutProductSection(){
  return <section id="sobre-o-produto" className="about-product-section" aria-label="Sobre o material">
    <div className="about-product-inner">
      <figure className="about-product-cover">
        <img
          src="https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Kit%20Completo%20de%20Passo%20a%20Passo.png"
          alt="Capa do produto Seu Negócio de Limpeza"
          loading="lazy"
          decoding="async"
        />
      </figure>
      <div className="about-product-grid">
        <article className="about-product-card">
          <h3>O QUE É</h3>
          <p>é um material digital que te leva do zero até o primeiro atendimento. Você vai aprender a higienizar sofás sem estragar o tecido, a limpar o ar-condicionado com segurança e a começar no aluguel de mesas e cadeiras mesmo que tenha poucas</p>
        </article>
        <article className="about-product-card">
          <h3>POR QUE OS 3 JUNTOS</h3>
          <p>Quem tem o sofá manchado também tem o ar-condicionado sujo e sempre tem uma festa de algum parente chegando. se você dominar esses três serviços, pode até acabar virando a sua renda principal</p>
        </article>
        <article className="about-product-card">
          <h3>PARA QUEM É</h3>
          <p>Para quem quer começar um trabalho por conta própria, sem loja e sem investir uma fortuna. Não precisa de experiência: você começa por um serviço e vai somando os outros no seu ritmo</p>
        </article>
        <article className="about-product-card">
          <h3>COMO FUNCIONA</h3>
          <ol>
            <li>Você recebe o acesso no WhatsApp</li>
            <li>Escolhe por qual serviço você quer começar</li>
            <li>E Segue o passo a passo, no celular ou impresso, e já começa seu atendimento</li>
          </ol>
        </article>
      </div>
    </div>
  </section>;
}

const complementaryMaterials = [
  {
    title: "Como Fechar Orçamentos no WhatsApp",
    image: "https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Como%20Fechar%20Or%C3%A7amentos%20no%20WhatsApp.png"
  },
  {
    title: "Guia Ilustrado de Limpeza do Ar-Condicionado",
    image: "https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Guia%20Ilustrado%20de%20Limpeza%20do%20Ar-Condicionado.png"
  },
  {
    title: "Guia para Encontrar os Primeiros Clientes",
    image: "https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Guia%20para%20Encontrar%20os%20Primeiros%20Clientes.png"
  },
  {
    title: "Higienização de Sofás: Passo a Passo",
    image: "https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Higieniza%C3%A7%C3%A3o%20de%20Sof%C3%A1s_%20Passo%20a%20Passo.png"
  },
  {
    title: "Venda de Serviços em Pacotes",
    image: "https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Infogr%C3%A1fico_%20Venda%20de%20Servi%C3%A7os%20em%20Pacotes.png"
  },
  {
    title: "Aluguel de Mesas e Cadeiras",
    image: "https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Infogr%C3%A1fico_%20aluguel%20de%20mesas%20e%20cadeiras.png"
  }
];

function MaterialsCarousel(){
  const renderImageGroup = (copy: "first" | "second") => (
    <div className="materials-carousel-group" aria-hidden={copy === "second"}>
      {complementaryMaterials.map((material,index)=><div className="materials-carousel-image" key={copy + "-" + material.title}>
        <img
          src={material.image}
          alt={copy === "first" ? material.title : ""}
          loading={copy === "first" && index < 3 ? "eager" : "lazy"}
          decoding="async"
        />
      </div>)}
    </div>
  );

  return <section id="materiais-complementares" className="materials-carousel-section" aria-label="Demonstração do que você vai receber">
    <h2 className="materials-carousel-demo-title">Demonstração do que vai receber</h2>
    <div className="materials-carousel-viewport">
      <div className="materials-carousel-track">
        {renderImageGroup("first")}
        {renderImageGroup("second")}
      </div>
    </div>
  </section>;
}

function Pricing(){
  const features = [
    '+200 módulos completos pra lucrar muito com estofados, cadeiras e ar condicionados',
    'Checklist de Equipamentos para Começar',
    'Tabela de Preços para Cobrar',
    'Calendário de Anotações',
    'Serviços Prontos para Começar',
    'Recebe diretamente no WhatsApp',
    'Checklist Visual de Limpeza de Ar-Condicionado BÔNUS🎁',
    'Guia Visual de Higienização de Sofás BÔNUS🎁',
    'Infográficos-Resumo dos 3 Serviços BÔNUS🎁',
    'Modelo de Orçamento e Contrato Simples BÔNUS🎁',
    'Checklist de Atendimento ao Cliente BÔNUS🎁'

  ];
  return <section id="ofertas" className="perf-section px-4 py-14 sm:py-20">
    <div className="mx-auto max-w-3xl">
      <h2 className="offer-section-title"><span>KIT COMPLETO</span><span className="offer-heading-highlight">PARA COMEÇAR</span></h2>
      <article className="pricing-card single-offer-card mx-auto flex w-full flex-col rounded-3xl p-6 sm:p-9">
        <h3 className="text-center text-2xl font-black sm:text-3xl">Tudo o que você precisa para começar:</h3>
        <ul className="mt-7 flex-1 space-y-4">
          {features.map((feature)=><li key={feature} className="flex items-start gap-3 text-sm font-bold sm:text-base"><Check className="mt-0.5 h-5 w-5 shrink-0"/><span>{feature}</span></li>)}
        </ul>
        <div className="mt-8 border-t border-slate-700 pt-6 text-center">
          <p className="pricing-price-original mb-1 text-lg font-extrabold line-through decoration-2">R$ 47,00</p>
          <p className="offer-price">R$ 19,90</p>
          <p className="mt-2 text-xs font-semibold sm:text-sm">Pagamento único. Sem mensalidade.</p>
          <div className="mt-6"><Button href={CHECKOUTS.COMPLETO}>QUERO COMPRAR</Button></div>
        </div>
      </article>
    </div>
  </section>;
}
function Guarantee(){return <section id="garantia" className="perf-section bg-black px-4 py-10 sm:py-14"><div className="guarantee-outer mx-auto max-w-5xl"><h2 className="guarantee-main-title"><span className="guarantee-title-line">Você tem <span className="guarantee-title-cyan">7</span></span><span className="guarantee-title-line"><span className="guarantee-title-cyan">dias</span> para testar</span></h2><div className="guarantee-inner mx-auto grid items-center gap-7 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8"><div className="guarantee-seal guarantee-seven-day-image"><img src="https://raw.githubusercontent.com/tikbrabooo-coder/Teste-IMPORT/main/Sello%20Dorado%20de%20Garant%C3%ADa%207%20D%C3%ADas.png" alt="Selo dourado de garantia de 7 dias" width={240} height={240} loading="lazy" decoding="async"/></div><div className="guarantee-copy"><p className="guarantee-description">Depois de realizar a compra, você vai poder acessar o módulo e começar a estudar sobre o seu serviço para ganhar sua renda extra com Higienização de Estofados, Limpeza de Ar-Condicionado e Aluguel de Cadeiras e Mesas. Se por qualquer motivo você não gostar, é só solicitar o reembolso dentro de 7 dias, de forma simples e sem burocracia.</p></div></div></div></section>}
function FAQ(){
  const[open,setOpen]=useState<number|null>(0);
  const items=[
    {question:'O material é físico ou digital?',answer:'É 100% digital.'},
    {question:'Como recebo o acesso ao material?',answer:'Depois da confirmação do pagamento, você recebe o acesso diretamente no WhatsApp.'},
    {question:'Preciso de experiência ou de muito dinheiro?',answer:'Não. O módulo tem o passo a passo do zero e mostra como começar com pouco.'},
    {question:'Posso estudar pelo celular?',answer:'Sim. O material é digital e pode ser consultado pelo celular, tablet ou computador na hora do serviço com o cliente.'},
    {question:'E se eu não gostar?',answer:'Você tem 7 dias de garantia. Se não gostar, é só pedir o reembolso.'}
  ];
  return <section id="faq" className="bg-black px-4 py-12 sm:py-16">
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

function SiteFooter(){
  return <footer id="site-footer" className="site-footer">
    <div className="site-footer-inner">
      <div className="site-footer-main">
        <div className="site-footer-brand">
          <span className="site-footer-brand-mark">ML</span>
          <div>
            <h2>Meu Negócio de Limpeza</h2>
            <p>Materiais digitais para apoiar seus primeiros passos em serviços de limpeza e locação.</p>
          </div>
        </div>
        <div className="site-footer-nav">
          <span className="text-white font-extrabold text-base">Meu Negócio de Limpeza</span>
        </div>
      </div>
      <div className="site-footer-bottom">
        <span>© 2026 · Meu Negócio de Limpeza</span>
        <span className="site-footer-signature">Juarez Ferreira</span>
      </div>
    </div>
  </footer>;
}

function UpgradeModal({open,onClose}:{open:boolean;onClose:()=>void}){
  if(!open)return null;
  const completeUrl = CHECKOUTS.UPSELL;
  const essentialUrl = CHECKOUTS.ESSENCIAL;
  const modal=<div id="upgrade-modal-overlay" className="fixed inset-0 z-[2147483647] flex items-center justify-center bg-slate-950/70 p-3 font-sans" role="dialog" aria-modal="true" aria-label="Oferta especial do Plano Completo">
    <div id="upgrade-modal-card" className="relative w-full max-w-[330px] rounded-2xl bg-white p-4 shadow-2xl sm:max-w-[350px] sm:p-5">
      <button id="upgrade-modal-close" type="button" onClick={onClose} aria-label="Fechar oferta" className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"><X className="h-4 w-4"/></button>
      <p className="upgrade-modal-label">Oferta especial</p>
      <h2 className="upgrade-modal-title">Leve o Plano Completo por <span>R$ 19,90</span></h2>
      <p className="upgrade-modal-description">Tenha os +150 mapas mentais e mais 7 materiais práticos por apenas <strong>R$ 7,10 a menos</strong> que o preço normal de R$ 27,00.</p>
      <a id="upgrade-modal-primary" href={completeUrl} className="upgrade-modal-primary"><span>Quero o Plano Completo</span></a>
      <a id="upgrade-modal-secondary" href={essentialUrl} className="upgrade-modal-secondary"><span>Não, prefiro o Essencial por R$ 14,90</span></a>
    </div>
  </div>;
  return typeof document!=='undefined'?createPortal(modal,document.body):null
}
export default function App(){useEffect(()=>{window.scrollTo(0,0)},[]);return <main className="dark-tech-shell min-h-screen overflow-x-hidden"><Hero/><MaterialsCarousel/><ModulesSection/><BonusesSection/><AboutProductSection/><Pricing/><Guarantee/><FAQ/><SiteFooter/></main>}

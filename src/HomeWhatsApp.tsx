import React from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight, ArrowUpRight, BadgeCheck, BatteryFull, BellRing, CalendarClock, Check, CheckCheck,
  ChevronDown, Clock3, MessageCircle, Mic, MoonStar, MoreVertical, Paperclip, Phone, Play,
  Scissors, ShoppingBag, Signal, Smile, Sparkles, Store, Sunrise, TrendingDown, Users, Video, Wifi, Wrench, X, Zap,
} from 'lucide-react';
import './HomeWhatsApp.css';

gsap.registerPlugin(ScrollTrigger);

const wa = (msg: string) => `https://wa.me/5561981240476?text=${encodeURIComponent(msg)}`;
const WA_MAIN = wa('Oi! Vi o site da Wuniflow e quero ver funcionando no meu número.');
const WA_DEMO = wa('Oi! Vi o site da Wuniflow e quero uma demonstração com os produtos e preços do meu negócio.');
const WA_PRICE = wa('Oi! Vi o site da Wuniflow. Quanto custa para o meu negócio?');
const WA_SITE = (name: string) => wa(`Oi! Vi a seção de criação de sites no site da Wuniflow, gostei do projeto ${name} e quero um site assim para o meu negócio.`);

function Ticks() {
  return <CheckCheck size={15} strokeWidth={2.4} className="hwTicks" aria-hidden="true" />;
}

/** Mockup realista de celular com conversa de WhatsApp (modo escuro, fiel à interface). */
function PhoneDemo({ variant = 'hero' }: { variant?: 'hero' | 'demo' }) {
  return (
    <div className={`hwStage hwStage-${variant}`}>
      <div className="hwHalo" aria-hidden="true" />
      <div className="hwRing hwRingA" aria-hidden="true" />
      <div className="hwRing hwRingB" aria-hidden="true" />

      <div className="hwFloatCard hwFloatNotif" aria-hidden="true">
        <span className="hwFloatIcon hwFloatIconGreen"><MessageCircle size={17} /></span>
        <span><b>Novo cliente</b><small>chamou às 22:41</small></span>
        <em>agora</em>
      </div>
      <div className="hwFloatCard hwFloatPix" aria-hidden="true">
        <span className="hwFloatIcon hwFloatIconPix"><Zap size={17} /></span>
        <span><b>Pix confirmado</b><small>pedido fechado · 22:42</small></span>
        <BadgeCheck size={19} className="hwFloatCheck" />
      </div>
      <div className="hwFloatCard hwFloatFast" aria-hidden="true">
        <span className="hwFloatIcon hwFloatIconPurple"><Clock3 size={17} /></span>
        <span><b>Resposta na hora</b><small>sem deixar o cliente esperando</small></span>
      </div>

      <div
        className="hwPhone"
        role="img"
        aria-label="Celular mostrando conversa no WhatsApp: cliente chama às 22h41, recebe resposta na hora, tira dúvida e fecha o pedido com Pix confirmado às 22h42"
      >
        <span className="hwBtn hwBtnVolUp" aria-hidden="true" />
        <span className="hwBtn hwBtnVolDown" aria-hidden="true" />
        <span className="hwBtn hwBtnPower" aria-hidden="true" />
        <div className="hwScreen">
          <div className="hwStatusBar" aria-hidden="true">
            <span>22:42</span>
            <span className="hwIsland" />
            <span className="hwStatusIcons"><Signal size={13} /><Wifi size={13} /><BatteryFull size={17} /></span>
          </div>

          <div className="hwWaHeader">
            <span className="hwBack" aria-hidden="true">‹</span>
            <span className="hwAvatar" aria-hidden="true">S<span className="hwOnlineDot" /></span>
            <span className="hwWaWho"><b>Seu negócio</b><small>online agora</small></span>
            <span className="hwWaActions" aria-hidden="true"><Video size={19} /><Phone size={17} /><MoreVertical size={18} /></span>
          </div>

          <div className="hwChat">
            <span className="hwDateChip">HOJE</span>
            <p className="hwEncrypt">As mensagens desta conversa são protegidas com criptografia de ponta a ponta.</p>

            <p className="hwMsg hwIn">Oi! Vocês ainda estão atendendo?<br />Quanto custa?<span className="hwMeta">22:41</span></p>
            <p className="hwMsg hwOut">Oi! Estou por aqui 😊 Te passo o preço e já deixo seu pedido pronto. Quer que eu reserve para você?<span className="hwMeta">22:41 <Ticks /></span></p>
            <p className="hwMsg hwIn">Quero! Aceita Pix?<span className="hwMeta">22:42</span></p>
            <div className="hwMsg hwOut hwOrderCard">
              <span className="hwOrderTop"><BadgeCheck size={16} /> Pedido fechado</span>
              <span className="hwOrderLine"><span>Pagamento</span><b>Pix confirmado</b></span>
              <span className="hwOrderLine"><span>Status</span><b>Reservado para você</b></span>
              <span className="hwMeta">22:42 <Ticks /></span>
            </div>
            <p className="hwMsg hwOut">Prontinho, obrigado pela preferência! 🙏<span className="hwMeta">22:42 <Ticks /></span></p>
          </div>

          <div className="hwComposer" aria-hidden="true">
            <span className="hwComposerBox"><Smile size={20} /><span>Mensagem</span><Paperclip size={18} /></span>
            <span className="hwMic"><Mic size={19} /></span>
          </div>
          <span className="hwHomeBar" aria-hidden="true" />
        </div>
        <span className="hwGlass" aria-hidden="true" />
      </div>
    </div>
  );
}

/** Mini celular WhatsApp para antes/depois e cena ilustrativa. */
function MiniPhone({ tone, label, children }: { tone: 'bad' | 'good' | 'wake'; label: string; children: React.ReactNode }) {
  return (
    <div className={`hwMiniWrap hwMini-${tone}`}>
      <span className="hwMiniLabel">{tone === 'bad' ? <X size={15}/> : <Check size={15}/>} {label}</span>
      <div className="hwMiniPhone" role="img" aria-label={label}>
        <div className="hwMiniScreen">
          <div className="hwMiniHeader"><span className="hwAvatar">S{tone !== 'bad' && <span className="hwOnlineDot"/>}</span>
            <span className="hwWaWho"><b>Seu negócio</b><small>{tone === 'bad' ? 'visto por último às 13:58' : 'online agora'}</small></span></div>
          <div className="hwMiniChat">{children}</div>
        </div>
      </div>
    </div>
  );
}

function BeforeAfter() {
  return (
    <section className="hwSection hwCompare" aria-labelledby="hw-compare-title">
      <div className="hwHead hwScrollReveal">
        <span className="hwKicker">Antes × depois</span>
        <h2 id="hw-compare-title">A mesma mensagem.<br /><em>Dois finais bem diferentes.</em></h2>
      </div>
      <div className="hwCompareGrid">
        <div className="hwScrollReveal"><MiniPhone tone="bad" label="Sem Wuniflow">
          <p className="hwMsg hwIn">Oi! Quanto custa?<span className="hwMeta">14:00</span></p>
          <p className="hwWaitChip"><Clock3 size={14}/> esperando resposta…</p>
          <p className="hwMsg hwOut hwMsgLate">Oi! Desculpa a demora, ainda quer?<span className="hwMeta">16:00 <Ticks/></span></p>
          <p className="hwGoneChip">Visualizou às 16:02 · não respondeu</p>
        </MiniPhone><p className="hwCompareNote hwNoteBad">2 horas de espera. O cliente comprou de quem respondeu primeiro.</p></div>
        <div className="hwScrollReveal"><MiniPhone tone="good" label="Com Wuniflow">
          <p className="hwMsg hwIn">Oi! Quanto custa?<span className="hwMeta">14:00</span></p>
          <p className="hwMsg hwOut">Oi! Te passo o preço agora e já deixo pronto para você 😊<span className="hwMeta">14:00 <Ticks/></span></p>
          <div className="hwMsg hwOut hwOrderCard"><span className="hwOrderTop"><BadgeCheck size={16}/> Pedido fechado</span>
            <span className="hwOrderLine"><span>Pagamento</span><b>Pix confirmado</b></span><span className="hwMeta">14:01 <Ticks/></span></div>
        </MiniPhone><p className="hwCompareNote hwNoteGood">Resposta na hora, dúvida tirada e pedido fechado em 1 minuto.</p></div>
      </div>
    </section>
  );
}

function LossCalculator() {
  const [msgs, setMsgs] = React.useState(10);
  const [ticket, setTicket] = React.useState(80);
  const monthly = Math.round(msgs * 4.33 * ticket);
  const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  return (
    <section className="hwSection hwCalc" aria-labelledby="hw-calc-title">
      <div className="hwCalcCard hwScrollReveal">
        <div>
          <span className="hwKicker"><TrendingDown size={14}/> Faça as contas</span>
          <h2 id="hw-calc-title">Quanto pode estar <em>escapando</em> pelo WhatsApp?</h2>
          <p className="hwLead">Arraste e veja uma estimativa do valor em risco quando a resposta demora.</p>
          <label className="hwRange"><span>Mensagens sem resposta por semana <b>{msgs}</b></span>
            <input type="range" min={1} max={60} value={msgs} onChange={(e) => setMsgs(+e.target.value)} aria-label="Mensagens sem resposta por semana" /></label>
          <label className="hwRange"><span>Valor médio de cada venda <b>{fmt(ticket)}</b></span>
            <input type="range" min={20} max={500} step={10} value={ticket} onChange={(e) => setTicket(+e.target.value)} aria-label="Valor médio de cada venda" /></label>
        </div>
        <div className="hwCalcResult" aria-live="polite">
          <small>Estimativa de vendas em risco por mês</small>
          <strong>{fmt(monthly)}</strong>
          <p>Simulação simples: mensagens sem resposta × valor médio × semanas do mês. Não é promessa de resultado — nem toda mensagem viraria venda. É só para você enxergar o tamanho do vazamento.</p>
          <a className="hwPrimary" href={WA_MAIN} target="_blank" rel="noopener noreferrer">Quero parar de perder venda <ArrowRight size={18}/></a>
        </div>
      </div>
    </section>
  );
}

function WakeScene() {
  return (
    <section className="hwSection hwWake" aria-labelledby="hw-wake-title">
      <div className="hwWakeGrid">
        <div className="hwScrollReveal">
          <span className="hwKicker"><Sunrise size={14}/> Cena ilustrativa</span>
          <h2 id="hw-wake-title">Você acorda.<br /><em>O pedido já está fechado.</em></h2>
          <p className="hwLead">É assim que a manhã pode começar: cliente atendido de madrugada, Pix confirmado e você só confere e entrega. Ilustração do funcionamento — sem depoimento inventado.</p>
          <a className="hwTextLink" href={WA_DEMO} target="_blank" rel="noopener noreferrer">Ver essa cena com os meus produtos <ArrowRight size={16}/></a>
        </div>
        <div className="hwScrollReveal"><MiniPhone tone="wake" label="Ilustração: notificações ao acordar">
          <p className="hwNotif"><MessageCircle size={15}/><span><b>WhatsApp</b><small>Cliente atendido às 23:17</small></span><em>23:17</em></p>
          <p className="hwNotif"><Zap size={15}/><span><b>Pix confirmado</b><small>Pedido fechado e reservado</small></span><em>23:18</em></p>
          <p className="hwMsg hwIn">Obrigado! Amanhã passo aí 🙏<span className="hwMeta">23:18</span></p>
          <p className="hwWakeChip"><Sunrise size={15}/> 07:00 — bom dia, venda feita</p>
        </MiniPhone></div>
      </div>
    </section>
  );
}


const pains = [
  { icon: Clock3, time: '14:00', title: 'Mensagem sem resposta', text: 'Cliente pergunta o preço, ninguém vê a tempo, ele some — e compra de quem respondeu primeiro.' },
  { icon: MoonStar, time: '22:41', title: 'Fora do horário', text: 'À noite, no domingo e no feriado a venda acontece sem você. Seu WhatsApp não precisa dormir junto.' },
  { icon: Users, time: '18:30', title: 'Equipe ocupada', text: 'Quem está atendendo no balcão não consegue responder o WhatsApp ao mesmo tempo. Um dos dois perde.' },
];

const niches = [
  { icon: Scissors, title: 'Barbearia', text: 'Agenda o sábado na sexta à noite, sem você parar o corte para responder.', scene: '“Tem horário sábado de manhã?”' },
  { icon: Store, title: 'Pizzaria e delivery', text: 'Fecha pedido no pico de sexta, quando o telefone não para.', scene: '“Uma grande de calabresa, por favor”' },
  { icon: ShoppingBag, title: 'Loja', text: 'Responde preço e disponibilidade na hora, mesmo com a loja cheia.', scene: '“Ainda tem no tamanho M?”' },
  { icon: Sparkles, title: 'Lava-jato e estética', text: 'Marca horário e passa valores enquanto você está no serviço.', scene: '“Quanto sai a lavagem completa?”' },
  { icon: CalendarClock, title: 'Clínica e serviços', text: 'Agendamento e dúvidas respondidos fora do horário comercial.', scene: '“Consigo remarcar para quinta?”' },
  { icon: Wrench, title: 'Assistência e instalação', text: 'Orçamento inicial e visita combinados sem deixar o cliente esperando.', scene: '“Vocês fazem visita hoje?”' },
];

const faqs = [
  ['Preciso trocar meu número?', 'Não. Funciona no WhatsApp que você já usa, com seus clientes chamando no mesmo número de sempre.'],
  ['E se o cliente quiser falar com gente?', 'A conversa passa para você na hora, com tudo que já foi conversado. O cliente nunca fica preso.'],
  ['Serve para o meu negócio?', 'Se seu cliente chama no WhatsApp para pedir preço, horário ou fazer pedido, serve.'],
  ['Quanto custa?', 'Depende do tamanho do seu atendimento. Chama no WhatsApp que eu te passo o valor para o seu caso, sem compromisso.'],
];

/** Só os projetos mais fortes para negócio local. */
const projects = [
  {
    name: 'Barbearia Quaresma', tag: 'Barbearia · Ceilândia', index: '01',
    result: 'Vitrine que transforma visita em horário marcado.',
    text: 'Serviços, galeria de trabalhos e agendamento direto pelo WhatsApp, num visual que passa o padrão da barbearia antes do cliente sentar na cadeira.',
    chips: ['Agendamento pelo WhatsApp', 'Galeria de trabalhos', 'Serviços e preços claros'],
    domain: 'barbearia-quaresma.vercel.app',
    image: '/assets/portfolio-barbearia-quaresma.jpg', href: 'https://barbearia-quaresma.vercel.app/',
  },
  {
    name: 'HI TECH', tag: 'Estética automotiva', index: '02',
    result: 'Apresentação premium que valoriza o trabalho antes do primeiro contato.',
    text: 'Serviços de estética automotiva apresentados com o cuidado que o carro recebe, e caminho curto até o agendamento pelo WhatsApp.',
    chips: ['Serviços premium', 'Agendamento fácil', 'Visual de estúdio'],
    domain: 'hi-tech-alpha.vercel.app',
    image: '/assets/portfolio-hi-tech.jpg', href: 'https://hi-tech-alpha.vercel.app',
  },
];

export default function HomeWhatsApp() {
  const rootRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.hwHero .hwReveal',
        { y: 36, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out', stagger: 0.09 });
      gsap.fromTo('.hwStage-hero .hwPhone',
        { y: 54, rotate: 3, autoAlpha: 0 },
        { y: 0, rotate: 0, autoAlpha: 1, duration: 1.1, ease: 'power3.out', delay: 0.15 });
      gsap.fromTo('.hwStage-hero .hwFloatCard',
        { y: 22, autoAlpha: 0, scale: 0.94 },
        { y: 0, autoAlpha: 1, scale: 1, duration: 0.7, ease: 'power3.out', stagger: 0.14, delay: 0.55 });

      gsap.utils.toArray<HTMLElement>('.hwFloatCard').forEach((card, i) => {
        gsap.to(card, {
          y: i % 2 ? 9 : -9, duration: 2.6 + i * 0.35, ease: 'sine.inOut', yoyo: true, repeat: -1,
        });
      });

      gsap.utils.toArray<HTMLElement>('.hwScrollReveal').forEach((el) => {
        gsap.fromTo(el,
          { y: 44, autoAlpha: 0 },
          {
            y: 0, autoAlpha: 1, duration: 0.85, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 86%', once: true },
          });
      });

      gsap.utils.toArray<HTMLElement>('.hwMsg').forEach((msg, i) => {
        gsap.fromTo(msg,
          { y: 14, scale: 0.96, autoAlpha: 0 },
          {
            y: 0, scale: 1, autoAlpha: 1, duration: 0.5, ease: 'power3.out', delay: (i % 6) * 0.16,
            scrollTrigger: { trigger: msg.closest('.hwPhone'), start: 'top 82%', once: true },
          });
      });

      gsap.to('.hwStage-demo .hwPhone', {
        y: -26, ease: 'none',
        scrollTrigger: { trigger: '.hwDemo', start: 'top bottom', end: 'bottom top', scrub: 0.6 },
      });
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const target = Number(el.dataset.count || 0); const obj = { v: 0 };
        gsap.to(obj, { v: target, duration: 1.4, ease: 'power3.out', delay: 0.4,
          onUpdate: () => { el.textContent = String(Math.round(obj.v)); } });
      });
      gsap.utils.toArray<HTMLElement>('.hwMiniPhone').forEach((phone) => {
        gsap.to(phone, { y: -18, ease: 'none',
          scrollTrigger: { trigger: phone, start: 'top bottom', end: 'bottom top', scrub: 0.7 } });
      });
      gsap.to('.hwHeroOrbA', {
        y: 70, x: -30, ease: 'none',
        scrollTrigger: { trigger: '.hwHero', start: 'top top', end: 'bottom top', scrub: 0.8 },
      });
    }, root);

    const stage = root.querySelector<HTMLElement>('.hwStage-hero');
    const phone = root.querySelector<HTMLElement>('.hwStage-hero .hwPhone');
    let onMove: ((e: PointerEvent) => void) | undefined;
    let onLeave: (() => void) | undefined;
    if (stage && phone && window.matchMedia('(pointer: fine)').matches) {
      onMove = (e) => {
        const r = stage.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(phone, { rotateY: x * 9, rotateX: -y * 7, duration: 0.55, ease: 'power3.out', transformPerspective: 1100 });
      };
      onLeave = () => gsap.to(phone, { rotateY: 0, rotateX: 0, duration: 0.7, ease: 'power3.out' });
      stage.addEventListener('pointermove', onMove);
      stage.addEventListener('pointerleave', onLeave);
    }

    return () => {
      if (stage && onMove) stage.removeEventListener('pointermove', onMove);
      if (stage && onLeave) stage.removeEventListener('pointerleave', onLeave);
      ctx.revert();
    };
  }, []);

  return (
    <div className="hw" ref={rootRef}>
      {/* HERO — base branca premium, roxo/magenta como acento */}
      <section className="hwHero" id="inicio">
        <div className="hwHeroMesh" aria-hidden="true">
          <span className="hwHeroOrb hwHeroOrbA" />
          <span className="hwHeroOrb hwHeroOrbB" />
          <span className="hwHeroGrid" />
        </div>
        <div className="hwHeroInner">
          <div className="hwCopy">
            <span className="hwEyebrow hwReveal"><span className="hwEyebrowDot" /> WuniFlow Soluções Digitais</span>
            <h1 className="hwReveal">Seu WhatsApp vendendo <em>enquanto você dorme</em></h1>
            <p className="hwReveal">Cliente chamou, resposta na hora. Preço, dúvida, horário e pedido fechado — mesmo à noite, no domingo e com você atendendo. Sem contratar ninguém.</p>
            <div className="hwActions hwReveal">
              <a className="hwPrimary" href={WA_MAIN} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={19} /> Ver funcionando no meu número <ArrowRight size={18} />
              </a>
              <a className="hwSecondary" href="#demonstracao"><Play size={16} /> Ver a demonstração</a>
            </div>
            <div className="hwStats hwReveal" aria-label="Resumo do atendimento">
              <div><strong><span data-count="24">24</span>h</strong><small>atendendo, todo dia</small></div>
              <div><strong>segundos</strong><small>para a primeira resposta</small></div>
              <div><strong>seu número</strong><small>sem trocar o WhatsApp</small></div>
            </div>
            <ul className="hwProof hwReveal">
              <li><Check size={15} /> Passa para você quando o cliente quer falar com gente</li>
            </ul>
          </div>
          <PhoneDemo variant="hero" />
        </div>
        <div className="hwMarquee" aria-hidden="true">
          <div className="hwMarqueeTrack">
            {[...niches, ...niches].map((n, i) => <span key={i}>{n.title}<i /></span>)}
          </div>
        </div>
      </section>

      {/* DOR */}
      <section className="hwSection hwPain" aria-labelledby="hw-pain-title">
        <div className="hwHead hwScrollReveal">
          <span className="hwKicker">O que você perde hoje</span>
          <h2 id="hw-pain-title">Você respondeu 2 horas depois.<br /><em>Ele já comprou do concorrente.</em></h2>
        </div>
        <div className="hwTimeline hwScrollReveal" aria-hidden="true">
          <span className="hwTlItem"><b>14:00</b><small>Cliente pergunta o preço</small></span>
          <span className="hwTlLine"><i /></span>
          <span className="hwTlItem hwTlBad"><b>16:00</b><small>Você responde</small></span>
          <span className="hwTlLine"><i /></span>
          <span className="hwTlItem hwTlBad"><b>16:02</b><small>Visualizou · não respondeu</small></span>
        </div>
        <div className="hwGrid3">
          {pains.map(({ icon: Icon, time, title, text }) => (
            <article key={title} className="hwCard hwScrollReveal">
              <span className="hwCardTime">{time}</span>
              <span className="hwCardIcon"><Icon size={24} /></span>
              <h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <BeforeAfter />
      <LossCalculator />

      {/* DEMONSTRAÇÃO — seção escura de contraste */}
      <section className="hwDemo" id="demonstracao" aria-labelledby="hw-demo-title">
        <div className="hwDemoMesh" aria-hidden="true"><span className="hwDemoOrb" /><span className="hwHeroGrid hwGridDark" /></div>
        <div className="hwDemoInner">
          <div className="hwDemoCopy hwScrollReveal">
            <span className="hwKicker hwKickerLight"><BellRing size={14} /> Demonstração</span>
            <h2 id="hw-demo-title">Olha o que acontece<br />no seu <em>WhatsApp</em></h2>
            <p>22h41, cliente chama. Resposta na hora, dúvida tirada, Pix e pedido fechado — enquanto você dorme, descansa ou atende quem está na sua frente.</p>
            <ol className="hwDemoSteps">
              <li><b>22:41</b><span>Cliente chama fora do horário</span></li>
              <li><b>22:41</b><span>Resposta e preço na hora</span></li>
              <li><b>22:42</b><span>Pix confirmado, pedido fechado</span></li>
            </ol>
            <a className="hwPrimary" href={WA_DEMO} target="_blank" rel="noopener noreferrer">
              Quero uma demonstração com meus produtos e preços <ArrowRight size={18} />
            </a>
          </div>
          <PhoneDemo variant="demo" />
        </div>
      </section>

      <WakeScene />

      {/* COMO FUNCIONA */}
      <section className="hwSection" id="como-funciona" aria-labelledby="hw-how-title">
        <div className="hwHead hwScrollReveal">
          <span className="hwKicker">Como funciona</span>
          <h2 id="hw-how-title">Simples de começar, sem trocar<br />nada do que você <em>já usa</em></h2>
        </div>
        <ol className="hwSteps">
          <li className="hwScrollReveal"><span className="hwStepNum">1</span><h3>A gente monta com você</h3><p>Seus produtos, preços, horários e o jeito que você atende.</p></li>
          <li className="hwScrollReveal"><span className="hwStepNum">2</span><h3>Seu WhatsApp responde na hora</h3><p>No número que você já usa, a qualquer hora do dia ou da noite.</p></li>
          <li className="hwScrollReveal"><span className="hwStepNum">3</span><h3>Você entra quando precisa</h3><p>Cliente quer falar com gente? A conversa passa para você, com tudo que já foi conversado.</p></li>
        </ol>
      </section>

      {/* NICHOS */}
      <section className="hwSection hwNiches" aria-labelledby="hw-niche-title">
        <div className="hwHead hwScrollReveal">
          <span className="hwKicker">Para quem serve</span>
          <h2 id="hw-niche-title">Se seu cliente chama no WhatsApp,<br /><em>serve para você</em></h2>
        </div>
        <div className="hwGrid3">
          {niches.map(({ icon: Icon, title, text, scene }) => (
            <article key={title} className="hwCard hwNicheCard hwScrollReveal">
              <span className="hwCardIcon"><Icon size={24} /></span>
              <h3>{title}</h3><p>{text}</p>
              <span className="hwScene">{scene}</span>
            </article>
          ))}
        </div>
      </section>

      {/* DÚVIDAS */}
      <section className="hwSection hwFaq" id="duvidas" aria-labelledby="hw-faq-title">
        <div className="hwFaqGrid">
          <div className="hwScrollReveal">
            <span className="hwKicker">Dúvidas</span>
            <h2 id="hw-faq-title">Perguntas de quem está pensando em <em>começar</em></h2>
            <a className="hwTextLink" href={WA_PRICE} target="_blank" rel="noopener noreferrer">
              Perguntar o valor para o meu caso <ArrowRight size={16} />
            </a>
          </div>
          <div className="hwFaqList hwScrollReveal">
            {faqs.map(([q, a]) => (
              <details key={q}><summary>{q}<ChevronDown size={18} /></summary><p>{a}</p></details>
            ))}
          </div>
        </div>
      </section>

      {/* CHAMADA FINAL — gradiente roxo/magenta */}
      <section className="hwFinal" id="contato">
        <div className="hwFinalMesh" aria-hidden="true"><span className="hwFinalOrb" /><span className="hwHeroGrid hwGridDark" /></div>
        <div className="hwFinalInner hwScrollReveal">
          <span className="hwKicker hwKickerLight">Sem compromisso</span>
          <h2>Quer ver funcionando<br />no seu número?</h2>
          <p>Em 2 minutos eu te mostro, com os produtos e preços do seu negócio.</p>
          <a className="hwPrimary hwPrimaryWhite hwBig" href={WA_MAIN} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={20} /> Ver funcionando no meu número
          </a>
          <a className="hwPhoneNumber" href={WA_MAIN} target="_blank" rel="noopener noreferrer">
            <Phone size={16} /> (61) 98124-0476
          </a>
        </div>
      </section>

      {/* CRIAÇÃO DE SITES — vitrine premium, só os melhores projetos */}
      <section className="hwSection hwPortfolio" aria-labelledby="hw-more-title">
        <div className="hwHead hwHeadRow hwScrollReveal">
          <div>
            <span className="hwKicker">Criação de sites</span>
            <h2 id="hw-more-title">Sites com padrão<br />de <em>estúdio</em></h2>
          </div>
          <p className="hwLead">Quando seu negócio precisar de site, a Wuniflow constrói com o mesmo capricho desta página: visual premium, rápido no celular e caminho curto até o seu WhatsApp.</p>
        </div>
        <div className="hwProjects">
          {projects.map((p, i) => (
            <article key={p.name} className={`hwProject hwScrollReveal${i % 2 ? ' hwProjectFlip' : ''}`}>
              <div className="hwShowcase" aria-hidden="true">
                <span className="hwShowcaseGlow" />
                <div className="hwBrowser">
                  <span className="hwBrowserBar">
                    <i /><i /><i />
                    <span className="hwBrowserUrl">{p.domain}</span>
                  </span>
                  <span className="hwBrowserScreen">
                    <img src={p.image} alt="" loading="lazy" />
                    <span className="hwProjectShine" />
                  </span>
                </div>
                <div className="hwDevicePhone">
                  <span className="hwDeviceIsland" />
                  <img src={p.image} alt="" loading="lazy" />
                </div>
                <span className="hwShowcaseBadge"><BadgeCheck size={15} /> No ar</span>
              </div>
              <div className="hwProjectBody">
                <span className="hwProjectTag">{p.index} · {p.tag}</span>
                <h3>{p.name}</h3>
                <p className="hwProjectResult">{p.result}</p>
                <p>{p.text}</p>
                <ul className="hwProjectChips">
                  {p.chips.map((c) => <li key={c}><Check size={14} /> {c}</li>)}
                </ul>
                <div className="hwProjectActions">
                  <a className="hwPrimary" href={WA_SITE(p.name)} target="_blank" rel="noopener noreferrer">
                    Quero um site assim <ArrowRight size={17} />
                  </a>
                  <a className="hwTextLink" href={p.href} target="_blank" rel="noopener noreferrer">
                    Abrir projeto <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <a className="hwTextLink hwScrollReveal" href="/sites">Ver criação de sites <ArrowRight size={16} /></a>
      </section>

      <a className="hwFloat" href={WA_MAIN} target="_blank" rel="noopener noreferrer" aria-label="Chamar a Wuniflow no WhatsApp">
        <MessageCircle size={26} /><span>Ver funcionando</span>
      </a>
    </div>
  );
}

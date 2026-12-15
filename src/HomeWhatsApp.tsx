import React from 'react';
import { ArrowRight, BadgeCheck, CalendarClock, Check, CheckCheck, ChevronDown, Clock3, MessageCircle, MoonStar, Phone, Scissors, ShoppingBag, Sparkles, Store, Users, Wrench } from 'lucide-react';
import './HomeWhatsApp.css';

const wa = (msg: string) => `https://wa.me/5561981240476?text=${encodeURIComponent(msg)}`;
const WA_MAIN = wa('Oi! Vi o site da Wuniflow e quero ver funcionando no meu número.');
const WA_DEMO = wa('Oi! Vi o site da Wuniflow e quero uma demonstração com os produtos e preços do meu negócio.');
const WA_PRICE = wa('Oi! Vi o site da Wuniflow. Quanto custa para o meu negócio?');

function PhoneDemo() {
  return (
    <div className="hwPhone" role="img" aria-label="Demonstração de conversa no WhatsApp: cliente chama às 22h41, recebe resposta na hora, tira dúvida e fecha o pedido com Pix confirmado">
      <div className="hwPhoneTop"><span className="hwAvatar">W</span><div><b>Seu negócio</b><small>online agora</small></div><span className="hwClock">22:41</span></div>
      <div className="hwChat">
        <p className="hwMsg in">Oi! Vocês ainda estão atendendo? Quanto custa?<small>22:41</small></p>
        <p className="hwMsg out">Oi! Estou por aqui 😊 Te passo o preço e já deixo seu pedido pronto. Quer que eu reserve?<small>22:41 <CheckCheck size={13}/></small></p>
        <p className="hwMsg in">Quero! Aceita Pix?<small>22:42</small></p>
        <p className="hwMsg out">Aceita sim. Pedido fechado e Pix confirmado ✅ Obrigado!<small>22:42 <CheckCheck size={13}/></small></p>
        <div className="hwBadge"><BadgeCheck size={16}/> Pedido fechado enquanto você dormia</div>
      </div>
    </div>
  );
}

const pains = [
  { icon: Clock3, title: 'Mensagem sem resposta', text: 'Cliente pergunta o preço, ninguém vê a tempo, ele some — e compra de quem respondeu primeiro.' },
  { icon: MoonStar, title: 'Fora do horário', text: 'À noite, no domingo e no feriado a venda acontece sem você. Seu WhatsApp não precisa dormir junto.' },
  { icon: Users, title: 'Equipe ocupada', text: 'Quem está atendendo no balcão não consegue responder o WhatsApp ao mesmo tempo. Um dos dois perde.' },
];
const niches = [
  { icon: Scissors, title: 'Barbearia', text: 'Agenda o sábado na sexta à noite, sem você parar o corte para responder.' },
  { icon: Store, title: 'Pizzaria e delivery', text: 'Fecha pedido no pico de sexta, quando o telefone não para.' },
  { icon: ShoppingBag, title: 'Loja', text: 'Responde preço e disponibilidade na hora, mesmo com a loja cheia.' },
  { icon: Sparkles, title: 'Lava-jato e estética', text: 'Marca horário e passa valores enquanto você está no serviço.' },
  { icon: CalendarClock, title: 'Clínica e serviços', text: 'Agendamento e dúvidas respondidos fora do horário comercial.' },
  { icon: Wrench, title: 'Assistência e instalação', text: 'Orçamento inicial e visita combinados sem deixar o cliente esperando.' },
];
const faqs = [
  ['Preciso trocar meu número?', 'Não. Funciona no WhatsApp que você já usa, com seus clientes chamando no mesmo número de sempre.'],
  ['E se o cliente quiser falar com gente?', 'A conversa passa para você na hora, com tudo que já foi conversado. O cliente nunca fica preso.'],
  ['Serve para o meu negócio?', 'Se seu cliente chama no WhatsApp para pedir preço, horário ou fazer pedido, serve.'],
  ['Quanto custa?', 'Depende do tamanho do seu atendimento. Chama no WhatsApp que eu te passo o valor para o seu caso, sem compromisso.'],
];
const projects = [
  { name: 'Barbearia Quaresma', tag: 'Site · Barbearia', text: 'Serviços, galeria e agendamento pelo WhatsApp.', image: '/assets/portfolio-barbearia-quaresma.jpg', href: 'https://barbearia-quaresma.vercel.app/' },
  { name: 'HI TECH', tag: 'Site · Estética automotiva', text: 'Serviços e agendamento com apresentação premium.', image: '/assets/portfolio-hi-tech.jpg', href: 'https://hi-tech-alpha.vercel.app' },
  { name: 'AxéHub', tag: 'Plataforma digital', text: 'Gestão completa para casas de axé.', image: '/assets/portfolio-axehub-v3.webp', href: 'https://axehub.pro' },
  { name: 'NYX Tarot', tag: 'Experiência digital', text: 'Atendimento e agendamento pelo WhatsApp.', image: '/assets/portfolio-nyx-tarot.jpg', href: 'https://nyx-tarot.lovable.app' },
];

export default function HomeWhatsApp() {
  return (<>
    <section className="hwHero" id="inicio">
      <div className="hwGlow" aria-hidden="true" />
      <div className="hwHeroInner">
        <div className="hwCopy">
          <span className="hwEyebrow">WuniFlow Soluções Digitais</span>
          <h1>Seu WhatsApp vendendo <em>enquanto você dorme</em></h1>
          <p>Cliente chamou, resposta na hora. Preço, dúvida, horário e pedido fechado — mesmo à noite, no domingo e com você atendendo. Sem contratar ninguém.</p>
          <div className="hwActions">
            <a className="hwPrimary" href={WA_MAIN} target="_blank" rel="noopener noreferrer">Ver funcionando no meu número <ArrowRight size={18}/></a>
            <a className="hwSecondary" href="#demonstracao">Ver a demonstração</a>
          </div>
          <ul className="hwProof">
            <li><Check size={15}/> Atende em segundos</li>
            <li><Check size={15}/> Funciona no seu número</li>
            <li><Check size={15}/> Passa para você quando o cliente quer falar com gente</li>
          </ul>
        </div>
        <PhoneDemo />
      </div>
    </section>

    <section className="hwSection hwPain" aria-labelledby="hw-pain-title">
      <span className="hwKicker">O que você perde hoje</span>
      <h2 id="hw-pain-title">Você respondeu 2 horas depois.<br/><em>Ele já comprou do concorrente.</em></h2>
      <div className="hwGrid3">{pains.map(({icon:Icon,title,text}) => (
        <article key={title}><Icon size={26}/><h3>{title}</h3><p>{text}</p></article>))}
      </div>
    </section>

    <section className="hwSection hwDemo" id="demonstracao" aria-labelledby="hw-demo-title">
      <div>
        <span className="hwKicker">Demonstração</span>
        <h2 id="hw-demo-title">Olha o que acontece no seu WhatsApp</h2>
        <p>22h41, cliente chama. Resposta na hora, dúvida tirada, Pix e pedido fechado — enquanto você dorme, descansa ou atende quem está na sua frente.</p>
        <a className="hwPrimary" href={WA_DEMO} target="_blank" rel="noopener noreferrer">Quero uma demonstração com meus produtos e preços <ArrowRight size={18}/></a>
      </div>
      <PhoneDemo />
    </section>

    <section className="hwSection" id="como-funciona" aria-labelledby="hw-how-title">
      <span className="hwKicker">Como funciona</span>
      <h2 id="hw-how-title">Simples de começar, sem trocar nada do que você já usa</h2>
      <ol className="hwSteps">
        <li><b>1</b><h3>A gente monta com você</h3><p>Seus produtos, preços, horários e o jeito que você atende.</p></li>
        <li><b>2</b><h3>Seu WhatsApp responde na hora</h3><p>No número que você já usa, a qualquer hora do dia ou da noite.</p></li>
        <li><b>3</b><h3>Você entra quando precisa</h3><p>Cliente quer falar com gente? A conversa passa para você, com tudo que já foi conversado.</p></li>
      </ol>
    </section>

    <section className="hwSection hwNiches" aria-labelledby="hw-niche-title">
      <span className="hwKicker">Para quem serve</span>
      <h2 id="hw-niche-title">Se seu cliente chama no WhatsApp, <em>serve para você</em></h2>
      <div className="hwGrid3">{niches.map(({icon:Icon,title,text}) => (
        <article key={title}><Icon size={24}/><h3>{title}</h3><p>{text}</p></article>))}
      </div>
    </section>

    <section className="hwSection hwFaq" id="duvidas" aria-labelledby="hw-faq-title">
      <span className="hwKicker">Dúvidas</span>
      <h2 id="hw-faq-title">Perguntas de quem está pensando em começar</h2>
      <div>{faqs.map(([q,a]) => (
        <details key={q}><summary>{q}<ChevronDown size={18}/></summary><p>{a}</p></details>))}
      </div>
      <a className="hwTextLink" href={WA_PRICE} target="_blank" rel="noopener noreferrer">Perguntar o valor para o meu caso <ArrowRight size={16}/></a>
    </section>

    <section className="hwFinal" id="contato">
      <span className="hwKicker">Sem compromisso</span>
      <h2>Quer ver funcionando no seu número?</h2>
      <p>Em 2 minutos eu te mostro, com os produtos e preços do seu negócio.</p>
      <a className="hwPrimary hwBig" href={WA_MAIN} target="_blank" rel="noopener noreferrer"><MessageCircle size={20}/> Ver funcionando no meu número</a>
      <a className="hwPhoneNumber" href={WA_MAIN} target="_blank" rel="noopener noreferrer"><Phone size={16}/> (61) 98124-0476</a>
    </section>

    <section className="hwSection hwSecondaryFront" aria-labelledby="hw-more-title">
      <span className="hwKicker">Também fazemos</span>
      <h2 id="hw-more-title">Sites e sistemas sob medida</h2>
      <p className="hwLead">Quando seu negócio precisar de site, sistema ou uma solução feita para a sua rotina, a Wuniflow também constrói.</p>
      <div className="hwProjects">{projects.map(p => (
        <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer">
          <img src={p.image} alt={`Projeto ${p.name}`} loading="lazy" />
          <span>{p.tag}</span><h3>{p.name}</h3><p>{p.text}</p>
        </a>))}
      </div>
      <a className="hwTextLink" href="/sites">Ver criação de sites <ArrowRight size={16}/></a>
    </section>

    <a className="hwFloat" href={WA_MAIN} target="_blank" rel="noopener noreferrer" aria-label="Chamar a Wuniflow no WhatsApp"><MessageCircle size={26}/><span>Ver funcionando</span></a>
  </>);
}

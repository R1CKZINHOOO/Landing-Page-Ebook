
import React, { useState, useEffect, useRef } from 'react';
import { 
  TrendingUp, 
  ShieldCheck, 
  Star, 
  ArrowRight, 
  ChevronDown, 
  Zap, 
  Coins, 
  LayoutList, 
  Target, 
  Lock, 
  Wallet,
  ArrowUpRight,
  Bot,
  Coffee,
  Pizza,
  Tv,
  Car
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { MODULES, BENEFITS, FAQ_ITEMS, TESTIMONIALS } from './constants';

const App: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const [simulationResult, setSimulationResult] = useState<string | null>(null);
  const [loadingSim, setLoadingSim] = useState(false);
  
  // Estados do Simulador
  const [selectedExpense, setSelectedExpense] = useState('Assinaturas');
  const [expenseValue, setExpenseValue] = useState('150');

  const expenseCategories = [
    { name: 'Assinaturas', icon: <Tv className="w-4 h-4" />, defaultValue: '120', label: 'Streaming/Apps' },
    { name: 'Lanches', icon: <Pizza className="w-4 h-4" />, defaultValue: '400', label: 'iFood/Lanches' },
    { name: 'Transporte', icon: <Car className="w-4 h-4" />, defaultValue: '300', label: 'Uber/99' },
    { name: 'Cafezinho', icon: <Coffee className="w-4 h-4" />, defaultValue: '100', label: 'Cafezinho diário' },
  ];

  useEffect(() => {
    setMounted(true);
  }, []);

  const runSimulation = async () => {
    setLoadingSim(true);
    setSimulationResult(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Como especialista em finanças pessoais, o usuário gasta mensalmente R$ ${expenseValue} com "${selectedExpense}". 
        Dê dicas práticas e motivadoras em 2 parágrafos curtos de como reduzir esse gasto em 20% e quanto esse valor economizado renderia em 1 ano investido a 12% ao ano.`,
      });
      setSimulationResult(response.text || "Não foi possível gerar a simulação no momento.");
    } catch (error) {
      setSimulationResult("Houve um erro na conexão. Tente novamente.");
    } finally {
      setLoadingSim(false);
    }
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const scrollToOffer = () => {
    const offerElement = document.getElementById('offer');
    if (offerElement) {
      offerElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!mounted) return null;

  const EbookMockup = ({ className = "" }: { className?: string }) => {
    const driveImageUrl = "https://lh3.googleusercontent.com/d/1UtitEPCnCD6ik8T5MX8PPidrzkIKDZKw";
    return (
      <div className={`relative ${className}`}>
        <div className="absolute inset-0 bg-[#4f772d]/20 blur-[100px] rounded-full"></div>
        <img 
          src={driveImageUrl} 
          alt="Ebook Mockup" 
          className="relative z-10 w-full h-auto drop-shadow-2xl" 
        />
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#050d05] text-[#90a955] selection:bg-[#4f772d] selection:text-white">
      <div className="grain-overlay"></div>

      {/* Header */}
      <nav className="fixed top-0 w-full z-50 bg-[#050d05]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-[#4f772d] p-1.5 rounded-lg">
              <Coins className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-extrabold text-white tracking-tighter uppercase italic">
              LIBERDADE<span className="text-[#4f772d]">FINANCEIRA</span>
            </span>
          </div>
          <button 
            onClick={scrollToOffer}
            className="bg-[#4f772d] hover:bg-[#90a955] text-white px-6 py-2 rounded-full text-xs font-bold transition-all uppercase tracking-widest"
          >
            Acessar Agora
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-40 pb-24 px-6 relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#90a955] text-[10px] font-bold mb-6 uppercase tracking-widest">
              <Zap className="w-3 h-3 text-[#4f772d]" /> Método Validado 2026
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6 uppercase italic">
              SAIA DO APERTO E <br/>
              <span className="text-gradient">CONQUISTE A LIBERDADE.</span>
            </h1>
            <p className="text-lg text-[#90a955]/80 mb-10 max-w-xl leading-relaxed">
              O guia prático para quem deseja organizar as contas, eliminar dívidas e começar a investir, mesmo ganhando pouco.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={scrollToOffer}
                className="group bg-[#4f772d] hover:bg-[#3d5d23] text-white px-8 py-4 rounded-xl text-lg font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#4f772d]/20"
              >
                QUERO MEU EBOOK <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <div className="flex items-center gap-3 px-2">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} className="w-8 h-8 rounded-full border-2 border-[#050d05]" />
                  ))}
                </div>
                <span className="text-[11px] font-bold text-white/40 uppercase tracking-widest">
                  +12k Alunos Satisfeitos
                </span>
              </div>
            </div>
          </div>
          <EbookMockup className="max-w-[400px] mx-auto lg:ml-auto" />
        </div>
      </section>

      {/* IA Simulator - ATUALIZADO */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-8 text-[#4f772d]">
              <Bot className="w-6 h-6" />
              <span className="text-xs font-bold uppercase tracking-widest">Simulador de Economia Inteligente</span>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 uppercase italic tracking-tight">O que você quer economizar?</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {expenseCategories.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => {
                    setSelectedExpense(cat.name);
                    setExpenseValue(cat.defaultValue);
                  }}
                  className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all gap-2 ${
                    selectedExpense === cat.name 
                    ? 'bg-[#4f772d] border-[#4f772d] text-white shadow-lg shadow-[#4f772d]/30' 
                    : 'bg-white/5 border-white/10 text-[#90a955] hover:bg-white/10'
                  }`}
                >
                  {cat.icon}
                  <span className="text-[10px] font-black uppercase tracking-widest">{cat.label}</span>
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="relative flex-1">
                <label className="block text-[10px] uppercase font-black mb-2 tracking-widest text-[#4f772d]">Valor estimado por mês</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4f772d] font-bold">R$</span>
                  <input 
                    type="number" 
                    value={expenseValue}
                    onChange={(e) => setExpenseValue(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white font-bold focus:outline-none focus:border-[#4f772d] transition-colors"
                  />
                </div>
              </div>
              <button 
                onClick={runSimulation}
                disabled={loadingSim}
                className="self-end bg-white text-black hover:bg-[#90a955] px-10 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 disabled:opacity-50 h-[58px]"
              >
                {loadingSim ? 'Calculando...' : 'Analisar com IA'}
              </button>
            </div>

            {simulationResult && (
              <div className="bg-[#4f772d]/10 border border-[#4f772d]/20 rounded-2xl p-6 text-white animate-in fade-in slide-in-from-top-4">
                <div className="flex items-start gap-3">
                  <Zap className="w-5 h-5 text-[#4f772d] shrink-0 mt-1" />
                  <p className="text-sm leading-relaxed italic">{simulationResult}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="py-20 px-6 bg-black/20">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {BENEFITS.map((b, i) => (
            <div key={i} className="p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
              <div className="w-12 h-12 bg-[#4f772d]/20 rounded-lg flex items-center justify-center text-[#4f772d] mb-6">
                {b.icon === 'LayoutList' && <LayoutList className="w-6 h-6" />}
                {b.icon === 'Coins' && <Coins className="w-6 h-6" />}
                {b.icon === 'TrendingUp' && <TrendingUp className="w-6 h-6" />}
                {b.icon === 'Zap' && <Zap className="w-6 h-6" />}
              </div>
              <h3 className="text-white font-bold text-lg mb-2 uppercase tracking-tighter italic">{b.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Módulos */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-center mb-16 text-white uppercase italic tracking-tight">
            O QUE VOCÊ VAI <span className="text-[#4f772d]">DOMINAR</span>
          </h2>
          <div className="space-y-6">
            {MODULES.map((m, i) => (
              <div key={i} className="group p-6 rounded-2xl border border-white/5 hover:border-[#4f772d]/30 transition-all flex gap-6">
                <div className="text-4xl font-black text-[#4f772d]/20 italic group-hover:text-[#4f772d] transition-colors">0{m.number}</div>
                <div>
                  <h3 className="text-white font-bold text-xl mb-2 uppercase italic">{m.title}</h3>
                  <p className="text-[#90a955]/60 text-sm leading-relaxed">{m.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-24 px-6 bg-white/[0.01]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-16 text-white uppercase italic">RESULTADOS REAIS</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="p-8 rounded-3xl bg-black/40 border border-white/5 relative">
                <div className="flex gap-1 mb-4 text-[#4f772d]">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-white text-lg font-medium italic mb-8 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#4f772d] flex items-center justify-center text-white font-black">{t.name.charAt(0)}</div>
                  <span className="text-white font-bold text-sm uppercase italic">{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO DE OFERTA - ORIGINAL DE CONVERSÃO MANTIDA */}
      <section id="offer" className="py-32 px-6 relative">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4 uppercase italic">SUA TRANSFORMAÇÃO COMEÇA AQUI</h2>
            <p className="text-[#90a955]/60 uppercase tracking-widest text-xs font-bold">Aproveite a oferta de lançamento</p>
          </div>

          <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-[0_40px_100px_rgba(79,119,45,0.2)] grid lg:grid-cols-2">
            <div className="bg-[#f4f7f4] p-12 flex items-center justify-center">
              <EbookMockup className="max-w-[320px]" />
            </div>
            <div className="p-12 flex flex-col justify-center bg-white text-zinc-900">
              <div className="inline-flex items-center gap-2 text-[#4f772d] font-bold text-xs uppercase tracking-widest mb-8">
                <Zap className="w-4 h-4" /> Acesso imediato no e-mail
              </div>
              
              <div className="mb-10">
                <span className="text-zinc-400 font-bold text-lg line-through block mb-1">De R$ 97,00</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-zinc-500 text-2xl font-bold italic uppercase">Por apenas</span>
                  <span className="text-5xl md:text-7xl font-black text-[#4f772d] tracking-tighter">R$ 19,90</span>
                </div>
                <p className="text-zinc-400 text-xs font-bold uppercase mt-2">Pagamento único, sem mensalidades.</p>
              </div>

              <div className="space-y-6">
                <button className="w-full bg-[#00c853] hover:bg-[#00a846] text-white py-6 rounded-2xl text-xl font-black transition-all shadow-xl shadow-[#00c853]/20 uppercase tracking-tight">
                  SIM! QUERO MEU EBOOK AGORA
                </button>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4 text-[#4f772d]" /> 7 Dias de Garantia
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                    <Lock className="w-4 h-4 text-[#4f772d]" /> Compra Segura
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-16 text-white uppercase italic">DÚVIDAS FREQUENTES</h2>
          <div className="space-y-4">
            {FAQ_ITEMS.map((item, i) => (
              <div key={i} className="border-b border-white/5">
                <button 
                  onClick={() => toggleFaq(i)}
                  className="w-full py-6 text-left flex justify-between items-center group"
                >
                  <span className="text-base font-bold text-white group-hover:text-[#90a955] transition-colors">{item.question}</span>
                  <ChevronDown className={`w-4 h-4 text-[#4f772d] transition-transform duration-500 ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="pb-6 text-[#90a955]/60 text-sm leading-relaxed animate-in fade-in slide-in-from-top-2">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 bg-black text-center border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center items-center gap-3 mb-8">
            <Coins className="w-6 h-6 text-[#4f772d]" />
            <span className="text-sm font-extrabold text-white tracking-tighter uppercase italic">LIBERDADE FINANCEIRA</span>
          </div>
          <p className="text-[9px] text-[#90a955]/20 mb-8 uppercase font-bold tracking-[0.4em] italic leading-loose">
            Copyright © 2026 • Todos os Direitos Reservados <br/>
            Este site não faz parte do Facebook ou Google.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;

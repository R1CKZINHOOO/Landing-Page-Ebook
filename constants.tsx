
import { Module, Benefit, FAQItem, Testimonial } from './types';

export const MODULES: Module[] = [
  {
    number: 1,
    title: "Mapeamento e Organização",
    description: "Aprenda a organizar suas finanças do absoluto zero, identificando cada centavo que entra e sai."
  },
  {
    number: 2,
    title: "Geração de Renda Extra",
    description: "Estratégias validadas para criar novas fontes de receita usando apenas seu tempo livre e internet."
  },
  {
    number: 3,
    title: "Eliminação de Gastos",
    description: "Como identificar ralos de dinheiro e cortar despesas desnecessárias sem perder sua qualidade de vida."
  },
  {
    number: 4,
    title: "Mentalidade Investidora",
    description: "Como sair da poupança e começar a investir em ativos que geram juros compostos a seu favor."
  }
];

export const BENEFITS: Benefit[] = [
  { title: "Organize suas finanças com clareza", icon: "LayoutList" },
  { title: "Gere renda extra começando do zero", icon: "Coins" },
  { title: "Estratégias reais para o mundo atual", icon: "TrendingUp" },
  { title: "Acesso imediato e vitalício", icon: "Zap" }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "O método funciona para quem ganha pouco?",
    answer: "Sim! O foco principal é justamente a organização e a criação de renda extra para quem sente que o dinheiro não sobra no fim do mês."
  },
  {
    question: "O ebook é digital?",
    answer: "Sim, é um livro digital (PDF) de alta qualidade que você pode ler no celular, tablet ou computador."
  },
  {
    question: "Como recebo o acesso ao conteúdo?",
    answer: "Imediatamente após a confirmação do pagamento, você receberá um e-mail com o link para download do seu material e poderá começar a leitura na mesma hora."
  },
  {
    question: "É seguro comprar?",
    answer: "Totalmente. Utilizamos as plataformas de pagamento mais seguras do Brasil com criptografia de ponta."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Ana Paula Mendes",
    rating: 5,
    text: "Em 30 dias consegui organizar minhas contas e já fiz minha primeira venda de renda extra. O conteúdo é direto ao ponto!"
  },
  {
    name: "Lucas Ferreira",
    rating: 5,
    text: "As estratégias de renda extra mudaram meu jogo. Consegui fazer meus primeiros R$ 500,00 extras logo na primeira semana seguindo o passo a passo."
  }
];

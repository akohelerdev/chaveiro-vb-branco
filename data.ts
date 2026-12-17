
import { Key, Car, Wrench, Shield, Home, Clock, MapPin, Star } from 'lucide-react';
import { ServiceItem, Testimonial, Stat, FaqItem } from './types';

export function getOptimizedImageUrl(url: string, width: number, quality: number = 75): string {
  if (!url) return url;
  if (!url.includes("ik.imagekit.io")) return url;
  
  try {
    const urlObj = new URL(url);
    const params = new URLSearchParams(urlObj.search);
    
    // Set auto format, custom width and custom quality
    params.set('tr', `w-${width},f-auto,q-${quality}`);
    
    urlObj.search = params.toString();
    return urlObj.toString();
  } catch (e) {
    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}tr=w-${width},f-auto,q-${quality}`;
  }
}

const ikOptimize = "tr=f-auto,q-80";

const baseLogoUrl = "https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/Chaveiro%20VB/VB%20Branco.png";
const optimizedLogo = `${baseLogoUrl}?tr=w-200,f-auto,q-80`;

export const ROUTES = {
  HOME: '/',
  AUTOMOTIVO: '/automotivo',
  CHAVES_CODIFICADAS: '/chaves-codificadas',
  CHAVES_CANIVETE: '/chaves-canivete',
  CHAVES_PRESENCIAL: '/chaves-presencial',
  FECHADURAS: '/fechaduras',
  ABERTURA_VEICULOS: '/abertura-de-veiculos',
} as const;

export function navigateTo(path: string) {
  if (typeof window === 'undefined') return;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (window.location.pathname !== normalized) {
    window.history.pushState({}, '', normalized);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export const COMPANY_INFO = {
  name: "Chaveiro VB",
  city: "São Paulo Capital",
  whatsapp: "5511978218951",
  phone: "(11) 97821-8951",
  address: "Atendimento 24h em toda a Capital de São Paulo - SP",
  addressLink: "https://www.google.com/maps?q=Sao+Paulo+-+SP",
  instagram: "https://www.instagram.com/vb_chaveiro?igsh=eHp3NjlmamhwNmE4",
  whatsappMessage: "Olá, preciso de atendimento de chaveiro. Pode me ajudar?",
  logo: optimizedLogo
};

export const SERVICES: ServiceItem[] = [
  {
    id: 1,
    title: "Abertura de Portas",
    items: ["Portas residenciais", "Portas emperradas", "Sem danos à estrutura"],
    image: `https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Screenshot_6_ixehlt.jpg?updatedAt=1766057747058&${ikOptimize}`,
    icon: Home,
    whatsappMessage: "Olá, estou precisando de um serviço de Abertura de Portas residenciais."
  },
  {
    id: 2,
    title: "Chaveiro Automotivo",
    items: ["Abertura de veículos", "Chaves codificadas", "Chave Canivete", "Chave Presencial"],
    image: `https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Screenshot_2_zz03m8.jpg?updatedAt=1766057747297&${ikOptimize}`,
    icon: Car,
    whatsappMessage: "Olá, preciso de um Chaveiro Automotivo (abertura ou chave codificada)."
  },
  {
    id: 7,
    title: "Abertura de Veículos",
    items: ["Pessoa trancada para fora", "Chave esquecida dentro", "Abertura emergencial 24h"],
    image: `https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/trancado%20para%20fora%201.jpg?updatedAt=1787141353377&${ikOptimize}`,
    icon: Car,
    whatsappMessage: "Olá, preciso de um serviço de Abertura de Veículos urgente."
  },
  {
    id: 3,
    title: "Cópia de Chaves",
    items: ["Comuns e codificadas", "Chaveiro móvel", "Precisão técnica"],
    image: `https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Qualquer-um-pode-fazer-uma-c%C3%B3pia-de-chave-automotiva-1_qd9eat.jpg?updatedAt=1766057746963&${ikOptimize}`,
    icon: Key,
    whatsappMessage: "Olá, gostaria de um orçamento para Cópia de Chaves."
  },
  {
    id: 4,
    title: "Instalação de fechaduras",
    items: ["Cilindros", "Fechaduras inteligentes", "Manutenção completa"],
    image: `https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/Chaveiro%20VB/WhatsApp%20Image%202026-06-21%20at%2011.00.36%20(2).jpeg?${ikOptimize}`,
    images: [
      `https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/Chaveiro%20VB/WhatsApp%20Image%202026-06-21%20at%2011.00.36%20(2).jpeg?${ikOptimize}`,
      `https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/Chaveiro%20VB/WhatsApp%20Image%202026-06-21%20at%2011.00.36%20(1).jpeg?${ikOptimize}`,
      `https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/Chaveiro%20VB/WhatsApp%20Image%202026-06-21%20at%2011.00.36.jpeg?${ikOptimize}`,
      `https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/Chaveiro%20VB/WhatsApp%20Image%202026-06-21%20at%2011.00.35.jpeg?${ikOptimize}`
    ],
    icon: Wrench,
    whatsappMessage: "Olá, preciso realizar uma Troca ou Manutenção de Fechadura."
  },
  {
    id: 5,
    title: "Condomínios e Empresas",
    items: ["Chave mestra", "Controle de acesso", "Sistemas avançados"],
    image: `https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Screenshot_4_pxggz7.jpg?updatedAt=1766057747000&${ikOptimize}`,
    icon: Shield,
    whatsappMessage: "Olá, gostaria de saber mais sobre serviços para Condomínios e Empresas."
  },
  {
    id: 6,
    title: "Atendimento Emergencial",
    items: ["Prioridade total", "Chaveiros Especialistas", "Resposta rápida"],
    image: `https://ik.imagekit.io/o1v8cg3qj/Chaveiros/IMG-20251101-WA0022_kbiitb.jpg?updatedAt=1766057747379&${ikOptimize}`,
    icon: Clock,
    whatsappMessage: "URGENTE: Preciso de um atendimento emergencial de chaveiro agora!"
  }
];

export const GALLERY_IMAGES = [
  "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/IMG-20251101-WA0071_jp9vxa.jpg",
  "https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/Chaveiro%20VB/WhatsApp%20Image%202026-06-21%20at%2011.00.36%20(2).jpeg",
  "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/Screenshot_2_ufkl7f.jpg",
  "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/IMG-20251101-WA0044_pfxq9q.jpg",
  "https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/Chaveiro%20VB/WhatsApp%20Image%202026-06-21%20at%2011.00.36%20(1).jpeg",
  "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/Screenshot_2_zz03m8.jpg",
  "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/IMG-20251101-WA0043_vxrkzg.jpg",
  "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/IMG-20251101-WA0023_oviq9i.jpg",
  "https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/Chaveiro%20VB/WhatsApp%20Image%202026-06-21%20at%2011.00.36.jpeg",
  "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/IMG-20251101-WA0121_mbc44s.jpg",
  "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/Screenshot_1_fkmxan.jpg",
  "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/IMG-20251101-WA0013_ad65sq.jpg",
  "https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/Chaveiro%20VB/WhatsApp%20Image%202026-06-21%20at%2011.00.35.jpeg",
  "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/asd_va6gq8.jpg",
  "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/Screenshot_3_gbok5k.jpg",
  "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/IMG-20251101-WA0105_fxxggk.jpg",
  "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/IMG-20251101-WA0084_njes5y.jpg",
  "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/sdf_jtpvty.jpg",
  "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/Screenshot_1_zefstc.jpg",
  "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/Screenshot_3_cffhih.jpg"
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Eduardo Vasconcelos", location: "Jardins", text: "Atendimento impecável! Abriram a porta do meu apartamento de madrugada sem causar nenhum dano na fechadura. Técnico educado e valor super justo.", rating: 5, image: "" },
  { id: 2, name: "Renata Albuquerque", location: "Brooklin", text: "Precisei de uma chave reserva codificada para o meu carro e ficou perfeita. Trabalho cuidadoso, tudo testado na minha frente antes de concluir.", rating: 5, image: "" },
  { id: 3, name: "Henrique Tavares", location: "Perdizes", text: "Profissionais muito confiáveis. Fizeram a troca das fechaduras do meu escritório com capricho e ótimo acabamento. Recomendo de olhos fechados!", rating: 5, image: "" },
  { id: 4, name: "Camila Nogueira", location: "Moema", text: "Tranquei a chave dentro do porta-malas no estacionamento do mercado. O atendimento móvel chegou com as ferramentas certas e abriu sem nenhum arranhão.", rating: 5, image: "" },
  { id: 5, name: "Rodrigo Peixoto", location: "Vila Olímpia", text: "Excelente experiência! Confeccionaram minha chave canivete com acabamento igual ao original de fábrica. Valeu muito a pena.", rating: 5, image: "" },
  { id: 6, name: "Juliana Azevedo", location: "Aclimação", text: "Equipe honesta e transparente no orçamento desde o primeiro contato no WhatsApp. Resolveram minha emergência sem complicação.", rating: 5, image: "" },
  { id: 7, name: "Vinícius Barreto", location: "Anália Franco", text: "Perdi a chave presencial do meu carro e achei que teria que usar guincho até a concessionária. A equipe resolveu tudo com equipamentos de alta precisão.", rating: 5, image: "" },
  { id: 8, name: "Beatriz Lemos", location: "Santana", text: "Já chamei o Chaveiro VB duas vezes para serviços residenciais e automotivos. Sempre muito atenciosos, organizados e eficientes.", rating: 5, image: "" }
];

export const STATS: Stat[] = [
  { id: 1, value: "Centenas", label: "de Clientes Atendidos", icon: Key },
  { id: 2, value: "10+", label: "Anos de Experiência", icon: Shield },
  { id: 3, value: "5.0", label: "Avaliação Média", icon: Star },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Quebrei a chave, consigo atendimento agora?",
    answer: "Sim — nossos equipamentos são de última geração, proporcionando rapidez e qualidade no serviço imediato."
  },
  {
    question: "Vai danificar a porta?",
    answer: "Utilizamos ferramentas de precisão para realizar uma abertura limpa, sem riscos ou danos à estrutura."
  },
  {
    question: "Vocês atendem perto de mim?",
    answer: "Atendimento ágil — atendemos em toda a Capital de São Paulo (SP), chegando rapidamente onde você estiver."
  },
  {
    question: "Abertura de carros também?",
    answer: "Sim, veículos nacionais e importados com equipamentos especializados e abertura técnica."
  }
];

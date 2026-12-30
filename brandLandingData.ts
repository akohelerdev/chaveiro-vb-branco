import { GALLERY_IMAGES } from './data';
import { Testimonial } from './types';

export interface BrandServiceCard {
  title: string;
  description: string;
  highlights: string[];
}

export interface BrandFaqItem {
  question: string;
  answer: string;
}

export interface BrandLandingConfig {
  id: string;
  slug: string;
  path: string;
  name: string;
  badge: string;
  heroTitle: string;
  heroSubtitle: string;
  technicalHighlight: string;
  models: string[];
  whatsappMessage: string;
  seoTitlePrefix: string;
  seoDescription: string;
  images: string[];
  videos: { src: string; poster?: string; title: string }[];
  testimonials: Testimonial[];
  services: BrandServiceCard[];
  faqs: BrandFaqItem[];
}

export const BRAND_LANDING_PAGES: BrandLandingConfig[] = [
  {
    id: 'porsche',
    slug: 'chaveiro-porsche',
    path: '/chaveiro-porsche',
    name: 'Porsche',
    badge: 'CHAVEIRO ESPECIALIZADO EM PORSCHE',
    heroTitle: 'CHAVEIRO AUTOMOTIVO PORSCHE',
    heroSubtitle:
      'Atendimento móvel para abertura de carro Porsche sem danos, além de codificação e programação de chave presencial, confecção em caso de perda total e cópia de chave reserva com equipamentos de alta precisão.',
    technicalHighlight: 'Atendimento especializado em veículos Porsche e chaves presenciais com acabamento de padrão original.',
    models: ['911', 'Macan', 'Cayenne', 'Panamera', 'Taycan', 'Boxster', 'Cayman'],
    whatsappMessage:
      'Olá! Preciso de um chaveiro automotivo especializado em Porsche. Pode me ajudar? (Chaveiro VB)',
    seoTitlePrefix: 'Chaveiro Automotivo Porsche 24h | Abertura e Codificação de Chave',
    seoDescription:
      'Chaveiro especializado em Porsche: atendimento móvel para abertura de Porsche trancado sem danos, codificação e programação de chave Porsche, perda total sem a original e chave reserva.',
    images: [
      '/marcas/porsche/img-20251101-wa0006.jpg',
      '/marcas/porsche/img-20251101-wa0014.jpg',
      '/marcas/porsche/img-20251101-wa0019.jpg',
      '/marcas/porsche/img-20251101-wa0020.jpg',
      '/marcas/porsche/img-20251101-wa0120.jpg',
      '/marcas/porsche/img-20251101-wa0121.jpg',
      ...GALLERY_IMAGES
    ],
    videos: [],
    testimonials: [
      {
        id: 1,
        name: 'Gilberto Bittencourt',
        location: 'Santana - SP',
        text: 'Tranquei a chave dentro do meu 911 no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Gilberto! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Benedito Ribeiro',
        location: 'Vila Olímpia - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu Macan. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Benedito! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Emerson Duarte',
        location: 'Alto de Pinheiros - SP',
        text: 'Perdi a única chave do meu Cayenne e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Emerson! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Sérgio Quaresma',
        location: 'Lapa - SP',
        text: 'Meu Panamera parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Sérgio! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Adriano Domingues',
        location: 'Bela Vista - SP',
        text: 'Fiz a cópia da chave reserva do meu Porsche Taycan com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Adriano! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Xavier Amaral',
        location: 'Itaim Bibi - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu Boxster tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Xavier! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Ricardo Queiroz',
        location: 'Morumbi - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem Porsche. Fizeram a programação da chave do meu Cayman sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Ricardo! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Ivan Franco',
        location: 'Perdizes - SP',
        text: 'A chave do meu 911 quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Ivan! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Orlando Henriques',
        location: 'Higienópolis - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu Macan. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Orlando! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Fabiano Aguiar',
        location: 'Paraíso - SP',
        text: 'Salvei o contato! Abriram meu Porsche Cayenne sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Fabiano! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    services: [
      {
        title: 'Abertura de Carro Porsche Sem Danos',
        description:
          'Precisa abrir Porsche trancado ou destravar Porsche com a chave dentro? Nossa unidade móvel realiza abertura de veículo Porsche com ferramentas de precisão, sem riscar pintura ou danificar borrachas.',
        highlights: ['Atendimento móvel para abertura', 'Destravamento técnico sem riscos', 'Plantão emergencial 24h']
      },
      {
        title: 'Codificação e Programação de Chave Porsche',
        description:
          'Serviço completo para codificar chave Porsche e programar chave Porsche presencial com equipamentos de última geração e teste completo no veículo.',
        highlights: ['Equipamentos de alta precisão', 'Chave presencial e telecomando', 'Sem necessidade de guincho']
      },
      {
        title: 'Todas as Chaves Perdidas Porsche',
        description:
          'Chave Porsche perdida? Se você perdeu a chave do Porsche, fazemos chave Porsche sem a original com procedimento seguro, desativando chaves perdidas do sistema.',
        highlights: ['Confeccionar chave Porsche do zero', 'Bloqueio de chave extraviada', 'Segurança total para o veículo']
      },
      {
        title: 'Fazer Chave Reserva e Duplicar Chave Porsche',
        description:
          'Evite emergências fazendo cópia de chave codificada Porsche. Duplicamos sua chave com acabamento premium, corte preciso da lâmina de emergência e garantia.',
        highlights: ['Cópia de chave codificada Porsche', 'Corte pantográfico de precisão', 'Garantia de funcionamento']
      }
    ],
    faqs: [
      {
        question: 'Vocês fazem chave Porsche sem a original em caso de perda total?',
        answer:
          'Sim. Em casos de todas as chaves perdidas Porsche, realizamos todo o procedimento técnico para confeccionar chave Porsche do zero, programar a nova chave e invalidar a chave perdida.'
      },
      {
        question: 'É seguro contratar abertura de veículo Porsche trancado?',
        answer:
          'Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir Porsche trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas.'
      },
      {
        question: 'Quais modelos Porsche vocês atendem para codificação e chave reserva?',
        answer:
          'Atendemos os principais modelos da linha: Porsche 911, Macan, Cayenne, Panamera, Taycan, Boxster e Cayman, tanto para abertura móvel quanto para duplicar chave Porsche e programar chave presencial.'
      },
      {
        question: 'Preciso levar o Porsche de guincho até uma concessionária?',
        answer:
          'Não. Nosso chaveiro automotivo para Porsche avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico sem você depender de guincho para a concessionária.'
      },
      {
        question: 'Como funciona o atendimento para fazer chave codificada Porsche?',
        answer:
          'Para a abertura do carro vamos até você com atendimento móvel. Para codificação ou confecção em perda total, avaliamos ano e modelo pelo WhatsApp e orientamos todo o processo com total transparência e garantia.'
      },
      {
        question: 'Vocês são concessionária oficial da Porsche?',
        answer:
          'Não. Somos um chaveiro automotivo independente especializado em veículos importados e marcas premium, oferecendo atendimento dedicado e ótimo custo-benefício.'
      }
    ]
  },
  {
    id: 'bmw',
    slug: 'chaveiro-bmw',
    path: '/chaveiro-bmw',
    name: 'BMW',
    badge: 'CHAVEIRO ESPECIALIZADO EM BMW',
    heroTitle: 'CHAVEIRO AUTOMOTIVO BMW',
    heroSubtitle:
      'Atendimento móvel para abertura de carro BMW sem danos, além de codificação e programação de chave presencial, confecção de chave BMW sem a original e duplicação de chave reserva com equipamentos especializados.',
    technicalHighlight: 'Especialistas em veículos BMW com programação eletrônica dedicada e chaves presenciais.',
    models: ['320i', 'X1', 'X3', 'X5', 'X6', 'M3', 'Série 3', 'Z4'],
    whatsappMessage:
      'Olá! Preciso de um chaveiro automotivo especializado em BMW. Pode me ajudar? (Chaveiro VB)',
    seoTitlePrefix: 'Chaveiro Automotivo BMW 24h | Abertura e Codificação de Chave',
    seoDescription:
      'Chaveiro especializado em BMW: atendimento móvel para abertura de BMW trancada sem danos, codificação e programação de chave BMW, chave perdida e chave reserva.',
    images: [
      '/marcas/bmw/whatsapp-image-2026-12-28-at-16.03.13.jpeg',
      '/marcas/bmw/whatsapp-image-2026-12-28-at-16.03.14-1-.jpeg',
      '/marcas/bmw/whatsapp-image-2026-12-28-at-16.03.14.jpeg',
      '/marcas/bmw/whatsapp-image-2026-12-28-at-16.03.34-2-.jpeg',
      '/marcas/bmw/chaveiro_automotivo_10_.jpg',
      '/marcas/bmw/chaveiro_proximo_3_.jpg',
      '/marcas/bmw/img-20251101-wa0023.jpg',
      '/marcas/bmw/img-20251101-wa0027.jpg',
      '/marcas/bmw/img-20251101-wa0056.jpg',
      '/marcas/bmw/img-20251101-wa0110.jpg',
      '/marcas/bmw/img-20251101-wa0111.jpg',
      '/marcas/bmw/img-20251101-wa0112.jpg',
      '/marcas/bmw/img-20251101-wa0119.jpg',
      '/marcas/bmw/screenshot_1.png',
      '/marcas/bmw/whatsapp_image_2026-07-13_at_10.41.55.jpeg'
    ],
    videos: [],
    testimonials: [
      {
        id: 1,
        name: 'Eudes Cavalcanti',
        location: 'Paraíso - SP',
        text: 'Tranquei a chave dentro do meu 320i no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Eudes! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Kleber Santana',
        location: 'Anália Franco - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu X1. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Kleber! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Bento Nogueira',
        location: 'Jardins - SP',
        text: 'Perdi a única chave do meu X3 e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Bento! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Luan Oliveira',
        location: 'Pinheiros - SP',
        text: 'Meu X5 parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Luan! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Túlio Lemos',
        location: 'Tatuapé - SP',
        text: 'Fiz a cópia da chave reserva do meu BMW X6 com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Túlio! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Bento Leite',
        location: 'Brooklin - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu M3 tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Bento! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Augusto Campos',
        location: 'Campo Belo - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem BMW. Fizeram a programação da chave do meu Série 3 sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Augusto! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Kleber Ribeiro',
        location: 'Aclimação - SP',
        text: 'A chave do meu Z4 quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Kleber! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Fábio Henriques',
        location: 'Saúde - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu 320i. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Fábio! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Gerson Tavares',
        location: 'Moema - SP',
        text: 'Salvei o contato! Abriram meu BMW X1 sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Gerson! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    services: [
      {
        title: 'Abertura de Carro BMW Sem Danos',
        description:
          'Precisa abrir BMW trancada ou destravar BMW com a chave no porta-malas? Nossa unidade móvel realiza abertura de veículo BMW técnica e sem nenhum risco à lataria ou fechadura.',
        highlights: ['Atendimento móvel para abertura', 'Sem danificar travas ou pintura', 'Plantão emergencial 24h']
      },
      {
        title: 'Codificação e Programação de Chave BMW',
        description:
          'Serviço especializado para codificar chave BMW e programar chave BMW com equipamentos de alta precisão e ativação completa das funções presenciais.',
        highlights: ['Equipamentos dedicados BMW', 'Chave presencial e telecomando', 'Teste completo na entrega']
      },
      {
        title: 'Todas as Chaves Perdidas BMW',
        description:
          'Chave BMW perdida? Se você perdeu a chave da BMW, confeccionamos chave BMW sem a original com procedimento seguro e bloqueamos a chave extraviada no sistema.',
        highlights: ['Fazer chave BMW sem a original', 'Bloqueio da chave perdida', 'Sem custo de guincho']
      },
      {
        title: 'Fazer Chave Reserva e Duplicar Chave BMW',
        description:
          'Faça sua cópia de chave codificada BMW com tranquilidade e segurança. Duplicamos chaves presenciais e lâminas de emergência com garantia total.',
        highlights: ['Cópia de chave codificada BMW', 'Programação segura e testada', 'Garantia de funcionamento']
      }
    ],
    faqs: [
      {
        question: 'Vocês fazem chave BMW sem a original quando perdi a chave da BMW?',
        answer:
          'Sim. Realizamos o atendimento de todas as chaves perdidas BMW com procedimento técnico seguro, confecção da lâmina e programação de uma nova chave funcional.'
      },
      {
        question: 'Quais modelos BMW são atendidos pelo chaveiro automotivo?',
        answer:
          'Atendemos BMW 320i, X1, X3, X5, X6, M3, Série 3, Z4 e diversos outros modelos da linha, tanto para abertura móvel de carro BMW quanto para codificação e chave reserva.'
      },
      {
        question: 'A abertura de BMW trancada danifica o vidro ou o alarme?',
        answer:
          'Não. O procedimento móvel para destravar BMW é totalmente técnico e não invasivo, preservando pintura, borrachas, vidros e o sistema eletrônico original.'
      },
      {
        question: 'Como funciona para duplicar chave BMW ou fazer chave reserva?',
        answer:
          'Analisamos o modelo e o ano da sua BMW pelo WhatsApp e orientamos todo o processo técnico, sempre com orçamento transparente e garantia.'
      },
      {
        question: 'Posso solicitar orçamento pelo WhatsApp antes de fechar o serviço?',
        answer:
          'Sim. Basta enviar o modelo e o ano da sua BMW no WhatsApp para receber a orientação completa e o orçamento transparente.'
      },
      {
        question: 'Vocês são concessionária oficial da BMW?',
        answer:
          'Não. Somos um chaveiro automotivo independente especializado em veículos BMW e importados.'
      }
    ]
  },
  {
    id: 'mercedes-benz',
    slug: 'chaveiro-mercedes-benz',
    path: '/chaveiro-mercedes-benz',
    name: 'Mercedes-Benz',
    badge: 'CHAVEIRO ESPECIALIZADO EM MERCEDES-BENZ',
    heroTitle: 'CHAVEIRO AUTOMOTIVO MERCEDES-BENZ',
    heroSubtitle:
      'Atendimento móvel para abertura de carro Mercedes sem danos, além de codificação e programação de chave presencial, confecção em caso de perda total e duplicação de chave reserva com tecnologia dedicada.',
    technicalHighlight: 'Atendimento especializado em chaves eletrônicas Mercedes-Benz e Smart Key.',
    models: ['C180', 'C200', 'GLA', 'GLC', 'A200', 'CLA', 'GLE', 'Classe C'],
    whatsappMessage:
      'Olá! Preciso de um chaveiro automotivo especializado em Mercedes-Benz. Pode me ajudar? (Chaveiro VB)',
    seoTitlePrefix: 'Chaveiro Automotivo Mercedes-Benz 24h | Abertura e Codificação',
    seoDescription:
      'Chaveiro especializado em Mercedes-Benz: atendimento móvel para abertura de Mercedes trancada sem danos, codificação e programação de chave Mercedes, chave perdida e chave reserva.',
    images: [
      '/marcas/mercedes-benz/whatsapp-image-2026-12-28-at-16.03.43.jpeg',
      '/marcas/mercedes-benz/img-20251101-wa0004.jpg',
      '/marcas/mercedes-benz/img-20251101-wa0013.jpg',
      '/marcas/mercedes-benz/img-20251101-wa0058.jpg',
      '/marcas/mercedes-benz/img-20251101-wa0060.jpg',
      '/marcas/mercedes-benz/img-20251101-wa0087.jpg',
      '/marcas/mercedes-benz/img-20251101-wa0089.jpg',
      '/marcas/mercedes-benz/mercedes.jpg',
      ...GALLERY_IMAGES
    ],
    videos: [],
    testimonials: [
      {
        id: 1,
        name: 'Lucas Ribeiro',
        location: 'Moema - SP',
        text: 'Tranquei a chave dentro do meu C180 no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Lucas! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Wellington Ferreira',
        location: 'Vila Mariana - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu C200. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Wellington! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Pedro Lacerda',
        location: 'Santana - SP',
        text: 'Perdi a única chave do meu GLA e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Pedro! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Givaldo Machado',
        location: 'Vila Olímpia - SP',
        text: 'Meu GLC parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Givaldo! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Hélio Galvão',
        location: 'Alto de Pinheiros - SP',
        text: 'Fiz a cópia da chave reserva do meu Mercedes-Benz A200 com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Hélio! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Ivan Galvão',
        location: 'Lapa - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu CLA tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Ivan! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Márcio Franco',
        location: 'Bela Vista - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem Mercedes-Benz. Fizeram a programação da chave do meu GLE sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Márcio! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Luciano Moraes',
        location: 'Itaim Bibi - SP',
        text: 'A chave do meu Classe C quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Luciano! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Adriano Coelho',
        location: 'Morumbi - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu C180. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Adriano! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Eraldo Franco',
        location: 'Perdizes - SP',
        text: 'Salvei o contato! Abriram meu Mercedes-Benz C200 sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Eraldo! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    services: [
      {
        title: 'Abertura de Carro Mercedes Sem Danos',
        description:
          'Precisa abrir Mercedes trancada ou destravar Mercedes com segurança? Nossa unidade móvel realiza abertura de veículo Mercedes 100% técnica, sem danos à porta ou ao sistema elétrico.',
        highlights: ['Atendimento móvel para abertura', 'Sem riscos na pintura', 'Plantão 24 horas']
      },
      {
        title: 'Codificação e Programação de Chave Mercedes',
        description:
          'Equipamentos dedicados para codificar chave Mercedes e programar chave Mercedes-Benz com total segurança para o sistema eletrônico do veículo.',
        highlights: ['Programação eletrônica segura', 'Chaves Smart Key e cromadas', 'Teste completo no veículo']
      },
      {
        title: 'Todas as Chaves Perdidas Mercedes',
        description:
          'Chave Mercedes perdida? Se você perdeu a chave da Mercedes, fazemos chave Mercedes sem a original com procedimento seguro e desativação da chave extraviada.',
        highlights: ['Confeccionar chave Mercedes do zero', 'Desativação da chave perdida', 'Sem precisar de guincho']
      },
      {
        title: 'Fazer Chave Reserva e Duplicar Chave Mercedes',
        description:
          'Faça cópia de chave codificada Mercedes antes de passar por uma emergência. Duplicamos e programamos sua chave reserva com garantia.',
        highlights: ['Duplicar chave Mercedes com segurança', 'Lâmina de emergência cortada', 'Garantia técnica']
      }
    ],
    faqs: [
      {
        question: 'Vocês conseguem fazer chave Mercedes sem a original?',
        answer:
          'Sim. Para casos de todas as chaves perdidas Mercedes (conforme ano e geração do sistema), realizamos todo o procedimento técnico para confeccionar a lâmina e programar uma nova chave.'
      },
      {
        question: 'Quais modelos Mercedes-Benz vocês atendem?',
        answer:
          'Atendemos Mercedes C180, C200, GLA, GLC, A200, CLA, GLE, Classe C e diversos outros modelos Mercedes-Benz para abertura móvel, chave reserva e codificação.'
      },
      {
        question: 'Como funciona a abertura de carro Mercedes trancado?',
        answer:
          'Nossa unidade móvel utiliza ferramentas específicas para o cilindro e trava Mercedes-Benz, garantindo destravamento seguro sem marcas ou prejuízos.'
      },
      {
        question: 'Como funciona a cópia de chave codificada Mercedes?',
        answer:
          'Após confirmar o ano e o modelo pelo WhatsApp, explicamos todo o processo técnico de programação e teste de abertura, alarme e partida.'
      },
      {
        question: 'Qual informação preciso enviar para orçamento rápido?',
        answer:
          'Informe no WhatsApp o modelo (ex: C180, GLA 200, GLC), o ano do veículo e se você ainda possui uma chave funcionando ou se houve perda total.'
      },
      {
        question: 'Vocês são autorizada ou concessionária Mercedes-Benz?',
        answer:
          'Não. Somos um chaveiro automotivo independente especializado em veículos Mercedes-Benz e importados.'
      }
    ]
  },
  {
    id: 'audi',
    slug: 'chaveiro-audi',
    path: '/chaveiro-audi',
    name: 'Audi',
    badge: 'CHAVEIRO ESPECIALIZADO EM AUDI',
    heroTitle: 'CHAVEIRO AUTOMOTIVO AUDI',
    heroSubtitle:
      'Atendimento móvel para abertura de carro Audi sem danos, além de codificação e programação de chave presencial e canivete, confecção de chave Audi perdida e duplicação de chave reserva com equipamentos especializados.',
    technicalHighlight: 'Programação dedicada para sistemas eletrônicos Audi, chave presencial e canivete.',
    models: ['A3', 'A4', 'A5', 'Q3', 'Q5', 'Q7', 'Q8', 'TT'],
    whatsappMessage:
      'Olá! Preciso de um chaveiro automotivo especializado em Audi. Pode me ajudar? (Chaveiro VB)',
    seoTitlePrefix: 'Chaveiro Automotivo Audi 24h | Abertura e Codificação de Chave',
    seoDescription:
      'Chaveiro especializado em Audi: atendimento móvel para abertura de Audi trancado sem danos, codificação e programação de chave Audi, chave perdida e chave reserva.',
    images: [
      '/marcas/audi/whatsapp-image-2026-12-28-at-16.03.53-1-.jpeg',
      '/marcas/audi/img-20251101-wa0005.jpg',
      '/marcas/audi/img-20251101-wa0010.jpg',
      '/marcas/audi/img-20251101-wa0041.jpg',
      '/marcas/audi/img-20251101-wa0043.jpg',
      ...GALLERY_IMAGES
    ],
    videos: [],
    testimonials: [
      {
        id: 1,
        name: 'Adilson Xavier',
        location: 'Perdizes - SP',
        text: 'Tranquei a chave dentro do meu A3 no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Adilson! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Luan Rezende',
        location: 'Higienópolis - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu A4. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Luan! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Luiza Coelho',
        location: 'Paraíso - SP',
        text: 'Perdi a única chave do meu A5 e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Luiza! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Celso Koury',
        location: 'Anália Franco - SP',
        text: 'Meu Q3 parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Celso! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Isabela Campos',
        location: 'Jardins - SP',
        text: 'Fiz a cópia da chave reserva do meu Audi Q5 com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Isabela! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Carlos Bittencourt',
        location: 'Pinheiros - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu Q7 tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Carlos! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Eliane Aguiar',
        location: 'Tatuapé - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem Audi. Fizeram a programação da chave do meu Q8 sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Eliane! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Damião Haddad',
        location: 'Brooklin - SP',
        text: 'A chave do meu TT quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Damião! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Raul Uchoa',
        location: 'Campo Belo - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu A3. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Raul! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Denise Pacheco',
        location: 'Aclimação - SP',
        text: 'Salvei o contato! Abriram meu Audi A4 sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Denise! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    services: [
      {
        title: 'Abertura de Carro Audi Sem Danos',
        description:
          'Precisa abrir Audi trancado ou destravar Audi com a chave no interior? Nossa unidade móvel realiza abertura de veículo Audi de forma limpa e sem nenhum dano.',
        highlights: ['Atendimento móvel para abertura', 'Destravamento sem riscos', 'Plantão emergencial 24h']
      },
      {
        title: 'Codificação e Programação de Chave Audi',
        description:
          'Serviço completo com equipamentos especializados para codificar chave Audi e programar chave Audi presencial ou canivete com teste completo.',
        highlights: ['Equipamentos dedicados Audi', 'Chave presencial e canivete', 'Testada no veículo na entrega']
      },
      {
        title: 'Todas as Chaves Perdidas Audi',
        description:
          'Chave Audi perdida? Se você perdeu a chave do Audi, fazemos chave Audi sem a original com procedimento seguro, evitando o custo e a espera da concessionária.',
        highlights: ['Confeccionar chave Audi do zero', 'Exclusão de chave perdida', 'Segurança total']
      },
      {
        title: 'Fazer Chave Reserva e Duplicar Chave Audi',
        description:
          'Cópia de chave codificada Audi com acabamento original, programação do transponder e telecomando com garantia.',
        highlights: ['Fazer chave reserva Audi', 'Corte pantográfico exato', 'Garantia de funcionamento']
      }
    ],
    faqs: [
      {
        question: 'Perdi a chave do Audi: vocês fazem chave Audi sem a original?',
        answer:
          'Sim. Em situações de todas as chaves perdidas Audi, realizamos todo o procedimento técnico para confeccionar a lâmina e programar uma nova chave para o veículo.'
      },
      {
        question: 'Quais modelos Audi vocês atendem?',
        answer:
          'Atendemos Audi A3, A4, A5, Q3, Q5, Q7, Q8, TT e outros modelos da linha, tanto para abertura móvel quanto para codificação e cópia de chave reserva.'
      },
      {
        question: 'É possível destravar Audi sem danificar o sistema de travamento?',
        answer:
          'Sim. Realizamos abertura de carro Audi com ferramentas específicas para fechaduras do grupo, sem arranhar ou forçar a porta.'
      },
      {
        question: 'Vocês fazem chave presencial e chave canivete para Audi?',
        answer:
          'Sim. Trabalhamos com codificação de chave Audi tanto no modelo presencial (Start/Stop) quanto no modelo canivete com telecomando.'
      },
      {
        question: 'Como solicitar atendimento para duplicar chave Audi?',
        answer:
          'Entre em contato pelo WhatsApp informando o modelo e o ano do seu Audi para receber todas as orientações e o orçamento.'
      },
      {
        question: 'Vocês são concessionária oficial Audi?',
        answer:
          'Não. Somos um chaveiro automotivo independente especializado em veículos Audi e importados.'
      }
    ]
  },
  {
    id: 'byd',
    slug: 'chaveiro-byd',
    path: '/chaveiro-byd',
    name: 'BYD',
    badge: 'CHAVEIRO ESPECIALIZADO EM BYD',
    heroTitle: 'CHAVEIRO AUTOMOTIVO BYD',
    heroSubtitle:
      'Atendimento móvel para abertura de carro BYD sem danos, além de codificação e programação de chave presencial e cartão NFC BYD, confecção em caso de perda total e cópia de chave reserva.',
    technicalHighlight: 'Especialistas em veículos elétricos e híbridos BYD: Smart Key presencial e Cartão NFC.',
    models: ['Dolphin', 'Dolphin Mini', 'Song Plus', 'Seal', 'Yuan Plus', 'King', 'Tan', 'Han'],
    whatsappMessage:
      'Olá! Preciso de um chaveiro automotivo especializado em BYD. Pode me ajudar? (Chaveiro VB)',
    seoTitlePrefix: 'Chaveiro Automotivo BYD 24h | Chave Presencial, NFC e Abertura',
    seoDescription:
      'Chaveiro especializado em BYD: atendimento móvel para abertura de BYD trancado sem danos, codificação e programação de chave BYD e cartão NFC, chave perdida e chave reserva.',
    images: [...GALLERY_IMAGES],
    videos: [],
    testimonials: [
      {
        id: 1,
        name: 'Hélio Ribeiro',
        location: 'Aclimação - SP',
        text: 'Tranquei a chave dentro do meu Dolphin no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Hélio! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Gaspar Xavier',
        location: 'Saúde - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu Dolphin Mini. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Gaspar! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Denis Henriques',
        location: 'Moema - SP',
        text: 'Perdi a única chave do meu Song Plus e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Denis! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Olívia Cardoso',
        location: 'Vila Mariana - SP',
        text: 'Meu Seal parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Olívia! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Rafaela Xavier',
        location: 'Santana - SP',
        text: 'Fiz a cópia da chave reserva do meu BYD Yuan Plus com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Rafaela! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Ítalo Machado',
        location: 'Vila Olímpia - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu King tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Ítalo! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Fátima Viana',
        location: 'Alto de Pinheiros - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem BYD. Fizeram a programação da chave do meu Tan sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Fátima! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Joana Almeida',
        location: 'Lapa - SP',
        text: 'A chave do meu Han quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Joana! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Djalma Dantas',
        location: 'Bela Vista - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu Dolphin. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Djalma! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Aline Franco',
        location: 'Itaim Bibi - SP',
        text: 'Salvei o contato! Abriram meu BYD Dolphin Mini sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Aline! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    services: [
      {
        title: 'Abertura de Carro BYD Sem Danos',
        description:
          'Precisa abrir BYD trancado ou destravar BYD com a chave ou cartão NFC dentro? Nossa unidade móvel faz abertura de veículo BYD técnica e 100% segura para elétricos e híbridos.',
        highlights: ['Atendimento móvel para abertura', 'Seguro para elétricos e híbridos', 'Plantão 24 horas']
      },
      {
        title: 'Programação de Chave Presencial e Cartão NFC BYD',
        description:
          'Serviço especializado para codificar chave BYD, programar chave BYD presencial e programar cartão NFC BYD com teste completo.',
        highlights: ['Chave presencial Smart Key', 'Programar cartão NFC BYD', 'Equipamento atualizado']
      },
      {
        title: 'Todas as Chaves Perdidas BYD',
        description:
          'Chave BYD perdida? Se você perdeu a chave do BYD, confeccionamos e programamos chave BYD sem a original com procedimento seguro.',
        highlights: ['Fazer chave BYD sem a original', 'Bloqueio da chave perdida', 'Sem custo de guincho']
      },
      {
        title: 'Fazer Chave Reserva e Duplicar Chave BYD',
        description:
          'Cópia de chave codificada BYD e cartão NFC reserva para você nunca ficar na mão, com garantia de funcionamento.',
        highlights: ['Duplicar chave BYD com segurança', 'Opção de chave presencial ou NFC', 'Garantia de funcionamento']
      }
    ],
    faqs: [
      {
        question: 'Vocês conseguem programar cartão NFC BYD e chave presencial?',
        answer:
          'Sim. Realizamos tanto a codificação de chave BYD presencial (Smart Key) quanto o serviço de programar cartão NFC BYD para modelos compatíveis.'
      },
      {
        question: 'Quais modelos BYD são atendidos?',
        answer:
          'Atendemos BYD Dolphin, Dolphin Mini, Song Plus, Seal, Yuan Plus, King, Tan, Han e outros modelos da linha elétrica e híbrida.'
      },
      {
        question: 'Perdi a chave do BYD: vocês fazem chave sem a original?',
        answer:
          'Sim. Em casos de todas as chaves perdidas BYD, realizamos o procedimento técnico para confeccionar chave BYD, programar o novo acesso e remover chaves extraviadas.'
      },
      {
        question: 'A abertura de BYD trancado é segura para a bateria e eletrônica do carro?',
        answer:
          'Totalmente segura. O destravamento móvel é mecânico/técnico de precisão, sem interferir no sistema de alta tensão ou na eletrônica embarcada.'
      },
      {
        question: 'Como pedir orçamento para fazer chave reserva BYD?',
        answer:
          'Envie o modelo e o ano do seu BYD pelo WhatsApp e informe se deseja chave presencial ou cartão NFC.'
      },
      {
        question: 'Vocês são concessionária oficial da BYD?',
        answer:
          'Não. Somos um chaveiro automotivo independente especializado em chaves codificadas, presenciais e veículos elétricos/híbridos.'
      }
    ]
  },
  {
    id: 'volvo',
    slug: 'chaveiro-volvo',
    path: '/chaveiro-volvo',
    name: 'Volvo',
    badge: 'CHAVEIRO ESPECIALIZADO EM VOLVO',
    heroTitle: 'CHAVEIRO AUTOMOTIVO VOLVO',
    heroSubtitle:
      'Atendimento móvel para abertura de carro Volvo sem danos, além de codificação e programação de chave presencial, confecção em caso de perda total e duplicação de chave reserva Volvo com equipamentos de alta precisão.',
    technicalHighlight: 'Programação dedicada para sistemas Volvo e chaves presenciais de alta segurança.',
    models: ['XC40', 'XC60', 'XC90', 'EX30', 'C40', 'S60', 'V40'],
    whatsappMessage:
      'Olá! Preciso de um chaveiro automotivo especializado em Volvo. Pode me ajudar? (Chaveiro VB)',
    seoTitlePrefix: 'Chaveiro Automotivo Volvo 24h | Abertura e Codificação de Chave',
    seoDescription:
      'Chaveiro especializado em Volvo: atendimento móvel para abertura de Volvo trancado sem danos, codificação e programação de chave Volvo (XC40, XC60, XC90), perda total e chave reserva.',
    images: [
      '/marcas/volvo/volvo.jpg',
      '/marcas/volvo/whatsapp-image-2026-12-28-at-16.03.12.jpeg',
      '/marcas/volvo/whatsapp-image-2026-12-28-at-16.03.15-1-.jpeg',
      '/marcas/volvo/whatsapp-image-2026-12-28-at-16.03.19.jpeg',
      '/marcas/volvo/screenshot_3.jpg',
      '/marcas/volvo/screenshot_10.jpg',
      '/marcas/volvo/screenshot_11.jpg',
      '/marcas/volvo/screenshot_12.jpg',
      '/marcas/volvo/screenshot_7.jpg',
      '/marcas/volvo/c40_screenshot_1.jpg',
      '/marcas/volvo/ex30_screenshot_1.jpg',
      '/marcas/volvo/s60_screenshot_1.jpg',
      '/marcas/volvo/xc40_screenshot_1.jpg',
      '/marcas/volvo/xc60_screenshot_1.jpg',
      '/marcas/volvo/xc90_screenshot_1.jpg',
      '/marcas/volvo/img-20251101-wa0001.jpg',
      '/marcas/volvo/c40_screenshot_2.jpg',
      '/marcas/volvo/ex30_screenshot_2.jpg',
      '/marcas/volvo/s60_screenshot_2.jpg',
      '/marcas/volvo/xc40_screenshot_2.jpg',
      '/marcas/volvo/xc60_screenshot_10.jpg',
      '/marcas/volvo/xc90_screenshot_2.jpg'
    ],
    videos: [],
    testimonials: [
      {
        id: 1,
        name: 'Elias Junqueira',
        location: 'Itaim Bibi - SP',
        text: 'Tranquei a chave dentro do meu XC40 no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Elias! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Galvão Dias',
        location: 'Morumbi - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu XC60. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Galvão! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Givaldo Jardim',
        location: 'Perdizes - SP',
        text: 'Perdi a única chave do meu XC90 e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Givaldo! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Murilo Ribeiro',
        location: 'Higienópolis - SP',
        text: 'Meu EX30 parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Murilo! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Renato Guimarães',
        location: 'Paraíso - SP',
        text: 'Fiz a cópia da chave reserva do meu Volvo C40 com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Renato! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Antônio Jardim',
        location: 'Anália Franco - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu S60 tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Antônio! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Fagner Zanetti',
        location: 'Jardins - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem Volvo. Fizeram a programação da chave do meu V40 sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Fagner! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Cláudio Vasconcelos',
        location: 'Pinheiros - SP',
        text: 'A chave do meu XC40 quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Cláudio! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Bruno Cardoso',
        location: 'Tatuapé - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu XC60. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Bruno! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Alan Guimarães',
        location: 'Brooklin - SP',
        text: 'Salvei o contato! Abriram meu Volvo XC90 sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Alan! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    services: [
      {
        title: 'Abertura de Carro Volvo Sem Danos',
        description:
          'Precisa abrir Volvo trancado ou destravar Volvo com a chave dentro? Nossa unidade móvel realiza abertura de veículo Volvo com técnica limpa, sem riscos ou avarias.',
        highlights: ['Atendimento móvel para abertura', 'Abertura técnica sem marcas', 'Plantão emergencial 24h']
      },
      {
        title: 'Codificação e Programação de Chave Volvo',
        description:
          'Equipamentos modernos para codificar chave Volvo e programar chave Volvo presencial com teste completo no veículo.',
        highlights: ['Equipamentos dedicados Volvo', 'Chave presencial Smart Key', 'Sem precisar de guincho']
      },
      {
        title: 'Todas as Chaves Perdidas Volvo',
        description:
          'Chave Volvo perdida? Se você perdeu a chave do Volvo, fazemos chave Volvo sem a original com procedimento seguro e desativação da chave perdida.',
        highlights: ['Confeccionar chave Volvo do zero', 'Bloqueio da chave extraviada', 'Segurança total']
      },
      {
        title: 'Fazer Chave Reserva e Duplicar Chave Volvo',
        description:
          'Faça cópia de chave codificada Volvo com tranquilidade e segurança. Duplicamos chaves presenciais e lâminas de emergência com garantia.',
        highlights: ['Fazer chave reserva Volvo', 'Corte preciso da lâmina', 'Garantia técnica']
      }
    ],
    faqs: [
      {
        question: 'Vocês fazem chave Volvo sem a original em caso de perda total?',
        answer:
          'Sim. Para casos de todas as chaves perdidas Volvo, realizamos todo o procedimento técnico para confeccionar a lâmina de emergência e programar uma nova chave presencial.'
      },
      {
        question: 'Quais modelos Volvo vocês atendem?',
        answer:
          'Atendemos Volvo XC40, XC60, XC90, EX30, C40, S60, V40 e outros modelos da linha híbrida, elétrica e a combustão.'
      },
      {
        question: 'É seguro destravar Volvo trancado com chaveiro móvel?',
        answer:
          'Sim. Nossa unidade móvel utiliza ferramentas de precisão específicas para fechaduras Volvo, preservando pintura, vidros e travas eletrônicas.'
      },
      {
        question: 'Como funciona para duplicar chave presencial Volvo?',
        answer:
          'Você envia o modelo e o ano pelo WhatsApp, explicamos como funciona a programação e fazemos a cópia de chave codificada Volvo sem burocracia de concessionária.'
      },
      {
        question: 'Como pedir um orçamento para codificação de chave Volvo?',
        answer:
          'Clique no botão de WhatsApp e informe o modelo (ex: XC40, XC60, XC90), o ano do carro e o serviço desejado (abertura, reserva ou perda total).'
      },
      {
        question: 'Vocês são concessionária oficial da Volvo?',
        answer:
          'Não. Somos um chaveiro automotivo independente especializado em veículos Volvo e importados.'
      }
    ]
  },
  {
    "id": "volkswagen",
    "slug": "chaveiro-volkswagen",
    "path": "/chaveiro-volkswagen",
    "name": "Volkswagen",
    "badge": "CHAVEIRO ESPECIALIZADO EM VOLKSWAGEN",
    "heroTitle": "CHAVEIRO AUTOMOTIVO VOLKSWAGEN",
    "heroSubtitle": "Atendimento móvel para abertura de carro Volkswagen sem danos, além de codificação e programação de chave presencial Kessy, chave canivete e chave codificada, confecção em caso de perda total e cópia de chave reserva com equipamentos especializados.",
    "technicalHighlight": "Atendimento especializado para toda a linha Volkswagen (como Polo, T-Cross, Nivus, Golf e demais modelos da marca) com garantia e teste completo no veículo.",
    "models": [
      "Polo",
      "T-Cross",
      "Nivus",
      "Golf",
      "Jetta",
      "Tiguan",
      "Virtus",
      "Amarok"
    ],
    "whatsappMessage": "Olá! Preciso de um chaveiro automotivo especializado em Volkswagen. Pode me ajudar? (Chaveiro VB)",
    "seoTitlePrefix": "Chaveiro Automotivo Volkswagen 24h | Abertura e Codificação de Chave",
    "seoDescription": "Chaveiro especializado em Volkswagen: atendimento móvel para abertura de Volkswagen trancado sem danos, codificação e programação de chave Volkswagen, perda total sem a original e chave reserva.",
    "images": [
      '/marcas/volkswagen/jetta_screenshot_1.jpg',
      '/marcas/volkswagen/nivus_screenshot_1.jpg',
      '/marcas/volkswagen/polo_asdas.jpg',
      '/marcas/volkswagen/saveiro_afdf.jpg',
      '/marcas/volkswagen/taos_dfdsf.jpg',
      '/marcas/volkswagen/tcross_asd.jpg',
      '/marcas/volkswagen/tera_screenshot_1.jpg',
      '/marcas/volkswagen/tiguan_screenshot_1.jpg',
      '/marcas/volkswagen/up_screenshot_1.jpg',
      '/marcas/volkswagen/virtus_screenshot_1.jpg',
      '/marcas/volkswagen/voyage_screenshot_124.jpg',
      '/marcas/volkswagen/chaveiro_automotivo.jpg',
      '/marcas/volkswagen/jetta_screenshot_2.jpg',
      '/marcas/volkswagen/nivus_screenshot_2.jpg',
      '/marcas/volkswagen/polo_fdf.jpg',
      '/marcas/volkswagen/saveiro_screenshot_2.jpg',
      '/marcas/volkswagen/taos_dsds.jpg',
      '/marcas/volkswagen/tcross_screenshot_6.jpg',
      '/marcas/volkswagen/tera_screenshot_2.jpg',
      '/marcas/volkswagen/tiguan_screenshot_2.jpg',
      '/marcas/volkswagen/up_screenshot_2.jpg',
      '/marcas/volkswagen/virtus_screenshot_2.jpg',
      '/marcas/volkswagen/voyage_screenshot_3.jpg',
      '/marcas/volkswagen/img-20251101-wa0002.jpg'
    ],
    "videos": [],
    "testimonials": [
      {
        id: 1,
        name: 'Augusto Almeida',
        location: 'Brooklin - SP',
        text: 'Tranquei a chave dentro do meu Polo no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Augusto! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Vanessa Teixeira',
        location: 'Campo Belo - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu T-Cross. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Vanessa! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Rosa Valente',
        location: 'Aclimação - SP',
        text: 'Perdi a única chave do meu Nivus e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Rosa! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Raquel Pereira',
        location: 'Saúde - SP',
        text: 'Meu Golf parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Raquel! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Nádia Bezerra',
        location: 'Moema - SP',
        text: 'Fiz a cópia da chave reserva do meu Volkswagen Jetta com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Nádia! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Felipe Amaral',
        location: 'Vila Mariana - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu Tiguan tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Felipe! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Heloísa Neves',
        location: 'Santana - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem Volkswagen. Fizeram a programação da chave do meu Virtus sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Heloísa! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Marcela Pacheco',
        location: 'Vila Olímpia - SP',
        text: 'A chave do meu Amarok quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Marcela! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Danilo Valente',
        location: 'Alto de Pinheiros - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu Polo. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Danilo! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Dirceu Haddad',
        location: 'Lapa - SP',
        text: 'Salvei o contato! Abriram meu Volkswagen T-Cross sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Dirceu! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    "services": [
      {
        "title": "Abertura de Carro Volkswagen Sem Danos",
        "description": "Precisa abrir Volkswagen trancado ou destravar Volkswagen com a chave dentro? Nossa unidade móvel realiza abertura de veículo Volkswagen com ferramentas de precisão, sem riscar pintura ou danificar borrachas.",
        "highlights": [
          "Atendimento móvel para abertura",
          "Destravamento técnico sem riscos",
          "Plantão emergencial 24h"
        ]
      },
      {
        "title": "Codificação e Programação de Chave Volkswagen",
        "description": "Serviço completo para codificar chave Volkswagen e programar chave presencial Kessy, chave canivete e chave codificada com equipamentos especializados e teste completo no veículo.",
        "highlights": [
          "Equipamentos especializados",
          "Chave presencial, canivete e codificada",
          "Sem necessidade de guincho"
        ]
      },
      {
        "title": "Todas as Chaves Perdidas Volkswagen",
        "description": "Chave Volkswagen perdida? Se você perdeu a chave do Volkswagen, fazemos chave Volkswagen sem a original com procedimento seguro, desativando chaves perdidas do sistema.",
        "highlights": [
          "Confeccionar chave Volkswagen do zero",
          "Bloqueio de chave extraviada",
          "Segurança total para o veículo"
        ]
      },
      {
        "title": "Fazer Chave Reserva e Duplicar Chave Volkswagen",
        "description": "Evite emergências fazendo segunda via e cópia de chave codificada Volkswagen. Duplicamos sua chave com acabamento de padrão original, corte preciso e garantia.",
        "highlights": [
          "Cópia de chave codificada Volkswagen",
          "Segunda via de chave presencial",
          "Garantia de funcionamento"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Vocês fazem chave Volkswagen sem a original em caso de perda total?",
        "answer": "Sim. Em casos de todas as chaves perdidas Volkswagen, realizamos todo o procedimento técnico para confeccionar chave Volkswagen do zero, programar a nova chave e invalidar a chave perdida."
      },
      {
        "question": "É seguro contratar abertura de veículo Volkswagen trancado?",
        "answer": "Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir Volkswagen trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas."
      },
      {
        "question": "Quais modelos Volkswagen vocês atendem para codificação e chave reserva?",
        "answer": "Atendemos os principais modelos da linha: Polo, T-Cross, Nivus, Golf, Jetta, Tiguan, Virtus, Amarok e outros modelos da montadora, tanto para abertura móvel quanto para duplicar chave Volkswagen e programar chave presencial ou canivete."
      },
      {
        "question": "Preciso levar o Volkswagen de guincho até uma concessionária?",
        "answer": "Não. Nosso chaveiro automotivo para Volkswagen avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico sem você depender de guincho para a concessionária."
      },
      {
        "question": "Como pedir um orçamento para fazer chave codificada Volkswagen?",
        "answer": "Para a abertura do carro vamos até você com atendimento móvel. Para codificação, segunda via ou confecção em perda total, basta informar modelo e ano pelo WhatsApp para passarmos o orçamento transparente."
      },
      {
        "question": "Vocês são concessionária oficial da Volkswagen?",
        "answer": "Não. Somos um chaveiro automotivo independente especializado em veículos Volkswagen nacionais e importados, oferecendo atendimento dedicado e ótimo custo-benefício."
      }
    ]
  },
  {
    "id": "gwm",
    "slug": "chaveiro-gwm",
    "path": "/chaveiro-gwm",
    "name": "GWM",
    "badge": "CHAVEIRO ESPECIALIZADO EM GWM",
    "heroTitle": "CHAVEIRO AUTOMOTIVO GWM",
    "heroSubtitle": "Atendimento móvel para abertura de carro GWM sem danos, além de codificação e programação de chave presencial Smart Key e chave codificada híbrida/elétrica, confecção em caso de perda total e cópia de chave reserva com equipamentos especializados.",
    "technicalHighlight": "Atendimento especializado para toda a linha GWM (como Haval H6, Haval H6 GT, Ora 03, Tank 300 e demais modelos da marca) com garantia e teste completo no veículo.",
    "models": [
      "Haval H6",
      "Haval H6 GT",
      "Ora 03",
      "Tank 300",
      "Poer"
    ],
    "whatsappMessage": "Olá! Preciso de um chaveiro automotivo especializado em GWM. Pode me ajudar? (Chaveiro VB)",
    "seoTitlePrefix": "Chaveiro Automotivo GWM 24h | Abertura e Codificação de Chave",
    "seoDescription": "Chaveiro especializado em GWM: atendimento móvel para abertura de GWM trancado sem danos, codificação e programação de chave GWM, perda total sem a original e chave reserva.",
    "images": [...GALLERY_IMAGES],
    "videos": [],
    "testimonials": [
      {
        id: 1,
        name: 'Lúcia Barbosa',
        location: 'Lapa - SP',
        text: 'Tranquei a chave dentro do meu Haval H6 no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Lúcia! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Alessandra Viana',
        location: 'Bela Vista - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu Haval H6 GT. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Alessandra! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Wagner Bittencourt',
        location: 'Itaim Bibi - SP',
        text: 'Perdi a única chave do meu Ora 03 e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Wagner! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Emanuel Oliveira',
        location: 'Morumbi - SP',
        text: 'Meu Tank 300 parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Emanuel! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Patrícia Teixeira',
        location: 'Perdizes - SP',
        text: 'Fiz a cópia da chave reserva do meu GWM Poer com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Patrícia! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Djalma Barbosa',
        location: 'Higienópolis - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu Haval H6 tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Djalma! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Alberto Duarte',
        location: 'Paraíso - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem GWM. Fizeram a programação da chave do meu Haval H6 GT sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Alberto! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'César Oliveira',
        location: 'Anália Franco - SP',
        text: 'A chave do meu Ora 03 quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, César! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Elias Ibrahim',
        location: 'Jardins - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu Tank 300. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Elias! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Nádia Lacerda',
        location: 'Pinheiros - SP',
        text: 'Salvei o contato! Abriram meu GWM Poer sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Nádia! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    "services": [
      {
        "title": "Abertura de Carro GWM Sem Danos",
        "description": "Precisa abrir GWM trancado ou destravar GWM com a chave dentro? Nossa unidade móvel realiza abertura de veículo GWM com ferramentas de precisão, sem riscar pintura ou danificar borrachas.",
        "highlights": [
          "Atendimento móvel para abertura",
          "Destravamento técnico sem riscos",
          "Plantão emergencial 24h"
        ]
      },
      {
        "title": "Codificação e Programação de Chave GWM",
        "description": "Serviço completo para codificar chave GWM e programar chave presencial Smart Key e chave codificada híbrida/elétrica com equipamentos especializados e teste completo no veículo.",
        "highlights": [
          "Equipamentos especializados",
          "Chave presencial, canivete e codificada",
          "Sem necessidade de guincho"
        ]
      },
      {
        "title": "Todas as Chaves Perdidas GWM",
        "description": "Chave GWM perdida? Se você perdeu a chave do GWM, fazemos chave GWM sem a original com procedimento seguro, desativando chaves perdidas do sistema.",
        "highlights": [
          "Confeccionar chave GWM do zero",
          "Bloqueio de chave extraviada",
          "Segurança total para o veículo"
        ]
      },
      {
        "title": "Fazer Chave Reserva e Duplicar Chave GWM",
        "description": "Evite emergências fazendo segunda via e cópia de chave codificada GWM. Duplicamos sua chave com acabamento de padrão original, corte preciso e garantia.",
        "highlights": [
          "Cópia de chave codificada GWM",
          "Segunda via de chave presencial",
          "Garantia de funcionamento"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Vocês fazem chave GWM sem a original em caso de perda total?",
        "answer": "Sim. Em casos de todas as chaves perdidas GWM, realizamos todo o procedimento técnico para confeccionar chave GWM do zero, programar a nova chave e invalidar a chave perdida."
      },
      {
        "question": "É seguro contratar abertura de veículo GWM trancado?",
        "answer": "Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir GWM trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas."
      },
      {
        "question": "Quais modelos GWM vocês atendem para codificação e chave reserva?",
        "answer": "Atendemos os principais modelos da linha: Haval H6, Haval H6 GT, Ora 03, Tank 300, Poer e outros modelos da montadora, tanto para abertura móvel quanto para duplicar chave GWM e programar chave presencial ou canivete."
      },
      {
        "question": "Preciso levar o GWM de guincho até uma concessionária?",
        "answer": "Não. Nosso chaveiro automotivo para GWM avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico sem você depender de guincho para a concessionária."
      },
      {
        "question": "Como pedir um orçamento para fazer chave codificada GWM?",
        "answer": "Para a abertura do carro vamos até você com atendimento móvel. Para codificação, segunda via ou confecção em perda total, basta informar modelo e ano pelo WhatsApp para passarmos o orçamento transparente."
      },
      {
        "question": "Vocês são concessionária oficial da GWM?",
        "answer": "Não. Somos um chaveiro automotivo independente especializado em veículos GWM nacionais e importados, oferecendo atendimento dedicado e ótimo custo-benefício."
      }
    ]
  },
  {
    "id": "toyota",
    "slug": "chaveiro-toyota",
    "path": "/chaveiro-toyota",
    "name": "Toyota",
    "badge": "CHAVEIRO ESPECIALIZADO EM TOYOTA",
    "heroTitle": "CHAVEIRO AUTOMOTIVO TOYOTA",
    "heroSubtitle": "Atendimento móvel para abertura de carro Toyota sem danos, além de codificação e programação de chave presencial Smart Key, chave canivete e chave codificada, confecção em caso de perda total e cópia de chave reserva com equipamentos especializados.",
    "technicalHighlight": "Atendimento especializado para toda a linha Toyota (como Corolla, Corolla Cross, Hilux, SW4 e demais modelos da marca) com garantia e teste completo no veículo.",
    "models": [
      "Corolla",
      "Corolla Cross",
      "Hilux",
      "SW4",
      "Yaris",
      "RAV4",
      "Etios"
    ],
    "whatsappMessage": "Olá! Preciso de um chaveiro automotivo especializado em Toyota. Pode me ajudar? (Chaveiro VB)",
    "seoTitlePrefix": "Chaveiro Automotivo Toyota 24h | Abertura e Codificação de Chave",
    "seoDescription": "Chaveiro especializado em Toyota: atendimento móvel para abertura de Toyota trancado sem danos, codificação e programação de chave Toyota, perda total sem a original e chave reserva.",
    "images": [
      '/marcas/toyota/chaveiro_automotivo_16_.jpg',
      '/marcas/toyota/chaveiro_automotivo_7_1_.png',
      '/marcas/toyota/chaveiro_automotivo_8_1_.png',
      '/marcas/toyota/img-20251101-wa0061.jpg',
      '/marcas/toyota/img-20251101-wa0101.jpg',
      ...GALLERY_IMAGES
    ],
    "videos": [],
    "testimonials": [
      {
        id: 1,
        name: 'Nicole Galvão',
        location: 'Pinheiros - SP',
        text: 'Tranquei a chave dentro do meu Corolla no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Nicole! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Alan Domingues',
        location: 'Tatuapé - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu Corolla Cross. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Alan! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Fausto Neves',
        location: 'Brooklin - SP',
        text: 'Perdi a única chave do meu Hilux e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Fausto! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Carolina Guimarães',
        location: 'Campo Belo - SP',
        text: 'Meu SW4 parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Carolina! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Roberto Leite',
        location: 'Aclimação - SP',
        text: 'Fiz a cópia da chave reserva do meu Toyota Yaris com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Roberto! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Augusto Dantas',
        location: 'Saúde - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu RAV4 tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Augusto! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Thiago Haddad',
        location: 'Moema - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem Toyota. Fizeram a programação da chave do meu Etios sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Thiago! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Diógenes Bastos',
        location: 'Vila Mariana - SP',
        text: 'A chave do meu Corolla quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Diógenes! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Thaís Valente',
        location: 'Santana - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu Corolla Cross. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Thaís! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Gerson Gomes',
        location: 'Vila Olímpia - SP',
        text: 'Salvei o contato! Abriram meu Toyota Hilux sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Gerson! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    "services": [
      {
        "title": "Abertura de Carro Toyota Sem Danos",
        "description": "Precisa abrir Toyota trancado ou destravar Toyota com a chave dentro? Nossa unidade móvel realiza abertura de veículo Toyota com ferramentas de precisão, sem riscar pintura ou danificar borrachas.",
        "highlights": [
          "Atendimento móvel para abertura",
          "Destravamento técnico sem riscos",
          "Plantão emergencial 24h"
        ]
      },
      {
        "title": "Codificação e Programação de Chave Toyota",
        "description": "Serviço completo para codificar chave Toyota e programar chave presencial Smart Key, chave canivete e chave codificada com equipamentos especializados e teste completo no veículo.",
        "highlights": [
          "Equipamentos especializados",
          "Chave presencial, canivete e codificada",
          "Sem necessidade de guincho"
        ]
      },
      {
        "title": "Todas as Chaves Perdidas Toyota",
        "description": "Chave Toyota perdida? Se você perdeu a chave do Toyota, fazemos chave Toyota sem a original com procedimento seguro, desativando chaves perdidas do sistema.",
        "highlights": [
          "Confeccionar chave Toyota do zero",
          "Bloqueio de chave extraviada",
          "Segurança total para o veículo"
        ]
      },
      {
        "title": "Fazer Chave Reserva e Duplicar Chave Toyota",
        "description": "Evite emergências fazendo segunda via e cópia de chave codificada Toyota. Duplicamos sua chave com acabamento de padrão original, corte preciso e garantia.",
        "highlights": [
          "Cópia de chave codificada Toyota",
          "Segunda via de chave presencial",
          "Garantia de funcionamento"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Vocês fazem chave Toyota sem a original em caso de perda total?",
        "answer": "Sim. Em casos de todas as chaves perdidas Toyota, realizamos todo o procedimento técnico para confeccionar chave Toyota do zero, programar a nova chave e invalidar a chave perdida."
      },
      {
        "question": "É seguro contratar abertura de veículo Toyota trancado?",
        "answer": "Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir Toyota trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas."
      },
      {
        "question": "Quais modelos Toyota vocês atendem para codificação e chave reserva?",
        "answer": "Atendemos os principais modelos da linha: Corolla, Corolla Cross, Hilux, SW4, Yaris, RAV4, Etios e outros modelos da montadora, tanto para abertura móvel quanto para duplicar chave Toyota e programar chave presencial ou canivete."
      },
      {
        "question": "Preciso levar o Toyota de guincho até uma concessionária?",
        "answer": "Não. Nosso chaveiro automotivo para Toyota avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico sem você depender de guincho para a concessionária."
      },
      {
        "question": "Como pedir um orçamento para fazer chave codificada Toyota?",
        "answer": "Para a abertura do carro vamos até você com atendimento móvel. Para codificação, segunda via ou confecção em perda total, basta informar modelo e ano pelo WhatsApp para passarmos o orçamento transparente."
      },
      {
        "question": "Vocês são concessionária oficial da Toyota?",
        "answer": "Não. Somos um chaveiro automotivo independente especializado em veículos Toyota nacionais e importados, oferecendo atendimento dedicado e ótimo custo-benefício."
      }
    ]
  },
  {
    "id": "honda",
    "slug": "chaveiro-honda",
    "path": "/chaveiro-honda",
    "name": "Honda",
    "badge": "CHAVEIRO ESPECIALIZADO EM HONDA",
    "heroTitle": "CHAVEIRO AUTOMOTIVO HONDA",
    "heroSubtitle": "Atendimento móvel para abertura de carro Honda sem danos, além de codificação e programação de chave presencial Smart Key, chave canivete e chave codificada, confecção em caso de perda total e cópia de chave reserva com equipamentos especializados.",
    "technicalHighlight": "Atendimento especializado para toda a linha Honda (como Civic, HR-V, City, CR-V e demais modelos da marca) com garantia e teste completo no veículo.",
    "models": [
      "Civic",
      "HR-V",
      "City",
      "CR-V",
      "Fit",
      "WR-V",
      "ZR-V"
    ],
    "whatsappMessage": "Olá! Preciso de um chaveiro automotivo especializado em Honda. Pode me ajudar? (Chaveiro VB)",
    "seoTitlePrefix": "Chaveiro Automotivo Honda 24h | Abertura e Codificação de Chave",
    "seoDescription": "Chaveiro especializado em Honda: atendimento móvel para abertura de Honda trancado sem danos, codificação e programação de chave Honda, perda total sem a original e chave reserva.",
    "images": [
      '/marcas/honda/screenshot_3.jpg',
      '/marcas/honda/whatsapp_image_2026-07-07_at_13.33.10.jpg',
      ...GALLERY_IMAGES
    ],
    "videos": [],
    "testimonials": [
      {
        id: 1,
        name: 'Bárbara Bezerra',
        location: 'Vila Olímpia - SP',
        text: 'Tranquei a chave dentro do meu Civic no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Bárbara! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Amanda Bastos',
        location: 'Alto de Pinheiros - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu HR-V. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Amanda! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Luiza Vasconcelos',
        location: 'Lapa - SP',
        text: 'Perdi a única chave do meu City e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Luiza! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Cícero Fagundes',
        location: 'Bela Vista - SP',
        text: 'Meu CR-V parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Cícero! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Tatiana Bezerra',
        location: 'Itaim Bibi - SP',
        text: 'Fiz a cópia da chave reserva do meu Honda Fit com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Tatiana! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Andressa Moraes',
        location: 'Morumbi - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu WR-V tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Andressa! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Larissa Quaresma',
        location: 'Perdizes - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem Honda. Fizeram a programação da chave do meu ZR-V sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Larissa! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Arthur Bezerra',
        location: 'Higienópolis - SP',
        text: 'A chave do meu Civic quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Arthur! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Jean Almeida',
        location: 'Paraíso - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu HR-V. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Jean! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Gustavo Haddad',
        location: 'Anália Franco - SP',
        text: 'Salvei o contato! Abriram meu Honda City sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Gustavo! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    "services": [
      {
        "title": "Abertura de Carro Honda Sem Danos",
        "description": "Precisa abrir Honda trancado ou destravar Honda com a chave dentro? Nossa unidade móvel realiza abertura de veículo Honda com ferramentas de precisão, sem riscar pintura ou danificar borrachas.",
        "highlights": [
          "Atendimento móvel para abertura",
          "Destravamento técnico sem riscos",
          "Plantão emergencial 24h"
        ]
      },
      {
        "title": "Codificação e Programação de Chave Honda",
        "description": "Serviço completo para codificar chave Honda e programar chave presencial Smart Key, chave canivete e chave codificada com equipamentos especializados e teste completo no veículo.",
        "highlights": [
          "Equipamentos especializados",
          "Chave presencial, canivete e codificada",
          "Sem necessidade de guincho"
        ]
      },
      {
        "title": "Todas as Chaves Perdidas Honda",
        "description": "Chave Honda perdida? Se você perdeu a chave do Honda, fazemos chave Honda sem a original com procedimento seguro, desativando chaves perdidas do sistema.",
        "highlights": [
          "Confeccionar chave Honda do zero",
          "Bloqueio de chave extraviada",
          "Segurança total para o veículo"
        ]
      },
      {
        "title": "Fazer Chave Reserva e Duplicar Chave Honda",
        "description": "Evite emergências fazendo segunda via e cópia de chave codificada Honda. Duplicamos sua chave com acabamento de padrão original, corte preciso e garantia.",
        "highlights": [
          "Cópia de chave codificada Honda",
          "Segunda via de chave presencial",
          "Garantia de funcionamento"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Vocês fazem chave Honda sem a original em caso de perda total?",
        "answer": "Sim. Em casos de todas as chaves perdidas Honda, realizamos todo o procedimento técnico para confeccionar chave Honda do zero, programar a nova chave e invalidar a chave perdida."
      },
      {
        "question": "É seguro contratar abertura de veículo Honda trancado?",
        "answer": "Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir Honda trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas."
      },
      {
        "question": "Quais modelos Honda vocês atendem para codificação e chave reserva?",
        "answer": "Atendemos os principais modelos da linha: Civic, HR-V, City, CR-V, Fit, WR-V, ZR-V e outros modelos da montadora, tanto para abertura móvel quanto para duplicar chave Honda e programar chave presencial ou canivete."
      },
      {
        "question": "Preciso levar o Honda de guincho até uma concessionária?",
        "answer": "Não. Nosso chaveiro automotivo para Honda avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico sem você depender de guincho para a concessionária."
      },
      {
        "question": "Como pedir um orçamento para fazer chave codificada Honda?",
        "answer": "Para a abertura do carro vamos até você com atendimento móvel. Para codificação, segunda via ou confecção em perda total, basta informar modelo e ano pelo WhatsApp para passarmos o orçamento transparente."
      },
      {
        "question": "Vocês são concessionária oficial da Honda?",
        "answer": "Não. Somos um chaveiro automotivo independente especializado em veículos Honda nacionais e importados, oferecendo atendimento dedicado e ótimo custo-benefício."
      }
    ]
  },
  {
    "id": "nissan",
    "slug": "chaveiro-nissan",
    "path": "/chaveiro-nissan",
    "name": "Nissan",
    "badge": "CHAVEIRO ESPECIALIZADO EM NISSAN",
    "heroTitle": "CHAVEIRO AUTOMOTIVO NISSAN",
    "heroSubtitle": "Atendimento móvel para abertura de carro Nissan sem danos, além de codificação e programação de chave presencial I-Key, chave canivete e chave codificada, confecção em caso de perda total e cópia de chave reserva com equipamentos especializados.",
    "technicalHighlight": "Atendimento especializado para toda a linha Nissan (como Kicks, Versa, Sentra, Frontier e demais modelos da marca) com garantia e teste completo no veículo.",
    "models": [
      "Kicks",
      "Versa",
      "Sentra",
      "Frontier",
      "March"
    ],
    "whatsappMessage": "Olá! Preciso de um chaveiro automotivo especializado em Nissan. Pode me ajudar? (Chaveiro VB)",
    "seoTitlePrefix": "Chaveiro Automotivo Nissan 24h | Abertura e Codificação de Chave",
    "seoDescription": "Chaveiro especializado em Nissan: atendimento móvel para abertura de Nissan trancado sem danos, codificação e programação de chave Nissan, perda total sem a original e chave reserva.",
    "images": [
      '/marcas/nissan/chaveiro_automotivo_4_.jpg',
      '/marcas/nissan/img-20251101-wa0021.jpg',
      '/marcas/nissan/img-20251101-wa0068.jpg',
      '/marcas/nissan/img-20251101-wa0071.jpg',
      ...GALLERY_IMAGES
    ],
    "videos": [],
    "testimonials": [
      {
        id: 1,
        name: 'Luciano Ramos',
        location: 'Anália Franco - SP',
        text: 'Tranquei a chave dentro do meu Kicks no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Luciano! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Iago Almeida',
        location: 'Jardins - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu Versa. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Iago! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Vitor Bittencourt',
        location: 'Pinheiros - SP',
        text: 'Perdi a única chave do meu Sentra e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Vitor! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Fabiano Moraes',
        location: 'Tatuapé - SP',
        text: 'Meu Frontier parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Fabiano! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Everton Pereira',
        location: 'Brooklin - SP',
        text: 'Fiz a cópia da chave reserva do meu Nissan March com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Everton! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Cléber Guimarães',
        location: 'Campo Belo - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu Kicks tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Cléber! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Fabiana Bittencourt',
        location: 'Aclimação - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem Nissan. Fizeram a programação da chave do meu Versa sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Fabiana! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Cláudio Silveira',
        location: 'Saúde - SP',
        text: 'A chave do meu Sentra quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Cláudio! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Gabriela Campos',
        location: 'Moema - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu Frontier. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Gabriela! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Edvaldo Torres',
        location: 'Vila Mariana - SP',
        text: 'Salvei o contato! Abriram meu Nissan March sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Edvaldo! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    "services": [
      {
        "title": "Abertura de Carro Nissan Sem Danos",
        "description": "Precisa abrir Nissan trancado ou destravar Nissan com a chave dentro? Nossa unidade móvel realiza abertura de veículo Nissan com ferramentas de precisão, sem riscar pintura ou danificar borrachas.",
        "highlights": [
          "Atendimento móvel para abertura",
          "Destravamento técnico sem riscos",
          "Plantão emergencial 24h"
        ]
      },
      {
        "title": "Codificação e Programação de Chave Nissan",
        "description": "Serviço completo para codificar chave Nissan e programar chave presencial I-Key, chave canivete e chave codificada com equipamentos especializados e teste completo no veículo.",
        "highlights": [
          "Equipamentos especializados",
          "Chave presencial, canivete e codificada",
          "Sem necessidade de guincho"
        ]
      },
      {
        "title": "Todas as Chaves Perdidas Nissan",
        "description": "Chave Nissan perdida? Se você perdeu a chave do Nissan, fazemos chave Nissan sem a original com procedimento seguro, desativando chaves perdidas do sistema.",
        "highlights": [
          "Confeccionar chave Nissan do zero",
          "Bloqueio de chave extraviada",
          "Segurança total para o veículo"
        ]
      },
      {
        "title": "Fazer Chave Reserva e Duplicar Chave Nissan",
        "description": "Evite emergências fazendo segunda via e cópia de chave codificada Nissan. Duplicamos sua chave com acabamento de padrão original, corte preciso e garantia.",
        "highlights": [
          "Cópia de chave codificada Nissan",
          "Segunda via de chave presencial",
          "Garantia de funcionamento"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Vocês fazem chave Nissan sem a original em caso de perda total?",
        "answer": "Sim. Em casos de todas as chaves perdidas Nissan, realizamos todo o procedimento técnico para confeccionar chave Nissan do zero, programar a nova chave e invalidar a chave perdida."
      },
      {
        "question": "É seguro contratar abertura de veículo Nissan trancado?",
        "answer": "Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir Nissan trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas."
      },
      {
        "question": "Quais modelos Nissan vocês atendem para codificação e chave reserva?",
        "answer": "Atendemos os principais modelos da linha: Kicks, Versa, Sentra, Frontier, March e outros modelos da montadora, tanto para abertura móvel quanto para duplicar chave Nissan e programar chave presencial ou canivete."
      },
      {
        "question": "Preciso levar o Nissan de guincho até uma concessionária?",
        "answer": "Não. Nosso chaveiro automotivo para Nissan avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico sem você depender de guincho para a concessionária."
      },
      {
        "question": "Como pedir um orçamento para fazer chave codificada Nissan?",
        "answer": "Para a abertura do carro vamos até você com atendimento móvel. Para codificação, segunda via ou confecção em perda total, basta informar modelo e ano pelo WhatsApp para passarmos o orçamento transparente."
      },
      {
        "question": "Vocês são concessionária oficial da Nissan?",
        "answer": "Não. Somos um chaveiro automotivo independente especializado em veículos Nissan nacionais e importados, oferecendo atendimento dedicado e ótimo custo-benefício."
      }
    ]
  },
  {
    "id": "ford",
    "slug": "chaveiro-ford",
    "path": "/chaveiro-ford",
    "name": "Ford",
    "badge": "CHAVEIRO ESPECIALIZADO EM FORD",
    "heroTitle": "CHAVEIRO AUTOMOTIVO FORD",
    "heroSubtitle": "Atendimento móvel para abertura de carro Ford sem danos, além de codificação e programação de chave presencial, chave canivete e chave codificada, confecção em caso de perda total e cópia de chave reserva com equipamentos especializados.",
    "technicalHighlight": "Atendimento especializado para toda a linha Ford (como Ranger, Territory, Bronco Sport, Maverick e demais modelos da marca) com garantia e teste completo no veículo.",
    "models": [
      "Ranger",
      "Territory",
      "Bronco Sport",
      "Maverick",
      "EcoSport",
      "Ka",
      "Mustang"
    ],
    "whatsappMessage": "Olá! Preciso de um chaveiro automotivo especializado em Ford. Pode me ajudar? (Chaveiro VB)",
    "seoTitlePrefix": "Chaveiro Automotivo Ford 24h | Abertura e Codificação de Chave",
    "seoDescription": "Chaveiro especializado em Ford: atendimento móvel para abertura de Ford trancado sem danos, codificação e programação de chave Ford, perda total sem a original e chave reserva.",
    "images": [
      '/marcas/ford/chaveiro_automotivo_11_.jpg',
      '/marcas/ford/chaveiro_automotivo_12_.jpg',
      '/marcas/ford/ford_mustang_1_.jpg',
      '/marcas/ford/ford_mustang_2_.jpg',
      '/marcas/ford/img-20251101-wa0044.jpg',
      '/marcas/ford/img-20251101-wa0045.jpg',
      '/marcas/ford/img-20251101-wa0055.jpg',
      '/marcas/ford/img-20251101-wa0125.jpg',
      ...GALLERY_IMAGES
    ],
    "videos": [],
    "testimonials": [
      {
        id: 1,
        name: 'Mário Macedo',
        location: 'Vila Mariana - SP',
        text: 'Tranquei a chave dentro do meu Ranger no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Mário! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Marcela Rezende',
        location: 'Santana - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu Territory. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Marcela! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Karen Ribeiro',
        location: 'Vila Olímpia - SP',
        text: 'Perdi a única chave do meu Bronco Sport e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Karen! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Gilmar Domingues',
        location: 'Alto de Pinheiros - SP',
        text: 'Meu Maverick parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Gilmar! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Danilo Nascimento',
        location: 'Lapa - SP',
        text: 'Fiz a cópia da chave reserva do meu Ford EcoSport com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Danilo! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Vera Viana',
        location: 'Bela Vista - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu Ka tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Vera! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Eduarda Xavier',
        location: 'Itaim Bibi - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem Ford. Fizeram a programação da chave do meu Mustang sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Eduarda! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Fausto Valente',
        location: 'Morumbi - SP',
        text: 'A chave do meu Ranger quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Fausto! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Carolina Tavares',
        location: 'Perdizes - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu Territory. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Carolina! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Otávio Bezerra',
        location: 'Higienópolis - SP',
        text: 'Salvei o contato! Abriram meu Ford Bronco Sport sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Otávio! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    "services": [
      {
        "title": "Abertura de Carro Ford Sem Danos",
        "description": "Precisa abrir Ford trancado ou destravar Ford com a chave dentro? Nossa unidade móvel realiza abertura de veículo Ford com ferramentas de precisão, sem riscar pintura ou danificar borrachas.",
        "highlights": [
          "Atendimento móvel para abertura",
          "Destravamento técnico sem riscos",
          "Plantão emergencial 24h"
        ]
      },
      {
        "title": "Codificação e Programação de Chave Ford",
        "description": "Serviço completo para codificar chave Ford e programar chave presencial, chave canivete e chave codificada com equipamentos especializados e teste completo no veículo.",
        "highlights": [
          "Equipamentos especializados",
          "Chave presencial, canivete e codificada",
          "Sem necessidade de guincho"
        ]
      },
      {
        "title": "Todas as Chaves Perdidas Ford",
        "description": "Chave Ford perdida? Se você perdeu a chave do Ford, fazemos chave Ford sem a original com procedimento seguro, desativando chaves perdidas do sistema.",
        "highlights": [
          "Confeccionar chave Ford do zero",
          "Bloqueio de chave extraviada",
          "Segurança total para o veículo"
        ]
      },
      {
        "title": "Fazer Chave Reserva e Duplicar Chave Ford",
        "description": "Evite emergências fazendo segunda via e cópia de chave codificada Ford. Duplicamos sua chave com acabamento de padrão original, corte preciso e garantia.",
        "highlights": [
          "Cópia de chave codificada Ford",
          "Segunda via de chave presencial",
          "Garantia de funcionamento"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Vocês fazem chave Ford sem a original em caso de perda total?",
        "answer": "Sim. Em casos de todas as chaves perdidas Ford, realizamos todo o procedimento técnico para confeccionar chave Ford do zero, programar a nova chave e invalidar a chave perdida."
      },
      {
        "question": "É seguro contratar abertura de veículo Ford trancado?",
        "answer": "Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir Ford trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas."
      },
      {
        "question": "Quais modelos Ford vocês atendem para codificação e chave reserva?",
        "answer": "Atendemos os principais modelos da linha: Ranger, Territory, Bronco Sport, Maverick, EcoSport, Ka, Mustang e outros modelos da montadora, tanto para abertura móvel quanto para duplicar chave Ford e programar chave presencial ou canivete."
      },
      {
        "question": "Preciso levar o Ford de guincho até uma concessionária?",
        "answer": "Não. Nosso chaveiro automotivo para Ford avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico sem você depender de guincho para a concessionária."
      },
      {
        "question": "Como pedir um orçamento para fazer chave codificada Ford?",
        "answer": "Para a abertura do carro vamos até você com atendimento móvel. Para codificação, segunda via ou confecção em perda total, basta informar modelo e ano pelo WhatsApp para passarmos o orçamento transparente."
      },
      {
        "question": "Vocês são concessionária oficial da Ford?",
        "answer": "Não. Somos um chaveiro automotivo independente especializado em veículos Ford nacionais e importados, oferecendo atendimento dedicado e ótimo custo-benefício."
      }
    ]
  },
  {
    "id": "hyundai",
    "slug": "chaveiro-hyundai",
    "path": "/chaveiro-hyundai",
    "name": "Hyundai",
    "badge": "CHAVEIRO ESPECIALIZADO EM HYUNDAI",
    "heroTitle": "CHAVEIRO AUTOMOTIVO HYUNDAI",
    "heroSubtitle": "Atendimento móvel para abertura de carro Hyundai sem danos, além de codificação e programação de chave presencial Smart Key, chave canivete e chave codificada, confecção em caso de perda total e cópia de chave reserva com equipamentos especializados.",
    "technicalHighlight": "Atendimento especializado para toda a linha Hyundai (como HB20, Creta, Tucson, ix35 e demais modelos da marca) com garantia e teste completo no veículo.",
    "models": [
      "HB20",
      "Creta",
      "Tucson",
      "ix35",
      "Santa Fe",
      "Azera"
    ],
    "whatsappMessage": "Olá! Preciso de um chaveiro automotivo especializado em Hyundai. Pode me ajudar? (Chaveiro VB)",
    "seoTitlePrefix": "Chaveiro Automotivo Hyundai 24h | Abertura e Codificação de Chave",
    "seoDescription": "Chaveiro especializado em Hyundai: atendimento móvel para abertura de Hyundai trancado sem danos, codificação e programação de chave Hyundai, perda total sem a original e chave reserva.",
    "images": [...GALLERY_IMAGES],
    "videos": [],
    "testimonials": [
      {
        id: 1,
        name: 'Arthur Bittencourt',
        location: 'Higienópolis - SP',
        text: 'Tranquei a chave dentro do meu HB20 no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Arthur! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Letícia Moraes',
        location: 'Paraíso - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu Creta. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Letícia! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Galvão Koury',
        location: 'Anália Franco - SP',
        text: 'Perdi a única chave do meu Tucson e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Galvão! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Evaldo Leite',
        location: 'Jardins - SP',
        text: 'Meu ix35 parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Evaldo! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Vera Aguiar',
        location: 'Pinheiros - SP',
        text: 'Fiz a cópia da chave reserva do meu Hyundai Santa Fe com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Vera! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Pedro Sampaio',
        location: 'Tatuapé - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu Azera tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Pedro! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Júlio Santana',
        location: 'Brooklin - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem Hyundai. Fizeram a programação da chave do meu HB20 sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Júlio! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Carmo Junqueira',
        location: 'Campo Belo - SP',
        text: 'A chave do meu Creta quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Carmo! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Ítalo Campos',
        location: 'Aclimação - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu Tucson. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Ítalo! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Sabrina Rezende',
        location: 'Saúde - SP',
        text: 'Salvei o contato! Abriram meu Hyundai ix35 sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Sabrina! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    "services": [
      {
        "title": "Abertura de Carro Hyundai Sem Danos",
        "description": "Precisa abrir Hyundai trancado ou destravar Hyundai com a chave dentro? Nossa unidade móvel realiza abertura de veículo Hyundai com ferramentas de precisão, sem riscar pintura ou danificar borrachas.",
        "highlights": [
          "Atendimento móvel para abertura",
          "Destravamento técnico sem riscos",
          "Plantão emergencial 24h"
        ]
      },
      {
        "title": "Codificação e Programação de Chave Hyundai",
        "description": "Serviço completo para codificar chave Hyundai e programar chave presencial Smart Key, chave canivete e chave codificada com equipamentos especializados e teste completo no veículo.",
        "highlights": [
          "Equipamentos especializados",
          "Chave presencial, canivete e codificada",
          "Sem necessidade de guincho"
        ]
      },
      {
        "title": "Todas as Chaves Perdidas Hyundai",
        "description": "Chave Hyundai perdida? Se você perdeu a chave do Hyundai, fazemos chave Hyundai sem a original com procedimento seguro, desativando chaves perdidas do sistema.",
        "highlights": [
          "Confeccionar chave Hyundai do zero",
          "Bloqueio de chave extraviada",
          "Segurança total para o veículo"
        ]
      },
      {
        "title": "Fazer Chave Reserva e Duplicar Chave Hyundai",
        "description": "Evite emergências fazendo segunda via e cópia de chave codificada Hyundai. Duplicamos sua chave com acabamento de padrão original, corte preciso e garantia.",
        "highlights": [
          "Cópia de chave codificada Hyundai",
          "Segunda via de chave presencial",
          "Garantia de funcionamento"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Vocês fazem chave Hyundai sem a original em caso de perda total?",
        "answer": "Sim. Em casos de todas as chaves perdidas Hyundai, realizamos todo o procedimento técnico para confeccionar chave Hyundai do zero, programar a nova chave e invalidar a chave perdida."
      },
      {
        "question": "É seguro contratar abertura de veículo Hyundai trancado?",
        "answer": "Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir Hyundai trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas."
      },
      {
        "question": "Quais modelos Hyundai vocês atendem para codificação e chave reserva?",
        "answer": "Atendemos os principais modelos da linha: HB20, Creta, Tucson, ix35, Santa Fe, Azera e outros modelos da montadora, tanto para abertura móvel quanto para duplicar chave Hyundai e programar chave presencial ou canivete."
      },
      {
        "question": "Preciso levar o Hyundai de guincho até uma concessionária?",
        "answer": "Não. Nosso chaveiro automotivo para Hyundai avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico sem você depender de guincho para a concessionária."
      },
      {
        "question": "Como pedir um orçamento para fazer chave codificada Hyundai?",
        "answer": "Para a abertura do carro vamos até você com atendimento móvel. Para codificação, segunda via ou confecção em perda total, basta informar modelo e ano pelo WhatsApp para passarmos o orçamento transparente."
      },
      {
        "question": "Vocês são concessionária oficial da Hyundai?",
        "answer": "Não. Somos um chaveiro automotivo independente especializado em veículos Hyundai nacionais e importados, oferecendo atendimento dedicado e ótimo custo-benefício."
      }
    ]
  },
  {
    "id": "chery",
    "slug": "chaveiro-chery",
    "path": "/chaveiro-chery",
    "name": "Chery",
    "badge": "CHAVEIRO ESPECIALIZADO EM CHERY",
    "heroTitle": "CHAVEIRO AUTOMOTIVO CHERY",
    "heroSubtitle": "Atendimento móvel para abertura de carro Chery sem danos, além de codificação e programação de chave presencial Smart Key e chave codificada Caoa Chery, confecção em caso de perda total e cópia de chave reserva com equipamentos especializados.",
    "technicalHighlight": "Atendimento especializado para toda a linha Chery (como Tiggo 5x, Tiggo 7, Tiggo 8, Arrizo 6 e demais modelos da marca) com garantia e teste completo no veículo.",
    "models": [
      "Tiggo 5x",
      "Tiggo 7",
      "Tiggo 8",
      "Arrizo 6",
      "iCar"
    ],
    "whatsappMessage": "Olá! Preciso de um chaveiro automotivo especializado em Chery. Pode me ajudar? (Chaveiro VB)",
    "seoTitlePrefix": "Chaveiro Automotivo Chery 24h | Abertura e Codificação de Chave",
    "seoDescription": "Chaveiro especializado em Chery: atendimento móvel para abertura de Chery trancado sem danos, codificação e programação de chave Chery, perda total sem a original e chave reserva.",
    "images": [...GALLERY_IMAGES],
    "videos": [],
    "testimonials": [
      {
        id: 1,
        name: 'Valéria Tavares',
        location: 'Saúde - SP',
        text: 'Tranquei a chave dentro do meu Tiggo 5x no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Valéria! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Mauro Franco',
        location: 'Moema - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu Tiggo 7. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Mauro! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Estevão Dias',
        location: 'Vila Mariana - SP',
        text: 'Perdi a única chave do meu Tiggo 8 e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Estevão! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Alexandre Haddad',
        location: 'Santana - SP',
        text: 'Meu Arrizo 6 parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Alexandre! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Félix Tavares',
        location: 'Vila Olímpia - SP',
        text: 'Fiz a cópia da chave reserva do meu Chery iCar com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Félix! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Nádia Esteves',
        location: 'Alto de Pinheiros - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu Tiggo 5x tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Nádia! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Yuri Almeida',
        location: 'Lapa - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem Chery. Fizeram a programação da chave do meu Tiggo 7 sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Yuri! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Silvia Peixoto',
        location: 'Bela Vista - SP',
        text: 'A chave do meu Tiggo 8 quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Silvia! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Cláudio Rezende',
        location: 'Itaim Bibi - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu Arrizo 6. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Cláudio! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Gisele Barbosa',
        location: 'Morumbi - SP',
        text: 'Salvei o contato! Abriram meu Chery iCar sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Gisele! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    "services": [
      {
        "title": "Abertura de Carro Chery Sem Danos",
        "description": "Precisa abrir Chery trancado ou destravar Chery com a chave dentro? Nossa unidade móvel realiza abertura de veículo Chery com ferramentas de precisão, sem riscar pintura ou danificar borrachas.",
        "highlights": [
          "Atendimento móvel para abertura",
          "Destravamento técnico sem riscos",
          "Plantão emergencial 24h"
        ]
      },
      {
        "title": "Codificação e Programação de Chave Chery",
        "description": "Serviço completo para codificar chave Chery e programar chave presencial Smart Key e chave codificada Caoa Chery com equipamentos especializados e teste completo no veículo.",
        "highlights": [
          "Equipamentos especializados",
          "Chave presencial, canivete e codificada",
          "Sem necessidade de guincho"
        ]
      },
      {
        "title": "Todas as Chaves Perdidas Chery",
        "description": "Chave Chery perdida? Se você perdeu a chave do Chery, fazemos chave Chery sem a original com procedimento seguro, desativando chaves perdidas do sistema.",
        "highlights": [
          "Confeccionar chave Chery do zero",
          "Bloqueio de chave extraviada",
          "Segurança total para o veículo"
        ]
      },
      {
        "title": "Fazer Chave Reserva e Duplicar Chave Chery",
        "description": "Evite emergências fazendo segunda via e cópia de chave codificada Chery. Duplicamos sua chave com acabamento de padrão original, corte preciso e garantia.",
        "highlights": [
          "Cópia de chave codificada Chery",
          "Segunda via de chave presencial",
          "Garantia de funcionamento"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Vocês fazem chave Chery sem a original em caso de perda total?",
        "answer": "Sim. Em casos de todas as chaves perdidas Chery, realizamos todo o procedimento técnico para confeccionar chave Chery do zero, programar a nova chave e invalidar a chave perdida."
      },
      {
        "question": "É seguro contratar abertura de veículo Chery trancado?",
        "answer": "Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir Chery trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas."
      },
      {
        "question": "Quais modelos Chery vocês atendem para codificação e chave reserva?",
        "answer": "Atendemos os principais modelos da linha: Tiggo 5x, Tiggo 7, Tiggo 8, Arrizo 6, iCar e outros modelos da montadora, tanto para abertura móvel quanto para duplicar chave Chery e programar chave presencial ou canivete."
      },
      {
        "question": "Preciso levar o Chery de guincho até uma concessionária?",
        "answer": "Não. Nosso chaveiro automotivo para Chery avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico sem você depender de guincho para a concessionária."
      },
      {
        "question": "Como pedir um orçamento para fazer chave codificada Chery?",
        "answer": "Para a abertura do carro vamos até você com atendimento móvel. Para codificação, segunda via ou confecção em perda total, basta informar modelo e ano pelo WhatsApp para passarmos o orçamento transparente."
      },
      {
        "question": "Vocês são concessionária oficial da Chery?",
        "answer": "Não. Somos um chaveiro automotivo independente especializado em veículos Chery nacionais e importados, oferecendo atendimento dedicado e ótimo custo-benefício."
      }
    ]
  },
  {
    "id": "lexus",
    "slug": "chaveiro-lexus",
    "path": "/chaveiro-lexus",
    "name": "Lexus",
    "badge": "CHAVEIRO ESPECIALIZADO EM LEXUS",
    "heroTitle": "CHAVEIRO AUTOMOTIVO LEXUS",
    "heroSubtitle": "Atendimento móvel para abertura de carro Lexus sem danos, além de codificação e programação de chave presencial Smart Key Lexus, confecção em caso de perda total e cópia de chave reserva com equipamentos especializados.",
    "technicalHighlight": "Atendimento especializado para toda a linha Lexus (como UX 250h, NX 350h, RX 500h, ES 300h e demais modelos da marca) com garantia e teste completo no veículo.",
    "models": [
      "UX 250h",
      "NX 350h",
      "RX 500h",
      "ES 300h",
      "CT 200h"
    ],
    "whatsappMessage": "Olá! Preciso de um chaveiro automotivo especializado em Lexus. Pode me ajudar? (Chaveiro VB)",
    "seoTitlePrefix": "Chaveiro Automotivo Lexus 24h | Abertura e Codificação de Chave",
    "seoDescription": "Chaveiro especializado em Lexus: atendimento móvel para abertura de Lexus trancado sem danos, codificação e programação de chave Lexus, perda total sem a original e chave reserva.",
    "images": [...GALLERY_IMAGES],
    "videos": [],
    "testimonials": [
      {
        id: 1,
        name: 'Pablo Gomes',
        location: 'Morumbi - SP',
        text: 'Tranquei a chave dentro do meu UX 250h no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Pablo! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Patrícia Neves',
        location: 'Perdizes - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu NX 350h. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Patrícia! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Rosa Vasconcelos',
        location: 'Higienópolis - SP',
        text: 'Perdi a única chave do meu RX 500h e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Rosa! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Arthur Esteves',
        location: 'Paraíso - SP',
        text: 'Meu ES 300h parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Arthur! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Natália Macedo',
        location: 'Anália Franco - SP',
        text: 'Fiz a cópia da chave reserva do meu Lexus CT 200h com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Natália! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Alice Moraes',
        location: 'Jardins - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu UX 250h tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Alice! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Rafaela Henriques',
        location: 'Pinheiros - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem Lexus. Fizeram a programação da chave do meu NX 350h sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Rafaela! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Karina Viana',
        location: 'Tatuapé - SP',
        text: 'A chave do meu RX 500h quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Karina! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Aroldo Aguiar',
        location: 'Brooklin - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu ES 300h. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Aroldo! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Fernando Vasconcelos',
        location: 'Campo Belo - SP',
        text: 'Salvei o contato! Abriram meu Lexus CT 200h sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Fernando! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    "services": [
      {
        "title": "Abertura de Carro Lexus Sem Danos",
        "description": "Precisa abrir Lexus trancado ou destravar Lexus com a chave dentro? Nossa unidade móvel realiza abertura de veículo Lexus com ferramentas de precisão, sem riscar pintura ou danificar borrachas.",
        "highlights": [
          "Atendimento móvel para abertura",
          "Destravamento técnico sem riscos",
          "Plantão emergencial 24h"
        ]
      },
      {
        "title": "Codificação e Programação de Chave Lexus",
        "description": "Serviço completo para codificar chave Lexus e programar chave presencial Smart Key Lexus com equipamentos especializados e teste completo no veículo.",
        "highlights": [
          "Equipamentos especializados",
          "Chave presencial, canivete e codificada",
          "Sem necessidade de guincho"
        ]
      },
      {
        "title": "Todas as Chaves Perdidas Lexus",
        "description": "Chave Lexus perdida? Se você perdeu a chave do Lexus, fazemos chave Lexus sem a original com procedimento seguro, desativando chaves perdidas do sistema.",
        "highlights": [
          "Confeccionar chave Lexus do zero",
          "Bloqueio de chave extraviada",
          "Segurança total para o veículo"
        ]
      },
      {
        "title": "Fazer Chave Reserva e Duplicar Chave Lexus",
        "description": "Evite emergências fazendo segunda via e cópia de chave codificada Lexus. Duplicamos sua chave com acabamento de padrão original, corte preciso e garantia.",
        "highlights": [
          "Cópia de chave codificada Lexus",
          "Segunda via de chave presencial",
          "Garantia de funcionamento"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Vocês fazem chave Lexus sem a original em caso de perda total?",
        "answer": "Sim. Em casos de todas as chaves perdidas Lexus, realizamos todo o procedimento técnico para confeccionar chave Lexus do zero, programar a nova chave e invalidar a chave perdida."
      },
      {
        "question": "É seguro contratar abertura de veículo Lexus trancado?",
        "answer": "Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir Lexus trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas."
      },
      {
        "question": "Quais modelos Lexus vocês atendem para codificação e chave reserva?",
        "answer": "Atendemos os principais modelos da linha: UX 250h, NX 350h, RX 500h, ES 300h, CT 200h e outros modelos da montadora, tanto para abertura móvel quanto para duplicar chave Lexus e programar chave presencial ou canivete."
      },
      {
        "question": "Preciso levar o Lexus de guincho até uma concessionária?",
        "answer": "Não. Nosso chaveiro automotivo para Lexus avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico sem você depender de guincho para a concessionária."
      },
      {
        "question": "Como pedir um orçamento para fazer chave codificada Lexus?",
        "answer": "Para a abertura do carro vamos até você com atendimento móvel. Para codificação, segunda via ou confecção em perda total, basta informar modelo e ano pelo WhatsApp para passarmos o orçamento transparente."
      },
      {
        "question": "Vocês são concessionária oficial da Lexus?",
        "answer": "Não. Somos um chaveiro automotivo independente especializado em veículos Lexus nacionais e importados, oferecendo atendimento dedicado e ótimo custo-benefício."
      }
    ]
  },
  {
    "id": "chevrolet",
    "slug": "chaveiro-chevrolet",
    "path": "/chaveiro-chevrolet",
    "name": "Chevrolet",
    "badge": "CHAVEIRO ESPECIALIZADO EM CHEVROLET",
    "heroTitle": "CHAVEIRO AUTOMOTIVO CHEVROLET",
    "heroSubtitle": "Atendimento móvel para abertura de carro Chevrolet sem danos, além de codificação e programação de chave presencial, chave canivete e chave codificada, confecção em caso de perda total e cópia de chave reserva com equipamentos especializados.",
    "technicalHighlight": "Atendimento especializado para toda a linha Chevrolet (como Onix, Tracker, Cruze, S10 e demais modelos da marca) com garantia e teste completo no veículo.",
    "models": [
      "Onix",
      "Tracker",
      "Cruze",
      "S10",
      "Spin",
      "Equinox",
      "Trailblazer"
    ],
    "whatsappMessage": "Olá! Preciso de um chaveiro automotivo especializado em Chevrolet. Pode me ajudar? (Chaveiro VB)",
    "seoTitlePrefix": "Chaveiro Automotivo Chevrolet 24h | Abertura e Codificação de Chave",
    "seoDescription": "Chaveiro especializado em Chevrolet: atendimento móvel para abertura de Chevrolet trancado sem danos, codificação e programação de chave Chevrolet, perda total sem a original e chave reserva.",
    "images": [
      '/marcas/chevrolet/img-20251101-wa0046.jpg',
      '/marcas/chevrolet/img-20251101-wa0113.jpg',
      '/marcas/chevrolet/img-20251101-wa0117.jpg',
      '/marcas/chevrolet/screenshot_1.jpg',
      ...GALLERY_IMAGES
    ],
    "videos": [],
    "testimonials": [
      {
        id: 1,
        name: 'Rosa Moraes',
        location: 'Campo Belo - SP',
        text: 'Tranquei a chave dentro do meu Onix no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Rosa! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Ingrid Viana',
        location: 'Aclimação - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu Tracker. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Ingrid! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Altair Ferreira',
        location: 'Saúde - SP',
        text: 'Perdi a única chave do meu Cruze e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Altair! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Raquel Guimarães',
        location: 'Moema - SP',
        text: 'Meu S10 parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Raquel! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Eliel Tavares',
        location: 'Vila Mariana - SP',
        text: 'Fiz a cópia da chave reserva do meu Chevrolet Spin com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Eliel! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Karina Ribeiro',
        location: 'Santana - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu Equinox tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Karina! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Caio Santana',
        location: 'Vila Olímpia - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem Chevrolet. Fizeram a programação da chave do meu Trailblazer sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Caio! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Arnaldo Koury',
        location: 'Alto de Pinheiros - SP',
        text: 'A chave do meu Onix quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Arnaldo! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Eliane Almeida',
        location: 'Lapa - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu Tracker. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Eliane! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Gideon Vasconcelos',
        location: 'Bela Vista - SP',
        text: 'Salvei o contato! Abriram meu Chevrolet Cruze sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Gideon! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    "services": [
      {
        "title": "Abertura de Carro Chevrolet Sem Danos",
        "description": "Precisa abrir Chevrolet trancado ou destravar Chevrolet com a chave dentro? Nossa unidade móvel realiza abertura de veículo Chevrolet com ferramentas de precisão, sem riscar pintura ou danificar borrachas.",
        "highlights": [
          "Atendimento móvel para abertura",
          "Destravamento técnico sem riscos",
          "Plantão emergencial 24h"
        ]
      },
      {
        "title": "Codificação e Programação de Chave Chevrolet",
        "description": "Serviço completo para codificar chave Chevrolet e programar chave presencial, chave canivete e chave codificada com equipamentos especializados e teste completo no veículo.",
        "highlights": [
          "Equipamentos especializados",
          "Chave presencial, canivete e codificada",
          "Sem necessidade de guincho"
        ]
      },
      {
        "title": "Todas as Chaves Perdidas Chevrolet",
        "description": "Chave Chevrolet perdida? Se você perdeu a chave do Chevrolet, fazemos chave Chevrolet sem a original com procedimento seguro, desativando chaves perdidas do sistema.",
        "highlights": [
          "Confeccionar chave Chevrolet do zero",
          "Bloqueio de chave extraviada",
          "Segurança total para o veículo"
        ]
      },
      {
        "title": "Fazer Chave Reserva e Duplicar Chave Chevrolet",
        "description": "Evite emergências fazendo segunda via e cópia de chave codificada Chevrolet. Duplicamos sua chave com acabamento de padrão original, corte preciso e garantia.",
        "highlights": [
          "Cópia de chave codificada Chevrolet",
          "Segunda via de chave presencial",
          "Garantia de funcionamento"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Vocês fazem chave Chevrolet sem a original em caso de perda total?",
        "answer": "Sim. Em casos de todas as chaves perdidas Chevrolet, realizamos todo o procedimento técnico para confeccionar chave Chevrolet do zero, programar a nova chave e invalidar a chave perdida."
      },
      {
        "question": "É seguro contratar abertura de veículo Chevrolet trancado?",
        "answer": "Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir Chevrolet trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas."
      },
      {
        "question": "Quais modelos Chevrolet vocês atendem para codificação e chave reserva?",
        "answer": "Atendemos os principais modelos da linha: Onix, Tracker, Cruze, S10, Spin, Equinox, Trailblazer e outros modelos da montadora, tanto para abertura móvel quanto para duplicar chave Chevrolet e programar chave presencial ou canivete."
      },
      {
        "question": "Preciso levar o Chevrolet de guincho até uma concessionária?",
        "answer": "Não. Nosso chaveiro automotivo para Chevrolet avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico sem você depender de guincho para a concessionária."
      },
      {
        "question": "Como pedir um orçamento para fazer chave codificada Chevrolet?",
        "answer": "Para a abertura do carro vamos até você com atendimento móvel. Para codificação, segunda via ou confecção em perda total, basta informar modelo e ano pelo WhatsApp para passarmos o orçamento transparente."
      },
      {
        "question": "Vocês são concessionária oficial da Chevrolet?",
        "answer": "Não. Somos um chaveiro automotivo independente especializado em veículos Chevrolet nacionais e importados, oferecendo atendimento dedicado e ótimo custo-benefício."
      }
    ]
  },
  {
    "id": "renault",
    "slug": "chaveiro-renault",
    "path": "/chaveiro-renault",
    "name": "Renault",
    "badge": "CHAVEIRO ESPECIALIZADO EM RENAULT",
    "heroTitle": "CHAVEIRO AUTOMOTIVO RENAULT",
    "heroSubtitle": "Atendimento móvel para abertura de carro Renault sem danos, além de codificação e programação de cartão presencial Renault, chave canivete e chave codificada, confecção em caso de perda total e cópia de chave reserva com equipamentos especializados.",
    "technicalHighlight": "Atendimento especializado para toda a linha Renault (como Kwid, Sandero, Logan, Duster e demais modelos da marca) com garantia e teste completo no veículo.",
    "models": [
      "Kwid",
      "Sandero",
      "Logan",
      "Duster",
      "Oroch",
      "Captur",
      "Kardian",
      "Megane E-Tech"
    ],
    "whatsappMessage": "Olá! Preciso de um chaveiro automotivo especializado em Renault. Pode me ajudar? (Chaveiro VB)",
    "seoTitlePrefix": "Chaveiro Automotivo Renault 24h | Abertura e Codificação de Chave",
    "seoDescription": "Chaveiro especializado em Renault: atendimento móvel para abertura de Renault trancado sem danos, codificação e programação de chave Renault, perda total sem a original e chave reserva.",
    "images": [
      '/marcas/renault/img-20251101-wa0054.jpg',
      '/marcas/renault/img-20251101-wa0065.jpg',
      '/marcas/renault/img-20251101-wa0074.jpg',
      '/marcas/renault/img-20251101-wa0106.jpg',
      '/marcas/renault/img-20251101-wa0123.jpg',
      '/marcas/renault/whatsapp_image_2026-07-07_at_13.33.03_1_.jpg',
      ...GALLERY_IMAGES
    ],
    "videos": [],
    "testimonials": [
      {
        id: 1,
        name: 'Mônica Torres',
        location: 'Bela Vista - SP',
        text: 'Tranquei a chave dentro do meu Kwid no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Mônica! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Ivan Dantas',
        location: 'Itaim Bibi - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu Sandero. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Ivan! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Paula Silveira',
        location: 'Morumbi - SP',
        text: 'Perdi a única chave do meu Logan e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Paula! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Viviane Moraes',
        location: 'Perdizes - SP',
        text: 'Meu Duster parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Viviane! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Murilo Ibrahim',
        location: 'Higienópolis - SP',
        text: 'Fiz a cópia da chave reserva do meu Renault Oroch com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Murilo! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Nicole Coelho',
        location: 'Paraíso - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu Captur tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Nicole! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Luciana Rezende',
        location: 'Anália Franco - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem Renault. Fizeram a programação da chave do meu Kardian sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Luciana! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Leonardo Zanetti',
        location: 'Jardins - SP',
        text: 'A chave do meu Megane E-Tech quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Leonardo! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Wesley Peixoto',
        location: 'Pinheiros - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu Kwid. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Wesley! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Adriano Torres',
        location: 'Tatuapé - SP',
        text: 'Salvei o contato! Abriram meu Renault Sandero sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Adriano! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    "services": [
      {
        "title": "Abertura de Carro Renault Sem Danos",
        "description": "Precisa abrir Renault trancado ou destravar Renault com a chave dentro? Nossa unidade móvel realiza abertura de veículo Renault com ferramentas de precisão, sem riscar pintura ou danificar borrachas.",
        "highlights": [
          "Atendimento móvel para abertura",
          "Destravamento técnico sem riscos",
          "Plantão emergencial 24h"
        ]
      },
      {
        "title": "Codificação e Programação de Chave Renault",
        "description": "Serviço completo para codificar chave Renault e programar cartão presencial Renault, chave canivete e chave codificada com equipamentos especializados e teste completo no veículo.",
        "highlights": [
          "Equipamentos especializados",
          "Chave presencial, canivete e codificada",
          "Sem necessidade de guincho"
        ]
      },
      {
        "title": "Todas as Chaves Perdidas Renault",
        "description": "Chave Renault perdida? Se você perdeu a chave do Renault, fazemos chave Renault sem a original com procedimento seguro, desativando chaves perdidas do sistema.",
        "highlights": [
          "Confeccionar chave Renault do zero",
          "Bloqueio de chave extraviada",
          "Segurança total para o veículo"
        ]
      },
      {
        "title": "Fazer Chave Reserva e Duplicar Chave Renault",
        "description": "Evite emergências fazendo segunda via e cópia de chave codificada Renault. Duplicamos sua chave com acabamento de padrão original, corte preciso e garantia.",
        "highlights": [
          "Cópia de chave codificada Renault",
          "Segunda via de chave presencial",
          "Garantia de funcionamento"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Vocês fazem chave Renault sem a original em caso de perda total?",
        "answer": "Sim. Em casos de todas as chaves perdidas Renault, realizamos todo o procedimento técnico para confeccionar chave Renault do zero, programar a nova chave e invalidar a chave perdida."
      },
      {
        "question": "É seguro contratar abertura de veículo Renault trancado?",
        "answer": "Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir Renault trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas."
      },
      {
        "question": "Quais modelos Renault vocês atendem para codificação e chave reserva?",
        "answer": "Atendemos os principais modelos da linha: Kwid, Sandero, Logan, Duster, Oroch, Captur, Kardian, Megane E-Tech e outros modelos da montadora, tanto para abertura móvel quanto para duplicar chave Renault e programar chave presencial ou canivete."
      },
      {
        "question": "Preciso levar o Renault de guincho até uma concessionária?",
        "answer": "Não. Nosso chaveiro automotivo para Renault avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico sem você depender de guincho para a concessionária."
      },
      {
        "question": "Como pedir um orçamento para fazer chave codificada Renault?",
        "answer": "Para a abertura do carro vamos até você com atendimento móvel. Para codificação, segunda via ou confecção em perda total, basta informar modelo e ano pelo WhatsApp para passarmos o orçamento transparente."
      },
      {
        "question": "Vocês são concessionária oficial da Renault?",
        "answer": "Não. Somos um chaveiro automotivo independente especializado em veículos Renault nacionais e importados, oferecendo atendimento dedicado e ótimo custo-benefício."
      }
    ]
  },
  {
    "id": "geely",
    "slug": "chaveiro-geely",
    "path": "/chaveiro-geely",
    "name": "Geely",
    "badge": "CHAVEIRO ESPECIALIZADO EM GEELY",
    "heroTitle": "CHAVEIRO AUTOMOTIVO GEELY",
    "heroSubtitle": "Atendimento móvel para abertura de carro Geely sem danos, além de codificação e programação de chave presencial Smart Key e chave codificada, confecção em caso de perda total e cópia de chave reserva com equipamentos especializados.",
    "technicalHighlight": "Atendimento especializado para toda a linha Geely (como EX5, Geometry C, Coolray, Azkarra e demais modelos da marca) com garantia e teste completo no veículo.",
    "models": [
      "EX5",
      "Geometry C",
      "Coolray",
      "Azkarra",
      "EC7"
    ],
    "whatsappMessage": "Olá! Preciso de um chaveiro automotivo especializado em Geely. Pode me ajudar? (Chaveiro VB)",
    "seoTitlePrefix": "Chaveiro Automotivo Geely 24h | Abertura e Codificação de Chave",
    "seoDescription": "Chaveiro especializado em Geely: atendimento móvel para abertura de Geely trancado sem danos, codificação e programação de chave Geely, perda total sem a original e chave reserva.",
    "images": [...GALLERY_IMAGES],
    "videos": [],
    "testimonials": [
      {
        id: 1,
        name: 'Arnaldo Tavares',
        location: 'Tatuapé - SP',
        text: 'Tranquei a chave dentro do meu EX5 no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Arnaldo! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Lorena Koury',
        location: 'Brooklin - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu Geometry C. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Lorena! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Damião Coelho',
        location: 'Campo Belo - SP',
        text: 'Perdi a única chave do meu Coolray e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Damião! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Tamires Uchoa',
        location: 'Aclimação - SP',
        text: 'Meu Azkarra parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Tamires! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Daniela Cardoso',
        location: 'Saúde - SP',
        text: 'Fiz a cópia da chave reserva do meu Geely EC7 com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Daniela! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Carmo Bezerra',
        location: 'Moema - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu EX5 tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Carmo! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Gaspar Machado',
        location: 'Vila Mariana - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem Geely. Fizeram a programação da chave do meu Geometry C sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Gaspar! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Altair Fagundes',
        location: 'Santana - SP',
        text: 'A chave do meu Coolray quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Altair! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Augusto Amaral',
        location: 'Vila Olímpia - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu Azkarra. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Augusto! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Eurico Duarte',
        location: 'Alto de Pinheiros - SP',
        text: 'Salvei o contato! Abriram meu Geely EC7 sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Eurico! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    "services": [
      {
        "title": "Abertura de Carro Geely Sem Danos",
        "description": "Precisa abrir Geely trancado ou destravar Geely com a chave dentro? Nossa unidade móvel realiza abertura de veículo Geely com ferramentas de precisão, sem riscar pintura ou danificar borrachas.",
        "highlights": [
          "Atendimento móvel para abertura",
          "Destravamento técnico sem riscos",
          "Plantão emergencial 24h"
        ]
      },
      {
        "title": "Codificação e Programação de Chave Geely",
        "description": "Serviço completo para codificar chave Geely e programar chave presencial Smart Key e chave codificada com equipamentos especializados e teste completo no veículo.",
        "highlights": [
          "Equipamentos especializados",
          "Chave presencial, canivete e codificada",
          "Sem necessidade de guincho"
        ]
      },
      {
        "title": "Todas as Chaves Perdidas Geely",
        "description": "Chave Geely perdida? Se você perdeu a chave do Geely, fazemos chave Geely sem a original com procedimento seguro, desativando chaves perdidas do sistema.",
        "highlights": [
          "Confeccionar chave Geely do zero",
          "Bloqueio de chave extraviada",
          "Segurança total para o veículo"
        ]
      },
      {
        "title": "Fazer Chave Reserva e Duplicar Chave Geely",
        "description": "Evite emergências fazendo segunda via e cópia de chave codificada Geely. Duplicamos sua chave com acabamento de padrão original, corte preciso e garantia.",
        "highlights": [
          "Cópia de chave codificada Geely",
          "Segunda via de chave presencial",
          "Garantia de funcionamento"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Vocês fazem chave Geely sem a original em caso de perda total?",
        "answer": "Sim. Em casos de todas as chaves perdidas Geely, realizamos todo o procedimento técnico para confeccionar chave Geely do zero, programar a nova chave e invalidar a chave perdida."
      },
      {
        "question": "É seguro contratar abertura de veículo Geely trancado?",
        "answer": "Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir Geely trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas."
      },
      {
        "question": "Quais modelos Geely vocês atendem para codificação e chave reserva?",
        "answer": "Atendemos os principais modelos da linha: EX5, Geometry C, Coolray, Azkarra, EC7 e outros modelos da montadora, tanto para abertura móvel quanto para duplicar chave Geely e programar chave presencial ou canivete."
      },
      {
        "question": "Preciso levar o Geely de guincho até uma concessionária?",
        "answer": "Não. Nosso chaveiro automotivo para Geely avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico sem você depender de guincho para a concessionária."
      },
      {
        "question": "Como pedir um orçamento para fazer chave codificada Geely?",
        "answer": "Para a abertura do carro vamos até você com atendimento móvel. Para codificação, segunda via ou confecção em perda total, basta informar modelo e ano pelo WhatsApp para passarmos o orçamento transparente."
      },
      {
        "question": "Vocês são concessionária oficial da Geely?",
        "answer": "Não. Somos um chaveiro automotivo independente especializado em veículos Geely nacionais e importados, oferecendo atendimento dedicado e ótimo custo-benefício."
      }
    ]
  },
  {
    "id": "fiat",
    "slug": "chaveiro-fiat",
    "path": "/chaveiro-fiat",
    "name": "Fiat",
    "badge": "CHAVEIRO ESPECIALIZADO EM FIAT",
    "heroTitle": "CHAVEIRO AUTOMOTIVO FIAT",
    "heroSubtitle": "Atendimento móvel para abertura de carro Fiat sem danos, além de codificação e programação de chave presencial Keyless, chave canivete e chave codificada, confecção em caso de perda total e cópia de chave reserva com equipamentos especializados.",
    "technicalHighlight": "Atendimento especializado para toda a linha Fiat (como Pulse, Fastback, Toro, Strada e demais modelos da marca) com garantia e teste completo no veículo.",
    "models": [
      "Pulse",
      "Fastback",
      "Toro",
      "Strada",
      "Argo",
      "Cronos",
      "Mobi"
    ],
    "whatsappMessage": "Olá! Preciso de um chaveiro automotivo especializado em Fiat. Pode me ajudar? (Chaveiro VB)",
    "seoTitlePrefix": "Chaveiro Automotivo Fiat 24h | Abertura e Codificação de Chave",
    "seoDescription": "Chaveiro especializado em Fiat: atendimento móvel para abertura de Fiat trancado sem danos, codificação e programação de chave Fiat, perda total sem a original e chave reserva.",
    "images": [
      '/marcas/fiat/screenshot_2.jpg',
      '/marcas/fiat/whatsapp_image_2026-07-07_at_13.33.09_1_.jpg',
      '/marcas/fiat/whatsapp_image_2026-07-07_at_13.33.09.jpg',
      ...GALLERY_IMAGES
    ],
    "videos": [],
    "testimonials": [
      {
        id: 1,
        name: 'Zilton Henriques',
        location: 'Alto de Pinheiros - SP',
        text: 'Tranquei a chave dentro do meu Pulse no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Zilton! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Damião Valente',
        location: 'Lapa - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu Fastback. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Damião! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Sabrina Junqueira',
        location: 'Bela Vista - SP',
        text: 'Perdi a única chave do meu Toro e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Sabrina! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Augusto Duarte',
        location: 'Itaim Bibi - SP',
        text: 'Meu Strada parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Augusto! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Diógenes Dantas',
        location: 'Morumbi - SP',
        text: 'Fiz a cópia da chave reserva do meu Fiat Argo com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Diógenes! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Karina Teixeira',
        location: 'Perdizes - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu Cronos tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Karina! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Ítalo Pacheco',
        location: 'Higienópolis - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem Fiat. Fizeram a programação da chave do meu Mobi sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Ítalo! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Giovanna Ferreira',
        location: 'Paraíso - SP',
        text: 'A chave do meu Pulse quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Giovanna! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Guilherme Amaral',
        location: 'Anália Franco - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu Fastback. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Guilherme! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Sabrina Dantas',
        location: 'Jardins - SP',
        text: 'Salvei o contato! Abriram meu Fiat Toro sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Sabrina! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    "services": [
      {
        "title": "Abertura de Carro Fiat Sem Danos",
        "description": "Precisa abrir Fiat trancado ou destravar Fiat com a chave dentro? Nossa unidade móvel realiza abertura de veículo Fiat com ferramentas de precisão, sem riscar pintura ou danificar borrachas.",
        "highlights": [
          "Atendimento móvel para abertura",
          "Destravamento técnico sem riscos",
          "Plantão emergencial 24h"
        ]
      },
      {
        "title": "Codificação e Programação de Chave Fiat",
        "description": "Serviço completo para codificar chave Fiat e programar chave presencial Keyless, chave canivete e chave codificada com equipamentos especializados e teste completo no veículo.",
        "highlights": [
          "Equipamentos especializados",
          "Chave presencial, canivete e codificada",
          "Sem necessidade de guincho"
        ]
      },
      {
        "title": "Todas as Chaves Perdidas Fiat",
        "description": "Chave Fiat perdida? Se você perdeu a chave do Fiat, fazemos chave Fiat sem a original com procedimento seguro, desativando chaves perdidas do sistema.",
        "highlights": [
          "Confeccionar chave Fiat do zero",
          "Bloqueio de chave extraviada",
          "Segurança total para o veículo"
        ]
      },
      {
        "title": "Fazer Chave Reserva e Duplicar Chave Fiat",
        "description": "Evite emergências fazendo segunda via e cópia de chave codificada Fiat. Duplicamos sua chave com acabamento de padrão original, corte preciso e garantia.",
        "highlights": [
          "Cópia de chave codificada Fiat",
          "Segunda via de chave presencial",
          "Garantia de funcionamento"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Vocês fazem chave Fiat sem a original em caso de perda total?",
        "answer": "Sim. Em casos de todas as chaves perdidas Fiat, realizamos todo o procedimento técnico para confeccionar chave Fiat do zero, programar a nova chave e invalidar a chave perdida."
      },
      {
        "question": "É seguro contratar abertura de veículo Fiat trancado?",
        "answer": "Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir Fiat trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas."
      },
      {
        "question": "Quais modelos Fiat vocês atendem para codificação e chave reserva?",
        "answer": "Atendemos os principais modelos da linha: Pulse, Fastback, Toro, Strada, Argo, Cronos, Mobi e outros modelos da montadora, tanto para abertura móvel quanto para duplicar chave Fiat e programar chave presencial ou canivete."
      },
      {
        "question": "Preciso levar o Fiat de guincho até uma concessionária?",
        "answer": "Não. Nosso chaveiro automotivo para Fiat avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico sem você depender de guincho para a concessionária."
      },
      {
        "question": "Como pedir um orçamento para fazer chave codificada Fiat?",
        "answer": "Para a abertura do carro vamos até você com atendimento móvel. Para codificação, segunda via ou confecção em perda total, basta informar modelo e ano pelo WhatsApp para passarmos o orçamento transparente."
      },
      {
        "question": "Vocês são concessionária oficial da Fiat?",
        "answer": "Não. Somos um chaveiro automotivo independente especializado em veículos Fiat nacionais e importados, oferecendo atendimento dedicado e ótimo custo-benefício."
      }
    ]
  },
  {
    "id": "jeep",
    "slug": "chaveiro-jeep",
    "path": "/chaveiro-jeep",
    "name": "Jeep",
    "badge": "CHAVEIRO ESPECIALIZADO EM JEEP",
    "heroTitle": "CHAVEIRO AUTOMOTIVO JEEP",
    "heroSubtitle": "Atendimento móvel para abertura de carro Jeep sem danos, além de codificação e programação de chave presencial Keyless Enter-N-Go e chave codificada, confecção em caso de perda total e cópia de chave reserva com equipamentos especializados.",
    "technicalHighlight": "Atendimento especializado para toda a linha Jeep (como Compass, Renegade, Commander, Wrangler e demais modelos da marca) com garantia e teste completo no veículo.",
    "models": [
      "Compass",
      "Renegade",
      "Commander",
      "Wrangler",
      "Grand Cherokee"
    ],
    "whatsappMessage": "Olá! Preciso de um chaveiro automotivo especializado em Jeep. Pode me ajudar? (Chaveiro VB)",
    "seoTitlePrefix": "Chaveiro Automotivo Jeep 24h | Abertura e Codificação de Chave",
    "seoDescription": "Chaveiro especializado em Jeep: atendimento móvel para abertura de Jeep trancado sem danos, codificação e programação de chave Jeep, perda total sem a original e chave reserva.",
    "images": [
      '/marcas/jeep/img-20251101-wa0059.jpg',
      '/marcas/jeep/img-20251101-wa0064.jpg',
      '/marcas/jeep/img-20251101-wa0080.jpg',
      '/marcas/jeep/img-20251101-wa0084.jpg',
      '/marcas/jeep/img-20251101-wa0094.jpg',
      '/marcas/jeep/img-20251101-wa0096.jpg',
      '/marcas/jeep/img-20251101-wa0103.jpg',
      ...GALLERY_IMAGES
    ],
    "videos": [],
    "testimonials": [
      {
        id: 1,
        name: 'Rosana Haddad',
        location: 'Jardins - SP',
        text: 'Tranquei a chave dentro do meu Compass no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Rosana! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Ricardo Henriques',
        location: 'Pinheiros - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu Renegade. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Ricardo! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Priscila Pacheco',
        location: 'Tatuapé - SP',
        text: 'Perdi a única chave do meu Commander e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Priscila! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Ivan Torres',
        location: 'Brooklin - SP',
        text: 'Meu Wrangler parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Ivan! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Ângelo Haddad',
        location: 'Campo Belo - SP',
        text: 'Fiz a cópia da chave reserva do meu Jeep Grand Cherokee com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Ângelo! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Raul Queiroz',
        location: 'Aclimação - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu Compass tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Raul! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Elton Koury',
        location: 'Saúde - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem Jeep. Fizeram a programação da chave do meu Renegade sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Elton! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Saulo Rezende',
        location: 'Moema - SP',
        text: 'A chave do meu Commander quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Saulo! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Helena Lemos',
        location: 'Vila Mariana - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu Wrangler. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Helena! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Tamires Almeida',
        location: 'Santana - SP',
        text: 'Salvei o contato! Abriram meu Jeep Grand Cherokee sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Tamires! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    "services": [
      {
        "title": "Abertura de Carro Jeep Sem Danos",
        "description": "Precisa abrir Jeep trancado ou destravar Jeep com a chave dentro? Nossa unidade móvel realiza abertura de veículo Jeep com ferramentas de precisão, sem riscar pintura ou danificar borrachas.",
        "highlights": [
          "Atendimento móvel para abertura",
          "Destravamento técnico sem riscos",
          "Plantão emergencial 24h"
        ]
      },
      {
        "title": "Codificação e Programação de Chave Jeep",
        "description": "Serviço completo para codificar chave Jeep e programar chave presencial Keyless Enter-N-Go e chave codificada com equipamentos especializados e teste completo no veículo.",
        "highlights": [
          "Equipamentos especializados",
          "Chave presencial, canivete e codificada",
          "Sem necessidade de guincho"
        ]
      },
      {
        "title": "Todas as Chaves Perdidas Jeep",
        "description": "Chave Jeep perdida? Se você perdeu a chave do Jeep, fazemos chave Jeep sem a original com procedimento seguro, desativando chaves perdidas do sistema.",
        "highlights": [
          "Confeccionar chave Jeep do zero",
          "Bloqueio de chave extraviada",
          "Segurança total para o veículo"
        ]
      },
      {
        "title": "Fazer Chave Reserva e Duplicar Chave Jeep",
        "description": "Evite emergências fazendo segunda via e cópia de chave codificada Jeep. Duplicamos sua chave com acabamento de padrão original, corte preciso e garantia.",
        "highlights": [
          "Cópia de chave codificada Jeep",
          "Segunda via de chave presencial",
          "Garantia de funcionamento"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Vocês fazem chave Jeep sem a original em caso de perda total?",
        "answer": "Sim. Em casos de todas as chaves perdidas Jeep, realizamos todo o procedimento técnico para confeccionar chave Jeep do zero, programar a nova chave e invalidar a chave perdida."
      },
      {
        "question": "É seguro contratar abertura de veículo Jeep trancado?",
        "answer": "Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir Jeep trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas."
      },
      {
        "question": "Quais modelos Jeep vocês atendem para codificação e chave reserva?",
        "answer": "Atendemos os principais modelos da linha: Compass, Renegade, Commander, Wrangler, Grand Cherokee e outros modelos da montadora, tanto para abertura móvel quanto para duplicar chave Jeep e programar chave presencial ou canivete."
      },
      {
        "question": "Preciso levar o Jeep de guincho até uma concessionária?",
        "answer": "Não. Nosso chaveiro automotivo para Jeep avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico sem você depender de guincho para a concessionária."
      },
      {
        "question": "Como pedir um orçamento para fazer chave codificada Jeep?",
        "answer": "Para a abertura do carro vamos até você com atendimento móvel. Para codificação, segunda via ou confecção em perda total, basta informar modelo e ano pelo WhatsApp para passarmos o orçamento transparente."
      },
      {
        "question": "Vocês são concessionária oficial da Jeep?",
        "answer": "Não. Somos um chaveiro automotivo independente especializado em veículos Jeep nacionais e importados, oferecendo atendimento dedicado e ótimo custo-benefício."
      }
    ]
  },
  {
    "id": "ram",
    "slug": "chaveiro-ram",
    "path": "/chaveiro-ram",
    "name": "Ram",
    "badge": "CHAVEIRO ESPECIALIZADO EM RAM",
    "heroTitle": "CHAVEIRO AUTOMOTIVO RAM",
    "heroSubtitle": "Atendimento móvel para abertura de carro Ram sem danos, além de codificação e programação de chave presencial Smart Key e chave codificada, confecção em caso de perda total e cópia de chave reserva com equipamentos especializados.",
    "technicalHighlight": "Atendimento especializado para toda a linha Ram (como Rampage, Ram 1500, Ram 2500, Ram 3500 e demais modelos da marca) com garantia e teste completo no veículo.",
    "models": [
      "Rampage",
      "Ram 1500",
      "Ram 2500",
      "Ram 3500"
    ],
    "whatsappMessage": "Olá! Preciso de um chaveiro automotivo especializado em Ram. Pode me ajudar? (Chaveiro VB)",
    "seoTitlePrefix": "Chaveiro Automotivo Ram 24h | Abertura e Codificação de Chave",
    "seoDescription": "Chaveiro especializado em Ram: atendimento móvel para abertura de Ram trancada sem danos, codificação e programação de chave Ram, perda total sem a original e chave reserva.",
    "images": [
      '/marcas/ram/whatsapp_image_2026-07-07_at_13.33.03_2_.jpg',
      ...GALLERY_IMAGES
    ],
    "videos": [],
    "testimonials": [
      {
        id: 1,
        name: 'Caíque Nascimento',
        location: 'Santana - SP',
        text: 'Tranquei a chave dentro do meu Rampage no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Caíque! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Rodrigo Ribeiro',
        location: 'Vila Olímpia - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu Ram 1500. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Rodrigo! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Ângelo Ribeiro',
        location: 'Alto de Pinheiros - SP',
        text: 'Perdi a única chave do meu Ram 2500 e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Ângelo! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Laércio Teixeira',
        location: 'Lapa - SP',
        text: 'Meu Ram 3500 parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Laércio! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Marcos Galvão',
        location: 'Bela Vista - SP',
        text: 'Fiz a cópia da chave reserva do meu Ram Rampage com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Marcos! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Amanda Dias',
        location: 'Itaim Bibi - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu Ram 1500 tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Amanda! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Luciano Pacheco',
        location: 'Morumbi - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem Ram. Fizeram a programação da chave do meu Ram 2500 sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Luciano! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Ítalo Coelho',
        location: 'Perdizes - SP',
        text: 'A chave do meu Ram 3500 quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Ítalo! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Eduardo Peixoto',
        location: 'Higienópolis - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu Rampage. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Eduardo! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Adriano Bastos',
        location: 'Paraíso - SP',
        text: 'Salvei o contato! Abriram meu Ram Ram 1500 sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Adriano! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    "services": [
      {
        "title": "Abertura de Carro Ram Sem Danos",
        "description": "Precisa abrir Ram trancada ou destravar Ram com a chave dentro? Nossa unidade móvel realiza abertura de veículo Ram com ferramentas de precisão, sem riscar pintura ou danificar borrachas.",
        "highlights": [
          "Atendimento móvel para abertura",
          "Destravamento técnico sem riscos",
          "Plantão emergencial 24h"
        ]
      },
      {
        "title": "Codificação e Programação de Chave Ram",
        "description": "Serviço completo para codificar chave Ram e programar chave presencial Smart Key e chave codificada com equipamentos especializados e teste completo no veículo.",
        "highlights": [
          "Equipamentos especializados",
          "Chave presencial, canivete e codificada",
          "Sem necessidade de guincho"
        ]
      },
      {
        "title": "Todas as Chaves Perdidas Ram",
        "description": "Chave Ram perdida? Se você perdeu a chave da Ram, fazemos chave Ram sem a original com procedimento seguro, desativando chaves perdidas do sistema.",
        "highlights": [
          "Confeccionar chave Ram do zero",
          "Bloqueio de chave extraviada",
          "Segurança total para o veículo"
        ]
      },
      {
        "title": "Fazer Chave Reserva e Duplicar Chave Ram",
        "description": "Evite emergências fazendo segunda via e cópia de chave codificada Ram. Duplicamos sua chave com acabamento de padrão original, corte preciso e garantia.",
        "highlights": [
          "Cópia de chave codificada Ram",
          "Segunda via de chave presencial",
          "Garantia de funcionamento"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Vocês fazem chave Ram sem a original em caso de perda total?",
        "answer": "Sim. Em casos de todas as chaves perdidas Ram, realizamos todo o procedimento técnico para confeccionar chave Ram do zero, programar a nova chave e invalidar a chave perdida."
      },
      {
        "question": "É seguro contratar abertura de veículo Ram trancada?",
        "answer": "Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir Ram trancada sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas."
      },
      {
        "question": "Quais modelos Ram vocês atendem para codificação e chave reserva?",
        "answer": "Atendemos os principais modelos da linha: Rampage, Ram 1500, Ram 2500, Ram 3500 e outros modelos da montadora, tanto para abertura móvel quanto para duplicar chave Ram e programar chave presencial ou canivete."
      },
      {
        "question": "Preciso levar o Ram de guincho até uma concessionária?",
        "answer": "Não. Nosso chaveiro automotivo para Ram avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico sem você depender de guincho para a concessionária."
      },
      {
        "question": "Como pedir um orçamento para fazer chave codificada Ram?",
        "answer": "Para a abertura do carro vamos até você com atendimento móvel. Para codificação, segunda via ou confecção em perda total, basta informar modelo e ano pelo WhatsApp para passarmos o orçamento transparente."
      },
      {
        "question": "Vocês são concessionária oficial da Ram?",
        "answer": "Não. Somos um chaveiro automotivo independente especializado em veículos Ram nacionais e importados, oferecendo atendimento dedicado e ótimo custo-benefício."
      }
    ]
  },
  {
    "id": "peugeot",
    "slug": "chaveiro-peugeot",
    "path": "/chaveiro-peugeot",
    "name": "Peugeot",
    "badge": "CHAVEIRO ESPECIALIZADO EM PEUGEOT",
    "heroTitle": "CHAVEIRO AUTOMOTIVO PEUGEOT",
    "heroSubtitle": "Atendimento móvel para abertura de carro Peugeot sem danos, além de codificação e programação de chave presencial, chave canivete e chave codificada PSA, confecção em caso de perda total e cópia de chave reserva com equipamentos especializados.",
    "technicalHighlight": "Atendimento especializado para toda a linha Peugeot (como 208, 2008, 3008, 308 e demais modelos da marca) com garantia e teste completo no veículo.",
    "models": [
      "208",
      "2008",
      "3008",
      "308",
      "408",
      "Partner"
    ],
    "whatsappMessage": "Olá! Preciso de um chaveiro automotivo especializado em Peugeot. Pode me ajudar? (Chaveiro VB)",
    "seoTitlePrefix": "Chaveiro Automotivo Peugeot 24h | Abertura e Codificação de Chave",
    "seoDescription": "Chaveiro especializado em Peugeot: atendimento móvel para abertura de Peugeot trancado sem danos, codificação e programação de chave Peugeot, perda total sem a original e chave reserva.",
    "images": [
      '/marcas/peugeot/img-20251101-wa0100.jpg',
      '/marcas/peugeot/img-20251101-wa0109.jpg',
      ...GALLERY_IMAGES
    ],
    "videos": [],
    "testimonials": [
      {
        id: 1,
        name: 'Zilton Valente',
        location: 'Paraíso - SP',
        text: 'Tranquei a chave dentro do meu 208 no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Zilton! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Firmino Oliveira',
        location: 'Anália Franco - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu 2008. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Firmino! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Joana Gomes',
        location: 'Jardins - SP',
        text: 'Perdi a única chave do meu 3008 e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Joana! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Andressa Fonseca',
        location: 'Pinheiros - SP',
        text: 'Meu 308 parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Andressa! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Iago Leite',
        location: 'Tatuapé - SP',
        text: 'Fiz a cópia da chave reserva do meu Peugeot 408 com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Iago! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Natália Haddad',
        location: 'Brooklin - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu Partner tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Natália! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Bruna Neves',
        location: 'Campo Belo - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem Peugeot. Fizeram a programação da chave do meu 208 sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Bruna! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Camila Henriques',
        location: 'Aclimação - SP',
        text: 'A chave do meu 2008 quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Camila! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Juliana Santana',
        location: 'Saúde - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu 3008. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Juliana! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Sueli Peixoto',
        location: 'Moema - SP',
        text: 'Salvei o contato! Abriram meu Peugeot 308 sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Sueli! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    "services": [
      {
        "title": "Abertura de Carro Peugeot Sem Danos",
        "description": "Precisa abrir Peugeot trancado ou destravar Peugeot com a chave dentro? Nossa unidade móvel realiza abertura de veículo Peugeot com ferramentas de precisão, sem riscar pintura ou danificar borrachas.",
        "highlights": [
          "Atendimento móvel para abertura",
          "Destravamento técnico sem riscos",
          "Plantão emergencial 24h"
        ]
      },
      {
        "title": "Codificação e Programação de Chave Peugeot",
        "description": "Serviço completo para codificar chave Peugeot e programar chave presencial, chave canivete e chave codificada PSA com equipamentos especializados e teste completo no veículo.",
        "highlights": [
          "Equipamentos especializados",
          "Chave presencial, canivete e codificada",
          "Sem necessidade de guincho"
        ]
      },
      {
        "title": "Todas as Chaves Perdidas Peugeot",
        "description": "Chave Peugeot perdida? Se você perdeu a chave do Peugeot, fazemos chave Peugeot sem a original com procedimento seguro, desativando chaves perdidas do sistema.",
        "highlights": [
          "Confeccionar chave Peugeot do zero",
          "Bloqueio de chave extraviada",
          "Segurança total para o veículo"
        ]
      },
      {
        "title": "Fazer Chave Reserva e Duplicar Chave Peugeot",
        "description": "Evite emergências fazendo segunda via e cópia de chave codificada Peugeot. Duplicamos sua chave com acabamento de padrão original, corte preciso e garantia.",
        "highlights": [
          "Cópia de chave codificada Peugeot",
          "Segunda via de chave presencial",
          "Garantia de funcionamento"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Vocês fazem chave Peugeot sem a original em caso de perda total?",
        "answer": "Sim. Em casos de todas as chaves perdidas Peugeot, realizamos todo o procedimento técnico para confeccionar chave Peugeot do zero, programar a nova chave e invalidar a chave perdida."
      },
      {
        "question": "É seguro contratar abertura de veículo Peugeot trancado?",
        "answer": "Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir Peugeot trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas."
      },
      {
        "question": "Quais modelos Peugeot vocês atendem para codificação e chave reserva?",
        "answer": "Atendemos os principais modelos da linha: 208, 2008, 3008, 308, 408, Partner e outros modelos da montadora, tanto para abertura móvel quanto para duplicar chave Peugeot e programar chave presencial ou canivete."
      },
      {
        "question": "Preciso levar o Peugeot de guincho até uma concessionária?",
        "answer": "Não. Nosso chaveiro automotivo para Peugeot avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico sem você depender de guincho para a concessionária."
      },
      {
        "question": "Como pedir um orçamento para fazer chave codificada Peugeot?",
        "answer": "Para a abertura do carro vamos até você com atendimento móvel. Para codificação, segunda via ou confecção em perda total, basta informar modelo e ano pelo WhatsApp para passarmos o orçamento transparente."
      },
      {
        "question": "Vocês são concessionária oficial da Peugeot?",
        "answer": "Não. Somos um chaveiro automotivo independente especializado em veículos Peugeot nacionais e importados, oferecendo atendimento dedicado e ótimo custo-benefício."
      }
    ]
  },
  {
    "id": "citroen",
    "slug": "chaveiro-citroen",
    "path": "/chaveiro-citroen",
    "name": "Citroën",
    "badge": "CHAVEIRO ESPECIALIZADO EM CITROËN",
    "heroTitle": "CHAVEIRO AUTOMOTIVO CITROËN",
    "heroSubtitle": "Atendimento móvel para abertura de carro Citroën sem danos, além de codificação e programação de chave presencial, chave canivete e chave codificada, confecção em caso de perda total e cópia de chave reserva com equipamentos especializados.",
    "technicalHighlight": "Atendimento especializado para toda a linha Citroën (como C3, C4 Cactus, Basalt, Aircross e demais modelos da marca) com garantia e teste completo no veículo.",
    "models": [
      "C3",
      "C4 Cactus",
      "Basalt",
      "Aircross",
      "C4 Lounge"
    ],
    "whatsappMessage": "Olá! Preciso de um chaveiro automotivo especializado em Citroën. Pode me ajudar? (Chaveiro VB)",
    "seoTitlePrefix": "Chaveiro Automotivo Citroën 24h | Abertura e Codificação de Chave",
    "seoDescription": "Chaveiro especializado em Citroën: atendimento móvel para abertura de Citroën trancado sem danos, codificação e programação de chave Citroën, perda total sem a original e chave reserva.",
    "images": [
      '/marcas/citroen/img-20251101-wa0008.jpg',
      '/marcas/citroen/img-20251101-wa0098.jpg',
      '/marcas/citroen/img-20251101-wa0099.jpg',
      ...GALLERY_IMAGES
    ],
    "videos": [],
    "testimonials": [
      {
        id: 1,
        name: 'Eurico Xavier',
        location: 'Moema - SP',
        text: 'Tranquei a chave dentro do meu C3 no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Eurico! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Francisco Bittencourt',
        location: 'Vila Mariana - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu C4 Cactus. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Francisco! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Estevão Henriques',
        location: 'Santana - SP',
        text: 'Perdi a única chave do meu Basalt e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Estevão! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Ubiratan Lacerda',
        location: 'Vila Olímpia - SP',
        text: 'Meu Aircross parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Ubiratan! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Tereza Xavier',
        location: 'Alto de Pinheiros - SP',
        text: 'Fiz a cópia da chave reserva do meu Citroën C4 Lounge com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Tereza! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Daniel Galvão',
        location: 'Lapa - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu C3 tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Daniel! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Estevão Franco',
        location: 'Bela Vista - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem Citroën. Fizeram a programação da chave do meu C4 Cactus sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Estevão! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Talita Lemos',
        location: 'Itaim Bibi - SP',
        text: 'A chave do meu Basalt quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Talita! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Iago Nascimento',
        location: 'Morumbi - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu Aircross. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Iago! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Leonardo Santana',
        location: 'Perdizes - SP',
        text: 'Salvei o contato! Abriram meu Citroën C4 Lounge sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Leonardo! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    "services": [
      {
        "title": "Abertura de Carro Citroën Sem Danos",
        "description": "Precisa abrir Citroën trancado ou destravar Citroën com a chave dentro? Nossa unidade móvel realiza abertura de veículo Citroën com ferramentas de precisão, sem riscar pintura ou danificar borrachas.",
        "highlights": [
          "Atendimento móvel para abertura",
          "Destravamento técnico sem riscos",
          "Plantão emergencial 24h"
        ]
      },
      {
        "title": "Codificação e Programação de Chave Citroën",
        "description": "Serviço completo para codificar chave Citroën e programar chave presencial, chave canivete e chave codificada com equipamentos especializados e teste completo no veículo.",
        "highlights": [
          "Equipamentos especializados",
          "Chave presencial, canivete e codificada",
          "Sem necessidade de guincho"
        ]
      },
      {
        "title": "Todas as Chaves Perdidas Citroën",
        "description": "Chave Citroën perdida? Se você perdeu a chave do Citroën, fazemos chave Citroën sem a original com procedimento seguro, desativando chaves perdidas do sistema.",
        "highlights": [
          "Confeccionar chave Citroën do zero",
          "Bloqueio de chave extraviada",
          "Segurança total para o veículo"
        ]
      },
      {
        "title": "Fazer Chave Reserva e Duplicar Chave Citroën",
        "description": "Evite emergências fazendo segunda via e cópia de chave codificada Citroën. Duplicamos sua chave com acabamento de padrão original, corte preciso e garantia.",
        "highlights": [
          "Cópia de chave codificada Citroën",
          "Segunda via de chave presencial",
          "Garantia de funcionamento"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Vocês fazem chave Citroën sem a original em caso de perda total?",
        "answer": "Sim. Em casos de todas as chaves perdidas Citroën, realizamos todo o procedimento técnico para confeccionar chave Citroën do zero, programar a nova chave e invalidar a chave perdida."
      },
      {
        "question": "É seguro contratar abertura de veículo Citroën trancado?",
        "answer": "Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir Citroën trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas."
      },
      {
        "question": "Quais modelos Citroën vocês atendem para codificação e chave reserva?",
        "answer": "Atendemos os principais modelos da linha: C3, C4 Cactus, Basalt, Aircross, C4 Lounge e outros modelos da montadora, tanto para abertura móvel quanto para duplicar chave Citroën e programar chave presencial ou canivete."
      },
      {
        "question": "Preciso levar o Citroën de guincho até uma concessionária?",
        "answer": "Não. Nosso chaveiro automotivo para Citroën avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico sem você depender de guincho para a concessionária."
      },
      {
        "question": "Como pedir um orçamento para fazer chave codificada Citroën?",
        "answer": "Para a abertura do carro vamos até você com atendimento móvel. Para codificação, segunda via ou confecção em perda total, basta informar modelo e ano pelo WhatsApp para passarmos o orçamento transparente."
      },
      {
        "question": "Vocês são concessionária oficial da Citroën?",
        "answer": "Não. Somos um chaveiro automotivo independente especializado em veículos Citroën nacionais e importados, oferecendo atendimento dedicado e ótimo custo-benefício."
      }
    ]
  },
  {
    "id": "mitsubishi",
    "slug": "chaveiro-mitsubishi",
    "path": "/chaveiro-mitsubishi",
    "name": "Mitsubishi",
    "badge": "CHAVEIRO ESPECIALIZADO EM MITSUBISHI",
    "heroTitle": "CHAVEIRO AUTOMOTIVO MITSUBISHI",
    "heroSubtitle": "Atendimento móvel para abertura de carro Mitsubishi sem danos, além de codificação e programação de chave presencial KOS e chave codificada, confecção em caso de perda total e cópia de chave reserva com equipamentos especializados.",
    "technicalHighlight": "Atendimento especializado para toda a linha Mitsubishi (como L200 Triton, Eclipse Cross, Outlander, Pajero Sport e demais modelos da marca) com garantia e teste completo no veículo.",
    "models": [
      "L200 Triton",
      "Eclipse Cross",
      "Outlander",
      "Pajero Sport",
      "ASX"
    ],
    "whatsappMessage": "Olá! Preciso de um chaveiro automotivo especializado em Mitsubishi. Pode me ajudar? (Chaveiro VB)",
    "seoTitlePrefix": "Chaveiro Automotivo Mitsubishi 24h | Abertura e Codificação de Chave",
    "seoDescription": "Chaveiro especializado em Mitsubishi: atendimento móvel para abertura de Mitsubishi trancado sem danos, codificação e programação de chave Mitsubishi, perda total sem a original e chave reserva.",
    "images": [...GALLERY_IMAGES],
    "videos": [],
    "testimonials": [
      {
        id: 1,
        name: 'Benedito Quaresma',
        location: 'Perdizes - SP',
        text: 'Tranquei a chave dentro do meu L200 Triton no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Benedito! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Roberta Barbosa',
        location: 'Higienópolis - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu Eclipse Cross. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Roberta! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Diógenes Teixeira',
        location: 'Paraíso - SP',
        text: 'Perdi a única chave do meu Outlander e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Diógenes! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Fernanda Bezerra',
        location: 'Anália Franco - SP',
        text: 'Meu Pajero Sport parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Fernanda! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Cláudio Dantas',
        location: 'Jardins - SP',
        text: 'Fiz a cópia da chave reserva do meu Mitsubishi ASX com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Cláudio! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Emanuel Peixoto',
        location: 'Pinheiros - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu L200 Triton tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Emanuel! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Paulo Guimarães',
        location: 'Tatuapé - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem Mitsubishi. Fizeram a programação da chave do meu Eclipse Cross sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Paulo! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Luiza Amaral',
        location: 'Brooklin - SP',
        text: 'A chave do meu Outlander quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Luiza! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Givaldo Dantas',
        location: 'Campo Belo - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu Pajero Sport. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Givaldo! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Thaís Teixeira',
        location: 'Aclimação - SP',
        text: 'Salvei o contato! Abriram meu Mitsubishi ASX sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Thaís! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    "services": [
      {
        "title": "Abertura de Carro Mitsubishi Sem Danos",
        "description": "Precisa abrir Mitsubishi trancado ou destravar Mitsubishi com a chave dentro? Nossa unidade móvel realiza abertura de veículo Mitsubishi com ferramentas de precisão, sem riscar pintura ou danificar borrachas.",
        "highlights": [
          "Atendimento móvel para abertura",
          "Destravamento técnico sem riscos",
          "Plantão emergencial 24h"
        ]
      },
      {
        "title": "Codificação e Programação de Chave Mitsubishi",
        "description": "Serviço completo para codificar chave Mitsubishi e programar chave presencial KOS e chave codificada com equipamentos especializados e teste completo no veículo.",
        "highlights": [
          "Equipamentos especializados",
          "Chave presencial, canivete e codificada",
          "Sem necessidade de guincho"
        ]
      },
      {
        "title": "Todas as Chaves Perdidas Mitsubishi",
        "description": "Chave Mitsubishi perdida? Se você perdeu a chave do Mitsubishi, fazemos chave Mitsubishi sem a original com procedimento seguro, desativando chaves perdidas do sistema.",
        "highlights": [
          "Confeccionar chave Mitsubishi do zero",
          "Bloqueio de chave extraviada",
          "Segurança total para o veículo"
        ]
      },
      {
        "title": "Fazer Chave Reserva e Duplicar Chave Mitsubishi",
        "description": "Evite emergências fazendo segunda via e cópia de chave codificada Mitsubishi. Duplicamos sua chave com acabamento de padrão original, corte preciso e garantia.",
        "highlights": [
          "Cópia de chave codificada Mitsubishi",
          "Segunda via de chave presencial",
          "Garantia de funcionamento"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Vocês fazem chave Mitsubishi sem a original em caso de perda total?",
        "answer": "Sim. Em casos de todas as chaves perdidas Mitsubishi, realizamos todo o procedimento técnico para confeccionar chave Mitsubishi do zero, programar a nova chave e invalidar a chave perdida."
      },
      {
        "question": "É seguro contratar abertura de veículo Mitsubishi trancado?",
        "answer": "Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir Mitsubishi trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas."
      },
      {
        "question": "Quais modelos Mitsubishi vocês atendem para codificação e chave reserva?",
        "answer": "Atendemos os principais modelos da linha: L200 Triton, Eclipse Cross, Outlander, Pajero Sport, ASX e outros modelos da montadora, tanto para abertura móvel quanto para duplicar chave Mitsubishi e programar chave presencial ou canivete."
      },
      {
        "question": "Preciso levar o Mitsubishi de guincho até uma concessionária?",
        "answer": "Não. Nosso chaveiro automotivo para Mitsubishi avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico sem você depender de guincho para a concessionária."
      },
      {
        "question": "Como pedir um orçamento para fazer chave codificada Mitsubishi?",
        "answer": "Para a abertura do carro vamos até você com atendimento móvel. Para codificação, segunda via ou confecção em perda total, basta informar modelo e ano pelo WhatsApp para passarmos o orçamento transparente."
      },
      {
        "question": "Vocês são concessionária oficial da Mitsubishi?",
        "answer": "Não. Somos um chaveiro automotivo independente especializado em veículos Mitsubishi nacionais e importados, oferecendo atendimento dedicado e ótimo custo-benefício."
      }
    ]
  },
  {
    "id": "kia",
    "slug": "chaveiro-kia",
    "path": "/chaveiro-kia",
    "name": "Kia",
    "badge": "CHAVEIRO ESPECIALIZADO EM KIA",
    "heroTitle": "CHAVEIRO AUTOMOTIVO KIA",
    "heroSubtitle": "Atendimento móvel para abertura de carro Kia sem danos, além de codificação e programação de chave presencial Smart Key, chave canivete e chave codificada, confecção em caso de perda total e cópia de chave reserva com equipamentos especializados.",
    "technicalHighlight": "Atendimento especializado para toda a linha Kia (como Sportage, Seltos, Niro, Cerato e demais modelos da marca) com garantia e teste completo no veículo.",
    "models": [
      "Sportage",
      "Seltos",
      "Niro",
      "Cerato",
      "Sorento",
      "Carnival",
      "Picanto"
    ],
    "whatsappMessage": "Olá! Preciso de um chaveiro automotivo especializado em Kia. Pode me ajudar? (Chaveiro VB)",
    "seoTitlePrefix": "Chaveiro Automotivo Kia 24h | Abertura e Codificação de Chave",
    "seoDescription": "Chaveiro especializado em Kia: atendimento móvel para abertura de Kia trancado sem danos, codificação e programação de chave Kia, perda total sem a original e chave reserva.",
    "images": [...GALLERY_IMAGES],
    "videos": [],
    "testimonials": [
      {
        id: 1,
        name: 'Firmino Fagundes',
        location: 'Aclimação - SP',
        text: 'Tranquei a chave dentro do meu Sportage no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Firmino! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Gabriel Uchoa',
        location: 'Saúde - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu Seltos. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Gabriel! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Firmino Dantas',
        location: 'Moema - SP',
        text: 'Perdi a única chave do meu Niro e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Firmino! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Luciana Fonseca',
        location: 'Vila Mariana - SP',
        text: 'Meu Cerato parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Luciana! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Karina Ramos',
        location: 'Santana - SP',
        text: 'Fiz a cópia da chave reserva do meu Kia Sorento com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Karina! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Andressa Sampaio',
        location: 'Vila Olímpia - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu Carnival tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Andressa! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Lívia Campos',
        location: 'Alto de Pinheiros - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem Kia. Fizeram a programação da chave do meu Picanto sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Lívia! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Matheus Peixoto',
        location: 'Lapa - SP',
        text: 'A chave do meu Sportage quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Matheus! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Camila Bezerra',
        location: 'Bela Vista - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu Seltos. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Camila! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Zeca Rezende',
        location: 'Itaim Bibi - SP',
        text: 'Salvei o contato! Abriram meu Kia Niro sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Zeca! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    "services": [
      {
        "title": "Abertura de Carro Kia Sem Danos",
        "description": "Precisa abrir Kia trancado ou destravar Kia com a chave dentro? Nossa unidade móvel realiza abertura de veículo Kia com ferramentas de precisão, sem riscar pintura ou danificar borrachas.",
        "highlights": [
          "Atendimento móvel para abertura",
          "Destravamento técnico sem riscos",
          "Plantão emergencial 24h"
        ]
      },
      {
        "title": "Codificação e Programação de Chave Kia",
        "description": "Serviço completo para codificar chave Kia e programar chave presencial Smart Key, chave canivete e chave codificada com equipamentos especializados e teste completo no veículo.",
        "highlights": [
          "Equipamentos especializados",
          "Chave presencial, canivete e codificada",
          "Sem necessidade de guincho"
        ]
      },
      {
        "title": "Todas as Chaves Perdidas Kia",
        "description": "Chave Kia perdida? Se você perdeu a chave do Kia, fazemos chave Kia sem a original com procedimento seguro, desativando chaves perdidas do sistema.",
        "highlights": [
          "Confeccionar chave Kia do zero",
          "Bloqueio de chave extraviada",
          "Segurança total para o veículo"
        ]
      },
      {
        "title": "Fazer Chave Reserva e Duplicar Chave Kia",
        "description": "Evite emergências fazendo segunda via e cópia de chave codificada Kia. Duplicamos sua chave com acabamento de padrão original, corte preciso e garantia.",
        "highlights": [
          "Cópia de chave codificada Kia",
          "Segunda via de chave presencial",
          "Garantia de funcionamento"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Vocês fazem chave Kia sem a original em caso de perda total?",
        "answer": "Sim. Em casos de todas as chaves perdidas Kia, realizamos todo o procedimento técnico para confeccionar chave Kia do zero, programar a nova chave e invalidar a chave perdida."
      },
      {
        "question": "É seguro contratar abertura de veículo Kia trancado?",
        "answer": "Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir Kia trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas."
      },
      {
        "question": "Quais modelos Kia vocês atendem para codificação e chave reserva?",
        "answer": "Atendemos os principais modelos da linha: Sportage, Seltos, Niro, Cerato, Sorento, Carnival, Picanto e outros modelos da montadora, tanto para abertura móvel quanto para duplicar chave Kia e programar chave presencial ou canivete."
      },
      {
        "question": "Preciso levar o Kia de guincho até uma concessionária?",
        "answer": "Não. Nosso chaveiro automotivo para Kia avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico sem você depender de guincho para a concessionária."
      },
      {
        "question": "Como pedir um orçamento para fazer chave codificada Kia?",
        "answer": "Para a abertura do carro vamos até você com atendimento móvel. Para codificação, segunda via ou confecção em perda total, basta informar modelo e ano pelo WhatsApp para passarmos o orçamento transparente."
      },
      {
        "question": "Vocês são concessionária oficial da Kia?",
        "answer": "Não. Somos um chaveiro automotivo independente especializado em veículos Kia nacionais e importados, oferecendo atendimento dedicado e ótimo custo-benefício."
      }
    ]
  },
  {
    "id": "land-rover",
    "slug": "chaveiro-land-rover",
    "path": "/chaveiro-land-rover",
    "name": "Land Rover",
    "badge": "CHAVEIRO ESPECIALIZADO EM LAND ROVER",
    "heroTitle": "CHAVEIRO AUTOMOTIVO LAND ROVER",
    "heroSubtitle": "Atendimento móvel para abertura de carro Land Rover sem danos, além de codificação e programação de chave presencial Smart Key e chave codificada Land Rover, confecção em caso de perda total e cópia de chave reserva com equipamentos especializados.",
    "technicalHighlight": "Atendimento especializado para toda a linha Land Rover (como Range Rover Evoque, Velar, Discovery Sport, Defender e demais modelos da marca) com garantia e teste completo no veículo.",
    "models": [
      "Range Rover Evoque",
      "Velar",
      "Discovery Sport",
      "Defender",
      "Range Rover Sport"
    ],
    "whatsappMessage": "Olá! Preciso de um chaveiro automotivo especializado em Land Rover. Pode me ajudar? (Chaveiro VB)",
    "seoTitlePrefix": "Chaveiro Automotivo Land Rover 24h | Abertura e Codificação de Chave",
    "seoDescription": "Chaveiro especializado em Land Rover: atendimento móvel para abertura de Land Rover trancado sem danos, codificação e programação de chave Land Rover, perda total sem a original e chave reserva.",
    "images": [...GALLERY_IMAGES],
    "videos": [],
    "testimonials": [
      {
        id: 1,
        name: 'Orlando Jardim',
        location: 'Itaim Bibi - SP',
        text: 'Tranquei a chave dentro do meu Range Rover Evoque no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Orlando! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Cláudia Junqueira',
        location: 'Morumbi - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu Velar. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Cláudia! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Adriano Nascimento',
        location: 'Perdizes - SP',
        text: 'Perdi a única chave do meu Discovery Sport e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Adriano! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Luciana Ramos',
        location: 'Higienópolis - SP',
        text: 'Meu Defender parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Luciana! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Anderson Dantas',
        location: 'Paraíso - SP',
        text: 'Fiz a cópia da chave reserva do meu Land Rover Range Rover Sport com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Anderson! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Sidney Cavalcanti',
        location: 'Anália Franco - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu Range Rover Evoque tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Sidney! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Flávia Almeida',
        location: 'Jardins - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem Land Rover. Fizeram a programação da chave do meu Velar sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Flávia! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Edilson Silveira',
        location: 'Pinheiros - SP',
        text: 'A chave do meu Discovery Sport quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Edilson! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Hugo Santana',
        location: 'Tatuapé - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu Defender. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Hugo! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Túlio Neves',
        location: 'Brooklin - SP',
        text: 'Salvei o contato! Abriram meu Land Rover Range Rover Sport sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Túlio! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    "services": [
      {
        "title": "Abertura de Carro Land Rover Sem Danos",
        "description": "Precisa abrir Land Rover trancado ou destravar Land Rover com a chave dentro? Nossa unidade móvel realiza abertura de veículo Land Rover com ferramentas de precisão, sem riscar pintura ou danificar borrachas.",
        "highlights": [
          "Atendimento móvel para abertura",
          "Destravamento técnico sem riscos",
          "Plantão emergencial 24h"
        ]
      },
      {
        "title": "Codificação e Programação de Chave Land Rover",
        "description": "Serviço completo para codificar chave Land Rover e programar chave presencial Smart Key e chave codificada Land Rover com equipamentos especializados e teste completo no veículo.",
        "highlights": [
          "Equipamentos especializados",
          "Chave presencial, canivete e codificada",
          "Sem necessidade de guincho"
        ]
      },
      {
        "title": "Todas as Chaves Perdidas Land Rover",
        "description": "Chave Land Rover perdida? Se você perdeu a chave do Land Rover, fazemos chave Land Rover sem a original com procedimento seguro, desativando chaves perdidas do sistema.",
        "highlights": [
          "Confeccionar chave Land Rover do zero",
          "Bloqueio de chave extraviada",
          "Segurança total para o veículo"
        ]
      },
      {
        "title": "Fazer Chave Reserva e Duplicar Chave Land Rover",
        "description": "Evite emergências fazendo segunda via e cópia de chave codificada Land Rover. Duplicamos sua chave com acabamento de padrão original, corte preciso e garantia.",
        "highlights": [
          "Cópia de chave codificada Land Rover",
          "Segunda via de chave presencial",
          "Garantia de funcionamento"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Vocês fazem chave Land Rover sem a original em caso de perda total?",
        "answer": "Sim. Em casos de todas as chaves perdidas Land Rover, realizamos todo o procedimento técnico para confeccionar chave Land Rover do zero, programar a nova chave e invalidar a chave perdida."
      },
      {
        "question": "É seguro contratar abertura de veículo Land Rover trancado?",
        "answer": "Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir Land Rover trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas."
      },
      {
        "question": "Quais modelos Land Rover vocês atendem para codificação e chave reserva?",
        "answer": "Atendemos os principais modelos da linha: Range Rover Evoque, Velar, Discovery Sport, Defender, Range Rover Sport e outros modelos da montadora, tanto para abertura móvel quanto para duplicar chave Land Rover e programar chave presencial ou canivete."
      },
      {
        "question": "Preciso levar o Land Rover de guincho até uma concessionária?",
        "answer": "Não. Nosso chaveiro automotivo para Land Rover avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico sem você depender de guincho para a concessionária."
      },
      {
        "question": "Como pedir um orçamento para fazer chave codificada Land Rover?",
        "answer": "Para a abertura do carro vamos até você com atendimento móvel. Para codificação, segunda via ou confecção em perda total, basta informar modelo e ano pelo WhatsApp para passarmos o orçamento transparente."
      },
      {
        "question": "Vocês são concessionária oficial da Land Rover?",
        "answer": "Não. Somos um chaveiro automotivo independente especializado em veículos Land Rover nacionais e importados, oferecendo atendimento dedicado e ótimo custo-benefício."
      }
    ]
  },
  {
    "id": "jaguar",
    "slug": "chaveiro-jaguar",
    "path": "/chaveiro-jaguar",
    "name": "Jaguar",
    "badge": "CHAVEIRO ESPECIALIZADO EM JAGUAR",
    "heroTitle": "CHAVEIRO AUTOMOTIVO JAGUAR",
    "heroSubtitle": "Atendimento móvel para abertura de carro Jaguar sem danos, além de codificação e programação de chave presencial Smart Key Jaguar, confecção em caso de perda total e cópia de chave reserva com equipamentos especializados.",
    "technicalHighlight": "Atendimento especializado para toda a linha Jaguar (como F-Pace, E-Pace, XE, XF e demais modelos da marca) com garantia e teste completo no veículo.",
    "models": [
      "F-Pace",
      "E-Pace",
      "XE",
      "XF",
      "F-Type",
      "I-Pace"
    ],
    "whatsappMessage": "Olá! Preciso de um chaveiro automotivo especializado em Jaguar. Pode me ajudar? (Chaveiro VB)",
    "seoTitlePrefix": "Chaveiro Automotivo Jaguar 24h | Abertura e Codificação de Chave",
    "seoDescription": "Chaveiro especializado em Jaguar: atendimento móvel para abertura de Jaguar trancado sem danos, codificação e programação de chave Jaguar, perda total sem a original e chave reserva.",
    "images": [
      '/marcas/jaguar/img-20251101-wa0025.jpg',
      '/marcas/jaguar/img-20251101-wa0026.jpg',
      '/marcas/jaguar/img-20251101-wa0028.jpg',
      '/marcas/jaguar/img-20251101-wa0092.jpg',
      '/marcas/jaguar/img-20251101-wa0093.jpg',
      '/marcas/jaguar/img-20251101-wa0105.jpg',
      ...GALLERY_IMAGES
    ],
    "videos": [],
    "testimonials": [
      {
        id: 1,
        name: 'Hélio Sampaio',
        location: 'Brooklin - SP',
        text: 'Tranquei a chave dentro do meu F-Pace no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Hélio! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Cristina Esteves',
        location: 'Campo Belo - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu E-Pace. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Cristina! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Luciana Sampaio',
        location: 'Aclimação - SP',
        text: 'Perdi a única chave do meu XE e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Luciana! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Júlia Duarte',
        location: 'Saúde - SP',
        text: 'Meu XF parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Júlia! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Renan Domingues',
        location: 'Moema - SP',
        text: 'Fiz a cópia da chave reserva do meu Jaguar F-Type com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Renan! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Talita Barbosa',
        location: 'Vila Mariana - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu I-Pace tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Talita! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Valter Galvão',
        location: 'Santana - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem Jaguar. Fizeram a programação da chave do meu F-Pace sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Valter! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Ramon Bittencourt',
        location: 'Vila Olímpia - SP',
        text: 'A chave do meu E-Pace quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Ramon! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Nicole Neves',
        location: 'Alto de Pinheiros - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu XE. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Nicole! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Hugo Quaresma',
        location: 'Lapa - SP',
        text: 'Salvei o contato! Abriram meu Jaguar XF sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Hugo! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    "services": [
      {
        "title": "Abertura de Carro Jaguar Sem Danos",
        "description": "Precisa abrir Jaguar trancado ou destravar Jaguar com a chave dentro? Nossa unidade móvel realiza abertura de veículo Jaguar com ferramentas de precisão, sem riscar pintura ou danificar borrachas.",
        "highlights": [
          "Atendimento móvel para abertura",
          "Destravamento técnico sem riscos",
          "Plantão emergencial 24h"
        ]
      },
      {
        "title": "Codificação e Programação de Chave Jaguar",
        "description": "Serviço completo para codificar chave Jaguar e programar chave presencial Smart Key Jaguar com equipamentos especializados e teste completo no veículo.",
        "highlights": [
          "Equipamentos especializados",
          "Chave presencial, canivete e codificada",
          "Sem necessidade de guincho"
        ]
      },
      {
        "title": "Todas as Chaves Perdidas Jaguar",
        "description": "Chave Jaguar perdida? Se você perdeu a chave do Jaguar, fazemos chave Jaguar sem a original com procedimento seguro, desativando chaves perdidas do sistema.",
        "highlights": [
          "Confeccionar chave Jaguar do zero",
          "Bloqueio de chave extraviada",
          "Segurança total para o veículo"
        ]
      },
      {
        "title": "Fazer Chave Reserva e Duplicar Chave Jaguar",
        "description": "Evite emergências fazendo segunda via e cópia de chave codificada Jaguar. Duplicamos sua chave com acabamento de padrão original, corte preciso e garantia.",
        "highlights": [
          "Cópia de chave codificada Jaguar",
          "Segunda via de chave presencial",
          "Garantia de funcionamento"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Vocês fazem chave Jaguar sem a original em caso de perda total?",
        "answer": "Sim. Em casos de todas as chaves perdidas Jaguar, realizamos todo o procedimento técnico para confeccionar chave Jaguar do zero, programar a nova chave e invalidar a chave perdida."
      },
      {
        "question": "É seguro contratar abertura de veículo Jaguar trancado?",
        "answer": "Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir Jaguar trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas."
      },
      {
        "question": "Quais modelos Jaguar vocês atendem para codificação e chave reserva?",
        "answer": "Atendemos os principais modelos da linha: F-Pace, E-Pace, XE, XF, F-Type, I-Pace e outros modelos da montadora, tanto para abertura móvel quanto para duplicar chave Jaguar e programar chave presencial ou canivete."
      },
      {
        "question": "Preciso levar o Jaguar de guincho até uma concessionária?",
        "answer": "Não. Nosso chaveiro automotivo para Jaguar avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico sem você depender de guincho para a concessionária."
      },
      {
        "question": "Como pedir um orçamento para fazer chave codificada Jaguar?",
        "answer": "Para a abertura do carro vamos até você com atendimento móvel. Para codificação, segunda via ou confecção em perda total, basta informar modelo e ano pelo WhatsApp para passarmos o orçamento transparente."
      },
      {
        "question": "Vocês são concessionária oficial da Jaguar?",
        "answer": "Não. Somos um chaveiro automotivo independente especializado em veículos Jaguar nacionais e importados, oferecendo atendimento dedicado e ótimo custo-benefício."
      }
    ]
  },
  {
    "id": "mini",
    "slug": "chaveiro-mini",
    "path": "/chaveiro-mini",
    "name": "Mini",
    "badge": "CHAVEIRO ESPECIALIZADO EM MINI",
    "heroTitle": "CHAVEIRO AUTOMOTIVO MINI",
    "heroSubtitle": "Atendimento móvel para abertura de carro Mini sem danos, além de codificação e programação de chave presencial Comfort Access e chave codificada Mini, confecção em caso de perda total e cópia de chave reserva com equipamentos especializados.",
    "technicalHighlight": "Atendimento especializado para toda a linha Mini (como Cooper, Cooper S, Countryman, Clubman e demais modelos da marca) com garantia e teste completo no veículo.",
    "models": [
      "Cooper",
      "Cooper S",
      "Countryman",
      "Clubman",
      "Aceman"
    ],
    "whatsappMessage": "Olá! Preciso de um chaveiro automotivo especializado em Mini. Pode me ajudar? (Chaveiro VB)",
    "seoTitlePrefix": "Chaveiro Automotivo Mini 24h | Abertura e Codificação de Chave",
    "seoDescription": "Chaveiro especializado em Mini: atendimento móvel para abertura de Mini trancado sem danos, codificação e programação de chave Mini, perda total sem a original e chave reserva.",
    "images": [
      '/marcas/mini/img-20251101-wa0024.jpg',
      '/marcas/mini/img-20251101-wa0031.jpg',
      '/marcas/mini/img-20251101-wa0035.jpg',
      ...GALLERY_IMAGES
    ],
    "videos": [],
    "testimonials": [
      {
        id: 1,
        name: 'Viviane Pacheco',
        location: 'Lapa - SP',
        text: 'Tranquei a chave dentro do meu Cooper no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Viviane! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Lúcio Valente',
        location: 'Bela Vista - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu Cooper S. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Lúcio! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Luiza Tavares',
        location: 'Itaim Bibi - SP',
        text: 'Perdi a única chave do meu Countryman e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Luiza! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Paloma Franco',
        location: 'Morumbi - SP',
        text: 'Meu Clubman parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Paloma! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Flávio Bittencourt',
        location: 'Perdizes - SP',
        text: 'Fiz a cópia da chave reserva do meu Mini Aceman com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Flávio! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Denise Barbosa',
        location: 'Higienópolis - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu Cooper tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Denise! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Tamires Nascimento',
        location: 'Paraíso - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem Mini. Fizeram a programação da chave do meu Cooper S sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Tamires! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Elias Uchoa',
        location: 'Anália Franco - SP',
        text: 'A chave do meu Countryman quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Elias! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Eduarda Viana',
        location: 'Jardins - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu Clubman. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Eduarda! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Fabiano Gomes',
        location: 'Pinheiros - SP',
        text: 'Salvei o contato! Abriram meu Mini Aceman sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Fabiano! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    "services": [
      {
        "title": "Abertura de Carro Mini Sem Danos",
        "description": "Precisa abrir Mini trancado ou destravar Mini com a chave dentro? Nossa unidade móvel realiza abertura de veículo Mini com ferramentas de precisão, sem riscar pintura ou danificar borrachas.",
        "highlights": [
          "Atendimento móvel para abertura",
          "Destravamento técnico sem riscos",
          "Plantão emergencial 24h"
        ]
      },
      {
        "title": "Codificação e Programação de Chave Mini",
        "description": "Serviço completo para codificar chave Mini e programar chave presencial Comfort Access e chave codificada Mini com equipamentos especializados e teste completo no veículo.",
        "highlights": [
          "Equipamentos especializados",
          "Chave presencial, canivete e codificada",
          "Sem necessidade de guincho"
        ]
      },
      {
        "title": "Todas as Chaves Perdidas Mini",
        "description": "Chave Mini perdida? Se você perdeu a chave do Mini, fazemos chave Mini sem a original com procedimento seguro, desativando chaves perdidas do sistema.",
        "highlights": [
          "Confeccionar chave Mini do zero",
          "Bloqueio de chave extraviada",
          "Segurança total para o veículo"
        ]
      },
      {
        "title": "Fazer Chave Reserva e Duplicar Chave Mini",
        "description": "Evite emergências fazendo segunda via e cópia de chave codificada Mini. Duplicamos sua chave com acabamento de padrão original, corte preciso e garantia.",
        "highlights": [
          "Cópia de chave codificada Mini",
          "Segunda via de chave presencial",
          "Garantia de funcionamento"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Vocês fazem chave Mini sem a original em caso de perda total?",
        "answer": "Sim. Em casos de todas as chaves perdidas Mini, realizamos todo o procedimento técnico para confeccionar chave Mini do zero, programar a nova chave e invalidar a chave perdida."
      },
      {
        "question": "É seguro contratar abertura de veículo Mini trancado?",
        "answer": "Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir Mini trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas."
      },
      {
        "question": "Quais modelos Mini vocês atendem para codificação e chave reserva?",
        "answer": "Atendemos os principais modelos da linha: Cooper, Cooper S, Countryman, Clubman, Aceman e outros modelos da montadora, tanto para abertura móvel quanto para duplicar chave Mini e programar chave presencial ou canivete."
      },
      {
        "question": "Preciso levar o Mini de guincho até uma concessionária?",
        "answer": "Não. Nosso chaveiro automotivo para Mini avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico sem você depender de guincho para a concessionária."
      },
      {
        "question": "Como pedir um orçamento para fazer chave codificada Mini?",
        "answer": "Para a abertura do carro vamos até você com atendimento móvel. Para codificação, segunda via ou confecção em perda total, basta informar modelo e ano pelo WhatsApp para passarmos o orçamento transparente."
      },
      {
        "question": "Vocês são concessionária oficial da Mini?",
        "answer": "Não. Somos um chaveiro automotivo independente especializado em veículos Mini nacionais e importados, oferecendo atendimento dedicado e ótimo custo-benefício."
      }
    ]
  },
  {
    "id": "caoa-changan",
    "slug": "chaveiro-caoa-changan",
    "path": "/chaveiro-caoa-changan",
    "name": "CAOA Changan",
    "badge": "CHAVEIRO ESPECIALIZADO EM CAOA CHANGAN",
    "heroTitle": "CHAVEIRO AUTOMOTIVO CAOA CHANGAN",
    "heroSubtitle": "Atendimento móvel para abertura de carro CAOA Changan sem danos, além de codificação e programação de chave presencial Smart Key, confecção em caso de perda total e cópia de chave reserva com equipamentos especializados.",
    "technicalHighlight": "Atendimento especializado para toda a linha CAOA Changan (como UNI-T, CS55, CS55 PHEV, CS35 Plus, CS75 e demais modelos da marca) com garantia e teste completo no veículo.",
    "models": [
      "UNI-T",
      "CS55",
      "CS55 PHEV",
      "CS35 Plus",
      "CS75"
    ],
    "whatsappMessage": "Olá! Preciso de um chaveiro automotivo especializado em CAOA Changan. Pode me ajudar? (Chaveiro VB)",
    "seoTitlePrefix": "Chaveiro Automotivo CAOA Changan 24h | Abertura e Codificação de Chave",
    "seoDescription": "Chaveiro especializado em CAOA Changan: atendimento móvel para abertura de carro trancado sem danos, codificação e programação de chave, perda total sem a original e chave reserva.",
    "images": [...GALLERY_IMAGES],
    "videos": [],
    "testimonials": [
      {
        id: 1,
        name: 'Leonardo Bezerra',
        location: 'Pinheiros - SP',
        text: 'Tranquei a chave dentro do meu UNI-T no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Leonardo! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Lucas Zanetti',
        location: 'Tatuapé - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu CS55. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Lucas! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Almir Junqueira',
        location: 'Brooklin - SP',
        text: 'Perdi a única chave do meu CS55 PHEV e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Almir! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Dirceu Oliveira',
        location: 'Campo Belo - SP',
        text: 'Meu CS35 Plus parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Dirceu! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Irene Aguiar',
        location: 'Aclimação - SP',
        text: 'Fiz a cópia da chave reserva do meu CAOA Changan CS75 com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Irene! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Nélson Fagundes',
        location: 'Saúde - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu UNI-T tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Nélson! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Rogério Teixeira',
        location: 'Moema - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem CAOA Changan. Fizeram a programação da chave do meu CS55 sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Rogério! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Enzo Leite',
        location: 'Vila Mariana - SP',
        text: 'A chave do meu CS55 PHEV quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Enzo! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Yuri Leite',
        location: 'Santana - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu CS35 Plus. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Yuri! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Guilherme Ibrahim',
        location: 'Vila Olímpia - SP',
        text: 'Salvei o contato! Abriram meu CAOA Changan CS75 sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Guilherme! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    "services": [
      {
        "title": "Abertura de Carro CAOA Changan Sem Danos",
        "description": "Precisa abrir CAOA Changan trancado ou destravar o carro com a chave dentro? Nossa unidade móvel realiza abertura de veículo CAOA Changan com ferramentas de precisão, sem riscar pintura ou danificar borrachas.",
        "highlights": [
          "Atendimento móvel para abertura",
          "Destravamento técnico sem riscos",
          "Plantão emergencial 24h"
        ]
      },
      {
        "title": "Codificação e Programação de Chave CAOA Changan",
        "description": "Serviço completo para codificar chave CAOA Changan e programar chave presencial Smart Key com equipamentos especializados e teste completo no veículo.",
        "highlights": [
          "Equipamentos especializados",
          "Chave presencial, canivete e codificada",
          "Sem necessidade de guincho"
        ]
      },
      {
        "title": "Todas as Chaves Perdidas CAOA Changan",
        "description": "Chave CAOA Changan perdida? Se você perdeu a chave do carro, fazemos chave CAOA Changan sem a original com procedimento seguro, desativando chaves perdidas do sistema.",
        "highlights": [
          "Confeccionar chave CAOA Changan do zero",
          "Bloqueio de chave extraviada",
          "Segurança total para o veículo"
        ]
      },
      {
        "title": "Fazer Chave Reserva e Duplicar Chave CAOA Changan",
        "description": "Evite emergências fazendo segunda via e cópia de chave codificada CAOA Changan. Duplicamos sua chave com acabamento de padrão original, corte preciso e garantia.",
        "highlights": [
          "Cópia de chave codificada CAOA Changan",
          "Segunda via de chave presencial",
          "Garantia de funcionamento"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Vocês fazem chave CAOA Changan sem a original em caso de perda total?",
        "answer": "Sim. Em casos de todas as chaves perdidas CAOA Changan, realizamos todo o procedimento técnico para confeccionar chave CAOA Changan do zero, programar a nova chave e invalidar a chave perdida."
      },
      {
        "question": "É seguro contratar abertura de veículo CAOA Changan trancado?",
        "answer": "Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir CAOA Changan trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas."
      },
      {
        "question": "Quais modelos CAOA Changan vocês atendem para codificação e chave reserva?",
        "answer": "Atendemos os principais modelos da linha: UNI-T, CS55, CS55 PHEV, CS35 Plus, CS75 e outros modelos da montadora, tanto para abertura móvel quanto para duplicar chave CAOA Changan e programar chave presencial."
      },
      {
        "question": "Preciso levar o CAOA Changan de guincho até uma concessionária?",
        "answer": "Não. Nosso chaveiro automotivo para CAOA Changan avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico sem você depender de guincho para a concessionária."
      },
      {
        "question": "Como pedir um orçamento para fazer chave codificada CAOA Changan?",
        "answer": "Para a abertura do carro vamos até você com atendimento móvel. Para codificação, segunda via ou confecção em perda total, basta informar modelo e ano pelo WhatsApp para passarmos o orçamento transparente."
      },
      {
        "question": "Vocês são concessionária oficial da CAOA Changan?",
        "answer": "Não. Somos um chaveiro automotivo independente especializado em veículos CAOA Changan nacionais e importados, oferecendo atendimento dedicado e ótimo custo-benefício."
      }
    ]
  },
  {
    "id": "jac",
    "slug": "chaveiro-jac",
    "path": "/chaveiro-jac",
    "name": "JAC",
    "badge": "CHAVEIRO ESPECIALIZADO EM JAC",
    "heroTitle": "CHAVEIRO AUTOMOTIVO JAC",
    "heroSubtitle": "Atendimento móvel para abertura de carro JAC sem danos, além de codificação e programação de chave presencial Smart Key e chave codificada elétrica/diesel, confecção em caso de perda total e cópia de chave reserva com equipamentos especializados.",
    "technicalHighlight": "Atendimento especializado para toda a linha JAC (como E-JS1, E-JS4, Hunter, T40, T60 e demais modelos da marca) com garantia e teste completo no veículo.",
    "models": [
      "E-JS1",
      "E-JS4",
      "Hunter",
      "T40",
      "T60"
    ],
    "whatsappMessage": "Olá! Preciso de um chaveiro automotivo especializado em JAC. Pode me ajudar? (Chaveiro VB)",
    "seoTitlePrefix": "Chaveiro Automotivo JAC 24h | Abertura e Codificação de Chave",
    "seoDescription": "Chaveiro especializado em JAC: atendimento móvel para abertura de JAC trancado sem danos, codificação e programação de chave JAC, perda total sem a original e chave reserva.",
    "images": [...GALLERY_IMAGES],
    "videos": [],
    "testimonials": [
      {
        id: 1,
        name: 'Djalma Cardoso',
        location: 'Vila Olímpia - SP',
        text: 'Tranquei a chave dentro do meu E-JS1 no estacionamento e fiquei sem saber o que fazer. O atendimento móvel do Chaveiro VB foi super rápido e abriu a porta sem nenhum risco.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Djalma! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 2,
        name: 'Ciro Teixeira',
        location: 'Alto de Pinheiros - SP',
        text: 'Precisei fazer a segunda via da chave presencial do meu E-JS4. Atendimento transparente desde o WhatsApp, equipamentos modernos e chave funcionando perfeitamente.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Ciro! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 3,
        name: 'Júlio Galvão',
        location: 'Lapa - SP',
        text: 'Perdi a única chave do meu Hunter e achei que teria que levar de guincho para a concessionária. A equipe confeccionou e programou uma nova chave com acabamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Júlio! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 4,
        name: 'Sônia Dantas',
        location: 'Bela Vista - SP',
        text: 'Meu T40 parou de reconhecer a chave presencial do nada. Entrei em contato com o Chaveiro VB e resolveram a codificação com total segurança e preço bem mais justo que na autorizada.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Sônia! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 5,
        name: 'Renata Vasconcelos',
        location: 'Itaim Bibi - SP',
        text: 'Fiz a cópia da chave reserva do meu JAC T60 com eles. Trabalho limpo, testaram partida, alarme e travas na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Renata! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 6,
        name: 'Igor Ferreira',
        location: 'Morumbi - SP',
        text: 'Excelente experiência! Precisei de abertura de emergência no meu E-JS1 tarde da noite em São Paulo e o técnico foi extremamente educado e cuidadoso com o carro.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Igor! Ficamos felizes em ajudar com seu veículo.'
      },
      {
        id: 7,
        name: 'Arthur Valente',
        location: 'Perdizes - SP',
        text: 'Recomendo muito o Chaveiro VB para quem tem JAC. Fizeram a programação da chave do meu E-JS4 sem enrolação e com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pelo retorno, Arthur! Um grande abraço da equipe Chaveiro VB.'
      },
      {
        id: 8,
        name: 'Mário Lacerda',
        location: 'Higienópolis - SP',
        text: 'A chave do meu Hunter quebrou e precisei de confecção e codificação. Atendimento nota 10, explicaram todo o processo e o resultado ficou igual ao original.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu demais pela nota 5, Mário! Precisando em São Paulo, estamos à disposição 24h.'
      },
      {
        id: 9,
        name: 'Helena Peixoto',
        location: 'Paraíso - SP',
        text: 'Fui muito bem atendido para fazer a duplicação da chave do meu T40. Organização, pontualidade e zero dor de cabeça.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Helena! Conte sempre com a equipe do Chaveiro VB.'
      },
      {
        id: 10,
        name: 'Francisco Duarte',
        location: 'Anália Franco - SP',
        text: 'Salvei o contato! Abriram meu JAC T60 sem forçar a porta nem estragar a borracha, e ainda aproveitei para fazer uma chave reserva.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos a confiança, Francisco! Ficamos felizes em ajudar com seu veículo.'
      }
    ],
    "services": [
      {
        "title": "Abertura de Carro JAC Sem Danos",
        "description": "Precisa abrir JAC trancado ou destravar JAC com a chave dentro? Nossa unidade móvel realiza abertura de veículo JAC com ferramentas de precisão, sem riscar pintura ou danificar borrachas.",
        "highlights": [
          "Atendimento móvel para abertura",
          "Destravamento técnico sem riscos",
          "Plantão emergencial 24h"
        ]
      },
      {
        "title": "Codificação e Programação de Chave JAC",
        "description": "Serviço completo para codificar chave JAC e programar chave presencial Smart Key e chave codificada elétrica ou diesel com equipamentos especializados e teste completo no veículo.",
        "highlights": [
          "Equipamentos especializados",
          "Chave presencial, canivete e codificada",
          "Sem necessidade de guincho"
        ]
      },
      {
        "title": "Todas as Chaves Perdidas JAC",
        "description": "Chave JAC perdida? Se você perdeu a chave do JAC, fazemos chave JAC sem a original com procedimento seguro, desativando chaves perdidas do sistema.",
        "highlights": [
          "Confeccionar chave JAC do zero",
          "Bloqueio de chave extraviada",
          "Segurança total para o veículo"
        ]
      },
      {
        "title": "Fazer Chave Reserva e Duplicar Chave JAC",
        "description": "Evite emergências fazendo segunda via e cópia de chave codificada JAC. Duplicamos sua chave com acabamento de padrão original, corte preciso e garantia.",
        "highlights": [
          "Cópia de chave codificada JAC",
          "Segunda via de chave presencial",
          "Garantia de funcionamento"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Vocês fazem chave JAC sem a original em caso de perda total?",
        "answer": "Sim. Em casos de todas as chaves perdidas JAC, realizamos todo o procedimento técnico para confeccionar chave JAC do zero, programar a nova chave e invalidar a chave perdida."
      },
      {
        "question": "É seguro contratar abertura de veículo JAC trancado?",
        "answer": "Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir JAC trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas."
      },
      {
        "question": "Quais modelos JAC vocês atendem para codificação e chave reserva?",
        "answer": "Atendemos os principais modelos da linha: E-JS1, E-JS4, Hunter, T40, T60 e outros modelos da montadora, tanto para abertura móvel quanto para duplicar chave JAC e programar chave presencial ou canivete."
      },
      {
        "question": "Preciso levar o JAC de guincho até uma concessionária?",
        "answer": "Não. Nosso chaveiro automotivo para JAC avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico sem você depender de guincho para a concessionária."
      },
      {
        "question": "Como pedir um orçamento para fazer chave codificada JAC?",
        "answer": "Para a abertura do carro vamos até você com atendimento móvel. Para codificação, segunda via ou confecção em perda total, basta informar modelo e ano pelo WhatsApp para passarmos o orçamento transparente."
      },
      {
        "question": "Vocês são concessionária oficial da JAC?",
        "answer": "Não. Somos um chaveiro automotivo independente especializado em veículos JAC nacionais e importados, oferecendo atendimento dedicado e ótimo custo-benefício."
      }
    ]
  },
  {
    id: 'suzuki',
    slug: 'chaveiro-suzuki',
    path: '/chaveiro-suzuki',
    name: 'Suzuki',
    badge: 'CHAVEIRO ESPECIALIZADO EM SUZUKI',
    heroTitle: 'CHAVEIRO AUTOMOTIVO SUZUKI',
    heroSubtitle:
      'Atendimento móvel para abertura de carro Suzuki sem danos, além de codificação e programação de chave presencial, confecção em caso de perda total e cópia de chave reserva com equipamentos de alta precisão.',
    technicalHighlight: 'Atendimento especializado em veículos Suzuki e chaves presenciais com acabamento de padrão original.',
    models: ['Vitara', 'Grand Vitara', 'Jimny', 'Jimny Sierra', 'S-Cross', 'Swift', 'SX4'],
    whatsappMessage:
      'Olá! Preciso de um chaveiro automotivo especializado em Suzuki. Pode me ajudar?',
    seoTitlePrefix: 'Chaveiro Automotivo Suzuki 24h | Abertura e Codificação de Chave',
    seoDescription:
      'Chaveiro especializado em Suzuki: atendimento móvel para abertura de Suzuki trancado sem danos, codificação e programação de chave Suzuki, perda total sem a original e chave reserva.',
    images: [
      '/marcas/suzuki/whatsapp-image-2026-12-28-at-16.03.48-2-.jpeg',
      ...GALLERY_IMAGES
    ],
    videos: [],
    testimonials: [
      {
        id: 901,
        name: 'Carlos Eduardo M.',
        location: 'Atendimento Local',
        text: 'Tranquei a chave do meu Suzuki Grand Vitara no porta-malas e o técnico chegou rápido, abriu sem deixar nenhuma marca na porta.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pela confiança, Carlos! Cuidar do veículo sem deixar marcas é sempre nossa prioridade.'
      },
      {
        id: 902,
        name: 'Rafael T. Oliveira',
        location: 'Atendimento Local',
        text: 'Comprei um Suzuki Jimny Sierra seminovo com apenas uma chave. Fizeram a cópia presencial idêntica à original e testaram tudo na hora.',
        rating: 5,
        image: '',
        ownerReply: 'Ficamos muito felizes com sua avaliação, Rafael! Conte sempre conosco.'
      },
      {
        id: 903,
        name: 'Mariana S. Costa',
        location: 'Atendimento Local',
        text: 'Perdi a única chave do meu Suzuki Vitara. Achei que precisaria de guincho até a concessionária, mas resolveram tudo no local com garantia.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos o retorno, Mariana! Atendimento ágil e sem burocracia.'
      },
      {
        id: 904,
        name: 'Bruno H. Almeida',
        location: 'Atendimento Local',
        text: 'Solicitei a codificação da chave reserva do meu S-Cross. Serviço muito profissional, preço justo e funcionamento perfeito.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pelo feedback, Bruno! Estamos sempre à disposição.'
      },
      {
        id: 905,
        name: 'Felipe N. Cardoso',
        location: 'Atendimento Local',
        text: 'A chave presencial do meu Suzuki Swift parou de reconhecer. Trocaram e reprogramaram com precisão e transparência.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pela recomendação, Felipe! Um grande abraço.'
      },
      {
        id: 906,
        name: 'Gustavo R. Mendes',
        location: 'Atendimento Local',
        text: 'Precisei de abertura emergencial no meu Jimny à noite. Atendimento educado, rápido e sem forçar vidro ou borracha.',
        rating: 5,
        image: '',
        ownerReply: 'Nosso plantão 24h está sempre pronto para emergências, Gustavo!'
      },
      {
        id: 907,
        name: 'Thiago L. Ferreira',
        location: 'Atendimento Local',
        text: 'Fiz a segunda chave do meu SX4. Tudo muito bem organizado e testado na minha frente antes de finalizar.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu pela confiança, Thiago! Conte sempre com nossa equipe.'
      },
      {
        id: 908,
        name: 'Daniela P. Rocha',
        location: 'Atendimento Local',
        text: 'Excelente atendimento para meu Grand Vitara. Resolveram a perda total sem enrolação e entregaram funcionando 100%.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Daniela! Sempre às ordens.'
      }
    ],
    services: [
      {
        title: 'Abertura de Carro Suzuki Sem Danos',
        description:
          'Precisa abrir Suzuki trancado ou destravar Suzuki com a chave dentro? Nossa unidade móvel realiza abertura de veículo Suzuki com ferramentas de precisão, sem riscar pintura ou danificar borrachas.',
        highlights: ['Atendimento móvel para abertura', 'Destravamento técnico sem riscos', 'Plantão emergencial 24h']
      },
      {
        title: 'Codificação e Programação de Chave Suzuki',
        description:
          'Serviço completo para codificar chave Suzuki e programar chave Suzuki presencial ou canivete com equipamentos de última geração e teste completo no veículo.',
        highlights: ['Equipamentos de alta precisão', 'Chave presencial e telecomando', 'Sem necessidade de guincho']
      },
      {
        title: 'Todas as Chaves Perdidas Suzuki',
        description:
          'Chave Suzuki perdida? Se você perdeu a chave do Suzuki, fazemos chave Suzuki sem a original com procedimento seguro, desativando chaves perdidas do sistema.',
        highlights: ['Confeccionar chave Suzuki do zero', 'Bloqueio de chave extraviada', 'Segurança total para o veículo']
      },
      {
        title: 'Fazer Chave Reserva e Duplicar Chave Suzuki',
        description:
          'Evite emergências fazendo cópia de chave codificada Suzuki. Duplicamos sua chave com acabamento padrão original, corte preciso da lâmina de emergência e garantia.',
        highlights: ['Cópia de chave codificada Suzuki', 'Corte pantográfico de precisão', 'Garantia de funcionamento']
      }
    ],
    faqs: [
      {
        question: 'Vocês fazem chave Suzuki sem a original em caso de perda total?',
        answer:
          'Sim. Em casos de todas as chaves perdidas Suzuki, realizamos todo o procedimento técnico para confeccionar chave Suzuki do zero, programar a nova chave e invalidar a chave perdida.'
      },
      {
        question: 'É seguro contratar abertura de veículo Suzuki trancado?',
        answer:
          'Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir Suzuki trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas.'
      },
      {
        question: 'Quais modelos Suzuki vocês atendem para codificação e chave reserva?',
        answer:
          'Atendemos os principais modelos da linha: Suzuki Vitara, Grand Vitara, Jimny, Jimny Sierra, S-Cross, Swift e SX4, tanto para abertura móvel quanto para duplicar chave Suzuki e programar chave presencial.'
      },
      {
        question: 'Preciso levar o Suzuki de guincho até uma concessionária?',
        answer:
          'Não. Nosso chaveiro automotivo para Suzuki avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico no local sem você depender de guincho.'
      },
      {
        question: 'Como funciona o atendimento para fazer chave codificada Suzuki?',
        answer:
          'Para a abertura do carro vamos até você com atendimento móvel 24h. Para codificação ou confecção em perda total, avaliamos ano e modelo pelo WhatsApp com total transparência e garantia.'
      },
      {
        question: 'Vocês são concessionária oficial da Suzuki?',
        answer:
          'Não. Somos um chaveiro automotivo independente especializado em veículos nacionais e importados, oferecendo atendimento dedicado e ótimo custo-benefício.'
      }
    ]
  },
  {
    id: 'subaru',
    slug: 'chaveiro-subaru',
    path: '/chaveiro-subaru',
    name: 'Subaru',
    badge: 'CHAVEIRO ESPECIALIZADO EM SUBARU',
    heroTitle: 'CHAVEIRO AUTOMOTIVO SUBARU',
    heroSubtitle:
      'Atendimento móvel para abertura de carro Subaru sem danos, além de codificação e programação de chave presencial, confecção em caso de perda total e cópia de chave reserva com equipamentos de alta precisão.',
    technicalHighlight: 'Atendimento especializado em veículos Subaru e chaves presenciais com acabamento de padrão original.',
    models: ['Forester', 'XV', 'Outback', 'Impreza', 'WRX', 'Legacy', 'Crosstrek'],
    whatsappMessage:
      'Olá! Preciso de um chaveiro automotivo especializado em Subaru. Pode me ajudar?',
    seoTitlePrefix: 'Chaveiro Automotivo Subaru 24h | Abertura e Codificação de Chave',
    seoDescription:
      'Chaveiro especializado em Subaru: atendimento móvel para abertura de Subaru trancado sem danos, codificação e programação de chave Subaru, perda total sem a original e chave reserva.',
    images: [
      '/marcas/subaru/whatsapp-image-2026-12-28-at-16.03.32-1-.jpeg',
      ...GALLERY_IMAGES
    ],
    videos: [],
    testimonials: [
      {
        id: 951,
        name: 'Henrique V. Barros',
        location: 'Atendimento Local',
        text: 'Deixei a chave do meu Subaru Forester dentro do carro. O técnico chegou rápido, abriu sem deixar nenhum risco e resolveu tudo com muita atenção.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pela confiança, Henrique! Preservar o veículo sem marcas é nossa prioridade.'
      },
      {
        id: 952,
        name: 'Rodrigo A. Teixeira',
        location: 'Atendimento Local',
        text: 'Comprei um Subaru XV que veio só com uma chave. Explicaram todo o processo e a chave presencial reserva ficou idêntica à original.',
        rating: 5,
        image: '',
        ownerReply: 'Ficamos muito felizes com a sua avaliação, Rodrigo! Conte sempre conosco.'
      },
      {
        id: 953,
        name: 'Marcelo F. Duarte',
        location: 'Atendimento Local',
        text: 'Perdi a única chave do meu Subaru Outback. Fizeram a programação do zero no local sem precisar chamar guincho.',
        rating: 5,
        image: '',
        ownerReply: 'Agradecemos o retorno, Marcelo! É um prazer atender com precisão e agilidade.'
      },
      {
        id: 954,
        name: 'André L. Santana',
        location: 'Atendimento Local',
        text: 'Solicitei a cópia da chave do meu WRX. Atendimento muito profissional, valor justo e tudo testado na hora.',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pelo feedback, André! Estamos à disposição sempre que precisar.'
      },
      {
        id: 955,
        name: 'Lucas M. Ribeiro',
        location: 'Atendimento Local',
        text: 'A chave do meu Impreza parou de responder e outros lugares não mexiam. Aqui resolveram com segurança e rapidez.',
        rating: 5,
        image: '',
        ownerReply: 'Obrigado pela recomendação, Lucas! Um grande abraço da nossa equipe.'
      },
      {
        id: 956,
        name: 'Eduardo C. Vieira',
        location: 'Atendimento Local',
        text: 'Precisei destravar meu Legacy de madrugada. Serviço limpo, sem forçar vidro nem borracha.',
        rating: 5,
        image: '',
        ownerReply: 'Nosso plantão 24h está sempre pronto, Eduardo. Muito obrigado!'
      },
      {
        id: 957,
        name: 'Fernando G. Lopes',
        location: 'Atendimento Local',
        text: 'Fiz a segunda chave do meu Subaru Crosstrek. Tudo bem organizado e funcionamento impecável.',
        rating: 5,
        image: '',
        ownerReply: 'Valeu pela confiança, Fernando! Conte conosco sempre.'
      },
      {
        id: 958,
        name: 'Patrícia S. Nogueira',
        location: 'Atendimento Local',
        text: 'Excelente atendimento do início ao fim para o meu Forester. Recomendo muito!',
        rating: 5,
        image: '',
        ownerReply: 'Muito obrigado pela avaliação, Patrícia! Sempre às ordens.'
      }
    ],
    services: [
      {
        title: 'Abertura de Carro Subaru Sem Danos',
        description:
          'Precisa abrir Subaru trancado ou destravar Subaru com a chave dentro? Nossa unidade móvel realiza abertura de veículo Subaru com ferramentas de precisão, sem riscar pintura ou danificar borrachas.',
        highlights: ['Atendimento móvel para abertura', 'Destravamento técnico sem riscos', 'Plantão emergencial 24h']
      },
      {
        title: 'Codificação e Programação de Chave Subaru',
        description:
          'Serviço completo para codificar chave Subaru e programar chave Subaru presencial com equipamentos de última geração e teste completo no veículo.',
        highlights: ['Equipamentos de alta precisão', 'Chave presencial e telecomando', 'Sem necessidade de guincho']
      },
      {
        title: 'Todas as Chaves Perdidas Subaru',
        description:
          'Chave Subaru perdida? Se você perdeu a chave do Subaru, fazemos chave Subaru sem a original com procedimento seguro, desativando chaves perdidas do sistema.',
        highlights: ['Confeccionar chave Subaru do zero', 'Bloqueio de chave extraviada', 'Segurança total para o veículo']
      },
      {
        title: 'Fazer Chave Reserva e Duplicar Chave Subaru',
        description:
          'Evite emergências fazendo cópia de chave codificada Subaru. Duplicamos sua chave com acabamento padrão original, corte preciso da lâmina de emergência e garantia.',
        highlights: ['Cópia de chave codificada Subaru', 'Corte pantográfico de precisão', 'Garantia de funcionamento']
      }
    ],
    faqs: [
      {
        question: 'Vocês fazem chave Subaru sem a original em caso de perda total?',
        answer:
          'Sim. Em casos de todas as chaves perdidas Subaru, realizamos todo o procedimento técnico para confeccionar chave Subaru do zero, programar a nova chave e invalidar a chave perdida.'
      },
      {
        question: 'É seguro contratar abertura de veículo Subaru trancado?',
        answer:
          'Totalmente seguro. Nossa unidade móvel utiliza técnicas e ferramentas específicas para abrir Subaru trancado sem forçar portas, sem marcar o vidro e sem danificar o sistema de travas.'
      },
      {
        question: 'Quais modelos Subaru vocês atendem para codificação e chave reserva?',
        answer:
          'Atendemos os principais modelos da linha: Subaru Forester, XV, Outback, Impreza, WRX, Legacy e Crosstrek, tanto para abertura móvel quanto para duplicar chave Subaru e programar chave presencial.'
      },
      {
        question: 'Preciso levar o Subaru de guincho até uma concessionária?',
        answer:
          'Não. Nosso chaveiro automotivo para Subaru avalia o caso pelo WhatsApp e cuida de todo o procedimento técnico no local sem você depender de guincho.'
      },
      {
        question: 'Como funciona o atendimento para fazer chave codificada Subaru?',
        answer:
          'Para a abertura do carro vamos até você com atendimento móvel 24h. Para codificação ou confecção em perda total, avaliamos ano e modelo pelo WhatsApp com total transparência e garantia.'
      },
      {
        question: 'Vocês são concessionária oficial da Subaru?',
        answer:
          'Não. Somos um chaveiro automotivo independente especializado em veículos importados, oferecendo atendimento dedicado e ótimo custo-benefício.'
      }
    ]
  },
];

export const getBrandByPath = (pathname: string): BrandLandingConfig | undefined => {
  const clean = pathname.toLowerCase().split('?')[0].split('#')[0].replace(/\/+$/, '');
  return BRAND_LANDING_PAGES.find(b => b.path === clean || clean.endsWith(b.path));
};

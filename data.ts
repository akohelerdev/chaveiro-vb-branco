import { Key, Car, Wrench, Shield, Home, Clock, MapPin, Star, Bike, Unlock, ShieldCheck } from 'lucide-react';
import { ServiceItem, Testimonial, Stat, FaqItem } from './types';


export const COMPANY_INFO = {
  name: "Chaveiro VB",
  whatsapp: "5511978218951",
  phone: "(11) 97821-8951",
  address: "Atendimento 24h em toda a Capital de São Paulo - SP",
  neighborhood: "São Paulo-SP",
  city: "São Paulo-SP",
  region: "São Paulo-SP",
  addressLink: "https://www.google.com/maps?q=Sao+Paulo+-+SP",
  instagram: "https://www.instagram.com/vb_chaveiro?igsh=eHp3NjlmamhwNmE4",
  whatsappMessage: "Olá, vim do site Chaveiro VB e preciso de um serviço de chaveiro.",
  logo: "https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/Chaveiro%20VB/VB%20Branco.png?tr=w-200,f-auto,q-80"
};

export const ROUTES = {
  HOME: '/',
  AUTOMOTIVO: '/automotivo',
  AUTOMOTIVE: '/automotivo',
  ABERTURA_VEICULOS: '/abertura-de-veiculos',
  CHAVES_CODIFICADAS: '/chaves-codificadas',
  CHAVE_CANIVETE: '/chaves-canivete',
  CHAVE_PRESENCIAL: '/chaves-presencial',
  MOTOS: '/motos',
  FECHADURAS: '/fechaduras',
  TROCA_FECHADURAS: '/fechaduras',
} as const;

export const navigateTo = (path: string) => {
  const cleanPath = path.startsWith('/') ? path : '/' + path;
  if (window.location.pathname !== cleanPath || window.location.hash) {
    window.history.pushState({}, '', cleanPath);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
};

export const SERVICES: ServiceItem[] = [
  {
    id: 2,
    title: "Chaveiro Automotivo",
    items: ["Abertura de veículos", "Chaves codificadas", "Chave Canivete", "Smart Key / Presencial"],
    image: "/assets/aistudio/copia_de_chaves_automotivas_9257cbcc.webp",
    icon: Car,
    whatsappMessage: "Olá, vim do site Chaveiro VB e preciso de um serviço de chaveiro automotivo.",
    link: "/automotivo"
  },
  {
    id: 11,
    title: "Abertura de Veículos sem Danos",
    items: ["Chave trancada dentro", "Abertura técnica sem riscos", "Carros nacionais e importados"],
    image: "/assets/aistudio/Chaveiro_Automotivo_e_Residencial_e7831e4e.webp",
    icon: ShieldCheck,
    whatsappMessage: "Olá, vim do site Chaveiro VB e preciso de um serviço de chaveiro para abertura.",
    link: "/abertura-de-veiculos"
  },
  {
    id: 1,
    title: "Abertura de Portas",
    items: ["Portas residenciais", "Portas emperradas", "Sem danos à estrutura"],
    image: "/assets/aistudio/abertura_de_portas_79e9d019.webp",
    icon: Home,
    whatsappMessage: "Olá, vim do site Chaveiro VB e preciso de um serviço de chaveiro."
  },
  {
    id: 3,
    title: "Cópia de Chaves",
    items: ["Comuns e codificadas", "Chaveiro móvel", "Precisão técnica"],
    image: "/assets/aistudio/copia_de_chave_f03df0fb.webp",
    icon: Key,
    whatsappMessage: "Olá, vim do site Chaveiro VB e preciso de um serviço de chaveiro."
  },
  {
    id: 4,
    title: "Troca de Fechaduras",
    items: ["Cilindros", "Fechaduras inteligentes", "Manutenção completa"],
    image: "/assets/aistudio/WhatsApp_Image_2026-07-07_at_13.11.50__1__b0eb3841.webp",
    icon: Wrench,
    whatsappMessage: "Olá, vim do site Chaveiro VB e preciso de um serviço de chaveiro.",
    link: "/troca-de-fechaduras"
  },
  {
    id: 5,
    title: "Chaveiro para Motos",
    items: ["Chaves de Presença (Smart Keys)", "Cópias Codificadas", "Abertura de Baús e Travas"],
    image: "/assets/aistudio/chaveiro_para_motos_2578faaa.webp",
    icon: Bike,
    whatsappMessage: "Olá, vim do site Chaveiro VB e preciso de um serviço de chaveiro para minha moto.",
    link: "/motos"
  }
];

export const PRIME_GALLERY_ODD = [
  "/assets/prime/trabalho-01.jpg",
  "/assets/prime/trabalho-03.jpg",
  "/assets/prime/trabalho-05.jpg",
  "/assets/prime/trabalho-07.jpg",
  "/assets/prime/trabalho-11.jpg",
  "/assets/prime/trabalho-13.jpg"
];

export const PRIME_GALLERY_EVEN = [
  "/assets/prime/trabalho-02.jpg",
  "/assets/prime/trabalho-08.jpg",
  "/assets/prime/trabalho-10.jpg",
  "/assets/prime/trabalho-12.jpg"
];

const BASE_GALLERY_IMAGES = [
  "/assets/aistudio/chaveiro__14__81843189.webp",
  "/assets/aistudio/chaveiro__15__dda6cb28.webp",
  "/assets/aistudio/chaveiro__13__366ecc04.webp",
  "/assets/aistudio/chaveiro__12__3470a65c.webp",
  "/assets/aistudio/chaveiro__1__a42b7bff.webp",
  "/assets/aistudio/copia_de_chave_presen_a_e926370f.webp",
  "/assets/aistudio/copia_de_chave_canivete_c32c3b5f.webp",
  "/assets/aistudio/copia_de_chaves_automotivas_9257cbcc.webp",
  "/assets/aistudio/chave_codificada_61bbf99e.webp",
  "/assets/aistudio/chaveiro_automotivo_d128a69e.webp",
  "/assets/aistudio/chaveiro_perto_de_mim_810bc103.webp",
  "/assets/aistudio/chaveiro_por_perto_a70100ed.webp",
  "/assets/aistudio/chaveiro_urgente_bb7a0916.webp",
  "/assets/aistudio/telefone_de_chaveiro_3353b581.webp",
  "/assets/aistudio/preciso_de_um_chaveiro_deb6c779.webp"
];

export const GALLERY_IMAGES = [
  ...PRIME_GALLERY_ODD,
  ...PRIME_GALLERY_EVEN,
  ...BASE_GALLERY_IMAGES
];

export const GALLERY_IMAGES_ALT = [
  ...PRIME_GALLERY_EVEN,
  ...PRIME_GALLERY_ODD,
  ...BASE_GALLERY_IMAGES
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Alexandre Albuquerque", location: "Mooca - SP", text: "A chave da minha porta principal quebrou dentro da fechadura à noite. O profissional do Chaveiro VB resolveu tudo com muito cuidado, tirou o pedaço quebrado sem estragar a fechadura e já deixou uma cópia nova pronta. Atendimento excelente!", rating: 5, image: "", ownerReply: "" },
  { id: 2, name: "Beatriz Diniz", location: "Tatuapé - SP", text: "Acabei de me mudar para um apartamento no Tatuapé e solicitei a troca dos segredos das duas portas. O atendimento foi pontual, educado e muito organizado. Me senti totalmente seguro com o serviço.", rating: 5, image: "", ownerReply: "" },
  { id: 3, name: "Caio Galvão", location: "Vila Mariana - SP", text: "Esqueci a chave pelo lado de dentro e a porta bateu sozinha. Chamei pelo WhatsApp e o chaveiro abriu a porta com total cuidado, sem deixar nenhuma marca ou arranhão na madeira.", rating: 5, image: "", ownerReply: "" },
  { id: 4, name: "Daniela Lemos", location: "Bela Vista - SP", text: "Precisei de várias cópias de chaves residenciais e tetra para a equipe do meu escritório. Todas funcionaram perfeitamente logo na primeira tentativa, bem macias na fechadura.", rating: 5, image: "", ownerReply: "" },
  { id: 5, name: "Eduardo Oliveira", location: "Pinheiros - SP", text: "A fechadura do portão de casa estava travando há dias até parar de vez. O técnico do Chaveiro VB desmontou, fez a manutenção completa e regulou tudo. Preço justo e trabalho muito honesto.", rating: 5, image: "", ownerReply: "" },
  { id: 6, name: "Fernanda Rezende", location: "Santana - SP", text: "Solicitei a instalação de uma trava auxiliar tetra na porta social. O acabamento ficou impecável e a chave gira com muita suavidade. Recomendo de olhos fechados.", rating: 5, image: "", ownerReply: "" },
  { id: 7, name: "Gabriel Vasconcelos", location: "Ipiranga - SP", text: "Fiquei trancada para fora de casa no domingo e o Chaveiro VB me salvou. Atendimento super educado, valor combinado antes pelo WhatsApp e serviço muito caprichado.", rating: 5, image: "", ownerReply: "" },
  { id: 8, name: "Helena Bastos", location: "Perdizes - SP", text: "Perdi a chave da porta dos fundos e não tinha reserva. O profissional conseguiu confeccionar uma chave nova direto pelo cilindro, sem precisar trocar a fechadura inteira.", rating: 5, image: "", ownerReply: "" },
  { id: 9, name: "Igor Fonseca", location: "Moema - SP", text: "Fiz a troca da fechadura do portão da garagem com o Chaveiro VB. Técnico muito atencioso, trabalho limpo e tudo testado na minha frente antes de finalizar.", rating: 5, image: "", ownerReply: "" },
  { id: 10, name: "Juliana Lacerda", location: "Consolação - SP", text: "Atendimento de emergência nota 10 no Centro de São Paulo. Desde o contato inicial no WhatsApp até a abertura da porta do apartamento, tudo foi muito profissional.", rating: 5, image: "", ownerReply: "" }
];

export const AUTO_TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Kleber Pacheco", location: "Mooca - SP", text: "A chave do meu Gol travou na ignição no estacionamento e não virava de jeito nenhum. O técnico do Chaveiro VB reparou o miolo com muita calma e a partida voltou a ficar macia.", rating: 5, image: "", ownerReply: "" },
  { id: 2, name: "Larissa Teixeira", location: "Tatuapé - SP", text: "Perdi a única chave do meu HB20 no shopping. A equipe foi até o estacionamento, fez a chave codificada nova do zero e o carro ligou normalmente. Evitou ter que chamar guincho!", rating: 5, image: "", ownerReply: "" },
  { id: 3, name: "Marcelo Amaral", location: "Jardins - SP", text: "Quebrei a chave do meu Civic dentro do contato na hora de sair para o trabalho. O profissional retirou o pedaço quebrado sem danificar nada e já fez uma cópia nova funcionando perfeitamente.", rating: 5, image: "", ownerReply: "" },
  { id: 4, name: "Natália Domingues", location: "Vila Mariana - SP", text: "Meu Jeep Renegade parou de reconhecer a chave no painel. O Chaveiro VB fez a reprogramação e resolveu o problema de primeira. Serviço excelente!", rating: 5, image: "", ownerReply: "" },
  { id: 5, name: "Otávio Camargo", location: "Ipiranga - SP", text: "Meu carro de trabalho deu problema no contato de partida no meio do dia. O atendimento do Chaveiro VB foi super ágil e profissional, voltei a rodar no mesmo dia.", rating: 5, image: "", ownerReply: "" },
  { id: 6, name: "Patrícia Fagundes", location: "Pinheiros - SP", text: "Fiz a cópia da chave automotiva com telecomando para o meu Onix. O técnico testou a partida, as travas e o alarme na minha frente. Acabamento de primeira qualidade.", rating: 5, image: "", ownerReply: "" },
  { id: 7, name: "Rafael Junqueira", location: "Santana - SP", text: "A ignição da minha Ranger travou e não soltava a chave. O chaveiro identificou o problema na hora e fez o reparo com muita competência.", rating: 5, image: "", ownerReply: "" },
  { id: 8, name: "Sabrina Nogueira", location: "Bela Vista - SP", text: "Atendimento impecável no domingo de manhã. Minha chave desprogramou após trocar a bateria do carro e o técnico do Chaveiro VB resolveu tudo com muita educação e preço justo.", rating: 5, image: "", ownerReply: "" },
  { id: 9, name: "Thiago Queiroz", location: "Moema - SP", text: "Serviço de altíssimo nível para o meu Peugeot 3008. Fizeram a codificação da chave nova sem nenhum alerta no painel e com garantia. Super recomendo!", rating: 5, image: "", ownerReply: "" },
  { id: 10, name: "Vanessa Tavares", location: "República - SP", text: "Precisei de um chaveiro automotivo de urgência no Centro de São Paulo. Orçamento claro pelo WhatsApp, sem surpresas na hora de pagar e serviço 100% garantido.", rating: 5, image: "", ownerReply: "" }
];

export const ABERTURA_TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Adriano Aguiar", location: "Mooca - SP", text: "Deixei a chave na ignição do meu Corolla e o carro travou sozinho. O técnico do Chaveiro VB abriu a porta com total cuidado, sem riscar a pintura e sem mexer na borracha.", rating: 5, image: "", ownerReply: "" },
  { id: 2, name: "Bruna Duarte", location: "Tatuapé - SP", text: "Tranquei minha bolsa com a chave dentro do porta-malas do Compass no mercado. O profissional abriu o veículo sem forçar nada e resolveu meu sufoco com muita educação.", rating: 5, image: "", ownerReply: "" },
  { id: 3, name: "César Henriques", location: "Pinheiros - SP", text: "Tranquei a chave dentro da minha Hilux. O técnico do Chaveiro VB fez a abertura sem forçar a porta e sem deixar nenhuma marca na lataria. Trabalho realmente profissional.", rating: 5, image: "", ownerReply: "" },
  { id: 4, name: "Débora Neves", location: "Vila Mariana - SP", text: "Meu carro travou comigo do lado de fora com o celular e a chave lá dentro. Consegui ligar para o Chaveiro VB e fui atendida com muita agilidade e simpatia.", rating: 5, image: "", ownerReply: "" },
  { id: 5, name: "Evandro Santana", location: "Santana - SP", text: "Fiquei trancado para fora do meu Civic à noite em um posto na Zona Norte. O chaveiro foi super educado, cobrou exatamente o combinado e abriu o carro sem nenhum dano.", rating: 5, image: "", ownerReply: "" },
  { id: 6, name: "Flávia Zanetti", location: "Jardins - SP", text: "Precisei abrir uma BMW que travou com a chave dentro. Fiquei impressionada com o domínio técnico do profissional do Chaveiro VB. Zero marcas e serviço impecável!", rating: 5, image: "", ownerReply: "" },
  { id: 7, name: "Gustavo Coelho", location: "Ipiranga - SP", text: "Esqueci a chave dentro da minha Toro travada. O técnico destravou o veículo sem arranhar nada e com muita habilidade. Recomendo para toda São Paulo.", rating: 5, image: "", ownerReply: "" },
  { id: 8, name: "Heloísa Barreto", location: "Bela Vista - SP", text: "Meu cachorrinho pisou na trava da porta e trancou o carro com a chave dentro. O pessoal do Chaveiro VB deu prioridade total ao meu chamado e resolveu tudo com muita calma.", rating: 5, image: "", ownerReply: "" },
  { id: 9, name: "Ivan Esteves", location: "Consolação - SP", text: "Tranquei a chave dentro do furgão de entregas no Centro. O profissional do Chaveiro VB abriu rapidinho sem estragar a fechadura e consegui cumprir meu roteiro.", rating: 5, image: "", ownerReply: "" },
  { id: 10, name: "Jéssica Haddad", location: "Moema - SP", text: "Serviço de abertura automotiva excelente. Técnico educado, preço justo e zero riscos na porta do meu carro. Nota 10 para o Chaveiro VB!", rating: 5, image: "", ownerReply: "" }
];

export const CHAVES_TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Leonardo Macedo", location: "Mooca - SP", text: "Perdi a chave codificada do meu Cruze e não tinha reserva. O Chaveiro VB veio até o meu condomínio, confeccionou e programou a chave nova na hora. Serviço impecável!", rating: 5, image: "", ownerReply: "" },
  { id: 2, name: "Mariana Peixoto", location: "Tatuapé - SP", text: "Fiz a cópia codificada do meu Sandero. O profissional testou a partida e o alarme na minha frente antes de finalizar. Muito transparente e caprichoso.", rating: 5, image: "", ownerReply: "" },
  { id: 3, name: "Nélson Sampaio", location: "Centro - SP", text: "A chave do meu Palio desprogramou depois que a bateria acabou e o carro não ligava. O técnico do Chaveiro VB fez a reprogramação e o carro voltou a pegar de primeira.", rating: 5, image: "", ownerReply: "" },
  { id: 4, name: "Olívia Xavier", location: "Pinheiros - SP", text: "Fiz a chave codificada reserva do meu Toyota Yaris no estacionamento do trabalho. Valor muito mais justo que na concessionária e chave original com garantia.", rating: 5, image: "", ownerReply: "" },
  { id: 5, name: "Paulo Cardoso", location: "Vila Mariana - SP", text: "A lâmina da chave da minha Ranger estava muito gasta e enroscando na ignição. Fizeram uma chave nova com corte perfeito que gira super macia.", rating: 5, image: "", ownerReply: "" },
  { id: 6, name: "Raquel Guimarães", location: "Santana - SP", text: "Atendimento excelente para codificação da chave do meu Peugeot 208. Tudo feito com cuidado e garantia. Recomendo muito o Chaveiro VB!", rating: 5, image: "", ownerReply: "" },
  { id: 7, name: "Rodrigo Machado", location: "Jardins - SP", text: "Excelente trabalho na chave codificada da minha Amarok. Encaixe perfeito na ignição, reconhecimento imediato no painel e atendimento muito profissional.", rating: 5, image: "", ownerReply: "" },
  { id: 8, name: "Simone Ribeiro", location: "Ipiranga - SP", text: "Fiz uma cópia codificada com controle para o meu HB20. O alcance do alarme ficou ótimo e a partida funciona perfeitamente. Super indico o Chaveiro VB.", rating: 5, image: "", ownerReply: "" },
  { id: 9, name: "Túlio Valente", location: "Perdizes - SP", text: "Perdi a chave do carro no domingo à tarde e o Chaveiro VB me atendeu. Confeccionou a chave codificada do zero e ainda desativou a chave perdida.", rating: 5, image: "", ownerReply: "" },
  { id: 10, name: "Viviane Bittencourt", location: "Bela Vista - SP", text: "Técnico super educado e capacitado. A chave codificada do meu Fiat Pulse ficou idêntica à original de fábrica e testada na hora.", rating: 5, image: "", ownerReply: "" }
];

export const MOTO_TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "André Albuquerque", location: "Mooca - SP", text: "Perdi a chave de presença da minha Honda PCX. O Chaveiro VB veio até a minha garagem e programou uma nova Smart Key original sem precisar trocar peças da moto.", rating: 5, image: "", ownerReply: "" },
  { id: 2, name: "Bárbara Diniz", location: "Tatuapé - SP", text: "A chave da minha BMW GS entortou na tampa do tanque. O técnico retirou sem arranhar nada e já fez uma chave codificada nova pronta para rodar.", rating: 5, image: "", ownerReply: "" },
  { id: 3, name: "Cláudio Galvão", location: "Vila Mariana - SP", text: "A chave presencial da minha Yamaha NMAX parou de responder. O profissional do Chaveiro VB fez o reparo e a sincronização na hora e voltou a funcionar perfeitamente.", rating: 5, image: "", ownerReply: "" },
  { id: 4, name: "Denise Lemos", location: "Santana - SP", text: "Fiz a cópia codificada da minha Honda CB 650R com o Chaveiro VB. Serviço limpo, sem mexer na fiação da moto e tudo testado na hora.", rating: 5, image: "", ownerReply: "" },
  { id: 5, name: "Fábio Oliveira", location: "Pinheiros - SP", text: "Quebrei a chave dentro da fechadura do baú da minha moto no meio do dia. O técnico extraiu o pedaço quebrado sem danificar o baú e fez uma chave nova na hora.", rating: 5, image: "", ownerReply: "" },
  { id: 6, name: "Giovanna Rezende", location: "Ipiranga - SP", text: "Perdi a chave da minha Yamaha Lander 250. O chaveiro confeccionou a chave nova direto pelo segredo da ignição sem precisar desmontar a moto toda.", rating: 5, image: "", ownerReply: "" },
  { id: 7, name: "Henrique Vasconcelos", location: "Jardins - SP", text: "Fiz a cópia da Smart Key para minha Yamaha XMAX 250. Testamos a abertura do banco, tanque e partida. Tudo funcionando perfeitamente!", rating: 5, image: "", ownerReply: "" },
  { id: 8, name: "Isabela Bastos", location: "Bela Vista - SP", text: "Excelente atendimento para a minha Kawasaki. Cuidado extremo com a moto e chave codificada funcionando de primeira. Nota 10!", rating: 5, image: "", ownerReply: "" },
  { id: 9, name: "Jonas Fonseca", location: "Moema - SP", text: "O miolo de ignição da minha Titan 160 estava emperrando demais. O técnico fez a limpeza e revisão completa e ficou macio como novo.", rating: 5, image: "", ownerReply: "" },
  { id: 10, name: "Karina Lacerda", location: "Consolação - SP", text: "A chave da minha moto entortou no meio das entregas no Centro. O Chaveiro VB me socorreu na rua mesmo e resolveu tudo sem burocracia. Recomendo muito!", rating: 5, image: "", ownerReply: "" }
];

export const CANIVETE_TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Leandro Pacheco", location: "Mooca - SP", text: "A mola da chave canivete do meu Fox quebrou e a lâmina não parava fechada. O Chaveiro VB trocou a carcaça e o mecanismo na hora e ficou super firme.", rating: 5, image: "", ownerReply: "" },
  { id: 2, name: "Mônica Teixeira", location: "Tatuapé - SP", text: "Transformei a chave simples do meu Gol em uma chave canivete com telecomando no Chaveiro VB. Ficou linda, prática e funcionando perfeitamente!", rating: 5, image: "", ownerReply: "" },
  { id: 3, name: "Orlando Amaral", location: "Bela Vista - SP", text: "Os botões da chave canivete do meu Onix estavam rasgados. Eles trocaram apenas a carcaça aproveitando minha placa original, o que me fez economizar bastante.", rating: 5, image: "", ownerReply: "" },
  { id: 4, name: "Priscila Domingues", location: "Vila Mariana - SP", text: "A lâmina da chave canivete do meu Civic entortou. Fizeram uma lâmina nova certinha e montaram no canivete. Ficou alinhada e macia na ignição.", rating: 5, image: "", ownerReply: "" },
  { id: 5, name: "Renato Camargo", location: "Pinheiros - SP", text: "Fiz uma chave canivete reserva completa para o meu Renegade. Material resistente, ótimo acabamento e tudo testado na minha frente.", rating: 5, image: "", ownerReply: "" },
  { id: 6, name: "Sandra Fagundes", location: "Santana - SP", text: "Minha chave canivete caiu no chão e parou de acionar o alarme. O técnico do Chaveiro VB consertou o botão interno por um valor super justo.", rating: 5, image: "", ownerReply: "" },
  { id: 7, name: "Vinícius Junqueira", location: "Jardins - SP", text: "Atendimento impecável do Chaveiro VB para fazer a chave canivete da minha Amarok. Corte preciso, alarme funcionando de longe e garantia.", rating: 5, image: "", ownerReply: "" },
  { id: 8, name: "Yasmin Nogueira", location: "Ipiranga - SP", text: "A carcaça da chave canivete do meu Peugeot 208 estava toda gasta. Colocaram uma carcaça nova com botões firmes que ficou excelente.", rating: 5, image: "", ownerReply: "" },
  { id: 9, name: "Wagner Queiroz", location: "Consolação - SP", text: "Ótimo custo-benefício para chave canivete de Renault Duster. Muito mais acessível que na concessionária e o telecomando funciona perfeitamente.", rating: 5, image: "", ownerReply: "" },
  { id: 10, name: "Tatiana Tavares", location: "Moema - SP", text: "Atendimento honesto e educado. Achei que precisaria de uma chave completa nova, mas o técnico trocou apenas a lâmina e o botão do meu canivete. Nota mil!", rating: 5, image: "", ownerReply: "" }
];

export const PRESENCIAL_TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Arthur Aguiar", location: "Mooca - SP", text: "Perdi a chave de presença do meu Corolla Cross na garagem. O Chaveiro VB veio até o local, programou a nova Smart Key original e desativou a chave perdida por segurança.", rating: 5, image: "", ownerReply: "" },
  { id: 2, name: "Bianca Duarte", location: "Jardins - SP", text: "Meu Jeep Compass não reconhecia a chave presencial no botão Start/Stop. O técnico veio até os Jardins e resolveu a sincronização na hora. Atendimento excelente!", rating: 5, image: "", ownerReply: "" },
  { id: 3, name: "Danilo Henriques", location: "Vila Mariana - SP", text: "Fiz a cópia da chave presencial da minha BMW 320i com o Chaveiro VB. Tudo feito com muito cuidado, sem desmontar o painel do carro. Serviço de ponta!", rating: 5, image: "", ownerReply: "" },
  { id: 4, name: "Elaine Neves", location: "Pinheiros - SP", text: "A chave presencial da minha Tracker molhou e parou de funcionar. A equipe do Chaveiro VB recuperou a placa e reprogramou a função de presença no mesmo dia.", rating: 5, image: "", ownerReply: "" },
  { id: 5, name: "Felipe Santana", location: "Tatuapé - SP", text: "Programação de chave presencial para Nissan Kicks feita. A abertura na maçaneta e a partida no botão ficaram funcionando como de fábrica.", rating: 5, image: "", ownerReply: "" },
  { id: 6, name: "Gisele Zanetti", location: "Santana - SP", text: "Fiz uma segunda chave presencial para o meu Jeep Renegade. Técnico super pontual, educado e também cortou a lâmina de emergência interna com perfeição.", rating: 5, image: "", ownerReply: "" },
  { id: 7, name: "Hugo Coelho", location: "Ipiranga - SP", text: "Cópia de Smart Key para Ford Ranger feita no estacionamento. Profissional do Chaveiro VB dominava totalmente o serviço e testou tudo na minha frente.", rating: 5, image: "", ownerReply: "" },
  { id: 8, name: "Irene Barreto", location: "Bela Vista - SP", text: "Orçamento muito justo para chave presencial de Audi Q3. Na concessionária pediam semanas de espera e o Chaveiro VB resolveu no mesmo dia na porta de casa.", rating: 5, image: "", ownerReply: "" },
  { id: 9, name: "Lucas Esteves", location: "Consolação - SP", text: "Atendimento no sábado à tarde para chave presencial de Honda HR-V. O técnico testou o travamento por aproximação e o botão Start/Stop na hora. Excelente!", rating: 5, image: "", ownerReply: "" },
  { id: 10, name: "Lúcia Haddad", location: "Moema - SP", text: "Chave de presença para Volkswagen T-Cross idêntica à original de fábrica, com acabamento excelente e resposta imediata. Recomendo demais o Chaveiro VB!", rating: 5, image: "", ownerReply: "" }
];

export const FECHADURAS_TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Maurício Macedo", location: "Mooca - SP", text: "Contratei o Chaveiro VB para instalar uma fechadura digital com biometria e senha na minha porta de madeira. O acabamento ficou perfeito e o técnico explicou todo o funcionamento com paciência.", rating: 5, image: "", ownerReply: "" },
  { id: 2, name: "Nicole Peixoto", location: "Tatuapé - SP", text: "Aluguei um apartamento no Tatuapé e pedi a troca dos segredos das fechaduras no dia da mudança. Atendimento pontual, educado e cópias entregues na hora.", rating: 5, image: "", ownerReply: "" },
  { id: 3, name: "Pedro Sampaio", location: "Belém - SP", text: "A fechadura do portão de ferro travou de vez. O profissional do Chaveiro VB fez a troca por uma fechadura reforçada com cilindro novo e deixou o portão fechando suavemente.", rating: 5, image: "", ownerReply: "" },
  { id: 4, name: "Regina Xavier", location: "Vila Mariana - SP", text: "Instalação de fechadura eletrônica com aplicativo de celular. O técnico configurou tudo direitinho e tirou todas as minhas dúvidas. Trabalho impecável!", rating: 5, image: "", ownerReply: "" },
  { id: 5, name: "Samuel Cardoso", location: "Pinheiros - SP", text: "Troquei o cilindro da porta do meu escritório por um modelo multiponto de alta segurança. Serviço limpo, organizado e muito profissional.", rating: 5, image: "", ownerReply: "" },
  { id: 6, name: "Talita Guimarães", location: "Jardins - SP", text: "A maçaneta da minha porta quebrou por dentro e travou tudo. O técnico do Chaveiro VB abriu sem danificar a porta e já substituiu a máquina da fechadura na mesma visita.", rating: 5, image: "", ownerReply: "" },
  { id: 7, name: "Vitor Machado", location: "Santana - SP", text: "Perdi meu molho de chaves na rua e pedi a troca de segredo de 3 fechaduras tetra. Preço honesto, trabalho bem feito e com garantia. Recomendo!", rating: 5, image: "", ownerReply: "" },
  { id: 8, name: "Valéria Ribeiro", location: "Ipiranga - SP", text: "Instalaram uma trava auxiliar tetra na minha porta pivotante. O alinhamento ficou perfeito e a chave gira sem nenhum esforço.", rating: 5, image: "", ownerReply: "" },
  { id: 9, name: "Wesley Valente", location: "Bela Vista - SP", text: "A fechadura da minha porta social estava emperrando há tempos. O técnico desmontou, fez a manutenção interna e deixou funcionando como nova.", rating: 5, image: "", ownerReply: "" },
  { id: 10, name: "Zuleica Bittencourt", location: "Consolação - SP", text: "Excelente profissionalismo, pontualidade e cuidado na troca da fechadura do meu apartamento. Atendimento nota 10 do Chaveiro VB!", rating: 5, image: "", ownerReply: "" }
];

export const STATS: Stat[] = [
  { id: 1, value: "Centenas", label: "de Clientes Atendidos", icon: Key },
  { id: 2, value: "Qualidade", label: "e Profissionalismo", icon: Shield },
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
    answer: "Atendimento ágil — estamos estrategicamente localizados para chegar rápido em São Paulo capital e toda a região."
  },
  {
    question: "Abertura de carros também?",
    answer: "Sim, veículos nacionais e importados com equipamentos especializados e abertura técnica."
  }
];

export const MOTO_FAQ_ITEMS: FaqItem[] = [
  {
    question: "Perdi a chave da moto, o que fazer?",
    answer: "O primeiro passo é não forçar a ignição ou o guidão para evitar danos. Um chaveiro especializado pode avaliar o modelo da moto e confeccionar uma nova chave, mesmo sem cópia, mediante verificação de propriedade do veículo."
  },
  {
    question: "Tem como fazer chave de moto sem cópia ou reserva?",
    answer: "Sim, é possível. A nova chave é feita com precisão e, em motos modernas, também realizamos a programação da chave codificada para ligar de primeira."
  },
  {
    question: "Quanto custa para fazer uma chave de moto?",
    answer: "O valor varia conforme marca, modelo, ano e tipo de chave (simples, codificada, canivete ou presença Smart Key). Fazemos seu orçamento imediato via WhatsApp sem compromisso."
  },
  {
    question: "Chave codificada de moto, como funciona?",
    answer: "A chave codificada possui proteção eletrônica de segurança. Sem essa programação correta, a moto não dá partida. Nosso técnico faz a sincronização e o teste na hora para você sair rodando."
  },
  {
    question: "Perdi a chave da moto e não tenho reserva, tem solução?",
    answer: "Sim. Criamos uma nova chave do zero e, para sua total segurança, desprogramamos as chaves antigas perdidas para que ninguém consiga utilizá-las."
  },
  {
    question: "Dá para destravar o guidão sem a chave da moto?",
    answer: "O destravamento deve ser feito por um chaveiro profissional com técnica para não forçar nem arranhar as peças da moto, confeccionando a nova chave."
  },
  {
    question: "A chave quebrou na ignição da moto, resolve?",
    answer: "Sim! Retiramos o pedaço quebrado sem danificar o miolo da ignição e já entregamos uma nova chave testada e funcionando na hora."
  },
  {
    question: "A moto não reconhece a chave codificada, tem conserto?",
    answer: "Sim. O técnico testa a chave e o sistema de partida da moto, realizando a reprogramação necessária para o motor voltar a ligar perfeitamente."
  },
  {
    question: "Troca de segredo ou miolo de ignição de moto é possível?",
    answer: "Sim. Em caso de desgaste natural, perda de todas as chaves ou tentativa de violação, refazemos o segredo ou trocamos o miolo com novas chaves prontas."
  },
  {
    question: "Chave presencial (Smart Key / Keyless) de moto tem conserto ou programação?",
    answer: "Sim! Cópia, programação e conserto de chave presencial para scooters e motos de alta cilindrada (PCX, ADV, NMAX, XMAX, BMW, etc.) com atendimento ágil."
  },
  {
    question: "Codificação de controle remoto de moto funciona em qualquer modelo?",
    answer: "Atendemos os principais sistemas com controle de presença e alarme, efetuando a programação e teste com equipamento moderno."
  },
  {
    question: "Vocês fazem chave para motos de diversas marcas?",
    answer: "Sim, atendemos marcas como Honda, Yamaha, BMW Motorrad, Harley-Davidson, KTM, Ducati, Kawasaki e Triumph, desde chaves convencionais até chaves de presença Smart Key."
  },
  {
    question: "Instalação de alarme para moto interfere na chave original?",
    answer: "Quando instalado corretamente, o alarme não interfere na codificação da chave. Sistemas confiáveis como os da Positron podem ser integrados mantendo a originalidade do funcionamento."
  },
  {
    question: "Perdi a chave do tanque da moto, precisa trocar tudo?",
    answer: "Nem sempre. Em muitos casos é possível abrir tecnicamente o tanque e confeccionar uma nova chave compatível com o segredo da fechadura, evitando a troca completa do conjunto."
  },
  {
    question: "Chave de moto canivete ou presencial vale a pena?",
    answer: "Depende do uso e do modelo da moto. Essas chaves oferecem praticidade e tecnologia, mas exigem programação correta e manutenção adequada para um funcionamento seguro."
  },
  {
    question: "Atendimento de chaveiro de moto pode ser feito?",
    answer: "Sim, muitos serviços como perda total de chave, cópia, codificação, extração de chave quebrada e diagnóstico eletrônico podem ser realizados, conforme análise do veículo e do sistema de segurança."
  }
];


export const AUTOMOTIVO_FAQ_ITEMS: FaqItem[] = [
  {
    question: "Perdi todas as chaves do carro, preciso chamar guincho?",
    answer: "Não precisa de guincho. Nossa unidade móvel vai até o local onde o veículo está parado em São Paulo Capital para confeccionar a nova chave original com garantia."
  },
  {
    question: "As chaves automotivas confeccionadas são originais e têm garantia?",
    answer: "Sim. Trabalhamos com chaves originais com garantia e realizamos o teste completo de partida, travas elétricas e alarme na sua frente antes de concluir o atendimento."
  },
  {
    question: "Vocês atendem carros nacionais e importados?",
    answer: "Sim. Atendemos Volkswagen, Chevrolet, Fiat, Ford, Hyundai, Honda, Toyota, Jeep, Renault, Nissan, Peugeot, Citroën, Kia, Mitsubishi, BMW, Mercedes-Benz, Audi, Volvo e diversas outras marcas."
  },
  {
    question: "Qual a vantagem de chamar o Chaveiro VB em vez da concessionária?",
    answer: "Você evita o custo de guincho, não fica dias sem o carro, recebe chave original com garantia e paga um valor muito mais justo com orçamento transparente pelo WhatsApp."
  },
  {
    question: "O chaveiro automotivo atende 24 horas inclusive finais de semana?",
    answer: "Sim. Nosso plantão automotivo funciona 24 horas por dia, 7 dias por semana, incluindo madrugadas, domingos e feriados em toda São Paulo Capital."
  },
  {
    question: "Quais formas de pagamento vocês aceitam?",
    answer: "Aceitamos Pix, cartão de crédito (com opção de parcelamento), cartão de débito e dinheiro."
  }
];

export const ABERTURA_FAQ_ITEMS: FaqItem[] = [
  {
    question: "A abertura do veículo risca a pintura ou estraga a borracha da porta?",
    answer: "Não. Utilizamos ferramentas técnicas de precisão que destravam o carro sem forçar a coluna da porta, preservando 100% a pintura, os vidros e a vedação original."
  },
  {
    question: "Esqueci a chave dentro do porta-malas trancado, vocês conseguem abrir?",
    answer: "Sim. Realizamos a abertura técnica de cabine e porta-malas para carros sedãs, hatches, SUVs, picapes e importados sem causar danos ao veículo."
  },
  {
    question: "Vocês abrem carros importados com sistema de trava dupla?",
    answer: "Sim. Temos ferramental especializado para veículos premium com trava dupla de segurança, como BMW, Mercedes-Benz, Audi, Jeep, Volvo e Land Rover."
  },
  {
    question: "Preciso provar que o veículo é meu para fazer a abertura?",
    answer: "Sim, por segurança solicitamos a identificação do proprietário ou responsável (documento do veículo ou CNH) para realizar o destravamento."
  },
  {
    question: "Atendem abertura de carro de madrugada ou em estacionamento de shopping?",
    answer: "Sim. Atendemos 24 horas em residências, vias públicas, empresas e estacionamentos de shoppings ou mercados em toda São Paulo Capital."
  },
  {
    question: "Como funciona o orçamento para abertura de carro?",
    answer: "Basta informar o modelo do veículo e a sua região pelo WhatsApp ou telefone. Passamos o orçamento exato na hora, sem surpresas."
  }
];

export const CODIFICADA_FAQ_ITEMS: FaqItem[] = [
  {
    question: "A chave codificada feita pelo Chaveiro VB é original?",
    answer: "Sim. Trabalhamos com chaves codificadas originais com garantia e teste completo na hora, garantindo partida imediata e funcionamento perfeito do alarme e das travas."
  },
  {
    question: "Perdi a única chave codificada do carro, consigo fazer outra sem reserva?",
    answer: "Sim. Mesmo em perda total, confeccionamos a nova chave codificada e descadastramos a chave perdida do sistema do carro para sua total segurança."
  },
  {
    question: "Quanto custa para fazer uma chave codificada?",
    answer: "O valor depende da marca, modelo, ano e tipo de sistema do veículo. Envie o modelo do seu carro no WhatsApp e receba o orçamento exato na hora."
  },
  {
    question: "Preciso levar o carro de guincho até uma oficina ou concessionária?",
    answer: "Não. Nossa equipe móvel vai até onde o veículo está estacionado em São Paulo Capital, economizando guincho e dias de espera."
  },
  {
    question: "A chave codificada funciona com o alarme original de fábrica?",
    answer: "Sim. Configuramos tanto o chip transponder da partida quanto o telecomando das travas elétricas e alarme original."
  },
  {
    question: "Quais marcas de veículos vocês atendem para chave codificada?",
    answer: "Atendemos praticamente todas as marcas nacionais e importadas: VW, GM/Chevrolet, Fiat, Ford, Hyundai, Honda, Toyota, Jeep, Nissan, Renault, Peugeot, Citroën, Kia, Mitsubishi, BMW, Audi e Mercedes."
  }
];

export const CANIVETE_FAQ_ITEMS: FaqItem[] = [
  {
    question: "Posso transformar minha chave comum em chave canivete?",
    answer: "Sim. Na maioria dos modelos é possível converter a chave simples ou com controle separado em uma chave canivete integrada, mantendo toda a segurança e praticidade."
  },
  {
    question: "A chave canivete tem garantia?",
    answer: "Sim. Trabalhamos com chaves canivete de padrão original com garantia e testamos o corte da lâmina, a partida e todos os botões na sua frente."
  },
  {
    question: "Minha chave canivete quebrou a carcaça ou a mola, precisa fazer uma nova?",
    answer: "Nem sempre. Se a placa eletrônica e o chip estiverem intactos, fazemos a troca apenas da carcaça e dos botões desgastados com ótimo custo-benefício."
  },
  {
    question: "Vocês fazem cópia de chave canivete como reserva?",
    answer: "Sim. Fazer uma chave canivete reserva evita transtornos e custos maiores em caso de perda ou quebra da chave principal."
  },
  {
    question: "O atendimento para chave canivete pode ser feito no meu endereço?",
    answer: "Sim. Atendemos com unidade móvel em toda São Paulo Capital — na sua casa, trabalho ou estacionamento."
  }
];

export const PRESENCIAL_FAQ_ITEMS: FaqItem[] = [
  {
    question: "A chave presencial (Smart Key) é original e mantém o botão Start/Stop?",
    answer: "Sim. Trabalhamos com chaves presenciais originais com garantia, mantendo 100% das funções de aproximação, botão Start/Stop, travamento das portas e abertura do porta-malas."
  },
  {
    question: "Perdi minha chave presencial, consigo resolver sem guincho?",
    answer: "Sim. Nossa unidade móvel vai até o local onde o carro está parado em São Paulo Capital para confeccionar a nova Smart Key e desativar a chave perdida."
  },
  {
    question: "Vocês também fazem o corte da lâmina de emergência interna?",
    answer: "Sim. A lâmina mecânica que fica embutida dentro da chave presencial é cortada com precisão para você abrir a porta manualmente caso a bateria descarregue."
  },
  {
    question: "Vale a pena fazer uma chave presencial reserva?",
    answer: "Com certeza. Ter uma cópia reserva pronta evita ficar parado em emergências e sai muito mais econômico do que confeccionar uma chave em caso de perda total."
  },
  {
    question: "Quais marcas com chave de presença vocês atendem?",
    answer: "Atendemos Jeep, Honda, Toyota, Hyundai, Nissan, Volkswagen, Chevrolet, Fiat, Ford, BYD, Caoa Chery, BMW, Mercedes-Benz, Audi, Volvo e diversas outras marcas."
  }
];

export const FECHADURAS_FAQ_ITEMS: FaqItem[] = [
  {
    question: "Acabei de me mudar, preciso trocar a fechadura inteira ou só o segredo?",
    answer: "Na maioria dos casos basta trocar o cilindro (miolo) ou alterar o segredo, mantendo o acabamento original da sua porta com segurança total e economia."
  },
  {
    question: "Vocês instalam fechaduras digitais e eletrônicas?",
    answer: "Sim. Fazemos a instalação técnica de fechaduras digitais de embutir e de sobrepor em portas de madeira, alumínio ou vidro, com acabamento limpo e alinhamento perfeito."
  },
  {
    question: "Trabalham com fechadura tetra e multiponto de alta segurança?",
    answer: "Sim. Instalamos, consertamos e trocamos segredos de fechaduras tetra, travas auxiliares e fechaduras multiponto para casas, apartamentos e comércios."
  },
  {
    question: "A chave quebrou dentro da fechadura, precisa trocar tudo?",
    answer: "Na maioria das vezes não. Extraímos o pedaço quebrado com ferramenta técnica sem danificar o cilindro e, se precisar, já fazemos novas cópias."
  },
  {
    question: "Vocês fazem abertura de porta residencial 24 horas?",
    answer: "Sim. Atendemos emergências 24 horas em toda São Paulo Capital para abertura de portas residenciais e comerciais sem danificar a madeira ou o batente."
  }
];

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distDir = path.resolve(__dirname, '../dist');
const indexHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('[generate-routes] dist/index.html not found! Skipping route generation.');
  process.exit(0);
}

const SITE_URL = 'https://www.vbchaveiro24h.com.br';
const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');

const ROUTE_META = {
  'automotivo': {
    title: 'Chaveiro Automotivo 24 Horas em São Paulo Capital | Chaveiro VB',
    description: 'Chaveiro automotivo 24h em São Paulo Capital. Chaves originais com garantia, abertura de veículos sem danos, chaves codificadas, canivete, presencial e reparo de ignição.',
    serviceName: 'Chaveiro Automotivo 24 Horas',
    breadcrumbName: 'Chaveiro Automotivo',
    faqs: [
      {
        q: 'Perdi todas as chaves do carro, preciso chamar guincho?',
        a: 'Não precisa de guincho. Nossa unidade móvel vai até o local onde o veículo está estacionado em São Paulo Capital para confeccionar uma nova chave original com garantia.'
      },
      {
        q: 'As chaves automotivas feitas são originais e têm garantia?',
        a: 'Sim. Trabalhamos com chaves originais com garantia e realizamos o teste completo de partida, travas e alarme na sua frente antes de finalizar o serviço.'
      },
      {
        q: 'Vocês atendem carros nacionais e importados?',
        a: 'Sim, atendemos todas as principais marcas nacionais e importadas, incluindo Volkswagen, Chevrolet, Fiat, Ford, Hyundai, Honda, Toyota, Jeep, Renault, Nissan, BMW, Mercedes e Audi.'
      },
      {
        q: 'O atendimento automotivo funciona 24 horas?',
        a: 'Sim, atendemos em regime de plantão 24 horas por dia, 7 dias por semana, incluindo madrugadas, sábados, domingos e feriados.'
      }
    ]
  },
  'abertura-de-veiculos': {
    title: 'Abertura de Veículos sem Danos 24 Horas em São Paulo | Chaveiro VB',
    description: 'Trancou a chave dentro do carro? Abertura técnica de veículos 24h em São Paulo Capital sem riscos na pintura, sem forçar portas e sem danos às borrachas.',
    serviceName: 'Abertura Técnica de Veículos sem Danos',
    breadcrumbName: 'Abertura de Veículos',
    faqs: [
      {
        q: 'A abertura do carro risca a pintura ou estraga a borracha da porta?',
        a: 'Não. Utilizamos ferramentas técnicas de precisão desenvolvidas para abrir o veículo sem forçar a coluna da porta, preservando 100% a pintura, os vidros e a vedação.'
      },
      {
        q: 'Vocês abrem porta-malas trancado com a chave dentro?',
        a: 'Sim. Realizamos a abertura técnica tanto da cabine quanto do porta-malas para carros nacionais, SUVs, picapes e importados.'
      },
      {
        q: 'Atendem carros importados com trava dupla de segurança?',
        a: 'Sim. Contamos com ferramental especializado para sistemas de trava dupla presentes em marcas como BMW, Mercedes-Benz, Audi, Volvo, Jeep e Land Rover.'
      },
      {
        q: 'Quais formas de pagamento são aceitas na abertura de emergência?',
        a: 'Aceitamos Pix, cartão de crédito, cartão de débito e dinheiro diretamente com o técnico no local.'
      }
    ]
  },
  'chaves-codificadas': {
    title: 'Chave Codificada Automotiva Original em São Paulo Capital | Chaveiro VB',
    description: 'Cópia e confecção de chave codificada original com garantia em São Paulo Capital. Atendimento móvel 24h para perda total ou chave reserva de todas as marcas.',
    serviceName: 'Cópia e Confecção de Chaves Codificadas',
    breadcrumbName: 'Chaves Codificadas',
    faqs: [
      {
        q: 'Qual a diferença entre fazer a chave codificada na concessionária e com a Chaveiro VB?',
        a: 'Com a Chaveiro VB você recebe chave original com garantia e teste na hora, sem precisar pagar guincho para levar o carro até a concessionária e com custo-benefício muito melhor.'
      },
      {
        q: 'É possível fazer chave codificada se eu perdi a única chave do carro?',
        a: 'Sim. Mesmo em casos de perda total sem chave reserva, confeccionamos a nova chave codificada e descadastramos a chave perdida por segurança.'
      },
      {
        q: 'A chave codificada funciona no alarme e nas travas elétricas?',
        a: 'Sim. Configuramos o transponder de partida e o telecomando das travas e alarme, testando todas as funções junto com você.'
      },
      {
        q: 'Vocês atendem quais marcas de chaves codificadas?',
        a: 'Atendemos Volkswagen, Chevrolet, Fiat, Ford, Hyundai, Honda, Toyota, Jeep, Nissan, Renault, Peugeot, Citroën, Kia, Mitsubishi e linha premium importada.'
      }
    ]
  },
  'chaves-canivete': {
    title: 'Chave Canivete Original com Telecomando em São Paulo | Chaveiro VB',
    description: 'Cópia, confecção e conversão para chave canivete original com garantia em São Paulo Capital. Teste na hora de partida, travas e alarme para todas as marcas.',
    serviceName: 'Confecção e Cópia de Chave Canivete',
    breadcrumbName: 'Chave Canivete',
    faqs: [
      {
        q: 'Posso transformar minha chave comum em chave canivete?',
        a: 'Sim. Na maioria dos modelos é possível converter a chave simples ou com controle separado em uma chave canivete integrada, mantendo toda a segurança original.'
      },
      {
        q: 'A chave canivete tem garantia e é testada na hora?',
        a: 'Sim. Trabalhamos com peças de padrão original com garantia e testamos o corte da lâmina, a partida e o alcance dos botões na sua frente.'
      },
      {
        q: 'Vocês trocam apenas a carcaça quebrada da chave canivete?',
        a: 'Sim. Se a placa eletrônica e o chip ainda funcionam, podemos substituir apenas a carcaça danificada e os botões desgastados.'
      },
      {
        q: 'Preciso levar o carro até uma loja?',
        a: 'Não é obrigatório. Nossa unidade móvel atende no seu endereço em São Paulo Capital, seja em casa, no trabalho ou em estacionamento.'
      }
    ]
  },
  'chaves-presencial': {
    title: 'Chave Presencial (Smart Key) Original em São Paulo Capital | Chaveiro VB',
    description: 'Cópia e confecção de chave presencial (Start/Stop / Keyless) original com garantia em São Paulo Capital. Atendimento móvel 24h sem precisar de guincho.',
    serviceName: 'Chave Presencial / Smart Key',
    breadcrumbName: 'Chave Presencial',
    faqs: [
      {
        q: 'A chave presencial (Smart Key) feita por vocês é original?',
        a: 'Sim. Trabalhamos com chaves presenciais originais com garantia, mantendo todas as funções de aproximação, botão Start/Stop, travamento e lâmina de emergência.'
      },
      {
        q: 'Perdi a chave de presença do meu carro, consigo resolver sem guincho?',
        a: 'Sim. Vamos até o local onde o carro está parado em São Paulo Capital para confeccionar a nova chave presencial e invalidar a chave perdida.'
      },
      {
        q: 'Vocês também cortam a lâmina de emergência que vai dentro da chave presencial?',
        a: 'Sim. A lâmina mecânica interna é cortada com precisão para que você consiga abrir a porta manualmente caso a bateria do carro ou da chave acabe.'
      },
      {
        q: 'Atendem SUVs e carros com botão Start/Stop de quais marcas?',
        a: 'Atendemos Jeep, Honda, Toyota, Hyundai, Nissan, Volkswagen, Chevrolet, Fiat, Ford, BMW, Mercedes, Audi, Volvo, BYD, Chery e diversas outras marcas.'
      }
    ]
  },
  'fechaduras': {
    title: 'Troca e Instalação de Fechaduras 24h em São Paulo Capital | Chaveiro VB',
    description: 'Troca de fechaduras, cilindros, segredos, fechaduras tetra, multiponto e digitais em São Paulo Capital. Atendimento 24 horas para residências, apartamentos e comércios.',
    canonicalPath: '/fechaduras',
    serviceName: 'Troca e Instalação de Fechaduras',
    breadcrumbName: 'Troca de Fechaduras',
    faqs: [
      {
        q: 'Acabei de me mudar, preciso trocar a fechadura inteira ou só o segredo?',
        a: 'Na maioria dos casos basta trocar o cilindro (miolo) ou alterar o segredo, mantendo o acabamento original da sua porta com segurança total.'
      },
      {
        q: 'Vocês instalam fechaduras digitais e eletrônicas?',
        a: 'Sim. Realizamos instalação técnica de fechaduras digitais de embutir e de sobrepor com acabamento limpo.'
      }
    ]
  },
  'chaveiro-suzuki': {
    title: 'Chaveiro Automotivo Suzuki 24h | Abertura e Codificação',
    description: 'Chaveiro especializado em Suzuki: atendimento móvel para abertura de Suzuki trancado sem danos, codificação e programação de chave Suzuki, perda total e chave reserva.',
    serviceName: 'Chaveiro Automotivo Suzuki',
    breadcrumbName: 'Chaveiro Suzuki',
    faqs: [
      { q: 'Vocês fazem chave Suzuki sem a original em caso de perda total?', a: 'Sim. Confeccionamos e programamos chave Suzuki do zero com segurança e desativamos a chave extraviada.' },
      { q: 'Quais modelos Suzuki vocês atendem?', a: 'Atendemos Suzuki Vitara, Grand Vitara, Jimny, Jimny Sierra, S-Cross, Swift e SX4.' }
    ]
  },
  'chaveiro-subaru': {
    title: 'Chaveiro Automotivo Subaru 24h | Abertura e Codificação',
    description: 'Chaveiro especializado em Subaru: atendimento móvel para abertura de Subaru trancado sem danos, codificação e programação de chave Subaru, perda total e chave reserva.',
    serviceName: 'Chaveiro Automotivo Subaru',
    breadcrumbName: 'Chaveiro Subaru',
    faqs: [
      { q: 'Vocês fazem chave Subaru sem a original em caso de perda total?', a: 'Sim. Confeccionamos e programamos chave Subaru do zero com segurança e desativamos a chave extraviada.' },
      { q: 'Quais modelos Subaru vocês atendem?', a: 'Atendemos Subaru Forester, XV, Outback, Impreza, WRX, Legacy e Crosstrek.' }
    ]
  },
  'chaveiro-porsche': {
    title: 'Chaveiro Automotivo Porsche 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em Porsche: atendimento móvel para abertura de Porsche trancado sem danos, codificação e programação de chave Porsche, perda total sem a original e chave reserva.',
    serviceName: 'Chaveiro Automotivo Porsche',
    breadcrumbName: 'Chaveiro Porsche',
    faqs: [
      { q: 'Vocês fazem chave Porsche sem a original em caso de perda total?', a: 'Sim. Confeccionamos e programamos chave Porsche do zero com segurança e desativamos a chave extraviada.' },
      { q: 'Quais modelos Porsche vocês atendem?', a: 'Atendemos Porsche 911, Macan, Cayenne, Panamera, Taycan, Boxster e Cayman.' },
      { q: 'A abertura de Porsche trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir Porsche sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o Porsche de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-bmw': {
    title: 'Chaveiro Automotivo BMW 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em BMW: atendimento móvel para abertura de BMW trancada sem danos, codificação e programação de chave BMW, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo BMW',
    breadcrumbName: 'Chaveiro BMW',
    faqs: [
      { q: 'Vocês fazem chave BMW sem a original?', a: 'Sim. Atendemos todas as chaves perdidas BMW com programação eletrônica especializada e garantia.' },
      { q: 'Quais modelos BMW vocês atendem?', a: 'Atendemos BMW 320i, X1, X3, X5, X6, M3, Série 3 e Z4.' },
      { q: 'A abertura de BMW trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir BMW sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o BMW de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-mercedes-benz': {
    title: 'Chaveiro Automotivo Mercedes-Benz 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em Mercedes-Benz: atendimento móvel para abertura de Mercedes trancada sem danos, codificação e programação de chave Mercedes, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo Mercedes-Benz',
    breadcrumbName: 'Chaveiro Mercedes-Benz',
    faqs: [
      { q: 'Vocês fazem chave Mercedes sem a original?', a: 'Sim. Confeccionamos e programamos chave Mercedes-Benz com segurança conforme ano e geração do sistema.' },
      { q: 'Quais modelos Mercedes-Benz vocês atendem?', a: 'Atendemos Mercedes C180, C200, GLA, GLC, A200, CLA, GLE e Classe C.' },
      { q: 'A abertura de Mercedes Benz trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir Mercedes Benz sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o Mercedes Benz de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-audi': {
    title: 'Chaveiro Automotivo Audi 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em Audi: atendimento móvel para abertura de Audi trancado sem danos, codificação e programação de chave Audi, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo Audi',
    breadcrumbName: 'Chaveiro Audi',
    faqs: [
      { q: 'Vocês fazem chave Audi sem a original?', a: 'Sim. Realizamos confecção e programação de chave Audi com equipamentos especializados e total segurança.' },
      { q: 'Quais modelos Audi vocês atendem?', a: 'Atendemos Audi A3, A4, A5, Q3, Q5, Q7, Q8 e TT.' },
      { q: 'A abertura de Audi trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir Audi sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o Audi de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-byd': {
    title: 'Chaveiro Automotivo BYD 24h em São Paulo | Chave Presencial, NFC e Abertura | Chaveiro VB',
    description: 'Chaveiro especializado em BYD: atendimento móvel para abertura de BYD trancado sem danos, codificação e programação de chave BYD e cartão NFC, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo BYD',
    breadcrumbName: 'Chaveiro BYD',
    faqs: [
      { q: 'Vocês programam cartão NFC BYD e chave presencial?', a: 'Sim. Programamos chave presencial Smart Key e cartão NFC BYD com teste completo.' },
      { q: 'Quais modelos BYD vocês atendem?', a: 'Atendemos BYD Dolphin, Dolphin Mini, Song Plus, Seal, Yuan Plus, King, Tan e Han.' },
      { q: 'A abertura de BYD trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir BYD sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o BYD de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-volvo': {
    title: 'Chaveiro Automotivo Volvo 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em Volvo: atendimento móvel para abertura de Volvo trancado sem danos, codificação e programação de chave Volvo (XC40, XC60, XC90), perda total e chave reserva.',
    serviceName: 'Chaveiro Automotivo Volvo',
    breadcrumbName: 'Chaveiro Volvo',
    faqs: [
      { q: 'Vocês fazem chave Volvo sem a original?', a: 'Sim. Realizamos confecção e programação de chave presencial Volvo com equipamentos de alta precisão.' },
      { q: 'Quais modelos Volvo vocês atendem?', a: 'Atendemos Volvo XC40, XC60, XC90, EX30, C40, S60 e V40.' },
      { q: 'A abertura de Volvo trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir Volvo sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o Volvo de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-volkswagen': {
    title: 'Chaveiro Automotivo Volkswagen 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em Volkswagen: atendimento móvel para abertura de Volkswagen trancado sem danos, codificação e programação de chave Volkswagen, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo Volkswagen',
    breadcrumbName: 'Chaveiro Volkswagen',
    faqs: [
      { q: 'Vocês fazem chave Volkswagen sem a original?', a: 'Sim. Realizamos confecção e programação de chave Volkswagen com equipamentos especializados e garantia.' },
      { q: 'Quais modelos Volkswagen vocês atendem?', a: 'Atendemos Volkswagen Polo, T-Cross, Nivus, Golf, Jetta, Tiguan e demais modelos da linha.' },
      { q: 'A abertura de Volkswagen trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir Volkswagen sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o Volkswagen de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-gwm': {
    title: 'Chaveiro Automotivo GWM 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em GWM: atendimento móvel para abertura de GWM trancado sem danos, codificação e programação de chave GWM, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo GWM',
    breadcrumbName: 'Chaveiro GWM',
    faqs: [
      { q: 'Vocês fazem chave GWM sem a original?', a: 'Sim. Realizamos confecção e programação de chave GWM com equipamentos especializados e garantia.' },
      { q: 'Quais modelos GWM vocês atendem?', a: 'Atendemos GWM Haval H6, Haval H6 GT, Ora 03, Tank 300, Poer e demais modelos da linha.' },
      { q: 'A abertura de GWM trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir GWM sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o GWM de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-toyota': {
    title: 'Chaveiro Automotivo Toyota 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em Toyota: atendimento móvel para abertura de Toyota trancado sem danos, codificação e programação de chave Toyota, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo Toyota',
    breadcrumbName: 'Chaveiro Toyota',
    faqs: [
      { q: 'Vocês fazem chave Toyota sem a original?', a: 'Sim. Realizamos confecção e programação de chave Toyota com equipamentos especializados e garantia.' },
      { q: 'Quais modelos Toyota vocês atendem?', a: 'Atendemos Toyota Corolla, Corolla Cross, Hilux, SW4, Yaris, RAV4 e demais modelos da linha.' },
      { q: 'A abertura de Toyota trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir Toyota sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o Toyota de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-honda': {
    title: 'Chaveiro Automotivo Honda 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em Honda: atendimento móvel para abertura de Honda trancado sem danos, codificação e programação de chave Honda, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo Honda',
    breadcrumbName: 'Chaveiro Honda',
    faqs: [
      { q: 'Vocês fazem chave Honda sem a original?', a: 'Sim. Realizamos confecção e programação de chave Honda com equipamentos especializados e garantia.' },
      { q: 'Quais modelos Honda vocês atendem?', a: 'Atendemos Honda Civic, HR-V, City, CR-V, Fit, WR-V e demais modelos da linha.' },
      { q: 'A abertura de Honda trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir Honda sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o Honda de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-nissan': {
    title: 'Chaveiro Automotivo Nissan 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em Nissan: atendimento móvel para abertura de Nissan trancado sem danos, codificação e programação de chave Nissan, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo Nissan',
    breadcrumbName: 'Chaveiro Nissan',
    faqs: [
      { q: 'Vocês fazem chave Nissan sem a original?', a: 'Sim. Realizamos confecção e programação de chave Nissan com equipamentos especializados e garantia.' },
      { q: 'Quais modelos Nissan vocês atendem?', a: 'Atendemos Nissan Kicks, Versa, Sentra, Frontier, March e demais modelos da linha.' },
      { q: 'A abertura de Nissan trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir Nissan sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o Nissan de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-ford': {
    title: 'Chaveiro Automotivo Ford 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em Ford: atendimento móvel para abertura de Ford trancado sem danos, codificação e programação de chave Ford, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo Ford',
    breadcrumbName: 'Chaveiro Ford',
    faqs: [
      { q: 'Vocês fazem chave Ford sem a original?', a: 'Sim. Realizamos confecção e programação de chave Ford com equipamentos especializados e garantia.' },
      { q: 'Quais modelos Ford vocês atendem?', a: 'Atendemos Ford Ranger, Territory, Bronco Sport, Maverick, EcoSport, Ka e demais modelos da linha.' },
      { q: 'A abertura de Ford trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir Ford sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o Ford de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-hyundai': {
    title: 'Chaveiro Automotivo Hyundai 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em Hyundai: atendimento móvel para abertura de Hyundai trancado sem danos, codificação e programação de chave Hyundai, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo Hyundai',
    breadcrumbName: 'Chaveiro Hyundai',
    faqs: [
      { q: 'Vocês fazem chave Hyundai sem a original?', a: 'Sim. Realizamos confecção e programação de chave Hyundai com equipamentos especializados e garantia.' },
      { q: 'Quais modelos Hyundai vocês atendem?', a: 'Atendemos Hyundai HB20, Creta, Tucson, ix35, Santa Fe, Azera e demais modelos da linha.' },
      { q: 'A abertura de Hyundai trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir Hyundai sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o Hyundai de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-chery': {
    title: 'Chaveiro Automotivo Chery 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em Chery: atendimento móvel para abertura de Chery trancado sem danos, codificação e programação de chave Chery, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo Chery',
    breadcrumbName: 'Chaveiro Chery',
    faqs: [
      { q: 'Vocês fazem chave Chery sem a original?', a: 'Sim. Realizamos confecção e programação de chave Chery com equipamentos especializados e garantia.' },
      { q: 'Quais modelos Chery vocês atendem?', a: 'Atendemos Chery Tiggo 5x, Tiggo 7, Tiggo 8, Arrizo 6, iCar e demais modelos da linha.' },
      { q: 'A abertura de Chery trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir Chery sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o Chery de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-lexus': {
    title: 'Chaveiro Automotivo Lexus 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em Lexus: atendimento móvel para abertura de Lexus trancado sem danos, codificação e programação de chave Lexus, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo Lexus',
    breadcrumbName: 'Chaveiro Lexus',
    faqs: [
      { q: 'Vocês fazem chave Lexus sem a original?', a: 'Sim. Realizamos confecção e programação de chave Lexus com equipamentos especializados e garantia.' },
      { q: 'Quais modelos Lexus vocês atendem?', a: 'Atendemos Lexus UX 250h, NX 350h, RX 500h, ES 300h, CT 200h e demais modelos da linha.' },
      { q: 'A abertura de Lexus trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir Lexus sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o Lexus de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-chevrolet': {
    title: 'Chaveiro Automotivo Chevrolet 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em Chevrolet: atendimento móvel para abertura de Chevrolet trancado sem danos, codificação e programação de chave Chevrolet, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo Chevrolet',
    breadcrumbName: 'Chaveiro Chevrolet',
    faqs: [
      { q: 'Vocês fazem chave Chevrolet sem a original?', a: 'Sim. Realizamos confecção e programação de chave Chevrolet com equipamentos especializados e garantia.' },
      { q: 'Quais modelos Chevrolet vocês atendem?', a: 'Atendemos Chevrolet Onix, Tracker, Cruze, S10, Spin, Equinox e demais modelos da linha.' },
      { q: 'A abertura de Chevrolet trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir Chevrolet sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o Chevrolet de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-renault': {
    title: 'Chaveiro Automotivo Renault 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em Renault: atendimento móvel para abertura de Renault trancado sem danos, codificação e programação de chave Renault, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo Renault',
    breadcrumbName: 'Chaveiro Renault',
    faqs: [
      { q: 'Vocês fazem chave Renault sem a original?', a: 'Sim. Realizamos confecção e programação de chave Renault com equipamentos especializados e garantia.' },
      { q: 'Quais modelos Renault vocês atendem?', a: 'Atendemos Renault Kwid, Sandero, Logan, Duster, Oroch, Captur e demais modelos da linha.' },
      { q: 'A abertura de Renault trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir Renault sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o Renault de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-geely': {
    title: 'Chaveiro Automotivo Geely 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em Geely: atendimento móvel para abertura de Geely trancado sem danos, codificação e programação de chave Geely, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo Geely',
    breadcrumbName: 'Chaveiro Geely',
    faqs: [
      { q: 'Vocês fazem chave Geely sem a original?', a: 'Sim. Realizamos confecção e programação de chave Geely com equipamentos especializados e garantia.' },
      { q: 'Quais modelos Geely vocês atendem?', a: 'Atendemos Geely EX5, Geometry C, Coolray, Azkarra, EC7 e demais modelos da linha.' },
      { q: 'A abertura de Geely trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir Geely sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o Geely de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-fiat': {
    title: 'Chaveiro Automotivo Fiat 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em Fiat: atendimento móvel para abertura de Fiat trancado sem danos, codificação e programação de chave Fiat, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo Fiat',
    breadcrumbName: 'Chaveiro Fiat',
    faqs: [
      { q: 'Vocês fazem chave Fiat sem a original?', a: 'Sim. Realizamos confecção e programação de chave Fiat com equipamentos especializados e garantia.' },
      { q: 'Quais modelos Fiat vocês atendem?', a: 'Atendemos Fiat Pulse, Fastback, Toro, Strada, Argo, Cronos e demais modelos da linha.' },
      { q: 'A abertura de Fiat trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir Fiat sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o Fiat de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-jeep': {
    title: 'Chaveiro Automotivo Jeep 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em Jeep: atendimento móvel para abertura de Jeep trancado sem danos, codificação e programação de chave Jeep, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo Jeep',
    breadcrumbName: 'Chaveiro Jeep',
    faqs: [
      { q: 'Vocês fazem chave Jeep sem a original?', a: 'Sim. Realizamos confecção e programação de chave Jeep com equipamentos especializados e garantia.' },
      { q: 'Quais modelos Jeep vocês atendem?', a: 'Atendemos Jeep Compass, Renegade, Commander, Wrangler, Grand Cherokee e demais modelos da linha.' },
      { q: 'A abertura de Jeep trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir Jeep sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o Jeep de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-ram': {
    title: 'Chaveiro Automotivo Ram 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em Ram: atendimento móvel para abertura de Ram trancada sem danos, codificação e programação de chave Ram, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo Ram',
    breadcrumbName: 'Chaveiro Ram',
    faqs: [
      { q: 'Vocês fazem chave Ram sem a original?', a: 'Sim. Realizamos confecção e programação de chave Ram com equipamentos especializados e garantia.' },
      { q: 'Quais modelos Ram vocês atendem?', a: 'Atendemos Ram Rampage, Ram 1500, Ram 2500, Ram 3500 e demais modelos da linha.' },
      { q: 'A abertura de Ram trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir Ram sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o Ram de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-peugeot': {
    title: 'Chaveiro Automotivo Peugeot 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em Peugeot: atendimento móvel para abertura de Peugeot trancado sem danos, codificação e programação de chave Peugeot, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo Peugeot',
    breadcrumbName: 'Chaveiro Peugeot',
    faqs: [
      { q: 'Vocês fazem chave Peugeot sem a original?', a: 'Sim. Realizamos confecção e programação de chave Peugeot com equipamentos especializados e garantia.' },
      { q: 'Quais modelos Peugeot vocês atendem?', a: 'Atendemos Peugeot 208, 2008, 3008, 308, 408, Partner e demais modelos da linha.' },
      { q: 'A abertura de Peugeot trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir Peugeot sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o Peugeot de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-citroen': {
    title: 'Chaveiro Automotivo Citroën 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em Citroën: atendimento móvel para abertura de Citroën trancado sem danos, codificação e programação de chave Citroën, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo Citroën',
    breadcrumbName: 'Chaveiro Citroën',
    faqs: [
      { q: 'Vocês fazem chave Citroën sem a original?', a: 'Sim. Realizamos confecção e programação de chave Citroën com equipamentos especializados e garantia.' },
      { q: 'Quais modelos Citroën vocês atendem?', a: 'Atendemos Citroën C3, C4 Cactus, Basalt, Aircross, C4 Lounge e demais modelos da linha.' },
      { q: 'A abertura de Citroen trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir Citroen sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o Citroen de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-mitsubishi': {
    title: 'Chaveiro Automotivo Mitsubishi 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em Mitsubishi: atendimento móvel para abertura de Mitsubishi trancado sem danos, codificação e programação de chave Mitsubishi, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo Mitsubishi',
    breadcrumbName: 'Chaveiro Mitsubishi',
    faqs: [
      { q: 'Vocês fazem chave Mitsubishi sem a original?', a: 'Sim. Realizamos confecção e programação de chave Mitsubishi com equipamentos especializados e garantia.' },
      { q: 'Quais modelos Mitsubishi vocês atendem?', a: 'Atendemos Mitsubishi L200 Triton, Eclipse Cross, Outlander, Pajero Sport, ASX e demais modelos da linha.' },
      { q: 'A abertura de Mitsubishi trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir Mitsubishi sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o Mitsubishi de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-kia': {
    title: 'Chaveiro Automotivo Kia 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em Kia: atendimento móvel para abertura de Kia trancado sem danos, codificação e programação de chave Kia, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo Kia',
    breadcrumbName: 'Chaveiro Kia',
    faqs: [
      { q: 'Vocês fazem chave Kia sem a original?', a: 'Sim. Realizamos confecção e programação de chave Kia com equipamentos especializados e garantia.' },
      { q: 'Quais modelos Kia vocês atendem?', a: 'Atendemos Kia Sportage, Seltos, Niro, Cerato, Sorento, Carnival e demais modelos da linha.' },
      { q: 'A abertura de Kia trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir Kia sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o Kia de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-land-rover': {
    title: 'Chaveiro Automotivo Land Rover 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em Land Rover: atendimento móvel para abertura de Land Rover trancado sem danos, codificação e programação de chave Land Rover, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo Land Rover',
    breadcrumbName: 'Chaveiro Land Rover',
    faqs: [
      { q: 'Vocês fazem chave Land Rover sem a original?', a: 'Sim. Realizamos confecção e programação de chave Land Rover com equipamentos especializados e garantia.' },
      { q: 'Quais modelos Land Rover vocês atendem?', a: 'Atendemos Land Rover Range Rover Evoque, Velar, Discovery Sport, Defender, Range Rover Sport e demais modelos da linha.' },
      { q: 'A abertura de Land Rover trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir Land Rover sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o Land Rover de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-jaguar': {
    title: 'Chaveiro Automotivo Jaguar 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em Jaguar: atendimento móvel para abertura de Jaguar trancado sem danos, codificação e programação de chave Jaguar, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo Jaguar',
    breadcrumbName: 'Chaveiro Jaguar',
    faqs: [
      { q: 'Vocês fazem chave Jaguar sem a original?', a: 'Sim. Realizamos confecção e programação de chave Jaguar com equipamentos especializados e garantia.' },
      { q: 'Quais modelos Jaguar vocês atendem?', a: 'Atendemos Jaguar F-Pace, E-Pace, XE, XF, F-Type, I-Pace e demais modelos da linha.' },
      { q: 'A abertura de Jaguar trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir Jaguar sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o Jaguar de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-mini': {
    title: 'Chaveiro Automotivo Mini 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em Mini: atendimento móvel para abertura de Mini trancado sem danos, codificação e programação de chave Mini, chave perdida e chave reserva.',
    serviceName: 'Chaveiro Automotivo Mini',
    breadcrumbName: 'Chaveiro Mini',
    faqs: [
      { q: 'Vocês fazem chave Mini sem a original?', a: 'Sim. Realizamos confecção e programação de chave Mini com equipamentos especializados e garantia.' },
      { q: 'Quais modelos Mini vocês atendem?', a: 'Atendemos Mini Cooper, Cooper S, Countryman, Clubman, Aceman e demais modelos da linha.' },
      { q: 'A abertura de Mini trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir Mini sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o Mini de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-caoa-changan': {
    title: 'Chaveiro Automotivo CAOA Changan 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em CAOA Changan: atendimento móvel para abertura sem danos, codificação e programação de chave presencial, perda total e chave reserva.',
    serviceName: 'Chaveiro Automotivo CAOA Changan',
    breadcrumbName: 'Chaveiro CAOA Changan',
    faqs: [
      { q: 'Vocês fazem chave CAOA Changan sem a original?', a: 'Sim. Realizamos confecção e programação de chave CAOA Changan com equipamentos especializados e garantia.' },
      { q: 'Quais modelos CAOA Changan vocês atendem?', a: 'Atendemos UNI-T, CS55, CS35, CS75 e demais modelos da linha.' },
      { q: 'A abertura de CAOA Changan trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir veículos CAOA Changan sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o carro de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  },
  'chaveiro-jac': {
    title: 'Chaveiro Automotivo JAC 24h em São Paulo | Abertura e Codificação | Chaveiro VB',
    description: 'Chaveiro especializado em JAC Motors: atendimento móvel para abertura de JAC trancado sem danos, codificação e programação de chave presencial, perda total e chave reserva.',
    serviceName: 'Chaveiro Automotivo JAC',
    breadcrumbName: 'Chaveiro JAC',
    faqs: [
      { q: 'Vocês fazem chave JAC sem a original?', a: 'Sim. Realizamos confecção e programação de chave JAC com equipamentos especializados e garantia.' },
      { q: 'Quais modelos JAC vocês atendem?', a: 'Atendemos E-JS1, E-JS4, Hunter, T40, T60, T50, T80 e demais modelos elétricos e a combustão da marca.' },
      { q: 'A abertura de JAC trancado danifica a porta ou pintura?', a: 'Não. Nossa unidade móvel utiliza ferramentas de precisão para abrir JAC sem riscar a pintura e sem danificar vidros ou borrachas.' },
      { q: 'Preciso levar o JAC de guincho até a concessionária?', a: 'Não. Avaliamos o modelo e o ano pelo WhatsApp e realizamos todo o procedimento técnico sem você depender de guincho.' }
    ]
  }
};

function buildRouteJsonLd(route, meta) {
  const canonicalUrl = `${SITE_URL}${meta.canonicalPath || '/' + route}`;
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Locksmith',
        '@id': `${SITE_URL}/#locksmith`,
        name: 'Chaveiro VB 24 Horas São Paulo-SP',
        url: SITE_URL,
        telephone: '+55 11 97821-8951',
        image: `${SITE_URL}/logo.png`,
        priceRange: '$$',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'São Paulo',
          addressRegion: 'SP',
          addressCountry: 'BR'
        },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '00:00',
          closes: '23:59'
        }
      },
      {
        '@type': 'Service',
        '@id': `${canonicalUrl}#service`,
        name: meta.serviceName,
        description: meta.description,
        url: canonicalUrl,
        provider: { '@id': `${SITE_URL}/#locksmith` },
        areaServed: [
          { '@type': 'City', name: 'São Paulo' },
          { '@type': 'AdministrativeArea', name: 'Zona Sul de São Paulo' },
          { '@type': 'AdministrativeArea', name: 'Zona Oeste de São Paulo' },
          { '@type': 'AdministrativeArea', name: 'Zona Leste de São Paulo' },
          { '@type': 'AdministrativeArea', name: 'Zona Norte de São Paulo' },
          { '@type': 'AdministrativeArea', name: 'Centro de São Paulo' }
        ]
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Início',
            item: `${SITE_URL}/`
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: meta.breadcrumbName,
            item: canonicalUrl
          }
        ]
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        mainEntity: meta.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a
          }
        }))
      }
    ]
  }, null, 2);
}

Object.entries(ROUTE_META).forEach(([route, meta]) => {
  const routeDir = path.join(distDir, route);
  if (!fs.existsSync(routeDir)) {
    fs.mkdirSync(routeDir, { recursive: true });
  }

  const canonicalUrl = `${SITE_URL}${meta.canonicalPath || '/' + route}`;
  let pageHtml = baseHtml;

  // Substitui <title>
  pageHtml = pageHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${meta.title}</title>`);

  // Substitui meta description
  pageHtml = pageHtml.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${meta.description}" />`
  );

  // Substitui canonical
  if (/<link\s+rel="canonical"/i.test(pageHtml)) {
    pageHtml = pageHtml.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${canonicalUrl}" />`
    );
  } else {
    pageHtml = pageHtml.replace('</head>', `    <link rel="canonical" href="${canonicalUrl}" />\n  </head>`);
  }

  // Substitui Open Graph e Twitter title/description
  pageHtml = pageHtml.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${meta.title}" />`
  );
  pageHtml = pageHtml.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${meta.description}" />`
  );
  pageHtml = pageHtml.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${meta.title}" />`
  );
  pageHtml = pageHtml.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${meta.description}" />`
  );

  // Substitui JSON-LD por um exclusivo da rota (Locksmith + Service + BreadcrumbList + FAQPage)
  const routeJsonLd = buildRouteJsonLd(route, meta);
  if (/<script\s+type="application\/ld\+json">/i.test(pageHtml)) {
    pageHtml = pageHtml.replace(
      /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
      `<script type="application/ld+json">\n${routeJsonLd}\n    </script>`
    );
  } else {
    pageHtml = pageHtml.replace('</head>', `    <script type="application/ld+json">\n${routeJsonLd}\n    </script>\n  </head>`);
  }

  const targetFile = path.join(routeDir, 'index.html');
  fs.writeFileSync(targetFile, pageHtml, 'utf8');
  console.log(`[generate-routes] Generated SEO-ready static route: ${route}/index.html`);
});

// Also ensure vercel.json is inside dist for direct dist deploys
const rootVercel = path.resolve(__dirname, '../vercel.json');
if (fs.existsSync(rootVercel)) {
  fs.copyFileSync(rootVercel, path.join(distDir, 'vercel.json'));
}

console.log('[generate-routes] All static SEO routes successfully generated!');

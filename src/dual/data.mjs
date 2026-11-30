export const business = Object.freeze({
 name:'Garagem J85', address:'Av. das Nações, 883', district:'Parque Novo Oratório', city:'Santo André', state:'SP',
 whatsapp:'https://wa.me/message/47DEWPGQMSAWH1', phone:'+5511942835633',
 maps:'https://maps.google.com/?cid=16547608104526683992',
 instagram:'https://www.instagram.com/garagem_j85/',
 aromaInstagram:'https://www.instagram.com/aroma85oficial/',
 facebook:'https://www.facebook.com/profile.php?id=61550896696717',
 tiktok:'https://www.tiktok.com/@garagem_j85'
});
export const campaignSource='https://www.instagram.com/p/DfW3C_pFh7g/';
export const services=[
 {id:'lavagem-detalhada',name:'Lavagem detalhada',short:'O cuidado começa nos detalhes.',description:'Limpeza do veículo com atenção aos cantos, às superfícies e ao acabamento. Converse com a Garagem sobre o cuidado indicado para o seu carro.',image:'lavagem.webp',alt:'Limpeza do console de um veículo, imagem publicada pela Garagem J85',focus:'Limpeza e acabamento'},
 {id:'higienizacao-completa',name:'Higienização completa',short:'Um novo olhar para o interior.',description:'Cuidado com as superfícies internas e com a sujeira acumulada no uso diário. A equipe avalia as necessidades do interior antes de orientar o serviço.',image:'interior.webp',alt:'Aplicação de produto e limpeza de banco automotivo na Garagem J85',focus:'Cuidado com o interior'},
 {id:'polimento-lataria',name:'Polimento de lataria',short:'A pintura em primeiro plano.',description:'Trabalho na pintura para tratar imperfeições e recuperar o brilho. O resultado e a abordagem dependem da condição de cada veículo, avaliada pela equipe.',image:'polimento.webp',alt:'Polimento de lataria com máquina na Garagem J85',focus:'Pintura e brilho'},
 {id:'polimento-farois',name:'Polimento de faróis',short:'Clareza para o conjunto.',description:'Tratamento de faróis opacos e amarelados, conforme o estado da peça. Consulte a Garagem para avaliar o desgaste e a possibilidade de recuperação.',image:'farois.webp',alt:'Serviço de polimento de farol, imagem publicada pela Garagem J85',focus:'Transparência dos faróis'}
];
export const products=[
 {slug:'dark',name:'Dark',profile:'Amadeirado',description:'Essência amadeirada. Notas intensas, elegantes e marcantes.',image:'dark.webp',color:'#a17436'},
 {slug:'red',name:'Red',profile:'Doçura',description:'Doçura envolvente que conquista.',image:'red.webp',color:'#8a2426'},
 {slug:'musk',name:'Musk',profile:'Frescor',description:'Frescor suave e cheio de personalidade.',image:'musk.webp',color:'#386a61'},
 {slug:'vanilla-sky',name:'Vanilla Sky',profile:'Doçura',description:'Doçura suave. Conforto que envolve.',image:'vanilla-sky.webp',color:'#9a7038'},
 {slug:'ruby',name:'Ruby',profile:'Intenso',description:'Um aroma intenso, sofisticado e inesquecível.',image:'ruby.webp',color:'#702634'}
].map(p=>({...p,price:null,availability:'consultar',source:campaignSource}));
export const feedback=[
 {name:'Liz Matos',quote:'A atenção aos detalhes e o uso de produtos de alta qualidade fizeram toda a diferença.'},
 {name:'Washington Gama',quote:'Fiquei impressionado com a eficiência e a dedicação do time.'},
 {name:'Amanda Zanata',quote:'A equipe foi extremamente profissional e atenciosa aos detalhes.'}
];
export const concepts=[
 {slug:'premium-automotive',number:'01',name:'J85 Signature',navLabel:'Signature',short:'O brilho encontra a sua essência.',direction:'Preto e prata da logo J85, fotografia de carro em grande escala e uma vitrine azul própria para a Aroma 85. Duas marcas presentes desde a abertura.',type:'Arial Black itálica + Segoe UI',palette:['#0b0c0e','#e9edf2','#e5232f','#55b5ff'],className:'premium',hero:'Lavagem automotiva. Aromas com personalidade.'},
 {slug:'industrial-detailing',number:'02',name:'J85 Studio',navLabel:'Studio',short:'A linguagem dos posts, no site.',direction:'Branco, preto e faixas vermelhas dos posts da Garagem. Letras condensadas, cortes retos e o universo escuro das fragrâncias em contraponto.',type:'Impact / Bahnschrift + Arial',palette:['#f1f2f3','#101114','#ce1724','#55b5ff'],className:'industrial',hero:'Lavagem. Brilho. Aroma.'},
 {slug:'lifestyle-experience',number:'03',name:'J85 × Aroma85',navLabel:'Dual',short:'Duas marcas. Seu carro por inteiro.',direction:'Uma entrada para cada marca: lavagem e estética de um lado, aromatizantes do outro. Prata da J85 e azul luminoso da logo Aroma 85 sobre fundo escuro.',type:'Segoe UI + Arial Black',palette:['#070c15','#e9edf2','#55b5ff','#bcd5ee'],className:'lifestyle',hero:'Lavagem automotiva. Aromatizantes para o carro.'}
];
export const gallery=[
 {image:'garagem-showroom.webp',label:'Na Garagem J85',caption:'Registro do perfil oficial',alt:'Veículo branco dentro da Garagem J85, sob as luzes do espaço'},
 {image:'garagem-suv.webp',label:'O resultado, de perto',caption:'Registro do perfil oficial',alt:'Fiat Pulse prata fotografado na Garagem J85'},
 {image:'polimento.webp',label:'O trabalho na pintura',caption:'Polimento de lataria',alt:services[2].alt},
 {image:'hero.webp',label:'Onde o cuidado acontece',caption:'Limpeza dos detalhes internos',alt:'Limpeza de volante e comandos do veículo, imagem do site Garagem J85'},
 {image:'interior.webp',label:'De perto, por dentro',caption:'Higienização do banco',alt:services[1].alt},
 {image:'lavagem.webp',label:'Atenção às superfícies',caption:'Limpeza do console',alt:services[0].alt},
 {image:'farois.webp',label:'O detalhe do farol',caption:'Polimento de faróis',alt:services[3].alt}
];

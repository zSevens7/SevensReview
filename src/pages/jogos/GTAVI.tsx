// C:\Users\Usuario\Documents\progamacao\SevensReview\src\pages\jogos\GTAVI.tsx
import React from 'react';
import ReviewHeader from '../../components/ReviewHeader';
import ReviewSection from '../../components/ReviewSection';
import ReviewVeredito from '../../components/ReviewVeredito';
import { Helmet } from 'react-helmet-async';
import GameImage from '../../components/GameImage';

const GTAVI: React.FC = () => {

  const gameData = {
    slug: "gta-vi",
    title: "GTA VI",
    subtitle: "A Rockstar apresenta um novo GTA com um mundo aberto imenso, lindo e cheio de coisas para fazer, rendendo uma jogatina superior a 60 horas sem enjoar.",
    rating: 98,
    coverImage: "/assets/26/GTAVI/cover.png",
    logo: "/assets/26/GTAVI/frontpage.png",
    genre: "Ação / Aventura / Mundo Aberto",
    releaseDate: "2026-11-19", // Ajuste se necessário
    developer: {
      name: "Rockstar Games",
      countryFlag: "/assets/flags/usa.png"
    },
    publisher: "Rockstar Games",
    engine: "RAGE Engine",
    platforms: ["PlayStation 5", "Xbox Series X/S"]
  };

  const seoDescription = "Review de GTA VI. Analisamos o aguardado mundo aberto da Rockstar Games, suas mecânicas realistas, a história do casal protagonista e o desempenho do jogo.";
  const seoKeywords = "GTA VI review, análise GTA 6, Grand Theft Auto VI, Rockstar Games, mundo aberto, Lucia, ação, PS5, Xbox Series";

  return (
    <>
      <Helmet>
        <title>{gameData.title} - Review Completo | Sevens Review</title>
        <meta name="description" content={seoDescription} />
        <meta name="keywords" content={seoKeywords} />
        <link rel="canonical" href={`https://sevensreview.com.br/jogos/${gameData.slug}`} />

        <meta property="og:type" content="article" />
        <meta property="og:title" content={`${gameData.title} - Review Completo | Sevens Review`} />
        <meta property="og:description" content={seoDescription} />
        <meta property="og:image" content={`https://sevensreview.com.br${gameData.coverImage}`} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${gameData.title} - Review Completo | Sevens Review`} />
        <meta name="twitter:description" content={seoDescription} />
        <meta name="twitter:image" content={`https://sevensreview.com.br${gameData.coverImage}`} />
      </Helmet>

      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-8">

        <ReviewHeader {...gameData} />

        <div className="mt-8">

          {/* Introdução */}
          <ReviewSection title="Introdução">
            <p className="mb-4 text-justify">Antes de começar esta review, acho necessário esclarecer dois pontos. O primeiro é que muitos vão dizer que o jogo esteve em desenvolvimento por 13 anos (já que GTA V foi lançado em 2013), mas isso está errado. O desenvolvimento começou após Red Dead Redemption 2 (2018), ou seja, o jogo levou 8 anos para ser produzido. Por que demorou tanto? Porque a Rockstar não tinha pressa. Afinal de contas, o GTA V Online fez tanto sucesso que a empresa nem precisava de uma continuação imediata, conseguindo desenvolver o jogo com calma.</p>
            <p className="mb-4 text-justify">O segundo ponto que quero deixar claro é que não vou tratar nada aqui como uma grande novidade revolucionária da indústria, pois muitos elementos novos já foram vistos em outros jogos. Acho mais justo observar tudo como parte da evolução da própria franquia GTA. Não sou muito fã de ficar tratando mecânicas como exclusividades de uma única empresa, porque sinto que isso acaba desmerecendo o trabalho de outros estúdios de videogame. Enfim, vamos para a review.</p>
          </ReviewSection>

          {/* Mecânica */}
          <ReviewSection title="Mecânica" rating={100}>
            <GameImage
              src="/assets/26/GTAVI/mecanica.png"
              alt="Mecânicas e gameplay realista de GTA VI"
              className="max-w-xs md:max-w-md lg:max-w-lg"
            />
            <p className="mb-4 text-justify">Começando pelas mecânicas, o primeiro ponto a observar é que GTA IV era um jogo bem "realista" na física. Por que estou falando dos GTAs anteriores? Calma, preciso fazer uma comparação com o próprio GTA V, que tinha uma pegada mais "arcade" — totalmente o contrário de GTA IV. Já aviso de uma vez: se você prefere aquele GTA mais "zoeiro", talvez não goste de GTA VI, porque o jogo voltou com foco no realismo. Acredito que eles trouxeram várias mecânicas vindas de Red Dead Redemption 2. A principal delas é o inventário: lá você precisava guardar suas armas e equipamentos no cavalo; aqui, você faz o paralelo com o seu carro. O ponto positivo é que pode ser qualquer veículo e, ao mesmo tempo, acabou aquela coisa sem sentido de tirar uma arma gigante do nada. Isso afeta muito o gameplay, influenciando tanto a forma como os NPCs reagem a você quanto como a polícia te enxerga na cidade. Por isso digo que quem prefere o estilo mais arcade pode acabar estranhando ou odiando essa mudança.</p>
            <p className="mb-4 text-justify">E não para por aí. A fuga da polícia — o elemento mais clássico da franquia, afinal o nome significa "grande roubo de carros" — foi bastante reformulada. No início, achei que isso poderia dar errado e deixar o jogo chato, mas conseguiram equilibrar muito bem. O que mudou agora? Tanto a polícia quanto os civis conseguem memorizar suas roupas, seu rosto e o veículo que você está dirigindo. Isso não torna tudo maçante? Na verdade, basta trocar de roupa e de veículo para despistar rápido. Também não é obrigatório trocar; você pode apenas esperar o tempo passar. Eles realmente ficam vasculhando a área e, se encontrarem o último carro usado, vão reportá-lo ou até apreender seu veículo pessoal (você pode recuperá-lo depois, o que dá um ótimo toque de roleplay). Eu achava que fugir da polícia seria um saco, mas, em toda a minha jogatina de 104 horas, só fui preso uma única vez, quando estava com 6 estrelas.</p>
            <p className="mb-4 text-justify">Outro ponto de mudança que notei foi a física dos tiros, que melhorou bastante — acertar na mão ou na perna agora gera mais consequências visíveis nos inimigos. Além disso, percebi que, se o carro tiver um desempenho off-road (na terra) ruim, ele desliza com muita facilidade. Comento isso porque, em GTA V, minha estratégia padrão para fugir da polícia era sempre ir para o meio do mato, onde era super fácil escapar. Agora, como os carros comuns andam mal na terra, não faz mais sentido fugir para lá toda hora. E o mato não é mais apenas um desertão aberto: há muitas árvores e vegetação densa, o que afeta diretamente a direção e faz com que a fuga pela terra dependa muito do veículo e da situação.</p>
            <p className="mb-4 text-justify">Tirando isso, o jogo conta com várias mecânicas extras, incluindo algumas que retornaram para a franquia, como malhar (o que me lembrou GTA San Andreas). Comer ou beber afeta sua resistência e vida, além de haver corridas, assaltos a bancos, caixas eletrônicos, minigolfe, entre outras atividades. Como sempre, o jogo oferece diversas opções para você fazer no mundo aberto — detalhes que vou abordar melhor na seção da história.</p>
          </ReviewSection>

          {/* Gráficos */}
          <ReviewSection title="Gráficos" rating={100}>
            <GameImage
              src="/assets/26/GTAVI/grafico.png"
              alt="Gráficos e ambientação do mundo aberto de GTA VI"
              className="max-w-xs md:max-w-md lg:max-w-lg"
            />
            <p className="mb-4 text-justify">Sobre os gráficos, a Rockstar é considerada uma das melhores empresas do mercado quando o assunto é entregar uma ambientação excelente, e aqui, sem dúvidas, ela acerta novamente. A principal diferença de GTA VI para os anteriores é que o mapa é enorme, mas não parece vazio. Como assim? Lembra que comentei na seção de mecânica que o jogo tem muitas árvores? Pois é: existe uma diversidade imensa de biomas e cenários, o que impacta diretamente o jogador. Como mencionei, fugir para o mato em GTA V era fácil porque a polícia quase não chegava lá; agora, eles te perseguem dentro da floresta, mas, com tantas árvores no caminho, a perseguição fica complicada para eles — para mim, essa acabou virando uma das melhores formas de escapar. Não tenho certeza absoluta, mas também tive a impressão de que alguns cenários do jogo vão mudando dependendo do capítulo em que você está.</p>
            <p className="mb-4 text-justify">Além disso, um detalhe visual muito forte nos jogos da Rockstar é a facilidade com que o jogador memoriza os locais do mapa. Não sei exatamente o motivo — talvez pelo tempo que passamos dirigindo pelas ruas ou pela identidade única de cada bairro —, mas isso acontecia nos jogos anteriores e continua aqui. Considero esse um dos pontos mais fortes da direção de arte e dos gráficos do jogo.</p>
          </ReviewSection>

          {/* Trilha Sonora */}
          <ReviewSection title="Trilha Sonora" rating={91}>
            <GameImage
              src="/assets/26/GTAVI/trilha sonora.png"
              alt="Trilha Sonora e rádios de GTA VI"
              className="max-w-xs md:max-w-md lg:max-w-lg"
            />
            <p className="mb-4 text-justify">Muita gente não gosta quando os jogos usam músicas licenciadas na trilha sonora, já que é bem diferente de uma trilha orquestrada composta sob medida. Eu até concordo com isso, e é por esse motivo que não dou nota 100. Porém, precisamos reconhecer que GTA VI também conta com faixas originais criadas especialmente para o jogo. Dois exemplos excelentes são "Flower In A Hurricane", feita por Justice, Tame Impala, SZA e King Gizzard & the Lizard Wizard, e a música da introdução, "Starting From Zero", feita por Justice e Michael McDonald. Há outras faixas originais, mas essas duas, em especial, estão em um nível altíssimo.</p>
            <p className="mb-4 text-justify">Além disso, selecionaram um catálogo gigantesco para compor rádios bem variadas, passando por música eletrônica, pop, hip-hop, blues e muito mais. Pessoalmente, as rádios de hip-hop e pop foram as que mais curti — estão excelentes. E não pense que essas músicas licenciadas servem apenas para tocar no rádio: os desenvolvedores conseguiram encaixar várias delas nos momentos exatos da campanha. Um ótimo exemplo é "Run Away With Me", de Carly Rae Jepsen; mesmo não tendo sido criada para o jogo (ela é de 2015), encaixou perfeitamente em uma cena específica. É daí que vem a nota 91: não apenas criaram ótimas músicas inéditas, como também souberam usar faixas antigas de forma brilhante nas missões.</p>
          </ReviewSection>

          {/* História */}
          <ReviewSection title="História" rating={100}>
            <GameImage
              src="/assets/26/GTAVI/historia.png"
              alt="História e protagonistas de GTA VI"
              className="max-w-xs md:max-w-md lg:max-w-lg"
            />
            <p className="mb-4 text-justify">Aqui na seção de história temos três pontos importantes para discutir. O primeiro tem a ver com a mecânica e os gráficos. Lembra que falei sobre o mundo aberto? Ele não é um mundo aberto qualquer; acho que esse é o verdadeiro coração do jogo. O mapa é tão vivo que você encontra diversas cenas aleatórias pelo caminho, fazendo com que andar pela cidade às vezes seja até mais interessante do que seguir as missões principais. Esses eventos são essenciais? Mais ou menos: alguns aprofundam os personagens, mas a maioria funciona muito bem como alívio cômico e uma quebra de ritmo na progressão. O mais legal é que certas missões só são desbloqueadas se você realmente explorar o mundo — como um exemplo de um grupo tentando libertar chimpanzés, que libera cerca de três missões, mas exige que você vá até o local para descobrir.</p>
            <p className="mb-4 text-justify">A segunda parte envolve algo que, para mim, fazia muita falta nos outros GTAs. Primeiro, o próprio ato de roubar carros: nos jogos anteriores, era só abrir a porta e sair dirigindo. Agora, os veículos têm sistemas mais atuais, como clonagem de chave e rastreador. Era para eu ter falado disso em mecânica, mas preferi trazer para cá porque está ligado à progressão da história, já que desbloqueia a venda de carros como uma ótima forma de farmar dinheiro e se divertir. Outro ponto fraco de GTA V era a falta de assaltos a bancos fora da campanha — até dava para fazer roubos menores, mas era bem sem graça. Aqui, os assaltos ficaram muito mais interessantes, permitindo usar mochila e lidar com a divisão entre dinheiro físico e digital. Como disse na introdução, não considero isso uma inovação gigantesca para a indústria, pois claramente se inspiraram em outros jogos, além de haver áreas de gangues que você pode revisitar para farmar dinheiro; mas, dentro da franquia GTA, ficou muito mais prazeroso. Quase esqueci de comentar: trouxeram do GTA V Online as garagens compráveis para guardar mais veículos, porém não voltaram com a opção de comprar imóveis, nem no pós-game. Até entendo o motivo narrativo de não comprar vários apartamentos durante a história, mas poder dormir ou ter uma opção mais prática para avançar o tempo faz falta. Quem sabe corrijam isso no futuro? Acho difícil.</p>
            <p className="mb-4 text-justify">O terceiro ponto — e o principal — é que este é o primeiro GTA em que realmente temos um relacionamento presente o tempo inteiro. Em San Andreas e GTA IV até existiam namoradas, mas não era o foco; se você passasse muito tempo sem vê-las, não fazia tanta diferença. Aqui, a dinâmica é bem diferente: você realmente precisa atuar como um casal, pois isso gera consequências no final do jogo. Ter uma parceira no crime também é ótimo e ajuda bastante nas missões. Falando dos protagonistas, gostei muito dos dois. Não são o melhor casal do mundo dos games, mas se complementam muito bem: de um lado há alguém mais experiente e calmo, e do outro alguém mais inexperiente e impulsivo. São personalidades opostas que funcionam juntas e, de vez em quando, enquanto exploram, eles conversam sobre o passado deles — então vale muito a pena passear pelo mundo ao redor. Só vale um aviso sobre a narrativa: o jogo não apresenta um grande vilão final. Até existe um antagonista conhecido desde o capítulo 1, mas ele acaba sendo bem clichê, seguindo aquele perfil clássico de policial corrupto. Eu particularmente não ligo para isso, até porque sinto que o verdadeiro foco da história é outro, mas sei que muita gente se importa bastante com esse ponto.</p>
          </ReviewSection>

          {/* Otimização */}
          <ReviewSection title="Otimização" rating={99}>
            
            <p className="mb-4 text-justify">
              O jogo possui legendas em PT-BR, mas não tem dublagem — o que já é padrão da Rockstar, pois o estúdio prefere manter o áudio original. É um pouco chato porque acabamos perdendo algumas conversas no rádio enquanto dirigimos. Porém, o ponto que preciso destacar mesmo são os 30 FPS. Afeta o gameplay? Sim, afeta, e fica bem perceptível principalmente quando você está dirigindo um veículo. Quando está a pé, andando pela cidade, até é aceitável, mas acredito que o jogo já deveria ter vindo com um modo de 60 FPS.
            </p>
            <p className="mb-4 text-justify">
              Além disso, o jogo tem alguns bugs. No meu caso, foram apenas aqueles bugs leves que não estragam a experiência. Em um deles, a Lucia ficou travada no barco e precisei voltar até ela para destravar. O outro foi um caso que nem deveria acontecer normalmente: quem seria o louco de sair andando no meio da floresta e ficar forçando batida em uma árvore? Acabei caindo no limbo do mapa e até{' '}
              <a
                href="https://www.youtube.com/watch?v=YtYXfq-AjT4"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 underline hover:text-blue-800 dark:hover:text-blue-300 font-medium"
              >
                gravei esse momento no YouTube
              </a>
              .
            </p>
          </ReviewSection>

          {/* Veredito Final */}
          <ReviewVeredito
            text={
              <>
                <p className="space-y-4 mb-4 text-justify">Para mim, depois de tantas jogatinas neste ano, GTA VI fica com o posto de melhor jogo do ano ao lado de The Legend of Zelda: Ocarina of Time. A Rockstar conseguiu entregar uma qualidade excelente mais uma vez. Para quem é este jogo? Primeiramente, para quem ama jogos de ação, e depois para quem curte um mundo aberto que te dá total liberdade para decidir aonde ir e o que fazer. Agora, se você gostava muito de GTA V justamente por ele não ser tão realista, vai por mim: a chance de você estranhar ou não gostar deste aqui é alta, pelos motivos que citei na seção de mecânica. Por outro lado, se você curtiu Red Dead Redemption 2, pode ir sem medo porque vai amar GTA VI.</p>
              </>
            }
            rating={98}
            date="05/12/2026"
          />

        </div>
      </div>
    </>
  );
};

export default GTAVI;
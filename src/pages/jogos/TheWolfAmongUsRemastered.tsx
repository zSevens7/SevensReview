// C:\Users\Usuario\Documents\progamacao\SevensReview\src\pages\jogos\TheWolfAmongUsRemastered.tsx
import React from 'react';
import ReviewHeader from '../../components/ReviewHeader';
import ReviewSection from '../../components/ReviewSection';
import ReviewVeredito from '../../components/ReviewVeredito';
import { Helmet } from 'react-helmet-async';
import GameImage from '../../components/GameImage';

const TheWolfAmongUsRemastered: React.FC = () => {

  const gameData = {
    slug: "the-wolf-among-us-remastered",
    title: "The Wolf Among Us Remastered",
    subtitle: "Preparando o terreno para a sequência, a Telltale Games relança The Wolf Among Us em uma versão mais bonita, mostrando por que é um dos maiores jogos interativos.",
    rating: 87,
    coverImage: "/assets/26/TheWolfAmongUs/cover.png",
    logo: "/assets/26/TheWolfAmongUs/frontpage.png",
    genre: "Aventura Gráfica / Interativo",
    releaseDate: "2026-10-29", // Ajuste para a data exata de lançamento se quiser
    developer: {
      name: "Telltale Games",
      countryFlag: "/assets/flags/usa.png"
    },
    publisher: "Telltale Games",
    engine: "Telltale Tool", // Ajuste se a versão remastered mudou de engine
    platforms: ["Windows (Steam)", "PlayStation 5", "Xbox Series X/S"]
  };

  const seoDescription = "Review de The Wolf Among Us Remastered. Analisamos o relançamento do clássico jogo interativo da Telltale Games baseado nos quadrinhos de Fábulas.";
  const seoKeywords = "The Wolf Among Us Remastered review, análise The Wolf Among Us, Telltale Games, jogo interativo, Fábulas, Bigby Wolf, narrativa";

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
            <p className="mb-4 text-justify">
              Eu decidi jogar este título depois de ter jogado Dispatch. Para quem não sabe, Dispatch foi desenvolvido por parte dos criadores originais de The Wolf Among Us. A principal diferença do lançamento de 2013 para esta edição de 2026 é que agora se trata de uma versão remasterizada.
            </p>
          </ReviewSection>

          {/* Mecânica */}
          <ReviewSection title="Mecânica" rating={85}>
            <GameImage
              src="/assets/26/TheWolfAmongUs/mecanica.png"
              alt="Mecânicas de escolha e exploração em The Wolf Among Us Remastered"
              className="max-w-xs md:max-w-md lg:max-w-lg"
            />
            <p className="mb-4 text-justify">
              Este é um jogo interativo, em que o jogador faz escolhas que impactam diretamente a história. Não sou especialista nesse gênero, mas já joguei alguns títulos parecidos, então vou passar a minha opinião sobre a mecânica. Os comandos funcionam perfeitamente nos famosos quick-time events (aquelas cenas em que você precisa apertar um botão no tempo exato para não falhar). O ponto que eu mais odiei foram as cenas de exploração: às vezes o jogo te dá momentos livres para investigar o cenário, mas os botões de interação são muito mal posicionados — tão ruins que acabei desistindo de jogar no controle e preferi ir para o mouse e teclado. Além disso, a visão da câmera também atrapalha em alguns momentos, algo que vou comentar melhor na seção de gráficos.
            </p>
            <p className="mb-4 text-justify">
              Fora isso, o jogo funciona bem. Normalmente você tem 4 opções de fala — além de poder escolher ficar em silêncio — e, em certos momentos, precisa decidir para qual local ir. Caso fique curioso para saber o que aconteceria no outro lugar, vai precisar rejogar os capítulos.
            </p>
          </ReviewSection>

          {/* Gráficos */}
          <ReviewSection title="Gráficos" rating={95}>
            <GameImage
              src="/assets/26/TheWolfAmongUs/grafico.png"
              alt="Gráficos estilizados em HQ de The Wolf Among Us Remastered"
              className="max-w-xs md:max-w-md lg:max-w-lg"
            />
            <p className="mb-4 text-justify">
              Não acho que a versão remasterizada traga uma mudança visual tão impactante, mas ela dá uma boa melhorada na iluminação e na nitidez do jogo. O título tem toda aquela arte estilizada de história em quadrinhos — e isso tem um motivo: o jogo foi baseado na HQ Fábulas (Fables), lançada anos antes pela DC Comics (o que explica os direitos pertencerem à Warner Bros.), funcionando como um prelúdio dos quadrinhos. O único detalhe negativo que encontrei na parte gráfica foi o que comentei em mecânica: a câmera fixa deixa a desejar em alguns momentos, mas é apenas um pequeno detalhe que não chega a afetar tanto a experiência.
            </p>
          </ReviewSection>

          {/* Trilha Sonora */}
          <ReviewSection title="Trilha Sonora" rating={60}>
            <GameImage
              src="/assets/26/TheWolfAmongUs/trilha sonora.png"
              alt="Trilha Sonora de The Wolf Among Us Remastered"
              className="max-w-xs md:max-w-md lg:max-w-lg"
            />
            <p className="mb-4 text-justify">
              A trilha sonora do jogo é apenas ok. Não são músicas das quais vou me lembrar depois — talvez apenas o tema de abertura —, mas também não acho que sejam ruins. Apenas não se destacam tanto.
            </p>
          </ReviewSection>

          {/* História */}
          <ReviewSection title="História" rating={100}>
            <GameImage
              src="/assets/26/TheWolfAmongUs/historia.png"
              alt="História e personagens de The Wolf Among Us Remastered"
              className="max-w-xs md:max-w-md lg:max-w-lg"
            />
            <p className="mb-4 text-justify">
              Nesses jogos interativos, o foco principal é a narrativa, e aqui o jogo entrega uma história excelente. Cada capítulo tem várias decisões diferentes: você pode zerar a campanha em uma única jogatina de 8 a 10 horas, ou rejogar os 5 episódios para testar outros caminhos e conhecer melhor os personagens.
            </p>
            <p className="mb-4 text-justify">
              O jogo também conta com uma espécie de catálogo de todos os personagens, que serve muito bem para aprofundar a lore. Ainda mais porque a trama gira em torno das "fábulas" — aquelas histórias clássicas contadas para crianças que hoje estão em domínio público, como Branca de Neve e Chapeuzinho Vermelho. A ideia de reaproveitar esses personagens clássicos em uma narrativa mais adulta e investigativa deu muito certo e resultou em uma história muito boa.
            </p>
          </ReviewSection>

          {/* Otimização */}
          <ReviewSection title="Otimização" rating={95}>
            <p className="mb-4 text-justify">
              O jogo não apresentou nenhum bug, mas, infelizmente, ainda não possui tradução oficial para PT-BR. Se não fosse a tradução feita por fãs, eu mesmo nem teria jogado, já que é um jogo focado em leitura e diálogos rápidos — sem entender os textos, fica muito difícil aproveitar.
            </p>
          </ReviewSection>

          {/* Veredito Final */}
          <ReviewVeredito
            text={
              <>
                <p className="space-y-4 mb-4 text-justify">
                  O que mais gostei no jogo é o fato de ele ser curto e muito bom. Aproveitei para pegá-lo em uma promoção e a história conseguiu me prender do começo ao fim. Mas é aquilo: é um jogo feito para quem gosta muito de narrativa. Tem gente que odeia esse estilo mais "filme interativo", então, se for o seu caso, não recomendo — ele é bem diferente de Dispatch, por exemplo, que tem uma mecânica secundária forte por trás da história.
                </p>
              </>
            }
            rating={87}
            date="09/12/2026"
          />

        </div>
      </div>
    </>
  );
};

export default TheWolfAmongUsRemastered;
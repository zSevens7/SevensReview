// C:\Users\Usuario\Documents\progamacao\SevensReview\src\pages\jogos\StageTour.tsx
import React from 'react';
import ReviewHeader from '../../components/ReviewHeader';
import ReviewSection from '../../components/ReviewSection';
import ReviewVeredito from '../../components/ReviewVeredito';
import { Helmet } from 'react-helmet-async';
import GameImage from '../../components/GameImage';

const StageTour: React.FC = () => {

  const gameData = {
    slug: "stage-tour",
    title: "Stage Tour",
    subtitle: "Depois de mais de 10 anos de espera, o espírito de Guitar Hero volta aos tempos modernos com excelente qualidade musical, mas ainda precisando de mais polimento.",
    rating: 82,
    coverImage: "/assets/26/StageTour/cover.png",
    logo: "/assets/26/StageTour/frontpage.png",
    genre: "Ritmo / Música",
    releaseDate: "2026-12-10",
    developer: {
      name: "RedOctane Games",
      countryFlag: "/assets/flags/usa.png"
    },
    publisher: "RedOctane Games",
    engine: "Unity",
    platforms: ["Windows (Steam)", "PlayStation 5", "Xbox Series X/S", "Nintendo Switch 2"]
  };

  const seoDescription = "Review de Stage Tour. Analisamos o sucessor espiritual de Guitar Hero, sua setlist com 95 músicas de Rock e Metal, as mecânicas de ritmo e a falta de um modo carreira.";
  const seoKeywords = "Stage Tour review, análise Stage Tour, RedOctane Games, Guitar Hero, Rock Band, jogo de ritmo, Rock, Metal, Steam, PS5, Xbox Series, Nintendo Switch 2";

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
              Eu me lembro que, na minha infância ou adolescência, quando tinha um PlayStation 2, jogava muito Guitar Hero. Acho que era o terceiro, pois fui pesquisar a capa dele e tenho quase certeza de que era esse mesmo. Depois de tanto tempo (estamos falando de mais de 10 anos) sem novidades na franquia, já que o estúdio original foi fechado pela Activision, parte daqueles ex-integrantes se juntou para fundar uma nova empresa e lançar este jogo. Não é a equipe inteira original, mas traz boa parte daquela essência. Enfim, vamos para a review, já que hoje (17/12) as avaliações na Steam estão bem negativas. Mas será que o jogo é ruim assim mesmo?
            </p>
          </ReviewSection>

          {/* Mecânica */}
          <ReviewSection title="Mecânica" rating={95}>
            <GameImage
              src="/assets/26/StageTour/mecanica.png"
              alt="Mecânicas e gameplay de ritmo em Stage Tour"
              className="max-w-xs md:max-w-md lg:max-w-lg"
            />
            <p className="mb-4 text-justify">
              A mecânica do jogo funciona muito bem e é dividida em 4 modalidades: o modo de 4 teclas na guitarra, o de 5 teclas, a bateria e o modo karaokê. Pelo menos no Guitar Hero que eu jogava antigamente não tinha bateria nem karaokê, então achei essa variedade bem legal. O jogo também permite que até 4 pessoas joguem juntas no mesmo dispositivo (multiplayer local em tela compartilhada), além de contar com o modo online.
            </p>
            <p className="mb-4 text-justify">
              Notei duas diferenças interessantes em relação ao Guitar Hero do passado. A primeira é uma espécie de modo burst (não lembro o nome exato que o jogo dá), em que você ativa uma barra de energia para dobrar o seu multiplicador de pontos: em vez de "x2, x3, x4", ele passa para "x4, x6, x8". A outra mecânica, e essa tenho certeza de que é novidade, acontece quando você pausa a partida: ao retomar, o jogo dá uma leve rebobinada de uns 2 segundos para você ter tempo de se preparar e acertar a nota certa. O único motivo de eu não dar nota 100 aqui é que o jogo não chega a ser tão viciante: depois de umas 10 horas, já comecei a me sentir cansado dele. Na seção de história vou explicar melhor o porquê disso.
            </p>
          </ReviewSection>

          {/* Gráficos */}
          <ReviewSection title="Gráficos" rating={65}>
            <GameImage
              src="/assets/26/StageTour/grafico.png"
              alt="Gráficos e interface de Stage Tour"
              className="max-w-xs md:max-w-md lg:max-w-lg"
            />
            <p className="mb-4 text-justify">
              Os gráficos não são o ponto forte desse gênero, mas ainda assim senti falta de um capricho maior. Para começar, a interface (HUD) é uma das piores entre os jogos que testei neste ano. Talvez até One Piece Grand Gourmet se saia melhor nesse ponto. O problema é que tudo parece pequeno demais na tela. Tive a nítida impressão de que os desenvolvedores não criaram um layout dedicado para quem joga singleplayer e outro para o multiplayer local: parece que existe apenas uma interface pensada para 4 jogadores simultâneos, e quem joga sozinho acaba preso nesse mesmo padrão espremido.
            </p>
            <p className="mb-4 text-justify">
              Por conta disso, navegar pelo jogo acaba ficando bem chato. Dá para comprar guitarras e skins para os personagens (que são pré-definidos, já que em pleno 2026 o jogo não te deixa criar seu próprio avatar), mas a loja é confusa e pouco intuitiva até para entender como ganhar os pontos necessários para as compras. Além disso, existem algumas arenas diferentes, mas, no geral, faltou desenvolver melhor toda essa parte visual e de menus.
            </p>
          </ReviewSection>

          {/* Trilha Sonora */}
          <ReviewSection title="Trilha Sonora" rating={100}>
            <GameImage
              src="/assets/26/StageTour/trilha sonora.png"
              alt="Trilha Sonora e seleção de músicas de Stage Tour"
              className="max-w-xs md:max-w-md lg:max-w-lg"
            />
            <p className="mb-4 text-justify">
              Das 95 músicas disponíveis, acabei deixando de tocar umas 22 porque bateu preguiça. Como comentei, depois de 10 horas o jogo ficou cansativo para mim, algo que vou detalhar melhor na próxima seção. Porém, entre todas as faixas que toquei, fiquei muito surpreso: só não gostei de uma única música! O repertório tem várias bandas e artistas que eu amo, como Paramore, Fall Out Boy, Bad Omens, Bring Me The Horizon (BMTH), Two Door Cinema Club, Babymetal, Avril Lavigne e Black Eyed Peas, além de nomes gigantes como Metallica (mesmo não sendo tanto a minha praia). Grande parte da setlist é focada em Rock e Metal, mas há espaço para outros estilos, como Hip-Hop (Black Eyed Peas), Jazz e Pop Rock, incluindo Bad Habits (na versão de Ed Sheeran com BMTH) e ballad of a homeschooled girl, da Olivia Rodrigo. Pode ir por mim: a seleção de músicas é excelente, e acredito que o preço salgado do jogo se justifique justamente pelo custo de licenciar 95 faixas, mesmo que nem todas sejam os maiores hits de cada artista.
            </p>
          </ReviewSection>

          {/* História */}
          <ReviewSection title="História" rating={55}>
            <GameImage
              src="/assets/26/StageTour/historia.png"
              alt="Modo Turnê e modos de jogo de Stage Tour"
              className="max-w-xs md:max-w-md lg:max-w-lg"
            />
            <p className="mb-4 text-justify">
              Preciso deixar claro que o jogo não tem uma campanha de verdade. Primeiro, temos o modo de Partida Rápida, que foi o que mais joguei, onde você simplesmente escolhe sua faixa e vai tocar feliz da vida. Há também um modo de ensaio e um modo focado na avaliação dos jurados; mesmo não tendo me aprofundado neles, dá para ver que funcionam bem, já que o jogo organiza as seções de cada música de forma bem clara.
            </p>
            <p className="mb-4 text-justify">
              O grande problema está no modo "Turnê", que achei uma bela decepção. Ele funciona como uma espécie de roguelike de Guitar Hero: você entra em uma sequência (de 12 a 15 etapas, se não me engano) tocando 3 músicas por local, escolhendo uma faixa entre 3 opções e comprando "poderzinhos" (habilidades passivas) que ajudam durante a execução. O detalhe é que, se você falhar em uma música, volta tudo para o começo. Até parece uma ideia interessante (e realmente seria ótima se fosse apenas um modo extra), mas faltou o ingrediente mágico do Guitar Hero antigo: a sensação de progressão. Antigamente, você sentia sua banda evoluindo, começando em lugares pequenos com pouca gente até lotar grandes palcos, enfrentando chefões icônicos pelo caminho (como a batalha contra o Slash). Nem precisava contratar celebridades para isso, bastava criar um modo carreira com narrativa. Senti muita falta disso.
            </p>
            <p className="mb-4 text-justify">
              Acho que esse choque vem da forma como as empresas atuais enxergam o gênero em comparação com quem cresceu jogando os clássicos. Se você reparar, Stage Tour se aproxima muito da proposta de Just Dance, mas Just Dance se sustenta por três motivos: funciona como jogo de festa em casa ou fliperama, tem um acesso mais amigável e gera muito conteúdo para streamers. Vejo esse mesmo problema até em jogos de esporte como eFootball: os estúdios focam 100% no online e esquecem o jogador solo. Mas como eu vou virar para um amigo e falar "cara, bora jogar Stage Tour comigo?", se na hora que ele olha o preço vê que custa R$ 200? Claro que o valor faz sentido por causa das 95 músicas licenciadas, mas faltou pensar em uma porta de entrada mais acessível, talvez vendendo pacotes de músicas como DLC. Não sei qual seria a solução perfeita, mas hoje o jogo parece feito para jogar online com amigos em vez de oferecer uma campanha solo, e duvido que adicionem um modo história no futuro.
            </p>
          </ReviewSection>

          {/* Otimização */}
          <ReviewSection title="Otimização" rating={95}>
            
            <p className="mb-4 text-justify">
              O jogo conta com legendas em PT-BR e não apresentou nenhum bug durante a minha jogatina. Mas por que a nota 95? Por incrível que pareça, no momento não existe opção para customizar os botões no teclado ou no controle. Tudo vem pré-definido. Os desenvolvedores explicaram que precisaram remover o remapeamento temporariamente porque estava bugado, então acredito que devem corrigir isso em breve.
            </p>
          </ReviewSection>

          {/* Veredito Final */}
          <ReviewVeredito
            text={
              <>
                <p className="space-y-4 mb-4 text-justify">
                  Vou ser bem sincero: tenho sentimentos bem divididos aqui, porque, ao mesmo tempo em que recomendo o jogo, também fico com um pé atrás no estado atual dele. Eu gostei bastante de jogar e ele resgatou bem a nostalgia que eu tinha de Guitar Hero 3. O problema é que ele claramente foi pensado para ser jogado com amigos, e, para nós brasileiros, é complicado convencer alguém a investir R$ 200 nisso (tudo bem que eu peguei com 10% de desconto). Talvez no futuro, com boas promoções, a recomendação fique bem mais fácil. Falando por experiência própria, jogando sozinho você pode enjoar rápido, já que depois de umas 5 horas a falta de um modo carreira começa a pesar. No fim, fica a seu critério: se você ama jogos de ritmo e curte Rock e Metal, tem tudo para se divertir; mas, se não for fã do gênero, melhor passar longe porque você provavelmente vai odiar.
                </p>
              </>
            }
            rating={82}
            date="17/12/2026"
          />

        </div>
      </div>
    </>
  );
};

export default StageTour;
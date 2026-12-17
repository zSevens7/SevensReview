
import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';

// Páginas principais de review (lazy loading)
const HomePage = lazy(() => import('../pages/Homepage'));
const AssassinCreedShadow = lazy(() => import('../pages/jogos/AssassinCreedShadow'));
const ClairObscurExpedition33 = lazy(() => import('../pages/jogos/ClairObscurExpedition33'));
const DeathStranding2 = lazy(() => import('../pages/jogos/DeathStranding2'));
const DemonSlayer2 = lazy(() => import('../pages/jogos/DemonSlayer2'));
const DigimonStoryTimeStranger = lazy(() => import('../pages/jogos/DigimonStoryTimeStranger'));
const DokimonQuest = lazy(() => import('../pages/jogos/DokimonQuest'));
const DoomDarkAges = lazy(() => import('../pages/jogos/DoomDarkAges'));
const F12025 = lazy(() => import('../pages/jogos/F12025'));
const FootballLifeSimulator = lazy(() => import('../pages/jogos/FootballLifeSimulator'));
const FootballManager2024 = lazy(() => import('../pages/jogos/FootballManager2024'));
const InZOI = lazy(() => import('../pages/jogos/InZOI'));
const KingdomComeDeliverance2 = lazy(() => import('../pages/jogos/KingdomComeDeliverance2'));
const LostSoulAside = lazy(() => import('../pages/jogos/LostSoulAside'));
const OctopathTraveler1 = lazy(() => import('../pages/jogos/OctopathTraveler1'));
const Peak = lazy(() => import('../pages/jogos/Peak'));
const PokemonEmeraldLegacy = lazy(() => import('../pages/jogos/PokemonEmeraldLegacy'));
const PokemonGlazed = lazy(() => import('../pages/jogos/PokemonGlazed'));
const PokemonPolishedCrystal = lazy(() => import('../pages/jogos/PokemonPolishedCrystal'));
const PokemonYellowLegacy = lazy(() => import('../pages/jogos/PokemonYellowLegacy'));
const RuneFactory4 = lazy(() => import('../pages/jogos/RuneFactory4'));
const RuneScapeDragonwilds = lazy(() => import('../pages/jogos/RuneScapeDragonwilds'));
const SuperMario3DLand = lazy(() => import('../pages/jogos/SuperMario3DLand'));
const SurrounDead = lazy(() => import('../pages/jogos/SurrounDead'));
const VoiceOfCardsBeastsOfBurden = lazy(() => import('../pages/jogos/VoiceOfCardsBeastsOfBurden'));
const GuiaDeReview = lazy(() => import('../pages/GuiaDeReview'));
const Setup = lazy(() => import('../pages/Setup'));
const RankingAno = lazy(() => import('../pages/RankingAno'));
const RankingGeral = lazy(() => import('../pages/RankingGeral'));
const GhostOfYotei = lazy(() => import('../pages/jogos/GhostOfYotei'));
const FootballManager2026 = lazy(() => import('../pages/jogos/FootballManager2026'));
const DigimonWorld1 = lazy(() => import('../pages/jogos/DigimonWorld1'));
const CitiesSkylanes2 = lazy(() => import('../pages/jogos/CitiesSkylanes2'));
const Dispatch = lazy(() => import('../pages/jogos/Dispatch'));
const PokemonX = lazy(() => import('../pages/jogos/PokemonX'));
const DigimonWorld2 = lazy(() => import('../pages/jogos/DigimonWorld2'));
const YugiohFM = lazy(() => import('../pages/jogos/YugiohFM'));
const AILA = lazy(() => import('../pages/jogos/AILA'));
const PokemonLegendsZA = lazy(() => import('../pages/jogos/PokemonLegendsZA'));
const NintendoSwitchSports = lazy(() => import('../pages/jogos/NintendoSwitchSports'));
const LockYourDoor = lazy(() => import('../pages/jogos/LockYourDoor'));
const PokemonSword = lazy(() => import('../pages/jogos/PokemonSword'));
const OctopathTraveler0 = lazy(() => import('../pages/jogos/OctopathTraveler0'));
const TrailsInTheSky1 = lazy(() => import('../pages/jogos/TrailsInTheSky1'));
const PokemonScarlet = lazy(() => import('../pages/jogos/PokemonScarlet'));
const PokemonLazarus = lazy(() => import('../pages/jogos/PokemonLazarus'));
const DigimonWorld3 = lazy(() => import('../pages/jogos/DigimonWorld3'));
const TopShop = lazy(() => import('../pages/jogos/TopShop'));
const NeedForSpeedHPR = lazy(() => import('../pages/jogos/NeedForSpeedHPR'));
const MarioTenisFever = lazy(() => import('../pages/jogos/MarioTenisFever'));
const PokemonPokopia = lazy(() => import('../pages/jogos/PokemonPokopia'));
const PokemonLetsGoEevee = lazy(() => import('../pages/jogos/PokemonLetsGoEevee'));
const Pragmata = lazy(() => import('../pages/jogos/Pragmata')); // ← NOVO!
const PokemonLeafgreen = lazy(() => import('../pages/jogos/PokemonLeafgreen')); // ← NOVO!
const SuperBattleGolf = lazy(() => import('../pages/jogos/SuperBattleGolf')); // ← NOVO!
const Saros = lazy(() => import('../pages/jogos/Saros')); // ← CORRIGIDO!
const Subnautica2 = lazy(() => import('../pages/jogos/Subnautica2')); // ← NOVO!
const ForzaHorizon6 = lazy(() => import('../pages/jogos/ForzaHorizon6')); // ← NOVO!
const JamesBondFirstLight = lazy(() => import('../pages/jogos/007FirstLight')); // ← NOVO!
const FearsToFathomSC = lazy(() => import('../pages/jogos/FearsToFathomSC')); // ← NOVO!
const StarFox = lazy(() => import('../pages/jogos/StarFox')); // ← NOVO!
const ACBlackFlag = lazy(() => import('../pages/jogos/ACBlackFlag')); // ← NOVO!
const BeastofReincarnation = lazy(() => import('../pages/jogos/BeastofReincarnation')); // ← NOVO!
const PokemonStadium = lazy(() => import('../pages/jogos/PokemonStadium')); // ← NOVO!
const SuperMarioWorld = lazy(() => import('../pages/jogos/SuperMarioWorld')); // ← NOVO!
const OctopathTraveler2 = lazy(() => import('../pages/jogos/OctopathTraveler2')); // ← NOVO!
const BloodOfDawnwalker = lazy(() => import('../pages/jogos/BloodOfDawnwalker')); // ← NOVO!
const MarioKartWorld = lazy(() => import('../pages/jogos/MarioKartWorld')); // ← NOVO!
const MarvelWolverine = lazy(() => import('../pages/jogos/MarvelWolverine')); // ← NOVO!
const TrailsInTheSkySC = lazy(() => import('../pages/jogos/TrailsInTheSky2')); // ← NOVO!
const YamiKids = lazy(() => import('../pages/jogos/YamiKids')); // ← NOVO!
const CastlevaniaBelmontsCurse = lazy(() => import('../pages/jogos/CastlevaniaBelmontsCurse')); // ← NOVO!
const OnePieceGrandGourmet = lazy(() => import('../pages/jogos/OnePieceGrandGourmet')); // ← NOVO!
const PhantomBladeZero = lazy(() => import('../pages/jogos/PhantomBladeZero')); // ← NOVO!
const ZeldaOcarinaRemake = lazy(() => import('../pages/jogos/ZeldaOcarinaRemake')); // ← NOVO!
const GTAVI = lazy(() => import('../pages/jogos/GTAVI')); // ← NOVO!
const TheWolfAmongUsRemastered = lazy(() => import('../pages/jogos/TheWolfAmongUsRemastered')); // ← NOVO!
const StageTour = lazy(() => import('../pages/jogos/StageTour')); // ← NOVO!


const ListReviewRoutes: React.FC = () => (
  <Suspense fallback={<div>Carregando página...</div>}>
    <Routes>
      {/* Página inicial */}
      <Route path="/" element={<HomePage />} />

      {/* Reviews individuais - TODAS EM MINÚSCULAS */}
      <Route path="/jogos/assassin-creed-shadow" element={<AssassinCreedShadow />} />
      <Route path="/jogos/clair-obscur-expedition-33" element={<ClairObscurExpedition33 />} />
      <Route path="/jogos/death-stranding-2" element={<DeathStranding2 />} />
      <Route path="/jogos/demon-slayer-2" element={<DemonSlayer2 />} />
      <Route path="/jogos/digimon-story-time-stranger" element={<DigimonStoryTimeStranger />} />
      <Route path="/jogos/dokimon-quest" element={<DokimonQuest />} />
      <Route path="/jogos/doom-the-dark-ages" element={<DoomDarkAges />} /> {/* ← CORRIGIDO! */}
      <Route path="/jogos/f1-2025" element={<F12025 />} />
      <Route path="/jogos/football-life-simulator" element={<FootballLifeSimulator />} />
      <Route path="/jogos/football-manager-2024" element={<FootballManager2024 />} />
      <Route path="/jogos/inzoi" element={<InZOI />} />
      <Route path="/jogos/kingdom-come-deliverance-2" element={<KingdomComeDeliverance2 />} />
      <Route path="/jogos/lost-soul-aside" element={<LostSoulAside />} />
      <Route path="/jogos/octopath-traveler-1" element={<OctopathTraveler1 />} />
      <Route path="/jogos/peak" element={<Peak />} />
      <Route path="/jogos/pokemon-emerald-legacy" element={<PokemonEmeraldLegacy />} />
      <Route path="/jogos/pokemon-glazed" element={<PokemonGlazed />} />
      <Route path="/jogos/pokemon-polished-crystal" element={<PokemonPolishedCrystal />} />
      <Route path="/jogos/pokemon-yellow-legacy" element={<PokemonYellowLegacy />} />
      <Route path="/jogos/rune-factory-4" element={<RuneFactory4 />} />
      <Route path="/jogos/runescape-dragonwilds" element={<RuneScapeDragonwilds />} />
      <Route path="/jogos/super-mario-3d-land" element={<SuperMario3DLand />} />
      <Route path="/jogos/surroundead" element={<SurrounDead />} />
      <Route path="/jogos/voice-of-cards-the-beast-of-burden" element={<VoiceOfCardsBeastsOfBurden />} />
      <Route path="/guia" element={<GuiaDeReview />} />
      <Route path="/setup" element={<Setup />} />
      <Route path="/ranking-ano" element={<RankingAno />} />
      <Route path="/ranking-geral" element={<RankingGeral />} />
      <Route path="/jogos/ghost-of-yotei" element={<GhostOfYotei />} />
      <Route path="/jogos/football-manager-2026" element={<FootballManager2026 />} />
      <Route path="/jogos/digimon-world-1" element={<DigimonWorld1 />} />
      <Route path="/jogos/cities-skylines-2" element={<CitiesSkylanes2 />} />
      <Route path="/jogos/dispatch" element={<Dispatch />} />
      <Route path="/jogos/pokemon-x" element={<PokemonX />} />
      <Route path="/jogos/digimon-world-2" element={<DigimonWorld2 />} />
      <Route path="/jogos/yu-gi-oh-forbidden-memories" element={<YugiohFM />} />
      <Route path="/jogos/aila" element={<AILA />} />
      <Route path="/jogos/pokemon-legends-z-a" element={<PokemonLegendsZA />} />
      <Route path="/jogos/nintendo-switch-sports" element={<NintendoSwitchSports />} />
      <Route path="/jogos/lock-your-door" element={<LockYourDoor />} />
      <Route path="/jogos/pokemon-sword" element={<PokemonSword />} />
      <Route path="/jogos/octopath-traveler-0" element={<OctopathTraveler0 />} />
      <Route path="/jogos/trails-in-the-sky-1st" element={<TrailsInTheSky1 />} />
      <Route path="/jogos/pokemon-scarlet" element={<PokemonScarlet />} />
      <Route path="/jogos/pokemon-lazarus" element={<PokemonLazarus />} />
      <Route path="/jogos/digimon-world-3" element={<DigimonWorld3 />} />
      <Route path="/jogos/top-shop" element={<TopShop />} />
      <Route path="/jogos/need-for-speed-hpr" element={<NeedForSpeedHPR />} />
      <Route path="/jogos/mario-tennis-fever" element={<MarioTenisFever />} />
      <Route path="/jogos/pokemon-pokopia" element={<PokemonPokopia />} />
      <Route path="/jogos/pokemon-lets-go-eevee" element={<PokemonLetsGoEevee />} />
      <Route path="/jogos/pragmata" element={<Pragmata />} /> {/* ← NOVO! */}
      <Route path="/jogos/pokemon-leafgreen" element={<PokemonLeafgreen />} /> {/* ← NOVO! */}
      <Route path="/jogos/super-battle-golf" element={<SuperBattleGolf />} /> {/* ← NOVO! */}
      <Route path="/jogos/saros" element={<Saros />} /> {/* ← CORRIGIDO! */}
      <Route path="/jogos/subnautica-2" element={<Subnautica2 />} /> {/* ← NOVO! */}
      <Route path="/jogos/forza-horizon-6" element={<ForzaHorizon6 />} /> {/* ← NOVO! */}
      <Route path="/jogos/007-first-light" element={<JamesBondFirstLight />} /> {/* ← NOVO! */}
      <Route path="/jogos/fears-to-fathom-scratch-creek" element={<FearsToFathomSC />} /> {/* ← NOVO! */}
      <Route path="/jogos/star-fox" element={<StarFox />} /> 
      <Route path="/jogos/assassins-creed-black-flag-resynced" element={<ACBlackFlag />} /> {/* ← NOVO! */}
      <Route path="/jogos/beast-of-reincarnation" element={<BeastofReincarnation />} /> {/* ← NOVO! */}
      <Route path="/jogos/pokemon-stadium" element={<PokemonStadium />} /> {/* ← NOVO! */}
      <Route path="/jogos/super-mario-world" element={<SuperMarioWorld />} /> {/* ← NOVO! */}
      <Route path="/jogos/octopath-traveler-2" element={<OctopathTraveler2 />} /> {/* ← NOVO! */}
      <Route path="/jogos/the-blood-of-dawnwalker" element={<BloodOfDawnwalker />} /> {/* ← NOVO! */}
      <Route path="/jogos/mario-kart-world" element={<MarioKartWorld />} /> {/* ← NOVO! */}
      <Route path="/jogos/marvel-wolverine" element={<MarvelWolverine />} /> {/* ← NOVO! */}
      <Route path="/jogos/trails-in-the-sky-sc" element={<TrailsInTheSkySC />} /> {/* ← NOVO! */}
      <Route path="/jogos/yami-kids" element={<YamiKids />} /> {/* ← NOVO! */}
      <Route path="/jogos/castlevania-belmonts-curse" element={<CastlevaniaBelmontsCurse />} /> {/* ← NOVO! */}
      <Route path="/jogos/one-piece-grand-gourmet" element={<OnePieceGrandGourmet />} /> {/* ← NOVO! */}
      <Route path="/jogos/phantom-blade-zero" element={<PhantomBladeZero />} /> {/* ← NOVO! */}
      <Route path="/jogos/zelda-ocarina-remake" element={<ZeldaOcarinaRemake />} /> {/* ← NOVO! */}
      <Route path="/jogos/gta-vi" element={<GTAVI />} /> {/* ← NOVO! */}
      <Route path="/jogos/the-wolf-among-us-remastered" element={<TheWolfAmongUsRemastered />} /> {/* ← NOVO! */}
      <Route path="/jogos/stage-tour" element={<StageTour />} /> {/* ← NOVO! */}

    </Routes>
  </Suspense>
);

export default ListReviewRoutes;
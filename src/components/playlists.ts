import type { AudioSource } from 'expo-audio';
import type { Musica } from './musicas';

export type Playlist = {
  id: string;
  titulo: string;
  descricao: string;
  cor: string;
  icone: string;
  musicas: Musica[];
};


const audios: Record<string, AudioSource> = {
 /* 'br-1': require('../../assets/musicas/brasil/bossanova.mp3'),
  'br-2': require('../../assets/musicas/brasil/in-the-air.mp3'),
  'br-3': require('../../assets/musicas/brasil/morning-jazz.mp3'),
  'br-4': require('../../assets/musicas/brasil/jazz-bossanova.mp3'),
  'br-5': require('../../assets/musicas/brasil/soft-lounge.mp3'),
  'br-6': require('../../assets/musicas/brasil/bossanova-cafe.mp3'),
  'br-7': require('../../assets/musicas/brasil/brazilian-bossanova.mp3'),
  'br-8': require('../../assets/musicas/brasil/jazz-lounge.mp3'),
  'br-9': require('../../assets/musicas/brasil/glass-of-wine.mp3'),
  'br-10': require('../../assets/musicas/brasil/bossanova-jazz.mp3'),
  'fk-1': require('../../assets/musicas/funky grooves/groove-machine.mp3'),
  'fk-2': require('../../assets/musicas/funky grooves/positive-funk.mp3'),
  'fk-3': require('../../assets/musicas/funky grooves/podcast-funk.mp3'),
  'fk-4': require('../../assets/musicas/funky grooves/joyful-rhythm.mp3'),
  'fk-5': require('../../assets/musicas/funky grooves/crab-audio.mp3'),
  'fk-6': require('../../assets/musicas/funky grooves/funky-funky.mp3'),
  'fk-7': require('../../assets/musicas/funky grooves/funky-groove.mp3'),
  'fk-8': require('../../assets/musicas/funky grooves/leberch-groove.mp3'),
  'fk-9': require('../../assets/musicas/funky grooves/funky-funk.mp3'),
  'fk-10': require('../../assets/musicas/funky grooves/fun-funk.mp3'),*/
  'pc-1': require('../../assets/musicas/powerful percursion/percussion-trailer.mp3'),
  'pc-2': require('../../assets/musicas/powerful percursion/upbeat-drums.mp3'),
  'pc-3': require('../../assets/musicas/powerful percursion/stomp-drum.mp3'),
  'pc-4': require('../../assets/musicas/powerful percursion/dynamic-stomp-percussion.mp3'),
  'pc-5': require('../../assets/musicas/powerful percursion/fresh-urban-stomp.mp3'),
  'pc-6': require('../../assets/musicas/powerful percursion/fashion.mp3'),
  'pc-7': require('../../assets/musicas/powerful percursion/stomps-and-claps.mp3'),
  'pc-8': require('../../assets/musicas/powerful percursion/stomp-clap-percussion.mp3'),
  'pc-9': require('../../assets/musicas/powerful percursion/percussion-stomp-and-strike.mp3'),
  'pc-10': require('../../assets/musicas/powerful percursion/stomp-percussion.mp3'),
 /* 'cm-1': require('../../assets/musicas/comercial/corporate.mp3'),
  'cm-2': require('../../assets/musicas/comercial/inspiring.mp3'),
  'cm-3': require('../../assets/musicas/comercial/upbeat-happy.mp3'),
  'cm-4': require('../../assets/musicas/comercial/upbeat.mp3'),
  'cm-5': require('../../assets/musicas/comercial/starostin.mp3'),
  'cm-6': require('../../assets/musicas/comercial/omalicha.mp3'),
  'cm-7': require('../../assets/musicas/comercial/vlog-hip-hop.mp3'),
  'cm-8': require('../../assets/musicas/comercial/background.mp3'),
  'cm-9': require('../../assets/musicas/comercial/background-inspiring.mp3'),
  'cm-10': require('../../assets/musicas/comercial/poradovskyi.mp3'),*/
};


function faixa(id: string, titulo: string, artista: string, caminho: string): Musica {
  return {
    id,
    titulo,
    artista,
    pagina: `https://pixabay.com/music/${caminho}/`,
    audio: audios[id],
  };
}

export const playlists: Playlist[] = [
  /*{
    id: 'brazil',
    titulo: 'Brasil',
    descricao: 'Mix de folk brasileiro para relaxar e se sentir em casa.',
    cor: '#1f8a4c',
    icone: '♫',
    musicas: [
      faixa('br-1', 'Bossanova', 'ilyatruhanov', 'bossa-nova-bossanova-600825'),
      faixa('br-2', 'Up In The Air', 'DonnySombrero', 'samba-latin-up-in-the-air-499093'),
      faixa('br-3', 'Easy Cozy Morning Jazz Coffee Podcast', 'Denis-Pavlov-Music', 'smooth-jazz-easy-cozy-morning-jazz-coffee-podcast-192585'),
      faixa('br-4', 'Instrumental Jazz Bossa Nova Brazilian Guitar Vibes', 'Denis-Pavlov-Music', 'bossa-nova-instrumental-jazz-bossa-nova-brazilian-guitar-vibes-485111'),
      faixa('br-5', 'Soft Lounge Elevator Music', 'ikoliks_aj', 'bossa-nova-soft-lounge-elevator-music-468184'),
      faixa('br-6', 'Bossa Nova - Bossa Nova Cafe Music', 'HitsLab', 'bossa-nova-bossa-nova-bossa-nova-cafe-music-457829'),
      faixa('br-7', 'Brazilian Bossa Nova Jazz Acoustic Guitar Podcast Music', 'Denis-Pavlov-Music', 'bossa-nova-brazilian-bossa-nova-jazz-acoustic-guitar-podcast-music-201763'),
      faixa('br-8', 'Jazz Lounge Elevator Music', 'lNPLUSMUSIC', 'bossa-nova-jazz-lounge-elevator-music-331055'),
      faixa('br-9', 'Glass Of Wine', 'Monument_Music', 'smooth-jazz-glass-of-wine-143532'),
      faixa('br-10', 'Bossa Nova Jazz Piano Summer Cafe Podcast Music', 'Denis-Pavlov-Music', 'bossa-nova-bossa-nova-jazz-piano-summer-cafe-podcast-music-398166'),
    ],
  },
  {
    id: 'funky',
    titulo: 'Funky Grooves',
    descricao: 'Ritmos animados e grooves para dar energia e bom humor.',
    cor: '#d9822b',
    icone: '♬',
    musicas: [
      faixa('fk-1', 'Groove Machine', 'Diamond_Tunes', 'motown-old-school-rnb-groove-machine-210089'),
      faixa('fk-2', 'Positive Funk Groove', 'Universfield', 'funk-positive-funk-groove-268022'),
      faixa('fk-3', 'Podcast Funk Funky Music', 'lNPLUSMUSIC', 'funk-podcast-funk-funky-music-362812'),
      faixa('fk-4', 'Joyful Rhythm Walk Funk', 'LightBeatsMusic', 'funk-joyful-rhythm-walk-funk-513936'),
      faixa('fk-5', 'A Real Groove', 'Crab_Audio', 'upbeat-a-real-groove-322193'),
      faixa('fk-6', 'Funky - Funky Groove Music', 'Poradovskyi', 'funk-funky-funky-groove-music-511963'),
      faixa('fk-7', 'Funky Groove Background Music', 'Petrushkasound', 'funk-funky-groove-background-music-461961'),
      faixa('fk-8', 'Groove', 'leberch', 'upbeat-groove-443114'),
      faixa('fk-9', 'Funky Funk Beat Music', 'Sosin', 'funk-funky-funk-beat-music-501538'),
      faixa('fk-10', 'Fun Funk Music', 'Tunetank', 'bloopers-fun-funk-music-349237'),
    ],
  },*/
  {
    id: 'percussion',
    titulo: 'Powerful Percussion',
    descricao: 'Batidas, tambores e stomps de alta energia.',
    cor: '#b83232',
    icone: '♩',
    musicas: [
      faixa('pc-1', 'Percussion Trailer', 'Alec_Koff', 'percussion-percussion-trailer-490665'),
      faixa('pc-2', 'Upbeat Drums', 'MrClaps_', 'percussion-upbeat-drums-492537'),
      faixa('pc-3', 'Stomp Drum Percussion', 'EnergySound', 'beats-stomp-drum-percussion-513744'),
      faixa('pc-4', 'Dynamic Stomp Percussion Music', 'ViacheslavStarostin', 'percussion-dynamic-stomp-percussion-music-467800'),
      faixa('pc-5', 'Fresh Urban Stomp', 'Osynthw', 'upbeat-fresh-urban-stomp-345079'),
      faixa('pc-6', 'Fashion Abstract', 'MrClaps_', 'percussion-fashion-abstract-492552'),
      faixa('pc-7', 'Stomps And Claps (Percussion and Rhythm)', 'Alex_Kizenkov', 'introoutro-stomps-and-claps-percussion-and-rhythm-141190'),
      faixa('pc-8', 'Stomp Clap Percussion (Free Music)', 'MiroMaxMusic', 'percussion-stomp-clap-percussion-free-music-512505'),
      faixa('pc-9', 'Percussion (Stomp and Strike)', 'NRA-LAB', 'upbeat-percussion-stomp-and-strike-225228'),
      faixa('pc-10', 'Stomp - Percussion Stomps Claps', 'HitsLab', 'upbeat-stomp-percussion-stomps-claps-274855'),
    ],
  },
  /*{
    id: 'comercial',
    titulo: 'Comercial, tutoriais e vlogs',
    descricao: 'Músicas de fundo para comerciais, vídeos e vlogs.',
    cor: '#2f6fb3',
    icone: '♪',
    musicas: [
      faixa('cm-1', 'Corporate', 'Eliveta', 'electronic-corporate-491206'),
      faixa('cm-2', 'Inspiring Minimal', 'penguinmusic', 'upbeat-inspiring-minimal-434823'),
      faixa('cm-3', 'Upbeat Happy Corporate', 'kornevmusic', 'corporate-upbeat-happy-corporate-487426'),
      faixa('cm-4', 'Fun Life - Upbeat Commercial HipHop', 'FASSounds', 'beats-fun-life-upbeat-commercial-hiphop-112188'),
      faixa('cm-5', 'Instagram Reels Marketing Music', 'STAROSTIN', 'future-bass-instagram-reels-marketing-music-287533'),
      faixa('cm-6', 'Omalicha Nwa', 'artbybigvee', 'afrobeat-omalicha-nwa-360659'),
      faixa('cm-7', 'Vlog Hip-Hop', 'ProducesPlatinum', 'beats-vlog-hip-hop-483574'),
      faixa('cm-8', 'Background Music', 'ikoliks_aj', 'acoustic-group-background-music-320427'),
      faixa('cm-9', 'Background Inspiring Corporate', 'yourtunes', 'corporate-background-inspiring-corporate-129486'),
      faixa('cm-10', 'Instagram Reels Marketing Music', 'Poradovskyi', 'beats-instagram-reels-marketing-music-469052'),
    ],
  },*/
];

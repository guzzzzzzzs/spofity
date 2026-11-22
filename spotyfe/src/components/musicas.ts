import type { AudioSource } from 'expo-audio';
import type { ImageSourcePropType } from 'react-native';

export type Musica = {
  id: string; // único, ex.: '1'
  titulo: string;
  artista: string;
  audio?: AudioSource; // require('../../assets/musicas/x.mp3') ou link https direto
  capa?: ImageSourcePropType; // require('...') ou { uri: 'https://...' }
  spotify?: string; // link da faixa no Spotify (abre o app do Spotify)
  pagina?: string; // link de uma página (abre no navegador)
};

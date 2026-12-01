import { setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { useEffect, useState } from 'react';
import { Linking } from 'react-native';
import { musicas, type Musica } from './musicas';

// Posições das músicas que têm áudio (as únicas que tocam dentro do app)
function indicesTocaveis(lista: Musica[]) {
  const indices: number[] = [];
  lista.forEach((m, i) => {
    if (m.audio) indices.push(i);
  });
  return indices;
}

export function usePlayer() {
  const player = useAudioPlayer(null);
  const status = useAudioPlayerStatus(player);

  // "fila" é a lista (playlist) que está tocando agora
  const [fila, setFila] = useState<Musica[]>(musicas);
  const [indice, setIndice] = useState<number | null>(null);
  const [tocando, setTocando] = useState(false);
  const [aleatorio, setAleatorio] = useState(false);

  // Permite tocar com o celular no silencioso e com o app em segundo plano
  useEffect(() => {
    setAudioModeAsync({
      playsInSilentMode: true,
      shouldPlayInBackground: true,
      interruptionMode: 'doNotMix',
    }).catch(() => {});
  }, []);

  // Carrega e toca a música na posição "i" da lista
  function carregar(lista: Musica[], i: number) {
    const musica = lista[i];
    if (!musica) return;

    // Música sem áudio mas com link (Spotify ou página): abre o link
    if (!musica.audio) {
      const externo = musica.spotify ?? musica.pagina;
      if (externo) {
        Linking.openURL(externo).catch(() => console.warn('Não foi possível abrir o link.'));
        return;
      }
    }

    setFila(lista);
    setIndice(i);
    setTocando(true);

    try {
      if (!musica.audio) {
        // Música ainda sem arquivo de áudio (só visual)
        player.pause();
        return;
      }
      player.replace(musica.audio);
      player.play();
      // Controles na tela de bloqueio / notificação
      player.setActiveForLockScreen(true, {
        title: musica.titulo,
        artist: musica.artista,
      });
    } catch (erro) {
      console.warn('Não foi possível tocar a música:', erro);
    }
  }

  function proxima() {
    const tocaveis = indicesTocaveis(fila);
    if (tocaveis.length === 0) return;

    let prox: number;
    if (aleatorio && tocaveis.length > 1) {
      const outras = tocaveis.filter((i) => i !== indice);
      prox = outras[Math.floor(Math.random() * outras.length)];
    } else {
      const atualIdx = indice ?? -1;
      prox = tocaveis.find((i) => i > atualIdx) ?? tocaveis[0];
    }
    carregar(fila, prox);
  }

  function anterior() {
    if (indice === null) return;
    // Se já passou de 3s, volta ao início da música; senão, vai para a anterior
    if (status.currentTime > 3) {
      player.seekTo(0).catch(() => {});
      return;
    }
    const tocaveis = indicesTocaveis(fila);
    if (tocaveis.length === 0) return;
    const antes = tocaveis.filter((i) => i < indice);
    const prev = antes.length > 0 ? antes[antes.length - 1] : tocaveis[tocaveis.length - 1];
    carregar(fila, prev);
  }

  // Play / pause da música atual (ou começa pela primeira da fila)
  function alternar() {
    if (indice === null) {
      carregar(fila, indicesTocaveis(fila)[0] ?? 0);
      return;
    }
    if (tocando) {
      player.pause();
      setTocando(false);
    } else {
      if (fila[indice]?.audio) player.play();
      setTocando(true);
    }
  }

  // Botão verde grande de uma playlist
  function tocarLista(lista: Musica[]) {
    if (lista === fila && indice !== null) {
      alternar();
    } else {
      carregar(lista, indicesTocaveis(lista)[0] ?? 0);
    }
  }

  // Toque em uma música da lista
  function tocarMusica(lista: Musica[], i: number) {
    if (lista === fila && i === indice) alternar();
    else carregar(lista, i);
  }

  function alternarAleatorio() {
    setAleatorio(!aleatorio);
  }

  // Quando a música termina, toca a próxima automaticamente
  useEffect(() => {
    if (status.didJustFinish) proxima();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status.didJustFinish]);

  const progresso = status.duration > 0 ? Math.min(status.currentTime / status.duration, 1) : 0;

  return {
    fila,
    atual: indice !== null ? fila[indice] : null,
    tocando,
    aleatorio,
    progresso, // de 0 a 1
    tocarLista,
    tocarMusica,
    alternar,
    proxima,
    anterior,
    alternarAleatorio,
  };
}

export type PlayerState = ReturnType<typeof usePlayer>;

import React, { useEffect, useState } from 'react';
import {
  BackHandler,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import PlaylistScreen, { Capa } from '../components/PlaylistScreen';
import { playlists } from '../components/playlists';
import { usePlayer, type PlayerState } from '../components/usePlayer';

const artistas = ['Artista A', 'Artista B', 'Artista C', 'Artista D'];

function PlayerBar({ player }: { player: PlayerState }) {
  const { atual, tocando, progresso } = player;

  return (
    <View style={styles.playerBar}>
      <Capa capa={atual?.capa} tamanho={44} />
      <View style={styles.playerInfo}>
        <Text style={styles.playerTitle} numberOfLines={1}>
          {atual ? atual.titulo : 'Nenhuma música tocando'}
        </Text>
        <Text style={styles.playerArtist} numberOfLines={1}>
          {atual ? atual.artista : 'Escolha uma música para tocar'}
        </Text>
      </View>

      <Pressable onPress={player.anterior} hitSlop={10}>
        <Text style={styles.playerSecundario}>◀◀</Text>
      </Pressable>
      <Pressable onPress={player.alternar} hitSlop={10}>
        <Text style={styles.playerButton}>{tocando ? '❚❚' : '▶'}</Text>
      </Pressable>
      <Pressable onPress={player.proxima} hitSlop={10}>
        <Text style={styles.playerSecundario}>▶▶</Text>
      </Pressable>

      <View style={styles.progressoTrilho}>
        <View
          style={[styles.progressoPreenchido, { width: `${Math.round(progresso * 100)}%` }]}
        />
      </View>
    </View>
  );
}

export default function HomeScreen() {
  const player = usePlayer();
  const { width } = useWindowDimensions();


  const [filtro, setFiltro] = useState<string | null>(null);
  // Playlist aberta (null = está na Home)
  const [aberta, setAberta] = useState<string | null>(null);

  const playlistAberta = playlists.find((p) => p.id === aberta);
  const visiveis = playlists.filter((p) => filtro === null || p.id === filtro);


  const espaco = 12;
  const colunas = width >= 900 ? 4 : width >= 600 ? 3 : 2;
  const larguraCard = Math.min(220, (width - 32 - espaco * (colunas - 1)) / colunas);


  useEffect(() => {
    if (aberta === null) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      setAberta(null);
      return true;
    });
    return () => sub.remove();
  }, [aberta]);

  return (
    <View style={styles.container}>
      {playlistAberta ? (
        <PlaylistScreen
          player={player}
          titulo={playlistAberta.titulo}
          lista={playlistAberta.musicas}
          cor={playlistAberta.cor}
          icone={playlistAberta.icone}
          descricao={playlistAberta.descricao}
          
          onVoltar={() => setAberta(null)}
        />
      ) : (
        <View style={styles.home}>
          <ScrollView contentContainerStyle={styles.content}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.topBar}
            >
              <View style={styles.smile}>
                <Text style={styles.smileText}>☺</Text>
              </View>

              <Pressable
                onPress={() => setFiltro(null)}
                style={[
                  styles.chip,
                  { borderColor: '#ffffff' },
                  filtro === null && styles.chipTudoAtivo,
                ]}
              >
                <Text style={[styles.chipText, filtro === null && styles.chipTextTudoAtivo]}>
                  Tudo
                </Text>
              </Pressable>

              {playlists.map((p) => {
                const ativo = filtro === p.id;
                return (
                  <Pressable
                    key={p.id}
                    onPress={() => setFiltro(ativo ? null : p.id)}
                    style={[
                      styles.chip,
                      { borderColor: p.cor },
                      ativo && { backgroundColor: p.cor },
                    ]}
                  >
                    <Text style={styles.chipText}>{p.titulo}</Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            <Text style={styles.sectionTitle}>Playlists do Pixabay</Text>
            <View style={[styles.cards, { gap: espaco }]}>
              {visiveis.map((p) => (
                <Pressable
                  key={p.id}
                  onPress={() => setAberta(p.id)}
                  style={[styles.card, { width: larguraCard, borderColor: p.cor }]}
                >
                  <View style={[styles.cardCapa, { backgroundColor: p.cor }]}>
                    <Text style={styles.cardIcone}>{p.icone}</Text>
                  </View>
                  <Text style={styles.cardTitulo} numberOfLines={2}>
                    {p.titulo}
                  </Text>
                  <Text style={styles.cardSub}>{p.musicas.length} músicas</Text>
                </Pressable>
              ))}
            </View>
          </ScrollView>
        </View>
      )}


      <PlayerBar player={player} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  home: { flex: 1, paddingTop: 100 },
  content: { paddingHorizontal: 16, paddingBottom: 110 },


  topBar: { alignItems: 'center', paddingBottom: 16 },
  smile: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#3a3a3a',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  smileText: { color: '#ffffff', fontSize: 20 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1.5,
    backgroundColor: 'transparent',
    marginRight: 8,
  },
  chipTudoAtivo: { backgroundColor: '#ffffff' },
  chipText: { color: '#ffffff', fontSize: 14 },
  chipTextTudoAtivo: { color: '#000000' },

  sectionTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 12,
  },


  cards: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 24 },
  card: {
    backgroundColor: '#141414',
    borderWidth: 1.5,
    borderRadius: 14,
    padding: 10,
  },
  cardCapa: {
    aspectRatio: 1,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardIcone: { color: '#ffffff', fontSize: 52 },
  cardTitulo: { color: '#ffffff', fontSize: 15, fontWeight: 'bold', marginTop: 10 },
  cardSub: { color: '#aaaaaa', fontSize: 12, marginTop: 2 },

  playerBar: {
    position: 'absolute',
    left: 8,
    right: 8,
    bottom: 16,
    height: 60,
    borderRadius: 10,
    backgroundColor: '#2e2e2e',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    overflow: 'hidden',
  },
  playerInfo: { flex: 1, marginLeft: 10 },
  playerTitle: { color: '#ffffff', fontSize: 14, fontWeight: 'bold' },
  playerArtist: { color: '#aaaaaa', fontSize: 12 },
  playerSecundario: { color: '#ffffff', fontSize: 14, marginHorizontal: 8 },
  playerButton: { color: '#ffffff', fontSize: 22, marginHorizontal: 8 },
  progressoTrilho: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 2,
    backgroundColor: '#555555',
  },
  progressoPreenchido: { height: 2, backgroundColor: '#1ed760' },
});

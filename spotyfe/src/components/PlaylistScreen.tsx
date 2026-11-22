import {
    FlatList,
    Image,
    ImageSourcePropType,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import type { PlayerState } from './usePlayer';
import { Musica } from './musicas';

const VERDE = '#1ed760';

type CapaProps = { capa?: ImageSourcePropType; tamanho: number };

// Mostra a capa da música; se não tiver, mostra um ícone ♪
export function Capa({ capa, tamanho }: CapaProps) {
  if (capa) {
    return <Image source={capa} style={{ width: tamanho, height: tamanho, borderRadius: 4 }} />;
  }
  return (
    <View style={[styles.capaVazia, { width: tamanho, height: tamanho }]}>
      <Text style={styles.capaVaziaIcone}>♪</Text>
    </View>
  );
}

type Props = {
  player: PlayerState;
  titulo: string;
  lista: Musica[];
  cor: string; // cor da capa grande
  icone: string; // ícone da capa grande
  descricao?: string;
  aviso?: string; // texto pequeno embaixo da descrição
  coracao?: boolean; // mostra o ♥ verde em cada música
  onVoltar: () => void;
};

export default function PlaylistScreen({
  player,
  titulo,
  lista,
  cor,
  icone,
  descricao,
  aviso,
  coracao,
  onVoltar,
}: Props) {
  const { atual, tocando, aleatorio, fila } = player;
  const tocandoAqui = tocando && fila === lista;

  const cabecalho = (
    <View>
      <Pressable onPress={onVoltar} hitSlop={12} style={styles.voltarBotao}>
        <Text style={styles.voltar}>←</Text>
      </Pressable>

      <View style={[styles.capaGrande, { backgroundColor: cor }]}>
        <Text style={styles.capaGrandeIcone}>{icone}</Text>
      </View>

      <Text style={styles.titulo}>{titulo}</Text>
      {descricao ? <Text style={styles.descricao}>{descricao}</Text> : null}
      <Text style={styles.subtitulo}>{lista.length} músicas</Text>
      {aviso ? <Text style={styles.aviso}>{aviso}</Text> : null}

      <View style={styles.acoes}>
        <Pressable onPress={player.alternarAleatorio} hitSlop={12}>
          <Text style={[styles.acaoIcone, aleatorio && styles.verde]}>⇄</Text>
        </Pressable>
        <Pressable style={styles.botaoPlay} onPress={() => player.tocarLista(lista)}>
          <Text style={styles.botaoPlayTexto}>{tocandoAqui ? '❚❚' : '▶'}</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={lista}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={cabecalho}
        extraData={`${atual?.id}-${tocando}-${aleatorio}-${fila === lista}`}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => {
          const ativa = atual?.id === item.id;
          const abreFora = !item.audio && (item.spotify || item.pagina);
          return (
            <Pressable style={styles.linha} onPress={() => player.tocarMusica(lista, index)}>
              <Capa capa={item.capa} tamanho={48} />
              <View style={styles.linhaInfo}>
                <Text style={[styles.linhaTitulo, ativa && styles.verde]} numberOfLines={1}>
                  {item.titulo}
                </Text>
                <Text style={styles.linhaArtista} numberOfLines={1}>
                  {item.artista}
                </Text>
              </View>
              {coracao ? <Text style={styles.coracao}>♥</Text> : null}
              {abreFora ? <Text style={styles.abrirFora}>↗</Text> : null}
            </Pressable>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000', paddingTop: 56 },
  content: { paddingHorizontal: 16, paddingBottom: 110 },

  // Cabeçalho
  voltarBotao: { alignSelf: 'flex-start', marginBottom: 12 },
  voltar: { color: '#ffffff', fontSize: 26 },
  capaGrande: {
    width: 200,
    height: 200,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 20,
  },
  capaGrandeIcone: { color: '#ffffff', fontSize: 80 },
  titulo: { color: '#ffffff', fontSize: 24, fontWeight: 'bold' },
  descricao: { color: '#cccccc', fontSize: 14, marginTop: 6 },
  subtitulo: { color: '#aaaaaa', fontSize: 14, marginTop: 6 },
  aviso: { color: '#888888', fontSize: 12, marginTop: 6 },
  acoes: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
    marginBottom: 12,
  },
  acaoIcone: { color: '#bbbbbb', fontSize: 28 },
  botaoPlay: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: VERDE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoPlayTexto: { color: '#000000', fontSize: 22 },

  // Lista
  linha: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  linhaInfo: { flex: 1, marginLeft: 12 },
  linhaTitulo: { color: '#ffffff', fontSize: 16 },
  linhaArtista: { color: '#aaaaaa', fontSize: 13, marginTop: 2 },
  verde: { color: VERDE },
  coracao: { color: VERDE, fontSize: 20, marginLeft: 12 },
  abrirFora: { color: '#888888', fontSize: 18, marginLeft: 12 },

  // Capa sem imagem
  capaVazia: {
    borderRadius: 4,
    backgroundColor: '#3a3a3a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  capaVaziaIcone: { color: '#bbbbbb', fontSize: 22 },
});

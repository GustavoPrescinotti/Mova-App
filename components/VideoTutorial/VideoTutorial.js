// Importa os módulos ou valores indicados: import React, { useEffect, useMemo, useRef, useState } from 'react';
import React, { useEffect, useMemo, useRef, useState } from 'react';
// Importa os módulos ou valores indicados: import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
// Importa os módulos ou valores indicados: import { createVideoPlayer, VideoView } from 'expo-video';
import { createVideoPlayer, VideoView } from 'expo-video';

// Importa os módulos ou valores indicados: import { Text } from '../AccessibleText';
import { Text } from '../AccessibleText';
// Importa os módulos ou valores indicados: import { API_URL } from '../../services/api';
import { API_URL } from '../../services/api';
// Importa os módulos ou valores indicados: import { getSession } from '../../services/usuario/usuarioStorage';
import { getSession } from '../../services/usuario/usuarioStorage';

// Define uma função para agrupar este comportamento: function Player({ source }) {
function Player({ source }) {
    // Este player pertence somente a esta VideoView. A criação direta permite
    // controlar o instante da liberação no Android.
    // Declara ou atualiza os dados usados por este trecho: const [player] = useState(() => {
    const [player] = useState(() => {
        // Declara ou atualiza os dados usados por este trecho: const instancia = createVideoPlayer(source);
        const instancia = createVideoPlayer(source);
        // Atribui o valor calculado a partir desta expressão: instancia.loop = false;
        instancia.loop = false;
        // Atribui o valor calculado a partir desta expressão: instancia.staysActiveInBackground = false;
        instancia.staysActiveInBackground = false;
        // Devolve o resultado desta função: return instancia;
        return instancia;
    // Fecha a estrutura aberta nas linhas anteriores.
    });
    // Declara ou atualiza os dados usados por este trecho: const liberacaoPendente = useRef(null);
    const liberacaoPendente = useRef(null);

    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // O modo de desenvolvimento pode reexecutar efeitos sem desmontar a
        // view. Nesse caso, cancela a liberação que deixou de ser necessária.
        // Controla este caminho condicional: if (liberacaoPendente.current) {
        if (liberacaoPendente.current) {
            // Continua a instrução iniciada nas linhas anteriores: clearTimeout(liberacaoPendente.current);
            clearTimeout(liberacaoPendente.current);
            // Atribui o valor calculado a partir desta expressão: liberacaoPendente.current = null;
            liberacaoPendente.current = null;
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Devolve o resultado desta função: return () => {
        return () => {
            // Pausa agora, mas espera a view nativa se desconectar antes de
            // liberar o objeto compartilhado. Isso evita entregar ao Android
            // um player que o Expo já marcou como liberado.
            // Organiza o tratamento de erros neste trecho: try {
            try {
                // Continua a instrução iniciada nas linhas anteriores: player.pause();
                player.pause();
            // Continua a instrução iniciada nas linhas anteriores: } catch {
            } catch {
                // O player pode já ter sido encerrado pelo sistema operacional.
            // Fecha a estrutura aberta nas linhas anteriores.
            }

            // Declara ou atualiza os dados usados por este trecho: const temporizador = setTimeout(() => {
            const temporizador = setTimeout(() => {
                // Controla este caminho condicional: if (liberacaoPendente.current !== temporizador) return;
                if (liberacaoPendente.current !== temporizador) return;
                // Atribui o valor calculado a partir desta expressão: liberacaoPendente.current = null;
                liberacaoPendente.current = null;
                // Organiza o tratamento de erros neste trecho: try {
                try {
                    // Continua a instrução iniciada nas linhas anteriores: player.release();
                    player.release();
                // Continua a instrução iniciada nas linhas anteriores: } catch {
                } catch {
                    // A liberação é idempotente para a tela: não reutilizamos o player.
                // Fecha a estrutura aberta nas linhas anteriores.
                }
            // Continua a instrução iniciada nas linhas anteriores: }, 500);
            }, 500);
            // Atribui o valor calculado a partir desta expressão: liberacaoPendente.current = temporizador;
            liberacaoPendente.current = temporizador;
        // Fecha a estrutura aberta nas linhas anteriores.
        };
    // Continua a instrução iniciada nas linhas anteriores: }, [player]);
    }, [player]);

    // Devolve o resultado desta função: return (
    return (
        // Insere este elemento na interface: <VideoView
        <VideoView
            accessibilityLabel="Vídeo demonstrativo do exercício"
            contentFit="contain"
            fullscreenOptions={{ enable: true }}
            nativeControls
            player={player}
            playsInline
            style={styles.video}
        />
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export default function VideoTutorial({ caminho, uriLocal }) {
export default function VideoTutorial({ caminho, uriLocal }) {
    // Declara ou atualiza os dados usados por este trecho: const fonteLocal = useMemo(() => (
    const fonteLocal = useMemo(() => (
        // Continua a instrução iniciada nas linhas anteriores: uriLocal ? { uri: uriLocal, contentType: 'progressive' } : null
        uriLocal ? { uri: uriLocal, contentType: 'progressive' } : null
    // Continua a instrução iniciada nas linhas anteriores: ), [uriLocal]);
    ), [uriLocal]);
    // Declara ou atualiza os dados usados por este trecho: const [fonteRemota, setFonteRemota] = useState(null);
    const [fonteRemota, setFonteRemota] = useState(null);
    // Declara ou atualiza os dados usados por este trecho: const [erro, setErro] = useState('');
    const [erro, setErro] = useState('');

    // Continua a instrução iniciada nas linhas anteriores: useEffect(() => {
    useEffect(() => {
        // Declara ou atualiza os dados usados por este trecho: let ativo = true;
        let ativo = true;

        // Controla este caminho condicional: if (uriLocal) {
        if (uriLocal) {
            // Devolve o resultado desta função: return () => { ativo = false; };
            return () => { ativo = false; };
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Controla este caminho condicional: if (!caminho || !API_URL) {
        if (!caminho || !API_URL) {
            // Devolve o resultado desta função: return () => { ativo = false; };
            return () => { ativo = false; };
        // Fecha a estrutura aberta nas linhas anteriores.
        }

        // Continua a instrução iniciada nas linhas anteriores: getSession()
        getSession()
            // Continua a instrução iniciada nas linhas anteriores: .then((sessao) => {
            .then((sessao) => {
                // Controla este caminho condicional: if (!ativo || !sessao?.accessToken) return;
                if (!ativo || !sessao?.accessToken) return;
                // Continua a instrução iniciada nas linhas anteriores: setFonteRemota({
                setFonteRemota({
                    // Continua a instrução iniciada nas linhas anteriores: uri: `${API_URL}${caminho}`,
                    uri: `${API_URL}${caminho}`,
                    // Continua a instrução iniciada nas linhas anteriores: contentType: 'progressive',
                    contentType: 'progressive',
                    // Continua a instrução iniciada nas linhas anteriores: headers: {
                    headers: {
                        // Continua a instrução iniciada nas linhas anteriores: Authorization: `Bearer ${sessao.accessToken}`,
                        Authorization: `Bearer ${sessao.accessToken}`,
                    // Fecha a estrutura aberta nas linhas anteriores.
                    },
                // Fecha a estrutura aberta nas linhas anteriores.
                });
                // Continua a instrução iniciada nas linhas anteriores: setErro('');
                setErro('');
            // Fecha a estrutura aberta nas linhas anteriores.
            })
            // Continua a instrução iniciada nas linhas anteriores: .catch(() => {
            .catch(() => {
                // Controla este caminho condicional: if (ativo) setErro('Não foi possível preparar o vídeo demonstrativo.');
                if (ativo) setErro('Não foi possível preparar o vídeo demonstrativo.');
            // Fecha a estrutura aberta nas linhas anteriores.
            });

        // Devolve o resultado desta função: return () => { ativo = false; };
        return () => { ativo = false; };
    // Continua a instrução iniciada nas linhas anteriores: }, [caminho, uriLocal]);
    }, [caminho, uriLocal]);

    // Declara ou atualiza os dados usados por este trecho: const fonte = fonteLocal || fonteRemota;
    const fonte = fonteLocal || fonteRemota;

    {/* Controla este caminho condicional: if (erro) return <Text style={styles.erro}>{erro}</Text>; */}
    if (erro) return <Text style={styles.erro}>{erro}</Text>;
    // Controla este caminho condicional: if (!fonte) {
    if (!fonte) {
        // Devolve o resultado desta função: return (
        return (
            <View style={styles.carregando}>
                <ActivityIndicator color="#146BE8" />
                <Text style={styles.carregandoTexto}>Preparando vídeo...</Text>
            </View>
        // Fecha a estrutura aberta nas linhas anteriores.
        );
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Devolve o resultado desta função: return <Player key={`${fonte.uri}-${uriLocal ? 'local' : 'remoto'}`} source={fonte} />;
    return <Player key={`${fonte.uri}-${uriLocal ? 'local' : 'remoto'}`} source={fonte} />;
// Fecha a estrutura aberta nas linhas anteriores.
}

// Declara ou atualiza os dados usados por este trecho: const styles = StyleSheet.create({
const styles = StyleSheet.create({
    // Continua a instrução iniciada nas linhas anteriores: video: { aspectRatio: 16 / 9, backgroundColor: '#071426', borderRadius: 12, width: '100%' },
    video: { aspectRatio: 16 / 9, backgroundColor: '#071426', borderRadius: 12, width: '100%' },
    // Continua a instrução iniciada nas linhas anteriores: carregando: { alignItems: 'center', aspectRatio: 16 / 9, backgroundColor: '#EEF5FD', borderRadius: 12, justify
    carregando: { alignItems: 'center', aspectRatio: 16 / 9, backgroundColor: '#EEF5FD', borderRadius: 12, justifyContent: 'center' },
    // Continua a instrução iniciada nas linhas anteriores: carregandoTexto: { color: '#52637C', fontSize: 13, marginTop: 8 },
    carregandoTexto: { color: '#52637C', fontSize: 13, marginTop: 8 },
    // Continua a instrução iniciada nas linhas anteriores: erro: { color: '#B42318', fontSize: 13, marginTop: 8 },
    erro: { color: '#B42318', fontSize: 13, marginTop: 8 },
// Fecha a estrutura aberta nas linhas anteriores.
});

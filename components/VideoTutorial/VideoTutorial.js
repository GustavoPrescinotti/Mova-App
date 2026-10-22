import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { VideoView, useVideoPlayer } from 'expo-video';

import { Text } from '../AccessibleText';
import { API_URL } from '../../services/api';
import { getDeviceMetadata, getSession } from '../../services/usuario/usuarioStorage';

function Player({ source }) {
    const player = useVideoPlayer(source, (instancia) => {
        instancia.loop = false;
        instancia.staysActiveInBackground = false;
    });

    return (
        <VideoView
            accessibilityLabel="Vídeo demonstrativo do exercício"
            contentFit="contain"
            fullscreenOptions={{ enable: true }}
            nativeControls
            player={player}
            playsInline
            style={styles.video}
        />
    );
}

export default function VideoTutorial({ caminho, uriLocal }) {
    const fonteLocal = useMemo(() => (
        uriLocal ? { uri: uriLocal, contentType: 'progressive' } : null
    ), [uriLocal]);
    const [fonteRemota, setFonteRemota] = useState(null);
    const [erro, setErro] = useState('');

    useEffect(() => {
        let ativo = true;

        if (uriLocal) {
            return () => { ativo = false; };
        }

        if (!caminho || !API_URL) {
            return () => { ativo = false; };
        }

        Promise.all([getSession(), getDeviceMetadata()])
            .then(([sessao, dispositivo]) => {
                if (!ativo || !sessao?.accessToken) return;
                setFonteRemota({
                    uri: `${API_URL}${caminho}`,
                    contentType: 'progressive',
                    headers: {
                        Authorization: `Bearer ${sessao.accessToken}`,
                        'X-Device-Id': dispositivo.deviceId,
                        ...(sessao.sessionId ? { 'X-Session-Id': String(sessao.sessionId) } : {}),
                    },
                });
                setErro('');
            })
            .catch(() => {
                if (ativo) setErro('Não foi possível preparar o vídeo demonstrativo.');
            });

        return () => { ativo = false; };
    }, [caminho, uriLocal]);

    const fonte = fonteLocal || fonteRemota;

    if (erro) return <Text style={styles.erro}>{erro}</Text>;
    if (!fonte) {
        return (
            <View style={styles.carregando}>
                <ActivityIndicator color="#146BE8" />
                <Text style={styles.carregandoTexto}>Preparando vídeo...</Text>
            </View>
        );
    }

    return <Player key={`${fonte.uri}-${uriLocal ? 'local' : 'remoto'}`} source={fonte} />;
}

const styles = StyleSheet.create({
    video: { aspectRatio: 16 / 9, backgroundColor: '#071426', borderRadius: 12, width: '100%' },
    carregando: { alignItems: 'center', aspectRatio: 16 / 9, backgroundColor: '#EEF5FD', borderRadius: 12, justifyContent: 'center' },
    carregandoTexto: { color: '#52637C', fontSize: 13, marginTop: 8 },
    erro: { color: '#B42318', fontSize: 13, marginTop: 8 },
});

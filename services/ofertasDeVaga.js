import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { minhaFila } from './sprintMobile';
import { mostrarAvisoVaga } from './localNotifications';
import { getSession } from './usuario/usuarioStorage';

let sincronizando = false;

// A oferta permanece no banco até ser aceita ou expirar. O aparelho mostra
// cada oferta nova uma vez, inclusive quando o app volta ao primeiro plano.
export async function sincronizarOfertasDeVaga() {
    if (Platform.OS === 'web') return [];
    if (sincronizando) return [];
    const sessao = await getSession();
    if (!sessao?.accessToken || Number(sessao.user?.profileType) !== 0) return [];
    sincronizando = true;
    try {
        const resposta = await minhaFila();
        const sessaoAtual = await getSession();
        if (sessaoAtual?.accessToken !== sessao.accessToken) return [];
        const ofertas = (resposta.vinculos || []).filter((item) => item.oferta);
        const chave = `@mova:ofertas-vistas:${sessao.user.id}`;
        const vistas = new Set(JSON.parse(await AsyncStorage.getItem(chave) || '[]'));
        for (const item of ofertas) {
            const identificador = `${item.id_vinculo}:${item.oferta.data}:${item.oferta.hora}:${item.oferta.expira_em}`;
            if (vistas.has(identificador)) continue;
            try {
                const aviso = await mostrarAvisoVaga(item.oferta, item.fisioterapeuta, item.id_vinculo);
                if (aviso) vistas.add(identificador);
            } catch (erro) {
                console.warn('[Lista de espera] Falha no aviso local:', erro.message);
            }
        }
        await AsyncStorage.setItem(chave, JSON.stringify([...vistas].slice(-100)));
        return ofertas;
    } finally {
        sincronizando = false;
    }
}

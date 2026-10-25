import { authenticatedRequest, jsonBody } from './authenticatedApi';
import { Directory, File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { API_URL } from './api';
import { getSession } from './usuario/usuarioStorage';

export const meusExercicios = () => authenticatedRequest('/mobile/me/exercicios');
export const meuPlano = () => authenticatedRequest('/mobile/me/plano');
export const meuHistoricoPlano = () => authenticatedRequest('/mobile/me/plano/historico');
export const meuDiario = () => authenticatedRequest('/mobile/me/diario');
export const registrarMeuDiario = (texto, dor) => authenticatedRequest(
    '/mobile/me/diario', { method: 'POST', body: jsonBody({ texto, dor }) },
);
export const diarioPaciente = (id) => authenticatedRequest(`/mobile/pacientes/${id}/diario`);
export const registrarObservacaoPaciente = (id, texto, dor) => authenticatedRequest(
    `/mobile/pacientes/${id}/diario`, { method: 'POST', body: jsonBody({ texto, dor }) },
);
export const anexarDocumentoProntuario = (id, registroId, documento) => {
    const formData = new FormData();
    const nome = documento.name || 'documento';
    const tipo = documento.mimeType || 'application/octet-stream';

    if (typeof File !== 'undefined' && documento.file instanceof File) {
        formData.append('arquivo', documento.file, nome);
    } else {
        formData.append('arquivo', {
            uri: documento.uri,
            name: nome,
            type: tipo,
        });
    }

    return authenticatedRequest(
        `/mobile/pacientes/${id}/diario/${registroId}/anexos`,
        { method: 'POST', body: formData },
    );
};
export async function abrirDocumentoProntuario(pacienteId, registroId, documento) {
    // O navegador externo não recebe o token do app. Por isso, baixamos pela
    // rota autenticada e entregamos somente a cópia temporária ao visualizador.
    const sessao = await getSession();
    if (!sessao?.accessToken) throw new Error('Entre novamente para abrir o documento.');
    if (!(await Sharing.isAvailableAsync())) {
        throw new Error('O visualizador de documentos não está disponível neste aparelho.');
    }
    const pasta = new Directory(Paths.cache, 'mova-prontuario');
    if (!pasta.exists) pasta.create({ idempotent: true, intermediates: true });
    const nome = (documento.nome || 'documento').replace(/[^a-zA-Z0-9._-]/g, '_');
    const destino = new File(pasta, `${registroId}-${documento.id}-${nome}`);
    const arquivo = await File.downloadFileAsync(
        `${API_URL}/mobile/pacientes/${pacienteId}/diario/${registroId}/anexos/${encodeURIComponent(documento.id)}`,
        destino,
        { idempotent: true, headers: { Authorization: `Bearer ${sessao.accessToken}` } },
    );
    await Sharing.shareAsync(arquivo.uri, {
        mimeType: documento.mime || 'application/octet-stream',
        dialogTitle: `Abrir ${documento.nome || 'documento'}`,
    });
}

export const minhaAlta = () => authenticatedRequest('/mobile/me/alta');
export const altaPaciente = (id) => authenticatedRequest(`/mobile/pacientes/${id}/alta`);
export const registrarAltaPaciente = (id, resumo_clinico, orientacoes) => authenticatedRequest(
    `/mobile/pacientes/${id}/alta`, { method: 'POST', body: jsonBody({ resumo_clinico, orientacoes }) },
);
export const iniciarAvaliacao = (id, notas) => authenticatedRequest(
    `/mobile/me/exercicios/${id}/avaliacoes`, { method: 'POST', body: jsonBody(notas) },
);
export const finalizarAvaliacao = (id, notas) => authenticatedRequest(
    `/mobile/me/avaliacoes/${id}/finalizar`, { method: 'PUT', body: jsonBody(notas) },
);
export const enviarVideoAvaliacao = (id, uri) => {
    const video = new File(uri);
    if (!video.exists || video.size === 0) {
        throw new Error('O vídeo gravado não está disponível. Refaça a execução pela câmera.');
    }
    const formData = new FormData();
    formData.append('video', video);
    return authenticatedRequest(
        `/mobile/me/avaliacoes/${id}/video`,
        { method: 'POST', body: formData, timeoutMs: 180000 },
    );
};
export const planoPaciente = (id) => authenticatedRequest(`/mobile/pacientes/${id}/plano`);
export const modelosPlano = () => authenticatedRequest('/planos/modelos');
export const detalhesModeloPlano = (id) => authenticatedRequest(`/planos/modelos/${id}`);
export const concluirPlanoPaciente = (id) => authenticatedRequest(
    `/planos/pacientes/${id}/concluir`, { method: 'POST' },
);
export const salvarPlanoPaciente = (id, exercicios, idPlano = null, manutencao = false) => authenticatedRequest(
    manutencao ? `/planos/pacientes/${id}/manutencao` : `/mobile/pacientes/${id}/plano`,
    { method: manutencao ? 'POST' : 'PUT', body: jsonBody({ exercicios, id_plano: idPlano }) },
);
export const minhasConsultas = () => authenticatedRequest('/mobile/me/consultas');
export const confirmarConsulta = (id) => authenticatedRequest(
    `/mobile/me/consultas/${id}/confirmar`, { method: 'POST' },
);
export const cancelarConsulta = (id) => authenticatedRequest(
    `/mobile/me/consultas/${id}/cancelar`, { method: 'PUT' },
);
export const reagendarConsulta = (id, data, hora) => authenticatedRequest(
    `/mobile/me/consultas/${id}/reagendar`, { method: 'PUT', body: jsonBody({ data, hora }) },
);
export const minhaFila = () => authenticatedRequest('/mobile/me/fila');
export const entrarNaFila = (id_vinculo) => authenticatedRequest(
    '/mobile/me/fila', { method: 'POST', body: jsonBody({ id_vinculo }) },
);
export const sairDaFila = (id_vinculo) => authenticatedRequest(
    '/mobile/me/fila', { method: 'DELETE', body: jsonBody({ id_vinculo }) },
);
export const aceitarVaga = (id_vinculo) => authenticatedRequest(
    `/mobile/me/fila/${id_vinculo}/aceitar`, { method: 'POST' },
);

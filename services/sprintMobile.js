// Importa os módulos ou valores indicados: import { authenticatedRequest, jsonBody } from './authenticatedApi';
import { authenticatedRequest, jsonBody } from './authenticatedApi';
// Importa os módulos ou valores indicados: import { Directory, File, Paths } from 'expo-file-system';
import { Directory, File, Paths } from 'expo-file-system';
// Importa os módulos ou valores indicados: import * as Sharing from 'expo-sharing';
import * as Sharing from 'expo-sharing';
// Importa os módulos ou valores indicados: import { API_URL } from './api';
import { API_URL } from './api';
// Importa os módulos ou valores indicados: import { getSession } from './usuario/usuarioStorage';
import { getSession } from './usuario/usuarioStorage';

// Exporta a declaração ou valor indicado para uso em outros módulos: export const meusExercicios = () => authenticatedRequest('/mobile/me/exercicios');
export const meusExercicios = () => authenticatedRequest('/mobile/me/exercicios');
// Exporta a declaração ou valor indicado para uso em outros módulos: export const meuPlano = () => authenticatedRequest('/mobile/me/plano');
export const meuPlano = () => authenticatedRequest('/mobile/me/plano');
// Exporta a declaração ou valor indicado para uso em outros módulos: export const meuHistoricoPlano = () => authenticatedRequest('/mobile/me/plano/historico');
export const meuHistoricoPlano = () => authenticatedRequest('/mobile/me/plano/historico');
// Exporta a declaração ou valor indicado para uso em outros módulos: export const meuDiario = () => authenticatedRequest('/mobile/me/diario');
export const meuDiario = () => authenticatedRequest('/mobile/me/diario');
// Exporta a declaração ou valor indicado para uso em outros módulos: export const registrarMeuDiario = (texto, dor) => authenticatedRequest(
export const registrarMeuDiario = (texto, dor) => authenticatedRequest(
    // Continua a instrução iniciada nas linhas anteriores: '/mobile/me/diario', { method: 'POST', body: jsonBody({ texto, dor }) },
    '/mobile/me/diario', { method: 'POST', body: jsonBody({ texto, dor }) },
// Fecha a estrutura aberta nas linhas anteriores.
);
// Exporta a declaração ou valor indicado para uso em outros módulos: export const diarioPaciente = (id) => authenticatedRequest(`/mobile/pacientes/${id}/diario`);
export const diarioPaciente = (id) => authenticatedRequest(`/mobile/pacientes/${id}/diario`);
// Exporta a declaração ou valor indicado para uso em outros módulos: export const registrarObservacaoPaciente = (id, texto, dor) => authenticatedRequest(
export const registrarObservacaoPaciente = (id, texto, dor) => authenticatedRequest(
    // Continua a instrução iniciada nas linhas anteriores: `/mobile/pacientes/${id}/diario`, { method: 'POST', body: jsonBody({ texto, dor }) },
    `/mobile/pacientes/${id}/diario`, { method: 'POST', body: jsonBody({ texto, dor }) },
// Fecha a estrutura aberta nas linhas anteriores.
);
// Exporta a declaração ou valor indicado para uso em outros módulos: export const anexarDocumentoProntuario = (id, registroId, documento) => {
export const anexarDocumentoProntuario = (id, registroId, documento) => {
    // Declara ou atualiza os dados usados por este trecho: const formData = new FormData();
    const formData = new FormData();
    // Declara ou atualiza os dados usados por este trecho: const nome = documento.name || 'documento';
    const nome = documento.name || 'documento';
    // Declara ou atualiza os dados usados por este trecho: const tipo = documento.mimeType || 'application/octet-stream';
    const tipo = documento.mimeType || 'application/octet-stream';

    // Controla este caminho condicional: if (typeof File !== 'undefined' && documento.file instanceof File) {
    if (typeof File !== 'undefined' && documento.file instanceof File) {
        // Continua a instrução iniciada nas linhas anteriores: formData.append('arquivo', documento.file, nome);
        formData.append('arquivo', documento.file, nome);
    // Continua a instrução iniciada nas linhas anteriores: } else {
    } else {
        // Continua a instrução iniciada nas linhas anteriores: formData.append('arquivo', {
        formData.append('arquivo', {
            // Continua a instrução iniciada nas linhas anteriores: uri: documento.uri,
            uri: documento.uri,
            // Continua a instrução iniciada nas linhas anteriores: name: nome,
            name: nome,
            // Continua a instrução iniciada nas linhas anteriores: type: tipo,
            type: tipo,
        // Fecha a estrutura aberta nas linhas anteriores.
        });
    // Fecha a estrutura aberta nas linhas anteriores.
    }

    // Devolve o resultado desta função: return authenticatedRequest(
    return authenticatedRequest(
        // Continua a instrução iniciada nas linhas anteriores: `/mobile/pacientes/${id}/diario/${registroId}/anexos`,
        `/mobile/pacientes/${id}/diario/${registroId}/anexos`,
        // Abre ou continua uma estrutura de dados ou chamada: { method: 'POST', body: formData },
        { method: 'POST', body: formData },
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
};
// Exporta a declaração ou valor indicado para uso em outros módulos: export async function abrirDocumentoProntuario(pacienteId, registroId, documento) {
export async function abrirDocumentoProntuario(pacienteId, registroId, documento) {
    // O navegador externo não recebe o token do app. Por isso, baixamos pela
    // rota autenticada e entregamos somente a cópia temporária ao visualizador.
    // Declara ou atualiza os dados usados por este trecho: const sessao = await getSession();
    const sessao = await getSession();
    // Controla este caminho condicional: if (!sessao?.accessToken) throw new Error('Entre novamente para abrir o documento.');
    if (!sessao?.accessToken) throw new Error('Entre novamente para abrir o documento.');
    // Controla este caminho condicional: if (!(await Sharing.isAvailableAsync())) {
    if (!(await Sharing.isAvailableAsync())) {
        // Sinaliza uma falha lançando este erro: throw new Error('O visualizador de documentos não está disponível neste aparelho.');
        throw new Error('O visualizador de documentos não está disponível neste aparelho.');
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Declara ou atualiza os dados usados por este trecho: const pasta = new Directory(Paths.cache, 'mova-prontuario');
    const pasta = new Directory(Paths.cache, 'mova-prontuario');
    // Controla este caminho condicional: if (!pasta.exists) pasta.create({ idempotent: true, intermediates: true });
    if (!pasta.exists) pasta.create({ idempotent: true, intermediates: true });
    // Declara ou atualiza os dados usados por este trecho: const nome = (documento.nome || 'documento').replace(/[^a-zA-Z0-9._-]/g, '_');
    const nome = (documento.nome || 'documento').replace(/[^a-zA-Z0-9._-]/g, '_');
    // Declara ou atualiza os dados usados por este trecho: const destino = new File(pasta, `${registroId}-${documento.id}-${nome}`);
    const destino = new File(pasta, `${registroId}-${documento.id}-${nome}`);
    // Declara ou atualiza os dados usados por este trecho: const arquivo = await File.downloadFileAsync(
    const arquivo = await File.downloadFileAsync(
        // Continua a instrução iniciada nas linhas anteriores: `${API_URL}/mobile/pacientes/${pacienteId}/diario/${registroId}/anexos/${encodeURIComponent(documento.id)}`,
        `${API_URL}/mobile/pacientes/${pacienteId}/diario/${registroId}/anexos/${encodeURIComponent(documento.id)}`,
        // Continua a instrução iniciada nas linhas anteriores: destino,
        destino,
        // Abre ou continua uma estrutura de dados ou chamada: { idempotent: true, headers: { Authorization: `Bearer ${sessao.accessToken}` } },
        { idempotent: true, headers: { Authorization: `Bearer ${sessao.accessToken}` } },
    // Fecha a estrutura aberta nas linhas anteriores.
    );
    // Aguarda a conclusão da operação assíncrona: await Sharing.shareAsync(arquivo.uri, {
    await Sharing.shareAsync(arquivo.uri, {
        // Continua a instrução iniciada nas linhas anteriores: mimeType: documento.mime || 'application/octet-stream',
        mimeType: documento.mime || 'application/octet-stream',
        // Continua a instrução iniciada nas linhas anteriores: dialogTitle: `Abrir ${documento.nome || 'documento'}`,
        dialogTitle: `Abrir ${documento.nome || 'documento'}`,
    // Fecha a estrutura aberta nas linhas anteriores.
    });
// Fecha a estrutura aberta nas linhas anteriores.
}

// Exporta a declaração ou valor indicado para uso em outros módulos: export const minhaAlta = () => authenticatedRequest('/mobile/me/alta');
export const minhaAlta = () => authenticatedRequest('/mobile/me/alta');
// Exporta a declaração ou valor indicado para uso em outros módulos: export const altaPaciente = (id) => authenticatedRequest(`/mobile/pacientes/${id}/alta`);
export const altaPaciente = (id) => authenticatedRequest(`/mobile/pacientes/${id}/alta`);
// Exporta a declaração ou valor indicado para uso em outros módulos: export const registrarAltaPaciente = (id, resumo_clinico, orientacoes) => authenticatedRequest(
export const registrarAltaPaciente = (id, resumo_clinico, orientacoes) => authenticatedRequest(
    // Continua a instrução iniciada nas linhas anteriores: `/mobile/pacientes/${id}/alta`, { method: 'POST', body: jsonBody({ resumo_clinico, orientacoes }) },
    `/mobile/pacientes/${id}/alta`, { method: 'POST', body: jsonBody({ resumo_clinico, orientacoes }) },
// Fecha a estrutura aberta nas linhas anteriores.
);
// Exporta a declaração ou valor indicado para uso em outros módulos: export const iniciarAvaliacao = (id, notas) => authenticatedRequest(
export const iniciarAvaliacao = (id, notas) => authenticatedRequest(
    // Continua a instrução iniciada nas linhas anteriores: `/mobile/me/exercicios/${id}/avaliacoes`, { method: 'POST', body: jsonBody(notas) },
    `/mobile/me/exercicios/${id}/avaliacoes`, { method: 'POST', body: jsonBody(notas) },
// Fecha a estrutura aberta nas linhas anteriores.
);
// Exporta a declaração ou valor indicado para uso em outros módulos: export const finalizarAvaliacao = (id, notas) => authenticatedRequest(
export const finalizarAvaliacao = (id, notas) => authenticatedRequest(
    // Continua a instrução iniciada nas linhas anteriores: `/mobile/me/avaliacoes/${id}/finalizar`, { method: 'PUT', body: jsonBody(notas) },
    `/mobile/me/avaliacoes/${id}/finalizar`, { method: 'PUT', body: jsonBody(notas) },
// Fecha a estrutura aberta nas linhas anteriores.
);
// Exporta a declaração ou valor indicado para uso em outros módulos: export const enviarVideoAvaliacao = (id, uri) => {
export const enviarVideoAvaliacao = (id, uri) => {
    // Declara ou atualiza os dados usados por este trecho: const video = new File(uri);
    const video = new File(uri);
    // Controla este caminho condicional: if (!video.exists || video.size === 0) {
    if (!video.exists || video.size === 0) {
        // Sinaliza uma falha lançando este erro: throw new Error('O vídeo gravado não está disponível. Refaça a execução pela câmera.');
        throw new Error('O vídeo gravado não está disponível. Refaça a execução pela câmera.');
    // Fecha a estrutura aberta nas linhas anteriores.
    }
    // Declara ou atualiza os dados usados por este trecho: const formData = new FormData();
    const formData = new FormData();
    // Continua a instrução iniciada nas linhas anteriores: formData.append('video', video);
    formData.append('video', video);
    // Devolve o resultado desta função: return authenticatedRequest(
    return authenticatedRequest(
        // Continua a instrução iniciada nas linhas anteriores: `/mobile/me/avaliacoes/${id}/video`,
        `/mobile/me/avaliacoes/${id}/video`,
        // Abre ou continua uma estrutura de dados ou chamada: { method: 'POST', body: formData, timeoutMs: 180000 },
        { method: 'POST', body: formData, timeoutMs: 180000 },
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
};
// Exporta a declaração ou valor indicado para uso em outros módulos: export const planoPaciente = (id) => authenticatedRequest(`/mobile/pacientes/${id}/plano`);
export const planoPaciente = (id) => authenticatedRequest(`/mobile/pacientes/${id}/plano`);
// Exporta a declaração ou valor indicado para uso em outros módulos: export const modelosPlano = () => authenticatedRequest('/planos/modelos');
export const modelosPlano = () => authenticatedRequest('/planos/modelos');
// Exporta a declaração ou valor indicado para uso em outros módulos: export const detalhesModeloPlano = (id) => authenticatedRequest(`/planos/modelos/${id}`);
export const detalhesModeloPlano = (id) => authenticatedRequest(`/planos/modelos/${id}`);
// Exporta a declaração ou valor indicado para uso em outros módulos: export const concluirPlanoPaciente = (id) => authenticatedRequest(
export const concluirPlanoPaciente = (id) => authenticatedRequest(
    // Continua a instrução iniciada nas linhas anteriores: `/planos/pacientes/${id}/concluir`, { method: 'POST' },
    `/planos/pacientes/${id}/concluir`, { method: 'POST' },
// Fecha a estrutura aberta nas linhas anteriores.
);
// Exporta a declaração ou valor indicado para uso em outros módulos: export const salvarPlanoPaciente = (id, exercicios, idPlano = null, manutencao = false) => auth
export const salvarPlanoPaciente = (id, exercicios, idPlano = null, manutencao = false) => authenticatedRequest(
    // Continua a instrução iniciada nas linhas anteriores: manutencao ? `/planos/pacientes/${id}/manutencao` : `/mobile/pacientes/${id}/plano`,
    manutencao ? `/planos/pacientes/${id}/manutencao` : `/mobile/pacientes/${id}/plano`,
    // Abre ou continua uma estrutura de dados ou chamada: { method: manutencao ? 'POST' : 'PUT', body: jsonBody({ exercicios, id_plano: idPlano }) },
    { method: manutencao ? 'POST' : 'PUT', body: jsonBody({ exercicios, id_plano: idPlano }) },
// Fecha a estrutura aberta nas linhas anteriores.
);
// Exporta a declaração ou valor indicado para uso em outros módulos: export const minhasConsultas = () => authenticatedRequest('/mobile/me/consultas');
export const minhasConsultas = () => authenticatedRequest('/mobile/me/consultas');
// Exporta a declaração ou valor indicado para uso em outros módulos: export const confirmarConsulta = (id) => authenticatedRequest(
export const confirmarConsulta = (id) => authenticatedRequest(
    // Continua a instrução iniciada nas linhas anteriores: `/mobile/me/consultas/${id}/confirmar`, { method: 'POST' },
    `/mobile/me/consultas/${id}/confirmar`, { method: 'POST' },
// Fecha a estrutura aberta nas linhas anteriores.
);
// Exporta a declaração ou valor indicado para uso em outros módulos: export const cancelarConsulta = (id) => authenticatedRequest(
export const cancelarConsulta = (id) => authenticatedRequest(
    // Continua a instrução iniciada nas linhas anteriores: `/mobile/me/consultas/${id}/cancelar`, { method: 'PUT' },
    `/mobile/me/consultas/${id}/cancelar`, { method: 'PUT' },
// Fecha a estrutura aberta nas linhas anteriores.
);
// Exporta a declaração ou valor indicado para uso em outros módulos: export const reagendarConsulta = (id, data, hora) => authenticatedRequest(
export const reagendarConsulta = (id, data, hora) => authenticatedRequest(
    // Continua a instrução iniciada nas linhas anteriores: `/mobile/me/consultas/${id}/reagendar`, { method: 'PUT', body: jsonBody({ data, hora }) },
    `/mobile/me/consultas/${id}/reagendar`, { method: 'PUT', body: jsonBody({ data, hora }) },
// Fecha a estrutura aberta nas linhas anteriores.
);
// Exporta a declaração ou valor indicado para uso em outros módulos: export const minhaFila = () => authenticatedRequest('/mobile/me/fila');
export const minhaFila = () => authenticatedRequest('/mobile/me/fila');
// Exporta a declaração ou valor indicado para uso em outros módulos: export const entrarNaFila = (id_vinculo) => authenticatedRequest(
export const entrarNaFila = (id_vinculo) => authenticatedRequest(
    // Continua a instrução iniciada nas linhas anteriores: '/mobile/me/fila', { method: 'POST', body: jsonBody({ id_vinculo }) },
    '/mobile/me/fila', { method: 'POST', body: jsonBody({ id_vinculo }) },
// Fecha a estrutura aberta nas linhas anteriores.
);
// Exporta a declaração ou valor indicado para uso em outros módulos: export const sairDaFila = (id_vinculo) => authenticatedRequest(
export const sairDaFila = (id_vinculo) => authenticatedRequest(
    // Continua a instrução iniciada nas linhas anteriores: '/mobile/me/fila', { method: 'DELETE', body: jsonBody({ id_vinculo }) },
    '/mobile/me/fila', { method: 'DELETE', body: jsonBody({ id_vinculo }) },
// Fecha a estrutura aberta nas linhas anteriores.
);
// Exporta a declaração ou valor indicado para uso em outros módulos: export const aceitarVaga = (id_vinculo) => authenticatedRequest(
export const aceitarVaga = (id_vinculo) => authenticatedRequest(
    // Continua a instrução iniciada nas linhas anteriores: `/mobile/me/fila/${id_vinculo}/aceitar`, { method: 'POST' },
    `/mobile/me/fila/${id_vinculo}/aceitar`, { method: 'POST' },
// Fecha a estrutura aberta nas linhas anteriores.
);

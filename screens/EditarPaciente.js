// Importa a biblioteca React.
// Importa os módulos ou valores indicados: import React from 'react';
import React from 'react';
// Importa o componente base de formulário para edição de pacientes.
// Importa os módulos ou valores indicados: import PacienteForm from '../components/PacienteForm/PacienteForm';
import PacienteForm from '../components/PacienteForm/PacienteForm';
// Importa as funções para atualizar os dados cadastrais e o status do paciente.
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: updatePatient,
    updatePatient,
    // Continua a instrução iniciada nas linhas anteriores: updatePatientStatus,
    updatePatientStatus,
// Continua a instrução iniciada nas linhas anteriores: } from '../services/fisioterapeuta/pacientes';
} from '../services/fisioterapeuta/pacientes';

// Tela de edição e inativação de um paciente cadastrado.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function EditarPaciente({ navigation, route }) {
export default function EditarPaciente({ navigation, route }) {
    // Recupera o objeto do paciente passado via rota de navegação.
    // Declara ou atualiza os dados usados por este trecho: const patient = route.params?.patient;
    const patient = route.params?.patient;

    // Devolve o resultado desta função: return (
    return (
        // Renderiza o formulário com dados pré-preenchidos e ações de atualização e status.
        // Insere este elemento na interface: <PacienteForm
        <PacienteForm
            navigation={navigation}
            // Envia para a API o status escolhido: 0 ativo ou 1 inativo.
            onChangeStatus={(patientId, status) => updatePatientStatus(patientId, status)}
            // Ao submeter, atualiza o paciente identificado pelo ID.
            onSubmit={(form) => updatePatient(patient.id, form)}
            patient={patient}
            title="Editar paciente"
        />
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

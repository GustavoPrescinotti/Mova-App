// Importa a biblioteca React.
import React from 'react';
// Importa o componente base de formulário para edição de pacientes.
import PacienteForm from '../components/PacienteForm/PacienteForm';
// Importa as funções para atualizar os dados cadastrais e o status do paciente.
import {
    updatePatient,
    updatePatientStatus,
} from '../services/fisioterapeuta/pacientes';

// Tela de edição e inativação de um paciente cadastrado.
export default function EditarPaciente({ navigation, route }) {
    // Recupera o objeto do paciente passado via rota de navegação.
    const patient = route.params?.patient;

    return (
        // Renderiza o formulário com dados pré-preenchidos e ações de atualização e inativação.
        <PacienteForm
            navigation={navigation}
            // Ao inativar, envia o status correspondente para a API.
            onDeactivate={(patientId) => updatePatientStatus(patientId, 1)}
            // Ao submeter, atualiza o paciente identificado pelo ID.
            onSubmit={(form) => updatePatient(patient.id, form)}
            patient={patient}
            title="Editar paciente"
        />
    );
}

// Importa a biblioteca React.
import React from 'react';
// Importa o componente base de formulário para pacientes.
import PacienteForm from '../components/PacienteForm/PacienteForm';
// Importa a função de criação de paciente no backend.
import { createPatient } from '../services/fisioterapeuta/pacientes';

// Tela de cadastro de novos pacientes vinculados ao fisioterapeuta.
export default function CadastrarPaciente({ navigation }) {
    return (
        // Renderiza o formulário configurado para a ação de criação.
        <PacienteForm
            navigation={navigation}
            onSubmit={createPatient}
            title="Cadastrar paciente"
        />
    );
}

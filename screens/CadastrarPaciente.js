import React from 'react';
import PacienteForm from '../components/PacienteForm/PacienteForm';
import { createPatient } from '../services/fisioterapeuta/pacientes';

export default function CadastrarPaciente({ navigation }) {
    return (
        <PacienteForm
            navigation={navigation}
            onSubmit={createPatient}
            title="Cadastrar paciente"
        />
    );
}

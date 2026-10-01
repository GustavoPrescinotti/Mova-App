import React from 'react';
import PacienteForm from '../components/PacienteForm/PacienteForm';

export default function CadastrarPaciente({ navigation }) {
    return <PacienteForm navigation={navigation} title="Cadastrar paciente" />;
}

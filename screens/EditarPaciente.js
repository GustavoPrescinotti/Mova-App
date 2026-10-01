import React from 'react';
import PacienteForm from '../components/PacienteForm/PacienteForm';

export default function EditarPaciente({ navigation, route }) {
    return <PacienteForm navigation={navigation} patient={route.params?.patient} title="Editar paciente" />;
}

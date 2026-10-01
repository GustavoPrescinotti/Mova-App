import React from 'react';
import PacienteForm from '../components/PacienteForm/PacienteForm';
import {
    updatePatient,
    updatePatientStatus,
} from '../services/fisioterapeuta/pacientes';

export default function EditarPaciente({ navigation, route }) {
    const patient = route.params?.patient;

    return (
        <PacienteForm
            navigation={navigation}
            onDeactivate={(patientId) => updatePatientStatus(patientId, 1)}
            onSubmit={(form) => updatePatient(patient.id, form)}
            patient={patient}
            title="Editar paciente"
        />
    );
}

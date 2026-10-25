// Importa a biblioteca React.
// Importa os módulos ou valores indicados: import React from 'react';
import React from 'react';
// Importa o componente base de formulário para pacientes.
// Importa os módulos ou valores indicados: import PacienteForm from '../components/PacienteForm/PacienteForm';
import PacienteForm from '../components/PacienteForm/PacienteForm';
// Importa a função de criação de paciente no backend.
// Importa os módulos ou valores indicados: import { createPatient } from '../services/fisioterapeuta/pacientes';
import { createPatient } from '../services/fisioterapeuta/pacientes';

// Tela de cadastro de novos pacientes vinculados ao fisioterapeuta.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function CadastrarPaciente({ navigation }) {
export default function CadastrarPaciente({ navigation }) {
    // Devolve o resultado desta função: return (
    return (
        // Renderiza o formulário configurado para a ação de criação.
        // Insere este elemento na interface: <PacienteForm
        <PacienteForm
            navigation={navigation}
            onSubmit={createPatient}
            title="Cadastrar paciente"
        />
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

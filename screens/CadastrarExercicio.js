// Importa a biblioteca React.
// Importa os módulos ou valores indicados: import React from 'react';
import React from 'react';
// Importa o componente base de formulário para criação e edição de exercícios.
// Importa os módulos ou valores indicados: import ExercicioForm from '../components/ExercicioForm/ExercicioForm';
import ExercicioForm from '../components/ExercicioForm/ExercicioForm';
// Importa o serviço que dispara a requisição de cadastro no backend.
// Importa os módulos ou valores indicados: import { createExercise } from '../services/fisioterapeuta/exercicios';
import { createExercise } from '../services/fisioterapeuta/exercicios';

// Tela de cadastro de novos exercícios no catálogo do fisioterapeuta.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function CadastrarExercicio({ navigation }) {
export default function CadastrarExercicio({ navigation }) {
    // Devolve o resultado desta função: return (
    return (
        // Renderiza o formulário configurado com a ação de criação e título correspondente.
        // Insere este elemento na interface: <ExercicioForm
        <ExercicioForm
            navigation={navigation}
            onSubmit={createExercise}
            title="Cadastrar exercício"
        />
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

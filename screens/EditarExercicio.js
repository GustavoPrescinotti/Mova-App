// Importa a biblioteca React.
// Importa os módulos ou valores indicados: import React from 'react';
import React from 'react';
// Importa o componente base de formulário para criação e edição de exercícios.
// Importa os módulos ou valores indicados: import ExercicioForm from '../components/ExercicioForm/ExercicioForm';
import ExercicioForm from '../components/ExercicioForm/ExercicioForm';
// Importa as funções para exclusão e atualização de exercícios no backend.
// Importa os módulos ou valores indicados: import {
import {
    // Continua a instrução iniciada nas linhas anteriores: deleteExercise,
    deleteExercise,
    // Continua a instrução iniciada nas linhas anteriores: updateExercise,
    updateExercise,
// Continua a instrução iniciada nas linhas anteriores: } from '../services/fisioterapeuta/exercicios';
} from '../services/fisioterapeuta/exercicios';

// Tela/modal de edição de um exercício existente do catálogo do fisioterapeuta.
// Exporta a declaração ou valor indicado para uso em outros módulos: export default function EditarExercicio({ navigation, route }) {
export default function EditarExercicio({ navigation, route }) {
    // Devolve o resultado desta função: return (
    return (
        // Passa o objeto do exercício recebido pelos parâmetros da rota para o formulário.
        // Insere este elemento na interface: <ExercicioForm
        <ExercicioForm
            exercise={route.params?.exercise}
            navigation={navigation}
            onDelete={deleteExercise}
            onSubmit={updateExercise}
            title="Editar exercício"
        />
    // Fecha a estrutura aberta nas linhas anteriores.
    );
// Fecha a estrutura aberta nas linhas anteriores.
}

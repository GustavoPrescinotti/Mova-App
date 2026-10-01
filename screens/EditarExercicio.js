// Importa a biblioteca React.
import React from 'react';
// Importa o componente base de formulário para criação e edição de exercícios.
import ExercicioForm from '../components/ExercicioForm/ExercicioForm';
// Importa as funções para exclusão e atualização de exercícios no backend.
import {
    deleteExercise,
    updateExercise,
} from '../services/fisioterapeuta/exercicios';

// Tela/modal de edição de um exercício existente do catálogo do fisioterapeuta.
export default function EditarExercicio({ navigation, route }) {
    return (
        // Passa o objeto do exercício recebido pelos parâmetros da rota para o formulário.
        <ExercicioForm
            exercise={route.params?.exercise}
            navigation={navigation}
            onDelete={deleteExercise}
            onSubmit={updateExercise}
            title="Editar exercício"
        />
    );
}

import React from 'react';
import ExercicioForm from '../components/ExercicioForm/ExercicioForm';
import {
    deleteExercise,
    updateExercise,
} from '../services/fisioterapeuta/exercicios';

export default function EditarExercicio({ navigation, route }) {
    return (
        <ExercicioForm
            exercise={route.params?.exercise}
            navigation={navigation}
            onDelete={deleteExercise}
            onSubmit={updateExercise}
            title="Editar exercício"
        />
    );
}

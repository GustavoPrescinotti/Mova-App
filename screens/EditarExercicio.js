import React from 'react';
import ExercicioForm from '../components/ExercicioForm/ExercicioForm';

export default function EditarExercicio({ navigation, route }) {
    return (
        <ExercicioForm
            exercise={route.params?.exercise}
            navigation={navigation}
            title="Editar exercício"
        />
    );
}

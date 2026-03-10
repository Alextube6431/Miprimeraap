import React from 'react';
import { View, Text, Button } from 'react-native';

export default function ProfileScreen({ route, navigation }) {

  const { nombre } = route.params;

  return (
    <View style={{ padding:20 }}>

      <Text>Bienvenido:</Text>
      <Text style={{ fontSize:20 }}>{nombre}</Text>

      <Button
        title="Regresar"
        onPress={() => navigation.goBack()}
      />

    </View>
  );
}
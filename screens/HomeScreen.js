import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function HomeScreen({ navigation }) {

  const [nombre, setNombre] = useState("");

  return (
    <View style={{ padding:20 }}>

      <Text>Escribe tu nombre:</Text>

      <TextInput
        style={{ borderWidth:1, marginVertical:10 }}
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
      />

      <Button
        title="Ir al Perfil"
        onPress={() => navigation.navigate("Perfil", { nombre })}
      />

    </View>
  );
}
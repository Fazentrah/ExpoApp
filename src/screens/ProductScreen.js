import { View, Text, Button } from 'react-native';

export default function ProductScreen({ route, navigation }) {

    const { nombre, precio, descripcion } = route.params;

    return (
        <View>

            <Text>Detalle del producto</Text>

            <Text>Nombre: {nombre}</Text>
            <Text>Precio: {precio}</Text>
            <Text>Descripción: {descripcion}</Text>

            <Button
                title="Volver"
                onPress={() => navigation.goBack()}
            />

        </View>
    );
}
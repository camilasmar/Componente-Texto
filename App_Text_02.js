import React from 'react';
import { View, Text } from 'react-native';

export default function App() {
  return (

    
    <View style={{
      flex: 1,
      backgroundColor: 'green',
      padding: 20
    }}>

      <View style={{
        backgroundColor: 'black',
        borderWidth: 3,
        borderColor: 'pink',
        padding: 10,
        marginBottom: 15
      }}>
        <Text style={{
          fontSize: 18,
          color: 'darkred',
          fontWeight: 'bold'
        }}>
          PET SHOP DA CAMILA
        </Text>
      </View>

      <View style={{
        backgroundColor: 'red',
        borderWidth: 3,
        borderColor: 'pink',
        padding: 10,
        marginBottom: 15
      }}>
        <Text style={{
          fontSize: 16,
          color: 'navy',
          fontStyle: 'italic'
        }}>
        Banho e Tosa
        </Text>
      </View>

      <View style={{
        backgroundColor: 'yellow',
        borderWidth: 3,
        borderColor: 'pink',
        padding: 10,
        marginBottom: 15
      }}>
        <Text style={{
          fontSize: 20,
          color: 'darkgreen',
          textAlign: 'center'
        }}>
          41 98743-4472
        </Text>
      </View>

      <View style={{
        backgroundColor: 'orange',
        borderWidth: 3,
        borderColor: 'pink',
        padding: 10
      }}>
        <Text style={{
          fontSize: 17,
          color: '#5D4037',
          fontWeight: '600'
        }}>
          Rua Getulio Vargas 2244 Água Verde
        </Text>
      </View>

    </View>
  );
}


    

    











import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import Inicio from './Inicio';
import Transferencias from './Transferencias';
import Historico from './Historico';

const Tab = createBottomTabNavigator();

export default function BottonTabNavegacion() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Inicio" component={Inicio} />
        <Tab.Screen name="Transferencias" component={Transferencias} />
        <Tab.Screen name="Historico" component={Historico} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}


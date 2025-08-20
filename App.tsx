import { StyleSheet } from 'react-native';
import ProviderBanco from './Providers/ProviderBanco';
import BottonTabNavegacion from './Componentes/BottonTabNavegacion';

export default function App() {
  return (
    <ProviderBanco>
      <BottonTabNavegacion />
    </ProviderBanco>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});

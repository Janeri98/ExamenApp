import React, { createContext, useContext, useState } from 'react';
import { Alert } from 'react-native';
import { Transaccion } from '../Modelos/Transaccion';

type BancoContextType = {
  saldo: number;
  transacciones: Transaccion[];
  depositar: () => void;
  transferir: (monto: number) => void;
};

const BancoContext = createContext<BancoContextType | undefined>(undefined);

export default function ProviderBanco({ children }: { children: React.ReactNode }) {
  const [saldo, setSaldo] = useState<number>(10000); 
  const [transacciones, setTransacciones] = useState<Transaccion[]>([]);

  function depositar() {
    const nuevoSaldo = saldo + 500; 
    setSaldo(nuevoSaldo);
    setTransacciones([
      ...transacciones,
      { id: Date.now(), tipo: "Deposito", monto: 500 }
    ]);
  }

  function transferir(monto: number) {
    if (monto <= saldo) {
      setSaldo(saldo - monto);
      setTransacciones([
        ...transacciones,
        { id: Date.now(), tipo: "Transferencia", monto }
      ]);
      Alert.alert("Transferencia realizada exitosa");
    } else {
      Alert.alert("No cuenta con el saldo para completar la transaccion");
    }
  }

  return (
    <BancoContext.Provider value={{ saldo, transacciones, depositar, transferir }}>
      {children}
    </BancoContext.Provider>
  );
}

export function useBanco() {
  const context = useContext(BancoContext);
  if (!context) throw new Error("useBanco debe usarse dentro de ProviderBanco");
  return context;
}

import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

export default function App() {
  // Texto digitado no campo, tipado explicitamente como string
  const [name, setName] = useState<string>("");

  // Controla qual das duas "telas" aparece, tipado explicitamente como boolean
  const [accessAuthorized, setAccessAuthorized] = useState<boolean>(false);

  // Validação: o nome só conta se sobrar algum caractere depois de tirar os espaços
  const isNameValid = name.trim().length > 0;

  // Libera o acesso: mudar o estado faz o componente renderizar de novo
  const handleRequestAccess = () => {
    setAccessAuthorized(true);
  };

  // Bônus: volta para o formulário e limpa o campo de nome
  const handleExit = () => {
    setAccessAuthorized(false);
    setName("");
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <Text style={styles.brand}>Complexo Turístico Vale Verde</Text>

      {/* Renderização condicional: o mesmo componente exibe duas "telas" diferentes */}
      {accessAuthorized ? (
        <View style={styles.card}>
          <View style={styles.checkCircle}>
            <Text style={styles.checkIcon}>✓</Text>
          </View>

          <Text style={styles.centeredLabel}>Acesso Liberado para:</Text>
          <Text style={styles.visitorName}>{name.trim()}</Text>
          <Text style={styles.ticketInfo}>Apresente esta tela na portaria do complexo.</Text>

          <Button title="Sair" color="#ef4444" onPress={handleExit} />
        </View>
      ) : (
        <View style={styles.card}>
          <Text style={styles.label}>IDENTIFICAÇÃO DE VISITANTE</Text>
          <Text style={styles.title}>Bem-vindo!</Text>
          <Text style={styles.helper}>Informe seu nome para liberar a entrada no complexo.</Text>

          {/* value + onChangeText: o estado e o campo ficam sempre sincronizados */}
          <TextInput
            style={styles.input}
            placeholder="Digite seu nome completo"
            placeholderTextColor="#64748b"
            value={name}
            onChangeText={setName}
          />

          {/* disabled: o botão fica bloqueado enquanto o nome estiver vazio */}
          <Button
            title="Solicitar Acesso"
            color="#16a34a"
            disabled={!isNameValid}
            onPress={handleRequestAccess}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    justifyContent: "center",
    padding: 24,
    gap: 20,
  },
  brand: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#4ade80",
    textAlign: "center",
    letterSpacing: 1,
  },
  card: {
    backgroundColor: "#1e293b",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#334155",
    padding: 24,
    gap: 12,
  },
  label: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#94a3b8",
    letterSpacing: 1,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#f8fafc",
  },
  helper: {
    fontSize: 14,
    lineHeight: 20,
    color: "#94a3b8",
    marginBottom: 4,
  },
  input: {
    backgroundColor: "#0f172a",
    borderWidth: 1,
    borderColor: "#334155",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: "#f8fafc",
  },
  checkCircle: {
    alignSelf: "center",
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#16a34a",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  checkIcon: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#f8fafc",
  },
  centeredLabel: {
    fontSize: 14,
    color: "#94a3b8",
    textAlign: "center",
  },
  visitorName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#f8fafc",
    textAlign: "center",
  },
  ticketInfo: {
    fontSize: 13,
    color: "#64748b",
    textAlign: "center",
    marginBottom: 8,
  },
});

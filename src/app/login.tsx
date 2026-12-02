import { router } from "expo-router";
import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useAuth } from "../content/AuthContent";

export default function Login () {
    const {entrar} = useAuth ();
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [erro, setErro] = useState("");

    function fazerLogin () {
        if(!email.trim() || !senha) {
            setErro("Preencha e-mail e senha.");
            return;
        }
        if (entrar(email, senha)) {
            setErro("");
            router.replace("/painel");
        }else {
            setErro("E-mail ou senha inválidos.")
        }
    }

    return (
      <View style={s.container}>
      <Image
        source={require("../../assets/images/logo.png")}
        style={s.logo}
        resizeMode="contain"
      />

      <Text style={s.eyebrow}>ÁREA RESTRITA</Text>
      <Text style={s.titulo}>Login do administrador</Text>

      <Text style={s.rotulo}>E-mail</Text>
      <TextInput
        style={s.input}
        placeholder="admin@fynd.com"
        placeholderTextColor="#6b6880"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <Text style={s.rotulo}>Senha</Text>
      <TextInput
        style={s.input}
        placeholder="Sua senha"
        placeholderTextColor="#6b6880"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
        onSubmitEditing={fazerLogin}
      />

      {erro ? <Text style={s.erro}>{erro}</Text> : null}

      <Pressable style={s.botao} onPress={fazerLogin}>
        <Text style={s.botaoTexto}>Entrar</Text>
      </Pressable>

      <Pressable style={s.visitante} onPress={() => router.replace("/")}>
        <Text style={s.visitanteTexto}>Continuar como visitante</Text>
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
    container: {
        backgroundColor: "#1e1b2e",
        flex: 1,
        padding: 20,
        justifyContent: "center",
    },
     logo: {  
         width: 120,
         height: 40,
         marginBottom: 10,
     },
     eyebrow : {
        color: "#a78bfa",
        fontSize: 12,
        letterSpacing: 2,
        fontFamily: "Inter_600SemiBold",
     },
      titulo: {
        color: "#fff",
        fontSize: 24,
        fontFamily: "Inter_800ExtraBold",
        marginBottom: 20,
      },
      rotulo: {
        color: "#e2e8f0",
        fontSize: 12,
        fontFamily: "Inter_600SemiBold",
      },
       input: {
        height: 50,
        backgroundColor: "#14111f",
        borderColor: "#2e2842",
        borderWidth: 1.5,
        borderRadius: 12,
        paddingHorizontal: 16,
        color: "#ffffff", 
        fontSize: 15,
        fontFamily: "Inter_400Regular",
        marginBottom: 16,
     },
      erro: {
        color: "#f87171", 
        fontSize: 12,
        fontFamily: "Inter_400Regular",
        marginTop: -10,
        marginBottom: 14,
      },  
      botao : {
        marginTop: 12,
        height: 52,
        backgroundColor: "#7c3aed",
        borderRadius: 12,
        flexDirection: "row", 
        justifyContent: "center",
        alignItems: "center",
        gap: 8,
      },
      botaoTexto: { 
        color: "#fff",
        fontSize: 16,
        fontFamily: "Inter_600SemiBold",
      },
       visitante: {
          marginTop: 20,             
          backgroundColor: "#7c3aed",
          padding: 12,

          borderRadius: 10,          
          alignItems: "center",       
       },
        visitanteTexto: {
          color: "#fff",
          fontSize: 15,
          fontFamily: "Inter_600SemiBold",
        }
})
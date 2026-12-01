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
        if(!email.trim() || senha) {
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

    },
     logo: {

     },
     eyebrow : {

     },
      titulo: {

      },
      rotulo: {

      },
       input: {

     },
      erro: {

      },
      botao : {

      },
      botaoTexto: {

      },
       visitante: {

       },
        visitanteTexto: {
            
        }
})
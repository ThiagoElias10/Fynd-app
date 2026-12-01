import { useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import type { ProdutoResponse } from "../types/produtos";

const CATEGORIAS = ["todos", "eletronicos","documentos","roupas","acessórios","chaves","bolsas e mochilas","outros",];

type Props = {
  visivel: boolean;
  onFechar: () => void;
  onSalvar: (dados: ProdutoResponse) => void;
  salvando: boolean;
};

function dataParaIso(texto: string) {
  const partes = texto.split("/");
  if (partes.length !== 3) return null;
  const [dia, mes, ano] = partes.map(Number);
  const d = new Date(ano, mes - 1, dia);
  if (isNaN(d.getTime()) || d.getDate() !== dia || ano < 2000) return null;
  return `${ano}-${String(mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
}

export default function FormObjeto({ visivel, onFechar, onSalvar, salvando }: Props) {
  const [nome, setNome] = useState("");
  const [local, setLocal] = useState("");
  const [categoria, setCategoria] = useState("");
  const [data, setData] = useState("");
  const [descricao, setDescricao] = useState("");
  const [imagemUrl, setImagemUrl] = useState("");
  const [erros, setErros] = useState<Record<string, string>>({});

  function limpar() {
    setNome("");
    setLocal("");
    setCategoria("");
    setData("");
    setDescricao("");
    setImagemUrl("");
    setErros({});
  }

  function fechar() {
    limpar();
    onFechar();
  }

  function salvar() {
    const NovosErros: Record<string, string> = {};
    if (!nome.trim()) NovosErros.nome = "Nome é Obrigatório";
    if (!categoria) NovosErros.categoria = "Escolha uma categoria";
    if (!local.trim()) NovosErros.local = "Local é obrigatório";
    const iso = dataParaIso(data.trim());
    if (!iso) NovosErros.data = "use o formato dd/mm/aaaa";
    setErros(NovosErros);
    if (Object.keys(NovosErros).length > 0) return;

    onSalvar({
      nome: nome.trim(),
      descricao: descricao.trim(),
      quantidade: "1",
      categoria,
      local: local.trim(),
      status: "AGUARDANDO_DONO",
      dataEncontrado: iso as string,
      imagemUrl: imagemUrl.trim(),
    });
    limpar();
  }

  return (
    <Modal visible={visivel} transparent animationType="slide" onRequestClose={fechar}>
      <View style={s.fundo}>
        <View style={s.caixa}>
          <View style={s.topo}>
            <View>
              <Text style={s.eyebrow}>NOVO OBJETO</Text>
              <Text style={s.titulo}>cadastrar Objeto</Text>
            </View>
            <Pressable onPress={fechar}>
              <Text style={s.fechar}>X</Text>
            </Pressable>
          </View>
          <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
              <Text style={s.rotulo}>Nome do Objeto</Text>
              <TextInput
                  style={s.input}
                  placeholder="Ex: Fones de ouvido sem fio"
                  placeholderTextColor="#6b6880"
                  value={nome}
                  onChangeText={setNome}
              />
              {erros.nome ? <Text style={s.erro}>{erros.nome}</Text> : null}

              <Text style={s.rotulo}>categoria</Text>
                <View style={s.chips}>
                {CATEGORIAS.map((c) => {
                  const ativo = c === categoria;
                  return (
                     <Pressable
                        key={c}
                        onPress={() => setCategoria(c)}
                        style={[s.chip, ativo && s.chipAtivo]}
                         >
                        <Text style={[s.chipTexto, ativo && s.chipTextoAtivo]}>{c}</Text>
                        </Pressable>
                  );
                })}
              </View>
              {erros.categoria ? <Text style={s.erro}>{erros.categoria}</Text> : null}

              <Text style={s.rotulo}>Data que foi encontrado</Text>
              <TextInput
                style={s.input}
                placeholder="dd/mm/aaaa"
                placeholderTextColor="#6b6880"
                value={data}
                onChangeText={setData}
                keyboardType="numbers-and-punctuation"
            />
            {erros.local ? <Text style={s.erro}>{erros.local}</Text> : null }

            <Text style={s.rotulo}>URL da imagem </Text>
            <TextInput
                style={s.input}
                placeholder="https://...."
                placeholderTextColor="#6b6880"
                value={imagemUrl}
                onChangeText={setImagemUrl}
                autoCapitalize="none"
            />
               {erros.data ? <Text style={s.erro}>{erros.data}</Text> : null}
                <Text style={s.rotulo}>Local onde foi encontrado</Text>
                <TextInput
                    style={s.input}
                    placeholder="Ex.: Cantina, bloco B..."
                    placeholderTextColor="#6b6880"
                    value={local}
                    onChangeText={setLocal}
                />
            <Text style={s.rotulo}>Descrição</Text>
            <TextInput 
                style={[s.input, s.multilinha]}
                placeholder="Cor, marca, detalhes que ajudem o dono a reconhecer..."
                placeholderTextColor="#6b6880"
                value={descricao}
                onChangeText={setDescricao}
                multiline

            />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
    fundo: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.6)",
        justifyContent: "flex-end"
    },
    caixa: {
        backgroundColor: "#14111f",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 20,
        maxHeight: "90%",
    },
    topo: {

    },
    eyebrow: {

    },
    titulo: {

    },
    fechar: {
        
    },
    rotulo: {

    },
    input: {

    },
    erro: {

    },
    chips: {

    },
    chip: {

    },
    chipAtivo: {

    },
    chipTexto: {

    },
    chipTextoAtivo: {

    },
    multilinha: {

    },

});

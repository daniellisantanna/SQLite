import React, { Component } from 'react'
import { View, Text, Button, ScrollView, TextInput, StyleSheet, TouchableOpacity } from 'react-native'

import ItemDatabase from './src/Database/ItemDatabase';
import Item from './src/Models/Item';
import ItemComponente from './src/Components/ItemComponente';

export default class App extends Component
{
  constructor(props) {
    super(props)
    this.state = {
      descricao: "",
      datatermino: "",
      prioridade: "",
      status:"", // Ainda não está sendo usado
      lista: []
    }

    this.Listar()
  }
    

  // TIPO O CONTROLLER, MAS SEM O MVC
  Listar = () => {
    const banco = new ItemDatabase();
    banco.Listar().then(
      listaCompleta => {
        this.setState({lista: listaCompleta})
      }
    )
  }

  Cadastrar = (descricao, datatermino, prioridade, status) => {
    const itemNovo = new Item(descricao, datatermino, prioridade, status);
    const banco = new ItemDatabase();
    banco.Inserir(itemNovo)
    this.Listar()
  }

  Atualizar = (item) => {
    const banco = new ItemDatabase();
    banco.Concluir(item)
    this.Listar()
  }


  Atrasar = (item) =>{
    const banco = new ItemDatabase();
    banco.Atrasar(item);
    this.Listar()
  }

  Remover = (id) => {
    const banco = new ItemDatabase();
    banco.Remover(id)
    this.Listar()
  }

  render() {
    return(
      <ScrollView>
        {/* Cadastro de Itens */}
        <View style={estilo.linha1}>
         {/* Mudar os nomes das variáveis nos states*/ }
          <Text style={estilo.titulo}>CADASTRO DE TAREFAS</Text>
          <TextInput onChangeText={(valorDigitado) => {this.setState({descricao: valorDigitado})}} placeholder='Digite a descrição' style={estilo.entradasDeDados} />
          <TextInput onChangeText={(valorDigitado) => {this.setState({datatermino: valorDigitado})}} placeholder='Digite a data de término' style={estilo.entradasDeDados}/>
          <TextInput onChangeText={(valorDigitado) => {this.setState({prioridade: valorDigitado})}} placeholder='Digite a prioridade' style={estilo.entradasDeDados}/>
          <View style={estilo.areaBotao}>
            <TouchableOpacity style={estilo.botao} onPress={ () => this.Cadastrar(this.state.descricao, this.state.datatermino, this.state.prioridade, this.status) }>
              <Text style={{color: 'white', fontWeight: 'bold'}}>SALVAR</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Listagem de Itens */}
        <View>
          <Text style={estilo.titulo}>LISTA DE ITENS</Text>
          {
            this.state.lista.map(
              item => (
                <ItemComponente 
                  key={item.id}
                  item={item}
                  id={item.id}
                  descricao={item.descricao}
                  datatermino={item.datatermino}
                  prioridade={item.prioridade}
                  status={item.status}
                  atualizar={this.Atualizar}
                  atrasar={this.Atrasar}
                  deletar={this.Remover}
                />  
              )
            )
          }
        </View>

      </ScrollView>
    )
  }
}

const estilo = StyleSheet.create({
  entradasDeDados: {
    borderRadius: 40,
    borderColor: '#c4c4c4',
    borderWidth: 1,
    margin: 3,
    height: 35, width: 300,
    textAlign: 'center'
  },
  titulo: {
    fontSize: 18,
    margin: 5,
    color: 'black'
  },
  botao: {
    width: 150,
    backgroundColor: '#02f0bc',
    alignItems: 'center',
    justifyContent: "center",
    borderRadius: 55,
    padding: 10,
    elevation: 5,
    margin: 5,
    color: 'white'
  },
  areaBotao: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: "center"
  },
  linha1: {
    alignItems: 'center',
    justifyContent: "center"
  }
})
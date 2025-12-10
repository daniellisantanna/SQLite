import React, {Component} from 'react'
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native'

export default class ItemComponente extends Component {
    getEstilo() {
        if (this.props.status == 'Concluida') {
            return {color: 'green'}
        } else if (this.props.status == 'Atrasada') {
            return {color: 'red'}
        } else if (this.props.status== 'A fazer...') {
            return {color: 'blue'}
        } else {
            return {color: 'black'}
        }
        
    }
   
    
    render() {
        return(
            <View >
          
                <Text>Descrição: {this.props.descricao}</Text>
                <Text>Data de Termino: {this.props.datatermino}</Text>
                <Text>Prioridade: {this.props.prioridade}</Text>
                <Text style={this.getEstilo()}>Status: {this.props.status}</Text>
                
                

                <View style={estilo.areaBotao}>
                    <TouchableOpacity style={estilo.botao} onPress={ () => this.props.atualizar(this.props.item) }>
                    <Text style={{color: 'white'}}>CONCLUÍDA</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity style={estilo.botao1} onPress={()=>{this.props.atrasar(this.props.item)}}> 
                    <Text>ATRASADA</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity style={estilo.botao2} onPress={ () => this.props.deletar(this.props.id) }>
                    <Text style={{color: 'white'}}>REMOVER</Text>
                    </TouchableOpacity>
                    
                                        
                </View>
            </View>
        )
    }
}

const estilo = StyleSheet.create({
    
    botao: {
      width: 100,
      backgroundColor: '#0A66F8',
      alignItems: 'center',
      justifyContent: "center",
      borderRadius: 55,
      padding: 5,
      margin: 5,
      color: 'white'
    },

    botao1: {
        width: 100,
        backgroundColor: 'orange',
        alignItems: 'center',
        justifyContent: "center",
        borderRadius: 55,
        padding: 5,
        margin: 5,
        color: 'white'
      },

    botao2: {
        width: 100,
        backgroundColor: '#db021c',
        alignItems: 'center',
        justifyContent: "center",
        borderRadius: 55,
        padding: 5,
        margin: 5,
        color: 'white'
      },
    areaBotao: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: "center"
    }
  })
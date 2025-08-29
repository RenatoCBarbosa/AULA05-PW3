import { render } from 'react'
import React, { Component } from 'react'
class Form extends Component {
    state = {
        idade: ''
    }
    state = {
        nome: ''
    }


    handleSumit = (e) => {
        e.preventDefault()
        let { idade } = this.state
        idade = idade

        console.log('funcionou', idade)

        e.preventDefault()
        let { nome } = this.state
        nome = nome

        console.log('funcionou', nome)


    }

    handleInputChange = (e) => {
        this.setState({
            idade: e.target.value
        })
        this.setState({
            nome: e.target.value
        })
    }
    render() {

        const { idade } = this.state  
        const { nome } = this.state
        return (
            <section>
                <form onSubmit={this.handleSumit}>
                    <label>  Nome:
                        <input onChange={this.handleInputChange} type='text' placeholder='Nome' />
                    </label>
                    <button type='submit'>Enviar</button>
                </form>
                <form onSubmit={this.handleSumit}>
                    <label>  Idade:
                        <input onChange={this.handleInputChange} type='text' placeholder='Idade' />
                    </label>

                    <button type='submit'>Enviar</button>
                </form>
                <h3>{idade}{nome}</h3>
                
            </section>
        )
    }
}

export default Form

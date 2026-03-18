export default class Cliente {
    public id: string
    public nome: string
    public idade: number

    constructor(nome: string, idade: number, id: string = '') {
        this.id = id
        this.nome = nome
        this.idade = idade
    }

    static vazio() {
        return new Cliente('', 0)
    }

    get Id() {
        return this.id
    }

    get Nome() {
        return this.nome
    }

    get Idade() {
        return this.idade
    }
}
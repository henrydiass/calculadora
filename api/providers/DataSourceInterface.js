class DataSourceInterface {
    async obterDados() {
        throw new Error('Metodo obterDados() precisa ser implementado pela classe concreta');
    }
}

module.exports = DataSourceInterface;

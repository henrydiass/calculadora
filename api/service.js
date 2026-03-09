class RelatorioService {
    constructor(dataSource) {
        if (!dataSource || typeof dataSource.obterDados !== 'function') {
            throw new Error('Data source invalido: e necessario implementar obterDados()');
        }

        this.dataSource = dataSource;
    }

    async listarDados() {
        return this.dataSource.obterDados();
    }
}

module.exports = RelatorioService;
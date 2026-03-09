const DataSourceInterface = require('./DataSourceInterface');

class DatabaseDataSource extends DataSourceInterface {
    constructor(repository) {
        super();
        this.repository = repository;
    }

    async obterDados() {
        throw new Error('Implementacao de banco ainda nao foi criada');
    }
}

module.exports = DatabaseDataSource;

const DataSourceInterface = require('./DataSourceInterface');

class SpreadsheetDataSource extends DataSourceInterface {
    constructor({ planilhaPath, parser }) {
        super();
        this.planilhaPath = planilhaPath;
        this.parser = parser;
    }

    async obterDados() {
        if (!this.planilhaPath) {
            throw new Error('PLANILHA_PATH nao configurado');
        }

        if (typeof this.parser !== 'function') {
            throw new Error('Parser de planilha nao configurado');
        }

        return this.parser(this.planilhaPath);
    }
}

module.exports = SpreadsheetDataSource;

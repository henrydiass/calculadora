const express = require('express');
const path = require('path');
const RelatorioService = require('./service');
const SpreadsheetDataSource = require('./providers/SpreadsheetDataSource');
const { transformarPlanilhaEmObjeto } = require('./spreadsheetParser');

const app = express();

const dataSource = new SpreadsheetDataSource({
  planilhaPath: process.env.PLANILHA_PATH,
  parser: transformarPlanilhaEmObjeto,
});

const relatorioService = new RelatorioService(dataSource);

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../ui/index.html'));
});

app.get('/api/planilha', async (req, res) => {
  try {
    const dados = await relatorioService.listarDados();
    return res.json(dados);
  } catch (error) {
    return res.status(500).json({
      erro: 'Falha ao obter dados da planilha',
      detalhe: error.message
    });
  }
});

// validar qual faixa de ip utilizam na loja e permitir somente essa faixa
app.listen(3000, '0.0.0.0');
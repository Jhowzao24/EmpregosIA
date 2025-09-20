import express from 'express';
import fetch from 'node-fetch';

const app = express();
const PORT = 5000;

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  next();
});

app.get('/vagas', async (req, res) => {
  const apiKey = 'SUA_CHAVE_DE_API'; // Substitua pela sua chave de API
  const url = `https://jobs.googleapis.com/v3/jobs/search?jobQuery=developer&locationFilters=Brazil&pageSize=10&key=${apiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    const empresasCount = {};
    data.jobs.forEach((job) => {
      const nomeEmpresa = job.companyName || 'Desconhecida';
      empresasCount[nomeEmpresa] = (empresasCount[nomeEmpresa] || 0) + 1;
    });

    const empresasData = Object.entries(empresasCount).map(([nome, vagas]) => ({
      nome,
      vagas,
    }));

    res.json({ empresas: empresasData });
  } catch (error) {
    console.error('Erro ao buscar dados da API:', error);
    res.status(500).send('Erro no servidor');
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

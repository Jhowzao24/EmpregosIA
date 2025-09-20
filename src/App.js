/*import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
*/

import { useEffect, useState } from "react";
import { Card, CardContent } from "./components/ui/Card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function Dashboard() {
  const [empresas, setEmpresas] = useState([]);
  const [vagas, setVagas] = useState([]);

  /*useEffect(() => {
    const fetchVagas = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/vagas`
        );
        const data = await res.json();

        // Processar vagas por empresa
        const empresasCount = {};
        data.jobs.forEach((job) => {
          const nomeEmpresa = job.company?.name || "Desconhecida";
          empresasCount[nomeEmpresa] = (empresasCount[nomeEmpresa] || 0) + 1;
        });
        const empresasData = Object.entries(empresasCount).map(([nome, vagas]) => ({
          nome,
          vagas,
        }));

        // Processar vagas por área (simples: pega job.category)
        const areasCount = {};
        data.jobs.forEach((job) => {
          const area = job.category || "Outros";
          areasCount[area] = (areasCount[area] || 0) + 1;
        });
        const areasData = Object.entries(areasCount).map(([area, abertas]) => ({
          area,
          abertas,
        }));

        setEmpresas(empresasData);
        setVagas(areasData);
      } catch (error) {
        console.error("Erro ao buscar dados da API:", error);
      }
    };

    fetchVagas();
  }, []);*/

    useEffect(() => {
    const fakeEmpresas = [
      { nome: "Empresa A", vagas: 120 },
      { nome: "Empresa B", vagas: 80 },
      { nome: "Empresa C", vagas: 150 },
      { nome: "Empresa D", vagas: 60 },
    ];
    const fakeVagas = [
      { area: "Tecnologia", abertas: 200 },
      { area: "Marketing", abertas: 90 },
      { area: "Financeiro", abertas: 70 },
      { area: "RH", abertas: 40 },
    ];
      setEmpresas(fakeEmpresas);
      setVagas(fakeVagas);
    }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
      <Card className="shadow-lg rounded-2xl">
        <CardContent>
          <h2 className="text-xl font-bold mb-4">Top Empresas contratando</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={empresas}>
              <XAxis dataKey="nome" hide />
              <YAxis />
              <Tooltip />
              <Bar dataKey="vagas" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="shadow-lg rounded-2xl">
        <CardContent>
          <h2 className="text-xl font-bold mb-4">Áreas com mais vagas</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={vagas}>
              <XAxis dataKey="area" hide />
              <YAxis />
              <Tooltip />
              <Bar dataKey="abertas" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

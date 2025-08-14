import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Users, Target, CheckCircle, XCircle, TrendingUp, ChevronDown, ChevronUp } from 'lucide-react';

// Dados extraídos do CSV fornecido pelo usuário (Dashboard leads (2) - Dashboard.csv)
const salesFunnelData = [
  { name: 'Leads Recebidos', value: 244, color: '#4A90E2' },
  { name: 'Leads Qualificados', value: 158, color: '#50E3C2' },
  { name: 'Reuniões Agendadas', value: 87, color: '#F5A623' },
  { name: 'Reuniões Realizadas', value: 59, color: '#F8E71C' },
  { name: 'Propostas Entregues', value: 44, color: '#BD10E0' },
  { name: 'Negociação', value: 36, color: '#9013FE' },
  { name: 'Propostas Fechadas', value: 2, color: '#7ED321' },
  { name: 'Cliente On Boarding', value: 2, color: '#417505' },
];

const outcomeData = [
    { name: 'Propostas Fechadas', value: 2, color: '#7ED321' },
    { name: 'Vendas Perdidas', value: 53, color: '#D0021B' },
];

const monthlyRawData = [
  { stage: 'Lead Partner Recebido', Mar: 18, Abr: 30, Mai: 40, Jun: 57, Jul: 57, Ago: 41 },
  { stage: 'Lead Partner Qualified', Mar: 4, Abr: 19, Mai: 26, Jun: 37, Jul: 41, Ago: 31 },
  { stage: 'Lead Reunião Agendada', Mar: 4, Abr: 13, Mai: 21, Jun: 16, Jul: 23, Ago: 10 },
  { stage: 'Lead Reunião Realizada', Mar: 3, Abr: 7, Mai: 15, Jun: 15, Jul: 11, Ago: 8 },
  { stage: 'Lead Proposta Entregue', Mar: 3, Abr: 7, Mai: 14, Jun: 6, Jul: 9, Ago: 5 },
  { stage: 'Negociação', Mar: 2, Abr: 7, Mai: 13, Jun: 5, Jul: 8, Ago: 1 },
  { stage: 'Lead Proposta Fechada', Mar: 0, Abr: 0, Mai: 0, Jun: 1, Jul: 1, Ago: 0 },
  { stage: 'Venda Perdida', Mar: 11, Abr: 6, Mai: 7, Jun: 11, Jul: 14, Ago: 4 },
];

const months = ['Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago'];

const monthlyChartData = months.map(month => ({
  name: month,
  'Leads Recebidos': monthlyRawData.find(d => d.stage === 'Lead Partner Recebido')[month],
  'Propostas Fechadas': monthlyRawData.find(d => d.stage === 'Lead Proposta Fechada')[month],
  'Vendas Perdidas': monthlyRawData.find(d => d.stage === 'Venda Perdida')[month],
}));

const fullDataTable = [
    { "Etapas": "Lead Partner Recebido", "Total": 244, "Mar": 18, "Abr": 30, "Mai": 40, "Jun": 57, "Jul": 57, "Ago": 41, "Set": 0, "Out": 0, "Nov": 0, "Dez": 0 },
    { "Etapas": "Lead Partner Qualified", "Total": 158, "Mar": 4, "Abr": 19, "Mai": 26, "Jun": 37, "Jul": 41, "Ago": 31, "Set": 0, "Out": 0, "Nov": 0, "Dez": 0 },
    { "Etapas": "Lead Reunião Agendada", "Total": 87, "Mar": 4, "Abr": 13, "Mai": 21, "Jun": 16, "Jul": 23, "Ago": 10, "Set": 0, "Out": 0, "Nov": 0, "Dez": 0 },
    { "Etapas": "Lead Reunião Realizada", "Total": 59, "Mar": 3, "Abr": 7, "Mai": 15, "Jun": 15, "Jul": 11, "Ago": 8, "Set": 0, "Out": 0, "Nov": 0, "Dez": 0 },
    { "Etapas": "Lead Proposta Entregue", "Total": 44, "Mar": 3, "Abr": 7, "Mai": 14, "Jun": 6, "Jul": 9, "Ago": 5, "Set": 0, "Out": 0, "Nov": 0, "Dez": 0 },
    { "Etapas": "Negociação", "Total": 36, "Mar": 2, "Abr": 7, "Mai": 13, "Jun": 5, "Jul": 8, "Ago": 1, "Set": 0, "Out": 0, "Nov": 0, "Dez": 0 },
    { "Etapas": "Lead Proposta Fechada", "Total": 2, "Mar": 0, "Abr": 0, "Mai": 0, "Jun": 1, "Jul": 1, "Ago": 0, "Set": 0, "Out": 0, "Nov": 0, "Dez": 0 },
    { "Etapas": "Cliente On Boarding", "Total": 2, "Mar": 0, "Abr": 0, "Mai": 0, "Jun": 1, "Jul": 1, "Ago": 0, "Set": 0, "Out": 0, "Nov": 0, "Dez": 0 },
    { "Etapas": "Cliente em Mensalidade", "Total": 0, "Mar": 0, "Abr": 0, "Mai": 0, "Jun": 0, "Jul": 0, "Ago": 0, "Set": 0, "Out": 0, "Nov": 0, "Dez": 0 },
    { "Etapas": "Cliente Finish", "Total": 0, "Mar": 0, "Abr": 0, "Mai": 0, "Jun": 0, "Jul": 0, "Ago": 0, "Set": 0, "Out": 0, "Nov": 0, "Dez": 0 },
    { "Etapas": "Venda Perdida", "Total": 53, "Mar": 11, "Abr": 6, "Mai": 7, "Jun": 11, "Jul": 14, "Ago": 4, "Set": 0, "Out": 0, "Nov": 0, "Dez": 0 }
];


// Componente para os cartões de KPI
const KpiCard = ({ title, value, icon, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-md flex items-center space-x-4 transition-transform transform hover:scale-105">
    <div className={`rounded-full p-3`} style={{ backgroundColor: color + '20' }}>
      {icon}
    </div>
    <div>
      <p className="text-gray-500 text-sm font-medium">{title}</p>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
  </div>
);

// Componente para a Tabela de Dados
const DataTable = ({ isVisible }) => {
    if (!isVisible) return null;
    return (
        <div className="bg-white p-6 rounded-xl shadow-md mt-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Dados Completos</h3>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            {Object.keys(fullDataTable[0]).map(key => (
                                <th key={key} scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    {key}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {fullDataTable.map((row, index) => (
                            <tr key={index} className="hover:bg-gray-50">
                                {Object.values(row).map((value, i) => (
                                    <td key={i} className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                                        {value}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};


// Componente principal do Dashboard
export default function App() {
  const [isTableVisible, setIsTableVisible] = useState(false);
  
  const qualificationRate = salesFunnelData[0].value > 0 ? (salesFunnelData[1].value / salesFunnelData[0].value) : 0;

  const kpis = [
    { title: 'Leads Recebidos', value: salesFunnelData[0].value, icon: <Users className="h-6 w-6 text-blue-500" />, color: '#4A90E2' },
    { title: 'Taxa de Qualificação', value: `${(qualificationRate * 100).toFixed(1)}%`, icon: <TrendingUp className="h-6 w-6 text-yellow-500" />, color: '#F5A623' },
    { title: 'Propostas Fechadas', value: outcomeData[0].value, icon: <CheckCircle className="h-6 w-6 text-green-700" />, color: '#7ED321' },
    { title: 'Vendas Perdidas', value: outcomeData[1].value, icon: <XCircle className="h-6 w-6 text-red-500" />, color: '#D0021B' },
  ];

  const funnelWithConversion = salesFunnelData.map((entry, index) => {
    const initialValue = salesFunnelData[0].value;
    const conversionFromStart = initialValue > 0 ? (entry.value / initialValue * 100).toFixed(1) : 0;
    return { ...entry, conversion: `${conversionFromStart}%` };
  });

  return (
    <div className="bg-gray-100 min-h-screen p-4 sm:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Dashboard de Vendas</h1>
          <p className="text-gray-500 mt-1">Análise de performance de leads de Março a Agosto.</p>
        </header>

        {/* Seção de KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpis.map((kpi, index) => (
            <KpiCard key={index} title={kpi.title} value={kpi.value} icon={kpi.icon} color={kpi.color} />
          ))}
        </div>

        {/* Seção de Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          
          {/* Gráfico de Funil */}
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Funil de Vendas</h3>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart
                layout="vertical"
                data={funnelWithConversion}
                margin={{ top: 20, right: 30, left: 40, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={150} tick={{ fontSize: 12 }} />
                <Tooltip
                  formatter={(value, name, props) => [`${value} Leads (${props.payload.conversion} do total)`, 'Valor']}
                  wrapperStyle={{ backgroundColor: '#fff', border: '1px solid #ccc', padding: '10px', borderRadius: '5px' }}
                />
                <Bar dataKey="value" name="Leads" barSize={35}>
                  {funnelWithConversion.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Desfecho das Propostas */}
          <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-md flex flex-col">
             <h3 className="text-xl font-bold text-gray-800 mb-4">Desfecho das Propostas</h3>
             <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                    <Pie data={outcomeData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} labelLine={false}
                         label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}>
                        {outcomeData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                    </Pie>
                    <Tooltip formatter={(value) => [`${value} propostas`, 'Quantidade']}/>
                    <Legend />
                </PieChart>
             </ResponsiveContainer>
          </div>

          {/* Gráfico de Desempenho Mensal */}
          <div className="lg:col-span-3 bg-white p-6 rounded-xl shadow-md mt-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Desempenho Mensal</h3>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart
                data={monthlyChartData}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip wrapperStyle={{ backgroundColor: '#fff', border: '1px solid #ccc', padding: '10px', borderRadius: '5px' }}/>
                <Legend />
                <Line type="monotone" dataKey="Leads Recebidos" stroke="#4A90E2" strokeWidth={2} activeDot={{ r: 8 }} />
                <Line type="monotone" dataKey="Propostas Fechadas" stroke="#7ED321" strokeWidth={2} />
                <Line type="monotone" dataKey="Vendas Perdidas" stroke="#D0021B" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        {/* Botão para mostrar/ocultar tabela */}
        <div className="mt-8 text-center">
            <button
                onClick={() => setIsTableVisible(!isTableVisible)}
                className="bg-blue-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center mx-auto"
            >
                {isTableVisible ? 'Ocultar Dados Completos' : 'Mostrar Dados Completos'}
                {isTableVisible ? <ChevronUp className="ml-2 h-5 w-5" /> : <ChevronDown className="ml-2 h-5 w-5" />}
            </button>
        </div>

        {/* Tabela de Dados */}
        <DataTable isVisible={isTableVisible} />

      </div>
    </div>
  );
}

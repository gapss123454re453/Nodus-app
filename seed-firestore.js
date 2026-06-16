const projectId = 'nodus-e00c2';
const apiKey = 'AIzaSyDvoW-XtL3Raov8s-es_j6T_fDdV-hc684';
const database = '(default)';

const endpoint =
  `https://firestore.googleapis.com/v1/projects/${projectId}` +
  `/databases/${database}/documents:commit?key=${apiKey}`;

const now = new Date();
const hoursAgo = (hours) => new Date(now.getTime() - hours * 60 * 60 * 1000);
const minutesFromNow = (minutes) => new Date(now.getTime() + minutes * 60 * 1000);
const daysAgo = (days) => new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

const usuario = {
  id: 'user-demo-entregador',
  nome: 'Savio Lima',
  email: 'demo@nodus.app',
  perfil: 'entregador',
};

const entregador = {
  id: 'ent-1',
  usuarioId: usuario.id,
  nome: 'Savio Lima',
  veiculo: 'Moto',
  telefone: '(11) 99999-0000',
  placa: 'NOD-2026',
  scoreOperacional: 94.5,
};

const clientes = [
  ['cli-1', 'Ana Martins', '(11) 99910-1010', 'Rua das Palmeiras', '145', 'Centro', -23.5505, -46.6333],
  ['cli-2', 'Bruno Costa', '(11) 99920-2020', 'Av. Paulista', '900', 'Bela Vista', -23.5613, -46.6565],
  ['cli-3', 'Carla Mendes', '(11) 99930-3030', 'Rua Harmonia', '88', 'Vila Madalena', -23.5574, -46.6908],
  ['cli-4', 'Diego Rocha', '(11) 99940-4040', 'Rua Vergueiro', '1210', 'Liberdade', -23.5686, -46.6392],
  ['cli-5', 'Eduarda Nunes', '(11) 99950-5050', 'Rua Oscar Freire', '540', 'Jardins', -23.5618, -46.6694],
  ['cli-6', 'Felipe Araujo', '(11) 99960-6060', 'Av. Reboucas', '1880', 'Pinheiros', -23.5664, -46.6815],
  ['cli-7', 'Gabriela Torres', '(11) 99970-7070', 'Rua Turiassu', '620', 'Perdizes', -23.5297, -46.6721],
  ['cli-8', 'Helena Prado', '(11) 99980-8080', 'Rua Domingos de Morais', '1500', 'Vila Mariana', -23.5892, -46.6346],
  ['cli-9', 'Igor Batista', '(11) 99990-9090', 'Rua da Consolacao', '2100', 'Consolacao', -23.5528, -46.6602],
  ['cli-10', 'Juliana Barros', '(11) 99810-1111', 'Av. Brigadeiro Faria Lima', '1450', 'Pinheiros', -23.5711, -46.6902],
  ['cli-11', 'Leandro Pires', '(11) 99820-2222', 'Rua Maria Antonia', '358', 'Vila Buarque', -23.5469, -46.6474],
  ['cli-12', 'Marina Lopes', '(11) 99830-3333', 'Rua Cubatao', '640', 'Paraiso', -23.5748, -46.6465],
  ['cli-13', 'Nicolas Freitas', '(11) 99840-4444', 'Rua Haddock Lobo', '807', 'Cerqueira Cesar', -23.5586, -46.6638],
  ['cli-14', 'Olivia Santos', '(11) 99850-5555', 'Rua Bela Cintra', '1245', 'Consolacao', -23.5562, -46.6657],
  ['cli-15', 'Paulo Henrique', '(11) 99860-6666', 'Rua Augusta', '1840', 'Jardins', -23.5571, -46.6612],
  ['cli-16', 'Renata Vieira', '(11) 99870-7777', 'Av. Ipiranga', '344', 'Republica', -23.5452, -46.6417],
  ['cli-17', 'Samuel Duarte', '(11) 99880-8888', 'Rua Tabapua', '910', 'Itaim Bibi', -23.5841, -46.6787],
  ['cli-18', 'Tatiane Campos', '(11) 99890-9999', 'Rua Pamplona', '1188', 'Jardim Paulista', -23.5681, -46.6579],
  ['cli-19', 'Victor Almeida', '(11) 99710-1010', 'Rua Afonso Braz', '525', 'Vila Nova Conceicao', -23.5941, -46.6752],
  ['cli-20', 'Yasmin Ribeiro', '(11) 99720-2020', 'Rua Sena Madureira', '880', 'Vila Clementino', -23.5938, -46.6451],
];

const pontosColeta = [
  ['pc-1', 'Locker Nodus Centro', 'Galeria Central, loja 12', -23.5489, -46.6358, 0.4, '22:00'],
  ['pc-2', 'Mercado Ponto Rapido', 'Rua Augusta, 250', -23.5541, -46.6528, 0.9, '21:00'],
  ['pc-3', 'Farmacia Parceira Vila', 'Rua Fradique Coutinho, 490', -23.5592, -46.6891, 1.2, '20:00'],
  ['pc-4', 'Padaria Rota Segura', 'Rua Vergueiro, 980', -23.5661, -46.6387, 0.7, '23:00'],
  ['pc-5', 'Conveniência Jardins', 'Alameda Lorena, 730', -23.5629, -46.6658, 0.6, '22:30'],
  ['pc-6', 'Locker Pinheiros 24h', 'Av. Reboucas, 2050', -23.5677, -46.6833, 0.5, '23:59'],
  ['pc-7', 'Mini Mercado Perdizes', 'Rua Cardoso de Almeida, 910', -23.5332, -46.6742, 1.1, '21:30'],
  ['pc-8', 'Farmácia Vila Mariana', 'Rua Domingos de Morais, 1640', -23.5905, -46.6361, 0.3, '22:00'],
  ['pc-9', 'Hub Express Consolacao', 'Rua da Consolacao, 1988', -23.5536, -46.6588, 0.4, '22:30'],
  ['pc-10', 'Papelaria Rota Smart', 'Av. Brigadeiro Faria Lima, 1300', -23.5701, -46.6885, 0.6, '20:30'],
  ['pc-11', 'Locker Paulista 24h', 'Rua Haddock Lobo, 420', -23.5578, -46.6621, 0.5, '23:59'],
  ['pc-12', 'Mini Hub Paraiso', 'Rua Cubatao, 700', -23.5759, -46.6452, 0.3, '21:45'],
];

const descricoes = [
  'Caixa pequena - eletronicos',
  'Envelope documentos',
  'Caixa media - vestuario',
  'Sacola lacrada - cosmeticos',
  'Caixa fragil - vidro',
  'Envelope pequeno - contrato',
  'Caixa grande - utilidades',
  'Pacote termico - medicamentos',
  'Caixa media - acessorios',
  'Envelope plastico - nota fiscal',
  'Caixa pequena - presente',
  'Sacola lacrada - roupas',
  'Caixa pequena - fone bluetooth',
  'Envelope almofadado - livro',
  'Caixa media - itens domesticos',
  'Pacote pequeno - acessorio celular',
  'Caixa fragil - porcelana',
  'Envelope documentos corporativos',
  'Sacola lacrada - moda premium',
  'Caixa termica - suplemento',
];

const statuses = [
  'emRota',
  'pendente',
  'entregue',
  'pendente',
  'emRota',
  'pendente',
  'pontoColeta',
  'falha',
  'pendente',
  'emRota',
  'pontoColeta',
  'pendente',
  'entregue',
  'pendente',
  'emRota',
  'pendente',
  'falha',
  'entregue',
  'pontoColeta',
  'pendente',
];

const scheduledOffsets = [0, 10, -1440, 35, 18, 58, -40, -20, 22, 44, -12, 70, -120, 15, 30, 52, -8, -180, -33, 86];

function valueFor(value) {
  if (value === null || value === undefined) return { nullValue: null };
  if (value instanceof Date) return { timestampValue: value.toISOString() };
  if (typeof value === 'boolean') return { booleanValue: value };
  if (Number.isInteger(value)) return { integerValue: value };
  if (typeof value === 'number') return { doubleValue: value };
  if (Array.isArray(value)) {
    return { arrayValue: { values: value.map(valueFor) } };
  }
  if (typeof value === 'object') {
    return { mapValue: { fields: fieldsFor(value) } };
  }
  return { stringValue: String(value) };
}

function fieldsFor(data) {
  return Object.fromEntries(
    Object.entries(data).map(([key, value]) => [key, valueFor(value)]),
  );
}

function doc(collection, id, data) {
  return {
    collection,
    id,
    write: {
      update: {
        name:
          `projects/${projectId}/databases/${database}/documents/` +
          `${collection}/${id}`,
        fields: fieldsFor(data),
      },
    },
  };
}

const docs = [];
docs.push(doc('usuarios', usuario.id, usuario));
docs.push(doc('entregadores', entregador.id, entregador));

clientes.forEach(([id, nome, telefone, logradouro, numero, bairro, latitude, longitude], index) => {
  docs.push(doc('clientes', id, { nome, telefone, email: `${nome.toLowerCase().replaceAll(' ', '.')}@exemplo.com` }));
  docs.push(doc('enderecos_clientes', `end-${index + 1}`, {
    clienteId: id,
    logradouro,
    numero,
    bairro,
    cidade: 'Sao Paulo',
    uf: 'SP',
    latitude,
    longitude,
  }));
});

pontosColeta.forEach(([id, nome, endereco, latitude, longitude, distanciaKm, seguroAte], index) => {
  docs.push(doc('pontos_coleta', id, {
    nome,
    endereco,
    latitude,
    longitude,
    distanciaKm,
    capacidadeTotal: 40 + index * 4,
    capacidadeOcupada: 8 + index * 2,
    seguroAte,
  }));
});

statuses.forEach((status, index) => {
  const number = index + 1;
  const pacoteId = `pac-${number}`;
  const entregaId = `del-${number}`;
  const agendadaPara = minutesFromNow(scheduledOffsets[index]);
  const validadaEm = status === 'entregue' ? hoursAgo(index + 1) : null;
  const pontoColetaId = status === 'pontoColeta' ? `pc-${((index % pontosColeta.length) + 1)}` : null;

  docs.push(doc('pacotes', pacoteId, {
    codigo: `ND-${String(10290 + number).padStart(5, '0')}`,
    clienteId: `cli-${number}`,
    descricao: descricoes[index],
    status,
    criadoEm: index < 3 ? daysAgo(index) : hoursAgo(index + 1),
    prioridade: index % 5 === 0 ? 'alta' : 'normal',
  }));

  docs.push(doc('entregas', entregaId, {
    pacoteId,
    entregadorId: entregador.id,
    enderecoClienteId: `end-${number}`,
    status,
    agendadaPara,
    pontoColetaId,
    validadaEm,
    tentativa: status === 'falha' || status === 'pontoColeta' ? 2 : 1,
    observacao:
      status === 'falha'
        ? 'Cliente ausente na primeira tentativa'
        : status === 'pontoColeta'
          ? 'Redirecionado para ponto de coleta seguro'
          : '',
  }));
});

docs.push(doc('rotas', 'rota-centro-expandido', {
  entregadorId: entregador.id,
  nome: 'Rota Centro Expandido',
  data: now,
  distanciaKm: 28.4,
  etaMinutos: 96,
  status: 'em_execucao',
}));

['del-1', 'del-2', 'del-5', 'del-10', 'del-15'].forEach((entregaId, index) => {
  docs.push(doc('rota_paradas', `rota-centro-parada-${index + 1}`, {
    rotaId: 'rota-centro-expandido',
    entregaId,
    ordem: index + 1,
    etaMinutos: 12 + index * 14,
    concluida: index === 0,
  }));
});

docs.push(doc('validacoes_qr_code', 'qr-del-3', {
  entregaId: 'del-3',
  codigo: 'NODUS-7A3F21C9',
  criadoEm: hoursAgo(8),
  validadoEm: hoursAgo(5),
}));

docs.push(doc('validacoes_qr_code', 'qr-del-13', {
  entregaId: 'del-13',
  codigo: 'NODUS-91BC22AF',
  criadoEm: hoursAgo(4),
  validadoEm: hoursAgo(2),
}));

docs.push(doc('provas_entrega', 'proof-del-3', {
  entregaId: 'del-3',
  tipo: 'assinatura',
  assinaturaHash: 'sha256-demo-ana-martins',
  observacao: 'Recebido pela cliente na portaria',
  latitude: -23.5574,
  longitude: -46.6908,
  criadoEm: hoursAgo(5),
}));

docs.push(doc('provas_entrega', 'proof-del-18', {
  entregaId: 'del-18',
  tipo: 'foto',
  urlArquivo: 'gs://nodus-e00c2.firebasestorage.app/provas/demo-del-18.jpg',
  observacao: 'Entrega documentada no balcão da recepção',
  latitude: -23.5681,
  longitude: -46.6579,
  criadoEm: hoursAgo(2),
}));

[
  ['notif-1', 'Rota iniciada', 'Sua rota Centro Expandido esta em andamento.', false],
  ['notif-2', 'Cliente ausente', 'A entrega ND-10298 precisa de ponto de coleta.', false],
  ['notif-3', 'Entrega validada', 'Codigo QR confirmado para ND-10293.', true],
].forEach(([id, titulo, mensagem, lida], index) => {
  docs.push(doc('notificacoes', id, {
    usuarioId: usuario.id,
    titulo,
    mensagem,
    criadaEm: hoursAgo(index + 1),
    lida,
  }));
});

async function commitChunk(chunk) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ writes: chunk.map((item) => item.write) }),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Firestore respondeu ${response.status}: ${body}`);
  }
}

async function main() {
  for (let index = 0; index < docs.length; index += 400) {
    await commitChunk(docs.slice(index, index + 400));
  }

  const counts = docs.reduce((acc, item) => {
    acc[item.collection] = (acc[item.collection] || 0) + 1;
    return acc;
  }, {});

  console.log(`Seed concluido no projeto ${projectId}.`);
  Object.entries(counts)
    .sort(([a], [b]) => a.localeCompare(b))
    .forEach(([collection, count]) => {
      console.log(`- ${collection}: ${count} documentos`);
    });
}

main().catch((error) => {
  console.error('Nao foi possivel gravar no Firestore.');
  console.error(error.message);
  process.exit(1);
});

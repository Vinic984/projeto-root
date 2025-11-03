require('dotenv').config();
const supabase = require('./db/supabaseClient');

const testItems = [
  { name: 'Produto 1', description: 'Descrição do produto 1', price: 29.99 },
  { name: 'Produto 2', description: 'Descrição do produto 2', price: 49.99 },
  { name: 'Produto 3', description: 'Descrição do produto 3', price: 19.99 }
];

async function insertTestData() {
  console.log('Inserindo dados de teste...');
  
  try {
    const { data, error } = await supabase
      .from('items')
      .insert(testItems)
      .select();

    if (error) {
      console.error('Erro ao inserir dados:', error);
      process.exit(1);
    }

    console.log('Dados inseridos com sucesso:', data);
    
    // Buscar todos os items para confirmar
    const { data: allItems, error: fetchError } = await supabase
      .from('items')
      .select('*')
      .order('id');

    if (fetchError) {
      console.error('Erro ao buscar items:', fetchError);
      process.exit(1);
    }

    console.log('\nTodos os items na tabela:', allItems);
    process.exit(0);
  } catch (err) {
    console.error('Erro inesperado:', err);
    process.exit(1);
  }
}

insertTestData();
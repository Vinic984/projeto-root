require('dotenv').config();
const supabase = require('./db/supabaseClient');

async function main() {
  console.log('SUPABASE_URL=', process.env.SUPABASE_URL ? '[set]' : '[missing]');
  console.log('SUPABASE_KEY=', process.env.SUPABASE_KEY ? '[set]' : '[missing]');

  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_KEY) {
    console.error('Variáveis de ambiente do Supabase não estão configuradas. Verifique o .env.');
    process.exit(1);
  }

  try {
    // Tenta buscar até 1 item. Se a tabela não existir ou a chave não tiver permissão, receberemos um erro informativo.
    const { data, error, status } = await supabase.from('items').select('*').limit(1);
    if (error) {
      console.error('Erro na consulta Supabase:', error);
      process.exit(1);
    }
    console.log('Resposta Supabase (exemplo):', data);
    process.exit(0);
  } catch (err) {
    console.error('Erro inesperado ao acessar Supabase:', err);
    process.exit(1);
  }
}

main();

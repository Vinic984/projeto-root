const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.warn('Supabase URL or KEY not set in environment. Supabase client will not work until they are provided.');
}

const supabase = createClient(supabaseUrl || '', supabaseKey || '');

module.exports = supabase;

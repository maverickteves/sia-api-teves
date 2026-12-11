const {createClient} = require('@supabase/supabase-js');
require('dotenv');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
    throw new Error('Supabase Credentials are missing.');
}

const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = supabase;

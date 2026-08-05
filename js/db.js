// =====================================
// SUPABASE
// =====================================

const SUPABASE_URL = "https://tegpeaxoekzibewgvmjr.supabase.co";

const SUPABASE_KEY = "sb_publishable_vRRJkDtZlUBg2Iexco800w_9bs4qun1";

const db = window.supabase.createClient(

    SUPABASE_URL,

    SUPABASE_KEY

);

window.db = db;

console.log("✅ Supabase conectado.");
import { createClient } from "@supabase/supabase-js";
const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL= "https://jbdzxksgjclbrijccmdv.supabase.co",
  import.meta.env.VITE_SUPABASE_ANON_KEY= "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpiZHp4a3NnamNsYnJpamNjbWR2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgxMzczMjMsImV4cCI6MjA3MzcxMzMyM30.cprzxy7WTTef517o3MWPZg9vUpMlsXIPRvVlxhW53BE"
);
export default supabase;
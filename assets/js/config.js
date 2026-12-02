// === 01. CONEXAO PUBLICA COM O SUPABASE ===
// Define o endereço e a chave pública do projeto usados por session.js. A chave identifica a
// aplicação no Supabase. A sessão da pessoa e as regras do banco determinam quais registros ela
// pode acessar.
// Configuração pública do Nivela. Nunca use service_role ou sb_secret_ aqui.
window.NivelaConfig = Object.freeze({
  supabaseUrl: "https://fpfeclehgfkhnjycxskb.supabase.co",
  publishableKey: "sb_publishable_GRrC-WLIb42OQLRyGmFbEA__KOhp_tk",
});

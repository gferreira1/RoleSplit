import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import { initializeFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";
import { firebaseConfig } from './firebase-config.js';

const app = initializeApp(firebaseConfig);
const db = initializeFirestore(app, { experimentalAutoDetectLongPolling: true });
const auth = getAuth(app);

const novoTripNovaHartz = {
  id: "role-trip-nova-hartz-dezembro",
  
  // ⚠️ Nomes corretos para o seu app.js ler
  nome: "Cascatas Nova Hartz - Trip Clicks do Sul", 
  data: new Date('2026-12-06T08:00:00').getTime(), 
  vagas: 30, 
  estado: "RS",
  cidade: "Nova Hartz", 
  local: "Saída de Porto Alegre e Região", 
  tipoRole: "Aventura", 
  refinamento: "Cachoeiras",
  descricao: "Elas estão de volta! Cascatas Nova Hartz RS. Serão 3 cascatas em um só dia... Investimento: R$ 139. Reservas: (51) 98918-5579.",
  
  privado: false, 
  imagem: "img/cachoeirahartz.jpeg", // Verifique se este arquivo existe na pasta
  admin: "Trip Clicks do Sul",
  adminEmail: "contato@tripclicksdosul.com.br",
  participantes: ["Trip Clicks do Sul"],
  participantesEmails: ["contato@tripclicksdosul.com.br"],
  gastos: [],
  acertosPagos: [],
  criadoEm: Date.now()
};

async function cadastrarRole() {
  try {
    console.log("🔐 Autenticando anonimamente...");
    await signInAnonymously(auth);
    console.log("✅ Autenticado!");

    console.log("⏳ Salvando o role...");
    // O ID que você definiu
    await setDoc(doc(db, "roles", novoTripNovaHartz.id), novoTripNovaHartz);
    
    console.log("🎉 SUCESSO! O role foi cadastrado.");
    alert("🎉 Role cadastrado com sucesso! Volte para o app.");
    
  } catch (error) {
    console.error("❌ Erro ao cadastrar:", error);
    alert("❌ Erro: " + error.message);
  }
}

cadastrarRole();
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js";

// Ajuste o caminho relativo conforme a localização do seu script/HTML
// Se o HTML estiver dentro de RoleSplit/:
import { firebaseConfig } from "./firebase-config.js";

// Ou, se estiver na raiz SistemaRole/:
// import { firebaseConfig } from "./RoleSplit/firebase-config.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const EMAIL_ADMIN = "admin@rolesplit.com.br";
const SENHA_ADMIN = "R12345678";

const roleCaravanaCocaCola = {
  id: "role-caravana-coca-cola-santa-cruz-2026",
  nome: "Caravana de Natal Coca-Cola - Santa Cruz do Sul",
  data: new Date("2026-12-02T20:00:00").getTime(),
  vagas: 100,
  estado: "RS",
  cidade: "Santa Cruz do Sul",
  local: "Saída: Stok Center (BR-471, 121) | Encerramento: Rua Pereira da Cunha (Praça 13 de Maio)",
  tipoRole: "Cultural",
  refinamento: "Natal / Evento ao Ar Livre",
  descricao:
    "Caravana de Natal Coca-Cola FEMSA Brasil em Santa Cruz do Sul! Comitiva com cinco caminhões temáticos iluminados e recursos audiovisuais. Concentração das 20h às 20h30 no Stok Center (BR-471, 121). Trajeto: Rua João Fuller, Av. Independência (região da Unisc), Rua São José, Rua Sete de Setembro (Centro) e encerramento na Rua Pereira da Cunha, ao lado da Praça 13 de Maio (próximo ao viaduto do Arroio Grande). Evento gratuito.",
  privado: false,
  imagem: "img/caravana-coca-cola.jpeg",
  admin: "RoleSplit Admin",
  adminEmail: EMAIL_ADMIN,
  participantes: ["RoleSplit Admin"],
  participantesEmails: [EMAIL_ADMIN],
  gastos: [],
  acertosPagos: [],
  criadoEm: Date.now(),
};

async function cadastrarRole() {
  try {
    await signInWithEmailAndPassword(auth, EMAIL_ADMIN, SENHA_ADMIN);
    await setDoc(doc(db, "roles", roleCaravanaCocaCola.id), roleCaravanaCocaCola);
    console.log("🎉 SUCESSO! Caravana da Coca-Cola cadastrada com sucesso.");
  } catch (error) {
    console.error("❌ Erro ao cadastrar:", error);
  }
}

cadastrarRole();
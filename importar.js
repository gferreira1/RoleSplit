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

const eventosPraiaDoRosa = [
  {
    id: "role-weekend-rosa-summer-praia-do-rosa-2026",
    nome: "Weekend Rosa Summer - Praia do Rosa",
    data: new Date("2026-12-28T14:00:00").getTime(),
    vagas: 200,
    estado: "SC",
    cidade: "Imbituba",
    local: "Iate Club Ibiraquera (Araçatuba / Praia do Rosa, Imbituba - SC)",
    tipoRole: "Festival",
    refinamento: "Verão / Praia",
    descricao:
      "Quarta edição do festival de verão (28/12/2026 a 02/01/2027, com programação estendida entre 27/12/2026 e 03/01/2027, das 14h às 02h) com shows, atividades de bem-estar e praia. Destaques: Ferrugem e Turma do Pagode (29/12) e Filipe Ret, Maneva, Rael e Bruno Diegues (02/01). Setores: Arena, Área VIP, Camarotes e Mesas. Classificação: 18 anos (ou maiores de 16 acompanhados de responsável). Estacionamento tarifado no local.",
    privado: false,
    imagem: "img/praia.jpg",
    admin: "RoleSplit Admin",
    adminEmail: EMAIL_ADMIN,
    participantes: ["RoleSplit Admin"],
    participantesEmails: [EMAIL_ADMIN],
    gastos: [],
    acertosPagos: [],
    criadoEm: Date.now(),
  },
  {
    id: "role-reveillon-greece-mar-del-rosa-2026",
    nome: "Réveillon Greece (Mar del Rosa) - Praia do Rosa",
    data: new Date("2026-12-31T22:00:00").getTime(),
    vagas: 150,
    estado: "SC",
    cidade: "Imbituba",
    local: "Mar del Rosa Club – Praia do Rosa, Imbituba - SC",
    tipoRole: "Festa",
    refinamento: "Réveillon / Eletrônica",
    descricao:
      "Festa de virada de ano em 31 de dezembro de 2026, a partir das 22h, com line-up incluindo Kolombo, Fran Bortolossi, Nando Sandler e Kauê. Vendas antecipadas via organização/canais oficiais.",
    privado: false,
    imagem: "img/praia.jpg",
    admin: "RoleSplit Admin",
    adminEmail: EMAIL_ADMIN,
    participantes: ["RoleSplit Admin"],
    participantesEmails: [EMAIL_ADMIN],
    gastos: [],
    acertosPagos: [],
    criadoEm: Date.now(),
  },
  {
    id: "role-leo-foguete-tantrarosa-praia-do-rosa-2027",
    nome: "Léo Foguete no TantraRosa - Praia do Rosa",
    data: new Date("2027-01-02T22:00:00").getTime(),
    vagas: 150,
    estado: "SC",
    cidade: "Imbituba",
    local: "TantraRosa – Praia do Rosa, Imbituba - SC",
    tipoRole: "Show",
    refinamento: "Verão / Noturno",
    descricao:
      "Show noturno de Léo Foguete no TantraRosa em 2 de janeiro de 2027, na sequência da virada do ano. Ingressos à venda pelos canais oficiais do evento.",
    privado: false,
    imagem: "img/praia.jpg",
    admin: "RoleSplit Admin",
    adminEmail: EMAIL_ADMIN,
    participantes: ["RoleSplit Admin"],
    participantesEmails: [EMAIL_ADMIN],
    gastos: [],
    acertosPagos: [],
    criadoEm: Date.now(),
  },
  {
    id: "role-luau-tantrarosa-armandinho-praia-do-rosa-2027",
    nome: "Luau TantraRosa com Armandinho - Praia do Rosa",
    data: new Date("2027-01-09T22:00:00").getTime(),
    vagas: 150,
    estado: "SC",
    cidade: "Imbituba",
    local: "TantraRosa – Praia do Rosa, Imbituba - SC",
    tipoRole: "Show",
    refinamento: "Luau / Reggae",
    descricao:
      "Apresentação de Armandinho em formato luau no TantraRosa, no dia 9 de janeiro de 2027, das 22h às 04h. Ingressos à venda pelos canais oficiais do evento.",
    privado: false,
    imagem: "img/praia.jpg",
    admin: "RoleSplit Admin",
    adminEmail: EMAIL_ADMIN,
    participantes: ["RoleSplit Admin"],
    participantesEmails: [EMAIL_ADMIN],
    gastos: [],
    acertosPagos: [],
    criadoEm: Date.now(),
  },
  {
    id: "role-carnaval-2027-praia-do-rosa",
    nome: "Carnaval 2027 na Praia do Rosa",
    data: new Date("2027-02-05T16:00:00").getTime(),
    vagas: 200,
    estado: "SC",
    cidade: "Imbituba",
    local: "Praia do Rosa – Imbituba - SC",
    tipoRole: "Festa",
    refinamento: "Carnaval / Praia",
    descricao:
      "Quatro dias de programação festiva e musical para o Carnaval 2027 na Praia do Rosa, de 5 a 8 de fevereiro de 2027. Vendas antecipadas abertas.",
    privado: false,
    imagem: "img/praia.jpg",
    admin: "RoleSplit Admin",
    adminEmail: EMAIL_ADMIN,
    participantes: ["RoleSplit Admin"],
    participantesEmails: [EMAIL_ADMIN],
    gastos: [],
    acertosPagos: [],
    criadoEm: Date.now(),
  },
];

async function cadastrarRolesPraiaDoRosa() {
  try {
    await signInWithEmailAndPassword(auth, EMAIL_ADMIN, SENHA_ADMIN);

    for (const evento of eventosPraiaDoRosa) {
      await setDoc(doc(db, "roles", evento.id), evento);
      console.log(`✅ Cadastrado: ${evento.nome} (${evento.id})`);
    }

    console.log(`🎉 Concluído! ${eventosPraiaDoRosa.length} eventos da Praia do Rosa salvos no Firestore.`);
  } catch (error) {
    console.error("❌ Erro ao cadastrar eventos da Praia do Rosa:", error);
  }
}

cadastrarRolesPraiaDoRosa();

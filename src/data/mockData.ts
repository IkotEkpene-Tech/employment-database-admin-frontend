export interface Registration {
  id: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  phone: string;
  email: string;
  ward: string;
  village: string;
  qualification: string;
  skills: string[];
  gender: string;
  dateOfBirth: string;
  maritalStatus: string;
  employmentStatus: string;
  address: string;
  stateOfOrigin: string;
  lga: string;
  villageHeadName: string;
  villageHeadVerified: boolean;
  registrationDate: string;
  nin?: string;
}

export const wards = [
  "Ikot Ekpene Urban I",
  "Ikot Ekpene Urban II",
  "Abiakpo Ikot Essien",
  "Ikot Abia Idem",
  "Ikot Esse",
  "Odoro Ikpe",
  "Ikot Ekpene Urban III",
  "Ikot Osurua",
  "Ika Annang",
  "Utu Ikpe",
];

export const villagesByWard: Record<string, string[]> = {
  "Ikot Ekpene Urban I": ["Ikot Ebo", "Ikot Ntuen", "Afia Nsit", "Ikot Akpan Esa"],
  "Ikot Ekpene Urban II": ["Ikot Udofia", "Ikot Ekwere", "Ikot Obot", "Urua Inyang"],
  "Abiakpo Ikot Essien": ["Ikot Essien", "Abiakpo", "Ikot Okon", "Ikot Enwang"],
  "Ikot Abia Idem": ["Ikot Abia", "Idem", "Ikot Uso", "Ikot Ekpe"],
  "Ikot Esse": ["Ikot Esse I", "Ikot Esse II", "Ikot Udo", "Mbiabong"],
  "Odoro Ikpe": ["Odoro Ikpe I", "Odoro Ikpe II", "Ikot Ekang", "Ikot Obong"],
  "Ikot Ekpene Urban III": ["Ikot Oku", "Anua Obio", "Ikot Idim", "Ikot Abasi"],
  "Ikot Osurua": ["Ikot Osurua I", "Ikot Osurua II", "Ikot Akpa Nkuk", "Ikot Idem"],
  "Ika Annang": ["Ika I", "Ika II", "Ikot Nseyen", "Ikot Akpan"],
  "Utu Ikpe": ["Utu Ikpe I", "Utu Ikpe II", "Ikot Ukpong", "Ikot Inyene"],
};

export const qualifications = [
  "None",
  "Primary School",
  "SSCE/WAEC",
  "OND",
  "HND",
  "BSc/BA",
  "MSc/MA",
  "PhD",
  "Trade Certificate",
  "Professional Certificate",
];

const firstNames = ["Aniekan", "Emem", "Iniobong", "Ubong", "Mfoniso", "Ekaette", "Nsikak", "Abasifreke", "Idorenyin", "Ofonime", "Uduak", "Imaobong", "Ekemini", "Akaninyene", "Mkpoikanke"];
const lastNames = ["Udoh", "Etuk", "Akpan", "Bassey", "Okon", "Effiong", "Inyang", "Essien", "Umoh", "Edet", "Udo", "Nkang", "Ekpo", "Eka", "Ukpong"];
const skillsList = ["Farming", "Trading", "Tailoring", "Carpentry", "Welding", "Catering", "Hairdressing", "Driving", "Computer Skills", "Plumbing", "Electrical Work", "Masonry", "Fishing", "Teaching", "Nursing"];

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateRegistration(id: number): Registration {
  const ward = randomFrom(wards);
  const villages = villagesByWard[ward];
  const firstName = randomFrom(firstNames);
  const lastName = randomFrom(lastNames);
  const numSkills = Math.floor(Math.random() * 3) + 1;
  const skills = Array.from({ length: numSkills }, () => randomFrom(skillsList)).filter((v, i, a) => a.indexOf(v) === i);

  return {
    id: `REG-${String(id).padStart(4, "0")}`,
    firstName,
    lastName,
    middleName: Math.random() > 0.5 ? randomFrom(firstNames) : undefined,
    phone: `080${Math.floor(10000000 + Math.random() * 90000000)}`,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${id}@email.com`,
    ward,
    village: randomFrom(villages),
    qualification: randomFrom(qualifications),
    skills,
    gender: Math.random() > 0.5 ? "Male" : "Female",
    dateOfBirth: `${1980 + Math.floor(Math.random() * 25)}-${String(Math.floor(Math.random() * 12) + 1).padStart(2, "0")}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, "0")}`,
    maritalStatus: randomFrom(["Single", "Married", "Divorced", "Widowed"]),
    employmentStatus: randomFrom(["Unemployed", "Underemployed", "Seeking Better Opportunity"]),
    address: `${Math.floor(1 + Math.random() * 99)} ${randomFrom(["Abak Road", "Uyo Road", "Aba Road", "Calabar Street", "Oron Road"])}`,
    stateOfOrigin: "Akwa Ibom",
    lga: "Ikot Ekpene",
    villageHeadName: `Chief ${randomFrom(firstNames)} ${randomFrom(lastNames)}`,
    villageHeadVerified: Math.random() > 0.3,
    registrationDate: `2025-${String(Math.floor(Math.random() * 12) + 1).padStart(2, "0")}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, "0")}`,
    nin: Math.random() > 0.4 ? `${Math.floor(10000000000 + Math.random() * 90000000000)}` : undefined,
  };
}

export const mockRegistrations: Registration[] = Array.from({ length: 87 }, (_, i) => generateRegistration(i + 1));

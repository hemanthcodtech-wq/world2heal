import type { Locale } from "./site";

export interface Treatment {
  slug: string;
  featured: boolean;
  category: "surgical" | "medical" | "diagnostic" | "specialty";
  iconName: string;
  image?: string;
  title: Record<Locale, string>;
  shortDesc: Record<Locale, string>;
  overview: Record<Locale, string>;
  procedures: Record<Locale, string[]>;
  hospitalReviewInfo: Record<Locale, string>;
  faqs: Record<Locale, { q: string; a: string }[]>;
}

export const TREATMENTS: Treatment[] = [
  {
    slug: "cardiology",
    featured: true,
    category: "surgical",
    iconName: "HeartPulse",
    image: "/images/treatments/cardiology.jpg",
    title: { pt: "Cardiologia", en: "Cardiology" },
    shortDesc: {
      pt: "Coordenação de cuidados cardíacos avançados, intervenções e cirurgia cardiovascular na Índia.",
      en: "Coordination for advanced cardiac care, interventions, and cardiovascular surgery in India.",
    },
    overview: {
      pt: "Apoiamos pacientes que procuram avaliação cardiológica especializada, procedimentos minimamente invasivos e cirurgia cardíaca em hospitais selecionados na Índia.",
      en: "We support patients seeking specialist cardiac evaluation, minimally invasive procedures, and heart surgery at selected hospitals in India.",
    },
    procedures: {
      pt: ["Angiografia e Angioplastia Coronária", "Cirurgia de Bypass (CABG)", "Substituição ou Reparação Valvular", "Implante de Pacemaker"],
      en: ["Coronary Angiography & Angioplasty", "Bypass Surgery (CABG)", "Valve Replacement or Repair", "Pacemaker Implantation"],
    },
    hospitalReviewInfo: {
      pt: "Os relatórios médicos disponíveis são encaminhados para equipas de cardiologia para parecer clínico e estimativa de custos.",
      en: "Available medical reports are shared with cardiology teams for clinical review and treatment estimates.",
    },
    faqs: {
      pt: [
        { q: "Que documentos são úteis para avaliação cardiológica?", a: "Ecocardiograma recente, relatório de angiografia (se disponível) e resumo clínico atualizado." },
        { q: "Quanto tempo dura a estadia habitual?", a: "Depende da avaliação clínica; a equipa hospitalar fornece uma estimativa após análise do caso." },
      ],
      en: [
        { q: "Which documents are helpful for a cardiology review?", a: "Recent echocardiogram, angiography report (if available), and an updated clinical summary." },
        { q: "How long is a typical stay?", a: "It depends on clinical assessment; the hospital team provides an estimate after reviewing your case." },
      ],
    },
  },
  {
    slug: "oncology",
    featured: true,
    category: "medical",
    iconName: "ShieldPlus",
    image: "/images/treatments/oncology.jpg",
    title: { pt: "Oncologia", en: "Oncology" },
    shortDesc: {
      pt: "Acesso coordenado a equipas multidisciplinares de oncologia médica, cirúrgica e radioterapia.",
      en: "Coordinated access to multidisciplinary medical, surgical, and radiation oncology teams.",
    },
    overview: {
      pt: "Facilitamos o contacto com centros oncológicos multidisciplinares na Índia para segunda opinião, estadiamento e planeamento terapêutico.",
      en: "We facilitate connection with multidisciplinary oncology centres in India for second opinions, staging, and treatment planning.",
    },
    procedures: {
      pt: ["Oncologia Médica e Quimioterapia", "Cirurgia Oncológica", "Radioterapia de Precisão", "Terapia Alvo e Imunoterapia"],
      en: ["Medical Oncology & Chemotherapy", "Surgical Oncology", "Precision Radiation Therapy", "Targeted Therapy & Immunotherapy"],
    },
    hospitalReviewInfo: {
      pt: "Os casos oncológicos são analisados por juntas médicas multidisciplinares para definir opções e etapas.",
      en: "Oncology cases are reviewed by multidisciplinary tumour boards to outline options and next steps.",
    },
    faqs: {
      pt: [
        { q: "Posso solicitar uma segunda opinião oncológica?", a: "Sim, coordenamos a revisão de biópsias e exames de imagem com especialistas." },
      ],
      en: [
        { q: "Can I request an oncology second opinion?", a: "Yes, we coordinate the review of biopsy reports and imaging with specialists." },
      ],
    },
  },
  {
    slug: "orthopaedics",
    featured: true,
    category: "surgical",
    iconName: "Bone",
    image: "/images/treatments/orthopaedics.jpg",
    title: { pt: "Ortopedia", en: "Orthopaedics" },
    shortDesc: {
      pt: "Substituição articular, cirurgia da coluna e reabilitação ortopédica especializada.",
      en: "Joint replacement, spine surgery, and specialist orthopaedic rehabilitation.",
    },
    overview: {
      pt: "Coordenamos consultas e cirurgias ortopédicas para recuperação de mobilidade, incluindo próteses de joelho e anca.",
      en: "We coordinate orthopaedic consultations and surgeries for mobility recovery, including knee and hip replacements.",
    },
    procedures: {
      pt: ["Artroplastia Total do Joelho", "Artroplastia da Anca", "Cirurgia da Coluna Vertebral", "Medicina Desportiva e Artroscopia"],
      en: ["Total Knee Replacement", "Hip Replacement", "Spine Surgery", "Sports Medicine & Arthroscopy"],
    },
    hospitalReviewInfo: {
      pt: "Radiografias e ressonâncias magnéticas ajudam o cirurgião ortopédico a preparar o plano cirúrgico.",
      en: "X-rays and MRI scans help the orthopaedic surgeon prepare the surgical plan.",
    },
    faqs: {
      pt: [
        { q: "A fisioterapia pós-operatória é coordenada?", a: "Sim, os hospitais incluem orientação de reabilitação inicial antes do regresso." },
      ],
      en: [
        { q: "Is post-operative physiotherapy coordinated?", a: "Yes, hospitals include initial rehabilitation guidance before your return." },
      ],
    },
  },
  {
    slug: "neurosciences",
    featured: true,
    category: "surgical",
    iconName: "Brain",
    image: "/images/treatments/neurosciences.jpg",
    title: { pt: "Neurociências", en: "Neurosciences" },
    shortDesc: {
      pt: "Neurologia e neurocirurgia para condições cerebrais, nervosas e da coluna vertebral.",
      en: "Neurology and neurosurgery for brain, nerve, and spinal conditions.",
    },
    overview: {
      pt: "Ligamos pacientes a departamentos de neurociências equipados com imagiologia avançada e neurocirurgia de precisão.",
      en: "We connect patients with neuroscience departments equipped with advanced imaging and precision neurosurgery.",
    },
    procedures: {
      pt: ["Neurocirurgia Craniana", "Cirurgia Minimamente Invasiva da Coluna", "Avaliação de Epilepsia", "Reabilitação Neurológica"],
      en: ["Cranial Neurosurgery", "Minimally Invasive Spine Surgery", "Epilepsy Evaluation", "Neurological Rehabilitation"],
    },
    hospitalReviewInfo: {
      pt: "Exames de RM ou TC recentes são essenciais para a avaliação inicial pela equipa de neurociências.",
      en: "Recent MRI or CT scans are essential for initial review by the neurosciences team.",
    },
    faqs: {
      pt: [
        { q: "Como envio exames de imagem?", a: "Após o contacto inicial e consentimento, indicamos o canal seguro para partilha." },
      ],
      en: [
        { q: "How do I share imaging scans?", a: "After initial contact and consent, we provide the secure channel for sharing." },
      ],
    },
  },
  {
    slug: "nephrology",
    featured: true,
    category: "medical",
    iconName: "Activity",
    image: "/images/treatments/nephrology.jpg",
    title: { pt: "Nefrologia", en: "Nephrology" },
    shortDesc: {
      pt: "Avaliação renal especializada, diálise e coordenação de transplante renal.",
      en: "Specialist kidney evaluation, dialysis support, and kidney transplant coordination.",
    },
    overview: {
      pt: "Apoiamos pacientes com doença renal crónica na procura de avaliação nefrológica e opções terapêuticas na Índia.",
      en: "We support patients with chronic kidney conditions seeking nephrology evaluation and treatment options in India.",
    },
    procedures: {
      pt: ["Avaliação Nefrológica Completa", "Hemodiálise de Apoio", "Avaliação para Transplante Renal", "Gestão de Hipertensão Renal"],
      en: ["Comprehensive Nephrology Evaluation", "Supportive Haemodialysis", "Kidney Transplant Evaluation", "Renal Hypertension Management"],
    },
    hospitalReviewInfo: {
      pt: "Análises laboratoriais recentes e histórico de diálise são revistos pela equipa de nefrologia.",
      en: "Recent lab results and dialysis history are reviewed by the nephrology team.",
    },
    faqs: {
      pt: [
        { q: "Existem requisitos legais para transplante?", a: "Sim, todos os procedimentos seguem rigorosamente a legislação médica indiana e internacional." },
      ],
      en: [
        { q: "Are there legal requirements for transplants?", a: "Yes, all procedures strictly follow Indian and international medical regulations." },
      ],
    },
  },
  {
    slug: "urology",
    featured: true,
    category: "surgical",
    iconName: "Stethoscope",
    title: { pt: "Urologia", en: "Urology" },
    shortDesc: {
      pt: "Cuidados urológicos, cirurgia robótica e tratamento de cálculos renais.",
      en: "Urological care, robotic-assisted surgery, and kidney stone treatment.",
    },
    overview: {
      pt: "Coordenamos consultas urológicas para condições da próstata, vias urinárias e cálculos renais com técnicas modernas.",
      en: "We coordinate urology consultations for prostate, urinary tract, and kidney stone conditions using modern techniques.",
    },
    procedures: {
      pt: ["Cirurgia de Cálculos Renais a Laser", "Tratamento da Próstata", "Urologia Reconstrutiva", "Uro-Oncologia"],
      en: ["Laser Kidney Stone Surgery", "Prostate Treatment", "Reconstructive Urology", "Uro-Oncology"],
    },
    hospitalReviewInfo: {
      pt: "Ecografias e análises de PSA ou função renal orientam a avaliação urológica.",
      en: "Ultrasounds and PSA or kidney function tests guide the urological evaluation.",
    },
    faqs: {
      pt: [
        { q: "Os procedimentos são minimamente invasivos?", a: "Muitos tratamentos urológicos utilizam técnicas endoscópicas ou a laser, consoante indicação médica." },
      ],
      en: [
        { q: "Are procedures minimally invasive?", a: "Many urological treatments use endoscopic or laser techniques, depending on medical indication." },
      ],
    },
  },
  {
    slug: "gastroenterology",
    featured: true,
    category: "medical",
    iconName: "Microscope",
    title: { pt: "Gastroenterologia", en: "Gastroenterology" },
    shortDesc: {
      pt: "Diagnóstico e tratamento de doenças digestivas, hepáticas e biliares.",
      en: "Diagnosis and treatment of digestive, liver, and biliary conditions.",
    },
    overview: {
      pt: "Facilitamos o acesso a especialistas em gastroenterologia e hepatologia para investigação clínica e cirurgia digestiva.",
      en: "We facilitate access to gastroenterology and hepatology specialists for clinical investigation and digestive surgery.",
    },
    procedures: {
      pt: ["Endoscopia e Colonoscopia Avançada", "Hepatologia e Cuidados Hepáticos", "Cirurgia Gastrointestinal", "Tratamento de Doença Inflamatória"],
      en: ["Advanced Endoscopy & Colonoscopy", "Hepatology & Liver Care", "Gastrointestinal Surgery", "Inflammatory Bowel Care"],
    },
    hospitalReviewInfo: {
      pt: "Relatórios endoscópicos e análises hepáticas ajudam a equipa médica a planear a consulta.",
      en: "Endoscopy reports and liver panels help the medical team plan the consultation.",
    },
    faqs: {
      pt: [
        { q: "Posso fazer exames diagnósticos na Índia?", a: "Sim, os hospitais realizam exames complementares caso seja necessário atualizar o diagnóstico." },
      ],
      en: [
        { q: "Can diagnostic tests be done in India?", a: "Yes, hospitals perform additional tests if an updated diagnosis is needed." },
      ],
    },
  },
  {
    slug: "fertility-ivf",
    featured: true,
    category: "specialty",
    iconName: "Baby",
    title: { pt: "Fertilidade & FIV", en: "Fertility & IVF" },
    shortDesc: {
      pt: "Medicina reprodutiva ética, confidencial e personalizada para casais.",
      en: "Ethical, confidential, and personalised reproductive medicine for couples.",
    },
    overview: {
      pt: "Coordenamos consultas confidenciais com clínicas de fertilidade na Índia, respeitando a privacidade e necessidades de cada família.",
      en: "We coordinate confidential consultations with fertility clinics in India, respecting each family's privacy and needs.",
    },
    procedures: {
      pt: ["Fertilização In Vitro (FIV)", "Inseminação Intrauterina (IIU)", "Avaliação de Fertilidade Masculina e Feminina", "Preservação da Fertilidade"],
      en: ["In Vitro Fertilisation (IVF)", "Intrauterine Insemination (IUI)", "Male & Female Fertility Assessment", "Fertility Preservation"],
    },
    hospitalReviewInfo: {
      pt: "Avaliações hormonais e exames prévios permitem ao especialista sugerir o protocolo adequado.",
      en: "Hormonal profiles and prior tests allow the specialist to suggest an appropriate protocol.",
    },
    faqs: {
      pt: [
        { q: "O processo é confidencial?", a: "Sim, toda a coordenação é tratada com rigorosa discrição e privacidade." },
      ],
      en: [
        { q: "Is the process confidential?", a: "Yes, all coordination is handled with strict discretion and privacy." },
      ],
    },
  },
  {
    slug: "ophthalmology",
    featured: false,
    category: "specialty",
    iconName: "Eye",
    title: { pt: "Oftalmologia", en: "Ophthalmology" },
    shortDesc: {
      pt: "Cirurgia de catarata, retina, glaucoma e cuidados oculares especializados.",
      en: "Cataract surgery, retina care, glaucoma, and specialist eye treatments.",
    },
    overview: {
      pt: "Apoiamos pacientes que procuram cirurgia ocular avançada e avaliação oftalmológica detalhada na Índia.",
      en: "We support patients seeking advanced eye surgery and detailed ophthalmological evaluation in India.",
    },
    procedures: {
      pt: ["Cirurgia de Catarata", "Tratamento da Retina", "Gestão de Glaucoma", "Cirurgia Refrativa"],
      en: ["Cataract Surgery", "Retina Treatment", "Glaucoma Management", "Refractive Surgery"],
    },
    hospitalReviewInfo: {
      pt: "Relatórios oftalmológicos recentes ajudam a estimar a duração e o plano de cuidados.",
      en: "Recent eye reports help estimate duration and the care plan.",
    },
    faqs: {
      pt: [
        { q: "Quanto tempo leva a recuperação ocular?", a: "Varia conforme o procedimento; o oftalmologista indicará o período de acompanhamento." },
      ],
      en: [
        { q: "How long is eye recovery?", a: "It varies by procedure; the ophthalmologist will advise on the follow-up period." },
      ],
    },
  },
  {
    slug: "paediatrics",
    featured: false,
    category: "medical",
    iconName: "Smile",
    title: { pt: "Pediatria", en: "Paediatrics" },
    shortDesc: {
      pt: "Cuidados pediátricos especializados e apoio dedicado às famílias.",
      en: "Specialist paediatric care with dedicated support for families.",
    },
    overview: {
      pt: "Coordenamos o acesso a pediatras e subespecialistas pediátricos na Índia com acompanhamento próximo para pais e crianças.",
      en: "We coordinate access to paediatricians and paediatric subspecialists in India with close support for parents and children.",
    },
    procedures: {
      pt: ["Cardiologia Pediátrica", "Neurologia Pediátrica", "Cirurgia Pediátrica", "Avaliação Pediátrica Geral"],
      en: ["Paediatric Cardiology", "Paediatric Neurology", "Paediatric Surgery", "General Paediatric Evaluation"],
    },
    hospitalReviewInfo: {
      pt: "O histórico pediátrico completo permite à equipa hospitalar preparar a receção adequada.",
      en: "A complete paediatric history allows the hospital team to prepare appropriate reception.",
    },
    faqs: {
      pt: [
        { q: "Os pais podem acompanhar a criança?", a: "Sim, coordenamos viagem e alojamento para os familiares acompanhantes." },
      ],
      en: [
        { q: "Can parents accompany the child?", a: "Yes, we coordinate travel and accommodation for accompanying family members." },
      ],
    },
  },
  {
    slug: "dental-care",
    featured: false,
    category: "specialty",
    iconName: "Sparkles",
    title: { pt: "Medicina Dentária", en: "Dental Care" },
    shortDesc: {
      pt: "Implantologia, reabilitação oral e estética dentária.",
      en: "Implantology, oral rehabilitation, and restorative dentistry.",
    },
    overview: {
      pt: "Facilitamos consultas em clínicas dentárias modernas na Índia para reabilitação oral e implantes.",
      en: "We facilitate appointments at modern dental clinics in India for oral rehabilitation and implants.",
    },
    procedures: {
      pt: ["Implantes Dentários", "Coroas e Próteses", "Cirurgia Maxilofacial", "Reabilitação Oral Completa"],
      en: ["Dental Implants", "Crowns & Prosthetics", "Maxillofacial Surgery", "Full Oral Rehabilitation"],
    },
    hospitalReviewInfo: {
      pt: "Uma radiografia panorâmica recente ajuda a planear o número de visitas necessárias.",
      en: "A recent panoramic X-ray helps plan the number of visits required.",
    },
    faqs: {
      pt: [
        { q: "É possível combinar com outras consultas?", a: "Sim, podemos coordenar a agenda conforme a sua disponibilidade." },
      ],
      en: [
        { q: "Can it be combined with other consultations?", a: "Yes, we can coordinate the schedule around your availability." },
      ],
    },
  },
  {
    slug: "general-surgery",
    featured: false,
    category: "surgical",
    iconName: "Scissors",
    title: { pt: "Cirurgia Geral", en: "General Surgery" },
    shortDesc: {
      pt: "Cirurgia laparoscópica, hérnias, vesícula e procedimentos gerais.",
      en: "Laparoscopic surgery, hernia repair, gallbladder, and general procedures.",
    },
    overview: {
      pt: "Coordenamos avaliações cirúrgicas para procedimentos eletivos com foco em técnicas minimamente invasivas.",
      en: "We coordinate surgical evaluations for elective procedures with a focus on minimally invasive techniques.",
    },
    procedures: {
      pt: ["Cirurgia Laparoscópica", "Reparação de Hérnias", "Colecistectomia", "Cirurgia Endócrina"],
      en: ["Laparoscopic Surgery", "Hernia Repair", "Cholecystectomy", "Endocrine Surgery"],
    },
    hospitalReviewInfo: {
      pt: "Exames pré-operatórios e histórico clínico são analisados antes da confirmação da viagem.",
      en: "Pre-operative tests and clinical history are reviewed before travel confirmation.",
    },
    faqs: {
      pt: [
        { q: "Recebo uma estimativa antes de viajar?", a: "Sim, partilhamos a estimativa hospitalar antes da sua decisão." },
      ],
      en: [
        { q: "Do I receive an estimate before travelling?", a: "Yes, we share the hospital estimate before you decide." },
      ],
    },
  },
  {
    slug: "diagnostics",
    featured: false,
    category: "diagnostic",
    iconName: "ScanSearch",
    image: "/images/treatments/diagnostics.jpg",
    title: { pt: "Diagnóstico Avançado", en: "Diagnostics" },
    shortDesc: {
      pt: "Check-ups executivos, imagiologia avançada e rastreios completos.",
      en: "Executive health check-ups, advanced imaging, and comprehensive screening.",
    },
    overview: {
      pt: "Organizamos pacotes de diagnóstico e check-up médico abrangente em hospitais selecionados na Índia.",
      en: "We organise comprehensive diagnostic and medical check-up packages at selected hospitals in India.",
    },
    procedures: {
      pt: ["Check-up Preventivo Completo", "PET-CT e Ressonância Magnética", "Painéis Cardíacos e Metabólicos", "Rastreio Oncológico"],
      en: ["Comprehensive Preventive Check-up", "PET-CT & MRI Imaging", "Cardiac & Metabolic Panels", "Oncology Screening"],
    },
    hospitalReviewInfo: {
      pt: "Os resultados são entregues com relatório médico e orientação de seguimento.",
      en: "Results are delivered with a medical report and follow-up guidance.",
    },
    faqs: {
      pt: [
        { q: "Quanto tempo demora um check-up completo?", a: "Geralmente entre 1 a 2 dias, dependendo dos exames incluídos." },
      ],
      en: [
        { q: "How long does a full check-up take?", a: "Typically 1 to 2 days, depending on the included tests." },
      ],
    },
  },
  {
    slug: "second-opinions",
    featured: false,
    category: "diagnostic",
    iconName: "FileCheck2",
    image: "/images/treatments/second-opinions.jpg",
    title: { pt: "Segundas Opiniões", en: "Second Opinions" },
    shortDesc: {
      pt: "Revisão médica independente por especialistas antes de decidir viajar.",
      en: "Independent specialist medical review before you decide to travel.",
    },
    overview: {
      pt: "Ajudamos a obter pareceres médicos de especialistas na Índia para esclarecer diagnósticos e opções terapêuticas.",
      en: "We help obtain specialist medical opinions in India to clarify diagnoses and treatment options.",
    },
    procedures: {
      pt: ["Revisão de Relatórios Clínicos", "Teleconsulta Informativa", "Comparação de Opções Hospitalares", "Plano de Viagem Condicional"],
      en: ["Clinical Report Review", "Informational Teleconsultation", "Hospital Option Comparison", "Conditional Travel Planning"],
    },
    hospitalReviewInfo: {
      pt: "O parecer baseia-se exclusivamente nos documentos médicos fornecidos pelo paciente.",
      en: "The opinion is based strictly on the medical documents provided by the patient.",
    },
    faqs: {
      pt: [
        { q: "Sou obrigado a viajar após a segunda opinião?", a: "Não. A decisão de viajar é sempre sua e da sua família." },
      ],
      en: [
        { q: "Am I obligated to travel after a second opinion?", a: "No. The decision to travel is always yours and your family's." },
      ],
    },
  },
];

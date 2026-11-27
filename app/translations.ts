const ANATOMY_TRANSLATIONS: Record<string, string> = {
  // Organes
  "heart": "Cœur",
  "brain": "Encéphale",
  "liver": "Foie",
  "stomach": "Estomac",
  "spleen": "Rate",
  "pancreas": "Pancréas",
  "urinary bladder": "Vessie",
  "trachea": "Trachée",
  "lungs": "Poumons",
  "kidney": "Rein",
  "small intestine": "Intestin grêle",
  "large intestine": "Gros intestin",
  "esophagus": "Œsophage",
  "gallbladder": "Vésicule biliaire",
  "thyroid gland": "Glande thyroïde",
  "adrenal gland": "Glande surrénale",
  "prostate": "Prostate",
  "testis": "Testicule",
  "tongue": "Langue",
  "eye": "Œil",
  "ear": "Oreille",
  "skin": "Peau",

  // Squelette
  "skull": "Crâne",
  "femur": "Fémur",
  "humerus": "Humérus",
  "tibia": "Tibia",
  "fibula": "Fibula",
  "patella": "Patella",
  "sternum": "Sternum",
  "rib": "Côte",
  "ribs": "Côtes",
  "clavicle": "Clavicule",
  "scapula": "Scapula",
  "pelvis": "Bassin",
  "vertebra": "Vertèbre",
  "vertebrae": "Vertèbres",
  "mandible": "Mandibule",
  "maxilla": "Maxillaire",
  "radius": "Radius",
  "ulna": "Ulna",
  "sacrum": "Sacrum",
  "coccyx": "Coccyx",

  // Muscles
  "muscle": "Muscle",
  "biceps": "Biceps brachial",
  "triceps": "Triceps brachial",
  "diaphragm": "Diaphragme",
  "deltoid": "Deltoïde",
  "masseter": "Masséter",
  "quadriceps": "Quadriceps",
  "gastrocnemius": "Gastrocnémien",
  "soleus": "Soléaire",

  // Système nerveux
  "spinal cord": "Moelle épinière",
  "cerebellum": "Cervelet",
  "cerebrum": "Cerveau",
  "brainstem": "Tronc cérébral",
  "optic nerve": "Nerf optique",
  "sciatic nerve": "Nerf sciatique",
  "vagus nerve": "Nerf vague",

  // Système cardiovasculaire
  "aorta": "Aorte",
  "artery": "Artère",
  "vein": "Veine",
  "vena cava": "Veine cave",
  "pulmonary artery": "Artère pulmonaire",
  "pulmonary vein": "Veine pulmonaire",

  // Appareil respiratoire
  "bronchus": "Bronche",
  "bronchi": "Bronches",
  "larynx": "Larynx",
  "pharynx": "Pharynx",
  "nasal cavity": "Cavité nasale",

  // Appareil digestif
  "duodenum": "Duodénum",
  "jejunum": "Jéjunum",
  "ileum": "Iléon",
  "appendix": "Appendice",
  "rectum": "Rectum",
  "anus": "Anus",

  // Appareil urinaire
  "ureter": "Uretère",
  "urethra": "Urètre",

  // Termes généraux
  "left": "Gauche",
  "right": "Droit",
  "upper": "Supérieur",
  "lower": "Inférieur",
  "anterior": "Antérieur",
  "posterior": "Postérieur",
  "medial": "Médial",
  "lateral": "Latéral"
};

export function translateAnatomyName(name: string): string {
  const normalized = name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");

  return ANATOMY_TRANSLATIONS[normalized] ?? name;
}

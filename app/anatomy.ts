export type SystemId =
  | 'skeletal'
  | 'muscular'
  | 'arterial'
  | 'venous'
  | 'nervous'
  | 'digestive'
  | 'respiratory'
  | 'urinary'
  | 'reproductive'
  | 'lymphatic'
  | 'endocrine'
  | 'integumentary'
  | 'connective'
  | 'sensory'
  | 'cardiac';

export const SYSTEMS: {
  id: SystemId;
  name: string;
  color: string;
  description: string;
}[] = [
  {
    id: 'skeletal',
    name: 'Système squelettique',
    color: '#e2d9ba',
    description: 'Les os constituent la charpente du corps. Ils soutiennent le corps, protègent les organes et offrent des points d’insertion aux muscles. Le tissu osseux stocke également des minéraux et participe à la production des cellules sanguines.'
  },
  {
    id: 'muscular',
    name: 'Système musculaire',
    color: '#a85b50',
    description: 'Les muscles squelettiques produisent les mouvements en exerçant une traction sur leurs insertions. Avec les tendons, ils mobilisent les articulations, stabilisent la posture et produisent de la chaleur.'
  },
  {
    id: 'cardiac',
    name: 'Cœur',
    color: '#b96760',
    description: 'Le cœur est un organe musculaire creux composé de quatre cavités. Ses valves assurent la circulation du sang dans un seul sens, à travers la circulation pulmonaire et la circulation systémique.'
  },
  {
    id: 'sensory',
    name: 'Organes des sens',
    color: '#b0c8ce',
    description: 'Ces structures interviennent dans les sens spéciaux, notamment la vision, l’audition et l’équilibre. Leurs tissus spécialisés détectent les stimuli et transmettent les informations au système nerveux.'
  },
  {
    id: 'arterial',
    name: 'Système artériel',
    color: '#c05245',
    description: 'Les artères transportent le sang depuis le cœur vers les organes et les tissus. Dans la circulation pulmonaire, les artères pulmonaires transportent le sang vers les poumons.'
  },
  {
    id: 'venous',
    name: 'Système veineux',
    color: '#527c9f',
    description: 'Les veines ramènent le sang vers le cœur. Les réseaux veineux superficiels et profonds recueillent le sang des tissus. Les veines pulmonaires ramènent le sang oxygéné des poumons vers le cœur.'
  },
  {
    id: 'nervous',
    name: 'Système nerveux',
    color: '#d8b565',
    description: 'Le cerveau, la moelle épinière et les nerfs périphériques assurent la réception, le traitement et la transmission des informations nerveuses. Ils interviennent dans la sensibilité, la motricité, la coordination et la régulation des fonctions de l’organisme.'
  },
  {
    id: 'respiratory',
    name: 'Système respiratoire',
    color: '#b98991',
    description: 'Les voies respiratoires conduisent l’air jusqu’aux poumons. Les échanges gazeux permettent le passage de l’oxygène et du dioxyde de carbone entre l’air alvéolaire et le sang.'
  },
  {
    id: 'digestive',
    name: 'Système digestif',
    color: '#b8916b',
    description: 'Le tube digestif assure la digestion des aliments, l’absorption des nutriments et de l’eau, ainsi que la progression des déchets. Les organes annexes participent à la digestion grâce à la bile et aux enzymes digestives.'
  },
  {
    id: 'urinary',
    name: 'Système urinaire',
    color: '#b47961',
    description: 'Les reins filtrent le sang et participent à la régulation de l’équilibre hydrique, électrolytique et acido-basique. L’urine passe ensuite par les uretères vers la vessie, puis est évacuée par l’urètre.'
  },
  {
    id: 'lymphatic',
    name: 'Système lymphatique',
    color: '#879f7c',
    description: 'Les vaisseaux lymphatiques récupèrent l’excès de liquide interstitiel et le ramènent dans la circulation sanguine. Les ganglions lymphatiques et les autres organes lymphoïdes participent à la défense immunitaire.'
  },
  {
    id: 'endocrine',
    name: 'Système endocrinien',
    color: '#c5a09a',
    description: 'Les glandes endocrines libèrent des hormones dans le sang. Ces hormones régulent notamment le métabolisme, la croissance, la réponse au stress et la reproduction.'
  },
  {
    id: 'reproductive',
    name: 'Système reproducteur',
    color: '#bda098',
    description: 'Les structures de l’appareil reproducteur masculin représentées ici interviennent dans la production, la maturation et le transport des spermatozoïdes, ainsi que dans la sécrétion des hormones sexuelles.'
  },
  {
    id: 'integumentary',
    name: 'Système tégumentaire',
    color: '#ba9b7d',
    description: 'Le système tégumentaire comprend principalement la peau et ses annexes. Il constitue une barrière protectrice et participe à la sensibilité et à la régulation de la température corporelle.'
  },
  {
    id: 'connective',
    name: 'Tissus conjonctifs',
    color: '#aec3bb',
    description: 'Le cartilage, les ligaments et les autres tissus conjonctifs assurent le soutien, la liaison et la séparation des structures anatomiques. Ils contribuent notamment à la stabilité des articulations.'
  },
];

export interface Part {
  id: string;
  name: string;
  conceptId: string;
  system: SystemId;
  chunk: number;
  positions: number;
  normals: number;
  indices: number;
  vertexCount: number;
  indexCount: number;
  bounds: [number[], number[]];
}

export interface Concept {
  id: string;
  name: string;
  elements: string[];
}

export interface Atlas {
  version: string;
  sex?: 'male';
  source?: string;
  scope?: string;
  parts: Part[];
  concepts: Concept[];
  chunks: {
    url: string;
    bytes: number;
    gzip?: string;
    gzipBytes?: number;
  }[];
  triangles: number;
}

export type View = 'three-quarter' | 'front' | 'back' | 'side';

export interface SceneState {
  inspectorOpen?: boolean;
  explode: number;
  visible: SystemId[];
  selected: string[];
  isolate: boolean;
  view: View;
  rotate: boolean;
  reset: number;
}

export const DEFAULT_VISIBLE: SystemId[] = [
  'cardiac',
  'sensory',
  'skeletal',
  'muscular',
  'arterial',
  'venous',
  'nervous',
  'respiratory',
  'digestive',
  'urinary',
  'lymphatic',
  'endocrine',
  'reproductive',
  'connective'
];

export const EXPLANATIONS: Record<string, string> = {
  'heart': 'Le cœur est un organe musculaire creux situé dans le thorax. Sa partie droite propulse le sang vers les poumons, tandis que sa partie gauche assure la circulation sanguine dans l’ensemble de l’organisme.',

  'cœur': 'Le cœur est un organe musculaire creux situé dans le thorax. Sa partie droite propulse le sang vers les poumons, tandis que sa partie gauche assure la circulation sanguine dans l’ensemble de l’organisme.',

  'liver': 'Le foie est un volumineux organe situé principalement dans la partie supérieure droite de l’abdomen, sous le diaphragme. Il participe au métabolisme des nutriments, produit la bile et synthétise de nombreuses protéines plasmatiques.',

  'foie': 'Le foie est un volumineux organe situé principalement dans la partie supérieure droite de l’abdomen, sous le diaphragme. Il participe au métabolisme des nutriments, produit la bile et synthétise de nombreuses protéines plasmatiques.',

  'brain': 'L’encéphale est le centre de commande du système nerveux. Ses différentes régions interviennent dans la perception, la motricité, la mémoire, le langage et la régulation des fonctions de l’organisme.',

  'encéphale': 'L’encéphale est le centre de commande du système nerveux. Ses différentes régions interviennent dans la perception, la motricité, la mémoire, le langage et la régulation des fonctions de l’organisme.',

  'stomach': 'L’estomac est un organe musculaire creux situé entre l’œsophage et l’intestin grêle. Il assure le stockage et le brassage des aliments ainsi que leur digestion grâce à l’acidité gastrique et aux enzymes.',

  'estomac': 'L’estomac est un organe musculaire creux situé entre l’œsophage et l’intestin grêle. Il assure le stockage et le brassage des aliments ainsi que leur digestion grâce à l’acidité gastrique et aux enzymes.',

  'spleen': 'La rate est un organe lymphoïde situé dans la partie supérieure gauche de l’abdomen. Elle filtre le sang, élimine les cellules sanguines vieillissantes et participe aux réponses immunitaires.',

  'rate': 'La rate est un organe lymphoïde situé dans la partie supérieure gauche de l’abdomen. Elle filtre le sang, élimine les cellules sanguines vieillissantes et participe aux réponses immunitaires.',

  'pancreas': 'Le pancréas est un organe abdominal possédant une fonction exocrine et une fonction endocrine. Il sécrète des enzymes digestives et des hormones, notamment l’insuline et le glucagon.',

  'pancréas': 'Le pancréas est un organe abdominal possédant une fonction exocrine et une fonction endocrine. Il sécrète des enzymes digestives et des hormones, notamment l’insuline et le glucagon.',

  'urinary bladder': 'La vessie est un réservoir musculaire situé dans le pelvis. Elle stocke temporairement l’urine provenant des reins par l’intermédiaire des uretères.',

  'vessie': 'La vessie est un réservoir musculaire situé dans le pelvis. Elle stocke temporairement l’urine provenant des reins par l’intermédiaire des uretères.',

  'trachea': 'La trachée est le conduit aérien qui relie le larynx aux bronches principales. Ses anneaux cartilagineux contribuent au maintien de son ouverture pendant la respiration.',

  'trachée': 'La trachée est le conduit aérien qui relie le larynx aux bronches principales. Ses anneaux cartilagineux contribuent au maintien de son ouverture pendant la respiration.',

  'diaphragm': 'Le diaphragme est un muscle large séparant la cavité thoracique de la cavité abdominale. Sa contraction augmente le volume thoracique et participe à l’inspiration.',

  'diaphragme': 'Le diaphragme est un muscle large séparant la cavité thoracique de la cavité abdominale. Sa contraction augmente le volume thoracique et participe à l’inspiration.'
};

export function explanation(name: string, system: SystemId) {
  const normalized = name
    .toLowerCase()
    .normalize('NFC')
    .trim();

  return (
    EXPLANATIONS[normalized] ??
    SYSTEMS.find(s => s.id === system)?.description ??
    ''
  );
 }

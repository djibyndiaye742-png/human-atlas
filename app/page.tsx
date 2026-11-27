import {flushSync} from 'react-dom';
import {registerAtlasTools} from './agent-tools';
import {useEffect,useMemo,useRef,useState} from 'react';
import {Activity,ArrowUpRight,ChevronRight,Focus,Info,Layers3,Pause,RotateCcw,RotateCw,Search,X} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {Badge} from '@/components/ui/badge';
import {Slider} from '@/components/ui/slider';
import {Switch} from '@/components/ui/switch';
import {Sheet,SheetContent,SheetTitle,SheetDescription} from '@/components/ui/sheet';
import {Combobox,ComboboxInput,ComboboxContent,ComboboxList,ComboboxItem,ComboboxEmpty} from '@/components/ui/combobox';
import AnatomyScene from './scene';
import {translateAnatomyName} from './translations';
import {DEFAULT_VISIBLE,SYSTEMS,EXPLANATIONS,explanation,type Atlas,type Concept,type SceneState,type SystemId,type View} from './anatomy';

const initial:SceneState={
 explode:0,
 visible:DEFAULT_VISIBLE,
 selected:[],
 isolate:false,
 view:'three-quarter',
 rotate:false,
 reset:0
};

export default function Home(){

 const detailTitle=useRef<HTMLHeadingElement>(null);

 const [atlas,setAtlas]=useState<Atlas|null>(null);
 const [state,setState]=useState(initial);
 const [progress,setProgress]=useState(0);
 const [error,setError]=useState('');
 const [panel,setPanel]=useState<'layers'|'search'|null>(null);
 const [details,setDetails]=useState(false);
 const [about,setAbout]=useState(false);
 const [query,setQuery]=useState('');
 const [chosen,setChosen]=useState<Concept|null>(null);

 useEffect(()=>{
  const abort=new AbortController();

  setProgress(0);
  setError('');
  setAtlas(null);
  setChosen(null);
  setDetails(false);
  setState({...initial,visible:DEFAULT_VISIBLE});

  fetch('/models/atlas.json',{signal:abort.signal})
   .then(r=>{
    if(!r.ok)throw new Error("Le catalogue anatomique n'a pas pu être chargé.");
    return r.json();
   })
   .then(data=>setAtlas(data as Atlas))
   .catch(e=>{
    if(e.name!=='AbortError')setError(e.message);
   });

  return()=>abort.abort();
 },[]);

 useEffect(()=>{
  const key=(e:KeyboardEvent)=>{
   if(
    e.key==='/'&&
    !(e.target instanceof HTMLInputElement)&&
    !(e.target instanceof HTMLTextAreaElement)
   ){
    e.preventDefault();
    setPanel('search');
    setDetails(false);
   }
  };

  window.addEventListener('keydown',key);
  return()=>window.removeEventListener('keydown',key);
 },[]);

 const parts=useMemo(
  ()=>new Map(atlas?.parts.map(p=>[p.id,p])),
  [atlas]
 );

 const counts=useMemo(
  ()=>Object.fromEntries(
   SYSTEMS.map(s=>[
    s.id,
    atlas?.parts.filter(p=>p.system===s.id).length??0
   ])
  ),
  [atlas]
 );

 const activeSystems=SYSTEMS.filter(s=>counts[s.id]>0);

 const selectedParts=state.selected
  .map(id=>parts.get(id))
  .filter(p=>!!p);

 const selected=selectedParts[0];

 const system=SYSTEMS.find(s=>s.id===selected?.system);

 const visibleCount=atlas?.parts.filter(
  p=>state.isolate
   ?state.selected.includes(p.id)
   :state.visible.includes(p.system)||state.selected.includes(p.id)
 ).length??0;

 // Recherche par nom anglais, nom français ou identifiant.
 const results=useMemo(()=>{
  if(!atlas)return[];

  const term=query.toLowerCase().trim();

  if(!term){
   return [
    'heart',
    'brain',
    'liver',
    'stomach',
    'spleen',
    'pancreas',
    'urinary bladder',
    'trachea'
   ]
    .map(name=>atlas.concepts.find(
     c=>c.name.toLowerCase()===name
    ))
    .filter((x):x is Concept=>!!x);
  }

  return atlas.concepts
   .filter(c=>
    c.name.toLowerCase().includes(term)||
    translateAnatomyName(c.name).toLowerCase().includes(term)||
    c.id.toLowerCase().includes(term)
   )
   .sort((a,b)=>a.name.length-b.name.length)
   .slice(0,80);

 },[atlas,query]);

 const choose=(c:Concept)=>{
  setChosen(c);

  setState(s=>({
   ...s,
   selected:c.elements,
   isolate:false,
   rotate:false
  }));

  setDetails(true);
  setPanel(null);
 };

 useEffect(()=>{
  if(!atlas)return;

  return registerAtlasTools(
   atlas,
   c=>flushSync(()=>choose(c))
  );
 },[atlas]);

 const choosePart=(id:string)=>{
  const p=parts.get(id);
  if(!p)return;

  setChosen({
   id:p.conceptId,
   name:p.name,
   elements:[id]
  });

  setState(s=>({
   ...s,
   selected:[id],
   isolate:false,
   rotate:false
  }));

  setDetails(true);
  setPanel(null);
 };

 const toggle=(id:SystemId)=>{
  setDetails(false);

  setState(s=>({
   ...s,
   selected:[],
   isolate:false,
   visible:s.visible.includes(id)
    ?s.visible.filter(x=>x!==id)
    :[...s.visible,id]
  }));
 };

 const reset=()=>{
  setState(s=>({
   ...initial,
   visible:DEFAULT_VISIBLE,
   reset:s.reset+1
  }));

  setChosen(null);
  setDetails(false);
  setPanel(null);
 };

 const openPanel=(next:'layers'|'search')=>{
  setDetails(false);
  setPanel(p=>p===next?null:next);
 };

 return <main className="studio">

  {atlas&&
   <AnatomyScene
    atlas={atlas}
    state={{
     ...state,
     inspectorOpen:details&&selectedParts.length>0
    }}
    onSelect={choosePart}
    onProgress={n=>{
     setProgress(n);
     if(n===100)setError('');
    }}
    onError={setError}
   />
  }

  <div className="vignette"/>

  <header className="identity">

   <div className="eyebrow">
    <span className="status-dot"/>
    ATLAS ANATOMIQUE INTERACTIF
   </div>

   <h1>
    Human Atlas
    <Badge variant="outline" className="edition">3D</Badge>
   </h1>

   <div className="identity-meta">
    {atlas?atlas.parts.length.toLocaleString():'2 234'} structures modélisées
    <span>·</span> BodyParts3D
   </div>

  </header>

  <nav className="top-actions" aria-label="Panneaux d'exploration">

   <Button
    variant="ghost"
    className={panel==='search'?'active':''}
    onClick={()=>openPanel('search')}
    aria-label="Rechercher une structure anatomique"
   >
    <Search size={18}/>
    <span>Rechercher une structure</span>
    <kbd>/</kbd>
   </Button>

   <Button
    variant="ghost"
    className="icon-button"
    aria-label="À propos de cet atlas"
    onClick={()=>{
     setDetails(false);
     setPanel(null);
     setAbout(true);
    }}
   >
    <Info size={18}/>
   </Button>

  </nav>

  <section
   className={`layers-panel glass ${panel==='layers'?'mobile-open':''}`}
   aria-label="Couches anatomiques"
  >

   <div className="panel-heading">
    <span>Systèmes anatomiques</span>

    <Button
     variant="ghost"
     className="mobile-only icon-button"
     onClick={()=>setPanel(null)}
     aria-label="Fermer les systèmes"
    >
     <X size={18}/>
    </Button>

    <Badge variant="secondary" className="desktop-only small-number">
     {activeSystems.length}
    </Badge>
   </div>

   <div className="layer-presets">

    <Button
     variant="ghost"
     aria-pressed={activeSystems.every(x=>state.visible.includes(x.id))}
     onClick={()=>setState(s=>({
      ...s,
      selected:[],
      isolate:false,
      visible:activeSystems.map(x=>x.id)
     }))}
    >
     Tout afficher
    </Button>

    <Button
     variant="ghost"
     aria-pressed={state.visible.length===1&&state.visible[0]==='skeletal'}
     onClick={()=>setState(s=>({
      ...s,
      selected:[],
      isolate:false,
      visible:['skeletal']
     }))}
    >
     Squelette
    </Button>

    <Button
     variant="ghost"
     aria-pressed={
      state.visible.length===6&&
      ['cardiac','respiratory','digestive','urinary','endocrine','reproductive']
       .every(id=>state.visible.includes(id as SystemId))
     }
     onClick={()=>setState(s=>({
      ...s,
      selected:[],
      isolate:false,
      visible:[
       'cardiac',
       'respiratory',
       'digestive',
       'urinary',
       'endocrine',
       'reproductive'
      ]
     }))}
    >
     Organes
    </Button>

   </div>

   <div className="system-list">

    {activeSystems.map(s=>
     <div
      className={`system-row ${state.visible.includes(s.id)?'enabled':''}`}
      key={s.id}
     >

      <Button
       variant="ghost"
       className="system-name"
       title={`Afficher uniquement : ${s.name.toLowerCase()}`}
       onClick={()=>setState(v=>({
        ...v,
        visible:[s.id],
        isolate:false,
        selected:[]
       }))}
      >
       <span
        className="system-dot"
        style={{background:s.color}}
       />
       {s.name}
       <span className="system-count">{counts[s.id]}</span>
      </Button>

      <Switch
       checked={state.visible.includes(s.id)}
       onCheckedChange={()=>toggle(s.id)}
       aria-label={`Afficher ${s.name.toLowerCase()}`}
      />

     </div>
    )}

   </div>

   <div className="panel-foot">
    <span>{visibleCount.toLocaleString()} structures visibles</span>

    <Button
     variant="ghost"
     onClick={()=>setState(s=>({
      ...s,
      visible:[],
      selected:[],
      isolate:false
     }))}
    >
     Tout masquer
    </Button>
   </div>

  </section>

  {panel==='search'&&
   <section
    className="search-panel glass"
    aria-label="Recherche anatomique"
   >

    <div className="panel-heading">
     <span>Rechercher une structure</span>

     <Button
      variant="ghost"
      className="icon-button"
      onClick={()=>setPanel(null)}
      aria-label="Fermer la recherche"
     >
      <X size={18}/>
     </Button>
    </div>

    <Combobox<Concept>
     items={results}
     value={null}
     onValueChange={value=>{
      if(value)choose(value);
     }}
     inputValue={query}
     onInputValueChange={setQuery}
     itemToStringLabel={c=>translateAnatomyName(c.name)}
     filter={null}
     open
     onOpenChange={open=>{
      if(!open)setPanel(null);
     }}
    >

     <ComboboxInput
      autoFocus
      placeholder="Cœur, fémur, nerf crânien…"
      aria-label="Rechercher parmi les structures anatomiques"
      showTrigger={false}
     />

     <ComboboxContent className="anatomy-search-results">

      <ComboboxEmpty>
       Aucune structure ne correspond à votre recherche.
      </ComboboxEmpty>

      <ComboboxList>
       {(c:Concept)=>
        <ComboboxItem key={c.id} value={c}>
         <span className="search-result-name">
          {translateAnatomyName(c.name)}
         </span>

         <span className="small-number">
          {c.elements.length}
          {' '}
          {c.elements.length===1?'élément':'éléments'}
         </span>
        </ComboboxItem>
       }
      </ComboboxList>

     </ComboboxContent>

    </Combobox>

    <p className="search-note">
     {query
      ?'Jusqu’à 80 résultats affichés. Affinez votre recherche pour trouver des structures plus petites.'
      :'Commencez par rechercher un organe ou une structure anatomique.'}
    </p>

   </section>
  }

  <nav
   className="view-controls glass"
   aria-label="Commandes de la caméra"
  >

   {(['three-quarter','front','side','back'] as View[]).map((v,i)=>
    <Button
     variant="ghost"
     key={v}
     className={state.view===v?'active':''}
     aria-pressed={state.view===v}
     disabled={state.explode>.8&&v!=='front'}
     onClick={()=>setState(s=>({
      ...s,
      view:v,
      reset:s.reset+1,
      rotate:false
     }))}
     title={`Vue ${['trois-quarts','avant','latérale','arrière'][i]}`}
     aria-label={`Vue ${['trois-quarts','avant','latérale','arrière'][i]}`}
    >
     <span>{['¾','F','S','B'][i]}</span>
    </Button>
   )}

   <i/>

   <Button
    variant="ghost"
    disabled={state.explode>=.4}
    aria-label={state.rotate?'Arrêter la rotation':'Faire tourner le corps'}
    title="Rotation automatique"
    className={state.rotate?'active':''}
    onClick={()=>setState(s=>({
     ...s,
     rotate:!s.rotate
    }))}
   >
    {state.rotate?<Pause size={17}/>:<RotateCw size={18}/>}
   </Button>

   <Button
    variant="ghost"
    aria-label="Réinitialiser la vue et les couches"
    title="Réinitialiser"
    onClick={reset}
   >
    <RotateCcw size={17}/>
   </Button>

  </nav>

  <div className="scene-caption">
   <span className="caption-line"/>

   <span>
    {state.isolate
     ?(chosen?translateAnatomyName(chosen.name):'STRUCTURE SÉLECTIONNÉE')
     :state.explode>.95
      ?'INVENTAIRE ANATOMIQUE'
      :state.explode>.05
       ?'STRUCTURES SÉPARÉES'
       :'CORPS HUMAIN ADULTE · HOMME'}
   </span>

   <span className="caption-line"/>
  </div>

  <div className="bottom-dock glass">

   <Button
    variant="ghost"
    className="mobile-only dock-layers"
    onClick={()=>openPanel('layers')}
    aria-label="Ouvrir les couches anatomiques"
   >
    <Layers3 size={20}/>
    <span>Systèmes</span>
   </Button>

   <div className="explode-control">

    <div className="explode-label">
     <label id="explode-label">Désarticuler l'anatomie</label>
     <output>
      {Math.round(state.explode*100)}
      <span>%</span>
     </output>
    </div>

    <Slider
     aria-labelledby="explode-label"
     min={0}
     max={100}
     step={1}
     value={[state.explode*100]}
     onValueChange={v=>setState(s=>({
      ...s,
      explode:(Array.isArray(v)?v[0]:v)/100,
      view:(Array.isArray(v)?v[0]:v)>80?'front':s.view,
      rotate:false
     }))}
    />

    <div className="slider-endpoints">
     <span>Assemblé</span>
     <span>Structures séparées</span>
    </div>

   </div>

   <Button
    variant="ghost"
    className="dock-reset"
    onClick={reset}
    aria-label="Assembler et réinitialiser"
   >
    <RotateCcw size={18}/>
    <span>Réinitialiser</span>
   </Button>

  </div>

  <footer className="studio-footer">

   <span>
    {state.explode>.8?'Glisser pour déplacer':'Glisser pour tourner'}
    <b>·</b>
    Pincer pour zoomer
    <b>·</b>
    Toucher pour examiner
   </span>

   <Button
    variant="ghost"
    onClick={()=>{
     setDetails(false);
     setPanel(null);
     setAbout(true);
    }}
   >
    Sources et crédits <ArrowUpRight size={12}/>
   </Button>

  </footer>

  {progress<100&&!error&&
   <div className="loading glass" role="status">

    <Activity size={18}/>

    <div>
     <strong>Préparation de l'anatomie</strong>

     <span>
      {progress}% · Chargement de {atlas?.parts.length.toLocaleString()??'2 234'} structures
     </span>

     <div className="loading-track">
      <i style={{width:`${progress}%`}}/>
     </div>
    </div>

   </div>
  }

  {error&&
   <div className="loading glass error" role="alert">
    <p>{error}</p>

    <Button
     variant="ghost"
     onClick={()=>location.reload()}
    >
     Recharger l'atlas
    </Button>
   </div>
  }

  <Sheet
   open={details&&selectedParts.length>0}
   modal={false}
   disablePointerDismissal
   onOpenChange={setDetails}
  >

   <SheetContent
    initialFocus={detailTitle}
    className={`detail-sheet glass ${state.isolate?'is-isolated':''}`}
    showCloseButton={true}
   >

    <div className="detail-header">

     <div
      className="detail-accent"
      style={{background:system?.color}}
     />

     <div className="eyebrow">
      {system?.name??'ANATOMIE'}
     </div>

     <SheetTitle
      ref={detailTitle}
      tabIndex={-1}
      className="structure-title"
     >
      {chosen?.name?translateAnatomyName(chosen.name):''}
     </SheetTitle>

    </div>

    <div
     className="detail-scroll"
     key={`${chosen?.id}-${state.isolate}`}
    >

     <SheetDescription className="structure-description">
      {chosen&&selected
       ?explanation(chosen.name,selected.system)
       :''}
     </SheetDescription>

     {chosen&&!EXPLANATIONS[chosen.name.toLowerCase()]&&
      <span className="context-note">
       Présentation générale du système · structure identifiée à partir de l'anatomie source
      </span>
     }

     <div className="structure-meta">

      <span>
       Référence de l'atlas
       <strong>{chosen?.id}</strong>
      </span>

      <span>
       Éléments sélectionnés
       <strong>{state.selected.length.toLocaleString()}</strong>
      </span>

     </div>

     {selectedParts.length>1&&
      <div className="member-list">

       <h3>Structures incluses</h3>

       {selectedParts.slice(0,50).map(p=>
        <Button
         variant="ghost"
         key={p.id}
         onClick={()=>choosePart(p.id)}
        >
         <span>{translateAnatomyName(p.name)}</span>
         <ChevronRight size={14}/>
        </Button>
       )}

       {selectedParts.length>50&&
        <p>
         Et {selectedParts.length-50} autres structures modélisées.
        </p>
       }

      </div>
     }

     <a
      className="source-link"
      href="https://lifesciencedb.jp/bp3d/"
      target="_blank"
      rel="noreferrer"
     >
      Consulter la source anatomique
      <ArrowUpRight size={14}/>
     </a>

    </div>

    <div className="detail-actions">

     <Button
      className={`primary-action ${state.isolate?'active':''}`}
      onClick={()=>setState(s=>({
       ...s,
       isolate:!s.isolate,
       explode:0
      }))}
     >
      <Focus size={18}/>

      {state.isolate
       ?'Afficher l’anatomie environnante'
       :'Isoler cette structure'}

      <ChevronRight size={16}/>
     </Button>

     <Button
      variant="ghost"
      className="secondary-action"
      onClick={()=>{
       setState(s=>({
        ...s,
        selected:[],
        isolate:false
       }));
       setDetails(false);
      }}
     >
      Effacer la sélection
     </Button>

    </div>

   </SheetContent>

  </Sheet>

  <Sheet
   open={about}
   onOpenChange={setAbout}
  >

   <SheetContent className="about-sheet glass">

    <div className="eyebrow">
     SOURCE ET PÉRIMÈTRE
    </div>

    <SheetTitle className="structure-title">
     Le corps humain, dévoilé.
    </SheetTitle>

    <SheetDescription>
     Explorez l'anatomie de référence d'un homme adulte à partir de BodyParts3D.
    </SheetDescription>

    <div className="about-copy">

     <p>
      <strong>Homme adulte · BodyParts3D</strong>
      <br/>
      2 234 maillages individuels et 3 432 concepts anatomiques nommés issus d'une anatomie de référence masculine adulte.
     </p>

     <p>
      Cette référence ne contient pas toutes les structures ni toutes les variations anatomiques humaines. Un concept nommé peut regrouper plusieurs éléments ; chaque maillage source est affiché une seule fois.
     </p>

     <p>
      Les couleurs et les regroupements par systèmes sont conçus pour faciliter l'exploration. La géométrie est simplifiée pour le Web et les explications fournissent un contexte éducatif général. Cet atlas est une référence anatomique, et non un outil de diagnostic ou de chirurgie.
     </p>

     <h3>Source des données</h3>

     <p>
      BodyParts3D, © The Database Center for Life Science.
      Licence Creative Commons Attribution 4.0 International.
     </p>

     <a
      href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html"
      target="_blank"
      rel="noreferrer"
     >
      Licence des données
      <ArrowUpRight size={14}/>
     </a>

     <a
      href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html"
      target="_blank"
      rel="noreferrer"
     >
      Géométrie et métadonnées originales
      <ArrowUpRight size={14}/>
     </a>

     <a
      href="https://academic.oup.com/nar/article/37/suppl_1/D782/1000752"
      target="_blank"
      rel="noreferrer"
     >
      Consulter la publication scientifique
      <ArrowUpRight size={14}/>
     </a>

    </div>

   </SheetContent>

  </Sheet>

 </main>;
}




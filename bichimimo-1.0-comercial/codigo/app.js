import {createPlayroom} from './mpp-playroom.js';
import {creatorPartIcon} from './creator-part-icons.js';
import {clothingCardIcon} from './creator-clothing-icons.js';
import {footwearCardIcon} from './creator-footwear-icons.js';
import {bindCreatorCategories,creatorSegment} from './creator-categories.js';
import {installParentalControls} from './parental-controls.js';
import {sceneTrackEntry,sceneEntryAttack,rampSceneEntry} from './scene-audio-entry.js';
import {seamlessSceneLoop} from './scene-audio-loop.js';
import {ALBUM_V87_LABELS,albumV87Sprite} from './album-v87.js?v=87';
import {startAffectionFx,stopAffectionFx} from './carinho-v89-11.js?v=89.11';
import {showClickConfetti} from './confetes-v89-12.js?v=efeitos-1';
import {mountTapEffectsPicker,readTapEffect} from './tap-effects-picker.js';
import {installAppearanceTheme} from './appearance-theme.js';
import {sceneMarkup,renderScene,unmountScene,updateSceneMarkers,prioritySceneMarkers,SCENE_KEYS,SCENE_LABELS} from './scene-v63-player.js?v=beta28';
import {sceneTallExtension} from './scene-details-v60.js';
import {CUSTOM_PARTS,PART_PALETTE,MIN_PART_SCALE,MAX_PART_SCALE,MIN_MOUTH_OFFSET,MAX_MOUTH_OFFSET,mouthOffset,handPosition,partPosition,PART_POSITION_LIMITS,CARE,canPlay,MIN_ENERGY_TO_PLAY,OPTIONS,DEFAULT_APPEARANCE,ROOM_OPTIONS,MOMENTS,TOYS,AREAS,ACTIVITIES,EVENTS,nextDiscovery,noteMoment,toyAvailable,activityAvailable,createSave,hatch,advance,applyCare,beginSleep,restSleep,endSleep,noteInteraction,renamePet,lowestNeed,maybeEvolve,needStatus} from './core.js?v=89.7';
import {SAVE_KEY,loadSave,persist,exportBackup,importBackup,resetSave} from './storage.js?v=59';
import {creatorKey,saveCreatorSession,loadCreatorSession,clearCreatorSession} from './creator-session.js?v=69';
import {PARTS,KEYS,LAB,IDS,COLORS,SCENES,item,svg,fromSave,toSave,moodFromNeeds,PET_CSS,SCENE_NAMES,fx,SFX,Ambient,ACT,AU} from './atelier.js?v=59';
import {AREA_SCENES,OBJECT_ART,TOY_ART,ROOM_WALL_COLORS,ACTIVITY_ART,EVENT_ART} from './world.js?v=59';
import {retroScene,retroRoom} from './retro.js?v=59';
import {adventureStep} from './adventure.js?v=59';
import {pixelPet,pixelFootwearPreview} from './pixel-pet.js?v=beta19';
import {animatePetFrames,stopPetFrames} from './pet-frame-engine.js?v=59';
import {registerOfflineWorker} from './pwa.js?v=59';
import {ACTION_GROUPS,groupForAction,petCanFly,nextAirStep} from './interactions.js?v=beta29';
import {sceneLifeMarkup,gazeOffset} from './scene-gaze.js?v=59';
import {easeGaze,clampGaze} from './eye-gaze-v65.js?v=65';
import {hydrateNativeStorage,mirrorNativeValue,shareNativeBackup,isNativeApp} from './native-storage.js?v=59';

const $=selector=>document.querySelector(selector);
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const icon=id=>`<svg aria-hidden="true"><use href="#i-${id}"/></svg>`;
// Cenários ganham céu acima e chão abaixo em vez de esticar sol, flores e bichinhos.
// A paisagem conserva os pixels quadrados mesmo numa tela alta de celular.
const SCENE_BASE={garden:['#cdeafc','#79bd92'],sunset:['#ff9f7a','#7d6aa8'],night:['#16224f','#244a58'],beach:['#b8e6ff','#ecd08c'],clouds:['#a6d8ff','#ffffff'],forest:['#2d5a52','#3f8f6a'],snow:['#9fb8e8','#dfe9fb'],space:['#0b0f2e','#7f86b3'],sea:['#7fd3ff','#f0d9a0'],halloween:['#242b51','#4f5b55'],christmas:['#46647b','#e5f1e9']};
function sceneSVG(art,vb='0 0 200 200',host=null,key='garden'){
 if(vb!=='0 0 200 200'||!host)return svg(art,vb).replace('<svg ','<svg preserveAspectRatio="none" ');
 const box=host.getBoundingClientRect();
 const ratio=box.width>0&&box.height>0?box.height/box.width:1.45;
 const extra=Math.max(0,Math.min(180,Math.round(200*(ratio-1))));
 const up=Math.round(extra*.50),down=extra-up;
 const [sky,ground]=SCENE_BASE[key]||SCENE_BASE.garden;
 const background=`<rect x="0" y="${-up}" width="200" height="${up+1}" fill="${sky}"/>`;
 const foreground=`<rect x="0" y="199" width="200" height="${down+1}" fill="${ground}"/>`;
 const extraDetail=sceneTallExtension(key,up,down);
 return svg(background+extraDetail.above+art+foreground+extraDetail.below,`0 ${-up} 200 ${200+extra}`);
}
const categories=[{key:'scene',title:'Cenário',icon:'filter-scene'},{key:'color',title:'Cores do pet',icon:'filter-colors'},{key:'mouth',title:'Boca',icon:'filter-mouth'},{key:'body',title:'Corpo',icon:'filter-body'},{key:'head',title:'Cabeça',icon:'filter-head'},...['ears','eyes','snout','markings','hair','feet','tail','wings','hands','accessory'].map(key=>({key,title:key==='hands'?'Mãozinhas':LAB[key],icon:({tail:'tail',wings:'wing',hands:'filter-hand',ears:'ear',markings:'mark',eyes:'filter-eyes',snout:'filter-snout',hair:'filter-hair',feet:'filter-feet',accessory:'filter-accessory'})[key]})),{key:'outfit',title:'Roupinhas',icon:'filter-outfit'},{key:'shoes',title:'Sapatinhos',icon:'filter-shoes'}];
const HAND_LABELS={drop:'Gotinha',bear:'Patinha de urso',star:'Luva de estrela',fan:'Mão em leque',shell:'Conchinha',fist:'Punhinho',heart:'Palma-coração',dragon:'Garra de dragão'};
const V59_LABELS={none:'Sem',whiskers:'Bigodes finos',whiskerslong:'Bigodes longos',whiskerscurled:'Bigodes curvos',whiskersdots:'Pintinhas e bigodes',foxy:'Raposa',bunnywhiskers:'Coelhinho',grin:'Sorrisão',smirk:'Sorriso de lado',kiss:'Beijinho',wave:'Ondinha',tiny:'Boquinha',fangs:'Vampirinho',laugh:'Risada',pout:'Biinho',soft:'Sorriso suave',sunglasses:'Óculos escuros'};
const sceneNames={...SCENE_LABELS};
const stageOf=phase=>phase==='young'?'child':phase==='adult'?'adult':'baby';
const selectionOf=appearance=>fromSave(appearance);
function drawPet(host,appearance,phase,mood='happy'){
  const {sel,col}=selectionOf(appearance);
  stopPetFrames(host);
  host.innerHTML=svg(`<g class="pet-pose pet m-${mood}">${pixelPet(sel,col,{stage:stageOf(phase),mood,outfit:appearance.outfit,shoes:appearance.shoes,partSizes:appearance.partSizes,partColors:appearance.partColors,mouthOffset:appearance.mouthOffset,hands:appearance.hands,handPosition:appearance.handPosition,partPositions:appearance.partPositions})}</g><g id="fx"></g>`);
  host.querySelector('svg').setAttribute('aria-hidden','true');
}
function setMotion(host,motion){
  const airWrap=document.querySelector('#pet-wrap');
  // Animações antigas de olhar/crescimento não podem interromper um voo ou salto em andamento.
  if(host===playArt&&airWrap?.classList.contains('airborne')&&!airWrap.classList.contains('air-landing')&&!['fly','jump','land'].includes(motion))return;
  host.dataset.motion=motion;host.classList.toggle('performing',motion!=='idle');
  animatePetFrames(host,motion);
  host.querySelectorAll('svg').forEach(svg=>{if(document.hidden)svg.pauseAnimations?.();});
  const closed=['bath-rinse','sleep-rest','sleep-settle','love-blink','satisfied'].includes(motion);
  host.classList.toggle('eyes-closed',closed);
}
const careUI={
  food:{label:'Comeu com alegria!',icon:'food',motion:'eat',x:70},
  water:{label:'Bebeu água fresquinha!',icon:'water',motion:'drink',x:30},
  bath:{label:'Banho gostoso!',icon:'bath',motion:'bath',x:70},
  potty:{label:'Tudo limpinho!',icon:'potty',motion:'potty',x:30},
  sleep:{label:'Uma soneca tranquila.',icon:'sleep',motion:'sleep',x:50},
  love:{label:'Adorou o carinho!',icon:'love',motion:'happy',x:null},
  play:{label:'Que brincadeira boa!',icon:'play',motion:'play',x:30},
  injection:{label:'Saúde recuperada!',icon:'injection',motion:'happy',x:null}
};
const needIcon={food:'food',water:'water',clean:'bath',potty:'potty',energy:'sleep',affection:'love',fun:'play',health:'injection'};
// O balão de pedidos reaproveita as oito artes aprovadas V88 (não os SVGs antigos).
const NEED_CUE_ART=Object.freeze({food:'comida',water:'agua',clean:'banho',potty:'banheiro',energy:'sono',affection:'carinho',fun:'diversao',health:'saude'});
const NEED_CUE_LABEL=Object.freeze({food:'comida',water:'água',clean:'banho',potty:'banheiro',energy:'sono',affection:'carinho',fun:'diversão',health:'saúde'});
const NEED_TITLES={food:'Comida',water:'Água',bath:'Banho',potty:'Banheiro',sleep:'Sono',love:'Carinho',play:'Diversão',injection:'Saúde'};
const phaseLabel={egg:'Ovo',baby:'Bebê',young:'Jovem',adult:'Adulto'};
const growthCharm=phase=>{
  const art={
    egg:'<ellipse class="charm-soil" cx="32" cy="48" rx="19" ry="6"/><path class="charm-seed" d="M25 39q7-13 14 0-7 8-14 0Z"/>',
    baby:'<ellipse class="charm-soil" cx="32" cy="49" rx="19" ry="6"/><path class="charm-stem" d="M32 47V26"/><path class="charm-leaf" d="M31 35Q17 22 15 34q8 8 16 1Zm2-5q13-13 16-1-7 7-16 2Z"/>',
    young:'<ellipse class="charm-soil" cx="32" cy="50" rx="19" ry="5"/><path class="charm-stem" d="M32 48V29"/><path class="charm-leaf" d="M31 39Q18 28 17 39q7 7 14 1Z"/><g class="charm-bloom"><circle cx="32" cy="22" r="7"/><circle cx="32" cy="11" r="7"/><circle cx="43" cy="22" r="7"/><circle cx="32" cy="33" r="7"/><circle cx="21" cy="22" r="7"/><circle class="charm-center" cx="32" cy="22" r="6"/></g>',
    adult:'<path class="charm-stem" d="M32 50V33"/><path class="charm-leaf" d="M31 42Q17 31 16 43q8 7 15 0Zm2-5q13-11 16 0-7 7-16 2Z"/><g class="charm-star"><path d="m32 5 6 12 14 2-10 10 3 14-13-7-13 7 3-14-10-10 14-2Z"/><circle class="charm-center" cx="32" cy="24" r="6"/></g>'
  }[phase]||'';
  return `<span class="growth-charm growth-${phase}" aria-label="Símbolo de crescimento: ${phaseLabel[phase]}"><svg viewBox="0 0 64 60" aria-hidden="true">${art}</svg></span>`;
};
const ALBUM_OBJECTS=['butterfly','ball','bubbles','kite','drum','car','rattle','book','plush','instrument','flowers','stars','rainbow','snow','gift','mini_dragon','axolotl','ghostling','mushroom'];
const colorHex=Object.fromEntries(Object.entries(COLORS).map(([key,colors])=>[key,colors[0]]));
const TEST_MODE=new URLSearchParams(location.search).get('teste')==='1';
let creatingNew=new URLSearchParams(location.search).get('criar')==='1';
const ACTIVE_SAVE_KEY=TEST_MODE?`${SAVE_KEY}.test`:SAVE_KEY;
const DRAFT_KEY=creatorKey(ACTIVE_SAVE_KEY);
const ALBUM_GUIDE_KEY=`${ACTIVE_SAVE_KEY}.album-placement-seen`;
let save=null,draft={...DEFAULT_APPEARANCE,scene:'garden'},step=0,previewArt,playArt,scene='garden';
let status='loading',flow=0,currentX=50,lastTick=Date.now(),tickTimer=null,sleepTimer=null,lastSleepTick=0,audioContext=null,returnStatus='ready';
const EGG_TAPS=10;
let eggTaps=0;
let ambientTimer=null,ambientIndex=0,committedFlow=-1;
let lastAmbientGesture='';
let sceneClock=0,sceneWatchIndex=0,sceneLookUntil=0,sceneLookMarker=null,sceneGazeLast=0,sceneGazeLoopStarted=false;
let chosenToy='ball',authorizedPlayToken=-1;
let area='garden',lampOn=true;
let roomCategory='bed',toyPhase='';
let eventHintTimer=null;
let chosenDecoration=null;
let albumDrag=null,suppressAlbumClick=false;
let selectedDecoration=null,decorationDrag=null,suppressDecorationClick=false;
let actionGroup=null,airTimer=null,lookTimer=null,gazeFrame=null,gazeIndex=0,flightLevel=0,jumpStreak=0;
const SOUND_KEY='meu-pequeno-pet.sound';
const SOUND_LABELS={ambient:'Som ambiente',characters:'Personagens dos cenários',effects:'Efeitos sonoros',needs:'Avisos de necessidade'};
const soundCategories=Object.keys(SOUND_LABELS);
await hydrateNativeStorage(localStorage,[SAVE_KEY,`${SAVE_KEY}.test`,SOUND_KEY,ALBUM_GUIDE_KEY,...soundCategories.map(category=>`${SOUND_KEY}.${category}`)]);
const needsSoundKey=`${SOUND_KEY}.needs`;
if(localStorage.getItem(needsSoundKey)===null){
  const previousEffects=localStorage.getItem(`${SOUND_KEY}.effects`)??'on';
  localStorage.setItem(needsSoundKey,previousEffects);
  void mirrorNativeValue(needsSoundKey,previousEffects);
}
let soundEnabled=localStorage.getItem(SOUND_KEY)!=='off';
const soundPreferences=Object.fromEntries(soundCategories.map(category=>[category,localStorage.getItem(`${SOUND_KEY}.${category}`)!=='off']));
if (window.Capacitor?.getPlatform?.() === 'android') document.dispatchEvent(new CustomEvent('mpp-intro-audio-ready',{detail:{effects:soundEnabled&&soundPreferences.effects}}));
const audioFolder=new URL('./assets_audios/',import.meta.url);
const SCENE_AMBIENCE={
  garden:'cenario_jardim',
  sunset:'cenario_entardecer',
  night:'cenario_noite',
  beach:'cenario_praia',
  desert:'cenario_deserto',
  forest:'cenario_floresta',
  snow:'cenario_neve_continuo',
  space:'cenario_espaco_principal',
  sea:'cenario_fundo_do_mar',
  halloween:'cenario_halloween',
  ceu_arco_iris:'cenario_arco_iris',
  cthulhu_fofinho:'cenario_cthullu_fofinho',
  clareira_lunar:'cenario_clareira_lunar'
};
const SCENE_ACCENTS={
  sunset:[['cenario_entardecer_passaros.mp3',16_000]],
  night:[['cenario_noite_coruja.mp3',12_000]],
  beach:[['cenario_praia_gaivota.mp3',12_000]],
  forest:[['cenario_floresta_esquilo.mp3',8000]]
};
let sceneAmbience;
const SPACE_MAIN='cenario_espaco_principal.mp3';
const SPACE_ACCENT='cenario_espaco_secundario.mp3';
const SPACE_ACCENT_DURATION=8;
const SPACE_ACCENT_GAP=4;
const spaceTracks=new Map();
const CHRISTMAS_TRACKS=['treno_ceu.mp3','sino_natal.mp3'];
const sleighReducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
let christmasTracks,christmasPlayback,centerSantaTrack;
const NEED_ALERT_PAUSE=8_000;
const NEED_ALERT_FILES={
  food:['comer01'],
  water:['beber01','beber02'],
  clean:['higiene01','higiene02'],
  potty:['banheiro01','banheiro02'],
  energy:['sono01','sono02'],
  affection:['carinho01','carinho02'],
  fun:['brincar01','brincar02']
};
const needAlertBuffers=new Map();
const needAlerts=new Map();
const sceneForeground=new Map();
const soundCategoryGains={};
let sceneAudioGain,currentNeedAlert,needAlertTimer,nextNeedAlertAt=0;
let preparingSleep=false;
const loaded=loadSave(localStorage,Date.now(),ACTIVE_SAVE_KEY);
save=loaded.save;
// Salvamentos antigos com Nuvens continuam válidos, mas abrem no Deserto.
if(save?.scene==='clouds')save={...save,scene:'desert'};
const draftSession=loadCreatorSession(localStorage,DRAFT_KEY);
if(draftSession&&(!save||creatingNew||draftSession.creatingNew)){draft=draftSession.draft; if(draft.scene==='clouds')draft.scene='desert';step=Math.min(categories.length-1,draftSession.step);if(save&&draftSession.creatingNew)creatingNew=true;}
currentX=Math.max(20,Math.min(80,Number.isFinite(save?.viewX)?save.viewX:50));
chosenToy=TOYS.includes(save?.playToy)?save.playToy:'ball';
area=AREAS.includes(save?.area)?save.area:'garden';

function soundAllowed(category){return soundEnabled&&soundPreferences[category];}
function resumeGameAudio(){
  if(!audioContext){
    audioContext=new (window.AudioContext||window.webkitAudioContext)();
    sceneAudioGain=audioContext.createGain();
    sceneAudioGain.connect(audioContext.destination);
    for(const category of soundCategories){
      const gain=audioContext.createGain();
      gain.gain.value=soundAllowed(category)?1:0;
      gain.connect(category==='needs'?audioContext.destination:sceneAudioGain);
      soundCategoryGains[category]=gain;
    }
    audioContext.addEventListener('statechange',()=>{
      if(audioContext.state==='running')syncSceneAudio();
      syncNeedAlerts();
    });
  }
  if(audioContext.state==='suspended')void audioContext.resume().catch(()=>{});
  return audioContext;
}
function sound(notes=[520],{type='sine',spacing=.11,volume=.045,duration=.19}={}){
  if(!soundAllowed('effects'))return;
  try{
    resumeGameAudio();
    notes.forEach((freq,i)=>{
      const start=audioContext.currentTime+i*spacing,osc=audioContext.createOscillator(),gain=audioContext.createGain();
      osc.type=type;osc.frequency.setValueAtTime(freq,start);gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(volume,start+.015);gain.gain.exponentialRampToValueAtTime(.0001,start+duration);osc.connect(gain).connect(audioContext.destination);osc.start(start);osc.stop(start+duration+.01);
    });
  }catch{}
}
function activeAudioScene(){
  if(!soundEnabled||document.hidden||status==='activities')return null;
  if(!$('#create-screen').hidden)return draft.scene;
  if(!$('#play-screen').hidden&&save&&area==='garden')return scene;
  return null;
}
async function loadSceneTrack(name,signal,context=audioContext){
  const response=await fetch(new URL(name,audioFolder),{signal});
  if(!response.ok)throw new Error(name);
  const buffer=await context.decodeAudioData(await response.arrayBuffer());
  const {leadIn=0,volume=1,immediate=false}=sceneTrackEntry(name);
  return {buffer,volume,immediate,leadIn:Math.min(leadIn,Math.max(0,buffer.duration-.1))};
}
// Prepara só a faixa inicial enquanto a pessoa olha o jogo. O áudio não
// toca sozinho, e não mantemos todas as cenas decodificadas na memória.
let openingSceneTrack;
function warmOpeningScene(){
  const key=activeAudioScene(), stem=SCENE_AMBIENCE[key];
  if(!stem||audioContext||!window.OfflineAudioContext)return;
  const context=new OfflineAudioContext(1,1,44100);
  const name=stem+'.mp3', controller=new AbortController();
  const track=loadSceneTrack(name,controller.signal,context).catch(()=>null);
  openingSceneTrack={name,controller,track};
}
async function loadPrimaryScene(name,signal){
  const prepared=openingSceneTrack;
  openingSceneTrack=null;
  if(prepared?.name===name){
    const result=await prepared.track;
    if(result)return result;
  }else prepared?.controller.abort();
  if(signal.aborted)throw new DOMException('Cena trocada','AbortError');
  return loadSceneTrack(name,signal);
}
function loadChristmasTracks(){
  christmasTracks??=Promise.all(CHRISTMAS_TRACKS.map(name=>loadSceneTrack(name)))
    .catch(error=>{christmasTracks=null;throw error;});
  return christmasTracks;
}
function createSceneSource(track,{category='ambient',loop=false,loopStart=track.leadIn??0,fadeOut}={}){
  const {buffer,volume}=track;
  const source=audioContext.createBufferSource(),gain=audioContext.createGain();
  if(loop){
    track.loops??=new Map();
    if(!track.loops.has(loopStart))track.loops.set(loopStart,seamlessSceneLoop(audioContext,buffer,loopStart));
    source.buffer=track.loops.get(loopStart);
  }else source.buffer=buffer;
  source.loop=loop;
  gain.gain.value=0;
  const start=source.start.bind(source),stop=source.stop.bind(source);
  let started,stopping=false;
  source.start=(when=audioContext.currentTime,offset=0,duration)=>{
    started=Math.max(when,audioContext.currentTime);
    const from=loop?offset:Math.max(offset,track.leadIn??0);
    const audibleDuration=duration??(source.buffer.duration-from)/source.playbackRate.value;
    // Exceções pedidas: sem crescendo perceptível, só 8 ms para evitar estalo digital.
    const attack=track.immediate?Math.min(.008,audibleDuration*.1):sceneEntryAttack(audibleDuration,loop);
    if(track.immediate){
      gain.gain.setValueAtTime(0,started);
      gain.gain.linearRampToValueAtTime(volume,started+attack);
    }else rampSceneEntry(gain.gain,volume,started,attack);
    const naturalEnd=started+audibleDuration;
    if(fadeOut){
      gain.gain.setValueAtTime(volume,fadeOut.start);
      gain.gain.linearRampToValueAtTime(0,fadeOut.end);
    }else if(!loop){
      gain.gain.setValueAtTime(volume,Math.max(started+attack,naturalEnd-Math.min(.09,(naturalEnd-started)*.2)));
      gain.gain.linearRampToValueAtTime(0,naturalEnd);
    }
    if(duration===undefined)start(when,from);else start(when,from,duration);
  };
  source.stop=()=>{
    if(started===undefined||stopping)return;
    stopping=true;
    const now=audioContext.currentTime;
    if(now<started){stop(now);return;}
    if(gain.gain.cancelAndHoldAtTime)gain.gain.cancelAndHoldAtTime(now);else{const value=gain.gain.value;gain.gain.cancelScheduledValues(now);gain.gain.setValueAtTime(value,now);}
    gain.gain.linearRampToValueAtTime(0,now+.045);
    stop(now+.045);
  };
  source.connect(gain).connect(soundCategoryGains[category]);
  source.addEventListener('ended',()=>{source.disconnect();gain.disconnect();},{once:true});
  return source;
}
function trackSceneForeground(source,category){
  sceneForeground.set(source,category);
  source.addEventListener('ended',()=>{
    sceneForeground.delete(source);
    scheduleNeedAlert();
  },{once:true});
}
function stopSceneAmbience(){
  if(!sceneAmbience)return;
  const playback=sceneAmbience;
  sceneAmbience=null;
  playback.controller.abort();
  clearTimeout(playback.repeatTimer);
  if(playback.source)sceneForeground.delete(playback.source);
  playback.source?.stop();
  playback.spaceSource?.stop();
  playback.snowWind?.stop();
  for(const accent of playback.accents){
    clearTimeout(accent.timer);
    if(accent.source)sceneForeground.delete(accent.source);
    accent.source?.stop();
  }
}
async function playSceneAccent(playback,accent){
  if(sceneAmbience!==playback)return;
  const isCharacter=accent.category==='characters';
  if(!soundAllowed(accent.category)||(isCharacter&&sceneSpeechBlocked())){
    accent.timer=setTimeout(()=>void playSceneAccent(playback,accent),1000);
    return;
  }
  try{
    const name=accent.lines?.[accent.lineIndex]??accent.name;
    accent.track??=await loadSceneTrack(name,playback.controller.signal);
    if(sceneAmbience!==playback)return;
    if(!soundAllowed(accent.category)||sceneForeground.size||currentNeedAlert||(isCharacter&&sceneSpeechBlocked())){
      accent.timer=setTimeout(()=>void playSceneAccent(playback,accent),500);
      return;
    }
    const source=createSceneSource(accent.track,{category:accent.category});
    accent.source=source;
    source.addEventListener('ended',()=>{
      accent.source=null;
      if(accent.lines?.length>1&&soundAllowed(accent.category)&&!sceneSpeechBlocked()){
        accent.lineIndex=(accent.lineIndex+1)%accent.lines.length;
        accent.track=null;
      }
      if(sceneAmbience===playback)accent.timer=setTimeout(()=>void playSceneAccent(playback,accent),accent.repeatDelay??(30_000+Math.random()*20_000));
    },{once:true});
    trackSceneForeground(source,accent.category);
    source.start();
  }catch{
    if(sceneAmbience===playback)accent.timer=setTimeout(()=>void playSceneAccent(playback,accent),20_000);
  }
}
function loadSpaceTrack(name){
  if(!spaceTracks.has(name)){
    spaceTracks.set(name,loadSceneTrack(name).catch(error=>{
      spaceTracks.delete(name);
      throw error;
    }));
  }
  return spaceTracks.get(name);
}
function warmSpaceTracks(){
  if(!audioContext||!soundEnabled)return;
  for(const name of [SPACE_MAIN,SPACE_ACCENT])void loadSpaceTrack(name).catch(()=>{});
}
function playSpaceAccent(playback,track,start,offset=0){
  if(sceneAmbience!==playback)return;
  const end=start+SPACE_ACCENT_DURATION;
  const source=createSceneSource(track,{category:'effects',loop:true,fadeOut:{start:end-1,end}});
  playback.spaceSource=source;
  source.addEventListener('ended',()=>{
    playback.spaceSource=null;
    const next=(offset+SPACE_ACCENT_DURATION)%source.buffer.duration;
    playSpaceAccent(playback,track,end+SPACE_ACCENT_GAP,next);
  },{once:true});
  source.start(start,offset,SPACE_ACCENT_DURATION);
}
async function startSpaceAccent(playback){
  try{
    const track=await loadSpaceTrack(SPACE_ACCENT);
    playSpaceAccent(playback,track,audioContext.currentTime);
  }catch(error){
    if(sceneAmbience===playback)console.warn('Som secundário do Espaço indisponível:',error);
  }
}
async function startSnowWind(playback){
  try{
    const track=await loadSceneTrack('cenario_neve_asvezes.mp3',playback.controller.signal);
    if(sceneAmbience!==playback)return;
    // A ventania era um efeito avulso. Agora vive na ambiência e usa a
    // mesma emenda suave dos outros loops, sem encobrir a paisagem sonora.
    track.volume*=Math.pow(10,-7/20);
    playback.snowWind=createSceneSource(track,{category:'ambient',loop:true});
    playback.snowWind.start();
  }catch(error){
    if(sceneAmbience===playback)console.warn('Ventania da Neve indisponível:',error);
  }
}
function playSceneAmbience(playback,track){
  if(sceneAmbience!==playback)return;
  const lunar=playback.key==='clareira_lunar';
  if(lunar&&(!soundAllowed('characters')||sceneSpeechBlocked())){
    playback.repeatTimer=setTimeout(()=>playSceneAmbience(playback,track),1000);
    return;
  }
  const source=createSceneSource(track,{category:lunar?'characters':'ambient',loop:!lunar});
  playback.source=source;
  if(lunar){
    trackSceneForeground(source,'characters');
    source.addEventListener('ended',()=>{
      playback.source=null;
      if(sceneAmbience===playback)playback.repeatTimer=setTimeout(()=>playSceneAmbience(playback,track),5_000);
    },{once:true});
  }
  source.start();
}
async function startSceneAmbience(playback,name){
  try{
    const file=`${name}.mp3`;
    const track=playback.key==='space'&&!openingSceneTrack?await loadSpaceTrack(SPACE_MAIN):await loadPrimaryScene(file,playback.controller.signal);
    if(sceneAmbience!==playback)return;
    playSceneAmbience(playback,track);
  }catch(error){
    if(sceneAmbience===playback)console.warn('Som ambiente indisponível:',name,error);
  }
}
function scheduleSceneAccents(playback){
  for(const accent of playback.accents){
    void playSceneAccent(playback,accent);
  }
}
function syncSceneAmbience(){
  const key=activeAudioScene();
  const preview=!$('#create-screen').hidden;
  if(sceneAmbience?.key===key&&sceneAmbience?.preview===preview)return;
  stopSceneAmbience();
  const name=SCENE_AMBIENCE[key];
  if(!name||audioContext?.state!=='running')return;
  const configured=(SCENE_ACCENTS[key]||[]).map(([name,repeatDelay,category='characters'])=>({name,repeatDelay,category}));
  const previewCharacter=configured.find(accent=>accent.category==='characters');
  const accents=preview?configured.filter(accent=>accent.category!=='characters'||accent===previewCharacter):configured;
  const playback={key,preview,accents,controller:new AbortController()};
  sceneAmbience=playback;
  scheduleSceneAccents(playback);
  if(name)void startSceneAmbience(playback,name);
  if(key==='space')void startSpaceAccent(playback);
  if(key==='snow')void startSnowWind(playback);
}
function stopSleighAudio(playback){
  cancelAnimationFrame(playback.centerFrame);
  playback.centerFrame=null;
  playback.sleighSource?.stop();
  playback.sleighSource=null;
}
function loadCenterSanta(){
  centerSantaTrack??=loadSceneTrack('cenario_natal_papai_noel.mp3')
    .catch(()=>{centerSantaTrack=null;return null;});
  return centerSantaTrack;
}
async function playCenterSanta(playback,sleigh){
  if(!soundAllowed('characters'))return;
  const track=await loadCenterSanta();
  if(!track||!soundAllowed('characters')||christmasPlayback!==playback||playback.sleigh!==sleigh||audioContext.state!=='running'||sceneSpeechBlocked())return;
  playback.centerSantaSource?.stop();
  const source=createSceneSource(track,{category:'characters'});
  source.playbackRate.value=1.5;
  trackSceneForeground(source,'characters');
  stopCurrentNeedAlert();
  playback.centerSantaSource=source;
  source.addEventListener('ended',()=>{
    if(playback.centerSantaSource===source)playback.centerSantaSource=null;
  },{once:true});
  source.start();
}
async function ringSleighBell(playback,sleigh){
  if(!soundAllowed('effects'))return;
  try{
    const [,bell]=await loadChristmasTracks();
    if(!soundAllowed('effects')||christmasPlayback!==playback||playback.sleigh!==sleigh||audioContext.state!=='running')return;
    playback.bellSource?.stop();
    const source=createSceneSource(bell,{category:'effects'});
    playback.bellSource=source;
    source.addEventListener('ended',()=>{if(playback.bellSource===source)playback.bellSource=null;},{once:true});
    source.start();
  }catch{}
}
function watchSleighCenter(playback,sleigh){
  const stage=sleigh.parentElement;
  let previousOffset;
  const check=()=>{
    const bounds=stage.getBoundingClientRect();
    const sled=sleigh.getBoundingClientRect();
    const offset=sled.left+sled.width/2-bounds.left-bounds.width/2;
    if(Math.abs(offset)<=1||(previousOffset!==undefined&&offset*previousOffset<0)){
      playback.centerFrame=null;
      void ringSleighBell(playback,sleigh);
      void playCenterSanta(playback,sleigh);
      return;
    }
    previousOffset=offset;
    playback.centerFrame=requestAnimationFrame(check);
  };
  playback.centerFrame=requestAnimationFrame(check);
}
function observeChristmasSleigh(playback){
  const host=playback.mode==='preview'?'#create-scene-art':'#scene-art';
  const sleigh=sleighReducedMotion.matches?null:$(host).querySelector('.v844-sleigh');
  if(sleigh===playback.sleigh)return;
  playback.sleighObserver?.disconnect();
  stopSleighAudio(playback);
  playback.centerSantaSource?.stop();
  playback.bellSource?.stop();
  playback.sleigh=sleigh;
  if(!sleigh)return;
  void loadCenterSanta();
  void loadChristmasTracks().catch(()=>{});
  let visible=false;
  const observer=new IntersectionObserver(async entries=>{
    if(christmasPlayback!==playback||playback.sleigh!==sleigh)return;
    const wasVisible=visible;
    visible=entries.at(-1).intersectionRatio>=.01;
    if(!visible){stopSleighAudio(playback);return;}
    if(!wasVisible)watchSleighCenter(playback,sleigh);
    try{
      const [track]=await loadChristmasTracks();
      if(!visible||christmasPlayback!==playback||playback.sleigh!==sleigh||playback.sleighSource||audioContext.state!=='running')return;
      playback.sleighSource=createSceneSource(track,{category:'effects',loop:true});
      playback.sleighSource.start();
    }catch{}
  },{root:sleigh.parentElement,threshold:.01});
  playback.sleighObserver=observer;
  observer.observe(sleigh);
}
function syncChristmasAudio(){
  const mode=activeAudioScene()==='christmas'?($('#create-screen').hidden?'game':'preview'):null;
  if(mode===christmasPlayback?.mode){observeChristmasSleigh(christmasPlayback);return;}
  if(christmasPlayback){
    christmasPlayback.sleighObserver?.disconnect();
    stopSleighAudio(christmasPlayback);
    christmasPlayback.centerSantaSource?.stop();
    christmasPlayback.bellSource?.stop();
    christmasPlayback=null;
  }
  if(!mode||audioContext?.state!=='running')return;
  const playback={mode,sleigh:null};
  christmasPlayback=playback;
  observeChristmasSleigh(playback);
}
function syncSceneAudio(){
  syncChristmasAudio();
  syncSceneAmbience();
}
function sceneSpeechBlocked(){
  return (preparingSleep||save?.sleeping)&&!$('#play-screen').hidden;
}
function needsCanSound(){
  return soundAllowed('needs')&&!document.hidden&&status!=='activities'&&save&&save.phase!=='egg'&&!$('#play-screen').hidden&&!sceneSpeechBlocked();
}
function releaseNeedAlert(alert){
  if(currentNeedAlert!==alert)return;
  currentNeedAlert=null;
  if(!alert.source)return;
  alert.source=null;
  nextNeedAlertAt=performance.now()+NEED_ALERT_PAUSE;
  if(sceneAudioGain){
    sceneAudioGain.gain.cancelScheduledValues(audioContext.currentTime);
    sceneAudioGain.gain.setValueAtTime(1,audioContext.currentTime);
  }
}
function stopCurrentNeedAlert(){
  if(!currentNeedAlert)return;
  const source=currentNeedAlert.source;
  releaseNeedAlert(currentNeedAlert);
  source?.stop();
}
async function playNeedAlert(need,alert){
  try{
    const context=audioContext;
    if(!context||context.state!=='running')return;
    if(!needAlertBuffers.has(need)){
      const files=NEED_ALERT_FILES[need].map(async name=>{
        const url=new URL(`${name}.mp3`,audioFolder);
        const response=await fetch(url);
        if(!response.ok)throw new Error(`Áudio indisponível: ${name}`);
        return context.decodeAudioData(await response.arrayBuffer());
      });
      needAlertBuffers.set(need,Promise.all(files).catch(error=>{
        needAlertBuffers.delete(need);
        throw error;
      }));
    }
    const buffers=await needAlertBuffers.get(need);
    if(currentNeedAlert!==alert||needAlerts.get(need)!==alert||!needsCanSound()||needStatus(save.needs[need]).level!==2||context.state!=='running'||sceneForeground.size)return;
    const source=context.createBufferSource();
    const gain=context.createGain();
    source.buffer=buffers[alert.nextClip];
    gain.gain.value=.23;
    source.connect(gain).connect(soundCategoryGains.needs);
    source.onended=()=>{
      source.disconnect();
      gain.disconnect();
      if(alert.source!==source)return;
      alert.nextClip=(alert.nextClip+1)%buffers.length;
      releaseNeedAlert(alert);
      scheduleNeedAlert();
    };
    alert.source=source;
    if(sceneAudioGain)sceneAudioGain.gain.setValueAtTime(0,context.currentTime);
    source.start();
  }catch{
    if(currentNeedAlert===alert){
      releaseNeedAlert(alert);
      nextNeedAlertAt=performance.now()+NEED_ALERT_PAUSE;
    }
  }finally{
    if(currentNeedAlert===alert&&!alert.source)releaseNeedAlert(alert);
    scheduleNeedAlert();
  }
}
function scheduleNeedAlert(){
  if(needAlertTimer||currentNeedAlert||sceneForeground.size||!needAlerts.size||!needsCanSound()||audioContext?.state!=='running')return;
  needAlertTimer=setTimeout(()=>{
    needAlertTimer=null;
    if(currentNeedAlert||sceneForeground.size||!needAlerts.size||!needsCanSound()||audioContext?.state!=='running')return;
    const [need,alert]=needAlerts.entries().next().value;
    needAlerts.delete(need);
    needAlerts.set(need,alert);
    currentNeedAlert=alert;
    void playNeedAlert(need,alert);
  },Math.max(0,nextNeedAlertAt-performance.now()));
}
function syncNeedAlerts(){
  const speechBlocked=sceneSpeechBlocked();
  for(const [source,category] of sceneForeground){
    if(!soundAllowed(category)||(category==='characters'&&speechBlocked)){
      sceneForeground.delete(source);
      source.stop();
    }
  }
  const enabled=needsCanSound()&&audioContext?.state==='running';
  for(const need of Object.keys(NEED_ALERT_FILES)){
    const alert=needAlerts.get(need);
    if(enabled&&needStatus(save.needs[need]).level===2){
      if(!alert)needAlerts.set(need,{source:null,nextClip:0});
    }else if(alert){
      needAlerts.delete(need);
      if(currentNeedAlert===alert)stopCurrentNeedAlert();
    }
  }
  if(!needAlerts.size){
    clearTimeout(needAlertTimer);
    needAlertTimer=null;
  }
  scheduleNeedAlert();
}
function write(){if(save)try{persist(save,localStorage,ACTIVE_SAVE_KEY);}catch(e){const el=$('#parent-message');if(el)el.textContent='Não foi possível salvar neste aparelho. Faça um backup.';}}
function saveDraft(){if(!save||creatingNew)try{saveCreatorSession(localStorage,DRAFT_KEY,draft,step,creatingNew);}catch(e){console.warn('Não foi possível salvar criação',e);}}
/* Salva a última fração de tempo ativo antes de suspender. Tempo minimizado NÃO envelhece o pet. */
function checkpoint(){
 const now=Date.now();saveDraft();
 if(!save||creatingNew)return;
 if(save.sleeping){const delta=now-lastSleepTick;if(Number.isFinite(delta)&&delta>0&&delta<=5000)save=restSleep(save,delta,now);lastSleepTick=now;}
 else if(!document.querySelector('#play-screen')?.hidden&&['ready','ambient','moving','perceiving','preparing','acting','reacting','minigame','event'].includes(status)){
  const delta=now-lastTick;
  if(Number.isFinite(delta)&&delta>0&&delta<=60_000)save=advance(save,delta,now,status==='ready').save;
 }
 lastTick=now;
 const world=$('#world'),wrap=$('#pet-wrap');
 if(world&&wrap&&world.clientWidth&&save.phase!=='egg'){
  const cssLeft=parseFloat(getComputedStyle(wrap).left);if(Number.isFinite(cssLeft))currentX=Math.max(20,Math.min(80,cssLeft/world.clientWidth*100));
 }
 save={...save,viewX:currentX};write();
}
function explainLowEnergy(){
 say(`O pet precisa de pelo menos ${MIN_ENERGY_TO_PLAY}% de energia para brincar. Hora de dormir! 🌙`);
}
// Recalcular quando a barra de energia cai sem mudar a tela/status.
function updatePlayAvailability(){
 const active=['ready','ambient'].includes(status);
 const playable=canPlay(save);
 // Não bloquear a entrada de Diversão somente por energia baixa:
 // openDiversao/doCare já informam o motivo e preservam a regra de 30%.
 const locked=!active||!save||save.phase==='egg'||Boolean(save.sleeping);
 for(const button of document.querySelectorAll('[data-action-group="fun"],#activity-open')){
  button.disabled=locked;
  button.setAttribute('aria-disabled',String(locked));
  button.title=locked?'Aguarde o pet ficar acordado':playable?'Brincar e se divertir':`Toque para saber: o pet precisa de ${MIN_ENERGY_TO_PLAY}% de energia para brincar.`;
 }
 const funNeed=document.querySelector('[data-need-indicator="play"]');
 if(funNeed){funNeed.classList.toggle('is-unavailable',locked||!playable);funNeed.setAttribute('aria-disabled',String(locked||!playable));
  funNeed.title=playable?'Diversão':`Energia baixa! Durma até ${MIN_ENERGY_TO_PLAY}% para brincar.`;}
 const legacyPlay=document.querySelector('#care-grid [data-care="play"]');
 if(legacyPlay)legacyPlay.disabled=locked;
}
function syncNeedButtons(){
  const available=['ready','ambient'].includes(status),sleeping=status==='sleeping';
  document.querySelectorAll('#needs-dashboard .need-indicator').forEach(button=>{
    const type=button.dataset.needIndicator;
    button.disabled=Boolean(save?.phase==='egg'||(!available&&!(sleeping&&type==='sleep')));
    button.setAttribute('aria-pressed','false');
    if(type==='sleep'){
      button.querySelector('use')?.setAttribute('href',sleeping?'#i-wake':'#i-sleep');
      const title=button.querySelector('.need-name');if(title)title.textContent=sleeping?'Acordar':'Sono';
      button.setAttribute('aria-label',sleeping?'Acordar o pet':'Dormir: '+(button.dataset.needDescription||'energia'));
    }
  });
}
function setStatus(next){
  status=next;const available=['ready','ambient'].includes(next);
  $('#world').dataset.state=next;
  const waveButton=$('#area-objects [data-object="wave"]');
  if(waveButton)waveButton.disabled=!available||save?.phase==='egg';
  $('#care-grid').querySelectorAll('button').forEach(b=>b.disabled=(!available&&!(next==='sleeping'&&(b.dataset.care==='sleep'||b.id==='action-back')))||save?.phase==='egg');
  $('#parents-open').disabled=!available&&next!=='creating'&&next!=='sleeping';
  const sb=document.querySelector('[data-care="sleep"]');if(sb){
    const label=[...sb.children].find(child=>child.tagName==='SPAN'&&!child.classList.contains('need-face')&&!child.classList.contains('need-meter'));
    if(label)label.textContent=next==='sleeping'?'Acordar':'Sono';
    sb.setAttribute('aria-pressed',String(next==='sleeping'));
    const symbol=sb.querySelector('use');
    if(symbol)symbol.setAttribute('href',next==='sleeping'?'#i-wake':'#i-sleep');
  }
  $('#need-cue').classList.toggle('quiet',!available);
  syncNeedButtons();
  if($('#area-open'))$('#area-open').disabled=!available;
  if($('#activity-open'))$('#activity-open').disabled=!available;
  for(const id of ['outfit-open','shoes-open'])if($('#'+id))$('#'+id).disabled=!available||save?.phase==='egg';
  // Diversão e Visual obedecem ao MESMO bloqueio dos cuidados durante o sono.
  $('#action-groups')?.querySelectorAll('button').forEach(button=>{
    button.disabled=!available||save?.phase==='egg';
    button.setAttribute('aria-disabled',String(button.disabled));
  });
  const funNeed=document.querySelector('[data-need-indicator="play"]');
  if(funNeed){funNeed.classList.toggle('is-unavailable',!available||save?.phase==='egg');funNeed.setAttribute('aria-disabled',String(!available||save?.phase==='egg'));}
  updatePlayAvailability();
  const shortcut=$('#album-shortcut');
  if(shortcut)shortcut.disabled=!available||!save||save.phase==='egg';
  renderFamilyGameEntry();
  renderAlbumPlacementHint();
}

function renderFamilyGameEntry(){
  const family=$('#family-games-shortcut');if(!family)return;
  family.hidden=!save||save.phase==='egg'||creatingNew||status==='creating'||Boolean($('#world')?.dataset.hatch)||Boolean(actionGroup);
  family.disabled=!['ready','ambient','sleeping'].includes(status);
}
function renderActionGroups(){
  const groups=$('#action-groups'),grid=$('#care-grid');if(!groups||!grid)return;
  // Identifica apenas a aba Visual, sem alterar o arranjo das necessidades.
  grid.dataset.actionView=actionGroup||'';
  groups.hidden=Boolean(actionGroup);grid.hidden=!actionGroup;renderFamilyGameEntry();
  groups.querySelectorAll('[data-action-group]').forEach(button=>button.setAttribute('aria-expanded',String(button.dataset.actionGroup===actionGroup)));
  grid.querySelectorAll(':scope > button').forEach(button=>{
    button.hidden=button.id!=='action-back'&&button.dataset.actionGroup!==actionGroup;
  });
}
function openActionGroup(group){
  if(group==='fun'){if(['ready','ambient'].includes(status)&&save?.phase!=='egg')openDiversao();return;}
  if(!['fun','style'].includes(group)||!['ready','ambient'].includes(status)||save?.phase==='egg')return;
  if(status==='ambient')cancelAmbient();actionGroup=group;renderActionGroups();
}
function closeActionGroup(){actionGroup=null;renderActionGroups();}
function drawNeeds(){
  for(const button of document.querySelectorAll('#care-grid button[data-care]')){
    const type=button.dataset.care,value=save.needs[CARE[type].need],info=needStatus(value);
    button.dataset.level=info.level;
    button.classList.toggle('needy',info.request&&save.phase!=='egg');
    button.setAttribute('aria-label',`${type==='sleep'&&save.sleeping?'Acordar':type==='food'?'Comida':type==='water'?'Água':type==='bath'?'Banho':type==='potty'?'Banheiro':type==='sleep'?'Sono':type==='love'?'Carinho':type==='injection'?'Saúde':'Diversão'}: ${info.description}`);
    const indicator=document.querySelector(`[data-need-indicator="${type}"]`);
    indicator.dataset.level=info.level;indicator.dataset.needDescription=info.description;indicator.setAttribute('aria-label',type==='sleep'&&save.sleeping?'Acordar o pet':button.getAttribute('aria-label'));
    indicator.title=indicator.getAttribute('aria-label');
    indicator.querySelector('.need-meter').innerHTML=`<i class="filled" style="width:${Math.max(0,Math.min(100,value))}%"></i>`;
    indicator.querySelector('.need-face').innerHTML=`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M8 8v1m8-1v1M7 14${info.level===3?'q5 6 10 0':info.level===2?'h10':'q5-3 10 0'}"/></svg>`;
  }
  syncNeedButtons();
  updatePlayAvailability();
  syncNeedAlerts();
}
function say(message){$('#care-message').textContent=message;}
let effectHideTimer=null;
function clearEffect(){
  clearTimeout(effectHideTimer);effectHideTimer=null;
  const el=$('#world-effect');el.classList.remove('show');el.innerHTML='';
  stopAffectionFx();
}
function renderGrowth(){
  if(!save)return;
  const room=save.room||{bed:'cloud',rug:'sun',toy:save.playToy||'ball'};
  $('#bed').dataset.style=room.bed;$('#room-rug').dataset.style=room.rug;
  $('#room-toy').dataset.style=room.toy;
  $('#room-toy').innerHTML=TOY_ART[room.toy]||TOY_ART.ball;
  renderRoomChoices();renderToyChoices();
  scene=save.scene||'garden';renderArea();
  $('#phase-name').textContent=save.name?`${save.name} · ${phaseLabel[save.phase]}`:phaseLabel[save.phase];
  $('#growth-dots').innerHTML=growthCharm(save.phase);
  $('#egg').hidden=save.phase!=='egg'&&!$('#egg').classList.contains('egg-opening');$('#pet-wrap').hidden=save.phase==='egg';
  $('#pet-wrap').dataset.phase=save.phase;
  $('#egg').style.setProperty('--egg-color',colorHex[save.appearance.color]);
  const mark=selectionOf(save.appearance).col.a;
  $('#egg').style.setProperty('--egg-mark',mark);
  $('#egg').dataset.markings=save.appearance.markings;
  drawPet(playArt,save.appearance,save.phase,moodFromNeeds(save.needs));
  constrainPosition();
  if(save.phase!=='egg'){
    const need=lowestNeed(save),low=needStatus(save.needs[need]).request;
    const cue=$('#need-cue');
    cue.hidden=!low;
    cue.dataset.cueNeed=need;
    cue.setAttribute('aria-label','Atender pedido de '+NEED_CUE_LABEL[need]);
    cue.style.setProperty('--need-cue-icon',`url("./assets/ui-v88/idle_48/${NEED_CUE_ART[need]}.png")`);
    // Não recriar os quadros a cada atualização das barras: evita o pisca-pisca.
    if(!cue.querySelector('.need-cue-bubble'))cue.innerHTML='<span class="need-cue-bubble" aria-hidden="true"></span><span class="need-cue-icon" aria-hidden="true"></span>';
    playArt.dataset.request=need;
    drawNeeds();
  }else $('#need-cue').hidden=true;
  setStatus(status);
}
function renderToyChoices(){
  if(toyPhase===save.phase)return;
  toyPhase=save.phase;
  const names={ball:'Bola',bubbles:'Bolhas',kite:'Pipa',drum:'Tambor',car:'Carrinho',rattle:'Chocalho',book:'Livro de figuras',plush:'Pelúcia',surprise:'Caixa surpresa',instrument:'Instrumento'};
  $('#toy-picker').innerHTML=TOYS.filter(toy=>toyAvailable(toy,save.phase)).map(toy=>`<button type="button" data-toy="${toy}" data-decoration-kind="${toy}" aria-label="${names[toy]}">${TOY_ART[toy]}</button>`).join('')+'<button id="toy-close" type="button" aria-label="Fechar brinquedos">×</button>';
}
function roomOptionArt(key,value){
  if(key==='toy')return TOY_ART[value];
  if(key==='wall')return `<span class="room-swatch" style="background:${ROOM_WALL_COLORS[value]}"></span>`;
  if(key==='bed')return `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M5 35q27-22 54 0v18H5Z" fill="${value==='leaf'?'#99d7ad':value==='moon'?'#a8baf4':'#d9baf3'}" stroke="#2d5282" stroke-width="4"/><path d="M6 35q26 18 52 0" fill="none" stroke="#fff" stroke-width="3"/></svg>`;
  return `<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="38" rx="26" ry="15" fill="${value==='flower'?'#f5bddb':value==='rainbow'?'#a8d9f6':'#ffdfa0'}" stroke="#2d5282" stroke-width="3"/><circle cx="32" cy="37" r="6" fill="#fff"/></svg>`;
}
function roomOptionAvailable(key,value){
  if(key==='bed'&&value==='leaf')return save.careKinds.length>=3;
  if(key==='rug'&&value==='flower')return save.careKinds.length>=5;
  if(key==='bed'&&value==='moon')return ['young','adult'].includes(save.phase);
  if(key==='rug'&&value==='rainbow')return save.phase==='adult';
  if(key==='toy')return toyAvailable(value,save.phase);
  return true;
}
function renderRoomChoices(){
  const host=$('#room-options');if(!host)return;
  const selected=save.room||{bed:'cloud',rug:'sun',toy:'ball',wall:'lavender'};
  host.innerHTML=ROOM_OPTIONS[roomCategory].filter(value=>roomOptionAvailable(roomCategory,value)).map(value=>`<button type="button" data-room="${roomCategory}" data-value="${value}" aria-label="${value}" aria-pressed="${selected[roomCategory]===value}">${roomOptionArt(roomCategory,value)}</button>`).join('');
  $('#room-picker').querySelectorAll('[data-room-tab]').forEach(button=>button.setAttribute('aria-pressed',button.dataset.roomTab===roomCategory));
}
function renderArea(){
  area=AREAS.includes(save?.area)?save.area:'garden';
  const art=area==='garden'?(SCENES[scene]||SCENES.garden):AREA_SCENES[area];
  const shown=area==='garden'?scene:area;
  const stage=$('#scene-art');
  if(renderScene(stage,shown,true)){
    sceneClock=performance.now();sceneWatchIndex=0;sceneLookUntil=0;sceneLookMarker=null;
    resetGaze();
  }
  $('#scene-life').innerHTML=''; // Os objetos V63 já estão nos 40 quadros: não duplicar pássaros/borboletas.
  $('#world').dataset.area=area;
  $('#world').dataset.petLighting=shown;
  if(area!=='garden')$('#event-hint').hidden=true;
  $('#world').style.setProperty('--room-wall',ROOM_WALL_COLORS[save?.room?.wall]||ROOM_WALL_COLORS.lavender);
  $('#bed').hidden=save?.phase==='egg'||area!=='bedroom';
  $('#room-rug').hidden=save?.phase==='egg'||area!=='bedroom';
  $('#room-toy').hidden=save?.phase==='egg'||area!=='bedroom';
  const lamp=area==='bedroom'
    ?`<button type="button" data-object="lamp" aria-label="Acender ou apagar o abajur" aria-pressed="${lampOn}">${OBJECT_ART.lamp}</button>`
    :'';
  const wave=`<button type="button" data-object="wave" aria-label="Acenar" ${['ready','ambient'].includes(status)?'':'disabled'}>${OBJECT_ART.wave}</button>`;
  $('#area-objects').innerHTML=save?.phase==='egg'?'':lamp+wave;
  renderDecorations();
  $('#world').classList.toggle('lamp-off',area==='bedroom'&&!lampOn);
  $('#area-map').querySelectorAll('[data-area]').forEach(button=>button.setAttribute('aria-pressed',button.dataset.area===area));
  syncSceneAudio();
}
async function changeArea(next){
  if(!AREAS.includes(next)||!['ready','ambient'].includes(status)||next===area)return;
  selectedDecoration=null;
  if(status==='ambient')cancelAmbient();
  const token=++flow;setStatus('moving');$('#area-map').hidden=true;clearEffect();
  if(save.phase!=='egg'&&!await moveTo(72,token))return;
  if(token!==flow)return;
  save=noteMoment({...save,area:next},next==='bedroom'?'bedroom':next==='kitchen'?'kitchen':'');write();renderArea();
  const wrap=$('#pet-wrap');wrap.classList.remove('moving');wrap.classList.remove('turn-left');
  currentX=30;wrap.style.transition='none';wrap.style.left='30%';void wrap.offsetWidth;wrap.style.transition='';
  if(save.phase!=='egg'&&!await moveTo(50,token))return;
  setMotion(playArt,'idle');setStatus('ready');
}
function resetEggTaps(){
  const egg=$('#egg');
  eggTaps=0;
  delete $('#world').dataset.hatch;
  egg.classList.remove('egg-opening');
  egg.style.removeProperty('--egg-crack-offset');
  egg.setAttribute('aria-label',`Toque ${EGG_TAPS} vezes para abrir o ovo`);
  for(const dot of $('.egg-tap-dots').children)dot.classList.remove('lit');
  for(const branch of $('#egg-crack-branches').children)branch.classList.remove('lit');
  $('.egg-tap-sparks').replaceChildren();
  egg.disabled=false;
}
function sparkBurst(layer,{x,y},eggBurst=false){
  const burst=document.createElementNS(layer.namespaceURI,'g');
  burst.setAttribute('transform',`translate(${x} ${y})`);
  const ring=document.createElementNS(layer.namespaceURI,'circle');
  ring.classList.add('egg-tap-ring');
  ring.setAttribute('r',9);
  const outerRing=ring.cloneNode();
  outerRing.classList.add('egg-tap-ring-outer');
  burst.append(ring,outerRing);

  const count=eggBurst?22:16;
  const rotation=Math.random()*Math.PI*2;
  const reach=eggBurst?102:82;
  for(let i=0;i<count;i++){
    const angle=rotation+i*2*Math.PI/count;
    const distance=reach*(i%2===0?.91:.60)+Math.random()*12;
    const dx=Math.cos(angle)*distance;
    const dy=Math.sin(angle)*distance-(eggBurst?24:0);
    const radius=i%4===0?6:i%2===0?3.6:2.4;
    const tip=radius*1.6;
    const shoulder=radius*.22;
    const spark=document.createElementNS(layer.namespaceURI,'path');
    spark.classList.add('egg-flying-spark');
    spark.setAttribute('d',`M0 ${-tip} Q${shoulder} ${-shoulder} ${radius} 0 Q${shoulder} ${shoulder} 0 ${tip} Q${-shoulder} ${shoulder} ${-radius} 0 Q${-shoulder} ${-shoulder} 0 ${-tip}Z`);
    spark.style.setProperty('--spark-x',`${dx}px`);
    spark.style.setProperty('--spark-y',`${dy}px`);
    burst.append(spark);
  }
  layer.append(burst);
  const motion=burst.getAnimations({subtree:true});
  void Promise.allSettled(motion.map(effect=>effect.finished)).then(()=>burst.remove());
  return ring.getAnimations()[0]?.finished.catch(()=>{});
}
function resetCreatorScroll(){
  $('#creator-scroll').scrollTo({top:0,behavior:'instant'});
  $('#create-screen .creator')?.scrollTo({top:0,behavior:'instant'});
}
function bindCreatorScroll(){
  const panel=$('#creator-scroll'), content=$('#creator-content'), tray=$('#create-screen .creator');
  const pane=()=>panel;
  const options=$('#choice-list'), hint=$('#creator-scroll-hint');
  hint.setAttribute('aria-label','Rolar para ver mais opções');
  const hasMore=el=>el.clientHeight>0&&el.scrollHeight-el.clientHeight-el.scrollTop>2;
  const fitRows=()=>{
    if(!panel.clientHeight||!options.classList.contains('two-row-options')||!options.getClientRects().length){
      options.style.removeProperty('--fit-rows');options.style.removeProperty('--peek');return;
    }
    const grid=getComputedStyle(options),row=parseFloat(grid.gridAutoRows),gap=parseFloat(grid.rowGap)||0;
    if(!(row>0))return;
    const bounds=options.getBoundingClientRect(),view=panel.getBoundingClientRect();
    // Mede a partir do início do conteúdo, não da posição atual da rolagem.
    // Guarda o espaço dos controles que vêm depois da lista, inclusive a paleta.
    const before=bounds.top-view.top+panel.scrollTop;
    const after=Math.max(0,content.getBoundingClientRect().bottom-bounds.bottom);
    const available=panel.clientHeight-before-after;
    const columns=grid.gridTemplateColumns.trim().split(/\s+/).length || 4;
    const total=Math.ceil(options.childElementCount/columns);
    const rows=Math.min(total,Math.max(2,Math.floor((available+gap+.25)/(row+gap))));
    const occupied=rows*(row+gap)-gap;
    const peek=total>rows ? Math.max(0,Math.min(24,Math.floor(panel.clientHeight-before-occupied-10))) : 0;
    if(options.style.getPropertyValue('--fit-rows')!==String(rows))options.style.setProperty('--fit-rows',rows);
    if(options.style.getPropertyValue('--peek')!==peek+'px')options.style.setProperty('--peek',peek+'px');
  };
  const targetBelow=()=>{
    const panel=pane();
    if($('#create-screen').dataset.creatorMode==='matrix')return null;
    if(!panel.clientHeight)return null;
    if(!hasMore(options))return hasMore(panel)?panel:null;
    const listBox=options.getBoundingClientRect(), view=panel.getBoundingClientRect();
    // Se a lista está à vista, a dica avança suas opções, não a página.
    return !hasMore(panel)||(listBox.top>=view.top-2&&listBox.bottom<=view.bottom+2)?options:panel;
  };
  const update=()=>{
    fitRows();
    const target=targetBelow();
    if(!target&&document.activeElement===hint)$('#create-next').focus({preventScroll:true});
    hint.hidden=!target;
    if(target)hint.setAttribute('aria-controls',target.id);
  };
  const observer=new ResizeObserver(update);
  [panel,tray,content,options].forEach(el=>observer.observe(el));
  new MutationObserver(update).observe(options,{childList:true});
  [panel,tray,options].forEach(el=>el.addEventListener('scroll',update,{passive:true}));
  hint.addEventListener('click',()=>{
    const target=targetBelow();
    if(!target)return;
    const behavior=matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
    if(target===options){
      const panel=pane();
      const listBox=options.getBoundingClientRect(), view=panel.getBoundingClientRect();
      if(listBox.top<view.top-2||listBox.bottom>view.bottom+2){
        panel.scrollBy({top:listBox.top-view.top-4,behavior:'instant'});
      }
    }
    const styles=getComputedStyle(options);
    const row=parseFloat(styles.gridAutoRows)+(parseFloat(styles.rowGap)||0);
    target.scrollBy({top:target===options&&row>0?row:Math.max(90,Math.round(target.clientHeight*.66)),behavior});
  });
}
let creatorCategories;
function openFirstCreatorCategories(){
  const open=()=>{if(status==='creating'&&step===0)creatorCategories?.open();};
  const intro=$('#mpp-abertura');
  if(intro?.open)intro.addEventListener('close',open,{once:true});
  else open();
}
function showScreen(){
  const enteringCreator=$('#create-screen').hidden&&(!save||creatingNew);
  resetEggTaps();
  stopSleepTimer();
  stopAirMotion(false);actionGroup=null;renderActionGroups();
  window.scrollTo(0,0);
  $('#extras-shade').hidden=true;for(const id of ['room-picker','album','discovery','wardrobe-panel'])$(`#${id}`).hidden=true;
  $('#create-screen').hidden=!!save&&!creatingNew;
  $('#play-screen').hidden=!save||creatingNew;
  $('#header-map-slot').hidden=!save||creatingNew;
  $('#tap-effects-open').hidden=!save||creatingNew;
  // O indicador de fase fica compacto no cabeçalho somente durante o jogo.
  $('#phase-line').hidden=!save||creatingNew;
  unmountScene($('#create-screen').hidden?$('#create-scene-art'):$('#scene-art'));
  $('#creation-cancel').hidden=!(save&&creatingNew);
  $('#create-quick').hidden=$('#create-screen').hidden;
  $('#creation-heading').hidden=Boolean(save&&!creatingNew);
  if(save&&!creatingNew){renderGrowth();if(save.sleeping){setStatus('sleeping');setMotion(playArt,'sleep-rest');startSleepTimer();}else setStatus('ready');}
  else {setStatus('creating');renderCreator();resetCreatorScroll();if(enteringCreator&&step===0)openFirstCreatorCategories();}
  if(save?.phase==='egg'&&!creatingNew)say(`Dê ${EGG_TAPS} toques no ovo para conhecer seu amigo!`);
  syncSceneAudio();
  syncNeedAlerts();
}
function drawAlbum(){
  $('#album-worn-shoe')?.remove();
  const worn=save.appearance.shoes;
  if(worn&&worn!=='none'&&OPTIONS.shoes.includes(worn)){
    $('#album-grid').insertAdjacentHTML('beforebegin',`<div id="album-worn-shoe" class="album-worn-shoe">${wardrobeThumbnail('shoes',worn,save.appearance,save.phase)}<span>${wardrobeNames.shoes[worn]}</span></div>`);
  }
  const labels=ALBUM_V87_LABELS;
  const found=save.moments||[],alwaysAvailable=new Set(['butterfly','ball','bubbles']);
  $('#album-grid').innerHTML=ALBUM_OBJECTS.map(moment=>{
    const available=true;
    return `<button type="button" class="album-card ${available?'found':'locked'}" data-album-moment="${moment}" aria-label="${labels[moment]}" ${available?'':'disabled'}><span class="album-object" data-decoration-kind="${moment}">${decorationArt(moment)}</span><span class="album-name">${labels[moment]}</span></button>`;
  }).join('');
}
function decorationArt(kind){if(['birth','young','adult'].includes(kind)){const {sel,col}=selectionOf(save.appearance);return svg(pixelPet(sel,col,{stage:stageOf(kind==='birth'?'baby':kind),mood:'happy',outfit:save.appearance.outfit,shoes:save.appearance.shoes,partSizes:save.appearance.partSizes,partColors:save.appearance.partColors,mouthOffset:save.appearance.mouthOffset,hands:save.appearance.hands,handPosition:save.appearance.handPosition,partPositions:save.appearance.partPositions}));}return albumV87Sprite(kind)||TOY_ART[kind]||ACTIVITY_ART[kind]||EVENT_ART[kind]||({butterfly:OBJECT_ART.butterfly,bedroom:OBJECT_ART.lamp,kitchen:OBJECT_ART.food,decor:roomOptionArt('bed',save.room?.bed||'cloud')})[kind]||item(({food:'food',water:'water',bath:'bath',play:'play'})[kind]||'play');}
function markAlbumPlacement(){
 try{
   if(localStorage.getItem(ALBUM_GUIDE_KEY)==='1')return;
   localStorage.setItem(ALBUM_GUIDE_KEY,'1');
   void mirrorNativeValue(ALBUM_GUIDE_KEY,'1');
 }catch{}
}
function renderAlbumPlacementHint(){
 const hint=$('#album-placement-guide');if(!hint)return;
 let hasPlaced=false;
 try{hasPlaced=localStorage.getItem(ALBUM_GUIDE_KEY)==='1'}catch{}
 const show=['ready','ambient'].includes(status)&&Boolean(chosenDecoration)&&!hasPlaced&&!(save?.decorations?.length);
 hint.hidden=!show;
 if(show&&hint.dataset.kind!==chosenDecoration){
   hint.dataset.kind=chosenDecoration;
   hint.querySelector('.album-placement-figure').innerHTML=decorationArt(chosenDecoration);
 }
}
function renderDecorations(){renderAlbumPlacementHint();const layer=$('#decorations');if(!layer)return;layer.innerHTML=(save?.decorations||[]).map((d,index)=>d.area===area?`<button type="button" class="scene-decoration ${selectedDecoration===index?'selected':''}" data-decoration-index="${index}" data-decoration-kind="${d.kind}" aria-label="Selecionar lembrança" aria-pressed="${selectedDecoration===index}" style="left:${d.x}%;top:${d.y}%"><span class="decoration-art">${decorationArt(d.kind)}</span></button>`:'').join('');const hidden=selectedDecoration===null||!save?.decorations?.[selectedDecoration]||save.decorations[selectedDecoration].area!==area;for(const id of ['decoration-remove','decoration-use']){const button=$('#'+id);if(button)button.hidden=hidden;}const cancel=$('#decoration-cancel');if(cancel)cancel.hidden=hidden&&!chosenDecoration;}
function updateDecoration(index,x,y,remove=false){
 if(!save?.decorations?.[index]||save.decorations[index].area!==area)return false;
 const decorations=save.decorations.map(d=>({...d}));if(remove)decorations.splice(index,1);else Object.assign(decorations[index],{x:Math.max(8,Math.min(92,x)),y:Math.max(20,Math.min(88,y))});
 const next={...save,decorations};try{persist(next,localStorage,ACTIVE_SAVE_KEY);}catch(error){say('Não foi possível salvar neste aparelho.');return false;}
 save=next;selectedDecoration=null;renderDecorations();return true;
}
async function interactDecoration(index){
 if(!save?.decorations?.[index]||status!=='ready')return;
 const object=save.decorations[index];if(object.area!==area)return;
 selectedDecoration=null;renderDecorations();const token=++flow;setStatus('moving');
 if(!await moveTo(object.x,token))return;
 const target=$(`#decorations [data-decoration-index="${index}"]`);
 if(target){const box=target.getBoundingClientRect();aimPetAt(box.left+box.width/2,box.top+box.height/2,false);target.classList.add('interacting');}
 setStatus('acting');setMotion(playArt,'curious');if(!await hold(550,token))return;
 const motion=({food:'food-ready',water:'water-sip',bath:'bath-sponge',play:'play-reach',butterfly:'butterfly-reach',ball:'car-push',bubbles:'butterfly-reach',kite:'kite-reach',drum:'drum-beat',car:'car-push',rattle:'rattle-shake',book:'book-page',plush:'plush-hug',instrument:'instrument-play',flowers:'flower-water',stars:'star-find',rainbow:'look-up',snow:'curious',gift:'surprise-open',surprise:'surprise-open',bedroom:'settle',decor:'settle'})[object.kind]||'look';
 setMotion(playArt,motion);if(!await hold(1100,token))return;setMotion(playArt,'happy');sound([480,570]);
 if(!await hold(700,token))return;target?.classList.remove('interacting');resetGaze();setMotion(playArt,'idle');setStatus('ready');scheduleAmbient();
}
function placeDecoration(kind,x,y){
 const available=ALBUM_OBJECTS.includes(kind);
 if(!save||!ALBUM_OBJECTS.includes(kind)||!available||(save.decorations||[]).length>=20||(save.decorations||[]).filter(d=>d.kind===kind).length>=2)return false;
 const next={...save,decorations:[...(save.decorations||[]),{kind,area,x:Math.max(8,Math.min(92,x)),y:Math.max(20,Math.min(88,y))}]};
 try{persist(next,localStorage,ACTIVE_SAVE_KEY);}catch(error){say('Não foi possível salvar neste aparelho.');return false;}
 save=next;markAlbumPlacement();renderDecorations();const items=$('#decorations').querySelectorAll('.scene-decoration');items[items.length-1]?.classList.add('just-placed');say('');return true;
}
function cancelAlbumDrag(restore=true){
 if(!albumDrag)return;albumDrag.ghost?.remove();albumDrag=null;$('#album').style.opacity='';
 if(restore&&status==='album'){$('#album').hidden=false;$('#extras-shade').hidden=false;}
}
let playroomFamily,playroomPet,playroomEarned=false;
function getPlayroom(familyOnly){
 const cached=familyOnly?playroomFamily:playroomPet;
 if(cached)return cached;
 const room=createPlayroom({
  ...(familyOnly?{}:{host:$('#play-screen'),inlineStage:$('#world')}),
  imageUrl:'./assets/scene-roam/garden-still.webp',
  getPetCanFly:()=>Boolean(save&&petCanFly(save.appearance)),
  getSoundEnabled:()=>soundAllowed('effects'),
  getPet:()=>save&&save.phase!=='egg'?decorationArt(save.phase==='young'?'young':save.phase==='adult'?'adult':'birth'):null,
  canStartPet:()=>canPlay(save),
  onSleep:()=>void doCare('sleep'),
  onPetRound:()=>{playroomEarned=true;},
  onClose:()=>{
   const played=playroomEarned;playroomEarned=false;
   if(status!=='activities')return;
   if(played&&save&&!save.sleeping){const token=++flow;authorizedPlayToken=token;commitCare('play',token);}
   else setStatus(save?.sleeping?'sleeping':'ready');
   syncSceneAudio();
   if(!familyOnly)$('#action-groups [data-action-group=fun]')?.focus({preventScroll:true});
  },
 });
 if(familyOnly)playroomFamily=room;else playroomPet=room;
 return room;
}
function openPlayroom(familyOnly=false){
 if(!save||save.phase==='egg'||creatingNew)return;
 if(status==='ambient')cancelAmbient();
 if(status!=='ready'&&!(familyOnly&&status==='sleeping'))return;
 setStatus('activities');
 stopCurrentNeedAlert();syncSceneAudio();
 getPlayroom(familyOnly).open({familyOnly});
}
function openDiversao(){openPlayroom();}
async function launchActivity(key){
  if(!activityAvailable(key,save.phase)||status!=='ready')return;
  if(!canPlay(save)){explainLowEnergy();updatePlayAvailability();return;}
  const destination=['adventure','flowers','stars','race'].includes(key)||EVENTS.includes(key)?'garden':key==='tidy'?'bedroom':area;
  if(area!==destination){await changeArea(destination);if(status!=='ready'||area!==destination||document.hidden)return;}
  save=noteInteraction(save);write();const token=++flow;authorizedPlayToken=token;
  if(EVENTS.includes(key)){startEvent(key,token);return;}
  if(key==='adventure'){startGardenAdventure(token);return;}
  if(key==='peek'){startPeek(token);return;}
  if(key==='sequence'){startSequence(token);return;}
  if(key==='dance'){startDance(token);return;}
  if(key==='paint'){startPainting(token);return;}
  startMiniGame(token,key);
}
function recordDiscovery(){
  const found=nextDiscovery(save);if(!found||status==='creating')return;
  save={...save,discoveries:[...(save.discoveries||[]),found]};write();
}
function miniArt(key,value){
  if(key==='scene')return `<span class="choice-pet v64-scene-choice v66-scene-choice">${sceneMarkup(value,'preview')}</span>`;
  if(key==='color')return `<span class="choice-art swatch-art" style="background:${colorHex[value]}"></span>`;
  if(key==='outfit'||key==='shoes')return `<span class="choice-pet creator-wardrobe-art" aria-hidden="true">${wardrobeThumbnail(key,value,draft,'baby')}</span>`;
  const candidate={...draft,[key]:value};
  const {sel,col}=selectionOf(candidate);
  // Mantém a pose e o enquadramento das mãos independentes do tronco do pet.
  if(key==='hands')sel.body=selectionOf(DEFAULT_APPEARANCE).sel.body;
  const partIcon=creatorPartIcon(key,value,sel,col,{hands:value,partColors:candidate.partColors});
  return `<span class="choice-pet creator-part-art" aria-hidden="true">${partIcon}</span>`;
}
const draftPartPosition=key=>partPosition(key,key==='hands'?draft.handPosition:draft.partPositions?.[key]);
function renderPartPosition(key){
  const {x,y}=draftPartPosition(key);
  for(const axis of ['x','y']){
    const input=$('#hand-position-'+axis);
    [input.min,input.max]=PART_POSITION_LIMITS[key][axis];
  }
  const eye=key==='eyes';
  const group=$('#hand-position-adjust');
  group.dataset.part=key;
  group.querySelector('label[for="hand-position-x"] > span').textContent=eye?'↔ Distância entre os olhos':'↔ Distância';
  group.querySelector('label[for="hand-position-y"] > span').textContent=eye?'↕ Altura dos olhos':'↕ Altura';
  $('#hand-position-x').setAttribute('aria-label',eye?'Distância entre os olhos':'Aproximar ou afastar a peça do corpo');
  $('#hand-position-y').setAttribute('aria-label',eye?'Altura dos olhos':'Subir ou descer a peça pelo corpo');
  $('#hand-position-x').value=String(x);
  $('#hand-position-y').value=String(y);
  $('#hand-position-x').setAttribute('aria-valuetext',x<0?'Mais perto':x>0?'Mais afastado':'Padrão');
  $('#hand-position-y').setAttribute('aria-valuetext',y<0?'Mais alto':y>0?'Mais baixo':'Padrão');
  $('#hand-position-x-label').textContent=x<0?`\u2192\u2190 ${-x} px`:x>0?`\u2190\u2192 ${x} px`:'Centro';
  $('#hand-position-y-label').textContent=y<0?`\u2191 ${-y} px`:y>0?`\u2193 ${y} px`:'Centro';
}
function renderCreator(){
  renderScene($('#create-scene-art'),draft.scene,'creator');
  syncChristmasAudio();
  drawPet(previewArt,draft,'baby');setMotion(previewArt,'idle');stopPetFrames(previewArt);
  saveDraft();
  const c=categories[step],segment=creatorSegment(categories,step);if(c.key==='scene')warmSpaceTracks();const list=$('#choice-list');const previousScroll=list.dataset.category===c.key?list.scrollTop:0;list.dataset.category=c.key;$('#category-title').textContent=c.title;$('#category-icon use').setAttribute('href',`#i-${c.icon}`);$('#step-count').textContent=`${segment.label} · ${segment.position}/${segment.size}`;
  // Vestido de princesa fica junto do vestido comum; o ID salvo da peça não muda.
  const values=c.key==='outfit'?['none','dress','princess',...OPTIONS.outfit.filter(v=>!['none','dress','princess'].includes(v))]:c.key==='scene'?SCENE_KEYS:OPTIONS[c.key];
  list.classList.toggle('two-row-options',values.length>8);
  $('#choice-list').innerHTML=values.map((value,i)=>{
    const label=c.key==='scene'?SCENE_LABELS[value]:c.key==='hands'?HAND_LABELS[value]:c.key==='shoes'?({none:'Sem sapatos',shoes:'Sapatinhos',sneakers:'Tênis',heels:'Saltinhos',boots:'Botinhas',slippers:'Pantufas',sandals:'Sandálias',rainboots:'Galochas',rollers:'Patins',highTops:'Tênis altos',ballet:'Balé',flipflops:'Chinelos',loafers:'Sociais',snowboots:'Botas de neve'})[value]:c.key==='outfit'?({none:'Sem roupa',dress:'Vestido',overalls:'Jardineira',vest:'Colete',cardigan:'Casaquinho',sailor:'Marinheiro',pajamas:'Pijama',hoodie:'Moletom',raincoat:'Capa de chuva',kimono:'Quimono',princess:'Princesa',superhero:'Super-herói',pirate:'Pirata',astronaut:'Astronauta',bee:'Abelhinha',wizardrobe:'Mago',winter:'Casaco de inverno',chef:'Chef',sport:'Esportiva',flower:'Floral',dinosaur:'Dinossauro'})[value]:c.key==='color'?({pink:'Rosa',blue:'Azul',green:'Verde',yellow:'Amarelo',purple:'Lilás',orange:'Laranja',red:'Vermelho',mint:'Menta',white:'Neve',pastelPeach:'Pêssego',mistBlue:'Azul névoa',sand:'Areia'})[value]:PARTS[c.key]?.[IDS[c.key]?.indexOf(value)]?.n||V59_LABELS[value]||'Sem';
    return `<button type="button" class="choice ${draft[c.key]===value?'selected':''}" data-choice="${value}" aria-label="${label}" aria-pressed="${draft[c.key]===value}">${miniArt(c.key,value)}<span>${label}</span></button>`;
  }).join('');
  list.scrollTop=previousScroll; // Não perde a posição das escolhas ao alterar o visual da peça.
  // Escolhas por ícones: as crianças não precisam ler para ajustar o visual.
  const sizeAdjust=CUSTOM_PARTS.includes(c.key)&&draft[c.key]!=='none';
  const positionAdjust=Object.hasOwn(PART_POSITION_LIMITS,c.key)&&draft[c.key]!=='none';
  const adjust=$('#creator-adjust');adjust.hidden=!sizeAdjust&&!positionAdjust;
  $('#part-size-adjust').hidden=!sizeAdjust;
  // V84.17: Boca usa apenas as cores originais da sprite; tamanho e altura permanecem configuráveis.
  const showColors=sizeAdjust&&c.key!=='mouth';
  adjust.querySelector('.colors-head').hidden=!showColors;
  $('#part-colors').hidden=!showColors;
  const mouthAdjust=$('#mouth-height-adjust');mouthAdjust.hidden=c.key!=='mouth'||draft.mouth==='none';
  if(!mouthAdjust.hidden){const value=mouthOffset(draft.mouthOffset);$('#mouth-height').value=String(value);$('#mouth-height-label').textContent=value<0?`↑ ${Math.abs(value)} px`:value>0?`↓ ${value} px`:'Centro';}
  $('#hand-position-adjust').hidden=!positionAdjust;
  if(positionAdjust)renderPartPosition(c.key);
  if(sizeAdjust){
    const value=draft.partSizes?.[c.key]??1;
    $('#part-size').value=String(value);
    $('#part-size-label').textContent=`${Math.round(value*100)}%`;
    const colors=$('#part-colors');colors.innerHTML=!showColors?'':Object.entries(PART_PALETTE).map(([name,hex])=>`<button type="button" class="part-color ${name==='base'?'part-default':''}" data-part-color="${name}" style="${hex?`--part-swatch:${hex}`:''}" title="${({base:'Original',pink:'Rosa',blue:'Azul',mint:'Menta',gold:'Dourado',purple:'Lilás',cream:'Creme',brown:'Marrom'})[name]}" aria-label="${name==='base'?'Cor original':name}" aria-pressed="${(draft.partColors?.[c.key]||'base')===name}">${name==='base'?'↩':''}</button>`).join('');
  }
  $('#create-back').disabled=segment.previous===null;
  $('#create-next').disabled=segment.next===null;
  $('#create-next').dataset.final='false'; // Nascer agora permanece no topo.
  $('#create-back').setAttribute('aria-label',`Filtro anterior em ${segment.label}`);
  $('#create-next').setAttribute('aria-label',`Próximo filtro em ${segment.label}`);
}
function finishCreation({quick=false}={}){
  if(status!=='creating'||$('#confirm-dialog').open)return;
  const commit=()=>{
    clearCreatorSession(localStorage,DRAFT_KEY);
    const converted=toSave(selectionOf(draft).sel,selectionOf(draft).col,'baby',draft.scene||'garden');save={...createSave(Date.now(),{...converted.appearance,outfit:draft.outfit||'none',shoes:draft.shoes||'none',hands:draft.hands,handPosition:handPosition(draft.handPosition),partPositions:{...draft.partPositions},partSizes:{...(draft.partSizes||{})},partColors:{...(draft.partColors||{})},mouthOffset:mouthOffset(draft.mouthOffset)}),scene:converted.scene};creatingNew=false;
    const url=new URL(location.href);url.searchParams.delete('criar');history.replaceState(null,'',url);
    write();setStatus('ready');showScreen();sound([440,590]);
    if(quick)requestAnimationFrame(()=>{
      if(save?.phase!=='egg')return;
      window.scrollTo(0,0);$('#egg').focus({preventScroll:true});
    });
  };
  if(save&&creatingNew)askConfirm('Criar outro pet?','O progresso do pet atual será substituído. Faça um backup antes se quiser guardá-lo.',commit);
  else commit();
}
function effect(type){
  // V89.9: confirmação sempre no canto inferior direito, independente do pet.
  const el=$('#world-effect');
  el.style.removeProperty('left');
  el.style.removeProperty('--v896-effect-bottom');
  el.dataset.careEffect=type;
  el.innerHTML='<span class="v896-effect-badge" aria-hidden="true"><span class="v896-effect-icon"></span></span>';
  el.classList.remove('show');void el.offsetWidth;el.classList.add('show');
  // Mesmo com 'reduzir movimento' no Android, o balão some depois da ação.
  clearTimeout(effectHideTimer);
  effectHideTimer=setTimeout(()=>{
    el.classList.remove('show');el.innerHTML='';
    effectHideTimer=null;
  },1600);
}
function sceneObject(type,x){
  const el=$('#scene-object');el.style.left=`${type==='food'?75:x<50?12:88}%`;el.innerHTML=item(type);el.dataset.eaten='0';el.dataset.kind=type;
  const art=NEED_CUE_ART[CARE[type]?.need];if(art)el.style.setProperty('--v899-prop-icon',`url("./assets/ui-v88/idle_48/${art}.png")`);
  el.classList.add('visible');
}
function constrainPosition(){
  if(!save||$('#play-screen').hidden)return;
  const wrap=$('#pet-wrap'),world=$('#world');
  const margin=Math.max(28,(wrap.clientWidth*(save.phase==='adult'?.6:.52)+8)/world.clientWidth*100);
  currentX=Math.max(margin,Math.min(100-margin,currentX));wrap.style.left=`${currentX}%`;
}
async function moveTo(x,token){
  const wrap=$('#pet-wrap');
  const margin=Math.max(28,(wrap.clientWidth*(save.phase==='adult'?.6:.52)+8)/$('#world').clientWidth*100);
  const target=Math.max(margin,Math.min(100-margin,x));
  if(Math.abs(currentX-target)<2)return true;
wrap.classList.toggle('turn-left',target<currentX);wrap.classList.add('moving');
  setMotion(playArt,'walk');wrap.style.left=`${target}%`;currentX=target;
  await sleep(1220);
  if(token!==flow)return false;
  wrap.classList.remove('moving');setMotion(playArt,'idle');
  return true;
}
let eyeGaze={x:0,y:0},lastEyeGazeAt=0;
function aimPetAt(clientX,clientY,brief=true){
  if(!save||save.phase==='egg'||!playArt)return;
  if(brief&&status==='ambient')cancelAmbient();
  const world=$('#world'),rect=world.getBoundingClientRect();
  const petX=rect.left+rect.width*currentX/100;
  const aim=gazeOffset(clientX,clientY,petX,rect.width,rect.top,rect.height);
  playArt.style.setProperty('--look-direction',`${aim.headAngle}deg`);
  playArt.style.setProperty('--look-lift',`${aim.headLift}px`);
  // Pupilas têm sua própria inércia. Cabeça acompanha suavemente, sem saltos.
  const flip=$('#pet-wrap').classList.contains('turn-left')?-1:1;
  const desired=clampGaze(aim.eyeX*flip*.9,aim.eyeY*.88);
  const now=performance.now();
  eyeGaze=easeGaze(eyeGaze,desired,lastEyeGazeAt?now-lastEyeGazeAt:80);
  lastEyeGazeAt=now;
  playArt.style.setProperty('--eye-x',`${Math.round(eyeGaze.x*20)/20}px`);
  playArt.style.setProperty('--eye-y',`${Math.round(eyeGaze.y*20)/20}px`);
  if(!brief||!['ready','ambient'].includes(status))return;
  setMotion(playArt,'look-target');clearTimeout(lookTimer);
  lookTimer=setTimeout(()=>{if(status==='ready'&&!$('#pet-wrap').classList.contains('flying')&&!$('#pet-wrap').classList.contains('jumping'))setMotion(playArt,'idle');resetGaze();},850);
}
function resetGaze(){
  if(!playArt)return;
  eyeGaze={x:0,y:0};lastEyeGazeAt=0;
  playArt.style.setProperty('--eye-x','0px');playArt.style.setProperty('--eye-y','0px');
  playArt.style.setProperty('--look-direction','0deg');playArt.style.setProperty('--look-lift','0px');
}

function stopGaze(){sceneLookMarker=null;sceneLookUntil=0;resetGaze();}
function gazeTargets(){
  const world=$('#world').getBoundingClientRect();
  const visible=element=>{if(!element||element.hidden||!element.getClientRects().length||Number(getComputedStyle(element).opacity)<.08)return false;const box=element.getBoundingClientRect();const x=box.left+box.width/2,y=box.top+box.height/2;return x>world.left+8&&x<world.right-8&&y>world.top+8&&y<world.bottom-8;};
  return [...document.querySelectorAll('#decorations .scene-decoration,#area-objects button,#room-toy,#bed,#scene-object.visible,#scene-life .scene-life,#scene-art .scene-focus')].filter(visible);
}
async function watchVisibleTarget(token,mode,chosen=null){
  const targets=gazeTargets();if(!targets.length)return null;
  // A escolha percorre objetos existentes: o olhar nunca aponta para um ponto vazio.
  const target=chosen||targets[gazeIndex++%targets.length];
  const started=performance.now();setMotion(playArt,'look-target');
  await new Promise(resolve=>{
    const follow=now=>{
      if(token!==flow||status!=='ambient'||document.hidden||!target.isConnected||now-started>=2300){gazeFrame=null;resolve();return;}
      const box=target.getBoundingClientRect();
      aimPetAt(box.left+box.width/2,box.top+box.height/2,false);
      gazeFrame=requestAnimationFrame(follow);
    };
    gazeFrame=requestAnimationFrame(follow);
  });
  if(token!==flow)return null;
  resetGaze();
  return target;
}
// Seguimento espontâneo dos alvos V63. Não depende de cliques nos objetos.
function startSceneGazeLoop(){
 if(sceneGazeLoopStarted)return;sceneGazeLoopStarted=true;
 const frame=now=>{
  requestAnimationFrame(frame);
  if(document.hidden||!save||creatingNew||save.phase==='egg'||!$('#play-screen')||$('#play-screen').hidden)return;
  if(now-sceneGazeLast<95)return;sceneGazeLast=now;
  const stage=$('#scene-art .v64-scene-stage');if(!stage)return;
  updateSceneMarkers(stage,now-sceneClock);
  // Brincadeiras tomam conta do pet, nunca da animação original do cenário.
  if($('#play-screen').hasAttribute('data-pet-play-active'))return;
  if(status!=='ready'||$('#pet-wrap')?.classList.contains('airborne')||$('#pet-wrap')?.classList.contains('moving')){
    if(sceneLookMarker){sceneLookMarker=null;sceneLookUntil=0;resetGaze();}
    return;
  }
  // Breve pausa entre olhares para o pet continuar respirando e piscando.
  if(!sceneLookMarker){
   if(now<sceneLookUntil)return;
   const markers=prioritySceneMarkers(stage);if(!markers.length)return;
   sceneLookMarker=markers[sceneWatchIndex++%markers.length];
   sceneLookUntil=now+3000+(sceneWatchIndex%2)*350;
   setMotion(playArt,'look-target');
  }
  if(!sceneLookMarker?.isConnected||now>=sceneLookUntil){
   sceneLookMarker=null;sceneLookUntil=now+1000;resetGaze();setMotion(playArt,'idle');return;
  }
  // Outras animações legadas podem solicitar idle enquanto observamos;
  // reativar o giro da cabeça sem interromper os cuidados (só em ready).
  if(playArt.dataset.motion!=='look-target')setMotion(playArt,'look-target');
  const rect=sceneLookMarker.getBoundingClientRect();
  aimPetAt(rect.left+rect.width/2,rect.top+rect.height/2,false);
 };
 requestAnimationFrame(frame);
}
let airLandingTimer=null;
const MAX_AIR_STEPS=4;
function stopAirMotion(returnIdle=true){
 clearTimeout(airTimer);clearTimeout(airLandingTimer);airTimer=null;airLandingTimer=null;flightLevel=0;jumpStreak=0;
 const wrap=$('#pet-wrap');if(wrap){wrap.classList.remove('flying','fly-pulse','jumping','airborne','air-landing','air-impulse');wrap.style.removeProperty('--air-height');wrap.style.removeProperty('--flight-height');wrap.style.removeProperty('--jump-height');}
 if(returnIdle&&playArt&&status==='ready')setMotion(playArt,'idle');
}
function airLanding(){
 const wrap=$('#pet-wrap');if(!wrap||(!flightLevel&&!jumpStreak)||status!=='ready')return;
 clearTimeout(airTimer);airTimer=null;
 const winged=petCanFly(save.appearance);
 wrap.classList.remove('air-impulse');wrap.classList.add('air-landing');
 wrap.style.setProperty('--air-height','0px');
 if(winged)setMotion(playArt,'fly');
 airLandingTimer=setTimeout(()=>{
   if(status!=='ready')return;
   wrap.classList.remove('airborne','flying','jumping','air-landing');wrap.classList.add('landing-impact');
   setMotion(playArt,'land');sound([260,380]);
   setTimeout(()=>wrap.classList.remove('landing-impact'),460);
   flightLevel=0;jumpStreak=0;airLandingTimer=setTimeout(()=>{if(status==='ready'){setMotion(playArt,'idle');scheduleAmbient();}},460);
 },620);
}
function reactToUpperTap(x){
 if(!save||save.phase==='egg'||status!=='ready')return;
 const wrap=$('#pet-wrap'),world=$('#world');
 const winged=petCanFly(save.appearance);
 if(wrap.classList.contains('air-landing')){
   // Evita voltar bruscamente ao topo durante a descida: termina o pouso antes de iniciar outra sequência.
   return;
 }
 clearTimeout(airTimer);clearTimeout(airLandingTimer);airTimer=null;airLandingTimer=null;
 clearTimeout(ambientTimer);ambientTimer=null;
 const margin=Math.max(28,(wrap.clientWidth*(save.phase==='adult'?.6:.52)+8)/world.clientWidth*100);
 const target=Math.max(margin,Math.min(100-margin,x));currentX=currentX+(target-currentX)*.28;wrap.style.left=`${currentX}%`;
 const level=winged?(flightLevel=nextAirStep(flightLevel,MAX_AIR_STEPS)):(jumpStreak=nextAirStep(jumpStreak,MAX_AIR_STEPS));
 if(winged)jumpStreak=0;else flightLevel=0;
 // A altura é limitada ao espaço livre para que a cabeça nunca corte o teto do mundo.
 const cap=Math.max(34,world.clientHeight-wrap.clientHeight-(parseFloat(getComputedStyle(wrap).bottom)||35)-22);
 const height=Math.round(Math.min(cap,level*(winged?29:28)));
 wrap.classList.toggle('flying',winged);wrap.classList.toggle('jumping',!winged);
 wrap.classList.add('airborne');wrap.classList.remove('air-impulse');void wrap.offsetWidth;wrap.classList.add('air-impulse');
 wrap.style.setProperty('--air-height',`${height}px`);
 setMotion(playArt,winged?'fly':'jump');sound([440+level*55,560+level*45]);
 airTimer=setTimeout(airLanding,1250);
}
async function doCare(type){
  if(type==='play'&&!canPlay(save)){explainLowEnergy();updatePlayAvailability();return;}
  if(type==='sleep'&&status==='sleeping'){await wakePet();return;}
  const startingSleep=type==='sleep'&&['ready','ambient'].includes(status)&&save?.phase!=='egg';
  if(startingSleep){preparingSleep=true;syncNeedAlerts();}
  try{await runCare(type);}catch(error){
    console.error('Cuidado interrompido:',error);cancelFlow();say('Vamos tentar outra vez.');
  }finally{
    if(startingSleep){preparingSleep=false;syncNeedAlerts();}
  }
}
async function runCare(type){
  if(!['ready','ambient'].includes(status)||save?.phase==='egg'||!CARE[type])return;
  if(type==='play'&&!canPlay(save)){explainLowEnergy();updatePlayAvailability();return;}
  if(status==='ambient')cancelAmbient();
  stopAirMotion(false);
  clearEffect();const token=++flow,ui=careUI[type];if(type==='play')authorizedPlayToken=token;const act=ACT[type];if(act){SFX[act.sfx]?.();playArt.querySelector('#fx').innerHTML=type==='love'?'':fx(act.fx);}if(type==='food')$('#food-piece').dataset.stage='hidden';
  save=noteInteraction(save);write();setStatus('moving');say('');
  setStatus('perceiving');setMotion(playArt,'notice');
  if(ui.x!==null)sceneObject(type,ui.x);
  if(!await hold(420,token))return;
  setStatus('moving');
  if(ui.x!==null&&!await moveTo(ui.x,token))return;
  $('#world').style.setProperty('--pet-x',`${currentX}%`);if(type==='food')$('#scene-object').style.left=`${Math.min(94,currentX+19)}%`;
  setStatus('preparing');setMotion(playArt,type==='food'?'food-ready':'notice');
  if(!await hold(380,token))return;
  if(token!==flow)return;
  if(type==='play'){startMiniGame(token,chosenToy);return;}
  if(type==='sleep'){await settlePet(token);return;}
  if(type==='bath')drawPet(playArt,save.appearance,save.phase,'happy');
  if(type==='food'){
    const piece=$('#food-piece'),bowl=$('#scene-object');
    const phases=[['food-reach',650,'whole','0'],['food-bite',650,'whole','1'],['food-chew',1050,'bitten','2'],['food-swallow',480,'hidden','3']];
    for(const [motion,duration,foodStage,eaten] of phases){
      setStatus('acting');setMotion(playArt,motion);piece.dataset.stage=foodStage;bowl.dataset.eaten=eaten;
      if(!await hold(duration,token))return;
    }
    const result=applyCare(save,'food',Date.now());
    if(!result.changed){piece.dataset.stage='hidden';commitCare(type,token);return;}
    committedFlow=token;save=result.save;write();renderGrowth();
    const button=document.querySelector('[data-care="food"]');button.classList.remove('care-done');void button.offsetWidth;button.classList.add('care-done');
    sound([480,640]);say(careUI.food.label);effect('food');
    setStatus('reacting');setMotion(playArt,'satisfied');
    if(!await hold(650,token))return;
    bowl.classList.remove('visible');piece.dataset.stage='hidden';
    setMotion(playArt,'idle');if(result.evolved)showEvolution();else {setStatus('ready');recordDiscovery();}
    return;
  }
  const sequences={
    water:[['water-look',420],['water-lower',500],['water-sip',1150],['water-lift',420]],
    bath:[['bath-notice',420],['bath-sponge',850],['bath-rinse',950],['bath-shake',650]],
    potty:[['potty-ask',450],['potty-private',1150],['potty-clean',500],['potty-relief',450]],
    love:[['love-look',420],['love-lean',850],['love-blink',650],['love-return',400]],
    injection:[['health-notice',450],['health-ready',500],['health-injection',650],['health-relief',650]],
  };
  const layer=$('#care-layer');layer.dataset.care=type;layer.dataset.phase='start';playArt.dataset.care=type;
  if(type==='love'){layer.dataset.variant=String((save.actionCount||0)%2);playArt.dataset.loveVariant=layer.dataset.variant;}
  // Apenas uma camada decorativa externa; a sequência do pet permanece idêntica.
  const removeAffectionFx=type==='love'?startAffectionFx($('#pet-wrap')):null;
  try{
    for(const [motion,duration] of sequences[type]){
      setStatus('acting');setMotion(playArt,motion);layer.dataset.phase=motion;playArt.dataset.carePhase=motion;
      if(type==='bath')$('#pet-wrap').dataset.bathing=String(motion==='bath-sponge'||motion==='bath-rinse');
      if(!await hold(duration,token))return;
    }
  }finally{removeAffectionFx?.();}
  if(type==='bath')delete $('#pet-wrap').dataset.bathing;
  layer.dataset.phase='done';setStatus('reacting');setMotion(playArt,'satisfied');
  if(!await hold(500,token))return;
  layer.dataset.care='';playArt.dataset.care='';commitCare(type,token);
}
function commitCare(type,token){
  if(token!==flow||committedFlow===token)return;
  committedFlow=token;
  const result=applyCare(save,type,Date.now(),type==='play'&&authorizedPlayToken===token);
  if(type==='play')authorizedPlayToken=-1;
  if(result.changed){save=result.save;write();renderGrowth();const button=document.querySelector(`[data-care="${type}"]`);button.classList.remove('care-done');void button.offsetWidth;button.classList.add('care-done');sound(type==='sleep'?[430,360]:[480,640]);say(careUI[type].label);effect(type);}
  else say('Vamos tentar outra coisa!');
  $('#scene-object').classList.remove('visible');
  setMotion(playArt,'idle');
  if(result.evolved)showEvolution();else {setStatus('ready');recordDiscovery();}
}
function startGardenAdventure(token){
 setStatus('minigame');setMotion(playArt,'curious');clearEffect();const host=$('#mini-targets');host.hidden=false;
 let step='path',busy=false,route='left';
 const trail=`<svg viewBox="0 0 100 70" aria-hidden="true"><ellipse cx="50" cy="55" rx="45" ry="11" fill="#e7caa4" stroke="#765d6d" stroke-width="3"/><ellipse cx="34" cy="52" rx="8" ry="4" fill="#c7a68c"/><ellipse cx="67" cy="57" rx="8" ry="4" fill="#c7a68c"/><path d="M50 18v24m-8-8 8 8 8-8" stroke="#fff8e5" stroke-width="5" fill="none"/></svg>`;
 const pond=`<svg viewBox="0 0 100 80" aria-hidden="true"><ellipse cx="50" cy="57" rx="43" ry="18" fill="#79bbce" stroke="#466d83" stroke-width="4"/><path d="M24 55q9-6 19 0m12 6q10-6 20 0" fill="none" stroke="#e9fcfa" stroke-width="4"/><path d="M15 44q-3-12 2-17m5 16q2-14 7-17" stroke="#79a867" stroke-width="5"/></svg>`;
 const sprout=`<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="87" rx="32" ry="9" fill="#947960"/><path d="M50 84V51M50 68Q23 44 21 64q12 12 29 10M50 62q20-24 28-5-10 11-28 11" fill="#8bcc8f" stroke="#487656" stroke-width="4"/><circle cx="50" cy="49" r="10" fill="#d9ab80"/></svg>`;
 const gate=`<svg viewBox="0 0 100 110" aria-hidden="true"><path d="M12 102V46Q12 9 50 9t38 37v56" fill="#d5b3df" stroke="#574b6c" stroke-width="5"/><path d="M25 102V48Q25 25 50 25t25 23v54Z" fill="#637b82"/><path d="m50 44 5 10 11 1-8 8 2 12-10-6-10 6 2-12-8-8 11-1Z" fill="#ffe395" stroke="#574b6c" stroke-width="3"/></svg>`;
 const place=(action,art,label,x,y,cls='')=>`<button type="button" class="garden-object ${cls}" data-adventure="${action}" aria-label="${label}" style="--gx:${x}%;--gy:${y}%">${art}</button>`;
 const draw=()=>{
  if(token!==flow)return;let view='';
  if(step==='path')view=place('left',trail,'Seguir caminho da esquerda',22,72,'trail')+place('right',trail,'Seguir caminho da direita',78,72,'trail');
  if(step==='water')view=place('water',pond,'Pegar água no lago',route==='left'?24:76,64,'pond')+place('decor',sprout,'Flor esperando água',route==='left'?75:25,66,'plant');
  if(step==='flower')view=place('flower',sprout,'Regar a plantinha',route==='left'?75:25,66,'plant')+`<div class="garden-carry">${item('water')}</div>`;
  if(step==='match')view=place('star',gate,'Abrir portão com estrela',75,58,'gate')+place('circle',TOY_ART.ball,'Bola',25,75,'ball')+`<div class="garden-carry">${ACTIVITY_ART.stars}</div>`;
  host.innerHTML=view+'<button type="button" class="mini-exit" aria-label="Voltar aos cuidados">←</button>';
  host.querySelector('.mini-exit').onclick=()=>{if(token===flow)cancelFlow();};
  host.querySelectorAll('[data-adventure]').forEach(button=>button.onclick=async()=>{
   if(busy||token!==flow)return;const action=button.dataset.adventure;const next=adventureStep(step,action);
   if(next===step){button.classList.remove('try-again');void button.offsetWidth;button.classList.add('try-again');return;}
   busy=true;button.disabled=true;
   if(step==='path'||step==='water'||step==='flower'||step==='match'){
    const x=Number.parseFloat(button.style.getPropertyValue('--gx'));await moveTo(x,token);if(token!==flow)return;
   }
   if(step==='path')route=action;
   setMotion(playArt,step==='flower'?'flower-water':step==='match'?'surprise-open':'curious');sound([480,590]);
   if(step==='flower')button.innerHTML=ACTIVITY_ART.flowers;
   if(!await hold(850,token))return;
   step=next;busy=false;
   if(step==='celebrate'){
    host.innerHTML=`<div class="garden-celebrate">${OBJECT_ART.butterfly}${ACTIVITY_ART.flowers}${ACTIVITY_ART.stars}</div>`;
    setMotion(playArt,'play-celebrate');if(!await hold(1600,token))return;finishActivity(token,'adventure');return;
   }
   setMotion(playArt,'curious');draw();
  });
 };draw();
}
function startPeek(token){
 setStatus('minigame');setMotion(playArt,'curious');const host=$('#mini-targets');host.hidden=false;let round=0,busy=false;
 const draw=()=>{
  const surprise=Math.floor(Math.random()*3);setMotion(playArt,'look');
  host.innerHTML=[20,50,80].map((x,i)=>`<button type="button" class="mini-target" style="--tx:${x}%;--ty:65%" data-peek="${i}" aria-label="Abrir caixa">${ACTIVITY_ART.peek}</button>`).join('')+'<button type="button" class="mini-exit" aria-label="Voltar aos cuidados">←</button>';
  host.querySelector('.mini-exit').addEventListener('click',()=>{if(token===flow){cancelFlow();setStatus('ready');}});
  host.querySelectorAll('[data-peek]').forEach(button=>button.addEventListener('click',async()=>{
   if(busy||token!==flow||status!=='minigame')return;busy=true;
   button.innerHTML=Number(button.dataset.peek)===surprise?ACTIVITY_ART.stars:TOY_ART.ball;
   setMotion(playArt,'surprise-open');sound([500,650]);await sleep(850);if(token!==flow)return;
   round++;if(round<3){busy=false;draw();return;}
   host.hidden=true;host.innerHTML='';setMotion(playArt,'play-celebrate');await sleep(650);if(token===flow)commitCare('play',token);
  }));
 };draw();
}
function startMiniGame(token,toy='ball'){
  setStatus('minigame');setMotion(playArt,'play');clearEffect();$('#scene-object').classList.remove('visible');$('#care-layer').dataset.care='play';say('');
  if(toy==='tidy'){const box=$('#scene-object');box.dataset.kind='tidy';box.innerHTML=ACTIVITY_ART.tidy;box.style.left='87%';box.classList.add('visible');}
  const positions=({drum:[[24,73],[68,73],[43,73]],kite:[[23,22],[69,15],[45,26]],butterfly:[[18,32],[69,21],[43,37]],car:[[18,73],[68,73],[41,76]],rattle:[[26,48],[65,38],[40,52]],book:[[22,68],[66,68],[43,68]],plush:[[20,70],[69,64],[45,67]],surprise:[[28,67],[66,67],[45,70]],instrument:[[23,70],[67,70],[45,70]],flowers:[[19,71],[72,72],[45,77]],stars:[[22,20],[73,26],[45,13]],tidy:[[17,73],[74,73],[44,75]],race:[[70,73],[27,73],[68,73]],faces:[[22,25],[70,22],[45,20]]})[toy]||(save.phase==='baby'?[[18,26],[67,17],[43,45]]:[[24,35],[67,18],[55,44]]);
  const art=TOY_ART[toy]||ACTIVITY_ART[toy]||OBJECT_ART.butterfly;
  const faceArt=[ACTIVITY_ART.faces,'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="25" fill="#ffe5a9" stroke="#365788" stroke-width="4"/><path d="M17 27q7 7 14 0m3 0q7 7 14 0" fill="none" stroke="#365788" stroke-width="3"/><path d="M25 42h14" stroke="#365788" stroke-width="3"/></svg>','<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="25" fill="#ffe5a9" stroke="#365788" stroke-width="4"/><path d="m21 23 2 5 5 1-5 2-2 5-2-5-5-2 5-1Zm22 0 2 5 5 1-5 2-2 5-2-5-5-2 5-1Z" fill="#fff" stroke="#365788" stroke-width="2"/><path d="M21 43q11 10 22 0" fill="none" stroke="#365788" stroke-width="3"/></svg>'];
  const total=toy==='flowers'||toy==='stars'?5:toy==='tidy'?4:3;
  const watch={kite:'kite-watch',butterfly:'butterfly-watch',drum:'drum-ready',car:'car-watch',rattle:'rattle-listen',book:'book-look',plush:'plush-want',surprise:'surprise-wonder',instrument:'instrument-listen',flowers:'flower-watch',stars:'look-up',tidy:'tidy-look',race:'race-ready',faces:'curious'};
  const act={drum:'drum-beat',kite:'kite-reach',butterfly:'butterfly-reach',car:'car-push',rattle:'rattle-shake',book:'book-page',plush:'plush-hug',surprise:'surprise-open',instrument:'instrument-play',flowers:'flower-water',stars:'star-find',tidy:'tidy-pack',race:'walk',faces:'imitate'};
  let index=0;
  const container=$('#mini-targets');container.hidden=false;
  const draw=()=>{
    const [x,y]=positions[index%positions.length];playArt.style.setProperty('--look-direction',x<50?'-5deg':'5deg');setMotion(playArt,watch[toy]||'play-watch');
    container.innerHTML=`<button type="button" class="mini-target ${toy}" style="--tx:${x}%;--ty:${y}%" aria-label="Tocar na figura">${toy==='tidy'?[TOY_ART.ball,TOY_ART.car,TOY_ART.plush][index%3]:toy==='faces'?faceArt[index]:art}</button><button type="button" class="mini-exit" aria-label="Voltar aos cuidados">←</button>`;
    container.querySelector('.mini-exit').addEventListener('click',()=>{if(token===flow){cancelFlow();setStatus('ready');}});
    const target=container.querySelector('.mini-target');let used=false;
    target.addEventListener('click',async()=>{
      if(used||token!==flow||status!=='minigame')return;
      used=true;setMotion(playArt,act[toy]||'play-reach');
      if(toy==='faces')drawPet(playArt,save.appearance,save.phase,['happy','sleepy','excited'][index]);
      if(['ball','bubbles','car','plush','tidy'].includes(toy)){target.style.setProperty('--tx',toy==='tidy'?'87%':`${currentX}%`);target.style.setProperty('--ty',toy==='plush'?'62%':'78%');}
      target.classList.add('used');sound(toy==='drum'?[180+index*35]:[520+index*90]);
      if(toy==='race'){await moveTo(x,token);if(token!==flow)return;}
      else await sleep(toy==='faces'?650:420);if(token!==flow)return;
      index++;
      if(index<total)draw();else{container.hidden=true;container.innerHTML='';setMotion(playArt,['drum','instrument'].includes(toy)?'dance':save.phase==='adult'?'adult-celebrate':'play-celebrate');await sleep(650);if(token!==flow)return;save=noteMoment(save,MOMENTS.includes(toy)?toy:'');write();$('#care-layer').dataset.care='';commitCare('play',token);}
    });
  };draw();
}
async function finishActivity(token,key){
  if(token!==flow)return;
  setMotion(playArt,save.phase==='adult'?'adult-celebrate':'play-celebrate');
  if(!await hold(650,token))return;
  save=noteMoment(save,key);write();$('#mini-targets').hidden=true;$('#mini-targets').innerHTML='';
  $('#care-layer').dataset.care='';commitCare('play',token);
}
const shapeArt={circle:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="20" fill="#f8afc7" stroke="#345785" stroke-width="4"/></svg>',diamond:'<svg viewBox="0 0 64 64"><path d="M32 8 56 32 32 56 8 32Z" fill="#ffe39a" stroke="#345785" stroke-width="4"/></svg>',square:'<svg viewBox="0 0 64 64"><rect x="11" y="11" width="42" height="42" rx="6" fill="#a9dfc4" stroke="#345785" stroke-width="4"/></svg>'};
function startSequence(token){
  setStatus('minigame');setMotion(playArt,'curious');$('#care-layer').dataset.care='play';
  const container=$('#mini-targets'),order=['circle','diamond','square'];let index=0,busy=false;container.hidden=false;
  const draw=()=>{
    container.innerHTML=`<div class="sequence-strip">${order.map((key,i)=>`<span class="${i===index?'current':i<index?'done':''}">${shapeArt[key]}</span>`).join('')}</div><div class="sequence-choices">${order.map(key=>`<button type="button" data-shape="${key}" aria-label="Escolher figura">${shapeArt[key]}</button>`).join('')}</div><button class="mini-exit" type="button" aria-label="Voltar aos cuidados">←</button>`;
    container.querySelector('.mini-exit').onclick=()=>cancelFlow();
    container.querySelectorAll('[data-shape]').forEach(button=>button.onclick=async()=>{
      if(token!==flow||busy)return;
      if(button.dataset.shape!==order[index]){button.classList.remove('try-again');void button.offsetWidth;button.classList.add('try-again');sound([340]);return;}
      busy=true;setMotion(playArt,'imitate');sound([500+index*90]);await sleep(550);if(token!==flow)return;
      index++;busy=false;if(index<3)draw();else finishActivity(token,'sequence');
    });
  };draw();
}
function startDance(token){
  setStatus('minigame');setMotion(playArt,'curious');$('#care-layer').dataset.care='play';
  const container=$('#mini-targets');container.hidden=false;container.dataset.started='';
  container.innerHTML=`<div class="song-choices">${[0,1,2].map(i=>`<button type="button" data-song="${i}" aria-label="Escolher música" style="--song-color:${['#f9afc5','#a9d6ee','#ffe09b'][i]}">${ACTIVITY_ART.dance}</button>`).join('')}</div><button class="mini-exit" type="button" aria-label="Voltar aos cuidados">←</button>`;
  container.querySelector('.mini-exit').onclick=()=>cancelFlow();
  container.querySelectorAll('[data-song]').forEach(button=>button.onclick=async()=>{
    if(token!==flow||container.dataset.started==='1')return;
    container.dataset.started='1';container.querySelector('.song-choices').innerHTML='<span class="dance-notes" aria-hidden="true">'+ACTIVITY_ART.dance+'</span>';
    const songs=[[440,550,660],[520,660,780],[380,480,570]],notes=songs[Number(button.dataset.song)];
    for(let i=0;i<3;i++){if(token!==flow)return;setMotion(playArt,['dance','dance-step','dance-spin'][i]);sound([notes[i],notes[(i+1)%3]]);if(!await hold(820,token))return;}
    container.dataset.started='';finishActivity(token,'dance');
  });
}
function startPainting(token){
  setStatus('minigame');setMotion(playArt,'curious');$('#care-layer').dataset.care='play';
  const container=$('#mini-targets');container.hidden=false;
  let color=save.drawingColor||save.appearance.color||'pink';if(!COLORS[color])color='pink';
  container.innerHTML=`<div class="paint-board"><div id="paint-preview"></div><div class="paint-colors">${['pink','blue','green','yellow'].map(key=>`<button type="button" data-paint="${key}" aria-label="Pintar de ${key}" style="background:${COLORS[key][0]}"></button>`).join('')}</div><button id="paint-done" type="button" aria-label="Terminar pintura">✓</button></div><button class="mini-exit" type="button" aria-label="Voltar aos cuidados">←</button>`;
  const draw=()=>{const {sel,col}=selectionOf({...save.appearance,color,colors:COLORS[color]});$('#paint-preview').innerHTML=svg(pixelPet(sel,col,{stage:stageOf(save.phase),mood:'happy',outfit:save.appearance.outfit,shoes:save.appearance.shoes,partSizes:save.appearance.partSizes,partColors:save.appearance.partColors,mouthOffset:save.appearance.mouthOffset,hands:save.appearance.hands,handPosition:save.appearance.handPosition,partPositions:save.appearance.partPositions}));container.querySelectorAll('[data-paint]').forEach(button=>button.setAttribute('aria-pressed',button.dataset.paint===color));};draw();
  container.querySelector('.mini-exit').onclick=()=>cancelFlow();
  container.querySelectorAll('[data-paint]').forEach(button=>button.onclick=()=>{if(token!==flow)return;color=button.dataset.paint;draw();sound([550]);});
  $('#paint-done').onclick=()=>{if(token!==flow)return;save={...save,drawingColor:color};write();finishActivity(token,'paint');};
}
async function startEvent(key,token){
  if(token!==flow)return;
  clearEffect();setStatus('event');setMotion(playArt,'surprise-wonder');$('#event-hint').hidden=true;
  const layer=$('#event-layer');layer.dataset.event=key;
  const dots=['rain','snow','party','night'].includes(key)?Array.from({length:14},(_,i)=>`<i style="--x:${(i*37)%93+3}%;--delay:${(i*17)%11/10}s"></i>`).join(''):'';
  layer.innerHTML=`${key==='costume'?'':EVENT_ART[key]}${dots}`;
  if(key==='costume'){
    drawPet(playArt,save.appearance,save.phase,'excited');
    const {col}=selectionOf(save.appearance),party=PARTS.accessory[IDS.accessory.indexOf('party')];
    playArt.querySelector('.atelier-head')?.insertAdjacentHTML('beforeend',party.f(col));
    playArt.dataset.eventCostume='1';
  }
  $('#mini-targets').hidden=false;$('#mini-targets').innerHTML='<button type="button" class="mini-exit" aria-label="Voltar aos cuidados">←</button>';
  $('#mini-targets .mini-exit').onclick=()=>cancelFlow();
  // Eventos preservam o cenário V63 ao fundo; não substituem os quadros durante a ação.
  if(!await hold(550,token))return;
  setMotion(playArt,key==='party'?'dance':key==='gift'?'surprise-open':key==='rain'||key==='snow'?'bath-shake':'look-up');
  sound(key==='party'?[520,660,790]:key==='gift'?[440,660,880]:[420,520]);
  if(!await hold(2300,token))return;
  save=noteMoment(save,key);write();layer.innerHTML='';layer.dataset.event='';$('#mini-targets').hidden=true;$('#mini-targets').innerHTML='';renderArea();if(playArt.dataset.eventCostume){drawPet(playArt,save.appearance,save.phase,moodFromNeeds(save.needs));delete playArt.dataset.eventCostume;}setMotion(playArt,'idle');setStatus('ready');effect('play');
}
function showEvolution(){
  recordDiscovery();setStatus('ready');sound([400,520,660]);setMotion(playArt,'happy');
  const token=flow;setTimeout(()=>{if(flow===token&&status==='ready'&&playArt.dataset.motion==='happy')setMotion(playArt,'idle');},1000);
}
function askConfirm(title,text,onYes){
  const dialog=$('#confirm-dialog');$('#confirm-title').textContent=title;$('#confirm-text').textContent=text;dialog.showModal();
  $('#confirm-no').onclick=()=>dialog.close();$('#confirm-yes').onclick=()=>{dialog.close();onYes();};
}
function updateSleepingProgress(){
 if(!save?.sleeping||document.hidden)return;
 const now=Date.now(),delta=now-lastSleepTick;lastSleepTick=now;
 const next=restSleep(save,delta,now);if(next!==save){save=next;write();drawNeeds();}
}
function stopSleepTimer(){if(sleepTimer){clearInterval(sleepTimer);sleepTimer=null;}}
function startSleepTimer(){stopSleepTimer();if(document.hidden||!save?.sleeping)return;lastSleepTick=Date.now();sleepTimer=setInterval(updateSleepingProgress,1000);}
async function settlePet(token){
 if(area==='bedroom'&&lampOn){lampOn=false;renderArea();sound([480,360]);}
 setStatus('acting');setMotion(playArt,'sleep-yawn');if(!await hold(650,token))return;
 setMotion(playArt,'sleep-settle');if(!await hold(650,token))return;
 save=beginSleep(save,Date.now());write();$('#scene-object').classList.remove('visible');clearEffect();
 setStatus('sleeping');setMotion(playArt,'sleep-rest');$('#need-cue').hidden=true;drawNeeds();say('Dormindo...');startSleepTimer();
}
async function wakePet(){
 if(status!=='sleeping'||!save?.sleeping)return;
 updateSleepingProgress();stopSleepTimer();const token=++flow;save=endSleep(save,Date.now());write();
 setStatus('acting');setMotion(playArt,'sleep-wake');if(!await hold(650,token))return;
 renderGrowth();setMotion(playArt,'idle');setStatus('ready');say('Bom dia!');recordDiscovery();
}
function startTicks(){
  if(tickTimer)clearInterval(tickTimer);
  lastTick=Date.now();
  tickTimer=setInterval(()=>{
    const now=Date.now(),delta=now-lastTick;lastTick=now;
    const active=['ready','ambient','moving','perceiving','preparing','acting','reacting','minigame','event'].includes(status);
    if(!save||!active||document.hidden)return;
    const result=advance(save,delta,now,status==='ready');
    if(result.save!==save){save=result.save;write();drawNeeds();if(status==='ready'){renderGrowth();if(result.evolved)showEvolution();}}
  },4_000);
}
async function hold(duration,token){await sleep(duration);return token===flow&&!document.hidden;}
function cancelAmbient(){
  stopGaze();
  const wrap=$('#pet-wrap'),world=$('#world');
  currentX=parseFloat(getComputedStyle(wrap).left)/world.clientWidth*100;
  wrap.style.transition='none';wrap.style.left=`${currentX}%`;void wrap.offsetWidth;wrap.style.transition='';
  flow++;$('#pet-wrap').classList.remove('moving');setMotion(playArt,'idle');setStatus('ready');}
function ambientGesture(){
  const options=['ambient-tilt-left','ambient-tilt-right','ambient-breathe','ambient-paw','ambient-stretch'];
  if(save.appearance.ears!=='none')options.push('ambient-ears');
  if(save.appearance.tail!=='none')options.push('ambient-tail');
  const choices=options.filter(motion=>motion!==lastAmbientGesture);
  lastAmbientGesture=choices[Math.floor(Math.random()*choices.length)];
  return lastAmbientGesture;
}
async function wavePet(){
  if(!save||save.phase==='egg'||!['ready','ambient'].includes(status)||$('#pet-wrap').classList.contains('airborne'))return;
  if(status==='ambient')cancelAmbient();
  const token=++flow;
  setStatus('reacting');setMotion(playArt,'wave');say('Oi!');
  if(await hold(900,token)){setMotion(playArt,'idle');setStatus('ready');}
}
function scheduleAmbient(){
  if(ambientTimer)clearTimeout(ambientTimer);
  ambientTimer=setTimeout(async()=>{
    if(save&&save.phase!=='egg'&&status==='ready'&&!document.hidden){
      const token=++flow;setStatus('ambient');
      const requesting=needStatus(save.needs[lowestNeed(save)]).request;
      const mode=ambientIndex++%18;
      let watched=null;
      if(mode%3===1)watched=await watchVisibleTarget(token,mode);
      else if(!requesting&&mode===2)await moveTo(currentX<50?62:38,token);
      else if(requesting&&mode%3===0)setMotion(playArt,lowestNeed(save)==='energy'?'sleep-yawn':'request');
      else if(Math.random()<.7)setMotion(playArt,ambientGesture());
      else setMotion(playArt,['look','stretch','walk','ear-twitch','settle','sniff','curious','sit','tail-wave',area==='garden'?'butterfly-watch':area==='kitchen'?'sniff':'dance',save.phase==='baby'?'quiet-blink':'book-look',save.phase==='baby'?'paw-step':'plush-hug',save.phase==='adult'?'proud':'curious','quiet-blink','look-up','greet',save.phase==='baby'?'paw-step':'dance-step','sleep-yawn'][mode]);
      if(watched&&token===flow){
        const kind=watched.className?.baseVal||watched.className||'';
        setMotion(playArt,/butterfly|bird|ufo/.test(kind)?'butterfly-reach':/star|planet|space/.test(kind)?'look-up':/crab|fish/.test(kind)?'sit':'curious');
      }
      if(mode===15&&area==='garden'&&!requesting){$('#event-hint').hidden=false;clearTimeout(eventHintTimer);eventHintTimer=setTimeout(()=>$('#event-hint').hidden=true,16000);}
      if(await hold(watched?850:mode===7?2500:1800,token)){resetGaze();setMotion(playArt,'idle');setStatus('ready');}
    }
    if(!document.hidden)scheduleAmbient();
  },7000+Math.random()*7000);
}
function cancelFlow(){
  stopGaze();
  if($('#pet-wrap'))delete $('#pet-wrap').dataset.bathing;
  selectedDecoration=null;decorationDrag=null;renderDecorations();
  cancelAlbumDrag(false);chosenDecoration=null;
  stopAirMotion(false);clearTimeout(lookTimer);lookTimer=null;
  if(ambientTimer){clearTimeout(ambientTimer);ambientTimer=null;}
  clearTimeout(eventHintTimer);eventHintTimer=null;authorizedPlayToken=-1;flow++;$('#mini-targets').hidden=true;$('#mini-targets').innerHTML='';$('#mini-targets').dataset.started='';$('#scene-object').classList.remove('visible');$('#care-layer').dataset.care='';$('#food-piece').dataset.stage='hidden';$('#pet-wrap').classList.remove('moving');$('#egg').classList.remove('hatching');$('#area-map').hidden=true;$('#toy-picker').hidden=true;$('#event-hint').hidden=true;$('#event-layer').innerHTML='';$('#event-layer').dataset.event='';clearEffect();
  if($('#wardrobe-panel')&&!$('#wardrobe-panel').hidden){$('#wardrobe-panel').hidden=true;$('#extras-shade').hidden=true;}
  if(save&&scene&&area==='garden')renderArea();
  if(playArt){if(playArt.dataset.eventCostume){drawPet(playArt,save.appearance,save.phase,moodFromNeeds(save.needs));delete playArt.dataset.eventCostume;}playArt.dataset.care='';setMotion(playArt,'idle');}
  if(save&&status!=='evolving'&&status!=='parents'){setStatus(save.sleeping?'sleeping':'ready');if(save.sleeping)setMotion(playArt,'sleep-rest');}
  if(!document.hidden)scheduleAmbient();
}
const wardrobeNames={outfit:{none:'Sem roupa',dress:'Vestido',overalls:'Jardineira',vest:'Colete',cardigan:'Casaquinho',sailor:'Marinheiro',pajamas:'Pijama',hoodie:'Moletom',raincoat:'Capa de chuva',kimono:'Quimono',princess:'Princesa',superhero:'Super-herói',pirate:'Pirata',astronaut:'Astronauta',bee:'Abelhinha',wizardrobe:'Mago',winter:'Casaco de inverno',chef:'Chef',sport:'Esportiva',flower:'Floral',dinosaur:'Dinossauro'},shoes:{none:'Sem sapatos',shoes:'Sapatinhos',sneakers:'Tênis',heels:'Saltinhos',boots:'Botinhas',slippers:'Pantufas',sandals:'Sandálias',rainboots:'Galochas',rollers:'Patins',highTops:'Tênis altos',ballet:'Balé',flipflops:'Chinelos',loafers:'Sociais',snowboots:'Botas de neve'}};
let wardrobeKind='outfit';
function wardrobeThumbnail(kind,value,appearance,phase){
 if(kind==='outfit'||value==='none')return clothingCardIcon(value);
 const {sel,col}=selectionOf(appearance);
 const art=pixelFootwearPreview(value,sel,col,stageOf(phase));
 return art||footwearCardIcon(value);
}
function drawWardrobe(){
 const panel=$('#wardrobe-panel'),kind=wardrobeKind,chosen=save.appearance[kind]||'none', scroll=panel.querySelector('.wardrobe-choices')?.scrollTop||0;
 const values=kind==='outfit'?['none','dress','princess',...OPTIONS.outfit.filter(v=>!['none','dress','princess'].includes(v))]:OPTIONS[kind];
 const title=kind==='outfit'?'Roupinhas':'Sapatinhos';
 panel.innerHTML=`<header class="wardrobe-header">${icon(kind==='outfit'?'filter-outfit':'filter-shoes')}<h2>${title}</h2><button type="button" id="wardrobe-close" aria-label="Fechar vestuário">×</button></header><div class="wardrobe-preview" aria-hidden="true"></div><div class="wardrobe-choices" role="group" aria-label="${title}">${values.map(value=>{
  const label=wardrobeNames[kind][value],art=wardrobeThumbnail(kind,value,save.appearance,save.phase);
  return `<button type="button" data-wardrobe="${value}" aria-label="${label}" aria-pressed="${value===chosen}">${art}<span>${label}</span></button>`;
 }).join('')}</div><button type="button" class="wardrobe-scroll-next" aria-label="Rolar para ver mais" hidden>↓</button>`;
 const list=panel.querySelector('.wardrobe-choices'),down=panel.querySelector('.wardrobe-scroll-next');
 list.scrollTop=scroll;
 const refresh=()=>down.hidden=list.clientHeight===0||list.scrollHeight-list.clientHeight-list.scrollTop<=2;
 const observer=new ResizeObserver(()=>{if(!list.isConnected){observer.disconnect();return;}refresh()});
 observer.observe(list);
 list.addEventListener('scroll',refresh,{passive:true});
 down.addEventListener('click',()=>list.scrollBy({top:80,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
 drawPet(panel.querySelector('.wardrobe-preview'),save.appearance,save.phase,'happy');
}
function openWardrobe(kind){
 if(status==='ambient')cancelAmbient();if(status!=='ready'||!save||save.phase==='egg')return;
 wardrobeKind=kind;drawWardrobe();$('#extras-shade').hidden=false;$('#wardrobe-panel').hidden=false;setStatus('wardrobe');
}
function closeWardrobe(){
 $('#wardrobe-panel').hidden=true;$('#extras-shade').hidden=true;setStatus('ready');setMotion(playArt,'idle');
}
function openAlbum(){
 if(status==='ambient')cancelAmbient();
 if(status!=='ready'||!save||save.phase==='egg')return;
 chosenDecoration=null;renderDecorations();
 drawAlbum();$('#extras-shade').hidden=false;$('#album').hidden=false;setStatus('album');
}
function setupActionGroups(){
  const grid=$('#care-grid');
  grid.insertAdjacentHTML('beforeend','<button type="button" data-care="injection" aria-label="Cuidar da saúde">'+item('injection')+'<span>Injeção</span></button>');
  $('#care-layer').insertAdjacentHTML('beforeend','<span class="care-syringe" aria-hidden="true">'+item('injection')+'</span>');
  grid.insertAdjacentHTML('beforebegin',`<div id="needs-dashboard" class="needs-dashboard" role="group" aria-label="Toque nos indicadores para cuidar do pet">${Object.keys(CARE).map(type=>`<${type==='play'?'div':'button type="button"'} class="need-indicator ${type==='play'?'need-indicator-readonly':''}" data-need-indicator="${type}" aria-label="${NEED_TITLES[type]}"${type==='play'?' role="status"':''}><span class="need-symbol">${type==='play'?ACTIVITY_ART.stars:item(type)}</span><span class="need-name">${NEED_TITLES[type]}</span><span class="need-meter"><i class="filled"></i></span><span class="need-face"></span></${type==='play'?'div':'button'}>`).join('')}</div>`);
  grid.insertAdjacentHTML('beforebegin',`<div id="action-groups" class="action-groups">${ACTION_GROUPS.filter(group=>['fun','style'].includes(group.id)).map(group=>{
    const art=group.icon==='style'?$('#outfit-open').querySelector('svg').outerHTML:group.icon==='star'?ACTIVITY_ART.stars:item(group.icon);
    return `<button type="button" data-action-group="${group.id}" aria-label="${group.label}" aria-expanded="false"><span class="action-group-art">${art}</span><span>${group.label}</span></button>`;
  }).join('')}</div>`);
  const shortcut=$('#album-open');
  const albumIcon=shortcut.querySelector('svg').outerHTML;
  shortcut.id='album-shortcut';shortcut.setAttribute('aria-label','Abrir Álbum de lembranças');
  shortcut.innerHTML=`<span class="action-group-art">${albumIcon}</span><span>Álbum</span>`;
  $('#action-groups [data-action-group="fun"]').after(shortcut);
  $('#action-groups').insertAdjacentHTML('afterend',
   '<button type="button" id="family-games-shortcut" hidden><svg viewBox="0 0 24 24" aria-hidden="true" shape-rendering="crispEdges"><path fill="#604269" d="M3 5h7v8H3zM13 3h8v10h-8zM1 15h10v6H1zM12 15h11v6H12z"/><path fill="#f0b392" d="M5 7h4v4H5zM15 5h4v6h-4z"/><path fill="#d190bc" d="M3 17h6v2H3z"/><path fill="#79a99e" d="M14 17h7v2h-7z"/></svg><span>Brincar em família</span></button>');
  $('#family-games-shortcut').addEventListener('click',()=>openPlayroom(true));

  grid.insertAdjacentHTML('afterbegin','<button id="action-back" class="action-back" type="button" aria-label="Voltar a Diversão e Visual"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M42 10 19 32l23 22" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Voltar</span></button>');
  for(const button of grid.querySelectorAll('[data-care]'))button.dataset.actionGroup=groupForAction(button.dataset.care);
  for(const id of ['outfit-open','shoes-open']){
    const button=$('#'+id);button.dataset.actionGroup=groupForAction(id);grid.append(button);
  }
  $('.extras').hidden=true;renderActionGroups();
}
function bind(){
  $('#action-groups').addEventListener('click',event=>{const button=event.target.closest('[data-action-group]');if(button)openActionGroup(button.dataset.actionGroup);});
  $('#needs-dashboard').addEventListener('click',event=>{
    const button=event.target.closest('button[data-need-indicator]');
    if(!button||button.disabled||!save||save.phase==='egg')return;
    const type=button.dataset.needIndicator;
    if(type==='sleep'&&status==='sleeping'){void doCare('sleep');return;}
    if(!['ready','ambient'].includes(status))return;
    if(status==='ambient')cancelAmbient();
    if(actionGroup)closeActionGroup();
    if(type==='play'){openDiversao();return;}
    void doCare(type);
  });
  $('#world').addEventListener('pointerdown',event=>aimPetAt(event.clientX,event.clientY),{capture:true});
  $('#outfit-open').addEventListener('click',()=>openWardrobe('outfit'));
  $('#shoes-open').addEventListener('click',()=>openWardrobe('shoes'));
  $('#wardrobe-panel').addEventListener('click',event=>{
    if(event.target.closest('#wardrobe-close')){closeWardrobe();return;}
    const button=event.target.closest('[data-wardrobe]');if(!button||status!=='wardrobe'||!save)return;
    const value=button.dataset.wardrobe;if(!OPTIONS[wardrobeKind].includes(value))return;
    save={...save,appearance:{...save.appearance,[wardrobeKind]:value}};write();renderGrowth();drawWardrobe();setMotion(playArt,'idle');sound([520]);
  });
  $('#event-hint').addEventListener('click',()=>{if(status==='ambient')cancelAmbient();if(status!=='ready')return;const available=EVENTS.filter(key=>activityAvailable(key,save.phase));launchActivity(available[Math.floor(Math.random()*available.length)]).catch(error=>{console.error(error);cancelFlow();});});
  $('#area-open').addEventListener('click',()=>{if(['ready','ambient'].includes(status))$('#area-map').hidden=false;});
  $('#area-map').addEventListener('click',event=>{if(event.target.closest('#area-close')){$('#area-map').hidden=true;return;}const button=event.target.closest('[data-area]');if(button)changeArea(button.dataset.area);});
  $('#area-objects').addEventListener('click',event=>{
    const object=event.target.closest('[data-object]');if(!object)return;
    const type=object.dataset.object;
    if(type==='wave'){wavePet();return;}
    if(status!=='ready')return;
    aimPetAt(event.clientX,event.clientY,false);
    if(type==='lamp'){lampOn=!lampOn;renderArea();sound([lampOn?640:360]);return;}
  });
  $('#discovery-close').addEventListener('click',()=>{$('#discovery').hidden=true;$('#extras-shade').hidden=true;setStatus('ready');});
  $('#room-open').addEventListener('click',()=>{if(status==='ambient')cancelAmbient();if(status!=='ready'||save?.phase==='egg')return;roomCategory='bed';renderRoomChoices();$('#extras-shade').hidden=false;$('#room-picker').hidden=false;setStatus('room');});
  $('#room-close').addEventListener('click',()=>{$('#room-picker').hidden=true;$('#extras-shade').hidden=true;setStatus('ready');});
  $('#room-picker').addEventListener('click',event=>{const tab=event.target.closest('[data-room-tab]');if(tab){roomCategory=tab.dataset.roomTab;renderRoomChoices();return;}const choice=event.target.closest('[data-room]');if(!choice||choice.disabled||!save)return;const key=choice.dataset.room,value=choice.dataset.value;if(!ROOM_OPTIONS[key]?.includes(value)||!roomOptionAvailable(key,value))return;save=noteMoment({...save,room:{...(save.room||{bed:'cloud',rug:'sun',toy:'ball',wall:'lavender'}),[key]:value}},'decor');write();renderGrowth();setStatus('room');});
  $('#album-shortcut').addEventListener('click',openAlbum);
  $('#album-grid').addEventListener('click',event=>{if(suppressAlbumClick){suppressAlbumClick=false;return;}const button=event.target.closest('[data-album-moment]');if(!button||button.disabled||status!=='album')return;const kind=button.dataset.albumMoment;if((save.decorations||[]).filter(d=>d.kind===kind).length>=2){say('Até dois de cada!');return;}selectedDecoration=null;chosenDecoration=kind;$('#album').hidden=true;$('#extras-shade').hidden=true;setStatus('ready');renderDecorations();$('#world').scrollIntoView({block:'nearest'});say('Toque no cenário para colocar.');});
  $('#album-grid').addEventListener('pointerdown',event=>{const button=event.target.closest('[data-album-moment]');if(!button||button.disabled||status!=='album'||!event.isPrimary)return;albumDrag={pointer:event.pointerId,kind:button.dataset.albumMoment,x:event.clientX,y:event.clientY,active:false,ghost:null};button.setPointerCapture(event.pointerId);});
  $('#album-grid').addEventListener('pointermove',event=>{if(!albumDrag||event.pointerId!==albumDrag.pointer)return;if(!albumDrag.active&&Math.hypot(event.clientX-albumDrag.x,event.clientY-albumDrag.y)>10){if((save.decorations||[]).filter(d=>d.kind===albumDrag.kind).length>=2){cancelAlbumDrag();return;}albumDrag.active=true;albumDrag.ghost=document.createElement('div');albumDrag.ghost.className='album-drag-ghost';albumDrag.ghost.innerHTML=decorationArt(albumDrag.kind);document.body.append(albumDrag.ghost);$('#album').style.opacity='0';$('#extras-shade').hidden=true;}if(albumDrag.active){event.preventDefault();albumDrag.ghost.style.left=`${event.clientX}px`;albumDrag.ghost.style.top=`${event.clientY}px`;}});
  $('#album-grid').addEventListener('pointerup',event=>{if(!albumDrag||event.pointerId!==albumDrag.pointer)return;const drag=albumDrag;if(!drag.active){cancelAlbumDrag();return;}suppressAlbumClick=true;setTimeout(()=>suppressAlbumClick=false,400);const rect=$('#world').getBoundingClientRect(),inside=event.clientX>=rect.left&&event.clientX<=rect.right&&event.clientY>=rect.top&&event.clientY<=rect.bottom;$('#album').style.opacity='';cancelAlbumDrag(false);if(inside&&placeDecoration(drag.kind,(event.clientX-rect.left)/rect.width*100,(event.clientY-rect.top)/rect.height*100)){$('#album').hidden=true;$('#extras-shade').hidden=true;setStatus('ready');}else{$('#album').hidden=false;$('#extras-shade').hidden=false;}});
  $('#album-grid').addEventListener('pointercancel',()=>{$('#album').style.opacity='';cancelAlbumDrag();});
  $('#album-close').addEventListener('click',()=>{$('#album').hidden=true;$('#extras-shade').hidden=true;setStatus('ready');$('#album-shortcut').focus({preventScroll:true});});
  $('#decorations').addEventListener('pointerdown',event=>{const button=event.target.closest('[data-decoration-index]');if(!button||!['ready','ambient'].includes(status)||!event.isPrimary)return;if(status==='ambient')cancelAmbient();event.stopPropagation();decorationDrag={index:Number(button.dataset.decorationIndex),pointer:event.pointerId,x:event.clientX,y:event.clientY,moved:false,button};button.setPointerCapture(event.pointerId);});
  $('#decorations').addEventListener('pointermove',event=>{const drag=decorationDrag;if(!drag||drag.pointer!==event.pointerId)return;if(Math.hypot(event.clientX-drag.x,event.clientY-drag.y)>8)drag.moved=true;if(!drag.moved)return;event.preventDefault();const rect=$('#world').getBoundingClientRect();drag.button.style.left=`${Math.max(8,Math.min(92,(event.clientX-rect.left)/rect.width*100))}%`;drag.button.style.top=`${Math.max(20,Math.min(88,(event.clientY-rect.top)/rect.height*100))}%`;});
  $('#decorations').addEventListener('pointerup',event=>{const drag=decorationDrag;if(!drag||drag.pointer!==event.pointerId)return;decorationDrag=null;if(drag.moved){suppressDecorationClick=true;setTimeout(()=>suppressDecorationClick=false,400);const rect=$('#world').getBoundingClientRect();if(!updateDecoration(drag.index,(event.clientX-rect.left)/rect.width*100,(event.clientY-rect.top)/rect.height*100))renderDecorations();}});
  $('#decorations').addEventListener('pointercancel',()=>{decorationDrag=null;renderDecorations();});
  $('#decorations').addEventListener('click',event=>{const button=event.target.closest('[data-decoration-index]');if(!button)return;event.stopPropagation();if(suppressDecorationClick)return;const index=Number(button.dataset.decorationIndex);chosenDecoration=null;selectedDecoration=selectedDecoration===index?null:index;renderDecorations();});
  $('#decoration-cancel').addEventListener('click',event=>{event.stopPropagation();chosenDecoration=null;selectedDecoration=null;renderDecorations();say('');});
  $('#decoration-remove').addEventListener('click',event=>{event.stopPropagation();if(selectedDecoration!==null)updateDecoration(selectedDecoration,0,0,true);});
  $('#decoration-use').addEventListener('click',event=>{event.stopPropagation();if(selectedDecoration!==null)interactDecoration(selectedDecoration).catch(error=>{console.error(error);cancelFlow();});});
  $('#room-toy').addEventListener('click',()=>{if(status==='ready'){chosenToy=toyAvailable(save.room?.toy,save.phase)?save.room.toy:'ball';doCare('play');}});
  $('#toy-picker').addEventListener('click',event=>{const choice=event.target.closest('[data-toy]');if(choice&&status==='ready'&&toyAvailable(choice.dataset.toy,save.phase)){chosenToy=choice.dataset.toy;save={...save,playToy:chosenToy};write();$('#toy-picker').hidden=true;doCare('play');}else if(event.target.closest('#toy-close'))$('#toy-picker').hidden=true;});
  $('#bed').addEventListener('click',()=>doCare('sleep'));
  window.addEventListener('resize',constrainPosition);
  for(const button of document.querySelectorAll('#care-grid button[data-care]')){
    button.querySelector('svg').outerHTML=item(button.dataset.care);
  }
  $('#need-cue').addEventListener('click',event=>{event.stopPropagation();const type=Object.keys(CARE).find(k=>CARE[k].need===lowestNeed(save));if(type==='play'){openDiversao();return;}doCare(type);});
  $('#part-size').addEventListener('input',event=>{
    if(status!=='creating')return;
    const key=categories[step].key;if(!CUSTOM_PARTS.includes(key))return;
    const value=Math.max(MIN_PART_SCALE,Math.min(MAX_PART_SCALE,Number(event.target.value)||1));
    draft.partSizes={...(draft.partSizes||{}),[key]:value};saveDraft();
    $('#part-size-label').textContent=`${Math.round(value*100)}%`;
    drawPet(previewArt,draft,'baby');setMotion(previewArt,'idle');stopPetFrames(previewArt);
  });
  $('#mouth-height').addEventListener('input',event=>{
    if(status!=='creating'||categories[step]?.key!=='mouth')return;
    draft.mouthOffset=mouthOffset(Number(event.target.value));saveDraft();
    $('#mouth-height-label').textContent=draft.mouthOffset<0?`↑ ${Math.abs(draft.mouthOffset)} px`:draft.mouthOffset>0?`↓ ${draft.mouthOffset} px`:'Centro';
    drawPet(previewArt,draft,'baby');setMotion(previewArt,'idle');stopPetFrames(previewArt);
  });
  $('#hand-position-adjust').addEventListener('input',event=>{
    const key=categories[step]?.key,axis=event.target.dataset.partAxis;
    if(status!=='creating'||!Object.hasOwn(PART_POSITION_LIMITS,key)||(axis!=='x'&&axis!=='y'))return;
    const position=partPosition(key,{...draftPartPosition(key),[axis]:Number(event.target.value)});
    if(key==='hands')draft.handPosition=position;
    else draft.partPositions={...draft.partPositions,[key]:position};
    saveDraft();renderPartPosition(key);
    drawPet(previewArt,draft,'baby');setMotion(previewArt,'idle');stopPetFrames(previewArt);
  });
  $('#part-colors').addEventListener('click',event=>{
    if(status!=='creating')return;
    const button=event.target.closest('[data-part-color]'),key=categories[step].key;
    if(!button||key==='mouth'||!CUSTOM_PARTS.includes(key)||!Object.hasOwn(PART_PALETTE,button.dataset.partColor))return;
    draft.partColors={...(draft.partColors||{}),[key]:button.dataset.partColor};saveDraft();
    $('#part-colors').querySelectorAll('[data-part-color]').forEach(el=>el.setAttribute('aria-pressed',String(el===button)));
    drawPet(previewArt,draft,'baby');setMotion(previewArt,'idle');stopPetFrames(previewArt);sound([490]);
  });
  creatorCategories=bindCreatorCategories($('#creator-matrix-shortcut'),categories,()=>categories[step].key,next=>{
    if(status!=='creating'||step===next)return;
    step=next;renderCreator();resetCreatorScroll();
  });
  $('#choice-list').addEventListener('click',event=>{
    const button=event.target.closest('[data-choice]');
    if(!button||status!=='creating')return;
    const key=categories[step].key;
    draft[key]=button.dataset.choice;
    if(key==='scene'){
      if(soundEnabled)try{resumeGameAudio();}catch{}
      syncSceneAudio(); // Dispara o som antes do trabalho visual da troca.
    }
    renderCreator();
    if(key!=='scene')sound([480]);
  });
  bindCreatorScroll();
  function stepWithinGroup(direction){
    if(status!=='creating'||document.querySelector('dialog[open]'))return;
    const destination=creatorSegment(categories,step)[direction];
    if(destination===null)return;
    step=destination;renderCreator();resetCreatorScroll();
    if(direction==='next')sound([520]);
  }
  $('#create-back').addEventListener('click',()=>stepWithinGroup('previous'));
  $('#creation-cancel').addEventListener('click',()=>{if(!save)return;clearCreatorSession(localStorage,DRAFT_KEY);creatingNew=false;const url=new URL(location.href);url.searchParams.delete('criar');history.replaceState(null,'',url);showScreen();});
  $('#create-next').addEventListener('click',()=>stepWithinGroup('next'));
  $('#create-quick').addEventListener('click',()=>finishCreation({quick:true}));
  document.addEventListener('click',event=>{
    if(!event.detail||$('#play-screen').hidden||document.querySelector('dialog[open]')||event.target.closest('#tap-effects-open'))return;
    showClickConfetti($('#screen-tap-sparks'),event.clientX,event.clientY,readTapEffect());
  },{capture:true});
  $('#egg').addEventListener('click',async()=>{
    if(status!=='ready'||save?.phase!=='egg')return;
    const egg=$('#egg');
    const world=$('#world');
    eggTaps++;
    if(eggTaps===1)world.dataset.hatch='gather';
    const progress=eggTaps/EGG_TAPS;
    egg.style.setProperty('--egg-crack-offset',100*(1-progress));
    $('.egg-tap-dots').children[eggTaps-1].classList.add('lit');
    const branch=$('#egg-crack-branches').children[eggTaps-1];
    branch.classList.add('lit');
    egg.setAttribute('aria-label',`Abrir o ovo. ${eggTaps} de ${EGG_TAPS} toques`);
    const chime=440+eggTaps*31;
    sound([146+eggTaps*5],{type:'triangle',volume:.085,duration:.085});
    sound([chime,chime*1.5],{spacing:.052,volume:.062,duration:.15});

    const shell=$('.egg-tap-shell');
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    shell.getAnimations().forEach(motion=>motion.cancel());
    const angle=eggTaps%2===0?5:-5;
    const knock=reduced?null:shell.animate([
      {transform:`scale(1.035,.97) rotate(${angle}deg)`},
      {transform:`scale(.99,1.025) rotate(${-angle*.45}deg)`,offset:.45},
      {transform:'none'}
    ],{duration:220,easing:'ease-out'});
    const sparkLayer=$('.egg-tap-sparks');
    const point=branch.getPointAtLength(branch.getTotalLength());
    const origin=point.matrixTransform(shell.getCTM()).matrixTransform(sparkLayer.getCTM().inverse());
    const sparks=sparkBurst(sparkLayer,origin,true);
    if(eggTaps<EGG_TAPS)return;

    const token=++flow;
    const playHatchStage=async(stage,element,animation,notes)=>{
      world.dataset.hatch=stage;
      sound(notes);
      const motion=element.getAnimations().find(effect=>effect.animationName===animation);
      await motion?.finished.catch(()=>{});
      return token===flow;
    };
    setStatus('acting');
    egg.disabled=true;
    try {
      const gather=$('.egg-orbit').getAnimations().find(effect=>effect.animationName==='hatch-gather');
      await Promise.all([gather?.finished.catch(()=>{}),knock?.finished.catch(()=>{}),sparks]);
      if(token!==flow)return;
      egg.classList.add('egg-opening');
      if(!await playHatchStage('open',$('.egg-piece-top'),'hatch-shell-lift',[330,494,659]))return;

      currentX=50;
      $('#pet-wrap').style.left='50%';
      save={...hatch(save).save,viewX:currentX};
      write();
      renderGrowth();
      setMotion(playArt,'jump');
      if(!await playHatchStage('born',playArt,'hatch-baby-jump',[392,587,784,1047]))return;
      setMotion(playArt,'wave');
      say('Nasci! Oi, amiguinho!');
      if(!await playHatchStage('greet',$('.egg-sparks'),'hatch-greeting',[523,659,784]))return;
      if(!await playHatchStage('daylight',$('.egg-veil'),'hatch-daylight',[784,1047]))return;
    } finally {
      resetEggTaps();
      egg.hidden=save?.phase!=='egg';
    }
    if(token!==flow)return;
    setMotion(playArt,'idle');
    setStatus('ready');
  });
  $('#care-grid').addEventListener('click',event=>{if(event.target.closest('#action-back')){closeActionGroup();return;}const button=event.target.closest('[data-care]');if(!button)return;if(button.dataset.care==='play'&&['ready','ambient'].includes(status)){if(status==='ambient')cancelAmbient();$('#toy-picker').hidden=false;return;}doCare(button.dataset.care);});
  $('#scene-object').addEventListener('click',event=>{if($('#scene-object').classList.contains('visible')&&status==='ready')doCare('food');event.stopPropagation();});
  $('#pet-wrap').addEventListener('click',event=>{event.stopPropagation();if(flightLevel||$('#pet-wrap').classList.contains('flying')||playArt.dataset.motion==='land')return;aimPetAt(event.clientX,event.clientY,false);playArt.dataset.touchSide=event.offsetX<$('#pet-wrap').clientWidth/2?'left':'right';doCare('love');});
  $('#world').addEventListener('click',async event=>{
    if(!['ready','ambient'].includes(status)||save?.phase==='egg'||event.target.closest('button'))return;
    if(status==='ambient')cancelAmbient();
    const rect=$('#world').getBoundingClientRect(),x=(event.clientX-rect.left)/rect.width*100,y=(event.clientY-rect.top)/rect.height*100;
    if(chosenDecoration){const kind=chosenDecoration;chosenDecoration=null;if(!placeDecoration(kind,x,y))renderDecorations();return;}
    if(selectedDecoration!==null){updateDecoration(selectedDecoration,x,y);return;}
    aimPetAt(event.clientX,event.clientY,false);
    if(y<50){reactToUpperTap(x);return;}
    stopAirMotion(false);setMotion(playArt,'look-target');
    const token=++flow;save=noteInteraction(save);write();setStatus('moving');$('#scene-object').classList.remove('visible');
    if(!await hold(260,token))return;
    if(await moveTo(x,token)){setStatus('ready');say('Passeando pelo jardim!');}
  });
  const requestParents=installParentalControls();
  $('#parents-open').addEventListener('click',()=>void requestParents(()=>{if(!['ready','ambient','creating','sleeping'].includes(status))return;if(status==='ambient')cancelAmbient();returnStatus=status;setStatus('parents');$('#pet-name').value=save?.name??'';$('#parent-message').textContent=loaded.recovered?'Um salvamento inválido foi guardado para recuperação; um novo jogo pode ser criado.':'';$('#parents-dialog').showModal();}));
  $('#parents-dialog').addEventListener('close',()=>setStatus(returnStatus));
  $('#pet-name').addEventListener('change',event=>{if(!save)return;save=renamePet(save,event.target.value);write();renderGrowth();$('#parent-message').textContent='Nome salvo.';});
  $('#sound-button').addEventListener('click',()=>{
    soundEnabled=!soundEnabled;
    saveSoundPreference(SOUND_KEY,soundEnabled);
    if(soundEnabled)sound([520]);
  });
  document.querySelectorAll('[data-sound-category]').forEach(button=>button.addEventListener('click',()=>{
    const category=button.dataset.soundCategory;
    soundPreferences[category]=!soundPreferences[category];
    saveSoundPreference(`${SOUND_KEY}.${category}`,soundPreferences[category]);
  }));
  $('#backup-button').addEventListener('click',async()=>{
    if(!save){$('#parent-message').textContent='Crie o pet antes de exportar.';return;}
    const text=exportBackup(save);
    if(await shareNativeBackup(text)){$('#parent-message').textContent='Escolha onde guardar o backup.';return;}
    const blob=new Blob([text],{type:'application/json'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='meu-pequeno-pet-backup.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),10_000);$('#parent-message').textContent='Backup preparado para download.';
  });
  $('#backup-input').addEventListener('change',async event=>{
    const file=event.target.files?.[0];event.target.value='';if(!file)return;
    try{if(file.size>1_000_000)throw new Error('Arquivo grande demais');const restored=importBackup(await file.text());
      askConfirm('Restaurar backup?','O pet atual será substituído pelo pet do arquivo.',()=>{save=restored;clearCreatorSession(localStorage,DRAFT_KEY);write();draft={...restored.appearance,scene:restored.scene||'garden'};step=0;returnStatus='ready';$('#parents-dialog').close();showScreen();say('Backup restaurado.');});
    }catch(e){$('#parent-message').textContent=e.message||'Não foi possível restaurar.';}
  });
  $('#reset-button').addEventListener('click',()=>askConfirm('Recomeçar?','O pet atual será apagado deste aparelho. Exporte um backup antes se quiser guardá-lo.',()=>{resetSave(localStorage,ACTIVE_SAVE_KEY);clearCreatorSession(localStorage,DRAFT_KEY);save=null;draft={...DEFAULT_APPEARANCE,scene:'garden'};step=0;flow++;returnStatus='creating';$('#parents-dialog').close();showScreen();}));
  if(TEST_MODE){
    $('#test-tools').insertAdjacentHTML('beforeend','<button id="test-needs" type="button" class="parent-action">Demonstrar pedidos de cuidado</button>');
    $('#test-needs').addEventListener('click',()=>{
      if(!save||save.phase==='egg'){$('#parent-message').textContent='Abra o ovo de teste primeiro.';return;}
      save={...save,needs:{food:38,water:48,clean:60,potty:38,energy:48,affection:60,fun:38,health:36}};write();renderGrowth();$('#parent-message').textContent='Indicadores de teste preparados.';
    });
  }
  $('#test-grow').addEventListener('click',()=>{
    if(!TEST_MODE||!save||save.phase==='egg'||save.phase==='adult'){$('#parent-message').textContent='Crie e abra o ovo primeiro, ou o pet já é adulto.';return;}
    const kinds=save.phase==='baby'?['food','water','bath','love']:Object.keys(CARE);
    const activeMs=save.phase==='baby'?Math.max(save.activeMs,5*60_000):Math.max(save.activeMs,(save.youngAtActiveMs??5*60_000)+10*60_000);
    const result=maybeEvolve({...save,activeMs,careKinds:[...new Set([...save.careKinds,...kinds])]},Date.now());
    save=result.save;write();renderGrowth();$('#parent-message').textContent=result.evolved?`Fase de teste: ${phaseLabel[save.phase]}.`:'A fase já foi testada.';
    returnStatus='ready';$('#parents-dialog').close();if(result.evolved)showEvolution();
  });
  $('#evolution-close').addEventListener('click',()=>{$('#evolution').hidden=true;setStatus('ready');setMotion(playArt,'idle');});
  window.addEventListener('pagehide',checkpoint);
  document.addEventListener('visibilitychange',syncSceneAudio);
  sleighReducedMotion.addEventListener('change',syncChristmasAudio);
  document.addEventListener('visibilitychange',syncNeedAlerts);
  const unlockSceneAudio=()=>{
    if(document.querySelector('#mpp-abertura[open]'))return;
    const currentScene=activeAudioScene();
    if(!needsCanSound()&&currentScene!=='christmas'&&!SCENE_AMBIENCE[currentScene])return;
    const syncAudio=()=>{syncSceneAudio();syncNeedAlerts();};
    try{
      const context=resumeGameAudio();
      if(!$('#create-screen').hidden&&categories[step]?.key==='scene')warmSpaceTracks();
      if(context.state==='running')syncAudio();
      else void context.resume().then(syncAudio).catch(()=>{});
    }catch{}
  };
  document.addEventListener('pointerdown',unlockSceneAudio);
  document.addEventListener('pointerup',unlockSceneAudio,{capture:true});
  document.addEventListener('keydown',unlockSceneAudio);
  document.addEventListener('freeze',checkpoint);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)checkpoint();document.documentElement.classList.toggle('paused',document.hidden);document.querySelectorAll('svg').forEach(svg=>document.hidden?svg.pauseAnimations?.():svg.unpauseAnimations?.());if(document.hidden){Ambient.stop();AU.setMute(true);}else AU.setMute(!soundAllowed('effects'));if(document.hidden){stopSleepTimer();cancelFlow();if(tickTimer){clearInterval(tickTimer);tickTimer=null;}}else{lastTick=Date.now();if(save&&!creatingNew&&status!=='creating'&&status!=='loading')renderGrowth();startTicks();if(save?.sleeping){setStatus('sleeping');setMotion(playArt,'sleep-rest');startSleepTimer();}scheduleAmbient();if(save&&save.phase!=='egg'&&status==='ready'){const token=++flow;setStatus('ambient');setMotion(playArt,'greet');hold(1300,token).then(ok=>{if(ok){setMotion(playArt,'idle');setStatus('ready');}});}}});
}
function bindSettingsTabs(){
  const tabs=[...document.querySelectorAll('.settings-tabs [role="tab"]')];
  const activate=(tab,focus=false)=>{
    for(const item of tabs){
      const active=item===tab;
      item.tabIndex=active?0:-1;
      item.setAttribute('aria-selected',String(active));
      document.getElementById(item.getAttribute('aria-controls')).hidden=!active;
    }
    if(focus)tab.focus();
  };
  tabs.forEach((tab,index)=>{
    tab.addEventListener('click',()=>activate(tab));
    tab.addEventListener('keydown',event=>{
      const next=event.key==='ArrowRight'?index+1:event.key==='ArrowLeft'?index-1:event.key==='Home'?0:event.key==='End'?tabs.length-1:null;
      if(next===null)return;
      event.preventDefault();activate(tabs[(next+tabs.length)%tabs.length],true);
    });
  });
}
function updateSoundButtons(){
  const master=$('#sound-button');
  master.setAttribute('aria-pressed',String(soundEnabled));
  master.querySelector('use').setAttribute('href',soundEnabled?'#i-ui-sound-pixel':'#i-ui-mute-pixel');
  master.querySelector('span').textContent=`Som geral · ${soundEnabled?'ligado':'desligado'}`;
  for(const category of soundCategories){
    const button=$(`[data-sound-category="${category}"]`);
    if(!button)continue;
    const enabled=soundPreferences[category];
    button.setAttribute('aria-pressed',String(enabled));
    button.querySelector('use').setAttribute('href',enabled?'#i-ui-sound-pixel':'#i-ui-mute-pixel');
    button.querySelector('span').textContent=`${SOUND_LABELS[category]} · ${enabled?'ligado':'desligado'}`;
  }
}
function saveSoundPreference(key,enabled){
  const value=enabled?'on':'off';
  localStorage.setItem(key,value);
  void mirrorNativeValue(key,value);
  AU.setMute(!soundAllowed('effects')||document.hidden);
  for(const category of soundCategories){
    const gain=soundCategoryGains[category];
    if(gain)gain.gain.value=soundAllowed(category)?1:0;
  }
  updateSoundButtons();
  if(soundEnabled){
    try{resumeGameAudio();}catch{}
  }
  syncSceneAudio();
  syncNeedAlerts();
}
async function init(){
  $('#world').insertAdjacentHTML('afterbegin','<div id="scene-life" class="scene-life-layer" aria-hidden="true"></div>');
  $('#world').insertAdjacentHTML('beforeend','<div id="toy-picker" class="toy-picker" hidden><button type="button" data-toy="ball" aria-label="Brincar com a bola"><svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="18" fill="#ff8e99" stroke="#1d2b5e" stroke-width="3"/><path d="M8 24h32M24 7v34" stroke="white" stroke-width="3"/></svg></button><button type="button" data-toy="bubbles" aria-label="Brincar com bolhas"><svg viewBox="0 0 48 48"><circle cx="16" cy="29" r="10" fill="#bcefff" stroke="#1d2b5e" stroke-width="2"/><circle cx="34" cy="17" r="8" fill="#bcefff" stroke="#1d2b5e" stroke-width="2"/></svg></button><button id="toy-close" type="button" aria-label="Fechar brinquedos">×</button></div><button id="bed" class="bed" type="button" aria-label="Dormir na cama" hidden><svg viewBox="0 0 100 60"><path d="M5 40Q50 60 95 40V55H5Z" fill="#b994e8" stroke="#263b70" stroke-width="4"/><path d="M5 40Q50 18 95 40Q50 58 5 40Z" fill="#e8d7ff" stroke="#263b70" stroke-width="4"/></svg></button>');
  $('#world').insertAdjacentHTML('beforeend','<div id="room-rug" class="room-rug" hidden></div><button id="room-toy" class="room-toy" type="button" aria-label="Brincar com o brinquedo" hidden></button>');
  $('#world').insertAdjacentHTML('beforeend','<div id="area-objects" class="area-objects"></div>');
  $('#world').insertAdjacentHTML('beforeend',`<div id="album-placement-guide" aria-hidden="true" hidden><span class="album-placement-figure"></span><svg viewBox="0 0 48 48" class="album-placement-hand"><path d="M15 23V10c0-6 8-6 8 0v10c2-4 6-3 7 0 2-2 6-1 7 2 4-2 7 0 7 4v6c0 8-6 12-14 12h-5c-5 0-8-2-11-6l-8-9c-3-4 2-8 6-5l5 4z" fill="#fff6d9" stroke="#493758" stroke-width="3" stroke-linejoin="round"/><path d="M7 9 4 6m8 1V3" stroke="#fff1ac" stroke-width="3" stroke-linecap="round"/></svg></div>`);
  $('#world').insertAdjacentHTML('beforeend','<div id="decorations" class="decorations"></div><button id="decoration-cancel" class="decoration-cancel" type="button" aria-label="Cancelar seleção" hidden><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M13 13l22 22M35 13 13 35" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg></button><button id="decoration-use" class="decoration-use" type="button" aria-label="Pet interagir com lembrança" hidden><svg viewBox="0 0 48 48" aria-hidden="true"><path d="m17 9 23 15-23 15Z" fill="currentColor"/></svg></button><button id="decoration-remove" class="decoration-remove" type="button" aria-label="Retirar lembrança do cenário" hidden><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 13h28M18 13V8h12v5m-16 0 2 26h16l2-26M21 19v14m6-14v14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button>');
  $('#toy-close').insertAdjacentHTML('beforebegin','<button type="button" data-toy="kite" aria-label="Brincar com a pipa"><svg viewBox="0 0 64 64"><path d="M32 4 55 28 32 48 9 28Z" fill="#ffcb76" stroke="#2f4b7b" stroke-width="3"/><path d="M32 48q12 6 4 13" fill="none" stroke="#2f4b7b" stroke-width="3"/></svg></button><button type="button" data-toy="drum" aria-label="Tocar tambor"><svg viewBox="0 0 64 64"><ellipse cx="32" cy="18" rx="24" ry="10" fill="#fff0bf" stroke="#2f4b7b" stroke-width="3"/><path d="M8 18v34q24 15 48 0V18" fill="#f59aa6" stroke="#2f4b7b" stroke-width="3"/></svg></button>');
  $('#play-screen').insertAdjacentHTML('afterbegin','<div class="area-bar"><button id="area-open" type="button" aria-label="Abrir mapa dos cômodos"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M5 17 22 8l19 9 18-9v40l-18 9-19-9-17 9Z" fill="#e9f6ff" stroke="#275484" stroke-width="4"/><path d="M22 8v40m19-31v40" stroke="#275484" stroke-width="3"/><circle cx="41" cy="29" r="5" fill="#f5aa6a"/></svg></button></div><div id="area-map" class="area-map" hidden><button id="area-close" type="button" aria-label="Fechar mapa">×</button><button data-area="garden" type="button" aria-label="Ir ao jardim"><svg viewBox="0 0 64 64"><path d="M9 53h46" stroke="#2c5679" stroke-width="4"/><path d="M31 52V27m0 9q-15 0-15-13 15 0 15 13Zm0-6q14 0 14-13-14 0-14 13Z" fill="#79c698" stroke="#2c5679" stroke-width="3"/><circle cx="31" cy="16" r="9" fill="#ffca78" stroke="#2c5679" stroke-width="3"/></svg></button><button data-area="bedroom" type="button" aria-label="Ir ao quarto"><svg viewBox="0 0 64 64"><path d="M7 28 32 8l25 20v34H7Z" fill="#eedcf7" stroke="#2c5679" stroke-width="4"/><path d="M16 43q16-14 32 0v14H16Z" fill="#bf9de5" stroke="#2c5679" stroke-width="3"/><path d="M18 38V29h16v9" fill="#fff" stroke="#2c5679" stroke-width="3"/></svg></button><button data-area="kitchen" type="button" aria-label="Ir à cozinha"><svg viewBox="0 0 64 64"><path d="M7 35q3 22 25 22t25-22Z" fill="#f2a27a" stroke="#2c5679" stroke-width="4"/><ellipse cx="32" cy="34" rx="25" ry="9" fill="#ffe8bc" stroke="#2c5679" stroke-width="3"/><path d="M13 12v17m7-17v17m-7-9h7m29-8v18" stroke="#2c5679" stroke-width="4" stroke-linecap="round"/></svg></button></div>');
  // O mapa compartilha o topo com Configurações, sem uma faixa vazia sobre o cenário.
  // Mantém o mesmo botão e evento original, apenas transfere sua posição no DOM.
  $('#header-map-slot').append($('#area-open'));
  mountTapEffectsPicker($('#header-map-slot'));
  // O balão de pedido pertence ao palco, não ao pet que caminha.
  // Movemos o próprio botão para manter o toque e os handlers já existentes.
  $('#world').append($('#need-cue'));
  $('#play-screen .area-bar')?.remove();
  $('#play-screen').insertAdjacentHTML('beforeend','<div class="extras"><button id="room-open" type="button" aria-label="Escolher objetos do cantinho" hidden>⌂</button><button id="album-open" type="button" aria-label="Abrir álbum">▣</button></div><div id="room-picker" class="extra-panel" hidden><button id="room-close" class="extra-close" type="button" aria-label="Fechar">×</button><div><button data-room="bed" data-value="cloud" aria-label="Cama nuvem">☁</button><button data-room="bed" data-value="leaf" aria-label="Cama folha">✿</button></div><div><button data-room="rug" data-value="sun" aria-label="Tapete sol">☼</button><button data-room="rug" data-value="flower" aria-label="Tapete flor">✿</button></div><div><button data-room="toy" data-value="ball" aria-label="Bola">●</button><button data-room="toy" data-value="bubbles" aria-label="Bolhas">◯</button></div></div><div id="album" class="extra-panel" hidden><button id="album-close" class="extra-close" type="button" aria-label="Fechar álbum">×</button><div id="album-grid" class="album-grid"></div></div><div id="discovery" class="extra-panel" hidden><span id="discovery-symbol" class="discovery-symbol"></span><button id="discovery-close" type="button" aria-label="Continuar">✓</button></div>');
  $('#play-screen').insertAdjacentHTML('beforeend','<div id="extras-shade" hidden></div>');
  $('#room-open').innerHTML='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M7 54V15h7v24h42v15M14 39V26h18c6 0 9 4 9 10v3M41 31h15v8" fill="#d6b9e9" stroke="#fff0e4" stroke-width="4" stroke-linejoin="round"/></svg><span>Cantinho</span>';
  $('#album-open').innerHTML='<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="9" y="7" width="46" height="50" rx="4" fill="#d9b7be" stroke="#fff0e4" stroke-width="4"/><circle cx="32" cy="26" r="9" fill="#ffe5a3"/><path d="M18 48q14-19 28 0" fill="#88b6ab"/></svg><span>Álbum</span>';
  $('#album-open').insertAdjacentHTML('beforebegin',`<button id="outfit-open" type="button" aria-label="Escolher roupinha"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M22 9h20l5 9 11 6-6 12-7-4v22H19V32l-7 4-6-12 11-6Z" fill="#eeb0c8" stroke="#fff0e4" stroke-width="4" stroke-linejoin="round"/><path d="M24 10q8 12 16 0" fill="none" stroke="#fff0e4" stroke-width="3"/></svg><span>Roupinhas</span></button><button id="shoes-open" type="button" aria-label="Escolher sapatinhos"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 39h22l6-11 9 12 12 4v9H8Z" fill="#9ec9dc" stroke="#fff0e4" stroke-width="4" stroke-linejoin="round"/><path d="M12 49h41M35 39h9" stroke="#fff0e4" stroke-width="3"/></svg><span>Sapatinhos</span></button>`);
  $('#play-screen').insertAdjacentHTML('beforeend','<div id="wardrobe-panel" class="extra-panel" hidden></div>');
  $('#world').insertAdjacentHTML('beforeend','<div id="event-layer" aria-hidden="true"></div><button id="event-hint" type="button" aria-label="Ver surpresa no jardim" hidden>'+EVENT_ART.gift+'</button>');
  $('#room-picker').innerHTML='<button id="room-close" class="extra-close" type="button" aria-label="Voltar">×</button><div class="room-tabs"><button data-room-tab="bed" aria-label="Escolher cama">'+item('sleep')+'</button><button data-room-tab="rug" aria-label="Escolher tapete">'+item('star')+'</button><button data-room-tab="toy" aria-label="Escolher brinquedo favorito">'+item('play')+'</button><button data-room-tab="wall" aria-label="Escolher cor do quarto">'+item('bath')+'</button></div><div id="room-options" class="room-options"></div>';
  setupActionGroups();
  document.head.insertAdjacentHTML('beforeend',`<style>${PET_CSS}</style>`);
  AU.setMute(!soundAllowed('effects'));document.addEventListener('pointerdown',()=>AU.init(),{once:true});
  previewArt=$('#create-art');playArt=$('#play-art');
  // Bolhas presas ao próprio pet: independem de ele estar no centro ou caminhar.
  if(!$('#pet-bath-bubbles'))$('#pet-wrap').insertAdjacentHTML('beforeend',`<span id="pet-bath-bubbles" aria-hidden="true">${Array.from({length:13},(_,i)=>`<i style="--bubble-x:${[34,44,53,63,38,49,58,67,33,46,55,61,50][i]}%;--bubble-y:${[39,52,34,45,68,61,55,74,50,77,41,64,29][i]}%;--delay:${-(i*0.19)}s"></i>`).join('')}</span>`);
  $('#test-banner').hidden=!TEST_MODE;$('#test-tools').hidden=!TEST_MODE;
  updateSoundButtons();bind();bindSettingsTabs();installAppearanceTheme();showScreen();
  try{warmOpeningScene();}catch{}
  startTicks();scheduleAmbient();startSceneGazeLoop();
  if(loaded.recovered)$('#care-message').textContent='O progresso anterior não pôde ser lido. Abra a área dos responsáveis.';
  // O modo offline é complementar: uma implementação parcial da API no
  // navegador não pode impedir os cuidados e brincadeiras de iniciarem.
  if(!isNativeApp())void registerOfflineWorker();
}
init().catch(error=>{
  console.error(error);
  if(status==='loading')document.body.insertAdjacentHTML('beforeend','<p class="load-error">Não foi possível abrir o jogo. Recarregue a página.</p>');
});

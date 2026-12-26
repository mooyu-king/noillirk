import { questions, DATA_VERSION, SCORE_BANDS } from './data.mjs?v=20261227';
import { dailySlots } from './daily-slots.mjs?v=20261227';
export { questions, DATA_VERSION, SCORE_BANDS };
export const ROUNDS=7,SECONDS=25;
const DAY_MS = 86_400_000;
export const normalize=value=>String(value??'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[’‘']/g,'').replace(/[\p{Dash_Punctuation}_]/gu,' ').replace(/\s+/g,' ').trim();
export function lookup(question,value){const key=normalize(value);return key?question.answers.find(a=>[a.label,...a.aliases].some(x=>normalize(x)===key))||null:null;}
export function tier(score){return SCORE_BANDS[score]??'No echo';}
export function hash(text){let n=2166136261;for(const c of text)n=Math.imul(n^c.charCodeAt(0),16777619);return n>>>0;}

function shuffle(items, seed) {
  let state = hash(String(seed)) || 1;
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    const j = Math.floor((state >>> 0) / 4294967296 * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function pickQuestions(mode, date = new Date(), seed = Date.now(), seen = []) {
  if (mode === 'daily') {
    const pool = shuffle(questions, DATA_VERSION);
    const day = Math.floor(date.getTime() / DAY_MS);
    const offset = ((day * ROUNDS) % pool.length + pool.length) % pool.length;
    const selection = Array.from({ length: ROUNDS }, (_, i) => pool[(offset + i) % pool.length]);
    const deck = shuffle(selection, `${DATA_VERSION}:${day}`);
    const slots = dailySlots[date.toISOString().slice(0, 10)];
    const fixes=day===20814?{"0":"pasta","1":"metals","2":"percussion","3":"optical-instruments"}:day===20813?{"1":"indoor-wall-cover","2":"nuts","3":"map-projections","5":"film-set-jobs"}:{};
    return slots ? deck.map((q, i) => slots[i+1] ?? pool.find(v=>v.id===fixes[i]) ?? q) : deck;
  }
  const recency = new Map(seen.map((id, index) => [id, index]));
  const completed=Object.entries(dailySlots).filter(([d])=>d<date.toISOString().slice(0,10)).flatMap(([,slots])=>Object.values(slots));
  return shuffle([...new Map([...questions,...completed].map(q=>[q.id,q])).values()],seed)
    .sort((a, b) => (recency.get(a.id) ?? -1) - (recency.get(b.id) ?? -1))
    .slice(0, ROUNDS);
}
export function createRun(mode='practice',date=new Date(),seed=Date.now(),seen=[]){return {mode,date:date.toISOString().slice(0,10),questions:pickQuestions(mode,date,seed,seen),index:0,phase:'question',deadline:date.getTime()+SECONDS*1000,results:[],score:0};}
export function remaining(run,now=Date.now()){return Math.max(0,Math.ceil((run.deadline-now)/1000));}
export function answer(run,input,now=Date.now(),{finish=false,draft=''}={}){
 if(run.phase!=='question')return {run,status:'locked'};
 const expired=now>=run.deadline;
 const submitted=expired?draft:input;
 const match=lookup(run.questions[run.index],submitted);
 if(!match&&!expired&&!finish)return {run,status:normalize(submitted)?'unlisted':'empty'};
 const result={question:run.questions[run.index],input:String(submitted??'').trim(),label:match?.label||null,score:match?.score||0,reason:match?'matched':expired?'timeout':normalize(submitted)?'unlisted':'empty'};
 return {status:'revealed',run:{...run,phase:'reveal',score:run.score+result.score,results:[...run.results,result]}};
}
export function nextRound(run,now=Date.now()){
 if(run.phase!=='reveal')return run;
 return run.index===ROUNDS-1?{...run,phase:'complete'}:{...run,index:run.index+1,phase:'question',deadline:now+SECONDS*1000};
}

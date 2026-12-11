import { mountRoundFeedback } from '../question-feedback.mjs?layout=2';
import {openResultShare} from '../result-share.mjs';
import { createRun, answer, nextRound, remaining, tier, DATA_VERSION, ROUNDS, SECONDS } from './engine.mjs?v=20261211';
import {createOcean} from './scene.mjs';
const $=id=>document.getElementById(id), scene=createOcean($('ocean'));
let mode=new URLSearchParams(location.search).get('mode')==='practice'?'practice':'daily',run=null,seen=[],draft='',reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const read=key=>{try{return JSON.parse(localStorage.getItem(key)||'null')}catch{return null}};
const save=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{/* 浏览器禁用存储仍可玩。 */}};
const seenKey = 'rare-dive-seen';
const bestKey = `rare-dive-best:${DATA_VERSION}`;
const storedSeen = read(seenKey);
seen = Array.isArray(storedSeen) ? storedSeen.filter(id => typeof id === 'string').slice(-512) : [];
function showBest() {
  const best = read(bestKey);
  $('saved').textContent = Number.isInteger(best) && best >= 0 && best <= 700
    ? `Your local best: ${best} / 700 points` : '';
}
showBest();
function motion(){ $('motion').setAttribute('aria-pressed',String(reduced));scene.set({reduced}); }
motion(); $('motion').onclick=()=>{reduced=!reduced;motion()};
function help(open){$('help-panel').hidden=!open;$('help').setAttribute('aria-expanded',String(open));(open?$('close-help'):$('help')).focus()}
$('help').onclick=()=>help($('help-panel').hidden);$('close-help').onclick=()=>help(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('help-panel').hidden)help(false)});
document.querySelectorAll('[data-mode]').forEach(button=>button.onclick=()=>{mode=button.dataset.mode;document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));$('mode-note').textContent=mode==='daily'?'Seven new prompts each day at 00:00 UTC. The set repeats after eight days.':'Practice starts with unseen prompts, then returns to the least recently played.'});
function show(phase){$('game').dataset.phase=phase;for(const id of ['menu','question-panel','answer-form','reveal','result'])$(id).hidden=!(phase==='question'?['question-panel','answer-form'].includes(id):id===(phase==='complete'?'result':phase));scene.set({phase});}
function hud(){ $('score').textContent=run.score;$('depth').textContent=`${run.score*10} m`;$('round-label').textContent=run.phase==='complete'?'DIVE COMPLETE':`ROUND ${run.index+1} / ${ROUNDS}`;$('round-dots').replaceChildren(...Array.from({length:ROUNDS},(_,i)=>{const el=document.createElement('i');el.className=i<run.results.length?'done':'';return el}));}
function question(){draft='';show('question');hud();const q=run.questions[run.index];$('category').textContent=q.category;$('question').textContent=q.prompt;$('answer').value='';$('answer-feedback').textContent='Submit to reveal now — no need to wait.';$('hint').hidden=true;$('examples').setAttribute('aria-expanded','false');$('hint').textContent=`Listed examples: ${q.answers.slice(0,3).map(a=>a.label).join(', ')}. Scores are editorial, not survey data.`;tick();$('answer').focus({preventScroll:true});}
function start(){run=createRun(mode,new Date(),Date.now(),seen);scene.set({depth:0,phase:'question'});question()}
$('answer').addEventListener('input',()=>{if(run?.phase==='question'&&Date.now()<run.deadline)draft=$('answer').value;else if(run?.phase==='question'){$('answer').value=draft;tick()}});
$('start').onclick=start;$('again').onclick=()=>{show('menu');run=null;scene.set({depth:0,phase:'menu'});$('round-label').textContent='RARE DIVE';$('score').textContent='0';$('depth').textContent='0 m';$('round-dots').replaceChildren();$('start').focus()};
function settle(finish=false){if(!run||run.phase!=='question')return;const response=answer(run,$('answer').value,Date.now(),{ finish, draft });if(response.status==='unlisted'||response.status==='empty'){$('answer-feedback').textContent=response.status==='empty'?'Enter an answer, or finish this round with no points.':'Not in this independent answer bank. Try another answer or open a hint. No AI judge is connected.';return}run=response.run;const r=run.results.at(-1);seen=[...seen.filter(id=>id!==r.question.id),r.question.id];save(seenKey,seen);show('reveal');hud();scene.set({depth:run.score*10,phase:'reveal'});$('reveal-category').textContent=tier(r.score);$('reveal-title').textContent=r.score?'A discovery worth diving for.':'No points this round.';$('reveal-answer').textContent=r.label||r.input||'No answer entered';$('award').textContent=`+${r.score}`;$('sink').textContent=`↓ ${r.score*10} m`;$('reveal-note').textContent=r.score?'This answer’s band is based on editorial rarity.':r.reason==='timeout'?'Time ran out without a listed answer. An empty or unlisted answer scores zero.':'This answer is empty or not listed in our local bank. That does not prove it is invalid.';$('answer-list').open=false;$('answer-bank').replaceChildren(...r.question.answers.map(a=>{const span=document.createElement('span');const name=document.createElement('span');name.textContent=a.label;const score=document.createElement('b');score.textContent=a.score;span.append(name,score);return span}));$('next').textContent=run.index===ROUNDS-1?'SURFACE & SEE RESULTS ↑':'CONTINUE DESCENT ↓';$('next').focus({preventScroll:true});}
$('answer-form').onsubmit=e=>{e.preventDefault();settle()};$('finish-round').onclick=()=>settle(true);$('examples').onclick=()=>{$('hint').hidden=!$('hint').hidden;$('examples').setAttribute('aria-expanded',String(!$('hint').hidden))};
function tick(){if(!run||run.phase!=='question')return;const seconds=remaining(run);$('timer').textContent=seconds;$('timer-bar').style.width=`${seconds/SECONDS*100}%`;if(!seconds)settle(true)}
setInterval(tick,200);document.addEventListener('visibilitychange',tick);
$('next').onclick=()=>{run=nextRound(run);if(run.phase!=='complete'){question();return}show('complete');hud();scene.set({depth:run.score*10,phase:'complete',celebrate:true});$('total-score').textContent=`${run.score} / 700`;$('total-depth').textContent=`${run.score*10} metres explored`;$('result-note').textContent=`${run.results.filter(r=>r.score>0).length} listed answers · ${mode==='daily'?'Daily '+run.date:'Practice'} · local results only`;$('dive-chart').replaceChildren(...run.results.map((r,i)=>{const bar=document.createElement('span');bar.style.height=`${r.score}%`;bar.title=`Round ${i+1}: ${r.score} points`;const label=document.createElement('small');label.textContent=r.score;bar.append(label);return bar}));$('review').replaceChildren(...run.results.map(r=>{const li=document.createElement('li');li.textContent=`${r.question.prompt} — ${r.label||r.input||'No answer'}: ${r.score} points`;return li}));
  mountRoundFeedback($('round-feedback'), {
    game: 'Rare Dive', site: 'https://noillirk.co/krillion/', mode, day: run.date, version: DATA_VERSION,
    rounds: run.results.map(result => ({ id: result.question.id, prompt: result.question.prompt, answer: result.input || result.label, points: result.score })),
  }, 'rd-icon');
  const previousBest = read(bestKey);
  const best = Number.isInteger(previousBest) && previousBest >= 0 && previousBest <= 700 ? previousBest : 0;
  save(bestKey, Math.max(best, run.score));
  showBest();$('share-note').textContent='';$('again').focus({preventScroll:true});};
$('share').setAttribute('aria-label','Share score image');$('share').title='Share score image';
$('share').onclick=()=>openResultShare({game:'Krillion',mode:'cold',points:run.results.map(r=>r.score),art:'/rare-dive/diver-v2.webp',detail:`${run.score*10} metres explored · ${run.date}`});
show('menu');
if(mode==='practice')document.querySelector('[data-mode="practice"]').click();
const announceReady=()=>{if(parent!==window)parent.postMessage({type:'RARE_DIVE_READY'},location.origin)};
window.addEventListener?.('message',event=>{if(event.source===parent&&event.origin===location.origin&&event.data?.type==='RARE_DIVE_PING')announceReady()});
announceReady();

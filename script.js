const fallbackData=[
  ["char_124_kroos","克洛丝","Kroos","SNIPER","TIER_3","RANGED",["输出"]],
  ["char_278_orchid","梓兰","Orchid","SUPPORT","TIER_3","RANGED",["减速"]],
  ["char_151_myrtle","桃金娘","Myrtle","PIONEER","TIER_4","MELEE",["费用回复","治疗"]],
  ["char_298_susuro","苏苏洛","Sussurro","MEDIC","TIER_4","RANGED",["治疗"]],
  ["char_128_plosis","白面鸮","Ptilopsis","MEDIC","TIER_5","RANGED",["治疗","支援"]],
  ["char_102_texas","德克萨斯","Texas","PIONEER","TIER_5","MELEE",["费用回复","控场"]],
  ["char_140_whitew","拉普兰德","Lappland","WARRIOR","TIER_5","MELEE",["输出","削弱"]],
  ["char_129_bluep","蓝毒","Blue Poison","SNIPER","TIER_5","RANGED",["输出"]],
  ["char_002_amiya","阿米娅","Amiya","CASTER","TIER_5","RANGED",["输出"]],
  ["char_144_red","红","Projekt Red","SPECIAL","TIER_5","MELEE",["快速复活","控场"]],
  ["char_243_waaifu","槐琥","Waai Fu","SPECIAL","TIER_5","MELEE",["快速复活","削弱"]],
  ["char_174_slbell","初雪","Pramanix","SUPPORT","TIER_5","RANGED",["削弱"]],
  ["char_103_angel","能天使","Exusiai","SNIPER","TIER_6","RANGED",["输出"]],
  ["char_340_shwaz","黑","Schwarz","SNIPER","TIER_6","RANGED",["输出"]],
  ["char_113_cqbw","W","W","SNIPER","TIER_6","RANGED",["输出","控场"]],
  ["char_391_rosmon","迷迭香","Rosmontis","SNIPER","TIER_6","RANGED",["输出"]],
  ["char_1013_chen2","假日威龙陈","Ch'en the Holungday","SNIPER","TIER_6","RANGED",["输出","群攻"]],
  ["char_112_siege","推进之王","Siege","PIONEER","TIER_6","MELEE",["费用回复","输出"]],
  ["char_222_bpipe","风笛","Bagpipe","PIONEER","TIER_6","MELEE",["费用回复","输出"]],
  ["char_420_flamtl","焰尾","Flametail","PIONEER","TIER_6","MELEE",["费用回复","生存"]],
  ["char_4087_ines","伊内丝","Ines","PIONEER","TIER_6","MELEE",["费用回复","快速复活"]],
  ["char_134_ifrit","伊芙利特","Ifrit","CASTER","TIER_6","RANGED",["群攻","削弱"]],
  ["char_180_amgoat","艾雅法拉","Eyjafjalla","CASTER","TIER_6","RANGED",["输出","削弱"]],
  ["char_4133_logos","逻各斯","Logos","CASTER","TIER_6","RANGED",["输出"]],
  ["char_2015_dusk","夕","Dusk","CASTER","TIER_6","RANGED",["群攻","输出","控场"]],
  ["char_377_gdglow","澄闪","Goldenglow","CASTER","TIER_6","RANGED",["输出"]],
  ["char_206_gnosis","灵知","Gnosis","SUPPORT","TIER_6","RANGED",["削弱"]],
  ["char_291_aglina","安洁莉娜","Angelina","SUPPORT","TIER_6","RANGED",["减速","输出","支援"]],
  ["char_358_lisa","铃兰","Suzuran","SUPPORT","TIER_6","RANGED",["减速","支援","输出"]],
  ["char_1012_skadi2","浊心斯卡蒂","Skadi the Corrupting Heart","SUPPORT","TIER_6","RANGED",["支援","生存","输出"]],
  ["char_250_phatom","傀影","Phantom","SPECIAL","TIER_6","MELEE",["快速复活","控场","输出"]],
  ["char_1029_yato2","麒麟R夜刀","Kirin R Yato","SPECIAL","TIER_6","MELEE",["快速复活","爆发"]],
  ["char_400_weedy","温蒂","Weedy","SPECIAL","TIER_6","MELEE",["位移","输出","控场"]],
  ["char_225_haak","阿","Aak","SPECIAL","TIER_6","RANGED",["支援","输出"]],
  ["char_1023_ghost2","归溟幽灵鲨","Specter the Unchained","SPECIAL","TIER_6","MELEE",["输出","快速复活"]],
  ["char_147_shining","闪灵","Shining","MEDIC","TIER_6","RANGED",["治疗","支援"]],
  ["char_179_cgbird","夜莺","Nightingale","MEDIC","TIER_6","RANGED",["治疗","支援"]],
  ["char_003_kalts","凯尔希","Kal'tsit","MEDIC","TIER_6","RANGED",["召唤","治疗"]],
  ["char_1020_reed2","焰影苇草","Reed The Flame Shadow","MEDIC","TIER_6","RANGED",["治疗","输出","削弱"]],
  ["char_136_hsguma","星熊","Hoshiguma","TANK","TIER_6","MELEE",["防护","输出"]],
  ["char_202_demkni","塞雷娅","Saria","TANK","TIER_6","MELEE",["防护","治疗","支援"]],
  ["char_2014_nian","年","Nian","TANK","TIER_6","MELEE",["防护","支援"]],
  ["char_311_mudrok","泥岩","Mudrock","TANK","TIER_6","MELEE",["生存","防护","输出"]],
  ["char_4039_horn","号角","Horn","TANK","TIER_6","MELEE",["输出","防护"]],
  ["char_264_f12yin","山","Mountain","WARRIOR","TIER_6","MELEE",["输出","生存"]],
  ["char_172_svrash","银灰","SilverAsh","WARRIOR","TIER_6","MELEE",["输出","支援"]],
  ["char_293_thorns","棘刺","Thorns","WARRIOR","TIER_6","MELEE",["输出","防护"]],
  ["char_010_chen","陈","Ch'en","WARRIOR","TIER_6","MELEE",["爆发","输出"]],
  ["char_350_surtr","史尔特尔","Surtr","WARRIOR","TIER_6","MELEE",["输出"]],
  ["char_4064_mlynar","玛恩纳","Młynar","WARRIOR","TIER_6","MELEE",["输出","爆发"]],
  ["trap_627_xb2amy","阿米娅","","TRAP","TIER_1","NONE",null]
];
const fallbackRows=parseRoster(Object.fromEntries(fallbackData.map(([id,name,en,profession,rarity,position,tagList])=>
  [id,{name,appellation:en,profession,rarity,position,tagList}])),{});
let operators=[...fallbackRows];
let moegirlLocalCache={};
let moegirlLocalCachePromise=null;
let moegirlLocalCacheGeneratedAt='';
let target=null;let answered=false;let misses=0;let difficulty='all';let guesses=[];let roundSequence=0;
const maxMisses=10;

const guessInput=document.querySelector('#guess-input');
const guessFeedback=document.querySelector('#guess-feedback');

function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,(ch)=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}

function getClues(operator){
  const clues=[];
  if(operator.profession)clues.push({text:`${operator.profession}干员`,source:'official',evidence:'游戏内职业'});
  if(operator.rarity)clues.push({text:`${operator.rarity} 星`,source:'official',evidence:'游戏内稀有度'});
  (operator.tagList||[]).filter(Boolean).forEach((tag)=>clues.push({text:tag,source:'official',evidence:'游戏内干员标签'}));
  profileTags.forEach(([key,label])=>{const value=operator[key];if(value)clues.push({text:`${label}：${value}`,source:'profile',evidence:'干员档案'});});
  (operator.personality||[]).forEach((item)=>clues.push(typeof item==='string'?{text:item,source:'personality',evidence:'档案归纳'}:item));
  (operator.moeTags||[]).forEach((text)=>clues.push({text,source:'moegirl',evidence:'萌娘百科·萌点',url:operator.moeUrl}));
  const seen=new Set();return clues.filter((clue)=>{if(seen.has(clue.text))return false;seen.add(clue.text);return true;});
}

function operatorTags(operator){
  const seen=new Set();
  return getClues(operator).filter((clue)=>{if(seen.has(clue.text))return false;seen.add(clue.text);return true;});
}

function renderOperatorTagGroups(tags,answerTexts){
  const groups=[
    {source:'official',title:'游戏内信息'},
    {source:'profile',title:'干员档案'},
    {source:'personality',title:'档案性格 · 原文归纳',empty:'暂无可靠性格标签'},
    {source:'moegirl',title:'萌娘百科 · 萌点',empty:'暂无可用萌点标签'}
  ];
  return groups.map((group)=>{
    const items=tags.filter((tag)=>tag.source===group.source);
    if(!items.length&&!group.empty)return '';
    const contents=items.length?items.map((tag)=>{
      const matchClass=answerTexts.has(tag.text)?'tag-same':'tag-different';
      const detail=[tag.evidence,tag.url].filter(Boolean).join(' · ');
      return `<span class="operator-tag ${matchClass}" aria-label="${matchClass==='tag-same'?'相同':'不同'} · ${escapeHtml(tag.text)}" title="${escapeHtml(detail)}"><svg aria-hidden="true"><use href="#${matchClass==='tag-same'?'check':'cross'}"/></svg>${escapeHtml(tag.text)}</span>`;
    }).join(''):`<span class="operator-tag tag-unknown">${escapeHtml(group.empty)}</span>`;
    return `<section class="operator-tag-group${items.some(item=>answerTexts.has(item.text))?'':' no-match'}"><h5>${escapeHtml(group.title)}</h5><div class="operator-tags">${contents}</div></section>`;
  }).join('');
}

function operatorImageUrl(kind,operator){
  if(!operator.id)return '';
  const isLocalSite=['localhost','127.0.0.1'].includes(location.hostname);
  const base=isLocalSite&&location.port==='8000'?`${location.protocol}//127.0.0.1:8001/api/operator-image`:'/api/operator-image';
  return `${base}/${kind}/${encodeURIComponent(operator.id)}`;
}
function portraitUrl(operator){return operatorImageUrl('full',operator);}
function avatarUrl(operator){return operatorImageUrl('avatar',operator);}

function eligibleOperators(){return difficulty==='six'?operators.filter((operator)=>operator.rarity===6):operators;}

const moegirlTitleOverrides={'陈':'陈晖洁','麒麟R夜刀':'夜刀','斯卡蒂':'斯卡蒂(明日方舟)'};
const curatedMoegirlTags={
  '斯卡蒂':['尾扎长发','隐藏巨乳','御姐','佣兵','披风','短靴','温柔','孤僻','赏金猎人','巨剑','呆毛','腹白','白发红瞳','大腿内侧开口裤']
};
function moegirlTitle(operator){return moegirlTitleOverrides[operator.name]||operator.name;}
async function loadMoegirlLocalCache(){
  if(!moegirlLocalCachePromise)moegirlLocalCachePromise=(async()=>{
    try{
      const response=await fetch('./moegirl_tags.json',{cache:'no-cache',signal:AbortSignal.timeout(6000)});
      if(!response.ok)throw new Error('本地萌点缓存不可用');
      const data=await response.json();
      if(data?.operators){moegirlLocalCache=data.operators;moegirlLocalCacheGeneratedAt=data.generatedAt||'';}
      try{
        const saved=JSON.parse(localStorage.getItem('ccb-moegirl-local-cache-v1')||'null');
        if(saved?.operators){
          const snapshotTime=Date.parse(moegirlLocalCacheGeneratedAt)||0;
          const savedTime=Number(saved.updatedAt)||0;
          moegirlLocalCache=savedTime>snapshotTime?{...moegirlLocalCache,...saved.operators}:{...saved.operators,...moegirlLocalCache};
        }
      }catch{}
    }catch(error){console.warn('Moegirl local cache unavailable; online lookup will be used.',error);}
  })();
  return moegirlLocalCachePromise;
}
function persistMoegirlLocalCache(){
  try{localStorage.setItem('ccb-moegirl-local-cache-v1',JSON.stringify({generatedAt:moegirlLocalCacheGeneratedAt,updatedAt:Date.now(),operators:moegirlLocalCache}));}catch(error){console.warn('Unable to persist Moegirl cache',error);}
}
function extractMoegirlTags(wikitext,html){
  let raw='';
  if(html){
    const doc=new DOMParser().parseFromString(html,'text/html');
    const row=[...doc.querySelectorAll('tr')].find((item)=>/萌点|萌属性/.test(item.cells?.[0]?.textContent||''));
    raw=row?.cells?.[1]?.innerHTML||'';
  }
  if(!raw&&wikitext){
    const field=wikitext.match(/(?:^|\n)\s*\|\s*(?:萌点|萌属性)\s*=\s*([\s\S]*?)(?=\n\s*\|\s*[^|\n]+\s*=|\n\s*}}|$)/i);
    if(field)raw=field[1];
  }
  const normalized=raw.replace(/<!--([\s\S]*?)-->/g,'').replace(/<ref\b[^>]*>[\s\S]*?<\/ref>/gi,'')
    .replace(/<br\s*\/?\s*>/gi,'、').replace(/<[^>]*>/g,' ')
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g,'$2').replace(/\[\[([^\]]+)\]\]/g,'$1').replace(/\[https?:\/\/[^\s\]]+\s+([^\]]+)\]/g,'$1')
    .replace(/\{\{\s*(?:萌点|萌属性)\s*\|/gi,'').replace(/\{\{[^{}]*\}\}/g,' ').replace(/\{\{|\}\}/g,'').replace(/'{2,}/g,'');
  return [...new Set(normalized.split(/[，,；;、/|\n\r]+/).map((tag)=>tag.replace(/[（(].*?[）)]/g,'').replace(/^\s*\d+\s*=\s*/,'').trim()).filter((tag)=>tag&&tag.length<=18&&!/^(萌点|萌属性|无|暂无|不明)$/.test(tag)))];
}
async function loadMoegirlTags(operator){
  if(operator.moeLoaded)return;
  if(operator.moePromise)return operator.moePromise;
  const title=moegirlTitle(operator);const key=`ccb-moegirl-tags-v3:${title}`;operator.moeUrl=`https://moegirl.uk/index.php?title=${encodeURIComponent(title)}`;
  operator.moePromise=(async()=>{
    try{
      await loadMoegirlLocalCache();
      const cached=moegirlLocalCache[operator.name];
      if(cached){operator.moeTags=Array.isArray(cached.tags)?cached.tags:[];operator.moeUrl=cached.url||operator.moeUrl;operator.moeLoaded=true;return;}
      const saved=JSON.parse(localStorage.getItem(key)||'null');
      if(saved&&Date.now()-saved.time<7*24*60*60*1000&&Array.isArray(saved.tags)&&saved.tags.length){operator.moeTags=saved.tags;operator.moeLoaded=true;return;}
      let parsed=null;let tags=[];let resolvedTitle=title;
      const titles=[...new Set([title,`${operator.name}(明日方舟)`,`${operator.name}(明日方舟干员)`])];
      const domains=['moegirl.uk','moegirl.icu'];
      const tryPage=async(candidate)=>{
        for(const domain of domains){
          try{
            const endpoint=new URL(`https://${domain}/api.php`);
            endpoint.search=new URLSearchParams({action:'parse',page:candidate,prop:'wikitext|text',format:'json',origin:'*'}).toString();
            const response=await fetch(endpoint,{mode:'cors',signal:AbortSignal.timeout(9000)});
            if(!response.ok)continue;
            const data=await response.json();if(!data?.parse)continue;
            const candidateTags=extractMoegirlTags(data.parse.wikitext?.['*'],data.parse.text?.['*']);
            if(candidateTags.length){parsed=data.parse;tags=candidateTags;resolvedTitle=data.parse.title||candidate;return true;}
          }catch{}
        }
        return false;
      };
      for(const candidate of titles)if(await tryPage(candidate))break;
      // Many Moegirl pages use a non-obvious canonical title. Ask MediaWiki's
      // own search index for exact-name article candidates before declaring a miss.
      if(!parsed){
        for(const domain of domains){
          try{
            const endpoint=new URL(`https://${domain}/api.php`);
            endpoint.search=new URLSearchParams({action:'query',list:'search',srsearch:`"${operator.name}" 明日方舟`,srlimit:'8',format:'json',origin:'*'}).toString();
            const response=await fetch(endpoint,{mode:'cors',signal:AbortSignal.timeout(9000)});
            if(!response.ok)continue;
            const results=(await response.json())?.query?.search||[];
            const candidates=results.map((item)=>item.title).filter((candidate)=>candidate.includes(operator.name));
            for(const candidate of candidates)if(await tryPage(candidate))break;
            if(parsed)break;
          }catch{}
        }
      }
      if(!parsed&&!curatedMoegirlTags[operator.name])throw new Error('Moegirl page or tags unavailable');
      if(!tags.length)tags=curatedMoegirlTags[operator.name]||[];
      if(parsed)operator.moeUrl=`https://moegirl.uk/index.php?title=${encodeURIComponent(resolvedTitle)}`;
      operator.moeTags=tags;operator.moeLoaded=true;
      if(tags.length)localStorage.setItem(key,JSON.stringify({tags,time:Date.now()}));
      moegirlLocalCache[operator.name]={tags,title:resolvedTitle,url:operator.moeUrl,candidates:titles,revision:parsed?.revid||null,status:tags.length?'found':'no-tagged-page'};persistMoegirlLocalCache();
    }catch{if(curatedMoegirlTags[operator.name]){operator.moeTags=curatedMoegirlTags[operator.name];operator.moeLoaded=true;}else operator.moeTags=operator.moeTags||[];}
    finally{operator.moePromise=null;}
  })();
  return operator.moePromise;
}

async function syncMoegirlUpdates(){
  await loadMoegirlLocalCache();
  if(!navigator.onLine)return;
  const metaKey='ccb-moegirl-sync-meta-v1';
  let meta={};try{meta=JSON.parse(localStorage.getItem(metaKey)||'{}')||{};}catch{}
  const now=Date.now();
  const lastChecked=Math.max(Number(meta.lastChecked)||0,Date.parse(moegirlLocalCacheGeneratedAt)||0)||now;
  if(meta.lastChecked&&now-lastChecked<12*60*60*1000)return;
  try{
    const since=new Date(lastChecked-60_000).toISOString().replace(/\.\d{3}Z$/,'Z');
    const changes=[];let continuation='';let continueToken='';
    for(let page=0;page<5;page++){
      const endpoint=new URL('https://moegirl.uk/api.php');
      endpoint.search=new URLSearchParams({action:'query',list:'recentchanges',rcnamespace:'0',rcstart:since,rcend:new Date(now).toISOString().replace(/\.\d{3}Z$/,'Z'),rcdir:'newer',rcprop:'title|timestamp|ids',rclimit:'max',format:'json',origin:'*',...(continuation?{rccontinue:continuation,continue:continueToken}:{})}).toString();
      const response=await fetch(endpoint,{mode:'cors',signal:AbortSignal.timeout(12000)});if(!response.ok)throw new Error('萌娘百科更新检查失败');
      const data=await response.json();changes.push(...(data?.query?.recentchanges||[]));
      continuation=data?.continue?.rccontinue||'';continueToken=data?.continue?.continue||'';if(!continuation)break;
    }
    const changedTitles=[...new Set(changes.map((change)=>change.title).filter((pageTitle)=>operators.some((operator)=>{
      const cached=moegirlLocalCache[operator.name];
      const candidates=cached?.candidates||[moegirlTitle(operator),`${operator.name}(明日方舟)`,`${operator.name}(明日方舟干员)`];
      return cached?.title===pageTitle||candidates.includes(pageTitle)||(operator.name.length>=3&&pageTitle.includes(operator.name));
    })))];
    for(let offset=0;offset<changedTitles.length;offset+=40){
      const batch=changedTitles.slice(offset,offset+40);const endpoint=new URL('https://moegirl.uk/api.php');
      endpoint.search=new URLSearchParams({action:'query',prop:'revisions',rvprop:'ids|timestamp|content',rvslots:'main',titles:batch.join('|'),format:'json',origin:'*'}).toString();
      const response=await fetch(endpoint,{mode:'cors',signal:AbortSignal.timeout(15000)});if(!response.ok)throw new Error('萌点更新下载失败');
      const data=await response.json();
      for(const page of Object.values(data?.query?.pages||{})){
        const revision=page?.revisions?.[0];if(!revision)continue;
        const title=page.title;const tags=extractMoegirlTags(revision.slots?.main?.['*']||'','');
        const linked=operators.filter((operator)=>{
          const cached=moegirlLocalCache[operator.name];
          const candidates=cached?.candidates||[moegirlTitle(operator),`${operator.name}(明日方舟)`,`${operator.name}(明日方舟干员)`];
          return cached?.title===title||candidates.includes(title)||(tags.length>0&&operator.name.length>=3&&title.includes(operator.name));
        });
        for(const operator of linked){
          const old=moegirlLocalCache[operator.name];if(!tags.length&&old?.title!==title)continue;
          const entry={...(old||{}),tags,title,url:`https://moegirl.uk/index.php?title=${encodeURIComponent(title)}`,revision:revision.revid,modified:revision.timestamp,status:tags.length?'found':'no-tagged-page'};
          moegirlLocalCache[operator.name]=entry;
          if(target?.name===operator.name){target.moeTags=tags;target.moeUrl=entry.url;target.moeLoaded=true;}
          guesses.filter((guess)=>guess.operator.name===operator.name).forEach((guess)=>{guess.operator.moeTags=tags;guess.operator.moeUrl=entry.url;guess.operator.moeLoaded=true;});
        }
      }
    }
    localStorage.setItem(metaKey,JSON.stringify({lastChecked:now}));
    persistMoegirlLocalCache();
    renderGuesses();
    const added=operators.filter((operator)=>!moegirlLocalCache[operator.name]);
    if(added.length){await Promise.allSettled(added.map((operator)=>loadMoegirlTags(operator)));}

  }catch(error){console.warn('Moegirl update sync failed; using local cache.',error);}
}

const professionSearchNames={
  '先锋':['先锋','先锋干员'],'近卫':['近卫','近卫干员'],'重装':['重装','重装干员'],'狙击':['狙击','狙击干员'],
  '术师':['术师','术士','法师','术师干员','术士干员'],'医疗':['医疗','医疗干员','治疗'],'辅助':['辅助','辅助干员'],'特种':['特种','特种干员']
};
const operatorResults=document.querySelector('#operator-results');
let activeResultIndex=-1;

function initMusicPlayer(){
  const isLocalSite=['localhost','127.0.0.1'].includes(location.hostname);
  const musicApiBase=isLocalSite&&location.port==='8000'?`${location.protocol}//127.0.0.1:8001/api/msr`:'/api/msr';
  const audio=document.querySelector('#bgm-audio');
  const trackSelect=document.querySelector('#music-track');
  const categorySelect=document.querySelector('#music-category');
  const searchInput=document.querySelector('#music-search');
  const playButton=document.querySelector('#music-toggle');
  const status=document.querySelector('#music-status');
  const currentLabel=document.querySelector('#music-now-playing');
  const liveLabel=document.querySelector('#music-live');
  const detailCache=new Map();
  let catalog=[];let selectedCid='';let loadedCid='';
  const storedVolume=Number(localStorage.getItem('ccb-music-volume'));
  audio.volume=Number.isFinite(storedVolume)&&storedVolume>0?Math.min(1,storedVolume):0.25;
  document.querySelector('#music-volume').value=String(audio.volume);
  const storedCategory=localStorage.getItem('ccb-music-category');
  if(['all','ost','single'].includes(storedCategory))categorySelect.value=storedCategory;

  function classifyAlbum(name=''){return /(?:\bOST\b|原声(?:带|EP)?|soundtrack)/i.test(name)?'ost':'single';}
  function renderCatalog(){
    const query=searchInput.value.trim().toLocaleLowerCase();
    const category=categorySelect.value;
    const visible=catalog.filter((song)=>{
      if(category!=='all'&&song.category!==category)return false;
      return !query||`${song.name} ${song.albumName} ${(song.artists||[]).join(' ')}`.toLocaleLowerCase().includes(query);
    });
    const options=visible.map((song)=>`<option value="${escapeHtml(song.cid)}">${escapeHtml(song.name)} · ${escapeHtml(song.albumName||'塞壬唱片')}</option>`).join('');
    trackSelect.innerHTML=options||'<option value="">没有找到曲目</option>';
    if(visible.some((song)=>song.cid===selectedCid))trackSelect.value=selectedCid;
    else if(visible.length){if(loadedCid&&loadedCid!==visible[0].cid){audio.pause();audio.removeAttribute('src');audio.load();loadedCid='';}trackSelect.value=visible[0].cid;selectedCid=visible[0].cid;updateSelectedLabel();}
    else{selectedCid='';currentLabel.textContent='选择背景音乐';}
    status.textContent=`共 ${visible.length} 首可选`;
  }
  function findSelected(){return catalog.find((song)=>song.cid===selectedCid);}
  function updateSelectedLabel(){const song=findSelected();currentLabel.textContent=song?song.name:'选择背景音乐';}
  async function fetchCatalog(){
    const cacheKey='ccb-msr-catalog-v1';
    try{const saved=JSON.parse(localStorage.getItem(cacheKey)||'null');if(Array.isArray(saved?.songs)&&Date.now()-saved.savedAt<12*60*60*1000)catalog=saved.songs;}catch{}
    if(catalog.length){renderCatalog();status.textContent=`官方曲库缓存 · ${catalog.length} 首`;}
    try{
      const [songResponse,albumResponse]=await Promise.all([
        fetch(`${musicApiBase}/songs`,{cache:'no-cache'}),
        fetch(`${musicApiBase}/albums`,{cache:'no-cache'})
      ]);
      if(!songResponse.ok||!albumResponse.ok)throw new Error('官方曲库暂时无法连接');
      const [songPayload,albumPayload]=await Promise.all([songResponse.json(),albumResponse.json()]);
      const albums=new Map((albumPayload.data||[]).map((album)=>[album.cid,album.name]));
      const songs=songPayload.data?.list||[];
      if(!songs.length)throw new Error('官方曲库没有返回歌曲');
      catalog=songs.map((song)=>({cid:String(song.cid),name:song.name||'未命名曲目',albumCid:String(song.albumCid||''),albumName:albums.get(String(song.albumCid))||'',artists:song.artists||[],category:classifyAlbum(albums.get(String(song.albumCid))||'')}));
      try{localStorage.setItem(cacheKey,JSON.stringify({savedAt:Date.now(),songs:catalog}));}catch{}
      renderCatalog();status.textContent=`塞壬唱片已连接 · ${catalog.length} 首官方曲目`;
    }catch(error){
      console.warn('Unable to load Monster Siren catalog.',error);
      if(!catalog.length){trackSelect.innerHTML='<option value="">曲库连接失败</option>';status.textContent='无法连接官方曲库，请稍后重试';liveLabel.textContent='离线';}
    }
  }
  async function playSelected(){
    const song=findSelected();
    if(!song){status.textContent='请先选择一首曲目';return;}
    try{
      if(loadedCid!==song.cid){
        status.textContent='正在读取官方音源…';
        let detail=detailCache.get(song.cid);
        if(!detail){const response=await fetch(`${musicApiBase}/song/${encodeURIComponent(song.cid)}`);if(!response.ok)throw new Error('音源信息读取失败');const payload=await response.json();detail=payload.data;if(!detail?.sourceUrl)throw new Error('该曲目没有可播放音源');detailCache.set(song.cid,detail);}
        audio.src=detail.sourceUrl;audio.load();loadedCid=song.cid;
      }
      await audio.play();
    }catch(error){console.warn('Audio playback failed.',error);status.textContent=error?.name==='NotAllowedError'?'请点击播放按钮开始音乐':'音源暂时无法播放，请换一首试试';liveLabel.textContent='待机';}
  }
  function stepTrack(direction){
    const options=[...trackSelect.options].filter((option)=>option.value);
    if(!options.length)return;
    let index=options.findIndex((option)=>option.value===selectedCid);
    index=(index+direction+options.length)%options.length;
    trackSelect.value=options[index].value;trackSelect.dispatchEvent(new Event('change'));
    playSelected();
  }
  trackSelect.addEventListener('change',()=>{
    selectedCid=trackSelect.value;
    const song=findSelected();updateSelectedLabel();
    if(loadedCid!==selectedCid){audio.pause();audio.removeAttribute('src');audio.load();loadedCid='';}
    if(song)status.textContent=`已选择：${song.name} · 点击播放`;
  });
  categorySelect.addEventListener('change',()=>{localStorage.setItem('ccb-music-category',categorySelect.value);renderCatalog();});
  searchInput.addEventListener('input',renderCatalog);
  playButton.addEventListener('click',()=>{if(audio.paused)playSelected();else audio.pause();});
  document.querySelector('#music-prev').addEventListener('click',()=>stepTrack(-1));
  document.querySelector('#music-next').addEventListener('click',()=>stepTrack(1));
  document.querySelector('#music-volume').addEventListener('input',(event)=>{audio.volume=Number(event.target.value);localStorage.setItem('ccb-music-volume',String(audio.volume));});
  audio.addEventListener('play',()=>{playButton.textContent='Ⅱ 暂停';playButton.setAttribute('aria-label','暂停背景音乐');liveLabel.textContent='播放中';status.textContent=`正在播放：${findSelected()?.name||'背景音乐'}`;document.querySelector('.music-equalizer').classList.add('playing');});
  audio.addEventListener('pause',()=>{playButton.textContent='▶ 播放';playButton.setAttribute('aria-label','播放背景音乐');if(liveLabel.textContent==='播放中')liveLabel.textContent='已暂停';document.querySelector('.music-equalizer').classList.remove('playing');});
  audio.addEventListener('ended',()=>{liveLabel.textContent='已结束';status.textContent='本曲播放完毕';});
  audio.addEventListener('error',()=>{if(audio.currentSrc){status.textContent='音源加载失败，请检查网络或换一首曲目';liveLabel.textContent='错误';}});
  const dock=document.querySelector('#music-dock');
  dock.addEventListener('toggle',()=>{if(dock.open&&!catalog.length)fetchCatalog();});
}


const $ = selector => document.querySelector(selector);
const region = $('#region'), rarity = $('#rarity'), form = $('#guess-form');
const giveUpButton = $('#give-up-button'), restart = $('#new-game-button');
const promptBox = $('#prompt');
const searchInfo=$('#search-info'), picked=$('#picked'), sameButton=$('#only-same');
const cardsRoot=$('#guess-cards'), backSearch=$('#back-search');
let selected=null;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const scrollMode=()=>reduced.matches?'instant':'smooth';
let job = '', nextRoster = null, ready = false;
const symbols = {
  先锋:'M3 5l9 6 9-6v4l-9 6-9-6zm0 8 9 6 9-6v3l-9 6-9-6zM9 3h6l-3 5z',
  近卫:'M3 2l5 2 11 13-2 2L4 8zm15 12 3-2 1 2-8 8-2-1zm1 4 4 3-2 2-3-4zM21 2l-1 6-5 5-3-3 5-6zM9 13l2 3-8 7-2-2zm-6-1 9 9-2 1-8-8z',
  重装:'M12 1 22 5v7q-1 6-10 11Q3 18 2 12V5zm0 4v14q6-4 6-8V8z',
  狙击:'M11 1h2v3a8 8 0 0 1 7 7h3v2h-3a8 8 0 0 1-7 7v3h-2v-3a8 8 0 0 1-7-7H1v-2h3a8 8 0 0 1 7-7zm1 5a6 6 0 1 0 .01 0zm0 3 3 3-3 3-3-3z',
  术师:'M12 1 22 19H2zm0 6-5 9h10zm0 4 6 10H6z',
  医疗:'M9 2h6v7h7v6h-7v7H9v-7H2V9h7z',
  辅助:'M12 1 23 12 12 23 1 12zm0 4-7 7 7 7 7-7zm0 3 4 4-4 4-4-4z',
  特种:'M3 3h12l-5 5H3zm18 0v12l-5-5V8zM3 9l5 5v2l-5 5zm6 12 5-5h7v5zm3-13 4 4-4 4-4-4z'
};
const icon = name => `<svg class="job-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${symbols[name]||''}"/></svg>`;
$('#jobs').innerHTML=Object.keys(symbols).map(name=>`<button type="button" data-job="${name}" aria-pressed="false">${icon(name)}${name}</button>`).join('');
for(let n=6;n>0;n--)rarity.add(new Option(n+' 星',n));
$('.ticks').innerHTML='<i></i>'.repeat(maxMisses);
const guessed = name => guesses.some(entry=>entry.operator.name===name);
const fold = text => (text||'').trim().toLowerCase().normalize('NFKD').replace(/[\s’'·.\-\u0300-\u036f]/g,'');
function closeResults(){
  searchInfo.hidden=true;
  operatorResults.hidden=true;
  operatorResults.replaceChildren();
  activeResultIndex=-1;
  guessInput.setAttribute('aria-expanded','false');
  guessInput.removeAttribute('aria-activedescendant');
}
function updateFilters(){
  for(const button of $('#jobs').children)button.setAttribute('aria-pressed',String(button.dataset.job===job));
  for(const field of [region,rarity])field.parentNode.classList.toggle('selected',!!field.value);
  $('#clear-input').hidden=!guessInput.value;
  $('#reset-search').hidden=!(region.value||job||rarity.value||guessInput.value);
  picked.hidden=!selected;
  picked.textContent=selected?selected.profession+' · '+selected.rarity+' 星':'';
  $('.field').classList.toggle('picked',!!selected);
}
function clearSearch(keepFilters=false){
  selected=null;
  guessInput.value='';
  if(!keepFilters)region.value=rarity.value=job='';
  updateFilters();
  closeResults();
}
function matches(){
  const q=fold(guessInput.value);
  const profession=Object.keys(professionSearchNames).find(key=>professionSearchNames[key].includes(q));
  const stars=q.match(/^([一二三四五六1-6])(?:星|★)(?:干员)?$/);
  const rank=stars&&(Number(stars[1])||'一二三四五六'.indexOf(stars[1])+1);
  return eligibleOperators().flatMap(op=>{
    if((job&&op.profession!==job)||(region.value&&op.nation!==region.value)||(rarity.value&&op.rarity!==Number(rarity.value)))return [];
    const names=[op.name,op.en].filter(Boolean).map(fold);
    let score=!q||names.includes(q)?0:names.some(n=>n.startsWith(q))?1:
      names.some(n=>n.includes(q))?2:op.profession===profession||op.rarity===rank||fold(op.nation).includes(q)?3:-1;
    if(score<0){
      const tags=[...(op.tagList||[]),op.position,op.race,op.gender,...(op.personality||[]).map(t=>t.text||t),
        ...(op.moeTags||moegirlLocalCache[op.name]?.tags||[])];
      if(tags.some(t=>t&&fold(t).includes(q)))score=4;
    }
    return score<0?[]:[{op,score}];
  }).sort((a,b)=>a.score-b.score||b.op.rarity-a.op.rarity||a.op.name.localeCompare(b.op.name,'zh-CN')).map(row=>row.op);
}
function renderResults(browse=false){
  closeResults();
  updateFilters();
  if(!ready||answered||(!browse&&$('#reset-search').hidden))return;
  const byRegion=['地区','地区干员','出身地'].includes(guessInput.value.trim());
  const rows=byRegion?[]:matches();
  const remaining=rows.filter(op=>!guessed(op.name));
  $('#search-count').textContent=byRegion?'选择地区':!rows.length?'未找到干员，请换个条件':`匹配 ${rows.length} 位 · 未猜 ${remaining.length} 位`;
  searchInfo.hidden=false;
  $('#close-search').hidden=false;
  operatorResults.innerHTML=byRegion?
    [...region.options].slice(1).map((option,i)=>`<button type="button" role="option" aria-selected="false" id="option-${i}" data-region="${escapeHtml(option.value)}">${escapeHtml(option.value)}</button>`).join('')||'<div class="result-title">当前档案暂无地区信息</div>':
    [...remaining,...rows.filter(op=>guessed(op.name))].map((op,i)=>`<button type="button" role="option" aria-selected="false" id="option-${i}" data-name="${escapeHtml(op.name)}" ${guessed(op.name)?'disabled':''}>
      ${icon(op.profession)}<span><b>${escapeHtml(op.name)}</b><small>${escapeHtml(op.profession)}${op.nation?' · '+escapeHtml(op.nation):''}</small></span>
      <strong>${guessed(op.name)?'已猜过':op.rarity+' ★'}</strong></button>`).join('');
  operatorResults.hidden=!operatorResults.childElementCount;
  operatorResults.scrollTop=0;
  guessInput.setAttribute('aria-expanded',String(!operatorResults.hidden));
  if(searchInfo.getBoundingClientRect().bottom>innerHeight-125&&form.getBoundingClientRect().top>24)
    form.scrollIntoView({block:'start',behavior:scrollMode()});
}
function selectResult(option){
  if(!option||option.disabled)return;
  if(option.dataset.region){
    region.value=option.dataset.region;
    guessInput.value='';
    renderResults();
    guessInput.focus({preventScroll:true});
    return;
  }
  selected=operators.find(op=>op.name===option.dataset.name);
  closeResults();
  guessInput.value=option.dataset.name;
  updateFilters();
  $('.submit').focus({preventScroll:true});
  if($('.submit').getBoundingClientRect().top<0)form.scrollIntoView({block:'start',behavior:scrollMode()});
}
function resetSearch(){clearSearch();guessInput.focus();}
function editSearch(){
  selected=null;
  if(guessFeedback.classList.contains('wrong'))guessFeedback.textContent='';
  renderResults();
}
$('#reset-search').onclick=resetSearch;
$('#close-search').onclick=()=>{closeResults();guessInput.focus({preventScroll:true});};
$('#clear-input').onclick=()=>{guessInput.value='';editSearch();guessInput.focus();};
function filterChanged(){
  if(selected)guessInput.value='';
  editSearch();
}
$('#jobs').onclick=event=>{
  const button=event.target.closest('button');
  if(!button)return;
  job=job===button.dataset.job?'':button.dataset.job;
  filterChanged();
};
region.onchange=rarity.onchange=filterChanged;
guessInput.oninput=editSearch;
guessInput.onclick=()=>{if(operatorResults.hidden)renderResults(true);};
operatorResults.onclick=event=>{
  selectResult(event.target.closest('[role=option]'));
};
guessInput.onkeydown=event=>{
  if(event.isComposing||event.keyCode===229)return;
  if(operatorResults.hidden&&['ArrowDown','ArrowUp'].includes(event.key))renderResults(true);
  const options=[...operatorResults.querySelectorAll('[role=option]:enabled')];
  if(event.key==='Enter'&&activeResultIndex>=0){
    event.preventDefault();
    selectResult(options[activeResultIndex]);
    return;
  }
  if(!options.length||!['ArrowDown','ArrowUp'].includes(event.key))return;
  event.preventDefault();
  options[activeResultIndex]?.setAttribute('aria-selected','false');
  activeResultIndex=event.key==='ArrowDown'?(activeResultIndex+1)%options.length:
    activeResultIndex<=0?options.length-1:activeResultIndex-1;
  const item=options[activeResultIndex];
  item.setAttribute('aria-selected','true');
  guessInput.setAttribute('aria-activedescendant',item.id);
  item.scrollIntoView({block:'nearest'});
};
document.addEventListener('keydown',event=>{
  if(document.querySelector('dialog[open]')||event.isComposing)return;
  if(event.key==='Escape'){closeResults();$('#music-dock').open=false;}
  if(event.key==='/'&&!event.ctrlKey&&!event.metaKey&&!event.altKey&&!event.target.closest('input,select')){
    event.preventDefault();
    guessInput.focus();
  }
});
document.addEventListener('click',event=>{
  const path=event.composedPath();
  if(!path.includes(form)&&!path.includes(backSearch))closeResults();
  if(!event.target.closest('#music-dock'))$('#music-dock').open=false;
});

function addCard(op,number,answer){
  const card=document.createElement('article');
  card.className='operator-card'+(answer?' answer':'');
  const name=escapeHtml(op.name);
  const title=answer?'本轮答案':'猜测 '+String(number).padStart(2,'0');
  card.innerHTML=`<button type="button" class="card-heading" aria-expanded="true" aria-controls="comparison-${number}">
    <b>${title}</b><strong>${name}</strong><span>${icon(op.profession)}${escapeHtml(op.profession)} · ${op.rarity} 星</span>
    <em></em><svg class="chevron"><use href="#down"/></svg>
    </button>
    <div id="comparison-${number}" class="comparison">
      <div class="portrait"><span>${escapeHtml(op.name.slice(0,1))}</span><img loading="lazy" src="${escapeHtml(portraitUrl(op))}" data-alt="${escapeHtml(avatarUrl(op))}" alt="${name}"></div>
      <div class="card-body"></div>
    </div>`;
  const toggle=card.querySelector('button');
  toggle.onclick=()=>setExpanded(card,toggle.getAttribute('aria-expanded')!=='true');
  cardsRoot.prepend(card);
  return card;
}
function setExpanded(card,open){
  card.querySelector('.card-heading').setAttribute('aria-expanded',String(open));
  card.querySelector('.comparison').hidden=!open;
}
sameButton.onclick=()=>{
  const active=cardsRoot.classList.toggle('only-same');
  sameButton.setAttribute('aria-pressed',String(active));
  sameButton.textContent=active?'显示全部':'只看相同';
};
backSearch.onclick=()=>{
  guessInput.focus({preventScroll:true});
  if(job||region.value||rarity.value)renderResults();
  $('.console').scrollIntoView({behavior:scrollMode(),block:'start'});
};
$('#guess-cards').addEventListener('error',event=>{
  const image=event.target;
  if(image.tagName!=='IMG')return;
  if(image.dataset.alt){
    image.src=image.dataset.alt;
    delete image.dataset.alt;
  }else image.remove();
},true);
$('#guess-cards').addEventListener('load',event=>{
  if(event.target.tagName==='IMG')event.target.previousElementSibling.hidden=true;
},true);
function renderGuesses(){
  $('#empty').hidden=answered||!!guesses.length;
  sameButton.hidden=!guesses.length;
  backSearch.hidden=answered||!guesses.length;
  const entries=guesses.map(({operator})=>operator);
  if(answered&&!guessed(target.name))entries.push(target);
  const answers=new Set(operatorTags(target).map(tag=>tag.text));
  entries.forEach((operator,index)=>{
    const answer=answered&&operator.name===target.name;
    let card=$('#comparison-'+(index+1))?.parentElement;
    if(!card){
      if(cardsRoot.firstElementChild)setExpanded(cardsRoot.firstElementChild,false);
      card=addCard(operator,index+1,answer);
    }
    const tags=operatorTags(operator);
    const count=tags.filter(t=>answers.has(t.text)).length;
    card.querySelector('em').textContent=answer?'已揭晓':count+' 项相同';
    const body=card.querySelector('.card-body');
    const html=renderOperatorTagGroups(tags,answers)+(count?'':'<p class="no-shared">暂无相同标签</p>');
    if(body.innerHTML!==html)body.innerHTML=html;
  });
}
function updateStats(){
  $('#left').textContent=maxMisses-misses;
  $('.ticks').classList.toggle('low',misses>=7);
  document.querySelectorAll('.ticks i').forEach((el,i)=>el.classList.toggle('used',i>=maxMisses-misses));
  $('#data-status').textContent='档案库 · '+eligibleOperators().length+' 位干员　/　未猜 '+(eligibleOperators().length-guesses.length)+' 位';
  for(const item of form.querySelectorAll('input,select,button:not([role=option])'))item.disabled=!ready||answered;
  rarity.disabled=answered||!ready||difficulty==='six';
  rarity.options[0].textContent=difficulty==='six'?'6 星':'星级';
  giveUpButton.disabled=!ready||answered;
  restart.disabled=!ready;
  restart.querySelector('span').textContent=answered?'再来一局':'重新开始';
}
function beginRound(mode=difficulty){
  if(nextRoster){operators=nextRoster;nextRoster=null;}
  difficulty=mode;
  for(const button of document.querySelectorAll('[data-difficulty]'))button.setAttribute('aria-pressed',String(button.dataset.difficulty===difficulty));
  const pool=eligibleOperators();
  region.length=1;
  const regions=[...new Set(pool.map(op=>op.nation).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'zh-CN'));
  regions.forEach(name=>region.add(new Option(name,name)));
  clearSearch();
  guesses=[];misses=0;answered=false;ready=true;
  cardsRoot.replaceChildren();
  cardsRoot.classList.remove('only-same');
  sameButton.setAttribute('aria-pressed','false');
  sameButton.textContent='只看相同';
  const round=++roundSequence;
  target=pool[Math.floor(Math.random()*pool.length)];
  guessFeedback.textContent='';
  renderGuesses();
  updateStats();
  loadMoegirlTags(target).then(()=>{if(round===roundSequence&&(guesses.length||answered))renderGuesses();});
}
function feedback(text,kind='wrong'){
  guessFeedback.className=kind;
  guessFeedback.textContent=text;
}
function finish(reason){
  answered=true;
  clearSearch();
  feedback(reason+' · 本轮答案是 '+target.name+'，共猜测 '+guesses.length+' 次',reason==='回答正确'?'correct':'ended');
  updateStats();
  renderGuesses();
  restart.focus({preventScroll:true});
  guessFeedback.scrollIntoView({block:'start',behavior:scrollMode()});
}
form.onsubmit=event=>{
  event.preventDefault();
  if(!ready||answered)return;
  const q=fold(guessInput.value);
  const rows=matches();
  const op=selected||rows.find(row=>fold(row.name)===q||(q&&fold(row.en)===q))||(rows.length===1?rows[0]:null);
  if(!op){
    feedback(rows.length?'请先选择一位干员':'未找到干员，请调整检索条件');
    guessInput.focus();
    renderResults(true);
    return;
  }
  if(guessed(op.name)){feedback('这位干员已经猜过了，本次不扣机会。');clearSearch(true);guessInput.focus();return;}
  guesses.push({operator:op});
  const round=roundSequence;
  loadMoegirlTags(op).then(()=>{if(round===roundSequence)renderGuesses();});
  if(op.name===target.name)finish('回答正确');
  else if(++misses>=maxMisses)finish('机会已用完');
  else{
    clearSearch(true);
    feedback(op.name+' 不是本轮答案，还剩 '+(maxMisses-misses)+' 次机会。');
    renderGuesses();updateStats();
    if(guessFeedback.getBoundingClientRect().top>innerHeight-310||guessFeedback.getBoundingClientRect().top<0)
      guessFeedback.scrollIntoView({block:'start',behavior:scrollMode()});
  }
};
function dialog(title,message,action,onAccept){
  closeResults();
  $('#prompt h2').textContent=title;
  $('#message').innerHTML=message;
  $('#prompt [value=cancel]').hidden=!onAccept;
  $('#prompt [value=ok]').textContent=action;
  promptBox.returnValue='';
  promptBox.onclose=()=>{if(promptBox.returnValue==='ok')onAccept?.();};
  promptBox.showModal();
}
$('#rules').onclick=()=>dialog('作战说明',`
  <p>选择全部或六星干员。每局随机抽取一位，最多允许猜错 10 次。</p>
  <p>输入代号或标签，也可以组合职业、地区和星级筛选。点击搜索框能浏览全部候选。选中干员后再提交。</p>
  <p>绿色对勾表示标签相同，红色叉号表示标签不同。点名片标题可以展开旧记录，点「只看相同」可隐藏不同标签。</p>
  <p>猜对、放弃或用完机会都会公布答案。切换挑战范围会重新开始。</p>
  <p>快捷键　/ 聚焦搜索　↑ ↓ 选择　回车确认　Esc 收起</p>`,'明白了');
giveUpButton.onclick=()=>dialog('放弃本轮猜测？','将公布答案并结束本轮，保留本轮比对记录。','公布答案',()=>finish('已放弃'));
function changeRound(mode){
  if(!ready)return;
  const start=()=>{beginRound(mode);if($('.console').getBoundingClientRect().top<0)$('.console').scrollIntoView();};
  if(guesses.length&&!answered)dialog(mode===difficulty?'重新开始？':'切换挑战范围？','本轮猜测记录将清空，系统会重新抽取干员。','开始新一局',start);
  else start();
}
restart.onclick=()=>changeRound(difficulty);
document.querySelectorAll('[data-difficulty]').forEach(button=>button.onclick=()=>{
  if(button.dataset.difficulty!==difficulty)changeRound(button.dataset.difficulty);
});

const rosterKey='ccb-roster-v2';
async function getData(url){
  const response=await fetch(url,{signal:AbortSignal.timeout(15000)});
  if(!response.ok)throw new Error('HTTP '+response.status);
  return response.json();
}
async function refreshRoster(){
  const mirrors=[
    'https://cdn.jsdelivr.net/gh/ArknightsAssets/ArknightsGamedata@master/cn/gamedata/excel/',
    'https://raw.githubusercontent.com/ArknightsAssets/ArknightsGamedata/master/cn/gamedata/excel/',
    'https://raw.githubusercontent.com/Kengxxiao/ArknightsGameData/master/zh_CN/gamedata/excel/'
  ];
  for(const root of mirrors){
    try{
      const [table,book]=await Promise.all([getData(root+'character_table.json'),getData(root+'handbook_info_table.json')]);
      const rows=parseRoster(table,book);
      if(rows.length<operators.length||!rows.some(op=>op.nation))continue;
      nextRoster=rows;
      try{localStorage.setItem(rosterKey,JSON.stringify({rows,time:Date.now()}));}catch{}
      return;
    }catch{}
  }
}
async function boot(){
  loadMoegirlLocalCache();
  let cached;
  try{cached=JSON.parse(localStorage.getItem(rosterKey));}catch{}
  if(Array.isArray(cached?.rows)&&cached.rows.length>=432)operators=cached.rows;
  else {
    try{operators=await getData('./roster.json');}catch{
      try{operators=parseRoster(...await Promise.all(['./character_table.json','./handbook_info_table.json'].map(getData)));}catch{}
    }
  }
  beginRound();
  syncMoegirlUpdates();
  if(navigator.onLine&&(!cached?.time||Date.now()-cached.time>43200000))refreshRoster();
}
boot();
initMusicPlayer();

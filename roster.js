// Personality clues are a separate, explicitly curated layer. Each entry points to the PRTS
// operator archive used for the summary; no personality clue is synthesized from job/rarity.
const personalityNotes = {
  '风笛':{tags:['开朗','热情','直率'],evidence:'PRTS 干员档案与语音记录',url:'https://prts.wiki/w/风笛'},
  '德克萨斯':{tags:['寡言','冷静','克制'],evidence:'PRTS 干员档案与语音记录',url:'https://prts.wiki/w/德克萨斯'},
  '桃金娘':{tags:['活泼','乐观','直率'],evidence:'PRTS 干员档案与语音记录',url:'https://prts.wiki/w/桃金娘'},
  '银灰':{tags:['自信','果断','谋略'],evidence:'PRTS 干员档案与语音记录',url:'https://prts.wiki/w/银灰'},
  '陈':{tags:['严厉','恪尽职守','坚毅'],evidence:'PRTS 干员档案·资料二、未获得时档案',url:'https://prts.wiki/w/陈晖洁'},
  '棘刺':{tags:['冷静','理性','专注'],evidence:'PRTS 干员档案与语音记录',url:'https://prts.wiki/w/棘刺'},
  '玛恩纳':{tags:['克制','认真','责任感'],evidence:'PRTS 干员档案与语音记录',url:'https://prts.wiki/w/玛恩纳'},
  '星熊':{tags:['豪爽','可靠','沉稳'],evidence:'PRTS 干员档案与语音记录',url:'https://prts.wiki/w/星熊'},
  '能天使':{tags:['开朗','乐观','健谈'],evidence:'PRTS 干员档案与语音记录',url:'https://prts.wiki/w/能天使'},
  'W':{tags:['狡黠','警惕','不羁'],evidence:'PRTS 干员档案与语音记录',url:'https://prts.wiki/w/W'},
  '蓝毒':{tags:['温和','谨慎','体贴'],evidence:'PRTS 干员档案与语音记录',url:'https://prts.wiki/w/蓝毒'},
  '艾雅法拉':{tags:['温和','专注','勤勉'],evidence:'PRTS 干员档案与语音记录',url:'https://prts.wiki/w/艾雅法拉'},
  '伊芙利特':{tags:['直率','冲动','好奇'],evidence:'PRTS 干员档案与语音记录',url:'https://prts.wiki/w/伊芙利特'},
  '阿米娅':{tags:['温柔','坚定','责任感'],evidence:'PRTS 干员档案与语音记录',url:'https://prts.wiki/w/阿米娅'},
  '凯尔希':{tags:['冷静','严谨','寡言'],evidence:'PRTS 干员档案与语音记录',url:'https://prts.wiki/w/凯尔希'},
  '白面鸮':{tags:['理性','认真','直接'],evidence:'PRTS 干员档案与语音记录',url:'https://prts.wiki/w/白面鸮'},
  '安洁莉娜':{tags:['温柔','乐观','坚韧'],evidence:'PRTS 干员档案与语音记录',url:'https://prts.wiki/w/安洁莉娜'},
  '铃兰':{tags:['温和','坚强','体贴'],evidence:'PRTS 干员档案与语音记录',url:'https://prts.wiki/w/铃兰'},
  '浊心斯卡蒂':{tags:['沉静','疏离','克制'],evidence:'PRTS 干员档案与语音记录',url:'https://prts.wiki/w/浊心斯卡蒂'},
  '傀影':{tags:['孤僻','敏感','克制'],evidence:'PRTS 干员档案与语音记录',url:'https://prts.wiki/w/傀影'},
  '阿':{tags:['活泼','自信','顽皮'],evidence:'PRTS 干员档案与语音记录',url:'https://prts.wiki/w/阿'},
  '推进之王':{tags:['沉稳','寡言','重视责任'],evidence:'PRTS 干员档案与语音记录',url:'https://prts.wiki/w/推进之王'},
  '梓兰':{tags:['常识丰富','有责任心','照顾他人'],evidence:'档案资料：常识水平顶尖；队长更像是他们的保姆',url:'https://prts.wiki/w/梓兰'},
  '远山':{tags:['容易紧张','好胜','狡黠'],evidence:'档案资料：玩牌时容易紧张且求胜心极强；被抓现行前绝不承认出千',url:'https://prts.wiki/w/远山'},
  '卡达':{tags:['谨慎','对大型菲林有戒心'],evidence:'档案资料：拍摄前会做好万全准备，绝不贸然前往；会躲避体型强大的菲林',url:'https://prts.wiki/w/卡达'},
  '红云':{tags:['坚韧','复仇心强'],evidence:'档案资料：失去手臂后快速恢复并适应义肢；持续追查仇敌',url:'https://prts.wiki/w/红云'},
  '安比尔':{tags:['低调'],evidence:'档案资料：为人低调，工作完成基本不出岔子',url:'https://prts.wiki/w/安比尔'},
  '刻刀':{tags:['平和','偶尔迷糊','有原则'],evidence:'档案资料：日常表现淡然平和、偶尔迷糊；为自己定下不可违背的行为规则',url:'https://prts.wiki/w/刻刀'},
  '宴':{tags:['豁达','爱玩'],evidence:'档案资料：对矿石病看得开，仍如患病前那样生活；爱吃、爱玩、喜欢追逐时尚',url:'https://prts.wiki/w/宴'},
  '暗索':{tags:['轻佻','笑脸迎人','与人保持距离'],evidence:'档案资料：轻佻的小贼；对谁都笑脸相迎，却让人感到距离感',url:'https://prts.wiki/w/暗索'},
  '嘉维尔':{tags:['直爽','尽职','乐于助人'],evidence:'档案资料：为人直爽、十分尽职；选择以救死扶伤为己任',url:'https://prts.wiki/w/嘉维尔'},
  '地灵':{tags:['专注','敬业','重视规划'],evidence:'档案资料：研究岩石时全神贯注；重视作息规划并坚持准时下班',url:'https://prts.wiki/w/地灵'},
  '齐尔查克':{tags:['严肃','重视专业界限'],evidence:'档案资料：工作中非常严肃，不喜欢别人介入他的专业领域',url:'https://prts.wiki/w/齐尔查克'},
  '鞭刃':{tags:['有威严','不难相处'],evidence:'档案资料：初见时显得盛气凌人；克服第一印象后并不难相处',url:'https://prts.wiki/w/鞭刃'},
  '星极':{tags:['乐于助人','善于开导'],evidence:'档案资料：会开导对未来抱有疑惑的莱茵生命同事',url:'https://prts.wiki/w/星极'},
  '赤冬':{tags:['作风老派','忠诚'],evidence:'档案资料：生活习惯相当老派；只信任并愿意追随一位长辈',url:'https://prts.wiki/w/赤冬'},
  '梅尔':{tags:['富有创造力','勤奋','珍视伙伴'],evidence:'档案资料：脑中总有各种点子，字典里没有“无所事事”；会精心制作铭牌并妥善处理咪波残骸',url:'https://prts.wiki/w/梅尔'},
  '华法琳':{tags:['有忍耐力','要求严格','行事随性'],evidence:'档案资料：治疗时要求病人听从指令；能克制对血液的喜好，不惊吓病人；想到点子就会立刻实践',url:'https://prts.wiki/w/华法琳'},
  '明椒':{tags:['直爽','做事利落'],evidence:'档案资料：性格直爽，说话做事明快利落',url:'https://prts.wiki/w/明椒'},
  '临光':{tags:['品行高尚','重视同伴','乐于助人'],evidence:'档案资料：以援助感染者为己任；将自己视为队友的盾与避难所',url:'https://prts.wiki/w/临光'},
  '初雪':{tags:['能忍耐','渴望卸下重担'],evidence:'档案资料：承担大量圣女事务；独处时会卸下重担，回归织物、茶与阅读',url:'https://prts.wiki/w/初雪'},
  '水灯心':{tags:['快乐','朴素','乐于分享'],evidence:'档案资料：给人的第一印象是快乐、简单而匆忙；愿意将自己的心火分享给他人',url:'https://prts.wiki/w/水灯心'},
  '霍尔海雅':{tags:['善于隐藏情绪','独立行动','善于观察'],evidence:'档案资料：独立任务几乎全数申请；以玩味表情观察干员名单，了解他人顾虑',url:'https://prts.wiki/w/霍尔海雅'},
  '弑君者':{tags:['嘴硬','逞强','重视羁绊'],evidence:'档案资料：嘴上说得凶，实际想从凯尔希处得到答案；档案评价她有时会逞能',url:'https://prts.wiki/w/弑君者'},
  '斥罪':{tags:['严肃','善于理解','善于协作'],evidence:'档案资料：被描述为严肃的法官；能理解罗德岛业务目的，并与同事默契协作',url:'https://prts.wiki/w/斥罪'},
  '斩业星熊':{tags:['严肃','幽默','正直'],evidence:'档案资料：对时弊发表明确意见；会打趣朋友，也会用和善态度制止无理行为',url:'https://prts.wiki/w/斩业星熊'},
  '史尔特尔':{tags:['随性','不执着于结果'],evidence:'档案资料：自由生活，不在意记忆能否全部寻回；对她而言过程可能比结果重要',url:'https://prts.wiki/w/史尔特尔'},
  '赫拉格':{tags:['深谋远虑','谨慎','守口如瓶'],evidence:'档案资料：被评价为高瞻远瞩；在找到决定性证据前不透露更多，始终守护诊所秘密',url:'https://prts.wiki/w/赫拉格'},
  '波登可':{tags:['有冲劲','热爱植物','向往外界'],evidence:'档案资料：凭着一股冲劲学习新领域；从小喜爱植物，并一直向往外面的世界',url:'https://prts.wiki/w/波登可'},
  '车尔尼':{tags:['专注','向往远方'],evidence:'档案资料：对宴会没有兴趣，注意力大多放在乐谱上；加入罗德岛后渴望探索更广阔的大地',url:'https://prts.wiki/w/车尔尼'},
};


const classCodes={PIONEER:'先锋',WARRIOR:'近卫',TANK:'重装',SNIPER:'狙击',CASTER:'术师',MEDIC:'医疗',SUPPORT:'辅助',SPECIAL:'特种'};
function normalizeRarity(value){if(Number.isInteger(value))return value+1;const match=String(value??'').match(/(?:TIER_)?(\d+)/);return match?Number(match[1]):0;}

const personalityLexicon=[
  '冷静','理性','寡言','谨慎','温和','温柔','坚强','坚定','开朗','活泼','乐观','热情','直率','严厉','严谨','认真','自信','果断','孤僻','沉默','害羞','腼腆','天真','善良','豪爽','沉稳','自律','冷淡','敏感','顽皮','好奇','积极','倔强','执着','坚毅','可靠','狡黠','不羁','慷慨','勤勉','热心','羞涩','坦率','沉着',
  '消极','嗜睡','内向','踏实','老实','安静','听话','麻烦制造者','诚恳','心思单纯','单纯','容易被骗','大大咧咧','偷盗癖','不苟言笑','难以捉摸','捉摸不透','不信任','独自行动','难以沟通','不着调','容易脸红','呆板','温顺','面冷心热','有礼貌','莽撞','叛逆','盲目自大','暴躁','洁癖','率直','不拘小节','嬉皮笑脸','性格恶劣','无法无天','单细胞生物','自由自在','无忧无虑','偏执','节约精神','耐心','固执','亲和力','真诚','怕生','傲慢','好胜','神出鬼没','胆小','严肃','自嘲','性格非常好','盛气凌人','说话不客气'
];
const profileTags=[
  ['position','部署位置'],['gender','性别'],['race','种族'],['nation','出身地'],['birthday','生日']
];
function derivePersonalityTags(archiveText,name){
  const source=`${archiveText||''}`;
  const url=`https://prts.wiki/w/${encodeURIComponent(name)}`;
  return personalityLexicon.flatMap((tag)=>{
    let offset=source.indexOf(tag);
    while(offset!==-1){
      const before=source.slice(Math.max(0,offset-7),offset);
      if(!/(不|未|非|无|难以|并非|并不)$/.test(before)){
        const start=Math.max(source.lastIndexOf('。',offset),source.lastIndexOf('！',offset),source.lastIndexOf('？',offset),source.lastIndexOf('\n',offset))+1;
        const ends=['。','！','？','\n'].map((mark)=>{const at=source.indexOf(mark,offset);return at<0?source.length:at;});
        const excerpt=source.slice(start,Math.min(...ends)).trim().slice(0,100);
        return [{text:tag,source:'personality',evidence:excerpt?`档案原文：${excerpt}`:'档案原文关键词',url}];
      }
      offset=source.indexOf(tag,offset+tag.length);
    }
    return [];
  });
}

function parseRoster(source,handbook){
    const handbookRows=handbook.handbookDict||handbook;
    const handbookById=new Map(Object.entries(handbookRows).filter(([,item])=>item?.charID).map(([,item])=>[item.charID,item]));
    function archiveText(charId){
      const file=handbookById.get(charId);const ignored=['Basic Info','Physical Exam','Clinical Analysis','基础档案','综合体检测试','临床诊断分析'];
      return (file?.storyTextAudio||[]).filter((section)=>!ignored.includes(section.storyTitle)).flatMap((section)=>section.stories||[]).map((story)=>story.storyText||'').join('\n');
    }
    function archiveFact(charId,key){
      const file=handbookById.get(charId);const text=file?.storyTextAudio?.[0]?.stories?.[0]?.storyText||'';
      const labels={gender:'性别',race:'种族',nation:'出身地',birthday:'生日'};const found=text.match(new RegExp(`(?:\\[${labels[key]}\\]|【${labels[key]}】)\\s*([^\\n\\r]+)`));
      const value=found?.[1]?.trim()||'';return value==='未公开'||value==='不详'||value==='未知'?'':value;
    }
    const online=Object.entries(source).filter(([,item])=>item?.name&&classCodes[item.profession]&&normalizeRarity(item.rarity)>0&&!item.isNotObtainable&&!item.name.startsWith('预')).map(([charId,item])=>{
      const fromArchive=derivePersonalityTags(archiveText(charId),item.name);
      const curated=(personalityNotes[item.name]?.tags||[]).map((text)=>({text,source:'personality',evidence:personalityNotes[item.name].evidence,url:personalityNotes[item.name].url}));
      const traits=new Map([...fromArchive,...curated].map((clue)=>[clue.text,clue]));
      return {id:charId,en:item.appellation||'',name:item.name,profession:classCodes[item.profession],rarity:normalizeRarity(item.rarity),position:item.position==='MELEE'?'近战位':item.position==='RANGED'?'远程位':'',tagList:Array.isArray(item.tagList)?item.tagList:[],gender:archiveFact(charId,'gender'),race:archiveFact(charId,'race'),nation:archiveFact(charId,'nation'),birthday:archiveFact(charId,'birthday'),personality:[...traits.values()]};
    });
    const unique=new Map(online.map((operator)=>[operator.name,operator]));
    return [...unique.values()];
}

// Run "node roster.js" to rebuild the compact first-load roster.
if(typeof module!=='undefined' && require.main===module){
  const rows=parseRoster(require('./character_table.json'), require('./handbook_info_table.json'));
  require('node:fs').writeFileSync(__dirname+'/roster.json',JSON.stringify(rows));
}

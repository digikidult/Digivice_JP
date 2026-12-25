const partnerStageStats=[[3,1],[5,2],[6,4],[7,4]];
const partnerStatOverrides={'哈克獸':[4,2,5,3],'迪路獸':[5,2,6,3],'巫師獸':[5,2,6,3],'緬因貓獸':[5,3,6,4],'刃王哈克獸':[5,3],'傑斯獸':[7,5],'奧米加獸':[8,6],'奧米加獸・慈悲形態':[8,7],'亞古獸・勇氣之絆':[8,8],'加布獸・友情之絆':[8,8]};
function partnerStats(name,stage=0){if(['喪屍暴龍獸','黑戰鬥暴龍獸','黑獸人加魯魯獸','黑鋼鐵加魯魯獸'].includes(name))return '';const v=partnerStatOverrides[name]||partnerStageStats[stage];return '<span class="partner-stats">HP '+v[0]+' ／ AP '+v[1]+'</span>'+(v[2]!=null?'<small class="duplicate-stats">HELP WAVE 同種戰後：HP '+v[2]+' ／ AP '+v[3]+'</small>':stage===0?'<small class="duplicate-stats">HELP WAVE 同種戰後：HP 4 ／ AP 2</small>':'');}
function partnerStatsOverview(){return '<details class="partner-stat-overview"><summary>夥伴能力一覽</summary><p>HP＝生命值，AP＝攻擊力。下列「同種戰後」指 HELP WAVE 同種數碼暴龍戰鬥獲勝後；未列出的形態不推算加成。</p><div class="table-wrap"><table><thead><tr><th>階段／角色</th><th>初始 HP／AP</th><th>同種戰後 HP／AP</th></tr></thead><tbody>'+[['一般成長期','3／1','4／2'],['哈克獸','4／2','5／3'],['一般成熟期','5／2','—'],['迪路獸、巫師獸','5／2','6／3'],['緬因貓獸','5／3','6／4'],['刃王哈克獸','5／3','—'],['一般完全體','6／4','—'],['一般究極體','7／4','—'],['傑斯獸','7／5','—'],['奧米加獸','8／6','—'],['奧米加獸・慈悲形態','8／7','—'],['亞古獸・勇氣之絆／加布獸・友情之絆','8／8','—']].map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div></details>';}
const partners=[
['亞古獸','Agumon','アグモン','勇氣','暴龍獸|機械暴龍獸|戰鬥暴龍獸','奧米加獸、慈悲形態、勇氣之絆；黑暗路線：喪屍暴龍獸、黑戰鬥暴龍獸'],
['加布獸','Gabumon','ガブモン','友情','加魯魯獸|獸人加魯魯獸|鋼鐵加魯魯獸','奧米加獸、慈悲形態、友情之絆；黑暗路線：黑獸人加魯魯獸、黑鋼鐵加魯魯獸'],
['比丘獸','Piyomon','ピヨモン','愛情','巴多拉獸|伽樓達獸|聖鷹獸',''],
['甲蟲獸','Tentomon','テントモン','知識','比多獸|超比多獸|究極比多獸',''],
['哥瑪獸','Gomamon','ゴマモン','誠實','海獅獸|祖頓獸|維京毛人獸',''],
['巴魯獸','Palmon','パルモン','純真','仙人掌獸|花仙獸|薔薇獸',''],
['巴達獸','Patamon','パタモン','希望','天使獸|神聖天使獸|究極天使獸',''],
['迪路獸','Tailmon','テイルモン','光明','天女獸|聖龍獸','以成熟期形態加入；不能套用成長期夥伴的全部勝場門檻。'],
['巫師獸','Wizarmon','ウィザーモン','特殊夥伴','','沒有後續進化。'],
['緬因貓獸','Meicoomon','メイクーモン','特殊夥伴','','沒有後續進化；緬破貓獸、拉貴爾獸 等作敵人登場。'],
['哈克獸','Huckmon','ハックモン','特殊夥伴','刃王哈克獸|救星哈克獸|傑斯獸','完成所有地圖後，透過電波搜尋／HELP WAVE 有機會加入；求救事件不保證遇到指定夥伴。']
];
// [名稱, 英文, HP, ATK]；null 為尚未實測，不由網上資料補填。
const maps=[
  [
    "1–1",
    "大冒險前篇",
    3000,
    [
      [
        "貝殼獸",
        "Shellmon",
        4,
        1
      ],
      [
        "基剎獸",
        "Gizamon",
        2,
        1
      ],
      [
        "古尼獸",
        "Kunemon"
      ]
    ],
    [
      "古加獸",
      "Kuwagamon",
      4,
      2
    ]
  ],
  [
    "1–2",
    "大冒險前篇",
    3000,
    [
      [
        "獅子獸",
        "Leomon",
        4,
        1
      ],
      [
        "人馬獸",
        "Centalmon",
        4,
        1
      ],
      [
        "奧加獸",
        "Ogremon",
        4,
        2
      ]
    ],
    [
      "惡魔獸",
      "Devimon",
      5,
      2
    ]
  ],
  [
    "1–3",
    "大冒險前篇",
    4000,
    [
      [
        "加之獸",
        "Gazimon",
        2,
        1
      ],
      [
        "巨鯨獸",
        "Whamon",
        5,
        2
      ],
      [
        "猛鬼獸",
        "Bakemon",
        3,
        1
      ]
    ],
    [
      "巨雞獸",
      "Cockatrimon",
      4,
      1
    ]
  ],
  [
    "1–4",
    "大冒險前篇",
    4000,
    [
      [
        "分子獸",
        "Nanomon",
        5,
        2
      ],
      [
        "巨龍獸",
        "Tyranomon",
        4,
        2
      ],
      [
        "古加獸",
        "Kuwagamon",
        4,
        2
      ]
    ],
    [
      "悟空獸",
      "Etemon",
      5,
      3
    ]
  ],
  [
    "2–1",
    "東京篇",
    5000,
    [
      [
        "怪蛙獸",
        "Gekomon",
        4,
        1
      ],
      [
        "小惡魔獸",
        "PicoDevimon",
        3,
        1
      ],
      [
        "怪蛙皇",
        "TonosamaGekomon",
        5,
        2
      ]
    ],
    [
      "長毛象獸",
      "Mammon",
      5,
      3
    ]
  ],
  [
    "2–2",
    "東京篇",
    5000,
    [
      [
        "爛泥獸",
        "Raremon",
        4,
        2
      ],
      [
        "黑暗巨龍獸",
        "DarkTyranomon",
        4,
        2
      ],
      [
        "死神火焰獸",
        "DeathMeramon",
        5,
        2
      ]
    ],
    [
      "吸血魔獸",
      "Vamdemon",
      6,
      4
    ]
  ],
  [
    "2–3",
    "東京篇",
    6000,
    [
      [
        "小惡魔獸",
        "PicoDevimon",
        3,
        1
      ],
      [
        "猛鬼獸",
        "Bakemon",
        3,
        1
      ],
      [
        "吸血魔獸",
        "Vamdemon",
        6,
        4
      ]
    ],
    [
      "究極吸血魔獸",
      "VenomVamdemon",
      7,
      4
    ]
  ],
  [
    "3–1",
    "大冒險後篇",
    6000,
    [
      [
        "亞路加獸",
        "Anomalocarimon",
        5,
        2
      ],
      [
        "奇蛙獸",
        "Hangyomon",
        5,
        2
      ],
      [
        "貝殼獸",
        "Shellmon",
        4,
        1
      ]
    ],
    [
      "鋼鐵海龍獸",
      "MetalSeadramon",
      7,
      4
    ]
  ],
  [
    "3–2",
    "大冒險後篇",
    7000,
    [
      [
        "加之獸",
        "Gazimon",
        2,
        1
      ],
      [
        "垃圾桶獸",
        "Gerbemon",
        5,
        3
      ],
      [
        "奇鳥獸",
        "Kiwimon",
        5,
        2
      ]
    ],
    [
      "鸚鵡獸",
      "Parrotmon",
      5,
      3
    ]
  ],
  [
    "3–3",
    "大冒險後篇",
    7000,
    [
      [
        "垃圾桶獸",
        "Gerbemon",
        5,
        3
      ],
      [
        "祖利獸",
        "Jyureiymon",
        5,
        2
      ],
      [
        "鋼鐵悟空獸",
        "MetalEtemon",
        6,
        3
      ]
    ],
    [
      "木偶獸",
      "Pinochimon",
      7,
      4
    ]
  ],
  [
    "3–4",
    "大冒險後篇",
    8000,
    [
      [
        "機械飛龍獸",
        "Megadramon",
        5,
        4
      ],
      [
        "坦克獸",
        "Tankmon",
        4,
        3
      ],
      [
        "機械裝甲獸",
        "Mechanorimon",
        5,
        2
      ]
    ],
    [
      "機械邪龍獸",
      "Mugendramon",
      7,
      4
    ]
  ],
  [
    "3–5",
    "大冒險後篇",
    8000,
    [
      [
        "女惡魔獸",
        "LadyDevimon",
        5,
        3
      ],
      [
        "極惡熊仔獸",
        "WaruMonzaemon",
        5,
        3
      ],
      [
        "邪魔獸",
        "Evilmon",
        4,
        2
      ]
    ],
    [
      "小丑皇",
      "Piemon",
      7,
      4
    ]
  ],
  [
    "3–6",
    "大冒險後篇",
    9000,
    [
      [
        "鋼鐵海龍獸",
        "MetalSeadramon",
        7,
        4
      ],
      [
        "小丑皇",
        "Piemon",
        7,
        4
      ],
      [
        "機械邪龍獸",
        "Mugendramon",
        7,
        4
      ]
    ],
    [
      "亞保加利獸",
      "Apocalymon",
      8,
      5
    ]
  ],
  [
    "4–1",
    "我們的戰爭遊戲篇",
    9000,
    [
      [
        "哈哈獸",
        "Keramon",
        4,
        3
      ],
      [
        "地獄使者獸",
        "Infermon",
        6,
        4
      ]
    ],
    [
      "超惡魔獸",
      "Diablomon",
      8,
      6
    ]
  ],
  [
    "5–1",
    "Tri篇",
    5000,
    [
      [
        "古加獸",
        "Kuwagamon",
        4,
        2
      ],
      [
        "帝皇龍甲獸・戰士形態",
        "Imperialdramon: Fighter Mode",
        8,
        6
      ],
      [
        "阿爾法獸",
        "Alphamon",
        8,
        6
      ]
    ],
    [
      "緬破獸：兇惡型態",
      "Meicrackmon: Vicious Mode",
      7,
      6
    ]
  ],
  [
    "5–2",
    "Tri篇",
    5000,
    [
      [
        "拉貴爾獸",
        "Raguelmon",
        8,
        6
      ],
      [
        "神聖天女獸・墮落形態",
        "Ofanimon: Falldown Mode",
        8,
        6
      ],
      [
        "傑斯獸",
        "JESmon",
        7,
        5
      ]
    ],
    [
      "秩序獸",
      "Ordinemon",
      8,
      6
    ]
  ],
  [
    "6–1",
    "絆篇",
    5000,
    [
      [
        "鸚鵡獸",
        "Parrotmon",
        5,
        3
      ],
      [
        "艾奧斯獸・成熟期",
        "Eosmon (Adult)",
        5,
        3
      ],
      [
        "艾奧斯獸・完全體",
        "Eosmon (Perfect)",
        7,
        4
      ]
    ],
    [
      "艾奧斯獸・究極體",
      "Eosmon (Ultimate)",
      8,
      6
    ]
  ]
];
const faqItems=[["點解有時搖唔到機？","<p>日版黑白電波暴龍機設有夜間兒童保護機制。機內時間 <b>21:00–08:59</b> 期間不能搖機計步；如需繼續遊玩，可以調整機內時間。</p>"],["點改時間？","<p>進入時間畫面，同時按<b>右鍵（R）＋A</b>，即可校時。</p>"],["點關聲？","<p>在主畫面同時按 <b>A＋B</b>，開啟聲音設定。</p>"],["1999 版、15th、Complete、Revival 有咩分別？","<ul><li><b>1999 原版：</b>沒有存檔，一般夥伴進化至完全體；初代第二版另有迪路獸的聖龍獸例外。</li><li><b>15th 初版：</b>加入存檔、究極進化；特殊夥伴為 V 龍獸、巫師獸及哈克獸。</li><li><b>15th 2017 版：</b>加入時空進化劇情及黑暗進化；特殊夥伴改為巫師獸、茲巴獸及緬因貓獸。</li><li><b>Complete：</b>以 15th 2017 版為基礎，加入Tri及《最後進化 絆》劇情和新進化；特殊夥伴為巫師獸、哈克獸及緬因貓獸。</li><li><b>Revival：</b>以 Complete 內容改為英語介面，對戰操作另有分別，見下一題。</li></ul><p><a class=\"faq-link\" href=\"#versions\">查看詳細版本比較</a></p>"],["點解部分 Ver.Revival 被笑稱 Ver.Reversal（倒轉波）？","<p>初期有部分批次出現問題，玩家以「倒轉波」戲稱其對戰操作。實際示範可觀看 DigiKidult 的影片：</p><p><a class=\"faq-link\" href=\"https://www.facebook.com/share/v/1JwfEa24Sp/?mibextid=wwXIfr\" target=\"_blank\" rel=\"noopener noreferrer\">觀看 Revival 對戰示範（Facebook）</a></p>"],["點解打完小丑皇無新地圖？","<p>需要先解鎖<b>戰鬥暴龍獸</b>及<b>鋼鐵加魯魯獸</b>，才會開放下一張地圖內容。</p>"],["點解除黑暗進化？","<p>再輸 <b>2 場</b>戰鬥，即可回復正常路線。</p>"],["特殊進化點解鎖？","<ul><li><b>奧米加獸：</b>亞古獸及加布獸各自達到最高進化勝場門檻（各 55 勝）。</li><li><b>奧米加獸・慈悲形態：</b>在 Map 5–2，以奧米加獸分別擊敗拉貴爾獸及神聖天女獸・墮落形態。</li><li><b>勇氣之絆：</b>在《最後進化 絆》地圖中，以亞古獸進化的奧米加獸擊敗艾奧斯獸・完全體。</li><li><b>友情之絆：</b>在同一劇情地圖中，以加布獸進化的奧米加獸擊敗艾奧斯獸・完全體。</li></ul><p>絆的解鎖目標是完全體艾奧斯獸，並非究極體頭目。</p>"],["特殊夥伴點樣入手？","<ul><li><b>巫師獸：</b>東京篇（吸血魔獸篇）透過電波 Search／HELP WAVE，有機會解鎖。</li><li><b>緬因貓獸：</b>Tri地圖透過電波搜尋／HELP WAVE 有機會加入。</li><li><b>哈克獸：</b>完成所有地圖後，透過電波搜尋／HELP WAVE 有機會加入。</li></ul><p>求救事件不保證每次遇到指定夥伴。</p>"]];
faqItems.push(["完成最後一個區域後有咩改變？","<p>關卡剩餘步數改為 C，仍可返回各區遇敵及搜尋 HELP WAVE；哈克獸加入隨機招募名單。</p><p>按 B 會多顯示未救援夥伴數，位置介乎關卡步數 C 與累積總步數之間。救齊夥伴後，此數字亦變成 C。</p><p>重設後讀取存檔並設定時間，會回到最終地圖的最後一區。</p><p><a class=\"faq-link\" href=\"#rules\">查看通關後變化及哈克獸玩家回報</a></p>"]);
function renderFaq(){const items=faqItems.filter(match);return `<div class="faq-list">${items.map(([q,a])=>`<details class="faq-item"><summary>${q}</summary><div class="faq-answer">${a}</div></details>`).join('')||'<div class="empty">沒有符合的問題。</div>'}</div>`;}

function renderStart(){return '<div class="starter-flow">'+[
['認識按鍵','右上 A 確認，右下 B 返回；左側 L／R 選擇項目。在時間畫面按 R＋A 校時，主畫面按 A＋B 設定聲音。','成功確認：能打開選單、返回主畫面並查看機內時間。','rules','查看基本操作'],
['選擇夥伴','先選喜歡的初始夥伴。想更換時，進入能力選單按 A，選擇夥伴，再按 B 返回。','成功確認：主畫面顯示你選擇的夥伴。','partners','認識夥伴'],
['開始計步','帶著機器步行，觀察關卡剩餘步數。每累積 100 步回復 1 DP，DP 由全隊共用。機內時間 21:00–08:59 不計步。','成功確認：剩餘路程減少。若沒有變化，先檢查時間及夥伴是否受傷。','maps/1–1','前往第一關'],
['完成首次戰鬥','遇敵按 A 進入戰鬥，選擇攻擊；READY! 出現時快速連按 A。遇敵時按 B 或太久沒有回應會判負。','成功確認：戰鬥結束後可查看勝場；受傷先用醫療箱治療。','rules','查看戰鬥操作'],
['學習進化','勝場達標後才能使用下一階段，戰鬥時還要有足夠 DP。先以成熟期 10 勝為目標；迪路獸等不同起始階段夥伴請看機內 WIN。','成功確認：戰鬥選單中可以選擇已解鎖的進化。','evolution','查看進化解鎖']
].map(([title,text,result,url,label],i)=>'<article class="panel starter-step"><span class="starter-number">'+(i+1)+'</span><div><h3>'+title+'</h3><p>'+text+'</p><p class="starter-result">'+result+'</p><a class="button" href="#'+url+'">'+label+'</a></div></article>').join('')+'</div><p class="notice">已經開始冒險？<a href="#maps">查看所有關卡</a>，或到 <a href="#faq">常見問題</a> 找答案。</p>';}
const pageInfo={start:['第一次遊玩','新手入門','五個步驟，開始你的第一段冒險。'],faq:['常見問題','常見問題','操作、版本差異與特殊解鎖，快速找到答案。'],partners:['夥伴資料庫','夥伴圖鑑','11 位夥伴，各有一段屬於自己的冒險。'],maps:['冒險地圖','關卡攻略','以 Map－區域編號查閱；步數、敵人數值及頭目分開顯示。'],evolution:['進化資料','進化解鎖','從一般進化到慈悲形態與絆，逐項規劃你的路線。'],rules:['冒險筆記','玩法筆記','選單、DP、勝場、道具、電波搜尋及遭遇戰操作。'],versions:['版本對照','版本比較','相似的外形，不同的冒險內容。'],sources:['資料來源與實測','資料與實測','保留資料出處，也保留仍待確認的地方。']};
let state={page:'partners',q:'',filter:'all',map:'all',measured:false};
let saved={};try{saved=JSON.parse(localStorage.getItem('digivice-complete-progress-v1')||'{}')||{};}catch{}if(typeof saved!=='object'||Array.isArray(saved))saved={};
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function persist(){try{localStorage.setItem('digivice-complete-progress-v1',JSON.stringify(saved));}catch{toast('瀏覽器未能儲存進度；目前勾選只在本次開啟有效。');}}
function toast(s){$('#toast').textContent=s;$('#toast').style.display='block';clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>$('#toast').style.display='none',3500);}
function match(x){return JSON.stringify(x).toLowerCase().includes(state.q.toLowerCase());}
function sourceLink(url,label){return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;}
function check(key,label){return `<label class="check"><input type="checkbox" data-save="${key}" ${saved[key]?'checked':''}>${label}</label>`;}
function progress(keys,label){const n=keys.filter(k=>saved[k]).length;return `<div class="progress-panel"><div class="progress-top"><b>${label}</b><span>${n} / ${keys.length} 完成</span></div><progress value="${n}" max="${keys.length}" aria-label="${label}"></progress></div>`;}
function renderPartners(){const filter=[['all','全部夥伴',11],['start','初始可選',7],['help','救援限定',4],['done','已收集',partners.filter((_,i)=>saved['p'+i]).length]];const list=partners.map((p,i)=>({p,i})).filter(({p,i})=>match(p)&&(state.filter==='all'||state.filter==='start'&&i<7||state.filter==='help'&&i>=7||state.filter==='done'&&saved['p'+i]));return partnerStatsOverview()+progress(partners.map((_,i)=>'p'+i),'你的夥伴收集')+`<div class="catalog"><aside><div class="filters">${filter.map(([k,t,n])=>`<button class="filter ${state.filter===k?'active':''}" data-filter="${k}">${t}<small>${n}</small></button>`).join('')}</div><p class="aside-note">夥伴的「已收集」是手動紀錄，不會連接實體電波暴龍機。點開卡片查看進化路線。</p></aside><div><div class="toolbar"><span>顯示 ${list.length} 位夥伴</span><span>VER.COMPLETE</span></div><div class="grid">${list.map(({p,i})=>`<article class="card"><button class="card-main" data-partner="${i}"><div class="card-top"><span class="number">NO. ${String(i+1).padStart(2,'0')}</span><span class="tag">${p[3]}</span></div><div class="name-line">${sprite(p[0])}<div><h3>${p[0]}</h3>${partnerStats(p[0])}<span class="en">${p[1]}</span></div></div><div class="card-bottom">${i<7?'初始可選／HELP WAVE':i===10?'全地圖通關後／HELP WAVE':i===9?'Tri地圖／HELP WAVE':'HELP WAVE 救援'} · ${p[4]?'查看進化':'無後續進化'}</div></button>${check('p'+i,'已收集此夥伴')}</article>`).join('')||'<div class="empty">沒有符合條件的夥伴，請修改搜尋或分類。</div>'}</div></div></div>`;}
function enemyRow(e,boss){const observed=e[2]!=null;return `<tr><td><div class="enemy-identity">${enemySprite(e)}<div><b>${e[0]}</b>${boss?'<span class="boss">頭目</span>':''}<div class="en">${esc(e[1])}</div></div></div></td><td>${e[2]??'—'}</td><td>${e[3]??(observed?'待確認':'—')}</td></tr>`;}
function renderMaps(){const list=maps.filter(m=>match(m)&&(state.map==='all'||m[0].startsWith(state.map+'–'))&&(!state.measured||m[3].some(e=>e[2]!=null)||m[4][2]!=null));return progress(maps.map(m=>'m'+m[0]),'你的關卡進度')+`<div class="pills">${['全部','大冒險前篇','東京篇','大冒險後篇','我們的戰爭遊戲篇','Tri篇','絆篇'].map((t,i)=>`<button class="pill ${state.map===(i?String(i):'all')?'active':''}" data-map="${i||'all'}">${i?'Map '+i+' · ':''}${t}</button>`).join('')}</div><div class="toolbar"><span>顯示 ${list.length} 個區域</span><label><input type="checkbox" id="measured" ${state.measured?'checked':''}> 只看有實測數值的關卡</label></div><div class="notice">生命值＝HP，攻擊力＝ATK。— 表示尚未記錄。</div><div class="map-list">${list.map(m=>`<article class="map-card"><div class="map-head"><h3>Map ${m[0]}<small>${m[1]}</small></h3><div class="map-steps">${m[2]?m[2].toLocaleString():'待確認'}<small>${m[2]?'步 · 你的實測':'步數'}</small></div></div><div class="map-body">${m[0]==='3–6'?'<div class="notice map-opening"><strong>開放條件：</strong>已解鎖戰鬥暴龍獸及鋼鐵加魯魯獸。</div>':''}<div class="table-wrap"><table><thead><tr><th scope="col">敵人</th><th scope="col">生命值</th><th scope="col">攻擊力</th></tr></thead><tbody>${m[3].map(e=>enemyRow(e,false)).join('')}${enemyRow(m[4],true)}</tbody></table></div>${m[0]==='5–2'?'<p class="map-note">解鎖提示：以奧米加獸分別擊敗拉貴爾獸及神聖天女獸・墮落形態，解鎖慈悲形態。</p>':m[0]==='6–1'?'<p class="map-note">解鎖提示：兩位夥伴各自以奧米加獸擊敗完全體艾奧斯獸，分別解鎖勇氣／友情之絆。目標不是究極體頭目。</p>':''}${m[0]==='1–2'?'<p class="map-note">奧加獸生命值 4、攻擊力 2，已實測確認。</p>':''}</div>${check('m'+m[0],'已通過 Map '+m[0])}</article>`).join('')||'<div class="empty">沒有符合條件的關卡。</div>'}</div>`;}
const unlocks=[['omega','奧米加獸','亞古獸與加布獸各累積 55 勝；先跳躍進化成戰鬥暴龍獸或鋼鐵加魯魯獸，再進化。'],['mercy','奧米加獸・慈悲形態','Map 5–2：以奧米加獸分別擊敗拉貴爾獸及神聖天女獸・墮落形態。'],['courage','亞古獸・勇氣之絆','Map 6–1：用亞古獸一方進化的奧米加獸，擊敗完全體 Eosmon。'],['friendship','加布獸・友情之絆','Map 6–1：用加布獸一方進化的奧米加獸，另一次擊敗完全體 Eosmon。']];

const specialMeta={omega:['合體進化','亞古獸／加布獸',null],mercy:['慈悲形態','亞古獸／加布獸','5–2'],courage:['絆進化','亞古獸','6–1'],friendship:['絆進化','加布獸','6–1']};
function specialCards(partner=null){const list=unlocks.filter(u=>(!partner||specialMeta[u[0]][1].includes(partner))&&match(u));return '<div class="special-evolution-grid">'+list.map(([key,name,condition])=>{const [group,who,map]=specialMeta[key];return '<article class="card special-evolution-card"><div class="panel"><span class="eyebrow">'+group+'</span><div class="special-evolution-top">'+sprite(name)+'<div><h3>'+name+'</h3>'+partnerStats(name,3)+'</div></div><p><b>適用夥伴：</b>'+who+'</p><h4>解鎖條件</h4><p>'+condition.replaceAll('完全體 Eosmon','艾奧斯獸・完全體')+'</p>'+(map?'<a class="button" href="#maps/'+map+'">查看 Map '+map+'</a>':'<a class="button" href="#evolution">查看進化解鎖</a>')+'</div>'+check('u'+key,'已解鎖')+'</article>';}).join('')+'</div>';}
function darkEvolution(partner=null){const names=partner==='亞古獸'?['喪屍暴龍獸','黑戰鬥暴龍獸']:partner==='加布獸'?['黑獸人加魯魯獸','黑鋼鐵加魯魯獸']:['喪屍暴龍獸','黑戰鬥暴龍獸','黑獸人加魯魯獸','黑鋼鐵加魯魯獸'];return '<section class="panel dark-evolution"><h3>黑暗進化</h3><div class="dark-sprites">'+names.map(n=>'<div>'+sprite(n)+'<b>'+n+'</b></div>').join('')+'</div><p>適用夥伴：'+(partner||'亞古獸／加布獸')+'。已能進化至完全體或以上時，因戰敗或逃跑失敗受傷兩次，可切換黑暗路線；再戰敗兩次回復正常路線。</p><p>黑暗進化期間，無法進化為奧米加獸及其他特殊進化形態。</p></section>';}
function renderEvolution(){return `<div class="win-grid">${[['成熟期','10'],['完全體','25'],['究極體','40'],['奧米加獸','各 55']].map(([t,n])=>`<div class="win">累積勝場 · ${t}<b>${n}</b></div>`).join('')}</div><p class="notice">一般門檻適用於成長期起步的進化夥伴。勝場按夥伴分開計算；奧米加獸需要亞古獸、加布獸兩邊都達標。迪路獸等不同起始階段的夥伴要另看機內 WIN 表。</p>${specialCards()}${darkEvolution()}`;}
const rules=[['基本按鍵','A＝右上確認；B＝右下返回；左側 L／R 選擇項目。主畫面按 L 看時間，時鐘畫面 R＋A 校時。主畫面 A＋B 開啟聲音設定。'],['DP 與進化','每 100 步回復 1 DP，全隊共用。一般進化每次 3 DP，跳躍進化至究極體 7 DP。進化先要解鎖，戰鬥時亦要有足夠 DP。'],['READY! 連按','選攻擊或進化後，READY! 時快速連按 A。普通戰鬥最多 3 回合，頭目戰最多 5 回合；普通戰鬥結算 HP 相同亦算勝。'],['究極體分支','要用究極體，從進化分支直接選究極體。成熟期再進化至完全體後，該場不能再由完全體升至究極體。'],['HELP WAVE','收到訊號後，在三格天線及 CATCH! 顯示時按 A／L／R 回應，再贏得救援戰。約三分鐘後訊號消失，之後仍可再遇；也有敵人的假求救。'],['受傷先治療','遇敵畫面按 B 或沒有回應會判負。受傷一般扣 2 DP，並增加 500 步路程；先選治療指令才可繼續行走。'],['睡眠與計步','機內時間 21:00–08:59 睡眠。按 B 可暫時喚醒約 15 分鐘，但仍不計步、不回 DP。螢幕正常省電熄滅時仍可計步。'],['電池與存檔','使用 CR2032 電池。更換電池或重啟後選 LOAD／YES 讀取紀錄；不要誤選刪除資料的初始化。'],['戰利品','肉：回復 2 DP。蛋白質：下一場 HP＋1。P－藥物：下一場須取得攻擊權才可一擊擊倒普通敵人，對頭目無效。'],['通關之後','可返回已通過地區，繼續遇敵、收集夥伴及補解鎖。哈克獸完成所有地圖後，透過電波搜尋／HELP WAVE 有機會加入；不保證第一次求救就出現。']];
const basicFunctionGroups=[["選單與基本功能",[["能力與更換夥伴","","<p>在能力選單按 A 進入夥伴選擇，切換到想使用的數碼暴龍，再按 B 回到主畫面。能力頁可查看 DP、WIN、HP 及 AP。</p>"],["DP：全隊共用","","<p>進化等操作需要 DP；數值由所有夥伴共用。</p><table><thead><tr><th>變化條件</th><th>DP</th></tr></thead><tbody><tr><td>累積 100 步</td><td>＋1</td></tr><tr><td>進化至成熟期／完全體</td><td>－3</td></tr><tr><td>跳躍進化至究極體</td><td>－7</td></tr><tr><td>戰敗</td><td>－2</td></tr></tbody></table>"],["WIN：分階段累積勝場","","<p>勝場按夥伴分開計算，解鎖下一階段後再累積該階段所需勝場。</p>"],["HP 與 AP","","<p>HP 是生命值，AP／ATTACK 是攻擊力。能力頁可切換已開放的進化形態，查看各階段數值。</p>"],["地圖與剩餘步數","","<p>地圖頁顯示目前地區。一般約每 400–600 步遇敵；戰敗會令該區剩餘路程增加 500 步。</p>"],["醫療箱","","<p>夥伴戰敗受傷後，選擇醫療箱治療，再繼續冒險。</p>"],["連線對戰","","<p>15th 的連線對戰使用目前選定的夥伴及其可用進化；先成功攻擊 4 次的一方勝出。這與地圖遭遇戰的 3／5 回合規則不同。</p><p>原文列出的對應機種：初代數碼暴龍對打機、Pendulum、電波暴龍機、D-3、電波暴龍機 15th、D-3 15th、D-Ark 15th、數碼暴龍對打機 20th、Pendulum 20th 及 Complete。此清單屬原文的 15th 連線整理。</p>"]]],["遭遇戰獲得道具",[["肉 · ニク","item-meat.png","<p>取得後回復 <b>2 DP</b>。</p>"],["蛋白質 · プロテイン","item-protein.png","<p><b>下一場戰鬥</b>的 HP 增加 1。</p>"],["P－藥物 · Ｐ－ドラッグ","item-p-drug.png","<p>下一場對普通敵人成功攻擊時，可一擊擊倒對方；<b>頭目戰無效</b>。仍須先取得攻擊權，未能攻擊一樣可能戰敗。</p>"]]],["電波搜尋事件",[["觸發與截取時限","","<p>總步數每累積 <b>3,000 步</b>觸發一次；遭遇頭目時不會發生。截取訊號的操作時限為 <b>3 分鐘</b>。</p><div class=\"signal-grid\"><figure><img src=\"images/signal-weak.png\" alt=\"弱電波訊號圖示\" loading=\"lazy\"><figcaption>弱</figcaption></figure><figure><img src=\"images/signal-medium.png\" alt=\"中電波訊號圖示\" loading=\"lazy\"><figcaption>中</figcaption></figure><figure><img src=\"images/signal-strong.png\" alt=\"強電波訊號圖示\" loading=\"lazy\"><figcaption>強</figcaption></figure></div><p>等待訊號增強，三格天線及 CATCH! 出現時按 A／L／R 回應。</p>"],["搜尋結果：夥伴求救","","<p>出現 HELP! 後進入救援戰；獲勝即可讓求救的夥伴加入。</p>"],["搜尋結果：同種數碼暴龍","","<p>遇到與目前夥伴相同的數碼暴龍，其 HP、AP 各比夥伴高 1。打贏後，該夥伴的 HP、AP 亦各提升 1。</p>"],["搜尋結果：陷阱","","<p>進入普通遭遇戰流程，不會招募新夥伴。</p>"]]],["遭遇戰操作流程",[["開始與每回合選擇","","<ol><li>遇敵後按 A 確認，再按 A 進入選單。</li><li>選擇攻擊、進化、更換夥伴或逃走。</li><li>攻擊／進化／換夥伴後，在 READY! 畫面快速連按 A。</li><li>任何一方攻擊完成後，回到選單，可重新決定下一步。</li></ol><p>遇敵時按 B 或太久沒有回應會直接判負，夥伴受傷。</p>"],["逃走與勝負","","<p>逃走成功可減少路程；失敗會增加路程並令夥伴受傷。普通戰鬥最多 3 回合，頭目戰最多 5 回合；HP 歸零即分勝負。普通戰鬥滿 3 回合後按剩餘 HP 比較，我方 HP 相同亦算勝。</p>"]]]];
basicFunctionGroups.push(["通關後變化",[["關卡步數顯示 C","","<p>完成最後一個區域後，原本的關卡剩餘步數改為顯示 <b>C</b>。仍可進入任何地圖的任何區域，遇到該區敵人及 HELP WAVE。</p>"],["哈克獸加入招募名單","","<p>完成最後一個區域後，哈克獸加入 HELP WAVE 招募名單。出現與否屬隨機。</p><p>你提供的資料指出，已確認的玩家回報均在通關後第一個 HELP WAVE 遇到哈克獸；這是回報紀錄，不代表必定觸發。</p>"],["B 鍵查看未救援夥伴","","<p>通關後按 <b>B</b>，會多顯示尚未透過 HELP WAVE 救援的夥伴數目。</p><p>切換次序為：關卡步數（C）、未救援夥伴數、累積總步數。累積總步數不變；救齊全部夥伴後，未救援夥伴數亦改為 <b>C</b>。</p>"],["重設後讀取存檔的位置","","<p>通關後重設機器並選擇讀取存檔，設定時間後會回到最後一張地圖的最後一個區域，不受重設前所在位置影響。</p>"]]]);
function renderRules(){const sections=basicFunctionGroups.map(([title,items])=>[title,match(title)?items:items.filter(match)]).filter(([,items])=>items.length);const quick=rules.filter(([t])=>!["通關之後","戰利品","HELP WAVE","DP 與進化","READY! 連按","受傷先治療"].includes(t)).filter(match);return `<div class="basic-guide">${sections.map(([title,items])=>`<section class="guide-section ${title==='電波搜尋事件'?'signal-section':''}"><h3>${title}</h3><div class="rule-grid">${items.map(([t,img,body])=>`<article class="panel guide-panel">${img?`<img class="guide-image" src="images/${img}" alt="${esc(t)}畫面" loading="lazy">`:""}<h4>${t}</h4><div class="guide-copy">${body}</div></article>`).join('')}</div></section>`).join('')}${quick.length?`<section class="guide-section"><h3>其他操作備忘</h3><div class="rule-grid">${quick.map(([t,p])=>`<article class="panel"><h4>${t}</h4><p>${p}</p></article>`).join('')}</div></section>`:""}${!sections.length&&!quick.length?'<div class="empty">沒有符合的筆記。</div>':""}<p class="guide-source">基本功能及圖片參考：${sourceLink("https://home.gamer.com.tw/artwork.php?sn=3249341","影子・電波暴龍機基本功能介紹")}。按本站機種及香港用語重新整理；15th 專屬資料另行標明。</p></div>`;}


const versionColumns=[['Ver.1','初代日版'],['Ver.2','初代日版第二版'],['Ver.Portable','PSP 遊戲版'],['Ver.15th','十五週年初版'],['Ver.15th（2017）','兩款究極體配色'],['Ver.Complete / Revival','完全波・復興波']];
const versionGroups=['外觀','基本系統','夥伴收錄','進化及演出','冒險及連動','電源'];
const versionRows=[
['外觀','機身配色','橙／藍','粉紅／綠','五款配色','橙／藍／動畫原色','戰鬥暴龍獸色／鋼鐵加魯魯獸色','動畫原色'],
['外觀','外殼質感','透明','透明','遊戲內造型，非實體外殼','半透明霧面','半透明霧面，帶閃粉','不透明實色'],
['外觀','機身文字顏色','無上色','無上色','依遊戲內造型','無上色','金色／銀色，依配色','深藍色'],
['基本系統','冒險存檔與讀取','無','無','有','有','有','有'],
['基本系統','夥伴數目〔1〕','8','10','9','11','11','11'],
['基本系統','DP 是否共用','否','否','共同累積','是','是','是'],
['基本系統','基本形態能力可提升','否','否','是','是','是','是'],
['基本系統','生命值上限','8','10','8','8','8','8'],
['基本系統','道具是否共用','否','否','否','是','是','是'],
['基本系統','睡眠期間是否計步','否','是','否','否','否','否'],
['夥伴收錄','V 龍獸','有','有','有','有','無','無'],
['夥伴收錄','迪路獸路線〔2〕','無','有','小狗獸起步','有','有','有'],
['夥伴收錄','巫師獸〔2〕','無','有','不加入','有','有','有'],
['夥伴收錄','哈克獸','無','無','無','有','無','有'],
['夥伴收錄','緬因貓獸','無','無','無','無','有','有'],
['夥伴收錄','茲巴獸','無','無','無','無','有','無'],
['進化及演出','究極體進化〔3〕','無','僅迪路獸路線的聖龍獸','有；V 龍獸例外','有','有','有'],
['進化及演出','奧米加獸〔4〕','無','無','有','有','有','有'],
['進化及演出','黑暗進化〔5〕','無','無','無','無','依配色收錄一條路線','亞古獸及加布獸兩條路線'],
['進化及演出','專屬跳躍進化動畫〔5〕','無','無','無','無','亞古獸／加布獸，依配色','收錄兩者'],
['進化及演出','奧米加獸・慈悲形態〔4〕','無','無','無','無','無','有'],
['進化及演出','勇氣之絆／友情之絆〔4〕','無','無','無','無','無','有'],
['冒險及連動','區域總數','7','7','7','11','11','17'],
['冒險及連動','頭目可作己方使用〔1〕','否','是','否','否','否','否'],
['冒險及連動','紋章連動〔6〕','無','無','無','有','有','有（Revival 漏譯仍為日文）'],
['電源','省電情況續航參考〔7〕','一年以上','一年以上','取決於 PSP 電量','約兩至三個月','約兩至三個月','約兩至三個月']
];
function renderVersions(){const group=state.versionGroup||'all';const visible=versionRows.filter(r=>match(r)&&(group==='all'||r[0]===group));return `<div class="comparison-intro"><p class="eyebrow">電波暴龍機・逐項版本對照</p><h3>六個版本，26 項差異</h3><p>將原版、PSP 版及復刻版分開比較；Complete 欄固定以淡綠色標示。手機可左右滑動表格，或選擇分類縮小範圍。</p><p class="source-label">參照 ${sourceLink('https://home.gamer.com.tw/artwork.php?sn=3249341','影子・基本功能介紹，第六節')}的比較範圍重新整理，另以官方及其他機種資料交叉對照。下方保留例外及有待核實的項目。</p></div><div class="pills comparison-filters" role="group" aria-label="版本比較分類">${[['all','全部項目'],...versionGroups.map(g=>[g,g])].map(([key,label])=>`<button class="pill ${group===key?'active':''}" data-version-group="${key}" aria-pressed="${group===key}">${label}</button>`).join('')}</div><div class="toolbar"><span>顯示 ${visible.length}／${versionRows.length} 個比較項目</span><span>Complete＝完全版</span></div><div class="table-wrap full-comparison" tabindex="0" role="region" aria-label="六版本詳細比較，可左右捲動"><table><caption>電波暴龍機各版本詳細差異</caption><thead><tr><th scope="col">比較項目</th>${versionColumns.map(([name,sub],i)=>`<th scope="col" class="${i===5?'complete-column':''}"><b>${name}</b><small>${sub}</small></th>`).join('')}</tr></thead><tbody>${visible.length?visible.map(r=>`<tr><th scope="row"><small>${r[0]}</small>${r[1]}</th>${r.slice(2).map((cell,i)=>`<td class="${i===5?'complete-column':''}">${cell}</td>`).join('')}</tr>`).join(''):'<tr><td colspan="7" class="empty">沒有符合條件的項目，請修改搜尋或分類。</td></tr>'}</tbody></table></div><section class="comparison-notes"><h3>例外與補充說明</h3><div class="rule-grid"><article class="panel"><h4>〔1〕夥伴數目與可用頭目分開計</h4><p>Ver.2 的「10 位夥伴」不包含額外可用的頭目。舊版可使用頭目的機制，不能套用至十五週年或完全版。</p></article><article class="panel"><h4>〔2〕PSP 版的迪路獸路線</h4><p>Ver.Portable 以小狗獸作基本夥伴，開局從貓貓獸進化；巫師獸不會加入。原文表格將兩者合併為一項，但註解另列巫師獸例外，這裡分開顯示。</p></article><article class="panel"><h4>〔3〕究極體並非每版人人都有</h4><p>Ver.2 只有迪路獸可進化至聖龍獸。Portable 除 V 龍獸外可使用究極體，小狗獸路線最終形態為神聖天女獸；部分進化使用了 X 抗體版像素圖。</p></article><article class="panel"><h4>〔4〕黑暗狀態的限制</h4><p>黑暗進化期間，相關版本的奧米加獸會受限制；完全版的慈悲形態、勇氣之絆和友情之絆亦受影響。各版解除條件不能直接混用。</p></article><article class="panel"><h4>〔5〕2017 年兩款內容有分別</h4><p>戰鬥暴龍獸配色：喪屍暴龍獸、黑戰鬥暴龍獸，以及亞古獸的跳躍進化演出。鋼鐵加魯魯獸配色：黑獸人加魯魯獸、黑鋼鐵加魯魯獸，以及加布獸的跳躍進化演出。完全版收錄兩邊內容。</p></article><article class="panel"><h4>〔6〕紋章與 D-3 連動</h4><p>十五週年版有與 D-3 十五週年版相關的紋章連動；2017 年官方資料亦列出勇氣／友情紋章。Complete／Revival 有紋章連動；Revival 此部分漏譯，仍顯示日文。</p></article><article class="panel"><h4>〔7〕續航屬玩家經驗值</h4><p>一年以上或兩至三個月是原文提供的省電使用參考，並非保證規格；電池、聲音、操作頻率及機件狀態都會影響實際時間。Portable 使用 PSP 主機供電。</p></article></div></section><section class="panel comparison-sources"><h3>本表資料來源</h3><ul><li>${sourceLink('https://home.gamer.com.tw/artwork.php?sn=3249341','影子・各版本差異整理')}：比較範圍、系統功能及 Portable 例外。</li><li>${sourceLink('https://lcd.withthewill.net/DigiviceGuide1','With the Will・原版第一版')} ／ ${sourceLink('https://lcd.withthewill.net/DigiviceGuide2','原版第二版')}：夥伴、頭目與七個區域。</li><li>${sourceLink('https://wikimon.net/Digivice_Ver.15th','Wikimon・十五週年各配色')}：夥伴收錄分別。</li><li>${sourceLink('https://p-bandai.jp/press/2017/05/1000005897/','Bandai・2017 年兩款配色發布資料')}：黑暗路線、紋章及跳躍進化演出。</li><li>${sourceLink('https://withthewill.net/threads/completed-digivice-ver-15th-comprehensive-guide.15183/','With the Will・十五週年攻略')}：存檔、睡眠、夥伴及地圖。</li><li>${sourceLink('https://wikimon.net/Digivice_Ver.Complete','Wikimon・完全版')} ／ ${sourceLink('https://www.manualslib.com/manual/4000142/Digimon-Adventure-Digivice-Ver-Complete.html','完全版說明書')}：完全版功能。</li></ul></section>`;}

function renderSources(){return `<div class="panel sources"><h3>實測資料優先保留原意</h3><p>你的紀錄：Map 1–2 至 Map 2–2 的部分敵人 HP／ATK；Map 1–3、1–4 各 4,000 步，Map 2–1、2–2 各 5,000 步，Map 2–3、3–1 各 6,000 步。究極吸血魔獸生命值 7、攻擊力 4；奇蛙獸生命值 5、攻擊力 2；貝殼獸生命值 4、攻擊力 1，已實測確認。全關卡統一實測：吸血魔獸生命值 6、攻擊力 4；猛鬼獸生命值 3、攻擊力 1。Map 1–1、1–2 各 3,000 步。怪蛙獸生命值 4、攻擊力 1，已實測確認。</p><p>只使用 Map－區域編號，不保留連續 Area 編號。實測紀錄名稱如「長毛象獸」「爛泥獸」保留，並附英文作對照。其餘敵人名單與頭目來自網上整理，不代表已實測數值。</p><h3>解鎖條件採用紀錄</h3><p>慈悲形態及哈克獸入手時間按你提供的遊玩資料統一：Map 5–2 以奧米加獸分別擊敗拉貴爾獸及神聖天女獸・墮落形態；哈克獸完成所有地圖後，透過電波搜尋／HELP WAVE 有機會加入。</p><p>2026 年 11 月 21 日批次實測更新：關卡步數及敵人能力依最新紀錄更新；Map 3–2 為 7,000 步，取代較早的 9,000 步。新增奇鳥獸及機械裝甲獸，機械裝甲獸已實測確認為 HP5／AP2。</p><h3>香港譯名對照</h3><p>經典角色以香港配音資料核對，例如亞路加獸、亞保加利獸、女惡魔獸及極惡熊仔獸。未確認的後期譯名不當作官方港譯。</p><p>${sourceLink("https://hkdubbing.fandom.com/zh-hk/wiki/數碼暴龍（日本動畫）/01","香港配音資料")}</p><h3>像素圖來源</h3><p>圖片選用原則：只收錄日版圖像，不使用美版、歐版或亞洲版專屬圖。優先採用日版電波暴龍機；其他日版機種的角色像素圖會在圖片來源清單中標明，不代表 Complete 機內畫面。</p><p>日版圖庫索引：${sourceLink("https://digimon.fandom.com/wiki/Category:Japanese_Digivice_Ver.Complete_Images","日版 Complete 圖庫")} ／ ${sourceLink("https://digimon.fandom.com/wiki/Category:Japanese_Digivice_Ver.15th_Images","日版十五週年圖庫")}。補充圖片使用 Wikimon 所列日版機種像素圖，各檔案出處記錄於圖片來源清單。</p><p>關卡敵人及頭目像素圖：${sourceLink("https://lcd.withthewill.net/DigiviceGallery1x","原版第一版敵人圖庫")} ／ ${sourceLink("https://lcd.withthewill.net/DigiviceGallery2x","原版第二版敵人圖庫")}。只配對本攻略已有的同名角色，不將舊版關卡或數值套用至 Complete。</p><p>基本夥伴及原版進化形態優先配對 With the Will 圖庫；後期與特殊形態以 Wikimon 補充。部分 Wikimon 圖片來自其他液晶機種，作角色像素圖參考，不代表 Complete 機內的逐格畫面。</p><p>${sourceLink("https://lcd.withthewill.net/DigiviceGallery","With the Will · 夥伴圖庫")} ／ ${sourceLink("https://wikimon.net/Digivice_Toy","Wikimon · 電波暴龍機像素圖")}</p><h3>參考資料</h3><ul><li>${sourceLink("https://home.gamer.com.tw/artwork.php?sn=3249341","影子・電波暴龍機基本功能介紹，第六節")}：六版本逐項差異、系統功能與例外註解。</li><li>${sourceLink('https://www.manualslib.com/manual/4000142/Digimon-Adventure-Digivice-Ver-Complete.html','Ver.Complete 說明書鏡像')}：按鍵、DP、進化勝場、睡眠與戰鬥。</li><li>${sourceLink('https://wikimon.net/Digivice_Ver.Complete','Wikimon · Ver.Complete')}：夥伴、地圖敵人、頭目及特殊進化；屬社群整理。</li><li>${sourceLink('https://digitalmonster.fandom.com/pt/wiki/DigiVice_Ver.Complete','Digimon Wiki · Ver.Complete')}：夥伴路線補充。</li><li>${sourceLink('https://www.atpress.ne.jp/news/220906','Bandai Spirits · Complete 發布資料')}：收錄篇章及約 80 隻登場數碼獸。</li><li>${sourceLink('https://toy.bandai.co.jp/en/article/detail/?cate=item&path=01_20773','Bandai · Revival 產品資料')}／${sourceLink('https://toy.bandai.co.jp/ja/topics/01_21179/','連線接頭通知')}。</li><li>${sourceLink('https://humulos.com/digimon/dvc/manual/','Humulos · 25th Color Evolution')}：版本玩法比較。</li><li>${sourceLink('https://digikidult.github.io/Digimon-VER-WS/','DigiKidult · Ver.WS 攻略')}：本網站視覺風格參考。社交平台列沿用其品牌標誌及公開連結。</li></ul><p>非官方攻略，與 Bandai 及東映動畫無隸屬關係。主要顯示採用香港譯名；角色名稱採用本站統一用字。英文及日文識別資料僅供搜尋。資料整理：2026 年 11 月 19 日。</p></div>`;}
function render(){const info=pageInfo[state.page];$('#kicker').textContent=info[0];$('#title').textContent=info[1];$('#description').textContent=info[2];document.querySelectorAll('nav a').forEach(a=>{a.classList.toggle('active',a.hash==='#'+state.page);if(a.hash==='#'+state.page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});$('#view').innerHTML=({partners:renderPartners,maps:renderMaps,evolution:renderEvolution,rules:renderRules,versions:renderVersions,sources:renderSources,faq:renderFaq,start:renderStart}[state.page])();$('#search').closest('.search-wrap').hidden=['sources','start'].includes(state.page);}
function route(){let [next,targetMap]=decodeURIComponent(location.hash.slice(1)).split('/');if(next==='maps'&&targetMap&&!maps.some(m=>m[0]===targetMap))targetMap=null;state.page=pageInfo[next]?next:'partners';if(state.page==='maps'){state.map='all';state.measured=false;}state.q='';$('#search').value='';render();if(state.page==='maps'&&targetMap){const card=[...document.querySelectorAll('.map-card')].find(c=>c.querySelector('h3').textContent.startsWith('Map '+targetMap));card?.scrollIntoView({block:'start'});}}
document.addEventListener('click',e=>{const vg=e.target.closest('[data-version-group]');if(vg){state.versionGroup=vg.dataset.versionGroup;render();return;}const f=e.target.closest('[data-filter]'),m=e.target.closest('[data-map]'),p=e.target.closest('[data-partner]');if(f){state.filter=f.dataset.filter;render();}if(m){state.map=m.dataset.map;render();}if(p){const i=Number(p.dataset.partner),d=partners[i],steps=d[4]?d[4].split('|'):[];$('#detail-body').innerHTML=`<p class="eyebrow">夥伴 ${String(i+1).padStart(2,'0')} · ${d[3]}</p><h2 id="detail-title">${d[0]}</h2><p class="en">${d[1]} · ${d[2]}</p><p>${i<7?'可於開局選擇，或其後透過 HELP WAVE 救援。':i===10?'完成所有地圖後，透過電波搜尋／HELP WAVE 有機會加入。':i===9?'Tri地圖透過電波搜尋／HELP WAVE 有機會加入。':'透過 HELP WAVE 救援後加入。'}</p><div class="route"><div class="route-step">${sprite(d[0])}<div><b>${d[0]}</b><small>基本形態</small>${partnerStats(d[0])}</div></div>${steps.map((s,j)=>`<div class="route-step">${sprite(s)}<div><b>${s}</b><small>${i===7?['完全體','究極體'][j]:['成熟期 · 累積 10 勝','完全體 · 累積 25 勝','究極體 · 累積 40 勝'][j]}</small>${partnerStats(s,i===7?j+2:j+1)}</div></div>`).join('')}</div>${i<2?`<h3>特殊進化</h3>${specialCards(d[0])}${darkEvolution(d[0])}`:''}${d[5]?`<p class="notice">${d[5]}</p>`:''}<a class="button" href="#evolution" id="go-evolution">查看解鎖條件</a>`;$('#detail').showModal();}});
document.addEventListener('change',e=>{if(e.target.dataset.save){saved[e.target.dataset.save]=e.target.checked;persist();render();}if(e.target.id==='measured'){state.measured=e.target.checked;render();}});
document.addEventListener('input',e=>{if(e.target.id==='search'){state.q=e.target.value;render();}});
$('#detail .close').addEventListener('click',()=>$('#detail').close());$('#detail').addEventListener('click',e=>{if(e.target.closest('a[href^="#"]'))$('#detail').close();if(e.target===$('#detail')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();}});
document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)&&!$('#detail').open&&state.page!=='sources'){e.preventDefault();$('#search').focus();}});
window.addEventListener('hashchange',route);route();

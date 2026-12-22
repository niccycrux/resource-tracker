function mk(i,n,m,r,d,s){return{id:"d"+i,name:n,max:m,used:0,rest:r,desc:d||"",sub:s||[]}}
var DEF={sauri:{
      name: "Sauri, Criminally Aggressive", hp: 75, max: 75, temp: 0, edit: false, res: [
        mk(1, "Moxie points", 4, "short", "Fuel for your fisticuffs tricks. Spend 1 per use.", [["(BA) Brace Up", "Temp HP: 1d10 + 10."], ["(BA) One-Two Punch", "2 Unarmed Strikes"], ["(BA) Stick and Move", "1 Unarmed Strike + Dash|Disengage."], ["Haymaker", "Deal 10 Damage instead of 1d10, expend Moxie on Miss."]]),
        mk(2, "(Reaction) Bloodied but Unbowed", 1, "short", "Temp HP: 24, Refill Moxie when Bloodied."),
        mk(3, "(BA) Dig Deep (10 mins)", 1, "long", "Resistance to Physical Damage, Ignore Exhaustion < 6. Regain for +1 Exhaustion"),
        mk(4, "(BA) Rage (10 mins)", 2, "long1", "Resistance to Physical Damage, Str Damage +2."),
        mk(5, "Hill’s Tumble", 3, "long", "Automatic Prone when hitting with Attack Roll."),
        mk(6, "(BA) Large Form (10 mins)", 1, "long", "Become Large if there’s room. Advantage on Strength checks and +10 ft speed.")]
    },aster:{
        name: "Aster",
        hp: 38,
        max: 38,
        temp: 0,
        edit: false,
        res: [
          mk(1, "Spells - Level 1", 3, "long", "", [
            ["(Action) Cure Wounds", "Touch, V, S.", "2d8 + 4"],
            [
              "(BA On hit) Hunter's Mark",
              "Deal extra Damage per hit, move on target death using BA. V. 1h, Concentration.",
              "1d6 Force",
            ],
            [
              "(1min/Ritual 11min) Alarm",
              "20ft cube. An alarm sounds when the perimeter is breached. V, S, M. 8h.",
              "Use",
            ],
            [
              "(BA) Jump",
              "Touch. Target can expend 10ft movement to jump 30ft, once per turn. V, S, M. 1min.",
              "Use",
            ],
            [
              "(Action/Ritual 10min) Detect Magic",
              "Self. Sence Magical Effects within 30ft. Blocked by 1ft of stone, dirt, wood, 1in metal, thin sheet of lead. V, S. 10min, Concentration",
              "Use",
            ],
          ]),
          mk(
            2,
            "(Attack) Vampiric Bite",
            2,
            "long",
            "+4 to Hit, 1d4+2 Necrotic Damage. Restore HP OR gain a bonus to your next Ability check or Attack Roll equal to the Damage done.",
          ),
          mk(
            3,
            "(On hit) Favoured Foe",
            2,
            "long1",
            "Deal 1d6 extra Damage per Hit (of the weapon's type).",
          ),
          mk(
            4,
            "(On hit) Colossus Slayer",
            0,
            "once",
            "Deal 1d8 extra Damage once per turn (of the weapon's type) if foe is injured.",
          ),
          mk(
            5,
            "(On hit) Horde Breaker",
            0,
            "once",
            "Attack another creature within 5ft of the original target, within range, that you haven't attacked this turn.",
          ),
          mk(
            6,
            "(On hit) Vex - Hand Crossbow",
            0,
            "atwill",
            "Your next attack against the same creature before the end of your next turn has advantage.",
          ),
          mk(
            7,
            "(On hit) Topple - Whip",
            0,
            "atwill",
            "If Large or smaller, the target makes a Con Save (DC 14). On a failure, the target becomes Prone.",
          ),
          mk(
            8,
            "(1 Hour) Familiarise with Terrain",
            0,
            "atwill",
            "Gain Adv. on Animal Handling, Perception and Survival Checks. Difficult terrain doesn't slow your group's travel",
          ),
        ],
      },prtctr:{
        name: "PRTCTR-030",
        hp: 39,
        max: 39,
        temp: 0,
        edit: false,
        res: [
          mk(1, "Cantrips", 0, "atwill", "", [
            [
              "(BA) Mage Hand",
              "30ft. Invisible Spectral Hand, Manipulate Object, Open Door/Container, stow/retrieve, pour out vial, Sleight of Hand, max weight 10lbs. V, S.",
              "Use",
            ],
            [
              "(Action) Sword Burst",
              "5ft Emanation, Dex Save (DC 15).",
              "2d6 Force",
            ],
            [
              "(Action) True Strike",
              "Use Spell Attack for Weapon, Damage type becomes Radiant. S,M.",
              "Add 1d6 Radiant",
            ],
          ]),
          mk(2, "Spells - Level 1", 3, "long", "", [
            [
              "(Action/Ritual 10min) Comprehend Languages",
              "Self, V, S, M. 1h",
              "Use",
            ],
            ["(Action) Disguise Self", "Self, V, S. 1h", "Use"],
            ["(Action) Mage Armor", "AC 19. V, S, M. 8h.", "Use"],
            ["(Reaction) Shield", "AC 24. V, S. 1 Round", "Use"],
            [
              "(Action) Thunderwave",
              "15ft cube, around Self. Con Save (DC 15). V, S.",
              "2d8 Thunder",
            ],
            [
              "(Action) Witch Bolt",
              "60ft Range. +7 Attack Roll, 1d12 BA on subsequent turns (even after miss). V, S, M. 1min. Concentration",
              "2d12",
            ],
          ]),
          mk(3, "Staff of Defense (Regain 1d6+4)", 10, "long", "", [
            ["(Action) Mage Armor", "AC 19. V, S, M. 8h.", "2 Uses"],
            ["(Reaction) Shield", "AC 24. V, S. 1 Round", "Use"],
          ]),
          mk(
            4,
            "Cunning Actions (when hitting with Sneak Attack)",
            0,
            "atwill",
            "",
            [
              [
                "Poison",
                "Con Save (DC 15). On fail, target is Poisoned. Repeat Save at end of turn. 1min.",
                "1d6",
              ],
              [
                "Trip",
                "Dex Save (DC 15) when Large or smaller. On fail, target is Prone",
                "1d6",
              ],
              [
                "Withdraw",
                "Move up to half your Speed without provoking Opportunity Attacks.",
                "1d6",
              ],
            ],
          ),

          mk(
            5,
            "(Action) Pistol (True Strike)",
            0,
            "atwill",
            "+7 to Hit, 1d10+1d6+4 Radiant Damage.",
          ),
          mk(
            6,
            "(Action) Pistol (True Strike, Sneak Attack)",
            0,
            "atwill",
            "+7 to Hit, 1d10+4d6+4 Radiant Damage.",
          ),
          mk(
            7,
            "(Action) Rapier (True Strike)",
            0,
            "atwill",
            "+7 to Hit, 1d8+1d6+4 Radiant Damage.",
          ),
          mk(
            8,
            "(Action) Pistol (True Strike, Sneak Attack)",
            0,
            "atwill",
            "+7 to Hit, 1d8+4d6+4 Radiant Damage.",
          ),
          mk(
            9,
            "(Bonus Action) Steady Aim",
            0,
            "atwill",
            "Advantage on next Attack Roll on current turn, Cannot (have) move(d) this turn.",
          ),
          mk(
            10,
            "(Reaction) Uncanny Dodge",
            0,
            "atwill",
            "When hit with an Attack, halve the Damage.",
          ),
          mk(
            11,
            "(On hit) Vex - Pistol/Rapier",
            0,
            "atwill",
            "Your next attack against the same creature before the end of your next turn has advantage.",
          ),
        ],
      }};
var STATDEF={
sauri:{ac:"17",str:"+4",strs:"+7",dex:"+3",dexs:"+3",con:"+4",cons:"+7",wis:"-3",wiss:"-3",int:"-2",ints:"-2",cha:"-1",chas:"-1"},
aster:{ac:"16",str:"-3",strs:"-1",dex:"+4",dexs:"+6",con:"+2",cons:"+2",wis:"+4",wiss:"+4",int:"+1",ints:"+1",cha:"-1",chas:"-1"},
prtctr:{ac:"19",str:"+0",strs:"+0",dex:"+4",dexs:"+7",con:"+1",cons:"+1",wis:"-3",wiss:"-3",int:"+4",ints:"+7",cha:"+1",chas:"+1"}
};

var SKILLDEF={
sauri:{athletics:{p:true,e:true,b:"+10"},acrobatics:{b:"+3"},sleight:{p:true,b:"+6"},stealth:{p:true,b:"+6"},arcana:{b:"-2"},history:{b:"-2"},investigation:{b:"-2"},nature:{b:"-2"},religion:{b:"-2"},animal:{b:"-3"},insight:{b:"-3"},medicine:{b:"-3"},perception:{p:true,b:"+0"},survival:{b:"-3"},deception:{b:"-1"},intimidation:{b:"-1"},performance:{b:"-1"},persuasion:{b:"-1"}}
};
var SKILLMAP={athletics:"str",acrobatics:"dex",sleight:"dex",stealth:"dex",arcana:"int",history:"int",investigation:"int",nature:"int",religion:"int",animal:"wis",insight:"wis",medicine:"wis",perception:"wis",survival:"wis",deception:"cha",intimidation:"cha",performance:"cha",persuasion:"cha"};
function fmt(n){return(n<0?"":"+")+n}
function modSkills(m,pb,P,E){var o={};for(var k in SKILLMAP){var b=parseInt(m[SKILLMAP[k]],10)||0,d={b:fmt(b)};if(P&&P.indexOf(k)>=0){d.p=true;d.b=fmt(b+pb)}if(E&&E.indexOf(k)>=0){d.p=true;d.e=true;d.b=fmt(b+2*pb)}o[k]=d}return o}
var MODDEF={aster:modSkills(STATDEF.aster),prtctr:modSkills(STATDEF.prtctr)};
SKILLDEF.aster=modSkills(STATDEF.aster,2,["investigation","perception","stealth","survival"],["arcana"]);
SKILLDEF.prtctr=modSkills(STATDEF.prtctr,3,["athletics","deception","intimidation"],["investigation","perception","sleight","stealth"]);
var KEY="dnd-tracker-v4-",TABKEY="dnd-tracker-tab";
var BASE="touch-manipulation rounded-xl border font-sans font-semibold active:scale-95 disabled:opacity-40 ";
var CARD="mb-4 rounded-2xl border border-stone-300 bg-white p-4 dark:border-stone-700 dark:bg-stone-900";
var ACC={
red:{p:"border-transparent bg-red-800 text-white dark:bg-red-600 dark:text-stone-100",pip:"border-red-800 bg-red-800 dark:border-red-600 dark:bg-red-600",temp:"text-red-800 dark:text-red-400",del:"!text-red-800 dark:!text-red-400"},
green:{p:"border-transparent bg-green-800 text-white dark:bg-green-800 dark:text-stone-100",pip:"border-green-800 bg-green-800 dark:border-green-800 dark:bg-green-800",temp:"text-green-800 dark:text-green-400",del:"!text-green-800 dark:!text-green-400"},
amber:{p:"border-transparent bg-amber-800 text-white dark:bg-amber-800 dark:text-stone-100",pip:"border-amber-800 bg-amber-800 dark:border-amber-800 dark:bg-amber-800",temp:"text-amber-800 dark:text-amber-400",del:"!text-amber-800 dark:!text-amber-400"}
};

document.addEventListener("alpine:init",function(){
  Alpine.data("tracker",function(){return{
    chars:[{id:"sauri",label:"Sauri",acc:"red"},{id:"aster",label:"Aster",acc:"green"},{id:"prtctr",label:"PRTCTR-030",acc:"amber"}],
    cur:"sauri",states:{},profOpen:false,hv:"",tv:"",cn:"",cm:3,cr:"long",

    STATS:[{k:"ac",l:"AC"},{k:"str",l:"Str"},{k:"dex",l:"Dex"},{k:"con",l:"Con"},{k:"wis",l:"Wis"},{k:"int",l:"Int"},{k:"cha",l:"Cha"}],
    SKILLS:[{ab:"Strength",items:[["athletics","Athletics"]]},{ab:"Dexterity",items:[["acrobatics","Acrobatics"],["sleight","Sleight of Hand"],["stealth","Stealth"]]},{ab:"Intelligence",items:[["arcana","Arcana"],["history","History"],["investigation","Investigation"],["nature","Nature"],["religion","Religion"]]},{ab:"Wisdom",items:[["animal","Animal Handling"],["insight","Insight"],["medicine","Medicine"],["perception","Perception"],["survival","Survival"]]},{ab:"Charisma",items:[["deception","Deception"],["intimidation","Intimidation"],["performance","Performance"],["persuasion","Persuasion"]]}],
    PRESETS:[["1st-level slots",4,"long"],["2nd-level slots",3,"long"],["3rd-level slots",2,"long"],["Rage",3,"long"],["Ki points",5,"short"],["Bardic Inspiration",3,"long"],["Channel Divinity",1,"short"],["Action Surge",1,"short"],["Second Wind",1,"short"],["Wild Shape",2,"short"]],
    RL:{short:"Short rest",long:"Long rest",long1:"Long rest, +1 on short",none:"Manual",atwill:"At Will",once:"Once per Turn",attack:"As an Attack on your Attack Action"},
    ACC:ACC,BASE:BASE,CARD:CARD,
    CARDN:CARD.replace("mb-4 ",""),
    B:BASE+"min-h-12 border-stone-300 bg-stone-200 px-4 py-3 text-lg text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100",
    SM:BASE+"min-h-[42px] border-stone-300 bg-stone-200 px-3.5 py-2 text-base text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100",
    TABOFF:"border-stone-300 bg-stone-200 text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100",
    LBL:"font-sans text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400",
    IN:"min-h-[46px] rounded-lg border border-stone-300 bg-stone-50 p-2.5 font-sans text-lg dark:border-stone-700 dark:bg-stone-950",
    STI:"min-w-0 w-full rounded-lg border border-stone-300 bg-stone-50 p-1 text-center font-sans dark:border-stone-700 dark:bg-stone-950",

    get S(){return this.states[this.cur]},
    get A(){var cur=this.cur;return ACC[this.chars.filter(function(c){return c.id===cur})[0].acc]},
    get P(){return BASE+"min-h-12 px-4 py-3 text-lg "+this.A.p},

    init:function(){
      var self=this;
      try{var t=localStorage.getItem(TABKEY);if(t&&DEF[t])this.cur=t}catch(e){}
      this.chars.forEach(function(c){
        var s=DEF[c.id];
        try{var raw=localStorage.getItem(KEY+c.id);if(raw)s=Object.assign(s,JSON.parse(raw))}catch(e){}
        s.res=(s.res||[]).filter(Boolean);
        s.stats=Object.assign({},STATDEF[c.id],s.stats);
        s.skills=s.skills||{};
        var sd=SKILLDEF[c.id]||{};
        self.SKILLS.forEach(function(g){g.items.forEach(function(k){var cu=s.skills[k[0]]||{},df=sd[k[0]]||{},old=(MODDEF[c.id]||{})[k[0]]||{},dots=cu.p||cu.e;s.skills[k[0]]=s.skillsSeeded4?Object.assign({p:false,e:false,b:""},cu):{p:dots?!!cu.p:!!(df.p||df.e),e:dots?!!cu.e:!!df.e,b:(cu.b&&cu.b!==old.b)?cu.b:(df.b||cu.b||"")}})});
        s.skillsSeeded4=true;
        self.states[c.id]=s;
      });
      this.$watch("states",function(){self.save()});
      this.$watch("cur",function(v){try{localStorage.setItem(TABKEY,v)}catch(e){}});
    },
    save:function(){
      var self=this;
      this.chars.forEach(function(c){try{localStorage.setItem(KEY+c.id,JSON.stringify(self.states[c.id]))}catch(e){}});
    },
    num:function(v){return Math.abs(parseInt(v,10)||0)},
    nameFallback:function(){var cur=this.cur;if(!this.S.name)this.S.name=this.chars.filter(function(c){return c.id===cur})[0].label},

    hit:function(){var S=this.S,n=this.num(this.hv),ab=Math.min(S.temp,n);S.temp-=ab;S.hp=Math.max(0,S.hp-(n-ab));this.hv=""},
    heal:function(){var S=this.S;S.hp=Math.min(S.max,S.hp+this.num(this.hv));this.hv=""},
    addTemp:function(){this.S.temp+=this.num(this.tv);this.tv=""},
    changeMax:function(d){var S=this.S;S.max=Math.max(1,S.max+d);S.hp=Math.min(S.hp,S.max)},

    shortRest:function(){this.S.res.forEach(function(x){if(x.rest==="short")x.used=0;else if(x.rest==="long1"&&x.used>0)x.used--})},
    longRest:function(){var S=this.S;S.res.forEach(function(x){if(x.rest!=="none")x.used=0});S.hp=S.max;S.temp=0},

    pip:function(r,i){r.used=i<r.max-r.used?Math.min(r.max,r.used+1):Math.max(0,r.used-1)},
    spend:function(r){if(r.used<r.max)r.used++},
    cycle:function(k){var s=this.S.skills[k];if(!s.p){s.p=true}else if(!s.e){s.e=true}else{s.p=false;s.e=false}},
    rmax:function(r,d){r.max=Math.max(1,Math.min(30,r.max+d));r.used=Math.min(r.used,r.max)},
    del:function(r){this.S.res=this.S.res.filter(function(x){return x.id!==r.id})},
    add:function(name,max,rest){this.S.res.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),name:name,max:max,used:0,rest:rest,desc:"",sub:[]})},
    preset:function(i){var p=this.PRESETS[i];this.add(p[0],p[1],p[2])},
    addCustom:function(){var n=this.cn.trim();if(!n)return;this.add(n,Math.max(1,Math.min(30,+this.cm||1)),this.cr);this.cn=""}
  }});
});

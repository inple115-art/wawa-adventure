/* ==========================================================================
   《와와의 얼음낚시》 장비 DB — 아이스오거 6단계 · 낚싯대 8 · 릴 8 · 텐트 최대 T5 · 미끼 · 음식 · 화로대 요리
   - 2026-12-29 결정: 얼음 깨기 공구 8종 → 아이스오거 6단계(낡은, 메탈, 티타늄, 다이아, 한철, 오로라).
     곰아저씨가 낡은 아이스오거를 주며 시작, 파손 시 무료 재지급.
   - 수치(ATK·가격·내구도·수리)는 아이스오거 밸런스 설계안(auger_balance_v07) 기준.
   - 아이콘은 기존 오거 그림(tool_t5 수동 오거, tool_t6 전동 오거)을 함께 쓴다. 전용 그림은 아직 없음.
   - 2026-12-29 결정: 텐트 최대 T5, 1~2지역은 텐트 없이 진행.
   ========================================================================== */
window.ICE_GEAR_DB = {
  TOOLS: [
    { id:"t1", tier:1, atk:30,  dur:24, price:0,     repairCost:0,    icon:"tool_t5", strike:"tool_strike_t5", name:{ko:"낡은 아이스오거", en:"Old Ice Auger", ja:"古いアイスオーガー"}, desc:{ko:"곰아저씨가 건네준 낡은 아이스오거. 부러지면 무료 재지급!", en:"Old ice auger handed over by Bear. Free replacement if broken!", ja:"クマおじさんがくれた古いアイスオーガー。折れても無料で支給！"} },
    { id:"t2", tier:2, atk:39,  dur:36, price:900,   repairCost:120,  icon:"tool_t5", strike:"tool_strike_t5", name:{ko:"메탈 아이스오거", en:"Metal Ice Auger", ja:"メタルアイスオーガー"}, desc:{ko:"수초지대·저수지 얼음을 안정적으로 뚫는 메탈 날 오거.", en:"Metal-bladed auger that steadily drills Weed Bed and Reservoir ice.", ja:"水草帯・貯水池の氷を安定して掘るメタル刃のオーガー。"} },
    { id:"t3", tier:3, atk:51,  dur:48, price:3200,  repairCost:420,  icon:"tool_t5", strike:"tool_strike_t5", name:{ko:"티타늄 아이스오거", en:"Titanium Ice Auger", ja:"チタンアイスオーガー"}, desc:{ko:"굽이 얼음강 하류·세갈래 합류지의 단단한 얼음용 티타늄 오거.", en:"Titanium auger for the hard ice of the Lower Winding Ice River and Three-Way Confluence.", ja:"蛇行する氷の川・下流と三つ又の合流点の硬い氷向けチタンオーガー。"} },
    { id:"t4", tier:4, atk:66,  dur:60, price:9000,  repairCost:1100, icon:"tool_t6", strike:"tool_strike_t6", name:{ko:"다이아 아이스오거", en:"Diamond Ice Auger", ja:"ダイヤアイスオーガー"}, desc:{ko:"바위 계곡 하류·상류를 시원하게 뚫는 다이아 날 오거.", en:"Diamond-bladed auger that cuts cleanly through Lower and Upper Rocky Valley.", ja:"岩の渓谷の下流・上流を快く掘り進むダイヤ刃のオーガー。"} },
    { id:"t5", tier:5, atk:86,  dur:74, price:20000, repairCost:2500, icon:"tool_t6", strike:"tool_strike_t6", name:{ko:"한철 아이스오거", en:"Cold Iron Ice Auger", ja:"寒鉄アイスオーガー"}, desc:{ko:"바위 호수·빙하 협곡의 거센 얼음을 버티는 한철 오거.", en:"Cold iron auger built for the harsh ice of Rocky Lake and Glacier Canyon.", ja:"岩の湖・氷河峡谷の厳しい氷に耐える寒鉄オーガー。"} },
    { id:"t6", tier:6, atk:111, dur:90, price:42000, repairCost:5200, icon:"tool_t6", strike:"tool_strike_t6", name:{ko:"오로라 아이스오거", en:"Aurora Ice Auger", ja:"オーロアイスオーガー"}, desc:{ko:"최종 오거! 그래도 가장 단단한 얼음은 아이스 오거 효율 없이는 뚫리지 않는다.", en:"Ultimate auger! Even so, the hardest ice won't yield without Ice Auger Efficiency.", ja:"最終オーガー！それでも最も硬い氷はアイスオーガー効率なしでは掘れない。"} }
  ],

  // 8단계 낚싯대 (v0.3.7 개편) — 역할: 내구도(버티는 힘) / 레벨. 부하(텐션) 100이면 낚싯대가 버티지 못하고 내구도 감소, 0이면 부러짐
  // 순서: 대나무 → 유리섬유 → 카본 → 티타늄 → 미스릴 → 흑철 → 만년한철 → 오로라
  RODS: [
    { id:"r1", tier:1, reqLv:1,  power:1.00, dur:30,  price:0,     repairCost:0,   name:{ko:"대나무 낚싯대", en:"Bamboo Rod", ja:"竹の釣り竿"} },
    { id:"r2", tier:2, reqLv:5,  power:1.15, dur:42,  price:600,   repairCost:80,  name:{ko:"유리섬유 낚싯대", en:"Fiberglass Rod", ja:"グラスファイバー竿"} },
    { id:"r3", tier:3, reqLv:10, power:1.32, dur:56,  price:1600,  repairCost:180, name:{ko:"카본 낚싯대", en:"Carbon Rod", ja:"カーボン竿"} },
    { id:"r4", tier:4, reqLv:16, power:1.52, dur:72,  price:3600,  repairCost:380, name:{ko:"티타늄 낚싯대", en:"Titanium Rod", ja:"チタン竿"} },
    { id:"r5", tier:5, reqLv:22, power:1.75, dur:90,  price:7500,  repairCost:750, name:{ko:"미스릴 낚싯대", en:"Mithril Rod", ja:"ミスリル竿"} },
    { id:"r6", tier:6, reqLv:28, power:2.00, dur:110, price:14000, repairCost:1400,name:{ko:"흑철 낚싯대", en:"Dark Iron Rod", ja:"黒鉄の釣り竿"} },
    { id:"r7", tier:7, reqLv:35, power:2.28, dur:132, price:24000, repairCost:2400,name:{ko:"만년한철 낚싯대", en:"Permafrost Iron Rod", ja:"万年寒鉄の釣り竿"} },
    { id:"r8", tier:8, reqLv:42, power:2.60, dur:156, price:40000, repairCost:4000,name:{ko:"오로라 낚싯대", en:"Aurora Rod", ja:"オーロラ釣り竿"} }
  ],

  // 8단계 릴 (v0.3.7 개편: 기존 낚싯줄 5종을 대체) — 역할: 인장강도. 릴을 감을 때 낚싯대 부하(텐션) 상승을 억제
  REELS: [
    { id:"rl1", tier:1, reqLv:1,  tensile:1.00, price:0,     name:{ko:"입문용 릴", en:"Starter Reel", ja:"入門用リール"} },
    { id:"rl2", tier:2, reqLv:5,  tensile:1.16, price:450,   name:{ko:"초보자 릴", en:"Novice Reel", ja:"初心者リール"} },
    { id:"rl3", tier:3, reqLv:10, tensile:1.34, price:1300,  name:{ko:"메탈 합금 릴", en:"Metal Alloy Reel", ja:"メタル合金リール"} },
    { id:"rl4", tier:4, reqLv:16, tensile:1.55, price:3000,  name:{ko:"티타늄 릴", en:"Titanium Reel", ja:"チタンリール"} },
    { id:"rl5", tier:5, reqLv:22, tensile:1.78, price:6200,  name:{ko:"흑철 릴", en:"Dark Iron Reel", ja:"黒鉄リール"} },
    { id:"rl6", tier:6, reqLv:28, tensile:2.04, price:11500, name:{ko:"다이아 릴", en:"Diamond Reel", ja:"ダイヤリール"} },
    { id:"rl7", tier:7, reqLv:35, tensile:2.32, price:20000, name:{ko:"만년한철 릴", en:"Permafrost Iron Reel", ja:"万年寒鉄リール"} },
    { id:"rl8", tier:8, reqLv:42, tensile:2.64, price:34000, name:{ko:"오로라 릴", en:"Aurora Reel", ja:"オーロラリール"} }
  ],

  // 텐트 베이스캠프 최대 T5 (1~2지역은 텐트 없음, 3~4 T1, 5~6 T2, 7~8 T3, 9~10 T4, 11~12 T5)
  // buffCut = 5분 버프 중 체온 감소 경감률, boxCap = 아이스박스 칸수
  // 1~2지역은 텐트 없음. 텐트가 없을 때 기본 아이스박스 10칸.
  BASE_ICEBOX_CAP: 10,
  TENTS: [
    { id:"tn1", tier:1, spots:"3~4",   price:0,    reqToken:null, boxCap:10,  buffCut:0.00, name:{ko:"간이 천막", en:"Simple Tarp Shelter", ja:"簡易テント"} },
    { id:"tn2", tier:2, spots:"5~6",   price:240,  reqToken:"s2", boxCap:15, buffCut:0.15, name:{ko:"튼튼한 천막", en:"Sturdy Tarp Tent", ja:"丈夫なテント"} },
    { id:"tn3", tier:3, spots:"7~8",   price:840,  reqToken:"s4", boxCap:20, buffCut:0.30, name:{ko:"빙상 텐트", en:"Icefield Tent", ja:"氷上テント"} },
    { id:"tn4", tier:4, spots:"9~10",   price:2200, reqToken:"s6", boxCap:25, buffCut:0.45, name:{ko:"튼튼한 빙상 텐트", en:"Sturdy Icefield Tent", ja:"丈夫な氷上テント"} },
    { id:"tn5", tier:5, spots:"11~12",  price:5200, reqToken:"s8", boxCap:30, buffCut:0.72, name:{ko:"단열 돔 텐트", en:"Insulated Dome Tent", ja:"断熱ドームテント"} }
  ],

  // 미끼 (입질 보너스 + 대물/희귀 확률)
  BAITS: [
    { id:"b1", price:20,  pack:1, biteBonus:0.05, rareBonus:0.00, name:{ko:"구더기", en:"Maggots", ja:"ウジ"} },
    { id:"b2", price:65,  pack:1, biteBonus:0.15, rareBonus:0.04, name:{ko:"지렁이", en:"Earthworms", ja:"ミミズ"} },
    { id:"b3", price:180, pack:1, biteBonus:0.25, rareBonus:0.10, name:{ko:"민물새우", en:"Freshwater Shrimp", ja:"川エビ"} },
    { id:"b4", price:450, pack:1, biteBonus:0.35, rareBonus:0.18, name:{ko:"특제빙어", en:"Special Smelt", ja:"特製ワカサギ"} },
    { id:"b5", price:1100,pack:1, biteBonus:0.45, rareBonus:0.30, name:{ko:"특제 크릴 미끼", en:"Special Krill Bait", ja:"特製オキアミ"} },
    { id:"b6", price:2200,pack:1, biteBonus:0.55, rareBonus:0.40, name:{ko:"극지 발광미끼", en:"Polar Glow Bait", ja:"極地発光エサ"} }
  ],

  // 상점 간편음식: 주먹밥 (허기 +20%, 소화 60초) · 육포 (허기 +10%, 소화 30초, 가격 1/2). 체온 회복 없음.
  FOODS: [
    { id:"f1", price:40, full:20, digestSec:60, name:{ko:"주먹밥", en:"Rice Ball", ja:"おにぎり"} },
    { id:"jk1", price:20, full:10, digestSec:30, name:{ko:"육포", en:"Jerky", ja:"ジャーキー"} }
  ],

  // 화로대 즉석 요리 (T2부터 해금, 아이스박스 물고기 사용, 소화 쿨타임 120초). 체온 회복 없음.
  // T2~T3 꼬치구이: 물고기 1마리, 허기 +50% / T4~T5 스프: 물고기 3마리, 허기 +100%
  COOKING: {
    SKEWER: { minTent:2, maxTent:3, fish:1, full:50, digestSec:120 },
    SOUP:   { minTent:4, maxTent:5, fish:3, full:100, digestSec:120 }
  }
};

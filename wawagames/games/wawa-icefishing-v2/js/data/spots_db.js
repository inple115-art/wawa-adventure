/* ==========================================================================
   《와와의 얼음낚시》 v0.7 12개 낚시 포인트 DB (확정 월드맵 final12b 기준, 2026-12-29 15:43 결정)
   - 2:3 세로 월드맵 좌표 (worldmap_final12_pins.json), 연결선 없음, 항상 낮
   - 해금 규칙: 각 지역 3단계 퀘스트(마지막 보스 처치 퀘스트) 완료 보고 시 다음 지역 해금
   - 텐트 단계는 추위 방어·아이스박스 용량용(지역 입장 차단 없음). 최대 T5, 1~2지역은 텐트 없음
   - 지역 id는 10지역 시절 세이브와 호환되도록 기존 장소의 id를 그대로 둔다.
     s6b = 6 세갈래 합류지(신규), s8u = 8 바위 계곡 상류(신규). 기존 s6 = 7 바위 계곡 하류.
   - 얼음 두께·방어: 아이스오거 밸런스 설계안(auger_balance_v07) 수치
   ========================================================================== */
window.ICE_SPOTS_DB = [
  { id:"s1", order:1, reqLv:1, tempC:-5, reqTent:0, mm:34, def:25, mapX:33.2, mapY:90.3, labelSide:"right", npcId:"bear", hasKimura:false, theme:"pier",
    name:{ko:"낚시가게 낚시터", en:"Tackle Shop Pier", ja:"釣具屋の釣り場"},
    desc:{ko:"곰아저씨 낚시가게 앞 잔잔한 얼음 낚시터. 와와가 겨울 얼음낚시를 시작하는 출발점.", en:"Calm frozen fishing pier outside Bear's tackle shop. Where Wawa begins winter ice fishing.", ja:"クマおじさんの釣具屋前の穏やかな氷上釣り場。ワワが冬の氷釣りを始める出発点。"} },
  { id:"s2", order:2, reqLv:4, tempC:-7, reqTent:0, mm:46, def:25, mapX:85.9, mapY:83.0, labelSide:"left", npcId:"penguin", hasKimura:false, theme:"pond",
    name:{ko:"소류지", en:"Small Pond", ja:"小溜池"},
    desc:{ko:"산기슭 오른편의 아담한 얼음 소류지. 펭귄과 어울리며 낚시 감각을 익히는 조용한 연못.", en:"A cozy frozen pond tucked on the lower-right slope. Great for honing your fishing rhythm with Penguin.", ja:"山の麓の右手にある小さな凍った溜池。ペンギンと釣りの感覚を磨く穏やかな池。"} },
  { id:"s3", order:3, reqLv:8, tempC:-10, reqTent:2, mm:56, def:33, mapX:31.9, mapY:68.6, labelSide:"left", npcId:"raccoon", hasKimura:false, theme:"weeds",
    name:{ko:"얼어붙은 수초지대", en:"Frozen Weed Bed", ja:"凍った水草帯"},
    desc:{ko:"갈대와 수초가 얼어붙은 호수 가장자리. 너구리가 산에서 퍼지는 이상 현상 이야기를 들려준다.", en:"Frosted reed edge of the basin where Raccoon shares word of a strange anomaly spreading from the mountain.", ja:"葦と水草が凍りついた湖畔。タヌキから山で起きている異変の話を聞くポイント。"} },
  { id:"s4", order:4, reqLv:12, tempC:-12, reqTent:2, mm:68, def:34, mapX:48.0, mapY:79.0, labelSide:"right", npcId:"otter", hasKimura:false, theme:"reservoir",
    name:{ko:"저수지", en:"Reservoir", ja:"貯水池"},
    desc:{ko:"탁 트인 얼음 저수지 본류. 낚시를 이어 가다 보면 물길 위로 이어지는 수상한 증표가 발견된다.", en:"Wide open frozen reservoir. Fishing these waters uncovers a suspicious token pointing upstream.", ja:"見晴らしの良い氷の貯水池。釣りを進めるうちに川上へ続く怪しい証が見つかる。"} },
  { id:"s5", order:5, reqLv:17, tempC:-15, reqTent:3, mm:78, def:51, mapX:60.5, mapY:61.8, labelSide:"right", npcId:"rabbit", hasKimura:false, theme:"river",
    name:{ko:"굽이 얼음강 하류", en:"Lower Winding Ice River", ja:"蛇行する氷の川・下流"},
    desc:{ko:"저수지와 세갈래 합류지를 잇는 S자 굽이 얼음강 하류. 붉은 눈 물고기의 흔적을 따라 상류로 올라가는 길목.", en:"Lower stretch of the S-curved frozen river linking the reservoir and the three-way confluence. Follow traces of red-eyed fish upstream.", ja:"貯水池と三つ又の合流点を結ぶS字の氷の川の下流。赤い目の魚の痕跡を辿って上流へ向かう道筋。"} },
  { id:"s6b", order:6, reqLv:20, tempC:-16, reqTent:3, mm:88, def:51, mapX:44.0, mapY:54.0, labelSide:"left", npcId:"rabbit", hasKimura:false, theme:"confluence",
    name:{ko:"세갈래 합류지", en:"Three-Way Confluence", ja:"三つ又の合流点"},
    desc:{ko:"세 물줄기가 하나로 모여드는 얼음 합류지. 소용돌이치는 물살 아래로 낯선 물고기 떼가 오간다.", en:"Frozen junction where three streams meet. Strange schools of fish pass beneath the swirling current.", ja:"三つの流れが一つに集まる氷の合流点。渦巻く流れの下を見慣れない魚の群れが行き交う。"} },
  { id:"s6", order:7, reqLv:22, tempC:-18, reqTent:4, mm:98, def:76, mapX:27.3, mapY:43.4, labelSide:"right", npcId:"fox", hasKimura:false, theme:"valley",
    name:{ko:"바위 계곡 하류", en:"Lower Rocky Valley", ja:"岩の渓谷・下流"},
    desc:{ko:"눈 덮인 암벽 사이로 잔잔하게 흐르는 바위 계곡 하류. 거슬러 오를수록 냉기와 이상 현상이 짙어진다.", en:"Calm lower stretch of the frozen stream between snowy granite cliffs. The chill and anomaly intensify upstream.", ja:"雪化粧の岩壁の間を穏やかに流れる岩の渓谷の下流。遡るほど寒気と異変が濃くなる。"} },
  { id:"s8u", order:8, reqLv:25, tempC:-20, reqTent:4, mm:108, def:76, mapX:21.5, mapY:29.5, labelSide:"right", npcId:"fox", hasKimura:false, theme:"valley_upper",
    name:{ko:"바위 계곡 상류", en:"Upper Rocky Valley", ja:"岩の渓谷・上流"},
    desc:{ko:"거센 물살이 바위를 때리는 바위 계곡 상류. 좁고 험한 물길 끝에 바위 호수가 있다.", en:"Rough upper stretch of Rocky Valley where the current batters the rocks. Rocky Lake lies beyond the narrow, rugged stream.", ja:"激しい流れが岩を打つ岩の渓谷の上流。狭く険しい水路の先に岩の湖がある。"} },
  { id:"s7", order:9, reqLv:27, tempC:-22, reqTent:5, mm:118, def:112, mapX:16.0, mapY:17.0, labelSide:"right", npcId:"local_s7", hasKimura:false, theme:"rock_lake",
    name:{ko:"바위 호수", en:"Rocky Lake", ja:"岩の湖"},
    desc:{ko:"거친 암벽에 둘러싸인 산간 호수. 이상 현상을 추적해 온 야영지 조사원들이 캠프를 차리고 있다.", en:"Alpine lake ringed by craggy peaks where Camp Investigators have set up camp to study the anomaly.", ja:"険しい岩壁に囲まれた山間湖。異変を追う野営地の調査員たちが拠点を構えている。"} },
  { id:"s8", order:10, reqLv:33, tempC:-26, reqTent:5, mm:128, def:112, mapX:63.0, mapY:44.0, labelSide:"below", npcId:"local_s10", hasKimura:false, theme:"canyon",
    name:{ko:"빙하 협곡", en:"Glacier Canyon", ja:"氷河峡谷"},
    desc:{ko:"눈보라 호수에서 쏟아진 폭포 아래 얼어붙은 협곡 호수. 반대편 산맥으로 오르는 첫 관문이다.", en:"Frozen canyon lake beneath the waterfall from Blizzard Lake. The gateway up the opposite mountain range.", ja:"吹雪の湖から落ちる滝の下に凍りついた峡谷湖。反対側の山脈へ登る最初の関門。"} },
  { id:"s9", order:11, reqLv:40, tempC:-30, reqTent:5, mm:136, def:161, mapX:70.1, mapY:20.0, labelSide:"left", npcId:"local_s9", hasKimura:false, theme:"blizzard",
    name:{ko:"눈보라 호수", en:"Blizzard Lake", ja:"吹雪の湖"},
    desc:{ko:"고지대 능선 위의 거센 눈보라 호수. 호수 너머 산봉우리 속에 얼음 동굴 입구가 입을 벌리고 있다.", en:"Windswept high-altitude lake. Beyond its frozen expanse lies the entrance to the Ice Cave.", ja:"高地の稜線上に広がる吹雪の湖。湖の奥の岩峰に氷の洞窟の入口が口を開けている。"} },
  { id:"s10", order:12, reqLv:46, tempC:-34, reqTent:5, mm:146, def:178, mapX:81.0, mapY:11.0, labelSide:"left", npcId:"local_s10", hasKimura:false, theme:"cave",
    name:{ko:"얼음 동굴", en:"Ice Cave", ja:"氷の洞窟"},
    desc:{ko:"눈보라 호수 안쪽 깊숙한 지하 빙하 동굴. 이상 현상의 기운이 가장 짙게 감도는 최심부다.", en:"Deep subterranean ice cavern behind Blizzard Lake, where the aura of the anomaly is strongest.", ja:"吹雪の湖の奥深くにある地下氷洞窟。異変の気配が最も濃く漂う最深部。"} }
];

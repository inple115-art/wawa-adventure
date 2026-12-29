/* ==========================================================================
   《와와의 얼음낚시》 v0.7 63어종 DB (현실 냉수·민물 60종 + 개그 대박 3종)
   - 제외 19종(해수·판타지·온수어) 삭제, 신규 냉수·얼음낚시 16종 추가
   - 전 10개 지역 보스(붉은 눈 돌연변이) 배치 완료
   ========================================================================== */
window.ICE_FISH_DB = (function () {
  const LIST = [
  {
    "id": "smelt",
    "lv": 1,
    "spots": [
      "s1"
    ],
    "type": "normal",
    "time": "all",
    "avgCm": 12,
    "baseGold": 18,
    "baseExp": 12,
    "sil": "small",
    "spriteKey": "smelt",
    "palette": [
      "#b8d8e8",
      "#eef8ff",
      "#7ea8c4"
    ],
    "name": {
      "ko": "빙어",
      "en": "Pond Smelt",
      "ja": "ワカサギ"
    },
    "desc": {
      "ko": "겨울 얼음낚시의 대표 작은 은빛 물고기. (평균 12cm)",
      "en": "Classic silver winter ice-fishing smelt. (Avg 12cm)",
      "ja": "冬の氷釣りを代表する銀色の小魚。(平均12cm)"
    }
  },
  {
    "id": "minnow",
    "lv": 3,
    "spots": [
      "s1",
      "s2"
    ],
    "type": "normal",
    "time": "day",
    "avgCm": 14,
    "baseGold": 24,
    "baseExp": 15,
    "sil": "small",
    "spriteKey": "minnow",
    "palette": [
      "#8ea48c",
      "#dce6d8",
      "#60785e"
    ],
    "name": {
      "ko": "피래미",
      "en": "Pale Chub",
      "ja": "オイカワ"
    },
    "desc": {
      "ko": "맑은 낮 수면 아래를 재빠르게 헤엄치는 민물고기. (평균 14cm)",
      "en": "Nimble daytime freshwater chub. (Avg 14cm)",
      "ja": "昼の澄んだ水面を素早く泳ぐ川魚。(平均14cm)"
    }
  },
  {
    "id": "sleeper",
    "lv": 4,
    "spots": [
      "s1",
      "s2"
    ],
    "type": "normal",
    "time": "night",
    "avgCm": 15,
    "baseGold": 30,
    "baseExp": 18,
    "sil": "small",
    "spriteKey": "sleeper",
    "palette": [
      "#7a6248",
      "#c4ae8c",
      "#4e3c28"
    ],
    "name": {
      "ko": "동사리",
      "en": "Korean Dark Sleeper",
      "ja": "ドンコ"
    },
    "desc": {
      "ko": "밤에 바위 바닥에서 활발히 움직이는 먹보 어종. (평균 15cm)",
      "en": "Nocturnal bottom-dwelling freshwater sleeper. (Avg 15cm)",
      "ja": "夜に岩陰で活発になる底生魚。(平均15cm)"
    }
  },
  {
    "id": "coreoperca",
    "lv": 6,
    "spots": [
      "s2",
      "s3"
    ],
    "type": "normal",
    "time": "day",
    "avgCm": 18,
    "baseGold": 42,
    "baseExp": 24,
    "sil": "mid",
    "spriteKey": "coreoperca",
    "palette": [
      "#6b8e58",
      "#cfd8a8",
      "#3f5c34"
    ],
    "name": {
      "ko": "꺽지",
      "en": "Korean Perch",
      "ja": "コウライオヤニラミ"
    },
    "desc": {
      "ko": "아가미에 선명한 눈알 무늬가 있는 텃세 강한 어종. (평균 18cm)",
      "en": "Territorial perch with distinct gill spots. (Avg 18cm)",
      "ja": "エラに目玉模様がある縄張り意識の強い魚。(平均18cm)"
    }
  },
  {
    "id": "h_white_smelt",
    "lv": 6,
    "spots": [
      "s1"
    ],
    "type": "hidden",
    "time": "all",
    "avgCm": 16,
    "baseGold": 180,
    "baseExp": 75,
    "sil": "small",
    "spriteKey": "h_white_smelt",
    "palette": [
      "#e8f6ff",
      "#ffffff",
      "#98d4f0"
    ],
    "name": {
      "ko": "백빙어",
      "en": "Albino Ice Smelt",
      "ja": "白ワカサギ"
    },
    "desc": {
      "ko": "【1번 희귀】 눈처럼 순백으로 빛나는 희귀 빙어. (평균 16cm)",
      "en": "[Spot 1 Rare] Pure snow-white rare smelt. (Avg 16cm)",
      "ja": "【1番レア】雪のように純白に輝く希少ワカサギ。(平均16cm)"
    }
  },
  {
    "id": "boss_s1_frost_smelt",
    "lv": 7,
    "spots": [
      "s1"
    ],
    "type": "boss",
    "time": "all",
    "avgCm": 28,
    "baseGold": 220,
    "baseExp": 90,
    "sil": "mid",
    "spriteKey": "boss_s1_frost_smelt",
    "palette": [
      "#7fa9c6",
      "#eef8ff",
      "#9fd0ea"
    ],
    "name": {
      "ko": "서리 대왕빙어",
      "en": "Frost Giant Smelt",
      "ja": "霜の大王ワカサギ"
    },
    "desc": {
      "ko": "낚시 가게 앞 나루터의 보스. 보통 빙어보다 훨씬 묵직한 몸으로 얼음 결정 지느러미를 펼치는 은청빛 대왕빙어. (평균 28cm)",
      "en": "Boss of the Shopfront Pier. A silver-blue giant smelt, far heavier than a common smelt, spreading ice-crystal fins. (Avg 28cm)",
      "ja": "釣具店前の桟橋のボス。普通のワカサギよりずっと重厚な体で、氷の結晶のひれを広げる銀青色の大王ワカサギ。(平均28cm)"
    }
  },
  {
    "id": "yellow_perch",
    "lv": 8,
    "spots": [
      "s2",
      "s3"
    ],
    "type": "normal",
    "time": "day",
    "avgCm": 26,
    "baseGold": 72,
    "baseExp": 38,
    "sil": "small",
    "spriteKey": "yellow_perch",
    "palette": [
      "#d6a828",
      "#3b421c",
      "#d44a20"
    ],
    "name": {
      "ko": "노랑농어",
      "en": "Yellow Perch",
      "ja": "イエローパーチ"
    },
    "desc": {
      "ko": "선명한 황금빛 몸통에 짙은 세로 줄무늬와 주황색 지느러미를 지닌 인기 얼음낚시 어종.",
      "en": "Bright golden-yellow schooling fish with bold dark vertical bars and reddish-orange lower fins.",
      "ja": "鮮やかな黄金の体に濃い縦縞とオレンジ色のヒレを持つ人気の氷釣り魚。"
    }
  },
  {
    "id": "catfish",
    "lv": 9,
    "spots": [
      "s2",
      "s3"
    ],
    "type": "normal",
    "time": "night",
    "avgCm": 42,
    "baseGold": 82,
    "baseExp": 42,
    "sil": "mid",
    "spriteKey": "catfish",
    "palette": [
      "#4c5042",
      "#a8a48c",
      "#2e3228"
    ],
    "name": {
      "ko": "메기",
      "en": "Amur Catfish",
      "ja": "ナマズ"
    },
    "desc": {
      "ko": "긴 수염으로 밤물 속 먹이를 찾는 묵직한 바닥 어종. (평균 42cm)",
      "en": "Whiskered nocturnal ambush catfish. (Avg 42cm)",
      "ja": "長いヒゲで夜に獲物を探す底魚。(平均42cm)"
    }
  },
  {
    "id": "crucian",
    "lv": 9,
    "spots": [
      "s2",
      "s3"
    ],
    "type": "normal",
    "time": "all",
    "avgCm": 24,
    "baseGold": 82,
    "baseExp": 42,
    "sil": "mid",
    "spriteKey": "crucian_carp",
    "palette": [
      "#a88c52",
      "#e8d8a0",
      "#7a6234"
    ],
    "name": {
      "ko": "붕어",
      "en": "Crucian Carp",
      "ja": "フナ"
    },
    "desc": {
      "ko": "30cm를 넘기면 진짜 월척이라 불리는 낚시꾼의 로망. (평균 24cm)",
      "en": "Beloved carp; over 30cm is a true trophy. (Avg 24cm)",
      "ja": "30cm超えで尺ブナと呼ばれる釣り人の憧れ。(平均24cm)"
    }
  },
  {
    "id": "frozen_bungeo",
    "lv": 10,
    "spots": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10"
    ],
    "type": "jackpot",
    "time": "all",
    "avgCm": 22,
    "baseGold": 1250,
    "baseExp": 340,
    "sil": "weird",
    "spriteKey": "frozen_bungeoppang",
    "palette": [
      "#d49844",
      "#f2cc80",
      "#8c5a20"
    ],
    "name": {
      "ko": "얼어붙은 붕어빵 (대박)",
      "en": "Frozen Bungeoppang (Jackpot)",
      "ja": "凍ったたい焼き (大当たり)"
    },
    "desc": {
      "ko": "누가 얼음 속에 빠뜨린 걸까? 바삭하게 언 와와표 대박! (평균 22cm)",
      "en": "Who dropped this in the ice? Crispy frozen Wawa jackpot! (Avg 22cm)",
      "ja": "誰が落とした？サクサクに凍ったワワ印の大当たり！(平均22cm)"
    }
  },
  {
    "id": "h_gold_minnow",
    "lv": 10,
    "spots": [
      "s2"
    ],
    "type": "hidden",
    "time": "day",
    "avgCm": 18,
    "baseGold": 280,
    "baseExp": 115,
    "sil": "small",
    "spriteKey": "h_gold_minnow",
    "palette": [
      "#f2c848",
      "#fff4b0",
      "#c88c18"
    ],
    "name": {
      "ko": "황금 피래미",
      "en": "Golden Pale Chub",
      "ja": "黄金オイカワ"
    },
    "desc": {
      "ko": "【2번 희귀】 햇살을 머금은 듯 황금빛으로 반짝이는 피래미. (평균 18cm)",
      "en": "[Spot 2 Rare] Sun-kissed golden chub. (Avg 18cm)",
      "ja": "【2番レア】陽光を纏う黄金のオイカワ。(平均18cm)"
    }
  },
  {
    "id": "crappie",
    "lv": 10,
    "spots": [
      "s2",
      "s3",
      "s4"
    ],
    "type": "normal",
    "time": "all",
    "avgCm": 28,
    "baseGold": 88,
    "baseExp": 46,
    "sil": "small",
    "spriteKey": "crappie",
    "palette": [
      "#7e8a6b",
      "#b8bfa4",
      "#2c3326"
    ],
    "name": {
      "ko": "크래피",
      "en": "Crappie",
      "ja": "クラッピー"
    },
    "desc": {
      "ko": "납작하고 넓은 몸에 얼룩무늬가 흩뿌려진 팬피시. 겨울철 무리 지어 유영한다.",
      "en": "Deep-bodied speckled panfish that schools beneath winter ice around weeds and drop-offs.",
      "ja": "平たく広い体にまだら模様が散るパンフィッシュ。冬は群れで泳ぐ。"
    }
  },
  {
    "id": "bullhead",
    "lv": 11,
    "spots": [
      "s3",
      "s4"
    ],
    "type": "normal",
    "time": "night",
    "avgCm": 22,
    "baseGold": 110,
    "baseExp": 56,
    "sil": "mid",
    "spriteKey": "bullhead",
    "palette": [
      "#8e7838",
      "#d4c278",
      "#5c4a20"
    ],
    "name": {
      "ko": "빠가사리",
      "en": "Korean Bullhead",
      "ja": "ギギ"
    },
    "desc": {
      "ko": "잡히면 '빠각빠각' 소리를 내는 노란빛 야행성 물고기. (평균 22cm)",
      "en": "Yellowish nocturnal bullhead that grunts when caught. (Avg 22cm)",
      "ja": "釣り上げると鳴く夜行性の魚。(平均22cm)"
    }
  },
  {
    "id": "h_silk_carp",
    "lv": 11,
    "spots": [
      "s2",
      "s3"
    ],
    "type": "hidden",
    "time": "all",
    "avgCm": 32,
    "baseGold": 320,
    "baseExp": 135,
    "sil": "mid",
    "spriteKey": "h_silk_carp",
    "palette": [
      "#e85848",
      "#fff4e8",
      "#d89838"
    ],
    "name": {
      "ko": "비단 붕어",
      "en": "Brocade Crucian",
      "ja": "錦ブナ"
    },
    "desc": {
      "ko": "햇살 호수가의 보스. 홍백 비단 무늬를 두르고 호숫가를 지키는 비단 붕어. (평균 32cm)",
      "en": "Boss of the Sunlit Lakeshore. A brocade crucian guarding the shore in crimson-and-white patterns. (Avg 32cm)",
      "ja": "日差し湖畔のボス。紅白の錦模様をまとい、湖畔を守る錦ブナ。(平均32cm)"
    }
  },
  {
    "id": "snakehead",
    "lv": 12,
    "spots": [
      "s3",
      "s4"
    ],
    "type": "normal",
    "time": "day",
    "avgCm": 72,
    "baseGold": 125,
    "baseExp": 62,
    "sil": "large",
    "spriteKey": "snakehead",
    "palette": [
      "#4c5a3c",
      "#b8c098",
      "#2c3822"
    ],
    "name": {
      "ko": "가물치",
      "en": "Northern Snakehead",
      "ja": "ライギョ"
    },
    "desc": {
      "ko": "1m를 넘기면 괴물로 불리는 얼음 밑 최상위 포식자. (평균 72cm)",
      "en": "Ferocious apex ambush predator; 100cm+ is monstrous. (Avg 72cm)",
      "ja": "1m超えは怪物級の獰猛な捕食者。(平均72cm)"
    }
  },
  {
    "id": "walleye",
    "lv": 12,
    "spots": [
      "s2",
      "s4"
    ],
    "type": "normal",
    "time": "night",
    "avgCm": 52,
    "baseGold": 115,
    "baseExp": 58,
    "sil": "medium",
    "spriteKey": "walleye",
    "palette": [
      "#8b7a38",
      "#c9b458",
      "#1e1810"
    ],
    "name": {
      "ko": "월아이",
      "en": "Walleye",
      "ja": "ウォールアイ"
    },
    "desc": {
      "ko": "어둠 속에서 빛을 반사하는 유리 같은 눈을 지닌 북미 대표 야행성 얼음낚시 어종.",
      "en": "Iconic nocturnal ice-fishing predator with glassy light-reflecting eyes and a white lower tail tip.",
      "ja": "暗闇で光を反射するガラスのような目を持つ北米定番の夜行性氷釣り魚。"
    }
  },
  {
    "id": "bluegill",
    "lv": 13,
    "spots": [
      "s2",
      "s4"
    ],
    "type": "normal",
    "time": "day",
    "avgCm": 20,
    "baseGold": 138,
    "baseExp": 68,
    "sil": "small",
    "spriteKey": "bluegill",
    "palette": [
      "#4c6c84",
      "#d49844",
      "#2e4458"
    ],
    "name": {
      "ko": "블루길",
      "en": "Bluegill",
      "ja": "ブルーギル"
    },
    "desc": {
      "ko": "둥글납작한 몸매로 낮에 떼 지어 몰려드는 녀석. (평균 20cm)",
      "en": "Flat-bodied panfish that schools aggressively by day. (Avg 20cm)",
      "ja": "昼間に群れで食いつく丸い体型の魚。(平均20cm)"
    }
  },
  {
    "id": "boss_s2_gold_mirror",
    "lv": 13,
    "spots": [
      "s2"
    ],
    "type": "boss",
    "time": "all",
    "avgCm": 62,
    "baseGold": 420,
    "baseExp": 175,
    "sil": "large",
    "spriteKey": "boss_s2_gold_mirror",
    "palette": [
      "#c4963a",
      "#e8c878",
      "#8a5a22"
    ],
    "name": {
      "ko": "금빛 향어",
      "en": "Golden Mirror Carp",
      "ja": "金色カガミゴイ"
    },
    "desc": {
      "ko": "【3번 희귀】 큰 금빛 거울비늘이 빛을 받아 번쩍이는 수초지대의 금빛 향어. (평균 62cm)",
      "en": "[Spot 3 Rare] Golden mirror carp of the weed bed, its large golden mirror scales flashing in the light. (Avg 62cm)",
      "ja": "【3番レア】大きな金色の鏡鱗が光を受けて輝く、水草帯の金色カガミゴイ。(平均62cm)"
    }
  },
  {
    "id": "barbel",
    "lv": 14,
    "spots": [
      "s4",
      "s5"
    ],
    "type": "normal",
    "time": "all",
    "avgCm": 38,
    "baseGold": 138,
    "baseExp": 68,
    "sil": "mid",
    "spriteKey": "barbel",
    "palette": [
      "#9ea89e",
      "#dce4dc",
      "#6c786c"
    ],
    "name": {
      "ko": "누치",
      "en": "Barbel Steed",
      "ja": "ニゴイ"
    },
    "desc": {
      "ko": "힘이 좋아 릴을 꽤 당기게 만드는 날렵한 중형어. (평균 38cm)",
      "en": "Strong-fighting slender freshwater steed. (Avg 38cm)",
      "ja": "引きが強く手応えのある中型魚。(平均38cm)"
    }
  },
  {
    "id": "boss_s3_moss_crucian",
    "lv": 14,
    "spots": [
      "s3"
    ],
    "type": "boss",
    "time": "all",
    "avgCm": 52,
    "baseGold": 480,
    "baseExp": 200,
    "sil": "large",
    "spriteKey": "boss_s3_moss_crucian",
    "palette": [
      "#b08a3e",
      "#f0dca0",
      "#4a7c36"
    ],
    "name": {
      "ko": "이끼 대물붕어",
      "en": "Mossy Giant Crucian",
      "ja": "苔むした大物ブナ"
    },
    "desc": {
      "ko": "얼어붙은 수초지대의 보스. 수초를 이끼처럼 두른 묵직한 5짜급 토종 대물붕어. (평균 52cm)",
      "en": "Boss of the Frozen Weed Bed. A heavy native crucian over 50cm, draped in water weeds like moss. (Avg 52cm)",
      "ja": "凍った水草帯のボス。水草を苔のようにまとった重厚な尺半級の在来大物ブナ。(平均52cm)"
    }
  },
  {
    "id": "bass",
    "lv": 16,
    "spots": [
      "s4",
      "s7"
    ],
    "type": "normal",
    "time": "day",
    "avgCm": 36,
    "baseGold": 195,
    "baseExp": 96,
    "sil": "mid",
    "spriteKey": "bass",
    "palette": [
      "#4e7442",
      "#c8d8b0",
      "#304c28"
    ],
    "name": {
      "ko": "배스",
      "en": "Largemouth Bass",
      "ja": "ブラックバス"
    },
    "desc": {
      "ko": "거친 입질과 화끈한 바늘털이로 유명한 스포츠 피쉬. (평균 36cm)",
      "en": "Hard-hitting sport fish famous for fierce strikes. (Avg 36cm)",
      "ja": "激しい引きで人気のスポーツフィッシュ。(平均36cm)"
    }
  },
  {
    "id": "mirror_carp",
    "lv": 17,
    "spots": [
      "s4"
    ],
    "type": "normal",
    "time": "all",
    "avgCm": 48,
    "baseGold": 220,
    "baseExp": 112,
    "sil": "large",
    "spriteKey": "mirror_carp",
    "palette": [
      "#9c7648",
      "#e2c898",
      "#6e4e2a"
    ],
    "name": {
      "ko": "향어",
      "en": "Mirror Carp",
      "ja": "カガミゴイ"
    },
    "desc": {
      "ko": "체고가 높고 육중한 무게감으로 낚싯대를 휘게 만든다. (평균 48cm)",
      "en": "Deep-bodied heavy carp that bends rods hard. (Avg 48cm)",
      "ja": "体高が高く重厚な引きを誇る大型鯉。(平均48cm)"
    }
  },
  {
    "id": "boss_s4_silver_carp",
    "lv": 18,
    "spots": [
      "s4"
    ],
    "type": "boss",
    "time": "all",
    "avgCm": 78,
    "baseGold": 620,
    "baseExp": 250,
    "sil": "large",
    "spriteKey": "boss_s4_silver_carp",
    "palette": [
      "#b8bcc0",
      "#ece6d4",
      "#7a7e84"
    ],
    "name": {
      "ko": "은빛 대두어",
      "en": "Silver Bighead Carp",
      "ja": "銀色ハクレン"
    },
    "desc": {
      "ko": "【4번 희귀】 넓은 은빛 몸으로 저수지 깊은 물을 가르는 희귀 대두어. (평균 78cm)",
      "en": "[Spot 4 Rare] Rare silver bighead carp cutting through deep reservoir waters. (Avg 78cm)",
      "ja": "【4番レア】広い銀色の体で貯水池の深い水を裂く希少ハクレン。(平均78cm)"
    }
  },
  {
    "id": "sky_gazer",
    "lv": 18,
    "spots": [
      "s5"
    ],
    "type": "normal",
    "time": "day",
    "avgCm": 34,
    "baseGold": 240,
    "baseExp": 120,
    "sil": "mid",
    "spriteKey": "sky_gazer",
    "palette": [
      "#8ea4b8",
      "#dce8f2",
      "#566c80"
    ],
    "name": {
      "ko": "끄리",
      "en": "Korean Piscivorous Chub",
      "ja": "ハス"
    },
    "desc": {
      "ko": "입이 뾰족하고 사냥 본능이 강한 낮 시간의 추격자. (평균 34cm)",
      "en": "Swift daytime predator with a sharp jaw. (Avg 34cm)",
      "ja": "鋭い口で獲物を追う昼のハンター。(平均34cm)"
    }
  },
  {
    "id": "cisco",
    "lv": 18,
    "spots": [
      "s4",
      "s7"
    ],
    "type": "normal",
    "time": "day",
    "avgCm": 34,
    "baseGold": 180,
    "baseExp": 88,
    "sil": "medium",
    "spriteKey": "cisco",
    "palette": [
      "#6a889e",
      "#c8dae6",
      "#2b3d4a"
    ],
    "name": {
      "ko": "시스코",
      "en": "Cisco",
      "ja": "シスコ"
    },
    "desc": {
      "ko": "호수 청어라고도 불리는 날렵한 은빛 냉수어. 맑고 차가운 호수의 중층을 빠르게 누빈다.",
      "en": "Streamlined silver lake herring that darts swiftly through chilly mid-depth lake waters.",
      "ja": "湖ニシンとも呼ばれる細身の銀色冷水魚。澄んだ冷たい湖の中層を素早く泳ぐ。"
    }
  },
  {
    "id": "h_gold_perch",
    "lv": 19,
    "spots": [
      "s4"
    ],
    "type": "hidden",
    "time": "all",
    "avgCm": 24,
    "baseGold": 700,
    "baseExp": 285,
    "sil": "mid",
    "spriteKey": "h_gold_perch",
    "palette": [
      "#b8242e",
      "#f0585e",
      "#5e1018"
    ],
    "name": {
      "ko": "붉은 꺽지",
      "en": "Crimson Perch",
      "ja": "紅オヤニラミ"
    },
    "desc": {
      "ko": "저수지 중앙의 보스. 진홍빛 몸에 어두운 붉은 줄무늬를 두르고 바위틈 깊은 곳을 지키는 붉은 꺽지. (평균 24cm)",
      "en": "Boss of the Reservoir Center. A crimson perch with dark red bands guarding the deep rock crevices. (Avg 24cm)",
      "ja": "貯水池中央のボス。深紅の体に暗い赤の縞をまとい、岩の裂け目の奥を守る紅オヤニラミ。(平均24cm)"
    }
  },
  {
    "id": "dace",
    "lv": 20,
    "spots": [
      "s5",
      "s6"
    ],
    "type": "normal",
    "time": "day",
    "avgCm": 38,
    "baseGold": 280,
    "baseExp": 142,
    "sil": "mid",
    "spriteKey": "dace",
    "palette": [
      "#a87c44",
      "#e8c88c",
      "#784e22"
    ],
    "name": {
      "ko": "황어",
      "en": "Big-scaled Redfin",
      "ja": "ウグイ"
    },
    "desc": {
      "ko": "붉은 혼인색이 번뜩이는 튼튼한 중대형 어종. (평균 38cm)",
      "en": "Sturdy red-striped dace built for icy currents. (Avg 38cm)",
      "ja": "赤い婚姻色が映えるたくましい魚。(平均38cm)"
    }
  },
  {
    "id": "lake_whitefish",
    "lv": 20,
    "spots": [
      "s4",
      "s7"
    ],
    "type": "normal",
    "time": "all",
    "avgCm": 48,
    "baseGold": 215,
    "baseExp": 102,
    "sil": "medium",
    "spriteKey": "lake_whitefish",
    "palette": [
      "#9aa6ad",
      "#dce4e8",
      "#4a545c"
    ],
    "name": {
      "ko": "호수흰살연어",
      "en": "Lake Whitefish",
      "ja": "レイクホワイトフィッシュ"
    },
    "desc": {
      "ko": "차가운 호수 바닥층을 회유하는 은백색 냉수어. 담백한 흰살과 깔끔한 손맛이 특징.",
      "en": "Sleek silvery-white cold-water fish that cruises deep frozen lake bottoms.",
      "ja": "冷たい湖の底層を回遊する銀白色の冷水魚。引きが軽快で人気が高い。"
    }
  },
  {
    "id": "cherry_salmon",
    "lv": 21,
    "spots": [
      "s5",
      "s6"
    ],
    "type": "normal",
    "time": "day",
    "avgCm": 26,
    "baseGold": 300,
    "baseExp": 152,
    "sil": "mid",
    "spriteKey": "cherry_salmon",
    "palette": [
      "#6e9eb8",
      "#e8d8cc",
      "#d86858"
    ],
    "name": {
      "ko": "산천어",
      "en": "Cherry Salmon",
      "ja": "ヤマメ"
    },
    "desc": {
      "ko": "옆구리의 선명한 파마크 무늬가 아름다운 계곡의 보석. (평균 26cm)",
      "en": "Jewel of cold mountain streams with vivid parr marks. (Avg 26cm)",
      "ja": "美しいパーマークを持つ渓流の宝石。(平均26cm)"
    }
  },
  {
    "id": "brook_trout",
    "lv": 21,
    "spots": [
      "s5",
      "s6"
    ],
    "type": "normal",
    "time": "day",
    "avgCm": 36,
    "baseGold": 240,
    "baseExp": 110,
    "sil": "medium",
    "spriteKey": "brook_trout",
    "palette": [
      "#3f4f38",
      "#d14c2a",
      "#f0e8d8"
    ],
    "name": {
      "ko": "곤들매기",
      "en": "Brook Trout",
      "ja": "ブルックトラウト"
    },
    "desc": {
      "ko": "등의 물결무늬와 주황색 지느러미 앞쪽 흰 테두리가 아름다운 맑은 계류의 보석.",
      "en": "Jewel of cold mountain streams with olive marbling, red flank spots, and white-edged orange fins.",
      "ja": "背の虫食い模様と白く縁取られた橙色のヒレが美しい清流の宝石。"
    }
  },
  {
    "id": "h_crimson_salmon",
    "lv": 22,
    "spots": [
      "s5"
    ],
    "type": "hidden",
    "time": "all",
    "avgCm": 34,
    "baseGold": 880,
    "baseExp": 360,
    "sil": "mid",
    "spriteKey": "h_crimson_salmon",
    "palette": [
      "#d83848",
      "#ffd0d4",
      "#901828"
    ],
    "name": {
      "ko": "붉은 산천어",
      "en": "Crimson Cherry Salmon",
      "ja": "紅ヤマメ"
    },
    "desc": {
      "ko": "【5번 희귀】 단풍처럼 붉게 타오르는 절벽 아래 환상어. (평균 34cm)",
      "en": "[Spot 5 Rare] Autumn-crimson phantom cherry salmon. (Avg 34cm)",
      "ja": "【5番レア】紅葉のように紅く燃える幻のヤマメ。(平均34cm)"
    }
  },
  {
    "id": "brown_trout",
    "lv": 22,
    "spots": [
      "s5",
      "s6"
    ],
    "type": "normal",
    "time": "all",
    "avgCm": 50,
    "baseGold": 265,
    "baseExp": 120,
    "sil": "medium",
    "spriteKey": "brown_trout",
    "palette": [
      "#a87632",
      "#d6ad60",
      "#b83b24"
    ],
    "name": {
      "ko": "브라운송어",
      "en": "Brown Trout",
      "ja": "ブラウントラウト"
    },
    "desc": {
      "ko": "황갈색 몸통에 검은 점과 붉은 점이 어우러진 경계심 강한 계곡·강의 명물 송어.",
      "en": "Wary golden-bronze river trout adorned with black spots and red spots ringed in pale halos.",
      "ja": "黄褐色の体に黒点と赤い斑点が映える、警戒心の強い川と渓谷の名物トラウト。"
    }
  },
  {
    "id": "boss_s5_black_salmon",
    "lv": 23,
    "spots": [
      "s5"
    ],
    "type": "boss",
    "time": "day",
    "avgCm": 48,
    "baseGold": 980,
    "baseExp": 400,
    "sil": "mid",
    "spriteKey": "boss_s5_black_salmon",
    "palette": [
      "#33486a",
      "#9fb2c8",
      "#b8202c"
    ],
    "name": {
      "ko": "흑비늘 왕산천어",
      "en": "Blackscale King Masu",
      "ja": "黒鱗の王ヤマメ"
    },
    "desc": {
      "ko": "바위 계곡의 보스. 검푸른 비늘에 진홍빛 무늬가 선명한 계곡 최상위 포식자. (평균 48cm)",
      "en": "Boss of the Rocky Valley. The valley's apex predator, with dark blue-black scales and vivid crimson markings. (Avg 48cm)",
      "ja": "岩の渓谷のボス。黒ずんだ青い鱗に深紅の模様が鮮やかな、渓谷の頂点捕食者。(平均48cm)"
    }
  },
  {
    "id": "mandarin",
    "lv": 24,
    "spots": [
      "s5",
      "s6"
    ],
    "type": "normal",
    "time": "night",
    "avgCm": 35,
    "baseGold": 390,
    "baseExp": 195,
    "sil": "mid",
    "spriteKey": "mandarin_fish",
    "palette": [
      "#b89448",
      "#e8d490",
      "#6c5220"
    ],
    "name": {
      "ko": "쏘가리",
      "en": "Golden Mandarin Fish",
      "ja": "コウライケツギョ"
    },
    "desc": {
      "ko": "민물의 제왕! 50cm를 넘기면 전설급 대물로 친다. (평균 35cm)",
      "en": "King of freshwater; 50cm+ is legendary. (Avg 35cm)",
      "ja": "淡水魚の王者。50cm超えは伝説級。(平均35cm)"
    }
  },
  {
    "id": "snow_rabbit",
    "lv": 24,
    "spots": [
      "s6"
    ],
    "type": "jackpot",
    "time": "all",
    "avgCm": 38,
    "baseGold": 950,
    "baseExp": 280,
    "sil": "weird",
    "spriteKey": "snow_rabbit",
    "palette": [
      "#eef4f8",
      "#ffffff",
      "#f4a8b8"
    ],
    "name": {
      "ko": "눈토끼 (대박)",
      "en": "Snow Rabbit (Jackpot)",
      "ja": "雪ウサギ (大当たり)"
    },
    "desc": {
      "ko": "얼음 구멍에서 갑자기 튀어나온 행운의 대박 손님! (평균 38cm)",
      "en": "A lucky surprise jackpot popping out of the hole! (Avg 38cm)",
      "ja": "氷穴から飛び出す幸運の大当たりゲスト！(平均38cm)"
    }
  },
  {
    "id": "lenok",
    "lv": 25,
    "spots": [
      "s6",
      "s7"
    ],
    "type": "normal",
    "time": "day",
    "avgCm": 40,
    "baseGold": 430,
    "baseExp": 215,
    "sil": "mid",
    "spriteKey": "lenok",
    "palette": [
      "#6a7868",
      "#d4c8b0",
      "#445044"
    ],
    "name": {
      "ko": "열목어",
      "en": "Lenok Trout",
      "ja": "コクチマス"
    },
    "desc": {
      "ko": "찬물에서만 사는 빙하기의 유물. 붉은 반점이 은은하다. (평균 40cm)",
      "en": "Ice-age coldwater relic speckled with subtle spots. (Avg 40cm)",
      "ja": "冷水域にのみ生息する氷河期の生き残り。(平均40cm)"
    }
  },
  {
    "id": "burbot",
    "lv": 26,
    "spots": [
      "s5",
      "s7",
      "s8"
    ],
    "type": "normal",
    "time": "night",
    "avgCm": 62,
    "baseGold": 360,
    "baseExp": 158,
    "sil": "large",
    "spriteKey": "burbot",
    "palette": [
      "#6e6840",
      "#a89e68",
      "#2c2a1a"
    ],
    "name": {
      "ko": "모오케",
      "en": "Burbot",
      "ja": "カワメンタイ"
    },
    "desc": {
      "ko": "유일한 순수 민물 대구과 어종. 한겨울 얼음 아래 밤에 활발히 먹이 활동을 한다.",
      "en": "The only true freshwater cod—mottled, eel-like, with a chin barbel, thriving under winter ice at night.",
      "ja": "唯一の純淡水タラ科魚類。真冬の氷の下、夜間に活発にエサを追う。"
    }
  },
  {
    "id": "boss_s6_rock_catfish",
    "lv": 27,
    "spots": [
      "s6"
    ],
    "type": "boss",
    "time": "all",
    "avgCm": 96,
    "baseGold": 1280,
    "baseExp": 520,
    "sil": "large",
    "spriteKey": "boss_s6_rock_catfish",
    "palette": [
      "#7d8288",
      "#b8bcc2",
      "#4a4e54"
    ],
    "name": {
      "ko": "바위메기",
      "en": "Rock Catfish",
      "ja": "イワナマズ"
    },
    "desc": {
      "ko": "【6번 희귀】 돌빛 회색 몸에 바위 같은 얼룩 무늬를 두르고 붉은 바위 계곡 바닥에 숨는 돌빛 얼룩 바위메기. (평균 96cm)",
      "en": "[Spot 6 Rare] Stone-mottled rock catfish with a stone-gray body and rocky patches, hiding on the Red Rock Valley floor. (Avg 96cm)",
      "ja": "【6番レア】石のような灰色の体に岩模様のまだらをまとい、赤い岩の渓谷の底に潜むイワナマズ。(平均96cm)"
    }
  },
  {
    "id": "tiger_trout",
    "lv": 27,
    "spots": [
      "s6",
      "s7"
    ],
    "type": "hidden",
    "time": "day",
    "avgCm": 46,
    "baseGold": 460,
    "baseExp": 195,
    "sil": "medium",
    "spriteKey": "tiger_trout",
    "palette": [
      "#c48628",
      "#2e2012",
      "#e6b84c"
    ],
    "name": {
      "ko": "타이거송어",
      "en": "Tiger Trout",
      "ja": "タイガートラウト"
    },
    "desc": {
      "ko": "브라운송어와 곤들매기 사이에서 드물게 태어나는 호랑이 줄무늬의 희귀 교잡 송어.",
      "en": "Rare sterile hybrid of brown and brook trout wearing bold labyrinthine tiger stripes.",
      "ja": "ブラウンとブルックの稀少な交雑種。全身を覆う大胆な虎模様が目を引く。"
    }
  },
  {
    "id": "arctic_grayling",
    "lv": 28,
    "spots": [
      "s6",
      "s8"
    ],
    "type": "normal",
    "time": "day",
    "avgCm": 42,
    "baseGold": 395,
    "baseExp": 172,
    "sil": "medium",
    "spriteKey": "arctic_grayling",
    "palette": [
      "#6e829c",
      "#9c78b8",
      "#4aa8c8"
    ],
    "name": {
      "ko": "북극살기",
      "en": "Arctic Grayling",
      "ja": "アークティックグレイリング"
    },
    "desc": {
      "ko": "무지갯빛 반점이 수놓아진 거대한 돛 모양 등지느러미로 유명한 극지 청정수 어종.",
      "en": "Famous for its towering sail-like dorsal fin dotted with iridescent turquoise, violet, and crimson.",
      "ja": "虹色の斑点が並ぶ巨大な帆のような背ビレで有名な極地清流の魚。"
    }
  },
  {
    "id": "carp",
    "lv": 29,
    "spots": [
      "s4",
      "s7"
    ],
    "type": "normal",
    "time": "all",
    "avgCm": 62,
    "baseGold": 520,
    "baseExp": 275,
    "sil": "large",
    "spriteKey": "carp",
    "palette": [
      "#9c7c48",
      "#e2cfa0",
      "#6c5024"
    ],
    "name": {
      "ko": "잉어",
      "en": "Common Carp",
      "ja": "コイ"
    },
    "desc": {
      "ko": "묵직한 체급으로 릴을 거칠게 끌어내리는 호수의 터줏대감. (평균 62cm)",
      "en": "Heavyweight lake veteran that tests your drag. (Avg 62cm)",
      "ja": "ずっしりとした重量級でリールを鳴らす湖の主。(平均62cm)"
    }
  },
  {
    "id": "ice_turtle",
    "lv": 30,
    "spots": [
      "s7"
    ],
    "type": "jackpot",
    "time": "all",
    "avgCm": 55,
    "baseGold": 1600,
    "baseExp": 480,
    "sil": "weird",
    "spriteKey": "ice_turtle",
    "palette": [
      "#4e8878",
      "#a8e0d0",
      "#2a584c"
    ],
    "name": {
      "ko": "거북이 (대박)",
      "en": "Frost Turtle (Jackpot)",
      "ja": "氷ガメ (大当たり)"
    },
    "desc": {
      "ko": "만년 복을 가져다준다는 빙산의 대박 거북이! (평균 55cm)",
      "en": "A glacier jackpot turtle said to bring endless fortune! (Avg 55cm)",
      "ja": "万年の福をもたらす氷山の大当たりガメ！(平均55cm)"
    }
  },
  {
    "id": "lamprey",
    "lv": 30,
    "spots": [
      "s7",
      "s8"
    ],
    "type": "normal",
    "time": "night",
    "avgCm": 46,
    "baseGold": 580,
    "baseExp": 310,
    "sil": "weird",
    "spriteKey": "lamprey",
    "palette": [
      "#525868",
      "#a2a8b8",
      "#2e3240"
    ],
    "name": {
      "ko": "칠성장어",
      "en": "Arctic Lamprey",
      "ja": "カワヤツメ"
    },
    "desc": {
      "ko": "밤에 깊은 얼음 밑을 배회하는 기묘한 원시 어종. (평균 46cm)",
      "en": "Ancient nocturnal jawless eel prowling deep ice. (Avg 46cm)",
      "ja": "夜の氷下を徘徊する奇妙な原始魚。(平均46cm)"
    }
  },
  {
    "id": "sockeye_salmon",
    "lv": 31,
    "spots": [
      "s5",
      "s8"
    ],
    "type": "normal",
    "time": "day",
    "avgCm": 66,
    "baseGold": 510,
    "baseExp": 208,
    "sil": "large",
    "spriteKey": "sockeye_salmon",
    "palette": [
      "#b82828",
      "#4c6838",
      "#261818"
    ],
    "name": {
      "ko": "홍연어",
      "en": "Sockeye Salmon",
      "ja": "ベニザケ"
    },
    "desc": {
      "ko": "산란기 진홍빛 몸통과 올리브색 머리가 강렬한 대비를 이루는 힘센 북방 연어.",
      "en": "Striking northern salmon with a vivid crimson body and contrasting olive-green hooked head.",
      "ja": "鮮やかな真紅の体とオリーブ色の頭部が強烈な対比を描く力強い北方サケ。"
    }
  },
  {
    "id": "h_gold_mandarin",
    "lv": 32,
    "spots": [
      "s7"
    ],
    "type": "hidden",
    "time": "all",
    "avgCm": 48,
    "baseGold": 1850,
    "baseExp": 760,
    "sil": "mid",
    "spriteKey": "golden_mandarin",
    "palette": [
      "#f8c838",
      "#fff8b8",
      "#c88010"
    ],
    "name": {
      "ko": "황금 쏘가리",
      "en": "Golden Mandarin",
      "ja": "黄金ケツギョ"
    },
    "desc": {
      "ko": "【7번 희귀】 전설로만 전해지던 황금빛 민물의 황제! (평균 48cm)",
      "en": "[Spot 7 Rare] Mythic golden emperor of freshwater! (Avg 48cm)",
      "ja": "【7番レア】伝説にのみ語られる黄金の淡水皇帝！(平均48cm)"
    }
  },
  {
    "id": "boss_s7_tyrant_bass",
    "lv": 33,
    "spots": [
      "s7"
    ],
    "type": "boss",
    "time": "day",
    "avgCm": 68,
    "baseGold": 2000,
    "baseExp": 820,
    "sil": "large",
    "spriteKey": "boss_s7_tyrant_bass",
    "palette": [
      "#3a5a28",
      "#c8d4a0",
      "#2a4220"
    ],
    "name": {
      "ko": "폭군 대왕배스",
      "en": "Tyrant Giant Bass",
      "ja": "暴君大王バス"
    },
    "desc": {
      "ko": "바위 호수의 보스. 거대한 턱과 짙은 녹흑빛 등줄기, 전투 흉터를 지닌 호수의 지배자. (평균 68cm)",
      "en": "Boss of the Rocky Lake. Ruler of the lake, with a huge jaw, a dark green-black back, and battle scars. (Avg 68cm)",
      "ja": "岩の湖のボス。巨大な顎と濃い緑黒色の背、戦いの傷を持つ湖の支配者。(平均68cm)"
    }
  },
  {
    "id": "sky_carp",
    "lv": 33,
    "spots": [
      "s5",
      "s8"
    ],
    "type": "normal",
    "time": "day",
    "avgCm": 68,
    "baseGold": 700,
    "baseExp": 380,
    "sil": "large",
    "spriteKey": "sky_carp",
    "palette": [
      "#8ea0b0",
      "#dce6ee",
      "#546678"
    ],
    "name": {
      "ko": "강준치",
      "en": "Predatory Carp",
      "ja": "カワヒラ"
    },
    "desc": {
      "ko": "은빛 칼날처럼 수중을 가로지르는 대형 육식 잉어. (평균 68cm)",
      "en": "Silver-blade predatory carp slicing icy canyons. (Avg 68cm)",
      "ja": "銀の刃のように氷峡を駆ける大型肉食魚。(平均68cm)"
    }
  },
  {
    "id": "lake_trout",
    "lv": 33,
    "spots": [
      "s7",
      "s9"
    ],
    "type": "normal",
    "time": "all",
    "avgCm": 72,
    "baseGold": 560,
    "baseExp": 225,
    "sil": "large",
    "spriteKey": "lake_trout",
    "palette": [
      "#4e5848",
      "#c8cfa8",
      "#262c22"
    ],
    "name": {
      "ko": "호수송어",
      "en": "Lake Trout",
      "ja": "レイクトラウト"
    },
    "desc": {
      "ko": "깊게 갈라진 꼬리와 온몸의 연한 점무늬가 특징인 깊은 냉수호의 대형 송어.",
      "en": "Deep-water char with a deeply forked tail and pale cream spots across an olive-gray body.",
      "ja": "深く切れ込んだ尾と全身の淡い斑点が特徴の、冷たい深湖の大型マス。"
    }
  },
  {
    "id": "rainbow_trout",
    "lv": 34,
    "spots": [
      "s6",
      "s8"
    ],
    "type": "normal",
    "time": "day",
    "avgCm": 50,
    "baseGold": 760,
    "baseExp": 410,
    "sil": "mid",
    "spriteKey": "rainbow_trout",
    "palette": [
      "#5e8ca4",
      "#e8d0d8",
      "#d46888"
    ],
    "name": {
      "ko": "무지개송어",
      "en": "Rainbow Trout",
      "ja": "ニジマス"
    },
    "desc": {
      "ko": "몸 옆의 무지갯빛 띠가 찬란한 얼음 호수의 스타! (평균 50cm)",
      "en": "Star of frozen lakes with a dazzling rainbow stripe. (Avg 50cm)",
      "ja": "体側の虹色バンドが美しい氷湖のスター！(平均50cm)"
    }
  },
  {
    "id": "h_blue_trout",
    "lv": 38,
    "spots": [
      "s8"
    ],
    "type": "hidden",
    "time": "all",
    "avgCm": 62,
    "baseGold": 2700,
    "baseExp": 1120,
    "sil": "large",
    "spriteKey": "h_blue_trout",
    "palette": [
      "#4498e8",
      "#c8ecff",
      "#1c58a8"
    ],
    "name": {
      "ko": "푸른 무지개송어",
      "en": "Sapphire Rainbow Trout",
      "ja": "蒼のニジマス"
    },
    "desc": {
      "ko": "산맥 강 하류의 보스. 빙하빛 사파이어 비늘로 하류의 거센 물살을 가르는 푸른 무지개송어. (평균 62cm)",
      "en": "Boss of the Mountain River Lower. A sapphire rainbow trout cutting through the strong lower-river currents with glacial-blue scales. (Avg 62cm)",
      "ja": "山脈川・下流のボス。氷河の蒼いサファイア鱗で下流の速い流れを裂く蒼のニジマス。(平均62cm)"
    }
  },
  {
    "id": "chinook_salmon",
    "lv": 39,
    "spots": [
      "s8",
      "s9"
    ],
    "type": "normal",
    "time": "all",
    "avgCm": 98,
    "baseGold": 880,
    "baseExp": 330,
    "sil": "large",
    "spriteKey": "chinook_salmon",
    "palette": [
      "#4e788e",
      "#b8ccd6",
      "#22323c"
    ],
    "name": {
      "ko": "왕연어",
      "en": "Chinook Salmon",
      "ja": "マスノスケ"
    },
    "desc": {
      "ko": "태평양 연어 중 가장 거대한 '킹 살몬'. 폭발적인 질주력으로 릴을 비명 지르게 만든다.",
      "en": "The largest Pacific salmon—a powerhouse 'King Salmon' known for blistering runs.",
      "ja": "太平洋サケ最大の『キングサーモン』。爆発的な走りでリールを唸らせる。"
    }
  },
  {
    "id": "sturgeon",
    "lv": 40,
    "spots": [
      "s8",
      "s9",
      "s10"
    ],
    "type": "normal",
    "time": "all",
    "avgCm": 145,
    "baseGold": 1260,
    "baseExp": 660,
    "sil": "large",
    "spriteKey": "sturgeon",
    "palette": [
      "#5a6870",
      "#c4cdd2",
      "#364048"
    ],
    "name": {
      "ko": "철갑상어",
      "en": "Siberian Sturgeon",
      "ja": "チョウザメ"
    },
    "desc": {
      "ko": "단단한 골판 비늘을 두른 살아 있는 화석. (평균 145cm)",
      "en": "Armored living fossil with immense pulling power. (Avg 145cm)",
      "ja": "硬い鱗を纏った生きた化石。(平均145cm)"
    }
  },
  {
    "id": "giant_catfish",
    "lv": 41,
    "spots": [
      "s9",
      "s10"
    ],
    "type": "normal",
    "time": "night",
    "avgCm": 110,
    "baseGold": 1380,
    "baseExp": 710,
    "sil": "large",
    "spriteKey": "giant_catfish",
    "palette": [
      "#3a3e38",
      "#8e9284",
      "#202420"
    ],
    "name": {
      "ko": "대왕메기",
      "en": "Giant Ice Catfish",
      "ja": "オオナマズ"
    },
    "desc": {
      "ko": "밤 깊은 빙산 아래에서 웅크린 거대한 괴물 메기. (평균 110cm)",
      "en": "Colossal nocturnal catfish lurking beneath giant icebergs. (Avg 110cm)",
      "ja": "夜の氷山下に潜む巨大な怪物ナマズ。(平均110cm)"
    }
  },
  {
    "id": "h_silver_emperor",
    "lv": 42,
    "spots": [
      "s9"
    ],
    "type": "hidden",
    "time": "day",
    "avgCm": 92,
    "baseGold": 3200,
    "baseExp": 1380,
    "sil": "large",
    "spriteKey": "h_silver_emperor",
    "palette": [
      "#c8d8e8",
      "#ffffff",
      "#7890a8"
    ],
    "name": {
      "ko": "은빛 황제잉어",
      "en": "Silver Emperor Carp",
      "ja": "銀帝ゴイ"
    },
    "desc": {
      "ko": "【9번 희귀】 거대 빙산 아래 군림하는 백은의 황제. (평균 92cm)",
      "en": "[Spot 9 Rare] Platinum-silver emperor beneath the iceberg. (Avg 92cm)",
      "ja": "【9番レア】巨大氷山の下に君臨する白銀の皇帝。(平均92cm)"
    }
  },
  {
    "id": "muskellunge",
    "lv": 43,
    "spots": [
      "s8",
      "s9"
    ],
    "type": "hidden",
    "time": "day",
    "avgCm": 118,
    "baseGold": 1450,
    "baseExp": 490,
    "sil": "large",
    "spriteKey": "muskellunge",
    "palette": [
      "#6e7c58",
      "#b4be96",
      "#2c3422"
    ],
    "name": {
      "ko": "머스키",
      "en": "Muskellunge",
      "ja": "マスケランジ"
    },
    "desc": {
      "ko": "'만 번 캐스팅의 물고기'라 불리는 북미 민물 최상위 포식자. 거대한 주둥이와 날카로운 이빨이 압도적이다.",
      "en": "The 'fish of ten thousand casts'—an apex freshwater pike predator of massive size.",
      "ja": "『一万投の魚』と呼ばれる北米淡水最強の捕食者。巨大な顎が圧倒的。"
    }
  },
  {
    "id": "northern_pike",
    "lv": 44,
    "spots": [
      "s8",
      "s9"
    ],
    "type": "normal",
    "time": "day",
    "avgCm": 85,
    "baseGold": 1750,
    "baseExp": 910,
    "sil": "large",
    "spriteKey": "northern_pike",
    "palette": [
      "#4f6e2a",
      "#e6e2b8",
      "#b8543a"
    ],
    "name": {
      "ko": "강꼬치고기",
      "en": "Northern Pike",
      "ja": "ノーザンパイク"
    },
    "desc": {
      "ko": "납작하고 날카로운 주둥이로 빙하 협곡의 먹잇감을 덮치는 길쭉한 포식어. 짙은 올리브빛 몸에 크림색 반점이 있다. (평균 85cm)",
      "en": "A long predator that ambushes prey in the Glacier Canyon with a flat, sharp snout. Dark olive body with cream spots. (Avg 85cm)",
      "ja": "平たく鋭い口先で氷河峡谷の獲物を襲う細長い捕食魚。濃いオリーブ色の体にクリーム色の斑点がある。(平均85cm)"
    }
  },
  {
    "id": "arctic_char",
    "lv": 45,
    "spots": [
      "s8",
      "s9",
      "s10"
    ],
    "type": "normal",
    "time": "night",
    "avgCm": 60,
    "baseGold": 1880,
    "baseExp": 980,
    "sil": "mid",
    "spriteKey": "arctic_char",
    "palette": [
      "#4e6c7c",
      "#e87848",
      "#2c4452"
    ],
    "name": {
      "ko": "북극곤들매기",
      "en": "Arctic Char",
      "ja": "ホッキョクイワナ"
    },
    "desc": {
      "ko": "극지 밤바다와 빙하 호수에서만 모습을 드러내는 진홍빛 배의 미어. (평균 60cm)",
      "en": "Polar beauty with a glowing crimson belly under night ice. (Avg 60cm)",
      "ja": "極地の夜に紅い腹を輝かせる美しいイワナ。(平均60cm)"
    }
  },
  {
    "id": "salmon",
    "lv": 46,
    "spots": [
      "s8",
      "s9"
    ],
    "type": "normal",
    "time": "all",
    "avgCm": 82,
    "baseGold": 2050,
    "baseExp": 1080,
    "sil": "large",
    "spriteKey": "salmon",
    "palette": [
      "#5a7c8c",
      "#e49080",
      "#38505c"
    ],
    "name": {
      "ko": "연어",
      "en": "Chum Salmon",
      "ja": "シロザケ"
    },
    "desc": {
      "ko": "거센 물결을 뚫고 올라온 묵직한 은빛 연어. (평균 82cm)",
      "en": "Mighty silver salmon pushing through freezing waters. (Avg 82cm)",
      "ja": "極寒の流れを遡る力強い銀鮭。(平均82cm)"
    }
  },
  {
    "id": "tiger_muskie",
    "lv": 46,
    "spots": [
      "s9"
    ],
    "type": "boss",
    "time": "all",
    "avgCm": 112,
    "baseGold": 2600,
    "baseExp": 860,
    "sil": "large",
    "spriteKey": "tiger_muskie",
    "palette": [
      "#b88e32",
      "#2c2414",
      "#e03030"
    ],
    "name": {
      "ko": "타이거 머스키",
      "en": "Tiger Muskie",
      "ja": "タイガーマスキー"
    },
    "desc": {
      "ko": "[9지역 보스] 머스키와 강꼬치고기의 교잡종이 이상 현상으로 붉은 눈을 번뜩이며 눈보라 호수를 지배하고 있다.",
      "en": "[Area 9 Boss] A ferocious pike-muskie hybrid mutated with glowing red eyes, ruling Blizzard Lake.",
      "ja": "[9エリアボス] 異変で赤い目を光らせるマスキーとパイクの交雑種。吹雪の湖を支配する。"
    }
  },
  {
    "id": "boss_s10_glacier_char",
    "lv": 47,
    "spots": [
      "s8"
    ],
    "type": "boss",
    "time": "all",
    "avgCm": 88,
    "baseGold": 4200,
    "baseExp": 1850,
    "sil": "large",
    "spriteKey": "boss_s10_glacier_char",
    "palette": [
      "#4f86aa",
      "#d6eef8",
      "#bfe6f4"
    ],
    "name": {
      "ko": "빙하 곤들매기",
      "en": "Glacier Char",
      "ja": "氷河イワナ"
    },
    "desc": {
      "ko": "【10번 희귀】 빙하 협곡의 차가운 물빛에 몸을 숨긴 빙청색 곤들매기. 얼음 결정 같은 하이라이트와 서리빛 지느러미가 반짝인다. (평균 88cm)",
      "en": "[Spot 10 Rare] A glacier-blue char hidden in the cold water of the Glacier Canyon, glittering with ice-crystal highlights and frost-pale fins. (Avg 88cm)",
      "ja": "【10番レア】氷河峡谷の冷たい水に身を隠す氷青色のイワナ。氷の結晶のような輝きと霜色のひれがきらめく。(平均88cm)"
    }
  },
  {
    "id": "golden_carp",
    "lv": 48,
    "spots": [
      "s9",
      "s10"
    ],
    "type": "normal",
    "time": "day",
    "avgCm": 76,
    "baseGold": 2650,
    "baseExp": 1280,
    "sil": "large",
    "spriteKey": "golden_carp",
    "palette": [
      "#e8b838",
      "#fff0a0",
      "#b87818"
    ],
    "name": {
      "ko": "황금잉어",
      "en": "Golden Carp",
      "ja": "黄金ゴイ"
    },
    "desc": {
      "ko": "신비의 옹달샘에서 황금빛 비늘을 뽐내는 귀한 영물. (평균 76cm)",
      "en": "Radiant golden carp dwelling in the Mystic Spring. (Avg 76cm)",
      "ja": "神秘の泉に棲む黄金の鱗を持つ霊魚。(平均76cm)"
    }
  },
  {
    "id": "white_sturgeon",
    "lv": 50,
    "spots": [
      "s10"
    ],
    "type": "boss",
    "time": "all",
    "avgCm": 240,
    "baseGold": 4800,
    "baseExp": 1550,
    "sil": "large",
    "spriteKey": "white_sturgeon",
    "palette": [
      "#a8a8a2",
      "#d8d8d0",
      "#e02828"
    ],
    "name": {
      "ko": "흰철갑상어",
      "en": "White Sturgeon",
      "ja": "シロチョウザメ"
    },
    "desc": {
      "ko": "[10지역 최종 보스] 북미 최대의 고대 민물 거어. 얼음 동굴 최심부에서 붉은 눈으로 이상 현상의 기운을 품고 있다.",
      "en": "[Area 10 Final Boss] North America's largest freshwater giant, awakened with glowing red eyes in the deepest Ice Cave.",
      "ja": "[10エリア最終ボス] 北米最大の巨大淡水魚。氷の洞窟最深部で赤い目を光らせ待ち受ける。"
    }
  },
  {
    "id": "h_century_sturgeon",
    "lv": 51,
    "spots": [
      "s10"
    ],
    "type": "hidden",
    "time": "all",
    "avgCm": 230,
    "baseGold": 5600,
    "baseExp": 2450,
    "sil": "large",
    "spriteKey": "h_century_sturgeon",
    "palette": [
      "#a8b8c8",
      "#eef4fa",
      "#5a6c80"
    ],
    "name": {
      "ko": "백년 대왕철갑상어",
      "en": "Centennial Giant Sturgeon",
      "ja": "百年大王チョウザメ"
    },
    "desc": {
      "ko": "【11번 희귀】 백 년 넘게 옹달샘 심층을 지켜 온 거대 영물. (평균 230cm)",
      "en": "[Spot 11 Rare] Century-old titan guarding the Mystic Spring. (Avg 230cm)",
      "ja": "【11番レア】百年以上泉の深層を守る巨大霊魚。(平均230cm)"
    }
  }
];

  const BY_ID = {};
  for (const f of LIST) BY_ID[f.id] = f;

  // 스테이지별 보스 매핑 (1~10 전 지역, 모두 붉은 눈 보스)
  const STAGE_BOSSES = {
  "s1": "boss_s1_frost_smelt",
  "s2": "boss_s2_gold_mirror",
  "s3": "boss_s3_moss_crucian",
  "s4": "boss_s4_silver_carp",
  "s5": "boss_s5_black_salmon",
  "s6": "boss_s6_rock_catfish",
  "s7": "boss_s7_tyrant_bass",
  "s8": "boss_s10_glacier_char",
  "s9": "tiger_muskie",
  "s10": "white_sturgeon"
};
  for (const [stId, fid] of Object.entries(STAGE_BOSSES)) {
    if (BY_ID[fid]) BY_ID[fid].bossStage = stId;
  }

  function rollSizeAndCrown(fish, bonus) {
    const C = window.ICE_BALANCE.CROWN;
    const b = bonus || 0;
    const r = Math.random();
    let crown = 'none';
    let mult = C.NORMAL_MIN + Math.random() * (C.NORMAL_MAX - C.NORMAL_MIN);
    if (r < C.GOLD_CHANCE * (1 + b)) {
      crown = 'gold';
      mult = C.GOLD_MIN + Math.random() * (C.GOLD_MAX - C.GOLD_MIN);
    } else if (r < (C.GOLD_CHANCE + C.SILVER_CHANCE) * (1 + b)) {
      crown = 'silver';
      mult = C.SILVER_MIN + Math.random() * (C.SILVER_MAX - C.SILVER_MIN);
    }
    const cm = Math.max(4, Math.round(fish.avgCm * mult));
    // 판매가·경험치: 63종 개편 때 빠졌던 계산을 이전 공식 그대로 복구
    const valMult = crown === 'gold' ? C.GOLD_VALUE_MULT : crown === 'silver' ? C.SILVER_VALUE_MULT : (0.85 + mult * 0.15);
    const expMult = crown === 'gold' ? C.GOLD_EXP_MULT : crown === 'silver' ? C.SILVER_EXP_MULT : 1.0;
    return {
      cm,
      crown,
      gold: Math.round((fish.baseGold || 0) * valMult),
      exp: Math.round((fish.baseExp || 0) * expMult)
    };
  }

  return { LIST, BY_ID, STAGE_BOSSES, rollSizeAndCrown };
})();

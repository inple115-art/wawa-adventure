/* ==========================================================================
   《와와의 얼음낚시》 v0.7 어종 DB (1~5지역 v0.7 신규 30종/33항목 + 6~10지역 유지 + 개그 대박 3종)
   ========================================================================== */
window.ICE_FISH_DB = (function () {
  const LIST = [
    {
      "id": "paradise_fish",
      "lv": 1,
      "spots": [
        "s1"
      ],
      "type": "normal",
      "time": "all",
      "avgCm": 6,
      "baseGold": 16,
      "baseExp": 11,
      "sil": "small",
      "spriteKey": "paradise_fish",
      "palette": [
        "#7f8b64",
        "#c5ba8e",
        "#4d563c"
      ],
      "name": {
        "ko": "버들붕어",
        "en": "Paradise Fish",
        "ja": "タイワンキンギョ"
      },
      "desc": {
        "ko": "아가미 옆 작은 반점과 줄무늬가 특징인 소형 민물고기. (평균 6cm)",
        "en": "Small striped freshwater fish with a dark spot behind the gill. (Avg 6cm)",
        "ja": "エラの後ろの斑点と横縞が特徴の小型淡水魚。(平均6cm)"
      }
    },
    {
      "id": "stone_moroko",
      "lv": 2,
      "spots": [
        "s1",
        "s2",
        "s3"
      ],
      "type": "normal",
      "time": "all",
      "avgCm": 8,
      "baseGold": 19,
      "baseExp": 13,
      "sil": "small",
      "spriteKey": "stone_moroko",
      "palette": [
        "#6d847c",
        "#d8e4dc",
        "#2d3b46"
      ],
      "name": {
        "ko": "참붕어",
        "en": "Stone Moroko",
        "ja": "モツゴ"
      },
      "desc": {
        "ko": "옆구리에 짙은 가로줄이 선명한 작은 민물고기. (평균 8cm)",
        "en": "Slender minnow marked with a bold dark lateral stripe. (Avg 8cm)",
        "ja": "体側に濃い黒帯が走る小さな川魚。(平均8cm)"
      }
    },
    {
      "id": "smelt",
      "lv": 2,
      "spots": [
        "s1"
      ],
      "type": "normal",
      "time": "all",
      "avgCm": 12,
      "baseGold": 22,
      "baseExp": 14,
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
      "id": "pale_chub",
      "lv": 3,
      "spots": [
        "s1",
        "s2"
      ],
      "type": "normal",
      "time": "day",
      "avgCm": 13,
      "baseGold": 26,
      "baseExp": 16,
      "sil": "small",
      "spriteKey": "pale_chub",
      "palette": [
        "#82b4a0",
        "#f0b8c4",
        "#547c6e"
      ],
      "name": {
        "ko": "피래미",
        "en": "Pale Chub",
        "ja": "オイカワ"
      },
      "desc": {
        "ko": "맑은 낮 수면 아래를 재빠르게 헤엄치는 민물고기. (평균 13cm)",
        "en": "Nimble daytime freshwater chub with pastel flanks. (Avg 13cm)",
        "ja": "昼の澄んだ水面を素早く泳ぐ美しい川魚。(平均13cm)"
      }
    },
    {
      "id": "frost_smelt",
      "lv": 6,
      "spots": [
        "s1"
      ],
      "type": "hidden",
      "time": "all",
      "avgCm": 15,
      "baseGold": 180,
      "baseExp": 75,
      "sil": "small",
      "spriteKey": "frost_smelt",
      "palette": [
        "#9ad8ff",
        "#ffffff",
        "#4aa3df"
      ],
      "name": {
        "ko": "서리빙어",
        "en": "Frost Smelt",
        "ja": "霜ワカサギ"
      },
      "desc": {
        "ko": "【1지역 희귀】 서리처럼 푸른빛이 감돌며 반짝이는 희귀 빙어. (평균 15cm)",
        "en": "[Area 1 Rare] Shimmering ice-blue rare smelt. (Avg 15cm)",
        "ja": "【1番レア】霜のように青く輝く希少なワカサギ。(平均15cm)"
      }
    },
    {
      "id": "boss_s1_catfish",
      "lv": 7,
      "spots": [
        "s1"
      ],
      "type": "boss",
      "time": "all",
      "avgCm": 40,
      "baseGold": 220,
      "baseExp": 90,
      "sil": "mid",
      "spriteKey": "catfish",
      "palette": [
        "#6c5b3e",
        "#cbb078",
        "#3a3122"
      ],
      "name": {
        "ko": "메기",
        "en": "Amur Catfish",
        "ja": "ナマズ"
      },
      "desc": {
        "ko": "【1지역 보스】 낚시가게 낚시터 바닥을 주름잡는 묵직한 메기. (평균 40cm)",
        "en": "[Area 1 Boss] Heavy whiskered catfish ruling the Tackle Shop Pier floor. (Avg 40cm)",
        "ja": "【1番ボス】釣具屋の釣り場の底を支配する重厚なナマズ。(平均40cm)"
      },
      "bossStage": "s1"
    },
    {
      "id": "bluegill",
      "lv": 6,
      "spots": [
        "s2",
        "s3"
      ],
      "type": "normal",
      "time": "day",
      "avgCm": 20,
      "baseGold": 54,
      "baseExp": 30,
      "sil": "small",
      "spriteKey": "bluegill",
      "palette": [
        "#4a7496",
        "#e4a24a",
        "#2b465c"
      ],
      "name": {
        "ko": "블루길",
        "en": "Bluegill",
        "ja": "ブルーギル"
      },
      "desc": {
        "ko": "푸른 아가미와 둥근 체형을 가진 활발한 소류지 어종. (평균 20cm)",
        "en": "Feisty round-bodied sunfish with a dark blue gill flap. (Avg 20cm)",
        "ja": "青いエラ蓋と丸い体型の活発な淡水魚。(平均20cm)"
      }
    },
    {
      "id": "dark_sleeper",
      "lv": 7,
      "spots": [
        "s2"
      ],
      "type": "normal",
      "time": "night",
      "avgCm": 20,
      "baseGold": 68,
      "baseExp": 36,
      "sil": "small",
      "spriteKey": "dark_sleeper",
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
        "ko": "바위와 바닥 틈에 숨어 있다가 미끼를 덮치는 먹보 어종. (평균 20cm)",
        "en": "Bottom-dwelling ambush fish lurking among rocks. (Avg 20cm)",
        "ja": "岩陰や底に潜んでエサを狙う底生魚。(平均20cm)"
      }
    },
    {
      "id": "korean_bullhead",
      "lv": 9,
      "spots": [
        "s2"
      ],
      "type": "normal",
      "time": "night",
      "avgCm": 22,
      "baseGold": 84,
      "baseExp": 44,
      "sil": "small",
      "spriteKey": "korean_bullhead",
      "palette": [
        "#8e7e46",
        "#d8c67a",
        "#4a4224"
      ],
      "name": {
        "ko": "빠가사리",
        "en": "Korean Bullhead",
        "ja": "ギギ"
      },
      "desc": {
        "ko": "노란빛 줄무늬와 튼튼한 가시를 지닌 야행성 동자개. (평균 22cm)",
        "en": "Nocturnal yellow-striped bullhead with sturdy fin spines. (Avg 22cm)",
        "ja": "黄色い帯模様と鋭いトゲを持つ夜行性のナマズ類。(平均22cm)"
      }
    },
    {
      "id": "redgill",
      "lv": 10,
      "spots": [
        "s2"
      ],
      "type": "hidden",
      "time": "day",
      "avgCm": 22,
      "baseGold": 280,
      "baseExp": 115,
      "sil": "small",
      "spriteKey": "redgill",
      "palette": [
        "#d9483b",
        "#f8c06e",
        "#7c1f1a"
      ],
      "name": {
        "ko": "레드길",
        "en": "Redgill",
        "ja": "レッドギル"
      },
      "desc": {
        "ko": "【2지역 희귀】 붉은빛으로 물든 화려한 변이 블루길. (평균 22cm)",
        "en": "[Area 2 Rare] Vivid crimson-tinted rare bluegill variant. (Avg 22cm)",
        "ja": "【2番レア】鮮やかな赤色に染まった希少なブルーギル。(平均22cm)"
      }
    },
    {
      "id": "spiny_crucian",
      "lv": 11,
      "spots": [
        "s2"
      ],
      "type": "hidden",
      "time": "all",
      "avgCm": 24,
      "baseGold": 320,
      "baseExp": 135,
      "sil": "small",
      "spriteKey": "spiny_crucian",
      "palette": [
        "#a09474",
        "#ece2c4",
        "#5c523c"
      ],
      "name": {
        "ko": "가시붕어",
        "en": "Spiny Crucian",
        "ja": "トゲフナ"
      },
      "desc": {
        "ko": "【2지역 희귀】 뾰족한 지느러미 가시가 돋친 희귀 붕어. (평균 24cm)",
        "en": "[Area 2 Rare] Rare crucian carp crowned with sharp fin spines. (Avg 24cm)",
        "ja": "【2番レア】鋭い背びれのトゲを備えた希少なフナ。(平均24cm)"
      }
    },
    {
      "id": "boss_s2_smallmouth_bass",
      "lv": 13,
      "spots": [
        "s2"
      ],
      "type": "boss",
      "time": "all",
      "avgCm": 55,
      "baseGold": 420,
      "baseExp": 175,
      "sil": "mid",
      "spriteKey": "smallmouth_bass",
      "palette": [
        "#6a7844",
        "#c6c48a",
        "#384224"
      ],
      "name": {
        "ko": "작은입배스",
        "en": "Smallmouth Bass",
        "ja": "スモールマウスバス"
      },
      "desc": {
        "ko": "【2지역 보스】 소류지 얼음 아래를 호령하는 강인한 작은입배스. (평균 55cm)",
        "en": "[Area 2 Boss] Fierce smallmouth bass dominating Small Pond. (Avg 55cm)",
        "ja": "【2番ボス】小溜池の氷下を制する力強いスモールマウスバス。(平均55cm)"
      },
      "bossStage": "s2"
    },
    {
      "id": "bitterling",
      "lv": 10,
      "spots": [
        "s3"
      ],
      "type": "normal",
      "time": "day",
      "avgCm": 12,
      "baseGold": 92,
      "baseExp": 48,
      "sil": "small",
      "spriteKey": "bitterling",
      "palette": [
        "#7aa89e",
        "#e8c4d4",
        "#446c64"
      ],
      "name": {
        "ko": "납자루",
        "en": "Bitterling",
        "ja": "タナゴ"
      },
      "desc": {
        "ko": "납작하고 은은한 무지갯빛이 감도는 수초지대 소형어. (평균 12cm)",
        "en": "Flat-bodied reed-bed minnow with subtle iridescent sheen. (Avg 12cm)",
        "ja": "平たい体と淡い虹色が美しい水草帯の小魚。(平均12cm)"
      }
    },
    {
      "id": "japanese_crucian",
      "lv": 11,
      "spots": [
        "s3",
        "s4"
      ],
      "type": "normal",
      "time": "all",
      "avgCm": 32,
      "baseGold": 108,
      "baseExp": 55,
      "sil": "mid",
      "spriteKey": "japanese_crucian",
      "palette": [
        "#8e9688",
        "#dce0d4",
        "#50564c"
      ],
      "name": {
        "ko": "떡붕어",
        "en": "Japanese Crucian Carp",
        "ja": "ヘラブナ"
      },
      "desc": {
        "ko": "체고가 높고 두툼해 묵직한 손맛을 주는 중형 붕어. (평균 32cm)",
        "en": "Deep-bodied crucian carp prized for its steady pull. (Avg 32cm)",
        "ja": "体高があり厚みのある手応え抜群のヘラブナ。(平均32cm)"
      }
    },
    {
      "id": "catfish",
      "lv": 12,
      "spots": [
        "s3",
        "s4",
        "s5"
      ],
      "type": "normal",
      "time": "night",
      "avgCm": 35,
      "baseGold": 118,
      "baseExp": 60,
      "sil": "mid",
      "spriteKey": "catfish",
      "palette": [
        "#6c5b3e",
        "#cbb078",
        "#3a3122"
      ],
      "name": {
        "ko": "메기",
        "en": "Amur Catfish",
        "ja": "ナマズ"
      },
      "desc": {
        "ko": "긴 수염으로 수초 바닥을 더듬으며 먹이를 찾는 야행성 어종. (평균 35cm)",
        "en": "Nocturnal whiskered catfish patrolling weedy bottoms. (Avg 35cm)",
        "ja": "長いヒゲで水草の底を探る夜行性のナマズ。(平均35cm)"
      }
    },
    {
      "id": "asian_swamp_eel",
      "lv": 13,
      "spots": [
        "s3"
      ],
      "type": "normal",
      "time": "night",
      "avgCm": 40,
      "baseGold": 132,
      "baseExp": 66,
      "sil": "mid",
      "spriteKey": "asian_swamp_eel",
      "palette": [
        "#7c6438",
        "#d4b46c",
        "#42341a"
      ],
      "name": {
        "ko": "드렁허리",
        "en": "Asian Swamp Eel",
        "ja": "タウナギ"
      },
      "desc": {
        "ko": "길쭉하고 미끈한 몸으로 수초 사이를 누비는 바닥 어종. (평균 40cm)",
        "en": "Long, slippery swamp eel weaving through frozen reeds. (Avg 40cm)",
        "ja": "細長く滑らかな体で水草の間を縫うタウナギ。(平均40cm)"
      }
    },
    {
      "id": "h_s3_dark_sleeper",
      "lv": 13,
      "spots": [
        "s3"
      ],
      "type": "hidden",
      "time": "night",
      "avgCm": 15,
      "baseGold": 340,
      "baseExp": 145,
      "sil": "small",
      "spriteKey": "dark_sleeper",
      "palette": [
        "#8e704c",
        "#e4cfa4",
        "#4a3822"
      ],
      "name": {
        "ko": "동사리",
        "en": "Korean Dark Sleeper",
        "ja": "ドンコ"
      },
      "desc": {
        "ko": "【3지역 희귀】 수초지대 깊은 곳에 드물게 나타나는 영롱한 동사리. (평균 15cm)",
        "en": "[Area 3 Rare] Elusive dark sleeper rarely seen in the frozen reeds. (Avg 15cm)",
        "ja": "【3番レア】水草帯の奥に稀に現れる希少なドンコ。(平均15cm)"
      }
    },
    {
      "id": "silk_crucian",
      "lv": 14,
      "spots": [
        "s3"
      ],
      "type": "hidden",
      "time": "all",
      "avgCm": 36,
      "baseGold": 390,
      "baseExp": 165,
      "sil": "mid",
      "spriteKey": "silk_crucian",
      "palette": [
        "#e07854",
        "#fff0d6",
        "#9c3c24"
      ],
      "name": {
        "ko": "비단붕어",
        "en": "Silk Crucian",
        "ja": "錦ブナ"
      },
      "desc": {
        "ko": "【3지역 희귀】 비단결처럼 고운 비늘이 반짝이는 희귀 붕어. (평균 36cm)",
        "en": "[Area 3 Rare] Rare crucian carp gleaming with silk-like scales. (Avg 36cm)",
        "ja": "【3番レア】絹のように美しい鱗が輝く希少なフナ。(平均36cm)"
      }
    },
    {
      "id": "boss_s3_snakehead",
      "lv": 14,
      "spots": [
        "s3"
      ],
      "type": "boss",
      "time": "all",
      "avgCm": 70,
      "baseGold": 480,
      "baseExp": 200,
      "sil": "large",
      "spriteKey": "snakehead",
      "palette": [
        "#5a6846",
        "#b2be8c",
        "#2d3622"
      ],
      "name": {
        "ko": "가물치",
        "en": "Northern Snakehead",
        "ja": "ライギョ"
      },
      "desc": {
        "ko": "【3지역 보스】 수초지대의 최상위 포식자로 군림하는 대형 가물치. (평균 70cm)",
        "en": "[Area 3 Boss] Apex giant snakehead ruling the Frozen Weed Bed. (Avg 70cm)",
        "ja": "【3番ボス】凍った水草帯の頂点に立つ大型ライギョ。(平均70cm)"
      },
      "bossStage": "s3"
    },
    {
      "id": "largemouth_bass",
      "lv": 15,
      "spots": [
        "s4",
        "s5",
        "s6b"
      ],
      "type": "normal",
      "time": "day",
      "avgCm": 40,
      "baseGold": 165,
      "baseExp": 82,
      "sil": "mid",
      "spriteKey": "largemouth_bass",
      "palette": [
        "#587c4a",
        "#c8d8a8",
        "#2f4826"
      ],
      "name": {
        "ko": "큰입배스",
        "en": "Largemouth Bass",
        "ja": "ラージマウスバス"
      },
      "desc": {
        "ko": "큰 입으로 미끼를 단번에 덮치는 저수지의 인기 어종. (평균 40cm)",
        "en": "Aggressive reservoir predator famous for its explosive strike. (Avg 40cm)",
        "ja": "大きな口でエサを一気に飲み込む貯水池のハンター。(平均40cm)"
      }
    },
    {
      "id": "common_carp",
      "lv": 16,
      "spots": [
        "s4"
      ],
      "type": "normal",
      "time": "all",
      "avgCm": 42,
      "baseGold": 190,
      "baseExp": 94,
      "sil": "mid",
      "spriteKey": "common_carp",
      "palette": [
        "#b6884a",
        "#ead09a",
        "#6c4e24"
      ],
      "name": {
        "ko": "잉어",
        "en": "Common Carp",
        "ja": "コイ"
      },
      "desc": {
        "ko": "단단한 체격과 묵직한 힘으로 버티는 저수지의 대표 어종. (평균 42cm)",
        "en": "Stout freshwater carp known for long, steady runs. (Avg 42cm)",
        "ja": "がっしりした体格と粘り強い引きが魅力のコイ。(平均42cm)"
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
      "baseGold": 215,
      "baseExp": 108,
      "sil": "mid",
      "spriteKey": "mirror_carp",
      "palette": [
        "#a0784e",
        "#e0c49a",
        "#5c4226"
      ],
      "name": {
        "ko": "향어",
        "en": "Mirror Carp",
        "ja": "カガミゴイ"
      },
      "desc": {
        "ko": "등줄기에 큰 비늘이 돋아난 두툼한 체형의 향어. (평균 48cm)",
        "en": "Thick-bodied mirror carp lined with large glossy scales. (Avg 48cm)",
        "ja": "背中沿いに大きな鱗が並ぶ肉厚なカガミゴイ。(平均48cm)"
      }
    },
    {
      "id": "snakehead",
      "lv": 18,
      "spots": [
        "s4",
        "s5"
      ],
      "type": "normal",
      "time": "day",
      "avgCm": 50,
      "baseGold": 235,
      "baseExp": 118,
      "sil": "mid",
      "spriteKey": "snakehead",
      "palette": [
        "#5a6846",
        "#b2be8c",
        "#2d3622"
      ],
      "name": {
        "ko": "가물치",
        "en": "Northern Snakehead",
        "ja": "ライギョ"
      },
      "desc": {
        "ko": "얼룩무늬와 강한 턱 힘으로 거칠게 저항하는 민물 포식자. (평균 50cm)",
        "en": "Mottled freshwater predator with powerful jaws and fierce runs. (Avg 50cm)",
        "ja": "まだら模様と強い顎で激しく抵抗する肉食淡水魚。(平均50cm)"
      }
    },
    {
      "id": "snow_koi",
      "lv": 18,
      "spots": [
        "s4"
      ],
      "type": "hidden",
      "time": "all",
      "avgCm": 32,
      "baseGold": 640,
      "baseExp": 260,
      "sil": "mid",
      "spriteKey": "snow_koi",
      "palette": [
        "#f2f6fa",
        "#e65042",
        "#9ab4c8"
      ],
      "name": {
        "ko": "눈꽃 비단잉어",
        "en": "Snow Koi",
        "ja": "雪花錦鯉"
      },
      "desc": {
        "ko": "【4지역 희귀】 눈처럼 하얀 몸에 붉은 무늬가 빛나는 귀한 비단잉어. (평균 32cm)",
        "en": "[Area 4 Rare] Snow-white ornamental koi accented with crimson patterns. (Avg 32cm)",
        "ja": "【4番レア】雪のように白い体に紅模様が映える希少な錦鯉。(平均32cm)"
      }
    },
    {
      "id": "golden_mirror_carp",
      "lv": 19,
      "spots": [
        "s4"
      ],
      "type": "hidden",
      "time": "all",
      "avgCm": 45,
      "baseGold": 720,
      "baseExp": 290,
      "sil": "mid",
      "spriteKey": "golden_mirror_carp",
      "palette": [
        "#eab308",
        "#fef08a",
        "#a16207"
      ],
      "name": {
        "ko": "금빛 향어",
        "en": "Golden Mirror Carp",
        "ja": "黄金カガミゴイ"
      },
      "desc": {
        "ko": "【4지역 희귀】 온몸이 황금빛으로 반짝이는 전설적인 향어. (평균 45cm)",
        "en": "[Area 4 Rare] Mirror carp gleaming head-to-tail in pure gold. (Avg 45cm)",
        "ja": "【4番レア】全身が黄金色に輝く希少なカガミゴイ。(平均45cm)"
      }
    },
    {
      "id": "boss_s4_tyrant_bass",
      "lv": 19,
      "spots": [
        "s4"
      ],
      "type": "boss",
      "time": "all",
      "avgCm": 60,
      "baseGold": 680,
      "baseExp": 275,
      "sil": "large",
      "spriteKey": "tyrant_bass",
      "palette": [
        "#3a5a34",
        "#9ec488",
        "#1e301a"
      ],
      "name": {
        "ko": "폭군 대왕배스",
        "en": "Tyrant Giant Bass",
        "ja": "暴君オオクチバス"
      },
      "desc": {
        "ko": "【4지역 보스】 저수지 심층을 지배하는 거대하고 흉포한 대왕배스. (평균 60cm)",
        "en": "[Area 4 Boss] Colossal, ferocious tyrant bass ruling the Reservoir. (Avg 60cm)",
        "ja": "【4番ボス】貯水池の深層を支配する凶暴な巨大バス。(平均60cm)"
      },
      "bossStage": "s4"
    },
    {
      "id": "korean_splendid_dace",
      "lv": 18,
      "spots": [
        "s5"
      ],
      "type": "normal",
      "time": "day",
      "avgCm": 15,
      "baseGold": 240,
      "baseExp": 120,
      "sil": "small",
      "spriteKey": "korean_splendid_dace",
      "palette": [
        "#d8b83c",
        "#7468c0",
        "#7c681c"
      ],
      "name": {
        "ko": "쉬리",
        "en": "Korean Splendid Dace",
        "ja": "ヤガタムギツク"
      },
      "desc": {
        "ko": "황금빛 몸에 보라색 띠가 선명한 맑은 여울의 보석. (평균 15cm)",
        "en": "Golden stream dace adorned with a vivid violet stripe. (Avg 15cm)",
        "ja": "金色の体に紫の帯が映える清流の宝石。(平均15cm)"
      }
    },
    {
      "id": "ayu",
      "lv": 19,
      "spots": [
        "s5"
      ],
      "type": "normal",
      "time": "day",
      "avgCm": 20,
      "baseGold": 265,
      "baseExp": 132,
      "sil": "small",
      "spriteKey": "ayu",
      "palette": [
        "#7e9858",
        "#e8ecc4",
        "#4a5c32"
      ],
      "name": {
        "ko": "은어",
        "en": "Sweetfish",
        "ja": "アユ"
      },
      "desc": {
        "ko": "아가미 뒤 노란 반점과 은은한 수박향이 특징인 맑은 강 어종. (평균 20cm)",
        "en": "Clean-river sweetfish marked with a bright yellow gill spot. (Avg 20cm)",
        "ja": "エラ後ろの黄色い斑点が目印の清流魚アユ。(平均20cm)"
      }
    },
    {
      "id": "big_scaled_redfin",
      "lv": 21,
      "spots": [
        "s5"
      ],
      "type": "normal",
      "time": "all",
      "avgCm": 33,
      "baseGold": 305,
      "baseExp": 152,
      "sil": "mid",
      "spriteKey": "big_scaled_redfin",
      "palette": [
        "#c4cdd0",
        "#f05828",
        "#6c7a80"
      ],
      "name": {
        "ko": "황어",
        "en": "Big-scaled Redfin",
        "ja": "ウグイ"
      },
      "desc": {
        "ko": "붉은 지느러미와 주황빛 혼인색이 돋보이는 힘찬 강 어종. (평균 33cm)",
        "en": "Energetic river dace flashing vivid orange-red fins. (Avg 33cm)",
        "ja": "赤いヒレと鮮やかな朱色の帯が映える元気なウグイ。(平均33cm)"
      }
    },
    {
      "id": "skin_carp",
      "lv": 22,
      "spots": [
        "s5"
      ],
      "type": "normal",
      "time": "all",
      "avgCm": 38,
      "baseGold": 345,
      "baseExp": 172,
      "sil": "mid",
      "spriteKey": "skin_carp",
      "palette": [
        "#9e9478",
        "#dfd6be",
        "#5c5442"
      ],
      "name": {
        "ko": "누치",
        "en": "Barbel Steed",
        "ja": "コウライニゴイ"
      },
      "desc": {
        "ko": "긴 주둥이와 강인한 지느러미로 여울을 거슬러 오르는 중형어. (평균 38cm)",
        "en": "Streamlined river steed built to surge through fast currents. (Avg 38cm)",
        "ja": "鋭い吻と力強いヒレで流れを遡る中型魚。(平均38cm)"
      }
    },
    {
      "id": "golden_ayu",
      "lv": 22,
      "spots": [
        "s5"
      ],
      "type": "hidden",
      "time": "day",
      "avgCm": 25,
      "baseGold": 860,
      "baseExp": 355,
      "sil": "small",
      "spriteKey": "golden_ayu",
      "palette": [
        "#f5c438",
        "#fff5b8",
        "#a87c14"
      ],
      "name": {
        "ko": "금빛 은어",
        "en": "Golden Sweetfish",
        "ja": "黄金アユ"
      },
      "desc": {
        "ko": "【5지역 희귀】 햇살을 머금은 듯 눈부신 황금빛 은어. (평균 25cm)",
        "en": "[Area 5 Rare] Radiant golden sweetfish glowing like sunlight on ice. (Avg 25cm)",
        "ja": "【5番レア】陽光のように眩しく輝く黄金のアユ。(平均25cm)"
      }
    },
    {
      "id": "white_whisker_catfish",
      "lv": 23,
      "spots": [
        "s5"
      ],
      "type": "hidden",
      "time": "night",
      "avgCm": 40,
      "baseGold": 920,
      "baseExp": 380,
      "sil": "mid",
      "spriteKey": "white_whisker_catfish",
      "palette": [
        "#2d3c56",
        "#eef6ff",
        "#161e2e"
      ],
      "name": {
        "ko": "흰수염메기",
        "en": "White-Whisker Catfish",
        "ja": "白ヒゲナマズ"
      },
      "desc": {
        "ko": "【5지역 희귀】 짙은 밤색 몸에 긴 백발 수염을 휘날리는 희귀 메기. (평균 40cm)",
        "en": "[Area 5 Rare] Midnight-blue catfish trailing long snow-white whiskers. (Avg 40cm)",
        "ja": "【5番レア】深い藍色の体に長い白ヒゲをなびかせる希少ナマズ。(平均40cm)"
      }
    },
    {
      "id": "boss_s5_white_snakehead",
      "lv": 24,
      "spots": [
        "s5"
      ],
      "type": "boss",
      "time": "all",
      "avgCm": 95,
      "baseGold": 1020,
      "baseExp": 415,
      "sil": "large",
      "spriteKey": "white_snakehead",
      "palette": [
        "#dce4ec",
        "#ffffff",
        "#8896a8"
      ],
      "name": {
        "ko": "백사 가물치",
        "en": "Albino White Snakehead",
        "ja": "白蛇ライギョ"
      },
      "desc": {
        "ko": "【5지역 보스】 눈처럼 하얀 비늘과 붉은 눈을 지닌 얼음강 하류의 거대 보스. (평균 95cm)",
        "en": "[Area 5 Boss] Ghost-white giant snakehead with crimson eyes ruling the lower river. (Avg 95cm)",
        "ja": "【5番ボス】雪白い鱗と赤い目を持つ氷川下流の巨大ボス。(平均95cm)"
      },
      "bossStage": "s5"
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
        "s6b",
        "s6",
        "s8u",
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
      "id": "bass",
      "lv": 16,
      "spots": [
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
      "id": "cisco",
      "lv": 18,
      "spots": [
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
      "id": "dace",
      "lv": 20,
      "spots": [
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
        "s6",
        "s8u"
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
        "s6",
        "s8u"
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
      "id": "brown_trout",
      "lv": 22,
      "spots": [
        "s6",
        "s8u"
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
      "id": "mandarin",
      "lv": 24,
      "spots": [
        "s6",
        "s8u"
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
        "s6b",
        "s6",
        "s8u"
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
        "s8u",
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
      },
      "bossStage": "s6"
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
        "s8u",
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
      },
      "bossStage": "s7"
    },
    {
      "id": "sky_carp",
      "lv": 33,
      "spots": [
        "s6b",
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
        "s6b",
        "s6",
        "s8u",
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
        "s6b",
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
        "ko": "[11지역 보스] 머스키와 강꼬치고기의 교잡종이 이상 현상으로 붉은 눈을 번뜩이며 눈보라 호수를 지배하고 있다.",
        "en": "[Area 11 Boss] A ferocious pike-muskie hybrid mutated with glowing red eyes, ruling Blizzard Lake.",
        "ja": "[11エリアボス] 異変で赤い目を光らせるマスキーとパイクの交雑種。吹雪の湖を支配する。"
      },
      "bossStage": "s9"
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
      },
      "bossStage": "s8"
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
        "ko": "[12지역 최종 보스] 북미 최대의 고대 민물 거어. 얼음 동굴 최심부에서 붉은 눈으로 이상 현상의 기운을 품고 있다.",
        "en": "[Area 12 Final Boss] North America's largest freshwater giant, awakened with glowing red eyes in the deepest Ice Cave.",
        "ja": "[12エリア最終ボス] 北米最大の巨大淡水魚。氷の洞窟最深部で赤い目を光らせ待ち受ける。"
      },
      "bossStage": "s10"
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
    },
    {
      "id": "boss_s6b_vortex",
      "lv": 26,
      "spots": [
        "s6b"
      ],
      "type": "boss",
      "time": "all",
      "avgCm": 105,
      "baseGold": 1200,
      "baseExp": 480,
      "sil": "large",
      "spriteKey": "northern_pike",
      "palette": [
        "#5d6b4a",
        "#c9cfa0",
        "#2f3826"
      ],
      "name": {
        "ko": "소용돌이어",
        "en": "Vortex Fish",
        "ja": "渦巻き魚"
      },
      "desc": {
        "ko": "【6지역 보스 · 임시】 세갈래 합류지의 소용돌이를 지키는 붉은 눈 보스. 진규 어종 편집 전 임시 배치. (평균 105cm)",
        "en": "[Area 6 Boss - placeholder] Red-eyed boss guarding the whirlpool at Three-Way Confluence. Temporary until the roster is edited. (Avg 105cm)",
        "ja": "【6番ボス・仮】三つ又の合流点の渦を守る赤い目のボス。魚リスト編集前の仮配置。(平均105cm)"
      }
    },
    {
      "id": "boss_s8u_icepick",
      "lv": 30,
      "spots": [
        "s8u"
      ],
      "type": "boss",
      "time": "all",
      "avgCm": 125,
      "baseGold": 1500,
      "baseExp": 600,
      "sil": "large",
      "spriteKey": "frost_trout",
      "palette": [
        "#7f9fb8",
        "#e6f2fa",
        "#33485c"
      ],
      "name": {
        "ko": "얼음송곳어",
        "en": "Ice Awl Fish",
        "ja": "氷錐魚"
      },
      "desc": {
        "ko": "【8지역 보스 · 임시】 바위 계곡 상류의 거센 여울을 지키는 붉은 눈 보스. 진규 어종 편집 전 임시 배치. (평균 125cm)",
        "en": "[Area 8 Boss - placeholder] Red-eyed boss guarding the rough rapids of Upper Rocky Valley. Temporary until the roster is edited. (Avg 125cm)",
        "ja": "【8番ボス・仮】岩の渓谷・上流の激しい瀬を守る赤い目のボス。魚リスト編集前の仮配置。(平均125cm)"
      }
    }
  ]

  const BY_ID = {};
  for (const f of LIST) BY_ID[f.id] = f;

  // 스테이지별 보스 매핑 (12지역 전 지역)
  const STAGE_BOSSES = {
    "s1": "boss_s1_catfish",
    "s2": "boss_s2_smallmouth_bass",
    "s3": "boss_s3_snakehead",
    "s4": "boss_s4_tyrant_bass",
    "s5": "boss_s5_white_snakehead",
    "s6b": "boss_s6b_vortex",
    "s6": "boss_s6_rock_catfish",
    "s8u": "boss_s8u_icepick",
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
    }
    const cm = Math.max(4, Math.round(fish.avgCm * mult));
    // 판매가·경험치: 63종 개편 때 빠졌던 계산을 이전 공식 그대로 복구
    const valMult = crown === 'gold' ? C.GOLD_VALUE_MULT : (0.85 + mult * 0.15);
    const expMult = crown === 'gold' ? C.GOLD_EXP_MULT : 1.0;
    return {
      cm,
      crown,
      gold: Math.round((fish.baseGold || 0) * valMult),
      exp: Math.round((fish.baseExp || 0) * expMult)
    };
  }

  return { LIST, BY_ID, STAGE_BOSSES, rollSizeAndCrown };
})();

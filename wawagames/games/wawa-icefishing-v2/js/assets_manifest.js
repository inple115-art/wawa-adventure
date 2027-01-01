/* ==========================================================================
   《와와의 얼음낚시》 픽셀아트 에셋 매니페스트 (v0.3)
   - 전 어종 52종 모던 픽셀아트 PNG + 스팟 12곳 빙판 배경 PNG + NPC 11인 투명 상반신 초상화
   ========================================================================== */
window.ICE_ASSETS = (function () {
  const FISH_PNGS = {
    walleye: "assets/fish/walleye.png?v=2.4.1",
    yellow_perch: "assets/fish/yellow_perch.png?v=2.4.1",
    crappie: "assets/fish/crappie.png?v=2.4.1",
    lake_whitefish: "assets/fish/lake_whitefish.png?v=2.4.1",
    cisco: "assets/fish/cisco.png?v=2.4.1",
    lake_trout: "assets/fish/lake_trout.png?v=2.4.1",
    brown_trout: "assets/fish/brown_trout.png?v=2.4.1",
    brook_trout: "assets/fish/brook_trout.png?v=2.4.1",
    tiger_trout: "assets/fish/tiger_trout.png?v=2.4.1",
    arctic_grayling: "assets/fish/arctic_grayling.png?v=2.4.1",
    burbot: "assets/fish/burbot.png?v=2.4.1",
    sockeye_salmon: "assets/fish/sockeye_salmon.png?v=2.4.1",
    chinook_salmon: "assets/fish/chinook_salmon.png?v=2.4.1",
    muskellunge: "assets/fish/muskellunge.png?v=2.4.1",
    tiger_muskie: "assets/fish/tiger_muskie.png?v=2.4.1",
    white_sturgeon: "assets/fish/white_sturgeon.png?v=2.4.1",
    smelt: "assets/fish/smelt.png?v=2.4.1",
    minnow: "assets/fish/minnow.png?v=2.4.1",
    sleeper: "assets/fish/sleeper.png?v=2.4.1",
    coreoperca: "assets/fish/coreoperca.png?v=2.4.1",
    catfish: "assets/fish/catfish.png?v=2.4.1",
    crucian_carp: "assets/fish/crucian_carp.png?v=2.4.1",
    sweetfish: "assets/fish/sweetfish.png?v=2.4.1",
    bullhead: "assets/fish/bullhead.png?v=2.4.1",
    barbel: "assets/fish/barbel.png?v=2.4.1",
    sky_gazer: "assets/fish/sky_gazer.png?v=2.4.1",
    cherry_salmon: "assets/fish/cherry_salmon.png?v=2.4.1",
    bass: "assets/fish/bass.png?v=2.4.1",
    bluegill: "assets/fish/bluegill.png?v=2.4.1",
    mirror_carp: "assets/fish/mirror_carp.png?v=2.4.1",
    swamp_eel: "assets/fish/swamp_eel.png?v=2.4.1",
    mandarin_fish: "assets/fish/mandarin_fish.png?v=2.4.1",
    lenok: "assets/fish/lenok.png?v=2.4.1",
    snow_rabbit: "assets/fish/snow_rabbit.png?v=2.4.1",
    goby: "assets/fish/goby.png?v=2.4.1",
    frozen_bungeoppang: "assets/fish/frozen_bungeoppang.png?v=2.4.1",
    halfbeak: "assets/fish/halfbeak.png?v=2.4.1",
    lamprey: "assets/fish/lamprey.png?v=2.4.1",
    dace: "assets/fish/dace.png?v=2.4.1",
    rainbow_trout: "assets/fish/rainbow_trout.png?v=2.4.1",
    sturgeon: "assets/fish/sturgeon.png?v=2.4.1",
    carp: "assets/fish/carp.png?v=2.4.1",
    snakehead: "assets/fish/snakehead.png?v=2.4.1",
    ice_turtle: "assets/fish/ice_turtle.png?v=2.4.1",
    giant_catfish: "assets/fish/giant_catfish.png?v=2.4.1",
    sky_carp: "assets/fish/sky_carp.png?v=2.4.1",
    seabass: "assets/fish/seabass.png?v=2.4.1",
    arctic_char: "assets/fish/arctic_char.png?v=2.4.1",
    salmon: "assets/fish/salmon.png?v=2.4.1",
    golden_carp: "assets/fish/golden_carp.png?v=2.4.1",
    mountain_spirit: "assets/fish/mountain_spirit.png?v=2.4.1",
    crystal_sturgeon: "assets/fish/crystal_sturgeon.png?v=2.4.1",
    glacier_kingcrab: "assets/fish/glacier_kingcrab.png?v=2.4.1",
    aurora_salmon: "assets/fish/aurora_salmon.png?v=2.4.1",
    coelacanth: "assets/fish/coelacanth.png?v=2.4.1",
    boss_s2_gold_mirror: "assets/fish/boss_s2_gold_mirror.png?v=2.4.1",
    boss_s4_silver_carp: "assets/fish/boss_s4_silver_carp.png?v=2.4.1",
    boss_s6_rock_catfish: "assets/fish/boss_s6_rock_catfish.png?v=2.4.1",
    boss_s8_mandarin: "assets/fish/boss_s8_mandarin.png?v=2.4.1",
    boss_s10_glacier_char: "assets/fish/boss_s10_glacier_char.png?v=2.4.1",
    greenland_shark: "assets/fish/greenland_shark.png?v=2.4.1",
    h_white_smelt: "assets/fish/h_white_smelt.png?v=2.4.1",
    h_gold_minnow: "assets/fish/h_gold_minnow.png?v=2.4.1",
    h_silk_carp: "assets/fish/h_silk_carp.png?v=2.4.1",
    h_gold_perch: "assets/fish/h_gold_perch.png?v=2.4.1",
    h_crimson_salmon: "assets/fish/h_crimson_salmon.png?v=2.4.1",
    h_white_snakehead: "assets/fish/h_white_snakehead.png?v=2.4.1",
    golden_mandarin: "assets/fish/golden_mandarin.png?v=2.4.1",
    h_blue_trout: "assets/fish/h_blue_trout.png?v=2.4.1",
    h_silver_emperor: "assets/fish/h_silver_emperor.png?v=2.4.1",
    h_eternal_lenok: "assets/fish/h_eternal_lenok.png?v=2.4.1",
    h_century_sturgeon: "assets/fish/h_century_sturgeon.png?v=2.4.1",
    h_colossal_squid: "assets/fish/h_colossal_squid.png?v=2.4.1",
    boss_s1_frost_smelt: "assets/fish/boss_s1_frost_smelt.png?v=2.4.1",
    boss_s3_moss_crucian: "assets/fish/boss_s3_moss_crucian.png?v=2.4.1",
    boss_s5_black_salmon: "assets/fish/boss_s5_black_salmon.png?v=2.4.1",
    boss_s7_tyrant_bass: "assets/fish/boss_s7_tyrant_bass.png?v=2.4.1",
    boss_s9_dark_snakehead: "assets/fish/boss_s9_dark_snakehead.png?v=2.4.1",
    boss_s10_dark_sturgeon: "assets/fish/boss_s10_dark_sturgeon.png?v=2.4.1",
    northern_pike: "assets/fish/northern_pike.png?v=2.4.1",
    snow_koi: "assets/fish/snow_koi.png?v=2.4.1",
    frost_trout: "assets/fish/frost_trout.png?v=2.4.1",
    ice_arowana: "assets/fish/ice_arowana.png?v=2.4.1",
    moon_snakehead: "assets/fish/moon_snakehead.png?v=2.4.1",
    // v0.7 1~5지역 신규 어종
    paradise_fish: "assets/fish/paradise_fish.png?v=2.4.1",
    stone_moroko: "assets/fish/stone_moroko.png?v=2.4.1",
    pale_chub: "assets/fish/pale_chub.png?v=2.4.1",
    frost_smelt: "assets/fish/frost_smelt.png?v=2.4.1",
    dark_sleeper: "assets/fish/dark_sleeper.png?v=2.4.1",
    korean_bullhead: "assets/fish/korean_bullhead.png?v=2.4.1",
    redgill: "assets/fish/redgill.png?v=2.4.1",
    spiny_crucian: "assets/fish/spiny_crucian.png?v=2.4.1",
    smallmouth_bass: "assets/fish/smallmouth_bass.png?v=2.4.1",
    bitterling: "assets/fish/bitterling.png?v=2.4.1",
    japanese_crucian: "assets/fish/japanese_crucian.png?v=2.4.1",
    asian_swamp_eel: "assets/fish/asian_swamp_eel.png?v=2.4.1",
    silk_crucian: "assets/fish/silk_crucian.png?v=2.4.1",
    largemouth_bass: "assets/fish/largemouth_bass.png?v=2.4.1",
    common_carp: "assets/fish/common_carp.png?v=2.4.1",
    golden_mirror_carp: "assets/fish/golden_mirror_carp.png?v=2.4.1",
    tyrant_bass: "assets/fish/tyrant_bass.png?v=2.4.1",
    korean_splendid_dace: "assets/fish/korean_splendid_dace.png?v=2.4.1",
    ayu: "assets/fish/ayu.png?v=2.4.1",
    big_scaled_redfin: "assets/fish/big_scaled_redfin.png?v=2.4.1",
    skin_carp: "assets/fish/skin_carp.png?v=2.4.1",
    golden_ayu: "assets/fish/golden_ayu.png?v=2.4.1",
    white_whisker_catfish: "assets/fish/white_whisker_catfish.png?v=2.4.1",
    white_snakehead: "assets/fish/white_snakehead.png?v=2.4.1",
  };

  const CHAR_PNGS = {
    wawa: "assets/wawa_sprite.png?v=2.4.1",
    wawaWinter: "assets/wawa_winter_idle.png?v=2.4.1",
    wawaIdleRodR1: "assets/wawa_idle_rod_r1.png?v=2.4.1",
    wawaIdleRodR2: "assets/wawa_idle_rod_r2.png?v=2.4.1",
    wawaIdleRodR3: "assets/wawa_idle_rod_r3.png?v=2.4.1",
    wawaIdleRodR4: "assets/wawa_idle_rod_r4.png?v=2.4.1",
    wawaIdleRodR5: "assets/wawa_idle_rod_r5.png?v=2.4.1",
    wawaIdleRodR6: "assets/wawa_idle_rod_r6.png?v=2.4.1",
    wawaIdleRodR7: "assets/wawa_idle_rod_r7.png?v=2.4.1",
    wawaIdleRodR8: "assets/wawa_idle_rod_r8.png?v=2.4.1",
    wawaFace: "assets/wawa_face.png?v=2.4.1",
    kimura: "assets/npc_kimura.png?v=2.4.1",
    kimuraSquat: "assets/kimura_squat.png?v=2.4.1",
    wawaLandIdle: "assets/wawa_land_idle.png?v=2.4.1",
    wawaLandPullMild: "assets/wawa_land_pull_mild.png?v=2.4.1",
    wawaLandPullHard: "assets/wawa_land_pull_hard.png?v=2.4.1",
    wawaLandHeaveUp: "assets/wawa_land_heave_up.png?v=2.4.1",
    wawaLandCatchHappy: "assets/wawa_land_catch_happy.png?v=2.4.1"
  };

  const OBJ_PNGS = {
    tent: "assets/obj_tent.png?v=2.4.1",
    tent_t2: "assets/obj_tent_t2.png?v=2.4.1",
    tent_t3: "assets/obj_tent_t3.png?v=2.4.1",
    tent_t4: "assets/obj_tent_t4.png?v=2.4.1",
    tent_t5: "assets/obj_tent_t5.png?v=2.4.1",
    tent_t6: "assets/obj_tent_t6.png?v=2.4.1",
    iceHole: "assets/v07/fishing/obj_ice_hole_v07.png?v=2.4.15",
    iceDig1: "assets/ice_dig_1.png?v=2.4.1",
    iceDig2: "assets/ice_dig_2.png?v=2.4.1",
    iceDig3: "assets/ice_dig_3.png?v=2.4.1",
    iceDig4: "assets/ice_dig_4.png?v=2.4.1",
    iceDig5: "assets/ice_dig_5.png?v=2.4.1",
    warmth_t2: "assets/obj_warmth_t2.png?v=2.4.1",
    warmth_t3: "assets/obj_warmth_t3.png?v=2.4.1",
    warmth_t4: "assets/obj_warmth_t4.png?v=2.4.1",
    brazier: "assets/obj_brazier.png?v=2.4.1",
    brazier_oak_unlit: "assets/brazier_oak_unlit.png?v=2.4.1",
    brazier_w1: "assets/brazier_w1_burn.png?v=2.4.1",
    brazier_w2: "assets/brazier_w2_burn.png?v=2.4.1",
    brazier_w3: "assets/brazier_w3_burn.png?v=2.4.1",
    brazier_w4: "assets/brazier_w4_burn.png?v=2.4.1",
    brazier_w5: "assets/brazier_w5_burn.png?v=2.4.1"
  };

  const NPC_PNGS = {
    bear: "assets/npc_bear.png?v=2.4.1",
    penguin: "assets/npc_penguin.png?v=2.4.1",
    otter: "assets/npc_otter.png?v=2.4.1",
    raccoon: "assets/npc_raccoon.png?v=2.4.1",
    fox: "assets/npc_fox.png?v=2.4.1",
    rabbit: "assets/npc_rabbit.png?v=2.4.1",
    local_s6: "assets/npc_local_s6.png?v=2.4.1",
    local_s7: "assets/npc_local_s7.png?v=2.4.1",
    local_s8: "assets/npc_local_s8.png?v=2.4.1",
    local_s9: "assets/npc_local_s9.png?v=2.4.1",
    local_s10: "assets/npc_s10_note.png?v=2.4.1",
    kimura: "assets/npc_kimura.png?v=2.4.1"
  };

  const SPOT_NPC_MAP = {
    s1: "bear",
    s2: "penguin",
    s3: "raccoon",
    s4: "otter",
    s5: "rabbit",
    s6: "fox",
    s7: "local_s7",
    s8: "local_s8",
    s9: "local_s9",
    s10: "local_s10",
  };

  const SCENE_PNGS = {
    bg_title: "assets/v07/bg_title_v07_sunset.webp?v=2.4.1",
    bg_above_spot1: "assets/bg_above_spot1.png?v=2.4.1",
    bg_above_s1: "assets/v07/area1/bg_s1_day_closed.webp?v=2.4.15",
    bg_underwater_s1_v2: "assets/v07/fishing/bg_uw_s1_day_v4.png?v=2.4.1",
    bg_above_s1_sunset: "assets/v07/area1/bg_s1_sunset_closed.webp?v=2.4.15",
    bg_above_s1_night: "assets/v07/area1/bg_s1_night_closed.webp?v=2.4.15",
    bg_above_s2: "assets/v07/area2/bg_s2_day_closed.webp?v=2.4.15",
    bg_above_s2_sunset: "assets/v07/area2/bg_s2_sunset_closed.webp?v=2.4.15",
    bg_above_s2_night: "assets/v07/area2/bg_s2_night_closed.webp?v=2.4.15",
    bg_above_s3: "assets/v07/area3/bg_s3_day_tent_closed.webp?v=2.4.16",
    bg_above_s3_tent: "assets/v07/area3/bg_s3_day_tent_closed.webp?v=2.4.16",
    bg_above_s3_sunset: "assets/bg_above_s3_sunset.png?v=2.4.1",
    bg_above_s3_night: "assets/bg_above_s3_night.png?v=2.4.1",
    bg_above_s4: "assets/v07/area4/bg_area4_day_closed.webp?v=2.4.17",
    bg_above_s4_sunset: "assets/v07/area4/bg_area4_day_closed.webp?v=2.4.17",
    bg_above_s4_night: "assets/v07/area4/bg_area4_day_closed.webp?v=2.4.17",
    // 임시 배경 매핑: s5(굽이 얼음강)->s8, s6(바위 계곡)->s5, s7(바위 호수)->s7, s8(빙하 협곡)->s10, s9(눈보라 호수)->s11, s10(얼음 동굴)->s12
    bg_above_s5: "assets/v07/area5/bg_area5_day_closed.webp?v=2.4.17",
    bg_above_s5_sunset: "assets/v07/area5/bg_area5_day_closed.webp?v=2.4.17",
    bg_above_s5_night: "assets/v07/area5/bg_area5_day_closed.webp?v=2.4.17",
    bg_above_s6: "assets/v07/area7/bg_area7_day_closed.webp?v=2.4.17",
    bg_above_s6_sunset: "assets/v07/area7/bg_area7_day_closed.webp?v=2.4.17",
    bg_above_s6_night: "assets/v07/area7/bg_area7_day_closed.webp?v=2.4.17",
    bg_above_s7: "assets/v07/area9/bg_area9_day_closed.webp?v=2.4.17",
    bg_above_s7_sunset: "assets/v07/area9/bg_area9_day_closed.webp?v=2.4.17",
    bg_above_s7_night: "assets/v07/area9/bg_area9_day_closed.webp?v=2.4.17",
    bg_above_s8: "assets/v07/area10/bg_area10_day_closed.webp?v=2.4.17",
    bg_above_s8_sunset: "assets/v07/area10/bg_area10_day_closed.webp?v=2.4.17",
    bg_above_s8_night: "assets/v07/area10/bg_area10_day_closed.webp?v=2.4.17",
    bg_above_s9: "assets/v07/area11/bg_area11_day_closed.webp?v=2.4.17",
    bg_above_s9_sunset: "assets/v07/area11/bg_area11_day_closed.webp?v=2.4.17",
    bg_above_s9_night: "assets/v07/area11/bg_area11_day_closed.webp?v=2.4.17",
    bg_above_s10: "assets/v07/area12/bg_area12_day_closed.webp?v=2.4.17",
    bg_above_s10_sunset: "assets/v07/area12/bg_area12_day_closed.webp?v=2.4.17",
    bg_above_s10_night: "assets/v07/area12/bg_area12_day_closed.webp?v=2.4.17",
    // 12지역 복원 신규 지역(임시 배경): s6b 세갈래 합류지 -> 옛 s9 산맥 강 상류, s8u 바위 계곡 상류 -> 옛 s6 붉은 바위 계곡
    bg_above_s6b: "assets/v07/area6/bg_area6_day_closed.webp?v=2.4.17",
    bg_above_s6b_sunset: "assets/v07/area6/bg_area6_day_closed.webp?v=2.4.17",
    bg_above_s6b_night: "assets/v07/area6/bg_area6_day_closed.webp?v=2.4.17",
    bg_above_s8u: "assets/v07/area8/bg_area8_day_closed.webp?v=2.4.17",
    bg_above_s8u_sunset: "assets/v07/area8/bg_area8_day_closed.webp?v=2.4.17",
    bg_above_s8u_night: "assets/v07/area8/bg_area8_day_closed.webp?v=2.4.17",
    bg_shop: "assets/bg_shop.png?v=2.4.1",
    bg_tent: "assets/bg_tent.png?v=2.4.1",
    bg_hospital: "assets/bg_hospital.png?v=2.4.1",
    bg_worldmap: "assets/v07/worldmap/worldmap_final12_clean.webp?v=2.4.14",
    bg_hospital: "assets/bg_hospital.png?v=2.4.1"
  };

  const imgs = {};

  function loadAll() {
    for (const [k, src] of Object.entries(FISH_PNGS)) {
      const im = new Image(); im.src = src; imgs['fish_' + k] = im;
    }
    for (const [k, src] of Object.entries(CHAR_PNGS)) {
      const im = new Image(); im.src = src; imgs[k] = im;
    }
    for (const [k, src] of Object.entries(OBJ_PNGS)) {
      const im = new Image(); im.src = src; imgs['obj_' + k] = im;
    }
    for (const [k, src] of Object.entries(NPC_PNGS)) {
      const im = new Image(); im.src = src; imgs['npc_' + k] = im;
    }
    for (const [k, src] of Object.entries(SCENE_PNGS)) {
      const im = new Image(); im.src = src; imgs['scene_' + k] = im;
    }
  }

  function getChar(key) {
    const im = imgs[key];
    return im && im.complete && im.naturalWidth > 0 ? im : null;
  }

  function getObj(key) {
    const im = imgs['obj_' + key];
    return im && im.complete && im.naturalWidth > 0 ? im : null;
  }

  function getScene(key) {
    const im = imgs['scene_' + key];
    return im && im.complete && im.naturalWidth > 0 ? im : null;
  }

  function getSpotBgUrl(spotId) {
    return SCENE_PNGS['bg_above_' + spotId] || SCENE_PNGS.bg_above_spot1;
  }

  function getNpcKey(idOrSpot) {
    return NPC_PNGS[idOrSpot] ? idOrSpot : (SPOT_NPC_MAP[idOrSpot] || null);
  }

  function getNpcUrl(idOrSpot) {
    const key = getNpcKey(idOrSpot);
    return key ? NPC_PNGS[key] : null;
  }

  function getNpc(idOrSpot) {
    const key = getNpcKey(idOrSpot);
    if (!key) return null;
    const im = imgs['npc_' + key];
    return im && im.complete && im.naturalWidth > 0 ? im : null;
  }

  function getFishCanvas(fish) {
    const key = (fish && (fish.spriteKey || fish.id)) || 'smelt';
    const im = imgs['fish_' + key] || imgs['fish_smelt'];
    if (im && im.complete && im.naturalWidth > 0) return im;
    // Minimal fallback while image loads
    const c = document.createElement('canvas');
    c.width = 48; c.height = 48;
    return c;
  }

  function getFishDataUrl(fish) {
    const key = (fish && (fish.spriteKey || fish.id)) || 'smelt';
    return FISH_PNGS[key] || FISH_PNGS.smelt;
  }

  const SKILL_EMOJI = {
    pick:"⛏", heart:"❤", bolt:"⚡", flame:"🔥", sun:"☀",
    reel:"🎣", shield:"🛡", cool:"❄", counter:"⚔", fist:"👊",
    coin:"🪙", trophy:"🏆", ripple:"🌊", clover:"🍀", star:"✨"
  };

  loadAll();
  return { getChar, getObj, getScene, getSpotBgUrl, getNpcUrl, getNpc, getNpcKey, getFishCanvas, getFishDataUrl, SKILL_EMOJI };
})();

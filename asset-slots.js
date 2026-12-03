// F198 · 由 tools/_f198_slots.py 从 AssetSlots.ts 生成，请勿手改。
// 编辑器「资源位」页签与游戏运行时共用同一份规格。
window.__ASSET_SLOTS__ = {
  "schema": 1,
  "total": 26,
  "slots": [
    {
      "id": "hero",
      "group": "character",
      "label": "主角贴图",
      "w": 240,
      "h": 290,
      "anchor": [
        0.5,
        0.5
      ],
      "facing": "up",
      "placeholder": "Game.drawArt(Art.planeArt)",
      "official": "hero-neon/spriteFrame",
      "layer": "heroSprite",
      "note": "单张透明 PNG；已有正式资源，机头朝上，锚点居中"
    },
    {
      "id": "heroLine",
      "group": "character",
      "label": "主角线稿占位",
      "w": 108,
      "h": 115,
      "anchor": [
        0.5,
        0.5
      ],
      "facing": "up",
      "placeholder": "Game.drawArt(Art.planeArt, 1.15)",
      "official": null,
      "layer": "playerG",
      "note": "纯代码线稿；正式主角序列帧按 108×115 包围盒出图"
    },
    {
      "id": "player3d",
      "group": "character",
      "label": "机库 3D 主角",
      "w": 108,
      "h": 115,
      "anchor": [
        0.5,
        0.5
      ],
      "facing": "up",
      "placeholder": "Plane3D / Player3D Graphics",
      "official": null,
      "layer": "plane3d",
      "note": "机库展示用；换模型 / 序列帧时按同一包围盒 fit"
    },
    {
      "id": "enemy",
      "group": "character",
      "label": "敌机",
      "w": 64,
      "h": 64,
      "anchor": [
        0.5,
        0.5
      ],
      "facing": "down",
      "placeholder": "Game.drawArt(Art.enemyArt)",
      "official": null,
      "layer": "@node",
      "note": "按 shape 出序列帧；机头朝下，包围盒随体型缩放"
    },
    {
      "id": "boss",
      "group": "character",
      "label": "Boss",
      "w": 180,
      "h": 140,
      "anchor": [
        0.5,
        0.5
      ],
      "facing": "down",
      "placeholder": "Game.drawArt(Art.bossArt)",
      "official": null,
      "layer": "@node",
      "note": "按品质出多套序列帧；机头朝下"
    },
    {
      "id": "thruster",
      "group": "character",
      "label": "主角尾焰",
      "w": 60,
      "h": 90,
      "anchor": [
        0.5,
        0.0
      ],
      "facing": "none",
      "placeholder": "Game.animateThruster",
      "official": null,
      "layer": "thrusterG",
      "note": "循环序列帧，锚点在喷口"
    },
    {
      "id": "normalBullet",
      "group": "fx",
      "label": "B 普通机枪弹",
      "w": 10,
      "h": 34,
      "anchor": [
        0.5,
        0.5
      ],
      "facing": "up",
      "placeholder": "WeaponArt.drawNormalBullets",
      "official": null,
      "layer": "fxG",
      "note": "单帧弹丸 + 拖影序列帧"
    },
    {
      "id": "leafBullet",
      "group": "fx",
      "label": "C 叶绿弹",
      "w": 16,
      "h": 30,
      "anchor": [
        0.5,
        0.5
      ],
      "facing": "up",
      "placeholder": "WeaponArt.drawLeafHead",
      "official": null,
      "layer": "fxG",
      "note": "纺锤粒子团循环序列帧"
    },
    {
      "id": "prismFx",
      "group": "fx",
      "label": "A 终极棱镜",
      "w": 420,
      "h": 760,
      "anchor": [
        0.5,
        0.5
      ],
      "facing": "up",
      "placeholder": "WeaponArt.drawPrismFx",
      "official": null,
      "layer": "fxG",
      "note": "全屏序列帧；六道收拢 → 贯穿光束"
    },
    {
      "id": "bounceFx",
      "group": "fx",
      "label": "D 弹射弹",
      "w": 16,
      "h": 26,
      "anchor": [
        0.5,
        0.5
      ],
      "facing": "up",
      "placeholder": "WeaponArt.drawBounceBullets",
      "official": null,
      "layer": "fxG",
      "note": "弹丸 + 电弧序列帧"
    },
    {
      "id": "musketFx",
      "group": "fx",
      "label": "E 火枪弹 / 枪口焰",
      "w": 60,
      "h": 60,
      "anchor": [
        0.5,
        0.5
      ],
      "facing": "up",
      "placeholder": "WeaponArt.drawMusketFx",
      "official": null,
      "layer": "fxG",
      "note": "枪口焰 / 白烟序列帧"
    },
    {
      "id": "laserFx",
      "group": "fx",
      "label": "G 激光武器",
      "w": 40,
      "h": 760,
      "anchor": [
        0.5,
        0.5
      ],
      "facing": "up",
      "placeholder": "WeaponArt.drawLaserFx",
      "official": null,
      "layer": "fxG",
      "note": "蓄力 / 满束 / 收束三段序列帧"
    },
    {
      "id": "battleFx",
      "group": "fx",
      "label": "战斗特效层（敌弹 / 火花）",
      "w": 420,
      "h": 760,
      "anchor": [
        0.5,
        0.5
      ],
      "facing": "none",
      "placeholder": "Game.syncBattle / drawFxes",
      "official": null,
      "layer": "fxG",
      "note": "命中火花 / 碎片 / 敌弹序列帧"
    },
    {
      "id": "battleFxOverlay",
      "group": "fx",
      "label": "结算帧特效层",
      "w": 420,
      "h": 760,
      "anchor": [
        0.5,
        0.5
      ],
      "facing": "none",
      "placeholder": "Game.drawFxOnly",
      "official": null,
      "layer": "fxG",
      "note": "坠毁 / 通关爆炸序列帧"
    },
    {
      "id": "warp",
      "group": "fx",
      "label": "空间扭曲波前",
      "w": 420,
      "h": 760,
      "anchor": [
        0.5,
        0.5
      ],
      "facing": "none",
      "placeholder": "Game.drawWarp",
      "official": null,
      "layer": "warpG",
      "note": "全屏波前序列帧"
    },
    {
      "id": "aura",
      "group": "fx",
      "label": "稀有度光环",
      "w": 120,
      "h": 120,
      "anchor": [
        0.5,
        0.5
      ],
      "facing": "none",
      "placeholder": "Game.drawAuras",
      "official": null,
      "layer": "auraG",
      "note": "按品质 7 套光环序列帧"
    },
    {
      "id": "combo",
      "group": "fx",
      "label": "连击特效",
      "w": 220,
      "h": 120,
      "anchor": [
        0.5,
        0.5
      ],
      "facing": "none",
      "placeholder": "Game.drawComboFx",
      "official": null,
      "layer": "rankG",
      "note": "连击字效 / 评价带序列帧"
    },
    {
      "id": "uiFrame",
      "group": "ui",
      "label": "主界面 / 战斗 HUD 框",
      "w": 420,
      "h": 760,
      "anchor": [
        0.5,
        0.5
      ],
      "facing": "none",
      "placeholder": "Game.renderUI",
      "official": null,
      "layer": "uiG",
      "note": "九宫格面板底图 + 按钮态图集"
    },
    {
      "id": "uiOverlay",
      "group": "ui",
      "label": "浮层 / 对话框",
      "w": 400,
      "h": 460,
      "anchor": [
        0.5,
        0.5
      ],
      "facing": "none",
      "placeholder": "Game.renderOverlay",
      "official": null,
      "layer": "ovG",
      "note": "九宫格对话框底板"
    },
    {
      "id": "uiXp",
      "group": "ui",
      "label": "经验条 / 状态卡",
      "w": 180,
      "h": 56,
      "anchor": [
        0.0,
        1.0
      ],
      "facing": "none",
      "placeholder": "Game.syncXp",
      "official": null,
      "layer": "xpG",
      "note": "状态卡九宫格 + 进度条图集"
    },
    {
      "id": "uiBackground",
      "group": "ui",
      "label": "深空背景带",
      "w": 420,
      "h": 760,
      "anchor": [
        0.5,
        0.5
      ],
      "facing": "none",
      "placeholder": "Game.drawBackground",
      "official": null,
      "layer": "bgG",
      "note": "整屏背景图"
    },
    {
      "id": "uiStars",
      "group": "ui",
      "label": "视差星空图块",
      "w": 420,
      "h": 760,
      "anchor": [
        0.5,
        0.5
      ],
      "facing": "none",
      "placeholder": "Game.drawStarTile",
      "official": null,
      "layer": "bgG",
      "note": "远 / 近两层无缝图块"
    },
    {
      "id": "uiPad",
      "group": "ui",
      "label": "改装页作战台",
      "w": 420,
      "h": 760,
      "anchor": [
        0.5,
        0.5
      ],
      "facing": "none",
      "placeholder": "Game.stepPad",
      "official": null,
      "layer": "padG",
      "note": "网格舞台 / 全息圆台底图"
    },
    {
      "id": "uiRipple",
      "group": "ui",
      "label": "点击涟漪 / 转场速度线",
      "w": 420,
      "h": 760,
      "anchor": [
        0.5,
        0.5
      ],
      "facing": "none",
      "placeholder": "Game.drawUiFx",
      "official": null,
      "layer": "uiFxG",
      "note": "点击反馈序列帧"
    },
    {
      "id": "uiBars",
      "group": "ui",
      "label": "敌机血条",
      "w": 64,
      "h": 7,
      "anchor": [
        0.5,
        0.5
      ],
      "facing": "none",
      "placeholder": "Game.drawEnemyBars",
      "official": null,
      "layer": "fxG",
      "note": "血条底 / 填充九宫格"
    },
    {
      "id": "uiBossBar",
      "group": "ui",
      "label": "Boss 血条",
      "w": 380,
      "h": 18,
      "anchor": [
        0.5,
        0.5
      ],
      "facing": "none",
      "placeholder": "Game.drawBossBar",
      "official": null,
      "layer": "fxG",
      "note": "Boss 血条底 / 填充九宫格"
    }
  ]
};

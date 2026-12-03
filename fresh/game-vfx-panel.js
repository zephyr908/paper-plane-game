/* F196 · 游戏内特效调参面板
 * ---------------------------------------------------------------------------
 * 画面由游戏本体 Cocos / WeaponArt.ts 渲染，本文件只做「控件 → 参数」这一段：
 *   改值 → 同源 localStorage['vfx-preview.game.v1'] → __planeVfx.refresh()
 *        → Game.applyVfxParams() → WeaponArt.WP + WeaponParams.RAW 当帧刷新。
 * 不画任何一根线、不维护第二份武器实现。控件定义来自 game-vfx-controls.js
 * （由 tools/_f196_controls.py 从编辑器 DOM 一次性抽取）。
 */
(function () {
  'use strict';
  var KEY = 'vfx-preview.game.v1';
  var CTRL = null, VFX = null, params = null, scope = 'weapon', weapon = 0;
  var saves = 0, ready = false;
  var $ = function (id) { return document.getElementById(id); };

  var CSS = [
    '#vfxToggle{position:absolute;top:10px;right:10px;z-index:10001;padding:7px 12px;',
    'border:1px solid #2b4a68;background:rgba(9,18,32,.86);color:#cfe4ef;',
    'border-radius:8px;font:13px/1.4 sans-serif;cursor:pointer;letter-spacing:.5px}',
    '#vfxToggle:hover{border-color:#59a8ff;color:#fff}',
    '#vfxPanel{position:absolute;top:0;right:0;width:min(360px,92vw);height:100%;',
    'z-index:10000;box-sizing:border-box;overflow-y:auto;background:rgba(9,18,32,.95);',
    'border-left:1px solid #2b4a68;color:#cfe4ef;font:13px/1.55 sans-serif;padding:14px 16px 40px}',
    '#vfxPanel.hidden{display:none}',
    '#vfxPanel h2{margin:0 0 12px;font-size:14px;font-weight:500;color:#e8f4ff}',
    '#vfxClose{float:right;cursor:pointer;border:0;background:none;color:#8fb0c8;font-size:18px;line-height:1}',
    '#vfxPanel .bar{display:flex;gap:8px;align-items:center;margin-bottom:8px}',
    '#vfxPanel select,#vfxPanel button.act{flex:1;min-width:0;background:#13283d;color:#cfe4ef;',
    'border:1px solid #2b4a68;border-radius:6px;padding:5px 7px;font:13px sans-serif}',
    '#vfxPanel button.act{cursor:pointer;text-align:center;flex:0 0 auto}',
    '#vfxStatus{font-size:12px;color:#8fb0c8;margin:4px 0 12px;min-height:18px}',
    '#vfxPanel details{border-top:1px solid #1d3550;padding:7px 0 4px}',
    '#vfxPanel summary{cursor:pointer;color:#59c8ff;font-size:13px;outline:none}',
    '#vfxPanel .row{padding:5px 2px;border-bottom:1px solid rgba(45,74,104,.35)}',
    '#vfxPanel .lab{display:flex;justify-content:space-between;gap:8px;font-size:12px;color:#b9d2e4}',
    '#vfxPanel .val{color:#ffd85c;font-variant-numeric:tabular-nums}',
    '#vfxPanel input[type=range]{width:100%;margin:4px 0 0;accent-color:#59a8ff}',
    '#vfxPanel input[type=color]{width:52px;height:22px;border:1px solid #2b4a68;',
    'background:none;padding:0;vertical-align:middle}',
    '#vfxPanel input[type=checkbox]{accent-color:#59a8ff;vertical-align:middle}',
    '#vfxPanel .swrow{display:flex;align-items:center;gap:8px;font-size:12px}',
    '#vfxPanel select.ctl{width:100%;margin-top:4px}',
    '#vfxPanel .sub2{font-size:12px;color:#7f9db5;margin:8px 0 2px}'
  ].join('');

  function baseParams() {
    return Object.assign({}, CTRL.defaults);
  }

  function loadParams() {
    params = baseParams();
    try {
      var r = new XMLHttpRequest();
      r.open('GET', 'game-data.json?t=' + Date.now(), false);
      r.send();
      if (r.status === 200 || r.status === 0) {
        var j = JSON.parse(r.responseText);
        if (j && j.vfxParams && j.vfxParams.params) Object.assign(params, j.vfxParams.params);
      }
    } catch (e) { /* 用内置控件默认兜底 */ }
    try {
      var s = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (s && s.params) Object.assign(params, s.params);
    } catch (e) { /* 存档坏了就当没存过 */ }
  }

  function status() {
    var el = $('vfxStatus');
    if (!el) return;
    try {
      var i = VFX.info();
      el.textContent = (i.wr.active ? '已接管 · ' + i.wr.source : '出厂默认') +
        ' · ' + i.wr.saved + '/' + i.wr.total + ' 项 · WP ' + i.wp.applied + ' 键';
    } catch (e) { el.textContent = '参数已保存'; }
  }

  function save() {
    var payload = { schema: 1, ts: Date.now(), source: 'game-panel', params: params };
    try { localStorage.setItem(KEY, JSON.stringify(payload)); } catch (e) { /* 隐私模式 */ }
    saves++;
    VFX.refresh();
    status();
  }

  function display(c, v) {
    if (c.type === 'range') {
      var st = Number(c.step || 1);
      var n = Number(v);
      return st >= 1 ? String(Math.round(n)) : n.toFixed(st < 0.1 ? 2 : 1);
    }
    return String(v);
  }

  function makeRow(c) {
    var row = document.createElement('div');
    row.className = 'row';
    var id = 'vfxc_' + c.id;
    var v = params[c.id];
    if (c.type === 'bool') {
      var sw = document.createElement('label');
      sw.className = 'swrow';
      var box = document.createElement('input');
      box.type = 'checkbox'; box.id = id; box.checked = !!v;
      box.onchange = function () { params[c.id] = box.checked; save(); };
      var txt = document.createElement('span');
      txt.textContent = c.label;
      if (c.title) { sw.title = c.title; txt.title = c.title; }
      sw.appendChild(box); sw.appendChild(txt); row.appendChild(sw);
      return row;
    }
    var lab = document.createElement('div');
    lab.className = 'lab';
    var name = document.createElement('span');
    name.textContent = c.label;
    if (c.title) { name.title = c.title; lab.title = c.title; }
    var val = document.createElement('span');
    val.className = 'val'; val.id = id + 'Val'; val.textContent = display(c, v);
    lab.appendChild(name); lab.appendChild(val); row.appendChild(lab);

    var ctl;
    if (c.type === 'select') {
      ctl = document.createElement('select');
      ctl.className = 'ctl';
      (c.options || []).forEach(function (o) {
        var op = document.createElement('option');
        op.value = o.v; op.textContent = o.t || o.v; ctl.appendChild(op);
      });
      ctl.value = String(v);
      ctl.onchange = function () { params[c.id] = ctl.value; val.textContent = ctl.value; save(); };
    } else if (c.type === 'color') {
      ctl = document.createElement('input');
      ctl.type = 'color'; ctl.value = String(v);
      ctl.oninput = function () { params[c.id] = ctl.value; val.textContent = ctl.value; save(); };
    } else {
      ctl = document.createElement('input');
      ctl.type = 'range';
      if (c.min !== undefined) ctl.min = c.min;
      if (c.max !== undefined) ctl.max = c.max;
      if (c.step !== undefined) ctl.step = c.step;
      ctl.value = String(v);
      ctl.oninput = function () {
        params[c.id] = ctl.value;
        val.textContent = display(c, ctl.value);
        save();
      };
    }
    ctl.id = id;
    if (c.title) ctl.title = c.title;
    row.appendChild(ctl);
    return row;
  }

  function visible(c) {
    if (scope === 'all') return true;
    return c.group === 'grpGlobal' || c.weapon === weapon;
  }

  function renderList() {
    var host = $('vfxList');
    if (!host) return;
    host.innerHTML = '';
    var groups = {}, order = [];
    CTRL.controls.forEach(function (c) {
      if (!visible(c)) return;
      if (!groups[c.group]) { groups[c.group] = []; order.push(c.group); }
      groups[c.group].push(c);
    });
    order.forEach(function (g) {
      var d = document.createElement('details');
      d.open = (g === 'grpGlobal' || scope === 'weapon');
      var s = document.createElement('summary');
      s.textContent = (CTRL.sectionNames[g] || g) + ' · ' + groups[g].length + ' 项';
      d.appendChild(s);
      var lastSub = null;
      groups[g].forEach(function (c) {
        if (c.section && c.section !== lastSub) {
          var sub = document.createElement('div');
          sub.className = 'sub2'; sub.textContent = c.section; d.appendChild(sub);
          lastSub = c.section;
        }
        d.appendChild(makeRow(c));
      });
      host.appendChild(d);
    });
  }

  function syncControls() {
    CTRL.controls.forEach(function (c) {
      var el = $('vfxc_' + c.id);
      if (!el) return;
      var v = params[c.id];
      if (c.type === 'bool') el.checked = !!v;
      else el.value = String(v);
      var vv = $('vfxc_' + c.id + 'Val');
      if (vv) vv.textContent = display(c, v);
    });
  }

  function build() {
    var style = document.createElement('style');
    style.textContent = CSS; document.head.appendChild(style);

    var btn = document.createElement('button');
    btn.id = 'vfxToggle'; btn.textContent = '特效调参';
    btn.title = '在游戏画面里直接调武器特效，改一个值当帧生效（画面就是游戏本体）';
    document.body.appendChild(btn);

    var p = document.createElement('div');
    p.id = 'vfxPanel'; p.className = 'hidden';
    p.innerHTML = '<button id="vfxClose" title="收起面板">×</button>' +
      '<h2>游戏内特效调参</h2>' +
      '<div class="bar"><select id="vfxWeaponSel" title="切换当前主武器，控件跟着换"></select>' +
      '<select id="vfxScopeSel" title="只看当前武器与通用，或展开全部控件">' +
      '<option value="weapon">当前武器 + 通用</option><option value="all">全部控件</option></select></div>' +
      '<div class="bar"><button class="act" id="vfxReset" title="清掉本机保存，回到出厂默认画面">恢复出厂</button>' +
      '<button class="act" id="vfxAll" title="展开 / 收起所有分组">展开分组</button></div>' +
      '<div id="vfxStatus"></div><div id="vfxList"></div>';
    document.body.appendChild(p);

    // 面板上的指针事件不要漏给 Cocos 的输入系统
    ['mousedown', 'mouseup', 'touchstart', 'touchend', 'click'].forEach(function (ev) {
      p.addEventListener(ev, function (e) { e.stopPropagation(); }, false);
      btn.addEventListener(ev, function (e) { e.stopPropagation(); }, false);
    });

    var wsel = $('vfxWeaponSel');
    CTRL.weaponNames.forEach(function (n, i) {
      var o = document.createElement('option'); o.value = String(i); o.textContent = n; wsel.appendChild(o);
    });
    wsel.value = String(weapon);
    wsel.onchange = function () {
      weapon = Number(wsel.value);
      VFX.setWeapon(weapon);
      renderList();
    };
    $('vfxScopeSel').onchange = function (e) { scope = e.target.value; renderList(); };
    $('vfxReset').onclick = function () {
      VFX.reset(); params = baseParams(); syncControls(); status(); renderList();
    };
    $('vfxAll').onclick = function () {
      var ds = p.querySelectorAll('details');
      var open = Array.prototype.some.call(ds, function (d) { return !d.open; });
      Array.prototype.forEach.call(ds, function (d) { d.open = open; });
    };
    // 展开后浮动按钮让位给标题栏的关闭按钮，避免右上角两个入口重叠
    var setOpen = function (open) {
      p.classList.toggle('hidden', !open);
      btn.style.display = open ? 'none' : '';
    };
    btn.onclick = function () { setOpen(p.classList.contains('hidden')); };
    $('vfxClose').onclick = function () { setOpen(false); };
    p.__setOpen = setOpen;

    renderList(); status();
  }

  function boot() {
    if (!window.__WEAPON_CONTROLS__ || !window.__planeVfx || !window.__planeProbe) return false;
    CTRL = window.__WEAPON_CONTROLS__;
    VFX = window.__planeVfx;
    weapon = VFX.weapon();
    loadParams();
    build();
    ready = true;
    // 只读验真接口：不写游戏状态，方便自动化确认面板与运行时同源
    window.__vfxPanel = {
      state: function () {
        return {
          ready: ready, weapon: weapon, scope: scope, saves: saves,
          controls: CTRL.controls.length, visible: document.querySelectorAll('#vfxList .row').length,
          params: params, info: VFX.info(),
          open: !$('vfxPanel').classList.contains('hidden')
        };
      },
      set: function (id, value) {
        var c = CTRL.controls.filter(function (x) { return x.id === id; })[0];
        if (!c) return false;
        params[id] = value;
        syncControls(); save();
        return true;
      },
      toggle: function () {
        var p = $('vfxPanel');
        p.__setOpen(p.classList.contains('hidden'));
        return !p.classList.contains('hidden');
      },
      weapon: function (i) { weapon = i; VFX.setWeapon(i); $('vfxWeaponSel').value = String(i); renderList(); return weapon; }
    };
    return true;
  }

  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    if (boot() || tries > 400) clearInterval(timer);
  }, 50);
})();

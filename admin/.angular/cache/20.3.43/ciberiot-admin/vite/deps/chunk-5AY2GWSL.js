// node_modules/@ionic/core/components/p-Dz7DXT_I.js
var n = class {
  constructor() {
    this.m = /* @__PURE__ */ new Map();
  }
  reset(t4) {
    this.m = new Map(Object.entries(t4));
  }
  get(t4, n3) {
    const e2 = this.m.get(t4);
    return void 0 !== e2 ? e2 : n3;
  }
  getBoolean(t4, n3 = false) {
    const e2 = this.m.get(t4);
    return void 0 === e2 ? n3 : "string" == typeof e2 ? "true" === e2 : !!e2;
  }
  getNumber(t4, n3) {
    const e2 = parseFloat(this.m.get(t4));
    return isNaN(e2) ? void 0 !== n3 ? n3 : NaN : e2;
  }
  set(t4, n3) {
    this.m.set(t4, n3);
  }
};
var e = new n();
var u;
!(function(t4) {
  t4.OFF = "OFF", t4.ERROR = "ERROR", t4.WARN = "WARN";
})(u || (u = {}));
var f = (t4, ...n3) => {
  const o3 = e.get("logLevel", u.WARN);
  if ([u.WARN].includes(o3)) return console.warn(`[Ionic Warning]: ${t4}`, ...n3);
};
var a = (t4, ...n3) => {
  const o3 = e.get("logLevel", u.ERROR);
  if ([u.ERROR, u.WARN].includes(o3)) return console.error(`[Ionic Error]: ${t4}`, ...n3);
};
var v = ((t4) => (t4.Undefined = "undefined", t4.Null = "null", t4.String = "string", t4.Number = "number", t4.SpecialNumber = "number", t4.Boolean = "boolean", t4.BigInt = "bigint", t4))(v || {});
var p = ((t4) => (t4.Array = "array", t4.Date = "date", t4.Map = "map", t4.Object = "object", t4.RegularExpression = "regexp", t4.Set = "set", t4.Channel = "channel", t4.Symbol = "symbol", t4))(p || {});
var j = (t4) => {
  if (t4.__stencil__getHostRef) return t4.__stencil__getHostRef();
};
var N = (t4, n3) => (0, console.error)(t4, n3);
var I = "undefined" != typeof window ? window : {};
var L = I.HTMLElement || class {
};
var T = { i: 0, u: "", jmp: (t4) => t4(), raf: (t4) => requestAnimationFrame(t4), ael: (t4, n3, e2, o3) => t4.addEventListener(n3, e2, o3), rel: (t4, n3, e2, o3) => t4.removeEventListener(n3, e2, o3), ce: (t4, n3) => new CustomEvent(t4, n3) };
var A = (() => {
  var t4;
  let n3 = false;
  try {
    null == (t4 = I.document) || t4.addEventListener("e", null, Object.defineProperty({}, "passive", { get() {
      n3 = true;
    } }));
  } catch (t5) {
  }
  return n3;
})();
var R = (() => {
  try {
    return !!I.document.adoptedStyleSheets && (new CSSStyleSheet(), "function" == typeof new CSSStyleSheet().replaceSync);
  } catch (t4) {
  }
  return false;
})();
var _ = !!R && (() => !!I.document && Object.getOwnPropertyDescriptor(I.document.adoptedStyleSheets, "length").writable)();
var B = false;
var F = [];
var U = [];
var D = () => {
  var t4;
  return (null == (t4 = I.document) ? void 0 : t4.hidden) ? setTimeout(V, 16) : T.raf(V);
};
var H = (t4, n3) => (e2) => {
  t4.push(e2), B || (B = true, n3 && 4 & T.i ? P(V) : D());
};
var W = (t4) => {
  for (let n3 = 0; n3 < t4.length; n3++) try {
    t4[n3](performance.now());
  } catch (t5) {
    N(t5);
  }
  t4.length = 0;
};
var V = () => {
  W(F), W(U), (B = F.length > 0) && D();
};
var P = (t4) => Promise.resolve(void 0).then(t4);
var q = H(F, false);
var z = H(U, true);
var zt = (t4) => {
  var n3;
  return null == (n3 = j(t4)) ? void 0 : n3.T;
};
var cn = "Capture";
var un = new RegExp(cn + "$");

// node_modules/@ionic/core/components/p-ZjP4CjeZ.js
var d = "undefined" != typeof window ? window : void 0;
var o = "undefined" != typeof document ? document : void 0;

// node_modules/@ionic/core/components/p-D3_0lGfA.js
var t;
var i = (e2, o3, i2) => {
  const n3 = o3.startsWith("animation") ? (r3 = e2, void 0 === t && (t = void 0 === r3.style.animationName && void 0 !== r3.style.webkitAnimationName ? "-webkit-" : ""), t) : "";
  var r3;
  e2.style.setProperty(n3 + o3, i2);
};
var n2 = (e2 = [], o3) => {
  if (void 0 !== o3) {
    const t4 = Array.isArray(o3) ? o3 : [o3];
    return [...e2, ...t4];
  }
  return e2;
};
var r = (t4) => {
  let r3, a2, s2, d2, l2, f2, c2, v2, m2, u2, p2, y = [], g = [], A2 = [], b = false, C = {}, E = [], h2 = [], S = {}, j2 = 0, k = false, D2 = false, R2 = true, T2 = false, w = true, F2 = false;
  const I2 = t4, W2 = [], K = [], M = [], P2 = [], Z = [], x = [], z2 = [], X = [], _2 = [], q2 = [], B3 = [], G = "function" == typeof AnimationEffect || void 0 !== d && "function" == typeof d.AnimationEffect, H2 = "function" == typeof Element && "function" == typeof Element.prototype.animate && G, J = () => B3, L2 = (e2, o3) => {
    const t5 = o3.findIndex(((o4) => o4.c === e2));
    t5 > -1 && o3.splice(t5, 1);
  }, N2 = (e2, o3) => (((null == o3 ? void 0 : o3.oneTimeCallback) ? K : W2).push({ c: e2, o: o3 }), p2), O = () => {
    H2 && (B3.forEach(((e2) => {
      e2.cancel();
    })), B3.length = 0);
  }, Q = () => {
    x.forEach(((e2) => {
      (null == e2 ? void 0 : e2.parentNode) && e2.parentNode.removeChild(e2);
    })), x.length = 0;
  }, U2 = () => void 0 !== l2 ? l2 : c2 ? c2.getFill() : "both", V2 = () => void 0 !== v2 ? v2 : void 0 !== f2 ? f2 : c2 ? c2.getDirection() : "normal", Y = () => k ? "linear" : void 0 !== s2 ? s2 : c2 ? c2.getEasing() : "linear", $ = () => D2 ? 0 : void 0 !== m2 ? m2 : void 0 !== a2 ? a2 : c2 ? c2.getDuration() : 0, ee = () => void 0 !== d2 ? d2 : c2 ? c2.getIterations() : 1, oe = () => void 0 !== u2 ? u2 : void 0 !== r3 ? r3 : c2 ? c2.getDelay() : 0, te = () => {
    0 !== j2 && (j2--, 0 === j2 && ((() => {
      _2.forEach(((e3) => e3())), q2.forEach(((e3) => e3()));
      const e2 = R2 ? 1 : 0, o3 = E, t5 = h2, n3 = S;
      P2.forEach(((e3) => {
        const r4 = e3.classList;
        o3.forEach(((e4) => r4.add(e4))), t5.forEach(((e4) => r4.remove(e4)));
        for (const o4 in n3) n3.hasOwnProperty(o4) && i(e3, o4, n3[o4]);
      })), m2 = void 0, v2 = void 0, u2 = void 0, W2.forEach(((o4) => o4.c(e2, p2))), K.forEach(((o4) => o4.c(e2, p2))), K.length = 0, w = true, R2 && (T2 = true), R2 = true;
    })(), c2 && c2.animationFinish()));
  }, ie = () => {
    (() => {
      z2.forEach(((e3) => e3())), X.forEach(((e3) => e3()));
      const e2 = g, o3 = A2, t5 = C;
      P2.forEach(((n3) => {
        const r4 = n3.classList;
        e2.forEach(((e3) => r4.add(e3))), o3.forEach(((e3) => r4.remove(e3)));
        for (const e3 in t5) t5.hasOwnProperty(e3) && i(n3, e3, t5[e3]);
      }));
    })(), y.length > 0 && H2 && (P2.forEach(((e2) => {
      const o3 = e2.animate(y, { id: I2, delay: oe(), duration: $(), easing: Y(), iterations: ee(), fill: U2(), direction: V2() });
      o3.pause(), B3.push(o3);
    })), B3.length > 0 && (B3[0].onfinish = () => {
      te();
    })), b = true;
  }, ne = (e2) => {
    e2 = Math.min(Math.max(e2, 0), 0.9999), H2 && B3.forEach(((o3) => {
      o3.currentTime = o3.effect.getComputedTiming().delay + $() * e2, o3.pause();
    }));
  }, re = (e2) => {
    B3.forEach(((e3) => {
      e3.effect.updateTiming({ delay: oe(), duration: $(), easing: Y(), iterations: ee(), fill: U2(), direction: V2() });
    })), void 0 !== e2 && ne(e2);
  }, ae = (e2 = false, o3 = true, t5) => (e2 && Z.forEach(((i2) => {
    i2.update(e2, o3, t5);
  })), H2 && re(t5), p2), se = () => {
    b && (H2 ? B3.forEach(((e2) => {
      e2.pause();
    })) : P2.forEach(((e2) => {
      i(e2, "animation-play-state", "paused");
    })), F2 = true);
  }, de = (e2) => new Promise(((o3) => {
    (null == e2 ? void 0 : e2.sync) && (D2 = true, N2((() => D2 = false), { oneTimeCallback: true })), b || ie(), T2 && (H2 && (ne(0), re()), T2 = false), w && (j2 = Z.length + 1, w = false);
    const t5 = () => {
      L2(i2, K), o3();
    }, i2 = () => {
      L2(t5, M), o3();
    };
    N2(i2, { oneTimeCallback: true }), M.push({ c: t5, o: { oneTimeCallback: true } }), Z.forEach(((e3) => {
      e3.play();
    })), H2 ? (B3.forEach(((e3) => {
      e3.play();
    })), 0 !== y.length && 0 !== P2.length || te()) : te(), F2 = false;
  })), le = (e2, o3) => {
    const t5 = y[0];
    return void 0 === t5 || void 0 !== t5.offset && 0 !== t5.offset ? y = [{ offset: 0, [e2]: o3 }, ...y] : t5[e2] = o3, p2;
  };
  return p2 = { parentAnimation: c2, elements: P2, childAnimations: Z, id: I2, animationFinish: te, from: le, to: (e2, o3) => {
    const t5 = y[y.length - 1];
    return void 0 === t5 || void 0 !== t5.offset && 1 !== t5.offset ? y = [...y, { offset: 1, [e2]: o3 }] : t5[e2] = o3, p2;
  }, fromTo: (e2, o3, t5) => le(e2, o3).to(e2, t5), parent: (e2) => (c2 = e2, p2), play: de, pause: () => (Z.forEach(((e2) => {
    e2.pause();
  })), se(), p2), stop: () => {
    Z.forEach(((e2) => {
      e2.stop();
    })), b && (O(), b = false), k = false, D2 = false, w = true, v2 = void 0, m2 = void 0, u2 = void 0, j2 = 0, T2 = false, R2 = true, F2 = false, M.forEach(((e2) => e2.c(0, p2))), M.length = 0;
  }, destroy: (e2) => (Z.forEach(((o3) => {
    o3.destroy(e2);
  })), ((e3) => {
    O(), e3 && Q();
  })(e2), P2.length = 0, Z.length = 0, y.length = 0, W2.length = 0, K.length = 0, b = false, w = true, p2), keyframes: (e2) => {
    const o3 = y !== e2;
    return y = e2, o3 && ((e3) => {
      H2 && J().forEach(((o4) => {
        const t5 = o4.effect;
        if (t5.setKeyframes) t5.setKeyframes(e3);
        else {
          const i2 = new KeyframeEffect(t5.target, e3, t5.getTiming());
          o4.effect = i2;
        }
      }));
    })(y), p2;
  }, addAnimation: (e2) => {
    if (null != e2) if (Array.isArray(e2)) for (const o3 of e2) o3.parent(p2), Z.push(o3);
    else e2.parent(p2), Z.push(e2);
    return p2;
  }, addElement: (o3) => {
    if (null != o3) if (1 === o3.nodeType) P2.push(o3);
    else if (o3.length >= 0) for (let e2 = 0; e2 < o3.length; e2++) P2.push(o3[e2]);
    else a("createAnimation - Invalid addElement value.");
    return p2;
  }, update: ae, fill: (e2) => (l2 = e2, ae(true), p2), direction: (e2) => (f2 = e2, ae(true), p2), iterations: (e2) => (d2 = e2, ae(true), p2), duration: (e2) => (H2 || 0 !== e2 || (e2 = 1), a2 = e2, ae(true), p2), easing: (e2) => (s2 = e2, ae(true), p2), delay: (e2) => (r3 = e2, ae(true), p2), getWebAnimations: J, getKeyframes: () => y, getFill: U2, getDirection: V2, getDelay: oe, getIterations: ee, getEasing: Y, getDuration: $, afterAddRead: (e2) => (_2.push(e2), p2), afterAddWrite: (e2) => (q2.push(e2), p2), afterClearStyles: (e2 = []) => {
    for (const o3 of e2) S[o3] = "";
    return p2;
  }, afterStyles: (e2 = {}) => (S = e2, p2), afterRemoveClass: (e2) => (h2 = n2(h2, e2), p2), afterAddClass: (e2) => (E = n2(E, e2), p2), beforeAddRead: (e2) => (z2.push(e2), p2), beforeAddWrite: (e2) => (X.push(e2), p2), beforeClearStyles: (e2 = []) => {
    for (const o3 of e2) C[o3] = "";
    return p2;
  }, beforeStyles: (e2 = {}) => (C = e2, p2), beforeRemoveClass: (e2) => (A2 = n2(A2, e2), p2), beforeAddClass: (e2) => (g = n2(g, e2), p2), onFinish: N2, isRunning: () => 0 !== j2 && !F2, progressStart: (e2 = false, o3) => (Z.forEach(((t5) => {
    t5.progressStart(e2, o3);
  })), se(), k = e2, b || ie(), ae(false, true, o3), p2), progressStep: (e2) => (Z.forEach(((o3) => {
    o3.progressStep(e2);
  })), ne(e2), p2), progressEnd: (e2, o3, t5) => (k = false, Z.forEach(((i2) => {
    i2.progressEnd(e2, o3, t5);
  })), void 0 !== t5 && (m2 = t5), T2 = false, R2 = true, 0 === e2 ? (v2 = "reverse" === V2() ? "normal" : "reverse", "reverse" === v2 && (R2 = false), H2 ? (ae(), ne(1 - o3)) : (u2 = (1 - o3) * $() * -1, ae(false, false))) : 1 === e2 && (H2 ? (ae(), ne(o3)) : (u2 = o3 * $() * -1, ae(false, false))), void 0 === e2 || c2 || de(), p2) };
};

// node_modules/@ionic/core/components/p-EhcFjiqz.js
var t2 = (a2, i2) => {
  a2.componentOnReady ? a2.componentOnReady().then(((a3) => i2(a3))) : m((() => i2(a2)));
};
var m = (a2) => "function" == typeof __zone_symbol__requestAnimationFrame ? __zone_symbol__requestAnimationFrame(a2) : "function" == typeof requestAnimationFrame ? requestAnimationFrame(a2) : setTimeout(a2);

// node_modules/@ionic/core/components/p-BCgwUc_i.js
var r2 = "ionViewWillEnter";
var t3 = "ionViewDidEnter";
var s = "ionViewWillLeave";
var c = "ionViewDidLeave";
var l = "ionViewWillUnload";
var B2 = (n3) => {
  if (n3.classList.contains("ion-page")) return n3;
  return n3.querySelector(":scope > .ion-page, :scope > ion-nav, :scope > ion-tabs") || n3;
};

export {
  e,
  f,
  zt,
  o,
  r,
  t2 as t,
  r2,
  t3 as t2,
  s,
  c,
  l,
  B2 as B
};
//# sourceMappingURL=chunk-5AY2GWSL.js.map

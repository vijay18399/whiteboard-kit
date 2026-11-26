import {
  __async,
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-WDMUDEB6.js";

// ../../node_modules/fabric/dist/index.min.mjs
var e = Object.defineProperty;
var t = (t2, n2) => {
  let r2 = {};
  for (var i2 in t2) e(r2, i2, {
    get: t2[i2],
    enumerable: true
  });
  return n2 || e(r2, Symbol.toStringTag, {
    value: `Module`
  }), r2;
};
function n(e27) {
  return n = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function(e28) {
    return typeof e28;
  } : function(e28) {
    return e28 && typeof Symbol == `function` && e28.constructor === Symbol && e28 !== Symbol.prototype ? `symbol` : typeof e28;
  }, n(e27);
}
function r(e27) {
  var t2 = function(e28, t3) {
    if (n(e28) != `object` || !e28) return e28;
    var r2 = e28[Symbol.toPrimitive];
    if (r2 !== void 0) {
      var i2 = r2.call(e28, t3 || `default`);
      if (n(i2) != `object`) return i2;
      throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t3 === `string` ? String : Number)(e28);
  }(e27, `string`);
  return n(t2) == `symbol` ? t2 : t2 + ``;
}
function i(e27, t2, n2) {
  return (t2 = r(t2)) in e27 ? Object.defineProperty(e27, t2, {
    value: n2,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e27[t2] = n2, e27;
}
var a = class {
  constructor() {
    i(this, `browserShadowBlurConstant`, 1), i(this, `DPI`, 96), i(this, `devicePixelRatio`, typeof window < `u` ? window.devicePixelRatio : 1), i(this, `perfLimitSizeTotal`, 2097152), i(this, `maxCacheSideLimit`, 4096), i(this, `minCacheSideLimit`, 256), i(this, `disableStyleCopyPaste`, false), i(this, `enableGLFiltering`, true), i(this, `textureSize`, 4096), i(this, `forceGLPutImageData`, false), i(this, `cachesBoundsOfCurve`, false), i(this, `fontPaths`, {}), i(this, `NUM_FRACTION_DIGITS`, 4);
  }
};
var o = new class extends a {
  constructor(e27) {
    super(), this.configure(e27);
  }
  configure(e27 = {}) {
    Object.assign(this, e27);
  }
  addFonts(e27 = {}) {
    this.fontPaths = __spreadValues(__spreadValues({}, this.fontPaths), e27);
  }
  removeFonts(e27 = []) {
    e27.forEach((e28) => {
      delete this.fontPaths[e28];
    });
  }
  clearFonts() {
    this.fontPaths = {};
  }
  restoreDefaults(e27) {
    let t2 = new a(), n2 = (e27 == null ? void 0 : e27.reduce((e28, n3) => (e28[n3] = t2[n3], e28), {})) || t2;
    this.configure(n2);
  }
}();
var s = (e27, ...t2) => console[e27](`fabric`, ...t2);
var c = class extends Error {
  constructor(e27, t2) {
    super(`fabric: ${e27}`, t2);
  }
};
var l = class extends c {
  constructor(e27) {
    super(`${e27} 'options.signal' is in 'aborted' state`);
  }
};
var u = class {
};
var d = class extends u {
  testPrecision(e27, t2) {
    let n2 = `precision ${t2} float;
void main(){}`, r2 = e27.createShader(e27.FRAGMENT_SHADER);
    return !!r2 && (e27.shaderSource(r2, n2), e27.compileShader(r2), !!e27.getShaderParameter(r2, e27.COMPILE_STATUS));
  }
  queryWebGL(e27) {
    let t2 = e27.getContext(`webgl`);
    t2 && (this.maxTextureSize = t2.getParameter(t2.MAX_TEXTURE_SIZE), this.GLPrecision = [`highp`, `mediump`, `lowp`].find((e28) => this.testPrecision(t2, e28)), t2.getExtension(`WEBGL_lose_context`).loseContext(), s(`log`, `WebGL: max texture size ${this.maxTextureSize}`));
  }
  isSupported(e27) {
    return !!this.maxTextureSize && this.maxTextureSize >= e27;
  }
};
var f = {};
var p;
var h = () => p || (p = {
  document,
  window,
  isTouchSupported: `ontouchstart` in window || `ontouchstart` in document || window && window.navigator && window.navigator.maxTouchPoints > 0,
  WebGLProbe: new d(),
  dispose() {
  },
  copyPasteData: f
});
var g = () => h().document;
var _ = () => h().window;
var v = () => {
  var e27;
  return Math.max((e27 = o.devicePixelRatio) == null ? _().devicePixelRatio : e27, 1);
};
var y = new class {
  constructor() {
    i(this, `boundsOfCurveCache`, {}), this.charWidthsCache = /* @__PURE__ */ new Map();
  }
  getFontCache({
    fontFamily: e27,
    fontStyle: t2,
    fontWeight: n2
  }) {
    e27 = e27.toLowerCase();
    let r2 = this.charWidthsCache;
    r2.has(e27) || r2.set(e27, /* @__PURE__ */ new Map());
    let i2 = r2.get(e27), a2 = `${t2.toLowerCase()}_${(n2 + ``).toLowerCase()}`;
    return i2.has(a2) || i2.set(a2, /* @__PURE__ */ new Map()), i2.get(a2);
  }
  clearFontCache(e27) {
    e27 ? this.charWidthsCache.delete((e27 || ``).toLowerCase()) : this.charWidthsCache = /* @__PURE__ */ new Map();
  }
  limitDimsByArea(e27) {
    let {
      perfLimitSizeTotal: t2
    } = o, n2 = Math.sqrt(t2 * e27);
    return [Math.floor(n2), Math.floor(t2 / n2)];
  }
}();
var b = `7.4.0`;
function x() {
}
var S = Math.PI / 2;
var C = Math.PI / 4;
var w = 2 * Math.PI;
var ee = Math.PI / 180;
var T = Object.freeze([1, 0, 0, 1, 0, 0]);
var E = `center`;
var D = `left`;
var O = `bottom`;
var k = `right`;
var te = `none`;
var ne = /\r?\n/;
var re = `moving`;
var ie = `scaling`;
var ae = `rotating`;
var oe = `rotate`;
var A = `skewing`;
var se = `resizing`;
var ce = `modifyPoly`;
var le = `changed`;
var ue = `scale`;
var de = `scaleX`;
var fe = `scaleY`;
var pe = `skewX`;
var me = `skewY`;
var j = `fill`;
var he = `stroke`;
var ge = `modified`;
var _e = `normal`;
var ve = `json`;
var M = new class {
  constructor() {
    this[ve] = /* @__PURE__ */ new Map(), this.svg = /* @__PURE__ */ new Map();
  }
  has(e27) {
    return this[ve].has(e27);
  }
  getClass(e27) {
    let t2 = this[ve].get(e27);
    if (!t2) throw new c(`No class registered for ${e27}`);
    return t2;
  }
  setClass(e27, t2) {
    t2 ? this[ve].set(t2, e27) : (this[ve].set(e27.type, e27), this[ve].set(e27.type.toLowerCase(), e27));
  }
  getSVGClass(e27) {
    return this.svg.get(e27);
  }
  setSVGClass(e27, t2) {
    this.svg.set(t2 == null ? e27.type.toLowerCase() : t2, e27);
  }
}();
var ye = new class extends Array {
  remove(e27) {
    let t2 = this.indexOf(e27);
    t2 > -1 && this.splice(t2, 1);
  }
  cancelAll() {
    let e27 = this.splice(0);
    return e27.forEach((e28) => e28.abort()), e27;
  }
  cancelByCanvas(e27) {
    if (!e27) return [];
    let t2 = this.filter((t3) => {
      var n2;
      return t3.target === e27 || typeof t3.target == `object` && ((n2 = t3.target) == null ? void 0 : n2.canvas) === e27;
    });
    return t2.forEach((e28) => e28.abort()), t2;
  }
  cancelByTarget(e27) {
    if (!e27) return [];
    let t2 = this.filter((t3) => t3.target === e27);
    return t2.forEach((e28) => e28.abort()), t2;
  }
}();
var be = class {
  constructor() {
    i(this, `__eventListeners`, {});
  }
  on(e27, t2) {
    if (this.__eventListeners || (this.__eventListeners = {}), typeof e27 == `object`) return Object.entries(e27).forEach(([e28, t3]) => {
      this.on(e28, t3);
    }), () => this.off(e27);
    if (t2) {
      let n2 = e27;
      return this.__eventListeners[n2] || (this.__eventListeners[n2] = []), this.__eventListeners[n2].push(t2), () => this.off(n2, t2);
    }
    return () => false;
  }
  once(e27, t2) {
    if (typeof e27 == `object`) {
      let t3 = [];
      return Object.entries(e27).forEach(([e28, n2]) => {
        t3.push(this.once(e28, n2));
      }), () => t3.forEach((e28) => e28());
    }
    if (t2) {
      let n2 = this.on(e27, function(...e28) {
        t2.call(this, ...e28), n2();
      });
      return n2;
    }
    return () => false;
  }
  _removeEventListener(e27, t2) {
    if (this.__eventListeners[e27]) if (t2) {
      let n2 = this.__eventListeners[e27], r2 = n2.indexOf(t2);
      r2 > -1 && n2.splice(r2, 1);
    } else this.__eventListeners[e27] = [];
  }
  off(e27, t2) {
    if (this.__eventListeners) if (e27 === void 0) for (let e28 in this.__eventListeners) this._removeEventListener(e28);
    else typeof e27 == `object` ? Object.entries(e27).forEach(([e28, t3]) => {
      this._removeEventListener(e28, t3);
    }) : this._removeEventListener(e27, t2);
  }
  fire(e27, t2) {
    var n2;
    if (!this.__eventListeners) return;
    let r2 = (n2 = this.__eventListeners[e27]) == null ? void 0 : n2.concat();
    if (r2) for (let e28 = 0; e28 < r2.length; e28++) r2[e28].call(this, t2 || {});
  }
};
var xe = (e27, t2) => {
  let n2 = e27.indexOf(t2);
  return n2 !== -1 && e27.splice(n2, 1), e27;
};
var Se = (e27) => {
  if (e27 === 0) return 1;
  switch (Math.abs(e27) / S) {
    case 1:
    case 3:
      return 0;
    case 2:
      return -1;
  }
  return Math.cos(e27);
};
var Ce = (e27) => {
  if (e27 === 0) return 0;
  let t2 = e27 / S, n2 = Math.sign(e27);
  switch (t2) {
    case 1:
      return n2;
    case 2:
      return 0;
    case 3:
      return -n2;
  }
  return Math.sin(e27);
};
var N = class e2 {
  constructor(e27 = 0, t2 = 0) {
    typeof e27 == `object` ? (this.x = e27.x, this.y = e27.y) : (this.x = e27, this.y = t2);
  }
  add(t2) {
    return new e2(this.x + t2.x, this.y + t2.y);
  }
  addEquals(e27) {
    return this.x += e27.x, this.y += e27.y, this;
  }
  scalarAdd(t2) {
    return new e2(this.x + t2, this.y + t2);
  }
  scalarAddEquals(e27) {
    return this.x += e27, this.y += e27, this;
  }
  subtract(t2) {
    return new e2(this.x - t2.x, this.y - t2.y);
  }
  subtractEquals(e27) {
    return this.x -= e27.x, this.y -= e27.y, this;
  }
  scalarSubtract(t2) {
    return new e2(this.x - t2, this.y - t2);
  }
  scalarSubtractEquals(e27) {
    return this.x -= e27, this.y -= e27, this;
  }
  multiply(t2) {
    return new e2(this.x * t2.x, this.y * t2.y);
  }
  scalarMultiply(t2) {
    return new e2(this.x * t2, this.y * t2);
  }
  scalarMultiplyEquals(e27) {
    return this.x *= e27, this.y *= e27, this;
  }
  divide(t2) {
    return new e2(this.x / t2.x, this.y / t2.y);
  }
  scalarDivide(t2) {
    return new e2(this.x / t2, this.y / t2);
  }
  scalarDivideEquals(e27) {
    return this.x /= e27, this.y /= e27, this;
  }
  eq(e27) {
    return this.x === e27.x && this.y === e27.y;
  }
  lt(e27) {
    return this.x < e27.x && this.y < e27.y;
  }
  lte(e27) {
    return this.x <= e27.x && this.y <= e27.y;
  }
  gt(e27) {
    return this.x > e27.x && this.y > e27.y;
  }
  gte(e27) {
    return this.x >= e27.x && this.y >= e27.y;
  }
  lerp(t2, n2 = 0.5) {
    return n2 = Math.max(Math.min(1, n2), 0), new e2(this.x + (t2.x - this.x) * n2, this.y + (t2.y - this.y) * n2);
  }
  distanceFrom(e27) {
    let t2 = this.x - e27.x, n2 = this.y - e27.y;
    return Math.sqrt(t2 * t2 + n2 * n2);
  }
  midPointFrom(e27) {
    return this.lerp(e27);
  }
  min(t2) {
    return new e2(Math.min(this.x, t2.x), Math.min(this.y, t2.y));
  }
  max(t2) {
    return new e2(Math.max(this.x, t2.x), Math.max(this.y, t2.y));
  }
  toString() {
    return `${this.x},${this.y}`;
  }
  setXY(e27, t2) {
    return this.x = e27, this.y = t2, this;
  }
  setX(e27) {
    return this.x = e27, this;
  }
  setY(e27) {
    return this.y = e27, this;
  }
  setFromPoint(e27) {
    return this.x = e27.x, this.y = e27.y, this;
  }
  swap(e27) {
    let t2 = this.x, n2 = this.y;
    this.x = e27.x, this.y = e27.y, e27.x = t2, e27.y = n2;
  }
  clone() {
    return new e2(this.x, this.y);
  }
  rotate(t2, n2 = we) {
    let r2 = Ce(t2), i2 = Se(t2), a2 = this.subtract(n2);
    return new e2(a2.x * i2 - a2.y * r2, a2.x * r2 + a2.y * i2).add(n2);
  }
  transform(t2, n2 = false) {
    return new e2(t2[0] * this.x + t2[2] * this.y + (n2 ? 0 : t2[4]), t2[1] * this.x + t2[3] * this.y + (n2 ? 0 : t2[5]));
  }
};
var we = new N(0, 0);
var Te = (e27) => !!e27 && Array.isArray(e27._objects);
function Ee(e27) {
  class t2 extends e27 {
    constructor(...e28) {
      super(...e28), i(this, `_objects`, []);
    }
    _onObjectAdded(e28) {
    }
    _onObjectRemoved(e28) {
    }
    _onStackOrderChanged(e28) {
    }
    add(...e28) {
      let t3 = this._objects.push(...e28);
      return e28.forEach((e29) => this._onObjectAdded(e29)), t3;
    }
    insertAt(e28, ...t3) {
      return this._objects.splice(e28, 0, ...t3), t3.forEach((e29) => this._onObjectAdded(e29)), this._objects.length;
    }
    remove(...e28) {
      let t3 = this._objects, n2 = [];
      return e28.forEach((e29) => {
        let r2 = t3.indexOf(e29);
        r2 !== -1 && (t3.splice(r2, 1), n2.push(e29), this._onObjectRemoved(e29));
      }), n2;
    }
    forEachObject(e28) {
      this.getObjects().forEach((t3, n2, r2) => e28(t3, n2, r2));
    }
    getObjects(...e28) {
      return e28.length === 0 ? [...this._objects] : this._objects.filter((t3) => t3.isType(...e28));
    }
    item(e28) {
      return this._objects[e28];
    }
    isEmpty() {
      return this._objects.length === 0;
    }
    size() {
      return this._objects.length;
    }
    contains(e28, n2) {
      return !!this._objects.includes(e28) || !!n2 && this._objects.some((n3) => n3 instanceof t2 && n3.contains(e28, true));
    }
    complexity() {
      return this._objects.reduce((e28, t3) => e28 += t3.complexity ? t3.complexity() : 0, 0);
    }
    sendObjectToBack(e28) {
      return !(!e28 || e28 === this._objects[0]) && (xe(this._objects, e28), this._objects.unshift(e28), this._onStackOrderChanged(e28), true);
    }
    bringObjectToFront(e28) {
      return !(!e28 || e28 === this._objects[this._objects.length - 1]) && (xe(this._objects, e28), this._objects.push(e28), this._onStackOrderChanged(e28), true);
    }
    sendObjectBackwards(e28, t3) {
      if (!e28) return false;
      let n2 = this._objects.indexOf(e28);
      if (n2 !== 0) {
        let r2 = this.findNewLowerIndex(e28, n2, t3);
        return xe(this._objects, e28), this._objects.splice(r2, 0, e28), this._onStackOrderChanged(e28), true;
      }
      return false;
    }
    bringObjectForward(e28, t3) {
      if (!e28) return false;
      let n2 = this._objects.indexOf(e28);
      if (n2 !== this._objects.length - 1) {
        let r2 = this.findNewUpperIndex(e28, n2, t3);
        return xe(this._objects, e28), this._objects.splice(r2, 0, e28), this._onStackOrderChanged(e28), true;
      }
      return false;
    }
    moveObjectTo(e28, t3) {
      return e28 !== this._objects[t3] && (xe(this._objects, e28), this._objects.splice(t3, 0, e28), this._onStackOrderChanged(e28), true);
    }
    findNewLowerIndex(e28, t3, n2) {
      let r2;
      if (n2) {
        r2 = t3;
        for (let n3 = t3 - 1; n3 >= 0; --n3) if (e28.isOverlapping(this._objects[n3])) {
          r2 = n3;
          break;
        }
      } else r2 = t3 - 1;
      return r2;
    }
    findNewUpperIndex(e28, t3, n2) {
      let r2;
      if (n2) {
        r2 = t3;
        for (let n3 = t3 + 1; n3 < this._objects.length; ++n3) if (e28.isOverlapping(this._objects[n3])) {
          r2 = n3;
          break;
        }
      } else r2 = t3 + 1;
      return r2;
    }
    collectObjects({
      left: e28,
      top: t3,
      width: n2,
      height: r2
    }, {
      includeIntersecting: i2 = true
    } = {}) {
      let a2 = [], o2 = new N(e28, t3), s2 = o2.add(new N(n2, r2));
      for (let e29 = this._objects.length - 1; e29 >= 0; e29--) {
        let t4 = this._objects[e29];
        t4.selectable && t4.visible && (i2 && t4.intersectsWithRect(o2, s2) || t4.isContainedWithinRect(o2, s2) || i2 && t4.containsPoint(o2) || i2 && t4.containsPoint(s2)) && a2.push(t4);
      }
      return a2;
    }
  }
  return t2;
}
var De = class extends be {
  _setOptions(e27 = {}) {
    for (let t2 in e27) this.set(t2, e27[t2]);
  }
  _setObject(e27) {
    for (let t2 in e27) this._set(t2, e27[t2]);
  }
  set(e27, t2) {
    return typeof e27 == `object` ? this._setObject(e27) : this._set(e27, t2), this;
  }
  _set(e27, t2) {
    this[e27] = t2;
  }
  toggle(e27) {
    let t2 = this.get(e27);
    return typeof t2 == `boolean` && this.set(e27, !t2), this;
  }
  get(e27) {
    return this[e27];
  }
};
function Oe(e27) {
  return _().requestAnimationFrame(e27);
}
function ke(e27) {
  return _().cancelAnimationFrame(e27);
}
var Ae = 0;
var je = () => Ae++;
var P = () => {
  let e27 = g().createElement(`canvas`);
  if (!e27 || e27.getContext === void 0) throw new c("Failed to create `canvas` element");
  return e27;
};
var Me = () => g().createElement(`img`);
var Ne = (e27) => {
  var t2;
  let n2 = F(e27);
  return (t2 = n2.getContext(`2d`)) == null || t2.drawImage(e27, 0, 0), n2;
};
var F = (e27) => {
  let t2 = P();
  return t2.width = e27.width, t2.height = e27.height, t2;
};
var Pe = (e27, t2, n2) => e27.toDataURL(`image/${t2}`, n2);
var Fe = (e27, t2, n2) => new Promise((r2, i2) => {
  e27.toBlob(r2, `image/${t2}`, n2);
});
var I = (e27) => e27 * ee;
var Ie = (e27) => e27 / ee;
var Le = (e27) => e27.every((e28, t2) => e28 === T[t2]);
var L = (e27, t2, n2) => new N(e27).transform(t2, n2);
var R = (e27) => {
  let t2 = 1 / (e27[0] * e27[3] - e27[1] * e27[2]), n2 = [t2 * e27[3], -t2 * e27[1], -t2 * e27[2], t2 * e27[0], 0, 0], {
    x: r2,
    y: i2
  } = new N(e27[4], e27[5]).transform(n2, true);
  return n2[4] = -r2, n2[5] = -i2, n2;
};
var z = (e27, t2, n2) => [e27[0] * t2[0] + e27[2] * t2[1], e27[1] * t2[0] + e27[3] * t2[1], e27[0] * t2[2] + e27[2] * t2[3], e27[1] * t2[2] + e27[3] * t2[3], n2 ? 0 : e27[0] * t2[4] + e27[2] * t2[5] + e27[4], n2 ? 0 : e27[1] * t2[4] + e27[3] * t2[5] + e27[5]];
var Re = (e27, t2) => e27.reduceRight((e28, n2) => n2 && e28 ? z(n2, e28, t2) : n2 || e28, void 0) || T.concat();
var ze = ([e27, t2]) => Math.atan2(t2, e27);
var Be = ([e27, t2]) => Math.sqrt(e27 * e27 + t2 * t2);
var Ve = ([, , e27, t2]) => Math.sqrt(e27 * e27 + t2 * t2);
var He = (e27) => {
  let t2 = ze(e27), n2 = e27[0] ** 2 + e27[1] ** 2, r2 = Math.sqrt(n2), i2 = (e27[0] * e27[3] - e27[2] * e27[1]) / r2, a2 = Math.atan2(e27[0] * e27[2] + e27[1] * e27[3], n2);
  return {
    angle: Ie(t2),
    scaleX: r2,
    scaleY: i2,
    skewX: Ie(a2),
    skewY: 0,
    translateX: e27[4] || 0,
    translateY: e27[5] || 0
  };
};
var Ue = (e27, t2 = 0) => [1, 0, 0, 1, e27, t2];
function We({
  angle: e27 = 0
} = {}, {
  x: t2 = 0,
  y: n2 = 0
} = {}) {
  let r2 = I(e27), i2 = Se(r2), a2 = Ce(r2);
  return [i2, a2, -a2, i2, t2 ? t2 - (i2 * t2 - a2 * n2) : 0, n2 ? n2 - (a2 * t2 + i2 * n2) : 0];
}
var Ge = (e27, t2 = e27) => [e27, 0, 0, t2, 0, 0];
var Ke = (e27) => Math.tan(I(e27));
var qe = (e27) => [1, 0, Ke(e27), 1, 0, 0];
var Je = (e27) => [1, Ke(e27), 0, 1, 0, 0];
var Ye = ({
  scaleX: e27 = 1,
  scaleY: t2 = 1,
  flipX: n2 = false,
  flipY: r2 = false,
  skewX: i2 = 0,
  skewY: a2 = 0
}) => {
  let o2 = Ge(n2 ? -e27 : e27, r2 ? -t2 : t2);
  return i2 && (o2 = z(o2, qe(i2), true)), a2 && (o2 = z(o2, Je(a2), true)), o2;
};
var Xe = (e27) => {
  let {
    translateX: t2 = 0,
    translateY: n2 = 0,
    angle: r2 = 0
  } = e27, i2 = Ue(t2, n2);
  r2 && (i2 = z(i2, We({
    angle: r2
  })));
  let a2 = Ye(e27);
  return Le(a2) || (i2 = z(i2, a2)), i2;
};
var Ze = (e27, {
  signal: t2,
  crossOrigin: n2 = null
} = {}) => new Promise(function(r2, i2) {
  if (t2 && t2.aborted) return i2(new l(`loadImage`));
  let a2 = Me(), o2;
  t2 && (o2 = function(e28) {
    a2.src = ``, i2(e28);
  }, t2.addEventListener(`abort`, o2, {
    once: true
  }));
  let s2 = function() {
    a2.onload = a2.onerror = null, o2 && (t2 == null || t2.removeEventListener(`abort`, o2)), r2(a2);
  };
  e27 ? (a2.onload = s2, a2.onerror = function() {
    o2 && (t2 == null || t2.removeEventListener(`abort`, o2)), i2(new c(`Error loading ${a2.src}`));
  }, n2 && (a2.crossOrigin = n2), a2.src = e27) : s2();
});
var Qe = (e27, {
  signal: t2,
  reviver: n2 = x
} = {}) => new Promise((r2, i2) => {
  let a2 = [];
  t2 && t2.addEventListener(`abort`, i2, {
    once: true
  }), Promise.allSettled(e27.map((e28) => M.getClass(e28.type).fromObject(e28, {
    signal: t2
  }))).then((t3) => __async(void 0, null, function* () {
    for (let [r3, i3] of t3.entries()) if (i3.status === `fulfilled` && (yield n2(e27[r3], i3.value), a2.push(i3.value)), i3.status === `rejected`) {
      let t4 = yield n2(e27[r3], void 0, i3.reason);
      t4 && a2.push(t4);
    }
    r2(a2);
  })).catch((e28) => {
    a2.forEach((e29) => {
      e29.dispose && e29.dispose();
    }), i2(e28);
  }).finally(() => {
    t2 && t2.removeEventListener(`abort`, i2);
  });
});
var $e = (e27, {
  signal: t2
} = {}) => new Promise((n2, r2) => {
  let i2 = [];
  t2 && t2.addEventListener(`abort`, r2, {
    once: true
  });
  let a2 = Object.values(e27).map((e28) => e28 && e28.type && M.has(e28.type) ? Qe([e28], {
    signal: t2
  }).then(([e29]) => (i2.push(e29), e29)) : e28), o2 = Object.keys(e27);
  Promise.all(a2).then((e28) => e28.reduce((e29, t3, n3) => (e29[o2[n3]] = t3, e29), {})).then(n2).catch((e28) => {
    i2.forEach((e29) => {
      e29.dispose && e29.dispose();
    }), r2(e28);
  }).finally(() => {
    t2 && t2.removeEventListener(`abort`, r2);
  });
});
var et = (e27, t2 = []) => t2.reduce((t3, n2) => (n2 in e27 && (t3[n2] = e27[n2]), t3), {});
var tt = (e27, t2) => Object.keys(e27).reduce((n2, r2) => (t2(e27[r2], r2, e27) && (n2[r2] = e27[r2]), n2), {});
var B = (e27, t2) => parseFloat(Number(e27).toFixed(t2));
var nt = (e27) => `matrix(` + e27.map((e28) => B(e28, o.NUM_FRACTION_DIGITS)).join(` `) + `)`;
var V = (e27) => !!e27 && e27.toLive !== void 0;
var rt = (e27) => !!e27 && typeof e27.toObject == `function`;
var it = (e27) => !!e27 && e27.offsetX !== void 0 && `source` in e27;
var at = (e27) => !!e27 && `multiSelectionStacking` in e27;
function ot(e27) {
  let t2 = e27 && H(e27), n2 = 0, r2 = 0;
  if (!e27 || !t2) return {
    left: n2,
    top: r2
  };
  let i2 = e27, a2 = t2.documentElement, o2 = t2.body || {
    scrollLeft: 0,
    scrollTop: 0
  };
  for (; i2 && (i2.parentNode || i2.host) && (i2 = i2.parentNode || i2.host, i2 === t2 ? (n2 = o2.scrollLeft || a2.scrollLeft || 0, r2 = o2.scrollTop || a2.scrollTop || 0) : (n2 += i2.scrollLeft || 0, r2 += i2.scrollTop || 0), i2.nodeType !== 1 || i2.style.position !== `fixed`); ) ;
  return {
    left: n2,
    top: r2
  };
}
var H = (e27) => e27.ownerDocument || null;
var st = (e27) => {
  var t2;
  return ((t2 = e27.ownerDocument) == null ? void 0 : t2.defaultView) || null;
};
var ct = (e27, t2, {
  width: n2,
  height: r2
}, i2 = 1) => {
  e27.width = n2, e27.height = r2, i2 > 1 && (e27.setAttribute(`width`, (n2 * i2).toString()), e27.setAttribute(`height`, (r2 * i2).toString()), t2.scale(i2, i2));
};
var lt = (e27, {
  width: t2,
  height: n2
}) => {
  t2 && (e27.style.width = typeof t2 == `number` ? `${t2}px` : t2), n2 && (e27.style.height = typeof n2 == `number` ? `${n2}px` : n2);
};
function ut(e27) {
  return e27.onselectstart !== void 0 && (e27.onselectstart = () => false), e27.style.userSelect = te, e27;
}
var dt = class {
  constructor(e27) {
    i(this, `_originalCanvasStyle`, void 0), i(this, `lower`, void 0);
    let t2 = this.createLowerCanvas(e27);
    this.lower = {
      el: t2,
      ctx: t2.getContext(`2d`)
    };
  }
  createLowerCanvas(e27) {
    let t2 = (n2 = e27) && n2.getContext !== void 0 ? e27 : e27 && g().getElementById(e27) || P();
    var n2;
    if (t2.hasAttribute(`data-fabric`)) throw new c(`Trying to initialize a canvas that has already been initialized. Did you forget to dispose the canvas?`);
    return this._originalCanvasStyle = t2.style.cssText, t2.setAttribute(`data-fabric`, `main`), t2.classList.add(`lower-canvas`), t2;
  }
  cleanupDOM({
    width: e27,
    height: t2
  }) {
    let {
      el: n2
    } = this.lower;
    n2.classList.remove(`lower-canvas`), n2.removeAttribute(`data-fabric`), n2.setAttribute(`width`, `${e27}`), n2.setAttribute(`height`, `${t2}`), n2.style.cssText = this._originalCanvasStyle || ``, this._originalCanvasStyle = void 0;
  }
  setDimensions(e27, t2) {
    let {
      el: n2,
      ctx: r2
    } = this.lower;
    ct(n2, r2, e27, t2);
  }
  setCSSDimensions(e27) {
    lt(this.lower.el, e27);
  }
  calcOffset() {
    return function(e27) {
      var t2;
      let n2 = e27 && H(e27), r2 = {
        left: 0,
        top: 0
      };
      if (!n2) return r2;
      let i2 = ((t2 = st(e27)) == null ? void 0 : t2.getComputedStyle(e27, null)) || {};
      r2.left += parseInt(i2.borderLeftWidth, 10) || 0, r2.top += parseInt(i2.borderTopWidth, 10) || 0, r2.left += parseInt(i2.paddingLeft, 10) || 0, r2.top += parseInt(i2.paddingTop, 10) || 0;
      let a2 = {
        left: 0,
        top: 0
      }, o2 = n2.documentElement;
      e27.getBoundingClientRect !== void 0 && (a2 = e27.getBoundingClientRect());
      let s2 = ot(e27);
      return {
        left: a2.left + s2.left - (o2.clientLeft || 0) + r2.left,
        top: a2.top + s2.top - (o2.clientTop || 0) + r2.top
      };
    }(this.lower.el);
  }
  dispose() {
    h().dispose(this.lower.el), delete this.lower;
  }
};
var ft = {
  backgroundVpt: true,
  backgroundColor: ``,
  overlayVpt: true,
  overlayColor: ``,
  includeDefaultValues: true,
  svgViewportTransformation: true,
  renderOnAddRemove: true,
  skipOffscreen: true,
  enableRetinaScaling: true,
  imageSmoothingEnabled: true,
  controlsAboveOverlay: false,
  allowTouchScrolling: false,
  viewportTransform: [...T],
  patternQuality: `best`
};
var pt = t({
  capitalize: () => mt,
  escapeXml: () => U,
  graphemeSplit: () => gt
});
var mt = (e27, t2 = false) => `${e27.charAt(0).toUpperCase()}${t2 ? e27.slice(1) : e27.slice(1).toLowerCase()}`;
var U = (e27) => e27.toString().replace(/&/g, `&amp;`).replace(/"/g, `&quot;`).replace(/'/g, `&apos;`).replace(/</g, `&lt;`).replace(/>/g, `&gt;`);
var ht;
var gt = (e27) => {
  if (ht || ht || (ht = `Intl` in _() && `Segmenter` in Intl && new Intl.Segmenter(void 0, {
    granularity: `grapheme`
  })), ht) {
    let t2 = ht.segment(e27);
    return Array.from(t2).map(({
      segment: e28
    }) => e28);
  }
  return _t(e27);
};
var _t = (e27) => {
  let t2 = [];
  for (let n2, r2 = 0; r2 < e27.length; r2++) false !== (n2 = vt(e27, r2)) && t2.push(n2);
  return t2;
};
var vt = (e27, t2) => {
  let n2 = e27.charCodeAt(t2);
  if (isNaN(n2)) return ``;
  if (n2 < 55296 || n2 > 57343) return e27.charAt(t2);
  if (55296 <= n2 && n2 <= 56319) {
    if (e27.length <= t2 + 1) throw `High surrogate without following low surrogate`;
    let n3 = e27.charCodeAt(t2 + 1);
    if (56320 > n3 || n3 > 57343) throw `High surrogate without following low surrogate`;
    return e27.charAt(t2) + e27.charAt(t2 + 1);
  }
  if (t2 === 0) throw `Low surrogate without preceding high surrogate`;
  let r2 = e27.charCodeAt(t2 - 1);
  if (55296 > r2 || r2 > 56319) throw `Low surrogate without preceding high surrogate`;
  return false;
};
var yt = class e3 extends Ee(De) {
  get lowerCanvasEl() {
    var e27;
    return (e27 = this.elements.lower) == null ? void 0 : e27.el;
  }
  get contextContainer() {
    var e27;
    return (e27 = this.elements.lower) == null ? void 0 : e27.ctx;
  }
  static getDefaults() {
    return e3.ownDefaults;
  }
  constructor(e27, t2 = {}) {
    super(), Object.assign(this, this.constructor.getDefaults()), this.set(t2), this.initElements(e27), this._setDimensionsImpl({
      width: this.width || this.elements.lower.el.width || 0,
      height: this.height || this.elements.lower.el.height || 0
    }), this.skipControlsDrawing = false, this.viewportTransform = [...this.viewportTransform], this.calcViewportBoundaries();
  }
  initElements(e27) {
    this.elements = new dt(e27);
  }
  add(...e27) {
    let t2 = super.add(...e27);
    return e27.length > 0 && this.renderOnAddRemove && this.requestRenderAll(), t2;
  }
  insertAt(e27, ...t2) {
    let n2 = super.insertAt(e27, ...t2);
    return t2.length > 0 && this.renderOnAddRemove && this.requestRenderAll(), n2;
  }
  remove(...e27) {
    let t2 = super.remove(...e27);
    return t2.length > 0 && this.renderOnAddRemove && this.requestRenderAll(), t2;
  }
  _onObjectAdded(e27) {
    e27.canvas && e27.canvas !== this && (s(`warn`, `Canvas is trying to add an object that belongs to a different canvas.
Resulting to default behavior: removing object from previous canvas and adding to new canvas`), e27.canvas.remove(e27)), e27._set(`canvas`, this), e27.setCoords(), this.fire(`object:added`, {
      target: e27
    }), e27.fire(`added`, {
      target: this
    });
  }
  _onObjectRemoved(e27) {
    e27._set(`canvas`, void 0), this.fire(`object:removed`, {
      target: e27
    }), e27.fire(`removed`, {
      target: this
    });
  }
  _onStackOrderChanged() {
    this.renderOnAddRemove && this.requestRenderAll();
  }
  getRetinaScaling() {
    return this.enableRetinaScaling ? v() : 1;
  }
  calcOffset() {
    return this._offset = this.elements.calcOffset();
  }
  getWidth() {
    return this.width;
  }
  getHeight() {
    return this.height;
  }
  _setDimensionsImpl(e27, {
    cssOnly: t2 = false,
    backstoreOnly: n2 = false
  } = {}) {
    if (!t2) {
      let t3 = __spreadValues({
        width: this.width,
        height: this.height
      }, e27);
      this.elements.setDimensions(t3, this.getRetinaScaling()), this.hasLostContext = true, this.width = t3.width, this.height = t3.height;
    }
    n2 || this.elements.setCSSDimensions(e27), this.calcOffset();
  }
  setDimensions(e27, t2) {
    this._setDimensionsImpl(e27, t2), t2 && t2.cssOnly || this.requestRenderAll();
  }
  getZoom() {
    return Be(this.viewportTransform);
  }
  setViewportTransform(e27) {
    this.viewportTransform = e27, this.calcViewportBoundaries(), this.renderOnAddRemove && this.requestRenderAll();
  }
  zoomToPoint(e27, t2) {
    let n2 = e27, r2 = [...this.viewportTransform], i2 = L(e27, R(r2));
    r2[0] = t2, r2[3] = t2;
    let a2 = L(i2, r2);
    r2[4] += n2.x - a2.x, r2[5] += n2.y - a2.y, this.setViewportTransform(r2);
  }
  setZoom(e27) {
    this.zoomToPoint(new N(0, 0), e27);
  }
  absolutePan(e27) {
    let t2 = [...this.viewportTransform];
    return t2[4] = -e27.x, t2[5] = -e27.y, this.setViewportTransform(t2);
  }
  relativePan(e27) {
    return this.absolutePan(new N(-e27.x - this.viewportTransform[4], -e27.y - this.viewportTransform[5]));
  }
  getElement() {
    return this.elements.lower.el;
  }
  clearContext(e27) {
    e27.clearRect(0, 0, this.width, this.height);
  }
  getContext() {
    return this.elements.lower.ctx;
  }
  clear() {
    this.remove(...this.getObjects()), this.backgroundImage = void 0, this.overlayImage = void 0, this.backgroundColor = ``, this.overlayColor = ``, this.clearContext(this.getContext()), this.fire(`canvas:cleared`), this.renderOnAddRemove && this.requestRenderAll();
  }
  renderAll() {
    this.cancelRequestedRender(), this.destroyed || this.renderCanvas(this.getContext(), this._objects);
  }
  renderAndReset() {
    this.nextRenderHandle = 0, this.renderAll();
  }
  requestRenderAll() {
    this.nextRenderHandle || this.disposed || this.destroyed || (this.nextRenderHandle = Oe(() => this.renderAndReset()));
  }
  calcViewportBoundaries() {
    let e27 = this.width, t2 = this.height, n2 = R(this.viewportTransform), r2 = L({
      x: 0,
      y: 0
    }, n2), i2 = L({
      x: e27,
      y: t2
    }, n2), a2 = r2.min(i2), o2 = r2.max(i2);
    return this.vptCoords = {
      tl: a2,
      tr: new N(o2.x, a2.y),
      bl: new N(a2.x, o2.y),
      br: o2
    };
  }
  cancelRequestedRender() {
    this.nextRenderHandle && (ke(this.nextRenderHandle), this.nextRenderHandle = 0);
  }
  drawControls(e27) {
  }
  renderCanvas(e27, t2) {
    if (this.destroyed) return;
    let n2 = this.viewportTransform, r2 = this.clipPath;
    this.calcViewportBoundaries(), this.clearContext(e27), e27.imageSmoothingEnabled = this.imageSmoothingEnabled, e27.patternQuality = this.patternQuality, this.fire(`before:render`, {
      ctx: e27
    }), this._renderBackground(e27), e27.save(), e27.transform(n2[0], n2[1], n2[2], n2[3], n2[4], n2[5]), this._renderObjects(e27, t2), e27.restore(), this.controlsAboveOverlay || this.skipControlsDrawing || this.drawControls(e27), r2 && (r2._set(`canvas`, this), r2.shouldCache(), r2._transformDone = true, r2.renderCache({
      forClipping: true
    }), this.drawClipPathOnCanvas(e27, r2)), this._renderOverlay(e27), this.controlsAboveOverlay && !this.skipControlsDrawing && this.drawControls(e27), this.fire(`after:render`, {
      ctx: e27
    }), this.__cleanupTask && (this.__cleanupTask(), this.__cleanupTask = void 0);
  }
  drawClipPathOnCanvas(e27, t2) {
    let n2 = this.viewportTransform;
    e27.save(), e27.transform(...n2), e27.globalCompositeOperation = `destination-in`, t2.transform(e27), e27.scale(1 / t2.zoomX, 1 / t2.zoomY), e27.drawImage(t2._cacheCanvas, -t2.cacheTranslationX, -t2.cacheTranslationY), e27.restore();
  }
  _renderObjects(e27, t2) {
    for (let n2 = 0, r2 = t2.length; n2 < r2; ++n2) t2[n2] && t2[n2].render(e27);
  }
  _renderBackgroundOrOverlay(e27, t2) {
    let n2 = this[`${t2}Color`], r2 = this[`${t2}Image`], i2 = this.viewportTransform, a2 = this[`${t2}Vpt`];
    if (!n2 && !r2) return;
    let o2 = V(n2);
    if (n2) {
      if (e27.save(), e27.beginPath(), e27.moveTo(0, 0), e27.lineTo(this.width, 0), e27.lineTo(this.width, this.height), e27.lineTo(0, this.height), e27.closePath(), e27.fillStyle = o2 ? n2.toLive(e27) : n2, a2 && e27.transform(...i2), o2) {
        e27.transform(1, 0, 0, 1, n2.offsetX || 0, n2.offsetY || 0);
        let t3 = n2.gradientTransform || n2.patternTransform;
        t3 && e27.transform(...t3);
      }
      e27.fill(), e27.restore();
    }
    if (r2) {
      e27.save();
      let {
        skipOffscreen: t3
      } = this;
      this.skipOffscreen = a2, a2 && e27.transform(...i2), r2.render(e27), this.skipOffscreen = t3, e27.restore();
    }
  }
  _renderBackground(e27) {
    this._renderBackgroundOrOverlay(e27, `background`);
  }
  _renderOverlay(e27) {
    this._renderBackgroundOrOverlay(e27, `overlay`);
  }
  getCenterPoint() {
    return new N(this.width / 2, this.height / 2);
  }
  centerObjectH(e27) {
    return this._centerObject(e27, new N(this.getCenterPoint().x, e27.getCenterPoint().y));
  }
  centerObjectV(e27) {
    return this._centerObject(e27, new N(e27.getCenterPoint().x, this.getCenterPoint().y));
  }
  centerObject(e27) {
    return this._centerObject(e27, this.getCenterPoint());
  }
  viewportCenterObject(e27) {
    return this._centerObject(e27, this.getVpCenter());
  }
  viewportCenterObjectH(e27) {
    return this._centerObject(e27, new N(this.getVpCenter().x, e27.getCenterPoint().y));
  }
  viewportCenterObjectV(e27) {
    return this._centerObject(e27, new N(e27.getCenterPoint().x, this.getVpCenter().y));
  }
  getVpCenter() {
    return L(this.getCenterPoint(), R(this.viewportTransform));
  }
  _centerObject(e27, t2) {
    e27.setXY(t2, E, E), e27.setCoords(), this.renderOnAddRemove && this.requestRenderAll();
  }
  toDatalessJSON(e27) {
    return this.toDatalessObject(e27);
  }
  toObject(e27) {
    return this._toObjectMethod(`toObject`, e27);
  }
  toJSON() {
    return this.toObject();
  }
  toDatalessObject(e27) {
    return this._toObjectMethod(`toDatalessObject`, e27);
  }
  _toObjectMethod(e27, t2) {
    let n2 = this.clipPath, r2 = n2 && !n2.excludeFromExport ? this._toObject(n2, e27, t2) : null;
    return __spreadValues(__spreadValues(__spreadProps(__spreadValues({
      version: b
    }, et(this, t2)), {
      objects: this._objects.filter((e28) => !e28.excludeFromExport).map((n3) => this._toObject(n3, e27, t2))
    }), this.__serializeBgOverlay(e27, t2)), r2 ? {
      clipPath: r2
    } : null);
  }
  _toObject(e27, t2, n2) {
    let r2;
    this.includeDefaultValues || (r2 = e27.includeDefaultValues, e27.includeDefaultValues = false);
    let i2 = e27[t2](n2);
    return this.includeDefaultValues || (e27.includeDefaultValues = !!r2), i2;
  }
  __serializeBgOverlay(e27, t2) {
    let n2 = {}, r2 = this.backgroundImage, i2 = this.overlayImage, a2 = this.backgroundColor, o2 = this.overlayColor;
    return V(a2) ? a2.excludeFromExport || (n2.background = a2.toObject(t2)) : a2 && (n2.background = a2), V(o2) ? o2.excludeFromExport || (n2.overlay = o2.toObject(t2)) : o2 && (n2.overlay = o2), r2 && !r2.excludeFromExport && (n2.backgroundImage = this._toObject(r2, e27, t2)), i2 && !i2.excludeFromExport && (n2.overlayImage = this._toObject(i2, e27, t2)), n2;
  }
  toSVG(e27 = {}, t2) {
    e27.reviver = t2;
    let n2 = [];
    var r2;
    return (this._setSVGPreamble(n2, e27), this._setSVGHeader(n2, e27), this.clipPath) && n2.push(`<g clip-path="url(#${U((r2 = this.clipPath.clipPathId) == null ? `` : r2)})" >
`), this._setSVGBgOverlayColor(n2, `background`), this._setSVGBgOverlayImage(n2, `backgroundImage`, t2), this._setSVGObjects(n2, t2), this.clipPath && n2.push(`</g>
`), this._setSVGBgOverlayColor(n2, `overlay`), this._setSVGBgOverlayImage(n2, `overlayImage`, t2), n2.push(`</svg>`), n2.join(``);
  }
  _setSVGPreamble(e27, t2) {
    t2.suppressPreamble || e27.push(`<?xml version="1.0" encoding="`, t2.encoding || `UTF-8`, `" standalone="no" ?>
`, `<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" `, `"http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
`);
  }
  _setSVGHeader(e27, t2) {
    let n2 = t2.width || `${this.width}`, r2 = t2.height || `${this.height}`, i2 = o.NUM_FRACTION_DIGITS, a2 = t2.viewBox, s2;
    if (a2) s2 = `viewBox="${a2.x} ${a2.y} ${a2.width} ${a2.height}" `;
    else if (this.svgViewportTransformation) {
      let e28 = this.viewportTransform;
      s2 = `viewBox="${B(-e28[4] / e28[0], i2)} ${B(-e28[5] / e28[3], i2)} ${B(this.width / e28[0], i2)} ${B(this.height / e28[3], i2)}" `;
    } else s2 = `viewBox="0 0 ${this.width} ${this.height}" `;
    e27.push(`<svg `, `xmlns="http://www.w3.org/2000/svg" `, `xmlns:xlink="http://www.w3.org/1999/xlink" `, `version="1.1" `, `width="`, n2, `" `, `height="`, r2, `" `, s2, `xml:space="preserve">
`, `<desc>Created with Fabric.js `, b, `</desc>
`, `<defs>
`, this.createSVGFontFacesMarkup(), this.createSVGRefElementsMarkup(), this.createSVGClipPathMarkup(t2), `</defs>
`);
  }
  createSVGClipPathMarkup(e27) {
    let t2 = this.clipPath;
    return t2 ? (t2.clipPathId = `CLIPPATH_${je()}`, `<clipPath id="${t2.clipPathId}" >
${t2.toClipPathSVG(e27.reviver)}</clipPath>
`) : ``;
  }
  createSVGRefElementsMarkup() {
    return [`background`, `overlay`].map((e27) => {
      let t2 = this[`${e27}Color`];
      if (V(t2)) {
        let n2 = this[`${e27}Vpt`], r2 = this.viewportTransform, i2 = {
          isType: () => false,
          width: this.width / (n2 ? r2[0] : 1),
          height: this.height / (n2 ? r2[3] : 1)
        };
        return t2.toSVG(i2, {
          additionalTransform: n2 ? nt(r2) : ``
        });
      }
    }).join(``);
  }
  createSVGFontFacesMarkup() {
    let e27 = [], t2 = {}, n2 = o.fontPaths;
    this._objects.forEach(function t3(n3) {
      e27.push(n3), Te(n3) && n3._objects.forEach(t3);
    }), e27.forEach((e28) => {
      if (!(r3 = e28) || typeof r3._renderText != `function`) return;
      var r3;
      let {
        styles: i2,
        fontFamily: a2
      } = e28;
      !t2[a2] && n2[a2] && (t2[a2] = true, i2 && Object.values(i2).forEach((e29) => {
        Object.values(e29).forEach(({
          fontFamily: e30 = ``
        }) => {
          !t2[e30] && n2[e30] && (t2[e30] = true);
        });
      }));
    });
    let r2 = Object.keys(t2).map((e28) => `		@font-face {
			font-family: '${e28}';
			src: url('${n2[e28]}');
		}
`).join(``);
    return r2 ? `	<style type="text/css"><![CDATA[
${r2}]]></style>
` : ``;
  }
  _setSVGObjects(e27, t2) {
    this.forEachObject((n2) => {
      n2.excludeFromExport || this._setSVGObject(e27, n2, t2);
    });
  }
  _setSVGObject(e27, t2, n2) {
    e27.push(t2.toSVG(n2));
  }
  _setSVGBgOverlayImage(e27, t2, n2) {
    let r2 = this[t2];
    r2 && !r2.excludeFromExport && r2.toSVG && e27.push(r2.toSVG(n2));
  }
  _setSVGBgOverlayColor(e27, t2) {
    let n2 = this[`${t2}Color`];
    if (n2) if (V(n2)) {
      let r2 = n2.repeat || ``, i2 = this.width, a2 = this.height, o2 = this[`${t2}Vpt`] ? nt(R(this.viewportTransform)) : ``;
      e27.push(`<rect transform="${o2} translate(${i2 / 2},${a2 / 2})" x="${n2.offsetX - i2 / 2}" y="${n2.offsetY - a2 / 2}" width="${r2 !== `repeat-y` && r2 !== `no-repeat` || !it(n2) ? i2 : n2.source.width}" height="${r2 !== `repeat-x` && r2 !== `no-repeat` || !it(n2) ? a2 : n2.source.height}" fill="url(#SVGID_${n2.id})"></rect>
`);
    } else e27.push(`<rect x="0" y="0" width="100%" height="100%" `, `fill="`, n2, `"`, `></rect>
`);
  }
  loadFromJSON(e27, t2, {
    signal: n2
  } = {}) {
    if (!e27) return Promise.reject(new c("`json` is undefined"));
    let _a2 = typeof e27 == `string` ? JSON.parse(e27) : e27, {
      objects: r2 = []
    } = _a2, i2 = __objRest(_a2, [
      "objects"
    ]), {
      backgroundImage: a2,
      background: o2,
      overlayImage: s2,
      overlay: l2,
      clipPath: u2
    } = i2, d2 = this.renderOnAddRemove;
    return this.renderOnAddRemove = false, Promise.all([Qe(r2, {
      reviver: t2,
      signal: n2
    }), $e({
      backgroundImage: a2,
      backgroundColor: o2,
      overlayImage: s2,
      overlayColor: l2,
      clipPath: u2
    }, {
      signal: n2
    })]).then(([e28, t3]) => (this.clear(), this.add(...e28), this.set(i2), this.set(t3), this.renderOnAddRemove = d2, this));
  }
  clone(e27) {
    let t2 = this.toObject(e27);
    return this.cloneWithoutData().loadFromJSON(t2);
  }
  cloneWithoutData() {
    let e27 = F(this);
    return new this.constructor(e27);
  }
  toDataURL(e27 = {}) {
    let {
      format: t2 = `png`,
      quality: n2 = 1,
      multiplier: r2 = 1,
      enableRetinaScaling: i2 = false
    } = e27, a2 = r2 * (i2 ? this.getRetinaScaling() : 1);
    return Pe(this.toCanvasElement(a2, e27), t2, n2);
  }
  toBlob(e27 = {}) {
    let {
      format: t2 = `png`,
      quality: n2 = 1,
      multiplier: r2 = 1,
      enableRetinaScaling: i2 = false
    } = e27, a2 = r2 * (i2 ? this.getRetinaScaling() : 1);
    return Fe(this.toCanvasElement(a2, e27), t2, n2);
  }
  toCanvasElement(e27 = 1, {
    width: t2,
    height: n2,
    left: r2,
    top: i2,
    filter: a2
  } = {}) {
    let o2 = (t2 || this.width) * e27, s2 = (n2 || this.height) * e27, c2 = this.getZoom(), l2 = this.width, u2 = this.height, d2 = this.skipControlsDrawing, f2 = c2 * e27, p2 = this.viewportTransform, m = [f2, 0, 0, f2, (p2[4] - (r2 || 0)) * e27, (p2[5] - (i2 || 0)) * e27], h2 = this.enableRetinaScaling, g2 = F({
      width: o2,
      height: s2
    }), _2 = a2 ? this._objects.filter((e28) => a2(e28)) : this._objects;
    return this.enableRetinaScaling = false, this.viewportTransform = m, this.width = o2, this.height = s2, this.skipControlsDrawing = true, this.calcViewportBoundaries(), this.renderCanvas(g2.getContext(`2d`), _2), this.viewportTransform = p2, this.width = l2, this.height = u2, this.calcViewportBoundaries(), this.enableRetinaScaling = h2, this.skipControlsDrawing = d2, g2;
  }
  dispose() {
    return !this.disposed && this.elements.cleanupDOM({
      width: this.width,
      height: this.height
    }), ye.cancelByCanvas(this), this.disposed = true, new Promise((e27, t2) => {
      let n2 = () => {
        this.destroy(), e27(true);
      };
      n2.kill = t2, this.__cleanupTask && this.__cleanupTask.kill(`aborted`), this.destroyed ? e27(false) : this.nextRenderHandle ? this.__cleanupTask = n2 : n2();
    });
  }
  destroy() {
    this.destroyed = true, this.cancelRequestedRender(), this.forEachObject((e27) => e27.dispose()), this._objects = [], this.backgroundImage && this.backgroundImage.dispose(), this.backgroundImage = void 0, this.overlayImage && this.overlayImage.dispose(), this.overlayImage = void 0, this.elements.dispose();
  }
  toString() {
    return `#<Canvas (${this.complexity()}): { objects: ${this._objects.length} }>`;
  }
};
i(yt, `ownDefaults`, ft);
var bt = [`touchstart`, `touchmove`, `touchend`];
var xt = (e27) => {
  let t2 = ot(e27.target), n2 = function(e28) {
    let t3 = e28.changedTouches;
    return t3 && t3[0] ? t3[0] : e28;
  }(e27);
  return new N(n2.clientX + t2.left, n2.clientY + t2.top);
};
var St = (e27) => bt.includes(e27.type) || e27.pointerType === `touch`;
var Ct = (e27) => {
  e27.preventDefault(), e27.stopPropagation();
};
var wt = (e27) => {
  let t2 = 0, n2 = 0, r2 = 0, i2 = 0;
  for (let a2 = 0, o2 = e27.length; a2 < o2; a2++) {
    let {
      x: o3,
      y: s2
    } = e27[a2];
    (o3 > r2 || !a2) && (r2 = o3), (o3 < t2 || !a2) && (t2 = o3), (s2 > i2 || !a2) && (i2 = s2), (s2 < n2 || !a2) && (n2 = s2);
  }
  return {
    left: t2,
    top: n2,
    width: r2 - t2,
    height: i2 - n2
  };
};
var Tt = (e27, t2) => {
  Dt(e27, z(R(t2), e27.calcOwnMatrix()));
};
var Et = (e27, t2) => Dt(e27, z(t2, e27.calcOwnMatrix()));
var Dt = (e27, t2) => {
  let _a2 = He(t2), {
    translateX: n2,
    translateY: r2,
    scaleX: i2,
    scaleY: a2
  } = _a2, o2 = __objRest(_a2, [
    "translateX",
    "translateY",
    "scaleX",
    "scaleY"
  ]), s2 = new N(n2, r2);
  e27.flipX = false, e27.flipY = false, Object.assign(e27, o2), e27.set({
    scaleX: i2,
    scaleY: a2
  }), e27.setPositionByOrigin(s2, E, E);
};
var Ot = (e27) => {
  e27.scaleX = 1, e27.scaleY = 1, e27.skewX = 0, e27.skewY = 0, e27.flipX = false, e27.flipY = false, e27.rotate(0);
};
var kt = (e27) => ({
  scaleX: e27.scaleX,
  scaleY: e27.scaleY,
  skewX: e27.skewX,
  skewY: e27.skewY,
  angle: e27.angle,
  left: e27.left,
  flipX: e27.flipX,
  flipY: e27.flipY,
  top: e27.top
});
var At = (e27, t2, n2) => {
  let r2 = e27 / 2, i2 = t2 / 2, a2 = wt([new N(-r2, -i2), new N(r2, -i2), new N(-r2, i2), new N(r2, i2)].map((e28) => e28.transform(n2)));
  return new N(a2.width, a2.height);
};
var jt = (e27 = T, t2 = T) => z(R(t2), e27);
var Mt = (e27, t2 = T, n2 = T) => e27.transform(jt(t2, n2));
var Nt = (e27, t2 = T, n2 = T) => e27.transform(jt(t2, n2), true);
var Pt = (e27, t2, n2) => {
  let r2 = jt(t2, n2);
  return Dt(e27, z(r2, e27.calcOwnMatrix())), r2;
};
var Ft = {
  left: -0.5,
  top: -0.5,
  center: 0,
  bottom: 0.5,
  right: 0.5
};
var W = (e27) => typeof e27 == `string` ? Ft[e27] : e27 - 0.5;
var It = new N(1, 0);
var Lt = new N();
var Rt = (e27, t2) => e27.rotate(t2);
var zt = (e27, t2) => new N(t2).subtract(e27);
var Bt = (e27) => e27.distanceFrom(Lt);
var Vt = (e27, t2) => Math.atan2(Gt(e27, t2), Kt(e27, t2));
var Ht = (e27) => Vt(It, e27);
var Ut = (e27) => e27.eq(Lt) ? e27 : e27.scalarDivide(Bt(e27));
var Wt = (e27, t2 = true) => Ut(new N(-e27.y, e27.x).scalarMultiply(t2 ? 1 : -1));
var Gt = (e27, t2) => e27.x * t2.y - e27.y * t2.x;
var Kt = (e27, t2) => e27.x * t2.x + e27.y * t2.y;
var qt = (e27, t2, n2) => {
  if (e27.eq(t2) || e27.eq(n2)) return true;
  let r2 = Gt(t2, n2), i2 = Gt(t2, e27), a2 = Gt(n2, e27);
  return r2 >= 0 ? i2 >= 0 && a2 <= 0 : !(i2 <= 0 && a2 >= 0);
};
var Jt = `not-allowed`;
function Yt(e27) {
  return W(e27.originX) === W(`center`) && W(e27.originY) === W(`center`);
}
function Xt(e27) {
  return 0.5 - W(e27);
}
var Zt = (e27, t2) => e27[t2];
var Qt = (e27, t2, n2, r2) => ({
  e: e27,
  transform: t2,
  pointer: new N(n2, r2)
});
function $t(e27, t2, n2) {
  let r2 = n2, i2 = Ht(zt(Mt(e27.getCenterPoint(), e27.canvas.viewportTransform, void 0), r2)) + w;
  return Math.round(i2 % w / C);
}
function en({
  target: e27,
  corner: t2
}, n2, r2, i2, a2) {
  var o2;
  let s2 = e27.controls[t2], c2 = ((o2 = e27.canvas) == null ? void 0 : o2.getZoom()) || 1, l2 = e27.padding / c2, u2 = function(e28, t3, n3, r3) {
    let i3 = e28.getRelativeCenterPoint(), a3 = n3 !== void 0 && r3 !== void 0 ? e28.translateToGivenOrigin(i3, E, E, n3, r3) : new N(e28.left, e28.top);
    return (e28.angle ? t3.rotate(-I(e28.angle), i3) : t3).subtract(a3);
  }(e27, new N(i2, a2), n2, r2);
  return u2.x >= l2 && (u2.x -= l2), u2.x <= -l2 && (u2.x += l2), u2.y >= l2 && (u2.y -= l2), u2.y <= l2 && (u2.y += l2), u2.x -= s2.offsetX, u2.y -= s2.offsetY, u2;
}
var tn = new RegExp(String.raw`[\0-\x1F\x7F;<>\\]|\/\*|\*\/|url\s*\(|expression\s*\(|(?:java|vb)script\s*:|data\s*:|@import\b`, `iu`);
var nn = (e27) => typeof e27 == `string` && e27.trim().length > 0 && !tn.test(e27);
var rn = (e27, t2 = ``) => {
  let n2 = Number(e27);
  return Number.isFinite(n2) ? `${n2}` : t2;
};
var an = (e27, t2 = ``) => typeof e27 == `string` && nn(e27) ? e27 : t2;
var on = (e27) => e27.replace(/\s+/g, ` `);
var sn = {
  aliceblue: `#F0F8FF`,
  antiquewhite: `#FAEBD7`,
  aqua: `#0FF`,
  aquamarine: `#7FFFD4`,
  azure: `#F0FFFF`,
  beige: `#F5F5DC`,
  bisque: `#FFE4C4`,
  black: `#000`,
  blanchedalmond: `#FFEBCD`,
  blue: `#00F`,
  blueviolet: `#8A2BE2`,
  brown: `#A52A2A`,
  burlywood: `#DEB887`,
  cadetblue: `#5F9EA0`,
  chartreuse: `#7FFF00`,
  chocolate: `#D2691E`,
  coral: `#FF7F50`,
  cornflowerblue: `#6495ED`,
  cornsilk: `#FFF8DC`,
  crimson: `#DC143C`,
  cyan: `#0FF`,
  darkblue: `#00008B`,
  darkcyan: `#008B8B`,
  darkgoldenrod: `#B8860B`,
  darkgray: `#A9A9A9`,
  darkgrey: `#A9A9A9`,
  darkgreen: `#006400`,
  darkkhaki: `#BDB76B`,
  darkmagenta: `#8B008B`,
  darkolivegreen: `#556B2F`,
  darkorange: `#FF8C00`,
  darkorchid: `#9932CC`,
  darkred: `#8B0000`,
  darksalmon: `#E9967A`,
  darkseagreen: `#8FBC8F`,
  darkslateblue: `#483D8B`,
  darkslategray: `#2F4F4F`,
  darkslategrey: `#2F4F4F`,
  darkturquoise: `#00CED1`,
  darkviolet: `#9400D3`,
  deeppink: `#FF1493`,
  deepskyblue: `#00BFFF`,
  dimgray: `#696969`,
  dimgrey: `#696969`,
  dodgerblue: `#1E90FF`,
  firebrick: `#B22222`,
  floralwhite: `#FFFAF0`,
  forestgreen: `#228B22`,
  fuchsia: `#F0F`,
  gainsboro: `#DCDCDC`,
  ghostwhite: `#F8F8FF`,
  gold: `#FFD700`,
  goldenrod: `#DAA520`,
  gray: `#808080`,
  grey: `#808080`,
  green: `#008000`,
  greenyellow: `#ADFF2F`,
  honeydew: `#F0FFF0`,
  hotpink: `#FF69B4`,
  indianred: `#CD5C5C`,
  indigo: `#4B0082`,
  ivory: `#FFFFF0`,
  khaki: `#F0E68C`,
  lavender: `#E6E6FA`,
  lavenderblush: `#FFF0F5`,
  lawngreen: `#7CFC00`,
  lemonchiffon: `#FFFACD`,
  lightblue: `#ADD8E6`,
  lightcoral: `#F08080`,
  lightcyan: `#E0FFFF`,
  lightgoldenrodyellow: `#FAFAD2`,
  lightgray: `#D3D3D3`,
  lightgrey: `#D3D3D3`,
  lightgreen: `#90EE90`,
  lightpink: `#FFB6C1`,
  lightsalmon: `#FFA07A`,
  lightseagreen: `#20B2AA`,
  lightskyblue: `#87CEFA`,
  lightslategray: `#789`,
  lightslategrey: `#789`,
  lightsteelblue: `#B0C4DE`,
  lightyellow: `#FFFFE0`,
  lime: `#0F0`,
  limegreen: `#32CD32`,
  linen: `#FAF0E6`,
  magenta: `#F0F`,
  maroon: `#800000`,
  mediumaquamarine: `#66CDAA`,
  mediumblue: `#0000CD`,
  mediumorchid: `#BA55D3`,
  mediumpurple: `#9370DB`,
  mediumseagreen: `#3CB371`,
  mediumslateblue: `#7B68EE`,
  mediumspringgreen: `#00FA9A`,
  mediumturquoise: `#48D1CC`,
  mediumvioletred: `#C71585`,
  midnightblue: `#191970`,
  mintcream: `#F5FFFA`,
  mistyrose: `#FFE4E1`,
  moccasin: `#FFE4B5`,
  navajowhite: `#FFDEAD`,
  navy: `#000080`,
  oldlace: `#FDF5E6`,
  olive: `#808000`,
  olivedrab: `#6B8E23`,
  orange: `#FFA500`,
  orangered: `#FF4500`,
  orchid: `#DA70D6`,
  palegoldenrod: `#EEE8AA`,
  palegreen: `#98FB98`,
  paleturquoise: `#AFEEEE`,
  palevioletred: `#DB7093`,
  papayawhip: `#FFEFD5`,
  peachpuff: `#FFDAB9`,
  peru: `#CD853F`,
  pink: `#FFC0CB`,
  plum: `#DDA0DD`,
  powderblue: `#B0E0E6`,
  purple: `#800080`,
  rebeccapurple: `#639`,
  red: `#F00`,
  rosybrown: `#BC8F8F`,
  royalblue: `#4169E1`,
  saddlebrown: `#8B4513`,
  salmon: `#FA8072`,
  sandybrown: `#F4A460`,
  seagreen: `#2E8B57`,
  seashell: `#FFF5EE`,
  sienna: `#A0522D`,
  silver: `#C0C0C0`,
  skyblue: `#87CEEB`,
  slateblue: `#6A5ACD`,
  slategray: `#708090`,
  slategrey: `#708090`,
  snow: `#FFFAFA`,
  springgreen: `#00FF7F`,
  steelblue: `#4682B4`,
  tan: `#D2B48C`,
  teal: `#008080`,
  thistle: `#D8BFD8`,
  tomato: `#FF6347`,
  turquoise: `#40E0D0`,
  violet: `#EE82EE`,
  wheat: `#F5DEB3`,
  white: `#FFF`,
  whitesmoke: `#F5F5F5`,
  yellow: `#FF0`,
  yellowgreen: `#9ACD32`
};
var cn = (e27, t2, n2) => (n2 < 0 && (n2 += 1), n2 > 1 && --n2, n2 < 1 / 6 ? e27 + 6 * (t2 - e27) * n2 : n2 < 0.5 ? t2 : n2 < 2 / 3 ? e27 + (t2 - e27) * (2 / 3 - n2) * 6 : e27);
var ln = (e27, t2, n2, r2) => {
  e27 /= 255, t2 /= 255, n2 /= 255;
  let i2 = Math.max(e27, t2, n2), a2 = Math.min(e27, t2, n2), o2, s2, c2 = (i2 + a2) / 2;
  if (i2 === a2) o2 = s2 = 0;
  else {
    let r3 = i2 - a2;
    switch (s2 = c2 > 0.5 ? r3 / (2 - i2 - a2) : r3 / (i2 + a2), i2) {
      case e27:
        o2 = (t2 - n2) / r3 + (t2 < n2 ? 6 : 0);
        break;
      case t2:
        o2 = (n2 - e27) / r3 + 2;
        break;
      case n2:
        o2 = (e27 - t2) / r3 + 4;
    }
    o2 /= 6;
  }
  return [Math.round(360 * o2), Math.round(100 * s2), Math.round(100 * c2), r2];
};
var un = (e27 = `1`) => parseFloat(e27) / (e27.endsWith(`%`) ? 100 : 1);
var dn = (e27) => Math.min(Math.round(e27), 255).toString(16).toUpperCase().padStart(2, `0`);
var fn = ([e27, t2, n2, r2 = 1]) => {
  let i2 = Math.round(0.3 * e27 + 0.59 * t2 + 0.11 * n2);
  return [i2, i2, i2, r2];
};
var G = class e4 {
  constructor(t2) {
    if (i(this, `isUnrecognised`, false), t2) {
      if (t2 instanceof e4) this.setSource([...t2._source]);
      else if (Array.isArray(t2)) {
        let [e27, n2, r2, i2 = 1] = t2;
        this.setSource([e27, n2, r2, i2]);
      } else this.setSource(this._tryParsingColor(t2));
    } else this.setSource([0, 0, 0, 1]);
  }
  _tryParsingColor(t2) {
    return (t2 = t2.toLowerCase()) in sn && (t2 = sn[t2]), t2 === `transparent` ? [255, 255, 255, 0] : e4.sourceFromHex(t2) || e4.sourceFromRgb(t2) || e4.sourceFromHsl(t2) || (this.isUnrecognised = true) && [0, 0, 0, 1];
  }
  getSource() {
    return this._source;
  }
  setSource(e27) {
    this._source = e27;
  }
  toRgb() {
    let [e27, t2, n2] = this.getSource();
    return `rgb(${e27},${t2},${n2})`;
  }
  toRgba() {
    return `rgba(${this.getSource().join(`,`)})`;
  }
  toHsl() {
    let [e27, t2, n2] = ln(...this.getSource());
    return `hsl(${e27},${t2}%,${n2}%)`;
  }
  toHsla() {
    let [e27, t2, n2, r2] = ln(...this.getSource());
    return `hsla(${e27},${t2}%,${n2}%,${r2})`;
  }
  toHex() {
    return this.toHexa().slice(0, 6);
  }
  toHexa() {
    let [e27, t2, n2, r2] = this.getSource();
    return `${dn(e27)}${dn(t2)}${dn(n2)}${dn(Math.round(255 * r2))}`;
  }
  getAlpha() {
    return this.getSource()[3];
  }
  setAlpha(e27) {
    return this._source[3] = e27, this;
  }
  toGrayscale() {
    return this.setSource(fn(this.getSource())), this;
  }
  toBlackWhite(e27) {
    let [t2, , , n2] = fn(this.getSource()), r2 = t2 < (e27 || 127) ? 0 : 255;
    return this.setSource([r2, r2, r2, n2]), this;
  }
  overlayWith(t2) {
    t2 instanceof e4 || (t2 = new e4(t2));
    let n2 = this.getSource(), r2 = t2.getSource(), [i2, a2, o2] = n2.map((e27, t3) => Math.round(0.5 * e27 + 0.5 * r2[t3]));
    return this.setSource([i2, a2, o2, n2[3]]), this;
  }
  static fromRgb(t2) {
    return e4.fromRgba(t2);
  }
  static fromRgba(t2) {
    return new e4(e4.sourceFromRgb(t2));
  }
  static sourceFromRgb(e27) {
    let t2 = on(e27).match(/^rgba?\(\s?(\d{0,3}(?:\.\d+)?%?)\s?[\s|,]\s?(\d{0,3}(?:\.\d+)?%?)\s?[\s|,]\s?(\d{0,3}(?:\.\d+)?%?)\s?(?:\s?[,/]\s?(\d{0,3}(?:\.\d+)?%?)\s?)?\)$/i);
    if (t2) {
      let [e28, n2, r2] = t2.slice(1, 4).map((e29) => {
        let t3 = parseFloat(e29);
        return e29.endsWith(`%`) ? Math.round(2.55 * t3) : t3;
      });
      return [e28, n2, r2, un(t2[4])];
    }
  }
  static fromHsl(t2) {
    return e4.fromHsla(t2);
  }
  static fromHsla(t2) {
    return new e4(e4.sourceFromHsl(t2));
  }
  static sourceFromHsl(t2) {
    let n2 = on(t2).match(/^hsla?\(\s?([+-]?\d{0,3}(?:\.\d+)?(?:deg|turn|rad)?)\s?[\s|,]\s?(\d{0,3}(?:\.\d+)?%?)\s?[\s|,]\s?(\d{0,3}(?:\.\d+)?%?)\s?(?:\s?[,/]\s?(\d*(?:\.\d+)?%?)\s?)?\)$/i);
    if (!n2) return;
    let r2 = (e4.parseAngletoDegrees(n2[1]) % 360 + 360) % 360 / 360, i2 = parseFloat(n2[2]) / 100, a2 = parseFloat(n2[3]) / 100, o2, s2, c2;
    if (i2 === 0) o2 = s2 = c2 = a2;
    else {
      let e27 = a2 <= 0.5 ? a2 * (i2 + 1) : a2 + i2 - a2 * i2, t3 = 2 * a2 - e27;
      o2 = cn(t3, e27, r2 + 1 / 3), s2 = cn(t3, e27, r2), c2 = cn(t3, e27, r2 - 1 / 3);
    }
    return [Math.round(255 * o2), Math.round(255 * s2), Math.round(255 * c2), un(n2[4])];
  }
  static fromHex(t2) {
    return new e4(e4.sourceFromHex(t2));
  }
  static sourceFromHex(e27) {
    if (e27.match(/^#?(([0-9a-f]){3,4}|([0-9a-f]{2}){3,4})$/i)) {
      let t2 = e27.slice(e27.indexOf(`#`) + 1), n2;
      n2 = t2.length <= 4 ? t2.split(``).map((e28) => e28 + e28) : t2.match(/.{2}/g);
      let [r2, i2, a2, o2 = 255] = n2.map((e28) => parseInt(e28, 16));
      return [r2, i2, a2, o2 / 255];
    }
  }
  static parseAngletoDegrees(e27) {
    let t2 = e27.toLowerCase(), n2 = parseFloat(t2);
    return t2.includes(`rad`) ? Ie(n2) : t2.includes(`turn`) ? 360 * n2 : n2;
  }
};
var pn = (e27) => {
  let t2 = [`instantiated_by_use`, `style`, `id`, `class`];
  switch (e27) {
    case `linearGradient`:
      return t2.concat([`x1`, `y1`, `x2`, `y2`, `gradientUnits`, `gradientTransform`]);
    case `radialGradient`:
      return t2.concat([`gradientUnits`, `gradientTransform`, `cx`, `cy`, `r`, `fx`, `fy`, `fr`]);
    case `stop`:
      return t2.concat([`offset`, `stop-color`, `stop-opacity`]);
  }
  return t2;
};
var K = (e27, t2 = 16) => {
  let n2 = /\D{0,2}$/.exec(e27), r2 = parseFloat(e27), i2 = o.DPI;
  switch (n2 == null ? void 0 : n2[0]) {
    case `mm`:
      return r2 * i2 / 25.4;
    case `cm`:
      return r2 * i2 / 2.54;
    case `in`:
      return r2 * i2;
    case `pt`:
      return r2 * i2 / 72;
    case `pc`:
      return r2 * i2 / 72 * 12;
    case `em`:
      return r2 * t2;
    default:
      return r2;
  }
};
var mn = (e27) => {
  let [t2, n2] = e27.trim().split(` `), [r2, i2] = (a2 = t2) && a2 !== `none` ? [a2.slice(1, 4), a2.slice(5, 8)] : a2 === `none` ? [a2, a2] : [`Mid`, `Mid`];
  var a2;
  return {
    meetOrSlice: n2 || `meet`,
    alignX: r2,
    alignY: i2
  };
};
var hn = (e27, t2, n2 = true) => {
  let r2, i2;
  if (t2) {
    if (t2.toLive) r2 = `url(#SVGID_${U(t2.id)})`;
    else {
      let e28 = String(t2);
      if (nn(e28)) {
        let t3 = new G(e28), n3 = t3.getAlpha();
        r2 = t3.toRgb(), n3 !== 1 && (i2 = n3.toString());
      } else r2 = new G(`black`).toRgb();
    }
  } else r2 = `none`;
  return n2 ? `${e27}: ${r2}; ${i2 ? `${e27}-opacity: ${i2}; ` : ``}` : `${e27}="${r2}" ${i2 ? `${e27}-opacity="${i2}" ` : ``}`;
};
var gn = class {
  getSvgStyles(e27) {
    let t2 = this.fillRule == null ? `nonzero` : an(this.fillRule), n2 = this.strokeWidth == null ? `0` : rn(this.strokeWidth), r2 = this.strokeDashArray == null ? te : this.strokeDashArray.every((e28) => Number.isFinite(Number(e28))) ? this.strokeDashArray.join(` `) : ``, i2 = this.strokeDashOffset == null ? `0` : rn(this.strokeDashOffset), a2 = this.strokeLineCap == null ? `butt` : an(this.strokeLineCap), o2 = this.strokeLineJoin == null ? `miter` : an(this.strokeLineJoin), s2 = this.strokeMiterLimit == null ? `4` : rn(this.strokeMiterLimit), c2 = this.opacity == null ? `1` : rn(this.opacity), l2 = this.visible ? `` : ` visibility: hidden;`, u2 = e27 ? `` : this.getSvgFilter(), d2 = hn(j, this.fill);
    return [hn(he, this.stroke), n2 ? `stroke-width: ${n2}; ` : ``, r2 ? `stroke-dasharray: ${r2}; ` : ``, a2 ? `stroke-linecap: ${a2}; ` : ``, i2 ? `stroke-dashoffset: ${i2}; ` : ``, o2 ? `stroke-linejoin: ${o2}; ` : ``, s2 ? `stroke-miterlimit: ${s2}; ` : ``, d2, t2 ? `fill-rule: ${t2}; ` : ``, c2 ? `opacity: ${c2};` : ``, u2, l2].map((e28) => U(e28)).join(``);
  }
  getSvgFilter() {
    return this.shadow ? `filter: url(#SVGID_${U(this.shadow.id)});` : ``;
  }
  getSvgCommons() {
    return [this.id ? `id="${U(String(this.id))}" ` : ``, this.clipPath ? `clip-path="url(#${U(this.clipPath.clipPathId)})" ` : ``].join(``);
  }
  getSvgTransform(e27, t2 = ``) {
    return `transform="${nt(e27 ? this.calcTransformMatrix() : this.calcOwnMatrix())}${t2}" `;
  }
  _toSVG(e27) {
    return [``];
  }
  toSVG(e27) {
    return this._createBaseSVGMarkup(this._toSVG(e27), {
      reviver: e27
    });
  }
  toClipPathSVG(e27) {
    return `	` + this._createBaseClipPathSVGMarkup(this._toSVG(e27), {
      reviver: e27
    });
  }
  _createBaseClipPathSVGMarkup(e27, {
    reviver: t2,
    additionalTransform: n2 = ``
  } = {}) {
    let r2 = [this.getSvgTransform(true, n2), this.getSvgCommons()].join(``), i2 = e27.indexOf(`COMMON_PARTS`);
    return e27[i2] = r2, t2 ? t2(e27.join(``)) : e27.join(``);
  }
  _createBaseSVGMarkup(e27, {
    noStyle: t2,
    reviver: n2,
    withShadow: r2,
    additionalTransform: i2
  } = {}) {
    let a2 = t2 ? `` : `style="${this.getSvgStyles()}" `, o2 = r2 ? `style="${this.getSvgFilter()}" ` : ``, s2 = this.clipPath, c2 = this.strokeUniform ? `vector-effect="non-scaling-stroke" ` : ``, l2 = s2 && s2.absolutePositioned, u2 = this.stroke, d2 = this.fill, f2 = this.shadow, p2 = [], m = e27.indexOf(`COMMON_PARTS`), h2;
    return s2 && (s2.clipPathId = `CLIPPATH_${je()}`, h2 = `<clipPath id="${s2.clipPathId}" >
${s2.toClipPathSVG(n2)}</clipPath>
`), l2 && p2.push(`<g `, o2, this.getSvgCommons(), ` >
`), p2.push(`<g `, this.getSvgTransform(false), l2 ? `` : o2 + this.getSvgCommons(), ` >
`), e27[m] = [a2, c2, t2 ? `` : this.addPaintOrder(), ` `, i2 ? `transform="${i2}" ` : ``].join(``), V(d2) && p2.push(d2.toSVG(this)), V(u2) && p2.push(u2.toSVG(this)), f2 && p2.push(f2.toSVG(this)), s2 && p2.push(h2), p2.push(e27.join(``)), p2.push(`</g>
`), l2 && p2.push(`</g>
`), n2 ? n2(p2.join(``)) : p2.join(``);
  }
  addPaintOrder() {
    return this.paintFirst === `fill` ? `` : ` paint-order="${U(this.paintFirst)}" `;
  }
};
function _n(e27) {
  return RegExp(`^(` + e27.join(`|`) + `)\\b`, `i`);
}
var vn = `textDecorationThickness`;
var yn = `textDecorationColor`;
var bn = [`fontSize`, `fontWeight`, `fontFamily`, `fontStyle`];
var xn = [`underline`, `overline`, `linethrough`];
var Sn = [...bn, `lineHeight`, `text`, `charSpacing`, `textAlign`, `styles`, `path`, `pathStartOffset`, `pathSide`, `pathAlign`];
var Cn = [...Sn, ...xn, `textBackgroundColor`, `direction`, vn, yn];
var wn = [...bn, ...xn, he, `strokeWidth`, j, `deltaY`, `textBackgroundColor`, vn, yn];
var Tn = {
  _reNewline: ne,
  _reSpacesAndTabs: /[ \t\r]/g,
  _reSpaceAndTab: /[ \t\r]/,
  _reWords: /\S+/g,
  fontSize: 40,
  fontWeight: _e,
  fontFamily: `Times New Roman`,
  underline: false,
  overline: false,
  linethrough: false,
  textAlign: D,
  fontStyle: _e,
  lineHeight: 1.16,
  textBackgroundColor: ``,
  stroke: null,
  shadow: null,
  path: void 0,
  pathStartOffset: 0,
  pathSide: D,
  pathAlign: `baseline`,
  charSpacing: 0,
  deltaY: 0,
  direction: `ltr`,
  CACHE_FONT_SIZE: 400,
  MIN_TEXT_WIDTH: 2,
  superscript: {
    size: 0.6,
    baseline: -0.35
  },
  subscript: {
    size: 0.6,
    baseline: 0.11
  },
  _fontSizeFraction: 0.222,
  offsets: {
    underline: 0.1,
    linethrough: -0.28167,
    overline: -0.81333
  },
  _fontSizeMult: 1.13,
  [vn]: 66.667
};
var En = `justify`;
var Dn = String.raw`[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?`;
var On = String.raw`(?:\s*,?\s+|\s*,\s*)`;
var An = RegExp(`(normal|italic)?\\s*(normal|small-caps)?\\s*(normal|bold|bolder|lighter|100|200|300|400|500|600|700|800|900)?\\s*(` + Dn + `(?:px|cm|mm|em|pt|pc|in)*)(?:\\/(normal|` + Dn + `))?\\s+(.*)`);
var jn = {
  cx: D,
  x: D,
  r: `radius`,
  cy: `top`,
  y: `top`,
  display: `visible`,
  visibility: `visible`,
  transform: `transformMatrix`,
  "fill-opacity": `fillOpacity`,
  "fill-rule": `fillRule`,
  "font-family": `fontFamily`,
  "font-size": `fontSize`,
  "font-style": `fontStyle`,
  "font-weight": `fontWeight`,
  "letter-spacing": `charSpacing`,
  "paint-order": `paintFirst`,
  "stroke-dasharray": `strokeDashArray`,
  "stroke-dashoffset": `strokeDashOffset`,
  "stroke-linecap": `strokeLineCap`,
  "stroke-linejoin": `strokeLineJoin`,
  "stroke-miterlimit": `strokeMiterLimit`,
  "stroke-opacity": `strokeOpacity`,
  "stroke-width": `strokeWidth`,
  "text-decoration": `textDecoration`,
  "text-anchor": `textAnchor`,
  opacity: `opacity`,
  "clip-path": `clipPath`,
  "clip-rule": `clipRule`,
  "vector-effect": `strokeUniform`,
  "image-rendering": `imageSmoothing`,
  "text-decoration-thickness": vn,
  "text-decoration-color": yn
};
var Mn = `font-size`;
var Nn = `clip-path`;
var Pn = _n([`path`, `circle`, `polygon`, `polyline`, `ellipse`, `rect`, `line`, `image`, `text`]);
var Fn = _n([`symbol`, `image`, `marker`, `pattern`, `view`, `svg`]);
var In = _n([`symbol`, `g`, `a`, `svg`, `clipPath`, `defs`]);
var Ln = new RegExp(String.raw`^\s*(${Dn})${On}(${Dn})${On}(${Dn})${On}(${Dn})\s*$`);
var Rn = `(-?\\d+(?:\\.\\d*)?(?:px)?(?:\\s?|$))?`;
var zn = RegExp(`(?:\\s|^)` + Rn + Rn + `(` + Dn + `?(?:px)?)?(?:\\s?|$)(?:$|\\s)`);
var Bn = class e5 {
  constructor(t2 = {}) {
    let n2 = typeof t2 == `string` ? e5.parseShadow(t2) : t2;
    Object.assign(this, e5.ownDefaults, n2), this.id = je();
  }
  static parseShadow(e27) {
    let t2 = e27.trim(), [, n2 = 0, r2 = 0, i2 = 0] = (zn.exec(t2) || []).map((e28) => parseFloat(e28) || 0);
    return {
      color: (t2.replace(zn, ``) || `rgb(0,0,0)`).trim(),
      offsetX: n2,
      offsetY: r2,
      blur: i2
    };
  }
  toString() {
    return [this.offsetX, this.offsetY, this.blur, this.color].join(`px `);
  }
  toSVG(e27) {
    let t2 = Rt(new N(this.offsetX, this.offsetY), I(-e27.angle)), n2 = o.NUM_FRACTION_DIGITS, r2 = new G(this.color), i2 = 40, a2 = 40;
    return e27.width && e27.height && (i2 = 100 * B((Math.abs(t2.x) + this.blur) / e27.width, n2) + 20, a2 = 100 * B((Math.abs(t2.y) + this.blur) / e27.height, n2) + 20), e27.flipX && (t2.x *= -1), e27.flipY && (t2.y *= -1), `<filter id="SVGID_${U(this.id)}" y="-${a2}%" height="${100 + 2 * a2}%" x="-${i2}%" width="${100 + 2 * i2}%" >
	<feGaussianBlur in="SourceAlpha" stdDeviation="${B(this.blur ? this.blur / 2 : 0, n2)}"></feGaussianBlur>
	<feOffset dx="${B(t2.x, n2)}" dy="${B(t2.y, n2)}" result="oBlur" ></feOffset>
	<feFlood flood-color="${r2.toRgb()}" flood-opacity="${r2.getAlpha()}"/>
	<feComposite in2="oBlur" operator="in" />
	<feMerge>
		<feMergeNode></feMergeNode>
		<feMergeNode in="SourceGraphic"></feMergeNode>
	</feMerge>
</filter>
`;
  }
  toObject() {
    let t2 = {
      color: this.color,
      blur: this.blur,
      offsetX: this.offsetX,
      offsetY: this.offsetY,
      affectStroke: this.affectStroke,
      nonScaling: this.nonScaling,
      type: this.constructor.type
    }, n2 = e5.ownDefaults;
    return this.includeDefaultValues ? t2 : tt(t2, (e27, t3) => e27 !== n2[t3]);
  }
  static fromObject(e27) {
    return __async(this, null, function* () {
      return new this(e27);
    });
  }
};
i(Bn, `ownDefaults`, {
  color: `rgb(0,0,0)`,
  blur: 0,
  offsetX: 0,
  offsetY: 0,
  affectStroke: false,
  includeDefaultValues: true,
  nonScaling: false
}), i(Bn, `type`, `shadow`), M.setClass(Bn, `shadow`);
var Vn = (e27, t2, n2) => Math.max(e27, Math.min(t2, n2));
var Hn = [`top`, D, de, fe, `flipX`, `flipY`, `originX`, `originY`, `angle`, `opacity`, `globalCompositeOperation`, `shadow`, `visible`, pe, me];
var Un = [j, he, `strokeWidth`, `strokeDashArray`, `width`, `height`, `paintFirst`, `strokeUniform`, `strokeLineCap`, `strokeDashOffset`, `strokeLineJoin`, `strokeMiterLimit`, `backgroundColor`, `clipPath`];
var Wn = {
  top: 0,
  left: 0,
  width: 0,
  height: 0,
  angle: 0,
  flipX: false,
  flipY: false,
  scaleX: 1,
  scaleY: 1,
  minScaleLimit: 0,
  skewX: 0,
  skewY: 0,
  originX: E,
  originY: E,
  strokeWidth: 1,
  strokeUniform: false,
  padding: 0,
  opacity: 1,
  paintFirst: j,
  fill: `rgb(0,0,0)`,
  fillRule: `nonzero`,
  stroke: null,
  strokeDashArray: null,
  strokeDashOffset: 0,
  strokeLineCap: `butt`,
  strokeLineJoin: `miter`,
  strokeMiterLimit: 4,
  globalCompositeOperation: `source-over`,
  backgroundColor: ``,
  shadow: null,
  visible: true,
  includeDefaultValues: true,
  excludeFromExport: false,
  objectCaching: true,
  clipPath: void 0,
  inverted: false,
  absolutePositioned: false,
  centeredRotation: true,
  centeredScaling: false,
  dirty: true
};
var Gn = t({
  defaultEasing: () => Jn,
  easeInBack: () => gr,
  easeInBounce: () => br,
  easeInCirc: () => ur,
  easeInCubic: () => Yn,
  easeInElastic: () => pr,
  easeInExpo: () => sr,
  easeInOutBack: () => vr,
  easeInOutBounce: () => xr,
  easeInOutCirc: () => fr,
  easeInOutCubic: () => Zn,
  easeInOutElastic: () => hr,
  easeInOutExpo: () => lr,
  easeInOutQuad: () => wr,
  easeInOutQuart: () => er,
  easeInOutQuint: () => rr,
  easeInOutSine: () => or,
  easeInQuad: () => Sr,
  easeInQuart: () => Qn,
  easeInQuint: () => tr,
  easeInSine: () => ir,
  easeOutBack: () => _r,
  easeOutBounce: () => yr,
  easeOutCirc: () => dr,
  easeOutCubic: () => Xn,
  easeOutElastic: () => mr,
  easeOutExpo: () => cr,
  easeOutQuad: () => Cr,
  easeOutQuart: () => $n,
  easeOutQuint: () => nr,
  easeOutSine: () => ar
});
var Kn = (e27, t2, n2, r2) => (e27 < Math.abs(t2) ? (e27 = t2, r2 = n2 / 4) : r2 = t2 === 0 && e27 === 0 ? n2 / w * Math.asin(1) : n2 / w * Math.asin(t2 / e27), {
  a: e27,
  c: t2,
  p: n2,
  s: r2
});
var qn = (e27, t2, n2, r2, i2) => e27 * 2 ** (10 * --r2) * Math.sin((r2 * i2 - t2) * w / n2);
var Jn = (e27, t2, n2, r2) => -n2 * Math.cos(e27 / r2 * S) + n2 + t2;
var Yn = (e27, t2, n2, r2) => n2 * (e27 / r2) ** 3 + t2;
var Xn = (e27, t2, n2, r2) => n2 * ((e27 / r2 - 1) ** 3 + 1) + t2;
var Zn = (e27, t2, n2, r2) => (e27 /= r2 / 2) < 1 ? n2 / 2 * e27 ** 3 + t2 : n2 / 2 * ((e27 - 2) ** 3 + 2) + t2;
var Qn = (e27, t2, n2, r2) => n2 * (e27 /= r2) * e27 ** 3 + t2;
var $n = (e27, t2, n2, r2) => -n2 * ((e27 = e27 / r2 - 1) * e27 ** 3 - 1) + t2;
var er = (e27, t2, n2, r2) => (e27 /= r2 / 2) < 1 ? n2 / 2 * e27 ** 4 + t2 : -n2 / 2 * ((e27 -= 2) * e27 ** 3 - 2) + t2;
var tr = (e27, t2, n2, r2) => n2 * (e27 / r2) ** 5 + t2;
var nr = (e27, t2, n2, r2) => n2 * ((e27 / r2 - 1) ** 5 + 1) + t2;
var rr = (e27, t2, n2, r2) => (e27 /= r2 / 2) < 1 ? n2 / 2 * e27 ** 5 + t2 : n2 / 2 * ((e27 - 2) ** 5 + 2) + t2;
var ir = (e27, t2, n2, r2) => -n2 * Math.cos(e27 / r2 * S) + n2 + t2;
var ar = (e27, t2, n2, r2) => n2 * Math.sin(e27 / r2 * S) + t2;
var or = (e27, t2, n2, r2) => -n2 / 2 * (Math.cos(Math.PI * e27 / r2) - 1) + t2;
var sr = (e27, t2, n2, r2) => e27 === 0 ? t2 : n2 * 2 ** (10 * (e27 / r2 - 1)) + t2;
var cr = (e27, t2, n2, r2) => e27 === r2 ? t2 + n2 : n2 * -(2 ** (-10 * e27 / r2) + 1) + t2;
var lr = (e27, t2, n2, r2) => e27 === 0 ? t2 : e27 === r2 ? t2 + n2 : (e27 /= r2 / 2) < 1 ? n2 / 2 * 2 ** (10 * (e27 - 1)) + t2 : n2 / 2 * -(2 ** (-10 * (e27 - 1)) + 2) + t2;
var ur = (e27, t2, n2, r2) => -n2 * (Math.sqrt(1 - (e27 /= r2) * e27) - 1) + t2;
var dr = (e27, t2, n2, r2) => n2 * Math.sqrt(1 - (e27 = e27 / r2 - 1) * e27) + t2;
var fr = (e27, t2, n2, r2) => (e27 /= r2 / 2) < 1 ? -n2 / 2 * (Math.sqrt(1 - e27 ** 2) - 1) + t2 : n2 / 2 * (Math.sqrt(1 - (e27 -= 2) * e27) + 1) + t2;
var pr = (e27, t2, n2, r2) => {
  let i2 = n2, a2 = 0;
  if (e27 === 0) return t2;
  if ((e27 /= r2) === 1) return t2 + n2;
  a2 || (a2 = 0.3 * r2);
  let {
    a: o2,
    s: s2,
    p: c2
  } = Kn(i2, n2, a2, 1.70158);
  return -qn(o2, s2, c2, e27, r2) + t2;
};
var mr = (e27, t2, n2, r2) => {
  let i2 = n2, a2 = 0;
  if (e27 === 0) return t2;
  if ((e27 /= r2) === 1) return t2 + n2;
  a2 || (a2 = 0.3 * r2);
  let {
    a: o2,
    s: s2,
    p: c2,
    c: l2
  } = Kn(i2, n2, a2, 1.70158);
  return o2 * 2 ** (-10 * e27) * Math.sin((e27 * r2 - s2) * w / c2) + l2 + t2;
};
var hr = (e27, t2, n2, r2) => {
  let i2 = n2, a2 = 0;
  if (e27 === 0) return t2;
  if ((e27 /= r2 / 2) == 2) return t2 + n2;
  a2 || (a2 = 0.3 * 1.5 * r2);
  let {
    a: o2,
    s: s2,
    p: c2,
    c: l2
  } = Kn(i2, n2, a2, 1.70158);
  return e27 < 1 ? -0.5 * qn(o2, s2, c2, e27, r2) + t2 : o2 * 2 ** (-10 * --e27) * Math.sin((e27 * r2 - s2) * w / c2) * 0.5 + l2 + t2;
};
var gr = (e27, t2, n2, r2, i2 = 1.70158) => n2 * (e27 /= r2) * e27 * ((i2 + 1) * e27 - i2) + t2;
var _r = (e27, t2, n2, r2, i2 = 1.70158) => n2 * ((e27 = e27 / r2 - 1) * e27 * ((i2 + 1) * e27 + i2) + 1) + t2;
var vr = (e27, t2, n2, r2, i2 = 1.70158) => (e27 /= r2 / 2) < 1 ? n2 / 2 * (e27 * e27 * ((1 + (i2 *= 1.525)) * e27 - i2)) + t2 : n2 / 2 * ((e27 -= 2) * e27 * ((1 + (i2 *= 1.525)) * e27 + i2) + 2) + t2;
var yr = (e27, t2, n2, r2) => (e27 /= r2) < 1 / 2.75 ? n2 * (7.5625 * e27 * e27) + t2 : e27 < 2 / 2.75 ? n2 * (7.5625 * (e27 -= 1.5 / 2.75) * e27 + 0.75) + t2 : e27 < 2.5 / 2.75 ? n2 * (7.5625 * (e27 -= 2.25 / 2.75) * e27 + 0.9375) + t2 : n2 * (7.5625 * (e27 -= 2.625 / 2.75) * e27 + 0.984375) + t2;
var br = (e27, t2, n2, r2) => n2 - yr(r2 - e27, 0, n2, r2) + t2;
var xr = (e27, t2, n2, r2) => e27 < r2 / 2 ? 0.5 * br(2 * e27, 0, n2, r2) + t2 : 0.5 * yr(2 * e27 - r2, 0, n2, r2) + 0.5 * n2 + t2;
var Sr = (e27, t2, n2, r2) => n2 * (e27 /= r2) * e27 + t2;
var Cr = (e27, t2, n2, r2) => -n2 * (e27 /= r2) * (e27 - 2) + t2;
var wr = (e27, t2, n2, r2) => (e27 /= r2 / 2) < 1 ? n2 / 2 * e27 ** 2 + t2 : -n2 / 2 * (--e27 * (e27 - 2) - 1) + t2;
var Tr = () => false;
var Er = class {
  constructor({
    startValue: e27,
    byValue: t2,
    duration: n2 = 500,
    delay: r2 = 0,
    easing: a2 = Jn,
    onStart: o2 = x,
    onChange: s2 = x,
    onComplete: c2 = x,
    abort: l2 = Tr,
    target: u2
  }) {
    i(this, `_state`, `pending`), i(this, `durationProgress`, 0), i(this, `valueProgress`, 0), this.tick = this.tick.bind(this), this.duration = n2, this.delay = r2, this.easing = a2, this._onStart = o2, this._onChange = s2, this._onComplete = c2, this._abort = l2, this.target = u2, this.startValue = e27, this.byValue = t2, this.value = this.startValue, this.endValue = Object.freeze(this.calculate(this.duration).value);
  }
  get state() {
    return this._state;
  }
  isDone() {
    return this._state === `aborted` || this._state === `completed`;
  }
  start() {
    let e27 = (e28) => {
      this._state === `pending` && (this.startTime = e28 || +/* @__PURE__ */ new Date(), this._state = `running`, this._onStart(), this.tick(this.startTime));
    };
    this.register(), this.delay > 0 ? this.timeout = _().setTimeout(() => Oe(e27), this.delay) : Oe(e27);
  }
  tick(e27) {
    let t2 = (e27 || +/* @__PURE__ */ new Date()) - this.startTime, n2 = Math.min(t2, this.duration);
    this.durationProgress = n2 / this.duration;
    let {
      value: r2,
      valueProgress: i2
    } = this.calculate(n2);
    this.value = Object.freeze(r2), this.valueProgress = i2, this._state !== `aborted` && (this._abort(this.value, this.valueProgress, this.durationProgress) ? (this._state = `aborted`, this.unregister()) : t2 >= this.duration ? (this.durationProgress = this.valueProgress = 1, this._onChange(this.endValue, this.valueProgress, this.durationProgress), this._state = `completed`, this._onComplete(this.endValue, this.valueProgress, this.durationProgress), this.unregister(), this.timeout = null) : (this._onChange(this.value, this.valueProgress, this.durationProgress), Oe(this.tick)));
  }
  register() {
    ye.push(this);
  }
  unregister() {
    ye.remove(this);
  }
  abort() {
    this._state = `aborted`, this.unregister(), this.timeout && _().clearTimeout(this.timeout);
  }
};
var Dr = class extends Er {
  constructor(_a2) {
    var _b = _a2, {
      startValue: e27 = 0,
      endValue: t2 = 100
    } = _b, n2 = __objRest(_b, [
      "startValue",
      "endValue"
    ]);
    super(__spreadProps(__spreadValues({}, n2), {
      startValue: e27,
      byValue: t2 - e27
    }));
  }
  calculate(e27) {
    let t2 = this.easing(e27, this.startValue, this.byValue, this.duration);
    return {
      value: t2,
      valueProgress: Math.abs((t2 - this.startValue) / this.byValue)
    };
  }
};
var Or = class extends Er {
  constructor(_a2) {
    var _b = _a2, {
      startValue: e27 = [0],
      endValue: t2 = [100]
    } = _b, n2 = __objRest(_b, [
      "startValue",
      "endValue"
    ]);
    super(__spreadProps(__spreadValues({}, n2), {
      startValue: e27,
      byValue: t2.map((t3, n3) => t3 - e27[n3])
    }));
  }
  calculate(e27) {
    let t2 = this.startValue.map((t3, n2) => this.easing(e27, t3, this.byValue[n2], this.duration, n2));
    return {
      value: t2,
      valueProgress: Math.abs((t2[0] - this.startValue[0]) / this.byValue[0])
    };
  }
};
var kr = (e27, t2, n2, r2) => t2 + n2 * (1 - Math.cos(e27 / r2 * S));
var Ar = (e27) => e27 && ((t2, n2, r2) => e27(new G(t2).toRgba(), n2, r2));
var jr = class extends Er {
  constructor(_a2) {
    var _b = _a2, {
      startValue: e27,
      endValue: t2,
      easing: n2 = kr,
      onChange: r2,
      onComplete: i2,
      abort: a2
    } = _b, o2 = __objRest(_b, [
      "startValue",
      "endValue",
      "easing",
      "onChange",
      "onComplete",
      "abort"
    ]);
    let s2 = new G(e27).getSource(), c2 = new G(t2).getSource();
    super(__spreadProps(__spreadValues({}, o2), {
      startValue: s2,
      byValue: c2.map((e28, t3) => e28 - s2[t3]),
      easing: n2,
      onChange: Ar(r2),
      onComplete: Ar(i2),
      abort: Ar(a2)
    }));
  }
  calculate(e27) {
    let [t2, n2, r2, i2] = this.startValue.map((t3, n3) => this.easing(e27, t3, this.byValue[n3], this.duration, n3)), a2 = [...[t2, n2, r2].map(Math.round), Vn(0, i2, 1)];
    return {
      value: a2,
      valueProgress: a2.map((e28, t3) => this.byValue[t3] === 0 ? 0 : Math.abs((e28 - this.startValue[t3]) / this.byValue[t3])).find((e28) => e28 !== 0) || 0
    };
  }
};
function Mr(e27) {
  let t2 = ((e28) => Array.isArray(e28.startValue) || Array.isArray(e28.endValue))(e27) ? new Or(e27) : new Dr(e27);
  return t2.start(), t2;
}
function Nr(e27) {
  let t2 = new jr(e27);
  return t2.start(), t2;
}
var Pr = class e6 {
  constructor(e27) {
    this.status = e27, this.points = [];
  }
  includes(e27) {
    return this.points.some((t2) => t2.eq(e27));
  }
  append(...e27) {
    return this.points = this.points.concat(e27.filter((e28) => !this.includes(e28))), this;
  }
  static isPointContained(e27, t2, n2, r2 = false) {
    if (t2.eq(n2)) return e27.eq(t2);
    if (t2.x === n2.x) return e27.x === t2.x && (r2 || e27.y >= Math.min(t2.y, n2.y) && e27.y <= Math.max(t2.y, n2.y));
    if (t2.y === n2.y) return e27.y === t2.y && (r2 || e27.x >= Math.min(t2.x, n2.x) && e27.x <= Math.max(t2.x, n2.x));
    {
      let i2 = zt(t2, n2), a2 = zt(t2, e27).divide(i2);
      return r2 ? Math.abs(a2.x) === Math.abs(a2.y) : a2.x === a2.y && a2.x >= 0 && a2.x <= 1;
    }
  }
  static isPointInPolygon(e27, t2) {
    let n2 = new N(e27).setX(Math.min(e27.x - 1, ...t2.map((e28) => e28.x))), r2 = 0;
    for (let i2 = 0; i2 < t2.length; i2++) {
      let a2 = this.intersectSegmentSegment(t2[i2], t2[(i2 + 1) % t2.length], e27, n2);
      if (a2.includes(e27)) return true;
      r2 += Number(a2.status === `Intersection`);
    }
    return r2 % 2 == 1;
  }
  static intersectLineLine(t2, n2, r2, i2, a2 = true, o2 = true) {
    let s2 = n2.x - t2.x, c2 = n2.y - t2.y, l2 = i2.x - r2.x, u2 = i2.y - r2.y, d2 = t2.x - r2.x, f2 = t2.y - r2.y, p2 = l2 * f2 - u2 * d2, m = s2 * f2 - c2 * d2, h2 = u2 * s2 - l2 * c2;
    if (h2 !== 0) {
      let n3 = p2 / h2, r3 = m / h2;
      return (a2 || 0 <= n3 && n3 <= 1) && (o2 || 0 <= r3 && r3 <= 1) ? new e6(`Intersection`).append(new N(t2.x + n3 * s2, t2.y + n3 * c2)) : new e6();
    }
    return new e6(p2 === 0 || m === 0 ? a2 || o2 || e6.isPointContained(t2, r2, i2) || e6.isPointContained(n2, r2, i2) || e6.isPointContained(r2, t2, n2) || e6.isPointContained(i2, t2, n2) ? `Coincident` : void 0 : `Parallel`);
  }
  static intersectSegmentLine(t2, n2, r2, i2) {
    return e6.intersectLineLine(t2, n2, r2, i2, false, true);
  }
  static intersectSegmentSegment(t2, n2, r2, i2) {
    return e6.intersectLineLine(t2, n2, r2, i2, false, false);
  }
  static intersectLinePolygon(t2, n2, r2, i2 = true) {
    let a2 = new e6(), o2 = r2.length;
    for (let s2, c2, l2, u2 = 0; u2 < o2; u2++) {
      if (s2 = r2[u2], c2 = r2[(u2 + 1) % o2], l2 = e6.intersectLineLine(t2, n2, s2, c2, i2, false), l2.status === `Coincident`) return l2;
      a2.append(...l2.points);
    }
    return a2.points.length > 0 && (a2.status = `Intersection`), a2;
  }
  static intersectSegmentPolygon(t2, n2, r2) {
    return e6.intersectLinePolygon(t2, n2, r2, false);
  }
  static intersectPolygonPolygon(t2, n2) {
    let r2 = new e6(), i2 = t2.length, a2 = [];
    for (let o2 = 0; o2 < i2; o2++) {
      let s2 = t2[o2], c2 = t2[(o2 + 1) % i2], l2 = e6.intersectSegmentPolygon(s2, c2, n2);
      l2.status === `Coincident` ? (a2.push(l2), r2.append(s2, c2)) : r2.append(...l2.points);
    }
    return a2.length > 0 && a2.length === t2.length ? new e6(`Coincident`) : (r2.points.length > 0 && (r2.status = `Intersection`), r2);
  }
  static intersectPolygonRectangle(t2, n2, r2) {
    let i2 = n2.min(r2), a2 = n2.max(r2), o2 = new N(a2.x, i2.y), s2 = new N(i2.x, a2.y);
    return e6.intersectPolygonPolygon(t2, [i2, o2, a2, s2]);
  }
};
var Fr = class extends De {
  getX() {
    return this.getXY().x;
  }
  setX(e27) {
    this.setXY(this.getXY().setX(e27));
  }
  getY() {
    return this.getXY().y;
  }
  setY(e27) {
    this.setXY(this.getXY().setY(e27));
  }
  getRelativeX() {
    return this.left;
  }
  setRelativeX(e27) {
    this.left = e27;
  }
  getRelativeY() {
    return this.top;
  }
  setRelativeY(e27) {
    this.top = e27;
  }
  getXY() {
    let e27 = this.getRelativeXY();
    return this.group ? L(e27, this.group.calcTransformMatrix()) : e27;
  }
  setXY(e27, t2, n2) {
    this.group && (e27 = L(e27, R(this.group.calcTransformMatrix()))), this.setRelativeXY(e27, t2, n2);
  }
  getRelativeXY() {
    return new N(this.left, this.top);
  }
  setRelativeXY(e27, t2 = this.originX, n2 = this.originY) {
    this.setPositionByOrigin(e27, t2, n2);
  }
  isStrokeAccountedForInDimensions() {
    return false;
  }
  getCoords() {
    let {
      tl: e27,
      tr: t2,
      br: n2,
      bl: r2
    } = this.aCoords || (this.aCoords = this.calcACoords()), i2 = [e27, t2, n2, r2];
    if (this.group) {
      let e28 = this.group.calcTransformMatrix();
      return i2.map((t3) => L(t3, e28));
    }
    return i2;
  }
  intersectsWithRect(e27, t2) {
    return Pr.intersectPolygonRectangle(this.getCoords(), e27, t2).status === `Intersection`;
  }
  intersectsWithObject(e27) {
    let t2 = Pr.intersectPolygonPolygon(this.getCoords(), e27.getCoords());
    return t2.status === `Intersection` || t2.status === `Coincident` || e27.isContainedWithinObject(this) || this.isContainedWithinObject(e27);
  }
  isContainedWithinObject(e27) {
    return this.getCoords().every((t2) => e27.containsPoint(t2));
  }
  isContainedWithinRect(e27, t2) {
    let {
      left: n2,
      top: r2,
      width: i2,
      height: a2
    } = this.getBoundingRect();
    return n2 >= e27.x && n2 + i2 <= t2.x && r2 >= e27.y && r2 + a2 <= t2.y;
  }
  isOverlapping(e27) {
    return this.intersectsWithObject(e27) || this.isContainedWithinObject(e27) || e27.isContainedWithinObject(this);
  }
  containsPoint(e27) {
    return Pr.isPointInPolygon(e27, this.getCoords());
  }
  isOnScreen() {
    if (!this.canvas) return false;
    let {
      tl: e27,
      br: t2
    } = this.canvas.vptCoords;
    return !!this.getCoords().some((n2) => n2.x <= t2.x && n2.x >= e27.x && n2.y <= t2.y && n2.y >= e27.y) || !!this.intersectsWithRect(e27, t2) || this.containsPoint(e27.midPointFrom(t2));
  }
  isPartiallyOnScreen() {
    if (!this.canvas) return false;
    let {
      tl: e27,
      br: t2
    } = this.canvas.vptCoords;
    return !!this.intersectsWithRect(e27, t2) || this.getCoords().every((n2) => (n2.x >= t2.x || n2.x <= e27.x) && (n2.y >= t2.y || n2.y <= e27.y)) && this.containsPoint(e27.midPointFrom(t2));
  }
  getBoundingRect() {
    return wt(this.getCoords());
  }
  getScaledWidth() {
    return this._getTransformedDimensions().x;
  }
  getScaledHeight() {
    return this._getTransformedDimensions().y;
  }
  scale(e27) {
    this._set(de, e27), this._set(fe, e27), this.setCoords();
  }
  scaleToWidth(e27) {
    let t2 = this.getBoundingRect().width / this.getScaledWidth();
    return this.scale(e27 / this.width / t2);
  }
  scaleToHeight(e27) {
    let t2 = this.getBoundingRect().height / this.getScaledHeight();
    return this.scale(e27 / this.height / t2);
  }
  getCanvasRetinaScaling() {
    var e27;
    return ((e27 = this.canvas) == null ? void 0 : e27.getRetinaScaling()) || 1;
  }
  getTotalAngle() {
    return this.group ? Ie(ze(this.calcTransformMatrix())) : this.angle;
  }
  getViewportTransform() {
    var e27;
    return ((e27 = this.canvas) == null ? void 0 : e27.viewportTransform) || T.concat();
  }
  calcACoords() {
    let e27 = We({
      angle: this.angle
    }), {
      x: t2,
      y: n2
    } = this.getRelativeCenterPoint(), r2 = z(Ue(t2, n2), e27), i2 = this._getTransformedDimensions(), a2 = i2.x / 2, o2 = i2.y / 2;
    return {
      tl: L({
        x: -a2,
        y: -o2
      }, r2),
      tr: L({
        x: a2,
        y: -o2
      }, r2),
      bl: L({
        x: -a2,
        y: o2
      }, r2),
      br: L({
        x: a2,
        y: o2
      }, r2)
    };
  }
  setCoords() {
    this.aCoords = this.calcACoords();
  }
  transformMatrixKey(e27 = false) {
    let t2 = [];
    return !e27 && this.group && (t2 = this.group.transformMatrixKey(e27)), t2.push(this.top, this.left, this.width, this.height, this.scaleX, this.scaleY, this.angle, this.strokeWidth, this.skewX, this.skewY, +this.flipX, +this.flipY, W(this.originX), W(this.originY)), t2;
  }
  calcTransformMatrix(e27 = false) {
    let t2 = this.calcOwnMatrix();
    if (e27 || !this.group) return t2;
    let n2 = this.transformMatrixKey(e27), r2 = this.matrixCache;
    return r2 && r2.key.every((e28, t3) => e28 === n2[t3]) ? r2.value : (this.group && (t2 = z(this.group.calcTransformMatrix(false), t2)), this.matrixCache = {
      key: n2,
      value: t2
    }, t2);
  }
  calcOwnMatrix() {
    let e27 = this.transformMatrixKey(true), t2 = this.ownMatrixCache;
    if (t2 && t2.key.every((t3, n3) => t3 === e27[n3])) return t2.value;
    let n2 = this.getRelativeCenterPoint(), r2 = Xe({
      angle: this.angle,
      translateX: n2.x,
      translateY: n2.y,
      scaleX: this.scaleX,
      scaleY: this.scaleY,
      skewX: this.skewX,
      skewY: this.skewY,
      flipX: this.flipX,
      flipY: this.flipY
    });
    return this.ownMatrixCache = {
      key: e27,
      value: r2
    }, r2;
  }
  _getNonTransformedDimensions() {
    return new N(this.width, this.height).scalarAdd(this.strokeWidth);
  }
  _calculateCurrentDimensions(e27) {
    var t2;
    let n2 = (t2 = this.canvas) == null ? void 0 : t2.viewportTransform, r2 = this._getTransformedDimensions(e27);
    return n2 ? r2.multiply(new N(Be(n2), Ve(n2))).scalarAdd(2 * this.padding) : r2.scalarAdd(2 * this.padding);
  }
  _getTransformedDimensions(e27 = {}) {
    let t2 = __spreadValues({
      scaleX: this.scaleX,
      scaleY: this.scaleY,
      skewX: this.skewX,
      skewY: this.skewY,
      width: this.width,
      height: this.height,
      strokeWidth: this.strokeWidth
    }, e27), n2 = t2.strokeWidth, r2 = n2, i2 = 0;
    this.strokeUniform && (r2 = 0, i2 = n2);
    let a2 = t2.width + r2, o2 = t2.height + r2, s2;
    return s2 = t2.skewX === 0 && t2.skewY === 0 ? new N(a2 * t2.scaleX, o2 * t2.scaleY) : At(a2, o2, Ye(t2)), s2.scalarAdd(i2);
  }
  translateToGivenOrigin(e27, t2, n2, r2, i2) {
    let a2 = e27.x, o2 = e27.y, s2 = W(r2) - W(t2), c2 = W(i2) - W(n2);
    if (s2 || c2) {
      let e28 = this._getTransformedDimensions();
      a2 += s2 * e28.x, o2 += c2 * e28.y;
    }
    return new N(a2, o2);
  }
  translateToCenterPoint(e27, t2, n2) {
    if (t2 === `center` && n2 === `center`) return e27;
    let r2 = this.translateToGivenOrigin(e27, t2, n2, E, E);
    return this.angle ? r2.rotate(I(this.angle), e27) : r2;
  }
  translateToOriginPoint(e27, t2, n2) {
    let r2 = this.translateToGivenOrigin(e27, E, E, t2, n2);
    return this.angle ? r2.rotate(I(this.angle), e27) : r2;
  }
  getCenterPoint() {
    let e27 = this.getRelativeCenterPoint();
    return this.group ? L(e27, this.group.calcTransformMatrix()) : e27;
  }
  getRelativeCenterPoint() {
    return this.translateToCenterPoint(new N(this.left, this.top), this.originX, this.originY);
  }
  getPointByOrigin(e27, t2) {
    return this.getPositionByOrigin(e27, t2);
  }
  getPositionByOrigin(e27, t2) {
    return this.translateToOriginPoint(this.getRelativeCenterPoint(), e27, t2);
  }
  setPositionByOrigin(e27, t2, n2) {
    let r2 = this.translateToCenterPoint(e27, t2, n2), i2 = this.translateToOriginPoint(r2, this.originX, this.originY);
    this.set({
      left: i2.x,
      top: i2.y
    });
  }
  _getLeftTopCoords() {
    return this.getPositionByOrigin(D, `top`);
  }
  positionByLeftTop(e27) {
    return this.setPositionByOrigin(e27, D, `top`);
  }
};
var Ir = class e7 extends Fr {
  static getDefaults() {
    return e7.ownDefaults;
  }
  get type() {
    let e27 = this.constructor.type;
    return e27 === `FabricObject` ? `object` : e27.toLowerCase();
  }
  set type(e27) {
    s(`warn`, `Setting type has no effect`, e27);
  }
  constructor(t2) {
    super(), i(this, `_cacheContext`, null), Object.assign(this, e7.ownDefaults), this.setOptions(t2);
  }
  _createCacheCanvas() {
    this._cacheCanvas = P(), this._cacheContext = this._cacheCanvas.getContext(`2d`), this._updateCacheCanvas(), this.dirty = true;
  }
  _limitCacheSize(e27) {
    let t2 = e27.width, n2 = e27.height, r2 = o.maxCacheSideLimit, i2 = o.minCacheSideLimit;
    if (t2 <= r2 && n2 <= r2 && t2 * n2 <= o.perfLimitSizeTotal) return t2 < i2 && (e27.width = i2), n2 < i2 && (e27.height = i2), e27;
    let a2 = t2 / n2, [s2, c2] = y.limitDimsByArea(a2), l2 = Vn(i2, s2, r2), u2 = Vn(i2, c2, r2);
    return t2 > l2 && (e27.zoomX /= t2 / l2, e27.width = l2, e27.capped = true), n2 > u2 && (e27.zoomY /= n2 / u2, e27.height = u2, e27.capped = true), e27;
  }
  _getCacheCanvasDimensions() {
    let e27 = this.getTotalObjectScaling(), t2 = this._getTransformedDimensions({
      skewX: 0,
      skewY: 0
    }), n2 = t2.x * e27.x / this.scaleX, r2 = t2.y * e27.y / this.scaleY;
    return {
      width: Math.ceil(n2 + 2),
      height: Math.ceil(r2 + 2),
      zoomX: e27.x,
      zoomY: e27.y,
      x: n2,
      y: r2
    };
  }
  _updateCacheCanvas() {
    let e27 = this._cacheCanvas, t2 = this._cacheContext, {
      width: n2,
      height: r2,
      zoomX: i2,
      zoomY: a2,
      x: o2,
      y: s2
    } = this._limitCacheSize(this._getCacheCanvasDimensions()), c2 = n2 !== e27.width || r2 !== e27.height, l2 = this.zoomX !== i2 || this.zoomY !== a2;
    if (!e27 || !t2) return false;
    if (c2 || l2) {
      n2 !== e27.width || r2 !== e27.height ? (e27.width = n2, e27.height = r2) : (t2.setTransform(1, 0, 0, 1, 0, 0), t2.clearRect(0, 0, e27.width, e27.height));
      let c3 = o2 / 2, l3 = s2 / 2;
      return this.cacheTranslationX = Math.round(e27.width / 2 - c3) + c3, this.cacheTranslationY = Math.round(e27.height / 2 - l3) + l3, t2.translate(this.cacheTranslationX, this.cacheTranslationY), t2.scale(i2, a2), this.zoomX = i2, this.zoomY = a2, true;
    }
    return false;
  }
  setOptions(e27 = {}) {
    this._setOptions(e27);
  }
  transform(e27) {
    let t2 = this.group && !this.group._transformDone || this.group && this.canvas && e27 === this.canvas.contextTop, n2 = this.calcTransformMatrix(!t2);
    e27.transform(n2[0], n2[1], n2[2], n2[3], n2[4], n2[5]);
  }
  getObjectScaling() {
    if (!this.group) return new N(Math.abs(this.scaleX), Math.abs(this.scaleY));
    let e27 = He(this.calcTransformMatrix());
    return new N(Math.abs(e27.scaleX), Math.abs(e27.scaleY));
  }
  getTotalObjectScaling() {
    let e27 = this.getObjectScaling();
    if (this.canvas) {
      let t2 = this.canvas.getZoom(), n2 = this.getCanvasRetinaScaling();
      return e27.scalarMultiply(t2 * n2);
    }
    return e27;
  }
  getObjectOpacity() {
    let e27 = this.opacity;
    return this.group && (e27 *= this.group.getObjectOpacity()), e27;
  }
  _constrainScale(e27) {
    return Math.abs(e27) < this.minScaleLimit ? e27 < 0 ? -this.minScaleLimit : this.minScaleLimit : e27 === 0 ? 1e-4 : e27;
  }
  _set(e27, t2) {
    e27 !== `scaleX` && e27 !== `scaleY` || (t2 = this._constrainScale(t2)), e27 === `scaleX` && t2 < 0 ? (this.flipX = !this.flipX, t2 *= -1) : e27 === `scaleY` && t2 < 0 ? (this.flipY = !this.flipY, t2 *= -1) : e27 !== `shadow` || !t2 || t2 instanceof Bn || (t2 = new Bn(t2));
    let n2 = this[e27] !== t2;
    return this[e27] = t2, n2 && this.constructor.cacheProperties.includes(e27) && (this.dirty = true), this.parent && (this.dirty || n2 && this.constructor.stateProperties.includes(e27)) && this.parent._set(`dirty`, true), this;
  }
  isNotVisible() {
    return this.opacity === 0 || !this.width && !this.height && this.strokeWidth === 0 || !this.visible;
  }
  render(e27) {
    this.isNotVisible() || this.canvas && this.canvas.skipOffscreen && !this.group && !this.isOnScreen() || (e27.save(), this._setupCompositeOperation(e27), this.drawSelectionBackground(e27), this.transform(e27), this._setOpacity(e27), this._setShadow(e27), this.shouldCache() ? (this.renderCache(), this.drawCacheOnCanvas(e27)) : (this._removeCacheCanvas(), this.drawObject(e27, false, {}), this.dirty = false), e27.restore());
  }
  drawSelectionBackground(e27) {
  }
  renderCache(e27) {
    if (e27 = e27 || {}, this._cacheCanvas && this._cacheContext || this._createCacheCanvas(), this.isCacheDirty() && this._cacheContext) {
      let {
        zoomX: t2,
        zoomY: n2,
        cacheTranslationX: r2,
        cacheTranslationY: i2
      } = this, {
        width: a2,
        height: o2
      } = this._cacheCanvas;
      this.drawObject(this._cacheContext, e27.forClipping, {
        zoomX: t2,
        zoomY: n2,
        cacheTranslationX: r2,
        cacheTranslationY: i2,
        width: a2,
        height: o2,
        parentClipPaths: []
      }), this.dirty = false;
    }
  }
  _removeCacheCanvas() {
    this._cacheCanvas = void 0, this._cacheContext = null;
  }
  hasStroke() {
    return !!this.stroke && this.stroke !== `transparent` && this.strokeWidth !== 0;
  }
  hasFill() {
    return !!this.fill && this.fill !== `transparent`;
  }
  needsItsOwnCache() {
    return !!(this.paintFirst === `stroke` && this.hasFill() && this.hasStroke() && this.shadow) || !!this.clipPath;
  }
  shouldCache() {
    return this.ownCaching = this.objectCaching && (!this.parent || !this.parent.isOnACache()) || this.needsItsOwnCache(), this.ownCaching;
  }
  willDrawShadow() {
    return !!this.shadow && (this.shadow.offsetX !== 0 || this.shadow.offsetY !== 0);
  }
  drawClipPathOnCache(e27, t2, n2) {
    e27.save(), t2.inverted ? e27.globalCompositeOperation = `destination-out` : e27.globalCompositeOperation = `destination-in`, e27.setTransform(1, 0, 0, 1, 0, 0), e27.drawImage(n2, 0, 0), e27.restore();
  }
  drawObject(e27, t2, n2) {
    let r2 = this.fill, i2 = this.stroke;
    t2 ? (this.fill = `black`, this.stroke = ``, this._setClippingProperties(e27)) : this._renderBackground(e27), this.fire(`before:render`, {
      ctx: e27
    }), this._render(e27), this._drawClipPath(e27, this.clipPath, n2), this.fill = r2, this.stroke = i2;
  }
  createClipPathLayer(e27, t2) {
    let n2 = F(t2), r2 = n2.getContext(`2d`);
    if (r2.translate(t2.cacheTranslationX, t2.cacheTranslationY), r2.scale(t2.zoomX, t2.zoomY), e27._cacheCanvas = n2, t2.parentClipPaths.forEach((e28) => {
      e28.transform(r2);
    }), t2.parentClipPaths.push(e27), e27.absolutePositioned) {
      let e28 = R(this.calcTransformMatrix());
      r2.transform(e28[0], e28[1], e28[2], e28[3], e28[4], e28[5]);
    }
    return e27.transform(r2), e27.drawObject(r2, true, t2), n2;
  }
  _drawClipPath(e27, t2, n2) {
    if (!t2) return;
    t2._transformDone = true;
    let r2 = this.createClipPathLayer(t2, n2);
    this.drawClipPathOnCache(e27, t2, r2);
  }
  drawCacheOnCanvas(e27) {
    e27.scale(1 / this.zoomX, 1 / this.zoomY), e27.drawImage(this._cacheCanvas, -this.cacheTranslationX, -this.cacheTranslationY);
  }
  isCacheDirty(e27 = false) {
    if (this.isNotVisible()) return false;
    let t2 = this._cacheCanvas, n2 = this._cacheContext;
    return !(!t2 || !n2 || e27 || !this._updateCacheCanvas()) || !!(this.dirty || this.clipPath && this.clipPath.absolutePositioned) && (t2 && n2 && !e27 && (n2.save(), n2.setTransform(1, 0, 0, 1, 0, 0), n2.clearRect(0, 0, t2.width, t2.height), n2.restore()), true);
  }
  _renderBackground(e27) {
    if (!this.backgroundColor) return;
    let t2 = this._getNonTransformedDimensions();
    e27.fillStyle = this.backgroundColor, e27.fillRect(-t2.x / 2, -t2.y / 2, t2.x, t2.y), this._removeShadow(e27);
  }
  _setOpacity(e27) {
    this.group && !this.group._transformDone ? e27.globalAlpha = this.getObjectOpacity() : e27.globalAlpha *= this.opacity;
  }
  _setStrokeStyles(e27, t2) {
    let n2 = t2.stroke;
    n2 && (e27.lineWidth = t2.strokeWidth, e27.lineCap = t2.strokeLineCap, e27.lineDashOffset = t2.strokeDashOffset, e27.lineJoin = t2.strokeLineJoin, e27.miterLimit = t2.strokeMiterLimit, V(n2) ? n2.gradientUnits === `percentage` || n2.gradientTransform || n2.patternTransform ? this._applyPatternForTransformedGradient(e27, n2) : (e27.strokeStyle = n2.toLive(e27), this._applyPatternGradientTransform(e27, n2)) : e27.strokeStyle = t2.stroke);
  }
  _setFillStyles(e27, {
    fill: t2
  }) {
    t2 && (V(t2) ? (e27.fillStyle = t2.toLive(e27), this._applyPatternGradientTransform(e27, t2)) : e27.fillStyle = t2);
  }
  _setClippingProperties(e27) {
    e27.globalAlpha = 1, e27.strokeStyle = `transparent`, e27.fillStyle = `#000000`;
  }
  _setLineDash(e27, t2) {
    t2 && t2.length !== 0 && e27.setLineDash(t2);
  }
  _setShadow(e27) {
    if (!this.shadow) return;
    let t2 = this.shadow, n2 = this.canvas, r2 = this.getCanvasRetinaScaling(), [i2, , , a2] = (n2 == null ? void 0 : n2.viewportTransform) || T, s2 = i2 * r2, c2 = a2 * r2, l2 = t2.nonScaling ? new N(1, 1) : this.getObjectScaling();
    e27.shadowColor = t2.color, e27.shadowBlur = t2.blur * o.browserShadowBlurConstant * (s2 + c2) * (l2.x + l2.y) / 4, e27.shadowOffsetX = t2.offsetX * s2 * l2.x, e27.shadowOffsetY = t2.offsetY * c2 * l2.y;
  }
  _removeShadow(e27) {
    this.shadow && (e27.shadowColor = ``, e27.shadowBlur = e27.shadowOffsetX = e27.shadowOffsetY = 0);
  }
  _applyPatternGradientTransform(e27, t2) {
    if (!V(t2)) return {
      offsetX: 0,
      offsetY: 0
    };
    let n2 = t2.gradientTransform || t2.patternTransform, r2 = -this.width / 2 + t2.offsetX || 0, i2 = -this.height / 2 + t2.offsetY || 0;
    return t2.gradientUnits === `percentage` ? e27.transform(this.width, 0, 0, this.height, r2, i2) : e27.transform(1, 0, 0, 1, r2, i2), n2 && e27.transform(n2[0], n2[1], n2[2], n2[3], n2[4], n2[5]), {
      offsetX: r2,
      offsetY: i2
    };
  }
  _renderPaintInOrder(e27) {
    this.paintFirst === `stroke` ? (this._renderStroke(e27), this._renderFill(e27)) : (this._renderFill(e27), this._renderStroke(e27));
  }
  _render(e27) {
  }
  _renderFill(e27) {
    this.fill && (e27.save(), this._setFillStyles(e27, this), this.fillRule === `evenodd` ? e27.fill(`evenodd`) : e27.fill(), e27.restore());
  }
  _renderStroke(e27) {
    if (this.stroke && this.strokeWidth !== 0) {
      if (this.shadow && !this.shadow.affectStroke && this._removeShadow(e27), e27.save(), this.strokeUniform) {
        let t2 = this.getObjectScaling();
        e27.scale(1 / t2.x, 1 / t2.y);
      }
      this._setLineDash(e27, this.strokeDashArray), this._setStrokeStyles(e27, this), e27.stroke(), e27.restore();
    }
  }
  _applyPatternForTransformedGradient(e27, t2) {
    var n2;
    let r2 = this._limitCacheSize(this._getCacheCanvasDimensions()), i2 = this.getCanvasRetinaScaling(), a2 = r2.x / this.scaleX / i2, o2 = r2.y / this.scaleY / i2, s2 = F({
      width: Math.ceil(a2),
      height: Math.ceil(o2)
    }), c2 = s2.getContext(`2d`);
    c2 && (c2.beginPath(), c2.moveTo(0, 0), c2.lineTo(a2, 0), c2.lineTo(a2, o2), c2.lineTo(0, o2), c2.closePath(), c2.translate(a2 / 2, o2 / 2), c2.scale(r2.zoomX / this.scaleX / i2, r2.zoomY / this.scaleY / i2), this._applyPatternGradientTransform(c2, t2), c2.fillStyle = t2.toLive(e27), c2.fill(), e27.translate(-this.width / 2 - this.strokeWidth / 2, -this.height / 2 - this.strokeWidth / 2), e27.scale(i2 * this.scaleX / r2.zoomX, i2 * this.scaleY / r2.zoomY), e27.strokeStyle = (n2 = c2.createPattern(s2, `no-repeat`)) == null ? `` : n2);
  }
  _findCenterFromElement() {
    return new N(this.left + this.width / 2, this.top + this.height / 2);
  }
  clone(e27) {
    let t2 = this.toObject(e27);
    return this.constructor.fromObject(t2);
  }
  cloneAsImage(e27) {
    let t2 = this.toCanvasElement(e27);
    return new (M.getClass(`image`))(t2);
  }
  toCanvasElement(e27 = {}) {
    let t2 = kt(this), n2 = this.group, r2 = this.shadow, i2 = Math.abs, a2 = e27.enableRetinaScaling ? v() : 1, o2 = (e27.multiplier || 1) * a2, s2 = e27.canvasProvider || ((e28) => new yt(e28, {
      enableRetinaScaling: false,
      renderOnAddRemove: false,
      skipOffscreen: false
    }));
    delete this.group, e27.withoutTransform && Ot(this), e27.withoutShadow && (this.shadow = null), e27.viewportTransform && Pt(this, this.getViewportTransform()), this.setCoords();
    let c2 = P(), l2 = this.getBoundingRect(), u2 = this.shadow, d2 = new N();
    if (u2) {
      let e28 = u2.blur, t3 = u2.nonScaling ? new N(1, 1) : this.getObjectScaling();
      d2.x = 2 * Math.round(i2(u2.offsetX) + e28) * i2(t3.x), d2.y = 2 * Math.round(i2(u2.offsetY) + e28) * i2(t3.y);
    }
    let f2 = l2.width + d2.x, p2 = l2.height + d2.y;
    c2.width = Math.ceil(f2), c2.height = Math.ceil(p2);
    let m = s2(c2);
    e27.format === `jpeg` && (m.backgroundColor = `#fff`), this.setPositionByOrigin(new N(m.width / 2, m.height / 2), E, E);
    let h2 = this.canvas;
    m._objects = [this], this.set(`canvas`, m), this.setCoords();
    let g2 = m.toCanvasElement(o2 || 1, e27);
    return this.set(`canvas`, h2), this.shadow = r2, n2 && (this.group = n2), this.set(t2), this.setCoords(), m._objects = [], m.destroy(), g2;
  }
  toDataURL(e27 = {}) {
    return Pe(this.toCanvasElement(e27), e27.format || `png`, e27.quality || 1);
  }
  toBlob(e27 = {}) {
    return Fe(this.toCanvasElement(e27), e27.format || `png`, e27.quality || 1);
  }
  isType(...e27) {
    return e27.includes(this.constructor.type) || e27.includes(this.type);
  }
  complexity() {
    return 1;
  }
  toJSON() {
    return this.toObject();
  }
  rotate(e27) {
    let {
      centeredRotation: t2,
      originX: n2,
      originY: r2
    } = this;
    if (t2) {
      let {
        x: e28,
        y: t3
      } = this.getRelativeCenterPoint();
      this.originX = E, this.originY = E, this.left = e28, this.top = t3;
    }
    if (this.set(`angle`, e27), t2) {
      let {
        x: e28,
        y: t3
      } = this.getPositionByOrigin(n2, r2);
      this.left = e28, this.top = t3, this.originX = n2, this.originY = r2;
    }
  }
  setOnGroup() {
  }
  _setupCompositeOperation(e27) {
    this.globalCompositeOperation && (e27.globalCompositeOperation = this.globalCompositeOperation);
  }
  dispose() {
    ye.cancelByTarget(this), this.off(), this._set(`canvas`, void 0), this._cacheCanvas && h().dispose(this._cacheCanvas), this._cacheCanvas = void 0, this._cacheContext = null;
  }
  animate(e27, t2) {
    return Object.entries(e27).reduce((e28, [n2, r2]) => (e28[n2] = this._animate(n2, r2, t2), e28), {});
  }
  _animate(e27, t2, n2 = {}) {
    let r2 = e27.split(`.`), i2 = this.constructor.colorProperties.includes(r2[r2.length - 1]), {
      abort: a2,
      startValue: o2,
      onChange: s2,
      onComplete: c2
    } = n2, l2 = __spreadProps(__spreadValues({}, n2), {
      target: this,
      startValue: o2 == null ? r2.reduce((e28, t3) => e28[t3], this) : o2,
      endValue: t2,
      abort: a2 == null ? void 0 : a2.bind(this),
      onChange: (e28, t3, n3) => {
        r2.reduce((t4, n4, i3) => (i3 === r2.length - 1 && (t4[n4] = e28), t4[n4]), this), s2 && s2(e28, t3, n3);
      },
      onComplete: (e28, t3, n3) => {
        this.setCoords(), c2 && c2(e28, t3, n3);
      }
    });
    return i2 ? Nr(l2) : Mr(l2);
  }
  isDescendantOf(e27) {
    let {
      parent: t2,
      group: n2
    } = this;
    return t2 === e27 || n2 === e27 || !!t2 && t2.isDescendantOf(e27) || !!n2 && n2 !== t2 && n2.isDescendantOf(e27);
  }
  getAncestors() {
    let e27 = [], t2 = this;
    do
      t2 = t2.parent, t2 && e27.push(t2);
    while (t2);
    return e27;
  }
  findCommonAncestors(e27) {
    if (this === e27) return {
      fork: [],
      otherFork: [],
      common: [this, ...this.getAncestors()]
    };
    let t2 = this.getAncestors(), n2 = e27.getAncestors();
    if (t2.length === 0 && n2.length > 0 && this === n2[n2.length - 1]) return {
      fork: [],
      otherFork: [e27, ...n2.slice(0, n2.length - 1)],
      common: [this]
    };
    for (let r2, i2 = 0; i2 < t2.length; i2++) {
      if (r2 = t2[i2], r2 === e27) return {
        fork: [this, ...t2.slice(0, i2)],
        otherFork: [],
        common: t2.slice(i2)
      };
      for (let a2 = 0; a2 < n2.length; a2++) {
        if (this === n2[a2]) return {
          fork: [],
          otherFork: [e27, ...n2.slice(0, a2)],
          common: [this, ...t2]
        };
        if (r2 === n2[a2]) return {
          fork: [this, ...t2.slice(0, i2)],
          otherFork: [e27, ...n2.slice(0, a2)],
          common: t2.slice(i2)
        };
      }
    }
    return {
      fork: [this, ...t2],
      otherFork: [e27, ...n2],
      common: []
    };
  }
  hasCommonAncestors(e27) {
    let t2 = this.findCommonAncestors(e27);
    return t2 && !!t2.common.length;
  }
  isInFrontOf(e27) {
    if (this === e27) return;
    let t2 = this.findCommonAncestors(e27);
    if (t2.fork.includes(e27)) return true;
    if (t2.otherFork.includes(this)) return false;
    let n2 = t2.common[0] || this.canvas;
    if (!n2) return;
    let r2 = t2.fork.pop(), i2 = t2.otherFork.pop(), a2 = n2._objects.indexOf(r2), o2 = n2._objects.indexOf(i2);
    return a2 > -1 && a2 > o2;
  }
  toObject(t2 = []) {
    let n2 = t2.concat(e7.customProperties, this.constructor.customProperties || []), r2, i2 = o.NUM_FRACTION_DIGITS, {
      clipPath: a2,
      fill: s2,
      stroke: c2,
      shadow: l2,
      strokeDashArray: u2,
      left: d2,
      top: f2,
      originX: p2,
      originY: m,
      width: h2,
      height: g2,
      strokeWidth: _2,
      strokeLineCap: v2,
      strokeDashOffset: y3,
      strokeLineJoin: x3,
      strokeUniform: S3,
      strokeMiterLimit: C3,
      scaleX: w3,
      scaleY: ee2,
      angle: T3,
      flipX: E3,
      flipY: D3,
      opacity: O3,
      visible: k3,
      backgroundColor: te3,
      fillRule: ne3,
      paintFirst: re3,
      globalCompositeOperation: ie3,
      skewX: ae3,
      skewY: oe3
    } = this;
    a2 && !a2.excludeFromExport && (r2 = a2.toObject(n2.concat(`inverted`, `absolutePositioned`)));
    let A3 = (e27) => B(e27, i2), se3 = __spreadValues(__spreadProps(__spreadValues({}, et(this, n2)), {
      type: this.constructor.type,
      version: b,
      originX: p2,
      originY: m,
      left: A3(d2),
      top: A3(f2),
      width: A3(h2),
      height: A3(g2),
      fill: rt(s2) ? s2.toObject() : s2,
      stroke: rt(c2) ? c2.toObject() : c2,
      strokeWidth: A3(_2),
      strokeDashArray: u2 && u2.concat(),
      strokeLineCap: v2,
      strokeDashOffset: y3,
      strokeLineJoin: x3,
      strokeUniform: S3,
      strokeMiterLimit: A3(C3),
      scaleX: A3(w3),
      scaleY: A3(ee2),
      angle: A3(T3),
      flipX: E3,
      flipY: D3,
      opacity: A3(O3),
      shadow: l2 && l2.toObject(),
      visible: k3,
      backgroundColor: te3,
      fillRule: ne3,
      paintFirst: re3,
      globalCompositeOperation: ie3,
      skewX: A3(ae3),
      skewY: A3(oe3)
    }), r2 ? {
      clipPath: r2
    } : null);
    return this.includeDefaultValues ? se3 : this._removeDefaultValues(se3);
  }
  toDatalessObject(e27) {
    return this.toObject(e27);
  }
  _removeDefaultValues(e27) {
    let t2 = this.constructor.getDefaults(), n2 = Object.keys(t2).length > 0 ? t2 : Object.getPrototypeOf(this);
    return tt(e27, (e28, t3) => {
      if (t3 === `left` || t3 === `top` || t3 === `type`) return true;
      let r2 = n2[t3];
      return e28 !== r2 && !(Array.isArray(e28) && Array.isArray(r2) && e28.length === 0 && r2.length === 0);
    });
  }
  toString() {
    return `#<${this.constructor.type}>`;
  }
  static _fromObject(_a2, _c2 = {}) {
    var _b = _a2, {
      type: e27
    } = _b, t2 = __objRest(_b, [
      "type"
    ]);
    var _d = _c2, {
      extraParam: n2
    } = _d, r2 = __objRest(_d, [
      "extraParam"
    ]);
    return $e(t2, r2).then((e28) => n2 ? (delete e28[n2], new this(t2[n2], e28)) : new this(e28));
  }
  static fromObject(e27, t2) {
    return this._fromObject(e27, t2);
  }
};
i(Ir, `stateProperties`, Hn), i(Ir, `cacheProperties`, Un), i(Ir, `ownDefaults`, Wn), i(Ir, `type`, `FabricObject`), i(Ir, `colorProperties`, [j, he, `backgroundColor`]), i(Ir, `customProperties`, []), M.setClass(Ir), M.setClass(Ir, `object`);
var Lr = (e27, t2) => {
  var n2;
  let {
    transform: {
      target: r2
    }
  } = t2;
  (n2 = r2.canvas) == null || n2.fire(`object:${e27}`, __spreadProps(__spreadValues({}, t2), {
    target: r2
  })), r2.fire(e27, t2);
};
var Rr = (e27, t2, n2) => (r2, i2, a2, o2) => {
  let s2 = t2(r2, i2, a2, o2);
  return s2 && Lr(e27, __spreadValues(__spreadValues({}, Qt(r2, i2, a2, o2)), n2)), s2;
};
function zr(e27) {
  return (t2, n2, r2, i2) => {
    let {
      target: a2,
      originX: o2,
      originY: s2
    } = n2, c2 = a2.getPositionByOrigin(o2, s2), l2 = e27(t2, n2, r2, i2);
    return a2.setPositionByOrigin(c2, n2.originX, n2.originY), l2;
  };
}
var Br = (e27, t2, n2, r2) => (i2, a2, o2, s2) => {
  let c2 = en(a2, a2.originX, a2.originY, o2, s2)[n2], l2 = W(a2[t2]);
  if (l2 === 0 || l2 > 0 && c2 < 0 || l2 < 0 && c2 > 0) {
    let {
      target: t3
    } = a2, n3 = t3.strokeWidth / (t3.strokeUniform ? t3[r2] : 1), i3 = Yt(a2) ? 2 : 1, o3 = t3[e27], s3 = Math.abs(c2 * i3 / t3[r2]) - n3;
    return t3.set(e27, Math.max(s3, 1)), o3 !== t3[e27];
  }
  return false;
};
var Vr = Br(`width`, `originX`, `x`, `scaleX`);
var Hr = Br(`height`, `originY`, `y`, `scaleY`);
var Ur = Rr(se, zr(Vr));
var Wr = Rr(se, zr(Hr));
function Gr(e27, t2, n2, r2, i2) {
  e27.save();
  let {
    stroke: a2,
    xSize: o2,
    ySize: s2,
    opName: c2
  } = this.commonRenderProps(e27, t2, n2, i2, r2), l2 = o2;
  o2 > s2 ? e27.scale(1, s2 / o2) : s2 > o2 && (l2 = s2, e27.scale(o2 / s2, 1)), e27.beginPath(), e27.arc(0, 0, l2 / 2, 0, w, false), e27[c2](), a2 && e27.stroke(), e27.restore();
}
function Kr(e27, t2, n2, r2, i2) {
  e27.save();
  let {
    stroke: a2,
    xSize: o2,
    ySize: s2,
    opName: c2
  } = this.commonRenderProps(e27, t2, n2, i2, r2), l2 = o2 / 2, u2 = s2 / 2;
  e27[`${c2}Rect`](-l2, -u2, o2, s2), a2 && e27.strokeRect(-l2, -u2, o2, s2), e27.restore();
}
var q = class {
  constructor(e27) {
    i(this, `visible`, true), i(this, `actionName`, ue), i(this, `angle`, 0), i(this, `x`, 0), i(this, `y`, 0), i(this, `offsetX`, 0), i(this, `offsetY`, 0), i(this, `sizeX`, 0), i(this, `sizeY`, 0), i(this, `touchSizeX`, 0), i(this, `touchSizeY`, 0), i(this, `cursorStyle`, `crosshair`), i(this, `withConnection`, false), Object.assign(this, e27);
  }
  getTransformAnchorPoint() {
    var e27;
    return (e27 = this.transformAnchorPoint) == null ? new N(0.5 - this.x, 0.5 - this.y) : e27;
  }
  shouldActivate(e27, t2, n2, {
    tl: r2,
    tr: i2,
    br: a2,
    bl: o2
  }) {
    var s2;
    return ((s2 = t2.canvas) == null ? void 0 : s2.getActiveObject()) === t2 && t2.isControlVisible(e27) && Pr.isPointInPolygon(n2, [r2, i2, a2, o2]);
  }
  getActionHandler(e27, t2, n2) {
    return this.actionHandler;
  }
  getMouseDownHandler(e27, t2, n2) {
    return this.mouseDownHandler;
  }
  getMouseUpHandler(e27, t2, n2) {
    return this.mouseUpHandler;
  }
  cursorStyleHandler(e27, t2, n2, r2) {
    return t2.cursorStyle;
  }
  getActionName(e27, t2, n2) {
    return t2.actionName;
  }
  getVisibility(e27, t2) {
    var n2, r2;
    return (n2 = (r2 = e27._controlsVisibility) == null ? void 0 : r2[t2]) == null ? this.visible : n2;
  }
  setVisibility(e27, t2, n2) {
    this.visible = e27;
  }
  positionHandler(e27, t2, n2, r2) {
    return new N(this.x * e27.x + this.offsetX, this.y * e27.y + this.offsetY).transform(t2);
  }
  calcCornerCoords(e27, t2, n2, r2, i2, a2) {
    let o2 = Re([Ue(n2, r2), We({
      angle: e27
    }), Ge((i2 ? this.touchSizeX : this.sizeX) || t2, (i2 ? this.touchSizeY : this.sizeY) || t2)]);
    return {
      tl: new N(-0.5, -0.5).transform(o2),
      tr: new N(0.5, -0.5).transform(o2),
      br: new N(0.5, 0.5).transform(o2),
      bl: new N(-0.5, 0.5).transform(o2)
    };
  }
  commonRenderProps(e27, t2, n2, r2, i2 = {}) {
    let {
      cornerSize: a2,
      cornerColor: o2,
      transparentCorners: s2,
      cornerStrokeColor: c2
    } = i2, l2 = a2 || r2.cornerSize, u2 = this.sizeX || l2, d2 = this.sizeY || l2, f2 = s2 === void 0 ? r2.transparentCorners : s2, p2 = f2 ? he : j, m = c2 || r2.cornerStrokeColor, h2 = !f2 && !!m;
    return e27.fillStyle = o2 || r2.cornerColor || ``, e27.strokeStyle = m || ``, e27.translate(t2, n2), e27.rotate(I(r2.getTotalAngle())), {
      stroke: h2,
      xSize: u2,
      ySize: d2,
      transparentCorners: f2,
      opName: p2
    };
  }
  render(e27, t2, n2, r2, i2) {
    ((r2 = r2 || {}).cornerStyle || i2.cornerStyle) === `circle` ? Gr.call(this, e27, t2, n2, r2, i2) : Kr.call(this, e27, t2, n2, r2, i2);
  }
};
var qr = (e27, t2, n2) => n2.lockRotation ? Jt : t2.cursorStyle;
var Jr = Rr(ae, zr((e27, {
  target: t2,
  ex: n2,
  ey: r2,
  theta: i2,
  originX: a2,
  originY: o2
}, s2, c2) => {
  let l2 = t2.getPositionByOrigin(a2, o2);
  if (Zt(t2, `lockRotation`)) return false;
  let u2 = Math.atan2(r2 - l2.y, n2 - l2.x), d2 = Ie(Math.atan2(c2 - l2.y, s2 - l2.x) - u2 + i2);
  if (t2.snapAngle && t2.snapAngle > 0) {
    let e28 = t2.snapAngle, n3 = t2.snapThreshold || e28, r3 = Math.ceil(d2 / e28) * e28, i3 = Math.floor(d2 / e28) * e28;
    Math.abs(d2 - i3) < n3 ? d2 = i3 : Math.abs(d2 - r3) < n3 && (d2 = r3);
  }
  d2 < 0 && (d2 = 360 + d2), d2 %= 360;
  let f2 = t2.angle !== d2;
  return t2.angle = d2, f2;
}));
function Yr(e27, t2) {
  let n2 = t2.canvas, r2 = e27[n2.uniScaleKey];
  return n2.uniformScaling && !r2 || !n2.uniformScaling && r2;
}
function Xr(e27, t2, n2) {
  let r2 = Zt(e27, `lockScalingX`), i2 = Zt(e27, `lockScalingY`);
  if (r2 && i2 || !t2 && (r2 || i2) && n2 || r2 && t2 === `x` || i2 && t2 === `y`) return true;
  let {
    width: a2,
    height: o2,
    strokeWidth: s2
  } = e27;
  return a2 === 0 && s2 === 0 && t2 !== `y` || o2 === 0 && s2 === 0 && t2 !== `x`;
}
var Zr = [`e`, `se`, `s`, `sw`, `w`, `nw`, `n`, `ne`, `e`];
var Qr = (e27, t2, n2, r2) => {
  let i2 = Yr(e27, n2);
  return Xr(n2, t2.x !== 0 && t2.y === 0 ? `x` : t2.x === 0 && t2.y !== 0 ? `y` : ``, i2) ? Jt : `${Zr[$t(n2, 0, r2)]}-resize`;
};
function $r(e27, t2, n2, r2, i2 = {}) {
  let a2 = t2.target, o2 = i2.by, s2 = Yr(e27, a2), c2, l2, u2, d2, f2, p2;
  if (Xr(a2, o2, s2)) return false;
  if (t2.gestureScale) l2 = t2.scaleX * t2.gestureScale, u2 = t2.scaleY * t2.gestureScale;
  else {
    if (c2 = en(t2, t2.originX, t2.originY, n2, r2), f2 = o2 === `y` ? 1 : Math.sign(c2.x || t2.signX || 1), p2 = o2 === `x` ? 1 : Math.sign(c2.y || t2.signY || 1), t2.signX || (t2.signX = f2), t2.signY || (t2.signY = p2), Zt(a2, `lockScalingFlip`) && (t2.signX !== f2 || t2.signY !== p2)) return false;
    if (d2 = a2._getTransformedDimensions(), s2 && !o2) {
      let e28 = Math.abs(c2.x) + Math.abs(c2.y), {
        original: n3
      } = t2, r3 = e28 / (Math.abs(d2.x * n3.scaleX / a2.scaleX) + Math.abs(d2.y * n3.scaleY / a2.scaleY));
      l2 = n3.scaleX * r3, u2 = n3.scaleY * r3;
    } else l2 = Math.abs(c2.x * a2.scaleX / d2.x), u2 = Math.abs(c2.y * a2.scaleY / d2.y);
    Yt(t2) && (l2 *= 2, u2 *= 2), t2.signX !== f2 && o2 !== `y` && (t2.originX = Xt(t2.originX), l2 *= -1, t2.signX = f2), t2.signY !== p2 && o2 !== `x` && (t2.originY = Xt(t2.originY), u2 *= -1, t2.signY = p2);
  }
  let m = a2.scaleX, h2 = a2.scaleY;
  return o2 ? (o2 === `x` && a2.set(`scaleX`, l2), o2 === `y` && a2.set(`scaleY`, u2)) : (!Zt(a2, `lockScalingX`) && a2.set(`scaleX`, l2), !Zt(a2, `lockScalingY`) && a2.set(`scaleY`, u2)), m !== a2.scaleX || h2 !== a2.scaleY;
}
var ei = Rr(ie, zr((e27, t2, n2, r2) => $r(e27, t2, n2, r2)));
var ti = Rr(ie, zr((e27, t2, n2, r2) => $r(e27, t2, n2, r2, {
  by: `x`
})));
var ni = Rr(ie, zr((e27, t2, n2, r2) => $r(e27, t2, n2, r2, {
  by: `y`
})));
var ri = {
  x: {
    counterAxis: `y`,
    scale: de,
    skew: pe,
    lockSkewing: `lockSkewingX`,
    origin: `originX`,
    flip: `flipX`
  },
  y: {
    counterAxis: `x`,
    scale: fe,
    skew: me,
    lockSkewing: `lockSkewingY`,
    origin: `originY`,
    flip: `flipY`
  }
};
var ii = [`ns`, `nesw`, `ew`, `nwse`];
var ai = (e27, t2, n2, r2) => t2.x !== 0 && Zt(n2, `lockSkewingY`) || t2.y !== 0 && Zt(n2, `lockSkewingX`) ? Jt : `${ii[$t(n2, 0, r2) % 4]}-resize`;
function oi(e27, t2, n2, r2, i2) {
  let {
    target: a2
  } = n2, {
    counterAxis: o2,
    origin: s2,
    lockSkewing: c2,
    skew: l2,
    flip: u2
  } = ri[e27];
  if (Zt(a2, c2)) return false;
  let {
    origin: d2,
    flip: f2
  } = ri[o2], p2 = W(n2[d2]) * (a2[f2] ? -1 : 1), m = -Math.sign(p2) * (a2[u2] ? -1 : 1), h2 = -(a2[l2] === 0 && en(n2, `center`, `center`, r2, i2)[e27] > 0 || a2[l2] > 0 ? 1 : -1) * m * 0.5 + 0.5;
  return Rr(A, zr((t3, n3, r3, i3) => function(e28, _a2, o3) {
    var _b = _a2, {
      target: t4,
      ex: n4,
      ey: r4,
      skewingSide: i4
    } = _b, a3 = __objRest(_b, [
      "target",
      "ex",
      "ey",
      "skewingSide"
    ]);
    let {
      skew: s3
    } = ri[e28], c3 = o3.subtract(new N(n4, r4)).divide(new N(t4.scaleX, t4.scaleY))[e28], l3 = t4[s3], u3 = a3[s3], d3 = Math.tan(I(u3)), f3 = e28 === `y` ? t4._getTransformedDimensions({
      scaleX: 1,
      scaleY: 1,
      skewX: 0
    }).x : t4._getTransformedDimensions({
      scaleX: 1,
      scaleY: 1
    }).y, p3 = 2 * c3 * i4 / Math.max(f3, 1) + d3, m2 = Ie(Math.atan(p3));
    t4.set(s3, m2);
    let h3 = l3 !== t4[s3];
    if (h3 && e28 === `y`) {
      let {
        skewX: e29,
        scaleX: n5
      } = t4, r5 = t4._getTransformedDimensions({
        skewY: l3
      }), i5 = t4._getTransformedDimensions(), a4 = e29 === 0 ? 1 : r5.x / i5.x;
      a4 !== 1 && t4.set(`scaleX`, a4 * n5);
    }
    return h3;
  }(e27, n3, new N(r3, i3))))(t2, __spreadProps(__spreadValues({}, n2), {
    [s2]: h2,
    skewingSide: m
  }), r2, i2);
}
var si = (e27, t2, n2, r2) => oi(`x`, e27, t2, n2, r2);
var ci = (e27, t2, n2, r2) => oi(`y`, e27, t2, n2, r2);
function li(e27, t2) {
  return e27[t2.canvas.altActionKey];
}
var ui = (e27, t2, n2) => {
  let r2 = li(e27, n2);
  return t2.x === 0 ? r2 ? pe : fe : t2.y === 0 ? r2 ? me : de : ``;
};
var di = (e27, t2, n2, r2) => li(e27, n2) ? ai(0, t2, n2, r2) : Qr(e27, t2, n2, r2);
var fi = (e27, t2, n2, r2) => li(e27, t2.target) ? ci(e27, t2, n2, r2) : ti(e27, t2, n2, r2);
var pi = (e27, t2, n2, r2) => li(e27, t2.target) ? si(e27, t2, n2, r2) : ni(e27, t2, n2, r2);
var mi = () => ({
  ml: new q({
    x: -0.5,
    y: 0,
    cursorStyleHandler: di,
    actionHandler: fi,
    getActionName: ui
  }),
  mr: new q({
    x: 0.5,
    y: 0,
    cursorStyleHandler: di,
    actionHandler: fi,
    getActionName: ui
  }),
  mb: new q({
    x: 0,
    y: 0.5,
    cursorStyleHandler: di,
    actionHandler: pi,
    getActionName: ui
  }),
  mt: new q({
    x: 0,
    y: -0.5,
    cursorStyleHandler: di,
    actionHandler: pi,
    getActionName: ui
  }),
  tl: new q({
    x: -0.5,
    y: -0.5,
    cursorStyleHandler: Qr,
    actionHandler: ei
  }),
  tr: new q({
    x: 0.5,
    y: -0.5,
    cursorStyleHandler: Qr,
    actionHandler: ei
  }),
  bl: new q({
    x: -0.5,
    y: 0.5,
    cursorStyleHandler: Qr,
    actionHandler: ei
  }),
  br: new q({
    x: 0.5,
    y: 0.5,
    cursorStyleHandler: Qr,
    actionHandler: ei
  }),
  mtr: new q({
    x: 0,
    y: -0.5,
    actionHandler: Jr,
    cursorStyleHandler: qr,
    offsetY: -40,
    withConnection: true,
    actionName: oe
  })
});
var hi = () => ({
  mr: new q({
    x: 0.5,
    y: 0,
    actionHandler: Ur,
    cursorStyleHandler: di,
    actionName: se
  }),
  ml: new q({
    x: -0.5,
    y: 0,
    actionHandler: Ur,
    cursorStyleHandler: di,
    actionName: se
  })
});
var gi = () => __spreadValues(__spreadValues({}, mi()), hi());
var _i = class e8 extends Ir {
  static getDefaults() {
    return __spreadValues(__spreadValues({}, super.getDefaults()), e8.ownDefaults);
  }
  constructor(t2) {
    super(), Object.assign(this, this.constructor.createControls(), e8.ownDefaults), this.setOptions(t2);
  }
  static createControls() {
    return {
      controls: mi()
    };
  }
  _updateCacheCanvas() {
    let e27 = this.canvas;
    if (this.noScaleCache && e27 && e27._currentTransform) {
      let t2 = e27._currentTransform, n2 = t2.target, r2 = t2.action;
      if (this === n2 && r2 && r2.startsWith(`scale`)) return false;
    }
    return super._updateCacheCanvas();
  }
  getActiveControl() {
    let e27 = this.__corner;
    return e27 ? {
      key: e27,
      control: this.controls[e27],
      coord: this.oCoords[e27]
    } : void 0;
  }
  findControl(e27, t2 = false) {
    if (!this.hasControls || !this.canvas) return;
    this.__corner = void 0;
    let n2 = Object.entries(this.oCoords);
    for (let r2 = n2.length - 1; r2 >= 0; r2--) {
      let [i2, a2] = n2[r2], o2 = this.controls[i2];
      if (o2.shouldActivate(i2, this, e27, t2 ? a2.touchCorner : a2.corner)) return this.__corner = i2, {
        key: i2,
        control: o2,
        coord: this.oCoords[i2]
      };
    }
  }
  calcOCoords() {
    let e27 = this.getViewportTransform(), t2 = Be(e27), n2 = Ve(e27), r2 = this.getCenterPoint(), i2 = z(z(e27, z(Ue(r2.x, r2.y), We({
      angle: this.getTotalAngle() - (this.group && this.flipX ? 180 : 0)
    }))), [1 / t2, 0, 0, 1 / n2, 0, 0]), a2 = this.group ? He(this.calcTransformMatrix()) : void 0;
    a2 && (a2.scaleX = Math.abs(a2.scaleX), a2.scaleY = Math.abs(a2.scaleY));
    let o2 = this._calculateCurrentDimensions(a2), s2 = {};
    return this.forEachControl((e28, t3) => {
      let n3 = e28.positionHandler(o2, i2, this, e28);
      s2[t3] = Object.assign(n3, this._calcCornerCoords(e28, n3));
    }), s2;
  }
  _calcCornerCoords(e27, t2) {
    let n2 = this.getTotalAngle();
    return {
      corner: e27.calcCornerCoords(n2, this.cornerSize, t2.x, t2.y, false, this),
      touchCorner: e27.calcCornerCoords(n2, this.touchCornerSize, t2.x, t2.y, true, this)
    };
  }
  setCoords() {
    super.setCoords(), this.canvas && (this.oCoords = this.calcOCoords());
  }
  forEachControl(e27) {
    for (let t2 in this.controls) e27(this.controls[t2], t2, this);
  }
  drawSelectionBackground(e27) {
    if (!this.selectionBackgroundColor || this.canvas && this.canvas._activeObject !== this) return;
    e27.save();
    let t2 = this.getRelativeCenterPoint(), n2 = this._calculateCurrentDimensions(), r2 = this.getViewportTransform();
    e27.translate(t2.x, t2.y), e27.scale(1 / r2[0], 1 / r2[3]), e27.rotate(I(this.angle)), e27.fillStyle = this.selectionBackgroundColor, e27.fillRect(-n2.x / 2, -n2.y / 2, n2.x, n2.y), e27.restore();
  }
  strokeBorders(e27, t2) {
    e27.strokeRect(-t2.x / 2, -t2.y / 2, t2.x, t2.y);
  }
  _drawBorders(e27, t2, n2 = {}) {
    let r2 = __spreadValues({
      hasControls: this.hasControls,
      borderColor: this.borderColor,
      borderDashArray: this.borderDashArray
    }, n2);
    e27.save(), e27.strokeStyle = r2.borderColor, this._setLineDash(e27, r2.borderDashArray), this.strokeBorders(e27, t2), r2.hasControls && this.drawControlsConnectingLines(e27, t2), e27.restore();
  }
  _renderControls(e27, t2 = {}) {
    let {
      hasBorders: n2,
      hasControls: r2
    } = this, i2 = __spreadValues({
      hasBorders: n2,
      hasControls: r2
    }, t2), a2 = this.getViewportTransform(), o2 = i2.hasBorders, s2 = i2.hasControls, c2 = He(z(a2, this.calcTransformMatrix()));
    e27.save(), e27.translate(c2.translateX, c2.translateY), e27.lineWidth = this.borderScaleFactor, this.group === this.parent && (e27.globalAlpha = this.isMoving ? this.borderOpacityWhenMoving : 1), this.flipX && (c2.angle -= 180);
    let l2 = ze(a2);
    e27.rotate(this.group ? I(c2.angle) : I(this.angle) + l2), o2 && this.drawBorders(e27, c2, t2), s2 && this.drawControls(e27, t2), e27.restore();
  }
  drawBorders(e27, t2, n2) {
    let r2;
    if (n2 && n2.forActiveSelection || this.group) {
      let e28 = At(this.width, this.height, Ye(t2)), n3 = this.isStrokeAccountedForInDimensions() ? we : (this.strokeUniform ? new N().scalarAdd(this.canvas ? this.canvas.getZoom() : 1) : new N(t2.scaleX, t2.scaleY)).scalarMultiply(this.strokeWidth);
      r2 = e28.add(n3).scalarAdd(this.borderScaleFactor).scalarAdd(2 * this.padding);
    } else r2 = this._calculateCurrentDimensions().scalarAdd(this.borderScaleFactor);
    this._drawBorders(e27, r2, n2);
  }
  drawControlsConnectingLines(e27, t2) {
    let n2 = false;
    e27.beginPath(), this.forEachControl((r2, i2) => {
      r2.withConnection && r2.getVisibility(this, i2) && (n2 = true, e27.moveTo(r2.x * t2.x, r2.y * t2.y), e27.lineTo(r2.x * t2.x + r2.offsetX, r2.y * t2.y + r2.offsetY));
    }), n2 && e27.stroke();
  }
  drawControls(e27, t2 = {}) {
    e27.save();
    let n2 = this.getCanvasRetinaScaling(), {
      cornerStrokeColor: r2,
      cornerDashArray: i2,
      cornerColor: a2
    } = this, o2 = __spreadValues({
      cornerStrokeColor: r2,
      cornerDashArray: i2,
      cornerColor: a2
    }, t2);
    e27.setTransform(n2, 0, 0, n2, 0, 0), e27.strokeStyle = e27.fillStyle = o2.cornerColor, this.transparentCorners || (e27.strokeStyle = o2.cornerStrokeColor), this._setLineDash(e27, o2.cornerDashArray), this.forEachControl((t3, n3) => {
      if (t3.getVisibility(this, n3)) {
        let r3 = this.oCoords[n3];
        t3.render(e27, r3.x, r3.y, o2, this);
      }
    }), e27.restore();
  }
  isControlVisible(e27) {
    return this.controls[e27] && this.controls[e27].getVisibility(this, e27);
  }
  setControlVisible(e27, t2) {
    this._controlsVisibility || (this._controlsVisibility = {}), this._controlsVisibility[e27] = t2;
  }
  setControlsVisibility(e27 = {}) {
    Object.entries(e27).forEach(([e28, t2]) => this.setControlVisible(e28, t2));
  }
  clearContextTop(e27) {
    if (!this.canvas) return;
    let t2 = this.canvas.contextTop;
    if (!t2) return;
    let n2 = this.canvas.viewportTransform;
    t2.save(), t2.transform(n2[0], n2[1], n2[2], n2[3], n2[4], n2[5]), this.transform(t2);
    let r2 = this.width + 4, i2 = this.height + 4;
    return t2.clearRect(-r2 / 2, -i2 / 2, r2, i2), e27 || t2.restore(), t2;
  }
  onDeselect(e27) {
    return false;
  }
  onSelect(e27) {
    return false;
  }
  shouldStartDragging(e27) {
    return false;
  }
  onDragStart(e27) {
    return false;
  }
  canDrop(e27) {
    return false;
  }
  renderDragSourceEffect(e27) {
  }
  renderDropTargetEffect(e27) {
  }
};
function vi(e27, t2) {
  return t2.forEach((t3) => {
    Object.getOwnPropertyNames(t3.prototype).forEach((n2) => {
      n2 !== `constructor` && Object.defineProperty(e27.prototype, n2, Object.getOwnPropertyDescriptor(t3.prototype, n2) || /* @__PURE__ */ Object.create(null));
    });
  }), e27;
}
i(_i, `ownDefaults`, {
  noScaleCache: true,
  lockMovementX: false,
  lockMovementY: false,
  lockRotation: false,
  lockScalingX: false,
  lockScalingY: false,
  lockSkewingX: false,
  lockSkewingY: false,
  lockScalingFlip: false,
  cornerSize: 13,
  touchCornerSize: 24,
  transparentCorners: true,
  cornerColor: `rgb(178,204,255)`,
  cornerStrokeColor: ``,
  cornerStyle: `rect`,
  cornerDashArray: null,
  hasControls: true,
  borderColor: `rgb(178,204,255)`,
  borderDashArray: null,
  borderOpacityWhenMoving: 0.4,
  borderScaleFactor: 1,
  hasBorders: true,
  selectionBackgroundColor: ``,
  selectable: true,
  evented: true,
  perPixelTargetFind: false,
  activeOn: `down`,
  hoverCursor: null,
  moveCursor: null
});
var J = class extends _i {
};
vi(J, [gn]), M.setClass(J), M.setClass(J, `object`);
var yi = (e27, t2, n2, r2) => {
  let i2 = 2 * (r2 = Math.round(r2)) + 1, {
    data: a2
  } = e27.getImageData(t2 - r2, n2 - r2, i2, i2);
  for (let e28 = 3; e28 < a2.length; e28 += 4) if (a2[e28] > 0) return false;
  return true;
};
var bi = class {
  constructor(e27) {
    this.options = e27, this.strokeProjectionMagnitude = this.options.strokeWidth / 2, this.scale = new N(this.options.scaleX, this.options.scaleY), this.strokeUniformScalar = this.options.strokeUniform ? new N(1 / this.options.scaleX, 1 / this.options.scaleY) : new N(1, 1);
  }
  createSideVector(e27, t2) {
    let n2 = zt(e27, t2);
    return this.options.strokeUniform ? n2.multiply(this.scale) : n2;
  }
  projectOrthogonally(e27, t2, n2) {
    return this.applySkew(e27.add(this.calcOrthogonalProjection(e27, t2, n2)));
  }
  isSkewed() {
    return this.options.skewX !== 0 || this.options.skewY !== 0;
  }
  applySkew(e27) {
    let t2 = new N(e27);
    return t2.y += t2.x * Math.tan(I(this.options.skewY)), t2.x += t2.y * Math.tan(I(this.options.skewX)), t2;
  }
  scaleUnitVector(e27, t2) {
    return e27.multiply(this.strokeUniformScalar).scalarMultiply(t2);
  }
};
var xi = new N();
var Si = class e9 extends bi {
  static getOrthogonalRotationFactor(e27, t2) {
    let n2 = t2 ? Vt(e27, t2) : Ht(e27);
    return Math.abs(n2) < S ? -1 : 1;
  }
  constructor(e27, t2, n2, r2) {
    super(r2), i(this, `AB`, void 0), i(this, `AC`, void 0), i(this, `alpha`, void 0), i(this, `bisector`, void 0), this.A = new N(e27), this.B = new N(t2), this.C = new N(n2), this.AB = this.createSideVector(this.A, this.B), this.AC = this.createSideVector(this.A, this.C), this.alpha = Vt(this.AB, this.AC), this.bisector = Ut(Rt(this.AB.eq(xi) ? this.AC : this.AB, this.alpha / 2));
  }
  calcOrthogonalProjection(t2, n2, r2 = this.strokeProjectionMagnitude) {
    let i2 = Wt(this.createSideVector(t2, n2)), a2 = e9.getOrthogonalRotationFactor(i2, this.bisector);
    return this.scaleUnitVector(i2, r2 * a2);
  }
  projectBevel() {
    let e27 = [];
    return (this.alpha % w === 0 ? [this.B] : [this.B, this.C]).forEach((t2) => {
      e27.push(this.projectOrthogonally(this.A, t2)), e27.push(this.projectOrthogonally(this.A, t2, -this.strokeProjectionMagnitude));
    }), e27;
  }
  projectMiter() {
    let e27 = [], t2 = Math.abs(this.alpha), n2 = 1 / Math.sin(t2 / 2), r2 = this.scaleUnitVector(this.bisector, -this.strokeProjectionMagnitude * n2), i2 = this.options.strokeUniform ? Bt(this.scaleUnitVector(this.bisector, this.options.strokeMiterLimit)) : this.options.strokeMiterLimit;
    return Bt(r2) / this.strokeProjectionMagnitude <= i2 && e27.push(this.applySkew(this.A.add(r2))), e27.push(...this.projectBevel()), e27;
  }
  projectRoundNoSkew(t2, n2) {
    let r2 = [], i2 = new N(e9.getOrthogonalRotationFactor(this.bisector), e9.getOrthogonalRotationFactor(new N(this.bisector.y, this.bisector.x)));
    return [new N(1, 0).scalarMultiply(this.strokeProjectionMagnitude).multiply(this.strokeUniformScalar).multiply(i2), new N(0, 1).scalarMultiply(this.strokeProjectionMagnitude).multiply(this.strokeUniformScalar).multiply(i2)].forEach((e27) => {
      qt(e27, t2, n2) && r2.push(this.A.add(e27));
    }), r2;
  }
  projectRoundWithSkew(e27, t2) {
    let n2 = [], {
      skewX: r2,
      skewY: i2,
      scaleX: a2,
      scaleY: o2,
      strokeUniform: s2
    } = this.options, c2 = new N(Math.tan(I(r2)), Math.tan(I(i2))), l2 = this.strokeProjectionMagnitude, u2 = s2 ? l2 / o2 / Math.sqrt(1 / o2 ** 2 + 1 / a2 ** 2 * c2.y ** 2) : l2 / Math.sqrt(1 + c2.y ** 2), d2 = new N(Math.sqrt(Math.max(l2 ** 2 - u2 ** 2, 0)), u2), f2 = s2 ? l2 / Math.sqrt(1 + c2.x ** 2 * (1 / o2) ** 2 / (1 / a2 + 1 / a2 * c2.x * c2.y) ** 2) : l2 / Math.sqrt(1 + c2.x ** 2 / (1 + c2.x * c2.y) ** 2), p2 = new N(f2, Math.sqrt(Math.max(l2 ** 2 - f2 ** 2, 0)));
    return [p2, p2.scalarMultiply(-1), d2, d2.scalarMultiply(-1)].map((e28) => this.applySkew(s2 ? e28.multiply(this.strokeUniformScalar) : e28)).forEach((r3) => {
      qt(r3, e27, t2) && n2.push(this.applySkew(this.A).add(r3));
    }), n2;
  }
  projectRound() {
    let e27 = [];
    e27.push(...this.projectBevel());
    let t2 = this.alpha % w === 0, n2 = this.applySkew(this.A), r2 = e27[t2 ? 0 : 2].subtract(n2), i2 = e27[+!!t2].subtract(n2), a2 = Gt(r2, t2 ? this.applySkew(this.AB.scalarMultiply(-1)) : this.applySkew(this.bisector.multiply(this.strokeUniformScalar).scalarMultiply(-1))) > 0, o2 = a2 ? r2 : i2, s2 = a2 ? i2 : r2;
    return this.isSkewed() ? e27.push(...this.projectRoundWithSkew(o2, s2)) : e27.push(...this.projectRoundNoSkew(o2, s2)), e27;
  }
  projectPoints() {
    switch (this.options.strokeLineJoin) {
      case `miter`:
        return this.projectMiter();
      case `round`:
        return this.projectRound();
      default:
        return this.projectBevel();
    }
  }
  project() {
    return this.projectPoints().map((e27) => ({
      originPoint: this.A,
      projectedPoint: e27,
      angle: this.alpha,
      bisector: this.bisector
    }));
  }
};
var Ci = class extends bi {
  constructor(e27, t2, n2) {
    super(n2), this.A = new N(e27), this.T = new N(t2);
  }
  calcOrthogonalProjection(e27, t2, n2 = this.strokeProjectionMagnitude) {
    let r2 = this.createSideVector(e27, t2);
    return this.scaleUnitVector(Wt(r2), n2);
  }
  projectButt() {
    return [this.projectOrthogonally(this.A, this.T, this.strokeProjectionMagnitude), this.projectOrthogonally(this.A, this.T, -this.strokeProjectionMagnitude)];
  }
  projectRound() {
    let e27 = [];
    if (!this.isSkewed() && this.A.eq(this.T)) {
      let t2 = new N(1, 1).scalarMultiply(this.strokeProjectionMagnitude).multiply(this.strokeUniformScalar);
      e27.push(this.applySkew(this.A.add(t2)), this.applySkew(this.A.subtract(t2)));
    } else e27.push(...new Si(this.A, this.T, this.T, this.options).projectRound());
    return e27;
  }
  projectSquare() {
    let e27 = [];
    if (this.A.eq(this.T)) {
      let t2 = new N(1, 1).scalarMultiply(this.strokeProjectionMagnitude).multiply(this.strokeUniformScalar);
      e27.push(this.A.add(t2), this.A.subtract(t2));
    } else {
      let t2 = this.calcOrthogonalProjection(this.A, this.T, this.strokeProjectionMagnitude), n2 = this.scaleUnitVector(Ut(this.createSideVector(this.A, this.T)), -this.strokeProjectionMagnitude), r2 = this.A.add(n2);
      e27.push(r2.add(t2), r2.subtract(t2));
    }
    return e27.map((e28) => this.applySkew(e28));
  }
  projectPoints() {
    switch (this.options.strokeLineCap) {
      case `round`:
        return this.projectRound();
      case `square`:
        return this.projectSquare();
      default:
        return this.projectButt();
    }
  }
  project() {
    return this.projectPoints().map((e27) => ({
      originPoint: this.A,
      projectedPoint: e27
    }));
  }
};
var wi = (e27, t2, n2 = false) => {
  let r2 = [];
  if (e27.length === 0) return r2;
  let i2 = e27.reduce((e28, t3) => (e28[e28.length - 1].eq(t3) || e28.push(new N(t3)), e28), [new N(e27[0])]);
  if (i2.length === 1) n2 = true;
  else if (!n2) {
    let e28 = i2[0], t3 = ((e29, t4) => {
      for (let n3 = e29.length - 1; n3 >= 0; n3--) if (t4(e29[n3], n3, e29)) return n3;
      return -1;
    })(i2, (t4) => !t4.eq(e28));
    i2.splice(t3 + 1);
  }
  return i2.forEach((e28, i3, a2) => {
    let o2, s2;
    i3 === 0 ? (s2 = a2[1], o2 = n2 ? e28 : a2[a2.length - 1]) : i3 === a2.length - 1 ? (o2 = a2[i3 - 1], s2 = n2 ? e28 : a2[0]) : (o2 = a2[i3 - 1], s2 = a2[i3 + 1]), n2 && a2.length === 1 ? r2.push(...new Ci(e28, e28, t2).project()) : !n2 || i3 !== 0 && i3 !== a2.length - 1 ? r2.push(...new Si(e28, o2, s2, t2).project()) : r2.push(...new Ci(e28, i3 === 0 ? s2 : o2, t2).project());
  }), r2;
};
var Ti = (e27) => {
  let t2 = {};
  return Object.keys(e27).forEach((n2) => {
    t2[n2] = {}, Object.keys(e27[n2]).forEach((r2) => {
      t2[n2][r2] = __spreadValues({}, e27[n2][r2]);
    });
  }), t2;
};
var Ei = (e27, t2, n2 = false) => e27.fill !== t2.fill || e27.stroke !== t2.stroke || e27.strokeWidth !== t2.strokeWidth || e27.fontSize !== t2.fontSize || e27.fontFamily !== t2.fontFamily || e27.fontWeight !== t2.fontWeight || e27.fontStyle !== t2.fontStyle || e27.textDecorationThickness !== t2.textDecorationThickness || e27.textDecorationColor !== t2.textDecorationColor || e27.textBackgroundColor !== t2.textBackgroundColor || e27.deltaY !== t2.deltaY || n2 && (e27.overline !== t2.overline || e27.underline !== t2.underline || e27.linethrough !== t2.linethrough);
var Di = (e27, t2) => {
  let n2 = t2.split(`
`), r2 = [], i2 = -1, a2 = {};
  e27 = Ti(e27);
  for (let t3 = 0; t3 < n2.length; t3++) {
    let o2 = gt(n2[t3]);
    if (e27[t3]) for (let n3 = 0; n3 < o2.length; n3++) {
      i2++;
      let o3 = e27[t3][n3];
      o3 && Object.keys(o3).length > 0 && (Ei(a2, o3, true) ? r2.push({
        start: i2,
        end: i2 + 1,
        style: o3
      }) : r2[r2.length - 1].end++), a2 = o3 || {};
    }
    else i2 += o2.length, a2 = {};
  }
  return r2;
};
var Oi = (e27, t2) => {
  if (!Array.isArray(e27)) return Ti(e27);
  let n2 = t2.split(ne), r2 = {}, i2 = -1, a2 = 0;
  for (let t3 = 0; t3 < n2.length; t3++) {
    let o2 = gt(n2[t3]);
    for (let n3 = 0; n3 < o2.length; n3++) i2++, e27[a2] && e27[a2].start <= i2 && i2 < e27[a2].end && (r2[t3] = r2[t3] || {}, r2[t3][n3] = __spreadValues({}, e27[a2].style), i2 === e27[a2].end - 1 && a2++);
  }
  return r2;
};
var ki = [`display`, `transform`, j, `fill-opacity`, `fill-rule`, `opacity`, he, `stroke-dasharray`, `stroke-linecap`, `stroke-dashoffset`, `stroke-linejoin`, `stroke-miterlimit`, `stroke-opacity`, `stroke-width`, `id`, `paint-order`, `vector-effect`, `instantiated_by_use`, `clip-path`];
function Ai(e27, t2) {
  let n2 = e27.nodeName, r2 = e27.getAttribute(`class`), i2 = e27.getAttribute(`id`), a2 = `(?![a-zA-Z\\-]+)`, o2;
  if (o2 = RegExp(`^` + n2, `i`), t2 = t2.replace(o2, ``), i2 && t2.length && (o2 = RegExp(`#` + i2 + a2, `i`), t2 = t2.replace(o2, ``)), r2 && t2.length) {
    let e28 = r2.split(` `);
    for (let n3 = e28.length; n3--; ) o2 = RegExp(`\\.` + e28[n3] + a2, `i`), t2 = t2.replace(o2, ``);
  }
  return t2.length === 0;
}
function ji(e27, t2) {
  let n2 = true, r2 = Ai(e27, t2.pop());
  return r2 && t2.length && (n2 = function(e28, t3) {
    let n3, r3 = true;
    for (; e28.parentElement && e28.parentElement.nodeType === 1 && t3.length; ) r3 && (n3 = t3.pop()), r3 = Ai(e28 = e28.parentElement, n3);
    return t3.length === 0;
  }(e27, t2)), r2 && n2 && t2.length === 0;
}
function Mi(e27, t2 = {}) {
  let n2 = {};
  for (let r2 in t2) ji(e27, r2.split(` `)) && (n2 = __spreadValues(__spreadValues({}, n2), t2[r2]));
  return n2;
}
var Ni = (e27) => {
  var t2;
  return (t2 = jn[e27]) == null ? e27 : t2;
};
var Pi = RegExp(`(${Dn})`, `gi`);
var Y = `(${Dn})`;
var Fi = String.raw`(skewX)\(${Y}\)`;
var Ii = String.raw`(skewY)\(${Y}\)`;
var Li = String.raw`(rotate)\(${Y}(?: ${Y} ${Y})?\)`;
var Ri = String.raw`(scale)\(${Y}(?: ${Y})?\)`;
var zi = String.raw`(translate)\(${Y}(?: ${Y})?\)`;
var Bi = `(?:${String.raw`(matrix)\(${Y} ${Y} ${Y} ${Y} ${Y} ${Y}\)`}|${zi}|${Li}|${Ri}|${Fi}|${Ii})`;
var Vi = `(?:${Bi}*)`;
var Hi = String.raw`^\s*(?:${Vi}?)\s*$`;
var Ui = new RegExp(Hi);
var Wi = new RegExp(Bi);
var Gi = new RegExp(Bi, `g`);
function Ki(e27) {
  let t2 = [];
  if (!(e27 = ((e28) => on(e28.replace(Pi, ` $1 `).replace(/,/gi, ` `)))(e27).replace(/\s*([()])\s*/gi, `$1`)) || e27 && !Ui.test(e27)) return [...T];
  for (let n2 of e27.matchAll(Gi)) {
    let e28 = Wi.exec(n2[0]);
    if (!e28) continue;
    let r2 = T, [, i2, ...a2] = e28.filter((e29) => !!e29), [o2, s2, c2, l2, u2, d2] = a2.map((e29) => parseFloat(e29));
    switch (i2) {
      case `translate`:
        r2 = Ue(o2, s2);
        break;
      case oe:
        r2 = We({
          angle: o2
        }, {
          x: s2,
          y: c2
        });
        break;
      case ue:
        r2 = Ge(o2, s2);
        break;
      case pe:
        r2 = qe(o2);
        break;
      case me:
        r2 = Je(o2);
        break;
      case `matrix`:
        r2 = [o2, s2, c2, l2, u2, d2];
    }
    t2.push(r2);
  }
  return Re(t2);
}
function qi(e27, t2, n2, r2) {
  let i2 = Array.isArray(t2), a2, o2 = t2;
  if (e27 !== `fill` && e27 !== `stroke` || t2 !== `none`) {
    if (e27 === `strokeUniform`) return t2 === `non-scaling-stroke`;
    if (e27 === `strokeDashArray`) o2 = t2 === `none` ? null : t2.replace(/,/g, ` `).split(/\s+/).map(parseFloat);
    else if (e27 === `transformMatrix`) o2 = n2 && n2.transformMatrix ? z(n2.transformMatrix, Ki(t2)) : Ki(t2);
    else if (e27 === `visible`) o2 = t2 !== `none` && t2 !== `hidden`, n2 && false === n2.visible && (o2 = false);
    else if (e27 === `opacity`) o2 = parseFloat(t2), n2 && n2.opacity !== void 0 && (o2 *= n2.opacity);
    else if (e27 === `textAnchor`) o2 = t2 === `start` ? D : t2 === `end` ? k : E;
    else if (e27 === `charSpacing` || e27 === `textDecorationThickness`) a2 = K(t2, r2) / r2 * 1e3;
    else if (e27 === `paintFirst`) {
      let e28 = t2.indexOf(j), n3 = t2.indexOf(he);
      o2 = j, (e28 > -1 && n3 > -1 && n3 < e28 || e28 === -1 && n3 > -1) && (o2 = he);
    } else {
      if (e27 === `href` || e27 === `xlink:href` || e27 === `font` || e27 === `id`) return t2;
      if (e27 === `imageSmoothing`) return t2 === `optimizeQuality`;
      a2 = i2 ? t2.map(K) : K(t2, r2);
    }
  } else o2 = ``;
  return !i2 && isNaN(a2) ? o2 : a2;
}
function Ji(e27, t2) {
  e27.replace(/;\s*$/, ``).split(`;`).forEach((e28) => {
    if (!e28) return;
    let [n2, r2] = e28.split(`:`);
    t2[n2.trim().toLowerCase()] = r2.trim();
  });
}
function Yi(e27) {
  let t2 = {}, n2 = e27.getAttribute(`style`);
  return n2 && (typeof n2 == `string` ? Ji(n2, t2) : function(e28, t3) {
    Object.entries(e28).forEach(([e29, n3]) => {
      n3 !== void 0 && (t3[e29.toLowerCase()] = n3);
    });
  }(n2, t2)), t2;
}
var Xi = {
  stroke: `strokeOpacity`,
  fill: `fillOpacity`
};
function Zi(e27, t2, n2) {
  if (!e27) return {};
  let r2, i2 = {}, a2 = 16;
  e27.parentNode && In.test(e27.parentNode.nodeName) && (i2 = Zi(e27.parentElement, t2, n2), i2.fontSize && (r2 = a2 = K(i2.fontSize)));
  let o2 = __spreadValues(__spreadValues(__spreadValues({}, t2.reduce((t3, n3) => {
    let r3 = e27.getAttribute(n3);
    return r3 && (t3[n3] = r3), t3;
  }, {})), Mi(e27, n2)), Yi(e27));
  o2[`clip-path`] && e27.setAttribute(Nn, o2[Nn]), o2[`font-size`] && (r2 = K(o2[Mn], a2), o2[Mn] = `${r2}`);
  let s2 = {};
  for (let e28 in o2) {
    let t3 = Ni(e28);
    s2[t3] = qi(t3, o2[e28], i2, r2);
  }
  s2 && s2.font && function(e28, t3) {
    let n3 = e28.match(An);
    if (!n3) return;
    let r3 = n3[1], i3 = n3[3], a3 = n3[4], o3 = n3[5], s3 = n3[6];
    r3 && (t3.fontStyle = r3), i3 && (t3.fontWeight = isNaN(parseFloat(i3)) ? i3 : parseFloat(i3)), a3 && (t3.fontSize = K(a3)), s3 && (t3.fontFamily = s3), o3 && (t3.lineHeight = o3 === `normal` ? 1 : o3);
  }(s2.font, s2);
  let c2 = __spreadValues(__spreadValues({}, i2), s2);
  return In.test(e27.nodeName) ? c2 : function(e28) {
    let t3 = J.getDefaults();
    return Object.entries(Xi).forEach(([n3, r3]) => {
      if (e28[r3] === void 0 || e28[n3] === ``) return;
      if (e28[n3] === void 0) {
        if (!t3[n3]) return;
        e28[n3] = t3[n3];
      }
      if (e28[n3].indexOf(`url(`) === 0) return;
      let i3 = new G(e28[n3]);
      e28[n3] = i3.setAlpha(B(i3.getAlpha() * e28[r3], 2)).toRgba();
    }), e28;
  }(c2);
}
var Qi = [`rx`, `ry`];
var $i = class e10 extends J {
  static getDefaults() {
    return __spreadValues(__spreadValues({}, super.getDefaults()), e10.ownDefaults);
  }
  constructor(t2) {
    super(), Object.assign(this, e10.ownDefaults), this.setOptions(t2), this._initRxRy();
  }
  _initRxRy() {
    let {
      rx: e27,
      ry: t2
    } = this;
    e27 && !t2 ? this.ry = e27 : t2 && !e27 && (this.rx = t2);
  }
  _render(e27) {
    let {
      width: t2,
      height: n2
    } = this, r2 = -t2 / 2, i2 = -n2 / 2, a2 = this.rx ? Math.min(this.rx, t2 / 2) : 0, o2 = this.ry ? Math.min(this.ry, n2 / 2) : 0, s2 = a2 !== 0 || o2 !== 0;
    e27.beginPath(), e27.moveTo(r2 + a2, i2), e27.lineTo(r2 + t2 - a2, i2), s2 && e27.bezierCurveTo(r2 + t2 - 0.4477152502 * a2, i2, r2 + t2, i2 + 0.4477152502 * o2, r2 + t2, i2 + o2), e27.lineTo(r2 + t2, i2 + n2 - o2), s2 && e27.bezierCurveTo(r2 + t2, i2 + n2 - 0.4477152502 * o2, r2 + t2 - 0.4477152502 * a2, i2 + n2, r2 + t2 - a2, i2 + n2), e27.lineTo(r2 + a2, i2 + n2), s2 && e27.bezierCurveTo(r2 + 0.4477152502 * a2, i2 + n2, r2, i2 + n2 - 0.4477152502 * o2, r2, i2 + n2 - o2), e27.lineTo(r2, i2 + o2), s2 && e27.bezierCurveTo(r2, i2 + 0.4477152502 * o2, r2 + 0.4477152502 * a2, i2, r2 + a2, i2), e27.closePath(), this._renderPaintInOrder(e27);
  }
  toObject(e27 = []) {
    return super.toObject([...Qi, ...e27]);
  }
  _toSVG() {
    let {
      width: e27,
      height: t2,
      rx: n2,
      ry: r2
    } = this;
    return [`<rect `, `COMMON_PARTS`, `x="${-e27 / 2}" y="${-t2 / 2}" rx="${U(n2)}" ry="${U(r2)}" width="${U(e27)}" height="${U(t2)}" />
`];
  }
  static fromElement(e27, t2, n2) {
    return __async(this, null, function* () {
      let _a2 = Zi(e27, this.ATTRIBUTE_NAMES, n2), {
        left: r2 = 0,
        top: i2 = 0,
        width: a2 = 0,
        height: o2 = 0,
        visible: s2 = true
      } = _a2, c2 = __objRest(_a2, [
        "left",
        "top",
        "width",
        "height",
        "visible"
      ]);
      return new this(__spreadProps(__spreadValues(__spreadValues({}, t2), c2), {
        left: r2,
        top: i2,
        width: a2,
        height: o2,
        visible: !!(s2 && a2 && o2)
      }));
    });
  }
};
i($i, `type`, `Rect`), i($i, `cacheProperties`, [...Un, ...Qi]), i($i, `ownDefaults`, {
  rx: 0,
  ry: 0
}), i($i, `ATTRIBUTE_NAMES`, [...ki, `x`, `y`, `rx`, `ry`, `width`, `height`]), M.setClass($i), M.setSVGClass($i);
var ea = `initialization`;
var ta = `added`;
var na = (e27, t2) => {
  let {
    strokeUniform: n2,
    strokeWidth: r2,
    width: i2,
    height: a2,
    group: o2
  } = t2, s2 = o2 && o2 !== e27 ? jt(o2.calcTransformMatrix(), e27.calcTransformMatrix()) : null, c2 = s2 ? t2.getRelativeCenterPoint().transform(s2) : t2.getRelativeCenterPoint(), l2 = !t2.isStrokeAccountedForInDimensions(), u2 = n2 && l2 ? Nt(new N(r2, r2), void 0, e27.calcTransformMatrix()) : we, d2 = !n2 && l2 ? r2 : 0, f2 = At(i2 + d2, a2 + d2, Re([s2, t2.calcOwnMatrix()], true)).add(u2).scalarDivide(2);
  return [c2.subtract(f2), c2.add(f2)];
};
var ra = class {
  calcLayoutResult(e27, t2) {
    if (this.shouldPerformLayout(e27)) return this.calcBoundingBox(t2, e27);
  }
  shouldPerformLayout({
    type: e27,
    prevStrategy: t2,
    strategy: n2
  }) {
    return e27 === `initialization` || e27 === `imperative` || !!t2 && n2 !== t2;
  }
  shouldLayoutClipPath({
    type: e27,
    target: {
      clipPath: t2
    }
  }) {
    return e27 !== `initialization` && t2 && !t2.absolutePositioned;
  }
  getInitialSize(e27, t2) {
    return t2.size;
  }
  calcBoundingBox(e27, t2) {
    let {
      type: n2,
      target: r2
    } = t2;
    if (n2 === `imperative` && t2.overrides) return t2.overrides;
    if (e27.length === 0) return;
    let {
      left: i2,
      top: a2,
      width: o2,
      height: s2
    } = wt(e27.map((e28) => na(r2, e28)).reduce((e28, t3) => e28.concat(t3), [])), c2 = new N(o2, s2), l2 = new N(i2, a2).add(c2.scalarDivide(2));
    if (n2 === `initialization`) {
      let e28 = this.getInitialSize(t2, {
        size: c2,
        center: l2
      });
      return {
        center: l2,
        relativeCorrection: new N(0, 0),
        size: e28
      };
    }
    return {
      center: l2.transform(r2.calcOwnMatrix()),
      size: c2
    };
  }
};
i(ra, `type`, `strategy`);
var ia = class extends ra {
  shouldPerformLayout(e27) {
    return true;
  }
};
i(ia, `type`, `fit-content`), M.setClass(ia);
var aa = `layoutManager`;
var oa = class {
  constructor(e27 = new ia()) {
    i(this, `strategy`, void 0), this.strategy = e27, this._subscriptions = /* @__PURE__ */ new Map();
  }
  performLayout(e27) {
    let t2 = __spreadProps(__spreadValues({
      bubbles: true,
      strategy: this.strategy
    }, e27), {
      prevStrategy: this._prevLayoutStrategy,
      stopPropagation() {
        this.bubbles = false;
      }
    });
    this.onBeforeLayout(t2);
    let n2 = this.getLayoutResult(t2);
    n2 && this.commitLayout(t2, n2), this.onAfterLayout(t2, n2), this._prevLayoutStrategy = t2.strategy;
  }
  attachHandlers(e27, t2) {
    let {
      target: n2
    } = t2;
    return [ge, re, se, ae, ie, A, le, ce, `modifyPath`].map((t3) => e27.on(t3, (e28) => this.performLayout(t3 === `modified` ? {
      type: `object_modified`,
      trigger: t3,
      e: e28,
      target: n2
    } : {
      type: `object_modifying`,
      trigger: t3,
      e: e28,
      target: n2
    })));
  }
  subscribe(e27, t2) {
    this.unsubscribe(e27, t2);
    let n2 = this.attachHandlers(e27, t2);
    this._subscriptions.set(e27, n2);
  }
  unsubscribe(e27, t2) {
    (this._subscriptions.get(e27) || []).forEach((e28) => e28()), this._subscriptions.delete(e27);
  }
  unsubscribeTargets(e27) {
    e27.targets.forEach((t2) => this.unsubscribe(t2, e27));
  }
  subscribeTargets(e27) {
    e27.targets.forEach((t2) => this.subscribe(t2, e27));
  }
  onBeforeLayout(e27) {
    let {
      target: t2,
      type: n2
    } = e27, {
      canvas: r2
    } = t2;
    if (n2 === `initialization` || n2 === `added` ? this.subscribeTargets(e27) : n2 === `removed` && this.unsubscribeTargets(e27), t2.fire(`layout:before`, {
      context: e27
    }), r2 && r2.fire(`object:layout:before`, {
      target: t2,
      context: e27
    }), n2 === `imperative` && e27.deep) {
      let _a2 = e27, {
        strategy: n3
      } = _a2, r3 = __objRest(_a2, [
        "strategy"
      ]);
      t2.forEachObject((e28) => e28.layoutManager && e28.layoutManager.performLayout(__spreadProps(__spreadValues({}, r3), {
        bubbles: false,
        target: e28
      })));
    }
  }
  getLayoutResult(e27) {
    let {
      target: t2,
      strategy: n2,
      type: r2
    } = e27, i2 = n2.calcLayoutResult(e27, t2.getObjects());
    if (!i2) return;
    let a2 = r2 === `initialization` ? new N() : t2.getRelativeCenterPoint(), {
      center: o2,
      correction: s2 = new N(),
      relativeCorrection: c2 = new N()
    } = i2;
    return {
      result: i2,
      prevCenter: a2,
      nextCenter: o2,
      offset: a2.subtract(o2).add(s2).transform(r2 === `initialization` ? T : R(t2.calcOwnMatrix()), true).add(c2)
    };
  }
  commitLayout(e27, t2) {
    let {
      target: n2
    } = e27, {
      result: {
        size: r2
      },
      nextCenter: i2
    } = t2;
    var a2, o2;
    n2.set({
      width: r2.x,
      height: r2.y
    }), this.layoutObjects(e27, t2), e27.type === `initialization` ? n2.set({
      left: (a2 = e27.x) == null ? i2.x + r2.x * W(n2.originX) : a2,
      top: (o2 = e27.y) == null ? i2.y + r2.y * W(n2.originY) : o2
    }) : (n2.setPositionByOrigin(i2, E, E), n2.setCoords(), n2.set(`dirty`, true));
  }
  layoutObjects(e27, t2) {
    let {
      target: n2
    } = e27;
    n2.forEachObject((r2) => {
      r2.group === n2 && this.layoutObject(e27, t2, r2);
    }), e27.strategy.shouldLayoutClipPath(e27) && this.layoutObject(e27, t2, n2.clipPath);
  }
  layoutObject(e27, {
    offset: t2
  }, n2) {
    n2.set({
      left: n2.left + t2.x,
      top: n2.top + t2.y
    });
  }
  onAfterLayout(e27, t2) {
    let _a2 = e27, {
      target: n2,
      strategy: r2,
      bubbles: i2,
      prevStrategy: a2
    } = _a2, o2 = __objRest(_a2, [
      "target",
      "strategy",
      "bubbles",
      "prevStrategy"
    ]), {
      canvas: s2
    } = n2;
    n2.fire(`layout:after`, {
      context: e27,
      result: t2
    }), s2 && s2.fire(`object:layout:after`, {
      context: e27,
      result: t2,
      target: n2
    });
    let c2 = n2.parent;
    i2 && c2 != null && c2.layoutManager && ((o2.path || (o2.path = [])).push(n2), c2.layoutManager.performLayout(__spreadProps(__spreadValues({}, o2), {
      target: c2
    }))), n2.set(`dirty`, true);
  }
  dispose() {
    let {
      _subscriptions: e27
    } = this;
    e27.forEach((e28) => e28.forEach((e29) => e29())), e27.clear();
  }
  toObject() {
    return {
      type: aa,
      strategy: this.strategy.constructor.type
    };
  }
  toJSON() {
    return this.toObject();
  }
};
M.setClass(oa, aa);
var sa = class extends oa {
  performLayout() {
  }
};
var ca = class e11 extends Ee(J) {
  static getDefaults() {
    return __spreadValues(__spreadValues({}, super.getDefaults()), e11.ownDefaults);
  }
  constructor(t2 = [], n2 = {}) {
    super(), i(this, `_activeObjects`, []), i(this, `__objectSelectionTracker`, void 0), i(this, `__objectSelectionDisposer`, void 0), Object.assign(this, e11.ownDefaults), this.setOptions(n2), this.groupInit(t2, n2);
  }
  groupInit(e27, t2) {
    var n2;
    this._objects = [...e27], this.__objectSelectionTracker = this.__objectSelectionMonitor.bind(this, true), this.__objectSelectionDisposer = this.__objectSelectionMonitor.bind(this, false), this.forEachObject((e28) => {
      this.enterGroup(e28, false);
    }), this.layoutManager = (n2 = t2.layoutManager) == null ? new oa() : n2, this.layoutManager.performLayout({
      type: ea,
      target: this,
      targets: [...e27],
      x: t2.left,
      y: t2.top
    });
  }
  canEnterGroup(e27) {
    return e27 === this || this.isDescendantOf(e27) ? (s(`error`, `Group: circular object trees are not supported, this call has no effect`), false) : this._objects.indexOf(e27) === -1 || (s(`error`, `Group: duplicate objects are not supported inside group, this call has no effect`), false);
  }
  _filterObjectsBeforeEnteringGroup(e27) {
    return e27.filter((e28, t2, n2) => this.canEnterGroup(e28) && n2.indexOf(e28) === t2);
  }
  add(...e27) {
    let t2 = this._filterObjectsBeforeEnteringGroup(e27), n2 = super.add(...t2);
    return this._onAfterObjectsChange(ta, t2), n2;
  }
  insertAt(e27, ...t2) {
    let n2 = this._filterObjectsBeforeEnteringGroup(t2), r2 = super.insertAt(e27, ...n2);
    return this._onAfterObjectsChange(ta, n2), r2;
  }
  remove(...e27) {
    let t2 = super.remove(...e27);
    return this._onAfterObjectsChange(`removed`, t2), t2;
  }
  _onObjectAdded(e27) {
    this.enterGroup(e27, true), this.fire(`object:added`, {
      target: e27
    }), e27.fire(`added`, {
      target: this
    });
  }
  _onObjectRemoved(e27, t2) {
    this.exitGroup(e27, t2), this.fire(`object:removed`, {
      target: e27
    }), e27.fire(`removed`, {
      target: this
    });
  }
  _onAfterObjectsChange(e27, t2) {
    this.layoutManager.performLayout({
      type: e27,
      targets: t2,
      target: this
    });
  }
  _onStackOrderChanged() {
    this._set(`dirty`, true);
  }
  _set(e27, t2) {
    let n2 = this[e27];
    return super._set(e27, t2), e27 === `canvas` && n2 !== t2 && (this._objects || []).forEach((n3) => {
      n3._set(e27, t2);
    }), this;
  }
  _shouldSetNestedCoords() {
    return this.subTargetCheck;
  }
  removeAll() {
    return this._activeObjects = [], this.remove(...this._objects);
  }
  __objectSelectionMonitor(e27, {
    target: t2
  }) {
    let n2 = this._activeObjects;
    if (e27) n2.push(t2), this._set(`dirty`, true);
    else if (n2.length > 0) {
      let e28 = n2.indexOf(t2);
      e28 > -1 && (n2.splice(e28, 1), this._set(`dirty`, true));
    }
  }
  _watchObject(e27, t2) {
    e27 && this._watchObject(false, t2), e27 ? (t2.on(`selected`, this.__objectSelectionTracker), t2.on(`deselected`, this.__objectSelectionDisposer)) : (t2.off(`selected`, this.__objectSelectionTracker), t2.off(`deselected`, this.__objectSelectionDisposer));
  }
  enterGroup(e27, t2) {
    e27.group && e27.group.remove(e27), e27._set(`parent`, this), this._enterGroup(e27, t2);
  }
  _enterGroup(e27, t2) {
    t2 && Dt(e27, z(R(this.calcTransformMatrix()), e27.calcTransformMatrix())), this._shouldSetNestedCoords() && e27.setCoords(), e27._set(`group`, this), e27._set(`canvas`, this.canvas), this._watchObject(true, e27);
    let n2 = this.canvas && this.canvas.getActiveObject && this.canvas.getActiveObject();
    n2 && (n2 === e27 || e27.isDescendantOf(n2)) && this._activeObjects.push(e27);
  }
  exitGroup(e27, t2) {
    this._exitGroup(e27, t2), e27._set(`parent`, void 0), e27._set(`canvas`, void 0);
  }
  _exitGroup(e27, t2) {
    e27._set(`group`, void 0), t2 || (Dt(e27, z(this.calcTransformMatrix(), e27.calcTransformMatrix())), e27.setCoords()), this._watchObject(false, e27);
    let n2 = this._activeObjects.length > 0 ? this._activeObjects.indexOf(e27) : -1;
    n2 > -1 && this._activeObjects.splice(n2, 1);
  }
  shouldCache() {
    let e27 = J.prototype.shouldCache.call(this);
    if (e27) {
      for (let e28 = 0; e28 < this._objects.length; e28++) if (this._objects[e28].willDrawShadow()) return this.ownCaching = false, false;
    }
    return e27;
  }
  willDrawShadow() {
    if (super.willDrawShadow()) return true;
    for (let e27 = 0; e27 < this._objects.length; e27++) if (this._objects[e27].willDrawShadow()) return true;
    return false;
  }
  isOnACache() {
    return this.ownCaching || !!this.parent && this.parent.isOnACache();
  }
  drawObject(e27, t2, n2) {
    this._renderBackground(e27);
    for (let t3 = 0; t3 < this._objects.length; t3++) {
      var r2;
      let n3 = this._objects[t3];
      (r2 = this.canvas) != null && r2.preserveObjectStacking && n3.group !== this ? (e27.save(), e27.transform(...R(this.calcTransformMatrix())), n3.render(e27), e27.restore()) : n3.group === this && n3.render(e27);
    }
    this._drawClipPath(e27, this.clipPath, n2);
  }
  setCoords() {
    super.setCoords(), this._shouldSetNestedCoords() && this.forEachObject((e27) => e27.setCoords());
  }
  triggerLayout(e27 = {}) {
    this.layoutManager.performLayout(__spreadValues({
      target: this,
      type: `imperative`
    }, e27));
  }
  render(e27) {
    this._transformDone = true, super.render(e27), this._transformDone = false;
  }
  __serializeObjects(e27, t2) {
    let n2 = this.includeDefaultValues;
    return this._objects.filter(function(e28) {
      return !e28.excludeFromExport;
    }).map(function(r2) {
      let i2 = r2.includeDefaultValues;
      r2.includeDefaultValues = n2;
      let a2 = r2[e27 || `toObject`](t2);
      return r2.includeDefaultValues = i2, a2;
    });
  }
  toObject(e27 = []) {
    let t2 = this.layoutManager.toObject();
    return __spreadProps(__spreadValues(__spreadValues({}, super.toObject([`subTargetCheck`, `interactive`, ...e27])), t2.strategy !== `fit-content` || this.includeDefaultValues ? {
      layoutManager: t2
    } : {}), {
      objects: this.__serializeObjects(`toObject`, e27)
    });
  }
  toString() {
    return `#<Group: (${this.complexity()})>`;
  }
  dispose() {
    this.layoutManager.unsubscribeTargets({
      targets: this.getObjects(),
      target: this
    }), this._activeObjects = [], this.forEachObject((e27) => {
      this._watchObject(false, e27), e27.dispose();
    }), super.dispose();
  }
  _createSVGBgRect(e27) {
    if (!this.backgroundColor) return ``;
    let t2 = $i.prototype._toSVG.call(this), n2 = t2.indexOf(`COMMON_PARTS`);
    t2[n2] = `for="group" `;
    let r2 = t2.join(``);
    return e27 ? e27(r2) : r2;
  }
  _toSVG(e27) {
    let t2 = [`<g `, `COMMON_PARTS`, ` >
`], n2 = this._createSVGBgRect(e27);
    n2 && t2.push(`		`, n2);
    for (let n3 = 0; n3 < this._objects.length; n3++) t2.push(`		`, this._objects[n3].toSVG(e27));
    return t2.push(`</g>
`), t2;
  }
  getSvgStyles() {
    let e27 = this.opacity !== void 0 && this.opacity !== 1 ? `opacity: ${U(this.opacity)};` : ``, t2 = this.visible ? `` : ` visibility: hidden;`;
    return [e27, this.getSvgFilter(), t2].join(``);
  }
  toClipPathSVG(e27) {
    let t2 = [], n2 = this._createSVGBgRect(e27);
    n2 && t2.push(`	`, n2);
    for (let n3 = 0; n3 < this._objects.length; n3++) t2.push(`	`, this._objects[n3].toClipPathSVG(e27));
    return this._createBaseClipPathSVGMarkup(t2, {
      reviver: e27
    });
  }
  static fromObject(_a2, i2) {
    var _b = _a2, {
      type: e27,
      objects: t2 = [],
      layoutManager: n2
    } = _b, r2 = __objRest(_b, [
      "type",
      "objects",
      "layoutManager"
    ]);
    return Promise.all([Qe(t2, i2), $e(r2, i2)]).then(([e28, t3]) => {
      let i3 = new this(e28, __spreadProps(__spreadValues(__spreadValues({}, r2), t3), {
        layoutManager: new sa()
      }));
      return i3.layoutManager = n2 ? new (M.getClass(n2.type))(new (M.getClass(n2.strategy))()) : new oa(), i3.layoutManager.subscribeTargets({
        type: ea,
        target: i3,
        targets: i3.getObjects()
      }), i3.setCoords(), i3;
    });
  }
};
i(ca, `type`, `Group`), i(ca, `ownDefaults`, {
  strokeWidth: 0,
  subTargetCheck: false,
  interactive: false
}), M.setClass(ca);
var la = (e27, t2) => e27 && e27.length === 1 ? e27[0] : new ca(e27, t2);
var ua = (e27, t2) => Math.min(t2.width / e27.width, t2.height / e27.height);
var da = (e27, t2) => Math.max(t2.width / e27.width, t2.height / e27.height);
var fa = `\\s*,?\\s*`;
var pa = `${fa}(${Dn})`;
var ma = `${pa}${pa}${pa}${fa}([01])${fa}([01])${pa}${pa}`;
var ha = {
  m: `l`,
  M: `L`
};
var ga = (e27, t2, n2, r2, i2, a2, o2, s2, c2, l2, u2) => {
  let d2 = Se(e27), f2 = Ce(e27), p2 = Se(t2), m = Ce(t2), h2 = n2 * i2 * p2 - r2 * a2 * m + o2, g2 = r2 * i2 * p2 + n2 * a2 * m + s2;
  return [`C`, l2 + c2 * (-n2 * i2 * f2 - r2 * a2 * d2), u2 + c2 * (-r2 * i2 * f2 + n2 * a2 * d2), h2 + c2 * (n2 * i2 * m + r2 * a2 * p2), g2 + c2 * (r2 * i2 * m - n2 * a2 * p2), h2, g2];
};
var _a = (e27, t2, n2, r2) => {
  let i2 = Math.atan2(t2, e27), a2 = Math.atan2(r2, n2);
  return a2 >= i2 ? a2 - i2 : 2 * Math.PI - (i2 - a2);
};
function va(e27, t2, n2, r2, i2, a2, s2, c2) {
  let l2;
  if (o.cachesBoundsOfCurve && (l2 = [...arguments].join(), y.boundsOfCurveCache[l2])) return y.boundsOfCurveCache[l2];
  let u2 = Math.sqrt, d2 = Math.abs, f2 = [], p2 = [[0, 0], [0, 0]], m = 6 * e27 - 12 * n2 + 6 * i2, h2 = -3 * e27 + 9 * n2 - 9 * i2 + 3 * s2, g2 = 3 * n2 - 3 * e27;
  for (let e28 = 0; e28 < 2; ++e28) {
    if (e28 > 0 && (m = 6 * t2 - 12 * r2 + 6 * a2, h2 = -3 * t2 + 9 * r2 - 9 * a2 + 3 * c2, g2 = 3 * r2 - 3 * t2), d2(h2) < 1e-12) {
      if (d2(m) < 1e-12) continue;
      let e29 = -g2 / m;
      0 < e29 && e29 < 1 && f2.push(e29);
      continue;
    }
    let n3 = m * m - 4 * g2 * h2;
    if (n3 < 0) continue;
    let i3 = u2(n3), o2 = (-m + i3) / (2 * h2);
    0 < o2 && o2 < 1 && f2.push(o2);
    let s3 = (-m - i3) / (2 * h2);
    0 < s3 && s3 < 1 && f2.push(s3);
  }
  let _2 = f2.length, v2 = _2, b3 = Sa(e27, t2, n2, r2, i2, a2, s2, c2);
  for (; _2--; ) {
    let {
      x: e28,
      y: t3
    } = b3(f2[_2]);
    p2[0][_2] = e28, p2[1][_2] = t3;
  }
  p2[0][v2] = e27, p2[1][v2] = t2, p2[0][v2 + 1] = s2, p2[1][v2 + 1] = c2;
  let x3 = [new N(Math.min(...p2[0]), Math.min(...p2[1])), new N(Math.max(...p2[0]), Math.max(...p2[1]))];
  return o.cachesBoundsOfCurve && (y.boundsOfCurveCache[l2] = x3), x3;
}
var ya = (e27, t2, [n2, r2, i2, a2, o2, s2, c2, l2]) => {
  let u2 = ((e28, t3, n3, r3, i3, a3, o3) => {
    if (n3 === 0 || r3 === 0) return [];
    let s3 = 0, c3 = 0, l3 = 0, u3 = Math.PI, d2 = o3 * ee, f2 = Ce(d2), p2 = Se(d2), m = 0.5 * (-p2 * e28 - f2 * t3), h2 = 0.5 * (-p2 * t3 + f2 * e28), g2 = n3 ** 2, _2 = r3 ** 2, v2 = h2 ** 2, y3 = m ** 2, b3 = g2 * _2 - g2 * v2 - _2 * y3, x3 = Math.abs(n3), S3 = Math.abs(r3);
    if (b3 < 0) {
      let e29 = Math.sqrt(1 - b3 / (g2 * _2));
      x3 *= e29, S3 *= e29;
    } else l3 = (i3 === a3 ? -1 : 1) * Math.sqrt(b3 / (g2 * v2 + _2 * y3));
    let C3 = l3 * x3 * h2 / S3, w3 = -l3 * S3 * m / x3, T3 = p2 * C3 - f2 * w3 + 0.5 * e28, E3 = f2 * C3 + p2 * w3 + 0.5 * t3, D3 = _a(1, 0, (m - C3) / x3, (h2 - w3) / S3), O3 = _a((m - C3) / x3, (h2 - w3) / S3, (-m - C3) / x3, (-h2 - w3) / S3);
    a3 === 0 && O3 > 0 ? O3 -= 2 * u3 : a3 === 1 && O3 < 0 && (O3 += 2 * u3);
    let k3 = Math.ceil(Math.abs(O3 / u3 * 2)), te3 = [], ne3 = O3 / k3, re3 = 8 / 3 * Math.sin(ne3 / 4) * Math.sin(ne3 / 4) / Math.sin(ne3 / 2), ie3 = D3 + ne3;
    for (let e29 = 0; e29 < k3; e29++) te3[e29] = ga(D3, ie3, p2, f2, x3, S3, T3, E3, re3, s3, c3), s3 = te3[e29][5], c3 = te3[e29][6], D3 = ie3, ie3 += ne3;
    return te3;
  })(c2 - e27, l2 - t2, r2, i2, o2, s2, a2);
  for (let n3 = 0, r3 = u2.length; n3 < r3; n3++) u2[n3][1] += e27, u2[n3][2] += t2, u2[n3][3] += e27, u2[n3][4] += t2, u2[n3][5] += e27, u2[n3][6] += t2;
  return u2;
};
var ba = (e27) => {
  let t2 = 0, n2 = 0, r2 = 0, i2 = 0, a2 = [], o2, s2 = 0, c2 = 0;
  for (let l2 of e27) {
    let e28 = [...l2], u2;
    switch (e28[0]) {
      case `l`:
        e28[1] += t2, e28[2] += n2;
      case `L`:
        t2 = e28[1], n2 = e28[2], u2 = [`L`, t2, n2];
        break;
      case `h`:
        e28[1] += t2;
      case `H`:
        t2 = e28[1], u2 = [`L`, t2, n2];
        break;
      case `v`:
        e28[1] += n2;
      case `V`:
        n2 = e28[1], u2 = [`L`, t2, n2];
        break;
      case `m`:
        e28[1] += t2, e28[2] += n2;
      case `M`:
        t2 = e28[1], n2 = e28[2], r2 = e28[1], i2 = e28[2], u2 = [`M`, t2, n2];
        break;
      case `c`:
        e28[1] += t2, e28[2] += n2, e28[3] += t2, e28[4] += n2, e28[5] += t2, e28[6] += n2;
      case `C`:
        s2 = e28[3], c2 = e28[4], t2 = e28[5], n2 = e28[6], u2 = [`C`, e28[1], e28[2], s2, c2, t2, n2];
        break;
      case `s`:
        e28[1] += t2, e28[2] += n2, e28[3] += t2, e28[4] += n2;
      case `S`:
        o2 === `C` ? (s2 = 2 * t2 - s2, c2 = 2 * n2 - c2) : (s2 = t2, c2 = n2), t2 = e28[3], n2 = e28[4], u2 = [`C`, s2, c2, e28[1], e28[2], t2, n2], s2 = u2[3], c2 = u2[4];
        break;
      case `q`:
        e28[1] += t2, e28[2] += n2, e28[3] += t2, e28[4] += n2;
      case `Q`:
        s2 = e28[1], c2 = e28[2], t2 = e28[3], n2 = e28[4], u2 = [`Q`, s2, c2, t2, n2];
        break;
      case `t`:
        e28[1] += t2, e28[2] += n2;
      case `T`:
        o2 === `Q` ? (s2 = 2 * t2 - s2, c2 = 2 * n2 - c2) : (s2 = t2, c2 = n2), t2 = e28[1], n2 = e28[2], u2 = [`Q`, s2, c2, t2, n2];
        break;
      case `a`:
        e28[6] += t2, e28[7] += n2;
      case `A`:
        ya(t2, n2, e28).forEach((e29) => a2.push(e29)), t2 = e28[6], n2 = e28[7];
        break;
      case `z`:
      case `Z`:
        t2 = r2, n2 = i2, u2 = [`Z`];
    }
    u2 ? (a2.push(u2), o2 = u2[0]) : o2 = ``;
  }
  return a2;
};
var xa = (e27, t2, n2, r2) => Math.sqrt((n2 - e27) ** 2 + (r2 - t2) ** 2);
var Sa = (e27, t2, n2, r2, i2, a2, o2, s2) => (c2) => {
  let l2 = c2 ** 3, u2 = ((e28) => 3 * e28 ** 2 * (1 - e28))(c2), d2 = ((e28) => 3 * e28 * (1 - e28) ** 2)(c2), f2 = ((e28) => (1 - e28) ** 3)(c2);
  return new N(o2 * l2 + i2 * u2 + n2 * d2 + e27 * f2, s2 * l2 + a2 * u2 + r2 * d2 + t2 * f2);
};
var Ca = (e27) => e27 ** 2;
var wa = (e27) => 2 * e27 * (1 - e27);
var Ta = (e27) => (1 - e27) ** 2;
var Ea = (e27, t2, n2, r2, i2, a2, o2, s2) => (c2) => {
  let l2 = Ca(c2), u2 = wa(c2), d2 = Ta(c2), f2 = 3 * (d2 * (n2 - e27) + u2 * (i2 - n2) + l2 * (o2 - i2)), p2 = 3 * (d2 * (r2 - t2) + u2 * (a2 - r2) + l2 * (s2 - a2));
  return Math.atan2(p2, f2);
};
var Da = (e27, t2, n2, r2, i2, a2) => (o2) => {
  let s2 = Ca(o2), c2 = wa(o2), l2 = Ta(o2);
  return new N(i2 * s2 + n2 * c2 + e27 * l2, a2 * s2 + r2 * c2 + t2 * l2);
};
var Oa = (e27, t2, n2, r2, i2, a2) => (o2) => {
  let s2 = 1 - o2, c2 = 2 * (s2 * (n2 - e27) + o2 * (i2 - n2)), l2 = 2 * (s2 * (r2 - t2) + o2 * (a2 - r2));
  return Math.atan2(l2, c2);
};
var ka = (e27, t2, n2) => {
  let r2 = new N(t2, n2), i2 = 0;
  for (let t3 = 1; t3 <= 100; t3 += 1) {
    let n3 = e27(t3 / 100);
    i2 += xa(r2.x, r2.y, n3.x, n3.y), r2 = n3;
  }
  return i2;
};
var Aa = (e27, t2) => {
  let n2, r2 = 0, i2 = 0, a2 = {
    x: e27.x,
    y: e27.y
  }, o2 = __spreadValues({}, a2), s2 = 0.01, c2 = 0, l2 = e27.iterator, u2 = e27.angleFinder;
  for (; i2 < t2 && s2 > 1e-4; ) o2 = l2(r2), c2 = r2, n2 = xa(a2.x, a2.y, o2.x, o2.y), n2 + i2 > t2 ? (r2 -= s2, s2 /= 2) : (a2 = o2, r2 += s2, i2 += n2);
  return __spreadProps(__spreadValues({}, o2), {
    angle: u2(c2)
  });
};
var ja = (e27) => {
  let t2, n2, r2 = 0, i2 = 0, a2 = 0, o2 = 0, s2 = 0, c2 = [];
  for (let l2 of e27) {
    let e28 = {
      x: i2,
      y: a2,
      command: l2[0],
      length: 0
    };
    switch (l2[0]) {
      case `M`:
        n2 = e28, n2.x = o2 = i2 = l2[1], n2.y = s2 = a2 = l2[2];
        break;
      case `L`:
        n2 = e28, n2.length = xa(i2, a2, l2[1], l2[2]), i2 = l2[1], a2 = l2[2];
        break;
      case `C`:
        t2 = Sa(i2, a2, l2[1], l2[2], l2[3], l2[4], l2[5], l2[6]), n2 = e28, n2.iterator = t2, n2.angleFinder = Ea(i2, a2, l2[1], l2[2], l2[3], l2[4], l2[5], l2[6]), n2.length = ka(t2, i2, a2), i2 = l2[5], a2 = l2[6];
        break;
      case `Q`:
        t2 = Da(i2, a2, l2[1], l2[2], l2[3], l2[4]), n2 = e28, n2.iterator = t2, n2.angleFinder = Oa(i2, a2, l2[1], l2[2], l2[3], l2[4]), n2.length = ka(t2, i2, a2), i2 = l2[3], a2 = l2[4];
        break;
      case `Z`:
        n2 = e28, n2.destX = o2, n2.destY = s2, n2.length = xa(i2, a2, o2, s2), i2 = o2, a2 = s2;
    }
    r2 += n2.length, c2.push(n2);
  }
  return c2.push({
    length: r2,
    x: i2,
    y: a2
  }), c2;
};
var Ma = (e27, t2, n2 = ja(e27)) => {
  let r2 = 0;
  for (; t2 - n2[r2].length > 0 && r2 < n2.length - 2; ) t2 -= n2[r2].length, r2++;
  let i2 = n2[r2], a2 = t2 / i2.length, o2 = e27[r2];
  switch (i2.command) {
    case `M`:
      return {
        x: i2.x,
        y: i2.y,
        angle: 0
      };
    case `Z`:
      return __spreadProps(__spreadValues({}, new N(i2.x, i2.y).lerp(new N(i2.destX, i2.destY), a2)), {
        angle: Math.atan2(i2.destY - i2.y, i2.destX - i2.x)
      });
    case `L`:
      return __spreadProps(__spreadValues({}, new N(i2.x, i2.y).lerp(new N(o2[1], o2[2]), a2)), {
        angle: Math.atan2(o2[2] - i2.y, o2[1] - i2.x)
      });
    case `C`:
    case `Q`:
      return Aa(i2, t2);
  }
};
var Na = RegExp(`[mzlhvcsqta][^mzlhvcsqta]*`, `gi`);
var Pa = new RegExp(ma, `g`);
var Fa = new RegExp(Dn, `gi`);
var Ia = {
  m: 2,
  l: 2,
  h: 1,
  v: 1,
  c: 6,
  s: 4,
  q: 4,
  t: 2,
  a: 7
};
var La = (e27) => {
  var t2;
  let n2 = [], r2 = (t2 = e27.match(Na)) == null ? [] : t2;
  for (let e28 of r2) {
    let t3 = e28[0];
    if (t3 === `z` || t3 === `Z`) {
      n2.push([t3]);
      continue;
    }
    let r3 = Ia[t3.toLowerCase()], i2 = [];
    if (t3 === `a` || t3 === `A`) {
      let t4;
      for (Pa.lastIndex = 0; t4 = Pa.exec(e28); ) i2.push(...t4.slice(1));
    } else i2 = e28.match(Fa) || [];
    for (let e29 = 0; e29 < i2.length; e29 += r3) {
      let a2 = Array(r3), o2 = ha[t3];
      a2[0] = e29 > 0 && o2 ? o2 : t3;
      for (let t4 = 0; t4 < r3; t4++) a2[t4 + 1] = parseFloat(i2[e29 + t4]);
      n2.push(a2);
    }
  }
  return n2;
};
var Ra = (e27, t2 = 0) => {
  let n2 = new N(e27[0]), r2 = new N(e27[1]), i2 = 1, a2 = 0, o2 = [], s2 = e27.length, c2 = s2 > 2, l2;
  for (c2 && (i2 = e27[2].x < r2.x ? -1 : e27[2].x === r2.x ? 0 : 1, a2 = e27[2].y < r2.y ? -1 : e27[2].y === r2.y ? 0 : 1), o2.push([`M`, n2.x - i2 * t2, n2.y - a2 * t2]), l2 = 1; l2 < s2; l2++) {
    if (!n2.eq(r2)) {
      let e28 = n2.midPointFrom(r2);
      o2.push([`Q`, n2.x, n2.y, e28.x, e28.y]);
    }
    n2 = e27[l2], l2 + 1 < e27.length && (r2 = e27[l2 + 1]);
  }
  return c2 && (i2 = n2.x > e27[l2 - 2].x ? 1 : n2.x === e27[l2 - 2].x ? 0 : -1, a2 = n2.y > e27[l2 - 2].y ? 1 : n2.y === e27[l2 - 2].y ? 0 : -1), o2.push([`L`, n2.x + i2 * t2, n2.y + a2 * t2]), o2;
};
var za = (e27, t2, n2) => (n2 && (t2 = z(t2, [1, 0, 0, 1, -n2.x, -n2.y])), e27.map((e28) => {
  let n3 = [...e28];
  for (let r2 = 1; r2 < e28.length - 1; r2 += 2) {
    let {
      x: i2,
      y: a2
    } = L({
      x: e28[r2],
      y: e28[r2 + 1]
    }, t2);
    n3[r2] = i2, n3[r2 + 1] = a2;
  }
  return n3;
}));
var Ba = (e27, t2) => {
  let n2 = 2 * Math.PI / e27, r2 = -S;
  e27 % 2 == 0 && (r2 += n2 / 2);
  let i2 = Array(e27 + 1);
  for (let a2 = 0; a2 < e27; a2++) {
    let e28 = a2 * n2 + r2, {
      x: o2,
      y: s2
    } = new N(Se(e28), Ce(e28)).scalarMultiply(t2);
    i2[a2] = [a2 === 0 ? `M` : `L`, o2, s2];
  }
  return i2[e27] = [`Z`], i2;
};
var Va = (e27, t2) => e27.map((e28) => e28.map((e29, n2) => n2 === 0 || t2 === void 0 ? e29 : B(e29, t2)).join(` `)).join(` `);
var Ha = (e27, t2) => {
  var n2;
  let r2 = e27, i2 = t2;
  r2.inverted && !i2.inverted && (r2 = t2, i2 = e27), Pt(i2, (n2 = i2.group) == null ? void 0 : n2.calcTransformMatrix(), r2.calcTransformMatrix());
  let a2 = r2.inverted && i2.inverted;
  return a2 && (r2.inverted = i2.inverted = false), new ca([r2], {
    clipPath: i2,
    inverted: a2
  });
};
var Ua = (e27, t2) => Math.floor(Math.random() * (t2 - e27 + 1)) + e27;
var Wa = (e27, t2) => {
  let n2 = e27._findCenterFromElement();
  e27.transformMatrix && (((e28) => {
    if (e28.transformMatrix) {
      let {
        scaleX: t3,
        scaleY: n3,
        angle: r2,
        skewX: i2
      } = He(e28.transformMatrix);
      e28.flipX = false, e28.flipY = false, e28.set(de, t3), e28.set(fe, n3), e28.angle = r2, e28.skewX = i2, e28.skewY = 0;
    }
  })(e27), n2 = n2.transform(e27.transformMatrix)), delete e27.transformMatrix, t2 && (e27.scaleX *= t2.scaleX, e27.scaleY *= t2.scaleY, e27.cropX = t2.cropX, e27.cropY = t2.cropY, n2.x += t2.offsetLeft, n2.y += t2.offsetTop, e27.width = t2.width, e27.height = t2.height), e27.setPositionByOrigin(n2, E, E);
};
var Ga = t({
  addTransformToObject: () => Et,
  animate: () => Mr,
  animateColor: () => Nr,
  applyTransformToObject: () => Dt,
  calcAngleBetweenVectors: () => Vt,
  calcDimensionsMatrix: () => Ye,
  calcPlaneChangeMatrix: () => jt,
  calcVectorRotation: () => Ht,
  cancelAnimFrame: () => ke,
  capValue: () => Vn,
  composeMatrix: () => Xe,
  copyCanvasElement: () => Ne,
  cos: () => Se,
  createCanvasElement: () => P,
  createImage: () => Me,
  createRotateMatrix: () => We,
  createScaleMatrix: () => Ge,
  createSkewXMatrix: () => qe,
  createSkewYMatrix: () => Je,
  createTranslateMatrix: () => Ue,
  createVector: () => zt,
  crossProduct: () => Gt,
  degreesToRadians: () => I,
  dotProduct: () => Kt,
  ease: () => Gn,
  enlivenObjectEnlivables: () => $e,
  enlivenObjects: () => Qe,
  findScaleToCover: () => da,
  findScaleToFit: () => ua,
  getBoundsOfCurve: () => va,
  getOrthonormalVector: () => Wt,
  getPathSegmentsInfo: () => ja,
  getPointOnPath: () => Ma,
  getPointer: () => xt,
  getRandomInt: () => Ua,
  getRegularPolygonPath: () => Ba,
  getSmoothPathFromPoints: () => Ra,
  getSvgAttributes: () => pn,
  getUnitVector: () => Ut,
  groupSVGElements: () => la,
  hasStyleChanged: () => Ei,
  invertTransform: () => R,
  isBetweenVectors: () => qt,
  isIdentityMatrix: () => Le,
  isTouchEvent: () => St,
  isTransparent: () => yi,
  joinPath: () => Va,
  loadImage: () => Ze,
  magnitude: () => Bt,
  makeBoundingBoxFromPoints: () => wt,
  makePathSimpler: () => ba,
  matrixToSVG: () => nt,
  mergeClipPaths: () => Ha,
  multiplyTransformMatrices: () => z,
  multiplyTransformMatrixArray: () => Re,
  parsePath: () => La,
  parsePreserveAspectRatioAttribute: () => mn,
  parseUnit: () => K,
  pick: () => et,
  projectStrokeOnPoints: () => wi,
  qrDecompose: () => He,
  radiansToDegrees: () => Ie,
  removeFromArray: () => xe,
  removeTransformFromObject: () => Tt,
  removeTransformMatrixForSvgParsing: () => Wa,
  requestAnimFrame: () => Oe,
  resetObjectTransform: () => Ot,
  rotateVector: () => Rt,
  saveObjectTransform: () => kt,
  sendObjectToPlane: () => Pt,
  sendPointToPlane: () => Mt,
  sendVectorToPlane: () => Nt,
  sin: () => Ce,
  sizeAfterTransform: () => At,
  string: () => pt,
  stylesFromArray: () => Oi,
  stylesToArray: () => Di,
  toBlob: () => Fe,
  toDataURL: () => Pe,
  toFixed: () => B,
  transformPath: () => za,
  transformPoint: () => L
});
function Ka(e27, t2) {
  let n2 = e27.style;
  n2 && Object.entries(t2).forEach(([e28, t3]) => n2.setProperty(e28, t3));
}
var qa = class extends dt {
  constructor(e27, {
    allowTouchScrolling: t2 = false,
    containerClass: n2 = ``
  } = {}) {
    super(e27), i(this, `upper`, void 0), i(this, `container`, void 0);
    let {
      el: r2
    } = this.lower, a2 = this.createUpperCanvas();
    this.upper = {
      el: a2,
      ctx: a2.getContext(`2d`)
    }, this.applyCanvasStyle(r2, {
      allowTouchScrolling: t2
    }), this.applyCanvasStyle(a2, {
      allowTouchScrolling: t2,
      styles: {
        position: `absolute`,
        left: `0`,
        top: `0`
      }
    });
    let o2 = this.createContainerElement();
    o2.classList.add(n2), r2.parentNode && r2.parentNode.replaceChild(o2, r2), o2.append(r2, a2), this.container = o2;
  }
  createUpperCanvas() {
    let {
      el: e27
    } = this.lower, t2 = P();
    return t2.className = e27.className, t2.classList.remove(`lower-canvas`), t2.classList.add(`upper-canvas`), t2.setAttribute(`data-fabric`, `top`), t2.style.cssText = e27.style.cssText, t2.setAttribute(`draggable`, `true`), t2;
  }
  createContainerElement() {
    let e27 = g().createElement(`div`);
    return e27.setAttribute(`data-fabric`, `wrapper`), Ka(e27, {
      position: `relative`
    }), ut(e27), e27;
  }
  applyCanvasStyle(e27, t2) {
    let {
      styles: n2,
      allowTouchScrolling: r2
    } = t2;
    Ka(e27, __spreadProps(__spreadValues({}, n2), {
      "touch-action": r2 ? `manipulation` : te
    })), ut(e27);
  }
  setDimensions(e27, t2) {
    super.setDimensions(e27, t2);
    let {
      el: n2,
      ctx: r2
    } = this.upper;
    ct(n2, r2, e27, t2);
  }
  setCSSDimensions(e27) {
    super.setCSSDimensions(e27), lt(this.upper.el, e27), lt(this.container, e27);
  }
  cleanupDOM(e27) {
    let t2 = this.container, {
      el: n2
    } = this.lower, {
      el: r2
    } = this.upper;
    super.cleanupDOM(e27), t2.removeChild(r2), t2.removeChild(n2), t2.parentNode && t2.parentNode.replaceChild(n2, t2);
  }
  dispose() {
    super.dispose(), h().dispose(this.upper.el), delete this.upper, delete this.container;
  }
};
var Ja = (e27, t2, n2, r2) => {
  let {
    target: i2,
    offsetX: a2,
    offsetY: o2
  } = t2, s2 = n2 - a2, c2 = r2 - o2, l2 = !Zt(i2, `lockMovementX`) && i2.left !== s2, u2 = !Zt(i2, `lockMovementY`) && i2.top !== c2;
  return l2 && i2.set(`left`, s2), u2 && i2.set(`top`, c2), (l2 || u2) && Lr(re, Qt(e27, t2, n2, r2)), l2 || u2;
};
var Ya = ce;
var Xa = (e27) => function(t2, n2, r2) {
  let {
    points: i2,
    pathOffset: a2
  } = r2;
  return new N(i2[e27]).subtract(a2).transform(z(r2.getViewportTransform(), r2.calcTransformMatrix()));
};
var Za = (e27, t2, n2, r2) => {
  let {
    target: i2,
    pointIndex: a2
  } = t2, o2 = i2, s2 = Mt(new N(n2, r2), void 0, o2.calcOwnMatrix());
  return o2.points[a2] = s2.add(o2.pathOffset), o2.setDimensions(), o2.set(`dirty`, true), true;
};
var Qa = (e27, t2) => function(n2, r2, i2, a2) {
  let o2 = r2.target, s2 = new N(o2.points[(e27 > 0 ? e27 : o2.points.length) - 1]), c2 = s2.subtract(o2.pathOffset).transform(o2.calcOwnMatrix()), l2 = t2(n2, __spreadProps(__spreadValues({}, r2), {
    pointIndex: e27
  }), i2, a2), u2 = s2.subtract(o2.pathOffset).transform(o2.calcOwnMatrix()).subtract(c2);
  return o2.left -= u2.x, o2.top -= u2.y, l2;
};
var $a = (e27) => Rr(Ya, Qa(e27, Za));
function eo(e27, t2 = {}) {
  let n2 = {};
  for (let r2 = 0; r2 < (typeof e27 == `number` ? e27 : e27.points.length); r2++) n2[`p${r2}`] = new q(__spreadValues({
    actionName: Ya,
    positionHandler: Xa(r2),
    actionHandler: $a(r2)
  }, t2));
  return n2;
}
var to = (e27, t2, n2) => {
  let {
    path: r2,
    pathOffset: i2
  } = e27, a2 = r2[t2];
  return new N(a2[n2] - i2.x, a2[n2 + 1] - i2.y).transform(z(e27.getViewportTransform(), e27.calcTransformMatrix()));
};
function no(e27, t2, n2) {
  let {
    commandIndex: r2,
    pointIndex: i2
  } = this;
  return to(n2, r2, i2);
}
function ro(e27, t2, n2, r2) {
  let {
    target: i2
  } = t2, {
    commandIndex: a2,
    pointIndex: o2
  } = this, s2 = ((e28, t3, n3, r3, i3) => {
    let {
      path: a3,
      pathOffset: o3
    } = e28, s3 = a3[(r3 > 0 ? r3 : a3.length) - 1], c2 = new N(s3[i3], s3[i3 + 1]), l2 = c2.subtract(o3).transform(e28.calcOwnMatrix()), u2 = Mt(new N(t3, n3), void 0, e28.calcOwnMatrix());
    a3[r3][i3] = u2.x + o3.x, a3[r3][i3 + 1] = u2.y + o3.y, e28.setDimensions();
    let d2 = c2.subtract(e28.pathOffset).transform(e28.calcOwnMatrix()).subtract(l2);
    return e28.left -= d2.x, e28.top -= d2.y, e28.set(`dirty`, true), true;
  })(i2, n2, r2, a2, o2);
  return s2 && Lr(this.actionName, __spreadProps(__spreadValues({}, Qt(e27, t2, n2, r2)), {
    commandIndex: a2,
    pointIndex: o2
  })), s2;
}
var io = class extends q {
  constructor(e27) {
    super(e27);
  }
  render(e27, t2, n2, r2, i2) {
    let a2 = __spreadProps(__spreadValues({}, r2), {
      cornerColor: this.controlFill,
      cornerStrokeColor: this.controlStroke,
      transparentCorners: !this.controlFill
    });
    super.render(e27, t2, n2, a2, i2);
  }
};
var ao = class extends io {
  constructor(e27) {
    super(e27);
  }
  render(e27, t2, n2, r2, i2) {
    let {
      path: a2
    } = i2, {
      commandIndex: o2,
      pointIndex: s2,
      connectToCommandIndex: c2,
      connectToPointIndex: l2
    } = this;
    e27.save(), e27.strokeStyle = this.controlStroke, this.connectionDashArray && e27.setLineDash(this.connectionDashArray);
    let [u2] = a2[o2], d2 = to(i2, c2, l2);
    if (u2 === `Q`) {
      let r3 = to(i2, o2, s2 + 2);
      e27.moveTo(r3.x, r3.y), e27.lineTo(t2, n2);
    } else e27.moveTo(t2, n2);
    e27.lineTo(d2.x, d2.y), e27.stroke(), e27.restore(), super.render(e27, t2, n2, r2, i2);
  }
};
var oo = (e27, t2, n2, r2, i2, a2) => new (n2 ? ao : io)(__spreadValues(__spreadValues({
  commandIndex: e27,
  pointIndex: t2,
  actionName: `modifyPath`,
  positionHandler: no,
  actionHandler: ro,
  connectToCommandIndex: i2,
  connectToPointIndex: a2
}, r2), n2 ? r2.controlPointStyle : r2.pointStyle));
function so(e27, t2 = {}) {
  let n2 = {}, r2 = `M`;
  return e27.path.forEach((e28, i2) => {
    let a2 = e28[0];
    switch (a2 !== `Z` && (n2[`c_${i2}_${a2}`] = oo(i2, e28.length - 2, false, t2)), a2) {
      case `C`:
        n2[`c_${i2}_C_CP_1`] = oo(i2, 1, true, t2, i2 - 1, /* @__PURE__ */ ((e29) => e29 === `C` ? 5 : e29 === `Q` ? 3 : 1)(r2)), n2[`c_${i2}_C_CP_2`] = oo(i2, 3, true, t2, i2, 5);
        break;
      case `Q`:
        n2[`c_${i2}_Q_CP_1`] = oo(i2, 1, true, t2, i2, 3);
    }
    r2 = a2;
  }), n2;
}
var co = t({
  changeHeight: () => Wr,
  changeObjectHeight: () => Hr,
  changeObjectWidth: () => Vr,
  changeWidth: () => Ur,
  createObjectDefaultControls: () => mi,
  createPathControls: () => so,
  createPolyActionHandler: () => $a,
  createPolyControls: () => eo,
  createPolyPositionHandler: () => Xa,
  createResizeControls: () => hi,
  createTextboxDefaultControls: () => gi,
  dragHandler: () => Ja,
  factoryPolyActionHandler: () => Qa,
  getLocalPoint: () => en,
  polyActionHandler: () => Za,
  renderCircleControl: () => Gr,
  renderSquareControl: () => Kr,
  rotationStyleHandler: () => qr,
  rotationWithSnapping: () => Jr,
  scaleCursorStyleHandler: () => Qr,
  scaleOrSkewActionName: () => ui,
  scaleSkewCursorStyleHandler: () => di,
  scalingEqually: () => ei,
  scalingX: () => ti,
  scalingXOrSkewingY: () => fi,
  scalingY: () => ni,
  scalingYOrSkewingX: () => pi,
  skewCursorStyleHandler: () => ai,
  skewHandlerX: () => si,
  skewHandlerY: () => ci,
  wrapWithFireEvent: () => Rr,
  wrapWithFixedAnchor: () => zr
});
var lo = class e12 extends yt {
  constructor(...e27) {
    super(...e27), i(this, `_hoveredTargets`, []), i(this, `_currentTransform`, null), i(this, `_groupSelector`, null), i(this, `contextTopDirty`, false);
  }
  static getDefaults() {
    return __spreadValues(__spreadValues({}, super.getDefaults()), e12.ownDefaults);
  }
  get upperCanvasEl() {
    var e27;
    return (e27 = this.elements.upper) == null ? void 0 : e27.el;
  }
  get contextTop() {
    var e27;
    return (e27 = this.elements.upper) == null ? void 0 : e27.ctx;
  }
  get wrapperEl() {
    return this.elements.container;
  }
  initElements(e27) {
    this.elements = new qa(e27, {
      allowTouchScrolling: this.allowTouchScrolling,
      containerClass: this.containerClass
    }), this._createCacheCanvas();
  }
  _onObjectAdded(e27) {
    this._objectsToRender = void 0, super._onObjectAdded(e27);
  }
  _onObjectRemoved(e27) {
    this._objectsToRender = void 0, e27 === this._activeObject && (this.fire(`before:selection:cleared`, {
      deselected: [e27]
    }), this._discardActiveObject(), this.fire(`selection:cleared`, {
      deselected: [e27]
    }), e27.fire(`deselected`, {
      target: e27
    })), e27 === this._hoveredTarget && (this._hoveredTarget = void 0, this._hoveredTargets = []), super._onObjectRemoved(e27);
  }
  _onStackOrderChanged() {
    this._objectsToRender = void 0, super._onStackOrderChanged();
  }
  _chooseObjectsToRender() {
    let e27 = this._activeObject;
    return !this.preserveObjectStacking && e27 ? this._objects.filter((t2) => !t2.group && t2 !== e27).concat(e27) : this._objects;
  }
  renderAll() {
    this.cancelRequestedRender(), this.destroyed || (!this.contextTopDirty || this._groupSelector || this.isDrawingMode || (this.clearContext(this.contextTop), this.contextTopDirty = false), this.hasLostContext && (this.renderTopLayer(this.contextTop), this.hasLostContext = false), !this._objectsToRender && (this._objectsToRender = this._chooseObjectsToRender()), this.renderCanvas(this.getContext(), this._objectsToRender));
  }
  renderTopLayer(e27) {
    e27.save(), this.isDrawingMode && this._isCurrentlyDrawing && (this.freeDrawingBrush && this.freeDrawingBrush._render(), this.contextTopDirty = true), this.selection && this._groupSelector && (this._drawSelection(e27), this.contextTopDirty = true), e27.restore();
  }
  renderTop() {
    let e27 = this.contextTop;
    this.clearContext(e27), this.renderTopLayer(e27), this.fire(`after:render`, {
      ctx: e27
    });
  }
  setTargetFindTolerance(e27) {
    e27 = Math.round(e27), this.targetFindTolerance = e27;
    let t2 = this.getRetinaScaling(), n2 = Math.ceil((2 * e27 + 1) * t2);
    this.pixelFindCanvasEl.width = this.pixelFindCanvasEl.height = n2, this.pixelFindContext.scale(t2, t2);
  }
  isTargetTransparent(e27, t2, n2) {
    let r2 = this.targetFindTolerance, i2 = this.pixelFindContext;
    this.clearContext(i2), i2.save(), i2.translate(-t2 + r2, -n2 + r2), i2.transform(...this.viewportTransform);
    let a2 = e27.selectionBackgroundColor;
    e27.selectionBackgroundColor = ``, e27.render(i2), e27.selectionBackgroundColor = a2, i2.restore();
    let o2 = Math.round(r2 * this.getRetinaScaling());
    return yi(i2, o2, o2, o2);
  }
  _isSelectionKeyPressed(e27) {
    let t2 = this.selectionKey;
    return !!t2 && (Array.isArray(t2) ? !!t2.find((t3) => !!t3 && true === e27[t3]) : e27[t2]);
  }
  _shouldClearSelection(e27, t2) {
    let n2 = this.getActiveObjects(), r2 = this._activeObject;
    return !!(!t2 || t2 && r2 && n2.length > 1 && n2.indexOf(t2) === -1 && r2 !== t2 && !this._isSelectionKeyPressed(e27) || t2 && !t2.evented || t2 && !t2.selectable && r2 && r2 !== t2);
  }
  _shouldCenterTransform(e27, t2, n2) {
    if (!e27) return;
    let r2;
    return t2 === `scale` || t2 === `scaleX` || t2 === `scaleY` || t2 === `resizing` ? r2 = this.centeredScaling || e27.centeredScaling : t2 === `rotate` && (r2 = this.centeredRotation || e27.centeredRotation), r2 ? !n2 : n2;
  }
  _getOriginFromCorner(e27, t2) {
    let n2 = t2 ? e27.controls[t2].getTransformAnchorPoint() : {
      x: e27.originX,
      y: e27.originY
    };
    return t2 ? ([`ml`, `tl`, `bl`].includes(t2) ? n2.x = k : [`mr`, `tr`, `br`].includes(t2) && (n2.x = D), [`tl`, `mt`, `tr`].includes(t2) ? n2.y = O : [`bl`, `mb`, `br`].includes(t2) && (n2.y = `top`), n2) : n2;
  }
  _setupCurrentTransform(e27, t2, n2) {
    var r2;
    let i2 = t2.group ? Mt(this.getScenePoint(e27), void 0, t2.group.calcTransformMatrix()) : this.getScenePoint(e27), {
      key: a2 = ``,
      control: o2
    } = t2.getActiveControl() || {}, s2 = n2 && o2 ? (r2 = o2.getActionHandler(e27, t2, o2)) == null ? void 0 : r2.bind(o2) : Ja, c2 = ((e28, t3, n3, r3) => {
      if (!t3 || !e28) return `drag`;
      let i3 = r3.controls[t3];
      return i3.getActionName(n3, i3, r3);
    })(n2, a2, e27, t2), l2 = e27[this.centeredKey], u2 = this._shouldCenterTransform(t2, c2, l2) ? {
      x: E,
      y: E
    } : this._getOriginFromCorner(t2, a2), {
      scaleX: d2,
      scaleY: f2,
      skewX: p2,
      skewY: m,
      left: h2,
      top: g2,
      angle: _2,
      width: v2,
      height: y3,
      cropX: b3,
      cropY: x3
    } = t2, S3 = {
      target: t2,
      action: c2,
      actionHandler: s2,
      actionPerformed: false,
      corner: a2,
      scaleX: d2,
      scaleY: f2,
      skewX: p2,
      skewY: m,
      offsetX: i2.x - h2,
      offsetY: i2.y - g2,
      originX: u2.x,
      originY: u2.y,
      ex: i2.x,
      ey: i2.y,
      lastX: i2.x,
      lastY: i2.y,
      theta: I(_2),
      width: v2,
      height: y3,
      shiftKey: e27.shiftKey,
      altKey: l2,
      original: __spreadProps(__spreadValues({}, kt(t2)), {
        originX: u2.x,
        originY: u2.y,
        cropX: b3,
        cropY: x3
      })
    };
    this._currentTransform = S3, this.fire(`before:transform`, {
      e: e27,
      transform: S3
    });
  }
  setCursor(e27) {
    this.upperCanvasEl.style.cursor = e27;
  }
  _drawSelection(e27) {
    let {
      x: t2,
      y: n2,
      deltaX: r2,
      deltaY: i2
    } = this._groupSelector, a2 = new N(t2, n2).transform(this.viewportTransform), o2 = new N(t2 + r2, n2 + i2).transform(this.viewportTransform), s2 = this.selectionLineWidth / 2, c2 = Math.min(a2.x, o2.x), l2 = Math.min(a2.y, o2.y), u2 = Math.max(a2.x, o2.x), d2 = Math.max(a2.y, o2.y);
    this.selectionColor && (e27.fillStyle = this.selectionColor, e27.fillRect(c2, l2, u2 - c2, d2 - l2)), this.selectionLineWidth && this.selectionBorderColor && (e27.lineWidth = this.selectionLineWidth, e27.strokeStyle = this.selectionBorderColor, c2 += s2, l2 += s2, u2 -= s2, d2 -= s2, J.prototype._setLineDash.call(this, e27, this.selectionDashArray), e27.strokeRect(c2, l2, u2 - c2, d2 - l2));
  }
  findTarget(e27) {
    if (this._targetInfo) return this._targetInfo;
    if (this.skipTargetFind) return {
      subTargets: [],
      currentSubTargets: []
    };
    let t2 = this.getScenePoint(e27), n2 = this._activeObject, r2 = this.getActiveObjects(), i2 = this.searchPossibleTargets(this._objects, t2), {
      subTargets: a2,
      container: o2,
      target: s2
    } = i2, c2 = __spreadProps(__spreadValues({}, i2), {
      currentSubTargets: a2,
      currentContainer: o2,
      currentTarget: s2
    });
    if (!n2) return c2;
    let l2 = __spreadProps(__spreadValues({}, this.searchPossibleTargets([n2], t2)), {
      currentSubTargets: a2,
      currentContainer: o2,
      currentTarget: s2
    });
    return n2.findControl(this.getViewportPoint(e27), St(e27)) ? __spreadProps(__spreadValues({}, l2), {
      target: n2
    }) : l2.target && (r2.length > 1 || !this.preserveObjectStacking || this.preserveObjectStacking && e27[this.altSelectionKey]) ? l2 : c2;
  }
  _pointIsInObjectSelectionArea(e27, t2) {
    let n2 = e27.getCoords(), r2 = this.getZoom(), i2 = e27.padding / r2;
    if (i2) {
      let [e28, t3, r3, a2] = n2, o2 = Math.atan2(t3.y - e28.y, t3.x - e28.x), s2 = Se(o2) * i2, c2 = Ce(o2) * i2, l2 = s2 + c2, u2 = s2 - c2;
      n2 = [new N(e28.x - u2, e28.y - l2), new N(t3.x + l2, t3.y - u2), new N(r3.x + u2, r3.y + l2), new N(a2.x - l2, a2.y + u2)];
    }
    return Pr.isPointInPolygon(t2, n2);
  }
  _checkTarget(e27, t2) {
    if (e27 && e27.visible && e27.evented && this._pointIsInObjectSelectionArea(e27, t2)) {
      if (!this.perPixelTargetFind && !e27.perPixelTargetFind || e27.isEditing) return true;
      {
        let n2 = t2.transform(this.viewportTransform);
        if (!this.isTargetTransparent(e27, n2.x, n2.y)) return true;
      }
    }
    return false;
  }
  _searchPossibleTargets(e27, t2, n2) {
    let r2 = e27.length;
    for (; r2--; ) {
      let i2 = e27[r2];
      if (this._checkTarget(i2, t2)) {
        if (Te(i2) && i2.subTargetCheck) {
          let {
            target: e28
          } = this._searchPossibleTargets(i2._objects, t2, n2);
          e28 && n2.push(e28);
        }
        return {
          target: i2,
          subTargets: n2
        };
      }
    }
    return {
      subTargets: []
    };
  }
  searchPossibleTargets(e27, t2) {
    let n2 = this._searchPossibleTargets(e27, t2, []);
    n2.container = n2.target;
    let {
      container: r2,
      subTargets: i2
    } = n2;
    if (r2 && Te(r2) && r2.interactive && i2[0]) {
      for (let e28 = i2.length - 1; e28 > 0; e28--) {
        let t3 = i2[e28];
        if (!Te(t3) || !t3.interactive) return n2.target = t3, n2;
      }
      return n2.target = i2[0], n2;
    }
    return n2;
  }
  getViewportPoint(e27) {
    return this._viewportPoint ? this._viewportPoint : this._getPointerImpl(e27, true);
  }
  getScenePoint(e27) {
    return this._scenePoint ? this._scenePoint : this._getPointerImpl(e27);
  }
  _getPointerImpl(e27, t2 = false) {
    let n2 = this.upperCanvasEl, r2 = n2.getBoundingClientRect(), i2 = xt(e27), a2 = r2.width || 0, o2 = r2.height || 0;
    a2 && o2 || (`top` in r2 && `bottom` in r2 && (o2 = Math.abs(r2.top - r2.bottom)), `right` in r2 && `left` in r2 && (a2 = Math.abs(r2.right - r2.left))), this.calcOffset(), i2.x -= this._offset.left, i2.y -= this._offset.top, t2 || (i2 = Mt(i2, void 0, this.viewportTransform));
    let s2 = this.getRetinaScaling();
    s2 !== 1 && (i2.x /= s2, i2.y /= s2);
    let c2 = a2 === 0 || o2 === 0 ? new N(1, 1) : new N(n2.width / a2, n2.height / o2);
    return i2.multiply(c2);
  }
  _setDimensionsImpl(e27, t2) {
    this._resetTransformEventData(), super._setDimensionsImpl(e27, t2), this._isCurrentlyDrawing && this.freeDrawingBrush && this.freeDrawingBrush._setBrushStyles(this.contextTop);
  }
  _createCacheCanvas() {
    this.pixelFindCanvasEl = P(), this.pixelFindContext = this.pixelFindCanvasEl.getContext(`2d`, {
      willReadFrequently: true
    }), this.setTargetFindTolerance(this.targetFindTolerance);
  }
  getTopContext() {
    return this.elements.upper.ctx;
  }
  getSelectionContext() {
    return this.elements.upper.ctx;
  }
  getSelectionElement() {
    return this.elements.upper.el;
  }
  getActiveObject() {
    return this._activeObject;
  }
  getActiveObjects() {
    let e27 = this._activeObject;
    return at(e27) ? e27.getObjects() : e27 ? [e27] : [];
  }
  _fireSelectionEvents(e27, t2) {
    let n2 = false, r2 = false, i2 = this.getActiveObjects(), a2 = [], o2 = [];
    e27.forEach((e28) => {
      i2.includes(e28) || (n2 = true, e28.fire(`deselected`, {
        e: t2,
        target: e28
      }), o2.push(e28));
    }), i2.forEach((r3) => {
      e27.includes(r3) || (n2 = true, r3.fire(`selected`, {
        e: t2,
        target: r3
      }), a2.push(r3));
    }), e27.length > 0 && i2.length > 0 ? (r2 = true, n2 && this.fire(`selection:updated`, {
      e: t2,
      selected: a2,
      deselected: o2
    })) : i2.length > 0 ? (r2 = true, this.fire(`selection:created`, {
      e: t2,
      selected: a2
    })) : e27.length > 0 && (r2 = true, this.fire(`selection:cleared`, {
      e: t2,
      deselected: o2
    })), r2 && (this._objectsToRender = void 0);
  }
  setActiveObject(e27, t2) {
    let n2 = this.getActiveObjects(), r2 = this._setActiveObject(e27, t2);
    return this._fireSelectionEvents(n2, t2), r2;
  }
  _setActiveObject(e27, t2) {
    let n2 = this._activeObject;
    return n2 !== e27 && !(!this._discardActiveObject(t2, e27) && this._activeObject) && !e27.onSelect({
      e: t2
    }) && (this._activeObject = e27, at(e27) && n2 !== e27 && e27.set(`canvas`, this), e27.setCoords(), true);
  }
  _discardActiveObject(e27, t2) {
    let n2 = this._activeObject;
    return !!n2 && !n2.onDeselect({
      e: e27,
      object: t2
    }) && (this._currentTransform && this._currentTransform.target === n2 && this.endCurrentTransform(e27), at(n2) && n2 === this._hoveredTarget && (this._hoveredTarget = void 0), this._activeObject = void 0, true);
  }
  discardActiveObject(e27) {
    let t2 = this.getActiveObjects(), n2 = this.getActiveObject();
    t2.length && this.fire(`before:selection:cleared`, {
      e: e27,
      deselected: [n2]
    });
    let r2 = this._discardActiveObject(e27);
    return this._fireSelectionEvents(t2, e27), r2;
  }
  endCurrentTransform(e27) {
    let t2 = this._currentTransform;
    this._finalizeCurrentTransform(e27), t2 && t2.target && (t2.target.isMoving = false), this._currentTransform = null;
  }
  _finalizeCurrentTransform(e27) {
    let t2 = this._currentTransform, n2 = t2.target, r2 = {
      e: e27,
      target: n2,
      transform: t2,
      action: t2.action
    };
    n2._scaling && (n2._scaling = false), n2.setCoords(), t2.actionPerformed && (this.fire(`object:modified`, r2), n2.fire(ge, r2));
  }
  setViewportTransform(e27) {
    super.setViewportTransform(e27);
    let t2 = this._activeObject;
    t2 && t2.setCoords();
  }
  destroy() {
    let e27 = this._activeObject;
    at(e27) && (e27.removeAll(), e27.dispose()), delete this._activeObject, super.destroy(), this.pixelFindContext = null, this.pixelFindCanvasEl = void 0;
  }
  clear() {
    this.discardActiveObject(), this._activeObject = void 0, this.clearContext(this.contextTop), super.clear();
  }
  drawControls(e27) {
    let t2 = this._activeObject;
    t2 && t2._renderControls(e27);
  }
  _toObject(e27, t2, n2) {
    let r2 = this._realizeGroupTransformOnObject(e27), i2 = super._toObject(e27, t2, n2);
    return e27.set(r2), i2;
  }
  _realizeGroupTransformOnObject(e27) {
    let {
      group: t2
    } = e27;
    if (t2 && at(t2) && this._activeObject === t2) {
      let n2 = et(e27, [`angle`, `flipX`, `flipY`, D, de, fe, pe, me, `top`]);
      return Et(e27, t2.calcOwnMatrix()), n2;
    }
    return {};
  }
  _setSVGObject(e27, t2, n2) {
    let r2 = this._realizeGroupTransformOnObject(t2);
    super._setSVGObject(e27, t2, n2), t2.set(r2);
  }
};
i(lo, `ownDefaults`, {
  uniformScaling: true,
  uniScaleKey: `shiftKey`,
  centeredScaling: false,
  centeredRotation: false,
  centeredKey: `altKey`,
  altActionKey: `shiftKey`,
  selection: true,
  selectionKey: `shiftKey`,
  selectionColor: `rgba(100, 100, 255, 0.3)`,
  selectionDashArray: [],
  selectionBorderColor: `rgba(255, 255, 255, 0.3)`,
  selectionLineWidth: 1,
  selectionFullyContained: false,
  hoverCursor: `move`,
  moveCursor: `move`,
  defaultCursor: `default`,
  freeDrawingCursor: `crosshair`,
  notAllowedCursor: `not-allowed`,
  perPixelTargetFind: false,
  targetFindTolerance: 0,
  skipTargetFind: false,
  stopContextMenu: true,
  fireRightClick: true,
  fireMiddleClick: true,
  enablePointerEvents: false,
  containerClass: `canvas-container`,
  preserveObjectStacking: true
});
var uo = class {
  constructor(e27) {
    i(this, `targets`, []), i(this, `__disposer`, void 0);
    let t2 = () => {
      let {
        hiddenTextarea: t3
      } = e27.getActiveObject() || {};
      t3 && t3.focus();
    }, n2 = e27.upperCanvasEl;
    n2.addEventListener(`click`, t2), this.__disposer = () => n2.removeEventListener(`click`, t2);
  }
  exitTextEditing() {
    this.target = void 0, this.targets.forEach((e27) => {
      e27.isEditing && e27.exitEditing();
    });
  }
  add(e27) {
    this.targets.push(e27);
  }
  remove(e27) {
    this.unregister(e27), xe(this.targets, e27);
  }
  register(e27) {
    this.target = e27;
  }
  unregister(e27) {
    e27 === this.target && (this.target = void 0);
  }
  onMouseMove(e27) {
    var t2;
    (t2 = this.target) != null && t2.isEditing && this.target.updateSelectionOnMouseMove(e27);
  }
  clear() {
    this.targets = [], this.target = void 0;
  }
  dispose() {
    this.clear(), this.__disposer(), delete this.__disposer;
  }
};
var X = {
  passive: false
};
var fo = (e27, t2) => ({
  viewportPoint: e27.getViewportPoint(t2),
  scenePoint: e27.getScenePoint(t2)
});
var po = (e27, ...t2) => e27.addEventListener(...t2);
var Z = (e27, ...t2) => e27.removeEventListener(...t2);
var mo = {
  mouse: {
    in: `over`,
    out: `out`,
    targetIn: `mouseover`,
    targetOut: `mouseout`,
    canvasIn: `mouse:over`,
    canvasOut: `mouse:out`
  },
  drag: {
    in: `enter`,
    out: `leave`,
    targetIn: `dragenter`,
    targetOut: `dragleave`,
    canvasIn: `drag:enter`,
    canvasOut: `drag:leave`
  }
};
var ho = class extends lo {
  constructor(e27, t2 = {}) {
    super(e27, t2), i(this, `_isClick`, void 0), i(this, `textEditingManager`, new uo(this)), [`_onMouseDown`, `_onTouchStart`, `_onMouseMove`, `_onMouseUp`, `_onTouchEnd`, `_onResize`, `_onMouseWheel`, `_onMouseOut`, `_onMouseEnter`, `_onContextMenu`, `_onClick`, `_onDragStart`, `_onDragEnd`, `_onDragProgress`, `_onDragOver`, `_onDragEnter`, `_onDragLeave`, `_onDrop`].forEach((e28) => {
      this[e28] = this[e28].bind(this);
    }), this.addOrRemove(po);
  }
  _getEventPrefix() {
    return this.enablePointerEvents ? `pointer` : `mouse`;
  }
  addOrRemove(e27, t2 = false) {
    let n2 = this.upperCanvasEl, r2 = this._getEventPrefix();
    e27(st(n2), `resize`, this._onResize), e27(n2, r2 + `down`, this._onMouseDown), e27(n2, `${r2}move`, this._onMouseMove, X), e27(n2, `${r2}out`, this._onMouseOut), e27(n2, `${r2}enter`, this._onMouseEnter), e27(n2, `wheel`, this._onMouseWheel, {
      passive: false
    }), e27(n2, `contextmenu`, this._onContextMenu), t2 || (e27(n2, `click`, this._onClick), e27(n2, `dblclick`, this._onClick)), e27(n2, `dragstart`, this._onDragStart), e27(n2, `dragend`, this._onDragEnd), e27(n2, `dragover`, this._onDragOver), e27(n2, `dragenter`, this._onDragEnter), e27(n2, `dragleave`, this._onDragLeave), e27(n2, `drop`, this._onDrop), this.enablePointerEvents || e27(n2, `touchstart`, this._onTouchStart, X);
  }
  removeListeners() {
    this.addOrRemove(Z);
    let e27 = this._getEventPrefix(), t2 = H(this.upperCanvasEl);
    Z(t2, `${e27}up`, this._onMouseUp), Z(t2, `touchend`, this._onTouchEnd, X), Z(t2, `${e27}move`, this._onMouseMove, X), Z(t2, `touchmove`, this._onMouseMove, X), clearTimeout(this._willAddMouseDown);
  }
  _onMouseWheel(e27) {
    this._cacheTransformEventData(e27), this._handleEvent(e27, `wheel`), this._resetTransformEventData();
  }
  _onMouseOut(e27) {
    let t2 = this._hoveredTarget, n2 = __spreadValues({
      e: e27
    }, fo(this, e27));
    this.fire(`mouse:out`, __spreadProps(__spreadValues({}, n2), {
      target: t2
    })), this._hoveredTarget = void 0, t2 && t2.fire(`mouseout`, __spreadValues({}, n2)), this._hoveredTargets.forEach((e28) => {
      this.fire(`mouse:out`, __spreadProps(__spreadValues({}, n2), {
        target: e28
      })), e28 && e28.fire(`mouseout`, __spreadValues({}, n2));
    }), this._hoveredTargets = [];
  }
  _onMouseEnter(e27) {
    let {
      target: t2
    } = this.findTarget(e27);
    this._currentTransform || t2 || (this.fire(`mouse:over`, __spreadValues({
      e: e27
    }, fo(this, e27))), this._hoveredTarget = void 0, this._hoveredTargets = []);
  }
  _onDragStart(e27) {
    this._isClick = false;
    let t2 = this.getActiveObject();
    if (t2 && t2.onDragStart(e27)) {
      this._dragSource = t2;
      let n2 = {
        e: e27,
        target: t2
      };
      this.fire(`dragstart`, n2), t2.fire(`dragstart`, n2), po(this.upperCanvasEl, `drag`, this._onDragProgress);
      return;
    }
    Ct(e27);
  }
  _renderDragEffects(e27, t2, n2) {
    let r2 = false, i2 = this._dropTarget;
    i2 && i2 !== t2 && i2 !== n2 && (i2.clearContextTop(), r2 = true), t2 == null || t2.clearContextTop(), n2 !== t2 && (n2 == null || n2.clearContextTop());
    let a2 = this.contextTop;
    a2.save(), a2.transform(...this.viewportTransform), t2 && (a2.save(), t2.transform(a2), t2.renderDragSourceEffect(e27), a2.restore(), r2 = true), n2 && (a2.save(), n2.transform(a2), n2.renderDropTargetEffect(e27), a2.restore(), r2 = true), a2.restore(), r2 && (this.contextTopDirty = true);
  }
  _onDragEnd(e27) {
    let {
      currentSubTargets: t2
    } = this.findTarget(e27), n2 = !!e27.dataTransfer && e27.dataTransfer.dropEffect !== `none`, r2 = n2 ? this._activeObject : void 0, i2 = {
      e: e27,
      target: this._dragSource,
      subTargets: t2,
      dragSource: this._dragSource,
      didDrop: n2,
      dropTarget: r2
    };
    Z(this.upperCanvasEl, `drag`, this._onDragProgress), this.fire(`dragend`, i2), this._dragSource && this._dragSource.fire(`dragend`, i2), delete this._dragSource, this._onMouseUp(e27);
  }
  _onDragProgress(e27) {
    let t2 = {
      e: e27,
      target: this._dragSource,
      dragSource: this._dragSource,
      dropTarget: this._draggedoverTarget
    };
    this.fire(`drag`, t2), this._dragSource && this._dragSource.fire(`drag`, t2);
  }
  _onDragOver(e27) {
    let t2 = `dragover`, {
      currentContainer: n2,
      currentSubTargets: r2
    } = this.findTarget(e27), i2 = this._dragSource, a2 = {
      e: e27,
      target: n2,
      subTargets: r2,
      dragSource: i2,
      canDrop: false,
      dropTarget: void 0
    }, o2;
    this.fire(t2, a2), this._fireEnterLeaveEvents(e27, n2, a2), n2 && (n2.canDrop(e27) && (o2 = n2), n2.fire(t2, a2));
    for (let n3 = 0; n3 < r2.length; n3++) {
      let i3 = r2[n3];
      i3.canDrop(e27) && (o2 = i3), i3.fire(t2, a2);
    }
    this._renderDragEffects(e27, i2, o2), this._dropTarget = o2;
  }
  _onDragEnter(e27) {
    let {
      currentContainer: t2,
      currentSubTargets: n2
    } = this.findTarget(e27), r2 = {
      e: e27,
      target: t2,
      subTargets: n2,
      dragSource: this._dragSource
    };
    this.fire(`dragenter`, r2), this._fireEnterLeaveEvents(e27, t2, r2);
  }
  _onDragLeave(e27) {
    let {
      currentSubTargets: t2
    } = this.findTarget(e27), n2 = {
      e: e27,
      target: this._draggedoverTarget,
      subTargets: t2,
      dragSource: this._dragSource
    };
    this.fire(`dragleave`, n2), this._fireEnterLeaveEvents(e27, void 0, n2), this._renderDragEffects(e27, this._dragSource), this._dropTarget = void 0, this._hoveredTargets = [];
  }
  _onDrop(e27) {
    let {
      currentContainer: t2,
      currentSubTargets: n2
    } = this.findTarget(e27), r2 = this._basicEventHandler(`drop:before`, __spreadValues({
      e: e27,
      target: t2,
      subTargets: n2,
      dragSource: this._dragSource
    }, fo(this, e27)));
    r2.didDrop = false, r2.dropTarget = void 0, this._basicEventHandler(`drop`, r2), this.fire(`drop:after`, r2);
  }
  _onContextMenu(e27) {
    let {
      target: t2,
      subTargets: n2
    } = this.findTarget(e27), r2 = this._basicEventHandler(`contextmenu:before`, {
      e: e27,
      target: t2,
      subTargets: n2
    });
    return this.stopContextMenu && Ct(e27), this._basicEventHandler(`contextmenu`, r2), false;
  }
  _onClick(e27) {
    let t2 = e27.detail;
    t2 > 3 || t2 < 2 || (this._cacheTransformEventData(e27), t2 == 2 && e27.type === `dblclick` && this._handleEvent(e27, `dblclick`), t2 == 3 && this._handleEvent(e27, `tripleclick`), this._resetTransformEventData());
  }
  fireEventFromPointerEvent(e27, t2, n2, r2 = {}) {
    this._cacheTransformEventData(e27);
    let {
      target: i2,
      subTargets: a2
    } = this.findTarget(e27), o2 = __spreadValues(__spreadProps(__spreadValues({
      e: e27,
      target: i2,
      subTargets: a2
    }, fo(this, e27)), {
      transform: this._currentTransform
    }), r2);
    this.fire(t2, o2), i2 && i2.fire(n2, o2);
    for (let e28 = 0; e28 < a2.length; e28++) a2[e28] !== i2 && a2[e28].fire(n2, o2);
    this._resetTransformEventData();
  }
  getPointerId(e27) {
    let t2 = e27.changedTouches;
    return t2 ? t2[0] && t2[0].identifier : this.enablePointerEvents ? e27.pointerId : -1;
  }
  _isMainEvent(e27) {
    return true === e27.isPrimary || false !== e27.isPrimary && (e27.type === `touchend` && e27.touches.length === 0 || !e27.changedTouches || e27.changedTouches[0].identifier === this.mainTouchId);
  }
  _onTouchStart(e27) {
    this._cacheTransformEventData(e27);
    let t2 = !this.allowTouchScrolling, n2 = this._activeObject;
    this.mainTouchId === void 0 && (this.mainTouchId = this.getPointerId(e27)), this.__onMouseDown(e27);
    let {
      target: r2
    } = this.findTarget(e27);
    (this.isDrawingMode || n2 && r2 === n2) && (t2 = true), t2 && e27.preventDefault();
    let i2 = this.upperCanvasEl, a2 = this._getEventPrefix(), o2 = H(i2);
    po(o2, `touchend`, this._onTouchEnd, X), t2 && po(o2, `touchmove`, this._onMouseMove, X), Z(i2, `${a2}down`, this._onMouseDown), this._resetTransformEventData();
  }
  _onMouseDown(e27) {
    this._cacheTransformEventData(e27), this.__onMouseDown(e27);
    let t2 = this.upperCanvasEl, n2 = this._getEventPrefix();
    Z(t2, `${n2}move`, this._onMouseMove, X);
    let r2 = H(t2);
    po(r2, `${n2}up`, this._onMouseUp), po(r2, `${n2}move`, this._onMouseMove, X), this._resetTransformEventData();
  }
  _onTouchEnd(e27) {
    if (e27.touches.length > 0) return;
    this._cacheTransformEventData(e27), this.__onMouseUp(e27), this._resetTransformEventData(), delete this.mainTouchId;
    let t2 = this._getEventPrefix(), n2 = H(this.upperCanvasEl);
    Z(n2, `touchend`, this._onTouchEnd, X), Z(n2, `touchmove`, this._onMouseMove, X), this._willAddMouseDown && clearTimeout(this._willAddMouseDown), this._willAddMouseDown = setTimeout(() => {
      po(this.upperCanvasEl, `${t2}down`, this._onMouseDown), this._willAddMouseDown = 0;
    }, 400);
  }
  _onMouseUp(e27) {
    this._cacheTransformEventData(e27), this.__onMouseUp(e27);
    let t2 = this.upperCanvasEl, n2 = this._getEventPrefix();
    if (this._isMainEvent(e27)) {
      let e28 = H(this.upperCanvasEl);
      Z(e28, `${n2}up`, this._onMouseUp), Z(e28, `${n2}move`, this._onMouseMove, X), po(t2, `${n2}move`, this._onMouseMove, X);
    }
    this._resetTransformEventData();
  }
  _onMouseMove(e27) {
    this._cacheTransformEventData(e27);
    let t2 = this.getActiveObject();
    !this.allowTouchScrolling && (!t2 || !t2.shouldStartDragging(e27)) && e27.preventDefault && e27.preventDefault(), this.__onMouseMove(e27), this._resetTransformEventData();
  }
  _onResize() {
    this.calcOffset(), this._resetTransformEventData();
  }
  _shouldRender(e27) {
    let t2 = this.getActiveObject();
    return !!t2 != !!e27 || t2 && e27 && t2 !== e27;
  }
  __onMouseUp(e27) {
    var t2;
    this._handleEvent(e27, `up:before`);
    let n2 = this._currentTransform, r2 = this._isClick, {
      target: i2
    } = this.findTarget(e27), {
      button: a2
    } = e27;
    if (a2) return void ((this.fireMiddleClick && a2 === 1 || this.fireRightClick && a2 === 2) && this._handleEvent(e27, `up`));
    if (this.isDrawingMode && this._isCurrentlyDrawing) return void this._onMouseUpInDrawingMode(e27);
    if (!this._isMainEvent(e27)) return;
    let o2, s2, c2 = false;
    if (n2 && (this._finalizeCurrentTransform(e27), c2 = n2.actionPerformed), !r2) {
      let t3 = i2 === this._activeObject;
      this.handleSelection(e27), c2 || (c2 = this._shouldRender(i2) || !t3 && i2 === this._activeObject);
    }
    if (i2) {
      let {
        key: t3,
        control: r3
      } = i2.findControl(this.getViewportPoint(e27), St(e27)) || {};
      if (s2 = t3, i2.selectable && i2 !== this._activeObject && i2.activeOn === `up`) this.setActiveObject(i2, e27), c2 = true;
      else if (r3) {
        let t4 = r3.getMouseUpHandler(e27, i2, r3);
        t4 && (o2 = this.getScenePoint(e27), t4.call(r3, e27, n2, o2.x, o2.y));
      }
      i2.isMoving = false;
    }
    if (n2 && (n2.target !== i2 || n2.corner !== s2)) {
      let t3 = n2.target && n2.target.controls[n2.corner], r3 = t3 && t3.getMouseUpHandler(e27, n2.target, t3);
      o2 = o2 || this.getScenePoint(e27), r3 && r3.call(t3, e27, n2, o2.x, o2.y);
    }
    this._setCursorFromEvent(e27, i2), this._handleEvent(e27, `up`), this._groupSelector = null, this._currentTransform = null, i2 && (i2.__corner = void 0), c2 ? this.requestRenderAll() : r2 || (t2 = this._activeObject) != null && t2.isEditing || this.renderTop();
  }
  _basicEventHandler(e27, t2) {
    let {
      target: n2,
      subTargets: r2 = []
    } = t2;
    this.fire(e27, t2), n2 && n2.fire(e27, t2);
    for (let i2 = 0; i2 < r2.length; i2++) r2[i2] !== n2 && r2[i2].fire(e27, t2);
    return t2;
  }
  _handleEvent(e27, t2, n2) {
    let {
      target: r2,
      subTargets: i2
    } = this.findTarget(e27), a2 = __spreadValues(__spreadProps(__spreadValues({
      e: e27,
      target: r2,
      subTargets: i2
    }, fo(this, e27)), {
      transform: this._currentTransform
    }), t2 === `down:before` || t2 === `down` ? n2 : {});
    t2 !== `up:before` && t2 !== `up` || (a2.isClick = this._isClick), this.fire(`mouse:${t2}`, a2), r2 && r2.fire(`mouse${t2}`, a2);
    for (let e28 = 0; e28 < i2.length; e28++) i2[e28] !== r2 && i2[e28].fire(`mouse${t2}`, a2);
  }
  _onMouseDownInDrawingMode(e27) {
    this._isCurrentlyDrawing = true, this.getActiveObject() && (this.discardActiveObject(e27), this.requestRenderAll());
    let t2 = this.getScenePoint(e27);
    this.freeDrawingBrush && this.freeDrawingBrush.onMouseDown(t2, {
      e: e27,
      pointer: t2
    }), this._handleEvent(e27, `down`, {
      alreadySelected: false
    });
  }
  _onMouseMoveInDrawingMode(e27) {
    if (this._isCurrentlyDrawing) {
      let t2 = this.getScenePoint(e27);
      this.freeDrawingBrush && this.freeDrawingBrush.onMouseMove(t2, {
        e: e27,
        pointer: t2
      });
    }
    this.setCursor(this.freeDrawingCursor), this._handleEvent(e27, `move`);
  }
  _onMouseUpInDrawingMode(e27) {
    let t2 = this.getScenePoint(e27);
    this.freeDrawingBrush ? this._isCurrentlyDrawing = !!this.freeDrawingBrush.onMouseUp({
      e: e27,
      pointer: t2
    }) : this._isCurrentlyDrawing = false, this._handleEvent(e27, `up`);
  }
  __onMouseDown(e27) {
    this._isClick = true, this._handleEvent(e27, `down:before`);
    let {
      target: t2
    } = this.findTarget(e27), n2 = !!t2 && t2 === this._activeObject, {
      button: r2
    } = e27;
    if (r2) return void ((this.fireMiddleClick && r2 === 1 || this.fireRightClick && r2 === 2) && this._handleEvent(e27, `down`, {
      alreadySelected: n2
    }));
    if (this.isDrawingMode) return void this._onMouseDownInDrawingMode(e27);
    if (!this._isMainEvent(e27) || this._currentTransform) return;
    let i2 = this._shouldRender(t2), a2 = false;
    if (this.handleMultiSelection(e27, t2) ? (t2 = this._activeObject, a2 = true, i2 = true) : this._shouldClearSelection(e27, t2) && this.discardActiveObject(e27), this.selection && (!t2 || !t2.selectable && !t2.isEditing && t2 !== this._activeObject)) {
      let t3 = this.getScenePoint(e27);
      this._groupSelector = {
        x: t3.x,
        y: t3.y,
        deltaY: 0,
        deltaX: 0
      };
    }
    if (n2 = !!t2 && t2 === this._activeObject, t2) {
      t2.selectable && t2.activeOn === `down` && this.setActiveObject(t2, e27);
      let r3 = t2.findControl(this.getViewportPoint(e27), St(e27));
      if (t2 === this._activeObject && (r3 || !a2)) {
        this._setupCurrentTransform(e27, t2, n2);
        let i3 = r3 ? r3.control : void 0, a3 = this.getScenePoint(e27), o2 = i3 && i3.getMouseDownHandler(e27, t2, i3);
        o2 && o2.call(i3, e27, this._currentTransform, a3.x, a3.y);
      }
    }
    i2 && (this._objectsToRender = void 0), this._handleEvent(e27, `down`, {
      alreadySelected: n2
    }), i2 && this.requestRenderAll();
  }
  _resetTransformEventData() {
    this._targetInfo = this._viewportPoint = this._scenePoint = void 0;
  }
  _cacheTransformEventData(e27) {
    this._resetTransformEventData(), this._viewportPoint = this.getViewportPoint(e27), this._scenePoint = Mt(this._viewportPoint, void 0, this.viewportTransform), this._targetInfo = this.findTarget(e27), this._currentTransform && (this._targetInfo.target = this._currentTransform.target);
  }
  __onMouseMove(e27) {
    if (this._isClick = false, this._handleEvent(e27, `move:before`), this.isDrawingMode) return void this._onMouseMoveInDrawingMode(e27);
    if (!this._isMainEvent(e27)) return;
    let t2 = this._groupSelector;
    if (t2) {
      let n2 = this.getScenePoint(e27);
      t2.deltaX = n2.x - t2.x, t2.deltaY = n2.y - t2.y, this.renderTop();
    } else if (this._currentTransform) this._transformObject(e27);
    else {
      let {
        target: t3
      } = this.findTarget(e27);
      this._setCursorFromEvent(e27, t3), this._fireOverOutEvents(e27, t3);
    }
    this.textEditingManager.onMouseMove(e27), this._handleEvent(e27, `move`);
  }
  _fireOverOutEvents(e27, t2) {
    let {
      _hoveredTarget: n2,
      _hoveredTargets: r2
    } = this, {
      subTargets: i2,
      currentTarget: a2
    } = this.findTarget(e27), o2 = Math.max(r2.length, i2.length);
    this.fireSyntheticInOutEvents(`mouse`, {
      e: e27,
      target: t2,
      oldTarget: n2,
      actualTarget: a2,
      oldActualTarget: this._hoveredActualTarget,
      fireCanvas: true
    });
    for (let a3 = 0; a3 < o2; a3++) i2[a3] === t2 || r2[a3] && r2[a3] === n2 || this.fireSyntheticInOutEvents(`mouse`, {
      e: e27,
      target: i2[a3],
      oldTarget: r2[a3]
    });
    this._hoveredActualTarget = a2, this._hoveredTarget = t2, this._hoveredTargets = i2;
  }
  _fireEnterLeaveEvents(e27, t2, n2) {
    let r2 = this._draggedoverTarget, i2 = this._hoveredTargets, {
      subTargets: a2
    } = this.findTarget(e27), o2 = Math.max(i2.length, a2.length);
    this.fireSyntheticInOutEvents(`drag`, __spreadProps(__spreadValues({}, n2), {
      target: t2,
      oldTarget: r2,
      fireCanvas: true
    }));
    for (let e28 = 0; e28 < o2; e28++) this.fireSyntheticInOutEvents(`drag`, __spreadProps(__spreadValues({}, n2), {
      target: a2[e28],
      oldTarget: i2[e28]
    }));
    this._draggedoverTarget = t2;
  }
  fireSyntheticInOutEvents(e27, _a2) {
    var _b = _a2, {
      target: t2,
      oldTarget: n2,
      actualTarget: r2,
      oldActualTarget: i2,
      fireCanvas: a2,
      e: o2
    } = _b, s2 = __objRest(_b, [
      "target",
      "oldTarget",
      "actualTarget",
      "oldActualTarget",
      "fireCanvas",
      "e"
    ]);
    let {
      targetIn: c2,
      targetOut: l2,
      canvasIn: u2,
      canvasOut: d2
    } = mo[e27], f2 = n2 !== t2, p2 = i2 !== r2, m = t2 && f2, h2 = r2 && p2, g2 = n2 && f2, _2 = i2 && p2, v2 = __spreadValues(__spreadProps(__spreadValues({}, s2), {
      e: o2
    }), fo(this, o2)), y3 = __spreadProps(__spreadValues({}, v2), {
      target: n2,
      nextTarget: t2,
      actualTarget: i2,
      nextActualTarget: r2
    });
    (g2 || _2) && a2 && this.fire(d2, y3), g2 && n2.fire(l2, y3), _2 && n2 !== i2 && i2.fire(l2, y3);
    let b3 = __spreadProps(__spreadValues({}, v2), {
      target: t2,
      previousTarget: n2,
      actualTarget: r2,
      previousActualTarget: i2
    });
    (m || h2) && a2 && this.fire(u2, b3), m && t2.fire(c2, b3), h2 && r2 !== t2 && r2.fire(c2, b3);
  }
  _transformObject(e27) {
    let t2 = this.getScenePoint(e27), n2 = this._currentTransform, r2 = n2.target, i2 = r2.group ? Mt(t2, void 0, r2.group.calcTransformMatrix()) : t2;
    n2.shiftKey = e27.shiftKey, n2.altKey = !!this.centeredKey && e27[this.centeredKey], this._performTransformAction(e27, n2, i2), n2.actionPerformed && this.requestRenderAll();
  }
  _performTransformAction(e27, t2, n2) {
    let {
      action: r2,
      actionHandler: i2,
      target: a2
    } = t2, o2 = !!i2 && i2(e27, t2, n2.x, n2.y);
    o2 && a2.setCoords(), r2 === `drag` && o2 && (t2.target.isMoving = true, this.setCursor(t2.target.moveCursor || this.moveCursor)), t2.actionPerformed = t2.actionPerformed || o2;
  }
  _setCursorFromEvent(e27, t2) {
    if (!t2) return void this.setCursor(this.defaultCursor);
    let n2 = t2.hoverCursor || this.hoverCursor, r2 = at(this._activeObject) ? this._activeObject : null, i2 = (!r2 || t2.group !== r2) && t2.findControl(this.getViewportPoint(e27));
    if (i2) {
      let {
        control: n3,
        coord: r3
      } = i2;
      this.setCursor(n3.cursorStyleHandler(e27, n3, t2, r3));
    } else {
      if (t2.subTargetCheck) {
        let {
          subTargets: t3
        } = this.findTarget(e27);
        t3.concat().reverse().forEach((e28) => {
          n2 = e28.hoverCursor || n2;
        });
      }
      this.setCursor(n2);
    }
  }
  handleMultiSelection(e27, t2) {
    let n2 = this._activeObject, r2 = at(n2);
    if (n2 && this._isSelectionKeyPressed(e27) && this.selection && t2 && t2.selectable && (n2 !== t2 || r2) && (r2 || !t2.isDescendantOf(n2) && !n2.isDescendantOf(t2)) && !t2.onSelect({
      e: e27
    }) && !n2.getActiveControl()) {
      if (r2) {
        let r3 = n2.getObjects(), i2 = [];
        if (t2 === n2) {
          let n3 = this.getScenePoint(e27), a2 = this.searchPossibleTargets(r3, n3);
          if (a2.target ? (t2 = a2.target, i2 = a2.subTargets) : (a2 = this.searchPossibleTargets(this._objects, n3), t2 = a2.target, i2 = a2.subTargets), !t2 || !t2.selectable) return false;
        }
        t2.group === n2 ? (n2.remove(t2), this._hoveredTarget = t2, this._hoveredTargets = i2, n2.size() === 1 && this._setActiveObject(n2.item(0), e27)) : (n2.multiSelectAdd(t2), this._hoveredTarget = n2, this._hoveredTargets = i2), this._fireSelectionEvents(r3, e27);
      } else {
        n2.isEditing && n2.exitEditing();
        let r3 = new (M.getClass(`ActiveSelection`))([], {
          canvas: this
        });
        r3.multiSelectAdd(n2, t2), this._hoveredTarget = r3, this._setActiveObject(r3, e27), this._fireSelectionEvents([n2], e27);
      }
      return true;
    }
    return false;
  }
  handleSelection(e27) {
    if (!this.selection || !this._groupSelector) return false;
    let {
      x: t2,
      y: n2,
      deltaX: r2,
      deltaY: i2
    } = this._groupSelector, a2 = new N(t2, n2), o2 = a2.add(new N(r2, i2)), s2 = a2.min(o2), c2 = a2.max(o2).subtract(s2), l2 = this.collectObjects({
      left: s2.x,
      top: s2.y,
      width: c2.x,
      height: c2.y
    }, {
      includeIntersecting: !this.selectionFullyContained
    }), u2 = a2.eq(o2) ? l2[0] ? [l2[0]] : [] : l2.length > 1 ? l2.filter((t3) => !t3.onSelect({
      e: e27
    })).reverse() : l2;
    if (u2.length === 1) this.setActiveObject(u2[0], e27);
    else if (u2.length > 1) {
      let t3 = M.getClass(`ActiveSelection`);
      this.setActiveObject(new t3(u2, {
        canvas: this
      }), e27);
    }
    return this._groupSelector = null, true;
  }
  toCanvasElement(e27 = 1, t2) {
    let {
      upper: n2
    } = this.elements;
    n2.ctx = void 0;
    let r2 = super.toCanvasElement(e27, t2);
    return n2.ctx = n2.el.getContext(`2d`), r2;
  }
  clear() {
    this.textEditingManager.clear(), super.clear();
  }
  destroy() {
    this.removeListeners(), this.textEditingManager.dispose(), super.destroy();
  }
};
var go = {
  x1: 0,
  y1: 0,
  x2: 0,
  y2: 0
};
var _o = __spreadProps(__spreadValues({}, go), {
  r1: 0,
  r2: 0
});
var vo = (e27, t2) => isNaN(e27) && typeof t2 == `number` ? t2 : e27;
function yo(e27) {
  return e27 && /%$/.test(e27) && Number.isFinite(parseFloat(e27));
}
function bo(e27, t2) {
  return Vn(0, vo(typeof e27 == `number` ? e27 : typeof e27 == `string` ? parseFloat(e27) / (yo(e27) ? 100 : 1) : NaN, t2), 1);
}
var xo = /\s*;\s*/;
var So = /\s*:\s*/;
function Co(e27, t2) {
  let n2, r2, i2 = e27.getAttribute(`style`);
  if (i2) {
    let e28 = i2.split(xo);
    e28[e28.length - 1] === `` && e28.pop();
    for (let t3 = e28.length; t3--; ) {
      let [i3, a3] = e28[t3].split(So).map((e29) => e29.trim());
      i3 === `stop-color` ? n2 = a3 : i3 === `stop-opacity` && (r2 = a3);
    }
  }
  n2 = n2 || e27.getAttribute(`stop-color`) || `rgb(0,0,0)`, r2 = vo(parseFloat(r2 || e27.getAttribute(`stop-opacity`) || ``), 1);
  let a2 = new G(n2);
  return a2.setAlpha(a2.getAlpha() * r2 * t2), {
    offset: bo(e27.getAttribute(`offset`), 0),
    color: a2.toRgba()
  };
}
function wo(e27, t2) {
  let n2 = [], r2 = e27.getElementsByTagName(`stop`), i2 = bo(t2, 1);
  for (let e28 = r2.length; e28--; ) n2.push(Co(r2[e28], i2));
  return n2;
}
function To(e27) {
  return e27.nodeName === `linearGradient` || e27.nodeName === `LINEARGRADIENT` ? `linear` : `radial`;
}
function Eo(e27) {
  return e27.getAttribute(`gradientUnits`) === `userSpaceOnUse` ? `pixels` : `percentage`;
}
function Do(e27, t2) {
  return e27.getAttribute(t2);
}
function Oo(e27, t2) {
  return function(e28, {
    width: t3,
    height: n2,
    gradientUnits: r2
  }) {
    let i2;
    return Object.entries(e28).reduce((e29, [a2, o2]) => {
      if (o2 === `Infinity`) i2 = 1;
      else if (o2 === `-Infinity`) i2 = 0;
      else {
        let e30 = typeof o2 == `string`;
        i2 = e30 ? parseFloat(o2) : o2, e30 && yo(o2) && (i2 *= 0.01, r2 === `pixels` && (a2 !== `x1` && a2 !== `x2` && a2 !== `r2` || (i2 *= t3), a2 !== `y1` && a2 !== `y2` || (i2 *= n2)));
      }
      return e29[a2] = i2, e29;
    }, {});
  }(To(e27) === `linear` ? function(e28) {
    return {
      x1: Do(e28, `x1`) || 0,
      y1: Do(e28, `y1`) || 0,
      x2: Do(e28, `x2`) || `100%`,
      y2: Do(e28, `y2`) || 0
    };
  }(e27) : function(e28) {
    return {
      x1: Do(e28, `fx`) || Do(e28, `cx`) || `50%`,
      y1: Do(e28, `fy`) || Do(e28, `cy`) || `50%`,
      r1: 0,
      x2: Do(e28, `cx`) || `50%`,
      y2: Do(e28, `cy`) || `50%`,
      r2: Do(e28, `r`) || `50%`
    };
  }(e27), __spreadProps(__spreadValues({}, t2), {
    gradientUnits: Eo(e27)
  }));
}
var ko = class {
  constructor(e27) {
    let {
      type: t2 = `linear`,
      gradientUnits: n2 = `pixels`,
      coords: r2 = {},
      colorStops: i2 = [],
      offsetX: a2 = 0,
      offsetY: o2 = 0,
      gradientTransform: s2,
      id: c2
    } = e27 || {};
    Object.assign(this, {
      type: t2,
      gradientUnits: n2,
      coords: __spreadValues(__spreadValues({}, t2 === `radial` ? _o : go), r2),
      colorStops: i2,
      offsetX: a2,
      offsetY: o2,
      gradientTransform: s2,
      id: c2 ? `${c2}_${je()}` : je()
    });
  }
  addColorStop(e27) {
    for (let t2 in e27) this.colorStops.push({
      offset: parseFloat(t2),
      color: e27[t2]
    });
    return this;
  }
  toObject(e27) {
    return __spreadProps(__spreadValues({}, et(this, e27)), {
      type: this.type,
      coords: __spreadValues({}, this.coords),
      colorStops: this.colorStops.map((e28) => __spreadValues({}, e28)),
      offsetX: this.offsetX,
      offsetY: this.offsetY,
      gradientUnits: this.gradientUnits,
      gradientTransform: this.gradientTransform ? [...this.gradientTransform] : void 0
    });
  }
  toSVG(e27, {
    additionalTransform: t2
  } = {}) {
    let n2 = [], r2 = this.gradientTransform ? this.gradientTransform.concat() : T.concat(), i2 = this.gradientUnits === `pixels` ? `userSpaceOnUse` : `objectBoundingBox`, a2 = this.colorStops.map((e28) => __spreadValues({}, e28)).sort((e28, t3) => e28.offset - t3.offset), o2 = -this.offsetX, s2 = -this.offsetY;
    var c2;
    i2 === `objectBoundingBox` ? (o2 /= e27.width, s2 /= e27.height) : (o2 += e27.width / 2, s2 += e27.height / 2), (c2 = e27) && typeof c2._renderPathCommands == `function` && this.gradientUnits !== `percentage` && (o2 -= e27.pathOffset.x, s2 -= e27.pathOffset.y), r2[4] -= o2, r2[5] -= s2;
    let l2 = [`id="SVGID_${U(String(this.id))}"`, `gradientUnits="${i2}"`, `gradientTransform="${t2 ? t2 + ` ` : ``}${nt(r2)}"`, ``].join(` `), u2 = (e28) => parseFloat(String(e28));
    if (this.type === `linear`) {
      let {
        x1: e28,
        y1: t3,
        x2: r3,
        y2: i3
      } = this.coords, a3 = u2(e28), o3 = u2(t3), s3 = u2(r3), c3 = u2(i3);
      n2.push(`<linearGradient `, l2, ` x1="`, a3, `" y1="`, o3, `" x2="`, s3, `" y2="`, c3, `">
`);
    } else if (this.type === `radial`) {
      let {
        x1: e28,
        y1: t3,
        x2: r3,
        y2: i3,
        r1: o3,
        r2: s3
      } = this.coords, c3 = u2(e28), d2 = u2(t3), f2 = u2(r3), p2 = u2(i3), m = u2(o3), h2 = u2(s3), g2 = m > h2;
      n2.push(`<radialGradient `, l2, ` cx="`, g2 ? c3 : f2, `" cy="`, g2 ? d2 : p2, `" r="`, g2 ? m : h2, `" fx="`, g2 ? f2 : c3, `" fy="`, g2 ? p2 : d2, `">
`), g2 && (a2.reverse(), a2.forEach((e29) => {
        e29.offset = 1 - e29.offset;
      }));
      let _2 = Math.min(m, h2);
      if (_2 > 0) {
        let e29 = _2 / Math.max(m, h2);
        a2.forEach((t4) => {
          t4.offset += e29 * (1 - t4.offset);
        });
      }
    }
    return a2.forEach(({
      color: e28,
      offset: t3
    }) => {
      let r3 = String(e28), i3 = nn(r3) ? r3 : new G(r3).toRgba();
      n2.push(`<stop offset="${100 * t3}%" style="stop-color:${U(i3)};"/>
`);
    }), n2.push(this.type === `linear` ? `</linearGradient>` : `</radialGradient>`, `
`), n2.join(``);
  }
  toLive(e27) {
    let {
      x1: t2,
      y1: n2,
      x2: r2,
      y2: i2,
      r1: a2,
      r2: o2
    } = this.coords, s2 = this.type === `linear` ? e27.createLinearGradient(t2, n2, r2, i2) : e27.createRadialGradient(t2, n2, a2, r2, i2, o2);
    return this.colorStops.forEach(({
      color: e28,
      offset: t3
    }) => {
      s2.addColorStop(t3, e28);
    }), s2;
  }
  static fromObject(e27) {
    return __async(this, null, function* () {
      let {
        colorStops: t2,
        gradientTransform: n2
      } = e27;
      return new this(__spreadProps(__spreadValues({}, e27), {
        colorStops: t2 ? t2.map((e28) => __spreadValues({}, e28)) : void 0,
        gradientTransform: n2 ? [...n2] : void 0
      }));
    });
  }
  static fromElement(e27, t2, n2) {
    let r2 = Eo(e27), i2 = t2._findCenterFromElement();
    return new this(__spreadValues({
      id: e27.getAttribute(`id`) || void 0,
      type: To(e27),
      coords: Oo(e27, {
        width: n2.viewBoxWidth || n2.width,
        height: n2.viewBoxHeight || n2.height
      }),
      colorStops: wo(e27, n2.opacity),
      gradientUnits: r2,
      gradientTransform: Ki(e27.getAttribute(`gradientTransform`) || ``)
    }, r2 === `pixels` ? {
      offsetX: t2.width / 2 - i2.x,
      offsetY: t2.height / 2 - i2.y
    } : {
      offsetX: 0,
      offsetY: 0
    }));
  }
};
i(ko, `type`, `Gradient`), M.setClass(ko, `gradient`), M.setClass(ko, `linear`), M.setClass(ko, `radial`);
var Ao = class {
  get type() {
    return `pattern`;
  }
  set type(e27) {
    s(`warn`, `Setting type has no effect`, e27);
  }
  constructor(e27) {
    i(this, `repeat`, `repeat`), i(this, `offsetX`, 0), i(this, `offsetY`, 0), i(this, `crossOrigin`, ``), this.id = je(), Object.assign(this, e27);
  }
  isImageSource() {
    return !!this.source && typeof this.source.src == `string`;
  }
  isCanvasSource() {
    return !!this.source && !!this.source.toDataURL;
  }
  sourceToString() {
    return this.isImageSource() ? this.source.src : this.isCanvasSource() ? this.source.toDataURL() : ``;
  }
  toLive(e27) {
    return this.source && (!this.isImageSource() || this.source.complete && this.source.naturalWidth !== 0 && this.source.naturalHeight !== 0) ? e27.createPattern(this.source, this.repeat) : null;
  }
  toObject(e27 = []) {
    let {
      repeat: t2,
      crossOrigin: n2
    } = this;
    return __spreadProps(__spreadValues({}, et(this, e27)), {
      type: `pattern`,
      source: this.sourceToString(),
      repeat: t2,
      crossOrigin: n2,
      offsetX: B(this.offsetX, o.NUM_FRACTION_DIGITS),
      offsetY: B(this.offsetY, o.NUM_FRACTION_DIGITS),
      patternTransform: this.patternTransform ? [...this.patternTransform] : null
    });
  }
  toSVG({
    width: e27,
    height: t2
  }) {
    let {
      source: n2,
      repeat: r2,
      id: i2
    } = this, a2 = vo(this.offsetX / e27, 0), o2 = vo(this.offsetY / t2, 0), s2 = r2 === `repeat-y` || r2 === `no-repeat` ? 1 + Math.abs(a2 || 0) : vo(n2.width / e27, 0), c2 = r2 === `repeat-x` || r2 === `no-repeat` ? 1 + Math.abs(o2 || 0) : vo(n2.height / t2, 0);
    return [`<pattern id="SVGID_${U(i2)}" x="${a2}" y="${o2}" width="${s2}" height="${c2}">`, `<image x="0" y="0" width="${n2.width}" height="${n2.height}" xlink:href="${U(this.sourceToString())}"></image>`, `</pattern>`, ``].join(`
`);
  }
  static fromObject(_a2, i2) {
    return __async(this, null, function* () {
      var _b = _a2, {
        type: e27,
        source: t2,
        patternTransform: n2
      } = _b, r2 = __objRest(_b, [
        "type",
        "source",
        "patternTransform"
      ]);
      let a2 = yield Ze(t2, __spreadProps(__spreadValues({}, i2), {
        crossOrigin: r2.crossOrigin
      }));
      return new this(__spreadProps(__spreadValues({}, r2), {
        patternTransform: n2 && n2.slice(0),
        source: a2
      }));
    });
  }
};
i(Ao, `type`, `Pattern`), M.setClass(Ao), M.setClass(Ao, `pattern`);
var jo = class {
  constructor(e27) {
    i(this, `color`, `rgb(0, 0, 0)`), i(this, `width`, 1), i(this, `shadow`, null), i(this, `strokeLineCap`, `round`), i(this, `strokeLineJoin`, `round`), i(this, `strokeMiterLimit`, 10), i(this, `strokeDashArray`, null), i(this, `limitedToCanvasSize`, false), this.canvas = e27;
  }
  _setBrushStyles(e27) {
    e27.strokeStyle = this.color, e27.lineWidth = this.width, e27.lineCap = this.strokeLineCap, e27.miterLimit = this.strokeMiterLimit, e27.lineJoin = this.strokeLineJoin, e27.setLineDash(this.strokeDashArray || []);
  }
  _saveAndTransform(e27) {
    let t2 = this.canvas.viewportTransform;
    e27.save(), e27.transform(t2[0], t2[1], t2[2], t2[3], t2[4], t2[5]);
  }
  needsFullRender() {
    return new G(this.color).getAlpha() < 1 || !!this.shadow;
  }
  _setShadow() {
    if (!this.shadow || !this.canvas) return;
    let e27 = this.canvas, t2 = this.shadow, n2 = e27.contextTop, r2 = e27.getZoom() * e27.getRetinaScaling();
    n2.shadowColor = t2.color, n2.shadowBlur = t2.blur * r2, n2.shadowOffsetX = t2.offsetX * r2, n2.shadowOffsetY = t2.offsetY * r2;
  }
  _resetShadow() {
    let e27 = this.canvas.contextTop;
    e27.shadowColor = ``, e27.shadowBlur = e27.shadowOffsetX = e27.shadowOffsetY = 0;
  }
  _isOutSideCanvas(e27) {
    return e27.x < 0 || e27.x > this.canvas.getWidth() || e27.y < 0 || e27.y > this.canvas.getHeight();
  }
};
var Mo = class e13 extends J {
  constructor(t2, _a2 = {}) {
    var _b = _a2, {
      path: n2,
      left: r2,
      top: i2
    } = _b, a2 = __objRest(_b, [
      "path",
      "left",
      "top"
    ]);
    super(), Object.assign(this, e13.ownDefaults), this.setOptions(a2), this._setPath(t2 || [], true), typeof r2 == `number` && this.set(`left`, r2), typeof i2 == `number` && this.set(`top`, i2);
  }
  _setPath(e27, t2) {
    this.path = ba(Array.isArray(e27) ? e27 : La(e27)), this.setBoundingBox(t2);
  }
  _findCenterFromElement() {
    let e27 = this._calcBoundsFromPath();
    return new N(e27.left + e27.width / 2, e27.top + e27.height / 2);
  }
  _renderPathCommands(e27) {
    let t2 = -this.pathOffset.x, n2 = -this.pathOffset.y;
    e27.beginPath();
    for (let r2 of this.path) switch (r2[0]) {
      case `L`:
        e27.lineTo(r2[1] + t2, r2[2] + n2);
        break;
      case `M`:
        e27.moveTo(r2[1] + t2, r2[2] + n2);
        break;
      case `C`:
        e27.bezierCurveTo(r2[1] + t2, r2[2] + n2, r2[3] + t2, r2[4] + n2, r2[5] + t2, r2[6] + n2);
        break;
      case `Q`:
        e27.quadraticCurveTo(r2[1] + t2, r2[2] + n2, r2[3] + t2, r2[4] + n2);
        break;
      case `Z`:
        e27.closePath();
    }
  }
  _render(e27) {
    this._renderPathCommands(e27), this._renderPaintInOrder(e27);
  }
  toString() {
    return `#<Path (${this.complexity()}): { "top": ${this.top}, "left": ${this.left} }>`;
  }
  toObject(e27 = []) {
    return __spreadProps(__spreadValues({}, super.toObject(e27)), {
      path: this.path.map((e28) => e28.slice())
    });
  }
  toDatalessObject(e27 = []) {
    let t2 = this.toObject(e27);
    return this.sourcePath && (delete t2.path, t2.sourcePath = this.sourcePath), t2;
  }
  _toSVG() {
    return [`<path `, `COMMON_PARTS`, `d="${Va(this.path, o.NUM_FRACTION_DIGITS)}" stroke-linecap="round" />
`];
  }
  _getOffsetTransform() {
    let e27 = o.NUM_FRACTION_DIGITS;
    return ` translate(${B(-this.pathOffset.x, e27)}, ${B(-this.pathOffset.y, e27)})`;
  }
  toClipPathSVG(e27) {
    let t2 = this._getOffsetTransform();
    return `	` + this._createBaseClipPathSVGMarkup(this._toSVG(), {
      reviver: e27,
      additionalTransform: t2
    });
  }
  toSVG(e27) {
    let t2 = this._getOffsetTransform();
    return this._createBaseSVGMarkup(this._toSVG(), {
      reviver: e27,
      additionalTransform: t2
    });
  }
  complexity() {
    return this.path.length;
  }
  setDimensions() {
    this.setBoundingBox();
  }
  setBoundingBox(e27) {
    let {
      width: t2,
      height: n2,
      pathOffset: r2
    } = this._calcDimensions();
    this.set({
      width: t2,
      height: n2,
      pathOffset: r2
    }), e27 && this.setPositionByOrigin(r2, `center`, `center`);
  }
  _calcBoundsFromPath() {
    let e27 = [], t2 = 0, n2 = 0, r2 = 0, i2 = 0;
    for (let a2 of this.path) switch (a2[0]) {
      case `L`:
        r2 = a2[1], i2 = a2[2], e27.push({
          x: t2,
          y: n2
        }, {
          x: r2,
          y: i2
        });
        break;
      case `M`:
        r2 = a2[1], i2 = a2[2], t2 = r2, n2 = i2;
        break;
      case `C`:
        e27.push(...va(r2, i2, a2[1], a2[2], a2[3], a2[4], a2[5], a2[6])), r2 = a2[5], i2 = a2[6];
        break;
      case `Q`:
        e27.push(...va(r2, i2, a2[1], a2[2], a2[1], a2[2], a2[3], a2[4])), r2 = a2[3], i2 = a2[4];
        break;
      case `Z`:
        r2 = t2, i2 = n2;
    }
    return wt(e27);
  }
  _calcDimensions() {
    let e27 = this._calcBoundsFromPath();
    return __spreadProps(__spreadValues({}, e27), {
      pathOffset: new N(e27.left + e27.width / 2, e27.top + e27.height / 2)
    });
  }
  static fromObject(e27) {
    return this._fromObject(e27, {
      extraParam: `path`
    });
  }
  static fromElement(e27, t2, n2) {
    return __async(this, null, function* () {
      let _a2 = Zi(e27, this.ATTRIBUTE_NAMES, n2), {
        d: r2
      } = _a2, i2 = __objRest(_a2, [
        "d"
      ]);
      return new this(r2, __spreadProps(__spreadValues(__spreadValues({}, i2), t2), {
        left: void 0,
        top: void 0
      }));
    });
  }
};
i(Mo, `type`, `Path`), i(Mo, `cacheProperties`, [...Un, `path`, `fillRule`]), i(Mo, `ATTRIBUTE_NAMES`, [...ki, `d`]), M.setClass(Mo), M.setSVGClass(Mo);
var No = class e14 extends jo {
  constructor(e27) {
    super(e27), i(this, `decimate`, 0.4), i(this, `drawStraightLine`, false), i(this, `straightLineKey`, `shiftKey`), this._points = [], this._hasStraightLine = false;
  }
  needsFullRender() {
    return super.needsFullRender() || this._hasStraightLine;
  }
  static drawSegment(e27, t2, n2) {
    let r2 = t2.midPointFrom(n2);
    return e27.quadraticCurveTo(t2.x, t2.y, r2.x, r2.y), r2;
  }
  onMouseDown(e27, {
    e: t2
  }) {
    this.canvas._isMainEvent(t2) && (this.drawStraightLine = !!this.straightLineKey && t2[this.straightLineKey], this._prepareForDrawing(e27), this._addPoint(e27), this._render());
  }
  onMouseMove(t2, {
    e: n2
  }) {
    if (this.canvas._isMainEvent(n2) && (this.drawStraightLine = !!this.straightLineKey && n2[this.straightLineKey], (true !== this.limitedToCanvasSize || !this._isOutSideCanvas(t2)) && this._addPoint(t2) && this._points.length > 1)) if (this.needsFullRender()) this.canvas.clearContext(this.canvas.contextTop), this._render();
    else {
      let t3 = this._points, n3 = t3.length, r2 = this.canvas.contextTop;
      this._saveAndTransform(r2), this.oldEnd && (r2.beginPath(), r2.moveTo(this.oldEnd.x, this.oldEnd.y)), this.oldEnd = e14.drawSegment(r2, t3[n3 - 2], t3[n3 - 1]), r2.stroke(), r2.restore();
    }
  }
  onMouseUp({
    e: e27
  }) {
    return !this.canvas._isMainEvent(e27) || (this.drawStraightLine = false, this.oldEnd = void 0, this._finalizeAndAddPath(), false);
  }
  _prepareForDrawing(e27) {
    this._reset(), this._addPoint(e27), this.canvas.contextTop.moveTo(e27.x, e27.y);
  }
  _addPoint(e27) {
    return !(this._points.length > 1 && e27.eq(this._points[this._points.length - 1])) && (this.drawStraightLine && this._points.length > 1 && (this._hasStraightLine = true, this._points.pop()), this._points.push(e27), true);
  }
  _reset() {
    this._points = [], this._setBrushStyles(this.canvas.contextTop), this._setShadow(), this._hasStraightLine = false;
  }
  _render(t2 = this.canvas.contextTop) {
    let n2 = this._points[0], r2 = this._points[1];
    if (this._saveAndTransform(t2), t2.beginPath(), this._points.length === 2 && n2.x === r2.x && n2.y === r2.y) {
      let e27 = this.width / 1e3;
      n2.x -= e27, r2.x += e27;
    }
    t2.moveTo(n2.x, n2.y);
    for (let i2 = 1; i2 < this._points.length; i2++) e14.drawSegment(t2, n2, r2), n2 = this._points[i2], r2 = this._points[i2 + 1];
    t2.lineTo(n2.x, n2.y), t2.stroke(), t2.restore();
  }
  convertPointsToSVGPath(e27) {
    return Ra(e27, this.width / 1e3);
  }
  createPath(e27) {
    let t2 = new Mo(e27, {
      fill: null,
      stroke: this.color,
      strokeWidth: this.width,
      strokeLineCap: this.strokeLineCap,
      strokeMiterLimit: this.strokeMiterLimit,
      strokeLineJoin: this.strokeLineJoin,
      strokeDashArray: this.strokeDashArray
    });
    return this.shadow && (this.shadow.affectStroke = true, t2.shadow = new Bn(this.shadow)), t2;
  }
  decimatePoints(e27, t2) {
    if (e27.length <= 2) return e27;
    let n2, r2 = e27[0], i2 = (t2 / this.canvas.getZoom()) ** 2, a2 = e27.length - 1, o2 = [r2];
    for (let t3 = 1; t3 < a2 - 1; t3++) n2 = (r2.x - e27[t3].x) ** 2 + (r2.y - e27[t3].y) ** 2, n2 >= i2 && (r2 = e27[t3], o2.push(r2));
    return o2.push(e27[a2]), o2;
  }
  _finalizeAndAddPath() {
    this.canvas.contextTop.closePath(), this.decimate && (this._points = this.decimatePoints(this._points, this.decimate));
    let e27 = this.convertPointsToSVGPath(this._points);
    if (function(e28) {
      return Va(e28) === `M 0 0 Q 0 0 0 0 L 0 0`;
    }(e27)) return void this.canvas.requestRenderAll();
    let t2 = this.createPath(e27);
    this.canvas.clearContext(this.canvas.contextTop), this.canvas.fire(`before:path:created`, {
      path: t2
    }), this.canvas.add(t2), this.canvas.requestRenderAll(), t2.setCoords(), this._resetShadow(), this.canvas.fire(`path:created`, {
      path: t2
    });
  }
};
var Po = [`radius`, `startAngle`, `endAngle`, `counterClockwise`];
var Fo = class e15 extends J {
  static getDefaults() {
    return __spreadValues(__spreadValues({}, super.getDefaults()), e15.ownDefaults);
  }
  constructor(t2) {
    super(), Object.assign(this, e15.ownDefaults), this.setOptions(t2);
  }
  _set(e27, t2) {
    return super._set(e27, t2), e27 === `radius` && this.setRadius(t2), this;
  }
  _render(e27) {
    e27.beginPath(), e27.arc(0, 0, this.radius, I(this.startAngle), I(this.endAngle), this.counterClockwise), this._renderPaintInOrder(e27);
  }
  getRadiusX() {
    return this.get(`radius`) * this.get(de);
  }
  getRadiusY() {
    return this.get(`radius`) * this.get(fe);
  }
  setRadius(e27) {
    this.radius = e27, this.set({
      width: 2 * e27,
      height: 2 * e27
    });
  }
  toObject(e27 = []) {
    return super.toObject([...Po, ...e27]);
  }
  _toSVG() {
    let {
      radius: e27,
      startAngle: t2,
      endAngle: n2
    } = this, r2 = (n2 - t2) % 360;
    if (r2 === 0) return [`<circle `, `COMMON_PARTS`, `cx="0" cy="0" `, `r="`, `${U(e27)}`, `" />
`];
    {
      let i2 = I(t2), a2 = I(n2), o2 = Se(i2) * e27, s2 = Ce(i2) * e27, c2 = Se(a2) * e27, l2 = Ce(a2) * e27;
      return [`<path d="M ${o2} ${s2} A ${e27} ${e27} 0 ${+(r2 > 180)} ${+!this.counterClockwise} ${c2} ${l2}" `, `COMMON_PARTS`, ` />
`];
    }
  }
  static fromElement(e27, t2, n2) {
    return __async(this, null, function* () {
      let _a2 = Zi(e27, this.ATTRIBUTE_NAMES, n2), {
        left: r2 = 0,
        top: i2 = 0,
        radius: a2 = 0
      } = _a2, o2 = __objRest(_a2, [
        "left",
        "top",
        "radius"
      ]);
      return new this(__spreadProps(__spreadValues({}, o2), {
        radius: a2,
        left: r2 - a2,
        top: i2 - a2
      }));
    });
  }
  static fromObject(e27) {
    return super._fromObject(e27);
  }
};
i(Fo, `type`, `Circle`), i(Fo, `cacheProperties`, [...Un, ...Po]), i(Fo, `ownDefaults`, {
  radius: 0,
  startAngle: 0,
  endAngle: 360,
  counterClockwise: false
}), i(Fo, `ATTRIBUTE_NAMES`, [`cx`, `cy`, `r`, ...ki]), M.setClass(Fo), M.setSVGClass(Fo);
var zo = [`x1`, `x2`, `y1`, `y2`];
var Bo = class e16 extends J {
  constructor([t2, n2, r2, i2] = [0, 0, 0, 0], a2 = {}) {
    super(), Object.assign(this, e16.ownDefaults), this.setOptions(a2), this.x1 = t2, this.x2 = r2, this.y1 = n2, this.y2 = i2, this._setWidthHeight();
    let {
      left: o2,
      top: s2
    } = a2;
    typeof o2 == `number` && this.set(`left`, o2), typeof s2 == `number` && this.set(`top`, s2);
  }
  _setWidthHeight() {
    let {
      x1: e27,
      y1: t2,
      x2: n2,
      y2: r2
    } = this;
    this.width = Math.abs(n2 - e27), this.height = Math.abs(r2 - t2);
    let {
      left: i2,
      top: a2,
      width: o2,
      height: s2
    } = wt([{
      x: e27,
      y: t2
    }, {
      x: n2,
      y: r2
    }]), c2 = new N(i2 + o2 / 2, a2 + s2 / 2);
    this.setPositionByOrigin(c2, E, E);
  }
  _set(e27, t2) {
    return super._set(e27, t2), zo.includes(e27) && this._setWidthHeight(), this;
  }
  _render(e27) {
    e27.beginPath();
    let t2 = this.calcLinePoints();
    e27.moveTo(t2.x1, t2.y1), e27.lineTo(t2.x2, t2.y2), e27.lineWidth = this.strokeWidth;
    let n2 = e27.strokeStyle;
    var r2;
    V(this.stroke) ? e27.strokeStyle = this.stroke.toLive(e27) : e27.strokeStyle = (r2 = this.stroke) == null ? e27.fillStyle : r2, this.stroke && this._renderStroke(e27), e27.strokeStyle = n2;
  }
  _findCenterFromElement() {
    return new N((this.x1 + this.x2) / 2, (this.y1 + this.y2) / 2);
  }
  toObject(e27 = []) {
    return __spreadValues(__spreadValues({}, super.toObject(e27)), this.calcLinePoints());
  }
  _getNonTransformedDimensions() {
    let e27 = super._getNonTransformedDimensions();
    return this.strokeLineCap === `butt` && (this.width === 0 && (e27.y -= this.strokeWidth), this.height === 0 && (e27.x -= this.strokeWidth)), e27;
  }
  calcLinePoints() {
    let {
      x1: e27,
      x2: t2,
      y1: n2,
      y2: r2,
      width: i2,
      height: a2
    } = this, o2 = e27 <= t2 ? -0.5 : 0.5, s2 = n2 <= r2 ? -0.5 : 0.5;
    return {
      x1: o2 * i2,
      x2: o2 * -i2,
      y1: s2 * a2,
      y2: s2 * -a2
    };
  }
  _toSVG() {
    let {
      x1: e27,
      x2: t2,
      y1: n2,
      y2: r2
    } = this.calcLinePoints();
    return [`<line `, `COMMON_PARTS`, `x1="${e27}" y1="${n2}" x2="${t2}" y2="${r2}" />
`];
  }
  static fromElement(e27, t2, n2) {
    return __async(this, null, function* () {
      let _a2 = Zi(e27, this.ATTRIBUTE_NAMES, n2), {
        x1: r2 = 0,
        y1: i2 = 0,
        x2: a2 = 0,
        y2: o2 = 0
      } = _a2, s2 = __objRest(_a2, [
        "x1",
        "y1",
        "x2",
        "y2"
      ]);
      return new this([r2, i2, a2, o2], s2);
    });
  }
  static fromObject(_a2) {
    var _b = _a2, {
      x1: e27,
      y1: t2,
      x2: n2,
      y2: r2
    } = _b, i2 = __objRest(_b, [
      "x1",
      "y1",
      "x2",
      "y2"
    ]);
    return this._fromObject(__spreadProps(__spreadValues({}, i2), {
      points: [e27, t2, n2, r2]
    }), {
      extraParam: `points`
    });
  }
};
i(Bo, `type`, `Line`), i(Bo, `cacheProperties`, [...Un, ...zo]), i(Bo, `ATTRIBUTE_NAMES`, ki.concat(zo)), M.setClass(Bo), M.setSVGClass(Bo);
var Vo = class e17 extends J {
  static getDefaults() {
    return __spreadValues(__spreadValues({}, super.getDefaults()), e17.ownDefaults);
  }
  constructor(t2) {
    super(), Object.assign(this, e17.ownDefaults), this.setOptions(t2);
  }
  _render(e27) {
    let t2 = this.width / 2, n2 = this.height / 2;
    e27.beginPath(), e27.moveTo(-t2, n2), e27.lineTo(0, -n2), e27.lineTo(t2, n2), e27.closePath(), this._renderPaintInOrder(e27);
  }
  _toSVG() {
    let e27 = this.width / 2, t2 = this.height / 2;
    return [`<polygon `, `COMMON_PARTS`, `points="`, `${-e27} ${t2},0 ${-t2},${e27} ${t2}`, `" />`];
  }
};
i(Vo, `type`, `Triangle`), i(Vo, `ownDefaults`, {
  width: 100,
  height: 100
}), M.setClass(Vo), M.setSVGClass(Vo);
var Ho = [`rx`, `ry`];
var Uo = class e18 extends J {
  static getDefaults() {
    return __spreadValues(__spreadValues({}, super.getDefaults()), e18.ownDefaults);
  }
  constructor(t2) {
    super(), Object.assign(this, e18.ownDefaults), this.setOptions(t2);
  }
  _set(e27, t2) {
    switch (super._set(e27, t2), e27) {
      case `rx`:
        this.rx = t2, this.set(`width`, 2 * t2);
        break;
      case `ry`:
        this.ry = t2, this.set(`height`, 2 * t2);
    }
    return this;
  }
  getRx() {
    return this.get(`rx`) * this.get(de);
  }
  getRy() {
    return this.get(`ry`) * this.get(fe);
  }
  toObject(e27 = []) {
    return super.toObject([...Ho, ...e27]);
  }
  _toSVG() {
    return [`<ellipse `, `COMMON_PARTS`, `cx="0" cy="0" rx="${U(this.rx)}" ry="${U(this.ry)}" />
`];
  }
  _render(e27) {
    e27.beginPath(), e27.save(), e27.transform(1, 0, 0, this.ry / this.rx, 0, 0), e27.arc(0, 0, this.rx, 0, w, false), e27.restore(), this._renderPaintInOrder(e27);
  }
  static fromElement(e27, t2, n2) {
    return __async(this, null, function* () {
      let r2 = Zi(e27, this.ATTRIBUTE_NAMES, n2);
      return r2.left = (r2.left || 0) - r2.rx, r2.top = (r2.top || 0) - r2.ry, new this(r2);
    });
  }
};
i(Uo, `type`, `Ellipse`), i(Uo, `cacheProperties`, [...Un, ...Ho]), i(Uo, `ownDefaults`, {
  rx: 0,
  ry: 0
}), i(Uo, `ATTRIBUTE_NAMES`, [...ki, `cx`, `cy`, `rx`, `ry`]), M.setClass(Uo), M.setSVGClass(Uo);
var Wo = {
  exactBoundingBox: false
};
var Go = class e19 extends J {
  static getDefaults() {
    return __spreadValues(__spreadValues({}, super.getDefaults()), e19.ownDefaults);
  }
  constructor(t2 = [], n2 = {}) {
    super(), i(this, `strokeDiff`, void 0), Object.assign(this, e19.ownDefaults), this.setOptions(n2), this.points = t2;
    let {
      left: r2,
      top: a2
    } = n2;
    this.initialized = true, this.setBoundingBox(true), typeof r2 == `number` && this.set(`left`, r2), typeof a2 == `number` && this.set(`top`, a2);
  }
  isOpen() {
    return true;
  }
  _projectStrokeOnPoints(e27) {
    return wi(this.points, e27, this.isOpen());
  }
  _calcDimensions(e27) {
    e27 = __spreadValues({
      scaleX: this.scaleX,
      scaleY: this.scaleY,
      skewX: this.skewX,
      skewY: this.skewY,
      strokeLineCap: this.strokeLineCap,
      strokeLineJoin: this.strokeLineJoin,
      strokeMiterLimit: this.strokeMiterLimit,
      strokeUniform: this.strokeUniform,
      strokeWidth: this.strokeWidth
    }, e27 || {});
    let t2 = this.exactBoundingBox ? this._projectStrokeOnPoints(e27).map((e28) => e28.projectedPoint) : this.points;
    if (t2.length === 0) return {
      left: 0,
      top: 0,
      width: 0,
      height: 0,
      pathOffset: new N(),
      strokeOffset: new N(),
      strokeDiff: new N()
    };
    let n2 = wt(t2), r2 = Ye(__spreadProps(__spreadValues({}, e27), {
      scaleX: 1,
      scaleY: 1
    })), i2 = wt(this.points.map((e28) => L(e28, r2, true))), a2 = new N(this.scaleX, this.scaleY), o2 = n2.left + n2.width / 2, s2 = n2.top + n2.height / 2;
    return this.exactBoundingBox && (o2 -= s2 * Math.tan(I(this.skewX)), s2 -= o2 * Math.tan(I(this.skewY))), __spreadProps(__spreadValues({}, n2), {
      pathOffset: new N(o2, s2),
      strokeOffset: new N(i2.left, i2.top).subtract(new N(n2.left, n2.top)).multiply(a2),
      strokeDiff: new N(n2.width, n2.height).subtract(new N(i2.width, i2.height)).multiply(a2)
    });
  }
  _findCenterFromElement() {
    let e27 = wt(this.points);
    return new N(e27.left + e27.width / 2, e27.top + e27.height / 2);
  }
  setDimensions() {
    this.setBoundingBox();
  }
  setBoundingBox(e27) {
    let {
      left: t2,
      top: n2,
      width: r2,
      height: i2,
      pathOffset: a2,
      strokeOffset: o2,
      strokeDiff: s2
    } = this._calcDimensions();
    this.set({
      width: r2,
      height: i2,
      pathOffset: a2,
      strokeOffset: o2,
      strokeDiff: s2
    }), e27 && this.setPositionByOrigin(new N(t2 + r2 / 2, n2 + i2 / 2), `center`, `center`);
  }
  isStrokeAccountedForInDimensions() {
    return this.exactBoundingBox;
  }
  _getNonTransformedDimensions() {
    return this.exactBoundingBox ? new N(this.width, this.height) : super._getNonTransformedDimensions();
  }
  _getTransformedDimensions(e27 = {}) {
    if (this.exactBoundingBox) {
      let a2;
      if (Object.keys(e27).some((e28) => this.strokeUniform || this.constructor.layoutProperties.includes(e28))) {
        var t2, n2;
        let {
          width: r3,
          height: i3
        } = this._calcDimensions(e27);
        a2 = new N((t2 = e27.width) == null ? r3 : t2, (n2 = e27.height) == null ? i3 : n2);
      } else {
        var r2, i2;
        a2 = new N((r2 = e27.width) == null ? this.width : r2, (i2 = e27.height) == null ? this.height : i2);
      }
      return a2.multiply(new N(e27.scaleX || this.scaleX, e27.scaleY || this.scaleY));
    }
    return super._getTransformedDimensions(e27);
  }
  _set(e27, t2) {
    let n2 = this.initialized && this[e27] !== t2, r2 = super._set(e27, t2);
    return this.exactBoundingBox && n2 && ((e27 === `scaleX` || e27 === `scaleY`) && this.strokeUniform && this.constructor.layoutProperties.includes(`strokeUniform`) || this.constructor.layoutProperties.includes(e27)) && this.setDimensions(), r2;
  }
  toObject(e27 = []) {
    return __spreadProps(__spreadValues({}, super.toObject(e27)), {
      points: this.points.map(({
        x: e28,
        y: t2
      }) => ({
        x: e28,
        y: t2
      }))
    });
  }
  _toSVG() {
    let e27 = this.pathOffset.x, t2 = this.pathOffset.y, n2 = o.NUM_FRACTION_DIGITS, r2 = this.points.map(({
      x: r3,
      y: i2
    }) => `${B(r3 - e27, n2)},${B(i2 - t2, n2)}`).join(` `);
    return [`<${U(this.constructor.type).toLowerCase()} `, `COMMON_PARTS`, `points="${r2}" />
`];
  }
  _render(e27) {
    let t2 = this.points.length, n2 = this.pathOffset.x, r2 = this.pathOffset.y;
    if (t2 && !isNaN(this.points[t2 - 1].y)) {
      e27.beginPath(), e27.moveTo(this.points[0].x - n2, this.points[0].y - r2);
      for (let i2 = 0; i2 < t2; i2++) {
        let t3 = this.points[i2];
        e27.lineTo(t3.x - n2, t3.y - r2);
      }
      !this.isOpen() && e27.closePath(), this._renderPaintInOrder(e27);
    }
  }
  complexity() {
    return this.points.length;
  }
  static fromElement(e27, t2, n2) {
    return __async(this, null, function* () {
      let r2 = function(e28) {
        if (!e28) return [];
        let t3 = e28.replace(/,/g, ` `).trim().split(/\s+/), n3 = [];
        for (let e29 = 0; e29 < t3.length; e29 += 2) n3.push({
          x: parseFloat(t3[e29]),
          y: parseFloat(t3[e29 + 1])
        });
        return n3;
      }(e27.getAttribute(`points`)), _a2 = Zi(e27, this.ATTRIBUTE_NAMES, n2), {
        left: i2,
        top: a2
      } = _a2, o2 = __objRest(_a2, [
        "left",
        "top"
      ]);
      return new this(r2, __spreadValues(__spreadValues({}, o2), t2));
    });
  }
  static fromObject(e27) {
    return this._fromObject(e27, {
      extraParam: `points`
    });
  }
};
i(Go, `ownDefaults`, Wo), i(Go, `type`, `Polyline`), i(Go, `layoutProperties`, [pe, me, `strokeLineCap`, `strokeLineJoin`, `strokeMiterLimit`, `strokeWidth`, `strokeUniform`, `points`]), i(Go, `cacheProperties`, [...Un, `points`]), i(Go, `ATTRIBUTE_NAMES`, [...ki]), M.setClass(Go), M.setSVGClass(Go);
var Ko = class extends Go {
  isOpen() {
    return false;
  }
};
i(Ko, `ownDefaults`, Wo), i(Ko, `type`, `Polygon`), M.setClass(Ko), M.setSVGClass(Ko);
var qo = class extends J {
  isEmptyStyles(e27) {
    if (!this.styles || e27 !== void 0 && !this.styles[e27]) return true;
    let t2 = e27 === void 0 ? this.styles : {
      line: this.styles[e27]
    };
    for (let e28 in t2) for (let n2 in t2[e28]) for (let r2 in t2[e28][n2]) return false;
    return true;
  }
  styleHas(e27, t2) {
    if (!this.styles || t2 !== void 0 && !this.styles[t2]) return false;
    let n2 = t2 === void 0 ? this.styles : {
      0: this.styles[t2]
    };
    for (let t3 in n2) for (let r2 in n2[t3]) if (n2[t3][r2][e27] !== void 0) return true;
    return false;
  }
  cleanStyle(e27) {
    if (!this.styles) return false;
    let t2 = this.styles, n2, r2, i2 = 0, a2 = true, o2 = 0;
    for (let o3 in t2) {
      n2 = 0;
      for (let s2 in t2[o3]) {
        let c2 = t2[o3][s2] || {};
        i2++, c2[e27] === void 0 ? a2 = false : (r2 ? c2[e27] !== r2 && (a2 = false) : r2 = c2[e27], c2[e27] === this[e27] && delete c2[e27]), Object.keys(c2).length === 0 ? delete t2[o3][s2] : n2++;
      }
      n2 === 0 && delete t2[o3];
    }
    for (let e28 = 0; e28 < this._textLines.length; e28++) o2 += this._textLines[e28].length;
    a2 && i2 === o2 && (this[e27] = r2, this.removeStyle(e27));
  }
  removeStyle(e27) {
    if (!this.styles) return;
    let t2 = this.styles, n2, r2, i2;
    for (r2 in t2) {
      for (i2 in n2 = t2[r2], n2) delete n2[i2][e27], Object.keys(n2[i2]).length === 0 && delete n2[i2];
      Object.keys(n2).length === 0 && delete t2[r2];
    }
  }
  _extendStyles(e27, t2) {
    let {
      lineIndex: n2,
      charIndex: r2
    } = this.get2DCursorLocation(e27);
    this._getLineStyle(n2) || this._setLineStyle(n2);
    let i2 = tt(__spreadValues(__spreadValues({}, this._getStyleDeclaration(n2, r2)), t2), (e28) => e28 !== void 0);
    this._setStyleDeclaration(n2, r2, i2);
  }
  getSelectionStyles(e27, t2, n2) {
    let r2 = [];
    for (let i2 = e27; i2 < (t2 || e27); i2++) r2.push(this.getStyleAtPosition(i2, n2));
    return r2;
  }
  getStyleAtPosition(e27, t2) {
    let {
      lineIndex: n2,
      charIndex: r2
    } = this.get2DCursorLocation(e27);
    return t2 ? this.getCompleteStyleDeclaration(n2, r2) : this._getStyleDeclaration(n2, r2);
  }
  setSelectionStyles(e27, t2, n2) {
    for (let r2 = t2; r2 < (n2 || t2); r2++) this._extendStyles(r2, e27);
    this._forceClearCache = true;
  }
  _getStyleDeclaration(e27, t2) {
    var n2;
    let r2 = this.styles && this.styles[e27];
    return r2 && (n2 = r2[t2]) != null ? n2 : {};
  }
  getCompleteStyleDeclaration(e27, t2) {
    return __spreadValues(__spreadValues({}, et(this, this.constructor._styleProperties)), this._getStyleDeclaration(e27, t2));
  }
  _setStyleDeclaration(e27, t2, n2) {
    this.styles[e27][t2] = n2;
  }
  _deleteStyleDeclaration(e27, t2) {
    delete this.styles[e27][t2];
  }
  _getLineStyle(e27) {
    return !!this.styles[e27];
  }
  _setLineStyle(e27) {
    this.styles[e27] = {};
  }
  _deleteLineStyle(e27) {
    delete this.styles[e27];
  }
};
i(qo, `_styleProperties`, wn);
var Jo = /  +/g;
var Yo = /"/g;
function Xo(e27, t2, n2, r2, i2) {
  return `		${((e28, {
    left: t3,
    top: n3,
    width: r3,
    height: i3
  }, a2 = o.NUM_FRACTION_DIGITS) => {
    let s2 = hn(j, e28, false), [c2, l2, u2, d2] = [t3, n3, r3, i3].map((e29) => B(e29, a2));
    return `<rect ${s2} x="${c2}" y="${l2}" width="${u2}" height="${d2}"></rect>`;
  })(e27, {
    left: t2,
    top: n2,
    width: r2,
    height: i2
  })}
`;
}
var Zo;
var Q = class e20 extends qo {
  static getDefaults() {
    return __spreadValues(__spreadValues({}, super.getDefaults()), e20.ownDefaults);
  }
  constructor(t2, n2) {
    super(), i(this, `__charBounds`, []), Object.assign(this, e20.ownDefaults), this.setOptions(n2), this.styles || (this.styles = {}), this.text = t2, this.initialized = true, this.path && this.setPathInfo(), this.initDimensions(), this.setCoords();
  }
  setPathInfo() {
    let e27 = this.path;
    e27 && (e27.segmentsInfo = ja(e27.path));
  }
  _splitText() {
    let e27 = this._splitTextIntoLines(this.text);
    return this.textLines = e27.lines, this._textLines = e27.graphemeLines, this._unwrappedTextLines = e27._unwrappedLines, this._text = e27.graphemeText, e27;
  }
  initDimensions() {
    this._splitText(), this._clearCache(), this.dirty = true, this.path ? (this.width = this.path.width, this.height = this.path.height) : (this.width = this.calcTextWidth() || this.cursorWidth || this.MIN_TEXT_WIDTH, this.height = this.calcTextHeight()), this.textAlign.includes(`justify`) && this.enlargeSpaces();
  }
  enlargeSpaces() {
    let e27, t2, n2, r2, i2, a2, o2;
    for (let s2 = 0, c2 = this._textLines.length; s2 < c2; s2++) if ((this.textAlign === `justify` || s2 !== c2 - 1 && !this.isEndOfWrapping(s2)) && (r2 = 0, i2 = this._textLines[s2], t2 = this.getLineWidth(s2), t2 < this.width && (o2 = this.textLines[s2].match(this._reSpacesAndTabs)))) {
      n2 = o2.length, e27 = (this.width - t2) / n2;
      for (let t3 = 0; t3 <= i2.length; t3++) a2 = this.__charBounds[s2][t3], this._reSpaceAndTab.test(i2[t3]) ? (a2.width += e27, a2.kernedWidth += e27, a2.left += r2, r2 += e27) : a2.left += r2;
    }
  }
  isEndOfWrapping(e27) {
    return e27 === this._textLines.length - 1;
  }
  missingNewlineOffset(e27) {
    return 1;
  }
  get2DCursorLocation(e27, t2) {
    let n2 = t2 ? this._unwrappedTextLines : this._textLines, r2;
    for (r2 = 0; r2 < n2.length; r2++) {
      if (e27 <= n2[r2].length) return {
        lineIndex: r2,
        charIndex: e27
      };
      e27 -= n2[r2].length + this.missingNewlineOffset(r2, t2);
    }
    return {
      lineIndex: r2 - 1,
      charIndex: n2[r2 - 1].length < e27 ? n2[r2 - 1].length : e27
    };
  }
  toString() {
    return `#<Text (${this.complexity()}): { "text": "${this.text}", "fontFamily": "${this.fontFamily}" }>`;
  }
  _getCacheCanvasDimensions() {
    let e27 = super._getCacheCanvasDimensions(), t2 = this.fontSize;
    return e27.width += t2 * e27.zoomX, e27.height += t2 * e27.zoomY, e27;
  }
  _render(e27) {
    let t2 = this.path;
    t2 && !t2.isNotVisible() && t2._render(e27), this._setTextStyles(e27), this._renderTextLinesBackground(e27), this._renderTextDecoration(e27, `underline`), this._renderText(e27), this._renderTextDecoration(e27, `overline`), this._renderTextDecoration(e27, `linethrough`);
  }
  _renderText(e27) {
    this.paintFirst === `stroke` ? (this._renderTextStroke(e27), this._renderTextFill(e27)) : (this._renderTextFill(e27), this._renderTextStroke(e27));
  }
  _setTextStyles(e27, t2, n2) {
    if (e27.textBaseline = `alphabetic`, this.path) switch (this.pathAlign) {
      case E:
        e27.textBaseline = `middle`;
        break;
      case `ascender`:
        e27.textBaseline = `top`;
        break;
      case `descender`:
        e27.textBaseline = O;
    }
    e27.font = this._getFontDeclaration(t2, n2);
  }
  calcTextWidth() {
    let e27 = this.getLineWidth(0);
    for (let t2 = 1, n2 = this._textLines.length; t2 < n2; t2++) {
      let n3 = this.getLineWidth(t2);
      n3 > e27 && (e27 = n3);
    }
    return e27;
  }
  _renderTextLine(e27, t2, n2, r2, i2, a2) {
    this._renderChars(e27, t2, n2, r2, i2, a2);
  }
  _renderTextLinesBackground(e27) {
    if (!this.textBackgroundColor && !this.styleHas(`textBackgroundColor`)) return;
    let t2 = e27.fillStyle, n2 = this._getLeftOffset(), r2 = this._getTopOffset();
    for (let t3 = 0, i2 = this._textLines.length; t3 < i2; t3++) {
      let i3 = this.getHeightOfLine(t3);
      if (!this.textBackgroundColor && !this.styleHas(`textBackgroundColor`, t3)) {
        r2 += i3;
        continue;
      }
      let a2 = this._textLines[t3].length, o2 = this._getLineLeftOffset(t3), s2, c2, l2 = 0, u2 = 0, d2 = this.getValueOfPropertyAt(t3, 0, `textBackgroundColor`), f2 = this.getHeightOfLineImpl(t3);
      for (let i4 = 0; i4 < a2; i4++) {
        let a3 = this.__charBounds[t3][i4];
        c2 = this.getValueOfPropertyAt(t3, i4, `textBackgroundColor`), this.path ? (e27.save(), e27.translate(a3.renderLeft, a3.renderTop), e27.rotate(a3.angle), e27.fillStyle = c2, c2 && e27.fillRect(-a3.width / 2, -f2 * (1 - this._fontSizeFraction), a3.width, f2), e27.restore()) : c2 === d2 ? l2 += a3.kernedWidth : (s2 = n2 + o2 + u2, this.direction === `rtl` && (s2 = this.width - s2 - l2), e27.fillStyle = d2, d2 && e27.fillRect(s2, r2, l2, f2), u2 = a3.left, l2 = a3.width, d2 = c2);
      }
      c2 && !this.path && (s2 = n2 + o2 + u2, this.direction === `rtl` && (s2 = this.width - s2 - l2), e27.fillStyle = c2, e27.fillRect(s2, r2, l2, f2)), r2 += i3;
    }
    e27.fillStyle = t2, this._removeShadow(e27);
  }
  _measureChar(e27, t2, n2, r2) {
    let i2 = y.getFontCache(t2), a2 = this._getFontDeclaration(t2), o2 = n2 ? n2 + e27 : e27, s2 = n2 && a2 === this._getFontDeclaration(r2), c2 = t2.fontSize / this.CACHE_FONT_SIZE, l2, u2, d2, f2;
    if (n2 && i2.has(n2) && (d2 = i2.get(n2)), i2.has(e27) && (f2 = l2 = i2.get(e27)), s2 && i2.has(o2) && (u2 = i2.get(o2), f2 = u2 - d2), l2 === void 0 || d2 === void 0 || u2 === void 0) {
      let r3 = (Zo || (Zo = F({
        width: 0,
        height: 0
      }).getContext(`2d`)), Zo);
      this._setTextStyles(r3, t2, true), l2 === void 0 && (f2 = l2 = r3.measureText(e27).width, i2.set(e27, l2)), d2 === void 0 && s2 && n2 && (d2 = r3.measureText(n2).width, i2.set(n2, d2)), s2 && u2 === void 0 && (u2 = r3.measureText(o2).width, i2.set(o2, u2), f2 = u2 - d2);
    }
    return {
      width: l2 * c2,
      kernedWidth: f2 * c2
    };
  }
  getHeightOfChar(e27, t2) {
    return this.getValueOfPropertyAt(e27, t2, `fontSize`);
  }
  measureLine(e27) {
    let t2 = this._measureLine(e27);
    return this.charSpacing !== 0 && (t2.width -= this._getWidthOfCharSpacing()), t2.width < 0 && (t2.width = 0), t2;
  }
  _measureLine(e27) {
    let t2, n2, r2 = 0, i2 = this.pathSide === k, a2 = this.path, o2 = this._textLines[e27], s2 = o2.length, c2 = Array(s2);
    this.__charBounds[e27] = c2;
    for (let i3 = 0; i3 < s2; i3++) {
      let a3 = o2[i3];
      n2 = this._getGraphemeBox(a3, e27, i3, t2), c2[i3] = n2, r2 += n2.kernedWidth, t2 = a3;
    }
    if (c2[s2] = {
      left: n2 ? n2.left + n2.width : 0,
      width: 0,
      kernedWidth: 0,
      height: this.fontSize,
      deltaY: 0
    }, a2 && a2.segmentsInfo) {
      let e28 = 0, t3 = a2.segmentsInfo[a2.segmentsInfo.length - 1].length;
      switch (this.textAlign) {
        case D:
          e28 = i2 ? t3 - r2 : 0;
          break;
        case E:
          e28 = (t3 - r2) / 2;
          break;
        case k:
          e28 = i2 ? 0 : t3 - r2;
      }
      e28 += this.pathStartOffset * (i2 ? -1 : 1);
      for (let r3 = i2 ? s2 - 1 : 0; i2 ? r3 >= 0 : r3 < s2; i2 ? r3-- : r3++) n2 = c2[r3], e28 > t3 ? e28 %= t3 : e28 < 0 && (e28 += t3), this._setGraphemeOnPath(e28, n2), e28 += n2.kernedWidth;
    }
    return {
      width: r2,
      numOfSpaces: 0
    };
  }
  _setGraphemeOnPath(e27, t2) {
    let n2 = e27 + t2.kernedWidth / 2, r2 = this.path, i2 = Ma(r2.path, n2, r2.segmentsInfo);
    t2.renderLeft = i2.x - r2.pathOffset.x, t2.renderTop = i2.y - r2.pathOffset.y, t2.angle = i2.angle + (this.pathSide === `right` ? Math.PI : 0);
  }
  _getGraphemeBox(e27, t2, n2, r2, i2) {
    let a2 = this.getCompleteStyleDeclaration(t2, n2), o2 = r2 ? this.getCompleteStyleDeclaration(t2, n2 - 1) : {}, s2 = this._measureChar(e27, a2, r2, o2), c2, l2 = s2.kernedWidth, u2 = s2.width;
    this.charSpacing !== 0 && (c2 = this._getWidthOfCharSpacing(), u2 += c2, l2 += c2);
    let d2 = {
      width: u2,
      left: 0,
      height: a2.fontSize,
      kernedWidth: l2,
      deltaY: a2.deltaY
    };
    if (n2 > 0 && !i2) {
      let e28 = this.__charBounds[t2][n2 - 1];
      d2.left = e28.left + e28.width + s2.kernedWidth - s2.width;
    }
    return d2;
  }
  getHeightOfLineImpl(e27) {
    let t2 = this.__lineHeights;
    if (t2[e27]) return t2[e27];
    let n2 = this.getHeightOfChar(e27, 0);
    for (let t3 = 1, r2 = this._textLines[e27].length; t3 < r2; t3++) n2 = Math.max(this.getHeightOfChar(e27, t3), n2);
    return t2[e27] = n2 * this._fontSizeMult;
  }
  getHeightOfLine(e27) {
    return this.getHeightOfLineImpl(e27) * this.lineHeight;
  }
  calcTextHeight() {
    let e27 = 0;
    for (let t2 = 0, n2 = this._textLines.length; t2 < n2; t2++) e27 += t2 === n2 - 1 ? this.getHeightOfLineImpl(t2) : this.getHeightOfLine(t2);
    return e27;
  }
  _getLeftOffset() {
    return this.direction === `ltr` ? -this.width / 2 : this.width / 2;
  }
  _getTopOffset() {
    return -this.height / 2;
  }
  _renderTextCommon(e27, t2) {
    e27.save();
    let n2 = 0, r2 = this._getLeftOffset(), i2 = this._getTopOffset();
    for (let a2 = 0, o2 = this._textLines.length; a2 < o2; a2++) this._renderTextLine(t2, e27, this._textLines[a2], r2 + this._getLineLeftOffset(a2), i2 + n2 + this.getHeightOfLineImpl(a2), a2), n2 += this.getHeightOfLine(a2);
    e27.restore();
  }
  _renderTextFill(e27) {
    (this.fill || this.styleHas(`fill`)) && this._renderTextCommon(e27, `fillText`);
  }
  _renderTextStroke(e27) {
    (this.stroke && this.strokeWidth !== 0 || !this.isEmptyStyles()) && (this.shadow && !this.shadow.affectStroke && this._removeShadow(e27), e27.save(), this._setLineDash(e27, this.strokeDashArray), e27.beginPath(), this._renderTextCommon(e27, `strokeText`), e27.closePath(), e27.restore());
  }
  _renderChars(e27, t2, n2, r2, i2, a2) {
    let o2 = this.textAlign.includes(En), s2 = this.path, c2 = !o2 && this.charSpacing === 0 && this.isEmptyStyles(a2) && !s2, l2 = this.direction === `ltr`, u2 = this.direction === `ltr` ? 1 : -1, d2 = t2.direction, f2, p2, m, h2, g2, _2 = ``, v2 = 0;
    if (t2.save(), d2 !== this.direction && (t2.canvas.setAttribute(`dir`, l2 ? `ltr` : `rtl`), t2.direction = l2 ? `ltr` : `rtl`, t2.textAlign = l2 ? D : k), i2 -= this.getHeightOfLineImpl(a2) * this._fontSizeFraction, c2) return this._renderChar(e27, t2, a2, 0, n2.join(``), r2, i2), void t2.restore();
    for (let c3 = 0, l3 = n2.length - 1; c3 <= l3; c3++) h2 = c3 === l3 || this.charSpacing || s2, _2 += n2[c3], m = this.__charBounds[a2][c3], v2 === 0 ? (r2 += u2 * (m.kernedWidth - m.width), v2 += m.width) : v2 += m.kernedWidth, o2 && !h2 && this._reSpaceAndTab.test(n2[c3]) && (h2 = true), h2 || (f2 = f2 || this.getCompleteStyleDeclaration(a2, c3), p2 = this.getCompleteStyleDeclaration(a2, c3 + 1), h2 = Ei(f2, p2, false)), h2 && (s2 ? (t2.save(), t2.translate(m.renderLeft, m.renderTop), t2.rotate(m.angle), this._renderChar(e27, t2, a2, c3, _2, -v2 / 2, 0), t2.restore()) : (g2 = r2, this._renderChar(e27, t2, a2, c3, _2, g2, i2)), _2 = ``, f2 = p2, r2 += u2 * v2, v2 = 0);
    t2.restore();
  }
  _applyPatternGradientTransformText(e27) {
    let t2 = this.width + this.strokeWidth, n2 = this.height + this.strokeWidth, r2 = F({
      width: t2,
      height: n2
    }), i2 = r2.getContext(`2d`);
    return r2.width = t2, r2.height = n2, i2.beginPath(), i2.moveTo(0, 0), i2.lineTo(t2, 0), i2.lineTo(t2, n2), i2.lineTo(0, n2), i2.closePath(), i2.translate(t2 / 2, n2 / 2), i2.fillStyle = e27.toLive(i2), this._applyPatternGradientTransform(i2, e27), i2.fill(), i2.createPattern(r2, `no-repeat`);
  }
  handleFiller(e27, t2, n2) {
    let r2, i2;
    return V(n2) ? n2.gradientUnits === `percentage` || n2.gradientTransform || n2.patternTransform ? (r2 = -this.width / 2, i2 = -this.height / 2, e27.translate(r2, i2), e27[t2] = this._applyPatternGradientTransformText(n2), {
      offsetX: r2,
      offsetY: i2
    }) : (e27[t2] = n2.toLive(e27), this._applyPatternGradientTransform(e27, n2)) : (e27[t2] = n2, {
      offsetX: 0,
      offsetY: 0
    });
  }
  _setStrokeStyles(e27, {
    stroke: t2,
    strokeWidth: n2
  }) {
    return e27.lineWidth = n2, e27.lineCap = this.strokeLineCap, e27.lineDashOffset = this.strokeDashOffset, e27.lineJoin = this.strokeLineJoin, e27.miterLimit = this.strokeMiterLimit, this.handleFiller(e27, `strokeStyle`, t2);
  }
  _setFillStyles(e27, {
    fill: t2
  }) {
    return this.handleFiller(e27, `fillStyle`, t2);
  }
  _renderChar(e27, t2, n2, r2, i2, a2, o2) {
    let s2 = this._getStyleDeclaration(n2, r2), c2 = this.getCompleteStyleDeclaration(n2, r2), l2 = e27 === `fillText` && c2.fill, u2 = e27 === `strokeText` && c2.stroke && c2.strokeWidth;
    if (u2 || l2) {
      if (t2.save(), t2.font = this._getFontDeclaration(c2), s2.textBackgroundColor && this._removeShadow(t2), s2.deltaY && (o2 += s2.deltaY), l2) {
        let e28 = this._setFillStyles(t2, c2);
        t2.fillText(i2, a2 - e28.offsetX, o2 - e28.offsetY);
      }
      if (u2) {
        let e28 = this._setStrokeStyles(t2, c2);
        t2.strokeText(i2, a2 - e28.offsetX, o2 - e28.offsetY);
      }
      t2.restore();
    }
  }
  setSuperscript(e27, t2) {
    this._setScript(e27, t2, this.superscript);
  }
  setSubscript(e27, t2) {
    this._setScript(e27, t2, this.subscript);
  }
  _setScript(e27, t2, n2) {
    let r2 = this.get2DCursorLocation(e27, true), i2 = this.getValueOfPropertyAt(r2.lineIndex, r2.charIndex, `fontSize`), a2 = this.getValueOfPropertyAt(r2.lineIndex, r2.charIndex, `deltaY`), o2 = {
      fontSize: i2 * n2.size,
      deltaY: a2 + i2 * n2.baseline
    };
    this.setSelectionStyles(o2, e27, t2);
  }
  _getLineLeftOffset(e27) {
    let t2 = this.getLineWidth(e27), n2 = this.width - t2, r2 = this.textAlign, i2 = this.direction, a2 = this.isEndOfWrapping(e27), o2 = 0;
    return r2 === `justify` || r2 === `justify-center` && !a2 || r2 === `justify-right` && !a2 || r2 === `justify-left` && !a2 ? 0 : (r2 === `center` && (o2 = n2 / 2), r2 === `right` && (o2 = n2), r2 === `justify-center` && (o2 = n2 / 2), r2 === `justify-right` && (o2 = n2), i2 === `rtl` && (r2 === `right` || r2 === `justify-right` ? o2 = 0 : r2 === `left` || r2 === `justify-left` ? o2 = -n2 : r2 !== `center` && r2 !== `justify-center` || (o2 = -n2 / 2)), o2);
  }
  _clearCache() {
    this._forceClearCache = false, this.__lineWidths = [], this.__lineHeights = [], this.__charBounds = [];
  }
  getLineWidth(e27) {
    if (this.__lineWidths[e27] !== void 0) return this.__lineWidths[e27];
    let {
      width: t2
    } = this.measureLine(e27);
    return this.__lineWidths[e27] = t2, t2;
  }
  _getWidthOfCharSpacing() {
    return this.charSpacing === 0 ? 0 : this.fontSize * this.charSpacing / 1e3;
  }
  getValueOfPropertyAt(e27, t2, n2) {
    var r2;
    return (r2 = this._getStyleDeclaration(e27, t2)[n2]) == null ? this[n2] : r2;
  }
  _renderTextDecoration(e27, t2) {
    if (!this[t2] && !this.styleHas(t2)) return;
    let n2 = this._getTopOffset(), r2 = this._getLeftOffset(), i2 = this.path, a2 = this._getWidthOfCharSpacing(), o2 = t2 === `linethrough` ? 0.5 : +(t2 === `overline`), s2 = this.offsets[t2];
    for (let c2 = 0, l2 = this._textLines.length; c2 < l2; c2++) {
      let l3 = this.getHeightOfLine(c2);
      if (!this[t2] && !this.styleHas(t2, c2)) {
        n2 += l3;
        continue;
      }
      let u2 = this._textLines[c2], d2 = l3 / this.lineHeight, f2 = this._getLineLeftOffset(c2), p2, m = 0, h2 = 0, g2 = this.getValueOfPropertyAt(c2, 0, t2), _2 = this.getValueOfPropertyAt(c2, 0, j), v2 = this.getValueOfPropertyAt(c2, 0, `textDecorationColor`) || _2, y3 = this.getValueOfPropertyAt(c2, 0, vn), b3 = g2, x3 = v2, S3 = y3, C3 = n2 + d2 * (1 - this._fontSizeFraction), w3 = this.getHeightOfChar(c2, 0), ee2 = this.getValueOfPropertyAt(c2, 0, `deltaY`);
      for (let n3 = 0, a3 = u2.length; n3 < a3; n3++) {
        let a4 = this.__charBounds[c2][n3];
        b3 = this.getValueOfPropertyAt(c2, n3, t2), p2 = this.getValueOfPropertyAt(c2, n3, j), x3 = this.getValueOfPropertyAt(c2, n3, `textDecorationColor`) || p2, S3 = this.getValueOfPropertyAt(c2, n3, vn);
        let l4 = this.getHeightOfChar(c2, n3), u3 = this.getValueOfPropertyAt(c2, n3, `deltaY`);
        if (i2 && b3 && p2) {
          let t3 = this.fontSize * S3 / 1e3;
          e27.save(), e27.fillStyle = x3, e27.translate(a4.renderLeft, a4.renderTop), e27.rotate(a4.angle), e27.fillRect(-a4.kernedWidth / 2, s2 * l4 + u3 - o2 * t3, a4.kernedWidth, t3), e27.restore();
        } else if ((b3 !== g2 || p2 !== _2 || x3 !== v2 || l4 !== w3 || S3 !== y3 || u3 !== ee2) && h2 > 0) {
          let t3 = this.fontSize * y3 / 1e3, n4 = r2 + f2 + m;
          this.direction === `rtl` && (n4 = this.width - n4 - h2), g2 && v2 && y3 && (e27.fillStyle = v2, e27.fillRect(n4, C3 + s2 * w3 + ee2 - o2 * t3, h2, t3)), m = a4.left, h2 = a4.width, g2 = b3, v2 = x3, y3 = S3, _2 = p2, w3 = l4, ee2 = u3;
        } else h2 += a4.kernedWidth;
      }
      let T3 = r2 + f2 + m;
      this.direction === `rtl` && (T3 = this.width - T3 - h2), e27.fillStyle = x3;
      let E3 = this.fontSize * S3 / 1e3;
      b3 && x3 && S3 && e27.fillRect(T3, C3 + s2 * w3 + ee2 - o2 * E3, h2 - a2, E3), n2 += l3;
    }
    this._removeShadow(e27);
  }
  _getFontDeclaration({
    fontFamily: t2 = this.fontFamily,
    fontStyle: n2 = this.fontStyle,
    fontWeight: r2 = this.fontWeight,
    fontSize: i2 = this.fontSize
  } = {}, a2) {
    let o2 = t2.includes(`'`) || t2.includes(`"`) || t2.includes(`,`) || e20.genericFonts.includes(t2.toLowerCase()) ? t2 : `"${t2}"`;
    return [n2, r2, `${a2 ? this.CACHE_FONT_SIZE : i2}px`, o2].join(` `);
  }
  render(e27) {
    this.visible && (this.canvas && this.canvas.skipOffscreen && !this.group && !this.isOnScreen() || (this._forceClearCache && this.initDimensions(), super.render(e27)));
  }
  graphemeSplit(e27) {
    return gt(e27);
  }
  _splitTextIntoLines(e27) {
    let t2 = e27.split(this._reNewline), n2 = Array(t2.length), r2 = [`
`], i2 = [];
    for (let e28 = 0; e28 < t2.length; e28++) n2[e28] = this.graphemeSplit(t2[e28]), i2 = i2.concat(n2[e28], r2);
    return i2.pop(), {
      _unwrappedLines: n2,
      lines: t2,
      graphemeText: i2,
      graphemeLines: n2
    };
  }
  toObject(e27 = []) {
    return __spreadValues(__spreadProps(__spreadValues({}, super.toObject([...Cn, ...e27])), {
      styles: Di(this.styles, this.text)
    }), this.path ? {
      path: this.path.toObject()
    } : {});
  }
  set(e27, t2) {
    let {
      textLayoutProperties: n2
    } = this.constructor;
    super.set(e27, t2);
    let r2 = false, i2 = false;
    if (typeof e27 == `object`) for (let t3 in e27) t3 === `path` && this.setPathInfo(), r2 = r2 || n2.includes(t3), i2 = i2 || t3 === `path`;
    else r2 = n2.includes(e27), i2 = e27 === `path`;
    return i2 && this.setPathInfo(), r2 && this.initialized && (this.initDimensions(), this.setCoords()), this;
  }
  complexity() {
    return 1;
  }
  static fromElement(t2, n2, r2) {
    return __async(this, null, function* () {
      let i2 = Zi(t2, e20.ATTRIBUTE_NAMES, r2), _a2 = __spreadValues(__spreadValues({}, n2), i2), {
        textAnchor: a2 = D,
        textDecoration: o2 = ``,
        dx: s2 = 0,
        dy: c2 = 0,
        top: l2 = 0,
        left: u2 = 0,
        fontSize: d2 = 16,
        strokeWidth: f2 = 1
      } = _a2, p2 = __objRest(_a2, [
        "textAnchor",
        "textDecoration",
        "dx",
        "dy",
        "top",
        "left",
        "fontSize",
        "strokeWidth"
      ]), m = new this(on(t2.textContent || ``).trim(), __spreadValues({
        left: u2 + s2,
        top: l2 + c2,
        underline: o2.includes(`underline`),
        overline: o2.includes(`overline`),
        linethrough: o2.includes(`line-through`),
        strokeWidth: 0,
        fontSize: d2
      }, p2)), h2 = m.getScaledHeight() / m.height, g2 = ((m.height + m.strokeWidth) * m.lineHeight - m.height) * h2, _2 = m.getScaledHeight() + g2, v2 = 0;
      return a2 === `center` && (v2 = m.getScaledWidth() / 2), a2 === `right` && (v2 = m.getScaledWidth()), m.set({
        left: m.left - v2,
        top: m.top - (_2 - m.fontSize * (0.07 + m._fontSizeFraction)) / m.lineHeight,
        strokeWidth: f2
      }), m;
    });
  }
  static fromObject(e27) {
    return this._fromObject(__spreadProps(__spreadValues({}, e27), {
      styles: Oi(e27.styles || {}, e27.text)
    }), {
      extraParam: `text`
    });
  }
};
i(Q, `textLayoutProperties`, Sn), i(Q, `cacheProperties`, [...Un, ...Cn]), i(Q, `ownDefaults`, Tn), i(Q, `type`, `Text`), i(Q, `genericFonts`, [`serif`, `sans-serif`, `monospace`, `cursive`, `fantasy`, `system-ui`, `ui-serif`, `ui-sans-serif`, `ui-monospace`, `ui-rounded`, `math`, `emoji`, `fangsong`]), i(Q, `ATTRIBUTE_NAMES`, ki.concat(`x`, `y`, `dx`, `dy`, `font-family`, `font-style`, `font-weight`, `font-size`, `letter-spacing`, `text-decoration`, `text-decoration-thickness`, `text-decoration-color`, `text-anchor`)), vi(Q, [class extends gn {
  _toSVG() {
    let e27 = this._getSVGLeftTopOffsets(), t2 = this._getSVGTextAndBg(e27.textTop, e27.textLeft);
    return this._wrapSVGTextAndBg(t2);
  }
  toSVG(e27) {
    let t2 = this._createBaseSVGMarkup(this._toSVG(), {
      reviver: e27,
      noStyle: true,
      withShadow: true
    }), n2 = this.path;
    return n2 ? t2 + n2._createBaseSVGMarkup(n2._toSVG(), {
      reviver: e27,
      withShadow: true,
      additionalTransform: nt(this.calcOwnMatrix())
    }) : t2;
  }
  _getSVGLeftTopOffsets() {
    return {
      textLeft: -this.width / 2,
      textTop: -this.height / 2,
      lineTop: this.getHeightOfLine(0)
    };
  }
  _wrapSVGTextAndBg({
    textBgRects: e27,
    textSpans: t2
  }) {
    let n2 = this.getSvgTextDecoration(this);
    return [e27.join(``), `		<text xml:space="preserve" `, `font-family="${U(this.fontFamily.replace(Yo, `'`))}" `, `font-size="${U(this.fontSize)}" `, this.fontStyle ? `font-style="${U(this.fontStyle)}" ` : ``, this.fontWeight ? `font-weight="${U(this.fontWeight)}" ` : ``, n2 ? `text-decoration="${n2}" ` : ``, this.direction === `rtl` ? `direction="rtl" ` : ``, `style="`, this.getSvgStyles(true), `"`, this.addPaintOrder(), ` >`, t2.join(``), `</text>
`];
  }
  _getSVGTextAndBg(e27, t2) {
    let n2 = [], r2 = [], i2, a2 = e27;
    this.backgroundColor && r2.push(Xo(this.backgroundColor, -this.width / 2, -this.height / 2, this.width, this.height));
    for (let e28 = 0, o2 = this._textLines.length; e28 < o2; e28++) i2 = this._getLineLeftOffset(e28), this.direction === `rtl` && (i2 += this.width), (this.textBackgroundColor || this.styleHas(`textBackgroundColor`, e28)) && this._setSVGTextLineBg(r2, e28, t2 + i2, a2), this._setSVGTextLineText(n2, e28, t2 + i2, a2), a2 += this.getHeightOfLine(e28);
    return {
      textSpans: n2,
      textBgRects: r2
    };
  }
  _createTextCharSpan(e27, t2, n2, r2, i2) {
    let a2 = o.NUM_FRACTION_DIGITS, s2 = this.getSvgSpanStyles(t2, e27 !== e27.trim() || !!e27.match(Jo)), c2 = s2 ? `style="${s2}"` : ``, l2 = t2.deltaY, u2 = l2 ? ` dy="${B(l2, a2)}" ` : ``, {
      angle: d2,
      renderLeft: f2,
      renderTop: p2,
      width: m
    } = i2, h2 = ``;
    if (f2 !== void 0) {
      let e28 = m / 2;
      d2 && (h2 = ` rotate="${B(Ie(d2), a2)}"`);
      let t3 = We({
        angle: Ie(d2)
      });
      t3[4] = f2, t3[5] = p2;
      let i3 = new N(-e28, 0).transform(t3);
      n2 = i3.x, r2 = i3.y;
    }
    return `<tspan x="${B(n2, a2)}" y="${B(r2, a2)}" ${u2}${h2}${c2}>${U(e27)}</tspan>`;
  }
  _setSVGTextLineText(e27, t2, n2, r2) {
    let i2 = this.getHeightOfLine(t2), a2 = this.textAlign.includes(En), o2 = this._textLines[t2], s2, c2, l2, u2, d2, f2 = ``, p2 = 0;
    r2 += i2 * (1 - this._fontSizeFraction) / this.lineHeight;
    for (let i3 = 0, m = o2.length - 1; i3 <= m; i3++) d2 = i3 === m || this.charSpacing || this.path, f2 += o2[i3], l2 = this.__charBounds[t2][i3], p2 === 0 ? (n2 += l2.kernedWidth - l2.width, p2 += l2.width) : p2 += l2.kernedWidth, a2 && !d2 && this._reSpaceAndTab.test(o2[i3]) && (d2 = true), d2 || (s2 = s2 || this.getCompleteStyleDeclaration(t2, i3), c2 = this.getCompleteStyleDeclaration(t2, i3 + 1), d2 = Ei(s2, c2, true)), d2 && (u2 = this._getStyleDeclaration(t2, i3), e27.push(this._createTextCharSpan(f2, u2, n2, r2, l2)), f2 = ``, s2 = c2, this.direction === `rtl` ? n2 -= p2 : n2 += p2, p2 = 0);
  }
  _setSVGTextLineBg(e27, t2, n2, r2) {
    let i2 = this._textLines[t2], a2 = this.getHeightOfLine(t2) / this.lineHeight, o2, s2 = 0, c2 = 0, l2 = this.getValueOfPropertyAt(t2, 0, `textBackgroundColor`);
    for (let u2 = 0; u2 < i2.length; u2++) {
      let {
        left: i3,
        width: d2,
        kernedWidth: f2
      } = this.__charBounds[t2][u2];
      o2 = this.getValueOfPropertyAt(t2, u2, `textBackgroundColor`), o2 === l2 ? s2 += f2 : (l2 && e27.push(Xo(l2, n2 + c2, r2, s2, a2)), c2 = i3, s2 = d2, l2 = o2);
    }
    o2 && e27.push(Xo(l2, n2 + c2, r2, s2, a2));
  }
  getSvgStyles(e27) {
    let t2 = nn(this.textDecorationColor) ? ` text-decoration-color: ${U(this[yn])};` : ``;
    return `${super.getSvgStyles(e27)} text-decoration-thickness: ${B(this.textDecorationThickness * this.getObjectScaling().y / 10, o.NUM_FRACTION_DIGITS)}%;${t2} white-space: pre;`;
  }
  getSvgSpanStyles(e27, t2) {
    let {
      fontFamily: n2,
      strokeWidth: r2,
      stroke: i2,
      fill: a2,
      fontSize: s2,
      fontStyle: c2,
      fontWeight: l2,
      textDecorationThickness: u2,
      textDecorationColor: d2,
      linethrough: f2,
      overline: p2,
      underline: m
    } = e27, h2 = this.getSvgTextDecoration({
      underline: m == null ? this.underline : m,
      overline: p2 == null ? this.overline : p2,
      linethrough: f2 == null ? this.linethrough : f2
    }), g2 = u2 || this.textDecorationThickness, _2 = d2 || this.textDecorationColor, v2 = rn(r2), y3 = an(n2), b3 = rn(s2), x3 = an(c2), S3 = rn(l2) || an(l2), C3 = an(_2);
    return [i2 ? hn(he, i2) : ``, v2 ? `stroke-width: ${U(v2)}; ` : ``, y3 ? `font-family: ${y3.includes(`'`) || y3.includes(`"`) ? U(y3) : `'${U(y3)}'`}; ` : ``, b3 ? `font-size: ${U(b3)}px; ` : ``, x3 ? `font-style: ${U(x3)}; ` : ``, S3 ? `font-weight: ${U(S3)}; ` : ``, h2 ? `text-decoration: ${h2}; text-decoration-thickness: ${B(g2 * this.getObjectScaling().y / 10, o.NUM_FRACTION_DIGITS)}%;${C3 ? ` text-decoration-color: ${U(C3)};` : ``} ` : ``, a2 ? hn(j, a2) : ``, t2 ? `white-space: pre; ` : ``].join(``);
  }
  getSvgTextDecoration(e27) {
    return [`overline`, `underline`, `line-through`].filter((t2) => e27[t2.replace(`-`, ``)]).join(` `);
  }
}]), M.setClass(Q), M.setSVGClass(Q);
var Qo = class {
  constructor(e27) {
    i(this, `target`, void 0), i(this, `__mouseDownInPlace`, false), i(this, `__dragStartFired`, false), i(this, `__isDraggingOver`, false), i(this, `__dragStartSelection`, void 0), i(this, `__dragImageDisposer`, void 0), i(this, `_dispose`, void 0), this.target = e27;
    let t2 = [this.target.on(`dragenter`, this.dragEnterHandler.bind(this)), this.target.on(`dragover`, this.dragOverHandler.bind(this)), this.target.on(`dragleave`, this.dragLeaveHandler.bind(this)), this.target.on(`dragend`, this.dragEndHandler.bind(this)), this.target.on(`drop`, this.dropHandler.bind(this))];
    this._dispose = () => {
      t2.forEach((e28) => e28()), this._dispose = void 0;
    };
  }
  isPointerOverSelection(e27) {
    let t2 = this.target, n2 = t2.getSelectionStartFromPointer(e27);
    return t2.isEditing && n2 >= t2.selectionStart && n2 <= t2.selectionEnd && t2.selectionStart < t2.selectionEnd;
  }
  start(e27) {
    return this.__mouseDownInPlace = this.isPointerOverSelection(e27);
  }
  isActive() {
    return this.__mouseDownInPlace;
  }
  end(e27) {
    let t2 = this.isActive();
    return t2 && !this.__dragStartFired && (this.target.setCursorByClick(e27), this.target.initDelayedCursor(true)), this.__mouseDownInPlace = false, this.__dragStartFired = false, this.__isDraggingOver = false, t2;
  }
  getDragStartSelection() {
    return this.__dragStartSelection;
  }
  setDragImage(e27, {
    selectionStart: t2,
    selectionEnd: n2
  }) {
    var r2;
    let i2 = this.target, a2 = i2.canvas, o2 = new N(i2.flipX ? -1 : 1, i2.flipY ? -1 : 1), s2 = i2._getCursorBoundaries(t2), c2 = new N(s2.left + s2.leftOffset, s2.top + s2.topOffset).multiply(o2).transform(i2.calcTransformMatrix()), l2 = a2.getScenePoint(e27).subtract(c2), u2 = i2.getCanvasRetinaScaling(), d2 = i2.getBoundingRect(), f2 = c2.subtract(new N(d2.left, d2.top)), p2 = a2.viewportTransform, m = f2.add(l2).transform(p2, true), h2 = i2.backgroundColor, g2 = Ti(i2.styles);
    i2.backgroundColor = ``;
    let _2 = {
      stroke: `transparent`,
      fill: `transparent`,
      textBackgroundColor: `transparent`
    };
    i2.setSelectionStyles(_2, 0, t2), i2.setSelectionStyles(_2, n2, i2.text.length), i2.dirty = true;
    let v2 = i2.toCanvasElement({
      enableRetinaScaling: a2.enableRetinaScaling,
      viewportTransform: true
    });
    i2.backgroundColor = h2, i2.styles = g2, i2.dirty = true, Ka(v2, {
      position: `fixed`,
      left: -v2.width + `px`,
      border: te,
      width: v2.width / u2 + `px`,
      height: v2.height / u2 + `px`
    }), this.__dragImageDisposer && this.__dragImageDisposer(), this.__dragImageDisposer = () => {
      v2.remove();
    }, H(e27.target || this.target.hiddenTextarea).body.appendChild(v2), (r2 = e27.dataTransfer) == null || r2.setDragImage(v2, m.x, m.y);
  }
  onDragStart(e27) {
    this.__dragStartFired = true;
    let t2 = this.target, n2 = this.isActive();
    if (n2 && e27.dataTransfer) {
      let n3 = this.__dragStartSelection = {
        selectionStart: t2.selectionStart,
        selectionEnd: t2.selectionEnd
      }, r2 = t2._text.slice(n3.selectionStart, n3.selectionEnd).join(``), i2 = __spreadValues({
        text: t2.text,
        value: r2
      }, n3);
      e27.dataTransfer.setData(`text/plain`, r2), e27.dataTransfer.setData(`application/fabric`, JSON.stringify({
        value: r2,
        styles: t2.getSelectionStyles(n3.selectionStart, n3.selectionEnd, true)
      })), e27.dataTransfer.effectAllowed = `copyMove`, this.setDragImage(e27, i2);
    }
    return t2.abortCursorAnimation(), n2;
  }
  canDrop(e27) {
    if (this.target.editable && !this.target.getActiveControl() && !e27.defaultPrevented) {
      if (this.isActive() && this.__dragStartSelection) {
        let t2 = this.target.getSelectionStartFromPointer(e27), n2 = this.__dragStartSelection;
        return t2 < n2.selectionStart || t2 > n2.selectionEnd;
      }
      return true;
    }
    return false;
  }
  targetCanDrop(e27) {
    return this.target.canDrop(e27);
  }
  dragEnterHandler({
    e: e27
  }) {
    let t2 = this.targetCanDrop(e27);
    !this.__isDraggingOver && t2 && (this.__isDraggingOver = true);
  }
  dragOverHandler(e27) {
    let {
      e: t2
    } = e27, n2 = this.targetCanDrop(t2);
    !this.__isDraggingOver && n2 ? this.__isDraggingOver = true : this.__isDraggingOver && !n2 && (this.__isDraggingOver = false), this.__isDraggingOver && (t2.preventDefault(), e27.canDrop = true, e27.dropTarget = this.target);
  }
  dragLeaveHandler() {
    (this.__isDraggingOver || this.isActive()) && (this.__isDraggingOver = false);
  }
  dropHandler(e27) {
    var t2;
    let {
      e: n2
    } = e27, r2 = n2.defaultPrevented;
    this.__isDraggingOver = false, n2.preventDefault();
    let i2 = (t2 = n2.dataTransfer) == null ? void 0 : t2.getData(`text/plain`);
    if (i2 && !r2) {
      let t3 = this.target, r3 = t3.canvas, a2 = t3.getSelectionStartFromPointer(n2), {
        styles: o2
      } = n2.dataTransfer.types.includes(`application/fabric`) ? JSON.parse(n2.dataTransfer.getData(`application/fabric`)) : {}, s2 = i2[Math.max(0, i2.length - 1)];
      if (this.__dragStartSelection) {
        let e28 = this.__dragStartSelection.selectionStart, n3 = this.__dragStartSelection.selectionEnd;
        a2 > e28 && a2 <= n3 ? a2 = e28 : a2 > n3 && (a2 -= n3 - e28), t3.removeChars(e28, n3), delete this.__dragStartSelection;
      }
      t3._reNewline.test(s2) && (t3._reNewline.test(t3._text[a2]) || a2 === t3._text.length) && (i2 = i2.trimEnd()), e27.didDrop = true, e27.dropTarget = t3, t3.insertChars(i2, o2, a2), r3.setActiveObject(t3), t3.enterEditing(n2), t3.selectionStart = Math.min(a2 + 0, t3._text.length), t3.selectionEnd = Math.min(t3.selectionStart + i2.length, t3._text.length), t3.hiddenTextarea.value = t3.text, t3._updateTextarea(), t3.hiddenTextarea.focus(), t3.fire(le, {
        index: a2 + 0,
        action: `drop`
      }), r3.fire(`text:changed`, {
        target: t3
      }), r3.contextTopDirty = true, r3.requestRenderAll();
    }
  }
  dragEndHandler({
    e: e27
  }) {
    if (this.isActive() && this.__dragStartFired && this.__dragStartSelection) {
      var t2;
      let n2 = this.target, r2 = this.target.canvas, {
        selectionStart: i2,
        selectionEnd: a2
      } = this.__dragStartSelection, o2 = ((t2 = e27.dataTransfer) == null ? void 0 : t2.dropEffect) || `none`;
      o2 === `none` ? (n2.selectionStart = i2, n2.selectionEnd = a2, n2._updateTextarea(), n2.hiddenTextarea.focus()) : (n2.clearContextTop(), o2 === `move` && (n2.removeChars(i2, a2), n2.selectionStart = n2.selectionEnd = i2, n2.hiddenTextarea && (n2.hiddenTextarea.value = n2.text), n2._updateTextarea(), n2.fire(le, {
        index: i2,
        action: `dragend`
      }), r2.fire(`text:changed`, {
        target: n2
      }), r2.requestRenderAll()), n2.exitEditing());
    }
    this.__dragImageDisposer && this.__dragImageDisposer(), delete this.__dragImageDisposer, delete this.__dragStartSelection, this.__isDraggingOver = false;
  }
  dispose() {
    this._dispose && this._dispose();
  }
};
var $o = /[ \n\.,;!\?\-]/;
var es = class extends Q {
  constructor(...e27) {
    super(...e27), i(this, `_currentCursorOpacity`, 1);
  }
  initBehavior() {
    this._tick = this._tick.bind(this), this._onTickComplete = this._onTickComplete.bind(this), this.updateSelectionOnMouseMove = this.updateSelectionOnMouseMove.bind(this);
  }
  onDeselect(e27) {
    return this.isEditing && this.exitEditing(), this.selected = false, super.onDeselect(e27);
  }
  _animateCursor({
    toValue: e27,
    duration: t2,
    delay: n2,
    onComplete: r2
  }) {
    return Mr({
      startValue: this._currentCursorOpacity,
      endValue: e27,
      duration: t2,
      delay: n2,
      onComplete: r2,
      abort: () => !this.canvas || this.selectionStart !== this.selectionEnd,
      onChange: (e28) => {
        this._currentCursorOpacity = e28, this.renderCursorOrSelection();
      }
    });
  }
  _tick(e27) {
    this._currentTickState = this._animateCursor({
      toValue: 0,
      duration: this.cursorDuration / 2,
      delay: Math.max(e27 || 0, 100),
      onComplete: this._onTickComplete
    });
  }
  _onTickComplete() {
    var e27;
    (e27 = this._currentTickCompleteState) == null || e27.abort(), this._currentTickCompleteState = this._animateCursor({
      toValue: 1,
      duration: this.cursorDuration,
      onComplete: this._tick
    });
  }
  initDelayedCursor(e27) {
    this.abortCursorAnimation(), this._tick(e27 ? 0 : this.cursorDelay);
  }
  abortCursorAnimation() {
    let e27 = false;
    [this._currentTickState, this._currentTickCompleteState].forEach((t2) => {
      t2 && !t2.isDone() && (e27 = true, t2.abort());
    }), this._currentCursorOpacity = 1, e27 && this.clearContextTop();
  }
  restartCursorIfNeeded() {
    [this._currentTickState, this._currentTickCompleteState].some((e27) => !e27 || e27.isDone()) && this.initDelayedCursor();
  }
  selectAll() {
    return this.selectionStart = 0, this.selectionEnd = this._text.length, this._fireSelectionChanged(), this._updateTextarea(), this;
  }
  cmdAll() {
    this.selectAll(), this.renderCursorOrSelection();
  }
  getSelectedText() {
    return this._text.slice(this.selectionStart, this.selectionEnd).join(``);
  }
  findWordBoundaryLeft(e27) {
    let t2 = 0, n2 = e27 - 1;
    if (this._reSpace.test(this._text[n2])) for (; this._reSpace.test(this._text[n2]); ) t2++, n2--;
    for (; /\S/.test(this._text[n2]) && n2 > -1; ) t2++, n2--;
    return e27 - t2;
  }
  findWordBoundaryRight(e27) {
    let t2 = 0, n2 = e27;
    if (this._reSpace.test(this._text[n2])) for (; this._reSpace.test(this._text[n2]); ) t2++, n2++;
    for (; /\S/.test(this._text[n2]) && n2 < this._text.length; ) t2++, n2++;
    return e27 + t2;
  }
  findLineBoundaryLeft(e27) {
    let t2 = 0, n2 = e27 - 1;
    for (; !/\n/.test(this._text[n2]) && n2 > -1; ) t2++, n2--;
    return e27 - t2;
  }
  findLineBoundaryRight(e27) {
    let t2 = 0, n2 = e27;
    for (; !/\n/.test(this._text[n2]) && n2 < this._text.length; ) t2++, n2++;
    return e27 + t2;
  }
  searchWordBoundary(e27, t2) {
    let n2 = this._text, r2 = e27 > 0 && this._reSpace.test(n2[e27]) && (t2 === -1 || !ne.test(n2[e27 - 1])) ? e27 - 1 : e27, i2 = n2[r2];
    for (; r2 > 0 && r2 < n2.length && !$o.test(i2); ) r2 += t2, i2 = n2[r2];
    return t2 === -1 && $o.test(i2) && r2++, r2;
  }
  selectWord(e27) {
    var t2;
    e27 = (t2 = e27) == null ? this.selectionStart : t2;
    let n2 = this.searchWordBoundary(e27, -1), r2 = Math.max(n2, this.searchWordBoundary(e27, 1));
    this.selectionStart = n2, this.selectionEnd = r2, this._fireSelectionChanged(), this._updateTextarea(), this.renderCursorOrSelection();
  }
  selectLine(e27) {
    var t2;
    e27 = (t2 = e27) == null ? this.selectionStart : t2;
    let n2 = this.findLineBoundaryLeft(e27), r2 = this.findLineBoundaryRight(e27);
    this.selectionStart = n2, this.selectionEnd = r2, this._fireSelectionChanged(), this._updateTextarea();
  }
  enterEditing(e27) {
    !this.isEditing && this.editable && (this.enterEditingImpl(), this.fire(`editing:entered`, e27 ? {
      e: e27
    } : void 0), this._fireSelectionChanged(), this.canvas && (this.canvas.fire(`text:editing:entered`, {
      target: this,
      e: e27
    }), this.canvas.requestRenderAll()));
  }
  enterEditingImpl() {
    this.canvas && (this.canvas.calcOffset(), this.canvas.textEditingManager.exitTextEditing()), this.isEditing = true, this.initHiddenTextarea(), this.hiddenTextarea.focus(), this.hiddenTextarea.value = this.text, this._updateTextarea(), this._saveEditingProps(), this._setEditingProps(), this._textBeforeEdit = this.text, this._tick();
  }
  updateSelectionOnMouseMove(e27) {
    if (this.getActiveControl()) return;
    let t2 = this.hiddenTextarea;
    H(t2).activeElement !== t2 && t2.focus();
    let n2 = this.getSelectionStartFromPointer(e27), r2 = this.selectionStart, i2 = this.selectionEnd;
    (n2 === this.__selectionStartOnMouseDown && r2 !== i2 || r2 !== n2 && i2 !== n2) && (n2 > this.__selectionStartOnMouseDown ? (this.selectionStart = this.__selectionStartOnMouseDown, this.selectionEnd = n2) : (this.selectionStart = n2, this.selectionEnd = this.__selectionStartOnMouseDown), this.selectionStart === r2 && this.selectionEnd === i2 || (this._fireSelectionChanged(), this._updateTextarea(), this.renderCursorOrSelection()));
  }
  _setEditingProps() {
    this.hoverCursor = `text`, this.canvas && (this.canvas.defaultCursor = this.canvas.moveCursor = `text`), this.borderColor = this.editingBorderColor, this.hasControls = this.selectable = false, this.lockMovementX = this.lockMovementY = true;
  }
  fromStringToGraphemeSelection(e27, t2, n2) {
    let r2 = n2.slice(0, e27), i2 = this.graphemeSplit(r2).length;
    if (e27 === t2) return {
      selectionStart: i2,
      selectionEnd: i2
    };
    let a2 = n2.slice(e27, t2);
    return {
      selectionStart: i2,
      selectionEnd: i2 + this.graphemeSplit(a2).length
    };
  }
  fromGraphemeToStringSelection(e27, t2, n2) {
    let r2 = n2.slice(0, e27).join(``).length;
    return e27 === t2 ? {
      selectionStart: r2,
      selectionEnd: r2
    } : {
      selectionStart: r2,
      selectionEnd: r2 + n2.slice(e27, t2).join(``).length
    };
  }
  _updateTextarea() {
    if (this.cursorOffsetCache = {}, this.hiddenTextarea) {
      if (!this.inCompositionMode) {
        let e27 = this.fromGraphemeToStringSelection(this.selectionStart, this.selectionEnd, this._text);
        this.hiddenTextarea.selectionStart = e27.selectionStart, this.hiddenTextarea.selectionEnd = e27.selectionEnd;
      }
      this.updateTextareaPosition();
    }
  }
  updateFromTextArea() {
    let {
      hiddenTextarea: e27,
      direction: t2,
      textAlign: n2,
      inCompositionMode: r2
    } = this;
    if (!e27) return;
    let i2 = n2 === `justify` ? t2 === `ltr` ? D : k : n2.replace(`justify-`, ``), a2 = this.getPositionByOrigin(i2, `top`);
    this.cursorOffsetCache = {}, this.text = e27.value, this.set(`dirty`, true), this.initDimensions(), this.setPositionByOrigin(a2, i2, `top`), this.setCoords();
    let o2 = this.fromStringToGraphemeSelection(e27.selectionStart, e27.selectionEnd, e27.value);
    this.selectionEnd = this.selectionStart = o2.selectionEnd, r2 || (this.selectionStart = o2.selectionStart), this.updateTextareaPosition();
  }
  updateTextareaPosition() {
    if (this.selectionStart === this.selectionEnd) {
      let e27 = this._calcTextareaPosition();
      this.hiddenTextarea.style.left = e27.left, this.hiddenTextarea.style.top = e27.top;
    }
  }
  _calcTextareaPosition() {
    if (!this.canvas) return {
      left: `1px`,
      top: `1px`
    };
    let e27 = this.inCompositionMode ? this.compositionStart : this.selectionStart, t2 = this._getCursorBoundaries(e27), n2 = this.get2DCursorLocation(e27), r2 = n2.lineIndex, i2 = n2.charIndex, a2 = this.getValueOfPropertyAt(r2, i2, `fontSize`) * this.lineHeight, o2 = t2.leftOffset, s2 = this.getCanvasRetinaScaling(), c2 = this.canvas.upperCanvasEl, l2 = c2.width / s2, u2 = c2.height / s2, d2 = l2 - a2, f2 = u2 - a2, p2 = new N(t2.left + o2, t2.top + t2.topOffset + a2).transform(this.calcTransformMatrix()).transform(this.canvas.viewportTransform).multiply(new N(c2.clientWidth / l2, c2.clientHeight / u2));
    return p2.x < 0 && (p2.x = 0), p2.x > d2 && (p2.x = d2), p2.y < 0 && (p2.y = 0), p2.y > f2 && (p2.y = f2), p2.x += this.canvas._offset.left, p2.y += this.canvas._offset.top, {
      left: `${p2.x}px`,
      top: `${p2.y}px`,
      fontSize: `${a2}px`,
      charHeight: a2
    };
  }
  _saveEditingProps() {
    this._savedProps = {
      hasControls: this.hasControls,
      borderColor: this.borderColor,
      lockMovementX: this.lockMovementX,
      lockMovementY: this.lockMovementY,
      hoverCursor: this.hoverCursor,
      selectable: this.selectable,
      defaultCursor: this.canvas && this.canvas.defaultCursor,
      moveCursor: this.canvas && this.canvas.moveCursor
    };
  }
  _restoreEditingProps() {
    this._savedProps && (this.hoverCursor = this._savedProps.hoverCursor, this.hasControls = this._savedProps.hasControls, this.borderColor = this._savedProps.borderColor, this.selectable = this._savedProps.selectable, this.lockMovementX = this._savedProps.lockMovementX, this.lockMovementY = this._savedProps.lockMovementY, this.canvas && (this.canvas.defaultCursor = this._savedProps.defaultCursor || this.canvas.defaultCursor, this.canvas.moveCursor = this._savedProps.moveCursor || this.canvas.moveCursor), delete this._savedProps);
  }
  exitEditingImpl() {
    let e27 = this.hiddenTextarea;
    this.selected = false, this.isEditing = false, e27 && (e27.blur && e27.blur(), e27.parentNode && e27.parentNode.removeChild(e27)), this.hiddenTextarea = null, this.abortCursorAnimation(), this.selectionStart !== this.selectionEnd && this.clearContextTop(), this.selectionEnd = this.selectionStart, this._restoreEditingProps(), this._forceClearCache && (this.initDimensions(), this.setCoords());
  }
  exitEditing() {
    let e27 = this._textBeforeEdit !== this.text;
    return this.exitEditingImpl(), this.fire(`editing:exited`), e27 && this.fire(`modified`), this.canvas && (this.canvas.fire(`text:editing:exited`, {
      target: this
    }), e27 && this.canvas.fire(`object:modified`, {
      target: this
    })), this;
  }
  _removeExtraneousStyles() {
    for (let e27 in this.styles) this._textLines[e27] || delete this.styles[e27];
  }
  removeStyleFromTo(e27, t2) {
    let {
      lineIndex: n2,
      charIndex: r2
    } = this.get2DCursorLocation(e27, true), {
      lineIndex: i2,
      charIndex: a2
    } = this.get2DCursorLocation(t2, true);
    if (n2 !== i2) {
      if (this.styles[n2]) for (let e28 = r2; e28 < this._unwrappedTextLines[n2].length; e28++) delete this.styles[n2][e28];
      if (this.styles[i2]) for (let e28 = a2; e28 < this._unwrappedTextLines[i2].length; e28++) {
        let t3 = this.styles[i2][e28];
        t3 && (this.styles[n2] || (this.styles[n2] = {}), this.styles[n2][r2 + e28 - a2] = t3);
      }
      for (let e28 = n2 + 1; e28 <= i2; e28++) delete this.styles[e28];
      this.shiftLineStyles(i2, n2 - i2);
    } else if (this.styles[n2]) {
      let e28 = this.styles[n2], t3 = a2 - r2;
      for (let t4 = r2; t4 < a2; t4++) delete e28[t4];
      for (let r3 in this.styles[n2]) {
        let n3 = parseInt(r3, 10);
        n3 >= a2 && (e28[n3 - t3] = e28[r3], delete e28[r3]);
      }
    }
  }
  shiftLineStyles(e27, t2) {
    let n2 = Object.assign({}, this.styles);
    for (let r2 in this.styles) {
      let i2 = parseInt(r2, 10);
      i2 > e27 && (this.styles[i2 + t2] = n2[i2], n2[i2 - t2] || delete this.styles[i2]);
    }
  }
  insertNewlineStyleObject(e27, t2, n2, r2) {
    let i2 = {}, a2 = this._unwrappedTextLines[e27].length, o2 = a2 === t2, s2 = false;
    n2 || (n2 = 1), this.shiftLineStyles(e27, n2);
    let c2 = this.styles[e27] ? this.styles[e27][t2 === 0 ? t2 : t2 - 1] : void 0;
    for (let n3 in this.styles[e27]) {
      let r3 = parseInt(n3, 10);
      r3 >= t2 && (s2 = true, i2[r3 - t2] = this.styles[e27][n3], o2 && t2 === 0 || delete this.styles[e27][n3]);
    }
    let l2 = false;
    for (s2 && !o2 && (this.styles[e27 + n2] = i2, l2 = true), (l2 || a2 > t2) && n2--; n2 > 0; ) r2 && r2[n2 - 1] ? this.styles[e27 + n2] = {
      0: __spreadValues({}, r2[n2 - 1])
    } : c2 ? this.styles[e27 + n2] = {
      0: __spreadValues({}, c2)
    } : delete this.styles[e27 + n2], n2--;
    this._forceClearCache = true;
  }
  insertCharStyleObject(e27, t2, n2, r2) {
    this.styles || (this.styles = {});
    let i2 = this.styles[e27], a2 = i2 ? __spreadValues({}, i2) : {};
    n2 || (n2 = 1);
    for (let e28 in a2) {
      let r3 = parseInt(e28, 10);
      r3 >= t2 && (i2[r3 + n2] = a2[r3], a2[r3 - n2] || delete i2[r3]);
    }
    if (this._forceClearCache = true, r2) {
      for (; n2--; ) Object.keys(r2[n2]).length && (this.styles[e27] || (this.styles[e27] = {}), this.styles[e27][t2 + n2] = __spreadValues({}, r2[n2]));
      return;
    }
    if (!i2) return;
    let o2 = i2[t2 ? t2 - 1 : 1];
    for (; o2 && n2--; ) this.styles[e27][t2 + n2] = __spreadValues({}, o2);
  }
  insertNewStyleBlock(e27, t2, n2) {
    let r2 = this.get2DCursorLocation(t2, true), i2 = [0], a2, o2 = 0;
    for (let t3 = 0; t3 < e27.length; t3++) e27[t3] === `
` ? (o2++, i2[o2] = 0) : i2[o2]++;
    for (i2[0] > 0 && (this.insertCharStyleObject(r2.lineIndex, r2.charIndex, i2[0], n2), n2 = n2 && n2.slice(i2[0] + 1)), o2 && this.insertNewlineStyleObject(r2.lineIndex, r2.charIndex + i2[0], o2), a2 = 1; a2 < o2; a2++) i2[a2] > 0 ? this.insertCharStyleObject(r2.lineIndex + a2, 0, i2[a2], n2) : n2 && this.styles[r2.lineIndex + a2] && n2[0] && (this.styles[r2.lineIndex + a2][0] = n2[0]), n2 = n2 && n2.slice(i2[a2] + 1);
    i2[a2] > 0 && this.insertCharStyleObject(r2.lineIndex + a2, 0, i2[a2], n2);
  }
  removeChars(e27, t2 = e27 + 1) {
    this.removeStyleFromTo(e27, t2), this._text.splice(e27, t2 - e27), this.text = this._text.join(``), this.set(`dirty`, true), this.initDimensions(), this.setCoords(), this._removeExtraneousStyles();
  }
  insertChars(e27, t2, n2, r2 = n2) {
    r2 > n2 && this.removeStyleFromTo(n2, r2);
    let i2 = this.graphemeSplit(e27);
    this.insertNewStyleBlock(i2, n2, t2), this._text = [...this._text.slice(0, n2), ...i2, ...this._text.slice(r2)], this.text = this._text.join(``), this.set(`dirty`, true), this.initDimensions(), this.setCoords(), this._removeExtraneousStyles();
  }
  setSelectionStartEndWithShift(e27, t2, n2) {
    n2 <= e27 ? (t2 === e27 ? this._selectionDirection = D : this._selectionDirection === `right` && (this._selectionDirection = D, this.selectionEnd = e27), this.selectionStart = n2) : n2 > e27 && n2 < t2 ? this._selectionDirection === `right` ? this.selectionEnd = n2 : this.selectionStart = n2 : (t2 === e27 ? this._selectionDirection = k : this._selectionDirection === `left` && (this._selectionDirection = k, this.selectionStart = t2), this.selectionEnd = n2);
  }
};
var ts = class extends es {
  initHiddenTextarea() {
    let e27 = this.canvas && H(this.canvas.getElement()) || g(), t2 = e27.createElement(`textarea`);
    Object.entries({
      autocapitalize: `off`,
      autocorrect: `off`,
      autocomplete: `off`,
      spellcheck: `false`,
      "data-fabric": `textarea`,
      wrap: `off`,
      name: `fabricTextarea`
    }).map(([e28, n3]) => t2.setAttribute(e28, n3));
    let {
      top: n2,
      left: r2,
      fontSize: i2
    } = this._calcTextareaPosition();
    t2.style.cssText = `position: absolute; top: ${n2}; left: ${r2}; z-index: -999; opacity: 0; width: 1px; height: 1px; font-size: 1px; padding-top: ${i2};`, (this.hiddenTextareaContainer || e27.body).appendChild(t2), Object.entries({
      blur: `blur`,
      keydown: `onKeyDown`,
      keyup: `onKeyUp`,
      input: `onInput`,
      copy: `copy`,
      cut: `copy`,
      paste: `paste`,
      compositionstart: `onCompositionStart`,
      compositionupdate: `onCompositionUpdate`,
      compositionend: `onCompositionEnd`
    }).map(([e28, n3]) => t2.addEventListener(e28, this[n3].bind(this))), this.hiddenTextarea = t2;
  }
  blur() {
    this.abortCursorAnimation();
  }
  onKeyDown(e27) {
    if (!this.isEditing) return;
    let t2 = this.direction === `rtl` ? this.keysMapRtl : this.keysMap;
    if (e27.keyCode in t2) this[t2[e27.keyCode]](e27);
    else {
      if (!(e27.keyCode in this.ctrlKeysMapDown) || !e27.ctrlKey && !e27.metaKey) return;
      this[this.ctrlKeysMapDown[e27.keyCode]](e27);
    }
    e27.stopImmediatePropagation(), e27.preventDefault(), e27.keyCode >= 33 && e27.keyCode <= 40 ? (this.inCompositionMode = false, this.clearContextTop(), this.renderCursorOrSelection()) : this.canvas && this.canvas.requestRenderAll();
  }
  onKeyUp(e27) {
    !this.isEditing || this._copyDone || this.inCompositionMode ? this._copyDone = false : e27.keyCode in this.ctrlKeysMapUp && (e27.ctrlKey || e27.metaKey) && (this[this.ctrlKeysMapUp[e27.keyCode]](e27), e27.stopImmediatePropagation(), e27.preventDefault(), this.canvas && this.canvas.requestRenderAll());
  }
  onInput(e27) {
    let t2 = this.fromPaste, {
      value: n2,
      selectionStart: r2,
      selectionEnd: i2
    } = this.hiddenTextarea;
    if (this.fromPaste = false, e27 && e27.stopPropagation(), !this.isEditing) return;
    let a2 = () => {
      this.updateFromTextArea(), this.fire(le), this.canvas && (this.canvas.fire(`text:changed`, {
        target: this
      }), this.canvas.requestRenderAll());
    };
    if (this.hiddenTextarea.value === ``) return this.styles = {}, void a2();
    let s2 = this._splitTextIntoLines(n2).graphemeText, c2 = this._text.length, l2 = s2.length, u2 = this.selectionStart, d2 = this.selectionEnd, f2 = u2 !== d2, p2, m, g2, _2, v2 = l2 - c2, y3 = this.fromStringToGraphemeSelection(r2, i2, n2), b3 = u2 > y3.selectionStart;
    f2 ? (m = this._text.slice(u2, d2), v2 += d2 - u2) : l2 < c2 && (m = b3 ? this._text.slice(d2 + v2, d2) : this._text.slice(u2, u2 - v2));
    let x3 = s2.slice(y3.selectionEnd - v2, y3.selectionEnd);
    if (m && m.length && (x3.length && (p2 = this.getSelectionStyles(u2, u2 + 1, false), p2 = x3.map(() => p2[0])), f2 ? (g2 = u2, _2 = d2) : b3 ? (g2 = d2 - m.length, _2 = d2) : (g2 = d2, _2 = d2 + m.length), this.removeStyleFromTo(g2, _2)), x3.length) {
      let {
        copyPasteData: e28
      } = h();
      t2 && x3.join(``) === e28.copiedText && !o.disableStyleCopyPaste && (p2 = e28.copiedTextStyle), this.insertNewStyleBlock(x3, u2, p2);
    }
    a2();
  }
  onCompositionStart() {
    this.inCompositionMode = true;
  }
  onCompositionEnd() {
    this.inCompositionMode = false;
  }
  onCompositionUpdate({
    target: e27
  }) {
    let {
      selectionStart: t2,
      selectionEnd: n2
    } = e27;
    this.compositionStart = t2, this.compositionEnd = n2, this.updateTextareaPosition();
  }
  copy() {
    if (this.selectionStart === this.selectionEnd) return;
    let {
      copyPasteData: e27
    } = h();
    e27.copiedText = this.getSelectedText(), o.disableStyleCopyPaste ? e27.copiedTextStyle = void 0 : e27.copiedTextStyle = this.getSelectionStyles(this.selectionStart, this.selectionEnd, true), this._copyDone = true;
  }
  paste() {
    this.fromPaste = true;
  }
  _getWidthBeforeCursor(e27, t2) {
    let n2, r2 = this._getLineLeftOffset(e27);
    return t2 > 0 && (n2 = this.__charBounds[e27][t2 - 1], r2 += n2.left + n2.width), r2;
  }
  getDownCursorOffset(e27, t2) {
    let n2 = this._getSelectionForOffset(e27, t2), r2 = this.get2DCursorLocation(n2), i2 = r2.lineIndex;
    if (i2 === this._textLines.length - 1 || e27.metaKey || e27.keyCode === 34) return this._text.length - n2;
    let a2 = r2.charIndex, o2 = this._getWidthBeforeCursor(i2, a2), s2 = this._getIndexOnLine(i2 + 1, o2);
    return this._textLines[i2].slice(a2).length + s2 + 1 + this.missingNewlineOffset(i2);
  }
  _getSelectionForOffset(e27, t2) {
    return e27.shiftKey && this.selectionStart !== this.selectionEnd && t2 ? this.selectionEnd : this.selectionStart;
  }
  getUpCursorOffset(e27, t2) {
    let n2 = this._getSelectionForOffset(e27, t2), r2 = this.get2DCursorLocation(n2), i2 = r2.lineIndex;
    if (i2 === 0 || e27.metaKey || e27.keyCode === 33) return -n2;
    let a2 = r2.charIndex, o2 = this._getWidthBeforeCursor(i2, a2), s2 = this._getIndexOnLine(i2 - 1, o2), c2 = this._textLines[i2].slice(0, a2), l2 = this.missingNewlineOffset(i2 - 1);
    return -this._textLines[i2 - 1].length + s2 - c2.length + (1 - l2);
  }
  _getIndexOnLine(e27, t2) {
    let n2 = this._textLines[e27], r2, i2, a2 = this._getLineLeftOffset(e27), o2 = 0;
    for (let s2 = 0, c2 = n2.length; s2 < c2; s2++) if (r2 = this.__charBounds[e27][s2].width, a2 += r2, a2 > t2) {
      i2 = true;
      let e28 = a2 - r2, n3 = a2, c3 = Math.abs(e28 - t2);
      o2 = Math.abs(n3 - t2) < c3 ? s2 : s2 - 1;
      break;
    }
    return i2 || (o2 = n2.length - 1), o2;
  }
  moveCursorDown(e27) {
    this.selectionStart >= this._text.length && this.selectionEnd >= this._text.length || this._moveCursorUpOrDown(`Down`, e27);
  }
  moveCursorUp(e27) {
    this.selectionStart === 0 && this.selectionEnd === 0 || this._moveCursorUpOrDown(`Up`, e27);
  }
  _moveCursorUpOrDown(e27, t2) {
    let n2 = this[`get${e27}CursorOffset`](t2, this._selectionDirection === k);
    if (t2.shiftKey ? this.moveCursorWithShift(n2) : this.moveCursorWithoutShift(n2), n2 !== 0) {
      let e28 = this.text.length;
      this.selectionStart = Vn(0, this.selectionStart, e28), this.selectionEnd = Vn(0, this.selectionEnd, e28), this.abortCursorAnimation(), this.initDelayedCursor(), this._fireSelectionChanged(), this._updateTextarea();
    }
  }
  moveCursorWithShift(e27) {
    let t2 = this._selectionDirection === `left` ? this.selectionStart + e27 : this.selectionEnd + e27;
    return this.setSelectionStartEndWithShift(this.selectionStart, this.selectionEnd, t2), e27 !== 0;
  }
  moveCursorWithoutShift(e27) {
    return e27 < 0 ? (this.selectionStart += e27, this.selectionEnd = this.selectionStart) : (this.selectionEnd += e27, this.selectionStart = this.selectionEnd), e27 !== 0;
  }
  moveCursorLeft(e27) {
    this.selectionStart === 0 && this.selectionEnd === 0 || this._moveCursorLeftOrRight(`Left`, e27);
  }
  _move(e27, t2, n2) {
    let r2;
    if (e27.altKey) r2 = this[`findWordBoundary${n2}`](this[t2]);
    else {
      if (!e27.metaKey && e27.keyCode !== 35 && e27.keyCode !== 36) return this[t2] += n2 === `Left` ? -1 : 1, true;
      r2 = this[`findLineBoundary${n2}`](this[t2]);
    }
    return r2 !== void 0 && this[t2] !== r2 && (this[t2] = r2, true);
  }
  _moveLeft(e27, t2) {
    return this._move(e27, t2, `Left`);
  }
  _moveRight(e27, t2) {
    return this._move(e27, t2, `Right`);
  }
  moveCursorLeftWithoutShift(e27) {
    let t2 = true;
    return this._selectionDirection = D, this.selectionEnd === this.selectionStart && this.selectionStart !== 0 && (t2 = this._moveLeft(e27, `selectionStart`)), this.selectionEnd = this.selectionStart, t2;
  }
  moveCursorLeftWithShift(e27) {
    return this._selectionDirection === `right` && this.selectionStart !== this.selectionEnd ? this._moveLeft(e27, `selectionEnd`) : this.selectionStart === 0 ? void 0 : (this._selectionDirection = D, this._moveLeft(e27, `selectionStart`));
  }
  moveCursorRight(e27) {
    this.selectionStart >= this._text.length && this.selectionEnd >= this._text.length || this._moveCursorLeftOrRight(`Right`, e27);
  }
  _moveCursorLeftOrRight(e27, t2) {
    let n2 = `moveCursor${e27}${t2.shiftKey ? `WithShift` : `WithoutShift`}`;
    this._currentCursorOpacity = 1, this[n2](t2) && (this.abortCursorAnimation(), this.initDelayedCursor(), this._fireSelectionChanged(), this._updateTextarea());
  }
  moveCursorRightWithShift(e27) {
    return this._selectionDirection === `left` && this.selectionStart !== this.selectionEnd ? this._moveRight(e27, `selectionStart`) : this.selectionEnd === this._text.length ? void 0 : (this._selectionDirection = k, this._moveRight(e27, `selectionEnd`));
  }
  moveCursorRightWithoutShift(e27) {
    let t2 = true;
    return this._selectionDirection = k, this.selectionStart === this.selectionEnd ? (t2 = this._moveRight(e27, `selectionStart`), this.selectionEnd = this.selectionStart) : this.selectionStart = this.selectionEnd, t2;
  }
};
var ns = (e27) => !!e27.button;
var rs = class extends ts {
  constructor(...e27) {
    super(...e27), i(this, `draggableTextDelegate`, void 0);
  }
  initBehavior() {
    this.on(`mousedown`, this._mouseDownHandler), this.on(`mouseup`, this.mouseUpHandler), this.on(`mousedblclick`, this.doubleClickHandler), this.on(`mousetripleclick`, this.tripleClickHandler), this.draggableTextDelegate = new Qo(this), super.initBehavior();
  }
  shouldStartDragging() {
    return this.draggableTextDelegate.isActive();
  }
  onDragStart(e27) {
    return this.draggableTextDelegate.onDragStart(e27);
  }
  canDrop(e27) {
    return this.draggableTextDelegate.canDrop(e27);
  }
  doubleClickHandler(e27) {
    this.isEditing && (this.selectWord(this.getSelectionStartFromPointer(e27.e)), this.renderCursorOrSelection());
  }
  tripleClickHandler(e27) {
    this.isEditing && (this.selectLine(this.getSelectionStartFromPointer(e27.e)), this.renderCursorOrSelection());
  }
  _mouseDownHandler({
    e: e27,
    alreadySelected: t2
  }) {
    this.canvas && this.editable && !ns(e27) && !this.getActiveControl() && (this.draggableTextDelegate.start(e27) || (this.canvas.textEditingManager.register(this), t2 && (this.inCompositionMode = false, this.setCursorByClick(e27)), this.isEditing && (this.__selectionStartOnMouseDown = this.selectionStart, this.selectionStart === this.selectionEnd && this.abortCursorAnimation(), this.renderCursorOrSelection()), this.selected || (this.selected = t2 || this.isEditing)));
  }
  mouseUpHandler({
    e: e27,
    transform: t2
  }) {
    let n2 = this.draggableTextDelegate.end(e27);
    if (this.canvas) {
      this.canvas.textEditingManager.unregister(this);
      let e28 = this.canvas._activeObject;
      if (e28 && e28 !== this) return;
    }
    !this.editable || this.group && !this.group.interactive || t2 && t2.actionPerformed || ns(e27) || n2 || this.selected && !this.getActiveControl() && (this.enterEditing(e27), this.selectionStart === this.selectionEnd ? this.initDelayedCursor(true) : this.renderCursorOrSelection());
  }
  setCursorByClick(e27) {
    let t2 = this.getSelectionStartFromPointer(e27), n2 = this.selectionStart, r2 = this.selectionEnd;
    e27.shiftKey ? this.setSelectionStartEndWithShift(n2, r2, t2) : (this.selectionStart = t2, this.selectionEnd = t2), this.isEditing && (this._fireSelectionChanged(), this._updateTextarea());
  }
  getSelectionStartFromPointer(e27) {
    let t2 = this.canvas.getScenePoint(e27).transform(R(this.calcTransformMatrix())).add(new N(-this._getLeftOffset(), -this._getTopOffset())), n2 = 0, r2 = 0, i2 = 0;
    for (let e28 = 0; e28 < this._textLines.length && n2 <= t2.y; e28++) n2 += this.getHeightOfLine(e28), i2 = e28, e28 > 0 && (r2 += this._textLines[e28 - 1].length + this.missingNewlineOffset(e28 - 1));
    let a2 = Math.abs(this._getLineLeftOffset(i2)), o2 = this._textLines[i2].length, s2 = this.__charBounds[i2];
    for (let e28 = 0; e28 < o2; e28++) {
      let n3 = a2 + s2[e28].kernedWidth;
      if (t2.x <= n3) {
        Math.abs(t2.x - n3) <= Math.abs(t2.x - a2) && r2++;
        break;
      }
      a2 = n3, r2++;
    }
    return Math.min(this.flipX ? o2 - r2 : r2, this._text.length);
  }
};
var is = `moveCursorUp`;
var as = `moveCursorDown`;
var os = `moveCursorLeft`;
var ss = `moveCursorRight`;
var cs = `exitEditing`;
var ls = (e27, t2) => {
  let n2 = t2.getRetinaScaling();
  e27.setTransform(n2, 0, 0, n2, 0, 0);
  let r2 = t2.viewportTransform;
  e27.transform(r2[0], r2[1], r2[2], r2[3], r2[4], r2[5]);
};
var us = {
  selectionStart: 0,
  selectionEnd: 0,
  selectionColor: `rgba(17,119,255,0.3)`,
  isEditing: false,
  editable: true,
  editingBorderColor: `rgba(102,153,255,0.25)`,
  cursorWidth: 2,
  cursorColor: ``,
  cursorDelay: 1e3,
  cursorDuration: 600,
  caching: true,
  hiddenTextareaContainer: null,
  keysMap: {
    9: cs,
    27: cs,
    33: is,
    34: as,
    35: ss,
    36: os,
    37: os,
    38: is,
    39: ss,
    40: as
  },
  keysMapRtl: {
    9: cs,
    27: cs,
    33: is,
    34: as,
    35: os,
    36: ss,
    37: ss,
    38: is,
    39: os,
    40: as
  },
  ctrlKeysMapDown: {
    65: `cmdAll`
  },
  ctrlKeysMapUp: {
    67: `copy`,
    88: `cut`
  },
  _selectionDirection: null,
  _reSpace: /\s|\r?\n/,
  inCompositionMode: false
};
var ds = class e21 extends rs {
  static getDefaults() {
    return __spreadValues(__spreadValues({}, super.getDefaults()), e21.ownDefaults);
  }
  get type() {
    let e27 = super.type;
    return e27 === `itext` ? `i-text` : e27;
  }
  constructor(t2, n2) {
    super(t2, __spreadValues(__spreadValues({}, e21.ownDefaults), n2)), this.initBehavior();
  }
  _set(e27, t2) {
    return this.isEditing && this._savedProps && e27 in this._savedProps ? (this._savedProps[e27] = t2, this) : (e27 === `canvas` && (this.canvas instanceof ho && this.canvas.textEditingManager.remove(this), t2 instanceof ho && t2.textEditingManager.add(this)), super._set(e27, t2));
  }
  setSelectionStart(e27) {
    e27 = Math.max(e27, 0), this._updateAndFire(`selectionStart`, e27);
  }
  setSelectionEnd(e27) {
    e27 = Math.min(e27, this.text.length), this._updateAndFire(`selectionEnd`, e27);
  }
  _updateAndFire(e27, t2) {
    this[e27] !== t2 && (this._fireSelectionChanged(), this[e27] = t2), this._updateTextarea();
  }
  _fireSelectionChanged() {
    this.fire(`selection:changed`), this.canvas && this.canvas.fire(`text:selection:changed`, {
      target: this
    });
  }
  initDimensions() {
    this.isEditing && this.initDelayedCursor(), super.initDimensions();
  }
  getSelectionStyles(e27 = this.selectionStart || 0, t2 = this.selectionEnd, n2) {
    return super.getSelectionStyles(e27, t2, n2);
  }
  setSelectionStyles(e27, t2 = this.selectionStart || 0, n2 = this.selectionEnd) {
    return super.setSelectionStyles(e27, t2, n2);
  }
  get2DCursorLocation(e27 = this.selectionStart, t2) {
    return super.get2DCursorLocation(e27, t2);
  }
  render(e27) {
    super.render(e27), this.cursorOffsetCache = {}, this.renderCursorOrSelection();
  }
  toCanvasElement(e27) {
    let t2 = this.isEditing;
    this.isEditing = false;
    let n2 = super.toCanvasElement(e27);
    return this.isEditing = t2, n2;
  }
  renderCursorOrSelection() {
    if (!this.isEditing || !this.canvas) return;
    let e27 = this.clearContextTop(true);
    if (!e27) return;
    let t2 = this._getCursorBoundaries(), n2 = this.findAncestorsWithClipPath(), r2 = n2.length > 0, i2, a2 = e27;
    if (r2) {
      i2 = F(e27.canvas), a2 = i2.getContext(`2d`), ls(a2, this.canvas);
      let t3 = this.calcTransformMatrix();
      a2.transform(t3[0], t3[1], t3[2], t3[3], t3[4], t3[5]);
    }
    if (this.selectionStart !== this.selectionEnd || this.inCompositionMode ? this.renderSelection(a2, t2) : this.renderCursor(a2, t2), r2) for (let t3 of n2) {
      let n3 = t3.clipPath, r3 = F(e27.canvas), i3 = r3.getContext(`2d`);
      if (ls(i3, this.canvas), !n3.absolutePositioned) {
        let e28 = t3.calcTransformMatrix();
        i3.transform(e28[0], e28[1], e28[2], e28[3], e28[4], e28[5]);
      }
      n3.transform(i3), n3.drawObject(i3, true, {}), this.drawClipPathOnCache(a2, n3, r3);
    }
    r2 && (e27.setTransform(1, 0, 0, 1, 0, 0), e27.drawImage(i2, 0, 0)), this.canvas.contextTopDirty = true, e27.restore();
  }
  findAncestorsWithClipPath() {
    let e27 = [], t2 = this;
    for (; t2; ) t2.clipPath && e27.push(t2), t2 = t2.parent;
    return e27;
  }
  _getCursorBoundaries(e27 = this.selectionStart, t2) {
    let n2 = this._getLeftOffset(), r2 = this._getTopOffset(), i2 = this._getCursorBoundariesOffsets(e27, t2);
    return {
      left: n2,
      top: r2,
      leftOffset: i2.left,
      topOffset: i2.top
    };
  }
  _getCursorBoundariesOffsets(e27, t2) {
    return t2 ? this.__getCursorBoundariesOffsets(e27) : this.cursorOffsetCache && `top` in this.cursorOffsetCache ? this.cursorOffsetCache : this.cursorOffsetCache = this.__getCursorBoundariesOffsets(e27);
  }
  __getCursorBoundariesOffsets(e27) {
    let t2 = 0, n2 = 0, {
      charIndex: r2,
      lineIndex: i2
    } = this.get2DCursorLocation(e27), {
      textAlign: a2,
      direction: o2
    } = this;
    for (let e28 = 0; e28 < i2; e28++) t2 += this.getHeightOfLine(e28);
    let s2 = this._getLineLeftOffset(i2), c2 = this.__charBounds[i2][r2];
    c2 && (n2 = c2.left), this.charSpacing !== 0 && r2 === this._textLines[i2].length && (n2 -= this._getWidthOfCharSpacing());
    let l2 = s2 + (n2 > 0 ? n2 : 0);
    return o2 === `rtl` && (a2 === `right` || a2 === `justify` || a2 === `justify-right` ? l2 *= -1 : a2 === `left` || a2 === `justify-left` ? l2 = s2 - (n2 > 0 ? n2 : 0) : a2 !== `center` && a2 !== `justify-center` || (l2 = s2 - (n2 > 0 ? n2 : 0))), {
      top: t2,
      left: l2
    };
  }
  renderCursorAt(e27) {
    this._renderCursor(this.canvas.contextTop, this._getCursorBoundaries(e27, true), e27);
  }
  renderCursor(e27, t2) {
    this._renderCursor(e27, t2, this.selectionStart);
  }
  getCursorRenderingData(e27 = this.selectionStart, t2 = this._getCursorBoundaries(e27)) {
    let n2 = this.get2DCursorLocation(e27), r2 = n2.lineIndex, i2 = n2.charIndex > 0 ? n2.charIndex - 1 : 0, a2 = this.getValueOfPropertyAt(r2, i2, `fontSize`), o2 = this.getObjectScaling().x * this.canvas.getZoom(), s2 = this.cursorWidth / o2, c2 = this.getValueOfPropertyAt(r2, i2, `deltaY`), l2 = t2.topOffset + (1 - this._fontSizeFraction) * this.getHeightOfLine(r2) / this.lineHeight - a2 * (1 - this._fontSizeFraction);
    return {
      color: this.cursorColor || this.getValueOfPropertyAt(r2, i2, `fill`),
      opacity: this._currentCursorOpacity,
      left: t2.left + t2.leftOffset - s2 / 2,
      top: l2 + t2.top + c2,
      width: s2,
      height: a2
    };
  }
  _renderCursor(e27, t2, n2) {
    let {
      color: r2,
      opacity: i2,
      left: a2,
      top: o2,
      width: s2,
      height: c2
    } = this.getCursorRenderingData(n2, t2);
    e27.fillStyle = r2, e27.globalAlpha = i2, e27.fillRect(a2, o2, s2, c2);
  }
  renderSelection(e27, t2) {
    let n2 = {
      selectionStart: this.inCompositionMode ? this.hiddenTextarea.selectionStart : this.selectionStart,
      selectionEnd: this.inCompositionMode ? this.hiddenTextarea.selectionEnd : this.selectionEnd
    };
    this._renderSelection(e27, n2, t2);
  }
  renderDragSourceEffect() {
    let e27 = this.draggableTextDelegate.getDragStartSelection();
    this._renderSelection(this.canvas.contextTop, e27, this._getCursorBoundaries(e27.selectionStart, true));
  }
  renderDropTargetEffect(e27) {
    let t2 = this.getSelectionStartFromPointer(e27);
    this.renderCursorAt(t2);
  }
  _renderSelection(e27, t2, n2) {
    let {
      textAlign: r2,
      direction: i2
    } = this, a2 = t2.selectionStart, o2 = t2.selectionEnd, s2 = r2.includes(En), c2 = this.get2DCursorLocation(a2), l2 = this.get2DCursorLocation(o2), u2 = c2.lineIndex, d2 = l2.lineIndex, f2 = c2.charIndex < 0 ? 0 : c2.charIndex, p2 = l2.charIndex < 0 ? 0 : l2.charIndex;
    for (let t3 = u2; t3 <= d2; t3++) {
      let a3 = this._getLineLeftOffset(t3) || 0, o3 = this.getHeightOfLine(t3), c3 = 0, l3 = 0;
      if (t3 === u2 && (c3 = this.__charBounds[u2][f2].left), t3 >= u2 && t3 < d2) l3 = s2 && !this.isEndOfWrapping(t3) ? this.width : this.getLineWidth(t3) || 5;
      else if (t3 === d2) if (p2 === 0) l3 = this.__charBounds[d2][p2].left;
      else {
        let e28 = this._getWidthOfCharSpacing();
        l3 = this.__charBounds[d2][p2 - 1].left + this.__charBounds[d2][p2 - 1].width - e28;
      }
      let m = o3;
      (this.lineHeight < 1 || t3 === d2 && this.lineHeight > 1) && (o3 /= this.lineHeight);
      let h2 = n2.left + a3 + c3, g2 = o3, _2 = 0, v2 = l3 - c3;
      this.inCompositionMode ? (e27.fillStyle = this.compositionColor || `black`, g2 = 1, _2 = o3) : e27.fillStyle = this.selectionColor, i2 === `rtl` && (r2 === `right` || r2 === `justify` || r2 === `justify-right` ? h2 = this.width - h2 - v2 : r2 === `left` || r2 === `justify-left` ? h2 = n2.left + a3 - l3 : r2 !== `center` && r2 !== `justify-center` || (h2 = n2.left + a3 - l3)), e27.fillRect(h2, n2.top + n2.topOffset + _2, v2, g2), n2.topOffset += m;
    }
  }
  getCurrentCharFontSize() {
    let e27 = this._getCurrentCharIndex();
    return this.getValueOfPropertyAt(e27.l, e27.c, `fontSize`);
  }
  getCurrentCharColor() {
    let e27 = this._getCurrentCharIndex();
    return this.getValueOfPropertyAt(e27.l, e27.c, j);
  }
  _getCurrentCharIndex() {
    let e27 = this.get2DCursorLocation(this.selectionStart, true), t2 = e27.charIndex > 0 ? e27.charIndex - 1 : 0;
    return {
      l: e27.lineIndex,
      c: t2
    };
  }
  dispose() {
    this.exitEditingImpl(), this.draggableTextDelegate.dispose(), super.dispose();
  }
};
i(ds, `ownDefaults`, us), i(ds, `type`, `IText`), M.setClass(ds), M.setClass(ds, `i-text`);
var fs = class e22 extends ds {
  static getDefaults() {
    return __spreadValues(__spreadValues({}, super.getDefaults()), e22.ownDefaults);
  }
  constructor(t2, n2) {
    super(t2, __spreadValues(__spreadValues({}, e22.ownDefaults), n2));
  }
  static createControls() {
    return {
      controls: gi()
    };
  }
  initDimensions() {
    this.initialized && (this.isEditing && this.initDelayedCursor(), this._clearCache(), this.dynamicMinWidth = 0, this._styleMap = this._generateStyleMap(this._splitText()), this.dynamicMinWidth > this.width && this._set(`width`, this.dynamicMinWidth), this.textAlign.includes(`justify`) && this.enlargeSpaces(), this.height = this.calcTextHeight());
  }
  _generateStyleMap(e27) {
    let t2 = 0, n2 = 0, r2 = 0, i2 = {};
    for (let a2 = 0; a2 < e27.graphemeLines.length; a2++) e27.graphemeText[r2] === `
` && a2 > 0 ? (n2 = 0, r2++, t2++) : !this.splitByGrapheme && this._reSpaceAndTab.test(e27.graphemeText[r2]) && a2 > 0 && (n2++, r2++), i2[a2] = {
      line: t2,
      offset: n2
    }, r2 += e27.graphemeLines[a2].length, n2 += e27.graphemeLines[a2].length;
    return i2;
  }
  styleHas(e27, t2) {
    if (this._styleMap && !this.isWrapping) {
      let e28 = this._styleMap[t2];
      e28 && (t2 = e28.line);
    }
    return super.styleHas(e27, t2);
  }
  isEmptyStyles(e27) {
    if (!this.styles) return true;
    let t2, n2, r2 = 0, i2 = false, a2 = this._styleMap[e27], o2 = this._styleMap[e27 + 1];
    a2 && (e27 = a2.line, r2 = a2.offset), o2 && (t2 = o2.line, i2 = t2 === e27, n2 = o2.offset);
    let s2 = e27 === void 0 ? this.styles : {
      line: this.styles[e27]
    };
    for (let e28 in s2) for (let t3 in s2[e28]) {
      let a3 = parseInt(t3, 10);
      if (a3 >= r2 && (!i2 || a3 < n2)) for (let n3 in s2[e28][t3]) return false;
    }
    return true;
  }
  _getStyleDeclaration(e27, t2) {
    if (this._styleMap && !this.isWrapping) {
      let n2 = this._styleMap[e27];
      if (!n2) return {};
      e27 = n2.line, t2 = n2.offset + t2;
    }
    return super._getStyleDeclaration(e27, t2);
  }
  _setStyleDeclaration(e27, t2, n2) {
    let r2 = this._styleMap[e27];
    super._setStyleDeclaration(r2.line, r2.offset + t2, n2);
  }
  _deleteStyleDeclaration(e27, t2) {
    let n2 = this._styleMap[e27];
    super._deleteStyleDeclaration(n2.line, n2.offset + t2);
  }
  _getLineStyle(e27) {
    let t2 = this._styleMap[e27];
    return !!this.styles[t2.line];
  }
  _setLineStyle(e27) {
    let t2 = this._styleMap[e27];
    super._setLineStyle(t2.line);
  }
  _wrapText(e27, t2) {
    this.isWrapping = true;
    let n2 = this.getGraphemeDataForRender(e27), r2 = [];
    for (let e28 = 0; e28 < n2.wordsData.length; e28++) r2.push(...this._wrapLine(e28, t2, n2));
    return this.isWrapping = false, r2;
  }
  getGraphemeDataForRender(e27) {
    let t2 = this.splitByGrapheme, n2 = t2 ? `` : ` `, r2 = 0;
    return {
      wordsData: e27.map((e28, i2) => {
        let a2 = 0, o2 = t2 ? this.graphemeSplit(e28) : this.wordSplit(e28);
        return o2.length === 0 ? [{
          word: [],
          width: 0
        }] : o2.map((e29) => {
          let o3 = t2 ? [e29] : this.graphemeSplit(e29), s2 = this._measureWord(o3, i2, a2);
          return r2 = Math.max(s2, r2), a2 += o3.length + n2.length, {
            word: o3,
            width: s2
          };
        });
      }),
      largestWordWidth: r2
    };
  }
  _measureWord(e27, t2, n2 = 0) {
    let r2, i2 = 0;
    for (let a2 = 0, o2 = e27.length; a2 < o2; a2++) i2 += this._getGraphemeBox(e27[a2], t2, a2 + n2, r2, true).kernedWidth, r2 = e27[a2];
    return i2;
  }
  wordSplit(e27) {
    return e27.split(this._wordJoiners);
  }
  _wrapLine(e27, t2, {
    largestWordWidth: n2,
    wordsData: r2
  }, i2 = 0) {
    let a2 = this._getWidthOfCharSpacing(), o2 = this.splitByGrapheme, s2 = [], c2 = o2 ? `` : ` `, l2 = 0, u2 = [], d2 = 0, f2 = 0, p2 = true;
    t2 -= i2;
    let m = Math.max(t2, n2, this.dynamicMinWidth), h2 = r2[e27], g2;
    for (g2 = 0; g2 < h2.length; g2++) {
      let {
        word: t3,
        width: n3
      } = h2[g2];
      d2 += t3.length, l2 += f2 + n3 - a2, l2 > m && !p2 ? (s2.push(u2), u2 = [], l2 = n3, p2 = true) : l2 += a2, p2 || o2 || u2.push(c2), u2 = u2.concat(t3), f2 = o2 ? 0 : this._measureWord([c2], e27, d2), d2++, p2 = false;
    }
    return g2 && s2.push(u2), n2 + i2 > this.dynamicMinWidth && (this.dynamicMinWidth = n2 - a2 + i2), s2;
  }
  isEndOfWrapping(e27) {
    return !this._styleMap[e27 + 1] || this._styleMap[e27 + 1].line !== this._styleMap[e27].line;
  }
  missingNewlineOffset(e27, t2) {
    return this.splitByGrapheme && !t2 ? +!!this.isEndOfWrapping(e27) : 1;
  }
  _splitTextIntoLines(e27) {
    let t2 = super._splitTextIntoLines(e27), n2 = this._wrapText(t2.lines, this.width), r2 = Array(n2.length);
    for (let e28 = 0; e28 < n2.length; e28++) r2[e28] = n2[e28].join(``);
    return t2.lines = r2, t2.graphemeLines = n2, t2;
  }
  getMinWidth() {
    return Math.max(this.minWidth, this.dynamicMinWidth);
  }
  _removeExtraneousStyles() {
    let e27 = /* @__PURE__ */ new Map();
    for (let t2 in this._styleMap) {
      let n2 = parseInt(t2, 10);
      if (this._textLines[n2]) {
        let n3 = this._styleMap[t2].line;
        e27.set(`${n3}`, true);
      }
    }
    for (let t2 in this.styles) e27.has(t2) || delete this.styles[t2];
  }
  toObject(e27 = []) {
    return super.toObject([`minWidth`, `splitByGrapheme`, ...e27]);
  }
};
i(fs, `type`, `Textbox`), i(fs, `textLayoutProperties`, [...ds.textLayoutProperties, `width`]), i(fs, `ownDefaults`, {
  minWidth: 20,
  dynamicMinWidth: 2,
  lockScalingFlip: true,
  noScaleCache: false,
  _wordJoiners: /[ \t\r]/,
  splitByGrapheme: false
}), M.setClass(fs);
var ps = class extends ra {
  shouldPerformLayout(e27) {
    return !!e27.target.clipPath && super.shouldPerformLayout(e27);
  }
  shouldLayoutClipPath() {
    return false;
  }
  calcLayoutResult(e27, t2) {
    let {
      target: n2
    } = e27, {
      clipPath: r2,
      group: i2
    } = n2;
    if (!r2 || !this.shouldPerformLayout(e27)) return;
    let {
      width: a2,
      height: o2
    } = wt(na(n2, r2)), s2 = new N(a2, o2);
    if (r2.absolutePositioned) return {
      center: Mt(r2.getRelativeCenterPoint(), void 0, i2 ? i2.calcTransformMatrix() : void 0),
      size: s2
    };
    {
      let i3 = r2.getRelativeCenterPoint().transform(n2.calcOwnMatrix(), true);
      if (this.shouldPerformLayout(e27)) {
        let {
          center: n3 = new N(),
          correction: r3 = new N()
        } = this.calcBoundingBox(t2, e27) || {};
        return {
          center: n3.add(i3),
          correction: r3.subtract(i3),
          size: s2
        };
      }
      return {
        center: n2.getRelativeCenterPoint().add(i3),
        size: s2
      };
    }
  }
};
i(ps, `type`, `clip-path`), M.setClass(ps);
var ms = class extends ra {
  getInitialSize({
    target: e27
  }, {
    size: t2
  }) {
    return new N(e27.width || t2.x, e27.height || t2.y);
  }
};
i(ms, `type`, `fixed`), M.setClass(ms);
var hs = class extends oa {
  subscribeTargets(e27) {
    let t2 = e27.target;
    e27.targets.reduce((e28, t3) => (t3.parent && e28.add(t3.parent), e28), /* @__PURE__ */ new Set()).forEach((e28) => {
      e28.layoutManager.subscribeTargets({
        target: e28,
        targets: [t2]
      });
    });
  }
  unsubscribeTargets(e27) {
    let t2 = e27.target, n2 = t2.getObjects();
    e27.targets.reduce((e28, t3) => (t3.parent && e28.add(t3.parent), e28), /* @__PURE__ */ new Set()).forEach((e28) => {
      !n2.some((t3) => t3.parent === e28) && e28.layoutManager.unsubscribeTargets({
        target: e28,
        targets: [t2]
      });
    });
  }
};
var gs = class e23 extends ca {
  static getDefaults() {
    return __spreadValues(__spreadValues({}, super.getDefaults()), e23.ownDefaults);
  }
  constructor(t2 = [], n2 = {}) {
    super(), Object.assign(this, e23.ownDefaults), this.setOptions(n2);
    let {
      left: r2,
      top: i2,
      layoutManager: a2
    } = n2;
    this.groupInit(t2, {
      left: r2,
      top: i2,
      layoutManager: a2 == null ? new hs() : a2
    });
  }
  _shouldSetNestedCoords() {
    return true;
  }
  __objectSelectionMonitor() {
  }
  multiSelectAdd(...e27) {
    this.multiSelectionStacking === `selection-order` ? this.add(...e27) : e27.forEach((e28) => {
      let t2 = this._objects.findIndex((t3) => t3.isInFrontOf(e28)), n2 = t2 === -1 ? this.size() : t2;
      this.insertAt(n2, e28);
    });
  }
  canEnterGroup(e27) {
    return this.getObjects().some((t2) => t2.isDescendantOf(e27) || e27.isDescendantOf(t2)) ? (s(`error`, `ActiveSelection: circular object trees are not supported, this call has no effect`), false) : super.canEnterGroup(e27);
  }
  enterGroup(e27, t2) {
    e27.parent && e27.parent === e27.group ? e27.parent._exitGroup(e27) : e27.group && e27.parent !== e27.group && e27.group.remove(e27), this._enterGroup(e27, t2);
  }
  exitGroup(e27, t2) {
    this._exitGroup(e27, t2), e27.parent && e27.parent._enterGroup(e27, true);
  }
  _onAfterObjectsChange(e27, t2) {
    super._onAfterObjectsChange(e27, t2);
    let n2 = /* @__PURE__ */ new Set();
    t2.forEach((e28) => {
      let {
        parent: t3
      } = e28;
      t3 && n2.add(t3);
    }), e27 === `removed` ? n2.forEach((e28) => {
      e28._onAfterObjectsChange(ta, t2);
    }) : n2.forEach((e28) => {
      e28._set(`dirty`, true);
    });
  }
  onDeselect() {
    return this.removeAll(), false;
  }
  toString() {
    return `#<ActiveSelection: (${this.complexity()})>`;
  }
  shouldCache() {
    return false;
  }
  isOnACache() {
    return false;
  }
  _renderControls(e27, t2, n2) {
    e27.save(), e27.globalAlpha = this.isMoving ? this.borderOpacityWhenMoving : 1;
    let r2 = __spreadProps(__spreadValues({
      hasControls: false
    }, n2), {
      forActiveSelection: true
    });
    for (let t3 = 0; t3 < this._objects.length; t3++) this._objects[t3]._renderControls(e27, r2);
    super._renderControls(e27, t2), e27.restore();
  }
};
i(gs, `type`, `ActiveSelection`), i(gs, `ownDefaults`, {
  multiSelectionStacking: `canvas-stacking`
}), M.setClass(gs), M.setClass(gs, `activeSelection`);
var _s = class {
  constructor() {
    i(this, `resources`, {});
  }
  applyFilters(e27, t2, n2, r2, i2) {
    let a2 = i2.getContext(`2d`, {
      willReadFrequently: true,
      desynchronized: true
    });
    if (!a2) return;
    a2.drawImage(t2, 0, 0, n2, r2);
    let o2 = {
      sourceWidth: n2,
      sourceHeight: r2,
      imageData: a2.getImageData(0, 0, n2, r2),
      originalEl: t2,
      originalImageData: a2.getImageData(0, 0, n2, r2),
      canvasEl: i2,
      ctx: a2,
      filterBackend: this
    };
    e27.forEach((e28) => {
      e28.applyTo(o2);
    });
    let {
      imageData: s2
    } = o2;
    return s2.width === n2 && s2.height === r2 || (i2.width = s2.width, i2.height = s2.height), a2.putImageData(s2, 0, 0), o2;
  }
};
var vs = class {
  constructor({
    tileSize: e27 = o.textureSize
  } = {}) {
    i(this, `aPosition`, new Float32Array([0, 0, 0, 1, 1, 0, 1, 1])), i(this, `resources`, {}), this.tileSize = e27, this.setupGLContext(e27, e27), this.captureGPUInfo();
  }
  setupGLContext(e27, t2) {
    this.dispose(), this.createWebGLCanvas(e27, t2);
  }
  createWebGLCanvas(e27, t2) {
    let n2 = F({
      width: e27,
      height: t2
    }), r2 = n2.getContext(`webgl`, {
      alpha: true,
      premultipliedAlpha: false,
      depth: false,
      stencil: false,
      antialias: false
    });
    r2 && (r2.clearColor(0, 0, 0, 0), this.canvas = n2, this.gl = r2);
  }
  applyFilters(e27, t2, n2, r2, i2, a2) {
    let o2 = this.gl, s2 = i2.getContext(`2d`);
    if (!o2 || !s2) return;
    let c2;
    a2 && (c2 = this.getCachedTexture(a2, t2));
    let l2 = {
      originalWidth: t2.width || t2.naturalWidth || 0,
      originalHeight: t2.height || t2.naturalHeight || 0,
      sourceWidth: n2,
      sourceHeight: r2,
      destinationWidth: n2,
      destinationHeight: r2,
      context: o2,
      sourceTexture: this.createTexture(o2, n2, r2, c2 ? void 0 : t2),
      targetTexture: this.createTexture(o2, n2, r2),
      originalTexture: c2 || this.createTexture(o2, n2, r2, c2 ? void 0 : t2),
      passes: e27.length,
      webgl: true,
      aPosition: this.aPosition,
      programCache: this.programCache,
      pass: 0,
      filterBackend: this,
      targetCanvas: i2
    }, u2 = o2.createFramebuffer();
    return o2.bindFramebuffer(o2.FRAMEBUFFER, u2), e27.forEach((e28) => {
      e28 && e28.applyTo(l2);
    }), function(e28) {
      let t3 = e28.targetCanvas, n3 = t3.width, r3 = t3.height, i3 = e28.destinationWidth, a3 = e28.destinationHeight;
      n3 === i3 && r3 === a3 || (t3.width = i3, t3.height = a3);
    }(l2), this.copyGLTo2D(o2, l2), o2.bindTexture(o2.TEXTURE_2D, null), o2.deleteTexture(l2.sourceTexture), o2.deleteTexture(l2.targetTexture), o2.deleteFramebuffer(u2), s2.setTransform(1, 0, 0, 1, 0, 0), l2;
  }
  dispose() {
    this.canvas && (this.canvas = null, this.gl = null), this.clearWebGLCaches();
  }
  clearWebGLCaches() {
    this.programCache = {}, this.textureCache = {};
  }
  createTexture(e27, t2, n2, r2, i2) {
    let {
      NEAREST: a2,
      TEXTURE_2D: o2,
      RGBA: s2,
      UNSIGNED_BYTE: c2,
      CLAMP_TO_EDGE: l2,
      TEXTURE_MAG_FILTER: u2,
      TEXTURE_MIN_FILTER: d2,
      TEXTURE_WRAP_S: f2,
      TEXTURE_WRAP_T: p2
    } = e27, m = e27.createTexture();
    return e27.bindTexture(o2, m), e27.texParameteri(o2, u2, i2 || a2), e27.texParameteri(o2, d2, i2 || a2), e27.texParameteri(o2, f2, l2), e27.texParameteri(o2, p2, l2), r2 ? e27.texImage2D(o2, 0, s2, s2, c2, r2) : e27.texImage2D(o2, 0, s2, t2, n2, 0, s2, c2, null), m;
  }
  getCachedTexture(e27, t2, n2) {
    let {
      textureCache: r2
    } = this;
    if (r2[e27]) return r2[e27];
    {
      let i2 = this.createTexture(this.gl, t2.width, t2.height, t2, n2);
      return i2 && (r2[e27] = i2), i2;
    }
  }
  evictCachesForKey(e27) {
    this.textureCache[e27] && (this.gl.deleteTexture(this.textureCache[e27]), delete this.textureCache[e27]);
  }
  copyGLTo2D(e27, t2) {
    let n2 = e27.canvas, r2 = t2.targetCanvas, i2 = r2.getContext(`2d`);
    if (!i2) return;
    i2.translate(0, r2.height), i2.scale(1, -1);
    let a2 = n2.height - r2.height;
    i2.drawImage(n2, 0, a2, r2.width, r2.height, 0, 0, r2.width, r2.height);
  }
  copyGLTo2DPutImageData(e27, t2) {
    let n2 = t2.targetCanvas.getContext(`2d`), r2 = t2.destinationWidth, i2 = t2.destinationHeight, a2 = r2 * i2 * 4;
    if (!n2) return;
    let o2 = new Uint8Array(this.imageBuffer, 0, a2), s2 = new Uint8ClampedArray(this.imageBuffer, 0, a2);
    e27.readPixels(0, 0, r2, i2, e27.RGBA, e27.UNSIGNED_BYTE, o2);
    let c2 = new ImageData(s2, r2, i2);
    n2.putImageData(c2, 0, 0);
  }
  captureGPUInfo() {
    if (this.gpuInfo) return this.gpuInfo;
    let e27 = this.gl, t2 = {
      renderer: ``,
      vendor: ``
    };
    if (!e27) return t2;
    let n2 = e27.getExtension(`WEBGL_debug_renderer_info`);
    if (n2) {
      let r2 = e27.getParameter(n2.UNMASKED_RENDERER_WEBGL), i2 = e27.getParameter(n2.UNMASKED_VENDOR_WEBGL);
      r2 && (t2.renderer = r2.toLowerCase()), i2 && (t2.vendor = i2.toLowerCase());
    }
    return this.gpuInfo = t2, t2;
  }
};
var ys;
function bs() {
  let {
    WebGLProbe: e27
  } = h();
  return e27.queryWebGL(P()), o.enableGLFiltering && e27.isSupported(o.textureSize) ? new vs({
    tileSize: o.textureSize
  }) : new _s();
}
function xs(e27 = true) {
  return !ys && e27 && (ys = bs()), ys;
}
var Cs = [`cropX`, `cropY`];
var ws = class e24 extends J {
  static getDefaults() {
    return __spreadValues(__spreadValues({}, super.getDefaults()), e24.ownDefaults);
  }
  constructor(t2, n2) {
    super(), i(this, `_lastScaleX`, 1), i(this, `_lastScaleY`, 1), i(this, `_filterScalingX`, 1), i(this, `_filterScalingY`, 1), this.filters = [], Object.assign(this, e24.ownDefaults), this.setOptions(n2), this.cacheKey = `texture${je()}`, this.setElement(typeof t2 == `string` ? (this.canvas && H(this.canvas.getElement()) || g()).getElementById(t2) : t2, n2);
  }
  getElement() {
    return this._element;
  }
  setElement(e27, t2 = {}) {
    this.removeTexture(this.cacheKey), this.removeTexture(`${this.cacheKey}_filtered`), this._element = e27, this._originalElement = e27, this._setWidthHeight(t2), this.filters.length !== 0 && this.applyFilters(), this.resizeFilter && this.applyResizeFilters();
  }
  removeTexture(e27) {
    let t2 = xs(false);
    t2 instanceof vs && t2.evictCachesForKey(e27);
  }
  dispose() {
    super.dispose(), this.removeTexture(this.cacheKey), this.removeTexture(`${this.cacheKey}_filtered`), this._cacheContext = null, [`_originalElement`, `_element`, `_filteredEl`, `_cacheCanvas`].forEach((e27) => {
      let t2 = this[e27];
      t2 && h().dispose(t2), this[e27] = void 0;
    });
  }
  getCrossOrigin() {
    return this._originalElement && (this._originalElement.crossOrigin || null);
  }
  getOriginalSize() {
    let e27 = this.getElement();
    return e27 ? {
      width: e27.naturalWidth || e27.width,
      height: e27.naturalHeight || e27.height
    } : {
      width: 0,
      height: 0
    };
  }
  _stroke(e27) {
    if (!this.stroke || this.strokeWidth === 0) return;
    let t2 = this.width / 2, n2 = this.height / 2;
    e27.beginPath(), e27.moveTo(-t2, -n2), e27.lineTo(t2, -n2), e27.lineTo(t2, n2), e27.lineTo(-t2, n2), e27.lineTo(-t2, -n2), e27.closePath();
  }
  toObject(e27 = []) {
    let t2 = [];
    return this.filters.forEach((e28) => {
      e28 && t2.push(e28.toObject());
    }), __spreadValues(__spreadProps(__spreadValues({}, super.toObject([...Cs, ...e27])), {
      src: this.getSrc(),
      crossOrigin: this.getCrossOrigin(),
      filters: t2
    }), this.resizeFilter ? {
      resizeFilter: this.resizeFilter.toObject()
    } : {});
  }
  hasCrop() {
    return !!this.cropX || !!this.cropY || this.width < this._element.width || this.height < this._element.height;
  }
  _toSVG() {
    let e27 = [], t2 = this._element, n2 = -this.width / 2, r2 = -this.height / 2, i2 = [], a2 = [], o2 = ``, s2 = ``;
    if (!t2) return [];
    if (this.hasCrop()) {
      let e28 = je();
      i2.push(`<clipPath id="imageCrop_` + e28 + `">
`, `	<rect x="` + n2 + `" y="` + r2 + `" width="` + U(this.width) + `" height="` + U(this.height) + `" />
`, `</clipPath>
`), o2 = ` clip-path="url(#imageCrop_` + e28 + `)" `;
    }
    if (this.imageSmoothing || (s2 = ` image-rendering="optimizeSpeed"`), e27.push(`	<image `, `COMMON_PARTS`, `xlink:href="${U(this.getSrc(true))}" x="${n2 - this.cropX}" y="${r2 - this.cropY}" width="${t2.width || t2.naturalWidth}" height="${t2.height || t2.naturalHeight}"${s2}${o2}></image>
`), this.stroke || this.strokeDashArray) {
      let e28 = this.fill;
      this.fill = null, a2 = [`	<rect x="${n2}" y="${r2}" width="${U(this.width)}" height="${U(this.height)}" style="${this.getSvgStyles()}" />
`], this.fill = e28;
    }
    return i2 = this.paintFirst === `fill` ? i2.concat(e27, a2) : i2.concat(a2, e27), i2;
  }
  getSrc(e27) {
    let t2 = e27 ? this._element : this._originalElement;
    return t2 ? t2.toDataURL ? t2.toDataURL() : this.srcFromAttribute ? t2.getAttribute(`src`) || `` : t2.src : this.src || ``;
  }
  getSvgSrc(e27) {
    return this.getSrc(e27);
  }
  setSrc(e27, {
    crossOrigin: t2,
    signal: n2
  } = {}) {
    return Ze(e27, {
      crossOrigin: t2,
      signal: n2
    }).then((e28) => {
      t2 !== void 0 && this.set({
        crossOrigin: t2
      }), this.setElement(e28);
    });
  }
  toString() {
    return `#<Image: { src: "${this.getSrc()}" }>`;
  }
  applyResizeFilters() {
    let e27 = this.resizeFilter, t2 = this.minimumScaleTrigger, n2 = this.getTotalObjectScaling(), r2 = n2.x, i2 = n2.y, a2 = this._filteredEl || this._originalElement;
    if (this.group && this.set(`dirty`, true), !e27 || r2 > t2 && i2 > t2) return this._element = a2, this._filterScalingX = 1, this._filterScalingY = 1, this._lastScaleX = r2, void (this._lastScaleY = i2);
    let o2 = F(a2), {
      width: s2,
      height: c2
    } = a2;
    this._element = o2, this._lastScaleX = e27.scaleX = r2, this._lastScaleY = e27.scaleY = i2, xs().applyFilters([e27], a2, s2, c2, this._element), this._filterScalingX = o2.width / this._originalElement.width, this._filterScalingY = o2.height / this._originalElement.height;
  }
  applyFilters(e27 = this.filters || []) {
    if (e27 = e27.filter((e28) => e28 && !e28.isNeutralState()), this.set(`dirty`, true), this.removeTexture(`${this.cacheKey}_filtered`), e27.length === 0) return this._element = this._originalElement, this._filteredEl = void 0, this._filterScalingX = 1, void (this._filterScalingY = 1);
    let t2 = this._originalElement, n2 = t2.naturalWidth || t2.width, r2 = t2.naturalHeight || t2.height;
    if (this._element === this._originalElement) {
      let e28 = F({
        width: n2,
        height: r2
      });
      this._element = e28, this._filteredEl = e28;
    } else this._filteredEl && (this._element = this._filteredEl, this._filteredEl.getContext(`2d`).clearRect(0, 0, n2, r2), this._lastScaleX = 1, this._lastScaleY = 1);
    xs().applyFilters(e27, this._originalElement, n2, r2, this._element, this.cacheKey), this._originalElement.width === this._element.width && this._originalElement.height === this._element.height || (this._filterScalingX = this._element.width / this._originalElement.width, this._filterScalingY = this._element.height / this._originalElement.height);
  }
  _render(e27) {
    e27.imageSmoothingEnabled = this.imageSmoothing, true !== this.isMoving && this.resizeFilter && this._needsResize() && this.applyResizeFilters(), this._stroke(e27), this._renderPaintInOrder(e27);
  }
  drawCacheOnCanvas(e27) {
    e27.imageSmoothingEnabled = this.imageSmoothing, super.drawCacheOnCanvas(e27);
  }
  shouldCache() {
    return this.needsItsOwnCache();
  }
  _renderFill(e27) {
    let t2 = this._element;
    if (!t2) return;
    let n2 = this._filterScalingX, r2 = this._filterScalingY, i2 = this.width, a2 = this.height, o2 = Math.max(this.cropX, 0), s2 = Math.max(this.cropY, 0), c2 = t2.naturalWidth || t2.width, l2 = t2.naturalHeight || t2.height, u2 = o2 * n2, d2 = s2 * r2, f2 = Math.min(i2 * n2, c2 - u2), p2 = Math.min(a2 * r2, l2 - d2), m = -i2 / 2, h2 = -a2 / 2, g2 = Math.min(i2, c2 / n2 - o2), _2 = Math.min(a2, l2 / r2 - s2);
    t2 && e27.drawImage(t2, u2, d2, f2, p2, m, h2, g2, _2);
  }
  _needsResize() {
    let e27 = this.getTotalObjectScaling();
    return e27.x !== this._lastScaleX || e27.y !== this._lastScaleY;
  }
  _resetWidthHeight() {
    this.set(this.getOriginalSize());
  }
  _setWidthHeight({
    width: e27,
    height: t2
  } = {}) {
    let n2 = this.getOriginalSize();
    this.width = e27 || n2.width, this.height = t2 || n2.height;
  }
  parsePreserveAspectRatioAttribute() {
    let e27 = mn(this.preserveAspectRatio || ``), t2 = this.width, n2 = this.height, r2 = {
      width: t2,
      height: n2
    }, i2, a2 = this._element.width, o2 = this._element.height, s2 = 1, c2 = 1, l2 = 0, u2 = 0, d2 = 0, f2 = 0;
    return !e27 || e27.alignX === `none` && e27.alignY === `none` ? (s2 = t2 / a2, c2 = n2 / o2) : (e27.meetOrSlice === `meet` && (s2 = c2 = ua(this._element, r2), i2 = (t2 - a2 * s2) / 2, e27.alignX === `Min` && (l2 = -i2), e27.alignX === `Max` && (l2 = i2), i2 = (n2 - o2 * c2) / 2, e27.alignY === `Min` && (u2 = -i2), e27.alignY === `Max` && (u2 = i2)), e27.meetOrSlice === `slice` && (s2 = c2 = da(this._element, r2), i2 = a2 - t2 / s2, e27.alignX === `Mid` && (d2 = i2 / 2), e27.alignX === `Max` && (d2 = i2), i2 = o2 - n2 / c2, e27.alignY === `Mid` && (f2 = i2 / 2), e27.alignY === `Max` && (f2 = i2), a2 = t2 / s2, o2 = n2 / c2)), {
      width: a2,
      height: o2,
      scaleX: s2,
      scaleY: c2,
      offsetLeft: l2,
      offsetTop: u2,
      cropX: d2,
      cropY: f2
    };
  }
  static fromObject(_a2, o2) {
    var _b = _a2, {
      filters: e27,
      resizeFilter: t2,
      src: n2,
      crossOrigin: r2,
      type: i2
    } = _b, a2 = __objRest(_b, [
      "filters",
      "resizeFilter",
      "src",
      "crossOrigin",
      "type"
    ]);
    return Promise.all([Ze(n2, __spreadProps(__spreadValues({}, o2), {
      crossOrigin: r2
    })), e27 && Qe(e27, o2), t2 ? Qe([t2], o2) : [], $e(a2, o2)]).then(([e28, t3 = [], [r3], i3 = {}]) => new this(e28, __spreadValues(__spreadProps(__spreadValues({}, a2), {
      src: n2,
      filters: t3,
      resizeFilter: r3
    }), i3)));
  }
  static fromURL(e27, {
    crossOrigin: t2 = null,
    signal: n2
  } = {}, r2) {
    return Ze(e27, {
      crossOrigin: t2,
      signal: n2
    }).then((e28) => new this(e28, r2));
  }
  static fromElement(_0) {
    return __async(this, arguments, function* (e27, t2 = {}, n2) {
      let r2 = Zi(e27, this.ATTRIBUTE_NAMES, n2);
      return this.fromURL(r2[`xlink:href`] || r2.href, t2, r2).catch((e28) => (s(`log`, `Unable to parse Image`, e28), null));
    });
  }
};
i(ws, `type`, `Image`), i(ws, `cacheProperties`, [...Un, ...Cs]), i(ws, `ownDefaults`, {
  strokeWidth: 0,
  srcFromAttribute: false,
  minimumScaleTrigger: 0.5,
  cropX: 0,
  cropY: 0,
  imageSmoothing: true
}), i(ws, `ATTRIBUTE_NAMES`, [...ki, `x`, `y`, `width`, `height`, `preserveAspectRatio`, `xlink:href`, `href`, `crossOrigin`, `image-rendering`]), M.setClass(ws), M.setSVGClass(ws);
var Ds = _n([`pattern`, `defs`, `symbol`, `metadata`, `clipPath`, `mask`, `desc`]);
var zs = (e27) => e27.webgl !== void 0;
var Vs = `precision highp float`;
var Hs = `
    ${Vs};
    varying vec2 vTexCoord;
    uniform sampler2D uTexture;
    void main() {
      gl_FragColor = texture2D(uTexture, vTexCoord);
    }`;
var Us = new RegExp(Vs, `g`);
var $ = class {
  get type() {
    return this.constructor.type;
  }
  constructor(_a2 = {}) {
    var _b = _a2, {
      type: e27
    } = _b, t2 = __objRest(_b, [
      "type"
    ]);
    Object.assign(this, this.constructor.defaults, t2);
  }
  getFragmentSource() {
    return Hs;
  }
  getVertexSource() {
    return `
    attribute vec2 aPosition;
    varying vec2 vTexCoord;
    void main() {
      vTexCoord = aPosition;
      gl_Position = vec4(aPosition * 2.0 - 1.0, 0.0, 1.0);
    }`;
  }
  createProgram(e27, t2 = this.getFragmentSource(), n2 = this.getVertexSource()) {
    let {
      WebGLProbe: {
        GLPrecision: r2 = `highp`
      }
    } = h();
    r2 !== `highp` && (t2 = t2.replace(Us, Vs.replace(`highp`, r2)));
    let i2 = e27.createShader(e27.VERTEX_SHADER), a2 = e27.createShader(e27.FRAGMENT_SHADER), o2 = e27.createProgram();
    if (!i2 || !a2 || !o2) throw new c(`Vertex, fragment shader or program creation error`);
    if (e27.shaderSource(i2, n2), e27.compileShader(i2), !e27.getShaderParameter(i2, e27.COMPILE_STATUS)) throw new c(`Vertex shader compile error for ${this.type}: ${e27.getShaderInfoLog(i2)}`);
    if (e27.shaderSource(a2, t2), e27.compileShader(a2), !e27.getShaderParameter(a2, e27.COMPILE_STATUS)) throw new c(`Fragment shader compile error for ${this.type}: ${e27.getShaderInfoLog(a2)}`);
    if (e27.attachShader(o2, i2), e27.attachShader(o2, a2), e27.linkProgram(o2), !e27.getProgramParameter(o2, e27.LINK_STATUS)) throw new c(`Shader link error for "${this.type}" ${e27.getProgramInfoLog(o2)}`);
    let s2 = this.getUniformLocations(e27, o2) || {};
    return s2.uStepW = e27.getUniformLocation(o2, `uStepW`), s2.uStepH = e27.getUniformLocation(o2, `uStepH`), {
      program: o2,
      attributeLocations: this.getAttributeLocations(e27, o2),
      uniformLocations: s2
    };
  }
  getAttributeLocations(e27, t2) {
    return {
      aPosition: e27.getAttribLocation(t2, `aPosition`)
    };
  }
  getUniformLocations(e27, t2) {
    let n2 = this.constructor.uniformLocations, r2 = {};
    for (let i2 = 0; i2 < n2.length; i2++) r2[n2[i2]] = e27.getUniformLocation(t2, n2[i2]);
    return r2;
  }
  sendAttributeData(e27, t2, n2) {
    let r2 = t2.aPosition, i2 = e27.createBuffer();
    e27.bindBuffer(e27.ARRAY_BUFFER, i2), e27.enableVertexAttribArray(r2), e27.vertexAttribPointer(r2, 2, e27.FLOAT, false, 0, 0), e27.bufferData(e27.ARRAY_BUFFER, n2, e27.STATIC_DRAW);
  }
  _setupFrameBuffer(e27) {
    let t2 = e27.context;
    if (e27.passes > 1) {
      let n2 = e27.destinationWidth, r2 = e27.destinationHeight;
      e27.sourceWidth === n2 && e27.sourceHeight === r2 || (t2.deleteTexture(e27.targetTexture), e27.targetTexture = e27.filterBackend.createTexture(t2, n2, r2)), t2.framebufferTexture2D(t2.FRAMEBUFFER, t2.COLOR_ATTACHMENT0, t2.TEXTURE_2D, e27.targetTexture, 0);
    } else t2.bindFramebuffer(t2.FRAMEBUFFER, null), t2.finish();
  }
  _swapTextures(e27) {
    e27.passes--, e27.pass++;
    let t2 = e27.targetTexture;
    e27.targetTexture = e27.sourceTexture, e27.sourceTexture = t2;
  }
  isNeutralState(e27) {
    return false;
  }
  applyTo(e27) {
    zs(e27) ? (this._setupFrameBuffer(e27), this.applyToWebGL(e27), this._swapTextures(e27)) : this.applyTo2d(e27);
  }
  applyTo2d(e27) {
  }
  getCacheKey() {
    return this.type;
  }
  retrieveShader(e27) {
    let t2 = this.getCacheKey();
    return e27.programCache[t2] || (e27.programCache[t2] = this.createProgram(e27.context)), e27.programCache[t2];
  }
  applyToWebGL(e27) {
    let t2 = e27.context, n2 = this.retrieveShader(e27);
    e27.pass === 0 && e27.originalTexture ? t2.bindTexture(t2.TEXTURE_2D, e27.originalTexture) : t2.bindTexture(t2.TEXTURE_2D, e27.sourceTexture), t2.useProgram(n2.program), this.sendAttributeData(t2, n2.attributeLocations, e27.aPosition), t2.uniform1f(n2.uniformLocations.uStepW, 1 / e27.sourceWidth), t2.uniform1f(n2.uniformLocations.uStepH, 1 / e27.sourceHeight), this.sendUniformData(t2, n2.uniformLocations), t2.viewport(0, 0, e27.destinationWidth, e27.destinationHeight), t2.drawArrays(t2.TRIANGLE_STRIP, 0, 4);
  }
  bindAdditionalTexture(e27, t2, n2) {
    e27.activeTexture(n2), e27.bindTexture(e27.TEXTURE_2D, t2), e27.activeTexture(e27.TEXTURE0);
  }
  unbindAdditionalTexture(e27, t2) {
    e27.activeTexture(t2), e27.bindTexture(e27.TEXTURE_2D, null), e27.activeTexture(e27.TEXTURE0);
  }
  sendUniformData(e27, t2) {
  }
  createHelpLayer(e27) {
    if (!e27.helpLayer) {
      let {
        sourceWidth: t2,
        sourceHeight: n2
      } = e27;
      e27.helpLayer = F({
        width: t2,
        height: n2
      });
    }
  }
  toObject() {
    let e27 = Object.keys(this.constructor.defaults || {});
    return __spreadValues({
      type: this.type
    }, e27.reduce((e28, t2) => (e28[t2] = this[t2], e28), {}));
  }
  toJSON() {
    return this.toObject();
  }
  static fromObject(_c2, n2) {
    return __async(this, null, function* () {
      var _d = _c2, {
        type: e27
      } = _d, t2 = __objRest(_d, [
        "type"
      ]);
      return new this(t2);
    });
  }
};
i($, `type`, `BaseFilter`), i($, `uniformLocations`, []);
var Ws = {
  multiply: `gl_FragColor.rgb *= uColor.rgb;
`,
  screen: `gl_FragColor.rgb = 1.0 - (1.0 - gl_FragColor.rgb) * (1.0 - uColor.rgb);
`,
  add: `gl_FragColor.rgb += uColor.rgb;
`,
  difference: `gl_FragColor.rgb = abs(gl_FragColor.rgb - uColor.rgb);
`,
  subtract: `gl_FragColor.rgb -= uColor.rgb;
`,
  lighten: `gl_FragColor.rgb = max(gl_FragColor.rgb, uColor.rgb);
`,
  darken: `gl_FragColor.rgb = min(gl_FragColor.rgb, uColor.rgb);
`,
  exclusion: `gl_FragColor.rgb += uColor.rgb - 2.0 * (uColor.rgb * gl_FragColor.rgb);
`,
  overlay: `
    if (uColor.r < 0.5) {
      gl_FragColor.r *= 2.0 * uColor.r;
    } else {
      gl_FragColor.r = 1.0 - 2.0 * (1.0 - gl_FragColor.r) * (1.0 - uColor.r);
    }
    if (uColor.g < 0.5) {
      gl_FragColor.g *= 2.0 * uColor.g;
    } else {
      gl_FragColor.g = 1.0 - 2.0 * (1.0 - gl_FragColor.g) * (1.0 - uColor.g);
    }
    if (uColor.b < 0.5) {
      gl_FragColor.b *= 2.0 * uColor.b;
    } else {
      gl_FragColor.b = 1.0 - 2.0 * (1.0 - gl_FragColor.b) * (1.0 - uColor.b);
    }
    `,
  tint: `
    gl_FragColor.rgb *= (1.0 - uColor.a);
    gl_FragColor.rgb += uColor.rgb;
    `
};
var Gs = class extends $ {
  getCacheKey() {
    return `${this.type}_${this.mode}`;
  }
  getFragmentSource() {
    return `
      precision highp float;
      uniform sampler2D uTexture;
      uniform vec4 uColor;
      varying vec2 vTexCoord;
      void main() {
        vec4 color = texture2D(uTexture, vTexCoord);
        gl_FragColor = color;
        if (color.a > 0.0) {
          ${Ws[this.mode]}
        }
      }
      `;
  }
  applyTo2d({
    imageData: {
      data: e27
    }
  }) {
    let t2 = new G(this.color).getSource(), n2 = this.alpha, r2 = t2[0] * n2, i2 = t2[1] * n2, a2 = t2[2] * n2, o2 = 1 - n2;
    for (let t3 = 0; t3 < e27.length; t3 += 4) {
      let n3 = e27[t3], s2 = e27[t3 + 1], c2 = e27[t3 + 2], l2, u2, d2;
      switch (this.mode) {
        case `multiply`:
          l2 = n3 * r2 / 255, u2 = s2 * i2 / 255, d2 = c2 * a2 / 255;
          break;
        case `screen`:
          l2 = 255 - (255 - n3) * (255 - r2) / 255, u2 = 255 - (255 - s2) * (255 - i2) / 255, d2 = 255 - (255 - c2) * (255 - a2) / 255;
          break;
        case `add`:
          l2 = n3 + r2, u2 = s2 + i2, d2 = c2 + a2;
          break;
        case `difference`:
          l2 = Math.abs(n3 - r2), u2 = Math.abs(s2 - i2), d2 = Math.abs(c2 - a2);
          break;
        case `subtract`:
          l2 = n3 - r2, u2 = s2 - i2, d2 = c2 - a2;
          break;
        case `darken`:
          l2 = Math.min(n3, r2), u2 = Math.min(s2, i2), d2 = Math.min(c2, a2);
          break;
        case `lighten`:
          l2 = Math.max(n3, r2), u2 = Math.max(s2, i2), d2 = Math.max(c2, a2);
          break;
        case `overlay`:
          l2 = r2 < 128 ? 2 * n3 * r2 / 255 : 255 - 2 * (255 - n3) * (255 - r2) / 255, u2 = i2 < 128 ? 2 * s2 * i2 / 255 : 255 - 2 * (255 - s2) * (255 - i2) / 255, d2 = a2 < 128 ? 2 * c2 * a2 / 255 : 255 - 2 * (255 - c2) * (255 - a2) / 255;
          break;
        case `exclusion`:
          l2 = r2 + n3 - 2 * r2 * n3 / 255, u2 = i2 + s2 - 2 * i2 * s2 / 255, d2 = a2 + c2 - 2 * a2 * c2 / 255;
          break;
        case `tint`:
          l2 = r2 + n3 * o2, u2 = i2 + s2 * o2, d2 = a2 + c2 * o2;
      }
      e27[t3] = l2, e27[t3 + 1] = u2, e27[t3 + 2] = d2;
    }
  }
  sendUniformData(e27, t2) {
    let n2 = new G(this.color).getSource();
    n2[0] = this.alpha * n2[0] / 255, n2[1] = this.alpha * n2[1] / 255, n2[2] = this.alpha * n2[2] / 255, n2[3] = this.alpha, e27.uniform4fv(t2.uColor, n2);
  }
};
i(Gs, `defaults`, {
  color: `#F95C63`,
  mode: `multiply`,
  alpha: 1
}), i(Gs, `type`, `BlendColor`), i(Gs, `uniformLocations`, [`uColor`]), M.setClass(Gs);
var Ks = {
  multiply: `
    precision highp float;
    uniform sampler2D uTexture;
    uniform sampler2D uImage;
    uniform vec4 uColor;
    varying vec2 vTexCoord;
    varying vec2 vTexCoord2;
    void main() {
      vec4 color = texture2D(uTexture, vTexCoord);
      vec4 color2 = texture2D(uImage, vTexCoord2);
      color.rgba *= color2.rgba;
      gl_FragColor = color;
    }
    `,
  mask: `
    precision highp float;
    uniform sampler2D uTexture;
    uniform sampler2D uImage;
    uniform vec4 uColor;
    varying vec2 vTexCoord;
    varying vec2 vTexCoord2;
    void main() {
      vec4 color = texture2D(uTexture, vTexCoord);
      vec4 color2 = texture2D(uImage, vTexCoord2);
      color.a = color2.a;
      gl_FragColor = color;
    }
    `
};
var qs = class extends $ {
  getCacheKey() {
    return `${this.type}_${this.mode}`;
  }
  getFragmentSource() {
    return Ks[this.mode];
  }
  getVertexSource() {
    return `
    attribute vec2 aPosition;
    varying vec2 vTexCoord;
    varying vec2 vTexCoord2;
    uniform mat3 uTransformMatrix;
    void main() {
      vTexCoord = aPosition;
      vTexCoord2 = (uTransformMatrix * vec3(aPosition, 1.0)).xy;
      gl_Position = vec4(aPosition * 2.0 - 1.0, 0.0, 1.0);
    }
    `;
  }
  applyToWebGL(e27) {
    let t2 = e27.context, n2 = this.createTexture(e27.filterBackend, this.image);
    this.bindAdditionalTexture(t2, n2, t2.TEXTURE1), super.applyToWebGL(e27), this.unbindAdditionalTexture(t2, t2.TEXTURE1);
  }
  createTexture(e27, t2) {
    return e27.getCachedTexture(t2.cacheKey, t2.getElement());
  }
  calculateMatrix() {
    let e27 = this.image, {
      width: t2,
      height: n2
    } = e27.getElement();
    return [1 / e27.scaleX, 0, 0, 0, 1 / e27.scaleY, 0, -e27.left / t2, -e27.top / n2, 1];
  }
  applyTo2d({
    imageData: {
      data: e27,
      width: t2,
      height: n2
    },
    filterBackend: {
      resources: r2
    }
  }) {
    let i2 = this.image;
    r2.blendImage || (r2.blendImage = P());
    let a2 = r2.blendImage, o2 = a2.getContext(`2d`);
    a2.width !== t2 || a2.height !== n2 ? (a2.width = t2, a2.height = n2) : o2.clearRect(0, 0, t2, n2), o2.setTransform(i2.scaleX, 0, 0, i2.scaleY, i2.left, i2.top), o2.drawImage(i2.getElement(), 0, 0, t2, n2);
    let s2 = o2.getImageData(0, 0, t2, n2).data;
    for (let t3 = 0; t3 < e27.length; t3 += 4) {
      let n3 = e27[t3], r3 = e27[t3 + 1], i3 = e27[t3 + 2], a3 = e27[t3 + 3], o3 = s2[t3], c2 = s2[t3 + 1], l2 = s2[t3 + 2], u2 = s2[t3 + 3];
      switch (this.mode) {
        case `multiply`:
          e27[t3] = n3 * o3 / 255, e27[t3 + 1] = r3 * c2 / 255, e27[t3 + 2] = i3 * l2 / 255, e27[t3 + 3] = a3 * u2 / 255;
          break;
        case `mask`:
          e27[t3 + 3] = u2;
      }
    }
  }
  sendUniformData(e27, t2) {
    let n2 = this.calculateMatrix();
    e27.uniform1i(t2.uImage, 1), e27.uniformMatrix3fv(t2.uTransformMatrix, false, n2);
  }
  toObject() {
    return __spreadProps(__spreadValues({}, super.toObject()), {
      image: this.image && this.image.toObject()
    });
  }
  static fromObject(_a2, r2) {
    return __async(this, null, function* () {
      var _b = _a2, {
        type: e27,
        image: t2
      } = _b, n2 = __objRest(_b, [
        "type",
        "image"
      ]);
      return ws.fromObject(t2, r2).then((e28) => new this(__spreadProps(__spreadValues({}, n2), {
        image: e28
      })));
    });
  }
};
i(qs, `type`, `BlendImage`), i(qs, `defaults`, {
  mode: `multiply`,
  alpha: 1
}), i(qs, `uniformLocations`, [`uTransformMatrix`, `uImage`]), M.setClass(qs);
var Js = class extends $ {
  getFragmentSource() {
    return `
    precision highp float;
    uniform sampler2D uTexture;
    uniform vec2 uDelta;
    varying vec2 vTexCoord;
    const float nSamples = 15.0;
    vec3 v3offset = vec3(12.9898, 78.233, 151.7182);
    float random(vec3 scale) {
      /* use the fragment position for a different seed per-pixel */
      return fract(sin(dot(gl_FragCoord.xyz, scale)) * 43758.5453);
    }
    void main() {
      vec4 color = vec4(0.0);
      float totalC = 0.0;
      float totalA = 0.0;
      float offset = random(v3offset);
      for (float t = -nSamples; t <= nSamples; t++) {
        float percent = (t + offset - 0.5) / nSamples;
        vec4 sample = texture2D(uTexture, vTexCoord + uDelta * percent);
        float weight = 1.0 - abs(percent);
        float alpha = weight * sample.a;
        color.rgb += sample.rgb * alpha;
        color.a += alpha;
        totalA += weight;
        totalC += alpha;
      }
      gl_FragColor.rgb = color.rgb / totalC;
      gl_FragColor.a = color.a / totalA;
    }
  `;
  }
  applyTo(e27) {
    zs(e27) ? (this.aspectRatio = e27.sourceWidth / e27.sourceHeight, e27.passes++, this._setupFrameBuffer(e27), this.horizontal = true, this.applyToWebGL(e27), this._swapTextures(e27), this._setupFrameBuffer(e27), this.horizontal = false, this.applyToWebGL(e27), this._swapTextures(e27)) : this.applyTo2d(e27);
  }
  applyTo2d({
    imageData: {
      data: e27,
      width: t2,
      height: n2
    }
  }) {
    this.aspectRatio = t2 / n2, this.horizontal = true;
    let r2 = this.getBlurValue() * t2, i2 = new Uint8ClampedArray(e27), a2 = 4 * t2;
    for (let t3 = 0; t3 < e27.length; t3 += 4) {
      let n3 = 0, o2 = 0, s2 = 0, c2 = 0, l2 = 0, u2 = t3 - t3 % a2, d2 = u2 + a2;
      for (let i3 = -14; i3 < 15; i3++) {
        let a3 = i3 / 15, f2 = 4 * Math.floor(r2 * a3), p2 = 1 - Math.abs(a3), m = t3 + f2;
        m < u2 ? m = u2 : m > d2 && (m = d2);
        let h2 = e27[m + 3] * p2;
        n3 += e27[m] * h2, o2 += e27[m + 1] * h2, s2 += e27[m + 2] * h2, c2 += h2, l2 += p2;
      }
      i2[t3] = n3 / c2, i2[t3 + 1] = o2 / c2, i2[t3 + 2] = s2 / c2, i2[t3 + 3] = c2 / l2;
    }
    this.horizontal = false, r2 = this.getBlurValue() * n2;
    for (let t3 = 0; t3 < i2.length; t3 += 4) {
      let n3 = 0, o2 = 0, s2 = 0, c2 = 0, l2 = 0, u2 = t3 % a2, d2 = i2.length - a2 + u2;
      for (let e28 = -14; e28 < 15; e28++) {
        let f2 = e28 / 15, p2 = Math.floor(r2 * f2) * a2, m = 1 - Math.abs(f2), h2 = t3 + p2;
        h2 < u2 ? h2 = u2 : h2 > d2 && (h2 = d2);
        let g2 = i2[h2 + 3] * m;
        n3 += i2[h2] * g2, o2 += i2[h2 + 1] * g2, s2 += i2[h2 + 2] * g2, c2 += g2, l2 += m;
      }
      e27[t3] = n3 / c2, e27[t3 + 1] = o2 / c2, e27[t3 + 2] = s2 / c2, e27[t3 + 3] = c2 / l2;
    }
  }
  sendUniformData(e27, t2) {
    let n2 = this.chooseRightDelta();
    e27.uniform2fv(t2.uDelta, n2);
  }
  isNeutralState() {
    return this.blur === 0;
  }
  getBlurValue() {
    let e27 = 1, {
      horizontal: t2,
      aspectRatio: n2
    } = this;
    return t2 ? n2 > 1 && (e27 = 1 / n2) : n2 < 1 && (e27 = n2), e27 * this.blur * 0.12;
  }
  chooseRightDelta() {
    let e27 = this.getBlurValue();
    return this.horizontal ? [e27, 0] : [0, e27];
  }
};
i(Js, `type`, `Blur`), i(Js, `defaults`, {
  blur: 0
}), i(Js, `uniformLocations`, [`uDelta`]), M.setClass(Js);
var Ys = class extends $ {
  getFragmentSource() {
    return `
  precision highp float;
  uniform sampler2D uTexture;
  uniform float uBrightness;
  varying vec2 vTexCoord;
  void main() {
    vec4 color = texture2D(uTexture, vTexCoord);
    color.rgb += uBrightness;
    gl_FragColor = color;
  }
`;
  }
  applyTo2d({
    imageData: {
      data: e27
    }
  }) {
    let t2 = Math.round(255 * this.brightness);
    for (let n2 = 0; n2 < e27.length; n2 += 4) e27[n2] += t2, e27[n2 + 1] += t2, e27[n2 + 2] += t2;
  }
  isNeutralState() {
    return this.brightness === 0;
  }
  sendUniformData(e27, t2) {
    e27.uniform1f(t2.uBrightness, this.brightness);
  }
};
i(Ys, `type`, `Brightness`), i(Ys, `defaults`, {
  brightness: 0
}), i(Ys, `uniformLocations`, [`uBrightness`]), M.setClass(Ys);
var Xs = {
  matrix: [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0],
  colorsOnly: true
};
var Zs = class extends $ {
  getFragmentSource() {
    return `
  precision highp float;
  uniform sampler2D uTexture;
  varying vec2 vTexCoord;
  uniform mat4 uColorMatrix;
  uniform vec4 uConstants;
  void main() {
    vec4 color = texture2D(uTexture, vTexCoord);
    color *= uColorMatrix;
    color += uConstants;
    gl_FragColor = color;
  }`;
  }
  applyTo2d(e27) {
    let t2 = e27.imageData.data, n2 = this.matrix, r2 = this.colorsOnly;
    for (let e28 = 0; e28 < t2.length; e28 += 4) {
      let i2 = t2[e28], a2 = t2[e28 + 1], o2 = t2[e28 + 2];
      if (t2[e28] = i2 * n2[0] + a2 * n2[1] + o2 * n2[2] + 255 * n2[4], t2[e28 + 1] = i2 * n2[5] + a2 * n2[6] + o2 * n2[7] + 255 * n2[9], t2[e28 + 2] = i2 * n2[10] + a2 * n2[11] + o2 * n2[12] + 255 * n2[14], !r2) {
        let r3 = t2[e28 + 3];
        t2[e28] += r3 * n2[3], t2[e28 + 1] += r3 * n2[8], t2[e28 + 2] += r3 * n2[13], t2[e28 + 3] = i2 * n2[15] + a2 * n2[16] + o2 * n2[17] + r3 * n2[18] + 255 * n2[19];
      }
    }
  }
  sendUniformData(e27, t2) {
    let n2 = this.matrix, r2 = [n2[0], n2[1], n2[2], n2[3], n2[5], n2[6], n2[7], n2[8], n2[10], n2[11], n2[12], n2[13], n2[15], n2[16], n2[17], n2[18]], i2 = [n2[4], n2[9], n2[14], n2[19]];
    e27.uniformMatrix4fv(t2.uColorMatrix, false, r2), e27.uniform4fv(t2.uConstants, i2);
  }
  toObject() {
    return __spreadProps(__spreadValues({}, super.toObject()), {
      matrix: [...this.matrix]
    });
  }
};
function Qs(e27, t2) {
  var n2;
  let r2 = (i(n2 = class extends Zs {
    toObject() {
      return {
        type: this.type,
        colorsOnly: this.colorsOnly
      };
    }
  }, `type`, e27), i(n2, `defaults`, {
    colorsOnly: false,
    matrix: t2
  }), n2);
  return M.setClass(r2, e27), r2;
}
i(Zs, `type`, `ColorMatrix`), i(Zs, `defaults`, Xs), i(Zs, `uniformLocations`, [`uColorMatrix`, `uConstants`]), M.setClass(Zs);
var $s = Qs(`Brownie`, [0.5997, 0.34553, -0.27082, 0, 0.186, -0.0377, 0.86095, 0.15059, 0, -0.1449, 0.24113, -0.07441, 0.44972, 0, -0.02965, 0, 0, 0, 1, 0]);
var ec = Qs(`Vintage`, [0.62793, 0.32021, -0.03965, 0, 0.03784, 0.02578, 0.64411, 0.03259, 0, 0.02926, 0.0466, -0.08512, 0.52416, 0, 0.02023, 0, 0, 0, 1, 0]);
var tc = Qs(`Kodachrome`, [1.12855, -0.39673, -0.03992, 0, 0.24991, -0.16404, 1.08352, -0.05498, 0, 0.09698, -0.16786, -0.56034, 1.60148, 0, 0.13972, 0, 0, 0, 1, 0]);
var nc = Qs(`Technicolor`, [1.91252, -0.85453, -0.09155, 0, 0.04624, -0.30878, 1.76589, -0.10601, 0, -0.27589, -0.2311, -0.75018, 1.84759, 0, 0.12137, 0, 0, 0, 1, 0]);
var rc = Qs(`Polaroid`, [1.438, -0.062, -0.062, 0, 0, -0.122, 1.378, -0.122, 0, 0, -0.016, -0.016, 1.483, 0, 0, 0, 0, 0, 1, 0]);
var ic = Qs(`Sepia`, [0.393, 0.769, 0.189, 0, 0, 0.349, 0.686, 0.168, 0, 0, 0.272, 0.534, 0.131, 0, 0, 0, 0, 0, 1, 0]);
var ac = Qs(`BlackWhite`, [1.5, 1.5, 1.5, 0, -1, 1.5, 1.5, 1.5, 0, -1, 1.5, 1.5, 1.5, 0, -1, 0, 0, 0, 1, 0]);
var oc = class extends $ {
  constructor(e27 = {}) {
    super(e27), this.subFilters = e27.subFilters || [];
  }
  applyTo(e27) {
    zs(e27) && (e27.passes += this.subFilters.length - 1), this.subFilters.forEach((t2) => {
      t2.applyTo(e27);
    });
  }
  toObject() {
    return {
      type: this.type,
      subFilters: this.subFilters.map((e27) => e27.toObject())
    };
  }
  isNeutralState() {
    return !this.subFilters.some((e27) => !e27.isNeutralState());
  }
  static fromObject(e27, t2) {
    return Promise.all((e27.subFilters || []).map((e28) => M.getClass(e28.type).fromObject(e28, t2))).then((e28) => new this({
      subFilters: e28
    }));
  }
};
i(oc, `type`, `Composed`), M.setClass(oc);
var sc = class extends $ {
  getFragmentSource() {
    return `
  precision highp float;
  uniform sampler2D uTexture;
  uniform float uContrast;
  varying vec2 vTexCoord;
  void main() {
    vec4 color = texture2D(uTexture, vTexCoord);
    float contrastF = 1.015 * (uContrast + 1.0) / (1.0 * (1.015 - uContrast));
    color.rgb = contrastF * (color.rgb - 0.5) + 0.5;
    gl_FragColor = color;
  }`;
  }
  isNeutralState() {
    return this.contrast === 0;
  }
  applyTo2d({
    imageData: {
      data: e27
    }
  }) {
    let t2 = Math.floor(255 * this.contrast), n2 = 259 * (t2 + 255) / (255 * (259 - t2));
    for (let t3 = 0; t3 < e27.length; t3 += 4) e27[t3] = n2 * (e27[t3] - 128) + 128, e27[t3 + 1] = n2 * (e27[t3 + 1] - 128) + 128, e27[t3 + 2] = n2 * (e27[t3 + 2] - 128) + 128;
  }
  sendUniformData(e27, t2) {
    e27.uniform1f(t2.uContrast, this.contrast);
  }
};
i(sc, `type`, `Contrast`), i(sc, `defaults`, {
  contrast: 0
}), i(sc, `uniformLocations`, [`uContrast`]), M.setClass(sc);
var cc = {
  Convolute_3_1: `
    precision highp float;
    uniform sampler2D uTexture;
    uniform float uMatrix[9];
    uniform float uStepW;
    uniform float uStepH;
    varying vec2 vTexCoord;
    void main() {
      vec4 color = vec4(0, 0, 0, 0);
      for (float h = 0.0; h < 3.0; h+=1.0) {
        for (float w = 0.0; w < 3.0; w+=1.0) {
          vec2 matrixPos = vec2(uStepW * (w - 1), uStepH * (h - 1));
          color += texture2D(uTexture, vTexCoord + matrixPos) * uMatrix[int(h * 3.0 + w)];
        }
      }
      gl_FragColor = color;
    }
    `,
  Convolute_3_0: `
    precision highp float;
    uniform sampler2D uTexture;
    uniform float uMatrix[9];
    uniform float uStepW;
    uniform float uStepH;
    varying vec2 vTexCoord;
    void main() {
      vec4 color = vec4(0, 0, 0, 1);
      for (float h = 0.0; h < 3.0; h+=1.0) {
        for (float w = 0.0; w < 3.0; w+=1.0) {
          vec2 matrixPos = vec2(uStepW * (w - 1.0), uStepH * (h - 1.0));
          color.rgb += texture2D(uTexture, vTexCoord + matrixPos).rgb * uMatrix[int(h * 3.0 + w)];
        }
      }
      float alpha = texture2D(uTexture, vTexCoord).a;
      gl_FragColor = color;
      gl_FragColor.a = alpha;
    }
    `,
  Convolute_5_1: `
    precision highp float;
    uniform sampler2D uTexture;
    uniform float uMatrix[25];
    uniform float uStepW;
    uniform float uStepH;
    varying vec2 vTexCoord;
    void main() {
      vec4 color = vec4(0, 0, 0, 0);
      for (float h = 0.0; h < 5.0; h+=1.0) {
        for (float w = 0.0; w < 5.0; w+=1.0) {
          vec2 matrixPos = vec2(uStepW * (w - 2.0), uStepH * (h - 2.0));
          color += texture2D(uTexture, vTexCoord + matrixPos) * uMatrix[int(h * 5.0 + w)];
        }
      }
      gl_FragColor = color;
    }
    `,
  Convolute_5_0: `
    precision highp float;
    uniform sampler2D uTexture;
    uniform float uMatrix[25];
    uniform float uStepW;
    uniform float uStepH;
    varying vec2 vTexCoord;
    void main() {
      vec4 color = vec4(0, 0, 0, 1);
      for (float h = 0.0; h < 5.0; h+=1.0) {
        for (float w = 0.0; w < 5.0; w+=1.0) {
          vec2 matrixPos = vec2(uStepW * (w - 2.0), uStepH * (h - 2.0));
          color.rgb += texture2D(uTexture, vTexCoord + matrixPos).rgb * uMatrix[int(h * 5.0 + w)];
        }
      }
      float alpha = texture2D(uTexture, vTexCoord).a;
      gl_FragColor = color;
      gl_FragColor.a = alpha;
    }
    `,
  Convolute_7_1: `
    precision highp float;
    uniform sampler2D uTexture;
    uniform float uMatrix[49];
    uniform float uStepW;
    uniform float uStepH;
    varying vec2 vTexCoord;
    void main() {
      vec4 color = vec4(0, 0, 0, 0);
      for (float h = 0.0; h < 7.0; h+=1.0) {
        for (float w = 0.0; w < 7.0; w+=1.0) {
          vec2 matrixPos = vec2(uStepW * (w - 3.0), uStepH * (h - 3.0));
          color += texture2D(uTexture, vTexCoord + matrixPos) * uMatrix[int(h * 7.0 + w)];
        }
      }
      gl_FragColor = color;
    }
    `,
  Convolute_7_0: `
    precision highp float;
    uniform sampler2D uTexture;
    uniform float uMatrix[49];
    uniform float uStepW;
    uniform float uStepH;
    varying vec2 vTexCoord;
    void main() {
      vec4 color = vec4(0, 0, 0, 1);
      for (float h = 0.0; h < 7.0; h+=1.0) {
        for (float w = 0.0; w < 7.0; w+=1.0) {
          vec2 matrixPos = vec2(uStepW * (w - 3.0), uStepH * (h - 3.0));
          color.rgb += texture2D(uTexture, vTexCoord + matrixPos).rgb * uMatrix[int(h * 7.0 + w)];
        }
      }
      float alpha = texture2D(uTexture, vTexCoord).a;
      gl_FragColor = color;
      gl_FragColor.a = alpha;
    }
    `,
  Convolute_9_1: `
    precision highp float;
    uniform sampler2D uTexture;
    uniform float uMatrix[81];
    uniform float uStepW;
    uniform float uStepH;
    varying vec2 vTexCoord;
    void main() {
      vec4 color = vec4(0, 0, 0, 0);
      for (float h = 0.0; h < 9.0; h+=1.0) {
        for (float w = 0.0; w < 9.0; w+=1.0) {
          vec2 matrixPos = vec2(uStepW * (w - 4.0), uStepH * (h - 4.0));
          color += texture2D(uTexture, vTexCoord + matrixPos) * uMatrix[int(h * 9.0 + w)];
        }
      }
      gl_FragColor = color;
    }
    `,
  Convolute_9_0: `
    precision highp float;
    uniform sampler2D uTexture;
    uniform float uMatrix[81];
    uniform float uStepW;
    uniform float uStepH;
    varying vec2 vTexCoord;
    void main() {
      vec4 color = vec4(0, 0, 0, 1);
      for (float h = 0.0; h < 9.0; h+=1.0) {
        for (float w = 0.0; w < 9.0; w+=1.0) {
          vec2 matrixPos = vec2(uStepW * (w - 4.0), uStepH * (h - 4.0));
          color.rgb += texture2D(uTexture, vTexCoord + matrixPos).rgb * uMatrix[int(h * 9.0 + w)];
        }
      }
      float alpha = texture2D(uTexture, vTexCoord).a;
      gl_FragColor = color;
      gl_FragColor.a = alpha;
    }
    `
};
var lc = class extends $ {
  getCacheKey() {
    return `${this.type}_${Math.sqrt(this.matrix.length)}_${+!!this.opaque}`;
  }
  getFragmentSource() {
    return cc[this.getCacheKey()];
  }
  applyTo2d(e27) {
    let t2 = e27.imageData, n2 = t2.data, r2 = this.matrix, i2 = Math.round(Math.sqrt(r2.length)), a2 = Math.floor(i2 / 2), o2 = t2.width, s2 = t2.height, c2 = e27.ctx.createImageData(o2, s2), l2 = c2.data, u2 = +!!this.opaque, d2, f2, p2, m, h2, g2, _2, v2, y3, b3, x3, S3, C3;
    for (x3 = 0; x3 < s2; x3++) for (b3 = 0; b3 < o2; b3++) {
      for (h2 = 4 * (x3 * o2 + b3), d2 = 0, f2 = 0, p2 = 0, m = 0, C3 = 0; C3 < i2; C3++) for (S3 = 0; S3 < i2; S3++) _2 = x3 + C3 - a2, g2 = b3 + S3 - a2, _2 < 0 || _2 >= s2 || g2 < 0 || g2 >= o2 || (v2 = 4 * (_2 * o2 + g2), y3 = r2[C3 * i2 + S3], d2 += n2[v2] * y3, f2 += n2[v2 + 1] * y3, p2 += n2[v2 + 2] * y3, u2 || (m += n2[v2 + 3] * y3));
      l2[h2] = d2, l2[h2 + 1] = f2, l2[h2 + 2] = p2, l2[h2 + 3] = u2 ? n2[h2 + 3] : m;
    }
    e27.imageData = c2;
  }
  sendUniformData(e27, t2) {
    e27.uniform1fv(t2.uMatrix, this.matrix);
  }
  toObject() {
    return __spreadProps(__spreadValues({}, super.toObject()), {
      opaque: this.opaque,
      matrix: [...this.matrix]
    });
  }
};
i(lc, `type`, `Convolute`), i(lc, `defaults`, {
  opaque: false,
  matrix: [0, 0, 0, 0, 1, 0, 0, 0, 0]
}), i(lc, `uniformLocations`, [`uMatrix`, `uOpaque`, `uHalfSize`, `uSize`]), M.setClass(lc);
var uc = `Gamma`;
var dc = class extends $ {
  getFragmentSource() {
    return `
  precision highp float;
  uniform sampler2D uTexture;
  uniform vec3 uGamma;
  varying vec2 vTexCoord;
  void main() {
    vec4 color = texture2D(uTexture, vTexCoord);
    vec3 correction = (1.0 / uGamma);
    color.r = pow(color.r, correction.r);
    color.g = pow(color.g, correction.g);
    color.b = pow(color.b, correction.b);
    gl_FragColor = color;
    gl_FragColor.rgb *= color.a;
  }
`;
  }
  constructor(e27 = {}) {
    super(e27), this.gamma = e27.gamma || this.constructor.defaults.gamma.concat();
  }
  applyTo2d({
    imageData: {
      data: e27
    }
  }) {
    let t2 = this.gamma, n2 = 1 / t2[0], r2 = 1 / t2[1], i2 = 1 / t2[2];
    this.rgbValues || (this.rgbValues = {
      r: new Uint8Array(256),
      g: new Uint8Array(256),
      b: new Uint8Array(256)
    });
    let a2 = this.rgbValues;
    for (let e28 = 0; e28 < 256; e28++) a2.r[e28] = 255 * (e28 / 255) ** n2, a2.g[e28] = 255 * (e28 / 255) ** r2, a2.b[e28] = 255 * (e28 / 255) ** i2;
    for (let t3 = 0; t3 < e27.length; t3 += 4) e27[t3] = a2.r[e27[t3]], e27[t3 + 1] = a2.g[e27[t3 + 1]], e27[t3 + 2] = a2.b[e27[t3 + 2]];
  }
  sendUniformData(e27, t2) {
    e27.uniform3fv(t2.uGamma, this.gamma);
  }
  isNeutralState() {
    let {
      gamma: e27
    } = this;
    return e27[0] === 1 && e27[1] === 1 && e27[2] === 1;
  }
  toObject() {
    return {
      type: uc,
      gamma: this.gamma.concat()
    };
  }
};
i(dc, `type`, uc), i(dc, `defaults`, {
  gamma: [1, 1, 1]
}), i(dc, `uniformLocations`, [`uGamma`]), M.setClass(dc);
var fc = {
  average: `
    precision highp float;
    uniform sampler2D uTexture;
    varying vec2 vTexCoord;
    void main() {
      vec4 color = texture2D(uTexture, vTexCoord);
      float average = (color.r + color.b + color.g) / 3.0;
      gl_FragColor = vec4(average, average, average, color.a);
    }
    `,
  lightness: `
    precision highp float;
    uniform sampler2D uTexture;
    uniform int uMode;
    varying vec2 vTexCoord;
    void main() {
      vec4 col = texture2D(uTexture, vTexCoord);
      float average = (max(max(col.r, col.g),col.b) + min(min(col.r, col.g),col.b)) / 2.0;
      gl_FragColor = vec4(average, average, average, col.a);
    }
    `,
  luminosity: `
    precision highp float;
    uniform sampler2D uTexture;
    uniform int uMode;
    varying vec2 vTexCoord;
    void main() {
      vec4 col = texture2D(uTexture, vTexCoord);
      float average = 0.21 * col.r + 0.72 * col.g + 0.07 * col.b;
      gl_FragColor = vec4(average, average, average, col.a);
    }
    `
};
var pc = class extends $ {
  applyTo2d({
    imageData: {
      data: e27
    }
  }) {
    for (let t2, n2 = 0; n2 < e27.length; n2 += 4) {
      let r2 = e27[n2], i2 = e27[n2 + 1], a2 = e27[n2 + 2];
      switch (this.mode) {
        case `average`:
          t2 = (r2 + i2 + a2) / 3;
          break;
        case `lightness`:
          t2 = (Math.min(r2, i2, a2) + Math.max(r2, i2, a2)) / 2;
          break;
        case `luminosity`:
          t2 = 0.21 * r2 + 0.72 * i2 + 0.07 * a2;
      }
      e27[n2 + 2] = e27[n2 + 1] = e27[n2] = t2;
    }
  }
  getCacheKey() {
    return `${this.type}_${this.mode}`;
  }
  getFragmentSource() {
    return fc[this.mode];
  }
  sendUniformData(e27, t2) {
    e27.uniform1i(t2.uMode, 1);
  }
  isNeutralState() {
    return false;
  }
};
i(pc, `type`, `Grayscale`), i(pc, `defaults`, {
  mode: `average`
}), i(pc, `uniformLocations`, [`uMode`]), M.setClass(pc);
var mc = __spreadProps(__spreadValues({}, Xs), {
  rotation: 0
});
var hc = class extends Zs {
  calculateMatrix() {
    let e27 = this.rotation * Math.PI, t2 = Se(e27), n2 = Ce(e27), r2 = 1 / 3, i2 = Math.sqrt(r2) * n2, a2 = 1 - t2;
    this.matrix = [t2 + a2 / 3, r2 * a2 - i2, r2 * a2 + i2, 0, 0, r2 * a2 + i2, t2 + r2 * a2, r2 * a2 - i2, 0, 0, r2 * a2 - i2, r2 * a2 + i2, t2 + r2 * a2, 0, 0, 0, 0, 0, 1, 0];
  }
  isNeutralState() {
    return this.rotation === 0;
  }
  applyTo(e27) {
    this.calculateMatrix(), super.applyTo(e27);
  }
  toObject() {
    return {
      type: this.type,
      rotation: this.rotation
    };
  }
};
i(hc, `type`, `HueRotation`), i(hc, `defaults`, mc), M.setClass(hc);
var gc = class extends $ {
  applyTo2d({
    imageData: {
      data: e27
    }
  }) {
    for (let t2 = 0; t2 < e27.length; t2 += 4) e27[t2] = 255 - e27[t2], e27[t2 + 1] = 255 - e27[t2 + 1], e27[t2 + 2] = 255 - e27[t2 + 2], this.alpha && (e27[t2 + 3] = 255 - e27[t2 + 3]);
  }
  getFragmentSource() {
    return `
  precision highp float;
  uniform sampler2D uTexture;
  uniform int uInvert;
  uniform int uAlpha;
  varying vec2 vTexCoord;
  void main() {
    vec4 color = texture2D(uTexture, vTexCoord);
    if (uInvert == 1) {
      if (uAlpha == 1) {
        gl_FragColor = vec4(1.0 - color.r,1.0 -color.g,1.0 -color.b,1.0 -color.a);
      } else {
        gl_FragColor = vec4(1.0 - color.r,1.0 -color.g,1.0 -color.b,color.a);
      }
    } else {
      gl_FragColor = color;
    }
  }
`;
  }
  isNeutralState() {
    return !this.invert;
  }
  sendUniformData(e27, t2) {
    e27.uniform1i(t2.uInvert, Number(this.invert)), e27.uniform1i(t2.uAlpha, Number(this.alpha));
  }
};
i(gc, `type`, `Invert`), i(gc, `defaults`, {
  alpha: false,
  invert: true
}), i(gc, `uniformLocations`, [`uInvert`, `uAlpha`]), M.setClass(gc);
var _c = class extends $ {
  getFragmentSource() {
    return `
  precision highp float;
  uniform sampler2D uTexture;
  uniform float uStepH;
  uniform float uNoise;
  uniform float uSeed;
  varying vec2 vTexCoord;
  float rand(vec2 co, float seed, float vScale) {
    return fract(sin(dot(co.xy * vScale ,vec2(12.9898 , 78.233))) * 43758.5453 * (seed + 0.01) / 2.0);
  }
  void main() {
    vec4 color = texture2D(uTexture, vTexCoord);
    color.rgb += (0.5 - rand(vTexCoord, uSeed, 0.1 / uStepH)) * uNoise;
    gl_FragColor = color;
  }
`;
  }
  applyTo2d({
    imageData: {
      data: e27
    }
  }) {
    let t2 = this.noise;
    for (let n2 = 0; n2 < e27.length; n2 += 4) {
      let r2 = (0.5 - Math.random()) * t2;
      e27[n2] += r2, e27[n2 + 1] += r2, e27[n2 + 2] += r2;
    }
  }
  sendUniformData(e27, t2) {
    e27.uniform1f(t2.uNoise, this.noise / 255), e27.uniform1f(t2.uSeed, Math.random());
  }
  isNeutralState() {
    return this.noise === 0;
  }
};
i(_c, `type`, `Noise`), i(_c, `defaults`, {
  noise: 0
}), i(_c, `uniformLocations`, [`uNoise`, `uSeed`]), M.setClass(_c);
var vc = class extends $ {
  applyTo2d({
    imageData: {
      data: e27,
      width: t2,
      height: n2
    }
  }) {
    for (let r2 = 0; r2 < n2; r2 += this.blocksize) for (let i2 = 0; i2 < t2; i2 += this.blocksize) {
      let a2 = 4 * r2 * t2 + 4 * i2, o2 = e27[a2], s2 = e27[a2 + 1], c2 = e27[a2 + 2], l2 = e27[a2 + 3];
      for (let a3 = r2; a3 < Math.min(r2 + this.blocksize, n2); a3++) for (let n3 = i2; n3 < Math.min(i2 + this.blocksize, t2); n3++) {
        let r3 = 4 * a3 * t2 + 4 * n3;
        e27[r3] = o2, e27[r3 + 1] = s2, e27[r3 + 2] = c2, e27[r3 + 3] = l2;
      }
    }
  }
  isNeutralState() {
    return this.blocksize === 1;
  }
  getFragmentSource() {
    return `
  precision highp float;
  uniform sampler2D uTexture;
  uniform float uBlocksize;
  uniform float uStepW;
  uniform float uStepH;
  varying vec2 vTexCoord;
  void main() {
    float blockW = uBlocksize * uStepW;
    float blockH = uBlocksize * uStepH;
    int posX = int(vTexCoord.x / blockW);
    int posY = int(vTexCoord.y / blockH);
    float fposX = float(posX);
    float fposY = float(posY);
    vec2 squareCoords = vec2(fposX * blockW, fposY * blockH);
    vec4 color = texture2D(uTexture, squareCoords);
    gl_FragColor = color;
  }
`;
  }
  sendUniformData(e27, t2) {
    e27.uniform1f(t2.uBlocksize, this.blocksize);
  }
};
i(vc, `type`, `Pixelate`), i(vc, `defaults`, {
  blocksize: 4
}), i(vc, `uniformLocations`, [`uBlocksize`]), M.setClass(vc);
var yc = class extends $ {
  getFragmentSource() {
    return `
precision highp float;
uniform sampler2D uTexture;
uniform vec4 uLow;
uniform vec4 uHigh;
varying vec2 vTexCoord;
void main() {
  gl_FragColor = texture2D(uTexture, vTexCoord);
  if(all(greaterThan(gl_FragColor.rgb,uLow.rgb)) && all(greaterThan(uHigh.rgb,gl_FragColor.rgb))) {
    gl_FragColor.a = 0.0;
  }
}
`;
  }
  applyTo2d({
    imageData: {
      data: e27
    }
  }) {
    let t2 = 255 * this.distance, n2 = new G(this.color).getSource(), r2 = [n2[0] - t2, n2[1] - t2, n2[2] - t2], i2 = [n2[0] + t2, n2[1] + t2, n2[2] + t2];
    for (let t3 = 0; t3 < e27.length; t3 += 4) {
      let n3 = e27[t3], a2 = e27[t3 + 1], o2 = e27[t3 + 2];
      n3 > r2[0] && a2 > r2[1] && o2 > r2[2] && n3 < i2[0] && a2 < i2[1] && o2 < i2[2] && (e27[t3 + 3] = 0);
    }
  }
  sendUniformData(e27, t2) {
    let n2 = new G(this.color).getSource(), r2 = this.distance, i2 = [0 + n2[0] / 255 - r2, 0 + n2[1] / 255 - r2, 0 + n2[2] / 255 - r2, 1], a2 = [n2[0] / 255 + r2, n2[1] / 255 + r2, n2[2] / 255 + r2, 1];
    e27.uniform4fv(t2.uLow, i2), e27.uniform4fv(t2.uHigh, a2);
  }
};
i(yc, `type`, `RemoveColor`), i(yc, `defaults`, {
  color: `#FFFFFF`,
  distance: 0.02,
  useAlpha: false
}), i(yc, `uniformLocations`, [`uLow`, `uHigh`]), M.setClass(yc);
var bc = class extends $ {
  sendUniformData(e27, t2) {
    e27.uniform2fv(t2.uDelta, this.horizontal ? [1 / this.width, 0] : [0, 1 / this.height]), e27.uniform1fv(t2.uTaps, this.taps);
  }
  getFilterWindow() {
    let e27 = this.tempScale;
    return Math.ceil(this.lanczosLobes / e27);
  }
  getCacheKey() {
    let e27 = this.getFilterWindow();
    return `${this.type}_${e27}`;
  }
  getFragmentSource() {
    let e27 = this.getFilterWindow();
    return this.generateShader(e27);
  }
  getTaps() {
    let e27 = this.lanczosCreate(this.lanczosLobes), t2 = this.tempScale, n2 = this.getFilterWindow(), r2 = Array(n2);
    for (let i2 = 1; i2 <= n2; i2++) r2[i2 - 1] = e27(i2 * t2);
    return r2;
  }
  generateShader(e27) {
    let t2 = Array(e27);
    for (let n2 = 1; n2 <= e27; n2++) t2[n2 - 1] = `${n2}.0 * uDelta`;
    return `
      precision highp float;
      uniform sampler2D uTexture;
      uniform vec2 uDelta;
      varying vec2 vTexCoord;
      uniform float uTaps[${e27}];
      void main() {
        vec4 color = texture2D(uTexture, vTexCoord);
        float sum = 1.0;
        ${t2.map((e28, t3) => `
              color += texture2D(uTexture, vTexCoord + ${e28}) * uTaps[${t3}] + texture2D(uTexture, vTexCoord - ${e28}) * uTaps[${t3}];
              sum += 2.0 * uTaps[${t3}];
            `).join(`
`)}
        gl_FragColor = color / sum;
      }
    `;
  }
  applyToForWebgl(e27) {
    e27.passes++, this.width = e27.sourceWidth, this.horizontal = true, this.dW = Math.round(this.width * this.scaleX), this.dH = e27.sourceHeight, this.tempScale = this.dW / this.width, this.taps = this.getTaps(), e27.destinationWidth = this.dW, super.applyTo(e27), e27.sourceWidth = e27.destinationWidth, this.height = e27.sourceHeight, this.horizontal = false, this.dH = Math.round(this.height * this.scaleY), this.tempScale = this.dH / this.height, this.taps = this.getTaps(), e27.destinationHeight = this.dH, super.applyTo(e27), e27.sourceHeight = e27.destinationHeight;
  }
  applyTo(e27) {
    zs(e27) ? this.applyToForWebgl(e27) : this.applyTo2d(e27);
  }
  isNeutralState() {
    return this.scaleX === 1 && this.scaleY === 1;
  }
  lanczosCreate(e27) {
    return (t2) => {
      if (t2 >= e27 || t2 <= -e27) return 0;
      if (t2 < 11920929e-14 && t2 > -11920929e-14) return 1;
      let n2 = (t2 *= Math.PI) / e27;
      return Math.sin(t2) / t2 * Math.sin(n2) / n2;
    };
  }
  applyTo2d(e27) {
    let t2 = e27.imageData, n2 = this.scaleX, r2 = this.scaleY;
    this.rcpScaleX = 1 / n2, this.rcpScaleY = 1 / r2;
    let i2 = t2.width, a2 = t2.height, o2 = Math.round(i2 * n2), s2 = Math.round(a2 * r2), c2;
    c2 = this.resizeType === `sliceHack` ? this.sliceByTwo(e27, i2, a2, o2, s2) : this.resizeType === `hermite` ? this.hermiteFastResize(e27, i2, a2, o2, s2) : this.resizeType === `bilinear` ? this.bilinearFiltering(e27, i2, a2, o2, s2) : this.resizeType === `lanczos` ? this.lanczosResize(e27, i2, a2, o2, s2) : new ImageData(o2, s2), e27.imageData = c2;
  }
  sliceByTwo(e27, t2, n2, r2, i2) {
    let a2 = e27.imageData, o2 = 0.5, s2 = false, c2 = false, l2 = t2 * o2, u2 = n2 * o2, d2 = e27.filterBackend.resources, f2 = 0, p2 = 0, m = t2, h2 = 0;
    d2.sliceByTwo || (d2.sliceByTwo = P());
    let g2 = d2.sliceByTwo;
    (g2.width < 1.5 * t2 || g2.height < n2) && (g2.width = 1.5 * t2, g2.height = n2);
    let _2 = g2.getContext(`2d`);
    for (_2.clearRect(0, 0, 1.5 * t2, n2), _2.putImageData(a2, 0, 0), r2 = Math.floor(r2), i2 = Math.floor(i2); !s2 || !c2; ) t2 = l2, n2 = u2, r2 < Math.floor(l2 * o2) ? l2 = Math.floor(l2 * o2) : (l2 = r2, s2 = true), i2 < Math.floor(u2 * o2) ? u2 = Math.floor(u2 * o2) : (u2 = i2, c2 = true), _2.drawImage(g2, f2, p2, t2, n2, m, h2, l2, u2), f2 = m, p2 = h2, h2 += u2;
    return _2.getImageData(f2, p2, r2, i2);
  }
  lanczosResize(e27, t2, n2, r2, i2) {
    let a2 = e27.imageData.data, o2 = e27.ctx.createImageData(r2, i2), s2 = o2.data, c2 = this.lanczosCreate(this.lanczosLobes), l2 = this.rcpScaleX, u2 = this.rcpScaleY, d2 = 2 / this.rcpScaleX, f2 = 2 / this.rcpScaleY, p2 = Math.ceil(l2 * this.lanczosLobes / 2), m = Math.ceil(u2 * this.lanczosLobes / 2), h2 = {}, g2 = {
      x: 0,
      y: 0
    }, _2 = {
      x: 0,
      y: 0
    };
    return function e28(v2) {
      let y3, b3, x3, S3, C3, w3, ee2, T3, E3, D3, O3;
      for (g2.x = (v2 + 0.5) * l2, _2.x = Math.floor(g2.x), y3 = 0; y3 < i2; y3++) {
        for (g2.y = (y3 + 0.5) * u2, _2.y = Math.floor(g2.y), C3 = 0, w3 = 0, ee2 = 0, T3 = 0, E3 = 0, b3 = _2.x - p2; b3 <= _2.x + p2; b3++) if (!(b3 < 0 || b3 >= t2)) {
          D3 = Math.floor(1e3 * Math.abs(b3 - g2.x)), h2[D3] || (h2[D3] = {});
          for (let e29 = _2.y - m; e29 <= _2.y + m; e29++) e29 < 0 || e29 >= n2 || (O3 = Math.floor(1e3 * Math.abs(e29 - g2.y)), h2[D3][O3] || (h2[D3][O3] = c2(Math.sqrt((D3 * d2) ** 2 + (O3 * f2) ** 2) / 1e3)), x3 = h2[D3][O3], x3 > 0 && (S3 = 4 * (e29 * t2 + b3), C3 += x3, w3 += x3 * a2[S3], ee2 += x3 * a2[S3 + 1], T3 += x3 * a2[S3 + 2], E3 += x3 * a2[S3 + 3]));
        }
        S3 = 4 * (y3 * r2 + v2), s2[S3] = w3 / C3, s2[S3 + 1] = ee2 / C3, s2[S3 + 2] = T3 / C3, s2[S3 + 3] = E3 / C3;
      }
      return ++v2 < r2 ? e28(v2) : o2;
    }(0);
  }
  bilinearFiltering(e27, t2, n2, r2, i2) {
    let a2, o2, s2, c2, l2, u2, d2, f2, p2, m, h2, g2, _2, v2 = 0, y3 = this.rcpScaleX, b3 = this.rcpScaleY, x3 = 4 * (t2 - 1), S3 = e27.imageData.data, C3 = e27.ctx.createImageData(r2, i2), w3 = C3.data;
    for (d2 = 0; d2 < i2; d2++) for (f2 = 0; f2 < r2; f2++) for (l2 = Math.floor(y3 * f2), u2 = Math.floor(b3 * d2), p2 = y3 * f2 - l2, m = b3 * d2 - u2, _2 = 4 * (u2 * t2 + l2), h2 = 0; h2 < 4; h2++) a2 = S3[_2 + h2], o2 = S3[_2 + 4 + h2], s2 = S3[_2 + x3 + h2], c2 = S3[_2 + x3 + 4 + h2], g2 = a2 * (1 - p2) * (1 - m) + o2 * p2 * (1 - m) + s2 * m * (1 - p2) + c2 * p2 * m, w3[v2++] = g2;
    return C3;
  }
  hermiteFastResize(e27, t2, n2, r2, i2) {
    let a2 = this.rcpScaleX, o2 = this.rcpScaleY, s2 = Math.ceil(a2 / 2), c2 = Math.ceil(o2 / 2), l2 = e27.imageData.data, u2 = e27.ctx.createImageData(r2, i2), d2 = u2.data;
    for (let e28 = 0; e28 < i2; e28++) for (let n3 = 0; n3 < r2; n3++) {
      let i3 = 4 * (n3 + e28 * r2), u3, f2 = 0, p2 = 0, m = 0, h2 = 0, g2 = 0, _2 = 0, v2 = (e28 + 0.5) * o2;
      for (let r3 = Math.floor(e28 * o2); r3 < (e28 + 1) * o2; r3++) {
        let e29 = Math.abs(v2 - (r3 + 0.5)) / c2, i4 = (n3 + 0.5) * a2, o3 = e29 * e29;
        for (let e30 = Math.floor(n3 * a2); e30 < (n3 + 1) * a2; e30++) {
          let n4 = Math.abs(i4 - (e30 + 0.5)) / s2, a3 = Math.sqrt(o3 + n4 * n4);
          a3 > 1 && a3 < -1 || (u3 = 2 * a3 * a3 * a3 - 3 * a3 * a3 + 1, u3 > 0 && (n4 = 4 * (e30 + r3 * t2), _2 += u3 * l2[n4 + 3], p2 += u3, l2[n4 + 3] < 255 && (u3 = u3 * l2[n4 + 3] / 250), m += u3 * l2[n4], h2 += u3 * l2[n4 + 1], g2 += u3 * l2[n4 + 2], f2 += u3));
        }
      }
      d2[i3] = m / f2, d2[i3 + 1] = h2 / f2, d2[i3 + 2] = g2 / f2, d2[i3 + 3] = _2 / p2;
    }
    return u2;
  }
};
i(bc, `type`, `Resize`), i(bc, `defaults`, {
  resizeType: `hermite`,
  scaleX: 1,
  scaleY: 1,
  lanczosLobes: 3
}), i(bc, `uniformLocations`, [`uDelta`, `uTaps`]), M.setClass(bc);
var xc = class extends $ {
  getFragmentSource() {
    return `
  precision highp float;
  uniform sampler2D uTexture;
  uniform float uSaturation;
  varying vec2 vTexCoord;
  void main() {
    vec4 color = texture2D(uTexture, vTexCoord);
    float rgMax = max(color.r, color.g);
    float rgbMax = max(rgMax, color.b);
    color.r += rgbMax != color.r ? (rgbMax - color.r) * uSaturation : 0.00;
    color.g += rgbMax != color.g ? (rgbMax - color.g) * uSaturation : 0.00;
    color.b += rgbMax != color.b ? (rgbMax - color.b) * uSaturation : 0.00;
    gl_FragColor = color;
  }
`;
  }
  applyTo2d({
    imageData: {
      data: e27
    }
  }) {
    let t2 = -this.saturation;
    for (let n2 = 0; n2 < e27.length; n2 += 4) {
      let r2 = e27[n2], i2 = e27[n2 + 1], a2 = e27[n2 + 2], o2 = Math.max(r2, i2, a2);
      e27[n2] += o2 === r2 ? 0 : (o2 - r2) * t2, e27[n2 + 1] += o2 === i2 ? 0 : (o2 - i2) * t2, e27[n2 + 2] += o2 === a2 ? 0 : (o2 - a2) * t2;
    }
  }
  sendUniformData(e27, t2) {
    e27.uniform1f(t2.uSaturation, -this.saturation);
  }
  isNeutralState() {
    return this.saturation === 0;
  }
};
i(xc, `type`, `Saturation`), i(xc, `defaults`, {
  saturation: 0
}), i(xc, `uniformLocations`, [`uSaturation`]), M.setClass(xc);
var Sc = class extends $ {
  getFragmentSource() {
    return `
  precision highp float;
  uniform sampler2D uTexture;
  uniform float uVibrance;
  varying vec2 vTexCoord;
  void main() {
    vec4 color = texture2D(uTexture, vTexCoord);
    float max = max(color.r, max(color.g, color.b));
    float avg = (color.r + color.g + color.b) / 3.0;
    float amt = (abs(max - avg) * 2.0) * uVibrance;
    color.r += max != color.r ? (max - color.r) * amt : 0.00;
    color.g += max != color.g ? (max - color.g) * amt : 0.00;
    color.b += max != color.b ? (max - color.b) * amt : 0.00;
    gl_FragColor = color;
  }
`;
  }
  applyTo2d({
    imageData: {
      data: e27
    }
  }) {
    let t2 = -this.vibrance;
    for (let n2 = 0; n2 < e27.length; n2 += 4) {
      let r2 = e27[n2], i2 = e27[n2 + 1], a2 = e27[n2 + 2], o2 = Math.max(r2, i2, a2), s2 = (r2 + i2 + a2) / 3, c2 = 2 * Math.abs(o2 - s2) / 255 * t2;
      e27[n2] += o2 === r2 ? 0 : (o2 - r2) * c2, e27[n2 + 1] += o2 === i2 ? 0 : (o2 - i2) * c2, e27[n2 + 2] += o2 === a2 ? 0 : (o2 - a2) * c2;
    }
  }
  sendUniformData(e27, t2) {
    e27.uniform1f(t2.uVibrance, -this.vibrance);
  }
  isNeutralState() {
    return this.vibrance === 0;
  }
};
i(Sc, `type`, `Vibrance`), i(Sc, `defaults`, {
  vibrance: 0
}), i(Sc, `uniformLocations`, [`uVibrance`]), M.setClass(Sc);
var Cc = t({
  BaseFilter: () => $,
  BlackWhite: () => ac,
  BlendColor: () => Gs,
  BlendImage: () => qs,
  Blur: () => Js,
  Brightness: () => Ys,
  Brownie: () => $s,
  ColorMatrix: () => Zs,
  Composed: () => oc,
  Contrast: () => sc,
  Convolute: () => lc,
  Gamma: () => dc,
  Grayscale: () => pc,
  HueRotation: () => hc,
  Invert: () => gc,
  Kodachrome: () => tc,
  Noise: () => _c,
  Pixelate: () => vc,
  Polaroid: () => rc,
  RemoveColor: () => yc,
  Resize: () => bc,
  Saturation: () => xc,
  Sepia: () => ic,
  Technicolor: () => nc,
  Vibrance: () => Sc,
  Vintage: () => ec
});

// ../../dist/index.js
var y2 = globalThis;
var b2 = y2.ShadowRoot && (y2.ShadyCSS === void 0 || y2.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype;
var te2 = Symbol();
var ne2 = /* @__PURE__ */ new WeakMap();
var x2 = class {
  constructor(e27, t2, n2) {
    if (this._$cssResult$ = true, n2 !== te2) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e27, this.t = t2;
  }
  get styleSheet() {
    let e27 = this.o, t2 = this.t;
    if (b2 && e27 === void 0) {
      let n2 = t2 !== void 0 && t2.length === 1;
      n2 && (e27 = ne2.get(t2)), e27 === void 0 && ((this.o = e27 = new CSSStyleSheet()).replaceSync(this.cssText), n2 && ne2.set(t2, e27));
    }
    return e27;
  }
  toString() {
    return this.cssText;
  }
};
var re2 = (e27) => new x2(typeof e27 == "string" ? e27 : e27 + "", void 0, te2);
var S2 = (e27, ...t2) => new x2(e27.length === 1 ? e27[0] : t2.reduce((t3, n2, r2) => t3 + ((e28) => {
  if (true === e28._$cssResult$) return e28.cssText;
  if (typeof e28 == "number") return e28;
  throw Error("Value passed to 'css' function must be a 'css' function result: " + e28 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n2) + e27[r2 + 1], e27[0]), e27, te2);
var C2 = (e27, t2) => {
  if (b2) e27.adoptedStyleSheets = t2.map((e28) => e28 instanceof CSSStyleSheet ? e28 : e28.styleSheet);
  else for (let n2 of t2) {
    let t3 = document.createElement("style"), r2 = y2.litNonce;
    r2 !== void 0 && t3.setAttribute("nonce", r2), t3.textContent = n2.cssText, e27.appendChild(t3);
  }
};
var ie2 = b2 ? (e27) => e27 : (e27) => e27 instanceof CSSStyleSheet ? ((e28) => {
  let t2 = "";
  for (let n2 of e28.cssRules) t2 += n2.cssText;
  return re2(t2);
})(e27) : e27;
var {
  is: ae2,
  defineProperty: oe2,
  getOwnPropertyDescriptor: se2,
  getOwnPropertyNames: w2,
  getOwnPropertySymbols: ce2,
  getPrototypeOf: le2
} = Object;
var ue2 = globalThis;
var de2 = ue2.trustedTypes;
var fe2 = de2 ? de2.emptyScript : "";
var pe2 = ue2.reactiveElementPolyfillSupport;
var me2 = (e27, t2) => e27;
var he2 = {
  toAttribute(e27, t2) {
    switch (t2) {
      case Boolean:
        e27 = e27 ? fe2 : null;
        break;
      case Object:
      case Array:
        e27 = e27 == null ? e27 : JSON.stringify(e27);
    }
    return e27;
  },
  fromAttribute(e27, t2) {
    let n2 = e27;
    switch (t2) {
      case Boolean:
        n2 = e27 !== null;
        break;
      case Number:
        n2 = e27 === null ? null : Number(e27);
        break;
      case Object:
      case Array:
        try {
          n2 = JSON.parse(e27);
        } catch {
          n2 = null;
        }
    }
    return n2;
  }
};
var ge2 = (e27, t2) => !ae2(e27, t2);
var _e2 = {
  attribute: true,
  type: String,
  converter: he2,
  reflect: false,
  useDefault: false,
  hasChanged: ge2
};
Symbol.metadata ??= Symbol("metadata"), ue2.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var ve2 = class extends HTMLElement {
  static addInitializer(e27) {
    this._$Ei(), (this.l ??= []).push(e27);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e27, t2 = _e2) {
    if (t2.state && (t2.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(e27) && ((t2 = Object.create(t2)).wrapped = true), this.elementProperties.set(e27, t2), !t2.noAccessor) {
      let n2 = Symbol(), r2 = this.getPropertyDescriptor(e27, n2, t2);
      r2 !== void 0 && oe2(this.prototype, e27, r2);
    }
  }
  static getPropertyDescriptor(e27, t2, n2) {
    let {
      get: r2,
      set: i2
    } = se2(this.prototype, e27) ?? {
      get() {
        return this[t2];
      },
      set(e28) {
        this[t2] = e28;
      }
    };
    return {
      get: r2,
      set(t3) {
        let a2 = r2?.call(this);
        i2?.call(this, t3), this.requestUpdate(e27, a2, n2);
      },
      configurable: true,
      enumerable: true
    };
  }
  static getPropertyOptions(e27) {
    return this.elementProperties.get(e27) ?? _e2;
  }
  static _$Ei() {
    if (this.hasOwnProperty(me2("elementProperties"))) return;
    let e27 = le2(this);
    e27.finalize(), e27.l !== void 0 && (this.l = [...e27.l]), this.elementProperties = new Map(e27.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(me2("finalized"))) return;
    if (this.finalized = true, this._$Ei(), this.hasOwnProperty(me2("properties"))) {
      let e28 = this.properties, t2 = [...w2(e28), ...ce2(e28)];
      for (let n2 of t2) this.createProperty(n2, e28[n2]);
    }
    let e27 = this[Symbol.metadata];
    if (e27 !== null) {
      let t2 = litPropertyMetadata.get(e27);
      if (t2 !== void 0) for (let [e28, n2] of t2) this.elementProperties.set(e28, n2);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (let [e28, t2] of this.elementProperties) {
      let n2 = this._$Eu(e28, t2);
      n2 !== void 0 && this._$Eh.set(n2, e28);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e27) {
    let t2 = [];
    if (Array.isArray(e27)) {
      let n2 = new Set(e27.flat(1 / 0).reverse());
      for (let e28 of n2) t2.unshift(ie2(e28));
    } else e27 !== void 0 && t2.push(ie2(e27));
    return t2;
  }
  static _$Eu(e27, t2) {
    let n2 = t2.attribute;
    return false === n2 ? void 0 : typeof n2 == "string" ? n2 : typeof e27 == "string" ? e27.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((e27) => this.enableUpdating = e27), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e27) => e27(this));
  }
  addController(e27) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(e27), this.renderRoot !== void 0 && this.isConnected && e27.hostConnected?.();
  }
  removeController(e27) {
    this._$EO?.delete(e27);
  }
  _$E_() {
    let e27 = /* @__PURE__ */ new Map(), t2 = this.constructor.elementProperties;
    for (let n2 of t2.keys()) this.hasOwnProperty(n2) && (e27.set(n2, this[n2]), delete this[n2]);
    e27.size > 0 && (this._$Ep = e27);
  }
  createRenderRoot() {
    let e27 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return C2(e27, this.constructor.elementStyles), e27;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(true), this._$EO?.forEach((e27) => e27.hostConnected?.());
  }
  enableUpdating(e27) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e27) => e27.hostDisconnected?.());
  }
  attributeChangedCallback(e27, t2, n2) {
    this._$AK(e27, n2);
  }
  _$ET(e27, t2) {
    let n2 = this.constructor.elementProperties.get(e27), r2 = this.constructor._$Eu(e27, n2);
    if (r2 !== void 0 && true === n2.reflect) {
      let i2 = (n2.converter?.toAttribute === void 0 ? he2 : n2.converter).toAttribute(t2, n2.type);
      this._$Em = e27, i2 == null ? this.removeAttribute(r2) : this.setAttribute(r2, i2), this._$Em = null;
    }
  }
  _$AK(e27, t2) {
    let n2 = this.constructor, r2 = n2._$Eh.get(e27);
    if (r2 !== void 0 && this._$Em !== r2) {
      let e28 = n2.getPropertyOptions(r2), i2 = typeof e28.converter == "function" ? {
        fromAttribute: e28.converter
      } : e28.converter?.fromAttribute === void 0 ? he2 : e28.converter;
      this._$Em = r2;
      let a2 = i2.fromAttribute(t2, e28.type);
      this[r2] = a2 ?? this._$Ej?.get(r2) ?? a2, this._$Em = null;
    }
  }
  requestUpdate(e27, t2, n2, r2 = false, i2) {
    if (e27 !== void 0) {
      let a2 = this.constructor;
      if (false === r2 && (i2 = this[e27]), n2 ??= a2.getPropertyOptions(e27), !((n2.hasChanged ?? ge2)(i2, t2) || n2.useDefault && n2.reflect && i2 === this._$Ej?.get(e27) && !this.hasAttribute(a2._$Eu(e27, n2)))) return;
      this.C(e27, t2, n2);
    }
    false === this.isUpdatePending && (this._$ES = this._$EP());
  }
  C(e27, t2, {
    useDefault: n2,
    reflect: r2,
    wrapped: i2
  }, a2) {
    n2 && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e27) && (this._$Ej.set(e27, a2 ?? t2 ?? this[e27]), true !== i2 || a2 !== void 0) || (this._$AL.has(e27) || (this.hasUpdated || n2 || (t2 = void 0), this._$AL.set(e27, t2)), true === r2 && this._$Em !== e27 && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e27));
  }
  _$EP() {
    return __async(this, null, function* () {
      this.isUpdatePending = true;
      try {
        yield this._$ES;
      } catch (e28) {
        Promise.reject(e28);
      }
      let e27 = this.scheduleUpdate();
      return e27 != null && (yield e27), !this.isUpdatePending;
    });
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (let [e29, t3] of this._$Ep) this[e29] = t3;
        this._$Ep = void 0;
      }
      let e28 = this.constructor.elementProperties;
      if (e28.size > 0) for (let [t3, n2] of e28) {
        let {
          wrapped: e29
        } = n2, r2 = this[t3];
        true !== e29 || this._$AL.has(t3) || r2 === void 0 || this.C(t3, void 0, n2, r2);
      }
    }
    let e27 = false, t2 = this._$AL;
    try {
      e27 = this.shouldUpdate(t2), e27 ? (this.willUpdate(t2), this._$EO?.forEach((e28) => e28.hostUpdate?.()), this.update(t2)) : this._$EM();
    } catch (t3) {
      throw e27 = false, this._$EM(), t3;
    }
    e27 && this._$AE(t2);
  }
  willUpdate(e27) {
  }
  _$AE(e27) {
    this._$EO?.forEach((e28) => e28.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(e27)), this.updated(e27);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e27) {
    return true;
  }
  update(e27) {
    this._$Eq &&= this._$Eq.forEach((e28) => this._$ET(e28, this[e28])), this._$EM();
  }
  updated(e27) {
  }
  firstUpdated(e27) {
  }
};
ve2.elementStyles = [], ve2.shadowRootOptions = {
  mode: "open"
}, ve2[me2("elementProperties")] = /* @__PURE__ */ new Map(), ve2[me2("finalized")] = /* @__PURE__ */ new Map(), pe2?.({
  ReactiveElement: ve2
}), (ue2.reactiveElementVersions ??= []).push("2.1.2");
var ye2 = globalThis;
var be2 = (e27) => e27;
var xe2 = ye2.trustedTypes;
var Se2 = xe2 ? xe2.createPolicy("lit-html", {
  createHTML: (e27) => e27
}) : void 0;
var Ce2 = "$lit$";
var T2 = `lit$${Math.random().toFixed(9).slice(2)}$`;
var we2 = "?" + T2;
var Te2 = `<${we2}>`;
var E2 = document;
var Ee2 = () => E2.createComment("");
var De2 = (e27) => e27 === null || typeof e27 != "object" && typeof e27 != "function";
var Oe2 = Array.isArray;
var ke2 = (e27) => Oe2(e27) || typeof e27?.[Symbol.iterator] == "function";
var Ae2 = "[ 	\n\f\r]";
var je2 = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
var Me2 = /-->/g;
var Ne2 = />/g;
var D2 = RegExp(`>|${Ae2}(?:([^\\s"'>=/]+)(${Ae2}*=${Ae2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
var Pe2 = /'/g;
var Fe2 = /"/g;
var Ie2 = /^(?:script|style|textarea|title)$/i;
var O2 = /* @__PURE__ */ ((e27) => (t2, ...n2) => ({
  _$litType$: e27,
  strings: t2,
  values: n2
}))(1);
var k2 = Symbol.for("lit-noChange");
var A2 = Symbol.for("lit-nothing");
var Le2 = /* @__PURE__ */ new WeakMap();
var j2 = E2.createTreeWalker(E2, 129);
function Re2(e27, t2) {
  if (!Oe2(e27) || !e27.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Se2 === void 0 ? t2 : Se2.createHTML(t2);
}
var ze2 = (e27, t2) => {
  let n2 = e27.length - 1, r2 = [], i2, a2 = t2 === 2 ? "<svg>" : t2 === 3 ? "<math>" : "", o2 = je2;
  for (let t3 = 0; t3 < n2; t3++) {
    let n3 = e27[t3], s2, c2, l2 = -1, u2 = 0;
    for (; u2 < n3.length && (o2.lastIndex = u2, c2 = o2.exec(n3), c2 !== null); ) u2 = o2.lastIndex, o2 === je2 ? c2[1] === "!--" ? o2 = Me2 : c2[1] === void 0 ? c2[2] === void 0 ? c2[3] !== void 0 && (o2 = D2) : (Ie2.test(c2[2]) && (i2 = RegExp("</" + c2[2], "g")), o2 = D2) : o2 = Ne2 : o2 === D2 ? c2[0] === ">" ? (o2 = i2 ?? je2, l2 = -1) : c2[1] === void 0 ? l2 = -2 : (l2 = o2.lastIndex - c2[2].length, s2 = c2[1], o2 = c2[3] === void 0 ? D2 : c2[3] === '"' ? Fe2 : Pe2) : o2 === Fe2 || o2 === Pe2 ? o2 = D2 : o2 === Me2 || o2 === Ne2 ? o2 = je2 : (o2 = D2, i2 = void 0);
    let d2 = o2 === D2 && e27[t3 + 1].startsWith("/>") ? " " : "";
    a2 += o2 === je2 ? n3 + Te2 : l2 >= 0 ? (r2.push(s2), n3.slice(0, l2) + Ce2 + n3.slice(l2) + T2 + d2) : n3 + T2 + (l2 === -2 ? t3 : d2);
  }
  return [Re2(e27, a2 + (e27[n2] || "<?>") + (t2 === 2 ? "</svg>" : t2 === 3 ? "</math>" : "")), r2];
};
var Be2 = class e25 {
  constructor({
    strings: t2,
    _$litType$: n2
  }, r2) {
    let i2;
    this.parts = [];
    let a2 = 0, o2 = 0, s2 = t2.length - 1, c2 = this.parts, [l2, u2] = ze2(t2, n2);
    if (this.el = e25.createElement(l2, r2), j2.currentNode = this.el.content, n2 === 2 || n2 === 3) {
      let e27 = this.el.content.firstChild;
      e27.replaceWith(...e27.childNodes);
    }
    for (; (i2 = j2.nextNode()) !== null && c2.length < s2; ) {
      if (i2.nodeType === 1) {
        if (i2.hasAttributes()) for (let e27 of i2.getAttributeNames()) if (e27.endsWith(Ce2)) {
          let t3 = u2[o2++], n3 = i2.getAttribute(e27).split(T2), r3 = /([.?@])?(.*)/.exec(t3);
          c2.push({
            type: 1,
            index: a2,
            name: r3[2],
            strings: n3,
            ctor: r3[1] === "." ? Ge2 : r3[1] === "?" ? Ke2 : r3[1] === "@" ? qe2 : We2
          }), i2.removeAttribute(e27);
        } else e27.startsWith(T2) && (c2.push({
          type: 6,
          index: a2
        }), i2.removeAttribute(e27));
        if (Ie2.test(i2.tagName)) {
          let e27 = i2.textContent.split(T2), t3 = e27.length - 1;
          if (t3 > 0) {
            i2.textContent = xe2 ? xe2.emptyScript : "";
            for (let n3 = 0; n3 < t3; n3++) i2.append(e27[n3], Ee2()), j2.nextNode(), c2.push({
              type: 2,
              index: ++a2
            });
            i2.append(e27[t3], Ee2());
          }
        }
      } else if (i2.nodeType === 8) {
        if (i2.data === we2) c2.push({
          type: 2,
          index: a2
        });
        else {
          let e27 = -1;
          for (; (e27 = i2.data.indexOf(T2, e27 + 1)) !== -1; ) c2.push({
            type: 7,
            index: a2
          }), e27 += T2.length - 1;
        }
      }
      a2++;
    }
  }
  static createElement(e27, t2) {
    let n2 = E2.createElement("template");
    return n2.innerHTML = e27, n2;
  }
};
function Ve2(e27, t2, n2 = e27, r2) {
  if (t2 === k2) return t2;
  let i2 = r2 === void 0 ? n2._$Cl : n2._$Co?.[r2], a2 = De2(t2) ? void 0 : t2._$litDirective$;
  return i2?.constructor !== a2 && (i2?._$AO?.(false), a2 === void 0 ? i2 = void 0 : (i2 = new a2(e27), i2._$AT(e27, n2, r2)), r2 === void 0 ? n2._$Cl = i2 : (n2._$Co ??= [])[r2] = i2), i2 !== void 0 && (t2 = Ve2(e27, i2._$AS(e27, t2.values), i2, r2)), t2;
}
var He2 = class {
  constructor(e27, t2) {
    this._$AV = [], this._$AN = void 0, this._$AD = e27, this._$AM = t2;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e27) {
    let {
      el: {
        content: t2
      },
      parts: n2
    } = this._$AD, r2 = (e27?.creationScope ?? E2).importNode(t2, true);
    j2.currentNode = r2;
    let i2 = j2.nextNode(), a2 = 0, o2 = 0, s2 = n2[0];
    for (; s2 !== void 0; ) {
      if (a2 === s2.index) {
        let t3;
        s2.type === 2 ? t3 = new Ue2(i2, i2.nextSibling, this, e27) : s2.type === 1 ? t3 = new s2.ctor(i2, s2.name, s2.strings, this, e27) : s2.type === 6 && (t3 = new Je2(i2, this, e27)), this._$AV.push(t3), s2 = n2[++o2];
      }
      a2 !== s2?.index && (i2 = j2.nextNode(), a2++);
    }
    return j2.currentNode = E2, r2;
  }
  p(e27) {
    let t2 = 0;
    for (let n2 of this._$AV) n2 !== void 0 && (n2.strings === void 0 ? n2._$AI(e27[t2]) : (n2._$AI(e27, n2, t2), t2 += n2.strings.length - 2)), t2++;
  }
};
var Ue2 = class e26 {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e27, t2, n2, r2) {
    this.type = 2, this._$AH = A2, this._$AN = void 0, this._$AA = e27, this._$AB = t2, this._$AM = n2, this.options = r2, this._$Cv = r2?.isConnected ?? true;
  }
  get parentNode() {
    let e27 = this._$AA.parentNode, t2 = this._$AM;
    return t2 !== void 0 && e27?.nodeType === 11 && (e27 = t2.parentNode), e27;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e27, t2 = this) {
    e27 = Ve2(this, e27, t2), De2(e27) ? e27 === A2 || e27 == null || e27 === "" ? (this._$AH !== A2 && this._$AR(), this._$AH = A2) : e27 !== this._$AH && e27 !== k2 && this._(e27) : e27._$litType$ === void 0 ? e27.nodeType === void 0 ? ke2(e27) ? this.k(e27) : this._(e27) : this.T(e27) : this.$(e27);
  }
  O(e27) {
    return this._$AA.parentNode.insertBefore(e27, this._$AB);
  }
  T(e27) {
    this._$AH !== e27 && (this._$AR(), this._$AH = this.O(e27));
  }
  _(e27) {
    this._$AH !== A2 && De2(this._$AH) ? this._$AA.nextSibling.data = e27 : this.T(E2.createTextNode(e27)), this._$AH = e27;
  }
  $(e27) {
    let {
      values: t2,
      _$litType$: n2
    } = e27, r2 = typeof n2 == "number" ? this._$AC(e27) : (n2.el === void 0 && (n2.el = Be2.createElement(Re2(n2.h, n2.h[0]), this.options)), n2);
    if (this._$AH?._$AD === r2) this._$AH.p(t2);
    else {
      let e28 = new He2(r2, this), n3 = e28.u(this.options);
      e28.p(t2), this.T(n3), this._$AH = e28;
    }
  }
  _$AC(e27) {
    let t2 = Le2.get(e27.strings);
    return t2 === void 0 && Le2.set(e27.strings, t2 = new Be2(e27)), t2;
  }
  k(t2) {
    Oe2(this._$AH) || (this._$AH = [], this._$AR());
    let n2 = this._$AH, r2, i2 = 0;
    for (let a2 of t2) i2 === n2.length ? n2.push(r2 = new e26(this.O(Ee2()), this.O(Ee2()), this, this.options)) : r2 = n2[i2], r2._$AI(a2), i2++;
    i2 < n2.length && (this._$AR(r2 && r2._$AB.nextSibling, i2), n2.length = i2);
  }
  _$AR(e27 = this._$AA.nextSibling, t2) {
    for (this._$AP?.(false, true, t2); e27 !== this._$AB; ) {
      let t3 = be2(e27).nextSibling;
      be2(e27).remove(), e27 = t3;
    }
  }
  setConnected(e27) {
    this._$AM === void 0 && (this._$Cv = e27, this._$AP?.(e27));
  }
};
var We2 = class {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e27, t2, n2, r2, i2) {
    this.type = 1, this._$AH = A2, this._$AN = void 0, this.element = e27, this.name = t2, this._$AM = r2, this.options = i2, n2.length > 2 || n2[0] !== "" || n2[1] !== "" ? (this._$AH = Array(n2.length - 1).fill(new String()), this.strings = n2) : this._$AH = A2;
  }
  _$AI(e27, t2 = this, n2, r2) {
    let i2 = this.strings, a2 = false;
    if (i2 === void 0) e27 = Ve2(this, e27, t2, 0), a2 = !De2(e27) || e27 !== this._$AH && e27 !== k2, a2 && (this._$AH = e27);
    else {
      let r3 = e27, o2, s2;
      for (e27 = i2[0], o2 = 0; o2 < i2.length - 1; o2++) s2 = Ve2(this, r3[n2 + o2], t2, o2), s2 === k2 && (s2 = this._$AH[o2]), a2 ||= !De2(s2) || s2 !== this._$AH[o2], s2 === A2 ? e27 = A2 : e27 !== A2 && (e27 += (s2 ?? "") + i2[o2 + 1]), this._$AH[o2] = s2;
    }
    a2 && !r2 && this.j(e27);
  }
  j(e27) {
    e27 === A2 ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e27 ?? "");
  }
};
var Ge2 = class extends We2 {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e27) {
    this.element[this.name] = e27 === A2 ? void 0 : e27;
  }
};
var Ke2 = class extends We2 {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e27) {
    this.element.toggleAttribute(this.name, !!e27 && e27 !== A2);
  }
};
var qe2 = class extends We2 {
  constructor(e27, t2, n2, r2, i2) {
    super(e27, t2, n2, r2, i2), this.type = 5;
  }
  _$AI(e27, t2 = this) {
    if ((e27 = Ve2(this, e27, t2, 0) ?? A2) === k2) return;
    let n2 = this._$AH, r2 = e27 === A2 && n2 !== A2 || e27.capture !== n2.capture || e27.once !== n2.once || e27.passive !== n2.passive, i2 = e27 !== A2 && (n2 === A2 || r2);
    r2 && this.element.removeEventListener(this.name, this, n2), i2 && this.element.addEventListener(this.name, this, e27), this._$AH = e27;
  }
  handleEvent(e27) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e27) : this._$AH.handleEvent(e27);
  }
};
var Je2 = class {
  constructor(e27, t2, n2) {
    this.element = e27, this.type = 6, this._$AN = void 0, this._$AM = t2, this.options = n2;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e27) {
    Ve2(this, e27);
  }
};
var Ye2 = ye2.litHtmlPolyfillSupport;
Ye2?.(Be2, Ue2), (ye2.litHtmlVersions ??= []).push("3.3.3");
var Xe2 = (e27, t2, n2) => {
  let r2 = n2?.renderBefore ?? t2, i2 = r2._$litPart$;
  if (i2 === void 0) {
    let e28 = n2?.renderBefore ?? null;
    r2._$litPart$ = i2 = new Ue2(t2.insertBefore(Ee2(), e28), e28, void 0, n2 ?? {});
  }
  return i2._$AI(e27), i2;
};
var Ze2 = globalThis;
var M2 = class extends ve2 {
  constructor() {
    super(...arguments), this.renderOptions = {
      host: this
    }, this._$Do = void 0;
  }
  createRenderRoot() {
    let e27 = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e27.firstChild, e27;
  }
  update(e27) {
    let t2 = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e27), this._$Do = Xe2(t2, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(true);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(false);
  }
  render() {
    return k2;
  }
};
M2._$litElement$ = true, M2.finalized = true, Ze2.litElementHydrateSupport?.({
  LitElement: M2
});
var Qe2 = Ze2.litElementPolyfillSupport;
Qe2?.({
  LitElement: M2
}), (Ze2.litElementVersions ??= []).push("4.2.2");
var $e2 = (e27) => (t2, n2) => {
  n2 === void 0 ? customElements.define(e27, t2) : n2.addInitializer(() => {
    customElements.define(e27, t2);
  });
};
var et2 = {
  attribute: true,
  type: String,
  converter: he2,
  reflect: false,
  hasChanged: ge2
};
var tt2 = (e27 = et2, t2, n2) => {
  let {
    kind: r2,
    metadata: i2
  } = n2, a2 = globalThis.litPropertyMetadata.get(i2);
  if (a2 === void 0 && globalThis.litPropertyMetadata.set(i2, a2 = /* @__PURE__ */ new Map()), r2 === "setter" && ((e27 = Object.create(e27)).wrapped = true), a2.set(n2.name, e27), r2 === "accessor") {
    let {
      name: r3
    } = n2;
    return {
      set(n3) {
        let i3 = t2.get.call(this);
        t2.set.call(this, n3), this.requestUpdate(r3, i3, e27, true, n3);
      },
      init(t3) {
        return t3 !== void 0 && this.C(r3, void 0, e27, t3), t3;
      }
    };
  }
  if (r2 === "setter") {
    let {
      name: r3
    } = n2;
    return function(n3) {
      let i3 = this[r3];
      t2.call(this, n3), this.requestUpdate(r3, i3, e27, true, n3);
    };
  }
  throw Error("Unsupported decorator location: " + r2);
};
function N2(e27) {
  return (t2, n2) => typeof n2 == "object" ? tt2(e27, t2, n2) : ((e28, t3, n3) => {
    let r2 = t3.hasOwnProperty(n3);
    return t3.constructor.createProperty(n3, e28), r2 ? Object.getOwnPropertyDescriptor(t3, n3) : void 0;
  })(e27, t2, n2);
}
function nt2(e27) {
  return N2(__spreadProps(__spreadValues({}, e27), {
    state: true,
    attribute: false
  }));
}
var rt2 = class extends ho {
  constructor(e27, t2) {
    super(e27, t2), this.historyUndo = [], this.historyRedo = [], this.historyNextState = null, this.historyProcessing = false, this.extraProps = ["selectable", "editable", "erasable", "clipping"], this._historyInit();
  }
  _historyInit() {
    this.historyUndo = [], this.historyRedo = [], this.historyNextState = this.getCurrentState(), this.on("object:added", (e27) => this.saveHistory(e27)), this.on("object:removed", (e27) => this.saveHistory(e27)), this.on("object:modified", (e27) => this.saveHistory(e27)), this.on("object:skewing", (e27) => this.saveHistory(e27));
  }
  _historyDispose() {
    this.off("object:added", this.saveHistory), this.off("object:removed", this.saveHistory), this.off("object:modified", this.saveHistory), this.off("object:skewing", this.saveHistory);
  }
  getCurrentState() {
    return JSON.stringify(this.toDatalessJSON(this.extraProps));
  }
  saveHistory(e27) {
    this.historyProcessing || e27 && e27.target && e27.target.skipHistory || (this.historyNextState && this.historyUndo.push(this.historyNextState), this.historyNextState = this.getCurrentState(), this.historyRedo = [], this.fire("history:change", {
      canUndo: this.canUndo(),
      canRedo: this.canRedo()
    }));
  }
  undo(e27) {
    return __async(this, null, function* () {
      if (!this.canUndo()) return;
      this.historyProcessing = true;
      let t2 = this.historyUndo.pop();
      t2 ? (this.historyRedo.push(this.getCurrentState()), this.historyNextState = t2, yield this.loadHistory(t2, "history:undo", e27)) : this.historyProcessing = false;
    });
  }
  redo(e27) {
    return __async(this, null, function* () {
      if (!this.canRedo()) return;
      this.historyProcessing = true;
      let t2 = this.historyRedo.pop();
      t2 ? (this.historyUndo.push(this.getCurrentState()), this.historyNextState = t2, yield this.loadHistory(t2, "history:redo", e27)) : this.historyProcessing = false;
    });
  }
  loadHistory(e27, t2, n2) {
    return __async(this, null, function* () {
      let r2 = JSON.parse(e27);
      yield this.loadFromJSON(r2), this.renderAll(), this.fire(t2), this.fire("history:change", {
        canUndo: this.canUndo(),
        canRedo: this.canRedo()
      }), this.historyProcessing = false, n2 && n2();
    });
  }
  clearHistory() {
    this.historyUndo = [], this.historyRedo = [], this.historyNextState = this.getCurrentState(), this.fire("history:clear"), this.fire("history:change", {
      canUndo: false,
      canRedo: false
    });
  }
  canUndo() {
    return this.historyUndo.length > 0;
  }
  canRedo() {
    return this.historyRedo.length > 0;
  }
};
var P2 = (e27, t2, n2, r2 = "auto") => `url('data:image/svg+xml,${encodeURIComponent(e27.trim()).replace(/'/g, "%27").replace(/"/g, "%22")}') ${t2} ${n2}, ${r2}`;
var it2 = '\n<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17" fill="none">\n  <circle cx="8.5" cy="8.5" r="2" stroke="#FFFFFF" stroke-width="2"/>\n  <line x1="8.5" y1="1" x2="8.5" y2="5" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>\n  <line x1="8.5" y1="12" x2="8.5" y2="16" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>\n  <line x1="1" y1="8.5" x2="5" y2="8.5" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>\n  <line x1="12" y1="8.5" x2="16" y2="8.5" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>\n  <line x1="8.5" y1="1.5" x2="8.5" y2="5.5" stroke="#000000" stroke-width="1.2" stroke-linecap="round"/>\n  <line x1="8.5" y1="11.5" x2="8.5" y2="15.5" stroke="#000000" stroke-width="1.2" stroke-linecap="round"/>\n  <line x1="1.5" y1="8.5" x2="5.5" y2="8.5" stroke="#000000" stroke-width="1.2" stroke-linecap="round"/>\n  <line x1="11.5" y1="8.5" x2="15.5" y2="8.5" stroke="#000000" stroke-width="1.2" stroke-linecap="round"/>\n  <circle cx="8.5" cy="8.5" r="1.3" fill="#000000"/>\n</svg>\n';
var at2 = '\n<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13" fill="none">\n  <circle cx="6.5" cy="6.5" r="4.5" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.2"/>\n</svg>\n';
function ot2(e27 = 16) {
  let t2 = Math.max(12, Math.min(Math.round(e27), 64)), n2 = t2 / 2;
  return P2(`
<svg xmlns="http://www.w3.org/2000/svg" width="${t2}" height="${t2}" viewBox="0 0 ${t2} ${t2}" fill="none">
  <circle cx="${n2}" cy="${n2}" r="${Math.max(2, n2 - 1.2)}" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.2"/>
</svg>
  `, n2, n2, "default");
}
var st2 = '\n<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17" fill="none">\n  <path d="M2 2L7.5 15L9.8 9.8L15 7.5L2 2Z" stroke="#FFFFFF" stroke-width="2.6" stroke-linejoin="round"/>\n  <path d="M2 2L7.5 15L9.8 9.8L15 7.5L2 2Z" fill="#000000" stroke="#000000" stroke-width="1" stroke-linejoin="round"/>\n</svg>\n';
var ct2 = '\n<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 32 32">\n  <path fill="#000000" d="M16.146 30c-4.84 0-9.67-5.75-11.21-9.85-.79-2.11-.68-3.71.31-4.49.64-.51 1.38-.68 2.13-.5.74.17 1.43.68 2.02 1.29l-1.68-9.38a3.12 3.12 0 0 1 2.53-3.63c.83-.15 1.66.04 2.35.53.23.16.44.36.61.57v-.09c-.05-.76.22-1.51.74-2.07a2.76 2.76 0 0 1 2.02-.87c1.48 0 2.7 1.16 2.77 2.64l.02.42c.45-.35.99-.52 1.56-.47 1.22.08 2.15 1.1 2.13 2.32l-.03 1.71h.02c.53-.36 1.19-.48 1.81-.33a2.3 2.3 0 0 1 1.75 2.38l-.42 6.11c.58 5.23 0 8.68-1.84 10.84-1.5 1.77-3.81 2.68-7.26 2.86h-.32l-.01.01Zm-9.33-13.4c-.22 0-.42.08-.64.25-.31.25-.46 1.12.17 2.78 1.41 3.76 6.02 9.09 10.05 8.87 3.01-.16 4.98-.9 6.2-2.34 1.56-1.84 2.03-4.94 1.49-9.77v-.14l.43-6.18a.79.79 0 0 0-.6-.82.745.745 0 0 0-.63.11.78.78 0 0 0-.35.53l-.6 3.66c-.06.39-.41.66-.81.62a.752.752 0 0 1-.68-.76l.12-7.03c0-.42-.32-.77-.73-.8a.766.766 0 0 0-.58.2.78.78 0 0 0-.26.56l-.23 6.18a.75.75 0 0 1-.75.72c-.4 0-.73-.31-.75-.71l-.4-8.32c-.03-.68-.59-1.21-1.27-1.21-.35 0-.68.14-.93.4-.24.26-.36.59-.34.95l.65 10.55a.745.745 0 0 1-1.48.17l-1.47-8.82a1.6 1.6 0 0 0-.67-1.06c-.36-.25-.79-.35-1.22-.27-.43.08-.8.31-1.05.67-.25.36-.34.79-.27 1.22l2.3 12.83c.07.37-.15.73-.51.85a.75.75 0 0 1-.91-.39c-.58-1.2-1.92-3.21-3.04-3.47a.908.908 0 0 0-.23-.03h-.01Z"/>\n  <path fill="#ffffff" d="M6.816 16.6c-.22 0-.42.08-.64.25-.31.25-.46 1.12.17 2.78 1.41 3.76 6.02 9.09 10.05 8.87 3.01-.16 4.98-.9 6.2-2.34 1.56-1.84 2.03-4.94 1.49-9.77v-.14l.43-6.18a.79.79 0 0 0-.6-.82.745.745 0 0 0-.63.11.78.78 0 0 0-.35.53l-.6 3.66c-.06.39-.41.66-.81.62a.752.752 0 0 1-.68-.76l.12-7.03c0-.42-.32-.77-.73-.8a.766.766 0 0 0-.58.2.78.78 0 0 0-.26.56l-.23 6.18a.75.75 0 0 1-.75.72c-.4 0-.73-.31-.75-.71l-.4-8.32c-.03-.68-.59-1.21-1.27-1.21-.35 0-.68.14-.93.4-.24.26-.36.59-.34.95l.65 10.55a.745.745 0 0 1-1.48.17l-1.47-8.82a1.6 1.6 0 0 0-.67-1.06c-.36-.25-.79-.35-1.22-.27-.43.08-.8.31-1.05.67-.25.36-.34.79-.27 1.22l2.3 12.83c.07.37-.15.73-.51.85a.75.75 0 0 1-.91-.39c-.58-1.2-1.92-3.21-3.04-3.47a.908.908 0 0 0-.23-.03h-.01Z"/>\n</svg>\n';
var lt2 = '\n<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 32 32">\n  <path fill="#000000" d="M16.36 30c-4.05 0-7.45-3.65-8.94-7.14-1.16-2.72-1.09-5.05.19-6.24.64-.61 1.31-1.17 1.96-1.31-.19-1.11-.4-2.23-.56-3.14-.15-.83.03-1.66.51-2.34.48-.69 1.2-1.15 2.02-1.29.83-.15 1.66.04 2.35.52.14.1.27.2.38.32l.15-.18a2.8 2.8 0 0 1 2.02-.87c1.23 0 2.27.8 2.63 1.91.42-.27.91-.4 1.41-.37 1.04.07 1.87.82 2.08 1.8.29-.03.58.03.84.1 1.38.34 1.74 1.45 1.88 2.25l.49 2.11s.01.06.01.09c.59 5.27 0 8.74-1.84 10.91-1.5 1.77-3.81 2.68-7.26 2.86h-.36l.04.01ZM9.75 16.84c-.17.09-.52.31-1.11.88-.76.71-.7 2.54.16 4.56 1.37 3.22 4.51 6.39 7.84 6.22 3.01-.16 4.98-.9 6.2-2.34 1.55-1.83 2.03-4.92 1.5-9.73l-.49-2.1c-.16-.89-.42-1.01-.77-1.1-.07-.02-.12-.03-.16-.04 0 .04-.02.08-.03.14l.18.86c.08.41-.18.8-.58.89-.4.08-.8-.18-.89-.58l-.21-1v-.03l-.24-1.13a.875.875 0 0 1-.02-.16c0-.42-.32-.77-.74-.8a.823.823 0 0 0-.58.2.78.78 0 0 0-.26.56l-.17 1.67c-.04.39-.36.7-.76.68-.39 0-.71-.31-.73-.7l-.17-2.73a1.268 1.268 0 0 0-2.19-.82c-.24.26-.36.59-.34.95l.42 3.69v.09c0 .38-.28.7-.67.74a.746.746 0 0 1-.83-.66l-.42-3.73c-.07-.39-.3-.77-.66-1.02-.36-.25-.79-.35-1.22-.27-.43.08-.8.31-1.05.67-.25.36-.34.79-.27 1.22.13.7 1.27 6.89 1.27 7.87 0 .36-.26.67-.62.74a.758.758 0 0 1-.84-.48c-.25-.67-.33-1.43-.4-2.1-.04-.35-.09-.84-.16-1.1l.01-.01Z"/>\n  <path fill="#ffffff" d="M9.75 16.84c-.17.09-.52.31-1.11.88-.76.71-.7 2.54.16 4.56 1.37 3.22 4.51 6.39 7.84 6.22 3.01-.16 4.98-.9 6.2-2.34 1.55-1.83 2.03-4.92 1.5-9.73l-.49-2.1c-.16-.89-.42-1.01-.77-1.1-.07-.02-.12-.03-.16-.04 0 .04-.02.08-.03.14l.18.86c.08.41-.18.8-.58.89-.4.08-.8-.18-.89-.58l-.21-1v-.03l-.24-1.13a.875.875 0 0 1-.02-.16c0-.42-.32-.77-.74-.8a.823.823 0 0 0-.58.2.78.78 0 0 0-.26.56l-.17 1.67c-.04.39-.36.7-.76.68-.39 0-.71-.31-.73-.7l-.17-2.73a1.268 1.268 0 0 0-2.19-.82c-.24.26-.36.59-.34.95l.42 3.69v.09c0 .38-.28.7-.67.74a.746.746 0 0 1-.83-.66l-.42-3.73c-.07-.39-.3-.77-.66-1.02-.36-.25-.79-.35-1.22-.27-.43.08-.8.31-1.05.67-.25.36-.34.79-.27 1.22.13.7 1.27 6.89 1.27 7.87 0 .36-.26.67-.62.74a.758.758 0 0 1-.84-.48c-.25-.67-.33-1.43-.4-2.1-.04-.35-.09-.84-.16-1.1l.01-.01Z"/>\n</svg>\n';
var ut2 = '\n<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17" fill="none">\n  <path d="M5 2h7M8.5 2v13M5 15h7" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round"/>\n  <path d="M5 2h7M8.5 2v13M5 15h7" stroke="#000000" stroke-width="1.4" stroke-linecap="round"/>\n</svg>\n';
var dt2 = '\n<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17" fill="none">\n  <line x1="8.5" y1="1" x2="8.5" y2="16" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>\n  <line x1="1" y1="8.5" x2="16" y2="8.5" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>\n  <line x1="8.5" y1="1.5" x2="8.5" y2="15.5" stroke="#000000" stroke-width="1.3" stroke-linecap="round"/>\n  <line x1="1.5" y1="8.5" x2="15.5" y2="8.5" stroke="#000000" stroke-width="1.3" stroke-linecap="round"/>\n</svg>\n';
var F2 = {
  select: P2(st2, 2, 2, "default"),
  default: P2(st2, 2, 2, "default"),
  pencil: P2(it2, 8, 8, "crosshair"),
  freedraw: P2(it2, 8, 8, "crosshair"),
  eraser: P2(at2, 6, 6, "default"),
  magicEraser: P2(at2, 6, 6, "default"),
  grab: P2(ct2, 10, 8, "grab"),
  grabbing: P2(lt2, 10, 8, "grabbing"),
  panzoom: P2(ct2, 10, 8, "grab"),
  text: P2(ut2, 8, 16, "text"),
  crosshair: P2(dt2, 8, 8, "crosshair"),
  shape: P2(dt2, 8, 8, "crosshair"),
  move: P2(ct2, 8, 8, "crosshair"),
  pointer: P2('\n<svg xmlns="http://www.w3.org/2000/svg"\n     width="20" height="20" viewBox="0 0 20 20" fill="none">\n  <path\n    d="M3 8V3H8\n       M12 3H17V8\n       M17 12V17H12\n       M8 17H3V12"\n    stroke="#FFFFFF"\n    stroke-width="4"\n    stroke-linecap="round"\n    stroke-linejoin="round"/>\n  <path\n    d="M3 8V3H8\n       M12 3H17V8\n       M17 12V17H12\n       M8 17H3V12"\n    stroke="#000000"\n    stroke-width="1.6"\n    stroke-linecap="round"\n    stroke-linejoin="round"/>\n  <path\n    d="M6 6L14 14"\n    stroke="#FFFFFF"\n    stroke-width="3"\n    stroke-linecap="round"/>\n  <path\n    d="M6 6L14 14"\n    stroke="#000000"\n    stroke-width="1.2"\n    stroke-linecap="round"/>\n</svg>\n', 8, 8, "crosshair")
};
var ft2 = {
  borderColor: "#2563eb",
  borderDashArray: null,
  borderScaleFactor: 1.5,
  padding: 8,
  cornerColor: "#ffffff",
  cornerStrokeColor: "#2563eb",
  cornerSize: 10,
  cornerStyle: "circle",
  transparentCorners: false,
  selectionColor: "rgba(37, 99, 235, 0.08)",
  selectionBorderColor: "rgba(37, 99, 235, 0.55)",
  selectionLineWidth: 1.5,
  selectionDashArray: [4, 4],
  enableDeleteControl: true,
  enableCloneControl: true
};
function pt2(e27, t2, n2, r2, i2) {
  let a2 = (i2.cornerSize || 10) / 2;
  e27.save(), e27.translate(t2, n2), e27.shadowColor = "rgba(0, 0, 0, 0.22)", e27.shadowBlur = 5, e27.shadowOffsetY = 1.5, e27.beginPath(), e27.arc(0, 0, a2, 0, Math.PI * 2, false), e27.fillStyle = i2.cornerColor || "#ffffff", e27.fill(), e27.shadowColor = "transparent", e27.lineWidth = 1.8, e27.strokeStyle = i2.cornerStrokeColor || "#2563eb", e27.stroke(), e27.restore();
}
function mt2(e27, t2, n2, r2, i2) {
  let a2 = ((i2.cornerSize || 10) + 4) / 2;
  e27.save(), e27.translate(t2, n2), e27.shadowColor = "rgba(0, 0, 0, 0.24)", e27.shadowBlur = 6, e27.shadowOffsetY = 1.5, e27.beginPath(), e27.arc(0, 0, a2, 0, Math.PI * 2, false), e27.fillStyle = "#ffffff", e27.fill(), e27.shadowColor = "transparent", e27.lineWidth = 1.8, e27.strokeStyle = i2.cornerStrokeColor || "#2563eb", e27.stroke();
  let o2 = Ga.degreesToRadians(i2.angle || 0);
  e27.rotate(o2), e27.beginPath(), e27.arc(0, 0, a2 * 0.52, -0.6 * Math.PI, 0.6 * Math.PI, false), e27.lineWidth = 1.5, e27.strokeStyle = "#2563eb", e27.stroke();
  let s2 = a2 * 0.52 * Math.cos(0.6 * Math.PI), c2 = a2 * 0.52 * Math.sin(0.6 * Math.PI);
  e27.beginPath(), e27.moveTo(s2 - 2.5, c2 - 2.5), e27.lineTo(s2, c2), e27.lineTo(s2 + 2.5, c2 - 1), e27.strokeStyle = "#2563eb", e27.lineWidth = 1.5, e27.stroke(), e27.restore();
}
function ht2(e27, t2, n2, r2, i2) {
  e27.save(), e27.translate(t2, n2), e27.shadowColor = "rgba(239, 68, 68, 0.35)", e27.shadowBlur = 6, e27.shadowOffsetY = 1.5, e27.beginPath(), e27.arc(0, 0, 10, 0, Math.PI * 2, false), e27.fillStyle = "#ef4444", e27.fill(), e27.shadowColor = "transparent", e27.lineWidth = 1.5, e27.strokeStyle = "#ffffff", e27.stroke(), e27.strokeStyle = "#ffffff", e27.fillStyle = "#ffffff", e27.lineCap = "round", e27.lineJoin = "round", e27.beginPath(), e27.moveTo(-4.5, -2.5), e27.lineTo(4.5, -2.5), e27.lineWidth = 1.3, e27.stroke(), e27.beginPath(), e27.moveTo(-1.8, -2.5), e27.lineTo(-1.8, -4), e27.lineTo(1.8, -4), e27.lineTo(1.8, -2.5), e27.lineWidth = 1.2, e27.stroke(), e27.beginPath(), e27.moveTo(-3.5, -1.5), e27.lineTo(-3, 4.2), e27.quadraticCurveTo(-2.8, 5, -2, 5), e27.lineTo(2, 5), e27.quadraticCurveTo(2.8, 5, 3, 4.2), e27.lineTo(3.5, -1.5), e27.lineWidth = 1.3, e27.stroke(), e27.beginPath(), e27.moveTo(-1.2, 0), e27.lineTo(-1, 3.2), e27.moveTo(1.2, 0), e27.lineTo(1, 3.2), e27.lineWidth = 1.1, e27.stroke(), e27.restore();
}
function gt2(e27, t2, n2, r2, i2) {
  e27.save(), e27.translate(t2, n2), e27.shadowColor = "rgba(37, 99, 235, 0.35)", e27.shadowBlur = 6, e27.shadowOffsetY = 1.5, e27.beginPath(), e27.arc(0, 0, 10, 0, Math.PI * 2, false), e27.fillStyle = "#2563eb", e27.fill(), e27.shadowColor = "transparent", e27.lineWidth = 1.5, e27.strokeStyle = "#ffffff", e27.stroke(), e27.strokeStyle = "#ffffff", e27.lineCap = "round", e27.lineJoin = "round", e27.lineWidth = 1.3, e27.beginPath(), e27.moveTo(-1, -4.5), e27.lineTo(-4, -4.5), e27.lineTo(-4, 2), e27.lineTo(-1.8, 2), e27.stroke(), e27.beginPath(), e27.rect(-1.8, -2, 5.8, 6.5), e27.stroke(), e27.restore();
}
function _t2(e27, t2) {
  let n2 = t2.target, r2 = n2.canvas;
  if (!r2) return false;
  if (r2.__controller && typeof r2.__controller.deleteObject == "function") return r2.__controller.deleteObject(n2), true;
  if (n2.type === "activeSelection" && typeof n2.getObjects == "function") {
    let e28 = [...n2.getObjects()];
    r2.discardActiveObject(), e28.forEach((e29) => r2.remove(e29));
  } else r2.remove(n2), r2.discardActiveObject();
  return r2.requestRenderAll(), r2.saveHistory?.(), true;
}
function vt2(e27, t2) {
  return __async(this, null, function* () {
    let n2 = t2.target, r2 = n2.canvas;
    if (!r2) return false;
    if (r2.__controller && typeof r2.__controller.duplicateObject == "function") return yield r2.__controller.duplicateObject(n2), true;
    try {
      let e28 = yield n2.clone();
      r2.discardActiveObject(), e28.type === "activeSelection" ? (e28.canvas = r2, e28.forEachObject((e29) => {
        e29.set({
          left: (e29.left || 0) + 24,
          top: (e29.top || 0) + 24,
          evented: true
        }), r2.add(e29);
      }), e28.setCoords(), r2.setActiveObject(e28)) : (e28.set({
        left: (n2.left || 0) + 24,
        top: (n2.top || 0) + 24,
        evented: true
      }), r2.add(e28), r2.setActiveObject(e28)), r2.requestRenderAll(), r2.saveHistory?.();
    } catch (e28) {
      console.error("Failed to clone object:", e28);
    }
    return true;
  });
}
function yt2(e27 = {}) {
  let t2 = __spreadValues(__spreadValues({}, ft2), e27), n2 = _i.prototype, r2 = _i.ownDefaults, a2 = (e28) => {
    e28 && (e28.borderColor = t2.borderColor, e28.borderDashArray = t2.borderDashArray, e28.borderScaleFactor = t2.borderScaleFactor, e28.padding = t2.padding, e28.cornerColor = t2.cornerColor, e28.cornerStrokeColor = t2.cornerStrokeColor, e28.cornerSize = t2.cornerSize, e28.cornerStyle = t2.cornerStyle, e28.transparentCorners = t2.transparentCorners);
  };
  a2(n2), a2(r2);
  let o2 = ["tl", "tr", "bl", "br", "ml", "mt", "mr", "mb"], s2 = n2.controls || {};
  o2.forEach((e28) => {
    s2[e28] && (s2[e28].render = pt2);
  }), s2.mtr && (s2.mtr.offsetY = -28, s2.mtr.withConnection = true, s2.mtr.render = mt2), t2.enableDeleteControl ? s2.deleteControl = new q({
    x: 0.5,
    y: -0.5,
    offsetY: -14,
    offsetX: 14,
    cursorStyle: "pointer",
    mouseUpHandler: _t2,
    render: ht2
  }) : delete s2.deleteControl, t2.enableCloneControl ? s2.cloneControl = new q({
    x: -0.5,
    y: 0.5,
    offsetY: 14,
    offsetX: -14,
    cursorStyle: "pointer",
    mouseUpHandler: vt2,
    render: gt2
  }) : delete s2.cloneControl;
}
function bt2(e27, t2 = {}) {
  let n2 = __spreadValues(__spreadValues({}, ft2), t2);
  e27.selectionColor = n2.selectionColor, e27.selectionBorderColor = n2.selectionBorderColor, e27.selectionLineWidth = n2.selectionLineWidth, e27.selectionDashArray = n2.selectionDashArray ? [...n2.selectionDashArray] : [];
}
var I2 = class extends jo {
  constructor(e27) {
    super(e27), this.isDrawing = false, this.currentShape = null, this.origX = 0, this.origY = 0, this.fill = "transparent";
  }
  _render() {
  }
  onMouseDown(e27) {
    this.isDrawing = true, this.origX = e27.x, this.origY = e27.y, this.currentShape = this.createShape({
      x: this.origX,
      y: this.origY
    }), this.currentShape && (this.currentShape.erasable = true, this.currentShape.skipHistory = true, this.canvas.add(this.currentShape));
  }
  onMouseMove(e27) {
    this.isDrawing && this.currentShape && (this.updateShape(this.currentShape, {
      x: this.origX,
      y: this.origY
    }, {
      x: e27.x,
      y: e27.y
    }), this.currentShape.setCoords(), this.canvas.renderAll());
  }
  onMouseUp() {
    if (!this.isDrawing) return false;
    if (this.isDrawing = false, this.currentShape) {
      let e27 = this.currentShape;
      if (this.finishShape) {
        let t2 = this.finishShape(this.currentShape, {
          x: this.origX,
          y: this.origY
        }, {
          x: this.currentShape.left || this.origX,
          y: this.currentShape.top || this.origY
        });
        t2 && (e27 = t2);
      }
      if (e27 !== this.currentShape) {
        let t2 = this.canvas, n2 = t2?.historyProcessing;
        t2 && (t2.historyProcessing = true);
        try {
          this.currentShape.skipHistory = true, this.canvas.remove(this.currentShape);
        } finally {
          t2 && (t2.historyProcessing = n2);
        }
        delete e27.skipHistory, e27.erasable = true, this.canvas.add(e27);
      } else {
        delete this.currentShape.skipHistory, delete e27.skipHistory, e27.erasable = true;
        let t2 = this.canvas;
        typeof t2.saveHistory == "function" ? t2.saveHistory() : this.canvas.fire("object:added", {
          target: e27
        });
      }
      delete this.currentShape.skipHistory, delete e27.skipHistory, e27.setCoords(), this.canvas.renderAll();
    }
    return this.currentShape = null, false;
  }
};
var xt2 = class extends I2 {
  constructor(e27, t2) {
    super(e27), this.pathData = t2.pathData, this.baseWidth = t2.baseWidth ?? 20, this.baseHeight = t2.baseHeight ?? 20, this.scalingMode = t2.scalingMode ?? "box";
  }
  createShape(e27) {
    return new Mo(this.pathData, {
      left: e27.x,
      top: e27.y,
      originX: "center",
      originY: "center",
      stroke: this.color || "#000000",
      strokeWidth: this.width || 3,
      fill: this.fill || "transparent",
      selectable: true,
      scaleX: 0.1,
      scaleY: 0.1,
      strokeUniform: true,
      objectCaching: false
    });
  }
  updateShape(e27, t2, n2) {
    if (this.scalingMode === "radial") {
      let r2 = Math.max(4, Math.hypot(n2.x - t2.x, n2.y - t2.y)) / Math.max(this.baseWidth, this.baseHeight);
      e27.set({
        left: t2.x,
        top: t2.y,
        scaleX: r2,
        scaleY: r2
      });
    } else {
      let r2 = Math.max(2, Math.abs(n2.x - t2.x)), i2 = Math.max(2, Math.abs(n2.y - t2.y)), a2 = Math.min(t2.x, n2.x) + r2 / 2, o2 = Math.min(t2.y, n2.y) + i2 / 2;
      e27.set({
        left: a2,
        top: o2,
        scaleX: r2 / this.baseWidth,
        scaleY: i2 / this.baseHeight
      });
    }
  }
};
var St2 = class extends I2 {
  createShape(e27) {
    return new $i({
      left: e27.x,
      top: e27.y,
      originX: "left",
      originY: "top",
      stroke: this.color || "#000000",
      strokeWidth: this.width || 3,
      fill: this.fill || "transparent",
      selectable: true,
      width: 1,
      height: 1,
      objectCaching: false
    });
  }
  updateShape(e27, t2, n2) {
    let r2 = e27, i2 = Math.abs(t2.x - n2.x), a2 = Math.abs(t2.y - n2.y);
    t2.x > n2.x && r2.set({
      left: n2.x
    }), t2.y > n2.y && r2.set({
      top: n2.y
    }), r2.set({
      width: Math.max(2, i2),
      height: Math.max(2, a2)
    });
  }
};
var Ct2 = class extends I2 {
  createShape(e27) {
    return new Uo({
      left: e27.x,
      top: e27.y,
      originX: "center",
      originY: "center",
      stroke: this.color || "#000000",
      strokeWidth: this.width || 3,
      rx: 1,
      ry: 1,
      fill: this.fill || "transparent",
      selectable: true,
      hasControls: true,
      hasBorders: true,
      objectCaching: false
    });
  }
  updateShape(e27, t2, n2) {
    let r2 = e27, i2 = Math.abs(t2.x - n2.x) / 2, a2 = Math.abs(t2.y - n2.y) / 2;
    r2.set({
      rx: Math.max(1, i2),
      ry: Math.max(1, a2)
    }), t2.x > n2.x ? r2.set({
      originX: "right"
    }) : r2.set({
      originX: "left"
    }), t2.y > n2.y ? r2.set({
      originY: "bottom"
    }) : r2.set({
      originY: "top"
    });
  }
};
var wt2 = class extends I2 {
  createShape(e27) {
    return new Bo([e27.x, e27.y, e27.x, e27.y], {
      hasControls: true,
      hasBorders: true,
      selectable: true,
      stroke: this.color || "#000000",
      strokeWidth: this.width || 3,
      originX: "center",
      originY: "center",
      objectCaching: false
    });
  }
  updateShape(e27, t2, n2) {
    e27.set({
      x2: n2.x,
      y2: n2.y
    });
  }
};
var Tt2 = class extends I2 {
  constructor(...e27) {
    super(...e27), this.arrowHead = null, this.deltaX = 0, this.deltaY = 0;
  }
  createShape(e27) {
    let t2 = new Bo([e27.x, e27.y, e27.x, e27.y], {
      hasBorders: false,
      selectable: true,
      stroke: this.color || "#000000",
      strokeWidth: this.width || 3,
      originX: "center",
      originY: "center"
    }), n2 = (t2.x1 + t2.x2) / 2, r2 = (t2.y1 + t2.y2) / 2;
    this.deltaX = (t2.left || 0) - n2, this.deltaY = (t2.top || 0) - r2;
    let i2 = Math.max(10, (this.width || 3) * 3);
    return this.arrowHead = new Vo({
      left: (t2.x1 || e27.x) + this.deltaX,
      top: (t2.y1 || e27.y) + this.deltaY,
      originX: "center",
      originY: "center",
      hasBorders: false,
      selectable: true,
      angle: -45,
      width: i2,
      height: i2,
      fill: this.color || "#000000",
      stroke: this.color || "#000000",
      strokeWidth: 1
    }), t2.skipHistory = true, this.arrowHead.skipHistory = true, this.canvas.add(this.arrowHead), t2;
  }
  updateShape(e27, t2, n2) {
    let r2 = e27;
    r2.set({
      x2: n2.x,
      y2: n2.y
    }), this.arrowHead && this.arrowHead.set({
      left: n2.x + this.deltaX,
      top: n2.y + this.deltaY,
      angle: this.calculateArrowAngle(r2.x1, r2.y1, r2.x2, r2.y2)
    });
  }
  finishShape(e27) {
    let t2 = e27;
    if (this.arrowHead) {
      let e28 = new ca([t2, this.arrowHead], {
        hasBorders: true,
        selectable: true
      });
      t2.skipHistory = true, this.arrowHead.skipHistory = true;
      let n2 = this.canvas, r2 = n2?.historyProcessing;
      n2 && (n2.historyProcessing = true);
      try {
        this.canvas.remove(t2), this.canvas.remove(this.arrowHead);
      } finally {
        n2 && (n2.historyProcessing = r2);
      }
      return this.arrowHead = null, e28;
    }
  }
  calculateArrowAngle(e27, t2, n2, r2) {
    return Math.atan2(r2 - t2, n2 - e27) * (180 / Math.PI) + 90;
  }
};
var Et2 = class extends I2 {
  createShape(e27) {
    return new Vo({
      left: e27.x,
      top: e27.y,
      originX: "center",
      originY: "center",
      stroke: this.color || "#000000",
      strokeWidth: this.width || 3,
      fill: this.fill || "transparent",
      selectable: true,
      width: 1,
      height: 1,
      objectCaching: false
    });
  }
  updateShape(e27, t2, n2) {
    let r2 = e27, i2 = Math.abs(t2.x - n2.x), a2 = Math.abs(t2.y - n2.y);
    r2.set({
      width: Math.max(2, i2 * 2),
      height: Math.max(2, a2 * 2)
    }), n2.x < t2.x && r2.set({
      left: n2.x
    }), n2.y < t2.y && r2.set({
      top: n2.y
    });
  }
};
var Dt2 = "M 0 -10 L 10 0 L 0 10 L -10 0 Z";
var Ot2 = class extends I2 {
  constructor(e27) {
    super(e27);
  }
  createShape(e27) {
    let t2 = new Ko([{
      x: 0,
      y: -1
    }, {
      x: 1,
      y: 0
    }, {
      x: 0,
      y: 1
    }, {
      x: -1,
      y: 0
    }], {
      left: e27.x,
      top: e27.y,
      originX: "center",
      originY: "center",
      stroke: this.color || "#000000",
      strokeWidth: this.width || 3,
      fill: this.fill || "transparent",
      selectable: true,
      objectCaching: false
    });
    return t2.erasable = true, t2;
  }
  updateShape(e27, t2, n2) {
    let r2 = e27, i2 = Math.max(2, Math.abs(n2.x - t2.x)), a2 = Math.max(2, Math.abs(n2.y - t2.y)), o2 = Math.min(t2.x, n2.x) + i2 / 2, s2 = Math.min(t2.y, n2.y) + a2 / 2, c2 = i2 / 2, l2 = a2 / 2;
    r2.set({
      points: [{
        x: 0,
        y: -l2
      }, {
        x: c2,
        y: 0
      }, {
        x: 0,
        y: l2
      }, {
        x: -c2,
        y: 0
      }],
      left: o2,
      top: s2,
      scaleX: 1,
      scaleY: 1,
      width: i2,
      height: a2
    });
  }
};
var kt2 = "M 0 -20 L 5.88 -6.18 L 19.02 -6.18 L 8.41 2.36 L 12.36 16.18 L 0 8 L -12.36 16.18 L -8.41 2.36 L -19.02 -6.18 L -5.88 -6.18 Z";
function At2(e27, t2) {
  let n2 = [], r2 = Math.PI / 5, i2 = -Math.PI / 2;
  for (let a2 = 0; a2 < 10; a2++) {
    let o2 = a2 % 2 == 0 ? e27 : t2;
    n2.push({
      x: o2 * Math.cos(i2),
      y: o2 * Math.sin(i2)
    }), i2 += r2;
  }
  return n2;
}
var jt2 = class extends I2 {
  constructor(e27) {
    super(e27);
  }
  createShape(e27) {
    let t2 = new Ko(At2(2, 1), {
      left: e27.x,
      top: e27.y,
      originX: "center",
      originY: "center",
      stroke: this.color || "#000000",
      strokeWidth: this.width || 3,
      fill: this.fill || "transparent",
      selectable: true,
      objectCaching: false
    });
    return t2.erasable = true, t2;
  }
  updateShape(e27, t2, n2) {
    let r2 = e27, i2 = Math.max(4, Math.hypot(n2.x - t2.x, n2.y - t2.y)), a2 = At2(i2, i2 * 0.45);
    r2.set({
      points: a2,
      left: t2.x,
      top: t2.y,
      scaleX: 1,
      scaleY: 1,
      width: i2 * 2,
      height: i2 * 2
    });
  }
};
var {
  PI: Mt2
} = Math;
var Nt2 = Mt2 + 1e-4;
var Pt2 = 0.5;
var Ft2 = [1, 1];
function It2(e27, t2, n2, r2 = (e28) => e28) {
  return e27 * r2(0.5 - t2 * (0.5 - n2));
}
var {
  min: Lt2
} = Math;
function Rt2(e27, t2, n2) {
  let r2 = Lt2(1, t2 / n2);
  return Lt2(1, e27 + (Lt2(1, 1 - r2) - e27) * (r2 * 0.275));
}
function zt2(e27) {
  return [-e27[0], -e27[1]];
}
function L2(e27, t2) {
  return [e27[0] + t2[0], e27[1] + t2[1]];
}
function Bt2(e27, t2, n2) {
  return e27[0] = t2[0] + n2[0], e27[1] = t2[1] + n2[1], e27;
}
function R2(e27, t2) {
  return [e27[0] - t2[0], e27[1] - t2[1]];
}
function Vt2(e27, t2, n2) {
  return e27[0] = t2[0] - n2[0], e27[1] = t2[1] - n2[1], e27;
}
function z2(e27, t2) {
  return [e27[0] * t2, e27[1] * t2];
}
function Ht2(e27, t2, n2) {
  return e27[0] = t2[0] * n2, e27[1] = t2[1] * n2, e27;
}
function Ut2(e27, t2) {
  return [e27[0] / t2, e27[1] / t2];
}
function Wt2(e27) {
  return [e27[1], -e27[0]];
}
function Gt2(e27, t2) {
  let n2 = t2[0];
  return e27[0] = t2[1], e27[1] = -n2, e27;
}
function Kt2(e27, t2) {
  return e27[0] * t2[0] + e27[1] * t2[1];
}
function qt2(e27, t2) {
  return e27[0] === t2[0] && e27[1] === t2[1];
}
function Jt2(e27) {
  return Math.hypot(e27[0], e27[1]);
}
function Yt2(e27, t2) {
  let n2 = e27[0] - t2[0], r2 = e27[1] - t2[1];
  return n2 * n2 + r2 * r2;
}
function Xt2(e27) {
  return Ut2(e27, Jt2(e27));
}
function Zt2(e27, t2) {
  return Math.hypot(e27[1] - t2[1], e27[0] - t2[0]);
}
function Qt2(e27, t2, n2) {
  let r2 = Math.sin(n2), i2 = Math.cos(n2), a2 = e27[0] - t2[0], o2 = e27[1] - t2[1], s2 = a2 * i2 - o2 * r2, c2 = a2 * r2 + o2 * i2;
  return [s2 + t2[0], c2 + t2[1]];
}
function $t2(e27, t2, n2, r2) {
  let i2 = Math.sin(r2), a2 = Math.cos(r2), o2 = t2[0] - n2[0], s2 = t2[1] - n2[1], c2 = o2 * a2 - s2 * i2, l2 = o2 * i2 + s2 * a2;
  return e27[0] = c2 + n2[0], e27[1] = l2 + n2[1], e27;
}
function en2(e27, t2, n2) {
  return L2(e27, z2(R2(t2, e27), n2));
}
function tn2(e27, t2, n2, r2) {
  let i2 = n2[0] - t2[0], a2 = n2[1] - t2[1];
  return e27[0] = t2[0] + i2 * r2, e27[1] = t2[1] + a2 * r2, e27;
}
function nn2(e27, t2, n2) {
  return L2(e27, z2(t2, n2));
}
var B2 = [0, 0];
var V2 = [0, 0];
var H2 = [0, 0];
function rn2(e27, t2) {
  let n2 = nn2(e27, Xt2(Wt2(R2(e27, L2(e27, [1, 1])))), -t2), r2 = [], i2 = 1 / 13;
  for (let t3 = i2; t3 <= 1; t3 += i2) r2.push(Qt2(n2, e27, Nt2 * 2 * t3));
  return r2;
}
function an2(e27, t2, n2) {
  let r2 = [], i2 = 1 / n2;
  for (let n3 = i2; n3 <= 1; n3 += i2) r2.push(Qt2(t2, e27, Nt2 * n3));
  return r2;
}
function on2(e27, t2, n2) {
  let r2 = R2(t2, n2), i2 = z2(r2, 0.5), a2 = z2(r2, 0.51);
  return [R2(e27, i2), R2(e27, a2), L2(e27, a2), L2(e27, i2)];
}
function sn2(e27, t2, n2, r2) {
  let i2 = [], a2 = nn2(e27, t2, n2), o2 = 1 / r2;
  for (let t3 = o2; t3 < 1; t3 += o2) i2.push(Qt2(a2, e27, Nt2 * 3 * t3));
  return i2;
}
function cn2(e27, t2, n2) {
  return [L2(e27, z2(t2, n2)), L2(e27, z2(t2, n2 * 0.99)), R2(e27, z2(t2, n2 * 0.99)), R2(e27, z2(t2, n2))];
}
function ln2(e27, t2, n2) {
  return e27 === false || e27 === void 0 ? 0 : e27 === true ? Math.max(t2, n2) : e27;
}
function un2(e27, t2, n2) {
  return e27.slice(0, 10).reduce((e28, r2) => {
    let i2 = r2.pressure;
    return t2 && (i2 = Rt2(e28, r2.distance, n2)), (e28 + i2) / 2;
  }, e27[0].pressure);
}
function dn2(e27, t2 = {}) {
  let {
    size: n2 = 16,
    smoothing: r2 = 0.5,
    thinning: i2 = 0.5,
    simulatePressure: a2 = true,
    easing: o2 = (e28) => e28,
    start: s2 = {},
    end: c2 = {},
    last: l2 = false
  } = t2, {
    cap: u2 = true,
    easing: d2 = (e28) => e28 * (2 - e28)
  } = s2, {
    cap: f2 = true,
    easing: p2 = (e28) => --e28 * e28 * e28 + 1
  } = c2;
  if (e27.length === 0 || n2 <= 0) return [];
  let m = e27[e27.length - 1].runningLength, h2 = ln2(s2.taper, n2, m), g2 = ln2(c2.taper, n2, m), ee2 = (n2 * r2) ** 2, _2 = [], v2 = [], y3 = un2(e27, a2, n2), b3 = It2(n2, i2, e27[e27.length - 1].pressure, o2), te3, ne3 = e27[0].vector, x3 = e27[0].point, re3 = x3, S3 = x3, C3 = re3, ie3 = false;
  for (let t3 = 0; t3 < e27.length; t3++) {
    let {
      pressure: r3
    } = e27[t3], {
      point: s3,
      vector: c3,
      distance: l3,
      runningLength: u3
    } = e27[t3], f3 = t3 === e27.length - 1;
    if (!f3 && m - u3 < 3) continue;
    i2 ? (a2 && (r3 = Rt2(y3, l3, n2)), b3 = It2(n2, i2, r3, o2)) : b3 = n2 / 2, te3 === void 0 && (te3 = b3);
    let ae4 = u3 < h2 ? d2(u3 / h2) : 1, oe4 = m - u3 < g2 ? p2((m - u3) / g2) : 1;
    b3 = Math.max(0.01, b3 * Math.min(ae4, oe4));
    let se4 = (f3 ? e27[t3] : e27[t3 + 1]).vector, w4 = f3 ? 1 : Kt2(c3, se4), ce3 = Kt2(c3, ne3) < 0 && !ie3, le3 = w4 !== null && w4 < 0;
    if (ce3 || le3) {
      Gt2(B2, ne3), Ht2(B2, B2, b3);
      for (let e28 = 0; e28 <= 1; e28 += 0.07692307692307693) Vt2(V2, s3, B2), $t2(V2, V2, s3, Nt2 * e28), S3 = [V2[0], V2[1]], _2.push(S3), Bt2(H2, s3, B2), $t2(H2, H2, s3, Nt2 * -e28), C3 = [H2[0], H2[1]], v2.push(C3);
      x3 = S3, re3 = C3, le3 && (ie3 = true);
    } else ie3 = false, f3 ? (Gt2(B2, c3), Ht2(B2, B2, b3), _2.push(R2(s3, B2)), v2.push(L2(s3, B2))) : (tn2(B2, se4, c3, w4), Gt2(B2, B2), Ht2(B2, B2, b3), Vt2(V2, s3, B2), S3 = [V2[0], V2[1]], (t3 <= 1 || Yt2(x3, S3) > ee2) && (_2.push(S3), x3 = S3), Bt2(H2, s3, B2), C3 = [H2[0], H2[1]], (t3 <= 1 || Yt2(re3, C3) > ee2) && (v2.push(C3), re3 = C3), y3 = r3, ne3 = c3);
  }
  let ae3 = [e27[0].point[0], e27[0].point[1]], oe3 = e27.length > 1 ? [e27[e27.length - 1].point[0], e27[e27.length - 1].point[1]] : L2(e27[0].point, [1, 1]), se3 = [], w3 = [];
  if (e27.length === 1) {
    if (!(h2 || g2) || l2) return rn2(ae3, te3 || b3);
  } else {
    h2 || g2 && e27.length === 1 || (u2 ? se3.push(...an2(ae3, v2[0], 13)) : se3.push(...on2(ae3, _2[0], v2[0])));
    let t3 = Wt2(zt2(e27[e27.length - 1].vector));
    g2 || h2 && e27.length === 1 ? w3.push(oe3) : f2 ? w3.push(...sn2(oe3, t3, b3, 29)) : w3.push(...cn2(oe3, t3, b3));
  }
  return _2.concat(w3, v2.reverse(), se3);
}
var fn2 = [0, 0];
function pn2(e27) {
  return e27 != null && e27 >= 0;
}
function mn2(e27, t2 = {}) {
  let {
    streamline: n2 = 0.5,
    size: r2 = 16,
    last: i2 = false
  } = t2;
  if (e27.length === 0) return [];
  let a2 = 0.15 + (1 - n2) * 0.85, o2 = Array.isArray(e27[0]) ? e27 : e27.map(({
    x: e28,
    y: t3,
    pressure: n3 = Pt2
  }) => [e28, t3, n3]);
  if (o2.length === 2) {
    let e28 = o2[1];
    o2 = o2.slice(0, -1);
    for (let t3 = 1; t3 < 5; t3++) o2.push(en2(o2[0], e28, t3 / 4));
  }
  o2.length === 1 && (o2 = [...o2, [...L2(o2[0], Ft2), ...o2[0].slice(2)]]);
  let s2 = [{
    point: [o2[0][0], o2[0][1]],
    pressure: pn2(o2[0][2]) ? o2[0][2] : 0.25,
    vector: [...Ft2],
    distance: 0,
    runningLength: 0
  }], c2 = false, l2 = 0, u2 = s2[0], d2 = o2.length - 1;
  for (let e28 = 1; e28 < o2.length; e28++) {
    let t3 = i2 && e28 === d2 ? [o2[e28][0], o2[e28][1]] : en2(u2.point, o2[e28], a2);
    if (qt2(u2.point, t3)) continue;
    let n3 = Zt2(t3, u2.point);
    if (l2 += n3, e28 < d2 && !c2) {
      if (l2 < r2) continue;
      c2 = true;
    }
    Vt2(fn2, u2.point, t3), u2 = {
      point: t3,
      pressure: pn2(o2[e28][2]) ? o2[e28][2] : Pt2,
      vector: Xt2(fn2),
      distance: n3,
      runningLength: l2
    }, s2.push(u2);
  }
  return s2[0].vector = s2[1]?.vector || [0, 0], s2;
}
function hn2(e27, t2 = {}) {
  return dn2(mn2(e27, t2), t2);
}
var gn2 = class extends jo {
  constructor(e27) {
    super(e27), this.points = [];
  }
  onMouseDown(e27) {
    this.points = [{
      x: e27.x,
      y: e27.y
    }], this.renderStrokePreview();
  }
  onMouseMove(e27) {
    this.points.push({
      x: e27.x,
      y: e27.y
    }), this.renderStrokePreview();
  }
  onMouseUp() {
    if (this.points.length < 2) {
      this.points = [];
      let e28 = this.canvas.contextTop;
      return this.canvas.clearContext(e28), false;
    }
    let e27 = this.getSvgPathData(this.points, this.width || 3), t2 = this.canvas.contextTop;
    if (this.canvas.clearContext(t2), e27) {
      let t3 = new Mo(e27, {
        fill: this.color || "#000000",
        stroke: void 0,
        strokeWidth: 0,
        selectable: true
      });
      t3.erasable = true, this.canvas.add(t3), this.canvas.renderAll();
    }
    return this.points = [], false;
  }
  _render() {
  }
  renderStrokePreview() {
    let e27 = this.canvas.contextTop;
    if (this.canvas.clearContext(e27), this.points.length === 0) return;
    let t2 = this.canvas.getZoom(), n2 = this.canvas.viewportTransform || [1, 0, 0, 1, 0, 0], r2 = this.points.map((e28) => ({
      x: e28.x * t2 + n2[4],
      y: e28.y * t2 + n2[5]
    })), i2 = this.getSvgPathData(r2, (this.width || 3) * t2);
    if (!i2) return;
    e27.save(), e27.fillStyle = this.color || "#000000";
    let a2 = new Path2D(i2);
    e27.fill(a2), e27.restore();
  }
  getSvgPathData(e27, t2) {
    if (!e27.length) return "";
    let n2 = hn2(e27, {
      size: Math.max(1, t2),
      thinning: 0.5,
      smoothing: 0.5,
      streamline: 0.5
    });
    if (!n2 || n2.length === 0) return "";
    let r2 = n2.reduce((e28, [t3, n3], r3, i2) => {
      let [a2, o2] = i2[(r3 + 1) % i2.length];
      return e28.push(`${t3}`, `${n3}`, `${(t3 + a2) / 2}`, `${(n3 + o2) / 2}`), e28;
    }, ["M", `${n2[0][0]}`, `${n2[0][1]}`, "Q"]);
    return r2.push("Z"), r2.join(" ");
  }
};
var _n2 = class extends jo {
  constructor(e27, t2) {
    super(e27), this.fontFamily = "sans-serif", this.isPointAllowed = t2;
  }
  _render() {
  }
  setFontFamily(e27) {
    this.fontFamily = e27;
  }
  onMouseDown(e27) {
    let t2 = this.canvas.getActiveObject();
    if (t2 instanceof ds && t2.isEditing) {
      if (t2.hiddenTextarea) try {
        t2.hiddenTextarea.focus();
      } catch {
      }
      return;
    }
    let n2 = this.canvas.getObjects().filter((e28) => e28 instanceof ds);
    for (let t3 = n2.length - 1; t3 >= 0; t3--) {
      let r3 = n2[t3], i3 = false;
      if (typeof r3.containsPoint == "function" && (i3 = r3.containsPoint(e27)), !i3 && typeof r3.getBoundingRect == "function") {
        let t4 = r3.getBoundingRect();
        e27.x >= t4.left - 4 && e27.x <= t4.left + t4.width + 4 && e27.y >= t4.top - 4 && e27.y <= t4.top + t4.height + 4 && (i3 = true);
      }
      if (i3) {
        if (r3.selectable = true, r3.evented = true, this.canvas.setActiveObject(r3), r3.enterEditing(), r3.setCoords(), this.canvas.renderAll(), r3.hiddenTextarea) try {
          r3.hiddenTextarea.focus();
        } catch {
        }
        return;
      }
    }
    if (this.canvas.getObjects().forEach((e28) => {
      e28 instanceof ds && !e28.text?.trim() && !e28.isEditing && this.canvas.remove(e28);
    }), this.isPointAllowed && !this.isPointAllowed(e27)) return;
    let r2 = Math.max(16, (this.width || 3) * 6), i2 = r2 * 0.55, a2 = new ds("", {
      left: e27.x,
      top: e27.y - i2,
      fontFamily: this.fontFamily,
      fill: this.color || "#000000",
      fontSize: r2,
      selectable: true
    });
    a2.erasable = true, a2.skipHistory = true, a2.on("editing:exited", () => {
      setTimeout(() => {
        !a2.text || a2.text.trim() === "" ? (this.canvas.remove(a2), this.canvas.renderAll()) : (delete a2.skipHistory, this.canvas.fire("object:added", {
          target: a2
        }));
      }, 50);
    }), this.canvas.add(a2), this.canvas.setActiveObject(a2), a2.enterEditing(), a2.setCoords(), this.canvas.renderAll(), setTimeout(() => {
      if (a2.hiddenTextarea) try {
        a2.hiddenTextarea.focus();
      } catch {
      }
    }, 10);
  }
  onMouseMove(e27) {
  }
  onMouseUp() {
    return false;
  }
};
var vn2 = class extends jo {
  constructor(e27, t2 = 0.1, n2 = 5, r2 = false) {
    super(e27), this.isDragging = false, this.lastPosX = 0, this.lastPosY = 0, this.originalSelectableState = [], this.finite = false, this.isTwoFingerPinching = false, this.touchStartDistance = 0, this.touchStartZoom = 1, this.touchMidX = 0, this.touchMidY = 0, this.onCanvasTouchStart = (e28) => {
      if (e28.touches.length >= 2) {
        this.isTwoFingerPinching = true, this.isDragging = false, e28.preventDefault();
        let t3 = e28.touches[0], n3 = e28.touches[1];
        this.touchMidX = (t3.clientX + n3.clientX) / 2, this.touchMidY = (t3.clientY + n3.clientY) / 2, this.touchStartDistance = Math.hypot(n3.clientX - t3.clientX, n3.clientY - t3.clientY), this.touchStartZoom = this.canvas.getZoom();
      }
    }, this.onCanvasTouchMove = (e28) => {
      if (this.isTwoFingerPinching && e28.touches.length >= 2) {
        e28.preventDefault();
        let t3 = e28.touches[0], n3 = e28.touches[1], r3 = (t3.clientX + n3.clientX) / 2, i2 = (t3.clientY + n3.clientY) / 2, a2 = Math.hypot(n3.clientX - t3.clientX, n3.clientY - t3.clientY), o2 = r3 - this.touchMidX, s2 = i2 - this.touchMidY;
        if (this.touchStartDistance > 0) {
          let e29 = a2 / this.touchStartDistance, t4 = this.touchStartZoom * e29, n4 = this.finite ? Math.max(1, this.minZoom) : this.minZoom;
          t4 = Math.min(this.maxZoom, Math.max(n4, t4));
          let o3 = this.canvas.upperCanvasEl.getBoundingClientRect(), s3 = new N(r3 - o3.left, i2 - o3.top);
          this.canvas.zoomToPoint(s3, t4), this.finite && this.clampViewportBounds();
        }
        let c2 = this.canvas.viewportTransform;
        c2 && (c2[4] += o2, c2[5] += s2, this.finite && this.clampViewportBounds(), this.canvas.requestRenderAll()), this.touchMidX = r3, this.touchMidY = i2, this.canvas.fire("zoom:change", {
          zoom: this.canvas.getZoom()
        });
      }
    }, this.onCanvasTouchEnd = (e28) => {
      e28.touches.length < 2 && this.isTwoFingerPinching && (this.isTwoFingerPinching = false, this.touchStartDistance = 0);
    }, this.onWindowMouseMove = (e28) => {
      this.isDragging && this.handleDragMove(e28.clientX, e28.clientY);
    }, this.onWindowTouchMove = (e28) => {
      this.isDragging && e28.touches.length === 1 && (e28.preventDefault(), this.handleDragMove(e28.touches[0].clientX, e28.touches[0].clientY));
    }, this.onWindowMouseUp = () => {
      this.isDragging && (this.isDragging = false, this.canvas.selection = false, this.canvas.defaultCursor = F2.grab, this.canvas.freeDrawingCursor = F2.grab, this.canvas.renderAll());
    }, this.onMouseWheel = (e28) => {
      let t3 = e28.e, n3 = -t3.deltaY;
      t3.deltaMode === 1 ? n3 *= 18 : t3.deltaMode === 2 && (n3 *= 40);
      let r3 = 1.003 ** n3, i2 = this.canvas.getZoom() * r3, a2 = this.finite ? Math.max(1, this.minZoom) : this.minZoom;
      i2 > this.maxZoom && (i2 = this.maxZoom), i2 < a2 && (i2 = a2);
      let o2 = new N(t3.offsetX, t3.offsetY);
      this.canvas.zoomToPoint(o2, i2), this.finite && this.clampViewportBounds(), this.canvas.fire("zoom:change", {
        zoom: i2
      }), t3.preventDefault(), t3.stopPropagation();
    }, this.minZoom = t2, this.maxZoom = n2, this.finite = r2, this.initPanZoom();
  }
  _render() {
  }
  initPanZoom() {
    this.originalSelectableState = [], this.canvas.getObjects().forEach((e27) => {
      this.originalSelectableState.push(e27.selectable), e27.set({
        selectable: false
      });
    }), this.canvas.defaultCursor = F2.grab, this.canvas.hoverCursor = F2.grab, this.canvas.freeDrawingCursor = F2.grab, this.canvas.renderAll(), this.attachListeners();
  }
  attachListeners() {
    this.canvas.on("mouse:wheel", this.onMouseWheel);
    let e27 = this.canvas.upperCanvasEl;
    e27 && (e27.addEventListener("touchstart", this.onCanvasTouchStart, {
      passive: false
    }), e27.addEventListener("touchmove", this.onCanvasTouchMove, {
      passive: false
    }), e27.addEventListener("touchend", this.onCanvasTouchEnd, {
      passive: false
    }), e27.addEventListener("touchcancel", this.onCanvasTouchEnd, {
      passive: false
    })), window.addEventListener("mousemove", this.onWindowMouseMove, {
      passive: false
    }), window.addEventListener("mouseup", this.onWindowMouseUp), window.addEventListener("touchmove", this.onWindowTouchMove, {
      passive: false
    }), window.addEventListener("touchend", this.onWindowMouseUp), window.addEventListener("touchcancel", this.onWindowMouseUp);
  }
  detachListeners() {
    this.canvas.getObjects().forEach((e28, t2) => {
      e28.set({
        selectable: this.originalSelectableState[t2] ?? true
      });
    }), this.canvas.off("mouse:wheel", this.onMouseWheel);
    let e27 = this.canvas.upperCanvasEl;
    e27 && (e27.removeEventListener("touchstart", this.onCanvasTouchStart), e27.removeEventListener("touchmove", this.onCanvasTouchMove), e27.removeEventListener("touchend", this.onCanvasTouchEnd), e27.removeEventListener("touchcancel", this.onCanvasTouchEnd)), window.removeEventListener("mousemove", this.onWindowMouseMove), window.removeEventListener("mouseup", this.onWindowMouseUp), window.removeEventListener("touchmove", this.onWindowTouchMove), window.removeEventListener("touchend", this.onWindowMouseUp), window.removeEventListener("touchcancel", this.onWindowMouseUp), this.canvas.defaultCursor = "default", this.canvas.hoverCursor = "move", this.canvas.renderAll();
  }
  getClientCoords(e27) {
    return e27.touches && e27.touches.length > 0 ? {
      x: e27.touches[0].clientX,
      y: e27.touches[0].clientY
    } : e27.changedTouches && e27.changedTouches.length > 0 ? {
      x: e27.changedTouches[0].clientX,
      y: e27.changedTouches[0].clientY
    } : typeof e27.clientX == "number" && typeof e27.clientY == "number" ? {
      x: e27.clientX,
      y: e27.clientY
    } : null;
  }
  clampViewportBounds() {
    if (!this.finite) return;
    let e27 = this.canvas.viewportTransform;
    if (!e27) return;
    let t2 = this.canvas.getZoom(), n2 = this.canvas.getWidth() || 800, r2 = this.canvas.getHeight() || 600, i2 = n2 - n2 * t2, a2 = r2 - r2 * t2;
    t2 >= 1 ? (e27[4] = Math.min(0, Math.max(i2, e27[4])), e27[5] = Math.min(0, Math.max(a2, e27[5]))) : (e27[4] = Math.max(0, Math.min(i2, e27[4])), e27[5] = Math.max(0, Math.min(a2, e27[5])));
  }
  handleDragMove(e27, t2) {
    if (!this.isDragging) return;
    let n2 = e27 - this.lastPosX, r2 = t2 - this.lastPosY, i2 = this.canvas.viewportTransform;
    i2 && (i2[4] += n2, i2[5] += r2, this.finite && this.clampViewportBounds(), this.canvas.requestRenderAll()), this.lastPosX = e27, this.lastPosY = t2;
  }
  onMouseDown(e27, t2) {
    let n2 = this.getClientCoords(t2?.e || t2);
    n2 && (this.isDragging = true, this.lastPosX = n2.x, this.lastPosY = n2.y, this.canvas.selection = false, this.canvas.defaultCursor = F2.grabbing, this.canvas.freeDrawingCursor = F2.grabbing, this.canvas.renderAll());
  }
  onMouseMove(e27, t2) {
    if (this.isDragging) {
      let e28 = this.getClientCoords(t2?.e || t2);
      e28 && this.handleDragMove(e28.x, e28.y);
    } else this.canvas.defaultCursor = F2.grab, this.canvas.freeDrawingCursor = F2.grab;
  }
  onMouseUp() {
    return this.isDragging && (this.isDragging = false, this.canvas.selection = false, this.canvas.defaultCursor = F2.grab, this.canvas.freeDrawingCursor = F2.grab, this.canvas.renderAll()), false;
  }
  resetZoom() {
    this.canvas.setViewportTransform([1, 0, 0, 1, 0, 0]), this.canvas.renderAll(), this.canvas.fire("zoom:change", {
      zoom: 1
    });
  }
  zoomTo(e27) {
    let t2 = this.finite ? Math.max(1, this.minZoom) : this.minZoom, n2 = Math.max(t2, Math.min(this.maxZoom, e27)), r2 = new N((this.canvas.getWidth() || 800) / 2, (this.canvas.getHeight() || 600) / 2);
    this.canvas.zoomToPoint(r2, n2), this.finite && this.clampViewportBounds(), this.canvas.fire("zoom:change", {
      zoom: n2
    });
  }
};
var yn2 = class extends jo {
  constructor(e27) {
    super(e27), this.isErasing = false, this.pendingDeletions = /* @__PURE__ */ new Map(), this.trail = [], this.animId = null, this.trailDuration = 240, this.maxTrailPoints = 35, this.trailStroke = "rgba(71, 85, 105, 0.85)", this.trailGlow = "rgba(148, 163, 184, 0.35)", this.grayOutOpacity = 0.22, this.tick = this.tick.bind(this);
  }
  _render() {
  }
  onMouseDown(e27) {
    this.isErasing = true, this.pendingDeletions.clear();
    let t2 = performance.now();
    this.trail = [{
      x: e27.x,
      y: e27.y,
      time: t2
    }], this.startAnimation(), this.checkHitAtPointer(e27);
  }
  onMouseMove(e27) {
    if (!this.isErasing) return;
    let t2 = performance.now();
    this.trail.push({
      x: e27.x,
      y: e27.y,
      time: t2
    }), this.trail.length > this.maxTrailPoints && this.trail.shift(), this.startAnimation(), this.checkHitAtPointer(e27);
  }
  onMouseUp() {
    if (!this.isErasing) return false;
    if (this.isErasing = false, this.pendingDeletions.size > 0) {
      let e27 = this.canvas, t2 = e27.historyProcessing;
      e27.historyProcessing = true, this.pendingDeletions.forEach(({
        object: e28,
        originalOpacity: t3
      }) => {
        e28.set("opacity", t3), this.canvas.remove(e28);
      }), this.pendingDeletions.clear(), e27.historyProcessing = t2, this.canvas.requestRenderAll(), e27.saveHistory?.();
    }
    return false;
  }
  startAnimation() {
    this.animId ||= requestAnimationFrame(this.tick);
  }
  tick() {
    let e27 = performance.now(), t2 = this.canvas.contextTop;
    if (!t2) this.animId = null;
    else {
      if (this.trail = this.trail.filter((t3) => e27 - t3.time < this.trailDuration), this.canvas.clearContext(t2), this.trail.length > 1) {
        let n2 = this.canvas.getZoom() || 1, r2 = this.canvas.viewportTransform || [1, 0, 0, 1, 0, 0], i2 = this.trail.map((e28) => ({
          x: e28.x * n2 + r2[4],
          y: e28.y * n2 + r2[5],
          time: e28.time
        })), a2 = Math.max(10, (this.width || 8) * 1.4), o2 = i2.length;
        for (let n3 = 1; n3 < o2; n3++) {
          let r3 = i2[n3 - 1], s3 = i2[n3], c2 = e27 - s3.time, l2 = n3 / o2, u2 = Math.max(0, 1 - c2 / this.trailDuration);
          if (u2 <= 0) continue;
          let d2 = Math.max(2, a2 * l2 * u2);
          t2.save(), t2.lineCap = "round", t2.lineJoin = "round", t2.lineWidth = d2 + 4, t2.strokeStyle = this.trailGlow, t2.globalAlpha = u2 * 0.6, t2.beginPath(), t2.moveTo(r3.x, r3.y), t2.lineTo(s3.x, s3.y), t2.stroke(), t2.lineWidth = d2, t2.strokeStyle = this.trailStroke, t2.globalAlpha = Math.min(1, u2 * l2 * 1.1), t2.beginPath(), t2.moveTo(r3.x, r3.y), t2.lineTo(s3.x, s3.y), t2.stroke(), t2.restore();
        }
        let s2 = i2[o2 - 1];
        t2.save(), t2.beginPath(), t2.arc(s2.x, s2.y, Math.max(3.5, a2 * 0.4), 0, Math.PI * 2), t2.fillStyle = "#FFFFFF", t2.shadowColor = "rgba(15, 23, 42, 0.4)", t2.shadowBlur = 4, t2.fill(), t2.lineWidth = 1.5, t2.strokeStyle = this.trailStroke, t2.stroke(), t2.restore();
      }
      this.isErasing || this.trail.length > 0 ? this.animId = requestAnimationFrame(this.tick) : (this.canvas.clearContext(t2), this.animId = null);
    }
  }
  checkHitAtPointer(e27) {
    if (!this.canvas) return;
    let t2 = this.canvas.getZoom() || 1, n2 = Math.max(16, (this.width || 8) * 1.2) / t2, r2 = this.canvas.getObjects().slice().reverse();
    for (let t3 of r2) {
      if (t3.erasable === false || this.pendingDeletions.has(t3)) continue;
      let r3 = false;
      if (typeof t3.containsPoint == "function" && (r3 = t3.containsPoint(e27)), !r3 && typeof t3.getBoundingRect == "function") {
        let i2 = typeof t3.getBoundingRect == "function" ? t3.getBoundingRect(false) : t3.getBoundingRect(), a2 = {
          left: i2.left - n2,
          top: i2.top - n2,
          width: i2.width + n2 * 2,
          height: i2.height + n2 * 2
        };
        e27.x >= a2.left && e27.x <= a2.left + a2.width && e27.y >= a2.top && e27.y <= a2.top + a2.height && (r3 = true);
      }
      if (r3) {
        this.canvas.getActiveObject() === t3 && this.canvas.discardActiveObject();
        let e28 = t3.opacity ?? 1;
        this.pendingDeletions.set(t3, {
          object: t3,
          originalOpacity: e28
        }), t3.set("opacity", this.grayOutOpacity), this.canvas.requestRenderAll();
        break;
      }
    }
  }
};
var bn2 = class extends jo {
  constructor(e27, t2 = {}) {
    super(e27), this.trail = [], this.isPointing = false, this.currentPos = null, this.animId = null, this.trailColor = t2.color || "#FF2A55", this.coreColor = t2.coreColor || "#FFFFFF", this.glowColor = t2.glowColor || "rgba(255, 42, 85, 0.9)", this.trailDuration = t2.trailDuration || 550, this.maxPoints = t2.maxPoints || 45, this.laserRadius = t2.laserRadius || 5, this.tick = this.tick.bind(this);
  }
  _render() {
  }
  onMouseDown(e27) {
    this.isPointing = true, this.currentPos = {
      x: e27.x,
      y: e27.y
    }, this.trail = [{
      x: e27.x,
      y: e27.y,
      time: performance.now()
    }], this.startAnimation();
  }
  onMouseMove(e27) {
    this.currentPos = {
      x: e27.x,
      y: e27.y
    };
    let t2 = performance.now();
    this.isPointing && (this.trail.push({
      x: e27.x,
      y: e27.y,
      time: t2
    }), this.trail.length > this.maxPoints && this.trail.shift()), this.startAnimation();
  }
  onMouseUp() {
    return this.isPointing = false, false;
  }
  startAnimation() {
    this.animId ||= requestAnimationFrame(this.tick);
  }
  tick() {
    let e27 = performance.now(), t2 = this.canvas.contextTop;
    if (t2) {
      if (this.canvas.clearContext(t2), this.trail = this.trail.filter((t3) => e27 - t3.time < this.trailDuration), this.trail.length > 1) for (let n2 = 1; n2 < this.trail.length; n2++) {
        let r2 = this.trail[n2 - 1], i2 = this.trail[n2], a2 = e27 - i2.time, o2 = 1 - Math.min(1, a2 / this.trailDuration);
        o2 <= 0 || (t2.save(), t2.lineWidth = Math.max(1.5, this.laserRadius * 1.8 * o2), t2.lineCap = "round", t2.lineJoin = "round", t2.strokeStyle = this.trailColor, t2.globalAlpha = o2 ** 1.4, t2.shadowColor = this.glowColor, t2.shadowBlur = 12 * o2, t2.beginPath(), t2.moveTo(r2.x, r2.y), t2.lineTo(i2.x, i2.y), t2.stroke(), t2.lineWidth = Math.max(1, this.laserRadius * 0.8 * o2), t2.strokeStyle = this.coreColor, t2.globalAlpha = o2 ** 2, t2.stroke(), t2.restore());
      }
      if (this.currentPos) {
        let {
          x: e28,
          y: n2
        } = this.currentPos;
        t2.save(), t2.shadowColor = this.glowColor, t2.shadowBlur = 18, t2.fillStyle = this.trailColor, t2.beginPath(), t2.arc(e28, n2, this.laserRadius + 2, 0, Math.PI * 2), t2.fill(), t2.shadowBlur = 4, t2.shadowColor = "#FFFFFF", t2.fillStyle = this.coreColor, t2.beginPath(), t2.arc(e28, n2, this.laserRadius * 0.6, 0, Math.PI * 2), t2.fill(), t2.restore();
      }
      this.isPointing || this.trail.length > 0 ? this.animId = requestAnimationFrame(this.tick) : (this.animId = null, this.canvas.clearContext(t2));
    }
  }
  detachListeners() {
    this.animId &&= (cancelAnimationFrame(this.animId), null);
    let e27 = this.canvas.contextTop;
    e27 && this.canvas.clearContext(e27);
  }
};
function xn2(e27, t2) {
  this.v = e27, this.k = t2;
}
function Sn2(e27, t2) {
  (t2 == null || t2 > e27.length) && (t2 = e27.length);
  for (var n2 = 0, r2 = Array(t2); n2 < t2; n2++) r2[n2] = e27[n2];
  return r2;
}
function Cn2(e27) {
  if (Array.isArray(e27)) return e27;
}
function wn2(e27) {
  if (Array.isArray(e27)) return Sn2(e27);
}
function Tn2(e27) {
  if (e27 === void 0) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e27;
}
function En2(e27, t2, n2, r2, i2, a2, o2) {
  try {
    var s2 = e27[a2](o2), c2 = s2.value;
  } catch (e28) {
    n2(e28);
    return;
  }
  s2.done ? t2(c2) : Promise.resolve(c2).then(r2, i2);
}
function Dn2(e27) {
  return function() {
    var t2 = this, n2 = arguments;
    return new Promise(function(r2, i2) {
      var a2 = e27.apply(t2, n2);
      function o2(e28) {
        En2(a2, r2, i2, o2, s2, "next", e28);
      }
      function s2(e28) {
        En2(a2, r2, i2, o2, s2, "throw", e28);
      }
      o2(void 0);
    });
  };
}
function On2(e27, t2, n2) {
  return t2 = W2(t2), Vn2(e27, Pn2() ? Reflect.construct(t2, n2 || [], W2(e27).constructor) : t2.apply(e27, n2));
}
function kn(e27, t2) {
  if (!(e27 instanceof t2)) throw TypeError("Cannot call a class as a function");
}
function An2(e27, t2) {
  for (var n2 = 0; n2 < t2.length; n2++) {
    var r2 = t2[n2];
    r2.enumerable = r2.enumerable || false, r2.configurable = true, "value" in r2 && (r2.writable = true), Object.defineProperty(e27, $n2(r2.key), r2);
  }
}
function jn2(e27, t2, n2) {
  return t2 && An2(e27.prototype, t2), Object.defineProperty(e27, "prototype", {
    writable: false
  }), e27;
}
function Mn2(e27, t2, n2) {
  return (t2 = $n2(t2)) in e27 ? Object.defineProperty(e27, t2, {
    value: n2,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e27[t2] = n2, e27;
}
function U2() {
  return U2 = typeof Reflect < "u" && Reflect.get ? Reflect.get.bind() : function(e27, t2, n2) {
    var r2 = Xn2(e27, t2);
    if (r2) {
      var i2 = Object.getOwnPropertyDescriptor(r2, t2);
      return i2.get ? i2.get.call(arguments.length < 3 ? e27 : n2) : i2.value;
    }
  }, U2.apply(null, arguments);
}
function W2(e27) {
  return W2 = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e28) {
    return e28.__proto__ || Object.getPrototypeOf(e28);
  }, W2(e27);
}
function Nn2(e27, t2) {
  if (typeof t2 != "function" && t2 !== null) throw TypeError("Super expression must either be null or a function");
  e27.prototype = Object.create(t2 && t2.prototype, {
    constructor: {
      value: e27,
      writable: true,
      configurable: true
    }
  }), Object.defineProperty(e27, "prototype", {
    writable: false
  }), t2 && Jn2(e27, t2);
}
function Pn2() {
  try {
    var e27 = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (Pn2 = function() {
    return !!e27;
  })();
}
function Fn2(e27) {
  if (typeof Symbol < "u" && e27[Symbol.iterator] != null || e27["@@iterator"] != null) return Array.from(e27);
}
function In2(e27, t2) {
  var n2 = e27 == null ? null : typeof Symbol < "u" && e27[Symbol.iterator] || e27["@@iterator"];
  if (n2 != null) {
    var r2, i2, a2, o2, s2 = [], c2 = true, l2 = false;
    try {
      if (a2 = (n2 = n2.call(e27)).next, t2 === 0) {
        if (Object(n2) !== n2) return;
        c2 = false;
      } else for (; !(c2 = (r2 = a2.call(n2)).done) && (s2.push(r2.value), s2.length !== t2); c2 = true) ;
    } catch (e28) {
      l2 = true, i2 = e28;
    } finally {
      try {
        if (!c2 && n2.return != null && (o2 = n2.return(), Object(o2) !== o2)) return;
      } finally {
        if (l2) throw i2;
      }
    }
    return s2;
  }
}
function Ln2() {
  throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function Rn2() {
  throw TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function zn2(e27, t2) {
  var n2 = Object.keys(e27);
  if (Object.getOwnPropertySymbols) {
    var r2 = Object.getOwnPropertySymbols(e27);
    t2 && (r2 = r2.filter(function(t3) {
      return Object.getOwnPropertyDescriptor(e27, t3).enumerable;
    })), n2.push.apply(n2, r2);
  }
  return n2;
}
function Bn2(e27) {
  for (var t2 = 1; t2 < arguments.length; t2++) {
    var n2 = arguments[t2] == null ? {} : arguments[t2];
    t2 % 2 ? zn2(Object(n2), true).forEach(function(t3) {
      Mn2(e27, t3, n2[t3]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e27, Object.getOwnPropertyDescriptors(n2)) : zn2(Object(n2)).forEach(function(t3) {
      Object.defineProperty(e27, t3, Object.getOwnPropertyDescriptor(n2, t3));
    });
  }
  return e27;
}
function Vn2(e27, t2) {
  if (t2 && (typeof t2 == "object" || typeof t2 == "function")) return t2;
  if (t2 !== void 0) throw TypeError("Derived constructors may only return object or undefined");
  return Tn2(e27);
}
function Hn2() {
  var e27, t2, n2 = typeof Symbol == "function" ? Symbol : {}, r2 = n2.iterator || "@@iterator", i2 = n2.toStringTag || "@@toStringTag";
  function a2(n3, r3, i3, a3) {
    var c3 = r3 && r3.prototype instanceof s2 ? r3 : s2, l3 = Object.create(c3.prototype);
    return G2(l3, "_invoke", function(n4, r4, i4) {
      var a4, s3, c4, l4 = 0, u3 = i4 || [], d3 = false, f3 = {
        p: 0,
        n: 0,
        v: e27,
        a: p2,
        f: p2.bind(e27, 4),
        d: function(t3, n5) {
          return a4 = t3, s3 = 0, c4 = e27, f3.n = n5, o2;
        }
      };
      function p2(n5, r5) {
        for (s3 = n5, c4 = r5, t2 = 0; !d3 && l4 && !i5 && t2 < u3.length; t2++) {
          var i5, a5 = u3[t2], p3 = f3.p, m = a5[2];
          n5 > 3 ? (i5 = m === r5) && (c4 = a5[(s3 = a5[4]) ? 5 : (s3 = 3, 3)], a5[4] = a5[5] = e27) : a5[0] <= p3 && ((i5 = n5 < 2 && p3 < a5[1]) ? (s3 = 0, f3.v = r5, f3.n = a5[1]) : p3 < m && (i5 = n5 < 3 || a5[0] > r5 || r5 > m) && (a5[4] = n5, a5[5] = r5, f3.n = m, s3 = 0));
        }
        if (i5 || n5 > 1) return o2;
        throw d3 = true, r5;
      }
      return function(i5, u4, m) {
        if (l4 > 1) throw TypeError("Generator is already running");
        for (d3 && u4 === 1 && p2(u4, m), s3 = u4, c4 = m; (t2 = s3 < 2 ? e27 : c4) || !d3; ) {
          a4 || (s3 ? s3 < 3 ? (s3 > 1 && (f3.n = -1), p2(s3, c4)) : f3.n = c4 : f3.v = c4);
          try {
            if (l4 = 2, a4) {
              if (s3 || (i5 = "next"), t2 = a4[i5]) {
                if (!(t2 = t2.call(a4, c4))) throw TypeError("iterator result is not an object");
                if (!t2.done) return t2;
                c4 = t2.value, s3 < 2 && (s3 = 0);
              } else s3 === 1 && (t2 = a4.return) && t2.call(a4), s3 < 2 && (c4 = TypeError("The iterator does not provide a '" + i5 + "' method"), s3 = 1);
              a4 = e27;
            } else if ((t2 = (d3 = f3.n < 0) ? c4 : n4.call(r4, f3)) !== o2) break;
          } catch (t3) {
            a4 = e27, s3 = 1, c4 = t3;
          } finally {
            l4 = 1;
          }
        }
        return {
          value: t2,
          done: d3
        };
      };
    }(n3, i3, a3), true), l3;
  }
  var o2 = {};
  function s2() {
  }
  function c2() {
  }
  function l2() {
  }
  t2 = Object.getPrototypeOf;
  var u2 = [][r2] ? t2(t2([][r2]())) : (G2(t2 = {}, r2, function() {
    return this;
  }), t2), d2 = l2.prototype = s2.prototype = Object.create(u2);
  function f2(e28) {
    return Object.setPrototypeOf ? Object.setPrototypeOf(e28, l2) : (e28.__proto__ = l2, G2(e28, i2, "GeneratorFunction")), e28.prototype = Object.create(d2), e28;
  }
  return c2.prototype = l2, G2(d2, "constructor", l2), G2(l2, "constructor", c2), c2.displayName = "GeneratorFunction", G2(l2, i2, "GeneratorFunction"), G2(d2), G2(d2, i2, "Generator"), G2(d2, r2, function() {
    return this;
  }), G2(d2, "toString", function() {
    return "[object Generator]";
  }), (Hn2 = function() {
    return {
      w: a2,
      m: f2
    };
  })();
}
function Un2(e27, t2, n2, r2, i2) {
  var a2 = Wn2(e27, t2, n2, r2, i2);
  return a2.next().then(function(e28) {
    return e28.done ? e28.value : a2.next();
  });
}
function Wn2(e27, t2, n2, r2, i2) {
  return new Gn2(Hn2().w(e27, t2, n2, r2), i2 || Promise);
}
function Gn2(e27, t2) {
  function n2(r3, i2, a2, o2) {
    try {
      var s2 = e27[r3](i2), c2 = s2.value;
      return c2 instanceof xn2 ? t2.resolve(c2.v).then(function(e28) {
        n2("next", e28, a2, o2);
      }, function(e28) {
        n2("throw", e28, a2, o2);
      }) : t2.resolve(c2).then(function(e28) {
        s2.value = e28, a2(s2);
      }, function(e28) {
        return n2("throw", e28, a2, o2);
      });
    } catch (e28) {
      o2(e28);
    }
  }
  var r2;
  this.next || (G2(Gn2.prototype), G2(Gn2.prototype, typeof Symbol == "function" && Symbol.asyncIterator || "@asyncIterator", function() {
    return this;
  })), G2(this, "_invoke", function(e28, i2, a2) {
    function o2() {
      return new t2(function(t3, r3) {
        n2(e28, a2, t3, r3);
      });
    }
    return r2 = r2 ? r2.then(o2, o2) : o2();
  }, true);
}
function G2(e27, t2, n2, r2) {
  var i2 = Object.defineProperty;
  try {
    i2({}, "", {});
  } catch {
    i2 = 0;
  }
  G2 = function(e28, t3, n3, r3) {
    function a2(t4, n4) {
      G2(e28, t4, function(e29) {
        return this._invoke(t4, n4, e29);
      });
    }
    t3 ? i2 ? i2(e28, t3, {
      value: n3,
      enumerable: !r3,
      configurable: !r3,
      writable: !r3
    }) : e28[t3] = n3 : (a2("next", 0), a2("throw", 1), a2("return", 2));
  }, G2(e27, t2, n2, r2);
}
function Kn2(e27) {
  var t2 = Object(e27), n2 = [];
  for (var r2 in t2) n2.unshift(r2);
  return function e28() {
    for (; n2.length; ) if ((r2 = n2.pop()) in t2) return e28.value = r2, e28.done = false, e28;
    return e28.done = true, e28;
  };
}
function qn2(e27) {
  if (e27 != null) {
    var t2 = e27[typeof Symbol == "function" && Symbol.iterator || "@@iterator"], n2 = 0;
    if (t2) return t2.call(e27);
    if (typeof e27.next == "function") return e27;
    if (!isNaN(e27.length)) return {
      next: function() {
        return e27 && n2 >= e27.length && (e27 = void 0), {
          value: e27 && e27[n2++],
          done: !e27
        };
      }
    };
  }
  throw TypeError(typeof e27 + " is not iterable");
}
function Jn2(e27, t2) {
  return Jn2 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e28, t3) {
    return e28.__proto__ = t3, e28;
  }, Jn2(e27, t2);
}
function Yn2(e27, t2) {
  return Cn2(e27) || In2(e27, t2) || er2(e27, t2) || Ln2();
}
function Xn2(e27, t2) {
  for (; !{}.hasOwnProperty.call(e27, t2) && (e27 = W2(e27)) !== null; ) ;
  return e27;
}
function Zn2(e27) {
  return wn2(e27) || Fn2(e27) || er2(e27) || Rn2();
}
function Qn2(e27, t2) {
  if (typeof e27 != "object" || !e27) return e27;
  var n2 = e27[Symbol.toPrimitive];
  if (n2 !== void 0) {
    var r2 = n2.call(e27, t2);
    if (typeof r2 != "object") return r2;
    throw TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t2 === "string" ? String : Number)(e27);
}
function $n2(e27) {
  var t2 = Qn2(e27, "string");
  return typeof t2 == "symbol" ? t2 : t2 + "";
}
function er2(e27, t2) {
  if (e27) {
    if (typeof e27 == "string") return Sn2(e27, t2);
    var n2 = {}.toString.call(e27).slice(8, -1);
    return n2 === "Object" && e27.constructor && (n2 = e27.constructor.name), n2 === "Map" || n2 === "Set" ? Array.from(e27) : n2 === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n2) ? Sn2(e27, t2) : void 0;
  }
}
function K2() {
  var e27 = Hn2(), t2 = e27.m(K2), n2 = (Object.getPrototypeOf ? Object.getPrototypeOf(t2) : t2.__proto__).constructor;
  function r2(e28) {
    var t3 = typeof e28 == "function" && e28.constructor;
    return !!t3 && (t3 === n2 || (t3.displayName || t3.name) === "GeneratorFunction");
  }
  var i2 = {
    throw: 1,
    return: 2,
    break: 3,
    continue: 3
  };
  function a2(e28) {
    var t3, n3;
    return function(r3) {
      t3 || (t3 = {
        stop: function() {
          return n3(r3.a, 2);
        },
        catch: function() {
          return r3.v;
        },
        abrupt: function(e29, t4) {
          return n3(r3.a, i2[e29], t4);
        },
        delegateYield: function(e29, i3, a3) {
          return t3.resultName = i3, n3(r3.d, qn2(e29), a3);
        },
        finish: function(e29) {
          return n3(r3.f, e29);
        }
      }, n3 = function(e29, n4, i3) {
        r3.p = t3.prev, r3.n = t3.next;
        try {
          return e29(n4, i3);
        } finally {
          t3.next = r3.n;
        }
      }), t3.resultName && (t3[t3.resultName] = r3.v, t3.resultName = void 0), t3.sent = r3.v, t3.next = r3.n;
      try {
        return e28.call(this, t3);
      } finally {
        r3.p = t3.prev, r3.n = t3.next;
      }
    };
  }
  return (K2 = function() {
    return {
      wrap: function(t3, n3, r3, i3) {
        return e27.w(a2(t3), n3, r3, i3 && i3.reverse());
      },
      isGeneratorFunction: r2,
      mark: e27.m,
      awrap: function(e28, t3) {
        return new xn2(e28, t3);
      },
      AsyncIterator: Gn2,
      async: function(e28, t3, n3, i3, o2) {
        return (r2(t3) ? Wn2 : Un2)(a2(e28), t3, n3, i3, o2);
      },
      keys: Kn2,
      values: qn2
    };
  })();
}
var tr2 = function(e27) {
  Nn2(t2, e27);
  function t2(e28, n2) {
    var r2;
    return kn(this, t2), r2 = On2(this, t2, [e28, Bn2({
      originX: "center",
      originY: "center",
      left: 0,
      top: 0,
      layoutManager: new oa(new ms())
    }, n2)]), Mn2(Tn2(r2), "blockErasing", false), r2;
  }
  return jn2(t2, [{
    key: "drawObject",
    value: function(e28) {
      var t3 = [], n2 = [];
      this._objects.forEach(function(e29) {
        return (e29 instanceof Mo ? t3 : n2).push(e29);
      }), e28.save(), e28.fillStyle = "black", e28.fillRect(-this.width / 2, -this.height / 2, this.width, this.height), e28.restore(), !this.blockErasing && t3.forEach(function(t4) {
        t4.render(e28);
      }), n2.forEach(function(t4) {
        t4.globalCompositeOperation = t4.inverted ? "destination-out" : "source-in", t4.render(e28);
      });
    }
  }]), t2;
}(ca);
Mn2(tr2, "type", "clipping"), M.setClass(tr2);
var nr2 = function(e27, t2) {
  var n2 = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "source-over", r2 = arguments.length > 3 ? arguments[3] : void 0;
  if (e27.save(), e27.imageSmoothingEnabled = true, e27.imageSmoothingQuality = "high", e27.globalCompositeOperation = n2, e27.resetTransform(), r2) {
    var i2 = r2.x, a2 = r2.y, o2 = r2.width, s2 = r2.height;
    e27.beginPath(), e27.rect(i2, a2, o2, s2), e27.clip(), e27.drawImage(t2.canvas, i2, a2, o2, s2, i2, a2, o2, s2);
  } else e27.drawImage(t2.canvas, 0, 0);
  e27.restore();
};
var rr2 = function(e27, t2, n2, r2) {
  nr2(e27, t2, "destination-out", r2), n2 ? nr2(t2, n2, "source-in", r2) : (t2.save(), t2.resetTransform(), r2 ? t2.clearRect(r2.x, r2.y, r2.width, r2.height) : t2.clearRect(0, 0, t2.canvas.width, t2.canvas.height), t2.restore());
};
function ir2(e27) {
  return e27.flatMap(function(e28) {
    return !e28.erasable || e28.isNotVisible() ? [] : e28 instanceof ca && e28.erasable === "deep" ? ir2(e28.getObjects()) : [e28];
  });
}
function ar2(e27, t2, n2) {
  t2.clearContext(e27), e27.imageSmoothingEnabled = t2.imageSmoothingEnabled, e27.imageSmoothingQuality = "high", e27.patternQuality = "best", t2._renderBackground(e27), e27.save(), e27.transform.apply(e27, Zn2(t2.viewportTransform)), n2.forEach(function(t3) {
    return t3.render(e27);
  }), e27.restore();
  var r2 = t2.clipPath;
  r2 && (r2._set("canvas", t2), r2.shouldCache(), r2._transformDone = true, r2.renderCache({
    forClipping: true
  }), t2.drawClipPathOnCanvas(e27, r2)), t2._renderOverlay(e27);
}
function or2(e27, t2, n2) {
  var r2 = t2.inverted, i2 = t2.opacity, a2 = n2.canvas, o2 = n2.objects, s2 = o2 === void 0 ? a2._objectsToRender || a2._objects : o2, c2 = n2.background, l2 = c2 === void 0 ? a2.backgroundImage : c2, u2 = n2.overlay, d2 = u2 === void 0 ? a2.overlayImage : u2, f2 = 1 - i2, p2 = ir2([].concat(Zn2(s2), Zn2([l2, d2].filter(function(e28) {
    return !!e28;
  })))).map(function(e28) {
    if (!r2) {
      var t3, n3 = e28.opacity;
      return e28.opacity *= f2, (t3 = e28.parent) == null || t3.set("dirty", true), {
        object: e28,
        opacity: n3
      };
    }
    if (e28.clipPath instanceof tr2) return e28.clipPath.blockErasing = true, e28.clipPath.set("dirty", true), e28.set("dirty", true), {
      object: e28,
      clipPath: e28.clipPath
    };
  });
  ar2(e27, a2, s2), p2.forEach(function(e28) {
    if (e28) {
      if (e28.opacity) {
        var t3;
        e28.object.opacity = e28.opacity, (t3 = e28.object.parent) == null || t3.set("dirty", true);
      } else e28.clipPath && (e28.clipPath.blockErasing = false, e28.clipPath.set("dirty", true), e28.object.set("dirty", true));
    }
  });
}
function sr2(e27, t2) {
  return e27.flatMap(function(e28) {
    return !e28.erasable || !e28.intersectsWithObject(t2) ? [] : e28 instanceof ca && e28.erasable === "deep" ? sr2(e28.getObjects(), t2) : [e28];
  });
}
var cr2 = function(t2) {
  var n2 = t2.clipPath;
  if (n2 instanceof tr2) return n2;
  var r2 = t2.strokeWidth, i2 = new N(r2, r2), a2 = t2.strokeUniform ? i2.divide(t2.getObjectScaling()) : i2, o2 = new tr2([], {
    width: t2.width + a2.x,
    height: t2.height + a2.y
  });
  if (n2) {
    var s2 = n2.translateToOriginPoint(new N(), n2.originX, n2.originY), c2 = s2.x, l2 = s2.y;
    n2.originX = n2.originY = "center", Ga.sendObjectToPlane(n2, void 0, Ga.createTranslateMatrix(c2, l2)), o2.add(n2);
  }
  return t2.clipPath = o2;
};
function lr2(e27, t2) {
  var n2 = cr2(e27);
  n2.add(t2), n2.set("dirty", true), e27.set("dirty", true);
}
function ur2(e27, t2) {
  return dr2.apply(this, arguments);
}
function dr2() {
  return dr2 = Dn2(K2().mark(function t2(n2, r2) {
    var i2;
    return K2().wrap(function(t3) {
      for (; ; ) switch (t3.prev = t3.next) {
        case 0:
          return t3.next = 2, r2.clone();
        case 2:
          return i2 = t3.sent, Ga.sendObjectToPlane(i2, void 0, n2.calcTransformMatrix()), lr2(n2, i2), t3.abrupt("return", i2);
        case 6:
        case "end":
          return t3.stop();
      }
    }, t2);
  })), dr2.apply(this, arguments);
}
function fr2(e27, t2, n2) {
  return pr2.apply(this, arguments);
}
function pr2() {
  return pr2 = Dn2(K2().mark(function t2(n2, r2, i2) {
    var a2, o2;
    return K2().wrap(function(t3) {
      for (; ; ) switch (t3.prev = t3.next) {
        case 0:
          return t3.next = 2, i2.clone();
        case 2:
          return a2 = t3.sent, o2 = r2 && n2.translateToOriginPoint(new N(), n2.originX, n2.originY), Ga.sendObjectToPlane(a2, void 0, o2 ? Ga.multiplyTransformMatrixArray([[1, 0, 0, 1, o2.x, o2.y], r2, [1, 0, 0, 1, -o2.x, -o2.y], n2.calcTransformMatrix()]) : n2.calcTransformMatrix()), lr2(n2, a2), t3.abrupt("return", a2);
        case 7:
        case "end":
          return t3.stop();
      }
    }, t2);
  })), pr2.apply(this, arguments);
}
var mr2 = function(e27, t2, n2) {
  var r2 = n2.width, i2 = n2.height, a2 = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 1;
  e27.width = r2, e27.height = i2, a2 > 1 && (e27.setAttribute("width", (r2 * a2).toString()), e27.setAttribute("height", (i2 * a2).toString()), t2.scale(a2, a2));
};
var hr2 = function(t2) {
  Nn2(n2, t2);
  function n2(e27) {
    var t3;
    kn(this, n2), t3 = On2(this, n2, [e27]), Mn2(Tn2(t3), "inverted", false), Mn2(Tn2(t3), "active", false), Mn2(Tn2(t3), "_renderedPoints", 0);
    var r2 = document.createElement("canvas"), i2 = r2.getContext("2d");
    if (!i2) throw Error("Failed to get context");
    return mr2(r2, i2, e27, t3.canvas.getRetinaScaling()), t3.effectContext = i2, t3.eventEmitter = new EventTarget(), t3;
  }
  return jn2(n2, [{
    key: "on",
    value: function(e27, t3, n3) {
      var r2 = this;
      return this.eventEmitter.addEventListener(e27, t3, n3), function() {
        return r2.eventEmitter.removeEventListener(e27, t3, n3);
      };
    }
  }, {
    key: "drawEffect",
    value: function() {
      or2(this.effectContext, {
        opacity: new G(this.color).getAlpha(),
        inverted: this.inverted
      }, {
        canvas: this.canvas
      });
    }
  }, {
    key: "_setBrushStyles",
    value: function() {
      var e27 = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : this.canvas.contextTop;
      U2(W2(n2.prototype), "_setBrushStyles", this).call(this, e27), e27.strokeStyle = "black";
    }
  }, {
    key: "needsFullRender",
    value: function() {
      return true;
    }
  }, {
    key: "_render",
    value: function() {
      var e27 = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : this.canvas.getTopContext();
      U2(W2(n2.prototype), "_render", this).call(this, e27), rr2(this.canvas.getContext(), e27, this.effectContext), this._renderedPoints = this._points.length;
    }
  }, {
    key: "_getDirtyRegion",
    value: function() {
      if (!(this._hasStraightLine || this.shadow)) {
        var t3 = this._points, n3 = Math.max(0, this._renderedPoints - 3);
        if (!(n3 === 0 || t3.length - n3 < 2)) {
          for (var r2 = this.canvas, i2 = r2.getTopContext().canvas, a2 = r2.getRetinaScaling(), o2 = Ga.multiplyTransformMatrices([a2, 0, 0, a2, 0, 0], r2.viewportTransform), s2 = Math.max(this.strokeLineCap === "square" ? Math.SQRT2 : 1, this.strokeLineJoin === "miter" ? this.strokeMiterLimit : 1), c2 = this.width / 2 * s2 * Math.max(Math.hypot(o2[0], o2[1]), Math.hypot(o2[2], o2[3])) + 2, l2 = Infinity, u2 = Infinity, d2 = -Infinity, f2 = -Infinity, p2 = n3; p2 < t3.length; p2++) {
            var m = Ga.transformPoint(t3[p2], o2), h2 = m.x, g2 = m.y;
            l2 = Math.min(l2, h2), u2 = Math.min(u2, g2), d2 = Math.max(d2, h2), f2 = Math.max(f2, g2);
          }
          var ee2 = Math.max(0, Math.floor(l2 - c2)), _2 = Math.max(0, Math.floor(u2 - c2)), v2 = Math.min(i2.width, Math.ceil(d2 + c2)) - ee2, y3 = Math.min(i2.height, Math.ceil(f2 + c2)) - _2;
          if (!(v2 <= 0 || y3 <= 0)) return {
            x: ee2,
            y: _2,
            width: v2,
            height: y3
          };
        }
      }
    }
  }, {
    key: "_renderRegion",
    value: function(t3) {
      var n3 = this.canvas.getTopContext();
      n3.save();
      var r2 = n3.getTransform();
      n3.resetTransform(), n3.beginPath(), n3.rect(t3.x, t3.y, t3.width, t3.height), n3.clip(), n3.clearRect(t3.x, t3.y, t3.width, t3.height), n3.setTransform(r2), No.prototype._render.call(this, n3), n3.restore(), rr2(this.canvas.getContext(), n3, this.effectContext, t3), this._renderedPoints = this._points.length;
    }
  }, {
    key: "_renderMove",
    value: function() {
      var e27 = this._getDirtyRegion();
      e27 ? this._renderRegion(e27) : (this.canvas.clearContext(this.canvas.contextTop), this._render());
    }
  }, {
    key: "onMouseDown",
    value: function(e27, t3) {
      var r2 = this;
      this.eventEmitter.dispatchEvent(new CustomEvent("start", {
        detail: t3,
        cancelable: true
      })) && (this.active = true, this.eventEmitter.dispatchEvent(new CustomEvent("redraw", {
        detail: {
          type: "start"
        },
        cancelable: true
      })) && this.drawEffect(), this._disposer = this.canvas.on("after:render", function(e28) {
        e28.ctx === r2.canvas.getContext() && (r2.eventEmitter.dispatchEvent(new CustomEvent("redraw", {
          detail: {
            type: "render"
          },
          cancelable: true
        })) && r2.drawEffect(), r2._render());
      }), U2(W2(n2.prototype), "onMouseDown", this).call(this, e27, t3));
    }
  }, {
    key: "onMouseMove",
    value: function(e27, t3) {
      if (this.active && this.eventEmitter.dispatchEvent(new CustomEvent("move", {
        detail: t3,
        cancelable: true
      }))) {
        var n3 = t3.e;
        this.canvas._isMainEvent(n3) && (this.drawStraightLine = !!this.straightLineKey && n3[this.straightLineKey], !(this.limitedToCanvasSize === true && this._isOutSideCanvas(e27)) && this._addPoint(e27) && this._points.length > 1 && this._renderMove());
      }
    }
  }, {
    key: "onMouseUp",
    value: function(e27) {
      var t3;
      return this.active && U2(W2(n2.prototype), "onMouseUp", this).call(this, e27), this.active = false, (t3 = this._disposer) == null || t3.call(this), delete this._disposer, false;
    }
  }, {
    key: "convertPointsToSVGPath",
    value: function(e27) {
      return U2(W2(n2.prototype), "convertPointsToSVGPath", this).call(this, this.decimate ? this.decimatePoints(e27, this.decimate) : e27);
    }
  }, {
    key: "createPath",
    value: function(t3) {
      var r2 = U2(W2(n2.prototype), "createPath", this).call(this, t3);
      return r2.set(this.inverted ? {
        globalCompositeOperation: "source-over",
        stroke: "white"
      } : {
        globalCompositeOperation: "destination-out",
        stroke: "black",
        opacity: new G(this.color).getAlpha()
      }), r2;
    }
  }, {
    key: "commit",
    value: function() {
      var e27 = Dn2(K2().mark(function e28(t4) {
        var n3, r2;
        return K2().wrap(function(e29) {
          for (; ; ) switch (e29.prev = e29.next) {
            case 0:
              return n3 = t4.path, r2 = t4.targets, e29.t0 = Map, e29.next = 4, Promise.all([].concat(Zn2(r2.map(function() {
                var e30 = Dn2(K2().mark(function e31(t5) {
                  return K2().wrap(function(e32) {
                    for (; ; ) switch (e32.prev = e32.next) {
                      case 0:
                        return e32.t0 = t5, e32.next = 3, ur2(t5, n3);
                      case 3:
                        return e32.t1 = e32.sent, e32.abrupt("return", [e32.t0, e32.t1]);
                      case 5:
                      case "end":
                        return e32.stop();
                    }
                  }, e31);
                }));
                return function(t5) {
                  return e30.apply(this, arguments);
                };
              }())), Zn2([[this.canvas.backgroundImage, this.canvas.backgroundVpt ? void 0 : this.canvas.viewportTransform], [this.canvas.overlayImage, this.canvas.overlayVpt ? void 0 : this.canvas.viewportTransform]].filter(function(e30) {
                var t5 = Yn2(e30, 1)[0];
                return !!(t5 != null && t5.erasable);
              }).map(function() {
                var e30 = Dn2(K2().mark(function e31(t5) {
                  var r3, i2, a2;
                  return K2().wrap(function(e32) {
                    for (; ; ) switch (e32.prev = e32.next) {
                      case 0:
                        return r3 = Yn2(t5, 2), i2 = r3[0], a2 = r3[1], e32.t0 = i2, e32.next = 4, fr2(i2, a2, n3);
                      case 4:
                        return e32.t1 = e32.sent, e32.abrupt("return", [e32.t0, e32.t1]);
                      case 6:
                      case "end":
                        return e32.stop();
                    }
                  }, e31);
                }));
                return function(t5) {
                  return e30.apply(this, arguments);
                };
              }()))));
            case 4:
              return e29.t1 = e29.sent, e29.abrupt("return", new e29.t0(e29.t1));
            case 6:
            case "end":
              return e29.stop();
          }
        }, e28, this);
      }));
      function t3(t4) {
        return e27.apply(this, arguments);
      }
      return t3;
    }()
  }, {
    key: "_finalizeAndAddPath",
    value: function() {
      var e27 = this._points;
      if (e27.length < 2) this.eventEmitter.dispatchEvent(new CustomEvent("cancel", {
        cancelable: false
      }));
      else {
        var t3 = this.createPath(this.convertPointsToSVGPath(e27)), n3 = sr2(this.canvas.getObjects(), t3);
        this.eventEmitter.dispatchEvent(new CustomEvent("end", {
          detail: {
            path: t3,
            targets: n3
          },
          cancelable: true
        })) && this.commit({
          path: t3,
          targets: n3
        }), this.canvas.clearContext(this.canvas.contextTop), this.canvas.requestRenderAll(), this._resetShadow();
      }
    }
  }, {
    key: "dispose",
    value: function() {
      var e27 = this.effectContext.canvas;
      e27.width = e27.height = 0;
    }
  }]), n2;
}(No);
var gr2 = class {
  constructor(e27) {
    this.activeTool = "selection", this.style = {
      color: "#1e1e1e",
      fill: "transparent",
      width: 5
    }, this.minZoom = 0.1, this.maxZoom = 5, this.toolRegistry = /* @__PURE__ */ new Map(), this.enableLocalStorage = true, this.localStorageKey = "whiteboard-canvas-data", this.saveTimeout = null, this.finite = false, this.clipboard = null, this.canvas = new rt2(e27.container, {
      width: e27.width || 800,
      height: e27.height || 600,
      backgroundColor: e27.backgroundColor || "#ffffff",
      selection: true,
      preserveObjectStacking: true
    }), this.canvas.__controller = this, e27.finite !== void 0 && (this.finite = e27.finite), e27.onChange && (this.onChangeCallback = e27.onChange), yt2(), bt2(this.canvas), this.registerDefaultBrushes(), e27.defaultTool && (this.activeTool = e27.defaultTool), e27.enableLocalStorage !== void 0 && (this.enableLocalStorage = e27.enableLocalStorage), e27.localStorageKey && (this.localStorageKey = e27.localStorageKey), this.initLocalStoragePersistence(), e27.backgroundImage && this.setBackgroundImage(e27.backgroundImage), this.canvas.on("history:change", () => {
      this.notifyChange();
    }), this.applyTool(this.activeTool);
  }
  setOnChange(e27) {
    this.onChangeCallback = e27;
  }
  notifyChange() {
    if (this.onChangeCallback) try {
      let e27 = this.canvas.toDataURL({
        format: "png",
        multiplier: 1
      });
      this.onChangeCallback(e27);
    } catch (e27) {
      console.warn("Error generating image preview in onChange:", e27);
    }
  }
  setBackgroundImage(e27) {
    return __async(this, null, function* () {
      let t2 = (e28) => __async(this, null, function* () {
        let t3 = yield ws.fromURL(e28, {
          crossOrigin: "anonymous"
        }), n2 = this.canvas.getWidth() || 800, r2 = this.canvas.getHeight() || 600, i2 = n2 / t3.width, a2 = r2 / t3.height, s2 = Math.min(i2, a2);
        return t3.set({
          scaleX: s2,
          scaleY: s2,
          originX: "center",
          originY: "center",
          left: n2 / 2,
          top: r2 / 2
        }), this.canvas.backgroundImage = t3, this.canvas.requestRenderAll(), this.canvas.saveHistory(), this.notifyChange(), t3;
      });
      return typeof e27 == "string" ? t2(e27) : new Promise((n2, r2) => {
        let i2 = new FileReader();
        i2.onload = () => __async(this, null, function* () {
          try {
            n2(yield t2(i2.result));
          } catch (e28) {
            r2(e28);
          }
        }), i2.onerror = (e28) => r2(e28), i2.readAsDataURL(e27);
      });
    });
  }
  initLocalStoragePersistence() {
    this.enableLocalStorage && (this.loadFromLocalStorage(), this.canvas.on("history:change", () => {
      this.debouncedSaveToLocalStorage();
    }));
  }
  debouncedSaveToLocalStorage() {
    this.enableLocalStorage && (this.saveTimeout && clearTimeout(this.saveTimeout), this.saveTimeout = setTimeout(() => {
      try {
        let e27 = this.canvas.toDatalessJSON(this.canvas.extraProps);
        localStorage.setItem(this.localStorageKey, JSON.stringify(e27));
      } catch (e27) {
        console.warn("Failed to save canvas state to localStorage:", e27);
      }
    }, 300));
  }
  loadFromLocalStorage() {
    return __async(this, null, function* () {
      try {
        let e27 = localStorage.getItem(this.localStorageKey);
        if (e27) {
          let t2 = JSON.parse(e27);
          yield this.canvas.loadFromJSON(t2), this.canvas.renderAll(), this.applyTool(this.activeTool);
        }
      } catch (e27) {
        console.warn("Failed to restore canvas state from localStorage:", e27);
      }
    });
  }
  setFinite(e27) {
    this.finite = e27, this.canvas.freeDrawingBrush instanceof vn2 && (this.canvas.freeDrawingBrush.finite = e27), e27 && (this.clampViewportBounds(), this.canvas.requestRenderAll());
  }
  getFinite() {
    return this.finite;
  }
  clampViewportBounds() {
    if (!this.finite) return;
    let e27 = this.canvas.viewportTransform;
    if (!e27) return;
    let t2 = this.canvas.getZoom(), n2 = this.canvas.getWidth() || 800, r2 = this.canvas.getHeight() || 600, i2 = n2 - n2 * t2, a2 = r2 - r2 * t2;
    t2 >= 1 ? (e27[4] = Math.min(0, Math.max(i2, e27[4])), e27[5] = Math.min(0, Math.max(a2, e27[5]))) : (e27[4] = Math.max(0, Math.min(i2, e27[4])), e27[5] = Math.max(0, Math.min(a2, e27[5])));
  }
  setEnableLocalStorage(e27) {
    this.enableLocalStorage = e27;
  }
  getEnableLocalStorage() {
    return this.enableLocalStorage;
  }
  clearLocalStorage() {
    try {
      localStorage.removeItem(this.localStorageKey);
    } catch (e27) {
      console.warn("Failed to remove canvas state from localStorage:", e27);
    }
  }
  registerDefaultBrushes() {
    this.registerBrush("freedraw", (e27) => new gn2(e27)), this.registerBrush("eraser", (e27) => new hr2(e27)), this.registerBrush("magic-eraser", (e27) => new yn2(e27)), this.registerBrush("laser", (e27) => new bn2(e27)), this.registerBrush("panzoom", (e27) => new vn2(e27, this.minZoom, this.maxZoom, this.finite)), this.registerBrush("text", (e27) => new _n2(e27)), this.registerBrush("rectangle", (e27) => new St2(e27)), this.registerBrush("circle", (e27) => new Ct2(e27)), this.registerBrush("ellipse", (e27) => new Ct2(e27)), this.registerBrush("line", (e27) => new wt2(e27)), this.registerBrush("arrow", (e27) => new Tt2(e27)), this.registerBrush("triangle", (e27) => new Et2(e27)), this.registerBrush("diamond", (e27) => new Ot2(e27)), this.registerBrush("star", (e27) => new jt2(e27));
  }
  registerBrush(e27, t2) {
    this.toolRegistry.set(e27, t2);
  }
  getCanvas() {
    return this.canvas;
  }
  setTool(e27) {
    this.activeTool !== e27 && (this.activeTool = e27, this.applyTool(e27));
  }
  getTool() {
    return this.activeTool;
  }
  setStyle(e27) {
    if (this.style = __spreadValues(__spreadValues({}, this.style), e27), this.syncBrushStyle(this.canvas.freeDrawingBrush), this.activeTool === "eraser" && e27.width !== void 0) {
      let e28 = ot2(this.style.width);
      this.canvas.defaultCursor = e28, this.canvas.hoverCursor = e28, this.canvas.freeDrawingCursor = e28, this.canvas.setCursor(e28);
    }
  }
  getStyle() {
    return __spreadValues({}, this.style);
  }
  setDimensions(e27, t2) {
    this.canvas.setDimensions({
      width: e27,
      height: t2
    }), this.canvas.renderAll();
  }
  setSelectorTheme(e27) {
    yt2(e27), bt2(this.canvas, e27), this.canvas.requestRenderAll();
  }
  copy(e27) {
    return __async(this, null, function* () {
      let n2 = e27 || this.canvas.getActiveObject();
      if (n2) try {
        this.clipboard = (n2 instanceof gs, yield n2.clone());
      } catch (e28) {
        console.error("Failed to copy object:", e28);
      }
    });
  }
  paste() {
    return __async(this, null, function* () {
      if (this.clipboard) try {
        let e27 = this.canvas, n2 = e27.historyProcessing;
        e27.historyProcessing = true;
        let r2 = yield this.clipboard.clone();
        return this.canvas.discardActiveObject(), r2.set({
          left: (r2.left || 0) + 24,
          top: (r2.top || 0) + 24,
          evented: true
        }), this.clipboard.left = (this.clipboard.left || 0) + 24, this.clipboard.top = (this.clipboard.top || 0) + 24, r2 instanceof gs ? (r2.canvas = this.canvas, r2.forEachObject((e28) => {
          this.canvas.add(e28);
        }), r2.setCoords(), this.canvas.setActiveObject(r2)) : (this.canvas.add(r2), this.canvas.setActiveObject(r2)), e27.historyProcessing = n2, this.canvas.requestRenderAll(), e27.saveHistory?.(), r2;
      } catch (e27) {
        console.error("Failed to paste object:", e27);
      }
    });
  }
  duplicateObject(e27) {
    return __async(this, null, function* () {
      let n2 = e27 || this.canvas.getActiveObject();
      if (n2) try {
        let e28 = this.canvas, r2 = e28.historyProcessing;
        e28.historyProcessing = true;
        let i2 = yield n2.clone();
        return this.canvas.discardActiveObject(), i2.set({
          left: (i2.left || 0) + 24,
          top: (i2.top || 0) + 24,
          evented: true
        }), i2 instanceof gs ? (i2.canvas = this.canvas, i2.forEachObject((e29) => {
          this.canvas.add(e29);
        }), i2.setCoords(), this.canvas.setActiveObject(i2)) : (this.canvas.add(i2), this.canvas.setActiveObject(i2)), e28.historyProcessing = r2, this.canvas.requestRenderAll(), e28.saveHistory?.(), i2;
      } catch (e28) {
        console.error("Failed to duplicate object:", e28);
      }
    });
  }
  deleteObject(e27) {
    let t2 = e27 || this.canvas.getActiveObject();
    if (!t2) return;
    let n2 = this.canvas, r2 = n2.historyProcessing;
    n2.historyProcessing = true;
    try {
      if ((t2.type === "activeSelection" || t2.type === "group" || typeof t2.getObjects == "function") && typeof t2.getObjects == "function") {
        let e28 = [...t2.getObjects()];
        this.canvas.discardActiveObject(), e28.forEach((e29) => {
          this.canvas.remove(e29);
        }), this.canvas.remove(t2);
      } else this.canvas.remove(t2), this.canvas.discardActiveObject();
    } finally {
      n2.historyProcessing = r2;
    }
    this.canvas.requestRenderAll(), this.canvas.saveHistory();
  }
  selectAll() {
    let e27 = this.canvas.getObjects().filter((e28) => e28.selectable !== false);
    e27.length && (this.canvas.discardActiveObject(), e27.length === 1 && this.canvas.setActiveObject(e27[0]), this.canvas.requestRenderAll());
  }
  snapCanvas(e27, t2 = 2) {
    let n2 = this.canvas.backgroundColor, r2 = this.canvas.viewportTransform ? [...this.canvas.viewportTransform] : [1, 0, 0, 1, 0, 0];
    this.canvas.setViewportTransform([1, 0, 0, 1, 0, 0]), n2 && n2 !== "transparent" || (this.canvas.backgroundColor = "#FFFFFF"), this.canvas.renderAll();
    let i2;
    try {
      i2 = this.canvas.toDataURL({
        format: "png",
        multiplier: t2
      });
    } finally {
      this.canvas.setViewportTransform(r2), this.canvas.backgroundColor = n2, this.canvas.renderAll();
    }
    let a2 = document.createElement("a");
    return a2.download = e27 || `whiteboard-snap-${Date.now()}.png`, a2.href = i2, document.body.appendChild(a2), a2.click(), document.body.removeChild(a2), i2;
  }
  exportCanvas(e27) {
    let t2 = JSON.stringify(this.canvas.toDatalessJSON(this.canvas.extraProps), null, 2), n2 = new Blob([t2], {
      type: "application/json"
    }), r2 = URL.createObjectURL(n2), i2 = document.createElement("a");
    return i2.download = e27 || `whiteboard-export-${Date.now()}.json`, i2.href = r2, document.body.appendChild(i2), i2.click(), document.body.removeChild(i2), URL.revokeObjectURL(r2), t2;
  }
  importCanvas(e27) {
    return __async(this, null, function* () {
      let t2 = this.canvas;
      if (e27) {
        let n2 = typeof e27 == "string" ? JSON.parse(e27) : e27;
        t2.historyProcessing = true;
        try {
          yield this.canvas.loadFromJSON(n2), this.canvas.renderAll();
        } finally {
          t2.historyProcessing = false;
        }
        typeof t2.clearHistory == "function" && t2.clearHistory();
      } else return new Promise((e28, n2) => {
        let r2 = document.createElement("input");
        r2.type = "file", r2.accept = ".json,application/json", r2.style.display = "none", r2.onchange = () => __async(this, null, function* () {
          let i2 = r2.files?.[0];
          if (!i2) e28();
          else try {
            let n3 = yield i2.text(), r3 = JSON.parse(n3);
            t2.historyProcessing = true;
            try {
              yield this.canvas.loadFromJSON(r3), this.canvas.renderAll();
            } finally {
              t2.historyProcessing = false;
            }
            typeof t2.clearHistory == "function" && t2.clearHistory(), e28();
          } catch (e29) {
            console.error("Failed to parse or load canvas JSON:", e29), n2(e29);
          } finally {
            document.body.removeChild(r2);
          }
        }), r2.onerror = (e29) => {
          document.body.removeChild(r2), n2(e29);
        }, document.body.appendChild(r2), r2.click();
      });
    });
  }
  addImage(e27) {
    return __async(this, null, function* () {
      let t2 = (e28) => new Promise((t3, n3) => {
        let r2 = new Image();
        r2.crossOrigin = "anonymous", r2.onload = () => t3(r2), r2.onerror = (e29) => n3(e29), r2.src = e28;
      }), n2 = (e28) => __async(this, null, function* () {
        let n3 = yield t2(e28), r2 = new ws(n3), i2 = this.canvas.getWidth() || 800, a2 = this.canvas.getHeight() || 600, s2 = i2 * 0.6, c2 = a2 * 0.6, l2 = 1;
        return (r2.width > s2 || r2.height > c2) && (l2 = Math.min(s2 / r2.width, c2 / r2.height)), r2.set({
          scaleX: l2,
          scaleY: l2,
          left: (i2 - r2.width * l2) / 2,
          top: (a2 - r2.height * l2) / 2,
          selectable: true,
          evented: true
        }), this.canvas.add(r2), this.canvas.setActiveObject(r2), this.setTool("selection"), this.canvas.requestRenderAll(), this.canvas.saveHistory(), r2;
      });
      return e27 ? typeof e27 == "string" ? n2(e27) : new Promise((t3, r2) => {
        let i2 = new FileReader();
        i2.onload = () => __async(this, null, function* () {
          try {
            t3(yield n2(i2.result));
          } catch (e28) {
            r2(e28);
          }
        }), i2.onerror = (e28) => r2(e28), i2.readAsDataURL(e27);
      }) : new Promise((e28, t3) => {
        let r2 = document.createElement("input");
        r2.type = "file", r2.accept = "image/*", r2.style.display = "none", r2.onchange = () => __async(this, null, function* () {
          let i2 = r2.files?.[0];
          if (!i2) e28(void 0);
          else try {
            let r3 = new FileReader();
            r3.onload = () => __async(this, null, function* () {
              try {
                e28(yield n2(r3.result));
              } catch (e29) {
                t3(e29);
              }
            }), r3.readAsDataURL(i2);
          } catch (e29) {
            t3(e29);
          } finally {
            document.body.removeChild(r2);
          }
        }), r2.onerror = (e29) => {
          document.body.removeChild(r2), t3(e29);
        }, document.body.appendChild(r2), r2.click();
      });
    });
  }
  clearCanvas() {
    this.canvas.clear();
    let e27 = this.canvas;
    typeof e27.clearHistory == "function" && e27.clearHistory(), this.clearLocalStorage();
  }
  applyTool(e27) {
    this.canvas.freeDrawingBrush instanceof vn2 && this.canvas.freeDrawingBrush.detachListeners(), this.canvas.freeDrawingBrush?.detachListeners && this.canvas.freeDrawingBrush.detachListeners();
    let t2 = this.canvas.getActiveObject();
    if (t2 && typeof t2.exitEditing == "function" && t2.isEditing && t2.exitEditing(), e27 === "selection") {
      this.canvas.isDrawingMode = false, this.canvas.selection = true, this.setObjectsSelectable(true), this.canvas.defaultCursor = F2.default, this.canvas.hoverCursor = F2.move, this.canvas.freeDrawingCursor = F2.default, this.canvas.setCursor(F2.default), this.canvas.renderAll();
      return;
    }
    let n2 = this.toolRegistry.get(e27);
    if (n2) {
      this.canvas.isDrawingMode = true, this.canvas.selection = false, this.canvas.discardActiveObject(), this.setObjectsSelectable(false);
      let t3 = n2(this.canvas);
      if (t3 instanceof vn2 && (t3.finite = this.finite), this.syncBrushStyle(t3), this.canvas.freeDrawingBrush = t3, e27 === "eraser") {
        let e28 = t3;
        typeof e28.on == "function" && e28.on("end", (e29) => __async(this, null, function* () {
          this.canvas.saveHistory();
        }));
      }
      if (e27 === "panzoom") this.canvas.defaultCursor = F2.grab, this.canvas.hoverCursor = F2.grab, this.canvas.freeDrawingCursor = F2.grab;
      else if (e27 === "freedraw") this.canvas.defaultCursor = F2.pencil, this.canvas.hoverCursor = F2.pencil, this.canvas.freeDrawingCursor = F2.pencil;
      else if (e27 === "magic-eraser") {
        let e28 = F2.magicEraser || F2.eraser;
        this.canvas.defaultCursor = e28, this.canvas.hoverCursor = e28, this.canvas.freeDrawingCursor = e28;
      } else if (e27 === "eraser") {
        let e28 = ot2(this.style.width);
        this.canvas.defaultCursor = e28, this.canvas.hoverCursor = e28, this.canvas.freeDrawingCursor = e28, this.canvas.setCursor(e28);
      } else e27 === "text" ? (this.canvas.defaultCursor = F2.text, this.canvas.hoverCursor = F2.text, this.canvas.freeDrawingCursor = F2.text) : (this.canvas.defaultCursor = F2.shape, this.canvas.hoverCursor = F2.shape, this.canvas.freeDrawingCursor = F2.shape);
    } else this.canvas.isDrawingMode = false, this.canvas.selection = true, this.setObjectsSelectable(true), this.canvas.defaultCursor = F2.default, this.canvas.hoverCursor = F2.move;
    this.canvas.renderAll();
  }
  undo() {
    return this.canvas.undo();
  }
  redo() {
    return this.canvas.redo();
  }
  canUndo() {
    return this.canvas.canUndo();
  }
  canRedo() {
    return this.canvas.canRedo();
  }
  zoomIn(e27 = 1.2) {
    let t2 = this.canvas.getZoom(), n2 = Math.min(this.maxZoom, t2 * e27), r2 = new N((this.canvas.getWidth() || 800) / 2, (this.canvas.getHeight() || 600) / 2);
    this.canvas.zoomToPoint(r2, n2), this.finite && this.clampViewportBounds(), this.canvas.fire("zoom:change", {
      zoom: n2
    });
  }
  zoomOut(e27 = 0.8) {
    let t2 = this.canvas.getZoom(), n2 = this.finite ? Math.max(1, this.minZoom) : this.minZoom, r2 = Math.max(n2, t2 * e27), i2 = new N((this.canvas.getWidth() || 800) / 2, (this.canvas.getHeight() || 600) / 2);
    this.canvas.zoomToPoint(i2, r2), this.finite && this.clampViewportBounds(), this.canvas.fire("zoom:change", {
      zoom: r2
    });
  }
  resetZoom() {
    this.canvas.setViewportTransform([1, 0, 0, 1, 0, 0]), this.canvas.renderAll(), this.canvas.fire("zoom:change", {
      zoom: 1
    });
  }
  getZoom() {
    return this.canvas.getZoom();
  }
  syncBrushStyle(e27) {
    e27 && (e27.color = this.style.color, e27.width = this.style.width, "fill" in e27 && (e27.fill = this.style.fill));
  }
  setObjectsSelectable(e27) {
    this.canvas.forEachObject((t2) => {
      t2.selectable = e27, t2.evented = e27;
    });
  }
  destroy() {
    this.saveTimeout && clearTimeout(this.saveTimeout), this.canvas._historyDispose(), this.canvas.dispose();
  }
};
function q2(e27, t2, n2, r2) {
  var i2 = arguments.length, a2 = i2 < 3 ? t2 : r2 === null ? r2 = Object.getOwnPropertyDescriptor(t2, n2) : r2, o2;
  if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a2 = Reflect.decorate(e27, t2, n2, r2);
  else for (var s2 = e27.length - 1; s2 >= 0; s2--) (o2 = e27[s2]) && (a2 = (i2 < 3 ? o2(a2) : i2 > 3 ? o2(t2, n2, a2) : o2(t2, n2)) || a2);
  return i2 > 3 && a2 && Object.defineProperty(t2, n2, a2), a2;
}
var J2 = class extends M2 {
  constructor(...e27) {
    super(...e27), this.open = false, this.x = 0, this.y = 0, this.items = [], this.menuLeft = 0, this.menuTop = 0, this.onGlobalClick = (e28) => {
      this.open && this.close();
    }, this.onGlobalContextMenu = (e28) => {
      let t2 = this.shadowRoot?.querySelector(".menu-container")?.getBoundingClientRect();
      t2 && (e28.clientX < t2.left || e28.clientX > t2.right || e28.clientY < t2.top || e28.clientY > t2.bottom) && this.close();
    }, this.onKeyDown = (e28) => {
      e28.key === "Escape" && this.open && this.close();
    };
  }
  static {
    this.styles = S2`
    :host {
      display: block;
      position: absolute;
      z-index: 1000;
      pointer-events: none;
    }

    :host([open]) {
      pointer-events: auto;
    }

    .menu-container {
      position: fixed;
      min-width: 190px;
      padding: 5px;
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid rgba(0, 0, 0, 0.1);
      border-radius: 10px;
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.15), 0 4px 10px -2px rgba(0, 0, 0, 0.08);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      font-size: 13px;
      user-select: none;
      animation: menuPop 0.12s cubic-bezier(0.16, 1, 0.3, 1);
    }

    @keyframes menuPop {
      0% {
        opacity: 0;
        transform: scale(0.96) translateY(-4px);
      }
      100% {
        opacity: 1;
        transform: scale(1) translateY(0);
      }
    }

    .menu-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      box-sizing: border-box;
      padding: 6px 10px;
      border: none;
      background: transparent;
      border-radius: 6px;
      color: #1e1e1e;
      cursor: pointer;
      text-align: left;
      transition: background 0.1s ease, color 0.1s ease;
    }

    .menu-item:hover {
      background: #2563eb;
      color: #ffffff;
    }

    .menu-item:hover .item-shortcut {
      color: rgba(255, 255, 255, 0.8);
    }

    .menu-item.danger {
      color: #dc2626;
    }

    .menu-item.danger:hover {
      background: #ef4444;
      color: #ffffff;
    }

    .item-left {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .item-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 15px;
      height: 15px;
      flex-shrink: 0;
    }

    .item-icon svg {
      width: 14px;
      height: 14px;
    }

    .item-label {
      font-weight: 500;
      white-space: nowrap;
    }

    .item-shortcut {
      font-size: 11px;
      color: #8e8e93;
      margin-left: 12px;
    }

    .menu-divider {
      height: 1px;
      background: rgba(0, 0, 0, 0.08);
      margin: 4px 2px;
    }
  `;
  }
  connectedCallback() {
    super.connectedCallback(), window.addEventListener("click", this.onGlobalClick), window.addEventListener("contextmenu", this.onGlobalContextMenu), window.addEventListener("keydown", this.onKeyDown);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), window.removeEventListener("click", this.onGlobalClick), window.removeEventListener("contextmenu", this.onGlobalContextMenu), window.removeEventListener("keydown", this.onKeyDown);
  }
  updated(e27) {
    (e27.has("open") || e27.has("x") || e27.has("y")) && this.open && this.adjustPosition();
  }
  adjustPosition() {
    let e27 = (this.items.length || 5) * 32 + 20, t2 = this.x, n2 = this.y;
    t2 + 200 > window.innerWidth - 10 && (t2 = Math.max(10, window.innerWidth - 200 - 10)), n2 + e27 > window.innerHeight - 10 && (n2 = Math.max(10, window.innerHeight - e27 - 10)), this.menuLeft = t2, this.menuTop = n2;
  }
  show(e27, t2, n2) {
    this.x = e27, this.y = t2, n2 && (this.items = n2), this.open = true;
  }
  close() {
    this.open = false, this.dispatchEvent(new CustomEvent("context-menu-close", {
      bubbles: true,
      composed: true
    }));
  }
  handleItemClick(e27, t2) {
    t2.stopPropagation(), this.close(), e27.action && e27.action(), this.dispatchEvent(new CustomEvent("context-menu-select", {
      detail: {
        item: e27
      },
      bubbles: true,
      composed: true
    }));
  }
  render() {
    return this.open ? O2`
      <div
        class="menu-container"
        style="left: ${this.menuLeft}px; top: ${this.menuTop}px;"
        @click=${(e27) => e27.stopPropagation()}
        @contextmenu=${(e27) => {
      e27.preventDefault(), e27.stopPropagation();
    }}
      >
        ${this.items.map((e27) => e27.divider ? O2`<div class="menu-divider"></div>` : O2`
            <button
              class="menu-item ${e27.danger ? "danger" : ""}"
              @click=${(t2) => this.handleItemClick(e27, t2)}
            >
              <div class="item-left">
                ${e27.icon ? O2`<span class="item-icon">${this.renderIcon(e27.icon)}</span>` : ""}
                <span class="item-label">${e27.label}</span>
              </div>
              ${e27.shortcut ? O2`<span class="item-shortcut">${e27.shortcut}</span>` : ""}
            </button>
          `)}
      </div>
    ` : O2``;
  }
  renderIcon(e27) {
    switch (e27) {
      case "copy":
        return O2`
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect width="13" height="13" x="9" y="9" rx="2" ry="2"/>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
          </svg>
        `;
      case "paste":
        return O2`
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
            <rect width="8" height="4" x="8" y="2" rx="1" ry="1"/>
          </svg>
        `;
      case "duplicate":
        return O2`
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="8" y="8" width="12" height="12" rx="2"/>
            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
          </svg>
        `;
      case "bring-forward":
        return O2`
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="12 2 2 7 12 12 22 7 12 2"/>
            <polyline points="2 17 12 22 22 17"/>
            <polyline points="2 12 12 17 22 12"/>
          </svg>
        `;
      case "send-backward":
        return O2`
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="12 2 2 7 12 12 22 7 12 2"/>
            <polyline points="2 12 12 17 22 12"/>
          </svg>
        `;
      case "delete":
        return O2`
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
          </svg>
        `;
      case "select-all":
        return O2`
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 3h4M17 3h4M3 21h4M17 21h4M3 9v6M21 9v6"/>
          </svg>
        `;
      case "snap":
        return O2`
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
            <circle cx="12" cy="13" r="4"/>
          </svg>
        `;
      case "export":
        return O2`
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
        `;
      case "import":
        return O2`
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="17 8 12 3 7 8"/>
            <line x1="12" y1="3" x2="12" y2="15"/>
          </svg>
        `;
      case "clear":
        return O2`
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
          </svg>
        `;
      default:
        return O2``;
    }
  }
};
q2([N2({
  type: Boolean,
  reflect: true
})], J2.prototype, "open", void 0), q2([N2({
  type: Number
})], J2.prototype, "x", void 0), q2([N2({
  type: Number
})], J2.prototype, "y", void 0), q2([N2({
  type: Array
})], J2.prototype, "items", void 0), q2([nt2()], J2.prototype, "menuLeft", void 0), q2([nt2()], J2.prototype, "menuTop", void 0), J2 = q2([$e2("whiteboard-context-menu")], J2);
var Y2 = class extends M2 {
  constructor(...e27) {
    super(...e27), this.width = 800, this.height = 600, this.activeTool = "selection", this.enableContextMenu = true, this.enableShortcuts = true, this.enableLocalStorage = true, this.localStorageKey = "whiteboard-canvas-data", this.finite = false, this.backgroundImage = "", this.onToolSelectBound = (e28) => {
      let t2 = e28;
      t2.detail?.tool && (t2.detail.tool === "image" ? this.addImage() : this.setTool(t2.detail.tool));
    }, this.handleKeyDown = (e28) => {
      if (!this.enableShortcuts || !this.controller) return;
      let t2 = document.activeElement;
      if (e28.composedPath().some((e29) => {
        let t3 = e29;
        return t3.tagName === "INPUT" || t3.tagName === "TEXTAREA" || t3.isContentEditable || t3.shadowRoot && t3.shadowRoot.activeElement?.tagName === "INPUT";
      }) || t2 && (t2.tagName === "INPUT" || t2.tagName === "TEXTAREA" || t2.isContentEditable)) return;
      let n2 = this.controller.getCanvas().getActiveObject();
      if (n2 && n2.isEditing) return;
      let r2 = e28.ctrlKey || e28.metaKey, i2 = e28.key.toLowerCase();
      if (r2) {
        if (i2 === "z") {
          e28.preventDefault(), e28.shiftKey ? this.controller.redo() : this.controller.undo();
          return;
        }
        if (i2 === "y") {
          e28.preventDefault(), this.controller.redo();
          return;
        }
        if (i2 === "c") {
          n2 && (e28.preventDefault(), this.controller.copy(n2));
          return;
        }
        if (i2 === "v") {
          e28.preventDefault(), this.controller.paste();
          return;
        }
        if (i2 === "d") {
          n2 && (e28.preventDefault(), this.controller.duplicateObject(n2));
          return;
        }
      }
      (e28.key === "Delete" || e28.key === "Backspace") && n2 && (e28.preventDefault(), this.controller.deleteObject(n2));
    };
  }
  static {
    this.styles = S2`
    :host {
      display: block;
      width: 100%;
      height: 100%;
      position: relative;
      background-color: transparent;
      overflow: hidden;
    }

    .canvas-wrapper {
      width: 100%;
      height: 100%;
      position: relative;
    }

    canvas {
      display: block;
    }
  `;
  }
  addImage(e27) {
    return __async(this, null, function* () {
      if (!this.controller) return;
      let t2 = yield this.controller.addImage(e27);
      return t2 && (this.setTool("selection"), this.dispatchEvent(new CustomEvent("tool-change", {
        detail: {
          tool: "selection"
        },
        bubbles: true,
        composed: true
      }))), t2;
    });
  }
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("tool-select", this.onToolSelectBound), window.addEventListener("keydown", this.handleKeyDown);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.removeEventListener("tool-select", this.onToolSelectBound), window.removeEventListener("keydown", this.handleKeyDown), this.resizeObserver?.disconnect(), this.controller?.destroy();
  }
  firstUpdated() {
    let e27 = this.renderRoot.querySelector("canvas");
    if (!e27) return;
    let t2 = this.getBoundingClientRect(), n2 = t2.width || this.width, r2 = t2.height || this.height;
    this.controller = new gr2({
      container: e27,
      width: n2,
      height: r2,
      defaultTool: this.activeTool,
      enableLocalStorage: this.enableLocalStorage,
      localStorageKey: this.localStorageKey,
      finite: this.finite,
      backgroundImage: this.backgroundImage || void 0,
      onChange: (e28) => {
        this.dispatchEvent(new CustomEvent("canvas-change", {
          detail: {
            dataUrl: e28
          },
          bubbles: true,
          composed: true
        }));
      }
    });
    let i2 = this.controller.getCanvas();
    i2.on("history:change", (e28) => {
      this.dispatchEvent(new CustomEvent("history-change", {
        detail: {
          canUndo: e28?.canUndo ?? this.controller?.canUndo() ?? false,
          canRedo: e28?.canRedo ?? this.controller?.canRedo() ?? false
        },
        bubbles: true,
        composed: true
      }));
    }), this.resizeObserver = new ResizeObserver((e28) => {
      for (let t3 of e28) {
        let {
          width: e29,
          height: n3
        } = t3.contentRect;
        if (e29 > 0 && n3 > 0 && this.controller) {
          let t4 = this.controller.getCanvas()?.getWidth(), r3 = this.controller.getCanvas()?.getHeight();
          (t4 !== Math.round(e29) || r3 !== Math.round(n3)) && this.controller.setDimensions(Math.round(e29), Math.round(n3));
        }
      }
    }), this.resizeObserver.observe(this), this.contextMenuEl = this.renderRoot.querySelector("whiteboard-context-menu"), i2.on("contextmenu", (e28) => {
      if (!this.enableContextMenu) return;
      let t3 = e28.e;
      if (!t3 || (t3.preventDefault(), t3.stopPropagation(), this.getTool() !== "selection")) return;
      let n3 = i2.getActiveObject(), r3 = n3 && (n3 === e28.target || n3.type === "activeSelection" && typeof n3.contains == "function" && n3.contains(e28.target));
      e28.target && e28.target.selectable !== false && !r3 && (i2.setActiveObject(e28.target), i2.requestRenderAll());
      let a2 = i2.getActiveObject(), o2 = this.buildContextMenuItems(a2);
      o2.length > 0 && this.contextMenuEl?.show(t3.clientX, t3.clientY, o2);
    });
  }
  buildContextMenuItems(e27) {
    if (!this.controller) return [];
    let t2 = [{
      id: "snap",
      label: "Snap",
      icon: "snap",
      action: () => {
        this.controller?.snapCanvas();
      }
    }, {
      id: "export-canvas",
      label: "Export Canvas",
      icon: "export",
      action: () => {
        this.controller?.exportCanvas();
      }
    }, {
      id: "import-canvas",
      label: "Import Canvas",
      icon: "import",
      action: () => {
        this.controller?.importCanvas();
      }
    }, {
      id: "divider-canvas",
      label: "",
      divider: true
    }, {
      id: "clear-canvas",
      label: "Clear Canvas",
      icon: "clear",
      danger: true,
      action: () => {
        this.controller?.clearCanvas();
      }
    }];
    return e27 ? [{
      id: "copy",
      label: "Copy",
      icon: "copy",
      shortcut: "Ctrl+C",
      action: () => {
        this.controller?.duplicateObject(e27);
      }
    }, {
      id: "delete",
      label: "Delete",
      icon: "delete",
      shortcut: "Del",
      danger: true,
      action: () => {
        this.controller?.deleteObject(e27);
      }
    }, {
      id: "divider-selection",
      label: "",
      divider: true
    }, ...t2] : t2;
  }
  updated(e27) {
    e27.has("activeTool") && this.controller && this.controller.getTool() !== this.activeTool && this.controller.setTool(this.activeTool), e27.has("enableLocalStorage") && this.controller && this.controller.setEnableLocalStorage(this.enableLocalStorage), e27.has("finite") && this.controller && this.controller.setFinite(this.finite), e27.has("backgroundImage") && this.controller && this.backgroundImage && this.controller.setBackgroundImage(this.backgroundImage);
  }
  setTool(e27) {
    this.activeTool !== e27 && (this.activeTool = e27, this.controller && this.controller.setTool(e27));
  }
  getTool() {
    return this.controller ? this.controller.getTool() : this.activeTool;
  }
  setDimensions(e27, t2) {
    this.controller && this.controller.setDimensions(e27, t2);
  }
  getController() {
    return this.controller;
  }
  getCanvas() {
    return this.controller?.getCanvas();
  }
  render() {
    return O2`
      <div class="canvas-wrapper">
        <canvas></canvas>
        <whiteboard-context-menu></whiteboard-context-menu>
      </div>
    `;
  }
};
q2([N2({
  type: Number
})], Y2.prototype, "width", void 0), q2([N2({
  type: Number
})], Y2.prototype, "height", void 0), q2([N2({
  type: String,
  attribute: "active-tool"
})], Y2.prototype, "activeTool", void 0), q2([N2({
  type: Boolean,
  attribute: "enable-context-menu"
})], Y2.prototype, "enableContextMenu", void 0), q2([N2({
  type: Boolean,
  attribute: "enable-shortcuts"
})], Y2.prototype, "enableShortcuts", void 0), q2([N2({
  type: Boolean,
  attribute: "enable-local-storage"
})], Y2.prototype, "enableLocalStorage", void 0), q2([N2({
  type: String,
  attribute: "local-storage-key"
})], Y2.prototype, "localStorageKey", void 0), q2([N2({
  type: Boolean,
  attribute: "finite"
})], Y2.prototype, "finite", void 0), q2([N2({
  type: String,
  attribute: "background-image"
})], Y2.prototype, "backgroundImage", void 0), Y2 = q2([$e2("whiteboard-element")], Y2);
var X2 = {
  lock: () => O2`
    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
    </svg>
  `,
  unlocked: () => O2`
    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
      <path d="M7 11V7a5 5 0 0 1 9.9-1"/>
    </svg>
  `,
  panzoom: () => O2`
    <svg viewBox="0 0 32 32" width="18" height="18" fill="currentColor">
      <path d="M31 8.5c0 0-2.53 5.333-3.215 8.062-0.896 3.57 0.13 6.268-1.172 9.73-2.25 4.060-2.402 4.717-10.613 4.708-3.009-0.003-11.626-2.297-11.626-2.297-1.188-0.305-3.373-0.125-3.373-1.453s1.554-2.296 2.936-2.3l5.439 0.478c1.322-0.083 2.705-0.856 2.747-2.585-0.022-2.558-0.275-4.522-1.573-6.6l-5.042-7.867c-0.301-0.626-0.373-1.694 0.499-2.171s1.862 0.232 2.2 0.849l5.631 7.66c0.602 0.559 1.671 0.667 1.58-0.524l-2.487-11.401c-0.155-0.81 0.256-1.791 1.194-1.791 1.231 0 1.987 0.47 1.963 1.213l2.734 11.249c0.214 0.547 0.972 0.475 1.176-0.031l0.779-10.939c0.040-0.349 0.495-0.957 1.369-0.831s1.377 1.063 1.285 1.424l-0.253 10.809c0.177 0.958 0.93 1.098 1.517 0.563l3.827-6.843c0.232-0.574 1.143-0.693 1.67-0.466 0.491 0.32 0.81 0.748 0.81 1.351v0z"/>
    </svg>
  `,
  selection: () => O2`
    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/>
      <path d="m13 13 6 6"/>
    </svg>
  `,
  shapes: () => O2`
    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1"/>
      <circle cx="17.5" cy="6.5" r="3.5"/>
      <path d="M6.5 14.5 L10 20.5 L3 20.5 Z"/>
      <path d="M17.5 14 L21 17.5 L17.5 21 L14 17.5 Z"/>
    </svg>
  `,
  rectangle: () => O2`
    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2"/>
    </svg>
  `,
  diamond: () => O2`
    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 2.5 21.5 12 12 21.5 2.5 12z"/>
    </svg>
  `,
  circle: () => O2`
    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="9"/>
    </svg>
  `,
  triangle: () => O2`
    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 3 L22 20 L2 20 Z"/>
    </svg>
  `,
  star: () => O2`
    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  `,
  arrow: () => O2`
    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 12h16"/>
      <path d="m13 5 7 7-7 7"/>
    </svg>
  `,
  line: () => O2`
    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 20 20 4"/>
    </svg>
  `,
  freedraw: () => O2`
    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 20h9"/>
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
      <path d="m15 5 3 3"/>
    </svg>
  `,
  text: () => O2`
    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 7V4h16v3"/>
      <path d="M9 20h6"/>
      <path d="M12 4v16"/>
    </svg>
  `,
  eraser: () => O2`
    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M7 21L2.7 16.7a2.4 2.4 0 0 1 0-3.4L13.3 2.7a2.4 2.4 0 0 1 3.4 0l4.6 4.6a2.4 2.4 0 0 1 0 3.4L10.7 21H7Z"/>
      <path d="M6 13.5l5.5 5.5"/>
      <path d="M17 21h5"/>
    </svg>
  `,
  "magic-eraser": () => O2`
    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="m14 7 3 3L7 20H4v-3L14 7Z"/>
      <path d="m9 12 3 3"/>
      <path d="M18 3v4"/>
      <path d="M16 5h4"/>
      <circle cx="20" cy="11" r="1" fill="currentColor"/>
    </svg>
  `,
  image: () => O2`
    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
      <circle cx="8.5" cy="8.5" r="1.5"/>
      <polyline points="21 15 16 10 5 21"/>
    </svg>
  `
};
var _r2 = ["rectangle", "diamond", "circle", "triangle", "star"];
var vr2 = [{
  id: "panzoom",
  label: "Pan / Zoom canvas",
  shortcut: "H",
  icon: "panzoom"
}, {
  id: "selection",
  label: "Selection",
  shortcut: "V",
  icon: "selection"
}, {
  id: "rectangle",
  label: "Rectangle",
  shortcut: "R",
  icon: "rectangle"
}, {
  id: "diamond",
  label: "Diamond",
  shortcut: "D",
  icon: "diamond"
}, {
  id: "circle",
  label: "Circle",
  shortcut: "O",
  icon: "circle"
}, {
  id: "triangle",
  label: "Triangle",
  shortcut: "G",
  icon: "triangle"
}, {
  id: "star",
  label: "Star",
  shortcut: "S",
  icon: "star"
}, {
  id: "arrow",
  label: "Arrow",
  shortcut: "A",
  icon: "arrow"
}, {
  id: "line",
  label: "Line",
  shortcut: "L",
  icon: "line"
}, {
  id: "freedraw",
  label: "Smooth Pen",
  shortcut: "P",
  icon: "freedraw"
}, {
  id: "text",
  label: "Text",
  shortcut: "T",
  icon: "text"
}, {
  id: "eraser",
  label: "Pixel Eraser",
  shortcut: "E",
  icon: "eraser"
}, {
  id: "magic-eraser",
  label: "Magic Eraser (Object Deletion)",
  shortcut: "M",
  icon: "magic-eraser"
}, {
  id: "image",
  label: "Insert Image",
  shortcut: "I",
  icon: "image"
}];
var Z2 = class extends M2 {
  constructor(...e27) {
    super(...e27), this.hide = false, this.activeTool = "selection", this.tools = vr2, this.enableShortcuts = true, this.activeShape = "rectangle", this.shapesMenuOpen = false, this.handleOutsideClick = (e28) => {
      e28.composedPath().includes(this) || (this.shapesMenuOpen = false);
    }, this.onExternalToolChange = (e28) => {
      e28.detail?.tool && (this.activeTool = e28.detail.tool, _r2.includes(e28.detail.tool) && (this.activeShape = e28.detail.tool));
    }, this.handleKeyDown = (e28) => {
      if (!this.enableShortcuts || this.hide) return;
      let t2 = document.activeElement;
      if (e28.composedPath().some((e29) => {
        let t3 = e29;
        return t3.tagName === "INPUT" || t3.tagName === "TEXTAREA" || t3.isContentEditable || t3.shadowRoot && t3.shadowRoot.activeElement?.tagName === "INPUT";
      }) || t2 && (t2.tagName === "INPUT" || t2.tagName === "TEXTAREA" || t2.isContentEditable) || e28.ctrlKey || e28.metaKey || e28.altKey) return;
      let n2 = e28.key.toLowerCase(), r2 = this.tools.find((e29) => e29.shortcut && e29.shortcut.toLowerCase() === n2);
      r2 && (e28.preventDefault(), this.handleToolClick(r2));
    };
  }
  static {
    this.styles = S2`
    :host {
      display: inline-flex;
      align-items: center;
      transition: opacity 0.2s ease, transform 0.2s ease;
      max-width: 95vw;
      box-sizing: border-box;
      position: relative;
      z-index: 100;
    }

    :host([hidden]),
    :host([hide]) {
      display: none !important;
    }

    .toolbar-container {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      padding: 4px;
      background: var(--wb-toolbar-bg, #ffffff);
      border: 1px solid var(--wb-toolbar-border, #e2e8f0);
      border-radius: 10px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05);
      user-select: none;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      overflow-x: auto;
      scrollbar-width: none;
      -webkit-overflow-scrolling: touch;
      max-width: 100%;
      box-sizing: border-box;
    }

    .toolbar-container::-webkit-scrollbar {
      display: none;
    }

    .tool-btn {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      flex-shrink: 0;
      border: none;
      background: transparent;
      border-radius: 8px;
      color: var(--wb-tool-color, #495057);
      cursor: pointer;
      transition: all 0.15s ease;
      padding: 0;
      touch-action: manipulation;
    }

    .tool-btn:hover {
      background-color: var(--wb-tool-hover-bg, #f1f3f5);
      color: #1a1a1a;
    }

    .tool-btn.active {
      background-color: var(--wb-tool-active-bg, #e0e7ff);
      color: var(--wb-tool-active-color, #4338ca);
    }

    .shortcut-badge {
      position: absolute;
      bottom: 2px;
      right: 3px;
      font-size: 8px;
      font-weight: 600;
      opacity: 0.6;
      line-height: 1;
    }

    .divider {
      width: 1px;
      height: 22px;
      background-color: #e5e7eb;
      margin: 0 4px;
      flex-shrink: 0;
    }

    /* Shapes dropdown wrapper & popover */
    .shapes-flyout-wrapper {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .shape-caret {
      position: absolute;
      bottom: 1px;
      right: 1px;
      width: 7px;
      height: 7px;
      color: currentColor;
      opacity: 0.7;
      pointer-events: none;
    }

    .shapes-popover {
      position: absolute;
      top: calc(100% + 8px);
      left: 50%;
      transform: translateX(-50%);
      background: var(--wb-toolbar-bg, #ffffff);
      border: 1px solid var(--wb-toolbar-border, #e2e8f0);
      border-radius: 10px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15), 0 2px 6px rgba(0, 0, 0, 0.05);
      padding: 5px;
      display: flex;
      align-items: center;
      gap: 4px;
      z-index: 250;
      animation: popShapes 0.16s cubic-bezier(0.16, 1, 0.3, 1);
    }

    @keyframes popShapes {
      from {
        opacity: 0;
        transform: translate(-50%, -6px) scale(0.96);
      }
      to {
        opacity: 1;
        transform: translate(-50%, 0) scale(1);
      }
    }

    .shapes-popover .tool-btn {
      width: 34px;
      height: 34px;
    }

    /* Mobile view: fits width like Excalidraw, shapes grouped into single menu icon */
    @media (max-width: 768px) {
      :host {
        display: flex;
        width: 100%;
        max-width: 100%;
        padding: 0;
        justify-content: center;
        box-sizing: border-box;
      }

      .toolbar-container {
        width: 100%;
        max-width: 100%;
        display: flex;
        justify-content: space-between;
        padding: 4px 6px;
        gap: 0;
        border-radius: 12px;
        overflow-x: visible;
        box-sizing: border-box;
      }

      .tool-btn {
        width: 32px;
        height: 32px;
        flex: 1 1 0px;
        min-width: 28px;
        max-width: 36px;
        border-radius: 6px;
      }

      .tool-btn svg {
        width: 16px;
        height: 16px;
      }

      /* Hide individual shape tools on mobile — handled via .shapes-flyout-wrapper */
      .desktop-only-shape {
        display: none !important;
      }

      .mobile-shapes-trigger {
        display: inline-flex !important;
      }

      .shortcut-badge {
        display: none;
      }

      .shapes-popover {
        position: fixed;
        bottom: 108px;
        top: auto;
        left: 50%;
        transform: translateX(-50%);
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.2);
      }
    }

    @media (min-width: 769px) {
      .mobile-shapes-trigger {
        display: none !important;
      }
    }
  `;
  }
  connectedCallback() {
    super.connectedCallback(), window.addEventListener("keydown", this.handleKeyDown), window.addEventListener("click", this.handleOutsideClick), window.addEventListener("tool-change", this.onExternalToolChange);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), window.removeEventListener("keydown", this.handleKeyDown), window.removeEventListener("click", this.handleOutsideClick), window.removeEventListener("tool-change", this.onExternalToolChange);
  }
  handleToolClick(e27) {
    this.activeTool = e27.id, _r2.includes(e27.id) && (this.activeShape = e27.id), this.shapesMenuOpen = false, this.dispatchEvent(new CustomEvent("tool-select", {
      detail: {
        tool: e27.id
      },
      bubbles: true,
      composed: true
    }));
  }
  toggleShapesMenu(e27) {
    e27.stopPropagation(), this.shapesMenuOpen = !this.shapesMenuOpen;
  }
  render() {
    if (this.hide) return O2``;
    let e27 = this.tools.filter((e28) => _r2.includes(e28.id)), t2 = _r2.includes(this.activeTool), n2 = X2.shapes;
    return O2`
      <div class="toolbar-container" role="toolbar" aria-label="Whiteboard tools">
        ${this.tools.map((r2) => {
      let i2 = _r2.includes(r2.id), a2 = i2 && e27.length > 0 && e27[0].id === r2.id, o2 = this.activeTool === r2.id, s2 = X2[r2.icon] || X2.selection;
      return O2`
            ${a2 ? O2`
                  <div class="shapes-flyout-wrapper mobile-shapes-trigger">
                    <button
                      type="button"
                      class="tool-btn ${t2 ? "active" : ""}"
                      title="Shapes Menu"
                      aria-label="Shapes Menu"
                      aria-haspopup="true"
                      aria-expanded="${this.shapesMenuOpen}"
                      @click=${(e28) => this.toggleShapesMenu(e28)}
                    >
                      ${n2 ? n2() : X2.rectangle ? X2.rectangle() : ""}
                    </button>

                    ${this.shapesMenuOpen ? O2`
                          <div class="shapes-popover" role="menu">
                            ${e27.map((e28) => {
        let t3 = this.activeTool === e28.id, n3 = X2[e28.icon] || X2.rectangle;
        return O2`
                                <button
                                  type="button"
                                  class="tool-btn ${t3 ? "active" : ""}"
                                  title="${e28.label}"
                                  @click=${() => this.handleToolClick(e28)}
                                >
                                  ${n3 ? n3() : ""}
                                </button>
                              `;
      })}
                          </div>
                        ` : ""}
                  </div>
                ` : ""}

            <button
              type="button"
              class="tool-btn ${i2 ? "desktop-only-shape" : ""} ${o2 ? "active" : ""}"
              title="${r2.label}${r2.shortcut ? ` — ${r2.shortcut}` : ""}"
              aria-pressed="${o2}"
              @click=${() => this.handleToolClick(r2)}
            >
              ${s2 ? s2() : ""}
              ${r2.shortcut ? O2`<span class="shortcut-badge">${r2.shortcut}</span>` : ""}
            </button>
          `;
    })}
      </div>
    `;
  }
};
q2([N2({
  type: Boolean,
  reflect: true
})], Z2.prototype, "hide", void 0), q2([N2({
  type: String
})], Z2.prototype, "activeTool", void 0), q2([N2({
  type: Array
})], Z2.prototype, "tools", void 0), q2([N2({
  type: Boolean,
  attribute: "enable-shortcuts"
})], Z2.prototype, "enableShortcuts", void 0), q2([N2({
  type: String
})], Z2.prototype, "activeShape", void 0), q2([nt2()], Z2.prototype, "shapesMenuOpen", void 0), Z2 = q2([$e2("whiteboard-toolbar")], Z2);
var yr2 = ["#212121", "#c62828", "#2e7d32", "#1565c0", "#ef6c00", "#6a1b9a", "#00838f", "#455a64"];
var br2 = "#212121.#424242.#616161.#757575.#9e9e9e.#ffffff.#b71c1c.#c62828.#d32f2f.#f44336.#e57373.#ef5350.#4a148c.#6a1b9a.#7b1fa2.#9c27b0.#ba68c8.#ab47bc.#311b92.#4527a0.#512da8.#673ab7.#9575cd.#7e57c2.#0d47a1.#1565c0.#1976d2.#2196f3.#64b5f6.#42a5f5.#006064.#00838f.#0097a7.#00bcd4.#4dd0e1.#26c6da.#004d40.#00695c.#00796b.#009688.#4db6ac.#26a69a.#1b5e20.#2e7d32.#388e3c.#4caf50.#81c784.#66bb6a.#e65100.#ef6c00.#f57c00.#ff9800.#ffb74d.#ffa726.#bf360c.#d84315.#e64a19.#ff5722.#ff8a65.#ff7043".split(".");
var xr2 = ["transparent", "#ffebee", "#e8f5e9", "#e3f2fd", "#fff8e1", "#fff3e0", "#f3e5f5", "#f5f5f5"];
var Sr2 = "transparent.#ffffff.#fafafa.#f5f5f5.#eeeeee.#e0e0e0.#ffebee.#ffcdd2.#fce4ec.#f8bbd0.#f3e5f5.#e1bee7.#ede7f6.#d1c4e9.#e8eaf6.#c5cae9.#e3f2fd.#bbdefb.#e0f7fa.#b2ebf2.#e0f2f1.#b2dfdb.#e8f5e9.#c8e6c9.#f1f8e9.#dcedc8.#f9fbe7.#f0f4c3.#fffde7.#fff9c4.#fff8e1.#ffecb3.#fff3e0.#ffe0b2.#fbe9e7.#ffccbc".split(".");
var Cr2 = ["#1e1e1e", "#e03131", "#2f9e44", "#1971c2", "#f08c00", "#9c36b5", "#0c8599", "#868e96"];
var wr2 = ["transparent", "#ffc9c9", "#b2f2bb", "#a5d8ff", "#ffec99", "#ffd8a8", "#eebefa", "#ced4da"];
var Tr2 = "#1e1e1e.#343a40.#495057.#868e96.#ced4da.#ffffff.#c92a2a.#e03131.#ff6b6b.#a61e4d.#c2255c.#f06595.#862e9c.#9c36b5.#cc5de8.#5f3dc4.#6741d9.#845ef7.#364fc7.#3b5bdb.#5c7cfa.#1864ab.#1971c2.#339af0.#0b7285.#0c8599.#22b8cf.#087f5b.#099268.#20c997.#2b8a3e.#2f9e44.#51cf66.#5c940d.#82c91e.#94d82d.#e67700.#f08c00.#ffd43b.#d9480f.#f76707.#ff922b".split(".");
var Er2 = "transparent.#f8f9fa.#e9ecef.#dee2e6.#ced4da.#ffffff.#ffe3e3.#ffc9c9.#ffa8a8.#ffdeeb.#fcc2d7.#faa2c1.#f3d9fa.#eebefa.#e599f7.#e5dbff.#d0bfff.#b197fc.#dbe4ff.#bac8ff.#91a7ff.#d0ebff.#a5d8ff.#74c0fc.#c5f6fa.#99e9f2.#66d9e8.#c3fae8.#96f2d7.#63e6be.#d3f9d8.#b2f2bb.#8ce99a.#e9fac8.#d8f5a2.#c0eb75.#fff3bf.#ffec99.#ffe066.#ffe8cc.#ffd8a8.#ffc078".split(".");
var Dr2 = yr2;
var Or2 = xr2;
var kr2 = br2;
var Ar2 = Sr2;
var jr2 = yr2;
var Mr2 = [{
  name: "Sans",
  family: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
}, {
  name: "Handdrawn",
  family: '"Comic Sans MS", "Caveat", cursive, sans-serif'
}, {
  name: "Serif",
  family: 'Georgia, Cambria, "Times New Roman", serif'
}, {
  name: "Mono",
  family: 'ui-monospace, "Cascadia Code", Menlo, monospace'
}];
var Q2 = class extends M2 {
  constructor(...e27) {
    super(...e27), this.color = "#212121", this.fill = "transparent", this.strokeWidth = 5, this.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', this.colorTheme = "material", this.palette = Dr2, this.bgPalette = Or2, this.fullPalette = kr2, this.fullBgPalette = Ar2, this.fonts = Mr2, this.isOpen = true, this.strokePopoverOpen = false, this.bgPopoverOpen = false, this.handleOutsideClick = (e28) => {
      e28.composedPath().includes(this) || (this.strokePopoverOpen = false, this.bgPopoverOpen = false);
    };
  }
  static {
    this.styles = S2`
    :host {
      display: inline-block;
      position: relative;
      font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif;
      -webkit-font-smoothing: antialiased;
      user-select: none;
      z-index: 100;
    }

    /* Cute frosted glass trigger */
    .menu-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 34px;
      height: 34px;
      background: rgba(255, 255, 255, 0.9);
      backdrop-filter: blur(20px) saturate(180%);
      -webkit-backdrop-filter: blur(20px) saturate(180%);
      border: 1px solid rgba(0, 0, 0, 0.08);
      border-radius: 9px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
      cursor: pointer;
      color: #3a3a3c;
      transition: all 0.16s ease;
      outline: none;
      padding: 0;
    }

    .menu-btn:hover {
      background: #ffffff;
      color: #000000;
      transform: translateY(-0.5px);
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
    }

    .menu-btn.open {
      background: #ffffff;
      color: #007aff;
      border-color: rgba(0, 122, 255, 0.35);
      box-shadow: 0 0 0 2.5px rgba(0, 122, 255, 0.15);
    }

    .hamburger-icon {
      width: 15px;
      height: 15px;
      stroke-width: 2.2;
    }

    /* Cute, petite floating inspector card */
    .style-panel {
      position: absolute;
      top: calc(100% + 6px);
      left: 0;
      width: 220px;
      background: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(25px) saturate(180%);
      -webkit-backdrop-filter: blur(25px) saturate(180%);
      border: 1px solid rgba(0, 0, 0, 0.08);
      border-radius: 12px;
      box-shadow: 
        0 10px 24px -3px rgba(0, 0, 0, 0.12),
        0 2px 6px rgba(0, 0, 0, 0.04);
      padding: 8px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      animation: popCute 0.18s cubic-bezier(0.16, 1, 0.3, 1);
    }

    @keyframes popCute {
      from {
        opacity: 0;
        transform: translateY(-4px) scale(0.96);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    .section-title {
      font-size: 9.5px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #8e8e93;
      margin-bottom: 3px;
    }

    /* 9-item grid: 8 preset swatches + 1 custom popup trigger */
    .swatch-grid {
      display: grid;
      grid-template-columns: repeat(9, 1fr);
      gap: 3px;
    }

    .swatch-btn {
      width: 20px;
      height: 20px;
      border-radius: 4px;
      border: 1px solid rgba(0, 0, 0, 0.15);
      cursor: pointer;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.14s ease;
      position: relative;
    }

    .swatch-btn:hover {
      transform: translateY(-1px);
    }

    .swatch-btn.active {
      box-shadow: 0 0 0 2px #FFFFFF, 0 0 0 3.5px #4F46E5;
      z-index: 2;
    }

    .swatch-btn.transparent-swatch {
      background:
        linear-gradient(45deg, #e0e0e0 25%, transparent 25%),
        linear-gradient(-45deg, #e0e0e0 25%, transparent 25%),
        linear-gradient(45deg, transparent 75%, #e0e0e0 75%),
        linear-gradient(-45deg, transparent 75%, #e0e0e0 75%);
      background-size: 6px 6px;
      background-position: 0 0, 0 3px, 3px -3px, -3px 0px;
    }

    .swatch-btn svg {
      display: none;
    }

    /* 9th Custom Palette Trigger Swatch */
    .palette-trigger-btn {
      position: relative;
    }

    .palette-trigger-btn .custom-color-indicator {
      width: 100%;
      height: 100%;
      border-radius: 3px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    /* Popup Popover for Full Palette */
    .palette-popover {
      position: absolute;
      left: calc(100% + 8px);
      top: 0;
      width: 196px;
      background: #ffffff;
      border: 1px solid rgba(0, 0, 0, 0.12);
      border-radius: 10px;
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.15), 0 4px 10px rgba(0, 0, 0, 0.06);
      padding: 10px;
      z-index: 200;
      display: flex;
      flex-direction: column;
      gap: 8px;
      animation: popCute 0.15s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .popover-grid {
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 4px;
    }

    .popover-grid .swatch-btn {
      width: 24px;
      height: 24px;
      border-radius: 4px;
    }

    .popover-hex-row {
      display: flex;
      align-items: center;
      gap: 6px;
      padding-top: 6px;
      border-top: 1px solid #f1f3f5;
    }

    .hex-input-group {
      display: flex;
      align-items: center;
      flex: 1;
      height: 26px;
      background: #f8f9fa;
      border: 1px solid #ced4da;
      border-radius: 6px;
      padding: 0 6px;
      font-size: 11px;
      font-family: ui-monospace, Menlo, monospace;
      color: #343a40;
    }

    .hex-input-group span {
      color: #868e96;
      margin-right: 2px;
    }

    .hex-input-group input {
      border: none;
      background: transparent;
      outline: none;
      width: 100%;
      font-family: inherit;
      font-size: inherit;
      color: inherit;
      text-transform: uppercase;
    }

    .native-color-label {
      position: relative;
      width: 26px;
      height: 26px;
      border-radius: 6px;
      border: 1px solid rgba(0, 0, 0, 0.15);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      overflow: hidden;
      background: conic-gradient(from 180deg at 50% 50%, #FF0000 0deg, #FFFF00 60deg, #00FF00 120deg, #00FFFF 180deg, #0000FF 240deg, #FF00FF 300deg, #FF0000 360deg);
    }

    .native-color-label input[type='color'] {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      opacity: 0;
      cursor: pointer;
    }

    /* Segmented Control for Stroke Width */
    .segmented-control {
      display: flex;
      background: rgba(118, 118, 128, 0.12);
      border-radius: 7px;
      padding: 2px;
      gap: 2px;
    }

    .segment-btn {
      flex: 1;
      height: 22px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      padding: 0;
      transition: all 0.15s ease;
      color: #636366;
    }

    .segment-btn.active {
      background: #ffffff;
      color: #000000;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
    }

    .stroke-dot {
      background: currentColor;
      border-radius: 50%;
    }

    /* Cupertino select */
    .select-wrapper {
      position: relative;
    }

    .mac-select {
      width: 100%;
      height: 24px;
      padding: 0 18px 0 6px;
      border: 1px solid rgba(0, 0, 0, 0.1);
      border-radius: 6px;
      background: #ffffff;
      font-size: 11px;
      font-weight: 500;
      color: #1d1d1f;
      cursor: pointer;
      outline: none;
      appearance: none;
      -webkit-appearance: none;
    }

    .select-chevron {
      position: absolute;
      right: 6px;
      top: 50%;
      transform: translateY(-50%);
      pointer-events: none;
      width: 10px;
      height: 10px;
      color: #8e8e93;
    }
    @media (max-width: 768px) {
      .style-panel {
        max-width: calc(100vw - 24px);
        box-sizing: border-box;
      }

      .palette-popover {
        left: 0;
        top: calc(100% + 6px);
        max-width: calc(100vw - 32px);
      }
    }
  `;
  }
  toggleMenu(e27) {
    e27.stopPropagation(), this.isOpen = !this.isOpen, this.isOpen || (this.strokePopoverOpen = false, this.bgPopoverOpen = false);
  }
  toggleStrokePopover(e27) {
    e27.stopPropagation(), this.strokePopoverOpen = !this.strokePopoverOpen, this.bgPopoverOpen = false;
  }
  toggleBgPopover(e27) {
    e27.stopPropagation(), this.bgPopoverOpen = !this.bgPopoverOpen, this.strokePopoverOpen = false;
  }
  selectColor(e27) {
    this.color = e27, this.strokePopoverOpen = false, this.dispatchStyleChange();
  }
  selectFill(e27) {
    this.fill = e27, this.bgPopoverOpen = false, this.dispatchStyleChange();
  }
  handleCustomStrokeColor(e27) {
    let t2 = e27.target.value;
    this.color = t2, this.dispatchStyleChange();
  }
  handleCustomFillColor(e27) {
    let t2 = e27.target.value;
    this.fill = t2, this.dispatchStyleChange();
  }
  handleHexStrokeInput(e27) {
    let t2 = e27.target.value.trim().replace(/^#/, "");
    t2.length === 6 && /^[0-9A-Fa-f]{6}$/.test(t2) && (this.color = `#${t2}`, this.dispatchStyleChange());
  }
  handleHexFillInput(e27) {
    let t2 = e27.target.value.trim().replace(/^#/, "");
    t2.length === 6 && /^[0-9A-Fa-f]{6}$/.test(t2) && (this.fill = `#${t2}`, this.dispatchStyleChange());
  }
  connectedCallback() {
    super.connectedCallback(), window.addEventListener("click", this.handleOutsideClick);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), window.removeEventListener("click", this.handleOutsideClick);
  }
  updated(e27) {
    e27.has("colorTheme") && this.applyTheme(this.colorTheme);
  }
  applyTheme(e27) {
    e27 === "material" ? (this.palette = yr2, this.bgPalette = xr2, this.fullPalette = br2, this.fullBgPalette = Sr2, this.palette.includes(this.color) || (this.color = yr2[0])) : e27 === "sketch" && (this.palette = Cr2, this.bgPalette = wr2, this.fullPalette = Tr2, this.fullBgPalette = Er2, this.palette.includes(this.color) || (this.color = Cr2[0])), this.dispatchStyleChange();
  }
  handleStrokeChange(e27) {
    this.strokeWidth = e27, this.dispatchStyleChange();
  }
  handleFontChange(e27) {
    let t2 = e27.target.value;
    this.fontFamily = t2, this.dispatchStyleChange();
  }
  dispatchStyleChange() {
    let e27 = {
      color: this.color,
      fill: this.fill,
      strokeWidth: this.strokeWidth,
      fontFamily: this.fontFamily
    };
    this.dispatchEvent(new CustomEvent("style-change", {
      detail: e27,
      bubbles: true,
      composed: true
    }));
  }
  render() {
    return O2`
      <!-- Cute macOS menu button -->
      <button
        class="menu-btn ${this.isOpen ? "open" : ""}"
        @click=${this.toggleMenu}
        title="Toggle Style Panel"
        aria-expanded="${this.isOpen}"
      >
        <svg class="hamburger-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
          <line x1="4" y1="12" x2="20" y2="12"></line>
          <line x1="4" y1="6.5" x2="20" y2="6.5"></line>
          <line x1="4" y1="17.5" x2="20" y2="17.5"></line>
        </svg>
      </button>

      <!-- Small, cute, compact inspector panel -->
      ${this.isOpen ? O2`
            <div class="style-panel" @click=${(e27) => e27.stopPropagation()}>
              <!-- 8 Official Palette Swatches + 1 Custom Palette Trigger -->
              <div style="position: relative;">
                <div class="section-title">Color</div>
                <div class="swatch-grid">
                  ${this.palette.map((e27) => {
      let t2 = e27.toLowerCase() === this.color.toLowerCase(), n2 = e27.toLowerCase() === "#ffffff";
      return O2`
                      <button
                        class="swatch-btn ${t2 ? "active" : ""}"
                        style="background: ${e27};"
                        @click=${() => this.selectColor(e27)}
                        title="${e27}"
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="${n2 ? "#000000" : "#ffffff"}">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                      </button>
                    `;
    })}
                  <!-- 9th Custom Palette Trigger Square (shows current stroke color) -->
                  <button
                    class="swatch-btn palette-trigger-btn ${this.palette.some((e27) => e27.toLowerCase() === this.color.toLowerCase()) ? "" : "active"}"
                    @click=${this.toggleStrokePopover}
                    title="More Colors (${this.color})"
                  >
                    <span
                      class="custom-color-indicator"
                      style="background-color: ${this.color};"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="${this.color.toLowerCase() === "#ffffff" ? "#000000" : "#ffffff"}">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </span>
                  </button>
                </div>

                <!-- Extended Stroke Palette Popover -->
                ${this.strokePopoverOpen ? O2`
                      <div class="palette-popover" @click=${(e27) => e27.stopPropagation()}>
                        <div class="popover-grid">
                          ${this.fullPalette.map((e27) => {
      let t2 = e27.toLowerCase() === this.color.toLowerCase(), n2 = e27.toLowerCase() === "#ffffff";
      return O2`
                              <button
                                class="swatch-btn ${t2 ? "active" : ""}"
                                style="background: ${e27};"
                                @click=${() => this.selectColor(e27)}
                                title="${e27}"
                              >
                                <svg viewBox="0 0 24 24" fill="none" stroke="${n2 ? "#000000" : "#ffffff"}">
                                  <polyline points="20 6 9 17 4 12"/>
                                </svg>
                              </button>
                            `;
    })}
                        </div>
                        <div class="popover-hex-row">
                          <div class="hex-input-group">
                            <span>#</span>
                            <input
                              type="text"
                              maxlength="6"
                              .value="${this.color.replace("#", "")}"
                              @input=${this.handleHexStrokeInput}
                              @change=${this.handleHexStrokeInput}
                              placeholder="1E1E1E"
                            />
                          </div>
                          <label class="native-color-label" title="Custom color picker">
                            <input
                              type="color"
                              .value="${this.color.startsWith("#") && this.color.length === 7 ? this.color : "#1e1e1e"}"
                              @input=${this.handleCustomStrokeColor}
                            />
                          </label>
                        </div>
                      </div>
                    ` : ""}
              </div>

              <!-- Background / Fill Color (Shapes) -->
              <div style="position: relative;">
                <div class="section-title">Background</div>
                <div class="swatch-grid">
                  ${this.bgPalette.map((e27) => {
      let t2 = e27.toLowerCase() === this.fill.toLowerCase(), n2 = e27 === "transparent", r2 = n2 || e27.toLowerCase() === "#ffffff" || e27.toLowerCase() === "#f8f9fa";
      return O2`
                      <button
                        class="swatch-btn ${t2 ? "active" : ""} ${n2 ? "transparent-swatch" : ""}"
                        style="${n2 ? "" : `background: ${e27};`}"
                        @click=${() => this.selectFill(e27)}
                        title="${n2 ? "Transparent" : e27}"
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="${r2 ? "#000000" : "#ffffff"}">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                      </button>
                    `;
    })}
                  <!-- 9th Custom Palette Trigger Square (shows current fill color) -->
                  <button
                    class="swatch-btn palette-trigger-btn ${this.bgPalette.some((e27) => e27.toLowerCase() === this.fill.toLowerCase()) ? "" : "active"} ${this.fill === "transparent" ? "transparent-swatch" : ""}"
                    @click=${this.toggleBgPopover}
                    title="More Colors (${this.fill})"
                  >
                    <span
                      class="custom-color-indicator ${this.fill === "transparent" ? "transparent-swatch" : ""}"
                      style="${this.fill === "transparent" ? "" : `background-color: ${this.fill};`}"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="${this.fill === "transparent" || this.fill.toLowerCase() === "#ffffff" ? "#000000" : "#ffffff"}">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </span>
                  </button>
                </div>

                <!-- Extended Background Palette Popover -->
                ${this.bgPopoverOpen ? O2`
                      <div class="palette-popover" @click=${(e27) => e27.stopPropagation()}>
                        <div class="popover-grid">
                          ${this.fullBgPalette.map((e27) => {
      let t2 = e27.toLowerCase() === this.fill.toLowerCase(), n2 = e27 === "transparent", r2 = n2 || e27.toLowerCase() === "#ffffff" || e27.toLowerCase() === "#f8f9fa";
      return O2`
                              <button
                                class="swatch-btn ${t2 ? "active" : ""} ${n2 ? "transparent-swatch" : ""}"
                                style="${n2 ? "" : `background: ${e27};`}"
                                @click=${() => this.selectFill(e27)}
                                title="${n2 ? "Transparent" : e27}"
                              >
                                <svg viewBox="0 0 24 24" fill="none" stroke="${r2 ? "#000000" : "#ffffff"}">
                                  <polyline points="20 6 9 17 4 12"/>
                                </svg>
                              </button>
                            `;
    })}
                        </div>
                        <div class="popover-hex-row">
                          <div class="hex-input-group">
                            <span>#</span>
                            <input
                              type="text"
                              maxlength="6"
                              .value="${this.fill === "transparent" ? "" : this.fill.replace("#", "")}"
                              @input=${this.handleHexFillInput}
                              @change=${this.handleHexFillInput}
                              placeholder="HEX"
                            />
                          </div>
                          <label class="native-color-label" title="Custom color picker">
                            <input
                              type="color"
                              .value="${this.fill.startsWith("#") && this.fill.length === 7 ? this.fill : "#ffffff"}"
                              @input=${this.handleCustomFillColor}
                            />
                          </label>
                        </div>
                      </div>
                    ` : ""}
              </div>

              <!-- Stroke Width (Small Segmented Control) -->
              <div>
                <div class="section-title">Stroke</div>
                <div class="segmented-control">
                  ${[{
      size: 5,
      dot: 4
    }, {
      size: 10,
      dot: 6
    }, {
      size: 15,
      dot: 8
    }, {
      size: 20,
      dot: 10
    }].map((e27) => O2`
                      <button
                        class="segment-btn ${this.strokeWidth === e27.size ? "active" : ""}"
                        @click=${() => this.handleStrokeChange(e27.size)}
                        title="${e27.size}px"
                      >
                        <span class="stroke-dot" style="width: ${e27.dot}px; height: ${e27.dot}px;"></span>
                      </button>
                    `)}
                </div>
              </div>

              <!-- Font Family -->
              <div>
                <div class="section-title">Font</div>
                <div class="select-wrapper">
                  <select class="mac-select" @change=${this.handleFontChange}>
                    ${this.fonts.map((e27) => O2`
                        <option
                          value="${e27.family}"
                          ?selected=${e27.family === this.fontFamily}
                          style="font-family: ${e27.family};"
                        >
                          ${e27.name}
                        </option>
                      `)}
                  </select>
                  <svg class="select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </div>
              </div>
            </div>
          ` : ""}
    `;
  }
};
q2([N2({
  type: String
})], Q2.prototype, "color", void 0), q2([N2({
  type: String
})], Q2.prototype, "fill", void 0), q2([N2({
  type: Number
})], Q2.prototype, "strokeWidth", void 0), q2([N2({
  type: String
})], Q2.prototype, "fontFamily", void 0), q2([N2({
  type: String,
  attribute: "color-theme"
})], Q2.prototype, "colorTheme", void 0), q2([N2({
  type: Array
})], Q2.prototype, "palette", void 0), q2([N2({
  type: Array
})], Q2.prototype, "bgPalette", void 0), q2([N2({
  type: Array
})], Q2.prototype, "fullPalette", void 0), q2([N2({
  type: Array
})], Q2.prototype, "fullBgPalette", void 0), q2([N2({
  type: Array
})], Q2.prototype, "fonts", void 0), q2([N2({
  type: Boolean,
  reflect: true
})], Q2.prototype, "isOpen", void 0), q2([N2({
  type: Boolean
})], Q2.prototype, "strokePopoverOpen", void 0), q2([N2({
  type: Boolean
})], Q2.prototype, "bgPopoverOpen", void 0), Q2 = q2([$e2("whiteboard-stylebar")], Q2);
var $2 = class extends M2 {
  constructor(...e27) {
    super(...e27), this.canUndo = false, this.canRedo = false, this.zoom = 1, this.onHistoryChange = (e28) => {
      this.canUndo = e28.canUndo, this.canRedo = e28.canRedo;
    }, this.onZoomChange = (e28) => {
      this.zoom = e28.zoom;
    };
  }
  static {
    this.styles = S2`
    :host {
      display: inline-flex;
      align-items: center;
      user-select: none;
      font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif;
      -webkit-font-smoothing: antialiased;
      z-index: 100;
    }

    .control-container {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      padding: 3px 5px;
      background: rgba(255, 255, 255, 0.9);
      backdrop-filter: blur(20px) saturate(180%);
      -webkit-backdrop-filter: blur(20px) saturate(180%);
      border: 1px solid rgba(0, 0, 0, 0.08);
      border-radius: 9px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06), 0 4px 12px rgba(0, 0, 0, 0.04);
    }

    .ctrl-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 28px;
      height: 28px;
      padding: 0 5px;
      background: transparent;
      border: none;
      border-radius: 6px;
      color: #3a3a3c;
      cursor: pointer;
      font-size: 11.5px;
      font-weight: 500;
      transition: all 0.14s ease;
      outline: none;
    }

    .ctrl-btn:hover:not(:disabled) {
      background: #f1f3f5;
      color: #000000;
    }

    .ctrl-btn:active:not(:disabled) {
      transform: scale(0.96);
    }

    .ctrl-btn:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }

    .ctrl-icon {
      width: 14px;
      height: 14px;
      stroke-width: 2.2;
    }

    .divider {
      width: 1px;
      height: 16px;
      background: rgba(0, 0, 0, 0.08);
      margin: 0 2px;
    }

    .zoom-indicator {
      font-size: 11px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      color: #48484a;
      min-width: 38px;
      text-align: center;
      cursor: pointer;
      padding: 0 4px;
      border-radius: 4px;
      height: 28px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      border: none;
    }

    .zoom-indicator:hover {
      background: #f1f3f5;
      color: #000000;
    }
  `;
  }
  connectedCallback() {
    super.connectedCallback(), this.bindController();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.unbindController();
  }
  updated(e27) {
    e27.has("controller") && (this.unbindController(), this.bindController());
  }
  bindController() {
    if (!this.controller) return;
    let e27 = this.controller.getCanvas();
    e27 && (this.canUndo = this.controller.canUndo(), this.canRedo = this.controller.canRedo(), this.zoom = this.controller.getZoom(), e27.on("history:change", this.onHistoryChange), e27.on("zoom:change", this.onZoomChange));
  }
  unbindController() {
    if (!this.controller) return;
    let e27 = this.controller.getCanvas();
    e27 && (e27.off("history:change", this.onHistoryChange), e27.off("zoom:change", this.onZoomChange));
  }
  handleUndo() {
    this.controller && this.controller.undo(), this.dispatchEvent(new CustomEvent("undo", {
      bubbles: true,
      composed: true
    }));
  }
  handleRedo() {
    this.controller && this.controller.redo(), this.dispatchEvent(new CustomEvent("redo", {
      bubbles: true,
      composed: true
    }));
  }
  handleZoomOut() {
    this.controller && (this.controller.zoomOut(), this.zoom = this.controller.getZoom()), this.dispatchEvent(new CustomEvent("zoom-out", {
      detail: {
        zoom: this.zoom
      },
      bubbles: true,
      composed: true
    }));
  }
  handleZoomIn() {
    this.controller && (this.controller.zoomIn(), this.zoom = this.controller.getZoom()), this.dispatchEvent(new CustomEvent("zoom-in", {
      detail: {
        zoom: this.zoom
      },
      bubbles: true,
      composed: true
    }));
  }
  handleResetZoom() {
    this.controller && (this.controller.resetZoom(), this.zoom = 1), this.dispatchEvent(new CustomEvent("zoom-reset", {
      bubbles: true,
      composed: true
    }));
  }
  render() {
    let e27 = Math.round(this.zoom * 100);
    return O2`
      <div class="control-container" role="toolbar" aria-label="Canvas controls">
        <!-- Undo Button -->
        <button
          class="ctrl-btn"
          ?disabled=${!this.canUndo}
          @click=${this.handleUndo}
          title="Undo (Ctrl+Z)"
          aria-label="Undo"
        >
          <svg class="ctrl-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 7v6h6"/>
            <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>
          </svg>
        </button>

        <!-- Redo Button -->
        <button
          class="ctrl-btn"
          ?disabled=${!this.canRedo}
          @click=${this.handleRedo}
          title="Redo (Ctrl+Y)"
          aria-label="Redo"
        >
          <svg class="ctrl-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 7v6h-6"/>
            <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7"/>
          </svg>
        </button>

        <div class="divider"></div>

        <!-- Zoom Out Button -->
        <button
          class="ctrl-btn"
          @click=${this.handleZoomOut}
          title="Zoom Out (-)"
          aria-label="Zoom out"
        >
          <svg class="ctrl-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </button>

        <!-- Zoom Percent Display / Reset Button -->
        <button
          class="zoom-indicator"
          @click=${this.handleResetZoom}
          title="Reset Zoom to 100%"
          aria-label="Reset zoom"
        >
          ${e27}%
        </button>

        <!-- Zoom In Button -->
        <button
          class="ctrl-btn"
          @click=${this.handleZoomIn}
          title="Zoom In (+)"
          aria-label="Zoom in"
        >
          <svg class="ctrl-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </button>
      </div>
    `;
  }
};
q2([N2({
  type: Boolean
})], $2.prototype, "canUndo", void 0), q2([N2({
  type: Boolean
})], $2.prototype, "canRedo", void 0), q2([N2({
  type: Number
})], $2.prototype, "zoom", void 0), q2([N2({
  attribute: false
})], $2.prototype, "controller", void 0), $2 = q2([$e2("whiteboard-control-panel")], $2);
export {
  Tt2 as ArrowBrush,
  Or2 as BACKGROUND_COLORS,
  I2 as BaseShapeBrush,
  F2 as CURSOR_MAP,
  Ct2 as CircleBrush,
  Mr2 as DEFAULT_FONTS,
  ft2 as DEFAULT_SELECTOR_CONFIG,
  jr2 as DEFAULT_STYLE_PALETTE,
  vr2 as DEFAULT_TOOLBAR_ITEMS,
  Dt2 as DIAMOND_PATH,
  Ot2 as DiamondBrush,
  Ar2 as FULL_BACKGROUND_PALETTE,
  Sr2 as FULL_MATERIAL_BACKGROUND_PALETTE,
  br2 as FULL_MATERIAL_STROKE_PALETTE,
  Er2 as FULL_SKETCH_BACKGROUND_PALETTE,
  Tr2 as FULL_SKETCH_STROKE_PALETTE,
  kr2 as FULL_STROKE_PALETTE,
  rt2 as HistoryCanvas,
  bn2 as LaserPointerBrush,
  wt2 as LineBrush,
  xr2 as MATERIAL_BACKGROUND_COLORS,
  yr2 as MATERIAL_STROKE_COLORS,
  yn2 as MagicEraserBrush,
  vn2 as PanZoomBrush,
  xt2 as PathShapeBrush,
  gn2 as PerfectFreehandBrush,
  St2 as RectangleBrush,
  wr2 as SKETCH_BACKGROUND_COLORS,
  Cr2 as SKETCH_STROKE_COLORS,
  kt2 as STAR_PATH,
  Dr2 as STROKE_COLORS,
  jt2 as StarBrush,
  X2 as TOOL_ICONS,
  _n2 as TextCreatorBrush,
  Et2 as TriangleBrush,
  J2 as WhiteboardContextMenu,
  $2 as WhiteboardControlPanel,
  gr2 as WhiteboardController,
  Y2 as WhiteboardElement,
  Q2 as WhiteboardStylebar,
  Z2 as WhiteboardToolbar,
  bt2 as applyCanvasSelectionTheme,
  yt2 as applyRichSelectorTheme,
  pt2 as renderRichCircleHandle,
  gt2 as renderRichCloneHandle,
  ht2 as renderRichDeleteHandle,
  mt2 as renderRichRotateHandle
};
//# sourceMappingURL=whiteboard-kit.js.map

var Xh = (e) => {
  throw TypeError(e);
};
var cc = (e, t, n) => t.has(e) || Xh("Cannot " + n);
var M = (e, t, n) => (
    cc(e, t, "read from private field"), n ? n.call(e) : t.get(e)
  ),
  se = (e, t, n) =>
    t.has(e)
      ? Xh("Cannot add the same private member more than once")
      : t instanceof WeakSet
      ? t.add(e)
      : t.set(e, n),
  Q = (e, t, n, r) => (
    cc(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n
  ),
  Ve = (e, t, n) => (cc(e, t, "access private method"), n);
var $i = (e, t, n, r) => ({
  set _(s) {
    Q(e, t, s, n);
  },
  get _() {
    return M(e, t, r);
  },
});
function oS(e, t) {
  for (var n = 0; n < t.length; n++) {
    const r = t[n];
    if (typeof r != "string" && !Array.isArray(r)) {
      for (const s in r)
        if (s !== "default" && !(s in e)) {
          const o = Object.getOwnPropertyDescriptor(r, s);
          o &&
            Object.defineProperty(
              e,
              s,
              o.get ? o : { enumerable: !0, get: () => r[s] }
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" })
  );
}
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const s of document.querySelectorAll('link[rel="modulepreload"]')) r(s);
  new MutationObserver((s) => {
    for (const o of s)
      if (o.type === "childList")
        for (const i of o.addedNodes)
          i.tagName === "LINK" && i.rel === "modulepreload" && r(i);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(s) {
    const o = {};
    return (
      s.integrity && (o.integrity = s.integrity),
      s.referrerPolicy && (o.referrerPolicy = s.referrerPolicy),
      s.crossOrigin === "use-credentials"
        ? (o.credentials = "include")
        : s.crossOrigin === "anonymous"
        ? (o.credentials = "omit")
        : (o.credentials = "same-origin"),
      o
    );
  }
  function r(s) {
    if (s.ep) return;
    s.ep = !0;
    const o = n(s);
    fetch(s.href, o);
  }
})();
function wy(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
var by = { exports: {} },
  Cl = {},
  Sy = { exports: {} },
  ee = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Ti = Symbol.for("react.element"),
  iS = Symbol.for("react.portal"),
  aS = Symbol.for("react.fragment"),
  lS = Symbol.for("react.strict_mode"),
  cS = Symbol.for("react.profiler"),
  uS = Symbol.for("react.provider"),
  dS = Symbol.for("react.context"),
  fS = Symbol.for("react.forward_ref"),
  hS = Symbol.for("react.suspense"),
  pS = Symbol.for("react.memo"),
  mS = Symbol.for("react.lazy"),
  qh = Symbol.iterator;
function gS(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (qh && e[qh]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var ky = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {},
  },
  Cy = Object.assign,
  Ty = {};
function Zs(e, t, n) {
  (this.props = e),
    (this.context = t),
    (this.refs = Ty),
    (this.updater = n || ky);
}
Zs.prototype.isReactComponent = {};
Zs.prototype.setState = function (e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null)
    throw Error(
      "setState(...): takes an object of state variables to update or a function which returns an object of state variables."
    );
  this.updater.enqueueSetState(this, e, t, "setState");
};
Zs.prototype.forceUpdate = function (e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Ey() {}
Ey.prototype = Zs.prototype;
function Wd(e, t, n) {
  (this.props = e),
    (this.context = t),
    (this.refs = Ty),
    (this.updater = n || ky);
}
var Hd = (Wd.prototype = new Ey());
Hd.constructor = Wd;
Cy(Hd, Zs.prototype);
Hd.isPureReactComponent = !0;
var Zh = Array.isArray,
  Py = Object.prototype.hasOwnProperty,
  Kd = { current: null },
  Ny = { key: !0, ref: !0, __self: !0, __source: !0 };
function jy(e, t, n) {
  var r,
    s = {},
    o = null,
    i = null;
  if (t != null)
    for (r in (t.ref !== void 0 && (i = t.ref),
    t.key !== void 0 && (o = "" + t.key),
    t))
      Py.call(t, r) && !Ny.hasOwnProperty(r) && (s[r] = t[r]);
  var a = arguments.length - 2;
  if (a === 1) s.children = n;
  else if (1 < a) {
    for (var l = Array(a), c = 0; c < a; c++) l[c] = arguments[c + 2];
    s.children = l;
  }
  if (e && e.defaultProps)
    for (r in ((a = e.defaultProps), a)) s[r] === void 0 && (s[r] = a[r]);
  return {
    $$typeof: Ti,
    type: e,
    key: o,
    ref: i,
    props: s,
    _owner: Kd.current,
  };
}
function yS(e, t) {
  return {
    $$typeof: Ti,
    type: e.type,
    key: t,
    ref: e.ref,
    props: e.props,
    _owner: e._owner,
  };
}
function Gd(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Ti;
}
function vS(e) {
  var t = { "=": "=0", ":": "=2" };
  return (
    "$" +
    e.replace(/[=:]/g, function (n) {
      return t[n];
    })
  );
}
var Jh = /\/+/g;
function uc(e, t) {
  return typeof e == "object" && e !== null && e.key != null
    ? vS("" + e.key)
    : t.toString(36);
}
function ga(e, t, n, r, s) {
  var o = typeof e;
  (o === "undefined" || o === "boolean") && (e = null);
  var i = !1;
  if (e === null) i = !0;
  else
    switch (o) {
      case "string":
      case "number":
        i = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case Ti:
          case iS:
            i = !0;
        }
    }
  if (i)
    return (
      (i = e),
      (s = s(i)),
      (e = r === "" ? "." + uc(i, 0) : r),
      Zh(s)
        ? ((n = ""),
          e != null && (n = e.replace(Jh, "$&/") + "/"),
          ga(s, t, n, "", function (c) {
            return c;
          }))
        : s != null &&
          (Gd(s) &&
            (s = yS(
              s,
              n +
                (!s.key || (i && i.key === s.key)
                  ? ""
                  : ("" + s.key).replace(Jh, "$&/") + "/") +
                e
            )),
          t.push(s)),
      1
    );
  if (((i = 0), (r = r === "" ? "." : r + ":"), Zh(e)))
    for (var a = 0; a < e.length; a++) {
      o = e[a];
      var l = r + uc(o, a);
      i += ga(o, t, n, l, s);
    }
  else if (((l = gS(e)), typeof l == "function"))
    for (e = l.call(e), a = 0; !(o = e.next()).done; )
      (o = o.value), (l = r + uc(o, a++)), (i += ga(o, t, n, l, s));
  else if (o === "object")
    throw (
      ((t = String(e)),
      Error(
        "Objects are not valid as a React child (found: " +
          (t === "[object Object]"
            ? "object with keys {" + Object.keys(e).join(", ") + "}"
            : t) +
          "). If you meant to render a collection of children, use an array instead."
      ))
    );
  return i;
}
function Ui(e, t, n) {
  if (e == null) return e;
  var r = [],
    s = 0;
  return (
    ga(e, r, "", "", function (o) {
      return t.call(n, o, s++);
    }),
    r
  );
}
function xS(e) {
  if (e._status === -1) {
    var t = e._result;
    (t = t()),
      t.then(
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 1), (e._result = n));
        },
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 2), (e._result = n));
        }
      ),
      e._status === -1 && ((e._status = 0), (e._result = t));
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var qe = { current: null },
  ya = { transition: null },
  wS = {
    ReactCurrentDispatcher: qe,
    ReactCurrentBatchConfig: ya,
    ReactCurrentOwner: Kd,
  };
function Ry() {
  throw Error("act(...) is not supported in production builds of React.");
}
ee.Children = {
  map: Ui,
  forEach: function (e, t, n) {
    Ui(
      e,
      function () {
        t.apply(this, arguments);
      },
      n
    );
  },
  count: function (e) {
    var t = 0;
    return (
      Ui(e, function () {
        t++;
      }),
      t
    );
  },
  toArray: function (e) {
    return (
      Ui(e, function (t) {
        return t;
      }) || []
    );
  },
  only: function (e) {
    if (!Gd(e))
      throw Error(
        "React.Children.only expected to receive a single React element child."
      );
    return e;
  },
};
ee.Component = Zs;
ee.Fragment = aS;
ee.Profiler = cS;
ee.PureComponent = Wd;
ee.StrictMode = lS;
ee.Suspense = hS;
ee.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = wS;
ee.act = Ry;
ee.cloneElement = function (e, t, n) {
  if (e == null)
    throw Error(
      "React.cloneElement(...): The argument must be a React element, but you passed " +
        e +
        "."
    );
  var r = Cy({}, e.props),
    s = e.key,
    o = e.ref,
    i = e._owner;
  if (t != null) {
    if (
      (t.ref !== void 0 && ((o = t.ref), (i = Kd.current)),
      t.key !== void 0 && (s = "" + t.key),
      e.type && e.type.defaultProps)
    )
      var a = e.type.defaultProps;
    for (l in t)
      Py.call(t, l) &&
        !Ny.hasOwnProperty(l) &&
        (r[l] = t[l] === void 0 && a !== void 0 ? a[l] : t[l]);
  }
  var l = arguments.length - 2;
  if (l === 1) r.children = n;
  else if (1 < l) {
    a = Array(l);
    for (var c = 0; c < l; c++) a[c] = arguments[c + 2];
    r.children = a;
  }
  return { $$typeof: Ti, type: e.type, key: s, ref: o, props: r, _owner: i };
};
ee.createContext = function (e) {
  return (
    (e = {
      $$typeof: dS,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null,
    }),
    (e.Provider = { $$typeof: uS, _context: e }),
    (e.Consumer = e)
  );
};
ee.createElement = jy;
ee.createFactory = function (e) {
  var t = jy.bind(null, e);
  return (t.type = e), t;
};
ee.createRef = function () {
  return { current: null };
};
ee.forwardRef = function (e) {
  return { $$typeof: fS, render: e };
};
ee.isValidElement = Gd;
ee.lazy = function (e) {
  return { $$typeof: mS, _payload: { _status: -1, _result: e }, _init: xS };
};
ee.memo = function (e, t) {
  return { $$typeof: pS, type: e, compare: t === void 0 ? null : t };
};
ee.startTransition = function (e) {
  var t = ya.transition;
  ya.transition = {};
  try {
    e();
  } finally {
    ya.transition = t;
  }
};
ee.unstable_act = Ry;
ee.useCallback = function (e, t) {
  return qe.current.useCallback(e, t);
};
ee.useContext = function (e) {
  return qe.current.useContext(e);
};
ee.useDebugValue = function () {};
ee.useDeferredValue = function (e) {
  return qe.current.useDeferredValue(e);
};
ee.useEffect = function (e, t) {
  return qe.current.useEffect(e, t);
};
ee.useId = function () {
  return qe.current.useId();
};
ee.useImperativeHandle = function (e, t, n) {
  return qe.current.useImperativeHandle(e, t, n);
};
ee.useInsertionEffect = function (e, t) {
  return qe.current.useInsertionEffect(e, t);
};
ee.useLayoutEffect = function (e, t) {
  return qe.current.useLayoutEffect(e, t);
};
ee.useMemo = function (e, t) {
  return qe.current.useMemo(e, t);
};
ee.useReducer = function (e, t, n) {
  return qe.current.useReducer(e, t, n);
};
ee.useRef = function (e) {
  return qe.current.useRef(e);
};
ee.useState = function (e) {
  return qe.current.useState(e);
};
ee.useSyncExternalStore = function (e, t, n) {
  return qe.current.useSyncExternalStore(e, t, n);
};
ee.useTransition = function () {
  return qe.current.useTransition();
};
ee.version = "18.3.1";
Sy.exports = ee;
var y = Sy.exports;
const V = wy(y),
  Yd = oS({ __proto__: null, default: V }, [y]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var bS = y,
  SS = Symbol.for("react.element"),
  kS = Symbol.for("react.fragment"),
  CS = Object.prototype.hasOwnProperty,
  TS = bS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
  ES = { key: !0, ref: !0, __self: !0, __source: !0 };
function Ay(e, t, n) {
  var r,
    s = {},
    o = null,
    i = null;
  n !== void 0 && (o = "" + n),
    t.key !== void 0 && (o = "" + t.key),
    t.ref !== void 0 && (i = t.ref);
  for (r in t) CS.call(t, r) && !ES.hasOwnProperty(r) && (s[r] = t[r]);
  if (e && e.defaultProps)
    for (r in ((t = e.defaultProps), t)) s[r] === void 0 && (s[r] = t[r]);
  return {
    $$typeof: SS,
    type: e,
    key: o,
    ref: i,
    props: s,
    _owner: TS.current,
  };
}
Cl.Fragment = kS;
Cl.jsx = Ay;
Cl.jsxs = Ay;
by.exports = Cl;
var u = by.exports,
  My = { exports: {} },
  ht = {},
  Dy = { exports: {} },
  Iy = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ (function (e) {
  function t(C, P) {
    var A = C.length;
    C.push(P);
    e: for (; 0 < A; ) {
      var O = (A - 1) >>> 1,
        U = C[O];
      if (0 < s(U, P)) (C[O] = P), (C[A] = U), (A = O);
      else break e;
    }
  }
  function n(C) {
    return C.length === 0 ? null : C[0];
  }
  function r(C) {
    if (C.length === 0) return null;
    var P = C[0],
      A = C.pop();
    if (A !== P) {
      C[0] = A;
      e: for (var O = 0, U = C.length, L = U >>> 1; O < L; ) {
        var $ = 2 * (O + 1) - 1,
          X = C[$],
          ne = $ + 1,
          Z = C[ne];
        if (0 > s(X, A))
          ne < U && 0 > s(Z, X)
            ? ((C[O] = Z), (C[ne] = A), (O = ne))
            : ((C[O] = X), (C[$] = A), (O = $));
        else if (ne < U && 0 > s(Z, A)) (C[O] = Z), (C[ne] = A), (O = ne);
        else break e;
      }
    }
    return P;
  }
  function s(C, P) {
    var A = C.sortIndex - P.sortIndex;
    return A !== 0 ? A : C.id - P.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var o = performance;
    e.unstable_now = function () {
      return o.now();
    };
  } else {
    var i = Date,
      a = i.now();
    e.unstable_now = function () {
      return i.now() - a;
    };
  }
  var l = [],
    c = [],
    d = 1,
    f = null,
    h = 3,
    p = !1,
    b = !1,
    x = !1,
    w = typeof setTimeout == "function" ? setTimeout : null,
    m = typeof clearTimeout == "function" ? clearTimeout : null,
    g = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" &&
    navigator.scheduling !== void 0 &&
    navigator.scheduling.isInputPending !== void 0 &&
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function v(C) {
    for (var P = n(c); P !== null; ) {
      if (P.callback === null) r(c);
      else if (P.startTime <= C)
        r(c), (P.sortIndex = P.expirationTime), t(l, P);
      else break;
      P = n(c);
    }
  }
  function S(C) {
    if (((x = !1), v(C), !b))
      if (n(l) !== null) (b = !0), R(T);
      else {
        var P = n(c);
        P !== null && k(S, P.startTime - C);
      }
  }
  function T(C, P) {
    (b = !1), x && ((x = !1), m(j), (j = -1)), (p = !0);
    var A = h;
    try {
      for (
        v(P), f = n(l);
        f !== null && (!(f.expirationTime > P) || (C && !B()));

      ) {
        var O = f.callback;
        if (typeof O == "function") {
          (f.callback = null), (h = f.priorityLevel);
          var U = O(f.expirationTime <= P);
          (P = e.unstable_now()),
            typeof U == "function" ? (f.callback = U) : f === n(l) && r(l),
            v(P);
        } else r(l);
        f = n(l);
      }
      if (f !== null) var L = !0;
      else {
        var $ = n(c);
        $ !== null && k(S, $.startTime - P), (L = !1);
      }
      return L;
    } finally {
      (f = null), (h = A), (p = !1);
    }
  }
  var E = !1,
    N = null,
    j = -1,
    I = 5,
    D = -1;
  function B() {
    return !(e.unstable_now() - D < I);
  }
  function z() {
    if (N !== null) {
      var C = e.unstable_now();
      D = C;
      var P = !0;
      try {
        P = N(!0, C);
      } finally {
        P ? H() : ((E = !1), (N = null));
      }
    } else E = !1;
  }
  var H;
  if (typeof g == "function")
    H = function () {
      g(z);
    };
  else if (typeof MessageChannel < "u") {
    var F = new MessageChannel(),
      K = F.port2;
    (F.port1.onmessage = z),
      (H = function () {
        K.postMessage(null);
      });
  } else
    H = function () {
      w(z, 0);
    };
  function R(C) {
    (N = C), E || ((E = !0), H());
  }
  function k(C, P) {
    j = w(function () {
      C(e.unstable_now());
    }, P);
  }
  (e.unstable_IdlePriority = 5),
    (e.unstable_ImmediatePriority = 1),
    (e.unstable_LowPriority = 4),
    (e.unstable_NormalPriority = 3),
    (e.unstable_Profiling = null),
    (e.unstable_UserBlockingPriority = 2),
    (e.unstable_cancelCallback = function (C) {
      C.callback = null;
    }),
    (e.unstable_continueExecution = function () {
      b || p || ((b = !0), R(T));
    }),
    (e.unstable_forceFrameRate = function (C) {
      0 > C || 125 < C
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
          )
        : (I = 0 < C ? Math.floor(1e3 / C) : 5);
    }),
    (e.unstable_getCurrentPriorityLevel = function () {
      return h;
    }),
    (e.unstable_getFirstCallbackNode = function () {
      return n(l);
    }),
    (e.unstable_next = function (C) {
      switch (h) {
        case 1:
        case 2:
        case 3:
          var P = 3;
          break;
        default:
          P = h;
      }
      var A = h;
      h = P;
      try {
        return C();
      } finally {
        h = A;
      }
    }),
    (e.unstable_pauseExecution = function () {}),
    (e.unstable_requestPaint = function () {}),
    (e.unstable_runWithPriority = function (C, P) {
      switch (C) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          C = 3;
      }
      var A = h;
      h = C;
      try {
        return P();
      } finally {
        h = A;
      }
    }),
    (e.unstable_scheduleCallback = function (C, P, A) {
      var O = e.unstable_now();
      switch (
        (typeof A == "object" && A !== null
          ? ((A = A.delay), (A = typeof A == "number" && 0 < A ? O + A : O))
          : (A = O),
        C)
      ) {
        case 1:
          var U = -1;
          break;
        case 2:
          U = 250;
          break;
        case 5:
          U = 1073741823;
          break;
        case 4:
          U = 1e4;
          break;
        default:
          U = 5e3;
      }
      return (
        (U = A + U),
        (C = {
          id: d++,
          callback: P,
          priorityLevel: C,
          startTime: A,
          expirationTime: U,
          sortIndex: -1,
        }),
        A > O
          ? ((C.sortIndex = A),
            t(c, C),
            n(l) === null &&
              C === n(c) &&
              (x ? (m(j), (j = -1)) : (x = !0), k(S, A - O)))
          : ((C.sortIndex = U), t(l, C), b || p || ((b = !0), R(T))),
        C
      );
    }),
    (e.unstable_shouldYield = B),
    (e.unstable_wrapCallback = function (C) {
      var P = h;
      return function () {
        var A = h;
        h = P;
        try {
          return C.apply(this, arguments);
        } finally {
          h = A;
        }
      };
    });
})(Iy);
Dy.exports = Iy;
var PS = Dy.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var NS = y,
  ft = PS;
function _(e) {
  for (
    var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1;
    n < arguments.length;
    n++
  )
    t += "&args[]=" + encodeURIComponent(arguments[n]);
  return (
    "Minified React error #" +
    e +
    "; visit " +
    t +
    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  );
}
var Ly = new Set(),
  Yo = {};
function Qr(e, t) {
  Bs(e, t), Bs(e + "Capture", t);
}
function Bs(e, t) {
  for (Yo[e] = t, e = 0; e < t.length; e++) Ly.add(t[e]);
}
var wn = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
  lu = Object.prototype.hasOwnProperty,
  jS =
    /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
  ep = {},
  tp = {};
function RS(e) {
  return lu.call(tp, e)
    ? !0
    : lu.call(ep, e)
    ? !1
    : jS.test(e)
    ? (tp[e] = !0)
    : ((ep[e] = !0), !1);
}
function AS(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r
        ? !1
        : n !== null
        ? !n.acceptsBooleans
        : ((e = e.toLowerCase().slice(0, 5)), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function MS(e, t, n, r) {
  if (t === null || typeof t > "u" || AS(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null)
    switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
  return !1;
}
function Ze(e, t, n, r, s, o, i) {
  (this.acceptsBooleans = t === 2 || t === 3 || t === 4),
    (this.attributeName = r),
    (this.attributeNamespace = s),
    (this.mustUseProperty = n),
    (this.propertyName = e),
    (this.type = t),
    (this.sanitizeURL = o),
    (this.removeEmptyString = i);
}
var Fe = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
  .split(" ")
  .forEach(function (e) {
    Fe[e] = new Ze(e, 0, !1, e, null, !1, !1);
  });
[
  ["acceptCharset", "accept-charset"],
  ["className", "class"],
  ["htmlFor", "for"],
  ["httpEquiv", "http-equiv"],
].forEach(function (e) {
  var t = e[0];
  Fe[t] = new Ze(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
  Fe[e] = new Ze(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
[
  "autoReverse",
  "externalResourcesRequired",
  "focusable",
  "preserveAlpha",
].forEach(function (e) {
  Fe[e] = new Ze(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
  .split(" ")
  .forEach(function (e) {
    Fe[e] = new Ze(e, 3, !1, e.toLowerCase(), null, !1, !1);
  });
["checked", "multiple", "muted", "selected"].forEach(function (e) {
  Fe[e] = new Ze(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function (e) {
  Fe[e] = new Ze(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function (e) {
  Fe[e] = new Ze(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function (e) {
  Fe[e] = new Ze(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Qd = /[\-:]([a-z])/g;
function Xd(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(Qd, Xd);
    Fe[t] = new Ze(t, 1, !1, e, null, !1, !1);
  });
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(Qd, Xd);
    Fe[t] = new Ze(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  });
["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
  var t = e.replace(Qd, Xd);
  Fe[t] = new Ze(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function (e) {
  Fe[e] = new Ze(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
Fe.xlinkHref = new Ze(
  "xlinkHref",
  1,
  !1,
  "xlink:href",
  "http://www.w3.org/1999/xlink",
  !0,
  !1
);
["src", "href", "action", "formAction"].forEach(function (e) {
  Fe[e] = new Ze(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function qd(e, t, n, r) {
  var s = Fe.hasOwnProperty(t) ? Fe[t] : null;
  (s !== null
    ? s.type !== 0
    : r ||
      !(2 < t.length) ||
      (t[0] !== "o" && t[0] !== "O") ||
      (t[1] !== "n" && t[1] !== "N")) &&
    (MS(t, n, s, r) && (n = null),
    r || s === null
      ? RS(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
      : s.mustUseProperty
      ? (e[s.propertyName] = n === null ? (s.type === 3 ? !1 : "") : n)
      : ((t = s.attributeName),
        (r = s.attributeNamespace),
        n === null
          ? e.removeAttribute(t)
          : ((s = s.type),
            (n = s === 3 || (s === 4 && n === !0) ? "" : "" + n),
            r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Rn = NS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
  Wi = Symbol.for("react.element"),
  is = Symbol.for("react.portal"),
  as = Symbol.for("react.fragment"),
  Zd = Symbol.for("react.strict_mode"),
  cu = Symbol.for("react.profiler"),
  Oy = Symbol.for("react.provider"),
  _y = Symbol.for("react.context"),
  Jd = Symbol.for("react.forward_ref"),
  uu = Symbol.for("react.suspense"),
  du = Symbol.for("react.suspense_list"),
  ef = Symbol.for("react.memo"),
  zn = Symbol.for("react.lazy"),
  Fy = Symbol.for("react.offscreen"),
  np = Symbol.iterator;
function fo(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (np && e[np]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var we = Object.assign,
  dc;
function Po(e) {
  if (dc === void 0)
    try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      dc = (t && t[1]) || "";
    }
  return (
    `
` +
    dc +
    e
  );
}
var fc = !1;
function hc(e, t) {
  if (!e || fc) return "";
  fc = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t)
      if (
        ((t = function () {
          throw Error();
        }),
        Object.defineProperty(t.prototype, "props", {
          set: function () {
            throw Error();
          },
        }),
        typeof Reflect == "object" && Reflect.construct)
      ) {
        try {
          Reflect.construct(t, []);
        } catch (c) {
          var r = c;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (c) {
          r = c;
        }
        e.call(t.prototype);
      }
    else {
      try {
        throw Error();
      } catch (c) {
        r = c;
      }
      e();
    }
  } catch (c) {
    if (c && r && typeof c.stack == "string") {
      for (
        var s = c.stack.split(`
`),
          o = r.stack.split(`
`),
          i = s.length - 1,
          a = o.length - 1;
        1 <= i && 0 <= a && s[i] !== o[a];

      )
        a--;
      for (; 1 <= i && 0 <= a; i--, a--)
        if (s[i] !== o[a]) {
          if (i !== 1 || a !== 1)
            do
              if ((i--, a--, 0 > a || s[i] !== o[a])) {
                var l =
                  `
` + s[i].replace(" at new ", " at ");
                return (
                  e.displayName &&
                    l.includes("<anonymous>") &&
                    (l = l.replace("<anonymous>", e.displayName)),
                  l
                );
              }
            while (1 <= i && 0 <= a);
          break;
        }
    }
  } finally {
    (fc = !1), (Error.prepareStackTrace = n);
  }
  return (e = e ? e.displayName || e.name : "") ? Po(e) : "";
}
function DS(e) {
  switch (e.tag) {
    case 5:
      return Po(e.type);
    case 16:
      return Po("Lazy");
    case 13:
      return Po("Suspense");
    case 19:
      return Po("SuspenseList");
    case 0:
    case 2:
    case 15:
      return (e = hc(e.type, !1)), e;
    case 11:
      return (e = hc(e.type.render, !1)), e;
    case 1:
      return (e = hc(e.type, !0)), e;
    default:
      return "";
  }
}
function fu(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case as:
      return "Fragment";
    case is:
      return "Portal";
    case cu:
      return "Profiler";
    case Zd:
      return "StrictMode";
    case uu:
      return "Suspense";
    case du:
      return "SuspenseList";
  }
  if (typeof e == "object")
    switch (e.$$typeof) {
      case _y:
        return (e.displayName || "Context") + ".Consumer";
      case Oy:
        return (e._context.displayName || "Context") + ".Provider";
      case Jd:
        var t = e.render;
        return (
          (e = e.displayName),
          e ||
            ((e = t.displayName || t.name || ""),
            (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
          e
        );
      case ef:
        return (
          (t = e.displayName || null), t !== null ? t : fu(e.type) || "Memo"
        );
      case zn:
        (t = e._payload), (e = e._init);
        try {
          return fu(e(t));
        } catch {}
    }
  return null;
}
function IS(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return (
        (e = t.render),
        (e = e.displayName || e.name || ""),
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
      );
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return fu(t);
    case 8:
      return t === Zd ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function cr(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function Vy(e) {
  var t = e.type;
  return (
    (e = e.nodeName) &&
    e.toLowerCase() === "input" &&
    (t === "checkbox" || t === "radio")
  );
}
function LS(e) {
  var t = Vy(e) ? "checked" : "value",
    n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
    r = "" + e[t];
  if (
    !e.hasOwnProperty(t) &&
    typeof n < "u" &&
    typeof n.get == "function" &&
    typeof n.set == "function"
  ) {
    var s = n.get,
      o = n.set;
    return (
      Object.defineProperty(e, t, {
        configurable: !0,
        get: function () {
          return s.call(this);
        },
        set: function (i) {
          (r = "" + i), o.call(this, i);
        },
      }),
      Object.defineProperty(e, t, { enumerable: n.enumerable }),
      {
        getValue: function () {
          return r;
        },
        setValue: function (i) {
          r = "" + i;
        },
        stopTracking: function () {
          (e._valueTracker = null), delete e[t];
        },
      }
    );
  }
}
function Hi(e) {
  e._valueTracker || (e._valueTracker = LS(e));
}
function zy(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(),
    r = "";
  return (
    e && (r = Vy(e) ? (e.checked ? "true" : "false") : e.value),
    (e = r),
    e !== n ? (t.setValue(e), !0) : !1
  );
}
function La(e) {
  if (((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u"))
    return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function hu(e, t) {
  var n = t.checked;
  return we({}, t, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: n ?? e._wrapperState.initialChecked,
  });
}
function rp(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue,
    r = t.checked != null ? t.checked : t.defaultChecked;
  (n = cr(t.value != null ? t.value : n)),
    (e._wrapperState = {
      initialChecked: r,
      initialValue: n,
      controlled:
        t.type === "checkbox" || t.type === "radio"
          ? t.checked != null
          : t.value != null,
    });
}
function By(e, t) {
  (t = t.checked), t != null && qd(e, "checked", t, !1);
}
function pu(e, t) {
  By(e, t);
  var n = cr(t.value),
    r = t.type;
  if (n != null)
    r === "number"
      ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
      : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value")
    ? mu(e, t.type, n)
    : t.hasOwnProperty("defaultValue") && mu(e, t.type, cr(t.defaultValue)),
    t.checked == null &&
      t.defaultChecked != null &&
      (e.defaultChecked = !!t.defaultChecked);
}
function sp(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (
      !(
        (r !== "submit" && r !== "reset") ||
        (t.value !== void 0 && t.value !== null)
      )
    )
      return;
    (t = "" + e._wrapperState.initialValue),
      n || t === e.value || (e.value = t),
      (e.defaultValue = t);
  }
  (n = e.name),
    n !== "" && (e.name = ""),
    (e.defaultChecked = !!e._wrapperState.initialChecked),
    n !== "" && (e.name = n);
}
function mu(e, t, n) {
  (t !== "number" || La(e.ownerDocument) !== e) &&
    (n == null
      ? (e.defaultValue = "" + e._wrapperState.initialValue)
      : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var No = Array.isArray;
function Cs(e, t, n, r) {
  if (((e = e.options), t)) {
    t = {};
    for (var s = 0; s < n.length; s++) t["$" + n[s]] = !0;
    for (n = 0; n < e.length; n++)
      (s = t.hasOwnProperty("$" + e[n].value)),
        e[n].selected !== s && (e[n].selected = s),
        s && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + cr(n), t = null, s = 0; s < e.length; s++) {
      if (e[s].value === n) {
        (e[s].selected = !0), r && (e[s].defaultSelected = !0);
        return;
      }
      t !== null || e[s].disabled || (t = e[s]);
    }
    t !== null && (t.selected = !0);
  }
}
function gu(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(_(91));
  return we({}, t, {
    value: void 0,
    defaultValue: void 0,
    children: "" + e._wrapperState.initialValue,
  });
}
function op(e, t) {
  var n = t.value;
  if (n == null) {
    if (((n = t.children), (t = t.defaultValue), n != null)) {
      if (t != null) throw Error(_(92));
      if (No(n)) {
        if (1 < n.length) throw Error(_(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), (n = t);
  }
  e._wrapperState = { initialValue: cr(n) };
}
function $y(e, t) {
  var n = cr(t.value),
    r = cr(t.defaultValue);
  n != null &&
    ((n = "" + n),
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r);
}
function ip(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Uy(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function yu(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml"
    ? Uy(t)
    : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
    ? "http://www.w3.org/1999/xhtml"
    : e;
}
var Ki,
  Wy = (function (e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
      ? function (t, n, r, s) {
          MSApp.execUnsafeLocalFunction(function () {
            return e(t, n, r, s);
          });
        }
      : e;
  })(function (e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
      e.innerHTML = t;
    else {
      for (
        Ki = Ki || document.createElement("div"),
          Ki.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
          t = Ki.firstChild;
        e.firstChild;

      )
        e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
function Qo(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Io = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0,
  },
  OS = ["Webkit", "ms", "Moz", "O"];
Object.keys(Io).forEach(function (e) {
  OS.forEach(function (t) {
    (t = t + e.charAt(0).toUpperCase() + e.substring(1)), (Io[t] = Io[e]);
  });
});
function Hy(e, t, n) {
  return t == null || typeof t == "boolean" || t === ""
    ? ""
    : n || typeof t != "number" || t === 0 || (Io.hasOwnProperty(e) && Io[e])
    ? ("" + t).trim()
    : t + "px";
}
function Ky(e, t) {
  e = e.style;
  for (var n in t)
    if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0,
        s = Hy(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, s) : (e[n] = s);
    }
}
var _S = we(
  { menuitem: !0 },
  {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0,
  }
);
function vu(e, t) {
  if (t) {
    if (_S[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
      throw Error(_(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(_(60));
      if (
        typeof t.dangerouslySetInnerHTML != "object" ||
        !("__html" in t.dangerouslySetInnerHTML)
      )
        throw Error(_(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(_(62));
  }
}
function xu(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var wu = null;
function tf(e) {
  return (
    (e = e.target || e.srcElement || window),
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
  );
}
var bu = null,
  Ts = null,
  Es = null;
function ap(e) {
  if ((e = Ni(e))) {
    if (typeof bu != "function") throw Error(_(280));
    var t = e.stateNode;
    t && ((t = jl(t)), bu(e.stateNode, e.type, t));
  }
}
function Gy(e) {
  Ts ? (Es ? Es.push(e) : (Es = [e])) : (Ts = e);
}
function Yy() {
  if (Ts) {
    var e = Ts,
      t = Es;
    if (((Es = Ts = null), ap(e), t)) for (e = 0; e < t.length; e++) ap(t[e]);
  }
}
function Qy(e, t) {
  return e(t);
}
function Xy() {}
var pc = !1;
function qy(e, t, n) {
  if (pc) return e(t, n);
  pc = !0;
  try {
    return Qy(e, t, n);
  } finally {
    (pc = !1), (Ts !== null || Es !== null) && (Xy(), Yy());
  }
}
function Xo(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = jl(n);
  if (r === null) return null;
  n = r[t];
  e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      (r = !r.disabled) ||
        ((e = e.type),
        (r = !(
          e === "button" ||
          e === "input" ||
          e === "select" ||
          e === "textarea"
        ))),
        (e = !r);
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(_(231, t, typeof n));
  return n;
}
var Su = !1;
if (wn)
  try {
    var ho = {};
    Object.defineProperty(ho, "passive", {
      get: function () {
        Su = !0;
      },
    }),
      window.addEventListener("test", ho, ho),
      window.removeEventListener("test", ho, ho);
  } catch {
    Su = !1;
  }
function FS(e, t, n, r, s, o, i, a, l) {
  var c = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, c);
  } catch (d) {
    this.onError(d);
  }
}
var Lo = !1,
  Oa = null,
  _a = !1,
  ku = null,
  VS = {
    onError: function (e) {
      (Lo = !0), (Oa = e);
    },
  };
function zS(e, t, n, r, s, o, i, a, l) {
  (Lo = !1), (Oa = null), FS.apply(VS, arguments);
}
function BS(e, t, n, r, s, o, i, a, l) {
  if ((zS.apply(this, arguments), Lo)) {
    if (Lo) {
      var c = Oa;
      (Lo = !1), (Oa = null);
    } else throw Error(_(198));
    _a || ((_a = !0), (ku = c));
  }
}
function Xr(e) {
  var t = e,
    n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do (t = e), t.flags & 4098 && (n = t.return), (e = t.return);
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function Zy(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (
      (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
      t !== null)
    )
      return t.dehydrated;
  }
  return null;
}
function lp(e) {
  if (Xr(e) !== e) throw Error(_(188));
}
function $S(e) {
  var t = e.alternate;
  if (!t) {
    if (((t = Xr(e)), t === null)) throw Error(_(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var s = n.return;
    if (s === null) break;
    var o = s.alternate;
    if (o === null) {
      if (((r = s.return), r !== null)) {
        n = r;
        continue;
      }
      break;
    }
    if (s.child === o.child) {
      for (o = s.child; o; ) {
        if (o === n) return lp(s), e;
        if (o === r) return lp(s), t;
        o = o.sibling;
      }
      throw Error(_(188));
    }
    if (n.return !== r.return) (n = s), (r = o);
    else {
      for (var i = !1, a = s.child; a; ) {
        if (a === n) {
          (i = !0), (n = s), (r = o);
          break;
        }
        if (a === r) {
          (i = !0), (r = s), (n = o);
          break;
        }
        a = a.sibling;
      }
      if (!i) {
        for (a = o.child; a; ) {
          if (a === n) {
            (i = !0), (n = o), (r = s);
            break;
          }
          if (a === r) {
            (i = !0), (r = o), (n = s);
            break;
          }
          a = a.sibling;
        }
        if (!i) throw Error(_(189));
      }
    }
    if (n.alternate !== r) throw Error(_(190));
  }
  if (n.tag !== 3) throw Error(_(188));
  return n.stateNode.current === n ? e : t;
}
function Jy(e) {
  return (e = $S(e)), e !== null ? e0(e) : null;
}
function e0(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = e0(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var t0 = ft.unstable_scheduleCallback,
  cp = ft.unstable_cancelCallback,
  US = ft.unstable_shouldYield,
  WS = ft.unstable_requestPaint,
  Te = ft.unstable_now,
  HS = ft.unstable_getCurrentPriorityLevel,
  nf = ft.unstable_ImmediatePriority,
  n0 = ft.unstable_UserBlockingPriority,
  Fa = ft.unstable_NormalPriority,
  KS = ft.unstable_LowPriority,
  r0 = ft.unstable_IdlePriority,
  Tl = null,
  sn = null;
function GS(e) {
  if (sn && typeof sn.onCommitFiberRoot == "function")
    try {
      sn.onCommitFiberRoot(Tl, e, void 0, (e.current.flags & 128) === 128);
    } catch {}
}
var Ut = Math.clz32 ? Math.clz32 : XS,
  YS = Math.log,
  QS = Math.LN2;
function XS(e) {
  return (e >>>= 0), e === 0 ? 32 : (31 - ((YS(e) / QS) | 0)) | 0;
}
var Gi = 64,
  Yi = 4194304;
function jo(e) {
  switch (e & -e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function Va(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0,
    s = e.suspendedLanes,
    o = e.pingedLanes,
    i = n & 268435455;
  if (i !== 0) {
    var a = i & ~s;
    a !== 0 ? (r = jo(a)) : ((o &= i), o !== 0 && (r = jo(o)));
  } else (i = n & ~s), i !== 0 ? (r = jo(i)) : o !== 0 && (r = jo(o));
  if (r === 0) return 0;
  if (
    t !== 0 &&
    t !== r &&
    !(t & s) &&
    ((s = r & -r), (o = t & -t), s >= o || (s === 16 && (o & 4194240) !== 0))
  )
    return t;
  if ((r & 4 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
    for (e = e.entanglements, t &= r; 0 < t; )
      (n = 31 - Ut(t)), (s = 1 << n), (r |= e[n]), (t &= ~s);
  return r;
}
function qS(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function ZS(e, t) {
  for (
    var n = e.suspendedLanes,
      r = e.pingedLanes,
      s = e.expirationTimes,
      o = e.pendingLanes;
    0 < o;

  ) {
    var i = 31 - Ut(o),
      a = 1 << i,
      l = s[i];
    l === -1
      ? (!(a & n) || a & r) && (s[i] = qS(a, t))
      : l <= t && (e.expiredLanes |= a),
      (o &= ~a);
  }
}
function Cu(e) {
  return (
    (e = e.pendingLanes & -1073741825),
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
  );
}
function s0() {
  var e = Gi;
  return (Gi <<= 1), !(Gi & 4194240) && (Gi = 64), e;
}
function mc(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Ei(e, t, n) {
  (e.pendingLanes |= t),
    t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
    (e = e.eventTimes),
    (t = 31 - Ut(t)),
    (e[t] = n);
}
function JS(e, t) {
  var n = e.pendingLanes & ~t;
  (e.pendingLanes = t),
    (e.suspendedLanes = 0),
    (e.pingedLanes = 0),
    (e.expiredLanes &= t),
    (e.mutableReadLanes &= t),
    (e.entangledLanes &= t),
    (t = e.entanglements);
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var s = 31 - Ut(n),
      o = 1 << s;
    (t[s] = 0), (r[s] = -1), (e[s] = -1), (n &= ~o);
  }
}
function rf(e, t) {
  var n = (e.entangledLanes |= t);
  for (e = e.entanglements; n; ) {
    var r = 31 - Ut(n),
      s = 1 << r;
    (s & t) | (e[r] & t) && (e[r] |= t), (n &= ~s);
  }
}
var oe = 0;
function o0(e) {
  return (e &= -e), 1 < e ? (4 < e ? (e & 268435455 ? 16 : 536870912) : 4) : 1;
}
var i0,
  sf,
  a0,
  l0,
  c0,
  Tu = !1,
  Qi = [],
  er = null,
  tr = null,
  nr = null,
  qo = new Map(),
  Zo = new Map(),
  $n = [],
  ek =
    "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
      " "
    );
function up(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      er = null;
      break;
    case "dragenter":
    case "dragleave":
      tr = null;
      break;
    case "mouseover":
    case "mouseout":
      nr = null;
      break;
    case "pointerover":
    case "pointerout":
      qo.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Zo.delete(t.pointerId);
  }
}
function po(e, t, n, r, s, o) {
  return e === null || e.nativeEvent !== o
    ? ((e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: o,
        targetContainers: [s],
      }),
      t !== null && ((t = Ni(t)), t !== null && sf(t)),
      e)
    : ((e.eventSystemFlags |= r),
      (t = e.targetContainers),
      s !== null && t.indexOf(s) === -1 && t.push(s),
      e);
}
function tk(e, t, n, r, s) {
  switch (t) {
    case "focusin":
      return (er = po(er, e, t, n, r, s)), !0;
    case "dragenter":
      return (tr = po(tr, e, t, n, r, s)), !0;
    case "mouseover":
      return (nr = po(nr, e, t, n, r, s)), !0;
    case "pointerover":
      var o = s.pointerId;
      return qo.set(o, po(qo.get(o) || null, e, t, n, r, s)), !0;
    case "gotpointercapture":
      return (
        (o = s.pointerId), Zo.set(o, po(Zo.get(o) || null, e, t, n, r, s)), !0
      );
  }
  return !1;
}
function u0(e) {
  var t = Nr(e.target);
  if (t !== null) {
    var n = Xr(t);
    if (n !== null) {
      if (((t = n.tag), t === 13)) {
        if (((t = Zy(n)), t !== null)) {
          (e.blockedOn = t),
            c0(e.priority, function () {
              a0(n);
            });
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function va(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Eu(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      (wu = r), n.target.dispatchEvent(r), (wu = null);
    } else return (t = Ni(n)), t !== null && sf(t), (e.blockedOn = n), !1;
    t.shift();
  }
  return !0;
}
function dp(e, t, n) {
  va(e) && n.delete(t);
}
function nk() {
  (Tu = !1),
    er !== null && va(er) && (er = null),
    tr !== null && va(tr) && (tr = null),
    nr !== null && va(nr) && (nr = null),
    qo.forEach(dp),
    Zo.forEach(dp);
}
function mo(e, t) {
  e.blockedOn === t &&
    ((e.blockedOn = null),
    Tu ||
      ((Tu = !0),
      ft.unstable_scheduleCallback(ft.unstable_NormalPriority, nk)));
}
function Jo(e) {
  function t(s) {
    return mo(s, e);
  }
  if (0 < Qi.length) {
    mo(Qi[0], e);
    for (var n = 1; n < Qi.length; n++) {
      var r = Qi[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (
    er !== null && mo(er, e),
      tr !== null && mo(tr, e),
      nr !== null && mo(nr, e),
      qo.forEach(t),
      Zo.forEach(t),
      n = 0;
    n < $n.length;
    n++
  )
    (r = $n[n]), r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < $n.length && ((n = $n[0]), n.blockedOn === null); )
    u0(n), n.blockedOn === null && $n.shift();
}
var Ps = Rn.ReactCurrentBatchConfig,
  za = !0;
function rk(e, t, n, r) {
  var s = oe,
    o = Ps.transition;
  Ps.transition = null;
  try {
    (oe = 1), of(e, t, n, r);
  } finally {
    (oe = s), (Ps.transition = o);
  }
}
function sk(e, t, n, r) {
  var s = oe,
    o = Ps.transition;
  Ps.transition = null;
  try {
    (oe = 4), of(e, t, n, r);
  } finally {
    (oe = s), (Ps.transition = o);
  }
}
function of(e, t, n, r) {
  if (za) {
    var s = Eu(e, t, n, r);
    if (s === null) Tc(e, t, r, Ba, n), up(e, r);
    else if (tk(s, e, t, n, r)) r.stopPropagation();
    else if ((up(e, r), t & 4 && -1 < ek.indexOf(e))) {
      for (; s !== null; ) {
        var o = Ni(s);
        if (
          (o !== null && i0(o),
          (o = Eu(e, t, n, r)),
          o === null && Tc(e, t, r, Ba, n),
          o === s)
        )
          break;
        s = o;
      }
      s !== null && r.stopPropagation();
    } else Tc(e, t, r, null, n);
  }
}
var Ba = null;
function Eu(e, t, n, r) {
  if (((Ba = null), (e = tf(r)), (e = Nr(e)), e !== null))
    if (((t = Xr(e)), t === null)) e = null;
    else if (((n = t.tag), n === 13)) {
      if (((e = Zy(t)), e !== null)) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated)
        return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
  return (Ba = e), null;
}
function d0(e) {
  switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (HS()) {
        case nf:
          return 1;
        case n0:
          return 4;
        case Fa:
        case KS:
          return 16;
        case r0:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var Xn = null,
  af = null,
  xa = null;
function f0() {
  if (xa) return xa;
  var e,
    t = af,
    n = t.length,
    r,
    s = "value" in Xn ? Xn.value : Xn.textContent,
    o = s.length;
  for (e = 0; e < n && t[e] === s[e]; e++);
  var i = n - e;
  for (r = 1; r <= i && t[n - r] === s[o - r]; r++);
  return (xa = s.slice(e, 1 < r ? 1 - r : void 0));
}
function wa(e) {
  var t = e.keyCode;
  return (
    "charCode" in e
      ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
      : (e = t),
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
  );
}
function Xi() {
  return !0;
}
function fp() {
  return !1;
}
function pt(e) {
  function t(n, r, s, o, i) {
    (this._reactName = n),
      (this._targetInst = s),
      (this.type = r),
      (this.nativeEvent = o),
      (this.target = i),
      (this.currentTarget = null);
    for (var a in e)
      e.hasOwnProperty(a) && ((n = e[a]), (this[a] = n ? n(o) : o[a]));
    return (
      (this.isDefaultPrevented = (
        o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1
      )
        ? Xi
        : fp),
      (this.isPropagationStopped = fp),
      this
    );
  }
  return (
    we(t.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n &&
          (n.preventDefault
            ? n.preventDefault()
            : typeof n.returnValue != "unknown" && (n.returnValue = !1),
          (this.isDefaultPrevented = Xi));
      },
      stopPropagation: function () {
        var n = this.nativeEvent;
        n &&
          (n.stopPropagation
            ? n.stopPropagation()
            : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
          (this.isPropagationStopped = Xi));
      },
      persist: function () {},
      isPersistent: Xi,
    }),
    t
  );
}
var Js = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
  lf = pt(Js),
  Pi = we({}, Js, { view: 0, detail: 0 }),
  ok = pt(Pi),
  gc,
  yc,
  go,
  El = we({}, Pi, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: cf,
    button: 0,
    buttons: 0,
    relatedTarget: function (e) {
      return e.relatedTarget === void 0
        ? e.fromElement === e.srcElement
          ? e.toElement
          : e.fromElement
        : e.relatedTarget;
    },
    movementX: function (e) {
      return "movementX" in e
        ? e.movementX
        : (e !== go &&
            (go && e.type === "mousemove"
              ? ((gc = e.screenX - go.screenX), (yc = e.screenY - go.screenY))
              : (yc = gc = 0),
            (go = e)),
          gc);
    },
    movementY: function (e) {
      return "movementY" in e ? e.movementY : yc;
    },
  }),
  hp = pt(El),
  ik = we({}, El, { dataTransfer: 0 }),
  ak = pt(ik),
  lk = we({}, Pi, { relatedTarget: 0 }),
  vc = pt(lk),
  ck = we({}, Js, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
  uk = pt(ck),
  dk = we({}, Js, {
    clipboardData: function (e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    },
  }),
  fk = pt(dk),
  hk = we({}, Js, { data: 0 }),
  pp = pt(hk),
  pk = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified",
  },
  mk = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta",
  },
  gk = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey",
  };
function yk(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = gk[e]) ? !!t[e] : !1;
}
function cf() {
  return yk;
}
var vk = we({}, Pi, {
    key: function (e) {
      if (e.key) {
        var t = pk[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress"
        ? ((e = wa(e)), e === 13 ? "Enter" : String.fromCharCode(e))
        : e.type === "keydown" || e.type === "keyup"
        ? mk[e.keyCode] || "Unidentified"
        : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: cf,
    charCode: function (e) {
      return e.type === "keypress" ? wa(e) : 0;
    },
    keyCode: function (e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function (e) {
      return e.type === "keypress"
        ? wa(e)
        : e.type === "keydown" || e.type === "keyup"
        ? e.keyCode
        : 0;
    },
  }),
  xk = pt(vk),
  wk = we({}, El, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0,
  }),
  mp = pt(wk),
  bk = we({}, Pi, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: cf,
  }),
  Sk = pt(bk),
  kk = we({}, Js, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
  Ck = pt(kk),
  Tk = we({}, El, {
    deltaX: function (e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function (e) {
      return "deltaY" in e
        ? e.deltaY
        : "wheelDeltaY" in e
        ? -e.wheelDeltaY
        : "wheelDelta" in e
        ? -e.wheelDelta
        : 0;
    },
    deltaZ: 0,
    deltaMode: 0,
  }),
  Ek = pt(Tk),
  Pk = [9, 13, 27, 32],
  uf = wn && "CompositionEvent" in window,
  Oo = null;
wn && "documentMode" in document && (Oo = document.documentMode);
var Nk = wn && "TextEvent" in window && !Oo,
  h0 = wn && (!uf || (Oo && 8 < Oo && 11 >= Oo)),
  gp = " ",
  yp = !1;
function p0(e, t) {
  switch (e) {
    case "keyup":
      return Pk.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function m0(e) {
  return (e = e.detail), typeof e == "object" && "data" in e ? e.data : null;
}
var ls = !1;
function jk(e, t) {
  switch (e) {
    case "compositionend":
      return m0(t);
    case "keypress":
      return t.which !== 32 ? null : ((yp = !0), gp);
    case "textInput":
      return (e = t.data), e === gp && yp ? null : e;
    default:
      return null;
  }
}
function Rk(e, t) {
  if (ls)
    return e === "compositionend" || (!uf && p0(e, t))
      ? ((e = f0()), (xa = af = Xn = null), (ls = !1), e)
      : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return h0 && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Ak = {
  color: !0,
  date: !0,
  datetime: !0,
  "datetime-local": !0,
  email: !0,
  month: !0,
  number: !0,
  password: !0,
  range: !0,
  search: !0,
  tel: !0,
  text: !0,
  time: !0,
  url: !0,
  week: !0,
};
function vp(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Ak[e.type] : t === "textarea";
}
function g0(e, t, n, r) {
  Gy(r),
    (t = $a(t, "onChange")),
    0 < t.length &&
      ((n = new lf("onChange", "change", null, n, r)),
      e.push({ event: n, listeners: t }));
}
var _o = null,
  ei = null;
function Mk(e) {
  P0(e, 0);
}
function Pl(e) {
  var t = ds(e);
  if (zy(t)) return e;
}
function Dk(e, t) {
  if (e === "change") return t;
}
var y0 = !1;
if (wn) {
  var xc;
  if (wn) {
    var wc = "oninput" in document;
    if (!wc) {
      var xp = document.createElement("div");
      xp.setAttribute("oninput", "return;"),
        (wc = typeof xp.oninput == "function");
    }
    xc = wc;
  } else xc = !1;
  y0 = xc && (!document.documentMode || 9 < document.documentMode);
}
function wp() {
  _o && (_o.detachEvent("onpropertychange", v0), (ei = _o = null));
}
function v0(e) {
  if (e.propertyName === "value" && Pl(ei)) {
    var t = [];
    g0(t, ei, e, tf(e)), qy(Mk, t);
  }
}
function Ik(e, t, n) {
  e === "focusin"
    ? (wp(), (_o = t), (ei = n), _o.attachEvent("onpropertychange", v0))
    : e === "focusout" && wp();
}
function Lk(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown")
    return Pl(ei);
}
function Ok(e, t) {
  if (e === "click") return Pl(t);
}
function _k(e, t) {
  if (e === "input" || e === "change") return Pl(t);
}
function Fk(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var Ht = typeof Object.is == "function" ? Object.is : Fk;
function ti(e, t) {
  if (Ht(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  var n = Object.keys(e),
    r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var s = n[r];
    if (!lu.call(t, s) || !Ht(e[s], t[s])) return !1;
  }
  return !0;
}
function bp(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function Sp(e, t) {
  var n = bp(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (((r = e + n.textContent.length), e <= t && r >= t))
        return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = bp(n);
  }
}
function x0(e, t) {
  return e && t
    ? e === t
      ? !0
      : e && e.nodeType === 3
      ? !1
      : t && t.nodeType === 3
      ? x0(e, t.parentNode)
      : "contains" in e
      ? e.contains(t)
      : e.compareDocumentPosition
      ? !!(e.compareDocumentPosition(t) & 16)
      : !1
    : !1;
}
function w0() {
  for (var e = window, t = La(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = La(e.document);
  }
  return t;
}
function df(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return (
    t &&
    ((t === "input" &&
      (e.type === "text" ||
        e.type === "search" ||
        e.type === "tel" ||
        e.type === "url" ||
        e.type === "password")) ||
      t === "textarea" ||
      e.contentEditable === "true")
  );
}
function Vk(e) {
  var t = w0(),
    n = e.focusedElem,
    r = e.selectionRange;
  if (
    t !== n &&
    n &&
    n.ownerDocument &&
    x0(n.ownerDocument.documentElement, n)
  ) {
    if (r !== null && df(n)) {
      if (
        ((t = r.start),
        (e = r.end),
        e === void 0 && (e = t),
        "selectionStart" in n)
      )
        (n.selectionStart = t), (n.selectionEnd = Math.min(e, n.value.length));
      else if (
        ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
        e.getSelection)
      ) {
        e = e.getSelection();
        var s = n.textContent.length,
          o = Math.min(r.start, s);
        (r = r.end === void 0 ? o : Math.min(r.end, s)),
          !e.extend && o > r && ((s = r), (r = o), (o = s)),
          (s = Sp(n, o));
        var i = Sp(n, r);
        s &&
          i &&
          (e.rangeCount !== 1 ||
            e.anchorNode !== s.node ||
            e.anchorOffset !== s.offset ||
            e.focusNode !== i.node ||
            e.focusOffset !== i.offset) &&
          ((t = t.createRange()),
          t.setStart(s.node, s.offset),
          e.removeAllRanges(),
          o > r
            ? (e.addRange(t), e.extend(i.node, i.offset))
            : (t.setEnd(i.node, i.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; (e = e.parentNode); )
      e.nodeType === 1 &&
        t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
      (e = t[n]),
        (e.element.scrollLeft = e.left),
        (e.element.scrollTop = e.top);
  }
}
var zk = wn && "documentMode" in document && 11 >= document.documentMode,
  cs = null,
  Pu = null,
  Fo = null,
  Nu = !1;
function kp(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Nu ||
    cs == null ||
    cs !== La(r) ||
    ((r = cs),
    "selectionStart" in r && df(r)
      ? (r = { start: r.selectionStart, end: r.selectionEnd })
      : ((r = (
          (r.ownerDocument && r.ownerDocument.defaultView) ||
          window
        ).getSelection()),
        (r = {
          anchorNode: r.anchorNode,
          anchorOffset: r.anchorOffset,
          focusNode: r.focusNode,
          focusOffset: r.focusOffset,
        })),
    (Fo && ti(Fo, r)) ||
      ((Fo = r),
      (r = $a(Pu, "onSelect")),
      0 < r.length &&
        ((t = new lf("onSelect", "select", null, t, n)),
        e.push({ event: t, listeners: r }),
        (t.target = cs))));
}
function qi(e, t) {
  var n = {};
  return (
    (n[e.toLowerCase()] = t.toLowerCase()),
    (n["Webkit" + e] = "webkit" + t),
    (n["Moz" + e] = "moz" + t),
    n
  );
}
var us = {
    animationend: qi("Animation", "AnimationEnd"),
    animationiteration: qi("Animation", "AnimationIteration"),
    animationstart: qi("Animation", "AnimationStart"),
    transitionend: qi("Transition", "TransitionEnd"),
  },
  bc = {},
  b0 = {};
wn &&
  ((b0 = document.createElement("div").style),
  "AnimationEvent" in window ||
    (delete us.animationend.animation,
    delete us.animationiteration.animation,
    delete us.animationstart.animation),
  "TransitionEvent" in window || delete us.transitionend.transition);
function Nl(e) {
  if (bc[e]) return bc[e];
  if (!us[e]) return e;
  var t = us[e],
    n;
  for (n in t) if (t.hasOwnProperty(n) && n in b0) return (bc[e] = t[n]);
  return e;
}
var S0 = Nl("animationend"),
  k0 = Nl("animationiteration"),
  C0 = Nl("animationstart"),
  T0 = Nl("transitionend"),
  E0 = new Map(),
  Cp =
    "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " "
    );
function mr(e, t) {
  E0.set(e, t), Qr(t, [e]);
}
for (var Sc = 0; Sc < Cp.length; Sc++) {
  var kc = Cp[Sc],
    Bk = kc.toLowerCase(),
    $k = kc[0].toUpperCase() + kc.slice(1);
  mr(Bk, "on" + $k);
}
mr(S0, "onAnimationEnd");
mr(k0, "onAnimationIteration");
mr(C0, "onAnimationStart");
mr("dblclick", "onDoubleClick");
mr("focusin", "onFocus");
mr("focusout", "onBlur");
mr(T0, "onTransitionEnd");
Bs("onMouseEnter", ["mouseout", "mouseover"]);
Bs("onMouseLeave", ["mouseout", "mouseover"]);
Bs("onPointerEnter", ["pointerout", "pointerover"]);
Bs("onPointerLeave", ["pointerout", "pointerover"]);
Qr(
  "onChange",
  "change click focusin focusout input keydown keyup selectionchange".split(" ")
);
Qr(
  "onSelect",
  "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
    " "
  )
);
Qr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Qr(
  "onCompositionEnd",
  "compositionend focusout keydown keypress keyup mousedown".split(" ")
);
Qr(
  "onCompositionStart",
  "compositionstart focusout keydown keypress keyup mousedown".split(" ")
);
Qr(
  "onCompositionUpdate",
  "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
);
var Ro =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " "
    ),
  Uk = new Set("cancel close invalid load scroll toggle".split(" ").concat(Ro));
function Tp(e, t, n) {
  var r = e.type || "unknown-event";
  (e.currentTarget = n), BS(r, t, void 0, e), (e.currentTarget = null);
}
function P0(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n],
      s = r.event;
    r = r.listeners;
    e: {
      var o = void 0;
      if (t)
        for (var i = r.length - 1; 0 <= i; i--) {
          var a = r[i],
            l = a.instance,
            c = a.currentTarget;
          if (((a = a.listener), l !== o && s.isPropagationStopped())) break e;
          Tp(s, a, c), (o = l);
        }
      else
        for (i = 0; i < r.length; i++) {
          if (
            ((a = r[i]),
            (l = a.instance),
            (c = a.currentTarget),
            (a = a.listener),
            l !== o && s.isPropagationStopped())
          )
            break e;
          Tp(s, a, c), (o = l);
        }
    }
  }
  if (_a) throw ((e = ku), (_a = !1), (ku = null), e);
}
function de(e, t) {
  var n = t[Du];
  n === void 0 && (n = t[Du] = new Set());
  var r = e + "__bubble";
  n.has(r) || (N0(t, e, 2, !1), n.add(r));
}
function Cc(e, t, n) {
  var r = 0;
  t && (r |= 4), N0(n, e, r, t);
}
var Zi = "_reactListening" + Math.random().toString(36).slice(2);
function ni(e) {
  if (!e[Zi]) {
    (e[Zi] = !0),
      Ly.forEach(function (n) {
        n !== "selectionchange" && (Uk.has(n) || Cc(n, !1, e), Cc(n, !0, e));
      });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Zi] || ((t[Zi] = !0), Cc("selectionchange", !1, t));
  }
}
function N0(e, t, n, r) {
  switch (d0(t)) {
    case 1:
      var s = rk;
      break;
    case 4:
      s = sk;
      break;
    default:
      s = of;
  }
  (n = s.bind(null, t, n, e)),
    (s = void 0),
    !Su ||
      (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
      (s = !0),
    r
      ? s !== void 0
        ? e.addEventListener(t, n, { capture: !0, passive: s })
        : e.addEventListener(t, n, !0)
      : s !== void 0
      ? e.addEventListener(t, n, { passive: s })
      : e.addEventListener(t, n, !1);
}
function Tc(e, t, n, r, s) {
  var o = r;
  if (!(t & 1) && !(t & 2) && r !== null)
    e: for (;;) {
      if (r === null) return;
      var i = r.tag;
      if (i === 3 || i === 4) {
        var a = r.stateNode.containerInfo;
        if (a === s || (a.nodeType === 8 && a.parentNode === s)) break;
        if (i === 4)
          for (i = r.return; i !== null; ) {
            var l = i.tag;
            if (
              (l === 3 || l === 4) &&
              ((l = i.stateNode.containerInfo),
              l === s || (l.nodeType === 8 && l.parentNode === s))
            )
              return;
            i = i.return;
          }
        for (; a !== null; ) {
          if (((i = Nr(a)), i === null)) return;
          if (((l = i.tag), l === 5 || l === 6)) {
            r = o = i;
            continue e;
          }
          a = a.parentNode;
        }
      }
      r = r.return;
    }
  qy(function () {
    var c = o,
      d = tf(n),
      f = [];
    e: {
      var h = E0.get(e);
      if (h !== void 0) {
        var p = lf,
          b = e;
        switch (e) {
          case "keypress":
            if (wa(n) === 0) break e;
          case "keydown":
          case "keyup":
            p = xk;
            break;
          case "focusin":
            (b = "focus"), (p = vc);
            break;
          case "focusout":
            (b = "blur"), (p = vc);
            break;
          case "beforeblur":
          case "afterblur":
            p = vc;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            p = hp;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            p = ak;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            p = Sk;
            break;
          case S0:
          case k0:
          case C0:
            p = uk;
            break;
          case T0:
            p = Ck;
            break;
          case "scroll":
            p = ok;
            break;
          case "wheel":
            p = Ek;
            break;
          case "copy":
          case "cut":
          case "paste":
            p = fk;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            p = mp;
        }
        var x = (t & 4) !== 0,
          w = !x && e === "scroll",
          m = x ? (h !== null ? h + "Capture" : null) : h;
        x = [];
        for (var g = c, v; g !== null; ) {
          v = g;
          var S = v.stateNode;
          if (
            (v.tag === 5 &&
              S !== null &&
              ((v = S),
              m !== null && ((S = Xo(g, m)), S != null && x.push(ri(g, S, v)))),
            w)
          )
            break;
          g = g.return;
        }
        0 < x.length &&
          ((h = new p(h, b, null, n, d)), f.push({ event: h, listeners: x }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (
          ((h = e === "mouseover" || e === "pointerover"),
          (p = e === "mouseout" || e === "pointerout"),
          h &&
            n !== wu &&
            (b = n.relatedTarget || n.fromElement) &&
            (Nr(b) || b[bn]))
        )
          break e;
        if (
          (p || h) &&
          ((h =
            d.window === d
              ? d
              : (h = d.ownerDocument)
              ? h.defaultView || h.parentWindow
              : window),
          p
            ? ((b = n.relatedTarget || n.toElement),
              (p = c),
              (b = b ? Nr(b) : null),
              b !== null &&
                ((w = Xr(b)), b !== w || (b.tag !== 5 && b.tag !== 6)) &&
                (b = null))
            : ((p = null), (b = c)),
          p !== b)
        ) {
          if (
            ((x = hp),
            (S = "onMouseLeave"),
            (m = "onMouseEnter"),
            (g = "mouse"),
            (e === "pointerout" || e === "pointerover") &&
              ((x = mp),
              (S = "onPointerLeave"),
              (m = "onPointerEnter"),
              (g = "pointer")),
            (w = p == null ? h : ds(p)),
            (v = b == null ? h : ds(b)),
            (h = new x(S, g + "leave", p, n, d)),
            (h.target = w),
            (h.relatedTarget = v),
            (S = null),
            Nr(d) === c &&
              ((x = new x(m, g + "enter", b, n, d)),
              (x.target = v),
              (x.relatedTarget = w),
              (S = x)),
            (w = S),
            p && b)
          )
            t: {
              for (x = p, m = b, g = 0, v = x; v; v = os(v)) g++;
              for (v = 0, S = m; S; S = os(S)) v++;
              for (; 0 < g - v; ) (x = os(x)), g--;
              for (; 0 < v - g; ) (m = os(m)), v--;
              for (; g--; ) {
                if (x === m || (m !== null && x === m.alternate)) break t;
                (x = os(x)), (m = os(m));
              }
              x = null;
            }
          else x = null;
          p !== null && Ep(f, h, p, x, !1),
            b !== null && w !== null && Ep(f, w, b, x, !0);
        }
      }
      e: {
        if (
          ((h = c ? ds(c) : window),
          (p = h.nodeName && h.nodeName.toLowerCase()),
          p === "select" || (p === "input" && h.type === "file"))
        )
          var T = Dk;
        else if (vp(h))
          if (y0) T = _k;
          else {
            T = Lk;
            var E = Ik;
          }
        else
          (p = h.nodeName) &&
            p.toLowerCase() === "input" &&
            (h.type === "checkbox" || h.type === "radio") &&
            (T = Ok);
        if (T && (T = T(e, c))) {
          g0(f, T, n, d);
          break e;
        }
        E && E(e, h, c),
          e === "focusout" &&
            (E = h._wrapperState) &&
            E.controlled &&
            h.type === "number" &&
            mu(h, "number", h.value);
      }
      switch (((E = c ? ds(c) : window), e)) {
        case "focusin":
          (vp(E) || E.contentEditable === "true") &&
            ((cs = E), (Pu = c), (Fo = null));
          break;
        case "focusout":
          Fo = Pu = cs = null;
          break;
        case "mousedown":
          Nu = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          (Nu = !1), kp(f, n, d);
          break;
        case "selectionchange":
          if (zk) break;
        case "keydown":
        case "keyup":
          kp(f, n, d);
      }
      var N;
      if (uf)
        e: {
          switch (e) {
            case "compositionstart":
              var j = "onCompositionStart";
              break e;
            case "compositionend":
              j = "onCompositionEnd";
              break e;
            case "compositionupdate":
              j = "onCompositionUpdate";
              break e;
          }
          j = void 0;
        }
      else
        ls
          ? p0(e, n) && (j = "onCompositionEnd")
          : e === "keydown" && n.keyCode === 229 && (j = "onCompositionStart");
      j &&
        (h0 &&
          n.locale !== "ko" &&
          (ls || j !== "onCompositionStart"
            ? j === "onCompositionEnd" && ls && (N = f0())
            : ((Xn = d),
              (af = "value" in Xn ? Xn.value : Xn.textContent),
              (ls = !0))),
        (E = $a(c, j)),
        0 < E.length &&
          ((j = new pp(j, e, null, n, d)),
          f.push({ event: j, listeners: E }),
          N ? (j.data = N) : ((N = m0(n)), N !== null && (j.data = N)))),
        (N = Nk ? jk(e, n) : Rk(e, n)) &&
          ((c = $a(c, "onBeforeInput")),
          0 < c.length &&
            ((d = new pp("onBeforeInput", "beforeinput", null, n, d)),
            f.push({ event: d, listeners: c }),
            (d.data = N)));
    }
    P0(f, t);
  });
}
function ri(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function $a(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var s = e,
      o = s.stateNode;
    s.tag === 5 &&
      o !== null &&
      ((s = o),
      (o = Xo(e, n)),
      o != null && r.unshift(ri(e, o, s)),
      (o = Xo(e, t)),
      o != null && r.push(ri(e, o, s))),
      (e = e.return);
  }
  return r;
}
function os(e) {
  if (e === null) return null;
  do e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Ep(e, t, n, r, s) {
  for (var o = t._reactName, i = []; n !== null && n !== r; ) {
    var a = n,
      l = a.alternate,
      c = a.stateNode;
    if (l !== null && l === r) break;
    a.tag === 5 &&
      c !== null &&
      ((a = c),
      s
        ? ((l = Xo(n, o)), l != null && i.unshift(ri(n, l, a)))
        : s || ((l = Xo(n, o)), l != null && i.push(ri(n, l, a)))),
      (n = n.return);
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var Wk = /\r\n?/g,
  Hk = /\u0000|\uFFFD/g;
function Pp(e) {
  return (typeof e == "string" ? e : "" + e)
    .replace(
      Wk,
      `
`
    )
    .replace(Hk, "");
}
function Ji(e, t, n) {
  if (((t = Pp(t)), Pp(e) !== t && n)) throw Error(_(425));
}
function Ua() {}
var ju = null,
  Ru = null;
function Au(e, t) {
  return (
    e === "textarea" ||
    e === "noscript" ||
    typeof t.children == "string" ||
    typeof t.children == "number" ||
    (typeof t.dangerouslySetInnerHTML == "object" &&
      t.dangerouslySetInnerHTML !== null &&
      t.dangerouslySetInnerHTML.__html != null)
  );
}
var Mu = typeof setTimeout == "function" ? setTimeout : void 0,
  Kk = typeof clearTimeout == "function" ? clearTimeout : void 0,
  Np = typeof Promise == "function" ? Promise : void 0,
  Gk =
    typeof queueMicrotask == "function"
      ? queueMicrotask
      : typeof Np < "u"
      ? function (e) {
          return Np.resolve(null).then(e).catch(Yk);
        }
      : Mu;
function Yk(e) {
  setTimeout(function () {
    throw e;
  });
}
function Ec(e, t) {
  var n = t,
    r = 0;
  do {
    var s = n.nextSibling;
    if ((e.removeChild(n), s && s.nodeType === 8))
      if (((n = s.data), n === "/$")) {
        if (r === 0) {
          e.removeChild(s), Jo(t);
          return;
        }
        r--;
      } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
    n = s;
  } while (n);
  Jo(t);
}
function rr(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function jp(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var eo = Math.random().toString(36).slice(2),
  tn = "__reactFiber$" + eo,
  si = "__reactProps$" + eo,
  bn = "__reactContainer$" + eo,
  Du = "__reactEvents$" + eo,
  Qk = "__reactListeners$" + eo,
  Xk = "__reactHandles$" + eo;
function Nr(e) {
  var t = e[tn];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if ((t = n[bn] || n[tn])) {
      if (
        ((n = t.alternate),
        t.child !== null || (n !== null && n.child !== null))
      )
        for (e = jp(e); e !== null; ) {
          if ((n = e[tn])) return n;
          e = jp(e);
        }
      return t;
    }
    (e = n), (n = e.parentNode);
  }
  return null;
}
function Ni(e) {
  return (
    (e = e[tn] || e[bn]),
    !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3) ? null : e
  );
}
function ds(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(_(33));
}
function jl(e) {
  return e[si] || null;
}
var Iu = [],
  fs = -1;
function gr(e) {
  return { current: e };
}
function fe(e) {
  0 > fs || ((e.current = Iu[fs]), (Iu[fs] = null), fs--);
}
function ce(e, t) {
  fs++, (Iu[fs] = e.current), (e.current = t);
}
var ur = {},
  He = gr(ur),
  st = gr(!1),
  Ur = ur;
function $s(e, t) {
  var n = e.type.contextTypes;
  if (!n) return ur;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
    return r.__reactInternalMemoizedMaskedChildContext;
  var s = {},
    o;
  for (o in n) s[o] = t[o];
  return (
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = t),
      (e.__reactInternalMemoizedMaskedChildContext = s)),
    s
  );
}
function ot(e) {
  return (e = e.childContextTypes), e != null;
}
function Wa() {
  fe(st), fe(He);
}
function Rp(e, t, n) {
  if (He.current !== ur) throw Error(_(168));
  ce(He, t), ce(st, n);
}
function j0(e, t, n) {
  var r = e.stateNode;
  if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
    return n;
  r = r.getChildContext();
  for (var s in r) if (!(s in t)) throw Error(_(108, IS(e) || "Unknown", s));
  return we({}, n, r);
}
function Ha(e) {
  return (
    (e =
      ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) || ur),
    (Ur = He.current),
    ce(He, e),
    ce(st, st.current),
    !0
  );
}
function Ap(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(_(169));
  n
    ? ((e = j0(e, t, Ur)),
      (r.__reactInternalMemoizedMergedChildContext = e),
      fe(st),
      fe(He),
      ce(He, e))
    : fe(st),
    ce(st, n);
}
var mn = null,
  Rl = !1,
  Pc = !1;
function R0(e) {
  mn === null ? (mn = [e]) : mn.push(e);
}
function qk(e) {
  (Rl = !0), R0(e);
}
function yr() {
  if (!Pc && mn !== null) {
    Pc = !0;
    var e = 0,
      t = oe;
    try {
      var n = mn;
      for (oe = 1; e < n.length; e++) {
        var r = n[e];
        do r = r(!0);
        while (r !== null);
      }
      (mn = null), (Rl = !1);
    } catch (s) {
      throw (mn !== null && (mn = mn.slice(e + 1)), t0(nf, yr), s);
    } finally {
      (oe = t), (Pc = !1);
    }
  }
  return null;
}
var hs = [],
  ps = 0,
  Ka = null,
  Ga = 0,
  xt = [],
  wt = 0,
  Wr = null,
  yn = 1,
  vn = "";
function Sr(e, t) {
  (hs[ps++] = Ga), (hs[ps++] = Ka), (Ka = e), (Ga = t);
}
function A0(e, t, n) {
  (xt[wt++] = yn), (xt[wt++] = vn), (xt[wt++] = Wr), (Wr = e);
  var r = yn;
  e = vn;
  var s = 32 - Ut(r) - 1;
  (r &= ~(1 << s)), (n += 1);
  var o = 32 - Ut(t) + s;
  if (30 < o) {
    var i = s - (s % 5);
    (o = (r & ((1 << i) - 1)).toString(32)),
      (r >>= i),
      (s -= i),
      (yn = (1 << (32 - Ut(t) + s)) | (n << s) | r),
      (vn = o + e);
  } else (yn = (1 << o) | (n << s) | r), (vn = e);
}
function ff(e) {
  e.return !== null && (Sr(e, 1), A0(e, 1, 0));
}
function hf(e) {
  for (; e === Ka; )
    (Ka = hs[--ps]), (hs[ps] = null), (Ga = hs[--ps]), (hs[ps] = null);
  for (; e === Wr; )
    (Wr = xt[--wt]),
      (xt[wt] = null),
      (vn = xt[--wt]),
      (xt[wt] = null),
      (yn = xt[--wt]),
      (xt[wt] = null);
}
var ut = null,
  ct = null,
  me = !1,
  Bt = null;
function M0(e, t) {
  var n = bt(5, null, null, 0);
  (n.elementType = "DELETED"),
    (n.stateNode = t),
    (n.return = e),
    (t = e.deletions),
    t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n);
}
function Mp(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return (
        (t =
          t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
            ? null
            : t),
        t !== null
          ? ((e.stateNode = t), (ut = e), (ct = rr(t.firstChild)), !0)
          : !1
      );
    case 6:
      return (
        (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
        t !== null ? ((e.stateNode = t), (ut = e), (ct = null), !0) : !1
      );
    case 13:
      return (
        (t = t.nodeType !== 8 ? null : t),
        t !== null
          ? ((n = Wr !== null ? { id: yn, overflow: vn } : null),
            (e.memoizedState = {
              dehydrated: t,
              treeContext: n,
              retryLane: 1073741824,
            }),
            (n = bt(18, null, null, 0)),
            (n.stateNode = t),
            (n.return = e),
            (e.child = n),
            (ut = e),
            (ct = null),
            !0)
          : !1
      );
    default:
      return !1;
  }
}
function Lu(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Ou(e) {
  if (me) {
    var t = ct;
    if (t) {
      var n = t;
      if (!Mp(e, t)) {
        if (Lu(e)) throw Error(_(418));
        t = rr(n.nextSibling);
        var r = ut;
        t && Mp(e, t)
          ? M0(r, n)
          : ((e.flags = (e.flags & -4097) | 2), (me = !1), (ut = e));
      }
    } else {
      if (Lu(e)) throw Error(_(418));
      (e.flags = (e.flags & -4097) | 2), (me = !1), (ut = e);
    }
  }
}
function Dp(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
    e = e.return;
  ut = e;
}
function ea(e) {
  if (e !== ut) return !1;
  if (!me) return Dp(e), (me = !0), !1;
  var t;
  if (
    ((t = e.tag !== 3) &&
      !(t = e.tag !== 5) &&
      ((t = e.type),
      (t = t !== "head" && t !== "body" && !Au(e.type, e.memoizedProps))),
    t && (t = ct))
  ) {
    if (Lu(e)) throw (D0(), Error(_(418)));
    for (; t; ) M0(e, t), (t = rr(t.nextSibling));
  }
  if ((Dp(e), e.tag === 13)) {
    if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
      throw Error(_(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              ct = rr(e.nextSibling);
              break e;
            }
            t--;
          } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
        }
        e = e.nextSibling;
      }
      ct = null;
    }
  } else ct = ut ? rr(e.stateNode.nextSibling) : null;
  return !0;
}
function D0() {
  for (var e = ct; e; ) e = rr(e.nextSibling);
}
function Us() {
  (ct = ut = null), (me = !1);
}
function pf(e) {
  Bt === null ? (Bt = [e]) : Bt.push(e);
}
var Zk = Rn.ReactCurrentBatchConfig;
function yo(e, t, n) {
  if (
    ((e = n.ref), e !== null && typeof e != "function" && typeof e != "object")
  ) {
    if (n._owner) {
      if (((n = n._owner), n)) {
        if (n.tag !== 1) throw Error(_(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(_(147, e));
      var s = r,
        o = "" + e;
      return t !== null &&
        t.ref !== null &&
        typeof t.ref == "function" &&
        t.ref._stringRef === o
        ? t.ref
        : ((t = function (i) {
            var a = s.refs;
            i === null ? delete a[o] : (a[o] = i);
          }),
          (t._stringRef = o),
          t);
    }
    if (typeof e != "string") throw Error(_(284));
    if (!n._owner) throw Error(_(290, e));
  }
  return e;
}
function ta(e, t) {
  throw (
    ((e = Object.prototype.toString.call(t)),
    Error(
      _(
        31,
        e === "[object Object]"
          ? "object with keys {" + Object.keys(t).join(", ") + "}"
          : e
      )
    ))
  );
}
function Ip(e) {
  var t = e._init;
  return t(e._payload);
}
function I0(e) {
  function t(m, g) {
    if (e) {
      var v = m.deletions;
      v === null ? ((m.deletions = [g]), (m.flags |= 16)) : v.push(g);
    }
  }
  function n(m, g) {
    if (!e) return null;
    for (; g !== null; ) t(m, g), (g = g.sibling);
    return null;
  }
  function r(m, g) {
    for (m = new Map(); g !== null; )
      g.key !== null ? m.set(g.key, g) : m.set(g.index, g), (g = g.sibling);
    return m;
  }
  function s(m, g) {
    return (m = ar(m, g)), (m.index = 0), (m.sibling = null), m;
  }
  function o(m, g, v) {
    return (
      (m.index = v),
      e
        ? ((v = m.alternate),
          v !== null
            ? ((v = v.index), v < g ? ((m.flags |= 2), g) : v)
            : ((m.flags |= 2), g))
        : ((m.flags |= 1048576), g)
    );
  }
  function i(m) {
    return e && m.alternate === null && (m.flags |= 2), m;
  }
  function a(m, g, v, S) {
    return g === null || g.tag !== 6
      ? ((g = Ic(v, m.mode, S)), (g.return = m), g)
      : ((g = s(g, v)), (g.return = m), g);
  }
  function l(m, g, v, S) {
    var T = v.type;
    return T === as
      ? d(m, g, v.props.children, S, v.key)
      : g !== null &&
        (g.elementType === T ||
          (typeof T == "object" &&
            T !== null &&
            T.$$typeof === zn &&
            Ip(T) === g.type))
      ? ((S = s(g, v.props)), (S.ref = yo(m, g, v)), (S.return = m), S)
      : ((S = Pa(v.type, v.key, v.props, null, m.mode, S)),
        (S.ref = yo(m, g, v)),
        (S.return = m),
        S);
  }
  function c(m, g, v, S) {
    return g === null ||
      g.tag !== 4 ||
      g.stateNode.containerInfo !== v.containerInfo ||
      g.stateNode.implementation !== v.implementation
      ? ((g = Lc(v, m.mode, S)), (g.return = m), g)
      : ((g = s(g, v.children || [])), (g.return = m), g);
  }
  function d(m, g, v, S, T) {
    return g === null || g.tag !== 7
      ? ((g = zr(v, m.mode, S, T)), (g.return = m), g)
      : ((g = s(g, v)), (g.return = m), g);
  }
  function f(m, g, v) {
    if ((typeof g == "string" && g !== "") || typeof g == "number")
      return (g = Ic("" + g, m.mode, v)), (g.return = m), g;
    if (typeof g == "object" && g !== null) {
      switch (g.$$typeof) {
        case Wi:
          return (
            (v = Pa(g.type, g.key, g.props, null, m.mode, v)),
            (v.ref = yo(m, null, g)),
            (v.return = m),
            v
          );
        case is:
          return (g = Lc(g, m.mode, v)), (g.return = m), g;
        case zn:
          var S = g._init;
          return f(m, S(g._payload), v);
      }
      if (No(g) || fo(g))
        return (g = zr(g, m.mode, v, null)), (g.return = m), g;
      ta(m, g);
    }
    return null;
  }
  function h(m, g, v, S) {
    var T = g !== null ? g.key : null;
    if ((typeof v == "string" && v !== "") || typeof v == "number")
      return T !== null ? null : a(m, g, "" + v, S);
    if (typeof v == "object" && v !== null) {
      switch (v.$$typeof) {
        case Wi:
          return v.key === T ? l(m, g, v, S) : null;
        case is:
          return v.key === T ? c(m, g, v, S) : null;
        case zn:
          return (T = v._init), h(m, g, T(v._payload), S);
      }
      if (No(v) || fo(v)) return T !== null ? null : d(m, g, v, S, null);
      ta(m, v);
    }
    return null;
  }
  function p(m, g, v, S, T) {
    if ((typeof S == "string" && S !== "") || typeof S == "number")
      return (m = m.get(v) || null), a(g, m, "" + S, T);
    if (typeof S == "object" && S !== null) {
      switch (S.$$typeof) {
        case Wi:
          return (m = m.get(S.key === null ? v : S.key) || null), l(g, m, S, T);
        case is:
          return (m = m.get(S.key === null ? v : S.key) || null), c(g, m, S, T);
        case zn:
          var E = S._init;
          return p(m, g, v, E(S._payload), T);
      }
      if (No(S) || fo(S)) return (m = m.get(v) || null), d(g, m, S, T, null);
      ta(g, S);
    }
    return null;
  }
  function b(m, g, v, S) {
    for (
      var T = null, E = null, N = g, j = (g = 0), I = null;
      N !== null && j < v.length;
      j++
    ) {
      N.index > j ? ((I = N), (N = null)) : (I = N.sibling);
      var D = h(m, N, v[j], S);
      if (D === null) {
        N === null && (N = I);
        break;
      }
      e && N && D.alternate === null && t(m, N),
        (g = o(D, g, j)),
        E === null ? (T = D) : (E.sibling = D),
        (E = D),
        (N = I);
    }
    if (j === v.length) return n(m, N), me && Sr(m, j), T;
    if (N === null) {
      for (; j < v.length; j++)
        (N = f(m, v[j], S)),
          N !== null &&
            ((g = o(N, g, j)), E === null ? (T = N) : (E.sibling = N), (E = N));
      return me && Sr(m, j), T;
    }
    for (N = r(m, N); j < v.length; j++)
      (I = p(N, m, j, v[j], S)),
        I !== null &&
          (e && I.alternate !== null && N.delete(I.key === null ? j : I.key),
          (g = o(I, g, j)),
          E === null ? (T = I) : (E.sibling = I),
          (E = I));
    return (
      e &&
        N.forEach(function (B) {
          return t(m, B);
        }),
      me && Sr(m, j),
      T
    );
  }
  function x(m, g, v, S) {
    var T = fo(v);
    if (typeof T != "function") throw Error(_(150));
    if (((v = T.call(v)), v == null)) throw Error(_(151));
    for (
      var E = (T = null), N = g, j = (g = 0), I = null, D = v.next();
      N !== null && !D.done;
      j++, D = v.next()
    ) {
      N.index > j ? ((I = N), (N = null)) : (I = N.sibling);
      var B = h(m, N, D.value, S);
      if (B === null) {
        N === null && (N = I);
        break;
      }
      e && N && B.alternate === null && t(m, N),
        (g = o(B, g, j)),
        E === null ? (T = B) : (E.sibling = B),
        (E = B),
        (N = I);
    }
    if (D.done) return n(m, N), me && Sr(m, j), T;
    if (N === null) {
      for (; !D.done; j++, D = v.next())
        (D = f(m, D.value, S)),
          D !== null &&
            ((g = o(D, g, j)), E === null ? (T = D) : (E.sibling = D), (E = D));
      return me && Sr(m, j), T;
    }
    for (N = r(m, N); !D.done; j++, D = v.next())
      (D = p(N, m, j, D.value, S)),
        D !== null &&
          (e && D.alternate !== null && N.delete(D.key === null ? j : D.key),
          (g = o(D, g, j)),
          E === null ? (T = D) : (E.sibling = D),
          (E = D));
    return (
      e &&
        N.forEach(function (z) {
          return t(m, z);
        }),
      me && Sr(m, j),
      T
    );
  }
  function w(m, g, v, S) {
    if (
      (typeof v == "object" &&
        v !== null &&
        v.type === as &&
        v.key === null &&
        (v = v.props.children),
      typeof v == "object" && v !== null)
    ) {
      switch (v.$$typeof) {
        case Wi:
          e: {
            for (var T = v.key, E = g; E !== null; ) {
              if (E.key === T) {
                if (((T = v.type), T === as)) {
                  if (E.tag === 7) {
                    n(m, E.sibling),
                      (g = s(E, v.props.children)),
                      (g.return = m),
                      (m = g);
                    break e;
                  }
                } else if (
                  E.elementType === T ||
                  (typeof T == "object" &&
                    T !== null &&
                    T.$$typeof === zn &&
                    Ip(T) === E.type)
                ) {
                  n(m, E.sibling),
                    (g = s(E, v.props)),
                    (g.ref = yo(m, E, v)),
                    (g.return = m),
                    (m = g);
                  break e;
                }
                n(m, E);
                break;
              } else t(m, E);
              E = E.sibling;
            }
            v.type === as
              ? ((g = zr(v.props.children, m.mode, S, v.key)),
                (g.return = m),
                (m = g))
              : ((S = Pa(v.type, v.key, v.props, null, m.mode, S)),
                (S.ref = yo(m, g, v)),
                (S.return = m),
                (m = S));
          }
          return i(m);
        case is:
          e: {
            for (E = v.key; g !== null; ) {
              if (g.key === E)
                if (
                  g.tag === 4 &&
                  g.stateNode.containerInfo === v.containerInfo &&
                  g.stateNode.implementation === v.implementation
                ) {
                  n(m, g.sibling),
                    (g = s(g, v.children || [])),
                    (g.return = m),
                    (m = g);
                  break e;
                } else {
                  n(m, g);
                  break;
                }
              else t(m, g);
              g = g.sibling;
            }
            (g = Lc(v, m.mode, S)), (g.return = m), (m = g);
          }
          return i(m);
        case zn:
          return (E = v._init), w(m, g, E(v._payload), S);
      }
      if (No(v)) return b(m, g, v, S);
      if (fo(v)) return x(m, g, v, S);
      ta(m, v);
    }
    return (typeof v == "string" && v !== "") || typeof v == "number"
      ? ((v = "" + v),
        g !== null && g.tag === 6
          ? (n(m, g.sibling), (g = s(g, v)), (g.return = m), (m = g))
          : (n(m, g), (g = Ic(v, m.mode, S)), (g.return = m), (m = g)),
        i(m))
      : n(m, g);
  }
  return w;
}
var Ws = I0(!0),
  L0 = I0(!1),
  Ya = gr(null),
  Qa = null,
  ms = null,
  mf = null;
function gf() {
  mf = ms = Qa = null;
}
function yf(e) {
  var t = Ya.current;
  fe(Ya), (e._currentValue = t);
}
function _u(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if (
      ((e.childLanes & t) !== t
        ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
        : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
      e === n)
    )
      break;
    e = e.return;
  }
}
function Ns(e, t) {
  (Qa = e),
    (mf = ms = null),
    (e = e.dependencies),
    e !== null &&
      e.firstContext !== null &&
      (e.lanes & t && (nt = !0), (e.firstContext = null));
}
function Tt(e) {
  var t = e._currentValue;
  if (mf !== e)
    if (((e = { context: e, memoizedValue: t, next: null }), ms === null)) {
      if (Qa === null) throw Error(_(308));
      (ms = e), (Qa.dependencies = { lanes: 0, firstContext: e });
    } else ms = ms.next = e;
  return t;
}
var jr = null;
function vf(e) {
  jr === null ? (jr = [e]) : jr.push(e);
}
function O0(e, t, n, r) {
  var s = t.interleaved;
  return (
    s === null ? ((n.next = n), vf(t)) : ((n.next = s.next), (s.next = n)),
    (t.interleaved = n),
    Sn(e, r)
  );
}
function Sn(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
    (e.childLanes |= t),
      (n = e.alternate),
      n !== null && (n.childLanes |= t),
      (n = e),
      (e = e.return);
  return n.tag === 3 ? n.stateNode : null;
}
var Bn = !1;
function xf(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, interleaved: null, lanes: 0 },
    effects: null,
  };
}
function _0(e, t) {
  (e = e.updateQueue),
    t.updateQueue === e &&
      (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects,
      });
}
function xn(e, t) {
  return {
    eventTime: e,
    lane: t,
    tag: 0,
    payload: null,
    callback: null,
    next: null,
  };
}
function sr(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (((r = r.shared), re & 2)) {
    var s = r.pending;
    return (
      s === null ? (t.next = t) : ((t.next = s.next), (s.next = t)),
      (r.pending = t),
      Sn(e, n)
    );
  }
  return (
    (s = r.interleaved),
    s === null ? ((t.next = t), vf(r)) : ((t.next = s.next), (s.next = t)),
    (r.interleaved = t),
    Sn(e, n)
  );
}
function ba(e, t, n) {
  if (
    ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
  ) {
    var r = t.lanes;
    (r &= e.pendingLanes), (n |= r), (t.lanes = n), rf(e, n);
  }
}
function Lp(e, t) {
  var n = e.updateQueue,
    r = e.alternate;
  if (r !== null && ((r = r.updateQueue), n === r)) {
    var s = null,
      o = null;
    if (((n = n.firstBaseUpdate), n !== null)) {
      do {
        var i = {
          eventTime: n.eventTime,
          lane: n.lane,
          tag: n.tag,
          payload: n.payload,
          callback: n.callback,
          next: null,
        };
        o === null ? (s = o = i) : (o = o.next = i), (n = n.next);
      } while (n !== null);
      o === null ? (s = o = t) : (o = o.next = t);
    } else s = o = t;
    (n = {
      baseState: r.baseState,
      firstBaseUpdate: s,
      lastBaseUpdate: o,
      shared: r.shared,
      effects: r.effects,
    }),
      (e.updateQueue = n);
    return;
  }
  (e = n.lastBaseUpdate),
    e === null ? (n.firstBaseUpdate = t) : (e.next = t),
    (n.lastBaseUpdate = t);
}
function Xa(e, t, n, r) {
  var s = e.updateQueue;
  Bn = !1;
  var o = s.firstBaseUpdate,
    i = s.lastBaseUpdate,
    a = s.shared.pending;
  if (a !== null) {
    s.shared.pending = null;
    var l = a,
      c = l.next;
    (l.next = null), i === null ? (o = c) : (i.next = c), (i = l);
    var d = e.alternate;
    d !== null &&
      ((d = d.updateQueue),
      (a = d.lastBaseUpdate),
      a !== i &&
        (a === null ? (d.firstBaseUpdate = c) : (a.next = c),
        (d.lastBaseUpdate = l)));
  }
  if (o !== null) {
    var f = s.baseState;
    (i = 0), (d = c = l = null), (a = o);
    do {
      var h = a.lane,
        p = a.eventTime;
      if ((r & h) === h) {
        d !== null &&
          (d = d.next =
            {
              eventTime: p,
              lane: 0,
              tag: a.tag,
              payload: a.payload,
              callback: a.callback,
              next: null,
            });
        e: {
          var b = e,
            x = a;
          switch (((h = t), (p = n), x.tag)) {
            case 1:
              if (((b = x.payload), typeof b == "function")) {
                f = b.call(p, f, h);
                break e;
              }
              f = b;
              break e;
            case 3:
              b.flags = (b.flags & -65537) | 128;
            case 0:
              if (
                ((b = x.payload),
                (h = typeof b == "function" ? b.call(p, f, h) : b),
                h == null)
              )
                break e;
              f = we({}, f, h);
              break e;
            case 2:
              Bn = !0;
          }
        }
        a.callback !== null &&
          a.lane !== 0 &&
          ((e.flags |= 64),
          (h = s.effects),
          h === null ? (s.effects = [a]) : h.push(a));
      } else
        (p = {
          eventTime: p,
          lane: h,
          tag: a.tag,
          payload: a.payload,
          callback: a.callback,
          next: null,
        }),
          d === null ? ((c = d = p), (l = f)) : (d = d.next = p),
          (i |= h);
      if (((a = a.next), a === null)) {
        if (((a = s.shared.pending), a === null)) break;
        (h = a),
          (a = h.next),
          (h.next = null),
          (s.lastBaseUpdate = h),
          (s.shared.pending = null);
      }
    } while (!0);
    if (
      (d === null && (l = f),
      (s.baseState = l),
      (s.firstBaseUpdate = c),
      (s.lastBaseUpdate = d),
      (t = s.shared.interleaved),
      t !== null)
    ) {
      s = t;
      do (i |= s.lane), (s = s.next);
      while (s !== t);
    } else o === null && (s.shared.lanes = 0);
    (Kr |= i), (e.lanes = i), (e.memoizedState = f);
  }
}
function Op(e, t, n) {
  if (((e = t.effects), (t.effects = null), e !== null))
    for (t = 0; t < e.length; t++) {
      var r = e[t],
        s = r.callback;
      if (s !== null) {
        if (((r.callback = null), (r = n), typeof s != "function"))
          throw Error(_(191, s));
        s.call(r);
      }
    }
}
var ji = {},
  on = gr(ji),
  oi = gr(ji),
  ii = gr(ji);
function Rr(e) {
  if (e === ji) throw Error(_(174));
  return e;
}
function wf(e, t) {
  switch ((ce(ii, t), ce(oi, e), ce(on, ji), (e = t.nodeType), e)) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : yu(null, "");
      break;
    default:
      (e = e === 8 ? t.parentNode : t),
        (t = e.namespaceURI || null),
        (e = e.tagName),
        (t = yu(t, e));
  }
  fe(on), ce(on, t);
}
function Hs() {
  fe(on), fe(oi), fe(ii);
}
function F0(e) {
  Rr(ii.current);
  var t = Rr(on.current),
    n = yu(t, e.type);
  t !== n && (ce(oi, e), ce(on, n));
}
function bf(e) {
  oi.current === e && (fe(on), fe(oi));
}
var ye = gr(0);
function qa(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (
        n !== null &&
        ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
      )
        return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      (t.child.return = t), (t = t.child);
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    (t.sibling.return = t.return), (t = t.sibling);
  }
  return null;
}
var Nc = [];
function Sf() {
  for (var e = 0; e < Nc.length; e++)
    Nc[e]._workInProgressVersionPrimary = null;
  Nc.length = 0;
}
var Sa = Rn.ReactCurrentDispatcher,
  jc = Rn.ReactCurrentBatchConfig,
  Hr = 0,
  xe = null,
  Re = null,
  Me = null,
  Za = !1,
  Vo = !1,
  ai = 0,
  Jk = 0;
function ze() {
  throw Error(_(321));
}
function kf(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++)
    if (!Ht(e[n], t[n])) return !1;
  return !0;
}
function Cf(e, t, n, r, s, o) {
  if (
    ((Hr = o),
    (xe = t),
    (t.memoizedState = null),
    (t.updateQueue = null),
    (t.lanes = 0),
    (Sa.current = e === null || e.memoizedState === null ? r2 : s2),
    (e = n(r, s)),
    Vo)
  ) {
    o = 0;
    do {
      if (((Vo = !1), (ai = 0), 25 <= o)) throw Error(_(301));
      (o += 1),
        (Me = Re = null),
        (t.updateQueue = null),
        (Sa.current = o2),
        (e = n(r, s));
    } while (Vo);
  }
  if (
    ((Sa.current = Ja),
    (t = Re !== null && Re.next !== null),
    (Hr = 0),
    (Me = Re = xe = null),
    (Za = !1),
    t)
  )
    throw Error(_(300));
  return e;
}
function Tf() {
  var e = ai !== 0;
  return (ai = 0), e;
}
function qt() {
  var e = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null,
  };
  return Me === null ? (xe.memoizedState = Me = e) : (Me = Me.next = e), Me;
}
function Et() {
  if (Re === null) {
    var e = xe.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = Re.next;
  var t = Me === null ? xe.memoizedState : Me.next;
  if (t !== null) (Me = t), (Re = e);
  else {
    if (e === null) throw Error(_(310));
    (Re = e),
      (e = {
        memoizedState: Re.memoizedState,
        baseState: Re.baseState,
        baseQueue: Re.baseQueue,
        queue: Re.queue,
        next: null,
      }),
      Me === null ? (xe.memoizedState = Me = e) : (Me = Me.next = e);
  }
  return Me;
}
function li(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Rc(e) {
  var t = Et(),
    n = t.queue;
  if (n === null) throw Error(_(311));
  n.lastRenderedReducer = e;
  var r = Re,
    s = r.baseQueue,
    o = n.pending;
  if (o !== null) {
    if (s !== null) {
      var i = s.next;
      (s.next = o.next), (o.next = i);
    }
    (r.baseQueue = s = o), (n.pending = null);
  }
  if (s !== null) {
    (o = s.next), (r = r.baseState);
    var a = (i = null),
      l = null,
      c = o;
    do {
      var d = c.lane;
      if ((Hr & d) === d)
        l !== null &&
          (l = l.next =
            {
              lane: 0,
              action: c.action,
              hasEagerState: c.hasEagerState,
              eagerState: c.eagerState,
              next: null,
            }),
          (r = c.hasEagerState ? c.eagerState : e(r, c.action));
      else {
        var f = {
          lane: d,
          action: c.action,
          hasEagerState: c.hasEagerState,
          eagerState: c.eagerState,
          next: null,
        };
        l === null ? ((a = l = f), (i = r)) : (l = l.next = f),
          (xe.lanes |= d),
          (Kr |= d);
      }
      c = c.next;
    } while (c !== null && c !== o);
    l === null ? (i = r) : (l.next = a),
      Ht(r, t.memoizedState) || (nt = !0),
      (t.memoizedState = r),
      (t.baseState = i),
      (t.baseQueue = l),
      (n.lastRenderedState = r);
  }
  if (((e = n.interleaved), e !== null)) {
    s = e;
    do (o = s.lane), (xe.lanes |= o), (Kr |= o), (s = s.next);
    while (s !== e);
  } else s === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Ac(e) {
  var t = Et(),
    n = t.queue;
  if (n === null) throw Error(_(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch,
    s = n.pending,
    o = t.memoizedState;
  if (s !== null) {
    n.pending = null;
    var i = (s = s.next);
    do (o = e(o, i.action)), (i = i.next);
    while (i !== s);
    Ht(o, t.memoizedState) || (nt = !0),
      (t.memoizedState = o),
      t.baseQueue === null && (t.baseState = o),
      (n.lastRenderedState = o);
  }
  return [o, r];
}
function V0() {}
function z0(e, t) {
  var n = xe,
    r = Et(),
    s = t(),
    o = !Ht(r.memoizedState, s);
  if (
    (o && ((r.memoizedState = s), (nt = !0)),
    (r = r.queue),
    Ef(U0.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || o || (Me !== null && Me.memoizedState.tag & 1))
  ) {
    if (
      ((n.flags |= 2048),
      ci(9, $0.bind(null, n, r, s, t), void 0, null),
      De === null)
    )
      throw Error(_(349));
    Hr & 30 || B0(n, t, s);
  }
  return s;
}
function B0(e, t, n) {
  (e.flags |= 16384),
    (e = { getSnapshot: t, value: n }),
    (t = xe.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (xe.updateQueue = t),
        (t.stores = [e]))
      : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e));
}
function $0(e, t, n, r) {
  (t.value = n), (t.getSnapshot = r), W0(t) && H0(e);
}
function U0(e, t, n) {
  return n(function () {
    W0(t) && H0(e);
  });
}
function W0(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !Ht(e, n);
  } catch {
    return !0;
  }
}
function H0(e) {
  var t = Sn(e, 1);
  t !== null && Wt(t, e, 1, -1);
}
function _p(e) {
  var t = qt();
  return (
    typeof e == "function" && (e = e()),
    (t.memoizedState = t.baseState = e),
    (e = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: li,
      lastRenderedState: e,
    }),
    (t.queue = e),
    (e = e.dispatch = n2.bind(null, xe, e)),
    [t.memoizedState, e]
  );
}
function ci(e, t, n, r) {
  return (
    (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
    (t = xe.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (xe.updateQueue = t),
        (t.lastEffect = e.next = e))
      : ((n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
    e
  );
}
function K0() {
  return Et().memoizedState;
}
function ka(e, t, n, r) {
  var s = qt();
  (xe.flags |= e),
    (s.memoizedState = ci(1 | t, n, void 0, r === void 0 ? null : r));
}
function Al(e, t, n, r) {
  var s = Et();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (Re !== null) {
    var i = Re.memoizedState;
    if (((o = i.destroy), r !== null && kf(r, i.deps))) {
      s.memoizedState = ci(t, n, o, r);
      return;
    }
  }
  (xe.flags |= e), (s.memoizedState = ci(1 | t, n, o, r));
}
function Fp(e, t) {
  return ka(8390656, 8, e, t);
}
function Ef(e, t) {
  return Al(2048, 8, e, t);
}
function G0(e, t) {
  return Al(4, 2, e, t);
}
function Y0(e, t) {
  return Al(4, 4, e, t);
}
function Q0(e, t) {
  if (typeof t == "function")
    return (
      (e = e()),
      t(e),
      function () {
        t(null);
      }
    );
  if (t != null)
    return (
      (e = e()),
      (t.current = e),
      function () {
        t.current = null;
      }
    );
}
function X0(e, t, n) {
  return (
    (n = n != null ? n.concat([e]) : null), Al(4, 4, Q0.bind(null, t, e), n)
  );
}
function Pf() {}
function q0(e, t) {
  var n = Et();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && kf(t, r[1])
    ? r[0]
    : ((n.memoizedState = [e, t]), e);
}
function Z0(e, t) {
  var n = Et();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && kf(t, r[1])
    ? r[0]
    : ((e = e()), (n.memoizedState = [e, t]), e);
}
function J0(e, t, n) {
  return Hr & 21
    ? (Ht(n, t) || ((n = s0()), (xe.lanes |= n), (Kr |= n), (e.baseState = !0)),
      t)
    : (e.baseState && ((e.baseState = !1), (nt = !0)), (e.memoizedState = n));
}
function e2(e, t) {
  var n = oe;
  (oe = n !== 0 && 4 > n ? n : 4), e(!0);
  var r = jc.transition;
  jc.transition = {};
  try {
    e(!1), t();
  } finally {
    (oe = n), (jc.transition = r);
  }
}
function ev() {
  return Et().memoizedState;
}
function t2(e, t, n) {
  var r = ir(e);
  if (
    ((n = {
      lane: r,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
    tv(e))
  )
    nv(t, n);
  else if (((n = O0(e, t, n, r)), n !== null)) {
    var s = Xe();
    Wt(n, e, r, s), rv(n, t, r);
  }
}
function n2(e, t, n) {
  var r = ir(e),
    s = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (tv(e)) nv(t, s);
  else {
    var o = e.alternate;
    if (
      e.lanes === 0 &&
      (o === null || o.lanes === 0) &&
      ((o = t.lastRenderedReducer), o !== null)
    )
      try {
        var i = t.lastRenderedState,
          a = o(i, n);
        if (((s.hasEagerState = !0), (s.eagerState = a), Ht(a, i))) {
          var l = t.interleaved;
          l === null
            ? ((s.next = s), vf(t))
            : ((s.next = l.next), (l.next = s)),
            (t.interleaved = s);
          return;
        }
      } catch {
      } finally {
      }
    (n = O0(e, t, s, r)),
      n !== null && ((s = Xe()), Wt(n, e, r, s), rv(n, t, r));
  }
}
function tv(e) {
  var t = e.alternate;
  return e === xe || (t !== null && t === xe);
}
function nv(e, t) {
  Vo = Za = !0;
  var n = e.pending;
  n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
    (e.pending = t);
}
function rv(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    (r &= e.pendingLanes), (n |= r), (t.lanes = n), rf(e, n);
  }
}
var Ja = {
    readContext: Tt,
    useCallback: ze,
    useContext: ze,
    useEffect: ze,
    useImperativeHandle: ze,
    useInsertionEffect: ze,
    useLayoutEffect: ze,
    useMemo: ze,
    useReducer: ze,
    useRef: ze,
    useState: ze,
    useDebugValue: ze,
    useDeferredValue: ze,
    useTransition: ze,
    useMutableSource: ze,
    useSyncExternalStore: ze,
    useId: ze,
    unstable_isNewReconciler: !1,
  },
  r2 = {
    readContext: Tt,
    useCallback: function (e, t) {
      return (qt().memoizedState = [e, t === void 0 ? null : t]), e;
    },
    useContext: Tt,
    useEffect: Fp,
    useImperativeHandle: function (e, t, n) {
      return (
        (n = n != null ? n.concat([e]) : null),
        ka(4194308, 4, Q0.bind(null, t, e), n)
      );
    },
    useLayoutEffect: function (e, t) {
      return ka(4194308, 4, e, t);
    },
    useInsertionEffect: function (e, t) {
      return ka(4, 2, e, t);
    },
    useMemo: function (e, t) {
      var n = qt();
      return (
        (t = t === void 0 ? null : t), (e = e()), (n.memoizedState = [e, t]), e
      );
    },
    useReducer: function (e, t, n) {
      var r = qt();
      return (
        (t = n !== void 0 ? n(t) : t),
        (r.memoizedState = r.baseState = t),
        (e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: t,
        }),
        (r.queue = e),
        (e = e.dispatch = t2.bind(null, xe, e)),
        [r.memoizedState, e]
      );
    },
    useRef: function (e) {
      var t = qt();
      return (e = { current: e }), (t.memoizedState = e);
    },
    useState: _p,
    useDebugValue: Pf,
    useDeferredValue: function (e) {
      return (qt().memoizedState = e);
    },
    useTransition: function () {
      var e = _p(!1),
        t = e[0];
      return (e = e2.bind(null, e[1])), (qt().memoizedState = e), [t, e];
    },
    useMutableSource: function () {},
    useSyncExternalStore: function (e, t, n) {
      var r = xe,
        s = qt();
      if (me) {
        if (n === void 0) throw Error(_(407));
        n = n();
      } else {
        if (((n = t()), De === null)) throw Error(_(349));
        Hr & 30 || B0(r, t, n);
      }
      s.memoizedState = n;
      var o = { value: n, getSnapshot: t };
      return (
        (s.queue = o),
        Fp(U0.bind(null, r, o, e), [e]),
        (r.flags |= 2048),
        ci(9, $0.bind(null, r, o, n, t), void 0, null),
        n
      );
    },
    useId: function () {
      var e = qt(),
        t = De.identifierPrefix;
      if (me) {
        var n = vn,
          r = yn;
        (n = (r & ~(1 << (32 - Ut(r) - 1))).toString(32) + n),
          (t = ":" + t + "R" + n),
          (n = ai++),
          0 < n && (t += "H" + n.toString(32)),
          (t += ":");
      } else (n = Jk++), (t = ":" + t + "r" + n.toString(32) + ":");
      return (e.memoizedState = t);
    },
    unstable_isNewReconciler: !1,
  },
  s2 = {
    readContext: Tt,
    useCallback: q0,
    useContext: Tt,
    useEffect: Ef,
    useImperativeHandle: X0,
    useInsertionEffect: G0,
    useLayoutEffect: Y0,
    useMemo: Z0,
    useReducer: Rc,
    useRef: K0,
    useState: function () {
      return Rc(li);
    },
    useDebugValue: Pf,
    useDeferredValue: function (e) {
      var t = Et();
      return J0(t, Re.memoizedState, e);
    },
    useTransition: function () {
      var e = Rc(li)[0],
        t = Et().memoizedState;
      return [e, t];
    },
    useMutableSource: V0,
    useSyncExternalStore: z0,
    useId: ev,
    unstable_isNewReconciler: !1,
  },
  o2 = {
    readContext: Tt,
    useCallback: q0,
    useContext: Tt,
    useEffect: Ef,
    useImperativeHandle: X0,
    useInsertionEffect: G0,
    useLayoutEffect: Y0,
    useMemo: Z0,
    useReducer: Ac,
    useRef: K0,
    useState: function () {
      return Ac(li);
    },
    useDebugValue: Pf,
    useDeferredValue: function (e) {
      var t = Et();
      return Re === null ? (t.memoizedState = e) : J0(t, Re.memoizedState, e);
    },
    useTransition: function () {
      var e = Ac(li)[0],
        t = Et().memoizedState;
      return [e, t];
    },
    useMutableSource: V0,
    useSyncExternalStore: z0,
    useId: ev,
    unstable_isNewReconciler: !1,
  };
function Ot(e, t) {
  if (e && e.defaultProps) {
    (t = we({}, t)), (e = e.defaultProps);
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Fu(e, t, n, r) {
  (t = e.memoizedState),
    (n = n(r, t)),
    (n = n == null ? t : we({}, t, n)),
    (e.memoizedState = n),
    e.lanes === 0 && (e.updateQueue.baseState = n);
}
var Ml = {
  isMounted: function (e) {
    return (e = e._reactInternals) ? Xr(e) === e : !1;
  },
  enqueueSetState: function (e, t, n) {
    e = e._reactInternals;
    var r = Xe(),
      s = ir(e),
      o = xn(r, s);
    (o.payload = t),
      n != null && (o.callback = n),
      (t = sr(e, o, s)),
      t !== null && (Wt(t, e, s, r), ba(t, e, s));
  },
  enqueueReplaceState: function (e, t, n) {
    e = e._reactInternals;
    var r = Xe(),
      s = ir(e),
      o = xn(r, s);
    (o.tag = 1),
      (o.payload = t),
      n != null && (o.callback = n),
      (t = sr(e, o, s)),
      t !== null && (Wt(t, e, s, r), ba(t, e, s));
  },
  enqueueForceUpdate: function (e, t) {
    e = e._reactInternals;
    var n = Xe(),
      r = ir(e),
      s = xn(n, r);
    (s.tag = 2),
      t != null && (s.callback = t),
      (t = sr(e, s, r)),
      t !== null && (Wt(t, e, r, n), ba(t, e, r));
  },
};
function Vp(e, t, n, r, s, o, i) {
  return (
    (e = e.stateNode),
    typeof e.shouldComponentUpdate == "function"
      ? e.shouldComponentUpdate(r, o, i)
      : t.prototype && t.prototype.isPureReactComponent
      ? !ti(n, r) || !ti(s, o)
      : !0
  );
}
function sv(e, t, n) {
  var r = !1,
    s = ur,
    o = t.contextType;
  return (
    typeof o == "object" && o !== null
      ? (o = Tt(o))
      : ((s = ot(t) ? Ur : He.current),
        (r = t.contextTypes),
        (o = (r = r != null) ? $s(e, s) : ur)),
    (t = new t(n, o)),
    (e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null),
    (t.updater = Ml),
    (e.stateNode = t),
    (t._reactInternals = e),
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = s),
      (e.__reactInternalMemoizedMaskedChildContext = o)),
    t
  );
}
function zp(e, t, n, r) {
  (e = t.state),
    typeof t.componentWillReceiveProps == "function" &&
      t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" &&
      t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && Ml.enqueueReplaceState(t, t.state, null);
}
function Vu(e, t, n, r) {
  var s = e.stateNode;
  (s.props = n), (s.state = e.memoizedState), (s.refs = {}), xf(e);
  var o = t.contextType;
  typeof o == "object" && o !== null
    ? (s.context = Tt(o))
    : ((o = ot(t) ? Ur : He.current), (s.context = $s(e, o))),
    (s.state = e.memoizedState),
    (o = t.getDerivedStateFromProps),
    typeof o == "function" && (Fu(e, t, o, n), (s.state = e.memoizedState)),
    typeof t.getDerivedStateFromProps == "function" ||
      typeof s.getSnapshotBeforeUpdate == "function" ||
      (typeof s.UNSAFE_componentWillMount != "function" &&
        typeof s.componentWillMount != "function") ||
      ((t = s.state),
      typeof s.componentWillMount == "function" && s.componentWillMount(),
      typeof s.UNSAFE_componentWillMount == "function" &&
        s.UNSAFE_componentWillMount(),
      t !== s.state && Ml.enqueueReplaceState(s, s.state, null),
      Xa(e, n, s, r),
      (s.state = e.memoizedState)),
    typeof s.componentDidMount == "function" && (e.flags |= 4194308);
}
function Ks(e, t) {
  try {
    var n = "",
      r = t;
    do (n += DS(r)), (r = r.return);
    while (r);
    var s = n;
  } catch (o) {
    s =
      `
Error generating stack: ` +
      o.message +
      `
` +
      o.stack;
  }
  return { value: e, source: t, stack: s, digest: null };
}
function Mc(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function zu(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function () {
      throw n;
    });
  }
}
var i2 = typeof WeakMap == "function" ? WeakMap : Map;
function ov(e, t, n) {
  (n = xn(-1, n)), (n.tag = 3), (n.payload = { element: null });
  var r = t.value;
  return (
    (n.callback = function () {
      tl || ((tl = !0), (Xu = r)), zu(e, t);
    }),
    n
  );
}
function iv(e, t, n) {
  (n = xn(-1, n)), (n.tag = 3);
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var s = t.value;
    (n.payload = function () {
      return r(s);
    }),
      (n.callback = function () {
        zu(e, t);
      });
  }
  var o = e.stateNode;
  return (
    o !== null &&
      typeof o.componentDidCatch == "function" &&
      (n.callback = function () {
        zu(e, t),
          typeof r != "function" &&
            (or === null ? (or = new Set([this])) : or.add(this));
        var i = t.stack;
        this.componentDidCatch(t.value, {
          componentStack: i !== null ? i : "",
        });
      }),
    n
  );
}
function Bp(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new i2();
    var s = new Set();
    r.set(t, s);
  } else (s = r.get(t)), s === void 0 && ((s = new Set()), r.set(t, s));
  s.has(n) || (s.add(n), (e = w2.bind(null, e, t, n)), t.then(e, e));
}
function $p(e) {
  do {
    var t;
    if (
      ((t = e.tag === 13) &&
        ((t = e.memoizedState), (t = t !== null ? t.dehydrated !== null : !0)),
      t)
    )
      return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Up(e, t, n, r, s) {
  return e.mode & 1
    ? ((e.flags |= 65536), (e.lanes = s), e)
    : (e === t
        ? (e.flags |= 65536)
        : ((e.flags |= 128),
          (n.flags |= 131072),
          (n.flags &= -52805),
          n.tag === 1 &&
            (n.alternate === null
              ? (n.tag = 17)
              : ((t = xn(-1, 1)), (t.tag = 2), sr(n, t, 1))),
          (n.lanes |= 1)),
      e);
}
var a2 = Rn.ReactCurrentOwner,
  nt = !1;
function Ge(e, t, n, r) {
  t.child = e === null ? L0(t, null, n, r) : Ws(t, e.child, n, r);
}
function Wp(e, t, n, r, s) {
  n = n.render;
  var o = t.ref;
  return (
    Ns(t, s),
    (r = Cf(e, t, n, r, o, s)),
    (n = Tf()),
    e !== null && !nt
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~s),
        kn(e, t, s))
      : (me && n && ff(t), (t.flags |= 1), Ge(e, t, r, s), t.child)
  );
}
function Hp(e, t, n, r, s) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" &&
      !Lf(o) &&
      o.defaultProps === void 0 &&
      n.compare === null &&
      n.defaultProps === void 0
      ? ((t.tag = 15), (t.type = o), av(e, t, o, r, s))
      : ((e = Pa(n.type, null, r, t, t.mode, s)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e));
  }
  if (((o = e.child), !(e.lanes & s))) {
    var i = o.memoizedProps;
    if (
      ((n = n.compare), (n = n !== null ? n : ti), n(i, r) && e.ref === t.ref)
    )
      return kn(e, t, s);
  }
  return (
    (t.flags |= 1),
    (e = ar(o, r)),
    (e.ref = t.ref),
    (e.return = t),
    (t.child = e)
  );
}
function av(e, t, n, r, s) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (ti(o, r) && e.ref === t.ref)
      if (((nt = !1), (t.pendingProps = r = o), (e.lanes & s) !== 0))
        e.flags & 131072 && (nt = !0);
      else return (t.lanes = e.lanes), kn(e, t, s);
  }
  return Bu(e, t, n, r, s);
}
function lv(e, t, n) {
  var r = t.pendingProps,
    s = r.children,
    o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden")
    if (!(t.mode & 1))
      (t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        ce(ys, at),
        (at |= n);
    else {
      if (!(n & 1073741824))
        return (
          (e = o !== null ? o.baseLanes | n : n),
          (t.lanes = t.childLanes = 1073741824),
          (t.memoizedState = {
            baseLanes: e,
            cachePool: null,
            transitions: null,
          }),
          (t.updateQueue = null),
          ce(ys, at),
          (at |= e),
          null
        );
      (t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        (r = o !== null ? o.baseLanes : n),
        ce(ys, at),
        (at |= r);
    }
  else
    o !== null ? ((r = o.baseLanes | n), (t.memoizedState = null)) : (r = n),
      ce(ys, at),
      (at |= r);
  return Ge(e, t, s, n), t.child;
}
function cv(e, t) {
  var n = t.ref;
  ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
    ((t.flags |= 512), (t.flags |= 2097152));
}
function Bu(e, t, n, r, s) {
  var o = ot(n) ? Ur : He.current;
  return (
    (o = $s(t, o)),
    Ns(t, s),
    (n = Cf(e, t, n, r, o, s)),
    (r = Tf()),
    e !== null && !nt
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~s),
        kn(e, t, s))
      : (me && r && ff(t), (t.flags |= 1), Ge(e, t, n, s), t.child)
  );
}
function Kp(e, t, n, r, s) {
  if (ot(n)) {
    var o = !0;
    Ha(t);
  } else o = !1;
  if ((Ns(t, s), t.stateNode === null))
    Ca(e, t), sv(t, n, r), Vu(t, n, r, s), (r = !0);
  else if (e === null) {
    var i = t.stateNode,
      a = t.memoizedProps;
    i.props = a;
    var l = i.context,
      c = n.contextType;
    typeof c == "object" && c !== null
      ? (c = Tt(c))
      : ((c = ot(n) ? Ur : He.current), (c = $s(t, c)));
    var d = n.getDerivedStateFromProps,
      f =
        typeof d == "function" ||
        typeof i.getSnapshotBeforeUpdate == "function";
    f ||
      (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
        typeof i.componentWillReceiveProps != "function") ||
      ((a !== r || l !== c) && zp(t, i, r, c)),
      (Bn = !1);
    var h = t.memoizedState;
    (i.state = h),
      Xa(t, r, i, s),
      (l = t.memoizedState),
      a !== r || h !== l || st.current || Bn
        ? (typeof d == "function" && (Fu(t, n, d, r), (l = t.memoizedState)),
          (a = Bn || Vp(t, n, a, r, h, l, c))
            ? (f ||
                (typeof i.UNSAFE_componentWillMount != "function" &&
                  typeof i.componentWillMount != "function") ||
                (typeof i.componentWillMount == "function" &&
                  i.componentWillMount(),
                typeof i.UNSAFE_componentWillMount == "function" &&
                  i.UNSAFE_componentWillMount()),
              typeof i.componentDidMount == "function" && (t.flags |= 4194308))
            : (typeof i.componentDidMount == "function" && (t.flags |= 4194308),
              (t.memoizedProps = r),
              (t.memoizedState = l)),
          (i.props = r),
          (i.state = l),
          (i.context = c),
          (r = a))
        : (typeof i.componentDidMount == "function" && (t.flags |= 4194308),
          (r = !1));
  } else {
    (i = t.stateNode),
      _0(e, t),
      (a = t.memoizedProps),
      (c = t.type === t.elementType ? a : Ot(t.type, a)),
      (i.props = c),
      (f = t.pendingProps),
      (h = i.context),
      (l = n.contextType),
      typeof l == "object" && l !== null
        ? (l = Tt(l))
        : ((l = ot(n) ? Ur : He.current), (l = $s(t, l)));
    var p = n.getDerivedStateFromProps;
    (d =
      typeof p == "function" ||
      typeof i.getSnapshotBeforeUpdate == "function") ||
      (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
        typeof i.componentWillReceiveProps != "function") ||
      ((a !== f || h !== l) && zp(t, i, r, l)),
      (Bn = !1),
      (h = t.memoizedState),
      (i.state = h),
      Xa(t, r, i, s);
    var b = t.memoizedState;
    a !== f || h !== b || st.current || Bn
      ? (typeof p == "function" && (Fu(t, n, p, r), (b = t.memoizedState)),
        (c = Bn || Vp(t, n, c, r, h, b, l) || !1)
          ? (d ||
              (typeof i.UNSAFE_componentWillUpdate != "function" &&
                typeof i.componentWillUpdate != "function") ||
              (typeof i.componentWillUpdate == "function" &&
                i.componentWillUpdate(r, b, l),
              typeof i.UNSAFE_componentWillUpdate == "function" &&
                i.UNSAFE_componentWillUpdate(r, b, l)),
            typeof i.componentDidUpdate == "function" && (t.flags |= 4),
            typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024))
          : (typeof i.componentDidUpdate != "function" ||
              (a === e.memoizedProps && h === e.memoizedState) ||
              (t.flags |= 4),
            typeof i.getSnapshotBeforeUpdate != "function" ||
              (a === e.memoizedProps && h === e.memoizedState) ||
              (t.flags |= 1024),
            (t.memoizedProps = r),
            (t.memoizedState = b)),
        (i.props = r),
        (i.state = b),
        (i.context = l),
        (r = c))
      : (typeof i.componentDidUpdate != "function" ||
          (a === e.memoizedProps && h === e.memoizedState) ||
          (t.flags |= 4),
        typeof i.getSnapshotBeforeUpdate != "function" ||
          (a === e.memoizedProps && h === e.memoizedState) ||
          (t.flags |= 1024),
        (r = !1));
  }
  return $u(e, t, n, r, o, s);
}
function $u(e, t, n, r, s, o) {
  cv(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i) return s && Ap(t, n, !1), kn(e, t, o);
  (r = t.stateNode), (a2.current = t);
  var a =
    i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return (
    (t.flags |= 1),
    e !== null && i
      ? ((t.child = Ws(t, e.child, null, o)), (t.child = Ws(t, null, a, o)))
      : Ge(e, t, a, o),
    (t.memoizedState = r.state),
    s && Ap(t, n, !0),
    t.child
  );
}
function uv(e) {
  var t = e.stateNode;
  t.pendingContext
    ? Rp(e, t.pendingContext, t.pendingContext !== t.context)
    : t.context && Rp(e, t.context, !1),
    wf(e, t.containerInfo);
}
function Gp(e, t, n, r, s) {
  return Us(), pf(s), (t.flags |= 256), Ge(e, t, n, r), t.child;
}
var Uu = { dehydrated: null, treeContext: null, retryLane: 0 };
function Wu(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function dv(e, t, n) {
  var r = t.pendingProps,
    s = ye.current,
    o = !1,
    i = (t.flags & 128) !== 0,
    a;
  if (
    ((a = i) ||
      (a = e !== null && e.memoizedState === null ? !1 : (s & 2) !== 0),
    a
      ? ((o = !0), (t.flags &= -129))
      : (e === null || e.memoizedState !== null) && (s |= 1),
    ce(ye, s & 1),
    e === null)
  )
    return (
      Ou(t),
      (e = t.memoizedState),
      e !== null && ((e = e.dehydrated), e !== null)
        ? (t.mode & 1
            ? e.data === "$!"
              ? (t.lanes = 8)
              : (t.lanes = 1073741824)
            : (t.lanes = 1),
          null)
        : ((i = r.children),
          (e = r.fallback),
          o
            ? ((r = t.mode),
              (o = t.child),
              (i = { mode: "hidden", children: i }),
              !(r & 1) && o !== null
                ? ((o.childLanes = 0), (o.pendingProps = i))
                : (o = Ll(i, r, 0, null)),
              (e = zr(e, r, n, null)),
              (o.return = t),
              (e.return = t),
              (o.sibling = e),
              (t.child = o),
              (t.child.memoizedState = Wu(n)),
              (t.memoizedState = Uu),
              e)
            : Nf(t, i))
    );
  if (((s = e.memoizedState), s !== null && ((a = s.dehydrated), a !== null)))
    return l2(e, t, i, r, a, s, n);
  if (o) {
    (o = r.fallback), (i = t.mode), (s = e.child), (a = s.sibling);
    var l = { mode: "hidden", children: r.children };
    return (
      !(i & 1) && t.child !== s
        ? ((r = t.child),
          (r.childLanes = 0),
          (r.pendingProps = l),
          (t.deletions = null))
        : ((r = ar(s, l)), (r.subtreeFlags = s.subtreeFlags & 14680064)),
      a !== null ? (o = ar(a, o)) : ((o = zr(o, i, n, null)), (o.flags |= 2)),
      (o.return = t),
      (r.return = t),
      (r.sibling = o),
      (t.child = r),
      (r = o),
      (o = t.child),
      (i = e.child.memoizedState),
      (i =
        i === null
          ? Wu(n)
          : {
              baseLanes: i.baseLanes | n,
              cachePool: null,
              transitions: i.transitions,
            }),
      (o.memoizedState = i),
      (o.childLanes = e.childLanes & ~n),
      (t.memoizedState = Uu),
      r
    );
  }
  return (
    (o = e.child),
    (e = o.sibling),
    (r = ar(o, { mode: "visible", children: r.children })),
    !(t.mode & 1) && (r.lanes = n),
    (r.return = t),
    (r.sibling = null),
    e !== null &&
      ((n = t.deletions),
      n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
    (t.child = r),
    (t.memoizedState = null),
    r
  );
}
function Nf(e, t) {
  return (
    (t = Ll({ mode: "visible", children: t }, e.mode, 0, null)),
    (t.return = e),
    (e.child = t)
  );
}
function na(e, t, n, r) {
  return (
    r !== null && pf(r),
    Ws(t, e.child, null, n),
    (e = Nf(t, t.pendingProps.children)),
    (e.flags |= 2),
    (t.memoizedState = null),
    e
  );
}
function l2(e, t, n, r, s, o, i) {
  if (n)
    return t.flags & 256
      ? ((t.flags &= -257), (r = Mc(Error(_(422)))), na(e, t, i, r))
      : t.memoizedState !== null
      ? ((t.child = e.child), (t.flags |= 128), null)
      : ((o = r.fallback),
        (s = t.mode),
        (r = Ll({ mode: "visible", children: r.children }, s, 0, null)),
        (o = zr(o, s, i, null)),
        (o.flags |= 2),
        (r.return = t),
        (o.return = t),
        (r.sibling = o),
        (t.child = r),
        t.mode & 1 && Ws(t, e.child, null, i),
        (t.child.memoizedState = Wu(i)),
        (t.memoizedState = Uu),
        o);
  if (!(t.mode & 1)) return na(e, t, i, null);
  if (s.data === "$!") {
    if (((r = s.nextSibling && s.nextSibling.dataset), r)) var a = r.dgst;
    return (r = a), (o = Error(_(419))), (r = Mc(o, r, void 0)), na(e, t, i, r);
  }
  if (((a = (i & e.childLanes) !== 0), nt || a)) {
    if (((r = De), r !== null)) {
      switch (i & -i) {
        case 4:
          s = 2;
          break;
        case 16:
          s = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          s = 32;
          break;
        case 536870912:
          s = 268435456;
          break;
        default:
          s = 0;
      }
      (s = s & (r.suspendedLanes | i) ? 0 : s),
        s !== 0 &&
          s !== o.retryLane &&
          ((o.retryLane = s), Sn(e, s), Wt(r, e, s, -1));
    }
    return If(), (r = Mc(Error(_(421)))), na(e, t, i, r);
  }
  return s.data === "$?"
    ? ((t.flags |= 128),
      (t.child = e.child),
      (t = b2.bind(null, e)),
      (s._reactRetry = t),
      null)
    : ((e = o.treeContext),
      (ct = rr(s.nextSibling)),
      (ut = t),
      (me = !0),
      (Bt = null),
      e !== null &&
        ((xt[wt++] = yn),
        (xt[wt++] = vn),
        (xt[wt++] = Wr),
        (yn = e.id),
        (vn = e.overflow),
        (Wr = t)),
      (t = Nf(t, r.children)),
      (t.flags |= 4096),
      t);
}
function Yp(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), _u(e.return, t, n);
}
function Dc(e, t, n, r, s) {
  var o = e.memoizedState;
  o === null
    ? (e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: s,
      })
    : ((o.isBackwards = t),
      (o.rendering = null),
      (o.renderingStartTime = 0),
      (o.last = r),
      (o.tail = n),
      (o.tailMode = s));
}
function fv(e, t, n) {
  var r = t.pendingProps,
    s = r.revealOrder,
    o = r.tail;
  if ((Ge(e, t, r.children, n), (r = ye.current), r & 2))
    (r = (r & 1) | 2), (t.flags |= 128);
  else {
    if (e !== null && e.flags & 128)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Yp(e, n, t);
        else if (e.tag === 19) Yp(e, n, t);
        else if (e.child !== null) {
          (e.child.return = e), (e = e.child);
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        (e.sibling.return = e.return), (e = e.sibling);
      }
    r &= 1;
  }
  if ((ce(ye, r), !(t.mode & 1))) t.memoizedState = null;
  else
    switch (s) {
      case "forwards":
        for (n = t.child, s = null; n !== null; )
          (e = n.alternate),
            e !== null && qa(e) === null && (s = n),
            (n = n.sibling);
        (n = s),
          n === null
            ? ((s = t.child), (t.child = null))
            : ((s = n.sibling), (n.sibling = null)),
          Dc(t, !1, s, n, o);
        break;
      case "backwards":
        for (n = null, s = t.child, t.child = null; s !== null; ) {
          if (((e = s.alternate), e !== null && qa(e) === null)) {
            t.child = s;
            break;
          }
          (e = s.sibling), (s.sibling = n), (n = s), (s = e);
        }
        Dc(t, !0, n, null, o);
        break;
      case "together":
        Dc(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
  return t.child;
}
function Ca(e, t) {
  !(t.mode & 1) &&
    e !== null &&
    ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
}
function kn(e, t, n) {
  if (
    (e !== null && (t.dependencies = e.dependencies),
    (Kr |= t.lanes),
    !(n & t.childLanes))
  )
    return null;
  if (e !== null && t.child !== e.child) throw Error(_(153));
  if (t.child !== null) {
    for (
      e = t.child, n = ar(e, e.pendingProps), t.child = n, n.return = t;
      e.sibling !== null;

    )
      (e = e.sibling), (n = n.sibling = ar(e, e.pendingProps)), (n.return = t);
    n.sibling = null;
  }
  return t.child;
}
function c2(e, t, n) {
  switch (t.tag) {
    case 3:
      uv(t), Us();
      break;
    case 5:
      F0(t);
      break;
    case 1:
      ot(t.type) && Ha(t);
      break;
    case 4:
      wf(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context,
        s = t.memoizedProps.value;
      ce(Ya, r._currentValue), (r._currentValue = s);
      break;
    case 13:
      if (((r = t.memoizedState), r !== null))
        return r.dehydrated !== null
          ? (ce(ye, ye.current & 1), (t.flags |= 128), null)
          : n & t.child.childLanes
          ? dv(e, t, n)
          : (ce(ye, ye.current & 1),
            (e = kn(e, t, n)),
            e !== null ? e.sibling : null);
      ce(ye, ye.current & 1);
      break;
    case 19:
      if (((r = (n & t.childLanes) !== 0), e.flags & 128)) {
        if (r) return fv(e, t, n);
        t.flags |= 128;
      }
      if (
        ((s = t.memoizedState),
        s !== null &&
          ((s.rendering = null), (s.tail = null), (s.lastEffect = null)),
        ce(ye, ye.current),
        r)
      )
        break;
      return null;
    case 22:
    case 23:
      return (t.lanes = 0), lv(e, t, n);
  }
  return kn(e, t, n);
}
var hv, Hu, pv, mv;
hv = function (e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      (n.child.return = n), (n = n.child);
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    (n.sibling.return = n.return), (n = n.sibling);
  }
};
Hu = function () {};
pv = function (e, t, n, r) {
  var s = e.memoizedProps;
  if (s !== r) {
    (e = t.stateNode), Rr(on.current);
    var o = null;
    switch (n) {
      case "input":
        (s = hu(e, s)), (r = hu(e, r)), (o = []);
        break;
      case "select":
        (s = we({}, s, { value: void 0 })),
          (r = we({}, r, { value: void 0 })),
          (o = []);
        break;
      case "textarea":
        (s = gu(e, s)), (r = gu(e, r)), (o = []);
        break;
      default:
        typeof s.onClick != "function" &&
          typeof r.onClick == "function" &&
          (e.onclick = Ua);
    }
    vu(n, r);
    var i;
    n = null;
    for (c in s)
      if (!r.hasOwnProperty(c) && s.hasOwnProperty(c) && s[c] != null)
        if (c === "style") {
          var a = s[c];
          for (i in a) a.hasOwnProperty(i) && (n || (n = {}), (n[i] = ""));
        } else
          c !== "dangerouslySetInnerHTML" &&
            c !== "children" &&
            c !== "suppressContentEditableWarning" &&
            c !== "suppressHydrationWarning" &&
            c !== "autoFocus" &&
            (Yo.hasOwnProperty(c)
              ? o || (o = [])
              : (o = o || []).push(c, null));
    for (c in r) {
      var l = r[c];
      if (
        ((a = s != null ? s[c] : void 0),
        r.hasOwnProperty(c) && l !== a && (l != null || a != null))
      )
        if (c === "style")
          if (a) {
            for (i in a)
              !a.hasOwnProperty(i) ||
                (l && l.hasOwnProperty(i)) ||
                (n || (n = {}), (n[i] = ""));
            for (i in l)
              l.hasOwnProperty(i) &&
                a[i] !== l[i] &&
                (n || (n = {}), (n[i] = l[i]));
          } else n || (o || (o = []), o.push(c, n)), (n = l);
        else
          c === "dangerouslySetInnerHTML"
            ? ((l = l ? l.__html : void 0),
              (a = a ? a.__html : void 0),
              l != null && a !== l && (o = o || []).push(c, l))
            : c === "children"
            ? (typeof l != "string" && typeof l != "number") ||
              (o = o || []).push(c, "" + l)
            : c !== "suppressContentEditableWarning" &&
              c !== "suppressHydrationWarning" &&
              (Yo.hasOwnProperty(c)
                ? (l != null && c === "onScroll" && de("scroll", e),
                  o || a === l || (o = []))
                : (o = o || []).push(c, l));
    }
    n && (o = o || []).push("style", n);
    var c = o;
    (t.updateQueue = c) && (t.flags |= 4);
  }
};
mv = function (e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function vo(e, t) {
  if (!me)
    switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; )
          t.alternate !== null && (n = t), (t = t.sibling);
        n === null ? (e.tail = null) : (n.sibling = null);
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; )
          n.alternate !== null && (r = n), (n = n.sibling);
        r === null
          ? t || e.tail === null
            ? (e.tail = null)
            : (e.tail.sibling = null)
          : (r.sibling = null);
    }
}
function Be(e) {
  var t = e.alternate !== null && e.alternate.child === e.child,
    n = 0,
    r = 0;
  if (t)
    for (var s = e.child; s !== null; )
      (n |= s.lanes | s.childLanes),
        (r |= s.subtreeFlags & 14680064),
        (r |= s.flags & 14680064),
        (s.return = e),
        (s = s.sibling);
  else
    for (s = e.child; s !== null; )
      (n |= s.lanes | s.childLanes),
        (r |= s.subtreeFlags),
        (r |= s.flags),
        (s.return = e),
        (s = s.sibling);
  return (e.subtreeFlags |= r), (e.childLanes = n), t;
}
function u2(e, t, n) {
  var r = t.pendingProps;
  switch ((hf(t), t.tag)) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return Be(t), null;
    case 1:
      return ot(t.type) && Wa(), Be(t), null;
    case 3:
      return (
        (r = t.stateNode),
        Hs(),
        fe(st),
        fe(He),
        Sf(),
        r.pendingContext &&
          ((r.context = r.pendingContext), (r.pendingContext = null)),
        (e === null || e.child === null) &&
          (ea(t)
            ? (t.flags |= 4)
            : e === null ||
              (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
              ((t.flags |= 1024), Bt !== null && (Ju(Bt), (Bt = null)))),
        Hu(e, t),
        Be(t),
        null
      );
    case 5:
      bf(t);
      var s = Rr(ii.current);
      if (((n = t.type), e !== null && t.stateNode != null))
        pv(e, t, n, r, s),
          e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152));
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(_(166));
          return Be(t), null;
        }
        if (((e = Rr(on.current)), ea(t))) {
          (r = t.stateNode), (n = t.type);
          var o = t.memoizedProps;
          switch (((r[tn] = t), (r[si] = o), (e = (t.mode & 1) !== 0), n)) {
            case "dialog":
              de("cancel", r), de("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              de("load", r);
              break;
            case "video":
            case "audio":
              for (s = 0; s < Ro.length; s++) de(Ro[s], r);
              break;
            case "source":
              de("error", r);
              break;
            case "img":
            case "image":
            case "link":
              de("error", r), de("load", r);
              break;
            case "details":
              de("toggle", r);
              break;
            case "input":
              rp(r, o), de("invalid", r);
              break;
            case "select":
              (r._wrapperState = { wasMultiple: !!o.multiple }),
                de("invalid", r);
              break;
            case "textarea":
              op(r, o), de("invalid", r);
          }
          vu(n, o), (s = null);
          for (var i in o)
            if (o.hasOwnProperty(i)) {
              var a = o[i];
              i === "children"
                ? typeof a == "string"
                  ? r.textContent !== a &&
                    (o.suppressHydrationWarning !== !0 &&
                      Ji(r.textContent, a, e),
                    (s = ["children", a]))
                  : typeof a == "number" &&
                    r.textContent !== "" + a &&
                    (o.suppressHydrationWarning !== !0 &&
                      Ji(r.textContent, a, e),
                    (s = ["children", "" + a]))
                : Yo.hasOwnProperty(i) &&
                  a != null &&
                  i === "onScroll" &&
                  de("scroll", r);
            }
          switch (n) {
            case "input":
              Hi(r), sp(r, o, !0);
              break;
            case "textarea":
              Hi(r), ip(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = Ua);
          }
          (r = s), (t.updateQueue = r), r !== null && (t.flags |= 4);
        } else {
          (i = s.nodeType === 9 ? s : s.ownerDocument),
            e === "http://www.w3.org/1999/xhtml" && (e = Uy(n)),
            e === "http://www.w3.org/1999/xhtml"
              ? n === "script"
                ? ((e = i.createElement("div")),
                  (e.innerHTML = "<script></script>"),
                  (e = e.removeChild(e.firstChild)))
                : typeof r.is == "string"
                ? (e = i.createElement(n, { is: r.is }))
                : ((e = i.createElement(n)),
                  n === "select" &&
                    ((i = e),
                    r.multiple
                      ? (i.multiple = !0)
                      : r.size && (i.size = r.size)))
              : (e = i.createElementNS(e, n)),
            (e[tn] = t),
            (e[si] = r),
            hv(e, t, !1, !1),
            (t.stateNode = e);
          e: {
            switch (((i = xu(n, r)), n)) {
              case "dialog":
                de("cancel", e), de("close", e), (s = r);
                break;
              case "iframe":
              case "object":
              case "embed":
                de("load", e), (s = r);
                break;
              case "video":
              case "audio":
                for (s = 0; s < Ro.length; s++) de(Ro[s], e);
                s = r;
                break;
              case "source":
                de("error", e), (s = r);
                break;
              case "img":
              case "image":
              case "link":
                de("error", e), de("load", e), (s = r);
                break;
              case "details":
                de("toggle", e), (s = r);
                break;
              case "input":
                rp(e, r), (s = hu(e, r)), de("invalid", e);
                break;
              case "option":
                s = r;
                break;
              case "select":
                (e._wrapperState = { wasMultiple: !!r.multiple }),
                  (s = we({}, r, { value: void 0 })),
                  de("invalid", e);
                break;
              case "textarea":
                op(e, r), (s = gu(e, r)), de("invalid", e);
                break;
              default:
                s = r;
            }
            vu(n, s), (a = s);
            for (o in a)
              if (a.hasOwnProperty(o)) {
                var l = a[o];
                o === "style"
                  ? Ky(e, l)
                  : o === "dangerouslySetInnerHTML"
                  ? ((l = l ? l.__html : void 0), l != null && Wy(e, l))
                  : o === "children"
                  ? typeof l == "string"
                    ? (n !== "textarea" || l !== "") && Qo(e, l)
                    : typeof l == "number" && Qo(e, "" + l)
                  : o !== "suppressContentEditableWarning" &&
                    o !== "suppressHydrationWarning" &&
                    o !== "autoFocus" &&
                    (Yo.hasOwnProperty(o)
                      ? l != null && o === "onScroll" && de("scroll", e)
                      : l != null && qd(e, o, l, i));
              }
            switch (n) {
              case "input":
                Hi(e), sp(e, r, !1);
                break;
              case "textarea":
                Hi(e), ip(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + cr(r.value));
                break;
              case "select":
                (e.multiple = !!r.multiple),
                  (o = r.value),
                  o != null
                    ? Cs(e, !!r.multiple, o, !1)
                    : r.defaultValue != null &&
                      Cs(e, !!r.multiple, r.defaultValue, !0);
                break;
              default:
                typeof s.onClick == "function" && (e.onclick = Ua);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
      }
      return Be(t), null;
    case 6:
      if (e && t.stateNode != null) mv(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(_(166));
        if (((n = Rr(ii.current)), Rr(on.current), ea(t))) {
          if (
            ((r = t.stateNode),
            (n = t.memoizedProps),
            (r[tn] = t),
            (o = r.nodeValue !== n) && ((e = ut), e !== null))
          )
            switch (e.tag) {
              case 3:
                Ji(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 &&
                  Ji(r.nodeValue, n, (e.mode & 1) !== 0);
            }
          o && (t.flags |= 4);
        } else
          (r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
            (r[tn] = t),
            (t.stateNode = r);
      }
      return Be(t), null;
    case 13:
      if (
        (fe(ye),
        (r = t.memoizedState),
        e === null ||
          (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
      ) {
        if (me && ct !== null && t.mode & 1 && !(t.flags & 128))
          D0(), Us(), (t.flags |= 98560), (o = !1);
        else if (((o = ea(t)), r !== null && r.dehydrated !== null)) {
          if (e === null) {
            if (!o) throw Error(_(318));
            if (
              ((o = t.memoizedState),
              (o = o !== null ? o.dehydrated : null),
              !o)
            )
              throw Error(_(317));
            o[tn] = t;
          } else
            Us(), !(t.flags & 128) && (t.memoizedState = null), (t.flags |= 4);
          Be(t), (o = !1);
        } else Bt !== null && (Ju(Bt), (Bt = null)), (o = !0);
        if (!o) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128
        ? ((t.lanes = n), t)
        : ((r = r !== null),
          r !== (e !== null && e.memoizedState !== null) &&
            r &&
            ((t.child.flags |= 8192),
            t.mode & 1 &&
              (e === null || ye.current & 1 ? Ae === 0 && (Ae = 3) : If())),
          t.updateQueue !== null && (t.flags |= 4),
          Be(t),
          null);
    case 4:
      return (
        Hs(), Hu(e, t), e === null && ni(t.stateNode.containerInfo), Be(t), null
      );
    case 10:
      return yf(t.type._context), Be(t), null;
    case 17:
      return ot(t.type) && Wa(), Be(t), null;
    case 19:
      if ((fe(ye), (o = t.memoizedState), o === null)) return Be(t), null;
      if (((r = (t.flags & 128) !== 0), (i = o.rendering), i === null))
        if (r) vo(o, !1);
        else {
          if (Ae !== 0 || (e !== null && e.flags & 128))
            for (e = t.child; e !== null; ) {
              if (((i = qa(e)), i !== null)) {
                for (
                  t.flags |= 128,
                    vo(o, !1),
                    r = i.updateQueue,
                    r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                    t.subtreeFlags = 0,
                    r = n,
                    n = t.child;
                  n !== null;

                )
                  (o = n),
                    (e = r),
                    (o.flags &= 14680066),
                    (i = o.alternate),
                    i === null
                      ? ((o.childLanes = 0),
                        (o.lanes = e),
                        (o.child = null),
                        (o.subtreeFlags = 0),
                        (o.memoizedProps = null),
                        (o.memoizedState = null),
                        (o.updateQueue = null),
                        (o.dependencies = null),
                        (o.stateNode = null))
                      : ((o.childLanes = i.childLanes),
                        (o.lanes = i.lanes),
                        (o.child = i.child),
                        (o.subtreeFlags = 0),
                        (o.deletions = null),
                        (o.memoizedProps = i.memoizedProps),
                        (o.memoizedState = i.memoizedState),
                        (o.updateQueue = i.updateQueue),
                        (o.type = i.type),
                        (e = i.dependencies),
                        (o.dependencies =
                          e === null
                            ? null
                            : {
                                lanes: e.lanes,
                                firstContext: e.firstContext,
                              })),
                    (n = n.sibling);
                return ce(ye, (ye.current & 1) | 2), t.child;
              }
              e = e.sibling;
            }
          o.tail !== null &&
            Te() > Gs &&
            ((t.flags |= 128), (r = !0), vo(o, !1), (t.lanes = 4194304));
        }
      else {
        if (!r)
          if (((e = qa(i)), e !== null)) {
            if (
              ((t.flags |= 128),
              (r = !0),
              (n = e.updateQueue),
              n !== null && ((t.updateQueue = n), (t.flags |= 4)),
              vo(o, !0),
              o.tail === null && o.tailMode === "hidden" && !i.alternate && !me)
            )
              return Be(t), null;
          } else
            2 * Te() - o.renderingStartTime > Gs &&
              n !== 1073741824 &&
              ((t.flags |= 128), (r = !0), vo(o, !1), (t.lanes = 4194304));
        o.isBackwards
          ? ((i.sibling = t.child), (t.child = i))
          : ((n = o.last),
            n !== null ? (n.sibling = i) : (t.child = i),
            (o.last = i));
      }
      return o.tail !== null
        ? ((t = o.tail),
          (o.rendering = t),
          (o.tail = t.sibling),
          (o.renderingStartTime = Te()),
          (t.sibling = null),
          (n = ye.current),
          ce(ye, r ? (n & 1) | 2 : n & 1),
          t)
        : (Be(t), null);
    case 22:
    case 23:
      return (
        Df(),
        (r = t.memoizedState !== null),
        e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
        r && t.mode & 1
          ? at & 1073741824 && (Be(t), t.subtreeFlags & 6 && (t.flags |= 8192))
          : Be(t),
        null
      );
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(_(156, t.tag));
}
function d2(e, t) {
  switch ((hf(t), t.tag)) {
    case 1:
      return (
        ot(t.type) && Wa(),
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 3:
      return (
        Hs(),
        fe(st),
        fe(He),
        Sf(),
        (e = t.flags),
        e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 5:
      return bf(t), null;
    case 13:
      if (
        (fe(ye), (e = t.memoizedState), e !== null && e.dehydrated !== null)
      ) {
        if (t.alternate === null) throw Error(_(340));
        Us();
      }
      return (
        (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 19:
      return fe(ye), null;
    case 4:
      return Hs(), null;
    case 10:
      return yf(t.type._context), null;
    case 22:
    case 23:
      return Df(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var ra = !1,
  Ue = !1,
  f2 = typeof WeakSet == "function" ? WeakSet : Set,
  W = null;
function gs(e, t) {
  var n = e.ref;
  if (n !== null)
    if (typeof n == "function")
      try {
        n(null);
      } catch (r) {
        Ce(e, t, r);
      }
    else n.current = null;
}
function Ku(e, t, n) {
  try {
    n();
  } catch (r) {
    Ce(e, t, r);
  }
}
var Qp = !1;
function h2(e, t) {
  if (((ju = za), (e = w0()), df(e))) {
    if ("selectionStart" in e)
      var n = { start: e.selectionStart, end: e.selectionEnd };
    else
      e: {
        n = ((n = e.ownerDocument) && n.defaultView) || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var s = r.anchorOffset,
            o = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, o.nodeType;
          } catch {
            n = null;
            break e;
          }
          var i = 0,
            a = -1,
            l = -1,
            c = 0,
            d = 0,
            f = e,
            h = null;
          t: for (;;) {
            for (
              var p;
              f !== n || (s !== 0 && f.nodeType !== 3) || (a = i + s),
                f !== o || (r !== 0 && f.nodeType !== 3) || (l = i + r),
                f.nodeType === 3 && (i += f.nodeValue.length),
                (p = f.firstChild) !== null;

            )
              (h = f), (f = p);
            for (;;) {
              if (f === e) break t;
              if (
                (h === n && ++c === s && (a = i),
                h === o && ++d === r && (l = i),
                (p = f.nextSibling) !== null)
              )
                break;
              (f = h), (h = f.parentNode);
            }
            f = p;
          }
          n = a === -1 || l === -1 ? null : { start: a, end: l };
        } else n = null;
      }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (Ru = { focusedElem: e, selectionRange: n }, za = !1, W = t; W !== null; )
    if (((t = W), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
      (e.return = t), (W = e);
    else
      for (; W !== null; ) {
        t = W;
        try {
          var b = t.alternate;
          if (t.flags & 1024)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (b !== null) {
                  var x = b.memoizedProps,
                    w = b.memoizedState,
                    m = t.stateNode,
                    g = m.getSnapshotBeforeUpdate(
                      t.elementType === t.type ? x : Ot(t.type, x),
                      w
                    );
                  m.__reactInternalSnapshotBeforeUpdate = g;
                }
                break;
              case 3:
                var v = t.stateNode.containerInfo;
                v.nodeType === 1
                  ? (v.textContent = "")
                  : v.nodeType === 9 &&
                    v.documentElement &&
                    v.removeChild(v.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(_(163));
            }
        } catch (S) {
          Ce(t, t.return, S);
        }
        if (((e = t.sibling), e !== null)) {
          (e.return = t.return), (W = e);
          break;
        }
        W = t.return;
      }
  return (b = Qp), (Qp = !1), b;
}
function zo(e, t, n) {
  var r = t.updateQueue;
  if (((r = r !== null ? r.lastEffect : null), r !== null)) {
    var s = (r = r.next);
    do {
      if ((s.tag & e) === e) {
        var o = s.destroy;
        (s.destroy = void 0), o !== void 0 && Ku(t, n, o);
      }
      s = s.next;
    } while (s !== r);
  }
}
function Dl(e, t) {
  if (
    ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
  ) {
    var n = (t = t.next);
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function Gu(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : (t.current = e);
  }
}
function gv(e) {
  var t = e.alternate;
  t !== null && ((e.alternate = null), gv(t)),
    (e.child = null),
    (e.deletions = null),
    (e.sibling = null),
    e.tag === 5 &&
      ((t = e.stateNode),
      t !== null &&
        (delete t[tn], delete t[si], delete t[Du], delete t[Qk], delete t[Xk])),
    (e.stateNode = null),
    (e.return = null),
    (e.dependencies = null),
    (e.memoizedProps = null),
    (e.memoizedState = null),
    (e.pendingProps = null),
    (e.stateNode = null),
    (e.updateQueue = null);
}
function yv(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Xp(e) {
  e: for (;;) {
    for (; e.sibling === null; ) {
      if (e.return === null || yv(e.return)) return null;
      e = e.return;
    }
    for (
      e.sibling.return = e.return, e = e.sibling;
      e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

    ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      (e.child.return = e), (e = e.child);
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Yu(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    (e = e.stateNode),
      t
        ? n.nodeType === 8
          ? n.parentNode.insertBefore(e, t)
          : n.insertBefore(e, t)
        : (n.nodeType === 8
            ? ((t = n.parentNode), t.insertBefore(e, n))
            : ((t = n), t.appendChild(e)),
          (n = n._reactRootContainer),
          n != null || t.onclick !== null || (t.onclick = Ua));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (Yu(e, t, n), e = e.sibling; e !== null; ) Yu(e, t, n), (e = e.sibling);
}
function Qu(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    (e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && ((e = e.child), e !== null))
    for (Qu(e, t, n), e = e.sibling; e !== null; ) Qu(e, t, n), (e = e.sibling);
}
var Le = null,
  zt = !1;
function Ln(e, t, n) {
  for (n = n.child; n !== null; ) vv(e, t, n), (n = n.sibling);
}
function vv(e, t, n) {
  if (sn && typeof sn.onCommitFiberUnmount == "function")
    try {
      sn.onCommitFiberUnmount(Tl, n);
    } catch {}
  switch (n.tag) {
    case 5:
      Ue || gs(n, t);
    case 6:
      var r = Le,
        s = zt;
      (Le = null),
        Ln(e, t, n),
        (Le = r),
        (zt = s),
        Le !== null &&
          (zt
            ? ((e = Le),
              (n = n.stateNode),
              e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n))
            : Le.removeChild(n.stateNode));
      break;
    case 18:
      Le !== null &&
        (zt
          ? ((e = Le),
            (n = n.stateNode),
            e.nodeType === 8
              ? Ec(e.parentNode, n)
              : e.nodeType === 1 && Ec(e, n),
            Jo(e))
          : Ec(Le, n.stateNode));
      break;
    case 4:
      (r = Le),
        (s = zt),
        (Le = n.stateNode.containerInfo),
        (zt = !0),
        Ln(e, t, n),
        (Le = r),
        (zt = s);
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (
        !Ue &&
        ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
      ) {
        s = r = r.next;
        do {
          var o = s,
            i = o.destroy;
          (o = o.tag),
            i !== void 0 && (o & 2 || o & 4) && Ku(n, t, i),
            (s = s.next);
        } while (s !== r);
      }
      Ln(e, t, n);
      break;
    case 1:
      if (
        !Ue &&
        (gs(n, t),
        (r = n.stateNode),
        typeof r.componentWillUnmount == "function")
      )
        try {
          (r.props = n.memoizedProps),
            (r.state = n.memoizedState),
            r.componentWillUnmount();
        } catch (a) {
          Ce(n, t, a);
        }
      Ln(e, t, n);
      break;
    case 21:
      Ln(e, t, n);
      break;
    case 22:
      n.mode & 1
        ? ((Ue = (r = Ue) || n.memoizedState !== null), Ln(e, t, n), (Ue = r))
        : Ln(e, t, n);
      break;
    default:
      Ln(e, t, n);
  }
}
function qp(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new f2()),
      t.forEach(function (r) {
        var s = S2.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(s, s));
      });
  }
}
function Mt(e, t) {
  var n = t.deletions;
  if (n !== null)
    for (var r = 0; r < n.length; r++) {
      var s = n[r];
      try {
        var o = e,
          i = t,
          a = i;
        e: for (; a !== null; ) {
          switch (a.tag) {
            case 5:
              (Le = a.stateNode), (zt = !1);
              break e;
            case 3:
              (Le = a.stateNode.containerInfo), (zt = !0);
              break e;
            case 4:
              (Le = a.stateNode.containerInfo), (zt = !0);
              break e;
          }
          a = a.return;
        }
        if (Le === null) throw Error(_(160));
        vv(o, i, s), (Le = null), (zt = !1);
        var l = s.alternate;
        l !== null && (l.return = null), (s.return = null);
      } catch (c) {
        Ce(s, t, c);
      }
    }
  if (t.subtreeFlags & 12854)
    for (t = t.child; t !== null; ) xv(t, e), (t = t.sibling);
}
function xv(e, t) {
  var n = e.alternate,
    r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ((Mt(t, e), Xt(e), r & 4)) {
        try {
          zo(3, e, e.return), Dl(3, e);
        } catch (x) {
          Ce(e, e.return, x);
        }
        try {
          zo(5, e, e.return);
        } catch (x) {
          Ce(e, e.return, x);
        }
      }
      break;
    case 1:
      Mt(t, e), Xt(e), r & 512 && n !== null && gs(n, n.return);
      break;
    case 5:
      if (
        (Mt(t, e),
        Xt(e),
        r & 512 && n !== null && gs(n, n.return),
        e.flags & 32)
      ) {
        var s = e.stateNode;
        try {
          Qo(s, "");
        } catch (x) {
          Ce(e, e.return, x);
        }
      }
      if (r & 4 && ((s = e.stateNode), s != null)) {
        var o = e.memoizedProps,
          i = n !== null ? n.memoizedProps : o,
          a = e.type,
          l = e.updateQueue;
        if (((e.updateQueue = null), l !== null))
          try {
            a === "input" && o.type === "radio" && o.name != null && By(s, o),
              xu(a, i);
            var c = xu(a, o);
            for (i = 0; i < l.length; i += 2) {
              var d = l[i],
                f = l[i + 1];
              d === "style"
                ? Ky(s, f)
                : d === "dangerouslySetInnerHTML"
                ? Wy(s, f)
                : d === "children"
                ? Qo(s, f)
                : qd(s, d, f, c);
            }
            switch (a) {
              case "input":
                pu(s, o);
                break;
              case "textarea":
                $y(s, o);
                break;
              case "select":
                var h = s._wrapperState.wasMultiple;
                s._wrapperState.wasMultiple = !!o.multiple;
                var p = o.value;
                p != null
                  ? Cs(s, !!o.multiple, p, !1)
                  : h !== !!o.multiple &&
                    (o.defaultValue != null
                      ? Cs(s, !!o.multiple, o.defaultValue, !0)
                      : Cs(s, !!o.multiple, o.multiple ? [] : "", !1));
            }
            s[si] = o;
          } catch (x) {
            Ce(e, e.return, x);
          }
      }
      break;
    case 6:
      if ((Mt(t, e), Xt(e), r & 4)) {
        if (e.stateNode === null) throw Error(_(162));
        (s = e.stateNode), (o = e.memoizedProps);
        try {
          s.nodeValue = o;
        } catch (x) {
          Ce(e, e.return, x);
        }
      }
      break;
    case 3:
      if (
        (Mt(t, e), Xt(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
      )
        try {
          Jo(t.containerInfo);
        } catch (x) {
          Ce(e, e.return, x);
        }
      break;
    case 4:
      Mt(t, e), Xt(e);
      break;
    case 13:
      Mt(t, e),
        Xt(e),
        (s = e.child),
        s.flags & 8192 &&
          ((o = s.memoizedState !== null),
          (s.stateNode.isHidden = o),
          !o ||
            (s.alternate !== null && s.alternate.memoizedState !== null) ||
            (Af = Te())),
        r & 4 && qp(e);
      break;
    case 22:
      if (
        ((d = n !== null && n.memoizedState !== null),
        e.mode & 1 ? ((Ue = (c = Ue) || d), Mt(t, e), (Ue = c)) : Mt(t, e),
        Xt(e),
        r & 8192)
      ) {
        if (
          ((c = e.memoizedState !== null),
          (e.stateNode.isHidden = c) && !d && e.mode & 1)
        )
          for (W = e, d = e.child; d !== null; ) {
            for (f = W = d; W !== null; ) {
              switch (((h = W), (p = h.child), h.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  zo(4, h, h.return);
                  break;
                case 1:
                  gs(h, h.return);
                  var b = h.stateNode;
                  if (typeof b.componentWillUnmount == "function") {
                    (r = h), (n = h.return);
                    try {
                      (t = r),
                        (b.props = t.memoizedProps),
                        (b.state = t.memoizedState),
                        b.componentWillUnmount();
                    } catch (x) {
                      Ce(r, n, x);
                    }
                  }
                  break;
                case 5:
                  gs(h, h.return);
                  break;
                case 22:
                  if (h.memoizedState !== null) {
                    Jp(f);
                    continue;
                  }
              }
              p !== null ? ((p.return = h), (W = p)) : Jp(f);
            }
            d = d.sibling;
          }
        e: for (d = null, f = e; ; ) {
          if (f.tag === 5) {
            if (d === null) {
              d = f;
              try {
                (s = f.stateNode),
                  c
                    ? ((o = s.style),
                      typeof o.setProperty == "function"
                        ? o.setProperty("display", "none", "important")
                        : (o.display = "none"))
                    : ((a = f.stateNode),
                      (l = f.memoizedProps.style),
                      (i =
                        l != null && l.hasOwnProperty("display")
                          ? l.display
                          : null),
                      (a.style.display = Hy("display", i)));
              } catch (x) {
                Ce(e, e.return, x);
              }
            }
          } else if (f.tag === 6) {
            if (d === null)
              try {
                f.stateNode.nodeValue = c ? "" : f.memoizedProps;
              } catch (x) {
                Ce(e, e.return, x);
              }
          } else if (
            ((f.tag !== 22 && f.tag !== 23) ||
              f.memoizedState === null ||
              f === e) &&
            f.child !== null
          ) {
            (f.child.return = f), (f = f.child);
            continue;
          }
          if (f === e) break e;
          for (; f.sibling === null; ) {
            if (f.return === null || f.return === e) break e;
            d === f && (d = null), (f = f.return);
          }
          d === f && (d = null), (f.sibling.return = f.return), (f = f.sibling);
        }
      }
      break;
    case 19:
      Mt(t, e), Xt(e), r & 4 && qp(e);
      break;
    case 21:
      break;
    default:
      Mt(t, e), Xt(e);
  }
}
function Xt(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (yv(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(_(160));
      }
      switch (r.tag) {
        case 5:
          var s = r.stateNode;
          r.flags & 32 && (Qo(s, ""), (r.flags &= -33));
          var o = Xp(e);
          Qu(e, o, s);
          break;
        case 3:
        case 4:
          var i = r.stateNode.containerInfo,
            a = Xp(e);
          Yu(e, a, i);
          break;
        default:
          throw Error(_(161));
      }
    } catch (l) {
      Ce(e, e.return, l);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function p2(e, t, n) {
  (W = e), wv(e);
}
function wv(e, t, n) {
  for (var r = (e.mode & 1) !== 0; W !== null; ) {
    var s = W,
      o = s.child;
    if (s.tag === 22 && r) {
      var i = s.memoizedState !== null || ra;
      if (!i) {
        var a = s.alternate,
          l = (a !== null && a.memoizedState !== null) || Ue;
        a = ra;
        var c = Ue;
        if (((ra = i), (Ue = l) && !c))
          for (W = s; W !== null; )
            (i = W),
              (l = i.child),
              i.tag === 22 && i.memoizedState !== null
                ? em(s)
                : l !== null
                ? ((l.return = i), (W = l))
                : em(s);
        for (; o !== null; ) (W = o), wv(o), (o = o.sibling);
        (W = s), (ra = a), (Ue = c);
      }
      Zp(e);
    } else
      s.subtreeFlags & 8772 && o !== null ? ((o.return = s), (W = o)) : Zp(e);
  }
}
function Zp(e) {
  for (; W !== null; ) {
    var t = W;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Ue || Dl(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !Ue)
                if (n === null) r.componentDidMount();
                else {
                  var s =
                    t.elementType === t.type
                      ? n.memoizedProps
                      : Ot(t.type, n.memoizedProps);
                  r.componentDidUpdate(
                    s,
                    n.memoizedState,
                    r.__reactInternalSnapshotBeforeUpdate
                  );
                }
              var o = t.updateQueue;
              o !== null && Op(t, o, r);
              break;
            case 3:
              var i = t.updateQueue;
              if (i !== null) {
                if (((n = null), t.child !== null))
                  switch (t.child.tag) {
                    case 5:
                      n = t.child.stateNode;
                      break;
                    case 1:
                      n = t.child.stateNode;
                  }
                Op(t, i, n);
              }
              break;
            case 5:
              var a = t.stateNode;
              if (n === null && t.flags & 4) {
                n = a;
                var l = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    l.autoFocus && n.focus();
                    break;
                  case "img":
                    l.src && (n.src = l.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var c = t.alternate;
                if (c !== null) {
                  var d = c.memoizedState;
                  if (d !== null) {
                    var f = d.dehydrated;
                    f !== null && Jo(f);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(_(163));
          }
        Ue || (t.flags & 512 && Gu(t));
      } catch (h) {
        Ce(t, t.return, h);
      }
    }
    if (t === e) {
      W = null;
      break;
    }
    if (((n = t.sibling), n !== null)) {
      (n.return = t.return), (W = n);
      break;
    }
    W = t.return;
  }
}
function Jp(e) {
  for (; W !== null; ) {
    var t = W;
    if (t === e) {
      W = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      (n.return = t.return), (W = n);
      break;
    }
    W = t.return;
  }
}
function em(e) {
  for (; W !== null; ) {
    var t = W;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            Dl(4, t);
          } catch (l) {
            Ce(t, n, l);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var s = t.return;
            try {
              r.componentDidMount();
            } catch (l) {
              Ce(t, s, l);
            }
          }
          var o = t.return;
          try {
            Gu(t);
          } catch (l) {
            Ce(t, o, l);
          }
          break;
        case 5:
          var i = t.return;
          try {
            Gu(t);
          } catch (l) {
            Ce(t, i, l);
          }
      }
    } catch (l) {
      Ce(t, t.return, l);
    }
    if (t === e) {
      W = null;
      break;
    }
    var a = t.sibling;
    if (a !== null) {
      (a.return = t.return), (W = a);
      break;
    }
    W = t.return;
  }
}
var m2 = Math.ceil,
  el = Rn.ReactCurrentDispatcher,
  jf = Rn.ReactCurrentOwner,
  kt = Rn.ReactCurrentBatchConfig,
  re = 0,
  De = null,
  Pe = null,
  _e = 0,
  at = 0,
  ys = gr(0),
  Ae = 0,
  ui = null,
  Kr = 0,
  Il = 0,
  Rf = 0,
  Bo = null,
  tt = null,
  Af = 0,
  Gs = 1 / 0,
  pn = null,
  tl = !1,
  Xu = null,
  or = null,
  sa = !1,
  qn = null,
  nl = 0,
  $o = 0,
  qu = null,
  Ta = -1,
  Ea = 0;
function Xe() {
  return re & 6 ? Te() : Ta !== -1 ? Ta : (Ta = Te());
}
function ir(e) {
  return e.mode & 1
    ? re & 2 && _e !== 0
      ? _e & -_e
      : Zk.transition !== null
      ? (Ea === 0 && (Ea = s0()), Ea)
      : ((e = oe),
        e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : d0(e.type))),
        e)
    : 1;
}
function Wt(e, t, n, r) {
  if (50 < $o) throw (($o = 0), (qu = null), Error(_(185)));
  Ei(e, n, r),
    (!(re & 2) || e !== De) &&
      (e === De && (!(re & 2) && (Il |= n), Ae === 4 && Un(e, _e)),
      it(e, r),
      n === 1 && re === 0 && !(t.mode & 1) && ((Gs = Te() + 500), Rl && yr()));
}
function it(e, t) {
  var n = e.callbackNode;
  ZS(e, t);
  var r = Va(e, e === De ? _e : 0);
  if (r === 0)
    n !== null && cp(n), (e.callbackNode = null), (e.callbackPriority = 0);
  else if (((t = r & -r), e.callbackPriority !== t)) {
    if ((n != null && cp(n), t === 1))
      e.tag === 0 ? qk(tm.bind(null, e)) : R0(tm.bind(null, e)),
        Gk(function () {
          !(re & 6) && yr();
        }),
        (n = null);
    else {
      switch (o0(r)) {
        case 1:
          n = nf;
          break;
        case 4:
          n = n0;
          break;
        case 16:
          n = Fa;
          break;
        case 536870912:
          n = r0;
          break;
        default:
          n = Fa;
      }
      n = Nv(n, bv.bind(null, e));
    }
    (e.callbackPriority = t), (e.callbackNode = n);
  }
}
function bv(e, t) {
  if (((Ta = -1), (Ea = 0), re & 6)) throw Error(_(327));
  var n = e.callbackNode;
  if (js() && e.callbackNode !== n) return null;
  var r = Va(e, e === De ? _e : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = rl(e, r);
  else {
    t = r;
    var s = re;
    re |= 2;
    var o = kv();
    (De !== e || _e !== t) && ((pn = null), (Gs = Te() + 500), Vr(e, t));
    do
      try {
        v2();
        break;
      } catch (a) {
        Sv(e, a);
      }
    while (!0);
    gf(),
      (el.current = o),
      (re = s),
      Pe !== null ? (t = 0) : ((De = null), (_e = 0), (t = Ae));
  }
  if (t !== 0) {
    if (
      (t === 2 && ((s = Cu(e)), s !== 0 && ((r = s), (t = Zu(e, s)))), t === 1)
    )
      throw ((n = ui), Vr(e, 0), Un(e, r), it(e, Te()), n);
    if (t === 6) Un(e, r);
    else {
      if (
        ((s = e.current.alternate),
        !(r & 30) &&
          !g2(s) &&
          ((t = rl(e, r)),
          t === 2 && ((o = Cu(e)), o !== 0 && ((r = o), (t = Zu(e, o)))),
          t === 1))
      )
        throw ((n = ui), Vr(e, 0), Un(e, r), it(e, Te()), n);
      switch (((e.finishedWork = s), (e.finishedLanes = r), t)) {
        case 0:
        case 1:
          throw Error(_(345));
        case 2:
          kr(e, tt, pn);
          break;
        case 3:
          if (
            (Un(e, r), (r & 130023424) === r && ((t = Af + 500 - Te()), 10 < t))
          ) {
            if (Va(e, 0) !== 0) break;
            if (((s = e.suspendedLanes), (s & r) !== r)) {
              Xe(), (e.pingedLanes |= e.suspendedLanes & s);
              break;
            }
            e.timeoutHandle = Mu(kr.bind(null, e, tt, pn), t);
            break;
          }
          kr(e, tt, pn);
          break;
        case 4:
          if ((Un(e, r), (r & 4194240) === r)) break;
          for (t = e.eventTimes, s = -1; 0 < r; ) {
            var i = 31 - Ut(r);
            (o = 1 << i), (i = t[i]), i > s && (s = i), (r &= ~o);
          }
          if (
            ((r = s),
            (r = Te() - r),
            (r =
              (120 > r
                ? 120
                : 480 > r
                ? 480
                : 1080 > r
                ? 1080
                : 1920 > r
                ? 1920
                : 3e3 > r
                ? 3e3
                : 4320 > r
                ? 4320
                : 1960 * m2(r / 1960)) - r),
            10 < r)
          ) {
            e.timeoutHandle = Mu(kr.bind(null, e, tt, pn), r);
            break;
          }
          kr(e, tt, pn);
          break;
        case 5:
          kr(e, tt, pn);
          break;
        default:
          throw Error(_(329));
      }
    }
  }
  return it(e, Te()), e.callbackNode === n ? bv.bind(null, e) : null;
}
function Zu(e, t) {
  var n = Bo;
  return (
    e.current.memoizedState.isDehydrated && (Vr(e, t).flags |= 256),
    (e = rl(e, t)),
    e !== 2 && ((t = tt), (tt = n), t !== null && Ju(t)),
    e
  );
}
function Ju(e) {
  tt === null ? (tt = e) : tt.push.apply(tt, e);
}
function g2(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && ((n = n.stores), n !== null))
        for (var r = 0; r < n.length; r++) {
          var s = n[r],
            o = s.getSnapshot;
          s = s.value;
          try {
            if (!Ht(o(), s)) return !1;
          } catch {
            return !1;
          }
        }
    }
    if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
      (n.return = t), (t = n);
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      (t.sibling.return = t.return), (t = t.sibling);
    }
  }
  return !0;
}
function Un(e, t) {
  for (
    t &= ~Rf,
      t &= ~Il,
      e.suspendedLanes |= t,
      e.pingedLanes &= ~t,
      e = e.expirationTimes;
    0 < t;

  ) {
    var n = 31 - Ut(t),
      r = 1 << n;
    (e[n] = -1), (t &= ~r);
  }
}
function tm(e) {
  if (re & 6) throw Error(_(327));
  js();
  var t = Va(e, 0);
  if (!(t & 1)) return it(e, Te()), null;
  var n = rl(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Cu(e);
    r !== 0 && ((t = r), (n = Zu(e, r)));
  }
  if (n === 1) throw ((n = ui), Vr(e, 0), Un(e, t), it(e, Te()), n);
  if (n === 6) throw Error(_(345));
  return (
    (e.finishedWork = e.current.alternate),
    (e.finishedLanes = t),
    kr(e, tt, pn),
    it(e, Te()),
    null
  );
}
function Mf(e, t) {
  var n = re;
  re |= 1;
  try {
    return e(t);
  } finally {
    (re = n), re === 0 && ((Gs = Te() + 500), Rl && yr());
  }
}
function Gr(e) {
  qn !== null && qn.tag === 0 && !(re & 6) && js();
  var t = re;
  re |= 1;
  var n = kt.transition,
    r = oe;
  try {
    if (((kt.transition = null), (oe = 1), e)) return e();
  } finally {
    (oe = r), (kt.transition = n), (re = t), !(re & 6) && yr();
  }
}
function Df() {
  (at = ys.current), fe(ys);
}
function Vr(e, t) {
  (e.finishedWork = null), (e.finishedLanes = 0);
  var n = e.timeoutHandle;
  if ((n !== -1 && ((e.timeoutHandle = -1), Kk(n)), Pe !== null))
    for (n = Pe.return; n !== null; ) {
      var r = n;
      switch ((hf(r), r.tag)) {
        case 1:
          (r = r.type.childContextTypes), r != null && Wa();
          break;
        case 3:
          Hs(), fe(st), fe(He), Sf();
          break;
        case 5:
          bf(r);
          break;
        case 4:
          Hs();
          break;
        case 13:
          fe(ye);
          break;
        case 19:
          fe(ye);
          break;
        case 10:
          yf(r.type._context);
          break;
        case 22:
        case 23:
          Df();
      }
      n = n.return;
    }
  if (
    ((De = e),
    (Pe = e = ar(e.current, null)),
    (_e = at = t),
    (Ae = 0),
    (ui = null),
    (Rf = Il = Kr = 0),
    (tt = Bo = null),
    jr !== null)
  ) {
    for (t = 0; t < jr.length; t++)
      if (((n = jr[t]), (r = n.interleaved), r !== null)) {
        n.interleaved = null;
        var s = r.next,
          o = n.pending;
        if (o !== null) {
          var i = o.next;
          (o.next = s), (r.next = i);
        }
        n.pending = r;
      }
    jr = null;
  }
  return e;
}
function Sv(e, t) {
  do {
    var n = Pe;
    try {
      if ((gf(), (Sa.current = Ja), Za)) {
        for (var r = xe.memoizedState; r !== null; ) {
          var s = r.queue;
          s !== null && (s.pending = null), (r = r.next);
        }
        Za = !1;
      }
      if (
        ((Hr = 0),
        (Me = Re = xe = null),
        (Vo = !1),
        (ai = 0),
        (jf.current = null),
        n === null || n.return === null)
      ) {
        (Ae = 1), (ui = t), (Pe = null);
        break;
      }
      e: {
        var o = e,
          i = n.return,
          a = n,
          l = t;
        if (
          ((t = _e),
          (a.flags |= 32768),
          l !== null && typeof l == "object" && typeof l.then == "function")
        ) {
          var c = l,
            d = a,
            f = d.tag;
          if (!(d.mode & 1) && (f === 0 || f === 11 || f === 15)) {
            var h = d.alternate;
            h
              ? ((d.updateQueue = h.updateQueue),
                (d.memoizedState = h.memoizedState),
                (d.lanes = h.lanes))
              : ((d.updateQueue = null), (d.memoizedState = null));
          }
          var p = $p(i);
          if (p !== null) {
            (p.flags &= -257),
              Up(p, i, a, o, t),
              p.mode & 1 && Bp(o, c, t),
              (t = p),
              (l = c);
            var b = t.updateQueue;
            if (b === null) {
              var x = new Set();
              x.add(l), (t.updateQueue = x);
            } else b.add(l);
            break e;
          } else {
            if (!(t & 1)) {
              Bp(o, c, t), If();
              break e;
            }
            l = Error(_(426));
          }
        } else if (me && a.mode & 1) {
          var w = $p(i);
          if (w !== null) {
            !(w.flags & 65536) && (w.flags |= 256),
              Up(w, i, a, o, t),
              pf(Ks(l, a));
            break e;
          }
        }
        (o = l = Ks(l, a)),
          Ae !== 4 && (Ae = 2),
          Bo === null ? (Bo = [o]) : Bo.push(o),
          (o = i);
        do {
          switch (o.tag) {
            case 3:
              (o.flags |= 65536), (t &= -t), (o.lanes |= t);
              var m = ov(o, l, t);
              Lp(o, m);
              break e;
            case 1:
              a = l;
              var g = o.type,
                v = o.stateNode;
              if (
                !(o.flags & 128) &&
                (typeof g.getDerivedStateFromError == "function" ||
                  (v !== null &&
                    typeof v.componentDidCatch == "function" &&
                    (or === null || !or.has(v))))
              ) {
                (o.flags |= 65536), (t &= -t), (o.lanes |= t);
                var S = iv(o, a, t);
                Lp(o, S);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      Tv(n);
    } catch (T) {
      (t = T), Pe === n && n !== null && (Pe = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function kv() {
  var e = el.current;
  return (el.current = Ja), e === null ? Ja : e;
}
function If() {
  (Ae === 0 || Ae === 3 || Ae === 2) && (Ae = 4),
    De === null || (!(Kr & 268435455) && !(Il & 268435455)) || Un(De, _e);
}
function rl(e, t) {
  var n = re;
  re |= 2;
  var r = kv();
  (De !== e || _e !== t) && ((pn = null), Vr(e, t));
  do
    try {
      y2();
      break;
    } catch (s) {
      Sv(e, s);
    }
  while (!0);
  if ((gf(), (re = n), (el.current = r), Pe !== null)) throw Error(_(261));
  return (De = null), (_e = 0), Ae;
}
function y2() {
  for (; Pe !== null; ) Cv(Pe);
}
function v2() {
  for (; Pe !== null && !US(); ) Cv(Pe);
}
function Cv(e) {
  var t = Pv(e.alternate, e, at);
  (e.memoizedProps = e.pendingProps),
    t === null ? Tv(e) : (Pe = t),
    (jf.current = null);
}
function Tv(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (((e = t.return), t.flags & 32768)) {
      if (((n = d2(n, t)), n !== null)) {
        (n.flags &= 32767), (Pe = n);
        return;
      }
      if (e !== null)
        (e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null);
      else {
        (Ae = 6), (Pe = null);
        return;
      }
    } else if (((n = u2(n, t, at)), n !== null)) {
      Pe = n;
      return;
    }
    if (((t = t.sibling), t !== null)) {
      Pe = t;
      return;
    }
    Pe = t = e;
  } while (t !== null);
  Ae === 0 && (Ae = 5);
}
function kr(e, t, n) {
  var r = oe,
    s = kt.transition;
  try {
    (kt.transition = null), (oe = 1), x2(e, t, n, r);
  } finally {
    (kt.transition = s), (oe = r);
  }
  return null;
}
function x2(e, t, n, r) {
  do js();
  while (qn !== null);
  if (re & 6) throw Error(_(327));
  n = e.finishedWork;
  var s = e.finishedLanes;
  if (n === null) return null;
  if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
    throw Error(_(177));
  (e.callbackNode = null), (e.callbackPriority = 0);
  var o = n.lanes | n.childLanes;
  if (
    (JS(e, o),
    e === De && ((Pe = De = null), (_e = 0)),
    (!(n.subtreeFlags & 2064) && !(n.flags & 2064)) ||
      sa ||
      ((sa = !0),
      Nv(Fa, function () {
        return js(), null;
      })),
    (o = (n.flags & 15990) !== 0),
    n.subtreeFlags & 15990 || o)
  ) {
    (o = kt.transition), (kt.transition = null);
    var i = oe;
    oe = 1;
    var a = re;
    (re |= 4),
      (jf.current = null),
      h2(e, n),
      xv(n, e),
      Vk(Ru),
      (za = !!ju),
      (Ru = ju = null),
      (e.current = n),
      p2(n),
      WS(),
      (re = a),
      (oe = i),
      (kt.transition = o);
  } else e.current = n;
  if (
    (sa && ((sa = !1), (qn = e), (nl = s)),
    (o = e.pendingLanes),
    o === 0 && (or = null),
    GS(n.stateNode),
    it(e, Te()),
    t !== null)
  )
    for (r = e.onRecoverableError, n = 0; n < t.length; n++)
      (s = t[n]), r(s.value, { componentStack: s.stack, digest: s.digest });
  if (tl) throw ((tl = !1), (e = Xu), (Xu = null), e);
  return (
    nl & 1 && e.tag !== 0 && js(),
    (o = e.pendingLanes),
    o & 1 ? (e === qu ? $o++ : (($o = 0), (qu = e))) : ($o = 0),
    yr(),
    null
  );
}
function js() {
  if (qn !== null) {
    var e = o0(nl),
      t = kt.transition,
      n = oe;
    try {
      if (((kt.transition = null), (oe = 16 > e ? 16 : e), qn === null))
        var r = !1;
      else {
        if (((e = qn), (qn = null), (nl = 0), re & 6)) throw Error(_(331));
        var s = re;
        for (re |= 4, W = e.current; W !== null; ) {
          var o = W,
            i = o.child;
          if (W.flags & 16) {
            var a = o.deletions;
            if (a !== null) {
              for (var l = 0; l < a.length; l++) {
                var c = a[l];
                for (W = c; W !== null; ) {
                  var d = W;
                  switch (d.tag) {
                    case 0:
                    case 11:
                    case 15:
                      zo(8, d, o);
                  }
                  var f = d.child;
                  if (f !== null) (f.return = d), (W = f);
                  else
                    for (; W !== null; ) {
                      d = W;
                      var h = d.sibling,
                        p = d.return;
                      if ((gv(d), d === c)) {
                        W = null;
                        break;
                      }
                      if (h !== null) {
                        (h.return = p), (W = h);
                        break;
                      }
                      W = p;
                    }
                }
              }
              var b = o.alternate;
              if (b !== null) {
                var x = b.child;
                if (x !== null) {
                  b.child = null;
                  do {
                    var w = x.sibling;
                    (x.sibling = null), (x = w);
                  } while (x !== null);
                }
              }
              W = o;
            }
          }
          if (o.subtreeFlags & 2064 && i !== null) (i.return = o), (W = i);
          else
            e: for (; W !== null; ) {
              if (((o = W), o.flags & 2048))
                switch (o.tag) {
                  case 0:
                  case 11:
                  case 15:
                    zo(9, o, o.return);
                }
              var m = o.sibling;
              if (m !== null) {
                (m.return = o.return), (W = m);
                break e;
              }
              W = o.return;
            }
        }
        var g = e.current;
        for (W = g; W !== null; ) {
          i = W;
          var v = i.child;
          if (i.subtreeFlags & 2064 && v !== null) (v.return = i), (W = v);
          else
            e: for (i = g; W !== null; ) {
              if (((a = W), a.flags & 2048))
                try {
                  switch (a.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Dl(9, a);
                  }
                } catch (T) {
                  Ce(a, a.return, T);
                }
              if (a === i) {
                W = null;
                break e;
              }
              var S = a.sibling;
              if (S !== null) {
                (S.return = a.return), (W = S);
                break e;
              }
              W = a.return;
            }
        }
        if (
          ((re = s), yr(), sn && typeof sn.onPostCommitFiberRoot == "function")
        )
          try {
            sn.onPostCommitFiberRoot(Tl, e);
          } catch {}
        r = !0;
      }
      return r;
    } finally {
      (oe = n), (kt.transition = t);
    }
  }
  return !1;
}
function nm(e, t, n) {
  (t = Ks(n, t)),
    (t = ov(e, t, 1)),
    (e = sr(e, t, 1)),
    (t = Xe()),
    e !== null && (Ei(e, 1, t), it(e, t));
}
function Ce(e, t, n) {
  if (e.tag === 3) nm(e, e, n);
  else
    for (; t !== null; ) {
      if (t.tag === 3) {
        nm(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (
          typeof t.type.getDerivedStateFromError == "function" ||
          (typeof r.componentDidCatch == "function" &&
            (or === null || !or.has(r)))
        ) {
          (e = Ks(n, e)),
            (e = iv(t, e, 1)),
            (t = sr(t, e, 1)),
            (e = Xe()),
            t !== null && (Ei(t, 1, e), it(t, e));
          break;
        }
      }
      t = t.return;
    }
}
function w2(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t),
    (t = Xe()),
    (e.pingedLanes |= e.suspendedLanes & n),
    De === e &&
      (_e & n) === n &&
      (Ae === 4 || (Ae === 3 && (_e & 130023424) === _e && 500 > Te() - Af)
        ? Vr(e, 0)
        : (Rf |= n)),
    it(e, t);
}
function Ev(e, t) {
  t === 0 &&
    (e.mode & 1
      ? ((t = Yi), (Yi <<= 1), !(Yi & 130023424) && (Yi = 4194304))
      : (t = 1));
  var n = Xe();
  (e = Sn(e, t)), e !== null && (Ei(e, t, n), it(e, n));
}
function b2(e) {
  var t = e.memoizedState,
    n = 0;
  t !== null && (n = t.retryLane), Ev(e, n);
}
function S2(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode,
        s = e.memoizedState;
      s !== null && (n = s.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(_(314));
  }
  r !== null && r.delete(t), Ev(e, n);
}
var Pv;
Pv = function (e, t, n) {
  if (e !== null)
    if (e.memoizedProps !== t.pendingProps || st.current) nt = !0;
    else {
      if (!(e.lanes & n) && !(t.flags & 128)) return (nt = !1), c2(e, t, n);
      nt = !!(e.flags & 131072);
    }
  else (nt = !1), me && t.flags & 1048576 && A0(t, Ga, t.index);
  switch (((t.lanes = 0), t.tag)) {
    case 2:
      var r = t.type;
      Ca(e, t), (e = t.pendingProps);
      var s = $s(t, He.current);
      Ns(t, n), (s = Cf(null, t, r, e, s, n));
      var o = Tf();
      return (
        (t.flags |= 1),
        typeof s == "object" &&
        s !== null &&
        typeof s.render == "function" &&
        s.$$typeof === void 0
          ? ((t.tag = 1),
            (t.memoizedState = null),
            (t.updateQueue = null),
            ot(r) ? ((o = !0), Ha(t)) : (o = !1),
            (t.memoizedState =
              s.state !== null && s.state !== void 0 ? s.state : null),
            xf(t),
            (s.updater = Ml),
            (t.stateNode = s),
            (s._reactInternals = t),
            Vu(t, r, e, n),
            (t = $u(null, t, r, !0, o, n)))
          : ((t.tag = 0), me && o && ff(t), Ge(null, t, s, n), (t = t.child)),
        t
      );
    case 16:
      r = t.elementType;
      e: {
        switch (
          (Ca(e, t),
          (e = t.pendingProps),
          (s = r._init),
          (r = s(r._payload)),
          (t.type = r),
          (s = t.tag = C2(r)),
          (e = Ot(r, e)),
          s)
        ) {
          case 0:
            t = Bu(null, t, r, e, n);
            break e;
          case 1:
            t = Kp(null, t, r, e, n);
            break e;
          case 11:
            t = Wp(null, t, r, e, n);
            break e;
          case 14:
            t = Hp(null, t, r, Ot(r.type, e), n);
            break e;
        }
        throw Error(_(306, r, ""));
      }
      return t;
    case 0:
      return (
        (r = t.type),
        (s = t.pendingProps),
        (s = t.elementType === r ? s : Ot(r, s)),
        Bu(e, t, r, s, n)
      );
    case 1:
      return (
        (r = t.type),
        (s = t.pendingProps),
        (s = t.elementType === r ? s : Ot(r, s)),
        Kp(e, t, r, s, n)
      );
    case 3:
      e: {
        if ((uv(t), e === null)) throw Error(_(387));
        (r = t.pendingProps),
          (o = t.memoizedState),
          (s = o.element),
          _0(e, t),
          Xa(t, r, null, n);
        var i = t.memoizedState;
        if (((r = i.element), o.isDehydrated))
          if (
            ((o = {
              element: r,
              isDehydrated: !1,
              cache: i.cache,
              pendingSuspenseBoundaries: i.pendingSuspenseBoundaries,
              transitions: i.transitions,
            }),
            (t.updateQueue.baseState = o),
            (t.memoizedState = o),
            t.flags & 256)
          ) {
            (s = Ks(Error(_(423)), t)), (t = Gp(e, t, r, n, s));
            break e;
          } else if (r !== s) {
            (s = Ks(Error(_(424)), t)), (t = Gp(e, t, r, n, s));
            break e;
          } else
            for (
              ct = rr(t.stateNode.containerInfo.firstChild),
                ut = t,
                me = !0,
                Bt = null,
                n = L0(t, null, r, n),
                t.child = n;
              n;

            )
              (n.flags = (n.flags & -3) | 4096), (n = n.sibling);
        else {
          if ((Us(), r === s)) {
            t = kn(e, t, n);
            break e;
          }
          Ge(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return (
        F0(t),
        e === null && Ou(t),
        (r = t.type),
        (s = t.pendingProps),
        (o = e !== null ? e.memoizedProps : null),
        (i = s.children),
        Au(r, s) ? (i = null) : o !== null && Au(r, o) && (t.flags |= 32),
        cv(e, t),
        Ge(e, t, i, n),
        t.child
      );
    case 6:
      return e === null && Ou(t), null;
    case 13:
      return dv(e, t, n);
    case 4:
      return (
        wf(t, t.stateNode.containerInfo),
        (r = t.pendingProps),
        e === null ? (t.child = Ws(t, null, r, n)) : Ge(e, t, r, n),
        t.child
      );
    case 11:
      return (
        (r = t.type),
        (s = t.pendingProps),
        (s = t.elementType === r ? s : Ot(r, s)),
        Wp(e, t, r, s, n)
      );
    case 7:
      return Ge(e, t, t.pendingProps, n), t.child;
    case 8:
      return Ge(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return Ge(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (
          ((r = t.type._context),
          (s = t.pendingProps),
          (o = t.memoizedProps),
          (i = s.value),
          ce(Ya, r._currentValue),
          (r._currentValue = i),
          o !== null)
        )
          if (Ht(o.value, i)) {
            if (o.children === s.children && !st.current) {
              t = kn(e, t, n);
              break e;
            }
          } else
            for (o = t.child, o !== null && (o.return = t); o !== null; ) {
              var a = o.dependencies;
              if (a !== null) {
                i = o.child;
                for (var l = a.firstContext; l !== null; ) {
                  if (l.context === r) {
                    if (o.tag === 1) {
                      (l = xn(-1, n & -n)), (l.tag = 2);
                      var c = o.updateQueue;
                      if (c !== null) {
                        c = c.shared;
                        var d = c.pending;
                        d === null
                          ? (l.next = l)
                          : ((l.next = d.next), (d.next = l)),
                          (c.pending = l);
                      }
                    }
                    (o.lanes |= n),
                      (l = o.alternate),
                      l !== null && (l.lanes |= n),
                      _u(o.return, n, t),
                      (a.lanes |= n);
                    break;
                  }
                  l = l.next;
                }
              } else if (o.tag === 10) i = o.type === t.type ? null : o.child;
              else if (o.tag === 18) {
                if (((i = o.return), i === null)) throw Error(_(341));
                (i.lanes |= n),
                  (a = i.alternate),
                  a !== null && (a.lanes |= n),
                  _u(i, n, t),
                  (i = o.sibling);
              } else i = o.child;
              if (i !== null) i.return = o;
              else
                for (i = o; i !== null; ) {
                  if (i === t) {
                    i = null;
                    break;
                  }
                  if (((o = i.sibling), o !== null)) {
                    (o.return = i.return), (i = o);
                    break;
                  }
                  i = i.return;
                }
              o = i;
            }
        Ge(e, t, s.children, n), (t = t.child);
      }
      return t;
    case 9:
      return (
        (s = t.type),
        (r = t.pendingProps.children),
        Ns(t, n),
        (s = Tt(s)),
        (r = r(s)),
        (t.flags |= 1),
        Ge(e, t, r, n),
        t.child
      );
    case 14:
      return (
        (r = t.type),
        (s = Ot(r, t.pendingProps)),
        (s = Ot(r.type, s)),
        Hp(e, t, r, s, n)
      );
    case 15:
      return av(e, t, t.type, t.pendingProps, n);
    case 17:
      return (
        (r = t.type),
        (s = t.pendingProps),
        (s = t.elementType === r ? s : Ot(r, s)),
        Ca(e, t),
        (t.tag = 1),
        ot(r) ? ((e = !0), Ha(t)) : (e = !1),
        Ns(t, n),
        sv(t, r, s),
        Vu(t, r, s, n),
        $u(null, t, r, !0, e, n)
      );
    case 19:
      return fv(e, t, n);
    case 22:
      return lv(e, t, n);
  }
  throw Error(_(156, t.tag));
};
function Nv(e, t) {
  return t0(e, t);
}
function k2(e, t, n, r) {
  (this.tag = e),
    (this.key = n),
    (this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null),
    (this.index = 0),
    (this.ref = null),
    (this.pendingProps = t),
    (this.dependencies =
      this.memoizedState =
      this.updateQueue =
      this.memoizedProps =
        null),
    (this.mode = r),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null);
}
function bt(e, t, n, r) {
  return new k2(e, t, n, r);
}
function Lf(e) {
  return (e = e.prototype), !(!e || !e.isReactComponent);
}
function C2(e) {
  if (typeof e == "function") return Lf(e) ? 1 : 0;
  if (e != null) {
    if (((e = e.$$typeof), e === Jd)) return 11;
    if (e === ef) return 14;
  }
  return 2;
}
function ar(e, t) {
  var n = e.alternate;
  return (
    n === null
      ? ((n = bt(e.tag, t, e.key, e.mode)),
        (n.elementType = e.elementType),
        (n.type = e.type),
        (n.stateNode = e.stateNode),
        (n.alternate = e),
        (e.alternate = n))
      : ((n.pendingProps = t),
        (n.type = e.type),
        (n.flags = 0),
        (n.subtreeFlags = 0),
        (n.deletions = null)),
    (n.flags = e.flags & 14680064),
    (n.childLanes = e.childLanes),
    (n.lanes = e.lanes),
    (n.child = e.child),
    (n.memoizedProps = e.memoizedProps),
    (n.memoizedState = e.memoizedState),
    (n.updateQueue = e.updateQueue),
    (t = e.dependencies),
    (n.dependencies =
      t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
    (n.sibling = e.sibling),
    (n.index = e.index),
    (n.ref = e.ref),
    n
  );
}
function Pa(e, t, n, r, s, o) {
  var i = 2;
  if (((r = e), typeof e == "function")) Lf(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else
    e: switch (e) {
      case as:
        return zr(n.children, s, o, t);
      case Zd:
        (i = 8), (s |= 8);
        break;
      case cu:
        return (
          (e = bt(12, n, t, s | 2)), (e.elementType = cu), (e.lanes = o), e
        );
      case uu:
        return (e = bt(13, n, t, s)), (e.elementType = uu), (e.lanes = o), e;
      case du:
        return (e = bt(19, n, t, s)), (e.elementType = du), (e.lanes = o), e;
      case Fy:
        return Ll(n, s, o, t);
      default:
        if (typeof e == "object" && e !== null)
          switch (e.$$typeof) {
            case Oy:
              i = 10;
              break e;
            case _y:
              i = 9;
              break e;
            case Jd:
              i = 11;
              break e;
            case ef:
              i = 14;
              break e;
            case zn:
              (i = 16), (r = null);
              break e;
          }
        throw Error(_(130, e == null ? e : typeof e, ""));
    }
  return (
    (t = bt(i, n, t, s)), (t.elementType = e), (t.type = r), (t.lanes = o), t
  );
}
function zr(e, t, n, r) {
  return (e = bt(7, e, r, t)), (e.lanes = n), e;
}
function Ll(e, t, n, r) {
  return (
    (e = bt(22, e, r, t)),
    (e.elementType = Fy),
    (e.lanes = n),
    (e.stateNode = { isHidden: !1 }),
    e
  );
}
function Ic(e, t, n) {
  return (e = bt(6, e, null, t)), (e.lanes = n), e;
}
function Lc(e, t, n) {
  return (
    (t = bt(4, e.children !== null ? e.children : [], e.key, t)),
    (t.lanes = n),
    (t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation,
    }),
    t
  );
}
function T2(e, t, n, r, s) {
  (this.tag = t),
    (this.containerInfo = e),
    (this.finishedWork =
      this.pingCache =
      this.current =
      this.pendingChildren =
        null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = mc(0)),
    (this.expirationTimes = mc(-1)),
    (this.entangledLanes =
      this.finishedLanes =
      this.mutableReadLanes =
      this.expiredLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = mc(0)),
    (this.identifierPrefix = r),
    (this.onRecoverableError = s),
    (this.mutableSourceEagerHydrationData = null);
}
function Of(e, t, n, r, s, o, i, a, l) {
  return (
    (e = new T2(e, t, n, a, l)),
    t === 1 ? ((t = 1), o === !0 && (t |= 8)) : (t = 0),
    (o = bt(3, null, null, t)),
    (e.current = o),
    (o.stateNode = e),
    (o.memoizedState = {
      element: r,
      isDehydrated: n,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null,
    }),
    xf(o),
    e
  );
}
function E2(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: is,
    key: r == null ? null : "" + r,
    children: e,
    containerInfo: t,
    implementation: n,
  };
}
function jv(e) {
  if (!e) return ur;
  e = e._reactInternals;
  e: {
    if (Xr(e) !== e || e.tag !== 1) throw Error(_(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (ot(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(_(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (ot(n)) return j0(e, n, t);
  }
  return t;
}
function Rv(e, t, n, r, s, o, i, a, l) {
  return (
    (e = Of(n, r, !0, e, s, o, i, a, l)),
    (e.context = jv(null)),
    (n = e.current),
    (r = Xe()),
    (s = ir(n)),
    (o = xn(r, s)),
    (o.callback = t ?? null),
    sr(n, o, s),
    (e.current.lanes = s),
    Ei(e, s, r),
    it(e, r),
    e
  );
}
function Ol(e, t, n, r) {
  var s = t.current,
    o = Xe(),
    i = ir(s);
  return (
    (n = jv(n)),
    t.context === null ? (t.context = n) : (t.pendingContext = n),
    (t = xn(o, i)),
    (t.payload = { element: e }),
    (r = r === void 0 ? null : r),
    r !== null && (t.callback = r),
    (e = sr(s, t, i)),
    e !== null && (Wt(e, s, i, o), ba(e, s, i)),
    i
  );
}
function sl(e) {
  if (((e = e.current), !e.child)) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function rm(e, t) {
  if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function _f(e, t) {
  rm(e, t), (e = e.alternate) && rm(e, t);
}
function P2() {
  return null;
}
var Av =
  typeof reportError == "function"
    ? reportError
    : function (e) {
        console.error(e);
      };
function Ff(e) {
  this._internalRoot = e;
}
_l.prototype.render = Ff.prototype.render = function (e) {
  var t = this._internalRoot;
  if (t === null) throw Error(_(409));
  Ol(e, t, null, null);
};
_l.prototype.unmount = Ff.prototype.unmount = function () {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    Gr(function () {
      Ol(null, e, null, null);
    }),
      (t[bn] = null);
  }
};
function _l(e) {
  this._internalRoot = e;
}
_l.prototype.unstable_scheduleHydration = function (e) {
  if (e) {
    var t = l0();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < $n.length && t !== 0 && t < $n[n].priority; n++);
    $n.splice(n, 0, e), n === 0 && u0(e);
  }
};
function Vf(e) {
  return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
}
function Fl(e) {
  return !(
    !e ||
    (e.nodeType !== 1 &&
      e.nodeType !== 9 &&
      e.nodeType !== 11 &&
      (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
  );
}
function sm() {}
function N2(e, t, n, r, s) {
  if (s) {
    if (typeof r == "function") {
      var o = r;
      r = function () {
        var c = sl(i);
        o.call(c);
      };
    }
    var i = Rv(t, r, e, 0, null, !1, !1, "", sm);
    return (
      (e._reactRootContainer = i),
      (e[bn] = i.current),
      ni(e.nodeType === 8 ? e.parentNode : e),
      Gr(),
      i
    );
  }
  for (; (s = e.lastChild); ) e.removeChild(s);
  if (typeof r == "function") {
    var a = r;
    r = function () {
      var c = sl(l);
      a.call(c);
    };
  }
  var l = Of(e, 0, !1, null, null, !1, !1, "", sm);
  return (
    (e._reactRootContainer = l),
    (e[bn] = l.current),
    ni(e.nodeType === 8 ? e.parentNode : e),
    Gr(function () {
      Ol(t, l, n, r);
    }),
    l
  );
}
function Vl(e, t, n, r, s) {
  var o = n._reactRootContainer;
  if (o) {
    var i = o;
    if (typeof s == "function") {
      var a = s;
      s = function () {
        var l = sl(i);
        a.call(l);
      };
    }
    Ol(t, i, e, s);
  } else i = N2(n, t, e, s, r);
  return sl(i);
}
i0 = function (e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = jo(t.pendingLanes);
        n !== 0 &&
          (rf(t, n | 1), it(t, Te()), !(re & 6) && ((Gs = Te() + 500), yr()));
      }
      break;
    case 13:
      Gr(function () {
        var r = Sn(e, 1);
        if (r !== null) {
          var s = Xe();
          Wt(r, e, 1, s);
        }
      }),
        _f(e, 1);
  }
};
sf = function (e) {
  if (e.tag === 13) {
    var t = Sn(e, 134217728);
    if (t !== null) {
      var n = Xe();
      Wt(t, e, 134217728, n);
    }
    _f(e, 134217728);
  }
};
a0 = function (e) {
  if (e.tag === 13) {
    var t = ir(e),
      n = Sn(e, t);
    if (n !== null) {
      var r = Xe();
      Wt(n, e, t, r);
    }
    _f(e, t);
  }
};
l0 = function () {
  return oe;
};
c0 = function (e, t) {
  var n = oe;
  try {
    return (oe = e), t();
  } finally {
    oe = n;
  }
};
bu = function (e, t, n) {
  switch (t) {
    case "input":
      if ((pu(e, n), (t = n.name), n.type === "radio" && t != null)) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (
          n = n.querySelectorAll(
            "input[name=" + JSON.stringify("" + t) + '][type="radio"]'
          ),
            t = 0;
          t < n.length;
          t++
        ) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var s = jl(r);
            if (!s) throw Error(_(90));
            zy(r), pu(r, s);
          }
        }
      }
      break;
    case "textarea":
      $y(e, n);
      break;
    case "select":
      (t = n.value), t != null && Cs(e, !!n.multiple, t, !1);
  }
};
Qy = Mf;
Xy = Gr;
var j2 = { usingClientEntryPoint: !1, Events: [Ni, ds, jl, Gy, Yy, Mf] },
  xo = {
    findFiberByHostInstance: Nr,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom",
  },
  R2 = {
    bundleType: xo.bundleType,
    version: xo.version,
    rendererPackageName: xo.rendererPackageName,
    rendererConfig: xo.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: Rn.ReactCurrentDispatcher,
    findHostInstanceByFiber: function (e) {
      return (e = Jy(e)), e === null ? null : e.stateNode;
    },
    findFiberByHostInstance: xo.findFiberByHostInstance || P2,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
  };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var oa = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!oa.isDisabled && oa.supportsFiber)
    try {
      (Tl = oa.inject(R2)), (sn = oa);
    } catch {}
}
ht.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = j2;
ht.createPortal = function (e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Vf(t)) throw Error(_(200));
  return E2(e, t, null, n);
};
ht.createRoot = function (e, t) {
  if (!Vf(e)) throw Error(_(299));
  var n = !1,
    r = "",
    s = Av;
  return (
    t != null &&
      (t.unstable_strictMode === !0 && (n = !0),
      t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
      t.onRecoverableError !== void 0 && (s = t.onRecoverableError)),
    (t = Of(e, 1, !1, null, null, n, !1, r, s)),
    (e[bn] = t.current),
    ni(e.nodeType === 8 ? e.parentNode : e),
    new Ff(t)
  );
};
ht.findDOMNode = function (e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function"
      ? Error(_(188))
      : ((e = Object.keys(e).join(",")), Error(_(268, e)));
  return (e = Jy(t)), (e = e === null ? null : e.stateNode), e;
};
ht.flushSync = function (e) {
  return Gr(e);
};
ht.hydrate = function (e, t, n) {
  if (!Fl(t)) throw Error(_(200));
  return Vl(null, e, t, !0, n);
};
ht.hydrateRoot = function (e, t, n) {
  if (!Vf(e)) throw Error(_(405));
  var r = (n != null && n.hydratedSources) || null,
    s = !1,
    o = "",
    i = Av;
  if (
    (n != null &&
      (n.unstable_strictMode === !0 && (s = !0),
      n.identifierPrefix !== void 0 && (o = n.identifierPrefix),
      n.onRecoverableError !== void 0 && (i = n.onRecoverableError)),
    (t = Rv(t, null, e, 1, n ?? null, s, !1, o, i)),
    (e[bn] = t.current),
    ni(e),
    r)
  )
    for (e = 0; e < r.length; e++)
      (n = r[e]),
        (s = n._getVersion),
        (s = s(n._source)),
        t.mutableSourceEagerHydrationData == null
          ? (t.mutableSourceEagerHydrationData = [n, s])
          : t.mutableSourceEagerHydrationData.push(n, s);
  return new _l(t);
};
ht.render = function (e, t, n) {
  if (!Fl(t)) throw Error(_(200));
  return Vl(null, e, t, !1, n);
};
ht.unmountComponentAtNode = function (e) {
  if (!Fl(e)) throw Error(_(40));
  return e._reactRootContainer
    ? (Gr(function () {
        Vl(null, null, e, !1, function () {
          (e._reactRootContainer = null), (e[bn] = null);
        });
      }),
      !0)
    : !1;
};
ht.unstable_batchedUpdates = Mf;
ht.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
  if (!Fl(n)) throw Error(_(200));
  if (e == null || e._reactInternals === void 0) throw Error(_(38));
  return Vl(e, t, n, !1, r);
};
ht.version = "18.3.1-next-f1338f8080-20240426";
function Mv() {
  if (
    !(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    )
  )
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Mv);
    } catch (e) {
      console.error(e);
    }
}
Mv(), (My.exports = ht);
var Ri = My.exports;
const Dv = wy(Ri);
var Iv,
  om = Ri;
(Iv = om.createRoot), om.hydrateRoot;
const A2 = 1,
  M2 = 1e6;
let Oc = 0;
function D2() {
  return (Oc = (Oc + 1) % Number.MAX_SAFE_INTEGER), Oc.toString();
}
const _c = new Map(),
  im = (e) => {
    if (_c.has(e)) return;
    const t = setTimeout(() => {
      _c.delete(e), Uo({ type: "REMOVE_TOAST", toastId: e });
    }, M2);
    _c.set(e, t);
  },
  I2 = (e, t) => {
    switch (t.type) {
      case "ADD_TOAST":
        return { ...e, toasts: [t.toast, ...e.toasts].slice(0, A2) };
      case "UPDATE_TOAST":
        return {
          ...e,
          toasts: e.toasts.map((n) =>
            n.id === t.toast.id ? { ...n, ...t.toast } : n
          ),
        };
      case "DISMISS_TOAST": {
        const { toastId: n } = t;
        return (
          n
            ? im(n)
            : e.toasts.forEach((r) => {
                im(r.id);
              }),
          {
            ...e,
            toasts: e.toasts.map((r) =>
              r.id === n || n === void 0 ? { ...r, open: !1 } : r
            ),
          }
        );
      }
      case "REMOVE_TOAST":
        return t.toastId === void 0
          ? { ...e, toasts: [] }
          : { ...e, toasts: e.toasts.filter((n) => n.id !== t.toastId) };
    }
  },
  Na = [];
let ja = { toasts: [] };
function Uo(e) {
  (ja = I2(ja, e)),
    Na.forEach((t) => {
      t(ja);
    });
}
function zl({ ...e }) {
  const t = D2(),
    n = (s) => Uo({ type: "UPDATE_TOAST", toast: { ...s, id: t } }),
    r = () => Uo({ type: "DISMISS_TOAST", toastId: t });
  return (
    Uo({
      type: "ADD_TOAST",
      toast: {
        ...e,
        id: t,
        open: !0,
        onOpenChange: (s) => {
          s || r();
        },
      },
    }),
    { id: t, dismiss: r, update: n }
  );
}
function L2() {
  const [e, t] = y.useState(ja);
  return (
    y.useEffect(
      () => (
        Na.push(t),
        () => {
          const n = Na.indexOf(t);
          n > -1 && Na.splice(n, 1);
        }
      ),
      [e]
    ),
    {
      ...e,
      toast: zl,
      dismiss: (n) => Uo({ type: "DISMISS_TOAST", toastId: n }),
    }
  );
}
function te(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return function (s) {
    if ((e == null || e(s), n === !1 || !s.defaultPrevented))
      return t == null ? void 0 : t(s);
  };
}
function am(e, t) {
  if (typeof e == "function") return e(t);
  e != null && (e.current = t);
}
function Lv(...e) {
  return (t) => {
    let n = !1;
    const r = e.map((s) => {
      const o = am(s, t);
      return !n && typeof o == "function" && (n = !0), o;
    });
    if (n)
      return () => {
        for (let s = 0; s < r.length; s++) {
          const o = r[s];
          typeof o == "function" ? o() : am(e[s], null);
        }
      };
  };
}
function Ie(...e) {
  return y.useCallback(Lv(...e), e);
}
function qr(e, t = []) {
  let n = [];
  function r(o, i) {
    const a = y.createContext(i),
      l = n.length;
    n = [...n, i];
    const c = (f) => {
      var m;
      const { scope: h, children: p, ...b } = f,
        x = ((m = h == null ? void 0 : h[e]) == null ? void 0 : m[l]) || a,
        w = y.useMemo(() => b, Object.values(b));
      return u.jsx(x.Provider, { value: w, children: p });
    };
    c.displayName = o + "Provider";
    function d(f, h) {
      var x;
      const p = ((x = h == null ? void 0 : h[e]) == null ? void 0 : x[l]) || a,
        b = y.useContext(p);
      if (b) return b;
      if (i !== void 0) return i;
      throw new Error(`\`${f}\` must be used within \`${o}\``);
    }
    return [c, d];
  }
  const s = () => {
    const o = n.map((i) => y.createContext(i));
    return function (a) {
      const l = (a == null ? void 0 : a[e]) || o;
      return y.useMemo(() => ({ [`__scope${e}`]: { ...a, [e]: l } }), [a, l]);
    };
  };
  return (s.scopeName = e), [r, O2(s, ...t)];
}
function O2(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const n = () => {
    const r = e.map((s) => ({ useScope: s(), scopeName: s.scopeName }));
    return function (o) {
      const i = r.reduce((a, { useScope: l, scopeName: c }) => {
        const f = l(o)[`__scope${c}`];
        return { ...a, ...f };
      }, {});
      return y.useMemo(() => ({ [`__scope${t.scopeName}`]: i }), [i]);
    };
  };
  return (n.scopeName = t.scopeName), n;
}
function ol(e) {
  const t = F2(e),
    n = y.forwardRef((r, s) => {
      const { children: o, ...i } = r,
        a = y.Children.toArray(o),
        l = a.find(z2);
      if (l) {
        const c = l.props.children,
          d = a.map((f) =>
            f === l
              ? y.Children.count(c) > 1
                ? y.Children.only(null)
                : y.isValidElement(c)
                ? c.props.children
                : null
              : f
          );
        return u.jsx(t, {
          ...i,
          ref: s,
          children: y.isValidElement(c) ? y.cloneElement(c, void 0, d) : null,
        });
      }
      return u.jsx(t, { ...i, ref: s, children: o });
    });
  return (n.displayName = `${e}.Slot`), n;
}
var _2 = ol("Slot");
function F2(e) {
  const t = y.forwardRef((n, r) => {
    const { children: s, ...o } = n;
    if (y.isValidElement(s)) {
      const i = $2(s),
        a = B2(o, s.props);
      return (
        s.type !== y.Fragment && (a.ref = r ? Lv(r, i) : i),
        y.cloneElement(s, a)
      );
    }
    return y.Children.count(s) > 1 ? y.Children.only(null) : null;
  });
  return (t.displayName = `${e}.SlotClone`), t;
}
var Ov = Symbol("radix.slottable");
function V2(e) {
  const t = ({ children: n }) => u.jsx(u.Fragment, { children: n });
  return (t.displayName = `${e}.Slottable`), (t.__radixId = Ov), t;
}
function z2(e) {
  return (
    y.isValidElement(e) &&
    typeof e.type == "function" &&
    "__radixId" in e.type &&
    e.type.__radixId === Ov
  );
}
function B2(e, t) {
  const n = { ...t };
  for (const r in t) {
    const s = e[r],
      o = t[r];
    /^on[A-Z]/.test(r)
      ? s && o
        ? (n[r] = (...a) => {
            const l = o(...a);
            return s(...a), l;
          })
        : s && (n[r] = s)
      : r === "style"
      ? (n[r] = { ...s, ...o })
      : r === "className" && (n[r] = [s, o].filter(Boolean).join(" "));
  }
  return { ...e, ...n };
}
function $2(e) {
  var r, s;
  let t =
      (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null
        ? void 0
        : r.get,
    n = t && "isReactWarning" in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t =
        (s = Object.getOwnPropertyDescriptor(e, "ref")) == null
          ? void 0
          : s.get),
      (n = t && "isReactWarning" in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
function zf(e) {
  const t = e + "CollectionProvider",
    [n, r] = qr(t),
    [s, o] = n(t, { collectionRef: { current: null }, itemMap: new Map() }),
    i = (x) => {
      const { scope: w, children: m } = x,
        g = V.useRef(null),
        v = V.useRef(new Map()).current;
      return u.jsx(s, { scope: w, itemMap: v, collectionRef: g, children: m });
    };
  i.displayName = t;
  const a = e + "CollectionSlot",
    l = ol(a),
    c = V.forwardRef((x, w) => {
      const { scope: m, children: g } = x,
        v = o(a, m),
        S = Ie(w, v.collectionRef);
      return u.jsx(l, { ref: S, children: g });
    });
  c.displayName = a;
  const d = e + "CollectionItemSlot",
    f = "data-radix-collection-item",
    h = ol(d),
    p = V.forwardRef((x, w) => {
      const { scope: m, children: g, ...v } = x,
        S = V.useRef(null),
        T = Ie(w, S),
        E = o(d, m);
      return (
        V.useEffect(
          () => (
            E.itemMap.set(S, { ref: S, ...v }), () => void E.itemMap.delete(S)
          )
        ),
        u.jsx(h, { [f]: "", ref: T, children: g })
      );
    });
  p.displayName = d;
  function b(x) {
    const w = o(e + "CollectionConsumer", x);
    return V.useCallback(() => {
      const g = w.collectionRef.current;
      if (!g) return [];
      const v = Array.from(g.querySelectorAll(`[${f}]`));
      return Array.from(w.itemMap.values()).sort(
        (E, N) => v.indexOf(E.ref.current) - v.indexOf(N.ref.current)
      );
    }, [w.collectionRef, w.itemMap]);
  }
  return [{ Provider: i, Slot: c, ItemSlot: p }, b, r];
}
var U2 = [
    "a",
    "button",
    "div",
    "form",
    "h2",
    "h3",
    "img",
    "input",
    "label",
    "li",
    "nav",
    "ol",
    "p",
    "select",
    "span",
    "svg",
    "ul",
  ],
  he = U2.reduce((e, t) => {
    const n = ol(`Primitive.${t}`),
      r = y.forwardRef((s, o) => {
        const { asChild: i, ...a } = s,
          l = i ? n : t;
        return (
          typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
          u.jsx(l, { ...a, ref: o })
        );
      });
    return (r.displayName = `Primitive.${t}`), { ...e, [t]: r };
  }, {});
function _v(e, t) {
  e && Ri.flushSync(() => e.dispatchEvent(t));
}
function Cn(e) {
  const t = y.useRef(e);
  return (
    y.useEffect(() => {
      t.current = e;
    }),
    y.useMemo(
      () =>
        (...n) => {
          var r;
          return (r = t.current) == null ? void 0 : r.call(t, ...n);
        },
      []
    )
  );
}
function W2(e, t = globalThis == null ? void 0 : globalThis.document) {
  const n = Cn(e);
  y.useEffect(() => {
    const r = (s) => {
      s.key === "Escape" && n(s);
    };
    return (
      t.addEventListener("keydown", r, { capture: !0 }),
      () => t.removeEventListener("keydown", r, { capture: !0 })
    );
  }, [n, t]);
}
var H2 = "DismissableLayer",
  ed = "dismissableLayer.update",
  K2 = "dismissableLayer.pointerDownOutside",
  G2 = "dismissableLayer.focusOutside",
  lm,
  Fv = y.createContext({
    layers: new Set(),
    layersWithOutsidePointerEventsDisabled: new Set(),
    branches: new Set(),
  }),
  Bf = y.forwardRef((e, t) => {
    const {
        disableOutsidePointerEvents: n = !1,
        onEscapeKeyDown: r,
        onPointerDownOutside: s,
        onFocusOutside: o,
        onInteractOutside: i,
        onDismiss: a,
        ...l
      } = e,
      c = y.useContext(Fv),
      [d, f] = y.useState(null),
      h =
        (d == null ? void 0 : d.ownerDocument) ??
        (globalThis == null ? void 0 : globalThis.document),
      [, p] = y.useState({}),
      b = Ie(t, (N) => f(N)),
      x = Array.from(c.layers),
      [w] = [...c.layersWithOutsidePointerEventsDisabled].slice(-1),
      m = x.indexOf(w),
      g = d ? x.indexOf(d) : -1,
      v = c.layersWithOutsidePointerEventsDisabled.size > 0,
      S = g >= m,
      T = Q2((N) => {
        const j = N.target,
          I = [...c.branches].some((D) => D.contains(j));
        !S ||
          I ||
          (s == null || s(N),
          i == null || i(N),
          N.defaultPrevented || a == null || a());
      }, h),
      E = X2((N) => {
        const j = N.target;
        [...c.branches].some((D) => D.contains(j)) ||
          (o == null || o(N),
          i == null || i(N),
          N.defaultPrevented || a == null || a());
      }, h);
    return (
      W2((N) => {
        g === c.layers.size - 1 &&
          (r == null || r(N),
          !N.defaultPrevented && a && (N.preventDefault(), a()));
      }, h),
      y.useEffect(() => {
        if (d)
          return (
            n &&
              (c.layersWithOutsidePointerEventsDisabled.size === 0 &&
                ((lm = h.body.style.pointerEvents),
                (h.body.style.pointerEvents = "none")),
              c.layersWithOutsidePointerEventsDisabled.add(d)),
            c.layers.add(d),
            cm(),
            () => {
              n &&
                c.layersWithOutsidePointerEventsDisabled.size === 1 &&
                (h.body.style.pointerEvents = lm);
            }
          );
      }, [d, h, n, c]),
      y.useEffect(
        () => () => {
          d &&
            (c.layers.delete(d),
            c.layersWithOutsidePointerEventsDisabled.delete(d),
            cm());
        },
        [d, c]
      ),
      y.useEffect(() => {
        const N = () => p({});
        return (
          document.addEventListener(ed, N),
          () => document.removeEventListener(ed, N)
        );
      }, []),
      u.jsx(he.div, {
        ...l,
        ref: b,
        style: {
          pointerEvents: v ? (S ? "auto" : "none") : void 0,
          ...e.style,
        },
        onFocusCapture: te(e.onFocusCapture, E.onFocusCapture),
        onBlurCapture: te(e.onBlurCapture, E.onBlurCapture),
        onPointerDownCapture: te(
          e.onPointerDownCapture,
          T.onPointerDownCapture
        ),
      })
    );
  });
Bf.displayName = H2;
var Y2 = "DismissableLayerBranch",
  Vv = y.forwardRef((e, t) => {
    const n = y.useContext(Fv),
      r = y.useRef(null),
      s = Ie(t, r);
    return (
      y.useEffect(() => {
        const o = r.current;
        if (o)
          return (
            n.branches.add(o),
            () => {
              n.branches.delete(o);
            }
          );
      }, [n.branches]),
      u.jsx(he.div, { ...e, ref: s })
    );
  });
Vv.displayName = Y2;
function Q2(e, t = globalThis == null ? void 0 : globalThis.document) {
  const n = Cn(e),
    r = y.useRef(!1),
    s = y.useRef(() => {});
  return (
    y.useEffect(() => {
      const o = (a) => {
          if (a.target && !r.current) {
            let l = function () {
              zv(K2, n, c, { discrete: !0 });
            };
            const c = { originalEvent: a };
            a.pointerType === "touch"
              ? (t.removeEventListener("click", s.current),
                (s.current = l),
                t.addEventListener("click", s.current, { once: !0 }))
              : l();
          } else t.removeEventListener("click", s.current);
          r.current = !1;
        },
        i = window.setTimeout(() => {
          t.addEventListener("pointerdown", o);
        }, 0);
      return () => {
        window.clearTimeout(i),
          t.removeEventListener("pointerdown", o),
          t.removeEventListener("click", s.current);
      };
    }, [t, n]),
    { onPointerDownCapture: () => (r.current = !0) }
  );
}
function X2(e, t = globalThis == null ? void 0 : globalThis.document) {
  const n = Cn(e),
    r = y.useRef(!1);
  return (
    y.useEffect(() => {
      const s = (o) => {
        o.target &&
          !r.current &&
          zv(G2, n, { originalEvent: o }, { discrete: !1 });
      };
      return (
        t.addEventListener("focusin", s),
        () => t.removeEventListener("focusin", s)
      );
    }, [t, n]),
    {
      onFocusCapture: () => (r.current = !0),
      onBlurCapture: () => (r.current = !1),
    }
  );
}
function cm() {
  const e = new CustomEvent(ed);
  document.dispatchEvent(e);
}
function zv(e, t, n, { discrete: r }) {
  const s = n.originalEvent.target,
    o = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: n });
  t && s.addEventListener(e, t, { once: !0 }),
    r ? _v(s, o) : s.dispatchEvent(o);
}
var q2 = Bf,
  Z2 = Vv,
  Tn = globalThis != null && globalThis.document ? y.useLayoutEffect : () => {},
  J2 = "Portal",
  Bv = y.forwardRef((e, t) => {
    var a;
    const { container: n, ...r } = e,
      [s, o] = y.useState(!1);
    Tn(() => o(!0), []);
    const i =
      n ||
      (s &&
        ((a = globalThis == null ? void 0 : globalThis.document) == null
          ? void 0
          : a.body));
    return i ? Dv.createPortal(u.jsx(he.div, { ...r, ref: t }), i) : null;
  });
Bv.displayName = J2;
function eC(e, t) {
  return y.useReducer((n, r) => t[n][r] ?? n, e);
}
var Bl = (e) => {
  const { present: t, children: n } = e,
    r = tC(t),
    s =
      typeof n == "function" ? n({ present: r.isPresent }) : y.Children.only(n),
    o = Ie(r.ref, nC(s));
  return typeof n == "function" || r.isPresent
    ? y.cloneElement(s, { ref: o })
    : null;
};
Bl.displayName = "Presence";
function tC(e) {
  const [t, n] = y.useState(),
    r = y.useRef(null),
    s = y.useRef(e),
    o = y.useRef("none"),
    i = e ? "mounted" : "unmounted",
    [a, l] = eC(i, {
      mounted: { UNMOUNT: "unmounted", ANIMATION_OUT: "unmountSuspended" },
      unmountSuspended: { MOUNT: "mounted", ANIMATION_END: "unmounted" },
      unmounted: { MOUNT: "mounted" },
    });
  return (
    y.useEffect(() => {
      const c = ia(r.current);
      o.current = a === "mounted" ? c : "none";
    }, [a]),
    Tn(() => {
      const c = r.current,
        d = s.current;
      if (d !== e) {
        const h = o.current,
          p = ia(c);
        e
          ? l("MOUNT")
          : p === "none" || (c == null ? void 0 : c.display) === "none"
          ? l("UNMOUNT")
          : l(d && h !== p ? "ANIMATION_OUT" : "UNMOUNT"),
          (s.current = e);
      }
    }, [e, l]),
    Tn(() => {
      if (t) {
        let c;
        const d = t.ownerDocument.defaultView ?? window,
          f = (p) => {
            const x = ia(r.current).includes(p.animationName);
            if (p.target === t && x && (l("ANIMATION_END"), !s.current)) {
              const w = t.style.animationFillMode;
              (t.style.animationFillMode = "forwards"),
                (c = d.setTimeout(() => {
                  t.style.animationFillMode === "forwards" &&
                    (t.style.animationFillMode = w);
                }));
            }
          },
          h = (p) => {
            p.target === t && (o.current = ia(r.current));
          };
        return (
          t.addEventListener("animationstart", h),
          t.addEventListener("animationcancel", f),
          t.addEventListener("animationend", f),
          () => {
            d.clearTimeout(c),
              t.removeEventListener("animationstart", h),
              t.removeEventListener("animationcancel", f),
              t.removeEventListener("animationend", f);
          }
        );
      } else l("ANIMATION_END");
    }, [t, l]),
    {
      isPresent: ["mounted", "unmountSuspended"].includes(a),
      ref: y.useCallback((c) => {
        (r.current = c ? getComputedStyle(c) : null), n(c);
      }, []),
    }
  );
}
function ia(e) {
  return (e == null ? void 0 : e.animationName) || "none";
}
function nC(e) {
  var r, s;
  let t =
      (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null
        ? void 0
        : r.get,
    n = t && "isReactWarning" in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t =
        (s = Object.getOwnPropertyDescriptor(e, "ref")) == null
          ? void 0
          : s.get),
      (n = t && "isReactWarning" in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
var rC = Yd[" useInsertionEffect ".trim().toString()] || Tn;
function $l({ prop: e, defaultProp: t, onChange: n = () => {}, caller: r }) {
  const [s, o, i] = sC({ defaultProp: t, onChange: n }),
    a = e !== void 0,
    l = a ? e : s;
  {
    const d = y.useRef(e !== void 0);
    y.useEffect(() => {
      const f = d.current;
      f !== a &&
        console.warn(
          `${r} is changing from ${f ? "controlled" : "uncontrolled"} to ${
            a ? "controlled" : "uncontrolled"
          }. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`
        ),
        (d.current = a);
    }, [a, r]);
  }
  const c = y.useCallback(
    (d) => {
      var f;
      if (a) {
        const h = oC(d) ? d(e) : d;
        h !== e && ((f = i.current) == null || f.call(i, h));
      } else o(d);
    },
    [a, e, o, i]
  );
  return [l, c];
}
function sC({ defaultProp: e, onChange: t }) {
  const [n, r] = y.useState(e),
    s = y.useRef(n),
    o = y.useRef(t);
  return (
    rC(() => {
      o.current = t;
    }, [t]),
    y.useEffect(() => {
      var i;
      s.current !== n &&
        ((i = o.current) == null || i.call(o, n), (s.current = n));
    }, [n, s]),
    [n, r, o]
  );
}
function oC(e) {
  return typeof e == "function";
}
var iC = Object.freeze({
    position: "absolute",
    border: 0,
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    wordWrap: "normal",
  }),
  aC = "VisuallyHidden",
  Ul = y.forwardRef((e, t) =>
    u.jsx(he.span, { ...e, ref: t, style: { ...iC, ...e.style } })
  );
Ul.displayName = aC;
var lC = Ul,
  $f = "ToastProvider",
  [Uf, cC, uC] = zf("Toast"),
  [$v, Y3] = qr("Toast", [uC]),
  [dC, Wl] = $v($f),
  Uv = (e) => {
    const {
        __scopeToast: t,
        label: n = "Notification",
        duration: r = 5e3,
        swipeDirection: s = "right",
        swipeThreshold: o = 50,
        children: i,
      } = e,
      [a, l] = y.useState(null),
      [c, d] = y.useState(0),
      f = y.useRef(!1),
      h = y.useRef(!1);
    return (
      n.trim() ||
        console.error(
          `Invalid prop \`label\` supplied to \`${$f}\`. Expected non-empty \`string\`.`
        ),
      u.jsx(Uf.Provider, {
        scope: t,
        children: u.jsx(dC, {
          scope: t,
          label: n,
          duration: r,
          swipeDirection: s,
          swipeThreshold: o,
          toastCount: c,
          viewport: a,
          onViewportChange: l,
          onToastAdd: y.useCallback(() => d((p) => p + 1), []),
          onToastRemove: y.useCallback(() => d((p) => p - 1), []),
          isFocusedToastEscapeKeyDownRef: f,
          isClosePausedRef: h,
          children: i,
        }),
      })
    );
  };
Uv.displayName = $f;
var Wv = "ToastViewport",
  fC = ["F8"],
  td = "toast.viewportPause",
  nd = "toast.viewportResume",
  Hv = y.forwardRef((e, t) => {
    const {
        __scopeToast: n,
        hotkey: r = fC,
        label: s = "Notifications ({hotkey})",
        ...o
      } = e,
      i = Wl(Wv, n),
      a = cC(n),
      l = y.useRef(null),
      c = y.useRef(null),
      d = y.useRef(null),
      f = y.useRef(null),
      h = Ie(t, f, i.onViewportChange),
      p = r.join("+").replace(/Key/g, "").replace(/Digit/g, ""),
      b = i.toastCount > 0;
    y.useEffect(() => {
      const w = (m) => {
        var v;
        r.length !== 0 &&
          r.every((S) => m[S] || m.code === S) &&
          ((v = f.current) == null || v.focus());
      };
      return (
        document.addEventListener("keydown", w),
        () => document.removeEventListener("keydown", w)
      );
    }, [r]),
      y.useEffect(() => {
        const w = l.current,
          m = f.current;
        if (b && w && m) {
          const g = () => {
              if (!i.isClosePausedRef.current) {
                const E = new CustomEvent(td);
                m.dispatchEvent(E), (i.isClosePausedRef.current = !0);
              }
            },
            v = () => {
              if (i.isClosePausedRef.current) {
                const E = new CustomEvent(nd);
                m.dispatchEvent(E), (i.isClosePausedRef.current = !1);
              }
            },
            S = (E) => {
              !w.contains(E.relatedTarget) && v();
            },
            T = () => {
              w.contains(document.activeElement) || v();
            };
          return (
            w.addEventListener("focusin", g),
            w.addEventListener("focusout", S),
            w.addEventListener("pointermove", g),
            w.addEventListener("pointerleave", T),
            window.addEventListener("blur", g),
            window.addEventListener("focus", v),
            () => {
              w.removeEventListener("focusin", g),
                w.removeEventListener("focusout", S),
                w.removeEventListener("pointermove", g),
                w.removeEventListener("pointerleave", T),
                window.removeEventListener("blur", g),
                window.removeEventListener("focus", v);
            }
          );
        }
      }, [b, i.isClosePausedRef]);
    const x = y.useCallback(
      ({ tabbingDirection: w }) => {
        const g = a().map((v) => {
          const S = v.ref.current,
            T = [S, ...TC(S)];
          return w === "forwards" ? T : T.reverse();
        });
        return (w === "forwards" ? g.reverse() : g).flat();
      },
      [a]
    );
    return (
      y.useEffect(() => {
        const w = f.current;
        if (w) {
          const m = (g) => {
            var T, E, N;
            const v = g.altKey || g.ctrlKey || g.metaKey;
            if (g.key === "Tab" && !v) {
              const j = document.activeElement,
                I = g.shiftKey;
              if (g.target === w && I) {
                (T = c.current) == null || T.focus();
                return;
              }
              const z = x({ tabbingDirection: I ? "backwards" : "forwards" }),
                H = z.findIndex((F) => F === j);
              Fc(z.slice(H + 1))
                ? g.preventDefault()
                : I
                ? (E = c.current) == null || E.focus()
                : (N = d.current) == null || N.focus();
            }
          };
          return (
            w.addEventListener("keydown", m),
            () => w.removeEventListener("keydown", m)
          );
        }
      }, [a, x]),
      u.jsxs(Z2, {
        ref: l,
        role: "region",
        "aria-label": s.replace("{hotkey}", p),
        tabIndex: -1,
        style: { pointerEvents: b ? void 0 : "none" },
        children: [
          b &&
            u.jsx(rd, {
              ref: c,
              onFocusFromOutsideViewport: () => {
                const w = x({ tabbingDirection: "forwards" });
                Fc(w);
              },
            }),
          u.jsx(Uf.Slot, {
            scope: n,
            children: u.jsx(he.ol, { tabIndex: -1, ...o, ref: h }),
          }),
          b &&
            u.jsx(rd, {
              ref: d,
              onFocusFromOutsideViewport: () => {
                const w = x({ tabbingDirection: "backwards" });
                Fc(w);
              },
            }),
        ],
      })
    );
  });
Hv.displayName = Wv;
var Kv = "ToastFocusProxy",
  rd = y.forwardRef((e, t) => {
    const { __scopeToast: n, onFocusFromOutsideViewport: r, ...s } = e,
      o = Wl(Kv, n);
    return u.jsx(Ul, {
      "aria-hidden": !0,
      tabIndex: 0,
      ...s,
      ref: t,
      style: { position: "fixed" },
      onFocus: (i) => {
        var c;
        const a = i.relatedTarget;
        !((c = o.viewport) != null && c.contains(a)) && r();
      },
    });
  });
rd.displayName = Kv;
var Ai = "Toast",
  hC = "toast.swipeStart",
  pC = "toast.swipeMove",
  mC = "toast.swipeCancel",
  gC = "toast.swipeEnd",
  Gv = y.forwardRef((e, t) => {
    const { forceMount: n, open: r, defaultOpen: s, onOpenChange: o, ...i } = e,
      [a, l] = $l({ prop: r, defaultProp: s ?? !0, onChange: o, caller: Ai });
    return u.jsx(Bl, {
      present: n || a,
      children: u.jsx(xC, {
        open: a,
        ...i,
        ref: t,
        onClose: () => l(!1),
        onPause: Cn(e.onPause),
        onResume: Cn(e.onResume),
        onSwipeStart: te(e.onSwipeStart, (c) => {
          c.currentTarget.setAttribute("data-swipe", "start");
        }),
        onSwipeMove: te(e.onSwipeMove, (c) => {
          const { x: d, y: f } = c.detail.delta;
          c.currentTarget.setAttribute("data-swipe", "move"),
            c.currentTarget.style.setProperty(
              "--radix-toast-swipe-move-x",
              `${d}px`
            ),
            c.currentTarget.style.setProperty(
              "--radix-toast-swipe-move-y",
              `${f}px`
            );
        }),
        onSwipeCancel: te(e.onSwipeCancel, (c) => {
          c.currentTarget.setAttribute("data-swipe", "cancel"),
            c.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
            c.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
            c.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"),
            c.currentTarget.style.removeProperty("--radix-toast-swipe-end-y");
        }),
        onSwipeEnd: te(e.onSwipeEnd, (c) => {
          const { x: d, y: f } = c.detail.delta;
          c.currentTarget.setAttribute("data-swipe", "end"),
            c.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
            c.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
            c.currentTarget.style.setProperty(
              "--radix-toast-swipe-end-x",
              `${d}px`
            ),
            c.currentTarget.style.setProperty(
              "--radix-toast-swipe-end-y",
              `${f}px`
            ),
            l(!1);
        }),
      }),
    });
  });
Gv.displayName = Ai;
var [yC, vC] = $v(Ai, { onClose() {} }),
  xC = y.forwardRef((e, t) => {
    const {
        __scopeToast: n,
        type: r = "foreground",
        duration: s,
        open: o,
        onClose: i,
        onEscapeKeyDown: a,
        onPause: l,
        onResume: c,
        onSwipeStart: d,
        onSwipeMove: f,
        onSwipeCancel: h,
        onSwipeEnd: p,
        ...b
      } = e,
      x = Wl(Ai, n),
      [w, m] = y.useState(null),
      g = Ie(t, (F) => m(F)),
      v = y.useRef(null),
      S = y.useRef(null),
      T = s || x.duration,
      E = y.useRef(0),
      N = y.useRef(T),
      j = y.useRef(0),
      { onToastAdd: I, onToastRemove: D } = x,
      B = Cn(() => {
        var K;
        (w == null ? void 0 : w.contains(document.activeElement)) &&
          ((K = x.viewport) == null || K.focus()),
          i();
      }),
      z = y.useCallback(
        (F) => {
          !F ||
            F === 1 / 0 ||
            (window.clearTimeout(j.current),
            (E.current = new Date().getTime()),
            (j.current = window.setTimeout(B, F)));
        },
        [B]
      );
    y.useEffect(() => {
      const F = x.viewport;
      if (F) {
        const K = () => {
            z(N.current), c == null || c();
          },
          R = () => {
            const k = new Date().getTime() - E.current;
            (N.current = N.current - k),
              window.clearTimeout(j.current),
              l == null || l();
          };
        return (
          F.addEventListener(td, R),
          F.addEventListener(nd, K),
          () => {
            F.removeEventListener(td, R), F.removeEventListener(nd, K);
          }
        );
      }
    }, [x.viewport, T, l, c, z]),
      y.useEffect(() => {
        o && !x.isClosePausedRef.current && z(T);
      }, [o, T, x.isClosePausedRef, z]),
      y.useEffect(() => (I(), () => D()), [I, D]);
    const H = y.useMemo(() => (w ? ex(w) : null), [w]);
    return x.viewport
      ? u.jsxs(u.Fragment, {
          children: [
            H &&
              u.jsx(wC, {
                __scopeToast: n,
                role: "status",
                "aria-live": r === "foreground" ? "assertive" : "polite",
                "aria-atomic": !0,
                children: H,
              }),
            u.jsx(yC, {
              scope: n,
              onClose: B,
              children: Ri.createPortal(
                u.jsx(Uf.ItemSlot, {
                  scope: n,
                  children: u.jsx(q2, {
                    asChild: !0,
                    onEscapeKeyDown: te(a, () => {
                      x.isFocusedToastEscapeKeyDownRef.current || B(),
                        (x.isFocusedToastEscapeKeyDownRef.current = !1);
                    }),
                    children: u.jsx(he.li, {
                      role: "status",
                      "aria-live": "off",
                      "aria-atomic": !0,
                      tabIndex: 0,
                      "data-state": o ? "open" : "closed",
                      "data-swipe-direction": x.swipeDirection,
                      ...b,
                      ref: g,
                      style: {
                        userSelect: "none",
                        touchAction: "none",
                        ...e.style,
                      },
                      onKeyDown: te(e.onKeyDown, (F) => {
                        F.key === "Escape" &&
                          (a == null || a(F.nativeEvent),
                          F.nativeEvent.defaultPrevented ||
                            ((x.isFocusedToastEscapeKeyDownRef.current = !0),
                            B()));
                      }),
                      onPointerDown: te(e.onPointerDown, (F) => {
                        F.button === 0 &&
                          (v.current = { x: F.clientX, y: F.clientY });
                      }),
                      onPointerMove: te(e.onPointerMove, (F) => {
                        if (!v.current) return;
                        const K = F.clientX - v.current.x,
                          R = F.clientY - v.current.y,
                          k = !!S.current,
                          C = ["left", "right"].includes(x.swipeDirection),
                          P = ["left", "up"].includes(x.swipeDirection)
                            ? Math.min
                            : Math.max,
                          A = C ? P(0, K) : 0,
                          O = C ? 0 : P(0, R),
                          U = F.pointerType === "touch" ? 10 : 2,
                          L = { x: A, y: O },
                          $ = { originalEvent: F, delta: L };
                        k
                          ? ((S.current = L), aa(pC, f, $, { discrete: !1 }))
                          : um(L, x.swipeDirection, U)
                          ? ((S.current = L),
                            aa(hC, d, $, { discrete: !1 }),
                            F.target.setPointerCapture(F.pointerId))
                          : (Math.abs(K) > U || Math.abs(R) > U) &&
                            (v.current = null);
                      }),
                      onPointerUp: te(e.onPointerUp, (F) => {
                        const K = S.current,
                          R = F.target;
                        if (
                          (R.hasPointerCapture(F.pointerId) &&
                            R.releasePointerCapture(F.pointerId),
                          (S.current = null),
                          (v.current = null),
                          K)
                        ) {
                          const k = F.currentTarget,
                            C = { originalEvent: F, delta: K };
                          um(K, x.swipeDirection, x.swipeThreshold)
                            ? aa(gC, p, C, { discrete: !0 })
                            : aa(mC, h, C, { discrete: !0 }),
                            k.addEventListener(
                              "click",
                              (P) => P.preventDefault(),
                              { once: !0 }
                            );
                        }
                      }),
                    }),
                  }),
                }),
                x.viewport
              ),
            }),
          ],
        })
      : null;
  }),
  wC = (e) => {
    const { __scopeToast: t, children: n, ...r } = e,
      s = Wl(Ai, t),
      [o, i] = y.useState(!1),
      [a, l] = y.useState(!1);
    return (
      kC(() => i(!0)),
      y.useEffect(() => {
        const c = window.setTimeout(() => l(!0), 1e3);
        return () => window.clearTimeout(c);
      }, []),
      a
        ? null
        : u.jsx(Bv, {
            asChild: !0,
            children: u.jsx(Ul, {
              ...r,
              children:
                o && u.jsxs(u.Fragment, { children: [s.label, " ", n] }),
            }),
          })
    );
  },
  bC = "ToastTitle",
  Yv = y.forwardRef((e, t) => {
    const { __scopeToast: n, ...r } = e;
    return u.jsx(he.div, { ...r, ref: t });
  });
Yv.displayName = bC;
var SC = "ToastDescription",
  Qv = y.forwardRef((e, t) => {
    const { __scopeToast: n, ...r } = e;
    return u.jsx(he.div, { ...r, ref: t });
  });
Qv.displayName = SC;
var Xv = "ToastAction",
  qv = y.forwardRef((e, t) => {
    const { altText: n, ...r } = e;
    return n.trim()
      ? u.jsx(Jv, {
          altText: n,
          asChild: !0,
          children: u.jsx(Wf, { ...r, ref: t }),
        })
      : (console.error(
          `Invalid prop \`altText\` supplied to \`${Xv}\`. Expected non-empty \`string\`.`
        ),
        null);
  });
qv.displayName = Xv;
var Zv = "ToastClose",
  Wf = y.forwardRef((e, t) => {
    const { __scopeToast: n, ...r } = e,
      s = vC(Zv, n);
    return u.jsx(Jv, {
      asChild: !0,
      children: u.jsx(he.button, {
        type: "button",
        ...r,
        ref: t,
        onClick: te(e.onClick, s.onClose),
      }),
    });
  });
Wf.displayName = Zv;
var Jv = y.forwardRef((e, t) => {
  const { __scopeToast: n, altText: r, ...s } = e;
  return u.jsx(he.div, {
    "data-radix-toast-announce-exclude": "",
    "data-radix-toast-announce-alt": r || void 0,
    ...s,
    ref: t,
  });
});
function ex(e) {
  const t = [];
  return (
    Array.from(e.childNodes).forEach((r) => {
      if (
        (r.nodeType === r.TEXT_NODE && r.textContent && t.push(r.textContent),
        CC(r))
      ) {
        const s = r.ariaHidden || r.hidden || r.style.display === "none",
          o = r.dataset.radixToastAnnounceExclude === "";
        if (!s)
          if (o) {
            const i = r.dataset.radixToastAnnounceAlt;
            i && t.push(i);
          } else t.push(...ex(r));
      }
    }),
    t
  );
}
function aa(e, t, n, { discrete: r }) {
  const s = n.originalEvent.currentTarget,
    o = new CustomEvent(e, { bubbles: !0, cancelable: !0, detail: n });
  t && s.addEventListener(e, t, { once: !0 }),
    r ? _v(s, o) : s.dispatchEvent(o);
}
var um = (e, t, n = 0) => {
  const r = Math.abs(e.x),
    s = Math.abs(e.y),
    o = r > s;
  return t === "left" || t === "right" ? o && r > n : !o && s > n;
};
function kC(e = () => {}) {
  const t = Cn(e);
  Tn(() => {
    let n = 0,
      r = 0;
    return (
      (n = window.requestAnimationFrame(
        () => (r = window.requestAnimationFrame(t))
      )),
      () => {
        window.cancelAnimationFrame(n), window.cancelAnimationFrame(r);
      }
    );
  }, [t]);
}
function CC(e) {
  return e.nodeType === e.ELEMENT_NODE;
}
function TC(e) {
  const t = [],
    n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
      acceptNode: (r) => {
        const s = r.tagName === "INPUT" && r.type === "hidden";
        return r.disabled || r.hidden || s
          ? NodeFilter.FILTER_SKIP
          : r.tabIndex >= 0
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_SKIP;
      },
    });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return t;
}
function Fc(e) {
  const t = document.activeElement;
  return e.some((n) =>
    n === t ? !0 : (n.focus(), document.activeElement !== t)
  );
}
var EC = Uv,
  tx = Hv,
  nx = Gv,
  rx = Yv,
  sx = Qv,
  ox = qv,
  ix = Wf;
function ax(e) {
  var t,
    n,
    r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object")
    if (Array.isArray(e)) {
      var s = e.length;
      for (t = 0; t < s; t++)
        e[t] && (n = ax(e[t])) && (r && (r += " "), (r += n));
    } else for (n in e) e[n] && (r && (r += " "), (r += n));
  return r;
}
function lx() {
  for (var e, t, n = 0, r = "", s = arguments.length; n < s; n++)
    (e = arguments[n]) && (t = ax(e)) && (r && (r += " "), (r += t));
  return r;
}
const dm = (e) => (typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e),
  fm = lx,
  cx = (e, t) => (n) => {
    var r;
    if ((t == null ? void 0 : t.variants) == null)
      return fm(
        e,
        n == null ? void 0 : n.class,
        n == null ? void 0 : n.className
      );
    const { variants: s, defaultVariants: o } = t,
      i = Object.keys(s).map((c) => {
        const d = n == null ? void 0 : n[c],
          f = o == null ? void 0 : o[c];
        if (d === null) return null;
        const h = dm(d) || dm(f);
        return s[c][h];
      }),
      a =
        n &&
        Object.entries(n).reduce((c, d) => {
          let [f, h] = d;
          return h === void 0 || (c[f] = h), c;
        }, {}),
      l =
        t == null || (r = t.compoundVariants) === null || r === void 0
          ? void 0
          : r.reduce((c, d) => {
              let { class: f, className: h, ...p } = d;
              return Object.entries(p).every((b) => {
                let [x, w] = b;
                return Array.isArray(w)
                  ? w.includes({ ...o, ...a }[x])
                  : { ...o, ...a }[x] === w;
              })
                ? [...c, f, h]
                : c;
            }, []);
    return fm(
      e,
      i,
      l,
      n == null ? void 0 : n.class,
      n == null ? void 0 : n.className
    );
  };
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const PC = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  ux = (...e) =>
    e
      .filter((t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n)
      .join(" ")
      .trim();
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var NC = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const jC = y.forwardRef(
  (
    {
      color: e = "currentColor",
      size: t = 24,
      strokeWidth: n = 2,
      absoluteStrokeWidth: r,
      className: s = "",
      children: o,
      iconNode: i,
      ...a
    },
    l
  ) =>
    y.createElement(
      "svg",
      {
        ref: l,
        ...NC,
        width: t,
        height: t,
        stroke: e,
        strokeWidth: r ? (Number(n) * 24) / Number(t) : n,
        className: ux("lucide", s),
        ...a,
      },
      [
        ...i.map(([c, d]) => y.createElement(c, d)),
        ...(Array.isArray(o) ? o : [o]),
      ]
    )
);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ae = (e, t) => {
  const n = y.forwardRef(({ className: r, ...s }, o) =>
    y.createElement(jC, {
      ref: o,
      iconNode: t,
      className: ux(`lucide-${PC(e)}`, r),
      ...s,
    })
  );
  return (n.displayName = `${e}`), n;
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const RC = ae("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const la = ae("BookOpen", [
  ["path", { d: "M12 7v14", key: "1akyts" }],
  [
    "path",
    {
      d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
      key: "ruj8y",
    },
  ],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const AC = ae("Camera", [
  [
    "path",
    {
      d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
      key: "1tc9qg",
    },
  ],
  ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const il = ae("Copy", [
  [
    "rect",
    {
      width: "14",
      height: "14",
      x: "8",
      y: "8",
      rx: "2",
      ry: "2",
      key: "17jyea",
    },
  ],
  [
    "path",
    {
      d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
      key: "zix9uf",
    },
  ],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const hm = ae("Crosshair", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "22", x2: "18", y1: "12", y2: "12", key: "l9bcsi" }],
  ["line", { x1: "6", x2: "2", y1: "12", y2: "12", key: "13hhkx" }],
  ["line", { x1: "12", x2: "12", y1: "6", y2: "2", key: "10w3f3" }],
  ["line", { x1: "12", x2: "12", y1: "22", y2: "18", key: "15g9kq" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const dx = ae("Download", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const sd = ae("ExternalLink", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  [
    "path",
    {
      d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
      key: "a6xqqp",
    },
  ],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Vc = ae("Globe", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  [
    "path",
    { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" },
  ],
  ["path", { d: "M2 12h20", key: "9i4pu4" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const MC = ae("ImagePlus", [
  ["path", { d: "M16 5h6", key: "1vod17" }],
  ["path", { d: "M19 2v6", key: "4bpg5p" }],
  [
    "path",
    {
      d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5",
      key: "1ue2ih",
    },
  ],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const al = ae("Medal", [
  [
    "path",
    {
      d: "M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15",
      key: "143lza",
    },
  ],
  ["path", { d: "M11 12 5.12 2.2", key: "qhuxz6" }],
  ["path", { d: "m13 12 5.88-9.8", key: "hbye0f" }],
  ["path", { d: "M8 7h8", key: "i86dvs" }],
  ["circle", { cx: "12", cy: "17", r: "5", key: "qbz8iq" }],
  ["path", { d: "M12 18v-2h-.5", key: "fawc4q" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const DC = ae("Menu", [
  ["line", { x1: "4", x2: "20", y1: "12", y2: "12", key: "1e0a9i" }],
  ["line", { x1: "4", x2: "20", y1: "6", y2: "6", key: "1owob3" }],
  ["line", { x1: "4", x2: "20", y1: "18", y2: "18", key: "yk5zj1" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const od = ae("Move", [
  ["path", { d: "M12 2v20", key: "t6zp3m" }],
  ["path", { d: "m15 19-3 3-3-3", key: "11eu04" }],
  ["path", { d: "m19 9 3 3-3 3", key: "1mg7y2" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }],
  ["path", { d: "m5 9-3 3 3 3", key: "j64kie" }],
  ["path", { d: "m9 5 3-3 3 3", key: "l8vdw6" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const id = ae("RefreshCw", [
  [
    "path",
    { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" },
  ],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  [
    "path",
    { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" },
  ],
  ["path", { d: "M8 16H3v5", key: "1cv678" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const IC = ae("RotateCw", [
  [
    "path",
    { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8", key: "1p45f6" },
  ],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const nn = ae("Shield", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y",
    },
  ],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const LC = ae("Shuffle", [
  ["path", { d: "m18 14 4 4-4 4", key: "10pe0f" }],
  ["path", { d: "m18 2 4 4-4 4", key: "pucp1d" }],
  [
    "path",
    {
      d: "M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",
      key: "1ailkh",
    },
  ],
  ["path", { d: "M2 6h1.972a4 4 0 0 1 3.6 2.2", key: "km57vx" }],
  ["path", { d: "M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45", key: "os18l9" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const vs = ae("Sparkles", [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx",
    },
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ll = ae("Star", [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s",
    },
  ],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const OC = ae("Sword", [
  ["polyline", { points: "14.5 17.5 3 6 3 3 6 3 17.5 14.5", key: "1hfsw2" }],
  ["line", { x1: "13", x2: "19", y1: "19", y2: "13", key: "1vrmhu" }],
  ["line", { x1: "16", x2: "20", y1: "16", y2: "20", key: "1bron3" }],
  ["line", { x1: "19", x2: "21", y1: "21", y2: "19", key: "13pww6" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const _C = ae("Target", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const pm = ae("Trash2", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const mm = ae("Upload", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "17 8 12 3 7 8", key: "t8dd8p" }],
  ["line", { x1: "12", x2: "12", y1: "3", y2: "15", key: "widbto" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const FC = ae("Volume2", [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw",
    },
  ],
  ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
  ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const VC = ae("VolumeX", [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw",
    },
  ],
  ["line", { x1: "22", x2: "16", y1: "9", y2: "15", key: "1ewh16" }],
  ["line", { x1: "16", x2: "22", y1: "9", y2: "15", key: "5ykzw1" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const fx = ae("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const gm = ae("Youtube", [
  [
    "path",
    {
      d: "M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",
      key: "1q2vi4",
    },
  ],
  ["path", { d: "m10 15 5-3-5-3z", key: "1jp15x" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const hx = ae("ZoomIn", [
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
    ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
    ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
    ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }],
  ]),
  Hf = "-",
  zC = (e) => {
    const t = $C(e),
      { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
    return {
      getClassGroupId: (i) => {
        const a = i.split(Hf);
        return a[0] === "" && a.length !== 1 && a.shift(), px(a, t) || BC(i);
      },
      getConflictingClassGroupIds: (i, a) => {
        const l = n[i] || [];
        return a && r[i] ? [...l, ...r[i]] : l;
      },
    };
  },
  px = (e, t) => {
    var i;
    if (e.length === 0) return t.classGroupId;
    const n = e[0],
      r = t.nextPart.get(n),
      s = r ? px(e.slice(1), r) : void 0;
    if (s) return s;
    if (t.validators.length === 0) return;
    const o = e.join(Hf);
    return (i = t.validators.find(({ validator: a }) => a(o))) == null
      ? void 0
      : i.classGroupId;
  },
  ym = /^\[(.+)\]$/,
  BC = (e) => {
    if (ym.test(e)) {
      const t = ym.exec(e)[1],
        n = t == null ? void 0 : t.substring(0, t.indexOf(":"));
      if (n) return "arbitrary.." + n;
    }
  },
  $C = (e) => {
    const { theme: t, prefix: n } = e,
      r = { nextPart: new Map(), validators: [] };
    return (
      WC(Object.entries(e.classGroups), n).forEach(([o, i]) => {
        ad(i, r, o, t);
      }),
      r
    );
  },
  ad = (e, t, n, r) => {
    e.forEach((s) => {
      if (typeof s == "string") {
        const o = s === "" ? t : vm(t, s);
        o.classGroupId = n;
        return;
      }
      if (typeof s == "function") {
        if (UC(s)) {
          ad(s(r), t, n, r);
          return;
        }
        t.validators.push({ validator: s, classGroupId: n });
        return;
      }
      Object.entries(s).forEach(([o, i]) => {
        ad(i, vm(t, o), n, r);
      });
    });
  },
  vm = (e, t) => {
    let n = e;
    return (
      t.split(Hf).forEach((r) => {
        n.nextPart.has(r) ||
          n.nextPart.set(r, { nextPart: new Map(), validators: [] }),
          (n = n.nextPart.get(r));
      }),
      n
    );
  },
  UC = (e) => e.isThemeGetter,
  WC = (e, t) =>
    t
      ? e.map(([n, r]) => {
          const s = r.map((o) =>
            typeof o == "string"
              ? t + o
              : typeof o == "object"
              ? Object.fromEntries(
                  Object.entries(o).map(([i, a]) => [t + i, a])
                )
              : o
          );
          return [n, s];
        })
      : e,
  HC = (e) => {
    if (e < 1) return { get: () => {}, set: () => {} };
    let t = 0,
      n = new Map(),
      r = new Map();
    const s = (o, i) => {
      n.set(o, i), t++, t > e && ((t = 0), (r = n), (n = new Map()));
    };
    return {
      get(o) {
        let i = n.get(o);
        if (i !== void 0) return i;
        if ((i = r.get(o)) !== void 0) return s(o, i), i;
      },
      set(o, i) {
        n.has(o) ? n.set(o, i) : s(o, i);
      },
    };
  },
  mx = "!",
  KC = (e) => {
    const { separator: t, experimentalParseClassName: n } = e,
      r = t.length === 1,
      s = t[0],
      o = t.length,
      i = (a) => {
        const l = [];
        let c = 0,
          d = 0,
          f;
        for (let w = 0; w < a.length; w++) {
          let m = a[w];
          if (c === 0) {
            if (m === s && (r || a.slice(w, w + o) === t)) {
              l.push(a.slice(d, w)), (d = w + o);
              continue;
            }
            if (m === "/") {
              f = w;
              continue;
            }
          }
          m === "[" ? c++ : m === "]" && c--;
        }
        const h = l.length === 0 ? a : a.substring(d),
          p = h.startsWith(mx),
          b = p ? h.substring(1) : h,
          x = f && f > d ? f - d : void 0;
        return {
          modifiers: l,
          hasImportantModifier: p,
          baseClassName: b,
          maybePostfixModifierPosition: x,
        };
      };
    return n ? (a) => n({ className: a, parseClassName: i }) : i;
  },
  GC = (e) => {
    if (e.length <= 1) return e;
    const t = [];
    let n = [];
    return (
      e.forEach((r) => {
        r[0] === "[" ? (t.push(...n.sort(), r), (n = [])) : n.push(r);
      }),
      t.push(...n.sort()),
      t
    );
  },
  YC = (e) => ({ cache: HC(e.cacheSize), parseClassName: KC(e), ...zC(e) }),
  QC = /\s+/,
  XC = (e, t) => {
    const {
        parseClassName: n,
        getClassGroupId: r,
        getConflictingClassGroupIds: s,
      } = t,
      o = [],
      i = e.trim().split(QC);
    let a = "";
    for (let l = i.length - 1; l >= 0; l -= 1) {
      const c = i[l],
        {
          modifiers: d,
          hasImportantModifier: f,
          baseClassName: h,
          maybePostfixModifierPosition: p,
        } = n(c);
      let b = !!p,
        x = r(b ? h.substring(0, p) : h);
      if (!x) {
        if (!b) {
          a = c + (a.length > 0 ? " " + a : a);
          continue;
        }
        if (((x = r(h)), !x)) {
          a = c + (a.length > 0 ? " " + a : a);
          continue;
        }
        b = !1;
      }
      const w = GC(d).join(":"),
        m = f ? w + mx : w,
        g = m + x;
      if (o.includes(g)) continue;
      o.push(g);
      const v = s(x, b);
      for (let S = 0; S < v.length; ++S) {
        const T = v[S];
        o.push(m + T);
      }
      a = c + (a.length > 0 ? " " + a : a);
    }
    return a;
  };
function qC() {
  let e = 0,
    t,
    n,
    r = "";
  for (; e < arguments.length; )
    (t = arguments[e++]) && (n = gx(t)) && (r && (r += " "), (r += n));
  return r;
}
const gx = (e) => {
  if (typeof e == "string") return e;
  let t,
    n = "";
  for (let r = 0; r < e.length; r++)
    e[r] && (t = gx(e[r])) && (n && (n += " "), (n += t));
  return n;
};
function ZC(e, ...t) {
  let n,
    r,
    s,
    o = i;
  function i(l) {
    const c = t.reduce((d, f) => f(d), e());
    return (n = YC(c)), (r = n.cache.get), (s = n.cache.set), (o = a), a(l);
  }
  function a(l) {
    const c = r(l);
    if (c) return c;
    const d = XC(l, n);
    return s(l, d), d;
  }
  return function () {
    return o(qC.apply(null, arguments));
  };
}
const ue = (e) => {
    const t = (n) => n[e] || [];
    return (t.isThemeGetter = !0), t;
  },
  yx = /^\[(?:([a-z-]+):)?(.+)\]$/i,
  JC = /^\d+\/\d+$/,
  eT = new Set(["px", "full", "screen"]),
  tT = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  nT =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
  rT = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/,
  sT = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  oT =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  fn = (e) => Rs(e) || eT.has(e) || JC.test(e),
  On = (e) => to(e, "length", hT),
  Rs = (e) => !!e && !Number.isNaN(Number(e)),
  zc = (e) => to(e, "number", Rs),
  wo = (e) => !!e && Number.isInteger(Number(e)),
  iT = (e) => e.endsWith("%") && Rs(e.slice(0, -1)),
  q = (e) => yx.test(e),
  _n = (e) => tT.test(e),
  aT = new Set(["length", "size", "percentage"]),
  lT = (e) => to(e, aT, vx),
  cT = (e) => to(e, "position", vx),
  uT = new Set(["image", "url"]),
  dT = (e) => to(e, uT, mT),
  fT = (e) => to(e, "", pT),
  bo = () => !0,
  to = (e, t, n) => {
    const r = yx.exec(e);
    return r
      ? r[1]
        ? typeof t == "string"
          ? r[1] === t
          : t.has(r[1])
        : n(r[2])
      : !1;
  },
  hT = (e) => nT.test(e) && !rT.test(e),
  vx = () => !1,
  pT = (e) => sT.test(e),
  mT = (e) => oT.test(e),
  gT = () => {
    const e = ue("colors"),
      t = ue("spacing"),
      n = ue("blur"),
      r = ue("brightness"),
      s = ue("borderColor"),
      o = ue("borderRadius"),
      i = ue("borderSpacing"),
      a = ue("borderWidth"),
      l = ue("contrast"),
      c = ue("grayscale"),
      d = ue("hueRotate"),
      f = ue("invert"),
      h = ue("gap"),
      p = ue("gradientColorStops"),
      b = ue("gradientColorStopPositions"),
      x = ue("inset"),
      w = ue("margin"),
      m = ue("opacity"),
      g = ue("padding"),
      v = ue("saturate"),
      S = ue("scale"),
      T = ue("sepia"),
      E = ue("skew"),
      N = ue("space"),
      j = ue("translate"),
      I = () => ["auto", "contain", "none"],
      D = () => ["auto", "hidden", "clip", "visible", "scroll"],
      B = () => ["auto", q, t],
      z = () => [q, t],
      H = () => ["", fn, On],
      F = () => ["auto", Rs, q],
      K = () => [
        "bottom",
        "center",
        "left",
        "left-bottom",
        "left-top",
        "right",
        "right-bottom",
        "right-top",
        "top",
      ],
      R = () => ["solid", "dashed", "dotted", "double", "none"],
      k = () => [
        "normal",
        "multiply",
        "screen",
        "overlay",
        "darken",
        "lighten",
        "color-dodge",
        "color-burn",
        "hard-light",
        "soft-light",
        "difference",
        "exclusion",
        "hue",
        "saturation",
        "color",
        "luminosity",
      ],
      C = () => [
        "start",
        "end",
        "center",
        "between",
        "around",
        "evenly",
        "stretch",
      ],
      P = () => ["", "0", q],
      A = () => [
        "auto",
        "avoid",
        "all",
        "avoid-page",
        "page",
        "left",
        "right",
        "column",
      ],
      O = () => [Rs, q];
    return {
      cacheSize: 500,
      separator: ":",
      theme: {
        colors: [bo],
        spacing: [fn, On],
        blur: ["none", "", _n, q],
        brightness: O(),
        borderColor: [e],
        borderRadius: ["none", "", "full", _n, q],
        borderSpacing: z(),
        borderWidth: H(),
        contrast: O(),
        grayscale: P(),
        hueRotate: O(),
        invert: P(),
        gap: z(),
        gradientColorStops: [e],
        gradientColorStopPositions: [iT, On],
        inset: B(),
        margin: B(),
        opacity: O(),
        padding: z(),
        saturate: O(),
        scale: O(),
        sepia: P(),
        skew: O(),
        space: z(),
        translate: z(),
      },
      classGroups: {
        aspect: [{ aspect: ["auto", "square", "video", q] }],
        container: ["container"],
        columns: [{ columns: [_n] }],
        "break-after": [{ "break-after": A() }],
        "break-before": [{ "break-before": A() }],
        "break-inside": [
          { "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] },
        ],
        "box-decoration": [{ "box-decoration": ["slice", "clone"] }],
        box: [{ box: ["border", "content"] }],
        display: [
          "block",
          "inline-block",
          "inline",
          "flex",
          "inline-flex",
          "table",
          "inline-table",
          "table-caption",
          "table-cell",
          "table-column",
          "table-column-group",
          "table-footer-group",
          "table-header-group",
          "table-row-group",
          "table-row",
          "flow-root",
          "grid",
          "inline-grid",
          "contents",
          "list-item",
          "hidden",
        ],
        float: [{ float: ["right", "left", "none", "start", "end"] }],
        clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }],
        isolation: ["isolate", "isolation-auto"],
        "object-fit": [
          { object: ["contain", "cover", "fill", "none", "scale-down"] },
        ],
        "object-position": [{ object: [...K(), q] }],
        overflow: [{ overflow: D() }],
        "overflow-x": [{ "overflow-x": D() }],
        "overflow-y": [{ "overflow-y": D() }],
        overscroll: [{ overscroll: I() }],
        "overscroll-x": [{ "overscroll-x": I() }],
        "overscroll-y": [{ "overscroll-y": I() }],
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        inset: [{ inset: [x] }],
        "inset-x": [{ "inset-x": [x] }],
        "inset-y": [{ "inset-y": [x] }],
        start: [{ start: [x] }],
        end: [{ end: [x] }],
        top: [{ top: [x] }],
        right: [{ right: [x] }],
        bottom: [{ bottom: [x] }],
        left: [{ left: [x] }],
        visibility: ["visible", "invisible", "collapse"],
        z: [{ z: ["auto", wo, q] }],
        basis: [{ basis: B() }],
        "flex-direction": [
          { flex: ["row", "row-reverse", "col", "col-reverse"] },
        ],
        "flex-wrap": [{ flex: ["wrap", "wrap-reverse", "nowrap"] }],
        flex: [{ flex: ["1", "auto", "initial", "none", q] }],
        grow: [{ grow: P() }],
        shrink: [{ shrink: P() }],
        order: [{ order: ["first", "last", "none", wo, q] }],
        "grid-cols": [{ "grid-cols": [bo] }],
        "col-start-end": [{ col: ["auto", { span: ["full", wo, q] }, q] }],
        "col-start": [{ "col-start": F() }],
        "col-end": [{ "col-end": F() }],
        "grid-rows": [{ "grid-rows": [bo] }],
        "row-start-end": [{ row: ["auto", { span: [wo, q] }, q] }],
        "row-start": [{ "row-start": F() }],
        "row-end": [{ "row-end": F() }],
        "grid-flow": [
          { "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] },
        ],
        "auto-cols": [{ "auto-cols": ["auto", "min", "max", "fr", q] }],
        "auto-rows": [{ "auto-rows": ["auto", "min", "max", "fr", q] }],
        gap: [{ gap: [h] }],
        "gap-x": [{ "gap-x": [h] }],
        "gap-y": [{ "gap-y": [h] }],
        "justify-content": [{ justify: ["normal", ...C()] }],
        "justify-items": [
          { "justify-items": ["start", "end", "center", "stretch"] },
        ],
        "justify-self": [
          { "justify-self": ["auto", "start", "end", "center", "stretch"] },
        ],
        "align-content": [{ content: ["normal", ...C(), "baseline"] }],
        "align-items": [
          { items: ["start", "end", "center", "baseline", "stretch"] },
        ],
        "align-self": [
          { self: ["auto", "start", "end", "center", "stretch", "baseline"] },
        ],
        "place-content": [{ "place-content": [...C(), "baseline"] }],
        "place-items": [
          { "place-items": ["start", "end", "center", "baseline", "stretch"] },
        ],
        "place-self": [
          { "place-self": ["auto", "start", "end", "center", "stretch"] },
        ],
        p: [{ p: [g] }],
        px: [{ px: [g] }],
        py: [{ py: [g] }],
        ps: [{ ps: [g] }],
        pe: [{ pe: [g] }],
        pt: [{ pt: [g] }],
        pr: [{ pr: [g] }],
        pb: [{ pb: [g] }],
        pl: [{ pl: [g] }],
        m: [{ m: [w] }],
        mx: [{ mx: [w] }],
        my: [{ my: [w] }],
        ms: [{ ms: [w] }],
        me: [{ me: [w] }],
        mt: [{ mt: [w] }],
        mr: [{ mr: [w] }],
        mb: [{ mb: [w] }],
        ml: [{ ml: [w] }],
        "space-x": [{ "space-x": [N] }],
        "space-x-reverse": ["space-x-reverse"],
        "space-y": [{ "space-y": [N] }],
        "space-y-reverse": ["space-y-reverse"],
        w: [{ w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", q, t] }],
        "min-w": [{ "min-w": [q, t, "min", "max", "fit"] }],
        "max-w": [
          {
            "max-w": [
              q,
              t,
              "none",
              "full",
              "min",
              "max",
              "fit",
              "prose",
              { screen: [_n] },
              _n,
            ],
          },
        ],
        h: [{ h: [q, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"] }],
        "min-h": [
          { "min-h": [q, t, "min", "max", "fit", "svh", "lvh", "dvh"] },
        ],
        "max-h": [
          { "max-h": [q, t, "min", "max", "fit", "svh", "lvh", "dvh"] },
        ],
        size: [{ size: [q, t, "auto", "min", "max", "fit"] }],
        "font-size": [{ text: ["base", _n, On] }],
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        "font-style": ["italic", "not-italic"],
        "font-weight": [
          {
            font: [
              "thin",
              "extralight",
              "light",
              "normal",
              "medium",
              "semibold",
              "bold",
              "extrabold",
              "black",
              zc,
            ],
          },
        ],
        "font-family": [{ font: [bo] }],
        "fvn-normal": ["normal-nums"],
        "fvn-ordinal": ["ordinal"],
        "fvn-slashed-zero": ["slashed-zero"],
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
        tracking: [
          {
            tracking: [
              "tighter",
              "tight",
              "normal",
              "wide",
              "wider",
              "widest",
              q,
            ],
          },
        ],
        "line-clamp": [{ "line-clamp": ["none", Rs, zc] }],
        leading: [
          {
            leading: [
              "none",
              "tight",
              "snug",
              "normal",
              "relaxed",
              "loose",
              fn,
              q,
            ],
          },
        ],
        "list-image": [{ "list-image": ["none", q] }],
        "list-style-type": [{ list: ["none", "disc", "decimal", q] }],
        "list-style-position": [{ list: ["inside", "outside"] }],
        "placeholder-color": [{ placeholder: [e] }],
        "placeholder-opacity": [{ "placeholder-opacity": [m] }],
        "text-alignment": [
          { text: ["left", "center", "right", "justify", "start", "end"] },
        ],
        "text-color": [{ text: [e] }],
        "text-opacity": [{ "text-opacity": [m] }],
        "text-decoration": [
          "underline",
          "overline",
          "line-through",
          "no-underline",
        ],
        "text-decoration-style": [{ decoration: [...R(), "wavy"] }],
        "text-decoration-thickness": [
          { decoration: ["auto", "from-font", fn, On] },
        ],
        "underline-offset": [{ "underline-offset": ["auto", fn, q] }],
        "text-decoration-color": [{ decoration: [e] }],
        "text-transform": [
          "uppercase",
          "lowercase",
          "capitalize",
          "normal-case",
        ],
        "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
        "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }],
        indent: [{ indent: z() }],
        "vertical-align": [
          {
            align: [
              "baseline",
              "top",
              "middle",
              "bottom",
              "text-top",
              "text-bottom",
              "sub",
              "super",
              q,
            ],
          },
        ],
        whitespace: [
          {
            whitespace: [
              "normal",
              "nowrap",
              "pre",
              "pre-line",
              "pre-wrap",
              "break-spaces",
            ],
          },
        ],
        break: [{ break: ["normal", "words", "all", "keep"] }],
        hyphens: [{ hyphens: ["none", "manual", "auto"] }],
        content: [{ content: ["none", q] }],
        "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }],
        "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }],
        "bg-opacity": [{ "bg-opacity": [m] }],
        "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }],
        "bg-position": [{ bg: [...K(), cT] }],
        "bg-repeat": [
          { bg: ["no-repeat", { repeat: ["", "x", "y", "round", "space"] }] },
        ],
        "bg-size": [{ bg: ["auto", "cover", "contain", lT] }],
        "bg-image": [
          {
            bg: [
              "none",
              { "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"] },
              dT,
            ],
          },
        ],
        "bg-color": [{ bg: [e] }],
        "gradient-from-pos": [{ from: [b] }],
        "gradient-via-pos": [{ via: [b] }],
        "gradient-to-pos": [{ to: [b] }],
        "gradient-from": [{ from: [p] }],
        "gradient-via": [{ via: [p] }],
        "gradient-to": [{ to: [p] }],
        rounded: [{ rounded: [o] }],
        "rounded-s": [{ "rounded-s": [o] }],
        "rounded-e": [{ "rounded-e": [o] }],
        "rounded-t": [{ "rounded-t": [o] }],
        "rounded-r": [{ "rounded-r": [o] }],
        "rounded-b": [{ "rounded-b": [o] }],
        "rounded-l": [{ "rounded-l": [o] }],
        "rounded-ss": [{ "rounded-ss": [o] }],
        "rounded-se": [{ "rounded-se": [o] }],
        "rounded-ee": [{ "rounded-ee": [o] }],
        "rounded-es": [{ "rounded-es": [o] }],
        "rounded-tl": [{ "rounded-tl": [o] }],
        "rounded-tr": [{ "rounded-tr": [o] }],
        "rounded-br": [{ "rounded-br": [o] }],
        "rounded-bl": [{ "rounded-bl": [o] }],
        "border-w": [{ border: [a] }],
        "border-w-x": [{ "border-x": [a] }],
        "border-w-y": [{ "border-y": [a] }],
        "border-w-s": [{ "border-s": [a] }],
        "border-w-e": [{ "border-e": [a] }],
        "border-w-t": [{ "border-t": [a] }],
        "border-w-r": [{ "border-r": [a] }],
        "border-w-b": [{ "border-b": [a] }],
        "border-w-l": [{ "border-l": [a] }],
        "border-opacity": [{ "border-opacity": [m] }],
        "border-style": [{ border: [...R(), "hidden"] }],
        "divide-x": [{ "divide-x": [a] }],
        "divide-x-reverse": ["divide-x-reverse"],
        "divide-y": [{ "divide-y": [a] }],
        "divide-y-reverse": ["divide-y-reverse"],
        "divide-opacity": [{ "divide-opacity": [m] }],
        "divide-style": [{ divide: R() }],
        "border-color": [{ border: [s] }],
        "border-color-x": [{ "border-x": [s] }],
        "border-color-y": [{ "border-y": [s] }],
        "border-color-s": [{ "border-s": [s] }],
        "border-color-e": [{ "border-e": [s] }],
        "border-color-t": [{ "border-t": [s] }],
        "border-color-r": [{ "border-r": [s] }],
        "border-color-b": [{ "border-b": [s] }],
        "border-color-l": [{ "border-l": [s] }],
        "divide-color": [{ divide: [s] }],
        "outline-style": [{ outline: ["", ...R()] }],
        "outline-offset": [{ "outline-offset": [fn, q] }],
        "outline-w": [{ outline: [fn, On] }],
        "outline-color": [{ outline: [e] }],
        "ring-w": [{ ring: H() }],
        "ring-w-inset": ["ring-inset"],
        "ring-color": [{ ring: [e] }],
        "ring-opacity": [{ "ring-opacity": [m] }],
        "ring-offset-w": [{ "ring-offset": [fn, On] }],
        "ring-offset-color": [{ "ring-offset": [e] }],
        shadow: [{ shadow: ["", "inner", "none", _n, fT] }],
        "shadow-color": [{ shadow: [bo] }],
        opacity: [{ opacity: [m] }],
        "mix-blend": [{ "mix-blend": [...k(), "plus-lighter", "plus-darker"] }],
        "bg-blend": [{ "bg-blend": k() }],
        filter: [{ filter: ["", "none"] }],
        blur: [{ blur: [n] }],
        brightness: [{ brightness: [r] }],
        contrast: [{ contrast: [l] }],
        "drop-shadow": [{ "drop-shadow": ["", "none", _n, q] }],
        grayscale: [{ grayscale: [c] }],
        "hue-rotate": [{ "hue-rotate": [d] }],
        invert: [{ invert: [f] }],
        saturate: [{ saturate: [v] }],
        sepia: [{ sepia: [T] }],
        "backdrop-filter": [{ "backdrop-filter": ["", "none"] }],
        "backdrop-blur": [{ "backdrop-blur": [n] }],
        "backdrop-brightness": [{ "backdrop-brightness": [r] }],
        "backdrop-contrast": [{ "backdrop-contrast": [l] }],
        "backdrop-grayscale": [{ "backdrop-grayscale": [c] }],
        "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [d] }],
        "backdrop-invert": [{ "backdrop-invert": [f] }],
        "backdrop-opacity": [{ "backdrop-opacity": [m] }],
        "backdrop-saturate": [{ "backdrop-saturate": [v] }],
        "backdrop-sepia": [{ "backdrop-sepia": [T] }],
        "border-collapse": [{ border: ["collapse", "separate"] }],
        "border-spacing": [{ "border-spacing": [i] }],
        "border-spacing-x": [{ "border-spacing-x": [i] }],
        "border-spacing-y": [{ "border-spacing-y": [i] }],
        "table-layout": [{ table: ["auto", "fixed"] }],
        caption: [{ caption: ["top", "bottom"] }],
        transition: [
          {
            transition: [
              "none",
              "all",
              "",
              "colors",
              "opacity",
              "shadow",
              "transform",
              q,
            ],
          },
        ],
        duration: [{ duration: O() }],
        ease: [{ ease: ["linear", "in", "out", "in-out", q] }],
        delay: [{ delay: O() }],
        animate: [{ animate: ["none", "spin", "ping", "pulse", "bounce", q] }],
        transform: [{ transform: ["", "gpu", "none"] }],
        scale: [{ scale: [S] }],
        "scale-x": [{ "scale-x": [S] }],
        "scale-y": [{ "scale-y": [S] }],
        rotate: [{ rotate: [wo, q] }],
        "translate-x": [{ "translate-x": [j] }],
        "translate-y": [{ "translate-y": [j] }],
        "skew-x": [{ "skew-x": [E] }],
        "skew-y": [{ "skew-y": [E] }],
        "transform-origin": [
          {
            origin: [
              "center",
              "top",
              "top-right",
              "right",
              "bottom-right",
              "bottom",
              "bottom-left",
              "left",
              "top-left",
              q,
            ],
          },
        ],
        accent: [{ accent: ["auto", e] }],
        appearance: [{ appearance: ["none", "auto"] }],
        cursor: [
          {
            cursor: [
              "auto",
              "default",
              "pointer",
              "wait",
              "text",
              "move",
              "help",
              "not-allowed",
              "none",
              "context-menu",
              "progress",
              "cell",
              "crosshair",
              "vertical-text",
              "alias",
              "copy",
              "no-drop",
              "grab",
              "grabbing",
              "all-scroll",
              "col-resize",
              "row-resize",
              "n-resize",
              "e-resize",
              "s-resize",
              "w-resize",
              "ne-resize",
              "nw-resize",
              "se-resize",
              "sw-resize",
              "ew-resize",
              "ns-resize",
              "nesw-resize",
              "nwse-resize",
              "zoom-in",
              "zoom-out",
              q,
            ],
          },
        ],
        "caret-color": [{ caret: [e] }],
        "pointer-events": [{ "pointer-events": ["none", "auto"] }],
        resize: [{ resize: ["none", "y", "x", ""] }],
        "scroll-behavior": [{ scroll: ["auto", "smooth"] }],
        "scroll-m": [{ "scroll-m": z() }],
        "scroll-mx": [{ "scroll-mx": z() }],
        "scroll-my": [{ "scroll-my": z() }],
        "scroll-ms": [{ "scroll-ms": z() }],
        "scroll-me": [{ "scroll-me": z() }],
        "scroll-mt": [{ "scroll-mt": z() }],
        "scroll-mr": [{ "scroll-mr": z() }],
        "scroll-mb": [{ "scroll-mb": z() }],
        "scroll-ml": [{ "scroll-ml": z() }],
        "scroll-p": [{ "scroll-p": z() }],
        "scroll-px": [{ "scroll-px": z() }],
        "scroll-py": [{ "scroll-py": z() }],
        "scroll-ps": [{ "scroll-ps": z() }],
        "scroll-pe": [{ "scroll-pe": z() }],
        "scroll-pt": [{ "scroll-pt": z() }],
        "scroll-pr": [{ "scroll-pr": z() }],
        "scroll-pb": [{ "scroll-pb": z() }],
        "scroll-pl": [{ "scroll-pl": z() }],
        "snap-align": [{ snap: ["start", "end", "center", "align-none"] }],
        "snap-stop": [{ snap: ["normal", "always"] }],
        "snap-type": [{ snap: ["none", "x", "y", "both"] }],
        "snap-strictness": [{ snap: ["mandatory", "proximity"] }],
        touch: [{ touch: ["auto", "none", "manipulation"] }],
        "touch-x": [{ "touch-pan": ["x", "left", "right"] }],
        "touch-y": [{ "touch-pan": ["y", "up", "down"] }],
        "touch-pz": ["touch-pinch-zoom"],
        select: [{ select: ["none", "text", "all", "auto"] }],
        "will-change": [
          { "will-change": ["auto", "scroll", "contents", "transform", q] },
        ],
        fill: [{ fill: [e, "none"] }],
        "stroke-w": [{ stroke: [fn, On, zc] }],
        stroke: [{ stroke: [e, "none"] }],
        sr: ["sr-only", "not-sr-only"],
        "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }],
      },
      conflictingClassGroups: {
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: [
          "inset-x",
          "inset-y",
          "start",
          "end",
          "top",
          "right",
          "bottom",
          "left",
        ],
        "inset-x": ["right", "left"],
        "inset-y": ["top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
        px: ["pr", "pl"],
        py: ["pt", "pb"],
        m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
        mx: ["mr", "ml"],
        my: ["mt", "mb"],
        size: ["w", "h"],
        "font-size": ["leading"],
        "fvn-normal": [
          "fvn-ordinal",
          "fvn-slashed-zero",
          "fvn-figure",
          "fvn-spacing",
          "fvn-fraction",
        ],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        rounded: [
          "rounded-s",
          "rounded-e",
          "rounded-t",
          "rounded-r",
          "rounded-b",
          "rounded-l",
          "rounded-ss",
          "rounded-se",
          "rounded-ee",
          "rounded-es",
          "rounded-tl",
          "rounded-tr",
          "rounded-br",
          "rounded-bl",
        ],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": [
          "border-w-s",
          "border-w-e",
          "border-w-t",
          "border-w-r",
          "border-w-b",
          "border-w-l",
        ],
        "border-w-x": ["border-w-r", "border-w-l"],
        "border-w-y": ["border-w-t", "border-w-b"],
        "border-color": [
          "border-color-s",
          "border-color-e",
          "border-color-t",
          "border-color-r",
          "border-color-b",
          "border-color-l",
        ],
        "border-color-x": ["border-color-r", "border-color-l"],
        "border-color-y": ["border-color-t", "border-color-b"],
        "scroll-m": [
          "scroll-mx",
          "scroll-my",
          "scroll-ms",
          "scroll-me",
          "scroll-mt",
          "scroll-mr",
          "scroll-mb",
          "scroll-ml",
        ],
        "scroll-mx": ["scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mt", "scroll-mb"],
        "scroll-p": [
          "scroll-px",
          "scroll-py",
          "scroll-ps",
          "scroll-pe",
          "scroll-pt",
          "scroll-pr",
          "scroll-pb",
          "scroll-pl",
        ],
        "scroll-px": ["scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pt", "scroll-pb"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"],
      },
      conflictingClassGroupModifiers: { "font-size": ["leading"] },
    };
  },
  yT = ZC(gT);
function Pt(...e) {
  return yT(lx(e));
}
const vT = EC,
  xx = y.forwardRef(({ className: e, ...t }, n) =>
    u.jsx(tx, {
      ref: n,
      className: Pt(
        "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
        e
      ),
      ...t,
    })
  );
xx.displayName = tx.displayName;
const xT = cx(
    "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
    {
      variants: {
        variant: {
          default: "border bg-background text-foreground",
          destructive:
            "destructive group border-destructive bg-destructive text-destructive-foreground",
        },
      },
      defaultVariants: { variant: "default" },
    }
  ),
  wx = y.forwardRef(({ className: e, variant: t, ...n }, r) =>
    u.jsx(nx, { ref: r, className: Pt(xT({ variant: t }), e), ...n })
  );
wx.displayName = nx.displayName;
const wT = y.forwardRef(({ className: e, ...t }, n) =>
  u.jsx(ox, {
    ref: n,
    className: Pt(
      "inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors group-[.destructive]:border-muted/40 hover:bg-secondary group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 group-[.destructive]:focus:ring-destructive disabled:pointer-events-none disabled:opacity-50",
      e
    ),
    ...t,
  })
);
wT.displayName = ox.displayName;
const bx = y.forwardRef(({ className: e, ...t }, n) =>
  u.jsx(ix, {
    ref: n,
    className: Pt(
      "absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity group-hover:opacity-100 group-[.destructive]:text-red-300 hover:text-foreground group-[.destructive]:hover:text-red-50 focus:opacity-100 focus:outline-none focus:ring-2 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600",
      e
    ),
    "toast-close": "",
    ...t,
    children: u.jsx(fx, { className: "h-4 w-4" }),
  })
);
bx.displayName = ix.displayName;
const Sx = y.forwardRef(({ className: e, ...t }, n) =>
  u.jsx(rx, { ref: n, className: Pt("text-sm font-semibold", e), ...t })
);
Sx.displayName = rx.displayName;
const kx = y.forwardRef(({ className: e, ...t }, n) =>
  u.jsx(sx, { ref: n, className: Pt("text-sm opacity-90", e), ...t })
);
kx.displayName = sx.displayName;
function bT() {
  const { toasts: e } = L2();
  return u.jsxs(vT, {
    children: [
      e.map(function ({ id: t, title: n, description: r, action: s, ...o }) {
        return u.jsxs(
          wx,
          {
            ...o,
            children: [
              u.jsxs("div", {
                className: "grid gap-1",
                children: [
                  n && u.jsx(Sx, { children: n }),
                  r && u.jsx(kx, { children: r }),
                ],
              }),
              s,
              u.jsx(bx, {}),
            ],
          },
          t
        );
      }),
      u.jsx(xx, {}),
    ],
  });
}
var xm = ["light", "dark"],
  ST = "(prefers-color-scheme: dark)",
  kT = y.createContext(void 0),
  CT = { setTheme: (e) => {}, themes: [] },
  TT = () => {
    var e;
    return (e = y.useContext(kT)) != null ? e : CT;
  };
y.memo(
  ({
    forcedTheme: e,
    storageKey: t,
    attribute: n,
    enableSystem: r,
    enableColorScheme: s,
    defaultTheme: o,
    value: i,
    attrs: a,
    nonce: l,
  }) => {
    let c = o === "system",
      d =
        n === "class"
          ? `var d=document.documentElement,c=d.classList;${`c.remove(${a
              .map((b) => `'${b}'`)
              .join(",")})`};`
          : `var d=document.documentElement,n='${n}',s='setAttribute';`,
      f = s
        ? xm.includes(o) && o
          ? `if(e==='light'||e==='dark'||!e)d.style.colorScheme=e||'${o}'`
          : "if(e==='light'||e==='dark')d.style.colorScheme=e"
        : "",
      h = (b, x = !1, w = !0) => {
        let m = i ? i[b] : b,
          g = x ? b + "|| ''" : `'${m}'`,
          v = "";
        return (
          s &&
            w &&
            !x &&
            xm.includes(b) &&
            (v += `d.style.colorScheme = '${b}';`),
          n === "class"
            ? x || m
              ? (v += `c.add(${g})`)
              : (v += "null")
            : m && (v += `d[s](n,${g})`),
          v
        );
      },
      p = e
        ? `!function(){${d}${h(e)}}()`
        : r
        ? `!function(){try{${d}var e=localStorage.getItem('${t}');if('system'===e||(!e&&${c})){var t='${ST}',m=window.matchMedia(t);if(m.media!==t||m.matches){${h(
            "dark"
          )}}else{${h("light")}}}else if(e){${
            i ? `var x=${JSON.stringify(i)};` : ""
          }${h(i ? "x[e]" : "e", !0)}}${
            c ? "" : "else{" + h(o, !1, !1) + "}"
          }${f}}catch(e){}}()`
        : `!function(){try{${d}var e=localStorage.getItem('${t}');if(e){${
            i ? `var x=${JSON.stringify(i)};` : ""
          }${h(i ? "x[e]" : "e", !0)}}else{${h(
            o,
            !1,
            !1
          )};}${f}}catch(t){}}();`;
    return y.createElement("script", {
      nonce: l,
      dangerouslySetInnerHTML: { __html: p },
    });
  }
);
var ET = (e) => {
    switch (e) {
      case "success":
        return jT;
      case "info":
        return AT;
      case "warning":
        return RT;
      case "error":
        return MT;
      default:
        return null;
    }
  },
  PT = Array(12).fill(0),
  NT = ({ visible: e, className: t }) =>
    V.createElement(
      "div",
      {
        className: ["sonner-loading-wrapper", t].filter(Boolean).join(" "),
        "data-visible": e,
      },
      V.createElement(
        "div",
        { className: "sonner-spinner" },
        PT.map((n, r) =>
          V.createElement("div", {
            className: "sonner-loading-bar",
            key: `spinner-bar-${r}`,
          })
        )
      )
    ),
  jT = V.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    V.createElement("path", {
      fillRule: "evenodd",
      d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
      clipRule: "evenodd",
    })
  ),
  RT = V.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    V.createElement("path", {
      fillRule: "evenodd",
      d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
      clipRule: "evenodd",
    })
  ),
  AT = V.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    V.createElement("path", {
      fillRule: "evenodd",
      d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
      clipRule: "evenodd",
    })
  ),
  MT = V.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    V.createElement("path", {
      fillRule: "evenodd",
      d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
      clipRule: "evenodd",
    })
  ),
  DT = V.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "12",
      height: "12",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    V.createElement("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
    V.createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
  ),
  IT = () => {
    let [e, t] = V.useState(document.hidden);
    return (
      V.useEffect(() => {
        let n = () => {
          t(document.hidden);
        };
        return (
          document.addEventListener("visibilitychange", n),
          () => window.removeEventListener("visibilitychange", n)
        );
      }, []),
      e
    );
  },
  ld = 1,
  LT = class {
    constructor() {
      (this.subscribe = (e) => (
        this.subscribers.push(e),
        () => {
          let t = this.subscribers.indexOf(e);
          this.subscribers.splice(t, 1);
        }
      )),
        (this.publish = (e) => {
          this.subscribers.forEach((t) => t(e));
        }),
        (this.addToast = (e) => {
          this.publish(e), (this.toasts = [...this.toasts, e]);
        }),
        (this.create = (e) => {
          var t;
          let { message: n, ...r } = e,
            s =
              typeof (e == null ? void 0 : e.id) == "number" ||
              ((t = e.id) == null ? void 0 : t.length) > 0
                ? e.id
                : ld++,
            o = this.toasts.find((a) => a.id === s),
            i = e.dismissible === void 0 ? !0 : e.dismissible;
          return (
            this.dismissedToasts.has(s) && this.dismissedToasts.delete(s),
            o
              ? (this.toasts = this.toasts.map((a) =>
                  a.id === s
                    ? (this.publish({ ...a, ...e, id: s, title: n }),
                      { ...a, ...e, id: s, dismissible: i, title: n })
                    : a
                ))
              : this.addToast({ title: n, ...r, dismissible: i, id: s }),
            s
          );
        }),
        (this.dismiss = (e) => (
          this.dismissedToasts.add(e),
          e ||
            this.toasts.forEach((t) => {
              this.subscribers.forEach((n) => n({ id: t.id, dismiss: !0 }));
            }),
          this.subscribers.forEach((t) => t({ id: e, dismiss: !0 })),
          e
        )),
        (this.message = (e, t) => this.create({ ...t, message: e })),
        (this.error = (e, t) =>
          this.create({ ...t, message: e, type: "error" })),
        (this.success = (e, t) =>
          this.create({ ...t, type: "success", message: e })),
        (this.info = (e, t) => this.create({ ...t, type: "info", message: e })),
        (this.warning = (e, t) =>
          this.create({ ...t, type: "warning", message: e })),
        (this.loading = (e, t) =>
          this.create({ ...t, type: "loading", message: e })),
        (this.promise = (e, t) => {
          if (!t) return;
          let n;
          t.loading !== void 0 &&
            (n = this.create({
              ...t,
              promise: e,
              type: "loading",
              message: t.loading,
              description:
                typeof t.description != "function" ? t.description : void 0,
            }));
          let r = e instanceof Promise ? e : e(),
            s = n !== void 0,
            o,
            i = r
              .then(async (l) => {
                if (((o = ["resolve", l]), V.isValidElement(l)))
                  (s = !1), this.create({ id: n, type: "default", message: l });
                else if (_T(l) && !l.ok) {
                  s = !1;
                  let c =
                      typeof t.error == "function"
                        ? await t.error(`HTTP error! status: ${l.status}`)
                        : t.error,
                    d =
                      typeof t.description == "function"
                        ? await t.description(`HTTP error! status: ${l.status}`)
                        : t.description;
                  this.create({
                    id: n,
                    type: "error",
                    message: c,
                    description: d,
                  });
                } else if (t.success !== void 0) {
                  s = !1;
                  let c =
                      typeof t.success == "function"
                        ? await t.success(l)
                        : t.success,
                    d =
                      typeof t.description == "function"
                        ? await t.description(l)
                        : t.description;
                  this.create({
                    id: n,
                    type: "success",
                    message: c,
                    description: d,
                  });
                }
              })
              .catch(async (l) => {
                if (((o = ["reject", l]), t.error !== void 0)) {
                  s = !1;
                  let c =
                      typeof t.error == "function" ? await t.error(l) : t.error,
                    d =
                      typeof t.description == "function"
                        ? await t.description(l)
                        : t.description;
                  this.create({
                    id: n,
                    type: "error",
                    message: c,
                    description: d,
                  });
                }
              })
              .finally(() => {
                var l;
                s && (this.dismiss(n), (n = void 0)),
                  (l = t.finally) == null || l.call(t);
              }),
            a = () =>
              new Promise((l, c) =>
                i.then(() => (o[0] === "reject" ? c(o[1]) : l(o[1]))).catch(c)
              );
          return typeof n != "string" && typeof n != "number"
            ? { unwrap: a }
            : Object.assign(n, { unwrap: a });
        }),
        (this.custom = (e, t) => {
          let n = (t == null ? void 0 : t.id) || ld++;
          return this.create({ jsx: e(n), id: n, ...t }), n;
        }),
        (this.getActiveToasts = () =>
          this.toasts.filter((e) => !this.dismissedToasts.has(e.id))),
        (this.subscribers = []),
        (this.toasts = []),
        (this.dismissedToasts = new Set());
    }
  },
  et = new LT(),
  OT = (e, t) => {
    let n = (t == null ? void 0 : t.id) || ld++;
    return et.addToast({ title: e, ...t, id: n }), n;
  },
  _T = (e) =>
    e &&
    typeof e == "object" &&
    "ok" in e &&
    typeof e.ok == "boolean" &&
    "status" in e &&
    typeof e.status == "number",
  FT = OT,
  VT = () => et.toasts,
  zT = () => et.getActiveToasts(),
  Cr = Object.assign(
    FT,
    {
      success: et.success,
      info: et.info,
      warning: et.warning,
      error: et.error,
      custom: et.custom,
      message: et.message,
      promise: et.promise,
      dismiss: et.dismiss,
      loading: et.loading,
    },
    { getHistory: VT, getToasts: zT }
  );
function BT(e, { insertAt: t } = {}) {
  if (typeof document > "u") return;
  let n = document.head || document.getElementsByTagName("head")[0],
    r = document.createElement("style");
  (r.type = "text/css"),
    t === "top" && n.firstChild
      ? n.insertBefore(r, n.firstChild)
      : n.appendChild(r),
    r.styleSheet
      ? (r.styleSheet.cssText = e)
      : r.appendChild(document.createTextNode(e));
}
BT(`:where(html[dir="ltr"]),:where([data-sonner-toaster][dir="ltr"]){--toast-icon-margin-start: -3px;--toast-icon-margin-end: 4px;--toast-svg-margin-start: -1px;--toast-svg-margin-end: 0px;--toast-button-margin-start: auto;--toast-button-margin-end: 0;--toast-close-button-start: 0;--toast-close-button-end: unset;--toast-close-button-transform: translate(-35%, -35%)}:where(html[dir="rtl"]),:where([data-sonner-toaster][dir="rtl"]){--toast-icon-margin-start: 4px;--toast-icon-margin-end: -3px;--toast-svg-margin-start: 0px;--toast-svg-margin-end: -1px;--toast-button-margin-start: 0;--toast-button-margin-end: auto;--toast-close-button-start: unset;--toast-close-button-end: 0;--toast-close-button-transform: translate(35%, -35%)}:where([data-sonner-toaster]){position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1: hsl(0, 0%, 99%);--gray2: hsl(0, 0%, 97.3%);--gray3: hsl(0, 0%, 95.1%);--gray4: hsl(0, 0%, 93%);--gray5: hsl(0, 0%, 90.9%);--gray6: hsl(0, 0%, 88.7%);--gray7: hsl(0, 0%, 85.8%);--gray8: hsl(0, 0%, 78%);--gray9: hsl(0, 0%, 56.1%);--gray10: hsl(0, 0%, 52.3%);--gray11: hsl(0, 0%, 43.5%);--gray12: hsl(0, 0%, 9%);--border-radius: 8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:none;z-index:999999999;transition:transform .4s ease}:where([data-sonner-toaster][data-lifted="true"]){transform:translateY(-10px)}@media (hover: none) and (pointer: coarse){:where([data-sonner-toaster][data-lifted="true"]){transform:none}}:where([data-sonner-toaster][data-x-position="right"]){right:var(--offset-right)}:where([data-sonner-toaster][data-x-position="left"]){left:var(--offset-left)}:where([data-sonner-toaster][data-x-position="center"]){left:50%;transform:translate(-50%)}:where([data-sonner-toaster][data-y-position="top"]){top:var(--offset-top)}:where([data-sonner-toaster][data-y-position="bottom"]){bottom:var(--offset-bottom)}:where([data-sonner-toast]){--y: translateY(100%);--lift-amount: calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);filter:blur(0);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:none;overflow-wrap:anywhere}:where([data-sonner-toast][data-styled="true"]){padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px #0000001a;width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}:where([data-sonner-toast]:focus-visible){box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast][data-y-position="top"]){top:0;--y: translateY(-100%);--lift: 1;--lift-amount: calc(1 * var(--gap))}:where([data-sonner-toast][data-y-position="bottom"]){bottom:0;--y: translateY(100%);--lift: -1;--lift-amount: calc(var(--lift) * var(--gap))}:where([data-sonner-toast]) :where([data-description]){font-weight:400;line-height:1.4;color:inherit}:where([data-sonner-toast]) :where([data-title]){font-weight:500;line-height:1.5;color:inherit}:where([data-sonner-toast]) :where([data-icon]){display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}:where([data-sonner-toast][data-promise="true"]) :where([data-icon])>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}:where([data-sonner-toast]) :where([data-icon])>*{flex-shrink:0}:where([data-sonner-toast]) :where([data-icon]) svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}:where([data-sonner-toast]) :where([data-content]){display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;cursor:pointer;outline:none;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}:where([data-sonner-toast]) :where([data-button]):focus-visible{box-shadow:0 0 0 2px #0006}:where([data-sonner-toast]) :where([data-button]):first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}:where([data-sonner-toast]) :where([data-cancel]){color:var(--normal-text);background:rgba(0,0,0,.08)}:where([data-sonner-toast][data-theme="dark"]) :where([data-cancel]){background:rgba(255,255,255,.3)}:where([data-sonner-toast]) :where([data-close-button]){position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast] [data-close-button]{background:var(--gray1)}:where([data-sonner-toast]) :where([data-close-button]):focus-visible{box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast]) :where([data-disabled="true"]){cursor:not-allowed}:where([data-sonner-toast]):hover :where([data-close-button]):hover{background:var(--gray2);border-color:var(--gray5)}:where([data-sonner-toast][data-swiping="true"]):before{content:"";position:absolute;left:-50%;right:-50%;height:100%;z-index:-1}:where([data-sonner-toast][data-y-position="top"][data-swiping="true"]):before{bottom:50%;transform:scaleY(3) translateY(50%)}:where([data-sonner-toast][data-y-position="bottom"][data-swiping="true"]):before{top:50%;transform:scaleY(3) translateY(-50%)}:where([data-sonner-toast][data-swiping="false"][data-removed="true"]):before{content:"";position:absolute;inset:0;transform:scaleY(2)}:where([data-sonner-toast]):after{content:"";position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}:where([data-sonner-toast][data-mounted="true"]){--y: translateY(0);opacity:1}:where([data-sonner-toast][data-expanded="false"][data-front="false"]){--scale: var(--toasts-before) * .05 + 1;--y: translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}:where([data-sonner-toast])>*{transition:opacity .4s}:where([data-sonner-toast][data-expanded="false"][data-front="false"][data-styled="true"])>*{opacity:0}:where([data-sonner-toast][data-visible="false"]){opacity:0;pointer-events:none}:where([data-sonner-toast][data-mounted="true"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}:where([data-sonner-toast][data-removed="true"][data-front="true"][data-swipe-out="false"]){--y: translateY(calc(var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="false"]){--y: translateY(40%);opacity:0;transition:transform .5s,opacity .2s}:where([data-sonner-toast][data-removed="true"][data-front="false"]):before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y, 0px)) translate(var(--swipe-amount-x, 0px));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width: 600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-theme=light]{--normal-bg: #fff;--normal-border: var(--gray4);--normal-text: var(--gray12);--success-bg: hsl(143, 85%, 96%);--success-border: hsl(145, 92%, 91%);--success-text: hsl(140, 100%, 27%);--info-bg: hsl(208, 100%, 97%);--info-border: hsl(221, 91%, 91%);--info-text: hsl(210, 92%, 45%);--warning-bg: hsl(49, 100%, 97%);--warning-border: hsl(49, 91%, 91%);--warning-text: hsl(31, 92%, 45%);--error-bg: hsl(359, 100%, 97%);--error-border: hsl(359, 100%, 94%);--error-text: hsl(360, 100%, 45%)}[data-sonner-toaster][data-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg: #fff;--normal-border: var(--gray3);--normal-text: var(--gray12)}[data-sonner-toaster][data-theme=dark]{--normal-bg: #000;--normal-bg-hover: hsl(0, 0%, 12%);--normal-border: hsl(0, 0%, 20%);--normal-border-hover: hsl(0, 0%, 25%);--normal-text: var(--gray1);--success-bg: hsl(150, 100%, 6%);--success-border: hsl(147, 100%, 12%);--success-text: hsl(150, 86%, 65%);--info-bg: hsl(215, 100%, 6%);--info-border: hsl(223, 100%, 12%);--info-text: hsl(216, 87%, 65%);--warning-bg: hsl(64, 100%, 6%);--warning-border: hsl(60, 100%, 12%);--warning-text: hsl(46, 87%, 65%);--error-bg: hsl(358, 76%, 10%);--error-border: hsl(357, 89%, 16%);--error-text: hsl(358, 100%, 81%)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success],[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info],[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning],[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error],[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size: 16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:nth-child(1){animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}to{opacity:.15}}@media (prefers-reduced-motion){[data-sonner-toast],[data-sonner-toast]>*,.sonner-loading-bar{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}
`);
function ca(e) {
  return e.label !== void 0;
}
var $T = 3,
  UT = "32px",
  WT = "16px",
  wm = 4e3,
  HT = 356,
  KT = 14,
  GT = 20,
  YT = 200;
function Dt(...e) {
  return e.filter(Boolean).join(" ");
}
function QT(e) {
  let [t, n] = e.split("-"),
    r = [];
  return t && r.push(t), n && r.push(n), r;
}
var XT = (e) => {
  var t, n, r, s, o, i, a, l, c, d, f;
  let {
      invert: h,
      toast: p,
      unstyled: b,
      interacting: x,
      setHeights: w,
      visibleToasts: m,
      heights: g,
      index: v,
      toasts: S,
      expanded: T,
      removeToast: E,
      defaultRichColors: N,
      closeButton: j,
      style: I,
      cancelButtonStyle: D,
      actionButtonStyle: B,
      className: z = "",
      descriptionClassName: H = "",
      duration: F,
      position: K,
      gap: R,
      loadingIcon: k,
      expandByDefault: C,
      classNames: P,
      icons: A,
      closeButtonAriaLabel: O = "Close toast",
      pauseWhenPageIsHidden: U,
    } = e,
    [L, $] = V.useState(null),
    [X, ne] = V.useState(null),
    [Z, Je] = V.useState(!1),
    [Nt, mt] = V.useState(!1),
    [Yt, An] = V.useState(!1),
    [Qt, es] = V.useState(!1),
    [oc, zi] = V.useState(!1),
    [ic, co] = V.useState(0),
    [ts, Wh] = V.useState(0),
    uo = V.useRef(p.duration || F || wm),
    Hh = V.useRef(null),
    xr = V.useRef(null),
    Xb = v === 0,
    qb = v + 1 <= m,
    gt = p.type,
    ns = p.dismissible !== !1,
    Zb = p.className || "",
    Jb = p.descriptionClassName || "",
    Bi = V.useMemo(
      () => g.findIndex((Y) => Y.toastId === p.id) || 0,
      [g, p.id]
    ),
    eS = V.useMemo(() => {
      var Y;
      return (Y = p.closeButton) != null ? Y : j;
    }, [p.closeButton, j]),
    Kh = V.useMemo(() => p.duration || F || wm, [p.duration, F]),
    ac = V.useRef(0),
    rs = V.useRef(0),
    Gh = V.useRef(0),
    ss = V.useRef(null),
    [tS, nS] = K.split("-"),
    Yh = V.useMemo(
      () => g.reduce((Y, ie, pe) => (pe >= Bi ? Y : Y + ie.height), 0),
      [g, Bi]
    ),
    Qh = IT(),
    rS = p.invert || h,
    lc = gt === "loading";
  (rs.current = V.useMemo(() => Bi * R + Yh, [Bi, Yh])),
    V.useEffect(() => {
      uo.current = Kh;
    }, [Kh]),
    V.useEffect(() => {
      Je(!0);
    }, []),
    V.useEffect(() => {
      let Y = xr.current;
      if (Y) {
        let ie = Y.getBoundingClientRect().height;
        return (
          Wh(ie),
          w((pe) => [
            { toastId: p.id, height: ie, position: p.position },
            ...pe,
          ]),
          () => w((pe) => pe.filter((jt) => jt.toastId !== p.id))
        );
      }
    }, [w, p.id]),
    V.useLayoutEffect(() => {
      if (!Z) return;
      let Y = xr.current,
        ie = Y.style.height;
      Y.style.height = "auto";
      let pe = Y.getBoundingClientRect().height;
      (Y.style.height = ie),
        Wh(pe),
        w((jt) =>
          jt.find((Rt) => Rt.toastId === p.id)
            ? jt.map((Rt) => (Rt.toastId === p.id ? { ...Rt, height: pe } : Rt))
            : [{ toastId: p.id, height: pe, position: p.position }, ...jt]
        );
    }, [Z, p.title, p.description, w, p.id]);
  let Mn = V.useCallback(() => {
    mt(!0),
      co(rs.current),
      w((Y) => Y.filter((ie) => ie.toastId !== p.id)),
      setTimeout(() => {
        E(p);
      }, YT);
  }, [p, E, w, rs]);
  V.useEffect(() => {
    if (
      (p.promise && gt === "loading") ||
      p.duration === 1 / 0 ||
      p.type === "loading"
    )
      return;
    let Y;
    return (
      T || x || (U && Qh)
        ? (() => {
            if (Gh.current < ac.current) {
              let ie = new Date().getTime() - ac.current;
              uo.current = uo.current - ie;
            }
            Gh.current = new Date().getTime();
          })()
        : uo.current !== 1 / 0 &&
          ((ac.current = new Date().getTime()),
          (Y = setTimeout(() => {
            var ie;
            (ie = p.onAutoClose) == null || ie.call(p, p), Mn();
          }, uo.current))),
      () => clearTimeout(Y)
    );
  }, [T, x, p, gt, U, Qh, Mn]),
    V.useEffect(() => {
      p.delete && Mn();
    }, [Mn, p.delete]);
  function sS() {
    var Y, ie, pe;
    return A != null && A.loading
      ? V.createElement(
          "div",
          {
            className: Dt(
              P == null ? void 0 : P.loader,
              (Y = p == null ? void 0 : p.classNames) == null
                ? void 0
                : Y.loader,
              "sonner-loader"
            ),
            "data-visible": gt === "loading",
          },
          A.loading
        )
      : k
      ? V.createElement(
          "div",
          {
            className: Dt(
              P == null ? void 0 : P.loader,
              (ie = p == null ? void 0 : p.classNames) == null
                ? void 0
                : ie.loader,
              "sonner-loader"
            ),
            "data-visible": gt === "loading",
          },
          k
        )
      : V.createElement(NT, {
          className: Dt(
            P == null ? void 0 : P.loader,
            (pe = p == null ? void 0 : p.classNames) == null
              ? void 0
              : pe.loader
          ),
          visible: gt === "loading",
        });
  }
  return V.createElement(
    "li",
    {
      tabIndex: 0,
      ref: xr,
      className: Dt(
        z,
        Zb,
        P == null ? void 0 : P.toast,
        (t = p == null ? void 0 : p.classNames) == null ? void 0 : t.toast,
        P == null ? void 0 : P.default,
        P == null ? void 0 : P[gt],
        (n = p == null ? void 0 : p.classNames) == null ? void 0 : n[gt]
      ),
      "data-sonner-toast": "",
      "data-rich-colors": (r = p.richColors) != null ? r : N,
      "data-styled": !(p.jsx || p.unstyled || b),
      "data-mounted": Z,
      "data-promise": !!p.promise,
      "data-swiped": oc,
      "data-removed": Nt,
      "data-visible": qb,
      "data-y-position": tS,
      "data-x-position": nS,
      "data-index": v,
      "data-front": Xb,
      "data-swiping": Yt,
      "data-dismissible": ns,
      "data-type": gt,
      "data-invert": rS,
      "data-swipe-out": Qt,
      "data-swipe-direction": X,
      "data-expanded": !!(T || (C && Z)),
      style: {
        "--index": v,
        "--toasts-before": v,
        "--z-index": S.length - v,
        "--offset": `${Nt ? ic : rs.current}px`,
        "--initial-height": C ? "auto" : `${ts}px`,
        ...I,
        ...p.style,
      },
      onDragEnd: () => {
        An(!1), $(null), (ss.current = null);
      },
      onPointerDown: (Y) => {
        lc ||
          !ns ||
          ((Hh.current = new Date()),
          co(rs.current),
          Y.target.setPointerCapture(Y.pointerId),
          Y.target.tagName !== "BUTTON" &&
            (An(!0), (ss.current = { x: Y.clientX, y: Y.clientY })));
      },
      onPointerUp: () => {
        var Y, ie, pe, jt;
        if (Qt || !ns) return;
        ss.current = null;
        let Rt = Number(
            ((Y = xr.current) == null
              ? void 0
              : Y.style
                  .getPropertyValue("--swipe-amount-x")
                  .replace("px", "")) || 0
          ),
          Dn = Number(
            ((ie = xr.current) == null
              ? void 0
              : ie.style
                  .getPropertyValue("--swipe-amount-y")
                  .replace("px", "")) || 0
          ),
          wr =
            new Date().getTime() -
            ((pe = Hh.current) == null ? void 0 : pe.getTime()),
          At = L === "x" ? Rt : Dn,
          In = Math.abs(At) / wr;
        if (Math.abs(At) >= GT || In > 0.11) {
          co(rs.current),
            (jt = p.onDismiss) == null || jt.call(p, p),
            ne(
              L === "x" ? (Rt > 0 ? "right" : "left") : Dn > 0 ? "down" : "up"
            ),
            Mn(),
            es(!0),
            zi(!1);
          return;
        }
        An(!1), $(null);
      },
      onPointerMove: (Y) => {
        var ie, pe, jt, Rt;
        if (
          !ss.current ||
          !ns ||
          ((ie = window.getSelection()) == null
            ? void 0
            : ie.toString().length) > 0
        )
          return;
        let Dn = Y.clientY - ss.current.y,
          wr = Y.clientX - ss.current.x,
          At = (pe = e.swipeDirections) != null ? pe : QT(K);
        !L &&
          (Math.abs(wr) > 1 || Math.abs(Dn) > 1) &&
          $(Math.abs(wr) > Math.abs(Dn) ? "x" : "y");
        let In = { x: 0, y: 0 };
        L === "y"
          ? (At.includes("top") || At.includes("bottom")) &&
            ((At.includes("top") && Dn < 0) ||
              (At.includes("bottom") && Dn > 0)) &&
            (In.y = Dn)
          : L === "x" &&
            (At.includes("left") || At.includes("right")) &&
            ((At.includes("left") && wr < 0) ||
              (At.includes("right") && wr > 0)) &&
            (In.x = wr),
          (Math.abs(In.x) > 0 || Math.abs(In.y) > 0) && zi(!0),
          (jt = xr.current) == null ||
            jt.style.setProperty("--swipe-amount-x", `${In.x}px`),
          (Rt = xr.current) == null ||
            Rt.style.setProperty("--swipe-amount-y", `${In.y}px`);
      },
    },
    eS && !p.jsx
      ? V.createElement(
          "button",
          {
            "aria-label": O,
            "data-disabled": lc,
            "data-close-button": !0,
            onClick:
              lc || !ns
                ? () => {}
                : () => {
                    var Y;
                    Mn(), (Y = p.onDismiss) == null || Y.call(p, p);
                  },
            className: Dt(
              P == null ? void 0 : P.closeButton,
              (s = p == null ? void 0 : p.classNames) == null
                ? void 0
                : s.closeButton
            ),
          },
          (o = A == null ? void 0 : A.close) != null ? o : DT
        )
      : null,
    p.jsx || y.isValidElement(p.title)
      ? p.jsx
        ? p.jsx
        : typeof p.title == "function"
        ? p.title()
        : p.title
      : V.createElement(
          V.Fragment,
          null,
          gt || p.icon || p.promise
            ? V.createElement(
                "div",
                {
                  "data-icon": "",
                  className: Dt(
                    P == null ? void 0 : P.icon,
                    (i = p == null ? void 0 : p.classNames) == null
                      ? void 0
                      : i.icon
                  ),
                },
                p.promise || (p.type === "loading" && !p.icon)
                  ? p.icon || sS()
                  : null,
                p.type !== "loading"
                  ? p.icon || (A == null ? void 0 : A[gt]) || ET(gt)
                  : null
              )
            : null,
          V.createElement(
            "div",
            {
              "data-content": "",
              className: Dt(
                P == null ? void 0 : P.content,
                (a = p == null ? void 0 : p.classNames) == null
                  ? void 0
                  : a.content
              ),
            },
            V.createElement(
              "div",
              {
                "data-title": "",
                className: Dt(
                  P == null ? void 0 : P.title,
                  (l = p == null ? void 0 : p.classNames) == null
                    ? void 0
                    : l.title
                ),
              },
              typeof p.title == "function" ? p.title() : p.title
            ),
            p.description
              ? V.createElement(
                  "div",
                  {
                    "data-description": "",
                    className: Dt(
                      H,
                      Jb,
                      P == null ? void 0 : P.description,
                      (c = p == null ? void 0 : p.classNames) == null
                        ? void 0
                        : c.description
                    ),
                  },
                  typeof p.description == "function"
                    ? p.description()
                    : p.description
                )
              : null
          ),
          y.isValidElement(p.cancel)
            ? p.cancel
            : p.cancel && ca(p.cancel)
            ? V.createElement(
                "button",
                {
                  "data-button": !0,
                  "data-cancel": !0,
                  style: p.cancelButtonStyle || D,
                  onClick: (Y) => {
                    var ie, pe;
                    ca(p.cancel) &&
                      ns &&
                      ((pe = (ie = p.cancel).onClick) == null || pe.call(ie, Y),
                      Mn());
                  },
                  className: Dt(
                    P == null ? void 0 : P.cancelButton,
                    (d = p == null ? void 0 : p.classNames) == null
                      ? void 0
                      : d.cancelButton
                  ),
                },
                p.cancel.label
              )
            : null,
          y.isValidElement(p.action)
            ? p.action
            : p.action && ca(p.action)
            ? V.createElement(
                "button",
                {
                  "data-button": !0,
                  "data-action": !0,
                  style: p.actionButtonStyle || B,
                  onClick: (Y) => {
                    var ie, pe;
                    ca(p.action) &&
                      ((pe = (ie = p.action).onClick) == null || pe.call(ie, Y),
                      !Y.defaultPrevented && Mn());
                  },
                  className: Dt(
                    P == null ? void 0 : P.actionButton,
                    (f = p == null ? void 0 : p.classNames) == null
                      ? void 0
                      : f.actionButton
                  ),
                },
                p.action.label
              )
            : null
        )
  );
};
function bm() {
  if (typeof window > "u" || typeof document > "u") return "ltr";
  let e = document.documentElement.getAttribute("dir");
  return e === "auto" || !e
    ? window.getComputedStyle(document.documentElement).direction
    : e;
}
function qT(e, t) {
  let n = {};
  return (
    [e, t].forEach((r, s) => {
      let o = s === 1,
        i = o ? "--mobile-offset" : "--offset",
        a = o ? WT : UT;
      function l(c) {
        ["top", "right", "bottom", "left"].forEach((d) => {
          n[`${i}-${d}`] = typeof c == "number" ? `${c}px` : c;
        });
      }
      typeof r == "number" || typeof r == "string"
        ? l(r)
        : typeof r == "object"
        ? ["top", "right", "bottom", "left"].forEach((c) => {
            r[c] === void 0
              ? (n[`${i}-${c}`] = a)
              : (n[`${i}-${c}`] = typeof r[c] == "number" ? `${r[c]}px` : r[c]);
          })
        : l(a);
    }),
    n
  );
}
var ZT = y.forwardRef(function (e, t) {
  let {
      invert: n,
      position: r = "bottom-right",
      hotkey: s = ["altKey", "KeyT"],
      expand: o,
      closeButton: i,
      className: a,
      offset: l,
      mobileOffset: c,
      theme: d = "light",
      richColors: f,
      duration: h,
      style: p,
      visibleToasts: b = $T,
      toastOptions: x,
      dir: w = bm(),
      gap: m = KT,
      loadingIcon: g,
      icons: v,
      containerAriaLabel: S = "Notifications",
      pauseWhenPageIsHidden: T,
    } = e,
    [E, N] = V.useState([]),
    j = V.useMemo(
      () =>
        Array.from(
          new Set(
            [r].concat(E.filter((U) => U.position).map((U) => U.position))
          )
        ),
      [E, r]
    ),
    [I, D] = V.useState([]),
    [B, z] = V.useState(!1),
    [H, F] = V.useState(!1),
    [K, R] = V.useState(
      d !== "system"
        ? d
        : typeof window < "u" &&
          window.matchMedia &&
          window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
    ),
    k = V.useRef(null),
    C = s.join("+").replace(/Key/g, "").replace(/Digit/g, ""),
    P = V.useRef(null),
    A = V.useRef(!1),
    O = V.useCallback((U) => {
      N((L) => {
        var $;
        return (
          (($ = L.find((X) => X.id === U.id)) != null && $.delete) ||
            et.dismiss(U.id),
          L.filter(({ id: X }) => X !== U.id)
        );
      });
    }, []);
  return (
    V.useEffect(
      () =>
        et.subscribe((U) => {
          if (U.dismiss) {
            N((L) => L.map(($) => ($.id === U.id ? { ...$, delete: !0 } : $)));
            return;
          }
          setTimeout(() => {
            Dv.flushSync(() => {
              N((L) => {
                let $ = L.findIndex((X) => X.id === U.id);
                return $ !== -1
                  ? [...L.slice(0, $), { ...L[$], ...U }, ...L.slice($ + 1)]
                  : [U, ...L];
              });
            });
          });
        }),
      []
    ),
    V.useEffect(() => {
      if (d !== "system") {
        R(d);
        return;
      }
      if (
        (d === "system" &&
          (window.matchMedia &&
          window.matchMedia("(prefers-color-scheme: dark)").matches
            ? R("dark")
            : R("light")),
        typeof window > "u")
      )
        return;
      let U = window.matchMedia("(prefers-color-scheme: dark)");
      try {
        U.addEventListener("change", ({ matches: L }) => {
          R(L ? "dark" : "light");
        });
      } catch {
        U.addListener(({ matches: $ }) => {
          try {
            R($ ? "dark" : "light");
          } catch (X) {
            console.error(X);
          }
        });
      }
    }, [d]),
    V.useEffect(() => {
      E.length <= 1 && z(!1);
    }, [E]),
    V.useEffect(() => {
      let U = (L) => {
        var $, X;
        s.every((ne) => L[ne] || L.code === ne) &&
          (z(!0), ($ = k.current) == null || $.focus()),
          L.code === "Escape" &&
            (document.activeElement === k.current ||
              ((X = k.current) != null &&
                X.contains(document.activeElement))) &&
            z(!1);
      };
      return (
        document.addEventListener("keydown", U),
        () => document.removeEventListener("keydown", U)
      );
    }, [s]),
    V.useEffect(() => {
      if (k.current)
        return () => {
          P.current &&
            (P.current.focus({ preventScroll: !0 }),
            (P.current = null),
            (A.current = !1));
        };
    }, [k.current]),
    V.createElement(
      "section",
      {
        ref: t,
        "aria-label": `${S} ${C}`,
        tabIndex: -1,
        "aria-live": "polite",
        "aria-relevant": "additions text",
        "aria-atomic": "false",
        suppressHydrationWarning: !0,
      },
      j.map((U, L) => {
        var $;
        let [X, ne] = U.split("-");
        return E.length
          ? V.createElement(
              "ol",
              {
                key: U,
                dir: w === "auto" ? bm() : w,
                tabIndex: -1,
                ref: k,
                className: a,
                "data-sonner-toaster": !0,
                "data-theme": K,
                "data-y-position": X,
                "data-lifted": B && E.length > 1 && !o,
                "data-x-position": ne,
                style: {
                  "--front-toast-height": `${
                    (($ = I[0]) == null ? void 0 : $.height) || 0
                  }px`,
                  "--width": `${HT}px`,
                  "--gap": `${m}px`,
                  ...p,
                  ...qT(l, c),
                },
                onBlur: (Z) => {
                  A.current &&
                    !Z.currentTarget.contains(Z.relatedTarget) &&
                    ((A.current = !1),
                    P.current &&
                      (P.current.focus({ preventScroll: !0 }),
                      (P.current = null)));
                },
                onFocus: (Z) => {
                  (Z.target instanceof HTMLElement &&
                    Z.target.dataset.dismissible === "false") ||
                    A.current ||
                    ((A.current = !0), (P.current = Z.relatedTarget));
                },
                onMouseEnter: () => z(!0),
                onMouseMove: () => z(!0),
                onMouseLeave: () => {
                  H || z(!1);
                },
                onDragEnd: () => z(!1),
                onPointerDown: (Z) => {
                  (Z.target instanceof HTMLElement &&
                    Z.target.dataset.dismissible === "false") ||
                    F(!0);
                },
                onPointerUp: () => F(!1),
              },
              E.filter((Z) => (!Z.position && L === 0) || Z.position === U).map(
                (Z, Je) => {
                  var Nt, mt;
                  return V.createElement(XT, {
                    key: Z.id,
                    icons: v,
                    index: Je,
                    toast: Z,
                    defaultRichColors: f,
                    duration:
                      (Nt = x == null ? void 0 : x.duration) != null ? Nt : h,
                    className: x == null ? void 0 : x.className,
                    descriptionClassName:
                      x == null ? void 0 : x.descriptionClassName,
                    invert: n,
                    visibleToasts: b,
                    closeButton:
                      (mt = x == null ? void 0 : x.closeButton) != null
                        ? mt
                        : i,
                    interacting: H,
                    position: U,
                    style: x == null ? void 0 : x.style,
                    unstyled: x == null ? void 0 : x.unstyled,
                    classNames: x == null ? void 0 : x.classNames,
                    cancelButtonStyle: x == null ? void 0 : x.cancelButtonStyle,
                    actionButtonStyle: x == null ? void 0 : x.actionButtonStyle,
                    removeToast: O,
                    toasts: E.filter((Yt) => Yt.position == Z.position),
                    heights: I.filter((Yt) => Yt.position == Z.position),
                    setHeights: D,
                    expandByDefault: o,
                    gap: m,
                    loadingIcon: g,
                    expanded: B,
                    pauseWhenPageIsHidden: T,
                    swipeDirections: e.swipeDirections,
                  });
                }
              )
            )
          : null;
      })
    )
  );
});
const JT = ({ ...e }) => {
  const { theme: t = "system" } = TT();
  return u.jsx(ZT, {
    theme: t,
    className: "toaster group",
    toastOptions: {
      classNames: {
        toast:
          "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
        description: "group-[.toast]:text-muted-foreground",
        actionButton:
          "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
        cancelButton:
          "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
      },
    },
    ...e,
  });
};
var eE = Yd[" useId ".trim().toString()] || (() => {}),
  tE = 0;
function Cx(e) {
  const [t, n] = y.useState(eE());
  return (
    Tn(() => {
      e || n((r) => r ?? String(tE++));
    }, [e]),
    e || (t ? `radix-${t}` : "")
  );
}
const nE = ["top", "right", "bottom", "left"],
  dr = Math.min,
  lt = Math.max,
  cl = Math.round,
  ua = Math.floor,
  an = (e) => ({ x: e, y: e }),
  rE = { left: "right", right: "left", bottom: "top", top: "bottom" },
  sE = { start: "end", end: "start" };
function cd(e, t, n) {
  return lt(e, dr(t, n));
}
function En(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Pn(e) {
  return e.split("-")[0];
}
function no(e) {
  return e.split("-")[1];
}
function Kf(e) {
  return e === "x" ? "y" : "x";
}
function Gf(e) {
  return e === "y" ? "height" : "width";
}
const oE = new Set(["top", "bottom"]);
function rn(e) {
  return oE.has(Pn(e)) ? "y" : "x";
}
function Yf(e) {
  return Kf(rn(e));
}
function iE(e, t, n) {
  n === void 0 && (n = !1);
  const r = no(e),
    s = Yf(e),
    o = Gf(s);
  let i =
    s === "x"
      ? r === (n ? "end" : "start")
        ? "right"
        : "left"
      : r === "start"
      ? "bottom"
      : "top";
  return t.reference[o] > t.floating[o] && (i = ul(i)), [i, ul(i)];
}
function aE(e) {
  const t = ul(e);
  return [ud(e), t, ud(t)];
}
function ud(e) {
  return e.replace(/start|end/g, (t) => sE[t]);
}
const Sm = ["left", "right"],
  km = ["right", "left"],
  lE = ["top", "bottom"],
  cE = ["bottom", "top"];
function uE(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? (t ? km : Sm) : t ? Sm : km;
    case "left":
    case "right":
      return t ? lE : cE;
    default:
      return [];
  }
}
function dE(e, t, n, r) {
  const s = no(e);
  let o = uE(Pn(e), n === "start", r);
  return (
    s && ((o = o.map((i) => i + "-" + s)), t && (o = o.concat(o.map(ud)))), o
  );
}
function ul(e) {
  return e.replace(/left|right|bottom|top/g, (t) => rE[t]);
}
function fE(e) {
  return { top: 0, right: 0, bottom: 0, left: 0, ...e };
}
function Tx(e) {
  return typeof e != "number"
    ? fE(e)
    : { top: e, right: e, bottom: e, left: e };
}
function dl(e) {
  const { x: t, y: n, width: r, height: s } = e;
  return {
    width: r,
    height: s,
    top: n,
    left: t,
    right: t + r,
    bottom: n + s,
    x: t,
    y: n,
  };
}
function Cm(e, t, n) {
  let { reference: r, floating: s } = e;
  const o = rn(t),
    i = Yf(t),
    a = Gf(i),
    l = Pn(t),
    c = o === "y",
    d = r.x + r.width / 2 - s.width / 2,
    f = r.y + r.height / 2 - s.height / 2,
    h = r[a] / 2 - s[a] / 2;
  let p;
  switch (l) {
    case "top":
      p = { x: d, y: r.y - s.height };
      break;
    case "bottom":
      p = { x: d, y: r.y + r.height };
      break;
    case "right":
      p = { x: r.x + r.width, y: f };
      break;
    case "left":
      p = { x: r.x - s.width, y: f };
      break;
    default:
      p = { x: r.x, y: r.y };
  }
  switch (no(t)) {
    case "start":
      p[i] -= h * (n && c ? -1 : 1);
      break;
    case "end":
      p[i] += h * (n && c ? -1 : 1);
      break;
  }
  return p;
}
const hE = async (e, t, n) => {
  const {
      placement: r = "bottom",
      strategy: s = "absolute",
      middleware: o = [],
      platform: i,
    } = n,
    a = o.filter(Boolean),
    l = await (i.isRTL == null ? void 0 : i.isRTL(t));
  let c = await i.getElementRects({ reference: e, floating: t, strategy: s }),
    { x: d, y: f } = Cm(c, r, l),
    h = r,
    p = {},
    b = 0;
  for (let x = 0; x < a.length; x++) {
    const { name: w, fn: m } = a[x],
      {
        x: g,
        y: v,
        data: S,
        reset: T,
      } = await m({
        x: d,
        y: f,
        initialPlacement: r,
        placement: h,
        strategy: s,
        middlewareData: p,
        rects: c,
        platform: i,
        elements: { reference: e, floating: t },
      });
    (d = g ?? d),
      (f = v ?? f),
      (p = { ...p, [w]: { ...p[w], ...S } }),
      T &&
        b <= 50 &&
        (b++,
        typeof T == "object" &&
          (T.placement && (h = T.placement),
          T.rects &&
            (c =
              T.rects === !0
                ? await i.getElementRects({
                    reference: e,
                    floating: t,
                    strategy: s,
                  })
                : T.rects),
          ({ x: d, y: f } = Cm(c, h, l))),
        (x = -1));
  }
  return { x: d, y: f, placement: h, strategy: s, middlewareData: p };
};
async function di(e, t) {
  var n;
  t === void 0 && (t = {});
  const { x: r, y: s, platform: o, rects: i, elements: a, strategy: l } = e,
    {
      boundary: c = "clippingAncestors",
      rootBoundary: d = "viewport",
      elementContext: f = "floating",
      altBoundary: h = !1,
      padding: p = 0,
    } = En(t, e),
    b = Tx(p),
    w = a[h ? (f === "floating" ? "reference" : "floating") : f],
    m = dl(
      await o.getClippingRect({
        element:
          (n = await (o.isElement == null ? void 0 : o.isElement(w))) == null ||
          n
            ? w
            : w.contextElement ||
              (await (o.getDocumentElement == null
                ? void 0
                : o.getDocumentElement(a.floating))),
        boundary: c,
        rootBoundary: d,
        strategy: l,
      })
    ),
    g =
      f === "floating"
        ? { x: r, y: s, width: i.floating.width, height: i.floating.height }
        : i.reference,
    v = await (o.getOffsetParent == null
      ? void 0
      : o.getOffsetParent(a.floating)),
    S = (await (o.isElement == null ? void 0 : o.isElement(v)))
      ? (await (o.getScale == null ? void 0 : o.getScale(v))) || { x: 1, y: 1 }
      : { x: 1, y: 1 },
    T = dl(
      o.convertOffsetParentRelativeRectToViewportRelativeRect
        ? await o.convertOffsetParentRelativeRectToViewportRelativeRect({
            elements: a,
            rect: g,
            offsetParent: v,
            strategy: l,
          })
        : g
    );
  return {
    top: (m.top - T.top + b.top) / S.y,
    bottom: (T.bottom - m.bottom + b.bottom) / S.y,
    left: (m.left - T.left + b.left) / S.x,
    right: (T.right - m.right + b.right) / S.x,
  };
}
const pE = (e) => ({
    name: "arrow",
    options: e,
    async fn(t) {
      const {
          x: n,
          y: r,
          placement: s,
          rects: o,
          platform: i,
          elements: a,
          middlewareData: l,
        } = t,
        { element: c, padding: d = 0 } = En(e, t) || {};
      if (c == null) return {};
      const f = Tx(d),
        h = { x: n, y: r },
        p = Yf(s),
        b = Gf(p),
        x = await i.getDimensions(c),
        w = p === "y",
        m = w ? "top" : "left",
        g = w ? "bottom" : "right",
        v = w ? "clientHeight" : "clientWidth",
        S = o.reference[b] + o.reference[p] - h[p] - o.floating[b],
        T = h[p] - o.reference[p],
        E = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(c));
      let N = E ? E[v] : 0;
      (!N || !(await (i.isElement == null ? void 0 : i.isElement(E)))) &&
        (N = a.floating[v] || o.floating[b]);
      const j = S / 2 - T / 2,
        I = N / 2 - x[b] / 2 - 1,
        D = dr(f[m], I),
        B = dr(f[g], I),
        z = D,
        H = N - x[b] - B,
        F = N / 2 - x[b] / 2 + j,
        K = cd(z, F, H),
        R =
          !l.arrow &&
          no(s) != null &&
          F !== K &&
          o.reference[b] / 2 - (F < z ? D : B) - x[b] / 2 < 0,
        k = R ? (F < z ? F - z : F - H) : 0;
      return {
        [p]: h[p] + k,
        data: {
          [p]: K,
          centerOffset: F - K - k,
          ...(R && { alignmentOffset: k }),
        },
        reset: R,
      };
    },
  }),
  mE = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "flip",
        options: e,
        async fn(t) {
          var n, r;
          const {
              placement: s,
              middlewareData: o,
              rects: i,
              initialPlacement: a,
              platform: l,
              elements: c,
            } = t,
            {
              mainAxis: d = !0,
              crossAxis: f = !0,
              fallbackPlacements: h,
              fallbackStrategy: p = "bestFit",
              fallbackAxisSideDirection: b = "none",
              flipAlignment: x = !0,
              ...w
            } = En(e, t);
          if ((n = o.arrow) != null && n.alignmentOffset) return {};
          const m = Pn(s),
            g = rn(a),
            v = Pn(a) === a,
            S = await (l.isRTL == null ? void 0 : l.isRTL(c.floating)),
            T = h || (v || !x ? [ul(a)] : aE(a)),
            E = b !== "none";
          !h && E && T.push(...dE(a, x, b, S));
          const N = [a, ...T],
            j = await di(t, w),
            I = [];
          let D = ((r = o.flip) == null ? void 0 : r.overflows) || [];
          if ((d && I.push(j[m]), f)) {
            const F = iE(s, i, S);
            I.push(j[F[0]], j[F[1]]);
          }
          if (
            ((D = [...D, { placement: s, overflows: I }]),
            !I.every((F) => F <= 0))
          ) {
            var B, z;
            const F = (((B = o.flip) == null ? void 0 : B.index) || 0) + 1,
              K = N[F];
            if (
              K &&
              (!(f === "alignment" ? g !== rn(K) : !1) ||
                D.every((C) => C.overflows[0] > 0 && rn(C.placement) === g))
            )
              return {
                data: { index: F, overflows: D },
                reset: { placement: K },
              };
            let R =
              (z = D.filter((k) => k.overflows[0] <= 0).sort(
                (k, C) => k.overflows[1] - C.overflows[1]
              )[0]) == null
                ? void 0
                : z.placement;
            if (!R)
              switch (p) {
                case "bestFit": {
                  var H;
                  const k =
                    (H = D.filter((C) => {
                      if (E) {
                        const P = rn(C.placement);
                        return P === g || P === "y";
                      }
                      return !0;
                    })
                      .map((C) => [
                        C.placement,
                        C.overflows
                          .filter((P) => P > 0)
                          .reduce((P, A) => P + A, 0),
                      ])
                      .sort((C, P) => C[1] - P[1])[0]) == null
                      ? void 0
                      : H[0];
                  k && (R = k);
                  break;
                }
                case "initialPlacement":
                  R = a;
                  break;
              }
            if (s !== R) return { reset: { placement: R } };
          }
          return {};
        },
      }
    );
  };
function Tm(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width,
  };
}
function Em(e) {
  return nE.some((t) => e[t] >= 0);
}
const gE = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "hide",
        options: e,
        async fn(t) {
          const { rects: n } = t,
            { strategy: r = "referenceHidden", ...s } = En(e, t);
          switch (r) {
            case "referenceHidden": {
              const o = await di(t, { ...s, elementContext: "reference" }),
                i = Tm(o, n.reference);
              return {
                data: { referenceHiddenOffsets: i, referenceHidden: Em(i) },
              };
            }
            case "escaped": {
              const o = await di(t, { ...s, altBoundary: !0 }),
                i = Tm(o, n.floating);
              return { data: { escapedOffsets: i, escaped: Em(i) } };
            }
            default:
              return {};
          }
        },
      }
    );
  },
  Ex = new Set(["left", "top"]);
async function yE(e, t) {
  const { placement: n, platform: r, elements: s } = e,
    o = await (r.isRTL == null ? void 0 : r.isRTL(s.floating)),
    i = Pn(n),
    a = no(n),
    l = rn(n) === "y",
    c = Ex.has(i) ? -1 : 1,
    d = o && l ? -1 : 1,
    f = En(t, e);
  let {
    mainAxis: h,
    crossAxis: p,
    alignmentAxis: b,
  } = typeof f == "number"
    ? { mainAxis: f, crossAxis: 0, alignmentAxis: null }
    : {
        mainAxis: f.mainAxis || 0,
        crossAxis: f.crossAxis || 0,
        alignmentAxis: f.alignmentAxis,
      };
  return (
    a && typeof b == "number" && (p = a === "end" ? b * -1 : b),
    l ? { x: p * d, y: h * c } : { x: h * c, y: p * d }
  );
}
const vE = function (e) {
    return (
      e === void 0 && (e = 0),
      {
        name: "offset",
        options: e,
        async fn(t) {
          var n, r;
          const { x: s, y: o, placement: i, middlewareData: a } = t,
            l = await yE(t, e);
          return i === ((n = a.offset) == null ? void 0 : n.placement) &&
            (r = a.arrow) != null &&
            r.alignmentOffset
            ? {}
            : { x: s + l.x, y: o + l.y, data: { ...l, placement: i } };
        },
      }
    );
  },
  xE = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "shift",
        options: e,
        async fn(t) {
          const { x: n, y: r, placement: s } = t,
            {
              mainAxis: o = !0,
              crossAxis: i = !1,
              limiter: a = {
                fn: (w) => {
                  let { x: m, y: g } = w;
                  return { x: m, y: g };
                },
              },
              ...l
            } = En(e, t),
            c = { x: n, y: r },
            d = await di(t, l),
            f = rn(Pn(s)),
            h = Kf(f);
          let p = c[h],
            b = c[f];
          if (o) {
            const w = h === "y" ? "top" : "left",
              m = h === "y" ? "bottom" : "right",
              g = p + d[w],
              v = p - d[m];
            p = cd(g, p, v);
          }
          if (i) {
            const w = f === "y" ? "top" : "left",
              m = f === "y" ? "bottom" : "right",
              g = b + d[w],
              v = b - d[m];
            b = cd(g, b, v);
          }
          const x = a.fn({ ...t, [h]: p, [f]: b });
          return {
            ...x,
            data: { x: x.x - n, y: x.y - r, enabled: { [h]: o, [f]: i } },
          };
        },
      }
    );
  },
  wE = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        options: e,
        fn(t) {
          const { x: n, y: r, placement: s, rects: o, middlewareData: i } = t,
            { offset: a = 0, mainAxis: l = !0, crossAxis: c = !0 } = En(e, t),
            d = { x: n, y: r },
            f = rn(s),
            h = Kf(f);
          let p = d[h],
            b = d[f];
          const x = En(a, t),
            w =
              typeof x == "number"
                ? { mainAxis: x, crossAxis: 0 }
                : { mainAxis: 0, crossAxis: 0, ...x };
          if (l) {
            const v = h === "y" ? "height" : "width",
              S = o.reference[h] - o.floating[v] + w.mainAxis,
              T = o.reference[h] + o.reference[v] - w.mainAxis;
            p < S ? (p = S) : p > T && (p = T);
          }
          if (c) {
            var m, g;
            const v = h === "y" ? "width" : "height",
              S = Ex.has(Pn(s)),
              T =
                o.reference[f] -
                o.floating[v] +
                ((S && ((m = i.offset) == null ? void 0 : m[f])) || 0) +
                (S ? 0 : w.crossAxis),
              E =
                o.reference[f] +
                o.reference[v] +
                (S ? 0 : ((g = i.offset) == null ? void 0 : g[f]) || 0) -
                (S ? w.crossAxis : 0);
            b < T ? (b = T) : b > E && (b = E);
          }
          return { [h]: p, [f]: b };
        },
      }
    );
  },
  bE = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "size",
        options: e,
        async fn(t) {
          var n, r;
          const { placement: s, rects: o, platform: i, elements: a } = t,
            { apply: l = () => {}, ...c } = En(e, t),
            d = await di(t, c),
            f = Pn(s),
            h = no(s),
            p = rn(s) === "y",
            { width: b, height: x } = o.floating;
          let w, m;
          f === "top" || f === "bottom"
            ? ((w = f),
              (m =
                h ===
                ((await (i.isRTL == null ? void 0 : i.isRTL(a.floating)))
                  ? "start"
                  : "end")
                  ? "left"
                  : "right"))
            : ((m = f), (w = h === "end" ? "top" : "bottom"));
          const g = x - d.top - d.bottom,
            v = b - d.left - d.right,
            S = dr(x - d[w], g),
            T = dr(b - d[m], v),
            E = !t.middlewareData.shift;
          let N = S,
            j = T;
          if (
            ((n = t.middlewareData.shift) != null && n.enabled.x && (j = v),
            (r = t.middlewareData.shift) != null && r.enabled.y && (N = g),
            E && !h)
          ) {
            const D = lt(d.left, 0),
              B = lt(d.right, 0),
              z = lt(d.top, 0),
              H = lt(d.bottom, 0);
            p
              ? (j = b - 2 * (D !== 0 || B !== 0 ? D + B : lt(d.left, d.right)))
              : (N =
                  x - 2 * (z !== 0 || H !== 0 ? z + H : lt(d.top, d.bottom)));
          }
          await l({ ...t, availableWidth: j, availableHeight: N });
          const I = await i.getDimensions(a.floating);
          return b !== I.width || x !== I.height
            ? { reset: { rects: !0 } }
            : {};
        },
      }
    );
  };
function Hl() {
  return typeof window < "u";
}
function ro(e) {
  return Px(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function dt(e) {
  var t;
  return (
    (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) ||
    window
  );
}
function dn(e) {
  var t;
  return (t = (Px(e) ? e.ownerDocument : e.document) || window.document) == null
    ? void 0
    : t.documentElement;
}
function Px(e) {
  return Hl() ? e instanceof Node || e instanceof dt(e).Node : !1;
}
function Kt(e) {
  return Hl() ? e instanceof Element || e instanceof dt(e).Element : !1;
}
function un(e) {
  return Hl() ? e instanceof HTMLElement || e instanceof dt(e).HTMLElement : !1;
}
function Pm(e) {
  return !Hl() || typeof ShadowRoot > "u"
    ? !1
    : e instanceof ShadowRoot || e instanceof dt(e).ShadowRoot;
}
const SE = new Set(["inline", "contents"]);
function Mi(e) {
  const { overflow: t, overflowX: n, overflowY: r, display: s } = Gt(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && !SE.has(s);
}
const kE = new Set(["table", "td", "th"]);
function CE(e) {
  return kE.has(ro(e));
}
const TE = [":popover-open", ":modal"];
function Kl(e) {
  return TE.some((t) => {
    try {
      return e.matches(t);
    } catch {
      return !1;
    }
  });
}
const EE = ["transform", "translate", "scale", "rotate", "perspective"],
  PE = ["transform", "translate", "scale", "rotate", "perspective", "filter"],
  NE = ["paint", "layout", "strict", "content"];
function Qf(e) {
  const t = Xf(),
    n = Kt(e) ? Gt(e) : e;
  return (
    EE.some((r) => (n[r] ? n[r] !== "none" : !1)) ||
    (n.containerType ? n.containerType !== "normal" : !1) ||
    (!t && (n.backdropFilter ? n.backdropFilter !== "none" : !1)) ||
    (!t && (n.filter ? n.filter !== "none" : !1)) ||
    PE.some((r) => (n.willChange || "").includes(r)) ||
    NE.some((r) => (n.contain || "").includes(r))
  );
}
function jE(e) {
  let t = fr(e);
  for (; un(t) && !Ys(t); ) {
    if (Qf(t)) return t;
    if (Kl(t)) return null;
    t = fr(t);
  }
  return null;
}
function Xf() {
  return typeof CSS > "u" || !CSS.supports
    ? !1
    : CSS.supports("-webkit-backdrop-filter", "none");
}
const RE = new Set(["html", "body", "#document"]);
function Ys(e) {
  return RE.has(ro(e));
}
function Gt(e) {
  return dt(e).getComputedStyle(e);
}
function Gl(e) {
  return Kt(e)
    ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
    : { scrollLeft: e.scrollX, scrollTop: e.scrollY };
}
function fr(e) {
  if (ro(e) === "html") return e;
  const t = e.assignedSlot || e.parentNode || (Pm(e) && e.host) || dn(e);
  return Pm(t) ? t.host : t;
}
function Nx(e) {
  const t = fr(e);
  return Ys(t)
    ? e.ownerDocument
      ? e.ownerDocument.body
      : e.body
    : un(t) && Mi(t)
    ? t
    : Nx(t);
}
function fi(e, t, n) {
  var r;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const s = Nx(e),
    o = s === ((r = e.ownerDocument) == null ? void 0 : r.body),
    i = dt(s);
  if (o) {
    const a = dd(i);
    return t.concat(
      i,
      i.visualViewport || [],
      Mi(s) ? s : [],
      a && n ? fi(a) : []
    );
  }
  return t.concat(s, fi(s, [], n));
}
function dd(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function jx(e) {
  const t = Gt(e);
  let n = parseFloat(t.width) || 0,
    r = parseFloat(t.height) || 0;
  const s = un(e),
    o = s ? e.offsetWidth : n,
    i = s ? e.offsetHeight : r,
    a = cl(n) !== o || cl(r) !== i;
  return a && ((n = o), (r = i)), { width: n, height: r, $: a };
}
function qf(e) {
  return Kt(e) ? e : e.contextElement;
}
function As(e) {
  const t = qf(e);
  if (!un(t)) return an(1);
  const n = t.getBoundingClientRect(),
    { width: r, height: s, $: o } = jx(t);
  let i = (o ? cl(n.width) : n.width) / r,
    a = (o ? cl(n.height) : n.height) / s;
  return (
    (!i || !Number.isFinite(i)) && (i = 1),
    (!a || !Number.isFinite(a)) && (a = 1),
    { x: i, y: a }
  );
}
const AE = an(0);
function Rx(e) {
  const t = dt(e);
  return !Xf() || !t.visualViewport
    ? AE
    : { x: t.visualViewport.offsetLeft, y: t.visualViewport.offsetTop };
}
function ME(e, t, n) {
  return t === void 0 && (t = !1), !n || (t && n !== dt(e)) ? !1 : t;
}
function Yr(e, t, n, r) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const s = e.getBoundingClientRect(),
    o = qf(e);
  let i = an(1);
  t && (r ? Kt(r) && (i = As(r)) : (i = As(e)));
  const a = ME(o, n, r) ? Rx(o) : an(0);
  let l = (s.left + a.x) / i.x,
    c = (s.top + a.y) / i.y,
    d = s.width / i.x,
    f = s.height / i.y;
  if (o) {
    const h = dt(o),
      p = r && Kt(r) ? dt(r) : r;
    let b = h,
      x = dd(b);
    for (; x && r && p !== b; ) {
      const w = As(x),
        m = x.getBoundingClientRect(),
        g = Gt(x),
        v = m.left + (x.clientLeft + parseFloat(g.paddingLeft)) * w.x,
        S = m.top + (x.clientTop + parseFloat(g.paddingTop)) * w.y;
      (l *= w.x),
        (c *= w.y),
        (d *= w.x),
        (f *= w.y),
        (l += v),
        (c += S),
        (b = dt(x)),
        (x = dd(b));
    }
  }
  return dl({ width: d, height: f, x: l, y: c });
}
function Zf(e, t) {
  const n = Gl(e).scrollLeft;
  return t ? t.left + n : Yr(dn(e)).left + n;
}
function Ax(e, t, n) {
  n === void 0 && (n = !1);
  const r = e.getBoundingClientRect(),
    s = r.left + t.scrollLeft - (n ? 0 : Zf(e, r)),
    o = r.top + t.scrollTop;
  return { x: s, y: o };
}
function DE(e) {
  let { elements: t, rect: n, offsetParent: r, strategy: s } = e;
  const o = s === "fixed",
    i = dn(r),
    a = t ? Kl(t.floating) : !1;
  if (r === i || (a && o)) return n;
  let l = { scrollLeft: 0, scrollTop: 0 },
    c = an(1);
  const d = an(0),
    f = un(r);
  if (
    (f || (!f && !o)) &&
    ((ro(r) !== "body" || Mi(i)) && (l = Gl(r)), un(r))
  ) {
    const p = Yr(r);
    (c = As(r)), (d.x = p.x + r.clientLeft), (d.y = p.y + r.clientTop);
  }
  const h = i && !f && !o ? Ax(i, l, !0) : an(0);
  return {
    width: n.width * c.x,
    height: n.height * c.y,
    x: n.x * c.x - l.scrollLeft * c.x + d.x + h.x,
    y: n.y * c.y - l.scrollTop * c.y + d.y + h.y,
  };
}
function IE(e) {
  return Array.from(e.getClientRects());
}
function LE(e) {
  const t = dn(e),
    n = Gl(e),
    r = e.ownerDocument.body,
    s = lt(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth),
    o = lt(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight);
  let i = -n.scrollLeft + Zf(e);
  const a = -n.scrollTop;
  return (
    Gt(r).direction === "rtl" && (i += lt(t.clientWidth, r.clientWidth) - s),
    { width: s, height: o, x: i, y: a }
  );
}
function OE(e, t) {
  const n = dt(e),
    r = dn(e),
    s = n.visualViewport;
  let o = r.clientWidth,
    i = r.clientHeight,
    a = 0,
    l = 0;
  if (s) {
    (o = s.width), (i = s.height);
    const c = Xf();
    (!c || (c && t === "fixed")) && ((a = s.offsetLeft), (l = s.offsetTop));
  }
  return { width: o, height: i, x: a, y: l };
}
const _E = new Set(["absolute", "fixed"]);
function FE(e, t) {
  const n = Yr(e, !0, t === "fixed"),
    r = n.top + e.clientTop,
    s = n.left + e.clientLeft,
    o = un(e) ? As(e) : an(1),
    i = e.clientWidth * o.x,
    a = e.clientHeight * o.y,
    l = s * o.x,
    c = r * o.y;
  return { width: i, height: a, x: l, y: c };
}
function Nm(e, t, n) {
  let r;
  if (t === "viewport") r = OE(e, n);
  else if (t === "document") r = LE(dn(e));
  else if (Kt(t)) r = FE(t, n);
  else {
    const s = Rx(e);
    r = { x: t.x - s.x, y: t.y - s.y, width: t.width, height: t.height };
  }
  return dl(r);
}
function Mx(e, t) {
  const n = fr(e);
  return n === t || !Kt(n) || Ys(n)
    ? !1
    : Gt(n).position === "fixed" || Mx(n, t);
}
function VE(e, t) {
  const n = t.get(e);
  if (n) return n;
  let r = fi(e, [], !1).filter((a) => Kt(a) && ro(a) !== "body"),
    s = null;
  const o = Gt(e).position === "fixed";
  let i = o ? fr(e) : e;
  for (; Kt(i) && !Ys(i); ) {
    const a = Gt(i),
      l = Qf(i);
    !l && a.position === "fixed" && (s = null),
      (
        o
          ? !l && !s
          : (!l && a.position === "static" && !!s && _E.has(s.position)) ||
            (Mi(i) && !l && Mx(e, i))
      )
        ? (r = r.filter((d) => d !== i))
        : (s = a),
      (i = fr(i));
  }
  return t.set(e, r), r;
}
function zE(e) {
  let { element: t, boundary: n, rootBoundary: r, strategy: s } = e;
  const i = [
      ...(n === "clippingAncestors"
        ? Kl(t)
          ? []
          : VE(t, this._c)
        : [].concat(n)),
      r,
    ],
    a = i[0],
    l = i.reduce((c, d) => {
      const f = Nm(t, d, s);
      return (
        (c.top = lt(f.top, c.top)),
        (c.right = dr(f.right, c.right)),
        (c.bottom = dr(f.bottom, c.bottom)),
        (c.left = lt(f.left, c.left)),
        c
      );
    }, Nm(t, a, s));
  return {
    width: l.right - l.left,
    height: l.bottom - l.top,
    x: l.left,
    y: l.top,
  };
}
function BE(e) {
  const { width: t, height: n } = jx(e);
  return { width: t, height: n };
}
function $E(e, t, n) {
  const r = un(t),
    s = dn(t),
    o = n === "fixed",
    i = Yr(e, !0, o, t);
  let a = { scrollLeft: 0, scrollTop: 0 };
  const l = an(0);
  function c() {
    l.x = Zf(s);
  }
  if (r || (!r && !o))
    if (((ro(t) !== "body" || Mi(s)) && (a = Gl(t)), r)) {
      const p = Yr(t, !0, o, t);
      (l.x = p.x + t.clientLeft), (l.y = p.y + t.clientTop);
    } else s && c();
  o && !r && s && c();
  const d = s && !r && !o ? Ax(s, a) : an(0),
    f = i.left + a.scrollLeft - l.x - d.x,
    h = i.top + a.scrollTop - l.y - d.y;
  return { x: f, y: h, width: i.width, height: i.height };
}
function Bc(e) {
  return Gt(e).position === "static";
}
function jm(e, t) {
  if (!un(e) || Gt(e).position === "fixed") return null;
  if (t) return t(e);
  let n = e.offsetParent;
  return dn(e) === n && (n = n.ownerDocument.body), n;
}
function Dx(e, t) {
  const n = dt(e);
  if (Kl(e)) return n;
  if (!un(e)) {
    let s = fr(e);
    for (; s && !Ys(s); ) {
      if (Kt(s) && !Bc(s)) return s;
      s = fr(s);
    }
    return n;
  }
  let r = jm(e, t);
  for (; r && CE(r) && Bc(r); ) r = jm(r, t);
  return r && Ys(r) && Bc(r) && !Qf(r) ? n : r || jE(e) || n;
}
const UE = async function (e) {
  const t = this.getOffsetParent || Dx,
    n = this.getDimensions,
    r = await n(e.floating);
  return {
    reference: $E(e.reference, await t(e.floating), e.strategy),
    floating: { x: 0, y: 0, width: r.width, height: r.height },
  };
};
function WE(e) {
  return Gt(e).direction === "rtl";
}
const HE = {
  convertOffsetParentRelativeRectToViewportRelativeRect: DE,
  getDocumentElement: dn,
  getClippingRect: zE,
  getOffsetParent: Dx,
  getElementRects: UE,
  getClientRects: IE,
  getDimensions: BE,
  getScale: As,
  isElement: Kt,
  isRTL: WE,
};
function Ix(e, t) {
  return (
    e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height
  );
}
function KE(e, t) {
  let n = null,
    r;
  const s = dn(e);
  function o() {
    var a;
    clearTimeout(r), (a = n) == null || a.disconnect(), (n = null);
  }
  function i(a, l) {
    a === void 0 && (a = !1), l === void 0 && (l = 1), o();
    const c = e.getBoundingClientRect(),
      { left: d, top: f, width: h, height: p } = c;
    if ((a || t(), !h || !p)) return;
    const b = ua(f),
      x = ua(s.clientWidth - (d + h)),
      w = ua(s.clientHeight - (f + p)),
      m = ua(d),
      v = {
        rootMargin: -b + "px " + -x + "px " + -w + "px " + -m + "px",
        threshold: lt(0, dr(1, l)) || 1,
      };
    let S = !0;
    function T(E) {
      const N = E[0].intersectionRatio;
      if (N !== l) {
        if (!S) return i();
        N
          ? i(!1, N)
          : (r = setTimeout(() => {
              i(!1, 1e-7);
            }, 1e3));
      }
      N === 1 && !Ix(c, e.getBoundingClientRect()) && i(), (S = !1);
    }
    try {
      n = new IntersectionObserver(T, { ...v, root: s.ownerDocument });
    } catch {
      n = new IntersectionObserver(T, v);
    }
    n.observe(e);
  }
  return i(!0), o;
}
function GE(e, t, n, r) {
  r === void 0 && (r = {});
  const {
      ancestorScroll: s = !0,
      ancestorResize: o = !0,
      elementResize: i = typeof ResizeObserver == "function",
      layoutShift: a = typeof IntersectionObserver == "function",
      animationFrame: l = !1,
    } = r,
    c = qf(e),
    d = s || o ? [...(c ? fi(c) : []), ...fi(t)] : [];
  d.forEach((m) => {
    s && m.addEventListener("scroll", n, { passive: !0 }),
      o && m.addEventListener("resize", n);
  });
  const f = c && a ? KE(c, n) : null;
  let h = -1,
    p = null;
  i &&
    ((p = new ResizeObserver((m) => {
      let [g] = m;
      g &&
        g.target === c &&
        p &&
        (p.unobserve(t),
        cancelAnimationFrame(h),
        (h = requestAnimationFrame(() => {
          var v;
          (v = p) == null || v.observe(t);
        }))),
        n();
    })),
    c && !l && p.observe(c),
    p.observe(t));
  let b,
    x = l ? Yr(e) : null;
  l && w();
  function w() {
    const m = Yr(e);
    x && !Ix(x, m) && n(), (x = m), (b = requestAnimationFrame(w));
  }
  return (
    n(),
    () => {
      var m;
      d.forEach((g) => {
        s && g.removeEventListener("scroll", n),
          o && g.removeEventListener("resize", n);
      }),
        f == null || f(),
        (m = p) == null || m.disconnect(),
        (p = null),
        l && cancelAnimationFrame(b);
    }
  );
}
const YE = vE,
  QE = xE,
  XE = mE,
  qE = bE,
  ZE = gE,
  Rm = pE,
  JE = wE,
  eP = (e, t, n) => {
    const r = new Map(),
      s = { platform: HE, ...n },
      o = { ...s.platform, _c: r };
    return hE(e, t, { ...s, platform: o });
  };
var tP = typeof document < "u",
  nP = function () {},
  Ra = tP ? y.useLayoutEffect : nP;
function fl(e, t) {
  if (e === t) return !0;
  if (typeof e != typeof t) return !1;
  if (typeof e == "function" && e.toString() === t.toString()) return !0;
  let n, r, s;
  if (e && t && typeof e == "object") {
    if (Array.isArray(e)) {
      if (((n = e.length), n !== t.length)) return !1;
      for (r = n; r-- !== 0; ) if (!fl(e[r], t[r])) return !1;
      return !0;
    }
    if (((s = Object.keys(e)), (n = s.length), n !== Object.keys(t).length))
      return !1;
    for (r = n; r-- !== 0; ) if (!{}.hasOwnProperty.call(t, s[r])) return !1;
    for (r = n; r-- !== 0; ) {
      const o = s[r];
      if (!(o === "_owner" && e.$$typeof) && !fl(e[o], t[o])) return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function Lx(e) {
  return typeof window > "u"
    ? 1
    : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Am(e, t) {
  const n = Lx(e);
  return Math.round(t * n) / n;
}
function $c(e) {
  const t = y.useRef(e);
  return (
    Ra(() => {
      t.current = e;
    }),
    t
  );
}
function rP(e) {
  e === void 0 && (e = {});
  const {
      placement: t = "bottom",
      strategy: n = "absolute",
      middleware: r = [],
      platform: s,
      elements: { reference: o, floating: i } = {},
      transform: a = !0,
      whileElementsMounted: l,
      open: c,
    } = e,
    [d, f] = y.useState({
      x: 0,
      y: 0,
      strategy: n,
      placement: t,
      middlewareData: {},
      isPositioned: !1,
    }),
    [h, p] = y.useState(r);
  fl(h, r) || p(r);
  const [b, x] = y.useState(null),
    [w, m] = y.useState(null),
    g = y.useCallback((C) => {
      C !== E.current && ((E.current = C), x(C));
    }, []),
    v = y.useCallback((C) => {
      C !== N.current && ((N.current = C), m(C));
    }, []),
    S = o || b,
    T = i || w,
    E = y.useRef(null),
    N = y.useRef(null),
    j = y.useRef(d),
    I = l != null,
    D = $c(l),
    B = $c(s),
    z = $c(c),
    H = y.useCallback(() => {
      if (!E.current || !N.current) return;
      const C = { placement: t, strategy: n, middleware: h };
      B.current && (C.platform = B.current),
        eP(E.current, N.current, C).then((P) => {
          const A = { ...P, isPositioned: z.current !== !1 };
          F.current &&
            !fl(j.current, A) &&
            ((j.current = A),
            Ri.flushSync(() => {
              f(A);
            }));
        });
    }, [h, t, n, B, z]);
  Ra(() => {
    c === !1 &&
      j.current.isPositioned &&
      ((j.current.isPositioned = !1), f((C) => ({ ...C, isPositioned: !1 })));
  }, [c]);
  const F = y.useRef(!1);
  Ra(
    () => (
      (F.current = !0),
      () => {
        F.current = !1;
      }
    ),
    []
  ),
    Ra(() => {
      if ((S && (E.current = S), T && (N.current = T), S && T)) {
        if (D.current) return D.current(S, T, H);
        H();
      }
    }, [S, T, H, D, I]);
  const K = y.useMemo(
      () => ({ reference: E, floating: N, setReference: g, setFloating: v }),
      [g, v]
    ),
    R = y.useMemo(() => ({ reference: S, floating: T }), [S, T]),
    k = y.useMemo(() => {
      const C = { position: n, left: 0, top: 0 };
      if (!R.floating) return C;
      const P = Am(R.floating, d.x),
        A = Am(R.floating, d.y);
      return a
        ? {
            ...C,
            transform: "translate(" + P + "px, " + A + "px)",
            ...(Lx(R.floating) >= 1.5 && { willChange: "transform" }),
          }
        : { position: n, left: P, top: A };
    }, [n, a, R.floating, d.x, d.y]);
  return y.useMemo(
    () => ({ ...d, update: H, refs: K, elements: R, floatingStyles: k }),
    [d, H, K, R, k]
  );
}
const sP = (e) => {
    function t(n) {
      return {}.hasOwnProperty.call(n, "current");
    }
    return {
      name: "arrow",
      options: e,
      fn(n) {
        const { element: r, padding: s } = typeof e == "function" ? e(n) : e;
        return r && t(r)
          ? r.current != null
            ? Rm({ element: r.current, padding: s }).fn(n)
            : {}
          : r
          ? Rm({ element: r, padding: s }).fn(n)
          : {};
      },
    };
  },
  oP = (e, t) => ({ ...YE(e), options: [e, t] }),
  iP = (e, t) => ({ ...QE(e), options: [e, t] }),
  aP = (e, t) => ({ ...JE(e), options: [e, t] }),
  lP = (e, t) => ({ ...XE(e), options: [e, t] }),
  cP = (e, t) => ({ ...qE(e), options: [e, t] }),
  uP = (e, t) => ({ ...ZE(e), options: [e, t] }),
  dP = (e, t) => ({ ...sP(e), options: [e, t] });
var fP = "Arrow",
  Ox = y.forwardRef((e, t) => {
    const { children: n, width: r = 10, height: s = 5, ...o } = e;
    return u.jsx(he.svg, {
      ...o,
      ref: t,
      width: r,
      height: s,
      viewBox: "0 0 30 10",
      preserveAspectRatio: "none",
      children: e.asChild ? n : u.jsx("polygon", { points: "0,0 30,0 15,10" }),
    });
  });
Ox.displayName = fP;
var hP = Ox;
function _x(e) {
  const [t, n] = y.useState(void 0);
  return (
    Tn(() => {
      if (e) {
        n({ width: e.offsetWidth, height: e.offsetHeight });
        const r = new ResizeObserver((s) => {
          if (!Array.isArray(s) || !s.length) return;
          const o = s[0];
          let i, a;
          if ("borderBoxSize" in o) {
            const l = o.borderBoxSize,
              c = Array.isArray(l) ? l[0] : l;
            (i = c.inlineSize), (a = c.blockSize);
          } else (i = e.offsetWidth), (a = e.offsetHeight);
          n({ width: i, height: a });
        });
        return r.observe(e, { box: "border-box" }), () => r.unobserve(e);
      } else n(void 0);
    }, [e]),
    t
  );
}
var Fx = "Popper",
  [Vx, zx] = qr(Fx),
  [Q3, Bx] = Vx(Fx),
  $x = "PopperAnchor",
  Ux = y.forwardRef((e, t) => {
    const { __scopePopper: n, virtualRef: r, ...s } = e,
      o = Bx($x, n),
      i = y.useRef(null),
      a = Ie(t, i);
    return (
      y.useEffect(() => {
        o.onAnchorChange((r == null ? void 0 : r.current) || i.current);
      }),
      r ? null : u.jsx(he.div, { ...s, ref: a })
    );
  });
Ux.displayName = $x;
var Jf = "PopperContent",
  [pP, mP] = Vx(Jf),
  Wx = y.forwardRef((e, t) => {
    var Z, Je, Nt, mt, Yt, An;
    const {
        __scopePopper: n,
        side: r = "bottom",
        sideOffset: s = 0,
        align: o = "center",
        alignOffset: i = 0,
        arrowPadding: a = 0,
        avoidCollisions: l = !0,
        collisionBoundary: c = [],
        collisionPadding: d = 0,
        sticky: f = "partial",
        hideWhenDetached: h = !1,
        updatePositionStrategy: p = "optimized",
        onPlaced: b,
        ...x
      } = e,
      w = Bx(Jf, n),
      [m, g] = y.useState(null),
      v = Ie(t, (Qt) => g(Qt)),
      [S, T] = y.useState(null),
      E = _x(S),
      N = (E == null ? void 0 : E.width) ?? 0,
      j = (E == null ? void 0 : E.height) ?? 0,
      I = r + (o !== "center" ? "-" + o : ""),
      D =
        typeof d == "number"
          ? d
          : { top: 0, right: 0, bottom: 0, left: 0, ...d },
      B = Array.isArray(c) ? c : [c],
      z = B.length > 0,
      H = { padding: D, boundary: B.filter(yP), altBoundary: z },
      {
        refs: F,
        floatingStyles: K,
        placement: R,
        isPositioned: k,
        middlewareData: C,
      } = rP({
        strategy: "fixed",
        placement: I,
        whileElementsMounted: (...Qt) =>
          GE(...Qt, { animationFrame: p === "always" }),
        elements: { reference: w.anchor },
        middleware: [
          oP({ mainAxis: s + j, alignmentAxis: i }),
          l &&
            iP({
              mainAxis: !0,
              crossAxis: !1,
              limiter: f === "partial" ? aP() : void 0,
              ...H,
            }),
          l && lP({ ...H }),
          cP({
            ...H,
            apply: ({
              elements: Qt,
              rects: es,
              availableWidth: oc,
              availableHeight: zi,
            }) => {
              const { width: ic, height: co } = es.reference,
                ts = Qt.floating.style;
              ts.setProperty("--radix-popper-available-width", `${oc}px`),
                ts.setProperty("--radix-popper-available-height", `${zi}px`),
                ts.setProperty("--radix-popper-anchor-width", `${ic}px`),
                ts.setProperty("--radix-popper-anchor-height", `${co}px`);
            },
          }),
          S && dP({ element: S, padding: a }),
          vP({ arrowWidth: N, arrowHeight: j }),
          h && uP({ strategy: "referenceHidden", ...H }),
        ],
      }),
      [P, A] = Gx(R),
      O = Cn(b);
    Tn(() => {
      k && (O == null || O());
    }, [k, O]);
    const U = (Z = C.arrow) == null ? void 0 : Z.x,
      L = (Je = C.arrow) == null ? void 0 : Je.y,
      $ = ((Nt = C.arrow) == null ? void 0 : Nt.centerOffset) !== 0,
      [X, ne] = y.useState();
    return (
      Tn(() => {
        m && ne(window.getComputedStyle(m).zIndex);
      }, [m]),
      u.jsx("div", {
        ref: F.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...K,
          transform: k ? K.transform : "translate(0, -200%)",
          minWidth: "max-content",
          zIndex: X,
          "--radix-popper-transform-origin": [
            (mt = C.transformOrigin) == null ? void 0 : mt.x,
            (Yt = C.transformOrigin) == null ? void 0 : Yt.y,
          ].join(" "),
          ...(((An = C.hide) == null ? void 0 : An.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none",
          }),
        },
        dir: e.dir,
        children: u.jsx(pP, {
          scope: n,
          placedSide: P,
          onArrowChange: T,
          arrowX: U,
          arrowY: L,
          shouldHideArrow: $,
          children: u.jsx(he.div, {
            "data-side": P,
            "data-align": A,
            ...x,
            ref: v,
            style: { ...x.style, animation: k ? void 0 : "none" },
          }),
        }),
      })
    );
  });
Wx.displayName = Jf;
var Hx = "PopperArrow",
  gP = { top: "bottom", right: "left", bottom: "top", left: "right" },
  Kx = y.forwardRef(function (t, n) {
    const { __scopePopper: r, ...s } = t,
      o = mP(Hx, r),
      i = gP[o.placedSide];
    return u.jsx("span", {
      ref: o.onArrowChange,
      style: {
        position: "absolute",
        left: o.arrowX,
        top: o.arrowY,
        [i]: 0,
        transformOrigin: {
          top: "",
          right: "0 0",
          bottom: "center 0",
          left: "100% 0",
        }[o.placedSide],
        transform: {
          top: "translateY(100%)",
          right: "translateY(50%) rotate(90deg) translateX(-50%)",
          bottom: "rotate(180deg)",
          left: "translateY(50%) rotate(-90deg) translateX(50%)",
        }[o.placedSide],
        visibility: o.shouldHideArrow ? "hidden" : void 0,
      },
      children: u.jsx(hP, {
        ...s,
        ref: n,
        style: { ...s.style, display: "block" },
      }),
    });
  });
Kx.displayName = Hx;
function yP(e) {
  return e !== null;
}
var vP = (e) => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
    var w, m, g;
    const { placement: n, rects: r, middlewareData: s } = t,
      i = ((w = s.arrow) == null ? void 0 : w.centerOffset) !== 0,
      a = i ? 0 : e.arrowWidth,
      l = i ? 0 : e.arrowHeight,
      [c, d] = Gx(n),
      f = { start: "0%", center: "50%", end: "100%" }[d],
      h = (((m = s.arrow) == null ? void 0 : m.x) ?? 0) + a / 2,
      p = (((g = s.arrow) == null ? void 0 : g.y) ?? 0) + l / 2;
    let b = "",
      x = "";
    return (
      c === "bottom"
        ? ((b = i ? f : `${h}px`), (x = `${-l}px`))
        : c === "top"
        ? ((b = i ? f : `${h}px`), (x = `${r.floating.height + l}px`))
        : c === "right"
        ? ((b = `${-l}px`), (x = i ? f : `${p}px`))
        : c === "left" &&
          ((b = `${r.floating.width + l}px`), (x = i ? f : `${p}px`)),
      { data: { x: b, y: x } }
    );
  },
});
function Gx(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
var xP = Ux,
  wP = Wx,
  bP = Kx,
  [Yl, X3] = qr("Tooltip", [zx]),
  eh = zx(),
  Yx = "TooltipProvider",
  SP = 700,
  Mm = "tooltip.open",
  [kP, Qx] = Yl(Yx),
  Xx = (e) => {
    const {
        __scopeTooltip: t,
        delayDuration: n = SP,
        skipDelayDuration: r = 300,
        disableHoverableContent: s = !1,
        children: o,
      } = e,
      i = y.useRef(!0),
      a = y.useRef(!1),
      l = y.useRef(0);
    return (
      y.useEffect(() => {
        const c = l.current;
        return () => window.clearTimeout(c);
      }, []),
      u.jsx(kP, {
        scope: t,
        isOpenDelayedRef: i,
        delayDuration: n,
        onOpen: y.useCallback(() => {
          window.clearTimeout(l.current), (i.current = !1);
        }, []),
        onClose: y.useCallback(() => {
          window.clearTimeout(l.current),
            (l.current = window.setTimeout(() => (i.current = !0), r));
        }, [r]),
        isPointerInTransitRef: a,
        onPointerInTransitChange: y.useCallback((c) => {
          a.current = c;
        }, []),
        disableHoverableContent: s,
        children: o,
      })
    );
  };
Xx.displayName = Yx;
var qx = "Tooltip",
  [q3, Ql] = Yl(qx),
  fd = "TooltipTrigger",
  CP = y.forwardRef((e, t) => {
    const { __scopeTooltip: n, ...r } = e,
      s = Ql(fd, n),
      o = Qx(fd, n),
      i = eh(n),
      a = y.useRef(null),
      l = Ie(t, a, s.onTriggerChange),
      c = y.useRef(!1),
      d = y.useRef(!1),
      f = y.useCallback(() => (c.current = !1), []);
    return (
      y.useEffect(
        () => () => document.removeEventListener("pointerup", f),
        [f]
      ),
      u.jsx(xP, {
        asChild: !0,
        ...i,
        children: u.jsx(he.button, {
          "aria-describedby": s.open ? s.contentId : void 0,
          "data-state": s.stateAttribute,
          ...r,
          ref: l,
          onPointerMove: te(e.onPointerMove, (h) => {
            h.pointerType !== "touch" &&
              !d.current &&
              !o.isPointerInTransitRef.current &&
              (s.onTriggerEnter(), (d.current = !0));
          }),
          onPointerLeave: te(e.onPointerLeave, () => {
            s.onTriggerLeave(), (d.current = !1);
          }),
          onPointerDown: te(e.onPointerDown, () => {
            s.open && s.onClose(),
              (c.current = !0),
              document.addEventListener("pointerup", f, { once: !0 });
          }),
          onFocus: te(e.onFocus, () => {
            c.current || s.onOpen();
          }),
          onBlur: te(e.onBlur, s.onClose),
          onClick: te(e.onClick, s.onClose),
        }),
      })
    );
  });
CP.displayName = fd;
var TP = "TooltipPortal",
  [Z3, EP] = Yl(TP, { forceMount: void 0 }),
  Qs = "TooltipContent",
  Zx = y.forwardRef((e, t) => {
    const n = EP(Qs, e.__scopeTooltip),
      { forceMount: r = n.forceMount, side: s = "top", ...o } = e,
      i = Ql(Qs, e.__scopeTooltip);
    return u.jsx(Bl, {
      present: r || i.open,
      children: i.disableHoverableContent
        ? u.jsx(Jx, { side: s, ...o, ref: t })
        : u.jsx(PP, { side: s, ...o, ref: t }),
    });
  }),
  PP = y.forwardRef((e, t) => {
    const n = Ql(Qs, e.__scopeTooltip),
      r = Qx(Qs, e.__scopeTooltip),
      s = y.useRef(null),
      o = Ie(t, s),
      [i, a] = y.useState(null),
      { trigger: l, onClose: c } = n,
      d = s.current,
      { onPointerInTransitChange: f } = r,
      h = y.useCallback(() => {
        a(null), f(!1);
      }, [f]),
      p = y.useCallback(
        (b, x) => {
          const w = b.currentTarget,
            m = { x: b.clientX, y: b.clientY },
            g = MP(m, w.getBoundingClientRect()),
            v = DP(m, g),
            S = IP(x.getBoundingClientRect()),
            T = OP([...v, ...S]);
          a(T), f(!0);
        },
        [f]
      );
    return (
      y.useEffect(() => () => h(), [h]),
      y.useEffect(() => {
        if (l && d) {
          const b = (w) => p(w, d),
            x = (w) => p(w, l);
          return (
            l.addEventListener("pointerleave", b),
            d.addEventListener("pointerleave", x),
            () => {
              l.removeEventListener("pointerleave", b),
                d.removeEventListener("pointerleave", x);
            }
          );
        }
      }, [l, d, p, h]),
      y.useEffect(() => {
        if (i) {
          const b = (x) => {
            const w = x.target,
              m = { x: x.clientX, y: x.clientY },
              g =
                (l == null ? void 0 : l.contains(w)) ||
                (d == null ? void 0 : d.contains(w)),
              v = !LP(m, i);
            g ? h() : v && (h(), c());
          };
          return (
            document.addEventListener("pointermove", b),
            () => document.removeEventListener("pointermove", b)
          );
        }
      }, [l, d, i, c, h]),
      u.jsx(Jx, { ...e, ref: o })
    );
  }),
  [NP, jP] = Yl(qx, { isInside: !1 }),
  RP = V2("TooltipContent"),
  Jx = y.forwardRef((e, t) => {
    const {
        __scopeTooltip: n,
        children: r,
        "aria-label": s,
        onEscapeKeyDown: o,
        onPointerDownOutside: i,
        ...a
      } = e,
      l = Ql(Qs, n),
      c = eh(n),
      { onClose: d } = l;
    return (
      y.useEffect(
        () => (
          document.addEventListener(Mm, d),
          () => document.removeEventListener(Mm, d)
        ),
        [d]
      ),
      y.useEffect(() => {
        if (l.trigger) {
          const f = (h) => {
            const p = h.target;
            p != null && p.contains(l.trigger) && d();
          };
          return (
            window.addEventListener("scroll", f, { capture: !0 }),
            () => window.removeEventListener("scroll", f, { capture: !0 })
          );
        }
      }, [l.trigger, d]),
      u.jsx(Bf, {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: o,
        onPointerDownOutside: i,
        onFocusOutside: (f) => f.preventDefault(),
        onDismiss: d,
        children: u.jsxs(wP, {
          "data-state": l.stateAttribute,
          ...c,
          ...a,
          ref: t,
          style: {
            ...a.style,
            "--radix-tooltip-content-transform-origin":
              "var(--radix-popper-transform-origin)",
            "--radix-tooltip-content-available-width":
              "var(--radix-popper-available-width)",
            "--radix-tooltip-content-available-height":
              "var(--radix-popper-available-height)",
            "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
            "--radix-tooltip-trigger-height":
              "var(--radix-popper-anchor-height)",
          },
          children: [
            u.jsx(RP, { children: r }),
            u.jsx(NP, {
              scope: n,
              isInside: !0,
              children: u.jsx(lC, {
                id: l.contentId,
                role: "tooltip",
                children: s || r,
              }),
            }),
          ],
        }),
      })
    );
  });
Zx.displayName = Qs;
var e1 = "TooltipArrow",
  AP = y.forwardRef((e, t) => {
    const { __scopeTooltip: n, ...r } = e,
      s = eh(n);
    return jP(e1, n).isInside ? null : u.jsx(bP, { ...s, ...r, ref: t });
  });
AP.displayName = e1;
function MP(e, t) {
  const n = Math.abs(t.top - e.y),
    r = Math.abs(t.bottom - e.y),
    s = Math.abs(t.right - e.x),
    o = Math.abs(t.left - e.x);
  switch (Math.min(n, r, s, o)) {
    case o:
      return "left";
    case s:
      return "right";
    case n:
      return "top";
    case r:
      return "bottom";
    default:
      throw new Error("unreachable");
  }
}
function DP(e, t, n = 5) {
  const r = [];
  switch (t) {
    case "top":
      r.push({ x: e.x - n, y: e.y + n }, { x: e.x + n, y: e.y + n });
      break;
    case "bottom":
      r.push({ x: e.x - n, y: e.y - n }, { x: e.x + n, y: e.y - n });
      break;
    case "left":
      r.push({ x: e.x + n, y: e.y - n }, { x: e.x + n, y: e.y + n });
      break;
    case "right":
      r.push({ x: e.x - n, y: e.y - n }, { x: e.x - n, y: e.y + n });
      break;
  }
  return r;
}
function IP(e) {
  const { top: t, right: n, bottom: r, left: s } = e;
  return [
    { x: s, y: t },
    { x: n, y: t },
    { x: n, y: r },
    { x: s, y: r },
  ];
}
function LP(e, t) {
  const { x: n, y: r } = e;
  let s = !1;
  for (let o = 0, i = t.length - 1; o < t.length; i = o++) {
    const a = t[o],
      l = t[i],
      c = a.x,
      d = a.y,
      f = l.x,
      h = l.y;
    d > r != h > r && n < ((f - c) * (r - d)) / (h - d) + c && (s = !s);
  }
  return s;
}
function OP(e) {
  const t = e.slice();
  return (
    t.sort((n, r) =>
      n.x < r.x ? -1 : n.x > r.x ? 1 : n.y < r.y ? -1 : n.y > r.y ? 1 : 0
    ),
    _P(t)
  );
}
function _P(e) {
  if (e.length <= 1) return e.slice();
  const t = [];
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    for (; t.length >= 2; ) {
      const o = t[t.length - 1],
        i = t[t.length - 2];
      if ((o.x - i.x) * (s.y - i.y) >= (o.y - i.y) * (s.x - i.x)) t.pop();
      else break;
    }
    t.push(s);
  }
  t.pop();
  const n = [];
  for (let r = e.length - 1; r >= 0; r--) {
    const s = e[r];
    for (; n.length >= 2; ) {
      const o = n[n.length - 1],
        i = n[n.length - 2];
      if ((o.x - i.x) * (s.y - i.y) >= (o.y - i.y) * (s.x - i.x)) n.pop();
      else break;
    }
    n.push(s);
  }
  return (
    n.pop(),
    t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y
      ? t
      : t.concat(n)
  );
}
var FP = Xx,
  t1 = Zx;
const VP = FP,
  zP = y.forwardRef(({ className: e, sideOffset: t = 4, ...n }, r) =>
    u.jsx(t1, {
      ref: r,
      sideOffset: t,
      className: Pt(
        "z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        e
      ),
      ...n,
    })
  );
zP.displayName = t1.displayName;
var Xl = class {
    constructor() {
      (this.listeners = new Set()),
        (this.subscribe = this.subscribe.bind(this));
    }
    subscribe(e) {
      return (
        this.listeners.add(e),
        this.onSubscribe(),
        () => {
          this.listeners.delete(e), this.onUnsubscribe();
        }
      );
    }
    hasListeners() {
      return this.listeners.size > 0;
    }
    onSubscribe() {}
    onUnsubscribe() {}
  },
  ql = typeof window > "u" || "Deno" in globalThis;
function _t() {}
function BP(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function $P(e) {
  return typeof e == "number" && e >= 0 && e !== 1 / 0;
}
function UP(e, t) {
  return Math.max(e + (t || 0) - Date.now(), 0);
}
function hd(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function WP(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Dm(e, t) {
  const {
    type: n = "all",
    exact: r,
    fetchStatus: s,
    predicate: o,
    queryKey: i,
    stale: a,
  } = e;
  if (i) {
    if (r) {
      if (t.queryHash !== th(i, t.options)) return !1;
    } else if (!pi(t.queryKey, i)) return !1;
  }
  if (n !== "all") {
    const l = t.isActive();
    if ((n === "active" && !l) || (n === "inactive" && l)) return !1;
  }
  return !(
    (typeof a == "boolean" && t.isStale() !== a) ||
    (s && s !== t.state.fetchStatus) ||
    (o && !o(t))
  );
}
function Im(e, t) {
  const { exact: n, status: r, predicate: s, mutationKey: o } = e;
  if (o) {
    if (!t.options.mutationKey) return !1;
    if (n) {
      if (hi(t.options.mutationKey) !== hi(o)) return !1;
    } else if (!pi(t.options.mutationKey, o)) return !1;
  }
  return !((r && t.state.status !== r) || (s && !s(t)));
}
function th(e, t) {
  return ((t == null ? void 0 : t.queryKeyHashFn) || hi)(e);
}
function hi(e) {
  return JSON.stringify(e, (t, n) =>
    pd(n)
      ? Object.keys(n)
          .sort()
          .reduce((r, s) => ((r[s] = n[s]), r), {})
      : n
  );
}
function pi(e, t) {
  return e === t
    ? !0
    : typeof e != typeof t
    ? !1
    : e && t && typeof e == "object" && typeof t == "object"
    ? Object.keys(t).every((n) => pi(e[n], t[n]))
    : !1;
}
function n1(e, t) {
  if (e === t) return e;
  const n = Lm(e) && Lm(t);
  if (n || (pd(e) && pd(t))) {
    const r = n ? e : Object.keys(e),
      s = r.length,
      o = n ? t : Object.keys(t),
      i = o.length,
      a = n ? [] : {},
      l = new Set(r);
    let c = 0;
    for (let d = 0; d < i; d++) {
      const f = n ? d : o[d];
      ((!n && l.has(f)) || n) && e[f] === void 0 && t[f] === void 0
        ? ((a[f] = void 0), c++)
        : ((a[f] = n1(e[f], t[f])), a[f] === e[f] && e[f] !== void 0 && c++);
    }
    return s === i && c === s ? e : a;
  }
  return t;
}
function Lm(e) {
  return Array.isArray(e) && e.length === Object.keys(e).length;
}
function pd(e) {
  if (!Om(e)) return !1;
  const t = e.constructor;
  if (t === void 0) return !0;
  const n = t.prototype;
  return !(
    !Om(n) ||
    !n.hasOwnProperty("isPrototypeOf") ||
    Object.getPrototypeOf(e) !== Object.prototype
  );
}
function Om(e) {
  return Object.prototype.toString.call(e) === "[object Object]";
}
function HP(e) {
  return new Promise((t) => {
    setTimeout(t, e);
  });
}
function KP(e, t, n) {
  return typeof n.structuralSharing == "function"
    ? n.structuralSharing(e, t)
    : n.structuralSharing !== !1
    ? n1(e, t)
    : t;
}
function GP(e, t, n = 0) {
  const r = [...e, t];
  return n && r.length > n ? r.slice(1) : r;
}
function YP(e, t, n = 0) {
  const r = [t, ...e];
  return n && r.length > n ? r.slice(0, -1) : r;
}
var nh = Symbol();
function r1(e, t) {
  return !e.queryFn && t != null && t.initialPromise
    ? () => t.initialPromise
    : !e.queryFn || e.queryFn === nh
    ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`))
    : e.queryFn;
}
var Dr,
  Hn,
  Ds,
  fy,
  QP =
    ((fy = class extends Xl {
      constructor() {
        super();
        se(this, Dr);
        se(this, Hn);
        se(this, Ds);
        Q(this, Ds, (t) => {
          if (!ql && window.addEventListener) {
            const n = () => t();
            return (
              window.addEventListener("visibilitychange", n, !1),
              () => {
                window.removeEventListener("visibilitychange", n);
              }
            );
          }
        });
      }
      onSubscribe() {
        M(this, Hn) || this.setEventListener(M(this, Ds));
      }
      onUnsubscribe() {
        var t;
        this.hasListeners() ||
          ((t = M(this, Hn)) == null || t.call(this), Q(this, Hn, void 0));
      }
      setEventListener(t) {
        var n;
        Q(this, Ds, t),
          (n = M(this, Hn)) == null || n.call(this),
          Q(
            this,
            Hn,
            t((r) => {
              typeof r == "boolean" ? this.setFocused(r) : this.onFocus();
            })
          );
      }
      setFocused(t) {
        M(this, Dr) !== t && (Q(this, Dr, t), this.onFocus());
      }
      onFocus() {
        const t = this.isFocused();
        this.listeners.forEach((n) => {
          n(t);
        });
      }
      isFocused() {
        var t;
        return typeof M(this, Dr) == "boolean"
          ? M(this, Dr)
          : ((t = globalThis.document) == null ? void 0 : t.visibilityState) !==
              "hidden";
      }
    }),
    (Dr = new WeakMap()),
    (Hn = new WeakMap()),
    (Ds = new WeakMap()),
    fy),
  s1 = new QP(),
  Is,
  Kn,
  Ls,
  hy,
  XP =
    ((hy = class extends Xl {
      constructor() {
        super();
        se(this, Is, !0);
        se(this, Kn);
        se(this, Ls);
        Q(this, Ls, (t) => {
          if (!ql && window.addEventListener) {
            const n = () => t(!0),
              r = () => t(!1);
            return (
              window.addEventListener("online", n, !1),
              window.addEventListener("offline", r, !1),
              () => {
                window.removeEventListener("online", n),
                  window.removeEventListener("offline", r);
              }
            );
          }
        });
      }
      onSubscribe() {
        M(this, Kn) || this.setEventListener(M(this, Ls));
      }
      onUnsubscribe() {
        var t;
        this.hasListeners() ||
          ((t = M(this, Kn)) == null || t.call(this), Q(this, Kn, void 0));
      }
      setEventListener(t) {
        var n;
        Q(this, Ls, t),
          (n = M(this, Kn)) == null || n.call(this),
          Q(this, Kn, t(this.setOnline.bind(this)));
      }
      setOnline(t) {
        M(this, Is) !== t &&
          (Q(this, Is, t),
          this.listeners.forEach((r) => {
            r(t);
          }));
      }
      isOnline() {
        return M(this, Is);
      }
    }),
    (Is = new WeakMap()),
    (Kn = new WeakMap()),
    (Ls = new WeakMap()),
    hy),
  hl = new XP();
function qP() {
  let e, t;
  const n = new Promise((s, o) => {
    (e = s), (t = o);
  });
  (n.status = "pending"), n.catch(() => {});
  function r(s) {
    Object.assign(n, s), delete n.resolve, delete n.reject;
  }
  return (
    (n.resolve = (s) => {
      r({ status: "fulfilled", value: s }), e(s);
    }),
    (n.reject = (s) => {
      r({ status: "rejected", reason: s }), t(s);
    }),
    n
  );
}
function ZP(e) {
  return Math.min(1e3 * 2 ** e, 3e4);
}
function o1(e) {
  return (e ?? "online") === "online" ? hl.isOnline() : !0;
}
var i1 = class extends Error {
  constructor(e) {
    super("CancelledError"),
      (this.revert = e == null ? void 0 : e.revert),
      (this.silent = e == null ? void 0 : e.silent);
  }
};
function Uc(e) {
  return e instanceof i1;
}
function a1(e) {
  let t = !1,
    n = 0,
    r = !1,
    s;
  const o = qP(),
    i = (x) => {
      var w;
      r || (h(new i1(x)), (w = e.abort) == null || w.call(e));
    },
    a = () => {
      t = !0;
    },
    l = () => {
      t = !1;
    },
    c = () =>
      s1.isFocused() &&
      (e.networkMode === "always" || hl.isOnline()) &&
      e.canRun(),
    d = () => o1(e.networkMode) && e.canRun(),
    f = (x) => {
      var w;
      r ||
        ((r = !0),
        (w = e.onSuccess) == null || w.call(e, x),
        s == null || s(),
        o.resolve(x));
    },
    h = (x) => {
      var w;
      r ||
        ((r = !0),
        (w = e.onError) == null || w.call(e, x),
        s == null || s(),
        o.reject(x));
    },
    p = () =>
      new Promise((x) => {
        var w;
        (s = (m) => {
          (r || c()) && x(m);
        }),
          (w = e.onPause) == null || w.call(e);
      }).then(() => {
        var x;
        (s = void 0), r || (x = e.onContinue) == null || x.call(e);
      }),
    b = () => {
      if (r) return;
      let x;
      const w = n === 0 ? e.initialPromise : void 0;
      try {
        x = w ?? e.fn();
      } catch (m) {
        x = Promise.reject(m);
      }
      Promise.resolve(x)
        .then(f)
        .catch((m) => {
          var E;
          if (r) return;
          const g = e.retry ?? (ql ? 0 : 3),
            v = e.retryDelay ?? ZP,
            S = typeof v == "function" ? v(n, m) : v,
            T =
              g === !0 ||
              (typeof g == "number" && n < g) ||
              (typeof g == "function" && g(n, m));
          if (t || !T) {
            h(m);
            return;
          }
          n++,
            (E = e.onFail) == null || E.call(e, n, m),
            HP(S)
              .then(() => (c() ? void 0 : p()))
              .then(() => {
                t ? h(m) : b();
              });
        });
    };
  return {
    promise: o,
    cancel: i,
    continue: () => (s == null || s(), o),
    cancelRetry: a,
    continueRetry: l,
    canStart: d,
    start: () => (d() ? b() : p().then(b), o),
  };
}
var JP = (e) => setTimeout(e, 0);
function eN() {
  let e = [],
    t = 0,
    n = (a) => {
      a();
    },
    r = (a) => {
      a();
    },
    s = JP;
  const o = (a) => {
      t
        ? e.push(a)
        : s(() => {
            n(a);
          });
    },
    i = () => {
      const a = e;
      (e = []),
        a.length &&
          s(() => {
            r(() => {
              a.forEach((l) => {
                n(l);
              });
            });
          });
    };
  return {
    batch: (a) => {
      let l;
      t++;
      try {
        l = a();
      } finally {
        t--, t || i();
      }
      return l;
    },
    batchCalls:
      (a) =>
      (...l) => {
        o(() => {
          a(...l);
        });
      },
    schedule: o,
    setNotifyFunction: (a) => {
      n = a;
    },
    setBatchNotifyFunction: (a) => {
      r = a;
    },
    setScheduler: (a) => {
      s = a;
    },
  };
}
var Ye = eN(),
  Ir,
  py,
  l1 =
    ((py = class {
      constructor() {
        se(this, Ir);
      }
      destroy() {
        this.clearGcTimeout();
      }
      scheduleGc() {
        this.clearGcTimeout(),
          $P(this.gcTime) &&
            Q(
              this,
              Ir,
              setTimeout(() => {
                this.optionalRemove();
              }, this.gcTime)
            );
      }
      updateGcTime(e) {
        this.gcTime = Math.max(
          this.gcTime || 0,
          e ?? (ql ? 1 / 0 : 5 * 60 * 1e3)
        );
      }
      clearGcTimeout() {
        M(this, Ir) && (clearTimeout(M(this, Ir)), Q(this, Ir, void 0));
      }
    }),
    (Ir = new WeakMap()),
    py),
  Os,
  Lr,
  vt,
  Or,
  $e,
  ki,
  _r,
  Ft,
  hn,
  my,
  tN =
    ((my = class extends l1 {
      constructor(t) {
        super();
        se(this, Ft);
        se(this, Os);
        se(this, Lr);
        se(this, vt);
        se(this, Or);
        se(this, $e);
        se(this, ki);
        se(this, _r);
        Q(this, _r, !1),
          Q(this, ki, t.defaultOptions),
          this.setOptions(t.options),
          (this.observers = []),
          Q(this, Or, t.client),
          Q(this, vt, M(this, Or).getQueryCache()),
          (this.queryKey = t.queryKey),
          (this.queryHash = t.queryHash),
          Q(this, Os, rN(this.options)),
          (this.state = t.state ?? M(this, Os)),
          this.scheduleGc();
      }
      get meta() {
        return this.options.meta;
      }
      get promise() {
        var t;
        return (t = M(this, $e)) == null ? void 0 : t.promise;
      }
      setOptions(t) {
        (this.options = { ...M(this, ki), ...t }),
          this.updateGcTime(this.options.gcTime);
      }
      optionalRemove() {
        !this.observers.length &&
          this.state.fetchStatus === "idle" &&
          M(this, vt).remove(this);
      }
      setData(t, n) {
        const r = KP(this.state.data, t, this.options);
        return (
          Ve(this, Ft, hn).call(this, {
            data: r,
            type: "success",
            dataUpdatedAt: n == null ? void 0 : n.updatedAt,
            manual: n == null ? void 0 : n.manual,
          }),
          r
        );
      }
      setState(t, n) {
        Ve(this, Ft, hn).call(this, {
          type: "setState",
          state: t,
          setStateOptions: n,
        });
      }
      cancel(t) {
        var r, s;
        const n = (r = M(this, $e)) == null ? void 0 : r.promise;
        return (
          (s = M(this, $e)) == null || s.cancel(t),
          n ? n.then(_t).catch(_t) : Promise.resolve()
        );
      }
      destroy() {
        super.destroy(), this.cancel({ silent: !0 });
      }
      reset() {
        this.destroy(), this.setState(M(this, Os));
      }
      isActive() {
        return this.observers.some((t) => WP(t.options.enabled, this) !== !1);
      }
      isDisabled() {
        return this.getObserversCount() > 0
          ? !this.isActive()
          : this.options.queryFn === nh ||
              this.state.dataUpdateCount + this.state.errorUpdateCount === 0;
      }
      isStatic() {
        return this.getObserversCount() > 0
          ? this.observers.some(
              (t) => hd(t.options.staleTime, this) === "static"
            )
          : !1;
      }
      isStale() {
        return this.getObserversCount() > 0
          ? this.observers.some((t) => t.getCurrentResult().isStale)
          : this.state.data === void 0 || this.state.isInvalidated;
      }
      isStaleByTime(t = 0) {
        return this.state.data === void 0
          ? !0
          : t === "static"
          ? !1
          : this.state.isInvalidated
          ? !0
          : !UP(this.state.dataUpdatedAt, t);
      }
      onFocus() {
        var n;
        const t = this.observers.find((r) => r.shouldFetchOnWindowFocus());
        t == null || t.refetch({ cancelRefetch: !1 }),
          (n = M(this, $e)) == null || n.continue();
      }
      onOnline() {
        var n;
        const t = this.observers.find((r) => r.shouldFetchOnReconnect());
        t == null || t.refetch({ cancelRefetch: !1 }),
          (n = M(this, $e)) == null || n.continue();
      }
      addObserver(t) {
        this.observers.includes(t) ||
          (this.observers.push(t),
          this.clearGcTimeout(),
          M(this, vt).notify({
            type: "observerAdded",
            query: this,
            observer: t,
          }));
      }
      removeObserver(t) {
        this.observers.includes(t) &&
          ((this.observers = this.observers.filter((n) => n !== t)),
          this.observers.length ||
            (M(this, $e) &&
              (M(this, _r)
                ? M(this, $e).cancel({ revert: !0 })
                : M(this, $e).cancelRetry()),
            this.scheduleGc()),
          M(this, vt).notify({
            type: "observerRemoved",
            query: this,
            observer: t,
          }));
      }
      getObserversCount() {
        return this.observers.length;
      }
      invalidate() {
        this.state.isInvalidated ||
          Ve(this, Ft, hn).call(this, { type: "invalidate" });
      }
      fetch(t, n) {
        var c, d, f;
        if (this.state.fetchStatus !== "idle") {
          if (this.state.data !== void 0 && n != null && n.cancelRefetch)
            this.cancel({ silent: !0 });
          else if (M(this, $e))
            return M(this, $e).continueRetry(), M(this, $e).promise;
        }
        if ((t && this.setOptions(t), !this.options.queryFn)) {
          const h = this.observers.find((p) => p.options.queryFn);
          h && this.setOptions(h.options);
        }
        const r = new AbortController(),
          s = (h) => {
            Object.defineProperty(h, "signal", {
              enumerable: !0,
              get: () => (Q(this, _r, !0), r.signal),
            });
          },
          o = () => {
            const h = r1(this.options, n),
              b = (() => {
                const x = {
                  client: M(this, Or),
                  queryKey: this.queryKey,
                  meta: this.meta,
                };
                return s(x), x;
              })();
            return (
              Q(this, _r, !1),
              this.options.persister ? this.options.persister(h, b, this) : h(b)
            );
          },
          a = (() => {
            const h = {
              fetchOptions: n,
              options: this.options,
              queryKey: this.queryKey,
              client: M(this, Or),
              state: this.state,
              fetchFn: o,
            };
            return s(h), h;
          })();
        (c = this.options.behavior) == null || c.onFetch(a, this),
          Q(this, Lr, this.state),
          (this.state.fetchStatus === "idle" ||
            this.state.fetchMeta !==
              ((d = a.fetchOptions) == null ? void 0 : d.meta)) &&
            Ve(this, Ft, hn).call(this, {
              type: "fetch",
              meta: (f = a.fetchOptions) == null ? void 0 : f.meta,
            });
        const l = (h) => {
          var p, b, x, w;
          (Uc(h) && h.silent) ||
            Ve(this, Ft, hn).call(this, { type: "error", error: h }),
            Uc(h) ||
              ((b = (p = M(this, vt).config).onError) == null ||
                b.call(p, h, this),
              (w = (x = M(this, vt).config).onSettled) == null ||
                w.call(x, this.state.data, h, this)),
            this.scheduleGc();
        };
        return (
          Q(
            this,
            $e,
            a1({
              initialPromise: n == null ? void 0 : n.initialPromise,
              fn: a.fetchFn,
              abort: r.abort.bind(r),
              onSuccess: (h) => {
                var p, b, x, w;
                if (h === void 0) {
                  l(new Error(`${this.queryHash} data is undefined`));
                  return;
                }
                try {
                  this.setData(h);
                } catch (m) {
                  l(m);
                  return;
                }
                (b = (p = M(this, vt).config).onSuccess) == null ||
                  b.call(p, h, this),
                  (w = (x = M(this, vt).config).onSettled) == null ||
                    w.call(x, h, this.state.error, this),
                  this.scheduleGc();
              },
              onError: l,
              onFail: (h, p) => {
                Ve(this, Ft, hn).call(this, {
                  type: "failed",
                  failureCount: h,
                  error: p,
                });
              },
              onPause: () => {
                Ve(this, Ft, hn).call(this, { type: "pause" });
              },
              onContinue: () => {
                Ve(this, Ft, hn).call(this, { type: "continue" });
              },
              retry: a.options.retry,
              retryDelay: a.options.retryDelay,
              networkMode: a.options.networkMode,
              canRun: () => !0,
            })
          ),
          M(this, $e).start()
        );
      }
    }),
    (Os = new WeakMap()),
    (Lr = new WeakMap()),
    (vt = new WeakMap()),
    (Or = new WeakMap()),
    ($e = new WeakMap()),
    (ki = new WeakMap()),
    (_r = new WeakMap()),
    (Ft = new WeakSet()),
    (hn = function (t) {
      const n = (r) => {
        switch (t.type) {
          case "failed":
            return {
              ...r,
              fetchFailureCount: t.failureCount,
              fetchFailureReason: t.error,
            };
          case "pause":
            return { ...r, fetchStatus: "paused" };
          case "continue":
            return { ...r, fetchStatus: "fetching" };
          case "fetch":
            return {
              ...r,
              ...nN(r.data, this.options),
              fetchMeta: t.meta ?? null,
            };
          case "success":
            return (
              Q(this, Lr, void 0),
              {
                ...r,
                data: t.data,
                dataUpdateCount: r.dataUpdateCount + 1,
                dataUpdatedAt: t.dataUpdatedAt ?? Date.now(),
                error: null,
                isInvalidated: !1,
                status: "success",
                ...(!t.manual && {
                  fetchStatus: "idle",
                  fetchFailureCount: 0,
                  fetchFailureReason: null,
                }),
              }
            );
          case "error":
            const s = t.error;
            return Uc(s) && s.revert && M(this, Lr)
              ? { ...M(this, Lr), fetchStatus: "idle" }
              : {
                  ...r,
                  error: s,
                  errorUpdateCount: r.errorUpdateCount + 1,
                  errorUpdatedAt: Date.now(),
                  fetchFailureCount: r.fetchFailureCount + 1,
                  fetchFailureReason: s,
                  fetchStatus: "idle",
                  status: "error",
                };
          case "invalidate":
            return { ...r, isInvalidated: !0 };
          case "setState":
            return { ...r, ...t.state };
        }
      };
      (this.state = n(this.state)),
        Ye.batch(() => {
          this.observers.forEach((r) => {
            r.onQueryUpdate();
          }),
            M(this, vt).notify({ query: this, type: "updated", action: t });
        });
    }),
    my);
function nN(e, t) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: o1(t.networkMode) ? "fetching" : "paused",
    ...(e === void 0 && { error: null, status: "pending" }),
  };
}
function rN(e) {
  const t =
      typeof e.initialData == "function" ? e.initialData() : e.initialData,
    n = t !== void 0,
    r = n
      ? typeof e.initialDataUpdatedAt == "function"
        ? e.initialDataUpdatedAt()
        : e.initialDataUpdatedAt
      : 0;
  return {
    data: t,
    dataUpdateCount: 0,
    dataUpdatedAt: n ? r ?? Date.now() : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: !1,
    status: n ? "success" : "pending",
    fetchStatus: "idle",
  };
}
var Zt,
  gy,
  sN =
    ((gy = class extends Xl {
      constructor(t = {}) {
        super();
        se(this, Zt);
        (this.config = t), Q(this, Zt, new Map());
      }
      build(t, n, r) {
        const s = n.queryKey,
          o = n.queryHash ?? th(s, n);
        let i = this.get(o);
        return (
          i ||
            ((i = new tN({
              client: t,
              queryKey: s,
              queryHash: o,
              options: t.defaultQueryOptions(n),
              state: r,
              defaultOptions: t.getQueryDefaults(s),
            })),
            this.add(i)),
          i
        );
      }
      add(t) {
        M(this, Zt).has(t.queryHash) ||
          (M(this, Zt).set(t.queryHash, t),
          this.notify({ type: "added", query: t }));
      }
      remove(t) {
        const n = M(this, Zt).get(t.queryHash);
        n &&
          (t.destroy(),
          n === t && M(this, Zt).delete(t.queryHash),
          this.notify({ type: "removed", query: t }));
      }
      clear() {
        Ye.batch(() => {
          this.getAll().forEach((t) => {
            this.remove(t);
          });
        });
      }
      get(t) {
        return M(this, Zt).get(t);
      }
      getAll() {
        return [...M(this, Zt).values()];
      }
      find(t) {
        const n = { exact: !0, ...t };
        return this.getAll().find((r) => Dm(n, r));
      }
      findAll(t = {}) {
        const n = this.getAll();
        return Object.keys(t).length > 0 ? n.filter((r) => Dm(t, r)) : n;
      }
      notify(t) {
        Ye.batch(() => {
          this.listeners.forEach((n) => {
            n(t);
          });
        });
      }
      onFocus() {
        Ye.batch(() => {
          this.getAll().forEach((t) => {
            t.onFocus();
          });
        });
      }
      onOnline() {
        Ye.batch(() => {
          this.getAll().forEach((t) => {
            t.onOnline();
          });
        });
      }
    }),
    (Zt = new WeakMap()),
    gy),
  Jt,
  Ke,
  Fr,
  en,
  Fn,
  yy,
  oN =
    ((yy = class extends l1 {
      constructor(t) {
        super();
        se(this, en);
        se(this, Jt);
        se(this, Ke);
        se(this, Fr);
        (this.mutationId = t.mutationId),
          Q(this, Ke, t.mutationCache),
          Q(this, Jt, []),
          (this.state = t.state || iN()),
          this.setOptions(t.options),
          this.scheduleGc();
      }
      setOptions(t) {
        (this.options = t), this.updateGcTime(this.options.gcTime);
      }
      get meta() {
        return this.options.meta;
      }
      addObserver(t) {
        M(this, Jt).includes(t) ||
          (M(this, Jt).push(t),
          this.clearGcTimeout(),
          M(this, Ke).notify({
            type: "observerAdded",
            mutation: this,
            observer: t,
          }));
      }
      removeObserver(t) {
        Q(
          this,
          Jt,
          M(this, Jt).filter((n) => n !== t)
        ),
          this.scheduleGc(),
          M(this, Ke).notify({
            type: "observerRemoved",
            mutation: this,
            observer: t,
          });
      }
      optionalRemove() {
        M(this, Jt).length ||
          (this.state.status === "pending"
            ? this.scheduleGc()
            : M(this, Ke).remove(this));
      }
      continue() {
        var t;
        return (
          ((t = M(this, Fr)) == null ? void 0 : t.continue()) ??
          this.execute(this.state.variables)
        );
      }
      async execute(t) {
        var o, i, a, l, c, d, f, h, p, b, x, w, m, g, v, S, T, E, N, j;
        const n = () => {
          Ve(this, en, Fn).call(this, { type: "continue" });
        };
        Q(
          this,
          Fr,
          a1({
            fn: () =>
              this.options.mutationFn
                ? this.options.mutationFn(t)
                : Promise.reject(new Error("No mutationFn found")),
            onFail: (I, D) => {
              Ve(this, en, Fn).call(this, {
                type: "failed",
                failureCount: I,
                error: D,
              });
            },
            onPause: () => {
              Ve(this, en, Fn).call(this, { type: "pause" });
            },
            onContinue: n,
            retry: this.options.retry ?? 0,
            retryDelay: this.options.retryDelay,
            networkMode: this.options.networkMode,
            canRun: () => M(this, Ke).canRun(this),
          })
        );
        const r = this.state.status === "pending",
          s = !M(this, Fr).canStart();
        try {
          if (r) n();
          else {
            Ve(this, en, Fn).call(this, {
              type: "pending",
              variables: t,
              isPaused: s,
            }),
              await ((i = (o = M(this, Ke).config).onMutate) == null
                ? void 0
                : i.call(o, t, this));
            const D = await ((l = (a = this.options).onMutate) == null
              ? void 0
              : l.call(a, t));
            D !== this.state.context &&
              Ve(this, en, Fn).call(this, {
                type: "pending",
                context: D,
                variables: t,
                isPaused: s,
              });
          }
          const I = await M(this, Fr).start();
          return (
            await ((d = (c = M(this, Ke).config).onSuccess) == null
              ? void 0
              : d.call(c, I, t, this.state.context, this)),
            await ((h = (f = this.options).onSuccess) == null
              ? void 0
              : h.call(f, I, t, this.state.context)),
            await ((b = (p = M(this, Ke).config).onSettled) == null
              ? void 0
              : b.call(
                  p,
                  I,
                  null,
                  this.state.variables,
                  this.state.context,
                  this
                )),
            await ((w = (x = this.options).onSettled) == null
              ? void 0
              : w.call(x, I, null, t, this.state.context)),
            Ve(this, en, Fn).call(this, { type: "success", data: I }),
            I
          );
        } catch (I) {
          try {
            throw (
              (await ((g = (m = M(this, Ke).config).onError) == null
                ? void 0
                : g.call(m, I, t, this.state.context, this)),
              await ((S = (v = this.options).onError) == null
                ? void 0
                : S.call(v, I, t, this.state.context)),
              await ((E = (T = M(this, Ke).config).onSettled) == null
                ? void 0
                : E.call(
                    T,
                    void 0,
                    I,
                    this.state.variables,
                    this.state.context,
                    this
                  )),
              await ((j = (N = this.options).onSettled) == null
                ? void 0
                : j.call(N, void 0, I, t, this.state.context)),
              I)
            );
          } finally {
            Ve(this, en, Fn).call(this, { type: "error", error: I });
          }
        } finally {
          M(this, Ke).runNext(this);
        }
      }
    }),
    (Jt = new WeakMap()),
    (Ke = new WeakMap()),
    (Fr = new WeakMap()),
    (en = new WeakSet()),
    (Fn = function (t) {
      const n = (r) => {
        switch (t.type) {
          case "failed":
            return {
              ...r,
              failureCount: t.failureCount,
              failureReason: t.error,
            };
          case "pause":
            return { ...r, isPaused: !0 };
          case "continue":
            return { ...r, isPaused: !1 };
          case "pending":
            return {
              ...r,
              context: t.context,
              data: void 0,
              failureCount: 0,
              failureReason: null,
              error: null,
              isPaused: t.isPaused,
              status: "pending",
              variables: t.variables,
              submittedAt: Date.now(),
            };
          case "success":
            return {
              ...r,
              data: t.data,
              failureCount: 0,
              failureReason: null,
              error: null,
              status: "success",
              isPaused: !1,
            };
          case "error":
            return {
              ...r,
              data: void 0,
              error: t.error,
              failureCount: r.failureCount + 1,
              failureReason: t.error,
              isPaused: !1,
              status: "error",
            };
        }
      };
      (this.state = n(this.state)),
        Ye.batch(() => {
          M(this, Jt).forEach((r) => {
            r.onMutationUpdate(t);
          }),
            M(this, Ke).notify({ mutation: this, type: "updated", action: t });
        });
    }),
    yy);
function iN() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: !1,
    status: "idle",
    variables: void 0,
    submittedAt: 0,
  };
}
var gn,
  Vt,
  Ci,
  vy,
  aN =
    ((vy = class extends Xl {
      constructor(t = {}) {
        super();
        se(this, gn);
        se(this, Vt);
        se(this, Ci);
        (this.config = t),
          Q(this, gn, new Set()),
          Q(this, Vt, new Map()),
          Q(this, Ci, 0);
      }
      build(t, n, r) {
        const s = new oN({
          mutationCache: this,
          mutationId: ++$i(this, Ci)._,
          options: t.defaultMutationOptions(n),
          state: r,
        });
        return this.add(s), s;
      }
      add(t) {
        M(this, gn).add(t);
        const n = da(t);
        if (typeof n == "string") {
          const r = M(this, Vt).get(n);
          r ? r.push(t) : M(this, Vt).set(n, [t]);
        }
        this.notify({ type: "added", mutation: t });
      }
      remove(t) {
        if (M(this, gn).delete(t)) {
          const n = da(t);
          if (typeof n == "string") {
            const r = M(this, Vt).get(n);
            if (r)
              if (r.length > 1) {
                const s = r.indexOf(t);
                s !== -1 && r.splice(s, 1);
              } else r[0] === t && M(this, Vt).delete(n);
          }
        }
        this.notify({ type: "removed", mutation: t });
      }
      canRun(t) {
        const n = da(t);
        if (typeof n == "string") {
          const r = M(this, Vt).get(n),
            s =
              r == null ? void 0 : r.find((o) => o.state.status === "pending");
          return !s || s === t;
        } else return !0;
      }
      runNext(t) {
        var r;
        const n = da(t);
        if (typeof n == "string") {
          const s =
            (r = M(this, Vt).get(n)) == null
              ? void 0
              : r.find((o) => o !== t && o.state.isPaused);
          return (s == null ? void 0 : s.continue()) ?? Promise.resolve();
        } else return Promise.resolve();
      }
      clear() {
        Ye.batch(() => {
          M(this, gn).forEach((t) => {
            this.notify({ type: "removed", mutation: t });
          }),
            M(this, gn).clear(),
            M(this, Vt).clear();
        });
      }
      getAll() {
        return Array.from(M(this, gn));
      }
      find(t) {
        const n = { exact: !0, ...t };
        return this.getAll().find((r) => Im(n, r));
      }
      findAll(t = {}) {
        return this.getAll().filter((n) => Im(t, n));
      }
      notify(t) {
        Ye.batch(() => {
          this.listeners.forEach((n) => {
            n(t);
          });
        });
      }
      resumePausedMutations() {
        const t = this.getAll().filter((n) => n.state.isPaused);
        return Ye.batch(() =>
          Promise.all(t.map((n) => n.continue().catch(_t)))
        );
      }
    }),
    (gn = new WeakMap()),
    (Vt = new WeakMap()),
    (Ci = new WeakMap()),
    vy);
function da(e) {
  var t;
  return (t = e.options.scope) == null ? void 0 : t.id;
}
function _m(e) {
  return {
    onFetch: (t, n) => {
      var d, f, h, p, b;
      const r = t.options,
        s =
          (h =
            (f = (d = t.fetchOptions) == null ? void 0 : d.meta) == null
              ? void 0
              : f.fetchMore) == null
            ? void 0
            : h.direction,
        o = ((p = t.state.data) == null ? void 0 : p.pages) || [],
        i = ((b = t.state.data) == null ? void 0 : b.pageParams) || [];
      let a = { pages: [], pageParams: [] },
        l = 0;
      const c = async () => {
        let x = !1;
        const w = (v) => {
            Object.defineProperty(v, "signal", {
              enumerable: !0,
              get: () => (
                t.signal.aborted
                  ? (x = !0)
                  : t.signal.addEventListener("abort", () => {
                      x = !0;
                    }),
                t.signal
              ),
            });
          },
          m = r1(t.options, t.fetchOptions),
          g = async (v, S, T) => {
            if (x) return Promise.reject();
            if (S == null && v.pages.length) return Promise.resolve(v);
            const N = (() => {
                const B = {
                  client: t.client,
                  queryKey: t.queryKey,
                  pageParam: S,
                  direction: T ? "backward" : "forward",
                  meta: t.options.meta,
                };
                return w(B), B;
              })(),
              j = await m(N),
              { maxPages: I } = t.options,
              D = T ? YP : GP;
            return {
              pages: D(v.pages, j, I),
              pageParams: D(v.pageParams, S, I),
            };
          };
        if (s && o.length) {
          const v = s === "backward",
            S = v ? lN : Fm,
            T = { pages: o, pageParams: i },
            E = S(r, T);
          a = await g(T, E, v);
        } else {
          const v = e ?? o.length;
          do {
            const S = l === 0 ? i[0] ?? r.initialPageParam : Fm(r, a);
            if (l > 0 && S == null) break;
            (a = await g(a, S)), l++;
          } while (l < v);
        }
        return a;
      };
      t.options.persister
        ? (t.fetchFn = () => {
            var x, w;
            return (w = (x = t.options).persister) == null
              ? void 0
              : w.call(
                  x,
                  c,
                  {
                    client: t.client,
                    queryKey: t.queryKey,
                    meta: t.options.meta,
                    signal: t.signal,
                  },
                  n
                );
          })
        : (t.fetchFn = c);
    },
  };
}
function Fm(e, { pages: t, pageParams: n }) {
  const r = t.length - 1;
  return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0;
}
function lN(e, { pages: t, pageParams: n }) {
  var r;
  return t.length > 0
    ? (r = e.getPreviousPageParam) == null
      ? void 0
      : r.call(e, t[0], t, n[0], n)
    : void 0;
}
var Se,
  Gn,
  Yn,
  _s,
  Fs,
  Qn,
  Vs,
  zs,
  xy,
  cN =
    ((xy = class {
      constructor(e = {}) {
        se(this, Se);
        se(this, Gn);
        se(this, Yn);
        se(this, _s);
        se(this, Fs);
        se(this, Qn);
        se(this, Vs);
        se(this, zs);
        Q(this, Se, e.queryCache || new sN()),
          Q(this, Gn, e.mutationCache || new aN()),
          Q(this, Yn, e.defaultOptions || {}),
          Q(this, _s, new Map()),
          Q(this, Fs, new Map()),
          Q(this, Qn, 0);
      }
      mount() {
        $i(this, Qn)._++,
          M(this, Qn) === 1 &&
            (Q(
              this,
              Vs,
              s1.subscribe(async (e) => {
                e &&
                  (await this.resumePausedMutations(), M(this, Se).onFocus());
              })
            ),
            Q(
              this,
              zs,
              hl.subscribe(async (e) => {
                e &&
                  (await this.resumePausedMutations(), M(this, Se).onOnline());
              })
            ));
      }
      unmount() {
        var e, t;
        $i(this, Qn)._--,
          M(this, Qn) === 0 &&
            ((e = M(this, Vs)) == null || e.call(this),
            Q(this, Vs, void 0),
            (t = M(this, zs)) == null || t.call(this),
            Q(this, zs, void 0));
      }
      isFetching(e) {
        return M(this, Se).findAll({ ...e, fetchStatus: "fetching" }).length;
      }
      isMutating(e) {
        return M(this, Gn).findAll({ ...e, status: "pending" }).length;
      }
      getQueryData(e) {
        var n;
        const t = this.defaultQueryOptions({ queryKey: e });
        return (n = M(this, Se).get(t.queryHash)) == null
          ? void 0
          : n.state.data;
      }
      ensureQueryData(e) {
        const t = this.defaultQueryOptions(e),
          n = M(this, Se).build(this, t),
          r = n.state.data;
        return r === void 0
          ? this.fetchQuery(e)
          : (e.revalidateIfStale &&
              n.isStaleByTime(hd(t.staleTime, n)) &&
              this.prefetchQuery(t),
            Promise.resolve(r));
      }
      getQueriesData(e) {
        return M(this, Se)
          .findAll(e)
          .map(({ queryKey: t, state: n }) => {
            const r = n.data;
            return [t, r];
          });
      }
      setQueryData(e, t, n) {
        const r = this.defaultQueryOptions({ queryKey: e }),
          s = M(this, Se).get(r.queryHash),
          o = s == null ? void 0 : s.state.data,
          i = BP(t, o);
        if (i !== void 0)
          return M(this, Se)
            .build(this, r)
            .setData(i, { ...n, manual: !0 });
      }
      setQueriesData(e, t, n) {
        return Ye.batch(() =>
          M(this, Se)
            .findAll(e)
            .map(({ queryKey: r }) => [r, this.setQueryData(r, t, n)])
        );
      }
      getQueryState(e) {
        var n;
        const t = this.defaultQueryOptions({ queryKey: e });
        return (n = M(this, Se).get(t.queryHash)) == null ? void 0 : n.state;
      }
      removeQueries(e) {
        const t = M(this, Se);
        Ye.batch(() => {
          t.findAll(e).forEach((n) => {
            t.remove(n);
          });
        });
      }
      resetQueries(e, t) {
        const n = M(this, Se);
        return Ye.batch(
          () => (
            n.findAll(e).forEach((r) => {
              r.reset();
            }),
            this.refetchQueries({ type: "active", ...e }, t)
          )
        );
      }
      cancelQueries(e, t = {}) {
        const n = { revert: !0, ...t },
          r = Ye.batch(() =>
            M(this, Se)
              .findAll(e)
              .map((s) => s.cancel(n))
          );
        return Promise.all(r).then(_t).catch(_t);
      }
      invalidateQueries(e, t = {}) {
        return Ye.batch(
          () => (
            M(this, Se)
              .findAll(e)
              .forEach((n) => {
                n.invalidate();
              }),
            (e == null ? void 0 : e.refetchType) === "none"
              ? Promise.resolve()
              : this.refetchQueries(
                  {
                    ...e,
                    type:
                      (e == null ? void 0 : e.refetchType) ??
                      (e == null ? void 0 : e.type) ??
                      "active",
                  },
                  t
                )
          )
        );
      }
      refetchQueries(e, t = {}) {
        const n = { ...t, cancelRefetch: t.cancelRefetch ?? !0 },
          r = Ye.batch(() =>
            M(this, Se)
              .findAll(e)
              .filter((s) => !s.isDisabled() && !s.isStatic())
              .map((s) => {
                let o = s.fetch(void 0, n);
                return (
                  n.throwOnError || (o = o.catch(_t)),
                  s.state.fetchStatus === "paused" ? Promise.resolve() : o
                );
              })
          );
        return Promise.all(r).then(_t);
      }
      fetchQuery(e) {
        const t = this.defaultQueryOptions(e);
        t.retry === void 0 && (t.retry = !1);
        const n = M(this, Se).build(this, t);
        return n.isStaleByTime(hd(t.staleTime, n))
          ? n.fetch(t)
          : Promise.resolve(n.state.data);
      }
      prefetchQuery(e) {
        return this.fetchQuery(e).then(_t).catch(_t);
      }
      fetchInfiniteQuery(e) {
        return (e.behavior = _m(e.pages)), this.fetchQuery(e);
      }
      prefetchInfiniteQuery(e) {
        return this.fetchInfiniteQuery(e).then(_t).catch(_t);
      }
      ensureInfiniteQueryData(e) {
        return (e.behavior = _m(e.pages)), this.ensureQueryData(e);
      }
      resumePausedMutations() {
        return hl.isOnline()
          ? M(this, Gn).resumePausedMutations()
          : Promise.resolve();
      }
      getQueryCache() {
        return M(this, Se);
      }
      getMutationCache() {
        return M(this, Gn);
      }
      getDefaultOptions() {
        return M(this, Yn);
      }
      setDefaultOptions(e) {
        Q(this, Yn, e);
      }
      setQueryDefaults(e, t) {
        M(this, _s).set(hi(e), { queryKey: e, defaultOptions: t });
      }
      getQueryDefaults(e) {
        const t = [...M(this, _s).values()],
          n = {};
        return (
          t.forEach((r) => {
            pi(e, r.queryKey) && Object.assign(n, r.defaultOptions);
          }),
          n
        );
      }
      setMutationDefaults(e, t) {
        M(this, Fs).set(hi(e), { mutationKey: e, defaultOptions: t });
      }
      getMutationDefaults(e) {
        const t = [...M(this, Fs).values()],
          n = {};
        return (
          t.forEach((r) => {
            pi(e, r.mutationKey) && Object.assign(n, r.defaultOptions);
          }),
          n
        );
      }
      defaultQueryOptions(e) {
        if (e._defaulted) return e;
        const t = {
          ...M(this, Yn).queries,
          ...this.getQueryDefaults(e.queryKey),
          ...e,
          _defaulted: !0,
        };
        return (
          t.queryHash || (t.queryHash = th(t.queryKey, t)),
          t.refetchOnReconnect === void 0 &&
            (t.refetchOnReconnect = t.networkMode !== "always"),
          t.throwOnError === void 0 && (t.throwOnError = !!t.suspense),
          !t.networkMode && t.persister && (t.networkMode = "offlineFirst"),
          t.queryFn === nh && (t.enabled = !1),
          t
        );
      }
      defaultMutationOptions(e) {
        return e != null && e._defaulted
          ? e
          : {
              ...M(this, Yn).mutations,
              ...((e == null ? void 0 : e.mutationKey) &&
                this.getMutationDefaults(e.mutationKey)),
              ...e,
              _defaulted: !0,
            };
      }
      clear() {
        M(this, Se).clear(), M(this, Gn).clear();
      }
    }),
    (Se = new WeakMap()),
    (Gn = new WeakMap()),
    (Yn = new WeakMap()),
    (_s = new WeakMap()),
    (Fs = new WeakMap()),
    (Qn = new WeakMap()),
    (Vs = new WeakMap()),
    (zs = new WeakMap()),
    xy),
  uN = y.createContext(void 0),
  dN = ({ client: e, children: t }) => (
    y.useEffect(
      () => (
        e.mount(),
        () => {
          e.unmount();
        }
      ),
      [e]
    ),
    u.jsx(uN.Provider, { value: e, children: t })
  );
/**
 * @remix-run/router v1.23.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function mi() {
  return (
    (mi = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    mi.apply(this, arguments)
  );
}
var Zn;
(function (e) {
  (e.Pop = "POP"), (e.Push = "PUSH"), (e.Replace = "REPLACE");
})(Zn || (Zn = {}));
const Vm = "popstate";
function fN(e) {
  e === void 0 && (e = {});
  function t(r, s) {
    let { pathname: o, search: i, hash: a } = r.location;
    return md(
      "",
      { pathname: o, search: i, hash: a },
      (s.state && s.state.usr) || null,
      (s.state && s.state.key) || "default"
    );
  }
  function n(r, s) {
    return typeof s == "string" ? s : pl(s);
  }
  return pN(t, n, null, e);
}
function Ne(e, t) {
  if (e === !1 || e === null || typeof e > "u") throw new Error(t);
}
function c1(e, t) {
  if (!e) {
    typeof console < "u" && console.warn(t);
    try {
      throw new Error(t);
    } catch {}
  }
}
function hN() {
  return Math.random().toString(36).substr(2, 8);
}
function zm(e, t) {
  return { usr: e.state, key: e.key, idx: t };
}
function md(e, t, n, r) {
  return (
    n === void 0 && (n = null),
    mi(
      { pathname: typeof e == "string" ? e : e.pathname, search: "", hash: "" },
      typeof t == "string" ? so(t) : t,
      { state: n, key: (t && t.key) || r || hN() }
    )
  );
}
function pl(e) {
  let { pathname: t = "/", search: n = "", hash: r = "" } = e;
  return (
    n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n),
    r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r),
    t
  );
}
function so(e) {
  let t = {};
  if (e) {
    let n = e.indexOf("#");
    n >= 0 && ((t.hash = e.substr(n)), (e = e.substr(0, n)));
    let r = e.indexOf("?");
    r >= 0 && ((t.search = e.substr(r)), (e = e.substr(0, r))),
      e && (t.pathname = e);
  }
  return t;
}
function pN(e, t, n, r) {
  r === void 0 && (r = {});
  let { window: s = document.defaultView, v5Compat: o = !1 } = r,
    i = s.history,
    a = Zn.Pop,
    l = null,
    c = d();
  c == null && ((c = 0), i.replaceState(mi({}, i.state, { idx: c }), ""));
  function d() {
    return (i.state || { idx: null }).idx;
  }
  function f() {
    a = Zn.Pop;
    let w = d(),
      m = w == null ? null : w - c;
    (c = w), l && l({ action: a, location: x.location, delta: m });
  }
  function h(w, m) {
    a = Zn.Push;
    let g = md(x.location, w, m);
    c = d() + 1;
    let v = zm(g, c),
      S = x.createHref(g);
    try {
      i.pushState(v, "", S);
    } catch (T) {
      if (T instanceof DOMException && T.name === "DataCloneError") throw T;
      s.location.assign(S);
    }
    o && l && l({ action: a, location: x.location, delta: 1 });
  }
  function p(w, m) {
    a = Zn.Replace;
    let g = md(x.location, w, m);
    c = d();
    let v = zm(g, c),
      S = x.createHref(g);
    i.replaceState(v, "", S),
      o && l && l({ action: a, location: x.location, delta: 0 });
  }
  function b(w) {
    let m = s.location.origin !== "null" ? s.location.origin : s.location.href,
      g = typeof w == "string" ? w : pl(w);
    return (
      (g = g.replace(/ $/, "%20")),
      Ne(
        m,
        "No window.location.(origin|href) available to create URL for href: " +
          g
      ),
      new URL(g, m)
    );
  }
  let x = {
    get action() {
      return a;
    },
    get location() {
      return e(s, i);
    },
    listen(w) {
      if (l) throw new Error("A history only accepts one active listener");
      return (
        s.addEventListener(Vm, f),
        (l = w),
        () => {
          s.removeEventListener(Vm, f), (l = null);
        }
      );
    },
    createHref(w) {
      return t(s, w);
    },
    createURL: b,
    encodeLocation(w) {
      let m = b(w);
      return { pathname: m.pathname, search: m.search, hash: m.hash };
    },
    push: h,
    replace: p,
    go(w) {
      return i.go(w);
    },
  };
  return x;
}
var Bm;
(function (e) {
  (e.data = "data"),
    (e.deferred = "deferred"),
    (e.redirect = "redirect"),
    (e.error = "error");
})(Bm || (Bm = {}));
function mN(e, t, n) {
  return n === void 0 && (n = "/"), gN(e, t, n, !1);
}
function gN(e, t, n, r) {
  let s = typeof t == "string" ? so(t) : t,
    o = rh(s.pathname || "/", n);
  if (o == null) return null;
  let i = u1(e);
  yN(i);
  let a = null;
  for (let l = 0; a == null && l < i.length; ++l) {
    let c = NN(o);
    a = EN(i[l], c, r);
  }
  return a;
}
function u1(e, t, n, r) {
  t === void 0 && (t = []), n === void 0 && (n = []), r === void 0 && (r = "");
  let s = (o, i, a) => {
    let l = {
      relativePath: a === void 0 ? o.path || "" : a,
      caseSensitive: o.caseSensitive === !0,
      childrenIndex: i,
      route: o,
    };
    l.relativePath.startsWith("/") &&
      (Ne(
        l.relativePath.startsWith(r),
        'Absolute route path "' +
          l.relativePath +
          '" nested under path ' +
          ('"' + r + '" is not valid. An absolute child route path ') +
          "must start with the combined path of all its parent routes."
      ),
      (l.relativePath = l.relativePath.slice(r.length)));
    let c = lr([r, l.relativePath]),
      d = n.concat(l);
    o.children &&
      o.children.length > 0 &&
      (Ne(
        o.index !== !0,
        "Index routes must not have child routes. Please remove " +
          ('all child routes from route path "' + c + '".')
      ),
      u1(o.children, t, d, c)),
      !(o.path == null && !o.index) &&
        t.push({ path: c, score: CN(c, o.index), routesMeta: d });
  };
  return (
    e.forEach((o, i) => {
      var a;
      if (o.path === "" || !((a = o.path) != null && a.includes("?"))) s(o, i);
      else for (let l of d1(o.path)) s(o, i, l);
    }),
    t
  );
}
function d1(e) {
  let t = e.split("/");
  if (t.length === 0) return [];
  let [n, ...r] = t,
    s = n.endsWith("?"),
    o = n.replace(/\?$/, "");
  if (r.length === 0) return s ? [o, ""] : [o];
  let i = d1(r.join("/")),
    a = [];
  return (
    a.push(...i.map((l) => (l === "" ? o : [o, l].join("/")))),
    s && a.push(...i),
    a.map((l) => (e.startsWith("/") && l === "" ? "/" : l))
  );
}
function yN(e) {
  e.sort((t, n) =>
    t.score !== n.score
      ? n.score - t.score
      : TN(
          t.routesMeta.map((r) => r.childrenIndex),
          n.routesMeta.map((r) => r.childrenIndex)
        )
  );
}
const vN = /^:[\w-]+$/,
  xN = 3,
  wN = 2,
  bN = 1,
  SN = 10,
  kN = -2,
  $m = (e) => e === "*";
function CN(e, t) {
  let n = e.split("/"),
    r = n.length;
  return (
    n.some($m) && (r += kN),
    t && (r += wN),
    n
      .filter((s) => !$m(s))
      .reduce((s, o) => s + (vN.test(o) ? xN : o === "" ? bN : SN), r)
  );
}
function TN(e, t) {
  return e.length === t.length && e.slice(0, -1).every((r, s) => r === t[s])
    ? e[e.length - 1] - t[t.length - 1]
    : 0;
}
function EN(e, t, n) {
  let { routesMeta: r } = e,
    s = {},
    o = "/",
    i = [];
  for (let a = 0; a < r.length; ++a) {
    let l = r[a],
      c = a === r.length - 1,
      d = o === "/" ? t : t.slice(o.length) || "/",
      f = Um(
        { path: l.relativePath, caseSensitive: l.caseSensitive, end: c },
        d
      ),
      h = l.route;
    if (
      (!f &&
        c &&
        n &&
        !r[r.length - 1].route.index &&
        (f = Um(
          { path: l.relativePath, caseSensitive: l.caseSensitive, end: !1 },
          d
        )),
      !f)
    )
      return null;
    Object.assign(s, f.params),
      i.push({
        params: s,
        pathname: lr([o, f.pathname]),
        pathnameBase: MN(lr([o, f.pathnameBase])),
        route: h,
      }),
      f.pathnameBase !== "/" && (o = lr([o, f.pathnameBase]));
  }
  return i;
}
function Um(e, t) {
  typeof e == "string" && (e = { path: e, caseSensitive: !1, end: !0 });
  let [n, r] = PN(e.path, e.caseSensitive, e.end),
    s = t.match(n);
  if (!s) return null;
  let o = s[0],
    i = o.replace(/(.)\/+$/, "$1"),
    a = s.slice(1);
  return {
    params: r.reduce((c, d, f) => {
      let { paramName: h, isOptional: p } = d;
      if (h === "*") {
        let x = a[f] || "";
        i = o.slice(0, o.length - x.length).replace(/(.)\/+$/, "$1");
      }
      const b = a[f];
      return (
        p && !b ? (c[h] = void 0) : (c[h] = (b || "").replace(/%2F/g, "/")), c
      );
    }, {}),
    pathname: o,
    pathnameBase: i,
    pattern: e,
  };
}
function PN(e, t, n) {
  t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    c1(
      e === "*" || !e.endsWith("*") || e.endsWith("/*"),
      'Route path "' +
        e +
        '" will be treated as if it were ' +
        ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') +
        "always follow a `/` in the pattern. To get rid of this warning, " +
        ('please change the route path to "' + e.replace(/\*$/, "/*") + '".')
    );
  let r = [],
    s =
      "^" +
      e
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (i, a, l) => (
            r.push({ paramName: a, isOptional: l != null }),
            l ? "/?([^\\/]+)?" : "/([^\\/]+)"
          )
        );
  return (
    e.endsWith("*")
      ? (r.push({ paramName: "*" }),
        (s += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : n
      ? (s += "\\/*$")
      : e !== "" && e !== "/" && (s += "(?:(?=\\/|$))"),
    [new RegExp(s, t ? void 0 : "i"), r]
  );
}
function NN(e) {
  try {
    return e
      .split("/")
      .map((t) => decodeURIComponent(t).replace(/\//g, "%2F"))
      .join("/");
  } catch (t) {
    return (
      c1(
        !1,
        'The URL path "' +
          e +
          '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' +
          ("encoding (" + t + ").")
      ),
      e
    );
  }
}
function rh(e, t) {
  if (t === "/") return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
  let n = t.endsWith("/") ? t.length - 1 : t.length,
    r = e.charAt(n);
  return r && r !== "/" ? null : e.slice(n) || "/";
}
function jN(e, t) {
  t === void 0 && (t = "/");
  let {
    pathname: n,
    search: r = "",
    hash: s = "",
  } = typeof e == "string" ? so(e) : e;
  return {
    pathname: n ? (n.startsWith("/") ? n : RN(n, t)) : t,
    search: DN(r),
    hash: IN(s),
  };
}
function RN(e, t) {
  let n = t.replace(/\/+$/, "").split("/");
  return (
    e.split("/").forEach((s) => {
      s === ".." ? n.length > 1 && n.pop() : s !== "." && n.push(s);
    }),
    n.length > 1 ? n.join("/") : "/"
  );
}
function Wc(e, t, n, r) {
  return (
    "Cannot include a '" +
    e +
    "' character in a manually specified " +
    ("`to." +
      t +
      "` field [" +
      JSON.stringify(r) +
      "].  Please separate it out to the ") +
    ("`to." + n + "` field. Alternatively you may provide the full path as ") +
    'a string in <Link to="..."> and the router will parse it for you.'
  );
}
function AN(e) {
  return e.filter(
    (t, n) => n === 0 || (t.route.path && t.route.path.length > 0)
  );
}
function f1(e, t) {
  let n = AN(e);
  return t
    ? n.map((r, s) => (s === n.length - 1 ? r.pathname : r.pathnameBase))
    : n.map((r) => r.pathnameBase);
}
function h1(e, t, n, r) {
  r === void 0 && (r = !1);
  let s;
  typeof e == "string"
    ? (s = so(e))
    : ((s = mi({}, e)),
      Ne(
        !s.pathname || !s.pathname.includes("?"),
        Wc("?", "pathname", "search", s)
      ),
      Ne(
        !s.pathname || !s.pathname.includes("#"),
        Wc("#", "pathname", "hash", s)
      ),
      Ne(!s.search || !s.search.includes("#"), Wc("#", "search", "hash", s)));
  let o = e === "" || s.pathname === "",
    i = o ? "/" : s.pathname,
    a;
  if (i == null) a = n;
  else {
    let f = t.length - 1;
    if (!r && i.startsWith("..")) {
      let h = i.split("/");
      for (; h[0] === ".."; ) h.shift(), (f -= 1);
      s.pathname = h.join("/");
    }
    a = f >= 0 ? t[f] : "/";
  }
  let l = jN(s, a),
    c = i && i !== "/" && i.endsWith("/"),
    d = (o || i === ".") && n.endsWith("/");
  return !l.pathname.endsWith("/") && (c || d) && (l.pathname += "/"), l;
}
const lr = (e) => e.join("/").replace(/\/\/+/g, "/"),
  MN = (e) => e.replace(/\/+$/, "").replace(/^\/*/, "/"),
  DN = (e) => (!e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e),
  IN = (e) => (!e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e);
function LN(e) {
  return (
    e != null &&
    typeof e.status == "number" &&
    typeof e.statusText == "string" &&
    typeof e.internal == "boolean" &&
    "data" in e
  );
}
const p1 = ["post", "put", "patch", "delete"];
new Set(p1);
const ON = ["get", ...p1];
new Set(ON);
/**
 * React Router v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function gi() {
  return (
    (gi = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    gi.apply(this, arguments)
  );
}
const sh = y.createContext(null),
  _N = y.createContext(null),
  Zr = y.createContext(null),
  Zl = y.createContext(null),
  Jr = y.createContext({ outlet: null, matches: [], isDataRoute: !1 }),
  m1 = y.createContext(null);
function FN(e, t) {
  let { relative: n } = t === void 0 ? {} : t;
  Di() || Ne(!1);
  let { basename: r, navigator: s } = y.useContext(Zr),
    { hash: o, pathname: i, search: a } = y1(e, { relative: n }),
    l = i;
  return (
    r !== "/" && (l = i === "/" ? r : lr([r, i])),
    s.createHref({ pathname: l, search: a, hash: o })
  );
}
function Di() {
  return y.useContext(Zl) != null;
}
function Ii() {
  return Di() || Ne(!1), y.useContext(Zl).location;
}
function g1(e) {
  y.useContext(Zr).static || y.useLayoutEffect(e);
}
function VN() {
  let { isDataRoute: e } = y.useContext(Jr);
  return e ? ZN() : zN();
}
function zN() {
  Di() || Ne(!1);
  let e = y.useContext(sh),
    { basename: t, future: n, navigator: r } = y.useContext(Zr),
    { matches: s } = y.useContext(Jr),
    { pathname: o } = Ii(),
    i = JSON.stringify(f1(s, n.v7_relativeSplatPath)),
    a = y.useRef(!1);
  return (
    g1(() => {
      a.current = !0;
    }),
    y.useCallback(
      function (c, d) {
        if ((d === void 0 && (d = {}), !a.current)) return;
        if (typeof c == "number") {
          r.go(c);
          return;
        }
        let f = h1(c, JSON.parse(i), o, d.relative === "path");
        e == null &&
          t !== "/" &&
          (f.pathname = f.pathname === "/" ? t : lr([t, f.pathname])),
          (d.replace ? r.replace : r.push)(f, d.state, d);
      },
      [t, r, i, o, e]
    )
  );
}
function y1(e, t) {
  let { relative: n } = t === void 0 ? {} : t,
    { future: r } = y.useContext(Zr),
    { matches: s } = y.useContext(Jr),
    { pathname: o } = Ii(),
    i = JSON.stringify(f1(s, r.v7_relativeSplatPath));
  return y.useMemo(() => h1(e, JSON.parse(i), o, n === "path"), [e, i, o, n]);
}
function BN(e, t) {
  return $N(e, t);
}
function $N(e, t, n, r) {
  Di() || Ne(!1);
  let { navigator: s } = y.useContext(Zr),
    { matches: o } = y.useContext(Jr),
    i = o[o.length - 1],
    a = i ? i.params : {};
  i && i.pathname;
  let l = i ? i.pathnameBase : "/";
  i && i.route;
  let c = Ii(),
    d;
  if (t) {
    var f;
    let w = typeof t == "string" ? so(t) : t;
    l === "/" || ((f = w.pathname) != null && f.startsWith(l)) || Ne(!1),
      (d = w);
  } else d = c;
  let h = d.pathname || "/",
    p = h;
  if (l !== "/") {
    let w = l.replace(/^\//, "").split("/");
    p = "/" + h.replace(/^\//, "").split("/").slice(w.length).join("/");
  }
  let b = mN(e, { pathname: p }),
    x = GN(
      b &&
        b.map((w) =>
          Object.assign({}, w, {
            params: Object.assign({}, a, w.params),
            pathname: lr([
              l,
              s.encodeLocation
                ? s.encodeLocation(w.pathname).pathname
                : w.pathname,
            ]),
            pathnameBase:
              w.pathnameBase === "/"
                ? l
                : lr([
                    l,
                    s.encodeLocation
                      ? s.encodeLocation(w.pathnameBase).pathname
                      : w.pathnameBase,
                  ]),
          })
        ),
      o,
      n,
      r
    );
  return t && x
    ? y.createElement(
        Zl.Provider,
        {
          value: {
            location: gi(
              {
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default",
              },
              d
            ),
            navigationType: Zn.Pop,
          },
        },
        x
      )
    : x;
}
function UN() {
  let e = qN(),
    t = LN(e)
      ? e.status + " " + e.statusText
      : e instanceof Error
      ? e.message
      : JSON.stringify(e),
    n = e instanceof Error ? e.stack : null,
    s = { padding: "0.5rem", backgroundColor: "rgba(200,200,200, 0.5)" };
  return y.createElement(
    y.Fragment,
    null,
    y.createElement("h2", null, "Unexpected Application Error!"),
    y.createElement("h3", { style: { fontStyle: "italic" } }, t),
    n ? y.createElement("pre", { style: s }, n) : null,
    null
  );
}
const WN = y.createElement(UN, null);
class HN extends y.Component {
  constructor(t) {
    super(t),
      (this.state = {
        location: t.location,
        revalidation: t.revalidation,
        error: t.error,
      });
  }
  static getDerivedStateFromError(t) {
    return { error: t };
  }
  static getDerivedStateFromProps(t, n) {
    return n.location !== t.location ||
      (n.revalidation !== "idle" && t.revalidation === "idle")
      ? { error: t.error, location: t.location, revalidation: t.revalidation }
      : {
          error: t.error !== void 0 ? t.error : n.error,
          location: n.location,
          revalidation: t.revalidation || n.revalidation,
        };
  }
  componentDidCatch(t, n) {
    console.error(
      "React Router caught the following error during render",
      t,
      n
    );
  }
  render() {
    return this.state.error !== void 0
      ? y.createElement(
          Jr.Provider,
          { value: this.props.routeContext },
          y.createElement(m1.Provider, {
            value: this.state.error,
            children: this.props.component,
          })
        )
      : this.props.children;
  }
}
function KN(e) {
  let { routeContext: t, match: n, children: r } = e,
    s = y.useContext(sh);
  return (
    s &&
      s.static &&
      s.staticContext &&
      (n.route.errorElement || n.route.ErrorBoundary) &&
      (s.staticContext._deepestRenderedBoundaryId = n.route.id),
    y.createElement(Jr.Provider, { value: t }, r)
  );
}
function GN(e, t, n, r) {
  var s;
  if (
    (t === void 0 && (t = []),
    n === void 0 && (n = null),
    r === void 0 && (r = null),
    e == null)
  ) {
    var o;
    if (!n) return null;
    if (n.errors) e = n.matches;
    else if (
      (o = r) != null &&
      o.v7_partialHydration &&
      t.length === 0 &&
      !n.initialized &&
      n.matches.length > 0
    )
      e = n.matches;
    else return null;
  }
  let i = e,
    a = (s = n) == null ? void 0 : s.errors;
  if (a != null) {
    let d = i.findIndex(
      (f) => f.route.id && (a == null ? void 0 : a[f.route.id]) !== void 0
    );
    d >= 0 || Ne(!1), (i = i.slice(0, Math.min(i.length, d + 1)));
  }
  let l = !1,
    c = -1;
  if (n && r && r.v7_partialHydration)
    for (let d = 0; d < i.length; d++) {
      let f = i[d];
      if (
        ((f.route.HydrateFallback || f.route.hydrateFallbackElement) && (c = d),
        f.route.id)
      ) {
        let { loaderData: h, errors: p } = n,
          b =
            f.route.loader &&
            h[f.route.id] === void 0 &&
            (!p || p[f.route.id] === void 0);
        if (f.route.lazy || b) {
          (l = !0), c >= 0 ? (i = i.slice(0, c + 1)) : (i = [i[0]]);
          break;
        }
      }
    }
  return i.reduceRight((d, f, h) => {
    let p,
      b = !1,
      x = null,
      w = null;
    n &&
      ((p = a && f.route.id ? a[f.route.id] : void 0),
      (x = f.route.errorElement || WN),
      l &&
        (c < 0 && h === 0
          ? ((b = !0), (w = null))
          : c === h &&
            ((b = !0), (w = f.route.hydrateFallbackElement || null))));
    let m = t.concat(i.slice(0, h + 1)),
      g = () => {
        let v;
        return (
          p
            ? (v = x)
            : b
            ? (v = w)
            : f.route.Component
            ? (v = y.createElement(f.route.Component, null))
            : f.route.element
            ? (v = f.route.element)
            : (v = d),
          y.createElement(KN, {
            match: f,
            routeContext: { outlet: d, matches: m, isDataRoute: n != null },
            children: v,
          })
        );
      };
    return n && (f.route.ErrorBoundary || f.route.errorElement || h === 0)
      ? y.createElement(HN, {
          location: n.location,
          revalidation: n.revalidation,
          component: x,
          error: p,
          children: g(),
          routeContext: { outlet: null, matches: m, isDataRoute: !0 },
        })
      : g();
  }, null);
}
var v1 = (function (e) {
    return (
      (e.UseBlocker = "useBlocker"),
      (e.UseRevalidator = "useRevalidator"),
      (e.UseNavigateStable = "useNavigate"),
      e
    );
  })(v1 || {}),
  ml = (function (e) {
    return (
      (e.UseBlocker = "useBlocker"),
      (e.UseLoaderData = "useLoaderData"),
      (e.UseActionData = "useActionData"),
      (e.UseRouteError = "useRouteError"),
      (e.UseNavigation = "useNavigation"),
      (e.UseRouteLoaderData = "useRouteLoaderData"),
      (e.UseMatches = "useMatches"),
      (e.UseRevalidator = "useRevalidator"),
      (e.UseNavigateStable = "useNavigate"),
      (e.UseRouteId = "useRouteId"),
      e
    );
  })(ml || {});
function YN(e) {
  let t = y.useContext(sh);
  return t || Ne(!1), t;
}
function QN(e) {
  let t = y.useContext(_N);
  return t || Ne(!1), t;
}
function XN(e) {
  let t = y.useContext(Jr);
  return t || Ne(!1), t;
}
function x1(e) {
  let t = XN(),
    n = t.matches[t.matches.length - 1];
  return n.route.id || Ne(!1), n.route.id;
}
function qN() {
  var e;
  let t = y.useContext(m1),
    n = QN(ml.UseRouteError),
    r = x1(ml.UseRouteError);
  return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r];
}
function ZN() {
  let { router: e } = YN(v1.UseNavigateStable),
    t = x1(ml.UseNavigateStable),
    n = y.useRef(!1);
  return (
    g1(() => {
      n.current = !0;
    }),
    y.useCallback(
      function (s, o) {
        o === void 0 && (o = {}),
          n.current &&
            (typeof s == "number"
              ? e.navigate(s)
              : e.navigate(s, gi({ fromRouteId: t }, o)));
      },
      [e, t]
    )
  );
}
function JN(e, t) {
  e == null || e.v7_startTransition, e == null || e.v7_relativeSplatPath;
}
function Ao(e) {
  Ne(!1);
}
function ej(e) {
  let {
    basename: t = "/",
    children: n = null,
    location: r,
    navigationType: s = Zn.Pop,
    navigator: o,
    static: i = !1,
    future: a,
  } = e;
  Di() && Ne(!1);
  let l = t.replace(/^\/*/, "/"),
    c = y.useMemo(
      () => ({
        basename: l,
        navigator: o,
        static: i,
        future: gi({ v7_relativeSplatPath: !1 }, a),
      }),
      [l, a, o, i]
    );
  typeof r == "string" && (r = so(r));
  let {
      pathname: d = "/",
      search: f = "",
      hash: h = "",
      state: p = null,
      key: b = "default",
    } = r,
    x = y.useMemo(() => {
      let w = rh(d, l);
      return w == null
        ? null
        : {
            location: { pathname: w, search: f, hash: h, state: p, key: b },
            navigationType: s,
          };
    }, [l, d, f, h, p, b, s]);
  return x == null
    ? null
    : y.createElement(
        Zr.Provider,
        { value: c },
        y.createElement(Zl.Provider, { children: n, value: x })
      );
}
function tj(e) {
  let { children: t, location: n } = e;
  return BN(gd(t), n);
}
new Promise(() => {});
function gd(e, t) {
  t === void 0 && (t = []);
  let n = [];
  return (
    y.Children.forEach(e, (r, s) => {
      if (!y.isValidElement(r)) return;
      let o = [...t, s];
      if (r.type === y.Fragment) {
        n.push.apply(n, gd(r.props.children, o));
        return;
      }
      r.type !== Ao && Ne(!1), !r.props.index || !r.props.children || Ne(!1);
      let i = {
        id: r.props.id || o.join("-"),
        caseSensitive: r.props.caseSensitive,
        element: r.props.element,
        Component: r.props.Component,
        index: r.props.index,
        path: r.props.path,
        loader: r.props.loader,
        action: r.props.action,
        errorElement: r.props.errorElement,
        ErrorBoundary: r.props.ErrorBoundary,
        hasErrorBoundary:
          r.props.ErrorBoundary != null || r.props.errorElement != null,
        shouldRevalidate: r.props.shouldRevalidate,
        handle: r.props.handle,
        lazy: r.props.lazy,
      };
      r.props.children && (i.children = gd(r.props.children, o)), n.push(i);
    }),
    n
  );
}
/**
 * React Router DOM v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function yd() {
  return (
    (yd = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    yd.apply(this, arguments)
  );
}
function nj(e, t) {
  if (e == null) return {};
  var n = {},
    r = Object.keys(e),
    s,
    o;
  for (o = 0; o < r.length; o++)
    (s = r[o]), !(t.indexOf(s) >= 0) && (n[s] = e[s]);
  return n;
}
function rj(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
function sj(e, t) {
  return e.button === 0 && (!t || t === "_self") && !rj(e);
}
const oj = [
    "onClick",
    "relative",
    "reloadDocument",
    "replace",
    "state",
    "target",
    "to",
    "preventScrollReset",
    "viewTransition",
  ],
  ij = "6";
try {
  window.__reactRouterVersion = ij;
} catch {}
const aj = "startTransition",
  Wm = Yd[aj];
function lj(e) {
  let { basename: t, children: n, future: r, window: s } = e,
    o = y.useRef();
  o.current == null && (o.current = fN({ window: s, v5Compat: !0 }));
  let i = o.current,
    [a, l] = y.useState({ action: i.action, location: i.location }),
    { v7_startTransition: c } = r || {},
    d = y.useCallback(
      (f) => {
        c && Wm ? Wm(() => l(f)) : l(f);
      },
      [l, c]
    );
  return (
    y.useLayoutEffect(() => i.listen(d), [i, d]),
    y.useEffect(() => JN(r), [r]),
    y.createElement(ej, {
      basename: t,
      children: n,
      location: a.location,
      navigationType: a.action,
      navigator: i,
      future: r,
    })
  );
}
const cj =
    typeof window < "u" &&
    typeof window.document < "u" &&
    typeof window.document.createElement < "u",
  uj = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  Mo = y.forwardRef(function (t, n) {
    let {
        onClick: r,
        relative: s,
        reloadDocument: o,
        replace: i,
        state: a,
        target: l,
        to: c,
        preventScrollReset: d,
        viewTransition: f,
      } = t,
      h = nj(t, oj),
      { basename: p } = y.useContext(Zr),
      b,
      x = !1;
    if (typeof c == "string" && uj.test(c) && ((b = c), cj))
      try {
        let v = new URL(window.location.href),
          S = c.startsWith("//") ? new URL(v.protocol + c) : new URL(c),
          T = rh(S.pathname, p);
        S.origin === v.origin && T != null
          ? (c = T + S.search + S.hash)
          : (x = !0);
      } catch {}
    let w = FN(c, { relative: s }),
      m = dj(c, {
        replace: i,
        state: a,
        target: l,
        preventScrollReset: d,
        relative: s,
        viewTransition: f,
      });
    function g(v) {
      r && r(v), v.defaultPrevented || m(v);
    }
    return y.createElement(
      "a",
      yd({}, h, { href: b || w, onClick: x || o ? r : g, ref: n, target: l })
    );
  });
var Hm;
(function (e) {
  (e.UseScrollRestoration = "useScrollRestoration"),
    (e.UseSubmit = "useSubmit"),
    (e.UseSubmitFetcher = "useSubmitFetcher"),
    (e.UseFetcher = "useFetcher"),
    (e.useViewTransitionState = "useViewTransitionState");
})(Hm || (Hm = {}));
var Km;
(function (e) {
  (e.UseFetcher = "useFetcher"),
    (e.UseFetchers = "useFetchers"),
    (e.UseScrollRestoration = "useScrollRestoration");
})(Km || (Km = {}));
function dj(e, t) {
  let {
      target: n,
      replace: r,
      state: s,
      preventScrollReset: o,
      relative: i,
      viewTransition: a,
    } = t === void 0 ? {} : t,
    l = VN(),
    c = Ii(),
    d = y1(e, { relative: i });
  return y.useCallback(
    (f) => {
      if (sj(f, n)) {
        f.preventDefault();
        let h = r !== void 0 ? r : pl(c) === pl(d);
        l(e, {
          replace: h,
          state: s,
          preventScrollReset: o,
          relative: i,
          viewTransition: a,
        });
      }
    },
    [c, l, d, r, s, n, e, o, i, a]
  );
}
const oh = y.createContext({});
function ih(e) {
  const t = y.useRef(null);
  return t.current === null && (t.current = e()), t.current;
}
const ah = typeof window < "u",
  w1 = ah ? y.useLayoutEffect : y.useEffect,
  Jl = y.createContext(null);
function lh(e, t) {
  e.indexOf(t) === -1 && e.push(t);
}
function ch(e, t) {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}
const Nn = (e, t, n) => (n > t ? t : n < e ? e : n);
let gl = () => {};
const jn = {},
  b1 = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e);
function S1(e) {
  return typeof e == "object" && e !== null;
}
const k1 = (e) => /^0[^.\s]+$/u.test(e);
function uh(e) {
  let t;
  return () => (t === void 0 && (t = e()), t);
}
const Ct = (e) => e,
  fj = (e, t) => (n) => t(e(n)),
  Li = (...e) => e.reduce(fj),
  yi = (e, t, n) => {
    const r = t - e;
    return r === 0 ? 1 : (n - e) / r;
  };
class dh {
  constructor() {
    this.subscriptions = [];
  }
  add(t) {
    return lh(this.subscriptions, t), () => ch(this.subscriptions, t);
  }
  notify(t, n, r) {
    const s = this.subscriptions.length;
    if (s)
      if (s === 1) this.subscriptions[0](t, n, r);
      else
        for (let o = 0; o < s; o++) {
          const i = this.subscriptions[o];
          i && i(t, n, r);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const ln = (e) => e * 1e3,
  St = (e) => e / 1e3;
function C1(e, t) {
  return t ? e * (1e3 / t) : 0;
}
const T1 = (e, t, n) =>
    (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e,
  hj = 1e-7,
  pj = 12;
function mj(e, t, n, r, s) {
  let o,
    i,
    a = 0;
  do (i = t + (n - t) / 2), (o = T1(i, r, s) - e), o > 0 ? (n = i) : (t = i);
  while (Math.abs(o) > hj && ++a < pj);
  return i;
}
function Oi(e, t, n, r) {
  if (e === t && n === r) return Ct;
  const s = (o) => mj(o, 0, 1, e, n);
  return (o) => (o === 0 || o === 1 ? o : T1(s(o), t, r));
}
const E1 = (e) => (t) => t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2,
  P1 = (e) => (t) => 1 - e(1 - t),
  N1 = Oi(0.33, 1.53, 0.69, 0.99),
  fh = P1(N1),
  j1 = E1(fh),
  R1 = (e) =>
    (e *= 2) < 1 ? 0.5 * fh(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1))),
  hh = (e) => 1 - Math.sin(Math.acos(e)),
  A1 = P1(hh),
  M1 = E1(hh),
  gj = Oi(0.42, 0, 1, 1),
  yj = Oi(0, 0, 0.58, 1),
  D1 = Oi(0.42, 0, 0.58, 1),
  vj = (e) => Array.isArray(e) && typeof e[0] != "number",
  I1 = (e) => Array.isArray(e) && typeof e[0] == "number",
  Gm = {
    linear: Ct,
    easeIn: gj,
    easeInOut: D1,
    easeOut: yj,
    circIn: hh,
    circInOut: M1,
    circOut: A1,
    backIn: fh,
    backInOut: j1,
    backOut: N1,
    anticipate: R1,
  },
  xj = (e) => typeof e == "string",
  Ym = (e) => {
    if (I1(e)) {
      gl(e.length === 4);
      const [t, n, r, s] = e;
      return Oi(t, n, r, s);
    } else if (xj(e)) return gl(Gm[e] !== void 0), Gm[e];
    return e;
  },
  fa = [
    "setup",
    "read",
    "resolveKeyframes",
    "preUpdate",
    "update",
    "preRender",
    "render",
    "postRender",
  ],
  Qm = { value: null, addProjectionMetrics: null };
function wj(e, t) {
  let n = new Set(),
    r = new Set(),
    s = !1,
    o = !1;
  const i = new WeakSet();
  let a = { delta: 0, timestamp: 0, isProcessing: !1 },
    l = 0;
  function c(f) {
    i.has(f) && (d.schedule(f), e()), l++, f(a);
  }
  const d = {
    schedule: (f, h = !1, p = !1) => {
      const x = p && s ? n : r;
      return h && i.add(f), x.has(f) || x.add(f), f;
    },
    cancel: (f) => {
      r.delete(f), i.delete(f);
    },
    process: (f) => {
      if (((a = f), s)) {
        o = !0;
        return;
      }
      (s = !0),
        ([n, r] = [r, n]),
        n.forEach(c),
        t && Qm.value && Qm.value.frameloop[t].push(l),
        (l = 0),
        n.clear(),
        (s = !1),
        o && ((o = !1), d.process(f));
    },
  };
  return d;
}
const bj = 40;
function L1(e, t) {
  let n = !1,
    r = !0;
  const s = { delta: 0, timestamp: 0, isProcessing: !1 },
    o = () => (n = !0),
    i = fa.reduce((v, S) => ((v[S] = wj(o, t ? S : void 0)), v), {}),
    {
      setup: a,
      read: l,
      resolveKeyframes: c,
      preUpdate: d,
      update: f,
      preRender: h,
      render: p,
      postRender: b,
    } = i,
    x = () => {
      const v = jn.useManualTiming ? s.timestamp : performance.now();
      (n = !1),
        jn.useManualTiming ||
          (s.delta = r ? 1e3 / 60 : Math.max(Math.min(v - s.timestamp, bj), 1)),
        (s.timestamp = v),
        (s.isProcessing = !0),
        a.process(s),
        l.process(s),
        c.process(s),
        d.process(s),
        f.process(s),
        h.process(s),
        p.process(s),
        b.process(s),
        (s.isProcessing = !1),
        n && t && ((r = !1), e(x));
    },
    w = () => {
      (n = !0), (r = !0), s.isProcessing || e(x);
    };
  return {
    schedule: fa.reduce((v, S) => {
      const T = i[S];
      return (v[S] = (E, N = !1, j = !1) => (n || w(), T.schedule(E, N, j))), v;
    }, {}),
    cancel: (v) => {
      for (let S = 0; S < fa.length; S++) i[fa[S]].cancel(v);
    },
    state: s,
    steps: i,
  };
}
const {
  schedule: ge,
  cancel: hr,
  state: Oe,
  steps: Hc,
} = L1(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Ct, !0);
let Aa;
function Sj() {
  Aa = void 0;
}
const rt = {
    now: () => (
      Aa === void 0 &&
        rt.set(
          Oe.isProcessing || jn.useManualTiming
            ? Oe.timestamp
            : performance.now()
        ),
      Aa
    ),
    set: (e) => {
      (Aa = e), queueMicrotask(Sj);
    },
  },
  O1 = (e) => (t) => typeof t == "string" && t.startsWith(e),
  ph = O1("--"),
  kj = O1("var(--"),
  mh = (e) => (kj(e) ? Cj.test(e.split("/*")[0].trim()) : !1),
  Cj =
    /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,
  oo = {
    test: (e) => typeof e == "number",
    parse: parseFloat,
    transform: (e) => e,
  },
  vi = { ...oo, transform: (e) => Nn(0, 1, e) },
  ha = { ...oo, default: 1 },
  Wo = (e) => Math.round(e * 1e5) / 1e5,
  gh = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Tj(e) {
  return e == null;
}
const Ej =
    /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
  yh = (e, t) => (n) =>
    !!(
      (typeof n == "string" && Ej.test(n) && n.startsWith(e)) ||
      (t && !Tj(n) && Object.prototype.hasOwnProperty.call(n, t))
    ),
  _1 = (e, t, n) => (r) => {
    if (typeof r != "string") return r;
    const [s, o, i, a] = r.match(gh);
    return {
      [e]: parseFloat(s),
      [t]: parseFloat(o),
      [n]: parseFloat(i),
      alpha: a !== void 0 ? parseFloat(a) : 1,
    };
  },
  Pj = (e) => Nn(0, 255, e),
  Kc = { ...oo, transform: (e) => Math.round(Pj(e)) },
  Ar = {
    test: yh("rgb", "red"),
    parse: _1("red", "green", "blue"),
    transform: ({ red: e, green: t, blue: n, alpha: r = 1 }) =>
      "rgba(" +
      Kc.transform(e) +
      ", " +
      Kc.transform(t) +
      ", " +
      Kc.transform(n) +
      ", " +
      Wo(vi.transform(r)) +
      ")",
  };
function Nj(e) {
  let t = "",
    n = "",
    r = "",
    s = "";
  return (
    e.length > 5
      ? ((t = e.substring(1, 3)),
        (n = e.substring(3, 5)),
        (r = e.substring(5, 7)),
        (s = e.substring(7, 9)))
      : ((t = e.substring(1, 2)),
        (n = e.substring(2, 3)),
        (r = e.substring(3, 4)),
        (s = e.substring(4, 5)),
        (t += t),
        (n += n),
        (r += r),
        (s += s)),
    {
      red: parseInt(t, 16),
      green: parseInt(n, 16),
      blue: parseInt(r, 16),
      alpha: s ? parseInt(s, 16) / 255 : 1,
    }
  );
}
const vd = { test: yh("#"), parse: Nj, transform: Ar.transform },
  _i = (e) => ({
    test: (t) =>
      typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
    parse: parseFloat,
    transform: (t) => `${t}${e}`,
  }),
  Vn = _i("deg"),
  cn = _i("%"),
  G = _i("px"),
  jj = _i("vh"),
  Rj = _i("vw"),
  Xm = {
    ...cn,
    parse: (e) => cn.parse(e) / 100,
    transform: (e) => cn.transform(e * 100),
  },
  xs = {
    test: yh("hsl", "hue"),
    parse: _1("hue", "saturation", "lightness"),
    transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) =>
      "hsla(" +
      Math.round(e) +
      ", " +
      cn.transform(Wo(t)) +
      ", " +
      cn.transform(Wo(n)) +
      ", " +
      Wo(vi.transform(r)) +
      ")",
  },
  Ee = {
    test: (e) => Ar.test(e) || vd.test(e) || xs.test(e),
    parse: (e) =>
      Ar.test(e) ? Ar.parse(e) : xs.test(e) ? xs.parse(e) : vd.parse(e),
    transform: (e) =>
      typeof e == "string"
        ? e
        : e.hasOwnProperty("red")
        ? Ar.transform(e)
        : xs.transform(e),
    getAnimatableNone: (e) => {
      const t = Ee.parse(e);
      return (t.alpha = 0), Ee.transform(t);
    },
  },
  Aj =
    /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function Mj(e) {
  var t, n;
  return (
    isNaN(e) &&
    typeof e == "string" &&
    (((t = e.match(gh)) == null ? void 0 : t.length) || 0) +
      (((n = e.match(Aj)) == null ? void 0 : n.length) || 0) >
      0
  );
}
const F1 = "number",
  V1 = "color",
  Dj = "var",
  Ij = "var(",
  qm = "${}",
  Lj =
    /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function xi(e) {
  const t = e.toString(),
    n = [],
    r = { color: [], number: [], var: [] },
    s = [];
  let o = 0;
  const a = t
    .replace(
      Lj,
      (l) => (
        Ee.test(l)
          ? (r.color.push(o), s.push(V1), n.push(Ee.parse(l)))
          : l.startsWith(Ij)
          ? (r.var.push(o), s.push(Dj), n.push(l))
          : (r.number.push(o), s.push(F1), n.push(parseFloat(l))),
        ++o,
        qm
      )
    )
    .split(qm);
  return { values: n, split: a, indexes: r, types: s };
}
function z1(e) {
  return xi(e).values;
}
function B1(e) {
  const { split: t, types: n } = xi(e),
    r = t.length;
  return (s) => {
    let o = "";
    for (let i = 0; i < r; i++)
      if (((o += t[i]), s[i] !== void 0)) {
        const a = n[i];
        a === F1
          ? (o += Wo(s[i]))
          : a === V1
          ? (o += Ee.transform(s[i]))
          : (o += s[i]);
      }
    return o;
  };
}
const Oj = (e) =>
  typeof e == "number" ? 0 : Ee.test(e) ? Ee.getAnimatableNone(e) : e;
function _j(e) {
  const t = z1(e);
  return B1(e)(t.map(Oj));
}
const pr = {
  test: Mj,
  parse: z1,
  createTransformer: B1,
  getAnimatableNone: _j,
};
function Gc(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6
      ? e + (t - e) * 6 * n
      : n < 1 / 2
      ? t
      : n < 2 / 3
      ? e + (t - e) * (2 / 3 - n) * 6
      : e
  );
}
function Fj({ hue: e, saturation: t, lightness: n, alpha: r }) {
  (e /= 360), (t /= 100), (n /= 100);
  let s = 0,
    o = 0,
    i = 0;
  if (!t) s = o = i = n;
  else {
    const a = n < 0.5 ? n * (1 + t) : n + t - n * t,
      l = 2 * n - a;
    (s = Gc(l, a, e + 1 / 3)), (o = Gc(l, a, e)), (i = Gc(l, a, e - 1 / 3));
  }
  return {
    red: Math.round(s * 255),
    green: Math.round(o * 255),
    blue: Math.round(i * 255),
    alpha: r,
  };
}
function yl(e, t) {
  return (n) => (n > 0 ? t : e);
}
const ve = (e, t, n) => e + (t - e) * n,
  Yc = (e, t, n) => {
    const r = e * e,
      s = n * (t * t - r) + r;
    return s < 0 ? 0 : Math.sqrt(s);
  },
  Vj = [vd, Ar, xs],
  zj = (e) => Vj.find((t) => t.test(e));
function Zm(e) {
  const t = zj(e);
  if (!t) return !1;
  let n = t.parse(e);
  return t === xs && (n = Fj(n)), n;
}
const Jm = (e, t) => {
    const n = Zm(e),
      r = Zm(t);
    if (!n || !r) return yl(e, t);
    const s = { ...n };
    return (o) => (
      (s.red = Yc(n.red, r.red, o)),
      (s.green = Yc(n.green, r.green, o)),
      (s.blue = Yc(n.blue, r.blue, o)),
      (s.alpha = ve(n.alpha, r.alpha, o)),
      Ar.transform(s)
    );
  },
  xd = new Set(["none", "hidden"]);
function Bj(e, t) {
  return xd.has(e) ? (n) => (n <= 0 ? e : t) : (n) => (n >= 1 ? t : e);
}
function $j(e, t) {
  return (n) => ve(e, t, n);
}
function vh(e) {
  return typeof e == "number"
    ? $j
    : typeof e == "string"
    ? mh(e)
      ? yl
      : Ee.test(e)
      ? Jm
      : Hj
    : Array.isArray(e)
    ? $1
    : typeof e == "object"
    ? Ee.test(e)
      ? Jm
      : Uj
    : yl;
}
function $1(e, t) {
  const n = [...e],
    r = n.length,
    s = e.map((o, i) => vh(o)(o, t[i]));
  return (o) => {
    for (let i = 0; i < r; i++) n[i] = s[i](o);
    return n;
  };
}
function Uj(e, t) {
  const n = { ...e, ...t },
    r = {};
  for (const s in n)
    e[s] !== void 0 && t[s] !== void 0 && (r[s] = vh(e[s])(e[s], t[s]));
  return (s) => {
    for (const o in r) n[o] = r[o](s);
    return n;
  };
}
function Wj(e, t) {
  const n = [],
    r = { color: 0, var: 0, number: 0 };
  for (let s = 0; s < t.values.length; s++) {
    const o = t.types[s],
      i = e.indexes[o][r[o]],
      a = e.values[i] ?? 0;
    (n[s] = a), r[o]++;
  }
  return n;
}
const Hj = (e, t) => {
  const n = pr.createTransformer(t),
    r = xi(e),
    s = xi(t);
  return r.indexes.var.length === s.indexes.var.length &&
    r.indexes.color.length === s.indexes.color.length &&
    r.indexes.number.length >= s.indexes.number.length
    ? (xd.has(e) && !s.values.length) || (xd.has(t) && !r.values.length)
      ? Bj(e, t)
      : Li($1(Wj(r, s), s.values), n)
    : yl(e, t);
};
function U1(e, t, n) {
  return typeof e == "number" && typeof t == "number" && typeof n == "number"
    ? ve(e, t, n)
    : vh(e)(e, t);
}
const Kj = (e) => {
    const t = ({ timestamp: n }) => e(n);
    return {
      start: (n = !0) => ge.update(t, n),
      stop: () => hr(t),
      now: () => (Oe.isProcessing ? Oe.timestamp : rt.now()),
    };
  },
  W1 = (e, t, n = 10) => {
    let r = "";
    const s = Math.max(Math.round(t / n), 2);
    for (let o = 0; o < s; o++)
      r += Math.round(e(o / (s - 1)) * 1e4) / 1e4 + ", ";
    return `linear(${r.substring(0, r.length - 2)})`;
  },
  vl = 2e4;
function xh(e) {
  let t = 0;
  const n = 50;
  let r = e.next(t);
  for (; !r.done && t < vl; ) (t += n), (r = e.next(t));
  return t >= vl ? 1 / 0 : t;
}
function Gj(e, t = 100, n) {
  const r = n({ ...e, keyframes: [0, t] }),
    s = Math.min(xh(r), vl);
  return {
    type: "keyframes",
    ease: (o) => r.next(s * o).value / t,
    duration: St(s),
  };
}
const Yj = 5;
function H1(e, t, n) {
  const r = Math.max(t - Yj, 0);
  return C1(n - e(r), t - r);
}
const ke = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: 0.3,
    visualDuration: 0.3,
    restSpeed: { granular: 0.01, default: 2 },
    restDelta: { granular: 0.005, default: 0.5 },
    minDuration: 0.01,
    maxDuration: 10,
    minDamping: 0.05,
    maxDamping: 1,
  },
  Qc = 0.001;
function Qj({
  duration: e = ke.duration,
  bounce: t = ke.bounce,
  velocity: n = ke.velocity,
  mass: r = ke.mass,
}) {
  let s,
    o,
    i = 1 - t;
  (i = Nn(ke.minDamping, ke.maxDamping, i)),
    (e = Nn(ke.minDuration, ke.maxDuration, St(e))),
    i < 1
      ? ((s = (c) => {
          const d = c * i,
            f = d * e,
            h = d - n,
            p = wd(c, i),
            b = Math.exp(-f);
          return Qc - (h / p) * b;
        }),
        (o = (c) => {
          const f = c * i * e,
            h = f * n + n,
            p = Math.pow(i, 2) * Math.pow(c, 2) * e,
            b = Math.exp(-f),
            x = wd(Math.pow(c, 2), i);
          return ((-s(c) + Qc > 0 ? -1 : 1) * ((h - p) * b)) / x;
        }))
      : ((s = (c) => {
          const d = Math.exp(-c * e),
            f = (c - n) * e + 1;
          return -Qc + d * f;
        }),
        (o = (c) => {
          const d = Math.exp(-c * e),
            f = (n - c) * (e * e);
          return d * f;
        }));
  const a = 5 / e,
    l = qj(s, o, a);
  if (((e = ln(e)), isNaN(l)))
    return { stiffness: ke.stiffness, damping: ke.damping, duration: e };
  {
    const c = Math.pow(l, 2) * r;
    return { stiffness: c, damping: i * 2 * Math.sqrt(r * c), duration: e };
  }
}
const Xj = 12;
function qj(e, t, n) {
  let r = n;
  for (let s = 1; s < Xj; s++) r = r - e(r) / t(r);
  return r;
}
function wd(e, t) {
  return e * Math.sqrt(1 - t * t);
}
const Zj = ["duration", "bounce"],
  Jj = ["stiffness", "damping", "mass"];
function eg(e, t) {
  return t.some((n) => e[n] !== void 0);
}
function eR(e) {
  let t = {
    velocity: ke.velocity,
    stiffness: ke.stiffness,
    damping: ke.damping,
    mass: ke.mass,
    isResolvedFromDuration: !1,
    ...e,
  };
  if (!eg(e, Jj) && eg(e, Zj))
    if (e.visualDuration) {
      const n = e.visualDuration,
        r = (2 * Math.PI) / (n * 1.2),
        s = r * r,
        o = 2 * Nn(0.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(s);
      t = { ...t, mass: ke.mass, stiffness: s, damping: o };
    } else {
      const n = Qj(e);
      (t = { ...t, ...n, mass: ke.mass }), (t.isResolvedFromDuration = !0);
    }
  return t;
}
function xl(e = ke.visualDuration, t = ke.bounce) {
  const n =
    typeof e != "object"
      ? { visualDuration: e, keyframes: [0, 1], bounce: t }
      : e;
  let { restSpeed: r, restDelta: s } = n;
  const o = n.keyframes[0],
    i = n.keyframes[n.keyframes.length - 1],
    a = { done: !1, value: o },
    {
      stiffness: l,
      damping: c,
      mass: d,
      duration: f,
      velocity: h,
      isResolvedFromDuration: p,
    } = eR({ ...n, velocity: -St(n.velocity || 0) }),
    b = h || 0,
    x = c / (2 * Math.sqrt(l * d)),
    w = i - o,
    m = St(Math.sqrt(l / d)),
    g = Math.abs(w) < 5;
  r || (r = g ? ke.restSpeed.granular : ke.restSpeed.default),
    s || (s = g ? ke.restDelta.granular : ke.restDelta.default);
  let v;
  if (x < 1) {
    const T = wd(m, x);
    v = (E) => {
      const N = Math.exp(-x * m * E);
      return (
        i - N * (((b + x * m * w) / T) * Math.sin(T * E) + w * Math.cos(T * E))
      );
    };
  } else if (x === 1) v = (T) => i - Math.exp(-m * T) * (w + (b + m * w) * T);
  else {
    const T = m * Math.sqrt(x * x - 1);
    v = (E) => {
      const N = Math.exp(-x * m * E),
        j = Math.min(T * E, 300);
      return (
        i - (N * ((b + x * m * w) * Math.sinh(j) + T * w * Math.cosh(j))) / T
      );
    };
  }
  const S = {
    calculatedDuration: (p && f) || null,
    next: (T) => {
      const E = v(T);
      if (p) a.done = T >= f;
      else {
        let N = T === 0 ? b : 0;
        x < 1 && (N = T === 0 ? ln(b) : H1(v, T, E));
        const j = Math.abs(N) <= r,
          I = Math.abs(i - E) <= s;
        a.done = j && I;
      }
      return (a.value = a.done ? i : E), a;
    },
    toString: () => {
      const T = Math.min(xh(S), vl),
        E = W1((N) => S.next(T * N).value, T, 30);
      return T + "ms " + E;
    },
    toTransition: () => {},
  };
  return S;
}
xl.applyToOptions = (e) => {
  const t = Gj(e, 100, xl);
  return (
    (e.ease = t.ease), (e.duration = ln(t.duration)), (e.type = "keyframes"), e
  );
};
function bd({
  keyframes: e,
  velocity: t = 0,
  power: n = 0.8,
  timeConstant: r = 325,
  bounceDamping: s = 10,
  bounceStiffness: o = 500,
  modifyTarget: i,
  min: a,
  max: l,
  restDelta: c = 0.5,
  restSpeed: d,
}) {
  const f = e[0],
    h = { done: !1, value: f },
    p = (j) => (a !== void 0 && j < a) || (l !== void 0 && j > l),
    b = (j) =>
      a === void 0
        ? l
        : l === void 0 || Math.abs(a - j) < Math.abs(l - j)
        ? a
        : l;
  let x = n * t;
  const w = f + x,
    m = i === void 0 ? w : i(w);
  m !== w && (x = m - f);
  const g = (j) => -x * Math.exp(-j / r),
    v = (j) => m + g(j),
    S = (j) => {
      const I = g(j),
        D = v(j);
      (h.done = Math.abs(I) <= c), (h.value = h.done ? m : D);
    };
  let T, E;
  const N = (j) => {
    p(h.value) &&
      ((T = j),
      (E = xl({
        keyframes: [h.value, b(h.value)],
        velocity: H1(v, j, h.value),
        damping: s,
        stiffness: o,
        restDelta: c,
        restSpeed: d,
      })));
  };
  return (
    N(0),
    {
      calculatedDuration: null,
      next: (j) => {
        let I = !1;
        return (
          !E && T === void 0 && ((I = !0), S(j), N(j)),
          T !== void 0 && j >= T ? E.next(j - T) : (!I && S(j), h)
        );
      },
    }
  );
}
function tR(e, t, n) {
  const r = [],
    s = n || jn.mix || U1,
    o = e.length - 1;
  for (let i = 0; i < o; i++) {
    let a = s(e[i], e[i + 1]);
    if (t) {
      const l = Array.isArray(t) ? t[i] || Ct : t;
      a = Li(l, a);
    }
    r.push(a);
  }
  return r;
}
function nR(e, t, { clamp: n = !0, ease: r, mixer: s } = {}) {
  const o = e.length;
  if ((gl(o === t.length), o === 1)) return () => t[0];
  if (o === 2 && t[0] === t[1]) return () => t[1];
  const i = e[0] === e[1];
  e[0] > e[o - 1] && ((e = [...e].reverse()), (t = [...t].reverse()));
  const a = tR(t, r, s),
    l = a.length,
    c = (d) => {
      if (i && d < e[0]) return t[0];
      let f = 0;
      if (l > 1) for (; f < e.length - 2 && !(d < e[f + 1]); f++);
      const h = yi(e[f], e[f + 1], d);
      return a[f](h);
    };
  return n ? (d) => c(Nn(e[0], e[o - 1], d)) : c;
}
function rR(e, t) {
  const n = e[e.length - 1];
  for (let r = 1; r <= t; r++) {
    const s = yi(0, t, r);
    e.push(ve(n, 1, s));
  }
}
function sR(e) {
  const t = [0];
  return rR(t, e.length - 1), t;
}
function oR(e, t) {
  return e.map((n) => n * t);
}
function iR(e, t) {
  return e.map(() => t || D1).splice(0, e.length - 1);
}
function Ho({
  duration: e = 300,
  keyframes: t,
  times: n,
  ease: r = "easeInOut",
}) {
  const s = vj(r) ? r.map(Ym) : Ym(r),
    o = { done: !1, value: t[0] },
    i = oR(n && n.length === t.length ? n : sR(t), e),
    a = nR(i, t, { ease: Array.isArray(s) ? s : iR(t, s) });
  return {
    calculatedDuration: e,
    next: (l) => ((o.value = a(l)), (o.done = l >= e), o),
  };
}
const aR = (e) => e !== null;
function wh(e, { repeat: t, repeatType: n = "loop" }, r, s = 1) {
  const o = e.filter(aR),
    a = s < 0 || (t && n !== "loop" && t % 2 === 1) ? 0 : o.length - 1;
  return !a || r === void 0 ? o[a] : r;
}
const lR = { decay: bd, inertia: bd, tween: Ho, keyframes: Ho, spring: xl };
function K1(e) {
  typeof e.type == "string" && (e.type = lR[e.type]);
}
class bh {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((t) => {
      this.resolve = t;
    });
  }
  notifyFinished() {
    this.resolve();
  }
  then(t, n) {
    return this.finished.then(t, n);
  }
}
const cR = (e) => e / 100;
class Sh extends bh {
  constructor(t) {
    super(),
      (this.state = "idle"),
      (this.startTime = null),
      (this.isStopped = !1),
      (this.currentTime = 0),
      (this.holdTime = null),
      (this.playbackSpeed = 1),
      (this.stop = () => {
        var r, s;
        const { motionValue: n } = this.options;
        n && n.updatedAt !== rt.now() && this.tick(rt.now()),
          (this.isStopped = !0),
          this.state !== "idle" &&
            (this.teardown(),
            (s = (r = this.options).onStop) == null || s.call(r));
      }),
      (this.options = t),
      this.initAnimation(),
      this.play(),
      t.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: t } = this;
    K1(t);
    const {
      type: n = Ho,
      repeat: r = 0,
      repeatDelay: s = 0,
      repeatType: o,
      velocity: i = 0,
    } = t;
    let { keyframes: a } = t;
    const l = n || Ho;
    l !== Ho &&
      typeof a[0] != "number" &&
      ((this.mixKeyframes = Li(cR, U1(a[0], a[1]))), (a = [0, 100]));
    const c = l({ ...t, keyframes: a });
    o === "mirror" &&
      (this.mirroredGenerator = l({
        ...t,
        keyframes: [...a].reverse(),
        velocity: -i,
      })),
      c.calculatedDuration === null && (c.calculatedDuration = xh(c));
    const { calculatedDuration: d } = c;
    (this.calculatedDuration = d),
      (this.resolvedDuration = d + s),
      (this.totalDuration = this.resolvedDuration * (r + 1) - s),
      (this.generator = c);
  }
  updateTime(t) {
    const n = Math.round(t - this.startTime) * this.playbackSpeed;
    this.holdTime !== null
      ? (this.currentTime = this.holdTime)
      : (this.currentTime = n);
  }
  tick(t, n = !1) {
    const {
      generator: r,
      totalDuration: s,
      mixKeyframes: o,
      mirroredGenerator: i,
      resolvedDuration: a,
      calculatedDuration: l,
    } = this;
    if (this.startTime === null) return r.next(0);
    const {
      delay: c = 0,
      keyframes: d,
      repeat: f,
      repeatType: h,
      repeatDelay: p,
      type: b,
      onUpdate: x,
      finalKeyframe: w,
    } = this.options;
    this.speed > 0
      ? (this.startTime = Math.min(this.startTime, t))
      : this.speed < 0 &&
        (this.startTime = Math.min(t - s / this.speed, this.startTime)),
      n ? (this.currentTime = t) : this.updateTime(t);
    const m = this.currentTime - c * (this.playbackSpeed >= 0 ? 1 : -1),
      g = this.playbackSpeed >= 0 ? m < 0 : m > s;
    (this.currentTime = Math.max(m, 0)),
      this.state === "finished" &&
        this.holdTime === null &&
        (this.currentTime = s);
    let v = this.currentTime,
      S = r;
    if (f) {
      const j = Math.min(this.currentTime, s) / a;
      let I = Math.floor(j),
        D = j % 1;
      !D && j >= 1 && (D = 1),
        D === 1 && I--,
        (I = Math.min(I, f + 1)),
        !!(I % 2) &&
          (h === "reverse"
            ? ((D = 1 - D), p && (D -= p / a))
            : h === "mirror" && (S = i)),
        (v = Nn(0, 1, D) * a);
    }
    const T = g ? { done: !1, value: d[0] } : S.next(v);
    o && (T.value = o(T.value));
    let { done: E } = T;
    !g &&
      l !== null &&
      (E =
        this.playbackSpeed >= 0
          ? this.currentTime >= s
          : this.currentTime <= 0);
    const N =
      this.holdTime === null &&
      (this.state === "finished" || (this.state === "running" && E));
    return (
      N && b !== bd && (T.value = wh(d, this.options, w, this.speed)),
      x && x(T.value),
      N && this.finish(),
      T
    );
  }
  then(t, n) {
    return this.finished.then(t, n);
  }
  get duration() {
    return St(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: t = 0 } = this.options || {};
    return this.duration + St(t);
  }
  get time() {
    return St(this.currentTime);
  }
  set time(t) {
    var n;
    (t = ln(t)),
      (this.currentTime = t),
      this.startTime === null ||
      this.holdTime !== null ||
      this.playbackSpeed === 0
        ? (this.holdTime = t)
        : this.driver &&
          (this.startTime = this.driver.now() - t / this.playbackSpeed),
      (n = this.driver) == null || n.start(!1);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(t) {
    this.updateTime(rt.now());
    const n = this.playbackSpeed !== t;
    (this.playbackSpeed = t), n && (this.time = St(this.currentTime));
  }
  play() {
    var s, o;
    if (this.isStopped) return;
    const { driver: t = Kj, startTime: n } = this.options;
    this.driver || (this.driver = t((i) => this.tick(i))),
      (o = (s = this.options).onPlay) == null || o.call(s);
    const r = this.driver.now();
    this.state === "finished"
      ? (this.updateFinished(), (this.startTime = r))
      : this.holdTime !== null
      ? (this.startTime = r - this.holdTime)
      : this.startTime || (this.startTime = n ?? r),
      this.state === "finished" &&
        this.speed < 0 &&
        (this.startTime += this.calculatedDuration),
      (this.holdTime = null),
      (this.state = "running"),
      this.driver.start();
  }
  pause() {
    (this.state = "paused"),
      this.updateTime(rt.now()),
      (this.holdTime = this.currentTime);
  }
  complete() {
    this.state !== "running" && this.play(),
      (this.state = "finished"),
      (this.holdTime = null);
  }
  finish() {
    var t, n;
    this.notifyFinished(),
      this.teardown(),
      (this.state = "finished"),
      (n = (t = this.options).onComplete) == null || n.call(t);
  }
  cancel() {
    var t, n;
    (this.holdTime = null),
      (this.startTime = 0),
      this.tick(0),
      this.teardown(),
      (n = (t = this.options).onCancel) == null || n.call(t);
  }
  teardown() {
    (this.state = "idle"),
      this.stopDriver(),
      (this.startTime = this.holdTime = null);
  }
  stopDriver() {
    this.driver && (this.driver.stop(), (this.driver = void 0));
  }
  sample(t) {
    return (this.startTime = 0), this.tick(t, !0);
  }
  attachTimeline(t) {
    var n;
    return (
      this.options.allowFlatten &&
        ((this.options.type = "keyframes"),
        (this.options.ease = "linear"),
        this.initAnimation()),
      (n = this.driver) == null || n.stop(),
      t.observe(this)
    );
  }
}
function uR(e) {
  for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
}
const Mr = (e) => (e * 180) / Math.PI,
  Sd = (e) => {
    const t = Mr(Math.atan2(e[1], e[0]));
    return kd(t);
  },
  dR = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
    rotate: Sd,
    rotateZ: Sd,
    skewX: (e) => Mr(Math.atan(e[1])),
    skewY: (e) => Mr(Math.atan(e[2])),
    skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2,
  },
  kd = (e) => ((e = e % 360), e < 0 && (e += 360), e),
  tg = Sd,
  ng = (e) => Math.sqrt(e[0] * e[0] + e[1] * e[1]),
  rg = (e) => Math.sqrt(e[4] * e[4] + e[5] * e[5]),
  fR = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX: ng,
    scaleY: rg,
    scale: (e) => (ng(e) + rg(e)) / 2,
    rotateX: (e) => kd(Mr(Math.atan2(e[6], e[5]))),
    rotateY: (e) => kd(Mr(Math.atan2(-e[2], e[0]))),
    rotateZ: tg,
    rotate: tg,
    skewX: (e) => Mr(Math.atan(e[4])),
    skewY: (e) => Mr(Math.atan(e[1])),
    skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2,
  };
function Cd(e) {
  return e.includes("scale") ? 1 : 0;
}
function Td(e, t) {
  if (!e || e === "none") return Cd(t);
  const n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let r, s;
  if (n) (r = fR), (s = n);
  else {
    const a = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    (r = dR), (s = a);
  }
  if (!s) return Cd(t);
  const o = r[t],
    i = s[1].split(",").map(pR);
  return typeof o == "function" ? o(i) : i[o];
}
const hR = (e, t) => {
  const { transform: n = "none" } = getComputedStyle(e);
  return Td(n, t);
};
function pR(e) {
  return parseFloat(e.trim());
}
const io = [
    "transformPerspective",
    "x",
    "y",
    "z",
    "translateX",
    "translateY",
    "translateZ",
    "scale",
    "scaleX",
    "scaleY",
    "rotate",
    "rotateX",
    "rotateY",
    "rotateZ",
    "skew",
    "skewX",
    "skewY",
  ],
  ao = new Set(io),
  sg = (e) => e === oo || e === G,
  mR = new Set(["x", "y", "z"]),
  gR = io.filter((e) => !mR.has(e));
function yR(e) {
  const t = [];
  return (
    gR.forEach((n) => {
      const r = e.getValue(n);
      r !== void 0 &&
        (t.push([n, r.get()]), r.set(n.startsWith("scale") ? 1 : 0));
    }),
    t
  );
}
const Br = {
  width: ({ x: e }, { paddingLeft: t = "0", paddingRight: n = "0" }) =>
    e.max - e.min - parseFloat(t) - parseFloat(n),
  height: ({ y: e }, { paddingTop: t = "0", paddingBottom: n = "0" }) =>
    e.max - e.min - parseFloat(t) - parseFloat(n),
  top: (e, { top: t }) => parseFloat(t),
  left: (e, { left: t }) => parseFloat(t),
  bottom: ({ y: e }, { top: t }) => parseFloat(t) + (e.max - e.min),
  right: ({ x: e }, { left: t }) => parseFloat(t) + (e.max - e.min),
  x: (e, { transform: t }) => Td(t, "x"),
  y: (e, { transform: t }) => Td(t, "y"),
};
Br.translateX = Br.x;
Br.translateY = Br.y;
const $r = new Set();
let Ed = !1,
  Pd = !1,
  Nd = !1;
function G1() {
  if (Pd) {
    const e = Array.from($r).filter((r) => r.needsMeasurement),
      t = new Set(e.map((r) => r.element)),
      n = new Map();
    t.forEach((r) => {
      const s = yR(r);
      s.length && (n.set(r, s), r.render());
    }),
      e.forEach((r) => r.measureInitialState()),
      t.forEach((r) => {
        r.render();
        const s = n.get(r);
        s &&
          s.forEach(([o, i]) => {
            var a;
            (a = r.getValue(o)) == null || a.set(i);
          });
      }),
      e.forEach((r) => r.measureEndState()),
      e.forEach((r) => {
        r.suspendedScrollY !== void 0 && window.scrollTo(0, r.suspendedScrollY);
      });
  }
  (Pd = !1), (Ed = !1), $r.forEach((e) => e.complete(Nd)), $r.clear();
}
function Y1() {
  $r.forEach((e) => {
    e.readKeyframes(), e.needsMeasurement && (Pd = !0);
  });
}
function vR() {
  (Nd = !0), Y1(), G1(), (Nd = !1);
}
class kh {
  constructor(t, n, r, s, o, i = !1) {
    (this.state = "pending"),
      (this.isAsync = !1),
      (this.needsMeasurement = !1),
      (this.unresolvedKeyframes = [...t]),
      (this.onComplete = n),
      (this.name = r),
      (this.motionValue = s),
      (this.element = o),
      (this.isAsync = i);
  }
  scheduleResolve() {
    (this.state = "scheduled"),
      this.isAsync
        ? ($r.add(this),
          Ed || ((Ed = !0), ge.read(Y1), ge.resolveKeyframes(G1)))
        : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const {
      unresolvedKeyframes: t,
      name: n,
      element: r,
      motionValue: s,
    } = this;
    if (t[0] === null) {
      const o = s == null ? void 0 : s.get(),
        i = t[t.length - 1];
      if (o !== void 0) t[0] = o;
      else if (r && n) {
        const a = r.readValue(n, i);
        a != null && (t[0] = a);
      }
      t[0] === void 0 && (t[0] = i), s && o === void 0 && s.set(t[0]);
    }
    uR(t);
  }
  setFinalKeyframe() {}
  measureInitialState() {}
  renderEndStyles() {}
  measureEndState() {}
  complete(t = !1) {
    (this.state = "complete"),
      this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t),
      $r.delete(this);
  }
  cancel() {
    this.state === "scheduled" && ($r.delete(this), (this.state = "pending"));
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const xR = (e) => e.startsWith("--");
function wR(e, t, n) {
  xR(t) ? e.style.setProperty(t, n) : (e.style[t] = n);
}
const bR = uh(() => window.ScrollTimeline !== void 0),
  SR = {};
function kR(e, t) {
  const n = uh(e);
  return () => SR[t] ?? n();
}
const Q1 = kR(() => {
    try {
      document
        .createElement("div")
        .animate({ opacity: 0 }, { easing: "linear(0, 1)" });
    } catch {
      return !1;
    }
    return !0;
  }, "linearEasing"),
  Do = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`,
  og = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: Do([0, 0.65, 0.55, 1]),
    circOut: Do([0.55, 0, 1, 0.45]),
    backIn: Do([0.31, 0.01, 0.66, -0.59]),
    backOut: Do([0.33, 1.53, 0.69, 0.99]),
  };
function X1(e, t) {
  if (e)
    return typeof e == "function"
      ? Q1()
        ? W1(e, t)
        : "ease-out"
      : I1(e)
      ? Do(e)
      : Array.isArray(e)
      ? e.map((n) => X1(n, t) || og.easeOut)
      : og[e];
}
function CR(
  e,
  t,
  n,
  {
    delay: r = 0,
    duration: s = 300,
    repeat: o = 0,
    repeatType: i = "loop",
    ease: a = "easeOut",
    times: l,
  } = {},
  c = void 0
) {
  const d = { [t]: n };
  l && (d.offset = l);
  const f = X1(a, s);
  Array.isArray(f) && (d.easing = f);
  const h = {
    delay: r,
    duration: s,
    easing: Array.isArray(f) ? "linear" : f,
    fill: "both",
    iterations: o + 1,
    direction: i === "reverse" ? "alternate" : "normal",
  };
  return c && (h.pseudoElement = c), e.animate(d, h);
}
function q1(e) {
  return typeof e == "function" && "applyToOptions" in e;
}
function TR({ type: e, ...t }) {
  return q1(e) && Q1()
    ? e.applyToOptions(t)
    : (t.duration ?? (t.duration = 300), t.ease ?? (t.ease = "easeOut"), t);
}
class ER extends bh {
  constructor(t) {
    if ((super(), (this.finishedTime = null), (this.isStopped = !1), !t))
      return;
    const {
      element: n,
      name: r,
      keyframes: s,
      pseudoElement: o,
      allowFlatten: i = !1,
      finalKeyframe: a,
      onComplete: l,
    } = t;
    (this.isPseudoElement = !!o),
      (this.allowFlatten = i),
      (this.options = t),
      gl(typeof t.type != "string");
    const c = TR(t);
    (this.animation = CR(n, r, s, c, o)),
      c.autoplay === !1 && this.animation.pause(),
      (this.animation.onfinish = () => {
        if (((this.finishedTime = this.time), !o)) {
          const d = wh(s, this.options, a, this.speed);
          this.updateMotionValue ? this.updateMotionValue(d) : wR(n, r, d),
            this.animation.cancel();
        }
        l == null || l(), this.notifyFinished();
      });
  }
  play() {
    this.isStopped ||
      (this.animation.play(),
      this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    var t, n;
    (n = (t = this.animation).finish) == null || n.call(t);
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch {}
  }
  stop() {
    if (this.isStopped) return;
    this.isStopped = !0;
    const { state: t } = this;
    t === "idle" ||
      t === "finished" ||
      (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(),
      this.isPseudoElement || this.cancel());
  }
  commitStyles() {
    var t, n;
    this.isPseudoElement ||
      (n = (t = this.animation).commitStyles) == null ||
      n.call(t);
  }
  get duration() {
    var n, r;
    const t =
      ((r =
        (n = this.animation.effect) == null ? void 0 : n.getComputedTiming) ==
      null
        ? void 0
        : r.call(n).duration) || 0;
    return St(Number(t));
  }
  get iterationDuration() {
    const { delay: t = 0 } = this.options || {};
    return this.duration + St(t);
  }
  get time() {
    return St(Number(this.animation.currentTime) || 0);
  }
  set time(t) {
    (this.finishedTime = null), (this.animation.currentTime = ln(t));
  }
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(t) {
    t < 0 && (this.finishedTime = null), (this.animation.playbackRate = t);
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return Number(this.animation.startTime);
  }
  set startTime(t) {
    this.animation.startTime = t;
  }
  attachTimeline({ timeline: t, observe: n }) {
    var r;
    return (
      this.allowFlatten &&
        ((r = this.animation.effect) == null ||
          r.updateTiming({ easing: "linear" })),
      (this.animation.onfinish = null),
      t && bR() ? ((this.animation.timeline = t), Ct) : n(this)
    );
  }
}
const Z1 = { anticipate: R1, backInOut: j1, circInOut: M1 };
function PR(e) {
  return e in Z1;
}
function NR(e) {
  typeof e.ease == "string" && PR(e.ease) && (e.ease = Z1[e.ease]);
}
const ig = 10;
class jR extends ER {
  constructor(t) {
    NR(t),
      K1(t),
      super(t),
      t.startTime && (this.startTime = t.startTime),
      (this.options = t);
  }
  updateMotionValue(t) {
    const {
      motionValue: n,
      onUpdate: r,
      onComplete: s,
      element: o,
      ...i
    } = this.options;
    if (!n) return;
    if (t !== void 0) {
      n.set(t);
      return;
    }
    const a = new Sh({ ...i, autoplay: !1 }),
      l = ln(this.finishedTime ?? this.time);
    n.setWithVelocity(a.sample(l - ig).value, a.sample(l).value, ig), a.stop();
  }
}
const ag = (e, t) =>
  t === "zIndex"
    ? !1
    : !!(
        typeof e == "number" ||
        Array.isArray(e) ||
        (typeof e == "string" &&
          (pr.test(e) || e === "0") &&
          !e.startsWith("url("))
      );
function RR(e) {
  const t = e[0];
  if (e.length === 1) return !0;
  for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
}
function AR(e, t, n, r) {
  const s = e[0];
  if (s === null) return !1;
  if (t === "display" || t === "visibility") return !0;
  const o = e[e.length - 1],
    i = ag(s, t),
    a = ag(o, t);
  return !i || !a ? !1 : RR(e) || ((n === "spring" || q1(n)) && r);
}
function jd(e) {
  (e.duration = 0), (e.type = "keyframes");
}
const MR = new Set(["opacity", "clipPath", "filter", "transform"]),
  DR = uh(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function IR(e) {
  var d;
  const {
    motionValue: t,
    name: n,
    repeatDelay: r,
    repeatType: s,
    damping: o,
    type: i,
  } = e;
  if (
    !(
      ((d = t == null ? void 0 : t.owner) == null
        ? void 0
        : d.current) instanceof HTMLElement
    )
  )
    return !1;
  const { onUpdate: l, transformTemplate: c } = t.owner.getProps();
  return (
    DR() &&
    n &&
    MR.has(n) &&
    (n !== "transform" || !c) &&
    !l &&
    !r &&
    s !== "mirror" &&
    o !== 0 &&
    i !== "inertia"
  );
}
const LR = 40;
class OR extends bh {
  constructor({
    autoplay: t = !0,
    delay: n = 0,
    type: r = "keyframes",
    repeat: s = 0,
    repeatDelay: o = 0,
    repeatType: i = "loop",
    keyframes: a,
    name: l,
    motionValue: c,
    element: d,
    ...f
  }) {
    var b;
    super(),
      (this.stop = () => {
        var x, w;
        this._animation &&
          (this._animation.stop(),
          (x = this.stopTimeline) == null || x.call(this)),
          (w = this.keyframeResolver) == null || w.cancel();
      }),
      (this.createdAt = rt.now());
    const h = {
        autoplay: t,
        delay: n,
        type: r,
        repeat: s,
        repeatDelay: o,
        repeatType: i,
        name: l,
        motionValue: c,
        element: d,
        ...f,
      },
      p = (d == null ? void 0 : d.KeyframeResolver) || kh;
    (this.keyframeResolver = new p(
      a,
      (x, w, m) => this.onKeyframesResolved(x, w, h, !m),
      l,
      c,
      d
    )),
      (b = this.keyframeResolver) == null || b.scheduleResolve();
  }
  onKeyframesResolved(t, n, r, s) {
    this.keyframeResolver = void 0;
    const {
      name: o,
      type: i,
      velocity: a,
      delay: l,
      isHandoff: c,
      onUpdate: d,
    } = r;
    (this.resolvedAt = rt.now()),
      AR(t, o, i, a) ||
        ((jn.instantAnimations || !l) && (d == null || d(wh(t, r, n))),
        (t[0] = t[t.length - 1]),
        jd(r),
        (r.repeat = 0));
    const h = {
        startTime: s
          ? this.resolvedAt
            ? this.resolvedAt - this.createdAt > LR
              ? this.resolvedAt
              : this.createdAt
            : this.createdAt
          : void 0,
        finalKeyframe: n,
        ...r,
        keyframes: t,
      },
      p =
        !c && IR(h)
          ? new jR({ ...h, element: h.motionValue.owner.current })
          : new Sh(h);
    p.finished.then(() => this.notifyFinished()).catch(Ct),
      this.pendingTimeline &&
        ((this.stopTimeline = p.attachTimeline(this.pendingTimeline)),
        (this.pendingTimeline = void 0)),
      (this._animation = p);
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(t, n) {
    return this.finished.finally(t).then(() => {});
  }
  get animation() {
    var t;
    return (
      this._animation ||
        ((t = this.keyframeResolver) == null || t.resume(), vR()),
      this._animation
    );
  }
  get duration() {
    return this.animation.duration;
  }
  get iterationDuration() {
    return this.animation.iterationDuration;
  }
  get time() {
    return this.animation.time;
  }
  set time(t) {
    this.animation.time = t;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(t) {
    this.animation.speed = t;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(t) {
    return (
      this._animation
        ? (this.stopTimeline = this.animation.attachTimeline(t))
        : (this.pendingTimeline = t),
      () => this.stop()
    );
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    var t;
    this._animation && this.animation.cancel(),
      (t = this.keyframeResolver) == null || t.cancel();
  }
}
const _R = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function FR(e) {
  const t = _R.exec(e);
  if (!t) return [,];
  const [, n, r, s] = t;
  return [`--${n ?? r}`, s];
}
function J1(e, t, n = 1) {
  const [r, s] = FR(e);
  if (!r) return;
  const o = window.getComputedStyle(t).getPropertyValue(r);
  if (o) {
    const i = o.trim();
    return b1(i) ? parseFloat(i) : i;
  }
  return mh(s) ? J1(s, t, n + 1) : s;
}
function Ch(e, t) {
  return (e == null ? void 0 : e[t]) ?? (e == null ? void 0 : e.default) ?? e;
}
const ew = new Set([
    "width",
    "height",
    "top",
    "left",
    "right",
    "bottom",
    ...io,
  ]),
  VR = { test: (e) => e === "auto", parse: (e) => e },
  tw = (e) => (t) => t.test(e),
  nw = [oo, G, cn, Vn, Rj, jj, VR],
  lg = (e) => nw.find(tw(e));
function zR(e) {
  return typeof e == "number"
    ? e === 0
    : e !== null
    ? e === "none" || e === "0" || k1(e)
    : !0;
}
const BR = new Set(["brightness", "contrast", "saturate", "opacity"]);
function $R(e) {
  const [t, n] = e.slice(0, -1).split("(");
  if (t === "drop-shadow") return e;
  const [r] = n.match(gh) || [];
  if (!r) return e;
  const s = n.replace(r, "");
  let o = BR.has(t) ? 1 : 0;
  return r !== n && (o *= 100), t + "(" + o + s + ")";
}
const UR = /\b([a-z-]*)\(.*?\)/gu,
  Rd = {
    ...pr,
    getAnimatableNone: (e) => {
      const t = e.match(UR);
      return t ? t.map($R).join(" ") : e;
    },
  },
  cg = { ...oo, transform: Math.round },
  WR = {
    rotate: Vn,
    rotateX: Vn,
    rotateY: Vn,
    rotateZ: Vn,
    scale: ha,
    scaleX: ha,
    scaleY: ha,
    scaleZ: ha,
    skew: Vn,
    skewX: Vn,
    skewY: Vn,
    distance: G,
    translateX: G,
    translateY: G,
    translateZ: G,
    x: G,
    y: G,
    z: G,
    perspective: G,
    transformPerspective: G,
    opacity: vi,
    originX: Xm,
    originY: Xm,
    originZ: G,
  },
  Th = {
    borderWidth: G,
    borderTopWidth: G,
    borderRightWidth: G,
    borderBottomWidth: G,
    borderLeftWidth: G,
    borderRadius: G,
    radius: G,
    borderTopLeftRadius: G,
    borderTopRightRadius: G,
    borderBottomRightRadius: G,
    borderBottomLeftRadius: G,
    width: G,
    maxWidth: G,
    height: G,
    maxHeight: G,
    top: G,
    right: G,
    bottom: G,
    left: G,
    padding: G,
    paddingTop: G,
    paddingRight: G,
    paddingBottom: G,
    paddingLeft: G,
    margin: G,
    marginTop: G,
    marginRight: G,
    marginBottom: G,
    marginLeft: G,
    backgroundPositionX: G,
    backgroundPositionY: G,
    ...WR,
    zIndex: cg,
    fillOpacity: vi,
    strokeOpacity: vi,
    numOctaves: cg,
  },
  HR = {
    ...Th,
    color: Ee,
    backgroundColor: Ee,
    outlineColor: Ee,
    fill: Ee,
    stroke: Ee,
    borderColor: Ee,
    borderTopColor: Ee,
    borderRightColor: Ee,
    borderBottomColor: Ee,
    borderLeftColor: Ee,
    filter: Rd,
    WebkitFilter: Rd,
  },
  rw = (e) => HR[e];
function sw(e, t) {
  let n = rw(e);
  return (
    n !== Rd && (n = pr), n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
  );
}
const KR = new Set(["auto", "none", "0"]);
function GR(e, t, n) {
  let r = 0,
    s;
  for (; r < e.length && !s; ) {
    const o = e[r];
    typeof o == "string" && !KR.has(o) && xi(o).values.length && (s = e[r]),
      r++;
  }
  if (s && n) for (const o of t) e[o] = sw(n, s);
}
class YR extends kh {
  constructor(t, n, r, s, o) {
    super(t, n, r, s, o, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, element: n, name: r } = this;
    if (!n || !n.current) return;
    super.readKeyframes();
    for (let l = 0; l < t.length; l++) {
      let c = t[l];
      if (typeof c == "string" && ((c = c.trim()), mh(c))) {
        const d = J1(c, n.current);
        d !== void 0 && (t[l] = d),
          l === t.length - 1 && (this.finalKeyframe = c);
      }
    }
    if ((this.resolveNoneKeyframes(), !ew.has(r) || t.length !== 2)) return;
    const [s, o] = t,
      i = lg(s),
      a = lg(o);
    if (i !== a)
      if (sg(i) && sg(a))
        for (let l = 0; l < t.length; l++) {
          const c = t[l];
          typeof c == "string" && (t[l] = parseFloat(c));
        }
      else Br[r] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: t, name: n } = this,
      r = [];
    for (let s = 0; s < t.length; s++) (t[s] === null || zR(t[s])) && r.push(s);
    r.length && GR(t, r, n);
  }
  measureInitialState() {
    const { element: t, unresolvedKeyframes: n, name: r } = this;
    if (!t || !t.current) return;
    r === "height" && (this.suspendedScrollY = window.pageYOffset),
      (this.measuredOrigin = Br[r](
        t.measureViewportBox(),
        window.getComputedStyle(t.current)
      )),
      (n[0] = this.measuredOrigin);
    const s = n[n.length - 1];
    s !== void 0 && t.getValue(r, s).jump(s, !1);
  }
  measureEndState() {
    var a;
    const { element: t, name: n, unresolvedKeyframes: r } = this;
    if (!t || !t.current) return;
    const s = t.getValue(n);
    s && s.jump(this.measuredOrigin, !1);
    const o = r.length - 1,
      i = r[o];
    (r[o] = Br[n](t.measureViewportBox(), window.getComputedStyle(t.current))),
      i !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = i),
      (a = this.removedTransforms) != null &&
        a.length &&
        this.removedTransforms.forEach(([l, c]) => {
          t.getValue(l).set(c);
        }),
      this.resolveNoneKeyframes();
  }
}
function QR(e, t, n) {
  if (e instanceof EventTarget) return [e];
  if (typeof e == "string") {
    const s = document.querySelectorAll(e);
    return s ? Array.from(s) : [];
  }
  return Array.from(e);
}
const ow = (e, t) => (t && typeof e == "number" ? t.transform(e) : e);
function iw(e) {
  return S1(e) && "offsetHeight" in e;
}
const ug = 30,
  XR = (e) => !isNaN(parseFloat(e));
class qR {
  constructor(t, n = {}) {
    (this.canTrackVelocity = null),
      (this.events = {}),
      (this.updateAndNotify = (r) => {
        var o;
        const s = rt.now();
        if (
          (this.updatedAt !== s && this.setPrevFrameValue(),
          (this.prev = this.current),
          this.setCurrent(r),
          this.current !== this.prev &&
            ((o = this.events.change) == null || o.notify(this.current),
            this.dependents))
        )
          for (const i of this.dependents) i.dirty();
      }),
      (this.hasAnimated = !1),
      this.setCurrent(t),
      (this.owner = n.owner);
  }
  setCurrent(t) {
    (this.current = t),
      (this.updatedAt = rt.now()),
      this.canTrackVelocity === null &&
        t !== void 0 &&
        (this.canTrackVelocity = XR(this.current));
  }
  setPrevFrameValue(t = this.current) {
    (this.prevFrameValue = t), (this.prevUpdatedAt = this.updatedAt);
  }
  onChange(t) {
    return this.on("change", t);
  }
  on(t, n) {
    this.events[t] || (this.events[t] = new dh());
    const r = this.events[t].add(n);
    return t === "change"
      ? () => {
          r(),
            ge.read(() => {
              this.events.change.getSize() || this.stop();
            });
        }
      : r;
  }
  clearListeners() {
    for (const t in this.events) this.events[t].clear();
  }
  attach(t, n) {
    (this.passiveEffect = t), (this.stopPassiveEffect = n);
  }
  set(t) {
    this.passiveEffect
      ? this.passiveEffect(t, this.updateAndNotify)
      : this.updateAndNotify(t);
  }
  setWithVelocity(t, n, r) {
    this.set(n),
      (this.prev = void 0),
      (this.prevFrameValue = t),
      (this.prevUpdatedAt = this.updatedAt - r);
  }
  jump(t, n = !0) {
    this.updateAndNotify(t),
      (this.prev = t),
      (this.prevUpdatedAt = this.prevFrameValue = void 0),
      n && this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect();
  }
  dirty() {
    var t;
    (t = this.events.change) == null || t.notify(this.current);
  }
  addDependent(t) {
    this.dependents || (this.dependents = new Set()), this.dependents.add(t);
  }
  removeDependent(t) {
    this.dependents && this.dependents.delete(t);
  }
  get() {
    return this.current;
  }
  getPrevious() {
    return this.prev;
  }
  getVelocity() {
    const t = rt.now();
    if (
      !this.canTrackVelocity ||
      this.prevFrameValue === void 0 ||
      t - this.updatedAt > ug
    )
      return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, ug);
    return C1(parseFloat(this.current) - parseFloat(this.prevFrameValue), n);
  }
  start(t) {
    return (
      this.stop(),
      new Promise((n) => {
        (this.hasAnimated = !0),
          (this.animation = t(n)),
          this.events.animationStart && this.events.animationStart.notify();
      }).then(() => {
        this.events.animationComplete && this.events.animationComplete.notify(),
          this.clearAnimation();
      })
    );
  }
  stop() {
    this.animation &&
      (this.animation.stop(),
      this.events.animationCancel && this.events.animationCancel.notify()),
      this.clearAnimation();
  }
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  destroy() {
    var t, n;
    (t = this.dependents) == null || t.clear(),
      (n = this.events.destroy) == null || n.notify(),
      this.clearListeners(),
      this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function Xs(e, t) {
  return new qR(e, t);
}
const { schedule: Eh, cancel: J3 } = L1(queueMicrotask, !1),
  Lt = { x: !1, y: !1 };
function aw() {
  return Lt.x || Lt.y;
}
function ZR(e) {
  return e === "x" || e === "y"
    ? Lt[e]
      ? null
      : ((Lt[e] = !0),
        () => {
          Lt[e] = !1;
        })
    : Lt.x || Lt.y
    ? null
    : ((Lt.x = Lt.y = !0),
      () => {
        Lt.x = Lt.y = !1;
      });
}
function lw(e, t) {
  const n = QR(e),
    r = new AbortController(),
    s = { passive: !0, ...t, signal: r.signal };
  return [n, s, () => r.abort()];
}
function dg(e) {
  return !(e.pointerType === "touch" || aw());
}
function JR(e, t, n = {}) {
  const [r, s, o] = lw(e, n),
    i = (a) => {
      if (!dg(a)) return;
      const { target: l } = a,
        c = t(l, a);
      if (typeof c != "function" || !l) return;
      const d = (f) => {
        dg(f) && (c(f), l.removeEventListener("pointerleave", d));
      };
      l.addEventListener("pointerleave", d, s);
    };
  return (
    r.forEach((a) => {
      a.addEventListener("pointerenter", i, s);
    }),
    o
  );
}
const cw = (e, t) => (t ? (e === t ? !0 : cw(e, t.parentElement)) : !1),
  Ph = (e) =>
    e.pointerType === "mouse"
      ? typeof e.button != "number" || e.button <= 0
      : e.isPrimary !== !1,
  eA = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function tA(e) {
  return eA.has(e.tagName) || e.tabIndex !== -1;
}
const Ma = new WeakSet();
function fg(e) {
  return (t) => {
    t.key === "Enter" && e(t);
  };
}
function Xc(e, t) {
  e.dispatchEvent(
    new PointerEvent("pointer" + t, { isPrimary: !0, bubbles: !0 })
  );
}
const nA = (e, t) => {
  const n = e.currentTarget;
  if (!n) return;
  const r = fg(() => {
    if (Ma.has(n)) return;
    Xc(n, "down");
    const s = fg(() => {
        Xc(n, "up");
      }),
      o = () => Xc(n, "cancel");
    n.addEventListener("keyup", s, t), n.addEventListener("blur", o, t);
  });
  n.addEventListener("keydown", r, t),
    n.addEventListener("blur", () => n.removeEventListener("keydown", r), t);
};
function hg(e) {
  return Ph(e) && !aw();
}
function rA(e, t, n = {}) {
  const [r, s, o] = lw(e, n),
    i = (a) => {
      const l = a.currentTarget;
      if (!hg(a)) return;
      Ma.add(l);
      const c = t(l, a),
        d = (p, b) => {
          window.removeEventListener("pointerup", f),
            window.removeEventListener("pointercancel", h),
            Ma.has(l) && Ma.delete(l),
            hg(p) && typeof c == "function" && c(p, { success: b });
        },
        f = (p) => {
          d(
            p,
            l === window ||
              l === document ||
              n.useGlobalTarget ||
              cw(l, p.target)
          );
        },
        h = (p) => {
          d(p, !1);
        };
      window.addEventListener("pointerup", f, s),
        window.addEventListener("pointercancel", h, s);
    };
  return (
    r.forEach((a) => {
      (n.useGlobalTarget ? window : a).addEventListener("pointerdown", i, s),
        iw(a) &&
          (a.addEventListener("focus", (c) => nA(c, s)),
          !tA(a) && !a.hasAttribute("tabindex") && (a.tabIndex = 0));
    }),
    o
  );
}
function uw(e) {
  return S1(e) && "ownerSVGElement" in e;
}
function sA(e) {
  return uw(e) && e.tagName === "svg";
}
const We = (e) => !!(e && e.getVelocity),
  oA = [...nw, Ee, pr],
  iA = (e) => oA.find(tw(e)),
  Nh = y.createContext({
    transformPagePoint: (e) => e,
    isStatic: !1,
    reducedMotion: "never",
  });
function pg(e, t) {
  if (typeof e == "function") return e(t);
  e != null && (e.current = t);
}
function aA(...e) {
  return (t) => {
    let n = !1;
    const r = e.map((s) => {
      const o = pg(s, t);
      return !n && typeof o == "function" && (n = !0), o;
    });
    if (n)
      return () => {
        for (let s = 0; s < r.length; s++) {
          const o = r[s];
          typeof o == "function" ? o() : pg(e[s], null);
        }
      };
  };
}
function lA(...e) {
  return y.useCallback(aA(...e), e);
}
class cA extends y.Component {
  getSnapshotBeforeUpdate(t) {
    const n = this.props.childRef.current;
    if (n && t.isPresent && !this.props.isPresent) {
      const r = n.offsetParent,
        s = (iw(r) && r.offsetWidth) || 0,
        o = this.props.sizeRef.current;
      (o.height = n.offsetHeight || 0),
        (o.width = n.offsetWidth || 0),
        (o.top = n.offsetTop),
        (o.left = n.offsetLeft),
        (o.right = s - o.width - o.left);
    }
    return null;
  }
  componentDidUpdate() {}
  render() {
    return this.props.children;
  }
}
function uA({ children: e, isPresent: t, anchorX: n, root: r }) {
  const s = y.useId(),
    o = y.useRef(null),
    i = y.useRef({ width: 0, height: 0, top: 0, left: 0, right: 0 }),
    { nonce: a } = y.useContext(Nh),
    l = lA(o, e == null ? void 0 : e.ref);
  return (
    y.useInsertionEffect(() => {
      const { width: c, height: d, top: f, left: h, right: p } = i.current;
      if (t || !o.current || !c || !d) return;
      const b = n === "left" ? `left: ${h}` : `right: ${p}`;
      o.current.dataset.motionPopId = s;
      const x = document.createElement("style");
      a && (x.nonce = a);
      const w = r ?? document.head;
      return (
        w.appendChild(x),
        x.sheet &&
          x.sheet.insertRule(`
          [data-motion-pop-id="${s}"] {
            position: absolute !important;
            width: ${c}px !important;
            height: ${d}px !important;
            ${b}px !important;
            top: ${f}px !important;
          }
        `),
        () => {
          w.contains(x) && w.removeChild(x);
        }
      );
    }, [t]),
    u.jsx(cA, {
      isPresent: t,
      childRef: o,
      sizeRef: i,
      children: y.cloneElement(e, { ref: l }),
    })
  );
}
const dA = ({
  children: e,
  initial: t,
  isPresent: n,
  onExitComplete: r,
  custom: s,
  presenceAffectsLayout: o,
  mode: i,
  anchorX: a,
  root: l,
}) => {
  const c = ih(fA),
    d = y.useId();
  let f = !0,
    h = y.useMemo(
      () => (
        (f = !1),
        {
          id: d,
          initial: t,
          isPresent: n,
          custom: s,
          onExitComplete: (p) => {
            c.set(p, !0);
            for (const b of c.values()) if (!b) return;
            r && r();
          },
          register: (p) => (c.set(p, !1), () => c.delete(p)),
        }
      ),
      [n, c, r]
    );
  return (
    o && f && (h = { ...h }),
    y.useMemo(() => {
      c.forEach((p, b) => c.set(b, !1));
    }, [n]),
    y.useEffect(() => {
      !n && !c.size && r && r();
    }, [n]),
    i === "popLayout" &&
      (e = u.jsx(uA, { isPresent: n, anchorX: a, root: l, children: e })),
    u.jsx(Jl.Provider, { value: h, children: e })
  );
};
function fA() {
  return new Map();
}
function dw(e = !0) {
  const t = y.useContext(Jl);
  if (t === null) return [!0, null];
  const { isPresent: n, onExitComplete: r, register: s } = t,
    o = y.useId();
  y.useEffect(() => {
    if (e) return s(o);
  }, [e]);
  const i = y.useCallback(() => e && r && r(o), [o, r, e]);
  return !n && r ? [!1, i] : [!0];
}
const pa = (e) => e.key || "";
function mg(e) {
  const t = [];
  return (
    y.Children.forEach(e, (n) => {
      y.isValidElement(n) && t.push(n);
    }),
    t
  );
}
const Wn = ({
    children: e,
    custom: t,
    initial: n = !0,
    onExitComplete: r,
    presenceAffectsLayout: s = !0,
    mode: o = "sync",
    propagate: i = !1,
    anchorX: a = "left",
    root: l,
  }) => {
    const [c, d] = dw(i),
      f = y.useMemo(() => mg(e), [e]),
      h = i && !c ? [] : f.map(pa),
      p = y.useRef(!0),
      b = y.useRef(f),
      x = ih(() => new Map()),
      [w, m] = y.useState(f),
      [g, v] = y.useState(f);
    w1(() => {
      (p.current = !1), (b.current = f);
      for (let E = 0; E < g.length; E++) {
        const N = pa(g[E]);
        h.includes(N) ? x.delete(N) : x.get(N) !== !0 && x.set(N, !1);
      }
    }, [g, h.length, h.join("-")]);
    const S = [];
    if (f !== w) {
      let E = [...f];
      for (let N = 0; N < g.length; N++) {
        const j = g[N],
          I = pa(j);
        h.includes(I) || (E.splice(N, 0, j), S.push(j));
      }
      return o === "wait" && S.length && (E = S), v(mg(E)), m(f), null;
    }
    const { forceRender: T } = y.useContext(oh);
    return u.jsx(u.Fragment, {
      children: g.map((E) => {
        const N = pa(E),
          j = i && !c ? !1 : f === g || h.includes(N),
          I = () => {
            if (x.has(N)) x.set(N, !0);
            else return;
            let D = !0;
            x.forEach((B) => {
              B || (D = !1);
            }),
              D &&
                (T == null || T(),
                v(b.current),
                i && (d == null || d()),
                r && r());
          };
        return u.jsx(
          dA,
          {
            isPresent: j,
            initial: !p.current || n ? void 0 : !1,
            custom: t,
            presenceAffectsLayout: s,
            mode: o,
            root: l,
            onExitComplete: j ? void 0 : I,
            anchorX: a,
            children: E,
          },
          N
        );
      }),
    });
  },
  fw = y.createContext({ strict: !1 }),
  gg = {
    animation: [
      "animate",
      "variants",
      "whileHover",
      "whileTap",
      "exit",
      "whileInView",
      "whileFocus",
      "whileDrag",
    ],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"],
  },
  qs = {};
for (const e in gg) qs[e] = { isEnabled: (t) => gg[e].some((n) => !!t[n]) };
function hA(e) {
  for (const t in e) qs[t] = { ...qs[t], ...e[t] };
}
const pA = new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "ignoreStrict",
  "viewport",
]);
function wl(e) {
  return (
    e.startsWith("while") ||
    (e.startsWith("drag") && e !== "draggable") ||
    e.startsWith("layout") ||
    e.startsWith("onTap") ||
    e.startsWith("onPan") ||
    e.startsWith("onLayout") ||
    pA.has(e)
  );
}
let hw = (e) => !wl(e);
function mA(e) {
  typeof e == "function" && (hw = (t) => (t.startsWith("on") ? !wl(t) : e(t)));
}
try {
  mA(require("@emotion/is-prop-valid").default);
} catch {}
function gA(e, t, n) {
  const r = {};
  for (const s in e)
    (s === "values" && typeof e.values == "object") ||
      ((hw(s) ||
        (n === !0 && wl(s)) ||
        (!t && !wl(s)) ||
        (e.draggable && s.startsWith("onDrag"))) &&
        (r[s] = e[s]));
  return r;
}
const ec = y.createContext({});
function tc(e) {
  return e !== null && typeof e == "object" && typeof e.start == "function";
}
function wi(e) {
  return typeof e == "string" || Array.isArray(e);
}
const jh = [
    "animate",
    "whileInView",
    "whileFocus",
    "whileHover",
    "whileTap",
    "whileDrag",
    "exit",
  ],
  Rh = ["initial", ...jh];
function nc(e) {
  return tc(e.animate) || Rh.some((t) => wi(e[t]));
}
function pw(e) {
  return !!(nc(e) || e.variants);
}
function yA(e, t) {
  if (nc(e)) {
    const { initial: n, animate: r } = e;
    return {
      initial: n === !1 || wi(n) ? n : void 0,
      animate: wi(r) ? r : void 0,
    };
  }
  return e.inherit !== !1 ? t : {};
}
function vA(e) {
  const { initial: t, animate: n } = yA(e, y.useContext(ec));
  return y.useMemo(() => ({ initial: t, animate: n }), [yg(t), yg(n)]);
}
function yg(e) {
  return Array.isArray(e) ? e.join(" ") : e;
}
const bi = {};
function xA(e) {
  for (const t in e) (bi[t] = e[t]), ph(t) && (bi[t].isCSSVariable = !0);
}
function mw(e, { layout: t, layoutId: n }) {
  return (
    ao.has(e) ||
    e.startsWith("origin") ||
    ((t || n !== void 0) && (!!bi[e] || e === "opacity"))
  );
}
const wA = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective",
  },
  bA = io.length;
function SA(e, t, n) {
  let r = "",
    s = !0;
  for (let o = 0; o < bA; o++) {
    const i = io[o],
      a = e[i];
    if (a === void 0) continue;
    let l = !0;
    if (
      (typeof a == "number"
        ? (l = a === (i.startsWith("scale") ? 1 : 0))
        : (l = parseFloat(a) === 0),
      !l || n)
    ) {
      const c = ow(a, Th[i]);
      if (!l) {
        s = !1;
        const d = wA[i] || i;
        r += `${d}(${c}) `;
      }
      n && (t[i] = c);
    }
  }
  return (r = r.trim()), n ? (r = n(t, s ? "" : r)) : s && (r = "none"), r;
}
function Ah(e, t, n) {
  const { style: r, vars: s, transformOrigin: o } = e;
  let i = !1,
    a = !1;
  for (const l in t) {
    const c = t[l];
    if (ao.has(l)) {
      i = !0;
      continue;
    } else if (ph(l)) {
      s[l] = c;
      continue;
    } else {
      const d = ow(c, Th[l]);
      l.startsWith("origin") ? ((a = !0), (o[l] = d)) : (r[l] = d);
    }
  }
  if (
    (t.transform ||
      (i || n
        ? (r.transform = SA(t, e.transform, n))
        : r.transform && (r.transform = "none")),
    a)
  ) {
    const { originX: l = "50%", originY: c = "50%", originZ: d = 0 } = o;
    r.transformOrigin = `${l} ${c} ${d}`;
  }
}
const Mh = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} });
function gw(e, t, n) {
  for (const r in t) !We(t[r]) && !mw(r, n) && (e[r] = t[r]);
}
function kA({ transformTemplate: e }, t) {
  return y.useMemo(() => {
    const n = Mh();
    return Ah(n, t, e), Object.assign({}, n.vars, n.style);
  }, [t]);
}
function CA(e, t) {
  const n = e.style || {},
    r = {};
  return gw(r, n, e), Object.assign(r, kA(e, t)), r;
}
function TA(e, t) {
  const n = {},
    r = CA(e, t);
  return (
    e.drag &&
      e.dragListener !== !1 &&
      ((n.draggable = !1),
      (r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none"),
      (r.touchAction =
        e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`)),
    e.tabIndex === void 0 &&
      (e.onTap || e.onTapStart || e.whileTap) &&
      (n.tabIndex = 0),
    (n.style = r),
    n
  );
}
const EA = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
  PA = { offset: "strokeDashoffset", array: "strokeDasharray" };
function NA(e, t, n = 1, r = 0, s = !0) {
  e.pathLength = 1;
  const o = s ? EA : PA;
  e[o.offset] = G.transform(-r);
  const i = G.transform(t),
    a = G.transform(n);
  e[o.array] = `${i} ${a}`;
}
function yw(
  e,
  {
    attrX: t,
    attrY: n,
    attrScale: r,
    pathLength: s,
    pathSpacing: o = 1,
    pathOffset: i = 0,
    ...a
  },
  l,
  c,
  d
) {
  if ((Ah(e, a, c), l)) {
    e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
    return;
  }
  (e.attrs = e.style), (e.style = {});
  const { attrs: f, style: h } = e;
  f.transform && ((h.transform = f.transform), delete f.transform),
    (h.transform || f.transformOrigin) &&
      ((h.transformOrigin = f.transformOrigin ?? "50% 50%"),
      delete f.transformOrigin),
    h.transform &&
      ((h.transformBox = (d == null ? void 0 : d.transformBox) ?? "fill-box"),
      delete f.transformBox),
    t !== void 0 && (f.x = t),
    n !== void 0 && (f.y = n),
    r !== void 0 && (f.scale = r),
    s !== void 0 && NA(f, s, o, i, !1);
}
const vw = () => ({ ...Mh(), attrs: {} }),
  xw = (e) => typeof e == "string" && e.toLowerCase() === "svg";
function jA(e, t, n, r) {
  const s = y.useMemo(() => {
    const o = vw();
    return (
      yw(o, t, xw(r), e.transformTemplate, e.style),
      { ...o.attrs, style: { ...o.style } }
    );
  }, [t]);
  if (e.style) {
    const o = {};
    gw(o, e.style, e), (s.style = { ...o, ...s.style });
  }
  return s;
}
const RA = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view",
];
function Dh(e) {
  return typeof e != "string" || e.includes("-")
    ? !1
    : !!(RA.indexOf(e) > -1 || /[A-Z]/u.test(e));
}
function AA(e, t, n, { latestValues: r }, s, o = !1) {
  const a = (Dh(e) ? jA : TA)(t, r, s, e),
    l = gA(t, typeof e == "string", o),
    c = e !== y.Fragment ? { ...l, ...a, ref: n } : {},
    { children: d } = t,
    f = y.useMemo(() => (We(d) ? d.get() : d), [d]);
  return y.createElement(e, { ...c, children: f });
}
function vg(e) {
  const t = [{}, {}];
  return (
    e == null ||
      e.values.forEach((n, r) => {
        (t[0][r] = n.get()), (t[1][r] = n.getVelocity());
      }),
    t
  );
}
function Ih(e, t, n, r) {
  if (typeof t == "function") {
    const [s, o] = vg(r);
    t = t(n !== void 0 ? n : e.custom, s, o);
  }
  if (
    (typeof t == "string" && (t = e.variants && e.variants[t]),
    typeof t == "function")
  ) {
    const [s, o] = vg(r);
    t = t(n !== void 0 ? n : e.custom, s, o);
  }
  return t;
}
function Da(e) {
  return We(e) ? e.get() : e;
}
function MA({ scrapeMotionValuesFromProps: e, createRenderState: t }, n, r, s) {
  return { latestValues: DA(n, r, s, e), renderState: t() };
}
function DA(e, t, n, r) {
  const s = {},
    o = r(e, {});
  for (const h in o) s[h] = Da(o[h]);
  let { initial: i, animate: a } = e;
  const l = nc(e),
    c = pw(e);
  t &&
    c &&
    !l &&
    e.inherit !== !1 &&
    (i === void 0 && (i = t.initial), a === void 0 && (a = t.animate));
  let d = n ? n.initial === !1 : !1;
  d = d || i === !1;
  const f = d ? a : i;
  if (f && typeof f != "boolean" && !tc(f)) {
    const h = Array.isArray(f) ? f : [f];
    for (let p = 0; p < h.length; p++) {
      const b = Ih(e, h[p]);
      if (b) {
        const { transitionEnd: x, transition: w, ...m } = b;
        for (const g in m) {
          let v = m[g];
          if (Array.isArray(v)) {
            const S = d ? v.length - 1 : 0;
            v = v[S];
          }
          v !== null && (s[g] = v);
        }
        for (const g in x) s[g] = x[g];
      }
    }
  }
  return s;
}
const ww = (e) => (t, n) => {
  const r = y.useContext(ec),
    s = y.useContext(Jl),
    o = () => MA(e, t, r, s);
  return n ? o() : ih(o);
};
function Lh(e, t, n) {
  var o;
  const { style: r } = e,
    s = {};
  for (const i in r)
    (We(r[i]) ||
      (t.style && We(t.style[i])) ||
      mw(i, e) ||
      ((o = n == null ? void 0 : n.getValue(i)) == null
        ? void 0
        : o.liveStyle) !== void 0) &&
      (s[i] = r[i]);
  return s;
}
const IA = ww({ scrapeMotionValuesFromProps: Lh, createRenderState: Mh });
function bw(e, t, n) {
  const r = Lh(e, t, n);
  for (const s in e)
    if (We(e[s]) || We(t[s])) {
      const o =
        io.indexOf(s) !== -1
          ? "attr" + s.charAt(0).toUpperCase() + s.substring(1)
          : s;
      r[o] = e[s];
    }
  return r;
}
const LA = ww({ scrapeMotionValuesFromProps: bw, createRenderState: vw }),
  OA = Symbol.for("motionComponentSymbol");
function ws(e) {
  return (
    e &&
    typeof e == "object" &&
    Object.prototype.hasOwnProperty.call(e, "current")
  );
}
function _A(e, t, n) {
  return y.useCallback(
    (r) => {
      r && e.onMount && e.onMount(r),
        t && (r ? t.mount(r) : t.unmount()),
        n && (typeof n == "function" ? n(r) : ws(n) && (n.current = r));
    },
    [t]
  );
}
const Oh = (e) => e.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase(),
  FA = "framerAppearId",
  Sw = "data-" + Oh(FA),
  kw = y.createContext({});
function VA(e, t, n, r, s) {
  var x, w;
  const { visualElement: o } = y.useContext(ec),
    i = y.useContext(fw),
    a = y.useContext(Jl),
    l = y.useContext(Nh).reducedMotion,
    c = y.useRef(null);
  (r = r || i.renderer),
    !c.current &&
      r &&
      (c.current = r(e, {
        visualState: t,
        parent: o,
        props: n,
        presenceContext: a,
        blockInitialAnimation: a ? a.initial === !1 : !1,
        reducedMotionConfig: l,
      }));
  const d = c.current,
    f = y.useContext(kw);
  d &&
    !d.projection &&
    s &&
    (d.type === "html" || d.type === "svg") &&
    zA(c.current, n, s, f);
  const h = y.useRef(!1);
  y.useInsertionEffect(() => {
    d && h.current && d.update(n, a);
  });
  const p = n[Sw],
    b = y.useRef(
      !!p &&
        !((x = window.MotionHandoffIsComplete) != null && x.call(window, p)) &&
        ((w = window.MotionHasOptimisedAnimation) == null
          ? void 0
          : w.call(window, p))
    );
  return (
    w1(() => {
      d &&
        ((h.current = !0),
        (window.MotionIsMounted = !0),
        d.updateFeatures(),
        d.scheduleRenderMicrotask(),
        b.current && d.animationState && d.animationState.animateChanges());
    }),
    y.useEffect(() => {
      d &&
        (!b.current && d.animationState && d.animationState.animateChanges(),
        b.current &&
          (queueMicrotask(() => {
            var m;
            (m = window.MotionHandoffMarkAsComplete) == null ||
              m.call(window, p);
          }),
          (b.current = !1)),
        (d.enteringChildren = void 0));
    }),
    d
  );
}
function zA(e, t, n, r) {
  const {
    layoutId: s,
    layout: o,
    drag: i,
    dragConstraints: a,
    layoutScroll: l,
    layoutRoot: c,
    layoutCrossfade: d,
  } = t;
  (e.projection = new n(
    e.latestValues,
    t["data-framer-portal-id"] ? void 0 : Cw(e.parent)
  )),
    e.projection.setOptions({
      layoutId: s,
      layout: o,
      alwaysMeasureLayout: !!i || (a && ws(a)),
      visualElement: e,
      animationType: typeof o == "string" ? o : "both",
      initialPromotionConfig: r,
      crossfade: d,
      layoutScroll: l,
      layoutRoot: c,
    });
}
function Cw(e) {
  if (e) return e.options.allowProjection !== !1 ? e.projection : Cw(e.parent);
}
function qc(e, { forwardMotionProps: t = !1 } = {}, n, r) {
  n && hA(n);
  const s = Dh(e) ? LA : IA;
  function o(a, l) {
    let c;
    const d = { ...y.useContext(Nh), ...a, layoutId: BA(a) },
      { isStatic: f } = d,
      h = vA(a),
      p = s(a, f);
    if (!f && ah) {
      $A();
      const b = UA(d);
      (c = b.MeasureLayout),
        (h.visualElement = VA(e, p, d, r, b.ProjectionNode));
    }
    return u.jsxs(ec.Provider, {
      value: h,
      children: [
        c && h.visualElement
          ? u.jsx(c, { visualElement: h.visualElement, ...d })
          : null,
        AA(e, a, _A(p, h.visualElement, l), p, f, t),
      ],
    });
  }
  o.displayName = `motion.${
    typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`
  }`;
  const i = y.forwardRef(o);
  return (i[OA] = e), i;
}
function BA({ layoutId: e }) {
  const t = y.useContext(oh).id;
  return t && e !== void 0 ? t + "-" + e : e;
}
function $A(e, t) {
  y.useContext(fw).strict;
}
function UA(e) {
  const { drag: t, layout: n } = qs;
  if (!t && !n) return {};
  const r = { ...t, ...n };
  return {
    MeasureLayout:
      (t != null && t.isEnabled(e)) || (n != null && n.isEnabled(e))
        ? r.MeasureLayout
        : void 0,
    ProjectionNode: r.ProjectionNode,
  };
}
function WA(e, t) {
  if (typeof Proxy > "u") return qc;
  const n = new Map(),
    r = (o, i) => qc(o, i, e, t),
    s = (o, i) => r(o, i);
  return new Proxy(s, {
    get: (o, i) =>
      i === "create"
        ? r
        : (n.has(i) || n.set(i, qc(i, void 0, e, t)), n.get(i)),
  });
}
function Tw({ top: e, left: t, right: n, bottom: r }) {
  return { x: { min: t, max: n }, y: { min: e, max: r } };
}
function HA({ x: e, y: t }) {
  return { top: t.min, right: e.max, bottom: t.max, left: e.min };
}
function KA(e, t) {
  if (!t) return e;
  const n = t({ x: e.left, y: e.top }),
    r = t({ x: e.right, y: e.bottom });
  return { top: n.y, left: n.x, bottom: r.y, right: r.x };
}
function Zc(e) {
  return e === void 0 || e === 1;
}
function Ad({ scale: e, scaleX: t, scaleY: n }) {
  return !Zc(e) || !Zc(t) || !Zc(n);
}
function Tr(e) {
  return (
    Ad(e) ||
    Ew(e) ||
    e.z ||
    e.rotate ||
    e.rotateX ||
    e.rotateY ||
    e.skewX ||
    e.skewY
  );
}
function Ew(e) {
  return xg(e.x) || xg(e.y);
}
function xg(e) {
  return e && e !== "0%";
}
function bl(e, t, n) {
  const r = e - n,
    s = t * r;
  return n + s;
}
function wg(e, t, n, r, s) {
  return s !== void 0 && (e = bl(e, s, r)), bl(e, n, r) + t;
}
function Md(e, t = 0, n = 1, r, s) {
  (e.min = wg(e.min, t, n, r, s)), (e.max = wg(e.max, t, n, r, s));
}
function Pw(e, { x: t, y: n }) {
  Md(e.x, t.translate, t.scale, t.originPoint),
    Md(e.y, n.translate, n.scale, n.originPoint);
}
const bg = 0.999999999999,
  Sg = 1.0000000000001;
function GA(e, t, n, r = !1) {
  const s = n.length;
  if (!s) return;
  t.x = t.y = 1;
  let o, i;
  for (let a = 0; a < s; a++) {
    (o = n[a]), (i = o.projectionDelta);
    const { visualElement: l } = o.options;
    (l && l.props.style && l.props.style.display === "contents") ||
      (r &&
        o.options.layoutScroll &&
        o.scroll &&
        o !== o.root &&
        Ss(e, { x: -o.scroll.offset.x, y: -o.scroll.offset.y }),
      i && ((t.x *= i.x.scale), (t.y *= i.y.scale), Pw(e, i)),
      r && Tr(o.latestValues) && Ss(e, o.latestValues));
  }
  t.x < Sg && t.x > bg && (t.x = 1), t.y < Sg && t.y > bg && (t.y = 1);
}
function bs(e, t) {
  (e.min = e.min + t), (e.max = e.max + t);
}
function kg(e, t, n, r, s = 0.5) {
  const o = ve(e.min, e.max, s);
  Md(e, t, n, o, r);
}
function Ss(e, t) {
  kg(e.x, t.x, t.scaleX, t.scale, t.originX),
    kg(e.y, t.y, t.scaleY, t.scale, t.originY);
}
function Nw(e, t) {
  return Tw(KA(e.getBoundingClientRect(), t));
}
function YA(e, t, n) {
  const r = Nw(e, n),
    { scroll: s } = t;
  return s && (bs(r.x, s.offset.x), bs(r.y, s.offset.y)), r;
}
const Cg = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
  ks = () => ({ x: Cg(), y: Cg() }),
  Tg = () => ({ min: 0, max: 0 }),
  je = () => ({ x: Tg(), y: Tg() }),
  Dd = { current: null },
  jw = { current: !1 };
function QA() {
  if (((jw.current = !0), !!ah))
    if (window.matchMedia) {
      const e = window.matchMedia("(prefers-reduced-motion)"),
        t = () => (Dd.current = e.matches);
      e.addEventListener("change", t), t();
    } else Dd.current = !1;
}
const XA = new WeakMap();
function qA(e, t, n) {
  for (const r in t) {
    const s = t[r],
      o = n[r];
    if (We(s)) e.addValue(r, s);
    else if (We(o)) e.addValue(r, Xs(s, { owner: e }));
    else if (o !== s)
      if (e.hasValue(r)) {
        const i = e.getValue(r);
        i.liveStyle === !0 ? i.jump(s) : i.hasAnimated || i.set(s);
      } else {
        const i = e.getStaticValue(r);
        e.addValue(r, Xs(i !== void 0 ? i : s, { owner: e }));
      }
  }
  for (const r in n) t[r] === void 0 && e.removeValue(r);
  return t;
}
const Eg = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete",
];
class ZA {
  scrapeMotionValuesFromProps(t, n, r) {
    return {};
  }
  constructor(
    {
      parent: t,
      props: n,
      presenceContext: r,
      reducedMotionConfig: s,
      blockInitialAnimation: o,
      visualState: i,
    },
    a = {}
  ) {
    (this.current = null),
      (this.children = new Set()),
      (this.isVariantNode = !1),
      (this.isControllingVariants = !1),
      (this.shouldReduceMotion = null),
      (this.values = new Map()),
      (this.KeyframeResolver = kh),
      (this.features = {}),
      (this.valueSubscriptions = new Map()),
      (this.prevMotionValues = {}),
      (this.events = {}),
      (this.propEventSubscriptions = {}),
      (this.notifyUpdate = () => this.notify("Update", this.latestValues)),
      (this.render = () => {
        this.current &&
          (this.triggerBuild(),
          this.renderInstance(
            this.current,
            this.renderState,
            this.props.style,
            this.projection
          ));
      }),
      (this.renderScheduledAt = 0),
      (this.scheduleRender = () => {
        const h = rt.now();
        this.renderScheduledAt < h &&
          ((this.renderScheduledAt = h), ge.render(this.render, !1, !0));
      });
    const { latestValues: l, renderState: c } = i;
    (this.latestValues = l),
      (this.baseTarget = { ...l }),
      (this.initialValues = n.initial ? { ...l } : {}),
      (this.renderState = c),
      (this.parent = t),
      (this.props = n),
      (this.presenceContext = r),
      (this.depth = t ? t.depth + 1 : 0),
      (this.reducedMotionConfig = s),
      (this.options = a),
      (this.blockInitialAnimation = !!o),
      (this.isControllingVariants = nc(n)),
      (this.isVariantNode = pw(n)),
      this.isVariantNode && (this.variantChildren = new Set()),
      (this.manuallyAnimateOnMount = !!(t && t.current));
    const { willChange: d, ...f } = this.scrapeMotionValuesFromProps(
      n,
      {},
      this
    );
    for (const h in f) {
      const p = f[h];
      l[h] !== void 0 && We(p) && p.set(l[h]);
    }
  }
  mount(t) {
    var n;
    (this.current = t),
      XA.set(t, this),
      this.projection && !this.projection.instance && this.projection.mount(t),
      this.parent &&
        this.isVariantNode &&
        !this.isControllingVariants &&
        (this.removeFromVariantTree = this.parent.addVariantChild(this)),
      this.values.forEach((r, s) => this.bindToMotionValue(s, r)),
      jw.current || QA(),
      (this.shouldReduceMotion =
        this.reducedMotionConfig === "never"
          ? !1
          : this.reducedMotionConfig === "always"
          ? !0
          : Dd.current),
      (n = this.parent) == null || n.addChild(this),
      this.update(this.props, this.presenceContext);
  }
  unmount() {
    var t;
    this.projection && this.projection.unmount(),
      hr(this.notifyUpdate),
      hr(this.render),
      this.valueSubscriptions.forEach((n) => n()),
      this.valueSubscriptions.clear(),
      this.removeFromVariantTree && this.removeFromVariantTree(),
      (t = this.parent) == null || t.removeChild(this);
    for (const n in this.events) this.events[n].clear();
    for (const n in this.features) {
      const r = this.features[n];
      r && (r.unmount(), (r.isMounted = !1));
    }
    this.current = null;
  }
  addChild(t) {
    this.children.add(t),
      this.enteringChildren ?? (this.enteringChildren = new Set()),
      this.enteringChildren.add(t);
  }
  removeChild(t) {
    this.children.delete(t),
      this.enteringChildren && this.enteringChildren.delete(t);
  }
  bindToMotionValue(t, n) {
    this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)();
    const r = ao.has(t);
    r && this.onBindTransform && this.onBindTransform();
    const s = n.on("change", (i) => {
      (this.latestValues[t] = i),
        this.props.onUpdate && ge.preRender(this.notifyUpdate),
        r && this.projection && (this.projection.isTransformDirty = !0),
        this.scheduleRender();
    });
    let o;
    window.MotionCheckAppearSync &&
      (o = window.MotionCheckAppearSync(this, t, n)),
      this.valueSubscriptions.set(t, () => {
        s(), o && o(), n.owner && n.stop();
      });
  }
  sortNodePosition(t) {
    return !this.current ||
      !this.sortInstanceNodePosition ||
      this.type !== t.type
      ? 0
      : this.sortInstanceNodePosition(this.current, t.current);
  }
  updateFeatures() {
    let t = "animation";
    for (t in qs) {
      const n = qs[t];
      if (!n) continue;
      const { isEnabled: r, Feature: s } = n;
      if (
        (!this.features[t] &&
          s &&
          r(this.props) &&
          (this.features[t] = new s(this)),
        this.features[t])
      ) {
        const o = this.features[t];
        o.isMounted ? o.update() : (o.mount(), (o.isMounted = !0));
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  measureViewportBox() {
    return this.current
      ? this.measureInstanceViewportBox(this.current, this.props)
      : je();
  }
  getStaticValue(t) {
    return this.latestValues[t];
  }
  setStaticValue(t, n) {
    this.latestValues[t] = n;
  }
  update(t, n) {
    (t.transformTemplate || this.props.transformTemplate) &&
      this.scheduleRender(),
      (this.prevProps = this.props),
      (this.props = t),
      (this.prevPresenceContext = this.presenceContext),
      (this.presenceContext = n);
    for (let r = 0; r < Eg.length; r++) {
      const s = Eg[r];
      this.propEventSubscriptions[s] &&
        (this.propEventSubscriptions[s](),
        delete this.propEventSubscriptions[s]);
      const o = "on" + s,
        i = t[o];
      i && (this.propEventSubscriptions[s] = this.on(s, i));
    }
    (this.prevMotionValues = qA(
      this,
      this.scrapeMotionValuesFromProps(t, this.prevProps, this),
      this.prevMotionValues
    )),
      this.handleChildMotionValue && this.handleChildMotionValue();
  }
  getProps() {
    return this.props;
  }
  getVariant(t) {
    return this.props.variants ? this.props.variants[t] : void 0;
  }
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode
      ? this
      : this.parent
      ? this.parent.getClosestVariantNode()
      : void 0;
  }
  addVariantChild(t) {
    const n = this.getClosestVariantNode();
    if (n)
      return (
        n.variantChildren && n.variantChildren.add(t),
        () => n.variantChildren.delete(t)
      );
  }
  addValue(t, n) {
    const r = this.values.get(t);
    n !== r &&
      (r && this.removeValue(t),
      this.bindToMotionValue(t, n),
      this.values.set(t, n),
      (this.latestValues[t] = n.get()));
  }
  removeValue(t) {
    this.values.delete(t);
    const n = this.valueSubscriptions.get(t);
    n && (n(), this.valueSubscriptions.delete(t)),
      delete this.latestValues[t],
      this.removeValueFromRenderState(t, this.renderState);
  }
  hasValue(t) {
    return this.values.has(t);
  }
  getValue(t, n) {
    if (this.props.values && this.props.values[t]) return this.props.values[t];
    let r = this.values.get(t);
    return (
      r === void 0 &&
        n !== void 0 &&
        ((r = Xs(n === null ? void 0 : n, { owner: this })),
        this.addValue(t, r)),
      r
    );
  }
  readValue(t, n) {
    let r =
      this.latestValues[t] !== void 0 || !this.current
        ? this.latestValues[t]
        : this.getBaseTargetFromProps(this.props, t) ??
          this.readValueFromInstance(this.current, t, this.options);
    return (
      r != null &&
        (typeof r == "string" && (b1(r) || k1(r))
          ? (r = parseFloat(r))
          : !iA(r) && pr.test(n) && (r = sw(t, n)),
        this.setBaseTarget(t, We(r) ? r.get() : r)),
      We(r) ? r.get() : r
    );
  }
  setBaseTarget(t, n) {
    this.baseTarget[t] = n;
  }
  getBaseTarget(t) {
    var o;
    const { initial: n } = this.props;
    let r;
    if (typeof n == "string" || typeof n == "object") {
      const i = Ih(
        this.props,
        n,
        (o = this.presenceContext) == null ? void 0 : o.custom
      );
      i && (r = i[t]);
    }
    if (n && r !== void 0) return r;
    const s = this.getBaseTargetFromProps(this.props, t);
    return s !== void 0 && !We(s)
      ? s
      : this.initialValues[t] !== void 0 && r === void 0
      ? void 0
      : this.baseTarget[t];
  }
  on(t, n) {
    return this.events[t] || (this.events[t] = new dh()), this.events[t].add(n);
  }
  notify(t, ...n) {
    this.events[t] && this.events[t].notify(...n);
  }
  scheduleRenderMicrotask() {
    Eh.render(this.render);
  }
}
class Rw extends ZA {
  constructor() {
    super(...arguments), (this.KeyframeResolver = YR);
  }
  sortInstanceNodePosition(t, n) {
    return t.compareDocumentPosition(n) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(t, n) {
    return t.style ? t.style[n] : void 0;
  }
  removeValueFromRenderState(t, { vars: n, style: r }) {
    delete n[t], delete r[t];
  }
  handleChildMotionValue() {
    this.childSubscription &&
      (this.childSubscription(), delete this.childSubscription);
    const { children: t } = this.props;
    We(t) &&
      (this.childSubscription = t.on("change", (n) => {
        this.current && (this.current.textContent = `${n}`);
      }));
  }
}
function Aw(e, { style: t, vars: n }, r, s) {
  const o = e.style;
  let i;
  for (i in t) o[i] = t[i];
  s == null || s.applyProjectionStyles(o, r);
  for (i in n) o.setProperty(i, n[i]);
}
function JA(e) {
  return window.getComputedStyle(e);
}
class eM extends Rw {
  constructor() {
    super(...arguments), (this.type = "html"), (this.renderInstance = Aw);
  }
  readValueFromInstance(t, n) {
    var r;
    if (ao.has(n))
      return (r = this.projection) != null && r.isProjecting ? Cd(n) : hR(t, n);
    {
      const s = JA(t),
        o = (ph(n) ? s.getPropertyValue(n) : s[n]) || 0;
      return typeof o == "string" ? o.trim() : o;
    }
  }
  measureInstanceViewportBox(t, { transformPagePoint: n }) {
    return Nw(t, n);
  }
  build(t, n, r) {
    Ah(t, n, r.transformTemplate);
  }
  scrapeMotionValuesFromProps(t, n, r) {
    return Lh(t, n, r);
  }
}
const Mw = new Set([
  "baseFrequency",
  "diffuseConstant",
  "kernelMatrix",
  "kernelUnitLength",
  "keySplines",
  "keyTimes",
  "limitingConeAngle",
  "markerHeight",
  "markerWidth",
  "numOctaves",
  "targetX",
  "targetY",
  "surfaceScale",
  "specularConstant",
  "specularExponent",
  "stdDeviation",
  "tableValues",
  "viewBox",
  "gradientTransform",
  "pathLength",
  "startOffset",
  "textLength",
  "lengthAdjust",
]);
function tM(e, t, n, r) {
  Aw(e, t, void 0, r);
  for (const s in t.attrs) e.setAttribute(Mw.has(s) ? s : Oh(s), t.attrs[s]);
}
class nM extends Rw {
  constructor() {
    super(...arguments),
      (this.type = "svg"),
      (this.isSVGTag = !1),
      (this.measureInstanceViewportBox = je);
  }
  getBaseTargetFromProps(t, n) {
    return t[n];
  }
  readValueFromInstance(t, n) {
    if (ao.has(n)) {
      const r = rw(n);
      return (r && r.default) || 0;
    }
    return (n = Mw.has(n) ? n : Oh(n)), t.getAttribute(n);
  }
  scrapeMotionValuesFromProps(t, n, r) {
    return bw(t, n, r);
  }
  build(t, n, r) {
    yw(t, n, this.isSVGTag, r.transformTemplate, r.style);
  }
  renderInstance(t, n, r, s) {
    tM(t, n, r, s);
  }
  mount(t) {
    (this.isSVGTag = xw(t.tagName)), super.mount(t);
  }
}
const rM = (e, t) =>
  Dh(e) ? new nM(t) : new eM(t, { allowProjection: e !== y.Fragment });
function Ms(e, t, n) {
  const r = e.getProps();
  return Ih(r, t, n !== void 0 ? n : r.custom, e);
}
const Id = (e) => Array.isArray(e);
function sM(e, t, n) {
  e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, Xs(n));
}
function oM(e) {
  return Id(e) ? e[e.length - 1] || 0 : e;
}
function iM(e, t) {
  const n = Ms(e, t);
  let { transitionEnd: r = {}, transition: s = {}, ...o } = n || {};
  o = { ...o, ...r };
  for (const i in o) {
    const a = oM(o[i]);
    sM(e, i, a);
  }
}
function aM(e) {
  return !!(We(e) && e.add);
}
function Ld(e, t) {
  const n = e.getValue("willChange");
  if (aM(n)) return n.add(t);
  if (!n && jn.WillChange) {
    const r = new jn.WillChange("auto");
    e.addValue("willChange", r), r.add(t);
  }
}
function Dw(e) {
  return e.props[Sw];
}
const lM = (e) => e !== null;
function cM(e, { repeat: t, repeatType: n = "loop" }, r) {
  const s = e.filter(lM),
    o = t && n !== "loop" && t % 2 === 1 ? 0 : s.length - 1;
  return !o || r === void 0 ? s[o] : r;
}
const uM = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
  dM = (e) => ({
    type: "spring",
    stiffness: 550,
    damping: e === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10,
  }),
  fM = { type: "keyframes", duration: 0.8 },
  hM = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
  pM = (e, { keyframes: t }) =>
    t.length > 2
      ? fM
      : ao.has(e)
      ? e.startsWith("scale")
        ? dM(t[1])
        : uM
      : hM;
function mM({
  when: e,
  delay: t,
  delayChildren: n,
  staggerChildren: r,
  staggerDirection: s,
  repeat: o,
  repeatType: i,
  repeatDelay: a,
  from: l,
  elapsed: c,
  ...d
}) {
  return !!Object.keys(d).length;
}
const _h =
  (e, t, n, r = {}, s, o) =>
  (i) => {
    const a = Ch(r, e) || {},
      l = a.delay || r.delay || 0;
    let { elapsed: c = 0 } = r;
    c = c - ln(l);
    const d = {
      keyframes: Array.isArray(n) ? n : [null, n],
      ease: "easeOut",
      velocity: t.getVelocity(),
      ...a,
      delay: -c,
      onUpdate: (h) => {
        t.set(h), a.onUpdate && a.onUpdate(h);
      },
      onComplete: () => {
        i(), a.onComplete && a.onComplete();
      },
      name: e,
      motionValue: t,
      element: o ? void 0 : s,
    };
    mM(a) || Object.assign(d, pM(e, d)),
      d.duration && (d.duration = ln(d.duration)),
      d.repeatDelay && (d.repeatDelay = ln(d.repeatDelay)),
      d.from !== void 0 && (d.keyframes[0] = d.from);
    let f = !1;
    if (
      ((d.type === !1 || (d.duration === 0 && !d.repeatDelay)) &&
        (jd(d), d.delay === 0 && (f = !0)),
      (jn.instantAnimations || jn.skipAnimations) &&
        ((f = !0), jd(d), (d.delay = 0)),
      (d.allowFlatten = !a.type && !a.ease),
      f && !o && t.get() !== void 0)
    ) {
      const h = cM(d.keyframes, a);
      if (h !== void 0) {
        ge.update(() => {
          d.onUpdate(h), d.onComplete();
        });
        return;
      }
    }
    return a.isSync ? new Sh(d) : new OR(d);
  };
function gM({ protectedKeys: e, needsAnimating: t }, n) {
  const r = e.hasOwnProperty(n) && t[n] !== !0;
  return (t[n] = !1), r;
}
function Iw(e, t, { delay: n = 0, transitionOverride: r, type: s } = {}) {
  let { transition: o = e.getDefaultTransition(), transitionEnd: i, ...a } = t;
  r && (o = r);
  const l = [],
    c = s && e.animationState && e.animationState.getState()[s];
  for (const d in a) {
    const f = e.getValue(d, e.latestValues[d] ?? null),
      h = a[d];
    if (h === void 0 || (c && gM(c, d))) continue;
    const p = { delay: n, ...Ch(o || {}, d) },
      b = f.get();
    if (
      b !== void 0 &&
      !f.isAnimating &&
      !Array.isArray(h) &&
      h === b &&
      !p.velocity
    )
      continue;
    let x = !1;
    if (window.MotionHandoffAnimation) {
      const m = Dw(e);
      if (m) {
        const g = window.MotionHandoffAnimation(m, d, ge);
        g !== null && ((p.startTime = g), (x = !0));
      }
    }
    Ld(e, d),
      f.start(
        _h(d, f, h, e.shouldReduceMotion && ew.has(d) ? { type: !1 } : p, e, x)
      );
    const w = f.animation;
    w && l.push(w);
  }
  return (
    i &&
      Promise.all(l).then(() => {
        ge.update(() => {
          i && iM(e, i);
        });
      }),
    l
  );
}
function Lw(e, t, n, r = 0, s = 1) {
  const o = Array.from(e)
      .sort((c, d) => c.sortNodePosition(d))
      .indexOf(t),
    i = e.size,
    a = (i - 1) * r;
  return typeof n == "function" ? n(o, i) : s === 1 ? o * r : a - o * r;
}
function Od(e, t, n = {}) {
  var l;
  const r = Ms(
    e,
    t,
    n.type === "exit"
      ? (l = e.presenceContext) == null
        ? void 0
        : l.custom
      : void 0
  );
  let { transition: s = e.getDefaultTransition() || {} } = r || {};
  n.transitionOverride && (s = n.transitionOverride);
  const o = r ? () => Promise.all(Iw(e, r, n)) : () => Promise.resolve(),
    i =
      e.variantChildren && e.variantChildren.size
        ? (c = 0) => {
            const {
              delayChildren: d = 0,
              staggerChildren: f,
              staggerDirection: h,
            } = s;
            return yM(e, t, c, d, f, h, n);
          }
        : () => Promise.resolve(),
    { when: a } = s;
  if (a) {
    const [c, d] = a === "beforeChildren" ? [o, i] : [i, o];
    return c().then(() => d());
  } else return Promise.all([o(), i(n.delay)]);
}
function yM(e, t, n = 0, r = 0, s = 0, o = 1, i) {
  const a = [];
  for (const l of e.variantChildren)
    l.notify("AnimationStart", t),
      a.push(
        Od(l, t, {
          ...i,
          delay:
            n +
            (typeof r == "function" ? 0 : r) +
            Lw(e.variantChildren, l, r, s, o),
        }).then(() => l.notify("AnimationComplete", t))
      );
  return Promise.all(a);
}
function vM(e, t, n = {}) {
  e.notify("AnimationStart", t);
  let r;
  if (Array.isArray(t)) {
    const s = t.map((o) => Od(e, o, n));
    r = Promise.all(s);
  } else if (typeof t == "string") r = Od(e, t, n);
  else {
    const s = typeof t == "function" ? Ms(e, t, n.custom) : t;
    r = Promise.all(Iw(e, s, n));
  }
  return r.then(() => {
    e.notify("AnimationComplete", t);
  });
}
function Ow(e, t) {
  if (!Array.isArray(t)) return !1;
  const n = t.length;
  if (n !== e.length) return !1;
  for (let r = 0; r < n; r++) if (t[r] !== e[r]) return !1;
  return !0;
}
const xM = Rh.length;
function _w(e) {
  if (!e) return;
  if (!e.isControllingVariants) {
    const n = e.parent ? _w(e.parent) || {} : {};
    return e.props.initial !== void 0 && (n.initial = e.props.initial), n;
  }
  const t = {};
  for (let n = 0; n < xM; n++) {
    const r = Rh[n],
      s = e.props[r];
    (wi(s) || s === !1) && (t[r] = s);
  }
  return t;
}
const wM = [...jh].reverse(),
  bM = jh.length;
function SM(e) {
  return (t) =>
    Promise.all(t.map(({ animation: n, options: r }) => vM(e, n, r)));
}
function kM(e) {
  let t = SM(e),
    n = Pg(),
    r = !0;
  const s = (l) => (c, d) => {
    var h;
    const f = Ms(
      e,
      d,
      l === "exit"
        ? (h = e.presenceContext) == null
          ? void 0
          : h.custom
        : void 0
    );
    if (f) {
      const { transition: p, transitionEnd: b, ...x } = f;
      c = { ...c, ...x, ...b };
    }
    return c;
  };
  function o(l) {
    t = l(e);
  }
  function i(l) {
    const { props: c } = e,
      d = _w(e.parent) || {},
      f = [],
      h = new Set();
    let p = {},
      b = 1 / 0;
    for (let w = 0; w < bM; w++) {
      const m = wM[w],
        g = n[m],
        v = c[m] !== void 0 ? c[m] : d[m],
        S = wi(v),
        T = m === l ? g.isActive : null;
      T === !1 && (b = w);
      let E = v === d[m] && v !== c[m] && S;
      if (
        (E && r && e.manuallyAnimateOnMount && (E = !1),
        (g.protectedKeys = { ...p }),
        (!g.isActive && T === null) ||
          (!v && !g.prevProp) ||
          tc(v) ||
          typeof v == "boolean")
      )
        continue;
      const N = CM(g.prevProp, v);
      let j = N || (m === l && g.isActive && !E && S) || (w > b && S),
        I = !1;
      const D = Array.isArray(v) ? v : [v];
      let B = D.reduce(s(m), {});
      T === !1 && (B = {});
      const { prevResolvedValues: z = {} } = g,
        H = { ...z, ...B },
        F = (k) => {
          (j = !0),
            h.has(k) && ((I = !0), h.delete(k)),
            (g.needsAnimating[k] = !0);
          const C = e.getValue(k);
          C && (C.liveStyle = !1);
        };
      for (const k in H) {
        const C = B[k],
          P = z[k];
        if (p.hasOwnProperty(k)) continue;
        let A = !1;
        Id(C) && Id(P) ? (A = !Ow(C, P)) : (A = C !== P),
          A
            ? C != null
              ? F(k)
              : h.add(k)
            : C !== void 0 && h.has(k)
            ? F(k)
            : (g.protectedKeys[k] = !0);
      }
      (g.prevProp = v),
        (g.prevResolvedValues = B),
        g.isActive && (p = { ...p, ...B }),
        r && e.blockInitialAnimation && (j = !1);
      const K = E && N;
      j &&
        (!K || I) &&
        f.push(
          ...D.map((k) => {
            const C = { type: m };
            if (
              typeof k == "string" &&
              r &&
              !K &&
              e.manuallyAnimateOnMount &&
              e.parent
            ) {
              const { parent: P } = e,
                A = Ms(P, k);
              if (P.enteringChildren && A) {
                const { delayChildren: O } = A.transition || {};
                C.delay = Lw(P.enteringChildren, e, O);
              }
            }
            return { animation: k, options: C };
          })
        );
    }
    if (h.size) {
      const w = {};
      if (typeof c.initial != "boolean") {
        const m = Ms(e, Array.isArray(c.initial) ? c.initial[0] : c.initial);
        m && m.transition && (w.transition = m.transition);
      }
      h.forEach((m) => {
        const g = e.getBaseTarget(m),
          v = e.getValue(m);
        v && (v.liveStyle = !0), (w[m] = g ?? null);
      }),
        f.push({ animation: w });
    }
    let x = !!f.length;
    return (
      r &&
        (c.initial === !1 || c.initial === c.animate) &&
        !e.manuallyAnimateOnMount &&
        (x = !1),
      (r = !1),
      x ? t(f) : Promise.resolve()
    );
  }
  function a(l, c) {
    var f;
    if (n[l].isActive === c) return Promise.resolve();
    (f = e.variantChildren) == null ||
      f.forEach((h) => {
        var p;
        return (p = h.animationState) == null ? void 0 : p.setActive(l, c);
      }),
      (n[l].isActive = c);
    const d = i(l);
    for (const h in n) n[h].protectedKeys = {};
    return d;
  }
  return {
    animateChanges: i,
    setActive: a,
    setAnimateFunction: o,
    getState: () => n,
    reset: () => {
      n = Pg();
    },
  };
}
function CM(e, t) {
  return typeof t == "string" ? t !== e : Array.isArray(t) ? !Ow(t, e) : !1;
}
function br(e = !1) {
  return {
    isActive: e,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {},
  };
}
function Pg() {
  return {
    animate: br(!0),
    whileInView: br(),
    whileHover: br(),
    whileTap: br(),
    whileDrag: br(),
    whileFocus: br(),
    exit: br(),
  };
}
class vr {
  constructor(t) {
    (this.isMounted = !1), (this.node = t);
  }
  update() {}
}
class TM extends vr {
  constructor(t) {
    super(t), t.animationState || (t.animationState = kM(t));
  }
  updateAnimationControlsSubscription() {
    const { animate: t } = this.node.getProps();
    tc(t) && (this.unmountControls = t.subscribe(this.node));
  }
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: t } = this.node.getProps(),
      { animate: n } = this.node.prevProps || {};
    t !== n && this.updateAnimationControlsSubscription();
  }
  unmount() {
    var t;
    this.node.animationState.reset(),
      (t = this.unmountControls) == null || t.call(this);
  }
}
let EM = 0;
class PM extends vr {
  constructor() {
    super(...arguments), (this.id = EM++);
  }
  update() {
    if (!this.node.presenceContext) return;
    const { isPresent: t, onExitComplete: n } = this.node.presenceContext,
      { isPresent: r } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || t === r) return;
    const s = this.node.animationState.setActive("exit", !t);
    n &&
      !t &&
      s.then(() => {
        n(this.id);
      });
  }
  mount() {
    const { register: t, onExitComplete: n } = this.node.presenceContext || {};
    n && n(this.id), t && (this.unmount = t(this.id));
  }
  unmount() {}
}
const NM = { animation: { Feature: TM }, exit: { Feature: PM } };
function Si(e, t, n, r = { passive: !0 }) {
  return e.addEventListener(t, n, r), () => e.removeEventListener(t, n);
}
function Fi(e) {
  return { point: { x: e.pageX, y: e.pageY } };
}
const jM = (e) => (t) => Ph(t) && e(t, Fi(t));
function Ko(e, t, n, r) {
  return Si(e, t, jM(n), r);
}
const Fw = 1e-4,
  RM = 1 - Fw,
  AM = 1 + Fw,
  Vw = 0.01,
  MM = 0 - Vw,
  DM = 0 + Vw;
function Qe(e) {
  return e.max - e.min;
}
function IM(e, t, n) {
  return Math.abs(e - t) <= n;
}
function Ng(e, t, n, r = 0.5) {
  (e.origin = r),
    (e.originPoint = ve(t.min, t.max, e.origin)),
    (e.scale = Qe(n) / Qe(t)),
    (e.translate = ve(n.min, n.max, e.origin) - e.originPoint),
    ((e.scale >= RM && e.scale <= AM) || isNaN(e.scale)) && (e.scale = 1),
    ((e.translate >= MM && e.translate <= DM) || isNaN(e.translate)) &&
      (e.translate = 0);
}
function Go(e, t, n, r) {
  Ng(e.x, t.x, n.x, r ? r.originX : void 0),
    Ng(e.y, t.y, n.y, r ? r.originY : void 0);
}
function jg(e, t, n) {
  (e.min = n.min + t.min), (e.max = e.min + Qe(t));
}
function LM(e, t, n) {
  jg(e.x, t.x, n.x), jg(e.y, t.y, n.y);
}
function Rg(e, t, n) {
  (e.min = t.min - n.min), (e.max = e.min + Qe(t));
}
function Sl(e, t, n) {
  Rg(e.x, t.x, n.x), Rg(e.y, t.y, n.y);
}
function yt(e) {
  return [e("x"), e("y")];
}
const zw = ({ current: e }) => (e ? e.ownerDocument.defaultView : null),
  Ag = (e, t) => Math.abs(e - t);
function OM(e, t) {
  const n = Ag(e.x, t.x),
    r = Ag(e.y, t.y);
  return Math.sqrt(n ** 2 + r ** 2);
}
class Bw {
  constructor(
    t,
    n,
    {
      transformPagePoint: r,
      contextWindow: s = window,
      dragSnapToOrigin: o = !1,
      distanceThreshold: i = 3,
    } = {}
  ) {
    if (
      ((this.startEvent = null),
      (this.lastMoveEvent = null),
      (this.lastMoveEventInfo = null),
      (this.handlers = {}),
      (this.contextWindow = window),
      (this.updatePoint = () => {
        if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
        const h = eu(this.lastMoveEventInfo, this.history),
          p = this.startEvent !== null,
          b = OM(h.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
        if (!p && !b) return;
        const { point: x } = h,
          { timestamp: w } = Oe;
        this.history.push({ ...x, timestamp: w });
        const { onStart: m, onMove: g } = this.handlers;
        p ||
          (m && m(this.lastMoveEvent, h),
          (this.startEvent = this.lastMoveEvent)),
          g && g(this.lastMoveEvent, h);
      }),
      (this.handlePointerMove = (h, p) => {
        (this.lastMoveEvent = h),
          (this.lastMoveEventInfo = Jc(p, this.transformPagePoint)),
          ge.update(this.updatePoint, !0);
      }),
      (this.handlePointerUp = (h, p) => {
        this.end();
        const { onEnd: b, onSessionEnd: x, resumeAnimation: w } = this.handlers;
        if (
          (this.dragSnapToOrigin && w && w(),
          !(this.lastMoveEvent && this.lastMoveEventInfo))
        )
          return;
        const m = eu(
          h.type === "pointercancel"
            ? this.lastMoveEventInfo
            : Jc(p, this.transformPagePoint),
          this.history
        );
        this.startEvent && b && b(h, m), x && x(h, m);
      }),
      !Ph(t))
    )
      return;
    (this.dragSnapToOrigin = o),
      (this.handlers = n),
      (this.transformPagePoint = r),
      (this.distanceThreshold = i),
      (this.contextWindow = s || window);
    const a = Fi(t),
      l = Jc(a, this.transformPagePoint),
      { point: c } = l,
      { timestamp: d } = Oe;
    this.history = [{ ...c, timestamp: d }];
    const { onSessionStart: f } = n;
    f && f(t, eu(l, this.history)),
      (this.removeListeners = Li(
        Ko(this.contextWindow, "pointermove", this.handlePointerMove),
        Ko(this.contextWindow, "pointerup", this.handlePointerUp),
        Ko(this.contextWindow, "pointercancel", this.handlePointerUp)
      ));
  }
  updateHandlers(t) {
    this.handlers = t;
  }
  end() {
    this.removeListeners && this.removeListeners(), hr(this.updatePoint);
  }
}
function Jc(e, t) {
  return t ? { point: t(e.point) } : e;
}
function Mg(e, t) {
  return { x: e.x - t.x, y: e.y - t.y };
}
function eu({ point: e }, t) {
  return {
    point: e,
    delta: Mg(e, $w(t)),
    offset: Mg(e, _M(t)),
    velocity: FM(t, 0.1),
  };
}
function _M(e) {
  return e[0];
}
function $w(e) {
  return e[e.length - 1];
}
function FM(e, t) {
  if (e.length < 2) return { x: 0, y: 0 };
  let n = e.length - 1,
    r = null;
  const s = $w(e);
  for (; n >= 0 && ((r = e[n]), !(s.timestamp - r.timestamp > ln(t))); ) n--;
  if (!r) return { x: 0, y: 0 };
  const o = St(s.timestamp - r.timestamp);
  if (o === 0) return { x: 0, y: 0 };
  const i = { x: (s.x - r.x) / o, y: (s.y - r.y) / o };
  return i.x === 1 / 0 && (i.x = 0), i.y === 1 / 0 && (i.y = 0), i;
}
function VM(e, { min: t, max: n }, r) {
  return (
    t !== void 0 && e < t
      ? (e = r ? ve(t, e, r.min) : Math.max(e, t))
      : n !== void 0 && e > n && (e = r ? ve(n, e, r.max) : Math.min(e, n)),
    e
  );
}
function Dg(e, t, n) {
  return {
    min: t !== void 0 ? e.min + t : void 0,
    max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0,
  };
}
function zM(e, { top: t, left: n, bottom: r, right: s }) {
  return { x: Dg(e.x, n, s), y: Dg(e.y, t, r) };
}
function Ig(e, t) {
  let n = t.min - e.min,
    r = t.max - e.max;
  return t.max - t.min < e.max - e.min && ([n, r] = [r, n]), { min: n, max: r };
}
function BM(e, t) {
  return { x: Ig(e.x, t.x), y: Ig(e.y, t.y) };
}
function $M(e, t) {
  let n = 0.5;
  const r = Qe(e),
    s = Qe(t);
  return (
    s > r
      ? (n = yi(t.min, t.max - r, e.min))
      : r > s && (n = yi(e.min, e.max - s, t.min)),
    Nn(0, 1, n)
  );
}
function UM(e, t) {
  const n = {};
  return (
    t.min !== void 0 && (n.min = t.min - e.min),
    t.max !== void 0 && (n.max = t.max - e.min),
    n
  );
}
const _d = 0.35;
function WM(e = _d) {
  return (
    e === !1 ? (e = 0) : e === !0 && (e = _d),
    { x: Lg(e, "left", "right"), y: Lg(e, "top", "bottom") }
  );
}
function Lg(e, t, n) {
  return { min: Og(e, t), max: Og(e, n) };
}
function Og(e, t) {
  return typeof e == "number" ? e : e[t] || 0;
}
const HM = new WeakMap();
class KM {
  constructor(t) {
    (this.openDragLock = null),
      (this.isDragging = !1),
      (this.currentDirection = null),
      (this.originPoint = { x: 0, y: 0 }),
      (this.constraints = !1),
      (this.hasMutatedConstraints = !1),
      (this.elastic = je()),
      (this.latestPointerEvent = null),
      (this.latestPanInfo = null),
      (this.visualElement = t);
  }
  start(t, { snapToCursor: n = !1, distanceThreshold: r } = {}) {
    const { presenceContext: s } = this.visualElement;
    if (s && s.isPresent === !1) return;
    const o = (f) => {
        const { dragSnapToOrigin: h } = this.getProps();
        h ? this.pauseAnimation() : this.stopAnimation(),
          n && this.snapToCursor(Fi(f).point);
      },
      i = (f, h) => {
        const { drag: p, dragPropagation: b, onDragStart: x } = this.getProps();
        if (
          p &&
          !b &&
          (this.openDragLock && this.openDragLock(),
          (this.openDragLock = ZR(p)),
          !this.openDragLock)
        )
          return;
        (this.latestPointerEvent = f),
          (this.latestPanInfo = h),
          (this.isDragging = !0),
          (this.currentDirection = null),
          this.resolveConstraints(),
          this.visualElement.projection &&
            ((this.visualElement.projection.isAnimationBlocked = !0),
            (this.visualElement.projection.target = void 0)),
          yt((m) => {
            let g = this.getAxisMotionValue(m).get() || 0;
            if (cn.test(g)) {
              const { projection: v } = this.visualElement;
              if (v && v.layout) {
                const S = v.layout.layoutBox[m];
                S && (g = Qe(S) * (parseFloat(g) / 100));
              }
            }
            this.originPoint[m] = g;
          }),
          x && ge.postRender(() => x(f, h)),
          Ld(this.visualElement, "transform");
        const { animationState: w } = this.visualElement;
        w && w.setActive("whileDrag", !0);
      },
      a = (f, h) => {
        (this.latestPointerEvent = f), (this.latestPanInfo = h);
        const {
          dragPropagation: p,
          dragDirectionLock: b,
          onDirectionLock: x,
          onDrag: w,
        } = this.getProps();
        if (!p && !this.openDragLock) return;
        const { offset: m } = h;
        if (b && this.currentDirection === null) {
          (this.currentDirection = GM(m)),
            this.currentDirection !== null && x && x(this.currentDirection);
          return;
        }
        this.updateAxis("x", h.point, m),
          this.updateAxis("y", h.point, m),
          this.visualElement.render(),
          w && w(f, h);
      },
      l = (f, h) => {
        (this.latestPointerEvent = f),
          (this.latestPanInfo = h),
          this.stop(f, h),
          (this.latestPointerEvent = null),
          (this.latestPanInfo = null);
      },
      c = () =>
        yt((f) => {
          var h;
          return (
            this.getAnimationState(f) === "paused" &&
            ((h = this.getAxisMotionValue(f).animation) == null
              ? void 0
              : h.play())
          );
        }),
      { dragSnapToOrigin: d } = this.getProps();
    this.panSession = new Bw(
      t,
      {
        onSessionStart: o,
        onStart: i,
        onMove: a,
        onSessionEnd: l,
        resumeAnimation: c,
      },
      {
        transformPagePoint: this.visualElement.getTransformPagePoint(),
        dragSnapToOrigin: d,
        distanceThreshold: r,
        contextWindow: zw(this.visualElement),
      }
    );
  }
  stop(t, n) {
    const r = t || this.latestPointerEvent,
      s = n || this.latestPanInfo,
      o = this.isDragging;
    if ((this.cancel(), !o || !s || !r)) return;
    const { velocity: i } = s;
    this.startAnimation(i);
    const { onDragEnd: a } = this.getProps();
    a && ge.postRender(() => a(r, s));
  }
  cancel() {
    this.isDragging = !1;
    const { projection: t, animationState: n } = this.visualElement;
    t && (t.isAnimationBlocked = !1),
      this.panSession && this.panSession.end(),
      (this.panSession = void 0);
    const { dragPropagation: r } = this.getProps();
    !r &&
      this.openDragLock &&
      (this.openDragLock(), (this.openDragLock = null)),
      n && n.setActive("whileDrag", !1);
  }
  updateAxis(t, n, r) {
    const { drag: s } = this.getProps();
    if (!r || !ma(t, s, this.currentDirection)) return;
    const o = this.getAxisMotionValue(t);
    let i = this.originPoint[t] + r[t];
    this.constraints &&
      this.constraints[t] &&
      (i = VM(i, this.constraints[t], this.elastic[t])),
      o.set(i);
  }
  resolveConstraints() {
    var o;
    const { dragConstraints: t, dragElastic: n } = this.getProps(),
      r =
        this.visualElement.projection && !this.visualElement.projection.layout
          ? this.visualElement.projection.measure(!1)
          : (o = this.visualElement.projection) == null
          ? void 0
          : o.layout,
      s = this.constraints;
    t && ws(t)
      ? this.constraints || (this.constraints = this.resolveRefConstraints())
      : t && r
      ? (this.constraints = zM(r.layoutBox, t))
      : (this.constraints = !1),
      (this.elastic = WM(n)),
      s !== this.constraints &&
        r &&
        this.constraints &&
        !this.hasMutatedConstraints &&
        yt((i) => {
          this.constraints !== !1 &&
            this.getAxisMotionValue(i) &&
            (this.constraints[i] = UM(r.layoutBox[i], this.constraints[i]));
        });
  }
  resolveRefConstraints() {
    const { dragConstraints: t, onMeasureDragConstraints: n } = this.getProps();
    if (!t || !ws(t)) return !1;
    const r = t.current,
      { projection: s } = this.visualElement;
    if (!s || !s.layout) return !1;
    const o = YA(r, s.root, this.visualElement.getTransformPagePoint());
    let i = BM(s.layout.layoutBox, o);
    if (n) {
      const a = n(HA(i));
      (this.hasMutatedConstraints = !!a), a && (i = Tw(a));
    }
    return i;
  }
  startAnimation(t) {
    const {
        drag: n,
        dragMomentum: r,
        dragElastic: s,
        dragTransition: o,
        dragSnapToOrigin: i,
        onDragTransitionEnd: a,
      } = this.getProps(),
      l = this.constraints || {},
      c = yt((d) => {
        if (!ma(d, n, this.currentDirection)) return;
        let f = (l && l[d]) || {};
        i && (f = { min: 0, max: 0 });
        const h = s ? 200 : 1e6,
          p = s ? 40 : 1e7,
          b = {
            type: "inertia",
            velocity: r ? t[d] : 0,
            bounceStiffness: h,
            bounceDamping: p,
            timeConstant: 750,
            restDelta: 1,
            restSpeed: 10,
            ...o,
            ...f,
          };
        return this.startAxisValueAnimation(d, b);
      });
    return Promise.all(c).then(a);
  }
  startAxisValueAnimation(t, n) {
    const r = this.getAxisMotionValue(t);
    return (
      Ld(this.visualElement, t), r.start(_h(t, r, 0, n, this.visualElement, !1))
    );
  }
  stopAnimation() {
    yt((t) => this.getAxisMotionValue(t).stop());
  }
  pauseAnimation() {
    yt((t) => {
      var n;
      return (n = this.getAxisMotionValue(t).animation) == null
        ? void 0
        : n.pause();
    });
  }
  getAnimationState(t) {
    var n;
    return (n = this.getAxisMotionValue(t).animation) == null
      ? void 0
      : n.state;
  }
  getAxisMotionValue(t) {
    const n = `_drag${t.toUpperCase()}`,
      r = this.visualElement.getProps(),
      s = r[n];
    return (
      s ||
      this.visualElement.getValue(t, (r.initial ? r.initial[t] : void 0) || 0)
    );
  }
  snapToCursor(t) {
    yt((n) => {
      const { drag: r } = this.getProps();
      if (!ma(n, r, this.currentDirection)) return;
      const { projection: s } = this.visualElement,
        o = this.getAxisMotionValue(n);
      if (s && s.layout) {
        const { min: i, max: a } = s.layout.layoutBox[n];
        o.set(t[n] - ve(i, a, 0.5));
      }
    });
  }
  scalePositionWithinConstraints() {
    if (!this.visualElement.current) return;
    const { drag: t, dragConstraints: n } = this.getProps(),
      { projection: r } = this.visualElement;
    if (!ws(n) || !r || !this.constraints) return;
    this.stopAnimation();
    const s = { x: 0, y: 0 };
    yt((i) => {
      const a = this.getAxisMotionValue(i);
      if (a && this.constraints !== !1) {
        const l = a.get();
        s[i] = $M({ min: l, max: l }, this.constraints[i]);
      }
    });
    const { transformTemplate: o } = this.visualElement.getProps();
    (this.visualElement.current.style.transform = o ? o({}, "") : "none"),
      r.root && r.root.updateScroll(),
      r.updateLayout(),
      this.resolveConstraints(),
      yt((i) => {
        if (!ma(i, t, null)) return;
        const a = this.getAxisMotionValue(i),
          { min: l, max: c } = this.constraints[i];
        a.set(ve(l, c, s[i]));
      });
  }
  addListeners() {
    if (!this.visualElement.current) return;
    HM.set(this.visualElement, this);
    const t = this.visualElement.current,
      n = Ko(t, "pointerdown", (l) => {
        const { drag: c, dragListener: d = !0 } = this.getProps();
        c && d && this.start(l);
      }),
      r = () => {
        const { dragConstraints: l } = this.getProps();
        ws(l) && l.current && (this.constraints = this.resolveRefConstraints());
      },
      { projection: s } = this.visualElement,
      o = s.addEventListener("measure", r);
    s && !s.layout && (s.root && s.root.updateScroll(), s.updateLayout()),
      ge.read(r);
    const i = Si(window, "resize", () => this.scalePositionWithinConstraints()),
      a = s.addEventListener(
        "didUpdate",
        ({ delta: l, hasLayoutChanged: c }) => {
          this.isDragging &&
            c &&
            (yt((d) => {
              const f = this.getAxisMotionValue(d);
              f &&
                ((this.originPoint[d] += l[d].translate),
                f.set(f.get() + l[d].translate));
            }),
            this.visualElement.render());
        }
      );
    return () => {
      i(), n(), o(), a && a();
    };
  }
  getProps() {
    const t = this.visualElement.getProps(),
      {
        drag: n = !1,
        dragDirectionLock: r = !1,
        dragPropagation: s = !1,
        dragConstraints: o = !1,
        dragElastic: i = _d,
        dragMomentum: a = !0,
      } = t;
    return {
      ...t,
      drag: n,
      dragDirectionLock: r,
      dragPropagation: s,
      dragConstraints: o,
      dragElastic: i,
      dragMomentum: a,
    };
  }
}
function ma(e, t, n) {
  return (t === !0 || t === e) && (n === null || n === e);
}
function GM(e, t = 10) {
  let n = null;
  return Math.abs(e.y) > t ? (n = "y") : Math.abs(e.x) > t && (n = "x"), n;
}
class YM extends vr {
  constructor(t) {
    super(t),
      (this.removeGroupControls = Ct),
      (this.removeListeners = Ct),
      (this.controls = new KM(t));
  }
  mount() {
    const { dragControls: t } = this.node.getProps();
    t && (this.removeGroupControls = t.subscribe(this.controls)),
      (this.removeListeners = this.controls.addListeners() || Ct);
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners();
  }
}
const _g = (e) => (t, n) => {
  e && ge.postRender(() => e(t, n));
};
class QM extends vr {
  constructor() {
    super(...arguments), (this.removePointerDownListener = Ct);
  }
  onPointerDown(t) {
    this.session = new Bw(t, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: zw(this.node),
    });
  }
  createPanHandlers() {
    const {
      onPanSessionStart: t,
      onPanStart: n,
      onPan: r,
      onPanEnd: s,
    } = this.node.getProps();
    return {
      onSessionStart: _g(t),
      onStart: _g(n),
      onMove: r,
      onEnd: (o, i) => {
        delete this.session, s && ge.postRender(() => s(o, i));
      },
    };
  }
  mount() {
    this.removePointerDownListener = Ko(this.node.current, "pointerdown", (t) =>
      this.onPointerDown(t)
    );
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
const Ia = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 };
function Fg(e, t) {
  return t.max === t.min ? 0 : (e / (t.max - t.min)) * 100;
}
const So = {
    correct: (e, t) => {
      if (!t.target) return e;
      if (typeof e == "string")
        if (G.test(e)) e = parseFloat(e);
        else return e;
      const n = Fg(e, t.target.x),
        r = Fg(e, t.target.y);
      return `${n}% ${r}%`;
    },
  },
  XM = {
    correct: (e, { treeScale: t, projectionDelta: n }) => {
      const r = e,
        s = pr.parse(e);
      if (s.length > 5) return r;
      const o = pr.createTransformer(e),
        i = typeof s[0] != "number" ? 1 : 0,
        a = n.x.scale * t.x,
        l = n.y.scale * t.y;
      (s[0 + i] /= a), (s[1 + i] /= l);
      const c = ve(a, l, 0.5);
      return (
        typeof s[2 + i] == "number" && (s[2 + i] /= c),
        typeof s[3 + i] == "number" && (s[3 + i] /= c),
        o(s)
      );
    },
  };
let tu = !1;
class qM extends y.Component {
  componentDidMount() {
    const {
        visualElement: t,
        layoutGroup: n,
        switchLayoutGroup: r,
        layoutId: s,
      } = this.props,
      { projection: o } = t;
    xA(ZM),
      o &&
        (n.group && n.group.add(o),
        r && r.register && s && r.register(o),
        tu && o.root.didUpdate(),
        o.addEventListener("animationComplete", () => {
          this.safeToRemove();
        }),
        o.setOptions({
          ...o.options,
          onExitComplete: () => this.safeToRemove(),
        })),
      (Ia.hasEverUpdated = !0);
  }
  getSnapshotBeforeUpdate(t) {
    const {
        layoutDependency: n,
        visualElement: r,
        drag: s,
        isPresent: o,
      } = this.props,
      { projection: i } = r;
    return (
      i &&
        ((i.isPresent = o),
        (tu = !0),
        s || t.layoutDependency !== n || n === void 0 || t.isPresent !== o
          ? i.willUpdate()
          : this.safeToRemove(),
        t.isPresent !== o &&
          (o
            ? i.promote()
            : i.relegate() ||
              ge.postRender(() => {
                const a = i.getStack();
                (!a || !a.members.length) && this.safeToRemove();
              }))),
      null
    );
  }
  componentDidUpdate() {
    const { projection: t } = this.props.visualElement;
    t &&
      (t.root.didUpdate(),
      Eh.postRender(() => {
        !t.currentAnimation && t.isLead() && this.safeToRemove();
      }));
  }
  componentWillUnmount() {
    const {
        visualElement: t,
        layoutGroup: n,
        switchLayoutGroup: r,
      } = this.props,
      { projection: s } = t;
    (tu = !0),
      s &&
        (s.scheduleCheckAfterUnmount(),
        n && n.group && n.group.remove(s),
        r && r.deregister && r.deregister(s));
  }
  safeToRemove() {
    const { safeToRemove: t } = this.props;
    t && t();
  }
  render() {
    return null;
  }
}
function Uw(e) {
  const [t, n] = dw(),
    r = y.useContext(oh);
  return u.jsx(qM, {
    ...e,
    layoutGroup: r,
    switchLayoutGroup: y.useContext(kw),
    isPresent: t,
    safeToRemove: n,
  });
}
const ZM = {
  borderRadius: {
    ...So,
    applyTo: [
      "borderTopLeftRadius",
      "borderTopRightRadius",
      "borderBottomLeftRadius",
      "borderBottomRightRadius",
    ],
  },
  borderTopLeftRadius: So,
  borderTopRightRadius: So,
  borderBottomLeftRadius: So,
  borderBottomRightRadius: So,
  boxShadow: XM,
};
function JM(e, t, n) {
  const r = We(e) ? e : Xs(e);
  return r.start(_h("", r, t, n)), r.animation;
}
const e5 = (e, t) => e.depth - t.depth;
class t5 {
  constructor() {
    (this.children = []), (this.isDirty = !1);
  }
  add(t) {
    lh(this.children, t), (this.isDirty = !0);
  }
  remove(t) {
    ch(this.children, t), (this.isDirty = !0);
  }
  forEach(t) {
    this.isDirty && this.children.sort(e5),
      (this.isDirty = !1),
      this.children.forEach(t);
  }
}
function n5(e, t) {
  const n = rt.now(),
    r = ({ timestamp: s }) => {
      const o = s - n;
      o >= t && (hr(r), e(o - t));
    };
  return ge.setup(r, !0), () => hr(r);
}
const Ww = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
  r5 = Ww.length,
  Vg = (e) => (typeof e == "string" ? parseFloat(e) : e),
  zg = (e) => typeof e == "number" || G.test(e);
function s5(e, t, n, r, s, o) {
  s
    ? ((e.opacity = ve(0, n.opacity ?? 1, o5(r))),
      (e.opacityExit = ve(t.opacity ?? 1, 0, i5(r))))
    : o && (e.opacity = ve(t.opacity ?? 1, n.opacity ?? 1, r));
  for (let i = 0; i < r5; i++) {
    const a = `border${Ww[i]}Radius`;
    let l = Bg(t, a),
      c = Bg(n, a);
    if (l === void 0 && c === void 0) continue;
    l || (l = 0),
      c || (c = 0),
      l === 0 || c === 0 || zg(l) === zg(c)
        ? ((e[a] = Math.max(ve(Vg(l), Vg(c), r), 0)),
          (cn.test(c) || cn.test(l)) && (e[a] += "%"))
        : (e[a] = c);
  }
  (t.rotate || n.rotate) && (e.rotate = ve(t.rotate || 0, n.rotate || 0, r));
}
function Bg(e, t) {
  return e[t] !== void 0 ? e[t] : e.borderRadius;
}
const o5 = Hw(0, 0.5, A1),
  i5 = Hw(0.5, 0.95, Ct);
function Hw(e, t, n) {
  return (r) => (r < e ? 0 : r > t ? 1 : n(yi(e, t, r)));
}
function $g(e, t) {
  (e.min = t.min), (e.max = t.max);
}
function It(e, t) {
  $g(e.x, t.x), $g(e.y, t.y);
}
function Ug(e, t) {
  (e.translate = t.translate),
    (e.scale = t.scale),
    (e.originPoint = t.originPoint),
    (e.origin = t.origin);
}
function Wg(e, t, n, r, s) {
  return (
    (e -= t), (e = bl(e, 1 / n, r)), s !== void 0 && (e = bl(e, 1 / s, r)), e
  );
}
function a5(e, t = 0, n = 1, r = 0.5, s, o = e, i = e) {
  if (
    (cn.test(t) &&
      ((t = parseFloat(t)), (t = ve(i.min, i.max, t / 100) - i.min)),
    typeof t != "number")
  )
    return;
  let a = ve(o.min, o.max, r);
  e === o && (a -= t),
    (e.min = Wg(e.min, t, n, a, s)),
    (e.max = Wg(e.max, t, n, a, s));
}
function Hg(e, t, [n, r, s], o, i) {
  a5(e, t[n], t[r], t[s], t.scale, o, i);
}
const l5 = ["x", "scaleX", "originX"],
  c5 = ["y", "scaleY", "originY"];
function Kg(e, t, n, r) {
  Hg(e.x, t, l5, n ? n.x : void 0, r ? r.x : void 0),
    Hg(e.y, t, c5, n ? n.y : void 0, r ? r.y : void 0);
}
function Gg(e) {
  return e.translate === 0 && e.scale === 1;
}
function Kw(e) {
  return Gg(e.x) && Gg(e.y);
}
function Yg(e, t) {
  return e.min === t.min && e.max === t.max;
}
function u5(e, t) {
  return Yg(e.x, t.x) && Yg(e.y, t.y);
}
function Qg(e, t) {
  return (
    Math.round(e.min) === Math.round(t.min) &&
    Math.round(e.max) === Math.round(t.max)
  );
}
function Gw(e, t) {
  return Qg(e.x, t.x) && Qg(e.y, t.y);
}
function Xg(e) {
  return Qe(e.x) / Qe(e.y);
}
function qg(e, t) {
  return (
    e.translate === t.translate &&
    e.scale === t.scale &&
    e.originPoint === t.originPoint
  );
}
class d5 {
  constructor() {
    this.members = [];
  }
  add(t) {
    lh(this.members, t), t.scheduleRender();
  }
  remove(t) {
    if (
      (ch(this.members, t),
      t === this.prevLead && (this.prevLead = void 0),
      t === this.lead)
    ) {
      const n = this.members[this.members.length - 1];
      n && this.promote(n);
    }
  }
  relegate(t) {
    const n = this.members.findIndex((s) => t === s);
    if (n === 0) return !1;
    let r;
    for (let s = n; s >= 0; s--) {
      const o = this.members[s];
      if (o.isPresent !== !1) {
        r = o;
        break;
      }
    }
    return r ? (this.promote(r), !0) : !1;
  }
  promote(t, n) {
    const r = this.lead;
    if (t !== r && ((this.prevLead = r), (this.lead = t), t.show(), r)) {
      r.instance && r.scheduleRender(),
        t.scheduleRender(),
        (t.resumeFrom = r),
        n && (t.resumeFrom.preserveOpacity = !0),
        r.snapshot &&
          ((t.snapshot = r.snapshot),
          (t.snapshot.latestValues = r.animationValues || r.latestValues)),
        t.root && t.root.isUpdating && (t.isLayoutDirty = !0);
      const { crossfade: s } = t.options;
      s === !1 && r.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((t) => {
      const { options: n, resumingFrom: r } = t;
      n.onExitComplete && n.onExitComplete(),
        r && r.options.onExitComplete && r.options.onExitComplete();
    });
  }
  scheduleRender() {
    this.members.forEach((t) => {
      t.instance && t.scheduleRender(!1);
    });
  }
  removeLeadSnapshot() {
    this.lead && this.lead.snapshot && (this.lead.snapshot = void 0);
  }
}
function f5(e, t, n) {
  let r = "";
  const s = e.x.translate / t.x,
    o = e.y.translate / t.y,
    i = (n == null ? void 0 : n.z) || 0;
  if (
    ((s || o || i) && (r = `translate3d(${s}px, ${o}px, ${i}px) `),
    (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
    n)
  ) {
    const {
      transformPerspective: c,
      rotate: d,
      rotateX: f,
      rotateY: h,
      skewX: p,
      skewY: b,
    } = n;
    c && (r = `perspective(${c}px) ${r}`),
      d && (r += `rotate(${d}deg) `),
      f && (r += `rotateX(${f}deg) `),
      h && (r += `rotateY(${h}deg) `),
      p && (r += `skewX(${p}deg) `),
      b && (r += `skewY(${b}deg) `);
  }
  const a = e.x.scale * t.x,
    l = e.y.scale * t.y;
  return (a !== 1 || l !== 1) && (r += `scale(${a}, ${l})`), r || "none";
}
const nu = ["", "X", "Y", "Z"],
  h5 = 1e3;
let p5 = 0;
function ru(e, t, n, r) {
  const { latestValues: s } = t;
  s[e] && ((n[e] = s[e]), t.setStaticValue(e, 0), r && (r[e] = 0));
}
function Yw(e) {
  if (((e.hasCheckedOptimisedAppear = !0), e.root === e)) return;
  const { visualElement: t } = e.options;
  if (!t) return;
  const n = Dw(t);
  if (window.MotionHasOptimisedAnimation(n, "transform")) {
    const { layout: s, layoutId: o } = e.options;
    window.MotionCancelOptimisedAnimation(n, "transform", ge, !(s || o));
  }
  const { parent: r } = e;
  r && !r.hasCheckedOptimisedAppear && Yw(r);
}
function Qw({
  attachResizeListener: e,
  defaultParent: t,
  measureScroll: n,
  checkIsScrollRoot: r,
  resetTransform: s,
}) {
  return class {
    constructor(i = {}, a = t == null ? void 0 : t()) {
      (this.id = p5++),
        (this.animationId = 0),
        (this.animationCommitId = 0),
        (this.children = new Set()),
        (this.options = {}),
        (this.isTreeAnimating = !1),
        (this.isAnimationBlocked = !1),
        (this.isLayoutDirty = !1),
        (this.isProjectionDirty = !1),
        (this.isSharedProjectionDirty = !1),
        (this.isTransformDirty = !1),
        (this.updateManuallyBlocked = !1),
        (this.updateBlockedByResize = !1),
        (this.isUpdating = !1),
        (this.isSVG = !1),
        (this.needsReset = !1),
        (this.shouldResetTransform = !1),
        (this.hasCheckedOptimisedAppear = !1),
        (this.treeScale = { x: 1, y: 1 }),
        (this.eventHandlers = new Map()),
        (this.hasTreeAnimated = !1),
        (this.layoutVersion = 0),
        (this.updateScheduled = !1),
        (this.scheduleUpdate = () => this.update()),
        (this.projectionUpdateScheduled = !1),
        (this.checkUpdateFailed = () => {
          this.isUpdating && ((this.isUpdating = !1), this.clearAllSnapshots());
        }),
        (this.updateProjection = () => {
          (this.projectionUpdateScheduled = !1),
            this.nodes.forEach(y5),
            this.nodes.forEach(b5),
            this.nodes.forEach(S5),
            this.nodes.forEach(v5);
        }),
        (this.resolvedRelativeTargetAt = 0),
        (this.linkedParentVersion = 0),
        (this.hasProjected = !1),
        (this.isVisible = !0),
        (this.animationProgress = 0),
        (this.sharedNodes = new Map()),
        (this.latestValues = i),
        (this.root = a ? a.root || a : this),
        (this.path = a ? [...a.path, a] : []),
        (this.parent = a),
        (this.depth = a ? a.depth + 1 : 0);
      for (let l = 0; l < this.path.length; l++)
        this.path[l].shouldResetTransform = !0;
      this.root === this && (this.nodes = new t5());
    }
    addEventListener(i, a) {
      return (
        this.eventHandlers.has(i) || this.eventHandlers.set(i, new dh()),
        this.eventHandlers.get(i).add(a)
      );
    }
    notifyListeners(i, ...a) {
      const l = this.eventHandlers.get(i);
      l && l.notify(...a);
    }
    hasListeners(i) {
      return this.eventHandlers.has(i);
    }
    mount(i) {
      if (this.instance) return;
      (this.isSVG = uw(i) && !sA(i)), (this.instance = i);
      const { layoutId: a, layout: l, visualElement: c } = this.options;
      if (
        (c && !c.current && c.mount(i),
        this.root.nodes.add(this),
        this.parent && this.parent.children.add(this),
        this.root.hasTreeAnimated && (l || a) && (this.isLayoutDirty = !0),
        e)
      ) {
        let d,
          f = 0;
        const h = () => (this.root.updateBlockedByResize = !1);
        ge.read(() => {
          f = window.innerWidth;
        }),
          e(i, () => {
            const p = window.innerWidth;
            p !== f &&
              ((f = p),
              (this.root.updateBlockedByResize = !0),
              d && d(),
              (d = n5(h, 250)),
              Ia.hasAnimatedSinceResize &&
                ((Ia.hasAnimatedSinceResize = !1), this.nodes.forEach(ey)));
          });
      }
      a && this.root.registerSharedNode(a, this),
        this.options.animate !== !1 &&
          c &&
          (a || l) &&
          this.addEventListener(
            "didUpdate",
            ({
              delta: d,
              hasLayoutChanged: f,
              hasRelativeLayoutChanged: h,
              layout: p,
            }) => {
              if (this.isTreeAnimationBlocked()) {
                (this.target = void 0), (this.relativeTarget = void 0);
                return;
              }
              const b =
                  this.options.transition || c.getDefaultTransition() || P5,
                { onLayoutAnimationStart: x, onLayoutAnimationComplete: w } =
                  c.getProps(),
                m = !this.targetLayout || !Gw(this.targetLayout, p),
                g = !f && h;
              if (
                this.options.layoutRoot ||
                this.resumeFrom ||
                g ||
                (f && (m || !this.currentAnimation))
              ) {
                this.resumeFrom &&
                  ((this.resumingFrom = this.resumeFrom),
                  (this.resumingFrom.resumingFrom = void 0));
                const v = { ...Ch(b, "layout"), onPlay: x, onComplete: w };
                (c.shouldReduceMotion || this.options.layoutRoot) &&
                  ((v.delay = 0), (v.type = !1)),
                  this.startAnimation(v),
                  this.setAnimationOrigin(d, g);
              } else
                f || ey(this),
                  this.isLead() &&
                    this.options.onExitComplete &&
                    this.options.onExitComplete();
              this.targetLayout = p;
            }
          );
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const i = this.getStack();
      i && i.remove(this),
        this.parent && this.parent.children.delete(this),
        (this.instance = void 0),
        this.eventHandlers.clear(),
        hr(this.updateProjection);
    }
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return (
        this.isAnimationBlocked ||
        (this.parent && this.parent.isTreeAnimationBlocked()) ||
        !1
      );
    }
    startUpdate() {
      this.isUpdateBlocked() ||
        ((this.isUpdating = !0),
        this.nodes && this.nodes.forEach(k5),
        this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: i } = this.options;
      return i && i.getProps().transformTemplate;
    }
    willUpdate(i = !0) {
      if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (
        (window.MotionCancelOptimisedAnimation &&
          !this.hasCheckedOptimisedAppear &&
          Yw(this),
        !this.root.isUpdating && this.root.startUpdate(),
        this.isLayoutDirty)
      )
        return;
      this.isLayoutDirty = !0;
      for (let d = 0; d < this.path.length; d++) {
        const f = this.path[d];
        (f.shouldResetTransform = !0),
          f.updateScroll("snapshot"),
          f.options.layoutRoot && f.willUpdate(!1);
      }
      const { layoutId: a, layout: l } = this.options;
      if (a === void 0 && !l) return;
      const c = this.getTransformTemplate();
      (this.prevTransformTemplateValue = c ? c(this.latestValues, "") : void 0),
        this.updateSnapshot(),
        i && this.notifyListeners("willUpdate");
    }
    update() {
      if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
        this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(Zg);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(Jg);
        return;
      }
      (this.animationCommitId = this.animationId),
        this.isUpdating
          ? ((this.isUpdating = !1),
            this.nodes.forEach(w5),
            this.nodes.forEach(m5),
            this.nodes.forEach(g5))
          : this.nodes.forEach(Jg),
        this.clearAllSnapshots();
      const a = rt.now();
      (Oe.delta = Nn(0, 1e3 / 60, a - Oe.timestamp)),
        (Oe.timestamp = a),
        (Oe.isProcessing = !0),
        Hc.update.process(Oe),
        Hc.preRender.process(Oe),
        Hc.render.process(Oe),
        (Oe.isProcessing = !1);
    }
    didUpdate() {
      this.updateScheduled ||
        ((this.updateScheduled = !0), Eh.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(x5), this.sharedNodes.forEach(C5);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled ||
        ((this.projectionUpdateScheduled = !0),
        ge.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      ge.postRender(() => {
        this.isLayoutDirty
          ? this.root.didUpdate()
          : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      this.snapshot ||
        !this.instance ||
        ((this.snapshot = this.measure()),
        this.snapshot &&
          !Qe(this.snapshot.measuredBox.x) &&
          !Qe(this.snapshot.measuredBox.y) &&
          (this.snapshot = void 0));
    }
    updateLayout() {
      if (
        !this.instance ||
        (this.updateScroll(),
        !(this.options.alwaysMeasureLayout && this.isLead()) &&
          !this.isLayoutDirty)
      )
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let l = 0; l < this.path.length; l++) this.path[l].updateScroll();
      const i = this.layout;
      (this.layout = this.measure(!1)),
        this.layoutVersion++,
        (this.layoutCorrected = je()),
        (this.isLayoutDirty = !1),
        (this.projectionDelta = void 0),
        this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: a } = this.options;
      a &&
        a.notify(
          "LayoutMeasure",
          this.layout.layoutBox,
          i ? i.layoutBox : void 0
        );
    }
    updateScroll(i = "measure") {
      let a = !!(this.options.layoutScroll && this.instance);
      if (
        (this.scroll &&
          this.scroll.animationId === this.root.animationId &&
          this.scroll.phase === i &&
          (a = !1),
        a && this.instance)
      ) {
        const l = r(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: i,
          isRoot: l,
          offset: n(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : l,
        };
      }
    }
    resetTransform() {
      if (!s) return;
      const i =
          this.isLayoutDirty ||
          this.shouldResetTransform ||
          this.options.alwaysMeasureLayout,
        a = this.projectionDelta && !Kw(this.projectionDelta),
        l = this.getTransformTemplate(),
        c = l ? l(this.latestValues, "") : void 0,
        d = c !== this.prevTransformTemplateValue;
      i &&
        this.instance &&
        (a || Tr(this.latestValues) || d) &&
        (s(this.instance, c),
        (this.shouldResetTransform = !1),
        this.scheduleRender());
    }
    measure(i = !0) {
      const a = this.measurePageBox();
      let l = this.removeElementScroll(a);
      return (
        i && (l = this.removeTransform(l)),
        N5(l),
        {
          animationId: this.root.animationId,
          measuredBox: a,
          layoutBox: l,
          latestValues: {},
          source: this.id,
        }
      );
    }
    measurePageBox() {
      var c;
      const { visualElement: i } = this.options;
      if (!i) return je();
      const a = i.measureViewportBox();
      if (
        !(
          ((c = this.scroll) == null ? void 0 : c.wasRoot) || this.path.some(j5)
        )
      ) {
        const { scroll: d } = this.root;
        d && (bs(a.x, d.offset.x), bs(a.y, d.offset.y));
      }
      return a;
    }
    removeElementScroll(i) {
      var l;
      const a = je();
      if ((It(a, i), (l = this.scroll) != null && l.wasRoot)) return a;
      for (let c = 0; c < this.path.length; c++) {
        const d = this.path[c],
          { scroll: f, options: h } = d;
        d !== this.root &&
          f &&
          h.layoutScroll &&
          (f.wasRoot && It(a, i), bs(a.x, f.offset.x), bs(a.y, f.offset.y));
      }
      return a;
    }
    applyTransform(i, a = !1) {
      const l = je();
      It(l, i);
      for (let c = 0; c < this.path.length; c++) {
        const d = this.path[c];
        !a &&
          d.options.layoutScroll &&
          d.scroll &&
          d !== d.root &&
          Ss(l, { x: -d.scroll.offset.x, y: -d.scroll.offset.y }),
          Tr(d.latestValues) && Ss(l, d.latestValues);
      }
      return Tr(this.latestValues) && Ss(l, this.latestValues), l;
    }
    removeTransform(i) {
      const a = je();
      It(a, i);
      for (let l = 0; l < this.path.length; l++) {
        const c = this.path[l];
        if (!c.instance || !Tr(c.latestValues)) continue;
        Ad(c.latestValues) && c.updateSnapshot();
        const d = je(),
          f = c.measurePageBox();
        It(d, f),
          Kg(a, c.latestValues, c.snapshot ? c.snapshot.layoutBox : void 0, d);
      }
      return Tr(this.latestValues) && Kg(a, this.latestValues), a;
    }
    setTargetDelta(i) {
      (this.targetDelta = i),
        this.root.scheduleUpdateProjection(),
        (this.isProjectionDirty = !0);
    }
    setOptions(i) {
      this.options = {
        ...this.options,
        ...i,
        crossfade: i.crossfade !== void 0 ? i.crossfade : !0,
      };
    }
    clearMeasurements() {
      (this.scroll = void 0),
        (this.layout = void 0),
        (this.snapshot = void 0),
        (this.prevTransformTemplateValue = void 0),
        (this.targetDelta = void 0),
        (this.target = void 0),
        (this.isLayoutDirty = !1);
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent &&
        this.relativeParent.resolvedRelativeTargetAt !== Oe.timestamp &&
        this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(i = !1) {
      var p;
      const a = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = a.isProjectionDirty),
        this.isTransformDirty || (this.isTransformDirty = a.isTransformDirty),
        this.isSharedProjectionDirty ||
          (this.isSharedProjectionDirty = a.isSharedProjectionDirty);
      const l = !!this.resumingFrom || this !== a;
      if (
        !(
          i ||
          (l && this.isSharedProjectionDirty) ||
          this.isProjectionDirty ||
          ((p = this.parent) != null && p.isProjectionDirty) ||
          this.attemptToResolveRelativeTarget ||
          this.root.updateBlockedByResize
        )
      )
        return;
      const { layout: d, layoutId: f } = this.options;
      if (!this.layout || !(d || f)) return;
      this.resolvedRelativeTargetAt = Oe.timestamp;
      const h = this.getClosestProjectingParent();
      h &&
        this.linkedParentVersion !== h.layoutVersion &&
        !h.options.layoutRoot &&
        this.removeRelativeTarget(),
        !this.targetDelta &&
          !this.relativeTarget &&
          (h && h.layout
            ? this.createRelativeTarget(
                h,
                this.layout.layoutBox,
                h.layout.layoutBox
              )
            : this.removeRelativeTarget()),
        !(!this.relativeTarget && !this.targetDelta) &&
          (this.target ||
            ((this.target = je()), (this.targetWithTransforms = je())),
          this.relativeTarget &&
          this.relativeTargetOrigin &&
          this.relativeParent &&
          this.relativeParent.target
            ? (this.forceRelativeParentToResolveTarget(),
              LM(this.target, this.relativeTarget, this.relativeParent.target))
            : this.targetDelta
            ? (this.resumingFrom
                ? (this.target = this.applyTransform(this.layout.layoutBox))
                : It(this.target, this.layout.layoutBox),
              Pw(this.target, this.targetDelta))
            : It(this.target, this.layout.layoutBox),
          this.attemptToResolveRelativeTarget &&
            ((this.attemptToResolveRelativeTarget = !1),
            h &&
            !!h.resumingFrom == !!this.resumingFrom &&
            !h.options.layoutScroll &&
            h.target &&
            this.animationProgress !== 1
              ? this.createRelativeTarget(h, this.target, h.target)
              : (this.relativeParent = this.relativeTarget = void 0)));
    }
    getClosestProjectingParent() {
      if (
        !(
          !this.parent ||
          Ad(this.parent.latestValues) ||
          Ew(this.parent.latestValues)
        )
      )
        return this.parent.isProjecting()
          ? this.parent
          : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!(
        (this.relativeTarget || this.targetDelta || this.options.layoutRoot) &&
        this.layout
      );
    }
    createRelativeTarget(i, a, l) {
      (this.relativeParent = i),
        (this.linkedParentVersion = i.layoutVersion),
        this.forceRelativeParentToResolveTarget(),
        (this.relativeTarget = je()),
        (this.relativeTargetOrigin = je()),
        Sl(this.relativeTargetOrigin, a, l),
        It(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      var b;
      const i = this.getLead(),
        a = !!this.resumingFrom || this !== i;
      let l = !0;
      if (
        ((this.isProjectionDirty ||
          ((b = this.parent) != null && b.isProjectionDirty)) &&
          (l = !1),
        a &&
          (this.isSharedProjectionDirty || this.isTransformDirty) &&
          (l = !1),
        this.resolvedRelativeTargetAt === Oe.timestamp && (l = !1),
        l)
      )
        return;
      const { layout: c, layoutId: d } = this.options;
      if (
        ((this.isTreeAnimating = !!(
          (this.parent && this.parent.isTreeAnimating) ||
          this.currentAnimation ||
          this.pendingAnimation
        )),
        this.isTreeAnimating ||
          (this.targetDelta = this.relativeTarget = void 0),
        !this.layout || !(c || d))
      )
        return;
      It(this.layoutCorrected, this.layout.layoutBox);
      const f = this.treeScale.x,
        h = this.treeScale.y;
      GA(this.layoutCorrected, this.treeScale, this.path, a),
        i.layout &&
          !i.target &&
          (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
          ((i.target = i.layout.layoutBox), (i.targetWithTransforms = je()));
      const { target: p } = i;
      if (!p) {
        this.prevProjectionDelta &&
          (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta
        ? this.createProjectionDeltas()
        : (Ug(this.prevProjectionDelta.x, this.projectionDelta.x),
          Ug(this.prevProjectionDelta.y, this.projectionDelta.y)),
        Go(this.projectionDelta, this.layoutCorrected, p, this.latestValues),
        (this.treeScale.x !== f ||
          this.treeScale.y !== h ||
          !qg(this.projectionDelta.x, this.prevProjectionDelta.x) ||
          !qg(this.projectionDelta.y, this.prevProjectionDelta.y)) &&
          ((this.hasProjected = !0),
          this.scheduleRender(),
          this.notifyListeners("projectionUpdate", p));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(i = !0) {
      var a;
      if (((a = this.options.visualElement) == null || a.scheduleRender(), i)) {
        const l = this.getStack();
        l && l.scheduleRender();
      }
      this.resumingFrom &&
        !this.resumingFrom.instance &&
        (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      (this.prevProjectionDelta = ks()),
        (this.projectionDelta = ks()),
        (this.projectionDeltaWithTransform = ks());
    }
    setAnimationOrigin(i, a = !1) {
      const l = this.snapshot,
        c = l ? l.latestValues : {},
        d = { ...this.latestValues },
        f = ks();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) &&
        (this.relativeTarget = this.relativeTargetOrigin = void 0),
        (this.attemptToResolveRelativeTarget = !a);
      const h = je(),
        p = l ? l.source : void 0,
        b = this.layout ? this.layout.source : void 0,
        x = p !== b,
        w = this.getStack(),
        m = !w || w.members.length <= 1,
        g = !!(x && !m && this.options.crossfade === !0 && !this.path.some(E5));
      this.animationProgress = 0;
      let v;
      (this.mixTargetDelta = (S) => {
        const T = S / 1e3;
        ty(f.x, i.x, T),
          ty(f.y, i.y, T),
          this.setTargetDelta(f),
          this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.layout &&
            this.relativeParent &&
            this.relativeParent.layout &&
            (Sl(h, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
            T5(this.relativeTarget, this.relativeTargetOrigin, h, T),
            v && u5(this.relativeTarget, v) && (this.isProjectionDirty = !1),
            v || (v = je()),
            It(v, this.relativeTarget)),
          x &&
            ((this.animationValues = d), s5(d, c, this.latestValues, T, g, m)),
          this.root.scheduleUpdateProjection(),
          this.scheduleRender(),
          (this.animationProgress = T);
      }),
        this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(i) {
      var a, l, c;
      this.notifyListeners("animationStart"),
        (a = this.currentAnimation) == null || a.stop(),
        (c = (l = this.resumingFrom) == null ? void 0 : l.currentAnimation) ==
          null || c.stop(),
        this.pendingAnimation &&
          (hr(this.pendingAnimation), (this.pendingAnimation = void 0)),
        (this.pendingAnimation = ge.update(() => {
          (Ia.hasAnimatedSinceResize = !0),
            this.motionValue || (this.motionValue = Xs(0)),
            (this.currentAnimation = JM(this.motionValue, [0, 1e3], {
              ...i,
              velocity: 0,
              isSync: !0,
              onUpdate: (d) => {
                this.mixTargetDelta(d), i.onUpdate && i.onUpdate(d);
              },
              onStop: () => {},
              onComplete: () => {
                i.onComplete && i.onComplete(), this.completeAnimation();
              },
            })),
            this.resumingFrom &&
              (this.resumingFrom.currentAnimation = this.currentAnimation),
            (this.pendingAnimation = void 0);
        }));
    }
    completeAnimation() {
      this.resumingFrom &&
        ((this.resumingFrom.currentAnimation = void 0),
        (this.resumingFrom.preserveOpacity = void 0));
      const i = this.getStack();
      i && i.exitAnimationComplete(),
        (this.resumingFrom =
          this.currentAnimation =
          this.animationValues =
            void 0),
        this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation &&
        (this.mixTargetDelta && this.mixTargetDelta(h5),
        this.currentAnimation.stop()),
        this.completeAnimation();
    }
    applyTransformsToTarget() {
      const i = this.getLead();
      let {
        targetWithTransforms: a,
        target: l,
        layout: c,
        latestValues: d,
      } = i;
      if (!(!a || !l || !c)) {
        if (
          this !== i &&
          this.layout &&
          c &&
          Xw(this.options.animationType, this.layout.layoutBox, c.layoutBox)
        ) {
          l = this.target || je();
          const f = Qe(this.layout.layoutBox.x);
          (l.x.min = i.target.x.min), (l.x.max = l.x.min + f);
          const h = Qe(this.layout.layoutBox.y);
          (l.y.min = i.target.y.min), (l.y.max = l.y.min + h);
        }
        It(a, l),
          Ss(a, d),
          Go(this.projectionDeltaWithTransform, this.layoutCorrected, a, d);
      }
    }
    registerSharedNode(i, a) {
      this.sharedNodes.has(i) || this.sharedNodes.set(i, new d5()),
        this.sharedNodes.get(i).add(a);
      const c = a.options.initialPromotionConfig;
      a.promote({
        transition: c ? c.transition : void 0,
        preserveFollowOpacity:
          c && c.shouldPreserveFollowOpacity
            ? c.shouldPreserveFollowOpacity(a)
            : void 0,
      });
    }
    isLead() {
      const i = this.getStack();
      return i ? i.lead === this : !0;
    }
    getLead() {
      var a;
      const { layoutId: i } = this.options;
      return i
        ? ((a = this.getStack()) == null ? void 0 : a.lead) || this
        : this;
    }
    getPrevLead() {
      var a;
      const { layoutId: i } = this.options;
      return i ? ((a = this.getStack()) == null ? void 0 : a.prevLead) : void 0;
    }
    getStack() {
      const { layoutId: i } = this.options;
      if (i) return this.root.sharedNodes.get(i);
    }
    promote({ needsReset: i, transition: a, preserveFollowOpacity: l } = {}) {
      const c = this.getStack();
      c && c.promote(this, l),
        i && ((this.projectionDelta = void 0), (this.needsReset = !0)),
        a && this.setOptions({ transition: a });
    }
    relegate() {
      const i = this.getStack();
      return i ? i.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: i } = this.options;
      if (!i) return;
      let a = !1;
      const { latestValues: l } = i;
      if (
        ((l.z ||
          l.rotate ||
          l.rotateX ||
          l.rotateY ||
          l.rotateZ ||
          l.skewX ||
          l.skewY) &&
          (a = !0),
        !a)
      )
        return;
      const c = {};
      l.z && ru("z", i, c, this.animationValues);
      for (let d = 0; d < nu.length; d++)
        ru(`rotate${nu[d]}`, i, c, this.animationValues),
          ru(`skew${nu[d]}`, i, c, this.animationValues);
      i.render();
      for (const d in c)
        i.setStaticValue(d, c[d]),
          this.animationValues && (this.animationValues[d] = c[d]);
      i.scheduleRender();
    }
    applyProjectionStyles(i, a) {
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) {
        i.visibility = "hidden";
        return;
      }
      const l = this.getTransformTemplate();
      if (this.needsReset) {
        (this.needsReset = !1),
          (i.visibility = ""),
          (i.opacity = ""),
          (i.pointerEvents = Da(a == null ? void 0 : a.pointerEvents) || ""),
          (i.transform = l ? l(this.latestValues, "") : "none");
        return;
      }
      const c = this.getLead();
      if (!this.projectionDelta || !this.layout || !c.target) {
        this.options.layoutId &&
          ((i.opacity =
            this.latestValues.opacity !== void 0
              ? this.latestValues.opacity
              : 1),
          (i.pointerEvents = Da(a == null ? void 0 : a.pointerEvents) || "")),
          this.hasProjected &&
            !Tr(this.latestValues) &&
            ((i.transform = l ? l({}, "") : "none"), (this.hasProjected = !1));
        return;
      }
      i.visibility = "";
      const d = c.animationValues || c.latestValues;
      this.applyTransformsToTarget();
      let f = f5(this.projectionDeltaWithTransform, this.treeScale, d);
      l && (f = l(d, f)), (i.transform = f);
      const { x: h, y: p } = this.projectionDelta;
      (i.transformOrigin = `${h.origin * 100}% ${p.origin * 100}% 0`),
        c.animationValues
          ? (i.opacity =
              c === this
                ? d.opacity ?? this.latestValues.opacity ?? 1
                : this.preserveOpacity
                ? this.latestValues.opacity
                : d.opacityExit)
          : (i.opacity =
              c === this
                ? d.opacity !== void 0
                  ? d.opacity
                  : ""
                : d.opacityExit !== void 0
                ? d.opacityExit
                : 0);
      for (const b in bi) {
        if (d[b] === void 0) continue;
        const { correct: x, applyTo: w, isCSSVariable: m } = bi[b],
          g = f === "none" ? d[b] : x(d[b], c);
        if (w) {
          const v = w.length;
          for (let S = 0; S < v; S++) i[w[S]] = g;
        } else
          m ? (this.options.visualElement.renderState.vars[b] = g) : (i[b] = g);
      }
      this.options.layoutId &&
        (i.pointerEvents =
          c === this ? Da(a == null ? void 0 : a.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    resetTree() {
      this.root.nodes.forEach((i) => {
        var a;
        return (a = i.currentAnimation) == null ? void 0 : a.stop();
      }),
        this.root.nodes.forEach(Zg),
        this.root.sharedNodes.clear();
    }
  };
}
function m5(e) {
  e.updateLayout();
}
function g5(e) {
  var n;
  const t = ((n = e.resumeFrom) == null ? void 0 : n.snapshot) || e.snapshot;
  if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
    const { layoutBox: r, measuredBox: s } = e.layout,
      { animationType: o } = e.options,
      i = t.source !== e.layout.source;
    o === "size"
      ? yt((f) => {
          const h = i ? t.measuredBox[f] : t.layoutBox[f],
            p = Qe(h);
          (h.min = r[f].min), (h.max = h.min + p);
        })
      : Xw(o, t.layoutBox, r) &&
        yt((f) => {
          const h = i ? t.measuredBox[f] : t.layoutBox[f],
            p = Qe(r[f]);
          (h.max = h.min + p),
            e.relativeTarget &&
              !e.currentAnimation &&
              ((e.isProjectionDirty = !0),
              (e.relativeTarget[f].max = e.relativeTarget[f].min + p));
        });
    const a = ks();
    Go(a, r, t.layoutBox);
    const l = ks();
    i ? Go(l, e.applyTransform(s, !0), t.measuredBox) : Go(l, r, t.layoutBox);
    const c = !Kw(a);
    let d = !1;
    if (!e.resumeFrom) {
      const f = e.getClosestProjectingParent();
      if (f && !f.resumeFrom) {
        const { snapshot: h, layout: p } = f;
        if (h && p) {
          const b = je();
          Sl(b, t.layoutBox, h.layoutBox);
          const x = je();
          Sl(x, r, p.layoutBox),
            Gw(b, x) || (d = !0),
            f.options.layoutRoot &&
              ((e.relativeTarget = x),
              (e.relativeTargetOrigin = b),
              (e.relativeParent = f));
        }
      }
    }
    e.notifyListeners("didUpdate", {
      layout: r,
      snapshot: t,
      delta: l,
      layoutDelta: a,
      hasLayoutChanged: c,
      hasRelativeLayoutChanged: d,
    });
  } else if (e.isLead()) {
    const { onExitComplete: r } = e.options;
    r && r();
  }
  e.options.transition = void 0;
}
function y5(e) {
  e.parent &&
    (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
    e.isSharedProjectionDirty ||
      (e.isSharedProjectionDirty = !!(
        e.isProjectionDirty ||
        e.parent.isProjectionDirty ||
        e.parent.isSharedProjectionDirty
      )),
    e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty));
}
function v5(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function x5(e) {
  e.clearSnapshot();
}
function Zg(e) {
  e.clearMeasurements();
}
function Jg(e) {
  e.isLayoutDirty = !1;
}
function w5(e) {
  const { visualElement: t } = e.options;
  t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"),
    e.resetTransform();
}
function ey(e) {
  e.finishAnimation(),
    (e.targetDelta = e.relativeTarget = e.target = void 0),
    (e.isProjectionDirty = !0);
}
function b5(e) {
  e.resolveTargetDelta();
}
function S5(e) {
  e.calcProjection();
}
function k5(e) {
  e.resetSkewAndRotation();
}
function C5(e) {
  e.removeLeadSnapshot();
}
function ty(e, t, n) {
  (e.translate = ve(t.translate, 0, n)),
    (e.scale = ve(t.scale, 1, n)),
    (e.origin = t.origin),
    (e.originPoint = t.originPoint);
}
function ny(e, t, n, r) {
  (e.min = ve(t.min, n.min, r)), (e.max = ve(t.max, n.max, r));
}
function T5(e, t, n, r) {
  ny(e.x, t.x, n.x, r), ny(e.y, t.y, n.y, r);
}
function E5(e) {
  return e.animationValues && e.animationValues.opacityExit !== void 0;
}
const P5 = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
  ry = (e) =>
    typeof navigator < "u" &&
    navigator.userAgent &&
    navigator.userAgent.toLowerCase().includes(e),
  sy = ry("applewebkit/") && !ry("chrome/") ? Math.round : Ct;
function oy(e) {
  (e.min = sy(e.min)), (e.max = sy(e.max));
}
function N5(e) {
  oy(e.x), oy(e.y);
}
function Xw(e, t, n) {
  return (
    e === "position" || (e === "preserve-aspect" && !IM(Xg(t), Xg(n), 0.2))
  );
}
function j5(e) {
  var t;
  return e !== e.root && ((t = e.scroll) == null ? void 0 : t.wasRoot);
}
const R5 = Qw({
    attachResizeListener: (e, t) => Si(e, "resize", t),
    measureScroll: () => ({
      x: document.documentElement.scrollLeft || document.body.scrollLeft,
      y: document.documentElement.scrollTop || document.body.scrollTop,
    }),
    checkIsScrollRoot: () => !0,
  }),
  su = { current: void 0 },
  qw = Qw({
    measureScroll: (e) => ({ x: e.scrollLeft, y: e.scrollTop }),
    defaultParent: () => {
      if (!su.current) {
        const e = new R5({});
        e.mount(window), e.setOptions({ layoutScroll: !0 }), (su.current = e);
      }
      return su.current;
    },
    resetTransform: (e, t) => {
      e.style.transform = t !== void 0 ? t : "none";
    },
    checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed",
  }),
  A5 = {
    pan: { Feature: QM },
    drag: { Feature: YM, ProjectionNode: qw, MeasureLayout: Uw },
  };
function iy(e, t, n) {
  const { props: r } = e;
  e.animationState &&
    r.whileHover &&
    e.animationState.setActive("whileHover", n === "Start");
  const s = "onHover" + n,
    o = r[s];
  o && ge.postRender(() => o(t, Fi(t)));
}
class M5 extends vr {
  mount() {
    const { current: t } = this.node;
    t &&
      (this.unmount = JR(
        t,
        (n, r) => (iy(this.node, r, "Start"), (s) => iy(this.node, s, "End"))
      ));
  }
  unmount() {}
}
class D5 extends vr {
  constructor() {
    super(...arguments), (this.isActive = !1);
  }
  onFocus() {
    let t = !1;
    try {
      t = this.node.current.matches(":focus-visible");
    } catch {
      t = !0;
    }
    !t ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !0),
      (this.isActive = !0));
  }
  onBlur() {
    !this.isActive ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !1),
      (this.isActive = !1));
  }
  mount() {
    this.unmount = Li(
      Si(this.node.current, "focus", () => this.onFocus()),
      Si(this.node.current, "blur", () => this.onBlur())
    );
  }
  unmount() {}
}
function ay(e, t, n) {
  const { props: r } = e;
  if (e.current instanceof HTMLButtonElement && e.current.disabled) return;
  e.animationState &&
    r.whileTap &&
    e.animationState.setActive("whileTap", n === "Start");
  const s = "onTap" + (n === "End" ? "" : n),
    o = r[s];
  o && ge.postRender(() => o(t, Fi(t)));
}
class I5 extends vr {
  mount() {
    const { current: t } = this.node;
    t &&
      (this.unmount = rA(
        t,
        (n, r) => (
          ay(this.node, r, "Start"),
          (s, { success: o }) => ay(this.node, s, o ? "End" : "Cancel")
        ),
        { useGlobalTarget: this.node.props.globalTapTarget }
      ));
  }
  unmount() {}
}
const Fd = new WeakMap(),
  ou = new WeakMap(),
  L5 = (e) => {
    const t = Fd.get(e.target);
    t && t(e);
  },
  O5 = (e) => {
    e.forEach(L5);
  };
function _5({ root: e, ...t }) {
  const n = e || document;
  ou.has(n) || ou.set(n, {});
  const r = ou.get(n),
    s = JSON.stringify(t);
  return r[s] || (r[s] = new IntersectionObserver(O5, { root: e, ...t })), r[s];
}
function F5(e, t, n) {
  const r = _5(t);
  return (
    Fd.set(e, n),
    r.observe(e),
    () => {
      Fd.delete(e), r.unobserve(e);
    }
  );
}
const V5 = { some: 0, all: 1 };
class z5 extends vr {
  constructor() {
    super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1);
  }
  startObserver() {
    this.unmount();
    const { viewport: t = {} } = this.node.getProps(),
      { root: n, margin: r, amount: s = "some", once: o } = t,
      i = {
        root: n ? n.current : void 0,
        rootMargin: r,
        threshold: typeof s == "number" ? s : V5[s],
      },
      a = (l) => {
        const { isIntersecting: c } = l;
        if (
          this.isInView === c ||
          ((this.isInView = c), o && !c && this.hasEnteredView)
        )
          return;
        c && (this.hasEnteredView = !0),
          this.node.animationState &&
            this.node.animationState.setActive("whileInView", c);
        const { onViewportEnter: d, onViewportLeave: f } = this.node.getProps(),
          h = c ? d : f;
        h && h(l);
      };
    return F5(this.node.current, i, a);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u") return;
    const { props: t, prevProps: n } = this.node;
    ["amount", "margin", "root"].some(B5(t, n)) && this.startObserver();
  }
  unmount() {}
}
function B5({ viewport: e = {} }, { viewport: t = {} } = {}) {
  return (n) => e[n] !== t[n];
}
const $5 = {
    inView: { Feature: z5 },
    tap: { Feature: I5 },
    focus: { Feature: D5 },
    hover: { Feature: M5 },
  },
  U5 = { layout: { ProjectionNode: qw, MeasureLayout: Uw } },
  W5 = { ...NM, ...$5, ...A5, ...U5 },
  J = WA(W5, rM),
  le = "/assets/ww2-helmet-CB8GuZJM.png",
  H5 = "0xComingSoon",
  Fh = () => {
    const [e, t] = y.useState(!1),
      n = () => {
        navigator.clipboard.writeText(H5),
          zl({
            title: "CA Copied!",
            description: "Contract address copied to clipboard",
          });
      },
      r = (s) => {
        const o = document.getElementById(s);
        o == null || o.scrollIntoView({ behavior: "smooth" }), t(!1);
      };
    return u.jsxs("nav", {
      className:
        "fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b-2 border-primary/20 shadow-war",
      children: [
        u.jsx("div", {
          className:
            "h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent",
        }),
        u.jsxs("div", {
          className: "container mx-auto px-4",
          children: [
            u.jsxs("div", {
              className: "flex items-center justify-between h-16",
              children: [
                u.jsxs("div", {
                  className: "flex items-center gap-3",
                  children: [
                    u.jsx("img", {
                      src: le,
                      alt: "WW2 Helmet",
                      className: "w-8 h-8 opacity-80",
                    }),
                    u.jsx("div", {
                      className:
                        "font-stencil text-2xl text-primary tracking-wider animate-text-glow",
                      children: "$KILROY",
                    }),
                  ],
                }),
                u.jsxs("div", {
                  className: "hidden md:flex items-center gap-8",
                  children: [
                    u.jsx("button", {
                      onClick: () => r("lore"),
                      className:
                        "font-stencil text-sm text-foreground/80 hover:text-primary transition-all duration-300 tracking-wider hover:tracking-widest",
                      children: "LORE",
                    }),
                    u.jsxs("button", {
                      onClick: n,
                      className:
                        "flex items-center gap-2 font-stencil text-sm text-foreground/80 hover:text-primary transition-all duration-300 tracking-wider",
                      children: [u.jsx(il, { size: 14 }), "CA"],
                    }),
                    u.jsx("a", {
                      href: "https://x.com/kilroy_onsolana?s=21",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className:
                        "font-stencil text-sm text-foreground/80 hover:text-primary transition-all duration-300 tracking-wider",
                      children: "COMMUNITY",
                    }),
                    u.jsx(Mo, {
                      to: "/pfp-generator",
                      className:
                        "font-stencil text-sm text-foreground/80 hover:text-primary transition-all duration-300 tracking-wider",
                      children: "PFP GENERATOR",
                    }),
                    u.jsxs("a", {
                      href: "https://dexscreener.com/ethereum/0xComingSoon",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className:
                        "military-button text-xs flex items-center gap-2 py-2 px-4",
                      children: [u.jsx(sd, { size: 12 }), "DEXSCREENER"],
                    }),
                  ],
                }),
                u.jsx("button", {
                  className:
                    "md:hidden text-foreground p-2 hover:bg-primary/10 rounded transition-colors",
                  onClick: () => t(!e),
                  children: e
                    ? u.jsx(fx, { size: 24 })
                    : u.jsx(DC, { size: 24 }),
                }),
              ],
            }),
            e &&
              u.jsx("div", {
                className:
                  "md:hidden py-6 border-t border-primary/20 animate-fade-in bg-card/50 backdrop-blur-sm",
                children: u.jsxs("div", {
                  className: "flex flex-col gap-4",
                  children: [
                    u.jsxs("button", {
                      onClick: () => r("lore"),
                      className:
                        "font-stencil text-foreground/80 hover:text-primary transition-colors text-left tracking-wider flex items-center gap-3",
                      children: [
                        u.jsx(nn, { size: 16, className: "text-primary/50" }),
                        "LORE",
                      ],
                    }),
                    u.jsxs("button", {
                      onClick: () => {
                        n(), t(!1);
                      },
                      className:
                        "flex items-center gap-3 font-stencil text-foreground/80 hover:text-primary transition-colors tracking-wider",
                      children: [
                        u.jsx(il, { size: 16, className: "text-primary/50" }),
                        "CA",
                      ],
                    }),
                    u.jsxs("a", {
                      href: "https://x.com/kilroy_onsolana?s=21",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className:
                        "font-stencil text-foreground/80 hover:text-primary transition-colors tracking-wider flex items-center gap-3",
                      children: [
                        u.jsx(nn, { size: 16, className: "text-primary/50" }),
                        "COMMUNITY",
                      ],
                    }),
                    u.jsxs(Mo, {
                      to: "/pfp-generator",
                      onClick: () => t(!1),
                      className:
                        "font-stencil text-foreground/80 hover:text-primary transition-colors text-left tracking-wider flex items-center gap-3",
                      children: [
                        u.jsx(nn, { size: 16, className: "text-primary/50" }),
                        "PFP GENERATOR",
                      ],
                    }),
                    u.jsxs("a", {
                      href: "https://dexscreener.com/ethereum/0xComingSoon",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className:
                        "military-button text-sm flex items-center gap-2 w-fit mt-2",
                      children: [u.jsx(sd, { size: 14 }), "DEXSCREENER"],
                    }),
                  ],
                }),
              }),
          ],
        }),
      ],
    });
  },
  K5 = "/assets/hero-new-bg-ocpojetk.png",
  ly = "0xComingSoon",
  G5 = () => {
    const e = () => {
      navigator.clipboard.writeText(ly),
        zl({
          title: "CA Copied!",
          description: "Contract address copied to clipboard",
        });
    };
    return u.jsxs("section", {
      className:
        "relative min-h-screen flex items-center justify-center overflow-hidden vintage-vignette",
      children: [
        u.jsx("div", {
          className: "absolute inset-0 bg-cover bg-center bg-no-repeat",
          style: { backgroundImage: `url(${K5})` },
          children: u.jsx("div", {
            className: "absolute inset-0 bg-background/70",
          }),
        }),
        u.jsx("div", {
          className: "absolute inset-0 paper-texture opacity-20",
        }),
        u.jsx("div", {
          className: "absolute inset-0 noise-overlay opacity-15",
        }),
        u.jsx("div", {
          className:
            "absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50",
        }),
        u.jsx("div", {
          className:
            "absolute top-20 left-8 opacity-20 animate-float-slow hidden md:block",
          children: u.jsx("img", { src: le, alt: "", className: "w-16 h-16" }),
        }),
        u.jsx("div", {
          className:
            "absolute top-32 right-12 opacity-15 animate-float-slow hidden md:block",
          style: { animationDelay: "2s" },
          children: u.jsx("img", {
            src: le,
            alt: "",
            className: "w-12 h-12 -scale-x-100",
          }),
        }),
        u.jsx("div", {
          className:
            "absolute bottom-32 left-16 opacity-10 animate-float-slow hidden lg:block",
          style: { animationDelay: "4s" },
          children: u.jsx(nn, { className: "w-20 h-20 text-primary" }),
        }),
        u.jsx("div", {
          className:
            "absolute bottom-40 right-20 opacity-15 animate-float-slow hidden lg:block",
          style: { animationDelay: "3s" },
          children: u.jsx(_C, { className: "w-16 h-16 text-khaki" }),
        }),
        u.jsx("div", {
          className: "absolute top-1/4 left-1/4 opacity-10 hidden md:block",
          children: u.jsx(hm, {
            className: "w-8 h-8 text-primary animate-pulse-glow",
          }),
        }),
        u.jsx("div", {
          className: "absolute bottom-1/3 right-1/4 opacity-10 hidden md:block",
          children: u.jsx(hm, {
            className: "w-6 h-6 text-khaki animate-pulse-glow",
            style: { animationDelay: "1s" },
          }),
        }),
        u.jsxs("div", {
          className:
            "relative z-10 container mx-auto px-4 text-center py-16 md:py-20",
          children: [
            u.jsxs("div", {
              className:
                "flex items-center justify-center gap-2 md:gap-4 mb-6 md:mb-8",
              children: [
                u.jsx("div", {
                  className:
                    "h-px w-8 md:w-32 bg-gradient-to-r from-transparent to-primary/50",
                }),
                u.jsx("img", {
                  src: le,
                  alt: "WW2 Helmet",
                  className:
                    "w-6 h-6 md:w-10 md:h-10 opacity-70 animate-pulse-glow",
                }),
                u.jsx("span", {
                  className:
                    "font-stencil text-[10px] md:text-sm text-khaki tracking-[0.2em] md:tracking-[0.3em] uppercase",
                  children: "Solana Blockchain",
                }),
                u.jsx("img", {
                  src: le,
                  alt: "WW2 Helmet",
                  className:
                    "w-6 h-6 md:w-10 md:h-10 opacity-70 -scale-x-100 animate-pulse-glow",
                }),
                u.jsx("div", {
                  className:
                    "h-px w-8 md:w-32 bg-gradient-to-l from-transparent to-primary/50",
                }),
              ],
            }),
            u.jsxs("div", {
              className: "relative mb-4 md:mb-6",
              children: [
                u.jsx("h1", {
                  className:
                    "font-stencil text-5xl sm:text-7xl md:text-9xl lg:text-[12rem] text-primary text-shadow-war tracking-wider animate-text-glow",
                  children: "$KILROY",
                }),
                u.jsx("div", {
                  className: "absolute inset-0 blur-3xl bg-primary/20 -z-10",
                }),
              ],
            }),
            u.jsxs("div", {
              className:
                "flex items-center justify-center gap-2 md:gap-4 mb-8 md:mb-10",
              children: [
                u.jsx("div", {
                  className: "hidden md:block text-2xl text-khaki/50",
                  children: "★",
                }),
                u.jsx("p", {
                  className:
                    "font-stencil text-lg sm:text-2xl md:text-4xl text-khaki tracking-[0.1em] md:tracking-[0.2em] drop-shadow-lg animate-flicker",
                  children: '"KILROY WAS HERE"',
                }),
                u.jsx("div", {
                  className: "hidden md:block text-2xl text-khaki/50",
                  children: "★",
                }),
              ],
            }),
            u.jsx("div", {
              className:
                "war-card max-w-2xl mx-auto p-4 md:p-6 mb-10 md:mb-14 rounded-sm war-stamp",
              children: u.jsx("p", {
                className:
                  "font-typewriter text-sm md:text-lg lg:text-xl text-foreground/90 drop-shadow-md leading-relaxed",
                children:
                  "The legendary WW2 graffiti that became a global symbol of American presence. Now immortalized on the Ethereum blockchain.",
              }),
            }),
            u.jsxs("div", {
              className: "relative",
              children: [
                u.jsx("div", {
                  className:
                    "absolute -inset-4 bg-primary/5 blur-2xl rounded-full",
                }),
                u.jsxs("div", {
                  className:
                    "aged-paper p-4 md:p-8 lg:p-10 max-w-2xl mx-auto rounded-sm shadow-war relative",
                  children: [
                    u.jsx("div", {
                      className:
                        "hidden md:block absolute top-2 left-2 w-6 h-6 border-l-2 border-t-2 border-sepia/40",
                    }),
                    u.jsx("div", {
                      className:
                        "hidden md:block absolute top-2 right-2 w-6 h-6 border-r-2 border-t-2 border-sepia/40",
                    }),
                    u.jsx("div", {
                      className:
                        "hidden md:block absolute bottom-2 left-2 w-6 h-6 border-l-2 border-b-2 border-sepia/40",
                    }),
                    u.jsx("div", {
                      className:
                        "hidden md:block absolute bottom-2 right-2 w-6 h-6 border-r-2 border-b-2 border-sepia/40",
                    }),
                    u.jsxs("div", {
                      className:
                        "flex items-center justify-center gap-2 mb-3 md:mb-4",
                      children: [
                        u.jsx(nn, {
                          className: "w-4 h-4 md:w-5 md:h-5 text-sepia",
                        }),
                        u.jsx("p", {
                          className:
                            "font-stencil text-sm md:text-lg text-sepia tracking-[0.1em] md:tracking-[0.2em]",
                          children: "CONTRACT ADDRESS",
                        }),
                        u.jsx(nn, {
                          className: "w-4 h-4 md:w-5 md:h-5 text-sepia",
                        }),
                      ],
                    }),
                    u.jsxs("div", {
                      className:
                        "flex flex-col md:flex-row items-center justify-center gap-3 md:gap-4",
                      children: [
                        u.jsx("code", {
                          className:
                            "font-typewriter text-[10px] sm:text-xs md:text-base text-sepia break-all bg-background/30 px-3 py-2 md:px-4 md:py-3 rounded border border-sepia/20 max-w-full overflow-x-auto",
                          children: ly,
                        }),
                        u.jsxs("button", {
                          onClick: e,
                          className:
                            "military-button text-sm md:text-base flex items-center gap-2 md:gap-3 animate-glow-pulse whitespace-nowrap",
                          children: [
                            u.jsx(il, {
                              size: 16,
                              className: "md:w-[18px] md:h-[18px]",
                            }),
                            "COPY CA",
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            u.jsxs("div", {
              className:
                "mt-10 md:mt-16 flex items-center justify-center gap-4 md:gap-6",
              children: [
                u.jsx("div", {
                  className:
                    "h-px w-12 md:w-20 bg-gradient-to-r from-transparent to-khaki/30",
                }),
                u.jsx("span", {
                  className:
                    "text-khaki/40 font-stencil tracking-[0.3em] md:tracking-[0.5em] text-xs",
                  children: "★ ★ ★",
                }),
                u.jsx("div", {
                  className:
                    "h-px w-12 md:w-20 bg-gradient-to-l from-transparent to-khaki/30",
                }),
              ],
            }),
          ],
        }),
      ],
    });
  },
  Y5 = "/assets/kilroy-icon-qFUawG0x.jpeg",
  Q5 = [
    {
      title: "Know Your Meme",
      url: "https://knowyourmeme.com/memes/kilroy-was-here",
      icon: la,
      type: "article",
    },
    {
      title: "YouTube - Kilroy History",
      url: "https://www.youtube.com/watch?v=4ckNUojebGc",
      icon: gm,
      type: "video",
      videoId: "4ckNUojebGc",
    },
    {
      title: "Reddit - Gaming",
      url: "https://www.reddit.com/r/gaming/comments/grcgu4/hi_kilroy/",
      icon: Vc,
      type: "article",
    },
    {
      title: "YouTube - Documentary",
      url: "https://www.youtube.com/watch?v=LuJqr1_NP-U",
      icon: gm,
      type: "video",
      videoId: "LuJqr1_NP-U",
    },
    {
      title: "Kilroy Sightings",
      url: "http://www.kilroywashere.org/001-Pages/01-0KilroySightings-2.html",
      icon: Vc,
      type: "article",
    },
    {
      title: "Patriot Ledger - Quincy",
      url: "https://www.patriotledger.com/story/news/2021/10/05/kilroy-square-quincy-ma-fore-river-shipyard-world-war-ii/5907417001/",
      icon: la,
      type: "article",
    },
    {
      title: "Wikipedia - 1947 Film",
      url: "https://en.wikipedia.org/wiki/Kilroy_Was_Here_%281947_film%29",
      icon: la,
      type: "article",
    },
    {
      title: "Reddit - WW2 Memorial",
      url: "https://www.reddit.com/r/IRLEasterEggs/comments/87gjo4/killroy_engraving_hidden_on_the_ww2_memorial/",
      icon: Vc,
      type: "article",
    },
    {
      title: "Amazon - The Book",
      url: "https://www.amazon.com/Kilroy-Was-Here-American-Humor/dp/0786885742",
      icon: la,
      type: "article",
    },
  ],
  X5 = () =>
    u.jsxs("section", {
      id: "lore",
      className:
        "py-12 md:py-24 bg-gradient-war relative vintage-vignette overflow-hidden",
      children: [
        u.jsx("div", {
          className: "absolute inset-0 paper-texture opacity-20",
        }),
        u.jsx("div", {
          className: "absolute inset-0 noise-overlay opacity-10",
        }),
        u.jsx("div", {
          className:
            "absolute top-20 right-10 opacity-10 animate-float-slow hidden md:block",
          children: u.jsx("img", { src: le, alt: "", className: "w-24 h-24" }),
        }),
        u.jsx("div", {
          className:
            "absolute bottom-40 left-10 opacity-10 animate-float-slow hidden md:block",
          style: { animationDelay: "3s" },
          children: u.jsx("img", {
            src: le,
            alt: "",
            className: "w-20 h-20 -scale-x-100",
          }),
        }),
        u.jsx("div", { className: "absolute inset-0 battle-scars" }),
        u.jsxs("div", {
          className: "container mx-auto px-4 relative z-10",
          children: [
            u.jsxs("div", {
              className: "text-center mb-10 md:mb-16",
              children: [
                u.jsxs("div", {
                  className:
                    "flex items-center justify-center gap-2 md:gap-4 mb-4 md:mb-6",
                  children: [
                    u.jsx("div", {
                      className:
                        "h-px w-8 md:w-24 bg-gradient-to-r from-transparent to-primary/50",
                    }),
                    u.jsx("img", {
                      src: le,
                      alt: "WW2 Helmet",
                      className:
                        "w-8 h-8 md:w-14 md:h-14 opacity-80 animate-pulse-glow",
                    }),
                    u.jsx("h2", {
                      className:
                        "font-stencil text-3xl md:text-5xl lg:text-6xl text-primary text-shadow-war tracking-wider",
                      children: "THE LEGEND",
                    }),
                    u.jsx("img", {
                      src: le,
                      alt: "WW2 Helmet",
                      className:
                        "w-8 h-8 md:w-14 md:h-14 opacity-80 -scale-x-100 animate-pulse-glow",
                    }),
                    u.jsx("div", {
                      className:
                        "h-px w-8 md:w-24 bg-gradient-to-l from-transparent to-primary/50",
                    }),
                  ],
                }),
                u.jsxs("div", {
                  className: "flex items-center justify-center gap-2 md:gap-4",
                  children: [
                    u.jsx(al, {
                      className: "w-4 h-4 md:w-5 md:h-5 text-khaki/50",
                    }),
                    u.jsx("div", {
                      className:
                        "w-20 md:w-32 h-1 bg-gradient-to-r from-transparent via-primary to-transparent",
                    }),
                    u.jsx(al, {
                      className: "w-4 h-4 md:w-5 md:h-5 text-khaki/50",
                    }),
                  ],
                }),
              ],
            }),
            u.jsxs("div", {
              className:
                "grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto mb-12 md:mb-20",
              children: [
                u.jsx("div", {
                  className: "md:col-span-2 animate-fade-in",
                  children: u.jsxs("div", {
                    className:
                      "war-card p-5 md:p-8 lg:p-10 rounded-sm h-full war-stamp",
                    children: [
                      u.jsx("div", {
                        className:
                          "hidden md:block absolute top-3 left-3 w-8 h-8 border-l-2 border-t-2 border-primary/30",
                      }),
                      u.jsx("div", {
                        className:
                          "hidden md:block absolute top-3 right-3 w-8 h-8 border-r-2 border-t-2 border-primary/30",
                      }),
                      u.jsx("div", {
                        className:
                          "hidden md:block absolute bottom-3 left-3 w-8 h-8 border-l-2 border-b-2 border-primary/30",
                      }),
                      u.jsx("div", {
                        className:
                          "hidden md:block absolute bottom-3 right-3 w-8 h-8 border-r-2 border-b-2 border-primary/30",
                      }),
                      u.jsxs("div", {
                        className:
                          "flex items-center gap-2 md:gap-3 mb-4 md:mb-6",
                        children: [
                          u.jsx(OC, {
                            className: "w-5 h-5 md:w-6 md:h-6 text-primary",
                          }),
                          u.jsx("h3", {
                            className:
                              "font-stencil text-base md:text-xl text-primary tracking-wider",
                            children: "HISTORICAL BRIEFING",
                          }),
                        ],
                      }),
                      u.jsx("p", {
                        className:
                          "font-typewriter text-sm md:text-base lg:text-lg leading-relaxed text-foreground/90 mb-4 md:mb-6",
                        children:
                          '"Kilroy was here" was a popular World War II graffiti meme, consisting of the phrase and a doodle of a bald man with a big nose peeking over a wall. It was spread by American servicemen to mark their presence in various locations around the world, from the front lines to the home front.',
                      }),
                      u.jsx("p", {
                        className:
                          "font-typewriter text-sm md:text-base lg:text-lg leading-relaxed text-foreground/90",
                        children:
                          "The message symbolized a sense of pride and was adopted globally, sometimes even to the confusion of the enemy. Legend has it that Hitler himself believed Kilroy was an American spy.",
                      }),
                      u.jsxs("div", {
                        className:
                          "mt-6 md:mt-8 flex items-center gap-2 md:gap-4",
                        children: [
                          u.jsx("div", {
                            className:
                              "h-px flex-1 bg-gradient-to-r from-transparent to-primary/30",
                          }),
                          u.jsx("span", {
                            className: "text-primary/50 text-xs md:text-sm",
                            children: "★ ★ ★",
                          }),
                          u.jsx("div", {
                            className:
                              "h-px flex-1 bg-gradient-to-l from-transparent to-primary/30",
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
                u.jsxs("div", {
                  className: "flex flex-col gap-4 md:gap-6 animate-fade-in",
                  style: { animationDelay: "0.3s" },
                  children: [
                    u.jsx("div", {
                      className:
                        "war-card p-4 md:p-6 rounded-sm flex items-center justify-center",
                      children: u.jsx("img", {
                        src: Y5,
                        alt: "Kilroy Was Here Logo",
                        className: "w-28 md:w-36 lg:w-44 animate-peek",
                      }),
                    }),
                    u.jsxs("a", {
                      href: "https://x.com/kilroy_onsolana?s=21",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: `war-card p-4 md:p-5 rounded-sm flex items-center gap-3 md:gap-4 
                       hover:scale-105 transition-all duration-300 group hover:shadow-fire`,
                      children: [
                        u.jsx("div", {
                          className:
                            "w-10 h-10 md:w-14 md:h-14 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/30 transition-colors",
                          children: u.jsx("svg", {
                            className: "w-5 h-5 md:w-7 md:h-7 text-primary",
                            viewBox: "0 0 24 24",
                            fill: "currentColor",
                            children: u.jsx("path", {
                              d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
                            }),
                          }),
                        }),
                        u.jsxs("div", {
                          className: "flex-1 min-w-0",
                          children: [
                            u.jsx("h4", {
                              className:
                                "font-stencil text-sm md:text-lg text-primary tracking-wider",
                              children: "COMMUNITY",
                            }),
                            u.jsx("p", {
                              className:
                                "font-typewriter text-[10px] md:text-xs text-foreground/60",
                              children: "Join the Battalion",
                            }),
                          ],
                        }),
                        u.jsx(nn, {
                          className:
                            "w-4 h-4 md:w-5 md:h-5 text-primary/30 flex-shrink-0",
                        }),
                      ],
                    }),
                    u.jsxs("a", {
                      href: "https://dexscreener.com/ethereum/0xComingSoon",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: `war-card p-4 md:p-5 rounded-sm flex items-center gap-3 md:gap-4 
                       hover:scale-105 transition-all duration-300 group hover:shadow-fire`,
                      children: [
                        u.jsx("div", {
                          className:
                            "w-10 h-10 md:w-14 md:h-14 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/30 transition-colors",
                          children: u.jsxs("svg", {
                            className: "w-5 h-5 md:w-7 md:h-7 text-primary",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            children: [
                              u.jsx("path", {
                                d: "M3 3v18h18",
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                              }),
                              u.jsx("path", {
                                d: "M18 9l-5 5-4-4-3 3",
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                              }),
                            ],
                          }),
                        }),
                        u.jsxs("div", {
                          className: "flex-1 min-w-0",
                          children: [
                            u.jsx("h4", {
                              className:
                                "font-stencil text-sm md:text-lg text-primary tracking-wider",
                              children: "DEXSCREENER",
                            }),
                            u.jsx("p", {
                              className:
                                "font-typewriter text-[10px] md:text-xs text-foreground/60",
                              children: "View Intel",
                            }),
                          ],
                        }),
                        u.jsx(nn, {
                          className:
                            "w-4 h-4 md:w-5 md:h-5 text-primary/30 flex-shrink-0",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            u.jsx("div", { className: "military-divider max-w-4xl mx-auto" }),
            u.jsxs("div", {
              className: "mb-12 md:mb-20",
              children: [
                u.jsxs("div", {
                  className:
                    "flex items-center justify-center gap-2 md:gap-4 mb-6 md:mb-10",
                  children: [
                    u.jsx("img", {
                      src: le,
                      alt: "",
                      className: "w-5 h-5 md:w-8 md:h-8 opacity-60",
                    }),
                    u.jsx("h3", {
                      className:
                        "font-stencil text-lg md:text-2xl lg:text-3xl text-khaki tracking-wider",
                      children: "WATCH THE HISTORY",
                    }),
                    u.jsx("img", {
                      src: le,
                      alt: "",
                      className:
                        "w-5 h-5 md:w-8 md:h-8 opacity-60 -scale-x-100",
                    }),
                  ],
                }),
                u.jsxs("div", {
                  className:
                    "grid md:grid-cols-2 gap-4 md:gap-8 max-w-4xl mx-auto",
                  children: [
                    u.jsx("div", {
                      className:
                        "war-card overflow-hidden rounded-sm shadow-war group hover:shadow-fire transition-all duration-500",
                      children: u.jsx("iframe", {
                        width: "100%",
                        height: "200",
                        src: "https://www.youtube.com/embed/4ckNUojebGc",
                        title: "Kilroy History",
                        frameBorder: "0",
                        allow:
                          "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
                        allowFullScreen: !0,
                        className: "aspect-video",
                      }),
                    }),
                    u.jsx("div", {
                      className:
                        "war-card overflow-hidden rounded-sm shadow-war group hover:shadow-fire transition-all duration-500",
                      children: u.jsx("iframe", {
                        width: "100%",
                        height: "200",
                        src: "https://www.youtube.com/embed/LuJqr1_NP-U",
                        title: "Kilroy Documentary",
                        frameBorder: "0",
                        allow:
                          "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
                        allowFullScreen: !0,
                        className: "aspect-video",
                      }),
                    }),
                  ],
                }),
              ],
            }),
            u.jsx("div", { className: "military-divider max-w-4xl mx-auto" }),
            u.jsxs("div", {
              children: [
                u.jsxs("div", {
                  className:
                    "flex items-center justify-center gap-2 md:gap-4 mb-6 md:mb-10",
                  children: [
                    u.jsx("img", {
                      src: le,
                      alt: "",
                      className: "w-5 h-5 md:w-8 md:h-8 opacity-60",
                    }),
                    u.jsx("h3", {
                      className:
                        "font-stencil text-lg md:text-2xl lg:text-3xl text-khaki tracking-wider",
                      children: "EXPLORE MORE",
                    }),
                    u.jsx("img", {
                      src: le,
                      alt: "",
                      className:
                        "w-5 h-5 md:w-8 md:h-8 opacity-60 -scale-x-100",
                    }),
                  ],
                }),
                u.jsx("div", {
                  className:
                    "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 max-w-5xl mx-auto",
                  children: Q5.map((e, t) =>
                    u.jsxs(
                      "a",
                      {
                        href: e.url,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: `war-card hover:shadow-fire p-3 md:p-5 flex items-center gap-3 md:gap-4 
                         transition-all duration-300 hover:scale-105 group rounded-sm`,
                        style: { animationDelay: `${t * 0.1}s` },
                        children: [
                          u.jsx(e.icon, {
                            className:
                              "w-5 h-5 md:w-6 md:h-6 text-primary group-hover:text-medal-gold transition-colors flex-shrink-0",
                          }),
                          u.jsx("span", {
                            className:
                              "font-typewriter text-xs md:text-sm text-foreground/80 group-hover:text-foreground flex-1 truncate",
                            children: e.title,
                          }),
                          u.jsx(sd, {
                            className:
                              "w-3 h-3 md:w-4 md:h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0",
                          }),
                        ],
                      },
                      t
                    )
                  ),
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  q5 = () =>
    u.jsxs("section", {
      id: "chart",
      className: "py-20 px-4 relative overflow-hidden",
      children: [
        u.jsx("div", { className: "battle-scars" }),
        u.jsx("img", {
          src: le,
          alt: "",
          className:
            "absolute top-10 left-10 w-12 h-12 opacity-20 animate-float",
        }),
        u.jsx("img", {
          src: le,
          alt: "",
          className:
            "absolute bottom-20 right-16 w-10 h-10 opacity-15 animate-float",
          style: { animationDelay: "2s" },
        }),
        u.jsxs("div", {
          className: "container mx-auto max-w-6xl relative z-10",
          children: [
            u.jsxs("div", {
              className: "text-center mb-12",
              children: [
                u.jsxs("div", {
                  className: "flex items-center justify-center gap-4 mb-4",
                  children: [
                    u.jsx("img", {
                      src: le,
                      alt: "WW2 Helmet",
                      className: "w-10 h-10 md:w-12 md:h-12",
                    }),
                    u.jsx("h2", {
                      className:
                        "text-3xl md:text-4xl font-bold text-foreground text-shadow-war tracking-wider",
                      children: "LIVE TRADING CHART",
                    }),
                    u.jsx("img", {
                      src: le,
                      alt: "WW2 Helmet",
                      className:
                        "w-10 h-10 md:w-12 md:h-12 transform scale-x-[-1]",
                    }),
                  ],
                }),
                u.jsx("div", { className: "military-divider w-48 mx-auto" }),
                u.jsx("p", {
                  className: "text-muted-foreground mt-4 font-typewriter",
                  children: "Monitor the battlefield in real-time",
                }),
              ],
            }),
            u.jsx("div", {
              className: "war-card p-2 md:p-4",
              children: u.jsx("div", {
                className: "relative w-full",
                style: { paddingBottom: "65%" },
                children: u.jsx("iframe", {
                  src: "https://dexscreener.com/ethereum/0xComingSoon?embed=1&loadChartSettings=0&chartLeftToolbar=0&chartTheme=dark&chartStyle=0&chartType=usd&interval=15",
                  className:
                    "absolute inset-0 w-full h-full rounded-lg border-2 border-primary/30",
                  style: { colorScheme: "dark" },
                  title: "Dexscreener Trading Chart",
                  allow:
                    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
                }),
              }),
            }),
            u.jsxs("div", {
              className: "grid grid-cols-2 md:grid-cols-4 gap-4 mt-8",
              children: [
                u.jsxs("div", {
                  className: "war-card p-4 text-center",
                  children: [
                    u.jsx("div", {
                      className:
                        "text-xs text-muted-foreground font-typewriter mb-1",
                      children: "PLATFORM",
                    }),
                    u.jsx("div", {
                      className: "text-lg font-bold text-primary",
                      children: "ETHEREUM",
                    }),
                  ],
                }),
                u.jsxs("div", {
                  className: "war-card p-4 text-center",
                  children: [
                    u.jsx("div", {
                      className:
                        "text-xs text-muted-foreground font-typewriter mb-1",
                      children: "DEX",
                    }),
                    u.jsx("div", {
                      className: "text-lg font-bold text-primary",
                      children: "PUMP.FUN",
                    }),
                  ],
                }),
                u.jsxs("div", {
                  className: "war-card p-4 text-center",
                  children: [
                    u.jsx("div", {
                      className:
                        "text-xs text-muted-foreground font-typewriter mb-1",
                      children: "STATUS",
                    }),
                    u.jsx("div", {
                      className:
                        "text-lg font-bold text-green-500 animate-pulse",
                      children: "LIVE",
                    }),
                  ],
                }),
                u.jsxs("div", {
                  className: "war-card p-4 text-center",
                  children: [
                    u.jsx("div", {
                      className:
                        "text-xs text-muted-foreground font-typewriter mb-1",
                      children: "CHART",
                    }),
                    u.jsx("div", {
                      className: "text-lg font-bold text-primary",
                      children: "DEXSCREENER",
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  cy = "0xComingSoon",
  Vh = () => {
    const e = () => {
      navigator.clipboard.writeText(cy),
        zl({
          title: "CA Copied!",
          description: "Contract address copied to clipboard",
        });
    };
    return u.jsxs("footer", {
      className: "py-10 md:py-16 bg-background relative overflow-hidden",
      children: [
        u.jsx("div", {
          className:
            "absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent",
        }),
        u.jsx("div", {
          className:
            "absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-primary/10 to-transparent",
        }),
        u.jsx("div", { className: "absolute inset-0 noise-overlay opacity-5" }),
        u.jsx("div", {
          className: "absolute inset-0 paper-texture opacity-10",
        }),
        u.jsx("div", {
          className: "absolute top-10 left-10 opacity-5 hidden md:block",
          children: u.jsx(nn, { className: "w-32 h-32 text-primary" }),
        }),
        u.jsx("div", {
          className: "absolute bottom-10 right-10 opacity-5 hidden md:block",
          children: u.jsx(al, { className: "w-24 h-24 text-primary" }),
        }),
        u.jsx("div", {
          className: "container mx-auto px-4 relative z-10",
          children: u.jsxs("div", {
            className: "text-center",
            children: [
              u.jsxs("div", {
                className:
                  "flex items-center justify-center gap-2 md:gap-4 mb-4 md:mb-6",
                children: [
                  u.jsx("div", {
                    className:
                      "h-px w-8 md:w-12 bg-gradient-to-r from-transparent to-primary/30",
                  }),
                  u.jsx("img", {
                    src: le,
                    alt: "WW2 Helmet",
                    className:
                      "w-6 h-6 md:w-10 md:h-10 opacity-70 animate-pulse-glow",
                  }),
                  u.jsx("h2", {
                    className:
                      "font-stencil text-2xl md:text-4xl text-primary text-shadow-war tracking-wider",
                    children: "$KILROY",
                  }),
                  u.jsx("img", {
                    src: le,
                    alt: "WW2 Helmet",
                    className:
                      "w-6 h-6 md:w-10 md:h-10 opacity-70 -scale-x-100 animate-pulse-glow",
                  }),
                  u.jsx("div", {
                    className:
                      "h-px w-8 md:w-12 bg-gradient-to-l from-transparent to-primary/30",
                  }),
                ],
              }),
              u.jsx("p", {
                className:
                  "font-typewriter text-sm md:text-base text-muted-foreground mb-6 md:mb-8 tracking-wide",
                children: '"Kilroy Was Here" - Now on Ethereum',
              }),
              u.jsx("div", {
                className: "dog-tag inline-block mb-8 md:mb-10 max-w-full mx-4",
                children: u.jsxs("div", {
                  className:
                    "flex items-center gap-2 md:gap-3 flex-wrap justify-center",
                  children: [
                    u.jsx("span", {
                      className:
                        "font-stencil text-[10px] md:text-xs text-background/60 tracking-wider",
                      children: "CA:",
                    }),
                    u.jsx("code", {
                      className:
                        "font-typewriter text-[8px] md:text-xs text-background/80 break-all",
                      children: cy,
                    }),
                    u.jsx("button", {
                      onClick: e,
                      className:
                        "p-1 md:p-1.5 hover:bg-background/20 rounded transition-colors",
                      children: u.jsx(il, {
                        size: 12,
                        className:
                          "md:w-[14px] md:h-[14px] text-background/60 hover:text-background",
                      }),
                    }),
                  ],
                }),
              }),
              u.jsxs("div", {
                className:
                  "flex items-center justify-center gap-4 md:gap-8 mb-8 md:mb-10",
                children: [
                  u.jsxs("a", {
                    href: "https://x.com/kilroy_onsolana?s=21",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className:
                      "font-stencil text-sm md:text-base text-foreground/60 hover:text-primary transition-all duration-300 tracking-wider flex items-center gap-1 md:gap-2 group",
                    children: [
                      u.jsx(ll, {
                        className:
                          "w-3 h-3 md:w-4 md:h-4 opacity-0 group-hover:opacity-100 transition-opacity",
                      }),
                      "Twitter",
                    ],
                  }),
                  u.jsx("span", {
                    className: "text-primary/30 text-sm md:text-base",
                    children: "★",
                  }),
                  u.jsxs("a", {
                    href: "https://dexscreener.com/ethereum/0xComingSoon",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className:
                      "font-stencil text-sm md:text-base text-foreground/60 hover:text-primary transition-all duration-300 tracking-wider flex items-center gap-1 md:gap-2 group",
                    children: [
                      u.jsx(ll, {
                        className:
                          "w-3 h-3 md:w-4 md:h-4 opacity-0 group-hover:opacity-100 transition-opacity",
                      }),
                      "Dexscreener",
                    ],
                  }),
                ],
              }),
              u.jsxs("div", {
                className:
                  "flex items-center justify-center gap-2 md:gap-4 mb-6 md:mb-8",
                children: [
                  u.jsx("div", {
                    className:
                      "h-px w-10 md:w-16 bg-gradient-to-r from-transparent to-primary/20",
                  }),
                  u.jsx("img", {
                    src: le,
                    alt: "",
                    className: "w-4 h-4 md:w-6 md:h-6 opacity-30",
                  }),
                  u.jsx("span", {
                    className:
                      "font-stencil text-[10px] md:text-xs text-muted-foreground/40 tracking-[0.2em] md:tracking-[0.3em]",
                    children: "CLASSIFIED",
                  }),
                  u.jsx("img", {
                    src: le,
                    alt: "",
                    className: "w-4 h-4 md:w-6 md:h-6 opacity-30 -scale-x-100",
                  }),
                  u.jsx("div", {
                    className:
                      "h-px w-10 md:w-16 bg-gradient-to-l from-transparent to-primary/20",
                  }),
                ],
              }),
              u.jsx("p", {
                className:
                  "font-typewriter text-[10px] md:text-xs text-muted-foreground/60",
                children: "© 2026 $KILROY on Ethereum. All rights reserved.",
              }),
              u.jsx("p", {
                className:
                  "font-stencil text-[10px] md:text-xs text-primary/30 mt-2 tracking-widest",
                children: "★ KILROY WAS HERE ★",
              }),
            ],
          }),
        }),
      ],
    });
  },
  zh = () => {
    const [e, t] = y.useState(!1),
      n = y.useRef(null);
    y.useEffect(
      () => (
        (n.current = new Audio("/audio/ww2-backsound.mov")),
        (n.current.loop = !0),
        (n.current.volume = 0.3),
        () => {
          n.current && (n.current.pause(), (n.current = null));
        }
      ),
      []
    );
    const r = () => {
      n.current &&
        (e ? n.current.pause() : n.current.play().catch(console.error), t(!e));
    };
    return u.jsxs("button", {
      onClick: r,
      className:
        "fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-primary/90 hover:bg-primary border-2 border-primary-foreground/30 shadow-lg shadow-primary/30 flex items-center justify-center transition-all duration-300 hover:scale-110 group",
      "aria-label": e ? "Mute sound" : "Play sound",
      children: [
        e
          ? u.jsx(FC, {
              className: "w-6 h-6 text-primary-foreground animate-pulse",
            })
          : u.jsx(VC, {
              className:
                "w-6 h-6 text-primary-foreground/70 group-hover:text-primary-foreground",
            }),
        e &&
          u.jsx("div", {
            className: "absolute inset-0 rounded-full",
            children: u.jsx("span", {
              className:
                "absolute inset-0 rounded-full border-2 border-primary-foreground/40 animate-ping",
            }),
          }),
        u.jsx("span", {
          className:
            "absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1 bg-card text-card-foreground text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-border",
          children: e ? "Sound ON" : "Sound OFF",
        }),
      ],
    });
  },
  Zw = "/assets/kilroy-icon-qFUawG0x.jpeg",
  Z5 = ({ onLoadingComplete: e }) => {
    const [t, n] = y.useState(0),
      [r, s] = y.useState(!1);
    return (
      y.useEffect(() => {
        const i = setTimeout(() => s(!0), 300),
          a = setInterval(() => {
            n((l) =>
              l >= 100 ? (clearInterval(a), setTimeout(e, 500), 100) : l + 2
            );
          }, 50);
        return () => {
          clearTimeout(i), clearInterval(a);
        };
      }, [e]),
      u.jsx(Wn, {
        children: u.jsxs(J.div, {
          className: "fixed inset-0 z-[100] bg-background overflow-hidden",
          initial: { opacity: 1 },
          exit: { opacity: 0 },
          transition: { duration: 0.8, ease: "easeInOut" },
          children: [
            u.jsxs("div", {
              className: "absolute inset-0",
              children: [
                u.jsx("div", {
                  className:
                    "absolute inset-0 bg-gradient-to-b from-background via-background/95 to-primary/20",
                }),
                u.jsx("div", {
                  className: "absolute inset-0 opacity-30",
                  children: [...Array(5)].map((i, a) =>
                    u.jsx(
                      J.div,
                      {
                        className: "absolute rounded-full bg-muted/40 blur-3xl",
                        style: {
                          width: `${200 + a * 100}px`,
                          height: `${200 + a * 100}px`,
                          left: `${10 + a * 15}%`,
                          top: `${20 + a * 10}%`,
                        },
                        animate: {
                          x: [0, 50, -30, 0],
                          y: [0, -30, 20, 0],
                          scale: [1, 1.2, 0.9, 1],
                          opacity: [0.3, 0.5, 0.2, 0.3],
                        },
                        transition: {
                          duration: 8 + a * 2,
                          repeat: 1 / 0,
                          ease: "easeInOut",
                          delay: a * 0.5,
                        },
                      },
                      a
                    )
                  ),
                }),
                u.jsx("div", {
                  className: "absolute inset-0",
                  children: [...Array(20)].map((i, a) =>
                    u.jsx(
                      J.div,
                      {
                        className:
                          "absolute w-1 h-1 bg-primary/60 rounded-full",
                        style: {
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                        },
                        animate: {
                          y: [0, -100, -200],
                          x: [0, Math.random() * 50 - 25],
                          opacity: [0, 1, 0],
                          scale: [0, 1.5, 0],
                        },
                        transition: {
                          duration: 3 + Math.random() * 2,
                          repeat: 1 / 0,
                          delay: Math.random() * 3,
                          ease: "easeOut",
                        },
                      },
                      a
                    )
                  ),
                }),
                u.jsx(J.div, {
                  className:
                    "absolute top-0 left-0 w-[200px] h-full bg-gradient-to-r from-transparent via-primary/10 to-transparent",
                  animate: { x: ["-200px", "calc(100vw + 200px)"] },
                  transition: { duration: 4, repeat: 1 / 0, ease: "linear" },
                }),
              ],
            }),
            u.jsxs("div", {
              className:
                "relative z-10 flex flex-col items-center justify-center min-h-screen px-4",
              children: [
                u.jsxs(J.div, {
                  className: "relative mb-8",
                  initial: { scale: 0, rotate: -180 },
                  animate: { scale: 1, rotate: 0 },
                  transition: {
                    type: "spring",
                    stiffness: 200,
                    damping: 20,
                    delay: 0.2,
                  },
                  children: [
                    u.jsx(J.div, {
                      className:
                        "absolute -inset-4 rounded-full bg-primary/30 blur-xl",
                      animate: { scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] },
                      transition: {
                        duration: 2,
                        repeat: 1 / 0,
                        ease: "easeInOut",
                      },
                    }),
                    u.jsx(J.div, {
                      className:
                        "absolute -inset-2 rounded-full border-2 border-dashed border-primary/50",
                      animate: { rotate: 360 },
                      transition: {
                        duration: 10,
                        repeat: 1 / 0,
                        ease: "linear",
                      },
                    }),
                    u.jsx(J.img, {
                      src: Zw,
                      alt: "Kilroy",
                      className:
                        "w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-primary shadow-2xl shadow-primary/30 object-cover relative z-10",
                      animate: {
                        boxShadow: [
                          "0 0 20px rgba(var(--primary), 0.3)",
                          "0 0 40px rgba(var(--primary), 0.5)",
                          "0 0 20px rgba(var(--primary), 0.3)",
                        ],
                      },
                      transition: {
                        duration: 2,
                        repeat: 1 / 0,
                        ease: "easeInOut",
                      },
                    }),
                  ],
                }),
                u.jsx("div", {
                  className:
                    "mb-6 md:mb-8 h-12 md:h-16 flex items-center justify-center px-4",
                  children:
                    r &&
                    u.jsxs("div", {
                      className:
                        "flex items-center gap-0.5 md:gap-1 font-mono text-lg sm:text-2xl md:text-4xl text-primary font-bold tracking-wider md:tracking-widest",
                      children: [
                        "KILROY WAS HERE..."
                          .split("")
                          .map((i, a) =>
                            u.jsx(
                              J.span,
                              {
                                initial: { opacity: 0, y: 20 },
                                animate: { opacity: 1, y: 0 },
                                transition: {
                                  delay: a * 0.08,
                                  duration: 0.3,
                                  ease: "easeOut",
                                },
                                className: "inline-block",
                                style: { textShadow: "0 0 10px currentColor" },
                                children: i === " " ? " " : i,
                              },
                              a
                            )
                          ),
                        u.jsx(J.span, {
                          className:
                            "inline-block w-2 md:w-3 h-6 md:h-8 bg-primary ml-1",
                          animate: { opacity: [1, 0] },
                          transition: { duration: 0.5, repeat: 1 / 0 },
                        }),
                      ],
                    }),
                }),
                u.jsx(J.p, {
                  className:
                    "text-muted-foreground font-mono text-xs md:text-sm tracking-wider mb-6 md:mb-8 px-4",
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  transition: { delay: 1.5, duration: 0.5 },
                  children: "── RADIO TRANSMISSION INCOMING ──",
                }),
                u.jsxs("div", {
                  className: "w-56 sm:w-64 md:w-80",
                  children: [
                    u.jsxs("div", {
                      className:
                        "relative h-3 bg-muted/30 rounded-full overflow-hidden border border-border/50",
                      children: [
                        u.jsx(J.div, {
                          className:
                            "absolute inset-y-0 left-0 bg-gradient-to-r from-primary via-primary to-primary/80 rounded-full",
                          style: { width: `${t}%` },
                          transition: { ease: "easeOut" },
                        }),
                        u.jsx(J.div, {
                          className:
                            "absolute inset-y-0 w-20 bg-gradient-to-r from-transparent via-white/30 to-transparent",
                          animate: { x: ["-80px", "320px"] },
                          transition: {
                            duration: 1.5,
                            repeat: 1 / 0,
                            ease: "easeInOut",
                          },
                        }),
                      ],
                    }),
                    u.jsxs(J.div, {
                      className:
                        "mt-3 text-center font-mono text-primary text-lg",
                      initial: { opacity: 0 },
                      animate: { opacity: 1 },
                      transition: { delay: 0.5 },
                      children: [
                        u.jsxs("span", {
                          className: "tracking-widest",
                          children: [t, "%"],
                        }),
                        u.jsx("span", {
                          className: "ml-2 text-muted-foreground text-sm",
                          children: "LOADING",
                        }),
                      ],
                    }),
                  ],
                }),
                u.jsxs(J.div, {
                  className:
                    "absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4",
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 2, duration: 0.5 },
                  children: [
                    u.jsx("div", {
                      className:
                        "w-12 h-px bg-gradient-to-r from-transparent to-primary/50",
                    }),
                    u.jsx("span", {
                      className:
                        "text-muted-foreground/60 font-mono text-xs tracking-widest",
                      children: "CLASSIFIED",
                    }),
                    u.jsx("div", {
                      className:
                        "w-12 h-px bg-gradient-to-l from-transparent to-primary/50",
                    }),
                  ],
                }),
              ],
            }),
            u.jsx("div", {
              className:
                "absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]",
            }),
            u.jsx(J.div, {
              className: "absolute inset-0 pointer-events-none bg-primary/5",
              animate: { opacity: [0, 0.05, 0, 0.02, 0] },
              transition: { duration: 0.5, repeat: 1 / 0, repeatDelay: 2 },
            }),
          ],
        }),
      })
    );
  },
  J5 = () => {
    const [e, t] = y.useState(!0),
      n = () => {
        t(!1);
      };
    return u.jsxs(u.Fragment, {
      children: [
        u.jsx(Wn, {
          mode: "wait",
          children: e && u.jsx(Z5, { onLoadingComplete: n }),
        }),
        u.jsx(Wn, {
          children:
            !e &&
            u.jsxs(J.div, {
              className: "min-h-screen bg-background",
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { duration: 0.5, ease: "easeOut" },
              children: [
                u.jsx(Fh, {}),
                u.jsxs("main", {
                  children: [u.jsx(G5, {}), u.jsx(X5, {}), u.jsx(q5, {})],
                }),
                u.jsx(Vh, {}),
                u.jsx(zh, {}),
              ],
            }),
        }),
      ],
    });
  },
  e4 = "/assets/hero-new-bg-ocpojetk.png",
  t4 = "/assets/kilroy-snoop-CF9RIrtU.jpeg",
  n4 = "/assets/kilroy-teletubbies-DPeV0xn8.jpeg",
  r4 = "/assets/kilroy-hulk-B3l3WQrI.jpeg",
  s4 = "/assets/kilroy-taylor1-C2FwAqMx.jpeg",
  o4 = "/assets/kilroy-franklin-Bl735utS.jpeg",
  i4 = "/assets/kilroy-pokemon-9UcArXxW.jpeg",
  a4 = "/assets/kilroy-taylor2-CmG-uM77.jpeg",
  l4 = "/assets/kilroy-powerranger-DgqFyISg.jpeg",
  c4 = "/assets/kilroy-elf-UwS83I3U.jpeg",
  u4 = "/assets/kilroy-leo-B4I8UnEY.jpeg",
  d4 = "/assets/kilroy-rock-Cz23rzo0.jpeg",
  f4 = "/assets/kilroy-spongebob-Dw8Pc7er.jpeg",
  h4 = "/assets/kilroy-shaq-mxGD8UD1.jpeg",
  p4 = "/assets/kilroy-rickmorty-b8g0iEQA.jpeg",
  m4 = "/assets/kilroy-southpark-Kol_ZbQg.jpeg",
  g4 = "/assets/kilroy-breakingbad-Cd3XWbbb.jpeg",
  y4 = "/assets/kilroy-scarface-Rfst6MMY.jpeg",
  v4 = "/assets/kilroy-hustlers-0HOzrsX8.jpeg",
  x4 = "/assets/kilroy-ghost-CpUK7wnG.jpeg",
  w4 = "/assets/kilroy-wolfwallstreet-DQS0qPDe.jpeg",
  b4 = [
    {
      image: Zw,
      title: "Classic Kilroy",
      description: "The iconic peek over the wall",
    },
    {
      image: e4,
      title: "Wartime Graffiti",
      description: "Kilroy spotted in the field",
    },
    {
      image: t4,
      title: "Kilroy x Snoop",
      description: "Dropping beats with Kilroy",
    },
    {
      image: n4,
      title: "Teletubby Invasion",
      description: "Kilroy was here first!",
    },
    {
      image: r4,
      title: "Wrestling Legend",
      description: "Hulkamania meets Kilroy",
    },
    {
      image: s4,
      title: "Swiftie Kilroy",
      description: "Ready for the Eras Tour",
    },
    {
      image: o4,
      title: "Franklin's Buddy",
      description: "Saving the trenches together",
    },
    {
      image: i4,
      title: "Gotta Catch Kilroy",
      description: "A wild Kilroy appeared!",
    },
    {
      image: a4,
      title: "Concert Kilroy",
      description: "Best view in the house",
    },
    {
      image: l4,
      title: "Go Go Kilroy",
      description: "Morphin time with Kilroy",
    },
    {
      image: c4,
      title: "Holiday Kilroy",
      description: "Spreading Christmas cheer",
    },
    {
      image: u4,
      title: "Hollywood Kilroy",
      description: "Oscar-worthy appearance",
    },
    {
      image: d4,
      title: "The Rock x Kilroy",
      description: "Can you smell what Kilroy is cooking?",
    },
    {
      image: f4,
      title: "Bikini Bottom",
      description: "Kilroy lives under the sea",
    },
    { image: h4, title: "Kazaam Kilroy", description: "Magical appearance" },
    {
      image: p4,
      title: "Dimension C-137",
      description: "Wubba lubba dub dub!",
    },
    {
      image: m4,
      title: "South Park Squad",
      description: "Oh my god, they found Kilroy!",
    },
    {
      image: g4,
      title: "Desert Kilroy",
      description: "I am the one who peeks",
    },
    {
      image: y4,
      title: "Scarface Kilroy",
      description: "Say hello to my little friend",
    },
    {
      image: v4,
      title: "Hustler Kilroy",
      description: "Making moves in the club",
    },
    { image: x4, title: "Ghost Kilroy", description: "Ditto!" },
    { image: w4, title: "Wall Street Kilroy", description: "Sell me this pen" },
  ],
  S4 = () =>
    u.jsxs("section", {
      id: "gallery",
      className:
        "py-12 md:py-24 bg-card relative vintage-vignette overflow-hidden",
      children: [
        u.jsx("div", {
          className: "absolute inset-0 paper-texture opacity-15",
        }),
        u.jsx("div", {
          className: "absolute inset-0 noise-overlay opacity-10",
        }),
        u.jsx("div", { className: "absolute inset-0 battle-scars" }),
        u.jsx("div", {
          className:
            "absolute top-20 left-10 opacity-10 animate-float-slow hidden md:block",
          children: u.jsx(AC, { className: "w-16 h-16 text-primary" }),
        }),
        u.jsx("div", {
          className:
            "absolute bottom-20 right-10 opacity-10 animate-float-slow hidden md:block",
          style: { animationDelay: "2s" },
          children: u.jsx("img", { src: le, alt: "", className: "w-20 h-20" }),
        }),
        u.jsxs("div", {
          className: "container mx-auto px-4 relative z-10",
          children: [
            u.jsxs("div", {
              className: "text-center mb-10 md:mb-16",
              children: [
                u.jsxs("div", {
                  className:
                    "flex items-center justify-center gap-2 md:gap-4 mb-4 md:mb-6",
                  children: [
                    u.jsx("div", {
                      className:
                        "h-px w-8 md:w-24 bg-gradient-to-r from-transparent to-primary/50",
                    }),
                    u.jsx("img", {
                      src: le,
                      alt: "WW2 Helmet",
                      className:
                        "w-8 h-8 md:w-12 md:h-12 opacity-80 animate-pulse-glow",
                    }),
                    u.jsx("img", {
                      src: le,
                      alt: "WW2 Helmet",
                      className:
                        "w-8 h-8 md:w-12 md:h-12 opacity-80 -scale-x-100 animate-pulse-glow",
                    }),
                    u.jsx("div", {
                      className:
                        "h-px w-8 md:w-24 bg-gradient-to-l from-transparent to-primary/50",
                    }),
                  ],
                }),
                u.jsx("p", {
                  className:
                    "font-typewriter text-sm md:text-base text-muted-foreground mb-3 md:mb-4",
                  children: "Kilroy has been spotted everywhere",
                }),
                u.jsxs("div", {
                  className: "flex items-center justify-center gap-2 md:gap-4",
                  children: [
                    u.jsx(ll, {
                      className: "w-3 h-3 md:w-4 md:h-4 text-khaki/50",
                    }),
                    u.jsx("div", {
                      className:
                        "w-16 md:w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent",
                    }),
                    u.jsx(ll, {
                      className: "w-3 h-3 md:w-4 md:h-4 text-khaki/50",
                    }),
                  ],
                }),
              ],
            }),
            u.jsx("div", {
              className:
                "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto",
              children: b4.map((e, t) =>
                u.jsx(
                  "div",
                  {
                    className: "group animate-fade-in",
                    style: { animationDelay: `${t * 0.1}s` },
                    children: u.jsxs("div", {
                      className:
                        "photo-frame transform hover:scale-105 transition-all duration-500 hover:shadow-fire",
                      children: [
                        u.jsxs("div", {
                          className:
                            "relative overflow-hidden border-2 md:border-4 border-cream/20",
                          children: [
                            u.jsx("img", {
                              src: e.image,
                              alt: e.title,
                              className:
                                "w-full aspect-square object-cover sepia-overlay transition-all duration-500 group-hover:scale-110",
                            }),
                            u.jsx("div", {
                              className: `absolute inset-0 bg-background/70 opacity-0 group-hover:opacity-100 
                                transition-all duration-300 flex items-center justify-center backdrop-blur-sm`,
                              children: u.jsxs("div", {
                                className: "text-center p-2 md:p-4",
                                children: [
                                  u.jsx(al, {
                                    className:
                                      "w-5 h-5 md:w-6 md:h-6 text-primary mx-auto mb-1 md:mb-2",
                                  }),
                                  u.jsx("h3", {
                                    className:
                                      "font-stencil text-xs md:text-sm text-primary mb-1 tracking-wider",
                                    children: e.title,
                                  }),
                                  u.jsx("p", {
                                    className:
                                      "font-typewriter text-[10px] md:text-xs text-foreground/80",
                                    children: e.description,
                                  }),
                                ],
                              }),
                            }),
                            u.jsx("div", {
                              className:
                                "absolute -top-1 -left-1 w-3 h-3 md:w-6 md:h-6 bg-cream/30 rotate-45 translate-x-[-50%] translate-y-[-50%]",
                            }),
                            u.jsx("div", {
                              className:
                                "absolute -top-1 -right-1 w-3 h-3 md:w-6 md:h-6 bg-cream/30 rotate-45 translate-x-[50%] translate-y-[-50%]",
                            }),
                          ],
                        }),
                        u.jsx("div", {
                          className: "mt-1 md:mt-2 text-center",
                          children: u.jsx("p", {
                            className:
                              "font-stencil text-[10px] md:text-xs text-primary/80 tracking-wider truncate px-1",
                            children: e.title,
                          }),
                        }),
                      ],
                    }),
                  },
                  t
                )
              ),
            }),
            u.jsxs("div", {
              className:
                "mt-10 md:mt-16 flex items-center justify-center gap-3 md:gap-6",
              children: [
                u.jsx("div", {
                  className:
                    "h-px w-10 md:w-20 bg-gradient-to-r from-transparent to-khaki/30",
                }),
                u.jsx("img", {
                  src: le,
                  alt: "",
                  className: "w-5 h-5 md:w-8 md:h-8 opacity-30",
                }),
                u.jsx("span", {
                  className:
                    "text-khaki/40 font-stencil tracking-[0.3em] md:tracking-[0.5em] text-[10px] md:text-xs",
                  children: "CLASSIFIED",
                }),
                u.jsx("img", {
                  src: le,
                  alt: "",
                  className: "w-5 h-5 md:w-8 md:h-8 opacity-30 -scale-x-100",
                }),
                u.jsx("div", {
                  className:
                    "h-px w-10 md:w-20 bg-gradient-to-l from-transparent to-khaki/30",
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  k4 = () =>
    u.jsxs(J.div, {
      className: "min-h-screen bg-background",
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration: 0.5, ease: "easeOut" },
      children: [
        u.jsx(Fh, {}),
        u.jsx("main", { className: "pt-20", children: u.jsx(S4, {}) }),
        u.jsx(Vh, {}),
        u.jsx(zh, {}),
      ],
    }),
  C4 = cx(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
    {
      variants: {
        variant: {
          default: "bg-primary text-primary-foreground hover:bg-primary/90",
          destructive:
            "bg-destructive text-destructive-foreground hover:bg-destructive/90",
          outline:
            "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
          secondary:
            "bg-secondary text-secondary-foreground hover:bg-secondary/80",
          ghost: "hover:bg-accent hover:text-accent-foreground",
          link: "text-primary underline-offset-4 hover:underline",
        },
        size: {
          default: "h-10 px-4 py-2",
          sm: "h-9 rounded-md px-3",
          lg: "h-11 rounded-md px-8",
          icon: "h-10 w-10",
        },
      },
      defaultVariants: { variant: "default", size: "default" },
    }
  ),
  $t = y.forwardRef(
    ({ className: e, variant: t, size: n, asChild: r = !1, ...s }, o) => {
      const i = r ? _2 : "button";
      return u.jsx(i, {
        className: Pt(C4({ variant: t, size: n, className: e })),
        ref: o,
        ...s,
      });
    }
  );
$t.displayName = "Button";
function Jw(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
var T4 = y.createContext(void 0);
function Bh(e) {
  const t = y.useContext(T4);
  return e || t || "ltr";
}
function E4(e) {
  const t = y.useRef({ value: e, previous: e });
  return y.useMemo(
    () => (
      t.current.value !== e &&
        ((t.current.previous = t.current.value), (t.current.value = e)),
      t.current.previous
    ),
    [e]
  );
}
var eb = ["PageUp", "PageDown"],
  tb = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"],
  nb = {
    "from-left": ["Home", "PageDown", "ArrowDown", "ArrowLeft"],
    "from-right": ["Home", "PageDown", "ArrowDown", "ArrowRight"],
    "from-bottom": ["Home", "PageDown", "ArrowDown", "ArrowLeft"],
    "from-top": ["Home", "PageDown", "ArrowUp", "ArrowLeft"],
  },
  lo = "Slider",
  [Vd, P4, N4] = zf(lo),
  [rb, tD] = qr(lo, [N4]),
  [j4, rc] = rb(lo),
  sb = y.forwardRef((e, t) => {
    const {
        name: n,
        min: r = 0,
        max: s = 100,
        step: o = 1,
        orientation: i = "horizontal",
        disabled: a = !1,
        minStepsBetweenThumbs: l = 0,
        defaultValue: c = [r],
        value: d,
        onValueChange: f = () => {},
        onValueCommit: h = () => {},
        inverted: p = !1,
        form: b,
        ...x
      } = e,
      w = y.useRef(new Set()),
      m = y.useRef(0),
      v = i === "horizontal" ? R4 : A4,
      [S = [], T] = $l({
        prop: d,
        defaultProp: c,
        onChange: (B) => {
          var H;
          (H = [...w.current][m.current]) == null || H.focus(), f(B);
        },
      }),
      E = y.useRef(S);
    function N(B) {
      const z = O4(S, B);
      D(B, z);
    }
    function j(B) {
      D(B, m.current);
    }
    function I() {
      const B = E.current[m.current];
      S[m.current] !== B && h(S);
    }
    function D(B, z, { commit: H } = { commit: !1 }) {
      const F = z4(o),
        K = B4(Math.round((B - r) / o) * o + r, F),
        R = Jw(K, [r, s]);
      T((k = []) => {
        const C = I4(k, R, z);
        if (V4(C, l * o)) {
          m.current = C.indexOf(R);
          const P = String(C) !== String(k);
          return P && H && h(C), P ? C : k;
        } else return k;
      });
    }
    return u.jsx(j4, {
      scope: e.__scopeSlider,
      name: n,
      disabled: a,
      min: r,
      max: s,
      valueIndexToChangeRef: m,
      thumbs: w.current,
      values: S,
      orientation: i,
      form: b,
      children: u.jsx(Vd.Provider, {
        scope: e.__scopeSlider,
        children: u.jsx(Vd.Slot, {
          scope: e.__scopeSlider,
          children: u.jsx(v, {
            "aria-disabled": a,
            "data-disabled": a ? "" : void 0,
            ...x,
            ref: t,
            onPointerDown: te(x.onPointerDown, () => {
              a || (E.current = S);
            }),
            min: r,
            max: s,
            inverted: p,
            onSlideStart: a ? void 0 : N,
            onSlideMove: a ? void 0 : j,
            onSlideEnd: a ? void 0 : I,
            onHomeKeyDown: () => !a && D(r, 0, { commit: !0 }),
            onEndKeyDown: () => !a && D(s, S.length - 1, { commit: !0 }),
            onStepKeyDown: ({ event: B, direction: z }) => {
              if (!a) {
                const K =
                    eb.includes(B.key) || (B.shiftKey && tb.includes(B.key))
                      ? 10
                      : 1,
                  R = m.current,
                  k = S[R],
                  C = o * K * z;
                D(k + C, R, { commit: !0 });
              }
            },
          }),
        }),
      }),
    });
  });
sb.displayName = lo;
var [ob, ib] = rb(lo, {
    startEdge: "left",
    endEdge: "right",
    size: "width",
    direction: 1,
  }),
  R4 = y.forwardRef((e, t) => {
    const {
        min: n,
        max: r,
        dir: s,
        inverted: o,
        onSlideStart: i,
        onSlideMove: a,
        onSlideEnd: l,
        onStepKeyDown: c,
        ...d
      } = e,
      [f, h] = y.useState(null),
      p = Ie(t, (v) => h(v)),
      b = y.useRef(void 0),
      x = Bh(s),
      w = x === "ltr",
      m = (w && !o) || (!w && o);
    function g(v) {
      const S = b.current || f.getBoundingClientRect(),
        T = [0, S.width],
        N = $h(T, m ? [n, r] : [r, n]);
      return (b.current = S), N(v - S.left);
    }
    return u.jsx(ob, {
      scope: e.__scopeSlider,
      startEdge: m ? "left" : "right",
      endEdge: m ? "right" : "left",
      direction: m ? 1 : -1,
      size: "width",
      children: u.jsx(ab, {
        dir: x,
        "data-orientation": "horizontal",
        ...d,
        ref: p,
        style: {
          ...d.style,
          "--radix-slider-thumb-transform": "translateX(-50%)",
        },
        onSlideStart: (v) => {
          const S = g(v.clientX);
          i == null || i(S);
        },
        onSlideMove: (v) => {
          const S = g(v.clientX);
          a == null || a(S);
        },
        onSlideEnd: () => {
          (b.current = void 0), l == null || l();
        },
        onStepKeyDown: (v) => {
          const T = nb[m ? "from-left" : "from-right"].includes(v.key);
          c == null || c({ event: v, direction: T ? -1 : 1 });
        },
      }),
    });
  }),
  A4 = y.forwardRef((e, t) => {
    const {
        min: n,
        max: r,
        inverted: s,
        onSlideStart: o,
        onSlideMove: i,
        onSlideEnd: a,
        onStepKeyDown: l,
        ...c
      } = e,
      d = y.useRef(null),
      f = Ie(t, d),
      h = y.useRef(void 0),
      p = !s;
    function b(x) {
      const w = h.current || d.current.getBoundingClientRect(),
        m = [0, w.height],
        v = $h(m, p ? [r, n] : [n, r]);
      return (h.current = w), v(x - w.top);
    }
    return u.jsx(ob, {
      scope: e.__scopeSlider,
      startEdge: p ? "bottom" : "top",
      endEdge: p ? "top" : "bottom",
      size: "height",
      direction: p ? 1 : -1,
      children: u.jsx(ab, {
        "data-orientation": "vertical",
        ...c,
        ref: f,
        style: {
          ...c.style,
          "--radix-slider-thumb-transform": "translateY(50%)",
        },
        onSlideStart: (x) => {
          const w = b(x.clientY);
          o == null || o(w);
        },
        onSlideMove: (x) => {
          const w = b(x.clientY);
          i == null || i(w);
        },
        onSlideEnd: () => {
          (h.current = void 0), a == null || a();
        },
        onStepKeyDown: (x) => {
          const m = nb[p ? "from-bottom" : "from-top"].includes(x.key);
          l == null || l({ event: x, direction: m ? -1 : 1 });
        },
      }),
    });
  }),
  ab = y.forwardRef((e, t) => {
    const {
        __scopeSlider: n,
        onSlideStart: r,
        onSlideMove: s,
        onSlideEnd: o,
        onHomeKeyDown: i,
        onEndKeyDown: a,
        onStepKeyDown: l,
        ...c
      } = e,
      d = rc(lo, n);
    return u.jsx(he.span, {
      ...c,
      ref: t,
      onKeyDown: te(e.onKeyDown, (f) => {
        f.key === "Home"
          ? (i(f), f.preventDefault())
          : f.key === "End"
          ? (a(f), f.preventDefault())
          : eb.concat(tb).includes(f.key) && (l(f), f.preventDefault());
      }),
      onPointerDown: te(e.onPointerDown, (f) => {
        const h = f.target;
        h.setPointerCapture(f.pointerId),
          f.preventDefault(),
          d.thumbs.has(h) ? h.focus() : r(f);
      }),
      onPointerMove: te(e.onPointerMove, (f) => {
        f.target.hasPointerCapture(f.pointerId) && s(f);
      }),
      onPointerUp: te(e.onPointerUp, (f) => {
        const h = f.target;
        h.hasPointerCapture(f.pointerId) &&
          (h.releasePointerCapture(f.pointerId), o(f));
      }),
    });
  }),
  lb = "SliderTrack",
  cb = y.forwardRef((e, t) => {
    const { __scopeSlider: n, ...r } = e,
      s = rc(lb, n);
    return u.jsx(he.span, {
      "data-disabled": s.disabled ? "" : void 0,
      "data-orientation": s.orientation,
      ...r,
      ref: t,
    });
  });
cb.displayName = lb;
var zd = "SliderRange",
  ub = y.forwardRef((e, t) => {
    const { __scopeSlider: n, ...r } = e,
      s = rc(zd, n),
      o = ib(zd, n),
      i = y.useRef(null),
      a = Ie(t, i),
      l = s.values.length,
      c = s.values.map((h) => hb(h, s.min, s.max)),
      d = l > 1 ? Math.min(...c) : 0,
      f = 100 - Math.max(...c);
    return u.jsx(he.span, {
      "data-orientation": s.orientation,
      "data-disabled": s.disabled ? "" : void 0,
      ...r,
      ref: a,
      style: { ...e.style, [o.startEdge]: d + "%", [o.endEdge]: f + "%" },
    });
  });
ub.displayName = zd;
var Bd = "SliderThumb",
  db = y.forwardRef((e, t) => {
    const n = P4(e.__scopeSlider),
      [r, s] = y.useState(null),
      o = Ie(t, (a) => s(a)),
      i = y.useMemo(
        () => (r ? n().findIndex((a) => a.ref.current === r) : -1),
        [n, r]
      );
    return u.jsx(M4, { ...e, ref: o, index: i });
  }),
  M4 = y.forwardRef((e, t) => {
    const { __scopeSlider: n, index: r, name: s, ...o } = e,
      i = rc(Bd, n),
      a = ib(Bd, n),
      [l, c] = y.useState(null),
      d = Ie(t, (g) => c(g)),
      f = l ? i.form || !!l.closest("form") : !0,
      h = _x(l),
      p = i.values[r],
      b = p === void 0 ? 0 : hb(p, i.min, i.max),
      x = L4(r, i.values.length),
      w = h == null ? void 0 : h[a.size],
      m = w ? _4(w, b, a.direction) : 0;
    return (
      y.useEffect(() => {
        if (l)
          return (
            i.thumbs.add(l),
            () => {
              i.thumbs.delete(l);
            }
          );
      }, [l, i.thumbs]),
      u.jsxs("span", {
        style: {
          transform: "var(--radix-slider-thumb-transform)",
          position: "absolute",
          [a.startEdge]: `calc(${b}% + ${m}px)`,
        },
        children: [
          u.jsx(Vd.ItemSlot, {
            scope: e.__scopeSlider,
            children: u.jsx(he.span, {
              role: "slider",
              "aria-label": e["aria-label"] || x,
              "aria-valuemin": i.min,
              "aria-valuenow": p,
              "aria-valuemax": i.max,
              "aria-orientation": i.orientation,
              "data-orientation": i.orientation,
              "data-disabled": i.disabled ? "" : void 0,
              tabIndex: i.disabled ? void 0 : 0,
              ...o,
              ref: d,
              style: p === void 0 ? { display: "none" } : e.style,
              onFocus: te(e.onFocus, () => {
                i.valueIndexToChangeRef.current = r;
              }),
            }),
          }),
          f &&
            u.jsx(
              fb,
              {
                name:
                  s ??
                  (i.name
                    ? i.name + (i.values.length > 1 ? "[]" : "")
                    : void 0),
                form: i.form,
                value: p,
              },
              r
            ),
        ],
      })
    );
  });
db.displayName = Bd;
var D4 = "RadioBubbleInput",
  fb = y.forwardRef(({ __scopeSlider: e, value: t, ...n }, r) => {
    const s = y.useRef(null),
      o = Ie(s, r),
      i = E4(t);
    return (
      y.useEffect(() => {
        const a = s.current;
        if (!a) return;
        const l = window.HTMLInputElement.prototype,
          d = Object.getOwnPropertyDescriptor(l, "value").set;
        if (i !== t && d) {
          const f = new Event("input", { bubbles: !0 });
          d.call(a, t), a.dispatchEvent(f);
        }
      }, [i, t]),
      u.jsx(he.input, {
        style: { display: "none" },
        ...n,
        ref: o,
        defaultValue: t,
      })
    );
  });
fb.displayName = D4;
function I4(e = [], t, n) {
  const r = [...e];
  return (r[n] = t), r.sort((s, o) => s - o);
}
function hb(e, t, n) {
  const o = (100 / (n - t)) * (e - t);
  return Jw(o, [0, 100]);
}
function L4(e, t) {
  return t > 2
    ? `Value ${e + 1} of ${t}`
    : t === 2
    ? ["Minimum", "Maximum"][e]
    : void 0;
}
function O4(e, t) {
  if (e.length === 1) return 0;
  const n = e.map((s) => Math.abs(s - t)),
    r = Math.min(...n);
  return n.indexOf(r);
}
function _4(e, t, n) {
  const r = e / 2,
    o = $h([0, 50], [0, r]);
  return (r - o(t) * n) * n;
}
function F4(e) {
  return e.slice(0, -1).map((t, n) => e[n + 1] - t);
}
function V4(e, t) {
  if (t > 0) {
    const n = F4(e);
    return Math.min(...n) >= t;
  }
  return !0;
}
function $h(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const r = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + r * (n - e[0]);
  };
}
function z4(e) {
  return (String(e).split(".")[1] || "").length;
}
function B4(e, t) {
  const n = Math.pow(10, t);
  return Math.round(e * n) / n;
}
var pb = sb,
  $4 = cb,
  U4 = ub,
  W4 = db;
const Jn = y.forwardRef(({ className: e, ...t }, n) =>
  u.jsxs(pb, {
    ref: n,
    className: Pt(
      "relative flex w-full touch-none select-none items-center",
      e
    ),
    ...t,
    children: [
      u.jsx($4, {
        className:
          "relative h-2 w-full grow overflow-hidden rounded-full bg-secondary",
        children: u.jsx(U4, { className: "absolute h-full bg-primary" }),
      }),
      u.jsx(W4, {
        className:
          "block h-5 w-5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
      }),
    ],
  })
);
Jn.displayName = pb.displayName;
var iu = "rovingFocusGroup.onEntryFocus",
  H4 = { bubbles: !1, cancelable: !0 },
  Vi = "RovingFocusGroup",
  [$d, mb, K4] = zf(Vi),
  [G4, gb] = qr(Vi, [K4]),
  [Y4, Q4] = G4(Vi),
  yb = y.forwardRef((e, t) =>
    u.jsx($d.Provider, {
      scope: e.__scopeRovingFocusGroup,
      children: u.jsx($d.Slot, {
        scope: e.__scopeRovingFocusGroup,
        children: u.jsx(X4, { ...e, ref: t }),
      }),
    })
  );
yb.displayName = Vi;
var X4 = y.forwardRef((e, t) => {
    const {
        __scopeRovingFocusGroup: n,
        orientation: r,
        loop: s = !1,
        dir: o,
        currentTabStopId: i,
        defaultCurrentTabStopId: a,
        onCurrentTabStopIdChange: l,
        onEntryFocus: c,
        preventScrollOnEntryFocus: d = !1,
        ...f
      } = e,
      h = y.useRef(null),
      p = Ie(t, h),
      b = Bh(o),
      [x, w] = $l({ prop: i, defaultProp: a ?? null, onChange: l, caller: Vi }),
      [m, g] = y.useState(!1),
      v = Cn(c),
      S = mb(n),
      T = y.useRef(!1),
      [E, N] = y.useState(0);
    return (
      y.useEffect(() => {
        const j = h.current;
        if (j)
          return j.addEventListener(iu, v), () => j.removeEventListener(iu, v);
      }, [v]),
      u.jsx(Y4, {
        scope: n,
        orientation: r,
        dir: b,
        loop: s,
        currentTabStopId: x,
        onItemFocus: y.useCallback((j) => w(j), [w]),
        onItemShiftTab: y.useCallback(() => g(!0), []),
        onFocusableItemAdd: y.useCallback(() => N((j) => j + 1), []),
        onFocusableItemRemove: y.useCallback(() => N((j) => j - 1), []),
        children: u.jsx(he.div, {
          tabIndex: m || E === 0 ? -1 : 0,
          "data-orientation": r,
          ...f,
          ref: p,
          style: { outline: "none", ...e.style },
          onMouseDown: te(e.onMouseDown, () => {
            T.current = !0;
          }),
          onFocus: te(e.onFocus, (j) => {
            const I = !T.current;
            if (j.target === j.currentTarget && I && !m) {
              const D = new CustomEvent(iu, H4);
              if ((j.currentTarget.dispatchEvent(D), !D.defaultPrevented)) {
                const B = S().filter((R) => R.focusable),
                  z = B.find((R) => R.active),
                  H = B.find((R) => R.id === x),
                  K = [z, H, ...B].filter(Boolean).map((R) => R.ref.current);
                wb(K, d);
              }
            }
            T.current = !1;
          }),
          onBlur: te(e.onBlur, () => g(!1)),
        }),
      })
    );
  }),
  vb = "RovingFocusGroupItem",
  xb = y.forwardRef((e, t) => {
    const {
        __scopeRovingFocusGroup: n,
        focusable: r = !0,
        active: s = !1,
        tabStopId: o,
        children: i,
        ...a
      } = e,
      l = Cx(),
      c = o || l,
      d = Q4(vb, n),
      f = d.currentTabStopId === c,
      h = mb(n),
      {
        onFocusableItemAdd: p,
        onFocusableItemRemove: b,
        currentTabStopId: x,
      } = d;
    return (
      y.useEffect(() => {
        if (r) return p(), () => b();
      }, [r, p, b]),
      u.jsx($d.ItemSlot, {
        scope: n,
        id: c,
        focusable: r,
        active: s,
        children: u.jsx(he.span, {
          tabIndex: f ? 0 : -1,
          "data-orientation": d.orientation,
          ...a,
          ref: t,
          onMouseDown: te(e.onMouseDown, (w) => {
            r ? d.onItemFocus(c) : w.preventDefault();
          }),
          onFocus: te(e.onFocus, () => d.onItemFocus(c)),
          onKeyDown: te(e.onKeyDown, (w) => {
            if (w.key === "Tab" && w.shiftKey) {
              d.onItemShiftTab();
              return;
            }
            if (w.target !== w.currentTarget) return;
            const m = J4(w, d.orientation, d.dir);
            if (m !== void 0) {
              if (w.metaKey || w.ctrlKey || w.altKey || w.shiftKey) return;
              w.preventDefault();
              let v = h()
                .filter((S) => S.focusable)
                .map((S) => S.ref.current);
              if (m === "last") v.reverse();
              else if (m === "prev" || m === "next") {
                m === "prev" && v.reverse();
                const S = v.indexOf(w.currentTarget);
                v = d.loop ? e3(v, S + 1) : v.slice(S + 1);
              }
              setTimeout(() => wb(v));
            }
          }),
          children:
            typeof i == "function"
              ? i({ isCurrentTabStop: f, hasTabStop: x != null })
              : i,
        }),
      })
    );
  });
xb.displayName = vb;
var q4 = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last",
};
function Z4(e, t) {
  return t !== "rtl"
    ? e
    : e === "ArrowLeft"
    ? "ArrowRight"
    : e === "ArrowRight"
    ? "ArrowLeft"
    : e;
}
function J4(e, t, n) {
  const r = Z4(e.key, n);
  if (
    !(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(r)) &&
    !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(r))
  )
    return q4[r];
}
function wb(e, t = !1) {
  const n = document.activeElement;
  for (const r of e)
    if (
      r === n ||
      (r.focus({ preventScroll: t }), document.activeElement !== n)
    )
      return;
}
function e3(e, t) {
  return e.map((n, r) => e[(t + r) % e.length]);
}
var t3 = yb,
  n3 = xb,
  sc = "Tabs",
  [r3, nD] = qr(sc, [gb]),
  bb = gb(),
  [s3, Uh] = r3(sc),
  Sb = y.forwardRef((e, t) => {
    const {
        __scopeTabs: n,
        value: r,
        onValueChange: s,
        defaultValue: o,
        orientation: i = "horizontal",
        dir: a,
        activationMode: l = "automatic",
        ...c
      } = e,
      d = Bh(a),
      [f, h] = $l({ prop: r, onChange: s, defaultProp: o ?? "", caller: sc });
    return u.jsx(s3, {
      scope: n,
      baseId: Cx(),
      value: f,
      onValueChange: h,
      orientation: i,
      dir: d,
      activationMode: l,
      children: u.jsx(he.div, { dir: d, "data-orientation": i, ...c, ref: t }),
    });
  });
Sb.displayName = sc;
var kb = "TabsList",
  Cb = y.forwardRef((e, t) => {
    const { __scopeTabs: n, loop: r = !0, ...s } = e,
      o = Uh(kb, n),
      i = bb(n);
    return u.jsx(t3, {
      asChild: !0,
      ...i,
      orientation: o.orientation,
      dir: o.dir,
      loop: r,
      children: u.jsx(he.div, {
        role: "tablist",
        "aria-orientation": o.orientation,
        ...s,
        ref: t,
      }),
    });
  });
Cb.displayName = kb;
var Tb = "TabsTrigger",
  Eb = y.forwardRef((e, t) => {
    const { __scopeTabs: n, value: r, disabled: s = !1, ...o } = e,
      i = Uh(Tb, n),
      a = bb(n),
      l = jb(i.baseId, r),
      c = Rb(i.baseId, r),
      d = r === i.value;
    return u.jsx(n3, {
      asChild: !0,
      ...a,
      focusable: !s,
      active: d,
      children: u.jsx(he.button, {
        type: "button",
        role: "tab",
        "aria-selected": d,
        "aria-controls": c,
        "data-state": d ? "active" : "inactive",
        "data-disabled": s ? "" : void 0,
        disabled: s,
        id: l,
        ...o,
        ref: t,
        onMouseDown: te(e.onMouseDown, (f) => {
          !s && f.button === 0 && f.ctrlKey === !1
            ? i.onValueChange(r)
            : f.preventDefault();
        }),
        onKeyDown: te(e.onKeyDown, (f) => {
          [" ", "Enter"].includes(f.key) && i.onValueChange(r);
        }),
        onFocus: te(e.onFocus, () => {
          const f = i.activationMode !== "manual";
          !d && !s && f && i.onValueChange(r);
        }),
      }),
    });
  });
Eb.displayName = Tb;
var Pb = "TabsContent",
  Nb = y.forwardRef((e, t) => {
    const { __scopeTabs: n, value: r, forceMount: s, children: o, ...i } = e,
      a = Uh(Pb, n),
      l = jb(a.baseId, r),
      c = Rb(a.baseId, r),
      d = r === a.value,
      f = y.useRef(d);
    return (
      y.useEffect(() => {
        const h = requestAnimationFrame(() => (f.current = !1));
        return () => cancelAnimationFrame(h);
      }, []),
      u.jsx(Bl, {
        present: s || d,
        children: ({ present: h }) =>
          u.jsx(he.div, {
            "data-state": d ? "active" : "inactive",
            "data-orientation": a.orientation,
            role: "tabpanel",
            "aria-labelledby": l,
            hidden: !h,
            id: c,
            tabIndex: 0,
            ...i,
            ref: t,
            style: { ...e.style, animationDuration: f.current ? "0s" : void 0 },
            children: h && o,
          }),
      })
    );
  });
Nb.displayName = Pb;
function jb(e, t) {
  return `${e}-trigger-${t}`;
}
function Rb(e, t) {
  return `${e}-content-${t}`;
}
var o3 = Sb,
  Ab = Cb,
  Mb = Eb,
  Db = Nb;
const i3 = o3,
  Ib = y.forwardRef(({ className: e, ...t }, n) =>
    u.jsx(Ab, {
      ref: n,
      className: Pt(
        "inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground",
        e
      ),
      ...t,
    })
  );
Ib.displayName = Ab.displayName;
const Er = y.forwardRef(({ className: e, ...t }, n) =>
  u.jsx(Mb, {
    ref: n,
    className: Pt(
      "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
      e
    ),
    ...t,
  })
);
Er.displayName = Mb.displayName;
const Pr = y.forwardRef(({ className: e, ...t }, n) =>
  u.jsx(Db, {
    ref: n,
    className: Pt(
      "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      e
    ),
    ...t,
  })
);
Pr.displayName = Db.displayName;
const uy = "/assets/kilroy-base-fOTk88C4.png",
  a3 = "/assets/hat-helmet-blue-BFAda9v1.png",
  l3 = "/assets/hat-mask-yellow-DqZs27rV.png",
  c3 = "/assets/hat-mask-black-CUIiHqT3.png",
  u3 = "/assets/hat-cowboy-BPtnr7Tg.png",
  d3 = "/assets/hat-cat-ears-DeGPOrtz.png",
  f3 = "/assets/hat-wig-pink-1GHD_-ZP.png",
  h3 = "/assets/hat-wig-rainbow-sa4G_y6M.png",
  p3 = "/assets/hat-santa-DR0FI7nO.png",
  m3 = "/assets/hat-helmet-camo-B6yCYtlJ.png",
  Lb = "/assets/hat-apple-DZ39R3yY.png",
  Ob = "/assets/hat-master-chief-C5YG0vjc.png",
  g3 = "/assets/hat-dont-tread-CFKvgJct.png",
  y3 = "/assets/glasses-green-BWbPzezJ.png",
  _b = "/assets/glasses-round-IL6cqUky.png",
  Fb = "/assets/glasses-eyepatch-RdLuglxg.png",
  v3 = "/assets/glasses-red-visor-CHI7aqZT.png",
  x3 = "/assets/glasses-tactical-CXhXJrRB.png",
  w3 = "/assets/glasses-vr-C5bYfduE.png",
  b3 = "/assets/glasses-pixel-Dk4bn1_o.png",
  S3 = "/assets/clothes-captcha-8QIsc1Mc.png",
  k3 = "/assets/clothes-collar-DNwbeN35.png",
  C3 = "/assets/clothes-press-OXbmuOH1.png",
  T3 = "/assets/clothes-rusty-wall-B_iAyZhS.png",
  E3 = "/assets/clothes-metal-wall-DJGaAHKQ.png",
  P3 = "/assets/clothes-cassette-RUYm0NWv.png",
  N3 = "/assets/clothes-brick-wall-4xvCqatX.png",
  Vb = "/assets/acc-shotgun-BAMrZ9-r.png",
  zb = "/assets/acc-sword-D04zRx-b.png",
  Bb = "/assets/acc-knife-CTnO9Gcz.png",
  $b = "/assets/acc-rifle-CbJSHfAy.png",
  Ub = "/assets/acc-gun-BlnQv5M6.png",
  Wb = "/assets/acc-sword2-Dak4NXxP.png",
  Hb = "/assets/acc-dual-swords-BP9sDPi5.png",
  Kb = "/assets/acc-binoculars-CmdL6qYR.png",
  Gb = "/assets/acc-harmonica-T_EYcYMn.png",
  Yb = "/assets/acc-hammer-C8rhLRHb.png",
  Qb = "/assets/acc-dual-guns-D23fnSKm.png",
  j3 = "/assets/bg-tank2-BSJ54Cse.png",
  R3 = "/assets/bg-western2-N4CmolZ8.png",
  A3 = "/assets/bg-kitchen2-D60Wji7L.png",
  M3 = "/assets/bg-bliss2-DqtkQEbB.jpg",
  D3 = "/assets/bg-planes2-KgOEG8lr.png",
  I3 = "/assets/bg-field-BN8ck5X2.png",
  L3 = "/assets/bg-forest-Bx-22Sk2.png",
  O3 = "/assets/bg-truck-CE_yqbl5.png",
  _3 = "/assets/bg-jeans-pocket-BfSNO4xe.png",
  F3 = "/assets/bg-party2-9XXUIo8D.png",
  Ud = "/assets/bg-waiter-BYsVTKYJ.png",
  V3 = "/assets/bg-model-ZEVzRU4o.png",
  ko = [
    { src: a3, name: "Blue Helmet" },
    { src: l3, name: "Yellow Mask" },
    { src: c3, name: "Black Mask" },
    { src: u3, name: "Cowboy Hat" },
    { src: d3, name: "Cat Ears" },
    { src: f3, name: "Pink Wig" },
    { src: h3, name: "Rainbow Wig" },
    { src: p3, name: "Santa Hat" },
    { src: m3, name: "Camo Helmet" },
    { src: Ob, name: "Master Chief" },
    { src: k3, name: "Collar" },
    { src: g3, name: "Don't Tread" },
  ],
  Co = [
    { src: _b, name: "Round Glasses" },
    { src: v3, name: "Red Visor" },
    { src: x3, name: "Tactical" },
    { src: w3, name: "VR Glasses" },
    { src: b3, name: "Pixel Thug" },
    { src: y3, name: "Green Glasses" },
  ],
  To = [
    { src: S3, name: "I'm Kilroy Sign" },
    { src: C3, name: "Press Mics" },
    { src: T3, name: "Rusty Wall" },
    { src: E3, name: "Metal Wall" },
    { src: P3, name: "Cassette" },
    { src: N3, name: "Brick Wall" },
  ],
  Eo = [
    { src: Vb, name: "Shotgun" },
    { src: zb, name: "Sword" },
    { src: Bb, name: "Knife" },
    { src: $b, name: "Rifle" },
    { src: Ub, name: "Gun" },
    { src: Wb, name: "Sword 2" },
    { src: Hb, name: "Dual Swords" },
    { src: Kb, name: "Binoculars" },
    { src: Gb, name: "Harmonica" },
    { src: Yb, name: "Hammer" },
    { src: Qb, name: "Dual Guns" },
    { src: Lb, name: "Apple" },
    { src: Fb, name: "Eye Patch" },
  ],
  dy = [
    { src: j3, name: "Tank" },
    { src: R3, name: "Western" },
    { src: A3, name: "Kitchen" },
    { src: M3, name: "Bliss" },
    { src: D3, name: "Planes" },
    { src: I3, name: "Field" },
    { src: L3, name: "Forest" },
    { src: O3, name: "Truck" },
    { src: F3, name: "Party" },
  ],
  kl = [
    {
      src: _3,
      name: "Jeans Pocket",
      basePosition: { x: 52, y: 50, scale: 100 },
    },
    { src: Ud, name: "Waiter", basePosition: { x: 50, y: 50, scale: 100 } },
    { src: V3, name: "Model", basePosition: { x: 50, y: 50, scale: 100 } },
  ],
  au = (e) => (e ? kl.some((t) => t.src === e) : !1),
  z3 = (e) => {
    if (!e) return null;
    const t = kl.find((n) => n.src === e);
    return (t == null ? void 0 : t.basePosition) || null;
  },
  be = 1920,
  B3 = () => {
    const [e, t] = y.useState([]),
      [n, r] = y.useState(null),
      [s, o] = y.useState(!1),
      [i, a] = y.useState(!1),
      [l, c] = y.useState(null),
      [d, f] = y.useState(1),
      p = y.useCallback(() => {
        const k = z3(n);
        return k
          ? { x: k.x, y: k.y, scale: k.scale }
          : { x: 52, y: 59, scale: 100 };
      }, [n])(),
      b = p.scale,
      x = y.useRef(null),
      w = y.useRef(null),
      m = y.useRef(null),
      g = y.useRef(new Map()),
      v = y.useRef({ id: null, offsetX: 0, offsetY: 0, lastX: 0, lastY: 0 });
    y.useEffect(() => {
      const k = new Image();
      (k.src = uy),
        (k.onload = () => {
          m.current = k;
        });
    }, []);
    const S = y.useCallback(
        (k) =>
          k === zb
            ? { x: 54, y: 63, scale: 150 }
            : k === Wb
            ? { x: 50, y: 58, scale: 150 }
            : k === Hb
            ? { x: 51, y: 52, scale: 150 }
            : k === Bb
            ? { x: 43, y: 64, scale: 150 }
            : k === Qb
            ? { x: 52, y: 55, scale: 150 }
            : k === Vb
            ? { x: 57, y: 59, scale: 150 }
            : k === Ub
            ? { x: 50, y: 57, scale: 150 }
            : k === Lb
            ? { x: 44, y: 59, scale: 150 }
            : k === Gb || k === Yb
            ? { x: 44, y: 58, scale: 150 }
            : k === $b
            ? { x: 48, y: 56, scale: 150 }
            : k === Kb
            ? { x: 61, y: 60, scale: 150 }
            : k === Fb
            ? { x: 59, y: 58, scale: 150 }
            : k === _b
            ? { x: 51, y: 58, scale: 150 }
            : null,
        []
      ),
      T = y.useCallback(
        (k, C) => {
          if (C) {
            const P = S(C);
            if (P) {
              if (au(n)) {
                const A = n === Ud;
                if (k === "hat") return { ...P, x: A ? 49 : 52, y: 51 };
                if (k === "glasses")
                  return { ...P, x: A ? 49 : 52, y: A ? 49 : 47 };
              }
              return P;
            }
          }
          if (au(n)) {
            const P = n === Ud;
            switch (k) {
              case "hat":
                return P
                  ? { x: 49, y: 51, scale: 150 }
                  : { x: 52, y: 51, scale: 150 };
              case "glasses":
                return P
                  ? { x: 49, y: 49, scale: 150 }
                  : { x: 52, y: 47, scale: 150 };
              case "clothes":
                return { x: 50, y: 50, scale: 100 };
              case "accessory":
                return { x: 47, y: 52, scale: 150 };
              default:
                return { x: 50, y: 50, scale: 100 };
            }
          }
          switch (k) {
            case "hat":
              return { x: 52, y: 59, scale: 150 };
            case "glasses":
              return { x: 52, y: 57, scale: 150 };
            case "clothes":
              return { x: 50, y: 59, scale: 100 };
            case "accessory":
              return { x: 47, y: 60, scale: 150 };
            default:
              return { x: 50, y: 50, scale: 100 };
          }
        },
        [S, n]
      ),
      E = y.useCallback(
        (k, C, P) => {
          const A = T(P, k),
            O = {
              id: `${P}-${Date.now()}-${Math.random()
                .toString(36)
                .substr(2, 9)}`,
              src: k,
              name: C,
              category: P,
              x: A.x,
              y: A.y,
              scale: A.scale,
              zIndex: d,
            };
          f((U) => U + 1), t((U) => [...U.filter(($) => $.category !== P), O]);
        },
        [d, T]
      ),
      N = y.useCallback(
        (k) => {
          t((C) => C.filter((P) => P.id !== k)), l === k && c(null);
        },
        [l]
      ),
      j = y.useCallback((k, C) => {
        t((P) => P.map((A) => (A.id === k ? { ...A, ...C } : A)));
      }, []),
      I = y.useCallback(() => {
        t([]), c(null), r(null), f(1);
      }, []),
      D = y.useCallback(
        (k, C) => {
          k.preventDefault(), k.stopPropagation();
          const P = e.find(($) => $.id === C);
          if (!P || !w.current) return;
          c(C);
          const A = w.current.getBoundingClientRect(),
            O = (P.x / 100) * A.width,
            U = (P.y / 100) * A.height;
          (v.current = {
            id: C,
            offsetX: k.clientX - A.left - O,
            offsetY: k.clientY - A.top - U,
            lastX: P.x,
            lastY: P.y,
          }),
            t(($) => $.map((X) => (X.id === C ? { ...X, zIndex: d } : X))),
            f(($) => $ + 1);
          const L = g.current.get(C);
          L && L.setPointerCapture(k.pointerId);
        },
        [e, d]
      ),
      B = y.useCallback((k) => {
        if (!v.current.id || !w.current) return;
        const C = g.current.get(v.current.id);
        if (!C) return;
        const P = w.current.getBoundingClientRect(),
          A = Math.max(
            0,
            Math.min(
              100,
              ((k.clientX - P.left - v.current.offsetX) / P.width) * 100
            )
          ),
          O = Math.max(
            0,
            Math.min(
              100,
              ((k.clientY - P.top - v.current.offsetY) / P.height) * 100
            )
          );
        (C.style.left = `${A}%`),
          (C.style.top = `${O}%`),
          (v.current.lastX = A),
          (v.current.lastY = O);
      }, []),
      z = y.useCallback(
        (k) => {
          if (v.current.id) {
            const C = g.current.get(v.current.id);
            C &&
              (C.releasePointerCapture(k.pointerId),
              j(v.current.id, { x: v.current.lastX, y: v.current.lastY }));
          }
          v.current.id = null;
        },
        [j]
      ),
      H = y.useCallback((k) => {
        (k.target === k.currentTarget ||
          k.target.classList.contains("preview-canvas")) &&
          c(null);
      }, []),
      F = y.useCallback(() => {
        c(null);
        const k = [...dy, ...kl];
        if (k.length > 0) {
          const O = k[Math.floor(Math.random() * k.length)];
          if ((r(O.src), au(O.src))) {
            t([]), f(1);
            return;
          }
        }
        let C = 1;
        const P = [];
        if (ko.length > 0) {
          const O = ko[Math.floor(Math.random() * ko.length)];
          P.push({
            id: `hat-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            src: O.src,
            name: O.name,
            category: "hat",
            x: 52,
            y: 59,
            scale: 150,
            zIndex: C++,
          });
        }
        if (To.length > 0) {
          const O = To[Math.floor(Math.random() * To.length)];
          P.push({
            id: `clothes-${Date.now()}-${Math.random()
              .toString(36)
              .substr(2, 9)}`,
            src: O.src,
            name: O.name,
            category: "clothes",
            x: 50,
            y: 59,
            scale: 100,
            zIndex: C++,
          });
        }
        if (Eo.length > 0) {
          const O = Eo[Math.floor(Math.random() * Eo.length)],
            U = S(O.src) || { x: 47, y: 60, scale: 150 };
          P.push({
            id: `accessory-${Date.now()}-${Math.random()
              .toString(36)
              .substr(2, 9)}`,
            src: O.src,
            name: O.name,
            category: "accessory",
            x: U.x,
            y: U.y,
            scale: U.scale,
            zIndex: C++,
          });
        }
        const A = P.some((O) => O.category === "hat" && O.src === Ob);
        if (Co.length > 0 && Math.random() > 0.5 && !A) {
          const O = Co[Math.floor(Math.random() * Co.length)],
            U = S(O.src) || { x: 52, y: 58, scale: 150 };
          P.push({
            id: `glasses-${Date.now()}-${Math.random()
              .toString(36)
              .substr(2, 9)}`,
            src: O.src,
            name: O.name,
            category: "glasses",
            x: U.x,
            y: U.y,
            scale: U.scale,
            zIndex: C++,
          });
        }
        t(P), f(C);
      }, [S]),
      K = y.useCallback(async () => {
        if (!x.current) return;
        const k = x.current,
          C = k.getContext("2d");
        if (!C) return;
        if (((k.width = be), (k.height = be), C.clearRect(0, 0, be, be), n)) {
          const L = new Image();
          (L.crossOrigin = "anonymous"),
            await new Promise(($) => {
              (L.onload = () => {
                C.drawImage(L, 0, 0, be, be), $();
              }),
                (L.onerror = () => $()),
                (L.src = n);
            });
        } else (C.fillStyle = "#1a1a1a"), C.fillRect(0, 0, be, be);
        const P = e
          .filter((L) => L.category === "clothes" || L.category === "accessory")
          .sort((L, $) => L.zIndex - $.zIndex);
        for (const L of P) {
          const $ = new Image();
          ($.crossOrigin = "anonymous"),
            await new Promise((X) => {
              ($.onload = () => {
                const ne =
                    (L.scale / 100) *
                    be *
                    (L.category === "accessory" ? 0.5 : 1),
                  Z = (L.x / 100) * be - ne / 2,
                  Je = (L.y / 100) * be - ne / 2;
                C.drawImage($, Z, Je, ne, ne), X();
              }),
                ($.onerror = () => X()),
                ($.src = L.src);
            });
        }
        if (m.current) {
          const L = be * (b / 100),
            $ = (p.x / 100) * be - L / 2,
            X = (p.y / 100) * be - L / 2;
          C.drawImage(m.current, $, X, L, L);
        }
        const A = e
          .filter((L) => L.category === "hat")
          .sort((L, $) => L.zIndex - $.zIndex);
        for (const L of A) {
          const $ = new Image();
          ($.crossOrigin = "anonymous"),
            await new Promise((X) => {
              ($.onload = () => {
                const ne = (L.scale / 100) * be * 0.65,
                  Z = (L.x / 100) * be - ne / 2,
                  Je = (L.y / 100) * be - ne / 2;
                C.drawImage($, Z, Je, ne, ne), X();
              }),
                ($.onerror = () => X()),
                ($.src = L.src);
            });
        }
        const O = e
          .filter((L) => L.category === "glasses")
          .sort((L, $) => L.zIndex - $.zIndex);
        for (const L of O) {
          const $ = new Image();
          ($.crossOrigin = "anonymous"),
            await new Promise((X) => {
              ($.onload = () => {
                const ne = (L.scale / 100) * be * 0.5,
                  Z = (L.x / 100) * be - ne / 2,
                  Je = (L.y / 100) * be - ne / 2;
                C.drawImage($, Z, Je, ne, ne), X();
              }),
                ($.onerror = () => X()),
                ($.src = L.src);
            });
        }
        const U = document.createElement("a");
        (U.download = `kilroy-pfp-${Date.now()}.png`),
          (U.href = k.toDataURL("image/png")),
          U.click(),
          Cr.success("Image downloaded!");
      }, [e, n]),
      R = e.find((k) => k.id === l);
    return u.jsxs(J.div, {
      initial: { opacity: 0, y: 30 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.6 },
      className: "mt-16",
      children: [
        u.jsxs("div", {
          className: "text-center mb-8",
          children: [
            u.jsx("h2", {
              className:
                "font-stencil text-3xl md:text-4xl text-primary text-shadow-war mb-2",
              children: "PFP ASSET GENERATOR",
            }),
            u.jsx("p", {
              className: "text-muted-foreground",
              children:
                "Create your custom Kilroy with accessories and backgrounds",
            }),
          ],
        }),
        u.jsxs("div", {
          className: "grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto",
          children: [
            u.jsxs(J.div, {
              initial: { opacity: 0, x: -30 },
              animate: { opacity: 1, x: 0 },
              transition: { duration: 0.6, delay: 0.2 },
              className: "war-card rounded-lg p-6",
              children: [
                u.jsxs("div", {
                  className: "flex items-center justify-between mb-4",
                  children: [
                    u.jsxs("h3", {
                      className:
                        "font-stencil text-xl text-primary flex items-center gap-2",
                      children: [
                        u.jsx(vs, { className: "w-5 h-5" }),
                        "PREVIEW",
                      ],
                    }),
                    u.jsxs("div", {
                      className: "flex gap-2",
                      children: [
                        u.jsxs($t, {
                          onClick: F,
                          variant: "outline",
                          size: "sm",
                          disabled: s,
                          className: "border-primary/30 hover:bg-primary/10",
                          children: [
                            u.jsx(LC, {
                              className: `w-4 h-4 mr-1 ${
                                i ? "animate-spin" : ""
                              }`,
                            }),
                            "Random",
                          ],
                        }),
                        u.jsx($t, {
                          onClick: I,
                          variant: "outline",
                          size: "sm",
                          className:
                            "border-destructive/30 hover:bg-destructive/10 text-destructive",
                          children: u.jsx(pm, { className: "w-4 h-4" }),
                        }),
                      ],
                    }),
                  ],
                }),
                u.jsxs("div", {
                  ref: w,
                  className:
                    "relative w-full aspect-square rounded-lg overflow-hidden bg-muted/30 preview-canvas",
                  onClick: H,
                  style: { touchAction: "none" },
                  children: [
                    n
                      ? u.jsx("img", {
                          src: n,
                          alt: "Background",
                          className:
                            "absolute inset-0 w-full h-full object-cover",
                        })
                      : u.jsx("div", {
                          className:
                            "absolute inset-0 bg-gradient-to-b from-muted/50 to-muted",
                        }),
                    u.jsx(Wn, {
                      children: e
                        .filter(
                          (k) =>
                            k.category === "clothes" ||
                            k.category === "accessory"
                        )
                        .map((k) =>
                          u.jsx(
                            "div",
                            {
                              ref: (C) => {
                                C
                                  ? g.current.set(k.id, C)
                                  : g.current.delete(k.id);
                              },
                              className: "absolute cursor-move select-none",
                              style: {
                                left: `${k.x}%`,
                                top: `${k.y}%`,
                                transform: "translate(-50%, -50%)",
                                zIndex: k.category === "accessory" ? 2 : 1,
                                width: `${
                                  k.category === "accessory"
                                    ? k.scale * 0.5
                                    : k.scale
                                }%`,
                                touchAction: "none",
                              },
                              onPointerDown: (C) => D(C, k.id),
                              onPointerMove: B,
                              onPointerUp: z,
                              onPointerCancel: () => {
                                v.current.id = null;
                              },
                              children: u.jsx("img", {
                                src: k.src,
                                alt: k.name,
                                className:
                                  "w-full h-auto pointer-events-none select-none",
                                draggable: !1,
                              }),
                            },
                            k.id
                          )
                        ),
                    }),
                    u.jsx("div", {
                      className: "absolute select-none pointer-events-none",
                      style: {
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                        transform: "translate(-50%, -50%)",
                        zIndex: 5,
                        width: `${b}%`,
                      },
                      children: u.jsx("img", {
                        src: uy,
                        alt: "Kilroy Base",
                        className:
                          "w-full h-auto object-contain pointer-events-none select-none",
                        draggable: !1,
                      }),
                    }),
                    u.jsx(Wn, {
                      children: e
                        .filter((k) => k.category === "hat")
                        .map((k) =>
                          u.jsx(
                            "div",
                            {
                              ref: (C) => {
                                C
                                  ? g.current.set(k.id, C)
                                  : g.current.delete(k.id);
                              },
                              className: "absolute cursor-move select-none",
                              style: {
                                left: `${k.x}%`,
                                top: `${k.y}%`,
                                transform: "translate(-50%, -50%)",
                                zIndex: k.zIndex + 10,
                                width: `${k.scale * 0.65}%`,
                                touchAction: "none",
                              },
                              onPointerDown: (C) => D(C, k.id),
                              onPointerMove: B,
                              onPointerUp: z,
                              onPointerCancel: () => {
                                v.current.id = null;
                              },
                              children: u.jsx("img", {
                                src: k.src,
                                alt: k.name,
                                className:
                                  "w-full h-auto pointer-events-none select-none",
                                draggable: !1,
                              }),
                            },
                            k.id
                          )
                        ),
                    }),
                    u.jsx(Wn, {
                      children: e
                        .filter((k) => k.category === "glasses")
                        .map((k) =>
                          u.jsx(
                            "div",
                            {
                              ref: (C) => {
                                C
                                  ? g.current.set(k.id, C)
                                  : g.current.delete(k.id);
                              },
                              className: "absolute cursor-move select-none",
                              style: {
                                left: `${k.x}%`,
                                top: `${k.y}%`,
                                transform: "translate(-50%, -50%)",
                                zIndex: k.zIndex + 15,
                                width: `${k.scale * 0.5}%`,
                                touchAction: "none",
                              },
                              onPointerDown: (C) => D(C, k.id),
                              onPointerMove: B,
                              onPointerUp: z,
                              onPointerCancel: () => {
                                v.current.id = null;
                              },
                              children: u.jsx("img", {
                                src: k.src,
                                alt: k.name,
                                className:
                                  "w-full h-auto pointer-events-none select-none",
                                draggable: !1,
                              }),
                            },
                            k.id
                          )
                        ),
                    }),
                    u.jsx(Wn, {
                      children:
                        i &&
                        u.jsx(J.div, {
                          initial: { opacity: 0 },
                          animate: { opacity: 1 },
                          exit: { opacity: 0 },
                          className:
                            "absolute inset-0 bg-background/50 backdrop-blur-sm flex items-center justify-center z-50",
                          children: u.jsx(J.div, {
                            animate: { rotate: 360 },
                            transition: {
                              duration: 0.5,
                              repeat: 1 / 0,
                              ease: "linear",
                            },
                            children: u.jsx(id, {
                              className: "w-12 h-12 text-primary",
                            }),
                          }),
                        }),
                    }),
                  ],
                }),
                u.jsx(Wn, {
                  children:
                    R &&
                    u.jsxs(J.div, {
                      initial: { opacity: 0, y: 10 },
                      animate: { opacity: 1, y: 0 },
                      exit: { opacity: 0, y: 10 },
                      className:
                        "mt-4 p-4 bg-muted/20 rounded-lg border border-khaki/20",
                      children: [
                        u.jsxs("div", {
                          className: "flex items-center justify-between mb-3",
                          children: [
                            u.jsxs("span", {
                              className:
                                "text-sm font-medium text-foreground flex items-center gap-2",
                              children: [
                                u.jsx(od, { className: "w-4 h-4" }),
                                R.name,
                              ],
                            }),
                            u.jsx($t, {
                              onClick: () => N(R.id),
                              variant: "ghost",
                              size: "sm",
                              className:
                                "text-destructive hover:bg-destructive/10",
                              children: u.jsx(pm, { className: "w-4 h-4" }),
                            }),
                          ],
                        }),
                        u.jsxs("div", {
                          className: "space-y-3",
                          children: [
                            u.jsxs("div", {
                              className: "space-y-1",
                              children: [
                                u.jsxs("label", {
                                  className:
                                    "text-xs text-muted-foreground flex items-center justify-between",
                                  children: [
                                    u.jsx("span", { children: "Position X" }),
                                    u.jsx("span", {
                                      className: "font-mono",
                                      children: Math.round(R.x),
                                    }),
                                  ],
                                }),
                                u.jsx(Jn, {
                                  value: [R.x],
                                  onValueChange: ([k]) => j(R.id, { x: k }),
                                  min: 0,
                                  max: 100,
                                  step: 1,
                                  className: "w-full",
                                }),
                              ],
                            }),
                            u.jsxs("div", {
                              className: "space-y-1",
                              children: [
                                u.jsxs("label", {
                                  className:
                                    "text-xs text-muted-foreground flex items-center justify-between",
                                  children: [
                                    u.jsx("span", { children: "Position Y" }),
                                    u.jsx("span", {
                                      className: "font-mono",
                                      children: Math.round(R.y),
                                    }),
                                  ],
                                }),
                                u.jsx(Jn, {
                                  value: [R.y],
                                  onValueChange: ([k]) => j(R.id, { y: k }),
                                  min: 0,
                                  max: 100,
                                  step: 1,
                                  className: "w-full",
                                }),
                              ],
                            }),
                            u.jsxs("div", {
                              className: "space-y-1",
                              children: [
                                u.jsxs("label", {
                                  className:
                                    "text-xs text-muted-foreground flex items-center justify-between",
                                  children: [
                                    u.jsxs("span", {
                                      className: "flex items-center gap-1",
                                      children: [
                                        u.jsx(hx, { className: "w-3 h-3" }),
                                        " Size",
                                      ],
                                    }),
                                    u.jsxs("span", {
                                      className: "font-mono",
                                      children: [Math.round(R.scale), "%"],
                                    }),
                                  ],
                                }),
                                u.jsx(Jn, {
                                  value: [R.scale],
                                  onValueChange: ([k]) => j(R.id, { scale: k }),
                                  min: 20,
                                  max: 200,
                                  step: 5,
                                  className: "w-full",
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                }),
                u.jsx("div", {
                  className: "mt-4",
                  children: u.jsxs($t, {
                    onClick: K,
                    className: "w-full military-button",
                    children: [
                      u.jsx(dx, { className: "w-4 h-4 mr-2" }),
                      "Download PFP",
                    ],
                  }),
                }),
              ],
            }),
            u.jsxs(J.div, {
              initial: { opacity: 0, x: 30 },
              animate: { opacity: 1, x: 0 },
              transition: { duration: 0.6, delay: 0.4 },
              className: "war-card rounded-lg p-6",
              children: [
                u.jsxs("h3", {
                  className:
                    "font-stencil text-xl text-primary mb-4 flex items-center gap-2",
                  children: [u.jsx(vs, { className: "w-5 h-5" }), "CUSTOMIZE"],
                }),
                u.jsxs(i3, {
                  defaultValue: "background",
                  className: "w-full",
                  children: [
                    u.jsxs(Ib, {
                      className: "grid w-full grid-cols-6 mb-4",
                      children: [
                        u.jsx(Er, {
                          value: "background",
                          className: "text-xs",
                          children: "BG",
                        }),
                        u.jsx(Er, {
                          value: "special-bg",
                          className: "text-xs",
                          children: "Special",
                        }),
                        u.jsx(Er, {
                          value: "hat",
                          className: "text-xs",
                          children: "Hat",
                        }),
                        u.jsx(Er, {
                          value: "glasses",
                          className: "text-xs",
                          children: "Glasses",
                        }),
                        u.jsx(Er, {
                          value: "clothes",
                          className: "text-xs",
                          children: "Wall",
                        }),
                        u.jsx(Er, {
                          value: "accessory",
                          className: "text-xs",
                          children: "Acc",
                        }),
                      ],
                    }),
                    u.jsx(Pr, {
                      value: "background",
                      className: "mt-0",
                      children: u.jsxs("div", {
                        className:
                          "grid grid-cols-3 gap-3 max-h-[400px] overflow-y-auto p-1",
                        children: [
                          u.jsx(J.button, {
                            whileHover: { scale: 1.05 },
                            whileTap: { scale: 0.95 },
                            onClick: () => r(null),
                            className: `aspect-square rounded-lg border-2 transition-all overflow-hidden bg-muted/30 flex items-center justify-center ${
                              n
                                ? "border-khaki/30 hover:border-primary/50"
                                : "border-primary"
                            }`,
                            children: u.jsx("span", {
                              className: "text-xs text-muted-foreground",
                              children: "None",
                            }),
                          }),
                          dy.map((k, C) =>
                            u.jsx(
                              J.button,
                              {
                                whileHover: { scale: 1.05 },
                                whileTap: { scale: 0.95 },
                                onClick: () => r(k.src),
                                className: `aspect-square rounded-lg border-2 transition-all overflow-hidden ${
                                  n === k.src
                                    ? "border-primary"
                                    : "border-khaki/30 hover:border-primary/50"
                                }`,
                                children: u.jsx("img", {
                                  src: k.src,
                                  alt: k.name,
                                  className: "w-full h-full object-cover",
                                }),
                              },
                              C
                            )
                          ),
                        ],
                      }),
                    }),
                    u.jsx(Pr, {
                      value: "special-bg",
                      className: "mt-0",
                      children: u.jsxs("div", {
                        className:
                          "grid grid-cols-3 gap-3 max-h-[400px] overflow-y-auto p-1",
                        children: [
                          u.jsx(J.button, {
                            whileHover: { scale: 1.05 },
                            whileTap: { scale: 0.95 },
                            onClick: () => r(null),
                            className: `aspect-square rounded-lg border-2 transition-all overflow-hidden bg-muted/30 flex items-center justify-center ${
                              n
                                ? "border-khaki/30 hover:border-primary/50"
                                : "border-primary"
                            }`,
                            children: u.jsx("span", {
                              className: "text-xs text-muted-foreground",
                              children: "None",
                            }),
                          }),
                          kl.map((k, C) =>
                            u.jsx(
                              J.button,
                              {
                                whileHover: { scale: 1.05 },
                                whileTap: { scale: 0.95 },
                                onClick: () => {
                                  r(k.src), t([]), c(null);
                                },
                                className: `aspect-square rounded-lg border-2 transition-all overflow-hidden ${
                                  n === k.src
                                    ? "border-primary"
                                    : "border-khaki/30 hover:border-primary/50"
                                }`,
                                children: u.jsx("img", {
                                  src: k.src,
                                  alt: k.name,
                                  className: "w-full h-full object-cover",
                                }),
                              },
                              C
                            )
                          ),
                        ],
                      }),
                    }),
                    u.jsx(Pr, {
                      value: "hat",
                      className: "mt-0",
                      children: u.jsx("div", {
                        className:
                          "grid grid-cols-3 gap-3 max-h-[400px] overflow-y-auto p-1",
                        children:
                          ko.length > 0
                            ? ko.map((k, C) =>
                                u.jsx(
                                  J.button,
                                  {
                                    whileHover: { scale: 1.05 },
                                    whileTap: { scale: 0.95 },
                                    onClick: () => E(k.src, k.name, "hat"),
                                    className:
                                      "aspect-square rounded-lg border-2 border-khaki/30 hover:border-primary/50 transition-all overflow-hidden bg-muted/30",
                                    children: u.jsx("img", {
                                      src: k.src,
                                      alt: k.name,
                                      className:
                                        "w-full h-full object-contain p-2",
                                    }),
                                  },
                                  C
                                )
                              )
                            : u.jsxs("div", {
                                className:
                                  "col-span-3 text-center py-8 text-muted-foreground",
                                children: [
                                  u.jsx("p", {
                                    children: "No hats available yet",
                                  }),
                                  u.jsx("p", {
                                    className: "text-xs mt-1",
                                    children: "Coming soon!",
                                  }),
                                ],
                              }),
                      }),
                    }),
                    u.jsx(Pr, {
                      value: "glasses",
                      className: "mt-0",
                      children: u.jsx("div", {
                        className:
                          "grid grid-cols-3 gap-3 max-h-[400px] overflow-y-auto p-1",
                        children:
                          Co.length > 0
                            ? Co.map((k, C) =>
                                u.jsx(
                                  J.button,
                                  {
                                    whileHover: { scale: 1.05 },
                                    whileTap: { scale: 0.95 },
                                    onClick: () => E(k.src, k.name, "glasses"),
                                    className:
                                      "aspect-square rounded-lg border-2 border-khaki/30 hover:border-primary/50 transition-all overflow-hidden bg-muted/30",
                                    children: u.jsx("img", {
                                      src: k.src,
                                      alt: k.name,
                                      className:
                                        "w-full h-full object-contain p-2",
                                    }),
                                  },
                                  C
                                )
                              )
                            : u.jsxs("div", {
                                className:
                                  "col-span-3 text-center py-8 text-muted-foreground",
                                children: [
                                  u.jsx("p", {
                                    children: "No glasses available yet",
                                  }),
                                  u.jsx("p", {
                                    className: "text-xs mt-1",
                                    children: "Coming soon!",
                                  }),
                                ],
                              }),
                      }),
                    }),
                    u.jsx(Pr, {
                      value: "clothes",
                      className: "mt-0",
                      children: u.jsx("div", {
                        className:
                          "grid grid-cols-3 gap-3 max-h-[400px] overflow-y-auto p-1",
                        children:
                          To.length > 0
                            ? To.map((k, C) =>
                                u.jsx(
                                  J.button,
                                  {
                                    whileHover: { scale: 1.05 },
                                    whileTap: { scale: 0.95 },
                                    onClick: () => E(k.src, k.name, "clothes"),
                                    className:
                                      "aspect-square rounded-lg border-2 border-khaki/30 hover:border-primary/50 transition-all overflow-hidden bg-muted/30",
                                    children: u.jsx("img", {
                                      src: k.src,
                                      alt: k.name,
                                      className:
                                        "w-full h-full object-contain p-2",
                                    }),
                                  },
                                  C
                                )
                              )
                            : u.jsxs("div", {
                                className:
                                  "col-span-3 text-center py-8 text-muted-foreground",
                                children: [
                                  u.jsx("p", {
                                    children: "No clothes available yet",
                                  }),
                                  u.jsx("p", {
                                    className: "text-xs mt-1",
                                    children: "Coming soon!",
                                  }),
                                ],
                              }),
                      }),
                    }),
                    u.jsx(Pr, {
                      value: "accessory",
                      className: "mt-0",
                      children: u.jsx("div", {
                        className:
                          "grid grid-cols-3 gap-3 max-h-[400px] overflow-y-auto p-1",
                        children:
                          Eo.length > 0
                            ? Eo.map((k, C) =>
                                u.jsx(
                                  J.button,
                                  {
                                    whileHover: { scale: 1.05 },
                                    whileTap: { scale: 0.95 },
                                    onClick: () =>
                                      E(k.src, k.name, "accessory"),
                                    className:
                                      "aspect-square rounded-lg border-2 border-khaki/30 hover:border-primary/50 transition-all overflow-hidden bg-muted/30",
                                    children: u.jsx("img", {
                                      src: k.src,
                                      alt: k.name,
                                      className:
                                        "w-full h-full object-contain p-2",
                                    }),
                                  },
                                  C
                                )
                              )
                            : u.jsxs("div", {
                                className:
                                  "col-span-3 text-center py-8 text-muted-foreground",
                                children: [
                                  u.jsx("p", {
                                    children: "No accessories available yet",
                                  }),
                                  u.jsx("p", {
                                    className: "text-xs mt-1",
                                    children: "Coming soon!",
                                  }),
                                ],
                              }),
                      }),
                    }),
                  ],
                }),
                u.jsxs("div", {
                  className:
                    "mt-6 p-4 bg-muted/20 rounded-lg border border-khaki/20",
                  children: [
                    u.jsx("h4", {
                      className: "font-stencil text-sm text-primary mb-2",
                      children: "HOW TO USE",
                    }),
                    u.jsxs("ul", {
                      className: "text-xs text-muted-foreground space-y-1",
                      children: [
                        u.jsx("li", {
                          children:
                            "• Add accessories from Hat, Clothes, or Accessory tabs",
                        }),
                        u.jsx("li", {
                          children: "• Drag accessories to reposition them",
                        }),
                        u.jsx("li", {
                          children: "• Click an accessory to resize it",
                        }),
                        u.jsx("li", {
                          children: '• Click "Random" for a quick random PFP',
                        }),
                        u.jsx("li", {
                          children: "• Download your creation when ready!",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        u.jsx("canvas", { ref: x, className: "hidden", width: be, height: be }),
      ],
    });
  },
  $3 = "/assets/kilroy-overlay-new-B39Fvgv7.png",
  U3 = () => {
    const [e, t] = y.useState(null),
      [n, r] = y.useState(null),
      [s, o] = y.useState(!1),
      [i, a] = y.useState(!1),
      [l, c] = y.useState({ x: 50, y: 50, scale: 25, rotation: 0 }),
      [d, f] = y.useState(!1),
      [h, p] = y.useState(null),
      b = y.useRef(null),
      x = y.useRef(null),
      w = y.useRef(null),
      m = y.useRef(null),
      g = (R) => {
        var C;
        const k = (C = R.target.files) == null ? void 0 : C[0];
        if (k) {
          if (!k.type.startsWith("image/")) {
            Cr.error("Please upload an image file");
            return;
          }
          const P = new FileReader();
          (P.onload = (A) => {
            var O;
            t((O = A.target) == null ? void 0 : O.result),
              r(null),
              a(!1),
              p(null),
              Cr.success("Image uploaded successfully!");
          }),
            P.readAsDataURL(k);
        }
      },
      v = (R, k, C) => {
        const P = R.getImageData(0, 0, k, C),
          A = P.data;
        for (let O = 0; O < A.length; O += 4) {
          const U = A[O],
            L = A[O + 1],
            $ = A[O + 2];
          U < 30 && L < 30 && $ < 30 && (A[O + 3] = 0);
        }
        R.putImageData(P, 0, 0);
      },
      S = y.useCallback(async () => {
        if (!e) return null;
        const R = new Image();
        (R.crossOrigin = "anonymous"),
          await new Promise((A, O) => {
            (R.onload = () => A()), (R.onerror = O), (R.src = e);
          });
        const k = new Image();
        (k.crossOrigin = "anonymous"),
          await new Promise((A, O) => {
            (k.onload = () => A()), (k.onerror = O), (k.src = $3);
          });
        const C = document.createElement("canvas"),
          P = C.getContext("2d");
        return P
          ? ((C.width = k.width),
            (C.height = k.height),
            P.drawImage(k, 0, 0),
            v(P, C.width, C.height),
            { userImg: R, kilroyCanvas: C })
          : null;
      }, [e]),
      T = y.useCallback(
        (R) => {
          if (!h || !x.current) return;
          const k = x.current,
            C = k.getContext("2d");
          if (!C) return;
          const { userImg: P, kilroyCanvas: A } = h;
          (k.width = P.width), (k.height = P.height), C.drawImage(P, 0, 0);
          const O = Math.min(k.width, k.height),
            U = A.width * (R.scale / 100) * (O / 400),
            L = A.height * (R.scale / 100) * (O / 400),
            $ = (R.x / 100) * k.width - U / 2,
            X = (R.y / 100) * k.height - L / 2;
          C.save(),
            C.translate($ + U / 2, X + L / 2),
            C.rotate(R.rotation * (Math.PI / 180)),
            C.drawImage(A, -U / 2, -L / 2, U, L),
            C.restore();
        },
        [h]
      );
    y.useEffect(() => {
      i && h && T(l);
    }, [l, i, h, T]);
    const E = y.useCallback(
        async (R = !1) => {
          if (!(!e || !b.current)) {
            o(!0);
            try {
              const k = b.current,
                C = k.getContext("2d");
              if (!C) return;
              let P = h;
              if (!P) {
                if (((P = await S()), !P)) return;
                p(P);
              }
              const { userImg: A, kilroyCanvas: O } = P;
              (k.width = A.width), (k.height = A.height), C.drawImage(A, 0, 0);
              const U = Math.min(k.width, k.height);
              let L;
              if (R) L = l;
              else {
                const Nt = [
                    {
                      name: "bottom-center",
                      x: 50,
                      y: 92,
                      size: 22,
                      rotation: 0,
                    },
                    {
                      name: "bottom-left",
                      x: 20,
                      y: 92,
                      size: 18,
                      rotation: 5,
                    },
                    {
                      name: "bottom-right",
                      x: 80,
                      y: 92,
                      size: 18,
                      rotation: -5,
                    },
                    {
                      name: "top-center",
                      x: 50,
                      y: 8,
                      size: 20,
                      rotation: 180,
                    },
                    { name: "top-left", x: 25, y: 8, size: 16, rotation: 170 },
                    {
                      name: "top-right",
                      x: 75,
                      y: 8,
                      size: 16,
                      rotation: -170,
                    },
                    {
                      name: "left-middle",
                      x: 8,
                      y: 50,
                      size: 18,
                      rotation: 90,
                    },
                    {
                      name: "right-middle",
                      x: 92,
                      y: 50,
                      size: 18,
                      rotation: -90,
                    },
                    {
                      name: "corner-bottom-left",
                      x: 10,
                      y: 90,
                      size: 16,
                      rotation: 25,
                    },
                    {
                      name: "corner-bottom-right",
                      x: 90,
                      y: 90,
                      size: 16,
                      rotation: -25,
                    },
                    {
                      name: "corner-top-left",
                      x: 10,
                      y: 10,
                      size: 14,
                      rotation: 135,
                    },
                    {
                      name: "corner-top-right",
                      x: 90,
                      y: 10,
                      size: 14,
                      rotation: -135,
                    },
                    {
                      name: "shoulder-left",
                      x: 25,
                      y: 70,
                      size: 20,
                      rotation: 10,
                    },
                    {
                      name: "shoulder-right",
                      x: 75,
                      y: 70,
                      size: 20,
                      rotation: -10,
                    },
                    {
                      name: "shoulder-center",
                      x: 50,
                      y: 75,
                      size: 22,
                      rotation: 0,
                    },
                  ],
                  mt = Nt[Math.floor(Math.random() * Nt.length)],
                  Yt = (Math.random() - 0.5) * 6,
                  An = (Math.random() - 0.5) * 4,
                  Qt = (Math.random() - 0.5) * 6,
                  es = (Math.random() - 0.5) * 10;
                (L = {
                  x: Math.max(5, Math.min(95, mt.x + Yt)),
                  y: Math.max(5, Math.min(95, mt.y + An)),
                  scale: Math.max(10, Math.min(40, mt.size + Qt)),
                  rotation: mt.rotation + es,
                }),
                  c(L);
              }
              const $ = O.width * (L.scale / 100) * (U / 400),
                X = O.height * (L.scale / 100) * (U / 400),
                ne = (L.x / 100) * k.width - $ / 2,
                Z = (L.y / 100) * k.height - X / 2;
              C.save(),
                C.translate(ne + $ / 2, Z + X / 2),
                C.rotate(L.rotation * (Math.PI / 180)),
                C.drawImage(O, -$ / 2, -X / 2, $, X),
                C.restore();
              const Je = k.toDataURL("image/png");
              r(Je), a(!0), R || Cr.success("Kilroy has arrived!");
            } catch (k) {
              console.error("Error generating PFP:", k),
                Cr.error("Failed to generate PFP");
            } finally {
              o(!1);
            }
          }
        },
        [e, h, l, S]
      ),
      N = () => {
        E(!0), Cr.success("Changes applied!");
      },
      j = () => {
        if (!n) return;
        const R = document.createElement("a");
        (R.download = `kilroy-pfp-${Date.now()}.png`),
          (R.href = n),
          R.click(),
          Cr.success("Image downloaded!");
      },
      I = (R) => {
        !w.current || !i || (f(!0), F(R));
      },
      D = (R) => {
        !d || !w.current || F(R);
      },
      B = () => {
        f(!1);
      },
      z = (R) => {
        !w.current || !i || (f(!0), K(R));
      },
      H = (R) => {
        !d || !w.current || K(R);
      },
      F = (R) => {
        if (!w.current) return;
        const k = w.current.getBoundingClientRect(),
          C = ((R.clientX - k.left) / k.width) * 100,
          P = ((R.clientY - k.top) / k.height) * 100;
        c((A) => ({
          ...A,
          x: Math.max(0, Math.min(100, C)),
          y: Math.max(0, Math.min(100, P)),
        }));
      },
      K = (R) => {
        if (!w.current || !R.touches[0]) return;
        const k = w.current.getBoundingClientRect(),
          C = ((R.touches[0].clientX - k.left) / k.width) * 100,
          P = ((R.touches[0].clientY - k.top) / k.height) * 100;
        c((A) => ({
          ...A,
          x: Math.max(0, Math.min(100, C)),
          y: Math.max(0, Math.min(100, P)),
        }));
      };
    return u.jsxs("div", {
      className: "min-h-screen bg-background noise-overlay",
      children: [
        u.jsx(Fh, {}),
        u.jsx(zh, {}),
        u.jsx("main", {
          className: "pt-24 pb-16",
          children: u.jsxs("div", {
            className: "container mx-auto px-4",
            children: [
              u.jsx(J.div, {
                initial: { opacity: 0, x: -20 },
                animate: { opacity: 1, x: 0 },
                transition: { duration: 0.5 },
                className: "mb-8",
                children: u.jsx(Mo, {
                  to: "/",
                  children: u.jsxs($t, {
                    variant: "outline",
                    className: "gap-2 border-primary/30 hover:bg-primary/10",
                    children: [
                      u.jsx(RC, { className: "w-4 h-4" }),
                      "Back to Home",
                    ],
                  }),
                }),
              }),
              u.jsxs(J.div, {
                initial: { opacity: 0, y: 30 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.8 },
                className: "text-center mb-12",
                children: [
                  u.jsx("h1", {
                    className:
                      "font-stencil text-4xl md:text-6xl text-primary text-shadow-war mb-4",
                    children: "YOUR KILROY MEME",
                  }),
                  u.jsx("p", {
                    className:
                      "text-muted-foreground text-lg max-w-2xl mx-auto",
                    children:
                      "Upload your photo and let Kilroy join your adventure! He'll find the perfect spot to peek into your picture.",
                  }),
                ],
              }),
              u.jsxs("div", {
                className: "grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto",
                children: [
                  u.jsxs(J.div, {
                    initial: { opacity: 0, x: -30 },
                    animate: { opacity: 1, x: 0 },
                    transition: { duration: 0.6, delay: 0.2 },
                    className: "war-card rounded-lg p-6",
                    children: [
                      u.jsxs("h2", {
                        className:
                          "font-stencil text-xl text-primary mb-4 flex items-center gap-2",
                        children: [
                          u.jsx(mm, { className: "w-5 h-5" }),
                          "UPLOAD YOUR PHOTO",
                        ],
                      }),
                      u.jsxs("div", {
                        className:
                          "relative border-2 border-dashed border-khaki/30 rounded-lg p-8 text-center cursor-pointer hover:border-primary/50 transition-colors min-h-[300px] flex flex-col items-center justify-center",
                        onClick: () => {
                          var R;
                          return (R = m.current) == null ? void 0 : R.click();
                        },
                        children: [
                          u.jsx("input", {
                            type: "file",
                            ref: m,
                            onChange: g,
                            accept: "image/*",
                            className: "hidden",
                          }),
                          e
                            ? u.jsx("img", {
                                src: e,
                                alt: "Uploaded",
                                className:
                                  "max-w-full max-h-[400px] rounded-lg object-contain",
                              })
                            : u.jsxs("div", {
                                className: "space-y-4",
                                children: [
                                  u.jsx("div", {
                                    className:
                                      "w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center",
                                    children: u.jsx(mm, {
                                      className: "w-10 h-10 text-primary",
                                    }),
                                  }),
                                  u.jsx("p", {
                                    className:
                                      "text-foreground font-typewriter",
                                    children:
                                      "Click or drag to upload your photo",
                                  }),
                                  u.jsx("p", {
                                    className: "text-muted-foreground text-sm",
                                    children: "Supports JPG, PNG, WEBP",
                                  }),
                                ],
                              }),
                        ],
                      }),
                      e &&
                        u.jsxs("div", {
                          className: "mt-4 flex gap-3",
                          children: [
                            u.jsxs($t, {
                              onClick: (R) => {
                                var k;
                                R.stopPropagation(),
                                  t(null),
                                  r(null),
                                  a(!1),
                                  p(null),
                                  (k = m.current) == null || k.click();
                              },
                              variant: "outline",
                              className:
                                "border-khaki/30 text-foreground hover:bg-primary/10",
                              children: [
                                u.jsx(MC, { className: "w-4 h-4 mr-2" }),
                                "Change Photo",
                              ],
                            }),
                            u.jsx($t, {
                              onClick: () => E(!1),
                              disabled: s,
                              className: "flex-1 military-button",
                              children: s
                                ? u.jsxs(u.Fragment, {
                                    children: [
                                      u.jsx(id, {
                                        className: "w-4 h-4 animate-spin mr-2",
                                      }),
                                      "Generating...",
                                    ],
                                  })
                                : u.jsxs(u.Fragment, {
                                    children: [
                                      u.jsx(vs, { className: "w-4 h-4 mr-2" }),
                                      "Generate PFP",
                                    ],
                                  }),
                            }),
                          ],
                        }),
                    ],
                  }),
                  u.jsxs(J.div, {
                    initial: { opacity: 0, x: 30 },
                    animate: { opacity: 1, x: 0 },
                    transition: { duration: 0.6, delay: 0.4 },
                    className: "war-card rounded-lg p-6",
                    children: [
                      u.jsxs("h2", {
                        className:
                          "font-stencil text-xl text-primary mb-4 flex items-center gap-2",
                        children: [
                          u.jsx(vs, { className: "w-5 h-5" }),
                          "YOUR KILROY PFP",
                        ],
                      }),
                      u.jsxs("div", {
                        className: `flex gap-4 ${
                          i ? "flex-col xl:flex-row" : ""
                        }`,
                        children: [
                          u.jsxs("div", {
                            ref: w,
                            className: `relative border-2 border-khaki/30 rounded-lg p-4 min-h-[300px] flex items-center justify-center bg-background/50 ${
                              i ? "cursor-move flex-1" : "w-full"
                            }`,
                            onMouseDown: I,
                            onMouseMove: D,
                            onMouseUp: B,
                            onMouseLeave: B,
                            onTouchStart: z,
                            onTouchMove: H,
                            onTouchEnd: B,
                            children: [
                              i && h
                                ? u.jsx("canvas", {
                                    ref: x,
                                    className:
                                      "max-w-full max-h-[400px] rounded-lg object-contain",
                                  })
                                : n
                                ? u.jsx("img", {
                                    src: n,
                                    alt: "Generated PFP",
                                    className:
                                      "max-w-full max-h-[400px] rounded-lg object-contain",
                                  })
                                : u.jsxs("div", {
                                    className: "text-center space-y-4",
                                    children: [
                                      u.jsx("div", {
                                        className:
                                          "w-20 h-20 mx-auto rounded-full bg-muted/30 flex items-center justify-center",
                                        children: u.jsx(vs, {
                                          className:
                                            "w-10 h-10 text-muted-foreground",
                                        }),
                                      }),
                                      u.jsx("p", {
                                        className:
                                          "text-muted-foreground font-typewriter",
                                        children:
                                          "Your generated PFP will appear here",
                                      }),
                                    ],
                                  }),
                              i &&
                                u.jsxs("div", {
                                  className:
                                    "absolute top-2 right-2 bg-background/80 backdrop-blur-sm px-2 py-1 rounded text-xs text-muted-foreground flex items-center gap-1",
                                  children: [
                                    u.jsx(od, { className: "w-3 h-3" }),
                                    "Drag to move",
                                  ],
                                }),
                            ],
                          }),
                          i &&
                            u.jsxs(J.div, {
                              initial: { opacity: 0, x: 20 },
                              animate: { opacity: 1, x: 0 },
                              className:
                                "space-y-4 p-4 bg-muted/20 rounded-lg border border-khaki/20 xl:w-56 shrink-0",
                              children: [
                                u.jsxs("h3", {
                                  className:
                                    "font-stencil text-sm text-primary flex items-center gap-2",
                                  children: [
                                    u.jsx(od, { className: "w-4 h-4" }),
                                    "CONTROLS",
                                  ],
                                }),
                                u.jsxs("div", {
                                  className: "space-y-3",
                                  children: [
                                    u.jsxs("div", {
                                      className: "space-y-1",
                                      children: [
                                        u.jsxs("label", {
                                          className:
                                            "text-xs text-muted-foreground flex items-center justify-between",
                                          children: [
                                            u.jsx("span", { children: "X" }),
                                            u.jsxs("span", {
                                              children: [Math.round(l.x), "%"],
                                            }),
                                          ],
                                        }),
                                        u.jsx(Jn, {
                                          value: [l.x],
                                          onValueChange: ([R]) =>
                                            c((k) => ({ ...k, x: R })),
                                          min: 0,
                                          max: 100,
                                          step: 1,
                                          className: "w-full",
                                        }),
                                      ],
                                    }),
                                    u.jsxs("div", {
                                      className: "space-y-1",
                                      children: [
                                        u.jsxs("label", {
                                          className:
                                            "text-xs text-muted-foreground flex items-center justify-between",
                                          children: [
                                            u.jsx("span", { children: "Y" }),
                                            u.jsxs("span", {
                                              children: [Math.round(l.y), "%"],
                                            }),
                                          ],
                                        }),
                                        u.jsx(Jn, {
                                          value: [l.y],
                                          onValueChange: ([R]) =>
                                            c((k) => ({ ...k, y: R })),
                                          min: 0,
                                          max: 100,
                                          step: 1,
                                          className: "w-full",
                                        }),
                                      ],
                                    }),
                                    u.jsxs("div", {
                                      className: "space-y-1",
                                      children: [
                                        u.jsxs("label", {
                                          className:
                                            "text-xs text-muted-foreground flex items-center justify-between",
                                          children: [
                                            u.jsxs("span", {
                                              className:
                                                "flex items-center gap-1",
                                              children: [
                                                u.jsx(hx, {
                                                  className: "w-3 h-3",
                                                }),
                                                " Size",
                                              ],
                                            }),
                                            u.jsxs("span", {
                                              children: [
                                                Math.round(l.scale),
                                                "%",
                                              ],
                                            }),
                                          ],
                                        }),
                                        u.jsx(Jn, {
                                          value: [l.scale],
                                          onValueChange: ([R]) =>
                                            c((k) => ({ ...k, scale: R })),
                                          min: 5,
                                          max: 60,
                                          step: 1,
                                          className: "w-full",
                                        }),
                                      ],
                                    }),
                                    u.jsxs("div", {
                                      className: "space-y-1",
                                      children: [
                                        u.jsxs("label", {
                                          className:
                                            "text-xs text-muted-foreground flex items-center justify-between",
                                          children: [
                                            u.jsxs("span", {
                                              className:
                                                "flex items-center gap-1",
                                              children: [
                                                u.jsx(IC, {
                                                  className: "w-3 h-3",
                                                }),
                                                " Rotate",
                                              ],
                                            }),
                                            u.jsxs("span", {
                                              children: [
                                                Math.round(l.rotation),
                                                "°",
                                              ],
                                            }),
                                          ],
                                        }),
                                        u.jsx(Jn, {
                                          value: [l.rotation],
                                          onValueChange: ([R]) =>
                                            c((k) => ({ ...k, rotation: R })),
                                          min: -45,
                                          max: 45,
                                          step: 1,
                                          className: "w-full",
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                u.jsxs($t, {
                                  onClick: N,
                                  className: "w-full military-button",
                                  size: "sm",
                                  children: [
                                    u.jsx(vs, { className: "w-4 h-4 mr-2" }),
                                    "Apply",
                                  ],
                                }),
                              ],
                            }),
                        ],
                      }),
                      n &&
                        u.jsxs("div", {
                          className: "mt-4 flex gap-3",
                          children: [
                            u.jsxs($t, {
                              onClick: () => E(!1),
                              variant: "outline",
                              className:
                                "flex-1 border-khaki/30 text-foreground hover:bg-primary/10",
                              children: [
                                u.jsx(id, { className: "w-4 h-4 mr-2" }),
                                "Regenerate",
                              ],
                            }),
                            u.jsxs($t, {
                              onClick: j,
                              className: "flex-1 military-button",
                              children: [
                                u.jsx(dx, { className: "w-4 h-4 mr-2" }),
                                "Download",
                              ],
                            }),
                          ],
                        }),
                    ],
                  }),
                ],
              }),
              u.jsx("canvas", { ref: b, className: "hidden" }),
              u.jsx(B3, {}),
            ],
          }),
        }),
        u.jsx(Vh, {}),
      ],
    });
  },
  W3 = () => {
    const e = Ii();
    return (
      y.useEffect(() => {
        console.error(
          "404 Error: User attempted to access non-existent route:",
          e.pathname
        );
      }, [e.pathname]),
      u.jsx("div", {
        className: "flex min-h-screen items-center justify-center bg-muted",
        children: u.jsxs("div", {
          className: "text-center",
          children: [
            u.jsx("h1", {
              className: "mb-4 text-4xl font-bold",
              children: "404",
            }),
            u.jsx("p", {
              className: "mb-4 text-xl text-muted-foreground",
              children: "Oops! Page not found",
            }),
            u.jsx("a", {
              href: "/",
              className: "text-primary underline hover:text-primary/90",
              children: "Return to Home",
            }),
          ],
        }),
      })
    );
  },
  H3 = new cN(),
  K3 = () =>
    u.jsx(dN, {
      client: H3,
      children: u.jsxs(VP, {
        children: [
          u.jsx(bT, {}),
          u.jsx(JT, {}),
          u.jsx(lj, {
            children: u.jsxs(tj, {
              children: [
                u.jsx(Ao, { path: "/", element: u.jsx(J5, {}) }),
                u.jsx(Ao, { path: "/gallery", element: u.jsx(k4, {}) }),
                u.jsx(Ao, { path: "/pfp-generator", element: u.jsx(U3, {}) }),
                u.jsx(Ao, { path: "*", element: u.jsx(W3, {}) }),
              ],
            }),
          }),
        ],
      }),
    });
Iv(document.getElementById("root")).render(u.jsx(K3, {}));

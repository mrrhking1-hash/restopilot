(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // node_modules/react/cjs/react.production.min.js
  var require_react_production_min = __commonJS({
    "node_modules/react/cjs/react.production.min.js"(exports) {
      "use strict";
      var l = Symbol.for("react.element");
      var n2 = Symbol.for("react.portal");
      var p = Symbol.for("react.fragment");
      var q = Symbol.for("react.strict_mode");
      var r = Symbol.for("react.profiler");
      var t2 = Symbol.for("react.provider");
      var u = Symbol.for("react.context");
      var v = Symbol.for("react.forward_ref");
      var w = Symbol.for("react.suspense");
      var x = Symbol.for("react.memo");
      var y = Symbol.for("react.lazy");
      var z = Symbol.iterator;
      function A(a) {
        if (null === a || "object" !== typeof a) return null;
        a = z && a[z] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var B = { isMounted: function() {
        return false;
      }, enqueueForceUpdate: function() {
      }, enqueueReplaceState: function() {
      }, enqueueSetState: function() {
      } };
      var C = Object.assign;
      var D = {};
      function E(a, b, e) {
        this.props = a;
        this.context = b;
        this.refs = D;
        this.updater = e || B;
      }
      E.prototype.isReactComponent = {};
      E.prototype.setState = function(a, b) {
        if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, a, b, "setState");
      };
      E.prototype.forceUpdate = function(a) {
        this.updater.enqueueForceUpdate(this, a, "forceUpdate");
      };
      function F() {
      }
      F.prototype = E.prototype;
      function G(a, b, e) {
        this.props = a;
        this.context = b;
        this.refs = D;
        this.updater = e || B;
      }
      var H = G.prototype = new F();
      H.constructor = G;
      C(H, E.prototype);
      H.isPureReactComponent = true;
      var I = Array.isArray;
      var J = Object.prototype.hasOwnProperty;
      var K = { current: null };
      var L = { key: true, ref: true, __self: true, __source: true };
      function M(a, b, e) {
        var d, c = {}, k = null, h = null;
        if (null != b) for (d in void 0 !== b.ref && (h = b.ref), void 0 !== b.key && (k = "" + b.key), b) J.call(b, d) && !L.hasOwnProperty(d) && (c[d] = b[d]);
        var g = arguments.length - 2;
        if (1 === g) c.children = e;
        else if (1 < g) {
          for (var f = Array(g), m = 0; m < g; m++) f[m] = arguments[m + 2];
          c.children = f;
        }
        if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c[d] && (c[d] = g[d]);
        return { $$typeof: l, type: a, key: k, ref: h, props: c, _owner: K.current };
      }
      function N(a, b) {
        return { $$typeof: l, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
      }
      function O(a) {
        return "object" === typeof a && null !== a && a.$$typeof === l;
      }
      function escape(a) {
        var b = { "=": "=0", ":": "=2" };
        return "$" + a.replace(/[=:]/g, function(a2) {
          return b[a2];
        });
      }
      var P = /\/+/g;
      function Q(a, b) {
        return "object" === typeof a && null !== a && null != a.key ? escape("" + a.key) : b.toString(36);
      }
      function R(a, b, e, d, c) {
        var k = typeof a;
        if ("undefined" === k || "boolean" === k) a = null;
        var h = false;
        if (null === a) h = true;
        else switch (k) {
          case "string":
          case "number":
            h = true;
            break;
          case "object":
            switch (a.$$typeof) {
              case l:
              case n2:
                h = true;
            }
        }
        if (h) return h = a, c = c(h), a = "" === d ? "." + Q(h, 0) : d, I(c) ? (e = "", null != a && (e = a.replace(P, "$&/") + "/"), R(c, b, e, "", function(a2) {
          return a2;
        })) : null != c && (O(c) && (c = N(c, e + (!c.key || h && h.key === c.key ? "" : ("" + c.key).replace(P, "$&/") + "/") + a)), b.push(c)), 1;
        h = 0;
        d = "" === d ? "." : d + ":";
        if (I(a)) for (var g = 0; g < a.length; g++) {
          k = a[g];
          var f = d + Q(k, g);
          h += R(k, b, e, f, c);
        }
        else if (f = A(a), "function" === typeof f) for (a = f.call(a), g = 0; !(k = a.next()).done; ) k = k.value, f = d + Q(k, g++), h += R(k, b, e, f, c);
        else if ("object" === k) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
        return h;
      }
      function S(a, b, e) {
        if (null == a) return a;
        var d = [], c = 0;
        R(a, d, "", "", function(a2) {
          return b.call(e, a2, c++);
        });
        return d;
      }
      function T(a) {
        if (-1 === a._status) {
          var b = a._result;
          b = b();
          b.then(function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
          }, function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
          });
          -1 === a._status && (a._status = 0, a._result = b);
        }
        if (1 === a._status) return a._result.default;
        throw a._result;
      }
      var U = { current: null };
      var V = { transition: null };
      var W = { ReactCurrentDispatcher: U, ReactCurrentBatchConfig: V, ReactCurrentOwner: K };
      function X2() {
        throw Error("act(...) is not supported in production builds of React.");
      }
      exports.Children = { map: S, forEach: function(a, b, e) {
        S(a, function() {
          b.apply(this, arguments);
        }, e);
      }, count: function(a) {
        var b = 0;
        S(a, function() {
          b++;
        });
        return b;
      }, toArray: function(a) {
        return S(a, function(a2) {
          return a2;
        }) || [];
      }, only: function(a) {
        if (!O(a)) throw Error("React.Children.only expected to receive a single React element child.");
        return a;
      } };
      exports.Component = E;
      exports.Fragment = p;
      exports.Profiler = r;
      exports.PureComponent = G;
      exports.StrictMode = q;
      exports.Suspense = w;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W;
      exports.act = X2;
      exports.cloneElement = function(a, b, e) {
        if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
        var d = C({}, a.props), c = a.key, k = a.ref, h = a._owner;
        if (null != b) {
          void 0 !== b.ref && (k = b.ref, h = K.current);
          void 0 !== b.key && (c = "" + b.key);
          if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
          for (f in b) J.call(b, f) && !L.hasOwnProperty(f) && (d[f] = void 0 === b[f] && void 0 !== g ? g[f] : b[f]);
        }
        var f = arguments.length - 2;
        if (1 === f) d.children = e;
        else if (1 < f) {
          g = Array(f);
          for (var m = 0; m < f; m++) g[m] = arguments[m + 2];
          d.children = g;
        }
        return { $$typeof: l, type: a.type, key: c, ref: k, props: d, _owner: h };
      };
      exports.createContext = function(a) {
        a = { $$typeof: u, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
        a.Provider = { $$typeof: t2, _context: a };
        return a.Consumer = a;
      };
      exports.createElement = M;
      exports.createFactory = function(a) {
        var b = M.bind(null, a);
        b.type = a;
        return b;
      };
      exports.createRef = function() {
        return { current: null };
      };
      exports.forwardRef = function(a) {
        return { $$typeof: v, render: a };
      };
      exports.isValidElement = O;
      exports.lazy = function(a) {
        return { $$typeof: y, _payload: { _status: -1, _result: a }, _init: T };
      };
      exports.memo = function(a, b) {
        return { $$typeof: x, type: a, compare: void 0 === b ? null : b };
      };
      exports.startTransition = function(a) {
        var b = V.transition;
        V.transition = {};
        try {
          a();
        } finally {
          V.transition = b;
        }
      };
      exports.unstable_act = X2;
      exports.useCallback = function(a, b) {
        return U.current.useCallback(a, b);
      };
      exports.useContext = function(a) {
        return U.current.useContext(a);
      };
      exports.useDebugValue = function() {
      };
      exports.useDeferredValue = function(a) {
        return U.current.useDeferredValue(a);
      };
      exports.useEffect = function(a, b) {
        return U.current.useEffect(a, b);
      };
      exports.useId = function() {
        return U.current.useId();
      };
      exports.useImperativeHandle = function(a, b, e) {
        return U.current.useImperativeHandle(a, b, e);
      };
      exports.useInsertionEffect = function(a, b) {
        return U.current.useInsertionEffect(a, b);
      };
      exports.useLayoutEffect = function(a, b) {
        return U.current.useLayoutEffect(a, b);
      };
      exports.useMemo = function(a, b) {
        return U.current.useMemo(a, b);
      };
      exports.useReducer = function(a, b, e) {
        return U.current.useReducer(a, b, e);
      };
      exports.useRef = function(a) {
        return U.current.useRef(a);
      };
      exports.useState = function(a) {
        return U.current.useState(a);
      };
      exports.useSyncExternalStore = function(a, b, e) {
        return U.current.useSyncExternalStore(a, b, e);
      };
      exports.useTransition = function() {
        return U.current.useTransition();
      };
      exports.version = "18.3.1";
    }
  });

  // node_modules/react/index.js
  var require_react = __commonJS({
    "node_modules/react/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_react_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/scheduler/cjs/scheduler.production.min.js
  var require_scheduler_production_min = __commonJS({
    "node_modules/scheduler/cjs/scheduler.production.min.js"(exports) {
      "use strict";
      function f(a, b) {
        var c = a.length;
        a.push(b);
        a: for (; 0 < c; ) {
          var d = c - 1 >>> 1, e = a[d];
          if (0 < g(e, b)) a[d] = b, a[c] = e, c = d;
          else break a;
        }
      }
      function h(a) {
        return 0 === a.length ? null : a[0];
      }
      function k(a) {
        if (0 === a.length) return null;
        var b = a[0], c = a.pop();
        if (c !== b) {
          a[0] = c;
          a: for (var d = 0, e = a.length, w = e >>> 1; d < w; ) {
            var m = 2 * (d + 1) - 1, C = a[m], n2 = m + 1, x = a[n2];
            if (0 > g(C, c)) n2 < e && 0 > g(x, C) ? (a[d] = x, a[n2] = c, d = n2) : (a[d] = C, a[m] = c, d = m);
            else if (n2 < e && 0 > g(x, c)) a[d] = x, a[n2] = c, d = n2;
            else break a;
          }
        }
        return b;
      }
      function g(a, b) {
        var c = a.sortIndex - b.sortIndex;
        return 0 !== c ? c : a.id - b.id;
      }
      if ("object" === typeof performance && "function" === typeof performance.now) {
        l = performance;
        exports.unstable_now = function() {
          return l.now();
        };
      } else {
        p = Date, q = p.now();
        exports.unstable_now = function() {
          return p.now() - q;
        };
      }
      var l;
      var p;
      var q;
      var r = [];
      var t2 = [];
      var u = 1;
      var v = null;
      var y = 3;
      var z = false;
      var A = false;
      var B = false;
      var D = "function" === typeof setTimeout ? setTimeout : null;
      var E = "function" === typeof clearTimeout ? clearTimeout : null;
      var F = "undefined" !== typeof setImmediate ? setImmediate : null;
      "undefined" !== typeof navigator && void 0 !== navigator.scheduling && void 0 !== navigator.scheduling.isInputPending && navigator.scheduling.isInputPending.bind(navigator.scheduling);
      function G(a) {
        for (var b = h(t2); null !== b; ) {
          if (null === b.callback) k(t2);
          else if (b.startTime <= a) k(t2), b.sortIndex = b.expirationTime, f(r, b);
          else break;
          b = h(t2);
        }
      }
      function H(a) {
        B = false;
        G(a);
        if (!A) if (null !== h(r)) A = true, I(J);
        else {
          var b = h(t2);
          null !== b && K(H, b.startTime - a);
        }
      }
      function J(a, b) {
        A = false;
        B && (B = false, E(L), L = -1);
        z = true;
        var c = y;
        try {
          G(b);
          for (v = h(r); null !== v && (!(v.expirationTime > b) || a && !M()); ) {
            var d = v.callback;
            if ("function" === typeof d) {
              v.callback = null;
              y = v.priorityLevel;
              var e = d(v.expirationTime <= b);
              b = exports.unstable_now();
              "function" === typeof e ? v.callback = e : v === h(r) && k(r);
              G(b);
            } else k(r);
            v = h(r);
          }
          if (null !== v) var w = true;
          else {
            var m = h(t2);
            null !== m && K(H, m.startTime - b);
            w = false;
          }
          return w;
        } finally {
          v = null, y = c, z = false;
        }
      }
      var N = false;
      var O = null;
      var L = -1;
      var P = 5;
      var Q = -1;
      function M() {
        return exports.unstable_now() - Q < P ? false : true;
      }
      function R() {
        if (null !== O) {
          var a = exports.unstable_now();
          Q = a;
          var b = true;
          try {
            b = O(true, a);
          } finally {
            b ? S() : (N = false, O = null);
          }
        } else N = false;
      }
      var S;
      if ("function" === typeof F) S = function() {
        F(R);
      };
      else if ("undefined" !== typeof MessageChannel) {
        T = new MessageChannel(), U = T.port2;
        T.port1.onmessage = R;
        S = function() {
          U.postMessage(null);
        };
      } else S = function() {
        D(R, 0);
      };
      var T;
      var U;
      function I(a) {
        O = a;
        N || (N = true, S());
      }
      function K(a, b) {
        L = D(function() {
          a(exports.unstable_now());
        }, b);
      }
      exports.unstable_IdlePriority = 5;
      exports.unstable_ImmediatePriority = 1;
      exports.unstable_LowPriority = 4;
      exports.unstable_NormalPriority = 3;
      exports.unstable_Profiling = null;
      exports.unstable_UserBlockingPriority = 2;
      exports.unstable_cancelCallback = function(a) {
        a.callback = null;
      };
      exports.unstable_continueExecution = function() {
        A || z || (A = true, I(J));
      };
      exports.unstable_forceFrameRate = function(a) {
        0 > a || 125 < a ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P = 0 < a ? Math.floor(1e3 / a) : 5;
      };
      exports.unstable_getCurrentPriorityLevel = function() {
        return y;
      };
      exports.unstable_getFirstCallbackNode = function() {
        return h(r);
      };
      exports.unstable_next = function(a) {
        switch (y) {
          case 1:
          case 2:
          case 3:
            var b = 3;
            break;
          default:
            b = y;
        }
        var c = y;
        y = b;
        try {
          return a();
        } finally {
          y = c;
        }
      };
      exports.unstable_pauseExecution = function() {
      };
      exports.unstable_requestPaint = function() {
      };
      exports.unstable_runWithPriority = function(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            a = 3;
        }
        var c = y;
        y = a;
        try {
          return b();
        } finally {
          y = c;
        }
      };
      exports.unstable_scheduleCallback = function(a, b, c) {
        var d = exports.unstable_now();
        "object" === typeof c && null !== c ? (c = c.delay, c = "number" === typeof c && 0 < c ? d + c : d) : c = d;
        switch (a) {
          case 1:
            var e = -1;
            break;
          case 2:
            e = 250;
            break;
          case 5:
            e = 1073741823;
            break;
          case 4:
            e = 1e4;
            break;
          default:
            e = 5e3;
        }
        e = c + e;
        a = { id: u++, callback: b, priorityLevel: a, startTime: c, expirationTime: e, sortIndex: -1 };
        c > d ? (a.sortIndex = c, f(t2, a), null === h(r) && a === h(t2) && (B ? (E(L), L = -1) : B = true, K(H, c - d))) : (a.sortIndex = e, f(r, a), A || z || (A = true, I(J)));
        return a;
      };
      exports.unstable_shouldYield = M;
      exports.unstable_wrapCallback = function(a) {
        var b = y;
        return function() {
          var c = y;
          y = b;
          try {
            return a.apply(this, arguments);
          } finally {
            y = c;
          }
        };
      };
    }
  });

  // node_modules/scheduler/index.js
  var require_scheduler = __commonJS({
    "node_modules/scheduler/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_scheduler_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/react-dom/cjs/react-dom.production.min.js
  var require_react_dom_production_min = __commonJS({
    "node_modules/react-dom/cjs/react-dom.production.min.js"(exports) {
      "use strict";
      var aa = require_react();
      var ca = require_scheduler();
      function p(a) {
        for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c]);
        return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
      }
      var da = /* @__PURE__ */ new Set();
      var ea = {};
      function fa(a, b) {
        ha(a, b);
        ha(a + "Capture", b);
      }
      function ha(a, b) {
        ea[a] = b;
        for (a = 0; a < b.length; a++) da.add(b[a]);
      }
      var ia = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement);
      var ja = Object.prototype.hasOwnProperty;
      var ka = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/;
      var la = {};
      var ma = {};
      function oa(a) {
        if (ja.call(ma, a)) return true;
        if (ja.call(la, a)) return false;
        if (ka.test(a)) return ma[a] = true;
        la[a] = true;
        return false;
      }
      function pa(a, b, c, d) {
        if (null !== c && 0 === c.type) return false;
        switch (typeof b) {
          case "function":
          case "symbol":
            return true;
          case "boolean":
            if (d) return false;
            if (null !== c) return !c.acceptsBooleans;
            a = a.toLowerCase().slice(0, 5);
            return "data-" !== a && "aria-" !== a;
          default:
            return false;
        }
      }
      function qa(a, b, c, d) {
        if (null === b || "undefined" === typeof b || pa(a, b, c, d)) return true;
        if (d) return false;
        if (null !== c) switch (c.type) {
          case 3:
            return !b;
          case 4:
            return false === b;
          case 5:
            return isNaN(b);
          case 6:
            return isNaN(b) || 1 > b;
        }
        return false;
      }
      function v(a, b, c, d, e, f, g) {
        this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
        this.attributeName = d;
        this.attributeNamespace = e;
        this.mustUseProperty = c;
        this.propertyName = a;
        this.type = b;
        this.sanitizeURL = f;
        this.removeEmptyString = g;
      }
      var z = {};
      "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
        z[a] = new v(a, 0, false, a, null, false, false);
      });
      [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
        var b = a[0];
        z[b] = new v(b, 1, false, a[1], null, false, false);
      });
      ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
        z[a] = new v(a, 2, false, a.toLowerCase(), null, false, false);
      });
      ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
        z[a] = new v(a, 2, false, a, null, false, false);
      });
      "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
        z[a] = new v(a, 3, false, a.toLowerCase(), null, false, false);
      });
      ["checked", "multiple", "muted", "selected"].forEach(function(a) {
        z[a] = new v(a, 3, true, a, null, false, false);
      });
      ["capture", "download"].forEach(function(a) {
        z[a] = new v(a, 4, false, a, null, false, false);
      });
      ["cols", "rows", "size", "span"].forEach(function(a) {
        z[a] = new v(a, 6, false, a, null, false, false);
      });
      ["rowSpan", "start"].forEach(function(a) {
        z[a] = new v(a, 5, false, a.toLowerCase(), null, false, false);
      });
      var ra = /[\-:]([a-z])/g;
      function sa(a) {
        return a[1].toUpperCase();
      }
      "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
        var b = a.replace(
          ra,
          sa
        );
        z[b] = new v(b, 1, false, a, null, false, false);
      });
      "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
        var b = a.replace(ra, sa);
        z[b] = new v(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
      });
      ["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
        var b = a.replace(ra, sa);
        z[b] = new v(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
      });
      ["tabIndex", "crossOrigin"].forEach(function(a) {
        z[a] = new v(a, 1, false, a.toLowerCase(), null, false, false);
      });
      z.xlinkHref = new v("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
      ["src", "href", "action", "formAction"].forEach(function(a) {
        z[a] = new v(a, 1, false, a.toLowerCase(), null, true, true);
      });
      function ta(a, b, c, d) {
        var e = z.hasOwnProperty(b) ? z[b] : null;
        if (null !== e ? 0 !== e.type : d || !(2 < b.length) || "o" !== b[0] && "O" !== b[0] || "n" !== b[1] && "N" !== b[1]) qa(b, c, e, d) && (c = null), d || null === e ? oa(b) && (null === c ? a.removeAttribute(b) : a.setAttribute(b, "" + c)) : e.mustUseProperty ? a[e.propertyName] = null === c ? 3 === e.type ? false : "" : c : (b = e.attributeName, d = e.attributeNamespace, null === c ? a.removeAttribute(b) : (e = e.type, c = 3 === e || 4 === e && true === c ? "" : "" + c, d ? a.setAttributeNS(d, b, c) : a.setAttribute(b, c)));
      }
      var ua = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
      var va = Symbol.for("react.element");
      var wa = Symbol.for("react.portal");
      var ya = Symbol.for("react.fragment");
      var za = Symbol.for("react.strict_mode");
      var Aa = Symbol.for("react.profiler");
      var Ba = Symbol.for("react.provider");
      var Ca = Symbol.for("react.context");
      var Da = Symbol.for("react.forward_ref");
      var Ea = Symbol.for("react.suspense");
      var Fa = Symbol.for("react.suspense_list");
      var Ga = Symbol.for("react.memo");
      var Ha = Symbol.for("react.lazy");
      Symbol.for("react.scope");
      Symbol.for("react.debug_trace_mode");
      var Ia = Symbol.for("react.offscreen");
      Symbol.for("react.legacy_hidden");
      Symbol.for("react.cache");
      Symbol.for("react.tracing_marker");
      var Ja = Symbol.iterator;
      function Ka(a) {
        if (null === a || "object" !== typeof a) return null;
        a = Ja && a[Ja] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var A = Object.assign;
      var La;
      function Ma(a) {
        if (void 0 === La) try {
          throw Error();
        } catch (c) {
          var b = c.stack.trim().match(/\n( *(at )?)/);
          La = b && b[1] || "";
        }
        return "\n" + La + a;
      }
      var Na = false;
      function Oa(a, b) {
        if (!a || Na) return "";
        Na = true;
        var c = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
          if (b) if (b = function() {
            throw Error();
          }, Object.defineProperty(b.prototype, "props", { set: function() {
            throw Error();
          } }), "object" === typeof Reflect && Reflect.construct) {
            try {
              Reflect.construct(b, []);
            } catch (l) {
              var d = l;
            }
            Reflect.construct(a, [], b);
          } else {
            try {
              b.call();
            } catch (l) {
              d = l;
            }
            a.call(b.prototype);
          }
          else {
            try {
              throw Error();
            } catch (l) {
              d = l;
            }
            a();
          }
        } catch (l) {
          if (l && d && "string" === typeof l.stack) {
            for (var e = l.stack.split("\n"), f = d.stack.split("\n"), g = e.length - 1, h = f.length - 1; 1 <= g && 0 <= h && e[g] !== f[h]; ) h--;
            for (; 1 <= g && 0 <= h; g--, h--) if (e[g] !== f[h]) {
              if (1 !== g || 1 !== h) {
                do
                  if (g--, h--, 0 > h || e[g] !== f[h]) {
                    var k = "\n" + e[g].replace(" at new ", " at ");
                    a.displayName && k.includes("<anonymous>") && (k = k.replace("<anonymous>", a.displayName));
                    return k;
                  }
                while (1 <= g && 0 <= h);
              }
              break;
            }
          }
        } finally {
          Na = false, Error.prepareStackTrace = c;
        }
        return (a = a ? a.displayName || a.name : "") ? Ma(a) : "";
      }
      function Pa(a) {
        switch (a.tag) {
          case 5:
            return Ma(a.type);
          case 16:
            return Ma("Lazy");
          case 13:
            return Ma("Suspense");
          case 19:
            return Ma("SuspenseList");
          case 0:
          case 2:
          case 15:
            return a = Oa(a.type, false), a;
          case 11:
            return a = Oa(a.type.render, false), a;
          case 1:
            return a = Oa(a.type, true), a;
          default:
            return "";
        }
      }
      function Qa(a) {
        if (null == a) return null;
        if ("function" === typeof a) return a.displayName || a.name || null;
        if ("string" === typeof a) return a;
        switch (a) {
          case ya:
            return "Fragment";
          case wa:
            return "Portal";
          case Aa:
            return "Profiler";
          case za:
            return "StrictMode";
          case Ea:
            return "Suspense";
          case Fa:
            return "SuspenseList";
        }
        if ("object" === typeof a) switch (a.$$typeof) {
          case Ca:
            return (a.displayName || "Context") + ".Consumer";
          case Ba:
            return (a._context.displayName || "Context") + ".Provider";
          case Da:
            var b = a.render;
            a = a.displayName;
            a || (a = b.displayName || b.name || "", a = "" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
            return a;
          case Ga:
            return b = a.displayName || null, null !== b ? b : Qa(a.type) || "Memo";
          case Ha:
            b = a._payload;
            a = a._init;
            try {
              return Qa(a(b));
            } catch (c) {
            }
        }
        return null;
      }
      function Ra(a) {
        var b = a.type;
        switch (a.tag) {
          case 24:
            return "Cache";
          case 9:
            return (b.displayName || "Context") + ".Consumer";
          case 10:
            return (b._context.displayName || "Context") + ".Provider";
          case 18:
            return "DehydratedFragment";
          case 11:
            return a = b.render, a = a.displayName || a.name || "", b.displayName || ("" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
          case 7:
            return "Fragment";
          case 5:
            return b;
          case 4:
            return "Portal";
          case 3:
            return "Root";
          case 6:
            return "Text";
          case 16:
            return Qa(b);
          case 8:
            return b === za ? "StrictMode" : "Mode";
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
            if ("function" === typeof b) return b.displayName || b.name || null;
            if ("string" === typeof b) return b;
        }
        return null;
      }
      function Sa(a) {
        switch (typeof a) {
          case "boolean":
          case "number":
          case "string":
          case "undefined":
            return a;
          case "object":
            return a;
          default:
            return "";
        }
      }
      function Ta(a) {
        var b = a.type;
        return (a = a.nodeName) && "input" === a.toLowerCase() && ("checkbox" === b || "radio" === b);
      }
      function Ua(a) {
        var b = Ta(a) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(a.constructor.prototype, b), d = "" + a[b];
        if (!a.hasOwnProperty(b) && "undefined" !== typeof c && "function" === typeof c.get && "function" === typeof c.set) {
          var e = c.get, f = c.set;
          Object.defineProperty(a, b, { configurable: true, get: function() {
            return e.call(this);
          }, set: function(a2) {
            d = "" + a2;
            f.call(this, a2);
          } });
          Object.defineProperty(a, b, { enumerable: c.enumerable });
          return { getValue: function() {
            return d;
          }, setValue: function(a2) {
            d = "" + a2;
          }, stopTracking: function() {
            a._valueTracker = null;
            delete a[b];
          } };
        }
      }
      function Va(a) {
        a._valueTracker || (a._valueTracker = Ua(a));
      }
      function Wa(a) {
        if (!a) return false;
        var b = a._valueTracker;
        if (!b) return true;
        var c = b.getValue();
        var d = "";
        a && (d = Ta(a) ? a.checked ? "true" : "false" : a.value);
        a = d;
        return a !== c ? (b.setValue(a), true) : false;
      }
      function Xa(a) {
        a = a || ("undefined" !== typeof document ? document : void 0);
        if ("undefined" === typeof a) return null;
        try {
          return a.activeElement || a.body;
        } catch (b) {
          return a.body;
        }
      }
      function Ya(a, b) {
        var c = b.checked;
        return A({}, b, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: null != c ? c : a._wrapperState.initialChecked });
      }
      function Za(a, b) {
        var c = null == b.defaultValue ? "" : b.defaultValue, d = null != b.checked ? b.checked : b.defaultChecked;
        c = Sa(null != b.value ? b.value : c);
        a._wrapperState = { initialChecked: d, initialValue: c, controlled: "checkbox" === b.type || "radio" === b.type ? null != b.checked : null != b.value };
      }
      function ab(a, b) {
        b = b.checked;
        null != b && ta(a, "checked", b, false);
      }
      function bb(a, b) {
        ab(a, b);
        var c = Sa(b.value), d = b.type;
        if (null != c) if ("number" === d) {
          if (0 === c && "" === a.value || a.value != c) a.value = "" + c;
        } else a.value !== "" + c && (a.value = "" + c);
        else if ("submit" === d || "reset" === d) {
          a.removeAttribute("value");
          return;
        }
        b.hasOwnProperty("value") ? cb(a, b.type, c) : b.hasOwnProperty("defaultValue") && cb(a, b.type, Sa(b.defaultValue));
        null == b.checked && null != b.defaultChecked && (a.defaultChecked = !!b.defaultChecked);
      }
      function db(a, b, c) {
        if (b.hasOwnProperty("value") || b.hasOwnProperty("defaultValue")) {
          var d = b.type;
          if (!("submit" !== d && "reset" !== d || void 0 !== b.value && null !== b.value)) return;
          b = "" + a._wrapperState.initialValue;
          c || b === a.value || (a.value = b);
          a.defaultValue = b;
        }
        c = a.name;
        "" !== c && (a.name = "");
        a.defaultChecked = !!a._wrapperState.initialChecked;
        "" !== c && (a.name = c);
      }
      function cb(a, b, c) {
        if ("number" !== b || Xa(a.ownerDocument) !== a) null == c ? a.defaultValue = "" + a._wrapperState.initialValue : a.defaultValue !== "" + c && (a.defaultValue = "" + c);
      }
      var eb = Array.isArray;
      function fb(a, b, c, d) {
        a = a.options;
        if (b) {
          b = {};
          for (var e = 0; e < c.length; e++) b["$" + c[e]] = true;
          for (c = 0; c < a.length; c++) e = b.hasOwnProperty("$" + a[c].value), a[c].selected !== e && (a[c].selected = e), e && d && (a[c].defaultSelected = true);
        } else {
          c = "" + Sa(c);
          b = null;
          for (e = 0; e < a.length; e++) {
            if (a[e].value === c) {
              a[e].selected = true;
              d && (a[e].defaultSelected = true);
              return;
            }
            null !== b || a[e].disabled || (b = a[e]);
          }
          null !== b && (b.selected = true);
        }
      }
      function gb(a, b) {
        if (null != b.dangerouslySetInnerHTML) throw Error(p(91));
        return A({}, b, { value: void 0, defaultValue: void 0, children: "" + a._wrapperState.initialValue });
      }
      function hb(a, b) {
        var c = b.value;
        if (null == c) {
          c = b.children;
          b = b.defaultValue;
          if (null != c) {
            if (null != b) throw Error(p(92));
            if (eb(c)) {
              if (1 < c.length) throw Error(p(93));
              c = c[0];
            }
            b = c;
          }
          null == b && (b = "");
          c = b;
        }
        a._wrapperState = { initialValue: Sa(c) };
      }
      function ib(a, b) {
        var c = Sa(b.value), d = Sa(b.defaultValue);
        null != c && (c = "" + c, c !== a.value && (a.value = c), null == b.defaultValue && a.defaultValue !== c && (a.defaultValue = c));
        null != d && (a.defaultValue = "" + d);
      }
      function jb(a) {
        var b = a.textContent;
        b === a._wrapperState.initialValue && "" !== b && null !== b && (a.value = b);
      }
      function kb(a) {
        switch (a) {
          case "svg":
            return "http://www.w3.org/2000/svg";
          case "math":
            return "http://www.w3.org/1998/Math/MathML";
          default:
            return "http://www.w3.org/1999/xhtml";
        }
      }
      function lb(a, b) {
        return null == a || "http://www.w3.org/1999/xhtml" === a ? kb(b) : "http://www.w3.org/2000/svg" === a && "foreignObject" === b ? "http://www.w3.org/1999/xhtml" : a;
      }
      var mb;
      var nb = function(a) {
        return "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(b, c, d, e) {
          MSApp.execUnsafeLocalFunction(function() {
            return a(b, c, d, e);
          });
        } : a;
      }(function(a, b) {
        if ("http://www.w3.org/2000/svg" !== a.namespaceURI || "innerHTML" in a) a.innerHTML = b;
        else {
          mb = mb || document.createElement("div");
          mb.innerHTML = "<svg>" + b.valueOf().toString() + "</svg>";
          for (b = mb.firstChild; a.firstChild; ) a.removeChild(a.firstChild);
          for (; b.firstChild; ) a.appendChild(b.firstChild);
        }
      });
      function ob(a, b) {
        if (b) {
          var c = a.firstChild;
          if (c && c === a.lastChild && 3 === c.nodeType) {
            c.nodeValue = b;
            return;
          }
        }
        a.textContent = b;
      }
      var pb = {
        animationIterationCount: true,
        aspectRatio: true,
        borderImageOutset: true,
        borderImageSlice: true,
        borderImageWidth: true,
        boxFlex: true,
        boxFlexGroup: true,
        boxOrdinalGroup: true,
        columnCount: true,
        columns: true,
        flex: true,
        flexGrow: true,
        flexPositive: true,
        flexShrink: true,
        flexNegative: true,
        flexOrder: true,
        gridArea: true,
        gridRow: true,
        gridRowEnd: true,
        gridRowSpan: true,
        gridRowStart: true,
        gridColumn: true,
        gridColumnEnd: true,
        gridColumnSpan: true,
        gridColumnStart: true,
        fontWeight: true,
        lineClamp: true,
        lineHeight: true,
        opacity: true,
        order: true,
        orphans: true,
        tabSize: true,
        widows: true,
        zIndex: true,
        zoom: true,
        fillOpacity: true,
        floodOpacity: true,
        stopOpacity: true,
        strokeDasharray: true,
        strokeDashoffset: true,
        strokeMiterlimit: true,
        strokeOpacity: true,
        strokeWidth: true
      };
      var qb = ["Webkit", "ms", "Moz", "O"];
      Object.keys(pb).forEach(function(a) {
        qb.forEach(function(b) {
          b = b + a.charAt(0).toUpperCase() + a.substring(1);
          pb[b] = pb[a];
        });
      });
      function rb(a, b, c) {
        return null == b || "boolean" === typeof b || "" === b ? "" : c || "number" !== typeof b || 0 === b || pb.hasOwnProperty(a) && pb[a] ? ("" + b).trim() : b + "px";
      }
      function sb(a, b) {
        a = a.style;
        for (var c in b) if (b.hasOwnProperty(c)) {
          var d = 0 === c.indexOf("--"), e = rb(c, b[c], d);
          "float" === c && (c = "cssFloat");
          d ? a.setProperty(c, e) : a[c] = e;
        }
      }
      var tb = A({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
      function ub(a, b) {
        if (b) {
          if (tb[a] && (null != b.children || null != b.dangerouslySetInnerHTML)) throw Error(p(137, a));
          if (null != b.dangerouslySetInnerHTML) {
            if (null != b.children) throw Error(p(60));
            if ("object" !== typeof b.dangerouslySetInnerHTML || !("__html" in b.dangerouslySetInnerHTML)) throw Error(p(61));
          }
          if (null != b.style && "object" !== typeof b.style) throw Error(p(62));
        }
      }
      function vb(a, b) {
        if (-1 === a.indexOf("-")) return "string" === typeof b.is;
        switch (a) {
          case "annotation-xml":
          case "color-profile":
          case "font-face":
          case "font-face-src":
          case "font-face-uri":
          case "font-face-format":
          case "font-face-name":
          case "missing-glyph":
            return false;
          default:
            return true;
        }
      }
      var wb = null;
      function xb(a) {
        a = a.target || a.srcElement || window;
        a.correspondingUseElement && (a = a.correspondingUseElement);
        return 3 === a.nodeType ? a.parentNode : a;
      }
      var yb = null;
      var zb = null;
      var Ab = null;
      function Bb(a) {
        if (a = Cb(a)) {
          if ("function" !== typeof yb) throw Error(p(280));
          var b = a.stateNode;
          b && (b = Db(b), yb(a.stateNode, a.type, b));
        }
      }
      function Eb(a) {
        zb ? Ab ? Ab.push(a) : Ab = [a] : zb = a;
      }
      function Fb() {
        if (zb) {
          var a = zb, b = Ab;
          Ab = zb = null;
          Bb(a);
          if (b) for (a = 0; a < b.length; a++) Bb(b[a]);
        }
      }
      function Gb(a, b) {
        return a(b);
      }
      function Hb() {
      }
      var Ib = false;
      function Jb(a, b, c) {
        if (Ib) return a(b, c);
        Ib = true;
        try {
          return Gb(a, b, c);
        } finally {
          if (Ib = false, null !== zb || null !== Ab) Hb(), Fb();
        }
      }
      function Kb(a, b) {
        var c = a.stateNode;
        if (null === c) return null;
        var d = Db(c);
        if (null === d) return null;
        c = d[b];
        a: switch (b) {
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
            (d = !d.disabled) || (a = a.type, d = !("button" === a || "input" === a || "select" === a || "textarea" === a));
            a = !d;
            break a;
          default:
            a = false;
        }
        if (a) return null;
        if (c && "function" !== typeof c) throw Error(p(231, b, typeof c));
        return c;
      }
      var Lb = false;
      if (ia) try {
        Mb = {};
        Object.defineProperty(Mb, "passive", { get: function() {
          Lb = true;
        } });
        window.addEventListener("test", Mb, Mb);
        window.removeEventListener("test", Mb, Mb);
      } catch (a) {
        Lb = false;
      }
      var Mb;
      function Nb(a, b, c, d, e, f, g, h, k) {
        var l = Array.prototype.slice.call(arguments, 3);
        try {
          b.apply(c, l);
        } catch (m) {
          this.onError(m);
        }
      }
      var Ob = false;
      var Pb = null;
      var Qb = false;
      var Rb = null;
      var Sb = { onError: function(a) {
        Ob = true;
        Pb = a;
      } };
      function Tb(a, b, c, d, e, f, g, h, k) {
        Ob = false;
        Pb = null;
        Nb.apply(Sb, arguments);
      }
      function Ub(a, b, c, d, e, f, g, h, k) {
        Tb.apply(this, arguments);
        if (Ob) {
          if (Ob) {
            var l = Pb;
            Ob = false;
            Pb = null;
          } else throw Error(p(198));
          Qb || (Qb = true, Rb = l);
        }
      }
      function Vb(a) {
        var b = a, c = a;
        if (a.alternate) for (; b.return; ) b = b.return;
        else {
          a = b;
          do
            b = a, 0 !== (b.flags & 4098) && (c = b.return), a = b.return;
          while (a);
        }
        return 3 === b.tag ? c : null;
      }
      function Wb(a) {
        if (13 === a.tag) {
          var b = a.memoizedState;
          null === b && (a = a.alternate, null !== a && (b = a.memoizedState));
          if (null !== b) return b.dehydrated;
        }
        return null;
      }
      function Xb(a) {
        if (Vb(a) !== a) throw Error(p(188));
      }
      function Yb(a) {
        var b = a.alternate;
        if (!b) {
          b = Vb(a);
          if (null === b) throw Error(p(188));
          return b !== a ? null : a;
        }
        for (var c = a, d = b; ; ) {
          var e = c.return;
          if (null === e) break;
          var f = e.alternate;
          if (null === f) {
            d = e.return;
            if (null !== d) {
              c = d;
              continue;
            }
            break;
          }
          if (e.child === f.child) {
            for (f = e.child; f; ) {
              if (f === c) return Xb(e), a;
              if (f === d) return Xb(e), b;
              f = f.sibling;
            }
            throw Error(p(188));
          }
          if (c.return !== d.return) c = e, d = f;
          else {
            for (var g = false, h = e.child; h; ) {
              if (h === c) {
                g = true;
                c = e;
                d = f;
                break;
              }
              if (h === d) {
                g = true;
                d = e;
                c = f;
                break;
              }
              h = h.sibling;
            }
            if (!g) {
              for (h = f.child; h; ) {
                if (h === c) {
                  g = true;
                  c = f;
                  d = e;
                  break;
                }
                if (h === d) {
                  g = true;
                  d = f;
                  c = e;
                  break;
                }
                h = h.sibling;
              }
              if (!g) throw Error(p(189));
            }
          }
          if (c.alternate !== d) throw Error(p(190));
        }
        if (3 !== c.tag) throw Error(p(188));
        return c.stateNode.current === c ? a : b;
      }
      function Zb(a) {
        a = Yb(a);
        return null !== a ? $b(a) : null;
      }
      function $b(a) {
        if (5 === a.tag || 6 === a.tag) return a;
        for (a = a.child; null !== a; ) {
          var b = $b(a);
          if (null !== b) return b;
          a = a.sibling;
        }
        return null;
      }
      var ac = ca.unstable_scheduleCallback;
      var bc = ca.unstable_cancelCallback;
      var cc = ca.unstable_shouldYield;
      var dc = ca.unstable_requestPaint;
      var B = ca.unstable_now;
      var ec = ca.unstable_getCurrentPriorityLevel;
      var fc = ca.unstable_ImmediatePriority;
      var gc = ca.unstable_UserBlockingPriority;
      var hc = ca.unstable_NormalPriority;
      var ic = ca.unstable_LowPriority;
      var jc = ca.unstable_IdlePriority;
      var kc = null;
      var lc = null;
      function mc(a) {
        if (lc && "function" === typeof lc.onCommitFiberRoot) try {
          lc.onCommitFiberRoot(kc, a, void 0, 128 === (a.current.flags & 128));
        } catch (b) {
        }
      }
      var oc = Math.clz32 ? Math.clz32 : nc;
      var pc = Math.log;
      var qc = Math.LN2;
      function nc(a) {
        a >>>= 0;
        return 0 === a ? 32 : 31 - (pc(a) / qc | 0) | 0;
      }
      var rc = 64;
      var sc = 4194304;
      function tc(a) {
        switch (a & -a) {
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
            return a & 4194240;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return a & 130023424;
          case 134217728:
            return 134217728;
          case 268435456:
            return 268435456;
          case 536870912:
            return 536870912;
          case 1073741824:
            return 1073741824;
          default:
            return a;
        }
      }
      function uc(a, b) {
        var c = a.pendingLanes;
        if (0 === c) return 0;
        var d = 0, e = a.suspendedLanes, f = a.pingedLanes, g = c & 268435455;
        if (0 !== g) {
          var h = g & ~e;
          0 !== h ? d = tc(h) : (f &= g, 0 !== f && (d = tc(f)));
        } else g = c & ~e, 0 !== g ? d = tc(g) : 0 !== f && (d = tc(f));
        if (0 === d) return 0;
        if (0 !== b && b !== d && 0 === (b & e) && (e = d & -d, f = b & -b, e >= f || 16 === e && 0 !== (f & 4194240))) return b;
        0 !== (d & 4) && (d |= c & 16);
        b = a.entangledLanes;
        if (0 !== b) for (a = a.entanglements, b &= d; 0 < b; ) c = 31 - oc(b), e = 1 << c, d |= a[c], b &= ~e;
        return d;
      }
      function vc(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 4:
            return b + 250;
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
            return b + 5e3;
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
      function wc(a, b) {
        for (var c = a.suspendedLanes, d = a.pingedLanes, e = a.expirationTimes, f = a.pendingLanes; 0 < f; ) {
          var g = 31 - oc(f), h = 1 << g, k = e[g];
          if (-1 === k) {
            if (0 === (h & c) || 0 !== (h & d)) e[g] = vc(h, b);
          } else k <= b && (a.expiredLanes |= h);
          f &= ~h;
        }
      }
      function xc(a) {
        a = a.pendingLanes & -1073741825;
        return 0 !== a ? a : a & 1073741824 ? 1073741824 : 0;
      }
      function yc() {
        var a = rc;
        rc <<= 1;
        0 === (rc & 4194240) && (rc = 64);
        return a;
      }
      function zc(a) {
        for (var b = [], c = 0; 31 > c; c++) b.push(a);
        return b;
      }
      function Ac(a, b, c) {
        a.pendingLanes |= b;
        536870912 !== b && (a.suspendedLanes = 0, a.pingedLanes = 0);
        a = a.eventTimes;
        b = 31 - oc(b);
        a[b] = c;
      }
      function Bc(a, b) {
        var c = a.pendingLanes & ~b;
        a.pendingLanes = b;
        a.suspendedLanes = 0;
        a.pingedLanes = 0;
        a.expiredLanes &= b;
        a.mutableReadLanes &= b;
        a.entangledLanes &= b;
        b = a.entanglements;
        var d = a.eventTimes;
        for (a = a.expirationTimes; 0 < c; ) {
          var e = 31 - oc(c), f = 1 << e;
          b[e] = 0;
          d[e] = -1;
          a[e] = -1;
          c &= ~f;
        }
      }
      function Cc(a, b) {
        var c = a.entangledLanes |= b;
        for (a = a.entanglements; c; ) {
          var d = 31 - oc(c), e = 1 << d;
          e & b | a[d] & b && (a[d] |= b);
          c &= ~e;
        }
      }
      var C = 0;
      function Dc(a) {
        a &= -a;
        return 1 < a ? 4 < a ? 0 !== (a & 268435455) ? 16 : 536870912 : 4 : 1;
      }
      var Ec;
      var Fc;
      var Gc;
      var Hc;
      var Ic;
      var Jc = false;
      var Kc = [];
      var Lc = null;
      var Mc = null;
      var Nc = null;
      var Oc = /* @__PURE__ */ new Map();
      var Pc = /* @__PURE__ */ new Map();
      var Qc = [];
      var Rc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
      function Sc(a, b) {
        switch (a) {
          case "focusin":
          case "focusout":
            Lc = null;
            break;
          case "dragenter":
          case "dragleave":
            Mc = null;
            break;
          case "mouseover":
          case "mouseout":
            Nc = null;
            break;
          case "pointerover":
          case "pointerout":
            Oc.delete(b.pointerId);
            break;
          case "gotpointercapture":
          case "lostpointercapture":
            Pc.delete(b.pointerId);
        }
      }
      function Tc(a, b, c, d, e, f) {
        if (null === a || a.nativeEvent !== f) return a = { blockedOn: b, domEventName: c, eventSystemFlags: d, nativeEvent: f, targetContainers: [e] }, null !== b && (b = Cb(b), null !== b && Fc(b)), a;
        a.eventSystemFlags |= d;
        b = a.targetContainers;
        null !== e && -1 === b.indexOf(e) && b.push(e);
        return a;
      }
      function Uc(a, b, c, d, e) {
        switch (b) {
          case "focusin":
            return Lc = Tc(Lc, a, b, c, d, e), true;
          case "dragenter":
            return Mc = Tc(Mc, a, b, c, d, e), true;
          case "mouseover":
            return Nc = Tc(Nc, a, b, c, d, e), true;
          case "pointerover":
            var f = e.pointerId;
            Oc.set(f, Tc(Oc.get(f) || null, a, b, c, d, e));
            return true;
          case "gotpointercapture":
            return f = e.pointerId, Pc.set(f, Tc(Pc.get(f) || null, a, b, c, d, e)), true;
        }
        return false;
      }
      function Vc(a) {
        var b = Wc(a.target);
        if (null !== b) {
          var c = Vb(b);
          if (null !== c) {
            if (b = c.tag, 13 === b) {
              if (b = Wb(c), null !== b) {
                a.blockedOn = b;
                Ic(a.priority, function() {
                  Gc(c);
                });
                return;
              }
            } else if (3 === b && c.stateNode.current.memoizedState.isDehydrated) {
              a.blockedOn = 3 === c.tag ? c.stateNode.containerInfo : null;
              return;
            }
          }
        }
        a.blockedOn = null;
      }
      function Xc(a) {
        if (null !== a.blockedOn) return false;
        for (var b = a.targetContainers; 0 < b.length; ) {
          var c = Yc(a.domEventName, a.eventSystemFlags, b[0], a.nativeEvent);
          if (null === c) {
            c = a.nativeEvent;
            var d = new c.constructor(c.type, c);
            wb = d;
            c.target.dispatchEvent(d);
            wb = null;
          } else return b = Cb(c), null !== b && Fc(b), a.blockedOn = c, false;
          b.shift();
        }
        return true;
      }
      function Zc(a, b, c) {
        Xc(a) && c.delete(b);
      }
      function $c() {
        Jc = false;
        null !== Lc && Xc(Lc) && (Lc = null);
        null !== Mc && Xc(Mc) && (Mc = null);
        null !== Nc && Xc(Nc) && (Nc = null);
        Oc.forEach(Zc);
        Pc.forEach(Zc);
      }
      function ad(a, b) {
        a.blockedOn === b && (a.blockedOn = null, Jc || (Jc = true, ca.unstable_scheduleCallback(ca.unstable_NormalPriority, $c)));
      }
      function bd(a) {
        function b(b2) {
          return ad(b2, a);
        }
        if (0 < Kc.length) {
          ad(Kc[0], a);
          for (var c = 1; c < Kc.length; c++) {
            var d = Kc[c];
            d.blockedOn === a && (d.blockedOn = null);
          }
        }
        null !== Lc && ad(Lc, a);
        null !== Mc && ad(Mc, a);
        null !== Nc && ad(Nc, a);
        Oc.forEach(b);
        Pc.forEach(b);
        for (c = 0; c < Qc.length; c++) d = Qc[c], d.blockedOn === a && (d.blockedOn = null);
        for (; 0 < Qc.length && (c = Qc[0], null === c.blockedOn); ) Vc(c), null === c.blockedOn && Qc.shift();
      }
      var cd = ua.ReactCurrentBatchConfig;
      var dd = true;
      function ed(a, b, c, d) {
        var e = C, f = cd.transition;
        cd.transition = null;
        try {
          C = 1, fd(a, b, c, d);
        } finally {
          C = e, cd.transition = f;
        }
      }
      function gd(a, b, c, d) {
        var e = C, f = cd.transition;
        cd.transition = null;
        try {
          C = 4, fd(a, b, c, d);
        } finally {
          C = e, cd.transition = f;
        }
      }
      function fd(a, b, c, d) {
        if (dd) {
          var e = Yc(a, b, c, d);
          if (null === e) hd(a, b, d, id, c), Sc(a, d);
          else if (Uc(e, a, b, c, d)) d.stopPropagation();
          else if (Sc(a, d), b & 4 && -1 < Rc.indexOf(a)) {
            for (; null !== e; ) {
              var f = Cb(e);
              null !== f && Ec(f);
              f = Yc(a, b, c, d);
              null === f && hd(a, b, d, id, c);
              if (f === e) break;
              e = f;
            }
            null !== e && d.stopPropagation();
          } else hd(a, b, d, null, c);
        }
      }
      var id = null;
      function Yc(a, b, c, d) {
        id = null;
        a = xb(d);
        a = Wc(a);
        if (null !== a) if (b = Vb(a), null === b) a = null;
        else if (c = b.tag, 13 === c) {
          a = Wb(b);
          if (null !== a) return a;
          a = null;
        } else if (3 === c) {
          if (b.stateNode.current.memoizedState.isDehydrated) return 3 === b.tag ? b.stateNode.containerInfo : null;
          a = null;
        } else b !== a && (a = null);
        id = a;
        return null;
      }
      function jd(a) {
        switch (a) {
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
            switch (ec()) {
              case fc:
                return 1;
              case gc:
                return 4;
              case hc:
              case ic:
                return 16;
              case jc:
                return 536870912;
              default:
                return 16;
            }
          default:
            return 16;
        }
      }
      var kd = null;
      var ld = null;
      var md = null;
      function nd() {
        if (md) return md;
        var a, b = ld, c = b.length, d, e = "value" in kd ? kd.value : kd.textContent, f = e.length;
        for (a = 0; a < c && b[a] === e[a]; a++) ;
        var g = c - a;
        for (d = 1; d <= g && b[c - d] === e[f - d]; d++) ;
        return md = e.slice(a, 1 < d ? 1 - d : void 0);
      }
      function od(a) {
        var b = a.keyCode;
        "charCode" in a ? (a = a.charCode, 0 === a && 13 === b && (a = 13)) : a = b;
        10 === a && (a = 13);
        return 32 <= a || 13 === a ? a : 0;
      }
      function pd() {
        return true;
      }
      function qd() {
        return false;
      }
      function rd(a) {
        function b(b2, d, e, f, g) {
          this._reactName = b2;
          this._targetInst = e;
          this.type = d;
          this.nativeEvent = f;
          this.target = g;
          this.currentTarget = null;
          for (var c in a) a.hasOwnProperty(c) && (b2 = a[c], this[c] = b2 ? b2(f) : f[c]);
          this.isDefaultPrevented = (null != f.defaultPrevented ? f.defaultPrevented : false === f.returnValue) ? pd : qd;
          this.isPropagationStopped = qd;
          return this;
        }
        A(b.prototype, { preventDefault: function() {
          this.defaultPrevented = true;
          var a2 = this.nativeEvent;
          a2 && (a2.preventDefault ? a2.preventDefault() : "unknown" !== typeof a2.returnValue && (a2.returnValue = false), this.isDefaultPrevented = pd);
        }, stopPropagation: function() {
          var a2 = this.nativeEvent;
          a2 && (a2.stopPropagation ? a2.stopPropagation() : "unknown" !== typeof a2.cancelBubble && (a2.cancelBubble = true), this.isPropagationStopped = pd);
        }, persist: function() {
        }, isPersistent: pd });
        return b;
      }
      var sd = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(a) {
        return a.timeStamp || Date.now();
      }, defaultPrevented: 0, isTrusted: 0 };
      var td = rd(sd);
      var ud = A({}, sd, { view: 0, detail: 0 });
      var vd = rd(ud);
      var wd;
      var xd;
      var yd;
      var Ad = A({}, ud, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a) {
        return void 0 === a.relatedTarget ? a.fromElement === a.srcElement ? a.toElement : a.fromElement : a.relatedTarget;
      }, movementX: function(a) {
        if ("movementX" in a) return a.movementX;
        a !== yd && (yd && "mousemove" === a.type ? (wd = a.screenX - yd.screenX, xd = a.screenY - yd.screenY) : xd = wd = 0, yd = a);
        return wd;
      }, movementY: function(a) {
        return "movementY" in a ? a.movementY : xd;
      } });
      var Bd = rd(Ad);
      var Cd = A({}, Ad, { dataTransfer: 0 });
      var Dd = rd(Cd);
      var Ed = A({}, ud, { relatedTarget: 0 });
      var Fd = rd(Ed);
      var Gd = A({}, sd, { animationName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Hd = rd(Gd);
      var Id = A({}, sd, { clipboardData: function(a) {
        return "clipboardData" in a ? a.clipboardData : window.clipboardData;
      } });
      var Jd = rd(Id);
      var Kd = A({}, sd, { data: 0 });
      var Ld = rd(Kd);
      var Md = {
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
        MozPrintableKey: "Unidentified"
      };
      var Nd = {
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
        224: "Meta"
      };
      var Od = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
      function Pd(a) {
        var b = this.nativeEvent;
        return b.getModifierState ? b.getModifierState(a) : (a = Od[a]) ? !!b[a] : false;
      }
      function zd() {
        return Pd;
      }
      var Qd = A({}, ud, { key: function(a) {
        if (a.key) {
          var b = Md[a.key] || a.key;
          if ("Unidentified" !== b) return b;
        }
        return "keypress" === a.type ? (a = od(a), 13 === a ? "Enter" : String.fromCharCode(a)) : "keydown" === a.type || "keyup" === a.type ? Nd[a.keyCode] || "Unidentified" : "";
      }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(a) {
        return "keypress" === a.type ? od(a) : 0;
      }, keyCode: function(a) {
        return "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      }, which: function(a) {
        return "keypress" === a.type ? od(a) : "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      } });
      var Rd = rd(Qd);
      var Sd = A({}, Ad, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 });
      var Td = rd(Sd);
      var Ud = A({}, ud, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd });
      var Vd = rd(Ud);
      var Wd = A({}, sd, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Xd = rd(Wd);
      var Yd = A({}, Ad, {
        deltaX: function(a) {
          return "deltaX" in a ? a.deltaX : "wheelDeltaX" in a ? -a.wheelDeltaX : 0;
        },
        deltaY: function(a) {
          return "deltaY" in a ? a.deltaY : "wheelDeltaY" in a ? -a.wheelDeltaY : "wheelDelta" in a ? -a.wheelDelta : 0;
        },
        deltaZ: 0,
        deltaMode: 0
      });
      var Zd = rd(Yd);
      var $d = [9, 13, 27, 32];
      var ae = ia && "CompositionEvent" in window;
      var be = null;
      ia && "documentMode" in document && (be = document.documentMode);
      var ce = ia && "TextEvent" in window && !be;
      var de = ia && (!ae || be && 8 < be && 11 >= be);
      var ee = String.fromCharCode(32);
      var fe = false;
      function ge(a, b) {
        switch (a) {
          case "keyup":
            return -1 !== $d.indexOf(b.keyCode);
          case "keydown":
            return 229 !== b.keyCode;
          case "keypress":
          case "mousedown":
          case "focusout":
            return true;
          default:
            return false;
        }
      }
      function he(a) {
        a = a.detail;
        return "object" === typeof a && "data" in a ? a.data : null;
      }
      var ie = false;
      function je(a, b) {
        switch (a) {
          case "compositionend":
            return he(b);
          case "keypress":
            if (32 !== b.which) return null;
            fe = true;
            return ee;
          case "textInput":
            return a = b.data, a === ee && fe ? null : a;
          default:
            return null;
        }
      }
      function ke(a, b) {
        if (ie) return "compositionend" === a || !ae && ge(a, b) ? (a = nd(), md = ld = kd = null, ie = false, a) : null;
        switch (a) {
          case "paste":
            return null;
          case "keypress":
            if (!(b.ctrlKey || b.altKey || b.metaKey) || b.ctrlKey && b.altKey) {
              if (b.char && 1 < b.char.length) return b.char;
              if (b.which) return String.fromCharCode(b.which);
            }
            return null;
          case "compositionend":
            return de && "ko" !== b.locale ? null : b.data;
          default:
            return null;
        }
      }
      var le = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
      function me(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return "input" === b ? !!le[a.type] : "textarea" === b ? true : false;
      }
      function ne(a, b, c, d) {
        Eb(d);
        b = oe(b, "onChange");
        0 < b.length && (c = new td("onChange", "change", null, c, d), a.push({ event: c, listeners: b }));
      }
      var pe = null;
      var qe = null;
      function re(a) {
        se(a, 0);
      }
      function te(a) {
        var b = ue(a);
        if (Wa(b)) return a;
      }
      function ve(a, b) {
        if ("change" === a) return b;
      }
      var we = false;
      if (ia) {
        if (ia) {
          ye = "oninput" in document;
          if (!ye) {
            ze = document.createElement("div");
            ze.setAttribute("oninput", "return;");
            ye = "function" === typeof ze.oninput;
          }
          xe = ye;
        } else xe = false;
        we = xe && (!document.documentMode || 9 < document.documentMode);
      }
      var xe;
      var ye;
      var ze;
      function Ae() {
        pe && (pe.detachEvent("onpropertychange", Be), qe = pe = null);
      }
      function Be(a) {
        if ("value" === a.propertyName && te(qe)) {
          var b = [];
          ne(b, qe, a, xb(a));
          Jb(re, b);
        }
      }
      function Ce(a, b, c) {
        "focusin" === a ? (Ae(), pe = b, qe = c, pe.attachEvent("onpropertychange", Be)) : "focusout" === a && Ae();
      }
      function De(a) {
        if ("selectionchange" === a || "keyup" === a || "keydown" === a) return te(qe);
      }
      function Ee(a, b) {
        if ("click" === a) return te(b);
      }
      function Fe(a, b) {
        if ("input" === a || "change" === a) return te(b);
      }
      function Ge(a, b) {
        return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
      }
      var He = "function" === typeof Object.is ? Object.is : Ge;
      function Ie(a, b) {
        if (He(a, b)) return true;
        if ("object" !== typeof a || null === a || "object" !== typeof b || null === b) return false;
        var c = Object.keys(a), d = Object.keys(b);
        if (c.length !== d.length) return false;
        for (d = 0; d < c.length; d++) {
          var e = c[d];
          if (!ja.call(b, e) || !He(a[e], b[e])) return false;
        }
        return true;
      }
      function Je(a) {
        for (; a && a.firstChild; ) a = a.firstChild;
        return a;
      }
      function Ke(a, b) {
        var c = Je(a);
        a = 0;
        for (var d; c; ) {
          if (3 === c.nodeType) {
            d = a + c.textContent.length;
            if (a <= b && d >= b) return { node: c, offset: b - a };
            a = d;
          }
          a: {
            for (; c; ) {
              if (c.nextSibling) {
                c = c.nextSibling;
                break a;
              }
              c = c.parentNode;
            }
            c = void 0;
          }
          c = Je(c);
        }
      }
      function Le(a, b) {
        return a && b ? a === b ? true : a && 3 === a.nodeType ? false : b && 3 === b.nodeType ? Le(a, b.parentNode) : "contains" in a ? a.contains(b) : a.compareDocumentPosition ? !!(a.compareDocumentPosition(b) & 16) : false : false;
      }
      function Me() {
        for (var a = window, b = Xa(); b instanceof a.HTMLIFrameElement; ) {
          try {
            var c = "string" === typeof b.contentWindow.location.href;
          } catch (d) {
            c = false;
          }
          if (c) a = b.contentWindow;
          else break;
          b = Xa(a.document);
        }
        return b;
      }
      function Ne(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return b && ("input" === b && ("text" === a.type || "search" === a.type || "tel" === a.type || "url" === a.type || "password" === a.type) || "textarea" === b || "true" === a.contentEditable);
      }
      function Oe(a) {
        var b = Me(), c = a.focusedElem, d = a.selectionRange;
        if (b !== c && c && c.ownerDocument && Le(c.ownerDocument.documentElement, c)) {
          if (null !== d && Ne(c)) {
            if (b = d.start, a = d.end, void 0 === a && (a = b), "selectionStart" in c) c.selectionStart = b, c.selectionEnd = Math.min(a, c.value.length);
            else if (a = (b = c.ownerDocument || document) && b.defaultView || window, a.getSelection) {
              a = a.getSelection();
              var e = c.textContent.length, f = Math.min(d.start, e);
              d = void 0 === d.end ? f : Math.min(d.end, e);
              !a.extend && f > d && (e = d, d = f, f = e);
              e = Ke(c, f);
              var g = Ke(
                c,
                d
              );
              e && g && (1 !== a.rangeCount || a.anchorNode !== e.node || a.anchorOffset !== e.offset || a.focusNode !== g.node || a.focusOffset !== g.offset) && (b = b.createRange(), b.setStart(e.node, e.offset), a.removeAllRanges(), f > d ? (a.addRange(b), a.extend(g.node, g.offset)) : (b.setEnd(g.node, g.offset), a.addRange(b)));
            }
          }
          b = [];
          for (a = c; a = a.parentNode; ) 1 === a.nodeType && b.push({ element: a, left: a.scrollLeft, top: a.scrollTop });
          "function" === typeof c.focus && c.focus();
          for (c = 0; c < b.length; c++) a = b[c], a.element.scrollLeft = a.left, a.element.scrollTop = a.top;
        }
      }
      var Pe = ia && "documentMode" in document && 11 >= document.documentMode;
      var Qe = null;
      var Re = null;
      var Se = null;
      var Te = false;
      function Ue(a, b, c) {
        var d = c.window === c ? c.document : 9 === c.nodeType ? c : c.ownerDocument;
        Te || null == Qe || Qe !== Xa(d) || (d = Qe, "selectionStart" in d && Ne(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Se && Ie(Se, d) || (Se = d, d = oe(Re, "onSelect"), 0 < d.length && (b = new td("onSelect", "select", null, b, c), a.push({ event: b, listeners: d }), b.target = Qe)));
      }
      function Ve(a, b) {
        var c = {};
        c[a.toLowerCase()] = b.toLowerCase();
        c["Webkit" + a] = "webkit" + b;
        c["Moz" + a] = "moz" + b;
        return c;
      }
      var We = { animationend: Ve("Animation", "AnimationEnd"), animationiteration: Ve("Animation", "AnimationIteration"), animationstart: Ve("Animation", "AnimationStart"), transitionend: Ve("Transition", "TransitionEnd") };
      var Xe = {};
      var Ye = {};
      ia && (Ye = document.createElement("div").style, "AnimationEvent" in window || (delete We.animationend.animation, delete We.animationiteration.animation, delete We.animationstart.animation), "TransitionEvent" in window || delete We.transitionend.transition);
      function Ze(a) {
        if (Xe[a]) return Xe[a];
        if (!We[a]) return a;
        var b = We[a], c;
        for (c in b) if (b.hasOwnProperty(c) && c in Ye) return Xe[a] = b[c];
        return a;
      }
      var $e = Ze("animationend");
      var af = Ze("animationiteration");
      var bf = Ze("animationstart");
      var cf = Ze("transitionend");
      var df = /* @__PURE__ */ new Map();
      var ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
      function ff(a, b) {
        df.set(a, b);
        fa(b, [a]);
      }
      for (gf = 0; gf < ef.length; gf++) {
        hf = ef[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
        ff(jf, "on" + kf);
      }
      var hf;
      var jf;
      var kf;
      var gf;
      ff($e, "onAnimationEnd");
      ff(af, "onAnimationIteration");
      ff(bf, "onAnimationStart");
      ff("dblclick", "onDoubleClick");
      ff("focusin", "onFocus");
      ff("focusout", "onBlur");
      ff(cf, "onTransitionEnd");
      ha("onMouseEnter", ["mouseout", "mouseover"]);
      ha("onMouseLeave", ["mouseout", "mouseover"]);
      ha("onPointerEnter", ["pointerout", "pointerover"]);
      ha("onPointerLeave", ["pointerout", "pointerover"]);
      fa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
      fa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
      fa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
      fa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
      fa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
      fa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
      var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ");
      var mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
      function nf(a, b, c) {
        var d = a.type || "unknown-event";
        a.currentTarget = c;
        Ub(d, b, void 0, a);
        a.currentTarget = null;
      }
      function se(a, b) {
        b = 0 !== (b & 4);
        for (var c = 0; c < a.length; c++) {
          var d = a[c], e = d.event;
          d = d.listeners;
          a: {
            var f = void 0;
            if (b) for (var g = d.length - 1; 0 <= g; g--) {
              var h = d[g], k = h.instance, l = h.currentTarget;
              h = h.listener;
              if (k !== f && e.isPropagationStopped()) break a;
              nf(e, h, l);
              f = k;
            }
            else for (g = 0; g < d.length; g++) {
              h = d[g];
              k = h.instance;
              l = h.currentTarget;
              h = h.listener;
              if (k !== f && e.isPropagationStopped()) break a;
              nf(e, h, l);
              f = k;
            }
          }
        }
        if (Qb) throw a = Rb, Qb = false, Rb = null, a;
      }
      function D(a, b) {
        var c = b[of];
        void 0 === c && (c = b[of] = /* @__PURE__ */ new Set());
        var d = a + "__bubble";
        c.has(d) || (pf(b, a, 2, false), c.add(d));
      }
      function qf(a, b, c) {
        var d = 0;
        b && (d |= 4);
        pf(c, a, d, b);
      }
      var rf = "_reactListening" + Math.random().toString(36).slice(2);
      function sf(a) {
        if (!a[rf]) {
          a[rf] = true;
          da.forEach(function(b2) {
            "selectionchange" !== b2 && (mf.has(b2) || qf(b2, false, a), qf(b2, true, a));
          });
          var b = 9 === a.nodeType ? a : a.ownerDocument;
          null === b || b[rf] || (b[rf] = true, qf("selectionchange", false, b));
        }
      }
      function pf(a, b, c, d) {
        switch (jd(b)) {
          case 1:
            var e = ed;
            break;
          case 4:
            e = gd;
            break;
          default:
            e = fd;
        }
        c = e.bind(null, b, c, a);
        e = void 0;
        !Lb || "touchstart" !== b && "touchmove" !== b && "wheel" !== b || (e = true);
        d ? void 0 !== e ? a.addEventListener(b, c, { capture: true, passive: e }) : a.addEventListener(b, c, true) : void 0 !== e ? a.addEventListener(b, c, { passive: e }) : a.addEventListener(b, c, false);
      }
      function hd(a, b, c, d, e) {
        var f = d;
        if (0 === (b & 1) && 0 === (b & 2) && null !== d) a: for (; ; ) {
          if (null === d) return;
          var g = d.tag;
          if (3 === g || 4 === g) {
            var h = d.stateNode.containerInfo;
            if (h === e || 8 === h.nodeType && h.parentNode === e) break;
            if (4 === g) for (g = d.return; null !== g; ) {
              var k = g.tag;
              if (3 === k || 4 === k) {
                if (k = g.stateNode.containerInfo, k === e || 8 === k.nodeType && k.parentNode === e) return;
              }
              g = g.return;
            }
            for (; null !== h; ) {
              g = Wc(h);
              if (null === g) return;
              k = g.tag;
              if (5 === k || 6 === k) {
                d = f = g;
                continue a;
              }
              h = h.parentNode;
            }
          }
          d = d.return;
        }
        Jb(function() {
          var d2 = f, e2 = xb(c), g2 = [];
          a: {
            var h2 = df.get(a);
            if (void 0 !== h2) {
              var k2 = td, n2 = a;
              switch (a) {
                case "keypress":
                  if (0 === od(c)) break a;
                case "keydown":
                case "keyup":
                  k2 = Rd;
                  break;
                case "focusin":
                  n2 = "focus";
                  k2 = Fd;
                  break;
                case "focusout":
                  n2 = "blur";
                  k2 = Fd;
                  break;
                case "beforeblur":
                case "afterblur":
                  k2 = Fd;
                  break;
                case "click":
                  if (2 === c.button) break a;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                  k2 = Bd;
                  break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                  k2 = Dd;
                  break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                  k2 = Vd;
                  break;
                case $e:
                case af:
                case bf:
                  k2 = Hd;
                  break;
                case cf:
                  k2 = Xd;
                  break;
                case "scroll":
                  k2 = vd;
                  break;
                case "wheel":
                  k2 = Zd;
                  break;
                case "copy":
                case "cut":
                case "paste":
                  k2 = Jd;
                  break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                  k2 = Td;
              }
              var t2 = 0 !== (b & 4), J = !t2 && "scroll" === a, x = t2 ? null !== h2 ? h2 + "Capture" : null : h2;
              t2 = [];
              for (var w = d2, u; null !== w; ) {
                u = w;
                var F = u.stateNode;
                5 === u.tag && null !== F && (u = F, null !== x && (F = Kb(w, x), null != F && t2.push(tf(w, F, u))));
                if (J) break;
                w = w.return;
              }
              0 < t2.length && (h2 = new k2(h2, n2, null, c, e2), g2.push({ event: h2, listeners: t2 }));
            }
          }
          if (0 === (b & 7)) {
            a: {
              h2 = "mouseover" === a || "pointerover" === a;
              k2 = "mouseout" === a || "pointerout" === a;
              if (h2 && c !== wb && (n2 = c.relatedTarget || c.fromElement) && (Wc(n2) || n2[uf])) break a;
              if (k2 || h2) {
                h2 = e2.window === e2 ? e2 : (h2 = e2.ownerDocument) ? h2.defaultView || h2.parentWindow : window;
                if (k2) {
                  if (n2 = c.relatedTarget || c.toElement, k2 = d2, n2 = n2 ? Wc(n2) : null, null !== n2 && (J = Vb(n2), n2 !== J || 5 !== n2.tag && 6 !== n2.tag)) n2 = null;
                } else k2 = null, n2 = d2;
                if (k2 !== n2) {
                  t2 = Bd;
                  F = "onMouseLeave";
                  x = "onMouseEnter";
                  w = "mouse";
                  if ("pointerout" === a || "pointerover" === a) t2 = Td, F = "onPointerLeave", x = "onPointerEnter", w = "pointer";
                  J = null == k2 ? h2 : ue(k2);
                  u = null == n2 ? h2 : ue(n2);
                  h2 = new t2(F, w + "leave", k2, c, e2);
                  h2.target = J;
                  h2.relatedTarget = u;
                  F = null;
                  Wc(e2) === d2 && (t2 = new t2(x, w + "enter", n2, c, e2), t2.target = u, t2.relatedTarget = J, F = t2);
                  J = F;
                  if (k2 && n2) b: {
                    t2 = k2;
                    x = n2;
                    w = 0;
                    for (u = t2; u; u = vf(u)) w++;
                    u = 0;
                    for (F = x; F; F = vf(F)) u++;
                    for (; 0 < w - u; ) t2 = vf(t2), w--;
                    for (; 0 < u - w; ) x = vf(x), u--;
                    for (; w--; ) {
                      if (t2 === x || null !== x && t2 === x.alternate) break b;
                      t2 = vf(t2);
                      x = vf(x);
                    }
                    t2 = null;
                  }
                  else t2 = null;
                  null !== k2 && wf(g2, h2, k2, t2, false);
                  null !== n2 && null !== J && wf(g2, J, n2, t2, true);
                }
              }
            }
            a: {
              h2 = d2 ? ue(d2) : window;
              k2 = h2.nodeName && h2.nodeName.toLowerCase();
              if ("select" === k2 || "input" === k2 && "file" === h2.type) var na = ve;
              else if (me(h2)) if (we) na = Fe;
              else {
                na = De;
                var xa = Ce;
              }
              else (k2 = h2.nodeName) && "input" === k2.toLowerCase() && ("checkbox" === h2.type || "radio" === h2.type) && (na = Ee);
              if (na && (na = na(a, d2))) {
                ne(g2, na, c, e2);
                break a;
              }
              xa && xa(a, h2, d2);
              "focusout" === a && (xa = h2._wrapperState) && xa.controlled && "number" === h2.type && cb(h2, "number", h2.value);
            }
            xa = d2 ? ue(d2) : window;
            switch (a) {
              case "focusin":
                if (me(xa) || "true" === xa.contentEditable) Qe = xa, Re = d2, Se = null;
                break;
              case "focusout":
                Se = Re = Qe = null;
                break;
              case "mousedown":
                Te = true;
                break;
              case "contextmenu":
              case "mouseup":
              case "dragend":
                Te = false;
                Ue(g2, c, e2);
                break;
              case "selectionchange":
                if (Pe) break;
              case "keydown":
              case "keyup":
                Ue(g2, c, e2);
            }
            var $a;
            if (ae) b: {
              switch (a) {
                case "compositionstart":
                  var ba = "onCompositionStart";
                  break b;
                case "compositionend":
                  ba = "onCompositionEnd";
                  break b;
                case "compositionupdate":
                  ba = "onCompositionUpdate";
                  break b;
              }
              ba = void 0;
            }
            else ie ? ge(a, c) && (ba = "onCompositionEnd") : "keydown" === a && 229 === c.keyCode && (ba = "onCompositionStart");
            ba && (de && "ko" !== c.locale && (ie || "onCompositionStart" !== ba ? "onCompositionEnd" === ba && ie && ($a = nd()) : (kd = e2, ld = "value" in kd ? kd.value : kd.textContent, ie = true)), xa = oe(d2, ba), 0 < xa.length && (ba = new Ld(ba, a, null, c, e2), g2.push({ event: ba, listeners: xa }), $a ? ba.data = $a : ($a = he(c), null !== $a && (ba.data = $a))));
            if ($a = ce ? je(a, c) : ke(a, c)) d2 = oe(d2, "onBeforeInput"), 0 < d2.length && (e2 = new Ld("onBeforeInput", "beforeinput", null, c, e2), g2.push({ event: e2, listeners: d2 }), e2.data = $a);
          }
          se(g2, b);
        });
      }
      function tf(a, b, c) {
        return { instance: a, listener: b, currentTarget: c };
      }
      function oe(a, b) {
        for (var c = b + "Capture", d = []; null !== a; ) {
          var e = a, f = e.stateNode;
          5 === e.tag && null !== f && (e = f, f = Kb(a, c), null != f && d.unshift(tf(a, f, e)), f = Kb(a, b), null != f && d.push(tf(a, f, e)));
          a = a.return;
        }
        return d;
      }
      function vf(a) {
        if (null === a) return null;
        do
          a = a.return;
        while (a && 5 !== a.tag);
        return a ? a : null;
      }
      function wf(a, b, c, d, e) {
        for (var f = b._reactName, g = []; null !== c && c !== d; ) {
          var h = c, k = h.alternate, l = h.stateNode;
          if (null !== k && k === d) break;
          5 === h.tag && null !== l && (h = l, e ? (k = Kb(c, f), null != k && g.unshift(tf(c, k, h))) : e || (k = Kb(c, f), null != k && g.push(tf(c, k, h))));
          c = c.return;
        }
        0 !== g.length && a.push({ event: b, listeners: g });
      }
      var xf = /\r\n?/g;
      var yf = /\u0000|\uFFFD/g;
      function zf(a) {
        return ("string" === typeof a ? a : "" + a).replace(xf, "\n").replace(yf, "");
      }
      function Af(a, b, c) {
        b = zf(b);
        if (zf(a) !== b && c) throw Error(p(425));
      }
      function Bf() {
      }
      var Cf = null;
      var Df = null;
      function Ef(a, b) {
        return "textarea" === a || "noscript" === a || "string" === typeof b.children || "number" === typeof b.children || "object" === typeof b.dangerouslySetInnerHTML && null !== b.dangerouslySetInnerHTML && null != b.dangerouslySetInnerHTML.__html;
      }
      var Ff = "function" === typeof setTimeout ? setTimeout : void 0;
      var Gf = "function" === typeof clearTimeout ? clearTimeout : void 0;
      var Hf = "function" === typeof Promise ? Promise : void 0;
      var Jf = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof Hf ? function(a) {
        return Hf.resolve(null).then(a).catch(If);
      } : Ff;
      function If(a) {
        setTimeout(function() {
          throw a;
        });
      }
      function Kf(a, b) {
        var c = b, d = 0;
        do {
          var e = c.nextSibling;
          a.removeChild(c);
          if (e && 8 === e.nodeType) if (c = e.data, "/$" === c) {
            if (0 === d) {
              a.removeChild(e);
              bd(b);
              return;
            }
            d--;
          } else "$" !== c && "$?" !== c && "$!" !== c || d++;
          c = e;
        } while (c);
        bd(b);
      }
      function Lf(a) {
        for (; null != a; a = a.nextSibling) {
          var b = a.nodeType;
          if (1 === b || 3 === b) break;
          if (8 === b) {
            b = a.data;
            if ("$" === b || "$!" === b || "$?" === b) break;
            if ("/$" === b) return null;
          }
        }
        return a;
      }
      function Mf(a) {
        a = a.previousSibling;
        for (var b = 0; a; ) {
          if (8 === a.nodeType) {
            var c = a.data;
            if ("$" === c || "$!" === c || "$?" === c) {
              if (0 === b) return a;
              b--;
            } else "/$" === c && b++;
          }
          a = a.previousSibling;
        }
        return null;
      }
      var Nf = Math.random().toString(36).slice(2);
      var Of = "__reactFiber$" + Nf;
      var Pf = "__reactProps$" + Nf;
      var uf = "__reactContainer$" + Nf;
      var of = "__reactEvents$" + Nf;
      var Qf = "__reactListeners$" + Nf;
      var Rf = "__reactHandles$" + Nf;
      function Wc(a) {
        var b = a[Of];
        if (b) return b;
        for (var c = a.parentNode; c; ) {
          if (b = c[uf] || c[Of]) {
            c = b.alternate;
            if (null !== b.child || null !== c && null !== c.child) for (a = Mf(a); null !== a; ) {
              if (c = a[Of]) return c;
              a = Mf(a);
            }
            return b;
          }
          a = c;
          c = a.parentNode;
        }
        return null;
      }
      function Cb(a) {
        a = a[Of] || a[uf];
        return !a || 5 !== a.tag && 6 !== a.tag && 13 !== a.tag && 3 !== a.tag ? null : a;
      }
      function ue(a) {
        if (5 === a.tag || 6 === a.tag) return a.stateNode;
        throw Error(p(33));
      }
      function Db(a) {
        return a[Pf] || null;
      }
      var Sf = [];
      var Tf = -1;
      function Uf(a) {
        return { current: a };
      }
      function E(a) {
        0 > Tf || (a.current = Sf[Tf], Sf[Tf] = null, Tf--);
      }
      function G(a, b) {
        Tf++;
        Sf[Tf] = a.current;
        a.current = b;
      }
      var Vf = {};
      var H = Uf(Vf);
      var Wf = Uf(false);
      var Xf = Vf;
      function Yf(a, b) {
        var c = a.type.contextTypes;
        if (!c) return Vf;
        var d = a.stateNode;
        if (d && d.__reactInternalMemoizedUnmaskedChildContext === b) return d.__reactInternalMemoizedMaskedChildContext;
        var e = {}, f;
        for (f in c) e[f] = b[f];
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = b, a.__reactInternalMemoizedMaskedChildContext = e);
        return e;
      }
      function Zf(a) {
        a = a.childContextTypes;
        return null !== a && void 0 !== a;
      }
      function $f() {
        E(Wf);
        E(H);
      }
      function ag(a, b, c) {
        if (H.current !== Vf) throw Error(p(168));
        G(H, b);
        G(Wf, c);
      }
      function bg(a, b, c) {
        var d = a.stateNode;
        b = b.childContextTypes;
        if ("function" !== typeof d.getChildContext) return c;
        d = d.getChildContext();
        for (var e in d) if (!(e in b)) throw Error(p(108, Ra(a) || "Unknown", e));
        return A({}, c, d);
      }
      function cg(a) {
        a = (a = a.stateNode) && a.__reactInternalMemoizedMergedChildContext || Vf;
        Xf = H.current;
        G(H, a);
        G(Wf, Wf.current);
        return true;
      }
      function dg(a, b, c) {
        var d = a.stateNode;
        if (!d) throw Error(p(169));
        c ? (a = bg(a, b, Xf), d.__reactInternalMemoizedMergedChildContext = a, E(Wf), E(H), G(H, a)) : E(Wf);
        G(Wf, c);
      }
      var eg = null;
      var fg = false;
      var gg = false;
      function hg(a) {
        null === eg ? eg = [a] : eg.push(a);
      }
      function ig(a) {
        fg = true;
        hg(a);
      }
      function jg() {
        if (!gg && null !== eg) {
          gg = true;
          var a = 0, b = C;
          try {
            var c = eg;
            for (C = 1; a < c.length; a++) {
              var d = c[a];
              do
                d = d(true);
              while (null !== d);
            }
            eg = null;
            fg = false;
          } catch (e) {
            throw null !== eg && (eg = eg.slice(a + 1)), ac(fc, jg), e;
          } finally {
            C = b, gg = false;
          }
        }
        return null;
      }
      var kg = [];
      var lg = 0;
      var mg = null;
      var ng = 0;
      var og = [];
      var pg = 0;
      var qg = null;
      var rg = 1;
      var sg = "";
      function tg(a, b) {
        kg[lg++] = ng;
        kg[lg++] = mg;
        mg = a;
        ng = b;
      }
      function ug(a, b, c) {
        og[pg++] = rg;
        og[pg++] = sg;
        og[pg++] = qg;
        qg = a;
        var d = rg;
        a = sg;
        var e = 32 - oc(d) - 1;
        d &= ~(1 << e);
        c += 1;
        var f = 32 - oc(b) + e;
        if (30 < f) {
          var g = e - e % 5;
          f = (d & (1 << g) - 1).toString(32);
          d >>= g;
          e -= g;
          rg = 1 << 32 - oc(b) + e | c << e | d;
          sg = f + a;
        } else rg = 1 << f | c << e | d, sg = a;
      }
      function vg(a) {
        null !== a.return && (tg(a, 1), ug(a, 1, 0));
      }
      function wg(a) {
        for (; a === mg; ) mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
        for (; a === qg; ) qg = og[--pg], og[pg] = null, sg = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
      }
      var xg = null;
      var yg = null;
      var I = false;
      var zg = null;
      function Ag(a, b) {
        var c = Bg(5, null, null, 0);
        c.elementType = "DELETED";
        c.stateNode = b;
        c.return = a;
        b = a.deletions;
        null === b ? (a.deletions = [c], a.flags |= 16) : b.push(c);
      }
      function Cg(a, b) {
        switch (a.tag) {
          case 5:
            var c = a.type;
            b = 1 !== b.nodeType || c.toLowerCase() !== b.nodeName.toLowerCase() ? null : b;
            return null !== b ? (a.stateNode = b, xg = a, yg = Lf(b.firstChild), true) : false;
          case 6:
            return b = "" === a.pendingProps || 3 !== b.nodeType ? null : b, null !== b ? (a.stateNode = b, xg = a, yg = null, true) : false;
          case 13:
            return b = 8 !== b.nodeType ? null : b, null !== b ? (c = null !== qg ? { id: rg, overflow: sg } : null, a.memoizedState = { dehydrated: b, treeContext: c, retryLane: 1073741824 }, c = Bg(18, null, null, 0), c.stateNode = b, c.return = a, a.child = c, xg = a, yg = null, true) : false;
          default:
            return false;
        }
      }
      function Dg(a) {
        return 0 !== (a.mode & 1) && 0 === (a.flags & 128);
      }
      function Eg(a) {
        if (I) {
          var b = yg;
          if (b) {
            var c = b;
            if (!Cg(a, b)) {
              if (Dg(a)) throw Error(p(418));
              b = Lf(c.nextSibling);
              var d = xg;
              b && Cg(a, b) ? Ag(d, c) : (a.flags = a.flags & -4097 | 2, I = false, xg = a);
            }
          } else {
            if (Dg(a)) throw Error(p(418));
            a.flags = a.flags & -4097 | 2;
            I = false;
            xg = a;
          }
        }
      }
      function Fg(a) {
        for (a = a.return; null !== a && 5 !== a.tag && 3 !== a.tag && 13 !== a.tag; ) a = a.return;
        xg = a;
      }
      function Gg(a) {
        if (a !== xg) return false;
        if (!I) return Fg(a), I = true, false;
        var b;
        (b = 3 !== a.tag) && !(b = 5 !== a.tag) && (b = a.type, b = "head" !== b && "body" !== b && !Ef(a.type, a.memoizedProps));
        if (b && (b = yg)) {
          if (Dg(a)) throw Hg(), Error(p(418));
          for (; b; ) Ag(a, b), b = Lf(b.nextSibling);
        }
        Fg(a);
        if (13 === a.tag) {
          a = a.memoizedState;
          a = null !== a ? a.dehydrated : null;
          if (!a) throw Error(p(317));
          a: {
            a = a.nextSibling;
            for (b = 0; a; ) {
              if (8 === a.nodeType) {
                var c = a.data;
                if ("/$" === c) {
                  if (0 === b) {
                    yg = Lf(a.nextSibling);
                    break a;
                  }
                  b--;
                } else "$" !== c && "$!" !== c && "$?" !== c || b++;
              }
              a = a.nextSibling;
            }
            yg = null;
          }
        } else yg = xg ? Lf(a.stateNode.nextSibling) : null;
        return true;
      }
      function Hg() {
        for (var a = yg; a; ) a = Lf(a.nextSibling);
      }
      function Ig() {
        yg = xg = null;
        I = false;
      }
      function Jg(a) {
        null === zg ? zg = [a] : zg.push(a);
      }
      var Kg = ua.ReactCurrentBatchConfig;
      function Lg(a, b, c) {
        a = c.ref;
        if (null !== a && "function" !== typeof a && "object" !== typeof a) {
          if (c._owner) {
            c = c._owner;
            if (c) {
              if (1 !== c.tag) throw Error(p(309));
              var d = c.stateNode;
            }
            if (!d) throw Error(p(147, a));
            var e = d, f = "" + a;
            if (null !== b && null !== b.ref && "function" === typeof b.ref && b.ref._stringRef === f) return b.ref;
            b = function(a2) {
              var b2 = e.refs;
              null === a2 ? delete b2[f] : b2[f] = a2;
            };
            b._stringRef = f;
            return b;
          }
          if ("string" !== typeof a) throw Error(p(284));
          if (!c._owner) throw Error(p(290, a));
        }
        return a;
      }
      function Mg(a, b) {
        a = Object.prototype.toString.call(b);
        throw Error(p(31, "[object Object]" === a ? "object with keys {" + Object.keys(b).join(", ") + "}" : a));
      }
      function Ng(a) {
        var b = a._init;
        return b(a._payload);
      }
      function Og(a) {
        function b(b2, c2) {
          if (a) {
            var d2 = b2.deletions;
            null === d2 ? (b2.deletions = [c2], b2.flags |= 16) : d2.push(c2);
          }
        }
        function c(c2, d2) {
          if (!a) return null;
          for (; null !== d2; ) b(c2, d2), d2 = d2.sibling;
          return null;
        }
        function d(a2, b2) {
          for (a2 = /* @__PURE__ */ new Map(); null !== b2; ) null !== b2.key ? a2.set(b2.key, b2) : a2.set(b2.index, b2), b2 = b2.sibling;
          return a2;
        }
        function e(a2, b2) {
          a2 = Pg(a2, b2);
          a2.index = 0;
          a2.sibling = null;
          return a2;
        }
        function f(b2, c2, d2) {
          b2.index = d2;
          if (!a) return b2.flags |= 1048576, c2;
          d2 = b2.alternate;
          if (null !== d2) return d2 = d2.index, d2 < c2 ? (b2.flags |= 2, c2) : d2;
          b2.flags |= 2;
          return c2;
        }
        function g(b2) {
          a && null === b2.alternate && (b2.flags |= 2);
          return b2;
        }
        function h(a2, b2, c2, d2) {
          if (null === b2 || 6 !== b2.tag) return b2 = Qg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e(b2, c2);
          b2.return = a2;
          return b2;
        }
        function k(a2, b2, c2, d2) {
          var f2 = c2.type;
          if (f2 === ya) return m(a2, b2, c2.props.children, d2, c2.key);
          if (null !== b2 && (b2.elementType === f2 || "object" === typeof f2 && null !== f2 && f2.$$typeof === Ha && Ng(f2) === b2.type)) return d2 = e(b2, c2.props), d2.ref = Lg(a2, b2, c2), d2.return = a2, d2;
          d2 = Rg(c2.type, c2.key, c2.props, null, a2.mode, d2);
          d2.ref = Lg(a2, b2, c2);
          d2.return = a2;
          return d2;
        }
        function l(a2, b2, c2, d2) {
          if (null === b2 || 4 !== b2.tag || b2.stateNode.containerInfo !== c2.containerInfo || b2.stateNode.implementation !== c2.implementation) return b2 = Sg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e(b2, c2.children || []);
          b2.return = a2;
          return b2;
        }
        function m(a2, b2, c2, d2, f2) {
          if (null === b2 || 7 !== b2.tag) return b2 = Tg(c2, a2.mode, d2, f2), b2.return = a2, b2;
          b2 = e(b2, c2);
          b2.return = a2;
          return b2;
        }
        function q(a2, b2, c2) {
          if ("string" === typeof b2 && "" !== b2 || "number" === typeof b2) return b2 = Qg("" + b2, a2.mode, c2), b2.return = a2, b2;
          if ("object" === typeof b2 && null !== b2) {
            switch (b2.$$typeof) {
              case va:
                return c2 = Rg(b2.type, b2.key, b2.props, null, a2.mode, c2), c2.ref = Lg(a2, null, b2), c2.return = a2, c2;
              case wa:
                return b2 = Sg(b2, a2.mode, c2), b2.return = a2, b2;
              case Ha:
                var d2 = b2._init;
                return q(a2, d2(b2._payload), c2);
            }
            if (eb(b2) || Ka(b2)) return b2 = Tg(b2, a2.mode, c2, null), b2.return = a2, b2;
            Mg(a2, b2);
          }
          return null;
        }
        function r(a2, b2, c2, d2) {
          var e2 = null !== b2 ? b2.key : null;
          if ("string" === typeof c2 && "" !== c2 || "number" === typeof c2) return null !== e2 ? null : h(a2, b2, "" + c2, d2);
          if ("object" === typeof c2 && null !== c2) {
            switch (c2.$$typeof) {
              case va:
                return c2.key === e2 ? k(a2, b2, c2, d2) : null;
              case wa:
                return c2.key === e2 ? l(a2, b2, c2, d2) : null;
              case Ha:
                return e2 = c2._init, r(
                  a2,
                  b2,
                  e2(c2._payload),
                  d2
                );
            }
            if (eb(c2) || Ka(c2)) return null !== e2 ? null : m(a2, b2, c2, d2, null);
            Mg(a2, c2);
          }
          return null;
        }
        function y(a2, b2, c2, d2, e2) {
          if ("string" === typeof d2 && "" !== d2 || "number" === typeof d2) return a2 = a2.get(c2) || null, h(b2, a2, "" + d2, e2);
          if ("object" === typeof d2 && null !== d2) {
            switch (d2.$$typeof) {
              case va:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, k(b2, a2, d2, e2);
              case wa:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, l(b2, a2, d2, e2);
              case Ha:
                var f2 = d2._init;
                return y(a2, b2, c2, f2(d2._payload), e2);
            }
            if (eb(d2) || Ka(d2)) return a2 = a2.get(c2) || null, m(b2, a2, d2, e2, null);
            Mg(b2, d2);
          }
          return null;
        }
        function n2(e2, g2, h2, k2) {
          for (var l2 = null, m2 = null, u = g2, w = g2 = 0, x = null; null !== u && w < h2.length; w++) {
            u.index > w ? (x = u, u = null) : x = u.sibling;
            var n3 = r(e2, u, h2[w], k2);
            if (null === n3) {
              null === u && (u = x);
              break;
            }
            a && u && null === n3.alternate && b(e2, u);
            g2 = f(n3, g2, w);
            null === m2 ? l2 = n3 : m2.sibling = n3;
            m2 = n3;
            u = x;
          }
          if (w === h2.length) return c(e2, u), I && tg(e2, w), l2;
          if (null === u) {
            for (; w < h2.length; w++) u = q(e2, h2[w], k2), null !== u && (g2 = f(u, g2, w), null === m2 ? l2 = u : m2.sibling = u, m2 = u);
            I && tg(e2, w);
            return l2;
          }
          for (u = d(e2, u); w < h2.length; w++) x = y(u, e2, w, h2[w], k2), null !== x && (a && null !== x.alternate && u.delete(null === x.key ? w : x.key), g2 = f(x, g2, w), null === m2 ? l2 = x : m2.sibling = x, m2 = x);
          a && u.forEach(function(a2) {
            return b(e2, a2);
          });
          I && tg(e2, w);
          return l2;
        }
        function t2(e2, g2, h2, k2) {
          var l2 = Ka(h2);
          if ("function" !== typeof l2) throw Error(p(150));
          h2 = l2.call(h2);
          if (null == h2) throw Error(p(151));
          for (var u = l2 = null, m2 = g2, w = g2 = 0, x = null, n3 = h2.next(); null !== m2 && !n3.done; w++, n3 = h2.next()) {
            m2.index > w ? (x = m2, m2 = null) : x = m2.sibling;
            var t3 = r(e2, m2, n3.value, k2);
            if (null === t3) {
              null === m2 && (m2 = x);
              break;
            }
            a && m2 && null === t3.alternate && b(e2, m2);
            g2 = f(t3, g2, w);
            null === u ? l2 = t3 : u.sibling = t3;
            u = t3;
            m2 = x;
          }
          if (n3.done) return c(
            e2,
            m2
          ), I && tg(e2, w), l2;
          if (null === m2) {
            for (; !n3.done; w++, n3 = h2.next()) n3 = q(e2, n3.value, k2), null !== n3 && (g2 = f(n3, g2, w), null === u ? l2 = n3 : u.sibling = n3, u = n3);
            I && tg(e2, w);
            return l2;
          }
          for (m2 = d(e2, m2); !n3.done; w++, n3 = h2.next()) n3 = y(m2, e2, w, n3.value, k2), null !== n3 && (a && null !== n3.alternate && m2.delete(null === n3.key ? w : n3.key), g2 = f(n3, g2, w), null === u ? l2 = n3 : u.sibling = n3, u = n3);
          a && m2.forEach(function(a2) {
            return b(e2, a2);
          });
          I && tg(e2, w);
          return l2;
        }
        function J(a2, d2, f2, h2) {
          "object" === typeof f2 && null !== f2 && f2.type === ya && null === f2.key && (f2 = f2.props.children);
          if ("object" === typeof f2 && null !== f2) {
            switch (f2.$$typeof) {
              case va:
                a: {
                  for (var k2 = f2.key, l2 = d2; null !== l2; ) {
                    if (l2.key === k2) {
                      k2 = f2.type;
                      if (k2 === ya) {
                        if (7 === l2.tag) {
                          c(a2, l2.sibling);
                          d2 = e(l2, f2.props.children);
                          d2.return = a2;
                          a2 = d2;
                          break a;
                        }
                      } else if (l2.elementType === k2 || "object" === typeof k2 && null !== k2 && k2.$$typeof === Ha && Ng(k2) === l2.type) {
                        c(a2, l2.sibling);
                        d2 = e(l2, f2.props);
                        d2.ref = Lg(a2, l2, f2);
                        d2.return = a2;
                        a2 = d2;
                        break a;
                      }
                      c(a2, l2);
                      break;
                    } else b(a2, l2);
                    l2 = l2.sibling;
                  }
                  f2.type === ya ? (d2 = Tg(f2.props.children, a2.mode, h2, f2.key), d2.return = a2, a2 = d2) : (h2 = Rg(f2.type, f2.key, f2.props, null, a2.mode, h2), h2.ref = Lg(a2, d2, f2), h2.return = a2, a2 = h2);
                }
                return g(a2);
              case wa:
                a: {
                  for (l2 = f2.key; null !== d2; ) {
                    if (d2.key === l2) if (4 === d2.tag && d2.stateNode.containerInfo === f2.containerInfo && d2.stateNode.implementation === f2.implementation) {
                      c(a2, d2.sibling);
                      d2 = e(d2, f2.children || []);
                      d2.return = a2;
                      a2 = d2;
                      break a;
                    } else {
                      c(a2, d2);
                      break;
                    }
                    else b(a2, d2);
                    d2 = d2.sibling;
                  }
                  d2 = Sg(f2, a2.mode, h2);
                  d2.return = a2;
                  a2 = d2;
                }
                return g(a2);
              case Ha:
                return l2 = f2._init, J(a2, d2, l2(f2._payload), h2);
            }
            if (eb(f2)) return n2(a2, d2, f2, h2);
            if (Ka(f2)) return t2(a2, d2, f2, h2);
            Mg(a2, f2);
          }
          return "string" === typeof f2 && "" !== f2 || "number" === typeof f2 ? (f2 = "" + f2, null !== d2 && 6 === d2.tag ? (c(a2, d2.sibling), d2 = e(d2, f2), d2.return = a2, a2 = d2) : (c(a2, d2), d2 = Qg(f2, a2.mode, h2), d2.return = a2, a2 = d2), g(a2)) : c(a2, d2);
        }
        return J;
      }
      var Ug = Og(true);
      var Vg = Og(false);
      var Wg = Uf(null);
      var Xg = null;
      var Yg = null;
      var Zg = null;
      function $g() {
        Zg = Yg = Xg = null;
      }
      function ah(a) {
        var b = Wg.current;
        E(Wg);
        a._currentValue = b;
      }
      function bh(a, b, c) {
        for (; null !== a; ) {
          var d = a.alternate;
          (a.childLanes & b) !== b ? (a.childLanes |= b, null !== d && (d.childLanes |= b)) : null !== d && (d.childLanes & b) !== b && (d.childLanes |= b);
          if (a === c) break;
          a = a.return;
        }
      }
      function ch(a, b) {
        Xg = a;
        Zg = Yg = null;
        a = a.dependencies;
        null !== a && null !== a.firstContext && (0 !== (a.lanes & b) && (dh = true), a.firstContext = null);
      }
      function eh(a) {
        var b = a._currentValue;
        if (Zg !== a) if (a = { context: a, memoizedValue: b, next: null }, null === Yg) {
          if (null === Xg) throw Error(p(308));
          Yg = a;
          Xg.dependencies = { lanes: 0, firstContext: a };
        } else Yg = Yg.next = a;
        return b;
      }
      var fh = null;
      function gh(a) {
        null === fh ? fh = [a] : fh.push(a);
      }
      function hh(a, b, c, d) {
        var e = b.interleaved;
        null === e ? (c.next = c, gh(b)) : (c.next = e.next, e.next = c);
        b.interleaved = c;
        return ih(a, d);
      }
      function ih(a, b) {
        a.lanes |= b;
        var c = a.alternate;
        null !== c && (c.lanes |= b);
        c = a;
        for (a = a.return; null !== a; ) a.childLanes |= b, c = a.alternate, null !== c && (c.childLanes |= b), c = a, a = a.return;
        return 3 === c.tag ? c.stateNode : null;
      }
      var jh = false;
      function kh(a) {
        a.updateQueue = { baseState: a.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
      }
      function lh(a, b) {
        a = a.updateQueue;
        b.updateQueue === a && (b.updateQueue = { baseState: a.baseState, firstBaseUpdate: a.firstBaseUpdate, lastBaseUpdate: a.lastBaseUpdate, shared: a.shared, effects: a.effects });
      }
      function mh(a, b) {
        return { eventTime: a, lane: b, tag: 0, payload: null, callback: null, next: null };
      }
      function nh(a, b, c) {
        var d = a.updateQueue;
        if (null === d) return null;
        d = d.shared;
        if (0 !== (K & 2)) {
          var e = d.pending;
          null === e ? b.next = b : (b.next = e.next, e.next = b);
          d.pending = b;
          return ih(a, c);
        }
        e = d.interleaved;
        null === e ? (b.next = b, gh(d)) : (b.next = e.next, e.next = b);
        d.interleaved = b;
        return ih(a, c);
      }
      function oh(a, b, c) {
        b = b.updateQueue;
        if (null !== b && (b = b.shared, 0 !== (c & 4194240))) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc(a, c);
        }
      }
      function ph(a, b) {
        var c = a.updateQueue, d = a.alternate;
        if (null !== d && (d = d.updateQueue, c === d)) {
          var e = null, f = null;
          c = c.firstBaseUpdate;
          if (null !== c) {
            do {
              var g = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
              null === f ? e = f = g : f = f.next = g;
              c = c.next;
            } while (null !== c);
            null === f ? e = f = b : f = f.next = b;
          } else e = f = b;
          c = { baseState: d.baseState, firstBaseUpdate: e, lastBaseUpdate: f, shared: d.shared, effects: d.effects };
          a.updateQueue = c;
          return;
        }
        a = c.lastBaseUpdate;
        null === a ? c.firstBaseUpdate = b : a.next = b;
        c.lastBaseUpdate = b;
      }
      function qh(a, b, c, d) {
        var e = a.updateQueue;
        jh = false;
        var f = e.firstBaseUpdate, g = e.lastBaseUpdate, h = e.shared.pending;
        if (null !== h) {
          e.shared.pending = null;
          var k = h, l = k.next;
          k.next = null;
          null === g ? f = l : g.next = l;
          g = k;
          var m = a.alternate;
          null !== m && (m = m.updateQueue, h = m.lastBaseUpdate, h !== g && (null === h ? m.firstBaseUpdate = l : h.next = l, m.lastBaseUpdate = k));
        }
        if (null !== f) {
          var q = e.baseState;
          g = 0;
          m = l = k = null;
          h = f;
          do {
            var r = h.lane, y = h.eventTime;
            if ((d & r) === r) {
              null !== m && (m = m.next = {
                eventTime: y,
                lane: 0,
                tag: h.tag,
                payload: h.payload,
                callback: h.callback,
                next: null
              });
              a: {
                var n2 = a, t2 = h;
                r = b;
                y = c;
                switch (t2.tag) {
                  case 1:
                    n2 = t2.payload;
                    if ("function" === typeof n2) {
                      q = n2.call(y, q, r);
                      break a;
                    }
                    q = n2;
                    break a;
                  case 3:
                    n2.flags = n2.flags & -65537 | 128;
                  case 0:
                    n2 = t2.payload;
                    r = "function" === typeof n2 ? n2.call(y, q, r) : n2;
                    if (null === r || void 0 === r) break a;
                    q = A({}, q, r);
                    break a;
                  case 2:
                    jh = true;
                }
              }
              null !== h.callback && 0 !== h.lane && (a.flags |= 64, r = e.effects, null === r ? e.effects = [h] : r.push(h));
            } else y = { eventTime: y, lane: r, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, null === m ? (l = m = y, k = q) : m = m.next = y, g |= r;
            h = h.next;
            if (null === h) if (h = e.shared.pending, null === h) break;
            else r = h, h = r.next, r.next = null, e.lastBaseUpdate = r, e.shared.pending = null;
          } while (1);
          null === m && (k = q);
          e.baseState = k;
          e.firstBaseUpdate = l;
          e.lastBaseUpdate = m;
          b = e.shared.interleaved;
          if (null !== b) {
            e = b;
            do
              g |= e.lane, e = e.next;
            while (e !== b);
          } else null === f && (e.shared.lanes = 0);
          rh |= g;
          a.lanes = g;
          a.memoizedState = q;
        }
      }
      function sh(a, b, c) {
        a = b.effects;
        b.effects = null;
        if (null !== a) for (b = 0; b < a.length; b++) {
          var d = a[b], e = d.callback;
          if (null !== e) {
            d.callback = null;
            d = c;
            if ("function" !== typeof e) throw Error(p(191, e));
            e.call(d);
          }
        }
      }
      var th = {};
      var uh = Uf(th);
      var vh = Uf(th);
      var wh = Uf(th);
      function xh(a) {
        if (a === th) throw Error(p(174));
        return a;
      }
      function yh(a, b) {
        G(wh, b);
        G(vh, a);
        G(uh, th);
        a = b.nodeType;
        switch (a) {
          case 9:
          case 11:
            b = (b = b.documentElement) ? b.namespaceURI : lb(null, "");
            break;
          default:
            a = 8 === a ? b.parentNode : b, b = a.namespaceURI || null, a = a.tagName, b = lb(b, a);
        }
        E(uh);
        G(uh, b);
      }
      function zh() {
        E(uh);
        E(vh);
        E(wh);
      }
      function Ah(a) {
        xh(wh.current);
        var b = xh(uh.current);
        var c = lb(b, a.type);
        b !== c && (G(vh, a), G(uh, c));
      }
      function Bh(a) {
        vh.current === a && (E(uh), E(vh));
      }
      var L = Uf(0);
      function Ch(a) {
        for (var b = a; null !== b; ) {
          if (13 === b.tag) {
            var c = b.memoizedState;
            if (null !== c && (c = c.dehydrated, null === c || "$?" === c.data || "$!" === c.data)) return b;
          } else if (19 === b.tag && void 0 !== b.memoizedProps.revealOrder) {
            if (0 !== (b.flags & 128)) return b;
          } else if (null !== b.child) {
            b.child.return = b;
            b = b.child;
            continue;
          }
          if (b === a) break;
          for (; null === b.sibling; ) {
            if (null === b.return || b.return === a) return null;
            b = b.return;
          }
          b.sibling.return = b.return;
          b = b.sibling;
        }
        return null;
      }
      var Dh = [];
      function Eh() {
        for (var a = 0; a < Dh.length; a++) Dh[a]._workInProgressVersionPrimary = null;
        Dh.length = 0;
      }
      var Fh = ua.ReactCurrentDispatcher;
      var Gh = ua.ReactCurrentBatchConfig;
      var Hh = 0;
      var M = null;
      var N = null;
      var O = null;
      var Ih = false;
      var Jh = false;
      var Kh = 0;
      var Lh = 0;
      function P() {
        throw Error(p(321));
      }
      function Mh(a, b) {
        if (null === b) return false;
        for (var c = 0; c < b.length && c < a.length; c++) if (!He(a[c], b[c])) return false;
        return true;
      }
      function Nh(a, b, c, d, e, f) {
        Hh = f;
        M = b;
        b.memoizedState = null;
        b.updateQueue = null;
        b.lanes = 0;
        Fh.current = null === a || null === a.memoizedState ? Oh : Ph;
        a = c(d, e);
        if (Jh) {
          f = 0;
          do {
            Jh = false;
            Kh = 0;
            if (25 <= f) throw Error(p(301));
            f += 1;
            O = N = null;
            b.updateQueue = null;
            Fh.current = Qh;
            a = c(d, e);
          } while (Jh);
        }
        Fh.current = Rh;
        b = null !== N && null !== N.next;
        Hh = 0;
        O = N = M = null;
        Ih = false;
        if (b) throw Error(p(300));
        return a;
      }
      function Sh() {
        var a = 0 !== Kh;
        Kh = 0;
        return a;
      }
      function Th() {
        var a = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
        null === O ? M.memoizedState = O = a : O = O.next = a;
        return O;
      }
      function Uh() {
        if (null === N) {
          var a = M.alternate;
          a = null !== a ? a.memoizedState : null;
        } else a = N.next;
        var b = null === O ? M.memoizedState : O.next;
        if (null !== b) O = b, N = a;
        else {
          if (null === a) throw Error(p(310));
          N = a;
          a = { memoizedState: N.memoizedState, baseState: N.baseState, baseQueue: N.baseQueue, queue: N.queue, next: null };
          null === O ? M.memoizedState = O = a : O = O.next = a;
        }
        return O;
      }
      function Vh(a, b) {
        return "function" === typeof b ? b(a) : b;
      }
      function Wh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = N, e = d.baseQueue, f = c.pending;
        if (null !== f) {
          if (null !== e) {
            var g = e.next;
            e.next = f.next;
            f.next = g;
          }
          d.baseQueue = e = f;
          c.pending = null;
        }
        if (null !== e) {
          f = e.next;
          d = d.baseState;
          var h = g = null, k = null, l = f;
          do {
            var m = l.lane;
            if ((Hh & m) === m) null !== k && (k = k.next = { lane: 0, action: l.action, hasEagerState: l.hasEagerState, eagerState: l.eagerState, next: null }), d = l.hasEagerState ? l.eagerState : a(d, l.action);
            else {
              var q = {
                lane: m,
                action: l.action,
                hasEagerState: l.hasEagerState,
                eagerState: l.eagerState,
                next: null
              };
              null === k ? (h = k = q, g = d) : k = k.next = q;
              M.lanes |= m;
              rh |= m;
            }
            l = l.next;
          } while (null !== l && l !== f);
          null === k ? g = d : k.next = h;
          He(d, b.memoizedState) || (dh = true);
          b.memoizedState = d;
          b.baseState = g;
          b.baseQueue = k;
          c.lastRenderedState = d;
        }
        a = c.interleaved;
        if (null !== a) {
          e = a;
          do
            f = e.lane, M.lanes |= f, rh |= f, e = e.next;
          while (e !== a);
        } else null === e && (c.lanes = 0);
        return [b.memoizedState, c.dispatch];
      }
      function Xh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = c.dispatch, e = c.pending, f = b.memoizedState;
        if (null !== e) {
          c.pending = null;
          var g = e = e.next;
          do
            f = a(f, g.action), g = g.next;
          while (g !== e);
          He(f, b.memoizedState) || (dh = true);
          b.memoizedState = f;
          null === b.baseQueue && (b.baseState = f);
          c.lastRenderedState = f;
        }
        return [f, d];
      }
      function Yh() {
      }
      function Zh(a, b) {
        var c = M, d = Uh(), e = b(), f = !He(d.memoizedState, e);
        f && (d.memoizedState = e, dh = true);
        d = d.queue;
        $h(ai.bind(null, c, d, a), [a]);
        if (d.getSnapshot !== b || f || null !== O && O.memoizedState.tag & 1) {
          c.flags |= 2048;
          bi(9, ci.bind(null, c, d, e, b), void 0, null);
          if (null === Q) throw Error(p(349));
          0 !== (Hh & 30) || di(c, b, e);
        }
        return e;
      }
      function di(a, b, c) {
        a.flags |= 16384;
        a = { getSnapshot: b, value: c };
        b = M.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.stores = [a]) : (c = b.stores, null === c ? b.stores = [a] : c.push(a));
      }
      function ci(a, b, c, d) {
        b.value = c;
        b.getSnapshot = d;
        ei(b) && fi(a);
      }
      function ai(a, b, c) {
        return c(function() {
          ei(b) && fi(a);
        });
      }
      function ei(a) {
        var b = a.getSnapshot;
        a = a.value;
        try {
          var c = b();
          return !He(a, c);
        } catch (d) {
          return true;
        }
      }
      function fi(a) {
        var b = ih(a, 1);
        null !== b && gi(b, a, 1, -1);
      }
      function hi(a) {
        var b = Th();
        "function" === typeof a && (a = a());
        b.memoizedState = b.baseState = a;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: a };
        b.queue = a;
        a = a.dispatch = ii.bind(null, M, a);
        return [b.memoizedState, a];
      }
      function bi(a, b, c, d) {
        a = { tag: a, create: b, destroy: c, deps: d, next: null };
        b = M.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.lastEffect = a.next = a) : (c = b.lastEffect, null === c ? b.lastEffect = a.next = a : (d = c.next, c.next = a, a.next = d, b.lastEffect = a));
        return a;
      }
      function ji() {
        return Uh().memoizedState;
      }
      function ki(a, b, c, d) {
        var e = Th();
        M.flags |= a;
        e.memoizedState = bi(1 | b, c, void 0, void 0 === d ? null : d);
      }
      function li(a, b, c, d) {
        var e = Uh();
        d = void 0 === d ? null : d;
        var f = void 0;
        if (null !== N) {
          var g = N.memoizedState;
          f = g.destroy;
          if (null !== d && Mh(d, g.deps)) {
            e.memoizedState = bi(b, c, f, d);
            return;
          }
        }
        M.flags |= a;
        e.memoizedState = bi(1 | b, c, f, d);
      }
      function mi(a, b) {
        return ki(8390656, 8, a, b);
      }
      function $h(a, b) {
        return li(2048, 8, a, b);
      }
      function ni(a, b) {
        return li(4, 2, a, b);
      }
      function oi(a, b) {
        return li(4, 4, a, b);
      }
      function pi(a, b) {
        if ("function" === typeof b) return a = a(), b(a), function() {
          b(null);
        };
        if (null !== b && void 0 !== b) return a = a(), b.current = a, function() {
          b.current = null;
        };
      }
      function qi(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return li(4, 4, pi.bind(null, b, a), c);
      }
      function ri() {
      }
      function si(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        c.memoizedState = [a, b];
        return a;
      }
      function ti(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        a = a();
        c.memoizedState = [a, b];
        return a;
      }
      function ui(a, b, c) {
        if (0 === (Hh & 21)) return a.baseState && (a.baseState = false, dh = true), a.memoizedState = c;
        He(c, b) || (c = yc(), M.lanes |= c, rh |= c, a.baseState = true);
        return b;
      }
      function vi(a, b) {
        var c = C;
        C = 0 !== c && 4 > c ? c : 4;
        a(true);
        var d = Gh.transition;
        Gh.transition = {};
        try {
          a(false), b();
        } finally {
          C = c, Gh.transition = d;
        }
      }
      function wi() {
        return Uh().memoizedState;
      }
      function xi(a, b, c) {
        var d = yi(a);
        c = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi(a)) Ai(b, c);
        else if (c = hh(a, b, c, d), null !== c) {
          var e = R();
          gi(c, a, d, e);
          Bi(c, b, d);
        }
      }
      function ii(a, b, c) {
        var d = yi(a), e = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi(a)) Ai(b, e);
        else {
          var f = a.alternate;
          if (0 === a.lanes && (null === f || 0 === f.lanes) && (f = b.lastRenderedReducer, null !== f)) try {
            var g = b.lastRenderedState, h = f(g, c);
            e.hasEagerState = true;
            e.eagerState = h;
            if (He(h, g)) {
              var k = b.interleaved;
              null === k ? (e.next = e, gh(b)) : (e.next = k.next, k.next = e);
              b.interleaved = e;
              return;
            }
          } catch (l) {
          } finally {
          }
          c = hh(a, b, e, d);
          null !== c && (e = R(), gi(c, a, d, e), Bi(c, b, d));
        }
      }
      function zi(a) {
        var b = a.alternate;
        return a === M || null !== b && b === M;
      }
      function Ai(a, b) {
        Jh = Ih = true;
        var c = a.pending;
        null === c ? b.next = b : (b.next = c.next, c.next = b);
        a.pending = b;
      }
      function Bi(a, b, c) {
        if (0 !== (c & 4194240)) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc(a, c);
        }
      }
      var Rh = { readContext: eh, useCallback: P, useContext: P, useEffect: P, useImperativeHandle: P, useInsertionEffect: P, useLayoutEffect: P, useMemo: P, useReducer: P, useRef: P, useState: P, useDebugValue: P, useDeferredValue: P, useTransition: P, useMutableSource: P, useSyncExternalStore: P, useId: P, unstable_isNewReconciler: false };
      var Oh = { readContext: eh, useCallback: function(a, b) {
        Th().memoizedState = [a, void 0 === b ? null : b];
        return a;
      }, useContext: eh, useEffect: mi, useImperativeHandle: function(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return ki(
          4194308,
          4,
          pi.bind(null, b, a),
          c
        );
      }, useLayoutEffect: function(a, b) {
        return ki(4194308, 4, a, b);
      }, useInsertionEffect: function(a, b) {
        return ki(4, 2, a, b);
      }, useMemo: function(a, b) {
        var c = Th();
        b = void 0 === b ? null : b;
        a = a();
        c.memoizedState = [a, b];
        return a;
      }, useReducer: function(a, b, c) {
        var d = Th();
        b = void 0 !== c ? c(b) : b;
        d.memoizedState = d.baseState = b;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: a, lastRenderedState: b };
        d.queue = a;
        a = a.dispatch = xi.bind(null, M, a);
        return [d.memoizedState, a];
      }, useRef: function(a) {
        var b = Th();
        a = { current: a };
        return b.memoizedState = a;
      }, useState: hi, useDebugValue: ri, useDeferredValue: function(a) {
        return Th().memoizedState = a;
      }, useTransition: function() {
        var a = hi(false), b = a[0];
        a = vi.bind(null, a[1]);
        Th().memoizedState = a;
        return [b, a];
      }, useMutableSource: function() {
      }, useSyncExternalStore: function(a, b, c) {
        var d = M, e = Th();
        if (I) {
          if (void 0 === c) throw Error(p(407));
          c = c();
        } else {
          c = b();
          if (null === Q) throw Error(p(349));
          0 !== (Hh & 30) || di(d, b, c);
        }
        e.memoizedState = c;
        var f = { value: c, getSnapshot: b };
        e.queue = f;
        mi(ai.bind(
          null,
          d,
          f,
          a
        ), [a]);
        d.flags |= 2048;
        bi(9, ci.bind(null, d, f, c, b), void 0, null);
        return c;
      }, useId: function() {
        var a = Th(), b = Q.identifierPrefix;
        if (I) {
          var c = sg;
          var d = rg;
          c = (d & ~(1 << 32 - oc(d) - 1)).toString(32) + c;
          b = ":" + b + "R" + c;
          c = Kh++;
          0 < c && (b += "H" + c.toString(32));
          b += ":";
        } else c = Lh++, b = ":" + b + "r" + c.toString(32) + ":";
        return a.memoizedState = b;
      }, unstable_isNewReconciler: false };
      var Ph = {
        readContext: eh,
        useCallback: si,
        useContext: eh,
        useEffect: $h,
        useImperativeHandle: qi,
        useInsertionEffect: ni,
        useLayoutEffect: oi,
        useMemo: ti,
        useReducer: Wh,
        useRef: ji,
        useState: function() {
          return Wh(Vh);
        },
        useDebugValue: ri,
        useDeferredValue: function(a) {
          var b = Uh();
          return ui(b, N.memoizedState, a);
        },
        useTransition: function() {
          var a = Wh(Vh)[0], b = Uh().memoizedState;
          return [a, b];
        },
        useMutableSource: Yh,
        useSyncExternalStore: Zh,
        useId: wi,
        unstable_isNewReconciler: false
      };
      var Qh = { readContext: eh, useCallback: si, useContext: eh, useEffect: $h, useImperativeHandle: qi, useInsertionEffect: ni, useLayoutEffect: oi, useMemo: ti, useReducer: Xh, useRef: ji, useState: function() {
        return Xh(Vh);
      }, useDebugValue: ri, useDeferredValue: function(a) {
        var b = Uh();
        return null === N ? b.memoizedState = a : ui(b, N.memoizedState, a);
      }, useTransition: function() {
        var a = Xh(Vh)[0], b = Uh().memoizedState;
        return [a, b];
      }, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi, unstable_isNewReconciler: false };
      function Ci(a, b) {
        if (a && a.defaultProps) {
          b = A({}, b);
          a = a.defaultProps;
          for (var c in a) void 0 === b[c] && (b[c] = a[c]);
          return b;
        }
        return b;
      }
      function Di(a, b, c, d) {
        b = a.memoizedState;
        c = c(d, b);
        c = null === c || void 0 === c ? b : A({}, b, c);
        a.memoizedState = c;
        0 === a.lanes && (a.updateQueue.baseState = c);
      }
      var Ei = { isMounted: function(a) {
        return (a = a._reactInternals) ? Vb(a) === a : false;
      }, enqueueSetState: function(a, b, c) {
        a = a._reactInternals;
        var d = R(), e = yi(a), f = mh(d, e);
        f.payload = b;
        void 0 !== c && null !== c && (f.callback = c);
        b = nh(a, f, e);
        null !== b && (gi(b, a, e, d), oh(b, a, e));
      }, enqueueReplaceState: function(a, b, c) {
        a = a._reactInternals;
        var d = R(), e = yi(a), f = mh(d, e);
        f.tag = 1;
        f.payload = b;
        void 0 !== c && null !== c && (f.callback = c);
        b = nh(a, f, e);
        null !== b && (gi(b, a, e, d), oh(b, a, e));
      }, enqueueForceUpdate: function(a, b) {
        a = a._reactInternals;
        var c = R(), d = yi(a), e = mh(c, d);
        e.tag = 2;
        void 0 !== b && null !== b && (e.callback = b);
        b = nh(a, e, d);
        null !== b && (gi(b, a, d, c), oh(b, a, d));
      } };
      function Fi(a, b, c, d, e, f, g) {
        a = a.stateNode;
        return "function" === typeof a.shouldComponentUpdate ? a.shouldComponentUpdate(d, f, g) : b.prototype && b.prototype.isPureReactComponent ? !Ie(c, d) || !Ie(e, f) : true;
      }
      function Gi(a, b, c) {
        var d = false, e = Vf;
        var f = b.contextType;
        "object" === typeof f && null !== f ? f = eh(f) : (e = Zf(b) ? Xf : H.current, d = b.contextTypes, f = (d = null !== d && void 0 !== d) ? Yf(a, e) : Vf);
        b = new b(c, f);
        a.memoizedState = null !== b.state && void 0 !== b.state ? b.state : null;
        b.updater = Ei;
        a.stateNode = b;
        b._reactInternals = a;
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = e, a.__reactInternalMemoizedMaskedChildContext = f);
        return b;
      }
      function Hi(a, b, c, d) {
        a = b.state;
        "function" === typeof b.componentWillReceiveProps && b.componentWillReceiveProps(c, d);
        "function" === typeof b.UNSAFE_componentWillReceiveProps && b.UNSAFE_componentWillReceiveProps(c, d);
        b.state !== a && Ei.enqueueReplaceState(b, b.state, null);
      }
      function Ii(a, b, c, d) {
        var e = a.stateNode;
        e.props = c;
        e.state = a.memoizedState;
        e.refs = {};
        kh(a);
        var f = b.contextType;
        "object" === typeof f && null !== f ? e.context = eh(f) : (f = Zf(b) ? Xf : H.current, e.context = Yf(a, f));
        e.state = a.memoizedState;
        f = b.getDerivedStateFromProps;
        "function" === typeof f && (Di(a, b, f, c), e.state = a.memoizedState);
        "function" === typeof b.getDerivedStateFromProps || "function" === typeof e.getSnapshotBeforeUpdate || "function" !== typeof e.UNSAFE_componentWillMount && "function" !== typeof e.componentWillMount || (b = e.state, "function" === typeof e.componentWillMount && e.componentWillMount(), "function" === typeof e.UNSAFE_componentWillMount && e.UNSAFE_componentWillMount(), b !== e.state && Ei.enqueueReplaceState(e, e.state, null), qh(a, c, e, d), e.state = a.memoizedState);
        "function" === typeof e.componentDidMount && (a.flags |= 4194308);
      }
      function Ji(a, b) {
        try {
          var c = "", d = b;
          do
            c += Pa(d), d = d.return;
          while (d);
          var e = c;
        } catch (f) {
          e = "\nError generating stack: " + f.message + "\n" + f.stack;
        }
        return { value: a, source: b, stack: e, digest: null };
      }
      function Ki(a, b, c) {
        return { value: a, source: null, stack: null != c ? c : null, digest: null != b ? b : null };
      }
      function Li(a, b) {
        try {
          console.error(b.value);
        } catch (c) {
          setTimeout(function() {
            throw c;
          });
        }
      }
      var Mi = "function" === typeof WeakMap ? WeakMap : Map;
      function Ni(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        c.payload = { element: null };
        var d = b.value;
        c.callback = function() {
          Oi || (Oi = true, Pi = d);
          Li(a, b);
        };
        return c;
      }
      function Qi(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        var d = a.type.getDerivedStateFromError;
        if ("function" === typeof d) {
          var e = b.value;
          c.payload = function() {
            return d(e);
          };
          c.callback = function() {
            Li(a, b);
          };
        }
        var f = a.stateNode;
        null !== f && "function" === typeof f.componentDidCatch && (c.callback = function() {
          Li(a, b);
          "function" !== typeof d && (null === Ri ? Ri = /* @__PURE__ */ new Set([this]) : Ri.add(this));
          var c2 = b.stack;
          this.componentDidCatch(b.value, { componentStack: null !== c2 ? c2 : "" });
        });
        return c;
      }
      function Si(a, b, c) {
        var d = a.pingCache;
        if (null === d) {
          d = a.pingCache = new Mi();
          var e = /* @__PURE__ */ new Set();
          d.set(b, e);
        } else e = d.get(b), void 0 === e && (e = /* @__PURE__ */ new Set(), d.set(b, e));
        e.has(c) || (e.add(c), a = Ti.bind(null, a, b, c), b.then(a, a));
      }
      function Ui(a) {
        do {
          var b;
          if (b = 13 === a.tag) b = a.memoizedState, b = null !== b ? null !== b.dehydrated ? true : false : true;
          if (b) return a;
          a = a.return;
        } while (null !== a);
        return null;
      }
      function Vi(a, b, c, d, e) {
        if (0 === (a.mode & 1)) return a === b ? a.flags |= 65536 : (a.flags |= 128, c.flags |= 131072, c.flags &= -52805, 1 === c.tag && (null === c.alternate ? c.tag = 17 : (b = mh(-1, 1), b.tag = 2, nh(c, b, 1))), c.lanes |= 1), a;
        a.flags |= 65536;
        a.lanes = e;
        return a;
      }
      var Wi = ua.ReactCurrentOwner;
      var dh = false;
      function Xi(a, b, c, d) {
        b.child = null === a ? Vg(b, null, c, d) : Ug(b, a.child, c, d);
      }
      function Yi(a, b, c, d, e) {
        c = c.render;
        var f = b.ref;
        ch(b, e);
        d = Nh(a, b, c, d, f, e);
        c = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
        I && c && vg(b);
        b.flags |= 1;
        Xi(a, b, d, e);
        return b.child;
      }
      function $i(a, b, c, d, e) {
        if (null === a) {
          var f = c.type;
          if ("function" === typeof f && !aj(f) && void 0 === f.defaultProps && null === c.compare && void 0 === c.defaultProps) return b.tag = 15, b.type = f, bj(a, b, f, d, e);
          a = Rg(c.type, null, d, b, b.mode, e);
          a.ref = b.ref;
          a.return = b;
          return b.child = a;
        }
        f = a.child;
        if (0 === (a.lanes & e)) {
          var g = f.memoizedProps;
          c = c.compare;
          c = null !== c ? c : Ie;
          if (c(g, d) && a.ref === b.ref) return Zi(a, b, e);
        }
        b.flags |= 1;
        a = Pg(f, d);
        a.ref = b.ref;
        a.return = b;
        return b.child = a;
      }
      function bj(a, b, c, d, e) {
        if (null !== a) {
          var f = a.memoizedProps;
          if (Ie(f, d) && a.ref === b.ref) if (dh = false, b.pendingProps = d = f, 0 !== (a.lanes & e)) 0 !== (a.flags & 131072) && (dh = true);
          else return b.lanes = a.lanes, Zi(a, b, e);
        }
        return cj(a, b, c, d, e);
      }
      function dj(a, b, c) {
        var d = b.pendingProps, e = d.children, f = null !== a ? a.memoizedState : null;
        if ("hidden" === d.mode) if (0 === (b.mode & 1)) b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G(ej, fj), fj |= c;
        else {
          if (0 === (c & 1073741824)) return a = null !== f ? f.baseLanes | c : c, b.lanes = b.childLanes = 1073741824, b.memoizedState = { baseLanes: a, cachePool: null, transitions: null }, b.updateQueue = null, G(ej, fj), fj |= a, null;
          b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null };
          d = null !== f ? f.baseLanes : c;
          G(ej, fj);
          fj |= d;
        }
        else null !== f ? (d = f.baseLanes | c, b.memoizedState = null) : d = c, G(ej, fj), fj |= d;
        Xi(a, b, e, c);
        return b.child;
      }
      function gj(a, b) {
        var c = b.ref;
        if (null === a && null !== c || null !== a && a.ref !== c) b.flags |= 512, b.flags |= 2097152;
      }
      function cj(a, b, c, d, e) {
        var f = Zf(c) ? Xf : H.current;
        f = Yf(b, f);
        ch(b, e);
        c = Nh(a, b, c, d, f, e);
        d = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
        I && d && vg(b);
        b.flags |= 1;
        Xi(a, b, c, e);
        return b.child;
      }
      function hj(a, b, c, d, e) {
        if (Zf(c)) {
          var f = true;
          cg(b);
        } else f = false;
        ch(b, e);
        if (null === b.stateNode) ij(a, b), Gi(b, c, d), Ii(b, c, d, e), d = true;
        else if (null === a) {
          var g = b.stateNode, h = b.memoizedProps;
          g.props = h;
          var k = g.context, l = c.contextType;
          "object" === typeof l && null !== l ? l = eh(l) : (l = Zf(c) ? Xf : H.current, l = Yf(b, l));
          var m = c.getDerivedStateFromProps, q = "function" === typeof m || "function" === typeof g.getSnapshotBeforeUpdate;
          q || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== d || k !== l) && Hi(b, g, d, l);
          jh = false;
          var r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e);
          k = b.memoizedState;
          h !== d || r !== k || Wf.current || jh ? ("function" === typeof m && (Di(b, c, m, d), k = b.memoizedState), (h = jh || Fi(b, c, h, d, r, k, l)) ? (q || "function" !== typeof g.UNSAFE_componentWillMount && "function" !== typeof g.componentWillMount || ("function" === typeof g.componentWillMount && g.componentWillMount(), "function" === typeof g.UNSAFE_componentWillMount && g.UNSAFE_componentWillMount()), "function" === typeof g.componentDidMount && (b.flags |= 4194308)) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), b.memoizedProps = d, b.memoizedState = k), g.props = d, g.state = k, g.context = l, d = h) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), d = false);
        } else {
          g = b.stateNode;
          lh(a, b);
          h = b.memoizedProps;
          l = b.type === b.elementType ? h : Ci(b.type, h);
          g.props = l;
          q = b.pendingProps;
          r = g.context;
          k = c.contextType;
          "object" === typeof k && null !== k ? k = eh(k) : (k = Zf(c) ? Xf : H.current, k = Yf(b, k));
          var y = c.getDerivedStateFromProps;
          (m = "function" === typeof y || "function" === typeof g.getSnapshotBeforeUpdate) || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== q || r !== k) && Hi(b, g, d, k);
          jh = false;
          r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e);
          var n2 = b.memoizedState;
          h !== q || r !== n2 || Wf.current || jh ? ("function" === typeof y && (Di(b, c, y, d), n2 = b.memoizedState), (l = jh || Fi(b, c, l, d, r, n2, k) || false) ? (m || "function" !== typeof g.UNSAFE_componentWillUpdate && "function" !== typeof g.componentWillUpdate || ("function" === typeof g.componentWillUpdate && g.componentWillUpdate(d, n2, k), "function" === typeof g.UNSAFE_componentWillUpdate && g.UNSAFE_componentWillUpdate(d, n2, k)), "function" === typeof g.componentDidUpdate && (b.flags |= 4), "function" === typeof g.getSnapshotBeforeUpdate && (b.flags |= 1024)) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), b.memoizedProps = d, b.memoizedState = n2), g.props = d, g.state = n2, g.context = k, d = l) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), d = false);
        }
        return jj(a, b, c, d, f, e);
      }
      function jj(a, b, c, d, e, f) {
        gj(a, b);
        var g = 0 !== (b.flags & 128);
        if (!d && !g) return e && dg(b, c, false), Zi(a, b, f);
        d = b.stateNode;
        Wi.current = b;
        var h = g && "function" !== typeof c.getDerivedStateFromError ? null : d.render();
        b.flags |= 1;
        null !== a && g ? (b.child = Ug(b, a.child, null, f), b.child = Ug(b, null, h, f)) : Xi(a, b, h, f);
        b.memoizedState = d.state;
        e && dg(b, c, true);
        return b.child;
      }
      function kj(a) {
        var b = a.stateNode;
        b.pendingContext ? ag(a, b.pendingContext, b.pendingContext !== b.context) : b.context && ag(a, b.context, false);
        yh(a, b.containerInfo);
      }
      function lj(a, b, c, d, e) {
        Ig();
        Jg(e);
        b.flags |= 256;
        Xi(a, b, c, d);
        return b.child;
      }
      var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
      function nj(a) {
        return { baseLanes: a, cachePool: null, transitions: null };
      }
      function oj(a, b, c) {
        var d = b.pendingProps, e = L.current, f = false, g = 0 !== (b.flags & 128), h;
        (h = g) || (h = null !== a && null === a.memoizedState ? false : 0 !== (e & 2));
        if (h) f = true, b.flags &= -129;
        else if (null === a || null !== a.memoizedState) e |= 1;
        G(L, e & 1);
        if (null === a) {
          Eg(b);
          a = b.memoizedState;
          if (null !== a && (a = a.dehydrated, null !== a)) return 0 === (b.mode & 1) ? b.lanes = 1 : "$!" === a.data ? b.lanes = 8 : b.lanes = 1073741824, null;
          g = d.children;
          a = d.fallback;
          return f ? (d = b.mode, f = b.child, g = { mode: "hidden", children: g }, 0 === (d & 1) && null !== f ? (f.childLanes = 0, f.pendingProps = g) : f = pj(g, d, 0, null), a = Tg(a, d, c, null), f.return = b, a.return = b, f.sibling = a, b.child = f, b.child.memoizedState = nj(c), b.memoizedState = mj, a) : qj(b, g);
        }
        e = a.memoizedState;
        if (null !== e && (h = e.dehydrated, null !== h)) return rj(a, b, g, d, h, e, c);
        if (f) {
          f = d.fallback;
          g = b.mode;
          e = a.child;
          h = e.sibling;
          var k = { mode: "hidden", children: d.children };
          0 === (g & 1) && b.child !== e ? (d = b.child, d.childLanes = 0, d.pendingProps = k, b.deletions = null) : (d = Pg(e, k), d.subtreeFlags = e.subtreeFlags & 14680064);
          null !== h ? f = Pg(h, f) : (f = Tg(f, g, c, null), f.flags |= 2);
          f.return = b;
          d.return = b;
          d.sibling = f;
          b.child = d;
          d = f;
          f = b.child;
          g = a.child.memoizedState;
          g = null === g ? nj(c) : { baseLanes: g.baseLanes | c, cachePool: null, transitions: g.transitions };
          f.memoizedState = g;
          f.childLanes = a.childLanes & ~c;
          b.memoizedState = mj;
          return d;
        }
        f = a.child;
        a = f.sibling;
        d = Pg(f, { mode: "visible", children: d.children });
        0 === (b.mode & 1) && (d.lanes = c);
        d.return = b;
        d.sibling = null;
        null !== a && (c = b.deletions, null === c ? (b.deletions = [a], b.flags |= 16) : c.push(a));
        b.child = d;
        b.memoizedState = null;
        return d;
      }
      function qj(a, b) {
        b = pj({ mode: "visible", children: b }, a.mode, 0, null);
        b.return = a;
        return a.child = b;
      }
      function sj(a, b, c, d) {
        null !== d && Jg(d);
        Ug(b, a.child, null, c);
        a = qj(b, b.pendingProps.children);
        a.flags |= 2;
        b.memoizedState = null;
        return a;
      }
      function rj(a, b, c, d, e, f, g) {
        if (c) {
          if (b.flags & 256) return b.flags &= -257, d = Ki(Error(p(422))), sj(a, b, g, d);
          if (null !== b.memoizedState) return b.child = a.child, b.flags |= 128, null;
          f = d.fallback;
          e = b.mode;
          d = pj({ mode: "visible", children: d.children }, e, 0, null);
          f = Tg(f, e, g, null);
          f.flags |= 2;
          d.return = b;
          f.return = b;
          d.sibling = f;
          b.child = d;
          0 !== (b.mode & 1) && Ug(b, a.child, null, g);
          b.child.memoizedState = nj(g);
          b.memoizedState = mj;
          return f;
        }
        if (0 === (b.mode & 1)) return sj(a, b, g, null);
        if ("$!" === e.data) {
          d = e.nextSibling && e.nextSibling.dataset;
          if (d) var h = d.dgst;
          d = h;
          f = Error(p(419));
          d = Ki(f, d, void 0);
          return sj(a, b, g, d);
        }
        h = 0 !== (g & a.childLanes);
        if (dh || h) {
          d = Q;
          if (null !== d) {
            switch (g & -g) {
              case 4:
                e = 2;
                break;
              case 16:
                e = 8;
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
                e = 32;
                break;
              case 536870912:
                e = 268435456;
                break;
              default:
                e = 0;
            }
            e = 0 !== (e & (d.suspendedLanes | g)) ? 0 : e;
            0 !== e && e !== f.retryLane && (f.retryLane = e, ih(a, e), gi(d, a, e, -1));
          }
          tj();
          d = Ki(Error(p(421)));
          return sj(a, b, g, d);
        }
        if ("$?" === e.data) return b.flags |= 128, b.child = a.child, b = uj.bind(null, a), e._reactRetry = b, null;
        a = f.treeContext;
        yg = Lf(e.nextSibling);
        xg = b;
        I = true;
        zg = null;
        null !== a && (og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, rg = a.id, sg = a.overflow, qg = b);
        b = qj(b, d.children);
        b.flags |= 4096;
        return b;
      }
      function vj(a, b, c) {
        a.lanes |= b;
        var d = a.alternate;
        null !== d && (d.lanes |= b);
        bh(a.return, b, c);
      }
      function wj(a, b, c, d, e) {
        var f = a.memoizedState;
        null === f ? a.memoizedState = { isBackwards: b, rendering: null, renderingStartTime: 0, last: d, tail: c, tailMode: e } : (f.isBackwards = b, f.rendering = null, f.renderingStartTime = 0, f.last = d, f.tail = c, f.tailMode = e);
      }
      function xj(a, b, c) {
        var d = b.pendingProps, e = d.revealOrder, f = d.tail;
        Xi(a, b, d.children, c);
        d = L.current;
        if (0 !== (d & 2)) d = d & 1 | 2, b.flags |= 128;
        else {
          if (null !== a && 0 !== (a.flags & 128)) a: for (a = b.child; null !== a; ) {
            if (13 === a.tag) null !== a.memoizedState && vj(a, c, b);
            else if (19 === a.tag) vj(a, c, b);
            else if (null !== a.child) {
              a.child.return = a;
              a = a.child;
              continue;
            }
            if (a === b) break a;
            for (; null === a.sibling; ) {
              if (null === a.return || a.return === b) break a;
              a = a.return;
            }
            a.sibling.return = a.return;
            a = a.sibling;
          }
          d &= 1;
        }
        G(L, d);
        if (0 === (b.mode & 1)) b.memoizedState = null;
        else switch (e) {
          case "forwards":
            c = b.child;
            for (e = null; null !== c; ) a = c.alternate, null !== a && null === Ch(a) && (e = c), c = c.sibling;
            c = e;
            null === c ? (e = b.child, b.child = null) : (e = c.sibling, c.sibling = null);
            wj(b, false, e, c, f);
            break;
          case "backwards":
            c = null;
            e = b.child;
            for (b.child = null; null !== e; ) {
              a = e.alternate;
              if (null !== a && null === Ch(a)) {
                b.child = e;
                break;
              }
              a = e.sibling;
              e.sibling = c;
              c = e;
              e = a;
            }
            wj(b, true, c, null, f);
            break;
          case "together":
            wj(b, false, null, null, void 0);
            break;
          default:
            b.memoizedState = null;
        }
        return b.child;
      }
      function ij(a, b) {
        0 === (b.mode & 1) && null !== a && (a.alternate = null, b.alternate = null, b.flags |= 2);
      }
      function Zi(a, b, c) {
        null !== a && (b.dependencies = a.dependencies);
        rh |= b.lanes;
        if (0 === (c & b.childLanes)) return null;
        if (null !== a && b.child !== a.child) throw Error(p(153));
        if (null !== b.child) {
          a = b.child;
          c = Pg(a, a.pendingProps);
          b.child = c;
          for (c.return = b; null !== a.sibling; ) a = a.sibling, c = c.sibling = Pg(a, a.pendingProps), c.return = b;
          c.sibling = null;
        }
        return b.child;
      }
      function yj(a, b, c) {
        switch (b.tag) {
          case 3:
            kj(b);
            Ig();
            break;
          case 5:
            Ah(b);
            break;
          case 1:
            Zf(b.type) && cg(b);
            break;
          case 4:
            yh(b, b.stateNode.containerInfo);
            break;
          case 10:
            var d = b.type._context, e = b.memoizedProps.value;
            G(Wg, d._currentValue);
            d._currentValue = e;
            break;
          case 13:
            d = b.memoizedState;
            if (null !== d) {
              if (null !== d.dehydrated) return G(L, L.current & 1), b.flags |= 128, null;
              if (0 !== (c & b.child.childLanes)) return oj(a, b, c);
              G(L, L.current & 1);
              a = Zi(a, b, c);
              return null !== a ? a.sibling : null;
            }
            G(L, L.current & 1);
            break;
          case 19:
            d = 0 !== (c & b.childLanes);
            if (0 !== (a.flags & 128)) {
              if (d) return xj(a, b, c);
              b.flags |= 128;
            }
            e = b.memoizedState;
            null !== e && (e.rendering = null, e.tail = null, e.lastEffect = null);
            G(L, L.current);
            if (d) break;
            else return null;
          case 22:
          case 23:
            return b.lanes = 0, dj(a, b, c);
        }
        return Zi(a, b, c);
      }
      var zj;
      var Aj;
      var Bj;
      var Cj;
      zj = function(a, b) {
        for (var c = b.child; null !== c; ) {
          if (5 === c.tag || 6 === c.tag) a.appendChild(c.stateNode);
          else if (4 !== c.tag && null !== c.child) {
            c.child.return = c;
            c = c.child;
            continue;
          }
          if (c === b) break;
          for (; null === c.sibling; ) {
            if (null === c.return || c.return === b) return;
            c = c.return;
          }
          c.sibling.return = c.return;
          c = c.sibling;
        }
      };
      Aj = function() {
      };
      Bj = function(a, b, c, d) {
        var e = a.memoizedProps;
        if (e !== d) {
          a = b.stateNode;
          xh(uh.current);
          var f = null;
          switch (c) {
            case "input":
              e = Ya(a, e);
              d = Ya(a, d);
              f = [];
              break;
            case "select":
              e = A({}, e, { value: void 0 });
              d = A({}, d, { value: void 0 });
              f = [];
              break;
            case "textarea":
              e = gb(a, e);
              d = gb(a, d);
              f = [];
              break;
            default:
              "function" !== typeof e.onClick && "function" === typeof d.onClick && (a.onclick = Bf);
          }
          ub(c, d);
          var g;
          c = null;
          for (l in e) if (!d.hasOwnProperty(l) && e.hasOwnProperty(l) && null != e[l]) if ("style" === l) {
            var h = e[l];
            for (g in h) h.hasOwnProperty(g) && (c || (c = {}), c[g] = "");
          } else "dangerouslySetInnerHTML" !== l && "children" !== l && "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && "autoFocus" !== l && (ea.hasOwnProperty(l) ? f || (f = []) : (f = f || []).push(l, null));
          for (l in d) {
            var k = d[l];
            h = null != e ? e[l] : void 0;
            if (d.hasOwnProperty(l) && k !== h && (null != k || null != h)) if ("style" === l) if (h) {
              for (g in h) !h.hasOwnProperty(g) || k && k.hasOwnProperty(g) || (c || (c = {}), c[g] = "");
              for (g in k) k.hasOwnProperty(g) && h[g] !== k[g] && (c || (c = {}), c[g] = k[g]);
            } else c || (f || (f = []), f.push(
              l,
              c
            )), c = k;
            else "dangerouslySetInnerHTML" === l ? (k = k ? k.__html : void 0, h = h ? h.__html : void 0, null != k && h !== k && (f = f || []).push(l, k)) : "children" === l ? "string" !== typeof k && "number" !== typeof k || (f = f || []).push(l, "" + k) : "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && (ea.hasOwnProperty(l) ? (null != k && "onScroll" === l && D("scroll", a), f || h === k || (f = [])) : (f = f || []).push(l, k));
          }
          c && (f = f || []).push("style", c);
          var l = f;
          if (b.updateQueue = l) b.flags |= 4;
        }
      };
      Cj = function(a, b, c, d) {
        c !== d && (b.flags |= 4);
      };
      function Dj(a, b) {
        if (!I) switch (a.tailMode) {
          case "hidden":
            b = a.tail;
            for (var c = null; null !== b; ) null !== b.alternate && (c = b), b = b.sibling;
            null === c ? a.tail = null : c.sibling = null;
            break;
          case "collapsed":
            c = a.tail;
            for (var d = null; null !== c; ) null !== c.alternate && (d = c), c = c.sibling;
            null === d ? b || null === a.tail ? a.tail = null : a.tail.sibling = null : d.sibling = null;
        }
      }
      function S(a) {
        var b = null !== a.alternate && a.alternate.child === a.child, c = 0, d = 0;
        if (b) for (var e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags & 14680064, d |= e.flags & 14680064, e.return = a, e = e.sibling;
        else for (e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags, d |= e.flags, e.return = a, e = e.sibling;
        a.subtreeFlags |= d;
        a.childLanes = c;
        return b;
      }
      function Ej(a, b, c) {
        var d = b.pendingProps;
        wg(b);
        switch (b.tag) {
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
            return S(b), null;
          case 1:
            return Zf(b.type) && $f(), S(b), null;
          case 3:
            d = b.stateNode;
            zh();
            E(Wf);
            E(H);
            Eh();
            d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null);
            if (null === a || null === a.child) Gg(b) ? b.flags |= 4 : null === a || a.memoizedState.isDehydrated && 0 === (b.flags & 256) || (b.flags |= 1024, null !== zg && (Fj(zg), zg = null));
            Aj(a, b);
            S(b);
            return null;
          case 5:
            Bh(b);
            var e = xh(wh.current);
            c = b.type;
            if (null !== a && null != b.stateNode) Bj(a, b, c, d, e), a.ref !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            else {
              if (!d) {
                if (null === b.stateNode) throw Error(p(166));
                S(b);
                return null;
              }
              a = xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.type;
                var f = b.memoizedProps;
                d[Of] = b;
                d[Pf] = f;
                a = 0 !== (b.mode & 1);
                switch (c) {
                  case "dialog":
                    D("cancel", d);
                    D("close", d);
                    break;
                  case "iframe":
                  case "object":
                  case "embed":
                    D("load", d);
                    break;
                  case "video":
                  case "audio":
                    for (e = 0; e < lf.length; e++) D(lf[e], d);
                    break;
                  case "source":
                    D("error", d);
                    break;
                  case "img":
                  case "image":
                  case "link":
                    D(
                      "error",
                      d
                    );
                    D("load", d);
                    break;
                  case "details":
                    D("toggle", d);
                    break;
                  case "input":
                    Za(d, f);
                    D("invalid", d);
                    break;
                  case "select":
                    d._wrapperState = { wasMultiple: !!f.multiple };
                    D("invalid", d);
                    break;
                  case "textarea":
                    hb(d, f), D("invalid", d);
                }
                ub(c, f);
                e = null;
                for (var g in f) if (f.hasOwnProperty(g)) {
                  var h = f[g];
                  "children" === g ? "string" === typeof h ? d.textContent !== h && (true !== f.suppressHydrationWarning && Af(d.textContent, h, a), e = ["children", h]) : "number" === typeof h && d.textContent !== "" + h && (true !== f.suppressHydrationWarning && Af(
                    d.textContent,
                    h,
                    a
                  ), e = ["children", "" + h]) : ea.hasOwnProperty(g) && null != h && "onScroll" === g && D("scroll", d);
                }
                switch (c) {
                  case "input":
                    Va(d);
                    db(d, f, true);
                    break;
                  case "textarea":
                    Va(d);
                    jb(d);
                    break;
                  case "select":
                  case "option":
                    break;
                  default:
                    "function" === typeof f.onClick && (d.onclick = Bf);
                }
                d = e;
                b.updateQueue = d;
                null !== d && (b.flags |= 4);
              } else {
                g = 9 === e.nodeType ? e : e.ownerDocument;
                "http://www.w3.org/1999/xhtml" === a && (a = kb(c));
                "http://www.w3.org/1999/xhtml" === a ? "script" === c ? (a = g.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild)) : "string" === typeof d.is ? a = g.createElement(c, { is: d.is }) : (a = g.createElement(c), "select" === c && (g = a, d.multiple ? g.multiple = true : d.size && (g.size = d.size))) : a = g.createElementNS(a, c);
                a[Of] = b;
                a[Pf] = d;
                zj(a, b, false, false);
                b.stateNode = a;
                a: {
                  g = vb(c, d);
                  switch (c) {
                    case "dialog":
                      D("cancel", a);
                      D("close", a);
                      e = d;
                      break;
                    case "iframe":
                    case "object":
                    case "embed":
                      D("load", a);
                      e = d;
                      break;
                    case "video":
                    case "audio":
                      for (e = 0; e < lf.length; e++) D(lf[e], a);
                      e = d;
                      break;
                    case "source":
                      D("error", a);
                      e = d;
                      break;
                    case "img":
                    case "image":
                    case "link":
                      D(
                        "error",
                        a
                      );
                      D("load", a);
                      e = d;
                      break;
                    case "details":
                      D("toggle", a);
                      e = d;
                      break;
                    case "input":
                      Za(a, d);
                      e = Ya(a, d);
                      D("invalid", a);
                      break;
                    case "option":
                      e = d;
                      break;
                    case "select":
                      a._wrapperState = { wasMultiple: !!d.multiple };
                      e = A({}, d, { value: void 0 });
                      D("invalid", a);
                      break;
                    case "textarea":
                      hb(a, d);
                      e = gb(a, d);
                      D("invalid", a);
                      break;
                    default:
                      e = d;
                  }
                  ub(c, e);
                  h = e;
                  for (f in h) if (h.hasOwnProperty(f)) {
                    var k = h[f];
                    "style" === f ? sb(a, k) : "dangerouslySetInnerHTML" === f ? (k = k ? k.__html : void 0, null != k && nb(a, k)) : "children" === f ? "string" === typeof k ? ("textarea" !== c || "" !== k) && ob(a, k) : "number" === typeof k && ob(a, "" + k) : "suppressContentEditableWarning" !== f && "suppressHydrationWarning" !== f && "autoFocus" !== f && (ea.hasOwnProperty(f) ? null != k && "onScroll" === f && D("scroll", a) : null != k && ta(a, f, k, g));
                  }
                  switch (c) {
                    case "input":
                      Va(a);
                      db(a, d, false);
                      break;
                    case "textarea":
                      Va(a);
                      jb(a);
                      break;
                    case "option":
                      null != d.value && a.setAttribute("value", "" + Sa(d.value));
                      break;
                    case "select":
                      a.multiple = !!d.multiple;
                      f = d.value;
                      null != f ? fb(a, !!d.multiple, f, false) : null != d.defaultValue && fb(
                        a,
                        !!d.multiple,
                        d.defaultValue,
                        true
                      );
                      break;
                    default:
                      "function" === typeof e.onClick && (a.onclick = Bf);
                  }
                  switch (c) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      d = !!d.autoFocus;
                      break a;
                    case "img":
                      d = true;
                      break a;
                    default:
                      d = false;
                  }
                }
                d && (b.flags |= 4);
              }
              null !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            }
            S(b);
            return null;
          case 6:
            if (a && null != b.stateNode) Cj(a, b, a.memoizedProps, d);
            else {
              if ("string" !== typeof d && null === b.stateNode) throw Error(p(166));
              c = xh(wh.current);
              xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.memoizedProps;
                d[Of] = b;
                if (f = d.nodeValue !== c) {
                  if (a = xg, null !== a) switch (a.tag) {
                    case 3:
                      Af(d.nodeValue, c, 0 !== (a.mode & 1));
                      break;
                    case 5:
                      true !== a.memoizedProps.suppressHydrationWarning && Af(d.nodeValue, c, 0 !== (a.mode & 1));
                  }
                }
                f && (b.flags |= 4);
              } else d = (9 === c.nodeType ? c : c.ownerDocument).createTextNode(d), d[Of] = b, b.stateNode = d;
            }
            S(b);
            return null;
          case 13:
            E(L);
            d = b.memoizedState;
            if (null === a || null !== a.memoizedState && null !== a.memoizedState.dehydrated) {
              if (I && null !== yg && 0 !== (b.mode & 1) && 0 === (b.flags & 128)) Hg(), Ig(), b.flags |= 98560, f = false;
              else if (f = Gg(b), null !== d && null !== d.dehydrated) {
                if (null === a) {
                  if (!f) throw Error(p(318));
                  f = b.memoizedState;
                  f = null !== f ? f.dehydrated : null;
                  if (!f) throw Error(p(317));
                  f[Of] = b;
                } else Ig(), 0 === (b.flags & 128) && (b.memoizedState = null), b.flags |= 4;
                S(b);
                f = false;
              } else null !== zg && (Fj(zg), zg = null), f = true;
              if (!f) return b.flags & 65536 ? b : null;
            }
            if (0 !== (b.flags & 128)) return b.lanes = c, b;
            d = null !== d;
            d !== (null !== a && null !== a.memoizedState) && d && (b.child.flags |= 8192, 0 !== (b.mode & 1) && (null === a || 0 !== (L.current & 1) ? 0 === T && (T = 3) : tj()));
            null !== b.updateQueue && (b.flags |= 4);
            S(b);
            return null;
          case 4:
            return zh(), Aj(a, b), null === a && sf(b.stateNode.containerInfo), S(b), null;
          case 10:
            return ah(b.type._context), S(b), null;
          case 17:
            return Zf(b.type) && $f(), S(b), null;
          case 19:
            E(L);
            f = b.memoizedState;
            if (null === f) return S(b), null;
            d = 0 !== (b.flags & 128);
            g = f.rendering;
            if (null === g) if (d) Dj(f, false);
            else {
              if (0 !== T || null !== a && 0 !== (a.flags & 128)) for (a = b.child; null !== a; ) {
                g = Ch(a);
                if (null !== g) {
                  b.flags |= 128;
                  Dj(f, false);
                  d = g.updateQueue;
                  null !== d && (b.updateQueue = d, b.flags |= 4);
                  b.subtreeFlags = 0;
                  d = c;
                  for (c = b.child; null !== c; ) f = c, a = d, f.flags &= 14680066, g = f.alternate, null === g ? (f.childLanes = 0, f.lanes = a, f.child = null, f.subtreeFlags = 0, f.memoizedProps = null, f.memoizedState = null, f.updateQueue = null, f.dependencies = null, f.stateNode = null) : (f.childLanes = g.childLanes, f.lanes = g.lanes, f.child = g.child, f.subtreeFlags = 0, f.deletions = null, f.memoizedProps = g.memoizedProps, f.memoizedState = g.memoizedState, f.updateQueue = g.updateQueue, f.type = g.type, a = g.dependencies, f.dependencies = null === a ? null : { lanes: a.lanes, firstContext: a.firstContext }), c = c.sibling;
                  G(L, L.current & 1 | 2);
                  return b.child;
                }
                a = a.sibling;
              }
              null !== f.tail && B() > Gj && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
            }
            else {
              if (!d) if (a = Ch(g), null !== a) {
                if (b.flags |= 128, d = true, c = a.updateQueue, null !== c && (b.updateQueue = c, b.flags |= 4), Dj(f, true), null === f.tail && "hidden" === f.tailMode && !g.alternate && !I) return S(b), null;
              } else 2 * B() - f.renderingStartTime > Gj && 1073741824 !== c && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
              f.isBackwards ? (g.sibling = b.child, b.child = g) : (c = f.last, null !== c ? c.sibling = g : b.child = g, f.last = g);
            }
            if (null !== f.tail) return b = f.tail, f.rendering = b, f.tail = b.sibling, f.renderingStartTime = B(), b.sibling = null, c = L.current, G(L, d ? c & 1 | 2 : c & 1), b;
            S(b);
            return null;
          case 22:
          case 23:
            return Hj(), d = null !== b.memoizedState, null !== a && null !== a.memoizedState !== d && (b.flags |= 8192), d && 0 !== (b.mode & 1) ? 0 !== (fj & 1073741824) && (S(b), b.subtreeFlags & 6 && (b.flags |= 8192)) : S(b), null;
          case 24:
            return null;
          case 25:
            return null;
        }
        throw Error(p(156, b.tag));
      }
      function Ij(a, b) {
        wg(b);
        switch (b.tag) {
          case 1:
            return Zf(b.type) && $f(), a = b.flags, a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 3:
            return zh(), E(Wf), E(H), Eh(), a = b.flags, 0 !== (a & 65536) && 0 === (a & 128) ? (b.flags = a & -65537 | 128, b) : null;
          case 5:
            return Bh(b), null;
          case 13:
            E(L);
            a = b.memoizedState;
            if (null !== a && null !== a.dehydrated) {
              if (null === b.alternate) throw Error(p(340));
              Ig();
            }
            a = b.flags;
            return a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 19:
            return E(L), null;
          case 4:
            return zh(), null;
          case 10:
            return ah(b.type._context), null;
          case 22:
          case 23:
            return Hj(), null;
          case 24:
            return null;
          default:
            return null;
        }
      }
      var Jj = false;
      var U = false;
      var Kj = "function" === typeof WeakSet ? WeakSet : Set;
      var V = null;
      function Lj(a, b) {
        var c = a.ref;
        if (null !== c) if ("function" === typeof c) try {
          c(null);
        } catch (d) {
          W(a, b, d);
        }
        else c.current = null;
      }
      function Mj(a, b, c) {
        try {
          c();
        } catch (d) {
          W(a, b, d);
        }
      }
      var Nj = false;
      function Oj(a, b) {
        Cf = dd;
        a = Me();
        if (Ne(a)) {
          if ("selectionStart" in a) var c = { start: a.selectionStart, end: a.selectionEnd };
          else a: {
            c = (c = a.ownerDocument) && c.defaultView || window;
            var d = c.getSelection && c.getSelection();
            if (d && 0 !== d.rangeCount) {
              c = d.anchorNode;
              var e = d.anchorOffset, f = d.focusNode;
              d = d.focusOffset;
              try {
                c.nodeType, f.nodeType;
              } catch (F) {
                c = null;
                break a;
              }
              var g = 0, h = -1, k = -1, l = 0, m = 0, q = a, r = null;
              b: for (; ; ) {
                for (var y; ; ) {
                  q !== c || 0 !== e && 3 !== q.nodeType || (h = g + e);
                  q !== f || 0 !== d && 3 !== q.nodeType || (k = g + d);
                  3 === q.nodeType && (g += q.nodeValue.length);
                  if (null === (y = q.firstChild)) break;
                  r = q;
                  q = y;
                }
                for (; ; ) {
                  if (q === a) break b;
                  r === c && ++l === e && (h = g);
                  r === f && ++m === d && (k = g);
                  if (null !== (y = q.nextSibling)) break;
                  q = r;
                  r = q.parentNode;
                }
                q = y;
              }
              c = -1 === h || -1 === k ? null : { start: h, end: k };
            } else c = null;
          }
          c = c || { start: 0, end: 0 };
        } else c = null;
        Df = { focusedElem: a, selectionRange: c };
        dd = false;
        for (V = b; null !== V; ) if (b = V, a = b.child, 0 !== (b.subtreeFlags & 1028) && null !== a) a.return = b, V = a;
        else for (; null !== V; ) {
          b = V;
          try {
            var n2 = b.alternate;
            if (0 !== (b.flags & 1024)) switch (b.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (null !== n2) {
                  var t2 = n2.memoizedProps, J = n2.memoizedState, x = b.stateNode, w = x.getSnapshotBeforeUpdate(b.elementType === b.type ? t2 : Ci(b.type, t2), J);
                  x.__reactInternalSnapshotBeforeUpdate = w;
                }
                break;
              case 3:
                var u = b.stateNode.containerInfo;
                1 === u.nodeType ? u.textContent = "" : 9 === u.nodeType && u.documentElement && u.removeChild(u.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(p(163));
            }
          } catch (F) {
            W(b, b.return, F);
          }
          a = b.sibling;
          if (null !== a) {
            a.return = b.return;
            V = a;
            break;
          }
          V = b.return;
        }
        n2 = Nj;
        Nj = false;
        return n2;
      }
      function Pj(a, b, c) {
        var d = b.updateQueue;
        d = null !== d ? d.lastEffect : null;
        if (null !== d) {
          var e = d = d.next;
          do {
            if ((e.tag & a) === a) {
              var f = e.destroy;
              e.destroy = void 0;
              void 0 !== f && Mj(b, c, f);
            }
            e = e.next;
          } while (e !== d);
        }
      }
      function Qj(a, b) {
        b = b.updateQueue;
        b = null !== b ? b.lastEffect : null;
        if (null !== b) {
          var c = b = b.next;
          do {
            if ((c.tag & a) === a) {
              var d = c.create;
              c.destroy = d();
            }
            c = c.next;
          } while (c !== b);
        }
      }
      function Rj(a) {
        var b = a.ref;
        if (null !== b) {
          var c = a.stateNode;
          switch (a.tag) {
            case 5:
              a = c;
              break;
            default:
              a = c;
          }
          "function" === typeof b ? b(a) : b.current = a;
        }
      }
      function Sj(a) {
        var b = a.alternate;
        null !== b && (a.alternate = null, Sj(b));
        a.child = null;
        a.deletions = null;
        a.sibling = null;
        5 === a.tag && (b = a.stateNode, null !== b && (delete b[Of], delete b[Pf], delete b[of], delete b[Qf], delete b[Rf]));
        a.stateNode = null;
        a.return = null;
        a.dependencies = null;
        a.memoizedProps = null;
        a.memoizedState = null;
        a.pendingProps = null;
        a.stateNode = null;
        a.updateQueue = null;
      }
      function Tj(a) {
        return 5 === a.tag || 3 === a.tag || 4 === a.tag;
      }
      function Uj(a) {
        a: for (; ; ) {
          for (; null === a.sibling; ) {
            if (null === a.return || Tj(a.return)) return null;
            a = a.return;
          }
          a.sibling.return = a.return;
          for (a = a.sibling; 5 !== a.tag && 6 !== a.tag && 18 !== a.tag; ) {
            if (a.flags & 2) continue a;
            if (null === a.child || 4 === a.tag) continue a;
            else a.child.return = a, a = a.child;
          }
          if (!(a.flags & 2)) return a.stateNode;
        }
      }
      function Vj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? 8 === c.nodeType ? c.parentNode.insertBefore(a, b) : c.insertBefore(a, b) : (8 === c.nodeType ? (b = c.parentNode, b.insertBefore(a, c)) : (b = c, b.appendChild(a)), c = c._reactRootContainer, null !== c && void 0 !== c || null !== b.onclick || (b.onclick = Bf));
        else if (4 !== d && (a = a.child, null !== a)) for (Vj(a, b, c), a = a.sibling; null !== a; ) Vj(a, b, c), a = a.sibling;
      }
      function Wj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? c.insertBefore(a, b) : c.appendChild(a);
        else if (4 !== d && (a = a.child, null !== a)) for (Wj(a, b, c), a = a.sibling; null !== a; ) Wj(a, b, c), a = a.sibling;
      }
      var X2 = null;
      var Xj = false;
      function Yj(a, b, c) {
        for (c = c.child; null !== c; ) Zj(a, b, c), c = c.sibling;
      }
      function Zj(a, b, c) {
        if (lc && "function" === typeof lc.onCommitFiberUnmount) try {
          lc.onCommitFiberUnmount(kc, c);
        } catch (h) {
        }
        switch (c.tag) {
          case 5:
            U || Lj(c, b);
          case 6:
            var d = X2, e = Xj;
            X2 = null;
            Yj(a, b, c);
            X2 = d;
            Xj = e;
            null !== X2 && (Xj ? (a = X2, c = c.stateNode, 8 === a.nodeType ? a.parentNode.removeChild(c) : a.removeChild(c)) : X2.removeChild(c.stateNode));
            break;
          case 18:
            null !== X2 && (Xj ? (a = X2, c = c.stateNode, 8 === a.nodeType ? Kf(a.parentNode, c) : 1 === a.nodeType && Kf(a, c), bd(a)) : Kf(X2, c.stateNode));
            break;
          case 4:
            d = X2;
            e = Xj;
            X2 = c.stateNode.containerInfo;
            Xj = true;
            Yj(a, b, c);
            X2 = d;
            Xj = e;
            break;
          case 0:
          case 11:
          case 14:
          case 15:
            if (!U && (d = c.updateQueue, null !== d && (d = d.lastEffect, null !== d))) {
              e = d = d.next;
              do {
                var f = e, g = f.destroy;
                f = f.tag;
                void 0 !== g && (0 !== (f & 2) ? Mj(c, b, g) : 0 !== (f & 4) && Mj(c, b, g));
                e = e.next;
              } while (e !== d);
            }
            Yj(a, b, c);
            break;
          case 1:
            if (!U && (Lj(c, b), d = c.stateNode, "function" === typeof d.componentWillUnmount)) try {
              d.props = c.memoizedProps, d.state = c.memoizedState, d.componentWillUnmount();
            } catch (h) {
              W(c, b, h);
            }
            Yj(a, b, c);
            break;
          case 21:
            Yj(a, b, c);
            break;
          case 22:
            c.mode & 1 ? (U = (d = U) || null !== c.memoizedState, Yj(a, b, c), U = d) : Yj(a, b, c);
            break;
          default:
            Yj(a, b, c);
        }
      }
      function ak(a) {
        var b = a.updateQueue;
        if (null !== b) {
          a.updateQueue = null;
          var c = a.stateNode;
          null === c && (c = a.stateNode = new Kj());
          b.forEach(function(b2) {
            var d = bk.bind(null, a, b2);
            c.has(b2) || (c.add(b2), b2.then(d, d));
          });
        }
      }
      function ck(a, b) {
        var c = b.deletions;
        if (null !== c) for (var d = 0; d < c.length; d++) {
          var e = c[d];
          try {
            var f = a, g = b, h = g;
            a: for (; null !== h; ) {
              switch (h.tag) {
                case 5:
                  X2 = h.stateNode;
                  Xj = false;
                  break a;
                case 3:
                  X2 = h.stateNode.containerInfo;
                  Xj = true;
                  break a;
                case 4:
                  X2 = h.stateNode.containerInfo;
                  Xj = true;
                  break a;
              }
              h = h.return;
            }
            if (null === X2) throw Error(p(160));
            Zj(f, g, e);
            X2 = null;
            Xj = false;
            var k = e.alternate;
            null !== k && (k.return = null);
            e.return = null;
          } catch (l) {
            W(e, b, l);
          }
        }
        if (b.subtreeFlags & 12854) for (b = b.child; null !== b; ) dk(b, a), b = b.sibling;
      }
      function dk(a, b) {
        var c = a.alternate, d = a.flags;
        switch (a.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            ck(b, a);
            ek(a);
            if (d & 4) {
              try {
                Pj(3, a, a.return), Qj(3, a);
              } catch (t2) {
                W(a, a.return, t2);
              }
              try {
                Pj(5, a, a.return);
              } catch (t2) {
                W(a, a.return, t2);
              }
            }
            break;
          case 1:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            break;
          case 5:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            if (a.flags & 32) {
              var e = a.stateNode;
              try {
                ob(e, "");
              } catch (t2) {
                W(a, a.return, t2);
              }
            }
            if (d & 4 && (e = a.stateNode, null != e)) {
              var f = a.memoizedProps, g = null !== c ? c.memoizedProps : f, h = a.type, k = a.updateQueue;
              a.updateQueue = null;
              if (null !== k) try {
                "input" === h && "radio" === f.type && null != f.name && ab(e, f);
                vb(h, g);
                var l = vb(h, f);
                for (g = 0; g < k.length; g += 2) {
                  var m = k[g], q = k[g + 1];
                  "style" === m ? sb(e, q) : "dangerouslySetInnerHTML" === m ? nb(e, q) : "children" === m ? ob(e, q) : ta(e, m, q, l);
                }
                switch (h) {
                  case "input":
                    bb(e, f);
                    break;
                  case "textarea":
                    ib(e, f);
                    break;
                  case "select":
                    var r = e._wrapperState.wasMultiple;
                    e._wrapperState.wasMultiple = !!f.multiple;
                    var y = f.value;
                    null != y ? fb(e, !!f.multiple, y, false) : r !== !!f.multiple && (null != f.defaultValue ? fb(
                      e,
                      !!f.multiple,
                      f.defaultValue,
                      true
                    ) : fb(e, !!f.multiple, f.multiple ? [] : "", false));
                }
                e[Pf] = f;
              } catch (t2) {
                W(a, a.return, t2);
              }
            }
            break;
          case 6:
            ck(b, a);
            ek(a);
            if (d & 4) {
              if (null === a.stateNode) throw Error(p(162));
              e = a.stateNode;
              f = a.memoizedProps;
              try {
                e.nodeValue = f;
              } catch (t2) {
                W(a, a.return, t2);
              }
            }
            break;
          case 3:
            ck(b, a);
            ek(a);
            if (d & 4 && null !== c && c.memoizedState.isDehydrated) try {
              bd(b.containerInfo);
            } catch (t2) {
              W(a, a.return, t2);
            }
            break;
          case 4:
            ck(b, a);
            ek(a);
            break;
          case 13:
            ck(b, a);
            ek(a);
            e = a.child;
            e.flags & 8192 && (f = null !== e.memoizedState, e.stateNode.isHidden = f, !f || null !== e.alternate && null !== e.alternate.memoizedState || (fk = B()));
            d & 4 && ak(a);
            break;
          case 22:
            m = null !== c && null !== c.memoizedState;
            a.mode & 1 ? (U = (l = U) || m, ck(b, a), U = l) : ck(b, a);
            ek(a);
            if (d & 8192) {
              l = null !== a.memoizedState;
              if ((a.stateNode.isHidden = l) && !m && 0 !== (a.mode & 1)) for (V = a, m = a.child; null !== m; ) {
                for (q = V = m; null !== V; ) {
                  r = V;
                  y = r.child;
                  switch (r.tag) {
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                      Pj(4, r, r.return);
                      break;
                    case 1:
                      Lj(r, r.return);
                      var n2 = r.stateNode;
                      if ("function" === typeof n2.componentWillUnmount) {
                        d = r;
                        c = r.return;
                        try {
                          b = d, n2.props = b.memoizedProps, n2.state = b.memoizedState, n2.componentWillUnmount();
                        } catch (t2) {
                          W(d, c, t2);
                        }
                      }
                      break;
                    case 5:
                      Lj(r, r.return);
                      break;
                    case 22:
                      if (null !== r.memoizedState) {
                        gk(q);
                        continue;
                      }
                  }
                  null !== y ? (y.return = r, V = y) : gk(q);
                }
                m = m.sibling;
              }
              a: for (m = null, q = a; ; ) {
                if (5 === q.tag) {
                  if (null === m) {
                    m = q;
                    try {
                      e = q.stateNode, l ? (f = e.style, "function" === typeof f.setProperty ? f.setProperty("display", "none", "important") : f.display = "none") : (h = q.stateNode, k = q.memoizedProps.style, g = void 0 !== k && null !== k && k.hasOwnProperty("display") ? k.display : null, h.style.display = rb("display", g));
                    } catch (t2) {
                      W(a, a.return, t2);
                    }
                  }
                } else if (6 === q.tag) {
                  if (null === m) try {
                    q.stateNode.nodeValue = l ? "" : q.memoizedProps;
                  } catch (t2) {
                    W(a, a.return, t2);
                  }
                } else if ((22 !== q.tag && 23 !== q.tag || null === q.memoizedState || q === a) && null !== q.child) {
                  q.child.return = q;
                  q = q.child;
                  continue;
                }
                if (q === a) break a;
                for (; null === q.sibling; ) {
                  if (null === q.return || q.return === a) break a;
                  m === q && (m = null);
                  q = q.return;
                }
                m === q && (m = null);
                q.sibling.return = q.return;
                q = q.sibling;
              }
            }
            break;
          case 19:
            ck(b, a);
            ek(a);
            d & 4 && ak(a);
            break;
          case 21:
            break;
          default:
            ck(
              b,
              a
            ), ek(a);
        }
      }
      function ek(a) {
        var b = a.flags;
        if (b & 2) {
          try {
            a: {
              for (var c = a.return; null !== c; ) {
                if (Tj(c)) {
                  var d = c;
                  break a;
                }
                c = c.return;
              }
              throw Error(p(160));
            }
            switch (d.tag) {
              case 5:
                var e = d.stateNode;
                d.flags & 32 && (ob(e, ""), d.flags &= -33);
                var f = Uj(a);
                Wj(a, f, e);
                break;
              case 3:
              case 4:
                var g = d.stateNode.containerInfo, h = Uj(a);
                Vj(a, h, g);
                break;
              default:
                throw Error(p(161));
            }
          } catch (k) {
            W(a, a.return, k);
          }
          a.flags &= -3;
        }
        b & 4096 && (a.flags &= -4097);
      }
      function hk(a, b, c) {
        V = a;
        ik(a, b, c);
      }
      function ik(a, b, c) {
        for (var d = 0 !== (a.mode & 1); null !== V; ) {
          var e = V, f = e.child;
          if (22 === e.tag && d) {
            var g = null !== e.memoizedState || Jj;
            if (!g) {
              var h = e.alternate, k = null !== h && null !== h.memoizedState || U;
              h = Jj;
              var l = U;
              Jj = g;
              if ((U = k) && !l) for (V = e; null !== V; ) g = V, k = g.child, 22 === g.tag && null !== g.memoizedState ? jk(e) : null !== k ? (k.return = g, V = k) : jk(e);
              for (; null !== f; ) V = f, ik(f, b, c), f = f.sibling;
              V = e;
              Jj = h;
              U = l;
            }
            kk(a, b, c);
          } else 0 !== (e.subtreeFlags & 8772) && null !== f ? (f.return = e, V = f) : kk(a, b, c);
        }
      }
      function kk(a) {
        for (; null !== V; ) {
          var b = V;
          if (0 !== (b.flags & 8772)) {
            var c = b.alternate;
            try {
              if (0 !== (b.flags & 8772)) switch (b.tag) {
                case 0:
                case 11:
                case 15:
                  U || Qj(5, b);
                  break;
                case 1:
                  var d = b.stateNode;
                  if (b.flags & 4 && !U) if (null === c) d.componentDidMount();
                  else {
                    var e = b.elementType === b.type ? c.memoizedProps : Ci(b.type, c.memoizedProps);
                    d.componentDidUpdate(e, c.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
                  }
                  var f = b.updateQueue;
                  null !== f && sh(b, f, d);
                  break;
                case 3:
                  var g = b.updateQueue;
                  if (null !== g) {
                    c = null;
                    if (null !== b.child) switch (b.child.tag) {
                      case 5:
                        c = b.child.stateNode;
                        break;
                      case 1:
                        c = b.child.stateNode;
                    }
                    sh(b, g, c);
                  }
                  break;
                case 5:
                  var h = b.stateNode;
                  if (null === c && b.flags & 4) {
                    c = h;
                    var k = b.memoizedProps;
                    switch (b.type) {
                      case "button":
                      case "input":
                      case "select":
                      case "textarea":
                        k.autoFocus && c.focus();
                        break;
                      case "img":
                        k.src && (c.src = k.src);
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
                  if (null === b.memoizedState) {
                    var l = b.alternate;
                    if (null !== l) {
                      var m = l.memoizedState;
                      if (null !== m) {
                        var q = m.dehydrated;
                        null !== q && bd(q);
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
                  throw Error(p(163));
              }
              U || b.flags & 512 && Rj(b);
            } catch (r) {
              W(b, b.return, r);
            }
          }
          if (b === a) {
            V = null;
            break;
          }
          c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V = c;
            break;
          }
          V = b.return;
        }
      }
      function gk(a) {
        for (; null !== V; ) {
          var b = V;
          if (b === a) {
            V = null;
            break;
          }
          var c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V = c;
            break;
          }
          V = b.return;
        }
      }
      function jk(a) {
        for (; null !== V; ) {
          var b = V;
          try {
            switch (b.tag) {
              case 0:
              case 11:
              case 15:
                var c = b.return;
                try {
                  Qj(4, b);
                } catch (k) {
                  W(b, c, k);
                }
                break;
              case 1:
                var d = b.stateNode;
                if ("function" === typeof d.componentDidMount) {
                  var e = b.return;
                  try {
                    d.componentDidMount();
                  } catch (k) {
                    W(b, e, k);
                  }
                }
                var f = b.return;
                try {
                  Rj(b);
                } catch (k) {
                  W(b, f, k);
                }
                break;
              case 5:
                var g = b.return;
                try {
                  Rj(b);
                } catch (k) {
                  W(b, g, k);
                }
            }
          } catch (k) {
            W(b, b.return, k);
          }
          if (b === a) {
            V = null;
            break;
          }
          var h = b.sibling;
          if (null !== h) {
            h.return = b.return;
            V = h;
            break;
          }
          V = b.return;
        }
      }
      var lk = Math.ceil;
      var mk = ua.ReactCurrentDispatcher;
      var nk = ua.ReactCurrentOwner;
      var ok = ua.ReactCurrentBatchConfig;
      var K = 0;
      var Q = null;
      var Y = null;
      var Z = 0;
      var fj = 0;
      var ej = Uf(0);
      var T = 0;
      var pk = null;
      var rh = 0;
      var qk = 0;
      var rk = 0;
      var sk = null;
      var tk = null;
      var fk = 0;
      var Gj = Infinity;
      var uk = null;
      var Oi = false;
      var Pi = null;
      var Ri = null;
      var vk = false;
      var wk = null;
      var xk = 0;
      var yk = 0;
      var zk = null;
      var Ak = -1;
      var Bk = 0;
      function R() {
        return 0 !== (K & 6) ? B() : -1 !== Ak ? Ak : Ak = B();
      }
      function yi(a) {
        if (0 === (a.mode & 1)) return 1;
        if (0 !== (K & 2) && 0 !== Z) return Z & -Z;
        if (null !== Kg.transition) return 0 === Bk && (Bk = yc()), Bk;
        a = C;
        if (0 !== a) return a;
        a = window.event;
        a = void 0 === a ? 16 : jd(a.type);
        return a;
      }
      function gi(a, b, c, d) {
        if (50 < yk) throw yk = 0, zk = null, Error(p(185));
        Ac(a, c, d);
        if (0 === (K & 2) || a !== Q) a === Q && (0 === (K & 2) && (qk |= c), 4 === T && Ck(a, Z)), Dk(a, d), 1 === c && 0 === K && 0 === (b.mode & 1) && (Gj = B() + 500, fg && jg());
      }
      function Dk(a, b) {
        var c = a.callbackNode;
        wc(a, b);
        var d = uc(a, a === Q ? Z : 0);
        if (0 === d) null !== c && bc(c), a.callbackNode = null, a.callbackPriority = 0;
        else if (b = d & -d, a.callbackPriority !== b) {
          null != c && bc(c);
          if (1 === b) 0 === a.tag ? ig(Ek.bind(null, a)) : hg(Ek.bind(null, a)), Jf(function() {
            0 === (K & 6) && jg();
          }), c = null;
          else {
            switch (Dc(d)) {
              case 1:
                c = fc;
                break;
              case 4:
                c = gc;
                break;
              case 16:
                c = hc;
                break;
              case 536870912:
                c = jc;
                break;
              default:
                c = hc;
            }
            c = Fk(c, Gk.bind(null, a));
          }
          a.callbackPriority = b;
          a.callbackNode = c;
        }
      }
      function Gk(a, b) {
        Ak = -1;
        Bk = 0;
        if (0 !== (K & 6)) throw Error(p(327));
        var c = a.callbackNode;
        if (Hk() && a.callbackNode !== c) return null;
        var d = uc(a, a === Q ? Z : 0);
        if (0 === d) return null;
        if (0 !== (d & 30) || 0 !== (d & a.expiredLanes) || b) b = Ik(a, d);
        else {
          b = d;
          var e = K;
          K |= 2;
          var f = Jk();
          if (Q !== a || Z !== b) uk = null, Gj = B() + 500, Kk(a, b);
          do
            try {
              Lk();
              break;
            } catch (h) {
              Mk(a, h);
            }
          while (1);
          $g();
          mk.current = f;
          K = e;
          null !== Y ? b = 0 : (Q = null, Z = 0, b = T);
        }
        if (0 !== b) {
          2 === b && (e = xc(a), 0 !== e && (d = e, b = Nk(a, e)));
          if (1 === b) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
          if (6 === b) Ck(a, d);
          else {
            e = a.current.alternate;
            if (0 === (d & 30) && !Ok(e) && (b = Ik(a, d), 2 === b && (f = xc(a), 0 !== f && (d = f, b = Nk(a, f))), 1 === b)) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
            a.finishedWork = e;
            a.finishedLanes = d;
            switch (b) {
              case 0:
              case 1:
                throw Error(p(345));
              case 2:
                Pk(a, tk, uk);
                break;
              case 3:
                Ck(a, d);
                if ((d & 130023424) === d && (b = fk + 500 - B(), 10 < b)) {
                  if (0 !== uc(a, 0)) break;
                  e = a.suspendedLanes;
                  if ((e & d) !== d) {
                    R();
                    a.pingedLanes |= a.suspendedLanes & e;
                    break;
                  }
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), b);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 4:
                Ck(a, d);
                if ((d & 4194240) === d) break;
                b = a.eventTimes;
                for (e = -1; 0 < d; ) {
                  var g = 31 - oc(d);
                  f = 1 << g;
                  g = b[g];
                  g > e && (e = g);
                  d &= ~f;
                }
                d = e;
                d = B() - d;
                d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * lk(d / 1960)) - d;
                if (10 < d) {
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), d);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 5:
                Pk(a, tk, uk);
                break;
              default:
                throw Error(p(329));
            }
          }
        }
        Dk(a, B());
        return a.callbackNode === c ? Gk.bind(null, a) : null;
      }
      function Nk(a, b) {
        var c = sk;
        a.current.memoizedState.isDehydrated && (Kk(a, b).flags |= 256);
        a = Ik(a, b);
        2 !== a && (b = tk, tk = c, null !== b && Fj(b));
        return a;
      }
      function Fj(a) {
        null === tk ? tk = a : tk.push.apply(tk, a);
      }
      function Ok(a) {
        for (var b = a; ; ) {
          if (b.flags & 16384) {
            var c = b.updateQueue;
            if (null !== c && (c = c.stores, null !== c)) for (var d = 0; d < c.length; d++) {
              var e = c[d], f = e.getSnapshot;
              e = e.value;
              try {
                if (!He(f(), e)) return false;
              } catch (g) {
                return false;
              }
            }
          }
          c = b.child;
          if (b.subtreeFlags & 16384 && null !== c) c.return = b, b = c;
          else {
            if (b === a) break;
            for (; null === b.sibling; ) {
              if (null === b.return || b.return === a) return true;
              b = b.return;
            }
            b.sibling.return = b.return;
            b = b.sibling;
          }
        }
        return true;
      }
      function Ck(a, b) {
        b &= ~rk;
        b &= ~qk;
        a.suspendedLanes |= b;
        a.pingedLanes &= ~b;
        for (a = a.expirationTimes; 0 < b; ) {
          var c = 31 - oc(b), d = 1 << c;
          a[c] = -1;
          b &= ~d;
        }
      }
      function Ek(a) {
        if (0 !== (K & 6)) throw Error(p(327));
        Hk();
        var b = uc(a, 0);
        if (0 === (b & 1)) return Dk(a, B()), null;
        var c = Ik(a, b);
        if (0 !== a.tag && 2 === c) {
          var d = xc(a);
          0 !== d && (b = d, c = Nk(a, d));
        }
        if (1 === c) throw c = pk, Kk(a, 0), Ck(a, b), Dk(a, B()), c;
        if (6 === c) throw Error(p(345));
        a.finishedWork = a.current.alternate;
        a.finishedLanes = b;
        Pk(a, tk, uk);
        Dk(a, B());
        return null;
      }
      function Qk(a, b) {
        var c = K;
        K |= 1;
        try {
          return a(b);
        } finally {
          K = c, 0 === K && (Gj = B() + 500, fg && jg());
        }
      }
      function Rk(a) {
        null !== wk && 0 === wk.tag && 0 === (K & 6) && Hk();
        var b = K;
        K |= 1;
        var c = ok.transition, d = C;
        try {
          if (ok.transition = null, C = 1, a) return a();
        } finally {
          C = d, ok.transition = c, K = b, 0 === (K & 6) && jg();
        }
      }
      function Hj() {
        fj = ej.current;
        E(ej);
      }
      function Kk(a, b) {
        a.finishedWork = null;
        a.finishedLanes = 0;
        var c = a.timeoutHandle;
        -1 !== c && (a.timeoutHandle = -1, Gf(c));
        if (null !== Y) for (c = Y.return; null !== c; ) {
          var d = c;
          wg(d);
          switch (d.tag) {
            case 1:
              d = d.type.childContextTypes;
              null !== d && void 0 !== d && $f();
              break;
            case 3:
              zh();
              E(Wf);
              E(H);
              Eh();
              break;
            case 5:
              Bh(d);
              break;
            case 4:
              zh();
              break;
            case 13:
              E(L);
              break;
            case 19:
              E(L);
              break;
            case 10:
              ah(d.type._context);
              break;
            case 22:
            case 23:
              Hj();
          }
          c = c.return;
        }
        Q = a;
        Y = a = Pg(a.current, null);
        Z = fj = b;
        T = 0;
        pk = null;
        rk = qk = rh = 0;
        tk = sk = null;
        if (null !== fh) {
          for (b = 0; b < fh.length; b++) if (c = fh[b], d = c.interleaved, null !== d) {
            c.interleaved = null;
            var e = d.next, f = c.pending;
            if (null !== f) {
              var g = f.next;
              f.next = e;
              d.next = g;
            }
            c.pending = d;
          }
          fh = null;
        }
        return a;
      }
      function Mk(a, b) {
        do {
          var c = Y;
          try {
            $g();
            Fh.current = Rh;
            if (Ih) {
              for (var d = M.memoizedState; null !== d; ) {
                var e = d.queue;
                null !== e && (e.pending = null);
                d = d.next;
              }
              Ih = false;
            }
            Hh = 0;
            O = N = M = null;
            Jh = false;
            Kh = 0;
            nk.current = null;
            if (null === c || null === c.return) {
              T = 1;
              pk = b;
              Y = null;
              break;
            }
            a: {
              var f = a, g = c.return, h = c, k = b;
              b = Z;
              h.flags |= 32768;
              if (null !== k && "object" === typeof k && "function" === typeof k.then) {
                var l = k, m = h, q = m.tag;
                if (0 === (m.mode & 1) && (0 === q || 11 === q || 15 === q)) {
                  var r = m.alternate;
                  r ? (m.updateQueue = r.updateQueue, m.memoizedState = r.memoizedState, m.lanes = r.lanes) : (m.updateQueue = null, m.memoizedState = null);
                }
                var y = Ui(g);
                if (null !== y) {
                  y.flags &= -257;
                  Vi(y, g, h, f, b);
                  y.mode & 1 && Si(f, l, b);
                  b = y;
                  k = l;
                  var n2 = b.updateQueue;
                  if (null === n2) {
                    var t2 = /* @__PURE__ */ new Set();
                    t2.add(k);
                    b.updateQueue = t2;
                  } else n2.add(k);
                  break a;
                } else {
                  if (0 === (b & 1)) {
                    Si(f, l, b);
                    tj();
                    break a;
                  }
                  k = Error(p(426));
                }
              } else if (I && h.mode & 1) {
                var J = Ui(g);
                if (null !== J) {
                  0 === (J.flags & 65536) && (J.flags |= 256);
                  Vi(J, g, h, f, b);
                  Jg(Ji(k, h));
                  break a;
                }
              }
              f = k = Ji(k, h);
              4 !== T && (T = 2);
              null === sk ? sk = [f] : sk.push(f);
              f = g;
              do {
                switch (f.tag) {
                  case 3:
                    f.flags |= 65536;
                    b &= -b;
                    f.lanes |= b;
                    var x = Ni(f, k, b);
                    ph(f, x);
                    break a;
                  case 1:
                    h = k;
                    var w = f.type, u = f.stateNode;
                    if (0 === (f.flags & 128) && ("function" === typeof w.getDerivedStateFromError || null !== u && "function" === typeof u.componentDidCatch && (null === Ri || !Ri.has(u)))) {
                      f.flags |= 65536;
                      b &= -b;
                      f.lanes |= b;
                      var F = Qi(f, h, b);
                      ph(f, F);
                      break a;
                    }
                }
                f = f.return;
              } while (null !== f);
            }
            Sk(c);
          } catch (na) {
            b = na;
            Y === c && null !== c && (Y = c = c.return);
            continue;
          }
          break;
        } while (1);
      }
      function Jk() {
        var a = mk.current;
        mk.current = Rh;
        return null === a ? Rh : a;
      }
      function tj() {
        if (0 === T || 3 === T || 2 === T) T = 4;
        null === Q || 0 === (rh & 268435455) && 0 === (qk & 268435455) || Ck(Q, Z);
      }
      function Ik(a, b) {
        var c = K;
        K |= 2;
        var d = Jk();
        if (Q !== a || Z !== b) uk = null, Kk(a, b);
        do
          try {
            Tk();
            break;
          } catch (e) {
            Mk(a, e);
          }
        while (1);
        $g();
        K = c;
        mk.current = d;
        if (null !== Y) throw Error(p(261));
        Q = null;
        Z = 0;
        return T;
      }
      function Tk() {
        for (; null !== Y; ) Uk(Y);
      }
      function Lk() {
        for (; null !== Y && !cc(); ) Uk(Y);
      }
      function Uk(a) {
        var b = Vk(a.alternate, a, fj);
        a.memoizedProps = a.pendingProps;
        null === b ? Sk(a) : Y = b;
        nk.current = null;
      }
      function Sk(a) {
        var b = a;
        do {
          var c = b.alternate;
          a = b.return;
          if (0 === (b.flags & 32768)) {
            if (c = Ej(c, b, fj), null !== c) {
              Y = c;
              return;
            }
          } else {
            c = Ij(c, b);
            if (null !== c) {
              c.flags &= 32767;
              Y = c;
              return;
            }
            if (null !== a) a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null;
            else {
              T = 6;
              Y = null;
              return;
            }
          }
          b = b.sibling;
          if (null !== b) {
            Y = b;
            return;
          }
          Y = b = a;
        } while (null !== b);
        0 === T && (T = 5);
      }
      function Pk(a, b, c) {
        var d = C, e = ok.transition;
        try {
          ok.transition = null, C = 1, Wk(a, b, c, d);
        } finally {
          ok.transition = e, C = d;
        }
        return null;
      }
      function Wk(a, b, c, d) {
        do
          Hk();
        while (null !== wk);
        if (0 !== (K & 6)) throw Error(p(327));
        c = a.finishedWork;
        var e = a.finishedLanes;
        if (null === c) return null;
        a.finishedWork = null;
        a.finishedLanes = 0;
        if (c === a.current) throw Error(p(177));
        a.callbackNode = null;
        a.callbackPriority = 0;
        var f = c.lanes | c.childLanes;
        Bc(a, f);
        a === Q && (Y = Q = null, Z = 0);
        0 === (c.subtreeFlags & 2064) && 0 === (c.flags & 2064) || vk || (vk = true, Fk(hc, function() {
          Hk();
          return null;
        }));
        f = 0 !== (c.flags & 15990);
        if (0 !== (c.subtreeFlags & 15990) || f) {
          f = ok.transition;
          ok.transition = null;
          var g = C;
          C = 1;
          var h = K;
          K |= 4;
          nk.current = null;
          Oj(a, c);
          dk(c, a);
          Oe(Df);
          dd = !!Cf;
          Df = Cf = null;
          a.current = c;
          hk(c, a, e);
          dc();
          K = h;
          C = g;
          ok.transition = f;
        } else a.current = c;
        vk && (vk = false, wk = a, xk = e);
        f = a.pendingLanes;
        0 === f && (Ri = null);
        mc(c.stateNode, d);
        Dk(a, B());
        if (null !== b) for (d = a.onRecoverableError, c = 0; c < b.length; c++) e = b[c], d(e.value, { componentStack: e.stack, digest: e.digest });
        if (Oi) throw Oi = false, a = Pi, Pi = null, a;
        0 !== (xk & 1) && 0 !== a.tag && Hk();
        f = a.pendingLanes;
        0 !== (f & 1) ? a === zk ? yk++ : (yk = 0, zk = a) : yk = 0;
        jg();
        return null;
      }
      function Hk() {
        if (null !== wk) {
          var a = Dc(xk), b = ok.transition, c = C;
          try {
            ok.transition = null;
            C = 16 > a ? 16 : a;
            if (null === wk) var d = false;
            else {
              a = wk;
              wk = null;
              xk = 0;
              if (0 !== (K & 6)) throw Error(p(331));
              var e = K;
              K |= 4;
              for (V = a.current; null !== V; ) {
                var f = V, g = f.child;
                if (0 !== (V.flags & 16)) {
                  var h = f.deletions;
                  if (null !== h) {
                    for (var k = 0; k < h.length; k++) {
                      var l = h[k];
                      for (V = l; null !== V; ) {
                        var m = V;
                        switch (m.tag) {
                          case 0:
                          case 11:
                          case 15:
                            Pj(8, m, f);
                        }
                        var q = m.child;
                        if (null !== q) q.return = m, V = q;
                        else for (; null !== V; ) {
                          m = V;
                          var r = m.sibling, y = m.return;
                          Sj(m);
                          if (m === l) {
                            V = null;
                            break;
                          }
                          if (null !== r) {
                            r.return = y;
                            V = r;
                            break;
                          }
                          V = y;
                        }
                      }
                    }
                    var n2 = f.alternate;
                    if (null !== n2) {
                      var t2 = n2.child;
                      if (null !== t2) {
                        n2.child = null;
                        do {
                          var J = t2.sibling;
                          t2.sibling = null;
                          t2 = J;
                        } while (null !== t2);
                      }
                    }
                    V = f;
                  }
                }
                if (0 !== (f.subtreeFlags & 2064) && null !== g) g.return = f, V = g;
                else b: for (; null !== V; ) {
                  f = V;
                  if (0 !== (f.flags & 2048)) switch (f.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Pj(9, f, f.return);
                  }
                  var x = f.sibling;
                  if (null !== x) {
                    x.return = f.return;
                    V = x;
                    break b;
                  }
                  V = f.return;
                }
              }
              var w = a.current;
              for (V = w; null !== V; ) {
                g = V;
                var u = g.child;
                if (0 !== (g.subtreeFlags & 2064) && null !== u) u.return = g, V = u;
                else b: for (g = w; null !== V; ) {
                  h = V;
                  if (0 !== (h.flags & 2048)) try {
                    switch (h.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Qj(9, h);
                    }
                  } catch (na) {
                    W(h, h.return, na);
                  }
                  if (h === g) {
                    V = null;
                    break b;
                  }
                  var F = h.sibling;
                  if (null !== F) {
                    F.return = h.return;
                    V = F;
                    break b;
                  }
                  V = h.return;
                }
              }
              K = e;
              jg();
              if (lc && "function" === typeof lc.onPostCommitFiberRoot) try {
                lc.onPostCommitFiberRoot(kc, a);
              } catch (na) {
              }
              d = true;
            }
            return d;
          } finally {
            C = c, ok.transition = b;
          }
        }
        return false;
      }
      function Xk(a, b, c) {
        b = Ji(c, b);
        b = Ni(a, b, 1);
        a = nh(a, b, 1);
        b = R();
        null !== a && (Ac(a, 1, b), Dk(a, b));
      }
      function W(a, b, c) {
        if (3 === a.tag) Xk(a, a, c);
        else for (; null !== b; ) {
          if (3 === b.tag) {
            Xk(b, a, c);
            break;
          } else if (1 === b.tag) {
            var d = b.stateNode;
            if ("function" === typeof b.type.getDerivedStateFromError || "function" === typeof d.componentDidCatch && (null === Ri || !Ri.has(d))) {
              a = Ji(c, a);
              a = Qi(b, a, 1);
              b = nh(b, a, 1);
              a = R();
              null !== b && (Ac(b, 1, a), Dk(b, a));
              break;
            }
          }
          b = b.return;
        }
      }
      function Ti(a, b, c) {
        var d = a.pingCache;
        null !== d && d.delete(b);
        b = R();
        a.pingedLanes |= a.suspendedLanes & c;
        Q === a && (Z & c) === c && (4 === T || 3 === T && (Z & 130023424) === Z && 500 > B() - fk ? Kk(a, 0) : rk |= c);
        Dk(a, b);
      }
      function Yk(a, b) {
        0 === b && (0 === (a.mode & 1) ? b = 1 : (b = sc, sc <<= 1, 0 === (sc & 130023424) && (sc = 4194304)));
        var c = R();
        a = ih(a, b);
        null !== a && (Ac(a, b, c), Dk(a, c));
      }
      function uj(a) {
        var b = a.memoizedState, c = 0;
        null !== b && (c = b.retryLane);
        Yk(a, c);
      }
      function bk(a, b) {
        var c = 0;
        switch (a.tag) {
          case 13:
            var d = a.stateNode;
            var e = a.memoizedState;
            null !== e && (c = e.retryLane);
            break;
          case 19:
            d = a.stateNode;
            break;
          default:
            throw Error(p(314));
        }
        null !== d && d.delete(b);
        Yk(a, c);
      }
      var Vk;
      Vk = function(a, b, c) {
        if (null !== a) if (a.memoizedProps !== b.pendingProps || Wf.current) dh = true;
        else {
          if (0 === (a.lanes & c) && 0 === (b.flags & 128)) return dh = false, yj(a, b, c);
          dh = 0 !== (a.flags & 131072) ? true : false;
        }
        else dh = false, I && 0 !== (b.flags & 1048576) && ug(b, ng, b.index);
        b.lanes = 0;
        switch (b.tag) {
          case 2:
            var d = b.type;
            ij(a, b);
            a = b.pendingProps;
            var e = Yf(b, H.current);
            ch(b, c);
            e = Nh(null, b, d, a, e, c);
            var f = Sh();
            b.flags |= 1;
            "object" === typeof e && null !== e && "function" === typeof e.render && void 0 === e.$$typeof ? (b.tag = 1, b.memoizedState = null, b.updateQueue = null, Zf(d) ? (f = true, cg(b)) : f = false, b.memoizedState = null !== e.state && void 0 !== e.state ? e.state : null, kh(b), e.updater = Ei, b.stateNode = e, e._reactInternals = b, Ii(b, d, a, c), b = jj(null, b, d, true, f, c)) : (b.tag = 0, I && f && vg(b), Xi(null, b, e, c), b = b.child);
            return b;
          case 16:
            d = b.elementType;
            a: {
              ij(a, b);
              a = b.pendingProps;
              e = d._init;
              d = e(d._payload);
              b.type = d;
              e = b.tag = Zk(d);
              a = Ci(d, a);
              switch (e) {
                case 0:
                  b = cj(null, b, d, a, c);
                  break a;
                case 1:
                  b = hj(null, b, d, a, c);
                  break a;
                case 11:
                  b = Yi(null, b, d, a, c);
                  break a;
                case 14:
                  b = $i(null, b, d, Ci(d.type, a), c);
                  break a;
              }
              throw Error(p(
                306,
                d,
                ""
              ));
            }
            return b;
          case 0:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), cj(a, b, d, e, c);
          case 1:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), hj(a, b, d, e, c);
          case 3:
            a: {
              kj(b);
              if (null === a) throw Error(p(387));
              d = b.pendingProps;
              f = b.memoizedState;
              e = f.element;
              lh(a, b);
              qh(b, d, null, c);
              var g = b.memoizedState;
              d = g.element;
              if (f.isDehydrated) if (f = { element: d, isDehydrated: false, cache: g.cache, pendingSuspenseBoundaries: g.pendingSuspenseBoundaries, transitions: g.transitions }, b.updateQueue.baseState = f, b.memoizedState = f, b.flags & 256) {
                e = Ji(Error(p(423)), b);
                b = lj(a, b, d, c, e);
                break a;
              } else if (d !== e) {
                e = Ji(Error(p(424)), b);
                b = lj(a, b, d, c, e);
                break a;
              } else for (yg = Lf(b.stateNode.containerInfo.firstChild), xg = b, I = true, zg = null, c = Vg(b, null, d, c), b.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
              else {
                Ig();
                if (d === e) {
                  b = Zi(a, b, c);
                  break a;
                }
                Xi(a, b, d, c);
              }
              b = b.child;
            }
            return b;
          case 5:
            return Ah(b), null === a && Eg(b), d = b.type, e = b.pendingProps, f = null !== a ? a.memoizedProps : null, g = e.children, Ef(d, e) ? g = null : null !== f && Ef(d, f) && (b.flags |= 32), gj(a, b), Xi(a, b, g, c), b.child;
          case 6:
            return null === a && Eg(b), null;
          case 13:
            return oj(a, b, c);
          case 4:
            return yh(b, b.stateNode.containerInfo), d = b.pendingProps, null === a ? b.child = Ug(b, null, d, c) : Xi(a, b, d, c), b.child;
          case 11:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), Yi(a, b, d, e, c);
          case 7:
            return Xi(a, b, b.pendingProps, c), b.child;
          case 8:
            return Xi(a, b, b.pendingProps.children, c), b.child;
          case 12:
            return Xi(a, b, b.pendingProps.children, c), b.child;
          case 10:
            a: {
              d = b.type._context;
              e = b.pendingProps;
              f = b.memoizedProps;
              g = e.value;
              G(Wg, d._currentValue);
              d._currentValue = g;
              if (null !== f) if (He(f.value, g)) {
                if (f.children === e.children && !Wf.current) {
                  b = Zi(a, b, c);
                  break a;
                }
              } else for (f = b.child, null !== f && (f.return = b); null !== f; ) {
                var h = f.dependencies;
                if (null !== h) {
                  g = f.child;
                  for (var k = h.firstContext; null !== k; ) {
                    if (k.context === d) {
                      if (1 === f.tag) {
                        k = mh(-1, c & -c);
                        k.tag = 2;
                        var l = f.updateQueue;
                        if (null !== l) {
                          l = l.shared;
                          var m = l.pending;
                          null === m ? k.next = k : (k.next = m.next, m.next = k);
                          l.pending = k;
                        }
                      }
                      f.lanes |= c;
                      k = f.alternate;
                      null !== k && (k.lanes |= c);
                      bh(
                        f.return,
                        c,
                        b
                      );
                      h.lanes |= c;
                      break;
                    }
                    k = k.next;
                  }
                } else if (10 === f.tag) g = f.type === b.type ? null : f.child;
                else if (18 === f.tag) {
                  g = f.return;
                  if (null === g) throw Error(p(341));
                  g.lanes |= c;
                  h = g.alternate;
                  null !== h && (h.lanes |= c);
                  bh(g, c, b);
                  g = f.sibling;
                } else g = f.child;
                if (null !== g) g.return = f;
                else for (g = f; null !== g; ) {
                  if (g === b) {
                    g = null;
                    break;
                  }
                  f = g.sibling;
                  if (null !== f) {
                    f.return = g.return;
                    g = f;
                    break;
                  }
                  g = g.return;
                }
                f = g;
              }
              Xi(a, b, e.children, c);
              b = b.child;
            }
            return b;
          case 9:
            return e = b.type, d = b.pendingProps.children, ch(b, c), e = eh(e), d = d(e), b.flags |= 1, Xi(a, b, d, c), b.child;
          case 14:
            return d = b.type, e = Ci(d, b.pendingProps), e = Ci(d.type, e), $i(a, b, d, e, c);
          case 15:
            return bj(a, b, b.type, b.pendingProps, c);
          case 17:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), ij(a, b), b.tag = 1, Zf(d) ? (a = true, cg(b)) : a = false, ch(b, c), Gi(b, d, e), Ii(b, d, e, c), jj(null, b, d, true, a, c);
          case 19:
            return xj(a, b, c);
          case 22:
            return dj(a, b, c);
        }
        throw Error(p(156, b.tag));
      };
      function Fk(a, b) {
        return ac(a, b);
      }
      function $k(a, b, c, d) {
        this.tag = a;
        this.key = c;
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
        this.index = 0;
        this.ref = null;
        this.pendingProps = b;
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
        this.mode = d;
        this.subtreeFlags = this.flags = 0;
        this.deletions = null;
        this.childLanes = this.lanes = 0;
        this.alternate = null;
      }
      function Bg(a, b, c, d) {
        return new $k(a, b, c, d);
      }
      function aj(a) {
        a = a.prototype;
        return !(!a || !a.isReactComponent);
      }
      function Zk(a) {
        if ("function" === typeof a) return aj(a) ? 1 : 0;
        if (void 0 !== a && null !== a) {
          a = a.$$typeof;
          if (a === Da) return 11;
          if (a === Ga) return 14;
        }
        return 2;
      }
      function Pg(a, b) {
        var c = a.alternate;
        null === c ? (c = Bg(a.tag, b, a.key, a.mode), c.elementType = a.elementType, c.type = a.type, c.stateNode = a.stateNode, c.alternate = a, a.alternate = c) : (c.pendingProps = b, c.type = a.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null);
        c.flags = a.flags & 14680064;
        c.childLanes = a.childLanes;
        c.lanes = a.lanes;
        c.child = a.child;
        c.memoizedProps = a.memoizedProps;
        c.memoizedState = a.memoizedState;
        c.updateQueue = a.updateQueue;
        b = a.dependencies;
        c.dependencies = null === b ? null : { lanes: b.lanes, firstContext: b.firstContext };
        c.sibling = a.sibling;
        c.index = a.index;
        c.ref = a.ref;
        return c;
      }
      function Rg(a, b, c, d, e, f) {
        var g = 2;
        d = a;
        if ("function" === typeof a) aj(a) && (g = 1);
        else if ("string" === typeof a) g = 5;
        else a: switch (a) {
          case ya:
            return Tg(c.children, e, f, b);
          case za:
            g = 8;
            e |= 8;
            break;
          case Aa:
            return a = Bg(12, c, b, e | 2), a.elementType = Aa, a.lanes = f, a;
          case Ea:
            return a = Bg(13, c, b, e), a.elementType = Ea, a.lanes = f, a;
          case Fa:
            return a = Bg(19, c, b, e), a.elementType = Fa, a.lanes = f, a;
          case Ia:
            return pj(c, e, f, b);
          default:
            if ("object" === typeof a && null !== a) switch (a.$$typeof) {
              case Ba:
                g = 10;
                break a;
              case Ca:
                g = 9;
                break a;
              case Da:
                g = 11;
                break a;
              case Ga:
                g = 14;
                break a;
              case Ha:
                g = 16;
                d = null;
                break a;
            }
            throw Error(p(130, null == a ? a : typeof a, ""));
        }
        b = Bg(g, c, b, e);
        b.elementType = a;
        b.type = d;
        b.lanes = f;
        return b;
      }
      function Tg(a, b, c, d) {
        a = Bg(7, a, d, b);
        a.lanes = c;
        return a;
      }
      function pj(a, b, c, d) {
        a = Bg(22, a, d, b);
        a.elementType = Ia;
        a.lanes = c;
        a.stateNode = { isHidden: false };
        return a;
      }
      function Qg(a, b, c) {
        a = Bg(6, a, null, b);
        a.lanes = c;
        return a;
      }
      function Sg(a, b, c) {
        b = Bg(4, null !== a.children ? a.children : [], a.key, b);
        b.lanes = c;
        b.stateNode = { containerInfo: a.containerInfo, pendingChildren: null, implementation: a.implementation };
        return b;
      }
      function al(a, b, c, d, e) {
        this.tag = b;
        this.containerInfo = a;
        this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
        this.timeoutHandle = -1;
        this.callbackNode = this.pendingContext = this.context = null;
        this.callbackPriority = 0;
        this.eventTimes = zc(0);
        this.expirationTimes = zc(-1);
        this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
        this.entanglements = zc(0);
        this.identifierPrefix = d;
        this.onRecoverableError = e;
        this.mutableSourceEagerHydrationData = null;
      }
      function bl(a, b, c, d, e, f, g, h, k) {
        a = new al(a, b, c, h, k);
        1 === b ? (b = 1, true === f && (b |= 8)) : b = 0;
        f = Bg(3, null, null, b);
        a.current = f;
        f.stateNode = a;
        f.memoizedState = { element: d, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null };
        kh(f);
        return a;
      }
      function cl(a, b, c) {
        var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
        return { $$typeof: wa, key: null == d ? null : "" + d, children: a, containerInfo: b, implementation: c };
      }
      function dl(a) {
        if (!a) return Vf;
        a = a._reactInternals;
        a: {
          if (Vb(a) !== a || 1 !== a.tag) throw Error(p(170));
          var b = a;
          do {
            switch (b.tag) {
              case 3:
                b = b.stateNode.context;
                break a;
              case 1:
                if (Zf(b.type)) {
                  b = b.stateNode.__reactInternalMemoizedMergedChildContext;
                  break a;
                }
            }
            b = b.return;
          } while (null !== b);
          throw Error(p(171));
        }
        if (1 === a.tag) {
          var c = a.type;
          if (Zf(c)) return bg(a, c, b);
        }
        return b;
      }
      function el(a, b, c, d, e, f, g, h, k) {
        a = bl(c, d, true, a, e, f, g, h, k);
        a.context = dl(null);
        c = a.current;
        d = R();
        e = yi(c);
        f = mh(d, e);
        f.callback = void 0 !== b && null !== b ? b : null;
        nh(c, f, e);
        a.current.lanes = e;
        Ac(a, e, d);
        Dk(a, d);
        return a;
      }
      function fl(a, b, c, d) {
        var e = b.current, f = R(), g = yi(e);
        c = dl(c);
        null === b.context ? b.context = c : b.pendingContext = c;
        b = mh(f, g);
        b.payload = { element: a };
        d = void 0 === d ? null : d;
        null !== d && (b.callback = d);
        a = nh(e, b, g);
        null !== a && (gi(a, e, g, f), oh(a, e, g));
        return g;
      }
      function gl(a) {
        a = a.current;
        if (!a.child) return null;
        switch (a.child.tag) {
          case 5:
            return a.child.stateNode;
          default:
            return a.child.stateNode;
        }
      }
      function hl(a, b) {
        a = a.memoizedState;
        if (null !== a && null !== a.dehydrated) {
          var c = a.retryLane;
          a.retryLane = 0 !== c && c < b ? c : b;
        }
      }
      function il(a, b) {
        hl(a, b);
        (a = a.alternate) && hl(a, b);
      }
      function jl() {
        return null;
      }
      var kl = "function" === typeof reportError ? reportError : function(a) {
        console.error(a);
      };
      function ll(a) {
        this._internalRoot = a;
      }
      ml.prototype.render = ll.prototype.render = function(a) {
        var b = this._internalRoot;
        if (null === b) throw Error(p(409));
        fl(a, b, null, null);
      };
      ml.prototype.unmount = ll.prototype.unmount = function() {
        var a = this._internalRoot;
        if (null !== a) {
          this._internalRoot = null;
          var b = a.containerInfo;
          Rk(function() {
            fl(null, a, null, null);
          });
          b[uf] = null;
        }
      };
      function ml(a) {
        this._internalRoot = a;
      }
      ml.prototype.unstable_scheduleHydration = function(a) {
        if (a) {
          var b = Hc();
          a = { blockedOn: null, target: a, priority: b };
          for (var c = 0; c < Qc.length && 0 !== b && b < Qc[c].priority; c++) ;
          Qc.splice(c, 0, a);
          0 === c && Vc(a);
        }
      };
      function nl(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType);
      }
      function ol(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType && (8 !== a.nodeType || " react-mount-point-unstable " !== a.nodeValue));
      }
      function pl() {
      }
      function ql(a, b, c, d, e) {
        if (e) {
          if ("function" === typeof d) {
            var f = d;
            d = function() {
              var a2 = gl(g);
              f.call(a2);
            };
          }
          var g = el(b, d, a, 0, null, false, false, "", pl);
          a._reactRootContainer = g;
          a[uf] = g.current;
          sf(8 === a.nodeType ? a.parentNode : a);
          Rk();
          return g;
        }
        for (; e = a.lastChild; ) a.removeChild(e);
        if ("function" === typeof d) {
          var h = d;
          d = function() {
            var a2 = gl(k);
            h.call(a2);
          };
        }
        var k = bl(a, 0, false, null, null, false, false, "", pl);
        a._reactRootContainer = k;
        a[uf] = k.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        Rk(function() {
          fl(b, k, c, d);
        });
        return k;
      }
      function rl(a, b, c, d, e) {
        var f = c._reactRootContainer;
        if (f) {
          var g = f;
          if ("function" === typeof e) {
            var h = e;
            e = function() {
              var a2 = gl(g);
              h.call(a2);
            };
          }
          fl(b, g, a, e);
        } else g = ql(c, b, a, e, d);
        return gl(g);
      }
      Ec = function(a) {
        switch (a.tag) {
          case 3:
            var b = a.stateNode;
            if (b.current.memoizedState.isDehydrated) {
              var c = tc(b.pendingLanes);
              0 !== c && (Cc(b, c | 1), Dk(b, B()), 0 === (K & 6) && (Gj = B() + 500, jg()));
            }
            break;
          case 13:
            Rk(function() {
              var b2 = ih(a, 1);
              if (null !== b2) {
                var c2 = R();
                gi(b2, a, 1, c2);
              }
            }), il(a, 1);
        }
      };
      Fc = function(a) {
        if (13 === a.tag) {
          var b = ih(a, 134217728);
          if (null !== b) {
            var c = R();
            gi(b, a, 134217728, c);
          }
          il(a, 134217728);
        }
      };
      Gc = function(a) {
        if (13 === a.tag) {
          var b = yi(a), c = ih(a, b);
          if (null !== c) {
            var d = R();
            gi(c, a, b, d);
          }
          il(a, b);
        }
      };
      Hc = function() {
        return C;
      };
      Ic = function(a, b) {
        var c = C;
        try {
          return C = a, b();
        } finally {
          C = c;
        }
      };
      yb = function(a, b, c) {
        switch (b) {
          case "input":
            bb(a, c);
            b = c.name;
            if ("radio" === c.type && null != b) {
              for (c = a; c.parentNode; ) c = c.parentNode;
              c = c.querySelectorAll("input[name=" + JSON.stringify("" + b) + '][type="radio"]');
              for (b = 0; b < c.length; b++) {
                var d = c[b];
                if (d !== a && d.form === a.form) {
                  var e = Db(d);
                  if (!e) throw Error(p(90));
                  Wa(d);
                  bb(d, e);
                }
              }
            }
            break;
          case "textarea":
            ib(a, c);
            break;
          case "select":
            b = c.value, null != b && fb(a, !!c.multiple, b, false);
        }
      };
      Gb = Qk;
      Hb = Rk;
      var sl = { usingClientEntryPoint: false, Events: [Cb, ue, Db, Eb, Fb, Qk] };
      var tl = { findFiberByHostInstance: Wc, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" };
      var ul = { bundleType: tl.bundleType, version: tl.version, rendererPackageName: tl.rendererPackageName, rendererConfig: tl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ua.ReactCurrentDispatcher, findHostInstanceByFiber: function(a) {
        a = Zb(a);
        return null === a ? null : a.stateNode;
      }, findFiberByHostInstance: tl.findFiberByHostInstance || jl, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
      if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
        vl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!vl.isDisabled && vl.supportsFiber) try {
          kc = vl.inject(ul), lc = vl;
        } catch (a) {
        }
      }
      var vl;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl;
      exports.createPortal = function(a, b) {
        var c = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
        if (!nl(b)) throw Error(p(200));
        return cl(a, b, null, c);
      };
      exports.createRoot = function(a, b) {
        if (!nl(a)) throw Error(p(299));
        var c = false, d = "", e = kl;
        null !== b && void 0 !== b && (true === b.unstable_strictMode && (c = true), void 0 !== b.identifierPrefix && (d = b.identifierPrefix), void 0 !== b.onRecoverableError && (e = b.onRecoverableError));
        b = bl(a, 1, false, null, null, c, false, d, e);
        a[uf] = b.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        return new ll(b);
      };
      exports.findDOMNode = function(a) {
        if (null == a) return null;
        if (1 === a.nodeType) return a;
        var b = a._reactInternals;
        if (void 0 === b) {
          if ("function" === typeof a.render) throw Error(p(188));
          a = Object.keys(a).join(",");
          throw Error(p(268, a));
        }
        a = Zb(b);
        a = null === a ? null : a.stateNode;
        return a;
      };
      exports.flushSync = function(a) {
        return Rk(a);
      };
      exports.hydrate = function(a, b, c) {
        if (!ol(b)) throw Error(p(200));
        return rl(null, a, b, true, c);
      };
      exports.hydrateRoot = function(a, b, c) {
        if (!nl(a)) throw Error(p(405));
        var d = null != c && c.hydratedSources || null, e = false, f = "", g = kl;
        null !== c && void 0 !== c && (true === c.unstable_strictMode && (e = true), void 0 !== c.identifierPrefix && (f = c.identifierPrefix), void 0 !== c.onRecoverableError && (g = c.onRecoverableError));
        b = el(b, null, a, 1, null != c ? c : null, e, false, f, g);
        a[uf] = b.current;
        sf(a);
        if (d) for (a = 0; a < d.length; a++) c = d[a], e = c._getVersion, e = e(c._source), null == b.mutableSourceEagerHydrationData ? b.mutableSourceEagerHydrationData = [c, e] : b.mutableSourceEagerHydrationData.push(
          c,
          e
        );
        return new ml(b);
      };
      exports.render = function(a, b, c) {
        if (!ol(b)) throw Error(p(200));
        return rl(null, a, b, false, c);
      };
      exports.unmountComponentAtNode = function(a) {
        if (!ol(a)) throw Error(p(40));
        return a._reactRootContainer ? (Rk(function() {
          rl(null, null, a, false, function() {
            a._reactRootContainer = null;
            a[uf] = null;
          });
        }), true) : false;
      };
      exports.unstable_batchedUpdates = Qk;
      exports.unstable_renderSubtreeIntoContainer = function(a, b, c, d) {
        if (!ol(c)) throw Error(p(200));
        if (null == a || void 0 === a._reactInternals) throw Error(p(38));
        return rl(a, b, c, false, d);
      };
      exports.version = "18.3.1-next-f1338f8080-20240426";
    }
  });

  // node_modules/react-dom/index.js
  var require_react_dom = __commonJS({
    "node_modules/react-dom/index.js"(exports, module) {
      "use strict";
      function checkDCE() {
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
          return;
        }
        if (false) {
          throw new Error("^_^");
        }
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
        } catch (err) {
          console.error(err);
        }
      }
      if (true) {
        checkDCE();
        module.exports = require_react_dom_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/react-dom/client.js
  var require_client = __commonJS({
    "node_modules/react-dom/client.js"(exports) {
      "use strict";
      var m = require_react_dom();
      if (true) {
        exports.createRoot = m.createRoot;
        exports.hydrateRoot = m.hydrateRoot;
      } else {
        i = m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
        exports.createRoot = function(c, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.createRoot(c, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
        exports.hydrateRoot = function(c, h, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.hydrateRoot(c, h, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
      }
      var i;
    }
  });

  // node_modules/qrcode/lib/can-promise.js
  var require_can_promise = __commonJS({
    "node_modules/qrcode/lib/can-promise.js"(exports, module) {
      module.exports = function() {
        return typeof Promise === "function" && Promise.prototype && Promise.prototype.then;
      };
    }
  });

  // node_modules/qrcode/lib/core/utils.js
  var require_utils = __commonJS({
    "node_modules/qrcode/lib/core/utils.js"(exports) {
      var toSJISFunction;
      var CODEWORDS_COUNT = [
        0,
        // Not used
        26,
        44,
        70,
        100,
        134,
        172,
        196,
        242,
        292,
        346,
        404,
        466,
        532,
        581,
        655,
        733,
        815,
        901,
        991,
        1085,
        1156,
        1258,
        1364,
        1474,
        1588,
        1706,
        1828,
        1921,
        2051,
        2185,
        2323,
        2465,
        2611,
        2761,
        2876,
        3034,
        3196,
        3362,
        3532,
        3706
      ];
      exports.getSymbolSize = function getSymbolSize(version) {
        if (!version) throw new Error('"version" cannot be null or undefined');
        if (version < 1 || version > 40) throw new Error('"version" should be in range from 1 to 40');
        return version * 4 + 17;
      };
      exports.getSymbolTotalCodewords = function getSymbolTotalCodewords(version) {
        return CODEWORDS_COUNT[version];
      };
      exports.getBCHDigit = function(data) {
        let digit = 0;
        while (data !== 0) {
          digit++;
          data >>>= 1;
        }
        return digit;
      };
      exports.setToSJISFunction = function setToSJISFunction(f) {
        if (typeof f !== "function") {
          throw new Error('"toSJISFunc" is not a valid function.');
        }
        toSJISFunction = f;
      };
      exports.isKanjiModeEnabled = function() {
        return typeof toSJISFunction !== "undefined";
      };
      exports.toSJIS = function toSJIS(kanji) {
        return toSJISFunction(kanji);
      };
    }
  });

  // node_modules/qrcode/lib/core/error-correction-level.js
  var require_error_correction_level = __commonJS({
    "node_modules/qrcode/lib/core/error-correction-level.js"(exports) {
      exports.L = { bit: 1 };
      exports.M = { bit: 0 };
      exports.Q = { bit: 3 };
      exports.H = { bit: 2 };
      function fromString(string) {
        if (typeof string !== "string") {
          throw new Error("Param is not a string");
        }
        const lcStr = string.toLowerCase();
        switch (lcStr) {
          case "l":
          case "low":
            return exports.L;
          case "m":
          case "medium":
            return exports.M;
          case "q":
          case "quartile":
            return exports.Q;
          case "h":
          case "high":
            return exports.H;
          default:
            throw new Error("Unknown EC Level: " + string);
        }
      }
      exports.isValid = function isValid(level) {
        return level && typeof level.bit !== "undefined" && level.bit >= 0 && level.bit < 4;
      };
      exports.from = function from(value, defaultValue) {
        if (exports.isValid(value)) {
          return value;
        }
        try {
          return fromString(value);
        } catch (e) {
          return defaultValue;
        }
      };
    }
  });

  // node_modules/qrcode/lib/core/bit-buffer.js
  var require_bit_buffer = __commonJS({
    "node_modules/qrcode/lib/core/bit-buffer.js"(exports, module) {
      function BitBuffer() {
        this.buffer = [];
        this.length = 0;
      }
      BitBuffer.prototype = {
        get: function(index) {
          const bufIndex = Math.floor(index / 8);
          return (this.buffer[bufIndex] >>> 7 - index % 8 & 1) === 1;
        },
        put: function(num, length) {
          for (let i = 0; i < length; i++) {
            this.putBit((num >>> length - i - 1 & 1) === 1);
          }
        },
        getLengthInBits: function() {
          return this.length;
        },
        putBit: function(bit) {
          const bufIndex = Math.floor(this.length / 8);
          if (this.buffer.length <= bufIndex) {
            this.buffer.push(0);
          }
          if (bit) {
            this.buffer[bufIndex] |= 128 >>> this.length % 8;
          }
          this.length++;
        }
      };
      module.exports = BitBuffer;
    }
  });

  // node_modules/qrcode/lib/core/bit-matrix.js
  var require_bit_matrix = __commonJS({
    "node_modules/qrcode/lib/core/bit-matrix.js"(exports, module) {
      function BitMatrix(size) {
        if (!size || size < 1) {
          throw new Error("BitMatrix size must be defined and greater than 0");
        }
        this.size = size;
        this.data = new Uint8Array(size * size);
        this.reservedBit = new Uint8Array(size * size);
      }
      BitMatrix.prototype.set = function(row, col, value, reserved) {
        const index = row * this.size + col;
        this.data[index] = value;
        if (reserved) this.reservedBit[index] = true;
      };
      BitMatrix.prototype.get = function(row, col) {
        return this.data[row * this.size + col];
      };
      BitMatrix.prototype.xor = function(row, col, value) {
        this.data[row * this.size + col] ^= value;
      };
      BitMatrix.prototype.isReserved = function(row, col) {
        return this.reservedBit[row * this.size + col];
      };
      module.exports = BitMatrix;
    }
  });

  // node_modules/qrcode/lib/core/alignment-pattern.js
  var require_alignment_pattern = __commonJS({
    "node_modules/qrcode/lib/core/alignment-pattern.js"(exports) {
      var getSymbolSize = require_utils().getSymbolSize;
      exports.getRowColCoords = function getRowColCoords(version) {
        if (version === 1) return [];
        const posCount = Math.floor(version / 7) + 2;
        const size = getSymbolSize(version);
        const intervals = size === 145 ? 26 : Math.ceil((size - 13) / (2 * posCount - 2)) * 2;
        const positions = [size - 7];
        for (let i = 1; i < posCount - 1; i++) {
          positions[i] = positions[i - 1] - intervals;
        }
        positions.push(6);
        return positions.reverse();
      };
      exports.getPositions = function getPositions(version) {
        const coords = [];
        const pos = exports.getRowColCoords(version);
        const posLength = pos.length;
        for (let i = 0; i < posLength; i++) {
          for (let j = 0; j < posLength; j++) {
            if (i === 0 && j === 0 || // top-left
            i === 0 && j === posLength - 1 || // bottom-left
            i === posLength - 1 && j === 0) {
              continue;
            }
            coords.push([pos[i], pos[j]]);
          }
        }
        return coords;
      };
    }
  });

  // node_modules/qrcode/lib/core/finder-pattern.js
  var require_finder_pattern = __commonJS({
    "node_modules/qrcode/lib/core/finder-pattern.js"(exports) {
      var getSymbolSize = require_utils().getSymbolSize;
      var FINDER_PATTERN_SIZE = 7;
      exports.getPositions = function getPositions(version) {
        const size = getSymbolSize(version);
        return [
          // top-left
          [0, 0],
          // top-right
          [size - FINDER_PATTERN_SIZE, 0],
          // bottom-left
          [0, size - FINDER_PATTERN_SIZE]
        ];
      };
    }
  });

  // node_modules/qrcode/lib/core/mask-pattern.js
  var require_mask_pattern = __commonJS({
    "node_modules/qrcode/lib/core/mask-pattern.js"(exports) {
      exports.Patterns = {
        PATTERN000: 0,
        PATTERN001: 1,
        PATTERN010: 2,
        PATTERN011: 3,
        PATTERN100: 4,
        PATTERN101: 5,
        PATTERN110: 6,
        PATTERN111: 7
      };
      var PenaltyScores = {
        N1: 3,
        N2: 3,
        N3: 40,
        N4: 10
      };
      exports.isValid = function isValid(mask) {
        return mask != null && mask !== "" && !isNaN(mask) && mask >= 0 && mask <= 7;
      };
      exports.from = function from(value) {
        return exports.isValid(value) ? parseInt(value, 10) : void 0;
      };
      exports.getPenaltyN1 = function getPenaltyN1(data) {
        const size = data.size;
        let points = 0;
        let sameCountCol = 0;
        let sameCountRow = 0;
        let lastCol = null;
        let lastRow = null;
        for (let row = 0; row < size; row++) {
          sameCountCol = sameCountRow = 0;
          lastCol = lastRow = null;
          for (let col = 0; col < size; col++) {
            let module2 = data.get(row, col);
            if (module2 === lastCol) {
              sameCountCol++;
            } else {
              if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
              lastCol = module2;
              sameCountCol = 1;
            }
            module2 = data.get(col, row);
            if (module2 === lastRow) {
              sameCountRow++;
            } else {
              if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
              lastRow = module2;
              sameCountRow = 1;
            }
          }
          if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
          if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
        }
        return points;
      };
      exports.getPenaltyN2 = function getPenaltyN2(data) {
        const size = data.size;
        let points = 0;
        for (let row = 0; row < size - 1; row++) {
          for (let col = 0; col < size - 1; col++) {
            const last = data.get(row, col) + data.get(row, col + 1) + data.get(row + 1, col) + data.get(row + 1, col + 1);
            if (last === 4 || last === 0) points++;
          }
        }
        return points * PenaltyScores.N2;
      };
      exports.getPenaltyN3 = function getPenaltyN3(data) {
        const size = data.size;
        let points = 0;
        let bitsCol = 0;
        let bitsRow = 0;
        for (let row = 0; row < size; row++) {
          bitsCol = bitsRow = 0;
          for (let col = 0; col < size; col++) {
            bitsCol = bitsCol << 1 & 2047 | data.get(row, col);
            if (col >= 10 && (bitsCol === 1488 || bitsCol === 93)) points++;
            bitsRow = bitsRow << 1 & 2047 | data.get(col, row);
            if (col >= 10 && (bitsRow === 1488 || bitsRow === 93)) points++;
          }
        }
        return points * PenaltyScores.N3;
      };
      exports.getPenaltyN4 = function getPenaltyN4(data) {
        let darkCount = 0;
        const modulesCount = data.data.length;
        for (let i = 0; i < modulesCount; i++) darkCount += data.data[i];
        const k = Math.abs(Math.ceil(darkCount * 100 / modulesCount / 5) - 10);
        return k * PenaltyScores.N4;
      };
      function getMaskAt(maskPattern, i, j) {
        switch (maskPattern) {
          case exports.Patterns.PATTERN000:
            return (i + j) % 2 === 0;
          case exports.Patterns.PATTERN001:
            return i % 2 === 0;
          case exports.Patterns.PATTERN010:
            return j % 3 === 0;
          case exports.Patterns.PATTERN011:
            return (i + j) % 3 === 0;
          case exports.Patterns.PATTERN100:
            return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0;
          case exports.Patterns.PATTERN101:
            return i * j % 2 + i * j % 3 === 0;
          case exports.Patterns.PATTERN110:
            return (i * j % 2 + i * j % 3) % 2 === 0;
          case exports.Patterns.PATTERN111:
            return (i * j % 3 + (i + j) % 2) % 2 === 0;
          default:
            throw new Error("bad maskPattern:" + maskPattern);
        }
      }
      exports.applyMask = function applyMask(pattern, data) {
        const size = data.size;
        for (let col = 0; col < size; col++) {
          for (let row = 0; row < size; row++) {
            if (data.isReserved(row, col)) continue;
            data.xor(row, col, getMaskAt(pattern, row, col));
          }
        }
      };
      exports.getBestMask = function getBestMask(data, setupFormatFunc) {
        const numPatterns = Object.keys(exports.Patterns).length;
        let bestPattern = 0;
        let lowerPenalty = Infinity;
        for (let p = 0; p < numPatterns; p++) {
          setupFormatFunc(p);
          exports.applyMask(p, data);
          const penalty = exports.getPenaltyN1(data) + exports.getPenaltyN2(data) + exports.getPenaltyN3(data) + exports.getPenaltyN4(data);
          exports.applyMask(p, data);
          if (penalty < lowerPenalty) {
            lowerPenalty = penalty;
            bestPattern = p;
          }
        }
        return bestPattern;
      };
    }
  });

  // node_modules/qrcode/lib/core/error-correction-code.js
  var require_error_correction_code = __commonJS({
    "node_modules/qrcode/lib/core/error-correction-code.js"(exports) {
      var ECLevel = require_error_correction_level();
      var EC_BLOCKS_TABLE = [
        // L  M  Q  H
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        2,
        2,
        1,
        2,
        2,
        4,
        1,
        2,
        4,
        4,
        2,
        4,
        4,
        4,
        2,
        4,
        6,
        5,
        2,
        4,
        6,
        6,
        2,
        5,
        8,
        8,
        4,
        5,
        8,
        8,
        4,
        5,
        8,
        11,
        4,
        8,
        10,
        11,
        4,
        9,
        12,
        16,
        4,
        9,
        16,
        16,
        6,
        10,
        12,
        18,
        6,
        10,
        17,
        16,
        6,
        11,
        16,
        19,
        6,
        13,
        18,
        21,
        7,
        14,
        21,
        25,
        8,
        16,
        20,
        25,
        8,
        17,
        23,
        25,
        9,
        17,
        23,
        34,
        9,
        18,
        25,
        30,
        10,
        20,
        27,
        32,
        12,
        21,
        29,
        35,
        12,
        23,
        34,
        37,
        12,
        25,
        34,
        40,
        13,
        26,
        35,
        42,
        14,
        28,
        38,
        45,
        15,
        29,
        40,
        48,
        16,
        31,
        43,
        51,
        17,
        33,
        45,
        54,
        18,
        35,
        48,
        57,
        19,
        37,
        51,
        60,
        19,
        38,
        53,
        63,
        20,
        40,
        56,
        66,
        21,
        43,
        59,
        70,
        22,
        45,
        62,
        74,
        24,
        47,
        65,
        77,
        25,
        49,
        68,
        81
      ];
      var EC_CODEWORDS_TABLE = [
        // L  M  Q  H
        7,
        10,
        13,
        17,
        10,
        16,
        22,
        28,
        15,
        26,
        36,
        44,
        20,
        36,
        52,
        64,
        26,
        48,
        72,
        88,
        36,
        64,
        96,
        112,
        40,
        72,
        108,
        130,
        48,
        88,
        132,
        156,
        60,
        110,
        160,
        192,
        72,
        130,
        192,
        224,
        80,
        150,
        224,
        264,
        96,
        176,
        260,
        308,
        104,
        198,
        288,
        352,
        120,
        216,
        320,
        384,
        132,
        240,
        360,
        432,
        144,
        280,
        408,
        480,
        168,
        308,
        448,
        532,
        180,
        338,
        504,
        588,
        196,
        364,
        546,
        650,
        224,
        416,
        600,
        700,
        224,
        442,
        644,
        750,
        252,
        476,
        690,
        816,
        270,
        504,
        750,
        900,
        300,
        560,
        810,
        960,
        312,
        588,
        870,
        1050,
        336,
        644,
        952,
        1110,
        360,
        700,
        1020,
        1200,
        390,
        728,
        1050,
        1260,
        420,
        784,
        1140,
        1350,
        450,
        812,
        1200,
        1440,
        480,
        868,
        1290,
        1530,
        510,
        924,
        1350,
        1620,
        540,
        980,
        1440,
        1710,
        570,
        1036,
        1530,
        1800,
        570,
        1064,
        1590,
        1890,
        600,
        1120,
        1680,
        1980,
        630,
        1204,
        1770,
        2100,
        660,
        1260,
        1860,
        2220,
        720,
        1316,
        1950,
        2310,
        750,
        1372,
        2040,
        2430
      ];
      exports.getBlocksCount = function getBlocksCount(version, errorCorrectionLevel) {
        switch (errorCorrectionLevel) {
          case ECLevel.L:
            return EC_BLOCKS_TABLE[(version - 1) * 4 + 0];
          case ECLevel.M:
            return EC_BLOCKS_TABLE[(version - 1) * 4 + 1];
          case ECLevel.Q:
            return EC_BLOCKS_TABLE[(version - 1) * 4 + 2];
          case ECLevel.H:
            return EC_BLOCKS_TABLE[(version - 1) * 4 + 3];
          default:
            return void 0;
        }
      };
      exports.getTotalCodewordsCount = function getTotalCodewordsCount(version, errorCorrectionLevel) {
        switch (errorCorrectionLevel) {
          case ECLevel.L:
            return EC_CODEWORDS_TABLE[(version - 1) * 4 + 0];
          case ECLevel.M:
            return EC_CODEWORDS_TABLE[(version - 1) * 4 + 1];
          case ECLevel.Q:
            return EC_CODEWORDS_TABLE[(version - 1) * 4 + 2];
          case ECLevel.H:
            return EC_CODEWORDS_TABLE[(version - 1) * 4 + 3];
          default:
            return void 0;
        }
      };
    }
  });

  // node_modules/qrcode/lib/core/galois-field.js
  var require_galois_field = __commonJS({
    "node_modules/qrcode/lib/core/galois-field.js"(exports) {
      var EXP_TABLE = new Uint8Array(512);
      var LOG_TABLE = new Uint8Array(256);
      (function initTables() {
        let x = 1;
        for (let i = 0; i < 255; i++) {
          EXP_TABLE[i] = x;
          LOG_TABLE[x] = i;
          x <<= 1;
          if (x & 256) {
            x ^= 285;
          }
        }
        for (let i = 255; i < 512; i++) {
          EXP_TABLE[i] = EXP_TABLE[i - 255];
        }
      })();
      exports.log = function log(n2) {
        if (n2 < 1) throw new Error("log(" + n2 + ")");
        return LOG_TABLE[n2];
      };
      exports.exp = function exp(n2) {
        return EXP_TABLE[n2];
      };
      exports.mul = function mul(x, y) {
        if (x === 0 || y === 0) return 0;
        return EXP_TABLE[LOG_TABLE[x] + LOG_TABLE[y]];
      };
    }
  });

  // node_modules/qrcode/lib/core/polynomial.js
  var require_polynomial = __commonJS({
    "node_modules/qrcode/lib/core/polynomial.js"(exports) {
      var GF = require_galois_field();
      exports.mul = function mul(p1, p2) {
        const coeff = new Uint8Array(p1.length + p2.length - 1);
        for (let i = 0; i < p1.length; i++) {
          for (let j = 0; j < p2.length; j++) {
            coeff[i + j] ^= GF.mul(p1[i], p2[j]);
          }
        }
        return coeff;
      };
      exports.mod = function mod(divident, divisor) {
        let result = new Uint8Array(divident);
        while (result.length - divisor.length >= 0) {
          const coeff = result[0];
          for (let i = 0; i < divisor.length; i++) {
            result[i] ^= GF.mul(divisor[i], coeff);
          }
          let offset = 0;
          while (offset < result.length && result[offset] === 0) offset++;
          result = result.slice(offset);
        }
        return result;
      };
      exports.generateECPolynomial = function generateECPolynomial(degree) {
        let poly = new Uint8Array([1]);
        for (let i = 0; i < degree; i++) {
          poly = exports.mul(poly, new Uint8Array([1, GF.exp(i)]));
        }
        return poly;
      };
    }
  });

  // node_modules/qrcode/lib/core/reed-solomon-encoder.js
  var require_reed_solomon_encoder = __commonJS({
    "node_modules/qrcode/lib/core/reed-solomon-encoder.js"(exports, module) {
      var Polynomial = require_polynomial();
      function ReedSolomonEncoder(degree) {
        this.genPoly = void 0;
        this.degree = degree;
        if (this.degree) this.initialize(this.degree);
      }
      ReedSolomonEncoder.prototype.initialize = function initialize(degree) {
        this.degree = degree;
        this.genPoly = Polynomial.generateECPolynomial(this.degree);
      };
      ReedSolomonEncoder.prototype.encode = function encode(data) {
        if (!this.genPoly) {
          throw new Error("Encoder not initialized");
        }
        const paddedData = new Uint8Array(data.length + this.degree);
        paddedData.set(data);
        const remainder = Polynomial.mod(paddedData, this.genPoly);
        const start = this.degree - remainder.length;
        if (start > 0) {
          const buff = new Uint8Array(this.degree);
          buff.set(remainder, start);
          return buff;
        }
        return remainder;
      };
      module.exports = ReedSolomonEncoder;
    }
  });

  // node_modules/qrcode/lib/core/version-check.js
  var require_version_check = __commonJS({
    "node_modules/qrcode/lib/core/version-check.js"(exports) {
      exports.isValid = function isValid(version) {
        return !isNaN(version) && version >= 1 && version <= 40;
      };
    }
  });

  // node_modules/qrcode/lib/core/regex.js
  var require_regex = __commonJS({
    "node_modules/qrcode/lib/core/regex.js"(exports) {
      var numeric = "[0-9]+";
      var alphanumeric = "[A-Z $%*+\\-./:]+";
      var kanji = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
      kanji = kanji.replace(/u/g, "\\u");
      var byte = "(?:(?![A-Z0-9 $%*+\\-./:]|" + kanji + ")(?:.|[\r\n]))+";
      exports.KANJI = new RegExp(kanji, "g");
      exports.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
      exports.BYTE = new RegExp(byte, "g");
      exports.NUMERIC = new RegExp(numeric, "g");
      exports.ALPHANUMERIC = new RegExp(alphanumeric, "g");
      var TEST_KANJI = new RegExp("^" + kanji + "$");
      var TEST_NUMERIC = new RegExp("^" + numeric + "$");
      var TEST_ALPHANUMERIC = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
      exports.testKanji = function testKanji(str) {
        return TEST_KANJI.test(str);
      };
      exports.testNumeric = function testNumeric(str) {
        return TEST_NUMERIC.test(str);
      };
      exports.testAlphanumeric = function testAlphanumeric(str) {
        return TEST_ALPHANUMERIC.test(str);
      };
    }
  });

  // node_modules/qrcode/lib/core/mode.js
  var require_mode = __commonJS({
    "node_modules/qrcode/lib/core/mode.js"(exports) {
      var VersionCheck = require_version_check();
      var Regex = require_regex();
      exports.NUMERIC = {
        id: "Numeric",
        bit: 1 << 0,
        ccBits: [10, 12, 14]
      };
      exports.ALPHANUMERIC = {
        id: "Alphanumeric",
        bit: 1 << 1,
        ccBits: [9, 11, 13]
      };
      exports.BYTE = {
        id: "Byte",
        bit: 1 << 2,
        ccBits: [8, 16, 16]
      };
      exports.KANJI = {
        id: "Kanji",
        bit: 1 << 3,
        ccBits: [8, 10, 12]
      };
      exports.MIXED = {
        bit: -1
      };
      exports.getCharCountIndicator = function getCharCountIndicator(mode, version) {
        if (!mode.ccBits) throw new Error("Invalid mode: " + mode);
        if (!VersionCheck.isValid(version)) {
          throw new Error("Invalid version: " + version);
        }
        if (version >= 1 && version < 10) return mode.ccBits[0];
        else if (version < 27) return mode.ccBits[1];
        return mode.ccBits[2];
      };
      exports.getBestModeForData = function getBestModeForData(dataStr) {
        if (Regex.testNumeric(dataStr)) return exports.NUMERIC;
        else if (Regex.testAlphanumeric(dataStr)) return exports.ALPHANUMERIC;
        else if (Regex.testKanji(dataStr)) return exports.KANJI;
        else return exports.BYTE;
      };
      exports.toString = function toString(mode) {
        if (mode && mode.id) return mode.id;
        throw new Error("Invalid mode");
      };
      exports.isValid = function isValid(mode) {
        return mode && mode.bit && mode.ccBits;
      };
      function fromString(string) {
        if (typeof string !== "string") {
          throw new Error("Param is not a string");
        }
        const lcStr = string.toLowerCase();
        switch (lcStr) {
          case "numeric":
            return exports.NUMERIC;
          case "alphanumeric":
            return exports.ALPHANUMERIC;
          case "kanji":
            return exports.KANJI;
          case "byte":
            return exports.BYTE;
          default:
            throw new Error("Unknown mode: " + string);
        }
      }
      exports.from = function from(value, defaultValue) {
        if (exports.isValid(value)) {
          return value;
        }
        try {
          return fromString(value);
        } catch (e) {
          return defaultValue;
        }
      };
    }
  });

  // node_modules/qrcode/lib/core/version.js
  var require_version = __commonJS({
    "node_modules/qrcode/lib/core/version.js"(exports) {
      var Utils = require_utils();
      var ECCode = require_error_correction_code();
      var ECLevel = require_error_correction_level();
      var Mode = require_mode();
      var VersionCheck = require_version_check();
      var G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
      var G18_BCH = Utils.getBCHDigit(G18);
      function getBestVersionForDataLength(mode, length, errorCorrectionLevel) {
        for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
          if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, mode)) {
            return currentVersion;
          }
        }
        return void 0;
      }
      function getReservedBitsCount(mode, version) {
        return Mode.getCharCountIndicator(mode, version) + 4;
      }
      function getTotalBitsFromDataArray(segments, version) {
        let totalBits = 0;
        segments.forEach(function(data) {
          const reservedBits = getReservedBitsCount(data.mode, version);
          totalBits += reservedBits + data.getBitsLength();
        });
        return totalBits;
      }
      function getBestVersionForMixedData(segments, errorCorrectionLevel) {
        for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
          const length = getTotalBitsFromDataArray(segments, currentVersion);
          if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, Mode.MIXED)) {
            return currentVersion;
          }
        }
        return void 0;
      }
      exports.from = function from(value, defaultValue) {
        if (VersionCheck.isValid(value)) {
          return parseInt(value, 10);
        }
        return defaultValue;
      };
      exports.getCapacity = function getCapacity(version, errorCorrectionLevel, mode) {
        if (!VersionCheck.isValid(version)) {
          throw new Error("Invalid QR Code version");
        }
        if (typeof mode === "undefined") mode = Mode.BYTE;
        const totalCodewords = Utils.getSymbolTotalCodewords(version);
        const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
        const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
        if (mode === Mode.MIXED) return dataTotalCodewordsBits;
        const usableBits = dataTotalCodewordsBits - getReservedBitsCount(mode, version);
        switch (mode) {
          case Mode.NUMERIC:
            return Math.floor(usableBits / 10 * 3);
          case Mode.ALPHANUMERIC:
            return Math.floor(usableBits / 11 * 2);
          case Mode.KANJI:
            return Math.floor(usableBits / 13);
          case Mode.BYTE:
          default:
            return Math.floor(usableBits / 8);
        }
      };
      exports.getBestVersionForData = function getBestVersionForData(data, errorCorrectionLevel) {
        let seg;
        const ecl = ECLevel.from(errorCorrectionLevel, ECLevel.M);
        if (Array.isArray(data)) {
          if (data.length > 1) {
            return getBestVersionForMixedData(data, ecl);
          }
          if (data.length === 0) {
            return 1;
          }
          seg = data[0];
        } else {
          seg = data;
        }
        return getBestVersionForDataLength(seg.mode, seg.getLength(), ecl);
      };
      exports.getEncodedBits = function getEncodedBits(version) {
        if (!VersionCheck.isValid(version) || version < 7) {
          throw new Error("Invalid QR Code version");
        }
        let d = version << 12;
        while (Utils.getBCHDigit(d) - G18_BCH >= 0) {
          d ^= G18 << Utils.getBCHDigit(d) - G18_BCH;
        }
        return version << 12 | d;
      };
    }
  });

  // node_modules/qrcode/lib/core/format-info.js
  var require_format_info = __commonJS({
    "node_modules/qrcode/lib/core/format-info.js"(exports) {
      var Utils = require_utils();
      var G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
      var G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
      var G15_BCH = Utils.getBCHDigit(G15);
      exports.getEncodedBits = function getEncodedBits(errorCorrectionLevel, mask) {
        const data = errorCorrectionLevel.bit << 3 | mask;
        let d = data << 10;
        while (Utils.getBCHDigit(d) - G15_BCH >= 0) {
          d ^= G15 << Utils.getBCHDigit(d) - G15_BCH;
        }
        return (data << 10 | d) ^ G15_MASK;
      };
    }
  });

  // node_modules/qrcode/lib/core/numeric-data.js
  var require_numeric_data = __commonJS({
    "node_modules/qrcode/lib/core/numeric-data.js"(exports, module) {
      var Mode = require_mode();
      function NumericData(data) {
        this.mode = Mode.NUMERIC;
        this.data = data.toString();
      }
      NumericData.getBitsLength = function getBitsLength(length) {
        return 10 * Math.floor(length / 3) + (length % 3 ? length % 3 * 3 + 1 : 0);
      };
      NumericData.prototype.getLength = function getLength() {
        return this.data.length;
      };
      NumericData.prototype.getBitsLength = function getBitsLength() {
        return NumericData.getBitsLength(this.data.length);
      };
      NumericData.prototype.write = function write(bitBuffer) {
        let i, group, value;
        for (i = 0; i + 3 <= this.data.length; i += 3) {
          group = this.data.substr(i, 3);
          value = parseInt(group, 10);
          bitBuffer.put(value, 10);
        }
        const remainingNum = this.data.length - i;
        if (remainingNum > 0) {
          group = this.data.substr(i);
          value = parseInt(group, 10);
          bitBuffer.put(value, remainingNum * 3 + 1);
        }
      };
      module.exports = NumericData;
    }
  });

  // node_modules/qrcode/lib/core/alphanumeric-data.js
  var require_alphanumeric_data = __commonJS({
    "node_modules/qrcode/lib/core/alphanumeric-data.js"(exports, module) {
      var Mode = require_mode();
      var ALPHA_NUM_CHARS = [
        "0",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "A",
        "B",
        "C",
        "D",
        "E",
        "F",
        "G",
        "H",
        "I",
        "J",
        "K",
        "L",
        "M",
        "N",
        "O",
        "P",
        "Q",
        "R",
        "S",
        "T",
        "U",
        "V",
        "W",
        "X",
        "Y",
        "Z",
        " ",
        "$",
        "%",
        "*",
        "+",
        "-",
        ".",
        "/",
        ":"
      ];
      function AlphanumericData(data) {
        this.mode = Mode.ALPHANUMERIC;
        this.data = data;
      }
      AlphanumericData.getBitsLength = function getBitsLength(length) {
        return 11 * Math.floor(length / 2) + 6 * (length % 2);
      };
      AlphanumericData.prototype.getLength = function getLength() {
        return this.data.length;
      };
      AlphanumericData.prototype.getBitsLength = function getBitsLength() {
        return AlphanumericData.getBitsLength(this.data.length);
      };
      AlphanumericData.prototype.write = function write(bitBuffer) {
        let i;
        for (i = 0; i + 2 <= this.data.length; i += 2) {
          let value = ALPHA_NUM_CHARS.indexOf(this.data[i]) * 45;
          value += ALPHA_NUM_CHARS.indexOf(this.data[i + 1]);
          bitBuffer.put(value, 11);
        }
        if (this.data.length % 2) {
          bitBuffer.put(ALPHA_NUM_CHARS.indexOf(this.data[i]), 6);
        }
      };
      module.exports = AlphanumericData;
    }
  });

  // node_modules/qrcode/lib/core/byte-data.js
  var require_byte_data = __commonJS({
    "node_modules/qrcode/lib/core/byte-data.js"(exports, module) {
      var Mode = require_mode();
      function ByteData(data) {
        this.mode = Mode.BYTE;
        if (typeof data === "string") {
          this.data = new TextEncoder().encode(data);
        } else {
          this.data = new Uint8Array(data);
        }
      }
      ByteData.getBitsLength = function getBitsLength(length) {
        return length * 8;
      };
      ByteData.prototype.getLength = function getLength() {
        return this.data.length;
      };
      ByteData.prototype.getBitsLength = function getBitsLength() {
        return ByteData.getBitsLength(this.data.length);
      };
      ByteData.prototype.write = function(bitBuffer) {
        for (let i = 0, l = this.data.length; i < l; i++) {
          bitBuffer.put(this.data[i], 8);
        }
      };
      module.exports = ByteData;
    }
  });

  // node_modules/qrcode/lib/core/kanji-data.js
  var require_kanji_data = __commonJS({
    "node_modules/qrcode/lib/core/kanji-data.js"(exports, module) {
      var Mode = require_mode();
      var Utils = require_utils();
      function KanjiData(data) {
        this.mode = Mode.KANJI;
        this.data = data;
      }
      KanjiData.getBitsLength = function getBitsLength(length) {
        return length * 13;
      };
      KanjiData.prototype.getLength = function getLength() {
        return this.data.length;
      };
      KanjiData.prototype.getBitsLength = function getBitsLength() {
        return KanjiData.getBitsLength(this.data.length);
      };
      KanjiData.prototype.write = function(bitBuffer) {
        let i;
        for (i = 0; i < this.data.length; i++) {
          let value = Utils.toSJIS(this.data[i]);
          if (value >= 33088 && value <= 40956) {
            value -= 33088;
          } else if (value >= 57408 && value <= 60351) {
            value -= 49472;
          } else {
            throw new Error(
              "Invalid SJIS character: " + this.data[i] + "\nMake sure your charset is UTF-8"
            );
          }
          value = (value >>> 8 & 255) * 192 + (value & 255);
          bitBuffer.put(value, 13);
        }
      };
      module.exports = KanjiData;
    }
  });

  // node_modules/dijkstrajs/dijkstra.js
  var require_dijkstra = __commonJS({
    "node_modules/dijkstrajs/dijkstra.js"(exports, module) {
      "use strict";
      var dijkstra = {
        single_source_shortest_paths: function(graph, s, d) {
          var predecessors = {};
          var costs = {};
          costs[s] = 0;
          var open = dijkstra.PriorityQueue.make();
          open.push(s, 0);
          var closest, u, v, cost_of_s_to_u, adjacent_nodes, cost_of_e, cost_of_s_to_u_plus_cost_of_e, cost_of_s_to_v, first_visit;
          while (!open.empty()) {
            closest = open.pop();
            u = closest.value;
            cost_of_s_to_u = closest.cost;
            adjacent_nodes = graph[u] || {};
            for (v in adjacent_nodes) {
              if (adjacent_nodes.hasOwnProperty(v)) {
                cost_of_e = adjacent_nodes[v];
                cost_of_s_to_u_plus_cost_of_e = cost_of_s_to_u + cost_of_e;
                cost_of_s_to_v = costs[v];
                first_visit = typeof costs[v] === "undefined";
                if (first_visit || cost_of_s_to_v > cost_of_s_to_u_plus_cost_of_e) {
                  costs[v] = cost_of_s_to_u_plus_cost_of_e;
                  open.push(v, cost_of_s_to_u_plus_cost_of_e);
                  predecessors[v] = u;
                }
              }
            }
          }
          if (typeof d !== "undefined" && typeof costs[d] === "undefined") {
            var msg = ["Could not find a path from ", s, " to ", d, "."].join("");
            throw new Error(msg);
          }
          return predecessors;
        },
        extract_shortest_path_from_predecessor_list: function(predecessors, d) {
          var nodes = [];
          var u = d;
          var predecessor;
          while (u) {
            nodes.push(u);
            predecessor = predecessors[u];
            u = predecessors[u];
          }
          nodes.reverse();
          return nodes;
        },
        find_path: function(graph, s, d) {
          var predecessors = dijkstra.single_source_shortest_paths(graph, s, d);
          return dijkstra.extract_shortest_path_from_predecessor_list(
            predecessors,
            d
          );
        },
        /**
         * A very naive priority queue implementation.
         */
        PriorityQueue: {
          make: function(opts) {
            var T = dijkstra.PriorityQueue, t2 = {}, key;
            opts = opts || {};
            for (key in T) {
              if (T.hasOwnProperty(key)) {
                t2[key] = T[key];
              }
            }
            t2.queue = [];
            t2.sorter = opts.sorter || T.default_sorter;
            return t2;
          },
          default_sorter: function(a, b) {
            return a.cost - b.cost;
          },
          /**
           * Add a new item to the queue and ensure the highest priority element
           * is at the front of the queue.
           */
          push: function(value, cost) {
            var item = { value, cost };
            this.queue.push(item);
            this.queue.sort(this.sorter);
          },
          /**
           * Return the highest priority element in the queue.
           */
          pop: function() {
            return this.queue.shift();
          },
          empty: function() {
            return this.queue.length === 0;
          }
        }
      };
      if (typeof module !== "undefined") {
        module.exports = dijkstra;
      }
    }
  });

  // node_modules/qrcode/lib/core/segments.js
  var require_segments = __commonJS({
    "node_modules/qrcode/lib/core/segments.js"(exports) {
      var Mode = require_mode();
      var NumericData = require_numeric_data();
      var AlphanumericData = require_alphanumeric_data();
      var ByteData = require_byte_data();
      var KanjiData = require_kanji_data();
      var Regex = require_regex();
      var Utils = require_utils();
      var dijkstra = require_dijkstra();
      function getStringByteLength(str) {
        return unescape(encodeURIComponent(str)).length;
      }
      function getSegments(regex, mode, str) {
        const segments = [];
        let result;
        while ((result = regex.exec(str)) !== null) {
          segments.push({
            data: result[0],
            index: result.index,
            mode,
            length: result[0].length
          });
        }
        return segments;
      }
      function getSegmentsFromString(dataStr) {
        const numSegs = getSegments(Regex.NUMERIC, Mode.NUMERIC, dataStr);
        const alphaNumSegs = getSegments(Regex.ALPHANUMERIC, Mode.ALPHANUMERIC, dataStr);
        let byteSegs;
        let kanjiSegs;
        if (Utils.isKanjiModeEnabled()) {
          byteSegs = getSegments(Regex.BYTE, Mode.BYTE, dataStr);
          kanjiSegs = getSegments(Regex.KANJI, Mode.KANJI, dataStr);
        } else {
          byteSegs = getSegments(Regex.BYTE_KANJI, Mode.BYTE, dataStr);
          kanjiSegs = [];
        }
        const segs = numSegs.concat(alphaNumSegs, byteSegs, kanjiSegs);
        return segs.sort(function(s1, s2) {
          return s1.index - s2.index;
        }).map(function(obj) {
          return {
            data: obj.data,
            mode: obj.mode,
            length: obj.length
          };
        });
      }
      function getSegmentBitsLength(length, mode) {
        switch (mode) {
          case Mode.NUMERIC:
            return NumericData.getBitsLength(length);
          case Mode.ALPHANUMERIC:
            return AlphanumericData.getBitsLength(length);
          case Mode.KANJI:
            return KanjiData.getBitsLength(length);
          case Mode.BYTE:
            return ByteData.getBitsLength(length);
        }
      }
      function mergeSegments(segs) {
        return segs.reduce(function(acc, curr) {
          const prevSeg = acc.length - 1 >= 0 ? acc[acc.length - 1] : null;
          if (prevSeg && prevSeg.mode === curr.mode) {
            acc[acc.length - 1].data += curr.data;
            return acc;
          }
          acc.push(curr);
          return acc;
        }, []);
      }
      function buildNodes(segs) {
        const nodes = [];
        for (let i = 0; i < segs.length; i++) {
          const seg = segs[i];
          switch (seg.mode) {
            case Mode.NUMERIC:
              nodes.push([
                seg,
                { data: seg.data, mode: Mode.ALPHANUMERIC, length: seg.length },
                { data: seg.data, mode: Mode.BYTE, length: seg.length }
              ]);
              break;
            case Mode.ALPHANUMERIC:
              nodes.push([
                seg,
                { data: seg.data, mode: Mode.BYTE, length: seg.length }
              ]);
              break;
            case Mode.KANJI:
              nodes.push([
                seg,
                { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
              ]);
              break;
            case Mode.BYTE:
              nodes.push([
                { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
              ]);
          }
        }
        return nodes;
      }
      function buildGraph(nodes, version) {
        const table = {};
        const graph = { start: {} };
        let prevNodeIds = ["start"];
        for (let i = 0; i < nodes.length; i++) {
          const nodeGroup = nodes[i];
          const currentNodeIds = [];
          for (let j = 0; j < nodeGroup.length; j++) {
            const node = nodeGroup[j];
            const key = "" + i + j;
            currentNodeIds.push(key);
            table[key] = { node, lastCount: 0 };
            graph[key] = {};
            for (let n2 = 0; n2 < prevNodeIds.length; n2++) {
              const prevNodeId = prevNodeIds[n2];
              if (table[prevNodeId] && table[prevNodeId].node.mode === node.mode) {
                graph[prevNodeId][key] = getSegmentBitsLength(table[prevNodeId].lastCount + node.length, node.mode) - getSegmentBitsLength(table[prevNodeId].lastCount, node.mode);
                table[prevNodeId].lastCount += node.length;
              } else {
                if (table[prevNodeId]) table[prevNodeId].lastCount = node.length;
                graph[prevNodeId][key] = getSegmentBitsLength(node.length, node.mode) + 4 + Mode.getCharCountIndicator(node.mode, version);
              }
            }
          }
          prevNodeIds = currentNodeIds;
        }
        for (let n2 = 0; n2 < prevNodeIds.length; n2++) {
          graph[prevNodeIds[n2]].end = 0;
        }
        return { map: graph, table };
      }
      function buildSingleSegment(data, modesHint) {
        let mode;
        const bestMode = Mode.getBestModeForData(data);
        mode = Mode.from(modesHint, bestMode);
        if (mode !== Mode.BYTE && mode.bit < bestMode.bit) {
          throw new Error('"' + data + '" cannot be encoded with mode ' + Mode.toString(mode) + ".\n Suggested mode is: " + Mode.toString(bestMode));
        }
        if (mode === Mode.KANJI && !Utils.isKanjiModeEnabled()) {
          mode = Mode.BYTE;
        }
        switch (mode) {
          case Mode.NUMERIC:
            return new NumericData(data);
          case Mode.ALPHANUMERIC:
            return new AlphanumericData(data);
          case Mode.KANJI:
            return new KanjiData(data);
          case Mode.BYTE:
            return new ByteData(data);
        }
      }
      exports.fromArray = function fromArray(array) {
        return array.reduce(function(acc, seg) {
          if (typeof seg === "string") {
            acc.push(buildSingleSegment(seg, null));
          } else if (seg.data) {
            acc.push(buildSingleSegment(seg.data, seg.mode));
          }
          return acc;
        }, []);
      };
      exports.fromString = function fromString(data, version) {
        const segs = getSegmentsFromString(data, Utils.isKanjiModeEnabled());
        const nodes = buildNodes(segs);
        const graph = buildGraph(nodes, version);
        const path = dijkstra.find_path(graph.map, "start", "end");
        const optimizedSegs = [];
        for (let i = 1; i < path.length - 1; i++) {
          optimizedSegs.push(graph.table[path[i]].node);
        }
        return exports.fromArray(mergeSegments(optimizedSegs));
      };
      exports.rawSplit = function rawSplit(data) {
        return exports.fromArray(
          getSegmentsFromString(data, Utils.isKanjiModeEnabled())
        );
      };
    }
  });

  // node_modules/qrcode/lib/core/qrcode.js
  var require_qrcode = __commonJS({
    "node_modules/qrcode/lib/core/qrcode.js"(exports) {
      var Utils = require_utils();
      var ECLevel = require_error_correction_level();
      var BitBuffer = require_bit_buffer();
      var BitMatrix = require_bit_matrix();
      var AlignmentPattern = require_alignment_pattern();
      var FinderPattern = require_finder_pattern();
      var MaskPattern = require_mask_pattern();
      var ECCode = require_error_correction_code();
      var ReedSolomonEncoder = require_reed_solomon_encoder();
      var Version = require_version();
      var FormatInfo = require_format_info();
      var Mode = require_mode();
      var Segments = require_segments();
      function setupFinderPattern(matrix, version) {
        const size = matrix.size;
        const pos = FinderPattern.getPositions(version);
        for (let i = 0; i < pos.length; i++) {
          const row = pos[i][0];
          const col = pos[i][1];
          for (let r = -1; r <= 7; r++) {
            if (row + r <= -1 || size <= row + r) continue;
            for (let c = -1; c <= 7; c++) {
              if (col + c <= -1 || size <= col + c) continue;
              if (r >= 0 && r <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (r === 0 || r === 6) || r >= 2 && r <= 4 && c >= 2 && c <= 4) {
                matrix.set(row + r, col + c, true, true);
              } else {
                matrix.set(row + r, col + c, false, true);
              }
            }
          }
        }
      }
      function setupTimingPattern(matrix) {
        const size = matrix.size;
        for (let r = 8; r < size - 8; r++) {
          const value = r % 2 === 0;
          matrix.set(r, 6, value, true);
          matrix.set(6, r, value, true);
        }
      }
      function setupAlignmentPattern(matrix, version) {
        const pos = AlignmentPattern.getPositions(version);
        for (let i = 0; i < pos.length; i++) {
          const row = pos[i][0];
          const col = pos[i][1];
          for (let r = -2; r <= 2; r++) {
            for (let c = -2; c <= 2; c++) {
              if (r === -2 || r === 2 || c === -2 || c === 2 || r === 0 && c === 0) {
                matrix.set(row + r, col + c, true, true);
              } else {
                matrix.set(row + r, col + c, false, true);
              }
            }
          }
        }
      }
      function setupVersionInfo(matrix, version) {
        const size = matrix.size;
        const bits = Version.getEncodedBits(version);
        let row, col, mod;
        for (let i = 0; i < 18; i++) {
          row = Math.floor(i / 3);
          col = i % 3 + size - 8 - 3;
          mod = (bits >> i & 1) === 1;
          matrix.set(row, col, mod, true);
          matrix.set(col, row, mod, true);
        }
      }
      function setupFormatInfo(matrix, errorCorrectionLevel, maskPattern) {
        const size = matrix.size;
        const bits = FormatInfo.getEncodedBits(errorCorrectionLevel, maskPattern);
        let i, mod;
        for (i = 0; i < 15; i++) {
          mod = (bits >> i & 1) === 1;
          if (i < 6) {
            matrix.set(i, 8, mod, true);
          } else if (i < 8) {
            matrix.set(i + 1, 8, mod, true);
          } else {
            matrix.set(size - 15 + i, 8, mod, true);
          }
          if (i < 8) {
            matrix.set(8, size - i - 1, mod, true);
          } else if (i < 9) {
            matrix.set(8, 15 - i - 1 + 1, mod, true);
          } else {
            matrix.set(8, 15 - i - 1, mod, true);
          }
        }
        matrix.set(size - 8, 8, 1, true);
      }
      function setupData(matrix, data) {
        const size = matrix.size;
        let inc = -1;
        let row = size - 1;
        let bitIndex = 7;
        let byteIndex = 0;
        for (let col = size - 1; col > 0; col -= 2) {
          if (col === 6) col--;
          while (true) {
            for (let c = 0; c < 2; c++) {
              if (!matrix.isReserved(row, col - c)) {
                let dark = false;
                if (byteIndex < data.length) {
                  dark = (data[byteIndex] >>> bitIndex & 1) === 1;
                }
                matrix.set(row, col - c, dark);
                bitIndex--;
                if (bitIndex === -1) {
                  byteIndex++;
                  bitIndex = 7;
                }
              }
            }
            row += inc;
            if (row < 0 || size <= row) {
              row -= inc;
              inc = -inc;
              break;
            }
          }
        }
      }
      function createData(version, errorCorrectionLevel, segments) {
        const buffer = new BitBuffer();
        segments.forEach(function(data) {
          buffer.put(data.mode.bit, 4);
          buffer.put(data.getLength(), Mode.getCharCountIndicator(data.mode, version));
          data.write(buffer);
        });
        const totalCodewords = Utils.getSymbolTotalCodewords(version);
        const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
        const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
        if (buffer.getLengthInBits() + 4 <= dataTotalCodewordsBits) {
          buffer.put(0, 4);
        }
        while (buffer.getLengthInBits() % 8 !== 0) {
          buffer.putBit(0);
        }
        const remainingByte = (dataTotalCodewordsBits - buffer.getLengthInBits()) / 8;
        for (let i = 0; i < remainingByte; i++) {
          buffer.put(i % 2 ? 17 : 236, 8);
        }
        return createCodewords(buffer, version, errorCorrectionLevel);
      }
      function createCodewords(bitBuffer, version, errorCorrectionLevel) {
        const totalCodewords = Utils.getSymbolTotalCodewords(version);
        const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
        const dataTotalCodewords = totalCodewords - ecTotalCodewords;
        const ecTotalBlocks = ECCode.getBlocksCount(version, errorCorrectionLevel);
        const blocksInGroup2 = totalCodewords % ecTotalBlocks;
        const blocksInGroup1 = ecTotalBlocks - blocksInGroup2;
        const totalCodewordsInGroup1 = Math.floor(totalCodewords / ecTotalBlocks);
        const dataCodewordsInGroup1 = Math.floor(dataTotalCodewords / ecTotalBlocks);
        const dataCodewordsInGroup2 = dataCodewordsInGroup1 + 1;
        const ecCount = totalCodewordsInGroup1 - dataCodewordsInGroup1;
        const rs = new ReedSolomonEncoder(ecCount);
        let offset = 0;
        const dcData = new Array(ecTotalBlocks);
        const ecData = new Array(ecTotalBlocks);
        let maxDataSize = 0;
        const buffer = new Uint8Array(bitBuffer.buffer);
        for (let b = 0; b < ecTotalBlocks; b++) {
          const dataSize = b < blocksInGroup1 ? dataCodewordsInGroup1 : dataCodewordsInGroup2;
          dcData[b] = buffer.slice(offset, offset + dataSize);
          ecData[b] = rs.encode(dcData[b]);
          offset += dataSize;
          maxDataSize = Math.max(maxDataSize, dataSize);
        }
        const data = new Uint8Array(totalCodewords);
        let index = 0;
        let i, r;
        for (i = 0; i < maxDataSize; i++) {
          for (r = 0; r < ecTotalBlocks; r++) {
            if (i < dcData[r].length) {
              data[index++] = dcData[r][i];
            }
          }
        }
        for (i = 0; i < ecCount; i++) {
          for (r = 0; r < ecTotalBlocks; r++) {
            data[index++] = ecData[r][i];
          }
        }
        return data;
      }
      function createSymbol(data, version, errorCorrectionLevel, maskPattern) {
        let segments;
        if (Array.isArray(data)) {
          segments = Segments.fromArray(data);
        } else if (typeof data === "string") {
          let estimatedVersion = version;
          if (!estimatedVersion) {
            const rawSegments = Segments.rawSplit(data);
            estimatedVersion = Version.getBestVersionForData(rawSegments, errorCorrectionLevel);
          }
          segments = Segments.fromString(data, estimatedVersion || 40);
        } else {
          throw new Error("Invalid data");
        }
        const bestVersion = Version.getBestVersionForData(segments, errorCorrectionLevel);
        if (!bestVersion) {
          throw new Error("The amount of data is too big to be stored in a QR Code");
        }
        if (!version) {
          version = bestVersion;
        } else if (version < bestVersion) {
          throw new Error(
            "\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " + bestVersion + ".\n"
          );
        }
        const dataBits = createData(version, errorCorrectionLevel, segments);
        const moduleCount = Utils.getSymbolSize(version);
        const modules = new BitMatrix(moduleCount);
        setupFinderPattern(modules, version);
        setupTimingPattern(modules);
        setupAlignmentPattern(modules, version);
        setupFormatInfo(modules, errorCorrectionLevel, 0);
        if (version >= 7) {
          setupVersionInfo(modules, version);
        }
        setupData(modules, dataBits);
        if (isNaN(maskPattern)) {
          maskPattern = MaskPattern.getBestMask(
            modules,
            setupFormatInfo.bind(null, modules, errorCorrectionLevel)
          );
        }
        MaskPattern.applyMask(maskPattern, modules);
        setupFormatInfo(modules, errorCorrectionLevel, maskPattern);
        return {
          modules,
          version,
          errorCorrectionLevel,
          maskPattern,
          segments
        };
      }
      exports.create = function create(data, options) {
        if (typeof data === "undefined" || data === "") {
          throw new Error("No input text");
        }
        let errorCorrectionLevel = ECLevel.M;
        let version;
        let mask;
        if (typeof options !== "undefined") {
          errorCorrectionLevel = ECLevel.from(options.errorCorrectionLevel, ECLevel.M);
          version = Version.from(options.version);
          mask = MaskPattern.from(options.maskPattern);
          if (options.toSJISFunc) {
            Utils.setToSJISFunction(options.toSJISFunc);
          }
        }
        return createSymbol(data, version, errorCorrectionLevel, mask);
      };
    }
  });

  // node_modules/qrcode/lib/renderer/utils.js
  var require_utils2 = __commonJS({
    "node_modules/qrcode/lib/renderer/utils.js"(exports) {
      function hex2rgba(hex) {
        if (typeof hex === "number") {
          hex = hex.toString();
        }
        if (typeof hex !== "string") {
          throw new Error("Color should be defined as hex string");
        }
        let hexCode = hex.slice().replace("#", "").split("");
        if (hexCode.length < 3 || hexCode.length === 5 || hexCode.length > 8) {
          throw new Error("Invalid hex color: " + hex);
        }
        if (hexCode.length === 3 || hexCode.length === 4) {
          hexCode = Array.prototype.concat.apply([], hexCode.map(function(c) {
            return [c, c];
          }));
        }
        if (hexCode.length === 6) hexCode.push("F", "F");
        const hexValue = parseInt(hexCode.join(""), 16);
        return {
          r: hexValue >> 24 & 255,
          g: hexValue >> 16 & 255,
          b: hexValue >> 8 & 255,
          a: hexValue & 255,
          hex: "#" + hexCode.slice(0, 6).join("")
        };
      }
      exports.getOptions = function getOptions(options) {
        if (!options) options = {};
        if (!options.color) options.color = {};
        const margin = typeof options.margin === "undefined" || options.margin === null || options.margin < 0 ? 4 : options.margin;
        const width = options.width && options.width >= 21 ? options.width : void 0;
        const scale = options.scale || 4;
        return {
          width,
          scale: width ? 4 : scale,
          margin,
          color: {
            dark: hex2rgba(options.color.dark || "#000000ff"),
            light: hex2rgba(options.color.light || "#ffffffff")
          },
          type: options.type,
          rendererOpts: options.rendererOpts || {}
        };
      };
      exports.getScale = function getScale(qrSize, opts) {
        return opts.width && opts.width >= qrSize + opts.margin * 2 ? opts.width / (qrSize + opts.margin * 2) : opts.scale;
      };
      exports.getImageWidth = function getImageWidth(qrSize, opts) {
        const scale = exports.getScale(qrSize, opts);
        return Math.floor((qrSize + opts.margin * 2) * scale);
      };
      exports.qrToImageData = function qrToImageData(imgData, qr, opts) {
        const size = qr.modules.size;
        const data = qr.modules.data;
        const scale = exports.getScale(size, opts);
        const symbolSize = Math.floor((size + opts.margin * 2) * scale);
        const scaledMargin = opts.margin * scale;
        const palette = [opts.color.light, opts.color.dark];
        for (let i = 0; i < symbolSize; i++) {
          for (let j = 0; j < symbolSize; j++) {
            let posDst = (i * symbolSize + j) * 4;
            let pxColor = opts.color.light;
            if (i >= scaledMargin && j >= scaledMargin && i < symbolSize - scaledMargin && j < symbolSize - scaledMargin) {
              const iSrc = Math.floor((i - scaledMargin) / scale);
              const jSrc = Math.floor((j - scaledMargin) / scale);
              pxColor = palette[data[iSrc * size + jSrc] ? 1 : 0];
            }
            imgData[posDst++] = pxColor.r;
            imgData[posDst++] = pxColor.g;
            imgData[posDst++] = pxColor.b;
            imgData[posDst] = pxColor.a;
          }
        }
      };
    }
  });

  // node_modules/qrcode/lib/renderer/canvas.js
  var require_canvas = __commonJS({
    "node_modules/qrcode/lib/renderer/canvas.js"(exports) {
      var Utils = require_utils2();
      function clearCanvas(ctx, canvas, size) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (!canvas.style) canvas.style = {};
        canvas.height = size;
        canvas.width = size;
        canvas.style.height = size + "px";
        canvas.style.width = size + "px";
      }
      function getCanvasElement() {
        try {
          return document.createElement("canvas");
        } catch (e) {
          throw new Error("You need to specify a canvas element");
        }
      }
      exports.render = function render(qrData, canvas, options) {
        let opts = options;
        let canvasEl = canvas;
        if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
          opts = canvas;
          canvas = void 0;
        }
        if (!canvas) {
          canvasEl = getCanvasElement();
        }
        opts = Utils.getOptions(opts);
        const size = Utils.getImageWidth(qrData.modules.size, opts);
        const ctx = canvasEl.getContext("2d");
        const image = ctx.createImageData(size, size);
        Utils.qrToImageData(image.data, qrData, opts);
        clearCanvas(ctx, canvasEl, size);
        ctx.putImageData(image, 0, 0);
        return canvasEl;
      };
      exports.renderToDataURL = function renderToDataURL(qrData, canvas, options) {
        let opts = options;
        if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
          opts = canvas;
          canvas = void 0;
        }
        if (!opts) opts = {};
        const canvasEl = exports.render(qrData, canvas, opts);
        const type = opts.type || "image/png";
        const rendererOpts = opts.rendererOpts || {};
        return canvasEl.toDataURL(type, rendererOpts.quality);
      };
    }
  });

  // node_modules/qrcode/lib/renderer/svg-tag.js
  var require_svg_tag = __commonJS({
    "node_modules/qrcode/lib/renderer/svg-tag.js"(exports) {
      var Utils = require_utils2();
      function getColorAttrib(color, attrib) {
        const alpha = color.a / 255;
        const str = attrib + '="' + color.hex + '"';
        return alpha < 1 ? str + " " + attrib + '-opacity="' + alpha.toFixed(2).slice(1) + '"' : str;
      }
      function svgCmd(cmd, x, y) {
        let str = cmd + x;
        if (typeof y !== "undefined") str += " " + y;
        return str;
      }
      function qrToPath(data, size, margin) {
        let path = "";
        let moveBy = 0;
        let newRow = false;
        let lineLength = 0;
        for (let i = 0; i < data.length; i++) {
          const col = Math.floor(i % size);
          const row = Math.floor(i / size);
          if (!col && !newRow) newRow = true;
          if (data[i]) {
            lineLength++;
            if (!(i > 0 && col > 0 && data[i - 1])) {
              path += newRow ? svgCmd("M", col + margin, 0.5 + row + margin) : svgCmd("m", moveBy, 0);
              moveBy = 0;
              newRow = false;
            }
            if (!(col + 1 < size && data[i + 1])) {
              path += svgCmd("h", lineLength);
              lineLength = 0;
            }
          } else {
            moveBy++;
          }
        }
        return path;
      }
      exports.render = function render(qrData, options, cb) {
        const opts = Utils.getOptions(options);
        const size = qrData.modules.size;
        const data = qrData.modules.data;
        const qrcodesize = size + opts.margin * 2;
        const bg = !opts.color.light.a ? "" : "<path " + getColorAttrib(opts.color.light, "fill") + ' d="M0 0h' + qrcodesize + "v" + qrcodesize + 'H0z"/>';
        const path = "<path " + getColorAttrib(opts.color.dark, "stroke") + ' d="' + qrToPath(data, size, opts.margin) + '"/>';
        const viewBox = 'viewBox="0 0 ' + qrcodesize + " " + qrcodesize + '"';
        const width = !opts.width ? "" : 'width="' + opts.width + '" height="' + opts.width + '" ';
        const svgTag = '<svg xmlns="http://www.w3.org/2000/svg" ' + width + viewBox + ' shape-rendering="crispEdges">' + bg + path + "</svg>\n";
        if (typeof cb === "function") {
          cb(null, svgTag);
        }
        return svgTag;
      };
    }
  });

  // node_modules/qrcode/lib/browser.js
  var require_browser = __commonJS({
    "node_modules/qrcode/lib/browser.js"(exports) {
      var canPromise = require_can_promise();
      var QRCode2 = require_qrcode();
      var CanvasRenderer = require_canvas();
      var SvgRenderer = require_svg_tag();
      function renderCanvas(renderFunc, canvas, text, opts, cb) {
        const args = [].slice.call(arguments, 1);
        const argsNum = args.length;
        const isLastArgCb = typeof args[argsNum - 1] === "function";
        if (!isLastArgCb && !canPromise()) {
          throw new Error("Callback required as last argument");
        }
        if (isLastArgCb) {
          if (argsNum < 2) {
            throw new Error("Too few arguments provided");
          }
          if (argsNum === 2) {
            cb = text;
            text = canvas;
            canvas = opts = void 0;
          } else if (argsNum === 3) {
            if (canvas.getContext && typeof cb === "undefined") {
              cb = opts;
              opts = void 0;
            } else {
              cb = opts;
              opts = text;
              text = canvas;
              canvas = void 0;
            }
          }
        } else {
          if (argsNum < 1) {
            throw new Error("Too few arguments provided");
          }
          if (argsNum === 1) {
            text = canvas;
            canvas = opts = void 0;
          } else if (argsNum === 2 && !canvas.getContext) {
            opts = text;
            text = canvas;
            canvas = void 0;
          }
          return new Promise(function(resolve, reject) {
            try {
              const data = QRCode2.create(text, opts);
              resolve(renderFunc(data, canvas, opts));
            } catch (e) {
              reject(e);
            }
          });
        }
        try {
          const data = QRCode2.create(text, opts);
          cb(null, renderFunc(data, canvas, opts));
        } catch (e) {
          cb(e);
        }
      }
      exports.create = QRCode2.create;
      exports.toCanvas = renderCanvas.bind(null, CanvasRenderer.render);
      exports.toDataURL = renderCanvas.bind(null, CanvasRenderer.renderToDataURL);
      exports.toString = renderCanvas.bind(null, function(data, _, opts) {
        return SvgRenderer.render(data, opts);
      });
    }
  });

  // app.js
  var import_react3 = __toESM(require_react(), 1);
  var import_client = __toESM(require_client(), 1);

  // node_modules/htm/dist/htm.module.js
  var n = function(t2, s, r, e) {
    var u;
    s[0] = 0;
    for (var h = 1; h < s.length; h++) {
      var p = s[h++], a = s[h] ? (s[0] |= p ? 1 : 2, r[s[h++]]) : s[++h];
      3 === p ? e[0] = a : 4 === p ? e[1] = Object.assign(e[1] || {}, a) : 5 === p ? (e[1] = e[1] || {})[s[++h]] = a : 6 === p ? e[1][s[++h]] += a + "" : p ? (u = t2.apply(a, n(t2, a, r, ["", null])), e.push(u), a[0] ? s[0] |= 2 : (s[h - 2] = 0, s[h] = u)) : e.push(a);
    }
    return e;
  };
  var t = /* @__PURE__ */ new Map();
  function htm_module_default(s) {
    var r = t.get(this);
    return r || (r = /* @__PURE__ */ new Map(), t.set(this, r)), (r = n(this, r.get(s) || (r.set(s, r = function(n2) {
      for (var t2, s2, r2 = 1, e = "", u = "", h = [0], p = function(n3) {
        1 === r2 && (n3 || (e = e.replace(/^\s*\n\s*|\s*\n\s*$/g, ""))) ? h.push(0, n3, e) : 3 === r2 && (n3 || e) ? (h.push(3, n3, e), r2 = 2) : 2 === r2 && "..." === e && n3 ? h.push(4, n3, 0) : 2 === r2 && e && !n3 ? h.push(5, 0, true, e) : r2 >= 5 && ((e || !n3 && 5 === r2) && (h.push(r2, 0, e, s2), r2 = 6), n3 && (h.push(r2, n3, 0, s2), r2 = 6)), e = "";
      }, a = 0; a < n2.length; a++) {
        a && (1 === r2 && p(), p(a));
        for (var l = 0; l < n2[a].length; l++) t2 = n2[a][l], 1 === r2 ? "<" === t2 ? (p(), h = [h], r2 = 3) : e += t2 : 4 === r2 ? "--" === e && ">" === t2 ? (r2 = 1, e = "") : e = t2 + e[0] : u ? t2 === u ? u = "" : e += t2 : '"' === t2 || "'" === t2 ? u = t2 : ">" === t2 ? (p(), r2 = 1) : r2 && ("=" === t2 ? (r2 = 5, s2 = e, e = "") : "/" === t2 && (r2 < 5 || ">" === n2[a][l + 1]) ? (p(), 3 === r2 && (h = h[0]), r2 = h, (h = h[0]).push(2, 0, r2), r2 = 0) : " " === t2 || "	" === t2 || "\n" === t2 || "\r" === t2 ? (p(), r2 = 2) : e += t2), 3 === r2 && "!--" === e && (r2 = 4, h = h[0]);
      }
      return p(), h;
    }(s)), r), arguments, [])).length > 1 ? r : r[0];
  }

  // app.js
  var import_qrcode = __toESM(require_browser(), 1);

  // node_modules/lucide-react/dist/esm/createLucideIcon.js
  var import_react2 = __toESM(require_react());

  // node_modules/lucide-react/dist/esm/shared/src/utils.js
  var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  var mergeClasses = (...classes) => classes.filter((className, index, array) => {
    return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
  }).join(" ").trim();

  // node_modules/lucide-react/dist/esm/Icon.js
  var import_react = __toESM(require_react());

  // node_modules/lucide-react/dist/esm/defaultAttributes.js
  var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };

  // node_modules/lucide-react/dist/esm/Icon.js
  var Icon = (0, import_react.forwardRef)(
    ({
      color = "currentColor",
      size = 24,
      strokeWidth = 2,
      absoluteStrokeWidth,
      className = "",
      children,
      iconNode,
      ...rest
    }, ref) => {
      return (0, import_react.createElement)(
        "svg",
        {
          ref,
          ...defaultAttributes,
          width: size,
          height: size,
          stroke: color,
          strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
          className: mergeClasses("lucide", className),
          ...rest
        },
        [
          ...iconNode.map(([tag, attrs]) => (0, import_react.createElement)(tag, attrs)),
          ...Array.isArray(children) ? children : [children]
        ]
      );
    }
  );

  // node_modules/lucide-react/dist/esm/createLucideIcon.js
  var createLucideIcon = (iconName, iconNode) => {
    const Component = (0, import_react2.forwardRef)(
      ({ className, ...props }, ref) => (0, import_react2.createElement)(Icon, {
        ref,
        iconNode,
        className: mergeClasses(`lucide-${toKebabCase(iconName)}`, className),
        ...props
      })
    );
    Component.displayName = `${iconName}`;
    return Component;
  };

  // node_modules/lucide-react/dist/esm/icons/arrow-down-right.js
  var ArrowDownRight = createLucideIcon("ArrowDownRight", [
    ["path", { d: "m7 7 10 10", key: "1fmybs" }],
    ["path", { d: "M17 7v10H7", key: "6fjiku" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/arrow-up-right.js
  var ArrowUpRight = createLucideIcon("ArrowUpRight", [
    ["path", { d: "M7 7h10v10", key: "1tivn9" }],
    ["path", { d: "M7 17 17 7", key: "1vkiza" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/banknote.js
  var Banknote = createLucideIcon("Banknote", [
    ["rect", { width: "20", height: "12", x: "2", y: "6", rx: "2", key: "9lu3g6" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
    ["path", { d: "M6 12h.01M18 12h.01", key: "113zkx" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/bell.js
  var Bell = createLucideIcon("Bell", [
    ["path", { d: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9", key: "1qo2s2" }],
    ["path", { d: "M10.3 21a1.94 1.94 0 0 0 3.4 0", key: "qgo35s" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/box.js
  var Box = createLucideIcon("Box", [
    [
      "path",
      {
        d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",
        key: "hh9hay"
      }
    ],
    ["path", { d: "m3.3 7 8.7 5 8.7-5", key: "g66t2b" }],
    ["path", { d: "M12 22V12", key: "d0xqtd" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/calendar.js
  var Calendar = createLucideIcon("Calendar", [
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
    ["path", { d: "M3 10h18", key: "8toen8" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/chart-column.js
  var ChartColumn = createLucideIcon("ChartColumn", [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["path", { d: "M18 17V9", key: "2bz60n" }],
    ["path", { d: "M13 17V5", key: "1frdt8" }],
    ["path", { d: "M8 17v-3", key: "17ska0" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/check.js
  var Check = createLucideIcon("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);

  // node_modules/lucide-react/dist/esm/icons/chef-hat.js
  var ChefHat = createLucideIcon("ChefHat", [
    [
      "path",
      {
        d: "M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z",
        key: "1qvrer"
      }
    ],
    ["path", { d: "M6 17h12", key: "1jwigz" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/chevron-left.js
  var ChevronLeft = createLucideIcon("ChevronLeft", [
    ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/chevron-right.js
  var ChevronRight = createLucideIcon("ChevronRight", [
    ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/circle-alert.js
  var CircleAlert = createLucideIcon("CircleAlert", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/circle-check.js
  var CircleCheck = createLucideIcon("CircleCheck", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/circle-dollar-sign.js
  var CircleDollarSign = createLucideIcon("CircleDollarSign", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8", key: "1h4pet" }],
    ["path", { d: "M12 18V6", key: "zqpxq5" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/circle-help.js
  var CircleHelp = createLucideIcon("CircleHelp", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/circle-user.js
  var CircleUser = createLucideIcon("CircleUser", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
    ["path", { d: "M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662", key: "154egf" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/circle-x.js
  var CircleX = createLucideIcon("CircleX", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
    ["path", { d: "m9 9 6 6", key: "z0biqf" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/clipboard-list.js
  var ClipboardList = createLucideIcon("ClipboardList", [
    ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
    [
      "path",
      {
        d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
        key: "116196"
      }
    ],
    ["path", { d: "M12 11h4", key: "1jrz19" }],
    ["path", { d: "M12 16h4", key: "n85exb" }],
    ["path", { d: "M8 11h.01", key: "1dfujw" }],
    ["path", { d: "M8 16h.01", key: "18s6g9" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/clock.js
  var Clock = createLucideIcon("Clock", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/credit-card.js
  var CreditCard = createLucideIcon("CreditCard", [
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
    ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/download.js
  var Download = createLucideIcon("Download", [
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
    ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/eye.js
  var Eye = createLucideIcon("Eye", [
    [
      "path",
      {
        d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
        key: "1nclc0"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/gift.js
  var Gift = createLucideIcon("Gift", [
    ["rect", { x: "3", y: "8", width: "18", height: "4", rx: "1", key: "bkv52" }],
    ["path", { d: "M12 8v13", key: "1c76mn" }],
    ["path", { d: "M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7", key: "6wjy6b" }],
    [
      "path",
      {
        d: "M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5",
        key: "1ihvrl"
      }
    ]
  ]);

  // node_modules/lucide-react/dist/esm/icons/globe.js
  var Globe = createLucideIcon("Globe", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
    ["path", { d: "M2 12h20", key: "9i4pu4" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/info.js
  var Info = createLucideIcon("Info", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 16v-4", key: "1dtifu" }],
    ["path", { d: "M12 8h.01", key: "e9boi3" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/landmark.js
  var Landmark = createLucideIcon("Landmark", [
    ["line", { x1: "3", x2: "21", y1: "22", y2: "22", key: "j8o0r" }],
    ["line", { x1: "6", x2: "6", y1: "18", y2: "11", key: "10tf0k" }],
    ["line", { x1: "10", x2: "10", y1: "18", y2: "11", key: "54lgf6" }],
    ["line", { x1: "14", x2: "14", y1: "18", y2: "11", key: "380y" }],
    ["line", { x1: "18", x2: "18", y1: "18", y2: "11", key: "1kevvc" }],
    ["polygon", { points: "12 2 20 7 4 7", key: "jkujk7" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/layout-dashboard.js
  var LayoutDashboard = createLucideIcon("LayoutDashboard", [
    ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
    ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" }],
    ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" }],
    ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/menu.js
  var Menu = createLucideIcon("Menu", [
    ["line", { x1: "4", x2: "20", y1: "12", y2: "12", key: "1e0a9i" }],
    ["line", { x1: "4", x2: "20", y1: "6", y2: "6", key: "1owob3" }],
    ["line", { x1: "4", x2: "20", y1: "18", y2: "18", key: "yk5zj1" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/minus.js
  var Minus = createLucideIcon("Minus", [["path", { d: "M5 12h14", key: "1ays0h" }]]);

  // node_modules/lucide-react/dist/esm/icons/package.js
  var Package = createLucideIcon("Package", [
    [
      "path",
      {
        d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
        key: "1a0edw"
      }
    ],
    ["path", { d: "M12 22V12", key: "d0xqtd" }],
    ["path", { d: "m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7", key: "yx3hmr" }],
    ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/pen.js
  var Pen = createLucideIcon("Pen", [
    [
      "path",
      {
        d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
        key: "1a8usu"
      }
    ]
  ]);

  // node_modules/lucide-react/dist/esm/icons/plus.js
  var Plus = createLucideIcon("Plus", [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/printer.js
  var Printer = createLucideIcon("Printer", [
    [
      "path",
      {
        d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",
        key: "143wyd"
      }
    ],
    ["path", { d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6", key: "1itne7" }],
    ["rect", { x: "6", y: "14", width: "12", height: "8", rx: "1", key: "1ue0tg" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/qr-code.js
  var QrCode = createLucideIcon("QrCode", [
    ["rect", { width: "5", height: "5", x: "3", y: "3", rx: "1", key: "1tu5fj" }],
    ["rect", { width: "5", height: "5", x: "16", y: "3", rx: "1", key: "1v8r4q" }],
    ["rect", { width: "5", height: "5", x: "3", y: "16", rx: "1", key: "1x03jg" }],
    ["path", { d: "M21 16h-3a2 2 0 0 0-2 2v3", key: "177gqh" }],
    ["path", { d: "M21 21v.01", key: "ents32" }],
    ["path", { d: "M12 7v3a2 2 0 0 1-2 2H7", key: "8crl2c" }],
    ["path", { d: "M3 12h.01", key: "nlz23k" }],
    ["path", { d: "M12 3h.01", key: "n36tog" }],
    ["path", { d: "M12 16v.01", key: "133mhm" }],
    ["path", { d: "M16 12h1", key: "1slzba" }],
    ["path", { d: "M21 12v.01", key: "1lwtk9" }],
    ["path", { d: "M12 21v-1", key: "1880an" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/receipt.js
  var Receipt = createLucideIcon("Receipt", [
    [
      "path",
      { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z", key: "q3az6g" }
    ],
    ["path", { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8", key: "1h4pet" }],
    ["path", { d: "M12 17.5v-11", key: "1jc1ny" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/refresh-cw.js
  var RefreshCw = createLucideIcon("RefreshCw", [
    ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
    ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
    ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
    ["path", { d: "M8 16H3v5", key: "1cv678" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/search.js
  var Search = createLucideIcon("Search", [
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
    ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/settings.js
  var Settings = createLucideIcon("Settings", [
    [
      "path",
      {
        d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
        key: "1qme2f"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/shopping-cart.js
  var ShoppingCart = createLucideIcon("ShoppingCart", [
    ["circle", { cx: "8", cy: "21", r: "1", key: "jimo8o" }],
    ["circle", { cx: "19", cy: "21", r: "1", key: "13723u" }],
    [
      "path",
      {
        d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",
        key: "9zh506"
      }
    ]
  ]);

  // node_modules/lucide-react/dist/esm/icons/smartphone.js
  var Smartphone = createLucideIcon("Smartphone", [
    ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
    ["path", { d: "M12 18h.01", key: "mhygvu" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/store.js
  var Store = createLucideIcon("Store", [
    ["path", { d: "m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7", key: "ztvudi" }],
    ["path", { d: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8", key: "1b2hhj" }],
    ["path", { d: "M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4", key: "2ebpfo" }],
    ["path", { d: "M2 7h20", key: "1fcdvo" }],
    [
      "path",
      {
        d: "M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7",
        key: "6c3vgh"
      }
    ]
  ]);

  // node_modules/lucide-react/dist/esm/icons/table-2.js
  var Table2 = createLucideIcon("Table2", [
    [
      "path",
      {
        d: "M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18",
        key: "gugj83"
      }
    ]
  ]);

  // node_modules/lucide-react/dist/esm/icons/trash-2.js
  var Trash2 = createLucideIcon("Trash2", [
    ["path", { d: "M3 6h18", key: "d0wm0j" }],
    ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
    ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
    ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
    ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/trending-up.js
  var TrendingUp = createLucideIcon("TrendingUp", [
    ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
    ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/users.js
  var Users = createLucideIcon("Users", [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
    ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
    ["path", { d: "M16 3.13a4 4 0 0 1 0 7.75", key: "1da9ce" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/utensils-crossed.js
  var UtensilsCrossed = createLucideIcon("UtensilsCrossed", [
    ["path", { d: "m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8", key: "n7qcjb" }],
    [
      "path",
      { d: "M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7", key: "d0u48b" }
    ],
    ["path", { d: "m2.1 21.8 6.4-6.3", key: "yn04lh" }],
    ["path", { d: "m19 5-7 7", key: "194lzd" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/utensils.js
  var Utensils = createLucideIcon("Utensils", [
    ["path", { d: "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2", key: "cjf0a3" }],
    ["path", { d: "M7 2v20", key: "1473qp" }],
    ["path", { d: "M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7", key: "j28e5" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/volume-2.js
  var Volume2 = createLucideIcon("Volume2", [
    [
      "path",
      {
        d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
        key: "uqj9uw"
      }
    ],
    ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
    ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/wallet.js
  var Wallet = createLucideIcon("Wallet", [
    [
      "path",
      {
        d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
        key: "18etb6"
      }
    ],
    ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/x.js
  var X = createLucideIcon("X", [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]);

  // app.js
  var html = htm_module_default.bind(import_react3.default.createElement);
  function Icon2({ icon: LucideIcon, size = 20, stroke = 1.75, className = "", label, ...rest }) {
    if (!LucideIcon) return null;
    const ariaHidden = label ? void 0 : true;
    return html`
    <${LucideIcon}
      size=${size}
      strokeWidth=${stroke}
      className=${"icon " + className}
      aria-hidden=${ariaHidden}
      aria-label=${label || void 0}
      role=${label ? "img" : void 0}
      ...${rest}
    />
  `;
  }
  function RestaurantTableIcon({ size = 20, strokeWidth = 1.75, className = "", ...rest }) {
    return html`
    <svg width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth=${strokeWidth} strokeLinecap="round" strokeLinejoin="round"
      className=${className} ...${rest}>
      <path d="M5.5 8.5h13l-1 2H6.5l-1-2Z" />
      <path d="m7.5 10.5-1 9m10-9 1 9" />
      <path d="M2.5 6.5v6h2.8V9.2m-2.8 3.3h3.3v2m-3.3-2v6.8m2.8-4.8v4.8" />
      <path d="M21.5 6.5v6h-2.8V9.2m2.8 3.3h-3.3v2m3.3-2v6.8m-2.8-4.8v4.8" />
    </svg>
  `;
  }
  var CATEGORIES = [
    { id: "all", label: "Tout", icon: Utensils },
    { id: "entrees", label: "Entr\xE9es", icon: UtensilsCrossed },
    { id: "plats", label: "Plats", icon: ChefHat },
    { id: "desserts", label: "Desserts", icon: Box },
    { id: "boissons", label: "Boissons", icon: CircleDollarSign }
  ];
  var DEFAULT_PRODUCTS = [
    { id: "p1", name: "Salade C\xE9sar", price: 9.5, cat: "entrees", color: "#e8f1ec", emoji: "\u{1F957}", stock: 24, foodImage: "salade-cesar.jpg" },
    { id: "p2", name: "Soupe du jour", price: 7, cat: "entrees", color: "#fbf3e6", emoji: "\u{1F963}", stock: 18, foodImage: "soupe-du-jour.jpg" },
    { id: "p3", name: "Bruschetta", price: 8.5, cat: "entrees", color: "#fceeee", emoji: "\u{1F35E}", stock: 15, foodImage: "bruschetta.jpg" },
    { id: "p4", name: "Burger maison", price: 14.9, cat: "plats", color: "#f6efe8", emoji: "\u{1F354}", stock: 30, foodImage: "burger-maison.jpg" },
    { id: "p5", name: "Poulet r\xF4ti", price: 16.5, cat: "plats", color: "#fbf3e6", emoji: "\u{1F357}", stock: 12, foodImage: "poulet-roti.jpg" },
    { id: "p6", name: "P\xE2tes carbonara", price: 13.9, cat: "plats", color: "#f5f3ea", emoji: "\u{1F35D}", stock: 20, foodImage: "pates-carbonara.jpg" },
    { id: "p7", name: "Saumon grill\xE9", price: 18.9, cat: "plats", color: "#edf4fb", emoji: "\u{1F41F}", stock: 8, foodImage: "saumon-grille.jpg" },
    { id: "p8", name: "Pizza Margherita", price: 12.5, cat: "plats", color: "#fdeeee", emoji: "\u{1F355}", stock: 25, foodImage: "pizza-margherita.jpg" },
    { id: "p9", name: "Tiramisu", price: 7.5, cat: "desserts", color: "#f6efe8", emoji: "\u{1F370}", stock: 14, foodImage: "tiramisu.jpg" },
    { id: "p10", name: "Cr\xE8me br\xFBl\xE9e", price: 7, cat: "desserts", color: "#fbf5e6", emoji: "\u{1F36E}", stock: 10, foodImage: "creme-brulee.jpg" },
    { id: "p11", name: "Citronnade", price: 4.5, cat: "boissons", color: "#fbf8e6", emoji: "\u{1F34B}", stock: 40, foodImage: "citronnade.jpg" },
    { id: "p12", name: "Caf\xE9", price: 2.8, cat: "boissons", color: "#f3eeea", emoji: "\u2615", stock: 99, foodImage: "cafe.jpg" }
  ];
  var PRODUCTS_KEY = "restopilot_products_v1";
  var MENU_CATEGORIES_KEY = "restopilot_menu_categories_v1";
  function loadProducts() {
    try {
      const raw = localStorage.getItem(PRODUCTS_KEY);
      const list = raw ? JSON.parse(raw) : null;
      if (Array.isArray(list)) {
        const seedImages = new Map(DEFAULT_PRODUCTS.map((seed) => [seed.id, seed.foodImage]));
        return list.map((p) => ({ ...p, foodImage: p.foodImage || seedImages.get(p.id), price: Number(p.price) || 0, stock: Math.max(0, Number(p.stock) || 0) }));
      }
    } catch (e) {
      reportAppError("Chargement des produits impossible, utilisation des produits par d\xE9faut.", e);
    }
    return DEFAULT_PRODUCTS.map((p) => ({ ...p }));
  }
  function saveProducts(list) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(list || []));
  }
  function menuCategoryId(label) {
    const slug = String(label || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
    return "menu_" + (slug || "categorie");
  }
  function loadMenuCategories(products = loadProducts()) {
    let saved = [];
    try {
      const parsed = JSON.parse(localStorage.getItem(MENU_CATEGORIES_KEY) || "[]");
      if (Array.isArray(parsed)) saved = parsed.filter((item) => item && item.id && item.label);
    } catch (e) {
      reportAppError("Chargement des cat\xE9gories menu impossible, fallback sur les cat\xE9gories par d\xE9faut.", e);
    }
    const categories = [...CATEGORIES.filter((category) => category.id !== "all"), ...saved];
    const byId = /* @__PURE__ */ new Map();
    const labels = /* @__PURE__ */ new Set();
    categories.forEach((category) => {
      const id = String(category.id);
      const label = String(category.label || "").trim();
      const normalized = label.toLocaleLowerCase("fr");
      if (!id || !label || byId.has(id) || labels.has(normalized)) return;
      byId.set(id, { id, label, icon: category.icon || Utensils });
      labels.add(normalized);
    });
    (products || []).forEach((product) => {
      const id = String(product.cat || "").trim();
      if (!id || byId.has(id)) return;
      const label = id.replace(/[_-]+/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
      const normalized = label.toLocaleLowerCase("fr");
      if (labels.has(normalized)) return;
      byId.set(id, { id, label, icon: Utensils });
      labels.add(normalized);
    });
    return [{ id: "all", label: "Tout", icon: Utensils }, ...byId.values()];
  }
  function saveMenuCategories(categories) {
    const builtinIds = new Set(CATEGORIES.map((category) => category.id));
    const custom = (categories || []).filter((category) => category.id !== "all" && !builtinIds.has(category.id)).map(({ id, label }) => ({ id, label }));
    localStorage.setItem(MENU_CATEGORIES_KEY, JSON.stringify(custom));
  }
  var PRODUCTS = loadProducts();
  function applyInventoryDelta(newLines = [], oldLines = []) {
    const quantityByName = (lines) => lines.reduce((map, line) => {
      const key = String(line.name || "").trim().toLowerCase();
      map.set(key, (map.get(key) || 0) + (Number(line.qty) || 0));
      return map;
    }, /* @__PURE__ */ new Map());
    const nextQty = quantityByName(newLines), prevQty = quantityByName(oldLines);
    const next = PRODUCTS.map((p) => {
      const key = p.name.trim().toLowerCase();
      const delta = (nextQty.get(key) || 0) - (prevQty.get(key) || 0);
      return delta ? { ...p, stock: Math.max(0, Number(p.stock || 0) - delta) } : p;
    });
    PRODUCTS = next;
    saveProducts(next);
    return next;
  }
  var DEFAULT_TABLES = [
    { id: "T1", name: "Table 1", seats: 2, zone: "Salle" },
    { id: "T2", name: "Table 2", seats: 4, zone: "Salle" },
    { id: "T3", name: "Table 3", seats: 2, zone: "Salle" },
    { id: "T4", name: "Table 4", seats: 4, zone: "Salle" },
    { id: "T5", name: "Table 5", seats: 6, zone: "Terrasse" },
    { id: "T6", name: "Table 6", seats: 2, zone: "Terrasse" }
  ];
  var TABLES_KEY = "restopilot_tables_v1";
  var ORDERS_KEY = "restopilot_orders_v1";
  var ORDER_HISTORY_LIMIT = 500;
  var QR_ORDER_HISTORY_LIMIT = 80;
  var STOCK_KEY = "restopilot_stock_v1";
  var STOCK_CATEGORIES_KEY = "restopilot_stock_categories_v1";
  var PREFS_KEY = "restopilot_preferences_v1";
  function normalizeTable(table, index = 0) {
    const raw = table && typeof table === "object" ? table : {};
    const seatsNum = Math.floor(Number(raw.seats));
    const fallbackName = "Table " + (index + 1);
    return {
      id: String(raw.id || "T" + (index + 1) + "_" + Math.random().toString(36).slice(2, 7)),
      name: String(raw.name || fallbackName).trim() || fallbackName,
      seats: Number.isFinite(seatsNum) && seatsNum > 0 ? seatsNum : 2,
      zone: String(raw.zone || raw.info || "").trim()
    };
  }
  function normalizeTables(list) {
    const source = Array.isArray(list) ? list : [];
    return source.map((t2, i) => normalizeTable(t2, i));
  }
  function nextTableName(existingTables) {
    const tables = Array.isArray(existingTables) ? existingTables : [];
    const used = new Set(tables.map((t2) => String(t2.name || "").trim().toLowerCase()).filter(Boolean));
    let maxNum = 0;
    tables.forEach((t2) => {
      const m = String(t2.name || "").match(/(?:table|tbl)\s*(\d+)$/i) || String(t2.name || "").match(/(\d+)/);
      if (m) maxNum = Math.max(maxNum, Number(m[1]) || 0);
    });
    let n2 = Math.max(maxNum + 1, tables.length + 1, 1);
    let candidate = "Table " + n2;
    while (used.has(candidate.toLowerCase())) {
      n2 += 1;
      candidate = "Table " + n2;
    }
    return candidate;
  }
  function loadTables() {
    try {
      const raw = localStorage.getItem(TABLES_KEY);
      if (raw !== null) {
        const list = JSON.parse(raw);
        if (Array.isArray(list)) return normalizeTables(list);
      }
      return normalizeTables(DEFAULT_TABLES);
    } catch (e) {
      reportAppError("Chargement des tables impossible, utilisation des tables par d\xE9faut.", e);
      return normalizeTables(DEFAULT_TABLES);
    }
  }
  function saveTables(list) {
    localStorage.setItem(TABLES_KEY, JSON.stringify(normalizeTables(list || [])));
  }
  var TABLES = loadTables();
  function loadOrders() {
    try {
      const raw = localStorage.getItem(ORDERS_KEY);
      const stored = raw ? JSON.parse(raw) : [];
      const base = Array.isArray(stored) ? stored : [];
      return mergeQrOrders(base.map((o) => ({ ...o, createdAt: o.createdAt || (/* @__PURE__ */ new Date()).toISOString() })));
    } catch (e) {
      reportAppError("Chargement des commandes impossible, fallback sur les commandes QR disponibles.", e);
    }
    return mergeQrOrders([]);
  }
  function saveOrders(list) {
    localStorage.setItem(ORDERS_KEY, JSON.stringify((list || []).slice(0, ORDER_HISTORY_LIMIT)));
  }
  function loadStock() {
    try {
      const raw = localStorage.getItem(STOCK_KEY);
      if (raw !== null) {
        const list = JSON.parse(raw);
        if (Array.isArray(list)) return list;
      }
      return STOCK.map((s) => ({ ...s }));
    } catch (e) {
      reportAppError("Chargement du stock impossible, utilisation du stock par d\xE9faut.", e);
      return STOCK.map((s) => ({ ...s }));
    }
  }
  function saveStock(list) {
    localStorage.setItem(STOCK_KEY, JSON.stringify(list || []));
  }
  function loadPreferences() {
    try {
      const saved = JSON.parse(localStorage.getItem(PREFS_KEY) || "{}");
      return {
        sync: typeof saved.sync === "boolean" ? saved.sync : true,
        pullToRefresh: typeof saved.pullToRefresh === "boolean" ? saved.pullToRefresh : true,
        notifyOrders: typeof saved.notifyOrders === "boolean" ? saved.notifyOrders : true,
        autoPrint: typeof saved.autoPrint === "boolean" ? saved.autoPrint : false,
        compactMode: typeof saved.compactMode === "boolean" ? saved.compactMode : false
      };
    } catch (e) {
      return { sync: true, pullToRefresh: true, notifyOrders: true, autoPrint: false, compactMode: false };
    }
  }
  var STOCK = [
    { id: "s1", name: "Tomates", cat: "Frais", qty: 12, unit: "kg", min: 10, status: "low" },
    { id: "s2", name: "Poulet", cat: "Viande", qty: 8, unit: "kg", min: 5, status: "ok" },
    { id: "s3", name: "Saumon", cat: "Poisson", qty: 3, unit: "kg", min: 6, status: "critical" },
    { id: "s4", name: "P\xE2tes", cat: "\xC9picerie", qty: 25, unit: "kg", min: 8, status: "ok" },
    { id: "s5", name: "Mozzarella", cat: "Frais", qty: 6, unit: "kg", min: 5, status: "low" },
    { id: "s6", name: "Caf\xE9 grains", cat: "\xC9picerie", qty: 15, unit: "kg", min: 4, status: "ok" },
    { id: "s7", name: "Citron", cat: "Frais", qty: 30, unit: "pcs", min: 15, status: "ok" },
    { id: "s8", name: "Cr\xE8me fra\xEEche", cat: "Frais", qty: 4, unit: "L", min: 6, status: "critical" }
  ];
  function uniqueCategoryNames(values) {
    const seen = /* @__PURE__ */ new Set();
    return (values || []).map((value) => String(value || "").trim()).filter((value) => {
      const key = value.toLocaleLowerCase("fr");
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }
  function loadStockCategories() {
    let saved = [];
    try {
      const parsed = JSON.parse(localStorage.getItem(STOCK_CATEGORIES_KEY) || "[]");
      if (Array.isArray(parsed)) saved = parsed;
    } catch (e) {
      reportAppError("Chargement des cat\xE9gories de stock impossible, recalcul depuis les articles.", e);
    }
    return uniqueCategoryNames([...saved, ...STOCK.map((item) => item.cat), ...loadStock().map((item) => item.cat)]);
  }
  function saveStockCategories(categories) {
    localStorage.setItem(STOCK_CATEGORIES_KEY, JSON.stringify(uniqueCategoryNames(categories)));
  }
  var CURRENCIES = [
    { code: "EUR", label: "Euro", symbol: "\u20AC", locale: "fr-FR", flag: "\u{1F1EA}\u{1F1FA}" },
    { code: "USD", label: "Dollar am\xE9ricain", symbol: "$", locale: "en-US", flag: "\u{1F1FA}\u{1F1F8}" },
    { code: "CDF", label: "Franc congolais", symbol: "FC", locale: "fr-CD", flag: "\u{1F1E8}\u{1F1E9}" }
  ];
  var DEFAULT_SETTINGS = {
    restaurantName: "Le Bistrot",
    phone: "01 42 00 00 00",
    address: "",
    currency: "USD",
    vatRate: 10,
    notificationSound: "classique",
    socials: {
      instagram: "",
      facebook: "",
      tiktok: "",
      whatsapp: ""
    },
    loyalty: {
      amount: 10,
      points: 1
    }
  };
  var NOTIFICATIONS = [];
  function reportAppError(context, error) {
    try {
      console.warn("[RestoPilot] " + context, error || "");
    } catch (_) {
    }
  }
  function formatEur(n2) {
    return formatMoney(n2, getCurrencyCode());
  }
  var QR_ORDERS_KEY = "restopilot_qr_orders_v1";
  var CUSTOMER_KEY = "restopilot_customer_v1";
  var DELETED_ORDERS_KEY = "restopilot_deleted_orders_v1";
  var SETTINGS_KEY = "restopilot_settings_v1";
  var CUSTOMERS_KEY = "restopilot_customers_v1";
  var CASH_KEY = "restopilot_cash_v1";
  var CASH_SESSIONS_KEY = "restopilot_cash_sessions_v1";
  var ORDER_SEQUENCE_KEY = "restopilot_order_sequences_v1";
  function loadCustomers() {
    try {
      const raw = localStorage.getItem(CUSTOMERS_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) {
      reportAppError("Chargement des clients impossible.", e);
      return [];
    }
  }
  function saveCustomers(list) {
    localStorage.setItem(CUSTOMERS_KEY, JSON.stringify((list || []).slice(0, 500)));
  }
  function normalizePhone(v) {
    let s = String(v || "").trim();
    if (!s) return "";
    const hasPlus = s.startsWith("+");
    s = s.replace(/[^\d]/g, "");
    if (!s) return "";
    if (s.startsWith("00")) s = s.slice(2);
    if (s.startsWith("243") && s.length >= 12) {
      let rest = s.slice(3);
      if (rest.length === 10 && rest.startsWith("0")) rest = rest.slice(1);
      return "+243" + rest;
    }
    if (s.length === 10 && s.startsWith("0")) {
      return "+243" + s.slice(1);
    }
    if (s.length === 9 && /^[89]/.test(s)) {
      return "+243" + s;
    }
    if (hasPlus) return "+" + s;
    return s;
  }
  function phoneMatchKey(v) {
    const n2 = normalizePhone(v);
    if (!n2) return "";
    const digits = n2.replace(/[^\d]/g, "");
    if (n2.startsWith("+243") && digits.length >= 12) return "drc:" + digits.slice(3);
    return (n2.startsWith("+") ? "intl:" : "local:") + digits;
  }
  function phonesMatch(a, b) {
    const ka = phoneMatchKey(a);
    const kb = phoneMatchKey(b);
    return !!ka && ka === kb;
  }
  function findCustomerByPhone(phone) {
    const key = phoneMatchKey(phone);
    if (!key) return null;
    return loadCustomers().find((c) => phoneMatchKey(c.phone) === key) || null;
  }
  function ensureCustomerRecord({ phone, name }) {
    const p = normalizePhone(phone);
    const n2 = String(name || "").trim();
    if (!p) return null;
    const list = loadCustomers();
    const idx = list.findIndex((c) => phonesMatch(c.phone, p));
    const now = (/* @__PURE__ */ new Date()).toISOString();
    if (idx >= 0) {
      const next = { ...list[idx], phone: p || list[idx].phone };
      if (!list[idx].name && n2) next.name = n2;
      next.phone = normalizePhone(list[idx].phone) || p;
      if (next.phone !== list[idx].phone || !list[idx].name && n2) {
        next.updatedAt = now;
        list[idx] = { ...list[idx], ...next };
        saveCustomers(list);
        return list[idx];
      }
      return list[idx];
    }
    const customer = { phone: p, name: n2, points: 0, visits: 0, createdAt: now, updatedAt: now };
    list.unshift(customer);
    saveCustomers(list);
    return customer;
  }
  function syncCustomersFromStorage() {
    try {
      const local = loadCustomer();
      if (local && local.phone) ensureCustomerRecord(local);
      const orders = loadOrders();
      orders.forEach((o) => {
        if (o && o.customer && o.customer.phone) ensureCustomerRecord({ phone: o.customer.phone, name: o.customer.name });
      });
    } catch (e) {
    }
  }
  function upsertCustomer({ phone, name, addPoints = 0, incrementVisit = true }) {
    const p = normalizePhone(phone);
    const n2 = String(name || "").trim();
    if (!p) return null;
    const list = loadCustomers();
    const idx = list.findIndex((c) => phonesMatch(c.phone, p));
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const earned = Math.max(0, Math.floor(Number(addPoints) || 0));
    if (idx >= 0) {
      list[idx] = {
        ...list[idx],
        phone: normalizePhone(list[idx].phone) || p,
        name: n2 || list[idx].name,
        points: Math.max(0, Number(list[idx].points) || 0) + earned,
        updatedAt: now,
        visits: (Number(list[idx].visits) || 0) + (incrementVisit ? 1 : 0)
      };
      saveCustomers(list);
      return list[idx];
    }
    const customer = { phone: p, name: n2, points: earned, visits: incrementVisit ? 1 : 0, createdAt: now, updatedAt: now };
    list.unshift(customer);
    saveCustomers(list);
    return customer;
  }
  function adjustCustomerPoints(phone, name, delta) {
    const p = normalizePhone(phone);
    const change = Math.trunc(Number(delta) || 0);
    if (!p || !change) return findCustomerByPhone(p);
    const list = loadCustomers();
    const idx = list.findIndex((c) => phonesMatch(c.phone, p));
    const now = (/* @__PURE__ */ new Date()).toISOString();
    if (idx >= 0) {
      list[idx] = {
        ...list[idx],
        phone: normalizePhone(list[idx].phone) || p,
        name: String(name || "").trim() || list[idx].name,
        points: Math.max(0, (Number(list[idx].points) || 0) + change),
        updatedAt: now
      };
      saveCustomers(list);
      return list[idx];
    }
    if (change < 0) return null;
    const customer = { phone: p, name: String(name || "").trim(), points: change, visits: 0, createdAt: now, updatedAt: now };
    list.unshift(customer);
    saveCustomers(list);
    return customer;
  }
  function loadCashEntries() {
    try {
      const raw = localStorage.getItem(CASH_KEY);
      if (!raw) return [];
      const list = JSON.parse(raw);
      return Array.isArray(list) ? list : [];
    } catch (e) {
      reportAppError("Chargement de la caisse impossible.", e);
      return [];
    }
  }
  function saveCashEntries(list) {
    localStorage.setItem(CASH_KEY, JSON.stringify((list || []).slice(0, 300)));
  }
  function loadCashSessions() {
    try {
      const sessions = JSON.parse(localStorage.getItem(CASH_SESSIONS_KEY) || "[]");
      return Array.isArray(sessions) ? sessions : [];
    } catch (e) {
      reportAppError("Chargement des sessions de caisse impossible.", e);
      return [];
    }
  }
  function saveCashSessions(sessions) {
    localStorage.setItem(CASH_SESSIONS_KEY, JSON.stringify((sessions || []).slice(0, 100)));
  }
  function getOpenCashSession() {
    return loadCashSessions().find((session) => session.status === "open") || null;
  }
  function addCashEntry(entry) {
    const list = loadCashEntries();
    list.unshift({ ...entry, sessionId: entry.sessionId || getOpenCashSession()?.id || null });
    saveCashEntries(list);
    return list;
  }
  function exportCashEntriesCsv(entries) {
    const escape = (value) => '"' + String(value ?? "").replace(/"/g, '""') + '"';
    const rows = [["Date", "Heure", "Type", "Libell\xE9", "Mode", "Montant USD", "Session", "R\xE9f\xE9rence"]];
    (entries || []).forEach((entry) => {
      const date = new Date(entry.date || entry.at || Date.now());
      rows.push([
        date.toLocaleDateString("fr-FR"),
        entry.time || date.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
        entry.type === "in" ? "Entr\xE9e" : "Sortie",
        entry.label || entry.note || "Op\xE9ration de caisse",
        entry.method || "Esp\xE8ces",
        Number(entry.amount) || 0,
        entry.sessionId || "Hors session",
        entry.orderId || entry.ref || ""
      ]);
    });
    const csv = "\uFEFF" + rows.map((row) => row.map(escape).join(";")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "journal-caisse-" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) + ".csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
  }
  function restaurantOrderCode() {
    const words = String(loadSettings().restaurantName || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().match(/[A-Z0-9]+/g) || [];
    const code = words.length > 1 ? words.slice(0, 3).map((word) => word[0]).join("") : (words[0] || "RST").slice(0, 3);
    return (code || "RST").slice(0, 3);
  }
  function orderNumberPrefix(date, code = restaurantOrderCode()) {
    return `${code}-${String(date.getMonth() + 1).padStart(2, "0")}-${date.getFullYear()}`;
  }
  function orderDate(order) {
    const value = order?.createdAt || order?.paidAt || order?.date || order?.updatedAt;
    const parsed = value ? new Date(value) : /* @__PURE__ */ new Date();
    return Number.isNaN(parsed.getTime()) ? /* @__PURE__ */ new Date() : parsed;
  }
  function createOrderNumber(date = /* @__PURE__ */ new Date()) {
    const prefix = orderNumberPrefix(date);
    const used = new Set([...loadOrders(), ...loadQrOrders()].map((order) => order.id));
    let sequences = {};
    try {
      sequences = JSON.parse(localStorage.getItem(ORDER_SEQUENCE_KEY) || "{}") || {};
    } catch (e) {
      reportAppError("Lecture de la s\xE9quence des commandes impossible, recalcul automatique.", e);
      sequences = {};
    }
    const existingMax = [...used].reduce((max, id2) => {
      const match = String(id2).match(new RegExp("^" + prefix + "-(\\d+)$"));
      return match ? Math.max(max, Number(match[1]) || 0) : max;
    }, 0);
    let sequence = Math.max(Number(sequences[prefix]) || 0, existingMax) + 1;
    let id = `${prefix}-${String(sequence).padStart(4, "0")}`;
    while (used.has(id)) {
      sequence += 1;
      id = `${prefix}-${String(sequence).padStart(4, "0")}`;
    }
    sequences[prefix] = sequence;
    localStorage.setItem(ORDER_SEQUENCE_KEY, JSON.stringify(sequences));
    return id;
  }
  function migrateOrderNumbers() {
    const migrationKey = "restopilot_order_numbers_restaurant_month_sequence_v1";
    if (localStorage.getItem(migrationKey)) return;
    try {
      const savedOrders = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
      const savedQrOrders = JSON.parse(localStorage.getItem(QR_ORDERS_KEY) || "[]");
      const orders = [...Array.isArray(savedOrders) ? savedOrders : [], ...Array.isArray(savedQrOrders) ? savedQrOrders : []];
      const unique = /* @__PURE__ */ new Map();
      orders.forEach((order) => {
        if (order?.id) unique.set(order.id, { ...unique.get(order.id) || {}, ...order });
      });
      const sorted = [...unique.values()].map((order) => ({ order, date: orderDate(order) })).sort((a, b) => a.date - b.date || String(a.order.id).localeCompare(String(b.order.id)));
      const counts = /* @__PURE__ */ new Map();
      const idMap = /* @__PURE__ */ new Map();
      sorted.forEach(({ order, date }) => {
        const prefix = orderNumberPrefix(date);
        const sequence = (counts.get(prefix) || 0) + 1;
        counts.set(prefix, sequence);
        idMap.set(order.id, `${prefix}-${String(sequence).padStart(4, "0")}`);
      });
      if (idMap.size) {
        const updateIds = (list) => (Array.isArray(list) ? list : []).map((order) => ({ ...order, id: idMap.get(order.id) || order.id }));
        saveOrders(updateIds(savedOrders));
        saveQrOrders(updateIds(savedQrOrders));
        const cashEntries = loadCashEntries().map((entry) => {
          const nextId = idMap.get(entry.orderId);
          if (!nextId) return entry;
          const label = String(entry.label || "");
          return { ...entry, orderId: nextId, label: label.replace(entry.orderId, nextId) };
        });
        saveCashEntries(cashEntries);
        const deleted = loadDeletedOrderIds();
        localStorage.setItem(DELETED_ORDERS_KEY, JSON.stringify([...new Set([...deleted].map((id) => idMap.get(id) || id))].slice(-200)));
        const activeOrderKeys = Array.from({ length: localStorage.length }, (_, index) => localStorage.key(index)).filter((key) => key && key.startsWith("restopilot_active_qr_order_"));
        activeOrderKeys.forEach((key) => {
          const oldId = localStorage.getItem(key);
          if (idMap.has(oldId)) localStorage.setItem(key, idMap.get(oldId));
        });
      }
      const nextSequences = {};
      counts.forEach((count, prefix) => {
        nextSequences[prefix] = count;
      });
      localStorage.setItem(ORDER_SEQUENCE_KEY, JSON.stringify(nextSequences));
      localStorage.setItem(migrationKey, "1");
    } catch (e) {
      console.error("La renum\xE9rotation des commandes a \xE9chou\xE9.", e);
    }
  }
  function loadSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (!raw) return { ...DEFAULT_SETTINGS, socials: { ...DEFAULT_SETTINGS.socials }, loyalty: { ...DEFAULT_SETTINGS.loyalty } };
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return { ...DEFAULT_SETTINGS, socials: { ...DEFAULT_SETTINGS.socials }, loyalty: { ...DEFAULT_SETTINGS.loyalty } };
      }
      return {
        ...DEFAULT_SETTINGS,
        ...parsed,
        currency: "USD",
        address: parsed.address === "12 rue des Fleurs, 75002 Paris" ? "" : String(parsed.address || ""),
        socials: { ...DEFAULT_SETTINGS.socials, ...parsed && parsed.socials || {} },
        loyalty: { ...DEFAULT_SETTINGS.loyalty, ...parsed && parsed.loyalty || {} }
      };
    } catch (e) {
      reportAppError("Chargement des r\xE9glages impossible, utilisation des valeurs par d\xE9faut.", e);
      return { ...DEFAULT_SETTINGS, socials: { ...DEFAULT_SETTINGS.socials }, loyalty: { ...DEFAULT_SETTINGS.loyalty } };
    }
  }
  function getCurrencyCode() {
    return "USD";
  }
  function getVatRate() {
    const rate = Number(loadSettings().vatRate);
    return Number.isFinite(rate) ? Math.min(100, Math.max(0, rate)) : 10;
  }
  function getCurrencyMeta(code = getCurrencyCode()) {
    const list = typeof CURRENCIES !== "undefined" && Array.isArray(CURRENCIES) ? CURRENCIES : [
      { code: "EUR", label: "Euro", symbol: "\u20AC", locale: "fr-FR", flag: "\u{1F1EA}\u{1F1FA}" },
      { code: "USD", label: "Dollar am\xE9ricain", symbol: "$", locale: "en-US", flag: "\u{1F1FA}\u{1F1F8}" },
      { code: "CDF", label: "Franc congolais", symbol: "FC", locale: "fr-CD", flag: "\u{1F1E8}\u{1F1E9}" }
    ];
    return list.find((c) => c.code === code) || list[0];
  }
  function formatMoney(n2, code = getCurrencyCode()) {
    const amount = Number(n2) || 0;
    const meta = getCurrencyMeta(code);
    if (meta.code === "CDF") {
      const num = Math.round(amount).toLocaleString("fr-FR");
      return num + " FC";
    }
    try {
      return new Intl.NumberFormat(meta.locale, {
        style: "currency",
        currency: meta.code,
        minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
        maximumFractionDigits: 2
      }).format(amount);
    } catch (e) {
      const value = Number.isInteger(amount) ? String(amount) : amount.toFixed(2);
      return value + " " + meta.symbol;
    }
  }
  function receiptAscii(value) {
    return String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/gi, "oe").replace(/æ/gi, "ae").replace(/[’‘]/g, "'").replace(/[–—]/g, "-").replace(/[^\x20-\x7E]/g, "");
  }
  function downloadReceiptPdf(order, openForPrinting = false) {
    const settings = loadSettings();
    const currency = getCurrencyCode();
    const amount = (value) => Math.max(0, Number(value) || 0);
    const money = (value) => {
      const number = amount(value);
      if (currency === "USD") return "$" + number.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      if (currency === "CDF") return Math.round(number).toLocaleString("en-US") + " FC";
      return number.toFixed(2).replace(".", ",") + " EUR";
    };
    const items = Array.isArray(order.lines) && order.lines.length ? order.lines.map((line) => ({ name: line.name || "Article", qty: Math.max(1, Number(line.qty) || 1), price: amount(line.price) })) : [{ name: "Articles", qty: Math.max(1, Number(order.items) || 1), price: amount(order.total) / Math.max(1, Number(order.items) || 1) }];
    const total = amount(order.total) || items.reduce((sum, line) => sum + line.qty * line.price, 0);
    const storedVatRate = Number(order.vatRate);
    const vatRate = Number.isFinite(storedVatRate) ? Math.min(100, Math.max(0, storedVatRate)) : getVatRate();
    const subtotal = total / (1 + vatRate / 100);
    const vat = total - subtotal;
    const bonusPoints = pointsForOrder(order);
    const date = new Date(order.paidAt || order.createdAt || Date.now());
    const rows = [];
    const center = (text, size = 8, bold = false) => rows.push({ text: receiptAscii(text), align: "center", size, bold });
    const left = (text, size = 8, bold = false) => rows.push({ text: receiptAscii(text), align: "left", size, bold });
    const pair = (a, b, size = 8, bold = false) => rows.push({ left: receiptAscii(a), right: receiptAscii(b), size, bold });
    const separator = () => rows.push({ text: "--------------------------------------", align: "center", size: 8, gap: 2 });
    const wrap = (text, width = 34) => {
      const words = receiptAscii(text).split(/\s+/).filter(Boolean);
      const output = [];
      let line = "";
      words.forEach((word) => {
        if (word.length > width) {
          if (line) {
            output.push(line);
            line = "";
          }
          for (let i = 0; i < word.length; i += width) output.push(word.slice(i, i + width));
        } else if (!line) line = word;
        else if ((line + " " + word).length <= width) line += " " + word;
        else {
          output.push(line);
          line = word;
        }
      });
      if (line) output.push(line);
      return output.length ? output : [""];
    };
    wrap(settings.restaurantName || "Restaurant", 30).forEach((text) => center(text, 11, true));
    center("Adresse: " + (settings.address && settings.address.trim() ? settings.address.trim() : "a renseigner dans les reglages"), 8);
    if (settings.phone && settings.phone !== "01 42 00 00 00") center("Tel: " + settings.phone, 8);
    separator();
    center("TICKET DE CAISSE", 9, true);
    left("Commande: " + (order.id || "\u2014"));
    left("Date: " + date.toLocaleDateString("fr-FR") + "  " + (order.time || date.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })));
    if (order.table) left("Service: " + order.table + (order.channel ? " / " + order.channel : ""));
    if (order.customer?.name) left("Client: " + order.customer.name);
    if (order.customer?.phone) left("Tel client: " + order.customer.phone);
    separator();
    pair("ARTICLES", "TOTAL", 8, true);
    items.forEach((item) => {
      wrap(item.name, 34).forEach((text) => left(text, 8));
      pair(item.qty + " x " + money(item.price), money(item.qty * item.price));
    });
    separator();
    pair("Sous-total HT", money(subtotal));
    pair("TVA (" + vatRate + "%)", money(vat));
    pair("TOTAL TTC", money(total), 10, true);
    if (bonusPoints > 0) {
      separator();
      pair("Bonus fidelite", bonusPoints + " point" + (bonusPoints > 1 ? "s" : ""), 8, true);
      pair("Valeur du bonus", formatMoney(moneyFromPoints(bonusPoints), "USD"), 8, true);
    }
    separator();
    left("Paiement: " + (order.paymentMethod || "A preciser"));
    left("Statut: " + (order.status === "paid" ? "PAYE" : order.status === "cancelled" ? "ANNULE" : "NON ENCAISSE"));
    separator();
    center("MERCI DE VOTRE VISITE", 8, true);
    center(settings.restaurantName || "Restaurant", 7);
    const pageWidth = 226.77;
    const lineHeights = rows.map((row) => (row.size >= 10 ? 16 : 12) + (row.gap || 0));
    const pageHeight = Math.max(220, 28 + lineHeights.reduce((sum, value) => sum + value, 0));
    let y = pageHeight - 18;
    const commands = [];
    const draw = (text, align, size, bold) => {
      const safe = receiptAscii(text).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
      const width = safe.length * size * 0.6;
      const x = align === "center" ? (pageWidth - width) / 2 : align === "right" ? pageWidth - 14 - width : 14;
      commands.push(`BT /${bold ? "F2" : "F1"} ${size} Tf 1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm (${safe}) Tj ET`);
    };
    rows.forEach((row) => {
      if (row.left !== void 0) {
        draw(row.left, "left", row.size, row.bold);
        draw(row.right, "right", row.size, row.bold);
      } else draw(row.text, row.align, row.size, row.bold);
      y -= (row.size >= 10 ? 16 : 12) + (row.gap || 0);
    });
    const stream = commands.join("\n") + "\n";
    const objects = [
      "<< /Type /Catalog /Pages 2 0 R >>",
      "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight.toFixed(2)}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>`,
      "<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>",
      "<< /Type /Font /Subtype /Type1 /BaseFont /Courier-Bold >>",
      `<< /Length ${stream.length} >>
stream
${stream}endstream`
    ];
    let pdf = "%PDF-1.4\n";
    const offsets = [];
    objects.forEach((object, index) => {
      offsets.push(pdf.length);
      pdf += `${index + 1} 0 obj
${object}
endobj
`;
    });
    const xrefOffset = pdf.length;
    pdf += `xref
0 ${objects.length + 1}
0000000000 65535 f 
`;
    offsets.forEach((offset) => {
      pdf += String(offset).padStart(10, "0") + " 00000 n \n";
    });
    pdf += `trailer
<< /Size ${objects.length + 1} /Root 1 0 R >>
startxref
${xrefOffset}
%%EOF`;
    const url = URL.createObjectURL(new Blob([pdf], { type: "application/pdf" }));
    if (openForPrinting) {
      const printTab = window.open(url, "_blank");
      if (printTab) {
        window.setTimeout(() => {
          try {
            printTab.focus();
            printTab.print();
          } catch (error) {
            reportAppError("Ouverture de la fen\xEAtre d\u2019impression impossible.", error);
          }
        }, 700);
        window.setTimeout(() => URL.revokeObjectURL(url), 6e4);
        return;
      }
    }
    const link = document.createElement("a");
    const safeId = receiptAscii(order.id || "commande").replace(/[^A-Za-z0-9-]+/g, "-");
    link.href = url;
    link.download = `facture-${safeId || "commande"}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
  }
  function openPrinterSelectionDialog() {
    const settings = loadSettings();
    const escape = (value) => String(value || "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
    const frame = document.createElement("iframe");
    frame.setAttribute("aria-hidden", "true");
    frame.title = "Configuration de l\u2019imprimante";
    frame.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;border:0;opacity:0;pointer-events:none;";
    document.body.appendChild(frame);
    const doc = frame.contentDocument;
    if (!doc) {
      frame.remove();
      return;
    }
    doc.open();
    doc.write(`<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Configuration imprimante RestoPilot</title><style>@page{size:A4;margin:20mm}body{font:16px/1.5 Arial,sans-serif;color:#202a26;text-align:center;padding-top:30mm}h1{font-size:24px}p{margin:8px}</style></head><body><h1>${escape(settings.restaurantName || "RestoPilot")}</h1><p>Test de configuration de l\u2019imprimante</p>${settings.address ? `<p>${escape(settings.address)}</p>` : ""}${settings.phone ? `<p>${escape(settings.phone)}</p>` : ""}</body></html>`);
    doc.close();
    const cleanup = () => window.setTimeout(() => frame.remove(), 500);
    frame.contentWindow.addEventListener("afterprint", cleanup, { once: true });
    window.setTimeout(() => {
      try {
        frame.contentWindow.focus();
        frame.contentWindow.print();
      } catch (error) {
        frame.remove();
        reportAppError("Ouverture du choix d\u2019imprimante impossible.", error);
      }
    }, 100);
  }
  function printReceiptAutomatically(order, documentTitle = "TICKET DE CAISSE") {
    if (!order || typeof window === "undefined" || typeof document === "undefined") return;
    const settings = loadSettings();
    const currency = getCurrencyCode();
    const money = (value) => formatMoney(Number(value) || 0, currency);
    const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
    const lines = Array.isArray(order.lines) ? order.lines : [];
    const total = Math.max(0, Number(order.total) || 0);
    const rawVatRate = Number(order.vatRate);
    const vatRate = Number.isFinite(rawVatRate) ? Math.min(100, Math.max(0, rawVatRate)) : getVatRate();
    const subtotal = total / (1 + vatRate / 100);
    const vat = total - subtotal;
    const date = new Date(order.paidAt || order.createdAt || Date.now());
    const rows = lines.map((line) => {
      const qty = Math.max(1, Number(line.qty) || 1);
      return `<tr><td>${qty} \xD7 ${escapeHtml(line.name || "Article")}</td><td>${money((Number(line.price) || 0) * qty)}</td></tr>`;
    }).join("");
    const iframe = document.createElement("iframe");
    iframe.setAttribute("aria-hidden", "true");
    iframe.title = "Ticket de caisse \xE0 imprimer";
    iframe.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;border:0;opacity:0;pointer-events:none;";
    document.body.appendChild(iframe);
    const doc = iframe.contentDocument;
    if (!doc) {
      iframe.remove();
      return;
    }
    doc.open();
    doc.write(`<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${escapeHtml(documentTitle)} ${escapeHtml(order.id || "")}</title><style>@page{size:80mm auto;margin:4mm}*{box-sizing:border-box}body{width:72mm;margin:0 auto;color:#111;font:12px/1.4 Arial,sans-serif}header{text-align:center;padding-bottom:10px;border-bottom:1px dashed #777}h1{font-size:18px;margin:0 0 4px}p{margin:3px 0}h2{text-align:center;font-size:14px;margin:12px 0 8px}table{width:100%;border-collapse:collapse;margin:10px 0}td{padding:4px 0;vertical-align:top}td:last-child{text-align:right;white-space:nowrap;padding-left:6px}.rule{border-top:1px dashed #777;margin:8px 0}.pair{display:flex;justify-content:space-between;gap:8px;margin:4px 0}.grand{font-size:16px;font-weight:700;margin-top:8px}footer{text-align:center;border-top:1px dashed #777;margin-top:10px;padding-top:9px}</style></head><body><header><h1>${escapeHtml(settings.restaurantName || "Restaurant")}</h1>${settings.address ? `<p>${escapeHtml(settings.address)}</p>` : ""}${settings.phone ? `<p>${escapeHtml(settings.phone)}</p>` : ""}</header><h2>${escapeHtml(documentTitle)}</h2><p>Commande : ${escapeHtml(order.id || "\u2014")}</p><p>${escapeHtml(date.toLocaleDateString("fr-FR"))} \xB7 ${escapeHtml(order.time || date.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }))}</p>${order.table ? `<p>Service : ${escapeHtml(order.table)}</p>` : ""}<div class="rule"></div><table>${rows}</table><div class="rule"></div><div class="pair"><span>Sous-total HT</span><span>${money(subtotal)}</span></div><div class="pair"><span>TVA (${vatRate} %)</span><span>${money(vat)}</span></div><div class="pair grand"><span>TOTAL TTC</span><span>${money(total)}</span></div><div class="rule"></div><p>Paiement : ${escapeHtml(order.paymentMethod || "Esp\xE8ces")}</p>${documentTitle === "FACTURE" ? `<p>Statut : ${escapeHtml(order.status === "paid" ? "Pay\xE9e" : "Non encaiss\xE9e")}</p>` : ""}<footer>Merci de votre visite</footer></body></html>`);
    doc.close();
    const cleanup = () => window.setTimeout(() => iframe.remove(), 500);
    iframe.contentWindow.addEventListener("afterprint", cleanup, { once: true });
    window.setTimeout(() => {
      try {
        iframe.contentWindow.focus();
        iframe.contentWindow.print();
      } catch (error) {
        iframe.remove();
        reportAppError("Impression automatique du ticket impossible.", error);
      }
    }, 120);
  }
  function getLoyaltyRules() {
    const s = loadSettings();
    const amount = Number(s.loyalty?.amount) || 10;
    const points = Number(s.loyalty?.points) || 1;
    return { amount: amount > 0 ? amount : 10, points: points > 0 ? points : 1, currency: s.loyalty?.currency || s.currency || "USD" };
  }
  function pointsForAmount(total) {
    const rules = getLoyaltyRules();
    const spend = Number(total) || 0;
    return Math.floor((spend + Number.EPSILON * Math.max(1, Math.abs(spend))) / rules.amount) * rules.points;
  }
  function migrateLoyaltyRule() {
    const migrationKey = "restopilot_loyalty_usd_10_for_1_v1";
    if (localStorage.getItem(migrationKey)) return;
    const settings = loadSettings();
    settings.loyalty = { ...settings.loyalty, amount: 10, points: 1, currency: settings.currency || "USD" };
    saveSettings(settings);
    localStorage.setItem(migrationKey, "1");
  }
  function pointsForOrder(order) {
    if (!order || order.status === "cancelled" || !order.customer?.phone) return 0;
    if (order.pointsEarned !== void 0 && order.pointsEarned !== null && Number.isFinite(Number(order.pointsEarned))) {
      return Math.max(0, Math.floor(Number(order.pointsEarned)));
    }
    if (order.saleType === "table") return 0;
    return pointsForAmount(order.total);
  }
  function moneyFromPoints(points) {
    return Math.max(0, Number(points) || 0);
  }
  function getCustomerStats() {
    const customers = loadCustomers();
    const orders = loadOrders();
    const byPhone = /* @__PURE__ */ new Map();
    customers.forEach((c) => {
      const phone = normalizePhone(c.phone);
      const key = phoneMatchKey(phone);
      if (!key) return;
      byPhone.set(key, { ...c, phone, points: Number(c.points) || 0, visits: Number(c.visits) || 0 });
    });
    orders.forEach((o) => {
      const phone = normalizePhone(o?.customer?.phone);
      const key = phoneMatchKey(phone);
      if (!key) return;
      if (!byPhone.has(key)) {
        byPhone.set(key, { phone, name: o?.customer?.name || "", points: 0, visits: 0, createdAt: o?.createdAt || null, updatedAt: o?.updatedAt || null });
      } else if (!byPhone.get(key).name && o?.customer?.name) {
        byPhone.set(key, { ...byPhone.get(key), name: o.customer.name });
      }
    });
    let changed = false;
    const merged = Array.from(byPhone.values()).map((c) => {
      const custOrders = orders.filter((o) => phonesMatch(o?.customer?.phone, c.phone) && o.status !== "cancelled");
      const spent = custOrders.reduce((s, o) => s + (Number(o.total) || 0), 0);
      const earnedFromOrders = custOrders.reduce((s, o) => s + pointsForOrder(o), 0);
      const reconciledPoints = Math.max(Number(c.points) || 0, earnedFromOrders);
      const normalizedPhone = normalizePhone(c.phone) || c.phone;
      if (reconciledPoints !== (Number(c.points) || 0) || normalizedPhone !== c.phone) {
        c = { ...c, phone: normalizedPhone, points: reconciledPoints, updatedAt: (/* @__PURE__ */ new Date()).toISOString() };
        changed = true;
      }
      const last = custOrders[0] ? custOrders[0].updatedAt || custOrders[0].createdAt || null : c.updatedAt || c.createdAt || null;
      return { ...c, phone: normalizedPhone, spent, orderCount: custOrders.length, lastOrderAt: last };
    }).sort((a, b) => b.spent - a.spent || b.orderCount - a.orderCount);
    if (changed) {
      const existing = loadCustomers();
      const map = /* @__PURE__ */ new Map();
      existing.forEach((c) => {
        const p = normalizePhone(c.phone);
        const k = phoneMatchKey(p);
        if (!k) return;
        const prev = map.get(k) || {};
        map.set(k, { ...prev, ...c, phone: p || prev.phone || c.phone, name: c.name || prev.name || "", points: Math.max(Number(prev.points) || 0, Number(c.points) || 0) });
      });
      merged.forEach((c) => {
        const k = phoneMatchKey(c.phone);
        if (!k) return;
        const prev = map.get(k) || {};
        map.set(k, { ...prev, ...c, phone: c.phone, name: c.name || prev.name || "", points: Number(c.points) || 0 });
      });
      saveCustomers(Array.from(map.values()));
    }
    return merged;
  }
  var NOTIFICATION_SOUNDS = [
    { id: "classique", label: "Classique", file: "assets/sounds/classique.wav" },
    { id: "cloche-claire", label: "Cloche claire", file: "assets/sounds/cloche-claire.wav" },
    { id: "alerte-digitale", label: "Alerte digitale", file: "assets/sounds/alerte-digitale.wav" },
    { id: "sonnette-cuisine", label: "Sonnette cuisine", file: "assets/sounds/sonnette-cuisine.wav" },
    { id: "annonce-forte", label: "Annonce forte", file: "assets/sounds/annonce-forte.wav" },
    { id: "marimba", label: "Marimba", file: "assets/sounds/marimba.wav" },
    { id: "pop-positif", label: "Pop positif", file: "assets/sounds/pop-positif.wav" },
    { id: "sirene-courte", label: "Sir\xE8ne courte", file: "assets/sounds/sirene-courte.wav" },
    { id: "gong", label: "Gong", file: "assets/sounds/gong.wav" },
    { id: "carillon-porte", label: "Carillon porte", file: "assets/sounds/carillon-porte.wav" },
    { id: "alarme-urgente", label: "Alarme urgente", file: "assets/sounds/alarme-urgente.wav" }
  ];
  function getSelectedNotificationSoundId() {
    try {
      const s = loadSettings();
      const id = s && s.notificationSound;
      if (NOTIFICATION_SOUNDS.some((x) => x.id === id)) return id;
    } catch (e) {
    }
    return "classique";
  }
  function getNotificationSoundFile(id) {
    const found = NOTIFICATION_SOUNDS.find((s) => s.id === (id || getSelectedNotificationSoundId()));
    return (found || NOTIFICATION_SOUNDS[0]).file;
  }
  var orderAudioContext = null;
  var notificationAudioUnlocked = false;
  var sharedNotificationAudio = null;
  function getOrderAudioContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!orderAudioContext || orderAudioContext.state === "closed") orderAudioContext = new AudioCtx();
    return orderAudioContext;
  }
  function unlockOrderSound() {
    try {
      const ctx = getOrderAudioContext();
      if (ctx?.state === "suspended") ctx.resume().catch(() => {
      });
      if (!notificationAudioUnlocked) {
        const file = getNotificationSoundFile();
        if (!sharedNotificationAudio || !sharedNotificationAudio.src.endsWith(file)) {
          sharedNotificationAudio = new Audio(file);
          sharedNotificationAudio.preload = "auto";
        }
        const audio = sharedNotificationAudio;
        audio.muted = true;
        const p = audio.play();
        if (p && p.then) p.then(() => {
          try {
            audio.pause();
            audio.currentTime = 0;
          } catch (e) {
          }
          notificationAudioUnlocked = true;
        }).catch(() => {
        });
        else notificationAudioUnlocked = true;
      }
    } catch (e) {
    }
  }
  function previewNotificationSound(soundId) {
    try {
      const file = getNotificationSoundFile(soundId);
      const a = new Audio(file);
      a.volume = 1;
      a.preload = "auto";
      a.play().catch(() => {
        try {
          playOrderSoundFallback();
        } catch (e) {
        }
      });
    } catch (e) {
    }
  }
  function scheduleOrderChime(ctx) {
    try {
      const playTone = (freq, start, dur, type = "triangle", vol = 0.7) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(1e-4, start);
        gain.gain.exponentialRampToValueAtTime(vol, start + 0.02);
        gain.gain.setValueAtTime(vol * 0.82, start + dur * 0.62);
        gain.gain.exponentialRampToValueAtTime(1e-4, start + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + dur);
      };
      const now = ctx.currentTime;
      playTone(659.25, now, 0.28, "triangle", 0.72);
      playTone(783.99, now + 0.2, 0.32, "triangle", 0.74);
      playTone(1046.5, now + 0.42, 0.62, "sine", 0.88);
      playTone(1318.5, now + 0.46, 0.58, "triangle", 0.45);
    } catch (e) {
    }
  }
  function playOrderSoundFallback() {
    try {
      const ctx = getOrderAudioContext();
      if (!ctx) return;
      if (ctx.state === "suspended") {
        ctx.resume().then(() => scheduleOrderChime(ctx)).catch(() => {
        });
        return;
      }
      scheduleOrderChime(ctx);
    } catch (e) {
    }
  }
  function playOrderSound(soundId) {
    try {
      const file = getNotificationSoundFile(soundId);
      if (!sharedNotificationAudio || !sharedNotificationAudio.src.endsWith(file)) {
        sharedNotificationAudio = new Audio(file);
        sharedNotificationAudio.preload = "auto";
      }
      const audio = sharedNotificationAudio;
      audio.muted = false;
      audio.volume = 1;
      audio.currentTime = 0;
      const p = audio.play();
      if (p && p.catch) p.catch(() => playOrderSoundFallback());
    } catch (e) {
      try {
        playOrderSoundFallback();
      } catch (err) {
      }
    }
  }
  function getDesktopNotificationsPermission() {
    try {
      if (typeof window === "undefined" || !("Notification" in window)) return "unsupported";
      if (window.location.protocol === "file:" || !window.isSecureContext) return "insecure";
      return Notification.permission;
    } catch (e) {
      return "unsupported";
    }
  }
  async function ensureDesktopNotificationsPermission() {
    try {
      if (window.location.protocol === "file:" || !window.isSecureContext) return "insecure";
      if (!("Notification" in window)) return "unsupported";
      if (Notification.permission === "granted") return "granted";
      if (Notification.permission === "denied") return "denied";
      const res = await Notification.requestPermission();
      return res;
    } catch (e) {
      return "unsupported";
    }
  }
  async function notifyDesktopOrder(title, body) {
    try {
      if (!window.isSecureContext) return;
      if (!("Notification" in window)) return;
      if (Notification.permission !== "granted") return;
      const options = { body, silent: false, tag: "restopilot-order-" + Date.now() };
      if ("serviceWorker" in navigator) {
        try {
          const reg = await navigator.serviceWorker.ready;
          if (reg && reg.showNotification) {
            await reg.showNotification(title, options);
            return;
          }
        } catch (e) {
          console.warn("Notification via service worker \xE9chou\xE9e, essai direct.", e);
        }
      }
      const n2 = new Notification(title, options);
      setTimeout(() => {
        try {
          n2.close();
        } catch (e) {
        }
      }, 5e3);
    } catch (e) {
      console.warn("Impossible d\u2019afficher la notification de commande.", e);
    }
  }
  function saveSettings(settings) {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({ ...settings, currency: "USD", loyalty: { ...settings.loyalty || {}, currency: "USD" } }));
  }
  function normalizeSocialUrl(value, network) {
    const v = String(value || "").trim();
    if (!v) return "";
    if (/^https?:\/\//i.test(v)) return v;
    if (network === "whatsapp") {
      const digits = v.replace(/[^\d+]/g, "");
      return digits ? "https://wa.me/" + digits.replace(/^\+/, "") : "";
    }
    if (network === "instagram") return "https://instagram.com/" + v.replace(/^@/, "");
    if (network === "facebook") return "https://facebook.com/" + v.replace(/^@/, "");
    if (network === "tiktok") return "https://tiktok.com/@" + v.replace(/^@/, "");
    return "https://" + v;
  }
  function loadQrOrders() {
    try {
      const raw = localStorage.getItem(QR_ORDERS_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) {
      reportAppError("Chargement des commandes QR impossible.", e);
      return [];
    }
  }
  function saveQrOrders(list) {
    localStorage.setItem(QR_ORDERS_KEY, JSON.stringify((list || []).slice(0, QR_ORDER_HISTORY_LIMIT)));
  }
  function loadDeletedOrderIds() {
    try {
      const raw = localStorage.getItem(DELETED_ORDERS_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(list) ? list : []);
    } catch (e) {
      reportAppError("Chargement des suppressions de commandes impossible.", e);
      return /* @__PURE__ */ new Set();
    }
  }
  function markOrderDeleted(orderId) {
    const set = loadDeletedOrderIds();
    set.add(orderId);
    localStorage.setItem(DELETED_ORDERS_KEY, JSON.stringify([...set].slice(-200)));
  }
  function unmarkOrderDeleted(orderId) {
    const set = loadDeletedOrderIds();
    if (set.has(orderId)) {
      set.delete(orderId);
      localStorage.setItem(DELETED_ORDERS_KEY, JSON.stringify([...set].slice(-200)));
    }
  }
  function saveQrOrder(order) {
    unmarkOrderDeleted(order.id);
    const list = loadQrOrders();
    const idx = list.findIndex((o) => o.id === order.id);
    if (idx >= 0) list[idx] = { ...list[idx], ...order };
    else list.unshift(order);
    saveQrOrders(list);
  }
  function deleteQrOrder(orderId) {
    const list = loadQrOrders().filter((o) => o.id !== orderId);
    saveQrOrders(list);
    markOrderDeleted(orderId);
  }
  function mergeQrOrders(existingOrders) {
    const qrOrders = loadQrOrders();
    const deleted = loadDeletedOrderIds();
    const byId = new Map(existingOrders.filter((o) => !deleted.has(o.id)).map((o) => [o.id, o]));
    qrOrders.forEach((qo) => {
      if (!qo || !qo.id || deleted.has(qo.id)) return;
      const existing = byId.get(qo.id);
      if (!existing) {
        byId.set(qo.id, qo);
      } else {
        const adminMoved = existing.status && existing.status !== "new" && qo.status === "new";
        byId.set(qo.id, { ...existing, ...qo, status: adminMoved ? existing.status : qo.status || existing.status });
      }
    });
    const existingIds = new Set(existingOrders.map((o) => o.id));
    const incoming = qrOrders.filter((o) => o && o.id && !existingIds.has(o.id) && !deleted.has(o.id));
    const merged = existingOrders.filter((o) => !deleted.has(o.id)).map((o) => byId.get(o.id) || o);
    return [...incoming, ...merged].filter((o, i, arr) => arr.findIndex((x) => x.id === o.id) === i).slice(0, ORDER_HISTORY_LIMIT);
  }
  function loadCustomer() {
    try {
      const raw = localStorage.getItem(CUSTOMER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }
  function saveCustomer(customer) {
    localStorage.setItem(CUSTOMER_KEY, JSON.stringify(customer));
  }
  function customerName(customer) {
    if (!customer || !customer.name) return "client";
    return String(customer.name).trim().split(/\s+/)[0];
  }
  function statusInfo(status) {
    const map = {
      new: { label: "Nouvelle", pill: "pill-info", icon: CircleAlert },
      prep: { label: "En cours", pill: "pill-warn", icon: Clock },
      ready: { label: "Pr\xEAte", pill: "pill-success", icon: CircleCheck },
      paid: { label: "Pay\xE9e", pill: "pill-muted", icon: Check },
      cancelled: { label: "Annul\xE9e", pill: "pill-danger", icon: CircleX }
    };
    return map[status] || map.new;
  }
  var ACTIVE_ORDER_STATUSES = ["new", "prep", "ready"];
  function isActiveOrder(order) {
    return !!order && ACTIVE_ORDER_STATUSES.includes(order.status);
  }
  function isQrMenuOrder(order) {
    return !!order && (order.channel === "QR" || order.source === "qr-menu");
  }
  function tableStatusInfo(status) {
    const map = {
      free: { label: "Libre", tone: "free" },
      occupied: { label: "Occup\xE9e", tone: "occupied" },
      ready: { label: "\xC0 servir", tone: "ready" },
      paid: { label: "Pay\xE9e", tone: "paid" }
    };
    return map[status] || map.free;
  }
  function SectionHeader({ title, subtitle, action }) {
    return html`
    <div className="section-header">
      <div className="section-header-text">
        <h2 className="section-title">${title}</h2>
        ${subtitle ? html`<p className="section-subtitle">${subtitle}</p>` : null}
      </div>
      ${action ? html`<div className="section-header-action">${action}</div>` : null}
    </div>
  `;
  }
  function EmptyState({ icon, title, text }) {
    return html`
    <div className="empty-state">
      <div className="empty-icon"><${Icon2} icon=${icon} size=${28} /></div>
      <p className="empty-title">${title}</p>
      ${text ? html`<p className="empty-text">${text}</p>` : null}
    </div>
  `;
  }
  function PullToRefresh({ onRefresh, children, className = "", scrollRef: externalRef }) {
    const localRef = (0, import_react3.useRef)(null);
    const scrollRef = externalRef || localRef;
    const startY = (0, import_react3.useRef)(0);
    const startX = (0, import_react3.useRef)(0);
    const pullYRef = (0, import_react3.useRef)(0);
    const pulling = (0, import_react3.useRef)(false);
    const armed = (0, import_react3.useRef)(false);
    const refreshingRef = (0, import_react3.useRef)(false);
    const [pullY, setPullY] = (0, import_react3.useState)(0);
    const [refreshing, setRefreshing] = (0, import_react3.useState)(false);
    const [done, setDone] = (0, import_react3.useState)(false);
    const enabled = loadPreferences().pullToRefresh;
    const threshold = 72;
    const maxPull = 120;
    const getScrollTop = () => {
      const el = scrollRef.current;
      if (el) {
        const style = window.getComputedStyle(el);
        const overflowY = style.overflowY;
        const canScroll = (overflowY === "auto" || overflowY === "scroll") && el.scrollHeight > el.clientHeight + 1;
        if (canScroll) return el.scrollTop;
      }
      return window.scrollY || document.documentElement.scrollTop || 0;
    };
    const atTop = () => getScrollTop() <= 0;
    const setPull = (v) => {
      pullYRef.current = v;
      setPullY(v);
    };
    const finish = async () => {
      const currentPull = pullYRef.current;
      const wasArmed = armed.current;
      pulling.current = false;
      armed.current = false;
      if (!wasArmed || refreshingRef.current) {
        setPull(0);
        return;
      }
      const shouldRefresh = currentPull >= threshold;
      if (!shouldRefresh) {
        setPull(0);
        return;
      }
      refreshingRef.current = true;
      setRefreshing(true);
      setPull(56);
      try {
        await onRefresh();
        setDone(true);
        setTimeout(() => setDone(false), 900);
      } catch (err) {
        console.error("Refresh failed", err);
        setDone(false);
      } finally {
        refreshingRef.current = false;
        setRefreshing(false);
        setPull(0);
      }
    };
    (0, import_react3.useEffect)(() => {
      if (!enabled) return;
      const el = scrollRef.current;
      if (!el) return;
      const onTouchStart = (e) => {
        if (refreshingRef.current) return;
        if (!atTop()) return;
        if (e.touches.length !== 1) return;
        startY.current = e.touches[0].clientY;
        startX.current = e.touches[0].clientX;
        pulling.current = true;
        armed.current = false;
      };
      const onTouchMove = (e) => {
        if (!pulling.current || refreshingRef.current) return;
        const dy = e.touches[0].clientY - startY.current;
        const dx = e.touches[0].clientX - startX.current;
        if (!armed.current) {
          if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
            pulling.current = false;
            return;
          }
          if (dy > 8 && Math.abs(dy) > Math.abs(dx) && atTop()) {
            armed.current = true;
          } else if (dy < -8) {
            pulling.current = false;
            return;
          } else {
            return;
          }
        }
        if (!armed.current) return;
        if (!atTop()) {
          setPull(0);
          return;
        }
        const damped = Math.min(maxPull, dy * 0.45);
        setPull(damped);
        if (damped > 0 && e.cancelable) {
          e.preventDefault();
        }
      };
      const onTouchEnd = () => {
        finish();
      };
      el.addEventListener("touchstart", onTouchStart, { passive: true });
      el.addEventListener("touchmove", onTouchMove, { passive: false });
      el.addEventListener("touchend", onTouchEnd, { passive: true });
      el.addEventListener("touchcancel", onTouchEnd, { passive: true });
      return () => {
        el.removeEventListener("touchstart", onTouchStart);
        el.removeEventListener("touchmove", onTouchMove);
        el.removeEventListener("touchend", onTouchEnd);
        el.removeEventListener("touchcancel", onTouchEnd);
      };
    }, [onRefresh, enabled]);
    const status = refreshing ? "Actualisation\u2026" : done ? "\xC0 jour" : pullY >= threshold ? "Rel\xE2chez pour actualiser" : "Tirez pour actualiser";
    const progress = Math.min(1, pullY / threshold);
    return html`
    <div className=${"ptr-wrap " + (className || "")}>
      <div
        className="ptr-indicator"
        style=${{ height: pullY + "px", opacity: pullY > 0 || refreshing || done ? 1 : 0 }}
        aria-hidden="true"
      >
        <div className="ptr-indicator-inner">
          <span className=${"ptr-icon " + (refreshing ? "is-spinning" : "")} style=${{ transform: refreshing ? "none" : "rotate(" + progress * 180 + "deg)" }}>
            <${Icon2} icon=${done ? CircleCheck : RefreshCw} size=${20} stroke=${1.75} />
          </span>
          <span className="ptr-label">${status}</span>
        </div>
      </div>
      <div className=${"ptr-scroll " + (className || "")} ref=${scrollRef}>
        ${children}
      </div>
    </div>
  `;
  }
  var NAV_ITEMS = [
    { id: "dashboard", label: "Tableau de bord", icon: LayoutDashboard },
    { id: "caisse", label: "Caisse", icon: Wallet },
    { id: "comptoir", label: "Comptoir", icon: ShoppingCart },
    { id: "commandes", label: "Commandes", icon: ClipboardList },
    { id: "tables", label: "Tables", icon: RestaurantTableIcon },
    { id: "menu", label: "Menu", icon: UtensilsCrossed },
    { id: "clients", label: "Clients", icon: Users },
    { id: "stocks", label: "Stocks", icon: Package },
    { id: "rapports", label: "Rapports", icon: ChartColumn },
    { id: "settings", label: "R\xE9glages", icon: Settings }
  ];
  var MOBILE_NAV = ["dashboard", "comptoir", "commandes", "tables", "caisse"];
  var EXTRA_ROUTES = ["notifications"];
  var isKnownRoute = (id) => NAV_ITEMS.some((n2) => n2.id === id) || EXTRA_ROUTES.includes(id);
  var ROUTE_KEY = "restopilot_route_v1";
  function getInitialRoute() {
    try {
      const saved = localStorage.getItem(ROUTE_KEY);
      if (saved && isKnownRoute(saved)) return saved;
    } catch (e) {
      reportAppError("Lecture de la route sauvegard\xE9e impossible.", e);
    }
    const hash = String(window.location.hash || "").replace(/^#/, "");
    if (hash && isKnownRoute(hash)) return hash;
    return "dashboard";
  }
  function App() {
    const [route, setRoute] = (0, import_react3.useState)(getInitialRoute);
    const [sidebarOpen, setSidebarOpen] = (0, import_react3.useState)(false);
    const [sidebarCollapsed, setSidebarCollapsed] = (0, import_react3.useState)(false);
    const [orders, setOrders] = (0, import_react3.useState)(() => loadOrders());
    const [tables, setTables] = (0, import_react3.useState)(() => loadTables());
    const [preferences, setPreferences] = (0, import_react3.useState)(() => loadPreferences());
    const [notifications, setNotifications] = (0, import_react3.useState)(NOTIFICATIONS);
    const [cart, setCart] = (0, import_react3.useState)([]);
    const [cartOpenMobile, setCartOpenMobile] = (0, import_react3.useState)(false);
    const [cashEntries, setCashEntries] = (0, import_react3.useState)(() => loadCashEntries());
    const [settings, setSettings] = (0, import_react3.useState)(() => loadSettings());
    const [refreshKey, setRefreshKey] = (0, import_react3.useState)(0);
    const [catalogVersion, setCatalogVersion] = (0, import_react3.useState)(0);
    const [lastSync, setLastSync] = (0, import_react3.useState)(/* @__PURE__ */ new Date());
    const [toast, setToast] = (0, import_react3.useState)(null);
    const [orderAlert, setOrderAlert] = (0, import_react3.useState)(null);
    const [paymentConfirmation, setPaymentConfirmation] = (0, import_react3.useState)(null);
    const [notifPermission, setNotifPermission] = (0, import_react3.useState)(getDesktopNotificationsPermission);
    const [notifOpen, setNotifOpen] = (0, import_react3.useState)(false);
    const notificationPermissionRequestRef = (0, import_react3.useRef)(null);
    const seenOrderVersionsRef = (0, import_react3.useRef)(new Map(orders.map((order) => [order.id, order.updatedAt || order.createdAt || ""])));
    (0, import_react3.useEffect)(() => {
      const activateAlerts = () => {
        unlockOrderSound();
      };
      window.addEventListener("pointerdown", activateAlerts);
      window.addEventListener("keydown", activateAlerts);
      return () => {
        window.removeEventListener("pointerdown", activateAlerts);
        window.removeEventListener("keydown", activateAlerts);
      };
    }, []);
    (0, import_react3.useEffect)(() => {
      const syncPermission = () => {
        setNotifPermission(getDesktopNotificationsPermission());
      };
      window.addEventListener("focus", syncPermission);
      document.addEventListener("visibilitychange", syncPermission);
      return () => {
        window.removeEventListener("focus", syncPermission);
        document.removeEventListener("visibilitychange", syncPermission);
      };
    }, []);
    (0, import_react3.useEffect)(() => {
      setSidebarOpen(false);
      setCartOpenMobile(false);
    }, [route]);
    (0, import_react3.useEffect)(() => {
      try {
        localStorage.setItem(PREFS_KEY, JSON.stringify(preferences));
      } catch (error) {
        reportAppError("Sauvegarde des pr\xE9f\xE9rences impossible.", error);
      }
    }, [preferences]);
    (0, import_react3.useEffect)(() => {
      document.documentElement.classList.toggle("compact-mode", !!preferences.compactMode);
    }, [preferences.compactMode]);
    (0, import_react3.useEffect)(() => {
      setSettings(loadSettings());
    }, [refreshKey]);
    (0, import_react3.useEffect)(() => {
      saveOrders(orders);
    }, [orders]);
    (0, import_react3.useEffect)(() => {
      TABLES = tables;
      saveTables(tables);
    }, [tables]);
    (0, import_react3.useEffect)(() => {
      if (!toast) return;
      const t2 = setTimeout(() => setToast(null), toast.duration || (toast.prominent ? 4200 : 3200));
      return () => clearTimeout(t2);
    }, [toast]);
    (0, import_react3.useEffect)(() => {
      if (!orderAlert) return;
      const onKey = (e) => {
        if (e.key === "Escape") setOrderAlert(null);
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, [orderAlert]);
    (0, import_react3.useEffect)(() => {
      if (!preferences.sync) return;
      const onIncoming = (order) => {
        if (!order || !order.id) return;
        const version = order.updatedAt || order.createdAt || "";
        const previousVersion = seenOrderVersionsRef.current.get(order.id);
        if (previousVersion === version) return;
        const isClientEdit = previousVersion !== void 0 && order.note === "Commande modifi\xE9e par le client";
        seenOrderVersionsRef.current.set(order.id, version);
        setOrders((prev) => {
          const next = prev.some((existing) => existing.id === order.id) ? prev.map((existing) => existing.id === order.id ? { ...existing, ...order, status: existing.status !== "new" && order.status === "new" ? existing.status : order.status } : existing) : [order, ...prev];
          return mergeQrOrders(next).slice(0, ORDER_HISTORY_LIMIT);
        });
        {
          const detail = order.table + " \xB7 " + order.items + " article" + (order.items > 1 ? "s" : "") + " \xB7 " + formatEur(order.total);
          const title = (isClientEdit ? "Commande QR modifi\xE9e " : "Nouvelle commande QR ") + order.id;
          setNotifications((prev) => [{
            id: "n-qr-" + order.id + "-" + version,
            type: "order",
            title,
            desc: detail,
            time: "\xC0 l\u2019instant",
            read: false
          }, ...prev].slice(0, 30));
          if (preferences.notifyOrders) {
            setOrderAlert({
              id: order.id + "-" + version,
              title: isClientEdit ? "Commande modifi\xE9e" : "Nouvelle commande",
              detail,
              table: order.table || "Commande",
              total: formatEur(order.total),
              time: (/* @__PURE__ */ new Date()).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
              edited: !!isClientEdit
            });
            showToast(isClientEdit ? "Commande QR modifi\xE9e (" + order.table + ")" : "Commande QR re\xE7ue (" + order.table + ")", "success", { title: isClientEdit ? "Mise \xE0 jour commande" : "Nouvelle commande" });
            playOrderSound();
            notifyDesktopOrder(title, detail);
          }
          setLastSync(/* @__PURE__ */ new Date());
        }
      };
      let bc;
      try {
        bc = new BroadcastChannel("restopilot-orders");
        bc.onmessage = (e) => {
          if (e.data && e.data.type === "qr-order") onIncoming(e.data.order);
          if (e.data && e.data.type === "qr-order-delete" && e.data.id) {
            setOrders((prev) => prev.filter((o) => o.id !== e.data.id));
            setLastSync(/* @__PURE__ */ new Date());
          }
          if (e.data && e.data.type === "qr-order-status" && e.data.id) setOrders((prev) => prev.map((o) => o.id === e.data.id ? { ...o, status: e.data.status } : o));
          if (e.data && e.data.type === "qr-order-cancel" && e.data.id) setOrders((prev) => prev.map((o) => o.id === e.data.id ? { ...o, status: "cancelled" } : o));
        };
      } catch (e) {
        bc = null;
      }
      const onStorage = (e) => {
        if (e.key === QR_ORDERS_KEY) {
          let storedQrOrders = [];
          try {
            storedQrOrders = JSON.parse(e.newValue || "[]");
          } catch (err) {
          }
          if (Array.isArray(storedQrOrders)) storedQrOrders.filter(isQrMenuOrder).forEach(onIncoming);
          setOrders((prev) => mergeQrOrders(prev));
          setLastSync(/* @__PURE__ */ new Date());
        }
        if (e.key === ORDERS_KEY) {
          let stored = null;
          if (e.newValue) {
            try {
              stored = JSON.parse(e.newValue);
            } catch (err) {
            }
          }
          setOrders(stored ? mergeQrOrders(stored) : (prev) => mergeQrOrders(prev));
          setLastSync(/* @__PURE__ */ new Date());
        }
        if (e.key === TABLES_KEY) {
          const next = loadTables();
          TABLES = next;
          setTables(next);
        }
        if (e.key === CASH_KEY) setCashEntries(loadCashEntries());
        if (e.key === PRODUCTS_KEY) {
          PRODUCTS = loadProducts();
          setRefreshKey((k) => k + 1);
        }
        if (e.key === STOCK_KEY || e.key === SETTINGS_KEY) setRefreshKey((k) => k + 1);
      };
      window.addEventListener("storage", onStorage);
      setOrders((prev) => mergeQrOrders(prev));
      return () => {
        if (bc) bc.close();
        window.removeEventListener("storage", onStorage);
      };
    }, [preferences.sync, preferences.notifyOrders]);
    const unreadCount = notifications.filter((n2) => !n2.read).length;
    const newOrderCount = orders.filter((order) => order.status === "new").length;
    const activeOrderCount = orders.filter(isActiveOrder).length;
    const showToast = (msg, tone = "success", opts = {}) => setToast({ msg, tone, id: Date.now() + Math.random(), title: opts.title || "", icon: opts.icon || null, prominent: !!opts.prominent, duration: Number(opts.duration) || 0 });
    const refreshData = (0, import_react3.useCallback)(async (sourceLabel) => {
      setOrders((prev) => mergeQrOrders(prev));
      setCashEntries(loadCashEntries());
      setLastSync(/* @__PURE__ */ new Date());
      setRefreshKey((k) => k + 1);
      showToast(sourceLabel ? "Donn\xE9es actualis\xE9es (" + sourceLabel + ")" : "Donn\xE9es actualis\xE9es", "success");
    }, []);
    const markAllRead = () => setNotifications((ns) => ns.map((n2) => ({ ...n2, read: true })));
    const addToCart = (product) => {
      const line = cart.find((item) => item.id === product.id);
      if (line && line.qty >= Number(product.stock || 0)) {
        showToast("Stock insuffisant pour " + product.name + ".", "warning");
        return;
      }
      if (!line && Number(product.stock || 0) <= 0) {
        showToast(product.name + " est indisponible.", "warning");
        return;
      }
      setCart((prev) => {
        const found = prev.find((l) => l.id === product.id);
        if (found) return prev.map((l) => l.id === product.id ? { ...l, qty: l.qty + 1 } : l);
        return [...prev, { id: product.id, name: product.name, price: product.price, qty: 1, emoji: product.emoji }];
      });
    };
    const updateQty = (id, delta) => {
      setCart((prev) => prev.map((line) => {
        if (line.id !== id) return line;
        const product = PRODUCTS.find((p) => p.id === id);
        const available = product ? Math.max(0, Number(product.stock) || 0) : Infinity;
        return { ...line, qty: Math.min(available, line.qty + delta) };
      }).filter((l) => l.qty > 0));
    };
    const clearCart = () => setCart([]);
    const cartTotal = cart.reduce((s, l) => s + l.price * l.qty, 0);
    const cartCount = cart.reduce((s, l) => s + l.qty, 0);
    const placeOrder = (details = {}) => {
      if (cart.length === 0) return;
      const paid = (details.paymentStatus || "new") === "paid";
      if (paid && !getOpenCashSession()) {
        showToast("Ouvrez une session de caisse avant d\u2019encaisser.", "warning", { title: "Caisse ferm\xE9e" });
        return { blocked: true };
      }
      const now = /* @__PURE__ */ new Date();
      const saleType = details.saleType || "table";
      const table = saleType === "table" ? details.table || "Table" : "Comptoir";
      const channel = "Comptoir";
      const earnedPoints = pointsForAmount(cartTotal);
      const customer = saleType === "client" && details.phone ? upsertCustomer({ phone: details.phone, name: details.name || "", addPoints: earnedPoints, incrementVisit: true }) || { phone: normalizePhone(details.phone), name: (details.name || "").trim(), points: earnedPoints } : details.customerName || details.phone ? { name: String(details.customerName || details.name || "").trim(), phone: normalizePhone(details.phone || "") } : null;
      const newOrder = {
        id: createOrderNumber(now),
        table,
        items: cartCount,
        total: cartTotal,
        status: details.paymentStatus || "new",
        paymentMethod: details.paymentMethod || "Esp\xE8ces",
        time: now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
        channel,
        note: saleType === "client" ? "Vente client comptoir" : "Vente table comptoir",
        lines: cart.map((l) => ({ name: l.name, qty: l.qty, price: l.price })),
        customer: customer ? { name: customer.name || "", phone: customer.phone || "" } : null,
        saleType,
        vatRate: getVatRate(),
        pointsEarned: saleType === "client" ? earnedPoints : 0,
        createdAt: now.toISOString(),
        updatedAt: now.toISOString(),
        ...paid ? { paidAt: now.toISOString() } : {}
      };
      applyInventoryDelta(newOrder.lines);
      setCatalogVersion((v) => v + 1);
      setOrders((prev) => {
        const next = [newOrder, ...prev].slice(0, ORDER_HISTORY_LIMIT);
        saveOrders(next);
        return next;
      });
      saveQrOrder(newOrder);
      if (paid) {
        const method = details.paymentMethod || "Esp\xE8ces";
        const entry = {
          id: "K" + Date.now().toString().slice(-7),
          type: "in",
          label: "Encaissement " + newOrder.id + " (" + table + ")",
          amount: cartTotal,
          method,
          source: "comptoir",
          orderId: newOrder.id,
          sessionId: getOpenCashSession()?.id || null,
          time: (/* @__PURE__ */ new Date()).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
          date: (/* @__PURE__ */ new Date()).toISOString()
        };
        setCashEntries((prev) => {
          const next = [entry, ...prev].slice(0, 300);
          saveCashEntries(next);
          return next;
        });
        if (preferences.autoPrint) printReceiptAutomatically(newOrder);
      }
      setNotifications((prev) => [{
        id: "n-order-" + newOrder.id,
        type: "order",
        title: "Nouvelle commande comptoir " + newOrder.id,
        desc: (newOrder.customer?.name ? newOrder.customer.name + " \xB7 " : "") + newOrder.table + " \xB7 " + newOrder.items + " article" + (newOrder.items > 1 ? "s" : "") + " \xB7 " + formatEur(newOrder.total),
        time: "\xC0 l\u2019instant",
        read: false
      }, ...prev].slice(0, 30));
      if (preferences.notifyOrders) {
        playOrderSound();
        notifyDesktopOrder("Nouvelle commande comptoir " + newOrder.id, (newOrder.customer?.name ? newOrder.customer.name + " \xB7 " : "") + newOrder.table + " \xB7 " + formatEur(newOrder.total));
      }
      setCart([]);
      if (paid) {
        setPaymentConfirmation(newOrder);
        window.setTimeout(() => {
          setPaymentConfirmation((current) => current?.id === newOrder.id ? null : current);
        }, 2700);
      }
      if (!paid) {
        setCartOpenMobile(false);
        showToast("Commande " + newOrder.id + " enregistr\xE9e", "success", { title: "Commande enregistr\xE9e" });
        setRoute("commandes");
      }
      return { paid, order: newOrder };
    };
    const updateOrderStatus = (id, status, paymentMethod = "Esp\xE8ces") => {
      if (status === "paid" && !getOpenCashSession()) {
        showToast("Ouvrez une session de caisse avant d\u2019encaisser.", "warning", { title: "Caisse ferm\xE9e" });
        return false;
      }
      const order = orders.find((o) => o.id === id);
      if (!order) return false;
      const wasPaid = order.status === "paid";
      const updated = { ...order, status, updatedAt: (/* @__PURE__ */ new Date()).toISOString(), ...status === "paid" ? { paidAt: order.paidAt || (/* @__PURE__ */ new Date()).toISOString(), paymentMethod } : {} };
      const next = orders.map((o) => o.id === id ? updated : o);
      setOrders(next);
      saveOrders(next);
      if (loadQrOrders().some((o) => o.id === id)) {
        saveQrOrder(updated);
        try {
          const bc = new BroadcastChannel("restopilot-orders");
          bc.postMessage({ type: "qr-order-status", id, status });
          bc.close();
        } catch (e) {
          reportAppError("Diffusion temps r\xE9el du statut de commande impossible.", e);
        }
      }
      if (status === "paid") {
        const currentCash = loadCashEntries();
        const existingIndex = currentCash.findIndex((e) => e.orderId === id);
        if (existingIndex >= 0) {
          const cash = currentCash.map((entry, index) => index === existingIndex ? { ...entry, amount: Number(order.total) || 0, method: paymentMethod } : entry);
          saveCashEntries(cash);
          setCashEntries(cash);
        } else if (!wasPaid) {
          const entry = { id: "K" + Date.now().toString().slice(-7), type: "in", label: "Encaissement " + id + " (" + order.table + ")", amount: Number(order.total) || 0, method: paymentMethod, source: "commandes", orderId: id, sessionId: getOpenCashSession()?.id || null, time: (/* @__PURE__ */ new Date()).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }), date: (/* @__PURE__ */ new Date()).toISOString() };
          const cash = [entry, ...currentCash].slice(0, 300);
          saveCashEntries(cash);
          setCashEntries(cash);
        }
        if (!wasPaid && preferences.autoPrint) printReceiptAutomatically(updated);
      }
      return true;
    };
    const navTo = (id) => {
      setRoute(id);
      try {
        localStorage.setItem(ROUTE_KEY, id);
      } catch (e) {
        reportAppError("Sauvegarde de la route impossible.", e);
      }
      if (window.location.hash !== "#" + id) window.location.hash = id;
      window.scrollTo({ top: 0 });
    };
    (0, import_react3.useEffect)(() => {
      try {
        localStorage.setItem(ROUTE_KEY, route);
      } catch (e) {
        reportAppError("Synchronisation de la route impossible.", e);
      }
      if (window.location.hash !== "#" + route) window.location.hash = route;
    }, [route]);
    (0, import_react3.useEffect)(() => {
      const onHash = () => {
        const id = String(window.location.hash || "").replace(/^#/, "");
        if (id && isKnownRoute(id)) setRoute(id);
      };
      window.addEventListener("hashchange", onHash);
      return () => window.removeEventListener("hashchange", onHash);
    }, []);
    const requestNotifPermission = () => {
      if (notificationPermissionRequestRef.current) return notificationPermissionRequestRef.current;
      const pending = ensureDesktopNotificationsPermission().then((res) => {
        setNotifPermission(res);
        if (res === "granted") showToast("Notifications activ\xE9es pour le comptoir.", "success", { title: "Notifications" });
        else if (res === "denied") showToast("Notifications bloqu\xE9es dans le navigateur. Autorisez-les dans les r\xE9glages du site.", "danger", { title: "Notifications" });
        else if (res === "insecure") showToast("Ouvrez l\u2019application en HTTPS ou sur localhost pour recevoir les notifications Chrome.", "warning", { title: "Notifications" });
        else showToast("Notifications non disponibles sur ce navigateur.", "warning", { title: "Notifications" });
        return res;
      }).finally(() => {
        notificationPermissionRequestRef.current = null;
      });
      notificationPermissionRequestRef.current = pending;
      return pending;
    };
    const pageTitle = (NAV_ITEMS.find((n2) => n2.id === route) || {}).label || (route === "notifications" ? "Notifications" : "RestoPilot");
    return html`
    <div className=${"app " + (sidebarCollapsed ? "sidebar-is-collapsed" : "")}>
      <a className="skip-link" href="#main-content">Aller au contenu</a>

      <!-- Sidebar (desktop) -->
      <aside className=${"sidebar " + (sidebarCollapsed ? "is-collapsed" : "")} aria-label="Navigation principale">
        <div className="sidebar-top">
          <div className="brand" onClick=${() => navTo("dashboard")} role="button" tabIndex="0" onKeyDown=${(e) => e.key === "Enter" && navTo("dashboard")}>
            <div className="brand-mark"><${Icon2} icon=${Store} size=${22} stroke=${1.75} /></div>
            <div className="brand-name">
              <span className="brand-title">RestoPilot</span>
              <span className="brand-sub">${settings.restaurantName}</span>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Sections">
          <p className="nav-section-label">Principal</p>
          ${NAV_ITEMS.filter((n2) => ["dashboard", "caisse", "comptoir", "commandes", "tables", "menu"].includes(n2.id)).map((item) => html`
            <button
              key=${item.id}
              className=${"nav-item " + (route === item.id ? "is-active" : "")}
              onClick=${() => navTo(item.id)}
              aria-current=${route === item.id ? "page" : void 0}
              title=${sidebarCollapsed ? item.label : void 0}
            >
              <span className="nav-icon"><${Icon2} icon=${item.icon} size=${20} /></span>
              <span className="nav-label">${item.label}</span>
              ${item.id === "commandes" && newOrderCount > 0 ? html`<span className="nav-new-order-bell" aria-label=${newOrderCount + " nouvelle(s) commande(s)"}><${Icon2} icon=${Bell} size=${16} /></span>` : null}
              ${item.id === "commandes" && activeOrderCount > 0 ? html`<span className="nav-badge">${activeOrderCount}</span>` : null}
            </button>
          `)}
          <p className="nav-section-label">Gestion</p>
          ${NAV_ITEMS.filter((n2) => ["clients", "stocks", "rapports", "settings"].includes(n2.id)).map((item) => html`
            <button
              key=${item.id}
              className=${"nav-item " + (route === item.id ? "is-active" : "")}
              onClick=${() => navTo(item.id)}
              aria-current=${route === item.id ? "page" : void 0}
              title=${sidebarCollapsed ? item.label : void 0}
            >
              <span className="nav-icon"><${Icon2} icon=${item.icon} size=${20} /></span>
              <span className="nav-label">${item.label}</span>
            </button>
          `)}
        </nav>

        <div className="sidebar-foot">
          <button className="nav-item sidebar-collapse-btn" onClick=${() => setSidebarCollapsed((v) => !v)} aria-label=${sidebarCollapsed ? "Agrandir le menu" : "R\xE9duire le menu"}>
            <span className="nav-icon"><${Icon2} icon=${sidebarCollapsed ? ChevronRight : ChevronLeft} size=${20} /></span>
            <span className="nav-label">${sidebarCollapsed ? "Agrandir" : "R\xE9duire"}</span>
          </button>
          <div className="sidebar-user">
            <div className="avatar"><${Icon2} icon=${CircleUser} size=${22} /></div>
            <div className="sidebar-user-meta">
              <span className="sidebar-user-name">Équipe</span>
              <span className="sidebar-user-role">${settings.restaurantName || "Restaurant"}</span>
            </div>
          </div>
          <p className="sidebar-copy">© ${settings.restaurantName || "RestoPilot"}</p>
        </div>
      </aside>

      <!-- Mobile/Tablet drawer -->
      <div className=${"drawer-overlay " + (sidebarOpen ? "is-open" : "")} onClick=${() => setSidebarOpen(false)} aria-hidden=${!sidebarOpen}></div>
      <aside className=${"drawer " + (sidebarOpen ? "is-open" : "")} aria-label="Menu" aria-hidden=${!sidebarOpen}>
        <div className="drawer-head">
          <div className="brand">
            <div className="brand-mark"><${Icon2} icon=${Store} size=${22} /></div>
            <div className="brand-name">
              <span className="brand-title">RestoPilot</span>
              <span className="brand-sub">${settings.restaurantName}</span>
            </div>
          </div>
          <button className="icon-btn" onClick=${() => setSidebarOpen(false)} aria-label="Fermer le menu">
            <${Icon2} icon=${X} size=${22} />
          </button>
        </div>
        <nav className="drawer-nav">
          ${NAV_ITEMS.map((item) => html`
            <button
              key=${item.id}
              className=${"nav-item " + (route === item.id ? "is-active" : "")}
              onClick=${() => navTo(item.id)}
            >
              <span className="nav-icon"><${Icon2} icon=${item.icon} size=${20} /></span>
              <span className="nav-label">${item.label}</span>
              ${item.id === "commandes" && newOrderCount > 0 ? html`<span className="nav-new-order-bell" aria-label=${newOrderCount + " nouvelle(s) commande(s)"}><${Icon2} icon=${Bell} size=${16} /></span>` : null}
              ${item.id === "commandes" && activeOrderCount > 0 ? html`<span className="nav-badge">${activeOrderCount}</span>` : null}
            </button>
          `)}
        </nav>
        <div className="drawer-foot">
          <div className="sidebar-user">
            <div className="avatar"><${Icon2} icon=${CircleUser} size=${22} /></div>
            <div className="sidebar-user-meta">
              <span className="sidebar-user-name">Équipe</span>
              <span className="sidebar-user-role">${settings.restaurantName || "Restaurant"}</span>
            </div>
          </div>
          <p className="sidebar-copy">© ${settings.restaurantName || "RestoPilot"}</p>
        </div>
      </aside>

      <!-- Main -->
      <div className="main-wrap">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-btn mobile-menu-btn" onClick=${() => setSidebarOpen(true)} aria-label="Ouvrir le menu">
              <${Icon2} icon=${Menu} size=${22} />
            </button>
            <div className="topbar-title-wrap">
              <h1 className="topbar-title">${pageTitle}</h1>
              <p className="topbar-sub">
                <span className="live-dot"></span>
                <span>Synchro ${lastSync.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}</span>
              </p>
            </div>
          </div>
          <div className="topbar-right">
            <div className="notif-wrap">
              <button className="icon-btn notif-btn" onClick=${() => {
      setNotifOpen((v) => !v);
      if (!notifOpen) markAllRead();
    }} aria-label=${"Notifications" + (unreadCount ? ", " + unreadCount + " non lues" : "")} aria-expanded=${notifOpen}>
                <${Icon2} icon=${Bell} size=${22} />
                ${unreadCount > 0 ? html`<span className="badge-dot"></span>` : null}
              </button>
              ${notifOpen ? html`
                <div className="notif-popover" role="dialog" aria-label="Notifications">
                  <div className="notif-popover-head">
                    <div>
                      <p className="notif-popover-title">Notifications</p>
                      <p className="notif-popover-sub">${notifications.length} alerte${notifications.length > 1 ? "s" : ""}</p>
                    </div>
                    <button className="icon-btn" onClick=${() => setNotifOpen(false)} aria-label="Fermer les notifications">
                      <${Icon2} icon=${X} size={18} />
                    </button>
                  </div>
                  <div className="notif-popover-list">
                    ${notifications.length === 0 ? html`<div className="notif-empty">Aucune notification pour le moment.</div>` : notifications.slice(0, 8).map((n2) => html`
                          <div className=${"notif-item " + (n2.read ? "" : "is-unread")} key=${n2.id}>
                            <div className=${"notif-icon type-" + (n2.type || "system")}><${Icon2} icon=${n2.type === "order" ? ClipboardList : n2.type === "stock" ? Package : Bell} size=${16} /></div>
                            <div className="notif-body">
                              <p className="notif-title">${n2.title}</p>
                              <p className="notif-desc">${n2.desc}</p>
                            </div>
                            <span className="notif-time">${n2.time || ""}</span>
                          </div>
                        `)}
                  </div>
                  <div className="notif-popover-foot">
                    <button className="btn btn-ghost btn-sm" onClick=${() => {
      setNotifOpen(false);
      navTo("notifications");
    }}>
                      Voir toutes les notifications <${Icon2} icon=${ChevronRight} size=${16} />
                    </button>
                  </div>
                </div>
              ` : null}
            </div>
          </div>
        </header>

        <main id="main-content" className="main-content" key=${route + "-" + refreshKey}>
          ${route === "dashboard" && html`<${DashboardPage} orders=${orders} tables=${tables} settings=${settings} onRefresh=${() => refreshData("tableau de bord")} onNav=${navTo} />`}
          ${route === "caisse" && html`<${CaissePage}
              onRefresh=${() => refreshData("caisse")}
              orders=${orders}
              cashEntries=${cashEntries}
              setCashEntries=${setCashEntries}
              showToast=${showToast}
            />`}
          ${route === "comptoir" && html`<${ComptoirPage}
              onRefresh=${() => refreshData("comptoir")}
              showToast=${showToast}
              cart=${cart}
              addToCart=${addToCart}
              updateQty=${updateQty}
              clearCart=${clearCart}
              cartTotal=${cartTotal}
              cartCount=${cartCount}
              placeOrder=${placeOrder}
              tables=${tables}
              paymentConfirmation=${paymentConfirmation}
              cartOpenMobile=${cartOpenMobile}
              setCartOpenMobile=${setCartOpenMobile}
              catalogVersion=${catalogVersion}
            />`}
          ${route === "commandes" && html`<${OrdersPage} orders=${orders} setOrders=${setOrders} setCashEntries=${setCashEntries} updateOrderStatus=${updateOrderStatus} onRefresh=${() => refreshData("commandes")} showToast=${showToast} />`}
          ${route === "tables" && html`<${TablesPage} onRefresh=${() => refreshData("tables")} orders=${orders} tables=${tables} setTables=${setTables} showToast=${showToast} />`}
          ${route === "menu" && html`<${MenuPage} onRefresh=${() => refreshData("menu")} showToast=${showToast} />`}
          ${route === "clients" && html`<${ClientsPage} onRefresh=${() => refreshData("clients")} />`}
          ${route === "stocks" && html`<${StocksPage} onRefresh=${() => refreshData("stocks")} showToast=${showToast} />`}
          ${route === "rapports" && html`<${ReportsPage} orders=${orders} onRefresh=${() => refreshData("rapports")} />`}
          ${route === "settings" && html`<${SettingsPage} preferences=${preferences} setPreferences=${setPreferences} settings=${settings} setSettings=${setSettings} showToast=${showToast} notifPermission=${notifPermission} requestNotifPermission=${requestNotifPermission} />`}
          ${route === "notifications" && html`<${NotificationsPage} notifications=${notifications} onRefresh=${() => refreshData("notifications")} />`}
        </main>
      </div>

      <!-- Mobile bottom nav -->
      <nav className="bottom-nav" aria-label="Navigation mobile">
        ${MOBILE_NAV.map((id) => {
      const item = NAV_ITEMS.find((n2) => n2.id === id);
      const active = route === id;
      const badge = id === "commandes" ? activeOrderCount : 0;
      return html`
            <button
              key=${id}
              className=${"bottom-nav-item " + (active ? "is-active" : "")}
              onClick=${() => navTo(id)}
              aria-current=${active ? "page" : void 0}
              aria-label=${item.label}
            >
              <span className="bottom-nav-icon">
                <${Icon2} icon=${item.icon} size=${22} stroke=${active ? 2 : 1.75} />
                ${badge > 0 ? html`<span className="bottom-nav-badge">${badge}</span>` : null}
              </span>
              <span className="bottom-nav-label">${item.label}</span>
            </button>
          `;
    })}
      </nav>

      <!-- Order alert (plein écran) -->
      ${orderAlert ? html`
        <div className="order-alert-overlay" role="dialog" aria-modal="true" aria-label="Nouvelle commande" onClick=${() => setOrderAlert(null)}>
          <div className="order-alert-card" onClick=${(e) => e.stopPropagation()}>
            <div className="order-alert-glow" aria-hidden="true"></div>
            <div className="order-alert-top">
              <span className="order-alert-badge">
                <span className="order-alert-badge-dot"></span>
                ${orderAlert.edited ? "Commande modifi\xE9e" : "Nouvelle commande"}
              </span>
              <button className="icon-btn order-alert-close" onClick=${() => setOrderAlert(null)} aria-label="Fermer l’alerte">
                <${Icon2} icon=${X} size=${20} />
              </button>
            </div>
            <div className="order-alert-icon-wrap" aria-hidden="true">
              <span className="order-alert-pulse"></span>
              <span className="order-alert-pulse delay"></span>
              <div className="order-alert-icon">
                <${Icon2} icon=${ClipboardList} size=${34} stroke=${1.8} />
              </div>
            </div>
            <p className="order-alert-kicker">${settings.restaurantName || "RestoPilot"}</p>
            <h2 className="order-alert-title">${orderAlert.table}</h2>
            <p className="order-alert-detail">${orderAlert.detail}</p>
            <div className="order-alert-meta">
              <span className="order-alert-meta-pill"><${Icon2} icon=${Clock} size=${15} /> ${orderAlert.time}</span>
              <span className="order-alert-meta-pill strong">${orderAlert.total}</span>
            </div>
            <div className="order-alert-actions">
              <button className="btn btn-primary order-alert-primary" onClick=${() => {
      setOrderAlert(null);
      navTo("commandes");
    }}>
                <${Icon2} icon=${ClipboardList} size=${18} />
                <span>Voir la commande</span>
              </button>
              <button className="btn btn-secondary" onClick=${() => setOrderAlert(null)}>Fermer</button>
            </div>
          </div>
        </div>
      ` : null}

      <!-- Toast -->
      <div className=${"toast-wrap" + (toast?.prominent ? " is-prominent" : "")} aria-live="polite" aria-atomic="true">
        ${toast ? html`
          <div className=${"toast toast-" + toast.tone + (toast.title ? " has-title" : "") + (toast.prominent ? " is-prominent" : "")} key=${toast.id} role="status">
            <span className=${"toast-icon-wrap tone-" + toast.tone} aria-hidden="true">
              <span className="toast-icon-ring"></span>
              <${Icon2} icon=${toast.icon || (toast.tone === "success" ? CircleCheck : toast.tone === "danger" ? CircleAlert : toast.tone === "warning" ? CircleAlert : Bell)} size=${toast.prominent ? 28 : 18} />
            </span>
            <span className="toast-content">
              ${toast.title ? html`<span className="toast-title">${toast.title}</span>` : null}
              <span className="toast-msg">${toast.msg}</span>
            </span>
          </div>
        ` : null}
      </div>
    </div>
  `;
  }
  function DashboardPage({ orders, tables = TABLES, onRefresh, onNav, settings }) {
    const unpaidOrders = orders.filter((o) => o.status !== "paid" && o.status !== "cancelled");
    const unpaidTotal = unpaidOrders.reduce((s, o) => s + (Number(o.total) || 0), 0);
    const todayKey = (/* @__PURE__ */ new Date()).toDateString();
    const paidToday = orders.filter((o) => o.status === "paid" && new Date(o.paidAt || o.createdAt || Date.now()).toDateString() === todayKey);
    const salesToday = paidToday.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
    const unpaidByTableMap = {};
    const knownTableNames = new Set((tables || []).map((t2) => String(t2.name || "").trim().toLowerCase()));
    unpaidOrders.forEach((o) => {
      const key = String(o.table || "").trim();
      if (!knownTableNames.has(key.toLowerCase())) return;
      if (!unpaidByTableMap[key]) unpaidByTableMap[key] = { table: key, total: 0, count: 0 };
      unpaidByTableMap[key].total += Number(o.total) || 0;
      unpaidByTableMap[key].count += 1;
    });
    const unpaidTables = Object.values(unpaidByTableMap).sort((a, b) => b.total - a.total);
    const stats = [
      { label: "Ventes du jour", value: formatEur(salesToday), note: paidToday.length + " encaiss\xE9e" + (paidToday.length > 1 ? "s" : ""), trend: "neutral", icon: CircleDollarSign, tone: "brand", to: "caisse" },
      { label: "Commandes", value: String(orders.length), note: orders.filter((o) => o.status === "new").length + " nouvelles", trend: "up", icon: ClipboardList, tone: "accent", to: "commandes" },
      { label: "Paiements non encaiss\xE9s", value: formatEur(unpaidTotal), note: unpaidOrders.length + " commande" + (unpaidOrders.length > 1 ? "s" : ""), trend: unpaidOrders.length > 0 ? "down" : "neutral", icon: Wallet, tone: "warn", to: "commandes" },
      { label: "Tables \xE0 encaisser", value: String(unpaidTables.length), note: "paiement en attente", trend: unpaidTables.length > 0 ? "down" : "neutral", icon: Table2, tone: "danger", to: "tables" }
    ];
    return html`
    <${PullToRefresh} onRefresh=${onRefresh} className="page-scroll">
      <div className="page">
        <${SectionHeader}
          title="Vue d’ensemble"
          subtitle=${"Vue d\u2019ensemble de " + (settings && settings.restaurantName || "votre restaurant") + "."}
          action=${html`
            <button className="btn btn-primary" onClick=${() => onNav("comptoir")}>
              <${Icon2} icon=${Plus} size=${18} />
              <span>Nouvelle vente</span>
            </button>
          `}
        />

        <div className="stats-grid">
          ${stats.map((s) => html`
            <button type="button" className="stat-card stat-card-clickable" key=${s.label} onClick=${() => s.to && onNav(s.to)}>
              <div className="stat-top">
                <div className=${"stat-icon tone-" + s.tone}>
                  <${Icon2} icon=${s.icon} size=${20} />
                </div>
                <span className=${"stat-trend " + s.trend}>
                  <${Icon2} icon=${s.trend === "down" ? ArrowDownRight : ArrowUpRight} size=${14} />
                  ${s.note}
                </span>
              </div>
              <div className="stat-value">${s.value}</div>
              <div className="stat-label">${s.label}</div>
            </button>
          `)}
        </div>

        <div className="dashboard-grid">
          <div className="panel">
            <div className="panel-head">
              <div>
                <h3 className="panel-title">Tables avec paiement non perçu</h3>
                <p className="panel-sub">Tables ayant des commandes non encaissées</p>
              </div>
              <button className="btn btn-ghost btn-sm" onClick=${() => onNav("tables")}>
                Voir tables <${Icon2} icon=${ChevronRight} size=${16} />
              </button>
            </div>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Table</th>
                    <th>Commandes</th>
                    <th>Montant à encaisser</th>
                    <th>Statut</th>
                  </tr>
                </thead>
                <tbody>
                  ${unpaidTables.map((t2) => html`
                    <tr key=${t2.table}>
                      <td className="cell-main">${t2.table}</td>
                      <td>${t2.count} commande${t2.count > 1 ? "s" : ""}</td>
                      <td className="cell-main">${formatEur(t2.total)}</td>
                      <td><span className="pill pill-warn"><span className="status-dot"></span>Non encaissé</span></td>
                    </tr>
                  `)}
                </tbody>
              </table>
            </div>
            ${unpaidTables.length === 0 ? html`<div className="empty-inline-pad"><${EmptyState} icon=${CircleCheck} title="Aucun paiement en attente" text="Toutes les tables sont à jour." /></div>` : null}
          </div>

          <div className="panel">
            <div className="panel-head">
              <div>
                <h3 className="panel-title">Activité du service</h3>
                <p className="panel-sub">Aperçu rapide</p>
              </div>
            </div>
            <div className="activity-list">
              <div className="activity-item">
                <span className="activity-icon tone-warn"><${Icon2} icon=${ChefHat} size=${18} /></span>
                <div className="activity-body">
                  <p className="activity-title">${orders.filter(isActiveOrder).length} commande(s) en cours</p>
                  <p className="activity-meta">Cuisine / nouvelles commandes</p>
                </div>
              </div>
              <div className="activity-item">
                <span className="activity-icon tone-danger"><${Icon2} icon=${Wallet} size=${18} /></span>
                <div className="activity-body">
                  <p className="activity-title">${formatEur(unpaidTotal)} non encaissé</p>
                  <p className="activity-meta">${unpaidOrders.length} commande(s) en attente de paiement</p>
                </div>
                <button className="btn btn-ghost btn-sm" onClick=${() => onNav("commandes")}>Voir</button>
              </div>
              <div className="activity-item">
                <span className="activity-icon tone-brand"><${Icon2} icon=${QrCode} size=${18} /></span>
                <div className="activity-body">
                  <p className="activity-title">Menu QR actif</p>
                  <p className="activity-meta">${tables.length} tables configurées</p>
                </div>
                <button className="btn btn-ghost btn-sm" onClick=${() => onNav("tables")}>Voir tables</button>
              </div>
            </div>
          </div>
        </div>

        <div className="panel" style=${{ marginTop: "20px" }}>
          <div className="panel-head">
            <div>
              <h3 className="panel-title">Commandes avec paiement non encaissé</h3>
              <p className="panel-sub">À encaisser au comptoir</p>
            </div>
            <button className="btn btn-ghost btn-sm" onClick=${() => onNav("commandes")}>
              Voir tout <${Icon2} icon=${ChevronRight} size=${16} />
            </button>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Commande</th>
                  <th>Client / Table</th>
                  <th className="hide-mobile">Articles</th>
                  <th>Total</th>
                  <th>Statut</th>
                  <th>Paiement</th>
                </tr>
              </thead>
              <tbody>
                ${unpaidOrders.slice(0, 8).map((o) => {
      const st = statusInfo(o.status);
      return html`
                    <tr key=${o.id}>
                      <td>
                        <div className="cell-main">${o.id}</div>
                        <div className="cell-sub">${o.time}</div>
                      </td>
                      <td>
                        <div className="cell-main">${o.table}</div>
                        <div className="cell-sub">${o.customer?.name ? o.customer.name + " \xB7 " : ""}${o.channel}</div>
                      </td>
                      <td className="hide-mobile">${o.items} art.</td>
                      <td className="cell-main">${formatEur(o.total)}</td>
                      <td>
                        <span className=${"pill " + st.pill}>
                          <span className="status-dot"></span>${st.label}
                        </span>
                      </td>
                      <td><span className="pill pill-warn"><span className="status-dot"></span>Non encaissé</span></td>
                    </tr>
                  `;
    })}
              </tbody>
            </table>
          </div>
          ${unpaidOrders.length === 0 ? html`<div className="empty-inline-pad"><${EmptyState} icon=${CircleCheck} title="Tout est encaissé" text="Aucune commande en attente de paiement." /></div>` : null}
        </div>
      </div>
    <//>
  `;
  }
  function CaissePage({ onRefresh, orders, cashEntries, setCashEntries, showToast }) {
    const [type, setType] = (0, import_react3.useState)("in");
    const [label, setLabel] = (0, import_react3.useState)("");
    const [amount, setAmount] = (0, import_react3.useState)("");
    const [method, setMethod] = (0, import_react3.useState)("Esp\xE8ces");
    const [sessions, setSessions] = (0, import_react3.useState)(() => loadCashSessions());
    const [openingAmount, setOpeningAmount] = (0, import_react3.useState)("");
    const [counted, setCounted] = (0, import_react3.useState)({ Esp\u00E8ces: "", Carte: "", Mobile: "", Virement: "" });
    (0, import_react3.useEffect)(() => {
      const syncSessions = (event) => {
        if (event.key === CASH_SESSIONS_KEY) setSessions(loadCashSessions());
      };
      window.addEventListener("storage", syncSessions);
      return () => window.removeEventListener("storage", syncSessions);
    }, []);
    const activeSession = sessions.find((session) => session.status === "open") || null;
    const methods = ["Esp\xE8ces", "Carte", "Mobile", "Virement"];
    const paidOrders = orders.filter((o) => o.status === "paid");
    const unpaidTotal = orders.filter((o) => o.status !== "paid" && o.status !== "cancelled").reduce((s, o) => s + (Number(o.total) || 0), 0);
    const activeEntries = activeSession ? cashEntries.filter((entry) => entry.sessionId === activeSession.id) : [];
    const visibleEntries = (activeSession ? activeEntries : cashEntries).slice(0, 12);
    const outsideSessionCount = activeSession ? cashEntries.filter((entry) => entry.sessionId !== activeSession.id).length : 0;
    const parseAmount = (value) => {
      const parsed = Number(String(value ?? "").trim().replace(",", "."));
      return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
    };
    const expectedByMethod = Object.fromEntries(methods.map((paymentMethod) => {
      const methodEntries = activeEntries.filter((entry) => (entry.method || "Esp\xE8ces") === paymentMethod);
      const incoming = methodEntries.filter((entry) => entry.type === "in").reduce((sum, entry) => sum + (Number(entry.amount) || 0), 0);
      const outgoing = methodEntries.filter((entry) => entry.type === "out").reduce((sum, entry) => sum + (Number(entry.amount) || 0), 0);
      return [paymentMethod, (paymentMethod === "Esp\xE8ces" ? Number(activeSession?.openingFloat) || 0 : 0) + incoming - outgoing];
    }));
    const expectedTotal = methods.reduce((sum, paymentMethod) => sum + expectedByMethod[paymentMethod], 0);
    const sessionIns = activeEntries.filter((entry) => entry.type === "in").reduce((sum, entry) => sum + (Number(entry.amount) || 0), 0);
    const sessionOuts = activeEntries.filter((entry) => entry.type === "out").reduce((sum, entry) => sum + (Number(entry.amount) || 0), 0);
    const persistSessions = (next) => {
      setSessions(next);
      saveCashSessions(next);
    };
    const openSession = (e) => {
      e.preventDefault();
      const openingFloat = parseAmount(openingAmount);
      if (openingAmount.trim() && !Number.isFinite(Number(openingAmount.replace(",", ".")))) {
        showToast("Saisissez un montant de fond de caisse valide.", "danger", { title: "Ouverture de caisse" });
        return;
      }
      const now = /* @__PURE__ */ new Date();
      const session = { id: "S" + now.getTime(), status: "open", openedAt: now.toISOString(), openingFloat };
      persistSessions([session, ...sessions].slice(0, 100));
      setOpeningAmount("");
      setCounted({ Esp\u00E8ces: "", Carte: "", Mobile: "", Virement: "" });
      showToast("Session de caisse ouverte.", "success", { title: "Caisse ouverte" });
    };
    const closeSession = (e) => {
      e.preventDefault();
      if (!activeSession) return;
      const invalidCount = methods.some((paymentMethod) => counted[paymentMethod] === "" || !Number.isFinite(Number(String(counted[paymentMethod]).replace(",", "."))) || Number(String(counted[paymentMethod]).replace(",", ".")) < 0);
      if (invalidCount) {
        showToast("Saisissez le montant compt\xE9 pour chaque mode de paiement.", "danger", { title: "Cl\xF4ture incompl\xE8te" });
        return;
      }
      const closingCounts = Object.fromEntries(methods.map((paymentMethod) => [paymentMethod, parseAmount(counted[paymentMethod])]));
      const variance = Object.fromEntries(methods.map((paymentMethod) => [paymentMethod, closingCounts[paymentMethod] - expectedByMethod[paymentMethod]]));
      const closedAt = (/* @__PURE__ */ new Date()).toISOString();
      const updated = { ...activeSession, status: "closed", closedAt, expectedByMethod, closingCounts, variance };
      persistSessions(sessions.map((session) => session.id === activeSession.id ? updated : session));
      showToast("Cl\xF4ture enregistr\xE9e. \xC9cart total : " + formatEur(methods.reduce((sum, paymentMethod) => sum + variance[paymentMethod], 0)) + ".", "success", { title: "Caisse cl\xF4tur\xE9e" });
    };
    const addEntry = (e) => {
      e.preventDefault();
      const amt = Number(String(amount).replace(",", "."));
      if (!activeSession) {
        showToast("Ouvrez une session avant d\u2019enregistrer une op\xE9ration.", "warning", { title: "Caisse ferm\xE9e" });
        return;
      }
      if (!label.trim() || !(amt > 0)) {
        showToast("Montant ou libell\xE9 invalide.", "danger", { title: "Validation" });
        return;
      }
      const entry = {
        id: "K" + Date.now().toString().slice(-7),
        type,
        label: label.trim(),
        amount: amt,
        method,
        source: "manuel",
        sessionId: activeSession.id,
        time: (/* @__PURE__ */ new Date()).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
        date: (/* @__PURE__ */ new Date()).toISOString()
      };
      const next = [entry, ...cashEntries].slice(0, 300);
      setCashEntries(next);
      saveCashEntries(next);
      setLabel("");
      setAmount("");
      showToast(type === "in" ? "Entr\xE9e enregistr\xE9e" : "Sortie enregistr\xE9e", "success", { title: "Caisse mise \xE0 jour" });
    };
    return html`
    <${PullToRefresh} onRefresh=${onRefresh} className="page-scroll">
      <div className="page">
        <${SectionHeader}
          title="Caisse"
          subtitle="Ouverture, suivi des paiements et clôture avec contrôle des écarts."
        />

        <section className="panel cash-session-panel">
          <div className="panel-head cash-session-head">
            <div>
              <h3 className="panel-title">${activeSession ? "Session en cours" : "Caisse ferm\xE9e"}</h3>
              <p className="panel-sub">${activeSession ? "Ouverte le " + new Date(activeSession.openedAt).toLocaleString("fr-FR") : "Ouvrez une session avant d\u2019enregistrer les op\xE9rations de caisse."}</p>
            </div>
            ${activeSession ? html`<span className="pill pill-success"><span className="status-dot"></span>Ouverte</span>` : html`<span className="pill pill-muted"><span className="status-dot"></span>Fermée</span>`}
          </div>
          ${activeSession ? html`
            <${import_react3.default.Fragment}>
            ${outsideSessionCount ? html`<div className="cash-session-warning"><${Icon2} icon=${Info} size=${16} /><span>${outsideSessionCount} opération(s) ancienne(s) ou hors session ne sont pas incluses dans ce comptage.</span></div>` : null}
            <div className="cash-session-summary">
              <div><span>Fond de caisse</span><strong>${formatEur(activeSession.openingFloat || 0)}</strong></div>
              <div><span>Entrées session</span><strong>${formatEur(sessionIns)}</strong></div>
              <div><span>Sorties session</span><strong>${formatEur(sessionOuts)}</strong></div>
              <div><span>Solde attendu</span><strong>${formatEur(expectedTotal)}</strong></div>
            </div>
            <div className="cash-method-summary">
              ${methods.map((paymentMethod) => html`<div key=${paymentMethod}><span>${paymentMethod}</span><strong>${formatEur(expectedByMethod[paymentMethod])}</strong></div>`)}
            </div>
            <form className="cash-close-form" onSubmit=${closeSession}>
              <div className="cash-close-head">
                <div><h4>Clôturer la caisse</h4><p>Comptez chaque mode. Pour les espèces, incluez le fond de caisse.</p></div>
              </div>
              <div className="cash-count-grid">
                ${methods.map((paymentMethod) => {
      const actual = parseAmount(counted[paymentMethod]);
      const variance = actual - expectedByMethod[paymentMethod];
      return html`<label className="field" key=${paymentMethod}>
                    <span className="field-label">${paymentMethod} · attendu ${formatEur(expectedByMethod[paymentMethod])}</span>
                    <input className="input" type="text" inputMode="decimal" placeholder="Montant compté" value=${counted[paymentMethod]} onInput=${(event) => setCounted((prev) => ({ ...prev, [paymentMethod]: event.target.value }))} />
                    ${counted[paymentMethod] !== "" ? html`<span className=${"cash-variance " + (Math.abs(variance) < 5e-3 ? "is-even" : variance < 0 ? "is-short" : "is-over")}>Écart : ${variance > 0 ? "+" : ""}${formatEur(variance)}</span>` : null}
                  </label>`;
    })}
              </div>
              <div className="form-actions"><button className="btn btn-primary" type="submit"><${Icon2} icon=${Check} size=${18} /><span>Valider la clôture</span></button></div>
            </form>
            <//>
          ` : html`
            <form className="cash-open-form" onSubmit=${openSession}>
              <label className="field" htmlFor="cash-opening-float"><span className="field-label">Fond de caisse initial en espèces</span><input className="input" id="cash-opening-float" type="text" inputMode="decimal" placeholder="0,00" value=${openingAmount} onInput=${(event) => setOpeningAmount(event.target.value)} /><span className="field-hint">Laissez à 0 si vous n’avez pas de fond de caisse.</span></label>
              <button className="btn btn-primary" type="submit"><${Icon2} icon=${Wallet} size=${18} /><span>Ouvrir la caisse</span></button>
            </form>
          `}
        </section>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-top"><div className="stat-icon tone-success"><${Icon2} icon=${ArrowUpRight} size=${20} /></div><span className="stat-trend up">Session</span></div>
            <div className="stat-value">${formatEur(sessionIns)}</div>
            <div className="stat-label">Entrées depuis l’ouverture</div>
          </div>
          <div className="stat-card">
            <div className="stat-top"><div className="stat-icon tone-danger"><${Icon2} icon=${ArrowDownRight} size=${20} /></div><span className="stat-trend down">Sorties</span></div>
            <div className="stat-value">${formatEur(sessionOuts)}</div>
            <div className="stat-label">Sorties depuis l’ouverture</div>
          </div>
          <div className="stat-card">
            <div className="stat-top"><div className="stat-icon tone-brand"><${Icon2} icon=${Wallet} size=${20} /></div><span className="stat-trend ${expectedTotal >= 0 ? "up" : "down"}">Attendu</span></div>
            <div className="stat-value">${formatEur(expectedTotal)}</div>
            <div className="stat-label">Solde attendu tous modes</div>
          </div>
          <div className="stat-card">
            <div className="stat-top"><div className="stat-icon tone-warn"><${Icon2} icon=${Clock} size=${20} /></div><span className="stat-trend neutral">En attente</span></div>
            <div className="stat-value">${formatEur(unpaidTotal)}</div>
            <div className="stat-label">Paiements non encaissés</div>
          </div>
        </div>

        <div className="caisse-admin-grid">
          <div className="panel">
            <div className="panel-head">
              <div>
                <h3 className="panel-title">Nouvelle opération</h3>
                <p className="panel-sub">${activeSession ? "Enregistrer une entr\xE9e ou une sortie de cette session." : "Ouvrez d\u2019abord une session de caisse."}</p>
              </div>
            </div>
            <div className="panel-body">
              <form onSubmit=${addEntry}>
                <div className="field">
                  <label className="field-label">Type d’opération</label>
                  <div className="segmented">
                    <button type="button" className=${type === "in" ? "is-active" : ""} onClick=${() => setType("in")}><${Icon2} icon=${ArrowUpRight} size=${16} /><span>Entrée</span></button>
                    <button type="button" className=${type === "out" ? "is-active" : ""} onClick=${() => setType("out")}><${Icon2} icon=${ArrowDownRight} size=${16} /><span>Sortie</span></button>
                  </div>
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="cash-label">Libellé</label>
                  <input className="input" id="cash-label" type="text" placeholder=${type === "in" ? "Ex. Encaissement compl\xE9mentaire" : "Ex. Achat fournitures"} value=${label} onInput=${(e) => setLabel(e.target.value)} disabled=${!activeSession} />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="cash-amount">Montant (${getCurrencyMeta().symbol})</label>
                  <input className="input" id="cash-amount" type="text" inputMode="decimal" placeholder="0,00" value=${amount} onInput=${(e) => setAmount(e.target.value)} disabled=${!activeSession} />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="cash-method">Mode</label>
                  <select className="input" id="cash-method" value=${method} onChange=${(e) => setMethod(e.target.value)} disabled=${!activeSession}>
                    <option>Espèces</option>
                    <option>Carte</option>
                    <option>Mobile</option>
                    <option>Virement</option>
                  </select>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary" type="submit" disabled=${!activeSession}><${Icon2} icon=${Check} size=${18} /><span>Enregistrer l’opération</span></button>
                </div>
              </form>
            </div>
          </div>

          <div className="panel">
            <div className="panel-head cash-activity-head">
              <div>
                <h3 className="panel-title">Activités de caisse</h3>
                <p className="panel-sub">Opérations récentes${activeSession ? " de la session" : ""}</p>
              </div>
              <button className="btn btn-secondary btn-sm" type="button" onClick=${() => exportCashEntriesCsv(cashEntries)} disabled=${cashEntries.length === 0}><${Icon2} icon=${Download} size=${16} /><span>Exporter CSV</span></button>
            </div>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Heure</th>
                    <th>Libellé</th>
                    <th>Mode</th>
                    <th>Montant</th>
                  </tr>
                </thead>
                <tbody>
                  ${visibleEntries.map((e) => html`
                    <tr key=${e.id}>
                      <td className="cell-sub">${e.time || ""}</td>
                      <td>
                        <div className="cell-main">${e.label || e.note || "Op\xE9ration de caisse"}</div>
                        <div className="cell-sub">${e.type === "in" ? "Entr\xE9e" : "Sortie"}${e.source === "comptoir" ? " \xB7 Comptoir" : e.source === "commandes" ? " \xB7 Commande" : e.source === "manuel" ? " \xB7 Manuel" : e.source === "remboursement" ? " \xB7 Remboursement" : ""}${e.sessionId ? "" : " \xB7 Hors session"}</div>
                      </td>
                      <td>${e.method || "\u2014"}</td>
                      <td className=${"cell-main " + (e.type === "in" ? "amount-in" : "amount-out")}>${e.type === "in" ? "+" : "-"} ${formatEur(Number(e.amount) || 0)}</td>
                    </tr>
                  `)}
                </tbody>
              </table>
            </div>
            ${visibleEntries.length === 0 ? html`<div className="empty-inline-pad"><${EmptyState} icon=${Wallet} title="Aucune activité" text="Les entrées et sorties de caisse apparaîtront ici." /></div>` : null}
          </div>
        </div>

        <section className="panel cash-session-history">
          <div className="panel-head"><div><h3 className="panel-title">Historique des sessions</h3><p className="panel-sub">Comptages et écarts des dernières clôtures.</p></div></div>
          <div className="table-wrap"><table className="data-table"><thead><tr><th>Ouverture</th><th>Clôture</th><th>Solde attendu</th><th>Montant compté</th><th>Écart</th></tr></thead><tbody>
            ${sessions.filter((session) => session.status === "closed").slice(0, 8).map((session) => {
      const totalExpected = methods.reduce((sum, paymentMethod) => sum + (Number(session.expectedByMethod?.[paymentMethod]) || 0), 0);
      const totalCounted = methods.reduce((sum, paymentMethod) => sum + (Number(session.closingCounts?.[paymentMethod]) || 0), 0);
      const totalVariance = methods.reduce((sum, paymentMethod) => sum + (Number(session.variance?.[paymentMethod]) || 0), 0);
      return html`<tr key=${session.id}><td>${new Date(session.openedAt).toLocaleString("fr-FR")}</td><td>${session.closedAt ? new Date(session.closedAt).toLocaleString("fr-FR") : "\u2014"}</td><td>${formatEur(totalExpected)}</td><td>${formatEur(totalCounted)}</td><td className=${"cell-main " + (Math.abs(totalVariance) < 5e-3 ? "amount-in" : "amount-out")}>${totalVariance > 0 ? "+" : ""}${formatEur(totalVariance)}</td></tr>`;
    })}
          </tbody></table></div>
          ${sessions.every((session) => session.status !== "closed") ? html`<div className="empty-inline-pad"><${EmptyState} icon=${Clock} title="Aucune clôture" text="Les sessions clôturées apparaîtront ici." /></div>` : null}
        </section>

        <div className="panel" style=${{ marginTop: "20px" }}>
          <div className="panel-head">
            <div>
              <h3 className="panel-title">Commandes payées (encaissées)</h3>
              <p className="panel-sub">Référence des paiements reçus</p>
            </div>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Commande</th><th>Table / Client</th><th>Canal</th><th>Total</th></tr></thead>
              <tbody>
                ${paidOrders.slice(0, 8).map((o) => html`
                  <tr key=${o.id}>
                    <td className="cell-main">${o.id}</td>
                    <td>${o.table}${o.customer?.name ? " \xB7 " + o.customer.name : ""}</td>
                    <td>${o.channel || "\u2014"}</td>
                    <td className="cell-main">${formatEur(o.total)}</td>
                  </tr>
                `)}
              </tbody>
            </table>
          </div>
          ${paidOrders.length === 0 ? html`<div className="empty-inline-pad"><${EmptyState} icon=${CircleCheck} title="Aucun encaissement" text="Les commandes payées apparaîtront ici." /></div>` : null}
        </div>
      </div>
    <//>
  `;
  }
  function ComptoirPage({ onRefresh, cart, addToCart, updateQty, clearCart, cartTotal, cartCount, placeOrder, paymentConfirmation, cartOpenMobile, setCartOpenMobile, tables = TABLES, showToast = () => {
  }, catalogVersion = 0 }) {
    const [cat, setCat] = (0, import_react3.useState)("all");
    const [q, setQ] = (0, import_react3.useState)("");
    const [products, setProducts] = (0, import_react3.useState)(() => loadProducts());
    const menuCategories = loadMenuCategories(products);
    const [editingProduct, setEditingProduct] = (0, import_react3.useState)(null);
    const [editName, setEditName] = (0, import_react3.useState)("");
    const [editPrice, setEditPrice] = (0, import_react3.useState)("");
    const [editStock, setEditStock] = (0, import_react3.useState)("");
    (0, import_react3.useEffect)(() => {
      if (!catalogVersion) return;
      setProducts(loadProducts());
    }, [catalogVersion]);
    (0, import_react3.useEffect)(() => {
      const onStorage = (e) => {
        if (e.key !== PRODUCTS_KEY) return;
        const next = loadProducts();
        PRODUCTS = next;
        setProducts(next);
      };
      window.addEventListener("storage", onStorage);
      return () => window.removeEventListener("storage", onStorage);
    }, []);
    const filtered = (0, import_react3.useMemo)(() => products.filter((p) => {
      const okCat = cat === "all" || p.cat === cat;
      const okQ = p.name.toLowerCase().includes(q.toLowerCase());
      return okCat && okQ;
    }), [cat, q, products]);
    const openEditProduct = (p, e) => {
      e.preventDefault();
      e.stopPropagation();
      setEditingProduct(p);
      setEditName(p.name);
      setEditPrice(String(p.price));
      setEditStock(String(p.stock ?? 0));
    };
    const saveProduct = (e) => {
      e.preventDefault();
      if (!editingProduct) return;
      const name = editName.trim();
      const price = Number(editPrice);
      const stock = Math.max(0, Math.floor(Number(editStock) || 0));
      if (!name || !Number.isFinite(price) || price < 0) {
        showToast("V\xE9rifiez le nom et le prix du produit.", "danger", { title: "Validation" });
        return;
      }
      setProducts((prev) => {
        const next = prev.map((p) => p.id === editingProduct.id ? { ...p, name, price, stock } : p);
        saveProducts(next);
        PRODUCTS = next;
        return next;
      });
      setEditingProduct(null);
      showToast("Produit mis \xE0 jour.", "success", { title: "Validation" });
    };
    const deleteProduct = () => {
      if (!editingProduct) return;
      if (!window.confirm("Supprimer le produit \xAB " + editingProduct.name + " \xBB ?")) return;
      const id = editingProduct.id;
      setProducts((prev) => {
        const next = prev.filter((p) => p.id !== id);
        saveProducts(next);
        PRODUCTS = next;
        return next;
      });
      setEditingProduct(null);
      showToast("Produit supprim\xE9.", "success", { title: "Validation" });
    };
    return html`
    <div className="caisse-layout">
      <div className="caisse-products">
        <${PullToRefresh} onRefresh=${onRefresh} className="page-scroll">
          <div className="page">
            <div className="caisse-products-head comptoir-head-row">
              <div>
                <h2 className="section-title">Comptoir</h2>
                <p className="section-subtitle">Prise de commande comptoir : vente client ou vente table.</p>
              </div>
            </div>

            <div className="caisse-toolbar">
              <div className="input-wrap caisse-search">
                <span className="input-icon"><${Icon2} icon=${Search} size=${18} /></span>
                <input
                  className="input has-icon"
                  type="search"
                  placeholder="Rechercher un produit…"
                  value=${q}
                  onInput=${(e) => setQ(e.target.value)}
                  aria-label="Rechercher un produit"
                />
              </div>
            </div>

            <div className="category-chips" role="tablist" aria-label="Catégories">
              ${menuCategories.map((c) => html`
                <button
                  key=${c.id}
                  role="tab"
                  aria-selected=${cat === c.id}
                  className=${"chip " + (cat === c.id ? "is-active" : "")}
                  onClick=${() => setCat(c.id)}
                >
                  <${Icon2} icon=${c.icon} size=${16} />
                  <span>${c.label}</span>
                </button>
              `)}
            </div>

            <div className="products-grid">
              ${filtered.map((p) => html`
                <div className="product-card product-card-editable" key=${p.id} role="button" tabIndex="0" onClick=${(e) => openEditProduct(p, e)} onKeyDown=${(e) => {
      if (e.key === "Enter" || e.key === " ") openEditProduct(p, e);
    }} aria-label=${"Modifier " + p.name}>
                  <div className="product-visual" style=${{ background: p.color }}>
                    <span className="product-emoji" aria-hidden="true">${p.emoji}</span>
                  </div>
                  <div className="product-body">
                    <div className="product-top">
                      <span className="product-name">${p.name}</span>
                      <span className="product-price">${formatEur(p.price)}</span>
                    </div>
                    <div className="product-meta">
                      <span className="product-cat">${menuCategories.find((c) => c.id === p.cat)?.label || ""}</span>
                      <span className=${"product-stock " + (p.stock <= 10 ? "is-low" : "")}>${p.stock > 0 ? p.stock + " en stock" : "Indisponible"}</span>
                    </div>
                  </div>
                  <button type="button" className="product-add" disabled=${Number(p.stock) <= 0} aria-label=${"Ajouter " + p.name + " au panier"} onClick=${(e) => {
      e.stopPropagation();
      addToCart(p);
    }}>
                    <${Icon2} icon=${Plus} size=${16} />
                  </button>
                </div>
              `)}
              ${filtered.length === 0 ? html`
                <div className="empty-inline">
                  <${EmptyState} icon=${Search} title="Aucun produit" text="Essayez une autre recherche ou catégorie." />
                </div>
              ` : null}
            </div>
          </div>
        <//>
      </div>

      <!-- Cart (desktop/tablet side panel) -->
      <aside className="cart-panel" aria-label="Panier">
        <${CartPanel}
          cart=${cart}
          updateQty=${updateQty}
          clearCart=${clearCart}
          cartTotal=${cartTotal}
          cartCount=${cartCount}
          placeOrder=${placeOrder}
          tables=${tables}
          paymentConfirmation=${paymentConfirmation}
        />
      </aside>

      <div className=${"modal " + (editingProduct ? "is-open" : "")} role="dialog" aria-modal="true" aria-hidden=${!editingProduct} aria-label="Modifier le produit">
        ${editingProduct ? html`
          <div className="modal-card product-edit-card">
            <div className="modal-head">
              <div>
                <h3 className="panel-title">Modifier le produit</h3>
                <p className="panel-sub">${menuCategories.find((c) => c.id === editingProduct.cat)?.label || "Produit"}</p>
              </div>
              <button className="icon-btn" onClick=${() => setEditingProduct(null)} aria-label="Fermer"><${Icon2} icon=${X} size=${20} /></button>
            </div>
            <div className="modal-body">
              <form onSubmit=${saveProduct}>
                <div className="field">
                  <label className="field-label" htmlFor="prod-name">Nom</label>
                  <input className="input" id="prod-name" type="text" value=${editName} onInput=${(e) => setEditName(e.target.value)} />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="prod-price">Prix (${getCurrencyMeta().symbol})</label>
                  <input className="input" id="prod-price" type="number" min="0" step="0.01" value=${editPrice} onInput=${(e) => setEditPrice(e.target.value)} />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="prod-stock">Stock</label>
                  <input className="input" id="prod-stock" type="number" min="0" step="1" value=${editStock} onInput=${(e) => setEditStock(e.target.value)} />
                </div>
                <div className="product-edit-actions">
                  <button type="button" className="btn btn-danger" onClick=${deleteProduct}><${Icon2} icon=${Trash2} size=${16} /><span>Supprimer</span></button>
                  <div className="product-edit-actions-right">
                    <button type="button" className="btn btn-secondary" onClick=${() => setEditingProduct(null)}>Annuler</button>
                    <button type="submit" className="btn btn-primary"><${Icon2} icon=${Check} size=${16} /><span>Enregistrer</span></button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        ` : null}
      </div>

      <!-- Mobile cart bar -->
      <div className="mobile-cart-bar">
        <button className="mobile-cart-bar-btn" onClick=${() => setCartOpenMobile(true)} aria-label="Ouvrir le panier">
          <span className="mobile-cart-bar-left">
            <span className="mobile-cart-count"><${Icon2} icon=${ShoppingCart} size=${18} /> <span>${cartCount}</span></span>
            <span className="mobile-cart-label">Voir le panier</span>
          </span>
          <span className="mobile-cart-total">${formatEur(cartTotal)}</span>
        </button>
      </div>

      <!-- Mobile cart sheet -->
      <div className=${"sheet-overlay " + (cartOpenMobile ? "is-open" : "")} onClick=${() => setCartOpenMobile(false)}></div>
      <div className=${"cart-sheet " + (cartOpenMobile ? "is-open" : "")} aria-hidden=${!cartOpenMobile}>
        <div className="sheet-handle"></div>
        <div className="sheet-head">
          <h3 className="panel-title">Panier</h3>
          <button className="icon-btn" onClick=${() => setCartOpenMobile(false)} aria-label="Fermer le panier">
            <${Icon2} icon=${X} size=${22} />
          </button>
        </div>
        <div className="sheet-body">
          <${CartPanel}
            cart=${cart}
            updateQty=${updateQty}
            clearCart=${clearCart}
            cartTotal=${cartTotal}
            cartCount=${cartCount}
            placeOrder=${placeOrder}
            tables=${tables}
            embedded=${true}
            paymentConfirmation=${paymentConfirmation}
          />
        </div>
      </div>
    </div>
  `;
  }
  function CartPanel({ cart, updateQty, clearCart, cartTotal, cartCount, placeOrder, embedded, tables = TABLES, paymentConfirmation }) {
    const [saleType, setSaleType] = (0, import_react3.useState)("table");
    const [table, setTable] = (0, import_react3.useState)(() => {
      const firstTable = (tables || []).find((t2) => String(t2.name || "").trim()) || null;
      return firstTable ? firstTable.name : "\xC0 emporter";
    });
    const [phone, setPhone] = (0, import_react3.useState)("");
    const [name, setName] = (0, import_react3.useState)("");
    const [tableCustomerName, setTableCustomerName] = (0, import_react3.useState)("");
    const [nameNeeded, setNameNeeded] = (0, import_react3.useState)(false);
    const [knownCustomer, setKnownCustomer] = (0, import_react3.useState)(null);
    const [paymentMethod, setPaymentMethod] = (0, import_react3.useState)("Esp\xE8ces");
    const [encaisser, setEncaisser] = (0, import_react3.useState)(true);
    const [error, setError] = (0, import_react3.useState)("");
    (0, import_react3.useEffect)(() => {
      if (table === "\xC0 emporter") return;
      if ((tables || []).some((t2) => t2.name === table)) return;
      const firstTable = (tables || []).find((t2) => String(t2.name || "").trim());
      setTable(firstTable ? firstTable.name : "\xC0 emporter");
    }, [tables, table]);
    const totalTTC = cartTotal;
    const vatRate = getVatRate();
    const totalHT = cartTotal / (1 + vatRate / 100);
    const tva = totalTTC - totalHT;
    const lookupPhone = (value) => {
      const p = value;
      setPhone(p);
      const norm = normalizePhone(p);
      if (norm.length < 6) {
        setKnownCustomer(null);
        setNameNeeded(false);
        return;
      }
      const found = findCustomerByPhone(norm);
      if (found) {
        setKnownCustomer(found);
        setName(found.name || "");
        setNameNeeded(false);
        setError("");
      } else {
        setKnownCustomer(null);
        setNameNeeded(true);
      }
    };
    const submit = () => {
      setError("");
      if (cart.length === 0) return;
      let result;
      if (saleType === "client") {
        const norm = normalizePhone(phone);
        if (norm.length < 6) {
          setError("Entrez le num\xE9ro du client.");
          return;
        }
        const found = findCustomerByPhone(norm);
        if (!found && name.trim().length < 2) {
          setError("Nouveau num\xE9ro : entrez le nom du client.");
          setNameNeeded(true);
          return;
        }
        result = placeOrder({
          saleType: "client",
          phone: norm,
          name: found && found.name ? found.name : name.trim(),
          paymentMethod,
          paymentStatus: encaisser ? "paid" : "new"
        });
      } else {
        result = placeOrder({
          saleType: "table",
          table,
          customerName: tableCustomerName,
          paymentMethod,
          paymentStatus: encaisser ? "paid" : "new"
        });
      }
      if (result?.blocked) return;
      setPhone("");
      setName("");
      setTableCustomerName("");
      setKnownCustomer(null);
      setNameNeeded(false);
    };
    if (paymentConfirmation) return html`
    <div className=${"cart cart-confirmation-only " + (embedded ? "cart-embedded" : "")}>
      <section className="cart-payment-success" role="status" aria-live="polite" aria-label="Encaissement validé">
        <div className="cart-payment-success-icon"><${Icon2} icon=${Check} size=${28} stroke=${2.6} /></div>
        <h3 className="cart-payment-success-title">Encaissement validé</h3>
      </section>
    </div>
  `;
    return html`
    <div className=${"cart " + (embedded ? "cart-embedded" : "")}>
      ${!embedded ? html`
        <div className="cart-head">
          <div>
            <h3 className="panel-title">Commande comptoir</h3>
            <p className="panel-sub">${cartCount} article${cartCount > 1 ? "s" : ""}</p>
          </div>
          ${cart.length > 0 ? html`
            <button className="btn btn-ghost btn-sm" onClick=${clearCart} aria-label="Vider le panier">Vider</button>
          ` : null}
        </div>
      ` : null}

      <div className="cart-lines">
        ${cart.length === 0 ? html`
          <div className="cart-empty">
            <div className="empty-icon"><${Icon2} icon=${ShoppingCart} size=${28} /></div>
            <p className="empty-title">Panier vide</p>
            <p className="empty-text">Ajoutez des produits depuis la carte.</p>
          </div>
        ` : cart.map((line) => html`
          <div className="cart-line" key=${line.id}>
            <div className="cart-line-visual" aria-hidden="true"><span>${line.emoji}</span></div>
            <div className="cart-line-main">
              <div className="cart-line-top">
                <span className="cart-line-name">${line.name}</span>
                <span className="cart-line-price">${formatEur(line.price * line.qty)}</span>
              </div>
              <div className="cart-line-bottom">
                <span className="cart-line-unit">${formatEur(line.price)}</span>
                <div className="qty-control">
                  <button className="qty-btn" onClick=${() => updateQty(line.id, -1)} aria-label=${"Retirer " + line.name}>
                    <${Icon2} icon=${Minus} size=${14} />
                  </button>
                  <span className="qty-val" aria-label="Quantité">${line.qty}</span>
                  <button className="qty-btn" onClick=${() => updateQty(line.id, 1)} aria-label=${"Ajouter " + line.name}>
                    <${Icon2} icon=${Plus} size=${14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        `)}
      </div>

      <div className="cart-sale-type">
        <p className="cart-payments-label">Type de vente</p>
        <div className="segmented">
          <button className=${saleType === "table" ? "is-active" : ""} onClick=${() => setSaleType("table")}><${Icon2} icon=${Table2} size=${16} /><span>Vente table</span></button>
          <button className=${saleType === "client" ? "is-active" : ""} onClick=${() => setSaleType("client")}><${Icon2} icon=${CircleUser} size=${16} /><span>Vente client</span></button>
        </div>

        ${saleType === "table" ? html`
          <div className="field" style=${{ marginTop: "12px", marginBottom: 0 }}>
            <label className="field-label" htmlFor=${"sale-table-" + (embedded ? "m" : "d")}>Table</label>
            <select className="input" id=${"sale-table-" + (embedded ? "m" : "d")} value=${table} onChange=${(e) => setTable(e.target.value)}>
          ${tables.map((t2) => html`<option key=${t2.id} value=${t2.name}>${t2.name}</option>`)}
              <option value="À emporter">À emporter</option>
            </select>
        ${table !== "\xC0 emporter" ? html`<div className="field" style=${{ marginTop: "10px", marginBottom: 0 }}><label className="field-label" htmlFor=${"sale-customer-" + (embedded ? "m" : "d")}>Nom du client (facultatif)</label><input className="input" id=${"sale-customer-" + (embedded ? "m" : "d")} type="text" placeholder="Nom du client" value=${tableCustomerName} onInput=${(e) => setTableCustomerName(e.target.value)} /></div>` : null}
          </div>
        ` : html`
          <div className="field" style=${{ marginTop: "12px", marginBottom: "10px" }}>
            <label className="field-label" htmlFor=${"sale-phone-" + (embedded ? "m" : "d")}>Numéro du client</label>
            <input className="input" id=${"sale-phone-" + (embedded ? "m" : "d")} type="tel" placeholder="097 334 0843, +243… ou 973…" value=${phone} onInput=${(e) => lookupPhone(e.target.value)} onBlur=${(e) => lookupPhone(e.target.value)} autoComplete="tel" />
            ${knownCustomer ? html`
              <div className="client-found">
                <span className="client-found-label">Nom du client</span>
                <span className="client-found-name">${knownCustomer.name || "Nom non renseign\xE9"}</span>
              </div>
            ` : null}
          </div>
          ${nameNeeded && !knownCustomer ? html`
            <div className="field" style=${{ marginBottom: 0 }}>
              <label className="field-label" htmlFor=${"sale-name-" + (embedded ? "m" : "d")}>Nom du client (nouveau)</label>
              <input className="input" id=${"sale-name-" + (embedded ? "m" : "d")} type="text" placeholder="Entrez le nom du client" value=${name} onInput=${(e) => setName(e.target.value)} autoComplete="name" />
              <p className="field-hint">Nouveau numéro : le nom sera enregistré.</p>
            </div>
          ` : null}
        `}
        ${error ? html`<p className="form-error" style=${{ marginTop: "10px" }}>${error}</p>` : null}
      </div>

      <div className="cart-summary">
        <div className="cart-summary-row">
          <span>Sous-total HT</span>
          <span>${formatEur(totalHT)}</span>
        </div>
        <div className="cart-summary-row">
          <span>TVA (${vatRate}%)</span>
          <span>${formatEur(tva)}</span>
        </div>
        <div className="cart-summary-row total">
          <span>Total TTC</span>
          <span>${formatEur(totalTTC)}</span>
        </div>
      </div>

      <div className="cart-payments">
        <p className="cart-payments-label">Mode de paiement</p>
        <div className="payment-methods">
          ${[
      { id: "Esp\xE8ces", icon: Banknote },
      { id: "Carte", icon: CreditCard },
      { id: "Mobile", icon: Smartphone }
    ].map((m) => html`
            <button key=${m.id} className=${"pay-method " + (paymentMethod === m.id ? "is-active" : "")} onClick=${() => setPaymentMethod(m.id)}>
              <${Icon2} icon=${m.icon} size=${18} />
              <span>${m.id}</span>
            </button>
          `)}
        </div>
        <label className="encaisser-toggle">
          <input type="checkbox" checked=${encaisser} onChange=${(e) => setEncaisser(e.target.checked)} />
          <span>Encaisser maintenant</span>
        </label>
      </div>

      <button className="btn btn-primary btn-pay" disabled=${cart.length === 0} onClick=${submit}>
        <${Icon2} icon=${encaisser ? Wallet : Receipt} size=${18} />
        <span>${encaisser ? "Encaisser" : "Enregistrer"} ${cart.length > 0 ? formatEur(totalTTC) : ""}</span>
      </button>
    </div>
  `;
  }
  function OrdersPage({ orders, setOrders, setCashEntries, updateOrderStatus, onRefresh, showToast = () => {
  } }) {
    const [filter, setFilter] = (0, import_react3.useState)("all");
    const [q, setQ] = (0, import_react3.useState)("");
    const [selected, setSelected] = (0, import_react3.useState)(null);
    const [paymentMethod, setPaymentMethod] = (0, import_react3.useState)("Esp\xE8ces");
    const [paymentConfirmationId, setPaymentConfirmationId] = (0, import_react3.useState)("");
    const [paymentConfirmationHeight, setPaymentConfirmationHeight] = (0, import_react3.useState)(0);
    const orderDetailCardRef = (0, import_react3.useRef)(null);
    const [editMode, setEditMode] = (0, import_react3.useState)(false);
    const [editNote, setEditNote] = (0, import_react3.useState)("");
    const [editLines, setEditLines] = (0, import_react3.useState)([]);
    const filtered = orders.filter((o) => {
      const okF = filter === "all" || (filter === "prep" ? o.status === "prep" || o.status === "ready" : o.status === filter);
      const hay = (o.id + " " + o.table + " " + (o.channel || "") + " " + (o.customer && o.customer.name || "")).toLowerCase();
      const okQ = hay.includes(q.toLowerCase());
      return okF && okQ;
    });
    const updateStatus = (id, status, method) => {
      const payMethod = method || paymentMethod || "Esp\xE8ces";
      if (updateOrderStatus && updateOrderStatus(id, status, payMethod) === false) return;
      setSelected((prev) => prev && prev.id === id ? { ...prev, status, ...status === "paid" ? { paymentMethod: payMethod } : {} } : prev);
      if (status === "paid") {
        setPaymentConfirmationHeight(orderDetailCardRef.current?.getBoundingClientRect().height || 0);
        setPaymentConfirmationId(id);
        window.setTimeout(() => {
          setPaymentConfirmationId((current) => current === id ? "" : current);
          setSelected((current) => current?.id === id ? null : current);
          setEditMode(false);
        }, 2700);
        return;
      }
      const labels = { prep: "Commande mise en pr\xE9paration.", ready: "Commande pr\xEAte.", paid: "Le paiement a bien \xE9t\xE9 encaiss\xE9.", cancelled: "Commande annul\xE9e." };
      showToast(labels[status] || "Commande mise \xE0 jour.", status === "cancelled" ? "warning" : "success", { title: "Validation" });
    };
    const deleteOrder = (id) => {
      const target = orders.find((o) => o.id === id);
      if (target?.status === "paid") {
        showToast("Une commande pay\xE9e ne peut pas \xEAtre supprim\xE9e.", "warning", { title: "Action impossible" });
        return;
      }
      if (!window.confirm("Supprimer la commande " + id + " ?")) return;
      if (target && target.status !== "cancelled") {
        adjustCustomerPoints(target.customer?.phone, target.customer?.name, -pointsForOrder(target));
        if (target.lines?.length) applyInventoryDelta([], target.lines);
      }
      const remaining = orders.filter((o) => o.id !== id);
      setOrders(remaining);
      saveOrders(remaining);
      deleteQrOrder(id);
      try {
        const bc = new BroadcastChannel("restopilot-orders");
        bc.postMessage({ type: "qr-order-delete", id });
        bc.close();
      } catch (e) {
        reportAppError("Diffusion temps r\xE9el de la suppression de commande impossible.", e);
      }
      setSelected((prev) => prev && prev.id === id ? null : prev);
      showToast("Commande " + id + " supprim\xE9e.", "success", { title: "Validation" });
    };
    const cancelOrder = (order) => {
      if (!order) return;
      if (order.status === "cancelled") return;
      if (!window.confirm("Annuler la commande " + order.id + " ?")) return;
      let reversePoints = order.status !== "paid";
      let nextOrders = orders.map((o) => o.id === order.id ? { ...o, status: "cancelled", cancelledAt: (/* @__PURE__ */ new Date()).toISOString(), updatedAt: (/* @__PURE__ */ new Date()).toISOString() } : o);
      if (order.status === "paid") {
        const refund = window.confirm("Cette commande est d\xE9j\xE0 encaiss\xE9e. Enregistrer un remboursement ?");
        reversePoints = refund;
        if (refund) {
          if (!getOpenCashSession()) {
            showToast("Ouvrez une session de caisse avant d\u2019enregistrer un remboursement.", "warning", { title: "Caisse ferm\xE9e" });
            return;
          }
          const existing = loadCashEntries();
          const hasRefund = existing.some((e) => e.ref === order.id && e.type === "out" && /remboursement/i.test(e.note || ""));
          if (!hasRefund) {
            const now = /* @__PURE__ */ new Date();
            const refundEntry = {
              id: "cash-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7),
              type: "out",
              amount: Number(order.total) || 0,
              method: order.paymentMethod || "Esp\xE8ces",
              note: "Remboursement commande " + order.id,
              label: "Remboursement commande " + order.id,
              ref: order.id,
              orderId: order.id,
              source: "remboursement",
              time: now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
              date: now.toISOString()
            };
            addCashEntry(refundEntry);
            if (setCashEntries) setCashEntries(loadCashEntries());
          }
        }
      }
      if (reversePoints) adjustCustomerPoints(order.customer?.phone, order.customer?.name, -pointsForOrder(order));
      if (order.lines?.length) applyInventoryDelta([], order.lines);
      setOrders(nextOrders);
      saveOrders(nextOrders);
      const stored = loadQrOrders();
      const idx = stored.findIndex((o) => o.id === order.id);
      if (idx >= 0) {
        stored[idx] = { ...stored[idx], status: "cancelled", cancelledAt: (/* @__PURE__ */ new Date()).toISOString() };
        saveQrOrders(stored);
      } else {
        saveQrOrder({ ...order, status: "cancelled", cancelledAt: (/* @__PURE__ */ new Date()).toISOString() });
      }
      try {
        const bc = new BroadcastChannel("restopilot-orders");
        bc.postMessage({ type: "qr-order-cancel", id: order.id });
        bc.close();
      } catch (e) {
        reportAppError("Diffusion temps r\xE9el de l\u2019annulation de commande impossible.", e);
      }
      setSelected((prev) => prev && prev.id === order.id ? { ...prev, status: "cancelled" } : prev);
      showToast("Commande " + order.id + " annul\xE9e.", "warning", { title: "Validation" });
    };
    const editCustomer = (order) => {
      const currentName = order.customer && order.customer.name || "";
      const currentPhone = order.customer && order.customer.phone || "";
      const name = window.prompt("Nom du client :", currentName);
      if (name === null) return;
      const phone = window.prompt("Num\xE9ro du client :", currentPhone);
      if (phone === null) return;
      const customer = { name: name.trim(), phone: normalizePhone(phone) };
      const orderPoints = pointsForOrder(order);
      if (!phonesMatch(currentPhone, customer.phone)) {
        adjustCustomerPoints(currentPhone, currentName, -orderPoints);
        adjustCustomerPoints(customer.phone, customer.name, orderPoints);
      }
      const updatedOrders = orders.map((o) => o.id === order.id ? { ...o, customer } : o);
      setOrders(updatedOrders);
      saveOrders(updatedOrders);
      const stored = loadQrOrders();
      const idx = stored.findIndex((o) => o.id === order.id);
      if (idx >= 0) {
        stored[idx] = { ...stored[idx], customer };
        saveQrOrders(stored);
      } else {
        saveQrOrder({ ...order, customer });
      }
      setSelected((prev) => prev && prev.id === order.id ? { ...prev, customer } : prev);
      showToast("Client mis \xE0 jour.", "success", { title: "Validation" });
    };
    const filters = [
      { id: "all", label: "Toutes" },
      { id: "new", label: "Nouvelles" },
      { id: "prep", label: "En cours" },
      { id: "paid", label: "Pay\xE9es" },
      { id: "cancelled", label: "Annul\xE9es" }
    ];
    const openOrder = (o) => {
      setSelected(o);
      setPaymentMethod(o?.paymentMethod || "Esp\xE8ces");
      setEditMode(false);
      setEditNote(o?.note || "");
      setEditLines(Array.isArray(o?.lines) ? o.lines.map((l) => ({ ...l })) : []);
    };
    const closeOrder = () => {
      setSelected(null);
      setEditMode(false);
    };
    const startEditOrder = (order) => {
      if (!order || order.status === "cancelled") return;
      setEditMode(true);
      setEditNote(order.note || "");
      setEditLines(Array.isArray(order.lines) && order.lines.length ? order.lines.map((l) => ({ name: l.name || "", qty: Number(l.qty) || 1, price: Number(l.price) || 0 })) : [{ name: "Article", qty: Math.max(1, Number(order.items) || 1), price: Number(order.total) || 0 }]);
    };
    const updateEditLine = (idx, patch) => {
      setEditLines((prev) => prev.map((l, i) => i === idx ? { ...l, ...patch } : l));
    };
    const addEditLine = () => setEditLines((prev) => [...prev, { name: "", qty: 1, price: 0 }]);
    const removeEditLine = (idx) => {
      const line = editLines[idx];
      if (!line || !window.confirm("Supprimer \xAB " + line.name + " \xBB de cette commande ?")) return;
      setEditLines((prev) => prev.filter((_, i) => i !== idx));
    };
    const saveOrderEdits = () => {
      if (!selected) return;
      const cleaned = editLines.map((l) => ({ name: String(l.name || "").trim(), qty: Math.max(1, Math.floor(Number(l.qty) || 0)), price: Math.max(0, Number(l.price) || 0) })).filter((l) => l.name);
      if (cleaned.length === 0) {
        window.alert("Ajoutez au moins un article.");
        return;
      }
      const total = cleaned.reduce((s, l) => s + l.qty * l.price, 0);
      const items = cleaned.reduce((s, l) => s + l.qty, 0);
      const previousPoints = pointsForOrder(selected);
      const nextPoints = selected.customer?.phone && selected.saleType !== "table" ? pointsForAmount(total) : 0;
      const updated = { ...selected, lines: cleaned, note: editNote.trim(), total, items, pointsEarned: nextPoints, updatedAt: (/* @__PURE__ */ new Date()).toISOString() };
      applyInventoryDelta(cleaned, selected.lines || []);
      adjustCustomerPoints(selected.customer?.phone, selected.customer?.name, nextPoints - previousPoints);
      if (selected.status === "paid") {
        const cash = loadCashEntries().map((entry) => entry.orderId === selected.id ? { ...entry, amount: total } : entry);
        saveCashEntries(cash);
        setCashEntries(cash);
      }
      const nextOrders = orders.map((o) => o.id === selected.id ? { ...o, ...updated } : o);
      setOrders(nextOrders);
      saveOrders(nextOrders);
      const stored = loadQrOrders();
      const idx = stored.findIndex((o) => o.id === selected.id);
      if (idx >= 0) {
        stored[idx] = { ...stored[idx], ...updated };
        saveQrOrders(stored);
      } else {
        saveQrOrder(updated);
      }
      setSelected(updated);
      setEditMode(false);
      showToast("Commande mise \xE0 jour.", "success", { title: "Validation" });
    };
    return html`
    <${PullToRefresh} onRefresh=${onRefresh} className="page-scroll">
      <div className="page">
        <${SectionHeader}
          title="Commandes"
          subtitle="Cliquez sur une commande pour voir les détails ou la supprimer."
        />

        <div className="toolbar">
          <div className="toolbar-left">
            <div className="input-wrap toolbar-search">
              <span className="input-icon"><${Icon2} icon=${Search} size=${18} /></span>
              <input className="input has-icon" type="search" placeholder="Rechercher une commande…" value=${q} onInput=${(e) => setQ(e.target.value)} aria-label="Rechercher une commande" />
            </div>
          </div>
        </div>

        <div className="category-chips" role="tablist" aria-label="Filtrer les commandes">
          ${filters.map((f) => html`
            <button key=${f.id} role="tab" aria-selected=${filter === f.id} className=${"chip " + (filter === f.id ? "is-active" : "")} onClick=${() => setFilter(f.id)}>
              <span>${f.label}</span>
              ${f.id !== "all" ? html`<span className="chip-count">${orders.filter((o) => f.id === "prep" ? o.status === "prep" || o.status === "ready" : o.status === f.id).length}</span>` : null}
            </button>
          `)}
        </div>

        <div className="panel">
          <div className="table-wrap">
            <table className="data-table orders-table">
              <thead>
                <tr>
                  <th>Commande</th>
                  <th>Table / Canal</th>
                  <th className="hide-mobile">Détails</th>
                  <th>Total</th>
                  <th>Statut</th>
                  <th className="col-actions">Action</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.map((o) => {
      const st = statusInfo(o.status);
      return html`
                    <tr key=${o.id} className="row-clickable" onClick=${() => openOrder(o)}>
                      <td>
                        <div className="cell-main">${o.id}</div>
                        <div className="cell-sub"><${Icon2} icon=${Clock} size=${13} /> ${o.time}</div>
                      </td>
                      <td>
                        <div className="cell-main">${o.table}</div>
                        <div className="cell-sub">${o.channel}${o.customer?.name ? " \xB7 " + o.customer.name : ""}</div>
                      </td>
                      <td className="hide-mobile">
                        <div className="cell-main">${o.items} article${o.items > 1 ? "s" : ""}</div>
                        ${o.note ? html`<div className="cell-sub note">${o.note}</div>` : html`<div className="cell-sub">—</div>`}
                      </td>
                      <td className="cell-main">${formatEur(o.total)}</td>
                      <td>
                        <span className=${"pill " + st.pill}>
                          <span className="status-dot"></span>${st.label}
                        </span>
                      </td>
                      <td className="col-actions">
                        <div className="row-actions">
                          ${o.status === "new" || o.status === "prep" || o.status === "ready" ? html`
                            <button className="btn btn-primary btn-sm" onClick=${(e) => {
        e.stopPropagation();
        openOrder(o);
      }}>Encaisser le paiement</button>
                          ` : null}
                          ${o.status === "paid" ? html`<span className="muted small">Terminée</span>` : null}
                          <button type="button" className="invoice-icon-btn" title="Télécharger la facture PDF" aria-label=${"T\xE9l\xE9charger la facture de la commande " + o.id} onClick=${(e) => {
        e.stopPropagation();
        downloadReceiptPdf(o);
      }}><${Icon2} icon=${Receipt} size=${17} /></button>
                        </div>
                      </td>
                    </tr>
                  `;
    })}
              </tbody>
            </table>
          </div>
          ${filtered.length === 0 ? html`<${EmptyState} icon=${ClipboardList} title="Aucune commande" text="Aucune commande ne correspond à ce filtre." />` : null}
        </div>

        <!-- Mobile card list (complements table on very small screens) -->
        <div className="orders-cards">
          ${filtered.map((o) => {
      const st = statusInfo(o.status);
      return html`
              <div className="order-card order-card-clickable" key=${"card-" + o.id} role="button" tabIndex="0" onClick=${() => openOrder(o)} onKeyDown=${(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openOrder(o);
        }
      }}>
                <div className="order-card-top">
                  <div>
                    <div className="order-card-id">${o.id}</div>
                    <div className="order-card-meta">${o.table} · ${o.time}${o.customer?.name ? " \xB7 " + o.customer.name : ""}</div>
                  </div>
                  <span className=${"pill " + st.pill}><span className="status-dot"></span>${st.label}</span>
                </div>
                <div className="order-card-body">
                  <span className="muted">${o.items} article${o.items > 1 ? "s" : ""} · ${o.channel}</span>
                  <span className="order-card-total">${formatEur(o.total)}</span>
                </div>
                ${o.note ? html`<div className="order-card-note"><${Icon2} icon=${CircleAlert} size=${14} /> ${o.note}</div>` : null}
                <div className="order-card-actions">
                  ${o.status === "new" || o.status === "prep" || o.status === "ready" ? html`<button type="button" className="btn btn-primary btn-sm" onClick=${(e) => {
        e.stopPropagation();
        openOrder(o);
      }}>Encaisser le paiement</button>` : null}
                  ${o.status === "paid" ? html`<span className="muted small">Terminée</span>` : null}
                  <button type="button" className="invoice-icon-btn" title="Télécharger la facture PDF" aria-label=${"T\xE9l\xE9charger la facture de la commande " + o.id} onClick=${(e) => {
        e.stopPropagation();
        downloadReceiptPdf(o);
      }}><${Icon2} icon=${Receipt} size=${17} /></button>
                </div>
              </div>
            `;
    })}
        </div>
      </div>
    <//>

    <div className=${"modal-overlay " + (selected ? "is-open" : "")} onClick=${closeOrder} aria-hidden=${!selected}></div>
    <div className=${"modal " + (selected ? "is-open" : "")} role="dialog" aria-modal="true" aria-hidden=${!selected} aria-label="Détail commande">
      ${selected ? html`
        <div
          ref=${orderDetailCardRef}
          className=${"modal-card order-detail-card " + (paymentConfirmationId === selected.id ? "is-payment-confirmed" : "")}
          style=${paymentConfirmationId === selected.id && paymentConfirmationHeight ? { height: paymentConfirmationHeight + "px" } : void 0}
        >
          ${paymentConfirmationId === selected.id ? html`
            <section className="order-payment-confirmation" role="status" aria-live="polite">
              <span className="order-payment-confirmation-icon"><${Icon2} icon=${Check} size=${288} stroke=${4} /></span>
              <p className="order-payment-confirmation-kicker">Paiement validé</p>
              <h3>Le paiement a bien été encaissé.</h3>
            </section>
          ` : html`
          <div className="modal-head">
            <div>
              <h3 className="panel-title">Commande ${selected.id}</h3>
              <p className="panel-sub">${selected.table} · ${selected.channel} · ${selected.time}</p>
            </div>
            <button className="icon-btn" onClick=${closeOrder} aria-label="Fermer"><${Icon2} icon=${X} size=${22} /></button>
          </div>
          <div className="modal-body">
            <div className="order-detail-meta">
              <span className=${"pill " + statusInfo(selected.status).pill}><span className="status-dot"></span>${statusInfo(selected.status).label}</span>
              ${selected.customer?.name ? html`<span className="order-detail-customer"><${Icon2} icon=${CircleUser} size=${16} /> ${selected.customer.name}${selected.customer.phone ? " \xB7 " + selected.customer.phone : ""}</span>` : html`<span className="order-detail-customer muted"><${Icon2} icon=${CircleUser} size=${16} /> Client non renseigné</span>`}
            </div>

            ${!editMode ? html`
              <div className="order-detail-lines">
                ${selected.lines && selected.lines.length > 0 ? selected.lines.map((l, i) => html`
                  <div className="order-detail-line" key=${i}>
                    <span className="order-detail-line-name">${l.qty} × ${l.name}</span>
                    <span className="order-detail-line-price">${formatEur((Number(l.price) || 0) * (Number(l.qty) || 1))}</span>
                  </div>
                `) : html`
                  <div className="order-detail-line">
                    <span className="order-detail-line-name">${selected.items} article${selected.items > 1 ? "s" : ""}</span>
                    <span className="order-detail-line-price">${formatEur(selected.total)}</span>
                  </div>
                  <p className="muted small" style=${{ marginTop: "8px" }}>Détail ligne non disponible pour cette commande.</p>
                `}
              </div>
            ` : html`
              <div className="order-edit-block">
                <div className="order-edit-lines">
                  ${editLines.map((l, i) => html`
                    <div className="order-edit-line" key=${i}>
                      <input className="input" placeholder="Article" value=${l.name} onInput=${(e) => updateEditLine(i, { name: e.target.value })} />
                      <input className="input" type="number" min="1" step="1" value=${l.qty} onInput=${(e) => updateEditLine(i, { qty: e.target.value })} />
                      <input className="input" type="number" min="0" step="0.01" value=${l.price} onInput=${(e) => updateEditLine(i, { price: e.target.value })} />
                      <button className="icon-btn" type="button" onClick=${() => removeEditLine(i)} aria-label="Supprimer la ligne"><${Icon2} icon=${Trash2} size=${16} /></button>
                    </div>
                  `)}
                </div>
                <button className="btn btn-secondary btn-sm" type="button" onClick=${addEditLine}><${Icon2} icon=${Plus} size=${14} /><span>Ajouter une ligne</span></button>
                <div className="field" style=${{ marginTop: "10px" }}>
                  <label className="field-label" htmlFor="edit-order-note">Note</label>
                  <input className="input" id="edit-order-note" value=${editNote} onInput=${(e) => setEditNote(e.target.value)} placeholder="Note commande" />
                </div>
              </div>
            `}

            ${!editMode && selected.note ? html`<div className="order-card-note" style=${{ marginTop: "12px" }}><${Icon2} icon=${CircleAlert} size=${14} /> ${selected.note}</div>` : null}

            <div className="order-detail-total">
              <span>Total</span>
              <strong>${formatEur(editMode ? editLines.reduce((s, l) => s + Math.max(1, Number(l.qty) || 0) * (Number(l.price) || 0), 0) : selected.total)}</strong>
            </div>

            ${selected.status === "prep" || selected.status === "ready" || selected.status === "new" ? html`
              <div className="order-pay-box">
                <div className="order-pay-box-head">
                  <div>
                    <p className="field-label" style=${{ marginBottom: "4px" }}>Mode de paiement</p>
                    <p className="order-pay-box-sub">Choisissez le mode avant d’encaisser.</p>
                  </div>
                  <span className="order-pay-selected">${paymentMethod}</span>
                </div>
                <div className="payment-methods order-payment-methods">
                  ${[
      { id: "Esp\xE8ces", icon: Banknote },
      { id: "Carte", icon: CreditCard },
      { id: "Mobile", icon: Smartphone },
      { id: "Virement", icon: Landmark }
    ].map((m) => html`
                    <button type="button" key=${m.id} className=${"pay-method " + (paymentMethod === m.id ? "is-active" : "")} onClick=${() => setPaymentMethod(m.id)} aria-pressed=${paymentMethod === m.id}>
                      <${Icon2} icon=${m.icon} size=${18} />
                      <span>${m.id}</span>
                    </button>
                  `)}
                </div>
              </div>
            ` : null}

            <div className="order-detail-actions">
              ${selected.status === "new" ? html`<button className="btn btn-secondary" onClick=${() => updateStatus(selected.id, "prep")}><${Icon2} icon=${ChefHat} size=${18} /><span>Mettre en préparation</span></button>` : null}
              ${selected.status === "prep" ? html`<button className="btn btn-secondary" onClick=${() => updateStatus(selected.id, "ready")}><${Icon2} icon=${CircleCheck} size=${18} /><span>Marquer prête</span></button>` : null}
              ${selected.status === "new" || selected.status === "prep" || selected.status === "ready" ? html`<button className="btn btn-primary" onClick=${() => {
      if (!paymentMethod) {
        showToast("Choisissez un mode de paiement.", "warning", { title: "Paiement" });
        return;
      }
      updateStatus(selected.id, "paid", paymentMethod);
    }}>Encaisser le paiement ${formatEur(selected.total)}</button>` : null}
              ${!editMode && selected.status !== "cancelled" ? html`<button className="btn btn-secondary" onClick=${() => startEditOrder(selected)}><${Icon2} icon=${Pen} size=${18} /><span>Modifier</span></button>` : null}
              ${editMode ? html`<button className="btn btn-primary" onClick=${saveOrderEdits}><${Icon2} icon=${Check} size=${18} /><span>Enregistrer</span></button>` : null}
              ${editMode ? html`<button className="btn btn-secondary" onClick=${() => {
      setEditMode(false);
      setEditNote(selected.note || "");
      setEditLines(Array.isArray(selected.lines) ? selected.lines.map((l) => ({ ...l })) : []);
    }}>Annuler modification</button>` : null}
              <button type="button" className="btn btn-secondary" onClick=${() => downloadReceiptPdf(selected, true)}>
                <${Icon2} icon=${Receipt} size=${18} />
                <span>Imprimer la facture</span>
              </button>
              ${selected.status !== "cancelled" ? html`<button className="btn btn-danger-outline" onClick=${() => cancelOrder(selected)}>
                <${Icon2} icon=${CircleX} size=${18} />
                <span>${selected.status === "paid" ? "Annuler / rembourser" : "Annuler commande"}</span>
              </button>` : null}
              ${selected.status !== "paid" && selected.status !== "cancelled" ? html`<button className="btn btn-danger-outline" onClick=${() => deleteOrder(selected.id)}>
                <${Icon2} icon=${Trash2} size=${18} />
                <span>Supprimer</span>
              </button>` : null}
            </div>
          </div>
          `}
        </div>
      ` : null}
    </div>
  `;
  }
  function getMenuParams() {
    const p = new URLSearchParams(window.location.search);
    return {
      menu: p.get("menu") === "1",
      table: p.get("table") || "Table"
    };
  }
  function menuUrlForTable(tableName) {
    const url = new URL(window.location.href);
    url.search = "";
    url.hash = "";
    url.searchParams.set("menu", "1");
    url.searchParams.set("table", tableName);
    return url.toString();
  }
  function QrCodeImage({ value, size = 180, label = "QR code" }) {
    const [src, setSrc] = (0, import_react3.useState)("");
    const [err, setErr] = (0, import_react3.useState)(false);
    (0, import_react3.useEffect)(() => {
      let alive = true;
      setErr(false);
      import_qrcode.default.toDataURL(value, {
        width: size,
        margin: 1,
        errorCorrectionLevel: "M",
        color: { dark: "#18211e", light: "#ffffff" }
      }).then((url) => {
        if (alive) setSrc(url);
      }).catch(() => {
        if (alive) setErr(true);
      });
      return () => {
        alive = false;
      };
    }, [value, size]);
    if (err) {
      return html`<div className="qr-fallback" role="img" aria-label=${label}>QR indisponible</div>`;
    }
    if (!src) {
      return html`<div className="qr-fallback" aria-hidden="true">Génération…</div>`;
    }
    return html`<img className="qr-image" src=${src} width=${size} height=${size} alt=${label} />`;
  }
  function ClientMenuPage({ tableName }) {
    (0, import_react3.useEffect)(() => {
      const viewport = document.querySelector('meta[name="viewport"]');
      if (!viewport || !window.matchMedia("(max-width: 699px)").matches) return void 0;
      const previousContent = viewport.content;
      viewport.content = "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover";
      return () => {
        viewport.content = previousContent;
      };
    }, []);
    const [cat, setCat] = (0, import_react3.useState)("all");
    const [q, setQ] = (0, import_react3.useState)("");
    const [selectedProduct, setSelectedProduct] = (0, import_react3.useState)(null);
    const [detailQty, setDetailQty] = (0, import_react3.useState)(1);
    const [cart, setCart] = (0, import_react3.useState)([]);
    const [cartOpen, setCartOpen] = (0, import_react3.useState)(false);
    const [sent, setSent] = (0, import_react3.useState)(false);
    const [sentName, setSentName] = (0, import_react3.useState)("");
    const [customer, setCustomer] = (0, import_react3.useState)(() => loadCustomer());
    const [menuProducts, setMenuProducts] = (0, import_react3.useState)(() => loadProducts());
    const menuCategories = loadMenuCategories(menuProducts);
    const [askIdentity, setAskIdentity] = (0, import_react3.useState)(true);
    const [identityStep, setIdentityStep] = (0, import_react3.useState)("phone");
    const [nameInput, setNameInput] = (0, import_react3.useState)("");
    const [phoneInput, setPhoneInput] = (0, import_react3.useState)("");
    const [identityError, setIdentityError] = (0, import_react3.useState)("");
    const activeOrderKey = "restopilot_active_qr_order_" + String(tableName || "table").toLowerCase().replace(/\s+/g, "_");
    const [activeOrderId, setActiveOrderId] = (0, import_react3.useState)("");
    const [settings, setSettings] = (0, import_react3.useState)(() => loadSettings());
    (0, import_react3.useEffect)(() => {
      localStorage.removeItem(activeOrderKey);
    }, []);
    (0, import_react3.useEffect)(() => {
      if (!activeOrderId) return;
      const onStorage = (e) => {
        if (e.key !== QR_ORDERS_KEY) return;
        const matchingOrder = loadQrOrders().find((o) => o.id === activeOrderId);
        if (matchingOrder && matchingOrder.status !== "paid" && matchingOrder.status !== "cancelled") return;
        localStorage.removeItem(activeOrderKey);
        setActiveOrderId("");
        setCart([]);
        if (matchingOrder?.status === "paid") {
          setSent(true);
          setSentName(matchingOrder.customer?.name || "");
        } else {
          setSent(false);
        }
      };
      window.addEventListener("storage", onStorage);
      return () => window.removeEventListener("storage", onStorage);
    }, [activeOrderId]);
    (0, import_react3.useEffect)(() => {
      const onStorage = (e) => {
        if (e.key === SETTINGS_KEY) setSettings(loadSettings());
        if (e.key === PRODUCTS_KEY) {
          const next = loadProducts();
          PRODUCTS = next;
          setMenuProducts(next);
        }
      };
      window.addEventListener("storage", onStorage);
      return () => window.removeEventListener("storage", onStorage);
    }, []);
    const filtered = menuProducts.filter((p) => Number(p.stock) > 0 && (cat === "all" || p.cat === cat) && p.name.toLowerCase().includes(q.toLowerCase()));
    const cartCount = cart.reduce((s, l) => s + l.qty, 0);
    const cartTotal = cart.reduce((s, l) => s + l.qty * l.price, 0);
    const knownQrCustomer = findCustomerByPhone(phoneInput);
    const basePhone = knownQrCustomer && knownQrCustomer.phone || customer && customer.phone || phoneInput;
    const basePointsFromRecord = knownQrCustomer ? Number(knownQrCustomer.points) || 0 : customer ? Number(findCustomerByPhone(customer.phone)?.points) || 0 : 0;
    const earnedFromOrdersForPhone = basePhone ? loadOrders().filter((o) => phonesMatch(o?.customer?.phone, basePhone) && o.status !== "cancelled").reduce((s, o) => s + pointsForOrder(o), 0) : 0;
    const customerPoints = Math.max(basePointsFromRecord, earnedFromOrdersForPhone);
    const loyaltyRules = getLoyaltyRules();
    const socialLinks = socialLinksFromSettings(settings);
    const add = (p) => {
      const existingLine = cart.find((l) => l.id === p.id);
      const reserved = activeOrderId ? (loadQrOrders().find((o) => o.id === activeOrderId)?.lines || []).filter((l) => l.name === p.name).reduce((sum, l) => sum + (Number(l.qty) || 0), 0) : 0;
      if ((existingLine?.qty || 0) >= Number(p.stock || 0) + reserved) return;
      setCart((prev) => {
        const f = prev.find((l) => l.id === p.id);
        if (f) return prev.map((l) => l.id === p.id ? { ...l, qty: l.qty + 1 } : l);
        return [...prev, { id: p.id, name: p.name, price: p.price, qty: 1, emoji: p.emoji }];
      });
    };
    const addQuantity = (p, quantity) => {
      const reserved = activeOrderId ? (loadQrOrders().find((o) => o.id === activeOrderId)?.lines || []).filter((l) => l.name === p.name).reduce((sum, l) => sum + (Number(l.qty) || 0), 0) : 0;
      setCart((prev) => {
        const line = prev.find((l) => l.id === p.id);
        const available = Math.max(0, Number(p.stock || 0) + reserved - (line?.qty || 0));
        const qty = Math.min(Math.max(1, Number(quantity) || 1), available);
        if (!qty) return prev;
        if (line) return prev.map((l) => l.id === p.id ? { ...l, qty: l.qty + qty } : l);
        return [...prev, { id: p.id, name: p.name, price: p.price, qty, emoji: p.emoji }];
      });
      setSelectedProduct(null);
    };
    const updateQty = (id, delta) => setCart((prev) => prev.map((l) => l.id === id ? { ...l, qty: l.qty + delta } : l).filter((l) => l.qty > 0));
    const submitPhoneStep = (e) => {
      e.preventDefault();
      const phone = phoneInput.trim();
      if (phone.length < 8) {
        setIdentityError("Veuillez entrer un num\xE9ro valide.");
        return;
      }
      const existing = findCustomerByPhone(phone);
      if (existing && existing.name) {
        const saved = upsertCustomer({ phone, name: existing.name, addPoints: 0, incrementVisit: false }) || existing;
        setCustomer({ ...saved, phone: normalizePhone(phone), name: saved.name || existing.name });
        setNameInput(saved.name || existing.name || "");
        setIdentityError("");
        setAskIdentity(false);
        setIdentityStep("phone");
        return;
      }
      setNameInput(existing && existing.name || "");
      setIdentityError("");
      setIdentityStep("name");
    };
    const submitNameStep = (e) => {
      e.preventDefault();
      const name = nameInput.trim();
      const phone = phoneInput.trim();
      if (name.length < 2) {
        setIdentityError("Veuillez entrer votre nom.");
        return;
      }
      const saved = upsertCustomer({ phone, name, addPoints: 0, incrementVisit: false }) || { name, phone: normalizePhone(phone) };
      setCustomer({ ...saved, phone: normalizePhone(phone), name: name.trim() });
      setIdentityError("");
      setAskIdentity(false);
      setIdentityStep("phone");
    };
    const submitOrder = () => {
      if (cart.length === 0) return;
      if (!customer || !customer.name || !customer.phone) {
        setAskIdentity(true);
        return;
      }
      const now = /* @__PURE__ */ new Date();
      const isEdit = !!activeOrderId;
      const orderId = activeOrderId || createOrderNumber(now);
      const previousOrder = isEdit ? loadQrOrders().find((o) => o.id === activeOrderId) : null;
      const previousStatus = previousOrder?.status;
      const preservedStatus = previousStatus && previousStatus !== "paid" && previousStatus !== "cancelled" ? previousStatus : "new";
      const orderTotal = cart.reduce((s, l) => s + l.qty * l.price, 0);
      const earned = pointsForAmount(orderTotal);
      const previousPoints = previousOrder ? pointsForOrder(previousOrder) : 0;
      const order = {
        id: orderId,
        table: tableName || "Table",
        items: cart.reduce((s, l) => s + l.qty, 0),
        total: orderTotal,
        status: preservedStatus,
        time: now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
        channel: "QR",
        note: isEdit ? "Commande modifi\xE9e par le client" : "",
        vatRate: getVatRate(),
        lines: cart.map((l) => ({ name: l.name, qty: l.qty, price: l.price })),
        createdAt: now.toISOString(),
        updatedAt: now.toISOString(),
        source: "qr-menu",
        customer: { name: customer.name, phone: customer.phone },
        pointsEarned: earned
      };
      setMenuProducts(applyInventoryDelta(order.lines, previousOrder?.lines || []));
      saveQrOrder(order);
      try {
        const bc = new BroadcastChannel("restopilot-orders");
        bc.postMessage({ type: "qr-order", order });
        bc.close();
      } catch (e) {
      }
      const updatedCustomer = isEdit ? adjustCustomerPoints(customer.phone, customer.name, earned - previousPoints) || upsertCustomer({ phone: customer.phone, name: customer.name, addPoints: 0, incrementVisit: false }) || customer : upsertCustomer({ phone: customer.phone, name: customer.name, addPoints: earned, incrementVisit: true }) || customer;
      saveCustomer(updatedCustomer);
      setCustomer(updatedCustomer);
      setActiveOrderId(orderId);
      setSentName(customerName(updatedCustomer));
      setSent(true);
      setCart([]);
      setCartOpen(false);
    };
    return html`
    <div className=${"public-menu " + (sent ? "is-order-sent" : "")}>
      <header className="public-menu-header">
        <div className="public-menu-header-inner">
          <div className="public-menu-brand">
            <div className="public-menu-mark"><${Icon2} icon=${Store} size=${22} /></div>
            <div>
              <p className="public-menu-name">${settings.restaurantName || "Restaurant"}</p>
            </div>
          </div>
        </div>
      </header>

      <main className=${"public-menu-main " + (sent ? "is-order-sent" : "")}>
        ${!sent ? html`
        <${import_react3.default.Fragment}>
        <div className="public-menu-hero">
          <h1 className="public-menu-title">Notre carte</h1>
          <p className="public-menu-sub">Choisissez vos plats et commandez depuis votre table.</p>
          ${customer ? html`
            <p className="public-menu-greeting">
              Bonjour <span className="public-menu-greeting-name">${customerName(customer)}</span>
            </p>
          ` : null}

        </div>

        <div className="public-menu-search">
          <div className="input-wrap">
            <span className="input-icon"><${Icon2} icon=${Search} size=${18} /></span>
            <input className="input has-icon" type="search" placeholder="Rechercher un plat…" value=${q} onInput=${(e) => setQ(e.target.value)} aria-label="Rechercher un plat" />
          </div>
        </div>

        <div className="category-chips public-menu-cats" role="tablist" aria-label="Catégories">
          ${menuCategories.map((c) => html`
            <button key=${c.id} role="tab" aria-selected=${cat === c.id} className=${"chip " + (cat === c.id ? "is-active" : "")} onClick=${() => setCat(c.id)}>
              <${Icon2} icon=${c.icon} size=${16} />
              <span>${c.label}</span>
            </button>
          `)}
        </div>
        <//>
        ` : null}

        ${sent ? html`
          <div className="public-menu-success">
            <div className="public-menu-success-icon"><${Icon2} icon=${CircleCheck} size=${28} /></div>
            <p className="public-menu-success-eyebrow">Commande confirmée</p>
            <h2 className="public-menu-success-title">Merci <span className="public-menu-client-name">${sentName || "cher client"}</span> !</h2>
            <p className="public-menu-success-text">Votre commande a bien été transmise au comptoir.</p>
            <p className="public-menu-success-note">À très vite, <span className="public-menu-client-name">${sentName || "cher client"}</span>.</p>
            <p className="public-menu-points-summary">Vous avez <strong>${customerPoints} point${customerPoints > 1 ? "s" : ""} = ${formatMoney(moneyFromPoints(customerPoints), "USD")}</strong></p>
            <p className="public-menu-points-rule">${loyaltyRules.points} point${loyaltyRules.points > 1 ? "s" : ""} tous les ${formatMoney(loyaltyRules.amount, "USD")} dépensés</p>
            ${socialLinks.length ? html`
              <div className="public-menu-socials">
                <p className="public-menu-socials-title">Suivez-nous</p>
                <div className="public-menu-social-links">
                  ${socialLinks.map((link) => html`
                    <a className="public-menu-social-link" key=${link.key} href=${link.url} target="_blank" rel="noopener noreferrer" aria-label=${link.label} title=${link.label}>
                      <${SocialBrandIcon} network=${link.key} size=${20} />
                    </a>
                  `)}
                </div>
              </div>
            ` : null}
            <div className="public-menu-success-actions">
              <button className="btn btn-primary" onClick=${() => {
      const existing = loadQrOrders().find((o) => o.id === activeOrderId);
      if (existing && Array.isArray(existing.lines)) {
        setCart(existing.lines.map((l) => ({
          id: (PRODUCTS.find((p) => p.name === l.name) || {}).id || l.name,
          name: l.name,
          price: Number(l.price) || 0,
          qty: Number(l.qty) || 1,
          emoji: (PRODUCTS.find((p) => p.name === l.name) || {}).emoji || "\u{1F37D}\uFE0F"
        })));
      }
      setSent(false);
      setCartOpen(true);
    }}>Modifier ma commande</button>
              <button className="btn btn-secondary" onClick=${() => {
      setSent(false);
      setCart([]);
      localStorage.removeItem(activeOrderKey);
      setActiveOrderId("");
    }}>Nouvelle commande</button>
            </div>
          </div>
        ` : null}

        ${!sent ? html`
        <div className="public-menu-list">
          ${filtered.map((p) => html`
            <article className="public-menu-item" key=${p.id}>
              <button type="button" className="public-menu-item-visual" style=${p.foodImage ? { backgroundImage: `url('assets/menu/${p.foodImage}')`, backgroundSize: "contain", backgroundPosition: "center", backgroundRepeat: "no-repeat", backgroundColor: p.color } : { background: p.color }} onClick=${() => {
      setSelectedProduct(p);
      setDetailQty(1);
    }} aria-label=${"Voir " + p.name}>
                ${!p.foodImage ? html`<span className="public-menu-item-emoji" aria-hidden="true">${p.emoji}</span>` : null}
              </button>
              <div className="public-menu-item-body">
                <div className="public-menu-item-top">
                  <h2 className="public-menu-item-name">${p.name}</h2>
                  <span className="public-menu-item-price">${formatEur(p.price)}</span>
                </div>
                <p className="public-menu-item-desc">${menuCategories.find((c) => c.id === p.cat)?.label || "Plat"} · Préparé sur place</p>
                <div className="public-menu-item-bottom">
                  <button className="btn btn-primary btn-sm public-menu-add" onClick=${() => add(p)} disabled=${(cart.find((l) => l.id === p.id)?.qty || 0) >= Number(p.stock || 0) + (activeOrderId ? (loadQrOrders().find((o) => o.id === activeOrderId)?.lines || []).filter((l) => l.name === p.name).reduce((sum, l) => sum + (Number(l.qty) || 0), 0) : 0)} aria-label=${"Ajouter " + p.name}>
                    <${Icon2} icon=${Plus} size=${16} />
                    <span>Ajouter</span>
                  </button>
                </div>
              </div>
            </article>
          `)}
        </div>
        ` : null}
      </main>

      <div className=${"product-detail-overlay " + (selectedProduct ? "is-open" : "")} onClick=${() => setSelectedProduct(null)} aria-hidden=${!selectedProduct}></div>
      ${selectedProduct ? html`<section className="product-detail-sheet" role="dialog" aria-modal="true" aria-label=${selectedProduct.name}>
        <button type="button" className="product-detail-close" onClick=${() => setSelectedProduct(null)} aria-label="Fermer"><${Icon2} icon=${X} size=${20} /></button>
        <div className="product-detail-photo" style=${selectedProduct.foodImage ? { backgroundImage: `url('assets/menu/${selectedProduct.foodImage}')`, backgroundSize: "contain", backgroundPosition: "center", backgroundRepeat: "no-repeat", backgroundColor: selectedProduct.color } : { background: selectedProduct.color }}>
          ${!selectedProduct.foodImage ? html`<span>${selectedProduct.emoji}</span>` : null}
        </div>
        <div className="product-detail-content">
          <div className="product-detail-title-row"><h2>${selectedProduct.name}</h2><strong>${formatEur(selectedProduct.price)}</strong></div>
          <p>${menuCategories.find((c) => c.id === selectedProduct.cat)?.label || "Plat"} · Préparé sur place avec soin.</p>
          <div className="product-detail-controls">
            <div className="product-detail-quantity"><button type="button" onClick=${() => setDetailQty((qty) => Math.max(1, qty - 1))} aria-label="Diminuer">−</button><span>${detailQty}</span><button type="button" onClick=${() => setDetailQty((qty) => Math.min(Number(selectedProduct.stock) || 1, qty + 1))} aria-label="Augmenter">+</button></div>
            <button className="btn btn-primary" onClick=${() => addQuantity(selectedProduct, detailQty)} disabled=${Number(selectedProduct.stock) <= 0}>Ajouter · ${formatEur(selectedProduct.price * detailQty)}</button>
          </div>
        </div>
      </section>` : null}

      ${cartCount > 0 ? html`
      ${!sent ? html`<div className="public-menu-cart-bar">
          <div className="public-menu-cart-bar-inner ${cartOpen ? "is-open" : ""}">
            <button className="public-menu-cart-summary" onClick=${() => setCartOpen((v) => !v)} aria-label="Ouvrir le détail de la commande" aria-expanded=${cartOpen}>
              <span className="public-menu-cart-left">
                <span className="public-menu-cart-count"><${Icon2} icon=${ShoppingCart} size=${18} /><span>${cartCount}</span></span>
                <span className="public-menu-cart-label">${activeOrderId ? "Modifier la commande" : "Voir la commande"}</span>
              </span>
              <span className="public-menu-cart-total">${formatEur(cartTotal)}</span>
            </button>
            ${cartOpen ? html`
              <button className="btn btn-primary public-menu-validate-btn" onClick=${submitOrder} disabled=${cart.length === 0}>
                <${Icon2} icon=${CircleCheck} size=${18} />
                <span>${activeOrderId ? "Mettre \xE0 jour la commande" : "Valider la commande"}</span>
              </button>
            ` : null}
          </div>
        </div>
      ` : null}

      <div className=${"sheet-overlay " + (cartOpen ? "is-open" : "")} onClick=${() => setCartOpen(false)}></div>
      <div className=${"cart-sheet public-cart-sheet " + (cartOpen ? "is-open" : "")} aria-hidden=${!cartOpen}>
        <div className="sheet-handle"></div>
        <div className="sheet-head">
          <div>
            <h3 className="panel-title">${activeOrderId ? "Modifier votre commande" : "Votre commande"}</h3>
            <p className="panel-sub">${cartCount} article${cartCount > 1 ? "s" : ""}${activeOrderId ? " \xB7 " + activeOrderId : ""}</p>
          </div>
          <button className="icon-btn" onClick=${() => setCartOpen(false)} aria-label="Fermer">
            <${Icon2} icon=${X} size=${22} />
          </button>
        </div>
        <div className="sheet-body public-cart-body">
          ${cart.length === 0 ? html`
            <div className="cart-empty">
              <div className="empty-icon"><${Icon2} icon=${ShoppingCart} size=${28} /></div>
              <p className="empty-title">Votre commande est vide</p>
              <p className="empty-text">Ajoutez des plats depuis le menu.</p>
            </div>
          ` : html`
            <div className="cart-lines">
              ${cart.map((line) => html`
                <div className="cart-line" key=${line.id}>
                  <div className="cart-line-visual" aria-hidden="true"><span>${line.emoji}</span></div>
                  <div className="cart-line-main">
                    <div className="cart-line-top">
                      <span className="cart-line-name">${line.name}</span>
                      <span className="cart-line-price">${formatEur(line.price * line.qty)}</span>
                    </div>
                    <div className="cart-line-bottom">
                      <span className="cart-line-unit">${formatEur(line.price)}</span>
                      <div className="qty-control">
                        <button className="qty-btn" onClick=${() => updateQty(line.id, -1)} aria-label=${"Retirer " + line.name}><${Icon2} icon=${Minus} size=${14} /></button>
                        <span className="qty-val">${line.qty}</span>
                        <button className="qty-btn" onClick=${() => updateQty(line.id, 1)} aria-label=${"Ajouter " + line.name}><${Icon2} icon=${Plus} size=${14} /></button>
                      </div>
                    </div>
                  </div>
                </div>
              `)}
            </div>
            <div className="cart-summary">
              <div className="cart-summary-row total"><span>Total</span><span>${formatEur(cartTotal)}</span></div>
            </div>
            <div className="public-cart-points">
              <span>Points bonus</span>
              <span className="public-cart-points-value">${customerPoints} pts = Montant <strong>${formatEur(moneyFromPoints(customerPoints))}</strong></span>
            </div>
            <div className="public-cart-actions">
              <button className="btn btn-primary btn-pay" disabled=${cart.length === 0} onClick=${submitOrder}>
                <${Icon2} icon=${CircleCheck} size=${18} />
                <span>${activeOrderId ? "Mettre \xE0 jour la commande" : "Valider la commande"}</span>
              </button>
            </div>
          `}
        </div>
      </div>` : null}

      <div className=${"modal-overlay " + (askIdentity ? "is-open" : "")} aria-hidden=${!askIdentity}></div>
      <div className=${"modal " + (askIdentity ? "is-open" : "")} role="dialog" aria-modal="true" aria-hidden=${!askIdentity} aria-label="Identification client">
        ${askIdentity ? html`
          <div className="modal-card identity-card">
            <div className="modal-head">
              <div>
                <h3 className="panel-title">Bienvenue</h3>
                <p className="panel-sub">${identityStep === "phone" ? "Entrez votre num\xE9ro pour continuer." : "Nouveau num\xE9ro : entrez votre nom."}</p>
              </div>
            </div>
            <div className="modal-body">
              <div className="loyalty-note">
                <${Icon2} icon=${CircleCheck} size=${18} />
                <span>Votre numéro permettra de <strong>compter vos points de fidélité</strong>.</span>
              </div>

              ${identityStep === "phone" ? html`
                <form onSubmit=${submitPhoneStep}>
                  <div className="field">
                    <label className="field-label" htmlFor="cust-phone">Numéro de téléphone</label>
                    <input className="input" id="cust-phone" type="tel" placeholder="Saisissez votre numéro de téléphone" value=${phoneInput} onInput=${(e) => {
      setPhoneInput(e.target.value);
      setIdentityError("");
    }} autoComplete="tel" />
                    ${knownQrCustomer ? html`
                      <p className="field-hint success-hint">Bienvenue ${knownQrCustomer.name || "cher client"} !</p>
                    ` : null}
                  </div>
                  ${identityError ? html`<p className="form-error">${identityError}</p>` : null}
                  <div className="identity-actions">
                    <button type="submit" className="btn btn-primary">Continuer</button>
                  </div>
                </form>
              ` : html`
                <form onSubmit=${submitNameStep}>
                  <div className="field">
                    <label className="field-label">Numéro</label>
                    <input className="input" type="tel" value=${phoneInput} disabled />
                  </div>
                  <div className="field">
                    <label className="field-label" htmlFor="cust-name">Nom</label>
                    <input className="input" id="cust-name" type="text" placeholder="Ex. Aline" value=${nameInput} onInput=${(e) => setNameInput(e.target.value)} autoComplete="name" />
                    <p className="field-hint">Nouveau numéro : le nom sera enregistré.</p>
                  </div>
                  ${identityError ? html`<p className="form-error">${identityError}</p>` : null}
                  <div className="identity-actions identity-actions-split">
                    <button type="button" className="btn btn-secondary" onClick=${() => {
      setIdentityStep("phone");
      setIdentityError("");
    }}>Retour</button>
                    <button type="submit" className="btn btn-primary">Continuer vers le menu</button>
                  </div>
                </form>
              `}
            </div>
          </div>
        ` : null}
      </div>
    </div>
  `;
  }
  function TablesPage({ onRefresh, orders = [], tables = TABLES, setTables, showToast = () => {
  } }) {
    const safeOrders = Array.isArray(orders) ? orders : [];
    const [filter, setFilter] = (0, import_react3.useState)("all");
    const [qrTable, setQrTable] = (0, import_react3.useState)(null);
    const [adding, setAdding] = (0, import_react3.useState)(false);
    const [tableName, setTableName] = (0, import_react3.useState)("");
    const [tableSeats, setTableSeats] = (0, import_react3.useState)("4");
    const [tableZone, setTableZone] = (0, import_react3.useState)("");
    const [formError, setFormError] = (0, import_react3.useState)("");
    const [editingSeatsId, setEditingSeatsId] = (0, import_react3.useState)(null);
    const [editingSeatsValue, setEditingSeatsValue] = (0, import_react3.useState)("");
    const activeByTable = (0, import_react3.useMemo)(() => {
      const map = {};
      safeOrders.forEach((o) => {
        if (!o || !o.table) return;
        if (o.status === "paid" || o.status === "cancelled") return;
        const key = String(o.table).trim().toLowerCase();
        if (!map[key]) map[key] = { total: 0, count: 0 };
        map[key].total += Number(o.total) || 0;
        map[key].count += 1;
      });
      return map;
    }, [safeOrders]);
    const tableStats = (tableName2) => activeByTable[String(tableName2).trim().toLowerCase()] || { total: 0, count: 0 };
    const tableRows = tables.map((t2) => {
      const ordersForTable = safeOrders.filter((o) => String(o.table || "").trim().toLowerCase() === t2.name.trim().toLowerCase() && o.status !== "paid" && o.status !== "cancelled");
      const names = [...new Set(ordersForTable.map((o) => o.customer?.name).filter(Boolean))];
      const status = ordersForTable.length ? "occupied" : "free";
      return { ...t2, status, ordersForTable, customerNames: names };
    });
    const filtered = tableRows.filter((t2) => filter === "all" || t2.status === filter);
    const counts = {
      all: tables.length,
      free: tableRows.filter((t2) => t2.status === "free").length,
      occupied: tableRows.filter((t2) => t2.status === "occupied").length,
      activeOrders: Object.values(activeByTable).reduce((sum, row) => sum + row.count, 0)
    };
    const openAddTable = () => {
      setTableName(nextTableName(tables));
      setTableSeats("4");
      setTableZone("");
      setFormError("");
      setAdding(true);
    };
    const addTable = (e) => {
      e.preventDefault();
      const name = tableName.trim();
      const seats = Math.floor(Number(tableSeats));
      const zone = String(tableZone || "").trim();
      if (!name || !Number.isFinite(seats) || seats < 1) {
        setFormError("Indiquez un nom et au moins une place.");
        return;
      }
      if (tables.some((t2) => String(t2.name || "").trim().toLowerCase() === name.toLowerCase())) {
        setFormError("Ce nom de table existe d\xE9j\xE0.");
        return;
      }
      const next = [...tables, { id: "T" + Date.now(), name, seats, zone }];
      setTables(next);
      TABLES = next;
      saveTables(next);
      setTableName("");
      setTableSeats("4");
      setTableZone("");
      setFormError("");
      setAdding(false);
      showToast("Table ajout\xE9e.", "success", { title: "Validation" });
    };
    const removeTable = (table) => {
      if (table.ordersForTable.length) return;
      if (!window.confirm("Supprimer la table \xAB " + table.name + " \xBB ?")) return;
      const next = tables.filter((t2) => t2.id !== table.id);
      setTables(next);
      TABLES = next;
      saveTables(next);
      showToast("Table supprim\xE9e.", "success", { title: "Validation" });
    };
    const startEditSeats = (table) => {
      setEditingSeatsId(table.id);
      setEditingSeatsValue(String(table.seats ?? 2));
    };
    const cancelEditSeats = () => {
      setEditingSeatsId(null);
      setEditingSeatsValue("");
    };
    const commitEditSeats = (table) => {
      const seats = Math.floor(Number(editingSeatsValue));
      if (!Number.isFinite(seats) || seats < 1) {
        showToast("Nombre de places invalide.", "danger", { title: "Validation" });
        return;
      }
      if (seats === Number(table.seats)) {
        cancelEditSeats();
        return;
      }
      const next = tables.map((t2) => t2.id === table.id ? { ...t2, seats } : t2);
      setTables(next);
      TABLES = next;
      saveTables(next);
      cancelEditSeats();
      showToast("Nombre de places mis \xE0 jour.", "success", { title: "Validation" });
    };
    const openQr = (e, table) => {
      e.stopPropagation();
      setQrTable(table);
    };
    const closeQr = () => setQrTable(null);
    const qrUrl = qrTable ? menuUrlForTable(qrTable.name) : "";
    const copyLink = async () => {
      if (!qrUrl) return;
      try {
        await navigator.clipboard.writeText(qrUrl);
        showToast("Lien du menu copi\xE9.", "success", { title: "Validation" });
      } catch (err) {
        window.prompt("Copiez le lien du menu :", qrUrl);
      }
    };
    const downloadQrSvg = async () => {
      if (!qrTable || !qrUrl) return;
      try {
        const svg = await import_qrcode.default.toString(qrUrl, { type: "svg", errorCorrectionLevel: "H", margin: 2, width: 512 });
        const blobUrl = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
        const link = document.createElement("a");
        const safeName = String(qrTable.name || "table").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
        link.href = blobUrl;
        link.download = `menu-qr-${safeName || "table"}.svg`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1e3);
      } catch (error) {
        window.alert("Impossible de g\xE9n\xE9rer le QR code SVG.");
      }
    };
    return html`
    <${PullToRefresh} onRefresh=${onRefresh} className="page-scroll">
      <div className="page">
        <${SectionHeader}
          title="Plan de salle"
          subtitle="Les tables passent en occupé à la commande et se libèrent à l’encaissement."
          action=${html`<button className="btn btn-secondary" onClick=${openAddTable}><${Icon2} icon=${Plus} size=${18} /><span>Ajouter une table</span></button>`}
        />

        <div className="table-stats">
          <div className="mini-stat"><span className="mini-stat-value">${counts.free}</span><span className="mini-stat-label">Libres</span></div>
          <div className="mini-stat"><span className="mini-stat-value">${counts.occupied}</span><span className="mini-stat-label">Occupées</span></div>
          <div className="mini-stat"><span className="mini-stat-value">${counts.activeOrders}</span><span className="mini-stat-label">Commandes actives</span></div>
          <div className="mini-stat"><span className="mini-stat-value">${counts.all}</span><span className="mini-stat-label">Total</span></div>
        </div>

        <div className="category-chips">
          ${[
      { id: "all", label: "Toutes" },
      { id: "free", label: "Libres" },
      { id: "occupied", label: "Occup\xE9es" }
    ].map((f) => html`
            <button key=${f.id} className=${"chip " + (filter === f.id ? "is-active" : "")} onClick=${() => setFilter(f.id)}>${f.label}</button>
          `)}
        </div>

        <div className="tables-grid">
          ${filtered.map((t2) => {
      const st = tableStatusInfo(t2.status);
      const url = menuUrlForTable(t2.name);
      const s = tableStats(t2.name);
      const hasOngoing = s.count > 0;
      return html`
              <div className=${"table-card tone-" + st.tone} key=${t2.id}>
                <div className="table-card-main">
                  <div className="table-card-top">
                    <div className="table-card-title-wrap">
                      <span className="table-card-name">${t2.name}</span>
                      ${t2.zone ? html`<span className="table-zone-pill">${t2.zone}</span>` : null}
                    </div>
                    <span className=${"table-status-dot dot-" + st.tone}></span>
                  </div>
                  <div className="table-card-mid">
                    <div className="table-card-icon"><${Icon2} icon=${RestaurantTableIcon} size=${26} /></div>
                    <div className="table-card-meta-block">
                      ${editingSeatsId === t2.id ? html`
                        <div className="table-seats-editor" onClick=${(e) => e.stopPropagation()}>
                          <button type="button" className="table-seats-step" aria-label="Diminuer les places" onClick=${() => setEditingSeatsValue(String(Math.max(1, (Math.floor(Number(editingSeatsValue)) || 1) - 1)))}><${Icon2} icon=${Minus} size=${14} /></button>
                          <input className="input table-seats-input" type="number" min="1" step="1" value=${editingSeatsValue} onInput=${(e) => setEditingSeatsValue(e.target.value)} onKeyDown=${(e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          commitEditSeats(t2);
        }
        if (e.key === "Escape") {
          e.preventDefault();
          cancelEditSeats();
        }
      }} aria-label=${"Nombre de places " + t2.name} />
                          <button type="button" className="table-seats-step" aria-label="Augmenter les places" onClick=${() => setEditingSeatsValue(String((Math.floor(Number(editingSeatsValue)) || 0) + 1))}><${Icon2} icon=${Plus} size=${14} /></button>
                          <button type="button" className="btn btn-primary btn-sm table-seats-save" onClick=${() => commitEditSeats(t2)}>OK</button>
                          <button type="button" className="btn btn-ghost btn-sm table-seats-cancel" onClick=${cancelEditSeats}>Annuler</button>
                        </div>
                      ` : html`
                        <button type="button" className="table-card-seats is-editable" onClick=${(e) => {
        e.stopPropagation();
        startEditSeats(t2);
      }} title="Modifier le nombre de places" aria-label=${"Modifier le nombre de places de " + t2.name}>
                          <${Icon2} icon=${Users} size=${14} />
                          <span>${t2.seats} places</span>
                          <${Icon2} icon=${Pen} size=${13} className="table-card-seats-edit" />
                        </button>
                      `}
                      <span className=${"table-card-status-label status-" + st.tone}>${st.label}</span>
                    </div>
                  </div>
                  <div className="table-card-bottom">
                    <div className="table-card-amount-wrap">
                      ${hasOngoing ? html`<span className="table-card-amount">${formatEur(s.total)}</span>` : html`<span className="table-card-amount muted">Aucune commande en cours</span>`}
                      ${s.count > 1 ? html`<span className="table-card-clients">${s.count} clients ont commandé</span>` : null}
                      ${s.count === 1 ? html`<span className="table-card-clients">1 commande en cours</span>` : null}
                      ${t2.customerNames.length ? html`<span className="table-card-clients">${t2.customerNames.join(", ")}</span>` : hasOngoing ? html`<span className="table-card-clients">Client non renseigné</span>` : null}
                    </div>
                  </div>
                </div>

                <div className="table-card-qr">
                  <div className="table-card-qr-thumb">
                    <${QrCodeImage} value=${url} size=${72} label=${"QR code " + t2.name} />
                  </div>
                  <div className="table-card-qr-actions">
                    <p className="table-card-qr-label">Menu QR</p>
                    <div className="table-card-qr-buttons">
                      <button className="btn btn-secondary btn-sm" onClick=${(e) => openQr(e, t2)}>
                        <${Icon2} icon=${QrCode} size=${16} />
                        <span>Voir QR code</span>
                      </button>
                      <a className="btn btn-ghost btn-sm" href=${url} target="_blank" rel="noopener noreferrer" onClick=${(e) => e.stopPropagation()}>
                        <span>Ouvrir</span>
                      </a>
                      ${!hasOngoing ? html`<button className="btn btn-ghost btn-sm" onClick=${() => removeTable(t2)}>Supprimer</button>` : null}
                    </div>
                  </div>
                </div>
              </div>
            `;
    })}
        </div>
        <p className="help-note"><${Icon2} icon=${CircleHelp} size=${16} /> Le statut est calculé à partir des commandes non encaissées. Le QR code ouvre le menu de la table.</p>
      </div>
    <//>

    <div className=${"modal-overlay " + (qrTable ? "is-open" : "")} onClick=${closeQr} aria-hidden=${!qrTable}></div>
    <div className=${"modal " + (qrTable ? "is-open" : "")} role="dialog" aria-modal="true" aria-hidden=${!qrTable} aria-label=${qrTable ? "QR code " + qrTable.name : "QR code"}>
      ${qrTable ? html`
        <div className="modal-card">
          <div className="modal-head">
            <div>
              <h3 className="panel-title">QR code · ${qrTable.name}</h3>
              <p className="panel-sub">Scannez pour ouvrir le menu de cette table.</p>
            </div>
            <button className="icon-btn" onClick=${closeQr} aria-label="Fermer">
              <${Icon2} icon=${X} size=${22} />
            </button>
          </div>
          <div className="modal-body qr-modal-body">
            <div className="qr-modal-code">
              <${QrCodeImage} value=${qrUrl} size=${240} label=${"QR code menu " + qrTable.name} />
            </div>
            <p className="qr-modal-url">${qrUrl}</p>
            <div className="qr-modal-actions">
              <a className="btn btn-primary" href=${qrUrl} target="_blank" rel="noopener noreferrer">
                <${Icon2} icon=${Eye} size=${18} />
                <span>Ouvrir le menu</span>
              </a>
              <button className="btn btn-secondary" onClick=${copyLink}>
                <${Icon2} icon=${ClipboardList} size=${18} />
                <span>Copier le lien</span>
              </button>
              <button className="btn btn-secondary" onClick=${downloadQrSvg}>
                <${Icon2} icon=${Download} size=${18} />
                <span>Télécharger SVG</span>
              </button>
            </div>
          </div>
        </div>
      ` : null}
    </div>

    <div className=${"modal-overlay " + (adding ? "is-open" : "")} onClick=${() => {
      setAdding(false);
      setFormError("");
    }} aria-hidden=${!adding}></div>
    <div className=${"modal " + (adding ? "is-open" : "")} role="dialog" aria-modal="true" aria-hidden=${!adding} aria-label="Ajouter une table">
      ${adding ? html`<div className="modal-card"><div className="modal-head"><div><h3 className="panel-title">Nouvelle table</h3><p className="panel-sub">Ajoutez une table au plan de salle.</p></div><button className="icon-btn" onClick=${() => {
      setAdding(false);
      setFormError("");
    }} aria-label="Fermer"><${Icon2} icon=${X} size=${20} /></button></div><div className="modal-body"><form onSubmit=${addTable}>
        <div className="field"><label className="field-label" htmlFor="table-name">Nom de la table</label><input className="input" id="table-name" value=${tableName} onInput=${(e) => setTableName(e.target.value)} placeholder="Ex. Table 7" /><p className="field-hint">Le nom est proposé automatiquement selon la numérotation.</p></div>
        <div className="field"><label className="field-label" htmlFor="table-seats">Nombre de places</label><input className="input" id="table-seats" type="number" min="1" step="1" value=${tableSeats} onInput=${(e) => setTableSeats(e.target.value)} /></div>
        <div className="field"><label className="field-label" htmlFor="table-zone">Rubrique / zone (optionnel)</label><input className="input" id="table-zone" value=${tableZone} onInput=${(e) => setTableZone(e.target.value)} placeholder="Ex. Intérieur, Terrasse, Rooftop" /><p className="field-hint">Permet d’indiquer l’emplacement de la table.</p></div>
        ${formError ? html`<p className="form-error">${formError}</p>` : null}
        <div className="form-actions"><button className="btn btn-secondary" type="button" onClick=${() => {
      setAdding(false);
      setFormError("");
    }}>Annuler</button><button className="btn btn-primary" type="submit">Ajouter la table</button></div></form></div></div>` : null}
    </div>
  `;
  }
  function MenuPage({ onRefresh, showToast = () => {
  } }) {
    const [q, setQ] = (0, import_react3.useState)("");
    const [cat, setCat] = (0, import_react3.useState)("all");
    const [products, setProducts] = (0, import_react3.useState)(() => loadProducts());
    const [menuCategories, setMenuCategories] = (0, import_react3.useState)(() => loadMenuCategories());
    const [addingCategory, setAddingCategory] = (0, import_react3.useState)(false);
    const [newCategoryName, setNewCategoryName] = (0, import_react3.useState)("");
    const [categoryError, setCategoryError] = (0, import_react3.useState)("");
    const [editingProduct, setEditingProduct] = (0, import_react3.useState)(null);
    const [isNewProduct, setIsNewProduct] = (0, import_react3.useState)(false);
    const [editName, setEditName] = (0, import_react3.useState)("");
    const [editPrice, setEditPrice] = (0, import_react3.useState)("");
    const [editStock, setEditStock] = (0, import_react3.useState)("");
    const [editCategory, setEditCategory] = (0, import_react3.useState)("plats");
    const [productError, setProductError] = (0, import_react3.useState)("");
    (0, import_react3.useEffect)(() => {
      const next = loadProducts();
      setProducts(next);
      setMenuCategories(loadMenuCategories(next));
    }, []);
    const filtered = products.filter((p) => (cat === "all" || p.cat === cat) && p.name.toLowerCase().includes(q.toLowerCase()));
    const openEditProduct = (p) => {
      setEditingProduct(p);
      setIsNewProduct(false);
      setEditName(p.name);
      setEditPrice(String(p.price));
      setEditStock(String(p.stock ?? 0));
      setEditCategory(p.cat || "plats");
    };
    const openNewProduct = () => {
      setEditingProduct({ id: "", name: "", price: 0, stock: 0, cat: "plats", color: "#f6efe8", emoji: "\u{1F37D}\uFE0F" });
      setIsNewProduct(true);
      setEditName("");
      setEditPrice("");
      setEditStock("0");
      setEditCategory("plats");
      setProductError("");
    };
    const saveProduct = (e) => {
      e.preventDefault();
      if (!editingProduct) return;
      const name = editName.trim();
      const price = Number(editPrice);
      const stock = Math.max(0, Math.floor(Number(editStock) || 0));
      if (!name || !Number.isFinite(price) || price < 0) {
        setProductError("V\xE9rifiez le nom et le prix.");
        return;
      }
      setProducts((prev) => {
        const product = { ...editingProduct, id: isNewProduct ? "p" + Date.now() : editingProduct.id, name, price, stock, cat: editCategory };
        const next = isNewProduct ? [...prev, product] : prev.map((p) => p.id === editingProduct.id ? product : p);
        saveProducts(next);
        PRODUCTS = next;
        return next;
      });
      setEditingProduct(null);
      setProductError("");
      showToast(isNewProduct ? "Produit ajout\xE9." : "Produit mis \xE0 jour.", "success", { title: "Validation" });
    };
    const deleteProduct = () => {
      if (!editingProduct) return;
      if (!window.confirm("Supprimer le produit \xAB " + editingProduct.name + " \xBB ?")) return;
      const id = editingProduct.id;
      setProducts((prev) => {
        const next = prev.filter((p) => p.id !== id);
        saveProducts(next);
        PRODUCTS = next;
        return next;
      });
      setEditingProduct(null);
      setProductError("");
      showToast("Produit supprim\xE9.", "success", { title: "Validation" });
    };
    const addMenuCategory = (e) => {
      e.preventDefault();
      const label = newCategoryName.trim();
      if (!label) {
        setCategoryError("Saisissez un nom de cat\xE9gorie.");
        return;
      }
      if (menuCategories.some((item) => item.label.toLocaleLowerCase("fr") === label.toLocaleLowerCase("fr"))) {
        setCategoryError("Cette cat\xE9gorie existe d\xE9j\xE0.");
        return;
      }
      const category = { id: menuCategoryId(label), label, icon: Utensils };
      if (menuCategories.some((item) => item.id === category.id)) {
        setCategoryError("Cette cat\xE9gorie existe d\xE9j\xE0.");
        return;
      }
      const next = [...menuCategories, category];
      setMenuCategories(next);
      saveMenuCategories(next);
      setCat(category.id);
      setEditCategory(category.id);
      setNewCategoryName("");
      setCategoryError("");
      setAddingCategory(false);
      showToast("Cat\xE9gorie ajout\xE9e.", "success", { title: "Validation" });
    };
    const deleteMenuCategory = (category) => {
      if (!category || !window.confirm("Supprimer le filtre \xAB " + category.label + " \xBB ? Les produits concern\xE9s seront d\xE9plac\xE9s dans Plats.")) return;
      const nextProducts = products.map((product) => product.cat === category.id ? { ...product, cat: "plats" } : product);
      saveProducts(nextProducts);
      PRODUCTS = nextProducts;
      setProducts(nextProducts);
      const nextCategories = menuCategories.filter((item) => item.id !== category.id);
      saveMenuCategories(nextCategories);
      setMenuCategories(nextCategories);
      if (cat === category.id) setCat("all");
      showToast("Cat\xE9gorie supprim\xE9e.", "success", { title: "Validation" });
    };
    return html`
    <${PullToRefresh} onRefresh=${onRefresh} className="page-scroll">
      <div className="page">
        <${SectionHeader}
          title="Menu"
          subtitle="Gérez vos produits, catégories et disponibilités."
          action=${html`<button className="btn btn-primary" onClick=${openNewProduct}><${Icon2} icon=${Plus} size=${18} /><span>Ajouter un produit</span></button>`}
        />

        <div className="toolbar">
          <div className="toolbar-left">
            <div className="input-wrap toolbar-search">
              <span className="input-icon"><${Icon2} icon=${Search} size=${18} /></span>
              <input className="input has-icon" type="search" placeholder="Rechercher un produit…" value=${q} onInput=${(e) => setQ(e.target.value)} />
            </div>
          </div>
        </div>

        <div className="category-chips">
          ${menuCategories.map((c) => html`
            <span key=${c.id} className="category-chip-wrap"><button className=${"chip " + (cat === c.id ? "is-active" : "")} onClick=${() => setCat(c.id)}>
              <${Icon2} icon=${c.icon} size=${16} /><span>${c.label}</span>
            </button>${!CATEGORIES.some((builtin) => builtin.id === c.id) ? html`<button className="icon-btn category-delete-btn" type="button" onClick=${(e) => {
      e.stopPropagation();
      deleteMenuCategory(c);
    }} aria-label=${"Supprimer le filtre " + c.label}><${Icon2} icon=${X} size=${14} /></button>` : null}</span>
          `)}
          <button className="btn btn-secondary btn-sm" type="button" onClick=${() => {
      setNewCategoryName("");
      setCategoryError("");
      setAddingCategory(true);
    }}><${Icon2} icon=${Plus} size=${16} /><span>Ajouter une catégorie</span></button>
        </div>

        <div className="panel">
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Produit</th>
                  <th className="hide-mobile">Catégorie</th>
                  <th>Prix</th>
                  <th className="hide-mobile">Stock</th>
                  <th>Statut</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.map((p) => html`
                  <tr key=${p.id} className="row-clickable" onClick=${() => openEditProduct(p)} onKeyDown=${(e) => {
      if (e.key === "Enter") openEditProduct(p);
    }} tabIndex="0">
                    <td>
                      <div className="product-cell">
                        <span className="product-cell-emoji" style=${{ background: p.color }}>${p.emoji}</span>
                        <div>
                          <button className="cell-main product-edit-link" onClick=${() => openEditProduct(p)}>${p.name}</button>
                      <div className="cell-sub show-mobile-only">${menuCategories.find((c) => c.id === p.cat)?.label || ""}</div>
                        </div>
                      </div>
                    </td>
                    <td className="hide-mobile">${menuCategories.find((c) => c.id === p.cat)?.label || ""}</td>
                    <td className="cell-main">${formatEur(p.price)}</td>
                    <td className="hide-mobile">${p.stock}</td>
                    <td>
                      ${p.stock > 10 ? html`<span className="pill pill-success"><span className="status-dot"></span>Disponible</span>` : html`<span className="pill pill-warn"><span className="status-dot"></span>Stock bas</span>`}
                    </td>
                    <td><button className="btn btn-secondary btn-sm" onClick=${() => openEditProduct(p)}>Modifier</button></td>
                  </tr>
                `)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className=${"modal-overlay " + (editingProduct ? "is-open" : "")} onClick=${() => setEditingProduct(null)} aria-hidden=${!editingProduct}></div>
      <div className=${"modal " + (editingProduct ? "is-open" : "")} role="dialog" aria-modal="true" aria-hidden=${!editingProduct} aria-label=${isNewProduct ? "Ajouter un produit" : "Modifier un produit"}>
        ${editingProduct ? html`<div className="modal-card"><div className="modal-head"><div><h3 className="panel-title">${isNewProduct ? "Ajouter un produit" : "Modifier le produit"}</h3><p className="panel-sub">Ces informations seront utilisées à la caisse et sur le menu QR.</p></div><button className="icon-btn" onClick=${() => setEditingProduct(null)} aria-label="Fermer"><${Icon2} icon=${X} size=${20} /></button></div><div className="modal-body"><form onSubmit=${saveProduct}><div className="field"><label className="field-label" htmlFor="menu-prod-name">Nom</label><input className="input" id="menu-prod-name" value=${editName} onInput=${(e) => setEditName(e.target.value)} /></div><div className="field"><label className="field-label" htmlFor="menu-prod-cat">Catégorie</label><select className="input" id="menu-prod-cat" value=${editCategory} onChange=${(e) => setEditCategory(e.target.value)}>${menuCategories.filter((c) => c.id !== "all").map((c) => html`<option key=${c.id} value=${c.id}>${c.label}</option>`)}</select></div><div className="field"><label className="field-label" htmlFor="menu-prod-price">Prix (${getCurrencyMeta().symbol})</label><input className="input" id="menu-prod-price" type="number" min="0" step="0.01" value=${editPrice} onInput=${(e) => setEditPrice(e.target.value)} /></div><div className="field"><label className="field-label" htmlFor="menu-prod-stock">Quantité disponible</label><input className="input" id="menu-prod-stock" type="number" min="0" step="1" value=${editStock} onInput=${(e) => setEditStock(e.target.value)} /></div>${productError ? html`<p className="form-error">${productError}</p>` : null}<div className="form-actions">${!isNewProduct ? html`<button className="btn btn-danger" type="button" onClick=${deleteProduct}>Supprimer</button>` : null}<button className="btn btn-secondary" type="button" onClick=${() => setEditingProduct(null)}>Annuler</button><button className="btn btn-primary" type="submit">Enregistrer</button></div></form></div></div>` : null}
      </div>
      <div className=${"modal-overlay " + (addingCategory ? "is-open" : "")} onClick=${() => setAddingCategory(false)} aria-hidden=${!addingCategory}></div>
      <div className=${"modal " + (addingCategory ? "is-open" : "")} role="dialog" aria-modal="true" aria-hidden=${!addingCategory} aria-label="Ajouter une catégorie au menu">
        ${addingCategory ? html`<div className="modal-card"><div className="modal-head"><div><h3 className="panel-title">Nouvelle catégorie</h3><p className="panel-sub">Elle sera disponible dans le menu admin et le menu client.</p></div><button className="icon-btn" type="button" onClick=${() => setAddingCategory(false)} aria-label="Fermer"><${Icon2} icon=${X} size=${20} /></button></div><div className="modal-body"><form onSubmit=${addMenuCategory}><div className="field"><label className="field-label" htmlFor="menu-category-name">Nom de la catégorie</label><input className="input" id="menu-category-name" value=${newCategoryName} onInput=${(e) => setNewCategoryName(e.target.value)} placeholder="Ex. Softs" /></div>${categoryError ? html`<p className="form-error">${categoryError}</p>` : null}<div className="form-actions"><button className="btn btn-secondary" type="button" onClick=${() => setAddingCategory(false)}>Annuler</button><button className="btn btn-primary" type="submit">Ajouter</button></div></form></div></div>` : null}
      </div>
    <//>
  `;
  }
  function ClientsPage({ onRefresh }) {
    const [q, setQ] = (0, import_react3.useState)("");
    syncCustomersFromStorage();
    const rows = getCustomerStats().filter((c) => {
      const hay = `${c.name || ""} ${c.phone || ""}`.toLowerCase();
      return hay.includes(q.toLowerCase());
    });
    const totalSpent = rows.reduce((s, c) => s + (Number(c.spent) || 0), 0);
    return html`
    <${PullToRefresh} onRefresh=${onRefresh} className="page-scroll">
      <div className="page">
        <${SectionHeader} title="Clients" subtitle="Coordonnées, points de fidélité et total dépensé." />
        <div className="stats-grid">
          <div className="stat-card"><div className="stat-top"><div className="stat-icon tone-brand"><${Icon2} icon=${Users} size=${20} /></div></div><div className="stat-value">${rows.length}</div><div className="stat-label">Clients</div></div>
          <div className="stat-card"><div className="stat-top"><div className="stat-icon tone-success"><${Icon2} icon=${Wallet} size=${20} /></div></div><div className="stat-value">${formatEur(totalSpent)}</div><div className="stat-label">Total dépensé</div></div>
        </div>
        <div className="toolbar">
          <div className="toolbar-left">
            <div className="input-wrap toolbar-search">
              <span className="input-icon"><${Icon2} icon=${Search} size=${18} /></span>
              <input className="input has-icon" type="search" placeholder="Rechercher un client (nom ou numéro)..." value=${q} onInput=${(e) => setQ(e.target.value)} />
            </div>
          </div>
        </div>
        <div className="panel">
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Client</th><th>Téléphone</th><th>Points</th><th>Valeur points</th><th>Total dépensé</th><th>Commandes</th></tr></thead>
              <tbody>
                ${rows.map((c) => html`
                  <tr key=${c.phone}>
                    <td className="cell-main">${c.name || "\u2014"}</td>
                    <td>${c.phone || "\u2014"}</td>
                    <td><span className="pill pill-brand">${c.points} pt${c.points > 1 ? "s" : ""}</span></td>
                    <td>${formatEur(moneyFromPoints(c.points))}</td>
                    <td className="cell-main">${formatEur(c.spent)}</td>
                    <td>${c.orderCount}</td>
                  </tr>
                `)}
              </tbody>
            </table>
          </div>
          ${rows.length === 0 ? html`<div className="empty-inline-pad"><${EmptyState} icon=${Users} title="Aucun client" text="Les clients apparaîtront après une vente ou une commande QR." /></div>` : null}
        </div>
      </div>
    <//>
  `;
  }
  function StocksPage({ onRefresh, showToast = () => {
  } }) {
    const [q, setQ] = (0, import_react3.useState)("");
    const [items, setItems] = (0, import_react3.useState)(() => loadStock());
    const [categories, setCategories] = (0, import_react3.useState)(() => loadStockCategories());
    const [categoryFilter, setCategoryFilter] = (0, import_react3.useState)("all");
    const [editing, setEditing] = (0, import_react3.useState)(null);
    const [isNew, setIsNew] = (0, import_react3.useState)(false);
    const [name, setName] = (0, import_react3.useState)("");
    const [category, setCategory] = (0, import_react3.useState)("Frais");
    const [qty, setQty] = (0, import_react3.useState)("0");
    const [unit, setUnit] = (0, import_react3.useState)("kg");
    const [min, setMin] = (0, import_react3.useState)("0");
    const [error, setError] = (0, import_react3.useState)("");
    const [addingCategory, setAddingCategory] = (0, import_react3.useState)(false);
    const [newCategoryName, setNewCategoryName] = (0, import_react3.useState)("");
    const [categoryError, setCategoryError] = (0, import_react3.useState)("");
    const filtered = items.filter((s) => s.name.toLowerCase().includes(q.toLowerCase()) && (categoryFilter === "all" || s.cat.toLocaleLowerCase("fr") === categoryFilter.toLocaleLowerCase("fr")));
    const criticalCount = items.filter((s) => Number(s.qty) < Number(s.min)).length;
    const openNew = () => {
      setEditing({});
      setIsNew(true);
      setName("");
      setCategory("Frais");
      setQty("0");
      setUnit("kg");
      setMin("0");
      setError("");
    };
    const openEdit = (s) => {
      setEditing(s);
      setIsNew(false);
      setName(s.name);
      setCategory(s.cat);
      setQty(String(s.qty));
      setUnit(s.unit);
      setMin(String(s.min));
      setError("");
    };
    const addCategory = (e) => {
      e.preventDefault();
      const cleanName = newCategoryName.trim();
      if (!cleanName) {
        setCategoryError("Saisissez un nom de cat\xE9gorie.");
        return;
      }
      if (categories.some((value) => value.toLocaleLowerCase("fr") === cleanName.toLocaleLowerCase("fr"))) {
        setCategoryError("Cette cat\xE9gorie existe d\xE9j\xE0.");
        return;
      }
      const next = uniqueCategoryNames([...categories, cleanName]);
      setCategories(next);
      saveStockCategories(next);
      setCategoryFilter(cleanName);
      setCategory(cleanName);
      setNewCategoryName("");
      setCategoryError("");
      setAddingCategory(false);
      showToast("Cat\xE9gorie ajout\xE9e.", "success", { title: "Validation" });
    };
    const deleteCategory = (value) => {
      if (!value || value.toLocaleLowerCase("fr") === "frais" || !window.confirm("Supprimer le filtre \xAB " + value + " \xBB ? Les articles concern\xE9s seront d\xE9plac\xE9s dans Frais.")) return;
      const nextItems = items.map((item) => item.cat.toLocaleLowerCase("fr") === value.toLocaleLowerCase("fr") ? { ...item, cat: "Frais" } : item);
      const nextCategories = categories.filter((item) => item.toLocaleLowerCase("fr") !== value.toLocaleLowerCase("fr"));
      setItems(nextItems);
      saveStock(nextItems);
      setCategories(nextCategories);
      saveStockCategories(nextCategories);
      if (categoryFilter.toLocaleLowerCase("fr") === value.toLocaleLowerCase("fr")) setCategoryFilter("all");
      if (category.toLocaleLowerCase("fr") === value.toLocaleLowerCase("fr")) setCategory("Frais");
      showToast("Cat\xE9gorie supprim\xE9e.", "success", { title: "Validation" });
    };
    const saveItem = (e) => {
      e.preventDefault();
      const cleanName = name.trim(), cleanCategory = category.trim(), amount = Number(qty), threshold = Number(min);
      if (!cleanName || !cleanCategory || !Number.isFinite(amount) || amount < 0 || !Number.isFinite(threshold) || threshold < 0 || !unit.trim()) {
        setError("V\xE9rifiez le nom, la cat\xE9gorie, les quantit\xE9s et l\u2019unit\xE9.");
        return;
      }
      const item = { id: isNew ? "s" + Date.now() : editing.id, name: cleanName, cat: cleanCategory, qty: amount, unit: unit.trim(), min: threshold, status: amount < threshold ? amount <= threshold / 2 ? "critical" : "low" : "ok" };
      const next = isNew ? [...items, item] : items.map((s) => s.id === editing.id ? item : s);
      const nextCategories = uniqueCategoryNames([...categories, cleanCategory]);
      setCategories(nextCategories);
      saveStockCategories(nextCategories);
      setItems(next);
      saveStock(next);
      setEditing(null);
      setError("");
      showToast(isNew ? "Article de stock ajout\xE9." : "Stock mis \xE0 jour.", "success", { title: "Validation" });
    };
    const deleteItem = () => {
      if (!editing || !window.confirm("Supprimer l\u2019article de stock \xAB " + editing.name + " \xBB ?")) return;
      const next = items.filter((s) => s.id !== editing.id);
      setItems(next);
      saveStock(next);
      setEditing(null);
      showToast("Article de stock supprim\xE9.", "success", { title: "Validation" });
    };
    const stockPill = (s) => {
      if (Number(s.qty) < Number(s.min) && Number(s.qty) <= Number(s.min) / 2) return html`<span className="pill pill-danger"><span className="status-dot"></span>Critique</span>`;
      if (Number(s.qty) < Number(s.min)) return html`<span className="pill pill-warn"><span className="status-dot"></span>Bas</span>`;
      return html`<span className="pill pill-success"><span className="status-dot"></span>OK</span>`;
    };
    return html`
    <${PullToRefresh} onRefresh=${onRefresh} className="page-scroll">
      <div className="page">
        <${SectionHeader}
          title="Stocks"
          subtitle="Suivez les niveaux de stock et les alertes."
          action=${html`<button className="btn btn-primary" onClick=${openNew}><${Icon2} icon=${Plus} size=${18} /><span>Ajouter un article</span></button>`}
        />

        <div className="stock-alerts">
            ${criticalCount > 0 ? html`<div className="alert-banner danger">
            <${Icon2} icon=${CircleAlert} size=${20} />
            <div className="alert-banner-text">
              <strong>${criticalCount} article${criticalCount > 1 ? "s" : ""} sous le seuil minimum</strong>
              <span>${items.filter((s) => Number(s.qty) < Number(s.min)).map((s) => s.name).join(", ")} — réapprovisionnement recommandé.</span>
            </div>
            </div>` : null}
        </div>

        <div className="toolbar">
          <div className="toolbar-left">
            <div className="input-wrap toolbar-search">
              <span className="input-icon"><${Icon2} icon=${Search} size=${18} /></span>
              <input className="input has-icon" type="search" placeholder="Rechercher un ingrédient…" value=${q} onInput=${(e) => setQ(e.target.value)} />
            </div>
          </div>
        </div>

        <div className="category-chips" aria-label="Filtrer le stock par catégorie">
          <button className=${"chip " + (categoryFilter === "all" ? "is-active" : "")} onClick=${() => setCategoryFilter("all")}>Toutes</button>
          ${categories.map((value) => html`<span key=${value} className="category-chip-wrap"><button className=${"chip " + (categoryFilter.toLocaleLowerCase("fr") === value.toLocaleLowerCase("fr") ? "is-active" : "")} onClick=${() => setCategoryFilter(value)}>${value}</button>${value.toLocaleLowerCase("fr") !== "frais" ? html`<button className="icon-btn category-delete-btn" type="button" onClick=${(e) => {
      e.stopPropagation();
      deleteCategory(value);
    }} aria-label=${"Supprimer le filtre " + value}><${Icon2} icon=${X} size=${14} /></button>` : null}</span>`)}
          <button className="btn btn-secondary btn-sm" onClick=${() => {
      setAddingCategory(true);
      setNewCategoryName("");
      setCategoryError("");
    }}><${Icon2} icon=${Plus} size=${16} /><span>Ajouter une catégorie</span></button>
        </div>

        <div className="panel">
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Article</th>
                  <th className="hide-mobile">Catégorie</th>
                  <th>Quantité</th>
                  <th className="hide-mobile">Seuil min.</th>
                  <th>Statut</th><th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.map((s) => html`
                  <tr key=${s.id} className="row-clickable" tabIndex="0" aria-label=${"Modifier l\u2019article de stock " + s.name} onClick=${() => openEdit(s)} onKeyDown=${(e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openEdit(s);
      }
    }}>
                    <td className="cell-main">${s.name}</td>
                    <td className="hide-mobile">${s.cat}</td>
                    <td>
                      <div className="cell-main">${s.qty} ${s.unit}</div>
                      <div className="cell-sub show-mobile-only">Seuil ${s.min} ${s.unit}</div>
                    </td>
                    <td className="hide-mobile muted">${s.min} ${s.unit}</td>
                    <td>${stockPill(s)}</td><td><button className="btn btn-secondary btn-sm" onClick=${(e) => {
      e.stopPropagation();
      openEdit(s);
    }}>Modifier</button></td>
                  </tr>
                `)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className=${"modal-overlay " + (editing ? "is-open" : "")} onClick=${() => setEditing(null)} aria-hidden=${!editing}></div>
      <div className=${"modal " + (editing ? "is-open" : "")} role="dialog" aria-modal="true" aria-hidden=${!editing} aria-label=${isNew ? "Ajouter un article de stock" : "Modifier un article de stock"}>
        ${editing ? html`<div className="modal-card"><div className="modal-head"><div><h3 className="panel-title">${isNew ? "Ajouter un article" : "Modifier le stock"}</h3><p className="panel-sub">Le statut est calculé à partir du seuil minimum.</p></div><button className="icon-btn" onClick=${() => setEditing(null)} aria-label="Fermer"><${Icon2} icon=${X} size=${20} /></button></div><div className="modal-body"><form onSubmit=${saveItem}><div className="field"><label className="field-label" htmlFor="stock-name">Nom de l’article</label><input className="input" id="stock-name" value=${name} onInput=${(e) => setName(e.target.value)} /></div><div className="field"><label className="field-label" htmlFor="stock-cat">Catégorie</label><select className="input" id="stock-cat" value=${category} onChange=${(e) => setCategory(e.target.value)}>${categories.map((value) => html`<option key=${value} value=${value}>${value}</option>`)}</select></div><div className="field"><label className="field-label" htmlFor="stock-qty">Quantité actuelle</label><input className="input" id="stock-qty" type="number" min="0" step="0.1" value=${qty} onInput=${(e) => setQty(e.target.value)} /></div><div className="field"><label className="field-label" htmlFor="stock-unit">Unité</label><input className="input" id="stock-unit" value=${unit} onInput=${(e) => setUnit(e.target.value)} placeholder="kg, L, pcs" /></div><div className="field"><label className="field-label" htmlFor="stock-min">Seuil minimum</label><input className="input" id="stock-min" type="number" min="0" step="0.1" value=${min} onInput=${(e) => setMin(e.target.value)} /></div>${error ? html`<p className="form-error">${error}</p>` : null}<div className="form-actions">${!isNew ? html`<button className="btn btn-danger" type="button" onClick=${deleteItem}>Supprimer</button>` : null}<button className="btn btn-secondary" type="button" onClick=${() => setEditing(null)}>Annuler</button><button className="btn btn-primary" type="submit">Enregistrer</button></div></form></div></div>` : null}
      </div>
      <div className=${"modal-overlay " + (addingCategory ? "is-open" : "")} onClick=${() => setAddingCategory(false)} aria-hidden=${!addingCategory}></div>
      <div className=${"modal " + (addingCategory ? "is-open" : "")} role="dialog" aria-modal="true" aria-hidden=${!addingCategory} aria-label="Ajouter une catégorie de stock">
        ${addingCategory ? html`<div className="modal-card"><div className="modal-head"><div><h3 className="panel-title">Nouvelle catégorie</h3><p className="panel-sub">Exemples : Softs, Liqueurs, Épicerie.</p></div><button className="icon-btn" type="button" onClick=${() => setAddingCategory(false)} aria-label="Fermer"><${Icon2} icon=${X} size=${20} /></button></div><div className="modal-body"><form onSubmit=${addCategory}><div className="field"><label className="field-label" htmlFor="stock-category-name">Nom de la catégorie</label><input className="input" id="stock-category-name" value=${newCategoryName} onInput=${(e) => setNewCategoryName(e.target.value)} placeholder="Ex. Softs" autoFocus /></div>${categoryError ? html`<p className="form-error">${categoryError}</p>` : null}<div className="form-actions"><button className="btn btn-secondary" type="button" onClick=${() => setAddingCategory(false)}>Annuler</button><button className="btn btn-primary" type="submit">Ajouter</button></div></form></div></div>` : null}
      </div>
    <//>
  `;
  }
  function ReportsPage({ onRefresh, orders = [] }) {
    const [days, setDays] = (0, import_react3.useState)(7);
    const now = Date.now();
    const start = now - days * 24 * 60 * 60 * 1e3;
    const inPeriod = orders.filter((o) => {
      const date = Date.parse(o.createdAt || "") || now;
      return date >= start && date <= now;
    });
    const validOrders = inPeriod.filter((o) => o.status !== "cancelled");
    const paidOrders = validOrders.filter((o) => o.status === "paid");
    const revenue = paidOrders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
    const avg = paidOrders.length ? revenue / paidOrders.length : 0;
    const paidByMethod = (method) => paidOrders.filter((o) => (o.paymentMethod || "Esp\xE8ces") === method).reduce((sum, o) => sum + (Number(o.total) || 0), 0);
    const rows = [
      { label: "Ventes encaiss\xE9es", value: formatEur(revenue) },
      { label: "Commandes", value: String(validOrders.length) },
      { label: "Panier moyen encaiss\xE9", value: formatEur(avg) },
      { label: "Esp\xE8ces", value: formatEur(paidByMethod("Esp\xE8ces")) },
      { label: "Carte bancaire", value: formatEur(paidByMethod("Carte")) },
      { label: "Mobile", value: formatEur(paidByMethod("Mobile")) },
      { label: "Virement", value: formatEur(paidByMethod("Virement")) }
    ];
    const chartDays = Array.from({ length: 7 }, (_, i) => {
      const date = new Date(now - (6 - i) * 24 * 60 * 60 * 1e3);
      const value = paidOrders.filter((o) => new Date(o.paidAt || o.createdAt || now).toDateString() === date.toDateString()).reduce((sum, o) => sum + (Number(o.total) || 0), 0);
      return { d: date.toLocaleDateString("fr-FR", { weekday: "short" }), v: value };
    });
    const maxChart = Math.max(1, ...chartDays.map((r) => r.v));
    return html`
    <${PullToRefresh} onRefresh=${onRefresh} className="page-scroll">
      <div className="page">
        <${SectionHeader}
          title="Rapports"
          subtitle="Synthèse des performances de votre établissement."
          action=${html`<label className="btn btn-secondary"><${Icon2} icon=${Calendar} size=${18} /><span>Période</span><select className="report-period-select" aria-label="Période du rapport" value=${days} onChange=${(e) => setDays(Number(e.target.value))}><option value="7">7 jours</option><option value="30">30 jours</option><option value="90">90 jours</option></select></label>`}
        />

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-top"><div className="stat-icon tone-brand"><${Icon2} icon=${CircleDollarSign} size=${20} /></div><span className="stat-trend neutral">${paidOrders.length} encaissée${paidOrders.length > 1 ? "s" : ""}</span></div>
            <div className="stat-value">${formatEur(revenue)}</div>
            <div className="stat-label">Chiffre d’affaires (${days} j)</div>
          </div>
          <div className="stat-card">
            <div className="stat-top"><div className="stat-icon tone-info"><${Icon2} icon=${Receipt} size=${20} /></div><span className="stat-trend neutral">${validOrders.length} période</span></div>
            <div className="stat-value">${validOrders.length}</div>
            <div className="stat-label">Commandes</div>
          </div>
          <div className="stat-card">
            <div className="stat-top"><div className="stat-icon tone-accent"><${Icon2} icon=${TrendingUp} size=${20} /></div><span className="stat-trend neutral">moyenne</span></div>
            <div className="stat-value">${formatEur(avg)}</div>
            <div className="stat-label">Panier moyen</div>
          </div>
          <div className="stat-card">
            <div className="stat-top"><div className="stat-icon tone-success"><${Icon2} icon=${Users} size=${20} /></div><span className="stat-trend neutral">clients nommés</span></div>
            <div className="stat-value">${new Set(validOrders.map((o) => phoneMatchKey(o.customer?.phone) || String(o.customer?.name || "").trim().toLowerCase()).filter(Boolean)).size}</div>
            <div className="stat-label">Clients servis</div>
          </div>
        </div>

        <div className="reports-grid">
          <div className="panel">
            <div className="panel-head">
              <div>
                <h3 className="panel-title">Ventes par jour</h3>
                <p className="panel-sub">Encaissements par jour · 7 derniers jours</p>
              </div>
            </div>
            <div className="report-bars">
              ${chartDays.map((r) => html`
                <div className="report-bar-row" key=${r.d}>
                  <span className="report-bar-label">${r.d}</span>
                  <div className="report-bar-track">
                    <div className="report-bar-fill" style=${{ width: r.v / maxChart * 100 + "%" }}></div>
                  </div>
                  <span className="report-bar-value">${formatEur(r.v)}</span>
                </div>
              `)}
            </div>
          </div>

          <div className="panel">
            <div className="panel-head">
              <div>
                <h3 className="panel-title">Détail</h3>
                <p className="panel-sub">Résumé de la période</p>
              </div>
            </div>
            <div className="report-summary">
              ${rows.map((r) => html`
                <div className="report-summary-row" key=${r.label}>
                  <span className="report-summary-label">${r.label}</span>
                  <span className="report-summary-value">${r.value}</span>
                </div>
              `)}
            </div>
          </div>
        </div>
      </div>
    <//>
  `;
  }
  function SocialBrandIcon({ network, size = 20 }) {
    const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": true };
    if (network === "instagram") {
      return html`<svg ...${common}><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor"/></svg>`;
    }
    if (network === "facebook") {
      return html`<svg ...${common}><path d="M14 8h2V4h-2a4 4 0 0 0-4 4v2H8v4h2v6h4v-6h2.5l.5-4H14V8Z" fill="currentColor"/></svg>`;
    }
    if (network === "tiktok") {
      return html`<svg ...${common}><path d="M14 3v9.2a3.7 3.7 0 1 1-3-3.6V5.4a7 7 0 1 0 6.2 6.9V8.2c1.1.8 2.4 1.3 3.8 1.4V6.3A6.2 6.2 0 0 1 14 3Z" fill="currentColor"/></svg>`;
    }
    if (network === "whatsapp") {
      return html`<svg ...${common}><path d="M12 4.2a7.8 7.8 0 0 0-6.8 11.6L4 20l4.3-1.1A7.8 7.8 0 1 0 12 4.2Z" stroke="currentColor" strokeWidth="1.7"/><path d="M9.3 8.7c.2-.4.4-.4.6-.4h.5c.2 0 .4 0 .6.5l.7 1.7c.1.2.1.4 0 .6l-.3.5c-.1.2-.3.4-.1.7.2.3.8 1.3 1.8 2.1 1.2 1 2.1 1.3 2.4 1.1l.6-.7c.2-.2.4-.2.6-.1l1.7.8c.4.2.5.4.5.6v.5c0 .3-.2.8-.8 1.1-.6.3-1.3.3-2.2.1-1.9-.5-4.2-2.2-5.5-4.2-1-1.4-1.4-2.7-1.2-3.7.1-.5.4-1 .7-1.2Z" fill="currentColor"/></svg>`;
    }
    return null;
  }
  function socialLinksFromSettings(settings) {
    const s = settings || loadSettings();
    const map = [
      { key: "instagram", label: "Instagram" },
      { key: "facebook", label: "Facebook" },
      { key: "tiktok", label: "TikTok" },
      { key: "whatsapp", label: "WhatsApp" }
    ];
    return map.map((n2) => ({ ...n2, url: normalizeSocialUrl((s.socials || {})[n2.key], n2.key) })).filter((n2) => !!n2.url);
  }
  function SettingsPage({ preferences, setPreferences, settings, setSettings, showToast = () => {
  }, notifPermission = "default", requestNotifPermission = async () => {
  } }) {
    const [saved, setSaved] = (0, import_react3.useState)(false);
    const [testingSound, setTestingSound] = (0, import_react3.useState)("");
    const [dirty, setDirty] = (0, import_react3.useState)(false);
    const markDirty = () => {
      setDirty(true);
      setSaved(false);
    };
    const setField = (key, value) => {
      setSettings((prev) => ({ ...prev, [key]: value }));
      markDirty();
    };
    const setSocial = (key, value) => {
      setSettings((prev) => ({ ...prev, socials: { ...prev.socials, [key]: value } }));
      markDirty();
    };
    const togglePreference = (key) => {
      const next = { ...preferences, [key]: !preferences[key] };
      setPreferences(next);
      try {
        localStorage.setItem(PREFS_KEY, JSON.stringify(next));
      } catch (error) {
        reportAppError("Sauvegarde des pr\xE9f\xE9rences impossible.", error);
      }
      const labels = { autoPrint: "Impression automatique", notifyOrders: "Alertes nouvelles commandes", compactMode: "Mode compact" };
      showToast((labels[key] || "Pr\xE9f\xE9rence") + (next[key] ? " activ\xE9e." : " d\xE9sactiv\xE9e."), "success", { title: "Pr\xE9f\xE9rence enregistr\xE9e" });
    };
    const onSave = (e) => {
      e.preventDefault();
      const cleaned = {
        ...settings,
        currency: "USD",
        vatRate: Number.isFinite(Number(settings.vatRate)) ? Math.min(100, Math.max(0, Number(settings.vatRate))) : 10,
        loyalty: {
          amount: Math.max(0.01, Number(settings.loyalty?.amount) || 10),
          points: Math.max(1, Math.floor(Number(settings.loyalty?.points) || 1))
        },
        socials: {
          instagram: normalizeSocialUrl(settings.socials.instagram, "instagram"),
          facebook: normalizeSocialUrl(settings.socials.facebook, "facebook"),
          tiktok: normalizeSocialUrl(settings.socials.tiktok, "tiktok"),
          whatsapp: normalizeSocialUrl(settings.socials.whatsapp, "whatsapp")
        }
      };
      setSettings(cleaned);
      saveSettings(cleaned);
      setSaved(true);
      setDirty(false);
      showToast("R\xE9glages enregistr\xE9s.", "success", { title: "Validation" });
      setTimeout(() => setSaved(false), 1800);
    };
    const prefItems = [
      { key: "autoPrint", label: "Impression automatique", desc: "Imprime le ticket apr\xE8s un encaissement valid\xE9.", icon: Receipt },
      { key: "sync", label: "Synchronisation en temps r\xE9el", desc: "Met \xE0 jour les commandes automatiquement entre onglets.", icon: RefreshCw },
      { key: "pullToRefresh", label: "Pull-to-refresh mobile", desc: "Permet d\u2019actualiser les listes en tirant vers le bas.", icon: Download },
      { key: "compactMode", label: "Mode compact", desc: "R\xE9duit les espacements pour afficher plus d\u2019\xE9l\xE9ments.", icon: Settings }
    ];
    return html`
    <div className="page settings-page">
      <div className="settings-hero">
        <div className="settings-hero-left">
          <h2 className="section-title">Configuration du restaurant</h2>
          <p className="section-subtitle">Coordonnées, facturation et comportement de l’application.</p>
        </div>
      </div>

      <form id="settings-form" className="settings-layout" onSubmit=${onSave}>
        <div className="settings-main">
          <section className="panel settings-card">
            <div className="settings-card-head">
              <div className="settings-card-icon tone-brand"><${Icon2} icon=${Store} size=${18} /></div>
              <div>
                <h3 className="panel-title">Établissement</h3>
                <p className="panel-sub">Informations affichées sur les documents et le menu client.</p>
              </div>
            </div>
            <div className="panel-body settings-card-body">
              <div className="settings-fields-grid">
                <div className="field settings-field-span-2">
                  <label className="field-label" htmlFor="r-name">Nom du restaurant</label>
                  <input className="input" id="r-name" type="text" placeholder="Ex. Le Comptoir" value=${settings.restaurantName} onInput=${(e) => setField("restaurantName", e.target.value)} />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="r-phone">Téléphone</label>
                  <input className="input" id="r-phone" type="tel" placeholder="+243 ..." value=${settings.phone} onInput=${(e) => setField("phone", e.target.value)} />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="r-addr">Adresse</label>
                  <input className="input" id="r-addr" type="text" placeholder="Adresse de l’établissement" value=${settings.address} onInput=${(e) => setField("address", e.target.value)} />
                  <p className="field-hint">Cette adresse sera imprimée sur les factures.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="panel settings-card">
            <div className="settings-card-head">
              <div className="settings-card-icon tone-accent"><${Icon2} icon=${Receipt} size=${18} /></div>
              <div>
                <h3 className="panel-title">Facturation & taxes</h3>
                <p className="panel-sub">Paramètres appliqués au comptoir, aux commandes et aux factures.</p>
              </div>
            </div>
            <div className="panel-body settings-card-body">
              <div className="settings-fields-grid">
                <div className="field">
                  <label className="field-label">Devise</label>
                  <div className="settings-readonly-value">
                    <span className="settings-readonly-badge">USD</span>
                    <span className="settings-readonly-text">Dollar américain <span className="muted">($)</span></span>
                  </div>
                  <p className="field-hint">Devise utilisée dans toute l’application.</p>
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="vat-rate">Taux de TVA</label>
                  <div className="settings-input-suffix-wrap">
                    <input className="input" id="vat-rate" type="number" min="0" max="100" step="0.1" value=${settings.vatRate} onInput=${(e) => setField("vatRate", e.target.value)} />
                    <span className="settings-input-suffix">%</span>
                  </div>
                  <p className="field-hint">Les prix saisis sont traités en TTC.</p>
                </div>
              </div>
              <p className="settings-inline-note"><${Icon2} icon=${Info} size=${15} /> La devise de l’application est fixée à USD.</p>
            </div>
          </section>

          <section className="panel settings-card">
            <div className="settings-card-head">
              <div className="settings-card-icon tone-neutral"><${Icon2} icon=${Printer} size=${18} /></div>
              <div>
                <h3 className="panel-title">Imprimante</h3>
                <p className="panel-sub">Choisissez l’imprimante utilisée pour les factures.</p>
              </div>
            </div>
            <div className="panel-body settings-card-body">
              <p className="settings-pref-desc">La liste des imprimantes est fournie par Chrome et votre système. Le choix effectué dans la fenêtre d’impression est mémorisé par le navigateur.</p>
              <button type="button" className="btn btn-secondary" style=${{ marginTop: "16px" }} onClick=${openPrinterSelectionDialog}>
                <${Icon2} icon=${Printer} size=${17} />
                <span>Choisir une imprimante</span>
              </button>
            </div>
          </section>

          <section className="panel settings-card">
            <div className="settings-card-head">
              <div className="settings-card-icon tone-warn"><${Icon2} icon=${Gift} size=${18} /></div>
              <div>
                <h3 className="panel-title">Programme de fidélité</h3>
                <p className="panel-sub">Définissez la règle d’attribution des points clients.</p>
              </div>
            </div>
            <div className="panel-body settings-card-body">
              <div className="settings-fields-grid">
                <div className="field">
                  <label className="field-label" htmlFor="loy-amount">Montant dépensé</label>
                  <div className="settings-input-suffix-wrap">
                  <input className="input" id="loy-amount" type="number" min="1" step="0.01" value=${settings.loyalty.amount} onInput=${(e) => {
      setSettings((prev) => ({ ...prev, loyalty: { ...prev.loyalty, amount: e.target.value } }));
      markDirty();
    }} />
                    <span className="settings-input-suffix">${getCurrencyMeta(settings.currency).code}</span>
                  </div>
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="loy-points">Points attribués</label>
                  <div className="settings-input-suffix-wrap">
                  <input className="input" id="loy-points" type="number" min="1" step="1" value=${settings.loyalty.points} onInput=${(e) => {
      setSettings((prev) => ({ ...prev, loyalty: { ...prev.loyalty, points: e.target.value } }));
      markDirty();
    }} />
                    <span className="settings-input-suffix">pt</span>
                  </div>
                </div>
              </div>
              <div className="settings-loyalty-preview">
                <${Icon2} icon=${Info} size=${16} />
                <span><strong>${settings.loyalty.points || 1} point(s)</strong> pour chaque <strong>${formatMoney(Number(settings.loyalty.amount) || 0, settings.currency)}</strong> dépensé. 1 point = 1 $ de bonus.</span>
              </div>
            </div>
          </section>

          <section className="panel settings-card">
            <div className="settings-card-head">
              <div className="settings-card-icon tone-info"><${Icon2} icon=${Globe} size=${18} /></div>
              <div>
                <h3 className="panel-title">Réseaux sociaux</h3>
                <p className="panel-sub">Liens proposés au client après validation d’une commande.</p>
              </div>
            </div>
            <div className="panel-body settings-card-body">
              <div className="settings-fields-grid">
                <div className="field">
                  <label className="field-label" htmlFor="s-ig">Instagram</label>
                  <input className="input" id="s-ig" type="text" placeholder="@compte ou lien complet" value=${settings.socials.instagram} onInput=${(e) => setSocial("instagram", e.target.value)} />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="s-fb">Facebook</label>
                  <input className="input" id="s-fb" type="text" placeholder="Nom de page ou lien complet" value=${settings.socials.facebook} onInput=${(e) => setSocial("facebook", e.target.value)} />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="s-tt">TikTok</label>
                  <input className="input" id="s-tt" type="text" placeholder="@compte ou lien complet" value=${settings.socials.tiktok} onInput=${(e) => setSocial("tiktok", e.target.value)} />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="s-wa">WhatsApp</label>
                  <input className="input" id="s-wa" type="text" placeholder="+243 ..." value=${settings.socials.whatsapp} onInput=${(e) => setSocial("whatsapp", e.target.value)} />
                </div>
              </div>
            </div>
          </section>

          <section className="panel settings-card">
            <div className="settings-card-head">
              <div className="settings-card-icon tone-brand"><${Icon2} icon=${Bell} size=${18} /></div>
              <div>
                <h3 className="panel-title">Notifications</h3>
                <p className="panel-sub">Autorisez les alertes et choisissez un son fort pour les nouvelles commandes.</p>
              </div>
            </div>
            <div className="panel-body settings-card-body">
              <div className="notif-settings-block">
                <div className="notif-settings-permission">
                  <div className="notif-settings-permission-text">
                    <span className="settings-pref-label">Notifications du navigateur</span>
                    <span className="settings-pref-desc">
                      ${notifPermission === "granted" ? "Autoris\xE9es. Vous recevrez les alertes de commande." : notifPermission === "denied" ? "Bloqu\xE9es dans le navigateur. Autorisez-les depuis les r\xE9glages du site." : notifPermission === "unsupported" ? "Non disponibles sur ce navigateur." : notifPermission === "insecure" ? "Indisponibles sur cette adresse. Ouvrez l\u2019application via HTTPS ou localhost." : "Activez les notifications depuis ce bouton. Le navigateur ne demandera l\u2019autorisation qu\u2019apr\xE8s votre clic."}
                    </span>
                  </div>
                  <button
                    type="button"
                    className=${"btn " + (notifPermission === "granted" ? "btn-secondary" : "btn-primary") + " notif-activate-btn"}
                    onClick=${() => requestNotifPermission()}
                    disabled=${notifPermission === "unsupported" || notifPermission === "denied" || notifPermission === "insecure"}
                  >
                    <${Icon2} icon=${Bell} size=${16} />
                    <span>${notifPermission === "granted" ? "Notifications actives" : notifPermission === "denied" ? "\xC0 autoriser dans le navigateur" : notifPermission === "insecure" ? "Adresse s\xE9curis\xE9e requise" : notifPermission === "unsupported" ? "Non disponibles" : "Activer les notifications"}</span>
                  </button>
                </div>

                <label className="settings-pref-row notif-app-alert-row">
                  <div className="settings-pref-text">
                    <span className="settings-pref-label">Alertes de nouvelles commandes</span>
                    <span className="settings-pref-desc">Affiche une alerte dans l’application à chaque nouvelle commande.</span>
                  </div>
                  <span className=${"switch " + (preferences.notifyOrders ? "is-on" : "")}>
                    <input type="checkbox" checked=${!!preferences.notifyOrders} onChange=${() => togglePreference("notifyOrders")} aria-label="Alertes de nouvelles commandes" />
                    <span className="switch-slider"></span>
                  </span>
                </label>

                <div className="notif-sound-block">
                  <div className="notif-sound-head">
                    <div>
                      <p className="settings-pref-label">Son de notification</p>
                      <p className="settings-pref-desc">Choisissez un son. Cliquez sur le haut-parleur pour écouter un extrait.</p>
                    </div>
                    <span className="notif-sound-count">${NOTIFICATION_SOUNDS.length} sons</span>
                  </div>
                  <div className="notif-sound-list" role="radiogroup" aria-label="Son de notification">
                    ${NOTIFICATION_SOUNDS.map((sound) => {
      const selected = (settings.notificationSound || "classique") === sound.id;
      return html`
                        <label className=${"notif-sound-row " + (selected ? "is-selected" : "")} key=${sound.id}>
                          <input
                            type="radio"
                            name="notificationSound"
                            className="notif-sound-radio"
                            checked=${selected}
                            onChange=${() => {
        const next = { ...settings, notificationSound: sound.id };
        setSettings(next);
        markDirty();
      }}
                          />
                          <span className=${"notif-sound-check " + (selected ? "is-selected" : "")} aria-hidden="true"></span>
                          <span className="notif-sound-name">${sound.label}</span>
                          ${sound.id === (settings.notificationSound || "classique") ? html`<span className="notif-sound-tag">Actuel</span>` : null}
                          <button
                            type="button"
                            className=${"icon-btn notif-sound-preview-btn " + (testingSound === sound.id ? "is-playing" : "")}
                            aria-label=${"\xC9couter " + sound.label}
                            title=${"\xC9couter " + sound.label}
                            onClick=${(e) => {
        e.preventDefault();
        e.stopPropagation();
        setTestingSound(sound.id);
        previewNotificationSound(sound.id);
        setTimeout(() => setTestingSound((curr) => curr === sound.id ? "" : curr), 1200);
      }}
                          >
                            <${Icon2} icon=${Volume2} size=${18} />
                          </button>
                        </label>
                      `;
    })}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="settings-side">
          <section className="panel settings-card">
            <div className="settings-card-head">
              <div className="settings-card-icon tone-neutral"><${Icon2} icon=${Settings} size=${18} /></div>
              <div>
                <h3 className="panel-title">Préférences</h3>
                <p className="panel-sub">Comportement de l’application.</p>
              </div>
            </div>
            <div className="panel-body settings-card-body settings-prefs-list">
              ${prefItems.map((item) => html`
                <label className="settings-pref-row" key=${item.key}>
                  <div className="settings-pref-text">
                    <span className="settings-pref-label">${item.label}</span>
                    <span className="settings-pref-desc">${item.desc}</span>
                  </div>
                  <span className=${"switch " + (preferences[item.key] ? "is-on" : "")}>
                    <input type="checkbox" checked=${!!preferences[item.key]} onChange=${() => togglePreference(item.key)} aria-label=${item.label} />
                    <span className="switch-slider"></span>
                  </span>
                </label>
              `)}
            </div>
          </section>

        </div>
        <div className="settings-save-bar">
          <span className=${"settings-save-state " + (saved ? "is-saved" : "")}>
            <span className="settings-save-dot"></span>
            ${saved ? "Modifications enregistr\xE9es" : dirty ? "Modifications non enregistr\xE9es" : "Tous les r\xE9glages sont \xE0 jour"}
          </span>
          <button className="btn btn-primary" type="submit" disabled=${!dirty && !saved}>
            <${Icon2} icon=${Check} size=${18} />
            <span>${saved ? "Enregistr\xE9" : "Enregistrer les modifications"}</span>
          </button>
        </div>
      </form>
    </div>
  `;
  }
  function NotificationsPage({ notifications, onRefresh }) {
    const iconFor = (type) => type === "order" ? ClipboardList : type === "stock" ? Package : Bell;
    return html`
    <${PullToRefresh} onRefresh=${onRefresh} className="page-scroll">
      <div className="page">
        <${SectionHeader} title="Notifications" subtitle="Alertes commandes, stocks et système." />
        <div className="panel">
          <div className="notif-list">
            ${notifications.length === 0 ? html`<${EmptyState} icon=${Bell} title="Aucune notification" text="Les alertes de commandes, stocks et système apparaîtront ici." />` : notifications.map((n2) => html`
              <div className=${"notif-item " + (n2.read ? "" : "is-unread")} key=${n2.id}>
                <div className=${"notif-icon type-" + n2.type}><${Icon2} icon=${iconFor(n2.type)} size=${18} /></div>
                <div className="notif-body">
                  <p className="notif-title">${n2.title}</p>
                  <p className="notif-desc">${n2.desc}</p>
                </div>
                <span className="notif-time">${n2.time}</span>
              </div>
            `)}
          </div>
        </div>
      </div>
    <//>
  `;
  }
  function cleanupLegacyDemoData() {
    const migrationKey = "restopilot_legacy_demo_cleanup_v1";
    if (localStorage.getItem(migrationKey)) return;
    const demoOrderIds = /* @__PURE__ */ new Set(["#1037", "#1038", "#1039", "#1040", "#1041", "#1042"]);
    const demoNames = /* @__PURE__ */ new Set(["aline mbuyi", "patrick ilunga", "gr\xE2ce kabeya", "david tshibangu", "sarah lunda", "jean kalala"]);
    const isDemoOrder = (order) => demoOrderIds.has(order?.id) || demoNames.has(String(order?.customer?.name || "").trim().toLocaleLowerCase("fr"));
    try {
      const orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
      if (Array.isArray(orders)) saveOrders(orders.filter((order) => !isDemoOrder(order)));
    } catch (e) {
      reportAppError("Nettoyage des anciennes commandes de d\xE9mo impossible.", e);
    }
    try {
      const orders = JSON.parse(localStorage.getItem(QR_ORDERS_KEY) || "[]");
      if (Array.isArray(orders)) saveQrOrders(orders.filter((order) => !isDemoOrder(order)));
    } catch (e) {
      reportAppError("Nettoyage des anciennes commandes QR de d\xE9mo impossible.", e);
    }
    try {
      const entries = JSON.parse(localStorage.getItem(CASH_KEY) || "[]");
      if (Array.isArray(entries)) saveCashEntries(entries.filter((entry) => !demoOrderIds.has(entry?.orderId) && !String(entry?.id || "").startsWith("seed-") && entry?.source !== "d\xE9mo"));
    } catch (e) {
      reportAppError("Nettoyage des anciennes \xE9critures caisse de d\xE9mo impossible.", e);
    }
    try {
      const customers = JSON.parse(localStorage.getItem(CUSTOMERS_KEY) || "[]");
      if (Array.isArray(customers)) saveCustomers(customers.filter((customer) => !demoNames.has(String(customer?.name || "").trim().toLocaleLowerCase("fr"))));
    } catch (e) {
      reportAppError("Nettoyage des anciens clients de d\xE9mo impossible.", e);
    }
    try {
      const customer = JSON.parse(localStorage.getItem(CUSTOMER_KEY) || "null");
      if (demoNames.has(String(customer?.name || "").trim().toLocaleLowerCase("fr"))) localStorage.removeItem(CUSTOMER_KEY);
    } catch (e) {
      reportAppError("Lecture du profil client local impossible pendant le nettoyage.", e);
      try {
        localStorage.removeItem(CUSTOMER_KEY);
      } catch (removeError) {
        reportAppError("Suppression du profil client local invalide impossible.", removeError);
      }
    }
    const activeOrderKeys = Array.from({ length: localStorage.length }, (_, index) => localStorage.key(index)).filter((key) => key && key.startsWith("restopilot_active_qr_order_"));
    activeOrderKeys.forEach((key) => {
      if (demoOrderIds.has(localStorage.getItem(key))) localStorage.removeItem(key);
    });
    localStorage.setItem(migrationKey, "1");
  }
  cleanupLegacyDemoData();
  migrateOrderNumbers();
  migrateLoyaltyRule();
  var root = (0, import_client.createRoot)(document.getElementById("root"));
  var menuParams = getMenuParams();
  if (menuParams.menu) {
    root.render(html`<${ClientMenuPage} tableName=${menuParams.table} />`);
  } else {
    root.render(html`<${App} />`);
  }
})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/shared/src/utils.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/defaultAttributes.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/Icon.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/createLucideIcon.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/arrow-down-right.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/arrow-up-right.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/banknote.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/bell.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/box.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/calendar.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/chart-column.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/check.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/chef-hat.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/chevron-left.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/chevron-right.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/circle-alert.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/circle-check.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/circle-dollar-sign.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/circle-help.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/circle-user.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/circle-x.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/clipboard-list.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/clock.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/credit-card.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/download.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/eye.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/gift.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/globe.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/info.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/landmark.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/layout-dashboard.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/menu.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/minus.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/package.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/pen.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/plus.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/printer.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/qr-code.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/receipt.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/refresh-cw.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/search.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/settings.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/shopping-cart.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/smartphone.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/store.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/table-2.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/trash-2.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/trending-up.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/users.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/utensils-crossed.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/utensils.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/volume-2.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/wallet.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/x.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/

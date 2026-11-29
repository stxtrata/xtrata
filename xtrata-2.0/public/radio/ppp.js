var or = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Cy(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function Ty(e) {
  if (e.__esModule) return e;
  var t = e.default;
  if (typeof t == "function") {
    var n = function r() {
      return this instanceof r ? Reflect.construct(t, arguments, this.constructor) : t.apply(this, arguments);
    };
    n.prototype = t.prototype;
  } else n = {};
  return Object.defineProperty(n, "__esModule", { value: !0 }), Object.keys(e).forEach(function(r) {
    var s = Object.getOwnPropertyDescriptor(e, r);
    Object.defineProperty(n, r, s.get ? s : {
      enumerable: !0,
      get: function() {
        return e[r];
      }
    });
  }), n;
}
(function() {
  (function(e) {
    (function(t) {
      var n = typeof globalThis < "u" && globalThis || typeof e < "u" && e || // eslint-disable-next-line no-undef
      typeof or < "u" && or || {}, r = {
        searchParams: "URLSearchParams" in n,
        iterable: "Symbol" in n && "iterator" in Symbol,
        blob: "FileReader" in n && "Blob" in n && function() {
          try {
            return new Blob(), !0;
          } catch {
            return !1;
          }
        }(),
        formData: "FormData" in n,
        arrayBuffer: "ArrayBuffer" in n
      };
      function s(m) {
        return m && DataView.prototype.isPrototypeOf(m);
      }
      if (r.arrayBuffer)
        var o = [
          "[object Int8Array]",
          "[object Uint8Array]",
          "[object Uint8ClampedArray]",
          "[object Int16Array]",
          "[object Uint16Array]",
          "[object Int32Array]",
          "[object Uint32Array]",
          "[object Float32Array]",
          "[object Float64Array]"
        ], i = ArrayBuffer.isView || function(m) {
          return m && o.indexOf(Object.prototype.toString.call(m)) > -1;
        };
      function a(m) {
        if (typeof m != "string" && (m = String(m)), /[^a-z0-9\-#$%&'*+.^_`|~!]/i.test(m) || m === "")
          throw new TypeError('Invalid character in header field name: "' + m + '"');
        return m.toLowerCase();
      }
      function c(m) {
        return typeof m != "string" && (m = String(m)), m;
      }
      function d(m) {
        var L = {
          next: function() {
            var M = m.shift();
            return { done: M === void 0, value: M };
          }
        };
        return r.iterable && (L[Symbol.iterator] = function() {
          return L;
        }), L;
      }
      function f(m) {
        this.map = {}, m instanceof f ? m.forEach(function(L, M) {
          this.append(M, L);
        }, this) : Array.isArray(m) ? m.forEach(function(L) {
          if (L.length != 2)
            throw new TypeError("Headers constructor: expected name/value pair to be length 2, found" + L.length);
          this.append(L[0], L[1]);
        }, this) : m && Object.getOwnPropertyNames(m).forEach(function(L) {
          this.append(L, m[L]);
        }, this);
      }
      f.prototype.append = function(m, L) {
        m = a(m), L = c(L);
        var M = this.map[m];
        this.map[m] = M ? M + ", " + L : L;
      }, f.prototype.delete = function(m) {
        delete this.map[a(m)];
      }, f.prototype.get = function(m) {
        return m = a(m), this.has(m) ? this.map[m] : null;
      }, f.prototype.has = function(m) {
        return this.map.hasOwnProperty(a(m));
      }, f.prototype.set = function(m, L) {
        this.map[a(m)] = c(L);
      }, f.prototype.forEach = function(m, L) {
        for (var M in this.map)
          this.map.hasOwnProperty(M) && m.call(L, this.map[M], M, this);
      }, f.prototype.keys = function() {
        var m = [];
        return this.forEach(function(L, M) {
          m.push(M);
        }), d(m);
      }, f.prototype.values = function() {
        var m = [];
        return this.forEach(function(L) {
          m.push(L);
        }), d(m);
      }, f.prototype.entries = function() {
        var m = [];
        return this.forEach(function(L, M) {
          m.push([M, L]);
        }), d(m);
      }, r.iterable && (f.prototype[Symbol.iterator] = f.prototype.entries);
      function u(m) {
        if (!m._noBody) {
          if (m.bodyUsed)
            return Promise.reject(new TypeError("Already read"));
          m.bodyUsed = !0;
        }
      }
      function g(m) {
        return new Promise(function(L, M) {
          m.onload = function() {
            L(m.result);
          }, m.onerror = function() {
            M(m.error);
          };
        });
      }
      function y(m) {
        var L = new FileReader(), M = g(L);
        return L.readAsArrayBuffer(m), M;
      }
      function S(m) {
        var L = new FileReader(), M = g(L), N = /charset=([A-Za-z0-9_-]+)/.exec(m.type), Z = N ? N[1] : "utf-8";
        return L.readAsText(m, Z), M;
      }
      function x(m) {
        for (var L = new Uint8Array(m), M = new Array(L.length), N = 0; N < L.length; N++)
          M[N] = String.fromCharCode(L[N]);
        return M.join("");
      }
      function I(m) {
        if (m.slice)
          return m.slice(0);
        var L = new Uint8Array(m.byteLength);
        return L.set(new Uint8Array(m)), L.buffer;
      }
      function P() {
        return this.bodyUsed = !1, this._initBody = function(m) {
          this.bodyUsed = this.bodyUsed, this._bodyInit = m, m ? typeof m == "string" ? this._bodyText = m : r.blob && Blob.prototype.isPrototypeOf(m) ? this._bodyBlob = m : r.formData && FormData.prototype.isPrototypeOf(m) ? this._bodyFormData = m : r.searchParams && URLSearchParams.prototype.isPrototypeOf(m) ? this._bodyText = m.toString() : r.arrayBuffer && r.blob && s(m) ? (this._bodyArrayBuffer = I(m.buffer), this._bodyInit = new Blob([this._bodyArrayBuffer])) : r.arrayBuffer && (ArrayBuffer.prototype.isPrototypeOf(m) || i(m)) ? this._bodyArrayBuffer = I(m) : this._bodyText = m = Object.prototype.toString.call(m) : (this._noBody = !0, this._bodyText = ""), this.headers.get("content-type") || (typeof m == "string" ? this.headers.set("content-type", "text/plain;charset=UTF-8") : this._bodyBlob && this._bodyBlob.type ? this.headers.set("content-type", this._bodyBlob.type) : r.searchParams && URLSearchParams.prototype.isPrototypeOf(m) && this.headers.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"));
        }, r.blob && (this.blob = function() {
          var m = u(this);
          if (m)
            return m;
          if (this._bodyBlob)
            return Promise.resolve(this._bodyBlob);
          if (this._bodyArrayBuffer)
            return Promise.resolve(new Blob([this._bodyArrayBuffer]));
          if (this._bodyFormData)
            throw new Error("could not read FormData body as blob");
          return Promise.resolve(new Blob([this._bodyText]));
        }), this.arrayBuffer = function() {
          if (this._bodyArrayBuffer) {
            var m = u(this);
            return m || (ArrayBuffer.isView(this._bodyArrayBuffer) ? Promise.resolve(
              this._bodyArrayBuffer.buffer.slice(
                this._bodyArrayBuffer.byteOffset,
                this._bodyArrayBuffer.byteOffset + this._bodyArrayBuffer.byteLength
              )
            ) : Promise.resolve(this._bodyArrayBuffer));
          } else {
            if (r.blob)
              return this.blob().then(y);
            throw new Error("could not read as ArrayBuffer");
          }
        }, this.text = function() {
          var m = u(this);
          if (m)
            return m;
          if (this._bodyBlob)
            return S(this._bodyBlob);
          if (this._bodyArrayBuffer)
            return Promise.resolve(x(this._bodyArrayBuffer));
          if (this._bodyFormData)
            throw new Error("could not read FormData body as text");
          return Promise.resolve(this._bodyText);
        }, r.formData && (this.formData = function() {
          return this.text().then(_);
        }), this.json = function() {
          return this.text().then(JSON.parse);
        }, this;
      }
      var T = ["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"];
      function A(m) {
        var L = m.toUpperCase();
        return T.indexOf(L) > -1 ? L : m;
      }
      function k(m, L) {
        if (!(this instanceof k))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        L = L || {};
        var M = L.body;
        if (m instanceof k) {
          if (m.bodyUsed)
            throw new TypeError("Already read");
          this.url = m.url, this.credentials = m.credentials, L.headers || (this.headers = new f(m.headers)), this.method = m.method, this.mode = m.mode, this.signal = m.signal, !M && m._bodyInit != null && (M = m._bodyInit, m.bodyUsed = !0);
        } else
          this.url = String(m);
        if (this.credentials = L.credentials || this.credentials || "same-origin", (L.headers || !this.headers) && (this.headers = new f(L.headers)), this.method = A(L.method || this.method || "GET"), this.mode = L.mode || this.mode || null, this.signal = L.signal || this.signal || function() {
          if ("AbortController" in n) {
            var z = new AbortController();
            return z.signal;
          }
        }(), this.referrer = null, (this.method === "GET" || this.method === "HEAD") && M)
          throw new TypeError("Body not allowed for GET or HEAD requests");
        if (this._initBody(M), (this.method === "GET" || this.method === "HEAD") && (L.cache === "no-store" || L.cache === "no-cache")) {
          var N = /([?&])_=[^&]*/;
          if (N.test(this.url))
            this.url = this.url.replace(N, "$1_=" + (/* @__PURE__ */ new Date()).getTime());
          else {
            var Z = /\?/;
            this.url += (Z.test(this.url) ? "&" : "?") + "_=" + (/* @__PURE__ */ new Date()).getTime();
          }
        }
      }
      k.prototype.clone = function() {
        return new k(this, { body: this._bodyInit });
      };
      function _(m) {
        var L = new FormData();
        return m.trim().split("&").forEach(function(M) {
          if (M) {
            var N = M.split("="), Z = N.shift().replace(/\+/g, " "), z = N.join("=").replace(/\+/g, " ");
            L.append(decodeURIComponent(Z), decodeURIComponent(z));
          }
        }), L;
      }
      function G(m) {
        var L = new f(), M = m.replace(/\r?\n[\t ]+/g, " ");
        return M.split("\r").map(function(N) {
          return N.indexOf(`
`) === 0 ? N.substr(1, N.length) : N;
        }).forEach(function(N) {
          var Z = N.split(":"), z = Z.shift().trim();
          if (z) {
            var fe = Z.join(":").trim();
            try {
              L.append(z, fe);
            } catch (ie) {
              console.warn("Response " + ie.message);
            }
          }
        }), L;
      }
      P.call(k.prototype);
      function J(m, L) {
        if (!(this instanceof J))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        if (L || (L = {}), this.type = "default", this.status = L.status === void 0 ? 200 : L.status, this.status < 200 || this.status > 599)
          throw new RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");
        this.ok = this.status >= 200 && this.status < 300, this.statusText = L.statusText === void 0 ? "" : "" + L.statusText, this.headers = new f(L.headers), this.url = L.url || "", this._initBody(m);
      }
      P.call(J.prototype), J.prototype.clone = function() {
        return new J(this._bodyInit, {
          status: this.status,
          statusText: this.statusText,
          headers: new f(this.headers),
          url: this.url
        });
      }, J.error = function() {
        var m = new J(null, { status: 200, statusText: "" });
        return m.ok = !1, m.status = 0, m.type = "error", m;
      };
      var q = [301, 302, 303, 307, 308];
      J.redirect = function(m, L) {
        if (q.indexOf(L) === -1)
          throw new RangeError("Invalid status code");
        return new J(null, { status: L, headers: { location: m } });
      }, t.DOMException = n.DOMException;
      try {
        new t.DOMException();
      } catch {
        t.DOMException = function(L, M) {
          this.message = L, this.name = M;
          var N = Error(L);
          this.stack = N.stack;
        }, t.DOMException.prototype = Object.create(Error.prototype), t.DOMException.prototype.constructor = t.DOMException;
      }
      function j(m, L) {
        return new Promise(function(M, N) {
          var Z = new k(m, L);
          if (Z.signal && Z.signal.aborted)
            return N(new t.DOMException("Aborted", "AbortError"));
          var z = new XMLHttpRequest();
          function fe() {
            z.abort();
          }
          z.onload = function() {
            var B = {
              statusText: z.statusText,
              headers: G(z.getAllResponseHeaders() || "")
            };
            Z.url.indexOf("file://") === 0 && (z.status < 200 || z.status > 599) ? B.status = 200 : B.status = z.status, B.url = "responseURL" in z ? z.responseURL : B.headers.get("X-Request-URL");
            var R = "response" in z ? z.response : z.responseText;
            setTimeout(function() {
              M(new J(R, B));
            }, 0);
          }, z.onerror = function() {
            setTimeout(function() {
              N(new TypeError("Network request failed"));
            }, 0);
          }, z.ontimeout = function() {
            setTimeout(function() {
              N(new TypeError("Network request timed out"));
            }, 0);
          }, z.onabort = function() {
            setTimeout(function() {
              N(new t.DOMException("Aborted", "AbortError"));
            }, 0);
          };
          function ie(B) {
            try {
              return B === "" && n.location.href ? n.location.href : B;
            } catch {
              return B;
            }
          }
          if (z.open(Z.method, ie(Z.url), !0), Z.credentials === "include" ? z.withCredentials = !0 : Z.credentials === "omit" && (z.withCredentials = !1), "responseType" in z && (r.blob ? z.responseType = "blob" : r.arrayBuffer && (z.responseType = "arraybuffer")), L && typeof L.headers == "object" && !(L.headers instanceof f || n.Headers && L.headers instanceof n.Headers)) {
            var Ge = [];
            Object.getOwnPropertyNames(L.headers).forEach(function(B) {
              Ge.push(a(B)), z.setRequestHeader(B, c(L.headers[B]));
            }), Z.headers.forEach(function(B, R) {
              Ge.indexOf(R) === -1 && z.setRequestHeader(R, B);
            });
          } else
            Z.headers.forEach(function(B, R) {
              z.setRequestHeader(R, B);
            });
          Z.signal && (Z.signal.addEventListener("abort", fe), z.onreadystatechange = function() {
            z.readyState === 4 && Z.signal.removeEventListener("abort", fe);
          }), z.send(typeof Z._bodyInit > "u" ? null : Z._bodyInit);
        });
      }
      return j.polyfill = !0, n.fetch || (n.fetch = j, n.Headers = f, n.Request = k, n.Response = J), t.Headers = f, t.Request = k, t.Response = J, t.fetch = j, Object.defineProperty(t, "__esModule", { value: !0 }), t;
    })({});
  })(typeof self < "u" ? self : or);
})();
const j1 = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function R1(e, t) {
  const n = {};
  return Object.assign(n, j1, t), await fetch(e, n);
}
function z1(e) {
  let t = R1, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function V1(...e) {
  const { fetchLib: t, middlewares: n } = z1(e);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const c of n)
      typeof c.pre == "function" && (i = await Promise.resolve(c.pre({
        fetch: t,
        ...i
      })) ?? i);
    let a = await t(i.url, i.init);
    for (const c of n)
      typeof c.post == "function" && (a = await Promise.resolve(c.post({
        fetch: t,
        url: i.url,
        init: i.init,
        response: (a == null ? void 0 : a.clone()) ?? a
      })) ?? a);
    return a;
  };
}
var ua;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(ua || (ua = {}));
var fi;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(fi || (fi = {}));
var Bp;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Bp || (Bp = {}));
const G1 = "https://api.mainnet.hiro.so", K1 = "https://api.testnet.hiro.so", X1 = "http://localhost:3999", Y1 = ["mainnet", "testnet", "devnet", "mocknet"];
let da = class {
  constructor(t) {
    this.version = fi.Mainnet, this.chainId = ua.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === fi.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = t.url, this.fetchFn = t.fetchFn ?? V1();
  }
  getNameInfo(t) {
    const n = `${this.bnsLookupUrl}/v1/names/${t}`;
    return this.fetchFn(n).then((r) => {
      if (r.status === 404)
        throw new Error("Name not found");
      if (r.status !== 200)
        throw new Error(`Bad response status: ${r.status}`);
      return r.json();
    }).then((r) => r.address ? Object.assign({}, r, { address: r.address }) : r);
  }
};
da.fromName = (e) => {
  switch (e) {
    case "mainnet":
      return new Cd();
    case "testnet":
      return new q1();
    case "devnet":
      return new W1();
    case "mocknet":
      return new By();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${Y1.join(", ")}`);
  }
};
da.fromNameOrNetwork = (e) => typeof e != "string" && "version" in e ? e : da.fromName(e);
let Cd = class extends da {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? G1,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = fi.Mainnet, this.chainId = ua.Mainnet;
  }
}, q1 = class extends da {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? K1,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = fi.Testnet, this.chainId = ua.Testnet;
  }
}, By = class extends da {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? X1,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = fi.Testnet, this.chainId = ua.Testnet;
  }
};
const W1 = By, _y = "xtrata.wallet.bridge.v1", Z1 = (e) => typeof e == "object" && e !== null && e.protocol === _y, J1 = (e) => Z1(e) && e.kind === "response" && typeof e.id == "string" && e.id.length > 0 && typeof e.ok == "boolean", Q1 = () => {
  const e = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
};
class Fa extends Error {
  constructor(t, n) {
    super(n), this.code = t, this.name = "BridgeClientError";
  }
}
const _p = 12e4;
class e2 {
  constructor(t) {
    this.options = t, this.pending = /* @__PURE__ */ new Map(), this.closed = !1, this.onMessage = (n) => {
      if (n.origin !== this.options.walletOrigin || n.source !== this.options.frame.contentWindow || !J1(n.data)) return;
      const r = this.pending.get(n.data.id);
      if (r)
        if (this.pending.delete(n.data.id), clearTimeout(r.timer), n.data.ok)
          r.resolve(n.data.result);
        else {
          const s = n.data.error;
          r.reject(
            new Fa("WALLET_ERROR", (s == null ? void 0 : s.message) ?? "The wallet rejected the request.")
          );
        }
    }, this.listenTarget = t.listenTarget ?? window, this.listenTarget.addEventListener("message", this.onMessage);
  }
  /** Send a request and await its reply. */
  request(t, n) {
    if (this.closed)
      return Promise.reject(new Fa("CLOSED", "Bridge client is closed."));
    const r = this.options.frame.contentWindow;
    if (!r)
      return Promise.reject(
        new Fa("NO_FRAME", "Wallet iframe has no content window (not loaded?).")
      );
    const s = Q1(), o = { protocol: _y, kind: "request", id: s, method: t, params: n };
    return new Promise((i, a) => {
      const c = setTimeout(() => {
        this.pending.delete(s), a(
          new Fa(
            "TIMEOUT",
            `Wallet did not answer "${t}" within ${this.options.timeoutMs ?? _p}ms.`
          )
        );
      }, this.options.timeoutMs ?? _p);
      this.pending.set(s, { resolve: i, reject: a, timer: c }), r.postMessage(o, this.options.walletOrigin);
    });
  }
  /** Drop the listener and fail everything outstanding. */
  close() {
    this.closed = !0, this.listenTarget.removeEventListener("message", this.onMessage);
    for (const [, t] of this.pending)
      clearTimeout(t.timer), t.reject(new Fa("CLOSED", "Bridge client closed before the reply arrived."));
    this.pending.clear();
  }
  /** Outstanding request count. Test/diagnostic aid. */
  get pendingCount() {
    return this.pending.size;
  }
}
const t2 = ["SP", "SM"], n2 = ["ST", "SN"], r2 = (e) => {
  const [t] = e.split(".");
  if (!t || t.length < 2)
    return null;
  const n = t.slice(0, 2).toUpperCase();
  return t2.includes(n) ? "mainnet" : n2.includes(n) ? "testnet" : null;
}, s2 = () => {
  const e = /* @__PURE__ */ new Map();
  return {
    getItem: (t) => e.get(t) ?? null,
    setItem: (t, n) => {
      e.set(t, n);
    },
    removeItem: (t) => {
      e.delete(t);
    }
  };
}, o2 = () => typeof window > "u" || !window.localStorage ? s2() : window.localStorage, zu = "xtrata.v15.1.wallet.session", Mp = "mainnet", Il = { isConnected: !1 }, i2 = (e) => e.address ? r2(e.address) ?? e.network : e.network, My = (e) => !e.isConnected || !e.address ? { ...Il } : i2(e) !== Mp ? { ...Il } : {
  isConnected: !0,
  address: e.address,
  network: Mp,
  ...typeof e.publicKey == "string" && /^[0-9a-f]{66}$/i.test(e.publicKey) ? { publicKey: e.publicKey } : {}
}, a2 = (e) => {
  if (!e)
    return { ...Il };
  try {
    const t = JSON.parse(e);
    return My(t);
  } catch {
    return { ...Il };
  }
}, c2 = (e) => {
  const t = My(e);
  return JSON.stringify(t);
}, l2 = (e) => {
  const t = o2();
  return {
    load: () => a2(t.getItem(zu)),
    save: (n) => {
      t.setItem(zu, c2(n));
    },
    clear: () => {
      t.removeItem(zu);
    }
  };
}, u2 = "https://browser.blockstack.org/auth", d2 = {
  "@type": "Person",
  "@context": "http://schema.org"
}, Ny = ["store_write"], f2 = "blockstack-session", h2 = {
  logLevel: "debug"
}, Li = {
  MISSING_PARAMETER: "missing_parameter",
  REMOTE_SERVICE_ERROR: "remote_service_error",
  INVALID_STATE: "invalid_state",
  NO_SESSION_DATA: "no_session_data",
  DOES_NOT_EXIST: "does_not_exist",
  FAILED_DECRYPTION_ERROR: "failed_decryption_error",
  INVALID_DID_ERROR: "invalid_did_error",
  NOT_ENOUGH_FUNDS_ERROR: "not_enough_error",
  INVALID_AMOUNT_ERROR: "invalid_amount_error",
  LOGIN_FAILED_ERROR: "login_failed",
  SIGNATURE_VERIFICATION_ERROR: "signature_verification_failure",
  CONFLICT_ERROR: "conflict_error",
  NOT_ENOUGH_PROOF_ERROR: "not_enough_proof_error",
  BAD_PATH_ERROR: "bad_path_error",
  VALIDATION_ERROR: "validation_error",
  PAYLOAD_TOO_LARGE_ERROR: "payload_too_large_error",
  PRECONDITION_FAILED_ERROR: "precondition_failed_error",
  UNKNOWN: "unknown"
};
Object.freeze(Li);
class Ca extends Error {
  constructor(t) {
    super();
    let n = t.message, r = `Error Code: ${t.code}`, s = this.stack;
    if (s)
      r += `Stack Trace:
${s}`;
    else
      try {
        throw new Error();
      } catch (o) {
        s = o.stack;
      }
    n += `
If you believe this exception is caused by a bug in stacks.js,
      please file a bug report: https://github.com/blockstack/stacks.js/issues

${r}`, this.message = n, this.code = t.code, this.parameter = t.parameter ? t.parameter : void 0;
  }
  toString() {
    return `${super.toString()}
    code: ${this.code} param: ${this.parameter ? this.parameter : "n/a"}`;
  }
}
class p2 extends Ca {
  constructor(t, n = "") {
    super({ code: Li.MISSING_PARAMETER, message: n, parameter: t }), this.name = "MissingParametersError";
  }
}
class Np extends Ca {
  constructor(t = "") {
    super({ code: Li.INVALID_DID_ERROR, message: t }), this.name = "InvalidDIDError";
  }
}
class Hc extends Ca {
  constructor(t) {
    const n = `Failed to login: ${t}`;
    super({ code: Li.LOGIN_FAILED_ERROR, message: n }), this.message = n, this.name = "LoginFailedError";
  }
}
class Hp extends Ca {
  constructor(t = "Unable to decrypt cipher object.") {
    super({ code: Li.FAILED_DECRYPTION_ERROR, message: t }), this.message = t, this.name = "FailedDecryptionError";
  }
}
class Td extends Ca {
  constructor(t) {
    super({ code: Li.INVALID_STATE, message: t }), this.message = t, this.name = "InvalidStateError";
  }
}
class Hy extends Ca {
  constructor(t) {
    super({ code: Li.INVALID_STATE, message: t }), this.message = t, this.name = "NoSessionDataError";
  }
}
const Pp = ["debug", "info", "warn", "error", "none"], Bd = {};
for (let e = 0; e < Pp.length; e++) {
  const t = Pp[e];
  Bd[t] = e;
}
class ta {
  static error(t) {
    this.shouldLog("error") && console.error(this.logMessage("error", t));
  }
  static warn(t) {
    this.shouldLog("warn") && console.warn(this.logMessage("warn", t));
  }
  static info(t) {
    this.shouldLog("info") && console.log(this.logMessage("info", t));
  }
  static debug(t) {
    this.shouldLog("debug") && console.log(this.logMessage("debug", t));
  }
  static logMessage(t, n) {
    return `[${t.toUpperCase()}] ${n}`;
  }
  static shouldLog(t) {
    return Bd[h2.logLevel] <= Bd[t];
  }
}
function g2() {
  return new Date((/* @__PURE__ */ new Date()).setMonth((/* @__PURE__ */ new Date()).getMonth() + 1));
}
function y2() {
  return new Date((/* @__PURE__ */ new Date()).setHours((/* @__PURE__ */ new Date()).getHours() + 1));
}
function Vu(e, t) {
  (e === void 0 || e === "") && (e = "0.0.0"), (t === void 0 || e === "") && (t = "0.0.0");
  const n = e.split(".").map((s) => parseInt(s, 10)), r = t.split(".").map((s) => parseInt(s, 10));
  for (let s = 0; s < t.length; s++)
    if (s >= e.length && r.push(0), n[s] < r[s])
      return !1;
  return !0;
}
function w2() {
  let e = (/* @__PURE__ */ new Date()).getTime();
  return typeof performance < "u" && typeof performance.now == "function" && (e += performance.now()), "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (t) => {
    const n = (e + Math.random() * 16) % 16 | 0;
    return e = Math.floor(e / 16), (t === "x" ? n : n & 3 | 8).toString(16);
  });
}
function m2() {
  if (typeof self < "u")
    return self;
  if (typeof window < "u")
    return window;
  if (typeof global < "u")
    return global;
  throw new Error("Unexpected runtime environment - no supported global scope (`window`, `self`, `global`) available");
}
function b2(e, t, n) {
  return n ? `Use of '${n}' requires \`${t}\` which is unavailable on the '${e}' object within the currently executing environment.` : `\`${t}\` is unavailable on the '${e}' object within the currently executing environment.`;
}
function Df(e, { throwIfUnavailable: t, usageDesc: n, returnEmptyObject: r } = {}) {
  let s;
  try {
    if (s = m2(), s) {
      const o = s[e];
      if (o)
        return o;
    }
  } catch (o) {
    ta.error(`Error getting object '${e}' from global scope '${s}': ${o}`);
  }
  if (t) {
    const o = b2(s, e.toString(), n);
    throw ta.error(o), new Error(o);
  }
  if (r)
    return {};
}
function zo(e, t) {
  return Ff(Jn(e), t);
}
function Jn(e) {
  if (typeof e == "bigint")
    return e;
  if (typeof e == "string")
    return BigInt(e);
  if (typeof e == "number") {
    if (!Number.isInteger(e))
      throw new RangeError("Invalid value. Values of type 'number' must be an integer.");
    if (e > Number.MAX_SAFE_INTEGER)
      throw new RangeError(`Invalid value. Values of type 'number' must be less than or equal to ${Number.MAX_SAFE_INTEGER}. For larger values, try using a BigInt instead.`);
    return BigInt(e);
  }
  if (wr(e, Uint8Array))
    return BigInt(`0x${Ue(e)}`);
  throw new TypeError("intToBigInt: Invalid value type. Must be a number, bigint, BigInt-compatible string, or Uint8Array.");
}
function x2(e) {
  return /^0x/i.test(e) ? e.slice(2) : e;
}
function Up(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof e}`);
  return BigInt(`0x${e}`);
}
function xc(e, t = 8) {
  return (typeof e == "bigint" ? e : Jn(e)).toString(16).padStart(t * 2, "0");
}
function su(e) {
  return parseInt(e, 16);
}
function Ff(e, t = 16) {
  const n = xc(e, t);
  return At(n);
}
function S2(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
function v2(e, t) {
  return e & BigInt(1) << t;
}
function _d(e) {
  return A2(BigInt(`0x${Ue(e)}`), BigInt(e.byteLength * 8));
}
function A2(e, t) {
  return v2(e, t - BigInt(1)) ? e - (BigInt(1) << t) : e;
}
const E2 = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Ue(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += E2[n];
  return t;
}
function At(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof e}`);
  e = x2(e), e = e.length % 2 ? `0${e}` : e;
  const t = new Uint8Array(e.length / 2);
  for (let n = 0; n < t.length; n++) {
    const r = n * 2, s = e.slice(r, r + 2), o = Number.parseInt(s, 16);
    if (Number.isNaN(o) || o < 0)
      throw new Error("Invalid byte sequence");
    t[n] = o;
  }
  return t;
}
function Ci(e) {
  return new TextEncoder().encode(e);
}
function Sc(e) {
  return new TextDecoder().decode(e);
}
function k2(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function $2(e) {
  return String.fromCharCode.apply(null, e);
}
function I2(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function Op(e) {
  if (e.some(I2))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function As(...e) {
  if (!e.every((r) => r instanceof Uint8Array))
    throw new Error("Uint8Array list expected");
  if (e.length === 1)
    return e[0];
  const t = e.reduce((r, s) => r + s.length, 0), n = new Uint8Array(t);
  for (let r = 0, s = 0; r < e.length; r++) {
    const o = e[r];
    n.set(o, s), s += o.length;
  }
  return n;
}
function wn(e) {
  return As(...e.map((t) => typeof t == "number" ? Op([t]) : t instanceof Array ? Op(t) : t));
}
function wr(e, t) {
  var n, r;
  return e instanceof t || ((r = (n = e == null ? void 0 : e.constructor) == null ? void 0 : n.name) == null ? void 0 : r.toLowerCase()) === t.name;
}
const Py = "https://api.mainnet.hiro.so", Uy = "https://api.testnet.hiro.so", Oy = "http://localhost:3999", L2 = "https://hub.blockstack.org", C2 = 33, Gu = 32;
function T2(e) {
  if (e.length < Gu * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const t = e.slice(0, 2), n = e.slice(2, 2 + Gu * 2), r = e.slice(2 + Gu * 2);
  return {
    recoveryId: su(t),
    r: n,
    s: r
  };
}
function jf(e) {
  const t = typeof e == "string" ? At(e) : e;
  if (t.length != 32 && t.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${t.length}`);
  if (t.length == 33 && t[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return t;
}
function B2(e, t) {
  return (e[t + 0] << 8 | e[t + 1]) >>> 0;
}
function _2(e, t, n = 0) {
  return e[n + 0] = t >>> 8, e[n + 1] = t >>> 0, e;
}
function M2(e, t) {
  return e[t];
}
function N2(e, t, n = 0) {
  return e[n] = t, e;
}
function H2(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function hi(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
const P2 = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function U2(e, t) {
  const n = {};
  return Object.assign(n, P2, t), await fetch(e, n);
}
function O2(e) {
  let t = U2, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function D2(...e) {
  const { fetchLib: t, middlewares: n } = O2(e);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const c of n)
      typeof c.pre == "function" && (i = await Promise.resolve(c.pre({
        fetch: t,
        ...i
      })) ?? i);
    let a = await t(i.url, i.init);
    for (const c of n)
      typeof c.post == "function" && (a = await Promise.resolve(c.post({
        fetch: t,
        url: i.url,
        init: i.init,
        response: (a == null ? void 0 : a.clone()) ?? a
      })) ?? a);
    return a;
  };
}
class Dy {
  constructor(t = Ny.slice(), n = ((a) => (a = Df("location", { returnEmptyObject: !0 })) == null ? void 0 : a.origin)(), r = "", s = "/manifest.json", o = void 0, i = u2) {
    this.appDomain = n, this.scopes = t, this.redirectPath = r, this.manifestPath = s, this.coreNode = o, this.authenticatorURL = i;
  }
  redirectURI() {
    return `${this.appDomain}${this.redirectPath}`;
  }
  manifestURI() {
    return `${this.appDomain}${this.manifestPath}`;
  }
}
function Md(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function F2(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function Fy(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function j2(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Md(e.outputLen), Md(e.blockLen);
}
function R2(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function z2(e, t) {
  Fy(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const ni = {
  number: Md,
  bool: F2,
  bytes: Fy,
  hash: j2,
  exists: R2,
  output: z2
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Ku = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), us = (e, t) => e << 32 - t | e >>> t, V2 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!V2)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function G2(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function Rf(e) {
  if (typeof e == "string" && (e = G2(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let jy = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Ti(e) {
  const t = (r) => e().update(Rf(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let Ry = class extends jy {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, ni.hash(t);
    const r = Rf(n);
    if (this.iHash = t.create(), typeof this.iHash.update != "function")
      throw new TypeError("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const s = this.blockLen, o = new Uint8Array(s);
    o.set(r.length > s ? t.create().update(r).digest() : r);
    for (let i = 0; i < o.length; i++)
      o[i] ^= 54;
    this.iHash.update(o), this.oHash = t.create();
    for (let i = 0; i < o.length; i++)
      o[i] ^= 106;
    this.oHash.update(o), o.fill(0);
  }
  update(t) {
    return ni.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    ni.exists(this), ni.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
  }
  digest() {
    const t = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(t), t;
  }
  _cloneInto(t) {
    t || (t = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: a } = this;
    return t = t, t.finished = s, t.destroyed = o, t.blockLen = i, t.outputLen = a, t.oHash = n._cloneInto(t.oHash), t.iHash = r._cloneInto(t.iHash), t;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const ou = (e, t, n) => new Ry(e, t).update(n).digest();
ou.create = (e, t) => new Ry(e, t);
function K2(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + c, i, r), e.setUint32(t + d, a, r);
}
let zf = class extends jy {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = Ku(this.buffer);
  }
  update(t) {
    ni.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = Rf(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = Ku(t);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    ni.exists(this), ni.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    K2(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = Ku(t), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, f[u], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: a } = this;
    return t.length = s, t.pos = a, t.finished = o, t.destroyed = i, s % n && t.buffer.set(r), t;
  }
};
const X2 = (e, t, n) => e & t ^ ~e & n, Y2 = (e, t, n) => e & t ^ e & n ^ t & n, q2 = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]), lo = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), uo = new Uint32Array(64);
let zy = class extends zf {
  constructor() {
    super(64, 32, 8, !1), this.A = lo[0] | 0, this.B = lo[1] | 0, this.C = lo[2] | 0, this.D = lo[3] | 0, this.E = lo[4] | 0, this.F = lo[5] | 0, this.G = lo[6] | 0, this.H = lo[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: c } = this;
    return [t, n, r, s, o, i, a, c];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = c | 0;
  }
  process(t, n) {
    for (let u = 0; u < 16; u++, n += 4)
      uo[u] = t.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = uo[u - 15], y = uo[u - 2], S = us(g, 7) ^ us(g, 18) ^ g >>> 3, x = us(y, 17) ^ us(y, 19) ^ y >>> 10;
      uo[u] = x + uo[u - 7] + S + uo[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const g = us(a, 6) ^ us(a, 11) ^ us(a, 25), y = f + g + X2(a, c, d) + q2[u] + uo[u] | 0, x = (us(r, 2) ^ us(r, 13) ^ us(r, 22)) + Y2(r, s, o) | 0;
      f = d, d = c, c = a, a = i + y | 0, i = o, o = s, s = r, r = y + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, c, d, f);
  }
  roundClean() {
    uo.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, W2 = class extends zy {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const fa = Ti(() => new zy());
Ti(() => new W2());
const Z2 = {}, Vy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Z2
}, Symbol.toStringTag, { value: "Module" }));
/*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) */
const xt = BigInt(0), en = BigInt(1), Oo = BigInt(2), Qa = BigInt(3), Dp = BigInt(8), Ot = Object.freeze({
  a: xt,
  b: BigInt(7),
  P: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: en,
  Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
  Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee")
}), Fp = (e, t) => (e + t / Oo) / t, Pc = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  splitScalar(e) {
    const { n: t } = Ot, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -en * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), s = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), o = n, i = BigInt("0x100000000000000000000000000000000"), a = Fp(o * e, t), c = Fp(-r * e, t);
    let d = pe(e - a * n - c * s, t), f = pe(-a * r - c * o, t);
    const u = d > i, g = f > i;
    if (u && (d = t - d), g && (f = t - f), d > i || f > i)
      throw new Error("splitScalarEndo: Endomorphism failed, k=" + e);
    return { k1neg: u, k1: d, k2neg: g, k2: f };
  }
}, Jr = 32, pi = 32, Gy = 32, Ll = Jr + 1, Cl = 2 * Jr + 1;
function jp(e) {
  const { a: t, b: n } = Ot, r = pe(e * e), s = pe(r * e);
  return pe(s + t * e + n);
}
const Uc = Ot.a === xt;
class Vf extends Error {
  constructor(t) {
    super(t);
  }
}
function Rp(e) {
  if (!(e instanceof Lt))
    throw new TypeError("JacobianPoint expected");
}
class Lt {
  constructor(t, n, r) {
    this.x = t, this.y = n, this.z = r;
  }
  static fromAffine(t) {
    if (!(t instanceof ut))
      throw new TypeError("JacobianPoint#fromAffine: expected Point");
    return t.equals(ut.ZERO) ? Lt.ZERO : new Lt(t.x, t.y, en);
  }
  static toAffineBatch(t) {
    const n = nx(t.map((r) => r.z));
    return t.map((r, s) => r.toAffine(n[s]));
  }
  static normalizeZ(t) {
    return Lt.toAffineBatch(t).map(Lt.fromAffine);
  }
  equals(t) {
    Rp(t);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: a } = t, c = pe(s * s), d = pe(a * a), f = pe(n * d), u = pe(o * c), g = pe(pe(r * a) * d), y = pe(pe(i * s) * c);
    return f === u && g === y;
  }
  negate() {
    return new Lt(this.x, pe(-this.y), this.z);
  }
  double() {
    const { x: t, y: n, z: r } = this, s = pe(t * t), o = pe(n * n), i = pe(o * o), a = t + o, c = pe(Oo * (pe(a * a) - s - i)), d = pe(Qa * s), f = pe(d * d), u = pe(f - Oo * c), g = pe(d * (c - u) - Dp * i), y = pe(Oo * n * r);
    return new Lt(u, g, y);
  }
  add(t) {
    Rp(t);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: a } = t;
    if (o === xt || i === xt)
      return this;
    if (n === xt || r === xt)
      return t;
    const c = pe(s * s), d = pe(a * a), f = pe(n * d), u = pe(o * c), g = pe(pe(r * a) * d), y = pe(pe(i * s) * c), S = pe(u - f), x = pe(y - g);
    if (S === xt)
      return x === xt ? this.double() : Lt.ZERO;
    const I = pe(S * S), P = pe(S * I), T = pe(f * I), A = pe(x * x - P - Oo * T), k = pe(x * (T - A) - g * P), _ = pe(s * a * S);
    return new Lt(A, k, _);
  }
  subtract(t) {
    return this.add(t.negate());
  }
  multiplyUnsafe(t) {
    const n = Lt.ZERO;
    if (typeof t == "bigint" && t === xt)
      return n;
    let r = Gp(t);
    if (r === en)
      return this;
    if (!Uc) {
      let u = n, g = this;
      for (; r > xt; )
        r & en && (u = u.add(g)), g = g.double(), r >>= en;
      return u;
    }
    let { k1neg: s, k1: o, k2neg: i, k2: a } = Pc.splitScalar(r), c = n, d = n, f = this;
    for (; o > xt || a > xt; )
      o & en && (c = c.add(f)), a & en && (d = d.add(f)), f = f.double(), o >>= en, a >>= en;
    return s && (c = c.negate()), i && (d = d.negate()), d = new Lt(pe(d.x * Pc.beta), d.y, d.z), c.add(d);
  }
  precomputeWindow(t) {
    const n = Uc ? 128 / t + 1 : 256 / t + 1, r = [];
    let s = this, o = s;
    for (let i = 0; i < n; i++) {
      o = s, r.push(o);
      for (let a = 1; a < 2 ** (t - 1); a++)
        o = o.add(s), r.push(o);
      s = o.double();
    }
    return r;
  }
  wNAF(t, n) {
    !n && this.equals(Lt.BASE) && (n = ut.BASE);
    const r = n && n._WINDOW_SIZE || 1;
    if (256 % r)
      throw new Error("Point#wNAF: Invalid precomputation window, must be power of 2");
    let s = n && Nd.get(n);
    s || (s = this.precomputeWindow(r), n && r !== 1 && (s = Lt.normalizeZ(s), Nd.set(n, s)));
    let o = Lt.ZERO, i = Lt.BASE;
    const a = 1 + (Uc ? 128 / r : 256 / r), c = 2 ** (r - 1), d = BigInt(2 ** r - 1), f = 2 ** r, u = BigInt(r);
    for (let g = 0; g < a; g++) {
      const y = g * c;
      let S = Number(t & d);
      t >>= u, S > c && (S -= f, t += en);
      const x = y, I = y + Math.abs(S) - 1, P = g % 2 !== 0, T = S < 0;
      S === 0 ? i = i.add(Oc(P, s[x])) : o = o.add(Oc(T, s[I]));
    }
    return { p: o, f: i };
  }
  multiply(t, n) {
    let r = Gp(t), s, o;
    if (Uc) {
      const { k1neg: i, k1: a, k2neg: c, k2: d } = Pc.splitScalar(r);
      let { p: f, f: u } = this.wNAF(a, n), { p: g, f: y } = this.wNAF(d, n);
      f = Oc(i, f), g = Oc(c, g), g = new Lt(pe(g.x * Pc.beta), g.y, g.z), s = f.add(g), o = u.add(y);
    } else {
      const { p: i, f: a } = this.wNAF(r, n);
      s = i, o = a;
    }
    return Lt.normalizeZ([s, o])[0];
  }
  toAffine(t) {
    const { x: n, y: r, z: s } = this, o = this.equals(Lt.ZERO);
    t == null && (t = o ? Dp : Ta(s));
    const i = t, a = pe(i * i), c = pe(a * i), d = pe(n * a), f = pe(r * c), u = pe(s * i);
    if (o)
      return ut.ZERO;
    if (u !== en)
      throw new Error("invZ was invalid");
    return new ut(d, f);
  }
}
Lt.BASE = new Lt(Ot.Gx, Ot.Gy, en);
Lt.ZERO = new Lt(xt, en, xt);
function Oc(e, t) {
  const n = t.negate();
  return e ? n : t;
}
const Nd = /* @__PURE__ */ new WeakMap();
class ut {
  constructor(t, n) {
    this.x = t, this.y = n;
  }
  _setWindowSize(t) {
    this._WINDOW_SIZE = t, Nd.delete(this);
  }
  hasEvenY() {
    return this.y % Oo === xt;
  }
  static fromCompressedHex(t) {
    const n = t.length === 32, r = Tr(n ? t : t.subarray(1));
    if (!wl(r))
      throw new Error("Point is not on curve");
    const s = jp(r);
    let o = tx(s);
    const i = (o & en) === en;
    n ? i && (o = pe(-o)) : (t[0] & 1) === 1 !== i && (o = pe(-o));
    const a = new ut(r, o);
    return a.assertValidity(), a;
  }
  static fromUncompressedHex(t) {
    const n = Tr(t.subarray(1, Jr + 1)), r = Tr(t.subarray(Jr + 1, Jr * 2 + 1)), s = new ut(n, r);
    return s.assertValidity(), s;
  }
  static fromHex(t) {
    const n = Es(t), r = n.length, s = n[0];
    if (r === Jr)
      return this.fromCompressedHex(n);
    if (r === Ll && (s === 2 || s === 3))
      return this.fromCompressedHex(n);
    if (r === Cl && s === 4)
      return this.fromUncompressedHex(n);
    throw new Error(`Point.fromHex: received invalid point. Expected 32-${Ll} compressed bytes or ${Cl} uncompressed bytes, not ${r}`);
  }
  static fromPrivateKey(t) {
    return ut.BASE.multiply(gi(t));
  }
  static fromSignature(t, n, r) {
    const { r: s, s: o } = Yy(n);
    if (![0, 1, 2, 3].includes(r))
      throw new Error("Cannot recover: invalid recovery bit");
    const i = Gf(Es(t)), { n: a } = Ot, c = r === 2 || r === 3 ? s + a : s, d = Ta(c, a), f = pe(-i * d, a), u = pe(o * d, a), g = r & 1 ? "03" : "02", y = ut.fromHex(g + Do(c)), S = ut.BASE.multiplyAndAddUnsafe(y, f, u);
    if (!S)
      throw new Error("Cannot recover signature: point at infinify");
    return S.assertValidity(), S;
  }
  toRawBytes(t = !1) {
    return Fo(this.toHex(t));
  }
  toHex(t = !1) {
    const n = Do(this.x);
    return t ? `${this.hasEvenY() ? "02" : "03"}${n}` : `04${n}${Do(this.y)}`;
  }
  toHexX() {
    return this.toHex(!0).slice(2);
  }
  toRawX() {
    return this.toRawBytes(!0).slice(1);
  }
  assertValidity() {
    const t = "Point is not on elliptic curve", { x: n, y: r } = this;
    if (!wl(n) || !wl(r))
      throw new Error(t);
    const s = pe(r * r), o = jp(n);
    if (pe(s - o) !== xt)
      throw new Error(t);
  }
  equals(t) {
    return this.x === t.x && this.y === t.y;
  }
  negate() {
    return new ut(this.x, pe(-this.y));
  }
  double() {
    return Lt.fromAffine(this).double().toAffine();
  }
  add(t) {
    return Lt.fromAffine(this).add(Lt.fromAffine(t)).toAffine();
  }
  subtract(t) {
    return this.add(t.negate());
  }
  multiply(t) {
    return Lt.fromAffine(this).multiply(t, this).toAffine();
  }
  multiplyAndAddUnsafe(t, n, r) {
    const s = Lt.fromAffine(this), o = n === xt || n === en || this !== ut.BASE ? s.multiplyUnsafe(n) : s.multiply(n), i = Lt.fromAffine(t).multiplyUnsafe(r), a = o.add(i);
    return a.equals(Lt.ZERO) ? void 0 : a.toAffine();
  }
}
ut.BASE = new ut(Ot.Gx, Ot.Gy);
ut.ZERO = new ut(xt, xt);
function zp(e) {
  return Number.parseInt(e[0], 16) >= 8 ? "00" + e : e;
}
function Vp(e) {
  if (e.length < 2 || e[0] !== 2)
    throw new Error(`Invalid signature integer tag: ${ha(e)}`);
  const t = e[1], n = e.subarray(2, t + 2);
  if (!t || n.length !== t)
    throw new Error("Invalid signature integer: wrong length");
  if (n[0] === 0 && n[1] <= 127)
    throw new Error("Invalid signature integer: trailing length");
  return { data: Tr(n), left: e.subarray(t + 2) };
}
function J2(e) {
  if (e.length < 2 || e[0] != 48)
    throw new Error(`Invalid signature tag: ${ha(e)}`);
  if (e[1] !== e.length - 2)
    throw new Error("Invalid signature: incorrect length");
  const { data: t, left: n } = Vp(e.subarray(2)), { data: r, left: s } = Vp(n);
  if (s.length)
    throw new Error(`Invalid signature: left bytes after parsing: ${ha(s)}`);
  return { r: t, s: r };
}
class Cr {
  constructor(t, n) {
    this.r = t, this.s = n, this.assertValidity();
  }
  static fromCompact(t) {
    const n = t instanceof Uint8Array, r = "Signature.fromCompact";
    if (typeof t != "string" && !n)
      throw new TypeError(`${r}: Expected string or Uint8Array`);
    const s = n ? ha(t) : t;
    if (s.length !== 128)
      throw new Error(`${r}: Expected 64-byte hex`);
    return new Cr(Tl(s.slice(0, 64)), Tl(s.slice(64, 128)));
  }
  static fromDER(t) {
    const n = t instanceof Uint8Array;
    if (typeof t != "string" && !n)
      throw new TypeError("Signature.fromDER: Expected string or Uint8Array");
    const { r, s } = J2(n ? t : Fo(t));
    return new Cr(r, s);
  }
  static fromHex(t) {
    return this.fromDER(t);
  }
  assertValidity() {
    const { r: t, s: n } = this;
    if (!ga(t))
      throw new Error("Invalid Signature: r must be 0 < r < n");
    if (!ga(n))
      throw new Error("Invalid Signature: s must be 0 < s < n");
  }
  hasHighS() {
    const t = Ot.n >> en;
    return this.s > t;
  }
  normalizeS() {
    return this.hasHighS() ? new Cr(this.r, pe(-this.s, Ot.n)) : this;
  }
  toDERRawBytes() {
    return Fo(this.toDERHex());
  }
  toDERHex() {
    const t = zp(ja(this.s)), n = zp(ja(this.r)), r = t.length / 2, s = n.length / 2, o = ja(r), i = ja(s);
    return `30${ja(s + r + 4)}02${i}${n}02${o}${t}`;
  }
  toRawBytes() {
    return this.toDERRawBytes();
  }
  toHex() {
    return this.toDERHex();
  }
  toCompactRawBytes() {
    return Fo(this.toCompactHex());
  }
  toCompactHex() {
    return Do(this.r) + Do(this.s);
  }
}
function Po(...e) {
  if (!e.every((r) => r instanceof Uint8Array))
    throw new Error("Uint8Array list expected");
  if (e.length === 1)
    return e[0];
  const t = e.reduce((r, s) => r + s.length, 0), n = new Uint8Array(t);
  for (let r = 0, s = 0; r < e.length; r++) {
    const o = e[r];
    n.set(o, s), s += o.length;
  }
  return n;
}
const Q2 = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function ha(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Expected Uint8Array");
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += Q2[e[n]];
  return t;
}
const ex = BigInt("0x10000000000000000000000000000000000000000000000000000000000000000");
function Do(e) {
  if (typeof e != "bigint")
    throw new Error("Expected bigint");
  if (!(xt <= e && e < ex))
    throw new Error("Expected number 0 <= n < 2^256");
  return e.toString(16).padStart(64, "0");
}
function pa(e) {
  const t = Fo(Do(e));
  if (t.length !== 32)
    throw new Error("Error: expected 32 bytes");
  return t;
}
function ja(e) {
  const t = e.toString(16);
  return t.length & 1 ? `0${t}` : t;
}
function Tl(e) {
  if (typeof e != "string")
    throw new TypeError("hexToNumber: expected string, got " + typeof e);
  return BigInt(`0x${e}`);
}
function Fo(e) {
  if (typeof e != "string")
    throw new TypeError("hexToBytes: expected string, got " + typeof e);
  if (e.length % 2)
    throw new Error("hexToBytes: received invalid unpadded hex" + e.length);
  const t = new Uint8Array(e.length / 2);
  for (let n = 0; n < t.length; n++) {
    const r = n * 2, s = e.slice(r, r + 2), o = Number.parseInt(s, 16);
    if (Number.isNaN(o) || o < 0)
      throw new Error("Invalid byte sequence");
    t[n] = o;
  }
  return t;
}
function Tr(e) {
  return Tl(ha(e));
}
function Es(e) {
  return e instanceof Uint8Array ? Uint8Array.from(e) : Fo(e);
}
function Gp(e) {
  if (typeof e == "number" && Number.isSafeInteger(e) && e > 0)
    return BigInt(e);
  if (typeof e == "bigint" && ga(e))
    return e;
  throw new TypeError("Expected valid private scalar: 0 < scalar < curve.n");
}
function pe(e, t = Ot.P) {
  const n = e % t;
  return n >= xt ? n : t + n;
}
function Ur(e, t) {
  const { P: n } = Ot;
  let r = e;
  for (; t-- > xt; )
    r *= r, r %= n;
  return r;
}
function tx(e) {
  const { P: t } = Ot, n = BigInt(6), r = BigInt(11), s = BigInt(22), o = BigInt(23), i = BigInt(44), a = BigInt(88), c = e * e * e % t, d = c * c * e % t, f = Ur(d, Qa) * d % t, u = Ur(f, Qa) * d % t, g = Ur(u, Oo) * c % t, y = Ur(g, r) * g % t, S = Ur(y, s) * y % t, x = Ur(S, i) * S % t, I = Ur(x, a) * x % t, P = Ur(I, i) * S % t, T = Ur(P, Qa) * d % t, A = Ur(T, o) * y % t, k = Ur(A, n) * c % t, _ = Ur(k, Oo);
  if (_ * _ % t !== e)
    throw new Error("Cannot find square root");
  return _;
}
function Ta(e, t = Ot.P) {
  if (e === xt || t <= xt)
    throw new Error(`invert: expected positive integers, got n=${e} mod=${t}`);
  let n = pe(e, t), r = t, s = xt, o = en;
  for (; n !== xt; ) {
    const a = r / n, c = r % n, d = s - o * a;
    r = n, n = c, s = o, o = d;
  }
  if (r !== en)
    throw new Error("invert: does not exist");
  return pe(s, t);
}
function nx(e, t = Ot.P) {
  const n = new Array(e.length), r = e.reduce((o, i, a) => i === xt ? o : (n[a] = o, pe(o * i, t)), en), s = Ta(r, t);
  return e.reduceRight((o, i, a) => i === xt ? o : (n[a] = pe(o * n[a], t), pe(o * i, t)), s), n;
}
function rx(e) {
  const t = e.length * 8 - pi * 8, n = Tr(e);
  return t > 0 ? n >> BigInt(t) : n;
}
function Gf(e, t = !1) {
  const n = rx(e);
  if (t)
    return n;
  const { n: r } = Ot;
  return n >= r ? n - r : n;
}
let ca, ec;
class Ky {
  constructor(t, n) {
    if (this.hashLen = t, this.qByteLen = n, typeof t != "number" || t < 2)
      throw new Error("hashLen must be a number");
    if (typeof n != "number" || n < 2)
      throw new Error("qByteLen must be a number");
    this.v = new Uint8Array(t).fill(1), this.k = new Uint8Array(t).fill(0), this.counter = 0;
  }
  hmac(...t) {
    return hn.hmacSha256(this.k, ...t);
  }
  hmacSync(...t) {
    return ec(this.k, ...t);
  }
  checkSync() {
    if (typeof ec != "function")
      throw new Vf("hmacSha256Sync needs to be set");
  }
  incr() {
    if (this.counter >= 1e3)
      throw new Error("Tried 1,000 k values for sign(), all were invalid");
    this.counter += 1;
  }
  async reseed(t = new Uint8Array()) {
    this.k = await this.hmac(this.v, Uint8Array.from([0]), t), this.v = await this.hmac(this.v), t.length !== 0 && (this.k = await this.hmac(this.v, Uint8Array.from([1]), t), this.v = await this.hmac(this.v));
  }
  reseedSync(t = new Uint8Array()) {
    this.checkSync(), this.k = this.hmacSync(this.v, Uint8Array.from([0]), t), this.v = this.hmacSync(this.v), t.length !== 0 && (this.k = this.hmacSync(this.v, Uint8Array.from([1]), t), this.v = this.hmacSync(this.v));
  }
  async generate() {
    this.incr();
    let t = 0;
    const n = [];
    for (; t < this.qByteLen; ) {
      this.v = await this.hmac(this.v);
      const r = this.v.slice();
      n.push(r), t += this.v.length;
    }
    return Po(...n);
  }
  generateSync() {
    this.checkSync(), this.incr();
    let t = 0;
    const n = [];
    for (; t < this.qByteLen; ) {
      this.v = this.hmacSync(this.v);
      const r = this.v.slice();
      n.push(r), t += this.v.length;
    }
    return Po(...n);
  }
}
function ga(e) {
  return xt < e && e < Ot.n;
}
function wl(e) {
  return xt < e && e < Ot.P;
}
function Xy(e, t, n, r = !0) {
  const { n: s } = Ot, o = Gf(e, !0);
  if (!ga(o))
    return;
  const i = Ta(o, s), a = ut.BASE.multiply(o), c = pe(a.x, s);
  if (c === xt)
    return;
  const d = pe(i * pe(t + n * c, s), s);
  if (d === xt)
    return;
  let f = new Cr(c, d), u = (a.x === f.r ? 0 : 2) | Number(a.y & en);
  return r && f.hasHighS() && (f = f.normalizeS(), u ^= 1), { sig: f, recovery: u };
}
function gi(e) {
  let t;
  if (typeof e == "bigint")
    t = e;
  else if (typeof e == "number" && Number.isSafeInteger(e) && e > 0)
    t = BigInt(e);
  else if (typeof e == "string") {
    if (e.length !== 2 * pi)
      throw new Error("Expected 32 bytes of private key");
    t = Tl(e);
  } else if (e instanceof Uint8Array) {
    if (e.length !== pi)
      throw new Error("Expected 32 bytes of private key");
    t = Tr(e);
  } else
    throw new TypeError("Expected valid private key");
  if (!ga(t))
    throw new Error("Expected private key: 0 < key < n");
  return t;
}
function Kf(e) {
  return e instanceof ut ? (e.assertValidity(), e) : ut.fromHex(e);
}
function Yy(e) {
  if (e instanceof Cr)
    return e.assertValidity(), e;
  try {
    return Cr.fromDER(e);
  } catch {
    return Cr.fromCompact(e);
  }
}
function vc(e, t = !1) {
  return ut.fromPrivateKey(e).toRawBytes(t);
}
function sx(e, t, n, r = !1) {
  return ut.fromSignature(e, t, n).toRawBytes(r);
}
function Kp(e) {
  const t = e instanceof Uint8Array, n = typeof e == "string", r = (t || n) && e.length;
  return t ? r === Ll || r === Cl : n ? r === Ll * 2 || r === Cl * 2 : e instanceof ut;
}
function Xf(e, t, n = !1) {
  if (Kp(e))
    throw new TypeError("getSharedSecret: first arg must be private key");
  if (!Kp(t))
    throw new TypeError("getSharedSecret: second arg must be public key");
  const r = Kf(t);
  return r.assertValidity(), r.multiply(gi(e)).toRawBytes(n);
}
function qy(e) {
  const t = e.length > Jr ? e.slice(0, Jr) : e;
  return Tr(t);
}
function ox(e) {
  const t = qy(e), n = pe(t, Ot.n);
  return Wy(n < xt ? t : n);
}
function Wy(e) {
  return pa(e);
}
function Zy(e, t, n) {
  if (e == null)
    throw new Error(`sign: expected valid message hash, not "${e}"`);
  const r = Es(e), s = gi(t), o = [Wy(s), ox(r)];
  if (n != null) {
    n === !0 && (n = hn.randomBytes(Jr));
    const c = Es(n);
    if (c.length !== Jr)
      throw new Error(`sign: Expected ${Jr} bytes of extra data`);
    o.push(c);
  }
  const i = Po(...o), a = qy(r);
  return { seed: i, m: a, d: s };
}
function Jy(e, t) {
  const { sig: n, recovery: r } = e, { der: s, recovered: o } = Object.assign({ canonical: !0, der: !0 }, t), i = s ? n.toDERRawBytes() : n.toCompactRawBytes();
  return o ? [i, r] : i;
}
async function ix(e, t, n = {}) {
  const { seed: r, m: s, d: o } = Zy(e, t, n.extraEntropy), i = new Ky(Gy, pi);
  await i.reseed(r);
  let a;
  for (; !(a = Xy(await i.generate(), s, o, n.canonical)); )
    await i.reseed();
  return Jy(a, n);
}
function iu(e, t, n = {}) {
  const { seed: r, m: s, d: o } = Zy(e, t, n.extraEntropy), i = new Ky(Gy, pi);
  i.reseedSync(r);
  let a;
  for (; !(a = Xy(i.generateSync(), s, o, n.canonical)); )
    i.reseedSync();
  return Jy(a, n);
}
const ax = { strict: !0 };
function cx(e, t, n, r = ax) {
  let s;
  try {
    s = Yy(e), t = Es(t);
  } catch {
    return !1;
  }
  const { r: o, s: i } = s;
  if (r.strict && s.hasHighS())
    return !1;
  const a = Gf(t);
  let c;
  try {
    c = Kf(n);
  } catch {
    return !1;
  }
  const { n: d } = Ot, f = Ta(i, d), u = pe(a * f, d), g = pe(o * f, d), y = ut.BASE.multiplyAndAddUnsafe(c, u, g);
  return y ? pe(y.x, d) === o : !1;
}
function Bl(e) {
  return pe(Tr(e), Ot.n);
}
class ya {
  constructor(t, n) {
    this.r = t, this.s = n, this.assertValidity();
  }
  static fromHex(t) {
    const n = Es(t);
    if (n.length !== 64)
      throw new TypeError(`SchnorrSignature.fromHex: expected 64 bytes, not ${n.length}`);
    const r = Tr(n.subarray(0, 32)), s = Tr(n.subarray(32, 64));
    return new ya(r, s);
  }
  assertValidity() {
    const { r: t, s: n } = this;
    if (!wl(t) || !ga(n))
      throw new Error("Invalid signature");
  }
  toHex() {
    return Do(this.r) + Do(this.s);
  }
  toRawBytes() {
    return Fo(this.toHex());
  }
}
function lx(e) {
  return ut.fromPrivateKey(e).toRawX();
}
class Qy {
  constructor(t, n, r = hn.randomBytes()) {
    if (t == null)
      throw new TypeError(`sign: Expected valid message, not "${t}"`);
    this.m = Es(t);
    const { x: s, scalar: o } = this.getScalar(gi(n));
    if (this.px = s, this.d = o, this.rand = Es(r), this.rand.length !== 32)
      throw new TypeError("sign: Expected 32 bytes of aux randomness");
  }
  getScalar(t) {
    const n = ut.fromPrivateKey(t), r = n.hasEvenY() ? t : Ot.n - t;
    return { point: n, scalar: r, x: n.toRawX() };
  }
  initNonce(t, n) {
    return pa(t ^ Tr(n));
  }
  finalizeNonce(t) {
    const n = pe(Tr(t), Ot.n);
    if (n === xt)
      throw new Error("sign: Creation of signature failed. k is zero");
    const { point: r, x: s, scalar: o } = this.getScalar(n);
    return { R: r, rx: s, k: o };
  }
  finalizeSig(t, n, r, s) {
    return new ya(t.x, pe(n + r * s, Ot.n)).toRawBytes();
  }
  error() {
    throw new Error("sign: Invalid signature produced");
  }
  async calc() {
    const { m: t, d: n, px: r, rand: s } = this, o = hn.taggedHash, i = this.initNonce(n, await o(Ho.aux, s)), { R: a, rx: c, k: d } = this.finalizeNonce(await o(Ho.nonce, i, r, t)), f = Bl(await o(Ho.challenge, c, r, t)), u = this.finalizeSig(a, d, f, n);
    return await nw(u, t, r) || this.error(), u;
  }
  calcSync() {
    const { m: t, d: n, px: r, rand: s } = this, o = hn.taggedHashSync, i = this.initNonce(n, o(Ho.aux, s)), { R: a, rx: c, k: d } = this.finalizeNonce(o(Ho.nonce, i, r, t)), f = Bl(o(Ho.challenge, c, r, t)), u = this.finalizeSig(a, d, f, n);
    return rw(u, t, r) || this.error(), u;
  }
}
async function ux(e, t, n) {
  return new Qy(e, t, n).calc();
}
function dx(e, t, n) {
  return new Qy(e, t, n).calcSync();
}
function ew(e, t, n) {
  const r = e instanceof ya, s = r ? e : ya.fromHex(e);
  return r && s.assertValidity(), {
    ...s,
    m: Es(t),
    P: Kf(n)
  };
}
function tw(e, t, n, r) {
  const s = ut.BASE.multiplyAndAddUnsafe(t, gi(n), pe(-r, Ot.n));
  return !(!s || !s.hasEvenY() || s.x !== e);
}
async function nw(e, t, n) {
  try {
    const { r, s, m: o, P: i } = ew(e, t, n), a = Bl(await hn.taggedHash(Ho.challenge, pa(r), i.toRawX(), o));
    return tw(r, i, s, a);
  } catch {
    return !1;
  }
}
function rw(e, t, n) {
  try {
    const { r, s, m: o, P: i } = ew(e, t, n), a = Bl(hn.taggedHashSync(Ho.challenge, pa(r), i.toRawX(), o));
    return tw(r, i, s, a);
  } catch (r) {
    if (r instanceof Vf)
      throw r;
    return !1;
  }
}
const fx = {
  Signature: ya,
  getPublicKey: lx,
  sign: ux,
  verify: nw,
  signSync: dx,
  verifySync: rw
};
ut.BASE._setWindowSize(8);
const xr = {
  node: Vy,
  web: typeof self == "object" && "crypto" in self ? self.crypto : void 0
}, Ho = {
  challenge: "BIP0340/challenge",
  aux: "BIP0340/aux",
  nonce: "BIP0340/nonce"
}, Dc = {}, hn = {
  bytesToHex: ha,
  hexToBytes: Fo,
  concatBytes: Po,
  mod: pe,
  invert: Ta,
  isValidPrivateKey(e) {
    try {
      return gi(e), !0;
    } catch {
      return !1;
    }
  },
  _bigintTo32Bytes: pa,
  _normalizePrivateKey: gi,
  hashToPrivateKey: (e) => {
    e = Es(e);
    const t = pi + 8;
    if (e.length < t || e.length > 1024)
      throw new Error("Expected valid bytes of private key as per FIPS 186");
    const n = pe(Tr(e), Ot.n - en) + en;
    return pa(n);
  },
  randomBytes: (e = 32) => {
    if (xr.web)
      return xr.web.getRandomValues(new Uint8Array(e));
    if (xr.node) {
      const { randomBytes: t } = xr.node;
      return Uint8Array.from(t(e));
    } else
      throw new Error("The environment doesn't have randomBytes function");
  },
  randomPrivateKey: () => hn.hashToPrivateKey(hn.randomBytes(pi + 8)),
  precompute(e = 8, t = ut.BASE) {
    const n = t === ut.BASE ? t : new ut(t.x, t.y);
    return n._setWindowSize(e), n.multiply(Qa), n;
  },
  sha256: async (...e) => {
    if (xr.web) {
      const t = await xr.web.subtle.digest("SHA-256", Po(...e));
      return new Uint8Array(t);
    } else if (xr.node) {
      const { createHash: t } = xr.node, n = t("sha256");
      return e.forEach((r) => n.update(r)), Uint8Array.from(n.digest());
    } else
      throw new Error("The environment doesn't have sha256 function");
  },
  hmacSha256: async (e, ...t) => {
    if (xr.web) {
      const n = await xr.web.subtle.importKey("raw", e, { name: "HMAC", hash: { name: "SHA-256" } }, !1, ["sign"]), r = Po(...t), s = await xr.web.subtle.sign("HMAC", n, r);
      return new Uint8Array(s);
    } else if (xr.node) {
      const { createHmac: n } = xr.node, r = n("sha256", e);
      return t.forEach((s) => r.update(s)), Uint8Array.from(r.digest());
    } else
      throw new Error("The environment doesn't have hmac-sha256 function");
  },
  sha256Sync: void 0,
  hmacSha256Sync: void 0,
  taggedHash: async (e, ...t) => {
    let n = Dc[e];
    if (n === void 0) {
      const r = await hn.sha256(Uint8Array.from(e, (s) => s.charCodeAt(0)));
      n = Po(r, r), Dc[e] = n;
    }
    return hn.sha256(n, ...t);
  },
  taggedHashSync: (e, ...t) => {
    if (typeof ca != "function")
      throw new Vf("sha256Sync is undefined, you need to set it");
    let n = Dc[e];
    if (n === void 0) {
      const r = ca(Uint8Array.from(e, (s) => s.charCodeAt(0)));
      n = Po(r, r), Dc[e] = n;
    }
    return ca(n, ...t);
  },
  _JacobianPoint: Lt
};
Object.defineProperties(hn, {
  sha256Sync: {
    configurable: !1,
    get() {
      return ca;
    },
    set(e) {
      ca || (ca = e);
    }
  },
  hmacSha256Sync: {
    configurable: !1,
    get() {
      return ec;
    },
    set(e) {
      ec || (ec = e);
    }
  }
});
const hx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CURVE: Ot,
  Point: ut,
  Signature: Cr,
  getPublicKey: vc,
  getSharedSecret: Xf,
  recoverPublicKey: sx,
  schnorr: fx,
  sign: ix,
  signSync: iu,
  utils: hn,
  verify: cx
}, Symbol.toStringTag, { value: "Module" }));
var Ac = {};
Ac.byteLength = mx;
var px = Ac.toByteArray = xx, gx = Ac.fromByteArray = Ax, ws = [], Dr = [], yx = typeof Uint8Array < "u" ? Uint8Array : Array, Xu = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var Yi = 0, wx = Xu.length; Yi < wx; ++Yi)
  ws[Yi] = Xu[Yi], Dr[Xu.charCodeAt(Yi)] = Yi;
Dr[45] = 62;
Dr[95] = 63;
function sw(e) {
  var t = e.length;
  if (t % 4 > 0)
    throw new Error("Invalid string. Length must be a multiple of 4");
  var n = e.indexOf("=");
  n === -1 && (n = t);
  var r = n === t ? 0 : 4 - n % 4;
  return [n, r];
}
function mx(e) {
  var t = sw(e), n = t[0], r = t[1];
  return (n + r) * 3 / 4 - r;
}
function bx(e, t, n) {
  return (t + n) * 3 / 4 - n;
}
function xx(e) {
  var t, n = sw(e), r = n[0], s = n[1], o = new yx(bx(e, r, s)), i = 0, a = s > 0 ? r - 4 : r, c;
  for (c = 0; c < a; c += 4)
    t = Dr[e.charCodeAt(c)] << 18 | Dr[e.charCodeAt(c + 1)] << 12 | Dr[e.charCodeAt(c + 2)] << 6 | Dr[e.charCodeAt(c + 3)], o[i++] = t >> 16 & 255, o[i++] = t >> 8 & 255, o[i++] = t & 255;
  return s === 2 && (t = Dr[e.charCodeAt(c)] << 2 | Dr[e.charCodeAt(c + 1)] >> 4, o[i++] = t & 255), s === 1 && (t = Dr[e.charCodeAt(c)] << 10 | Dr[e.charCodeAt(c + 1)] << 4 | Dr[e.charCodeAt(c + 2)] >> 2, o[i++] = t >> 8 & 255, o[i++] = t & 255), o;
}
function Sx(e) {
  return ws[e >> 18 & 63] + ws[e >> 12 & 63] + ws[e >> 6 & 63] + ws[e & 63];
}
function vx(e, t, n) {
  for (var r, s = [], o = t; o < n; o += 3)
    r = (e[o] << 16 & 16711680) + (e[o + 1] << 8 & 65280) + (e[o + 2] & 255), s.push(Sx(r));
  return s.join("");
}
function Ax(e) {
  for (var t, n = e.length, r = n % 3, s = [], o = 16383, i = 0, a = n - r; i < a; i += o)
    s.push(vx(e, i, i + o > a ? a : i + o));
  return r === 1 ? (t = e[n - 1], s.push(
    ws[t >> 2] + ws[t << 4 & 63] + "=="
  )) : r === 2 && (t = (e[n - 2] << 8) + e[n - 1], s.push(
    ws[t >> 10] + ws[t >> 4 & 63] + ws[t << 2 & 63] + "="
  )), s.join("");
}
function Ex() {
  return typeof crypto < "u" && typeof crypto.subtle < "u";
}
const kx = 'Crypto lib not found. Either the WebCrypto "crypto.subtle" or Node.js "crypto" module must be available.';
async function $x() {
  if (Ex())
    return {
      lib: crypto.subtle,
      name: "subtleCrypto"
    };
  try {
    return {
      lib: require("crypto"),
      name: "nodeCrypto"
    };
  } catch {
    throw new Error(kx);
  }
}
class Ix {
  constructor(t, n) {
    this.createCipher = t, this.createDecipher = n;
  }
  async encrypt(t, n, r, s) {
    if (t !== "aes-128-cbc" && t !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${t}"`);
    const o = this.createCipher(t, n, r), i = new Uint8Array(As(o.update(s), o.final()));
    return Promise.resolve(i);
  }
  async decrypt(t, n, r, s) {
    if (t !== "aes-128-cbc" && t !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${t}"`);
    const o = this.createDecipher(t, n, r), i = new Uint8Array(As(o.update(s), o.final()));
    return Promise.resolve(i);
  }
}
class Lx {
  constructor(t) {
    this.subtleCrypto = t;
  }
  async encrypt(t, n, r, s) {
    let o, i;
    if (t === "aes-128-cbc")
      o = "AES-CBC", i = 128;
    else if (t === "aes-256-cbc")
      o = "AES-CBC", i = 256;
    else
      throw new Error(`Unsupported cipher algorithm "${t}"`);
    const a = await this.subtleCrypto.importKey("raw", n, { name: o, length: i }, !1, ["encrypt"]), c = await this.subtleCrypto.encrypt({ name: o, iv: r }, a, s);
    return new Uint8Array(c);
  }
  async decrypt(t, n, r, s) {
    let o, i;
    if (t === "aes-128-cbc")
      o = "AES-CBC", i = 128;
    else if (t === "aes-256-cbc")
      o = "AES-CBC", i = 256;
    else
      throw new Error(`Unsupported cipher algorithm "${t}"`);
    const a = await this.subtleCrypto.importKey("raw", n, { name: o, length: i }, !1, ["decrypt"]), c = await this.subtleCrypto.decrypt({ name: o, iv: r }, a, s);
    return new Uint8Array(c);
  }
}
async function ow() {
  const e = await $x();
  return e.name === "subtleCrypto" ? new Lx(e.lib) : new Ix(e.lib.createCipheriv, e.lib.createDecipheriv);
}
function Cx(e) {
  if (e.length >= 255)
    throw new TypeError("Alphabet too long");
  for (var t = new Uint8Array(256), n = 0; n < t.length; n++)
    t[n] = 255;
  for (var r = 0; r < e.length; r++) {
    var s = e.charAt(r), o = s.charCodeAt(0);
    if (t[o] !== 255)
      throw new TypeError(s + " is ambiguous");
    t[o] = r;
  }
  var i = e.length, a = e.charAt(0), c = Math.log(i) / Math.log(256), d = Math.log(256) / Math.log(i);
  function f(y) {
    if (y instanceof Uint8Array || (ArrayBuffer.isView(y) ? y = new Uint8Array(y.buffer, y.byteOffset, y.byteLength) : Array.isArray(y) && (y = Uint8Array.from(y))), !(y instanceof Uint8Array))
      throw new TypeError("Expected Uint8Array");
    if (y.length === 0)
      return "";
    for (var S = 0, x = 0, I = 0, P = y.length; I !== P && y[I] === 0; )
      I++, S++;
    for (var T = (P - I) * d + 1 >>> 0, A = new Uint8Array(T); I !== P; ) {
      for (var k = y[I], _ = 0, G = T - 1; (k !== 0 || _ < x) && G !== -1; G--, _++)
        k += 256 * A[G] >>> 0, A[G] = k % i >>> 0, k = k / i >>> 0;
      if (k !== 0)
        throw new Error("Non-zero carry");
      x = _, I++;
    }
    for (var J = T - x; J !== T && A[J] === 0; )
      J++;
    for (var q = a.repeat(S); J < T; ++J)
      q += e.charAt(A[J]);
    return q;
  }
  function u(y) {
    if (typeof y != "string")
      throw new TypeError("Expected String");
    if (y.length === 0)
      return new Uint8Array();
    for (var S = 0, x = 0, I = 0; y[S] === a; )
      x++, S++;
    for (var P = (y.length - S) * c + 1 >>> 0, T = new Uint8Array(P); y[S]; ) {
      var A = y.charCodeAt(S);
      if (A > 255)
        return;
      var k = t[A];
      if (k === 255)
        return;
      for (var _ = 0, G = P - 1; (k !== 0 || _ < I) && G !== -1; G--, _++)
        k += i * T[G] >>> 0, T[G] = k % 256 >>> 0, k = k / 256 >>> 0;
      if (k !== 0)
        throw new Error("Non-zero carry");
      I = _, S++;
    }
    for (var J = P - I; J !== P && T[J] === 0; )
      J++;
    for (var q = new Uint8Array(x + (P - J)), j = x; J !== P; )
      q[j++] = T[J++];
    return q;
  }
  function g(y) {
    var S = u(y);
    if (S)
      return S;
    throw new Error("Non-base" + i + " character");
  }
  return {
    encode: f,
    decodeUnsafe: u,
    decode: g
  };
}
var iw = Cx;
const Tx = iw, Bx = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var _x = Tx(Bx);
const Mx = /* @__PURE__ */ Cy(_x), Nx = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), aw = Uint8Array.from({ length: 16 }, (e, t) => t), Hx = aw.map((e) => (9 * e + 5) % 16);
let Yf = [aw], qf = [Hx];
for (let e = 0; e < 4; e++)
  for (let t of [Yf, qf])
    t.push(t[e].map((n) => Nx[n]));
const cw = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), Px = Yf.map((e, t) => e.map((n) => cw[t][n])), Ux = qf.map((e, t) => e.map((n) => cw[t][n])), Ox = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), Dx = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Fc = (e, t) => e << t | e >>> 32 - t;
function Xp(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const jc = new Uint32Array(16);
let Fx = class extends zf {
  constructor() {
    super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
  }
  get() {
    const { h0: t, h1: n, h2: r, h3: s, h4: o } = this;
    return [t, n, r, s, o];
  }
  set(t, n, r, s, o) {
    this.h0 = t | 0, this.h1 = n | 0, this.h2 = r | 0, this.h3 = s | 0, this.h4 = o | 0;
  }
  process(t, n) {
    for (let y = 0; y < 16; y++, n += 4)
      jc[y] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, c = a, d = this.h3 | 0, f = d, u = this.h4 | 0, g = u;
    for (let y = 0; y < 5; y++) {
      const S = 4 - y, x = Ox[y], I = Dx[y], P = Yf[y], T = qf[y], A = Px[y], k = Ux[y];
      for (let _ = 0; _ < 16; _++) {
        const G = Fc(r + Xp(y, o, a, d) + jc[P[_]] + x, A[_]) + u | 0;
        r = u, u = d, d = Fc(a, 10) | 0, a = o, o = G;
      }
      for (let _ = 0; _ < 16; _++) {
        const G = Fc(s + Xp(S, i, c, f) + jc[T[_]] + I, k[_]) + g | 0;
        s = g, g = f, f = Fc(c, 10) | 0, c = i, i = G;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + c | 0);
  }
  roundClean() {
    jc.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const jx = Ti(() => new Fx());
function Rx(e) {
  return jx(e);
}
const Rc = BigInt(2 ** 32 - 1), Hd = BigInt(32);
function lw(e, t = !1) {
  return t ? { h: Number(e & Rc), l: Number(e >> Hd & Rc) } : { h: Number(e >> Hd & Rc) | 0, l: Number(e & Rc) | 0 };
}
function zx(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = lw(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const Vx = (e, t) => BigInt(e >>> 0) << Hd | BigInt(t >>> 0), Gx = (e, t, n) => e >>> n, Kx = (e, t, n) => e << 32 - n | t >>> n, Xx = (e, t, n) => e >>> n | t << 32 - n, Yx = (e, t, n) => e << 32 - n | t >>> n, qx = (e, t, n) => e << 64 - n | t >>> n - 32, Wx = (e, t, n) => e >>> n - 32 | t << 64 - n, Zx = (e, t) => t, Jx = (e, t) => e, Qx = (e, t, n) => e << n | t >>> 32 - n, eS = (e, t, n) => t << n | e >>> 32 - n, tS = (e, t, n) => t << n - 32 | e >>> 64 - n, nS = (e, t, n) => e << n - 32 | t >>> 64 - n;
function rS(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const sS = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), oS = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, iS = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), aS = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, cS = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), lS = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, et = {
  fromBig: lw,
  split: zx,
  toBig: Vx,
  shrSH: Gx,
  shrSL: Kx,
  rotrSH: Xx,
  rotrSL: Yx,
  rotrBH: qx,
  rotrBL: Wx,
  rotr32H: Zx,
  rotr32L: Jx,
  rotlSH: Qx,
  rotlSL: eS,
  rotlBH: tS,
  rotlBL: nS,
  add: rS,
  add3L: sS,
  add3H: oS,
  add4L: iS,
  add4H: aS,
  add5H: lS,
  add5L: cS
}, [uS, dS] = et.split([
  "0x428a2f98d728ae22",
  "0x7137449123ef65cd",
  "0xb5c0fbcfec4d3b2f",
  "0xe9b5dba58189dbbc",
  "0x3956c25bf348b538",
  "0x59f111f1b605d019",
  "0x923f82a4af194f9b",
  "0xab1c5ed5da6d8118",
  "0xd807aa98a3030242",
  "0x12835b0145706fbe",
  "0x243185be4ee4b28c",
  "0x550c7dc3d5ffb4e2",
  "0x72be5d74f27b896f",
  "0x80deb1fe3b1696b1",
  "0x9bdc06a725c71235",
  "0xc19bf174cf692694",
  "0xe49b69c19ef14ad2",
  "0xefbe4786384f25e3",
  "0x0fc19dc68b8cd5b5",
  "0x240ca1cc77ac9c65",
  "0x2de92c6f592b0275",
  "0x4a7484aa6ea6e483",
  "0x5cb0a9dcbd41fbd4",
  "0x76f988da831153b5",
  "0x983e5152ee66dfab",
  "0xa831c66d2db43210",
  "0xb00327c898fb213f",
  "0xbf597fc7beef0ee4",
  "0xc6e00bf33da88fc2",
  "0xd5a79147930aa725",
  "0x06ca6351e003826f",
  "0x142929670a0e6e70",
  "0x27b70a8546d22ffc",
  "0x2e1b21385c26c926",
  "0x4d2c6dfc5ac42aed",
  "0x53380d139d95b3df",
  "0x650a73548baf63de",
  "0x766a0abb3c77b2a8",
  "0x81c2c92e47edaee6",
  "0x92722c851482353b",
  "0xa2bfe8a14cf10364",
  "0xa81a664bbc423001",
  "0xc24b8b70d0f89791",
  "0xc76c51a30654be30",
  "0xd192e819d6ef5218",
  "0xd69906245565a910",
  "0xf40e35855771202a",
  "0x106aa07032bbd1b8",
  "0x19a4c116b8d2d0c8",
  "0x1e376c085141ab53",
  "0x2748774cdf8eeb99",
  "0x34b0bcb5e19b48a8",
  "0x391c0cb3c5c95a63",
  "0x4ed8aa4ae3418acb",
  "0x5b9cca4f7763e373",
  "0x682e6ff3d6b2b8a3",
  "0x748f82ee5defb2fc",
  "0x78a5636f43172f60",
  "0x84c87814a1f0ab72",
  "0x8cc702081a6439ec",
  "0x90befffa23631e28",
  "0xa4506cebde82bde9",
  "0xbef9a3f7b2c67915",
  "0xc67178f2e372532b",
  "0xca273eceea26619c",
  "0xd186b8c721c0c207",
  "0xeada7dd6cde0eb1e",
  "0xf57d4f7fee6ed178",
  "0x06f067aa72176fba",
  "0x0a637dc5a2c898a6",
  "0x113f9804bef90dae",
  "0x1b710b35131c471b",
  "0x28db77f523047d84",
  "0x32caab7b40c72493",
  "0x3c9ebe0a15c9bebc",
  "0x431d67c49c100d4c",
  "0x4cc5d4becb3e42b6",
  "0x597f299cfc657e2a",
  "0x5fcb6fab3ad6faec",
  "0x6c44198c4a475817"
].map((e) => BigInt(e))), fo = new Uint32Array(80), ho = new Uint32Array(80);
let au = class extends zf {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: f, Fh: u, Fl: g, Gh: y, Gl: S, Hh: x, Hl: I } = this;
    return [t, n, r, s, o, i, a, c, d, f, u, g, y, S, x, I];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c, d, f, u, g, y, S, x, I) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = y | 0, this.Gl = S | 0, this.Hh = x | 0, this.Hl = I | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      fo[A] = t.getUint32(n), ho[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const k = fo[A - 15] | 0, _ = ho[A - 15] | 0, G = et.rotrSH(k, _, 1) ^ et.rotrSH(k, _, 8) ^ et.shrSH(k, _, 7), J = et.rotrSL(k, _, 1) ^ et.rotrSL(k, _, 8) ^ et.shrSL(k, _, 7), q = fo[A - 2] | 0, j = ho[A - 2] | 0, m = et.rotrSH(q, j, 19) ^ et.rotrBH(q, j, 61) ^ et.shrSH(q, j, 6), L = et.rotrSL(q, j, 19) ^ et.rotrBL(q, j, 61) ^ et.shrSL(q, j, 6), M = et.add4L(J, L, ho[A - 7], ho[A - 16]), N = et.add4H(M, G, m, fo[A - 7], fo[A - 16]);
      fo[A] = N | 0, ho[A] = M | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: f, Eh: u, El: g, Fh: y, Fl: S, Gh: x, Gl: I, Hh: P, Hl: T } = this;
    for (let A = 0; A < 80; A++) {
      const k = et.rotrSH(u, g, 14) ^ et.rotrSH(u, g, 18) ^ et.rotrBH(u, g, 41), _ = et.rotrSL(u, g, 14) ^ et.rotrSL(u, g, 18) ^ et.rotrBL(u, g, 41), G = u & y ^ ~u & x, J = g & S ^ ~g & I, q = et.add5L(T, _, J, dS[A], ho[A]), j = et.add5H(q, P, k, G, uS[A], fo[A]), m = q | 0, L = et.rotrSH(r, s, 28) ^ et.rotrBH(r, s, 34) ^ et.rotrBH(r, s, 39), M = et.rotrSL(r, s, 28) ^ et.rotrBL(r, s, 34) ^ et.rotrBL(r, s, 39), N = r & o ^ r & a ^ o & a, Z = s & i ^ s & c ^ i & c;
      P = x | 0, T = I | 0, x = y | 0, I = S | 0, y = u | 0, S = g | 0, { h: u, l: g } = et.add(d | 0, f | 0, j | 0, m | 0), d = a | 0, f = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const z = et.add3L(m, M, Z);
      r = et.add3H(z, j, L, N), s = z | 0;
    }
    ({ h: r, l: s } = et.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = et.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = et.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: f } = et.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: g } = et.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: y, l: S } = et.add(this.Fh | 0, this.Fl | 0, y | 0, S | 0), { h: x, l: I } = et.add(this.Gh | 0, this.Gl | 0, x | 0, I | 0), { h: P, l: T } = et.add(this.Hh | 0, this.Hl | 0, P | 0, T | 0), this.set(r, s, o, i, a, c, d, f, u, g, y, S, x, I, P, T);
  }
  roundClean() {
    fo.fill(0), ho.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, fS = class extends au {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, hS = class extends au {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, pS = class extends au {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
const gS = Ti(() => new au());
Ti(() => new fS());
Ti(() => new hS());
Ti(() => new pS());
function uw(e) {
  return fa(e);
}
function yS(e) {
  return gS(e);
}
const wS = 0;
hn.hmacSha256Sync = (e, ...t) => {
  const n = ou.create(fa, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function mS() {
  return Ue(hn.randomPrivateKey());
}
function bS(e) {
  const t = fa(fa(e));
  return Mx.encode(As(e, t).slice(0, e.length + 4));
}
function xS(e, t) {
  return bS(As(new Uint8Array([e]), t.slice(0, 20)));
}
function dw(e, t = wS) {
  const n = typeof e == "string" ? At(e) : e, r = Rx(uw(n));
  return xS(t, r);
}
function fw(e) {
  const t = jf(e);
  return Ue(vc(t.slice(0, 32), !0));
}
hn.hmacSha256Sync = (e, ...t) => {
  const n = ou.create(fa, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
var _l;
(function(e) {
  e.InvalidFormat = "InvalidFormat", e.IsNotPoint = "IsNotPoint";
})(_l || (_l = {}));
async function SS(e, t, n) {
  return await (await ow()).encrypt("aes-256-cbc", t, e, n);
}
async function vS(e, t, n) {
  return await (await ow()).decrypt("aes-256-cbc", t, e, n);
}
function hw(e, t) {
  return ou(fa, e, t);
}
function AS(e, t) {
  if (e.length !== t.length)
    return !1;
  let n = 0;
  for (let r = 0; r < e.length; r++)
    n |= e[r] ^ t[r];
  return n === 0;
}
function pw(e) {
  const t = yS(e);
  return {
    encryptionKey: t.slice(0, 32),
    hmacKey: t.slice(32)
  };
}
function ES(e) {
  return e.match(/^[0-9a-f]+$/i) !== null;
}
function kS(e) {
  const t = {
    result: !1,
    reason_data: "Invalid public key format",
    reason: _l.InvalidFormat
  }, n = {
    result: !1,
    reason_data: "Public key is not a point",
    reason: _l.IsNotPoint
  };
  if (e.length !== 66 && e.length !== 130)
    return t;
  const r = e.slice(0, 2);
  if (e.length === 130 && r !== "04" || e.length === 66 && r !== "02" && r !== "03" || !ES(e))
    return t;
  try {
    return ut.fromHex(e).assertValidity(), {
      result: !0,
      reason_data: null,
      reason: null
    };
  } catch {
    return n;
  }
}
async function $S(e, t, n, r) {
  const s = kS(e);
  if (!s.result)
    throw s;
  const o = hn.randomPrivateKey(), i = vc(o, !0);
  let a = Xf(o, e, !0);
  a = a.slice(1);
  const c = pw(a), d = hn.randomBytes(16), f = await SS(d, c.encryptionKey, t), u = As(d, i, f), g = hw(c.hmacKey, u);
  let y;
  if (!r || r === "hex")
    y = Ue(f);
  else if (r === "base64")
    y = gx(f);
  else
    throw new Error(`Unexpected cipherTextEncoding "${r}"`);
  const S = {
    iv: Ue(d),
    ephemeralPK: Ue(i),
    cipherText: y,
    mac: Ue(g),
    wasString: n
  };
  return r && r !== "hex" && (S.cipherTextEncoding = r), S;
}
async function gw(e, t) {
  if (!t.ephemeralPK)
    throw new Hp("Unable to get public key from cipher object. You might be trying to decrypt an unencrypted object.");
  const n = t.ephemeralPK;
  let r = Xf(e, n, !0);
  r = r.slice(1);
  const s = pw(r), o = At(t.iv);
  let i;
  if (!t.cipherTextEncoding || t.cipherTextEncoding === "hex")
    i = At(t.cipherText);
  else if (t.cipherTextEncoding === "base64")
    i = px(t.cipherText);
  else
    throw new Error(`Unexpected cipherTextEncoding "${t.cipherText}"`);
  const a = As(o, At(n), i), c = hw(s.hmacKey, a), d = At(t.mac);
  if (!AS(d, c))
    throw new Hp("Decryption failed: failure in MAC check");
  const f = await vS(o, s.encryptionKey, i);
  return t.wasString ? Sc(f) : f;
}
function IS(e, t) {
  const n = typeof t == "string" ? Ci(t) : t, r = fw(e), s = uw(n), o = iu(s, e);
  return {
    signature: Ue(o),
    publicKey: r
  };
}
async function LS(e, t) {
  const n = Object.assign({}, t);
  let r;
  if (!n.publicKey) {
    if (!n.privateKey)
      throw new Error("Either public key or private key must be supplied for encryption.");
    n.publicKey = fw(n.privateKey);
  }
  const s = typeof n.wasString == "boolean" ? n.wasString : typeof e == "string", o = typeof e == "string" ? Ci(e) : e, i = await $S(n.publicKey, o, s, n.cipherTextEncoding);
  let a = JSON.stringify(i);
  if (n.sign) {
    typeof n.sign == "string" ? r = n.sign : r || (r = n.privateKey);
    const c = IS(r, a), d = {
      signature: c.signature,
      publicKey: c.publicKey,
      cipherText: a
    };
    a = JSON.stringify(d);
  }
  return a;
}
function CS(e, t) {
  const n = Object.assign({}, t);
  if (!n.privateKey)
    throw new Error("Private key is required for decryption.");
  try {
    const r = JSON.parse(e);
    return gw(n.privateKey, r);
  } catch (r) {
    throw r instanceof SyntaxError ? new Error("Failed to parse encrypted content JSON. The content may not be encrypted. If using getFile, try passing { decrypt: false }.") : r;
  }
}
var Fn = {}, wa = {}, nr = {};
Object.defineProperty(nr, "__esModule", { value: !0 });
nr.decode = nr.encode = nr.unescape = nr.escape = nr.pad = void 0;
const yw = Ac;
function Wf(e) {
  return `${e}${"=".repeat(4 - (e.length % 4 || 4))}`;
}
nr.pad = Wf;
function ww(e) {
  return e.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
nr.escape = ww;
function mw(e) {
  return Wf(e).replace(/-/g, "+").replace(/_/g, "/");
}
nr.unescape = mw;
function TS(e) {
  return ww((0, yw.fromByteArray)(new TextEncoder().encode(e)));
}
nr.encode = TS;
function BS(e) {
  return new TextDecoder().decode((0, yw.toByteArray)(Wf(mw(e))));
}
nr.decode = BS;
var cu = {}, lu = {}, bw = {}, Ks = {}, uu = {};
Object.defineProperty(uu, "__esModule", { value: !0 });
uu.crypto = void 0;
uu.crypto = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
(function(e) {
  /*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
  Object.defineProperty(e, "__esModule", { value: !0 }), e.wrapXOFConstructorWithOpts = e.wrapConstructorWithOpts = e.wrapConstructor = e.Hash = e.nextTick = e.swap32IfBE = e.byteSwapIfBE = e.swap8IfBE = e.isLE = void 0, e.isBytes = n, e.anumber = r, e.abytes = s, e.ahash = o, e.aexists = i, e.aoutput = a, e.u8 = c, e.u32 = d, e.clean = f, e.createView = u, e.rotr = g, e.rotl = y, e.byteSwap = S, e.byteSwap32 = x, e.bytesToHex = T, e.hexToBytes = _, e.asyncLoop = J, e.utf8ToBytes = q, e.bytesToUtf8 = j, e.toBytes = m, e.kdfInputToBytes = L, e.concatBytes = M, e.checkOpts = N, e.createHasher = z, e.createOptHasher = fe, e.createXOFer = ie, e.randomBytes = Ge;
  const t = uu;
  function n(B) {
    return B instanceof Uint8Array || ArrayBuffer.isView(B) && B.constructor.name === "Uint8Array";
  }
  function r(B) {
    if (!Number.isSafeInteger(B) || B < 0)
      throw new Error("positive integer expected, got " + B);
  }
  function s(B, ...R) {
    if (!n(B))
      throw new Error("Uint8Array expected");
    if (R.length > 0 && !R.includes(B.length))
      throw new Error("Uint8Array expected of length " + R + ", got length=" + B.length);
  }
  function o(B) {
    if (typeof B != "function" || typeof B.create != "function")
      throw new Error("Hash should be wrapped by utils.createHasher");
    r(B.outputLen), r(B.blockLen);
  }
  function i(B, R = !0) {
    if (B.destroyed)
      throw new Error("Hash instance has been destroyed");
    if (R && B.finished)
      throw new Error("Hash#digest() has already been called");
  }
  function a(B, R) {
    s(B);
    const ae = R.outputLen;
    if (B.length < ae)
      throw new Error("digestInto() expects output buffer of length at least " + ae);
  }
  function c(B) {
    return new Uint8Array(B.buffer, B.byteOffset, B.byteLength);
  }
  function d(B) {
    return new Uint32Array(B.buffer, B.byteOffset, Math.floor(B.byteLength / 4));
  }
  function f(...B) {
    for (let R = 0; R < B.length; R++)
      B[R].fill(0);
  }
  function u(B) {
    return new DataView(B.buffer, B.byteOffset, B.byteLength);
  }
  function g(B, R) {
    return B << 32 - R | B >>> R;
  }
  function y(B, R) {
    return B << R | B >>> 32 - R >>> 0;
  }
  e.isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
  function S(B) {
    return B << 24 & 4278190080 | B << 8 & 16711680 | B >>> 8 & 65280 | B >>> 24 & 255;
  }
  e.swap8IfBE = e.isLE ? (B) => B : (B) => S(B), e.byteSwapIfBE = e.swap8IfBE;
  function x(B) {
    for (let R = 0; R < B.length; R++)
      B[R] = S(B[R]);
    return B;
  }
  e.swap32IfBE = e.isLE ? (B) => B : x;
  const I = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", P = /* @__PURE__ */ Array.from({ length: 256 }, (B, R) => R.toString(16).padStart(2, "0"));
  function T(B) {
    if (s(B), I)
      return B.toHex();
    let R = "";
    for (let ae = 0; ae < B.length; ae++)
      R += P[B[ae]];
    return R;
  }
  const A = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
  function k(B) {
    if (B >= A._0 && B <= A._9)
      return B - A._0;
    if (B >= A.A && B <= A.F)
      return B - (A.A - 10);
    if (B >= A.a && B <= A.f)
      return B - (A.a - 10);
  }
  function _(B) {
    if (typeof B != "string")
      throw new Error("hex string expected, got " + typeof B);
    if (I)
      return Uint8Array.fromHex(B);
    const R = B.length, ae = R / 2;
    if (R % 2)
      throw new Error("hex string expected, got unpadded hex of length " + R);
    const be = new Uint8Array(ae);
    for (let Oe = 0, Me = 0; Oe < ae; Oe++, Me += 2) {
      const zt = k(B.charCodeAt(Me)), $e = k(B.charCodeAt(Me + 1));
      if (zt === void 0 || $e === void 0) {
        const Ee = B[Me] + B[Me + 1];
        throw new Error('hex string expected, got non-hex character "' + Ee + '" at index ' + Me);
      }
      be[Oe] = zt * 16 + $e;
    }
    return be;
  }
  const G = async () => {
  };
  e.nextTick = G;
  async function J(B, R, ae) {
    let be = Date.now();
    for (let Oe = 0; Oe < B; Oe++) {
      ae(Oe);
      const Me = Date.now() - be;
      Me >= 0 && Me < R || (await (0, e.nextTick)(), be += Me);
    }
  }
  function q(B) {
    if (typeof B != "string")
      throw new Error("string expected");
    return new Uint8Array(new TextEncoder().encode(B));
  }
  function j(B) {
    return new TextDecoder().decode(B);
  }
  function m(B) {
    return typeof B == "string" && (B = q(B)), s(B), B;
  }
  function L(B) {
    return typeof B == "string" && (B = q(B)), s(B), B;
  }
  function M(...B) {
    let R = 0;
    for (let be = 0; be < B.length; be++) {
      const Oe = B[be];
      s(Oe), R += Oe.length;
    }
    const ae = new Uint8Array(R);
    for (let be = 0, Oe = 0; be < B.length; be++) {
      const Me = B[be];
      ae.set(Me, Oe), Oe += Me.length;
    }
    return ae;
  }
  function N(B, R) {
    if (R !== void 0 && {}.toString.call(R) !== "[object Object]")
      throw new Error("options should be object or undefined");
    return Object.assign(B, R);
  }
  class Z {
  }
  e.Hash = Z;
  function z(B) {
    const R = (be) => B().update(m(be)).digest(), ae = B();
    return R.outputLen = ae.outputLen, R.blockLen = ae.blockLen, R.create = () => B(), R;
  }
  function fe(B) {
    const R = (be, Oe) => B(Oe).update(m(be)).digest(), ae = B({});
    return R.outputLen = ae.outputLen, R.blockLen = ae.blockLen, R.create = (be) => B(be), R;
  }
  function ie(B) {
    const R = (be, Oe) => B(Oe).update(m(be)).digest(), ae = B({});
    return R.outputLen = ae.outputLen, R.blockLen = ae.blockLen, R.create = (be) => B(be), R;
  }
  e.wrapConstructor = z, e.wrapConstructorWithOpts = fe, e.wrapXOFConstructorWithOpts = ie;
  function Ge(B = 32) {
    if (t.crypto && typeof t.crypto.getRandomValues == "function")
      return t.crypto.getRandomValues(new Uint8Array(B));
    if (t.crypto && typeof t.crypto.randomBytes == "function")
      return Uint8Array.from(t.crypto.randomBytes(B));
    throw new Error("crypto.getRandomValues must be defined");
  }
})(Ks);
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.hmac = e.HMAC = void 0;
  const t = Ks;
  class n extends t.Hash {
    constructor(o, i) {
      super(), this.finished = !1, this.destroyed = !1, (0, t.ahash)(o);
      const a = (0, t.toBytes)(i);
      if (this.iHash = o.create(), typeof this.iHash.update != "function")
        throw new Error("Expected instance of class which extends utils.Hash");
      this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
      const c = this.blockLen, d = new Uint8Array(c);
      d.set(a.length > c ? o.create().update(a).digest() : a);
      for (let f = 0; f < d.length; f++)
        d[f] ^= 54;
      this.iHash.update(d), this.oHash = o.create();
      for (let f = 0; f < d.length; f++)
        d[f] ^= 106;
      this.oHash.update(d), (0, t.clean)(d);
    }
    update(o) {
      return (0, t.aexists)(this), this.iHash.update(o), this;
    }
    digestInto(o) {
      (0, t.aexists)(this), (0, t.abytes)(o, this.outputLen), this.finished = !0, this.iHash.digestInto(o), this.oHash.update(o), this.oHash.digestInto(o), this.destroy();
    }
    digest() {
      const o = new Uint8Array(this.oHash.outputLen);
      return this.digestInto(o), o;
    }
    _cloneInto(o) {
      o || (o = Object.create(Object.getPrototypeOf(this), {}));
      const { oHash: i, iHash: a, finished: c, destroyed: d, blockLen: f, outputLen: u } = this;
      return o = o, o.finished = c, o.destroyed = d, o.blockLen = f, o.outputLen = u, o.oHash = i._cloneInto(o.oHash), o.iHash = a._cloneInto(o.iHash), o;
    }
    clone() {
      return this._cloneInto();
    }
    destroy() {
      this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
    }
  }
  e.HMAC = n;
  const r = (s, o, i) => new n(s, o).update(i).digest();
  e.hmac = r, e.hmac.create = (s, o) => new n(s, o);
})(bw);
var Ir = {}, Gt = {}, rr = {};
Object.defineProperty(rr, "__esModule", { value: !0 });
rr.SHA512_IV = rr.SHA384_IV = rr.SHA224_IV = rr.SHA256_IV = rr.HashMD = void 0;
rr.setBigUint64 = xw;
rr.Chi = _S;
rr.Maj = MS;
const ds = Ks;
function xw(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + c, i, r), e.setUint32(t + d, a, r);
}
function _S(e, t, n) {
  return e & t ^ ~e & n;
}
function MS(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
let NS = class extends ds.Hash {
  constructor(t, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(t), this.view = (0, ds.createView)(this.buffer);
  }
  update(t) {
    (0, ds.aexists)(this), t = (0, ds.toBytes)(t), (0, ds.abytes)(t);
    const { view: n, buffer: r, blockLen: s } = this, o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = (0, ds.createView)(t);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    (0, ds.aexists)(this), (0, ds.aoutput)(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, (0, ds.clean)(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    xw(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = (0, ds.createView)(t), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, f[u], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: a } = this;
    return t.destroyed = i, t.finished = o, t.length = s, t.pos = a, s % n && t.buffer.set(r), t;
  }
  clone() {
    return this._cloneInto();
  }
};
rr.HashMD = NS;
rr.SHA256_IV = Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]);
rr.SHA224_IV = Uint32Array.from([
  3238371032,
  914150663,
  812702999,
  4144912697,
  4290775857,
  1750603025,
  1694076839,
  3204075428
]);
rr.SHA384_IV = Uint32Array.from([
  3418070365,
  3238371032,
  1654270250,
  914150663,
  2438529370,
  812702999,
  355462360,
  4144912697,
  1731405415,
  4290775857,
  2394180231,
  1750603025,
  3675008525,
  1694076839,
  1203062813,
  3204075428
]);
rr.SHA512_IV = Uint32Array.from([
  1779033703,
  4089235720,
  3144134277,
  2227873595,
  1013904242,
  4271175723,
  2773480762,
  1595750129,
  1359893119,
  2917565137,
  2600822924,
  725511199,
  528734635,
  4215389547,
  1541459225,
  327033209
]);
var qe = {};
Object.defineProperty(qe, "__esModule", { value: !0 });
qe.toBig = qe.shrSL = qe.shrSH = qe.rotrSL = qe.rotrSH = qe.rotrBL = qe.rotrBH = qe.rotr32L = qe.rotr32H = qe.rotlSL = qe.rotlSH = qe.rotlBL = qe.rotlBH = qe.add5L = qe.add5H = qe.add4L = qe.add4H = qe.add3L = qe.add3H = void 0;
qe.add = Hw;
qe.fromBig = Zf;
qe.split = Sw;
const zc = /* @__PURE__ */ BigInt(2 ** 32 - 1), Pd = /* @__PURE__ */ BigInt(32);
function Zf(e, t = !1) {
  return t ? { h: Number(e & zc), l: Number(e >> Pd & zc) } : { h: Number(e >> Pd & zc) | 0, l: Number(e & zc) | 0 };
}
function Sw(e, t = !1) {
  const n = e.length;
  let r = new Uint32Array(n), s = new Uint32Array(n);
  for (let o = 0; o < n; o++) {
    const { h: i, l: a } = Zf(e[o], t);
    [r[o], s[o]] = [i, a];
  }
  return [r, s];
}
const vw = (e, t) => BigInt(e >>> 0) << Pd | BigInt(t >>> 0);
qe.toBig = vw;
const Aw = (e, t, n) => e >>> n;
qe.shrSH = Aw;
const Ew = (e, t, n) => e << 32 - n | t >>> n;
qe.shrSL = Ew;
const kw = (e, t, n) => e >>> n | t << 32 - n;
qe.rotrSH = kw;
const $w = (e, t, n) => e << 32 - n | t >>> n;
qe.rotrSL = $w;
const Iw = (e, t, n) => e << 64 - n | t >>> n - 32;
qe.rotrBH = Iw;
const Lw = (e, t, n) => e >>> n - 32 | t << 64 - n;
qe.rotrBL = Lw;
const Cw = (e, t) => t;
qe.rotr32H = Cw;
const Tw = (e, t) => e;
qe.rotr32L = Tw;
const Bw = (e, t, n) => e << n | t >>> 32 - n;
qe.rotlSH = Bw;
const _w = (e, t, n) => t << n | e >>> 32 - n;
qe.rotlSL = _w;
const Mw = (e, t, n) => t << n - 32 | e >>> 64 - n;
qe.rotlBH = Mw;
const Nw = (e, t, n) => e << n - 32 | t >>> 64 - n;
qe.rotlBL = Nw;
function Hw(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const Pw = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0);
qe.add3L = Pw;
const Uw = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0;
qe.add3H = Uw;
const Ow = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0);
qe.add4L = Ow;
const Dw = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0;
qe.add4H = Dw;
const Fw = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0);
qe.add5L = Fw;
const jw = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0;
qe.add5H = jw;
const HS = {
  fromBig: Zf,
  split: Sw,
  toBig: vw,
  shrSH: Aw,
  shrSL: Ew,
  rotrSH: kw,
  rotrSL: $w,
  rotrBH: Iw,
  rotrBL: Lw,
  rotr32H: Cw,
  rotr32L: Tw,
  rotlSH: Bw,
  rotlSL: _w,
  rotlBH: Mw,
  rotlBL: Nw,
  add: Hw,
  add3L: Pw,
  add3H: Uw,
  add4L: Ow,
  add4H: Dw,
  add5H: jw,
  add5L: Fw
};
qe.default = HS;
Object.defineProperty(Gt, "__esModule", { value: !0 });
Gt.sha512_224 = Gt.sha512_256 = Gt.sha384 = Gt.sha512 = Gt.sha224 = Gt.sha256 = Gt.SHA512_256 = Gt.SHA512_224 = Gt.SHA384 = Gt.SHA512 = Gt.SHA224 = Gt.SHA256 = void 0;
const Ne = rr, tt = qe, bn = Ks, PS = /* @__PURE__ */ Uint32Array.from([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]), po = /* @__PURE__ */ new Uint32Array(64);
let Jf = class extends Ne.HashMD {
  constructor(t = 32) {
    super(64, t, 8, !1), this.A = Ne.SHA256_IV[0] | 0, this.B = Ne.SHA256_IV[1] | 0, this.C = Ne.SHA256_IV[2] | 0, this.D = Ne.SHA256_IV[3] | 0, this.E = Ne.SHA256_IV[4] | 0, this.F = Ne.SHA256_IV[5] | 0, this.G = Ne.SHA256_IV[6] | 0, this.H = Ne.SHA256_IV[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: c } = this;
    return [t, n, r, s, o, i, a, c];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = c | 0;
  }
  process(t, n) {
    for (let u = 0; u < 16; u++, n += 4)
      po[u] = t.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = po[u - 15], y = po[u - 2], S = (0, bn.rotr)(g, 7) ^ (0, bn.rotr)(g, 18) ^ g >>> 3, x = (0, bn.rotr)(y, 17) ^ (0, bn.rotr)(y, 19) ^ y >>> 10;
      po[u] = x + po[u - 7] + S + po[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const g = (0, bn.rotr)(a, 6) ^ (0, bn.rotr)(a, 11) ^ (0, bn.rotr)(a, 25), y = f + g + (0, Ne.Chi)(a, c, d) + PS[u] + po[u] | 0, x = ((0, bn.rotr)(r, 2) ^ (0, bn.rotr)(r, 13) ^ (0, bn.rotr)(r, 22)) + (0, Ne.Maj)(r, s, o) | 0;
      f = d, d = c, c = a, a = i + y | 0, i = o, o = s, s = r, r = y + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, c, d, f);
  }
  roundClean() {
    (0, bn.clean)(po);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), (0, bn.clean)(this.buffer);
  }
};
Gt.SHA256 = Jf;
let Rw = class extends Jf {
  constructor() {
    super(28), this.A = Ne.SHA224_IV[0] | 0, this.B = Ne.SHA224_IV[1] | 0, this.C = Ne.SHA224_IV[2] | 0, this.D = Ne.SHA224_IV[3] | 0, this.E = Ne.SHA224_IV[4] | 0, this.F = Ne.SHA224_IV[5] | 0, this.G = Ne.SHA224_IV[6] | 0, this.H = Ne.SHA224_IV[7] | 0;
  }
};
Gt.SHA224 = Rw;
const zw = tt.split([
  "0x428a2f98d728ae22",
  "0x7137449123ef65cd",
  "0xb5c0fbcfec4d3b2f",
  "0xe9b5dba58189dbbc",
  "0x3956c25bf348b538",
  "0x59f111f1b605d019",
  "0x923f82a4af194f9b",
  "0xab1c5ed5da6d8118",
  "0xd807aa98a3030242",
  "0x12835b0145706fbe",
  "0x243185be4ee4b28c",
  "0x550c7dc3d5ffb4e2",
  "0x72be5d74f27b896f",
  "0x80deb1fe3b1696b1",
  "0x9bdc06a725c71235",
  "0xc19bf174cf692694",
  "0xe49b69c19ef14ad2",
  "0xefbe4786384f25e3",
  "0x0fc19dc68b8cd5b5",
  "0x240ca1cc77ac9c65",
  "0x2de92c6f592b0275",
  "0x4a7484aa6ea6e483",
  "0x5cb0a9dcbd41fbd4",
  "0x76f988da831153b5",
  "0x983e5152ee66dfab",
  "0xa831c66d2db43210",
  "0xb00327c898fb213f",
  "0xbf597fc7beef0ee4",
  "0xc6e00bf33da88fc2",
  "0xd5a79147930aa725",
  "0x06ca6351e003826f",
  "0x142929670a0e6e70",
  "0x27b70a8546d22ffc",
  "0x2e1b21385c26c926",
  "0x4d2c6dfc5ac42aed",
  "0x53380d139d95b3df",
  "0x650a73548baf63de",
  "0x766a0abb3c77b2a8",
  "0x81c2c92e47edaee6",
  "0x92722c851482353b",
  "0xa2bfe8a14cf10364",
  "0xa81a664bbc423001",
  "0xc24b8b70d0f89791",
  "0xc76c51a30654be30",
  "0xd192e819d6ef5218",
  "0xd69906245565a910",
  "0xf40e35855771202a",
  "0x106aa07032bbd1b8",
  "0x19a4c116b8d2d0c8",
  "0x1e376c085141ab53",
  "0x2748774cdf8eeb99",
  "0x34b0bcb5e19b48a8",
  "0x391c0cb3c5c95a63",
  "0x4ed8aa4ae3418acb",
  "0x5b9cca4f7763e373",
  "0x682e6ff3d6b2b8a3",
  "0x748f82ee5defb2fc",
  "0x78a5636f43172f60",
  "0x84c87814a1f0ab72",
  "0x8cc702081a6439ec",
  "0x90befffa23631e28",
  "0xa4506cebde82bde9",
  "0xbef9a3f7b2c67915",
  "0xc67178f2e372532b",
  "0xca273eceea26619c",
  "0xd186b8c721c0c207",
  "0xeada7dd6cde0eb1e",
  "0xf57d4f7fee6ed178",
  "0x06f067aa72176fba",
  "0x0a637dc5a2c898a6",
  "0x113f9804bef90dae",
  "0x1b710b35131c471b",
  "0x28db77f523047d84",
  "0x32caab7b40c72493",
  "0x3c9ebe0a15c9bebc",
  "0x431d67c49c100d4c",
  "0x4cc5d4becb3e42b6",
  "0x597f299cfc657e2a",
  "0x5fcb6fab3ad6faec",
  "0x6c44198c4a475817"
].map((e) => BigInt(e))), US = zw[0], OS = zw[1], go = /* @__PURE__ */ new Uint32Array(80), yo = /* @__PURE__ */ new Uint32Array(80);
let Ec = class extends Ne.HashMD {
  constructor(t = 64) {
    super(128, t, 16, !1), this.Ah = Ne.SHA512_IV[0] | 0, this.Al = Ne.SHA512_IV[1] | 0, this.Bh = Ne.SHA512_IV[2] | 0, this.Bl = Ne.SHA512_IV[3] | 0, this.Ch = Ne.SHA512_IV[4] | 0, this.Cl = Ne.SHA512_IV[5] | 0, this.Dh = Ne.SHA512_IV[6] | 0, this.Dl = Ne.SHA512_IV[7] | 0, this.Eh = Ne.SHA512_IV[8] | 0, this.El = Ne.SHA512_IV[9] | 0, this.Fh = Ne.SHA512_IV[10] | 0, this.Fl = Ne.SHA512_IV[11] | 0, this.Gh = Ne.SHA512_IV[12] | 0, this.Gl = Ne.SHA512_IV[13] | 0, this.Hh = Ne.SHA512_IV[14] | 0, this.Hl = Ne.SHA512_IV[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: f, Fh: u, Fl: g, Gh: y, Gl: S, Hh: x, Hl: I } = this;
    return [t, n, r, s, o, i, a, c, d, f, u, g, y, S, x, I];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c, d, f, u, g, y, S, x, I) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = y | 0, this.Gl = S | 0, this.Hh = x | 0, this.Hl = I | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      go[A] = t.getUint32(n), yo[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const k = go[A - 15] | 0, _ = yo[A - 15] | 0, G = tt.rotrSH(k, _, 1) ^ tt.rotrSH(k, _, 8) ^ tt.shrSH(k, _, 7), J = tt.rotrSL(k, _, 1) ^ tt.rotrSL(k, _, 8) ^ tt.shrSL(k, _, 7), q = go[A - 2] | 0, j = yo[A - 2] | 0, m = tt.rotrSH(q, j, 19) ^ tt.rotrBH(q, j, 61) ^ tt.shrSH(q, j, 6), L = tt.rotrSL(q, j, 19) ^ tt.rotrBL(q, j, 61) ^ tt.shrSL(q, j, 6), M = tt.add4L(J, L, yo[A - 7], yo[A - 16]), N = tt.add4H(M, G, m, go[A - 7], go[A - 16]);
      go[A] = N | 0, yo[A] = M | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: f, Eh: u, El: g, Fh: y, Fl: S, Gh: x, Gl: I, Hh: P, Hl: T } = this;
    for (let A = 0; A < 80; A++) {
      const k = tt.rotrSH(u, g, 14) ^ tt.rotrSH(u, g, 18) ^ tt.rotrBH(u, g, 41), _ = tt.rotrSL(u, g, 14) ^ tt.rotrSL(u, g, 18) ^ tt.rotrBL(u, g, 41), G = u & y ^ ~u & x, J = g & S ^ ~g & I, q = tt.add5L(T, _, J, OS[A], yo[A]), j = tt.add5H(q, P, k, G, US[A], go[A]), m = q | 0, L = tt.rotrSH(r, s, 28) ^ tt.rotrBH(r, s, 34) ^ tt.rotrBH(r, s, 39), M = tt.rotrSL(r, s, 28) ^ tt.rotrBL(r, s, 34) ^ tt.rotrBL(r, s, 39), N = r & o ^ r & a ^ o & a, Z = s & i ^ s & c ^ i & c;
      P = x | 0, T = I | 0, x = y | 0, I = S | 0, y = u | 0, S = g | 0, { h: u, l: g } = tt.add(d | 0, f | 0, j | 0, m | 0), d = a | 0, f = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const z = tt.add3L(m, M, Z);
      r = tt.add3H(z, j, L, N), s = z | 0;
    }
    ({ h: r, l: s } = tt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = tt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = tt.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: f } = tt.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: g } = tt.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: y, l: S } = tt.add(this.Fh | 0, this.Fl | 0, y | 0, S | 0), { h: x, l: I } = tt.add(this.Gh | 0, this.Gl | 0, x | 0, I | 0), { h: P, l: T } = tt.add(this.Hh | 0, this.Hl | 0, P | 0, T | 0), this.set(r, s, o, i, a, c, d, f, u, g, y, S, x, I, P, T);
  }
  roundClean() {
    (0, bn.clean)(go, yo);
  }
  destroy() {
    (0, bn.clean)(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
};
Gt.SHA512 = Ec;
let Vw = class extends Ec {
  constructor() {
    super(48), this.Ah = Ne.SHA384_IV[0] | 0, this.Al = Ne.SHA384_IV[1] | 0, this.Bh = Ne.SHA384_IV[2] | 0, this.Bl = Ne.SHA384_IV[3] | 0, this.Ch = Ne.SHA384_IV[4] | 0, this.Cl = Ne.SHA384_IV[5] | 0, this.Dh = Ne.SHA384_IV[6] | 0, this.Dl = Ne.SHA384_IV[7] | 0, this.Eh = Ne.SHA384_IV[8] | 0, this.El = Ne.SHA384_IV[9] | 0, this.Fh = Ne.SHA384_IV[10] | 0, this.Fl = Ne.SHA384_IV[11] | 0, this.Gh = Ne.SHA384_IV[12] | 0, this.Gl = Ne.SHA384_IV[13] | 0, this.Hh = Ne.SHA384_IV[14] | 0, this.Hl = Ne.SHA384_IV[15] | 0;
  }
};
Gt.SHA384 = Vw;
const Kn = /* @__PURE__ */ Uint32Array.from([
  2352822216,
  424955298,
  1944164710,
  2312950998,
  502970286,
  855612546,
  1738396948,
  1479516111,
  258812777,
  2077511080,
  2011393907,
  79989058,
  1067287976,
  1780299464,
  286451373,
  2446758561
]), Xn = /* @__PURE__ */ Uint32Array.from([
  573645204,
  4230739756,
  2673172387,
  3360449730,
  596883563,
  1867755857,
  2520282905,
  1497426621,
  2519219938,
  2827943907,
  3193839141,
  1401305490,
  721525244,
  746961066,
  246885852,
  2177182882
]);
let Gw = class extends Ec {
  constructor() {
    super(28), this.Ah = Kn[0] | 0, this.Al = Kn[1] | 0, this.Bh = Kn[2] | 0, this.Bl = Kn[3] | 0, this.Ch = Kn[4] | 0, this.Cl = Kn[5] | 0, this.Dh = Kn[6] | 0, this.Dl = Kn[7] | 0, this.Eh = Kn[8] | 0, this.El = Kn[9] | 0, this.Fh = Kn[10] | 0, this.Fl = Kn[11] | 0, this.Gh = Kn[12] | 0, this.Gl = Kn[13] | 0, this.Hh = Kn[14] | 0, this.Hl = Kn[15] | 0;
  }
};
Gt.SHA512_224 = Gw;
let Kw = class extends Ec {
  constructor() {
    super(32), this.Ah = Xn[0] | 0, this.Al = Xn[1] | 0, this.Bh = Xn[2] | 0, this.Bl = Xn[3] | 0, this.Ch = Xn[4] | 0, this.Cl = Xn[5] | 0, this.Dh = Xn[6] | 0, this.Dl = Xn[7] | 0, this.Eh = Xn[8] | 0, this.El = Xn[9] | 0, this.Fh = Xn[10] | 0, this.Fl = Xn[11] | 0, this.Gh = Xn[12] | 0, this.Gl = Xn[13] | 0, this.Hh = Xn[14] | 0, this.Hl = Xn[15] | 0;
  }
};
Gt.SHA512_256 = Kw;
Gt.sha256 = (0, bn.createHasher)(() => new Jf());
Gt.sha224 = (0, bn.createHasher)(() => new Rw());
Gt.sha512 = (0, bn.createHasher)(() => new Ec());
Gt.sha384 = (0, bn.createHasher)(() => new Vw());
Gt.sha512_256 = (0, bn.createHasher)(() => new Kw());
Gt.sha512_224 = (0, bn.createHasher)(() => new Gw());
Object.defineProperty(Ir, "__esModule", { value: !0 });
Ir.sha224 = Ir.SHA224 = Ir.sha256 = Ir.SHA256 = void 0;
const du = Gt;
Ir.SHA256 = du.SHA256;
Ir.sha256 = du.sha256;
Ir.SHA224 = du.SHA224;
Ir.sha224 = du.sha224;
const DS = /* @__PURE__ */ Ty(hx);
var ma = {};
Object.defineProperty(ma, "__esModule", { value: !0 });
ma.joseToDer = ma.derToJose = void 0;
const Xw = Ac, Yw = nr;
function Yu(e) {
  return (e / 8 | 0) + (e % 8 === 0 ? 0 : 1);
}
const FS = {
  ES256: Yu(256),
  ES384: Yu(384),
  ES512: Yu(521)
};
function qw(e) {
  const t = FS[e];
  if (t)
    return t;
  throw new Error(`Unknown algorithm "${e}"`);
}
const Ml = 128, Ww = 0, jS = 32, RS = 16, zS = 2, Zw = RS | jS | Ww << 6, Nl = zS | Ww << 6;
function Jw(e) {
  if (e instanceof Uint8Array)
    return e;
  if (typeof e == "string")
    return (0, Xw.toByteArray)((0, Yw.pad)(e));
  throw new TypeError("ECDSA signature must be a Base64 string or a Uint8Array");
}
function VS(e, t) {
  const n = Jw(e), r = qw(t), s = r + 1, o = n.length;
  let i = 0;
  if (n[i++] !== Zw)
    throw new Error('Could not find expected "seq"');
  let a = n[i++];
  if (a === (Ml | 1) && (a = n[i++]), o - i < a)
    throw new Error(`"seq" specified length of "${a}", only "${o - i}" remaining`);
  if (n[i++] !== Nl)
    throw new Error('Could not find expected "int" for "r"');
  const c = n[i++];
  if (o - i - 2 < c)
    throw new Error(`"r" specified length of "${c}", only "${o - i - 2}" available`);
  if (s < c)
    throw new Error(`"r" specified length of "${c}", max of "${s}" is acceptable`);
  const d = i;
  if (i += c, n[i++] !== Nl)
    throw new Error('Could not find expected "int" for "s"');
  const f = n[i++];
  if (o - i !== f)
    throw new Error(`"s" specified length of "${f}", expected "${o - i}"`);
  if (s < f)
    throw new Error(`"s" specified length of "${f}", max of "${s}" is acceptable`);
  const u = i;
  if (i += f, i !== o)
    throw new Error(`Expected to consume entire array, but "${o - i}" bytes remain`);
  const g = r - c, y = r - f, S = new Uint8Array(g + c + y + f);
  for (i = 0; i < g; ++i)
    S[i] = 0;
  S.set(n.subarray(d + Math.max(-g, 0), d + c), i), i = r;
  for (const x = i; i < x + y; ++i)
    S[i] = 0;
  return S.set(n.subarray(u + Math.max(-y, 0), u + f), i), (0, Yw.escape)((0, Xw.fromByteArray)(S));
}
ma.derToJose = VS;
function Yp(e, t, n) {
  let r = 0;
  for (; t + r < n && e[t + r] === 0; )
    ++r;
  return e[t + r] >= Ml && --r, r;
}
function GS(e, t) {
  e = Jw(e);
  const n = qw(t), r = e.length;
  if (r !== n * 2)
    throw new TypeError(`"${t}" signatures must be "${n * 2}" bytes, saw "${r}"`);
  const s = Yp(e, 0, n), o = Yp(e, n, e.length), i = n - s, a = n - o, c = 2 + i + 1 + 1 + a, d = c < Ml, f = new Uint8Array((d ? 2 : 3) + c);
  let u = 0;
  return f[u++] = Zw, d ? f[u++] = c : (f[u++] = Ml | 1, f[u++] = c & 255), f[u++] = Nl, f[u++] = i, s < 0 ? (f[u++] = 0, f.set(e.subarray(0, n), u), u += n) : (f.set(e.subarray(s, n), u), u += n - s), f[u++] = Nl, f[u++] = a, o < 0 ? (f[u++] = 0, f.set(e.subarray(n), u)) : f.set(e.subarray(n + o), u), f;
}
ma.joseToDer = GS;
var Vs = {};
Object.defineProperty(Vs, "__esModule", { value: !0 });
Vs.InvalidTokenError = Vs.MissingParametersError = void 0;
class KS extends Error {
  constructor(t) {
    super(), this.name = "MissingParametersError", this.message = t || "";
  }
}
Vs.MissingParametersError = KS;
class XS extends Error {
  constructor(t) {
    super(), this.name = "InvalidTokenError", this.message = t || "";
  }
}
Vs.InvalidTokenError = XS;
Object.defineProperty(lu, "__esModule", { value: !0 });
lu.SECP256K1Client = void 0;
const YS = bw, qS = Ir, ml = DS, qp = ma, Wp = Vs, Zp = Ks;
ml.utils.hmacSha256Sync = (e, ...t) => {
  const n = YS.hmac.create(qS.sha256, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
class Qw {
  static derivePublicKey(t, n = !0) {
    return t.length === 66 && (t = t.slice(0, 64)), t.length < 64 && (t = t.padStart(64, "0")), (0, Zp.bytesToHex)(ml.getPublicKey(t, n));
  }
  static signHash(t, n, r = "jose") {
    if (!t || !n)
      throw new Wp.MissingParametersError("a signing input hash and private key are all required");
    const s = ml.signSync(t, n.slice(0, 64), {
      der: !0,
      canonical: !1
    });
    if (r === "der")
      return (0, Zp.bytesToHex)(s);
    if (r === "jose")
      return (0, qp.derToJose)(s, "ES256");
    throw Error("Invalid signature format");
  }
  static loadSignature(t) {
    return (0, qp.joseToDer)(t, "ES256");
  }
  static verifyHash(t, n, r) {
    if (!t || !n || !r)
      throw new Wp.MissingParametersError("a signing input hash, der signature, and public key are all required");
    return ml.verify(n, t, r, { strict: !1 });
  }
}
lu.SECP256K1Client = Qw;
Qw.algorithmName = "ES256K";
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.cryptoClients = e.SECP256K1Client = void 0;
  const t = lu;
  Object.defineProperty(e, "SECP256K1Client", { enumerable: !0, get: function() {
    return t.SECP256K1Client;
  } });
  const n = {
    ES256K: t.SECP256K1Client
  };
  e.cryptoClients = n;
})(cu);
var yi = {};
const WS = /* @__PURE__ */ Ty(Vy);
var ZS = or && or.__awaiter || function(e, t, n, r) {
  function s(o) {
    return o instanceof n ? o : new n(function(i) {
      i(o);
    });
  }
  return new (n || (n = Promise))(function(o, i) {
    function a(f) {
      try {
        d(r.next(f));
      } catch (u) {
        i(u);
      }
    }
    function c(f) {
      try {
        d(r.throw(f));
      } catch (u) {
        i(u);
      }
    }
    function d(f) {
      f.done ? o(f.value) : s(f.value).then(a, c);
    }
    d((r = r.apply(e, t || [])).next());
  });
};
Object.defineProperty(yi, "__esModule", { value: !0 });
yi.hashSha256Async = yi.hashSha256 = void 0;
const JS = Ir;
function em(e) {
  return (0, JS.sha256)(e);
}
yi.hashSha256 = em;
function QS(e) {
  return ZS(this, void 0, void 0, function* () {
    try {
      if (typeof crypto < "u" && typeof crypto.subtle < "u") {
        const n = typeof e == "string" ? new TextEncoder().encode(e) : e, r = yield crypto.subtle.digest("SHA-256", n);
        return new Uint8Array(r);
      } else {
        const n = WS;
        if (!n.createHash)
          throw new Error("`crypto` module does not contain `createHash`");
        return Promise.resolve(n.createHash("sha256").update(e).digest());
      }
    } catch (t) {
      return console.log(t), console.log('Crypto lib not found. Neither the global `crypto.subtle` Web Crypto API, nor the or the Node.js `require("crypto").createHash` module is available. Falling back to JS implementation.'), Promise.resolve(em(e));
    }
  });
}
yi.hashSha256Async = QS;
var ev = or && or.__awaiter || function(e, t, n, r) {
  function s(o) {
    return o instanceof n ? o : new n(function(i) {
      i(o);
    });
  }
  return new (n || (n = Promise))(function(o, i) {
    function a(f) {
      try {
        d(r.next(f));
      } catch (u) {
        i(u);
      }
    }
    function c(f) {
      try {
        d(r.throw(f));
      } catch (u) {
        i(u);
      }
    }
    function d(f) {
      f.done ? o(f.value) : s(f.value).then(a, c);
    }
    d((r = r.apply(e, t || [])).next());
  });
};
Object.defineProperty(wa, "__esModule", { value: !0 });
wa.TokenSigner = wa.createUnsecuredToken = void 0;
const Ud = nr, Jp = cu, tv = Vs, Qp = yi;
function Od(e, t) {
  const n = [], r = Ud.encode(JSON.stringify(t));
  n.push(r);
  const s = Ud.encode(JSON.stringify(e));
  return n.push(s), n.join(".");
}
function nv(e) {
  return Od(e, { typ: "JWT", alg: "none" }) + ".";
}
wa.createUnsecuredToken = nv;
class rv {
  constructor(t, n) {
    if (!(t && n))
      throw new tv.MissingParametersError("a signing algorithm and private key are required");
    if (typeof t != "string")
      throw new Error("signing algorithm parameter must be a string");
    if (t = t.toUpperCase(), !Jp.cryptoClients.hasOwnProperty(t))
      throw new Error("invalid signing algorithm");
    this.tokenType = "JWT", this.cryptoClient = Jp.cryptoClients[t], this.rawPrivateKey = n;
  }
  header(t = {}) {
    const n = { typ: this.tokenType, alg: this.cryptoClient.algorithmName };
    return Object.assign({}, n, t);
  }
  sign(t, n = !1, r = {}) {
    const s = this.header(r), o = Od(t, s), i = (0, Qp.hashSha256)(o);
    return this.createWithSignedHash(t, n, s, o, i);
  }
  signAsync(t, n = !1, r = {}) {
    return ev(this, void 0, void 0, function* () {
      const s = this.header(r), o = Od(t, s), i = yield (0, Qp.hashSha256Async)(o);
      return this.createWithSignedHash(t, n, s, o, i);
    });
  }
  createWithSignedHash(t, n, r, s, o) {
    const i = this.cryptoClient.signHash(o, this.rawPrivateKey);
    return n ? {
      header: [Ud.encode(JSON.stringify(r))],
      payload: JSON.stringify(t),
      signature: [i]
    } : [s, i].join(".");
  }
}
wa.TokenSigner = rv;
var fu = {};
Object.defineProperty(fu, "__esModule", { value: !0 });
fu.TokenVerifier = void 0;
const sv = nr, e0 = cu, ov = Vs, Vc = yi;
class iv {
  constructor(t, n) {
    if (!(t && n))
      throw new ov.MissingParametersError("a signing algorithm and public key are required");
    if (typeof t != "string")
      throw "signing algorithm parameter must be a string";
    if (t = t.toUpperCase(), !e0.cryptoClients.hasOwnProperty(t))
      throw "invalid signing algorithm";
    this.tokenType = "JWT", this.cryptoClient = e0.cryptoClients[t], this.rawPublicKey = n;
  }
  verify(t) {
    return typeof t == "string" ? this.verifyCompact(t, !1) : typeof t == "object" ? this.verifyExpanded(t, !1) : !1;
  }
  verifyAsync(t) {
    return typeof t == "string" ? this.verifyCompact(t, !0) : typeof t == "object" ? this.verifyExpanded(t, !0) : Promise.resolve(!1);
  }
  verifyCompact(t, n) {
    const r = t.split("."), s = r[0] + "." + r[1], o = (i) => {
      const a = this.cryptoClient.loadSignature(r[2]);
      return this.cryptoClient.verifyHash(i, a, this.rawPublicKey);
    };
    if (n)
      return (0, Vc.hashSha256Async)(s).then((i) => o(i));
    {
      const i = (0, Vc.hashSha256)(s);
      return o(i);
    }
  }
  verifyExpanded(t, n) {
    const r = [t.header.join("."), sv.encode(t.payload)].join(".");
    let s = !0;
    const o = (i) => (t.signature.map((a) => {
      const c = this.cryptoClient.loadSignature(a);
      this.cryptoClient.verifyHash(i, c, this.rawPublicKey) || (s = !1);
    }), s);
    if (n)
      return (0, Vc.hashSha256Async)(r).then((i) => o(i));
    {
      const i = (0, Vc.hashSha256)(r);
      return o(i);
    }
  }
}
fu.TokenVerifier = iv;
var hu = {};
Object.defineProperty(hu, "__esModule", { value: !0 });
hu.decodeToken = void 0;
const Gc = nr;
function av(e) {
  if (typeof e == "string") {
    const t = e.split("."), n = JSON.parse(Gc.decode(t[0])), r = JSON.parse(Gc.decode(t[1])), s = t[2];
    return {
      header: n,
      payload: r,
      signature: s
    };
  } else if (typeof e == "object") {
    if (typeof e.payload != "string")
      throw new Error("Expected token payload to be a base64 or json string");
    let t = e.payload;
    e.payload[0] !== "{" && (t = Gc.decode(t));
    const n = [];
    return e.header.map((r) => {
      const s = JSON.parse(Gc.decode(r));
      n.push(s);
    }), {
      header: n,
      payload: JSON.parse(t),
      signature: e.signature
    };
  }
}
hu.decodeToken = av;
(function(e) {
  var t = or && or.__createBinding || (Object.create ? function(r, s, o, i) {
    i === void 0 && (i = o);
    var a = Object.getOwnPropertyDescriptor(s, o);
    (!a || ("get" in a ? !s.__esModule : a.writable || a.configurable)) && (a = { enumerable: !0, get: function() {
      return s[o];
    } }), Object.defineProperty(r, i, a);
  } : function(r, s, o, i) {
    i === void 0 && (i = o), r[i] = s[o];
  }), n = or && or.__exportStar || function(r, s) {
    for (var o in r) o !== "default" && !Object.prototype.hasOwnProperty.call(s, o) && t(s, r, o);
  };
  Object.defineProperty(e, "__esModule", { value: !0 }), n(wa, e), n(fu, e), n(hu, e), n(Vs, e), n(cu, e);
})(Fn);
function cv(e) {
  return `did:btc-addr:${e}`;
}
function lv(e) {
  const t = e.split(":");
  if (t.length !== 3)
    throw new Np("Decentralized IDs must have 3 parts");
  if (t[0].toLowerCase() !== "did")
    throw new Np('Decentralized IDs must start with "did"');
  return t[1].toLowerCase();
}
function tm(e) {
  if (e)
    return lv(e) === "btc-addr" ? e.split(":")[2] : void 0;
}
const uv = "1.4.0";
function dv() {
  return mS();
}
function fv(e, t, n, r = Ny.slice(), s, o = g2().getTime(), i = {}) {
  const a = (y) => {
    const S = Df("location", {
      throwIfUnavailable: !0,
      usageDesc: `makeAuthRequest([${y}=undefined])`
    });
    return S == null ? void 0 : S.origin;
  };
  t || (t = `${a("redirectURI")}/`), n || (n = `${a("manifestURI")}/manifest.json`), s || (s = a("appDomain"));
  const c = Object.assign({}, i, {
    jti: w2(),
    iat: Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3),
    exp: Math.floor(o / 1e3),
    iss: null,
    public_keys: [],
    domain_name: s,
    manifest_uri: n,
    redirect_uri: t,
    version: uv,
    do_not_include_profile: !0,
    supports_hub_url: !0,
    scopes: r
  }), d = Fn.SECP256K1Client.derivePublicKey(e);
  c.public_keys = [d];
  const f = dw(d);
  return c.iss = cv(f), new Fn.TokenSigner("ES256k", e).sign(c);
}
async function t0(e, t) {
  const n = Sc(At(t)), r = JSON.parse(n), s = await gw(e, r);
  if (typeof s != "string")
    throw new Error("Unable to correctly decrypt private key");
  return s;
}
function hv(e) {
  const t = Fn.decodeToken(e).payload;
  if (typeof t == "string")
    throw new Error("Unexpected token payload type of string");
  const n = t.public_keys;
  if (n.length === 1) {
    const r = n[0];
    try {
      return new Fn.TokenVerifier("ES256k", r).verify(e);
    } catch {
      return !1;
    }
  } else
    throw new Error("Multiple public keys are not supported");
}
function pv(e) {
  const t = Fn.decodeToken(e).payload;
  if (typeof t == "string")
    throw new Error("Unexpected token payload type of string");
  const n = t.public_keys, r = tm(t.iss);
  if (n.length === 1) {
    if (dw(n[0]) === r)
      return !0;
  } else
    throw new Error("Multiple public keys are not supported");
  return !1;
}
function gv(e) {
  const t = Fn.decodeToken(e).payload;
  if (typeof t == "string")
    throw new Error("Unexpected token payload type of string");
  if (t.iat) {
    if (typeof t.iat != "number")
      return !1;
    const n = new Date(t.iat * 1e3);
    return !((/* @__PURE__ */ new Date()).getTime() < n.getTime());
  } else
    return !0;
}
function yv(e) {
  const t = Fn.decodeToken(e).payload;
  if (typeof t == "string")
    throw new Error("Unexpected token payload type of string");
  if (t.exp) {
    if (typeof t.exp != "number")
      return !1;
    const n = new Date(t.exp * 1e3);
    return !((/* @__PURE__ */ new Date()).getTime() > n.getTime());
  } else
    return !0;
}
function wv(e) {
  const t = [
    yv(e),
    gv(e),
    hv(e),
    pv(e)
  ];
  return Promise.resolve(t.every((n) => n));
}
const n0 = "1.0.0";
class jo {
  constructor(t) {
    this.version = n0, this.userData = t.userData, this.transitKey = t.transitKey, this.etags = t.etags ? t.etags : {};
  }
  static fromJSON(t) {
    if (t.version !== n0)
      throw new Td(`JSON data version ${t.version} not supported by SessionData`);
    const n = {
      coreNode: t.coreNode,
      userData: t.userData,
      transitKey: t.transitKey,
      etags: t.etags
    };
    return new jo(n);
  }
  toString() {
    return JSON.stringify(this);
  }
}
class nm {
  constructor(t) {
    if (t) {
      const n = new jo(t);
      this.setSessionData(n);
    }
  }
  getSessionData() {
    throw new Error("Abstract class");
  }
  setSessionData(t) {
    throw new Error("Abstract class");
  }
  deleteSessionData() {
    throw new Error("Abstract class");
  }
}
class r0 extends nm {
  constructor(t) {
    super(t), this.sessionData || this.setSessionData(new jo({}));
  }
  getSessionData() {
    if (!this.sessionData)
      throw new Hy("No session data was found.");
    return this.sessionData;
  }
  setSessionData(t) {
    return this.sessionData = t, !0;
  }
  deleteSessionData() {
    return this.setSessionData(new jo({})), !0;
  }
}
class s0 extends nm {
  constructor(t) {
    if (super(t), t && t.storeOptions && t.storeOptions.localStorageKey && typeof t.storeOptions.localStorageKey == "string" ? this.key = t.storeOptions.localStorageKey : this.key = f2, !localStorage.getItem(this.key)) {
      const r = new jo({});
      this.setSessionData(r);
    }
  }
  getSessionData() {
    const t = localStorage.getItem(this.key);
    if (!t)
      throw new Hy("No session data was found in localStorage");
    const n = JSON.parse(t);
    return jo.fromJSON(n);
  }
  setSessionData(t) {
    return localStorage.setItem(this.key, t.toString()), !0;
  }
  deleteSessionData() {
    return localStorage.removeItem(this.key), this.setSessionData(new jo({})), !0;
  }
}
var ac;
(function(e) {
  e[e.Mainnet = 1] = "Mainnet", e[e.Testnet = 2147483648] = "Testnet";
})(ac || (ac = {}));
var Hl;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Hl || (Hl = {}));
ac.Mainnet;
var Rs;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Rs || (Rs = {}));
var xs;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(xs || (xs = {}));
Rs.Mainnet;
const rm = {
  chainId: ac.Mainnet,
  transactionVersion: Rs.Mainnet,
  peerNetworkId: Hl.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: xs.MainnetSingleSig,
    multiSig: xs.MainnetMultiSig
  },
  client: { baseUrl: Py }
}, Dd = {
  chainId: ac.Testnet,
  transactionVersion: Rs.Testnet,
  peerNetworkId: Hl.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: xs.TestnetSingleSig,
    multiSig: xs.TestnetMultiSig
  },
  client: { baseUrl: Uy }
}, bl = {
  ...Dd,
  addressVersion: { ...Dd.addressVersion },
  magicBytes: "id",
  client: { baseUrl: Oy }
}, mv = {
  ...bl,
  addressVersion: { ...bl.addressVersion },
  client: { ...bl.client }
};
function bv(e) {
  switch (e) {
    case "mainnet":
      return rm;
    case "testnet":
      return Dd;
    case "devnet":
      return bl;
    case "mocknet":
      return mv;
    default:
      throw new Error(`Unknown network name: ${e}`);
  }
}
function sm(e) {
  return typeof e == "string" ? bv(e) : e;
}
var o0;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(o0 || (o0 = {}));
var i0;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3", e[e.Clarity4 = 4] = "Clarity4", e[e.Clarity5 = 5] = "Clarity5", e[e.Clarity6 = 6] = "Clarity6";
})(i0 || (i0 = {}));
var Gr;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(Gr || (Gr = {}));
const qu = ["onChainOnly", "offChainOnly", "any"];
qu[0] + "", Gr.OnChainOnly, qu[1] + "", Gr.OffChainOnly, qu[2] + "", Gr.Any, Gr.OnChainOnly + "", Gr.OnChainOnly, Gr.OffChainOnly + "", Gr.OffChainOnly, Gr.Any + "", Gr.Any;
var a0;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny", e[e.Originator = 3] = "Originator";
})(a0 || (a0 = {}));
var c0;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible", e[e.Staking = 3] = "Staking", e[e.PoX = 4] = "PoX";
})(c0 || (c0 = {}));
var l0;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(l0 || (l0 = {}));
var Fs;
(function(e) {
  e[e.P2PKH = 0] = "P2PKH", e[e.P2SH = 1] = "P2SH", e[e.P2WPKH = 2] = "P2WPKH", e[e.P2WSH = 3] = "P2WSH", e[e.P2SHNonSequential = 5] = "P2SHNonSequential", e[e.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(Fs || (Fs = {}));
var u0;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(u0 || (u0 = {}));
var d0;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(d0 || (d0 = {}));
var f0;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend", e[e.MaybeSent = 18] = "MaybeSent";
})(f0 || (f0 = {}));
var h0;
(function(e) {
  e[e.WillNotPerform = 48] = "WillNotPerform", e[e.MayPerform = 49] = "MayPerform", e[e.WillPerform = 50] = "WillPerform";
})(h0 || (h0 = {}));
var p0;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(p0 || (p0 = {}));
var g0;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(g0 || (g0 = {}));
var y0;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended", e[e.ExtendedRuntime = 2] = "ExtendedRuntime", e[e.ExtendedReadCount = 3] = "ExtendedReadCount", e[e.ExtendedReadLength = 4] = "ExtendedReadLength", e[e.ExtendedWriteCount = 5] = "ExtendedWriteCount", e[e.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(y0 || (y0 = {}));
var w0;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(w0 || (w0 = {}));
var m0;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.ServerFailureDatabase = "ServerFailureDatabase", e.ServerFailureOther = "ServerFailureOther";
})(m0 || (m0 = {}));
function Fd(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function xv(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function om(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function Sv(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Fd(e.outputLen), Fd(e.blockLen);
}
function vv(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function Av(e, t) {
  om(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const ri = {
  number: Fd,
  bool: xv,
  bytes: om,
  hash: Sv,
  exists: vv,
  output: Av
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Wu = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), fs = (e, t) => e << 32 - t | e >>> t, Ev = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!Ev)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function kv(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function Qf(e) {
  if (typeof e == "string" && (e = kv(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let im = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Bi(e) {
  const t = (r) => e().update(Qf(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let am = class extends im {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, ri.hash(t);
    const r = Qf(n);
    if (this.iHash = t.create(), typeof this.iHash.update != "function")
      throw new TypeError("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const s = this.blockLen, o = new Uint8Array(s);
    o.set(r.length > s ? t.create().update(r).digest() : r);
    for (let i = 0; i < o.length; i++)
      o[i] ^= 54;
    this.iHash.update(o), this.oHash = t.create();
    for (let i = 0; i < o.length; i++)
      o[i] ^= 106;
    this.oHash.update(o), o.fill(0);
  }
  update(t) {
    return ri.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    ri.exists(this), ri.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
  }
  digest() {
    const t = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(t), t;
  }
  _cloneInto(t) {
    t || (t = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: a } = this;
    return t = t, t.finished = s, t.destroyed = o, t.blockLen = i, t.outputLen = a, t.oHash = n._cloneInto(t.oHash), t.iHash = r._cloneInto(t.iHash), t;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const cm = (e, t, n) => new am(e, t).update(n).digest();
cm.create = (e, t) => new am(e, t);
function $v(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + c, i, r), e.setUint32(t + d, a, r);
}
let eh = class extends im {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = Wu(this.buffer);
  }
  update(t) {
    ri.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = Qf(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = Wu(t);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    ri.exists(this), ri.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    $v(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = Wu(t), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, f[u], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: a } = this;
    return t.length = s, t.pos = a, t.finished = o, t.destroyed = i, s % n && t.buffer.set(r), t;
  }
};
const Iv = (e, t, n) => e & t ^ ~e & n, Lv = (e, t, n) => e & t ^ e & n ^ t & n, Cv = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]), wo = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), mo = new Uint32Array(64);
let lm = class extends eh {
  constructor() {
    super(64, 32, 8, !1), this.A = wo[0] | 0, this.B = wo[1] | 0, this.C = wo[2] | 0, this.D = wo[3] | 0, this.E = wo[4] | 0, this.F = wo[5] | 0, this.G = wo[6] | 0, this.H = wo[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: c } = this;
    return [t, n, r, s, o, i, a, c];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = c | 0;
  }
  process(t, n) {
    for (let u = 0; u < 16; u++, n += 4)
      mo[u] = t.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = mo[u - 15], y = mo[u - 2], S = fs(g, 7) ^ fs(g, 18) ^ g >>> 3, x = fs(y, 17) ^ fs(y, 19) ^ y >>> 10;
      mo[u] = x + mo[u - 7] + S + mo[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const g = fs(a, 6) ^ fs(a, 11) ^ fs(a, 25), y = f + g + Iv(a, c, d) + Cv[u] + mo[u] | 0, x = (fs(r, 2) ^ fs(r, 13) ^ fs(r, 22)) + Lv(r, s, o) | 0;
      f = d, d = c, c = a, a = i + y | 0, i = o, o = s, s = r, r = y + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, c, d, f);
  }
  roundClean() {
    mo.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, Tv = class extends lm {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const um = Bi(() => new lm());
Bi(() => new Tv());
var _i = {}, th = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.c32decode = e.c32normalize = e.c32encode = e.c32 = void 0;
  const t = Ks;
  e.c32 = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  const n = "0123456789abcdef";
  function r(i, a) {
    if (!i.match(/^[0-9a-fA-F]*$/))
      throw new Error("Not a hex-encoded string");
    i.length % 2 !== 0 && (i = `0${i}`), i = i.toLowerCase();
    let c = [], d = 0;
    for (let y = i.length - 1; y >= 0; y--)
      if (d < 4) {
        const S = n.indexOf(i[y]) >> d;
        let x = 0;
        y !== 0 && (x = n.indexOf(i[y - 1]));
        const I = 1 + d, P = x % (1 << I) << 5 - I, T = e.c32[S + P];
        d = I, c.unshift(T);
      } else
        d = 0;
    let f = 0;
    for (let y = 0; y < c.length && c[y] === "0"; y++)
      f++;
    c = c.slice(f);
    const u = new TextDecoder().decode((0, t.hexToBytes)(i)).match(/^\u0000*/), g = u ? u[0].length : 0;
    for (let y = 0; y < g; y++)
      c.unshift(e.c32[0]);
    if (a) {
      const y = a - c.length;
      for (let S = 0; S < y; S++)
        c.unshift(e.c32[0]);
    }
    return c.join("");
  }
  e.c32encode = r;
  function s(i) {
    return i.toUpperCase().replace(/O/g, "0").replace(/L|I/g, "1");
  }
  e.c32normalize = s;
  function o(i, a) {
    if (i = s(i), !i.match(`^[${e.c32}]*$`))
      throw new Error("Not a c32-encoded string");
    const c = i.match(`^${e.c32[0]}*`), d = c ? c[0].length : 0;
    let f = [], u = 0, g = 0;
    for (let x = i.length - 1; x >= 0; x--) {
      g === 4 && (f.unshift(n[u]), g = 0, u = 0);
      const P = (e.c32.indexOf(i[x]) << g) + u, T = n[P % 16];
      if (g += 1, u = P >> 4, u > 1 << g)
        throw new Error("Panic error in decoding.");
      f.unshift(T);
    }
    f.unshift(n[u]), f.length % 2 === 1 && f.unshift("0");
    let y = 0;
    for (let x = 0; x < f.length && f[x] === "0"; x++)
      y++;
    f = f.slice(y - y % 2);
    let S = f.join("");
    for (let x = 0; x < d; x++)
      S = `00${S}`;
    if (a) {
      const x = a * 2 - S.length;
      for (let I = 0; I < x; I += 2)
        S = `00${S}`;
    }
    return S;
  }
  e.c32decode = o;
})(th);
var wi = {};
Object.defineProperty(wi, "__esModule", { value: !0 });
wi.c32checkDecode = wi.c32checkEncode = void 0;
const b0 = Ir, x0 = Ks, tc = th;
function dm(e) {
  const t = (0, b0.sha256)((0, b0.sha256)((0, x0.hexToBytes)(e)));
  return (0, x0.bytesToHex)(t.slice(0, 4));
}
function Bv(e, t) {
  if (e < 0 || e >= 32)
    throw new Error("Invalid version (must be between 0 and 31)");
  if (!t.match(/^[0-9a-fA-F]*$/))
    throw new Error("Invalid data (not a hex string)");
  t = t.toLowerCase(), t.length % 2 !== 0 && (t = `0${t}`);
  let n = e.toString(16);
  n.length === 1 && (n = `0${n}`);
  const r = dm(`${n}${t}`), s = (0, tc.c32encode)(`${t}${r}`);
  return `${tc.c32[e]}${s}`;
}
wi.c32checkEncode = Bv;
function _v(e) {
  e = (0, tc.c32normalize)(e);
  const t = (0, tc.c32decode)(e.slice(1)), n = e[0], r = tc.c32.indexOf(n), s = t.slice(-8);
  let o = r.toString(16);
  if (o.length === 1 && (o = `0${o}`), dm(`${o}${t.substring(0, t.length - 8)}`) !== s)
    throw new Error("Invalid c32check string: checksum mismatch");
  return [r, t.substring(0, t.length - 8)];
}
wi.c32checkDecode = _v;
var fm = {}, ba = {};
Object.defineProperty(ba, "__esModule", { value: !0 });
ba.decode = ba.encode = void 0;
const Pl = Ir, S0 = Ks, hm = iw, pm = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function Mv(e, t = "00") {
  const n = typeof e == "string" ? (0, S0.hexToBytes)(e) : e, r = typeof t == "string" ? (0, S0.hexToBytes)(t) : e;
  if (!(n instanceof Uint8Array) || !(r instanceof Uint8Array))
    throw new TypeError("Argument must be of type Uint8Array or string");
  const s = (0, Pl.sha256)((0, Pl.sha256)(new Uint8Array([...r, ...n])));
  return hm(pm).encode([...r, ...n, ...s.slice(0, 4)]);
}
ba.encode = Mv;
function Nv(e) {
  const t = hm(pm).decode(e), n = t.slice(0, 1), r = t.slice(1, -4), s = (0, Pl.sha256)((0, Pl.sha256)(new Uint8Array([...n, ...r])));
  return t.slice(-4).forEach((o, i) => {
    if (o !== s[i])
      throw new Error("Invalid checksum");
  }), { prefix: n, data: r };
}
ba.decode = Nv;
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.c32ToB58 = e.b58ToC32 = e.c32addressDecode = e.c32address = e.versions = void 0;
  const t = wi, n = ba, r = Ks;
  e.versions = {
    mainnet: {
      p2pkh: 22,
      p2sh: 20
      // 'M'
    },
    testnet: {
      p2pkh: 26,
      p2sh: 21
      // 'N'
    }
  };
  const s = {};
  s[0] = e.versions.mainnet.p2pkh, s[5] = e.versions.mainnet.p2sh, s[111] = e.versions.testnet.p2pkh, s[196] = e.versions.testnet.p2sh;
  const o = {};
  o[e.versions.mainnet.p2pkh] = 0, o[e.versions.mainnet.p2sh] = 5, o[e.versions.testnet.p2pkh] = 111, o[e.versions.testnet.p2sh] = 196;
  function i(f, u) {
    if (!u.match(/^[0-9a-fA-F]{40}$/))
      throw new Error("Invalid argument: not a hash160 hex string");
    return `S${(0, t.c32checkEncode)(f, u)}`;
  }
  e.c32address = i;
  function a(f) {
    if (f.length <= 5)
      throw new Error("Invalid c32 address: invalid length");
    if (f[0] != "S")
      throw new Error('Invalid c32 address: must start with "S"');
    return (0, t.c32checkDecode)(f.slice(1));
  }
  e.c32addressDecode = a;
  function c(f, u = -1) {
    const g = n.decode(f), y = (0, r.bytesToHex)(g.data), S = parseInt((0, r.bytesToHex)(g.prefix), 16);
    let x;
    return u < 0 ? (x = S, s[S] !== void 0 && (x = s[S])) : x = u, i(x, y);
  }
  e.b58ToC32 = c;
  function d(f, u = -1) {
    const g = a(f), y = g[0], S = g[1];
    let x;
    u < 0 ? (x = y, o[y] !== void 0 && (x = o[y])) : x = u;
    let I = x.toString(16);
    return I.length === 1 && (I = `0${I}`), n.encode(S, I);
  }
  e.c32ToB58 = d;
})(fm);
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.b58ToC32 = e.c32ToB58 = e.versions = e.c32normalize = e.c32addressDecode = e.c32address = e.c32checkDecode = e.c32checkEncode = e.c32decode = e.c32encode = void 0;
  const t = th;
  Object.defineProperty(e, "c32encode", { enumerable: !0, get: function() {
    return t.c32encode;
  } }), Object.defineProperty(e, "c32decode", { enumerable: !0, get: function() {
    return t.c32decode;
  } }), Object.defineProperty(e, "c32normalize", { enumerable: !0, get: function() {
    return t.c32normalize;
  } });
  const n = wi;
  Object.defineProperty(e, "c32checkEncode", { enumerable: !0, get: function() {
    return n.c32checkEncode;
  } }), Object.defineProperty(e, "c32checkDecode", { enumerable: !0, get: function() {
    return n.c32checkDecode;
  } });
  const r = fm;
  Object.defineProperty(e, "c32address", { enumerable: !0, get: function() {
    return r.c32address;
  } }), Object.defineProperty(e, "c32addressDecode", { enumerable: !0, get: function() {
    return r.c32addressDecode;
  } }), Object.defineProperty(e, "c32ToB58", { enumerable: !0, get: function() {
    return r.c32ToB58;
  } }), Object.defineProperty(e, "b58ToC32", { enumerable: !0, get: function() {
    return r.b58ToC32;
  } }), Object.defineProperty(e, "versions", { enumerable: !0, get: function() {
    return r.versions;
  } });
})(_i);
function Hv(e, t) {
  switch (t = sm(t ?? rm), e) {
    case Fs.P2PKH:
      switch (t.transactionVersion) {
        case Rs.Mainnet:
          return xs.MainnetSingleSig;
        case Rs.Testnet:
          return xs.TestnetSingleSig;
        default:
          throw new Error(`Unexpected transactionVersion ${t.transactionVersion} for hashMode ${e}`);
      }
    case Fs.P2SH:
    case Fs.P2SHNonSequential:
    case Fs.P2WPKH:
    case Fs.P2WSH:
    case Fs.P2WSHNonSequential:
      switch (t.transactionVersion) {
        case Rs.Mainnet:
          return xs.MainnetMultiSig;
        case Rs.Testnet:
          return xs.TestnetMultiSig;
        default:
          throw new Error(`Unexpected transactionVersion ${t.transactionVersion} for hashMode ${e}`);
      }
    default:
      throw new Error(`Unexpected hashMode ${e}`);
  }
}
const Pv = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), gm = Uint8Array.from({ length: 16 }, (e, t) => t), Uv = gm.map((e) => (9 * e + 5) % 16);
let nh = [gm], rh = [Uv];
for (let e = 0; e < 4; e++)
  for (let t of [nh, rh])
    t.push(t[e].map((n) => Pv[n]));
const ym = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), Ov = nh.map((e, t) => e.map((n) => ym[t][n])), Dv = rh.map((e, t) => e.map((n) => ym[t][n])), Fv = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), jv = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Kc = (e, t) => e << t | e >>> 32 - t;
function v0(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Xc = new Uint32Array(16);
let Rv = class extends eh {
  constructor() {
    super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
  }
  get() {
    const { h0: t, h1: n, h2: r, h3: s, h4: o } = this;
    return [t, n, r, s, o];
  }
  set(t, n, r, s, o) {
    this.h0 = t | 0, this.h1 = n | 0, this.h2 = r | 0, this.h3 = s | 0, this.h4 = o | 0;
  }
  process(t, n) {
    for (let y = 0; y < 16; y++, n += 4)
      Xc[y] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, c = a, d = this.h3 | 0, f = d, u = this.h4 | 0, g = u;
    for (let y = 0; y < 5; y++) {
      const S = 4 - y, x = Fv[y], I = jv[y], P = nh[y], T = rh[y], A = Ov[y], k = Dv[y];
      for (let _ = 0; _ < 16; _++) {
        const G = Kc(r + v0(y, o, a, d) + Xc[P[_]] + x, A[_]) + u | 0;
        r = u, u = d, d = Kc(a, 10) | 0, a = o, o = G;
      }
      for (let _ = 0; _ < 16; _++) {
        const G = Kc(s + v0(S, i, c, f) + Xc[T[_]] + I, k[_]) + g | 0;
        s = g, g = f, f = Kc(c, 10) | 0, c = i, i = G;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + c | 0);
  }
  roundClean() {
    Xc.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const zv = Bi(() => new Rv()), Yc = BigInt(2 ** 32 - 1), jd = BigInt(32);
function wm(e, t = !1) {
  return t ? { h: Number(e & Yc), l: Number(e >> jd & Yc) } : { h: Number(e >> jd & Yc) | 0, l: Number(e & Yc) | 0 };
}
function Vv(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = wm(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const Gv = (e, t) => BigInt(e >>> 0) << jd | BigInt(t >>> 0), Kv = (e, t, n) => e >>> n, Xv = (e, t, n) => e << 32 - n | t >>> n, Yv = (e, t, n) => e >>> n | t << 32 - n, qv = (e, t, n) => e << 32 - n | t >>> n, Wv = (e, t, n) => e << 64 - n | t >>> n - 32, Zv = (e, t, n) => e >>> n - 32 | t << 64 - n, Jv = (e, t) => t, Qv = (e, t) => e, e3 = (e, t, n) => e << n | t >>> 32 - n, t3 = (e, t, n) => t << n | e >>> 32 - n, n3 = (e, t, n) => t << n - 32 | e >>> 64 - n, r3 = (e, t, n) => e << n - 32 | t >>> 64 - n;
function s3(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const o3 = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), i3 = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, a3 = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), c3 = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, l3 = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), u3 = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, nt = {
  fromBig: wm,
  split: Vv,
  toBig: Gv,
  shrSH: Kv,
  shrSL: Xv,
  rotrSH: Yv,
  rotrSL: qv,
  rotrBH: Wv,
  rotrBL: Zv,
  rotr32H: Jv,
  rotr32L: Qv,
  rotlSH: e3,
  rotlSL: t3,
  rotlBH: n3,
  rotlBL: r3,
  add: s3,
  add3L: o3,
  add3H: i3,
  add4L: a3,
  add4H: c3,
  add5H: u3,
  add5L: l3
}, [d3, f3] = nt.split([
  "0x428a2f98d728ae22",
  "0x7137449123ef65cd",
  "0xb5c0fbcfec4d3b2f",
  "0xe9b5dba58189dbbc",
  "0x3956c25bf348b538",
  "0x59f111f1b605d019",
  "0x923f82a4af194f9b",
  "0xab1c5ed5da6d8118",
  "0xd807aa98a3030242",
  "0x12835b0145706fbe",
  "0x243185be4ee4b28c",
  "0x550c7dc3d5ffb4e2",
  "0x72be5d74f27b896f",
  "0x80deb1fe3b1696b1",
  "0x9bdc06a725c71235",
  "0xc19bf174cf692694",
  "0xe49b69c19ef14ad2",
  "0xefbe4786384f25e3",
  "0x0fc19dc68b8cd5b5",
  "0x240ca1cc77ac9c65",
  "0x2de92c6f592b0275",
  "0x4a7484aa6ea6e483",
  "0x5cb0a9dcbd41fbd4",
  "0x76f988da831153b5",
  "0x983e5152ee66dfab",
  "0xa831c66d2db43210",
  "0xb00327c898fb213f",
  "0xbf597fc7beef0ee4",
  "0xc6e00bf33da88fc2",
  "0xd5a79147930aa725",
  "0x06ca6351e003826f",
  "0x142929670a0e6e70",
  "0x27b70a8546d22ffc",
  "0x2e1b21385c26c926",
  "0x4d2c6dfc5ac42aed",
  "0x53380d139d95b3df",
  "0x650a73548baf63de",
  "0x766a0abb3c77b2a8",
  "0x81c2c92e47edaee6",
  "0x92722c851482353b",
  "0xa2bfe8a14cf10364",
  "0xa81a664bbc423001",
  "0xc24b8b70d0f89791",
  "0xc76c51a30654be30",
  "0xd192e819d6ef5218",
  "0xd69906245565a910",
  "0xf40e35855771202a",
  "0x106aa07032bbd1b8",
  "0x19a4c116b8d2d0c8",
  "0x1e376c085141ab53",
  "0x2748774cdf8eeb99",
  "0x34b0bcb5e19b48a8",
  "0x391c0cb3c5c95a63",
  "0x4ed8aa4ae3418acb",
  "0x5b9cca4f7763e373",
  "0x682e6ff3d6b2b8a3",
  "0x748f82ee5defb2fc",
  "0x78a5636f43172f60",
  "0x84c87814a1f0ab72",
  "0x8cc702081a6439ec",
  "0x90befffa23631e28",
  "0xa4506cebde82bde9",
  "0xbef9a3f7b2c67915",
  "0xc67178f2e372532b",
  "0xca273eceea26619c",
  "0xd186b8c721c0c207",
  "0xeada7dd6cde0eb1e",
  "0xf57d4f7fee6ed178",
  "0x06f067aa72176fba",
  "0x0a637dc5a2c898a6",
  "0x113f9804bef90dae",
  "0x1b710b35131c471b",
  "0x28db77f523047d84",
  "0x32caab7b40c72493",
  "0x3c9ebe0a15c9bebc",
  "0x431d67c49c100d4c",
  "0x4cc5d4becb3e42b6",
  "0x597f299cfc657e2a",
  "0x5fcb6fab3ad6faec",
  "0x6c44198c4a475817"
].map((e) => BigInt(e))), bo = new Uint32Array(80), xo = new Uint32Array(80);
let pu = class extends eh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: f, Fh: u, Fl: g, Gh: y, Gl: S, Hh: x, Hl: I } = this;
    return [t, n, r, s, o, i, a, c, d, f, u, g, y, S, x, I];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c, d, f, u, g, y, S, x, I) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = y | 0, this.Gl = S | 0, this.Hh = x | 0, this.Hl = I | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      bo[A] = t.getUint32(n), xo[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const k = bo[A - 15] | 0, _ = xo[A - 15] | 0, G = nt.rotrSH(k, _, 1) ^ nt.rotrSH(k, _, 8) ^ nt.shrSH(k, _, 7), J = nt.rotrSL(k, _, 1) ^ nt.rotrSL(k, _, 8) ^ nt.shrSL(k, _, 7), q = bo[A - 2] | 0, j = xo[A - 2] | 0, m = nt.rotrSH(q, j, 19) ^ nt.rotrBH(q, j, 61) ^ nt.shrSH(q, j, 6), L = nt.rotrSL(q, j, 19) ^ nt.rotrBL(q, j, 61) ^ nt.shrSL(q, j, 6), M = nt.add4L(J, L, xo[A - 7], xo[A - 16]), N = nt.add4H(M, G, m, bo[A - 7], bo[A - 16]);
      bo[A] = N | 0, xo[A] = M | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: f, Eh: u, El: g, Fh: y, Fl: S, Gh: x, Gl: I, Hh: P, Hl: T } = this;
    for (let A = 0; A < 80; A++) {
      const k = nt.rotrSH(u, g, 14) ^ nt.rotrSH(u, g, 18) ^ nt.rotrBH(u, g, 41), _ = nt.rotrSL(u, g, 14) ^ nt.rotrSL(u, g, 18) ^ nt.rotrBL(u, g, 41), G = u & y ^ ~u & x, J = g & S ^ ~g & I, q = nt.add5L(T, _, J, f3[A], xo[A]), j = nt.add5H(q, P, k, G, d3[A], bo[A]), m = q | 0, L = nt.rotrSH(r, s, 28) ^ nt.rotrBH(r, s, 34) ^ nt.rotrBH(r, s, 39), M = nt.rotrSL(r, s, 28) ^ nt.rotrBL(r, s, 34) ^ nt.rotrBL(r, s, 39), N = r & o ^ r & a ^ o & a, Z = s & i ^ s & c ^ i & c;
      P = x | 0, T = I | 0, x = y | 0, I = S | 0, y = u | 0, S = g | 0, { h: u, l: g } = nt.add(d | 0, f | 0, j | 0, m | 0), d = a | 0, f = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const z = nt.add3L(m, M, Z);
      r = nt.add3H(z, j, L, N), s = z | 0;
    }
    ({ h: r, l: s } = nt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = nt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = nt.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: f } = nt.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: g } = nt.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: y, l: S } = nt.add(this.Fh | 0, this.Fl | 0, y | 0, S | 0), { h: x, l: I } = nt.add(this.Gh | 0, this.Gl | 0, x | 0, I | 0), { h: P, l: T } = nt.add(this.Hh | 0, this.Hl | 0, P | 0, T | 0), this.set(r, s, o, i, a, c, d, f, u, g, y, S, x, I, P, T);
  }
  roundClean() {
    bo.fill(0), xo.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, h3 = class extends pu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, p3 = class extends pu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, g3 = class extends pu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Bi(() => new pu());
Bi(() => new h3());
Bi(() => new p3());
Bi(() => new g3());
var Ul = { exports: {} };
Ul.exports;
(function(e, t) {
  var n = 200, r = "__lodash_hash_undefined__", s = 9007199254740991, o = "[object Arguments]", i = "[object Array]", a = "[object Boolean]", c = "[object Date]", d = "[object Error]", f = "[object Function]", u = "[object GeneratorFunction]", g = "[object Map]", y = "[object Number]", S = "[object Object]", x = "[object Promise]", I = "[object RegExp]", P = "[object Set]", T = "[object String]", A = "[object Symbol]", k = "[object WeakMap]", _ = "[object ArrayBuffer]", G = "[object DataView]", J = "[object Float32Array]", q = "[object Float64Array]", j = "[object Int8Array]", m = "[object Int16Array]", L = "[object Int32Array]", M = "[object Uint8Array]", N = "[object Uint8ClampedArray]", Z = "[object Uint16Array]", z = "[object Uint32Array]", fe = /[\\^$.*+?()[\]{}|]/g, ie = /\w*$/, Ge = /^\[object .+?Constructor\]$/, B = /^(?:0|[1-9]\d*)$/, R = {};
  R[o] = R[i] = R[_] = R[G] = R[a] = R[c] = R[J] = R[q] = R[j] = R[m] = R[L] = R[g] = R[y] = R[S] = R[I] = R[P] = R[T] = R[A] = R[M] = R[N] = R[Z] = R[z] = !0, R[d] = R[f] = R[k] = !1;
  var ae = typeof or == "object" && or && or.Object === Object && or, be = typeof self == "object" && self && self.Object === Object && self, Oe = ae || be || Function("return this")(), Me = t && !t.nodeType && t, zt = Me && !0 && e && !e.nodeType && e, $e = zt && zt.exports === Me;
  function Ee(v, H) {
    return v.set(H[0], H[1]), v;
  }
  function Be(v, H) {
    return v.add(H), v;
  }
  function Nn(v, H) {
    for (var X = -1, we = v ? v.length : 0; ++X < we && H(v[X], X, v) !== !1; )
      ;
    return v;
  }
  function Hn(v, H) {
    for (var X = -1, we = H.length, Zt = v.length; ++X < we; )
      v[Zt + X] = H[X];
    return v;
  }
  function yt(v, H, X, we) {
    for (var Zt = -1, Vn = v ? v.length : 0; ++Zt < Vn; )
      X = H(X, v[Zt], Zt, v);
    return X;
  }
  function En(v, H) {
    for (var X = -1, we = Array(v); ++X < v; )
      we[X] = H(X);
    return we;
  }
  function Dt(v, H) {
    return v == null ? void 0 : v[H];
  }
  function V(v) {
    var H = !1;
    if (v != null && typeof v.toString != "function")
      try {
        H = !!(v + "");
      } catch {
      }
    return H;
  }
  function D(v) {
    var H = -1, X = Array(v.size);
    return v.forEach(function(we, Zt) {
      X[++H] = [Zt, we];
    }), X;
  }
  function te(v, H) {
    return function(X) {
      return v(H(X));
    };
  }
  function re(v) {
    var H = -1, X = Array(v.size);
    return v.forEach(function(we) {
      X[++H] = we;
    }), X;
  }
  var ue = Array.prototype, St = Function.prototype, je = Object.prototype, Re = Oe["__core-js_shared__"], kt = function() {
    var v = /[^.]+$/.exec(Re && Re.keys && Re.keys.IE_PROTO || "");
    return v ? "Symbol(src)_1." + v : "";
  }(), Ve = St.toString, Ie = je.hasOwnProperty, We = je.toString, Ke = RegExp(
    "^" + Ve.call(Ie).replace(fe, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  ), Ze = $e ? Oe.Buffer : void 0, Xt = Oe.Symbol, xn = Oe.Uint8Array, Qn = te(Object.getPrototypeOf, Object), ar = Object.create, Ft = je.propertyIsEnumerable, Sn = ue.splice, Mr = Object.getOwnPropertySymbols, Ls = Ze ? Ze.isBuffer : void 0, cr = te(Object.keys, Object), mr = qt(Oe, "DataView"), kn = qt(Oe, "Map"), Bt = qt(Oe, "Promise"), jn = qt(Oe, "Set"), _t = qt(Oe, "WeakMap"), on = qt(Object, "create"), Mt = dr(mr), Cs = dr(kn), E = dr(Bt), U = dr(jn), Y = dr(_t), O = Xt ? Xt.prototype : void 0, ee = O ? O.valueOf : void 0;
  function oe(v) {
    var H = -1, X = v ? v.length : 0;
    for (this.clear(); ++H < X; ) {
      var we = v[H];
      this.set(we[0], we[1]);
    }
  }
  function Ce() {
    this.__data__ = on ? on(null) : {};
  }
  function ve(v) {
    return this.has(v) && delete this.__data__[v];
  }
  function De(v) {
    var H = this.__data__;
    if (on) {
      var X = H[v];
      return X === r ? void 0 : X;
    }
    return Ie.call(H, v) ? H[v] : void 0;
  }
  function $t(v) {
    var H = this.__data__;
    return on ? H[v] !== void 0 : Ie.call(H, v);
  }
  function at(v, H) {
    var X = this.__data__;
    return X[v] = on && H === void 0 ? r : H, this;
  }
  oe.prototype.clear = Ce, oe.prototype.delete = ve, oe.prototype.get = De, oe.prototype.has = $t, oe.prototype.set = at;
  function wt(v) {
    var H = -1, X = v ? v.length : 0;
    for (this.clear(); ++H < X; ) {
      var we = v[H];
      this.set(we[0], we[1]);
    }
  }
  function ht() {
    this.__data__ = [];
  }
  function pt(v) {
    var H = this.__data__, X = Ys(H, v);
    if (X < 0)
      return !1;
    var we = H.length - 1;
    return X == we ? H.pop() : Sn.call(H, X, 1), !0;
  }
  function an(v) {
    var H = this.__data__, X = Ys(H, v);
    return X < 0 ? void 0 : H[X][1];
  }
  function pn(v) {
    return Ys(this.__data__, v) > -1;
  }
  function Vt(v, H) {
    var X = this.__data__, we = Ys(X, v);
    return we < 0 ? X.push([v, H]) : X[we][1] = H, this;
  }
  wt.prototype.clear = ht, wt.prototype.delete = pt, wt.prototype.get = an, wt.prototype.has = pn, wt.prototype.set = Vt;
  function C(v) {
    var H = -1, X = v ? v.length : 0;
    for (this.clear(); ++H < X; ) {
      var we = v[H];
      this.set(we[0], we[1]);
    }
  }
  function Fe() {
    this.__data__ = {
      hash: new oe(),
      map: new (kn || wt)(),
      string: new oe()
    };
  }
  function Yt(v) {
    return zr(this, v).delete(v);
  }
  function ft(v) {
    return zr(this, v).get(v);
  }
  function cn(v) {
    return zr(this, v).has(v);
  }
  function Ts(v, H) {
    return zr(this, v).set(v, H), this;
  }
  C.prototype.clear = Fe, C.prototype.delete = Yt, C.prototype.get = ft, C.prototype.has = cn, C.prototype.set = Ts;
  function Nr(v) {
    this.__data__ = new wt(v);
  }
  function Ui() {
    this.__data__ = new wt();
  }
  function Hr(v) {
    return this.__data__.delete(v);
  }
  function Rn(v) {
    return this.__data__.get(v);
  }
  function $n(v) {
    return this.__data__.has(v);
  }
  function Ko(v, H) {
    var X = this.__data__;
    if (X instanceof wt) {
      var we = X.__data__;
      if (!kn || we.length < n - 1)
        return we.push([v, H]), this;
      X = this.__data__ = new C(we);
    }
    return X.set(v, H), this;
  }
  Nr.prototype.clear = Ui, Nr.prototype.delete = Hr, Nr.prototype.get = Rn, Nr.prototype.has = $n, Nr.prototype.set = Ko;
  function rs(v, H) {
    var X = ls(v) || to(v) ? En(v.length, String) : [], we = X.length, Zt = !!we;
    for (var Vn in v)
      Ie.call(v, Vn) && !(Zt && (Vn == "length" || Wo(Vn, we))) && X.push(Vn);
    return X;
  }
  function ss(v, H, X) {
    var we = v[H];
    (!(Ie.call(v, H) && Jo(we, X)) || X === void 0 && !(H in v)) && (v[H] = X);
  }
  function Ys(v, H) {
    for (var X = v.length; X--; )
      if (Jo(v[X][0], H))
        return X;
    return -1;
  }
  function mt(v, H) {
    return v && cs(H, xe(H), v);
  }
  function qs(v, H, X, we, Zt, Vn, Xe) {
    var In;
    if (we && (In = Vn ? we(v, Zt, Vn, Xe) : we(v)), In !== void 0)
      return In;
    if (!W(v))
      return v;
    var Lc = ls(v);
    if (Lc) {
      if (In = qo(v), !H)
        return Yo(v, In);
    } else {
      var no = ur(v), Cc = no == f || no == u;
      if (K(v))
        return is(v, H);
      if (no == S || no == o || Cc && !Vn) {
        if (V(v))
          return Vn ? v : {};
        if (In = Js(Cc ? {} : v), !H)
          return Fi(v, mt(In, v));
      } else {
        if (!R[no])
          return Vn ? v : {};
        In = Pn(v, no, qs, H);
      }
    }
    Xe || (Xe = new Nr());
    var Tc = Xe.get(v);
    if (Tc)
      return Tc;
    if (Xe.set(v, In), !Lc)
      var Bc = X ? _s(v) : xe(v);
    return Nn(Bc || v, function(Pa, ji) {
      Bc && (ji = Pa, Pa = v[ji]), ss(In, ji, qs(Pa, H, X, we, ji, v, Xe));
    }), In;
  }
  function Oi(v) {
    return W(v) ? ar(v) : {};
  }
  function er(v, H, X) {
    var we = H(v);
    return ls(v) ? we : Hn(we, X(v));
  }
  function Di(v) {
    return We.call(v);
  }
  function os(v) {
    if (!W(v) || Ms(v))
      return !1;
    var H = ne(v) || V(v) ? Ke : Ge;
    return H.test(dr(v));
  }
  function Ws(v) {
    if (!Qs(v))
      return cr(v);
    var H = [];
    for (var X in Object(v))
      Ie.call(v, X) && X != "constructor" && H.push(X);
    return H;
  }
  function is(v, H) {
    if (H)
      return v.slice();
    var X = new v.constructor(v.length);
    return v.copy(X), X;
  }
  function as(v) {
    var H = new v.constructor(v.byteLength);
    return new xn(H).set(new xn(v)), H;
  }
  function Bs(v, H) {
    var X = H ? as(v.buffer) : v.buffer;
    return new v.constructor(X, v.byteOffset, v.byteLength);
  }
  function Xo(v, H, X) {
    var we = H ? X(D(v), !0) : D(v);
    return yt(we, Ee, new v.constructor());
  }
  function lr(v) {
    var H = new v.constructor(v.source, ie.exec(v));
    return H.lastIndex = v.lastIndex, H;
  }
  function zn(v, H, X) {
    var we = H ? X(re(v), !0) : re(v);
    return yt(we, Be, new v.constructor());
  }
  function Zs(v) {
    return ee ? Object(ee.call(v)) : {};
  }
  function Pr(v, H) {
    var X = H ? as(v.buffer) : v.buffer;
    return new v.constructor(X, v.byteOffset, v.length);
  }
  function Yo(v, H) {
    var X = -1, we = v.length;
    for (H || (H = Array(we)); ++X < we; )
      H[X] = v[X];
    return H;
  }
  function cs(v, H, X, we) {
    X || (X = {});
    for (var Zt = -1, Vn = H.length; ++Zt < Vn; ) {
      var Xe = H[Zt], In = void 0;
      ss(X, Xe, In === void 0 ? v[Xe] : In);
    }
    return X;
  }
  function Fi(v, H) {
    return cs(v, Wt(v), H);
  }
  function _s(v) {
    return er(v, xe, Wt);
  }
  function zr(v, H) {
    var X = v.__data__;
    return Zo(H) ? X[typeof H == "string" ? "string" : "hash"] : X.map;
  }
  function qt(v, H) {
    var X = Dt(v, H);
    return os(X) ? X : void 0;
  }
  var Wt = Mr ? te(Mr, Object) : Te, ur = Di;
  (mr && ur(new mr(new ArrayBuffer(1))) != G || kn && ur(new kn()) != g || Bt && ur(Bt.resolve()) != x || jn && ur(new jn()) != P || _t && ur(new _t()) != k) && (ur = function(v) {
    var H = We.call(v), X = H == S ? v.constructor : void 0, we = X ? dr(X) : void 0;
    if (we)
      switch (we) {
        case Mt:
          return G;
        case Cs:
          return g;
        case E:
          return x;
        case U:
          return P;
        case Y:
          return k;
      }
    return H;
  });
  function qo(v) {
    var H = v.length, X = v.constructor(H);
    return H && typeof v[0] == "string" && Ie.call(v, "index") && (X.index = v.index, X.input = v.input), X;
  }
  function Js(v) {
    return typeof v.constructor == "function" && !Qs(v) ? Oi(Qn(v)) : {};
  }
  function Pn(v, H, X, we) {
    var Zt = v.constructor;
    switch (H) {
      case _:
        return as(v);
      case a:
      case c:
        return new Zt(+v);
      case G:
        return Bs(v, we);
      case J:
      case q:
      case j:
      case m:
      case L:
      case M:
      case N:
      case Z:
      case z:
        return Pr(v, we);
      case g:
        return Xo(v, we, X);
      case y:
      case T:
        return new Zt(v);
      case I:
        return lr(v);
      case P:
        return zn(v, we, X);
      case A:
        return Zs(v);
    }
  }
  function Wo(v, H) {
    return H = H ?? s, !!H && (typeof v == "number" || B.test(v)) && v > -1 && v % 1 == 0 && v < H;
  }
  function Zo(v) {
    var H = typeof v;
    return H == "string" || H == "number" || H == "symbol" || H == "boolean" ? v !== "__proto__" : v === null;
  }
  function Ms(v) {
    return !!kt && kt in v;
  }
  function Qs(v) {
    var H = v && v.constructor, X = typeof H == "function" && H.prototype || je;
    return v === X;
  }
  function dr(v) {
    if (v != null) {
      try {
        return Ve.call(v);
      } catch {
      }
      try {
        return v + "";
      } catch {
      }
    }
    return "";
  }
  function eo(v) {
    return qs(v, !0, !0);
  }
  function Jo(v, H) {
    return v === H || v !== v && H !== H;
  }
  function to(v) {
    return $(v) && Ie.call(v, "callee") && (!Ft.call(v, "callee") || We.call(v) == o);
  }
  var ls = Array.isArray;
  function b(v) {
    return v != null && _e(v.length) && !ne(v);
  }
  function $(v) {
    return Ae(v) && b(v);
  }
  var K = Ls || ct;
  function ne(v) {
    var H = W(v) ? We.call(v) : "";
    return H == f || H == u;
  }
  function _e(v) {
    return typeof v == "number" && v > -1 && v % 1 == 0 && v <= s;
  }
  function W(v) {
    var H = typeof v;
    return !!v && (H == "object" || H == "function");
  }
  function Ae(v) {
    return !!v && typeof v == "object";
  }
  function xe(v) {
    return b(v) ? rs(v) : Ws(v);
  }
  function Te() {
    return [];
  }
  function ct() {
    return !1;
  }
  e.exports = eo;
})(Ul, Ul.exports);
var y3 = Ul.exports;
const mm = /* @__PURE__ */ Cy(y3);
var Rd;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.Asset = 4] = "Asset", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(Rd || (Rd = {}));
function w3(e, t) {
  return { type: Rd.Address, version: e, hash160: t };
}
function m3(e) {
  return _i.c32address(e.version, e.hash160);
}
const b3 = (e) => zv(um(e)), x3 = (e) => Ue(b3(e));
hn.hmacSha256Sync = (e, ...t) => {
  const n = cm.create(um, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function S3(e, t = "mainnet") {
  t = sm(t), e = typeof e == "string" ? At(e) : e;
  const n = Hv(Fs.P2PKH, t), r = w3(n, x3(e));
  return m3(r);
}
function v3(e, t) {
  const n = Fn.decodeToken(e), r = n.payload;
  if (typeof r == "string")
    throw new Error("Unexpected token payload type of string");
  if (r.hasOwnProperty("subject") && r.subject) {
    if (!r.subject.hasOwnProperty("publicKey"))
      throw new Error("Token doesn't have a subject public key");
  } else
    throw new Error("Token doesn't have a subject");
  if (r.hasOwnProperty("issuer") && r.issuer) {
    if (!r.issuer.hasOwnProperty("publicKey"))
      throw new Error("Token doesn't have an issuer public key");
  } else
    throw new Error("Token doesn't have an issuer");
  if (!r.hasOwnProperty("claim"))
    throw new Error("Token doesn't have a claim");
  const s = r.issuer.publicKey, o = S3(s);
  if (t !== s) {
    if (t !== o) throw new Error("Token issuer public key does not match the verifying value");
  }
  const i = new Fn.TokenVerifier(n.header.alg, s);
  if (!i)
    throw new Error("Invalid token verifier");
  if (!i.verify(e))
    throw new Error("Token verification failed");
  return n;
}
function A3(e, t = null) {
  let n;
  t ? n = v3(e, t) : n = Fn.decodeToken(e);
  let r = {};
  if (n.hasOwnProperty("payload")) {
    const s = n.payload;
    if (typeof s == "string")
      throw new Error("Unexpected token payload type of string");
    s.hasOwnProperty("claim") && (r = s.claim);
  }
  return r;
}
const A0 = "_blockstackDidCheckEchoReply", E3 = "echoReply", k3 = "authContinuation";
function $3(e) {
  return e ? (/^[?#]/.test(e) ? e.slice(1) : e).split("&").reduce((n, r) => {
    const [s, o] = r.split("=");
    return n[s] = o ? decodeURIComponent(o.replace(/\+/g, " ")) : "", n;
  }, {}) : {};
}
function I3() {
  let e;
  if (typeof self < "u")
    e = self;
  else if (typeof window < "u")
    e = window;
  else
    return !1;
  if (!e.location || !e.localStorage)
    return !1;
  const t = e[A0];
  if (typeof t == "boolean")
    return t;
  const n = $3(e.location.search), r = n[E3];
  if (r) {
    e[A0] = !0;
    const s = `echo-reply-${r}`;
    return e.localStorage.setItem(s, "success"), e.setTimeout(() => {
      const o = n[k3];
      e.location.href = o;
    }, 10), !0;
  }
  return !1;
}
class zd {
  constructor(t) {
    let n = !0;
    if (typeof window > "u" && typeof self > "u" && (n = !1), t && t.appConfig)
      this.appConfig = t.appConfig;
    else if (n)
      this.appConfig = new Dy();
    else
      throw new p2("You need to specify options.appConfig");
    t && t.sessionStore ? this.store = t.sessionStore : n ? t ? this.store = new s0(t.sessionOptions) : this.store = new s0() : t ? this.store = new r0(t.sessionOptions) : this.store = new r0();
  }
  makeAuthRequestToken(t, n, r, s, o, i = y2().getTime(), a = {}) {
    const c = this.appConfig;
    if (!c)
      throw new Td("Missing AppConfig");
    return t = t || this.generateAndStoreTransitKey(), n = n || c.redirectURI(), r = r || c.manifestURI(), s = s || c.scopes, o = o || c.appDomain, fv(t, n, r, s, o, i, a);
  }
  generateAndStoreTransitKey() {
    const t = this.store.getSessionData(), n = dv();
    return t.transitKey = n, this.store.setSessionData(t), n;
  }
  getAuthResponseToken() {
    var r;
    const t = (r = Df("location", {
      throwIfUnavailable: !0,
      usageDesc: "getAuthResponseToken"
    })) == null ? void 0 : r.search;
    return new URLSearchParams(t).get("authResponse") ?? "";
  }
  isSignInPending() {
    try {
      if (I3())
        return ta.info("protocolEchoReply detected from isSignInPending call, the page is about to redirect."), !0;
    } catch (t) {
      ta.error(`Error checking for protocol echo reply isSignInPending: ${t}`);
    }
    return !!this.getAuthResponseToken();
  }
  isUserSignedIn() {
    return !!this.store.getSessionData().userData;
  }
  async handlePendingSignIn(t = this.getAuthResponseToken(), n = D2()) {
    const r = this.store.getSessionData();
    if (r.userData)
      throw new Hc("Existing user session found.");
    const s = this.store.getSessionData().transitKey;
    this.appConfig && this.appConfig.coreNode;
    const o = Fn.decodeToken(t).payload;
    if (typeof o == "string")
      throw new Error("Unexpected token payload type of string");
    if (!await wv(t))
      throw new Hc("Invalid authentication response.");
    let a = o.private_key, c = o.core_token;
    if (Vu(o.version, "1.1.0"))
      if (s !== void 0 && s != null) {
        if (o.private_key !== void 0 && o.private_key !== null)
          try {
            a = await t0(s, o.private_key);
          } catch {
            if (ta.warn("Failed decryption of appPrivateKey, will try to use as given"), !hn.isValidPrivateKey(o.private_key))
              throw new Hc("Failed decrypting appPrivateKey. Usually means that the transit key has changed during login.");
          }
        if (c != null)
          try {
            c = await t0(s, c);
          } catch {
            ta.info("Failed decryption of coreSessionToken, will try to use as given");
          }
      } else
        throw new Hc("Authenticating with protocol > 1.1.0 requires transit key, and none found.");
    let d = L2, f;
    Vu(o.version, "1.2.0") && o.hubUrl !== null && o.hubUrl !== void 0 && (d = o.hubUrl), Vu(o.version, "1.3.0") && o.associationToken !== null && o.associationToken !== void 0 && (f = o.associationToken);
    const u = {
      profile: o.profile,
      email: o.email,
      decentralizedID: o.iss,
      identityAddress: tm(o.iss),
      appPrivateKey: a,
      coreSessionToken: c,
      authResponseToken: t,
      hubUrl: d,
      appPrivateKeyFromWalletSalt: o.appPrivateKeyFromWalletSalt,
      coreNode: o.blockstackAPIUrl,
      gaiaAssociationToken: f
    }, g = o.profile_url;
    if (!u.profile && g) {
      const y = await n(g);
      if (!y.ok)
        u.profile = Object.assign({}, d2);
      else {
        const S = await y.text(), x = JSON.parse(S);
        u.profile = A3(x[0].token);
      }
    } else
      u.profile = o.profile;
    return r.userData = u, this.store.setSessionData(r), u;
  }
  loadUserData() {
    const t = this.store.getSessionData().userData;
    if (!t)
      throw new Td("No user data found. Did the user sign in?");
    return t;
  }
  encryptContent(t, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), LS(t, r);
  }
  decryptContent(t, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), CS(t, r);
  }
  signUserOut(t) {
    this.store.deleteSessionData(), t && typeof location < "u" && location.href && (location.href = t);
  }
}
zd.prototype.makeAuthRequest = zd.prototype.makeAuthRequestToken;
const L3 = () => typeof window > "u" ? [] : window.webbtc_stx_providers ? window.webbtc_stx_providers : [], C3 = (e = []) => {
  if (typeof window > "u")
    return [];
  const t = L3(), n = e.filter((r) => t.find((o) => o.id === r.id) ? !1 : !!gu(r.id));
  return t.concat(n);
}, gu = (e) => e == null ? void 0 : e.split(".").reduce((t, n) => t == null ? void 0 : t[n], window), bm = "STX_PROVIDER", mi = () => typeof window > "u" ? null : window.localStorage.getItem(bm), T3 = (e) => {
  typeof window < "u" && window.localStorage.setItem(bm, e);
}, B3 = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function _3(e, t) {
  const n = {};
  return Object.assign(n, B3, t), await fetch(e, n);
}
function M3(e) {
  let t = _3, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function N3(...e) {
  const { fetchLib: t, middlewares: n } = M3(e);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const c of n)
      typeof c.pre == "function" && (i = await Promise.resolve(c.pre({
        fetch: t,
        ...i
      })) ?? i);
    let a = await t(i.url, i.init);
    for (const c of n)
      typeof c.post == "function" && (a = await Promise.resolve(c.post({
        fetch: t,
        url: i.url,
        init: i.init,
        response: (a == null ? void 0 : a.clone()) ?? a
      })) ?? a);
    return a;
  };
}
var xa;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(xa || (xa = {}));
var bi;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(bi || (bi = {}));
var E0;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(E0 || (E0 = {}));
const H3 = "https://api.mainnet.hiro.so", P3 = "https://api.testnet.hiro.so", U3 = "http://localhost:3999", O3 = ["mainnet", "testnet", "devnet", "mocknet"];
class xi {
  constructor(t) {
    this.version = bi.Mainnet, this.chainId = xa.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === bi.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = t.url, this.fetchFn = t.fetchFn ?? N3();
  }
  getNameInfo(t) {
    const n = `${this.bnsLookupUrl}/v1/names/${t}`;
    return this.fetchFn(n).then((r) => {
      if (r.status === 404)
        throw new Error("Name not found");
      if (r.status !== 200)
        throw new Error(`Bad response status: ${r.status}`);
      return r.json();
    }).then((r) => r.address ? Object.assign({}, r, { address: r.address }) : r);
  }
}
xi.fromName = (e) => {
  switch (e) {
    case "mainnet":
      return new Vd();
    case "testnet":
      return new Gd();
    case "devnet":
      return new D3();
    case "mocknet":
      return new xm();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${O3.join(", ")}`);
  }
};
xi.fromNameOrNetwork = (e) => typeof e != "string" && "version" in e ? e : xi.fromName(e);
class Vd extends xi {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? H3,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = bi.Mainnet, this.chainId = xa.Mainnet;
  }
}
class Gd extends xi {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? P3,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = bi.Testnet, this.chainId = xa.Testnet;
  }
}
class xm extends xi {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? U3,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = bi.Testnet, this.chainId = xa.Testnet;
  }
}
const D3 = xm;
var Si;
(function(e) {
  e[e.Mainnet = 1] = "Mainnet", e[e.Testnet = 2147483648] = "Testnet";
})(Si || (Si = {}));
var Ol;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Ol || (Ol = {}));
Si.Mainnet;
var vi;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(vi || (vi = {}));
var Ai;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Ai || (Ai = {}));
vi.Mainnet;
const F3 = {
  chainId: Si.Mainnet,
  transactionVersion: vi.Mainnet,
  peerNetworkId: Ol.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: Ai.MainnetSingleSig,
    multiSig: Ai.MainnetMultiSig
  },
  client: { baseUrl: Py }
}, Kd = {
  chainId: Si.Testnet,
  transactionVersion: vi.Testnet,
  peerNetworkId: Ol.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: Ai.TestnetSingleSig,
    multiSig: Ai.TestnetMultiSig
  },
  client: { baseUrl: Uy }
}, xl = {
  ...Kd,
  addressVersion: { ...Kd.addressVersion },
  magicBytes: "id",
  client: { baseUrl: Oy }
}, j3 = {
  ...xl,
  addressVersion: { ...xl.addressVersion },
  client: { ...xl.client }
};
function R3(e) {
  switch (e) {
    case "mainnet":
      return F3;
    case "testnet":
      return Kd;
    case "devnet":
      return xl;
    case "mocknet":
      return j3;
    default:
      throw new Error(`Unknown network name: ${e}`);
  }
}
function z3(e) {
  return typeof e == "string" ? R3(e) : e;
}
function V3(e) {
  const t = Object.values(e).filter((r) => typeof r == "number"), n = new Set(t);
  return (r) => n.has(r);
}
const k0 = /* @__PURE__ */ new Map();
function Sm(e, t) {
  const n = k0.get(e);
  if (n !== void 0)
    return n(t);
  const r = V3(e);
  return k0.set(e, r), Sm(e, t);
}
let Kt = class {
  constructor(t) {
    this.consumed = 0, this.source = typeof t == "string" ? At(t) : t;
  }
  readBytes(t) {
    const n = this.source.subarray(this.consumed, this.consumed + t);
    return this.consumed += t, n;
  }
  readUInt32BE() {
    return H2(this.readBytes(4), 0);
  }
  readUInt8() {
    return M2(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return B2(this.readBytes(2), 0);
  }
  readBigUIntLE(t) {
    const n = this.readBytes(t).slice().reverse(), r = Ue(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(t) {
    const n = this.readBytes(t), r = Ue(n);
    return BigInt(`0x${r}`);
  }
  get readOffset() {
    return this.consumed;
  }
  set readOffset(t) {
    this.consumed = t;
  }
  get internalBytes() {
    return this.source;
  }
  readUInt8Enum(t, n) {
    const r = this.readUInt8();
    if (Sm(t, r))
      return r;
    throw n(r);
  }
};
const G3 = 128, K3 = 128, vm = 16, li = 32, Xd = 80, yu = 65, X3 = 32, Y3 = 64, Dl = 34, q3 = 1 + 16 * 1024 * 1024, W3 = 165, Z3 = 16, J3 = 16, Q3 = 20, eA = J3 + 2 + Q3, tA = eA + 4, nA = q3 + (W3 + Z3 * tA);
var Tt;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Tt || (Tt = {}));
var Yd;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3", e[e.Clarity4 = 4] = "Clarity4", e[e.Clarity5 = 5] = "Clarity5", e[e.Clarity6 = 6] = "Clarity6";
})(Yd || (Yd = {}));
var Ar;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(Ar || (Ar = {}));
const Zu = ["onChainOnly", "offChainOnly", "any"];
Zu[0] + "", Ar.OnChainOnly, Zu[1] + "", Ar.OffChainOnly, Zu[2] + "", Ar.Any, Ar.OnChainOnly + "", Ar.OnChainOnly, Ar.OffChainOnly + "", Ar.OffChainOnly, Ar.Any + "", Ar.Any;
var Fl;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny", e[e.Originator = 3] = "Originator";
})(Fl || (Fl = {}));
var Qt;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible", e[e.Staking = 3] = "Staking", e[e.PoX = 4] = "PoX";
})(Qt || (Qt = {}));
var dn;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(dn || (dn = {}));
var jt;
(function(e) {
  e[e.P2PKH = 0] = "P2PKH", e[e.P2SH = 1] = "P2SH", e[e.P2WPKH = 2] = "P2WPKH", e[e.P2WSH = 3] = "P2WSH", e[e.P2SHNonSequential = 5] = "P2SHNonSequential", e[e.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(jt || (jt = {}));
var rn;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(rn || (rn = {}));
var nc;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(nc || (nc = {}));
var qd;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend", e[e.MaybeSent = 18] = "MaybeSent";
})(qd || (qd = {}));
var Wd;
(function(e) {
  e[e.WillNotPerform = 48] = "WillNotPerform", e[e.MayPerform = 49] = "MayPerform", e[e.WillPerform = 50] = "WillPerform";
})(Wd || (Wd = {}));
var sr;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(sr || (sr = {}));
var $0;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})($0 || ($0 = {}));
var Zd;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended", e[e.ExtendedRuntime = 2] = "ExtendedRuntime", e[e.ExtendedReadCount = 3] = "ExtendedReadCount", e[e.ExtendedReadLength = 4] = "ExtendedReadLength", e[e.ExtendedWriteCount = 5] = "ExtendedWriteCount", e[e.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(Zd || (Zd = {}));
var qr;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(qr || (qr = {}));
var I0;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.ServerFailureDatabase = "ServerFailureDatabase", e.ServerFailureOther = "ServerFailureOther";
})(I0 || (I0 = {}));
let wu = class extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, na = class extends wu {
  constructor(t) {
    super(t);
  }
}, tr = class extends wu {
  constructor(t) {
    super(t);
  }
}, jl = class extends wu {
  constructor(t) {
    super(t);
  }
}, si = class extends wu {
  constructor(t) {
    super(t);
  }
};
function Jd(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function rA(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function Am(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function sA(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Jd(e.outputLen), Jd(e.blockLen);
}
function oA(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function iA(e, t) {
  Am(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const oi = {
  number: Jd,
  bool: rA,
  bytes: Am,
  hash: sA,
  exists: oA,
  output: iA
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Ju = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), hs = (e, t) => e << 32 - t | e >>> t, aA = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!aA)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function cA(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function sh(e) {
  if (typeof e == "string" && (e = cA(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let Em = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Mi(e) {
  const t = (r) => e().update(sh(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let km = class extends Em {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, oi.hash(t);
    const r = sh(n);
    if (this.iHash = t.create(), typeof this.iHash.update != "function")
      throw new TypeError("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const s = this.blockLen, o = new Uint8Array(s);
    o.set(r.length > s ? t.create().update(r).digest() : r);
    for (let i = 0; i < o.length; i++)
      o[i] ^= 54;
    this.iHash.update(o), this.oHash = t.create();
    for (let i = 0; i < o.length; i++)
      o[i] ^= 106;
    this.oHash.update(o), o.fill(0);
  }
  update(t) {
    return oi.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    oi.exists(this), oi.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
  }
  digest() {
    const t = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(t), t;
  }
  _cloneInto(t) {
    t || (t = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: a } = this;
    return t = t, t.finished = s, t.destroyed = o, t.blockLen = i, t.outputLen = a, t.oHash = n._cloneInto(t.oHash), t.iHash = r._cloneInto(t.iHash), t;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const $m = (e, t, n) => new km(e, t).update(n).digest();
$m.create = (e, t) => new km(e, t);
function lA(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + c, i, r), e.setUint32(t + d, a, r);
}
let oh = class extends Em {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = Ju(this.buffer);
  }
  update(t) {
    oi.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = sh(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = Ju(t);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    oi.exists(this), oi.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    lA(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = Ju(t), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, f[u], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: a } = this;
    return t.length = s, t.pos = a, t.finished = o, t.destroyed = i, s % n && t.buffer.set(r), t;
  }
};
const uA = (e, t, n) => e & t ^ ~e & n, dA = (e, t, n) => e & t ^ e & n ^ t & n, fA = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]), So = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), vo = new Uint32Array(64);
let Im = class extends oh {
  constructor() {
    super(64, 32, 8, !1), this.A = So[0] | 0, this.B = So[1] | 0, this.C = So[2] | 0, this.D = So[3] | 0, this.E = So[4] | 0, this.F = So[5] | 0, this.G = So[6] | 0, this.H = So[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: c } = this;
    return [t, n, r, s, o, i, a, c];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = c | 0;
  }
  process(t, n) {
    for (let u = 0; u < 16; u++, n += 4)
      vo[u] = t.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = vo[u - 15], y = vo[u - 2], S = hs(g, 7) ^ hs(g, 18) ^ g >>> 3, x = hs(y, 17) ^ hs(y, 19) ^ y >>> 10;
      vo[u] = x + vo[u - 7] + S + vo[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const g = hs(a, 6) ^ hs(a, 11) ^ hs(a, 25), y = f + g + uA(a, c, d) + fA[u] + vo[u] | 0, x = (hs(r, 2) ^ hs(r, 13) ^ hs(r, 22)) + dA(r, s, o) | 0;
      f = d, d = c, c = a, a = i + y | 0, i = o, o = s, s = r, r = y + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, c, d, f);
  }
  roundClean() {
    vo.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, hA = class extends Im {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const ih = Mi(() => new Im());
Mi(() => new hA());
const pA = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Lm = Uint8Array.from({ length: 16 }, (e, t) => t), gA = Lm.map((e) => (9 * e + 5) % 16);
let ah = [Lm], ch = [gA];
for (let e = 0; e < 4; e++)
  for (let t of [ah, ch])
    t.push(t[e].map((n) => pA[n]));
const Cm = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), yA = ah.map((e, t) => e.map((n) => Cm[t][n])), wA = ch.map((e, t) => e.map((n) => Cm[t][n])), mA = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), bA = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), qc = (e, t) => e << t | e >>> 32 - t;
function L0(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Wc = new Uint32Array(16);
let xA = class extends oh {
  constructor() {
    super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
  }
  get() {
    const { h0: t, h1: n, h2: r, h3: s, h4: o } = this;
    return [t, n, r, s, o];
  }
  set(t, n, r, s, o) {
    this.h0 = t | 0, this.h1 = n | 0, this.h2 = r | 0, this.h3 = s | 0, this.h4 = o | 0;
  }
  process(t, n) {
    for (let y = 0; y < 16; y++, n += 4)
      Wc[y] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, c = a, d = this.h3 | 0, f = d, u = this.h4 | 0, g = u;
    for (let y = 0; y < 5; y++) {
      const S = 4 - y, x = mA[y], I = bA[y], P = ah[y], T = ch[y], A = yA[y], k = wA[y];
      for (let _ = 0; _ < 16; _++) {
        const G = qc(r + L0(y, o, a, d) + Wc[P[_]] + x, A[_]) + u | 0;
        r = u, u = d, d = qc(a, 10) | 0, a = o, o = G;
      }
      for (let _ = 0; _ < 16; _++) {
        const G = qc(s + L0(S, i, c, f) + Wc[T[_]] + I, k[_]) + g | 0;
        s = g, g = f, f = qc(c, 10) | 0, c = i, i = G;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + c | 0);
  }
  roundClean() {
    Wc.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const SA = Mi(() => new xA()), Zc = BigInt(2 ** 32 - 1), Qd = BigInt(32);
function Tm(e, t = !1) {
  return t ? { h: Number(e & Zc), l: Number(e >> Qd & Zc) } : { h: Number(e >> Qd & Zc) | 0, l: Number(e & Zc) | 0 };
}
function vA(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = Tm(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const AA = (e, t) => BigInt(e >>> 0) << Qd | BigInt(t >>> 0), EA = (e, t, n) => e >>> n, kA = (e, t, n) => e << 32 - n | t >>> n, $A = (e, t, n) => e >>> n | t << 32 - n, IA = (e, t, n) => e << 32 - n | t >>> n, LA = (e, t, n) => e << 64 - n | t >>> n - 32, CA = (e, t, n) => e >>> n - 32 | t << 64 - n, TA = (e, t) => t, BA = (e, t) => e, _A = (e, t, n) => e << n | t >>> 32 - n, MA = (e, t, n) => t << n | e >>> 32 - n, NA = (e, t, n) => t << n - 32 | e >>> 64 - n, HA = (e, t, n) => e << n - 32 | t >>> 64 - n;
function PA(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const UA = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), OA = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, DA = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), FA = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, jA = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), RA = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, rt = {
  fromBig: Tm,
  split: vA,
  toBig: AA,
  shrSH: EA,
  shrSL: kA,
  rotrSH: $A,
  rotrSL: IA,
  rotrBH: LA,
  rotrBL: CA,
  rotr32H: TA,
  rotr32L: BA,
  rotlSH: _A,
  rotlSL: MA,
  rotlBH: NA,
  rotlBL: HA,
  add: PA,
  add3L: UA,
  add3H: OA,
  add4L: DA,
  add4H: FA,
  add5H: RA,
  add5L: jA
}, [zA, VA] = rt.split([
  "0x428a2f98d728ae22",
  "0x7137449123ef65cd",
  "0xb5c0fbcfec4d3b2f",
  "0xe9b5dba58189dbbc",
  "0x3956c25bf348b538",
  "0x59f111f1b605d019",
  "0x923f82a4af194f9b",
  "0xab1c5ed5da6d8118",
  "0xd807aa98a3030242",
  "0x12835b0145706fbe",
  "0x243185be4ee4b28c",
  "0x550c7dc3d5ffb4e2",
  "0x72be5d74f27b896f",
  "0x80deb1fe3b1696b1",
  "0x9bdc06a725c71235",
  "0xc19bf174cf692694",
  "0xe49b69c19ef14ad2",
  "0xefbe4786384f25e3",
  "0x0fc19dc68b8cd5b5",
  "0x240ca1cc77ac9c65",
  "0x2de92c6f592b0275",
  "0x4a7484aa6ea6e483",
  "0x5cb0a9dcbd41fbd4",
  "0x76f988da831153b5",
  "0x983e5152ee66dfab",
  "0xa831c66d2db43210",
  "0xb00327c898fb213f",
  "0xbf597fc7beef0ee4",
  "0xc6e00bf33da88fc2",
  "0xd5a79147930aa725",
  "0x06ca6351e003826f",
  "0x142929670a0e6e70",
  "0x27b70a8546d22ffc",
  "0x2e1b21385c26c926",
  "0x4d2c6dfc5ac42aed",
  "0x53380d139d95b3df",
  "0x650a73548baf63de",
  "0x766a0abb3c77b2a8",
  "0x81c2c92e47edaee6",
  "0x92722c851482353b",
  "0xa2bfe8a14cf10364",
  "0xa81a664bbc423001",
  "0xc24b8b70d0f89791",
  "0xc76c51a30654be30",
  "0xd192e819d6ef5218",
  "0xd69906245565a910",
  "0xf40e35855771202a",
  "0x106aa07032bbd1b8",
  "0x19a4c116b8d2d0c8",
  "0x1e376c085141ab53",
  "0x2748774cdf8eeb99",
  "0x34b0bcb5e19b48a8",
  "0x391c0cb3c5c95a63",
  "0x4ed8aa4ae3418acb",
  "0x5b9cca4f7763e373",
  "0x682e6ff3d6b2b8a3",
  "0x748f82ee5defb2fc",
  "0x78a5636f43172f60",
  "0x84c87814a1f0ab72",
  "0x8cc702081a6439ec",
  "0x90befffa23631e28",
  "0xa4506cebde82bde9",
  "0xbef9a3f7b2c67915",
  "0xc67178f2e372532b",
  "0xca273eceea26619c",
  "0xd186b8c721c0c207",
  "0xeada7dd6cde0eb1e",
  "0xf57d4f7fee6ed178",
  "0x06f067aa72176fba",
  "0x0a637dc5a2c898a6",
  "0x113f9804bef90dae",
  "0x1b710b35131c471b",
  "0x28db77f523047d84",
  "0x32caab7b40c72493",
  "0x3c9ebe0a15c9bebc",
  "0x431d67c49c100d4c",
  "0x4cc5d4becb3e42b6",
  "0x597f299cfc657e2a",
  "0x5fcb6fab3ad6faec",
  "0x6c44198c4a475817"
].map((e) => BigInt(e))), Ao = new Uint32Array(80), Eo = new Uint32Array(80);
let mu = class extends oh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: f, Fh: u, Fl: g, Gh: y, Gl: S, Hh: x, Hl: I } = this;
    return [t, n, r, s, o, i, a, c, d, f, u, g, y, S, x, I];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c, d, f, u, g, y, S, x, I) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = y | 0, this.Gl = S | 0, this.Hh = x | 0, this.Hl = I | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Ao[A] = t.getUint32(n), Eo[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const k = Ao[A - 15] | 0, _ = Eo[A - 15] | 0, G = rt.rotrSH(k, _, 1) ^ rt.rotrSH(k, _, 8) ^ rt.shrSH(k, _, 7), J = rt.rotrSL(k, _, 1) ^ rt.rotrSL(k, _, 8) ^ rt.shrSL(k, _, 7), q = Ao[A - 2] | 0, j = Eo[A - 2] | 0, m = rt.rotrSH(q, j, 19) ^ rt.rotrBH(q, j, 61) ^ rt.shrSH(q, j, 6), L = rt.rotrSL(q, j, 19) ^ rt.rotrBL(q, j, 61) ^ rt.shrSL(q, j, 6), M = rt.add4L(J, L, Eo[A - 7], Eo[A - 16]), N = rt.add4H(M, G, m, Ao[A - 7], Ao[A - 16]);
      Ao[A] = N | 0, Eo[A] = M | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: f, Eh: u, El: g, Fh: y, Fl: S, Gh: x, Gl: I, Hh: P, Hl: T } = this;
    for (let A = 0; A < 80; A++) {
      const k = rt.rotrSH(u, g, 14) ^ rt.rotrSH(u, g, 18) ^ rt.rotrBH(u, g, 41), _ = rt.rotrSL(u, g, 14) ^ rt.rotrSL(u, g, 18) ^ rt.rotrBL(u, g, 41), G = u & y ^ ~u & x, J = g & S ^ ~g & I, q = rt.add5L(T, _, J, VA[A], Eo[A]), j = rt.add5H(q, P, k, G, zA[A], Ao[A]), m = q | 0, L = rt.rotrSH(r, s, 28) ^ rt.rotrBH(r, s, 34) ^ rt.rotrBH(r, s, 39), M = rt.rotrSL(r, s, 28) ^ rt.rotrBL(r, s, 34) ^ rt.rotrBL(r, s, 39), N = r & o ^ r & a ^ o & a, Z = s & i ^ s & c ^ i & c;
      P = x | 0, T = I | 0, x = y | 0, I = S | 0, y = u | 0, S = g | 0, { h: u, l: g } = rt.add(d | 0, f | 0, j | 0, m | 0), d = a | 0, f = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const z = rt.add3L(m, M, Z);
      r = rt.add3H(z, j, L, N), s = z | 0;
    }
    ({ h: r, l: s } = rt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = rt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = rt.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: f } = rt.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: g } = rt.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: y, l: S } = rt.add(this.Fh | 0, this.Fl | 0, y | 0, S | 0), { h: x, l: I } = rt.add(this.Gh | 0, this.Gl | 0, x | 0, I | 0), { h: P, l: T } = rt.add(this.Hh | 0, this.Hl | 0, P | 0, T | 0), this.set(r, s, o, i, a, c, d, f, u, g, y, S, x, I, P, T);
  }
  roundClean() {
    Ao.fill(0), Eo.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, GA = class extends mu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, KA = class extends mu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, XA = class extends mu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Mi(() => new mu());
Mi(() => new GA());
const YA = Mi(() => new KA());
Mi(() => new XA());
var bt;
(function(e) {
  e.Int = "int", e.UInt = "uint", e.Buffer = "buffer", e.BoolTrue = "true", e.BoolFalse = "false", e.PrincipalStandard = "address", e.PrincipalContract = "contract", e.ResponseOk = "ok", e.ResponseErr = "err", e.OptionalNone = "none", e.OptionalSome = "some", e.List = "list", e.Tuple = "tuple", e.StringASCII = "ascii", e.StringUTF8 = "utf8";
})(bt || (bt = {}));
var An;
(function(e) {
  e[e.int = 0] = "int", e[e.uint = 1] = "uint", e[e.buffer = 2] = "buffer", e[e.true = 3] = "true", e[e.false = 4] = "false", e[e.address = 5] = "address", e[e.contract = 6] = "contract", e[e.ok = 7] = "ok", e[e.err = 8] = "err", e[e.none = 9] = "none", e[e.some = 10] = "some", e[e.list = 11] = "list", e[e.tuple = 12] = "tuple", e[e.ascii = 13] = "ascii", e[e.utf8 = 14] = "utf8";
})(An || (An = {}));
function lh(e) {
  return An[e];
}
const qA = () => ({ type: bt.BoolTrue }), WA = () => ({ type: bt.BoolFalse }), ZA = (e) => {
  if (e.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: bt.Buffer, value: Ue(e) };
}, C0 = BigInt("0xffffffffffffffffffffffffffffffff"), JA = BigInt(0), T0 = BigInt("0x7fffffffffffffffffffffffffffffff"), B0 = BigInt("-170141183460469231731687303715884105728"), QA = (e) => {
  typeof e == "string" && e.toLowerCase().startsWith("0x") && (e = _d(At(e))), wr(e, Uint8Array) && (e = _d(e));
  const t = Jn(e);
  if (t > T0)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${T0}`);
  if (t < B0)
    throw new RangeError(`Cannot construct clarity integer form value less than ${B0}`);
  return { type: bt.Int, value: t };
}, e4 = (e) => {
  const t = Jn(e);
  if (t < JA)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (t > C0)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${C0}`);
  return { type: bt.UInt, value: t };
};
function t4(e) {
  return { type: bt.List, value: e };
}
function Bm() {
  return { type: bt.OptionalNone };
}
function _m(e) {
  return { type: bt.OptionalSome, value: e };
}
var ye;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.Asset = 4] = "Asset", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(ye || (ye = {}));
function n4() {
  return {
    type: ye.Address,
    version: Ai.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function _0(e) {
  if (e && jm(e, Dl))
    throw new Error(`Memo exceeds maximum length of ${Dl} bytes`);
  return { type: ye.MemoString, content: e };
}
function uh(e, t) {
  return {
    type: ye.LengthPrefixedList,
    lengthPrefixBytes: t || 4,
    values: e
  };
}
function ef(e) {
  if (At(e).byteLength != yu)
    throw Error("Invalid signature");
  return {
    type: ye.MessageSignature,
    data: e
  };
}
function r4(e, t, n) {
  return typeof e == "string" && (e = b4(e)), typeof n == "string" && (n = _0(n)), {
    type: ye.Payload,
    payloadType: Tt.TokenTransfer,
    recipient: e,
    amount: Jn(t),
    memo: n ?? _0("")
  };
}
function s4(e, t, n, r) {
  return typeof t == "string" && (t = es(t)), typeof n == "string" && (n = es(n)), {
    type: ye.Payload,
    payloadType: Tt.ContractCall,
    contractAddress: typeof e == "string" ? Go(e) : e,
    contractName: t,
    functionName: n,
    functionArgs: r
  };
}
function o4(e) {
  return es(e, 4, 1e5);
}
function M0(e, t, n) {
  return typeof e == "string" && (e = es(e)), typeof t == "string" && (t = o4(t)), typeof n == "number" ? {
    type: ye.Payload,
    payloadType: Tt.VersionedSmartContract,
    clarityVersion: n,
    contractName: e,
    codeBody: t
  } : {
    type: ye.Payload,
    payloadType: Tt.SmartContract,
    contractName: e,
    codeBody: t
  };
}
function i4() {
  return { type: ye.Payload, payloadType: Tt.PoisonMicroblock };
}
function N0(e, t) {
  if (e.byteLength != li)
    throw Error(`Coinbase buffer size must be ${li} bytes`);
  return t != null ? {
    type: ye.Payload,
    payloadType: Tt.CoinbaseToAltRecipient,
    coinbaseBytes: e,
    recipient: t
  } : {
    type: ye.Payload,
    payloadType: Tt.Coinbase,
    coinbaseBytes: e
  };
}
function a4(e, t, n) {
  if (e.byteLength != li)
    throw Error(`Coinbase buffer size must be ${li} bytes`);
  if (n.byteLength != Xd)
    throw Error(`VRF proof buffer size must be ${Xd} bytes`);
  return {
    type: ye.Payload,
    payloadType: Tt.NakamotoCoinbase,
    coinbaseBytes: e,
    recipient: t.type === bt.OptionalSome ? t.value : void 0,
    vrfProof: n
  };
}
function c4(e, t, n, r, s, o, i) {
  return {
    type: ye.Payload,
    payloadType: Tt.TenureChange,
    tenureHash: e,
    previousTenureHash: t,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function es(e, t, n) {
  const r = t || 1, s = n || G3;
  if (jm(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: ye.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function l4(e, t, n) {
  return {
    type: ye.Asset,
    address: Go(e),
    contractName: es(t),
    assetName: es(n)
  };
}
function Go(e) {
  const t = _i.c32addressDecode(e);
  return {
    type: ye.Address,
    version: t[0],
    hash160: t[1]
  };
}
function u4(e, t) {
  const n = Go(e), r = es(t);
  return {
    type: ye.Principal,
    prefix: sr.Contract,
    address: n,
    contractName: r
  };
}
function d4(e) {
  const t = Go(e);
  return {
    type: ye.Principal,
    prefix: sr.Standard,
    address: t
  };
}
function ra(e, t) {
  return {
    pubKeyEncoding: e,
    type: ye.TransactionAuthField,
    contents: t
  };
}
function Os(e) {
  switch (e.type) {
    case ye.Address:
      return kc(e);
    case ye.Principal:
      return Mm(e);
    case ye.LengthPrefixedString:
      return va(e);
    case ye.MemoString:
      return h4(e);
    case ye.Asset:
      return Hm(e);
    case ye.PostCondition:
      return Um(e);
    case ye.PublicKey:
      return rf(e);
    case ye.LengthPrefixedList:
      return dh(e);
    case ye.Payload:
      return Om(e);
    case ye.TransactionAuthField:
      return m4(e);
    case ye.MessageSignature:
      return fh(e);
  }
}
function kc(e) {
  const t = [];
  return t.push(At(xc(e.version, 1))), t.push(At(e.hash160)), wn(t);
}
function Sa(e) {
  const t = wr(e, Kt) ? e : new Kt(e), n = su(Ue(t.readBytes(1))), r = Ue(t.readBytes(20));
  return { type: ye.Address, version: n, hash160: r };
}
function Mm(e) {
  const t = [];
  return t.push(e.prefix), (e.prefix === sr.Standard || e.prefix === sr.Contract) && t.push(kc(e.address)), e.prefix === sr.Contract && t.push(va(e.contractName)), wn(t);
}
function f4(e) {
  const t = wr(e, Kt) ? e : new Kt(e), n = t.readUInt8Enum(sr, (o) => {
    throw new tr(`Unexpected Principal payload type: ${o}`);
  });
  if (n === sr.Origin)
    return { type: ye.Principal, prefix: n };
  const r = Sa(t);
  if (n === sr.Standard)
    return { type: ye.Principal, prefix: n, address: r };
  const s = Fr(t);
  return {
    type: ye.Principal,
    prefix: n,
    address: r,
    contractName: s
  };
}
function va(e) {
  const t = [], n = Ci(e.content), r = n.byteLength;
  return t.push(At(xc(r, e.lengthPrefixBytes))), t.push(n), wn(t);
}
function Fr(e, t, n) {
  t = t || 1;
  const r = wr(e, Kt) ? e : new Kt(e), s = su(Ue(r.readBytes(t))), o = Sc(r.readBytes(s));
  return es(o, t, n ?? 128);
}
function h4(e) {
  const t = [], n = Ci(e.content), r = j4(Ue(n), Dl * 2);
  return t.push(At(r)), wn(t);
}
function Nm(e) {
  const t = wr(e, Kt) ? e : new Kt(e);
  let n = Sc(t.readBytes(Dl));
  return n = n.replace(/\u0000*$/, ""), { type: ye.MemoString, content: n };
}
function Hm(e) {
  const t = [];
  return t.push(kc(e.address)), t.push(va(e.contractName)), t.push(va(e.assetName)), wn(t);
}
function tf(e) {
  const t = wr(e, Kt) ? e : new Kt(e);
  return {
    type: ye.Asset,
    address: Sa(t),
    contractName: Fr(t),
    assetName: Fr(t)
  };
}
function dh(e) {
  const t = e.values, n = [];
  n.push(At(xc(t.length, e.lengthPrefixBytes)));
  for (const r of t)
    n.push(Os(r));
  return wn(n);
}
function Pm(e, t, n) {
  const r = wr(e, Kt) ? e : new Kt(e), s = su(Ue(r.readBytes(4))), o = [];
  for (let i = 0; i < s; i++)
    switch (t) {
      case ye.Address:
        o.push(Sa(r));
        break;
      case ye.LengthPrefixedString:
        o.push(Fr(r));
        break;
      case ye.MemoString:
        o.push(Nm(r));
        break;
      case ye.Asset:
        o.push(tf(r));
        break;
      case ye.PostCondition:
        o.push(g4(r));
        break;
      case ye.PublicKey:
        o.push(sf(r));
        break;
      case ye.TransactionAuthField:
        o.push(w4(r));
        break;
    }
  return uh(o, n);
}
function p4(e) {
  return Ue(Um(e));
}
function Um(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(Mm(e.principal)), (e.conditionType === Qt.Fungible || e.conditionType === Qt.NonFungible) && t.push(Hm(e.asset)), e.conditionType === Qt.NonFungible && t.push(Ss(e.assetName)), t.push(e.conditionCode), e.conditionType === Qt.STX || e.conditionType === Qt.Fungible || e.conditionType === Qt.Staking) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new na("The post-condition amount may not be larger than 8 bytes");
    t.push(zo(e.amount, 8));
  }
  return wn(t);
}
function g4(e) {
  const t = wr(e, Kt) ? e : new Kt(e), n = t.readUInt8Enum(Qt, (a) => {
    throw new tr(`Could not read ${a} as PostConditionType`);
  }), r = f4(t);
  let s, o, i;
  switch (n) {
    case Qt.STX:
      return s = t.readUInt8Enum(nc, (c) => {
        throw new tr(`Could not read ${c} as FungibleConditionCode`);
      }), i = BigInt(`0x${Ue(t.readBytes(8))}`), {
        type: ye.PostCondition,
        conditionType: Qt.STX,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case Qt.Fungible:
      return o = tf(t), s = t.readUInt8Enum(nc, (c) => {
        throw new tr(`Could not read ${c} as FungibleConditionCode`);
      }), i = BigInt(`0x${Ue(t.readBytes(8))}`), {
        type: ye.PostCondition,
        conditionType: Qt.Fungible,
        principal: r,
        conditionCode: s,
        amount: i,
        asset: o
      };
    case Qt.NonFungible:
      o = tf(t);
      const a = ms(t);
      return s = t.readUInt8Enum(qd, (c) => {
        throw new tr(`Could not read ${c} as FungibleConditionCode`);
      }), {
        type: ye.PostCondition,
        conditionType: Qt.NonFungible,
        principal: r,
        conditionCode: s,
        asset: o,
        assetName: a
      };
    case Qt.Staking:
      return s = t.readUInt8Enum(nc, (c) => {
        throw new tr(`Could not read ${c} as FungibleConditionCode`);
      }), i = BigInt(`0x${Ue(t.readBytes(8))}`), {
        type: ye.PostCondition,
        conditionType: Qt.Staking,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case Qt.PoX: {
      const c = t.readUInt8Enum(Wd, (d) => {
        throw new tr(`Could not read ${d} as PoxConditionCode`);
      });
      return {
        type: ye.PostCondition,
        conditionType: Qt.PoX,
        principal: r,
        conditionCode: c
      };
    }
  }
}
function Om(e) {
  const t = [];
  switch (t.push(e.payloadType), e.payloadType) {
    case Tt.TokenTransfer:
      t.push(Ss(e.recipient)), t.push(zo(e.amount, 8)), t.push(Os(e.memo));
      break;
    case Tt.ContractCall:
      t.push(Os(e.contractAddress)), t.push(Os(e.contractName)), t.push(Os(e.functionName));
      const n = new Uint8Array(4);
      hi(n, e.functionArgs.length, 0), t.push(n), e.functionArgs.forEach((r) => {
        t.push(Ss(r));
      });
      break;
    case Tt.SmartContract:
      t.push(Os(e.contractName)), t.push(Os(e.codeBody));
      break;
    case Tt.VersionedSmartContract:
      t.push(e.clarityVersion), t.push(Os(e.contractName)), t.push(Os(e.codeBody));
      break;
    case Tt.PoisonMicroblock:
      break;
    case Tt.Coinbase:
      t.push(e.coinbaseBytes);
      break;
    case Tt.CoinbaseToAltRecipient:
      t.push(e.coinbaseBytes), t.push(Ss(e.recipient));
      break;
    case Tt.NakamotoCoinbase:
      t.push(e.coinbaseBytes), t.push(Ss(e.recipient ? _m(e.recipient) : Bm())), t.push(e.vrfProof);
      break;
    case Tt.TenureChange:
      t.push(At(e.tenureHash)), t.push(At(e.previousTenureHash)), t.push(At(e.burnViewHash)), t.push(At(e.previousTenureEnd)), t.push(hi(new Uint8Array(4), e.previousTenureBlocks)), t.push(N2(new Uint8Array(1), e.cause)), t.push(At(e.publicKeyHash));
      break;
  }
  return wn(t);
}
function y4(e) {
  const t = wr(e, Kt) ? e : new Kt(e);
  switch (t.readUInt8Enum(Tt, (r) => {
    throw new Error(`Cannot recognize PayloadType: ${r}`);
  })) {
    case Tt.TokenTransfer:
      const r = ms(t), s = Jn(t.readBytes(8)), o = Nm(t);
      return r4(r, s, o);
    case Tt.ContractCall:
      const i = Sa(t), a = Fr(t), c = Fr(t), d = [], f = t.readUInt32BE();
      for (let k = 0; k < f; k++) {
        const _ = ms(t);
        d.push(_);
      }
      return s4(i, a, c, d);
    case Tt.SmartContract:
      const u = Fr(t), g = Fr(t, 4, 1e5);
      return M0(u, g);
    case Tt.VersionedSmartContract: {
      const k = t.readUInt8Enum(Yd, (J) => {
        throw new Error(`Cannot recognize ClarityVersion: ${J}`);
      }), _ = Fr(t), G = Fr(t, 4, nA);
      return M0(_, G, k);
    }
    case Tt.PoisonMicroblock:
      return i4();
    case Tt.Coinbase: {
      const k = t.readBytes(li);
      return N0(k);
    }
    case Tt.CoinbaseToAltRecipient: {
      const k = t.readBytes(li), _ = ms(t);
      return N0(k, _);
    }
    case Tt.NakamotoCoinbase: {
      const k = t.readBytes(li), _ = ms(t), G = t.readBytes(Xd);
      return a4(k, _, G);
    }
    case Tt.TenureChange:
      const y = Ue(t.readBytes(20)), S = Ue(t.readBytes(20)), x = Ue(t.readBytes(20)), I = Ue(t.readBytes(32)), P = t.readUInt32BE(), T = t.readUInt8Enum(Zd, (k) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${k}`);
      }), A = Ue(t.readBytes(20));
      return c4(y, S, x, I, P, T, A);
  }
}
function nf(e) {
  const t = wr(e, Kt) ? e : new Kt(e);
  return ef(Ue(t.readBytes(yu)));
}
function w4(e) {
  const t = wr(e, Kt) ? e : new Kt(e), n = t.readUInt8Enum(qr, (r) => {
    throw new tr(`Could not read ${r} as AuthFieldType`);
  });
  switch (n) {
    case qr.PublicKeyCompressed:
      return ra(rn.Compressed, sf(t));
    case qr.PublicKeyUncompressed:
      return ra(rn.Uncompressed, Ba(J4(sf(t).data)));
    case qr.SignatureCompressed:
      return ra(rn.Compressed, nf(t));
    case qr.SignatureUncompressed:
      return ra(rn.Uncompressed, nf(t));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(n)}`);
  }
}
function fh(e) {
  return At(e.data);
}
function m4(e) {
  const t = [];
  switch (e.contents.type) {
    case ye.PublicKey:
      t.push(e.pubKeyEncoding === rn.Compressed ? qr.PublicKeyCompressed : qr.PublicKeyUncompressed), t.push(At(Z4(e.contents.data)));
      break;
    case ye.MessageSignature:
      t.push(e.pubKeyEncoding === rn.Compressed ? qr.SignatureCompressed : qr.SignatureUncompressed), t.push(fh(e.contents));
      break;
  }
  return wn(t);
}
function rf(e) {
  return e.data.slice();
}
function sf(e) {
  const t = wr(e, Kt) ? e : new Kt(e), n = t.readUInt8(), r = n === 4 ? Y3 : X3;
  return Ba(wn([n, t.readBytes(r)]));
}
function hh(e, t, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((t === jt.P2PKH || t === jt.P2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((t === jt.P2WPKH || t === jt.P2WSH || t === jt.P2WSHNonSequential) && !r.map((s) => s.data).every(_a))
    throw Error("Public keys must be compressed for segwit");
  switch (t) {
    case jt.P2PKH:
      return Jc(e, R4(r[0].data));
    case jt.P2WPKH:
      return Jc(e, z4(r[0].data));
    case jt.P2SH:
    case jt.P2SHNonSequential:
      return Jc(e, V4(n, r.map(rf)));
    case jt.P2WSH:
    case jt.P2WSHNonSequential:
      return Jc(e, G4(n, r.map(rf)));
  }
}
function Jc(e, t) {
  return { type: ye.Address, version: e, hash160: t };
}
function ph(e) {
  return _i.c32address(e.version, e.hash160);
}
function H0(e) {
  const [t, n, r] = e.split(/\.|::/);
  return l4(t, n, r);
}
function Ra(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return u4(t, n);
  } else
    return d4(e);
}
function b4(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return v4(t, n);
  } else
    return x4(e);
}
function x4(e) {
  const t = Go(e);
  return { type: bt.PrincipalStandard, value: ph(t) };
}
function S4(e) {
  return { type: bt.PrincipalStandard, value: ph(e) };
}
function v4(e, t) {
  const n = Go(e), r = es(t);
  return Dm(n, r);
}
function Dm(e, t) {
  if (Ci(t.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return {
    type: bt.PrincipalContract,
    value: `${ph(e)}.${t.content}`
  };
}
function A4(e) {
  return { type: bt.ResponseErr, value: e };
}
function E4(e) {
  return { type: bt.ResponseOk, value: e };
}
const k4 = (e) => ({ type: bt.StringASCII, value: e }), $4 = (e) => ({ type: bt.StringUTF8, value: e });
function I4(e) {
  for (const t in e)
    if (!K4(t))
      throw new Error(`"${t}" is not a valid Clarity name`);
  return { type: bt.Tuple, value: e };
}
function ms(e) {
  let t;
  if (typeof e == "string") {
    const r = e.slice(0, 2).toLowerCase() === "0x";
    t = new Kt(At(r ? e.slice(2) : e));
  } else e instanceof Uint8Array ? t = new Kt(e) : t = e;
  switch (t.readUInt8Enum(An, (r) => {
    throw new tr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case An.int:
      return QA(_d(t.readBytes(16)));
    case An.uint:
      return e4(t.readBytes(16));
    case An.buffer:
      const r = t.readUInt32BE();
      return ZA(t.readBytes(r));
    case An.true:
      return qA();
    case An.false:
      return WA();
    case An.address:
      const s = Sa(t);
      return S4(s);
    case An.contract:
      const o = Sa(t), i = Fr(t);
      return Dm(o, i);
    case An.ok:
      return E4(ms(t));
    case An.err:
      return A4(ms(t));
    case An.none:
      return Bm();
    case An.some:
      return _m(ms(t));
    case An.list:
      const a = t.readUInt32BE(), c = [];
      for (let x = 0; x < a; x++)
        c.push(ms(t));
      return t4(c);
    case An.tuple:
      const d = t.readUInt32BE(), f = {};
      for (let x = 0; x < d; x++) {
        const I = Fr(t).content;
        if (I === void 0)
          throw new tr('"content" is undefined');
        f[I] = ms(t);
      }
      return I4(f);
    case An.ascii:
      const u = t.readUInt32BE(), g = $2(t.readBytes(u));
      return k4(g);
    case An.utf8:
      const y = t.readUInt32BE(), S = Sc(t.readBytes(y));
      return $4(S);
    default:
      throw new tr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
function ks(e, t) {
  return wn([lh(e), t]);
}
function L4(e) {
  return new Uint8Array([lh(e.type)]);
}
function C4(e) {
  return e.type === bt.OptionalNone ? new Uint8Array([lh(e.type)]) : ks(e.type, Ss(e.value));
}
function T4(e) {
  const t = new Uint8Array(4);
  return hi(t, Math.ceil(e.value.length / 2), 0), ks(e.type, As(t, At(e.value)));
}
function B4(e) {
  const t = Ff(S2(BigInt(e.value), BigInt(K3)), vm);
  return ks(e.type, t);
}
function _4(e) {
  const t = Ff(BigInt(e.value), vm);
  return ks(e.type, t);
}
function M4(e) {
  return ks(e.type, kc(Go(e.value)));
}
function N4(e) {
  const [t, n] = X4(e.value);
  return ks(e.type, As(kc(Go(t)), va(es(n))));
}
function H4(e) {
  return ks(e.type, Ss(e.value));
}
function P4(e) {
  const t = [], n = new Uint8Array(4);
  hi(n, e.value.length, 0), t.push(n);
  for (const r of e.value) {
    const s = Ss(r);
    t.push(s);
  }
  return ks(e.type, wn(t));
}
function U4(e) {
  const t = [], n = new Uint8Array(4);
  hi(n, Object.keys(e.value).length, 0), t.push(n);
  const r = Object.keys(e.value).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = es(s);
    t.push(va(o));
    const i = Ss(e.value[s]);
    t.push(i);
  }
  return ks(e.type, wn(t));
}
function Fm(e, t) {
  const n = [], r = t == "ascii" ? k2(e.value) : Ci(e.value), s = new Uint8Array(4);
  return hi(s, r.length, 0), n.push(s), n.push(r), ks(e.type, wn(n));
}
function O4(e) {
  return Fm(e, "ascii");
}
function D4(e) {
  return Fm(e, "utf8");
}
function P0(e) {
  return Ue(Ss(e));
}
function Ss(e) {
  switch (e.type) {
    case bt.BoolTrue:
    case bt.BoolFalse:
      return L4(e);
    case bt.OptionalNone:
    case bt.OptionalSome:
      return C4(e);
    case bt.Buffer:
      return T4(e);
    case bt.UInt:
      return _4(e);
    case bt.Int:
      return B4(e);
    case bt.PrincipalStandard:
      return M4(e);
    case bt.PrincipalContract:
      return N4(e);
    case bt.ResponseOk:
    case bt.ResponseErr:
      return H4(e);
    case bt.List:
      return P4(e);
    case bt.Tuple:
      return U4(e);
    case bt.StringASCII:
      return O4(e);
    case bt.StringUTF8:
      return D4(e);
    default:
      throw new na("Unable to serialize. Invalid Clarity Value.");
  }
}
const F4 = (e) => e.length % 2 ? `0${e}` : e, j4 = (e, t) => e.padEnd(t, "0"), jm = (e, t) => e ? Ci(e).length > t : !1;
function of(e) {
  return mm(e);
}
const cc = (e) => SA(ih(e)), gh = (e) => Ue(YA(e)), R4 = (e) => Ue(cc(e)), z4 = (e) => {
  const t = cc(e), n = As(new Uint8Array([0]), new Uint8Array([t.length]), t), r = cc(n);
  return Ue(r);
}, V4 = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + t.length), n.push(174);
  const r = wn(n), s = cc(r);
  return Ue(s);
}, G4 = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((c) => {
    n.push(c.length), n.push(c);
  }), n.push(80 + t.length), n.push(174);
  const r = wn(n), s = ih(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = wn(o), a = cc(i);
  return Ue(a);
};
function K4(e) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(e) && e.length < 128;
}
function X4(e) {
  const [t, n] = e.split(".");
  if (!t || !n)
    throw new Error(`Invalid contract identifier: ${e}`);
  return [t, n];
}
hn.hmacSha256Sync = (e, ...t) => {
  const n = $m.create(ih, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function Ba(e) {
  return e = typeof e == "string" ? At(e) : e, {
    type: ye.PublicKey,
    data: e
  };
}
function Y4(e, t, n = rn.Compressed) {
  const r = T2(t), s = new Cr(Up(r.r), Up(r.s)), o = ut.fromSignature(e, s, r.recoveryId), i = n === rn.Compressed;
  return o.toHex(i);
}
function q4(e) {
  return typeof e == "string" ? e : Ue(e);
}
const yh = q4;
function Rm(e) {
  return (typeof e == "string" ? e.length / 2 : e.byteLength) === C2;
}
function _a(e) {
  return !yh(e).startsWith("04");
}
function W4(e) {
  e = jf(e);
  const t = Rm(e);
  return Ue(vc(e.slice(0, 32), t));
}
function Z4(e) {
  return ut.fromHex(yh(e)).toHex(!0);
}
function J4(e) {
  return ut.fromHex(yh(e)).toHex(!1);
}
function Q4(e, t) {
  e = jf(e);
  const [n, r] = iu(t, e.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  return xc(r, 1) + Cr.fromHex(n).toCompactHex();
}
function wh() {
  return {
    type: ye.MessageSignature,
    data: Ue(new Uint8Array(yu))
  };
}
function zm(e, t, n, r) {
  const s = hh(0, e, 1, [Ba(t)]).hash160, o = _a(t) ? rn.Compressed : rn.Uncompressed;
  return {
    hashMode: e,
    signer: s,
    nonce: Jn(n),
    fee: Jn(r),
    keyEncoding: o,
    signature: wh()
  };
}
function lc(e) {
  return "signature" in e;
}
function U0(e) {
  return e === jt.P2SH || e === jt.P2WSH;
}
function eE(e) {
  return e === jt.P2SHNonSequential || e === jt.P2WSHNonSequential;
}
function O0(e) {
  const t = of(e);
  return t.nonce = 0, t.fee = 0, lc(t) ? t.signature = wh() : t.fields = [], {
    ...t,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function tE(e) {
  const t = [
    e.hashMode,
    At(e.signer),
    zo(e.nonce, 8),
    zo(e.fee, 8),
    e.keyEncoding,
    fh(e.signature)
  ];
  return wn(t);
}
function nE(e) {
  const t = [
    e.hashMode,
    At(e.signer),
    zo(e.nonce, 8),
    zo(e.fee, 8)
  ], n = uh(e.fields);
  t.push(dh(n));
  const r = new Uint8Array(2);
  return _2(r, e.signaturesRequired, 0), t.push(r), wn(t);
}
function rE(e, t) {
  const n = Ue(t.readBytes(20)), r = BigInt(`0x${Ue(t.readBytes(8))}`), s = BigInt(`0x${Ue(t.readBytes(8))}`), o = t.readUInt8Enum(rn, (a) => {
    throw new tr(`Could not parse ${a} as PubKeyEncoding`);
  });
  if (e === jt.P2WPKH && o != rn.Compressed)
    throw new tr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = nf(t);
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function sE(e, t) {
  const n = Ue(t.readBytes(20)), r = BigInt("0x" + Ue(t.readBytes(8))), s = BigInt("0x" + Ue(t.readBytes(8))), o = Pm(t, ye.TransactionAuthField).values;
  let i = !1, a = 0;
  for (const d of o)
    switch (d.contents.type) {
      case ye.PublicKey:
        _a(d.contents.data) || (i = !0);
        break;
      case ye.MessageSignature:
        if (d.pubKeyEncoding === rn.Uncompressed && (i = !0), a += 1, a === 65536)
          throw new si("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const c = t.readUInt16BE();
  if (i && (e === jt.P2WSH || e === jt.P2WSHNonSequential))
    throw new si("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: c
  };
}
function Qu(e) {
  return lc(e) ? tE(e) : nE(e);
}
function ed(e) {
  const t = e.readUInt8Enum(jt, (n) => {
    throw new tr(`Could not parse ${n} as AddressHashMode`);
  });
  return t === jt.P2PKH || t === jt.P2WPKH ? rE(t, e) : sE(t, e);
}
function Vm(e, t, n, r) {
  const o = e + Ue(new Uint8Array([t])) + Ue(zo(n, 8)) + Ue(zo(r, 8));
  if (At(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return gh(At(o));
}
function Gm(e, t, n) {
  const r = 33 + yu, s = _a(t.data) ? rn.Compressed : rn.Uncompressed, o = e + F4(s.toString(16)) + n, i = At(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return gh(i);
}
function oE(e, t, n, r, s) {
  const o = Vm(e, t, n, r), i = Q4(s, o), a = Ba(W4(s)), c = Gm(o, a, i);
  return {
    nextSig: i,
    nextSigHash: c
  };
}
function Km(e, t, n, r, s, o) {
  const i = Vm(e, t, n, r), a = Ba(Y4(i, o, s)), c = Gm(i, a, o);
  return {
    pubKey: a,
    nextSigHash: c
  };
}
function iE() {
  const e = zm(jt.P2PKH, "", 0, 0);
  return e.signer = n4().hash160, e.keyEncoding = rn.Compressed, e.signature = wh(), e;
}
function D0(e, t, n) {
  return lc(e) ? aE(e, t, n) : cE(e, t, n);
}
function aE(e, t, n) {
  const { pubKey: r, nextSigHash: s } = Km(t, n, e.fee, e.nonce, e.keyEncoding, e.signature.data), o = hh(0, e.hashMode, 1, [r]).hash160;
  if (o !== e.signer)
    throw new si(`Signer hash does not equal hash of public key(s): ${o} != ${e.signer}`);
  return s;
}
function cE(e, t, n) {
  const r = [];
  let s = t, o = !1, i = 0;
  for (const c of e.fields)
    switch (c.contents.type) {
      case ye.PublicKey:
        _a(c.contents.data) || (o = !0), r.push(c.contents);
        break;
      case ye.MessageSignature:
        c.pubKeyEncoding === rn.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: f } = Km(s, n, e.fee, e.nonce, c.pubKeyEncoding, c.contents.data);
        if (U0(e.hashMode) && (s = f), r.push(d), i += 1, i === 65536)
          throw new si("Too many signatures");
        break;
    }
  if (U0(e.hashMode) && i !== e.signaturesRequired || eE(e.hashMode) && i < e.signaturesRequired)
    throw new si("Incorrect number of signatures");
  if (o && (e.hashMode === jt.P2WSH || e.hashMode === jt.P2WSHNonSequential))
    throw new si("Uncompressed keys are not allowed in this hash mode");
  const a = hh(0, e.hashMode, e.signaturesRequired, r).hash160;
  if (a !== e.signer)
    throw new si(`Signer hash does not equal hash of public key(s): ${a} != ${e.signer}`);
  return s;
}
function Xm(e) {
  return {
    authType: dn.Standard,
    spendingCondition: e
  };
}
function Ym(e, t) {
  return {
    authType: dn.Sponsored,
    spendingCondition: e,
    sponsorSpendingCondition: t || zm(jt.P2PKH, "0".repeat(66), 0, 0)
  };
}
function F0(e) {
  if (e.spendingCondition)
    switch (e.authType) {
      case dn.Standard:
        return Xm(O0(e.spendingCondition));
      case dn.Sponsored:
        return Ym(O0(e.spendingCondition), iE());
      default:
        throw new jl("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function lE(e, t) {
  switch (e.authType) {
    case dn.Standard:
      return D0(e.spendingCondition, t, dn.Standard);
    case dn.Sponsored:
      return D0(e.spendingCondition, t, dn.Standard);
    default:
      throw new jl("Invalid origin auth type");
  }
}
function uE(e, t) {
  switch (e.authType) {
    case dn.Standard:
      const n = {
        ...e.spendingCondition,
        fee: Jn(t)
      };
      return { ...e, spendingCondition: n };
    case dn.Sponsored:
      const r = {
        ...e.sponsorSpendingCondition,
        fee: Jn(t)
      };
      return { ...e, sponsorSpendingCondition: r };
  }
}
function dE(e, t) {
  const n = {
    ...e.spendingCondition,
    nonce: Jn(t)
  };
  return {
    ...e,
    spendingCondition: n
  };
}
function fE(e, t) {
  const n = {
    ...e.sponsorSpendingCondition,
    nonce: Jn(t)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function hE(e, t) {
  const n = {
    ...t,
    nonce: Jn(t.nonce),
    fee: Jn(t.fee)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function pE(e) {
  const t = [];
  switch (t.push(e.authType), e.authType) {
    case dn.Standard:
      t.push(Qu(e.spendingCondition));
      break;
    case dn.Sponsored:
      t.push(Qu(e.spendingCondition)), t.push(Qu(e.sponsorSpendingCondition));
      break;
  }
  return wn(t);
}
function gE(e) {
  const t = e.readUInt8Enum(dn, (r) => {
    throw new tr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (t) {
    case dn.Standard:
      return n = ed(e), Xm(n);
    case dn.Sponsored:
      n = ed(e);
      const r = ed(e);
      return Ym(n, r);
  }
}
class yE {
  constructor({ auth: t, payload: n, postConditions: r = uh([]), postConditionMode: s = Fl.Deny, transactionVersion: o, chainId: i, network: a = "mainnet" }) {
    a = z3(a), this.transactionVersion = o ?? a.transactionVersion, this.chainId = i ?? a.chainId, this.auth = t, "amount" in n ? this.payload = {
      ...n,
      amount: Jn(n.amount)
    } : this.payload = n, this.postConditionMode = s, this.postConditions = r, this.anchorMode = Ar.Any;
  }
  signBegin() {
    const t = of(this);
    return t.auth = F0(t.auth), t.txid();
  }
  verifyBegin() {
    const t = of(this);
    return t.auth = F0(t.auth), t.txid();
  }
  verifyOrigin() {
    return lE(this.auth, this.verifyBegin());
  }
  signNextOrigin(t, n) {
    if (this.auth.spendingCondition === void 0)
      throw new Error('"auth.spendingCondition" is undefined');
    if (this.auth.authType === void 0)
      throw new Error('"auth.authType" is undefined');
    return this.signAndAppend(this.auth.spendingCondition, t, dn.Standard, n);
  }
  signNextSponsor(t, n) {
    if (this.auth.authType === dn.Sponsored)
      return this.signAndAppend(this.auth.sponsorSpendingCondition, t, dn.Sponsored, n);
    throw new Error('"auth.sponsorSpendingCondition" is undefined');
  }
  appendPubkey(t) {
    const n = typeof t == "object" && "type" in t ? t : Ba(t), r = this.auth.spendingCondition;
    if (r && !lc(r)) {
      const s = _a(n.data);
      r.fields.push(ra(s ? rn.Compressed : rn.Uncompressed, n));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(t, n, r, s) {
    const { nextSig: o, nextSigHash: i } = oE(n, r, t.fee, t.nonce, s);
    if (lc(t))
      t.signature = ef(o);
    else {
      const a = Rm(s);
      t.fields.push(ra(a ? rn.Compressed : rn.Uncompressed, ef(o)));
    }
    return i;
  }
  txid() {
    const t = this.serializeBytes();
    return gh(t);
  }
  setSponsor(t) {
    if (this.auth.authType != dn.Sponsored)
      throw new jl("Cannot sponsor sign a non-sponsored transaction");
    this.auth = hE(this.auth, t);
  }
  setFee(t) {
    this.auth = uE(this.auth, t);
  }
  setNonce(t) {
    this.auth = dE(this.auth, t);
  }
  setSponsorNonce(t) {
    if (this.auth.authType != dn.Sponsored)
      throw new jl("Cannot sponsor sign a non-sponsored transaction");
    this.auth = fE(this.auth, t);
  }
  serialize() {
    return Ue(this.serializeBytes());
  }
  serializeBytes() {
    if (this.transactionVersion === void 0)
      throw new na('"transactionVersion" is undefined');
    if (this.chainId === void 0)
      throw new na('"chainId" is undefined');
    if (this.auth === void 0)
      throw new na('"auth" is undefined');
    if (this.payload === void 0)
      throw new na('"payload" is undefined');
    const t = [];
    t.push(this.transactionVersion);
    const n = new Uint8Array(4);
    return hi(n, this.chainId, 0), t.push(n), t.push(pE(this.auth)), t.push(this.anchorMode), t.push(this.postConditionMode), t.push(dh(this.postConditions)), t.push(Om(this.payload)), wn(t);
  }
}
function wE(e) {
  const t = wr(e, Kt) ? e : new Kt(e), n = t.readUInt8Enum(vi, (f) => {
    throw new Error(`Could not parse ${f} as TransactionVersion`);
  }), r = t.readUInt32BE(), s = gE(t), o = t.readUInt8Enum(Ar, (f) => {
    throw new Error(`Could not parse ${f} as AnchorMode`);
  }), i = t.readUInt8Enum(Fl, (f) => {
    throw new Error(`Could not parse ${f} as PostConditionMode`);
  }), a = Pm(t, ye.PostCondition), c = y4(t), d = new yE({
    transactionVersion: n,
    chainId: r,
    auth: s,
    payload: c,
    postConditions: a,
    postConditionMode: i
  });
  return d.anchorMode = o, d;
}
const j0 = BigInt("18446744073709551615");
function td(e) {
  const t = Jn(e);
  if (t < 0n || t > j0)
    throw new RangeError(`Post-condition amount must be between 0 and ${j0} (u64 max), received: ${t}`);
  return t;
}
var af;
(function(e) {
  e[e.eq = 1] = "eq", e[e.gt = 2] = "gt", e[e.lt = 4] = "lt", e[e.gte = 3] = "gte", e[e.lte = 5] = "lte", e[e.sent = 16] = "sent", e[e["not-sent"] = 17] = "not-sent", e[e["maybe-sent"] = 18] = "maybe-sent";
})(af || (af = {}));
var cf;
(function(e) {
  e[e["will-not-perform"] = 48] = "will-not-perform", e[e["may-perform"] = 49] = "may-perform", e[e["will-perform"] = 50] = "will-perform";
})(cf || (cf = {}));
function mE(e) {
  switch (e.type) {
    case "stx-postcondition":
      return {
        type: ye.PostCondition,
        conditionType: Qt.STX,
        principal: e.address === "origin" ? { type: ye.Principal, prefix: sr.Origin } : Ra(e.address),
        conditionCode: Qc(e.condition),
        amount: td(e.amount)
      };
    case "ft-postcondition":
      return {
        type: ye.PostCondition,
        conditionType: Qt.Fungible,
        principal: e.address === "origin" ? { type: ye.Principal, prefix: sr.Origin } : Ra(e.address),
        conditionCode: Qc(e.condition),
        amount: td(e.amount),
        asset: H0(e.asset)
      };
    case "nft-postcondition":
      return {
        type: ye.PostCondition,
        conditionType: Qt.NonFungible,
        principal: e.address === "origin" ? { type: ye.Principal, prefix: sr.Origin } : Ra(e.address),
        conditionCode: Qc(e.condition),
        asset: H0(e.asset),
        assetName: e.assetId
      };
    case "staking-postcondition":
      return {
        type: ye.PostCondition,
        conditionType: Qt.Staking,
        principal: e.address === "origin" ? { type: ye.Principal, prefix: sr.Origin } : Ra(e.address),
        conditionCode: Qc(e.condition),
        amount: td(e.amount)
      };
    case "pox-postcondition":
      return {
        type: ye.PostCondition,
        conditionType: Qt.PoX,
        principal: e.address === "origin" ? { type: ye.Principal, prefix: sr.Origin } : Ra(e.address),
        conditionCode: bE(e.condition)
      };
    default:
      throw new Error("Invalid post condition type");
  }
}
function Qc(e) {
  return af[e];
}
function bE(e) {
  return cf[e];
}
function qm(e) {
  const t = mE(e);
  return p4(t);
}
function xE(e, t, n) {
  return bh(Wm(e), n);
}
function Wm(e, t) {
  let n = e;
  if (typeof n == "number") {
    if (!Number.isInteger(n))
      throw new RangeError("Invalid value. Values of type 'number' must be an integer.");
    if (n > Number.MAX_SAFE_INTEGER)
      throw new RangeError(`Invalid value. Values of type 'number' must be less than or equal to ${Number.MAX_SAFE_INTEGER}. For larger values, try using a BigInt instead.`);
    return BigInt(n);
  }
  if (typeof n == "string")
    if (n.toLowerCase().startsWith("0x")) {
      let r = n.slice(2);
      r = r.padStart(r.length + r.length % 2, "0"), n = uc(r);
    } else
      try {
        return BigInt(n);
      } catch (r) {
        if (r instanceof SyntaxError)
          throw new RangeError(`Invalid value. String integer '${n}' is not finite.`);
      }
  if (typeof n == "bigint")
    return n;
  if (n instanceof Uint8Array)
    return BigInt(`0x${AE(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function mh(e, t = 8) {
  return (typeof e == "bigint" ? e : Wm(e)).toString(16).padStart(t * 2, "0");
}
function bh(e, t = 16) {
  const n = mh(e, t);
  return uc(n);
}
function SE(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
const vE = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function AE(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += vE[n];
  return t;
}
function uc(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof e}`);
  e = e.startsWith("0x") || e.startsWith("0X") ? e.slice(2) : e;
  const t = e.length % 2 ? `0${e}` : e, n = new Uint8Array(t.length / 2);
  for (let r = 0; r < n.length; r++) {
    const s = r * 2, o = t.slice(s, s + 2), i = Number.parseInt(o, 16);
    if (Number.isNaN(i) || i < 0)
      throw new Error("Invalid byte sequence");
    n[r] = i;
  }
  return n;
}
function xh(e) {
  return new TextEncoder().encode(e);
}
function EE(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function kE(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function R0(e) {
  if (e.some(kE))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function Sh(...e) {
  if (!e.every((r) => r instanceof Uint8Array))
    throw new Error("Uint8Array list expected");
  if (e.length === 1)
    return e[0];
  const t = e.reduce((r, s) => r + s.length, 0), n = new Uint8Array(t);
  for (let r = 0, s = 0; r < e.length; r++) {
    const o = e[r];
    n.set(o, s), s += o.length;
  }
  return n;
}
function Xs(e) {
  return Sh(...e.map((t) => typeof t == "number" ? R0([t]) : t instanceof Array ? R0(t) : t));
}
function bu(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
var lf;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(lf || (lf = {}));
lf.Mainnet;
const $E = 128, IE = 128, Zm = 16;
var uf;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.AssetInfo = 4] = "AssetInfo", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(uf || (uf = {}));
var z0;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(z0 || (z0 = {}));
var V0;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3";
})(V0 || (V0 = {}));
var Kr;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(Kr || (Kr = {}));
const nd = ["onChainOnly", "offChainOnly", "any"];
nd[0] + "", Kr.OnChainOnly, nd[1] + "", Kr.OffChainOnly, nd[2] + "", Kr.Any, Kr.OnChainOnly + "", Kr.OnChainOnly, Kr.OffChainOnly + "", Kr.OffChainOnly, Kr.Any + "", Kr.Any;
var df;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(df || (df = {}));
df.Mainnet;
var G0;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny";
})(G0 || (G0 = {}));
var ei;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(ei || (ei = {}));
var K0;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(K0 || (K0 = {}));
var X0;
(function(e) {
  e[e.SerializeP2PKH = 0] = "SerializeP2PKH", e[e.SerializeP2SH = 1] = "SerializeP2SH", e[e.SerializeP2WPKH = 2] = "SerializeP2WPKH", e[e.SerializeP2WSH = 3] = "SerializeP2WSH", e[e.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", e[e.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(X0 || (X0 = {}));
var Y0;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Y0 || (Y0 = {}));
var q0;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(q0 || (q0 = {}));
var W0;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(W0 || (W0 = {}));
var Z0;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend";
})(Z0 || (Z0 = {}));
var ff;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(ff || (ff = {}));
var J0;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(J0 || (J0 = {}));
var Q0;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.TooMuchChaining = "TooMuchChaining", e.ConflictingNonceInMempool = "ConflictingNonceInMempool", e.BadTransactionVersion = "BadTransactionVersion", e.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", e.TransferAmountMustBePositive = "TransferAmountMustBePositive", e.ServerFailureDatabase = "ServerFailureDatabase", e.EstimatorError = "EstimatorError", e.TemporarilyBlacklisted = "TemporarilyBlacklisted", e.ServerFailureOther = "ServerFailureOther";
})(Q0 || (Q0 = {}));
function hf(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function LE(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function Jm(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function CE(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  hf(e.outputLen), hf(e.blockLen);
}
function TE(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function BE(e, t) {
  Jm(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const rd = {
  number: hf,
  bool: LE,
  bytes: Jm,
  hash: CE,
  exists: TE,
  output: BE
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const sd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), ps = (e, t) => e << 32 - t | e >>> t, _E = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!_E)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function ME(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function Qm(e) {
  if (typeof e == "string" && (e = ME(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let NE = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Ni(e) {
  const t = (r) => e().update(Qm(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function HE(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + c, i, r), e.setUint32(t + d, a, r);
}
let vh = class extends NE {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = sd(this.buffer);
  }
  update(t) {
    rd.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = Qm(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = sd(t);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    rd.exists(this), rd.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    HE(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = sd(t), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, f[u], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: a } = this;
    return t.length = s, t.pos = a, t.finished = o, t.destroyed = i, s % n && t.buffer.set(r), t;
  }
};
const PE = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), eb = Uint8Array.from({ length: 16 }, (e, t) => t), UE = eb.map((e) => (9 * e + 5) % 16);
let Ah = [eb], Eh = [UE];
for (let e = 0; e < 4; e++)
  for (let t of [Ah, Eh])
    t.push(t[e].map((n) => PE[n]));
const tb = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), OE = Ah.map((e, t) => e.map((n) => tb[t][n])), DE = Eh.map((e, t) => e.map((n) => tb[t][n])), FE = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), jE = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), el = (e, t) => e << t | e >>> 32 - t;
function eg(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const tl = new Uint32Array(16);
let RE = class extends vh {
  constructor() {
    super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
  }
  get() {
    const { h0: t, h1: n, h2: r, h3: s, h4: o } = this;
    return [t, n, r, s, o];
  }
  set(t, n, r, s, o) {
    this.h0 = t | 0, this.h1 = n | 0, this.h2 = r | 0, this.h3 = s | 0, this.h4 = o | 0;
  }
  process(t, n) {
    for (let y = 0; y < 16; y++, n += 4)
      tl[y] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, c = a, d = this.h3 | 0, f = d, u = this.h4 | 0, g = u;
    for (let y = 0; y < 5; y++) {
      const S = 4 - y, x = FE[y], I = jE[y], P = Ah[y], T = Eh[y], A = OE[y], k = DE[y];
      for (let _ = 0; _ < 16; _++) {
        const G = el(r + eg(y, o, a, d) + tl[P[_]] + x, A[_]) + u | 0;
        r = u, u = d, d = el(a, 10) | 0, a = o, o = G;
      }
      for (let _ = 0; _ < 16; _++) {
        const G = el(s + eg(S, i, c, f) + tl[T[_]] + I, k[_]) + g | 0;
        s = g, g = f, f = el(c, 10) | 0, c = i, i = G;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + c | 0);
  }
  roundClean() {
    tl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
Ni(() => new RE());
const zE = (e, t, n) => e & t ^ ~e & n, VE = (e, t, n) => e & t ^ e & n ^ t & n, GE = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]), ko = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), $o = new Uint32Array(64);
let nb = class extends vh {
  constructor() {
    super(64, 32, 8, !1), this.A = ko[0] | 0, this.B = ko[1] | 0, this.C = ko[2] | 0, this.D = ko[3] | 0, this.E = ko[4] | 0, this.F = ko[5] | 0, this.G = ko[6] | 0, this.H = ko[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: c } = this;
    return [t, n, r, s, o, i, a, c];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = c | 0;
  }
  process(t, n) {
    for (let u = 0; u < 16; u++, n += 4)
      $o[u] = t.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = $o[u - 15], y = $o[u - 2], S = ps(g, 7) ^ ps(g, 18) ^ g >>> 3, x = ps(y, 17) ^ ps(y, 19) ^ y >>> 10;
      $o[u] = x + $o[u - 7] + S + $o[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const g = ps(a, 6) ^ ps(a, 11) ^ ps(a, 25), y = f + g + zE(a, c, d) + GE[u] + $o[u] | 0, x = (ps(r, 2) ^ ps(r, 13) ^ ps(r, 22)) + VE(r, s, o) | 0;
      f = d, d = c, c = a, a = i + y | 0, i = o, o = s, s = r, r = y + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, c, d, f);
  }
  roundClean() {
    $o.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, KE = class extends nb {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
Ni(() => new nb());
Ni(() => new KE());
const nl = BigInt(2 ** 32 - 1), pf = BigInt(32);
function rb(e, t = !1) {
  return t ? { h: Number(e & nl), l: Number(e >> pf & nl) } : { h: Number(e >> pf & nl) | 0, l: Number(e & nl) | 0 };
}
function XE(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = rb(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const YE = (e, t) => BigInt(e >>> 0) << pf | BigInt(t >>> 0), qE = (e, t, n) => e >>> n, WE = (e, t, n) => e << 32 - n | t >>> n, ZE = (e, t, n) => e >>> n | t << 32 - n, JE = (e, t, n) => e << 32 - n | t >>> n, QE = (e, t, n) => e << 64 - n | t >>> n - 32, ek = (e, t, n) => e >>> n - 32 | t << 64 - n, tk = (e, t) => t, nk = (e, t) => e, rk = (e, t, n) => e << n | t >>> 32 - n, sk = (e, t, n) => t << n | e >>> 32 - n, ok = (e, t, n) => t << n - 32 | e >>> 64 - n, ik = (e, t, n) => e << n - 32 | t >>> 64 - n;
function ak(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const ck = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), lk = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, uk = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), dk = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, fk = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), hk = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, st = {
  fromBig: rb,
  split: XE,
  toBig: YE,
  shrSH: qE,
  shrSL: WE,
  rotrSH: ZE,
  rotrSL: JE,
  rotrBH: QE,
  rotrBL: ek,
  rotr32H: tk,
  rotr32L: nk,
  rotlSH: rk,
  rotlSL: sk,
  rotlBH: ok,
  rotlBL: ik,
  add: ak,
  add3L: ck,
  add3H: lk,
  add4L: uk,
  add4H: dk,
  add5H: hk,
  add5L: fk
}, [pk, gk] = st.split([
  "0x428a2f98d728ae22",
  "0x7137449123ef65cd",
  "0xb5c0fbcfec4d3b2f",
  "0xe9b5dba58189dbbc",
  "0x3956c25bf348b538",
  "0x59f111f1b605d019",
  "0x923f82a4af194f9b",
  "0xab1c5ed5da6d8118",
  "0xd807aa98a3030242",
  "0x12835b0145706fbe",
  "0x243185be4ee4b28c",
  "0x550c7dc3d5ffb4e2",
  "0x72be5d74f27b896f",
  "0x80deb1fe3b1696b1",
  "0x9bdc06a725c71235",
  "0xc19bf174cf692694",
  "0xe49b69c19ef14ad2",
  "0xefbe4786384f25e3",
  "0x0fc19dc68b8cd5b5",
  "0x240ca1cc77ac9c65",
  "0x2de92c6f592b0275",
  "0x4a7484aa6ea6e483",
  "0x5cb0a9dcbd41fbd4",
  "0x76f988da831153b5",
  "0x983e5152ee66dfab",
  "0xa831c66d2db43210",
  "0xb00327c898fb213f",
  "0xbf597fc7beef0ee4",
  "0xc6e00bf33da88fc2",
  "0xd5a79147930aa725",
  "0x06ca6351e003826f",
  "0x142929670a0e6e70",
  "0x27b70a8546d22ffc",
  "0x2e1b21385c26c926",
  "0x4d2c6dfc5ac42aed",
  "0x53380d139d95b3df",
  "0x650a73548baf63de",
  "0x766a0abb3c77b2a8",
  "0x81c2c92e47edaee6",
  "0x92722c851482353b",
  "0xa2bfe8a14cf10364",
  "0xa81a664bbc423001",
  "0xc24b8b70d0f89791",
  "0xc76c51a30654be30",
  "0xd192e819d6ef5218",
  "0xd69906245565a910",
  "0xf40e35855771202a",
  "0x106aa07032bbd1b8",
  "0x19a4c116b8d2d0c8",
  "0x1e376c085141ab53",
  "0x2748774cdf8eeb99",
  "0x34b0bcb5e19b48a8",
  "0x391c0cb3c5c95a63",
  "0x4ed8aa4ae3418acb",
  "0x5b9cca4f7763e373",
  "0x682e6ff3d6b2b8a3",
  "0x748f82ee5defb2fc",
  "0x78a5636f43172f60",
  "0x84c87814a1f0ab72",
  "0x8cc702081a6439ec",
  "0x90befffa23631e28",
  "0xa4506cebde82bde9",
  "0xbef9a3f7b2c67915",
  "0xc67178f2e372532b",
  "0xca273eceea26619c",
  "0xd186b8c721c0c207",
  "0xeada7dd6cde0eb1e",
  "0xf57d4f7fee6ed178",
  "0x06f067aa72176fba",
  "0x0a637dc5a2c898a6",
  "0x113f9804bef90dae",
  "0x1b710b35131c471b",
  "0x28db77f523047d84",
  "0x32caab7b40c72493",
  "0x3c9ebe0a15c9bebc",
  "0x431d67c49c100d4c",
  "0x4cc5d4becb3e42b6",
  "0x597f299cfc657e2a",
  "0x5fcb6fab3ad6faec",
  "0x6c44198c4a475817"
].map((e) => BigInt(e))), Io = new Uint32Array(80), Lo = new Uint32Array(80);
let xu = class extends vh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: f, Fh: u, Fl: g, Gh: y, Gl: S, Hh: x, Hl: I } = this;
    return [t, n, r, s, o, i, a, c, d, f, u, g, y, S, x, I];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c, d, f, u, g, y, S, x, I) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = y | 0, this.Gl = S | 0, this.Hh = x | 0, this.Hl = I | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Io[A] = t.getUint32(n), Lo[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const k = Io[A - 15] | 0, _ = Lo[A - 15] | 0, G = st.rotrSH(k, _, 1) ^ st.rotrSH(k, _, 8) ^ st.shrSH(k, _, 7), J = st.rotrSL(k, _, 1) ^ st.rotrSL(k, _, 8) ^ st.shrSL(k, _, 7), q = Io[A - 2] | 0, j = Lo[A - 2] | 0, m = st.rotrSH(q, j, 19) ^ st.rotrBH(q, j, 61) ^ st.shrSH(q, j, 6), L = st.rotrSL(q, j, 19) ^ st.rotrBL(q, j, 61) ^ st.shrSL(q, j, 6), M = st.add4L(J, L, Lo[A - 7], Lo[A - 16]), N = st.add4H(M, G, m, Io[A - 7], Io[A - 16]);
      Io[A] = N | 0, Lo[A] = M | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: f, Eh: u, El: g, Fh: y, Fl: S, Gh: x, Gl: I, Hh: P, Hl: T } = this;
    for (let A = 0; A < 80; A++) {
      const k = st.rotrSH(u, g, 14) ^ st.rotrSH(u, g, 18) ^ st.rotrBH(u, g, 41), _ = st.rotrSL(u, g, 14) ^ st.rotrSL(u, g, 18) ^ st.rotrBL(u, g, 41), G = u & y ^ ~u & x, J = g & S ^ ~g & I, q = st.add5L(T, _, J, gk[A], Lo[A]), j = st.add5H(q, P, k, G, pk[A], Io[A]), m = q | 0, L = st.rotrSH(r, s, 28) ^ st.rotrBH(r, s, 34) ^ st.rotrBH(r, s, 39), M = st.rotrSL(r, s, 28) ^ st.rotrBL(r, s, 34) ^ st.rotrBL(r, s, 39), N = r & o ^ r & a ^ o & a, Z = s & i ^ s & c ^ i & c;
      P = x | 0, T = I | 0, x = y | 0, I = S | 0, y = u | 0, S = g | 0, { h: u, l: g } = st.add(d | 0, f | 0, j | 0, m | 0), d = a | 0, f = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const z = st.add3L(m, M, Z);
      r = st.add3H(z, j, L, N), s = z | 0;
    }
    ({ h: r, l: s } = st.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = st.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = st.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: f } = st.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: g } = st.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: y, l: S } = st.add(this.Fh | 0, this.Fl | 0, y | 0, S | 0), { h: x, l: I } = st.add(this.Gh | 0, this.Gl | 0, x | 0, I | 0), { h: P, l: T } = st.add(this.Hh | 0, this.Hl | 0, P | 0, T | 0), this.set(r, s, o, i, a, c, d, f, u, g, y, S, x, I, P, T);
  }
  roundClean() {
    Io.fill(0), Lo.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, yk = class extends xu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, wk = class extends xu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, mk = class extends xu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Ni(() => new xu());
Ni(() => new yk());
Ni(() => new wk());
Ni(() => new mk());
function bk(e, t, n) {
  const s = $E;
  if (Hk(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: uf.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: 1,
    maxLengthBytes: s
  };
}
var Bn;
(function(e) {
  e[e.Int = 0] = "Int", e[e.UInt = 1] = "UInt", e[e.Buffer = 2] = "Buffer", e[e.BoolTrue = 3] = "BoolTrue", e[e.BoolFalse = 4] = "BoolFalse", e[e.PrincipalStandard = 5] = "PrincipalStandard", e[e.PrincipalContract = 6] = "PrincipalContract", e[e.ResponseOk = 7] = "ResponseOk", e[e.ResponseErr = 8] = "ResponseErr", e[e.OptionalNone = 9] = "OptionalNone", e[e.OptionalSome = 10] = "OptionalSome", e[e.List = 11] = "List", e[e.Tuple = 12] = "Tuple", e[e.StringASCII = 13] = "StringASCII", e[e.StringUTF8 = 14] = "StringUTF8";
})(Bn || (Bn = {}));
let xk = class extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, sb = class extends xk {
  constructor(t) {
    super(t);
  }
};
function Su(e) {
  const t = [];
  return t.push(uc(mh(e.version, 1))), t.push(uc(e.hash160)), Xs(t);
}
function Sk(e) {
  const t = [];
  return t.push(e.prefix), t.push(Su(e.address)), e.prefix === ff.Contract && t.push(dc(e.contractName)), Xs(t);
}
function dc(e) {
  const t = [], n = xh(e.content), r = n.byteLength;
  return t.push(uc(mh(r, e.lengthPrefixBytes))), t.push(n), Xs(t);
}
function vk(e) {
  const t = [];
  return t.push(Su(e.address)), t.push(dc(e.contractName)), t.push(dc(e.assetName)), Xs(t);
}
function ob(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(Sk(e.principal)), (e.conditionType === ei.Fungible || e.conditionType === ei.NonFungible) && t.push(vk(e.assetInfo)), e.conditionType === ei.NonFungible && t.push(Ei(e.assetName)), t.push(e.conditionCode), e.conditionType === ei.STX || e.conditionType === ei.Fungible) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new sb("The post-condition amount may not be larger than 8 bytes");
    t.push(xE(e.amount, !1, 8));
  }
  return Xs(t);
}
function $s(e, t) {
  return Xs([e, t]);
}
function Ak(e) {
  return new Uint8Array([e.type]);
}
function Ek(e) {
  return e.type === Bn.OptionalNone ? new Uint8Array([e.type]) : $s(e.type, Ei(e.value));
}
function kk(e) {
  const t = new Uint8Array(4);
  return bu(t, e.buffer.length, 0), $s(e.type, Sh(t, e.buffer));
}
function $k(e) {
  const t = bh(SE(e.value, BigInt(IE)), Zm);
  return $s(e.type, t);
}
function Ik(e) {
  const t = bh(e.value, Zm);
  return $s(e.type, t);
}
function Lk(e) {
  return $s(e.type, Su(e.address));
}
function Ck(e) {
  return $s(e.type, Sh(Su(e.address), dc(e.contractName)));
}
function Tk(e) {
  return $s(e.type, Ei(e.value));
}
function Bk(e) {
  const t = [], n = new Uint8Array(4);
  bu(n, e.list.length, 0), t.push(n);
  for (const r of e.list) {
    const s = Ei(r);
    t.push(s);
  }
  return $s(e.type, Xs(t));
}
function _k(e) {
  const t = [], n = new Uint8Array(4);
  bu(n, Object.keys(e.data).length, 0), t.push(n);
  const r = Object.keys(e.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = bk(s);
    t.push(dc(o));
    const i = Ei(e.data[s]);
    t.push(i);
  }
  return $s(e.type, Xs(t));
}
function ib(e, t) {
  const n = [], r = t == "ascii" ? EE(e.data) : xh(e.data), s = new Uint8Array(4);
  return bu(s, r.length, 0), n.push(s), n.push(r), $s(e.type, Xs(n));
}
function Mk(e) {
  return ib(e, "ascii");
}
function Nk(e) {
  return ib(e, "utf8");
}
function Ei(e) {
  switch (e.type) {
    case Bn.BoolTrue:
    case Bn.BoolFalse:
      return Ak(e);
    case Bn.OptionalNone:
    case Bn.OptionalSome:
      return Ek(e);
    case Bn.Buffer:
      return kk(e);
    case Bn.UInt:
      return Ik(e);
    case Bn.Int:
      return $k(e);
    case Bn.PrincipalStandard:
      return Lk(e);
    case Bn.PrincipalContract:
      return Ck(e);
    case Bn.ResponseOk:
    case Bn.ResponseErr:
      return Tk(e);
    case Bn.List:
      return Bk(e);
    case Bn.Tuple:
      return _k(e);
    case Bn.StringASCII:
      return Mk(e);
    case Bn.StringUTF8:
      return Nk(e);
    default:
      throw new sb("Unable to serialize. Invalid Clarity Value.");
  }
}
const Hk = (e, t) => e ? xh(e).length > t : !1, Pk = "connect-ui";
let Sl, ab, Er = !1, gf = !1;
const Gs = (e, t = "") => () => {
}, Uk = (e, t) => () => {
}, Ok = "{visibility:hidden}.hydrated{visibility:inherit}", tg = {}, Dk = "http://www.w3.org/2000/svg", Fk = "http://www.w3.org/1999/xhtml", jk = (e) => e != null, kh = (e) => (e = typeof e, e === "object" || e === "function");
function cb(e) {
  var t, n, r;
  return (r = (n = (t = e.head) === null || t === void 0 ? void 0 : t.querySelector('meta[name="csp-nonce"]')) === null || n === void 0 ? void 0 : n.getAttribute("content")) !== null && r !== void 0 ? r : void 0;
}
const Qe = (e, t, ...n) => {
  let r = null, s = !1, o = !1;
  const i = [], a = (d) => {
    for (let f = 0; f < d.length; f++)
      r = d[f], Array.isArray(r) ? a(r) : r != null && typeof r != "boolean" && ((s = typeof e != "function" && !kh(r)) && (r = String(r)), s && o ? i[i.length - 1].$text$ += r : i.push(s ? yf(null, r) : r), o = s);
  };
  if (a(n), t) {
    const d = t.className || t.class;
    d && (t.class = typeof d != "object" ? d : Object.keys(d).filter((f) => d[f]).join(" "));
  }
  const c = yf(e, null);
  return c.$attrs$ = t, i.length > 0 && (c.$children$ = i), c;
}, yf = (e, t) => {
  const n = {
    $flags$: 0,
    $tag$: e,
    $text$: t,
    $elm$: null,
    $children$: null
  };
  return n.$attrs$ = null, n;
}, Rk = {}, zk = (e) => e && e.$tag$ === Rk, Vk = (e, t) => e != null && !kh(e) && t & 4 ? e === "false" ? !1 : e === "" || !!e : e, Gk = (e) => Ma(e).$hostElement$, Kk = (e, t, n) => {
  const r = Wn.ce(t, n);
  return e.dispatchEvent(r), r;
}, ng = /* @__PURE__ */ new WeakMap(), Xk = (e, t, n) => {
  let r = Rl.get(e);
  h8 && n ? (r = r || new CSSStyleSheet(), typeof r == "string" ? r = t : r.replaceSync(t)) : r = t, Rl.set(e, r);
}, Yk = (e, t, n, r) => {
  var s;
  let o = lb(t);
  const i = Rl.get(o);
  if (e = e.nodeType === 11 ? e : vs, i)
    if (typeof i == "string") {
      e = e.head || e;
      let a = ng.get(e), c;
      if (a || ng.set(e, a = /* @__PURE__ */ new Set()), !a.has(o)) {
        {
          c = vs.createElement("style"), c.innerHTML = i;
          const d = (s = Wn.$nonce$) !== null && s !== void 0 ? s : cb(vs);
          d != null && c.setAttribute("nonce", d), e.insertBefore(c, e.querySelector("link"));
        }
        a && a.add(o);
      }
    } else e.adoptedStyleSheets.includes(i) || (e.adoptedStyleSheets = [...e.adoptedStyleSheets, i]);
  return o;
}, qk = (e) => {
  const t = e.$cmpMeta$, n = e.$hostElement$, r = t.$flags$, s = Gs("attachStyles", t.$tagName$), o = Yk(n.shadowRoot ? n.shadowRoot : n.getRootNode(), t);
  r & 10 && (n["s-sc"] = o, n.classList.add(o + "-h")), s();
}, lb = (e, t) => "sc-" + e.$tagName$, rg = (e, t, n, r, s, o) => {
  if (n !== r) {
    let i = og(e, t), a = t.toLowerCase();
    if (t === "class") {
      const c = e.classList, d = sg(n), f = sg(r);
      c.remove(...d.filter((u) => u && !f.includes(u))), c.add(...f.filter((u) => u && !d.includes(u)));
    } else if (!i && t[0] === "o" && t[1] === "n")
      t[2] === "-" ? t = t.slice(3) : og(vu, a) ? t = a.slice(2) : t = a[2] + t.slice(3), n && Wn.rel(e, t, n, !1), r && Wn.ael(e, t, r, !1);
    else {
      const c = kh(r);
      if ((i || c && r !== null) && !s)
        try {
          if (e.tagName.includes("-"))
            e[t] = r;
          else {
            const d = r ?? "";
            t === "list" ? i = !1 : (n == null || e[t] != d) && (e[t] = d);
          }
        } catch {
        }
      r == null || r === !1 ? (r !== !1 || e.getAttribute(t) === "") && e.removeAttribute(t) : (!i || o & 4 || s) && !c && (r = r === !0 ? "" : r, e.setAttribute(t, r));
    }
  }
}, Wk = /\s/, sg = (e) => e ? e.split(Wk) : [], ub = (e, t, n, r) => {
  const s = t.$elm$.nodeType === 11 && t.$elm$.host ? t.$elm$.host : t.$elm$, o = e && e.$attrs$ || tg, i = t.$attrs$ || tg;
  for (r in o)
    r in i || rg(s, r, o[r], void 0, n, t.$flags$);
  for (r in i)
    rg(s, r, o[r], i[r], n, t.$flags$);
}, $h = (e, t, n, r) => {
  const s = t.$children$[n];
  let o = 0, i, a;
  if (s.$text$ !== null)
    i = s.$elm$ = vs.createTextNode(s.$text$);
  else {
    if (Er || (Er = s.$tag$ === "svg"), i = s.$elm$ = vs.createElementNS(Er ? Dk : Fk, s.$tag$), Er && s.$tag$ === "foreignObject" && (Er = !1), ub(null, s, Er), jk(Sl) && i["s-si"] !== Sl && i.classList.add(i["s-si"] = Sl), s.$children$)
      for (o = 0; o < s.$children$.length; ++o)
        a = $h(e, s, o), a && i.appendChild(a);
    s.$tag$ === "svg" ? Er = !1 : i.tagName === "foreignObject" && (Er = !0);
  }
  return i;
}, db = (e, t, n, r, s, o) => {
  let i = e, a;
  for (i.shadowRoot && i.tagName === ab && (i = i.shadowRoot); s <= o; ++s)
    r[s] && (a = $h(null, n, s), a && (r[s].$elm$ = a, i.insertBefore(a, t)));
}, fb = (e, t, n, r, s) => {
  for (; t <= n; ++t)
    (r = e[t]) && (s = r.$elm$, s.remove());
}, Zk = (e, t, n, r) => {
  let s = 0, o = 0, i = t.length - 1, a = t[0], c = t[i], d = r.length - 1, f = r[0], u = r[d], g;
  for (; s <= i && o <= d; )
    a == null ? a = t[++s] : c == null ? c = t[--i] : f == null ? f = r[++o] : u == null ? u = r[--d] : rl(a, f) ? (Wa(a, f), a = t[++s], f = r[++o]) : rl(c, u) ? (Wa(c, u), c = t[--i], u = r[--d]) : rl(a, u) ? (Wa(a, u), e.insertBefore(a.$elm$, c.$elm$.nextSibling), a = t[++s], u = r[--d]) : rl(c, f) ? (Wa(c, f), e.insertBefore(c.$elm$, a.$elm$), c = t[--i], f = r[++o]) : (g = $h(t && t[o], n, o), f = r[++o], g && a.$elm$.parentNode.insertBefore(g, a.$elm$));
  s > i ? db(e, r[d + 1] == null ? null : r[d + 1].$elm$, n, r, o, d) : o > d && fb(t, s, i);
}, rl = (e, t) => e.$tag$ === t.$tag$, Wa = (e, t) => {
  const n = t.$elm$ = e.$elm$, r = e.$children$, s = t.$children$, o = t.$tag$, i = t.$text$;
  i === null ? (Er = o === "svg" ? !0 : o === "foreignObject" ? !1 : Er, ub(e, t, Er), r !== null && s !== null ? Zk(n, r, t, s) : s !== null ? (e.$text$ !== null && (n.textContent = ""), db(n, null, t, s, 0, s.length - 1)) : r !== null && fb(r, 0, r.length - 1), Er && o === "svg" && (Er = !1)) : e.$text$ !== i && (n.data = i);
}, Jk = (e, t) => {
  const n = e.$hostElement$, r = e.$vnode$ || yf(null, null), s = zk(t) ? t : Qe(null, null, t);
  ab = n.tagName, s.$tag$ = null, s.$flags$ |= 4, e.$vnode$ = s, s.$elm$ = r.$elm$ = n.shadowRoot || n, Sl = n["s-sc"], Wa(r, s);
}, hb = (e, t) => {
  t && !e.$onRenderResolve$ && t["s-p"] && t["s-p"].push(new Promise((n) => e.$onRenderResolve$ = n));
}, Ih = (e, t) => {
  if (e.$flags$ |= 16, e.$flags$ & 4) {
    e.$flags$ |= 512;
    return;
  }
  return hb(e, e.$ancestorComponent$), g8(() => Qk(e, t));
}, Qk = (e, t) => {
  const n = Gs("scheduleUpdate", e.$cmpMeta$.$tagName$), r = e.$lazyInstance$;
  let s;
  return n(), r8(s, () => e8(e, r, t));
}, e8 = async (e, t, n) => {
  const r = e.$hostElement$, s = Gs("update", e.$cmpMeta$.$tagName$), o = r["s-rc"];
  n && qk(e);
  const i = Gs("render", e.$cmpMeta$.$tagName$);
  t8(e, t), o && (o.map((a) => a()), r["s-rc"] = void 0), i(), s();
  {
    const a = r["s-p"], c = () => n8(e);
    a.length === 0 ? c() : (Promise.all(a).then(c), e.$flags$ |= 4, a.length = 0);
  }
}, t8 = (e, t, n) => {
  try {
    t = t.render(), e.$flags$ &= -17, e.$flags$ |= 2, Jk(e, t);
  } catch (r) {
    fc(r, e.$hostElement$);
  }
  return null;
}, n8 = (e) => {
  const t = e.$cmpMeta$.$tagName$, n = e.$hostElement$, r = Gs("postUpdate", t), s = e.$ancestorComponent$;
  e.$flags$ & 64 ? r() : (e.$flags$ |= 64, gb(n), r(), e.$onReadyResolve$(n), s || pb()), e.$onRenderResolve$ && (e.$onRenderResolve$(), e.$onRenderResolve$ = void 0), e.$flags$ & 512 && Ch(() => Ih(e, !1)), e.$flags$ &= -517;
}, pb = (e) => {
  gb(vs.documentElement), Ch(() => Kk(vu, "appload", { detail: { namespace: Pk } }));
}, r8 = (e, t) => e && e.then ? e.then(t) : t(), gb = (e) => e.classList.add("hydrated"), s8 = (e, t) => Ma(e).$instanceValues$.get(t), o8 = (e, t, n, r) => {
  const s = Ma(e), o = s.$instanceValues$.get(t), i = s.$flags$, a = s.$lazyInstance$;
  n = Vk(n, r.$members$[t][0]);
  const c = Number.isNaN(o) && Number.isNaN(n), d = n !== o && !c;
  (!(i & 8) || o === void 0) && d && (s.$instanceValues$.set(t, n), a && (i & 18) === 2 && Ih(s, !1));
}, yb = (e, t, n) => {
  if (t.$members$) {
    const r = Object.entries(t.$members$), s = e.prototype;
    if (r.map(([o, [i]]) => {
      (i & 31 || n & 2 && i & 32) && Object.defineProperty(s, o, {
        get() {
          return s8(this, o);
        },
        set(a) {
          o8(this, o, a, t);
        },
        configurable: !0,
        enumerable: !0
      });
    }), n & 1) {
      const o = /* @__PURE__ */ new Map();
      s.attributeChangedCallback = function(i, a, c) {
        Wn.jmp(() => {
          const d = o.get(i);
          if (this.hasOwnProperty(d))
            c = this[d], delete this[d];
          else if (s.hasOwnProperty(d) && typeof this[d] == "number" && this[d] == c)
            return;
          this[d] = c === null && typeof this[d] == "boolean" ? !1 : c;
        });
      }, e.observedAttributes = r.filter(
        ([i, a]) => a[0] & 15
        /* MEMBER_FLAGS.HasAttribute */
      ).map(([i, a]) => {
        const c = a[1] || i;
        return o.set(c, i), c;
      });
    }
  }
  return e;
}, i8 = async (e, t, n, r, s) => {
  if (!(t.$flags$ & 32)) {
    {
      if (t.$flags$ |= 32, s = f8(n), s.then) {
        const c = Uk();
        s = await s, c();
      }
      s.isProxied || (yb(
        s,
        n,
        2
        /* PROXY_FLAGS.proxyState */
      ), s.isProxied = !0);
      const a = Gs("createInstance", n.$tagName$);
      t.$flags$ |= 8;
      try {
        new s(t);
      } catch (c) {
        fc(c);
      }
      t.$flags$ &= -9, a();
    }
    if (s.style) {
      let a = s.style;
      const c = lb(n);
      if (!Rl.has(c)) {
        const d = Gs("registerStyles", n.$tagName$);
        Xk(c, a, !!(n.$flags$ & 1)), d();
      }
    }
  }
  const o = t.$ancestorComponent$, i = () => Ih(t, !0);
  o && o["s-rc"] ? o["s-rc"].push(i) : i();
}, a8 = (e) => {
  if (!(Wn.$flags$ & 1)) {
    const t = Ma(e), n = t.$cmpMeta$, r = Gs("connectedCallback", n.$tagName$);
    if (!(t.$flags$ & 1)) {
      t.$flags$ |= 1;
      {
        let s = e;
        for (; s = s.parentNode || s.host; )
          if (s["s-p"]) {
            hb(t, t.$ancestorComponent$ = s);
            break;
          }
      }
      n.$members$ && Object.entries(n.$members$).map(([s, [o]]) => {
        if (o & 31 && e.hasOwnProperty(s)) {
          const i = e[s];
          delete e[s], e[s] = i;
        }
      }), i8(e, t, n);
    }
    r();
  }
}, c8 = (e) => {
  Wn.$flags$ & 1 || Ma(e);
}, l8 = (e, t = {}) => {
  var n;
  const r = Gs(), s = [], o = t.exclude || [], i = vu.customElements, a = vs.head, c = /* @__PURE__ */ a.querySelector("meta[charset]"), d = /* @__PURE__ */ vs.createElement("style"), f = [];
  let u, g = !0;
  Object.assign(Wn, t), Wn.$resourcesUrl$ = new URL(t.resourcesUrl || "./", vs.baseURI).href, e.map((y) => {
    y[1].map((S) => {
      const x = {
        $flags$: S[0],
        $tagName$: S[1],
        $members$: S[2],
        $listeners$: S[3]
      };
      x.$members$ = S[2];
      const I = x.$tagName$, P = class extends HTMLElement {
        // StencilLazyHost
        constructor(T) {
          super(T), T = this, d8(T, x), x.$flags$ & 1 && T.attachShadow({ mode: "open" });
        }
        connectedCallback() {
          u && (clearTimeout(u), u = null), g ? f.push(this) : Wn.jmp(() => a8(this));
        }
        disconnectedCallback() {
          Wn.jmp(() => c8(this));
        }
        componentOnReady() {
          return Ma(this).$onReadyPromise$;
        }
      };
      x.$lazyBundleId$ = y[0], !o.includes(I) && !i.get(I) && (s.push(I), i.define(I, yb(
        P,
        x,
        1
        /* PROXY_FLAGS.isElementConstructor */
      )));
    });
  });
  {
    d.innerHTML = s + Ok, d.setAttribute("data-styles", "");
    const y = (n = Wn.$nonce$) !== null && n !== void 0 ? n : cb(vs);
    y != null && d.setAttribute("nonce", y), a.insertBefore(d, c ? c.nextSibling : a.firstChild);
  }
  g = !1, f.length ? f.map((y) => y.connectedCallback()) : Wn.jmp(() => u = setTimeout(pb, 30)), r();
}, Lh = /* @__PURE__ */ new WeakMap(), Ma = (e) => Lh.get(e), u8 = (e, t) => Lh.set(t.$lazyInstance$ = e, t), d8 = (e, t) => {
  const n = {
    $flags$: 0,
    $hostElement$: e,
    $cmpMeta$: t,
    $instanceValues$: /* @__PURE__ */ new Map()
  };
  return n.$onReadyPromise$ = new Promise((r) => n.$onReadyResolve$ = r), e["s-p"] = [], e["s-rc"] = [], Lh.set(e, n);
}, og = (e, t) => t in e, fc = (e, t) => (0, console.error)(e, t), od = /* @__PURE__ */ new Map(), f8 = (e, t, n) => {
  const r = e.$tagName$.replace(/-/g, "_"), s = e.$lazyBundleId$, o = od.get(s);
  if (o)
    return o[r];
  {
    const i = (a) => (od.set(s, a), a[r]);
    switch (s) {
      case "connect-modal":
        return Promise.resolve().then(() => IT).then(i, fc);
    }
  }
  return import(
    /* @vite-ignore */
    /* webpackInclude: /\.entry\.js$/ */
    /* webpackExclude: /\.system\.entry\.js$/ */
    /* webpackMode: "lazy" */
    `./${s}.entry.js`
  ).then((i) => (od.set(s, i), i[r]), fc);
}, Rl = /* @__PURE__ */ new Map(), vu = typeof window < "u" ? window : {}, vs = vu.document || { head: {} }, Wn = {
  $flags$: 0,
  $resourcesUrl$: "",
  jmp: (e) => e(),
  raf: (e) => requestAnimationFrame(e),
  ael: (e, t, n, r) => e.addEventListener(t, n, r),
  rel: (e, t, n, r) => e.removeEventListener(t, n, r),
  ce: (e, t) => new CustomEvent(e, t)
}, wb = (e) => Promise.resolve(e), h8 = /* @__PURE__ */ (() => {
  try {
    return new CSSStyleSheet(), typeof new CSSStyleSheet().replaceSync == "function";
  } catch {
  }
  return !1;
})(), ig = [], mb = [], p8 = (e, t) => (n) => {
  e.push(n), gf || (gf = !0, Wn.$flags$ & 4 ? Ch(wf) : Wn.raf(wf));
}, ag = (e) => {
  for (let t = 0; t < e.length; t++)
    try {
      e[t](performance.now());
    } catch (n) {
      fc(n);
    }
  e.length = 0;
}, wf = () => {
  ag(ig), ag(mb), (gf = ig.length > 0) && Wn.raf(wf);
}, Ch = (e) => wb().then(e), g8 = /* @__PURE__ */ p8(mb), y8 = () => wb(), w8 = (e, t) => typeof window > "u" ? Promise.resolve() : y8().then(() => l8([["connect-modal", [[1, "connect-modal", { defaultProviders: [16], installedProviders: [16], persistSelection: [4, "persist-selection"], callback: [16], cancelCallback: [16] }]]]], t));
(function() {
  if (typeof window < "u" && window.Reflect !== void 0 && window.customElements !== void 0) {
    var e = HTMLElement;
    window.HTMLElement = function() {
      return Reflect.construct(e, [], this.constructor);
    }, HTMLElement.prototype = e.prototype, HTMLElement.prototype.constructor = HTMLElement, Object.setPrototypeOf(HTMLElement, e);
  }
})();
var m8 = Object.defineProperty, b8 = Object.defineProperties, x8 = Object.getOwnPropertyDescriptors, zl = Object.getOwnPropertySymbols, bb = Object.prototype.hasOwnProperty, xb = Object.prototype.propertyIsEnumerable, cg = (e, t, n) => t in e ? m8(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Br = (e, t) => {
  for (var n in t || (t = {})) bb.call(t, n) && cg(e, n, t[n]);
  if (zl) for (var n of zl(t)) xb.call(t, n) && cg(e, n, t[n]);
  return e;
}, ts = (e, t) => b8(e, x8(t)), Sb = (e, t) => {
  var n = {};
  for (var r in e) bb.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && zl) for (var r of zl(e)) t.indexOf(r) < 0 && xb.call(e, r) && (n[r] = e[r]);
  return n;
};
function vb() {
  return gu(mi()) || window.StacksProvider || window.BlockstackProvider;
}
function Au(e) {
  return e ? typeof e == "string" ? xi.fromName(e) : "version" in e ? e : "url" in e ? new Vd({ url: e.url }) : e.transactionVersion === vi.Mainnet ? new Vd({ url: e.client.baseUrl }) : new Gd({ url: e.client.baseUrl }) : new Gd();
}
typeof window < "u" && (window.__CONNECT_VERSION__ = "__VERSION__");
var S8 = ((e) => (e.ContractCall = "contract_call", e.ContractDeploy = "smart_contract", e.STXTransfer = "token_transfer", e))(S8 || {}), v8 = ((e) => (e.BUFFER = "buffer", e.UINT = "uint", e.INT = "int", e.PRINCIPAL = "principal", e.BOOL = "bool", e))(v8 || {}), Th = (e) => {
  let t = e;
  if (!t) {
    let n = new Dy(["store_write"], document.location.href);
    t = new zd({ appConfig: n });
  }
  return t;
};
function Ab(e) {
  try {
    return Th(e).loadUserData().appPrivateKey;
  } catch {
    return !1;
  }
}
var Eb = (e) => {
  let t = Th(e).loadUserData().appPrivateKey, n = Fn.SECP256K1Client.derivePublicKey(t);
  return { privateKey: t, publicKey: n };
};
function A8(e) {
  var t;
  let { stxAddress: n, userSession: r, network: s } = e;
  if (n) return n;
  if (!r || !s) return;
  let o = (t = r == null ? void 0 : r.loadUserData().profile) == null ? void 0 : t.stxAddress, i = { [Si.Mainnet]: "mainnet", [Si.Testnet]: "testnet" }, a = Au(s);
  return o == null ? void 0 : o[i[a.chainId]];
}
function E8(e) {
  let t = Au(e.network), n = Th(e.userSession), r = ts(Br({}, e), { network: t, userSession: n });
  return Br({ stxAddress: A8(r) }, r);
}
async function k8(e, t) {
  let { postConditions: n } = e;
  return n && n.length > 0 && typeof n[0] != "string" && (typeof n[0].type == "string" ? n = n.map(qm) : n = n.map((r) => Ue(ob(r)))), new Fn.TokenSigner("ES256k", t).signAsync(ts(Br({}, e), { postConditions: n }));
}
function $8(e) {
  let { postConditions: t } = e;
  return t && t.length > 0 && typeof t[0] != "string" && (typeof t[0].type == "string" ? t = t.map(qm) : t = t.map((n) => Ue(ob(n)))), Fn.createUnsecuredToken(ts(Br({}, e), { postConditions: t }));
}
var I8 = async ({ token: e, options: t }, n) => {
  var r, s, o;
  try {
    let i = await n.transactionRequest(e), { txRaw: a } = i, c = At(a.replace(/^0x/, "")), d = wE(c);
    if ("sponsored" in t && t.sponsored) {
      (r = t.onFinish) == null || r.call(t, ts(Br({}, i), { stacksTransaction: d }));
      return;
    }
    (s = t.onFinish) == null || s.call(t, ts(Br({}, i), { stacksTransaction: d }));
  } catch (i) {
    console.error("[Connect] Error during transaction request", i), (o = t.onCancel) == null || o.call(t);
  }
}, L8 = async (e) => {
  let t = e, { amount: n, appDetails: r, userSession: s } = t, o = Sb(t, ["amount", "appDetails", "userSession"]);
  if (Ab(s)) {
    let { privateKey: a, publicKey: c } = Eb(s), d = ts(Br({}, o), { amount: n.toString(10), publicKey: c, txType: "token_transfer" });
    return r && (d.appDetails = r), k8(d, a);
  }
  let i = ts(Br({}, o), { amount: n.toString(10), txType: "token_transfer" });
  return r && (i.appDetails = r), $8(i);
};
async function C8(e, t, n) {
  let r = await t(ts(Br(Br({}, E8(e)), e), { network: Au(e.network) }));
  return I8({ token: r, options: e }, n);
}
function T8(e, t = vb()) {
  if (!t) throw new Error("[Connect] No installed Stacks wallet found");
  return C8(e, L8, t);
}
function kb(e) {
  let { message: t, domain: n } = e;
  return typeof t.type == "string" && typeof n.type == "string" ? ts(Br({}, e), { message: P0(t), domain: P0(n) }) : ts(Br({}, e), { message: Ue(Ei(t)), domain: Ue(Ei(n)) });
}
async function B8(e, t) {
  return new Fn.TokenSigner("ES256k", t).signAsync(kb(e));
}
async function _8(e) {
  let t = e, { userSession: n } = t, r = Sb(t, ["userSession"]);
  if (Ab(n)) {
    let { privateKey: s, publicKey: o } = Eb(n), i = ts(Br({}, r), { publicKey: o });
    return B8(i, s);
  }
  return Fn.createUnsecuredToken(kb(e));
}
var M8 = ((e) => (e[e.DEFAULT = 0] = "DEFAULT", e[e.ALL = 1] = "ALL", e[e.NONE = 2] = "NONE", e[e.SINGLE = 3] = "SINGLE", e[e.ANYONECANPAY = 128] = "ANYONECANPAY", e))(M8 || {}), $b = "asigna-stx", lg = (e, t) => new Promise((n) => {
  function r(s) {
    s.data.source === $b && s.data[t] && (n(s.data[t]), window.removeEventListener("message", r));
  }
  window.addEventListener("message", r), window.top.postMessage(H8(e, t), "*");
}), N8 = { authenticationRequest: async (e) => lg(e, "authenticationRequest"), transactionRequest: async (e) => lg(e, "transactionRequest") }, H8 = (e, t) => ({ source: $b, [t]: e }), P8 = () => {
  typeof window > "u" || window.top !== window.self && (window.AsignaProvider = N8);
};
P8();
var U8 = [{ id: "LeatherProvider", name: "Leather", icon: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiByeD0iMjYuODM4NyIgZmlsbD0iIzEyMTAwRiIvPgo8cGF0aCBkPSJNNzQuOTE3MSA1Mi43MTE0QzgyLjQ3NjYgNTEuNTQwOCA5My40MDg3IDQzLjU4MDQgOTMuNDA4NyAzNy4zNzYxQzkzLjQwODcgMzUuNTAzMSA5MS44OTY4IDM0LjIxNTQgODkuNjg3MSAzNC4yMTU0Qzg1LjUwMDQgMzQuMjE1NCA3OC40MDYxIDQwLjUzNjggNzQuOTE3MSA1Mi43MTE0Wk0zOS45MTEgODMuNDk5MUMzMC4wMjU2IDgzLjQ5OTEgMjkuMjExNSA5My4zMzI0IDM5LjA5NjkgOTMuMzMyNEM0My41MTYzIDkzLjMzMjQgNDguODY2MSA5MS41NzY0IDUxLjY1NzMgODguNDE1N0M0Ny41ODY4IDg0LjkwMzggNDQuMjE0MSA4My40OTkxIDM5LjkxMSA4My40OTkxWk0xMDIuODI5IDc5LjI4NDhDMTAzLjQxIDk1Ljc5MDcgOTUuMDM2OSAxMDUuMDM5IDgwLjg0ODQgMTA1LjAzOUM3Mi40NzQ4IDEwNS4wMzkgNjguMjg4MSAxMDEuODc4IDU5LjMzMyA5Ni4wMjQ5QzU0LjY4MSAxMDEuMTc2IDQ1Ljg0MjMgMTA1LjAzOSAzOC41MTU0IDEwNS4wMzlDMTMuMjc4NSAxMDUuMDM5IDE0LjMyNTIgNzIuODQ2MyA0MC4wMjczIDcyLjg0NjNDNDUuMzc3MSA3Mi44NDYzIDQ5LjkxMjggNzQuMjUxMSA1NS43Mjc3IDc3Ljg4TDU5LjU2NTYgNjQuNDE3N0M0My43NDg5IDYwLjA4NjQgMzUuODQwNSA0Ny45MTE4IDQzLjYzMjYgMzAuNDY5M0g1Ni4xOTI5QzQ5LjIxNSA0Mi4wNTg2IDUzLjk4MzIgNTEuNjU3OCA2Mi44MjIgNTIuNzExNEM2Ny41OTAzIDM1LjczNzIgNzcuODI0NiAyMi41MDkgOTEuNDMxNiAyMi41MDlDOTkuMTA3NCAyMi41MDkgMTA1LjE1NSAyNy41NDI4IDEwNS4xNTUgMzYuNjczN0MxMDUuMTU1IDUxLjMwNjYgODYuMDgxOSA2My4yNDcxIDcxLjY2MDcgNjQuNDE3N0w2NS43Mjk1IDg1LjM3MjFDNzIuNDc0OCA5My4yMTUzIDkxLjE5OSAxMDAuODI0IDkxLjE5OSA3OS4yODQ4SDEwMi44MjlaIiBmaWxsPSIjRjVGMUVEIi8+Cjwvc3ZnPgo=", webUrl: "https://leather.io", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/hiro-wallet/ldinpeekobnhjjdofggfgjlcehhmanlj", mozillaAddOnsUrl: "https://leather.io/install-extension" }, { id: "XverseProviders.StacksProvider", name: "Xverse Wallet", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MDAiIGhlaWdodD0iNjAwIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMxNzE3MTciIGQ9Ik0wIDBoNjAwdjYwMEgweiIvPjxwYXRoIGZpbGw9IiNGRkYiIGZpbGwtcnVsZT0ibm9uemVybyIgZD0iTTQ0MCA0MzUuNHYtNTFjMC0yLS44LTMuOS0yLjItNS4zTDIyMCAxNjIuMmE3LjYgNy42IDAgMCAwLTUuNC0yLjJoLTUxLjFjLTIuNSAwLTQuNiAyLTQuNiA0LjZ2NDcuM2MwIDIgLjggNCAyLjIgNS40bDc4LjIgNzcuOGE0LjYgNC42IDAgMCAxIDAgNi41bC03OSA3OC43Yy0xIC45LTEuNCAyLTEuNCAzLjJ2NTJjMCAyLjQgMiA0LjUgNC42IDQuNUgyNDljMi42IDAgNC42LTIgNC42LTQuNlY0MDVjMC0xLjIuNS0yLjQgMS40LTMuM2w0Mi40LTQyLjJhNC42IDQuNiAwIDAgMSA2LjQgMGw3OC43IDc4LjRhNy42IDcuNiAwIDAgMCA1LjQgMi4yaDQ3LjVjMi41IDAgNC42LTIgNC42LTQuNloiLz48cGF0aCBmaWxsPSIjRUU3QTMwIiBmaWxsLXJ1bGU9Im5vbnplcm8iIGQ9Ik0zMjUuNiAyMjcuMmg0Mi44YzIuNiAwIDQuNiAyLjEgNC42IDQuNnY0Mi42YzAgNCA1IDYuMSA4IDMuMmw1OC43LTU4LjVjLjgtLjggMS4zLTIgMS4zLTMuMnYtNTEuMmMwLTIuNi0yLTQuNi00LjYtNC42TDM4NCAxNjBjLTEuMiAwLTIuNC41LTMuMyAxLjNsLTU4LjQgNTguMWE0LjYgNC42IDAgMCAwIDMuMiA3LjhaIi8+PC9nPjwvc3ZnPg==", webUrl: "https://xverse.app", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/xverse-wallet/idnnbdplmphpflfnlkomgpfbpcgelopg", googlePlayStoreUrl: "https://play.google.com/store/apps/details?id=com.secretkeylabs.xverse", iOSAppStoreUrl: "https://apps.apple.com/app/xverse-bitcoin-web3-wallet/id1552272513", mozillaAddOnsUrl: "https://www.xverse.app/download" }, { id: "AsignaProvider", name: "Asigna Multisig", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iIzAwMDEwMCIgZD0iTTAgMGgzMnYzMkgweiIvPjxwYXRoIGZpbGw9InVybCgjYSkiIGQ9Ik0xNS4xMSA1LjU1YTMgMyAwIDAgMC0xLjgyIDEuM2wtLjA1LjA4LS40My43Mi0uMDcuMTEtLjUuODUtLjA1LjA5LTEuMjkgMi4xOC0uMDQuMDctLjQ3LjgtLjA2LjEtLjQ2Ljc4LS4wNy4xMS0xLjYzIDIuNzYtLjA3LjExLS4zOC42Ni0uMDUuMDgtLjczIDEuMjQtLjM1LjYtLjQuNjctLjA1LjA5TDUuMSAyMC43bC0uMTEuMTgtLjE0LjIzLS4wNy4xMy0uMzMuNTUtLjA0LjA3di4wMWExLjI2IDEuMjYgMCAwIDAtLjE0LjQ3IDEuMzEgMS4zMSAwIDAgMCAxLjI0IDEuNGgxLjVsLjA1LS4wNi4wNC0uMDYuODctMS4yMS4wNS0uMDguNzctMS4wNy4wNS0uMDcuNC0uNTcuMDUtLjA2LjI0LS4zNGExLjUyIDEuNTIgMCAwIDEgMS4zOS0uNjIgMS41IDEuNSAwIDAgMSAuNjQuMiAxLjQ3IDEuNDcgMCAwIDEgLjczIDEuMjcgMS40NCAxLjQ0IDAgMCAxLS4yNy44NGwtLjYzLjg4LS4wNS4wNy0uMzIuNDUtLjA2LjA4LS4wOC4xMi0uMTIuMTYtLjA1LjA4aDIuMTNhMi4zMiAyLjMyIDAgMCAwIDEuNzctLjk2bDEuMTgtMS42My43Ny0xLjA4IDEuMy0xLjhhMS4yNCAxLjI0IDAgMCAxIC41NS0uNDNsLjA4LS4wM2ExLjMgMS4zIDAgMCAxIC4zLS4wNiAxLjI4IDEuMjggMCAwIDEgMS4xNS41NGwuMTEuMmExLjEzIDEuMTMgMCAwIDEgLjEuNDEgMS4xOSAxLjE5IDAgMCAxLS4yMy43N2wtLjAzLjA1LS41Ny44LS43Ljk4LS4yNy4zN2ExLjIyIDEuMjIgMCAwIDAtLjIuNSAxLjA1IDEuMDUgMCAwIDAtLjAyLjIzdi4wNmExLjE3IDEuMTcgMCAwIDAgLjE0LjQzbC4wMi4wNS4wNy4xYTEuNDQgMS40NCAwIDAgMCAuMS4xMWwuMDUuMDYuMDEuMDFhMS44IDEuOCAwIDAgMCAuMTQuMWMwIC4wMi4wMi4wMy4wNC4wM2ExIDEgMCAwIDAgLjA4LjA1bC4wNy4wNGExLjI1IDEuMjUgMCAwIDAgLjUuMWg2LjljLjEgMCAuMi0uMDEuMjktLjAzbC4wNi0uMDJhMS4yNyAxLjI3IDAgMCAwIC4yNy0uMS41Ny41NyAwIDAgMCAuMDctLjAzIDEuMjEgMS4yMSAwIDAgMCAuMjYtLjE5bC4wOC0uMDdhLjkyLjkyIDAgMCAwIC4xNS0uMTkgMS41NSAxLjU1IDAgMCAwIC4wOS0uMTdsLjAyLS4wNWExLjIyIDEuMjIgMCAwIDAgLjA4LS4yNnYtLjA0bC4wMi0uMDh2LS4wOGExLjMyIDEuMzIgMCAwIDAtLjItLjc0bC0xLjYtMi42NC0uMDYtLjEtLjItLjMyLS4zMy0uNTR2LS4wMWwtLjA1LS4wOC0xLjMtMi4xNS0uMDctLjEtLjA0LS4wNi0uOC0xLjMyLS4wNC0uMDctLjItLjM0LS4xLS4xNC0uMS0uMTYtLjUzLS45LS4xMy0uMi0uMDktLjE0LTIuMTctMy41Ny0uMDQtLjA3LS43Mi0xLjE5LS4wNS0uMDctLjQtLjY1YTIuNjUgMi42NSAwIDAgMC0uMy0uNCAyLjk2IDIuOTYgMCAwIDAtLjk3LS43NCAzLjA0IDMuMDQgMCAwIDAtMS4zLS4zYy0uMjUgMC0uNS4wNC0uNzQuMVoiLz48cGF0aCBmaWxsPSJ1cmwoI2IpIiBkPSJNMTkgMTYuM2E1LjQ1IDUuNDUgMCAwIDAtLjgzIDEuNTZsLS4wNC4xNWExLjM2IDEuMzYgMCAwIDEgLjI4LS4xNiAxLjI0IDEuMjQgMCAwIDEgLjM4LS4wOGguMWExLjI4IDEuMjggMCAwIDEgMS4wNS41NGMuMDQuMDYuMDguMTMuMS4yYTEuMjQgMS4yNCAwIDAgMSAuMDkuMjcgMS4xOSAxLjE5IDAgMCAxLS4yLjkxbC0uMDQuMDUtLjU3Ljc5LS43Ljk5LS4yNy4zN2ExLjIzIDEuMjMgMCAwIDAtLjIuNDIgMS4wNiAxLjA2IDAgMCAwLS4wMi4zMXYuMDZhMS4xNyAxLjE3IDAgMCAwIC4xNi40Ny45My45MyAwIDAgMCAuMDcuMSAxLjUgMS41IDAgMCAwIC4xLjEybC4wNS4wNmguMDFhMS45NCAxLjk0IDAgMCAwIC4wOS4wOCAxIDEgMCAwIDAgLjE3LjFsLjA3LjA0YTEuMjUgMS4yNSAwIDAgMCAuNS4xaDYuOWMuMSAwIC4yIDAgLjI4LS4wMmwuMDctLjAyYTEuMzIgMS4zMiAwIDAgMCAuMzQtLjEzbC4xNi0uMS4wMy0uMDNhMS4yOSAxLjI5IDAgMCAwIC4yLS4yIDIuNDMgMi40MyAwIDAgMCAuMTItLjE3Yy4wMy0uMDMuMDUtLjA4LjA3LS4xMmwuMDItLjA1YTEuMjEgMS4yMSAwIDAgMCAuMDktLjN2LS4wOGwuMDEtLjA5YTEuMzIgMS4zMiAwIDAgMC0uMi0uNzNsLTEuNi0yLjY0LS4wNi0uMS0uMi0uMzItLjMzLS41NHYtLjAybC0uMDUtLjA3LTEuMy0yLjE1LS4xMi0uMDctLjA3LS4wNGE0Ljk0IDQuOTQgMCAwIDAtMi40Ni0uNjdjLTEuMDMgMC0xLjc2LjU3LTIuMjYgMS4yWiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMi4yOSAyMS4wOGMwIC4yOS0uMDkuNTgtLjI3Ljg0bC0xLjMxIDEuODRIN2wyLjUyLTMuNTNhMS41NCAxLjU0IDAgMCAxIDIuMS0uMzZjLjQzLjI4LjY2Ljc0LjY2IDEuMloiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMTEuMTYgMjEuMjVhLjU2LjU2IDAgMCAxLS41Ny41NS41Ni41NiAwIDAgMS0uNTctLjU2LjU2LjU2IDAgMCAxIC41Ny0uNTUuNTYuNTYgMCAwIDEgLjU3LjU2WiIvPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYSIgeDE9IjE1LjIzIiB4Mj0iMTkuMyIgeTE9IjI1Ljc4IiB5Mj0iNi4xMSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM2NTIyRjQiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzlCNkJGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0E1ODVGRiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJiIiB4MT0iMjIuNTkiIHgyPSIyNC44IiB5MT0iMjQuNzEiIHkyPSIxNS41MyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM0MjFGOEIiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzcyMzBGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzk3NzNGRiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPg==", webUrl: "https://asigna.io", chromeWebStoreUrl: "https://stx.asigna.io/" }];
function O8(e, t = !0) {
  return function(n, r) {
    var s;
    if (r) return e(n, r);
    let o = mi(), i = vb();
    if (o && i) return e(n, i);
    if (typeof window > "u") return;
    w8();
    let a = (s = n == null ? void 0 : n.defaultProviders) != null ? s : U8, c = C3(a), d = document.createElement("connect-modal");
    d.defaultProviders = a, d.installedProviders = c, d.persistSelection = t;
    let f = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let u = () => {
      d.remove(), document.body.style.overflow = f;
    };
    d.callback = (y) => {
      u(), e(n, y);
    }, d.cancelCallback = () => {
      var y;
      u(), (y = n.onCancel) == null || y.call(n);
    }, document.body.appendChild(d);
    let g = (y) => {
      y.key === "Escape" && (document.removeEventListener("keydown", g), d.remove());
    };
    document.addEventListener("keydown", g);
  };
}
var sl = O8(T8);
function Vo(e, t, n) {
  return Bh(ir(e, t), n);
}
function ir(e, t) {
  let n = e;
  if (typeof n == "number") {
    if (!Number.isInteger(n))
      throw new RangeError("Invalid value. Values of type 'number' must be an integer.");
    if (n > Number.MAX_SAFE_INTEGER)
      throw new RangeError(`Invalid value. Values of type 'number' must be less than or equal to ${Number.MAX_SAFE_INTEGER}. For larger values, try using a BigInt instead.`);
    return BigInt(n);
  }
  if (typeof n == "string")
    if (n.toLowerCase().startsWith("0x")) {
      let r = n.slice(2);
      r = r.padStart(r.length + r.length % 2, "0"), n = tn(r);
    } else
      try {
        return BigInt(n);
      } catch (r) {
        if (r instanceof SyntaxError)
          throw new RangeError(`Invalid value. String integer '${n}' is not finite.`);
      }
  if (typeof n == "bigint")
    return n;
  if (n instanceof Uint8Array)
    if (t) {
      const r = j8(BigInt(`0x${dt(n)}`), BigInt(n.byteLength * 8));
      return BigInt(r.toString());
    } else
      return BigInt(`0x${dt(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function ug(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof e}`);
  return BigInt(`0x${e}`);
}
function $c(e, t = 8) {
  return (typeof e == "bigint" ? e : ir(e, !1)).toString(16).padStart(t * 2, "0");
}
function Eu(e) {
  return parseInt(e, 16);
}
function Bh(e, t = 16) {
  const n = $c(e, t);
  return tn(n);
}
function D8(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
function F8(e, t) {
  return e & BigInt(1) << t;
}
function j8(e, t) {
  return F8(e, t - BigInt(1)) ? e - (BigInt(1) << t) : e;
}
const R8 = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function dt(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += R8[n];
  return t;
}
function tn(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof e}`);
  e = e.startsWith("0x") || e.startsWith("0X") ? e.slice(2) : e;
  const t = e.length % 2 ? `0${e}` : e, n = new Uint8Array(t.length / 2);
  for (let r = 0; r < n.length; r++) {
    const s = r * 2, o = t.slice(s, s + 2), i = Number.parseInt(o, 16);
    if (Number.isNaN(i) || i < 0)
      throw new Error("Invalid byte sequence");
    n[r] = i;
  }
  return n;
}
function Na(e) {
  return new TextEncoder().encode(e);
}
function _h(e) {
  return new TextDecoder().decode(e);
}
function Ib(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function z8(e) {
  return String.fromCharCode.apply(null, e);
}
function V8(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function dg(e) {
  if (e.some(V8))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function ku(...e) {
  if (!e.every((r) => r instanceof Uint8Array))
    throw new Error("Uint8Array list expected");
  if (e.length === 1)
    return e[0];
  const t = e.reduce((r, s) => r + s.length, 0), n = new Uint8Array(t);
  for (let r = 0, s = 0; r < e.length; r++) {
    const o = e[r];
    n.set(o, s), s += o.length;
  }
  return n;
}
function mn(e) {
  return ku(...e.map((t) => typeof t == "number" ? dg([t]) : t instanceof Array ? dg(t) : t));
}
var fg;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(fg || (fg = {}));
var hg;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(hg || (hg = {}));
var pg;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(pg || (pg = {}));
const Lb = 33, id = 32;
function G8(e) {
  if (e.length < id * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const t = e.slice(0, 2), n = e.slice(2, 2 + id * 2), r = e.slice(2 + id * 2);
  return {
    recoveryId: Eu(t),
    r: n,
    s: r
  };
}
function K8(e) {
  const t = typeof e == "string" ? tn(e) : e;
  if (t.length != 32 && t.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${t.length}`);
  if (t.length == 33 && t[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return t;
}
function X8(e, t) {
  return (e[t + 0] << 8 | e[t + 1]) >>> 0;
}
function Y8(e, t, n = 0) {
  return e[n + 0] = t >>> 8, e[n + 1] = t >>> 0, e;
}
function q8(e, t) {
  return e[t];
}
function W8(e, t, n = 0) {
  return e[n] = t, e;
}
function Z8(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function ki(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
var mf;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(mf || (mf = {}));
const J8 = mf.Mainnet, Q8 = 128, e5 = 128, Cb = 16, ui = 32, bf = 80, $u = 65, t5 = 32, n5 = 64, Vl = 34;
var Le;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.AssetInfo = 4] = "AssetInfo", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(Le || (Le = {}));
var lt;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(lt || (lt = {}));
var xf;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3";
})(xf || (xf = {}));
var gr;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(gr || (gr = {}));
const vl = ["onChainOnly", "offChainOnly", "any"], gg = {
  [vl[0]]: gr.OnChainOnly,
  [vl[1]]: gr.OffChainOnly,
  [vl[2]]: gr.Any,
  [gr.OnChainOnly]: gr.OnChainOnly,
  [gr.OffChainOnly]: gr.OffChainOnly,
  [gr.Any]: gr.Any
};
function r5(e) {
  if (e in gg)
    return gg[e];
  throw new Error(`Invalid anchor mode "${e}", must be one of: ${vl.join(", ")}`);
}
var Gl;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Gl || (Gl = {}));
Gl.Mainnet;
var Aa;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny";
})(Aa || (Aa = {}));
var yr;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(yr || (yr = {}));
var fn;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(fn || (fn = {}));
var Rt;
(function(e) {
  e[e.SerializeP2PKH = 0] = "SerializeP2PKH", e[e.SerializeP2SH = 1] = "SerializeP2SH", e[e.SerializeP2WPKH = 2] = "SerializeP2WPKH", e[e.SerializeP2WSH = 3] = "SerializeP2WSH", e[e.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", e[e.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(Rt || (Rt = {}));
var Kl;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Kl || (Kl = {}));
var sn;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(sn || (sn = {}));
var hc;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(hc || (hc = {}));
var Sf;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend";
})(Sf || (Sf = {}));
var pc;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(pc || (pc = {}));
var yg;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(yg || (yg = {}));
var wg;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.TooMuchChaining = "TooMuchChaining", e.ConflictingNonceInMempool = "ConflictingNonceInMempool", e.BadTransactionVersion = "BadTransactionVersion", e.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", e.TransferAmountMustBePositive = "TransferAmountMustBePositive", e.ServerFailureDatabase = "ServerFailureDatabase", e.EstimatorError = "EstimatorError", e.TemporarilyBlacklisted = "TemporarilyBlacklisted", e.ServerFailureOther = "ServerFailureOther";
})(wg || (wg = {}));
function vf(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function s5(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function Tb(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function o5(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  vf(e.outputLen), vf(e.blockLen);
}
function i5(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function a5(e, t) {
  Tb(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const ii = {
  number: vf,
  bool: s5,
  bytes: Tb,
  hash: o5,
  exists: i5,
  output: a5
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const ad = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), gs = (e, t) => e << 32 - t | e >>> t, c5 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!c5)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function l5(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function Mh(e) {
  if (typeof e == "string" && (e = l5(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let Bb = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Hi(e) {
  const t = (r) => e().update(Mh(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function u5(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + c, i, r), e.setUint32(t + d, a, r);
}
class Nh extends Bb {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = ad(this.buffer);
  }
  update(t) {
    ii.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = Mh(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = ad(t);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    ii.exists(this), ii.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    u5(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = ad(t), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, f[u], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: a } = this;
    return t.length = s, t.pos = a, t.finished = o, t.destroyed = i, s % n && t.buffer.set(r), t;
  }
}
const d5 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), _b = Uint8Array.from({ length: 16 }, (e, t) => t), f5 = _b.map((e) => (9 * e + 5) % 16);
let Hh = [_b], Ph = [f5];
for (let e = 0; e < 4; e++)
  for (let t of [Hh, Ph])
    t.push(t[e].map((n) => d5[n]));
const Mb = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), h5 = Hh.map((e, t) => e.map((n) => Mb[t][n])), p5 = Ph.map((e, t) => e.map((n) => Mb[t][n])), g5 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), y5 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), ol = (e, t) => e << t | e >>> 32 - t;
function mg(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const il = new Uint32Array(16);
class w5 extends Nh {
  constructor() {
    super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
  }
  get() {
    const { h0: t, h1: n, h2: r, h3: s, h4: o } = this;
    return [t, n, r, s, o];
  }
  set(t, n, r, s, o) {
    this.h0 = t | 0, this.h1 = n | 0, this.h2 = r | 0, this.h3 = s | 0, this.h4 = o | 0;
  }
  process(t, n) {
    for (let y = 0; y < 16; y++, n += 4)
      il[y] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, c = a, d = this.h3 | 0, f = d, u = this.h4 | 0, g = u;
    for (let y = 0; y < 5; y++) {
      const S = 4 - y, x = g5[y], I = y5[y], P = Hh[y], T = Ph[y], A = h5[y], k = p5[y];
      for (let _ = 0; _ < 16; _++) {
        const G = ol(r + mg(y, o, a, d) + il[P[_]] + x, A[_]) + u | 0;
        r = u, u = d, d = ol(a, 10) | 0, a = o, o = G;
      }
      for (let _ = 0; _ < 16; _++) {
        const G = ol(s + mg(S, i, c, f) + il[T[_]] + I, k[_]) + g | 0;
        s = g, g = f, f = ol(c, 10) | 0, c = i, i = G;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + c | 0);
  }
  roundClean() {
    il.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
}
const m5 = Hi(() => new w5()), b5 = (e, t, n) => e & t ^ ~e & n, x5 = (e, t, n) => e & t ^ e & n ^ t & n, S5 = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]), Co = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), To = new Uint32Array(64);
let Nb = class extends Nh {
  constructor() {
    super(64, 32, 8, !1), this.A = Co[0] | 0, this.B = Co[1] | 0, this.C = Co[2] | 0, this.D = Co[3] | 0, this.E = Co[4] | 0, this.F = Co[5] | 0, this.G = Co[6] | 0, this.H = Co[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: c } = this;
    return [t, n, r, s, o, i, a, c];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = c | 0;
  }
  process(t, n) {
    for (let u = 0; u < 16; u++, n += 4)
      To[u] = t.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = To[u - 15], y = To[u - 2], S = gs(g, 7) ^ gs(g, 18) ^ g >>> 3, x = gs(y, 17) ^ gs(y, 19) ^ y >>> 10;
      To[u] = x + To[u - 7] + S + To[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const g = gs(a, 6) ^ gs(a, 11) ^ gs(a, 25), y = f + g + b5(a, c, d) + S5[u] + To[u] | 0, x = (gs(r, 2) ^ gs(r, 13) ^ gs(r, 22)) + x5(r, s, o) | 0;
      f = d, d = c, c = a, a = i + y | 0, i = o, o = s, s = r, r = y + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, c, d, f);
  }
  roundClean() {
    To.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
};
class v5 extends Nb {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
}
const Uh = Hi(() => new Nb());
Hi(() => new v5());
const al = BigInt(2 ** 32 - 1), Af = BigInt(32);
function Hb(e, t = !1) {
  return t ? { h: Number(e & al), l: Number(e >> Af & al) } : { h: Number(e >> Af & al) | 0, l: Number(e & al) | 0 };
}
function A5(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = Hb(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const E5 = (e, t) => BigInt(e >>> 0) << Af | BigInt(t >>> 0), k5 = (e, t, n) => e >>> n, $5 = (e, t, n) => e << 32 - n | t >>> n, I5 = (e, t, n) => e >>> n | t << 32 - n, L5 = (e, t, n) => e << 32 - n | t >>> n, C5 = (e, t, n) => e << 64 - n | t >>> n - 32, T5 = (e, t, n) => e >>> n - 32 | t << 64 - n, B5 = (e, t) => t, _5 = (e, t) => e, M5 = (e, t, n) => e << n | t >>> 32 - n, N5 = (e, t, n) => t << n | e >>> 32 - n, H5 = (e, t, n) => t << n - 32 | e >>> 64 - n, P5 = (e, t, n) => e << n - 32 | t >>> 64 - n;
function U5(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const O5 = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), D5 = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, F5 = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), j5 = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, R5 = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), z5 = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, ot = {
  fromBig: Hb,
  split: A5,
  toBig: E5,
  shrSH: k5,
  shrSL: $5,
  rotrSH: I5,
  rotrSL: L5,
  rotrBH: C5,
  rotrBL: T5,
  rotr32H: B5,
  rotr32L: _5,
  rotlSH: M5,
  rotlSL: N5,
  rotlBH: H5,
  rotlBL: P5,
  add: U5,
  add3L: O5,
  add3H: D5,
  add4L: F5,
  add4H: j5,
  add5H: z5,
  add5L: R5
}, [V5, G5] = ot.split([
  "0x428a2f98d728ae22",
  "0x7137449123ef65cd",
  "0xb5c0fbcfec4d3b2f",
  "0xe9b5dba58189dbbc",
  "0x3956c25bf348b538",
  "0x59f111f1b605d019",
  "0x923f82a4af194f9b",
  "0xab1c5ed5da6d8118",
  "0xd807aa98a3030242",
  "0x12835b0145706fbe",
  "0x243185be4ee4b28c",
  "0x550c7dc3d5ffb4e2",
  "0x72be5d74f27b896f",
  "0x80deb1fe3b1696b1",
  "0x9bdc06a725c71235",
  "0xc19bf174cf692694",
  "0xe49b69c19ef14ad2",
  "0xefbe4786384f25e3",
  "0x0fc19dc68b8cd5b5",
  "0x240ca1cc77ac9c65",
  "0x2de92c6f592b0275",
  "0x4a7484aa6ea6e483",
  "0x5cb0a9dcbd41fbd4",
  "0x76f988da831153b5",
  "0x983e5152ee66dfab",
  "0xa831c66d2db43210",
  "0xb00327c898fb213f",
  "0xbf597fc7beef0ee4",
  "0xc6e00bf33da88fc2",
  "0xd5a79147930aa725",
  "0x06ca6351e003826f",
  "0x142929670a0e6e70",
  "0x27b70a8546d22ffc",
  "0x2e1b21385c26c926",
  "0x4d2c6dfc5ac42aed",
  "0x53380d139d95b3df",
  "0x650a73548baf63de",
  "0x766a0abb3c77b2a8",
  "0x81c2c92e47edaee6",
  "0x92722c851482353b",
  "0xa2bfe8a14cf10364",
  "0xa81a664bbc423001",
  "0xc24b8b70d0f89791",
  "0xc76c51a30654be30",
  "0xd192e819d6ef5218",
  "0xd69906245565a910",
  "0xf40e35855771202a",
  "0x106aa07032bbd1b8",
  "0x19a4c116b8d2d0c8",
  "0x1e376c085141ab53",
  "0x2748774cdf8eeb99",
  "0x34b0bcb5e19b48a8",
  "0x391c0cb3c5c95a63",
  "0x4ed8aa4ae3418acb",
  "0x5b9cca4f7763e373",
  "0x682e6ff3d6b2b8a3",
  "0x748f82ee5defb2fc",
  "0x78a5636f43172f60",
  "0x84c87814a1f0ab72",
  "0x8cc702081a6439ec",
  "0x90befffa23631e28",
  "0xa4506cebde82bde9",
  "0xbef9a3f7b2c67915",
  "0xc67178f2e372532b",
  "0xca273eceea26619c",
  "0xd186b8c721c0c207",
  "0xeada7dd6cde0eb1e",
  "0xf57d4f7fee6ed178",
  "0x06f067aa72176fba",
  "0x0a637dc5a2c898a6",
  "0x113f9804bef90dae",
  "0x1b710b35131c471b",
  "0x28db77f523047d84",
  "0x32caab7b40c72493",
  "0x3c9ebe0a15c9bebc",
  "0x431d67c49c100d4c",
  "0x4cc5d4becb3e42b6",
  "0x597f299cfc657e2a",
  "0x5fcb6fab3ad6faec",
  "0x6c44198c4a475817"
].map((e) => BigInt(e))), Bo = new Uint32Array(80), _o = new Uint32Array(80);
class Iu extends Nh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: f, Fh: u, Fl: g, Gh: y, Gl: S, Hh: x, Hl: I } = this;
    return [t, n, r, s, o, i, a, c, d, f, u, g, y, S, x, I];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c, d, f, u, g, y, S, x, I) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = y | 0, this.Gl = S | 0, this.Hh = x | 0, this.Hl = I | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Bo[A] = t.getUint32(n), _o[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const k = Bo[A - 15] | 0, _ = _o[A - 15] | 0, G = ot.rotrSH(k, _, 1) ^ ot.rotrSH(k, _, 8) ^ ot.shrSH(k, _, 7), J = ot.rotrSL(k, _, 1) ^ ot.rotrSL(k, _, 8) ^ ot.shrSL(k, _, 7), q = Bo[A - 2] | 0, j = _o[A - 2] | 0, m = ot.rotrSH(q, j, 19) ^ ot.rotrBH(q, j, 61) ^ ot.shrSH(q, j, 6), L = ot.rotrSL(q, j, 19) ^ ot.rotrBL(q, j, 61) ^ ot.shrSL(q, j, 6), M = ot.add4L(J, L, _o[A - 7], _o[A - 16]), N = ot.add4H(M, G, m, Bo[A - 7], Bo[A - 16]);
      Bo[A] = N | 0, _o[A] = M | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: f, Eh: u, El: g, Fh: y, Fl: S, Gh: x, Gl: I, Hh: P, Hl: T } = this;
    for (let A = 0; A < 80; A++) {
      const k = ot.rotrSH(u, g, 14) ^ ot.rotrSH(u, g, 18) ^ ot.rotrBH(u, g, 41), _ = ot.rotrSL(u, g, 14) ^ ot.rotrSL(u, g, 18) ^ ot.rotrBL(u, g, 41), G = u & y ^ ~u & x, J = g & S ^ ~g & I, q = ot.add5L(T, _, J, G5[A], _o[A]), j = ot.add5H(q, P, k, G, V5[A], Bo[A]), m = q | 0, L = ot.rotrSH(r, s, 28) ^ ot.rotrBH(r, s, 34) ^ ot.rotrBH(r, s, 39), M = ot.rotrSL(r, s, 28) ^ ot.rotrBL(r, s, 34) ^ ot.rotrBL(r, s, 39), N = r & o ^ r & a ^ o & a, Z = s & i ^ s & c ^ i & c;
      P = x | 0, T = I | 0, x = y | 0, I = S | 0, y = u | 0, S = g | 0, { h: u, l: g } = ot.add(d | 0, f | 0, j | 0, m | 0), d = a | 0, f = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const z = ot.add3L(m, M, Z);
      r = ot.add3H(z, j, L, N), s = z | 0;
    }
    ({ h: r, l: s } = ot.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = ot.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = ot.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: f } = ot.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: g } = ot.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: y, l: S } = ot.add(this.Fh | 0, this.Fl | 0, y | 0, S | 0), { h: x, l: I } = ot.add(this.Gh | 0, this.Gl | 0, x | 0, I | 0), { h: P, l: T } = ot.add(this.Hh | 0, this.Hl | 0, P | 0, T | 0), this.set(r, s, o, i, a, c, d, f, u, g, y, S, x, I, P, T);
  }
  roundClean() {
    Bo.fill(0), _o.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}
class K5 extends Iu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}
class X5 extends Iu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}
class Y5 extends Iu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
}
Hi(() => new Iu());
Hi(() => new K5());
const q5 = Hi(() => new X5());
Hi(() => new Y5());
function Pb(e) {
  if (tn(e).byteLength != $u)
    throw Error("Invalid signature");
  return {
    type: Le.MessageSignature,
    data: e
  };
}
function Za(e, t) {
  return { type: Le.Address, version: e, hash160: t };
}
function sa(e) {
  return _i.c32address(e.version, e.hash160);
}
function $i(e, t, n) {
  const r = t || 1, s = n || Q8;
  if (Qb(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Le.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function Oh(e) {
  const t = _i.c32addressDecode(e);
  return {
    type: Le.Address,
    version: t[0],
    hash160: t[1]
  };
}
var le;
(function(e) {
  e[e.Int = 0] = "Int", e[e.UInt = 1] = "UInt", e[e.Buffer = 2] = "Buffer", e[e.BoolTrue = 3] = "BoolTrue", e[e.BoolFalse = 4] = "BoolFalse", e[e.PrincipalStandard = 5] = "PrincipalStandard", e[e.PrincipalContract = 6] = "PrincipalContract", e[e.ResponseOk = 7] = "ResponseOk", e[e.ResponseErr = 8] = "ResponseErr", e[e.OptionalNone = 9] = "OptionalNone", e[e.OptionalSome = 10] = "OptionalSome", e[e.List = 11] = "List", e[e.Tuple = 12] = "Tuple", e[e.StringASCII = 13] = "StringASCII", e[e.StringUTF8 = 14] = "StringUTF8";
})(le || (le = {}));
function W5(e) {
  if (e.type === le.PrincipalStandard)
    return sa(e.address);
  if (e.type === le.PrincipalContract)
    return `${sa(e.address)}.${e.contractName.content}`;
  throw new Error(`Unexpected principal data: ${JSON.stringify(e)}`);
}
function Ub(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return Q5(t, n);
  } else
    return Z5(e);
}
function Z5(e) {
  const t = Oh(e);
  return { type: le.PrincipalStandard, address: t };
}
function J5(e) {
  return { type: le.PrincipalStandard, address: e };
}
function Q5(e, t) {
  const n = Oh(e), r = $i(t);
  return Ob(n, r);
}
function Ob(e, t) {
  if (Na(t.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return { type: le.PrincipalContract, address: e, contractName: t };
}
function cd(e, t = !1) {
  switch (e.type) {
    case le.BoolTrue:
      return !0;
    case le.BoolFalse:
      return !1;
    case le.Int:
    case le.UInt:
      return t ? e.value.toString() : e.value;
    case le.Buffer:
      return `0x${dt(e.buffer)}`;
    case le.OptionalNone:
      return null;
    case le.OptionalSome:
      return Wr(e.value);
    case le.ResponseErr:
      return Wr(e.value);
    case le.ResponseOk:
      return Wr(e.value);
    case le.PrincipalStandard:
    case le.PrincipalContract:
      return W5(e);
    case le.List:
      return e.list.map((r) => Wr(r));
    case le.Tuple:
      const n = {};
      return Object.keys(e.data).forEach((r) => {
        n[r] = Wr(e.data[r]);
      }), n;
    case le.StringASCII:
      return e.data;
    case le.StringUTF8:
      return e.data;
  }
}
function Wr(e) {
  switch (e.type) {
    case le.ResponseErr:
      return { type: Uo(e), value: cd(e, !0), success: !1 };
    case le.ResponseOk:
      return { type: Uo(e), value: cd(e, !0), success: !0 };
    default:
      return { type: Uo(e), value: cd(e, !0) };
  }
}
function Uo(e) {
  switch (e.type) {
    case le.BoolTrue:
    case le.BoolFalse:
      return "bool";
    case le.Int:
      return "int";
    case le.UInt:
      return "uint";
    case le.Buffer:
      return `(buff ${e.buffer.length})`;
    case le.OptionalNone:
      return "(optional none)";
    case le.OptionalSome:
      return `(optional ${Uo(e.value)})`;
    case le.ResponseErr:
      return `(response UnknownType ${Uo(e.value)})`;
    case le.ResponseOk:
      return `(response ${Uo(e.value)} UnknownType)`;
    case le.PrincipalStandard:
    case le.PrincipalContract:
      return "principal";
    case le.List:
      return `(list ${e.list.length} ${e.list.length ? Uo(e.list[0]) : "UnknownType"})`;
    case le.Tuple:
      return `(tuple ${Object.keys(e.data).map((t) => `(${t} ${Uo(e.data[t])})`).join(" ")})`;
    case le.StringASCII:
      return `(string-ascii ${Ib(e.data).length})`;
    case le.StringUTF8:
      return `(string-utf8 ${Na(e.data).length})`;
  }
}
const Db = () => ({ type: le.BoolTrue }), Fb = () => ({ type: le.BoolFalse }), e6 = (e) => e ? Db() : Fb(), bg = BigInt("0xffffffffffffffffffffffffffffffff"), t6 = BigInt(0), xg = BigInt("0x7fffffffffffffffffffffffffffffff"), Sg = BigInt("-170141183460469231731687303715884105728"), n6 = (e) => {
  const t = ir(e, !0);
  if (t > xg)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${xg}`);
  if (t < Sg)
    throw new RangeError(`Cannot construct clarity integer form value less than ${Sg}`);
  return { type: le.Int, value: t };
}, Mn = (e) => {
  const t = ir(e, !1);
  if (t < t6)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (t > bg)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${bg}`);
  return { type: le.UInt, value: t };
}, jb = (e) => {
  if (e.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: le.Buffer, buffer: e };
};
function Rb() {
  return { type: le.OptionalNone };
}
function zb(e) {
  return { type: le.OptionalSome, value: e };
}
function r6(e) {
  return { type: le.ResponseErr, value: e };
}
function s6(e) {
  return { type: le.ResponseOk, value: e };
}
function o6(e) {
  return { type: le.List, list: e };
}
function _r(e) {
  for (const t in e)
    if (!Y6(t))
      throw new Error(`"${t}" is not a valid Clarity name`);
  return { type: le.Tuple, data: e };
}
const Et = (e) => ({ type: le.StringASCII, data: e }), i6 = (e) => ({ type: le.StringUTF8, data: e });
class Vb extends Bb {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, ii.hash(t);
    const r = Mh(n);
    if (this.iHash = t.create(), typeof this.iHash.update != "function")
      throw new TypeError("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const s = this.blockLen, o = new Uint8Array(s);
    o.set(r.length > s ? t.create().update(r).digest() : r);
    for (let i = 0; i < o.length; i++)
      o[i] ^= 54;
    this.iHash.update(o), this.oHash = t.create();
    for (let i = 0; i < o.length; i++)
      o[i] ^= 106;
    this.oHash.update(o), o.fill(0);
  }
  update(t) {
    return ii.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    ii.exists(this), ii.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
  }
  digest() {
    const t = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(t), t;
  }
  _cloneInto(t) {
    t || (t = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: a } = this;
    return t = t, t.finished = s, t.destroyed = o, t.blockLen = i, t.outputLen = a, t.oHash = n._cloneInto(t.oHash), t.iHash = r._cloneInto(t.iHash), t;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
}
const Gb = (e, t, n) => new Vb(e, t).update(n).digest();
Gb.create = (e, t) => new Vb(e, t);
hn.hmacSha256Sync = (e, ...t) => {
  const n = Gb.create(Uh, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function Ea(e) {
  return {
    type: Le.PublicKey,
    data: tn(e)
  };
}
function a6(e, t, n = sn.Compressed) {
  const r = G8(t.data), s = new Cr(ug(r.r), ug(r.s)), o = ut.fromSignature(e, s, r.recoveryId), i = n === sn.Compressed;
  return o.toHex(i);
}
function c6(e) {
  return { type: Le.PublicKey, data: e };
}
function Ha(e) {
  return !dt(e.data).startsWith("04");
}
function Xl(e) {
  return e.data.slice();
}
function l6(e) {
  const t = f6(e), n = vc(t.data.slice(0, 32), t.compressed);
  return Ea(dt(n));
}
function u6(e) {
  const t = typeof e == "string" ? e : dt(e), n = ut.fromHex(t).toHex(!0);
  return Ea(n);
}
function d6(e) {
  const t = typeof e == "string" ? e : dt(e), n = ut.fromHex(t).toHex(!1);
  return Ea(n);
}
function Ef(e) {
  const t = e.readUInt8(), n = t === 4 ? n5 : t5;
  return c6(mn([t, e.readBytes(n)]));
}
function f6(e) {
  const t = K8(e), n = t.length == Lb;
  return { data: t, compressed: n };
}
function h6(e, t) {
  const [n, r] = iu(t, e.data.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  const o = $c(r, 1) + Cr.fromHex(n).toCompactHex();
  return Pb(o);
}
function p6(e) {
  return l6(e.data);
}
function g6(e, t, n) {
  return typeof e == "string" && (e = Ub(e)), typeof n == "string" && (n = Eg(n)), {
    type: Le.Payload,
    payloadType: lt.TokenTransfer,
    recipient: e,
    amount: ir(t, !1),
    memo: n ?? Eg("")
  };
}
function y6(e, t, n, r) {
  return typeof e == "string" && (e = Oh(e)), typeof t == "string" && (t = $i(t)), typeof n == "string" && (n = $i(n)), {
    type: Le.Payload,
    payloadType: lt.ContractCall,
    contractAddress: e,
    contractName: t,
    functionName: n,
    functionArgs: r
  };
}
function vg(e, t, n) {
  return typeof e == "string" && (e = $i(e)), typeof t == "string" && (t = k6(t)), typeof n == "number" ? {
    type: Le.Payload,
    payloadType: lt.VersionedSmartContract,
    clarityVersion: n,
    contractName: e,
    codeBody: t
  } : {
    type: Le.Payload,
    payloadType: lt.SmartContract,
    contractName: e,
    codeBody: t
  };
}
function w6() {
  return { type: Le.Payload, payloadType: lt.PoisonMicroblock };
}
function Ag(e, t) {
  if (e.byteLength != ui)
    throw Error(`Coinbase buffer size must be ${ui} bytes`);
  return t != null ? {
    type: Le.Payload,
    payloadType: lt.CoinbaseToAltRecipient,
    coinbaseBytes: e,
    recipient: t
  } : {
    type: Le.Payload,
    payloadType: lt.Coinbase,
    coinbaseBytes: e
  };
}
function m6(e, t, n) {
  if (e.byteLength != ui)
    throw Error(`Coinbase buffer size must be ${ui} bytes`);
  if (n.byteLength != bf)
    throw Error(`VRF proof buffer size must be ${bf} bytes`);
  return {
    type: Le.Payload,
    payloadType: lt.NakamotoCoinbase,
    coinbaseBytes: e,
    recipient: t.type === le.OptionalSome ? t.value : void 0,
    vrfProof: n
  };
}
var kf;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended";
})(kf || (kf = {}));
function b6(e, t, n, r, s, o, i) {
  return {
    type: Le.Payload,
    payloadType: lt.TenureChange,
    tenureHash: e,
    previousTenureHash: t,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function Kb(e) {
  const t = [];
  switch (t.push(e.payloadType), e.payloadType) {
    case lt.TokenTransfer:
      t.push(gn(e.recipient)), t.push(Vo(e.amount, !1, 8)), t.push(Ds(e.memo));
      break;
    case lt.ContractCall:
      t.push(Ds(e.contractAddress)), t.push(Ds(e.contractName)), t.push(Ds(e.functionName));
      const n = new Uint8Array(4);
      ki(n, e.functionArgs.length, 0), t.push(n), e.functionArgs.forEach((r) => {
        t.push(gn(r));
      });
      break;
    case lt.SmartContract:
      t.push(Ds(e.contractName)), t.push(Ds(e.codeBody));
      break;
    case lt.VersionedSmartContract:
      t.push(e.clarityVersion), t.push(Ds(e.contractName)), t.push(Ds(e.codeBody));
      break;
    case lt.PoisonMicroblock:
      break;
    case lt.Coinbase:
      t.push(e.coinbaseBytes);
      break;
    case lt.CoinbaseToAltRecipient:
      t.push(e.coinbaseBytes), t.push(gn(e.recipient));
      break;
    case lt.NakamotoCoinbase:
      t.push(e.coinbaseBytes), t.push(gn(e.recipient ? zb(e.recipient) : Rb())), t.push(e.vrfProof);
      break;
    case lt.TenureChange:
      t.push(tn(e.tenureHash)), t.push(tn(e.previousTenureHash)), t.push(tn(e.burnViewHash)), t.push(tn(e.previousTenureEnd)), t.push(ki(new Uint8Array(4), e.previousTenureBlocks)), t.push(W8(new Uint8Array(1), e.cause)), t.push(tn(e.publicKeyHash));
      break;
  }
  return mn(t);
}
function x6(e) {
  switch (e.readUInt8Enum(lt, (n) => {
    throw new Error(`Cannot recognize PayloadType: ${n}`);
  })) {
    case lt.TokenTransfer:
      const n = Rr(e), r = ir(e.readBytes(8), !1), s = Yb(e);
      return g6(n, r, s);
    case lt.ContractCall:
      const o = ka(e), i = jr(e), a = jr(e), c = [], d = e.readUInt32BE();
      for (let A = 0; A < d; A++) {
        const k = Rr(e);
        c.push(k);
      }
      return y6(o, i, a, c);
    case lt.SmartContract:
      const f = jr(e), u = jr(e, 4, 1e5);
      return vg(f, u);
    case lt.VersionedSmartContract: {
      const A = e.readUInt8Enum(xf, (G) => {
        throw new Error(`Cannot recognize ClarityVersion: ${G}`);
      }), k = jr(e), _ = jr(e, 4, 1e5);
      return vg(k, _, A);
    }
    case lt.PoisonMicroblock:
      return w6();
    case lt.Coinbase: {
      const A = e.readBytes(ui);
      return Ag(A);
    }
    case lt.CoinbaseToAltRecipient: {
      const A = e.readBytes(ui), k = Rr(e);
      return Ag(A, k);
    }
    case lt.NakamotoCoinbase: {
      const A = e.readBytes(ui), k = Rr(e), _ = e.readBytes(bf);
      return m6(A, k, _);
    }
    case lt.TenureChange:
      const g = dt(e.readBytes(20)), y = dt(e.readBytes(20)), S = dt(e.readBytes(20)), x = dt(e.readBytes(32)), I = e.readUInt32BE(), P = e.readUInt8Enum(kf, (A) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${A}`);
      }), T = dt(e.readBytes(20));
      return b6(g, y, S, x, I, P, T);
  }
}
class Lu extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}
class ti extends Lu {
  constructor(t) {
    super(t);
  }
}
class Lr extends Lu {
  constructor(t) {
    super(t);
  }
}
class Yl extends Lu {
  constructor(t) {
    super(t);
  }
}
class ai extends Lu {
  constructor(t) {
    super(t);
  }
}
var Zr;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(Zr || (Zr = {}));
function $f(e) {
  return Pb(dt(e.readBytes($u)));
}
function oa(e, t) {
  return {
    pubKeyEncoding: e,
    type: Le.TransactionAuthField,
    contents: t
  };
}
function S6(e) {
  const t = e.readUInt8Enum(Zr, (n) => {
    throw new Lr(`Could not read ${n} as AuthFieldType`);
  });
  switch (t) {
    case Zr.PublicKeyCompressed:
      return oa(sn.Compressed, Ef(e));
    case Zr.PublicKeyUncompressed:
      return oa(sn.Uncompressed, d6(Ef(e).data));
    case Zr.SignatureCompressed:
      return oa(sn.Compressed, $f(e));
    case Zr.SignatureUncompressed:
      return oa(sn.Uncompressed, $f(e));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(t)}`);
  }
}
function Dh(e) {
  return tn(e.data);
}
function v6(e) {
  const t = [];
  switch (e.contents.type) {
    case Le.PublicKey:
      t.push(e.pubKeyEncoding === sn.Compressed ? Zr.PublicKeyCompressed : Zr.PublicKeyUncompressed), t.push(Xl(u6(e.contents.data)));
      break;
    case Le.MessageSignature:
      t.push(e.pubKeyEncoding === sn.Compressed ? Zr.SignatureCompressed : Zr.SignatureUncompressed), t.push(Dh(e.contents));
      break;
  }
  return mn(t);
}
function Ds(e) {
  switch (e.type) {
    case Le.Address:
      return Ic(e);
    case Le.Principal:
      return Xb(e);
    case Le.LengthPrefixedString:
      return $a(e);
    case Le.MemoString:
      return $6(e);
    case Le.AssetInfo:
      return qb(e);
    case Le.PostCondition:
      return I6(e);
    case Le.PublicKey:
      return Xl(e);
    case Le.LengthPrefixedList:
      return Rh(e);
    case Le.Payload:
      return Kb(e);
    case Le.TransactionAuthField:
      return v6(e);
    case Le.MessageSignature:
      return Dh(e);
  }
}
function A6() {
  return {
    type: Le.Address,
    version: Kl.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function Fh(e, t, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((t === Rt.SerializeP2PKH || t === Rt.SerializeP2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((t === Rt.SerializeP2WPKH || t === Rt.SerializeP2WSH || t === Rt.SerializeP2WSHNonSequential) && !r.every(Ha))
    throw Error("Public keys must be compressed for segwit");
  switch (t) {
    case Rt.SerializeP2PKH:
      return Za(e, V6(r[0].data));
    case Rt.SerializeP2WPKH:
      return Za(e, G6(r[0].data));
    case Rt.SerializeP2SH:
    case Rt.SerializeP2SHNonSequential:
      return Za(e, K6(n, r.map(Xl)));
    case Rt.SerializeP2WSH:
    case Rt.SerializeP2WSHNonSequential:
      return Za(e, X6(n, r.map(Xl)));
  }
}
function Ic(e) {
  const t = [];
  return t.push(tn($c(e.version, 1))), t.push(tn(e.hash160)), mn(t);
}
function ka(e) {
  const t = Eu(dt(e.readBytes(1))), n = dt(e.readBytes(20));
  return { type: Le.Address, version: t, hash160: n };
}
function Xb(e) {
  const t = [];
  return t.push(e.prefix), t.push(Ic(e.address)), e.prefix === pc.Contract && t.push($a(e.contractName)), mn(t);
}
function E6(e) {
  const t = e.readUInt8Enum(pc, (s) => {
    throw new Lr(`Unexpected Principal payload type: ${s}`);
  }), n = ka(e);
  if (t === pc.Standard)
    return { type: Le.Principal, prefix: t, address: n };
  const r = jr(e);
  return {
    type: Le.Principal,
    prefix: t,
    address: n,
    contractName: r
  };
}
function $a(e) {
  const t = [], n = Na(e.content), r = n.byteLength;
  return t.push(tn($c(r, e.lengthPrefixBytes))), t.push(n), mn(t);
}
function jr(e, t, n) {
  t = t || 1;
  const r = Eu(dt(e.readBytes(t))), s = _h(e.readBytes(r));
  return $i(s, t, n ?? 128);
}
function k6(e) {
  return $i(e, 4, 1e5);
}
function Eg(e) {
  if (e && Qb(e, Vl))
    throw new Error(`Memo exceeds maximum length of ${Vl} bytes`);
  return { type: Le.MemoString, content: e };
}
function $6(e) {
  const t = [], n = Na(e.content), r = z6(dt(n), Vl * 2);
  return t.push(tn(r)), mn(t);
}
function Yb(e) {
  let t = _h(e.readBytes(Vl));
  return t = t.replace(/\u0000*$/, ""), { type: Le.MemoString, content: t };
}
function qb(e) {
  const t = [];
  return t.push(Ic(e.address)), t.push($a(e.contractName)), t.push($a(e.assetName)), mn(t);
}
function If(e) {
  return {
    type: Le.AssetInfo,
    address: ka(e),
    contractName: jr(e),
    assetName: jr(e)
  };
}
function jh(e, t) {
  return {
    type: Le.LengthPrefixedList,
    lengthPrefixBytes: t || 4,
    values: e
  };
}
function Rh(e) {
  const t = e.values, n = [];
  n.push(tn($c(t.length, e.lengthPrefixBytes)));
  for (const r of t)
    n.push(Ds(r));
  return mn(n);
}
function Wb(e, t, n) {
  const r = Eu(dt(e.readBytes(4))), s = [];
  for (let o = 0; o < r; o++)
    switch (t) {
      case Le.Address:
        s.push(ka(e));
        break;
      case Le.LengthPrefixedString:
        s.push(jr(e));
        break;
      case Le.MemoString:
        s.push(Yb(e));
        break;
      case Le.AssetInfo:
        s.push(If(e));
        break;
      case Le.PostCondition:
        s.push(L6(e));
        break;
      case Le.PublicKey:
        s.push(Ef(e));
        break;
      case Le.TransactionAuthField:
        s.push(S6(e));
        break;
    }
  return jh(s, n);
}
function I6(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(Xb(e.principal)), (e.conditionType === yr.Fungible || e.conditionType === yr.NonFungible) && t.push(qb(e.assetInfo)), e.conditionType === yr.NonFungible && t.push(gn(e.assetName)), t.push(e.conditionCode), e.conditionType === yr.STX || e.conditionType === yr.Fungible) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new ti("The post-condition amount may not be larger than 8 bytes");
    t.push(Vo(e.amount, !1, 8));
  }
  return mn(t);
}
function L6(e) {
  const t = e.readUInt8Enum(yr, (i) => {
    throw new Lr(`Could not read ${i} as PostConditionType`);
  }), n = E6(e);
  let r, s, o;
  switch (t) {
    case yr.STX:
      return r = e.readUInt8Enum(hc, (a) => {
        throw new Lr(`Could not read ${a} as FungibleConditionCode`);
      }), o = BigInt(`0x${dt(e.readBytes(8))}`), {
        type: Le.PostCondition,
        conditionType: yr.STX,
        principal: n,
        conditionCode: r,
        amount: o
      };
    case yr.Fungible:
      return s = If(e), r = e.readUInt8Enum(hc, (a) => {
        throw new Lr(`Could not read ${a} as FungibleConditionCode`);
      }), o = BigInt(`0x${dt(e.readBytes(8))}`), {
        type: Le.PostCondition,
        conditionType: yr.Fungible,
        principal: n,
        conditionCode: r,
        amount: o,
        assetInfo: s
      };
    case yr.NonFungible:
      s = If(e);
      const i = Rr(e);
      return r = e.readUInt8Enum(Sf, (a) => {
        throw new Lr(`Could not read ${a} as FungibleConditionCode`);
      }), {
        type: Le.PostCondition,
        conditionType: yr.NonFungible,
        principal: n,
        conditionCode: r,
        assetInfo: s,
        assetName: i
      };
  }
}
function Is(e, t) {
  return mn([e, t]);
}
function C6(e) {
  return new Uint8Array([e.type]);
}
function T6(e) {
  return e.type === le.OptionalNone ? new Uint8Array([e.type]) : Is(e.type, gn(e.value));
}
function B6(e) {
  const t = new Uint8Array(4);
  return ki(t, e.buffer.length, 0), Is(e.type, ku(t, e.buffer));
}
function _6(e) {
  const t = Bh(D8(e.value, BigInt(e5)), Cb);
  return Is(e.type, t);
}
function M6(e) {
  const t = Bh(e.value, Cb);
  return Is(e.type, t);
}
function N6(e) {
  return Is(e.type, Ic(e.address));
}
function H6(e) {
  return Is(e.type, ku(Ic(e.address), $a(e.contractName)));
}
function P6(e) {
  return Is(e.type, gn(e.value));
}
function U6(e) {
  const t = [], n = new Uint8Array(4);
  ki(n, e.list.length, 0), t.push(n);
  for (const r of e.list) {
    const s = gn(r);
    t.push(s);
  }
  return Is(e.type, mn(t));
}
function O6(e) {
  const t = [], n = new Uint8Array(4);
  ki(n, Object.keys(e.data).length, 0), t.push(n);
  const r = Object.keys(e.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = $i(s);
    t.push($a(o));
    const i = gn(e.data[s]);
    t.push(i);
  }
  return Is(e.type, mn(t));
}
function Zb(e, t) {
  const n = [], r = t == "ascii" ? Ib(e.data) : Na(e.data), s = new Uint8Array(4);
  return ki(s, r.length, 0), n.push(s), n.push(r), Is(e.type, mn(n));
}
function D6(e) {
  return Zb(e, "ascii");
}
function F6(e) {
  return Zb(e, "utf8");
}
function gn(e) {
  switch (e.type) {
    case le.BoolTrue:
    case le.BoolFalse:
      return C6(e);
    case le.OptionalNone:
    case le.OptionalSome:
      return T6(e);
    case le.Buffer:
      return B6(e);
    case le.UInt:
      return M6(e);
    case le.Int:
      return _6(e);
    case le.PrincipalStandard:
      return N6(e);
    case le.PrincipalContract:
      return H6(e);
    case le.ResponseOk:
    case le.ResponseErr:
      return P6(e);
    case le.List:
      return U6(e);
    case le.Tuple:
      return O6(e);
    case le.StringASCII:
      return D6(e);
    case le.StringUTF8:
      return F6(e);
    default:
      throw new ti("Unable to serialize. Invalid Clarity Value.");
  }
}
function j6(e) {
  const t = Object.values(e).filter((r) => typeof r == "number"), n = new Set(t);
  return (r) => n.has(r);
}
const kg = /* @__PURE__ */ new Map();
function Jb(e, t) {
  const n = kg.get(e);
  if (n !== void 0)
    return n(t);
  const r = j6(e);
  return kg.set(e, r), Jb(e, t);
}
class rc {
  constructor(t) {
    this.consumed = 0, this.source = t;
  }
  readBytes(t) {
    const n = this.source.subarray(this.consumed, this.consumed + t);
    return this.consumed += t, n;
  }
  readUInt32BE() {
    return Z8(this.readBytes(4), 0);
  }
  readUInt8() {
    return q8(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return X8(this.readBytes(2), 0);
  }
  readBigUIntLE(t) {
    const n = this.readBytes(t).slice().reverse(), r = dt(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(t) {
    const n = this.readBytes(t), r = dt(n);
    return BigInt(`0x${r}`);
  }
  get readOffset() {
    return this.consumed;
  }
  set readOffset(t) {
    this.consumed = t;
  }
  get internalBytes() {
    return this.source;
  }
  readUInt8Enum(t, n) {
    const r = this.readUInt8();
    if (Jb(t, r))
      return r;
    throw n(r);
  }
}
function Rr(e) {
  let t;
  if (typeof e == "string") {
    const r = e.slice(0, 2).toLowerCase() === "0x";
    t = new rc(tn(r ? e.slice(2) : e));
  } else e instanceof Uint8Array ? t = new rc(e) : t = e;
  switch (t.readUInt8Enum(le, (r) => {
    throw new Lr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case le.Int:
      return n6(t.readBytes(16));
    case le.UInt:
      return Mn(t.readBytes(16));
    case le.Buffer:
      const r = t.readUInt32BE();
      return jb(t.readBytes(r));
    case le.BoolTrue:
      return Db();
    case le.BoolFalse:
      return Fb();
    case le.PrincipalStandard:
      const s = ka(t);
      return J5(s);
    case le.PrincipalContract:
      const o = ka(t), i = jr(t);
      return Ob(o, i);
    case le.ResponseOk:
      return s6(Rr(t));
    case le.ResponseErr:
      return r6(Rr(t));
    case le.OptionalNone:
      return Rb();
    case le.OptionalSome:
      return zb(Rr(t));
    case le.List:
      const a = t.readUInt32BE(), c = [];
      for (let x = 0; x < a; x++)
        c.push(Rr(t));
      return o6(c);
    case le.Tuple:
      const d = t.readUInt32BE(), f = {};
      for (let x = 0; x < d; x++) {
        const I = jr(t).content;
        if (I === void 0)
          throw new Lr('"content" is undefined');
        f[I] = Rr(t);
      }
      return _r(f);
    case le.StringASCII:
      const u = t.readUInt32BE(), g = z8(t.readBytes(u));
      return Et(g);
    case le.StringUTF8:
      const y = t.readUInt32BE(), S = _h(t.readBytes(y));
      return i6(S);
    default:
      throw new Lr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
const R6 = (e) => e.length % 2 == 0 ? e : `0${e}`, z6 = (e, t) => e.padEnd(t, "0"), Qb = (e, t) => e ? Na(e).length > t : !1;
function Lf(e) {
  return mm(e);
}
const gc = (e) => m5(Uh(e)), zh = (e) => dt(q5(e)), V6 = (e) => dt(gc(e)), G6 = (e) => {
  const t = gc(e), n = ku(new Uint8Array([0]), new Uint8Array([t.length]), t), r = gc(n);
  return dt(r);
}, K6 = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + t.length), n.push(174);
  const r = mn(n), s = gc(r);
  return dt(s);
}, X6 = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((c) => {
    n.push(c.length), n.push(c);
  }), n.push(80 + t.length), n.push(174);
  const r = mn(n), s = Uh(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = mn(o), a = gc(i);
  return dt(a);
};
function Y6(e) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(e) && e.length < 128;
}
function e1(e) {
  const t = gn(e);
  return `0x${dt(t)}`;
}
function q6(e) {
  return Rr(e);
}
const la = (e) => {
  try {
    return _i.c32addressDecode(e), !0;
  } catch {
    return !1;
  }
};
function Vh() {
  return {
    type: Le.MessageSignature,
    data: dt(new Uint8Array($u))
  };
}
function t1(e, t, n, r) {
  const s = Fh(0, e, 1, [Ea(t)]).hash160, o = Ha(Ea(t)) ? sn.Compressed : sn.Uncompressed;
  return {
    hashMode: e,
    signer: s,
    nonce: ir(n, !1),
    fee: ir(r, !1),
    keyEncoding: o,
    signature: Vh()
  };
}
function yc(e) {
  return "signature" in e;
}
function $g(e) {
  return e === Rt.SerializeP2SH || e === Rt.SerializeP2WSH;
}
function W6(e) {
  return e === Rt.SerializeP2SHNonSequential || e === Rt.SerializeP2WSHNonSequential;
}
function Ig(e) {
  const t = Lf(e);
  return t.nonce = 0, t.fee = 0, yc(t) ? t.signature = Vh() : t.fields = [], {
    ...t,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function Z6(e) {
  const t = [
    e.hashMode,
    tn(e.signer),
    Vo(e.nonce, !1, 8),
    Vo(e.fee, !1, 8),
    e.keyEncoding,
    Dh(e.signature)
  ];
  return mn(t);
}
function J6(e) {
  const t = [
    e.hashMode,
    tn(e.signer),
    Vo(e.nonce, !1, 8),
    Vo(e.fee, !1, 8)
  ], n = jh(e.fields);
  t.push(Rh(n));
  const r = new Uint8Array(2);
  return Y8(r, e.signaturesRequired, 0), t.push(r), mn(t);
}
function Q6(e, t) {
  const n = dt(t.readBytes(20)), r = BigInt(`0x${dt(t.readBytes(8))}`), s = BigInt(`0x${dt(t.readBytes(8))}`), o = t.readUInt8Enum(sn, (a) => {
    throw new Lr(`Could not parse ${a} as PubKeyEncoding`);
  });
  if (e === Rt.SerializeP2WPKH && o != sn.Compressed)
    throw new Lr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = $f(t);
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function e$(e, t) {
  const n = dt(t.readBytes(20)), r = BigInt("0x" + dt(t.readBytes(8))), s = BigInt("0x" + dt(t.readBytes(8))), o = Wb(t, Le.TransactionAuthField).values;
  let i = !1, a = 0;
  for (const d of o)
    switch (d.contents.type) {
      case Le.PublicKey:
        Ha(d.contents) || (i = !0);
        break;
      case Le.MessageSignature:
        if (d.pubKeyEncoding === sn.Uncompressed && (i = !0), a += 1, a === 65536)
          throw new ai("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const c = t.readUInt16BE();
  if (i && (e === Rt.SerializeP2WSH || e === Rt.SerializeP2WSHNonSequential))
    throw new ai("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: c
  };
}
function ld(e) {
  return yc(e) ? Z6(e) : J6(e);
}
function ud(e) {
  const t = e.readUInt8Enum(Rt, (n) => {
    throw new Lr(`Could not parse ${n} as AddressHashMode`);
  });
  return t === Rt.SerializeP2PKH || t === Rt.SerializeP2WPKH ? Q6(t, e) : e$(t, e);
}
function n1(e, t, n, r) {
  const o = e + dt(new Uint8Array([t])) + dt(Vo(n, !1, 8)) + dt(Vo(r, !1, 8));
  if (tn(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return zh(tn(o));
}
function r1(e, t, n) {
  const r = 33 + $u, s = Ha(t) ? sn.Compressed : sn.Uncompressed, o = e + R6(s.toString(16)) + n.data, i = tn(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return zh(i);
}
function t$(e, t, n, r, s) {
  const o = n1(e, t, n, r), i = h6(s, o), a = p6(s), c = r1(o, a, i);
  return {
    nextSig: i,
    nextSigHash: c
  };
}
function s1(e, t, n, r, s, o) {
  const i = n1(e, t, n, r), a = Ea(a6(i, o, s)), c = r1(i, a, o);
  return {
    pubKey: a,
    nextSigHash: c
  };
}
function n$() {
  const e = t1(Rt.SerializeP2PKH, "", 0, 0);
  return e.signer = A6().hash160, e.keyEncoding = sn.Compressed, e.signature = Vh(), e;
}
function Lg(e, t, n) {
  return yc(e) ? r$(e, t, n) : s$(e, t, n);
}
function r$(e, t, n) {
  const { pubKey: r, nextSigHash: s } = s1(t, n, e.fee, e.nonce, e.keyEncoding, e.signature), o = Fh(0, e.hashMode, 1, [r]).hash160;
  if (o !== e.signer)
    throw new ai(`Signer hash does not equal hash of public key(s): ${o} != ${e.signer}`);
  return s;
}
function s$(e, t, n) {
  const r = [];
  let s = t, o = !1, i = 0;
  for (const c of e.fields)
    switch (c.contents.type) {
      case Le.PublicKey:
        Ha(c.contents) || (o = !0), r.push(c.contents);
        break;
      case Le.MessageSignature:
        c.pubKeyEncoding === sn.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: f } = s1(s, n, e.fee, e.nonce, c.pubKeyEncoding, c.contents);
        if ($g(e.hashMode) && (s = f), r.push(d), i += 1, i === 65536)
          throw new ai("Too many signatures");
        break;
    }
  if ($g(e.hashMode) && i !== e.signaturesRequired || W6(e.hashMode) && i < e.signaturesRequired)
    throw new ai("Incorrect number of signatures");
  if (o && (e.hashMode === Rt.SerializeP2WSH || e.hashMode === Rt.SerializeP2WSHNonSequential))
    throw new ai("Uncompressed keys are not allowed in this hash mode");
  const a = Fh(0, e.hashMode, e.signaturesRequired, r).hash160;
  if (a !== e.signer)
    throw new ai(`Signer hash does not equal hash of public key(s): ${a} != ${e.signer}`);
  return s;
}
function o1(e) {
  return {
    authType: fn.Standard,
    spendingCondition: e
  };
}
function i1(e, t) {
  return {
    authType: fn.Sponsored,
    spendingCondition: e,
    sponsorSpendingCondition: t || t1(Rt.SerializeP2PKH, "0".repeat(66), 0, 0)
  };
}
function Cg(e) {
  if (e.spendingCondition)
    switch (e.authType) {
      case fn.Standard:
        return o1(Ig(e.spendingCondition));
      case fn.Sponsored:
        return i1(Ig(e.spendingCondition), n$());
      default:
        throw new Yl("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function o$(e, t) {
  switch (e.authType) {
    case fn.Standard:
      return Lg(e.spendingCondition, t, fn.Standard);
    case fn.Sponsored:
      return Lg(e.spendingCondition, t, fn.Standard);
    default:
      throw new Yl("Invalid origin auth type");
  }
}
function i$(e, t) {
  switch (e.authType) {
    case fn.Standard:
      const n = {
        ...e.spendingCondition,
        fee: ir(t, !1)
      };
      return { ...e, spendingCondition: n };
    case fn.Sponsored:
      const r = {
        ...e.sponsorSpendingCondition,
        fee: ir(t, !1)
      };
      return { ...e, sponsorSpendingCondition: r };
  }
}
function a$(e, t) {
  const n = {
    ...e.spendingCondition,
    nonce: ir(t, !1)
  };
  return {
    ...e,
    spendingCondition: n
  };
}
function c$(e, t) {
  const n = {
    ...e.sponsorSpendingCondition,
    nonce: ir(t, !1)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function l$(e, t) {
  const n = {
    ...t,
    nonce: ir(t.nonce, !1),
    fee: ir(t.fee, !1)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function u$(e) {
  const t = [];
  switch (t.push(e.authType), e.authType) {
    case fn.Standard:
      t.push(ld(e.spendingCondition));
      break;
    case fn.Sponsored:
      t.push(ld(e.spendingCondition)), t.push(ld(e.sponsorSpendingCondition));
      break;
  }
  return mn(t);
}
function d$(e) {
  const t = e.readUInt8Enum(fn, (r) => {
    throw new Lr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (t) {
    case fn.Standard:
      return n = ud(e), o1(n);
    case fn.Sponsored:
      n = ud(e);
      const r = ud(e);
      return i1(n, r);
  }
}
class f$ {
  constructor(t, n, r, s, o, i, a) {
    if (this.version = t, this.auth = n, "amount" in r ? this.payload = {
      ...r,
      amount: ir(r.amount, !1)
    } : this.payload = r, this.chainId = a ?? J8, this.postConditionMode = o ?? Aa.Deny, this.postConditions = s ?? jh([]), i)
      this.anchorMode = r5(i);
    else
      switch (r.payloadType) {
        case lt.Coinbase:
        case lt.CoinbaseToAltRecipient:
        case lt.NakamotoCoinbase:
        case lt.PoisonMicroblock:
        case lt.TenureChange:
          this.anchorMode = gr.OnChainOnly;
          break;
        case lt.ContractCall:
        case lt.SmartContract:
        case lt.VersionedSmartContract:
        case lt.TokenTransfer:
          this.anchorMode = gr.Any;
          break;
      }
  }
  signBegin() {
    const t = Lf(this);
    return t.auth = Cg(t.auth), t.txid();
  }
  verifyBegin() {
    const t = Lf(this);
    return t.auth = Cg(t.auth), t.txid();
  }
  verifyOrigin() {
    return o$(this.auth, this.verifyBegin());
  }
  signNextOrigin(t, n) {
    if (this.auth.spendingCondition === void 0)
      throw new Error('"auth.spendingCondition" is undefined');
    if (this.auth.authType === void 0)
      throw new Error('"auth.authType" is undefined');
    return this.signAndAppend(this.auth.spendingCondition, t, fn.Standard, n);
  }
  signNextSponsor(t, n) {
    if (this.auth.authType === fn.Sponsored)
      return this.signAndAppend(this.auth.sponsorSpendingCondition, t, fn.Sponsored, n);
    throw new Error('"auth.sponsorSpendingCondition" is undefined');
  }
  appendPubkey(t) {
    const n = this.auth.spendingCondition;
    if (n && !yc(n)) {
      const r = Ha(t);
      n.fields.push(oa(r ? sn.Compressed : sn.Uncompressed, t));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(t, n, r, s) {
    const { nextSig: o, nextSigHash: i } = t$(n, r, t.fee, t.nonce, s);
    return yc(t) ? t.signature = o : t.fields.push(oa(s.data.byteLength === Lb ? sn.Compressed : sn.Uncompressed, o)), i;
  }
  txid() {
    const t = this.serialize();
    return zh(t);
  }
  setSponsor(t) {
    if (this.auth.authType != fn.Sponsored)
      throw new Yl("Cannot sponsor sign a non-sponsored transaction");
    this.auth = l$(this.auth, t);
  }
  setFee(t) {
    this.auth = i$(this.auth, t);
  }
  setNonce(t) {
    this.auth = a$(this.auth, t);
  }
  setSponsorNonce(t) {
    if (this.auth.authType != fn.Sponsored)
      throw new Yl("Cannot sponsor sign a non-sponsored transaction");
    this.auth = c$(this.auth, t);
  }
  serialize() {
    if (this.version === void 0)
      throw new ti('"version" is undefined');
    if (this.chainId === void 0)
      throw new ti('"chainId" is undefined');
    if (this.auth === void 0)
      throw new ti('"auth" is undefined');
    if (this.anchorMode === void 0)
      throw new ti('"anchorMode" is undefined');
    if (this.payload === void 0)
      throw new ti('"payload" is undefined');
    const t = [];
    t.push(this.version);
    const n = new Uint8Array(4);
    return ki(n, this.chainId, 0), t.push(n), t.push(u$(this.auth)), t.push(this.anchorMode), t.push(this.postConditionMode), t.push(Rh(this.postConditions)), t.push(Kb(this.payload)), mn(t);
  }
}
function ia(e) {
  let t;
  typeof e == "string" ? e.slice(0, 2).toLowerCase() === "0x" ? t = new rc(tn(e.slice(2))) : t = new rc(tn(e)) : e instanceof Uint8Array ? t = new rc(e) : t = e;
  const n = t.readUInt8Enum(Gl, (d) => {
    throw new Error(`Could not parse ${d} as TransactionVersion`);
  }), r = t.readUInt32BE(), s = d$(t), o = t.readUInt8Enum(gr, (d) => {
    throw new Error(`Could not parse ${d} as AnchorMode`);
  }), i = t.readUInt8Enum(Aa, (d) => {
    throw new Error(`Could not parse ${d} as PostConditionMode`);
  }), a = Wb(t, Le.PostCondition), c = x6(t);
  return new f$(n, s, c, a, i, o, r);
}
const h$ = e6, sc = Mn, p$ = jb;
const g$ = /* @__PURE__ */ new Set([4001, -31001]), y$ = [
  "XverseProviders.BitcoinProvider",
  "xverseProviders.BitcoinProvider",
  "BitcoinProvider"
], w$ = ["result", "data", "payload", "response", "params"], Tg = [
  "txRaw",
  "txHex",
  "rawTx",
  "rawTransaction",
  "transaction",
  "signedTransaction",
  "hex",
  "serializedTx"
], Cu = (e) => typeof e == "string" && e.toLowerCase().includes("xverse"), Pi = () => {
  if (!(typeof window > "u")) {
    try {
      const e = window.top;
      if (e && e !== window.self && e.location.origin === window.location.origin)
        return e;
    } catch {
    }
    return window;
  }
}, zs = (e, t) => {
  if (!(!e || !t))
    return t.split(".").reduce((n, r) => n == null ? void 0 : n[r], e);
}, m$ = (e, t) => e.id === t.id || !!(e.name && t.name && e.name.toLowerCase() === t.name.toLowerCase()), a1 = (e) => {
  if (!e)
    return [];
  const t = e, n = [
    ...t.btc_providers ?? [],
    ...t.webbtc_providers ?? [],
    ...t.webbtc_stx_providers ?? []
  ];
  return n.filter(
    (r, s) => !!(r != null && r.id) && n.findIndex((o) => m$(o, r)) === s
  );
}, c1 = (e) => e ? a1(Pi()).some(
  (t) => {
    var n;
    return t.id === e && (Cu(t.id) || ((n = t.name) == null ? void 0 : n.toLowerCase().includes("xverse")));
  }
) : !1, l1 = () => {
  if (typeof window > "u")
    return;
  const e = Pi(), t = a1(e).filter(
    (n) => {
      var r;
      return Cu(n.id) || ((r = n.name) == null ? void 0 : r.toLowerCase().includes("xverse"));
    }
  );
  for (const n of t) {
    const r = zs(e, n.id);
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
  for (const n of y$) {
    const r = zs(e, n) ?? (e === window ? void 0 : zs(window, n));
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
}, b$ = (e) => {
  if (typeof window > "u" || !e)
    return;
  const t = Pi(), n = zs(t, e) ?? (t === window ? void 0 : zs(window, e)) ?? gu(e);
  if (n)
    return n;
  if (Cu(e) || c1(e))
    return l1();
}, cl = (e, t) => {
  try {
    e == null || e(t);
  } catch {
  }
}, x$ = ["blockstack-session", "blockstack"], S$ = () => {
  if (!(typeof window > "u" || !window.localStorage))
    for (const e of x$) {
      let t = null;
      try {
        t = window.localStorage.getItem(e);
      } catch {
        continue;
      }
      if (!t)
        continue;
      let n = !1;
      try {
        const r = JSON.parse(t);
        n = typeof (r == null ? void 0 : r.version) == "string" && r.version.length > 0;
      } catch {
        n = !1;
      }
      if (!n)
        try {
          window.localStorage.removeItem(e);
        } catch {
        }
    }
};
S$();
const u1 = (e) => e.startsWith("0x") || e.startsWith("0X") ? e.slice(2) : e, kr = (e) => {
  if (typeof e != "string")
    return null;
  const t = e.trim();
  return t.length > 0 ? t : null;
}, v$ = (e) => {
  const t = kr(e);
  if (!t)
    return null;
  const n = u1(t);
  return !/^[0-9a-f]+$/i.test(n) || n.length !== 64 ? null : t.startsWith("0x") || t.startsWith("0X") ? t : `0x${n}`;
}, A$ = (e) => {
  const t = kr(e);
  if (!t)
    return null;
  const n = u1(t);
  return n.length < 128 || n.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(n) ? null : n;
}, Cf = (e, t = "mainnet") => {
  if (typeof e == "string") {
    const n = e.toLowerCase();
    if (n.includes("testnet") || n === "test")
      return "testnet";
    if (n.includes("mainnet") || n === "main")
      return "mainnet";
  }
  if (e && typeof e == "object") {
    const n = e;
    if (typeof n.network == "string")
      return Cf(n.network, t);
    const r = typeof n.coreApiUrl == "string" && n.coreApiUrl || typeof n.url == "string" && n.url || "";
    if (r)
      return Cf(r, t);
  }
  return t;
}, di = (e) => {
  if (typeof e > "u" || e === null)
    return;
  if (typeof e == "bigint")
    return e.toString(10);
  if (typeof e == "number")
    return Number.isFinite(e) ? String(e) : void 0;
  const t = String(e).trim();
  return t.length > 0 ? t : void 0;
}, wc = (e, t = 0) => {
  if (t > 8)
    return null;
  if (typeof e == "string") {
    const s = e.trim();
    return la(s) ? s : null;
  }
  if (!e)
    return null;
  if (Array.isArray(e)) {
    for (const s of e) {
      const o = wc(s, t + 1);
      if (o)
        return o;
    }
    return null;
  }
  if (typeof e != "object")
    return null;
  const n = e, r = [
    "address",
    "selectedAddress",
    "identityAddress",
    "stxAddress",
    "addresses",
    "accounts",
    "result",
    "profile",
    "authResponsePayload",
    "userData"
  ];
  for (const s of r) {
    if (!(s in n))
      continue;
    const o = wc(n[s], t + 1);
    if (o)
      return o;
  }
  return typeof n.mainnet == "string" && la(n.mainnet) ? n.mainnet.trim() : typeof n.testnet == "string" && la(n.testnet) ? n.testnet.trim() : null;
}, Bg = (e) => {
  const t = e && typeof e == "object" && "code" in e ? e.code : void 0, r = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t === -32601 || r.includes("method not found") || r.includes("not supported") || r.includes("unsupported") || r.includes("not available") || r.includes("not implemented") || r.includes("request function is not implemented");
}, d1 = (e) => {
  if (e && typeof e == "object") {
    const r = "code" in e ? e.code : void 0;
    if (typeof r == "number" && g$.has(r))
      return !0;
  }
  const n = (e instanceof Error ? e.message : String(e ?? "")).trim().toLowerCase();
  return /\buser (?:cancelled|canceled|rejected|denied|closed)\b/.test(n) || /\b(?:cancelled|canceled|rejected|denied) by (?:the )?user\b/.test(n) || /\b(?:wallet )?request (?:cancelled|canceled|rejected|denied)\b/.test(n) || n === "cancelled" || n === "canceled";
}, Ii = (e) => {
  if (e instanceof Error)
    return e;
  const t = e && typeof e == "object" ? e : {}, n = t.error && typeof t.error == "object" ? t.error : null, r = kr(n == null ? void 0 : n.message) ?? kr(t.message) ?? kr(t.error) ?? kr(e) ?? "Wallet provider request failed.", s = new Error(r);
  return s.code = (n == null ? void 0 : n.code) ?? t.code, s.data = (n == null ? void 0 : n.data) ?? t.data, s;
}, Ia = (e) => {
  if (e && typeof e == "object") {
    const t = e;
    if (t.error)
      throw Ii(t);
    if (t.status === "error")
      throw Ii(t.result ?? t);
  }
  return e;
}, _g = async (e, t, n) => {
  if (typeof e.request != "function")
    throw new Error(`Wallet provider does not support request("${t}").`);
  try {
    const r = await e.request(t, n);
    return Ia(r);
  } catch (r) {
    throw Ii(r);
  }
}, f1 = () => l1(), Gh = () => {
  if (typeof window > "u")
    return;
  const e = Pi();
  for (const t of ["XverseProviders.StacksProvider", "xverseProviders.StacksProvider"]) {
    const n = zs(e, t) ?? (e === window ? void 0 : zs(window, t));
    if (n)
      return n;
  }
}, Mg = () => {
  if (typeof window > "u")
    return;
  const e = Gh();
  if (typeof (e == null ? void 0 : e.transactionRequest) == "function")
    return e;
  const t = Pi();
  for (const n of ["StacksProvider", "BlockstackProvider"]) {
    const r = zs(t, n) ?? (t === window ? void 0 : zs(window, n));
    if (typeof (r == null ? void 0 : r.transactionRequest) == "function")
      return r;
  }
}, Al = (e) => {
  var r, s;
  const t = mi();
  if (Cu(t) || c1(t))
    return !0;
  if (typeof window > "u")
    return !1;
  const n = Pi() ?? window;
  return e === ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) || e === ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) || e === f1();
}, dd = (e) => {
  const t = A$(e);
  if (!t)
    return null;
  try {
    const n = ia(t).txid();
    return n.startsWith("0x") ? n : `0x${n}`;
  } catch {
    return null;
  }
}, ql = (e, t = 0) => {
  if (t > 6 || typeof e > "u" || e === null)
    return null;
  const n = dd(e), r = v$(e) ?? n;
  if (r)
    return {
      txId: r,
      txid: r,
      txRaw: n ? kr(e) ?? void 0 : void 0
    };
  if (Array.isArray(e)) {
    for (const a of e) {
      const c = ql(a, t + 1);
      if (c)
        return c;
    }
    return null;
  }
  if (typeof e != "object")
    return null;
  const s = e;
  let o = null;
  for (const a of Tg)
    if (dd(s[a])) {
      o = kr(s[a]);
      break;
    }
  const i = kr(s.txId) || kr(s.txid) || kr(s.transactionId);
  if (i)
    return {
      ...s,
      txId: i,
      txid: i,
      txRaw: o ?? kr(s.txRaw) ?? void 0
    };
  for (const a of Tg) {
    const c = dd(s[a]);
    if (c)
      return {
        ...s,
        txId: c,
        txid: c,
        txRaw: kr(s[a]) ?? void 0
      };
  }
  for (const a of w$) {
    const c = s[a], d = ql(c, t + 1);
    if (d)
      return {
        ...s,
        ...c && typeof c == "object" ? c : {},
        ...d,
        txId: d.txId,
        txid: d.txid ?? d.txId
      };
  }
  return null;
}, fd = (e) => {
  const t = ql(e);
  if (t)
    return t;
  throw new Error("Wallet response did not include a transaction id.");
}, E$ = (e) => {
  const t = ql(e);
  return t || (e && typeof e == "object" ? e : { result: e });
}, k$ = (e) => ({
  ...e,
  fee: di(e.fee),
  nonce: di(e.nonce),
  sponsored: e.sponsored === !0
}), Ng = (e) => ({
  recipient: e.recipient,
  amount: di(e.amount) ?? "0",
  memo: e.memo,
  network: Cf(e.network),
  address: e.stxAddress,
  fee: di(e.fee),
  nonce: di(e.nonce),
  sponsored: e.sponsored ?? !1
}), h1 = "WALLET_ADDRESS_MISMATCH", $$ = 45e3;
let oc = null;
const Tf = (e) => {
  e && (oc = { address: e, at: Date.now() });
}, I$ = () => {
  oc = null;
}, L$ = () => oc && Date.now() - oc.at <= $$ ? oc.address : null, C$ = (e) => {
  const t = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t.includes("network mismatch") || t.includes("mismatch") && t.includes("network");
}, T$ = async (e) => {
  I$();
  try {
    await e.request("wallet_disconnect");
  } catch {
  }
  const t = Ia(await e.request("wallet_connect")), n = wc(t);
  return Tf(n), n;
}, B$ = async (e, t, n, r) => {
  try {
    return Ia(await e.request(t, n));
  } catch (s) {
    const o = Ii(s);
    if (!C$(o))
      throw o;
    console.info("[wallet:xverse-preflight]", {
      stage: "NETWORK_MISMATCH_RECOVERY",
      method: t,
      message: o.message
    });
    let i = null;
    try {
      i = await T$(e);
    } catch (a) {
      throw console.info("[wallet:xverse-preflight]", {
        stage: "RECOVERY_RECONNECT_FAILED",
        message: a instanceof Error ? a.message : String(a)
      }), o;
    }
    if (!i || r && i !== r)
      throw Object.assign(
        new Error(
          i ? `Xverse reconnected as ${i}, not the expected ${r}. Switch back to that account and retry.` : o.message
        ),
        { code: i ? h1 : void 0 }
      );
    console.info("[wallet:xverse-preflight]", { stage: "RECOVERY_RETRY", method: t, address: i });
    try {
      return Ia(await e.request(t, n));
    } catch (a) {
      throw Ii(a);
    }
  }
};
let Hg = 3e4;
const _$ = (e, t) => {
  let n;
  const r = new Promise((s, o) => {
    n = setTimeout(() => {
      o(
        Object.assign(
          new Error(`Xverse did not answer ${t} within ${Hg / 1e3}s.`),
          { code: "XVERSE_ACCOUNT_READ_TIMEOUT" }
        )
      );
    }, Hg);
  });
  return Promise.race([e, r]).finally(() => {
    n && clearTimeout(n);
  });
}, M$ = async (e, t, n) => {
  const r = (c, d) => {
    if (t && c !== t)
      throw Object.assign(
        new Error(
          `Xverse active account ${c} (via ${d}) does not match the connected address ${t}. Disconnect and reconnect the wallet, or switch back to the connected account.`
        ),
        { code: h1 }
      );
    return c;
  }, s = L$();
  if (s)
    return cl(n, "account-cached"), console.info("[wallet:xverse-preflight]", { stage: "CACHED_SESSION", address: s }), r(s, "cached-session");
  let o = null;
  cl(n, "account-read");
  try {
    const c = Ia(
      await _$(e.request("wallet_getAccount"), "wallet_getAccount")
    );
    o = wc(c), console.info("[wallet:xverse-preflight]", {
      stage: o ? "READ_OK" : "READ_EMPTY",
      method: "wallet_getAccount",
      address: o
    });
  } catch (c) {
    if (d1(c))
      throw Ii(c);
    cl(n, "account-read-failed"), console.info("[wallet:xverse-preflight]", {
      stage: "READ_FAILED",
      method: "wallet_getAccount",
      message: c instanceof Error ? c.message : String(c)
    });
  }
  if (o)
    return Tf(o), r(o, "wallet_getAccount");
  let i;
  cl(n, "account-reconnect");
  try {
    i = Ia(await e.request("wallet_connect"));
  } catch (c) {
    throw console.info("[wallet:xverse-preflight]", {
      stage: "WALLET_CONNECT_FAILED",
      message: c instanceof Error ? c.message : String(c)
    }), Ii(c);
  }
  const a = wc(i);
  if (console.info("[wallet:xverse-preflight]", { stage: "WALLET_CONNECT_OK", address: a }), !a)
    throw Object.assign(new Error("Xverse did not return a Stacks account from wallet_connect."), {
      code: "WALLET_ACCOUNT_UNAVAILABLE"
    });
  return Tf(a), r(a, "wallet_connect");
}, N$ = async (e, t) => {
  if (!Al(e)) {
    const o = await _g(
      e,
      "stx_transferStx",
      Ng(t)
    );
    return fd(o);
  }
  const n = Gh();
  if (typeof (n == null ? void 0 : n.request) == "function") {
    const o = await _g(
      n,
      "stx_transferStx",
      Ng(t)
    );
    return fd(o);
  }
  const r = f1();
  if (!r)
    throw Object.assign(new Error("Xverse payment provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  await M$(r, t.stxAddress);
  const s = await B$(
    r,
    "stx_transferStx",
    {
      recipient: t.recipient,
      amount: di(t.amount) ?? "0",
      ...t.memo ? { memo: t.memo } : {},
      ...t.fee !== void 0 ? { fee: di(t.fee) } : {}
    },
    t.stxAddress
  );
  return fd(s);
}, H$ = () => mi(), p1 = () => {
  var r, s;
  if (typeof window > "u")
    return;
  const e = mi(), t = e ? b$(e) : void 0;
  if (t)
    return t;
  const n = Pi() ?? window;
  return n.LeatherProvider ?? ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) ?? ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) ?? n.StacksProvider ?? n.BlockstackProvider;
}, Pg = (e, t) => {
  const n = p1(), r = k$({
    ...e,
    onFinish: (s) => {
      var o;
      (o = e.onFinish) == null || o.call(e, E$(s));
    }
  });
  if (!n || typeof n.request != "function")
    return sl(r, t);
  if (Al(n) && !Gh()) {
    const s = Mg();
    if (s)
      return console.info("[wallet:stx-transfer]", {
        stage: "PROVIDER_ROUTE",
        providerId: mi(),
        route: "legacy-transaction-request"
      }), sl(r, s);
  }
  return void N$(n, e).then((s) => {
    var o;
    (o = e.onFinish) == null || o.call(e, s);
  }).catch((s) => {
    var o, i;
    if (Bg(s) && Al(n)) {
      const a = Mg();
      if (a) {
        console.info("[wallet:stx-transfer]", {
          stage: "PROVIDER_ROUTE_RECOVERY",
          providerId: mi(),
          route: "legacy-transaction-request"
        }), sl(r, a);
        return;
      }
    }
    if (Bg(s) && !Al(n)) {
      sl(r, n);
      return;
    }
    if (console.error("[wallet] STX transfer request failed", s), d1(s)) {
      (o = e.onCancel) == null || o.call(e);
      return;
    }
    if (e.onError) {
      e.onError(s);
      return;
    }
    (i = e.onCancel) == null || i.call(e);
  });
}, P$ = () => ({ name: "Xtrata", icon: `${typeof location < "u" && location.origin && location.origin !== "null" ? location.origin : "https://xtrata.xyz"}/favicons/xtrata-apple-touch-icon.png` }), Ug = (e) => e1(e).replace(/^0x/, ""), Og = "This wallet cannot sign messages. Try Xverse or Leather.", Dg = (e) => typeof (e == null ? void 0 : e.request) == "function", Fg = (e) => typeof (e == null ? void 0 : e.structuredDataSignatureRequest) == "function", U$ = (e) => {
  const t = e && typeof e == "object" ? e.code : void 0, n = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t === -32601 || n.includes("method not found") || n.includes("not supported") || n.includes("unsupported") || n.includes("not implemented") || n.includes("not available");
}, O$ = (e) => {
  const t = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return /legacy (method|api|bridge)/.test(t) || t.includes("no longer supported") || t.includes("request() rpc") || t.includes("upgrade to the");
};
async function D$(e, t) {
  const n = await e.request("stx_signStructuredMessage", {
    message: Ug(t.message),
    domain: Ug(t.domain)
  });
  if (n != null && n.error)
    throw Object.assign(new Error(n.error.message || "The wallet rejected the signing request."), {
      code: n.error.code
    });
  const r = (n == null ? void 0 : n.result) ?? n;
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function F$(e, t) {
  const n = await _8({
    domain: t.domain,
    message: t.message,
    network: Au(t.network),
    stxAddress: t.stxAddress,
    appDetails: t.appDetails ?? P$()
  }), r = await e.structuredDataSignatureRequest(n);
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function hd(e) {
  var s, o;
  const t = H$() || "", n = /xverse/i.test(t);
  let r = p1();
  if (n && !Fg(r)) {
    const i = window;
    r = ((s = i.XverseProviders) == null ? void 0 : s.StacksProvider) ?? ((o = i.xverseProviders) == null ? void 0 : o.StacksProvider);
  }
  if (Fg(r))
    try {
      return await F$(r, e);
    } catch (i) {
      if (n || !Dg(r) || !O$(i)) throw i;
    }
  if (!n && Dg(r))
    try {
      return await D$(r, e);
    } catch (i) {
      throw U$(i) ? new Error(Og) : i;
    }
  throw new Error(Og);
}
const jg = 1000000n, js = 1000000n, Wl = 50n, yn = 3000n, ns = 300n, za = 3000n, j$ = 50000n, R$ = 300n, z$ = 200n, Tu = 15000n, Zn = (e) => e + Wl;
function Xr(e) {
  const t = e < 0n ? "-" : "", n = e < 0n ? -e : e;
  return `${t}${n / jg}.${(n % jg).toString().padStart(6, "0")}`;
}
function Rg(e, t = ns) {
  return e <= yn ? 0 : Number((e - yn) / Zn(t));
}
function pd(e, t = 0n) {
  const n = js - e - t;
  return n > 0n ? n : 0n;
}
function V$(e, t = ns) {
  return e > js ? "over" : e < yn + Zn(t) ? "empty" : e < j$ ? "low" : "ok";
}
const G$ = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X", K$ = "b81f1a0e1de406102e739f78d200041a270f498edab1bb3320aec54f33cbbbe1", X$ = ["xtrata-v1-1-1", "xtrata-v2-1-0", "xtrata-v3-2-3"];
function Y$(e) {
  var n, r, s, o;
  const t = (e == null ? void 0 : e.success) === !0 ? (n = e.value) == null ? void 0 : n.value : null;
  return !t || ((r = t.version) == null ? void 0 : r.value) !== "1" || ((s = t["holder-payment"]) == null ? void 0 : s.value) !== "50" || ((o = t["receipt-bytes"]) == null ? void 0 : o.value) !== "16" || X$.some((i, a) => {
    var c;
    return ((c = t["core-" + (a + 1)]) == null ? void 0 : c.value) !== G$ + "." + i;
  }) ? ["Deployed paid-play configuration does not match the release."] : [];
}
const g1 = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-plays-v1-0", gd = 3, q$ = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-likes-v1-0", W$ = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-music-awards-v1-0", zg = 1, [Bf, y1] = g1.split("."), Or = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
function _f(e) {
  if (!/^(?:[a-f0-9]{2})+$/i.test(e)) throw Error("Invalid encoded data.");
  return Uint8Array.from(e.match(/../g), (t) => parseInt(t, 16));
}
async function Z$(e) {
  return Or(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(e))));
}
async function Ro(e, t = {}) {
  const n = await fetch("/hiro/mainnet" + e, { ...t, cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (!n.ok) throw Error(`Blockchain service HTTP ${n.status}; no automatic retry payment was made.`);
  return n.json();
}
async function w1(e, t = []) {
  const n = await Ro(`/v2/contracts/call-read/${Bf}/${y1}/${e}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sender: Bf, arguments: t.map((r) => "0x" + Or(gn(r))) }) });
  if (!n.okay || !n.result) throw Error("Contract read unavailable.");
  return Wr(Rr(n.result));
}
async function J$() {
  const e = await Ro(`/v2/contracts/source/${Bf}/${y1}?proof=0`);
  if (typeof e.source != "string" || await Z$(e.source) !== K$) throw Error("Deployed source does not match the tested helper.");
  if (Y$(await w1("get-config")).length) throw Error("Paid-play contract configuration mismatch.");
}
function m1(e) {
  return e.startsWith("SP") && la(e) && !e.includes(".");
}
async function Q$(e) {
  var r;
  if (!m1(e)) throw Error("Invalid mainnet wallet address.");
  const t = await Ro(`/v2/accounts/${e}?proof=0`);
  if (!/^0x[0-9a-f]+$/i.test(t.balance) || !Number.isSafeInteger(t.nonce) || t.nonce < 0) throw Error("Malformed account data.");
  const n = await Ro(`/extended/v1/address/${e}/nonces`);
  if (!Number.isSafeInteger(n.possible_next_nonce) || n.possible_next_nonce !== t.nonce || (r = n.detected_missing_nonces) != null && r.length || n.last_mempool_tx_nonce !== null && n.last_mempool_tx_nonce !== void 0 && n.last_mempool_tx_nonce >= t.nonce) throw Error("This wallet has an unresolved transaction or nonce gap. Reconcile first.");
  return { balance: BigInt(t.balance), nonce: BigInt(t.nonce) };
}
async function eI(e) {
  const t = await Ro(`/v2/accounts/${e}?proof=0`);
  return BigInt(t.balance);
}
async function tI(e, t) {
  var s, o;
  const n = await w1("get-owner", [sc(e), sc(t)]), r = (n == null ? void 0 : n.success) === !0 ? (o = (s = n.value) == null ? void 0 : s.value) == null ? void 0 : o.value : null;
  if (typeof r != "string" || !m1(r)) throw Error("Master missing or held by an unsupported escrow contract.");
  return r;
}
async function nI(e, t) {
  let n;
  try {
    n = await fetch("/hiro/mainnet/v2/transactions", { method: "POST", headers: { "content-type": "application/octet-stream" }, body: _f(e), signal: AbortSignal.timeout(15e3) });
  } catch {
    throw Error("Submission outcome unknown. Reconcile the saved transaction before doing anything else.");
  }
  const r = await n.json();
  if (n.status === 400 && (r == null ? void 0 : r.reason) === "FeeTooLow") {
    const s = new Error("Node rejected the fee as too low. No automatic increase. Preview a new test with another fee.");
    throw Object.assign(s, { feeRejected: !0 }), s;
  }
  if (!n.ok || typeof r != "string" || r.replace(/^0x/, "") !== t.replace(/^0x/, "")) throw Error(`Submission unconfirmed (${n.status}). Reconcile or resend the same saved transaction; do not create a replacement.`);
  return r;
}
async function rI(e) {
  if (!/^(0x)?[0-9a-f]{64}$/i.test(e)) throw Error("Invalid transaction ID.");
  const t = await fetch(`/hiro/mainnet/extended/v1/tx/${e}?unanchored=false`, { cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (t.status === 404) return null;
  if (!t.ok) throw Error("Transaction lookup unavailable.");
  return t.json();
}
function sI(e) {
  if (!e.raw || e.raw.length > 16384 || !e.txid) throw Error("Missing or oversized signed transaction.");
  const t = ia(_f(e.raw)), n = t.auth, r = t.payload, s = n.spendingCondition;
  if (t.version !== 0 || t.chainId !== 1 || n.authType !== 4 || s.hashMode !== 0 || sa(Za(Kl.MainnetSingleSig, s.signer)) !== e.address || s.fee !== BigInt(e.fee) || s.nonce !== BigInt(e.nonce) || t.txid() !== e.txid.replace(/^0x/, "")) throw Error("Saved transaction does not match its approved terms.");
  if (t.verifyOrigin(), e.kind === "play") {
    const o = t.postConditions.values[0];
    if (r.payloadType !== 2 || sa(r.contractAddress) + "." + r.contractName.content !== g1 || r.functionName.content !== "play" || r.functionArgs.length !== 3 || Or(gn(r.functionArgs[0])) !== Or(gn(sc(e.core))) || Or(gn(r.functionArgs[1])) !== Or(gn(sc(e.song))) || Or(gn(r.functionArgs[2])) !== Or(gn(p$(_f(e.id)))) || e.amount !== "50" || t.postConditionMode !== Aa.Deny || t.postConditions.values.length !== 1 || o.conditionType !== 0 || o.amount !== 50n || o.conditionCode !== hc.Equal || o.principal.prefix !== 2 || sa(o.principal.address) !== e.address) throw Error("Saved play protection or master does not match.");
  } else if (e.kind === "like") {
    if (r.payloadType !== 2 || sa(r.contractAddress) + "." + r.contractName.content !== q$ || r.functionName.content !== "set-liked" || r.functionArgs.length !== 2 || Or(gn(r.functionArgs[0])) !== Or(gn(sc(e.song))) || typeof e.liked != "boolean" || Or(gn(r.functionArgs[1])) !== Or(gn(h$(e.liked))) || e.amount !== "0" || t.postConditionMode !== Aa.Deny || t.postConditions.values.length !== 0) throw Error("Saved like does not match.");
  } else if (r.payloadType !== 0 || Wr(r.recipient).value !== e.recipient || r.amount !== BigInt(e.amount)) throw Error("Saved withdrawal does not match.");
}
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function oI(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function Bu(e, ...t) {
  if (!oI(e))
    throw new Error("Uint8Array expected");
  if (t.length > 0 && !t.includes(e.length))
    throw new Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function Vg(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function iI(e, t) {
  Bu(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error("digestInto() expects output buffer of length at least " + n);
}
function Mf(...e) {
  for (let t = 0; t < e.length; t++)
    e[t].fill(0);
}
function yd(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function ys(e, t) {
  return e << 32 - t | e >>> t;
}
const aI = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", cI = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function b1(e) {
  if (Bu(e), aI)
    return e.toHex();
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += cI[e[n]];
  return t;
}
function lI(e) {
  if (typeof e != "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(e));
}
function x1(e) {
  return typeof e == "string" && (e = lI(e)), Bu(e), e;
}
class uI {
}
function dI(e) {
  const t = (r) => e().update(x1(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function fI(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + c, i, r), e.setUint32(t + d, a, r);
}
function hI(e, t, n) {
  return e & t ^ ~e & n;
}
function pI(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
class gI extends uI {
  constructor(t, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(t), this.view = yd(this.buffer);
  }
  update(t) {
    Vg(this), t = x1(t), Bu(t);
    const { view: n, buffer: r, blockLen: s } = this, o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = yd(t);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Vg(this), iI(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, Mf(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    fI(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = yd(t), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, f[u], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: a } = this;
    return t.destroyed = i, t.finished = o, t.length = s, t.pos = a, s % n && t.buffer.set(r), t;
  }
  clone() {
    return this._cloneInto();
  }
}
const Mo = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), yI = /* @__PURE__ */ Uint32Array.from([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]), No = /* @__PURE__ */ new Uint32Array(64);
class wI extends gI {
  constructor(t = 32) {
    super(64, t, 8, !1), this.A = Mo[0] | 0, this.B = Mo[1] | 0, this.C = Mo[2] | 0, this.D = Mo[3] | 0, this.E = Mo[4] | 0, this.F = Mo[5] | 0, this.G = Mo[6] | 0, this.H = Mo[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: c } = this;
    return [t, n, r, s, o, i, a, c];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = c | 0;
  }
  process(t, n) {
    for (let u = 0; u < 16; u++, n += 4)
      No[u] = t.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = No[u - 15], y = No[u - 2], S = ys(g, 7) ^ ys(g, 18) ^ g >>> 3, x = ys(y, 17) ^ ys(y, 19) ^ y >>> 10;
      No[u] = x + No[u - 7] + S + No[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const g = ys(a, 6) ^ ys(a, 11) ^ ys(a, 25), y = f + g + hI(a, c, d) + yI[u] + No[u] | 0, x = (ys(r, 2) ^ ys(r, 13) ^ ys(r, 22)) + pI(r, s, o) | 0;
      f = d, d = c, c = a, a = i + y | 0, i = o, o = s, s = r, r = y + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, c, d, f);
  }
  roundClean() {
    Mf(No);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), Mf(this.buffer);
  }
}
const mI = /* @__PURE__ */ dI(() => new wI()), S1 = mI, bI = "xtrata.xyz/radio/listening-wallet", xI = "Link a temporary listening wallet for pay-per-play; no spending permission", bs = (e) => typeof e == "string" && /^SP[0-9A-HJKMNP-TV-Z]{20,41}$/.test(e) && la(e), SI = (e) => ({
  domain: _r({ name: Et(bI), version: Et("1"), "chain-id": Mn(1) }),
  message: _r({
    purpose: Et(xI),
    main: Et(e.main),
    listening: Et(e.listening),
    issued: Mn(e.issued)
  })
}), v1 = 100000n, vI = (e, t) => e.blockHeight - t.blockHeight || e.txIndex - t.txIndex;
function AI(e, t) {
  const n = e.filter((s) => !s || typeof s.sender != "string" || s.sender === t || !bs(s.sender) || !/^\d+$/.test(s.amount) ? !1 : BigInt(s.amount) >= v1).sort(vI);
  if (!n.length) return { ok: !0, funder: null, distinct: 0 };
  const r = n[0];
  return { ok: !0, funder: r.sender, txId: r.txId, amount: r.amount, distinct: new Set(n.map((s) => s.sender)).size };
}
const ll = 50;
function Zl(e) {
  const t = e;
  if (!t || typeof t.total != "number" || !Number.isSafeInteger(t.total) || t.total < 0 || !Array.isArray(t.results)) return null;
  const n = [];
  for (const r of t.results) {
    if (typeof (r == null ? void 0 : r.sender) != "string" || typeof r.amount != "string" || typeof r.tx_id != "string") return null;
    const s = Number(r.block_height), o = Number(r.tx_index ?? 0);
    if (!Number.isSafeInteger(s) || !Number.isSafeInteger(o)) return null;
    n.push({ sender: r.sender, amount: r.amount, txId: r.tx_id, blockHeight: s, txIndex: o });
  }
  return { total: t.total, transfers: n };
}
async function EI(e, t, n = 4) {
  if (!bs(e)) return { ok: !1 };
  try {
    const r = (i) => `/extended/v1/address/${e}/stx_inbound?limit=${ll}&offset=${i}`, s = Zl(await t(r(0)));
    if (!s || s.total > 0 && !s.transfers.length) return { ok: !1 };
    if (s.total === 0) return { ok: !0, funder: null, distinct: 0 };
    let o = Math.max(0, s.total - ll);
    for (let i = 0; i < n; i++) {
      const a = o === 0 && s.total <= ll ? s : Zl(await t(r(o)));
      if (!a || !a.transfers.length) return { ok: !1 };
      const c = AI(a.transfers, e);
      if (c.ok && c.funder) return o > 0 ? { ...c, distinct: Math.max(c.distinct, 2) } : c;
      if (o === 0) return c;
      o = Math.max(0, o - ll);
    }
    return { ok: !1 };
  } catch {
    return { ok: !1 };
  }
}
const Ps = 50, kI = 6, $I = 20, Gg = (e, t) => e.blockHeight - t.blockHeight || e.txIndex - t.txIndex;
function Kg(e, t) {
  const n = e;
  if (!n || typeof n.total != "number" || !Number.isSafeInteger(n.total) || n.total < 0 || !Array.isArray(n.results)) return null;
  const r = [], s = [];
  for (const o of n.results) {
    const i = o && typeof o == "object" && o.tx && typeof o.tx == "object" ? o.tx : o;
    if (!i || typeof i.tx_id != "string" || typeof i.tx_type != "string") return null;
    if (s.push(i.tx_id), i.tx_type !== "token_transfer" || i.sender_address !== t || i.tx_status !== "success") continue;
    const a = i.token_transfer;
    if (!a || typeof a.recipient_address != "string" || typeof a.amount != "string" || !/^\d+$/.test(a.amount)) return null;
    const c = Number(i.block_height), d = Number(i.tx_index ?? 0);
    if (!Number.isSafeInteger(c) || !Number.isSafeInteger(d)) return null;
    r.push({ recipient: a.recipient_address, amount: BigInt(a.amount), txId: i.tx_id, blockHeight: c, txIndex: d });
  }
  return { total: n.total, sent: r, rows: s };
}
async function II(e, t, n) {
  if (!bs(e)) return { ok: !1 };
  try {
    const r = /* @__PURE__ */ new Map(), s = Zl(await t(`/extended/v1/address/${e}/stx_inbound?limit=${Ps}&offset=0`));
    if (!s || s.total > kI * Ps) return { ok: !1 };
    for (const i of s.transfers) r.set(i.txId + ":" + i.txIndex, i);
    for (let i = Ps; i < s.total; i += Ps) {
      const a = Zl(await t(`/extended/v1/address/${e}/stx_inbound?limit=${Ps}&offset=${i}`));
      if (!a || !a.transfers.length) return { ok: !1 };
      for (const c of a.transfers) r.set(c.txId + ":" + c.txIndex, c);
    }
    if (r.size !== s.total) return { ok: !1 };
    const o = /* @__PURE__ */ new Map();
    if (n) {
      const i = (d) => `/extended/v1/address/${e}/transactions?limit=${Ps}&offset=${d}`, a = Kg(await t(i(0)), e);
      if (!a || a.total > $I * Ps) return { ok: !1 };
      const c = new Set(a.rows);
      for (const d of a.sent) o.set(d.txId, d);
      for (let d = Ps; d < a.total; d += Ps) {
        const f = Kg(await t(i(d)), e);
        if (!f || !f.rows.length) return { ok: !1 };
        for (const u of f.rows) c.add(u);
        for (const u of f.sent) o.set(u.txId, u);
      }
      if (c.size !== a.total) return { ok: !1 };
    }
    return { ok: !0, inbound: [...r.values()], outgoing: [...o.values()] };
  } catch {
    return { ok: !1 };
  }
}
function LI(e) {
  const { self: t, balance: n, gift: r } = e;
  if (typeof n != "bigint" || n < 0n) return { ok: !1, reason: "balance" };
  const s = [...e.inbound].filter((u) => u && typeof u.sender == "string" && u.sender !== t && /^\d+$/.test(u.amount) && BigInt(u.amount) > 0n).sort(Gg).map((u, g) => {
    const y = BigInt(u.amount);
    return r && u.sender === r.sender ? { sender: u.sender, left: y, kind: "gift", to: r.payer, at: g } : bs(u.sender) && y >= v1 ? { sender: u.sender, left: y, kind: "deposit", to: u.sender, at: g } : { sender: u.sender, left: y, kind: "dust", to: null, at: g };
  }), o = s.reduce((u, g) => u + g.left, 0n), i = [...e.outgoing].filter((u) => u && u.recipient !== t && bs(u.recipient) && u.amount > 0n).sort(Gg), a = i.reduce((u, g) => u + g.amount, 0n), c = o - n - a;
  if (c < 0n) return { ok: !1, reason: "balance is higher than the deposits and returns account for" };
  const d = (u, g) => {
    let y = g;
    for (const S of u) {
      if (y <= 0n) break;
      const x = S.left < y ? S.left : y;
      S.left -= x, y -= x;
    }
    return y;
  };
  for (const u of i) {
    const g = d(s.filter((y) => y.to === u.recipient), u.amount);
    g > 0n && d(s, g);
  }
  if (d(s, c) > 0n) return { ok: !1, reason: "more has left the wallet than was deposited" };
  if (s.reduce((u, g) => u + g.left, 0n) !== n) return { ok: !1, reason: "the ledger does not add up to the balance" };
  const f = /* @__PURE__ */ new Map();
  for (const u of s) {
    if (u.left <= 0n) continue;
    const g = `${u.kind}:${u.to ?? ""}`, y = f.get(g);
    y ? (y.amount += u.left, y.newest = Math.max(y.newest, u.at)) : f.set(g, { to: u.to, kind: u.kind, amount: u.left, newest: u.at });
  }
  return {
    ok: !0,
    parts: [...f.values()].sort((u, g) => u.newest - g.newest),
    hasTopUp: s.some((u) => u.kind === "deposit")
  };
}
function CI(e, t) {
  const n = e.filter((d) => d.kind === "deposit").sort((d, f) => d.newest - f.newest), r = e.find((d) => d.kind === "gift"), s = e.filter((d) => d.kind === "dust"), o = ((r == null ? void 0 : r.amount) ?? 0n) + s.reduce((d, f) => d + f.amount, 0n), i = [], a = [], c = o > t;
  return n.forEach((d, f) => {
    if (d.amount <= t) {
      a.push(d);
      return;
    }
    const u = f === n.length - 1 && !c;
    i.push({ to: d.to, kind: "deposit", mode: u ? "all" : "amount", send: d.amount - t });
  }), c ? i.push({ to: (r == null ? void 0 : r.to) ?? null, kind: r ? "gift" : "rest", mode: "all", send: o - t }) : (r && a.push(r), a.push(...s)), { steps: i, tooSmall: a };
}
function Xg(e) {
  const t = e.filter((n) => n.kind === "deposit" && n.to).sort((n, r) => r.newest - n.newest)[0];
  return (t == null ? void 0 : t.to) ?? null;
}
const ul = 1500n, El = [100, 250, 500], TI = (e, t) => BigInt(e) * Zn(t), Va = ["prepared", "signed", "unknown", "pending"], BI = 30 * 6e4, Jl = 6e4, qi = (e) => {
  const t = e;
  return (t == null ? void 0 : t.feeRejected) === !0 || /\(400\)/.test((t == null ? void 0 : t.message) ?? "");
}, _I = 3e3, Ql = "Your album keeps playing. Likes need a little STX in your main listener wallet, which is empty right now: top it up and your likes carry on.", wd = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (e) => e.toString(16).padStart(2, "0")).join("");
function MI(e) {
  let t = null, n = -1 / 0, r, s = null, o = null, i, a = -1 / 0, c = null, d = null, f = !1, u = !1, g = !1, y = null, S = !1, x = "", I = "", P = 0, T, A = null, k, _ = [], G, J = -1 / 0;
  const q = /* @__PURE__ */ new Set();
  let j = null, m = !1, L = 0, M = null, N = null, Z = !1, z = null, fe = !1, ie = null, Ge = !1, B = !1, R = !1, ae = !1, be = !1, Oe = 0, Me = null, zt = Promise.resolve();
  const $e = () => BigInt((t == null ? void 0 : t.limits.playFee) ?? ns.toString()), Ee = (b) => !!o && !(o.features ?? []).includes(b), Be = (b, $) => `xtrata.ppp.v1.${b}:${$}`, Nn = "xtrata.ppp.v1.as-main", Hn = () => {
    if (e.main()) return;
    const b = e.store.get(Nn);
    return b && bs(b) ? b : void 0;
  }, yt = () => e.main() ?? Hn(), En = (b = o == null ? void 0 : o.address) => {
    if (!b) return [];
    try {
      const $ = JSON.parse(e.store.get(Be("entries", b)) || "[]");
      return Array.isArray($) ? $ : [];
    } catch {
      return [];
    }
  }, Dt = (b) => {
    const $ = [b, ...En(b.address).filter((K) => !(K.txid === b.txid && K.kind === b.kind))].slice(0, 200);
    e.store.set(Be("entries", b.address), JSON.stringify($));
  }, V = (b = o == null ? void 0 : o.address) => !!b && e.store.get(Be("on", b)) !== "0", D = (b) => {
    o != null && o.address && e.store.set(Be("on", o.address), b ? "1" : "0");
  }, te = () => En().filter((b) => Va.includes(b.status)), re = () => Ke() ? [...te(), ...En(We()).filter((b) => Va.includes(b.status))] : te(), ue = () => St(o == null ? void 0 : o.address), St = (b) => {
    if (!b) return null;
    try {
      return JSON.parse(e.store.get(Be("deposit", b)) || "null");
    } catch {
      return null;
    }
  }, je = (b, $ = o == null ? void 0 : o.address) => {
    $ && e.store.set(Be("deposit", $), JSON.stringify(b));
  };
  let Re = null;
  const kt = (b = Jl) => {
    const $ = e.now();
    Re = { since: Re && $ < Re.until ? Re.since : $, until: Math.max((Re == null ? void 0 : Re.until) ?? 0, $ + b) };
  }, Ve = () => !!Re && e.now() < Re.until && (i === void 0 || i < yn + Zn($e())), Ie = () => !!ue() || Ve(), We = () => Ee("rootLike") ? o == null ? void 0 : o.address : (o == null ? void 0 : o.root) ?? (o == null ? void 0 : o.address), Ke = () => !!(o != null && o.address) && We() !== o.address, Ze = () => Ke() ? c && c.for === We() ? c.value : void 0 : i, Xt = () => Ee("likeFee") ? z$ : R$, xn = (b) => b !== void 0 && b < yn + Xt(), Qn = () => te().filter((b) => e.now() - b.created > BI && q.has(b.txid)), ar = () => (t == null ? void 0 : t.passkeyOnly) === !0 && (!yt() || r === yt() && !t.allowed), Ft = () => ar() && !(o != null && o.linked), Sn = () => {
    const b = yt();
    return !Ft() && !!b && !!(o != null && o.linked) && o.linked !== b;
  }, Mr = (b) => Be("return-to", b), Ls = (b = o == null ? void 0 : o.address) => {
    if (!b) return;
    const $ = e.store.get(Mr(b));
    return $ && bs($) && $ !== b ? $ : void 0;
  }, cr = (b = o == null ? void 0 : o.address) => j && j.for === b ? j.res : null;
  function mr() {
    if (!(o != null && o.address)) return;
    if (o.linked) return { to: o.linked, kind: "linked" };
    const b = Ls();
    if (b) return { to: b, kind: "chosen" };
    const $ = cr();
    if ($ != null && $.ok && $.funder) return { to: $.funder, kind: "funder" };
  }
  const kn = (b) => Be("gift", b);
  function Bt() {
    const b = o == null ? void 0 : o.address;
    if (!b) return null;
    if ((z == null ? void 0 : z.for) === b) return z.info;
    try {
      const $ = JSON.parse(e.store.get(kn(b)) || "null");
      return $ && typeof $.returnTo == "string" && typeof $.treasury == "string" ? $ : null;
    } catch {
      return null;
    }
  }
  const jn = () => (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : ((o == null ? void 0 : o.slot) ?? 0) === 0 ? o == null ? void 0 : o.address : void 0;
  let _t = null, on = null, Mt = !1;
  const Cs = (b) => Be("award-claim", b), E = (b) => Be("award-send", b), U = (b) => {
    try {
      const $ = JSON.parse(e.store.get(E(b)) || "null");
      return $ && typeof $.txid == "string" && e.now() - $.at < 2 * 36e5 ? $ : null;
    } catch {
      return null;
    }
  }, Y = (b) => {
    try {
      const $ = JSON.parse(e.store.get(Cs(b)) || "null");
      return $ && typeof $.txid == "string" && e.now() - $.at < 2 * 36e5 ? $ : null;
    } catch {
      return null;
    }
  };
  async function O(b = !1) {
    var Ae;
    const $ = jn();
    if (!$ || !e.awardStatus || Mt) return;
    const K = (_t == null ? void 0 : _t.for) === $ ? _t : null, ne = K == null ? void 0 : K.view.state, _e = ne === "not-a-player" && ((Ae = Bt()) == null ? void 0 : Ae.drop) === "players", W = K ? _e ? 2e4 : ne === "off" || ne === "not-a-player" ? 30 * 6e4 : Y($) || U($) ? 2e4 : ne === "claimed" ? 10 * 6e4 : 6e4 : 0;
    if (!(K && !b && e.now() - K.at < W)) {
      Mt = !0;
      try {
        const xe = await e.awardStatus($);
        if (_t = { for: $, view: xe, at: e.now() }, xe.state === "claimed" && e.store.set(Cs($), ""), xe.state === "claimed" && xe.holds === !1 && e.store.set(E($), ""), xe.state === "ready" && e.awardName && (on == null ? void 0 : on.for) !== $)
          try {
            on = { for: $, name: await e.awardName($), at: e.now() };
          } catch {
            on = { for: $, name: void 0, at: e.now() };
          }
      } catch {
        _t = { for: $, view: K && K.view.state !== "off" && K.view.state !== "not-a-player" ? { ...K.view, state: "unavailable" } : { state: "unavailable" }, at: e.now() };
      } finally {
        Mt = !1;
      }
    }
  }
  function ee() {
    const b = jn();
    if (!b || (_t == null ? void 0 : _t.for) !== b) return null;
    const $ = _t.view;
    if ($.state === "off" || $.state === "not-a-player") return null;
    const K = $.state === "claimed" ? null : Y(b), ne = $.state === "claimed" && $.holds !== !1 ? U(b) : null;
    return { ...$, ...(on == null ? void 0 : on.for) === b ? { name: on.name } : {}, ...K ? { claimTx: K.txid } : {}, ...ne ? { sendTx: ne.txid } : {} };
  }
  async function oe() {
    var _e;
    const b = o == null ? void 0 : o.address;
    if (!b || !e.giftInfo || !((_e = t == null ? void 0 : t.gifts) != null && _e.enabled) || fe) return;
    const $ = (z == null ? void 0 : z.for) === b ? z : null, K = $ ? $.ok ? $.info ? 30 * 6e4 : 10 * 6e4 : 6e4 : 0;
    if ($ && e.now() - $.at < K) return;
    fe = !0;
    const ne = Bt();
    try {
      const W = await e.giftInfo(b);
      z = { for: b, info: W, ok: !0, at: e.now() }, e.store.set(kn(b), JSON.stringify(W));
    } catch {
      z = { for: b, info: ne, ok: !1, at: e.now() };
    } finally {
      fe = !1;
    }
  }
  const Ce = () => En().reduce((b, $) => Va.includes($.status) ? b + BigInt($.amount || "0") + BigInt($.fee || "0") : b, 0n);
  function ve() {
    if (i === void 0) return 0;
    const b = i - Ce() - BigInt(Wt.length) * Zn($e());
    return b > 0n ? Rg(b, $e()) : 0;
  }
  const De = "OUT OF PLAYS — ADD MORE TO KEEP LISTENING", $t = "EMPTY — ADD STX TO PLAY";
  function at() {
    if (!(t != null && t.here)) return null;
    const b = ($, K) => ({ reason: $, text: K });
    switch (C()) {
      case "connect":
      case "wrong-wallet":
        return b("connect", "CONNECT YOUR WALLET TO LISTEN");
      case "intro":
        return b("setup", "SET UP YOUR PLAYER TO LISTEN");
      case "loading":
        return b("checking", "CHECKING YOUR LISTENING WALLET");
      case "unsupported":
        return b("unavailable", "OPEN IN A BROWSER THAT SUPPORTS PASSKEYS");
      case "not-invited":
      case "off":
        return b("unavailable", "PAID RADIO IS UNAVAILABLE");
      case "locked":
        return b("locked", "UNLOCK TO LISTEN");
      case "link":
        return b("link", "FINISH SETUP TO LISTEN");
      case "over":
        return b("over", "OVER 1 STX — RETURN THE EXCESS");
      case "fund":
        return Ie() ? b("arriving", "YOUR PLAYS ARE ARRIVING") : b("out", Ke() ? De : $t);
      case "ready":
        return !V() || !(o != null && o.session) || o.session.playsLeft < 1 || o.session.expires <= e.now() ? b("off", "SWITCH ON MUSIC SUPPORT TO LISTEN") : R ? ve() < 1 ? b("out", Ke() ? De : $t) : null : b("tab", "PLAYING IN ANOTHER TAB");
      default:
        return null;
    }
  }
  const wt = () => {
    var b;
    return !!(o != null && o.address) && Ke() && !!((b = Bt()) != null && b.player);
  };
  function ht() {
    return wt() ? { locked: !0, known: !0 } : null;
  }
  const pt = 3 * 6e4, an = () => !!Bt() && !!e.history && !(o != null && o.linked);
  async function pn() {
    const b = o.address, $ = Bt(), { balance: K, nonce: ne } = await e.chain.account(b), _e = await e.history(b, !0);
    if (!_e.ok) return null;
    const W = LI({ self: b, balance: K, inbound: _e.inbound, outgoing: _e.outgoing, gift: { sender: $.treasury, payer: $.returnTo } });
    if (!W.ok) return null;
    const Ae = CI(W.parts, za);
    return { balance: K, nonce: ne, parts: W.parts, steps: Ae.steps, tooSmall: Ae.tooSmall.length };
  }
  const Vt = () => Ge ? { state: "unavailable" } : !ie || e.now() - ie.at > pt || i !== void 0 && i !== ie.balance ? { state: "none" } : ie.plan;
  function C() {
    if (!(t != null && t.enabled)) return "off";
    if (!t.here) return "elsewhere";
    const b = yt();
    if (!Ft()) {
      if (!b) return "connect";
      if (!t.allowed) return "not-invited";
    }
    return o ? o.state === "unsupported" ? "unsupported" : o.state === "none" ? "intro" : Sn() ? "wrong-wallet" : o.state === "known" ? "locked" : !Ft() && o.linked !== b ? "link" : i === void 0 ? "loading" : i > js && !o.backedUp ? "over" : i < yn + Zn($e()) ? "fund" : "ready" : "loading";
  }
  const Fe = () => {
    var b, $, K, ne, _e;
    return {
      step: C(),
      busy: d,
      message: x,
      error: I,
      notice: Yt(),
      gate: t,
      main: yt(),
      mainConnected: !!e.main(),
      standIn: Hn(),
      listening: o == null ? void 0 : o.address,
      linked: o == null ? void 0 : o.linked,
      award: ee(),
      unproven: !!(o != null && o.unproven),
      phrase: !!(o != null && o.hasBackup),
      backedUp: !!(o != null && o.backedUp),
      balance: i,
      balanceState: i === void 0 ? void 0 : ((W) => W === "over" && (o != null && o.backedUp) ? "ok" : W)(V$(i, $e())),
      // backed up: over 1 STX reads as a healthy balance
      aboveTarget: i !== void 0 && i > js && !!(o != null && o.backedUp),
      playsLeft: i === void 0 ? 0 : Rg(i, $e()),
      allowance: i === void 0 ? js : pd(i, BigInt(((b = ue()) == null ? void 0 : b.amount) ?? "0")),
      session: (o == null ? void 0 : o.session) ?? null,
      payingOn: V(),
      entries: En(),
      depositTxid: (($ = ue()) == null ? void 0 : $.txid) ?? T,
      depositPending: Ie(),
      arrival: Ie() ? { since: ((K = ue()) == null ? void 0 : K.at) ?? (Re == null ? void 0 : Re.since) ?? e.now(), graceMs: Jl } : null,
      walletOutdated: Ee("like"),
      canAnother: !!o && !Ee("another"),
      canForget: !!o && !Ee("forget"),
      passkeyName: o == null ? void 0 : o.passkeyName,
      hadGift: o != null && o.address && (z == null ? void 0 : z.for) === o.address && z.ok ? !!z.info : null,
      linkedListening: G && G === yt() ? _.map((W) => W.listening) : [],
      serverLinked: !!A && k === `${yt()}:${o == null ? void 0 : o.address}`,
      stuck: Qn().length,
      armed: ae,
      queued: Wt.length,
      solo: Ft(),
      returnTo: (ne = mr()) == null ? void 0 : ne.to,
      returnToKind: (_e = mr()) == null ? void 0 : _e.kind,
      funderState: (() => {
        const W = cr();
        return W ? W.ok ? W.funder ? "found" : "none" : "failed" : "unknown";
      })(),
      funderMultiple: (() => {
        const W = cr();
        return !!W && W.ok && W.distinct > 1;
      })(),
      walletCannotSolo: Ft() && Ee("standalone"),
      walletCannotMulti: Ee("multi"),
      others: ((o == null ? void 0 : o.others) ?? []).filter((W) => W !== yt() && W !== (o == null ? void 0 : o.linked)),
      creditedTo: Ft() && (o != null && o.address) && (M == null ? void 0 : M.for) === o.address && M.main ? M.main : void 0,
      createdHere: !!(o != null && o.address) && e.store.get(Be("created", o.address)) === "1",
      brandNew: !!(o != null && o.address) && i === 0n && (N == null ? void 0 : N.for) === o.address && N.unused,
      gift: (() => {
        const W = Bt();
        return W ? { player: W.player, from: W.from, source: W.source, amount: W.amount, ...W.drop !== void 0 ? { drop: W.drop } : {} } : null;
      })(),
      giftPlays: Bt() ? ve() : 0,
      playCost: Zn($e()),
      giftStop: at(),
      albumLock: ht(),
      returnPlan: Vt(),
      slot: (o == null ? void 0 : o.state) === "unlocked" ? o.slot ?? 0 : 0,
      root: (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : void 0,
      walletCannotAlbums: Ee("slots"),
      likeFunds: (() => {
        var xe;
        const W = We();
        if (!W || (o == null ? void 0 : o.state) !== "unlocked") return null;
        const Ae = Ze();
        return { address: W, balance: Ae, low: xn(Ae), album: Ke(), pending: !!St(W), txid: (xe = St(W)) == null ? void 0 : xe.txid, main: yt() };
      })()
    };
  }, Yt = () => P ? P < 3 ? "Checking the network…" : "The network is slow to answer. Still trying: nothing is lost." : "", ft = (b, $ = "") => {
    x = b, I = $, e.changed();
  };
  async function cn(b, $) {
    if (!d) {
      d = b, I = "", e.changed();
      try {
        await $();
      } catch (K) {
        const ne = K instanceof Error ? K.message : String(K);
        I = /Cancelled in the listening wallet/.test(ne) ? "" : ne, I || (x = "Not now. Nothing was signed.", be = !0);
      } finally {
        d = null, await er(!0);
      }
    }
  }
  const Ts = () => !!(t != null && t.enabled) && t.here && (Ft() || !!yt() && t.allowed), Nr = () => Ts() && !Sn(), Ui = () => "This device's listening wallet belongs to another wallet. Connect that wallet to pay artists or like songs.", Hr = () => {
    if (Sn()) throw new Error(Ui());
  };
  async function Rn() {
    if (!Ts()) throw new Error("Pay-per-play is not open to this wallet yet.");
    if (!(t != null && t.walletOrigin)) throw new Error("Pay-per-play is switched off right now.");
    return s ?? (s = await e.bridge(t.walletOrigin)), s;
  }
  const $n = (b) => {
    const $ = yt();
    return b.request("listening.status", $ ? { main: $ } : void 0);
  };
  async function Ko(b = !1) {
    o != null && o.address && (!b && e.now() - a < 3e4 || (i = await e.chain.balance(o.address), a = e.now(), await rs(b)));
  }
  async function rs(b = !1) {
    const $ = We();
    if (!(!Ke() || !$ || (o == null ? void 0 : o.state) !== "unlocked") && !(!b && (c == null ? void 0 : c.for) === $ && e.now() - c.at < 3e4))
      try {
        c = { for: $, value: await e.chain.balance($), at: e.now() };
      } catch {
      }
  }
  async function ss(b) {
    if ((G !== b || e.now() - J >= 6e4) && (_ = await e.links(b), G = b, J = e.now()), (o == null ? void 0 : o.state) !== "unlocked" || o.linked === b) return;
    const $ = `${b}:${o.address}`;
    k === $ && A || (A = _.find((K) => K.listening === o.address) ?? null, k = $);
  }
  async function Ys() {
    const b = o == null ? void 0 : o.address;
    if (!Ft() || !b || o != null && o.linked || !e.funder || m || !i || i <= 0n) return;
    const $ = cr(b);
    if ($ != null && $.ok && $.funder) return;
    const K = $ != null && $.ok ? 3e4 : Math.min(6e4 * 2 ** Math.max(0, L - 1), 30 * 6e4);
    if (!(j && j.for === b && e.now() - j.at < K)) {
      m = !0;
      try {
        j = { for: b, res: await e.funder(b), at: e.now() };
      } catch {
        j = { for: b, res: { ok: !1 }, at: e.now() };
      } finally {
        m = !1;
      }
      L = j.res.ok ? 0 : L + 1;
    }
  }
  async function mt() {
    const b = o == null ? void 0 : o.address;
    if (!(!Ft() || !b || o != null && o.linked || !e.mainOf || Z) && !(M && M.for === b && (M.ok || e.now() - M.at < 6e4))) {
      Z = !0;
      try {
        M = { for: b, main: await e.mainOf(b), ok: !0, at: e.now() };
      } catch {
        M = { for: b, main: null, ok: !1, at: e.now() };
      } finally {
        Z = !1;
      }
    }
  }
  async function qs() {
    const b = o == null ? void 0 : o.address;
    if (!(!b || (o == null ? void 0 : o.state) !== "unlocked" || i !== 0n || (N == null ? void 0 : N.for) === b) && e.store.get(Be("created", b)) !== "1")
      try {
        N = { for: b, unused: await e.chain.confirmedNonce(b) === 0n };
      } catch {
      }
  }
  async function Oi() {
    var _e;
    const b = o == null ? void 0 : o.address;
    if (!b) return !1;
    let $, K = !1;
    const ne = /* @__PURE__ */ new Map();
    for (const W of re())
      try {
        const Ae = await e.chain.transaction(W.txid);
        if (!Ae) {
          if (q.add(W.txid), e.now() - W.created > 15 * 6e4 && !ne.has(W.address) && ne.set(W.address, await e.chain.confirmedNonce(W.address)), $ = ne.get(W.address), $ !== void 0 && $ > BigInt(W.nonce)) {
            Dt({ ...W, status: "failed", note: "nonce used by another transaction", raw: void 0 });
            continue;
          }
          if ((W.status === "unknown" || W.status === "signed") && W.raw)
            try {
              await e.chain.broadcast(W.raw, W.txid), Dt({ ...W, status: "pending" });
            } catch (Te) {
              qi(Te) && Dt({ ...W, status: "failed", note: Te.message, raw: void 0 });
            }
          continue;
        }
        q.delete(W.txid);
        const xe = String(Ae.tx_status);
        if (xe === "success" && Ae.canonical !== !1 && Ae.is_unanchored === !1) {
          if (Dt({ ...W, status: "confirmed", confirmedAt: e.now(), actualFee: String(Ae.fee_rate ?? W.fee), raw: void 0 }), K = !0, W.kind === "like" && (S = !0, W.status !== "confirmed" && typeof W.liked == "boolean"))
            try {
              (_e = e.likeConfirmed) == null || _e.call(e, W.song, W.liked);
            } catch {
            }
        } else xe.startsWith("abort_") || xe.startsWith("dropped_") ? Dt({ ...W, status: "failed", note: xe, raw: void 0 }) : W.status !== "pending" && Dt({ ...W, status: "pending" });
      } catch {
      }
    for (const W of Ke() ? [b, We()] : [b]) {
      const Ae = St(W);
      if (Ae)
        try {
          const xe = await e.chain.transaction(Ae.txid), Te = String((xe == null ? void 0 : xe.tx_status) ?? "");
          (Te === "success" && xe.is_unanchored === !1 || Te.startsWith("abort_") || Te.startsWith("dropped_") || !xe && e.now() - Ae.at > 2 * 36e5) && (je(null, W), Te === "success" && kt(2e4), a = -1 / 0, c = null, /on its way/i.test(x) && (x = ""));
        } catch {
        }
    }
    return K;
  }
  async function er(b = !1) {
    var $;
    try {
      const K = yt();
      if ((b || !t || r !== K || e.now() - n > 3e5) && (t = await e.config(K), n = e.now(), r = K), !t.enabled || !t.here || !Ft() && (!K || !t.allowed)) {
        s && (o != null && o.session) && await s.request("listening.stop").catch(() => {
        }), ae && is(), e.changed();
        return;
      }
      await Rn(), o = await $n(s), Sn() && o.state === "unlocked" && (Ms(), await s.request("listening.lock").catch(() => {
      }), i = void 0, o = await $n(s)), K && t.allowed && await ss(K), await Ko(b), await Ys(), await mt(), await qs(), await oe(), await O(), await Oi() && await Ko(!0), await rs(), await Fi(), P = 0;
    } catch {
      P++;
    }
    if (C() === "locked" ? Ws() : ae && is(), S) {
      S = !1;
      try {
        ($ = e.likesChanged) == null || $.call(e);
      } catch {
      }
    }
    e.changed(), Wt.length && !Js && dr();
  }
  async function Di(b) {
    const $ = o == null ? void 0 : o.root;
    if (!$ || o != null && o.slot || !(o != null && o.address) || Ee("slots")) return;
    const K = Number(e.store.get(Be("slot", $)));
    if (!(!Number.isSafeInteger(K) || K < 1))
      try {
        const { balance: ne } = await e.chain.account(o.address);
        if (ne >= yn + Zn($e())) return;
        await b.request("listening.openSlot", { slot: K }), o = await $n(b), i = void 0, a = -1 / 0;
      } catch {
      }
  }
  async function os(b, $) {
    var W;
    Hr();
    const K = !(o != null && o.address) || V(o.address), ne = o != null && o.linked ? (W = e.nameOf) == null ? void 0 : W.call(e, o.linked) : void 0;
    await b.request("listening.unlock", { mode: "unlock", terms: K ? as() : void 0, anyPasskey: $, ...yt() ? { main: yt() } : {}, ...ne ? { label: ne } : {} }), o = await $n(b), K && (V(o.address) ? await Bs() : await b.request("listening.stop")), await Di(b), ft(K ? "Unlocked ✓" : "Unlocked ✓ Paying is off.");
    const _e = y;
    y = null, _e && e.now() - _e.at < 12e4 && setTimeout(() => void er(!0).then(() => to(_e)), 0);
  }
  function Ws() {
    ae || d || be || Oe >= 3 || !s || !(o != null && o.address) || (ae = !0, zt = (async () => {
      try {
        await os(s, !1), Oe = 0;
      } catch (b) {
        const $ = b instanceof Error ? b.message : String(b);
        /Cancelled in the listening wallet/.test($) ? Me || (be = !0, ft("Not now. Nothing was signed.")) : /did not answer/.test($) ? await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
        })) : (Oe++, I = $);
      } finally {
        ae = !1;
        const b = Me;
        Me = null, b ? await b() : await er(!0);
      }
    })());
  }
  async function is(b) {
    ae && (Me = async () => {
    }, await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
    })), await zt), b && await b(), e.changed();
  }
  const as = () => ({
    fee: $e().toString(),
    maxPlays: t.limits.maxSessionPlays,
    budget: js.toString(),
    expires: e.now() + t.limits.sessionHours * 36e5
  });
  async function Bs() {
    if (!(o != null && o.address)) return !1;
    if (R || (R = await e.tabLock(o.address)), !R)
      throw await (s == null ? void 0 : s.request("listening.stop").catch(() => {
      })), new Error("Pay-per-play is already running in another tab. Listen from that tab.");
    return !0;
  }
  async function Xo(b, $) {
    const K = o.address, { balance: ne, nonce: _e } = $ ?? await e.chain.account(K);
    i = ne;
    const W = await s.request("listening.prepareReturn", {
      mode: b.mode,
      balance: ne.toString(),
      nonce: _e.toString(),
      fee: za.toString(),
      ...b.amount !== void 0 ? { amount: b.amount.toString() } : {},
      ...b.linked ? {} : { destination: b.to }
    });
    if (W.recipient !== b.to) throw new Error("Return destination does not match what you approved. Nothing was sent.");
    const Ae = b.mode === "amount" ? b.amount : b.mode === "all" ? ne - za : ne - js - za, xe = ia(W.raw);
    if (Wr(xe.payload.recipient).value !== b.to || String(xe.payload.amount) !== W.amount || Ae !== void 0 && W.amount !== Ae.toString())
      throw new Error("Signed return does not match what you approved. Nothing was sent.");
    const Te = {
      id: wd(),
      address: K,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: W.recipient,
      amount: W.amount,
      fee: W.fee,
      nonce: _e.toString(),
      created: e.now(),
      status: "signed",
      raw: W.raw,
      txid: W.txid
    };
    e.validate(Te), Dt(Te);
    try {
      await e.chain.broadcast(W.raw, W.txid), Dt({ ...Te, status: "pending" });
    } catch (ct) {
      throw Dt({ ...Te, status: "unknown", note: ct.message }), ct;
    }
    return W;
  }
  const lr = Tu, zn = za;
  async function Zs(b, $, K) {
    if ((o == null ? void 0 : o.state) !== "unlocked" || !o.address) throw new Error("Unlock the listening wallet first.");
    if (Ee("slots") || Ee("move")) throw new Error("The listening wallet box needs an update before it can move funds. Try again shortly.");
    const ne = o.slot ?? 0;
    if (b === $ || ![b, $].includes(ne) || ![b, $].includes(0)) throw new Error("Funds move between My player and the open album only.");
    const _e = o.root ?? o.address, W = b === 0 ? _e : o.address, Ae = $ === 0 ? _e : o.address, { balance: xe, nonce: Te } = await e.chain.account(W);
    if (xe < K + zn + yn) throw new Error(b === 0 ? "My player does not hold enough for that. Add STX to it first." : "This album does not hold enough to move.");
    const ct = await s.request("listening.signMove", { from: b, to: $, amount: K.toString(), fee: zn.toString(), nonce: Te.toString(), balance: xe.toString() }), v = ia(ct.raw);
    if (ct.from !== W || ct.to !== Ae || ct.amount !== K.toString() || Wr(v.payload.recipient).value !== Ae || String(v.payload.amount) !== K.toString())
      throw new Error("Signed move does not match what was asked. Nothing was sent.");
    const H = {
      id: wd(),
      address: W,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: Ae,
      amount: ct.amount,
      fee: ct.fee,
      nonce: Te.toString(),
      created: e.now(),
      status: "signed",
      raw: ct.raw,
      txid: ct.txid
    };
    e.validate(H), Dt(H);
    try {
      await e.chain.broadcast(ct.raw, ct.txid), Dt({ ...H, status: "pending" });
    } catch (X) {
      throw Dt({ ...H, status: "unknown", note: X.message }), X;
    }
    return je({ txid: ct.txid, amount: ct.amount, at: e.now() }, Ae), Ae === _e && _e !== o.address ? c = null : a = -1 / 0, ct;
  }
  let Pr = !1;
  const Yo = /* @__PURE__ */ new Map(), cs = (b) => Be("float", b);
  async function Fi() {
    if (Pr || (o == null ? void 0 : o.state) !== "unlocked" || !Ke() || Ee("move") || Ee("rootLike") || !o.address) return;
    const b = o.address;
    if (e.store.get(cs(b)) === "1") return;
    const $ = Bt();
    if (!($ != null && $.player) || $.state !== "arrived") return;
    const K = Ze();
    if (K === void 0 || i === void 0) return;
    if (!xn(K)) {
      e.store.set(cs(b), "1");
      return;
    }
    if (St(We()) || Zo() || re().length || i < lr * 4n + yn + zn) return;
    const ne = Yo.get(b);
    if (!(ne && (ne.n >= 3 || e.now() - ne.at < 5 * 6e4))) {
      Pr = !0, Yo.set(b, { n: ((ne == null ? void 0 : ne.n) ?? 0) + 1, at: e.now() });
      try {
        await Zs(o.slot ?? 0, 0, lr), e.store.set(cs(b), "1");
      } catch (_e) {
        console.warn("[radio] likes float not sent yet", _e);
      } finally {
        Pr = !1;
      }
    }
  }
  async function _s(b) {
    if (te().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
    if (Ee("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
    const $ = await pn().catch(() => null);
    if (!$)
      throw ie = null, Ge = !0, new Error("Could not check where the funds came from right now. Nothing was sent. Try again shortly.");
    Ge = !1, i = $.balance;
    const K = { balance: $.balance, nonce: $.nonce };
    if (b === "excess") {
      const xe = Xg($.parts) ?? Ls();
      if (!xe) throw new Error("Choose where to send the excess first.");
      await Xo({ mode: "excess", to: xe, linked: !1 }, K), ie = null, ft("Excess returned ✓ Switch paying back on to continue.");
      return;
    }
    const ne = $.steps;
    if (!ne.length) throw new Error("What is left is too small to return: the network fee would take all of it.");
    if (!(!!ie && ie.balance === $.balance && e.now() - ie.at <= pt && ie.steps.length === ne.length && ie.steps.every((xe, Te) => xe.to === ne[Te].to && xe.mode === ne[Te].mode && xe.send === ne[Te].send))) {
      ie = {
        at: e.now(),
        balance: $.balance,
        steps: ne,
        parts: $.parts,
        plan: { state: "ready", steps: ne.map((xe) => ({ to: xe.to, kind: xe.kind, send: xe.send.toString() })), kept: $.tooSmall, excess: Xg($.parts) }
      }, ft(ne.length > 1 ? `This goes back in ${ne.length} parts, each to whoever it came from. Check below, then confirm.` : "Check where it goes, then confirm.");
      return;
    }
    const W = ne[0], Ae = W.to ?? Ls();
    if (!Ae) throw new Error("Choose where to send the rest first.");
    if (W.mode === "amount" && Ee("partial")) throw new Error("The listening wallet box needs an update before it can return in parts. Try again shortly.");
    await Xo({ mode: W.mode, to: Ae, linked: !1, ...W.mode === "amount" ? { amount: W.send } : {} }, K), ie = null, ne.length === 1 ? (D(!1), ft("Returned ✓ Paying is off.")) : ft(`Returned ✓ ${ne.length - 1} more ${ne.length === 2 ? "part" : "parts"} to go. Return again once this one confirms.`);
  }
  async function zr() {
    if (!(o != null && o.unproven)) return;
    const b = await Rn();
    await b.request("listening.prove"), o = await $n(b);
  }
  const qt = {
    forceRefresh: () => er(!0),
    /**
     * Use this device's listening wallet for `main` without connecting that Stacks wallet (the connect pop-up's
     * "Xtrata Music Wallet · jim.btc"). `null` goes back to asking for a Stacks wallet. Ignored while one is connected.
     */
    useLinked: async (b) => {
      if (!e.main() && !(b !== null && !bs(b))) {
        if (b === Hn()) return er(!0);
        e.store.set(Nn, b ?? ""), I = "", x = "", i = void 0, a = -1 / 0, c = null, await er(!0);
      }
    },
    /**
     * Remove the open player from this device (the wallet box asks in its own panel; the passkey is not touched). Only
     * the listener's own player, only when it is empty and nothing is on its way: checked here as well as on the page.
     */
    forget: () => cn("Check the listening wallet…", async () => {
      const b = await Rn();
      if (Ee("forget")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if ((o == null ? void 0 : o.state) !== "unlocked" || (o.slot ?? 0) !== 0) throw new Error("Unlock your own player first.");
      if (i === void 0) throw new Error("Could not read what this player holds. Nothing was removed.");
      if (i > BigInt((t == null ? void 0 : t.limits.returnFee) ?? "3000")) throw new Error("Empty this player first. Nothing was removed.");
      if (te().length) throw new Error("Wait for the pending payment to confirm. Nothing was removed.");
      Ms(), await b.request("listening.forget"), i = void 0, o = await $n(b), D(!1), ft("Removed from this device ✓");
    }),
    /** `quick`: a free starter player is being claimed, so the wallet box may put off its second passkey check. */
    create: (b) => cn("Waiting for your passkey…", async () => {
      const $ = await Rn(), K = !!(b != null && b.another) && !e.main() && !Ee("another");
      K && (o == null ? void 0 : o.state) === "unlocked" && await $.request("listening.lock"), await $.request("listening.unlock", { mode: "create", terms: as(), ...e.main() ? { main: e.main() } : {}, ...b != null && b.quick && !e.main() ? { quick: !0 } : {}, ...K ? { another: !0 } : {} }), o = await $n($), o.address && e.store.set(Be("created", o.address), "1"), D(!0), ft(Ft() ? "Wallet created ✓ Next: add 1 STX." : "Wallet created ✓ Next: link it."), await Bs();
    }),
    /**
     * A gift funded this wallet (the server sent it from the gift treasury): tracked exactly like a
     * deposit, so the panel says it is on its way and paying starts by itself once it confirms.
     */
    /** The intro song has started for someone claiming a new player: its play waits for the plays to land (30 minutes at most). */
    holdFirstPlay: () => {
      Pn = e.now() + qo;
    },
    /** A gift claim started (true) or stopped for good (false): the plays are expected, so nothing reads as empty meanwhile. */
    giftClaiming: (b) => {
      b ? kt() : Re = null, e.changed();
    },
    giftSent: (b, $) => {
      !(o != null && o.address) || ue() || (je({ txid: b, amount: $.toString(), at: e.now() }), a = -1 / 0, z = null, _t && (_t = { ..._t, at: -1 / 0 }), ft("🎁 Gift on its way ✓ Usually arrives in a few minutes."));
    },
    /**
     * Albums live in numbered wallets of the open passkey. `bindAlbum` proves a number belongs to the passkey (both
     * signatures, no popup) so the server can credit its plays to this listener; the gift claim carries the proof.
     */
    bindAlbum: async (b) => {
      if (Hr(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (Ee("slots")) throw new Error("The listening wallet box needs an update before it can hold albums. Try again shortly.");
      return (await Rn()).request("listening.bindSlot", { slot: b, issued: e.now() });
    },
    /** An album's gift was sent to its wallet (the server sent it from the gift treasury): track it, and open the album. */
    albumArriving: async (b, $, K, ne) => {
      je({ txid: K, amount: ne.toString(), at: e.now() }, $), z = null, await qt.openAlbum(b), ft("🎁 Album on its way ✓ Usually arrives in a few minutes.");
    },
    /** Make a numbered wallet the open one (0 = the listener's own). Plays, funds and the heart's album follow it. */
    openAlbum: (b) => cn("Opening…", async () => {
      if (Hr(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (Ee("slots")) throw new Error("The listening wallet box needs an update before it can open albums. Try again shortly.");
      if (f || u || g) throw new Error("Still sending a payment. Open the album again in a moment.");
      if ((o.slot ?? 0) === b) return;
      Ms(), await s.request("listening.openSlot", { slot: b }), o = await $n(s), i = void 0, a = -1 / 0, ie = null, Ge = !1;
      const $ = o.root;
      $ && b > 0 && e.store.set(Be("slot", $), String(b)), ft(b === 0 ? "My player ✓" : "Album opened ✓");
    }),
    unlock: (b = !1) => {
      const $ = () => cn("Waiting for your passkey…", async () => os(await Rn(), b));
      return ae ? b ? Ee("cancel") ? (ft("Tap Cancel in the listening wallet box first, then choose a different wallet."), Promise.resolve()) : is(async () => {
        (C() === "locked" || C() === "intro") && await $();
      }) : zt : $();
    },
    link: () => cn("Sign in your wallet…", async () => {
      Hr();
      const b = e.main();
      if (!b || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      const $ = (await e.links(b)).find((K) => K.listening === o.address);
      if ($)
        await s.request("listening.link", { main: b, issued: $.issued, mainSignature: $.mainSignature });
      else {
        const K = { main: b, listening: o.address, issued: e.now() }, ne = await e.signWithMain(b, SI(K)), _e = await s.request("listening.link", { main: b, issued: K.issued, mainSignature: ne });
        await e.saveLink({ ...K, mainSignature: ne, listeningSignature: _e.listeningSignature }), J = -1 / 0;
      }
      ft("Linked ✓");
    }),
    /**
     * Before the listener adds anything of their own: a starter player whose passkey was checked once gets its second
     * check now. Resolves true once the wallet is proven (or always was); false if the check failed or was closed.
     */
    prove: async () => o != null && o.unproven ? (await cn("One more passkey check…", zr), !(o != null && o.unproven)) : !0,
    deposit: () => cn("Approve the deposit in your wallet…", async () => {
      Hr(), await zr();
      const b = e.main();
      if (!b || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      if (ue()) throw new Error("A deposit is still confirming. Wait for it before adding more.");
      if (Ve()) throw new Error("Your plays are still arriving. There is nothing to add: wait for them, and add STX only once they are used up.");
      await Ko(!0);
      const $ = pd(i ?? 0n);
      if ($ <= 0n) throw new Error("This wallet already holds 1 STX. No deposit needed.");
      T = await e.deposit(b, o.address, $), T && je({ txid: T, amount: $.toString(), at: e.now() }), ft("Deposit sent ✓ Usually confirms in a few minutes.");
    }),
    /**
     * Top up the main listener wallet (the one that signs every like) from the connected main wallet. Works whichever
     * album is open; with the main listener wallet open it is the same deposit as `deposit`.
     */
    topUpLikes: () => cn("Approve the top-up in your wallet…", async () => {
      Hr(), await zr();
      const b = e.main(), $ = We();
      if (!b || !$) throw new Error("Connect your main wallet first, or send STX to the address shown.");
      if (St($)) throw new Error("A top-up is still confirming. Wait for it before adding more.");
      const K = await e.chain.balance($);
      Ke() ? c = { for: $, value: K, at: e.now() } : (i = K, a = e.now());
      const ne = pd(K);
      if (ne <= 0n) throw new Error("Your main listener wallet already holds 1 STX. No top-up needed.");
      const _e = await e.deposit(b, $, ne);
      _e && je({ txid: _e, amount: ne.toString(), at: e.now() }, $), ft("Top-up sent ✓ Likes carry on once it confirms, usually a few minutes.");
    }),
    /** Add plays to the open album from My player (the first wallet). One of `TOP_UP_PLAYS`. */
    topUpAlbum: (b) => cn("Adding plays…", async () => {
      if (Hr(), !Ke()) throw new Error("Open the album you want to add plays to first.");
      if (!El.includes(b)) throw new Error("Choose one of the amounts offered.");
      const $ = TI(b, $e());
      if (f || u || g) throw new Error("Still sending a payment. Try again in a moment.");
      if (re().length || ue()) throw new Error("Wait for the pending payment to confirm, then add more.");
      await Zs(0, o.slot ?? 0, $), ft("Plays added ✓ They arrive in a few minutes.");
    }),
    switchOn: () => cn("Confirm in the listening wallet…", async () => {
      if (!Nr()) throw new Error("Connect your wallet first.");
      await Bs(), await s.request("listening.approveSession", as()), D(!0), ft("Paying is on ✓");
    }),
    /** Give up on payments the chain has never seen after 30 minutes. Their signed bytes are discarded. */
    clearStuck: () => cn("Clearing…", async () => {
      for (const b of Qn())
        await e.chain.transaction(b.txid) || Dt({ ...b, status: "failed", note: "never seen on-chain; cleared by listener", raw: void 0 });
      ft("Cleared ✓");
    }),
    switchOff: () => cn("Switching off…", async () => {
      Ms(), await (s == null ? void 0 : s.request("listening.stop")), D(!1), ft("Music support is off. Playback is paused.");
    }),
    /**
     * Write down the backup words. The wallet box shows them and asks three back; this page never sees a word, only
     * that it was done. For a player that has a phrase, while it is open.
     */
    backup: () => cn("Showing your backup words in the box…", async () => {
      if (!(o != null && o.hasBackup)) throw new Error("This player was made before backup words existed, so it has none.");
      const b = await Rn();
      await b.request("listening.backup"), o = await $n(b), ft("Backed up ✓ Keep those 24 words somewhere safe and private.");
    }),
    /**
     * The open player signs a request about the albums it keeps (releases.ts). No panel: it is a structured message
     * that can move nothing. Rejects when the player is locked or the wallet box is too old.
     */
    signShelf: async (b, $) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first.");
      if (Ee("shelf")) throw new Error("The listening wallet box needs an update before it can keep albums. Try again shortly.");
      return (await Rn()).request("listening.signShelf", { action: b, ...$ ? { release: $ } : {} });
    },
    /** Ask again where the player's record stands, and what name it would carry (after linking a wallet, say). */
    awardRefresh: async () => {
      on = null, await O(!0), e.changed();
    },
    /**
     * Claim the player's Music Hero record. The server signs the record (with the name, or the address alone); the
     * wallet box reads it, shows it and signs the claim; this page sends it. The player pays the network fee only.
     */
    claimAward: (b) => cn("Confirm in the listening wallet…", async () => {
      var Te, ct, v, H;
      const $ = jn();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !$) throw new Error("Unlock your player first.");
      if (!e.awardNote) throw new Error("Awards are not available here.");
      if (Ee("award")) throw new Error("The listening wallet box needs an update before it can claim a record. Try again shortly.");
      if (Y($)) throw new Error("Your claim is already on its way. It usually confirms in a minute or two.");
      if (f || u || g || re().length) throw new Error("A payment is still confirming. Claim as soon as it has.");
      await Bs();
      const K = await e.awardNote($, b), { balance: ne, nonce: _e } = await e.chain.account($);
      if (ne < ul) throw new Error("Your player needs a little STX for the network fee to claim. Add plays first.");
      const Ae = await (await Rn()).request("listening.signAward", {
        cls: K.cls,
        number: K.number,
        plays: K.plays,
        record: K.record,
        signature: K.signature,
        fee: ul.toString(),
        nonce: _e.toString(),
        balance: ne.toString()
      }), xe = ia(Ae.raw);
      if (Ae.hero !== $ || Ae.number !== K.number || ((ct = (Te = xe.payload) == null ? void 0 : Te.functionName) == null ? void 0 : ct.content) !== "claim" || ((H = (v = xe.payload) == null ? void 0 : v.contractName) == null ? void 0 : H.content) !== W$.split(".")[1])
        throw new Error("The signed claim does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(Ae.raw, Ae.txid), e.store.set(Cs($), JSON.stringify({ txid: Ae.txid, at: e.now() })), a = -1 / 0, _t && (_t = { ..._t, at: -1 / 0 }), ft("Record claimed ✓ It is being made now: about a minute.");
    }),
    /**
     * Send the player's claimed record to another address. The wallet box shows the inscription and the full address
     * and the listener confirms there; the transaction can move that one inscription and nothing else.
     */
    sendAward: (b) => cn("Confirm in the listening wallet…", async () => {
      var ct, v, H;
      const $ = jn(), K = ee();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !$) throw new Error("Unlock your player first.");
      if ((K == null ? void 0 : K.state) !== "claimed" || K.inscription === void 0) throw new Error("There is no record to send yet.");
      if (K.holds === !1) throw new Error("This record has already been sent.");
      if (K.holds !== !0) throw new Error("Could not check that your player still holds the record. Try again shortly.");
      if (U($)) throw new Error("Your record is already on its way.");
      const ne = b.trim();
      if (!bs(ne)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (ne === $) throw new Error("That is your player itself. Enter the address to send it to.");
      if (Ee("sendRecord")) throw new Error("The listening wallet box needs an update before it can send a record. Try again shortly.");
      if (f || u || g || re().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await Bs();
      const { balance: _e, nonce: W } = await e.chain.account($);
      if (_e < ul) throw new Error("Your player needs a little STX for the network fee. Add plays first.");
      const xe = await (await Rn()).request("listening.signSendRecord", { inscription: K.inscription, recipient: ne, fee: ul.toString(), nonce: W.toString(), balance: _e.toString() }), Te = ia(xe.raw);
      if (xe.from !== $ || xe.recipient !== ne || xe.inscription !== K.inscription || ((v = (ct = Te.payload) == null ? void 0 : ct.functionName) == null ? void 0 : v.content) !== "transfer" || Wr((H = Te.payload.functionArgs) == null ? void 0 : H[2]).value !== ne)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(xe.raw, xe.txid), e.store.set(E($), JSON.stringify({ txid: xe.txid, at: e.now() })), a = -1 / 0, _t && (_t = { ..._t, at: -1 / 0 }), ft("Record sent ✓ It arrives in a minute or two.");
    }),
    lock: () => cn("Locking…", async () => {
      Ms(), await (s == null ? void 0 : s.request("listening.lock")), i = void 0, ft("Locked ✓");
    }),
    /** Passkey-only: send returns to this address instead of the funder. Public data, kept on this device. */
    setReturnAddress: (b) => {
      const $ = String(b ?? "").trim();
      if (!(o != null && o.address)) return ft("", "Unlock the listening wallet first.");
      if (!bs($)) return ft("", "Enter a standard mainnet address (it starts with SP).");
      if ($ === o.address) return ft("", "That is this listening wallet itself. Enter a different address.");
      e.store.set(Mr(o.address), $), ft("Returns will go to that address. You confirm it in the listening wallet before anything is sent.");
    },
    clearReturnAddress: () => {
      o != null && o.address && e.store.set(Mr(o.address), ""), e.changed();
    },
    returnFunds: (b) => cn("Check the return in the listening wallet…", async () => {
      if (!Nr()) throw new Error("Connect your wallet first.");
      if (!(o != null && o.address)) throw new Error("Unlock the listening wallet first.");
      if (an()) return _s(b);
      const $ = mr();
      if (!$) throw new Error(Ft() ? "Choose where to send the funds first." : "Link your main wallet first.");
      if ($.kind !== "linked" && Ee("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
      if (te().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
      await Xo({ mode: b, to: $.to, linked: $.kind === "linked" }), b === "all" && D(!1), ft(b === "all" ? $.kind === "linked" ? "Returned to your wallet ✓ Paying is off." : "Returned ✓ Paying is off." : "Excess returned ✓ Switch paying back on to continue.");
    })
  }, Wt = [], ur = 10, qo = 30 * 6e4;
  let Js = !1, Pn = 0;
  const Wo = (b) => e.now() < Pn && (b === "intro" || b === "locked" || b === "link" || b === "fund" && Ie()), Zo = () => f || !!d || u || g, Ms = () => {
    Wt.length && (Wt.length = 0, e.changed());
  };
  async function Qs(b) {
    if (!Wt.some(($) => $.id === b.id) && !En().some(($) => $.id === b.id) && (Wt.push({ ...b, at: e.now() }), Wt.length > ur && Wt.shift()), Zo() || te().length) {
      const $ = Wt.length;
      x = `Queued ${$ === 1 ? "this song" : $ + " songs"}: paid as soon as the wallet is free.`, e.changed();
    }
    await dr();
  }
  async function dr() {
    if (!Js) {
      Js = !0;
      try {
        for (; Wt.length; ) {
          for (; Wt.length && e.now() - Wt[0].at > qo; ) Wt.shift();
          if (!Wt.length || Zo() || await eo(Wt[0]) === "wait") return;
          Wt.shift();
        }
      } finally {
        Js = !1, e.changed();
      }
    }
  }
  async function eo(b) {
    var $;
    f = !0;
    try {
      await er();
      const K = C();
      if (K === "loading" || Wo(K)) return "wait";
      if (K !== "ready" || !V() || !(o != null && o.session) || o.session.playsLeft < 1 || !R) return "done";
      if (te().length) return "wait";
      B || (await e.chain.verify(), B = !0);
      const ne = o.address, { balance: _e, nonce: W } = await e.chain.account(ne);
      i = _e, a = e.now();
      const Ae = await e.chain.owner(gd, b.song);
      if (Ae === ne || Ae === yt()) return "done";
      const xe = await s.request("listening.signPlay", {
        core: gd,
        song: b.song,
        receipt: b.id,
        fee: $e().toString(),
        nonce: W.toString(),
        balance: _e.toString()
      }), Te = {
        id: b.id,
        address: ne,
        kind: "play",
        core: gd,
        song: b.song,
        recipient: Ae,
        amount: "50",
        fee: $e().toString(),
        nonce: W.toString(),
        created: e.now(),
        status: "signed",
        raw: xe.raw,
        txid: xe.txid,
        // Display only: the radio's title and artist for this song, kept with the public history.
        ...b.title ? { title: String(b.title).slice(0, 120) } : {},
        ...b.artist ? { artist: String(b.artist).slice(0, 120) } : {}
      };
      e.validate(Te), Dt(Te);
      const ct = b.title ? `“${b.title}”${b.artist ? ` by ${b.artist}` : ""}` : `song #${b.song}`;
      try {
        await e.chain.broadcast(xe.raw, xe.txid), Dt({ ...Te, status: "pending" }), x = `♪ Paid ${ct}`, I = "";
      } catch (v) {
        Dt({ ...Te, status: qi(v) ? "failed" : "unknown", note: v.message, ...qi(v) ? { raw: void 0 } : {} }), I = v.message;
      }
      return o = await $n(s), "done";
    } catch (K) {
      const ne = K instanceof Error ? K.message : "payment unavailable";
      return ($ = Bt()) != null && $.player ? (x = "Payment is taking a moment: " + ne, "wait") : (x = "This song played free: " + ne, "done");
    } finally {
      f = !1, e.changed();
    }
  }
  function Jo(b) {
    return !(t != null && t.here) || !["ready", "fund", "over", "locked", "link", "loading"].includes(C()) || Ee("like") ? !1 : (to(b), !0);
  }
  async function to(b) {
    const $ = b.title ? `“${b.title}”` : `song #${b.song}`, K = (we) => {
      var Zt;
      I = we, x = "";
      try {
        (Zt = e.likeFailed) == null || Zt.call(e, b.song);
      } catch {
      }
      e.changed();
    }, ne = Ke(), _e = C(), W = yt(), Ae = ne && (_e === "fund" || _e === "over") ? "ready" : _e, xe = Ft() ? We() : W;
    if (Ae === "locked") {
      y = { ...b, at: e.now() }, ft(`Unlock to like ${$}. It sends straight after.`);
      return;
    }
    if (Ae === "wrong-wallet") return K(Ui());
    if (Ae === "link") return K("Link the listening wallet to your main wallet first, so your likes count for it.");
    if (Ft() && Ee("standalone")) return K("The listening wallet box needs an update before it can like on its own. Try again shortly.");
    if (Ae === "fund") return K("Top up the listening wallet to like: each like or unlike costs 0.0003 STX.");
    if (Ae === "over") return K("Return the excess first: the listening wallet holds more than 1 STX.");
    if (ne) {
      await rs(!0);
      const we = Ze();
      if (xn(we))
        return e.changed(), K(Ql);
    }
    if (Ae !== "ready" || !xe) return K("Still checking the listening wallet. Try the heart again in a moment.");
    if (!(o != null && o.session)) return K("Paying is switched off. Switch it on to like from the listening wallet.");
    if (!R) return K("Pay-per-play is running in another tab. Like from that tab.");
    const Te = En(We()).find((we) => we.kind === "like" && we.song === b.song);
    if (Te && Va.includes(Te.status))
      return K(`Your last like for ${$} is still on its way. It can change again once it confirms.`);
    if (u) return K("One like at a time: your last one is still being sent.");
    if ((Te == null ? void 0 : Te.status) === "confirmed" && e.now() - (Te.confirmedAt ?? 0) < _I)
      return K(`Your like for ${$} has only just confirmed. Try again in a moment.`);
    let ct;
    g = !0;
    try {
      ct = e.likeState ? (await e.likeState(xe, b.song)).by : b.likedBy ?? [];
    } catch {
      ct = b.likedBy;
    } finally {
      g = !1;
    }
    if (!ct) return K(`Could not check ${$} right now. Try the heart again.`);
    const v = We(), X = ((Te == null ? void 0 : Te.status) === "confirmed" && typeof Te.liked == "boolean" && e.now() - (Te.confirmedAt ?? Te.created) < 5 * 6e4 ? Te.liked : void 0) ?? ct.includes(v);
    if (!X && ct.some((we) => we !== v)) return K(Ft() ? `${$} was liked from another wallet of yours. Unlike it there.` : `${$} was liked from your main wallet${ct.includes(W) ? "" : " or another listening wallet"}. Unlike it there (♥ ON-CHAIN).`);
    await ls({ song: b.song, liked: !X, title: b.title, artist: b.artist });
  }
  async function ls(b) {
    var ne, _e, W;
    if (u) {
      ft("Still sending your last like. Try again in a moment.");
      return;
    }
    u = !0;
    const $ = b.title ? `“${b.title}”${b.artist ? ` by ${b.artist}` : ""}` : `song #${b.song}`, K = e.wait ?? ((Ae) => new Promise((xe) => setTimeout(xe, Ae)));
    try {
      ft(`${b.liked ? "Liking" : "Unliking"} ${$}…`);
      const Ae = e.now() + 12e4;
      for (; f || (Ke() ? En(We()).some((X) => Va.includes(X.status)) : te().length); ) {
        if (e.now() > Ae) throw new Error("An earlier payment is still confirming. Try the like again shortly.");
        await K(5e3), await er(!0);
      }
      if (!Ke() && C() !== "ready" || (o == null ? void 0 : o.state) !== "unlocked" || !o.session) throw new Error("Paying stopped before the like was sent.");
      const xe = We(), { balance: Te, nonce: ct } = await e.chain.account(xe);
      if (Ke() ? c = { for: xe, value: Te, at: e.now() } : (i = Te, a = e.now()), xn(Te)) throw new Error(Ql);
      const v = await s.request("listening.signLike", {
        song: b.song,
        liked: b.liked,
        fee: Xt().toString(),
        nonce: ct.toString(),
        balance: Te.toString()
      }), H = {
        id: wd(),
        address: xe,
        kind: "like",
        core: 0,
        song: b.song,
        liked: b.liked,
        recipient: "",
        amount: "0",
        fee: Xt().toString(),
        nonce: ct.toString(),
        created: e.now(),
        status: "signed",
        raw: v.raw,
        txid: v.txid,
        ...b.title ? { title: String(b.title).slice(0, 120) } : {},
        ...b.artist ? { artist: String(b.artist).slice(0, 120) } : {}
      };
      e.validate(H), Dt(H);
      try {
        await e.chain.broadcast(v.raw, v.txid), Dt({ ...H, status: "pending" }), x = `${b.liked ? "♥ Liked" : "Unliked"} ${$}`, I = "";
        try {
          (ne = e.likeSent) == null || ne.call(e, b.song, b.liked);
        } catch {
        }
      } catch (X) {
        if (Dt({ ...H, status: qi(X) ? "failed" : "unknown", note: X.message, ...qi(X) ? { raw: void 0 } : {} }), I = X.message, qi(X)) try {
          (_e = e.likeFailed) == null || _e.call(e, b.song);
        } catch {
        }
      }
      o = await $n(s);
    } catch (Ae) {
      I = "Like not sent: " + (Ae instanceof Error ? Ae.message : "the listening wallet is unavailable");
      try {
        (W = e.likeFailed) == null || W.call(e, b.song);
      } catch {
      }
    } finally {
      u = !1, e.changed(), dr();
    }
  }
  return { snapshot: Fe, refresh: er, onListened: Qs, heart: Jo, toggleLike: to, ...qt };
}
const A1 = ["Connect", "Passkey", "Link & fund", "Listen"], E1 = ["Passkey", "Add 1 STX", "Listen"], Nf = (e) => e ? E1 : A1;
function NI(e) {
  if (e.solo) return HI(e);
  const t = A1.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= t ? s : `Step ${r + 1} of ${t} · ${s}` });
  switch (e.step) {
    case "off":
    case "loading":
      return null;
    case "elsewhere":
      return n(0, "open the pay-per-play radio");
    case "connect":
      return n(0, "connect your wallet above");
    case "not-invited":
      return n(0, "this wallet is not in the test yet", !0);
    case "wrong-wallet":
      return n(0, "connect the wallet this listening wallet belongs to", !0);
    case "unsupported":
      return n(1, "this browser cannot make a passkey wallet", !0);
    case "intro":
      return n(1, "create your passkey listening wallet");
    case "locked":
      return n(1, "unlock your passkey listening wallet");
    case "link":
      return n(2, "link to your main wallet");
    case "fund":
      return n(2, e.depositPending ? "funds on their way: nothing to do" : "add up to 1 STX");
    case "over":
      return n(2, "over 1 STX: return the excess", !0);
    case "ready": {
      if (!e.payingOn || !e.session || e.session.playsLeft < 1) return n(3, "switch paying on");
      const r = e.entries.filter((s) => s.kind === "play");
      return r.some((s) => s.status === "confirmed") ? n(t, "Paid plays are taking place") : r.some((s) => ["signed", "pending", "unknown"].includes(s.status)) ? n(3, "first paid play sent, confirming") : n(3, "listen to a song for 30 seconds");
    }
    default:
      return null;
  }
}
function HI(e) {
  const t = E1.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= t ? s : `Step ${r + 1} of ${t} · ${s}` });
  switch (e.step) {
    case "off":
    case "loading":
      return null;
    case "elsewhere":
      return n(0, "open the pay-per-play radio");
    case "unsupported":
      return n(0, "this browser cannot make a passkey wallet", !0);
    case "intro":
      return n(0, "create your passkey listening wallet");
    case "locked":
      return n(0, "unlock your passkey listening wallet");
    case "fund":
      return n(1, e.depositPending ? "your funds are on their way: nothing to do" : "add 1 STX: anyone can send it to your address");
    case "over":
      return n(1, "over 1 STX: return the excess", !0);
    case "ready": {
      if (!e.payingOn || !e.session || e.session.playsLeft < 1) return n(2, "switch paying on");
      const r = e.entries.filter((s) => s.kind === "play");
      return r.some((s) => s.status === "confirmed") ? n(t, "Paid plays are taking place") : r.some((s) => ["signed", "pending", "unknown"].includes(s.status)) ? n(2, "first paid play sent, confirming") : n(2, "listen to a song for 30 seconds");
    }
    default:
      return null;
  }
}
function PI(e, t) {
  return !t || t.at >= Nf(!!e.solo).length || e.heard || e.step === "wrong-wallet" || e.entries.some((n) => n.kind === "play") || e.creditedTo ? !1 : !(e.step === "locked" && e.linked);
}
const UI = (e) => typeof e == "string" && e.toLowerCase().includes("asigna");
function OI(e = typeof window > "u" ? void 0 : window) {
  if (!e) return !1;
  let t = e;
  try {
    const n = e;
    n.top && n.top !== n.self && n.top.location.origin === n.location.origin && (t = n.top);
  } catch {
  }
  return t.LeatherProvider || t.XverseProviders || t.HiroWalletProvider || t.StacksProvider ? !0 : [t.btc_providers, t.webbtc_providers, t.webbtc_stx_providers].some((n) => Array.isArray(n) && n.some((r) => (r == null ? void 0 : r.id) && !UI(r.id)));
}
const DI = {}, FI = {
  mainnet: [
    "https://stacks-node-api.mainnet.stacks.co",
    "https://api.mainnet.hiro.so"
  ],
  testnet: [
    "https://stacks-node-api.testnet.stacks.co",
    "https://api.testnet.hiro.so"
  ]
}, jI = (e) => {
  const t = DI;
  return e === "mainnet" ? t.VITE_STACKS_API_MAINNET : t.VITE_STACKS_API_TESTNET;
}, RI = (e) => `/hiro/${e}`, zI = (e) => e.startsWith("/") && typeof window < "u" ? `${window.location.origin}${e}` : e, VI = (e) => {
  const t = jI(e);
  if (t)
    return [zI(t)];
  const n = FI[e];
  return typeof window < "u" ? [`${window.location.origin}${RI(e)}`, ...n.filter((s) => !s.includes("hiro.so"))] : n;
}, GI = {}, Yg = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
}, KI = "xtrata.log.enabled", XI = "xtrata.log.level", YI = "xtrata.log.tags", qI = "xtrata.log.dedupe", dl = (e) => {
  try {
    return typeof localStorage > "u" ? null : localStorage.getItem(e);
  } catch {
    return null;
  }
}, WI = (e) => {
  if (!e)
    return !0;
  const t = e.toLowerCase();
  return t !== "false" && t !== "0" && t !== "off";
}, ZI = (e) => {
  if (!e)
    return null;
  const t = e.toLowerCase();
  return t === "debug" || t === "info" || t === "warn" || t === "error" ? t : null;
}, JI = (e) => {
  if (!e)
    return !1;
  const t = e.toLowerCase();
  return t === "true" || t === "1" || t === "on";
}, QI = (e) => {
  if (!e)
    return null;
  const t = e.split(",").map((n) => n.trim().toLowerCase()).filter((n) => n.length > 0);
  return t.length === 0 ? null : t.includes("*") || t.includes("all") ? /* @__PURE__ */ new Set(["*"]) : new Set(t);
}, eL = () => {
  const e = GI ?? {}, t = dl(KI) ?? e.VITE_LOG_ENABLED, n = dl(XI) ?? e.VITE_LOG_LEVEL, r = dl(YI) ?? e.VITE_LOG_TAGS, s = dl(qI) ?? e.VITE_LOG_DEDUPE;
  return {
    enabled: WI(t),
    level: ZI(n) ?? "warn",
    tags: QI(r),
    dedupe: JI(s)
  };
}, tL = (e, t, n) => !e.enabled || Yg[n] < Yg[e.level] ? !1 : !e.tags || e.tags.has("*") ? !0 : e.tags.has(t.toLowerCase()), nL = (e, t, n, r) => {
  const s = eL();
  if (!tL(s, t, e) || sL(s.dedupe))
    return;
  const o = `[xtrata:${t}] ${n}`, i = console[e] ?? console.log;
  r !== void 0 ? i(o, r) : i(o);
}, rL = /* @__PURE__ */ new Set();
let qg = null;
const sL = (e, t, n, r, s) => (qg !== e && (rL.clear(), qg = e), !1), oL = (e, t, n) => nL("debug", e, t, n), iL = {}, aL = {
  mainnet: "SP2QEZ06AGJ3RKJPBV14SY1V5BBFNAW33D96YPGZF.BNS-V2",
  testnet: null
}, cL = (e) => {
  const t = iL, n = e === "testnet" ? t.VITE_BNSV2_CONTRACT_TESTNET : t.VITE_BNSV2_CONTRACT_MAINNET, r = typeof n == "string" ? n.trim() : "";
  return r ? r.includes(".") ? r : null : aL[e];
}, lL = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/, uL = (e) => {
  if (!e)
    return null;
  const t = e.trim();
  if (!t)
    return null;
  const n = t.toLowerCase();
  return lL.test(n) ? n : null;
}, dL = (e) => e.replace(/\/+$/, ""), fL = (e) => e instanceof Error ? e.message || e.name || "Error" : typeof e == "string" ? e : String(e), Wg = (e) => {
  if (typeof e != "string")
    return null;
  const t = e.startsWith("0x") ? e.slice(2) : e;
  if (!t || t.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(t))
    return null;
  let n = "";
  for (let r = 0; r < t.length; r += 2) {
    const s = Number.parseInt(t.slice(r, r + 2), 16);
    if (s < 32 || s > 126)
      return null;
    n += String.fromCharCode(s);
  }
  return n;
}, Wi = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : null, hL = (e) => {
  var c, d;
  let t;
  try {
    t = Wr(q6(e));
  } catch {
    return null;
  }
  const n = Wi(t);
  if (!n || n.success === !1)
    return null;
  const r = Wi(n.value), s = Wi(r == null ? void 0 : r.value), o = Wi(s == null ? void 0 : s.value);
  if (!o)
    return null;
  const i = Wg((c = Wi(o.name)) == null ? void 0 : c.value), a = Wg((d = Wi(o.namespace)) == null ? void 0 : d.value);
  return !i || !a ? null : uL(`${i}.${a}`);
}, pL = async (e) => {
  const [t, n] = e.contractId.split("."), r = `${dL(
    e.baseUrl
  )}/v2/contracts/call-read/${t}/${n}/get-primary`, s = await fetch(r, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender: e.address,
      arguments: [e1(Ub(e.address))]
    }),
    signal: e.signal
  });
  if (!s.ok)
    throw new Error(`BNS primary lookup failed (${s.status})`);
  const o = await s.json();
  return !(o != null && o.okay) || typeof o.result != "string" ? null : hL(o.result);
}, gL = async (e) => {
  const t = e.address.trim();
  if (!la(t))
    return null;
  const n = cL(e.network);
  if (!n)
    return null;
  let r = null;
  for (const s of VI(e.network))
    try {
      return await pL({
        baseUrl: s,
        contractId: n,
        address: t,
        signal: e.signal
      });
    } catch (o) {
      r = o;
    }
  return oL("bns", "Primary BNS name lookup unavailable", {
    address: t,
    network: e.network,
    error: fL(r)
  }), null;
};
function yL(e, t, n = {}) {
  const r = n.retryAfterMs ?? 3e4, s = n.now ?? Date.now, o = /* @__PURE__ */ new Map(), i = (a, c) => {
    c.pending = !0, c.failedAt = void 0, Promise.resolve().then(() => e(a)).then((d) => {
      c.pending = !1, d && (c.name = d, t());
    }).catch(() => {
      c.pending = !1, c.failedAt = s();
    });
  };
  return {
    get(a) {
      if (!a) return null;
      let c = o.get(a);
      return c ? !c.pending && c.name === null && c.failedAt !== void 0 && s() - c.failedAt >= r && i(a, c) : (c = { name: null, pending: !1 }, o.set(a, c), i(a, c)), c.name;
    }
  };
}
const Zg = Object.freeze({
  8: "melophonic",
  312: "Hundred Little Reasons",
  315: "melophonic",
  577: "Cicada",
  688: "Cicada",
  689: "Cicada",
  785: "Cicada",
  1050: "Cicada",
  1097: "Audionals",
  1099: "Audionals",
  1101: "Audionals",
  1105: "Audionals",
  1107: "Audionals",
  1117: "Cicada",
  1120: "Audionals",
  1122: "Hundred Little Reasons",
  2186: "Hundred Little Reasons",
  2187: "Hundred Little Reasons",
  2188: "Hundred Little Reasons",
  2189: "Hundred Little Reasons",
  2190: "Hundred Little Reasons",
  2753: "BotCupid",
  2755: "botcupid",
  2756: "botcupid",
  2830: "Xtrata Demo",
  2883: "Audionals - The Opera",
  2885: "Audionals - The Opera",
  2889: "Audionals - The Opera",
  2892: "Audionals - The Opera",
  2895: "Audionals - The Opera",
  2896: "Audionals - The Opera",
  2910: "Audionals - The Opera",
  2964: "3ai3",
  2971: "Audionals",
  2972: "Audionals",
  2978: "Audionals",
  2981: "Audionals",
  2985: "3ai3",
  3018: "3ai3",
  3020: "3ai3",
  3031: "3ai3",
  3032: "3ai3",
  3036: "3ai3"
}), Jg = Object.freeze({ 139: "melophonic" });
function Qg(e, t = "") {
  const n = String(e);
  return Object.hasOwn(Zg, n) ? Zg[n] : Object.hasOwn(Jg, n) ? Jg[n] : t;
}
const ey = Object.freeze({ 139: "Subterranean (Extended Mix with Phil Hartnoll)", 312: "Smalltalk", 315: "Entertainment" });
function ty(e, t = "") {
  return Object.hasOwn(ey, String(e)) ? ey[String(e)] : t;
}
const k1 = 10000n, Kh = 1000000n, eu = 3000n, wL = (e, t) => `${e}#gift=${t}`, mL = 100, Ga = (e, t = ns) => e <= yn ? 0 : Number((e - yn) / Zn(t)), ny = (e) => typeof e == "string" && /^[A-Za-z0-9_-]{22}$/.test(e), Xh = "xtrata.xyz/radio/gifts", Ja = mL, bL = "Create a prefunded Xtrata radio gift batch", xL = (e) => ({
  domain: _r({ name: Et(Xh), version: Et("1"), "chain-id": Mn(1) }),
  message: _r({
    purpose: Et(bL),
    creator: Et(e.creator),
    count: Mn(e.count),
    amount: Mn(BigInt(e.amount)),
    label: Et(e.label),
    issued: Mn(e.issued),
    ...e.player ? { player: Et(e.player) } : {}
  })
}), $1 = (e, t, n = ns) => yn + BigInt(e) * Zn(n) + (t ? Tu : 0n), SL = (e, t = ns) => Number((Kh - yn - (e ? Tu : 0n)) / Zn(t)), I1 = (e, t) => BigInt(e) * (t + eu);
function vL(e, t, n, r = ns) {
  const s = n ? Tu : 0n, o = t > yn + s ? t - yn - s : 0n, i = Number(o / Zn(r));
  return {
    plays: i,
    /** Of one copy: what goes to song holders, and what is network fee, if all its plays are used. */
    holders: BigInt(i) * Wl,
    fees: BigInt(i) * r,
    reserve: yn,
    float: s,
    /** Network fee the treasury spends sending the copy (or refunding it). */
    sendFee: eu,
    perCopy: t + eu,
    total: I1(e, t)
  };
}
const AL = (e) => e >= k1 && e <= Kh, EL = 90, ry = [30, 90], kL = "Extend my prefunded Xtrata radio gift batches; no spending permission", $L = (e) => ({
  domain: _r({ name: Et(Xh), version: Et("1"), "chain-id": Mn(1) }),
  message: _r({ purpose: Et(kL), creator: Et(e.creator), batch: Et(e.batch), days: Mn(e.days), issued: Mn(e.issued) })
}), sy = 40, IL = "Create an Xtrata radio gift player", Hf = (e) => typeof e == "string" && /^[0-9a-f]{16}$/.test(e), LL = /^[^\u0000-\u001f\u007f<>]+$/u;
function oy(e, t, n) {
  return typeof e != "string" ? !1 : e.length ? e.length <= t && e === e.trim() && LL.test(e) : !n;
}
function L1(e) {
  if (!e || typeof e != "object") throw new Error("A player needs a definition.");
  if (!oy(e.title, 60, !0)) throw new Error("Title: 1 to 60 plain characters.");
  if (!oy(e.subtitle ?? "", 80, !1)) throw new Error("Subtitle: up to 80 plain characters.");
  if (!Array.isArray(e.tracks) || e.tracks.length < 1 || e.tracks.length > sy) throw new Error(`A player holds 1 to ${sy} songs.`);
  const t = /* @__PURE__ */ new Set();
  for (const s of e.tracks) {
    if (!Number.isSafeInteger(s) || s < 1) throw new Error("Songs are catalogue token numbers.");
    if (t.has(s)) throw new Error("A song appears twice in the list.");
    t.add(s);
  }
  if (e.cover !== null && e.cover !== void 0 && (!Number.isSafeInteger(e.cover) || e.cover < 1)) throw new Error("Cover is a catalogue token number.");
  const n = e.explicit ?? [];
  if (!Array.isArray(n)) throw new Error("Explicit songs: a list of song numbers from the album.");
  for (const s of n) if (!t.has(s)) throw new Error("An explicit song must be one of the album’s songs.");
  const r = [...new Set(n)].sort((s, o) => s - o);
  return { title: e.title, subtitle: e.subtitle ?? "", tracks: [...e.tracks], cover: e.cover ?? null, ...r.length ? { explicit: r } : {} };
}
const C1 = (e) => {
  const t = [...new Set(e.explicit ?? [])].sort((n, r) => n - r);
  return b1(S1(new TextEncoder().encode(JSON.stringify({ title: e.title, subtitle: e.subtitle ?? "", tracks: e.tracks, cover: e.cover ?? null, ...t.length ? { explicit: t } : {} }))));
}, CL = (e) => ({
  domain: _r({ name: Et(Xh), version: Et("1"), "chain-id": Mn(1) }),
  message: _r({
    purpose: Et(IL),
    admin: Et(e.admin),
    player: Et(e.hash),
    issued: Mn(e.issued)
  })
}), Qr = (e) => e.tracks.filter((t) => !t.hidden), TL = (e) => e.tracks.find((t) => t.hidden) ?? null, md = [300, 500, 1e3], ic = [
  { id: "diamond", name: "Diamond", min: 1e3, mark: "◆" },
  { id: "gold", name: "Gold", min: 500, mark: "★" },
  { id: "silver", name: "Silver", min: 250, mark: "✦" },
  { id: "bronze", name: "Bronze", min: 100, mark: "●" },
  { id: "classic", name: "Classic", min: 0, mark: "♪" }
], fl = (e) => typeof e == "string" && ic.some((t) => t.id === e), ci = (e) => ic.find((t) => t.id === e), BL = (e) => ic.find((t) => e >= t.min) ?? ic[ic.length - 1];
function _L(e, t = ns) {
  return BL(e <= yn ? 0 : Number((e - yn) / Zn(t)));
}
const T1 = [
  { tier: "diamond", plays: 1e3, count: 5 },
  { tier: "gold", plays: 500, count: 10 },
  { tier: "silver", plays: 250, count: 20 },
  { tier: "bronze", plays: 100, count: 100 },
  { tier: "classic", plays: 50, count: 865 }
], ML = "1000 Players";
function Yh(e = Ja) {
  const t = [];
  for (const n of T1) {
    const r = $1(n.plays, !1);
    for (let s = n.count; s > 0; s -= e) {
      const o = Math.min(s, e), i = t.length + 1;
      t.push({ n: i, tier: n.tier, plays: n.plays, count: o, label: `${ML} ${String(i).padStart(2, "0")}`, amount: r, deposit: I1(o, r) });
    }
  }
  return t;
}
const qh = (e = Yh()) => ({
  batches: e.length,
  players: e.reduce((t, n) => t + n.count, 0),
  deposit: e.reduce((t, n) => t + n.deposit, 0n),
  tiers: T1.map((t) => ({ id: t.tier, plays: t.plays, count: t.count }))
}), NL = 23 * 36e5, iy = (e) => ["todo", "unpaid", "confirming", "touched", "live"].indexOf(e);
function HL(e, t) {
  const n = e.view;
  return (n == null ? void 0 : n.status) === "live" ? n.copies.waiting === e.count ? "live" : "touched" : e.txid ? "confirming" : t - e.at < NL ? "unpaid" : "todo";
}
function PL(e, t, n) {
  var a;
  const r = t.filter((c) => c.label === e.label && c.player === null && c.count === e.count && c.amount === e.amount.toString() && c.codes.length === e.count).map((c) => ({ b: c, state: HL(c, n) })).filter((c) => c.state !== "todo").sort((c, d) => iy(d.state) - iy(c.state) || d.b.at - c.b.at), s = r[0];
  if (!s) return { step: e, state: "todo", extras: 0, detail: "not made yet" };
  const o = (a = s.b.view) == null ? void 0 : a.copies, i = s.state === "live" ? `live · all ${e.count} waiting to be claimed` : s.state === "touched" ? `live, but only ${(o == null ? void 0 : o.waiting) ?? 0} of ${e.count} still waiting (${(o == null ? void 0 : o.claimed) ?? 0} claimed)` : s.state === "confirming" ? "paid · waiting for the payment to confirm" : "made · links saved · not paid yet";
  return { step: e, state: s.state, batch: s.b, extras: r.length - 1, detail: s.b.error ? `${i} (${s.b.error})` : i };
}
function ay(e, t, n = Yh()) {
  var d;
  const r = n.map((f) => PL(f, e, t)), s = [];
  for (const f of r)
    f.extras && s.push(`Batch ${f.step.n} was made more than once. The extra ${f.extras === 1 ? "one is" : "ones are"} not part of the drop: leave ${f.extras === 1 ? "it" : "them"} unpaid, or if paid the money comes back when the copies run out.`), f.state === "touched" && s.push(`Batch ${f.step.n} has copies that are no longer waiting, so the wall would come up short.`);
  const o = r.every((f) => f.state === "live"), i = o ? r.flatMap((f) => f.batch.codes) : [], a = qh(n).players;
  o && new Set(i).size !== a && s.push(`The links do not add up: ${new Set(i).size} different links for ${a} players.`);
  const c = o && new Set(i).size === a;
  return { steps: r, next: ((d = r.find((f) => f.state === "todo")) == null ? void 0 : d.step) ?? null, done: r.filter((f) => f.state === "live").length, ready: c, codes: c ? i : [], problems: s };
}
function UL(e, t = Yh()) {
  const n = e;
  if (!n || typeof n.total != "number") return { ok: !1, text: "The wall could not be read just now." };
  const r = qh(t);
  if (n.total === 0) return { ok: !1, text: "The wall is empty: nothing is loaded." };
  const s = n.total - (n.free ?? 0) - (n.held ?? 0) - (n.claimed ?? 0), o = r.tiers.map((d) => {
    var u;
    const f = (u = n.tiers) == null ? void 0 : u.find((g) => g.plays === d.plays);
    return { ...d, got: (f == null ? void 0 : f.total) ?? 0 };
  }), i = o.map((d) => `${d.got} ${ci(d.id).name}`).join(", "), a = (n.tiers ?? []).filter((d) => !r.tiers.some((f) => f.plays === d.plays)), c = n.total === r.players && s === 0 && !!n.tiers && o.every((d) => d.got === d.count) && a.length === 0;
  return c ? { ok: c, text: `The wall holds ${n.total.toLocaleString("en-GB")} players: ${i}. ${n.claimed ?? 0} claimed so far${n.state === "paused" ? " · PAUSED" : ""}.` } : { ok: c, text: `The wall is not the 1,000 yet: ${n.total.toLocaleString("en-GB")} spots${n.tiers ? ` (${i}${a.length ? `, and ${a.reduce((d, f) => d + f.total, 0)} of another size` : ""})` : ""}${s ? `, ${s} no longer available` : ""}.` };
}
const cy = 1800, bd = /* @__PURE__ */ new Map();
async function B1(e) {
  try {
    return await navigator.clipboard.writeText(e), !0;
  } catch {
  }
  try {
    const t = document.createElement("textarea");
    t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
    const n = document.execCommand("copy");
    return t.remove(), n;
  } catch {
    return !1;
  }
}
function OL(e, t, n, r, s) {
  const o = document.createElement("button");
  return o.type = "button", o.className = r, o.dataset.feedback = e, (() => {
    const a = bd.get(e), c = !!a && a.until > Date.now();
    o.textContent = c ? a.label : t, o.classList.toggle("is-done", c && a.ok), o.classList.toggle("is-failed", c && !a.ok);
  })(), o.onclick = async () => {
    const a = await n();
    if (a) {
      bd.set(e, { ...a, until: Date.now() + cy });
      for (const c of document.querySelectorAll("button[data-feedback]"))
        c.dataset.feedback === e && (c.textContent = a.label, c.classList.remove("is-done", "is-failed", "is-pop"), c.offsetWidth, c.classList.add(a.ok ? "is-done" : "is-failed", "is-pop"));
      setTimeout(() => {
        bd.delete(e), s();
      }, cy + 50);
    }
  }, o;
}
const $r = (e, t, n, r, s) => OL(e, t, async () => await B1(n()) ? { label: "Copied ✓", ok: !0 } : { label: "Copy failed", ok: !1 }, r, s);
function Wh() {
  var t;
  const e = window.XtrataRadioConnectStacks;
  e ? e() : (t = document.getElementById("radio-wallet-connect")) == null || t.click();
}
const Qo = "xtrata.radio.gift.incoming.v1", ly = (e) => "xtrata.radio.gift.mine.v1:" + e, uy = (e) => "xtrata.radio.gift.batches.v1:" + e, he = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, ln = (e, t, n = "") => {
  const r = he("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, Ka = (e, t) => {
  const n = document.createElement("option");
  return n.textContent = e, n.value = t, n;
}, pr = (e) => Xr(e).replace(/\.?0+$/, "");
function DL(e) {
  let t = null;
  const n = (E) => [5e3, 1e4, 2e4, 3e4][E] ?? 6e4, r = (() => {
    try {
      const E = new URL(location.href), U = new URLSearchParams(E.hash.slice(1)).get("gift") ?? E.searchParams.get("gift");
      return U !== null && (E.searchParams.delete("gift"), history.replaceState(null, "", E.pathname + (E.search || ""))), ny(U) ? U : null;
    } catch {
      return null;
    }
  })(), s = (() => {
    try {
      const E = JSON.parse(e.store.get(Qo) || "null");
      return ny(E == null ? void 0 : E.code) ? E.code : null;
    } catch {
      return null;
    }
  })(), o = r ?? s;
  if (o) {
    t = { code: o }, e.store.set(Qo, JSON.stringify({ code: o, at: e.now() }));
    let E = 0;
    const U = () => fetch("/radio/gift/status", { method: "POST", headers: { "content-type": "application/json" }, cache: "no-store", body: JSON.stringify({ code: o }), signal: AbortSignal.timeout(15e3) }).then(async (Y) => {
      const O = await Y.json().catch(() => ({}));
      if (Y.status === 404) {
        e.store.set(Qo, null), t = { ...t, error: (O == null ? void 0 : O.error) || "That gift link is not valid." }, e.changed();
        return;
      }
      if (!Y.ok) throw new Error("busy");
      const ee = O;
      t = { ...t, view: ee, retry: void 0 }, ["claimed", "expired", "refunding", "refunded"].includes(ee.status) && e.store.set(Qo, null), e.changed();
    }).catch(() => {
      !t || t.view || (t = { ...t, retry: { text: "Still looking up your gift… the network is slow, trying again." } }, e.changed(), setTimeout(() => void U(), n(E++)));
    });
    U();
  }
  const i = () => !!(t != null && t.view) && t.view.status === "live" && !t.done, a = () => {
    const E = t == null ? void 0 : t.view;
    return !(E != null && E.player) || !i() ? null : { player: E.player, from: u(E), plays: Ga(BigInt(E.amount)) };
  }, c = () => {
    const E = t == null ? void 0 : t.view;
    return !E || E.player || !i() ? null : { plays: Ga(BigInt(E.amount)), from: E.from ? e.who(E.from) : null };
  }, d = () => {
    const E = t == null ? void 0 : t.code;
    if (!E) return [];
    const U = `${location.origin}${location.pathname}#gift=${E}`;
    return [$r("gift-pass-on", "Copy the link to pass on", () => U, "primary", e.changed)];
  }, f = () => {
    t = null, e.store.set(Qo, null), e.changed();
  }, u = (E) => E.from ? e.who(E.from) : E.label ? `Xtrata Radio · ${E.label}` : "Xtrata Radio";
  let g = {};
  const y = (E) => {
    if (g.box) return g.box;
    const U = he("div", "", "ppp-gift-check");
    g.box = U;
    const Y = () => {
      const O = window.turnstile;
      !O || g.rendered || (g.rendered = !0, O.render(U, { sitekey: E, callback: (ee) => {
        g.token = ee, e.changed();
      }, "expired-callback": () => {
        g.token = void 0;
      } }));
    };
    if (window.turnstile) Y();
    else {
      const O = document.createElement("script");
      O.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit", O.async = !0, O.onload = Y, document.head.append(O);
    }
    return U;
  }, S = (E) => {
    queueMicrotask(() => void E());
  };
  let x;
  async function I(E) {
    var O, ee, oe, Ce, ve, De, $t, at, wt;
    if (!t || t.claiming || !E.listening) return;
    const U = !!((O = t.view) != null && O.player);
    if (U && !E.root) return;
    t.claiming = !0, t.error = void 0, (ee = e.claiming) == null || ee.call(e, !0), e.changed();
    const Y = async (ht) => {
      const pt = await fetch("/radio/gift/claim", {
        method: "POST",
        headers: { "content-type": "application/json" },
        cache: "no-store",
        signal: AbortSignal.timeout(3e4),
        body: JSON.stringify({ code: t.code, turnstile: g.token, ...ht })
      });
      return { res: pt, r: await pt.json().catch(() => ({})) };
    };
    try {
      let ht = 0, pt = E.listening, an;
      if (U) {
        const C = Number((oe = await e.json("/radio/gift/slots?root=" + encodeURIComponent(E.root))) == null ? void 0 : oe.next);
        if (!Number.isSafeInteger(C) || C < 1) throw new Error("Could not pick a wallet number for this album. Try again.");
        ht = C;
        for (let Fe = 0; ; Fe++) {
          const Yt = await e.album.bind(ht);
          if (pt = Yt.address, an = await Y({ wallet: pt, binding: Yt }), an.res.status === 409 && /just taken/.test(((Ce = an.r) == null ? void 0 : Ce.error) || "") && Fe < 5) {
            ht += 1;
            continue;
          }
          break;
        }
      } else an = await Y({ wallet: pt });
      const { res: pn, r: Vt } = an;
      if (pn.status === 503 && /sending another gift/.test((Vt == null ? void 0 : Vt.error) || "")) {
        t.waiting = !0, (ve = e.claiming) == null || ve.call(e, !0), clearTimeout(x), x = setTimeout(() => {
          t && (t.waiting = !1, e.changed());
        }, 12e3);
        return;
      }
      if (!pn.ok) {
        const C = String((Vt == null ? void 0 : Vt.error) || "");
        if (pn.status === 404 || pn.status === 410 || pn.status === 409 && /already had a gift|brand-new|already have this album/.test(C))
          throw e.store.set(Qo, null), new Error(C || "This gift cannot be opened.");
        if (pn.status === 429 || pn.status === 403 || pn.status === 400 && !/wallet number/i.test(C)) throw new Error(C || `Could not open the gift (${pn.status}).`);
        const Yt = /topping up/.test(C) ? "Your gift is waiting for the gift fund to be topped up. It arrives by itself once it is: you can leave this page open." : /not paid for yet/.test(C) ? "Your gift is waiting for its sender’s payment to confirm. It arrives by itself once it does." : /being sent to another wallet/.test(C) ? "Your gift is busy for a moment. Checking again…" : "Still sending your gift… the network is slow, trying again.";
        throw Object.assign(new Error(Yt), { retry: !0, slow: /topping up|not paid for yet/.test(C) });
      }
      t.done = !0, e.store.set(Qo, null), U ? await e.album.arrived(ht, pt, Vt.txid, BigInt(Vt.amount)) : e.giftSent(Vt.txid, BigInt(Vt.amount));
    } catch (ht) {
      const pt = ht, an = pt.name === "TypeError" || pt.name === "AbortError" || pt.name === "TimeoutError" || /wallet number/i.test(pt.message);
      if (pt.retry || an) {
        const pn = t.tries ?? 0;
        t.tries = pn + 1, t.retry = { text: pt.retry ? pt.message : "Still sending your gift… the network is slow, trying again." }, (De = e.claiming) == null || De.call(e, !0), clearTimeout(x), x = setTimeout(() => {
          t && (t.retry = void 0, e.changed());
        }, pt.slow ? 6e4 : n(pn));
      } else
        t.error = pt.message, ($t = e.claiming) == null || $t.call(e, !1);
      g.token = void 0;
      try {
        (wt = (at = window.turnstile) == null ? void 0 : at.reset) == null || wt.call(at, g.box);
      } catch {
      }
    } finally {
      t.claiming = !1, e.changed();
    }
  }
  let P = null;
  function T(E) {
    if (!E.listening || !E.depositPending || E.step !== "fund")
      return P = null, [];
    if (!P || P.wallet !== E.listening || e.now() - P.at > 3e4) {
      const Y = E.listening;
      P = { ...(P == null ? void 0 : P.wallet) === Y ? P : {}, wallet: Y, at: e.now() }, e.json("/radio/gift/for?wallet=" + encodeURIComponent(Y)).then((O) => {
        var ee, oe;
        (P == null ? void 0 : P.wallet) === Y && (P.state = (ee = O == null ? void 0 : O.gift) == null ? void 0 : ee.state, P.problem = ((oe = O == null ? void 0 : O.gift) == null ? void 0 : oe.problem) ?? null, e.changed());
      }).catch(() => {
      });
    }
    if (!(P.state === "sending" && P.problem)) return [];
    const U = he("p", "🎁 Your gift is taking a little longer than usual to go out. It is retried automatically: no need to do anything.", "ppp-warn");
    return U.title = `Network reply: ${P.problem}`, [U];
  }
  function A(E, U, Y = !1) {
    var De, $t;
    const O = U.player, ee = BigInt(U.amount), oe = Y ? [] : [he("p", `🎁 ${u(U)} sent you “${O.title}”${O.subtitle ? ` by ${O.subtitle}` : ""}: ${Qr(O).length} ${Qr(O).length === 1 ? "song" : "songs"} and ${Ga(ee).toLocaleString()} plays of on-chain music.`, "ppp-gift")];
    if (!(!!E.root && ["fund", "ready", "over", "link"].includes(E.step))) {
      if (Y) return oe;
      if (oe.push(he("p", E.step === "intro" ? "Tap below and use your face or fingerprint. Your album arrives in a few seconds." : E.step === "locked" ? "Unlock your player and the album arrives." : "Open your player and the album arrives.", "ppp-mute")), E.step === "intro") {
        const at = document.createElement("details");
        at.className = "ppp-how";
        const wt = document.createElement("summary");
        wt.textContent = "How does this work?", at.append(wt, he("p", "Your device makes a passkey: a private key that never leaves it, and that works as your wallet on Stacks. Each album goes into its own numbered wallet under that passkey, so you can keep as many albums as you like.", "ppp-mute")), oe.push(at);
      }
      return oe;
    }
    if (E.walletCannotAlbums)
      return oe.push(he("p", "The listening wallet box is still updating. The album arrives as soon as it has: reload in a few minutes.", "ppp-warn")), oe;
    const ve = ($t = (De = E.gate) == null ? void 0 : De.gifts) == null ? void 0 : $t.turnstileSiteKey;
    return ve && !g.token ? oe.push(he("p", "One quick check and it is yours:", "ppp-mute"), y(ve)) : !t.claiming && !t.error && !t.waiting && !t.retry && S(() => I(E)), oe.push(...k(E, "Sending your album…")), oe;
  }
  function k(E, U) {
    const Y = [];
    return t.claiming || t.waiting ? Y.push(he("p", t.waiting ? "Another gift is on its way out first. Yours is next…" : U, "ppp-cyan")) : t.retry && Y.push(he("p", t.retry.text, "ppp-warn"), ln("Try now", () => {
      clearTimeout(x), t.retry = void 0, I(E);
    }, "quiet")), t.error && /already have this album/i.test(t.error) ? Y.push(he("p", "You already have this album: it is in My albums. This copy is still free, so pass it on to a friend who would love it.", "ppp-mute"), ...d(), ln("Forget this gift link here", f, "quiet")) : t.error && Y.push(he("p", t.error, "ppp-bad"), ln("Try again", () => {
      t.error = void 0, I(E);
    })), Y;
  }
  const _ = (E) => {
    var U;
    return !!t && !t.done && !t.error && i() && !!E.listening && // A claim that is running (or waiting its turn, or retrying) is always a gift on its way, even for a wallet that
    // is already linked or has history: it is receiving the gift right now, so it must not read as empty.
    (!!(t.claiming || t.waiting || t.retry) || !E.linked && !E.creditedTo && (E.createdHere || E.brandNew || !!((U = t.view) != null && U.player)) && (E.balance ?? 0n) === 0n && !E.entries.length);
  };
  function G(E, U = {}) {
    var pt, an, pn, Vt;
    const Y = T(E);
    if (!t || ["off", "elsewhere"].includes(E.step)) return Y;
    const O = t.view;
    if (t.error && !O) return [he("p", `🎁 ${t.error}`, "ppp-warn")];
    if (!O) return [he("p", t.retry ? `🎁 ${t.retry.text}` : "🎁 Checking your gift…", t.retry ? "ppp-warn" : "ppp-mute")];
    if (t.done) return Y;
    if (O.status === "claimed" || O.status === "claiming") return [he("p", "🎁 This gift link has already been used.", "ppp-mute")];
    if (["expired", "refunding", "refunded"].includes(O.status)) return [he("p", "🎁 This gift link has expired.", "ppp-mute")];
    if (O.status === "pending-deposit") return [he("p", `🎁 ${u(O)} is still sending this gift. Check back in a few minutes.`, "ppp-warn")];
    if (O.player) return [...A(E, O, !!U.bare), ...Y];
    const ee = !!E.listening && (!(E.createdHere || E.brandNew) || !!E.linked || !!E.creditedTo || (E.balance ?? 0n) > 0n || E.entries.length > 0), oe = ee ? ((pt = e.claimNew) == null ? void 0 : pt.call(e, E)) ?? null : null, Ce = oe ? ((an = e.replaceOld) == null ? void 0 : an.call(e, E)) ?? null : null;
    if (oe && Ce)
      return [
        he("p", "🎁 A free player is waiting, and this device already has a player you made before. Replace the old one to end up with a single player that has 24 backup words: its balance is sent back first, then it is removed from this device. Or keep both as two separate players.", "ppp-mute"),
        ln("Replace my old player", Ce, "primary"),
        ln("Keep both players", oe, "quiet"),
        ln("Not now", f, "quiet")
      ];
    if (oe)
      return [
        he("p", "🎁 This device already has a player you made before. You can claim this free one as a new, separate player with its own passkey. Your existing player, and anything in it, stays exactly as it is; you can switch between them with “Use a different listening wallet”.", "ppp-mute"),
        ln("Claim it as a new player", oe, "primary"),
        ln("Not now", f, "quiet")
      ];
    if (ee)
      return [he("p", "🎁 You already have a player, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), ln("Forget this gift link here", f, "quiet")];
    const ve = BigInt(O.amount), De = Ga(ve).toLocaleString(), $t = he(
      "p",
      `🎁 ${u(O)} sent you ${pr(ve)} STX of on-chain music: about ${De} paid plays.`,
      "ppp-gift"
    ), at = U.bare ? [] : [$t], wt = !!E.listening && (E.createdHere || E.brandNew) && !E.linked && !E.creditedTo && E.step === "fund" && (E.balance ?? 1n) === 0n && !E.depositPending && !E.entries.length, ht = (Vt = (pn = E.gate) == null ? void 0 : pn.gifts) == null ? void 0 : Vt.turnstileSiteKey;
    return wt ? (ht && !g.token ? at.push(he("p", "One quick check and it is yours:", "ppp-mute"), y(ht)) : !t.claiming && !t.error && !t.waiting && !t.retry && S(() => I(E)), at.push(...k(E, "Sending your gift…"))) : E.step === "intro" ? U.bare || at.push(he("p", "Tap below and use your face or fingerprint. Your gift arrives in a few seconds.", "ppp-mute")) : E.listening && E.linked ? at.push(he("p", "You already have a player linked to your Stacks wallet, so this free one is for someone new. Know a friend who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), ln("Forget this gift link here", f, "quiet")) : E.listening && (E.balance ?? 0n) > 0n && at.push(he("p", "Your player already has plays, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), ln("Forget this gift link here", f, "quiet")), at;
  }
  async function J(E, U, Y) {
    var O;
    try {
      const ee = await e.json("/radio/gift/for?wallet=" + encodeURIComponent(E));
      if ((O = ee == null ? void 0 : ee.gift) != null && O.returnTo) return { ok: !0, funder: ee.gift.returnTo, txId: ee.gift.txid ?? void 0, amount: ee.gift.amount, distinct: 1 };
    } catch {
      if (Y) return { ok: !1 };
    }
    return U();
  }
  const q = he("div", "", "ppp-gift-fold");
  let j = 250000n, m = "", L = "";
  const M = (E) => {
    try {
      const U = JSON.parse(e.store.get(ly(E)) || "[]");
      return Array.isArray(U) ? U : [];
    } catch {
      return [];
    }
  }, N = (E, U) => e.store.set(ly(E), JSON.stringify(U.slice(0, 50)));
  async function Z(E) {
    const U = M(E);
    for (const Y of U)
      if (!(Y.view && ["claimed", "refunded", "expired"].includes(Y.view.status)))
        try {
          Y.view = !Y.view || Y.view.status === "pending-deposit" ? await e.json("/radio/gift/confirm", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: Y.id, ...Y.txid ? { txid: Y.txid } : {} }) }) : await e.json("/radio/gift?id=" + Y.id), Y.error = void 0;
        } catch (O) {
          Y.error = O.message;
        }
    N(E, U), e.changed();
  }
  async function z(E) {
    if (m) return;
    m = "Starting your gift…", L = "", e.changed();
    let U = null;
    try {
      U = await e.json("/radio/gift/create", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ gifter: E, amount: j.toString() }) });
      const Y = M(E);
      Y.unshift({ id: U.id, code: U.code, amount: j.toString(), at: e.now() }), N(E, Y), m = "Approve the gift in your wallet…", e.changed();
      const O = await e.pay(E, U.depositTo, BigInt(U.deposit), U.memo), ee = M(E), oe = ee.find((Ce) => Ce.id === U.id);
      oe && (oe.txid = O, oe.view = { status: "pending-deposit", amount: j.toString(), source: "friend", from: E, label: "", expires: 0 }), N(E, ee), L = "Sent ✓ Your link works as soon as the payment confirms (a few minutes).", Z(E);
    } catch (Y) {
      L = Y.message || "Not sent.";
    } finally {
      m = "", e.changed();
    }
  }
  const fe = (E) => "xtrata.radio.gift.players.v1:" + E, ie = (E) => {
    try {
      const U = JSON.parse(e.store.get(fe(E)) || "[]");
      return Array.isArray(U) ? U.filter((Y) => Y && /^[0-9a-f]{16}$/.test(Y.id)) : [];
    } catch {
      return [];
    }
  };
  async function Ge(E, U) {
    var Y;
    if (!m) {
      m = "Checking the player…", L = "", e.changed();
      try {
        const O = U.tracks.split(/[\s,]+/).filter(Boolean).map((at) => Number(at.replace(/^#/, ""))), ee = (U.explicit ?? "").split(/[\s,]+/).map((at) => at.replace(/^#/, "")).filter(Boolean).map(Number), oe = L1({ title: U.title.trim(), subtitle: U.subtitle.trim(), tracks: O, cover: (Y = U.cover) != null && Y.trim() ? Number(U.cover.trim().replace(/^#/, "")) : null, ...ee.length ? { explicit: ee } : {} });
        m = "Sign in your wallet…", e.changed();
        const Ce = { admin: E, hash: C1(oe), issued: e.now() }, ve = await e.sign(E, CL(Ce));
        m = "Making the player…", e.changed();
        const De = await e.json("/radio/gift/player", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ definition: oe, request: Ce, signature: ve }) }), $t = ie(E).filter((at) => at.id !== De.id);
        $t.unshift({ id: De.id, title: De.title, tracks: De.tracks }), e.store.set(fe(E), JSON.stringify($t.slice(0, 30))), L = `${De.existing ? "That player already exists" : "Player made"} ✓ “${De.title}” · ${De.tracks} songs. Pick it below for a batch.`;
      } catch (O) {
        L = O.message || "Not made.";
      } finally {
        m = "", e.changed();
      }
    }
  }
  const B = (E, U) => wL(E || location.origin + "/radio.html", U), R = (E) => {
    try {
      const U = JSON.parse(e.store.get(uy(E)) || "[]");
      return Array.isArray(U) ? U.filter((Y) => Y && /^[0-9a-f]{16}$/.test(Y.id) && Array.isArray(Y.codes)) : [];
    } catch {
      return [];
    }
  }, ae = (E, U) => e.store.set(uy(E), JSON.stringify([...U.filter((Y) => Y.codes.length), ...U.filter((Y) => !Y.codes.length)].slice(0, 80))), be = (E) => !!E.view && E.view.status === "live" && E.view.copies.waiting + E.view.copies.claiming + E.view.copies.refunding === 0, Oe = (E, U) => e.json(E, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(U) });
  let Me = 0;
  async function zt(E) {
    const U = R(E);
    for (const O of U)
      if (!be(O))
        try {
          O.view = !O.view || O.view.status === "pending-deposit" ? await Oe("/radio/gift/batch/confirm", { id: O.id, ...O.txid ? { txid: O.txid } : {} }) : await e.json("/radio/gift/batch?id=" + O.id), O.error = void 0;
        } catch (ee) {
          O.error = ee.message;
        }
    try {
      const O = await e.json("/radio/gift/batches?creator=" + encodeURIComponent(E));
      for (const ee of (O == null ? void 0 : O.batches) ?? []) {
        const oe = U.find((Ce) => Ce.id === ee.id);
        if (oe) {
          oe.error || (oe.view = ee);
          continue;
        }
        U.push({ id: ee.id, codes: [], count: ee.count, amount: ee.amount, label: ee.label, player: ee.player, depositTo: "", deposit: ee.deposit, memo: ee.memo, at: 0, view: ee });
      }
    } catch {
    }
    const Y = /* @__PURE__ */ new Map();
    for (const O of R(E)) (!Y.has(O.id) || O.codes.length > Y.get(O.id).codes.length) && Y.set(O.id, O);
    for (const O of U) {
      const ee = Y.get(O.id);
      ee ? Y.set(O.id, { ...ee, view: O.view ?? ee.view, error: O.error, txid: ee.txid ?? O.txid, codes: ee.codes.length >= O.codes.length ? ee.codes : O.codes, depositTo: ee.depositTo || O.depositTo }) : Y.set(O.id, O);
    }
    ae(E, [...Y.values()]), e.changed();
  }
  async function $e(E, U) {
    const Y = R(E).find((O) => O.id === U);
    if (!(!Y || !Y.depositTo || m)) {
      m = "Approve the payment in your wallet…", L = "", e.changed();
      try {
        const O = await e.pay(E, Y.depositTo, BigInt(Y.deposit), Y.memo), ee = R(E), oe = ee.find((Ce) => Ce.id === U);
        oe && (oe.txid = O), ae(E, ee), L = "Paid ✓ Your links work as soon as the payment confirms (a few minutes).", m = "", zt(E);
      } catch (O) {
        L = `${/cancel/i.test(O.message) ? "Payment cancelled." : O.message || "Not paid."} Your links are saved below. Tap Pay now when you are ready.`;
      } finally {
        m = "", e.changed();
      }
    }
  }
  async function Ee(E, U, Y, O) {
    if (m) return;
    if (!U.ok) {
      L = U.reason, e.changed();
      return;
    }
    m = "Sign in your wallet…", L = "", e.changed();
    let ee = null;
    try {
      const oe = { creator: E, count: U.count, amount: U.amount.toString(), label: Y, issued: e.now(), ...O ? { player: O } : {} }, Ce = await e.sign(E, xL(oe));
      m = "Making your links…", e.changed(), ee = await Oe("/radio/gift/batch", { request: oe, signature: Ce });
      const ve = R(E);
      ve.unshift({ id: ee.id, codes: ee.codes, count: U.count, amount: ee.amount, label: Y, player: O ?? null, depositTo: ee.depositTo, deposit: ee.deposit, memo: ee.memo, at: e.now() }), ae(E, ve);
    } catch (oe) {
      L = oe.message || "Not made.", m = "", e.changed();
      return;
    }
    m = "", e.changed(), await $e(E, ee.id);
  }
  async function Be(E, U, Y) {
    if (!m) {
      m = "Sign in your wallet (nothing is spent)…", L = "", e.changed();
      try {
        const O = { creator: E, batch: U, days: Y, issued: e.now() }, ee = await e.sign(E, $L(O));
        m = "Extending…", e.changed();
        const oe = await Oe("/radio/gift/batch/extend", { request: O, signature: ee }), Ce = R(E);
        for (const ve of (oe == null ? void 0 : oe.batches) ?? []) {
          const De = Ce.find(($t) => $t.id === ve.id);
          De && (De.view = ve, De.error = void 0);
        }
        ae(E, Ce), L = oe != null && oe.extended ? `Extended ✓ ${oe.extended === 1 ? "That batch has" : `${oe.extended} batches have`} ${Y} more days.` : "There was nothing live to extend.";
      } catch (O) {
        L = /cancel/i.test(O.message || "") ? "Cancelled. Nothing changed." : O.message || "Not extended.";
      } finally {
        m = "", e.changed();
      }
    }
  }
  const Nn = (E) => Math.max(0, Math.ceil((E - e.now()) / 864e5));
  function Hn(E, U) {
    const Y = U.filter((oe) => {
      var Ce;
      return ((Ce = oe.view) == null ? void 0 : Ce.status) === "live" && oe.view.copies.waiting > 0;
    });
    if (!Y.length) return null;
    const O = Math.min(...Y.map((oe) => oe.view.expires)), ee = he("p", "", "ppp-batch-extend");
    ee.append(he("span", `${Y.length} live ${Y.length === 1 ? "batch" : "batches"} · the first runs out in ${Nn(O)} days. Extend ${Y.length === 1 ? "it" : "them all"}: `));
    for (const oe of ry) {
      const Ce = ln(`+${oe} days`, () => void Be(E, "all", oe), "tiny");
      Ce.disabled = !!m, ee.append(Ce);
    }
    return ee;
  }
  const yt = () => En(!!Ke.value, Ze.value, Xt.value);
  function En(E, U, Y) {
    const O = U === "max" ? SL(E) : Number(U), ee = $1(O, E), oe = Number(Y);
    return !Number.isInteger(oe) || oe < 1 || oe > Ja ? { ok: !1, reason: `Make 1 to ${Ja} copies at a time.`, album: E, plays: O, amount: ee, count: oe } : AL(ee) ? { ok: !0, reason: "", album: E, plays: O, amount: ee, count: oe, bill: vL(oe, ee, E) } : { ok: !1, reason: "Each copy must be 0.01 to 1 STX.", album: E, plays: O, amount: ee, count: oe };
  }
  const Dt = () => {
    var E;
    return ((E = e.batchDays) == null ? void 0 : E.call(e)) ?? EL;
  }, V = (E = yt()) => {
    if (!E.ok) return E.reason;
    const U = E.bill;
    return `Each copy: ${E.plays.toLocaleString()} paid plays (${pr(U.holders)} to song holders, ${pr(U.fees)} network fees)${E.album ? `, ${pr(U.float)} for the album’s likes` : ""}, ${pr(U.reserve)} kept so a listener can return what is left, + ${pr(U.sendFee)} to send it = ${pr(U.perCopy)} STX. ${E.count} copies = ${pr(U.total)} STX, paid now in one payment. Copies nobody claims within ${Dt()} days come back to you, and you can extend that at any time.`;
  }, D = (E, U) => U.codes.map((Y) => B(E, Y)), te = he("input");
  te.type = "range", te.min = String(k1), te.max = String(Kh), te.step = "10000", te.value = String(j), te.setAttribute("aria-label", "Gift amount");
  const re = he("p", "", "ppp-gift-amount"), ue = ln("", () => {
    const E = e.main();
    E && z(E);
  }, "primary"), St = () => {
    re.textContent = je(), ue.textContent = `Gift ${pr(j)} STX`;
  };
  te.oninput = () => {
    j = BigInt(te.value), St();
  };
  const je = () => `${pr(j)} STX · about ${Ga(j).toLocaleString()} paid plays · you pay ${pr(j + eu)} STX with the network fee`;
  St();
  const Re = he("input");
  Re.maxLength = 60, Re.placeholder = "Title, e.g. Proof of Sound", Re.setAttribute("aria-label", "Player title");
  const kt = he("input");
  kt.maxLength = 80, kt.placeholder = "Artist (optional)", kt.setAttribute("aria-label", "Player subtitle");
  const Ve = he("textarea");
  Ve.rows = 3, Ve.placeholder = "Radio song numbers in play order, e.g. 1021, 1022, 1023", Ve.setAttribute("aria-label", "Songs");
  const Ie = he("input");
  Ie.placeholder = "Explicit songs (optional): their numbers, e.g. 1022. Never played unless asked for, with a warning", Ie.setAttribute("aria-label", "Explicit songs");
  const We = he("input");
  We.inputMode = "numeric", We.placeholder = "Cover inscription number (optional), shown when the album loads", We.setAttribute("aria-label", "Cover inscription");
  const Ke = he("select");
  Ke.setAttribute("aria-label", "Batch album");
  const Ze = he("select");
  Ze.setAttribute("aria-label", "Plays per copy");
  for (const E of [.../* @__PURE__ */ new Set([50, 100, 250, ...md])].sort((U, Y) => U - Y)) Ze.append(Ka(`${E.toLocaleString()} plays`, String(E)));
  Ze.append(Ka("Max (1 STX)", "max")), Ze.value = String(md[0]);
  const Xt = he("input");
  Xt.type = "number", Xt.min = "1", Xt.max = String(Ja), Xt.value = "10", Xt.setAttribute("aria-label", "Copies");
  const xn = he("input");
  xn.maxLength = 40, xn.placeholder = "Label, e.g. Opera launch", xn.setAttribute("aria-label", "Batch label");
  const Qn = he("p", "", "ppp-mute"), ar = () => {
    Qn.textContent = V();
  };
  for (const E of [Ke, Ze, Xt])
    E.oninput = ar, E.onchange = ar;
  ar();
  let Ft = null, Sn = 0;
  async function Mr() {
    Sn = e.now();
    try {
      Ft = UL(await e.json("/radio/giveaway/players"));
    } catch {
      Ft = { ok: !1, text: "The wall could not be read just now." };
    }
    e.changed();
  }
  const Ls = (E, U) => {
    var O;
    if (((O = ay(R(E), e.now()).next) == null ? void 0 : O.n) !== U.n) {
      L = "That batch is already made. Check again.", e.changed();
      return;
    }
    Ee(E, En(!1, String(U.plays), String(U.count)), U.label);
  };
  function cr(E) {
    var Ce;
    const U = ay(R(E), e.now()), Y = qh(), O = he("div", "", "ppp-drop");
    O.append(
      he("p", `The ${Y.players.toLocaleString("en-GB")} players (admin) · ${U.done} of ${Y.batches} batches live`, "ppp-cyan"),
      he("p", `${Y.tiers.map((ve) => `${ve.count} ${ci(ve.id).name}`).join(", ")}. ${Y.batches} batches, ${pr(Y.deposit)} STX in all, paid from this wallet. One batch at a time, top to bottom: each is a signature, then a payment. The links are saved on this device the moment they are made, so make every batch in this browser.`, "ppp-mute")
    );
    const ee = he("ol", "", "ppp-gift-list ppp-drop-steps");
    for (const ve of U.steps) {
      const De = he("li"), $t = ve.state === "live" ? "✓" : ve.state === "touched" ? "!" : ve.state === "todo" ? "○" : "…";
      if (De.append(he("span", `${$t} ${ve.step.n}. ${ci(ve.step.tier).name} · ${ve.step.count} × ${ve.step.plays.toLocaleString("en-GB")} plays · ${pr(ve.step.deposit)} STX`, "t"), he("span", ve.detail, ve.state === "live" ? "ppp-ok" : ve.state === "touched" ? "ppp-warn" : "ppp-mute")), ve.state === "todo" && ((Ce = U.next) == null ? void 0 : Ce.n) === ve.step.n) {
        const at = ln("Sign and pay", () => Ls(E, ve.step), "tiny");
        at.disabled = !!m, De.append(at);
      }
      if (ve.state === "unpaid" && ve.batch) {
        const at = ln("Pay now", () => void $e(E, ve.batch.id), "tiny");
        at.disabled = !!m, De.append(at);
      }
      ee.append(De);
    }
    O.append(ee);
    for (const ve of U.problems) O.append(he("p", ve, "ppp-warn"));
    U.ready ? O.append(
      he("p", `All ${Y.batches} batches are live: ${U.codes.length.toLocaleString("en-GB")} links, none claimed. Copy them, then in Terminal (in the xtrata-2.0 folder) run:  node scripts/load-players-wall.mjs`, "ppp-ok"),
      $r("drop-copy", `Copy the ${U.codes.length.toLocaleString("en-GB")} links`, () => U.codes.join(`
`), "tiny", e.changed)
    ) : O.append(he("p", "The links can be copied for the wall once every batch is live.", "ppp-mute")), e.now() - Sn > 6e4 && Mr(), Ft && O.append(he("p", Ft.text, Ft.ok ? "ppp-ok" : "ppp-mute"));
    const oe = ln("Check again", () => {
      Me = e.now(), zt(E), Mr();
    }, "tiny");
    return oe.disabled = !!m, O.append(oe), O;
  }
  function mr(E, U, Y) {
    const O = U.view, ee = O == null ? void 0 : O.copies, oe = U.error ? U.error : !O || O.status === "pending-deposit" ? U.txid ? "payment confirming…" : "waiting for your payment" : `${ee.claimed} of ${O.count} claimed${ee.refunding + ee.refunded ? ` · ${ee.refunded} refunded${ee.refunding ? `, ${ee.refunding} on their way` : ""}` : ""}`, Ce = he("li");
    if (Ce.append(he("span", `${U.label || "Batch"} · ${U.count} × ${pr(BigInt(U.amount))} STX`, "t"), he("span", oe, "ppp-mute")), !U.txid && U.depositTo && (!O || O.status === "pending-deposit") && Ce.append(ln("Pay now", () => void $e(E, U.id), "tiny")), (O == null ? void 0 : O.status) === "live" && ee.waiting > 0) {
      Ce.append(he("span", `${Nn(O.expires)} days left`, "ppp-mute"));
      for (const ve of ry) {
        const De = ln(`+${ve}`, () => void Be(E, U.id, ve), "tiny");
        De.title = `Extend this batch by ${ve} days (a signature, no payment)`, De.setAttribute("aria-label", `Extend ${U.label || "this batch"} by ${ve} days`), De.disabled = !!m, Ce.append(De);
      }
    }
    if (U.codes.length && (O == null ? void 0 : O.status) === "live") {
      const ve = D(Y, U);
      Ce.append(
        $r("batch-copy:" + U.id, "Copy all links", () => ve.join(`
`), "tiny", e.changed),
        $r("batch-csv:" + U.id, "Copy as CSV", () => ["copy,link", ...ve.map((De, $t) => `${$t + 1},${De}`)].join(`
`), "tiny", e.changed)
      );
    } else U.codes.length || Ce.append(he("span", "links were made on another device", "ppp-mute"));
    return Ce;
  }
  const kn = he("select");
  kn.setAttribute("aria-label", "Plays in each copy");
  for (const E of [.../* @__PURE__ */ new Set([50, 100, 250, ...md])].sort((U, Y) => U - Y)) kn.append(Ka(`${E.toLocaleString()} plays`, String(E)));
  kn.value = "50";
  const Bt = he("input");
  Bt.type = "number", Bt.min = "1", Bt.max = String(Ja), Bt.value = "10", Bt.setAttribute("aria-label", "How many copies");
  const jn = he("input");
  jn.maxLength = 40, jn.placeholder = "A note recipients see, e.g. Launch week (optional)", jn.setAttribute("aria-label", "Note for recipients");
  const _t = he("p", "", "ppp-mute");
  function on(E, U, Y) {
    const O = () => En(!0, kn.value, Bt.value), ee = () => {
      _t.textContent = V(O());
    };
    for (const wt of [kn, Bt])
      wt.oninput = ee, wt.onchange = ee;
    ee();
    const oe = () => (jn.value.trim() || U.title).replace(/[^ -~]/g, "").slice(0, 40), Ce = ln("Sign, pay and make links", () => {
      Ee(E, O(), oe(), U.id);
    }, "primary");
    Ce.disabled = !!m;
    const ve = (wt, ht) => {
      const pt = he("label", wt);
      return pt.append(ht), pt;
    }, De = [
      he("p", "Each copy is a link. Whoever opens it gets this album with its own plays, paid for by you. You pay for every copy now, in one payment; copies nobody claims come back to you when their time runs out, and you can extend that.", "ppp-mute"),
      ve("Plays in each ", kn),
      ve("Copies ", Bt),
      jn,
      _t,
      Ce
    ];
    e.now() - Me > 3e4 && (Me = e.now(), zt(E));
    const $t = R(E).filter((wt) => wt.player === U.id);
    if ($t.length) {
      const wt = he("ul", "", "ppp-gift-list");
      for (const ht of $t.slice(0, 10)) wt.append(mr(E, ht, Y));
      De.push(wt);
    }
    const at = Hn(E, R(E));
    return at && De.push(at), m && De.push(he("p", m, "ppp-cyan")), L && De.push(he("p", L, /✓/.test(L) ? "ppp-ok" : "ppp-warn")), De;
  }
  function Mt(E) {
    var ee, oe;
    const U = (ee = E.gate) == null ? void 0 : ee.gifts;
    if (!(U != null && U.enabled) || !U.admin || ["off", "elsewhere", "unsupported"].includes(E.step)) return null;
    const Y = e.main(), O = [he("p", "Make an album and fund copies of it to give away.", "ppp-mute")];
    if (!Y)
      O.push(he("p", "Connect a Stacks wallet (Xverse or Leather) to make albums."), ln("Connect Stacks wallet", Wh, "primary"));
    else if (U.admin) {
      const Ce = he("div", "", "ppp-gift-admin"), ve = (ht, pt) => {
        const an = he("label", ht);
        return an.append(pt), an;
      }, De = ie(Y);
      Ce.append(
        he("p", "Gift players (admin) · an album that comes with the gift", "ppp-cyan"),
        Re,
        kt,
        Ve,
        We,
        Ie,
        ln("Sign and make player", () => void Ge(Y, { title: Re.value, subtitle: kt.value, tracks: Ve.value, cover: We.value, explicit: Ie.value }))
      );
      const $t = ln("Sign, pay and make links", () => {
        Ee(Y, yt(), xn.value.trim(), Ke.value || void 0);
      });
      $t.disabled = !!m;
      const at = Ke.value;
      Ke.replaceChildren(Ka("No album (starter copies)", ""), ...De.map((ht) => Ka(`${ht.title} · ${ht.tracks} songs`, ht.id))), De.some((ht) => ht.id === at) && (Ke.value = at), ar(), Ce.append(
        he("p", `Prefunded batch (admin) · you pay up front, unclaimed copies come back to you after ${Dt()} days unless you extend`, "ppp-cyan"),
        ve("Album ", Ke),
        ve("Plays each ", Ze),
        ve("Copies ", Xt),
        xn,
        Qn,
        $t
      ), e.now() - Me > 3e4 && (Me = e.now(), zt(Y));
      const wt = R(Y);
      if (wt.length) {
        const ht = he("ul", "", "ppp-gift-list");
        for (const an of wt.slice(0, 20)) ht.append(mr(Y, an, ((oe = E.gate) == null ? void 0 : oe.radioUrl) ?? null));
        Ce.append(ht);
        const pt = Hn(Y, wt);
        pt && Ce.append(pt);
      }
      Ce.append(cr(Y)), O.push(Ce);
    }
    return m && O.push(he("p", m, "ppp-cyan")), L && O.push(he("p", L, /✓/.test(L) ? "ppp-ok" : "ppp-warn")), q.replaceChildren(...O), q;
  }
  return { banner: G, funder: J, renderFold: Mt, copies: on, liveGift: i, incomingAlbum: a, incomingStarter: c, setAside: f, pendingCode: () => t && !t.done && (!t.view || t.view.status === "live") ? t.code : null, inProgress: _ };
}
const FL = [
  { value: "recent", label: "Recently played" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title A–Z" }
];
function jL(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e) {
    if (!n || !Number.isSafeInteger(n.slot) || n.slot < 1 || typeof n.address != "string") continue;
    const r = n.player, s = r && typeof r.id == "string" && typeof r.title == "string" && Array.isArray(r.tracks) ? r : null;
    s && t.push({
      slot: n.slot,
      address: n.address,
      state: n.state === "arrived" ? "arrived" : "sending",
      amount: String(n.amount ?? "0"),
      label: typeof n.label == "string" ? n.label : "",
      from: typeof n.from == "string" ? n.from : null,
      source: String(n.source ?? ""),
      player: s
    });
  }
  return t;
}
const RL = (e) => {
  var t, n, r;
  return [(t = e.player) == null ? void 0 : t.title, (n = e.player) == null ? void 0 : n.subtitle, e.label, `#${e.slot}`, ...(((r = e.player) == null ? void 0 : r.tracks) ?? []).filter((s) => !s.hidden).flatMap((s) => [s.title, s.artist])].filter(Boolean).join(" ").toLowerCase();
};
function zL(e, t) {
  const n = t.query.toLowerCase().split(/\s+/).filter(Boolean), r = e.filter((o) => (!t.pinnedOnly || t.pins.has(o.slot)) && (() => {
    const i = RL(o);
    return n.every((a) => i.includes(a));
  })()), s = {
    recent: (o, i) => (t.recents[i.slot] ?? 0) - (t.recents[o.slot] ?? 0) || i.slot - o.slot,
    newest: (o, i) => i.slot - o.slot,
    oldest: (o, i) => o.slot - i.slot,
    title: (o, i) => {
      var a, c;
      return (((a = o.player) == null ? void 0 : a.title) ?? "").localeCompare(((c = i.player) == null ? void 0 : c.title) ?? "") || o.slot - i.slot;
    }
  };
  return r.sort((o, i) => Number(t.pins.has(i.slot)) - Number(t.pins.has(o.slot)) || s[t.sort](o, i));
}
function VL(e, t = 100) {
  const n = Object.entries(e).sort((r, s) => s[1] - r[1]).slice(0, t);
  return Object.fromEntries(n.map(([r, s]) => [Number(r), s]));
}
const Pf = /* @__PURE__ */ new Set(), mc = (e) => (Pf.add(e), () => {
  Pf.delete(e);
}), tu = () => {
  for (const e of [...Pf])
    try {
      e();
    } catch {
    }
}, dy = "xtrata:al-thumb:v1:", Zh = "-", Xa = 96, GL = 24 * 1024 * 1024, _n = /* @__PURE__ */ new Map(), fy = /* @__PURE__ */ new Set(), Uf = [];
let xd = !1, Sd;
const bc = (e, t) => {
  try {
    if (t === void 0) return window.localStorage.getItem(dy + e);
    window.localStorage.setItem(dy + e, t);
  } catch {
  }
  return null;
};
function Jh(e) {
  return new Promise((t) => {
    var n;
    try {
      const r = document.createElement("canvas"), s = (n = r.getContext) == null ? void 0 : n.call(r, "2d");
      if (!s) return t(e);
      const o = new Image(), i = setTimeout(() => t(e), 8e3);
      o.onload = () => {
        clearTimeout(i);
        try {
          const a = Math.min(o.naturalWidth, o.naturalHeight);
          if (!a) return t(e);
          r.width = r.height = Xa, s.fillStyle = "#143a40", s.fillRect(0, 0, Xa, Xa), s.drawImage(o, (o.naturalWidth - a) / 2, (o.naturalHeight - a) / 2, a, a, 0, 0, Xa, Xa), t(r.toDataURL("image/jpeg", 0.82));
        } catch {
          t(e);
        }
      }, o.onerror = () => {
        clearTimeout(i), t(e);
      }, o.src = e;
    } catch {
      t(e);
    }
  });
}
async function KL(e) {
  var c, d, f, u, g;
  const t = await fetch("/inscription/" + e, { signal: AbortSignal.timeout(6e4) }), n = (t.headers.get("content-type") || "").toLowerCase();
  if (!t.ok)
    return await ((c = t.body) == null ? void 0 : c.cancel()), null;
  if (n.startsWith("image/"))
    return await ((d = t.body) == null ? void 0 : d.cancel()), "/inscription/" + e;
  if (!n.includes("text/html"))
    return await ((f = t.body) == null ? void 0 : f.cancel()), "";
  let r = "", s = 0;
  const o = (y) => {
    let S = 0;
    for (; ; ) {
      const x = r.slice(S).search(/<img\b/i);
      if (x < 0)
        return r = y ? "" : r.slice(Math.max(0, r.length - 4)), null;
      const I = S + x, P = r.indexOf(">", I);
      if (P < 0)
        return r = r.slice(I), null;
      const T = r.slice(I, P + 1), A = T.match(/\bsrc="(data:image\/[^"]+)"/i);
      if (A) return A[1].replace(/&amp;/g, "&");
      const k = T.match(/\bsrc=["'](?:https?:\/\/(?:radio\.)?xtrata\.xyz)?\/inscription\/(\d{1,9})["']/i);
      if (k) return "/inscription/" + k[1];
      S = P + 1;
    }
  }, i = (g = (u = t.body) == null ? void 0 : u.getReader) == null ? void 0 : g.call(u);
  if (!i)
    return r = await t.text(), o(!0) ?? "";
  const a = new TextDecoder();
  for (; ; ) {
    const { done: y, value: S } = await i.read();
    if (y) break;
    s += S.byteLength, r += a.decode(S, { stream: !0 });
    const x = o(!1);
    if (x)
      return await i.cancel(), x;
    if (s > GL)
      return await i.cancel(), null;
  }
  return r += a.decode(), o(!0) ?? "";
}
async function XL() {
  if (!xd) {
    xd = !0;
    try {
      for (; Uf.length; ) {
        const e = Uf.shift();
        if (!_n.has(e))
          try {
            const t = await KL(e);
            if (t === null) continue;
            if (!t) {
              _n.set(e, ""), bc(e, Zh), tu();
              continue;
            }
            const n = await Jh(t);
            _n.set(e, n), n.startsWith("data:image/jpeg") && bc(e, n), tu();
          } catch {
          }
      }
    } finally {
      xd = !1;
    }
  }
}
function La(e, t) {
  if (t && !_n.get(e) ? (_n.set(e, t), Jh(t).then((r) => {
    r !== t && (_n.set(e, r), r.startsWith("data:image/jpeg") && bc(e, r), tu());
  })) : t === "" && !_n.has(e) && _n.set(e, ""), _n.has(e)) return _n.get(e);
  const n = bc(e);
  if (n != null) {
    const r = n === Zh ? "" : n;
    return _n.set(e, r), r;
  }
  return fy.has(e) || (fy.add(e), Uf.push(e), Sd || (Sd = setTimeout(() => {
    Sd = void 0, XL();
  }, 1200))), "";
}
function hy(e) {
  if (_n.has(e)) return _n.get(e);
  const t = bc(e);
  if (t == null) return null;
  const n = t === Zh ? "" : t;
  return _n.set(e, n), n;
}
const vd = /* @__PURE__ */ new Map(), Ad = /* @__PURE__ */ new Set();
function kl(e) {
  return !e || !Number.isSafeInteger(e) || e < 0 ? "" : vd.has(e) ? vd.get(e) : (Ad.has(e) || (Ad.add(e), fetch("/inscription/" + e, { signal: AbortSignal.timeout(2e4) }).then(async (t) => {
    var r, s, o, i;
    const n = (t.headers.get("content-type") || "").toLowerCase();
    if (!t.ok)
      throw await ((r = t.body) == null ? void 0 : r.cancel()), new Error("no cover");
    return n.startsWith("image/") ? (await ((s = t.body) == null ? void 0 : s.cancel()), "/inscription/" + e) : n.includes("text/html") ? (((o = (await t.text()).match(/<img[^>]+src="(data:image\/[^"]+)"/i)) == null ? void 0 : o[1]) ?? "").replace(/&amp;/g, "&") : (await ((i = t.body) == null ? void 0 : i.cancel()), "");
  }).then((t) => {
    vd.set(e, t), tu();
  }).catch(() => {
    Ad.delete(e);
  })), "");
}
const Zi = 12, YL = 5e3, qn = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Ji = (e, t, n = "") => {
  const r = qn("button", e, n);
  return r.type = "button", r.onclick = t, r;
};
function qL(e) {
  let t, n = [], r = 0, s = !1, o = !1, i = -1 / 0, a = "", c = "recent", d = !1, f = Zi;
  const u = qn("div", "", "ppp-shelf-box");
  mc(() => e.changed());
  const g = (M) => "xtrata.radio.shelf.pins.v1:" + M, y = (M) => "xtrata.radio.shelf.recent.v1:" + M, S = (M, N) => {
    try {
      return JSON.parse(e.store.get(M) || "null") ?? N;
    } catch {
      return N;
    }
  }, x = (M) => new Set(S(g(M), []).filter((N) => Number.isSafeInteger(N))), I = (M) => {
    const N = S(y(M), {}), Z = {};
    for (const [z, fe] of Object.entries(N)) Number.isSafeInteger(Number(z)) && typeof fe == "number" && (Z[Number(z)] = fe);
    return Z;
  };
  async function P(M) {
    if (!s) {
      s = !0, o = !1;
      try {
        const N = [];
        let Z = 0, z = 0;
        for (let fe = 0; fe < YL / 100 + 1; fe++) {
          const ie = await e.json(`/radio/gift/shelf?root=${encodeURIComponent(M)}&after=${Z}&limit=100`);
          if (N.push(...jL(ie == null ? void 0 : ie.shelf)), z = Number(ie == null ? void 0 : ie.total) || N.length, !(ie != null && ie.next) || !Number.isSafeInteger(ie.next)) break;
          Z = ie.next;
        }
        M === t && (n = N, r = z, i = e.now());
      } catch {
        o = !0;
      } finally {
        s = !1, e.changed();
      }
    }
  }
  const T = () => {
    i = -1 / 0;
  }, A = qn("input");
  A.type = "search", A.placeholder = "Search title, artist or #", A.setAttribute("aria-label", "Search your albums"), A.oninput = () => {
    a = A.value, f = Zi, e.changed();
  };
  const k = qn("select");
  k.setAttribute("aria-label", "Sort albums");
  for (const M of FL) {
    const N = document.createElement("option");
    N.value = M.value, N.textContent = M.label, k.append(N);
  }
  k.onchange = () => {
    c = k.value, f = Zi, e.changed();
  };
  const _ = Ji("", () => {
    d = !d, f = Zi, e.changed();
  }, "tiny"), G = qn("div", "", "ppp-shelf-tools");
  G.append(A, k, _);
  const J = qn("div"), q = qn("div");
  function j(M) {
    const N = M.step === "off" || M.step === "elsewhere" ? void 0 : M.root;
    if (N !== t && (t = N, n = [], r = 0, i = -1 / 0, f = Zi), !N || M.walletCannotAlbums) return null;
    if (!s && e.now() - i > 5 * 6e4 && P(N), !n.length)
      return o ? (q.replaceChildren(qn("p", "Could not read your albums right now. They are safe in your wallet.", "ppp-warn"), Ji("Try again", () => {
        i = -1 / 0, e.changed();
      }, "quiet")), u.replaceChildren(q), u) : null;
    const Z = x(N), z = I(N), fe = zL(n, { query: a, sort: c, pinnedOnly: d, pins: Z, recents: z });
    A.value !== a && (A.value = a), k.value = c, _.textContent = d ? "★ Pinned only" : "☆ Pinned only", _.setAttribute("aria-pressed", String(d));
    const ie = [];
    if (M.slot > 0 && ie.push(Ji("← My player", () => e.open(0), "quiet")), !fe.length) ie.push(qn("p", "No album matches that.", "ppp-mute"));
    else {
      const Ge = qn("ul", "", "ppp-shelf-list");
      for (const B of fe.slice(0, f)) {
        const R = qn("li", "", B.slot === M.slot ? "now" : ""), ae = Z.has(B.slot), be = Ji(ae ? "★" : "☆", () => {
          const yt = new Set(Z);
          ae ? yt.delete(B.slot) : yt.add(B.slot), e.store.set(g(N), JSON.stringify([...yt])), e.changed();
        }, "tiny");
        be.setAttribute("aria-label", ae ? `Unpin ${B.player.title}` : `Pin ${B.player.title}`);
        const Oe = [B.player.subtitle, `${Qr(B.player).length} ${Qr(B.player).length === 1 ? "song" : "songs"}`, B.state === "sending" ? "arriving…" : ""].filter(Boolean).join(" · "), Me = B.slot === M.slot, zt = Ji(Me ? "Playing" : "Select", () => {
          e.store.set(y(N), JSON.stringify(VL({ ...z, [B.slot]: e.now() }))), e.open(B.slot);
        }, Me ? "tiny ppp-pick" : "tiny primary ppp-pick");
        zt.disabled = Me, zt.setAttribute("aria-label", Me ? `${B.player.title}, playing now` : `Open ${B.player.title}`);
        const $e = Qr(B.player)[0], Ee = B.player.cover ?? ($e == null ? void 0 : $e.id), Be = Ee ? La(String(Ee)) : "", Nn = qn("span", "", "ppp-shelf-art");
        if (Be) {
          const yt = document.createElement("img");
          yt.src = Be, yt.alt = "", yt.decoding = "async", Nn.append(yt);
        } else Nn.textContent = "💿";
        const Hn = qn("span", "", "ppp-shelf-txt");
        Hn.append(qn("span", B.player.title, "t"), qn("span", Oe, "ppp-mute")), R.append(be, Nn, Hn, zt), Ge.append(R);
      }
      ie.push(Ge), fe.length > f && ie.push(Ji(`Show more (${fe.length - f} left)`, () => {
        f += Zi, e.changed();
      }, "quiet"));
    }
    return o && ie.push(qn("p", "Could not refresh your albums just now. This is the last list read.", "ppp-mute")), J.replaceChildren(...ie), u.firstChild !== G && u.replaceChildren(G, J), u;
  }
  return { render: j, invalidate: T, count: () => r || n.length, latest: () => {
    if (!t || !n.length) return null;
    const M = I(t), N = [...n].filter((Z) => Z.player).sort((Z, z) => (M[z.slot] ?? 0) - (M[Z.slot] ?? 0) || z.slot - Z.slot)[0];
    return N ? { slot: N.slot, title: N.player.title } : null;
  } };
}
const py = "http://www.w3.org/2000/svg", WL = [
  ["#ececec", "M17 65 18 66V191L243 192 424 391H427L609 192H729L730 191H833V66L834 65 833 64H558L426 209H424L292 64H18zM29 119 32 117 271 118 423 284H428L580 118H794L795 117 820 118 822 120V179L821 180H603L428 372 424 373 248 180H31L30 179zM29 77 31 75 287 76 425 227 447 205 564 76 816 75 822 77V105L820 107H582L574 107 426 268H424L277 107H31L29 105z"],
  ["#3a7db5", "M812 193 809 197 760 238H620L605 253 589 272 436 439 541 555 621 641H759L764 643 809 681 825 682 826 681 822 676 784 645V643L792 641H837L758 555 753 552H742L640 440V437L734 333 741 326 755 325 807 268 836 239V238H784L783 235 791 227 828 196V194L826 193zM657 326H719L720 329 667 387H664V390L625 433 621 439 674 498 704 529 721 549 720 552H657L555 441 556 437zM626 251H802L803 254 748 313H651L537 438V440L648 562 652 565H750L797 616 804 625 803 628H627L455 441V439L463 429zM23 193 34 205 69 235 68 238H15V239L19 241 94 323 101 326H110L211 436V440L113 548 109 552H99L94 554 17 638 16 641H63L67 643V645L28 678 26 681 27 682 43 681 90 641H230L309 556 354 505 384 474 399 456 406 450 414 441V439L231 238H92L41 196 40 193zM136 326H193L195 327 295 437V442L279 458 194 552H131L130 549 230 439 179 381 174 377 132 331V328zM49 251H226L344 380 395 438V442L224 628H48L47 625 101 565H199L299 457 314 439 300 422 199 313H103L48 255z"],
  ["#e98a32", "M834 687 831 684H822L817 686 812 684 811 685H606L427 490 423 491 413 501 246 685H28L27 684 18 685 17 689 18 791H288L291 790 424 644H427L562 791H831L833 790zM30 700 32 697H252L424 509H427L597 695 601 697H818L821 701V775L819 778H567L460 660 427 626 422 627 411 638 284 778H32L30 773z"]
];
function nu(e = "", t = !1) {
  const n = document.createElementNS(py, "svg");
  n.setAttribute("viewBox", "0 40 850 770"), n.setAttribute("aria-hidden", "true"), e && n.setAttribute("class", e);
  for (const [r, s] of WL) {
    const o = document.createElementNS(py, "path");
    o.setAttribute("fill-rule", "evenodd"), o.setAttribute("fill", t ? "currentColor" : r), o.setAttribute("d", s), n.append(o);
  }
  return n;
}
const it = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, vn = (e, t, n, r = !1) => {
  const s = it("button", e, t);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, _1 = (e) => e.toLocaleString(), gy = { gift: ["Picked", "Passkey", "Listen"], fresh: ["Welcome", "Passkey", "Listen"] }, ZL = (e) => e === "gift" || e === "new" ? 1 : e === "arriving" ? 2 : e === "landed" ? 3 : -1;
function ru(e, t) {
  const n = it("ol", "al-steps");
  return n.setAttribute("aria-label", t >= e.length ? "All steps done" : `Step ${t + 1} of ${e.length}: ${e[t]}`), e.forEach((r, s) => {
    const o = it("li", s < t ? "is-done" : s === t ? "is-now" : "");
    o.append(it("i", "", s < t ? "✓" : String(s + 1)), it("span", "", r)), n.append(o);
  }), n;
}
function JL() {
  const e = it("div", "tier-disc tier-disc--mid");
  return e.dataset.tier = "mystery", e.setAttribute("role", "img"), e.setAttribute("aria-label", "A player waiting to be opened"), e.append(it("span", "tier-disc__mark", "?")), e;
}
const Tn = {
  gift: { title: "Your disc is ready", primary: "Claim my free player", play: "Play", hint: "Free. Face ID or fingerprint.", returning: "I already have a player", full: "Look around first" },
  installedNew: { title: "Open your player", body: "Use your face or fingerprint to open the player you already have.", primary: "Open my player", hint: "Face ID or fingerprint.", fresh: "I’m new: make my player" },
  new: {
    title: "Music that pays the artist",
    body: "Every play counts for whoever owns the song. Make your player once and you’re in.",
    primary: "Make my player",
    hint: "One tap with Face ID or your fingerprint. No app, no account, no password.",
    returning: "I’ve listened here before",
    full: "Look around first"
  },
  back: { title: "Welcome back", body: "Unlock your player and carry on listening.", primary: "Unlock my player", hint: "One tap with Face ID or your fingerprint.", returning: "Use a different passkey", full: "Look around first" },
  backClaim: {
    title: "A free player is waiting",
    body: "This device already has a player you made before. You can claim the free one as a new, separate player with its own passkey. Your existing player, and anything in it, stays exactly as it is.",
    primary: "Claim it as a new player",
    hint: "One tap with Face ID or your fingerprint. You can switch between your players at any time.",
    unlock: "Open my existing player instead",
    replace: "Replace my old player",
    replaceHint: "Its balance is sent back first, then it is removed from this device. You end up with one player that has 24 backup words.",
    both: "Keep both players"
  },
  arriving: { title: "Your player is made", body: "Your plays are on their way to it. This usually takes about a minute: keep this page open and it carries on by itself.", playing: "Your player is made" },
  landed: { title: "You’re in", primary: "Start listening", playing: "Keep listening" },
  empty: { title: "Your player is ready", body: "It has no plays yet. Add some and every song you hear pays its artist.", primary: "Add plays", full: "Look around the radio" },
  checking: "One moment…",
  asking: "Continue in the box below."
}, QL = (e) => e ? `Disc ${e} is yours` : Tn.gift.title, eC = (e, t, n = !1) => n ? "What is inside? Play it to find out." : e ? `${_1(e)} plays inside. Every play pays the artist.` : "Every play pays the artist.", tC = (e) => e ? `${_1(e)} plays. Every one pays the artist.` : "Every play pays the artist.";
function yy(e, t = !1) {
  const n = it("div", "al-now" + (t ? " al-now--big" : "")), r = it("img", "al-now__art");
  r.src = e.art, r.alt = "";
  const s = it("div", "al-now__t");
  s.append(it("b", "", e.title || "Playing now"), it("span", "", e.artist));
  const o = it("i", "al-now__eq" + (e.playing ? " is-on" : ""));
  return o.setAttribute("aria-hidden", "true"), o.append(it("s"), it("s"), it("s")), n.append(r, s, o), n.setAttribute("role", "group"), n.setAttribute("aria-label", `${e.playing ? "Playing" : "Starting"}: ${e.title || "your first song"}${e.artist ? ` by ${e.artist}` : ""}`), n;
}
const nC = (e) => e ? `You got a ${e.name} player` : Tn.landed.title;
function rC(e, t = !0) {
  const n = it("div", "tier-disc" + (t ? " tier-disc--big" : ""));
  return n.dataset.tier = e.id, n.setAttribute("role", "img"), n.setAttribute("aria-label", `${e.name} player`), n.append(it("span", "tier-disc__mark", e.mark)), n;
}
function sC(e) {
  const t = document.documentElement;
  let n = !1;
  return {
    showing: () => n,
    /** `albumActive`: the album view owns the mount right now, so this view only steps aside and touches nothing. */
    render(r, s = !1) {
      var f, u;
      if (!r) {
        n && !s && (e.hidden = !0, e.replaceChildren(), delete t.dataset.view, delete t.dataset.asking), n = !1, delete t.dataset.welcome;
        return;
      }
      n = !0, t.dataset.view = "album", t.dataset.welcome = r.mode, r.asking ? t.dataset.asking = "1" : delete t.dataset.asking;
      const o = it("header", "al-top"), i = it("a", "al-brand");
      i.href = "/radio", i.append(nu("al-logo"), it("span", "", "Xtrata "), it("b", "", "Music")), o.append(i);
      const a = it("div", "al-body al-body--welcome"), c = it("div", "al-welcome"), d = r.mode;
      if (d === "checking")
        c.append(it("p", "al-welcome-wait", Tn.checking));
      else {
        const g = ZL(d);
        g >= 0 && c.append(ru(d === "new" ? gy.fresh : gy.gift, g)), r.tier && (d === "landed" || d === "back" || d === "empty") ? c.append(rC(r.tier)) : d === "gift" || d === "arriving" ? c.append(JL()) : d === "new" && c.append(nu("al-hero-mark"));
        const y = r.now && (d === "gift" || d === "arriving" || d === "landed") ? r.now : null, S = d === "new" && !!r.installed;
        if (c.append(it("h1", "", d === "landed" ? nC(r.tier) : d === "back" && r.tier ? `Your ${r.tier.name} player` : d === "gift" ? QL(r.spot) : S ? Tn.installedNew.title : Tn[d].title)), y && d === "arriving" ? c.append(yy(y, !0)) : c.append(it("p", "", d === "gift" ? eC(r.plays, r.from, r.mystery) : d === "landed" ? tC(r.plays) : S ? Tn.installedNew.body : Tn[d].body)), y && d !== "arriving" && c.append(yy(y)), r.status.length) {
          const x = it("div", "al-status");
          x.setAttribute("role", "status"), x.append(...r.status), c.append(x);
        }
        if (r.asking) c.append(it("p", "al-hint al-hint--ask", Tn.asking));
        else if (d === "back" && r.claimNew) {
          const x = Tn.backClaim;
          c.append(it("p", "al-hint", x.body)), r.canStart && r.replaceOld ? c.append(vn("al-primary", x.replace, r.replaceOld, r.busy), it("p", "al-hint", x.replaceHint), vn("al-link", x.both, r.claimNew, r.busy), vn("al-link", x.unlock, r.unlock, r.busy)) : r.canStart && c.append(vn("al-primary", x.primary, r.claimNew, r.busy), it("p", "al-hint", x.hint), vn("al-link", x.unlock, r.unlock, r.busy)), c.append(vn("al-link", Tn.back.full, r.full));
        } else if (d === "gift") {
          const x = Tn.gift;
          if (r.canStart) {
            const I = vn("al-primary" + (r.intro ? " al-primary--play" : ""), r.intro ? x.play : x.primary, r.start, r.busy);
            c.append(I, it("p", "al-hint", x.hint));
          }
          r.canStart ? c.append(vn("al-link", x.returning, r.returning, r.busy)) : c.append(vn("al-link", x.full, r.full));
        } else if (d === "new" && r.installed) {
          const x = Tn.installedNew;
          r.canStart && c.append(vn("al-primary", x.primary, r.returning, r.busy), it("p", "al-hint", x.hint), vn("al-link", x.fresh, r.start, r.busy)), c.append(vn("al-link", Tn.new.full, r.full));
        } else if (d === "new" || d === "back") {
          const x = Tn[d];
          r.canStart && c.append(vn("al-primary", x.primary, d === "back" ? r.unlock : r.start, r.busy), it("p", "al-hint", x.hint)), r.canStart && c.append(vn("al-link", x.returning, r.returning, r.busy)), c.append(vn("al-link", x.full, r.full));
        } else if (d === "landed") {
          if (c.append(vn("al-primary", (f = r.now) != null && f.playing ? Tn.landed.playing : Tn.landed.primary, r.full)), (u = r.albums) != null && u.length && !r.now) {
            c.append(it("p", "al-hint", "Or start with an album that comes with your player:"));
            for (const x of r.albums) {
              const I = vn("al-album", "", x.run);
              if (x.cover) {
                const T = it("img", "al-album__art");
                T.src = x.cover, T.alt = "", I.classList.add("al-album--art"), I.append(T);
              }
              const P = it("span", "al-album__t");
              P.append(it("b", "", x.title), it("span", "", x.by)), I.append(P), c.append(I);
            }
          }
        } else d === "empty" && c.append(vn("al-primary", Tn.empty.primary, r.restock), vn("al-link", Tn.empty.full, r.full));
      }
      a.append(c), e.hidden = !1, e.replaceChildren(o, a);
    }
  };
}
const oC = 20, iC = ["Album", "Passkey", "Listen"], On = (e, t = 22, n = !1) => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" ${n ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${e}</svg>`, un = {
  grid: On('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'),
  heart: On('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
  heartOn: On('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', 22, !0),
  prev: On('<rect x="5" y="6" width="2.4" height="12" rx="1"/><path d="M19 6.5v11a.8.8 0 0 1-1.2.7L9.5 12.7a.8.8 0 0 1 0-1.4l8.3-5.5a.8.8 0 0 1 1.2.7z"/>', 26, !0),
  next: On('<rect x="16.6" y="6" width="2.4" height="12" rx="1"/><path d="M5 6.5v11a.8.8 0 0 0 1.2.7l8.3-5.5a.8.8 0 0 0 0-1.4L6.2 5.8A.8.8 0 0 0 5 6.5z"/>', 26, !0),
  play: On('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 26, !0),
  playSmall: On('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 20, !0),
  pause: On('<rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/>', 26, !0),
  eq: On('<rect x="4" y="10" width="3" height="10" rx="1"/><rect x="10.5" y="5" width="3" height="15" rx="1"/><rect x="17" y="12" width="3" height="8" rx="1"/>', 16, !0),
  down: On('<path d="M6 9l6 6 6-6"/>', 18),
  right: On('<path d="M9 6l6 6-6 6"/>', 16),
  close: On('<path d="M6 6l12 12M18 6L6 18"/>', 20),
  gift: On('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M3.5 13h17M12 9v11M12 9c-1.5-3-5-3.5-5-1.2C7 9 9.5 9 12 9zM12 9c1.5-3 5-3.5 5-1.2C17 9 14.5 9 12 9z"/>', 18),
  radio: On('<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M7 9l10-5"/><circle cx="15.5" cy="14.5" r="2.5"/><path d="M6 13h4M6 16h4"/>', 18),
  device: On('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>', 18),
  flip: On('<path d="M7 7h11l-3-3M17 17H6l3 3"/>', 16),
  info: On('<circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v5h1"/>', 18)
};
function ce(e, t = {}, ...n) {
  const r = document.createElement(e);
  for (const [s, o] of Object.entries(t))
    o == null || o === !1 || (s === "class" ? r.className = String(o) : s === "html" ? r.innerHTML = String(o) : s.startsWith("on") && typeof o == "function" ? r[s.toLowerCase()] = o : s === "disabled" ? r.disabled = !!o : r.setAttribute(s, o === !0 ? "" : String(o)));
  for (const s of n) s != null && s !== !1 && r.append(s);
  return r;
}
const Yn = (e, ...t) => ce("button", { type: "button", ...e }, ...t), hl = (e) => `${Math.floor(e / 60)}:${String(Math.floor(e % 60)).padStart(2, "0")}`, Ya = (e, t, n) => `${e.toLocaleString()} ${e === 1 ? t : n}`, aC = { music: "My music", device: "This device", gifts: "Albums (admin)" }, cC = { music: [".ppp-shelf"], device: [".ppp-wallets", ".ppp-recent", ".ppp-more"], gifts: [".ppp-gifts"] };
function wy(e, t, n = {}) {
  const r = !!n.list;
  let s = null, o = "", i = !1;
  const a = document.documentElement;
  function c(m) {
    var M, N, Z;
    if (!m || !Number.isSafeInteger(m)) return "";
    const L = (Z = (N = (M = t.radio()) == null ? void 0 : M.getState) == null ? void 0 : N.call(M)) == null ? void 0 : Z.albumCover;
    return L != null && L.url && Number(L.tokenId) === m ? L.url : kl(m);
  }
  mc(() => j());
  function d(m) {
    var M;
    o = m, m ? a.dataset.sheet = m : delete a.dataset.sheet;
    const L = document.querySelector(".side");
    if (m && m !== "more") {
      for (const z of cC[m]) {
        const fe = L == null ? void 0 : L.querySelector(z);
        fe && (fe.open = !0);
      }
      const N = document.getElementById("sheetTitle");
      N && (N.textContent = aC[m]);
      const Z = document.getElementById("sheetExtra");
      Z && Z.replaceChildren(...m === "music" ? [u()] : []), (M = L == null ? void 0 : L.scrollTo) == null || M.call(L, { top: 0 });
    }
    j();
  }
  const f = r ? null : document.getElementById("sheetClose");
  f && (f.onclick = () => d("")), r || document.addEventListener("keydown", (m) => {
    m.key === "Escape" && o && a.dataset.view === "album" && d("");
  });
  const u = () => Yn(
    { class: "al-row", onClick: () => {
      d(""), t.openPlayer();
    } },
    ce("span", { class: "al-row-i", html: un.radio }),
    ce("span", { class: "al-row-t" }, ce("b", {}, "Xtrata Radio"), ce("small", {}, "Every song on-chain · FM, liked, all")),
    ce("span", { class: "al-row-go", html: un.right })
  );
  let g = null, y = !1;
  const S = () => {
    var L;
    const m = t.radio();
    y || !(m != null && m.subscribe) || (y = !0, m.subscribe((M) => {
      g = M, (s == null ? void 0 : s.mode) === "open" && j();
    }), g = ((L = m.getState) == null ? void 0 : L.call(m)) ?? null);
  };
  r || setInterval(() => {
    var N, Z;
    if ((s == null ? void 0 : s.mode) !== "open" || !(g != null && g.playing)) return;
    const m = (Z = (N = t.radio()) == null ? void 0 : N.getPosition) == null ? void 0 : Z.call(N), L = e.querySelector(".al-bar > i"), M = e.querySelectorAll(".al-times span");
    !m || !L || (L.style.width = m.duration ? `${Math.min(100, m.current / m.duration * 100)}%` : "0%", M.length === 2 && (M[0].textContent = hl(m.current || 0), M[1].textContent = m.duration ? hl(m.duration) : "–:––"));
  }, 500);
  let x = "", I = null;
  function P(m, L, M = {}) {
    const N = M.song || c(m.cover), z = [N ? ce("img", { src: N, alt: M.song ? "Song artwork" : `${m.title} cover` }) : ce("div", { class: "al-cover-fallback" }, ce("b", {}, m.title), m.subtitle ? ce("span", {}, m.subtitle) : null), M.paused ? ce("span", { class: "al-paused" }, ce("i", { html: un.pause.replace(/width="\d+" height="\d+"/, 'width="14" height="14"') }), "Paused") : null], fe = "al-cover" + (L ? "" : " al-cover--small") + (M.paused ? " is-paused" : "");
    return M.flip ? (z.push(ce("span", { class: "al-flip", "aria-hidden": "true", html: un.flip })), Yn({ class: fe + " is-flippable", "aria-label": M.flipped ? "Show this song’s artwork" : `Show the ${m.title} cover`, onClick: M.flip }, ...z)) : ce("div", { class: fe }, ...z);
  }
  function T(m) {
    return m.plays === null || m.plays === void 0 ? ce("span", { class: "al-chip al-chip--quiet" }, m.playsComing ? "Plays on their way…" : "…") : m.plays === 0 ? ce("span", { class: "al-chip al-chip--out" }, m.playsComing ? "Plays on their way…" : "No plays left") : ce("span", { class: "al-chip" + (m.plays <= oC ? " al-chip--low" : "") }, `${Ya(m.plays, "play", "plays")} left`);
  }
  function A(m) {
    const L = m.player, M = L.tracks.filter((Z) => !Z.hidden), N = [];
    return m.step !== void 0 && N.push(ru(iC, m.step)), m.mode === "arrive" && m.from && N.push(ce("p", { class: "al-from" }, ce("span", { html: un.gift }), ce("span", {}, ce("b", {}, m.from), " sent you an album"))), N.push(P(L, !0)), N.push(ce(
      "div",
      { class: "al-intro" },
      ce("h1", {}, L.title),
      L.subtitle ? ce("p", { class: "al-artist" }, L.subtitle) : null,
      M.length ? ce("p", { class: "al-songline" }, M.map((Z) => Z.title || `#${Z.id}`).join(" · ")) : null,
      ce("span", { class: "al-chip" }, [Ya(M.length, "song", "songs"), m.offered ? Ya(m.offered, "play", "plays") : ""].filter(Boolean).join(" · "))
    )), m.status.length && N.push(ce("div", { class: "al-status", role: "status" }, ...m.status)), N.push(ce("div", { class: "al-grow" })), m.asking ? N.push(ce("p", { class: "al-hint al-hint--ask" }, "Continue in the box below.")) : m.primary && N.push(Yn({ class: "al-primary", onClick: m.primary.run, disabled: m.busy }, ce("span", { html: un.playSmall }), m.primary.label)), m.hint && !m.asking && N.push(ce("p", { class: "al-hint" }, m.hint)), m.secondary && !m.asking && N.push(Yn({ class: "al-link", onClick: m.secondary.run, disabled: m.busy }, m.secondary.label)), N;
  }
  function k(m, L) {
    const { songs: M, current: N, started: Z, own: z, out: fe, waiting: ie } = L, Ge = m.player, B = t.radio(), R = [];
    R.push(ce("div", { class: "al-listhead" }, ce("span", {}, ce("b", {}, Ge.title), ` · ${Ya(M.length, "song", "songs")}`), T(m)));
    const ae = c(Ge.cover), be = "album:" + Ge.cover;
    ae && !_n.has(be) && (_n.set(be, ae), Jh(ae).then((Me) => {
      Me !== ae && (_n.set(be, Me), j());
    }));
    const Oe = ae ? _n.get(be) || ae : "";
    return R.push(ce("ol", { class: "al-tracks" }, ...M.map((Me, zt) => {
      const $e = String(Me.id) === N, Ee = La(String(Me.id), $e && Z ? z : void 0);
      return ce("li", {}, Yn(
        { class: "al-track" + ($e ? " is-on" : ""), "aria-label": `Play ${Me.title || "#" + Me.id}`, "aria-current": $e ? "true" : void 0, disabled: fe || ie, onClick: () => {
          var Be;
          return (Be = B == null ? void 0 : B.playToken) == null ? void 0 : Be.call(B, Me.id);
        } },
        ce(
          "span",
          { class: "al-th" + (Ee ? "" : " is-blank") },
          Ee ? ce("img", { src: Ee, alt: "", decoding: "async" }) : Oe ? ce("img", { src: Oe, alt: "", decoding: "async" }) : null,
          Ee ? null : ce("span", { class: "al-n" }, String(zt + 1)),
          $e ? ce("span", { class: "al-eq", html: un.eq }) : null
        ),
        ce("span", { class: "al-tt" }, Me.title || `#${Me.id}`, Me.explicit ? ce("span", { class: "exp", title: "Explicit lyrics: only plays when you choose it" }, "E") : null)
      ));
    }))), R;
  }
  function _(m) {
    var Ee;
    const L = m.player, M = L.tracks.filter((Be) => !Be.hidden), N = t.radio(), Z = g == null ? void 0 : g.nowPlaying, z = Z && L.tracks.some((Be) => String(Be.id) === String(Z.tokenId)) ? String(Z.tokenId) : null, fe = z ? L.tracks.find((Be) => String(Be.id) === z) : null, ie = m.plays === 0 && !m.playsComing, Ge = !!m.playsComing && !m.plays, B = !!(g != null && g.playing) && !!z, R = g == null ? void 0 : g.heart, ae = z ? (Ee = N == null ? void 0 : N.getPosition) == null ? void 0 : Ee.call(N) : null;
    z && (B || ((ae == null ? void 0 : ae.current) ?? 0) > 0.5) && (x = L.id);
    const be = !!z && x === L.id;
    I && I !== z && (I = null);
    const Oe = be ? String((Z == null ? void 0 : Z.cover) || "") : "", Me = !!Oe && I === z, $e = [P(L, !ie, { song: Me ? "" : Oe, paused: be && !B, flip: Oe ? () => {
      I = I === z ? null : z, j();
    } : void 0, flipped: Me })];
    if ($e.push(ce(
      "div",
      { class: "al-now" },
      ce(
        "div",
        { class: "al-now-t" },
        ce("div", { class: "al-song" }, fe ? fe.title || (Z == null ? void 0 : Z.title) || `#${fe.id}` : L.title),
        ce("div", { class: "al-artist" }, fe ? fe.artist || (Z == null ? void 0 : Z.artist) || L.subtitle : L.subtitle || "Press play")
      ),
      z ? Yn({ class: "al-icon" + (R != null && R.liked ? " is-on" : ""), "aria-label": R != null && R.liked ? "Unlike this song" : "Like this song", "aria-pressed": String(!!(R != null && R.liked)), disabled: !!(R != null && R.pending) || !!(R != null && R.locked) || Ge, onClick: () => {
        var Be;
        return (Be = N == null ? void 0 : N.toggleLike) == null ? void 0 : Be.call(N);
      }, html: R != null && R.liked ? un.heartOn : un.heart }) : null
    )), ie)
      $e.push(ce(
        "div",
        { class: "al-out" },
        ce("p", { class: "al-out-k" }, "0 PLAYS LEFT"),
        ce("p", { class: "al-out-t" }, "You've played this album out"),
        ce("p", { class: "al-out-s" }, "Add plays to keep listening."),
        G(m, !0)
      ));
    else {
      const Be = ae != null && ae.duration ? Math.min(100, ae.current / ae.duration * 100) : 0;
      $e.push(ce(
        "div",
        { class: "al-prog" },
        ce("div", { class: "al-bar" }, ce("i", { style: `width: ${Be}%` })),
        ce("div", { class: "al-times" }, ce("span", {}, hl((ae == null ? void 0 : ae.current) || 0)), ce("span", {}, ae != null && ae.duration ? hl(ae.duration) : "–:––"))
      ));
    }
    return $e.push(ce(
      "div",
      { class: "al-ctl" + (ie || Ge ? " is-off" : "") },
      Yn({ class: "al-icon al-icon--big", "aria-label": "Previous song", disabled: ie || Ge, onClick: () => {
        var Be;
        return (Be = N == null ? void 0 : N.prev) == null ? void 0 : Be.call(N);
      }, html: un.prev }),
      Yn({ class: "al-play", "aria-label": B ? "Pause" : "Play", disabled: ie || Ge, onClick: () => {
        var Be;
        return (Be = N == null ? void 0 : N.playPause) == null ? void 0 : Be.call(N);
      }, html: B ? un.pause : un.play }),
      Yn({ class: "al-icon al-icon--big", "aria-label": "Next song", disabled: ie || Ge, onClick: () => {
        var Be;
        return (Be = N == null ? void 0 : N.next) == null ? void 0 : Be.call(N);
      }, html: un.next })
    )), m.status.length && $e.push(ce("div", { class: "al-status", role: "status" }, ...m.status)), $e.push(...k(m, { songs: M, current: z, started: be, own: Oe, out: ie, waiting: Ge })), $e.push(ce("div", { class: "al-grow" })), $e.push(Yn(
      { class: "al-more", "aria-expanded": String(o === "more"), onClick: () => d(o === "more" ? "" : "more") },
      ce("span", {}, "More ", ce("span", { class: "al-mute" }, "· add plays, send, radio, settings")),
      ce("span", { html: un.down })
    )), $e;
  }
  function G(m, L) {
    const M = ce("div", { class: "al-topups" + (L ? " al-topups--primary" : "") }), N = L ? [m.topUps[1] ?? m.topUps[0]] : [...m.topUps];
    for (const Z of N) {
      const z = m.myPlays !== void 0 && m.myPlays >= Z && !m.playsComing && !m.busy;
      M.append(Yn({ class: "al-topup", disabled: !z, onClick: () => t.topUp(Z) }, L ? `Add ${Z.toLocaleString()} plays` : `+${Z.toLocaleString()}`));
    }
    return L && M.append(Yn({ class: "al-link", onClick: () => d("more") }, "Other amounts")), M;
  }
  function J(m) {
    const L = m.myPlays !== void 0 && m.myPlays >= (m.topUps[0] ?? 0), M = ce(
      "div",
      { class: "al-card" },
      ce("div", { class: "al-card-h" }, ce("b", {}, `Add plays to ${m.player.title}`), ce("span", { class: "al-mono" }, m.plays === null || m.plays === void 0 ? "" : `${m.plays.toLocaleString()} left`)),
      G(m, !1),
      ce("p", { class: "al-mute al-small" }, m.playsComing ? "Plays are on their way. Add more once they arrive." : m.myPlays === void 0 ? "Checking My player…" : L ? `Moved from My player · ${Ya(m.myPlays, "play", "plays")} there.` : "My player needs plays first."),
      !L && !m.playsComing && m.myPlays !== void 0 ? Yn({ class: "al-link", onClick: () => {
        d(""), t.openPlayer();
      } }, "Open My player") : null
    ), N = (z, fe, ie, Ge) => Yn(
      { class: "al-row", onClick: Ge },
      ce("span", { class: "al-row-i", html: z }),
      ce("span", { class: "al-row-t" }, ce("b", {}, fe), ce("small", {}, ie)),
      ce("span", { class: "al-row-go", html: un.right })
    ), Z = ce(
      "div",
      { class: "al-how" + (i ? " is-open" : "") },
      N(un.info, "How plays work", "Every play counts for the song’s owner", () => {
        i = !i, j();
      }),
      i ? ce("p", { class: "al-mute al-small" }, "A song counts as a play once you have heard 30 seconds of it, and that play goes to whoever owns the song, recorded on-chain for good. Skipping is free. When the plays run out the album waits for more: it never plays for free.") : null
    );
    return ce(
      "div",
      { class: "al-sheet", role: "dialog", "aria-label": "More" },
      ce("div", { class: "al-sheet-h" }, ce("b", {}, "More"), Yn({ class: "al-icon", "aria-label": "Close", onClick: () => d(""), html: un.close })),
      m.mode === "open" ? M : null,
      ce(
        "div",
        { class: "al-rows" },
        N(un.grid, "My music", "Your albums and the radio", () => d("music")),
        N(un.radio, "Xtrata Radio", "FM · Liked · every song", () => {
          d(""), t.openPlayer();
        }),
        m.canMake ? N(un.gift, "Albums (admin)", "Make an album and fund copies", () => d("gifts")) : null,
        N(un.device, "This device", "Backup, history, Stacks wallet, returns", () => d("device")),
        Z
      )
    );
  }
  function q(m) {
    var ie, Ge;
    const L = m.player, M = g == null ? void 0 : g.nowPlaying, N = M && L.tracks.some((B) => String(B.id) === String(M.tokenId)) ? String(M.tokenId) : null, Z = !!(g != null && g.playing) && !!N, z = N ? (Ge = (ie = t.radio()) == null ? void 0 : ie.getPosition) == null ? void 0 : Ge.call(ie) : null;
    N && (Z || ((z == null ? void 0 : z.current) ?? 0) > 0.5) && (x = L.id);
    const fe = !!N && x === L.id;
    return k(m, {
      songs: L.tracks.filter((B) => !B.hidden),
      current: N,
      started: fe,
      own: fe ? String((M == null ? void 0 : M.cover) || "") : "",
      out: m.plays === 0 && !m.playsComing,
      waiting: !!m.playsComing && !m.plays
    });
  }
  function j() {
    const m = s;
    if (r) {
      if (!m || m.mode !== "open") {
        e.hidden = !0, e.replaceChildren(), delete a.dataset.albumlist;
        return;
      }
      S(), e.hidden = !1, a.dataset.albumlist = "1", e.replaceChildren(...q(m));
      return;
    }
    if (!m) {
      e.hidden = !0, e.replaceChildren();
      return;
    }
    S(), e.hidden = !1;
    const L = ce(
      "header",
      { class: "al-top" },
      ce("a", { class: "al-brand", href: "/radio" }, nu("al-logo"), "Xtrata ", ce("b", {}, "Music")),
      m.mode === "open" ? Yn({ class: "al-icon", "aria-label": "My music", onClick: () => d("music"), html: un.grid }) : null
    ), M = ce("div", { class: "al-body al-body--" + m.mode }, ...m.mode === "open" ? _(m) : A(m));
    e.replaceChildren(L, M, ...o === "more" ? [ce("div", { class: "al-scrim", onClick: () => d("") }), J(m)] : []);
  }
  return {
    render(m) {
      if (r) {
        s = m, j();
        return;
      }
      const L = !!s;
      s = m, !m && (L || o) && (o = "", delete a.dataset.sheet), m ? a.dataset.view = "album" : delete a.dataset.view, m != null && m.asking ? a.dataset.asking = "1" : delete a.dataset.asking, j();
    },
    sheet: () => o,
    setSheet: d
  };
}
const lC = "(?:https?:\\/\\/(?:radio\\.)?xtrata\\.xyz)?", uC = (e, t) => {
  if (typeof t != "string") return null;
  const n = t.match(new RegExp(`<(?:${e})\\b[^>]*\\bsrc=["']${lC}\\/inscription\\/(\\d{1,9})["']`, "i"));
  return n ? Number(n[1]) : null;
}, dC = (e) => uC("source|audio", e), fC = 48 * 1024 * 1024;
function hC(e) {
  const t = /^data:(audio\/[^;,]+)[^,]*?(;base64)?,(.*)$/s.exec(e);
  if (!t) throw new Error("unreadable audio");
  if (!t[2]) return e;
  const n = atob(t[3].replace(/\s+/g, "")), r = new Uint8Array(n.length);
  for (let s = 0; s < n.length; s++) r[s] = n.charCodeAt(s);
  return URL.createObjectURL(new Blob([r], { type: t[1] }));
}
function pC(e) {
  const t = e.fetch ?? ((...f) => fetch(...f));
  let n = null, r = null, s = "", o = null;
  const i = (f) => {
    n = f, e.changed();
  }, a = () => {
    var f;
    if (o == null || o.abort(), o = null, r)
      try {
        r.pause(), r.removeAttribute("src"), (f = r.load) == null || f.call(r);
      } catch {
      }
    s.startsWith("blob:") && URL.revokeObjectURL(s), s = "";
  };
  async function c(f, u, g = 0) {
    var A, k, _;
    const y = "/inscription/" + f, S = await t(y, { signal: u }), x = (S.headers.get("content-type") || "").toLowerCase();
    if (!S.ok)
      throw await ((A = S.body) == null ? void 0 : A.cancel()), new Error("not found");
    if (x.startsWith("audio/"))
      return await ((k = S.body) == null ? void 0 : k.cancel()), y;
    if (!x.includes("text/html"))
      throw await ((_ = S.body) == null ? void 0 : _.cancel()), new Error("not a song");
    const I = await S.text();
    if (I.length > fC) throw new Error("too large");
    const P = I.match(/<(?:source|audio)\b[^>]*\bsrc=["'](data:audio\/[^"']+)["']/i);
    if (P) return hC(P[1].replace(/&amp;/g, "&"));
    const T = g === 0 ? dC(I) : null;
    if (T) return c(Number(T), u, 1);
    throw new Error("no audio");
  }
  async function d(f) {
    var g;
    a();
    const u = o = new AbortController();
    i({ id: f, state: "loading" });
    try {
      const y = await c(f, u.signal);
      if (u.signal.aborted) {
        y.startsWith("blob:") && URL.revokeObjectURL(y);
        return;
      }
      if (s = y, r || (r = e.audio ? e.audio() : new Audio(), r.addEventListener("ended", () => {
        (n == null ? void 0 : n.state) === "playing" && (a(), i(null));
      }), r.addEventListener("error", () => {
        if ((n == null ? void 0 : n.state) === "playing") {
          const S = n.id;
          a(), i({ id: S, state: "error" });
        }
      })), (g = e.quiet) == null || g.call(e), r.src = y, await r.play(), u.signal.aborted) return;
      i({ id: f, state: "playing" });
    } catch {
      if (u.signal.aborted) return;
      a(), i({ id: f, state: "error" });
    }
  }
  return {
    state: (f) => (n == null ? void 0 : n.id) === f ? n.state : "idle",
    toggle: (f) => {
      (n == null ? void 0 : n.id) === f && n.state !== "error" ? (a(), i(null)) : d(f);
    },
    stop: () => {
      n && (a(), i(null));
    }
  };
}
const gC = ["Earned", "Claim", "Yours"], yC = ["Connect", "Link", "Name"], Ut = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, Cn = (e, t, n, r = !1) => {
  const s = Ut("button", e, t);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, my = (e, t, n, r = !1) => {
  const s = Cn("al-album", "", n, r), o = Ut("span", "al-album__t");
  return o.append(Ut("b", "", e), Ut("span", "", t)), s.append(o), s;
}, wC = (e) => `No. ${String(e).padStart(4, "0")}`, mC = (e) => e.main ? e.linked ? 2 : 1 : 0;
function bC(e) {
  const t = document.documentElement;
  let n = !1, r = "", s = null;
  const o = (i) => {
    if (s && r === i.art) return s;
    r = i.art, s = Ut("div", "aw-art");
    const a = document.createElement("iframe");
    return a.src = i.art, a.title = `${i.tier.name} record. Drag to turn it.`, a.setAttribute("sandbox", "allow-scripts"), s.append(a), s;
  };
  return {
    showing: () => n,
    /** `otherActive`: an album or a welcome screen owns the mount right now, so this view only steps aside. */
    render(i, a = !1) {
      if (!i) {
        n && !a && (e.hidden = !0, e.replaceChildren(), delete t.dataset.view, delete t.dataset.asking), n && (delete t.dataset.award, r = "", s = null), n = !1;
        return;
      }
      n = !0, t.dataset.view = "album", t.dataset.award = i.screen, i.asking ? t.dataset.asking = "1" : delete t.dataset.asking;
      const c = Ut("header", "al-top"), d = Ut("a", "al-brand");
      d.href = "/radio", d.append(nu("al-logo"), Ut("span", "", "Xtrata "), Ut("b", "", "Music")), c.append(d);
      const f = Ut("div", "al-welcome"), u = i.screen, g = i.tier.name, y = typeof i.name == "string" && i.name ? i.name : null;
      if (f.append(u === "have" ? ru(yC, mC(i)) : ru(gC, u === "making" ? 2 : u === "yours" ? 3 : 1)), u === "making") {
        const T = Ut("div", "tier-disc tier-disc--mid");
        T.dataset.tier = i.tier.id, T.append(Ut("span", "tier-disc__mark", i.tier.mark)), f.append(T);
      } else if (u !== "have" && u !== "get") {
        const T = o(i);
        T.classList.toggle("aw-art--small", u === "name"), f.append(T);
      }
      const S = u === "ready" ? `Your ${g} record is ready` : u === "name" ? "Put your name on it?" : u === "have" ? "Use the name in your wallet" : u === "get" ? "Get a .btc name" : u === "making" ? "Making your record" : "It’s yours";
      f.append(Ut("h1", "", S));
      const x = (T, A = "") => f.append(Ut("p", A, T)), I = [];
      if (u === "ready")
        x(`You’ve paid artists for ${i.need.toLocaleString()} plays. That makes you an Xtrata Music Hero.`), I.push(Cn("al-primary", `Claim my ${g} record`, () => i.go("name"), i.busy), Ut("p", "al-hint", "Free. One tap with Face ID or your fingerprint."), Cn("al-link", "Later", i.later));
      else if (u === "name")
        y ? (x(`Your record will carry ${y} beside your player’s address.`), I.push(Cn("al-primary", `Claim with ${y}`, () => i.claim("auto"), i.busy), Cn("al-link", "Use my address only", () => i.claim("none"), i.busy))) : i.name === null ? (x("Right now it will carry your player’s address. A .btc name makes it yours at a glance."), I.push(
          my("I have a name in Leather or Xverse", "Connect that wallet and link your player to it", () => i.go("have"), i.busy),
          my("I want to get a name", "Where to get one, and how to put it on your player", () => i.go("get"), i.busy),
          Cn("al-primary", "Claim with my address", () => i.claim("none"), i.busy)
        )) : (x("Could not check for a .btc name just now.", "ppp-warn"), I.push(Cn("al-primary", "Check again", i.refresh, i.busy), Cn("al-link", "Claim with my address only", () => i.claim("none"), i.busy))), I.push(Ut("p", "al-hint", "What is on the plaque cannot be changed afterwards.")), I.push(Cn("al-link", "Later", i.later));
      else if (u === "have")
        i.main ? !i.linked && i.canLink ? (x(`Link this player to ${i.main}. Your plays and likes are then credited to that wallet’s name. One signature in your wallet: nothing is spent.`), I.push(Cn("al-primary", "Link my player", i.link, i.busy))) : i.linked ? y ? (x(`Found it: ${y}. It goes on your plaque beside your player’s address.`), I.push(Cn("al-primary", `Claim with ${y}`, () => i.claim("auto"), i.busy))) : (x(i.name === null ? `${i.main} has no primary .btc name yet. Set one in your wallet, then check again.` : "Could not check for the name just now.", i.name === null ? "" : "ppp-warn"), I.push(Cn("al-primary", "Check again", i.refresh, i.busy))) : (x(`Linking is not open for ${i.main} right now. You can send a name to your player instead.`, "ppp-warn"), I.push(Cn("al-primary", "Show me how", () => i.go("get"), i.busy))) : (x("Connect the Leather or Xverse wallet that holds your .btc name."), I.push(Cn("al-primary", "Connect my wallet", i.connect, i.busy))), I.push(Cn("al-link", "Back", () => i.go("name")));
      else if (u === "get") {
        const T = Ut("ol", "aw-steps"), A = Ut("li");
        A.append("Get a name at BNS One. You need a Stacks wallet (Leather or Xverse) with a little STX. ");
        const k = Ut("a", "", "Open BNS One ↗");
        k.href = "https://bns.one", k.target = "_blank", k.rel = "noopener", A.append(k);
        const _ = Ut("li");
        _.append("Then come back and choose “I have a name in Leather or Xverse”. Or send the name to your player’s own address:", Ut("span", "ppp-addr-full", i.player), i.copyAddress());
        const G = Ut("li", "", "Check again, and your name shows on the preview before you claim.");
        T.append(A, _, G), f.append(T), I.push(Cn("al-primary", "I have my name: check again", () => {
          i.refresh(), i.go("name");
        }, i.busy), Cn("al-link", "Back", () => i.go("name")));
      } else if (u === "making") {
        if (x("It is being written to Xtrata with your plaque on it. About a minute: keep this page open and it carries on by itself."), i.claimLink) {
          const T = Ut("p", "al-hint"), A = Ut("a", "", "See the claim on-chain ↗");
          A.href = i.claimLink, A.target = "_blank", A.rel = "noopener", T.append(A), f.append(T);
        }
      } else if (x(`${g} record ${wC(i.number)}${i.inscription !== void 0 ? ` · Xtrata inscription #${i.inscription}` : ""}. In your player now, and yours for good.`), I.push(Cn("al-primary", "See it in my player", i.done)), i.inscription !== void 0) {
        const T = Ut("a", "al-link", "Open it full screen ↗");
        T.href = `/i/${i.inscription}`, T.target = "_blank", T.rel = "noopener", I.push(T);
      }
      if (i.status.length) {
        const T = Ut("div", "al-status");
        T.setAttribute("role", "status"), T.append(...i.status), f.append(T);
      }
      i.asking ? f.append(Ut("p", "al-hint al-hint--ask", "Continue in the box below.")) : f.append(...I);
      const P = Ut("div", "al-body al-body--welcome");
      P.append(f), e.hidden = !1, e.replaceChildren(c, P);
    }
  };
}
const M1 = "xtrata.xyz/music/release", xC = "Release music on Xtrata Music; no spending permission", SC = (e) => ({
  domain: _r({ name: Et(M1), version: Et("1"), "chain-id": Mn(1) }),
  message: _r({ purpose: Et(xC), artist: Et(e.artist), release: Et(e.hash), issued: Mn(e.issued) })
}), vC = "Set the price of my release on Xtrata Music; no spending permission", AC = 100000n, EC = 1000000000n, kC = (e) => e === 0n || e >= AC && e <= EC, $C = (e) => ({
  domain: _r({ name: Et(M1), version: Et("1"), "chain-id": Mn(1) }),
  message: _r({ purpose: Et(vC), artist: Et(e.artist), release: Et(e.release), price: Mn(BigInt(e.price)), issued: Mn(e.issued) })
}), Qi = (e) => {
  const t = BigInt(e), n = t / 1000000n, r = (t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return r ? `${n}.${r}` : `${n}`;
}, IC = (e) => {
  const t = /^\s*(\d{1,6})(?:\.(\d{1,6}))?\s*$/.exec(e);
  return t ? BigInt(t[1]) * 1000000n + BigInt((t[2] ?? "").padEnd(6, "0") || "0") : null;
}, me = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Ln = (e, t, n = "") => {
  const r = me("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, pl = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), by = (e) => {
  const t = Qr(e).length;
  return `${t} ${t === 1 ? "song" : "songs"}`;
};
function gl(e, t, n = "", r = "") {
  const s = me("span", "", "ppp-rel-art" + (e ? "" : " is-blank") + (r ? " " + r : "")), o = e || n;
  if (o) {
    const i = document.createElement("img");
    i.src = o, i.alt = "", i.decoding = "async", s.append(i);
  }
  return e || s.append(me("span", t)), s;
}
const Ed = (e) => !!e && Hf(e.id) && typeof e.title == "string" && Array.isArray(e.tracks) && e.tracks.length > 0 && typeof e.artist == "string";
function LC(e) {
  let t = null, n = { copies: !1, sales: !1 }, r = !1, s = "", o = "";
  const i = (() => {
    try {
      const V = new URLSearchParams(location.search).get("release");
      return Hf(V) ? V : null;
    } catch {
      return null;
    }
  })();
  let a = i ? { id: i } : null;
  const c = (V) => "xtrata.radio.releases.shelf.v1:" + V;
  let d = null, f = !1, u = -1 / 0;
  const g = (V, D, te) => {
    const re = Array.isArray(D) ? D.filter(Ed).map((ue) => ({ ...ue, hidden: !!ue.hidden })) : [];
    d = { for: V, albums: re, fresh: te }, te && e.store.set(c(V), JSON.stringify(re));
  }, y = (V) => {
    try {
      g(V, JSON.parse(e.store.get(c(V)) || "[]"), !1);
    } catch {
      g(V, [], !1);
    }
  }, S = () => {
    const V = e.player().address;
    return V && (d == null ? void 0 : d.for) === V ? d.albums : [];
  };
  async function x(V, D = "") {
    const te = e.player();
    if (!te.address || !te.unlocked)
      return o = "Unlock your player first.", e.changed(), !1;
    if (f) return !1;
    f = !0, o = "", e.changed();
    try {
      const re = await e.signShelf(V, D), ue = await e.json("/radio/release/shelf", pl(re));
      return g(te.address, ue == null ? void 0 : ue.albums, !0), P(ue == null ? void 0 : ue.pay) ? A(te.address, ue.pay) : V === "add" && A(te.address, null, D), !0;
    } catch (re) {
      return V !== "list" && (o = re.message || "That did not work. Try again."), !1;
    } finally {
      f = !1, e.changed();
    }
  }
  const I = (V) => "xtrata.radio.releases.orders.v1:" + V, P = (V) => !!V && /^[0-9a-f]{16}$/.test(V.order) && Hf(V.release) && typeof V.to == "string" && /^\d{1,12}$/.test(V.amount) && typeof V.memo == "string", T = (V) => {
    if (!V) return {};
    try {
      const D = JSON.parse(e.store.get(I(V)) || "{}");
      return D && typeof D == "object" ? Object.fromEntries(Object.entries(D).filter(([, te]) => P(te))) : {};
    } catch {
      return {};
    }
  };
  function A(V, D, te = (D == null ? void 0 : D.release) ?? "") {
    var ue;
    const re = T(V);
    D ? re[D.release] = { ...((ue = re[D.release]) == null ? void 0 : ue.order) === D.order ? re[D.release] : {}, ...D } : delete re[te], e.store.set(I(V), Object.keys(re).length ? JSON.stringify(re) : null);
  }
  const k = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Map();
  async function G(V, D, te = !1) {
    var re;
    if (!k.has(D.order)) {
      k.add(D.order), _.set(D.order, e.now()), te && (o = "", e.changed());
      try {
        const ue = await e.json("/radio/release/paid", pl({ order: D.order, ...D.txid ? { txid: D.txid } : {} }));
        (ue == null ? void 0 : ue.status) === "paid" ? (A(V, null, D.release), ((re = a == null ? void 0 : a.view) == null ? void 0 : re.id) === D.release && (a.view = { ...a.view, added: a.view.added + 1 }), o = "", k.delete(D.order), (d == null ? void 0 : d.for) === V && (d.fresh = !1), e.player().unlocked && await x("list")) : (P(ue) && A(V, { ...D, ...ue }), te && (ue == null ? void 0 : ue.status) === "pending" && (o = "No payment found yet. If you have just paid, give it a minute and check again."));
      } catch (ue) {
        /did not go through|does not pay this order/.test(ue.message || "") && A(V, { ...D, txid: void 0, status: "pending" }), (te || D.txid) && (o = ue.message || "The payment could not be checked right now. Nothing is lost.");
      } finally {
        k.delete(D.order), e.changed();
      }
    }
  }
  async function J(V, D, te) {
    if (!s) {
      s = "Approve the payment in your wallet…", o = "", e.changed();
      try {
        const re = await e.pay(V, te.to, BigInt(te.amount), te.memo), ue = { ...te, txid: re || void 0, status: "confirming" };
        A(D, ue), s = "", G(D, ue);
      } catch (re) {
        o = /cancel/i.test(re.message || "") ? "Payment cancelled. Nothing was sent." : re.message || "Not paid. Nothing was sent.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  async function q(V) {
    const D = e.player();
    if (!await x("add", V.id) || !D.address) return;
    const te = T(D.address)[V.id], re = e.main();
    te && re && await J(re, D.address, te);
  }
  function j() {
    if (r || (r = !0, e.json("/radio/release/config").then((D) => {
      t = (D == null ? void 0 : D.enabled) === !0, n = { copies: t && (D == null ? void 0 : D.copies) === !0, sales: t && (D == null ? void 0 : D.sales) === !0 };
    }, () => {
      t = !1, r = !1;
    }).finally(e.changed)), !t) return;
    if (a && !a.view && !a.error) {
      const D = a;
      D.error = "", e.json("/radio/release/view?id=" + D.id).then(
        (te) => {
          Ed(te) ? (D.view = te, delete D.error) : D.error = "This release could not be read.";
        },
        (te) => {
          D.error = te.message || "This release could not be opened right now.";
        }
      ).finally(e.changed);
    }
    const V = e.player();
    if (V.address) {
      (d == null ? void 0 : d.for) !== V.address && y(V.address), V.unlocked && !(d != null && d.fresh) && !f && e.now() - u > 6e4 && (u = e.now(), x("list"));
      for (const D of Object.values(T(V.address)))
        if ((D.txid || D.status === "confirming") && !k.has(D.order) && e.now() - (_.get(D.order) ?? -1 / 0) > 2e4) {
          const te = V.address;
          G(te, D).then(() => {
            setTimeout(() => e.changed(), 20500);
          });
        }
    }
  }
  const m = () => t ? S().filter((V) => !V.hidden) : [];
  function L(V, D) {
    const te = me("ol", "", "ppp-rel-songs");
    return V.forEach((re, ue) => {
      const St = me("li");
      St.append(gl(e.art.song(re.id, !0) || "", String(ue + 1), D), me("span", re.title)), te.append(St);
    }), te;
  }
  function M() {
    if (!t || !a || a.dismissed) return [];
    if (!a.view) return a.error ? [me("p", `♫ ${a.error}`, "ppp-warn")] : [me("p", "♫ Opening this release…", "ppp-mute")];
    const V = a.view, D = me("div", "", "ppp-release-in"), te = me("p", "", "ppp-release-in__h"), re = BigInt(/^\d{1,12}$/.test(V.price ?? "") ? V.price : "0");
    te.append(me("b", V.title), me("span", `${V.subtitle || e.who(V.artist)} · ${by(V)}${re > 0n ? ` · ${Qi(re)} STX` : ""}`));
    const ue = Qr(V), St = e.art.cover(V.cover) || (V.cover ? "" : ue[0] && e.art.song(ue[0].id, !0) || ""), je = me("div", "", "ppp-rel-top");
    je.append(gl(St, "💿", "", "is-cover"), te), D.append(je, L(ue.map((Ie) => ({ id: Ie.id, title: Ie.title || `#${Ie.id}` })), e.art.cover(V.cover))), D.append(me("p", `Released by ${e.who(V.artist)}. ${V.added === 1 ? "1 player has" : `${V.added.toLocaleString()} players have`} added it.`, "ppp-mute"));
    const Re = e.player(), kt = S().find((Ie) => Ie.id === V.id), Ve = me("div", "", "ppp-award__row");
    if (kt)
      D.append(me("p", "In your player ✓ It stays there until you hide or remove it.", "ppp-ok")), Ve.append(Ln("Play it", () => e.open(V), "primary"));
    else if (!Re.address) D.append(me("p", "Make your player first (above), then add this album to it. It plays with your own plays, and every play pays the artist.", "ppp-mute"));
    else if (!Re.unlocked) D.append(me("p", "Unlock your player to add this album to it.", "ppp-mute"));
    else if (re > 0n) {
      const Ie = T(Re.address)[V.id], We = e.main(), Ke = `${Qi((Ie == null ? void 0 : Ie.amount) ?? re)} STX`;
      if (Ie != null && Ie.txid || (Ie == null ? void 0 : Ie.status) === "confirming") {
        D.append(me("p", "Payment sent ✓ Waiting for it to confirm (a few minutes). The album appears in your player by itself.", "ppp-ok"));
        const Ze = Ln("Check now", () => void G(Re.address, Ie, !0));
        Ze.disabled = k.has(Ie.order), Ve.append(Ze);
      } else if (D.append(me("p", `This album costs ${Ke}. You pay ${e.who(V.artist)} directly: Xtrata takes nothing, never holds the money and cannot refund it. Once paid it is in your player for good, and it plays with your own plays.`, "ppp-mute")), !n.sales && !Ie) D.append(me("p", "Buying is paused right now.", "ppp-warn"));
      else if (Ie) {
        if (We) {
          const Qn = Ln(`Pay ${Ke} from my wallet`, () => void J(We, Re.address, Ie), "primary");
          Qn.disabled = !!s, Ve.append(Qn);
        } else
          D.append(me("p", "Connect a Stacks wallet to pay here. Or pay from any wallet, exactly like this:", "ppp-mute")), Ve.append(Ln("Connect Stacks wallet", Wh, "primary"));
        const Ze = me("div", "", "ppp-rel-pay"), Xt = (Qn, ar, Ft) => {
          const Sn = me("p");
          return Sn.append(me("span", Qn), me("code", ar), $r(`order-${Ft}:${Ie.order}`, "Copy", () => ar, "tiny", e.changed)), Sn;
        };
        Ze.append(Xt("Send", Qi(Ie.amount) + " STX", "amount"), Xt("To", Ie.to, "to"), Xt("Memo", Ie.memo, "memo")), D.append(Ze, me("p", "The memo is what ties the payment to your player. Without it the album cannot be added.", "ppp-mute"));
        const xn = Ln("I have paid: check", () => void G(Re.address, Ie, !0));
        xn.disabled = k.has(Ie.order), Ve.append(xn);
      } else {
        const Ze = Ln(`Buy · ${Ke}`, () => void q(V), "primary");
        Ze.disabled = f || !!s, Ve.append(Ze);
      }
    } else {
      D.append(me("p", "Add it and it stays in your player. It plays with your own plays, and every play pays the artist.", "ppp-mute"));
      const Ie = Ln("Add to my player", () => {
        x("add", V.id).then((We) => {
          We && (a != null && a.view) && (a.view = { ...a.view, added: a.view.added + 1 });
        });
      }, "primary");
      Ie.disabled = f, Ve.append(Ie);
    }
    return Ve.append(Ln("Not now", () => {
      a && (a.dismissed = !0), e.changed();
    }, "quiet")), D.append(Ve), s && D.append(me("p", s, "ppp-cyan")), o && D.append(me("p", o, "ppp-warn")), [D];
  }
  let N = !1;
  function Z() {
    const V = t ? S() : [];
    if (!V.length) return null;
    const D = me("details", "", "ppp-release-manage");
    D.open = N, D.ontoggle = () => {
      N = D.open;
    };
    const te = V.filter((ue) => ue.hidden).length;
    D.append(me("summary", `Albums I added (${V.length}${te ? `, ${te} hidden` : ""})`));
    const re = e.player().unlocked;
    re || D.append(me("p", "Unlock your player to hide or remove an album.", "ppp-mute"));
    for (const ue of V) {
      const St = me("div", "", "ppp-release-row" + (ue.hidden ? " is-hidden" : "")), je = me("span", "", "ppp-release-row__t");
      je.append(me("b", ue.title), me("span", `${ue.subtitle || e.who(ue.artist)}${ue.hidden ? " · hidden" : ""}`));
      const Re = Ln(ue.hidden ? "Show" : "Hide", () => void x(ue.hidden ? "show" : "hide", ue.id), "tiny"), kt = Ln("Remove", () => void x("remove", ue.id), "tiny");
      Re.disabled = kt.disabled = !re || f, St.append(je, Re, kt), D.append(St);
    }
    return D.append(me("p", "Hide keeps an album but out of sight. Remove takes it off your player; you can add it again from its link.", "ppp-mute")), o && !a && D.append(me("p", o, "ppp-warn")), D;
  }
  let z = null, fe = [], ie = null;
  const Ge = me("input");
  Ge.maxLength = 60, Ge.placeholder = "Title of the single, EP or album", Ge.setAttribute("aria-label", "Release title");
  const B = me("input");
  B.maxLength = 80, B.placeholder = "Artist name shown under the title", B.setAttribute("aria-label", "Artist name");
  const R = me("input");
  R.inputMode = "numeric", R.placeholder = "Cover: an inscription number (optional; the first song’s artwork if left empty)", R.setAttribute("aria-label", "Cover inscription number");
  const ae = me("input");
  ae.inputMode = "decimal", ae.placeholder = "Price in STX, e.g. 2 (0 makes it free)", ae.setAttribute("aria-label", "Price in STX");
  let be = null;
  const Oe = (V, D, te = "") => {
    be = (be == null ? void 0 : be.id) === V && be.what === D ? null : { id: V, what: D }, (be == null ? void 0 : be.what) === "price" && (ae.value = te), o = "", e.changed();
  };
  async function Me(V, D) {
    if (s) return;
    const te = IC(ae.value);
    if (te === null || !kC(te)) {
      o = "A price is 0 (free), or 0.1 to 1,000 STX.", e.changed();
      return;
    }
    s = "Sign in your wallet (nothing is spent)…", o = "", e.changed();
    try {
      const re = { artist: V, release: D.id, price: te.toString(), issued: e.now() }, ue = await e.sign(V, $C(re));
      s = "Saving the price…", e.changed(), await e.json("/radio/release/price", pl({ request: re, signature: ue })), o = te > 0n ? `Price set ✓ “${D.title}” now costs ${Qi(te)} STX, paid straight to this wallet.` : `“${D.title}” is free again ✓`, be = null, Ee(V, !0);
    } catch (re) {
      o = re.message || "The price was not changed.";
    } finally {
      s = "", e.changed();
    }
  }
  const zt = (V) => `${location.origin}${location.pathname}?release=${V}`;
  function $e(V) {
    z = { for: V, loading: !0 }, fe = [], e.changed(), e.json("/radio/release/songs?wallet=" + encodeURIComponent(V)).then(
      (D) => {
        const te = Array.isArray(D == null ? void 0 : D.songs) ? D.songs.filter((re) => Number.isSafeInteger(re == null ? void 0 : re.id) && typeof re.title == "string") : null;
        z = te ? { for: V, songs: te, more: !!D.more } : { for: V, error: "Your songs could not be read right now." };
      },
      (D) => {
        z = { for: V, error: D.message || "Your songs could not be read right now." };
      }
    ).finally(e.changed);
  }
  function Ee(V, D = !1) {
    !D && (ie == null ? void 0 : ie.for) === V && e.now() - ie.at < 6e4 || (ie = { for: V, list: (ie == null ? void 0 : ie.for) === V ? ie.list : [], at: e.now() }, e.json("/radio/release/by?artist=" + encodeURIComponent(V)).then((te) => {
      Array.isArray(te == null ? void 0 : te.releases) && (ie = { for: V, list: te.releases.filter(Ed), at: e.now() });
    }, () => {
    }).finally(e.changed));
  }
  async function Be(V) {
    if (!s) {
      s = "Checking your release…", o = "", e.changed();
      try {
        const D = R.value.trim().replace(/^#/, ""), te = L1({ title: Ge.value.trim(), subtitle: B.value.trim(), tracks: [...fe], cover: D ? Number(D) : null });
        s = "Sign in your wallet (nothing is spent)…", e.changed();
        const re = { artist: V, hash: C1(te), issued: e.now() }, ue = await e.sign(V, SC(re));
        s = "Releasing…", e.changed();
        const St = await e.json("/radio/release/create", pl({ definition: te, request: re, signature: ue }));
        o = `${St.existing ? "Already released" : "Released"} ✓ “${St.title}”. Its link is below.`, fe = [], Ge.value = "", R.value = "", e.audition.stop(), Ee(V, !0);
      } catch (D) {
        o = D.message || "Not released.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  const Nn = () => {
    queueMicrotask(() => e.audition.stop());
  }, Hn = /* @__PURE__ */ new Set();
  function yt(V) {
    const D = fe.map((Ze) => V.find((Xt) => Xt.id === Ze)).filter((Ze) => !!Ze), te = R.value.trim().replace(/^#/, ""), re = /^\d{1,9}$/.test(te) ? Number(te) : null, ue = e.art.cover(re), St = D[0] ? e.art.song(D[0].id, !0) : null, je = me("div", "", "ppp-release-preview");
    je.append(me("p", "How it will look", "ppp-featured__h"));
    const Re = me("p", "", "ppp-release-in__h"), kt = me("b", Ge.value.trim() || "Untitled"), Ve = me("span", `${B.value.trim() || e.who(e.main())} · ${D.length} ${D.length === 1 ? "song" : "songs"}`);
    Re.append(kt, Ve);
    const Ie = me("div", "", "ppp-rel-top");
    Ie.append(gl(re ? ue : St || "", "💿", "", "is-cover"), Re), je.append(Ie, L(D.map((Ze) => ({ id: Ze.id, title: Ze.title })), ue));
    const We = D.filter((Ze) => e.art.song(Ze.id, !0) === null).length, Ke = [];
    re && !ue && Ke.push(`Looking for an image in #${re}… If none appears, that inscription is not a picture.`), We && Ke.push(`Finding artwork for ${We} ${We === 1 ? "song" : "songs"}…`), !We && D.some((Ze) => e.art.song(Ze.id, !1) === "") && Ke.push(`A numbered square is a song with no artwork of its own${ue ? ": it shows the cover, dimmed" : ""}.`);
    for (const Ze of Ke) je.append(me("p", Ze, "ppp-mute"));
    return Ge.oninput = () => {
      kt.textContent = Ge.value.trim() || "Untitled";
    }, B.oninput = () => {
      Ve.textContent = `${B.value.trim() || e.who(e.main())} · ${D.length} ${D.length === 1 ? "song" : "songs"}`;
    }, R.onchange = () => e.changed(), je;
  }
  function En() {
    var te;
    const V = e.main();
    if (!t || !V)
      return z && (z = null, fe = [], Nn()), null;
    const D = [me("p", "Put your own songs out as a single, an EP or an album. Listeners add it to their player, and every play pays you. Nothing to pay, and no money passes through Xtrata.", "ppp-mute")];
    if (z && z.for !== V && (z = null, fe = [], Hn.clear(), Nn()), !z) D.push(Ln("Show the songs in my wallet", () => $e(V), "primary"));
    else if (z.loading) D.push(me("p", "Reading your wallet…", "ppp-cyan"));
    else if (z.error) D.push(me("p", z.error, "ppp-warn"), Ln("Try again", () => $e(V)));
    else if (!z.songs.length) D.push(me("p", "No songs found in this wallet. A release is made by the wallet that holds its song masters.", "ppp-mute"));
    else {
      D.push(me("p", "Tap your songs in the order they should play. Tap one again to take it out.", "ppp-cyan"));
      const re = me("div", "", "ppp-release-songs");
      for (const je of z.songs) {
        const Re = fe.indexOf(je.id), kt = me("div", "", "ppp-release-song" + (Re >= 0 ? " is-on" : "")), Ve = e.audition.state(je.id);
        Ve !== "idle" && Hn.add(je.id);
        const Ie = Ln(Ve === "playing" ? "❚❚" : Ve === "loading" ? "…" : "▶", () => e.audition.toggle(je.id), "ppp-release-hear" + (Ve === "playing" ? " is-on" : ""));
        Ie.setAttribute("aria-label", Ve === "playing" ? `Stop ${je.title}` : `Listen to ${je.title}`), Ie.title = Ve === "error" ? "This song could not be played just now" : Ve === "playing" ? "Stop" : "Listen (free: it is your own song)";
        const We = e.art.song(je.id, Re >= 0 || Hn.has(je.id)), Ke = Ln("", () => {
          fe = Re >= 0 ? fe.filter((Ze) => Ze !== je.id) : [...fe, je.id], e.changed();
        }, "ppp-release-pick");
        Ke.setAttribute("aria-pressed", String(Re >= 0)), Ke.append(me("i", Re >= 0 ? String(Re + 1) : "+"), me("b", je.title), me("span", Ve === "error" ? "could not play" : `${je.artist ? je.artist + " · " : ""}#${je.id}`, Ve === "error" ? "ppp-warn" : "")), kt.append(Ie, gl(We || "", We === "" ? "♪" : "", ""), Ke), re.append(kt);
      }
      D.push(re), z.more && D.push(me("p", "This wallet holds a lot: only the first few hundred inscriptions were looked through.", "ppp-mute")), !B.value && fe.length && (B.value = ((te = z.songs.find((je) => je.id === fe[0])) == null ? void 0 : te.artist) || "");
      const ue = fe.length === 0 ? "release" : fe.length === 1 ? "single" : fe.length <= 6 ? "EP" : "album", St = Ln(fe.length ? `Sign and release this ${ue} · ${fe.length} ${fe.length === 1 ? "song" : "songs"}` : "Pick at least one song", () => void Be(V), "primary");
      St.disabled = !fe.length || !!s, D.push(Ge, B, R), fe.length && D.push(yt(z.songs)), D.push(St);
    }
    if (s && D.push(me("p", s, "ppp-cyan")), o && !a && D.push(me("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), Ee(V), (ie == null ? void 0 : ie.for) === V && ie.list.length) {
      D.push(me("p", "Your releases", "ppp-featured__h"));
      for (const re of ie.list) {
        const ue = me("div", "", "ppp-release-row"), St = me("span", "", "ppp-release-row__t"), je = BigInt(/^\d{1,12}$/.test(re.price ?? "") ? re.price : "0"), Re = je > 0n ? ` · ${Qi(je)} STX · ${(re.sold ?? 0).toLocaleString()} sold` : n.sales ? " · free" : "";
        if (St.append(me("b", re.title), me("span", `${by(re)} · added by ${re.added.toLocaleString()} ${re.added === 1 ? "player" : "players"}${Re}`)), ue.append(St, $r("release-link:" + re.id, "Copy link", () => zt(re.id), "tiny", e.changed)), n.sales) {
          const Ve = Ln("Price", () => Oe(re.id, "price", je > 0n ? Qi(je) : ""), "tiny");
          Ve.setAttribute("aria-expanded", String((be == null ? void 0 : be.id) === re.id && be.what === "price")), ue.append(Ve);
        }
        if (n.copies && e.copies) {
          const Ve = Ln("Send copies", () => Oe(re.id, "copies"), "tiny");
          Ve.setAttribute("aria-expanded", String((be == null ? void 0 : be.id) === re.id && be.what === "copies")), ue.append(Ve);
        }
        if (D.push(ue), (be == null ? void 0 : be.id) !== re.id) continue;
        const kt = me("div", "", "ppp-release-way");
        if (be.what === "price" && n.sales) {
          const Ve = Ln("Sign this price", () => void Me(V, re), "primary");
          Ve.disabled = !!s, kt.append(
            me("p", "Put a price on this release. Each listener then pays you that price once to add it, straight to this wallet. Xtrata takes nothing, never holds the money and cannot refund a sale: a refund is between you and the buyer. Players that already have it keep it.", "ppp-mute"),
            ae,
            Ve
          );
        } else be.what === "copies" && n.copies && e.copies && kt.append(...e.copies(V, { id: re.id, title: re.title }));
        kt.childNodes.length && D.push(kt);
      }
    }
    return D;
  }
  return { sync: j, albums: m, banner: M, manage: Z, fold: En, wantsArt: () => t === !0 && (!!(a != null && a.view) && !a.dismissed || !!(z != null && z.songs) && !!e.main()), enabled: () => t === !0 };
}
const kd = "xtrata.radio.replace.v1", Dn = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Us = (e, t, n = "") => {
  const r = Dn("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, xy = (e) => (Number(e) / 1e6).toLocaleString("en-GB", { maximumFractionDigits: 6 });
function CC(e) {
  let n = (() => {
    try {
      const S = JSON.parse(e.store.get(kd) || "null");
      return S && typeof S.old == "string" ? S : null;
    } catch {
      return null;
    }
  })();
  const r = (S) => {
    n = S, e.store.set(kd, S ? JSON.stringify(S) : null), e.changed();
  };
  let s = null, o = !1, i = "", a = !1;
  function c(S) {
    o || (s == null ? void 0 : s.for) === S && (s.n !== null || Date.now() - s.at < 3e4) || (o = !0, e.json("/radio/gift/shelf?root=" + encodeURIComponent(S) + "&limit=1").then(
      (x) => {
        s = { for: S, n: Number.isSafeInteger(x == null ? void 0 : x.total) ? x.total : null, at: Date.now() };
      },
      () => {
        s = { for: S, n: null, at: Date.now() };
      }
    ).finally(() => {
      o = !1, e.changed();
    }));
  }
  const d = () => !!n, f = () => !!(n != null && n.removed);
  function u(S) {
    S.listening && (i = "", r({ old: S.listening }));
  }
  const g = () => {
    i = "", r(null);
  };
  function y(S) {
    var _;
    if (!n) return null;
    n.removed && S.listening === n.old && (n = { old: n.old }, e.store.set(kd, JSON.stringify(n)));
    const x = [], I = (G, J) => x.push(Dn("p", `Replacing your old player · step ${G} of 3 · ${J}`, "ppp-cyan")), P = () => Us("Stop · keep my old player", g, "quiet");
    if (S.listening && S.listening !== n.old) {
      if (!n.removed)
        return g(), null;
      x.push(Dn("p", "Your new player is ready ✓ Your old one is empty and no longer on this device.", "ppp-ok")), S.phrase && !S.backedUp ? x.push(Dn("p", "First, write down your new player’s 24 backup words. They are the only way back in if this passkey is ever lost."), Us("Back up my player · 24 words", e.backup, "primary")) : S.backedUp && x.push(Dn("p", "Its 24 backup words are written down ✓", "ppp-ok"));
      const G = S.passkeyName ? `the one called “${S.passkeyName}”` : "the newest one";
      return x.push(Dn("p", `Your phone still has the old player’s passkey. You can delete it in your phone’s saved passwords (search for “xtrata”) if you like: keep ${G}, which is this new player. Deleting a passkey cannot be undone, so do it only after the backup words are written down, and only if you are sure which is which. Leaving it there does no harm.`, "ppp-mute")), x.push(Us("Done", g, "quiet")), x;
    }
    if (!S.listening || n.removed)
      return n.removed ? (I(3, "claim your new player"), x.push(Dn("p", "Old player removed from this device ✓ Now claim your free player: it is made with a new passkey and comes with 24 backup words.", "ppp-ok")), x.push(Us("Hide this", g, "quiet")), x) : null;
    if (c(n.old), S.step === "locked" || S.step === "intro")
      return I(1, "empty it"), x.push(Dn("p", "Unlock your old player so it can be emptied."), Us("Unlock my old player", e.unlock, "primary"), P()), x;
    const T = e.keepBoth(S), A = (G) => (I(1, "empty it"), x.push(Dn("p", G, "ppp-warn")), T && x.push(Us("Keep both players instead", () => {
      g(), T();
    }, "primary")), x.push(P()), x);
    if (S.slot !== 0) return A("An album is open. Go back to your own player first.");
    if ((s == null ? void 0 : s.for) !== n.old)
      return I(1, "empty it"), x.push(Dn("p", "Checking what this player has…", "ppp-mute"), P()), x;
    if (s.n === null) return A("Could not check whether this player has albums of its own, so it will not be removed. Try again shortly.");
    if (s.n > 0) return A(`This player has ${s.n === 1 ? "an album" : `${s.n} albums`} of its own. Replacing it would leave ${s.n === 1 ? "it" : "them"} behind, so it stays.`);
    if (((_ = S.award) == null ? void 0 : _.state) === "claimed" && S.award.holds !== !1) return A("This player holds a Music Hero record. Send the record to another address first, or keep both players.");
    if (S.depositPending || S.entries.some((G) => ["prepared", "signed", "unknown", "pending"].includes(String(G.status))))
      return I(1, "empty it"), x.push(Dn("p", "Something is still on its way in or out of this player. This carries on by itself once it has settled.", "ppp-mute"), P()), x;
    if (S.balance === void 0)
      return I(1, "empty it"), x.push(Dn("p", "Checking what it holds…", "ppp-mute"), P()), x;
    if (S.balance > e.dust(S))
      return I(1, "empty it"), x.push(Dn("p", `It holds ${xy(S.balance)} STX. Send it back${S.returnTo ? ` to ${e.who(S.returnTo)}` : ""} first: nothing may be left in a player you are about to remove.`)), S.returnTo || S.gift ? x.push(Us("Send everything back", e.returnAll, "primary")) : x.push(Dn("p", "There is nowhere set to send it. Connect a Stacks wallet and link it to this player, then come back here.", "ppp-warn"), Us("Connect Stacks wallet", Wh, "primary")), x.push(P()), x;
    I(2, "remove it from this device"), x.push(Dn("p", S.balance > 0n ? `Empty ✓ (the ${xy(S.balance)} STX left is less than the network fee to move it).` : "Empty ✓", "ppp-ok")), x.push(Dn("p", "What stays behind with the old player: its likes, its play history and any progress toward a Music Hero award. Your new player starts fresh.", "ppp-mute"));
    const k = Us(a ? "Check the box below…" : "Remove my old player", () => {
      a || (a = !0, i = "", e.changed(), e.forget().then(() => {
        r({ old: n.old, removed: !0 });
      }, (G) => {
        i = /cancel/i.test((G == null ? void 0 : G.message) || "") ? "" : (G == null ? void 0 : G.message) || "It was not removed.";
      }).finally(() => {
        a = !1, e.changed();
      }));
    }, "primary");
    return k.disabled = a || !!S.busy, x.push(k, P()), i && x.push(Dn("p", i, "ppp-warn")), x;
  }
  return { active: d, claiming: f, start: u, stop: g, lines: y };
}
const Sy = (e) => {
  if (e.step === "off" || e.step === "elsewhere" || e.step === "not-invited" || e.step === "unsupported") return;
  const t = e.root ?? e.listening;
  return t && /^S[PM][0-9A-Z]{20,60}$/.test(t) ? t : void 0;
}, TC = (e) => e.length > 12 ? `${e.slice(0, 6)}…${e.slice(-4)}` : e, BC = (e, t = 16) => {
  const n = [...e];
  if (n.length <= t) return e;
  const r = Math.min(7, Math.max(4, Math.floor((t - 1) / 2)));
  return n.slice(0, t - 1 - r).join("") + "…" + n.slice(-r).join("");
}, Pt = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, _C = 5 * 6e4, MC = (e) => e <= 1 ? "Single" : e <= 5 ? "EP" : "Album", NC = (e) => {
  if (!/^\d{1,18}$/.test(e)) return "Price unavailable";
  const t = BigInt(e);
  if (t === 0n) return "Free";
  const n = t / 1000000n, r = (t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return `${n}${r ? "." + r : ""} STX`;
}, qa = (e, t, n = t + "s") => `${e.toLocaleString()} ${e === 1 ? t : n}`;
function HC(e, t) {
  let n, r = null, s = null, o = !1, i = !1, a = !1, c = null, d = -1 / 0, f = !1, u;
  mc(() => {
    r != null && r.length && I();
  });
  const g = (T) => {
    T !== u && (u = T, window.dispatchEvent(new CustomEvent("xtrata:radio-masters", { detail: { has: T } })));
  };
  async function y(T) {
    var G, J, q;
    if (f) return;
    f = !0;
    const [A, k, _] = await Promise.allSettled([
      t.json(`/radio/release/songs?wallet=${encodeURIComponent(T)}`),
      t.json(`/radio/release/by?artist=${encodeURIComponent(T)}`),
      c ? Promise.resolve(null) : t.json("/radio/counts?range=all&chainLikes=0")
    ]);
    if (f = !1, T === n) {
      if (d = t.now(), A.status === "fulfilled" && Array.isArray((G = A.value) == null ? void 0 : G.songs) ? (r = A.value.songs.filter((j) => Number.isSafeInteger(j == null ? void 0 : j.id) && typeof (j == null ? void 0 : j.title) == "string").map((j) => ({ id: j.id, title: j.title, artist: typeof j.artist == "string" ? j.artist : "" })), o = !1) : o = !0, k.status === "fulfilled" && Array.isArray((J = k.value) == null ? void 0 : J.releases) ? (s = k.value.releases, i = !1) : i = !0, _.status === "fulfilled" && _.value) {
        const j = /* @__PURE__ */ new Map();
        for (const m of Array.isArray((q = _.value) == null ? void 0 : q.tracks) ? _.value.tracks : []) {
          const L = Number(m == null ? void 0 : m.id);
          Number.isSafeInteger(L) && j.set(L, { plays: Number.isFinite(m == null ? void 0 : m.paid_plays) ? m.paid_plays : null, likes: Number.isFinite(m == null ? void 0 : m.onchain_likes) ? m.onchain_likes : null });
        }
        c = j, a = !1;
      } else _.status === "rejected" && (a = !0);
      t.changed();
    }
  }
  function S(T) {
    const A = Pt("li", "mst-song"), k = Pt("button", "mst-play");
    k.type = "button", k.setAttribute("aria-label", `Play ${T.title}`), k.onclick = () => t.play(T.id);
    const _ = Pt("span", "mst-art"), G = La(String(T.id));
    if (G) {
      const m = document.createElement("img");
      m.src = G, m.alt = "", m.decoding = "async", _.append(m);
    }
    const J = Pt("span", "mst-txt");
    J.append(Pt("b", "", T.title), Pt("small", "", [T.artist, `#${T.id}`].filter(Boolean).join(" · ")));
    const q = c == null ? void 0 : c.get(T.id), j = Pt("span", "mst-stats");
    return c && q ? (j.append(Pt("span", "", q.plays === null ? "▶ –" : `▶ ${q.plays.toLocaleString()}`), Pt("span", "", q.likes === null ? "♥ –" : `♥ ${q.likes.toLocaleString()}`)), j.title = `${q.plays === null ? "Paid plays unavailable" : qa(q.plays, "paid play")} · ${q.likes === null ? "likes unavailable" : qa(q.likes, "like")}`) : (a || c) && j.append(Pt("span", "mst-mute", "Plays unavailable")), k.append(_, J, j), A.append(k), A;
  }
  function x(T) {
    var m;
    const A = Pt("li", "mst-rel"), k = Pt("span", "mst-art"), _ = T.cover ?? ((m = T.tracks[0]) == null ? void 0 : m.id), G = _ ? La(String(_)) : "";
    if (G) {
      const L = document.createElement("img");
      L.src = G, L.alt = "", L.decoding = "async", k.append(L);
    }
    const J = Pt("span", "mst-txt"), q = T.tracks.length;
    J.append(Pt("b", "", T.title), Pt("small", "", `${MC(q)} · ${qa(q, "song")}`));
    const j = Pt("span", "mst-facts");
    return j.append(Pt("span", "mst-price", NC(T.price))), T.price !== "0" && j.append(Pt("span", "", `${qa(T.sold, "sold", "sold")}`)), j.append(Pt("span", "", `In ${qa(T.added, "player")}`)), A.append(k, J, j), A;
  }
  function I() {
    const T = [];
    if (T.push(Pt("p", "mst-lead", "You hold the master of these songs. Every play of them, by anyone on Xtrata, pays this player.")), o && !r) {
      const A = Pt("button", "mst-again", "Try again");
      A.type = "button", A.onclick = () => {
        d = -1 / 0, t.changed();
      };
      const k = Pt("p", "mst-warn", "Your masters could not be read just now. ");
      k.append(A), T.push(k);
    } else if (r) {
      const A = Pt("ol", "mst-songs");
      for (const k of r) A.append(S(k));
      T.push(Pt("h3", "mst-h", `Your masters · ${r.length.toLocaleString()}`), A);
    }
    if (T.push(Pt("h3", "mst-h", "Your releases")), i && !s) T.push(Pt("p", "mst-warn", "Your releases could not be read just now."));
    else if (s && s.length) {
      const A = Pt("ol", "mst-rels");
      for (const k of s) A.append(x(k));
      T.push(A);
    } else s && T.push(Pt("p", "mst-mute", "None yet. Soon you will turn your masters into singles, EPs and albums here, as numbered editions with a price, for the Xtrata record shop."));
    e.replaceChildren(...T);
  }
  function P(T) {
    if (T !== n && (n = T, r = null, s = null, o = i = !1, d = -1 / 0, e.replaceChildren()), !T) {
      g(!1);
      return;
    }
    !f && t.now() - d > _C && y(T), g(!!(r != null && r.length)), r != null && r.length && I();
  }
  return { render: P };
}
const PC = [
  ["Instagram", /Instagram/],
  ["Threads", /Barcelona/],
  ["Messenger", /Messenger|FB_IAB\/MESSENGER/i],
  ["Facebook", /FBAN|FBAV|FB_IAB|FBIOS|FB4A/],
  ["X", /Twitter/],
  ["TikTok", /BytedanceWebview|musical_ly|TikTok|aweme|Trill/],
  ["LinkedIn", /LinkedInApp/],
  ["Snapchat", /Snapchat/],
  ["Telegram", /Telegram/],
  ["WhatsApp", /WhatsApp/],
  ["LINE", /\bLine\//],
  ["WeChat", /MicroMessenger/],
  ["Discord", /Discord/],
  ["the Google app", /\bGSA\//]
];
function UC(e) {
  for (const [t, n] of PC) if (n.test(e)) return t;
  return null;
}
const N1 = (e) => /iP(hone|ad|od)/.test(e) || /Macintosh/.test(e) && /Mobile\//.test(e), H1 = (e) => /Android/.test(e);
function OC(e, t) {
  const n = new URL(e);
  return n.protocol !== "https:" ? null : N1(t) ? "x-safari-" + n.href : H1(t) ? `intent://${n.host}${n.pathname}${n.search}${n.hash}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(n.href)};end` : null;
}
const DC = (e) => N1(e) ? "Safari" : H1(e) ? "Chrome" : "your browser", ea = "Xtrata Music player", FC = /* @__PURE__ */ new Set(["fund", "over", "ready", "link", "wrong-wallet"]);
function vy(e, t = (n) => n) {
  var o, i, a;
  if (e.mainConnected ?? !!e.main) return [];
  if (e.step === "off" || e.step === "elsewhere") return [];
  if (e.gate && (e.gate.enabled === !1 || e.gate.here === !1)) return [];
  if (e.step === "unsupported")
    return ((o = e.gate) == null ? void 0 : o.passkeyOnly) || e.linked || ((i = e.others) == null ? void 0 : i.length) ? [{ action: null, label: ea, detail: "This browser can't use one. Open the page in Safari or Chrome.", disabled: !0 }] : [];
  const r = [], s = [...new Set([e.standIn, e.linked, ...e.others ?? []].filter((c) => !!c))];
  for (const c of s) {
    const d = e.standIn === c && FC.has(e.step);
    r.push({
      action: "linked",
      main: c,
      label: `${ea} · ${t(c)}`,
      detail: d ? "Open on this device." : `Face ID or your fingerprint. Plays and likes count for ${t(c)}.`
    });
  }
  if ((a = e.gate) != null && a.passkeyOnly && e.solo)
    switch (e.step) {
      case "intro":
        r.push({ action: "create", label: ea, detail: "Make one with Face ID or your fingerprint. Nothing to install." });
        break;
      case "locked":
        r.push({ action: "unlock", label: ea, detail: "Open the one on this device with Face ID or your fingerprint." });
        break;
      case "loading":
        r.push({ action: "show", label: ea, detail: "Face ID or your fingerprint. Nothing to install." });
        break;
      case "connect":
      case "not-invited":
        break;
      default:
        r.push({ action: "show", label: ea, detail: "Open on this device." });
    }
  return r;
}
const $d = "xtrata.radio.novice", P1 = "xtrata.radio.novice.previewed.v1", Ay = 6 * 6e4;
function jC(e, t) {
  let n = null;
  try {
    const r = new URLSearchParams(e).get("novice");
    if (r === "1" || r === "preview")
      t.set($d, r), n = r;
    else {
      if (r === "0")
        return t.set($d, null), { on: !1, preview: !1 };
      n = t.get($d);
    }
  } catch {
    n = null;
  }
  return { on: n === "1" || n === "preview", preview: n === "preview" };
}
const RC = /\b(?:STX|wallets?|address(?:es)?|seed(?: phrase)?|sign(?:s|ed|ing|ature|atures)?)\b/i, Ey = (e) => RC.test(e ?? ""), zC = {
  "Start listening · no wallet needed": "Start listening",
  "Claim my gift · no wallet needed": "Open my gift",
  "I already have a listening wallet": "I’ve listened here before",
  "Use a different listening wallet": "Use a different passkey"
}, VC = {
  connect: "MAKE YOUR PLAYER TO LISTEN",
  setup: "MAKE YOUR PLAYER TO LISTEN",
  checking: "CHECKING YOUR PLAYER",
  unavailable: "XTRATA MUSIC IS UNAVAILABLE HERE",
  locked: "UNLOCK TO LISTEN",
  link: "FINISH SETUP TO LISTEN",
  over: "TOO MUCH IN YOUR PLAYER — SEE THIS DEVICE",
  arriving: "YOUR PLAYS ARE ARRIVING",
  out: "OUT OF PLAYS — ADD MORE TO KEEP LISTENING",
  off: "SWITCH PLAYS ON TO LISTEN",
  tab: "PLAYING IN ANOTHER TAB"
}, GC = (e, t) => VC[e] ?? t;
function KC(e, t) {
  switch (e) {
    case "fund":
      return t.arriving ? [] : [
        t.played ? "Out of plays." : "No plays yet.",
        "Tap “Add plays” to top up, or open an album someone shares with you."
      ];
    case "over":
      return ["Your player is holding more than it should, so plays are paused. Open “This device” below to send the extra back."];
    default:
      return [];
  }
}
const XC = "Make your player once, with Face ID or your fingerprint, and the music starts.", YC = "Checking your player…", Of = () => ({ album: null, phase: "idle", track: null, since: 0, heard: 0 });
function U1(e) {
  try {
    const t = JSON.parse(e.get(P1) || "[]");
    return Array.isArray(t) ? t.filter((n) => typeof n == "string").slice(-50) : [];
  } catch {
    return [];
  }
}
function qC(e, t) {
  const n = U1(e).filter((r) => r !== t);
  n.push(t), e.set(P1, JSON.stringify(n.slice(-50)));
}
function Id(e, t) {
  switch (t.kind) {
    case "offer":
      return e.album === t.album && e.phase !== "idle" ? e : { ...Of(), album: t.album, phase: t.already ? "done" : "open" };
    case "withdraw":
      return e.phase === "idle" ? e : Of();
    case "now":
      return e.phase === "open" && t.playing && t.track ? { ...e, phase: "playing", track: t.track, since: t.at } : e.phase === "playing" && t.track && t.track !== e.track ? { ...e, phase: "done" } : e.phase === "playing" && t.at - e.since > Ay ? { ...e, phase: "done" } : e;
    case "listened":
      return e.phase !== "playing" ? e : e.heard >= 1 ? { ...e, phase: "done" } : { ...e, heard: e.heard + 1 };
    case "tick":
      return e.phase === "playing" && t.at - e.since > Ay ? { ...e, phase: "done" } : e;
  }
}
const yl = (e) => e.phase === "open" || e.phase === "playing";
function WC(e = {}) {
  return [
    { id: "stx", label: "STX", blurb: "Send STX straight to your player.", unit: "microSTX", settles: "direct", on: !0 },
    { id: "card", label: "Card", blurb: "Pay by card or Apple Pay.", unit: "pence", settles: "converted", on: e.card === !0 },
    { id: "sbtc", label: "Bitcoin", blurb: "Pay with sBTC.", unit: "sats", settles: "converted", on: e.sbtc === !0 }
  ];
}
const ZC = [100, 250, 500, 1e3], JC = (e, t = ns) => BigInt(e) * Zn(t);
function QC(e, t = ns, n = 0n) {
  const r = js - e - n;
  return r > 0n ? Number(r / Zn(t)) : 0;
}
function eT(e, t = ns, n = 0n) {
  const r = e === void 0 ? 0 : QC(e, t, n);
  return ZC.map((s) => ({ plays: s, stx: JC(s, t), fits: e !== void 0 && s <= r }));
}
const tT = {
  microSTX: (e) => `${e / 1000000n}.${(e % 1000000n).toString().padStart(6, "0").replace(/0+$/, "").padEnd(2, "0")} STX`,
  sats: (e) => `${e.toLocaleString("en-GB")} sats`,
  pence: (e) => `£${e / 100n}.${(e % 100n).toString().padStart(2, "0")}`
}, nT = (e) => tT[e.unit](e.amount), nn = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, $l = (e, t, n) => `${e.toLocaleString()} ${e === 1 ? t : n}`;
function rT(e) {
  if (!e || e.plays < 1) return "";
  const t = [`paid for ${$l(e.plays, "play", "plays")}${e.artists > 0 ? ` to ${$l(e.artists, "artist", "artists")}` : ""}`];
  return e.likes > 0 && t.push(`saved ${$l(e.likes, "like", "likes")}`), `So far your player has ${t.join(" and ")}, all on the public record.`;
}
function sT(e) {
  let t = null, n = 0, r = "stx";
  const s = (i) => {
    var c;
    if (i.some((d) => d.plays === n && d.fits)) return;
    const a = i.filter((d) => d.fits);
    n = ((c = a.find((d) => {
      var f;
      return d.plays === ((f = i[1]) == null ? void 0 : f.plays);
    }) ?? a.at(-1)) == null ? void 0 : c.plays) ?? 0;
  };
  function o() {
    var y;
    if (!t) return;
    const i = e.input();
    if (!i) {
      t.close();
      return;
    }
    const a = eT(i.balance, i.fee, i.incoming);
    s(a);
    const c = WC(i.switches);
    (y = c.find((S) => S.id === r)) != null && y.on || (r = "stx");
    const d = [], f = nn("h2", "ppp-connect__title", "Add plays");
    f.id = "ppp-restock-title", d.push(f), d.push(nn("p", "ppp-restock__left", i.playsLeft === null ? "Checking your player…" : i.playsLeft === 0 ? "Your player is out of plays." : `Your player has ${$l(i.playsLeft, "play", "plays")} left.`));
    const u = rT(i.done);
    if (u && d.push(nn("p", "ppp-restock__done", u)), i.arriving)
      d.push(nn("p", "ppp-restock__wait", "Plays are already on their way to your player. They start by themselves when they land, so there is nothing to add right now."));
    else if (i.balance === void 0)
      d.push(nn("p", "ppp-restock__wait", "Your player’s balance is unavailable right now, so nothing can be worked out. Try again in a moment."));
    else if (!a.some((S) => S.fits))
      d.push(nn("p", "ppp-restock__wait", "Your player is full: it holds as many plays as one player can. Come back when you have used some."));
    else {
      const S = nn("div", "ppp-restock__packs");
      S.setAttribute("role", "group"), S.setAttribute("aria-label", "How many plays");
      for (const P of a) {
        const T = nn("button", "ppp-restock__pack" + (P.plays === n ? " is-on" : ""));
        T.type = "button", T.disabled = !P.fits, T.setAttribute("aria-pressed", String(P.plays === n)), T.append(nn("b", "", P.plays.toLocaleString()), nn("span", "", "plays")), T.onclick = () => {
          n = P.plays, o();
        }, S.append(T);
      }
      d.push(S);
      const x = nn("div", "ppp-restock__ways");
      x.setAttribute("role", "group"), x.setAttribute("aria-label", "How to pay");
      for (const P of c) {
        const T = nn("button", "ppp-restock__way" + (P.id === r ? " is-on" : ""));
        T.type = "button", T.disabled = !P.on, T.setAttribute("aria-pressed", String(P.id === r)), T.append(nn("b", "", P.label), nn("span", "", P.on ? P.blurb : "Soon")), T.onclick = () => {
          r = P.id, o();
        }, x.append(T);
      }
      d.push(x);
      const I = a.find((P) => P.plays === n);
      if (I && r === "stx") {
        const P = nn("div", "ppp-restock__pay"), T = nT({ unit: "microSTX", amount: I.stx }), A = nn("p", "ppp-restock__amount");
        A.append("Send ", nn("b", "", T), " to your player:"), P.append(A, nn("p", "ppp-addr-full ppp-restock__addr", i.address));
        const k = nn("div", "ppp-restock__row");
        k.append(e.copyButton("restock-address", "Copy address", () => i.address, "primary"), e.copyButton("restock-amount", "Copy amount", () => Xr(I.stx), "")), P.append(k), P.append(nn("p", "ppp-restock__note", `From any Stacks wallet or an exchange, on the Stacks network. A different amount is fine: ${i.backedUp ? "your player is backed up, though larger amounts are safer in your main wallet" : "your player holds up to 1 STX"}. The plays appear here by themselves, usually within a few minutes, so you can close this.`)), d.push(P);
      }
    }
    d.push(nn("p", "ppp-restock__why", "Every play pays whoever owns the song, directly. Nobody sits in between, and anyone can check it."));
    const g = nn("button", "quiet ppp-connect__cancel", "Close");
    g.type = "button", g.onclick = () => t == null ? void 0 : t.close(), d.push(g), t.replaceChildren(...d);
  }
  return {
    isOpen: () => !!t,
    open() {
      if (t || !e.input()) return;
      t = nn("dialog", "ppp-connect ppp-restock"), t.setAttribute("aria-labelledby", "ppp-restock-title");
      const i = t;
      i.addEventListener("close", () => {
        i.remove(), t === i && (t = null);
      }), i.addEventListener("click", (a) => {
        a.target === i && i.close();
      }), document.body.appendChild(i), o(), typeof i.showModal == "function" ? i.showModal() : i.setAttribute("open", "");
    },
    /** The page redrew (a balance changed, plays landed): keep the sheet in step. */
    refresh: o,
    close() {
      t == null || t.close();
    }
  };
}
const Yr = (e) => e.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().trim(), oT = (e) => !e || /^(?:Inscription )?#\d+$/.test(e.trim());
function iT(e, t) {
  const n = /* @__PURE__ */ new Set(), r = [];
  for (const s of Array.isArray(e) ? e : []) {
    const o = Number(s == null ? void 0 : s.id);
    if (!Number.isSafeInteger(o) || o < 0 || n.has(o)) continue;
    n.add(o);
    const i = t(o, { title: typeof s.title == "string" ? s.title : void 0, artist: typeof s.artist == "string" ? s.artist : void 0 });
    r.push({ id: o, title: oT(i.title) ? `#${o}` : i.title.trim(), artist: (i.artist || "").trim() });
  }
  return r.sort((s, o) => s.id - o.id);
}
function aT(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n.artist) continue;
    const r = Yr(n.artist), s = t.get(r);
    s ? s.songs++ : t.set(r, { name: n.artist, songs: 1 });
  }
  return [...t.values()].sort((n, r) => r.songs - n.songs || n.name.localeCompare(r.name));
}
function cT(e, t, n = "", r = 60) {
  const s = Yr(t).split(/\s+/).filter(Boolean), o = Yr(n);
  if (!s.length && !o) return { songs: [], total: 0 };
  const i = [];
  for (const a of e) {
    const c = Yr(a.artist), d = Yr(a.title), f = String(a.id);
    if (o && c !== o) continue;
    let u = 0, g = !0;
    for (const y of s) {
      const S = y.replace(/^#/, "");
      if (d.includes(y)) u += d.startsWith(y) ? 0 : 1;
      else if (/^\d+$/.test(S) && f === S) u += 0;
      else if (c.includes(y)) u += 2;
      else if (/^\d+$/.test(S) && f.startsWith(S)) u += 3;
      else {
        g = !1;
        break;
      }
    }
    g && i.push({ s: a, rank: u });
  }
  return i.sort((a, c) => a.rank - c.rank || a.s.id - c.s.id), { songs: i.slice(0, r).map((a) => a.s), total: i.length };
}
const Sr = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, ky = 12, lT = 14, $y = (e) => [...e.trim()].length <= lT;
function uT(e, t) {
  let n = null, r = "idle", s = "", o = "", i = !1;
  const a = Sr("input", "find-q");
  a.type = "search", a.placeholder = "Search songs, artists or #", a.setAttribute("aria-label", "Search all music"), a.autocomplete = "off";
  const c = Sr("div", "hint"), d = Sr("div", "find-artists" + (t.grid ? " find-artists--grid" : "")), f = Sr("ol", "likesList find-list");
  c.setAttribute("role", "status");
  const u = Sr("div", "likesTools");
  u.append(a), t.artistsMount ? (e.replaceChildren(u, c, f), t.artistsMount.replaceChildren(d)) : e.replaceChildren(u, c, d, f), a.oninput = () => {
    s = a.value, y();
  };
  function g() {
    r === "loading" || r === "ready" || (r = "loading", y(), t.load().then((S) => {
      n = S, r = "ready", y();
    }, () => {
      r = "failed", y();
    }));
  }
  function y() {
    const S = t.locked();
    if (a.disabled = S, S) {
      if (c.textContent = "An album is open and plays only its own songs. Go back to My player to find other music.", t.leaveAlbum) {
        const k = Sr("button", "find-back", "Back to My player");
        k.type = "button", k.onclick = () => t.leaveAlbum(), c.append(" ", k);
      }
      d.replaceChildren(), f.replaceChildren();
      return;
    }
    if (r === "idle") {
      c.textContent = "";
      return;
    }
    if (r === "loading") {
      c.textContent = "Loading the catalogue…";
      return;
    }
    if (r === "failed" || !n) {
      c.textContent = "The catalogue is unavailable right now. ";
      const k = Sr("button", "", "Try again");
      k.type = "button", k.onclick = () => {
        r = "idle", g();
      }, c.append(k), d.replaceChildren(), f.replaceChildren();
      return;
    }
    const x = aT(n), I = (k, _, G, J = "", q = "") => {
      const j = Sr("button", "find-chip" + (q ? " " + q : "") + (_ ? " is-on" : ""), k);
      return j.type = "button", j.setAttribute("aria-pressed", String(_)), J && (j.title = J), j.onclick = G, j;
    }, P = (k, _, G = "") => I(_, Yr(k.name) === Yr(o), () => {
      var J;
      o = Yr(k.name) === Yr(o) ? "" : k.name, y(), o && t.artistsMount && ((J = e.scrollIntoView) == null || J.call(e, { block: "start", behavior: "smooth" }));
    }, `Show ${k.name}’s ${k.songs === 1 ? "song" : `${k.songs} songs`}`, G);
    if (t.grid) {
      const k = x.filter((J) => $y(J.name)), _ = x.filter((J) => !$y(J.name)), G = i ? _ : _.filter((J) => Yr(J.name) === Yr(o));
      d.replaceChildren(
        ...k.map((J) => P(J, J.name)),
        ..._.length ? [I(i ? "Fewer artists" : `${_.length} more ${_.length === 1 ? "artist" : "artists"}`, !1, () => {
          i = !i, y();
        }, "", "find-more")] : [],
        ...G.map((J) => P(J, `${J.name} · ${J.songs}`, "find-chip--long"))
      );
    } else {
      const k = i ? x : x.slice(0, ky);
      d.replaceChildren(
        ...k.map((_) => P(_, `${_.name} · ${_.songs}`)),
        ...x.length > ky ? [I(i ? "Fewer artists" : `All ${x.length} artists`, !1, () => {
          i = !i, y();
        })] : []
      );
    }
    const T = cT(n, s, o), A = t.current();
    f.replaceChildren(...T.songs.map((k) => {
      var J, q;
      const _ = Sr("li", "lrow" + (k.id === A ? " now" : "")), G = Sr("button", "lt", k.title);
      if (G.type = "button", G.title = `Play “${k.title}”${k.artist ? ` by ${k.artist}` : ""}`, G.onclick = () => t.play(k.id), (J = t.explicit) != null && J.call(t, k.id)) {
        const j = Sr("span", "exp", "E");
        j.title = "Explicit lyrics: only plays when you choose it", G.append(" ", j);
      }
      if ((q = t.liked) != null && q.call(t, k.id)) {
        const j = Sr("span", "find-liked", "♥");
        j.title = "You like this song", j.setAttribute("role", "img"), j.setAttribute("aria-label", "Liked"), _.append(G, j);
      } else _.append(G);
      return _.append(Sr("span", "find-by", `${k.artist ? k.artist + " · " : ""}#${k.id}`)), _;
    })), c.textContent = !s.trim() && !o ? `${n.length.toLocaleString()} songs by ${x.length.toLocaleString()} artists. Search, or pick an artist.` : T.total === 0 ? "Nothing matches. Try fewer words, or pick an artist." : T.total > T.songs.length ? `Showing ${T.songs.length} of ${T.total.toLocaleString()}. Type more to narrow it down.` : `${T.total} ${T.total === 1 ? "song" : "songs"}${o ? ` by ${o}` : ""}. Tap one to play it.`;
  }
  return { load: g, refresh: y };
}
function dT(e) {
  return /(CriOS|FxiOS|EdgiOS|OPiOS)\//.test(e) || /iP(hone|ad|od)/.test(e) ? !0 : /AppleWebKit\//.test(e) && /Safari\//.test(e) && !/(Chrome|Chromium|Edg|OPR|Firefox)\//.test(e);
}
const Iy = (e, t, n) => b1(S1(new TextEncoder().encode(`xtrata-music-hero:${e}:${t}:${n}`))).slice(0, 8), fT = 317, hT = (e) => typeof e == "number" && Number.isSafeInteger(e) && e >= 1 && e <= 999999999, pT = 15 * 6e4, gT = (e) => /iPhone|iPad|iPod/.test(e.userAgent) || /Macintosh/.test(e.userAgent) && e.maxTouchPoints > 1;
function Ld(e, t) {
  return e.standalone ? null : t ? "prompt" : gT(e) ? "ios" : null;
}
const aa = {
  label: "Add to Home Screen",
  title: "Add it to your Home Screen",
  body: "Your phone only lets you do this from its own menu. It takes a few taps:",
  close: "Got it"
};
function yT(e) {
  var n;
  return /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/.test(e) ? "other" : Number(((n = /Version\/(\d+)/.exec(e)) == null ? void 0 : n[1]) ?? 0) >= 26 ? "safari-dots" : "safari";
}
function wT(e) {
  return e === "safari-dots" ? { steps: ["Tap ••• at the bottom right of your screen", "Tap Share", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom-right" } : e === "safari" ? { steps: ["Tap the Share button at the bottom of your screen (a square with an arrow)", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom" } : { steps: ["Tap the Share button beside the address bar (a square with an arrow)", "Tap “Add to Home Screen”", "Tap Add"], where: "top-right" };
}
const vr = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, mT = (e) => {
  const t = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  t.setAttribute("viewBox", "0 0 26 26"), t.setAttribute("aria-hidden", "true");
  const n = document.createElementNS("http://www.w3.org/2000/svg", "path");
  return n.setAttribute("d", e), t.append(n), t;
};
function bT(e, t, n = "safari") {
  const r = wT(n), s = vr("div", "a2hs-sheet a2hs-sheet--" + r.where);
  s.setAttribute("role", "dialog"), s.setAttribute("aria-modal", "true"), s.setAttribute("aria-label", aa.title);
  const o = vr("div", "a2hs-card"), i = vr("div", "a2hs-head"), a = vr("img", "a2hs-icon");
  a.src = e, a.alt = "";
  const c = vr("div");
  c.append(vr("h2", "", aa.title), vr("p", "", aa.body)), i.append(a, c);
  const d = vr("ol", "a2hs-steps");
  r.steps.forEach((g, y) => {
    const S = vr("li");
    S.append(vr("i", "", String(y + 1)), vr("span", "", g)), d.append(S);
  });
  const f = vr("div", "a2hs-arrow");
  f.setAttribute("aria-hidden", "true"), f.append(mT(r.where === "top-right" ? "M13 22V5M6 12l7-7 7 7" : "M13 4v17M6 14l7 7 7-7"));
  const u = vr("button", "a2hs-close", aa.close);
  return u.type = "button", u.onclick = t, o.append(i, d, u), s.append(o, f), s.onclick = (g) => {
    g.target === s && t();
  }, s;
}
function xT(e) {
  let t = null, n = null, r = !1;
  const s = () => {
    n == null || n.remove(), n = null, e.button.focus();
  }, o = () => {
    const i = r ? null : Ld(e.env(), !!t);
    e.button.hidden = !i, e.button.dataset.kind = i ?? "";
  };
  return e.button.setAttribute("aria-label", aa.label), e.button.title = aa.label, e.button.onclick = () => {
    var a;
    const i = Ld(e.env(), !!t);
    if (i === "prompt" && t) {
      const c = t;
      t = null;
      try {
        c.prompt();
      } catch {
      }
      o();
      return;
    }
    i === "ios" && !n && (n = bT(e.icon, s, yT(e.env().userAgent)), e.mount.append(n), (a = n.querySelector(".a2hs-close")) == null || a.focus());
  }, e.target.addEventListener("beforeinstallprompt", (i) => {
    i.preventDefault(), t = i, o();
  }), e.target.addEventListener("appinstalled", () => {
    r = !0, t = null, s(), o();
  }), o(), { sync: o, kind: () => r ? null : Ld(e.env(), !!t) };
}
const Ly = document.getElementById("ppp");
Ly && ST(Ly);
function ST(e) {
  var op;
  const t = document.documentElement.dataset.radioPaidOnly === "true", n = document.getElementById("paidRadioStatus"), r = l2(), s = (l) => e.querySelector(l), o = s(".ppp-frame");
  let i = null;
  const a = async (l, p) => {
    const w = await fetch(l, { cache: "no-store", ...p, signal: AbortSignal.timeout(15e3) }), h = await w.json().catch(() => ({}));
    if (!w.ok) throw new Error((h == null ? void 0 : h.error) || `Request failed (${w.status}).`);
    return h;
  }, c = MI({
    now: Date.now,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    config: (l) => a("/radio/listening-wallet/config?main=" + encodeURIComponent(l || "")),
    links: async (l) => (await a("/radio/listening-wallet/link?main=" + encodeURIComponent(l))).links ?? [],
    mainOf: async (l) => {
      var w;
      const p = (await a("/radio/listening-wallet/link?listening=" + encodeURIComponent(l))).links;
      return ((w = p == null ? void 0 : p.find((h) => h.listening === l)) == null ? void 0 : w.main) ?? null;
    },
    saveLink: async (l) => {
      await a("/radio/listening-wallet/link", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(l) });
    },
    bridge: async (l) => {
      i = document.createElement("iframe"), i.title = "Xtrata listening wallet", i.setAttribute("allow", `publickey-credentials-get ${l}; publickey-credentials-create ${l}`), i.referrerPolicy = "no-referrer";
      const p = new Promise((se, Se) => {
        i.addEventListener("load", () => se(), { once: !0 }), setTimeout(() => Se(new Error("The listening wallet did not load.")), 15e3);
      });
      i.src = l + "/", o.replaceChildren(i), await p;
      const w = new e2({ walletOrigin: l, frame: i, timeoutMs: 30 * 6e4 }), h = /* @__PURE__ */ new Set(["listening.unlock", "listening.link", "listening.prove", "listening.backup", "listening.signAward", "listening.approveSession", "listening.prepareReturn"]), F = (se, Se) => h.has(se) ? w.request(se, Se) : Promise.race([
        w.request(se, Se),
        new Promise((ge, Je) => setTimeout(() => Je(new Error("The listening wallet is not answering.")), 1e4))
      ]);
      return await F("listening.status"), { request: F };
    },
    chain: {
      verify: J$,
      balance: eI,
      account: Q$,
      owner: tI,
      broadcast: nI,
      transaction: rI,
      confirmedNonce: async (l) => {
        const p = await Ro(`/v2/accounts/${l}?proof=0`);
        if (!Number.isSafeInteger(p == null ? void 0 : p.nonce) || p.nonce < 0) throw new Error("Malformed account data.");
        return BigInt(p.nonce);
      }
    },
    signWithMain: (l, p) => hd({ ...p, network: "mainnet", stxAddress: l }),
    deposit: (l, p, w) => new Promise((h, F) => Pg({
      recipient: p,
      amount: w.toString(),
      memo: "Xtrata listening wallet",
      stxAddress: l,
      network: new Cd(),
      appDetails: { name: "Xtrata Radio · pay-per-play", icon: "/favicon.svg" },
      onFinish: (se) => h(se.txId || ""),
      onCancel: () => F(new Error("Deposit cancelled. Nothing was sent.")),
      onError: F
    })),
    validate: sI,
    tabLock: (l) => new Promise((p) => {
      const w = navigator.locks;
      if (!(w != null && w.request)) {
        p(!0);
        return;
      }
      w.request("xtrata-ppp:" + l, { ifAvailable: !0 }, async (h) => {
        p(!!h), h && await new Promise(() => {
        });
      });
    }),
    store: {
      get: (l) => {
        try {
          return localStorage.getItem(l);
        } catch {
          return null;
        }
      },
      set: (l, p) => {
        try {
          localStorage.setItem(l, p);
        } catch {
        }
      }
    },
    changed: () => Xe(c.snapshot()),
    // A gifted wallet returns to whoever paid for the gift (the gift record), else to its first funder.
    funder: (l) => {
      var p, w;
      return S.funder(l, () => EI(l, Ro), !!((w = (p = c.snapshot().gate) == null ? void 0 : p.gifts) != null && w.enabled));
    },
    // Was this wallet gifted, and with which album? A failed request throws: it is never read as "not a gift".
    giftInfo: async (l) => {
      const p = await a("/radio/gift/for?wallet=" + encodeURIComponent(l)), w = p == null ? void 0 : p.gift;
      if (!w) return null;
      if (typeof w.returnTo != "string" || typeof w.treasury != "string") throw new Error("Unreadable gift record.");
      return {
        returnTo: w.returnTo,
        from: typeof w.from == "string" ? w.from : null,
        source: String(w.source ?? ""),
        amount: String(w.amount ?? "0"),
        treasury: w.treasury,
        state: w.state === "sending" ? "sending" : "arrived",
        player: w.player ?? null,
        ...w.drop === "players" || w.drop === null ? { drop: w.drop } : {}
      };
    },
    // Music Hero awards: a failed request throws (shown as "can't check"), it is never read as "no award" or "no plays".
    awardStatus: async (l) => {
      const p = await a("/radio/awards/status?address=" + encodeURIComponent(l));
      if (typeof (p == null ? void 0 : p.state) != "string") throw new Error("Unreadable award status.");
      return p;
    },
    awardName: async (l) => {
      const p = await a("/radio/awards/name?address=" + encodeURIComponent(l));
      if ((p == null ? void 0 : p.name) !== null && typeof (p == null ? void 0 : p.name) != "string") throw new Error("Unreadable name.");
      return p.name;
    },
    awardNote: async (l, p) => {
      const w = await a("/radio/awards/note", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ address: l, name: p }) });
      if (typeof (w == null ? void 0 : w.record) != "string" || typeof (w == null ? void 0 : w.signature) != "string" || !Number.isSafeInteger(w == null ? void 0 : w.cls) || !Number.isSafeInteger(w == null ? void 0 : w.number) || !Number.isSafeInteger(w == null ? void 0 : w.plays)) throw new Error("Unreadable award note.");
      return { cls: w.cls, number: w.number, plays: w.plays, record: w.record, signature: w.signature, name: typeof w.name == "string" ? w.name : null };
    },
    history: (l, p) => II(l, (w) => Ro(w), p),
    likesChanged: () => {
      var l, p;
      (p = (l = window.XtrataRadio) == null ? void 0 : l.refreshLikes) == null || p.call(l);
    },
    likeState: async (l, p) => {
      const w = await a("/radio/chain-likes?" + new URLSearchParams({ wallet: l, ids: String(p) })), h = Array.isArray(w == null ? void 0 : w.rows) ? w.rows.find((F) => (F == null ? void 0 : F.id) === p) : null;
      if (!h || typeof h.liked != "boolean") throw new Error("Like state unavailable.");
      return { liked: h.liked, by: Array.isArray(h.by) ? h.by.filter((F) => typeof F == "string") : h.liked ? [l] : [] };
    },
    likeSent: (l, p) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-sent", { detail: { song: l, liked: p } })),
    nameOf: (l) => rs(l) ?? void 0,
    likeConfirmed: (l, p) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-confirmed", { detail: { song: l, liked: p } })),
    likeFailed: (l) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-failed", { detail: { song: l } }))
  }), d = (l, p, w, h, F, se) => new Promise((Se, ge) => Pg({
    recipient: h,
    amount: F.toString(),
    memo: se,
    stxAddress: w,
    network: new Cd(),
    appDetails: { name: l, icon: "/favicon.svg" },
    onFinish: (Je) => Se(Je.txId || ""),
    onCancel: () => ge(new Error(p)),
    onError: ge
  })), f = (l) => S.incomingStarter() && l.canAnother && l.hadGift === !1 && !l.main && l.listening && !l.createdHere && !l.brandNew && ["locked", "ready", "fund", "over", "link"].includes(l.step) && !l.busy ? () => void c.create({ quick: !0, another: !0 }) : null, u = (l) => f(l) && l.canForget ? () => {
    g.start(l), Xe(c.snapshot());
  } : null, g = CC({
    json: a,
    unlock: () => void c.unlock(),
    returnAll: () => void c.returnFunds("all"),
    forget: () => c.forget(),
    backup: () => void c.backup(),
    keepBoth: (l) => f(l),
    who: (l) => mt(l),
    changed: () => Xe(c.snapshot()),
    store: {
      get: (l) => {
        try {
          return localStorage.getItem(l);
        } catch {
          return null;
        }
      },
      set: (l, p) => {
        try {
          p === null ? localStorage.removeItem(l) : localStorage.setItem(l, p);
        } catch {
        }
      }
    },
    dust: (l) => {
      var p;
      return BigInt(((p = l.gate) == null ? void 0 : p.limits.returnFee) ?? "3000");
    }
  }), y = () => ({ quick: !!S.incomingStarter(), ...g.claiming() ? { another: !0 } : {} }), S = DL({
    json: a,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    pay: (l, p, w, h) => d("Xtrata Radio · gift", "Gift cancelled. Nothing was sent.", l, p, w, h),
    sign: (l, p) => hd({ ...p, network: "mainnet", stxAddress: l }),
    giftSent: (l, p) => c.giftSent(l, p),
    claiming: (l) => c.giftClaiming(l),
    batchDays: () => {
      var l, p;
      return (p = (l = c.snapshot().gate) == null ? void 0 : l.gifts) == null ? void 0 : p.batchDays;
    },
    claimNew: (l) => f(l),
    replaceOld: (l) => u(l),
    album: { bind: (l) => c.bindAlbum(l), arrived: async (l, p, w, h) => {
      k.invalidate(), await c.albumArriving(l, p, w, h);
    } },
    who: (l) => mt(l),
    changed: () => Xe(c.snapshot()),
    store: {
      get: (l) => {
        try {
          return localStorage.getItem(l);
        } catch {
          return null;
        }
      },
      set: (l, p) => {
        try {
          p === null ? localStorage.removeItem(l) : localStorage.setItem(l, p);
        } catch {
        }
      }
    },
    now: Date.now
  }), x = (l) => {
    Promise.resolve(c.openAlbum(l)).then(() => {
      if (!In()) return;
      const p = c.snapshot();
      window.dispatchEvent(new CustomEvent(p.slot === l && !p.error ? "xtrata:radio-listen" : "xtrata:radio-panel"));
    });
  };
  let I;
  const P = (l) => {
    l !== I && (I = l, window.dispatchEvent(new CustomEvent("xtrata:radio-albums", { detail: { has: l } })));
  }, T = document.getElementById("mastersBox"), A = T ? HC(T, {
    json: a,
    now: Date.now,
    changed: () => Xe(c.snapshot()),
    play: (l) => {
      var p, w;
      (w = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || w.call(p, l), window.dispatchEvent(new CustomEvent("xtrata:radio-listen"));
    }
  }) : null, k = qL({
    json: a,
    open: x,
    store: {
      get: (l) => {
        try {
          return localStorage.getItem(l);
        } catch {
          return null;
        }
      },
      set: (l, p) => {
        try {
          p === null ? localStorage.removeItem(l) : localStorage.setItem(l, p);
        } catch {
        }
      }
    },
    now: Date.now,
    changed: () => Xe(c.snapshot())
  }), _ = {
    get: (l) => {
      try {
        return localStorage.getItem(l);
      } catch {
        return null;
      }
    },
    set: (l, p) => {
      try {
        p === null ? localStorage.removeItem(l) : localStorage.setItem(l, p);
      } catch {
      }
    }
  }, G = jC(location.search, _);
  G.on && (document.documentElement.dataset.novice = G.preview ? "preview" : "1");
  const J = (l) => G.on && l.solo, q = G.on || (() => {
    try {
      return /[?&]albumpage=1\b/.test(location.search) || localStorage.getItem("xtrata.radio.albumpage") === "1";
    } catch {
      return !1;
    }
  })(), j = q ? document.getElementById("album") : null, m = {
    radio: () => window.XtrataRadio ?? null,
    topUp: (l) => void c.topUpAlbum(l),
    openPlayer: () => void c.openAlbum(0)
  }, L = j ? wy(j, m) : null, M = LC({
    json: a,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    sign: (l, p) => hd({ ...p, network: "mainnet", stxAddress: l }),
    signShelf: (l, p) => c.signShelf(l, p),
    pay: (l, p, w, h) => d("Xtrata Music · album", "Payment cancelled. Nothing was sent.", l, p, w, h),
    copies: (l, p) => {
      var w;
      return S.copies(l, p, ((w = c.snapshot().gate) == null ? void 0 : w.radioUrl) ?? null);
    },
    player: () => {
      const l = c.snapshot(), p = l.slot === 0 ? l.listening : l.root;
      return { address: p, unlocked: !!p && ["ready", "fund", "over", "link"].includes(l.step) };
    },
    open: (l) => on(l, !0),
    who: (l) => mt(l),
    art: { song: (l, p) => p && La(String(l)) || hy(String(l)), cover: (l) => kl(l) },
    audition: pC({
      changed: () => Xe(c.snapshot()),
      quiet: () => {
        var p;
        const l = window.XtrataRadio;
        try {
          (p = l == null ? void 0 : l.getState) != null && p.call(l).playing && l.playPause();
        } catch {
        }
      }
    }),
    changed: () => Xe(c.snapshot()),
    store: {
      get: (l) => {
        try {
          return localStorage.getItem(l);
        } catch {
          return null;
        }
      },
      set: (l, p) => {
        try {
          p === null ? localStorage.removeItem(l) : localStorage.setItem(l, p);
        } catch {
        }
      }
    },
    now: () => Date.now()
  }), N = () => {
    const l = new Set(cr.map((p) => p.id));
    return [...cr, ...M.albums().filter((p) => !l.has(p.id))];
  }, Z = j ? bC(j) : null, z = "xtrata.radio.award.later.v1";
  let fe = "ready", ie = !1, Ge = (() => {
    try {
      return Date.now() - Number(localStorage.getItem(z) || 0) < 24 * 36e5;
    } catch {
      return !1;
    }
  })(), B = !1;
  const R = "xtrata.radio.tier.v1";
  let ae = (() => {
    const l = _.get(R);
    return fl(l) ? ci(l) : null;
  })();
  const be = (() => {
    try {
      return new URLSearchParams(location.search).get("mystery") === "1" && sessionStorage.setItem("xtrata.radio.mystery", "1"), sessionStorage.getItem("xtrata.radio.mystery") === "1";
    } catch {
      return !1;
    }
  })();
  function Oe(l) {
    var F;
    if (l.listening && l.slot === 0 && ["fund", "ready", "over"].includes(l.step) && !(l.gift && l.gift.drop === void 0)) {
      let se = null;
      try {
        se = l.gift && !l.gift.player && l.gift.drop === "players" ? _L(BigInt(l.gift.amount)) : null;
      } catch {
        se = null;
      }
      ((F = l.award) == null ? void 0 : F.state) === "claimed" && l.award.holds === !1 && (se = null), ((se == null ? void 0 : se.id) ?? null) !== ((ae == null ? void 0 : ae.id) ?? null) && (ae = se, _.set(R, se ? se.id : null));
    }
    const p = document.documentElement;
    ae ? p.dataset.tier = ae.id : delete p.dataset.tier;
    const w = document.querySelector("#ppp .ppp-head h3");
    if (!w) return;
    let h = w.querySelector(".ppp-tier");
    if (!ae) {
      h == null || h.remove();
      return;
    }
    h || (h = C("span", "", "ppp-tier"), w.append(h)), h.dataset.tier = ae.id, h.textContent = `${ae.mark} ${ae.name.toUpperCase()} PLAYER`, h.title = `A ${ae.name} player from the Xtrata Music giveaway`;
  }
  const Me = (() => {
    var l;
    try {
      return !!((l = window.matchMedia) != null && l.call(window, "(display-mode: standalone)").matches) || navigator.standalone === !0;
    } catch {
      return !1;
    }
  })(), zt = document.getElementById("a2hs");
  zt && xT({
    button: zt,
    icon: "/radio/icons/app-192.png",
    mount: document.body,
    target: window,
    env: () => ({ userAgent: navigator.userAgent, maxTouchPoints: navigator.maxTouchPoints || 0, standalone: Me })
  });
  let $e = G.on ? fT : null, Ee = !1, Be = 0, Nn = "";
  G.on && a("/radio/giveaway/players/intro").then((l) => {
    const p = l && l.song === null ? null : hT(l == null ? void 0 : l.song) ? l.song : $e;
    p !== $e && !Ee && ($e = p, Xe(c.snapshot()));
  }).catch(() => {
  });
  const Hn = (() => {
    try {
      const l = Number(new URLSearchParams(location.search).get("n"));
      Number.isSafeInteger(l) && l >= 1 && l <= 1e5 && sessionStorage.setItem("xtrata.radio.spot", String(l));
      const p = Number(sessionStorage.getItem("xtrata.radio.spot"));
      return Number.isSafeInteger(p) && p >= 1 ? p : null;
    } catch {
      return null;
    }
  })(), yt = (l) => {
    var h, F, se;
    if (!Ee || $e === null) return !1;
    if (Date.now() - Be > pT || l.step === "ready")
      return l.step !== "ready" && (Ee = !1), !1;
    const p = (F = (h = window.XtrataRadio) == null ? void 0 : h.getState) == null ? void 0 : F.call(h), w = Number((se = p == null ? void 0 : p.nowPlaying) == null ? void 0 : se.tokenId);
    return Date.now() - Be < 2e4 && !Number.isSafeInteger(w) ? !0 : w !== $e ? (Ee = !1, !1) : !0;
  };
  function En() {
    const l = window.XtrataRadio;
    if (!($e === null || !(l != null && l.playToken))) {
      Ee = !0, Be = Date.now(), c.holdFirstPlay(), Xe(c.snapshot());
      try {
        l.playToken($e);
      } catch {
        Ee = !1;
      }
    }
  }
  const Dt = () => {
    var h, F;
    if (!Ee || $e === null) return null;
    const l = (F = (h = window.XtrataRadio) == null ? void 0 : h.getState) == null ? void 0 : F.call(h), p = l != null && l.nowPlaying && Number(l.nowPlaying.tokenId) === $e ? l.nowPlaying : null, w = Mu.get($e);
    return { title: (p == null ? void 0 : p.title) || (w == null ? void 0 : w.title) || "", artist: (p == null ? void 0 : p.artist) || (w == null ? void 0 : w.artist) || "", art: `/radio/artwork?id=${$e}`, playing: !!(l != null && l.playing) };
  }, V = G.on && j ? sC(j) : null, D = Date.now();
  let te = !1, re = null, ue = (() => {
    try {
      return sessionStorage.getItem("xtrata.radio.novice.full") === "1";
    } catch {
      return !1;
    }
  })();
  const St = () => {
    ue = !0;
    try {
      sessionStorage.setItem("xtrata.radio.novice.full", "1");
    } catch {
    }
    Xe(c.snapshot());
  }, je = (l, p) => {
    var se;
    if (!V || p || ue) return null;
    if (!l.gate || l.step === "loading" || (te = !0), !te) return Date.now() - D < 1e4 ? "checking" : null;
    if (!J(l) || g.active() && l.step !== "intro") return null;
    if (l.step === "intro" || l.step === "unsupported") return S.incomingStarter() ? "gift" : "new";
    if (l.step === "locked") return "back";
    const h = l.slot === 0 && !((se = l.gift) != null && se.player), F = h && !l.entries.some((Se) => Se.kind === "play");
    return l.step === "fund" && F ? l.depositPending ? "arriving" : "empty" : l.step === "ready" && h && (re === "landed" || re === "arriving" && (F || Ee)) ? "landed" : l.step === "loading" && re !== "checking" ? re : null;
  };
  let Re = !1;
  const kt = (() => {
    try {
      return dT(navigator.userAgent);
    } catch {
      return !1;
    }
  })();
  function Ve(l, p, w = [], h) {
    if (!V) return;
    const F = h !== void 0 ? h : je(l, p);
    if (re = F, delete document.documentElement.dataset.noviceBoot, !F) {
      V.render(null, p);
      return;
    }
    const se = [...w];
    F === "arriving" && l.arrival && se.push(H(l.arrival)), l.step === "unsupported" ? se.push(C("p", "This browser cannot make a player. Open this page in Safari or Chrome.", "ppp-warn")) : l.error && se.push(C("p", l.error, "ppp-warn"));
    const Se = F === "gift" ? S.incomingStarter() : null;
    Se && ($e === null || kt) && !Re && l.step === "intro" && !l.busy && !l.armed && !l.error && !ss && (Re = !0, c.create({ quick: !0, ...g.claiming() ? { another: !0 } : {} })), V.render({
      mode: F,
      status: se,
      asking: !!l.busy || l.armed,
      busy: !!l.busy,
      canStart: (l.step === "intro" || l.step === "locked") && !ss,
      plays: Se ? Se.plays : F === "landed" ? l.playsLeft : null,
      from: (Se == null ? void 0 : Se.from) ?? null,
      tier: ae,
      mystery: be,
      spot: Hn,
      installed: Me,
      intro: Se && $e !== null && !kt && l.step === "intro" ? { ready: !0 } : null,
      now: Dt(),
      albums: F === "landed" ? cr.map((ge) => ({ title: ge.title, by: ge.subtitle, cover: kl(ge.cover), run: () => {
        St(), on(ge, !0);
      } })) : [],
      claimNew: F === "back" ? f(l) : null,
      replaceOld: F === "back" ? u(l) : null,
      start: () => {
        Se && $e !== null && !kt && En(), c.create(y());
      },
      unlock: () => void c.unlock(),
      returning: () => void c.unlock(!0),
      restock: () => Ke(),
      full: () => {
        var Ht, gt, Ye;
        const ge = window.XtrataRadio, Je = F === "landed" && !((gt = (Ht = ge == null ? void 0 : ge.getState) == null ? void 0 : Ht.call(ge)) != null && gt.playing);
        Ee = !1, St(), Je && ((Ye = ge == null ? void 0 : ge.playPause) == null || Ye.call(ge));
      }
    });
  }
  V && setTimeout(() => {
    te || Xe(c.snapshot());
  }, 10100), mc(() => {
    (V != null && V.showing() || document.documentElement.dataset.asking || M.wantsArt()) && Xe(c.snapshot());
  });
  const We = sT({
    input: () => {
      var F, se, Se, ge;
      const l = c.snapshot();
      if (!["fund", "ready", "over"].includes(l.step)) return null;
      const p = l.slot === 0 ? { address: l.listening, balance: l.balance } : { address: l.root, balance: (F = l.likeFunds) == null ? void 0 : F.balance };
      if (!p.address) return null;
      const w = l.slot === 0 ? l.entries : [], h = w.filter((Je) => Je.kind === "play" && Je.status === "confirmed");
      return {
        playsLeft: p.balance === void 0 ? null : pt(p.balance),
        balance: p.balance,
        incoming: 0n,
        fee: BigInt(((se = l.gate) == null ? void 0 : se.limits.playFee) ?? "300"),
        address: p.address,
        switches: ((Se = l.gate) == null ? void 0 : Se.restock) ?? {},
        backedUp: l.backedUp,
        done: h.length ? { plays: h.length, artists: new Set(h.map((Je) => Je.recipient)).size, likes: w.filter((Je) => Je.kind === "like" && Je.status === "confirmed" && Je.liked).length } : null,
        arriving: l.slot === 0 ? l.depositPending : !!((ge = l.likeFunds) != null && ge.pending)
      };
    },
    copyButton: (l, p, w, h) => $r(l, p, w, h, () => {
      Xe(c.snapshot());
    })
  }), Ke = () => {
    if (!c.snapshot().unproven) {
      We.open();
      return;
    }
    c.prove().then((l) => {
      l && We.open();
    });
  }, Ze = document.getElementById("albumList"), Xt = Ze ? wy(Ze, m, { list: !0 }) : null, xn = "xtrata.radio.album.last.v1", Qn = () => {
    try {
      const l = JSON.parse(localStorage.getItem(xn) || "null");
      return l && typeof l.root == "string" && Number.isSafeInteger(l.slot) && l.slot > 0 && l.player && Array.isArray(l.player.tracks) ? l : null;
    } catch {
      return null;
    }
  };
  let ar = "";
  const Ft = (l) => {
    const p = JSON.stringify(l);
    if (p !== ar) {
      ar = p;
      try {
        localStorage.setItem(xn, p);
      } catch {
      }
    }
  };
  let Sn = null;
  window.XtrataRadioLikeHandler = (l) => {
    var w;
    if (!l || !Number.isSafeInteger(l.song) || l.song < 0) return !1;
    (w = c.snapshot().likeFunds) != null && w.album && (De = !0), os();
    const p = Ws(l.song, { title: l.title, artist: l.artist });
    return c.heart({ song: l.song, title: p.title || void 0, artist: p.artist || void 0, likedBy: Array.isArray(l.likedBy) ? l.likedBy : void 0 });
  };
  let Mr;
  window.XtrataRadioListeningIdentity = () => {
    const l = c.snapshot();
    return l.solo && l.step !== "off" && l.step !== "elsewhere" ? l.listening : void 0;
  };
  const Ls = (l) => {
    var w, h;
    const p = window.XtrataRadioListeningIdentity();
    p !== Mr && (Mr = p, (h = (w = window.XtrataRadio) == null ? void 0 : w.refreshLikes) == null || h.call(w));
  };
  let cr = [], mr = 0, kn = !1, Bt = null;
  const jn = (l) => {
    var p, w;
    kn || !((w = (p = l.gate) == null ? void 0 : p.gifts) != null && w.enabled) || Date.now() - mr < 6e4 || (mr = Date.now(), a("/radio/gift/featured").then((h) => {
      cr = (Array.isArray(h == null ? void 0 : h.players) ? h.players : []).filter((F) => F && typeof F.id == "string" && typeof F.title == "string" && Array.isArray(F.tracks) && F.tracks.length > 0).slice(0, 6), kn = !0, cr.length && Xe(c.snapshot());
    }).catch(() => {
    }));
  }, _t = (l) => {
    var p;
    return Bt && l.slot === 0 && !((p = l.gift) != null && p.player) && ["ready", "fund", "loading"].includes(l.step) ? Bt : null;
  }, on = (l, p = !1) => {
    var h, F;
    Bt = l, Xe(c.snapshot());
    const w = l && p ? Qr(l)[0] : null;
    w && ((F = (h = window.XtrataRadio) == null ? void 0 : h.playToken) == null || F.call(h, w.id));
  };
  let Mt = Of(), Cs = null;
  const E = (l) => {
    const p = G.preview && !ss && l.step === "intro" ? S.incomingAlbum() : null;
    return p ? (Mt = Id(Mt, { kind: "offer", album: p.player.id, already: U1(_).includes(p.player.id) }), yl(Mt) ? p.player : null) : (Mt = Id(Mt, { kind: "withdraw" }), null);
  }, U = (l) => {
    const p = Mt.phase;
    Mt = Id(Mt, l), Mt.phase !== p && (Mt.album && (Mt.phase === "playing" || Mt.phase === "done") && qC(_, Mt.album), Xe(c.snapshot()));
  };
  setInterval(() => {
    Mt.phase === "playing" && U({ kind: "tick", at: Date.now() });
  }, 5e3);
  let Y = "", O, ee = !1, oe = !1, Ce;
  const ve = (l, p) => {
    var so, Ns, Ri, hr, Oa, oo, Pe, It, Nt, Gn;
    const w = window.XtrataRadio;
    if (!(w != null && w.setGiftPlayer) || !(w != null && w.setGiftStop)) return;
    const h = p.depositPending && l.step === "fund" && ((so = l.giftStop) == null ? void 0 : so.reason) === "out" ? { reason: "arriving", text: "YOUR PLAYS ARE ARRIVING" } : l.giftStop, F = Cs, se = yt(l), Se = h ? J(l) ? GC(h.reason, h.text) : h.text : null, ge = F || se ? null : Se ?? (t && (!((Ns = l.gate) != null && Ns.here) || l.step === "off") ? "PAID RADIO IS UNAVAILABLE" : null), Je = l.slot === 0 && !((Ri = l.gift) != null && Ri.player) && !l.entries.some((io) => io.kind === "play"), Ht = !!V && !ue && J(l) && (l.step === "intro" || l.step === "unsupported" || l.step === "locked" || l.step === "fund" && Je), gt = (h == null ? void 0 : h.reason) === "arriving" || (h == null ? void 0 : h.reason) === "tab" || Ht, Ye = !!ge && !gt, He = Ye ? null : ge;
    Ye !== Ce && ((hr = w.setSample) == null || hr.call(w, Ye), Ce = Ye), He && He !== O && (w.setGiftStop(He), O = He);
    const ke = l.step === "off" || l.step === "elsewhere" ? null : ((Oa = l.gift) == null ? void 0 : Oa.player) ?? F ?? _t(l) ?? null, Ct = ke ? ke.id + ":" + ke.cover + ":" + ke.tracks.map((io) => io.id).join(",") : "";
    Ct !== Y && (w.setGiftPlayer(ke ? { id: ke.id, title: ke.title, subtitle: ke.subtitle, tracks: Qr(ke).map((io) => io.id), hidden: ((oo = TL(ke)) == null ? void 0 : oo.id) ?? null, cover: ke.cover } : null), Y = Ct), He !== O && (w.setGiftStop(He), O = He);
    const Jt = !se && (h == null ? void 0 : h.reason) === "arriving";
    Jt !== oe && ((Pe = w.setGiftWait) == null || Pe.call(w, Jt), oe = Jt);
    const fr = !!ke && (!!F || !!((It = l.albumLock) != null && It.locked));
    fr !== ee && ((Nt = w.setGiftLock) == null || Nt.call(w, fr), ee = fr), ["locked", "intro", "wrong-wallet", "unsupported", "connect", "not-invited", "off", "elsewhere"].includes(l.step) && ((Gn = w.forgetWallets) == null || Gn.call(w));
  };
  let De = !1;
  const $t = /* @__PURE__ */ new Map(), at = (l) => {
    if (!(l.step === "fund" && !l.depositPending && !!l.gift && !!l.listening && l.balance === 0n && !l.entries.some((h) => h.kind === "play") && (l.brandNew || l.createdHere))) return null;
    let w = $t.get(l.listening);
    return w === void 0 && (w = Date.now(), $t.set(l.listening, w)), Date.now() - w < Jl ? w : null;
  }, wt = (l) => l.step === "fund" && !l.depositPending && !!l.gift && l.balance === 0n && !l.entries.some((p) => p.kind === "play") && !!l.listening && $t.has(l.listening), ht = (l) => l ? l.slice(0, 6) + "…" + l.slice(-4) : "", pt = (l) => {
    const p = c.snapshot().playCost || 350n;
    return l > yn ? Number((l - yn) / p) : 0;
  }, an = (l) => (Number(l) / 1e6).toFixed(l < 1000n ? 6 : 4), pn = (l) => {
    const p = Math.round((Date.now() - l) / 6e4);
    return p < 1 ? "now" : p < 60 ? `${p}m` : p < 1440 ? `${Math.round(p / 60)}h` : `${Math.round(p / 1440)}d`;
  }, Vt = (l) => `https://explorer.hiro.so/txid/${l}?chain=mainnet`, C = (l, p = "", w = "") => {
    const h = document.createElement(l);
    return p && (h.textContent = p), w && (h.className = w), h;
  }, Fe = (l, p, w = "") => {
    const h = C("button", l, w);
    return h.type = "button", h.onclick = p, h;
  }, Yt = (l, p) => {
    const w = C("a", l);
    return w.href = p, w.target = "_blank", w.rel = "noopener", w;
  }, ft = 6, cn = 20;
  let Ts = !1, Nr = !1;
  const Ui = (l) => {
    const p = Math.round((Date.now() - l) / 6e4);
    return p < 1 ? "just now" : p < 60 ? `${p} min ago` : p < 1440 ? `${Math.round(p / 60)} h ago` : `${Math.round(p / 1440)} ${Math.round(p / 1440) === 1 ? "day" : "days"} ago`;
  };
  mc(() => {
    Nr && Xe(c.snapshot());
  });
  let Hr = null, Rn = location.hash === "#give";
  Rn && history.replaceState(null, "", location.pathname + location.search);
  let $n = !1;
  const Ko = yL((l) => gL({ address: l, network: "mainnet" }), () => Xe(c.snapshot())), rs = (l) => Ko.get(l), ss = UC(navigator.userAgent), Ys = (l, p) => {
    const w = navigator.userAgent, h = DC(w), F = `${location.origin}${location.pathname}${p ? `#gift=${p}` : ""}`, se = [C("p", `You are in ${l}'s built-in browser, where passkeys often do not work. Open this page in ${h} to make your ${G.on ? "player" : "listening wallet"}${p ? G.on ? " and open your gift" : " and claim your gift" : ""}.`, "ppp-warn")], Se = C("div", "", "ppp-open-row"), ge = OC(F, w);
    if (ge) {
      const Je = C("a", `Open in ${h}`, "primary ppp-open-in");
      Je.href = ge, Je.dataset.homeAction = "radio:open-in-browser", Se.append(Je);
    }
    return Se.append($r("copy-page-link", "Copy link", () => F, ge ? "" : "primary", () => Xe(c.snapshot()))), se.push(Se, C("p", `If that does not open ${h}, use ${l}'s menu (••• or ⋮) and choose "Open in ${h === "your browser" ? "browser" : h}", or paste the copied link there.`, "ppp-mute")), se;
  }, mt = (l) => rs(l) ?? ht(l), qs = (l) => l.slice(0, 2).map(mt).join(" and ") + (l.length > 2 ? ` and ${l.length - 2} more` : ""), Oi = /* @__PURE__ */ new Map();
  let er = !1;
  const Di = (l) => !l || /^(?:Inscription )?#\d+$/.test(l.trim()), os = () => {
    er || (er = !0, fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((l) => l.ok ? l.json() : null).then((l) => {
      for (const p of Array.isArray(l == null ? void 0 : l.tracks) ? l.tracks : []) {
        const w = Number(p == null ? void 0 : p.id);
        Number.isSafeInteger(w) && Oi.set(w, { title: typeof p.title == "string" ? p.title : void 0, artist: typeof p.artist == "string" ? p.artist : void 0 });
      }
      Xe(c.snapshot());
    }).catch(() => {
      er = !1;
    }));
  }, Ws = (l, p) => {
    const w = Oi.get(l), h = ty(l, [w == null ? void 0 : w.title, p == null ? void 0 : p.title].find((se) => !Di(se)) || ""), F = Qg(l, (w == null ? void 0 : w.artist) || (p == null ? void 0 : p.artist) || "");
    return { title: h, artist: F };
  }, is = (l) => {
    const { title: p, artist: w } = Ws(l.song, l);
    return p ? `“${p}”${w ? ` — ${w}` : ""}` : `Song #${l.song}${w ? ` — ${w}` : ""}`;
  }, as = { confirmed: "ppp-ok", pending: "ppp-warn", signed: "ppp-warn", unknown: "ppp-warn", prepared: "ppp-warn", failed: "ppp-bad", cancelled: "ppp-mute" }, Bs = { confirmed: "confirmed", pending: "confirming", signed: "sending", unknown: "checking", prepared: "preparing", failed: "failed", cancelled: "cancelled" };
  function Xo(l) {
    return ["elsewhere", "connect", "not-invited", "unsupported", "loading"].includes(l.step) ? ["", ""] : l.step === "wrong-wallet" ? ["WRONG WALLET", "warn"] : l.step === "over" ? ["TOO MUCH", "bad"] : l.step === "locked" ? ["LOCKED", "mute"] : l.step === "intro" || l.step === "link" ? ["", ""] : l.step === "fund" ? l.depositPending ? ["ON ITS WAY", "warn"] : l.entries.length ? ["NO PLAYS", "bad"] : ["ADD PLAYS", "warn"] : l.payingOn && l.session && l.session.playsLeft > 0 ? ["ON", "ok"] : ["OFF", "mute"];
  }
  function lr(l, p, w = "", h) {
    const F = C("dt", l), se = C("dd", p, w);
    return h && se.append(" ", h), [F, se];
  }
  const zn = document.getElementById("ppp-top"), Zs = () => {
    window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), (o.hidden || o.classList.contains("ppp-frame--rest") ? e : o).scrollIntoView({ behavior: "smooth", block: "center" }), e.classList.remove("ppp-flash"), e.offsetWidth, e.classList.add("ppp-flash");
  }, Pr = () => {
    var p;
    const l = window.XtrataRadioConnectStacks;
    l ? l() : (p = document.getElementById("radio-wallet-connect")) == null || p.click();
  }, Yo = () => {
    var p, w;
    const l = c.snapshot();
    if (l.step === "connect" || l.step === "wrong-wallet") {
      Pr();
      return;
    }
    if (l.step === "elsewhere" && ((p = l.gate) != null && p.radioUrl)) {
      location.href = l.gate.radioUrl;
      return;
    }
    if (l.step === "locked" && !l.armed && !l.busy && c.unlock(), l.step === "ready" && ((w = l.giftStop) == null ? void 0 : w.reason) === "off" && !l.busy && c.switchOn(), l.step === "fund" && l.solo && !l.depositPending && !l.busy) {
      Ke();
      return;
    }
    Zs();
  };
  zn && (zn.onclick = Yo);
  const cs = (l, p, w, h = "") => l.standIn && !l.mainConnected ? Fe(`Connect ${mt(l.standIn)} to add STX`, Pr, h) : Fe(p, w, h), Fi = (l) => {
    c.useLinked(l).then(() => Zs());
  };
  let _s = null;
  const zr = () => {
    const l = vy(c.snapshot(), mt);
    return l.length ? _s || (_s = new Promise((p) => {
      var gt;
      const w = C("dialog", "", "ppp-connect");
      w.setAttribute("aria-labelledby", "ppp-connect-title");
      let h = null;
      const F = (Ye) => {
        h = Ye, w.close();
      };
      w.addEventListener("close", () => {
        w.remove(), _s = null, p(h);
      }), w.addEventListener("click", (Ye) => {
        Ye.target === w && F(null);
      });
      const se = (Ye, He, ke, Ct, Jt = !1) => {
        const fr = C("button", "", "ppp-connect__opt " + ke);
        return fr.type = "button", fr.disabled = Jt, fr.onclick = Ct, fr.append(C("b", Ye), C("span", He)), fr;
      }, Se = C("h2", "Connect to Xtrata Music", "ppp-connect__title");
      Se.id = "ppp-connect-title";
      const ge = l.map((Ye) => se(Ye.label, Ye.detail, "is-music", () => {
        if (F("music"), Ye.action === "linked" && Ye.main) {
          Fi(Ye.main);
          return;
        }
        const He = vy(c.snapshot(), mt).find((ke) => ke.action !== "linked");
        (He == null ? void 0 : He.action) === "create" ? c.create() : (He == null ? void 0 : He.action) === "unlock" && c.unlock(), Zs();
      }, !!Ye.disabled)), Je = se("Xverse or Leather", "If you already use one.", "is-stacks", () => F("stacks")), Ht = Fe("Cancel", () => F(null), "quiet ppp-connect__cancel");
      w.append(Se, ...ge, Je, Ht), document.body.appendChild(w), w.showModal(), (gt = ge.find((Ye) => !Ye.disabled)) == null || gt.focus();
    }), _s) : Promise.resolve("stacks");
  };
  window.XtrataRadioConnectChooser = zr;
  const qt = document.getElementById("playerId");
  let Wt = 0, ur = "";
  qt && (qt.onclick = async () => {
    const l = qt.dataset.address;
    if (!l) return;
    const p = await B1(l);
    Wt = Date.now(), qt.classList.toggle("is-copied", p), qt.querySelector(".who-t").textContent = p ? "Copied ✓" : "Copy failed", setTimeout(() => {
      Date.now() - Wt >= 1400 && (qt.classList.remove("is-copied"), ur = "", qo(c.snapshot()));
    }, 1500);
  });
  function qo(l) {
    if (!qt) return;
    const p = Sy(l);
    if (qt.hidden = !p, !p) {
      delete qt.dataset.address, ur = "";
      return;
    }
    if (Date.now() - Wt < 1400) return;
    const w = rs(p), h = w ? BC(w) : TC(p);
    if (h + p === ur) return;
    ur = h + p, qt.dataset.address = p, qt.classList.toggle("is-name", !!w), qt.querySelector(".who-t").textContent = h;
    const F = `Your player${w ? ` · ${w}` : ""} · ${p}. Tap to copy the address.`;
    qt.title = F, qt.setAttribute("aria-label", F);
  }
  function Js(l) {
    if (qo(l), !zn) return;
    const p = (F, se, Se) => {
      zn.hidden = !1, zn.className = "ppp-top" + (se ? " is-" + se : ""), zn.replaceChildren(C("span", "", "dot"), document.createTextNode(F)), zn.title = Se;
    }, w = (F) => {
      p("", "on", "Every play counts for the song’s owner");
      const se = C("span");
      se.append(`${F.toLocaleString()} plays`, C("span", " left", "ppp-top-left")), zn.append(se);
    }, h = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0;
    switch (l.step) {
      case "off":
      case "not-invited":
      case "unsupported":
        zn.hidden = !0;
        return;
      case "elsewhere":
        return p("Xtrata Music", "quiet", "Open Xtrata Music");
      case "connect":
        zn.hidden = !0;
        return;
      case "intro":
        return p("Set up your player", "", "Create a passkey listening wallet");
      case "wrong-wallet":
        return p(`Connect ${mt(l.linked)}`, "warn", `This device's listening wallet belongs to ${mt(l.linked)}. Connect that wallet to pay artists or like songs.`);
      case "locked":
        return p("Unlock", "", "One tap with your face or fingerprint");
      case "link":
        return p("Finish setup", "warn", "Link the listening wallet to your main wallet");
      case "fund":
        return l.depositPending ? p("Plays on their way", "quiet", "Plays start by themselves when they land") : p(l.entries.some((F) => F.kind === "play") ? "No plays left · add plays" : "Add plays", "warn", "Add plays to keep listening");
      case "over":
        return p("Too much in your player", "warn", "Return the extra to keep counting plays");
      case "loading":
        return p("Xtrata Music", "quiet", "Checking your player");
      case "ready":
        return l.payingOn && h > 0 && !l.giftStop ? w(h) : p("Plays off · switch on", "off", "Plays are switched off");
    }
  }
  const Pn = document.getElementById("pppNudge"), Wo = document.getElementById("onair");
  (op = Pn == null ? void 0 : Pn.querySelector("button")) == null || op.addEventListener("click", () => Yo());
  const Zo = {
    connect: "Connect your player to hear whole songs",
    intro: "Set up your player to hear whole songs",
    locked: "Unlock your player to hear whole songs",
    "wrong-wallet": "Switch wallets to hear whole songs",
    link: "Finish setup to hear whole songs",
    fund: "Previews only: no plays left",
    over: "Return the excess to hear whole songs",
    ready: "Music support is paused"
  }, Ms = {
    elsewhere: "Open",
    connect: "Connect",
    "wrong-wallet": "Switch wallet",
    intro: "Set up",
    locked: "Unlock",
    link: "Finish setup",
    fund: "Add plays",
    over: "Fix it",
    ready: "Switch on"
  }, Qs = document.getElementById("claimCard");
  let dr = !1, eo = 0, Jo = 0;
  function to(l) {
    if (!Qs) return;
    const p = (l.step === "intro" || l.step === "connect" || l.step === "elsewhere") && !l.gift;
    p && !dr && (dr = !0, a("/radio/giveaway/players").then((h) => {
      (h == null ? void 0 : h.state) !== "open" || typeof h.free != "number" || typeof h.total != "number" || h.free <= 0 || (eo = h.free, Jo = h.total, to(c.snapshot()));
    }).catch(() => {
    })), Qs.hidden = !(p && eo > 0);
    const w = Qs.querySelector(".claim-n");
    w && eo > 0 && (w.textContent = `${eo.toLocaleString()} of ${Jo.toLocaleString()} left`);
  }
  const ls = document.getElementById("youStatus");
  function b(l) {
    if (!ls || l.step === "loading") return;
    const p = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0, w = l.step === "ready" && l.payingOn && p > 0 && !l.giftStop, h = l.step === "intro" || l.step === "connect" || l.step === "elsewhere";
    ls.dataset.on = w ? "1" : "0";
    const F = ls.querySelector("b"), se = ls.querySelector(".you-status__t > span");
    !F || !se || (F.textContent = w ? "Connected to Xtrata Music" : h ? "No player connected" : "Your player is not connected", se.textContent = w ? "Every play goes to the artist, and your likes are saved." : h ? "Connect a player to play songs and pay the artists you listen to." : l.step === "locked" ? "Unlock it below to carry on listening." : "See below for what it needs.");
  }
  function $(l) {
    if (l.step === "loading") return;
    const p = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0, w = l.step === "ready" && l.payingOn && p > 0 && !l.giftStop, h = l.step === "fund" && l.depositPending, F = l.step === "elsewhere" && !t, se = w || h || F ? "" : Zo[l.step] ?? "", Se = w ? "on" : F ? "free" : se ? "off" : "";
    Se ? document.documentElement.dataset.ppp = Se : delete document.documentElement.dataset.ppp, Wo && (Wo.hidden = !Se || Se === "free", Wo.querySelector(".onair-sub").textContent = w ? `${p.toLocaleString()} plays left` : "Plays off"), Pn && (Pn.hidden = Se !== "off" && Se !== "free", Pn.classList.toggle("is-free", Se === "free"), Se === "free" ? (Pn.querySelector(".nudge-t").textContent = "You’re on the free player", Pn.querySelector(".nudge-s").textContent = "This one doesn’t pay anyone. To join the new music economy, where every play pays the artist on-chain, get yourself an album player.", Pn.querySelector("button").textContent = "Get a player") : Se === "off" && (Pn.querySelector(".nudge-t").textContent = se, Pn.querySelector(".nudge-s").textContent = J(l) && l.step === "intro" ? XC : "Until then you hear the first 30 seconds of each song.", Pn.querySelector("button").textContent = Ms[l.step] ?? "Start"));
  }
  let K = "";
  function ne(l) {
    const p = C("div", "", "ppp-pick");
    l.funderMultiple && l.returnToKind === "funder" && p.append(C("p", "More than one address has sent funds. Returns go to the first. Choose another below if that is not right.", "ppp-warn")), l.returnToKind === "funder" && p.append(C("p", "If the funds came from an exchange, choose your own address instead: exchanges often cannot take a refund.", "ppp-mute"));
    const w = C("input");
    w.type = "text", w.placeholder = "SP… address to send returns to", w.autocomplete = "off", w.spellcheck = !1, w.setAttribute("aria-label", "Address to return funds to"), w.value = K, w.oninput = () => {
      K = w.value;
    };
    const h = Fe(l.returnToKind === "chosen" ? "Change address" : "Use this address", () => {
      c.setReturnAddress(w.value), K = "";
    }, "tiny");
    return p.append(w, " ", h), l.returnToKind === "chosen" && p.append(" ", Fe("Back to the funder", () => c.clearReturnAddress(), "tiny")), p;
  }
  const _e = "Your plays and likes are listed under this listening address. To keep them under a wallet of your own, get Xverse or Leather (both free), connect it here, and link this listening wallet to it.";
  function W() {
    const l = C("p", _e + " ", "ppp-mute");
    return l.append(Yt("Xverse", "https://www.xverse.app/download"), " · ", Yt("Leather", "https://leather.io/install-extension")), l;
  }
  let Ae = "";
  const xe = (l) => {
    const p = document.documentElement, w = l.solo && !l.main ? l.listening ? ht(l.listening) : "new" : "", h = OI() ? "1" : "", F = l.standIn && !l.mainConnected ? mt(l.standIn) : "";
    `${w}|${h}|${F}` !== Ae && (Ae = `${w}|${h}|${F}`, w ? p.dataset.pppSolo = w : delete p.dataset.pppSolo, F ? p.dataset.pppAs = F : delete p.dataset.pppAs, h ? p.dataset.pppWalletInstalled = h : delete p.dataset.pppWalletInstalled, window.dispatchEvent(new Event("xtrata:ppp-header")));
  };
  for (const l of [1500, 4e3, 9e3]) setTimeout(() => Xe(c.snapshot()), l);
  function Te(l, p = "") {
    const w = C("div", "", "ppp-topup"), h = ct(l);
    w.append(C("span", "Add plays from My player: ", "ppp-mute"));
    for (const F of El) {
      const se = Fe(`+${F.toLocaleString()}`, () => void c.topUpAlbum(F), p);
      se.disabled = h === void 0 || h < F || l.depositPending || !!l.busy, w.append(se);
    }
    return h !== void 0 && h < El[0] && w.append(C("p", "My player needs plays first (switch to My player above).", "ppp-mute")), w;
  }
  const ct = (l) => {
    var h;
    const p = (h = l.likeFunds) == null ? void 0 : h.balance;
    if (p === void 0 || !l.playCost) return;
    const w = p - yn - 6000n;
    return w > 0n ? Number(w / l.playCost) : 0;
  };
  function v(l) {
    const p = l.likeFunds;
    if (!p || !p.album || !p.low && !p.pending) return [];
    if (p.low || (De = !1), p.low && !De) return [];
    const w = C("div", "", "ppp-pick ppp-lowbox");
    if (!p.low) {
      if (!p.txid) return [];
      const F = C("p", "Top-up for liking songs is on its way. ", "ppp-warn");
      return p.txid && F.append(Yt("View", Vt(p.txid))), w.append(F), [w];
    }
    w.append(C("p", "♥ Liking songs needs a little STX", "ppp-warn ppp-lowtitle")), w.append(C("p", "Your album keeps playing as normal. Likes are signed by your main listener wallet, which is empty right now. 0.1 STX there is hundreds of likes, for all your albums.")), w.append(C("p", p.address, "ppp-addr-full"));
    const h = C("div", "", "ppp-open-row");
    if (h.append($r("copy-likes-address", "Copy address", () => p.address, "primary", () => Xe(c.snapshot()))), p.main && !l.solo) {
      const F = js - (p.balance ?? 0n);
      F > 0n && h.append(cs(l, `Pay ${Xr(F)} STX from my wallet`, () => void c.topUpLikes(), "primary"));
    }
    return w.append(h), w.append(C("p", "Send STX to that address from any Stacks wallet or an exchange. Likes carry on by themselves once it arrives.", "ppp-mute")), [w];
  }
  const H = (l) => {
    const p = C("div", "", "ppp-wait");
    p.dataset.since = String(l.since), p.dataset.grace = String(l.graceMs), p.setAttribute("role", "progressbar"), p.setAttribute("aria-label", "Your plays are arriving");
    const w = C("p", "", "ppp-wait-t"), h = C("div", "", "ppp-wait-track");
    return h.append(C("div", "", "ppp-wait-fill")), p.append(w, h), X(p), p;
  };
  function X(l) {
    const p = Number(l.dataset.since), w = Number(l.dataset.grace) || 6e4, h = Math.max(0, Date.now() - p), F = l.querySelector(".ppp-wait-fill"), se = l.querySelector(".ppp-wait-t");
    if (h < w) {
      const Se = Math.ceil((w - h) / 1e3);
      F.style.width = Math.max(4, Math.min(95, h / w * 100)).toFixed(0) + "%", se.textContent = `Loading your plays · ${Se}s`, l.classList.remove("is-long"), l.setAttribute("aria-valuenow", String(Math.round(h / w * 100)));
    } else
      F.style.width = "", se.textContent = "Your plays are taking longer than usual to arrive. Still watching for them: keep this page open and it starts by itself.", l.classList.add("is-long"), l.removeAttribute("aria-valuenow");
  }
  let we = 0;
  setInterval(() => {
    const l = document.querySelectorAll(".ppp-wait");
    if (!l.length) {
      we = 0;
      return;
    }
    l.forEach(X), ++we % 10 === 0 && Xe(c.snapshot());
  }, 1e3);
  let Zt = null;
  function Vn(l) {
    if (l.step === "loading" && Zt !== null) return;
    const w = ["intro", "locked", "link", "connect", "wrong-wallet", "unsupported"].includes(l.step) || !!l.busy || l.armed || !!S.pendingCode() && !["ready", "fund", "over"].includes(l.step);
    w !== Zt && (Zt = w, w ? document.documentElement.dataset.pppFirst = "1" : delete document.documentElement.dataset.pppFirst);
  }
  function Xe(l) {
    var fp, hp, pp, gp, yp, wp, mp, bp, xp, Sp, vp, Ap, Ep, kp, $p, Ip, Lp, Cp;
    if (M.sync(), Sn && ["ready", "fund", "over"].includes(l.step) && !l.busy) {
      const Q = Sn;
      Sn = null, l.root === Q.root && l.slot !== Q.slot && c.openAlbum(Q.slot);
    }
    const p = S.inProgress(l), w = at(l), h = p && l.step === "fund" ? { ...l, depositPending: !0 } : w !== null ? { ...l, depositPending: !0, arrival: { since: w, graceMs: Jl } } : l, F = h.error === Ql;
    if (Ls(), jn(l), Oe(l), Cs = E(l), ve(l, h), Vn(h), xe(h), !p && S.inProgress(l)) return;
    if (Js(h), A == null || A.render(Sy(h)), $(h), to(h), b(h), t && n && (n.hidden = !["off", "elsewhere", "loading"].includes(h.step), n.textContent = h.step === "loading" || !h.gate ? G.on ? YC : "Checking your listening wallet…" : G.on ? "Xtrata Music is unavailable here. Reload to check again." : "Paid radio is unavailable. Reload to check again."), e.hidden = h.step === "off", e.hidden) {
      Ve(h, !1);
      return;
    }
    const [se, Se] = Xo(h), ge = s(".ppp-state");
    ge.textContent = se, ge.className = "ppp-state" + (Se ? " ppp-state--" + Se : ""), ge.hidden = !se;
    const Je = !!h.busy || h.armed, Ht = !["elsewhere", "connect", "wrong-wallet", "not-invited", "unsupported", "off"].includes(h.step) && (Je || !["intro", "loading"].includes(h.step));
    o.hidden = !Ht, o.classList.toggle("ppp-frame--rest", !Je && !$n);
    const gt = s(".ppp-frame-label");
    gt.hidden = !0;
    const Ye = NI(h) ?? Hr;
    Hr = Ye;
    const He = "xtrata.radio.ppp.heard.v1", ke = (() => {
      try {
        return localStorage.getItem(He) === "1";
      } catch {
        return !1;
      }
    })();
    if (!ke && h.entries.some((Q) => Q.kind === "play"))
      try {
        localStorage.setItem(He, "1");
      } catch {
      }
    const Ct = ke || h.slot > 0 && ((((fp = h.likeFunds) == null ? void 0 : fp.balance) ?? 0n) > 0n || k.count() > 1), Jt = J(h), fr = !Jt && PI({ ...h, heard: Ct }, Ye);
    s(".ppp-badge").hidden = !fr;
    const so = s(".ppp-steps"), Ns = s(".ppp-stage");
    so.hidden = Ns.hidden = !fr, Ye && fr && (so.replaceChildren(...Nf(h.solo).map((Q, de) => {
      const ze = C("li", "", de < Ye.at ? "done" : de === Ye.at ? Ye.blocked ? "now blocked" : "now" : "");
      return ze.append(C("span", de < Ye.at ? "✓" : String(de + 1), "n"), Q), de === Ye.at && ze.setAttribute("aria-current", "step"), ze;
    })), Ns.textContent = Ye.caption, Ns.className = "ppp-stage " + (Ye.at >= Nf(h.solo).length ? "ppp-ok" : Ye.blocked ? "ppp-bad" : "ppp-cyan"));
    const Ri = s(".ppp-facts"), hr = [];
    h.main && ((hp = h.gate) != null && hp.here) && !h.solo && hr.push(...lr("Your wallet", mt(h.main), "ppp-addr-short"));
    const Oa = () => {
      if (!h.listening) return;
      const Q = $r("copy-listening", "Copy", () => h.listening || "", "tiny", () => Xe(c.snapshot()));
      hr.push(...lr(h.slot > 0 ? "Album wallet" : h.linked ? "My player (technical)" : "My player wallet", ht(h.listening), "ppp-addr-short", Q));
    };
    if (h.linked || Oa(), h.listening && h.step !== "intro")
      if (h.linked)
        hr.push(...lr("Credited to", `${mt(h.linked)} · plays, likes and returns`, h.linked === h.main || h.solo ? "ppp-ok" : "ppp-warn")), Oa();
      else if (h.solo) {
        h.creditedTo && hr.push(...lr("Credited to", `${mt(h.creditedTo)} · plays and likes`, "ppp-ok"));
        const Q = h.gift ? "to whoever it came from: the unused gift to the sender, your own top-ups to you" : h.returnTo ? `${mt(h.returnTo)} · ${h.returnToKind === "chosen" ? "chosen by you" : "sent the first funds"}` : h.funderState === "failed" ? "could not check who funded it right now" : "set when it is funded";
        hr.push(...lr("Returns go to", h.gift ? Q : h.returnTo && !rs(h.returnTo) ? Q.replace(ht(h.returnTo), h.returnTo) : Q, h.returnTo && !h.gift ? "ppp-addr-full" : "ppp-mute"));
      } else hr.push(...lr("Linked to", "not linked yet", "ppp-warn"));
    if (h.linkedListening.length && ((pp = h.gate) != null && pp.here)) {
      const Q = h.linkedListening.map((de) => ht(de) + (de === h.listening ? " (this one)" : "")).join(", ");
      hr.push(...lr(h.linkedListening.length === 1 ? "Listening wallet linked to you" : "Listening wallets linked to you", Q, "ppp-addr-short"));
    }
    if (h.balance !== void 0 && ["fund", "ready", "over"].includes(h.step)) {
      const Q = h.step === "fund" && h.depositPending ? "ppp-mute" : h.balanceState === "ok" ? "ppp-ok" : h.balanceState === "low" ? "ppp-warn" : "ppp-bad";
      hr.push(...lr("Balance", `${Xr(h.balance)} STX · about ${h.playsLeft.toLocaleString()} plays`, Q));
    }
    const oo = h.entries.find((Q) => Q.kind === "play");
    oo && os(), oo && hr.push(...lr("Last paid song", `${is(oo)} → ${mt(oo.recipient)}`, as[oo.status] || "")), Ri.replaceChildren(...hr), Ri.hidden = !hr.length;
    const Pe = [], It = [], Nt = [], Gn = [], io = Zn(BigInt(((gp = h.gate) == null ? void 0 : gp.limits.playFee) ?? "300")), ip = `After 30 seconds of audible listening (half the length for songs under a minute), an eligible play sends ${Xr(Wl)} STX to the song holder, plus a ${Xr(io - Wl)} STX network fee.`, ap = !!h.busy;
    switch (h.step) {
      case "elsewhere": {
        if (Pe.push(C("p", "Pay artists as you listen.")), (yp = h.gate) != null && yp.radioUrl) {
          const de = C("p");
          de.append(Yt("Open the pay-per-play radio →", h.gate.radioUrl)), Pe.push(de);
        }
        It.push(C("p", "Pay-per-play has its own address, where nothing else on Xtrata can reach your listening wallet."));
        break;
      }
      case "connect":
        if (h.linked) {
          const de = [h.linked, ...h.others];
          Pe.push(C("p", de.length > 1 ? `This device has listening wallets for ${qs(de)}.` : `This device has a listening wallet for ${mt(h.linked)}.`)), It.push(C("p", "Open it with your passkey, or connect a different Stacks wallet to set up a separate player.")), de.slice(0, 3).forEach((ze, vt) => Nt.push(Fe(`Open ${mt(ze)}`, () => Fi(ze), vt === 0 ? "primary" : "")));
        } else
          Pe.push(C("p", "Connect your wallet to pay artists as you listen.")), It.push(C("p", "Every payment is recorded on-chain."));
        break;
      case "wrong-wallet":
        Pe.push(C("p", `This device's listening wallet belongs to ${mt(h.linked)}. Connect that wallet to pay artists or like songs.`, "ppp-warn")), It.push(C("p", `You are connected as ${mt(h.main)}. Switch to the linked wallet to continue listening.`)), It.push(C("p", "The listening wallet box is updating. Once it has, each wallet address gets its own listening wallet on this device.", "ppp-mute")), Nt.push(Fe("Switch wallet", Pr, "primary"));
        break;
      case "not-invited":
        Pe.push(C("p", "Paid radio access is unavailable for this wallet.", "ppp-mute"));
        break;
      case "unsupported":
        Pe.push(C("p", "Needs a passkey this browser cannot make. Try Chrome or Safari.", "ppp-warn"));
        break;
      case "intro":
        Pe.push(C("p", "Every play counts for the song’s owner, on-chain.")), It.push(C("p", ip)), It.push(C("p", "Once your wallet is funded and music support is on, eligible plays pay automatically.", "ppp-ok")), It.push(C("p", h.solo ? "You get a small listening wallet made from a passkey on this device: no app or Stacks wallet needed, and no key stored anywhere. Keep no more than 1 STX in it. Anything left can be sent back to whoever funded it." : "You get a small listening wallet made from a passkey on this device: nothing to install, and no key stored anywhere. Keep no more than 1 STX in it. You can return everything to your main wallet at any time.", "ppp-warn")), !h.solo && h.main && h.others.length ? (Pe.push(C("p", `This device already has a listening wallet for ${qs(h.others)}. If you meant to use that one, switch to that wallet.`, "ppp-warn")), It.push(C("p", `Otherwise, set up a new listening wallet for ${mt(h.main)} below. Each address keeps its own plays, likes and funds, like a playlist per profile.`))) : !h.solo && h.main && It.push(C("p", `This is the listening wallet for ${mt(h.main)}. Each wallet address you connect gets its own on this device, so plays and likes stay separate, like a playlist per profile.`, "ppp-mute")), h.solo && It.push(C("p", "Already have a Stacks wallet? Connect it first (the Connect button at the bottom of this page) so your plays and likes count for it. No wallet? Carry on: you do not need one.", "ppp-mute"));
        const Q = S.liveGift();
        Nt.push(Fe(Q ? "Claim my gift · no wallet needed" : h.solo ? "Start listening · no wallet needed" : h.others.length && h.main ? `Set up for ${mt(h.main)}` : "Start listening", () => void c.create(g.claiming() ? { another: !0 } : void 0), "primary")), !Q && !h.solo && h.main && h.others.length && Nt.push(Fe("Switch wallet", Pr)), !Q && h.solo && Nt.push(Fe("I have a Stacks wallet", Pr)), Nt.push(Fe("I already have a listening wallet", () => void c.unlock(!0))), Q && Nt.push(Fe("Not now", () => S.setAside(), "quiet"));
        break;
      case "locked":
        h.armed || (Pe.push(C("p", "Locked.", "ppp-mute")), Nt.push(Fe("Unlock", () => void c.unlock(), "primary"))), h.standIn ? Gn.push(Fe("Use a different listening wallet", () => void zr().then((de) => {
          de === "stacks" && Pr();
        }), "quiet")) : Gn.push(Fe("Use a different listening wallet", () => void c.unlock(!0), "quiet"));
        break;
      case "link":
        Pe.push(C("p", `Link to ${mt(h.main)} · free`)), It.push(C("p", "Linking is a signature, not a transaction: no fee and no spending permission. Afterwards, funds can only be returned to this main wallet, and your likes and paid plays count for it.")), It.push(C("p", "The listening wallet will show the full address. Check it is yours before confirming.", "ppp-warn")), Nt.push(Fe(h.serverLinked ? "Confirm my wallet" : "Link to my wallet", () => void c.link(), "primary"));
        break;
      case "loading":
        Pe.push(C("p", "Checking the listening wallet balance…", "ppp-mute"));
        break;
      case "fund": {
        if (h.depositPending ? h.arrival && Pe.push(H(h.arrival)) : wt(h) ? Pe.push(C("p", "Your plays have not arrived yet. Keep this page open: they start by themselves when they land. If nothing happens in a few minutes, open your album link again.", "ppp-bad")) : (wp = h.gift) != null && wp.player ? Pe.push(C("p", "Out of plays · add more to keep listening", "ppp-bad")) : h.entries.length ? Pe.push(C("p", "No plays left · add plays to keep counting", "ppp-bad")) : Pe.push(C("p", `Add plays · 1 STX ≈ ${Math.floor(Number(1000000n / io)).toLocaleString()} plays`)), h.entries.length && It.push(C("p", "Playback is paused until your top-up confirms.")), h.payingOn && !h.entries.length && It.push(C("p", "Paying is switched on. Once funds arrive it starts with the next song you listen to for 30 seconds.", "ppp-ok")), p ? It.push(C("p", "Your gift is on its way, so there is nothing to add. STX is only needed once these plays are used up.", "ppp-mute")) : h.depositPending ? It.push(C("p", "Nothing to add: your plays are on their way. Add STX only once they are used up.", "ppp-mute")) : h.solo ? (It.push(C("p", "Ask a friend, or send from an exchange or any Stacks wallet, to this address. About 1 STX is plenty. Whatever is left can be returned to whoever sent it.")), It.push(C("p", h.listening || "", "ppp-addr-full")), h.listening && !h.depositPending && Nt.push($r("copy-address", "Copy my address", () => h.listening || "", "primary", () => Xe(c.snapshot())))) : It.push(C("p", "Or send STX from an exchange to the listening wallet address (Copy above).", "ppp-mute")), h.depositPending && h.depositTxid) {
          const de = C("p", "Funds on their way · paying starts by itself when they land. ", "ppp-warn");
          de.append(Yt("View", Vt(h.depositTxid))), Pe.push(de);
        } else h.allowance > 0n && !h.solo && !h.depositPending && Nt.push(cs(h, `Deposit ${Xr(h.allowance)} STX from my wallet`, () => void c.deposit(), "primary"));
        break;
      }
      case "over":
        Pe.push(C("p", "Over 1 STX · return the excess to keep paying", "ppp-bad")), h.phrase && (Pe.push(C("p", "Or back up your player. With its 24 words written down it can hold more, because a lost passkey is no longer lost money.", "ppp-mute")), Nt.push(Fe("Back up my player · 24 words", () => void c.backup(), ""))), h.solo && !h.returnTo && (Pe.push(C("p", h.funderState === "failed" ? "Could not check who funded this wallet. Enter an address to send the excess to." : "Enter an address to send the excess to.")), Pe.push(ne(h))), (!h.solo || h.returnTo) && Nt.push(Fe("Return excess", () => void c.returnFunds("excess"), "primary"), Fe("Return all", () => void c.returnFunds("all")));
        break;
      case "ready":
        if (h.payingOn && h.session && h.session.playsLeft > 0 && ((mp = h.giftStop) == null ? void 0 : mp.reason) !== "off") {
          const de = Math.min(h.session.playsLeft, h.playsLeft);
          Pe.push(C("p", `${de.toLocaleString()} plays left`, "ppp-ok")), It.push(C("p", ip + " The heart likes or unlikes from this wallet for 0.0003 STX.")), Nt.push(Fe("Switch off", () => void c.switchOff()));
        } else
          Pe.push(C("p", "Switch on music support to listen.", "ppp-mute")), Nt.push(Fe("Switch plays on", () => void c.switchOn(), "primary"));
        h.queued && Pe.push(C("p", h.queued === 1 ? "1 song waiting to be paid · sends as soon as the last transaction confirms" : `${h.queued} songs waiting to be paid · sent one at a time as each transaction confirms`, "ppp-warn")), h.balanceState === "low" && Pe.push(C("p", "Running low on plays", "ppp-warn")), h.aboveTarget && Pe.push(C("p", "More than 1 STX here · backed up ✓ This player pays from this page as you listen, so keep larger amounts in your main wallet.", "ppp-mute")), h.depositPending ? Pe.push(C("p", "Plays on their way…", "ppp-warn")) : h.allowance > 0n && h.balanceState !== "ok" && !h.solo && Nt.push(cs(h, `Top up ${Xr(h.allowance)} STX`, () => void c.deposit()));
        break;
    }
    if (h.solo && h.listening && !h.depositPending) {
      const Q = h.step === "fund", de = h.step === "ready" && (h.balanceState === "low" || !!h.gift && h.giftPlays <= 20);
      Q ? Nt.unshift(Fe("Add plays", () => Ke(), "primary")) : de ? Nt.push(Fe("Add plays", () => Ke(), "primary")) : h.step === "ready" && Gn.push(Fe("Add plays", () => Ke(), "quiet"));
    }
    if (h.solo && h.walletCannotSolo && It.push(C("p", "The listening wallet box is still updating. Paid plays work; returning to another address and likes start working once it has.", "ppp-warn")), h.solo && ["fund", "ready"].includes(h.step) && ((h.balance ?? 0n) > 0n && h.slot === 0 && It.push(ne(h)), It.push(W()), h.slot === 0 && h.step === "ready" && h.entries.some((Q) => Q.kind === "play" && Q.status === "confirmed"))) {
      const Q = C("p", "New to Stacks? ", "ppp-mute");
      Q.append(Yt("Get Xverse or Leather", "https://www.xverse.app/download"), " (free) to keep your plays and likes under a wallet of your own."), Pe.push(Q);
    }
    if (h.walletOutdated && It.push(C("p", "The listening wallet box is an older version, so likes go through your main wallet for now. Paid plays work as normal.", "ppp-warn")), h.stuck && (Pe.push(C("p", h.stuck === 1 ? "1 payment has not appeared on-chain after 30 minutes." : `${h.stuck} payments have not appeared on-chain after 30 minutes.`, "ppp-warn")), Nt.push(Fe("Clear stuck payments", () => void c.clearStuck()))), ["ready", "fund"].includes(h.step) && (h.returnTo || h.gift) && (h.balance ?? 0n) > 0n && Gn.push(Fe(h.linked ? "Return all to my wallet" : h.gift ? "Return what is left…" : `Return all to ${mt(h.returnTo)}`, () => void c.returnFunds("all"), "quiet")), h.slot > 0 && ((bp = h.gift) != null && bp.player) && ["ready", "fund"].includes(h.step) && h.giftPlays > 20 && Gn.push(Te(h, "quiet")), h.phrase && ["ready", "fund", "over"].includes(h.step) && Gn.push(Fe(h.backedUp ? "Show my 24 backup words again" : "Back up my player · 24 words", () => void c.backup(), "quiet")), ["ready", "fund", "link", "over"].includes(h.step) && Gn.push(Fe("Lock", () => void c.lock(), "quiet")), Ht && !Je && Gn.push(Fe($n ? "Hide listening wallet box" : "Show listening wallet box", () => {
      $n = !$n, Xe(c.snapshot());
    }, "quiet")), [...Nt, ...Gn].forEach((Q) => Q.disabled = ap), ap && (Nt.length = 0), !Jt && h.balance !== void 0 && ["fund", "ready", "over"].includes(h.step) && !(h.step === "fund" && h.depositPending && h.balance === 0n) && !((xp = h.gift) != null && xp.player)) {
      const Q = h.balanceState === "ok" ? "ppp-ok" : h.balanceState === "low" ? "ppp-warn" : "ppp-bad", de = Pe.at(0);
      h.step === "ready" && de ? de.append(C("span", ` · ${an(h.balance)} STX`, Q)) : Pe.push(C("p", `Balance ${an(h.balance)} STX`, Q));
    }
    if (Jt) {
      for (const ze of [...Nt, ...Gn]) {
        const vt = zC[ze.textContent ?? ""];
        vt && (ze.textContent = vt);
      }
      for (let ze = Pe.length - 1; ze >= 0; ze--) Ey(Pe[ze].textContent) && It.unshift(...Pe.splice(ze, 1));
      for (let ze = Nt.length - 1; ze >= 0; ze--) Ey(Nt[ze].textContent) && Gn.unshift(...Nt.splice(ze, 1));
      const Q = h.entries.some((ze) => ze.kind === "play"), de = KC(h.step, { played: Q, arriving: h.depositPending });
      de.length && Pe.length && de.shift(), Pe.push(...de.map((ze) => C("p", ze, "ppp-mute")));
    }
    if ((Sp = h.gift) != null && Sp.player && ["fund", "ready", "over", "locked", "link", "loading"].includes(h.step)) {
      const Q = C("p", "", "ppp-gift");
      Q.append(`💿 Album · ${h.gift.player.title}`), h.gift.player.subtitle && Q.append(" · ", h.gift.player.subtitle);
      const de = ["ready", "fund", "over"].includes(h.step) && h.balance !== void 0 ? h.giftPlays === 0 && h.depositPending ? C("span", " · plays on their way", "ppp-warn") : C("span", h.giftPlays === 0 ? " · no plays left" : ` · ${h.giftPlays.toLocaleString()} ${h.giftPlays === 1 ? "play" : "plays"} left`, h.giftPlays === 0 ? "ppp-bad" : h.giftPlays <= 20 ? "ppp-warn" : "ppp-ok") : null;
      de && Q.append(de);
      const ze = (vp = Pe.at(0)) == null ? void 0 : vp.querySelector(":scope > span.ppp-ok, :scope > span.ppp-warn, :scope > span.ppp-bad");
      if (h.step === "ready" && ze && /STX/.test(ze.textContent ?? "") && ze.remove(), Pe.unshift(Q), h.giftPlays <= 20 && ["ready", "fund"].includes(h.step) && !h.depositPending)
        if (h.slot > 0)
          Pe.splice(1, 0, C("p", h.giftPlays === 0 ? "This album is out of plays." : "Running low on plays for this album.", "ppp-mute"), Te(h, "primary"));
        else {
          const vt = C("p", h.giftPlays === 0 ? "Your gift plays are all used. " : "Running low. ", "ppp-mute");
          vt.append("To keep going, send STX to your listening address (shown below) from any Stacks wallet or an exchange. "), vt.append(Yt("Xverse", "https://www.xverse.app/download"), " and ", Yt("Leather", "https://leather.io/install-extension"), " are free and make it one tap."), Pe.splice(1, 0, vt);
        }
    }
    if (h.gift && !h.linked && ["fund", "ready", "over"].includes(h.step) && h.returnPlan.state === "ready") {
      const Q = h.returnPlan, de = C("div", "", "ppp-pick");
      de.append(C("p", Q.steps.length > 1 ? "This goes back in parts, each to whoever it came from:" : "This goes back to whoever it came from:", "ppp-cyan"));
      const ze = C("ul", "", "ppp-gift-list");
      Q.steps.forEach((vt, Vr) => {
        const br = vt.kind === "gift" ? "the unused gift" : vt.kind === "deposit" ? "what was added to it" : "the rest", Un = C("li");
        Un.append(C("span", `${Vr + 1}. ${Xr(BigInt(vt.send))} STX · ${br}`, "t"), C("span", vt.to ? ` → ${mt(vt.to)}` : " → choose an address below", vt.to ? "ppp-mute" : "ppp-warn")), ze.append(Un);
      }), de.append(ze), Q.kept && de.append(C("p", "A very small part is not worth its network fee, so it stays in the wallet or travels with the last part.", "ppp-mute")), Q.steps.some((vt) => !vt.to) && de.append(ne(h)), de.append(Fe(Q.steps.length > 1 ? `Confirm part 1 of ${Q.steps.length}` : "Confirm and return", () => void c.returnFunds("all"), "primary")), Pe.push(de);
    }
    const ao = Lc(h), Hs = q ? ao : null, zi = je(h, !!Hs), D1 = zi === "gift" || zi === "arriving" || zi === "new", Nu = Hs ? null : g.lines(l), Hu = Nu && !g.claiming() ? Nu : [...Nu ?? [], ...S.banner(l, { bare: !!Hs || zi === "gift" || zi === "arriving" })], _c = ss && (S.pendingCode() || ["intro", "locked", "unsupported"].includes(h.step)) ? Ys(ss, S.pendingCode()) : [];
    Hs || (Pe.unshift(...Hu), Pe.push(...v(h)), Pe.unshift(..._c)), h.solo && h.creditedTo && h.listening && !["intro", "off", "elsewhere", "loading"].includes(h.step) && Pe.unshift(C("p", `This is ${mt(h.creditedTo)}'s listening wallet. Plays and likes count for ${mt(h.creditedTo)}. Connect its Stacks wallet (the button at the bottom of this page) to see its likes here too.`, "ppp-ok")), s(".ppp-key").replaceChildren(...Pe);
    const Pu = document.querySelector(".ppp-switch");
    if (Pu) {
      const Q = k.latest(), de = h.slot > 0, ze = ["fund", "ready", "over"].includes(h.step) && (de || !!Q);
      if (Pu.hidden = !ze, ze) {
        const vt = (Un, Mc, Nc, Ru) => {
          const Xi = Fe("", Ru, "ppp-tab");
          return Xi.setAttribute("aria-pressed", String(Nc)), Xi.append(C("span", Un, "tt"), C("span", Mc === void 0 ? "…" : `${pt(Mc).toLocaleString()} plays`, "ts")), Xi.disabled = !!h.busy, Xi;
        }, Vr = de ? ((Ep = (Ap = h.gift) == null ? void 0 : Ap.player) == null ? void 0 : Ep.title) ?? "Album" : Q.title, br = Fe("View all albums" + (k.count() > 1 ? ` (${k.count()})` : ""), () => {
          if (In()) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-browse", { detail: { tab: "albums" } }));
            return;
          }
          const Un = document.querySelector(".ppp-shelf");
          Un && (Un.hidden = !1, Un.open = !Un.open, br.setAttribute("aria-expanded", String(Un.open)), Un.open && requestAnimationFrame(() => Un.scrollIntoView({ block: "nearest", behavior: "smooth" })));
        }, "ppp-all-albums");
        br.setAttribute("aria-expanded", String(!!((kp = document.querySelector(".ppp-shelf")) != null && kp.open))), Pu.replaceChildren(
          vt("🎧 My player", de ? ($p = h.likeFunds) == null ? void 0 : $p.balance : h.balance, !de, () => {
            de && c.openAlbum(0);
          }),
          vt("💿 " + Vr, de ? h.balance : void 0, de, () => {
            !de && Q && c.openAlbum(Q.slot);
          }),
          br
        );
      }
    }
    const co = k.render(h), Vi = document.querySelector(".ppp-shelf"), Gi = In() ? document.getElementById("shelfBox") : null;
    if (Gi)
      k.count() > 6 ? Gi.dataset.many = "1" : delete Gi.dataset.many, co ? Gi.firstChild !== co && Gi.replaceChildren(co) : Gi.replaceChildren(), Vi && (Vi.hidden = !0), P(!!co);
    else if (Vi) {
      Vi.hidden = !co;
      const Q = Vi.querySelector("summary");
      Q && (Q.textContent = k.count() > 0 ? `♪ My albums (${k.count()})` : "♪ My albums");
      const de = Vi.querySelector(".ppp-shelf-body");
      co && de && !de.contains(co) && de.replaceChildren(co);
    }
    const Da = S.renderFold(l);
    if (s(".ppp-gifts").hidden = !Da, Da && !s(".ppp-gift-body").contains(Da) && s(".ppp-gift-body").replaceChildren(Da), Da && Rn) {
      Rn = !1;
      const Q = s(".ppp-gifts");
      Q.open = !0, requestAnimationFrame(() => Q.scrollIntoView({ block: "center", behavior: "smooth" }));
    }
    const Uu = document.querySelector("#ppp .ppp-featured");
    if (Uu) {
      const Q = N(), de = M.manage(), ze = (Q.length > 0 || !!de) && h.slot === 0 && !((Ip = h.gift) != null && Ip.player) && h.step === "ready";
      Uu.hidden = !ze, ze && Uu.replaceChildren(...Q.length ? [C("p", "Albums in your player", "ppp-featured__h")] : [], ...Q.map((vt) => {
        const Vr = (Bt == null ? void 0 : Bt.id) === vt.id, br = Fe("", () => on(Vr ? null : vt, !Vr), "ppp-featured__a" + (Vr ? " is-on" : "")), Un = Qr(vt).length;
        return br.append(C("b", vt.title), C("span", Vr ? "Playing now · tap to go back to the radio" : `${vt.subtitle ? vt.subtitle + " · " : ""}${Un} ${Un === 1 ? "song" : "songs"}`)), br.setAttribute("aria-pressed", String(Vr)), br.disabled = !!h.busy, br;
      }), ...de ? [de] : []);
    }
    const Ou = document.querySelector("#ppp .ppp-release-in-slot");
    if (Ou) {
      const Q = ["off", "elsewhere", "unsupported"].includes(h.step) ? [] : M.banner();
      Ou.hidden = !Q.length, Ou.replaceChildren(...Q);
    }
    const Ki = document.querySelector("#ppp .ppp-release");
    if (Ki) {
      const Q = ["off", "elsewhere", "unsupported"].includes(h.step) ? null : M.fold();
      if (Ki.hidden = !Q, Q) {
        const de = document.activeElement instanceof HTMLElement && Ki.contains(document.activeElement) ? document.activeElement : null, ze = ((Lp = Ki.querySelector(".ppp-release-songs")) == null ? void 0 : Lp.scrollTop) ?? 0;
        (Cp = Ki.querySelector(".ppp-release-body")) == null || Cp.replaceChildren(...Q);
        const vt = Ki.querySelector(".ppp-release-songs");
        vt && ze && (vt.scrollTop = ze), de && de.isConnected && document.activeElement !== de && de.focus({ preventScroll: !0 });
      }
    }
    Pa(h);
    const Du = document.querySelector("#ppp .ppp-yours");
    if (Du) {
      const Q = h.solo && !!h.listening && h.slot === 0 && ["fund", "ready"].includes(h.step);
      Du.hidden = !Q;
      const de = Du.querySelector(".ppp-yours-body");
      if (Q && de && de.getAttribute("data-for") !== h.listening) {
        de.setAttribute("data-for", h.listening);
        const ze = (Ru, ...Xi) => {
          const Tp = C("details", "", "ppp-yours-item");
          return Tp.append(C("summary", Ru), ...Xi), Tp;
        }, vt = C("p", "Your player is a real account on Stacks, the network built on Bitcoin that Xtrata runs on. Right now it is known by a long code. A ");
        vt.append(C("b", ".btc name"), " (for example yourname.btc) is a name you own on that network. Give your player one and your plays, likes and station show under that name everywhere on Xtrata.");
        const Vr = C("p", "Names are registered at BNS One. You need a little STX and a Stacks wallet to buy one; then send the name to your player using the code below.", "ppp-mute"), br = C("p");
        br.append(Yt("Find a name at BNS One →", "https://bns.one"));
        const Un = C("p", "Already have a Stacks wallet with a name (Xverse or Leather)? Connect it (the button at the bottom of this page) and link this player to it. The player stays on this device and keeps its plays; everything it does is then credited to your name, like a second device on one account."), Mc = C("p", "Know someone who loves music? When there is a giveaway on, send them the page and they can claim a free player of their own."), Nc = C("p");
        Nc.append(Yt("See the giveaway →", "https://xtrata.xyz/giveaway")), de.replaceChildren(
          ze("Give your player a name", vt, Vr, C("p", h.listening, "ppp-addr-full"), $r("copy-yours-address", "Copy my player’s code", () => c.snapshot().listening || "", "tiny", () => Xe(c.snapshot())), br),
          ze("Link it to a wallet you already have", Un),
          ze("Bring a friend in", Mc, Nc)
        );
      }
    }
    s(".ppp-body").replaceChildren(...It), s(".ppp-actions").replaceChildren(...Nt), s(".ppp-actions2").replaceChildren(...Gn);
    const Fu = h.busy || h.message || "", cp = s(".ppp-msg"), ju = Fu && Pe.some((Q) => (Q.textContent ?? "").startsWith(Fu.replace(/[.✓\s]+$/, ""))) ? "" : Fu, lp = !ju && !h.error ? h.notice : F && !ju ? h.error : "";
    cp.textContent = ju || lp, cp.classList.toggle("is-warn", !!lp), s(".ppp-err").textContent = F ? "" : h.error;
    const F1 = h.entries.filter((Q) => Q.kind === "play");
    s(".ppp-recent").hidden = !h.entries.length, s(".ppp-recent-list").replaceChildren(...F1.slice(0, 5).map((Q) => {
      const de = C("li"), ze = Q.status === "confirmed" ? "ok" : Q.status === "failed" ? "bad" : "warn";
      return de.append(C("span", "", "d " + ze), C("span", is(Q), "t"), C("span", pn(Q.created), "ppp-mute")), Q.txid && de.append(Yt("tx", Vt(Q.txid))), de;
    })), Bc(h), s(".ppp-wallets").hidden = !(Ri.childElementCount || Gn.length), s(".ppp-more").hidden = !It.length;
    const up = s(".ppp-history");
    up.hidden = !h.entries.length, h.entries.length && os(), up.replaceChildren(C("summary", `All activity (${h.entries.length})`), ...h.entries.slice(0, 20).map((Q) => {
      const de = C("div", "", "ppp-row"), ze = Q.kind === "play" ? [C("span", is(Q), "ppp-song"), C("span", ` · ${Xr(BigInt(Q.amount))} STX to ${mt(Q.recipient)}`, "ppp-mute")] : Q.kind === "like" ? [C("span", `${Q.liked ? "♥ Liked" : "Unliked"} ${is(Q)}`, "ppp-song"), C("span", ` · for ${h.linked ? mt(h.linked) : "this listening wallet"}`, "ppp-mute")] : [C("span", `Returned ${Xr(BigInt(Q.amount))} STX`, "ppp-song"), C("span", ` to ${mt(Q.recipient)}`, "ppp-mute")];
      return de.append(
        C("span", Bs[Q.status] || Q.status, "ppp-status " + (as[Q.status] || "")),
        ...ze,
        C("span", ` · ${new Date(Q.created).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} `, "ppp-mute")
      ), Q.txid && de.append(Yt("tx ↗", Vt(Q.txid))), de;
    })), L == null || L.render(Hs ? _u(h, Hs, [..._c, ...Hu]) : null), Ve(h, !!Hs, D1 ? [..._c, ...Hu] : _c, zi), Tc(h, !!Hs || !!(V != null && V.showing())), ji(h, Hs), We.isOpen() && We.refresh(), np();
    const dp = (ao == null ? void 0 : ao.mode) === "open" ? null : _t(h);
    Xt == null || Xt.render((ao == null ? void 0 : ao.mode) === "open" ? _u(h, ao, []) : dp ? { ..._u(h, { mode: "open", player: dp }, []), plays: h.balance === void 0 ? null : h.playsLeft } : null);
  }
  function In() {
    const l = document.documentElement;
    return l.hasAttribute("data-skin") && !l.hasAttribute("data-view") && !!document.getElementById("shelfBox");
  }
  function Lc(l) {
    var h;
    if (["off", "elsewhere", "not-invited"].includes(l.step)) return null;
    if (l.slot > 0 && ((h = l.gift) != null && h.player) && ["fund", "ready", "over", "link", "loading"].includes(l.step))
      return l.root && Ft({ root: l.root, slot: l.slot, player: l.gift.player }), { mode: "open", player: l.gift.player };
    const p = S.incomingAlbum();
    if (p) return { mode: "arrive", player: p.player, from: p.from, offered: p.plays };
    const w = Qn();
    return w && (l.step === "locked" || Sn && l.step === "loading") ? { mode: "locked", player: w.player } : null;
  }
  const no = (l, p, w, h, F) => `/awards/${l.id}#${new URLSearchParams({ n: String(p), a: w, ...F ? { b: F } : {}, p: String(h), s: Iy(zg, p, w) })}`;
  function Cc(l) {
    const p = l.award;
    return !p || !["ready", "fund", "over", "link"].includes(l.step) ? null : p.claimTx ? ie ? "making" : null : p.state === "claimed" ? ie && p.inscription !== void 0 ? "yours" : null : p.state !== "ready" || Ge || l.step === "link" && fe !== "have" ? null : fe === "making" || fe === "yours" ? "ready" : fe;
  }
  function Tc(l, p) {
    if (!Z) return;
    const w = l.award, h = w != null && w.cls && fl(w.cls) ? ci(w.cls) : null, F = l.slot === 0 ? l.listening : l.root, se = p || !w || !h || !F || w.number === void 0 ? null : Cc(l);
    if (!se || !w || !h || !F) {
      Z.render(null, p);
      return;
    }
    se === "have" && l.linked && !B && (B = !0, c.awardRefresh());
    const Se = typeof w.name == "string" && w.name ? w.name : null, ge = [];
    l.error && ge.push(C("p", l.error, "ppp-warn"));
    const Je = (Ht) => {
      fe = Ht, Ht === "name" && (ie = !0), Xe(c.snapshot());
    };
    Z.render({
      screen: se,
      tier: h,
      number: w.number,
      need: w.need ?? 0,
      player: F,
      name: w.name,
      inscription: w.inscription,
      art: se === "yours" && w.inscription !== void 0 ? `/i/${w.inscription}` : no(h, w.number, F, w.need ?? 0, Se),
      claimLink: w.claimTx ? Vt(w.claimTx) : void 0,
      status: ge,
      asking: !!l.busy || l.armed,
      busy: !!l.busy,
      main: l.main ? mt(l.main) : null,
      canLink: l.step === "link",
      linked: !!l.linked,
      copyAddress: () => $r("award-player-address", "Copy my player’s address", () => F, "tiny", () => Xe(c.snapshot())),
      go: Je,
      claim: (Ht) => {
        ie = !0, c.claimAward(Ht);
      },
      refresh: () => void c.awardRefresh(),
      connect: () => {
        var Ht;
        return (Ht = document.getElementById("radio-wallet-connect")) == null ? void 0 : Ht.click();
      },
      link: () => void c.link(),
      later: () => {
        Ge = !0;
        try {
          localStorage.setItem(z, String(Date.now()));
        } catch {
        }
        Xe(c.snapshot());
      },
      done: () => {
        ie = !1, fe = "ready", Xe(c.snapshot());
      }
    }, p);
  }
  function Bc(l) {
    const p = document.querySelector("#ppp .ppp-paid");
    if (!p) return;
    const w = document.documentElement, h = l.entries.filter((ge) => ge.kind === "play" && !["failed", "cancelled"].includes(ge.status)), F = w.hasAttribute("data-skin") && !w.hasAttribute("data-view") && h.length > 0;
    if (Nr = F, p.hidden = !F, !F) {
      p.replaceChildren();
      return;
    }
    os();
    const se = C("ol");
    for (const ge of h.slice(0, Ts ? cn : ft)) {
      const { title: Je, artist: Ht } = Ws(ge.song, ge), gt = Je || `Song #${ge.song}`, Ye = C("li", "", "ppp-paid__row"), He = C("span", "", "ppp-paid__art"), ke = La(String(ge.song));
      if (ke) {
        const Jt = document.createElement("img");
        Jt.src = ke, Jt.alt = "", Jt.decoding = "async", He.append(Jt);
      } else
        He.textContent = "♪", He.setAttribute("aria-hidden", "true");
      const Ct = C("span", "", "ppp-paid__t");
      if (Ct.append(C("b", gt), C("span", [Ht, Ui(ge.created)].filter(Boolean).join(" · "))), Ye.append(He, Ct), ge.status === "confirmed" && ge.txid) {
        const Jt = Yt("Receipt", Vt(ge.txid));
        Jt.className = "ppp-paid__r", Jt.setAttribute("aria-label", `Receipt for ${gt}`), Ye.append(Jt);
      } else Ye.append(C("span", ge.status === "unknown" ? "Checking…" : "Paying…", "ppp-paid__r ppp-mute"));
      se.append(Ye);
    }
    const Se = [C("h4", "Who you have paid"), se];
    if (h.length > ft) {
      const ge = Fe(Ts ? "Show fewer" : `Show more (${Math.min(h.length, cn) - ft})`, () => {
        Ts = !Ts, Xe(c.snapshot());
      }, "ppp-paid__more");
      Se.push(ge);
    }
    Se.push(C("p", "Every play pays the artist, and anyone can check it.", "ppp-paid__note")), p.replaceChildren(...Se);
  }
  function Pa(l) {
    var Ye;
    const p = document.querySelector("#ppp .ppp-award");
    if (!p) return;
    const w = l.award, h = l.slot === 0 ? l.listening : l.root, F = w != null && w.cls && fl(w.cls) ? ci(w.cls) : null, se = !!w && !!F && !!h && ["ready", "fund", "over"].includes(l.step) && !(w.state === "unavailable" && w.number === void 0);
    if (p.hidden = !se, !se || !w || !F || !h) {
      p.replaceChildren();
      return;
    }
    const Se = JSON.stringify([w, h, !!l.busy]);
    if (p.getAttribute("data-sig") === Se) return;
    p.setAttribute("data-sig", Se);
    const ge = (He) => {
      const ke = C("p", "", "ppp-award__h");
      return ke.append(C("b", `${F.mark} Music Hero award`), C("span", He)), ke;
    }, Je = `No. ${String(w.number ?? 0).padStart(4, "0")}`, Ht = (He) => {
      const ke = C("div", "", "ppp-award__art"), Ct = document.createElement("iframe");
      return Ct.src = He, Ct.title = `${F.name} record`, Ct.setAttribute("sandbox", "allow-scripts"), Ct.setAttribute("loading", "lazy"), ke.append(Ct), ke;
    }, gt = [];
    if (w.state === "claimed") {
      if (gt.push(ge(`${F.name} record · ${Je}`)), w.inscription !== void 0 && gt.push(Ht(`/i/${w.inscription}`)), gt.push(C("p", w.holds === !1 ? "You sent this record to another wallet, so your player has gone back to plain. Whoever holds it keeps a record that still names you." : w.holds === null || w.holds === void 0 ? `Yours: Xtrata inscription #${w.inscription}.` : `Yours for good: Xtrata inscription #${w.inscription}. It gives your player its ${F.name} colours.`, w.holds === !1 ? "ppp-mute" : "ppp-ok")), w.inscription !== void 0) {
        const He = C("p");
        He.append(Yt("Open it full screen ↗", `/i/${w.inscription}`)), gt.push(He);
      }
      if (w.sendTx) {
        const He = C("p", "Your record is on its way to its new address. About a minute. ", "ppp-cyan");
        He.append(Yt("View", Vt(w.sendTx))), gt.push(He);
      } else if (w.holds === !0 && w.inscription !== void 0) {
        const He = C("details", "", "ppp-award__send"), ke = document.createElement("input");
        ke.type = "text", ke.placeholder = "SP… address to send it to", ke.autocomplete = "off", ke.spellcheck = !1, ke.setAttribute("aria-label", "Address to send your record to");
        const Ct = Fe("Send my record…", () => void c.sendAward(ke.value), "");
        Ct.disabled = !!l.busy, He.append(
          C("summary", "Send this record to someone"),
          C("p", "It is yours to give or sell. Whoever holds it keeps a record that still names you, and your player goes back to plain without it. This cannot be undone.", "ppp-mute"),
          ke,
          Ct
        ), gt.push(He);
      }
    } else if (w.claimTx) {
      gt.push(ge(`${F.name} record · ${Je}`));
      const He = C("p", "Your record is being made: written to Xtrata with your plaque on it. About a minute. ", "ppp-cyan");
      He.append(Yt("View", Vt(w.claimTx))), gt.push(He);
    } else if (w.state === "ready") {
      gt.push(ge(`${F.name} record · ${Je}`));
      const He = typeof w.name == "string" && w.name ? w.name : null, ke = new URLSearchParams({ n: String(w.number), a: h, ...He ? { b: He } : {}, p: String(w.need), s: Iy(zg, w.number, h) });
      gt.push(Ht(`/awards/${F.id}#${ke}`)), gt.push(C("p", `Your ${F.name} record is ready. You have paid artists for ${(Ye = w.need) == null ? void 0 : Ye.toLocaleString()} plays: that makes you an Xtrata Music Hero.`));
      const Ct = C("div", "", "ppp-award__row");
      He ? (gt.push(C("p", `Its plaque will carry ${He} beside your player’s address. What is on it cannot be changed afterwards.`, "ppp-mute")), Ct.append(Fe("Claim my record", () => {
        ie = !0, c.claimAward("auto");
      }, "primary"), Fe("Use my address only", () => {
        ie = !0, c.claimAward("none");
      }, "quiet"))) : w.name === null ? (gt.push(C("p", "Its plaque will carry your player’s address. Want a .btc name on it? Link a wallet that has one (see “Make it yours” below), then check again. What is on it cannot be changed afterwards.", "ppp-mute")), Ct.append(Fe("Claim my record", () => {
        ie = !0, c.claimAward("none");
      }, "primary"), Fe("Check for a name again", () => void c.awardRefresh(), "quiet"))) : (gt.push(C("p", "Could not check for a .btc name just now. Check again, or claim with your player’s address alone.", "ppp-warn")), Ct.append(Fe("Check for a name again", () => void c.awardRefresh(), "primary"), Fe("Claim with my address only", () => void c.claimAward("none"), "quiet"))), Ct.querySelectorAll("button").forEach((Jt) => {
        Jt.disabled = !!l.busy;
      }), gt.push(Ct, C("p", "Free to claim: your player pays only a tiny network fee.", "ppp-mute"));
    } else if (w.state === "earning" && w.have !== void 0 && w.need) {
      gt.push(ge(`${w.have.toLocaleString()} of ${w.need.toLocaleString()} paid plays`));
      const He = C("div", "", "ppp-award__bar"), ke = document.createElement("i");
      ke.style.width = `${Math.min(100, Math.round(w.have / w.need * 100))}%`, He.append(ke);
      const Ct = w.need - w.have;
      gt.push(He, C("p", `${Ct.toLocaleString()} more ${Ct === 1 ? "play" : "plays"} and your ${F.name} record is yours to claim.`, "ppp-mute"));
    } else
      gt.push(ge(`${F.name} record · ${Je}`)), gt.push(C("p", w.state === "paused" ? "Claiming is paused for a moment. Your record is safe: try again later." : w.state === "class-full" || w.state === "not-open" ? "Claiming is not open for this record right now." : "Can’t check your award right now. Your plays still count: this updates by itself.", "ppp-mute"));
    p.replaceChildren(...gt);
  }
  function ji(l, p) {
    var ge;
    const w = document.querySelector(".ppp-skin");
    if (!w) return;
    if (!p && (Z != null && Z.showing()) && ((ge = l.award) != null && ge.cls) && fl(l.award.cls) && (l.busy || l.armed)) {
      const Je = ci(l.award.cls), Ht = C("span", "", "ppp-skin__t");
      Ht.append(C("b", `${Je.name} record · No. ${String(l.award.number ?? 0).padStart(4, "0")}`), C("span", "Xtrata Music Hero")), w.hidden = !1, w.replaceChildren(C("span", Je.mark, "ppp-skin__art ppp-skin__art--none"), Ht);
      return;
    }
    const h = !!p && (!!l.busy || l.armed);
    if (w.hidden = !h, !h || !p) {
      w.replaceChildren();
      return;
    }
    const F = kl(p.player.cover), se = F ? C("img", "", "ppp-skin__art") : C("span", "♪", "ppp-skin__art ppp-skin__art--none");
    F && (se.src = F, se.alt = "");
    const Se = C("span", "", "ppp-skin__t");
    Se.append(C("b", p.player.title), C("span", p.mode === "arrive" && p.from ? `A gift from ${p.from}` : p.player.subtitle || "Your album")), w.replaceChildren(se, Se);
  }
  function _u(l, p, w) {
    var Je, Ht, gt, Ye, He;
    const h = !!l.busy || l.armed, F = [...w];
    l.depositPending && l.arrival && F.push(H(l.arrival)), l.error ? F.push(C("p", l.error, l.error === Ql ? "ppp-warn" : "ppp-bad")) : l.message && !h ? F.push(C("p", l.message, "ppp-cyan")) : l.notice && F.push(C("p", l.notice, "ppp-warn")), p.mode === "open" && De && ((Je = l.likeFunds) != null && Je.album) && l.likeFunds.low && !l.likeFunds.pending && F.push(C("p", "Likes are paused: My player needs a few plays to sign them.", "ppp-warn"));
    let se = "Kept on this device with Face ID or your passkey. No app or account needed.", Se = null, ge = null;
    if (p.mode === "locked")
      Se = { label: "Continue listening", run: () => {
        Sn = Qn(), c.unlock();
      } }, ge = { label: "Use a different passkey", run: () => {
        Sn = null, c.unlock(!0);
      } };
    else if (p.mode === "arrive")
      if (l.step === "intro" && yl(Mt) && Mt.album === p.player.id) {
        const ke = window.XtrataRadio, Ct = Qr(p.player)[0], Jt = Mt.phase === "playing";
        Se = { label: Jt && !!((gt = (Ht = ke == null ? void 0 : ke.getState) == null ? void 0 : Ht.call(ke)) != null && gt.playing) ? "Pause" : Jt ? "Carry on" : "Play the first song", run: () => {
          var so, Ns;
          Jt ? (so = ke == null ? void 0 : ke.playPause) == null || so.call(ke) : Ct && ((Ns = ke == null ? void 0 : ke.playToken) == null || Ns.call(ke, Ct.id));
        } }, ge = { label: "Make my player and hear it all", run: () => void c.create() }, se = "The first song is free. Nothing to set up yet.";
      } else if (l.step === "intro") {
        const ke = Mt.phase === "done" && Mt.album === p.player.id;
        ke && !F.length && F.push(C("p", "That was the first song. Make your player to hear the rest: one tap with Face ID or your fingerprint.", "ppp-cyan")), Se = { label: ke ? "Keep listening" : "Open album", run: () => void c.create() }, ge = { label: "I've used Xtrata Music here before", run: () => void c.unlock(!0) };
      } else l.step === "locked" ? (Se = { label: "Open album", run: () => void c.unlock() }, ge = { label: "Use a different passkey", run: () => void c.unlock(!0) }) : l.step === "unsupported" ? F.push(C("p", "This browser cannot keep albums. Open the link in Safari or Chrome.", "ppp-warn")) : F.length || F.push(C("p", "Opening your album…", "ppp-cyan"));
    return {
      mode: p.mode,
      player: p.player,
      from: p.from,
      offered: p.offered,
      // A newcomer opening a gifted album: where they are, as three lights. Not for someone who already has a player.
      step: p.mode === "arrive" && l.step === "intro" ? 1 : void 0,
      plays: p.mode === "open" ? l.balance === void 0 ? null : l.giftPlays : void 0,
      playsComing: l.depositPending,
      status: F,
      primary: Se,
      secondary: ge,
      hint: Se ? se : void 0,
      asking: h,
      busy: !!l.busy,
      myPlays: ct(l),
      topUps: El,
      canMake: !!((He = (Ye = l.gate) == null ? void 0 : Ye.gifts) != null && He.admin)
    };
  }
  const ro = document.getElementById("findBox"), Qh = document.getElementById("findBody"), Ua = ro && Qh ? uT(Qh, {
    load: () => fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((l) => l.ok ? l.json() : Promise.reject(new Error("catalogue unavailable"))).then((l) => iT(l == null ? void 0 : l.tracks, (p, w) => ({ title: ty(p, Di(w.title) ? "" : w.title), artist: Qg(p, w.artist || "") }))),
    play: (l) => {
      var p, w;
      (w = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || w.call(p, l);
    },
    current: () => {
      var p, w, h, F;
      const l = Number((F = (h = (w = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : w.call(p)) == null ? void 0 : h.nowPlaying) == null ? void 0 : F.tokenId);
      return Number.isSafeInteger(l) ? l : null;
    },
    locked: () => {
      var l;
      return !!((l = c.snapshot().albumLock) != null && l.locked);
    },
    explicit: (l) => {
      var p, w;
      return !!((w = (p = window.XtrataRadio) == null ? void 0 : p.isExplicit) != null && w.call(p, l));
    },
    liked: (l) => tp().has(l),
    grid: document.documentElement.hasAttribute("data-skin"),
    // the new look lists artist names three across
    // ...and draws them in their own section of Browse, under the listener's albums
    artistsMount: document.documentElement.hasAttribute("data-skin") && document.getElementById("artistBox") || void 0,
    leaveAlbum: () => x(0)
  }) : null;
  ro == null || ro.addEventListener("toggle", () => {
    ro.open && (Ua == null || Ua.load());
  });
  let ep = "";
  const tp = () => {
    var p, w, h;
    const l = (h = (w = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : w.call(p)) == null ? void 0 : h.likes;
    return new Set(Array.isArray(l) ? l.map((F) => Number(F == null ? void 0 : F.tokenId)).filter(Number.isSafeInteger) : []);
  }, np = () => {
    var p, w, h, F, se;
    if (!Ua || !(ro != null && ro.open)) return;
    const l = `${!!((p = c.snapshot().albumLock) != null && p.locked)}|${((se = (F = (h = (w = window.XtrataRadio) == null ? void 0 : w.getState) == null ? void 0 : h.call(w)) == null ? void 0 : F.nowPlaying) == null ? void 0 : se.tokenId) ?? ""}|${[...tp()].sort((Se, ge) => Se - ge).join(",")}`;
    l !== ep && (ep = l, Ua.refresh());
  }, Mu = /* @__PURE__ */ new Map();
  let rp = !1;
  const sp = () => {
    const l = window.XtrataRadio;
    return l != null && l.subscribe ? (l.subscribe((p) => {
      const w = p == null ? void 0 : p.nowPlaying;
      if (w && Number.isSafeInteger(Number(w.tokenId)) && Mu.set(Number(w.tokenId), { title: w.title || void 0, artist: w.artist || void 0 }), np(), Ee) {
        const h = `${(w == null ? void 0 : w.tokenId) ?? ""}|${!!(p != null && p.playing)}`;
        h !== Nn && (Nn = h, Xe(c.snapshot()));
      }
      if (yl(Mt)) {
        const h = !!(p != null && p.playing);
        U({ kind: "now", track: w && w.tokenId != null ? String(w.tokenId) : null, playing: h, at: Date.now() }), h !== rp && (rp = h, Xe(c.snapshot()));
      }
    }), !0) : !1;
  };
  if (!sp()) {
    const l = setInterval(() => {
      sp() && clearInterval(l);
    }, 500);
    setTimeout(() => clearInterval(l), 6e4);
  }
  window.addEventListener("xtrata:radio-listened", (l) => {
    const p = l.detail;
    if (yl(Mt) && U({ kind: "listened", at: Date.now() }), p && Number.isSafeInteger(p.song) && typeof p.id == "string" && /^[0-9a-f]{32}$/.test(p.id)) {
      os();
      const w = Ws(p.song, Mu.get(p.song));
      c.onListened({ song: p.song, id: p.id, title: w.title || void 0, artist: w.artist || void 0 });
    }
  }), window.addEventListener("xtrata:wallet-changed", () => void c.refresh()), document.addEventListener("visibilitychange", () => {
    document.hidden || c.refresh();
  }), setInterval(() => {
    !document.hidden && (t || c.snapshot().step !== "off") && c.refresh();
  }, 15e3), c.refresh();
}
const vT = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0ibTcgNyAxMCAxME0xNyA3IDcgMTciIHN0cm9rZT0iIzI0MjYyOSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==", AT = () => {
  const e = !!window.chrome, t = window.navigator, n = t.vendor, r = typeof window.opr < "u", s = t.userAgent.includes("Edge"), o = /CriOS/.exec(t.userAgent), i = t.userAgent.includes("Mobile");
  return o ? !1 : e !== null && typeof e < "u" && n === "Google Inc." && r === !1 && s === !1 && i === !1;
}, ET = () => AT() ? "Chrome" : window.navigator.userAgent.includes("Firefox") ? "Firefox" : null, kT = () => window.navigator.userAgent.includes("Mobile") ? window.navigator.userAgent.includes("iPhone") ? "IOS" : "Android" : null, $T = '*,:after,:before{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;border:0 solid #e5e7eb;box-sizing:border-box}::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;}/*! tailwindcss v3.4.14 | MIT License | https://tailwindcss.com*/:after,:before{--tw-content:""}:host,html{-webkit-text-size-adjust:100%;font-feature-settings:normal;-webkit-tap-highlight-color:transparent;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-variation-settings:normal;line-height:1.5;-moz-tab-size:4;tab-size:4}body{line-height:inherit;margin:0}hr{border-top-width:1px;color:inherit;height:0}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-feature-settings:normal;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-size:1em;font-variation-settings:normal}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{border-collapse:collapse;border-color:inherit;text-indent:0}button,input,optgroup,select,textarea{font-feature-settings:inherit;color:inherit;font-family:inherit;font-size:100%;font-variation-settings:inherit;font-weight:inherit;letter-spacing:inherit;line-height:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dd,dl,fieldset,figure,h1,h2,h3,h4,h5,h6,hr,p,pre{margin:0}fieldset,legend{padding:0}menu,ol,ul{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{color:#9ca3af;opacity:1}[role=button],button{cursor:pointer}:disabled{cursor:default}audio,canvas,embed,iframe,img,object,svg,video{display:block;vertical-align:middle}img,video{height:auto;max-width:100%}[hidden]:where(:not([hidden=until-found])){display:none}:host{all:initial}.modal-container{color:#74777d;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol}.modal-body{-ms-overflow-style:none;scrollbar-width:none}.modal-body::-webkit-scrollbar{display:none}.sr-only{clip:rect(0,0,0,0);border-width:0;height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.static{position:static}.fixed{position:fixed}.inset-0{inset:0}.z-\\[8999\\]{z-index:8999}.z-\\[9000\\]{z-index:9000}.mx-auto{margin-left:auto;margin-right:auto}.mb-4{margin-bottom:1rem}.mb-5{margin-bottom:1.25rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.box-border{box-sizing:border-box}.flex{display:flex}.aspect-square{aspect-ratio:1/1}.h-full{height:100%}.max-h-\\[calc\\(100\\%-24px\\)\\]{max-height:calc(100% - 24px)}.w-full{width:100%}.max-w-full{max-width:100%}.flex-1{flex:1 1 0%}.basis-9{flex-basis:2.25rem}.cursor-default{cursor:default}.cursor-pointer{cursor:pointer}.flex-col{flex-direction:column}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-between{justify-content:space-between}.gap-3{gap:.75rem}.space-x-\\[5px\\]>:not([hidden])~:not([hidden]){--tw-space-x-reverse:0;margin-left:calc(5px*(1 - var(--tw-space-x-reverse)));margin-right:calc(5px*var(--tw-space-x-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(.75rem*var(--tw-space-y-reverse));margin-top:calc(.75rem*(1 - var(--tw-space-y-reverse)))}.space-y-\\[10px\\]>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(10px*var(--tw-space-y-reverse));margin-top:calc(10px*(1 - var(--tw-space-y-reverse)))}.overflow-hidden{overflow:hidden}.overflow-y-scroll{overflow-y:scroll}.rounded-2xl{border-radius:1rem}.rounded-\\[10px\\]{border-radius:10px}.rounded-full{border-radius:9999px}.rounded-xl{border-radius:.75rem}.rounded-b-none{border-bottom-left-radius:0;border-bottom-right-radius:0}.border{border-width:1px}.border-\\[\\#333\\]{--tw-border-opacity:1;border-color:rgb(51 51 51/var(--tw-border-opacity))}.border-\\[\\#EFEFF2\\]{--tw-border-opacity:1;border-color:rgb(239 239 242/var(--tw-border-opacity))}.bg-\\[\\#00000040\\]{background-color:#00000040}.bg-\\[\\#323232\\]{--tw-bg-opacity:1;background-color:rgb(50 50 50/var(--tw-bg-opacity))}.bg-gray-200{--tw-bg-opacity:1;background-color:rgb(229 231 235/var(--tw-bg-opacity))}.bg-gray-700{--tw-bg-opacity:1;background-color:rgb(55 65 81/var(--tw-bg-opacity))}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity:1;background-color:rgb(255 255 255/var(--tw-bg-opacity))}.p-1{padding:.25rem}.p-6{padding:1.5rem}.p-\\[14px\\]{padding:14px}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.py-1\\.5{padding-bottom:.375rem;padding-top:.375rem}.py-2{padding-bottom:.5rem;padding-top:.5rem}.align-text-bottom{vertical-align:text-bottom}.text-\\[9px\\]{font-size:9px}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-medium{font-weight:500}.leading-snug{line-height:1.375}.text-\\[\\#242629\\]{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.text-\\[\\#EFEFEF\\]{--tw-text-opacity:1;color:rgb(239 239 239/var(--tw-text-opacity))}.text-gray-500{--tw-text-opacity:1;color:rgb(107 114 128/var(--tw-text-opacity))}.shadow{--tw-shadow:0 1px 3px 0 rgba(0,0,0,.1),0 1px 2px -1px rgba(0,0,0,.1);--tw-shadow-colored:0 1px 3px 0 var(--tw-shadow-color),0 1px 2px -1px var(--tw-shadow-color)}.shadow,.shadow-\\[0_1px_2px_0_\\#0000000A\\]{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-\\[0_1px_2px_0_\\#0000000A\\]{--tw-shadow:0 1px 2px 0 #0000000a;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.shadow-\\[0_4px_5px_0_\\#00000005\\2c 0_16px_40px_0_\\#00000014\\]{--tw-shadow:0 4px 5px 0 #00000005,0 16px 40px 0 #00000014;--tw-shadow-colored:0 4px 5px 0 var(--tw-shadow-color),0 16px 40px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.outline-\\[\\#FFBD7A\\]{outline-color:#ffbd7a}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-duration:.15s;transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1)}.transition-colors{transition-duration:.15s;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity,1);transform:translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0) scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1)) rotate(var(--tw-enter-rotate,0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity,1);transform:translate3d(var(--tw-exit-translate-x,0),var(--tw-exit-translate-y,0),0) scale3d(var(--tw-exit-scale,1),var(--tw-exit-scale,1),var(--tw-exit-scale,1)) rotate(var(--tw-exit-rotate,0))}}.animate-in{--tw-enter-opacity:initial;--tw-enter-scale:initial;--tw-enter-rotate:initial;--tw-enter-translate-x:initial;--tw-enter-translate-y:initial;animation-duration:.15s;animation-name:enter}.fade-in{--tw-enter-opacity:0}.slide-in-from-bottom{--tw-enter-translate-y:100%}.hover\\:bg-\\[\\#0C0C0D\\]:hover{--tw-bg-opacity:1;background-color:rgb(12 12 13/var(--tw-bg-opacity))}.hover\\:bg-gray-100:hover{--tw-bg-opacity:1;background-color:rgb(243 244 246/var(--tw-bg-opacity))}.hover\\:text-\\[\\#242629\\]:hover{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.hover\\:text-white:hover{--tw-text-opacity:1;color:rgb(255 255 255/var(--tw-text-opacity))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover{--tw-shadow:0 1px 2px 0 #00000010;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover,.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{--tw-shadow:0 8px 16px 0 #00000020;--tw-shadow-colored:0 8px 16px 0 var(--tw-shadow-color)}.focus\\:underline:focus{text-decoration-line:underline}.focus\\:outline:focus{outline-style:solid}.focus\\:outline-\\[3px\\]:focus{outline-width:3px}.active\\:scale-95:active{--tw-scale-x:.95;--tw-scale-y:.95;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@media (min-width:768px){.md\\:max-h-\\[calc\\(100\\%-48px\\)\\]{max-height:calc(100% - 48px)}.md\\:w-\\[400px\\]{width:400px}.md\\:items-center{align-items:center}.md\\:justify-center{justify-content:center}.md\\:rounded-b-2xl{border-bottom-left-radius:1rem;border-bottom-right-radius:1rem}.md\\:zoom-in-50{--tw-enter-scale:.5}.md\\:slide-in-from-bottom-0{--tw-enter-translate-y:0px}}', O1 = class {
  constructor(e) {
    u8(this, e), this.defaultProviders = void 0, this.installedProviders = void 0, this.persistSelection = void 0, this.callback = void 0, this.cancelCallback = void 0;
  }
  handleSelectProvider(e) {
    this.persistSelection && T3(e), this.callback(gu(e));
  }
  handleCloseModal() {
    this.cancelCallback();
  }
  // todo: nice to have:
  // getComment(provider: WebBTCProvider, browser: string, isMobile?: string) {
  //   if (!provider) return null;
  //   const hasExtension = this.getBrowserUrl(provider);
  //   const hasMobile = this.getMobileUrl(provider);
  //   if (isMobile && hasExtension && !hasMobile) return 'Extension Only';
  //   if (!isMobile && !hasExtension && hasMobile) return 'Mobile Only';
  //   if (!isMobile && !browser) return 'Current browser not supported';
  //   return null;
  // }
  getBrowserUrl(e) {
    var t;
    return (t = e.chromeWebStoreUrl) !== null && t !== void 0 ? t : e.mozillaAddOnsUrl;
  }
  getMobileUrl(e) {
    var t;
    return (t = e.iOSAppStoreUrl) !== null && t !== void 0 ? t : e.googlePlayStoreUrl;
  }
  getInstallUrl(e, t, n) {
    var r, s, o, i, a, c, d, f, u, g;
    return n === "IOS" ? (s = (r = e.iOSAppStoreUrl) !== null && r !== void 0 ? r : this.getBrowserUrl(e)) !== null && s !== void 0 ? s : e.webUrl : t === "Chrome" ? (i = (o = e.chromeWebStoreUrl) !== null && o !== void 0 ? o : this.getMobileUrl(e)) !== null && i !== void 0 ? i : e.webUrl : t === "Firefox" ? (c = (a = e.mozillaAddOnsUrl) !== null && a !== void 0 ? a : this.getMobileUrl(e)) !== null && c !== void 0 ? c : e.webUrl : n === "Android" ? (f = (d = e.googlePlayStoreUrl) !== null && d !== void 0 ? d : this.getBrowserUrl(e)) !== null && f !== void 0 ? f : e.webUrl : (g = (u = this.getBrowserUrl(e)) !== null && u !== void 0 ? u : e.webUrl) !== null && g !== void 0 ? g : this.getMobileUrl(e);
  }
  render() {
    const e = ET(), t = kT(), n = this.defaultProviders.filter(
      (o) => this.installedProviders.findIndex((i) => i.id === o.id) === -1
      // keep providers NOT already in installed list
    ), r = this.installedProviders.length > 0, s = n.length > 0;
    return Qe("div", { class: "modal-container animate-in fade-in fixed inset-0 z-[8999] box-border flex h-full w-full items-end bg-[#00000040] md:items-center md:justify-center" }, Qe("div", { class: "fixed inset-0 z-[8999]", onClick: () => this.handleCloseModal() }), Qe("div", { class: "modal-body animate-in md:zoom-in-50 slide-in-from-bottom md:slide-in-from-bottom-0 z-[9000] box-border flex max-h-[calc(100%-24px)] w-full max-w-full cursor-default flex-col overflow-y-scroll rounded-2xl rounded-b-none bg-white p-6 text-sm leading-snug shadow-[0_4px_5px_0_#00000005,0_16px_40px_0_#00000014] md:max-h-[calc(100%-48px)] md:w-[400px] md:rounded-b-2xl" }, Qe("div", { class: "flex flex-col space-y-[10px]" }, Qe("div", { class: "flex items-center" }, Qe("div", { class: "flex-1 text-xl font-medium text-[#242629]" }, "Connect a wallet"), Qe("button", { class: "rounded-full bg-transparent p-1 transition-colors hover:bg-gray-100 active:scale-95", onClick: () => this.handleCloseModal() }, Qe("span", { class: "sr-only" }, "Close popup"), Qe("img", { src: vT }))), r ? Qe("p", null, "Select the wallet you want to connect to.") : Qe("p", null, "You don't have any wallets in your browser that support this app. You need to install a wallet to proceed.")), !t && !e && Qe("div", { class: "mx-auto mt-4 rounded-xl bg-gray-200 px-3 py-1.5 text-sm font-medium text-gray-500" }, "Unfortunately, your browser isn't supported"), r && Qe("div", { class: "mt-6" }, Qe("p", { class: "mb-4 text-sm font-medium" }, "Installed wallets"), Qe("ul", { class: "space-y-3" }, this.installedProviders.map((o) => Qe("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, Qe("div", { class: "aspect-square basis-9 overflow-hidden" }, Qe("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), Qe("div", { class: "flex-1" }, Qe("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && Qe("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), Qe("button", { class: "rounded-[10px] border border-[#333] bg-[#323232] px-4 py-2 text-sm font-medium text-[#EFEFEF] shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-all hover:bg-[#0C0C0D] hover:text-white hover:shadow-[0_8px_16px_0_#00000020] focus:outline focus:outline-[3px] active:scale-95", onClick: () => this.handleSelectProvider(o.id) }, "Connect"))))), s && Qe("div", { class: "mt-6" }, r ? Qe("p", { class: "mb-4 text-sm font-medium" }, "Other wallets") : Qe("div", { class: "mb-5 flex justify-between" }, Qe("p", { class: "text-sm font-medium" }, "Recommended wallets"), Qe("a", { class: "flex cursor-pointer items-center space-x-[5px] text-xs transition-colors hover:text-[#242629] hover:underline focus:underline", href: "https://docs.hiro.so/what-is-a-wallet", rel: "noopener noreferrer", target: "_blank" }, Qe("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 16 16", fill: "none" }, Qe("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M8.006 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" }), Qe("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M5.97 5.9a2.1 2.1 0 0 1 4.08.7c0 1.4-2.1 2.1-2.1 2.1M8.006 11.5h.01" })), Qe("p", null, "What is a wallet? ", Qe("span", { class: "align-text-bottom text-[9px]" }, "↗")))), Qe("ul", { class: "space-y-3" }, n.map((o) => Qe("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, Qe("div", { class: "aspect-square basis-9 overflow-hidden" }, Qe("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), Qe("div", { class: "flex-1" }, Qe("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && Qe("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), this.getInstallUrl(o, e, t) && Qe("a", { class: "rounded-[10px] border border-[#EFEFF2] px-4 py-2 text-sm font-medium shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-colors hover:text-[#242629] hover:shadow-[0_1px_2px_0_#00000010] focus:outline focus:outline-[3px] active:scale-95", href: this.getInstallUrl(o, e, t), rel: "noopener noreferrer", target: "_blank" }, o.id === "AsignaProvider" ? "Open" : "Install", " →")))))));
  }
  static get assetsDirs() {
    return ["assets"];
  }
  get modalEl() {
    return Gk(this);
  }
};
O1.style = $T;
const IT = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  connect_modal: O1
}, Symbol.toStringTag, { value: "Module" }));

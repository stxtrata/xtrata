var J2 = Object.defineProperty;
var Q2 = (t, e, n) => e in t ? J2(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var cc = (t, e, n) => Q2(t, typeof e != "symbol" ? e + "" : e, n);
var br = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function $m(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
function Im(t) {
  if (t.__esModule) return t;
  var e = t.default;
  if (typeof e == "function") {
    var n = function r() {
      return this instanceof r ? Reflect.construct(e, arguments, this.constructor) : e.apply(this, arguments);
    };
    n.prototype = e.prototype;
  } else n = {};
  return Object.defineProperty(n, "__esModule", { value: !0 }), Object.keys(t).forEach(function(r) {
    var s = Object.getOwnPropertyDescriptor(t, r);
    Object.defineProperty(n, r, s.get ? s : {
      enumerable: !0,
      get: function() {
        return t[r];
      }
    });
  }), n;
}
(function() {
  (function(t) {
    (function(e) {
      var n = typeof globalThis < "u" && globalThis || typeof t < "u" && t || // eslint-disable-next-line no-undef
      typeof br < "u" && br || {}, r = {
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
      function s(b) {
        return b && DataView.prototype.isPrototypeOf(b);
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
        ], i = ArrayBuffer.isView || function(b) {
          return b && o.indexOf(Object.prototype.toString.call(b)) > -1;
        };
      function c(b) {
        if (typeof b != "string" && (b = String(b)), /[^a-z0-9\-#$%&'*+.^_`|~!]/i.test(b) || b === "")
          throw new TypeError('Invalid character in header field name: "' + b + '"');
        return b.toLowerCase();
      }
      function a(b) {
        return typeof b != "string" && (b = String(b)), b;
      }
      function d(b) {
        var N = {
          next: function() {
            var K = b.shift();
            return { done: K === void 0, value: K };
          }
        };
        return r.iterable && (N[Symbol.iterator] = function() {
          return N;
        }), N;
      }
      function h(b) {
        this.map = {}, b instanceof h ? b.forEach(function(N, K) {
          this.append(K, N);
        }, this) : Array.isArray(b) ? b.forEach(function(N) {
          if (N.length != 2)
            throw new TypeError("Headers constructor: expected name/value pair to be length 2, found" + N.length);
          this.append(N[0], N[1]);
        }, this) : b && Object.getOwnPropertyNames(b).forEach(function(N) {
          this.append(N, b[N]);
        }, this);
      }
      h.prototype.append = function(b, N) {
        b = c(b), N = a(N);
        var K = this.map[b];
        this.map[b] = K ? K + ", " + N : N;
      }, h.prototype.delete = function(b) {
        delete this.map[c(b)];
      }, h.prototype.get = function(b) {
        return b = c(b), this.has(b) ? this.map[b] : null;
      }, h.prototype.has = function(b) {
        return this.map.hasOwnProperty(c(b));
      }, h.prototype.set = function(b, N) {
        this.map[c(b)] = a(N);
      }, h.prototype.forEach = function(b, N) {
        for (var K in this.map)
          this.map.hasOwnProperty(K) && b.call(N, this.map[K], K, this);
      }, h.prototype.keys = function() {
        var b = [];
        return this.forEach(function(N, K) {
          b.push(K);
        }), d(b);
      }, h.prototype.values = function() {
        var b = [];
        return this.forEach(function(N) {
          b.push(N);
        }), d(b);
      }, h.prototype.entries = function() {
        var b = [];
        return this.forEach(function(N, K) {
          b.push([K, N]);
        }), d(b);
      }, r.iterable && (h.prototype[Symbol.iterator] = h.prototype.entries);
      function u(b) {
        if (!b._noBody) {
          if (b.bodyUsed)
            return Promise.reject(new TypeError("Already read"));
          b.bodyUsed = !0;
        }
      }
      function g(b) {
        return new Promise(function(N, K) {
          b.onload = function() {
            N(b.result);
          }, b.onerror = function() {
            K(b.error);
          };
        });
      }
      function w(b) {
        var N = new FileReader(), K = g(N);
        return N.readAsArrayBuffer(b), K;
      }
      function v(b) {
        var N = new FileReader(), K = g(N), P = /charset=([A-Za-z0-9_-]+)/.exec(b.type), ot = P ? P[1] : "utf-8";
        return N.readAsText(b, ot), K;
      }
      function y(b) {
        for (var N = new Uint8Array(b), K = new Array(N.length), P = 0; P < N.length; P++)
          K[P] = String.fromCharCode(N[P]);
        return K.join("");
      }
      function E(b) {
        if (b.slice)
          return b.slice(0);
        var N = new Uint8Array(b.byteLength);
        return N.set(new Uint8Array(b)), N.buffer;
      }
      function U() {
        return this.bodyUsed = !1, this._initBody = function(b) {
          this.bodyUsed = this.bodyUsed, this._bodyInit = b, b ? typeof b == "string" ? this._bodyText = b : r.blob && Blob.prototype.isPrototypeOf(b) ? this._bodyBlob = b : r.formData && FormData.prototype.isPrototypeOf(b) ? this._bodyFormData = b : r.searchParams && URLSearchParams.prototype.isPrototypeOf(b) ? this._bodyText = b.toString() : r.arrayBuffer && r.blob && s(b) ? (this._bodyArrayBuffer = E(b.buffer), this._bodyInit = new Blob([this._bodyArrayBuffer])) : r.arrayBuffer && (ArrayBuffer.prototype.isPrototypeOf(b) || i(b)) ? this._bodyArrayBuffer = E(b) : this._bodyText = b = Object.prototype.toString.call(b) : (this._noBody = !0, this._bodyText = ""), this.headers.get("content-type") || (typeof b == "string" ? this.headers.set("content-type", "text/plain;charset=UTF-8") : this._bodyBlob && this._bodyBlob.type ? this.headers.set("content-type", this._bodyBlob.type) : r.searchParams && URLSearchParams.prototype.isPrototypeOf(b) && this.headers.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"));
        }, r.blob && (this.blob = function() {
          var b = u(this);
          if (b)
            return b;
          if (this._bodyBlob)
            return Promise.resolve(this._bodyBlob);
          if (this._bodyArrayBuffer)
            return Promise.resolve(new Blob([this._bodyArrayBuffer]));
          if (this._bodyFormData)
            throw new Error("could not read FormData body as blob");
          return Promise.resolve(new Blob([this._bodyText]));
        }), this.arrayBuffer = function() {
          if (this._bodyArrayBuffer) {
            var b = u(this);
            return b || (ArrayBuffer.isView(this._bodyArrayBuffer) ? Promise.resolve(
              this._bodyArrayBuffer.buffer.slice(
                this._bodyArrayBuffer.byteOffset,
                this._bodyArrayBuffer.byteOffset + this._bodyArrayBuffer.byteLength
              )
            ) : Promise.resolve(this._bodyArrayBuffer));
          } else {
            if (r.blob)
              return this.blob().then(w);
            throw new Error("could not read as ArrayBuffer");
          }
        }, this.text = function() {
          var b = u(this);
          if (b)
            return b;
          if (this._bodyBlob)
            return v(this._bodyBlob);
          if (this._bodyArrayBuffer)
            return Promise.resolve(y(this._bodyArrayBuffer));
          if (this._bodyFormData)
            throw new Error("could not read FormData body as text");
          return Promise.resolve(this._bodyText);
        }, r.formData && (this.formData = function() {
          return this.text().then(M);
        }), this.json = function() {
          return this.text().then(JSON.parse);
        }, this;
      }
      var F = ["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"];
      function k(b) {
        var N = b.toUpperCase();
        return F.indexOf(N) > -1 ? N : b;
      }
      function $(b, N) {
        if (!(this instanceof $))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        N = N || {};
        var K = N.body;
        if (b instanceof $) {
          if (b.bodyUsed)
            throw new TypeError("Already read");
          this.url = b.url, this.credentials = b.credentials, N.headers || (this.headers = new h(b.headers)), this.method = b.method, this.mode = b.mode, this.signal = b.signal, !K && b._bodyInit != null && (K = b._bodyInit, b.bodyUsed = !0);
        } else
          this.url = String(b);
        if (this.credentials = N.credentials || this.credentials || "same-origin", (N.headers || !this.headers) && (this.headers = new h(N.headers)), this.method = k(N.method || this.method || "GET"), this.mode = N.mode || this.mode || null, this.signal = N.signal || this.signal || function() {
          if ("AbortController" in n) {
            var Q = new AbortController();
            return Q.signal;
          }
        }(), this.referrer = null, (this.method === "GET" || this.method === "HEAD") && K)
          throw new TypeError("Body not allowed for GET or HEAD requests");
        if (this._initBody(K), (this.method === "GET" || this.method === "HEAD") && (N.cache === "no-store" || N.cache === "no-cache")) {
          var P = /([?&])_=[^&]*/;
          if (P.test(this.url))
            this.url = this.url.replace(P, "$1_=" + (/* @__PURE__ */ new Date()).getTime());
          else {
            var ot = /\?/;
            this.url += (ot.test(this.url) ? "&" : "?") + "_=" + (/* @__PURE__ */ new Date()).getTime();
          }
        }
      }
      $.prototype.clone = function() {
        return new $(this, { body: this._bodyInit });
      };
      function M(b) {
        var N = new FormData();
        return b.trim().split("&").forEach(function(K) {
          if (K) {
            var P = K.split("="), ot = P.shift().replace(/\+/g, " "), Q = P.join("=").replace(/\+/g, " ");
            N.append(decodeURIComponent(ot), decodeURIComponent(Q));
          }
        }), N;
      }
      function tt(b) {
        var N = new h(), K = b.replace(/\r?\n[\t ]+/g, " ");
        return K.split("\r").map(function(P) {
          return P.indexOf(`
`) === 0 ? P.substr(1, P.length) : P;
        }).forEach(function(P) {
          var ot = P.split(":"), Q = ot.shift().trim();
          if (Q) {
            var Yt = ot.join(":").trim();
            try {
              N.append(Q, Yt);
            } catch (Ot) {
              console.warn("Response " + Ot.message);
            }
          }
        }), N;
      }
      U.call($.prototype);
      function it(b, N) {
        if (!(this instanceof it))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        if (N || (N = {}), this.type = "default", this.status = N.status === void 0 ? 200 : N.status, this.status < 200 || this.status > 599)
          throw new RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");
        this.ok = this.status >= 200 && this.status < 300, this.statusText = N.statusText === void 0 ? "" : "" + N.statusText, this.headers = new h(N.headers), this.url = N.url || "", this._initBody(b);
      }
      U.call(it.prototype), it.prototype.clone = function() {
        return new it(this._bodyInit, {
          status: this.status,
          statusText: this.statusText,
          headers: new h(this.headers),
          url: this.url
        });
      }, it.error = function() {
        var b = new it(null, { status: 200, statusText: "" });
        return b.ok = !1, b.status = 0, b.type = "error", b;
      };
      var nt = [301, 302, 303, 307, 308];
      it.redirect = function(b, N) {
        if (nt.indexOf(N) === -1)
          throw new RangeError("Invalid status code");
        return new it(null, { status: N, headers: { location: b } });
      }, e.DOMException = n.DOMException;
      try {
        new e.DOMException();
      } catch {
        e.DOMException = function(N, K) {
          this.message = N, this.name = K;
          var P = Error(N);
          this.stack = P.stack;
        }, e.DOMException.prototype = Object.create(Error.prototype), e.DOMException.prototype.constructor = e.DOMException;
      }
      function j(b, N) {
        return new Promise(function(K, P) {
          var ot = new $(b, N);
          if (ot.signal && ot.signal.aborted)
            return P(new e.DOMException("Aborted", "AbortError"));
          var Q = new XMLHttpRequest();
          function Yt() {
            Q.abort();
          }
          Q.onload = function() {
            var L = {
              statusText: Q.statusText,
              headers: tt(Q.getAllResponseHeaders() || "")
            };
            ot.url.indexOf("file://") === 0 && (Q.status < 200 || Q.status > 599) ? L.status = 200 : L.status = Q.status, L.url = "responseURL" in Q ? Q.responseURL : L.headers.get("X-Request-URL");
            var B = "response" in Q ? Q.response : Q.responseText;
            setTimeout(function() {
              K(new it(B, L));
            }, 0);
          }, Q.onerror = function() {
            setTimeout(function() {
              P(new TypeError("Network request failed"));
            }, 0);
          }, Q.ontimeout = function() {
            setTimeout(function() {
              P(new TypeError("Network request timed out"));
            }, 0);
          }, Q.onabort = function() {
            setTimeout(function() {
              P(new e.DOMException("Aborted", "AbortError"));
            }, 0);
          };
          function Ot(L) {
            try {
              return L === "" && n.location.href ? n.location.href : L;
            } catch {
              return L;
            }
          }
          if (Q.open(ot.method, Ot(ot.url), !0), ot.credentials === "include" ? Q.withCredentials = !0 : ot.credentials === "omit" && (Q.withCredentials = !1), "responseType" in Q && (r.blob ? Q.responseType = "blob" : r.arrayBuffer && (Q.responseType = "arraybuffer")), N && typeof N.headers == "object" && !(N.headers instanceof h || n.Headers && N.headers instanceof n.Headers)) {
            var rt = [];
            Object.getOwnPropertyNames(N.headers).forEach(function(L) {
              rt.push(c(L)), Q.setRequestHeader(L, a(N.headers[L]));
            }), ot.headers.forEach(function(L, B) {
              rt.indexOf(B) === -1 && Q.setRequestHeader(B, L);
            });
          } else
            ot.headers.forEach(function(L, B) {
              Q.setRequestHeader(B, L);
            });
          ot.signal && (ot.signal.addEventListener("abort", Yt), Q.onreadystatechange = function() {
            Q.readyState === 4 && ot.signal.removeEventListener("abort", Yt);
          }), Q.send(typeof ot._bodyInit > "u" ? null : ot._bodyInit);
        });
      }
      return j.polyfill = !0, n.fetch || (n.fetch = j, n.Headers = h, n.Request = $, n.Response = it), e.Headers = h, e.Request = $, e.Response = it, e.fetch = j, Object.defineProperty(e, "__esModule", { value: !0 }), e;
    })({});
  })(typeof self < "u" ? self : br);
})();
const tS = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function eS(t, e) {
  const n = {};
  return Object.assign(n, tS, e), await fetch(t, n);
}
function nS(t) {
  let e = eS, n = [];
  return t.length > 0 && typeof t[0] == "function" && (e = t.shift()), t.length > 0 && (n = t), { fetchLib: e, middlewares: n };
}
function rS(...t) {
  const { fetchLib: e, middlewares: n } = nS(t);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const a of n)
      typeof a.pre == "function" && (i = await Promise.resolve(a.pre({
        fetch: e,
        ...i
      })) ?? i);
    let c = await e(i.url, i.init);
    for (const a of n)
      typeof a.post == "function" && (c = await Promise.resolve(a.post({
        fetch: e,
        url: i.url,
        init: i.init,
        response: (c == null ? void 0 : c.clone()) ?? c
      })) ?? c);
    return c;
  };
}
var Ca;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Ca || (Ca = {}));
var Ci;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Ci || (Ci = {}));
var S0;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(S0 || (S0 = {}));
const oS = "https://api.mainnet.hiro.so", sS = "https://api.testnet.hiro.so", iS = "http://localhost:3999", aS = ["mainnet", "testnet", "devnet", "mocknet"];
let Ta = class {
  constructor(e) {
    this.version = Ci.Mainnet, this.chainId = Ca.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === Ci.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = e.url, this.fetchFn = e.fetchFn ?? rS();
  }
  getNameInfo(e) {
    const n = `${this.bnsLookupUrl}/v1/names/${e}`;
    return this.fetchFn(n).then((r) => {
      if (r.status === 404)
        throw new Error("Name not found");
      if (r.status !== 200)
        throw new Error(`Bad response status: ${r.status}`);
      return r.json();
    }).then((r) => r.address ? Object.assign({}, r, { address: r.address }) : r);
  }
};
Ta.fromName = (t) => {
  switch (t) {
    case "mainnet":
      return new Fl();
    case "testnet":
      return new cS();
    case "devnet":
      return new lS();
    case "mocknet":
      return new Lm();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${aS.join(", ")}`);
  }
};
Ta.fromNameOrNetwork = (t) => typeof t != "string" && "version" in t ? t : Ta.fromName(t);
let Fl = class extends Ta {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? oS,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Ci.Mainnet, this.chainId = Ca.Mainnet;
  }
}, cS = class extends Ta {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? sS,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Ci.Testnet, this.chainId = Ca.Testnet;
  }
}, Lm = class extends Ta {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? iS,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Ci.Testnet, this.chainId = Ca.Testnet;
  }
};
const lS = Lm, Cm = "xtrata.wallet.bridge.v1", uS = (t) => typeof t == "object" && t !== null && t.protocol === Cm, dS = (t) => uS(t) && t.kind === "response" && typeof t.id == "string" && t.id.length > 0 && typeof t.ok == "boolean", fS = () => {
  const t = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(t, (e) => e.toString(16).padStart(2, "0")).join("");
};
class lc extends Error {
  constructor(e, n) {
    super(n), this.code = e, this.name = "BridgeClientError";
  }
}
const x0 = 12e4;
class hS {
  constructor(e) {
    cc(this, "pending", /* @__PURE__ */ new Map());
    cc(this, "listenTarget");
    cc(this, "closed", !1);
    /**
     * Validate and route an incoming message.
     *
     * Three checks, all required:
     *  1. `event.origin` matches the wallet origin exactly — no prefix or suffix
     *     matching, since `https://wallet.xtrata.xyz.evil.com` would pass those.
     *  2. `event.source` is our iframe's window — origin alone is not enough, as
     *     any frame from that origin could otherwise answer.
     *  3. The id matches a request we actually sent, so an unsolicited or replayed
     *     response is dropped rather than resolving a stale caller.
     */
    cc(this, "onMessage", (e) => {
      if (e.origin !== this.options.walletOrigin || e.source !== this.options.frame.contentWindow || !dS(e.data)) return;
      const n = this.pending.get(e.data.id);
      if (n)
        if (this.pending.delete(e.data.id), clearTimeout(n.timer), e.data.ok)
          n.resolve(e.data.result);
        else {
          const r = e.data.error;
          n.reject(
            new lc("WALLET_ERROR", (r == null ? void 0 : r.message) ?? "The wallet rejected the request.")
          );
        }
    });
    this.options = e, this.listenTarget = e.listenTarget ?? window, this.listenTarget.addEventListener("message", this.onMessage);
  }
  /** Send a request and await its reply. */
  request(e, n) {
    if (this.closed)
      return Promise.reject(new lc("CLOSED", "Bridge client is closed."));
    const r = this.options.frame.contentWindow;
    if (!r)
      return Promise.reject(
        new lc("NO_FRAME", "Wallet iframe has no content window (not loaded?).")
      );
    const s = fS(), o = { protocol: Cm, kind: "request", id: s, method: e, params: n };
    return new Promise((i, c) => {
      const a = setTimeout(() => {
        this.pending.delete(s), c(
          new lc(
            "TIMEOUT",
            `Wallet did not answer "${e}" within ${this.options.timeoutMs ?? x0}ms.`
          )
        );
      }, this.options.timeoutMs ?? x0);
      this.pending.set(s, { resolve: i, reject: c, timer: a }), r.postMessage(o, this.options.walletOrigin);
    });
  }
  /** Drop the listener and fail everything outstanding. */
  close() {
    this.closed = !0, this.listenTarget.removeEventListener("message", this.onMessage);
    for (const [, e] of this.pending)
      clearTimeout(e.timer), e.reject(new lc("CLOSED", "Bridge client closed before the reply arrived."));
    this.pending.clear();
  }
  /** Outstanding request count. Test/diagnostic aid. */
  get pendingCount() {
    return this.pending.size;
  }
}
const pS = ["SP", "SM"], gS = ["ST", "SN"], yS = (t) => {
  const [e] = t.split(".");
  if (!e || e.length < 2)
    return null;
  const n = e.slice(0, 2).toUpperCase();
  return pS.includes(n) ? "mainnet" : gS.includes(n) ? "testnet" : null;
}, mS = () => {
  const t = /* @__PURE__ */ new Map();
  return {
    getItem: (e) => t.get(e) ?? null,
    setItem: (e, n) => {
      t.set(e, n);
    },
    removeItem: (e) => {
      t.delete(e);
    }
  };
}, wS = () => typeof window > "u" || !window.localStorage ? mS() : window.localStorage, gd = "xtrata.v15.1.wallet.session", v0 = "mainnet", Wl = { isConnected: !1 }, bS = (t) => t.address ? yS(t.address) ?? t.network : t.network, Tm = (t) => !t.isConnected || !t.address ? { ...Wl } : bS(t) !== v0 ? { ...Wl } : {
  isConnected: !0,
  address: t.address,
  network: v0,
  ...typeof t.publicKey == "string" && /^[0-9a-f]{66}$/i.test(t.publicKey) ? { publicKey: t.publicKey } : {}
}, SS = (t) => {
  if (!t)
    return { ...Wl };
  try {
    const e = JSON.parse(t);
    return Tm(e);
  } catch {
    return { ...Wl };
  }
}, xS = (t) => {
  const e = Tm(t);
  return JSON.stringify(e);
}, vS = (t) => {
  const e = wS();
  return {
    load: () => SS(e.getItem(gd)),
    save: (n) => {
      e.setItem(gd, xS(n));
    },
    clear: () => {
      e.removeItem(gd);
    }
  };
}, kS = "https://browser.blockstack.org/auth", AS = {
  "@type": "Person",
  "@context": "http://schema.org"
}, Nm = ["store_write"], ES = "blockstack-session", $S = {
  logLevel: "debug"
}, zi = {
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
Object.freeze(zi);
class Ka extends Error {
  constructor(e) {
    super();
    let n = e.message, r = `Error Code: ${e.code}`, s = this.stack;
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

${r}`, this.message = n, this.code = e.code, this.parameter = e.parameter ? e.parameter : void 0;
  }
  toString() {
    return `${super.toString()}
    code: ${this.code} param: ${this.parameter ? this.parameter : "n/a"}`;
  }
}
class IS extends Ka {
  constructor(e, n = "") {
    super({ code: zi.MISSING_PARAMETER, message: n, parameter: e }), this.name = "MissingParametersError";
  }
}
class k0 extends Ka {
  constructor(e = "") {
    super({ code: zi.INVALID_DID_ERROR, message: e }), this.name = "InvalidDIDError";
  }
}
class el extends Ka {
  constructor(e) {
    const n = `Failed to login: ${e}`;
    super({ code: zi.LOGIN_FAILED_ERROR, message: n }), this.message = n, this.name = "LoginFailedError";
  }
}
class A0 extends Ka {
  constructor(e = "Unable to decrypt cipher object.") {
    super({ code: zi.FAILED_DECRYPTION_ERROR, message: e }), this.message = e, this.name = "FailedDecryptionError";
  }
}
class uf extends Ka {
  constructor(e) {
    super({ code: zi.INVALID_STATE, message: e }), this.message = e, this.name = "InvalidStateError";
  }
}
class Bm extends Ka {
  constructor(e) {
    super({ code: zi.INVALID_STATE, message: e }), this.message = e, this.name = "NoSessionDataError";
  }
}
const E0 = ["debug", "info", "warn", "error", "none"], df = {};
for (let t = 0; t < E0.length; t++) {
  const e = E0[t];
  df[e] = t;
}
class Sa {
  static error(e) {
    this.shouldLog("error") && console.error(this.logMessage("error", e));
  }
  static warn(e) {
    this.shouldLog("warn") && console.warn(this.logMessage("warn", e));
  }
  static info(e) {
    this.shouldLog("info") && console.log(this.logMessage("info", e));
  }
  static debug(e) {
    this.shouldLog("debug") && console.log(this.logMessage("debug", e));
  }
  static logMessage(e, n) {
    return `[${e.toUpperCase()}] ${n}`;
  }
  static shouldLog(e) {
    return df[$S.logLevel] <= df[e];
  }
}
function LS() {
  return new Date((/* @__PURE__ */ new Date()).setMonth((/* @__PURE__ */ new Date()).getMonth() + 1));
}
function CS() {
  return new Date((/* @__PURE__ */ new Date()).setHours((/* @__PURE__ */ new Date()).getHours() + 1));
}
function yd(t, e) {
  (t === void 0 || t === "") && (t = "0.0.0"), (e === void 0 || t === "") && (e = "0.0.0");
  const n = t.split(".").map((s) => parseInt(s, 10)), r = e.split(".").map((s) => parseInt(s, 10));
  for (let s = 0; s < e.length; s++)
    if (s >= t.length && r.push(0), n[s] < r[s])
      return !1;
  return !0;
}
function TS() {
  let t = (/* @__PURE__ */ new Date()).getTime();
  return typeof performance < "u" && typeof performance.now == "function" && (t += performance.now()), "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (e) => {
    const n = (t + Math.random() * 16) % 16 | 0;
    return t = Math.floor(t / 16), (e === "x" ? n : n & 3 | 8).toString(16);
  });
}
function NS() {
  if (typeof self < "u")
    return self;
  if (typeof window < "u")
    return window;
  if (typeof global < "u")
    return global;
  throw new Error("Unexpected runtime environment - no supported global scope (`window`, `self`, `global`) available");
}
function BS(t, e, n) {
  return n ? `Use of '${n}' requires \`${e}\` which is unavailable on the '${t}' object within the currently executing environment.` : `\`${e}\` is unavailable on the '${t}' object within the currently executing environment.`;
}
function bh(t, { throwIfUnavailable: e, usageDesc: n, returnEmptyObject: r } = {}) {
  let s;
  try {
    if (s = NS(), s) {
      const o = s[t];
      if (o)
        return o;
    }
  } catch (o) {
    Sa.error(`Error getting object '${t}' from global scope '${s}': ${o}`);
  }
  if (e) {
    const o = BS(s, t.toString(), n);
    throw Sa.error(o), new Error(o);
  }
  if (r)
    return {};
}
function ni(t, e) {
  return Sh(fr(t), e);
}
function fr(t) {
  if (typeof t == "bigint")
    return t;
  if (typeof t == "string")
    return BigInt(t);
  if (typeof t == "number") {
    if (!Number.isInteger(t))
      throw new RangeError("Invalid value. Values of type 'number' must be an integer.");
    if (t > Number.MAX_SAFE_INTEGER)
      throw new RangeError(`Invalid value. Values of type 'number' must be less than or equal to ${Number.MAX_SAFE_INTEGER}. For larger values, try using a BigInt instead.`);
    return BigInt(t);
  }
  if (Lr(t, Uint8Array))
    return BigInt(`0x${ne(t)}`);
  throw new TypeError("intToBigInt: Invalid value type. Must be a number, bigint, BigInt-compatible string, or Uint8Array.");
}
function MS(t) {
  return /^0x/i.test(t) ? t.slice(2) : t;
}
function $0(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof t}`);
  return BigInt(`0x${t}`);
}
function Fc(t, e = 8) {
  return (typeof t == "bigint" ? t : fr(t)).toString(16).padStart(e * 2, "0");
}
function Cu(t) {
  return parseInt(t, 16);
}
function Sh(t, e = 16) {
  const n = Fc(t, e);
  return qe(n);
}
function _S(t, e) {
  if (t < -(BigInt(1) << e - BigInt(1)) || (BigInt(1) << e - BigInt(1)) - BigInt(1) < t)
    throw `Unable to represent integer in width: ${e}`;
  return t >= BigInt(0) ? BigInt(t) : t + (BigInt(1) << e);
}
function PS(t, e) {
  return t & BigInt(1) << e;
}
function ff(t) {
  return HS(BigInt(`0x${ne(t)}`), BigInt(t.byteLength * 8));
}
function HS(t, e) {
  return PS(t, e - BigInt(1)) ? t - (BigInt(1) << e) : t;
}
const US = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function ne(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let e = "";
  for (const n of t)
    e += US[n];
  return e;
}
function qe(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof t}`);
  t = MS(t), t = t.length % 2 ? `0${t}` : t;
  const e = new Uint8Array(t.length / 2);
  for (let n = 0; n < e.length; n++) {
    const r = n * 2, s = t.slice(r, r + 2), o = Number.parseInt(s, 16);
    if (Number.isNaN(o) || o < 0)
      throw new Error("Invalid byte sequence");
    e[n] = o;
  }
  return e;
}
function Vi(t) {
  return new TextEncoder().encode(t);
}
function jc(t) {
  return new TextDecoder().decode(t);
}
function OS(t) {
  const e = [];
  for (let n = 0; n < t.length; n++)
    e.push(t.charCodeAt(n) & 255);
  return new Uint8Array(e);
}
function DS(t) {
  return String.fromCharCode.apply(null, t);
}
function FS(t) {
  return !Number.isInteger(t) || t < 0 || t > 255;
}
function I0(t) {
  if (t.some(FS))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(t);
}
function Po(...t) {
  if (!t.every((r) => r instanceof Uint8Array))
    throw new Error("Uint8Array list expected");
  if (t.length === 1)
    return t[0];
  const e = t.reduce((r, s) => r + s.length, 0), n = new Uint8Array(e);
  for (let r = 0, s = 0; r < t.length; r++) {
    const o = t[r];
    n.set(o, s), s += o.length;
  }
  return n;
}
function Un(t) {
  return Po(...t.map((e) => typeof e == "number" ? I0([e]) : e instanceof Array ? I0(e) : e));
}
function Lr(t, e) {
  var n, r;
  return t instanceof e || ((r = (n = t == null ? void 0 : t.constructor) == null ? void 0 : n.name) == null ? void 0 : r.toLowerCase()) === e.name;
}
const Mm = "https://api.mainnet.hiro.so", _m = "https://api.testnet.hiro.so", Pm = "http://localhost:3999", jS = "https://hub.blockstack.org", RS = 33, md = 32;
function zS(t) {
  if (t.length < md * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const e = t.slice(0, 2), n = t.slice(2, 2 + md * 2), r = t.slice(2 + md * 2);
  return {
    recoveryId: Cu(e),
    r: n,
    s: r
  };
}
function xh(t) {
  const e = typeof t == "string" ? qe(t) : t;
  if (e.length != 32 && e.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${e.length}`);
  if (e.length == 33 && e[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return e;
}
function VS(t, e) {
  return (t[e + 0] << 8 | t[e + 1]) >>> 0;
}
function GS(t, e, n = 0) {
  return t[n + 0] = e >>> 8, t[n + 1] = e >>> 0, t;
}
function XS(t, e) {
  return t[e];
}
function KS(t, e, n = 0) {
  return t[n] = e, t;
}
function YS(t, e) {
  return t[e] * 2 ** 24 + t[e + 1] * 2 ** 16 + t[e + 2] * 2 ** 8 + t[e + 3];
}
function Ti(t, e, n = 0) {
  return t[n + 3] = e, e >>>= 8, t[n + 2] = e, e >>>= 8, t[n + 1] = e, e >>>= 8, t[n] = e, t;
}
const qS = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function WS(t, e) {
  const n = {};
  return Object.assign(n, qS, e), await fetch(t, n);
}
function ZS(t) {
  let e = WS, n = [];
  return t.length > 0 && typeof t[0] == "function" && (e = t.shift()), t.length > 0 && (n = t), { fetchLib: e, middlewares: n };
}
function JS(...t) {
  const { fetchLib: e, middlewares: n } = ZS(t);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const a of n)
      typeof a.pre == "function" && (i = await Promise.resolve(a.pre({
        fetch: e,
        ...i
      })) ?? i);
    let c = await e(i.url, i.init);
    for (const a of n)
      typeof a.post == "function" && (c = await Promise.resolve(a.post({
        fetch: e,
        url: i.url,
        init: i.init,
        response: (c == null ? void 0 : c.clone()) ?? c
      })) ?? c);
    return c;
  };
}
class Hm {
  constructor(e = Nm.slice(), n = ((c) => (c = bh("location", { returnEmptyObject: !0 })) == null ? void 0 : c.origin)(), r = "", s = "/manifest.json", o = void 0, i = kS) {
    this.appDomain = n, this.scopes = e, this.redirectPath = r, this.manifestPath = s, this.coreNode = o, this.authenticatorURL = i;
  }
  redirectURI() {
    return `${this.appDomain}${this.redirectPath}`;
  }
  manifestURI() {
    return `${this.appDomain}${this.manifestPath}`;
  }
}
function hf(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function QS(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function Um(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function tx(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  hf(t.outputLen), hf(t.blockLen);
}
function ex(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function nx(t, e) {
  Um(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Si = {
  number: hf,
  bool: QS,
  bytes: Um,
  hash: tx,
  exists: ex,
  output: nx
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const wd = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), ko = (t, e) => t << 32 - e | t >>> e, rx = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!rx)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function ox(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function vh(t) {
  if (typeof t == "string" && (t = ox(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let Om = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Gi(t) {
  const e = (r) => t().update(vh(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
let Dm = class extends Om {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, Si.hash(e);
    const r = vh(n);
    if (this.iHash = e.create(), typeof this.iHash.update != "function")
      throw new TypeError("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const s = this.blockLen, o = new Uint8Array(s);
    o.set(r.length > s ? e.create().update(r).digest() : r);
    for (let i = 0; i < o.length; i++)
      o[i] ^= 54;
    this.iHash.update(o), this.oHash = e.create();
    for (let i = 0; i < o.length; i++)
      o[i] ^= 106;
    this.oHash.update(o), o.fill(0);
  }
  update(e) {
    return Si.exists(this), this.iHash.update(e), this;
  }
  digestInto(e) {
    Si.exists(this), Si.bytes(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
  }
  digest() {
    const e = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(e), e;
  }
  _cloneInto(e) {
    e || (e = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: c } = this;
    return e = e, e.finished = s, e.destroyed = o, e.blockLen = i, e.outputLen = c, e.oHash = n._cloneInto(e.oHash), e.iHash = r._cloneInto(e.iHash), e;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const Tu = (t, e, n) => new Dm(t, e).update(n).digest();
Tu.create = (t, e) => new Dm(t, e);
function sx(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
let kh = class extends Om {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = wd(this.buffer);
  }
  update(e) {
    Si.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = vh(e);
    const o = e.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = wd(e);
        for (; s <= o - i; i += s)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    Si.exists(this), Si.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    sx(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = wd(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, h[u], o);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: c } = this;
    return e.length = s, e.pos = c, e.finished = o, e.destroyed = i, s % n && e.buffer.set(r), e;
  }
};
const ix = (t, e, n) => t & e ^ ~t & n, ax = (t, e, n) => t & e ^ t & n ^ e & n, cx = new Uint32Array([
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
]), xs = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), vs = new Uint32Array(64);
let Fm = class extends kh {
  constructor() {
    super(64, 32, 8, !1), this.A = xs[0] | 0, this.B = xs[1] | 0, this.C = xs[2] | 0, this.D = xs[3] | 0, this.E = xs[4] | 0, this.F = xs[5] | 0, this.G = xs[6] | 0, this.H = xs[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: s, E: o, F: i, G: c, H: a } = this;
    return [e, n, r, s, o, i, c, a];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = c | 0, this.H = a | 0;
  }
  process(e, n) {
    for (let u = 0; u < 16; u++, n += 4)
      vs[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = vs[u - 15], w = vs[u - 2], v = ko(g, 7) ^ ko(g, 18) ^ g >>> 3, y = ko(w, 17) ^ ko(w, 19) ^ w >>> 10;
      vs[u] = y + vs[u - 7] + v + vs[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const g = ko(c, 6) ^ ko(c, 11) ^ ko(c, 25), w = h + g + ix(c, a, d) + cx[u] + vs[u] | 0, y = (ko(r, 2) ^ ko(r, 13) ^ ko(r, 22)) + ax(r, s, o) | 0;
      h = d, d = a, a = c, c = i + w | 0, i = o, o = s, s = r, r = w + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, a, d, h);
  }
  roundClean() {
    vs.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, lx = class extends Fm {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Na = Gi(() => new Fm());
Gi(() => new lx());
const ux = {}, jm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ux
}, Symbol.toStringTag, { value: "Module" }));
/*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) */
const Xe = BigInt(0), bn = BigInt(1), Ws = BigInt(2), Sc = BigInt(3), L0 = BigInt(8), cn = Object.freeze({
  a: Xe,
  b: BigInt(7),
  P: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: bn,
  Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
  Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee")
}), C0 = (t, e) => (t + e / Ws) / e, nl = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  splitScalar(t) {
    const { n: e } = cn, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -bn * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), s = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), o = n, i = BigInt("0x100000000000000000000000000000000"), c = C0(o * t, e), a = C0(-r * t, e);
    let d = _t(t - c * n - a * s, e), h = _t(-c * r - a * o, e);
    const u = d > i, g = h > i;
    if (u && (d = e - d), g && (h = e - h), d > i || h > i)
      throw new Error("splitScalarEndo: Endomorphism failed, k=" + t);
    return { k1neg: u, k1: d, k2neg: g, k2: h };
  }
}, go = 32, Ni = 32, Rm = 32, Zl = go + 1, Jl = 2 * go + 1;
function T0(t) {
  const { a: e, b: n } = cn, r = _t(t * t), s = _t(r * t);
  return _t(s + e * t + n);
}
const rl = cn.a === Xe;
class Ah extends Error {
  constructor(e) {
    super(e);
  }
}
function N0(t) {
  if (!(t instanceof Qe))
    throw new TypeError("JacobianPoint expected");
}
class Qe {
  constructor(e, n, r) {
    this.x = e, this.y = n, this.z = r;
  }
  static fromAffine(e) {
    if (!(e instanceof Pe))
      throw new TypeError("JacobianPoint#fromAffine: expected Point");
    return e.equals(Pe.ZERO) ? Qe.ZERO : new Qe(e.x, e.y, bn);
  }
  static toAffineBatch(e) {
    const n = gx(e.map((r) => r.z));
    return e.map((r, s) => r.toAffine(n[s]));
  }
  static normalizeZ(e) {
    return Qe.toAffineBatch(e).map(Qe.fromAffine);
  }
  equals(e) {
    N0(e);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: c } = e, a = _t(s * s), d = _t(c * c), h = _t(n * d), u = _t(o * a), g = _t(_t(r * c) * d), w = _t(_t(i * s) * a);
    return h === u && g === w;
  }
  negate() {
    return new Qe(this.x, _t(-this.y), this.z);
  }
  double() {
    const { x: e, y: n, z: r } = this, s = _t(e * e), o = _t(n * n), i = _t(o * o), c = e + o, a = _t(Ws * (_t(c * c) - s - i)), d = _t(Sc * s), h = _t(d * d), u = _t(h - Ws * a), g = _t(d * (a - u) - L0 * i), w = _t(Ws * n * r);
    return new Qe(u, g, w);
  }
  add(e) {
    N0(e);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: c } = e;
    if (o === Xe || i === Xe)
      return this;
    if (n === Xe || r === Xe)
      return e;
    const a = _t(s * s), d = _t(c * c), h = _t(n * d), u = _t(o * a), g = _t(_t(r * c) * d), w = _t(_t(i * s) * a), v = _t(u - h), y = _t(w - g);
    if (v === Xe)
      return y === Xe ? this.double() : Qe.ZERO;
    const E = _t(v * v), U = _t(v * E), F = _t(h * E), k = _t(y * y - U - Ws * F), $ = _t(y * (F - k) - g * U), M = _t(s * c * v);
    return new Qe(k, $, M);
  }
  subtract(e) {
    return this.add(e.negate());
  }
  multiplyUnsafe(e) {
    const n = Qe.ZERO;
    if (typeof e == "bigint" && e === Xe)
      return n;
    let r = _0(e);
    if (r === bn)
      return this;
    if (!rl) {
      let u = n, g = this;
      for (; r > Xe; )
        r & bn && (u = u.add(g)), g = g.double(), r >>= bn;
      return u;
    }
    let { k1neg: s, k1: o, k2neg: i, k2: c } = nl.splitScalar(r), a = n, d = n, h = this;
    for (; o > Xe || c > Xe; )
      o & bn && (a = a.add(h)), c & bn && (d = d.add(h)), h = h.double(), o >>= bn, c >>= bn;
    return s && (a = a.negate()), i && (d = d.negate()), d = new Qe(_t(d.x * nl.beta), d.y, d.z), a.add(d);
  }
  precomputeWindow(e) {
    const n = rl ? 128 / e + 1 : 256 / e + 1, r = [];
    let s = this, o = s;
    for (let i = 0; i < n; i++) {
      o = s, r.push(o);
      for (let c = 1; c < 2 ** (e - 1); c++)
        o = o.add(s), r.push(o);
      s = o.double();
    }
    return r;
  }
  wNAF(e, n) {
    !n && this.equals(Qe.BASE) && (n = Pe.BASE);
    const r = n && n._WINDOW_SIZE || 1;
    if (256 % r)
      throw new Error("Point#wNAF: Invalid precomputation window, must be power of 2");
    let s = n && pf.get(n);
    s || (s = this.precomputeWindow(r), n && r !== 1 && (s = Qe.normalizeZ(s), pf.set(n, s)));
    let o = Qe.ZERO, i = Qe.BASE;
    const c = 1 + (rl ? 128 / r : 256 / r), a = 2 ** (r - 1), d = BigInt(2 ** r - 1), h = 2 ** r, u = BigInt(r);
    for (let g = 0; g < c; g++) {
      const w = g * a;
      let v = Number(e & d);
      e >>= u, v > a && (v -= h, e += bn);
      const y = w, E = w + Math.abs(v) - 1, U = g % 2 !== 0, F = v < 0;
      v === 0 ? i = i.add(ol(U, s[y])) : o = o.add(ol(F, s[E]));
    }
    return { p: o, f: i };
  }
  multiply(e, n) {
    let r = _0(e), s, o;
    if (rl) {
      const { k1neg: i, k1: c, k2neg: a, k2: d } = nl.splitScalar(r);
      let { p: h, f: u } = this.wNAF(c, n), { p: g, f: w } = this.wNAF(d, n);
      h = ol(i, h), g = ol(a, g), g = new Qe(_t(g.x * nl.beta), g.y, g.z), s = h.add(g), o = u.add(w);
    } else {
      const { p: i, f: c } = this.wNAF(r, n);
      s = i, o = c;
    }
    return Qe.normalizeZ([s, o])[0];
  }
  toAffine(e) {
    const { x: n, y: r, z: s } = this, o = this.equals(Qe.ZERO);
    e == null && (e = o ? L0 : Ya(s));
    const i = e, c = _t(i * i), a = _t(c * i), d = _t(n * c), h = _t(r * a), u = _t(s * i);
    if (o)
      return Pe.ZERO;
    if (u !== bn)
      throw new Error("invZ was invalid");
    return new Pe(d, h);
  }
}
Qe.BASE = new Qe(cn.Gx, cn.Gy, bn);
Qe.ZERO = new Qe(Xe, bn, Xe);
function ol(t, e) {
  const n = e.negate();
  return t ? n : e;
}
const pf = /* @__PURE__ */ new WeakMap();
class Pe {
  constructor(e, n) {
    this.x = e, this.y = n;
  }
  _setWindowSize(e) {
    this._WINDOW_SIZE = e, pf.delete(this);
  }
  hasEvenY() {
    return this.y % Ws === Xe;
  }
  static fromCompressedHex(e) {
    const n = e.length === 32, r = Vr(n ? e : e.subarray(1));
    if (!jl(r))
      throw new Error("Point is not on curve");
    const s = T0(r);
    let o = px(s);
    const i = (o & bn) === bn;
    n ? i && (o = _t(-o)) : (e[0] & 1) === 1 !== i && (o = _t(-o));
    const c = new Pe(r, o);
    return c.assertValidity(), c;
  }
  static fromUncompressedHex(e) {
    const n = Vr(e.subarray(1, go + 1)), r = Vr(e.subarray(go + 1, go * 2 + 1)), s = new Pe(n, r);
    return s.assertValidity(), s;
  }
  static fromHex(e) {
    const n = Ho(e), r = n.length, s = n[0];
    if (r === go)
      return this.fromCompressedHex(n);
    if (r === Zl && (s === 2 || s === 3))
      return this.fromCompressedHex(n);
    if (r === Jl && s === 4)
      return this.fromUncompressedHex(n);
    throw new Error(`Point.fromHex: received invalid point. Expected 32-${Zl} compressed bytes or ${Jl} uncompressed bytes, not ${r}`);
  }
  static fromPrivateKey(e) {
    return Pe.BASE.multiply(Bi(e));
  }
  static fromSignature(e, n, r) {
    const { r: s, s: o } = Gm(n);
    if (![0, 1, 2, 3].includes(r))
      throw new Error("Cannot recover: invalid recovery bit");
    const i = Eh(Ho(e)), { n: c } = cn, a = r === 2 || r === 3 ? s + c : s, d = Ya(a, c), h = _t(-i * d, c), u = _t(o * d, c), g = r & 1 ? "03" : "02", w = Pe.fromHex(g + Js(a)), v = Pe.BASE.multiplyAndAddUnsafe(w, h, u);
    if (!v)
      throw new Error("Cannot recover signature: point at infinify");
    return v.assertValidity(), v;
  }
  toRawBytes(e = !1) {
    return Qs(this.toHex(e));
  }
  toHex(e = !1) {
    const n = Js(this.x);
    return e ? `${this.hasEvenY() ? "02" : "03"}${n}` : `04${n}${Js(this.y)}`;
  }
  toHexX() {
    return this.toHex(!0).slice(2);
  }
  toRawX() {
    return this.toRawBytes(!0).slice(1);
  }
  assertValidity() {
    const e = "Point is not on elliptic curve", { x: n, y: r } = this;
    if (!jl(n) || !jl(r))
      throw new Error(e);
    const s = _t(r * r), o = T0(n);
    if (_t(s - o) !== Xe)
      throw new Error(e);
  }
  equals(e) {
    return this.x === e.x && this.y === e.y;
  }
  negate() {
    return new Pe(this.x, _t(-this.y));
  }
  double() {
    return Qe.fromAffine(this).double().toAffine();
  }
  add(e) {
    return Qe.fromAffine(this).add(Qe.fromAffine(e)).toAffine();
  }
  subtract(e) {
    return this.add(e.negate());
  }
  multiply(e) {
    return Qe.fromAffine(this).multiply(e, this).toAffine();
  }
  multiplyAndAddUnsafe(e, n, r) {
    const s = Qe.fromAffine(this), o = n === Xe || n === bn || this !== Pe.BASE ? s.multiplyUnsafe(n) : s.multiply(n), i = Qe.fromAffine(e).multiplyUnsafe(r), c = o.add(i);
    return c.equals(Qe.ZERO) ? void 0 : c.toAffine();
  }
}
Pe.BASE = new Pe(cn.Gx, cn.Gy);
Pe.ZERO = new Pe(Xe, Xe);
function B0(t) {
  return Number.parseInt(t[0], 16) >= 8 ? "00" + t : t;
}
function M0(t) {
  if (t.length < 2 || t[0] !== 2)
    throw new Error(`Invalid signature integer tag: ${Ba(t)}`);
  const e = t[1], n = t.subarray(2, e + 2);
  if (!e || n.length !== e)
    throw new Error("Invalid signature integer: wrong length");
  if (n[0] === 0 && n[1] <= 127)
    throw new Error("Invalid signature integer: trailing length");
  return { data: Vr(n), left: t.subarray(e + 2) };
}
function dx(t) {
  if (t.length < 2 || t[0] != 48)
    throw new Error(`Invalid signature tag: ${Ba(t)}`);
  if (t[1] !== t.length - 2)
    throw new Error("Invalid signature: incorrect length");
  const { data: e, left: n } = M0(t.subarray(2)), { data: r, left: s } = M0(n);
  if (s.length)
    throw new Error(`Invalid signature: left bytes after parsing: ${Ba(s)}`);
  return { r: e, s: r };
}
class zr {
  constructor(e, n) {
    this.r = e, this.s = n, this.assertValidity();
  }
  static fromCompact(e) {
    const n = e instanceof Uint8Array, r = "Signature.fromCompact";
    if (typeof e != "string" && !n)
      throw new TypeError(`${r}: Expected string or Uint8Array`);
    const s = n ? Ba(e) : e;
    if (s.length !== 128)
      throw new Error(`${r}: Expected 64-byte hex`);
    return new zr(Ql(s.slice(0, 64)), Ql(s.slice(64, 128)));
  }
  static fromDER(e) {
    const n = e instanceof Uint8Array;
    if (typeof e != "string" && !n)
      throw new TypeError("Signature.fromDER: Expected string or Uint8Array");
    const { r, s } = dx(n ? e : Qs(e));
    return new zr(r, s);
  }
  static fromHex(e) {
    return this.fromDER(e);
  }
  assertValidity() {
    const { r: e, s: n } = this;
    if (!_a(e))
      throw new Error("Invalid Signature: r must be 0 < r < n");
    if (!_a(n))
      throw new Error("Invalid Signature: s must be 0 < s < n");
  }
  hasHighS() {
    const e = cn.n >> bn;
    return this.s > e;
  }
  normalizeS() {
    return this.hasHighS() ? new zr(this.r, _t(-this.s, cn.n)) : this;
  }
  toDERRawBytes() {
    return Qs(this.toDERHex());
  }
  toDERHex() {
    const e = B0(uc(this.s)), n = B0(uc(this.r)), r = e.length / 2, s = n.length / 2, o = uc(r), i = uc(s);
    return `30${uc(s + r + 4)}02${i}${n}02${o}${e}`;
  }
  toRawBytes() {
    return this.toDERRawBytes();
  }
  toHex() {
    return this.toDERHex();
  }
  toCompactRawBytes() {
    return Qs(this.toCompactHex());
  }
  toCompactHex() {
    return Js(this.r) + Js(this.s);
  }
}
function Ys(...t) {
  if (!t.every((r) => r instanceof Uint8Array))
    throw new Error("Uint8Array list expected");
  if (t.length === 1)
    return t[0];
  const e = t.reduce((r, s) => r + s.length, 0), n = new Uint8Array(e);
  for (let r = 0, s = 0; r < t.length; r++) {
    const o = t[r];
    n.set(o, s), s += o.length;
  }
  return n;
}
const fx = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function Ba(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Expected Uint8Array");
  let e = "";
  for (let n = 0; n < t.length; n++)
    e += fx[t[n]];
  return e;
}
const hx = BigInt("0x10000000000000000000000000000000000000000000000000000000000000000");
function Js(t) {
  if (typeof t != "bigint")
    throw new Error("Expected bigint");
  if (!(Xe <= t && t < hx))
    throw new Error("Expected number 0 <= n < 2^256");
  return t.toString(16).padStart(64, "0");
}
function Ma(t) {
  const e = Qs(Js(t));
  if (e.length !== 32)
    throw new Error("Error: expected 32 bytes");
  return e;
}
function uc(t) {
  const e = t.toString(16);
  return e.length & 1 ? `0${e}` : e;
}
function Ql(t) {
  if (typeof t != "string")
    throw new TypeError("hexToNumber: expected string, got " + typeof t);
  return BigInt(`0x${t}`);
}
function Qs(t) {
  if (typeof t != "string")
    throw new TypeError("hexToBytes: expected string, got " + typeof t);
  if (t.length % 2)
    throw new Error("hexToBytes: received invalid unpadded hex" + t.length);
  const e = new Uint8Array(t.length / 2);
  for (let n = 0; n < e.length; n++) {
    const r = n * 2, s = t.slice(r, r + 2), o = Number.parseInt(s, 16);
    if (Number.isNaN(o) || o < 0)
      throw new Error("Invalid byte sequence");
    e[n] = o;
  }
  return e;
}
function Vr(t) {
  return Ql(Ba(t));
}
function Ho(t) {
  return t instanceof Uint8Array ? Uint8Array.from(t) : Qs(t);
}
function _0(t) {
  if (typeof t == "number" && Number.isSafeInteger(t) && t > 0)
    return BigInt(t);
  if (typeof t == "bigint" && _a(t))
    return t;
  throw new TypeError("Expected valid private scalar: 0 < scalar < curve.n");
}
function _t(t, e = cn.P) {
  const n = t % e;
  return n >= Xe ? n : e + n;
}
function Zr(t, e) {
  const { P: n } = cn;
  let r = t;
  for (; e-- > Xe; )
    r *= r, r %= n;
  return r;
}
function px(t) {
  const { P: e } = cn, n = BigInt(6), r = BigInt(11), s = BigInt(22), o = BigInt(23), i = BigInt(44), c = BigInt(88), a = t * t * t % e, d = a * a * t % e, h = Zr(d, Sc) * d % e, u = Zr(h, Sc) * d % e, g = Zr(u, Ws) * a % e, w = Zr(g, r) * g % e, v = Zr(w, s) * w % e, y = Zr(v, i) * v % e, E = Zr(y, c) * y % e, U = Zr(E, i) * v % e, F = Zr(U, Sc) * d % e, k = Zr(F, o) * w % e, $ = Zr(k, n) * a % e, M = Zr($, Ws);
  if (M * M % e !== t)
    throw new Error("Cannot find square root");
  return M;
}
function Ya(t, e = cn.P) {
  if (t === Xe || e <= Xe)
    throw new Error(`invert: expected positive integers, got n=${t} mod=${e}`);
  let n = _t(t, e), r = e, s = Xe, o = bn;
  for (; n !== Xe; ) {
    const c = r / n, a = r % n, d = s - o * c;
    r = n, n = a, s = o, o = d;
  }
  if (r !== bn)
    throw new Error("invert: does not exist");
  return _t(s, e);
}
function gx(t, e = cn.P) {
  const n = new Array(t.length), r = t.reduce((o, i, c) => i === Xe ? o : (n[c] = o, _t(o * i, e)), bn), s = Ya(r, e);
  return t.reduceRight((o, i, c) => i === Xe ? o : (n[c] = _t(o * n[c], e), _t(o * i, e)), s), n;
}
function yx(t) {
  const e = t.length * 8 - Ni * 8, n = Vr(t);
  return e > 0 ? n >> BigInt(e) : n;
}
function Eh(t, e = !1) {
  const n = yx(t);
  if (e)
    return n;
  const { n: r } = cn;
  return n >= r ? n - r : n;
}
let $a, xc;
class zm {
  constructor(e, n) {
    if (this.hashLen = e, this.qByteLen = n, typeof e != "number" || e < 2)
      throw new Error("hashLen must be a number");
    if (typeof n != "number" || n < 2)
      throw new Error("qByteLen must be a number");
    this.v = new Uint8Array(e).fill(1), this.k = new Uint8Array(e).fill(0), this.counter = 0;
  }
  hmac(...e) {
    return Pn.hmacSha256(this.k, ...e);
  }
  hmacSync(...e) {
    return xc(this.k, ...e);
  }
  checkSync() {
    if (typeof xc != "function")
      throw new Ah("hmacSha256Sync needs to be set");
  }
  incr() {
    if (this.counter >= 1e3)
      throw new Error("Tried 1,000 k values for sign(), all were invalid");
    this.counter += 1;
  }
  async reseed(e = new Uint8Array()) {
    this.k = await this.hmac(this.v, Uint8Array.from([0]), e), this.v = await this.hmac(this.v), e.length !== 0 && (this.k = await this.hmac(this.v, Uint8Array.from([1]), e), this.v = await this.hmac(this.v));
  }
  reseedSync(e = new Uint8Array()) {
    this.checkSync(), this.k = this.hmacSync(this.v, Uint8Array.from([0]), e), this.v = this.hmacSync(this.v), e.length !== 0 && (this.k = this.hmacSync(this.v, Uint8Array.from([1]), e), this.v = this.hmacSync(this.v));
  }
  async generate() {
    this.incr();
    let e = 0;
    const n = [];
    for (; e < this.qByteLen; ) {
      this.v = await this.hmac(this.v);
      const r = this.v.slice();
      n.push(r), e += this.v.length;
    }
    return Ys(...n);
  }
  generateSync() {
    this.checkSync(), this.incr();
    let e = 0;
    const n = [];
    for (; e < this.qByteLen; ) {
      this.v = this.hmacSync(this.v);
      const r = this.v.slice();
      n.push(r), e += this.v.length;
    }
    return Ys(...n);
  }
}
function _a(t) {
  return Xe < t && t < cn.n;
}
function jl(t) {
  return Xe < t && t < cn.P;
}
function Vm(t, e, n, r = !0) {
  const { n: s } = cn, o = Eh(t, !0);
  if (!_a(o))
    return;
  const i = Ya(o, s), c = Pe.BASE.multiply(o), a = _t(c.x, s);
  if (a === Xe)
    return;
  const d = _t(i * _t(e + n * a, s), s);
  if (d === Xe)
    return;
  let h = new zr(a, d), u = (c.x === h.r ? 0 : 2) | Number(c.y & bn);
  return r && h.hasHighS() && (h = h.normalizeS(), u ^= 1), { sig: h, recovery: u };
}
function Bi(t) {
  let e;
  if (typeof t == "bigint")
    e = t;
  else if (typeof t == "number" && Number.isSafeInteger(t) && t > 0)
    e = BigInt(t);
  else if (typeof t == "string") {
    if (t.length !== 2 * Ni)
      throw new Error("Expected 32 bytes of private key");
    e = Ql(t);
  } else if (t instanceof Uint8Array) {
    if (t.length !== Ni)
      throw new Error("Expected 32 bytes of private key");
    e = Vr(t);
  } else
    throw new TypeError("Expected valid private key");
  if (!_a(e))
    throw new Error("Expected private key: 0 < key < n");
  return e;
}
function $h(t) {
  return t instanceof Pe ? (t.assertValidity(), t) : Pe.fromHex(t);
}
function Gm(t) {
  if (t instanceof zr)
    return t.assertValidity(), t;
  try {
    return zr.fromDER(t);
  } catch {
    return zr.fromCompact(t);
  }
}
function Rc(t, e = !1) {
  return Pe.fromPrivateKey(t).toRawBytes(e);
}
function mx(t, e, n, r = !1) {
  return Pe.fromSignature(t, e, n).toRawBytes(r);
}
function P0(t) {
  const e = t instanceof Uint8Array, n = typeof t == "string", r = (e || n) && t.length;
  return e ? r === Zl || r === Jl : n ? r === Zl * 2 || r === Jl * 2 : t instanceof Pe;
}
function Ih(t, e, n = !1) {
  if (P0(t))
    throw new TypeError("getSharedSecret: first arg must be private key");
  if (!P0(e))
    throw new TypeError("getSharedSecret: second arg must be public key");
  const r = $h(e);
  return r.assertValidity(), r.multiply(Bi(t)).toRawBytes(n);
}
function Xm(t) {
  const e = t.length > go ? t.slice(0, go) : t;
  return Vr(e);
}
function wx(t) {
  const e = Xm(t), n = _t(e, cn.n);
  return Km(n < Xe ? e : n);
}
function Km(t) {
  return Ma(t);
}
function Ym(t, e, n) {
  if (t == null)
    throw new Error(`sign: expected valid message hash, not "${t}"`);
  const r = Ho(t), s = Bi(e), o = [Km(s), wx(r)];
  if (n != null) {
    n === !0 && (n = Pn.randomBytes(go));
    const a = Ho(n);
    if (a.length !== go)
      throw new Error(`sign: Expected ${go} bytes of extra data`);
    o.push(a);
  }
  const i = Ys(...o), c = Xm(r);
  return { seed: i, m: c, d: s };
}
function qm(t, e) {
  const { sig: n, recovery: r } = t, { der: s, recovered: o } = Object.assign({ canonical: !0, der: !0 }, e), i = s ? n.toDERRawBytes() : n.toCompactRawBytes();
  return o ? [i, r] : i;
}
async function bx(t, e, n = {}) {
  const { seed: r, m: s, d: o } = Ym(t, e, n.extraEntropy), i = new zm(Rm, Ni);
  await i.reseed(r);
  let c;
  for (; !(c = Vm(await i.generate(), s, o, n.canonical)); )
    await i.reseed();
  return qm(c, n);
}
function Nu(t, e, n = {}) {
  const { seed: r, m: s, d: o } = Ym(t, e, n.extraEntropy), i = new zm(Rm, Ni);
  i.reseedSync(r);
  let c;
  for (; !(c = Vm(i.generateSync(), s, o, n.canonical)); )
    i.reseedSync();
  return qm(c, n);
}
const Sx = { strict: !0 };
function xx(t, e, n, r = Sx) {
  let s;
  try {
    s = Gm(t), e = Ho(e);
  } catch {
    return !1;
  }
  const { r: o, s: i } = s;
  if (r.strict && s.hasHighS())
    return !1;
  const c = Eh(e);
  let a;
  try {
    a = $h(n);
  } catch {
    return !1;
  }
  const { n: d } = cn, h = Ya(i, d), u = _t(c * h, d), g = _t(o * h, d), w = Pe.BASE.multiplyAndAddUnsafe(a, u, g);
  return w ? _t(w.x, d) === o : !1;
}
function tu(t) {
  return _t(Vr(t), cn.n);
}
class Pa {
  constructor(e, n) {
    this.r = e, this.s = n, this.assertValidity();
  }
  static fromHex(e) {
    const n = Ho(e);
    if (n.length !== 64)
      throw new TypeError(`SchnorrSignature.fromHex: expected 64 bytes, not ${n.length}`);
    const r = Vr(n.subarray(0, 32)), s = Vr(n.subarray(32, 64));
    return new Pa(r, s);
  }
  assertValidity() {
    const { r: e, s: n } = this;
    if (!jl(e) || !_a(n))
      throw new Error("Invalid signature");
  }
  toHex() {
    return Js(this.r) + Js(this.s);
  }
  toRawBytes() {
    return Qs(this.toHex());
  }
}
function vx(t) {
  return Pe.fromPrivateKey(t).toRawX();
}
class Wm {
  constructor(e, n, r = Pn.randomBytes()) {
    if (e == null)
      throw new TypeError(`sign: Expected valid message, not "${e}"`);
    this.m = Ho(e);
    const { x: s, scalar: o } = this.getScalar(Bi(n));
    if (this.px = s, this.d = o, this.rand = Ho(r), this.rand.length !== 32)
      throw new TypeError("sign: Expected 32 bytes of aux randomness");
  }
  getScalar(e) {
    const n = Pe.fromPrivateKey(e), r = n.hasEvenY() ? e : cn.n - e;
    return { point: n, scalar: r, x: n.toRawX() };
  }
  initNonce(e, n) {
    return Ma(e ^ Vr(n));
  }
  finalizeNonce(e) {
    const n = _t(Vr(e), cn.n);
    if (n === Xe)
      throw new Error("sign: Creation of signature failed. k is zero");
    const { point: r, x: s, scalar: o } = this.getScalar(n);
    return { R: r, rx: s, k: o };
  }
  finalizeSig(e, n, r, s) {
    return new Pa(e.x, _t(n + r * s, cn.n)).toRawBytes();
  }
  error() {
    throw new Error("sign: Invalid signature produced");
  }
  async calc() {
    const { m: e, d: n, px: r, rand: s } = this, o = Pn.taggedHash, i = this.initNonce(n, await o(Ks.aux, s)), { R: c, rx: a, k: d } = this.finalizeNonce(await o(Ks.nonce, i, r, e)), h = tu(await o(Ks.challenge, a, r, e)), u = this.finalizeSig(c, d, h, n);
    return await Qm(u, e, r) || this.error(), u;
  }
  calcSync() {
    const { m: e, d: n, px: r, rand: s } = this, o = Pn.taggedHashSync, i = this.initNonce(n, o(Ks.aux, s)), { R: c, rx: a, k: d } = this.finalizeNonce(o(Ks.nonce, i, r, e)), h = tu(o(Ks.challenge, a, r, e)), u = this.finalizeSig(c, d, h, n);
    return tw(u, e, r) || this.error(), u;
  }
}
async function kx(t, e, n) {
  return new Wm(t, e, n).calc();
}
function Ax(t, e, n) {
  return new Wm(t, e, n).calcSync();
}
function Zm(t, e, n) {
  const r = t instanceof Pa, s = r ? t : Pa.fromHex(t);
  return r && s.assertValidity(), {
    ...s,
    m: Ho(e),
    P: $h(n)
  };
}
function Jm(t, e, n, r) {
  const s = Pe.BASE.multiplyAndAddUnsafe(e, Bi(n), _t(-r, cn.n));
  return !(!s || !s.hasEvenY() || s.x !== t);
}
async function Qm(t, e, n) {
  try {
    const { r, s, m: o, P: i } = Zm(t, e, n), c = tu(await Pn.taggedHash(Ks.challenge, Ma(r), i.toRawX(), o));
    return Jm(r, i, s, c);
  } catch {
    return !1;
  }
}
function tw(t, e, n) {
  try {
    const { r, s, m: o, P: i } = Zm(t, e, n), c = tu(Pn.taggedHashSync(Ks.challenge, Ma(r), i.toRawX(), o));
    return Jm(r, i, s, c);
  } catch (r) {
    if (r instanceof Ah)
      throw r;
    return !1;
  }
}
const Ex = {
  Signature: Pa,
  getPublicKey: vx,
  sign: kx,
  verify: Qm,
  signSync: Ax,
  verifySync: tw
};
Pe.BASE._setWindowSize(8);
const Mr = {
  node: jm,
  web: typeof self == "object" && "crypto" in self ? self.crypto : void 0
}, Ks = {
  challenge: "BIP0340/challenge",
  aux: "BIP0340/aux",
  nonce: "BIP0340/nonce"
}, sl = {}, Pn = {
  bytesToHex: Ba,
  hexToBytes: Qs,
  concatBytes: Ys,
  mod: _t,
  invert: Ya,
  isValidPrivateKey(t) {
    try {
      return Bi(t), !0;
    } catch {
      return !1;
    }
  },
  _bigintTo32Bytes: Ma,
  _normalizePrivateKey: Bi,
  hashToPrivateKey: (t) => {
    t = Ho(t);
    const e = Ni + 8;
    if (t.length < e || t.length > 1024)
      throw new Error("Expected valid bytes of private key as per FIPS 186");
    const n = _t(Vr(t), cn.n - bn) + bn;
    return Ma(n);
  },
  randomBytes: (t = 32) => {
    if (Mr.web)
      return Mr.web.getRandomValues(new Uint8Array(t));
    if (Mr.node) {
      const { randomBytes: e } = Mr.node;
      return Uint8Array.from(e(t));
    } else
      throw new Error("The environment doesn't have randomBytes function");
  },
  randomPrivateKey: () => Pn.hashToPrivateKey(Pn.randomBytes(Ni + 8)),
  precompute(t = 8, e = Pe.BASE) {
    const n = e === Pe.BASE ? e : new Pe(e.x, e.y);
    return n._setWindowSize(t), n.multiply(Sc), n;
  },
  sha256: async (...t) => {
    if (Mr.web) {
      const e = await Mr.web.subtle.digest("SHA-256", Ys(...t));
      return new Uint8Array(e);
    } else if (Mr.node) {
      const { createHash: e } = Mr.node, n = e("sha256");
      return t.forEach((r) => n.update(r)), Uint8Array.from(n.digest());
    } else
      throw new Error("The environment doesn't have sha256 function");
  },
  hmacSha256: async (t, ...e) => {
    if (Mr.web) {
      const n = await Mr.web.subtle.importKey("raw", t, { name: "HMAC", hash: { name: "SHA-256" } }, !1, ["sign"]), r = Ys(...e), s = await Mr.web.subtle.sign("HMAC", n, r);
      return new Uint8Array(s);
    } else if (Mr.node) {
      const { createHmac: n } = Mr.node, r = n("sha256", t);
      return e.forEach((s) => r.update(s)), Uint8Array.from(r.digest());
    } else
      throw new Error("The environment doesn't have hmac-sha256 function");
  },
  sha256Sync: void 0,
  hmacSha256Sync: void 0,
  taggedHash: async (t, ...e) => {
    let n = sl[t];
    if (n === void 0) {
      const r = await Pn.sha256(Uint8Array.from(t, (s) => s.charCodeAt(0)));
      n = Ys(r, r), sl[t] = n;
    }
    return Pn.sha256(n, ...e);
  },
  taggedHashSync: (t, ...e) => {
    if (typeof $a != "function")
      throw new Ah("sha256Sync is undefined, you need to set it");
    let n = sl[t];
    if (n === void 0) {
      const r = $a(Uint8Array.from(t, (s) => s.charCodeAt(0)));
      n = Ys(r, r), sl[t] = n;
    }
    return $a(n, ...e);
  },
  _JacobianPoint: Qe
};
Object.defineProperties(Pn, {
  sha256Sync: {
    configurable: !1,
    get() {
      return $a;
    },
    set(t) {
      $a || ($a = t);
    }
  },
  hmacSha256Sync: {
    configurable: !1,
    get() {
      return xc;
    },
    set(t) {
      xc || (xc = t);
    }
  }
});
const $x = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CURVE: cn,
  Point: Pe,
  Signature: zr,
  getPublicKey: Rc,
  getSharedSecret: Ih,
  recoverPublicKey: mx,
  schnorr: Ex,
  sign: bx,
  signSync: Nu,
  utils: Pn,
  verify: xx
}, Symbol.toStringTag, { value: "Module" }));
var zc = {};
zc.byteLength = Nx;
var Ix = zc.toByteArray = Mx, Lx = zc.fromByteArray = Hx, To = [], Qr = [], Cx = typeof Uint8Array < "u" ? Uint8Array : Array, bd = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var ua = 0, Tx = bd.length; ua < Tx; ++ua)
  To[ua] = bd[ua], Qr[bd.charCodeAt(ua)] = ua;
Qr[45] = 62;
Qr[95] = 63;
function ew(t) {
  var e = t.length;
  if (e % 4 > 0)
    throw new Error("Invalid string. Length must be a multiple of 4");
  var n = t.indexOf("=");
  n === -1 && (n = e);
  var r = n === e ? 0 : 4 - n % 4;
  return [n, r];
}
function Nx(t) {
  var e = ew(t), n = e[0], r = e[1];
  return (n + r) * 3 / 4 - r;
}
function Bx(t, e, n) {
  return (e + n) * 3 / 4 - n;
}
function Mx(t) {
  var e, n = ew(t), r = n[0], s = n[1], o = new Cx(Bx(t, r, s)), i = 0, c = s > 0 ? r - 4 : r, a;
  for (a = 0; a < c; a += 4)
    e = Qr[t.charCodeAt(a)] << 18 | Qr[t.charCodeAt(a + 1)] << 12 | Qr[t.charCodeAt(a + 2)] << 6 | Qr[t.charCodeAt(a + 3)], o[i++] = e >> 16 & 255, o[i++] = e >> 8 & 255, o[i++] = e & 255;
  return s === 2 && (e = Qr[t.charCodeAt(a)] << 2 | Qr[t.charCodeAt(a + 1)] >> 4, o[i++] = e & 255), s === 1 && (e = Qr[t.charCodeAt(a)] << 10 | Qr[t.charCodeAt(a + 1)] << 4 | Qr[t.charCodeAt(a + 2)] >> 2, o[i++] = e >> 8 & 255, o[i++] = e & 255), o;
}
function _x(t) {
  return To[t >> 18 & 63] + To[t >> 12 & 63] + To[t >> 6 & 63] + To[t & 63];
}
function Px(t, e, n) {
  for (var r, s = [], o = e; o < n; o += 3)
    r = (t[o] << 16 & 16711680) + (t[o + 1] << 8 & 65280) + (t[o + 2] & 255), s.push(_x(r));
  return s.join("");
}
function Hx(t) {
  for (var e, n = t.length, r = n % 3, s = [], o = 16383, i = 0, c = n - r; i < c; i += o)
    s.push(Px(t, i, i + o > c ? c : i + o));
  return r === 1 ? (e = t[n - 1], s.push(
    To[e >> 2] + To[e << 4 & 63] + "=="
  )) : r === 2 && (e = (t[n - 2] << 8) + t[n - 1], s.push(
    To[e >> 10] + To[e >> 4 & 63] + To[e << 2 & 63] + "="
  )), s.join("");
}
function Ux() {
  return typeof crypto < "u" && typeof crypto.subtle < "u";
}
const Ox = 'Crypto lib not found. Either the WebCrypto "crypto.subtle" or Node.js "crypto" module must be available.';
async function Dx() {
  if (Ux())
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
    throw new Error(Ox);
  }
}
class Fx {
  constructor(e, n) {
    this.createCipher = e, this.createDecipher = n;
  }
  async encrypt(e, n, r, s) {
    if (e !== "aes-128-cbc" && e !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${e}"`);
    const o = this.createCipher(e, n, r), i = new Uint8Array(Po(o.update(s), o.final()));
    return Promise.resolve(i);
  }
  async decrypt(e, n, r, s) {
    if (e !== "aes-128-cbc" && e !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${e}"`);
    const o = this.createDecipher(e, n, r), i = new Uint8Array(Po(o.update(s), o.final()));
    return Promise.resolve(i);
  }
}
class jx {
  constructor(e) {
    this.subtleCrypto = e;
  }
  async encrypt(e, n, r, s) {
    let o, i;
    if (e === "aes-128-cbc")
      o = "AES-CBC", i = 128;
    else if (e === "aes-256-cbc")
      o = "AES-CBC", i = 256;
    else
      throw new Error(`Unsupported cipher algorithm "${e}"`);
    const c = await this.subtleCrypto.importKey("raw", n, { name: o, length: i }, !1, ["encrypt"]), a = await this.subtleCrypto.encrypt({ name: o, iv: r }, c, s);
    return new Uint8Array(a);
  }
  async decrypt(e, n, r, s) {
    let o, i;
    if (e === "aes-128-cbc")
      o = "AES-CBC", i = 128;
    else if (e === "aes-256-cbc")
      o = "AES-CBC", i = 256;
    else
      throw new Error(`Unsupported cipher algorithm "${e}"`);
    const c = await this.subtleCrypto.importKey("raw", n, { name: o, length: i }, !1, ["decrypt"]), a = await this.subtleCrypto.decrypt({ name: o, iv: r }, c, s);
    return new Uint8Array(a);
  }
}
async function nw() {
  const t = await Dx();
  return t.name === "subtleCrypto" ? new jx(t.lib) : new Fx(t.lib.createCipheriv, t.lib.createDecipheriv);
}
function Rx(t) {
  if (t.length >= 255)
    throw new TypeError("Alphabet too long");
  for (var e = new Uint8Array(256), n = 0; n < e.length; n++)
    e[n] = 255;
  for (var r = 0; r < t.length; r++) {
    var s = t.charAt(r), o = s.charCodeAt(0);
    if (e[o] !== 255)
      throw new TypeError(s + " is ambiguous");
    e[o] = r;
  }
  var i = t.length, c = t.charAt(0), a = Math.log(i) / Math.log(256), d = Math.log(256) / Math.log(i);
  function h(w) {
    if (w instanceof Uint8Array || (ArrayBuffer.isView(w) ? w = new Uint8Array(w.buffer, w.byteOffset, w.byteLength) : Array.isArray(w) && (w = Uint8Array.from(w))), !(w instanceof Uint8Array))
      throw new TypeError("Expected Uint8Array");
    if (w.length === 0)
      return "";
    for (var v = 0, y = 0, E = 0, U = w.length; E !== U && w[E] === 0; )
      E++, v++;
    for (var F = (U - E) * d + 1 >>> 0, k = new Uint8Array(F); E !== U; ) {
      for (var $ = w[E], M = 0, tt = F - 1; ($ !== 0 || M < y) && tt !== -1; tt--, M++)
        $ += 256 * k[tt] >>> 0, k[tt] = $ % i >>> 0, $ = $ / i >>> 0;
      if ($ !== 0)
        throw new Error("Non-zero carry");
      y = M, E++;
    }
    for (var it = F - y; it !== F && k[it] === 0; )
      it++;
    for (var nt = c.repeat(v); it < F; ++it)
      nt += t.charAt(k[it]);
    return nt;
  }
  function u(w) {
    if (typeof w != "string")
      throw new TypeError("Expected String");
    if (w.length === 0)
      return new Uint8Array();
    for (var v = 0, y = 0, E = 0; w[v] === c; )
      y++, v++;
    for (var U = (w.length - v) * a + 1 >>> 0, F = new Uint8Array(U); w[v]; ) {
      var k = w.charCodeAt(v);
      if (k > 255)
        return;
      var $ = e[k];
      if ($ === 255)
        return;
      for (var M = 0, tt = U - 1; ($ !== 0 || M < E) && tt !== -1; tt--, M++)
        $ += i * F[tt] >>> 0, F[tt] = $ % 256 >>> 0, $ = $ / 256 >>> 0;
      if ($ !== 0)
        throw new Error("Non-zero carry");
      E = M, v++;
    }
    for (var it = U - E; it !== U && F[it] === 0; )
      it++;
    for (var nt = new Uint8Array(y + (U - it)), j = y; it !== U; )
      nt[j++] = F[it++];
    return nt;
  }
  function g(w) {
    var v = u(w);
    if (v)
      return v;
    throw new Error("Non-base" + i + " character");
  }
  return {
    encode: h,
    decodeUnsafe: u,
    decode: g
  };
}
var rw = Rx;
const zx = rw, Vx = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var Gx = zx(Vx);
const Xx = /* @__PURE__ */ $m(Gx), Kx = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), ow = Uint8Array.from({ length: 16 }, (t, e) => e), Yx = ow.map((t) => (9 * t + 5) % 16);
let Lh = [ow], Ch = [Yx];
for (let t = 0; t < 4; t++)
  for (let e of [Lh, Ch])
    e.push(e[t].map((n) => Kx[n]));
const sw = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), qx = Lh.map((t, e) => t.map((n) => sw[e][n])), Wx = Ch.map((t, e) => t.map((n) => sw[e][n])), Zx = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), Jx = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), il = (t, e) => t << e | t >>> 32 - e;
function H0(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const al = new Uint32Array(16);
let Qx = class extends kh {
  constructor() {
    super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
  }
  get() {
    const { h0: e, h1: n, h2: r, h3: s, h4: o } = this;
    return [e, n, r, s, o];
  }
  set(e, n, r, s, o) {
    this.h0 = e | 0, this.h1 = n | 0, this.h2 = r | 0, this.h3 = s | 0, this.h4 = o | 0;
  }
  process(e, n) {
    for (let w = 0; w < 16; w++, n += 4)
      al[w] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, a = c, d = this.h3 | 0, h = d, u = this.h4 | 0, g = u;
    for (let w = 0; w < 5; w++) {
      const v = 4 - w, y = Zx[w], E = Jx[w], U = Lh[w], F = Ch[w], k = qx[w], $ = Wx[w];
      for (let M = 0; M < 16; M++) {
        const tt = il(r + H0(w, o, c, d) + al[U[M]] + y, k[M]) + u | 0;
        r = u, u = d, d = il(c, 10) | 0, c = o, o = tt;
      }
      for (let M = 0; M < 16; M++) {
        const tt = il(s + H0(v, i, a, h) + al[F[M]] + E, $[M]) + g | 0;
        s = g, g = h, h = il(a, 10) | 0, a = i, i = tt;
      }
    }
    this.set(this.h1 + c + h | 0, this.h2 + d + g | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + a | 0);
  }
  roundClean() {
    al.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const tv = Gi(() => new Qx());
function ev(t) {
  return tv(t);
}
const cl = BigInt(2 ** 32 - 1), gf = BigInt(32);
function iw(t, e = !1) {
  return e ? { h: Number(t & cl), l: Number(t >> gf & cl) } : { h: Number(t >> gf & cl) | 0, l: Number(t & cl) | 0 };
}
function nv(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: o, l: i } = iw(t[s], e);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const rv = (t, e) => BigInt(t >>> 0) << gf | BigInt(e >>> 0), ov = (t, e, n) => t >>> n, sv = (t, e, n) => t << 32 - n | e >>> n, iv = (t, e, n) => t >>> n | e << 32 - n, av = (t, e, n) => t << 32 - n | e >>> n, cv = (t, e, n) => t << 64 - n | e >>> n - 32, lv = (t, e, n) => t >>> n - 32 | e << 64 - n, uv = (t, e) => e, dv = (t, e) => t, fv = (t, e, n) => t << n | e >>> 32 - n, hv = (t, e, n) => e << n | t >>> 32 - n, pv = (t, e, n) => e << n - 32 | t >>> 64 - n, gv = (t, e, n) => t << n - 32 | e >>> 64 - n;
function yv(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const mv = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), wv = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, bv = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), Sv = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, xv = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), vv = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, Ee = {
  fromBig: iw,
  split: nv,
  toBig: rv,
  shrSH: ov,
  shrSL: sv,
  rotrSH: iv,
  rotrSL: av,
  rotrBH: cv,
  rotrBL: lv,
  rotr32H: uv,
  rotr32L: dv,
  rotlSH: fv,
  rotlSL: hv,
  rotlBH: pv,
  rotlBL: gv,
  add: yv,
  add3L: mv,
  add3H: wv,
  add4L: bv,
  add4H: Sv,
  add5H: vv,
  add5L: xv
}, [kv, Av] = Ee.split([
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
].map((t) => BigInt(t))), ks = new Uint32Array(80), As = new Uint32Array(80);
let Bu = class extends kh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: d, El: h, Fh: u, Fl: g, Gh: w, Gl: v, Hh: y, Hl: E } = this;
    return [e, n, r, s, o, i, c, a, d, h, u, g, w, v, y, E];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a, d, h, u, g, w, v, y, E) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = w | 0, this.Gl = v | 0, this.Hh = y | 0, this.Hl = E | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      ks[k] = e.getUint32(n), As[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const $ = ks[k - 15] | 0, M = As[k - 15] | 0, tt = Ee.rotrSH($, M, 1) ^ Ee.rotrSH($, M, 8) ^ Ee.shrSH($, M, 7), it = Ee.rotrSL($, M, 1) ^ Ee.rotrSL($, M, 8) ^ Ee.shrSL($, M, 7), nt = ks[k - 2] | 0, j = As[k - 2] | 0, b = Ee.rotrSH(nt, j, 19) ^ Ee.rotrBH(nt, j, 61) ^ Ee.shrSH(nt, j, 6), N = Ee.rotrSL(nt, j, 19) ^ Ee.rotrBL(nt, j, 61) ^ Ee.shrSL(nt, j, 6), K = Ee.add4L(it, N, As[k - 7], As[k - 16]), P = Ee.add4H(K, tt, b, ks[k - 7], ks[k - 16]);
      ks[k] = P | 0, As[k] = K | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: d, Dl: h, Eh: u, El: g, Fh: w, Fl: v, Gh: y, Gl: E, Hh: U, Hl: F } = this;
    for (let k = 0; k < 80; k++) {
      const $ = Ee.rotrSH(u, g, 14) ^ Ee.rotrSH(u, g, 18) ^ Ee.rotrBH(u, g, 41), M = Ee.rotrSL(u, g, 14) ^ Ee.rotrSL(u, g, 18) ^ Ee.rotrBL(u, g, 41), tt = u & w ^ ~u & y, it = g & v ^ ~g & E, nt = Ee.add5L(F, M, it, Av[k], As[k]), j = Ee.add5H(nt, U, $, tt, kv[k], ks[k]), b = nt | 0, N = Ee.rotrSH(r, s, 28) ^ Ee.rotrBH(r, s, 34) ^ Ee.rotrBH(r, s, 39), K = Ee.rotrSL(r, s, 28) ^ Ee.rotrBL(r, s, 34) ^ Ee.rotrBL(r, s, 39), P = r & o ^ r & c ^ o & c, ot = s & i ^ s & a ^ i & a;
      U = y | 0, F = E | 0, y = w | 0, E = v | 0, w = u | 0, v = g | 0, { h: u, l: g } = Ee.add(d | 0, h | 0, j | 0, b | 0), d = c | 0, h = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const Q = Ee.add3L(b, K, ot);
      r = Ee.add3H(Q, j, N, P), s = Q | 0;
    }
    ({ h: r, l: s } = Ee.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Ee.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = Ee.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: h } = Ee.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: g } = Ee.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: w, l: v } = Ee.add(this.Fh | 0, this.Fl | 0, w | 0, v | 0), { h: y, l: E } = Ee.add(this.Gh | 0, this.Gl | 0, y | 0, E | 0), { h: U, l: F } = Ee.add(this.Hh | 0, this.Hl | 0, U | 0, F | 0), this.set(r, s, o, i, c, a, d, h, u, g, w, v, y, E, U, F);
  }
  roundClean() {
    ks.fill(0), As.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, Ev = class extends Bu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, $v = class extends Bu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, Iv = class extends Bu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
const Lv = Gi(() => new Bu());
Gi(() => new Ev());
Gi(() => new $v());
Gi(() => new Iv());
function aw(t) {
  return Na(t);
}
function Cv(t) {
  return Lv(t);
}
const Tv = 0;
Pn.hmacSha256Sync = (t, ...e) => {
  const n = Tu.create(Na, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function Nv() {
  return ne(Pn.randomPrivateKey());
}
function Bv(t) {
  const e = Na(Na(t));
  return Xx.encode(Po(t, e).slice(0, t.length + 4));
}
function Mv(t, e) {
  return Bv(Po(new Uint8Array([t]), e.slice(0, 20)));
}
function cw(t, e = Tv) {
  const n = typeof t == "string" ? qe(t) : t, r = ev(aw(n));
  return Mv(e, r);
}
function lw(t) {
  const e = xh(t);
  return ne(Rc(e.slice(0, 32), !0));
}
Pn.hmacSha256Sync = (t, ...e) => {
  const n = Tu.create(Na, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
var eu;
(function(t) {
  t.InvalidFormat = "InvalidFormat", t.IsNotPoint = "IsNotPoint";
})(eu || (eu = {}));
async function _v(t, e, n) {
  return await (await nw()).encrypt("aes-256-cbc", e, t, n);
}
async function Pv(t, e, n) {
  return await (await nw()).decrypt("aes-256-cbc", e, t, n);
}
function uw(t, e) {
  return Tu(Na, t, e);
}
function Hv(t, e) {
  if (t.length !== e.length)
    return !1;
  let n = 0;
  for (let r = 0; r < t.length; r++)
    n |= t[r] ^ e[r];
  return n === 0;
}
function dw(t) {
  const e = Cv(t);
  return {
    encryptionKey: e.slice(0, 32),
    hmacKey: e.slice(32)
  };
}
function Uv(t) {
  return t.match(/^[0-9a-f]+$/i) !== null;
}
function Ov(t) {
  const e = {
    result: !1,
    reason_data: "Invalid public key format",
    reason: eu.InvalidFormat
  }, n = {
    result: !1,
    reason_data: "Public key is not a point",
    reason: eu.IsNotPoint
  };
  if (t.length !== 66 && t.length !== 130)
    return e;
  const r = t.slice(0, 2);
  if (t.length === 130 && r !== "04" || t.length === 66 && r !== "02" && r !== "03" || !Uv(t))
    return e;
  try {
    return Pe.fromHex(t).assertValidity(), {
      result: !0,
      reason_data: null,
      reason: null
    };
  } catch {
    return n;
  }
}
async function Dv(t, e, n, r) {
  const s = Ov(t);
  if (!s.result)
    throw s;
  const o = Pn.randomPrivateKey(), i = Rc(o, !0);
  let c = Ih(o, t, !0);
  c = c.slice(1);
  const a = dw(c), d = Pn.randomBytes(16), h = await _v(d, a.encryptionKey, e), u = Po(d, i, h), g = uw(a.hmacKey, u);
  let w;
  if (!r || r === "hex")
    w = ne(h);
  else if (r === "base64")
    w = Lx(h);
  else
    throw new Error(`Unexpected cipherTextEncoding "${r}"`);
  const v = {
    iv: ne(d),
    ephemeralPK: ne(i),
    cipherText: w,
    mac: ne(g),
    wasString: n
  };
  return r && r !== "hex" && (v.cipherTextEncoding = r), v;
}
async function fw(t, e) {
  if (!e.ephemeralPK)
    throw new A0("Unable to get public key from cipher object. You might be trying to decrypt an unencrypted object.");
  const n = e.ephemeralPK;
  let r = Ih(t, n, !0);
  r = r.slice(1);
  const s = dw(r), o = qe(e.iv);
  let i;
  if (!e.cipherTextEncoding || e.cipherTextEncoding === "hex")
    i = qe(e.cipherText);
  else if (e.cipherTextEncoding === "base64")
    i = Ix(e.cipherText);
  else
    throw new Error(`Unexpected cipherTextEncoding "${e.cipherText}"`);
  const c = Po(o, qe(n), i), a = uw(s.hmacKey, c), d = qe(e.mac);
  if (!Hv(d, a))
    throw new A0("Decryption failed: failure in MAC check");
  const h = await Pv(o, s.encryptionKey, i);
  return e.wasString ? jc(h) : h;
}
function Fv(t, e) {
  const n = typeof e == "string" ? Vi(e) : e, r = lw(t), s = aw(n), o = Nu(s, t);
  return {
    signature: ne(o),
    publicKey: r
  };
}
async function jv(t, e) {
  const n = Object.assign({}, e);
  let r;
  if (!n.publicKey) {
    if (!n.privateKey)
      throw new Error("Either public key or private key must be supplied for encryption.");
    n.publicKey = lw(n.privateKey);
  }
  const s = typeof n.wasString == "boolean" ? n.wasString : typeof t == "string", o = typeof t == "string" ? Vi(t) : t, i = await Dv(n.publicKey, o, s, n.cipherTextEncoding);
  let c = JSON.stringify(i);
  if (n.sign) {
    typeof n.sign == "string" ? r = n.sign : r || (r = n.privateKey);
    const a = Fv(r, c), d = {
      signature: a.signature,
      publicKey: a.publicKey,
      cipherText: c
    };
    c = JSON.stringify(d);
  }
  return c;
}
function Rv(t, e) {
  const n = Object.assign({}, e);
  if (!n.privateKey)
    throw new Error("Private key is required for decryption.");
  try {
    const r = JSON.parse(t);
    return fw(n.privateKey, r);
  } catch (r) {
    throw r instanceof SyntaxError ? new Error("Failed to parse encrypted content JSON. The content may not be encrypted. If using getFile, try passing { decrypt: false }.") : r;
  }
}
var rr = {}, Ha = {}, yr = {};
Object.defineProperty(yr, "__esModule", { value: !0 });
yr.decode = yr.encode = yr.unescape = yr.escape = yr.pad = void 0;
const hw = zc;
function Th(t) {
  return `${t}${"=".repeat(4 - (t.length % 4 || 4))}`;
}
yr.pad = Th;
function pw(t) {
  return t.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
yr.escape = pw;
function gw(t) {
  return Th(t).replace(/-/g, "+").replace(/_/g, "/");
}
yr.unescape = gw;
function zv(t) {
  return pw((0, hw.fromByteArray)(new TextEncoder().encode(t)));
}
yr.encode = zv;
function Vv(t) {
  return new TextDecoder().decode((0, hw.toByteArray)(Th(gw(t))));
}
yr.decode = Vv;
var Mu = {}, _u = {}, yw = {}, os = {}, Pu = {};
Object.defineProperty(Pu, "__esModule", { value: !0 });
Pu.crypto = void 0;
Pu.crypto = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
(function(t) {
  /*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
  Object.defineProperty(t, "__esModule", { value: !0 }), t.wrapXOFConstructorWithOpts = t.wrapConstructorWithOpts = t.wrapConstructor = t.Hash = t.nextTick = t.swap32IfBE = t.byteSwapIfBE = t.swap8IfBE = t.isLE = void 0, t.isBytes = n, t.anumber = r, t.abytes = s, t.ahash = o, t.aexists = i, t.aoutput = c, t.u8 = a, t.u32 = d, t.clean = h, t.createView = u, t.rotr = g, t.rotl = w, t.byteSwap = v, t.byteSwap32 = y, t.bytesToHex = F, t.hexToBytes = M, t.asyncLoop = it, t.utf8ToBytes = nt, t.bytesToUtf8 = j, t.toBytes = b, t.kdfInputToBytes = N, t.concatBytes = K, t.checkOpts = P, t.createHasher = Q, t.createOptHasher = Yt, t.createXOFer = Ot, t.randomBytes = rt;
  const e = Pu;
  function n(L) {
    return L instanceof Uint8Array || ArrayBuffer.isView(L) && L.constructor.name === "Uint8Array";
  }
  function r(L) {
    if (!Number.isSafeInteger(L) || L < 0)
      throw new Error("positive integer expected, got " + L);
  }
  function s(L, ...B) {
    if (!n(L))
      throw new Error("Uint8Array expected");
    if (B.length > 0 && !B.includes(L.length))
      throw new Error("Uint8Array expected of length " + B + ", got length=" + L.length);
  }
  function o(L) {
    if (typeof L != "function" || typeof L.create != "function")
      throw new Error("Hash should be wrapped by utils.createHasher");
    r(L.outputLen), r(L.blockLen);
  }
  function i(L, B = !0) {
    if (L.destroyed)
      throw new Error("Hash instance has been destroyed");
    if (B && L.finished)
      throw new Error("Hash#digest() has already been called");
  }
  function c(L, B) {
    s(L);
    const wt = B.outputLen;
    if (L.length < wt)
      throw new Error("digestInto() expects output buffer of length at least " + wt);
  }
  function a(L) {
    return new Uint8Array(L.buffer, L.byteOffset, L.byteLength);
  }
  function d(L) {
    return new Uint32Array(L.buffer, L.byteOffset, Math.floor(L.byteLength / 4));
  }
  function h(...L) {
    for (let B = 0; B < L.length; B++)
      L[B].fill(0);
  }
  function u(L) {
    return new DataView(L.buffer, L.byteOffset, L.byteLength);
  }
  function g(L, B) {
    return L << 32 - B | L >>> B;
  }
  function w(L, B) {
    return L << B | L >>> 32 - B >>> 0;
  }
  t.isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
  function v(L) {
    return L << 24 & 4278190080 | L << 8 & 16711680 | L >>> 8 & 65280 | L >>> 24 & 255;
  }
  t.swap8IfBE = t.isLE ? (L) => L : (L) => v(L), t.byteSwapIfBE = t.swap8IfBE;
  function y(L) {
    for (let B = 0; B < L.length; B++)
      L[B] = v(L[B]);
    return L;
  }
  t.swap32IfBE = t.isLE ? (L) => L : y;
  const E = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", U = /* @__PURE__ */ Array.from({ length: 256 }, (L, B) => B.toString(16).padStart(2, "0"));
  function F(L) {
    if (s(L), E)
      return L.toHex();
    let B = "";
    for (let wt = 0; wt < L.length; wt++)
      B += U[L[wt]];
    return B;
  }
  const k = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
  function $(L) {
    if (L >= k._0 && L <= k._9)
      return L - k._0;
    if (L >= k.A && L <= k.F)
      return L - (k.A - 10);
    if (L >= k.a && L <= k.f)
      return L - (k.a - 10);
  }
  function M(L) {
    if (typeof L != "string")
      throw new Error("hex string expected, got " + typeof L);
    if (E)
      return Uint8Array.fromHex(L);
    const B = L.length, wt = B / 2;
    if (B % 2)
      throw new Error("hex string expected, got unpadded hex of length " + B);
    const St = new Uint8Array(wt);
    for (let Dt = 0, Rt = 0; Dt < wt; Dt++, Rt += 2) {
      const Gt = $(L.charCodeAt(Rt)), $t = $(L.charCodeAt(Rt + 1));
      if (Gt === void 0 || $t === void 0) {
        const mt = L[Rt] + L[Rt + 1];
        throw new Error('hex string expected, got non-hex character "' + mt + '" at index ' + Rt);
      }
      St[Dt] = Gt * 16 + $t;
    }
    return St;
  }
  const tt = async () => {
  };
  t.nextTick = tt;
  async function it(L, B, wt) {
    let St = Date.now();
    for (let Dt = 0; Dt < L; Dt++) {
      wt(Dt);
      const Rt = Date.now() - St;
      Rt >= 0 && Rt < B || (await (0, t.nextTick)(), St += Rt);
    }
  }
  function nt(L) {
    if (typeof L != "string")
      throw new Error("string expected");
    return new Uint8Array(new TextEncoder().encode(L));
  }
  function j(L) {
    return new TextDecoder().decode(L);
  }
  function b(L) {
    return typeof L == "string" && (L = nt(L)), s(L), L;
  }
  function N(L) {
    return typeof L == "string" && (L = nt(L)), s(L), L;
  }
  function K(...L) {
    let B = 0;
    for (let St = 0; St < L.length; St++) {
      const Dt = L[St];
      s(Dt), B += Dt.length;
    }
    const wt = new Uint8Array(B);
    for (let St = 0, Dt = 0; St < L.length; St++) {
      const Rt = L[St];
      wt.set(Rt, Dt), Dt += Rt.length;
    }
    return wt;
  }
  function P(L, B) {
    if (B !== void 0 && {}.toString.call(B) !== "[object Object]")
      throw new Error("options should be object or undefined");
    return Object.assign(L, B);
  }
  class ot {
  }
  t.Hash = ot;
  function Q(L) {
    const B = (St) => L().update(b(St)).digest(), wt = L();
    return B.outputLen = wt.outputLen, B.blockLen = wt.blockLen, B.create = () => L(), B;
  }
  function Yt(L) {
    const B = (St, Dt) => L(Dt).update(b(St)).digest(), wt = L({});
    return B.outputLen = wt.outputLen, B.blockLen = wt.blockLen, B.create = (St) => L(St), B;
  }
  function Ot(L) {
    const B = (St, Dt) => L(Dt).update(b(St)).digest(), wt = L({});
    return B.outputLen = wt.outputLen, B.blockLen = wt.blockLen, B.create = (St) => L(St), B;
  }
  t.wrapConstructor = Q, t.wrapConstructorWithOpts = Yt, t.wrapXOFConstructorWithOpts = Ot;
  function rt(L = 32) {
    if (e.crypto && typeof e.crypto.getRandomValues == "function")
      return e.crypto.getRandomValues(new Uint8Array(L));
    if (e.crypto && typeof e.crypto.randomBytes == "function")
      return Uint8Array.from(e.crypto.randomBytes(L));
    throw new Error("crypto.getRandomValues must be defined");
  }
})(os);
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.hmac = t.HMAC = void 0;
  const e = os;
  class n extends e.Hash {
    constructor(o, i) {
      super(), this.finished = !1, this.destroyed = !1, (0, e.ahash)(o);
      const c = (0, e.toBytes)(i);
      if (this.iHash = o.create(), typeof this.iHash.update != "function")
        throw new Error("Expected instance of class which extends utils.Hash");
      this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
      const a = this.blockLen, d = new Uint8Array(a);
      d.set(c.length > a ? o.create().update(c).digest() : c);
      for (let h = 0; h < d.length; h++)
        d[h] ^= 54;
      this.iHash.update(d), this.oHash = o.create();
      for (let h = 0; h < d.length; h++)
        d[h] ^= 106;
      this.oHash.update(d), (0, e.clean)(d);
    }
    update(o) {
      return (0, e.aexists)(this), this.iHash.update(o), this;
    }
    digestInto(o) {
      (0, e.aexists)(this), (0, e.abytes)(o, this.outputLen), this.finished = !0, this.iHash.digestInto(o), this.oHash.update(o), this.oHash.digestInto(o), this.destroy();
    }
    digest() {
      const o = new Uint8Array(this.oHash.outputLen);
      return this.digestInto(o), o;
    }
    _cloneInto(o) {
      o || (o = Object.create(Object.getPrototypeOf(this), {}));
      const { oHash: i, iHash: c, finished: a, destroyed: d, blockLen: h, outputLen: u } = this;
      return o = o, o.finished = a, o.destroyed = d, o.blockLen = h, o.outputLen = u, o.oHash = i._cloneInto(o.oHash), o.iHash = c._cloneInto(o.iHash), o;
    }
    clone() {
      return this._cloneInto();
    }
    destroy() {
      this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
    }
  }
  t.HMAC = n;
  const r = (s, o, i) => new n(s, o).update(i).digest();
  t.hmac = r, t.hmac.create = (s, o) => new n(s, o);
})(yw);
var jr = {}, hn = {}, mr = {};
Object.defineProperty(mr, "__esModule", { value: !0 });
mr.SHA512_IV = mr.SHA384_IV = mr.SHA224_IV = mr.SHA256_IV = mr.HashMD = void 0;
mr.setBigUint64 = mw;
mr.Chi = Gv;
mr.Maj = Xv;
const Ao = os;
function mw(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
function Gv(t, e, n) {
  return t & e ^ ~t & n;
}
function Xv(t, e, n) {
  return t & e ^ t & n ^ e & n;
}
let Kv = class extends Ao.Hash {
  constructor(e, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(e), this.view = (0, Ao.createView)(this.buffer);
  }
  update(e) {
    (0, Ao.aexists)(this), e = (0, Ao.toBytes)(e), (0, Ao.abytes)(e);
    const { view: n, buffer: r, blockLen: s } = this, o = e.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = (0, Ao.createView)(e);
        for (; s <= o - i; i += s)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    (0, Ao.aexists)(this), (0, Ao.aoutput)(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, (0, Ao.clean)(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    mw(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = (0, Ao.createView)(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, h[u], o);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: c } = this;
    return e.destroyed = i, e.finished = o, e.length = s, e.pos = c, s % n && e.buffer.set(r), e;
  }
  clone() {
    return this._cloneInto();
  }
};
mr.HashMD = Kv;
mr.SHA256_IV = Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]);
mr.SHA224_IV = Uint32Array.from([
  3238371032,
  914150663,
  812702999,
  4144912697,
  4290775857,
  1750603025,
  1694076839,
  3204075428
]);
mr.SHA384_IV = Uint32Array.from([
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
mr.SHA512_IV = Uint32Array.from([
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
var ge = {};
Object.defineProperty(ge, "__esModule", { value: !0 });
ge.toBig = ge.shrSL = ge.shrSH = ge.rotrSL = ge.rotrSH = ge.rotrBL = ge.rotrBH = ge.rotr32L = ge.rotr32H = ge.rotlSL = ge.rotlSH = ge.rotlBL = ge.rotlBH = ge.add5L = ge.add5H = ge.add4L = ge.add4H = ge.add3L = ge.add3H = void 0;
ge.add = Bw;
ge.fromBig = Nh;
ge.split = ww;
const ll = /* @__PURE__ */ BigInt(2 ** 32 - 1), yf = /* @__PURE__ */ BigInt(32);
function Nh(t, e = !1) {
  return e ? { h: Number(t & ll), l: Number(t >> yf & ll) } : { h: Number(t >> yf & ll) | 0, l: Number(t & ll) | 0 };
}
function ww(t, e = !1) {
  const n = t.length;
  let r = new Uint32Array(n), s = new Uint32Array(n);
  for (let o = 0; o < n; o++) {
    const { h: i, l: c } = Nh(t[o], e);
    [r[o], s[o]] = [i, c];
  }
  return [r, s];
}
const bw = (t, e) => BigInt(t >>> 0) << yf | BigInt(e >>> 0);
ge.toBig = bw;
const Sw = (t, e, n) => t >>> n;
ge.shrSH = Sw;
const xw = (t, e, n) => t << 32 - n | e >>> n;
ge.shrSL = xw;
const vw = (t, e, n) => t >>> n | e << 32 - n;
ge.rotrSH = vw;
const kw = (t, e, n) => t << 32 - n | e >>> n;
ge.rotrSL = kw;
const Aw = (t, e, n) => t << 64 - n | e >>> n - 32;
ge.rotrBH = Aw;
const Ew = (t, e, n) => t >>> n - 32 | e << 64 - n;
ge.rotrBL = Ew;
const $w = (t, e) => e;
ge.rotr32H = $w;
const Iw = (t, e) => t;
ge.rotr32L = Iw;
const Lw = (t, e, n) => t << n | e >>> 32 - n;
ge.rotlSH = Lw;
const Cw = (t, e, n) => e << n | t >>> 32 - n;
ge.rotlSL = Cw;
const Tw = (t, e, n) => e << n - 32 | t >>> 64 - n;
ge.rotlBH = Tw;
const Nw = (t, e, n) => t << n - 32 | e >>> 64 - n;
ge.rotlBL = Nw;
function Bw(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const Mw = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0);
ge.add3L = Mw;
const _w = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0;
ge.add3H = _w;
const Pw = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0);
ge.add4L = Pw;
const Hw = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0;
ge.add4H = Hw;
const Uw = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0);
ge.add5L = Uw;
const Ow = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0;
ge.add5H = Ow;
const Yv = {
  fromBig: Nh,
  split: ww,
  toBig: bw,
  shrSH: Sw,
  shrSL: xw,
  rotrSH: vw,
  rotrSL: kw,
  rotrBH: Aw,
  rotrBL: Ew,
  rotr32H: $w,
  rotr32L: Iw,
  rotlSH: Lw,
  rotlSL: Cw,
  rotlBH: Tw,
  rotlBL: Nw,
  add: Bw,
  add3L: Mw,
  add3H: _w,
  add4L: Pw,
  add4H: Hw,
  add5H: Ow,
  add5L: Uw
};
ge.default = Yv;
Object.defineProperty(hn, "__esModule", { value: !0 });
hn.sha512_224 = hn.sha512_256 = hn.sha384 = hn.sha512 = hn.sha224 = hn.sha256 = hn.SHA512_256 = hn.SHA512_224 = hn.SHA384 = hn.SHA512 = hn.SHA224 = hn.SHA256 = void 0;
const ee = mr, $e = ge, zn = os, qv = /* @__PURE__ */ Uint32Array.from([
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
]), Es = /* @__PURE__ */ new Uint32Array(64);
let Bh = class extends ee.HashMD {
  constructor(e = 32) {
    super(64, e, 8, !1), this.A = ee.SHA256_IV[0] | 0, this.B = ee.SHA256_IV[1] | 0, this.C = ee.SHA256_IV[2] | 0, this.D = ee.SHA256_IV[3] | 0, this.E = ee.SHA256_IV[4] | 0, this.F = ee.SHA256_IV[5] | 0, this.G = ee.SHA256_IV[6] | 0, this.H = ee.SHA256_IV[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: s, E: o, F: i, G: c, H: a } = this;
    return [e, n, r, s, o, i, c, a];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = c | 0, this.H = a | 0;
  }
  process(e, n) {
    for (let u = 0; u < 16; u++, n += 4)
      Es[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = Es[u - 15], w = Es[u - 2], v = (0, zn.rotr)(g, 7) ^ (0, zn.rotr)(g, 18) ^ g >>> 3, y = (0, zn.rotr)(w, 17) ^ (0, zn.rotr)(w, 19) ^ w >>> 10;
      Es[u] = y + Es[u - 7] + v + Es[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const g = (0, zn.rotr)(c, 6) ^ (0, zn.rotr)(c, 11) ^ (0, zn.rotr)(c, 25), w = h + g + (0, ee.Chi)(c, a, d) + qv[u] + Es[u] | 0, y = ((0, zn.rotr)(r, 2) ^ (0, zn.rotr)(r, 13) ^ (0, zn.rotr)(r, 22)) + (0, ee.Maj)(r, s, o) | 0;
      h = d, d = a, a = c, c = i + w | 0, i = o, o = s, s = r, r = w + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, a, d, h);
  }
  roundClean() {
    (0, zn.clean)(Es);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), (0, zn.clean)(this.buffer);
  }
};
hn.SHA256 = Bh;
let Dw = class extends Bh {
  constructor() {
    super(28), this.A = ee.SHA224_IV[0] | 0, this.B = ee.SHA224_IV[1] | 0, this.C = ee.SHA224_IV[2] | 0, this.D = ee.SHA224_IV[3] | 0, this.E = ee.SHA224_IV[4] | 0, this.F = ee.SHA224_IV[5] | 0, this.G = ee.SHA224_IV[6] | 0, this.H = ee.SHA224_IV[7] | 0;
  }
};
hn.SHA224 = Dw;
const Fw = $e.split([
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
].map((t) => BigInt(t))), Wv = Fw[0], Zv = Fw[1], $s = /* @__PURE__ */ new Uint32Array(80), Is = /* @__PURE__ */ new Uint32Array(80);
let Vc = class extends ee.HashMD {
  constructor(e = 64) {
    super(128, e, 16, !1), this.Ah = ee.SHA512_IV[0] | 0, this.Al = ee.SHA512_IV[1] | 0, this.Bh = ee.SHA512_IV[2] | 0, this.Bl = ee.SHA512_IV[3] | 0, this.Ch = ee.SHA512_IV[4] | 0, this.Cl = ee.SHA512_IV[5] | 0, this.Dh = ee.SHA512_IV[6] | 0, this.Dl = ee.SHA512_IV[7] | 0, this.Eh = ee.SHA512_IV[8] | 0, this.El = ee.SHA512_IV[9] | 0, this.Fh = ee.SHA512_IV[10] | 0, this.Fl = ee.SHA512_IV[11] | 0, this.Gh = ee.SHA512_IV[12] | 0, this.Gl = ee.SHA512_IV[13] | 0, this.Hh = ee.SHA512_IV[14] | 0, this.Hl = ee.SHA512_IV[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: d, El: h, Fh: u, Fl: g, Gh: w, Gl: v, Hh: y, Hl: E } = this;
    return [e, n, r, s, o, i, c, a, d, h, u, g, w, v, y, E];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a, d, h, u, g, w, v, y, E) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = w | 0, this.Gl = v | 0, this.Hh = y | 0, this.Hl = E | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      $s[k] = e.getUint32(n), Is[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const $ = $s[k - 15] | 0, M = Is[k - 15] | 0, tt = $e.rotrSH($, M, 1) ^ $e.rotrSH($, M, 8) ^ $e.shrSH($, M, 7), it = $e.rotrSL($, M, 1) ^ $e.rotrSL($, M, 8) ^ $e.shrSL($, M, 7), nt = $s[k - 2] | 0, j = Is[k - 2] | 0, b = $e.rotrSH(nt, j, 19) ^ $e.rotrBH(nt, j, 61) ^ $e.shrSH(nt, j, 6), N = $e.rotrSL(nt, j, 19) ^ $e.rotrBL(nt, j, 61) ^ $e.shrSL(nt, j, 6), K = $e.add4L(it, N, Is[k - 7], Is[k - 16]), P = $e.add4H(K, tt, b, $s[k - 7], $s[k - 16]);
      $s[k] = P | 0, Is[k] = K | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: d, Dl: h, Eh: u, El: g, Fh: w, Fl: v, Gh: y, Gl: E, Hh: U, Hl: F } = this;
    for (let k = 0; k < 80; k++) {
      const $ = $e.rotrSH(u, g, 14) ^ $e.rotrSH(u, g, 18) ^ $e.rotrBH(u, g, 41), M = $e.rotrSL(u, g, 14) ^ $e.rotrSL(u, g, 18) ^ $e.rotrBL(u, g, 41), tt = u & w ^ ~u & y, it = g & v ^ ~g & E, nt = $e.add5L(F, M, it, Zv[k], Is[k]), j = $e.add5H(nt, U, $, tt, Wv[k], $s[k]), b = nt | 0, N = $e.rotrSH(r, s, 28) ^ $e.rotrBH(r, s, 34) ^ $e.rotrBH(r, s, 39), K = $e.rotrSL(r, s, 28) ^ $e.rotrBL(r, s, 34) ^ $e.rotrBL(r, s, 39), P = r & o ^ r & c ^ o & c, ot = s & i ^ s & a ^ i & a;
      U = y | 0, F = E | 0, y = w | 0, E = v | 0, w = u | 0, v = g | 0, { h: u, l: g } = $e.add(d | 0, h | 0, j | 0, b | 0), d = c | 0, h = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const Q = $e.add3L(b, K, ot);
      r = $e.add3H(Q, j, N, P), s = Q | 0;
    }
    ({ h: r, l: s } = $e.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = $e.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = $e.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: h } = $e.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: g } = $e.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: w, l: v } = $e.add(this.Fh | 0, this.Fl | 0, w | 0, v | 0), { h: y, l: E } = $e.add(this.Gh | 0, this.Gl | 0, y | 0, E | 0), { h: U, l: F } = $e.add(this.Hh | 0, this.Hl | 0, U | 0, F | 0), this.set(r, s, o, i, c, a, d, h, u, g, w, v, y, E, U, F);
  }
  roundClean() {
    (0, zn.clean)($s, Is);
  }
  destroy() {
    (0, zn.clean)(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
};
hn.SHA512 = Vc;
let jw = class extends Vc {
  constructor() {
    super(48), this.Ah = ee.SHA384_IV[0] | 0, this.Al = ee.SHA384_IV[1] | 0, this.Bh = ee.SHA384_IV[2] | 0, this.Bl = ee.SHA384_IV[3] | 0, this.Ch = ee.SHA384_IV[4] | 0, this.Cl = ee.SHA384_IV[5] | 0, this.Dh = ee.SHA384_IV[6] | 0, this.Dl = ee.SHA384_IV[7] | 0, this.Eh = ee.SHA384_IV[8] | 0, this.El = ee.SHA384_IV[9] | 0, this.Fh = ee.SHA384_IV[10] | 0, this.Fl = ee.SHA384_IV[11] | 0, this.Gh = ee.SHA384_IV[12] | 0, this.Gl = ee.SHA384_IV[13] | 0, this.Hh = ee.SHA384_IV[14] | 0, this.Hl = ee.SHA384_IV[15] | 0;
  }
};
hn.SHA384 = jw;
const ar = /* @__PURE__ */ Uint32Array.from([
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
]), cr = /* @__PURE__ */ Uint32Array.from([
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
let Rw = class extends Vc {
  constructor() {
    super(28), this.Ah = ar[0] | 0, this.Al = ar[1] | 0, this.Bh = ar[2] | 0, this.Bl = ar[3] | 0, this.Ch = ar[4] | 0, this.Cl = ar[5] | 0, this.Dh = ar[6] | 0, this.Dl = ar[7] | 0, this.Eh = ar[8] | 0, this.El = ar[9] | 0, this.Fh = ar[10] | 0, this.Fl = ar[11] | 0, this.Gh = ar[12] | 0, this.Gl = ar[13] | 0, this.Hh = ar[14] | 0, this.Hl = ar[15] | 0;
  }
};
hn.SHA512_224 = Rw;
let zw = class extends Vc {
  constructor() {
    super(32), this.Ah = cr[0] | 0, this.Al = cr[1] | 0, this.Bh = cr[2] | 0, this.Bl = cr[3] | 0, this.Ch = cr[4] | 0, this.Cl = cr[5] | 0, this.Dh = cr[6] | 0, this.Dl = cr[7] | 0, this.Eh = cr[8] | 0, this.El = cr[9] | 0, this.Fh = cr[10] | 0, this.Fl = cr[11] | 0, this.Gh = cr[12] | 0, this.Gl = cr[13] | 0, this.Hh = cr[14] | 0, this.Hl = cr[15] | 0;
  }
};
hn.SHA512_256 = zw;
hn.sha256 = (0, zn.createHasher)(() => new Bh());
hn.sha224 = (0, zn.createHasher)(() => new Dw());
hn.sha512 = (0, zn.createHasher)(() => new Vc());
hn.sha384 = (0, zn.createHasher)(() => new jw());
hn.sha512_256 = (0, zn.createHasher)(() => new zw());
hn.sha512_224 = (0, zn.createHasher)(() => new Rw());
Object.defineProperty(jr, "__esModule", { value: !0 });
jr.sha224 = jr.SHA224 = jr.sha256 = jr.SHA256 = void 0;
const Hu = hn;
jr.SHA256 = Hu.SHA256;
jr.sha256 = Hu.sha256;
jr.SHA224 = Hu.SHA224;
jr.sha224 = Hu.sha224;
const Jv = /* @__PURE__ */ Im($x);
var Ua = {};
Object.defineProperty(Ua, "__esModule", { value: !0 });
Ua.joseToDer = Ua.derToJose = void 0;
const Vw = zc, Gw = yr;
function Sd(t) {
  return (t / 8 | 0) + (t % 8 === 0 ? 0 : 1);
}
const Qv = {
  ES256: Sd(256),
  ES384: Sd(384),
  ES512: Sd(521)
};
function Xw(t) {
  const e = Qv[t];
  if (e)
    return e;
  throw new Error(`Unknown algorithm "${t}"`);
}
const nu = 128, Kw = 0, tk = 32, ek = 16, nk = 2, Yw = ek | tk | Kw << 6, ru = nk | Kw << 6;
function qw(t) {
  if (t instanceof Uint8Array)
    return t;
  if (typeof t == "string")
    return (0, Vw.toByteArray)((0, Gw.pad)(t));
  throw new TypeError("ECDSA signature must be a Base64 string or a Uint8Array");
}
function rk(t, e) {
  const n = qw(t), r = Xw(e), s = r + 1, o = n.length;
  let i = 0;
  if (n[i++] !== Yw)
    throw new Error('Could not find expected "seq"');
  let c = n[i++];
  if (c === (nu | 1) && (c = n[i++]), o - i < c)
    throw new Error(`"seq" specified length of "${c}", only "${o - i}" remaining`);
  if (n[i++] !== ru)
    throw new Error('Could not find expected "int" for "r"');
  const a = n[i++];
  if (o - i - 2 < a)
    throw new Error(`"r" specified length of "${a}", only "${o - i - 2}" available`);
  if (s < a)
    throw new Error(`"r" specified length of "${a}", max of "${s}" is acceptable`);
  const d = i;
  if (i += a, n[i++] !== ru)
    throw new Error('Could not find expected "int" for "s"');
  const h = n[i++];
  if (o - i !== h)
    throw new Error(`"s" specified length of "${h}", expected "${o - i}"`);
  if (s < h)
    throw new Error(`"s" specified length of "${h}", max of "${s}" is acceptable`);
  const u = i;
  if (i += h, i !== o)
    throw new Error(`Expected to consume entire array, but "${o - i}" bytes remain`);
  const g = r - a, w = r - h, v = new Uint8Array(g + a + w + h);
  for (i = 0; i < g; ++i)
    v[i] = 0;
  v.set(n.subarray(d + Math.max(-g, 0), d + a), i), i = r;
  for (const y = i; i < y + w; ++i)
    v[i] = 0;
  return v.set(n.subarray(u + Math.max(-w, 0), u + h), i), (0, Gw.escape)((0, Vw.fromByteArray)(v));
}
Ua.derToJose = rk;
function U0(t, e, n) {
  let r = 0;
  for (; e + r < n && t[e + r] === 0; )
    ++r;
  return t[e + r] >= nu && --r, r;
}
function ok(t, e) {
  t = qw(t);
  const n = Xw(e), r = t.length;
  if (r !== n * 2)
    throw new TypeError(`"${e}" signatures must be "${n * 2}" bytes, saw "${r}"`);
  const s = U0(t, 0, n), o = U0(t, n, t.length), i = n - s, c = n - o, a = 2 + i + 1 + 1 + c, d = a < nu, h = new Uint8Array((d ? 2 : 3) + a);
  let u = 0;
  return h[u++] = Yw, d ? h[u++] = a : (h[u++] = nu | 1, h[u++] = a & 255), h[u++] = ru, h[u++] = i, s < 0 ? (h[u++] = 0, h.set(t.subarray(0, n), u), u += n) : (h.set(t.subarray(s, n), u), u += n - s), h[u++] = ru, h[u++] = c, o < 0 ? (h[u++] = 0, h.set(t.subarray(n), u)) : h.set(t.subarray(n + o), u), h;
}
Ua.joseToDer = ok;
var es = {};
Object.defineProperty(es, "__esModule", { value: !0 });
es.InvalidTokenError = es.MissingParametersError = void 0;
class sk extends Error {
  constructor(e) {
    super(), this.name = "MissingParametersError", this.message = e || "";
  }
}
es.MissingParametersError = sk;
class ik extends Error {
  constructor(e) {
    super(), this.name = "InvalidTokenError", this.message = e || "";
  }
}
es.InvalidTokenError = ik;
Object.defineProperty(_u, "__esModule", { value: !0 });
_u.SECP256K1Client = void 0;
const ak = yw, ck = jr, Rl = Jv, O0 = Ua, D0 = es, F0 = os;
Rl.utils.hmacSha256Sync = (t, ...e) => {
  const n = ak.hmac.create(ck.sha256, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
class Ww {
  static derivePublicKey(e, n = !0) {
    return e.length === 66 && (e = e.slice(0, 64)), e.length < 64 && (e = e.padStart(64, "0")), (0, F0.bytesToHex)(Rl.getPublicKey(e, n));
  }
  static signHash(e, n, r = "jose") {
    if (!e || !n)
      throw new D0.MissingParametersError("a signing input hash and private key are all required");
    const s = Rl.signSync(e, n.slice(0, 64), {
      der: !0,
      canonical: !1
    });
    if (r === "der")
      return (0, F0.bytesToHex)(s);
    if (r === "jose")
      return (0, O0.derToJose)(s, "ES256");
    throw Error("Invalid signature format");
  }
  static loadSignature(e) {
    return (0, O0.joseToDer)(e, "ES256");
  }
  static verifyHash(e, n, r) {
    if (!e || !n || !r)
      throw new D0.MissingParametersError("a signing input hash, der signature, and public key are all required");
    return Rl.verify(n, e, r, { strict: !1 });
  }
}
_u.SECP256K1Client = Ww;
Ww.algorithmName = "ES256K";
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.cryptoClients = t.SECP256K1Client = void 0;
  const e = _u;
  Object.defineProperty(t, "SECP256K1Client", { enumerable: !0, get: function() {
    return e.SECP256K1Client;
  } });
  const n = {
    ES256K: e.SECP256K1Client
  };
  t.cryptoClients = n;
})(Mu);
var Mi = {};
const lk = /* @__PURE__ */ Im(jm);
var uk = br && br.__awaiter || function(t, e, n, r) {
  function s(o) {
    return o instanceof n ? o : new n(function(i) {
      i(o);
    });
  }
  return new (n || (n = Promise))(function(o, i) {
    function c(h) {
      try {
        d(r.next(h));
      } catch (u) {
        i(u);
      }
    }
    function a(h) {
      try {
        d(r.throw(h));
      } catch (u) {
        i(u);
      }
    }
    function d(h) {
      h.done ? o(h.value) : s(h.value).then(c, a);
    }
    d((r = r.apply(t, e || [])).next());
  });
};
Object.defineProperty(Mi, "__esModule", { value: !0 });
Mi.hashSha256Async = Mi.hashSha256 = void 0;
const dk = jr;
function Zw(t) {
  return (0, dk.sha256)(t);
}
Mi.hashSha256 = Zw;
function fk(t) {
  return uk(this, void 0, void 0, function* () {
    try {
      if (typeof crypto < "u" && typeof crypto.subtle < "u") {
        const n = typeof t == "string" ? new TextEncoder().encode(t) : t, r = yield crypto.subtle.digest("SHA-256", n);
        return new Uint8Array(r);
      } else {
        const n = lk;
        if (!n.createHash)
          throw new Error("`crypto` module does not contain `createHash`");
        return Promise.resolve(n.createHash("sha256").update(t).digest());
      }
    } catch (e) {
      return console.log(e), console.log('Crypto lib not found. Neither the global `crypto.subtle` Web Crypto API, nor the or the Node.js `require("crypto").createHash` module is available. Falling back to JS implementation.'), Promise.resolve(Zw(t));
    }
  });
}
Mi.hashSha256Async = fk;
var hk = br && br.__awaiter || function(t, e, n, r) {
  function s(o) {
    return o instanceof n ? o : new n(function(i) {
      i(o);
    });
  }
  return new (n || (n = Promise))(function(o, i) {
    function c(h) {
      try {
        d(r.next(h));
      } catch (u) {
        i(u);
      }
    }
    function a(h) {
      try {
        d(r.throw(h));
      } catch (u) {
        i(u);
      }
    }
    function d(h) {
      h.done ? o(h.value) : s(h.value).then(c, a);
    }
    d((r = r.apply(t, e || [])).next());
  });
};
Object.defineProperty(Ha, "__esModule", { value: !0 });
Ha.TokenSigner = Ha.createUnsecuredToken = void 0;
const mf = yr, j0 = Mu, pk = es, R0 = Mi;
function wf(t, e) {
  const n = [], r = mf.encode(JSON.stringify(e));
  n.push(r);
  const s = mf.encode(JSON.stringify(t));
  return n.push(s), n.join(".");
}
function gk(t) {
  return wf(t, { typ: "JWT", alg: "none" }) + ".";
}
Ha.createUnsecuredToken = gk;
class yk {
  constructor(e, n) {
    if (!(e && n))
      throw new pk.MissingParametersError("a signing algorithm and private key are required");
    if (typeof e != "string")
      throw new Error("signing algorithm parameter must be a string");
    if (e = e.toUpperCase(), !j0.cryptoClients.hasOwnProperty(e))
      throw new Error("invalid signing algorithm");
    this.tokenType = "JWT", this.cryptoClient = j0.cryptoClients[e], this.rawPrivateKey = n;
  }
  header(e = {}) {
    const n = { typ: this.tokenType, alg: this.cryptoClient.algorithmName };
    return Object.assign({}, n, e);
  }
  sign(e, n = !1, r = {}) {
    const s = this.header(r), o = wf(e, s), i = (0, R0.hashSha256)(o);
    return this.createWithSignedHash(e, n, s, o, i);
  }
  signAsync(e, n = !1, r = {}) {
    return hk(this, void 0, void 0, function* () {
      const s = this.header(r), o = wf(e, s), i = yield (0, R0.hashSha256Async)(o);
      return this.createWithSignedHash(e, n, s, o, i);
    });
  }
  createWithSignedHash(e, n, r, s, o) {
    const i = this.cryptoClient.signHash(o, this.rawPrivateKey);
    return n ? {
      header: [mf.encode(JSON.stringify(r))],
      payload: JSON.stringify(e),
      signature: [i]
    } : [s, i].join(".");
  }
}
Ha.TokenSigner = yk;
var Uu = {};
Object.defineProperty(Uu, "__esModule", { value: !0 });
Uu.TokenVerifier = void 0;
const mk = yr, z0 = Mu, wk = es, ul = Mi;
class bk {
  constructor(e, n) {
    if (!(e && n))
      throw new wk.MissingParametersError("a signing algorithm and public key are required");
    if (typeof e != "string")
      throw "signing algorithm parameter must be a string";
    if (e = e.toUpperCase(), !z0.cryptoClients.hasOwnProperty(e))
      throw "invalid signing algorithm";
    this.tokenType = "JWT", this.cryptoClient = z0.cryptoClients[e], this.rawPublicKey = n;
  }
  verify(e) {
    return typeof e == "string" ? this.verifyCompact(e, !1) : typeof e == "object" ? this.verifyExpanded(e, !1) : !1;
  }
  verifyAsync(e) {
    return typeof e == "string" ? this.verifyCompact(e, !0) : typeof e == "object" ? this.verifyExpanded(e, !0) : Promise.resolve(!1);
  }
  verifyCompact(e, n) {
    const r = e.split("."), s = r[0] + "." + r[1], o = (i) => {
      const c = this.cryptoClient.loadSignature(r[2]);
      return this.cryptoClient.verifyHash(i, c, this.rawPublicKey);
    };
    if (n)
      return (0, ul.hashSha256Async)(s).then((i) => o(i));
    {
      const i = (0, ul.hashSha256)(s);
      return o(i);
    }
  }
  verifyExpanded(e, n) {
    const r = [e.header.join("."), mk.encode(e.payload)].join(".");
    let s = !0;
    const o = (i) => (e.signature.map((c) => {
      const a = this.cryptoClient.loadSignature(c);
      this.cryptoClient.verifyHash(i, a, this.rawPublicKey) || (s = !1);
    }), s);
    if (n)
      return (0, ul.hashSha256Async)(r).then((i) => o(i));
    {
      const i = (0, ul.hashSha256)(r);
      return o(i);
    }
  }
}
Uu.TokenVerifier = bk;
var Ou = {};
Object.defineProperty(Ou, "__esModule", { value: !0 });
Ou.decodeToken = void 0;
const dl = yr;
function Sk(t) {
  if (typeof t == "string") {
    const e = t.split("."), n = JSON.parse(dl.decode(e[0])), r = JSON.parse(dl.decode(e[1])), s = e[2];
    return {
      header: n,
      payload: r,
      signature: s
    };
  } else if (typeof t == "object") {
    if (typeof t.payload != "string")
      throw new Error("Expected token payload to be a base64 or json string");
    let e = t.payload;
    t.payload[0] !== "{" && (e = dl.decode(e));
    const n = [];
    return t.header.map((r) => {
      const s = JSON.parse(dl.decode(r));
      n.push(s);
    }), {
      header: n,
      payload: JSON.parse(e),
      signature: t.signature
    };
  }
}
Ou.decodeToken = Sk;
(function(t) {
  var e = br && br.__createBinding || (Object.create ? function(r, s, o, i) {
    i === void 0 && (i = o);
    var c = Object.getOwnPropertyDescriptor(s, o);
    (!c || ("get" in c ? !s.__esModule : c.writable || c.configurable)) && (c = { enumerable: !0, get: function() {
      return s[o];
    } }), Object.defineProperty(r, i, c);
  } : function(r, s, o, i) {
    i === void 0 && (i = o), r[i] = s[o];
  }), n = br && br.__exportStar || function(r, s) {
    for (var o in r) o !== "default" && !Object.prototype.hasOwnProperty.call(s, o) && e(s, r, o);
  };
  Object.defineProperty(t, "__esModule", { value: !0 }), n(Ha, t), n(Uu, t), n(Ou, t), n(es, t), n(Mu, t);
})(rr);
function xk(t) {
  return `did:btc-addr:${t}`;
}
function vk(t) {
  const e = t.split(":");
  if (e.length !== 3)
    throw new k0("Decentralized IDs must have 3 parts");
  if (e[0].toLowerCase() !== "did")
    throw new k0('Decentralized IDs must start with "did"');
  return e[1].toLowerCase();
}
function Jw(t) {
  if (t)
    return vk(t) === "btc-addr" ? t.split(":")[2] : void 0;
}
const kk = "1.4.0";
function Ak() {
  return Nv();
}
function Ek(t, e, n, r = Nm.slice(), s, o = LS().getTime(), i = {}) {
  const c = (w) => {
    const v = bh("location", {
      throwIfUnavailable: !0,
      usageDesc: `makeAuthRequest([${w}=undefined])`
    });
    return v == null ? void 0 : v.origin;
  };
  e || (e = `${c("redirectURI")}/`), n || (n = `${c("manifestURI")}/manifest.json`), s || (s = c("appDomain"));
  const a = Object.assign({}, i, {
    jti: TS(),
    iat: Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3),
    exp: Math.floor(o / 1e3),
    iss: null,
    public_keys: [],
    domain_name: s,
    manifest_uri: n,
    redirect_uri: e,
    version: kk,
    do_not_include_profile: !0,
    supports_hub_url: !0,
    scopes: r
  }), d = rr.SECP256K1Client.derivePublicKey(t);
  a.public_keys = [d];
  const h = cw(d);
  return a.iss = xk(h), new rr.TokenSigner("ES256k", t).sign(a);
}
async function V0(t, e) {
  const n = jc(qe(e)), r = JSON.parse(n), s = await fw(t, r);
  if (typeof s != "string")
    throw new Error("Unable to correctly decrypt private key");
  return s;
}
function $k(t) {
  const e = rr.decodeToken(t).payload;
  if (typeof e == "string")
    throw new Error("Unexpected token payload type of string");
  const n = e.public_keys;
  if (n.length === 1) {
    const r = n[0];
    try {
      return new rr.TokenVerifier("ES256k", r).verify(t);
    } catch {
      return !1;
    }
  } else
    throw new Error("Multiple public keys are not supported");
}
function Ik(t) {
  const e = rr.decodeToken(t).payload;
  if (typeof e == "string")
    throw new Error("Unexpected token payload type of string");
  const n = e.public_keys, r = Jw(e.iss);
  if (n.length === 1) {
    if (cw(n[0]) === r)
      return !0;
  } else
    throw new Error("Multiple public keys are not supported");
  return !1;
}
function Lk(t) {
  const e = rr.decodeToken(t).payload;
  if (typeof e == "string")
    throw new Error("Unexpected token payload type of string");
  if (e.iat) {
    if (typeof e.iat != "number")
      return !1;
    const n = new Date(e.iat * 1e3);
    return !((/* @__PURE__ */ new Date()).getTime() < n.getTime());
  } else
    return !0;
}
function Ck(t) {
  const e = rr.decodeToken(t).payload;
  if (typeof e == "string")
    throw new Error("Unexpected token payload type of string");
  if (e.exp) {
    if (typeof e.exp != "number")
      return !1;
    const n = new Date(e.exp * 1e3);
    return !((/* @__PURE__ */ new Date()).getTime() > n.getTime());
  } else
    return !0;
}
function Tk(t) {
  const e = [
    Ck(t),
    Lk(t),
    $k(t),
    Ik(t)
  ];
  return Promise.resolve(e.every((n) => n));
}
const G0 = "1.0.0";
class ti {
  constructor(e) {
    this.version = G0, this.userData = e.userData, this.transitKey = e.transitKey, this.etags = e.etags ? e.etags : {};
  }
  static fromJSON(e) {
    if (e.version !== G0)
      throw new uf(`JSON data version ${e.version} not supported by SessionData`);
    const n = {
      coreNode: e.coreNode,
      userData: e.userData,
      transitKey: e.transitKey,
      etags: e.etags
    };
    return new ti(n);
  }
  toString() {
    return JSON.stringify(this);
  }
}
class Qw {
  constructor(e) {
    if (e) {
      const n = new ti(e);
      this.setSessionData(n);
    }
  }
  getSessionData() {
    throw new Error("Abstract class");
  }
  setSessionData(e) {
    throw new Error("Abstract class");
  }
  deleteSessionData() {
    throw new Error("Abstract class");
  }
}
class X0 extends Qw {
  constructor(e) {
    super(e), this.sessionData || this.setSessionData(new ti({}));
  }
  getSessionData() {
    if (!this.sessionData)
      throw new Bm("No session data was found.");
    return this.sessionData;
  }
  setSessionData(e) {
    return this.sessionData = e, !0;
  }
  deleteSessionData() {
    return this.setSessionData(new ti({})), !0;
  }
}
class K0 extends Qw {
  constructor(e) {
    if (super(e), e && e.storeOptions && e.storeOptions.localStorageKey && typeof e.storeOptions.localStorageKey == "string" ? this.key = e.storeOptions.localStorageKey : this.key = ES, !localStorage.getItem(this.key)) {
      const r = new ti({});
      this.setSessionData(r);
    }
  }
  getSessionData() {
    const e = localStorage.getItem(this.key);
    if (!e)
      throw new Bm("No session data was found in localStorage");
    const n = JSON.parse(e);
    return ti.fromJSON(n);
  }
  setSessionData(e) {
    return localStorage.setItem(this.key, e.toString()), !0;
  }
  deleteSessionData() {
    return localStorage.removeItem(this.key), this.setSessionData(new ti({})), !0;
  }
}
var Cc;
(function(t) {
  t[t.Mainnet = 1] = "Mainnet", t[t.Testnet = 2147483648] = "Testnet";
})(Cc || (Cc = {}));
var ou;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(ou || (ou = {}));
Cc.Mainnet;
var Qo;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Qo || (Qo = {}));
var Bo;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Bo || (Bo = {}));
Qo.Mainnet;
const tb = {
  chainId: Cc.Mainnet,
  transactionVersion: Qo.Mainnet,
  peerNetworkId: ou.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: Bo.MainnetSingleSig,
    multiSig: Bo.MainnetMultiSig
  },
  client: { baseUrl: Mm }
}, bf = {
  chainId: Cc.Testnet,
  transactionVersion: Qo.Testnet,
  peerNetworkId: ou.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: Bo.TestnetSingleSig,
    multiSig: Bo.TestnetMultiSig
  },
  client: { baseUrl: _m }
}, zl = {
  ...bf,
  addressVersion: { ...bf.addressVersion },
  magicBytes: "id",
  client: { baseUrl: Pm }
}, Nk = {
  ...zl,
  addressVersion: { ...zl.addressVersion },
  client: { ...zl.client }
};
function Bk(t) {
  switch (t) {
    case "mainnet":
      return tb;
    case "testnet":
      return bf;
    case "devnet":
      return zl;
    case "mocknet":
      return Nk;
    default:
      throw new Error(`Unknown network name: ${t}`);
  }
}
function eb(t) {
  return typeof t == "string" ? Bk(t) : t;
}
var Y0;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Y0 || (Y0 = {}));
var q0;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3", t[t.Clarity4 = 4] = "Clarity4", t[t.Clarity5 = 5] = "Clarity5", t[t.Clarity6 = 6] = "Clarity6";
})(q0 || (q0 = {}));
var ao;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(ao || (ao = {}));
const xd = ["onChainOnly", "offChainOnly", "any"];
xd[0] + "", ao.OnChainOnly, xd[1] + "", ao.OffChainOnly, xd[2] + "", ao.Any, ao.OnChainOnly + "", ao.OnChainOnly, ao.OffChainOnly + "", ao.OffChainOnly, ao.Any + "", ao.Any;
var W0;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny", t[t.Originator = 3] = "Originator";
})(W0 || (W0 = {}));
var Z0;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible", t[t.Staking = 3] = "Staking", t[t.PoX = 4] = "PoX";
})(Z0 || (Z0 = {}));
var J0;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(J0 || (J0 = {}));
var Zo;
(function(t) {
  t[t.P2PKH = 0] = "P2PKH", t[t.P2SH = 1] = "P2SH", t[t.P2WPKH = 2] = "P2WPKH", t[t.P2WSH = 3] = "P2WSH", t[t.P2SHNonSequential = 5] = "P2SHNonSequential", t[t.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(Zo || (Zo = {}));
var Q0;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(Q0 || (Q0 = {}));
var tg;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(tg || (tg = {}));
var eg;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend", t[t.MaybeSent = 18] = "MaybeSent";
})(eg || (eg = {}));
var ng;
(function(t) {
  t[t.WillNotPerform = 48] = "WillNotPerform", t[t.MayPerform = 49] = "MayPerform", t[t.WillPerform = 50] = "WillPerform";
})(ng || (ng = {}));
var rg;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(rg || (rg = {}));
var og;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(og || (og = {}));
var sg;
(function(t) {
  t[t.BlockFound = 0] = "BlockFound", t[t.Extended = 1] = "Extended", t[t.ExtendedRuntime = 2] = "ExtendedRuntime", t[t.ExtendedReadCount = 3] = "ExtendedReadCount", t[t.ExtendedReadLength = 4] = "ExtendedReadLength", t[t.ExtendedWriteCount = 5] = "ExtendedWriteCount", t[t.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(sg || (sg = {}));
var ig;
(function(t) {
  t[t.PublicKeyCompressed = 0] = "PublicKeyCompressed", t[t.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", t[t.SignatureCompressed = 2] = "SignatureCompressed", t[t.SignatureUncompressed = 3] = "SignatureUncompressed";
})(ig || (ig = {}));
var ag;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.ServerFailureDatabase = "ServerFailureDatabase", t.ServerFailureOther = "ServerFailureOther";
})(ag || (ag = {}));
function Sf(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function Mk(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function nb(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function _k(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Sf(t.outputLen), Sf(t.blockLen);
}
function Pk(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function Hk(t, e) {
  nb(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const xi = {
  number: Sf,
  bool: Mk,
  bytes: nb,
  hash: _k,
  exists: Pk,
  output: Hk
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const vd = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), Eo = (t, e) => t << 32 - e | t >>> e, Uk = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!Uk)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function Ok(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function Mh(t) {
  if (typeof t == "string" && (t = Ok(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let rb = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Xi(t) {
  const e = (r) => t().update(Mh(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
let ob = class extends rb {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, xi.hash(e);
    const r = Mh(n);
    if (this.iHash = e.create(), typeof this.iHash.update != "function")
      throw new TypeError("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const s = this.blockLen, o = new Uint8Array(s);
    o.set(r.length > s ? e.create().update(r).digest() : r);
    for (let i = 0; i < o.length; i++)
      o[i] ^= 54;
    this.iHash.update(o), this.oHash = e.create();
    for (let i = 0; i < o.length; i++)
      o[i] ^= 106;
    this.oHash.update(o), o.fill(0);
  }
  update(e) {
    return xi.exists(this), this.iHash.update(e), this;
  }
  digestInto(e) {
    xi.exists(this), xi.bytes(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
  }
  digest() {
    const e = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(e), e;
  }
  _cloneInto(e) {
    e || (e = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: c } = this;
    return e = e, e.finished = s, e.destroyed = o, e.blockLen = i, e.outputLen = c, e.oHash = n._cloneInto(e.oHash), e.iHash = r._cloneInto(e.iHash), e;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const sb = (t, e, n) => new ob(t, e).update(n).digest();
sb.create = (t, e) => new ob(t, e);
function Dk(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
let _h = class extends rb {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = vd(this.buffer);
  }
  update(e) {
    xi.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = Mh(e);
    const o = e.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = vd(e);
        for (; s <= o - i; i += s)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    xi.exists(this), xi.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    Dk(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = vd(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, h[u], o);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: c } = this;
    return e.length = s, e.pos = c, e.finished = o, e.destroyed = i, s % n && e.buffer.set(r), e;
  }
};
const Fk = (t, e, n) => t & e ^ ~t & n, jk = (t, e, n) => t & e ^ t & n ^ e & n, Rk = new Uint32Array([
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
]), Ls = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Cs = new Uint32Array(64);
let ib = class extends _h {
  constructor() {
    super(64, 32, 8, !1), this.A = Ls[0] | 0, this.B = Ls[1] | 0, this.C = Ls[2] | 0, this.D = Ls[3] | 0, this.E = Ls[4] | 0, this.F = Ls[5] | 0, this.G = Ls[6] | 0, this.H = Ls[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: s, E: o, F: i, G: c, H: a } = this;
    return [e, n, r, s, o, i, c, a];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = c | 0, this.H = a | 0;
  }
  process(e, n) {
    for (let u = 0; u < 16; u++, n += 4)
      Cs[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = Cs[u - 15], w = Cs[u - 2], v = Eo(g, 7) ^ Eo(g, 18) ^ g >>> 3, y = Eo(w, 17) ^ Eo(w, 19) ^ w >>> 10;
      Cs[u] = y + Cs[u - 7] + v + Cs[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const g = Eo(c, 6) ^ Eo(c, 11) ^ Eo(c, 25), w = h + g + Fk(c, a, d) + Rk[u] + Cs[u] | 0, y = (Eo(r, 2) ^ Eo(r, 13) ^ Eo(r, 22)) + jk(r, s, o) | 0;
      h = d, d = a, a = c, c = i + w | 0, i = o, o = s, s = r, r = w + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, a, d, h);
  }
  roundClean() {
    Cs.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, zk = class extends ib {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const ab = Xi(() => new ib());
Xi(() => new zk());
var Ki = {}, Ph = {};
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.c32decode = t.c32normalize = t.c32encode = t.c32 = void 0;
  const e = os;
  t.c32 = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  const n = "0123456789abcdef";
  function r(i, c) {
    if (!i.match(/^[0-9a-fA-F]*$/))
      throw new Error("Not a hex-encoded string");
    i.length % 2 !== 0 && (i = `0${i}`), i = i.toLowerCase();
    let a = [], d = 0;
    for (let w = i.length - 1; w >= 0; w--)
      if (d < 4) {
        const v = n.indexOf(i[w]) >> d;
        let y = 0;
        w !== 0 && (y = n.indexOf(i[w - 1]));
        const E = 1 + d, U = y % (1 << E) << 5 - E, F = t.c32[v + U];
        d = E, a.unshift(F);
      } else
        d = 0;
    let h = 0;
    for (let w = 0; w < a.length && a[w] === "0"; w++)
      h++;
    a = a.slice(h);
    const u = new TextDecoder().decode((0, e.hexToBytes)(i)).match(/^\u0000*/), g = u ? u[0].length : 0;
    for (let w = 0; w < g; w++)
      a.unshift(t.c32[0]);
    if (c) {
      const w = c - a.length;
      for (let v = 0; v < w; v++)
        a.unshift(t.c32[0]);
    }
    return a.join("");
  }
  t.c32encode = r;
  function s(i) {
    return i.toUpperCase().replace(/O/g, "0").replace(/L|I/g, "1");
  }
  t.c32normalize = s;
  function o(i, c) {
    if (i = s(i), !i.match(`^[${t.c32}]*$`))
      throw new Error("Not a c32-encoded string");
    const a = i.match(`^${t.c32[0]}*`), d = a ? a[0].length : 0;
    let h = [], u = 0, g = 0;
    for (let y = i.length - 1; y >= 0; y--) {
      g === 4 && (h.unshift(n[u]), g = 0, u = 0);
      const U = (t.c32.indexOf(i[y]) << g) + u, F = n[U % 16];
      if (g += 1, u = U >> 4, u > 1 << g)
        throw new Error("Panic error in decoding.");
      h.unshift(F);
    }
    h.unshift(n[u]), h.length % 2 === 1 && h.unshift("0");
    let w = 0;
    for (let y = 0; y < h.length && h[y] === "0"; y++)
      w++;
    h = h.slice(w - w % 2);
    let v = h.join("");
    for (let y = 0; y < d; y++)
      v = `00${v}`;
    if (c) {
      const y = c * 2 - v.length;
      for (let E = 0; E < y; E += 2)
        v = `00${v}`;
    }
    return v;
  }
  t.c32decode = o;
})(Ph);
var _i = {};
Object.defineProperty(_i, "__esModule", { value: !0 });
_i.c32checkDecode = _i.c32checkEncode = void 0;
const cg = jr, lg = os, vc = Ph;
function cb(t) {
  const e = (0, cg.sha256)((0, cg.sha256)((0, lg.hexToBytes)(t)));
  return (0, lg.bytesToHex)(e.slice(0, 4));
}
function Vk(t, e) {
  if (t < 0 || t >= 32)
    throw new Error("Invalid version (must be between 0 and 31)");
  if (!e.match(/^[0-9a-fA-F]*$/))
    throw new Error("Invalid data (not a hex string)");
  e = e.toLowerCase(), e.length % 2 !== 0 && (e = `0${e}`);
  let n = t.toString(16);
  n.length === 1 && (n = `0${n}`);
  const r = cb(`${n}${e}`), s = (0, vc.c32encode)(`${e}${r}`);
  return `${vc.c32[t]}${s}`;
}
_i.c32checkEncode = Vk;
function Gk(t) {
  t = (0, vc.c32normalize)(t);
  const e = (0, vc.c32decode)(t.slice(1)), n = t[0], r = vc.c32.indexOf(n), s = e.slice(-8);
  let o = r.toString(16);
  if (o.length === 1 && (o = `0${o}`), cb(`${o}${e.substring(0, e.length - 8)}`) !== s)
    throw new Error("Invalid c32check string: checksum mismatch");
  return [r, e.substring(0, e.length - 8)];
}
_i.c32checkDecode = Gk;
var lb = {}, Oa = {};
Object.defineProperty(Oa, "__esModule", { value: !0 });
Oa.decode = Oa.encode = void 0;
const su = jr, ug = os, ub = rw, db = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function Xk(t, e = "00") {
  const n = typeof t == "string" ? (0, ug.hexToBytes)(t) : t, r = typeof e == "string" ? (0, ug.hexToBytes)(e) : t;
  if (!(n instanceof Uint8Array) || !(r instanceof Uint8Array))
    throw new TypeError("Argument must be of type Uint8Array or string");
  const s = (0, su.sha256)((0, su.sha256)(new Uint8Array([...r, ...n])));
  return ub(db).encode([...r, ...n, ...s.slice(0, 4)]);
}
Oa.encode = Xk;
function Kk(t) {
  const e = ub(db).decode(t), n = e.slice(0, 1), r = e.slice(1, -4), s = (0, su.sha256)((0, su.sha256)(new Uint8Array([...n, ...r])));
  return e.slice(-4).forEach((o, i) => {
    if (o !== s[i])
      throw new Error("Invalid checksum");
  }), { prefix: n, data: r };
}
Oa.decode = Kk;
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.c32ToB58 = t.b58ToC32 = t.c32addressDecode = t.c32address = t.versions = void 0;
  const e = _i, n = Oa, r = os;
  t.versions = {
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
  s[0] = t.versions.mainnet.p2pkh, s[5] = t.versions.mainnet.p2sh, s[111] = t.versions.testnet.p2pkh, s[196] = t.versions.testnet.p2sh;
  const o = {};
  o[t.versions.mainnet.p2pkh] = 0, o[t.versions.mainnet.p2sh] = 5, o[t.versions.testnet.p2pkh] = 111, o[t.versions.testnet.p2sh] = 196;
  function i(h, u) {
    if (!u.match(/^[0-9a-fA-F]{40}$/))
      throw new Error("Invalid argument: not a hash160 hex string");
    return `S${(0, e.c32checkEncode)(h, u)}`;
  }
  t.c32address = i;
  function c(h) {
    if (h.length <= 5)
      throw new Error("Invalid c32 address: invalid length");
    if (h[0] != "S")
      throw new Error('Invalid c32 address: must start with "S"');
    return (0, e.c32checkDecode)(h.slice(1));
  }
  t.c32addressDecode = c;
  function a(h, u = -1) {
    const g = n.decode(h), w = (0, r.bytesToHex)(g.data), v = parseInt((0, r.bytesToHex)(g.prefix), 16);
    let y;
    return u < 0 ? (y = v, s[v] !== void 0 && (y = s[v])) : y = u, i(y, w);
  }
  t.b58ToC32 = a;
  function d(h, u = -1) {
    const g = c(h), w = g[0], v = g[1];
    let y;
    u < 0 ? (y = w, o[w] !== void 0 && (y = o[w])) : y = u;
    let E = y.toString(16);
    return E.length === 1 && (E = `0${E}`), n.encode(v, E);
  }
  t.c32ToB58 = d;
})(lb);
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.b58ToC32 = t.c32ToB58 = t.versions = t.c32normalize = t.c32addressDecode = t.c32address = t.c32checkDecode = t.c32checkEncode = t.c32decode = t.c32encode = void 0;
  const e = Ph;
  Object.defineProperty(t, "c32encode", { enumerable: !0, get: function() {
    return e.c32encode;
  } }), Object.defineProperty(t, "c32decode", { enumerable: !0, get: function() {
    return e.c32decode;
  } }), Object.defineProperty(t, "c32normalize", { enumerable: !0, get: function() {
    return e.c32normalize;
  } });
  const n = _i;
  Object.defineProperty(t, "c32checkEncode", { enumerable: !0, get: function() {
    return n.c32checkEncode;
  } }), Object.defineProperty(t, "c32checkDecode", { enumerable: !0, get: function() {
    return n.c32checkDecode;
  } });
  const r = lb;
  Object.defineProperty(t, "c32address", { enumerable: !0, get: function() {
    return r.c32address;
  } }), Object.defineProperty(t, "c32addressDecode", { enumerable: !0, get: function() {
    return r.c32addressDecode;
  } }), Object.defineProperty(t, "c32ToB58", { enumerable: !0, get: function() {
    return r.c32ToB58;
  } }), Object.defineProperty(t, "b58ToC32", { enumerable: !0, get: function() {
    return r.b58ToC32;
  } }), Object.defineProperty(t, "versions", { enumerable: !0, get: function() {
    return r.versions;
  } });
})(Ki);
function Yk(t, e) {
  switch (e = eb(e ?? tb), t) {
    case Zo.P2PKH:
      switch (e.transactionVersion) {
        case Qo.Mainnet:
          return Bo.MainnetSingleSig;
        case Qo.Testnet:
          return Bo.TestnetSingleSig;
        default:
          throw new Error(`Unexpected transactionVersion ${e.transactionVersion} for hashMode ${t}`);
      }
    case Zo.P2SH:
    case Zo.P2SHNonSequential:
    case Zo.P2WPKH:
    case Zo.P2WSH:
    case Zo.P2WSHNonSequential:
      switch (e.transactionVersion) {
        case Qo.Mainnet:
          return Bo.MainnetMultiSig;
        case Qo.Testnet:
          return Bo.TestnetMultiSig;
        default:
          throw new Error(`Unexpected transactionVersion ${e.transactionVersion} for hashMode ${t}`);
      }
    default:
      throw new Error(`Unexpected hashMode ${t}`);
  }
}
const qk = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), fb = Uint8Array.from({ length: 16 }, (t, e) => e), Wk = fb.map((t) => (9 * t + 5) % 16);
let Hh = [fb], Uh = [Wk];
for (let t = 0; t < 4; t++)
  for (let e of [Hh, Uh])
    e.push(e[t].map((n) => qk[n]));
const hb = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), Zk = Hh.map((t, e) => t.map((n) => hb[e][n])), Jk = Uh.map((t, e) => t.map((n) => hb[e][n])), Qk = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), tA = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), fl = (t, e) => t << e | t >>> 32 - e;
function dg(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const hl = new Uint32Array(16);
let eA = class extends _h {
  constructor() {
    super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
  }
  get() {
    const { h0: e, h1: n, h2: r, h3: s, h4: o } = this;
    return [e, n, r, s, o];
  }
  set(e, n, r, s, o) {
    this.h0 = e | 0, this.h1 = n | 0, this.h2 = r | 0, this.h3 = s | 0, this.h4 = o | 0;
  }
  process(e, n) {
    for (let w = 0; w < 16; w++, n += 4)
      hl[w] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, a = c, d = this.h3 | 0, h = d, u = this.h4 | 0, g = u;
    for (let w = 0; w < 5; w++) {
      const v = 4 - w, y = Qk[w], E = tA[w], U = Hh[w], F = Uh[w], k = Zk[w], $ = Jk[w];
      for (let M = 0; M < 16; M++) {
        const tt = fl(r + dg(w, o, c, d) + hl[U[M]] + y, k[M]) + u | 0;
        r = u, u = d, d = fl(c, 10) | 0, c = o, o = tt;
      }
      for (let M = 0; M < 16; M++) {
        const tt = fl(s + dg(v, i, a, h) + hl[F[M]] + E, $[M]) + g | 0;
        s = g, g = h, h = fl(a, 10) | 0, a = i, i = tt;
      }
    }
    this.set(this.h1 + c + h | 0, this.h2 + d + g | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + a | 0);
  }
  roundClean() {
    hl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const nA = Xi(() => new eA()), pl = BigInt(2 ** 32 - 1), xf = BigInt(32);
function pb(t, e = !1) {
  return e ? { h: Number(t & pl), l: Number(t >> xf & pl) } : { h: Number(t >> xf & pl) | 0, l: Number(t & pl) | 0 };
}
function rA(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: o, l: i } = pb(t[s], e);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const oA = (t, e) => BigInt(t >>> 0) << xf | BigInt(e >>> 0), sA = (t, e, n) => t >>> n, iA = (t, e, n) => t << 32 - n | e >>> n, aA = (t, e, n) => t >>> n | e << 32 - n, cA = (t, e, n) => t << 32 - n | e >>> n, lA = (t, e, n) => t << 64 - n | e >>> n - 32, uA = (t, e, n) => t >>> n - 32 | e << 64 - n, dA = (t, e) => e, fA = (t, e) => t, hA = (t, e, n) => t << n | e >>> 32 - n, pA = (t, e, n) => e << n | t >>> 32 - n, gA = (t, e, n) => e << n - 32 | t >>> 64 - n, yA = (t, e, n) => t << n - 32 | e >>> 64 - n;
function mA(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const wA = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), bA = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, SA = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), xA = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, vA = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), kA = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, Ie = {
  fromBig: pb,
  split: rA,
  toBig: oA,
  shrSH: sA,
  shrSL: iA,
  rotrSH: aA,
  rotrSL: cA,
  rotrBH: lA,
  rotrBL: uA,
  rotr32H: dA,
  rotr32L: fA,
  rotlSH: hA,
  rotlSL: pA,
  rotlBH: gA,
  rotlBL: yA,
  add: mA,
  add3L: wA,
  add3H: bA,
  add4L: SA,
  add4H: xA,
  add5H: kA,
  add5L: vA
}, [AA, EA] = Ie.split([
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
].map((t) => BigInt(t))), Ts = new Uint32Array(80), Ns = new Uint32Array(80);
let Du = class extends _h {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: d, El: h, Fh: u, Fl: g, Gh: w, Gl: v, Hh: y, Hl: E } = this;
    return [e, n, r, s, o, i, c, a, d, h, u, g, w, v, y, E];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a, d, h, u, g, w, v, y, E) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = w | 0, this.Gl = v | 0, this.Hh = y | 0, this.Hl = E | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      Ts[k] = e.getUint32(n), Ns[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const $ = Ts[k - 15] | 0, M = Ns[k - 15] | 0, tt = Ie.rotrSH($, M, 1) ^ Ie.rotrSH($, M, 8) ^ Ie.shrSH($, M, 7), it = Ie.rotrSL($, M, 1) ^ Ie.rotrSL($, M, 8) ^ Ie.shrSL($, M, 7), nt = Ts[k - 2] | 0, j = Ns[k - 2] | 0, b = Ie.rotrSH(nt, j, 19) ^ Ie.rotrBH(nt, j, 61) ^ Ie.shrSH(nt, j, 6), N = Ie.rotrSL(nt, j, 19) ^ Ie.rotrBL(nt, j, 61) ^ Ie.shrSL(nt, j, 6), K = Ie.add4L(it, N, Ns[k - 7], Ns[k - 16]), P = Ie.add4H(K, tt, b, Ts[k - 7], Ts[k - 16]);
      Ts[k] = P | 0, Ns[k] = K | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: d, Dl: h, Eh: u, El: g, Fh: w, Fl: v, Gh: y, Gl: E, Hh: U, Hl: F } = this;
    for (let k = 0; k < 80; k++) {
      const $ = Ie.rotrSH(u, g, 14) ^ Ie.rotrSH(u, g, 18) ^ Ie.rotrBH(u, g, 41), M = Ie.rotrSL(u, g, 14) ^ Ie.rotrSL(u, g, 18) ^ Ie.rotrBL(u, g, 41), tt = u & w ^ ~u & y, it = g & v ^ ~g & E, nt = Ie.add5L(F, M, it, EA[k], Ns[k]), j = Ie.add5H(nt, U, $, tt, AA[k], Ts[k]), b = nt | 0, N = Ie.rotrSH(r, s, 28) ^ Ie.rotrBH(r, s, 34) ^ Ie.rotrBH(r, s, 39), K = Ie.rotrSL(r, s, 28) ^ Ie.rotrBL(r, s, 34) ^ Ie.rotrBL(r, s, 39), P = r & o ^ r & c ^ o & c, ot = s & i ^ s & a ^ i & a;
      U = y | 0, F = E | 0, y = w | 0, E = v | 0, w = u | 0, v = g | 0, { h: u, l: g } = Ie.add(d | 0, h | 0, j | 0, b | 0), d = c | 0, h = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const Q = Ie.add3L(b, K, ot);
      r = Ie.add3H(Q, j, N, P), s = Q | 0;
    }
    ({ h: r, l: s } = Ie.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Ie.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = Ie.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: h } = Ie.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: g } = Ie.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: w, l: v } = Ie.add(this.Fh | 0, this.Fl | 0, w | 0, v | 0), { h: y, l: E } = Ie.add(this.Gh | 0, this.Gl | 0, y | 0, E | 0), { h: U, l: F } = Ie.add(this.Hh | 0, this.Hl | 0, U | 0, F | 0), this.set(r, s, o, i, c, a, d, h, u, g, w, v, y, E, U, F);
  }
  roundClean() {
    Ts.fill(0), Ns.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, $A = class extends Du {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, IA = class extends Du {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, LA = class extends Du {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Xi(() => new Du());
Xi(() => new $A());
Xi(() => new IA());
Xi(() => new LA());
var iu = { exports: {} };
iu.exports;
(function(t, e) {
  var n = 200, r = "__lodash_hash_undefined__", s = 9007199254740991, o = "[object Arguments]", i = "[object Array]", c = "[object Boolean]", a = "[object Date]", d = "[object Error]", h = "[object Function]", u = "[object GeneratorFunction]", g = "[object Map]", w = "[object Number]", v = "[object Object]", y = "[object Promise]", E = "[object RegExp]", U = "[object Set]", F = "[object String]", k = "[object Symbol]", $ = "[object WeakMap]", M = "[object ArrayBuffer]", tt = "[object DataView]", it = "[object Float32Array]", nt = "[object Float64Array]", j = "[object Int8Array]", b = "[object Int16Array]", N = "[object Int32Array]", K = "[object Uint8Array]", P = "[object Uint8ClampedArray]", ot = "[object Uint16Array]", Q = "[object Uint32Array]", Yt = /[\\^$.*+?()[\]{}|]/g, Ot = /\w*$/, rt = /^\[object .+?Constructor\]$/, L = /^(?:0|[1-9]\d*)$/, B = {};
  B[o] = B[i] = B[M] = B[tt] = B[c] = B[a] = B[it] = B[nt] = B[j] = B[b] = B[N] = B[g] = B[w] = B[v] = B[E] = B[U] = B[F] = B[k] = B[K] = B[P] = B[ot] = B[Q] = !0, B[d] = B[h] = B[$] = !1;
  var wt = typeof br == "object" && br && br.Object === Object && br, St = typeof self == "object" && self && self.Object === Object && self, Dt = wt || St || Function("return this")(), Rt = e && !e.nodeType && e, Gt = Rt && !0 && t && !t.nodeType && t, $t = Gt && Gt.exports === Rt;
  function mt(x, T) {
    return x.set(T[0], T[1]), x;
  }
  function Lt(x, T) {
    return x.add(T), x;
  }
  function ye(x, T) {
    for (var G = -1, ut = x ? x.length : 0; ++G < ut && T(x[G], G, x) !== !1; )
      ;
    return x;
  }
  function X(x, T) {
    for (var G = -1, ut = T.length, oe = x.length; ++G < ut; )
      x[oe + G] = T[G];
    return x;
  }
  function A(x, T, G, ut) {
    for (var oe = -1, ie = x ? x.length : 0; ++oe < ie; )
      G = T(G, x[oe], oe, x);
    return G;
  }
  function _(x, T) {
    for (var G = -1, ut = Array(x); ++G < x; )
      ut[G] = T(G);
    return ut;
  }
  function H(x, T) {
    return x == null ? void 0 : x[T];
  }
  function J(x) {
    var T = !1;
    if (x != null && typeof x.toString != "function")
      try {
        T = !!(x + "");
      } catch {
      }
    return T;
  }
  function at(x) {
    var T = -1, G = Array(x.size);
    return x.forEach(function(ut, oe) {
      G[++T] = [oe, ut];
    }), G;
  }
  function xt(x, T) {
    return function(G) {
      return x(T(G));
    };
  }
  function It(x) {
    var T = -1, G = Array(x.size);
    return x.forEach(function(ut) {
      G[++T] = ut;
    }), G;
  }
  var dt = Array.prototype, et = Function.prototype, Ft = Object.prototype, qt = Dt["__core-js_shared__"], Ke = function() {
    var x = /[^.]+$/.exec(qt && qt.keys && qt.keys.IE_PROTO || "");
    return x ? "Symbol(src)_1." + x : "";
  }(), le = et.toString, be = Ft.hasOwnProperty, fe = Ft.toString, ue = RegExp(
    "^" + le.call(be).replace(Yt, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  ), me = $t ? Dt.Buffer : void 0, en = Dt.Symbol, D = Dt.Uint8Array, z = xt(Object.getPrototypeOf, Object), W = Object.create, R = Ft.propertyIsEnumerable, ft = dt.splice, Et = Object.getOwnPropertySymbols, Ut = me ? me.isBuffer : void 0, Se = xt(Object.keys, Object), we = Yr(Dt, "DataView"), At = Yr(Dt, "Map"), ke = Yr(Dt, "Promise"), Jt = Yr(Dt, "Set"), Qt = Yr(Dt, "WeakMap"), de = Yr(Object, "create"), $n = qr(we), tr = qr(At), C = qr(ke), Y = qr(Jt), st = qr(Qt), q = en ? en.prototype : void 0, ht = q ? q.valueOf : void 0;
  function bt(x) {
    var T = -1, G = x ? x.length : 0;
    for (this.clear(); ++T < G; ) {
      var ut = x[T];
      this.set(ut[0], ut[1]);
    }
  }
  function Wt() {
    this.__data__ = de ? de(null) : {};
  }
  function zt(x) {
    return this.has(x) && delete this.__data__[x];
  }
  function se(x) {
    var T = this.__data__;
    if (de) {
      var G = T[x];
      return G === r ? void 0 : G;
    }
    return be.call(T, x) ? T[x] : void 0;
  }
  function ae(x) {
    var T = this.__data__;
    return de ? T[x] !== void 0 : be.call(T, x);
  }
  function xe(x, T) {
    var G = this.__data__;
    return G[x] = de && T === void 0 ? r : T, this;
  }
  bt.prototype.clear = Wt, bt.prototype.delete = zt, bt.prototype.get = se, bt.prototype.has = ae, bt.prototype.set = xe;
  function He(x) {
    var T = -1, G = x ? x.length : 0;
    for (this.clear(); ++T < G; ) {
      var ut = x[T];
      this.set(ut[0], ut[1]);
    }
  }
  function Re() {
    this.__data__ = [];
  }
  function je(x) {
    var T = this.__data__, G = Fn(T, x);
    if (G < 0)
      return !1;
    var ut = T.length - 1;
    return G == ut ? T.pop() : ft.call(T, G, 1), !0;
  }
  function yn(x) {
    var T = this.__data__, G = Fn(T, x);
    return G < 0 ? void 0 : T[G][1];
  }
  function In(x) {
    return Fn(this.__data__, x) > -1;
  }
  function Dn(x, T) {
    var G = this.__data__, ut = Fn(G, x);
    return ut < 0 ? G.push([x, T]) : G[ut][1] = T, this;
  }
  He.prototype.clear = Re, He.prototype.delete = je, He.prototype.get = yn, He.prototype.has = In, He.prototype.set = Dn;
  function gn(x) {
    var T = -1, G = x ? x.length : 0;
    for (this.clear(); ++T < G; ) {
      var ut = x[T];
      this.set(ut[0], ut[1]);
    }
  }
  function Fo() {
    this.__data__ = {
      hash: new bt(),
      map: new (At || He)(),
      string: new bt()
    };
  }
  function Cr(x) {
    return xo(this, x).delete(x);
  }
  function ci(x) {
    return xo(this, x).get(x);
  }
  function Tr(x) {
    return xo(this, x).has(x);
  }
  function tc(x, T) {
    return xo(this, x).set(x, T), this;
  }
  gn.prototype.clear = Fo, gn.prototype.delete = Cr, gn.prototype.get = ci, gn.prototype.has = Tr, gn.prototype.set = tc;
  function xr(x) {
    this.__data__ = new He(x);
  }
  function Oe() {
    this.__data__ = new He();
  }
  function xn(x) {
    return this.__data__.delete(x);
  }
  function Ji(x) {
    return this.__data__.get(x);
  }
  function Nr(x) {
    return this.__data__.has(x);
  }
  function O(x, T) {
    var G = this.__data__;
    if (G instanceof He) {
      var ut = G.__data__;
      if (!At || ut.length < n - 1)
        return ut.push([x, T]), this;
      G = this.__data__ = new gn(ut);
    }
    return G.set(x, T), this;
  }
  xr.prototype.clear = Oe, xr.prototype.delete = xn, xr.prototype.get = Ji, xr.prototype.has = Nr, xr.prototype.set = O;
  function re(x, T) {
    var G = vo(x) || ds(x) ? _(x.length, String) : [], ut = G.length, oe = !!ut;
    for (var ie in x)
      be.call(x, ie) && !(oe && (ie == "length" || na(ie, ut))) && G.push(ie);
    return G;
  }
  function Ge(x, T, G) {
    var ut = x[T];
    (!(be.call(x, T) && Wr(ut, G)) || G === void 0 && !(T in x)) && (x[T] = G);
  }
  function Fn(x, T) {
    for (var G = x.length; G--; )
      if (Wr(x[G][0], T))
        return G;
    return -1;
  }
  function is(x, T) {
    return x && Kr(T, lt(T), x);
  }
  function Xr(x, T, G, ut, oe, ie, rn) {
    var on;
    if (ut && (on = ie ? ut(x, oe, ie, rn) : ut(x)), on !== void 0)
      return on;
    if (!I(x))
      return x;
    var fs = vo(x);
    if (fs) {
      if (on = or(x), !T)
        return ui(x, on);
    } else {
      var hs = Gn(x), rc = hs == h || hs == u;
      if (Vo(x))
        return Br(x, T);
      if (hs == v || hs == o || rc && !ie) {
        if (J(x))
          return ie ? x : {};
        if (on = ls(rc ? {} : x), !T)
          return Ro(x, is(on, x));
      } else {
        if (!B[hs])
          return ie ? x : {};
        on = ln(x, hs, Xr, T);
      }
    }
    rn || (rn = new xr());
    var oc = rn.get(x);
    if (oc)
      return oc;
    if (rn.set(x, on), !fs)
      var qc = G ? So(x) : lt(x);
    return ye(qc || x, function(di, fi) {
      qc && (fi = di, di = x[fi]), Ge(on, fi, Xr(di, T, G, ut, fi, x, rn));
    }), on;
  }
  function Qi(x) {
    return I(x) ? W(x) : {};
  }
  function ec(x, T, G) {
    var ut = T(x);
    return vo(x) ? ut : X(ut, G(x));
  }
  function ta(x) {
    return fe.call(x);
  }
  function li(x) {
    if (!I(x) || zo(x))
      return !1;
    var T = oa(x) || J(x) ? ue : rt;
    return T.test(qr(x));
  }
  function as(x) {
    if (!so(x))
      return Se(x);
    var T = [];
    for (var G in Object(x))
      be.call(x, G) && G != "constructor" && T.push(G);
    return T;
  }
  function Br(x, T) {
    if (T)
      return x.slice();
    var G = new x.constructor(x.length);
    return x.copy(G), G;
  }
  function wo(x) {
    var T = new x.constructor(x.byteLength);
    return new D(T).set(new D(x)), T;
  }
  function bo(x, T) {
    var G = T ? wo(x.buffer) : x.buffer;
    return new x.constructor(G, x.byteOffset, x.byteLength);
  }
  function nc(x, T, G) {
    var ut = T ? G(at(x), !0) : at(x);
    return A(ut, mt, new x.constructor());
  }
  function Be(x) {
    var T = new x.constructor(x.source, Ot.exec(x));
    return T.lastIndex = x.lastIndex, T;
  }
  function cs(x, T, G) {
    var ut = T ? G(It(x), !0) : It(x);
    return A(ut, Lt, new x.constructor());
  }
  function oo(x) {
    return ht ? Object(ht.call(x)) : {};
  }
  function jo(x, T) {
    var G = T ? wo(x.buffer) : x.buffer;
    return new x.constructor(G, x.byteOffset, x.length);
  }
  function ui(x, T) {
    var G = -1, ut = x.length;
    for (T || (T = Array(ut)); ++G < ut; )
      T[G] = x[G];
    return T;
  }
  function Kr(x, T, G, ut) {
    G || (G = {});
    for (var oe = -1, ie = T.length; ++oe < ie; ) {
      var rn = T[oe], on = void 0;
      Ge(G, rn, on === void 0 ? x[rn] : on);
    }
    return G;
  }
  function Ro(x, T) {
    return Kr(x, ea(x), T);
  }
  function So(x) {
    return ec(x, lt, ea);
  }
  function xo(x, T) {
    var G = x.__data__;
    return us(T) ? G[typeof T == "string" ? "string" : "hash"] : G.map;
  }
  function Yr(x, T) {
    var G = H(x, T);
    return li(G) ? G : void 0;
  }
  var ea = Et ? xt(Et, Object) : jt, Gn = ta;
  (we && Gn(new we(new ArrayBuffer(1))) != tt || At && Gn(new At()) != g || ke && Gn(ke.resolve()) != y || Jt && Gn(new Jt()) != U || Qt && Gn(new Qt()) != $) && (Gn = function(x) {
    var T = fe.call(x), G = T == v ? x.constructor : void 0, ut = G ? qr(G) : void 0;
    if (ut)
      switch (ut) {
        case $n:
          return tt;
        case tr:
          return g;
        case C:
          return y;
        case Y:
          return U;
        case st:
          return $;
      }
    return T;
  });
  function or(x) {
    var T = x.length, G = x.constructor(T);
    return T && typeof x[0] == "string" && be.call(x, "index") && (G.index = x.index, G.input = x.input), G;
  }
  function ls(x) {
    return typeof x.constructor == "function" && !so(x) ? Qi(z(x)) : {};
  }
  function ln(x, T, G, ut) {
    var oe = x.constructor;
    switch (T) {
      case M:
        return wo(x);
      case c:
      case a:
        return new oe(+x);
      case tt:
        return bo(x, ut);
      case it:
      case nt:
      case j:
      case b:
      case N:
      case K:
      case P:
      case ot:
      case Q:
        return jo(x, ut);
      case g:
        return nc(x, ut, G);
      case w:
      case F:
        return new oe(x);
      case E:
        return Be(x);
      case U:
        return cs(x, ut, G);
      case k:
        return oo(x);
    }
  }
  function na(x, T) {
    return T = T ?? s, !!T && (typeof x == "number" || L.test(x)) && x > -1 && x % 1 == 0 && x < T;
  }
  function us(x) {
    var T = typeof x;
    return T == "string" || T == "number" || T == "symbol" || T == "boolean" ? x !== "__proto__" : x === null;
  }
  function zo(x) {
    return !!Ke && Ke in x;
  }
  function so(x) {
    var T = x && x.constructor, G = typeof T == "function" && T.prototype || Ft;
    return x === G;
  }
  function qr(x) {
    if (x != null) {
      try {
        return le.call(x);
      } catch {
      }
      try {
        return x + "";
      } catch {
      }
    }
    return "";
  }
  function jn(x) {
    return Xr(x, !0, !0);
  }
  function Wr(x, T) {
    return x === T || x !== x && T !== T;
  }
  function ds(x) {
    return sr(x) && be.call(x, "callee") && (!R.call(x, "callee") || fe.call(x) == o);
  }
  var vo = Array.isArray;
  function ra(x) {
    return x != null && S(x.length) && !oa(x);
  }
  function sr(x) {
    return Z(x) && ra(x);
  }
  var Vo = Ut || ct;
  function oa(x) {
    var T = I(x) ? fe.call(x) : "";
    return T == h || T == u;
  }
  function S(x) {
    return typeof x == "number" && x > -1 && x % 1 == 0 && x <= s;
  }
  function I(x) {
    var T = typeof x;
    return !!x && (T == "object" || T == "function");
  }
  function Z(x) {
    return !!x && typeof x == "object";
  }
  function lt(x) {
    return ra(x) ? re(x) : as(x);
  }
  function jt() {
    return [];
  }
  function ct() {
    return !1;
  }
  t.exports = jn;
})(iu, iu.exports);
var CA = iu.exports;
const gb = /* @__PURE__ */ $m(CA);
var vf;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.Asset = 4] = "Asset", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(vf || (vf = {}));
function TA(t, e) {
  return { type: vf.Address, version: t, hash160: e };
}
function NA(t) {
  return Ki.c32address(t.version, t.hash160);
}
const BA = (t) => nA(ab(t)), MA = (t) => ne(BA(t));
Pn.hmacSha256Sync = (t, ...e) => {
  const n = sb.create(ab, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function _A(t, e = "mainnet") {
  e = eb(e), t = typeof t == "string" ? qe(t) : t;
  const n = Yk(Zo.P2PKH, e), r = TA(n, MA(t));
  return NA(r);
}
function PA(t, e) {
  const n = rr.decodeToken(t), r = n.payload;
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
  const s = r.issuer.publicKey, o = _A(s);
  if (e !== s) {
    if (e !== o) throw new Error("Token issuer public key does not match the verifying value");
  }
  const i = new rr.TokenVerifier(n.header.alg, s);
  if (!i)
    throw new Error("Invalid token verifier");
  if (!i.verify(t))
    throw new Error("Token verification failed");
  return n;
}
function HA(t, e = null) {
  let n;
  e ? n = PA(t, e) : n = rr.decodeToken(t);
  let r = {};
  if (n.hasOwnProperty("payload")) {
    const s = n.payload;
    if (typeof s == "string")
      throw new Error("Unexpected token payload type of string");
    s.hasOwnProperty("claim") && (r = s.claim);
  }
  return r;
}
const fg = "_blockstackDidCheckEchoReply", UA = "echoReply", OA = "authContinuation";
function DA(t) {
  return t ? (/^[?#]/.test(t) ? t.slice(1) : t).split("&").reduce((n, r) => {
    const [s, o] = r.split("=");
    return n[s] = o ? decodeURIComponent(o.replace(/\+/g, " ")) : "", n;
  }, {}) : {};
}
function FA() {
  let t;
  if (typeof self < "u")
    t = self;
  else if (typeof window < "u")
    t = window;
  else
    return !1;
  if (!t.location || !t.localStorage)
    return !1;
  const e = t[fg];
  if (typeof e == "boolean")
    return e;
  const n = DA(t.location.search), r = n[UA];
  if (r) {
    t[fg] = !0;
    const s = `echo-reply-${r}`;
    return t.localStorage.setItem(s, "success"), t.setTimeout(() => {
      const o = n[OA];
      t.location.href = o;
    }, 10), !0;
  }
  return !1;
}
class kf {
  constructor(e) {
    let n = !0;
    if (typeof window > "u" && typeof self > "u" && (n = !1), e && e.appConfig)
      this.appConfig = e.appConfig;
    else if (n)
      this.appConfig = new Hm();
    else
      throw new IS("You need to specify options.appConfig");
    e && e.sessionStore ? this.store = e.sessionStore : n ? e ? this.store = new K0(e.sessionOptions) : this.store = new K0() : e ? this.store = new X0(e.sessionOptions) : this.store = new X0();
  }
  makeAuthRequestToken(e, n, r, s, o, i = CS().getTime(), c = {}) {
    const a = this.appConfig;
    if (!a)
      throw new uf("Missing AppConfig");
    return e = e || this.generateAndStoreTransitKey(), n = n || a.redirectURI(), r = r || a.manifestURI(), s = s || a.scopes, o = o || a.appDomain, Ek(e, n, r, s, o, i, c);
  }
  generateAndStoreTransitKey() {
    const e = this.store.getSessionData(), n = Ak();
    return e.transitKey = n, this.store.setSessionData(e), n;
  }
  getAuthResponseToken() {
    var r;
    const e = (r = bh("location", {
      throwIfUnavailable: !0,
      usageDesc: "getAuthResponseToken"
    })) == null ? void 0 : r.search;
    return new URLSearchParams(e).get("authResponse") ?? "";
  }
  isSignInPending() {
    try {
      if (FA())
        return Sa.info("protocolEchoReply detected from isSignInPending call, the page is about to redirect."), !0;
    } catch (e) {
      Sa.error(`Error checking for protocol echo reply isSignInPending: ${e}`);
    }
    return !!this.getAuthResponseToken();
  }
  isUserSignedIn() {
    return !!this.store.getSessionData().userData;
  }
  async handlePendingSignIn(e = this.getAuthResponseToken(), n = JS()) {
    const r = this.store.getSessionData();
    if (r.userData)
      throw new el("Existing user session found.");
    const s = this.store.getSessionData().transitKey;
    this.appConfig && this.appConfig.coreNode;
    const o = rr.decodeToken(e).payload;
    if (typeof o == "string")
      throw new Error("Unexpected token payload type of string");
    if (!await Tk(e))
      throw new el("Invalid authentication response.");
    let c = o.private_key, a = o.core_token;
    if (yd(o.version, "1.1.0"))
      if (s !== void 0 && s != null) {
        if (o.private_key !== void 0 && o.private_key !== null)
          try {
            c = await V0(s, o.private_key);
          } catch {
            if (Sa.warn("Failed decryption of appPrivateKey, will try to use as given"), !Pn.isValidPrivateKey(o.private_key))
              throw new el("Failed decrypting appPrivateKey. Usually means that the transit key has changed during login.");
          }
        if (a != null)
          try {
            a = await V0(s, a);
          } catch {
            Sa.info("Failed decryption of coreSessionToken, will try to use as given");
          }
      } else
        throw new el("Authenticating with protocol > 1.1.0 requires transit key, and none found.");
    let d = jS, h;
    yd(o.version, "1.2.0") && o.hubUrl !== null && o.hubUrl !== void 0 && (d = o.hubUrl), yd(o.version, "1.3.0") && o.associationToken !== null && o.associationToken !== void 0 && (h = o.associationToken);
    const u = {
      profile: o.profile,
      email: o.email,
      decentralizedID: o.iss,
      identityAddress: Jw(o.iss),
      appPrivateKey: c,
      coreSessionToken: a,
      authResponseToken: e,
      hubUrl: d,
      appPrivateKeyFromWalletSalt: o.appPrivateKeyFromWalletSalt,
      coreNode: o.blockstackAPIUrl,
      gaiaAssociationToken: h
    }, g = o.profile_url;
    if (!u.profile && g) {
      const w = await n(g);
      if (!w.ok)
        u.profile = Object.assign({}, AS);
      else {
        const v = await w.text(), y = JSON.parse(v);
        u.profile = HA(y[0].token);
      }
    } else
      u.profile = o.profile;
    return r.userData = u, this.store.setSessionData(r), u;
  }
  loadUserData() {
    const e = this.store.getSessionData().userData;
    if (!e)
      throw new uf("No user data found. Did the user sign in?");
    return e;
  }
  encryptContent(e, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), jv(e, r);
  }
  decryptContent(e, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), Rv(e, r);
  }
  signUserOut(e) {
    this.store.deleteSessionData(), e && typeof location < "u" && location.href && (location.href = e);
  }
}
kf.prototype.makeAuthRequest = kf.prototype.makeAuthRequestToken;
const jA = () => typeof window > "u" ? [] : window.webbtc_stx_providers ? window.webbtc_stx_providers : [], RA = (t = []) => {
  if (typeof window > "u")
    return [];
  const e = jA(), n = t.filter((r) => e.find((o) => o.id === r.id) ? !1 : !!Fu(r.id));
  return e.concat(n);
}, Fu = (t) => t == null ? void 0 : t.split(".").reduce((e, n) => e == null ? void 0 : e[n], window), yb = "STX_PROVIDER", ns = () => typeof window > "u" ? null : window.localStorage.getItem(yb), zA = (t) => {
  typeof window < "u" && window.localStorage.setItem(yb, t);
}, VA = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function GA(t, e) {
  const n = {};
  return Object.assign(n, VA, e), await fetch(t, n);
}
function XA(t) {
  let e = GA, n = [];
  return t.length > 0 && typeof t[0] == "function" && (e = t.shift()), t.length > 0 && (n = t), { fetchLib: e, middlewares: n };
}
function KA(...t) {
  const { fetchLib: e, middlewares: n } = XA(t);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const a of n)
      typeof a.pre == "function" && (i = await Promise.resolve(a.pre({
        fetch: e,
        ...i
      })) ?? i);
    let c = await e(i.url, i.init);
    for (const a of n)
      typeof a.post == "function" && (c = await Promise.resolve(a.post({
        fetch: e,
        url: i.url,
        init: i.init,
        response: (c == null ? void 0 : c.clone()) ?? c
      })) ?? c);
    return c;
  };
}
var Da;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Da || (Da = {}));
var Pi;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Pi || (Pi = {}));
var hg;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(hg || (hg = {}));
const YA = "https://api.mainnet.hiro.so", qA = "https://api.testnet.hiro.so", WA = "http://localhost:3999", ZA = ["mainnet", "testnet", "devnet", "mocknet"];
class Hi {
  constructor(e) {
    this.version = Pi.Mainnet, this.chainId = Da.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === Pi.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = e.url, this.fetchFn = e.fetchFn ?? KA();
  }
  getNameInfo(e) {
    const n = `${this.bnsLookupUrl}/v1/names/${e}`;
    return this.fetchFn(n).then((r) => {
      if (r.status === 404)
        throw new Error("Name not found");
      if (r.status !== 200)
        throw new Error(`Bad response status: ${r.status}`);
      return r.json();
    }).then((r) => r.address ? Object.assign({}, r, { address: r.address }) : r);
  }
}
Hi.fromName = (t) => {
  switch (t) {
    case "mainnet":
      return new Af();
    case "testnet":
      return new Ef();
    case "devnet":
      return new JA();
    case "mocknet":
      return new mb();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${ZA.join(", ")}`);
  }
};
Hi.fromNameOrNetwork = (t) => typeof t != "string" && "version" in t ? t : Hi.fromName(t);
class Af extends Hi {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? YA,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Pi.Mainnet, this.chainId = Da.Mainnet;
  }
}
class Ef extends Hi {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? qA,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Pi.Testnet, this.chainId = Da.Testnet;
  }
}
class mb extends Hi {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? WA,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Pi.Testnet, this.chainId = Da.Testnet;
  }
}
const JA = mb;
var Ui;
(function(t) {
  t[t.Mainnet = 1] = "Mainnet", t[t.Testnet = 2147483648] = "Testnet";
})(Ui || (Ui = {}));
var au;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(au || (au = {}));
Ui.Mainnet;
var Oi;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Oi || (Oi = {}));
var Di;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Di || (Di = {}));
Oi.Mainnet;
const QA = {
  chainId: Ui.Mainnet,
  transactionVersion: Oi.Mainnet,
  peerNetworkId: au.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: Di.MainnetSingleSig,
    multiSig: Di.MainnetMultiSig
  },
  client: { baseUrl: Mm }
}, $f = {
  chainId: Ui.Testnet,
  transactionVersion: Oi.Testnet,
  peerNetworkId: au.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: Di.TestnetSingleSig,
    multiSig: Di.TestnetMultiSig
  },
  client: { baseUrl: _m }
}, Vl = {
  ...$f,
  addressVersion: { ...$f.addressVersion },
  magicBytes: "id",
  client: { baseUrl: Pm }
}, t3 = {
  ...Vl,
  addressVersion: { ...Vl.addressVersion },
  client: { ...Vl.client }
};
function e3(t) {
  switch (t) {
    case "mainnet":
      return QA;
    case "testnet":
      return $f;
    case "devnet":
      return Vl;
    case "mocknet":
      return t3;
    default:
      throw new Error(`Unknown network name: ${t}`);
  }
}
function n3(t) {
  return typeof t == "string" ? e3(t) : t;
}
function r3(t) {
  const e = Object.values(t).filter((r) => typeof r == "number"), n = new Set(e);
  return (r) => n.has(r);
}
const pg = /* @__PURE__ */ new Map();
function wb(t, e) {
  const n = pg.get(t);
  if (n !== void 0)
    return n(e);
  const r = r3(t);
  return pg.set(t, r), wb(t, e);
}
let pn = class {
  constructor(e) {
    this.consumed = 0, this.source = typeof e == "string" ? qe(e) : e;
  }
  readBytes(e) {
    const n = this.source.subarray(this.consumed, this.consumed + e);
    return this.consumed += e, n;
  }
  readUInt32BE() {
    return YS(this.readBytes(4), 0);
  }
  readUInt8() {
    return XS(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return VS(this.readBytes(2), 0);
  }
  readBigUIntLE(e) {
    const n = this.readBytes(e).slice().reverse(), r = ne(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(e) {
    const n = this.readBytes(e), r = ne(n);
    return BigInt(`0x${r}`);
  }
  get readOffset() {
    return this.consumed;
  }
  set readOffset(e) {
    this.consumed = e;
  }
  get internalBytes() {
    return this.source;
  }
  readUInt8Enum(e, n) {
    const r = this.readUInt8();
    if (wb(e, r))
      return r;
    throw n(r);
  }
};
const o3 = 128, s3 = 128, bb = 16, Ii = 32, If = 80, ju = 65, i3 = 32, a3 = 64, cu = 34, c3 = 1 + 16 * 1024 * 1024, l3 = 165, u3 = 16, d3 = 16, f3 = 20, h3 = d3 + 2 + f3, p3 = h3 + 4, g3 = c3 + (l3 + u3 * p3);
var tn;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(tn || (tn = {}));
var Lf;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3", t[t.Clarity4 = 4] = "Clarity4", t[t.Clarity5 = 5] = "Clarity5", t[t.Clarity6 = 6] = "Clarity6";
})(Lf || (Lf = {}));
var Hr;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(Hr || (Hr = {}));
const kd = ["onChainOnly", "offChainOnly", "any"];
kd[0] + "", Hr.OnChainOnly, kd[1] + "", Hr.OffChainOnly, kd[2] + "", Hr.Any, Hr.OnChainOnly + "", Hr.OnChainOnly, Hr.OffChainOnly + "", Hr.OffChainOnly, Hr.Any + "", Hr.Any;
var lu;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny", t[t.Originator = 3] = "Originator";
})(lu || (lu = {}));
var wn;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible", t[t.Staking = 3] = "Staking", t[t.PoX = 4] = "PoX";
})(wn || (wn = {}));
var Mn;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(Mn || (Mn = {}));
var un;
(function(t) {
  t[t.P2PKH = 0] = "P2PKH", t[t.P2SH = 1] = "P2SH", t[t.P2WPKH = 2] = "P2WPKH", t[t.P2WSH = 3] = "P2WSH", t[t.P2SHNonSequential = 5] = "P2SHNonSequential", t[t.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(un || (un = {}));
var An;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(An || (An = {}));
var kc;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(kc || (kc = {}));
var Cf;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend", t[t.MaybeSent = 18] = "MaybeSent";
})(Cf || (Cf = {}));
var Tf;
(function(t) {
  t[t.WillNotPerform = 48] = "WillNotPerform", t[t.MayPerform = 49] = "MayPerform", t[t.WillPerform = 50] = "WillPerform";
})(Tf || (Tf = {}));
var wr;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(wr || (wr = {}));
var gg;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(gg || (gg = {}));
var Nf;
(function(t) {
  t[t.BlockFound = 0] = "BlockFound", t[t.Extended = 1] = "Extended", t[t.ExtendedRuntime = 2] = "ExtendedRuntime", t[t.ExtendedReadCount = 3] = "ExtendedReadCount", t[t.ExtendedReadLength = 4] = "ExtendedReadLength", t[t.ExtendedWriteCount = 5] = "ExtendedWriteCount", t[t.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(Nf || (Nf = {}));
var ho;
(function(t) {
  t[t.PublicKeyCompressed = 0] = "PublicKeyCompressed", t[t.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", t[t.SignatureCompressed = 2] = "SignatureCompressed", t[t.SignatureUncompressed = 3] = "SignatureUncompressed";
})(ho || (ho = {}));
var yg;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.ServerFailureDatabase = "ServerFailureDatabase", t.ServerFailureOther = "ServerFailureOther";
})(yg || (yg = {}));
let Ru = class extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, xa = class extends Ru {
  constructor(e) {
    super(e);
  }
}, gr = class extends Ru {
  constructor(e) {
    super(e);
  }
}, uu = class extends Ru {
  constructor(e) {
    super(e);
  }
}, vi = class extends Ru {
  constructor(e) {
    super(e);
  }
};
function Bf(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function y3(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function Sb(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function m3(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Bf(t.outputLen), Bf(t.blockLen);
}
function w3(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function b3(t, e) {
  Sb(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const ki = {
  number: Bf,
  bool: y3,
  bytes: Sb,
  hash: m3,
  exists: w3,
  output: b3
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Ad = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), $o = (t, e) => t << 32 - e | t >>> e, S3 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!S3)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function x3(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function Oh(t) {
  if (typeof t == "string" && (t = x3(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let xb = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Yi(t) {
  const e = (r) => t().update(Oh(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
let vb = class extends xb {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, ki.hash(e);
    const r = Oh(n);
    if (this.iHash = e.create(), typeof this.iHash.update != "function")
      throw new TypeError("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const s = this.blockLen, o = new Uint8Array(s);
    o.set(r.length > s ? e.create().update(r).digest() : r);
    for (let i = 0; i < o.length; i++)
      o[i] ^= 54;
    this.iHash.update(o), this.oHash = e.create();
    for (let i = 0; i < o.length; i++)
      o[i] ^= 106;
    this.oHash.update(o), o.fill(0);
  }
  update(e) {
    return ki.exists(this), this.iHash.update(e), this;
  }
  digestInto(e) {
    ki.exists(this), ki.bytes(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
  }
  digest() {
    const e = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(e), e;
  }
  _cloneInto(e) {
    e || (e = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: c } = this;
    return e = e, e.finished = s, e.destroyed = o, e.blockLen = i, e.outputLen = c, e.oHash = n._cloneInto(e.oHash), e.iHash = r._cloneInto(e.iHash), e;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const kb = (t, e, n) => new vb(t, e).update(n).digest();
kb.create = (t, e) => new vb(t, e);
function v3(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
let Dh = class extends xb {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = Ad(this.buffer);
  }
  update(e) {
    ki.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = Oh(e);
    const o = e.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = Ad(e);
        for (; s <= o - i; i += s)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    ki.exists(this), ki.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    v3(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = Ad(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, h[u], o);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: c } = this;
    return e.length = s, e.pos = c, e.finished = o, e.destroyed = i, s % n && e.buffer.set(r), e;
  }
};
const k3 = (t, e, n) => t & e ^ ~t & n, A3 = (t, e, n) => t & e ^ t & n ^ e & n, E3 = new Uint32Array([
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
]), Bs = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Ms = new Uint32Array(64);
let Ab = class extends Dh {
  constructor() {
    super(64, 32, 8, !1), this.A = Bs[0] | 0, this.B = Bs[1] | 0, this.C = Bs[2] | 0, this.D = Bs[3] | 0, this.E = Bs[4] | 0, this.F = Bs[5] | 0, this.G = Bs[6] | 0, this.H = Bs[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: s, E: o, F: i, G: c, H: a } = this;
    return [e, n, r, s, o, i, c, a];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = c | 0, this.H = a | 0;
  }
  process(e, n) {
    for (let u = 0; u < 16; u++, n += 4)
      Ms[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = Ms[u - 15], w = Ms[u - 2], v = $o(g, 7) ^ $o(g, 18) ^ g >>> 3, y = $o(w, 17) ^ $o(w, 19) ^ w >>> 10;
      Ms[u] = y + Ms[u - 7] + v + Ms[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const g = $o(c, 6) ^ $o(c, 11) ^ $o(c, 25), w = h + g + k3(c, a, d) + E3[u] + Ms[u] | 0, y = ($o(r, 2) ^ $o(r, 13) ^ $o(r, 22)) + A3(r, s, o) | 0;
      h = d, d = a, a = c, c = i + w | 0, i = o, o = s, s = r, r = w + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, a, d, h);
  }
  roundClean() {
    Ms.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, $3 = class extends Ab {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Fh = Yi(() => new Ab());
Yi(() => new $3());
const I3 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Eb = Uint8Array.from({ length: 16 }, (t, e) => e), L3 = Eb.map((t) => (9 * t + 5) % 16);
let jh = [Eb], Rh = [L3];
for (let t = 0; t < 4; t++)
  for (let e of [jh, Rh])
    e.push(e[t].map((n) => I3[n]));
const $b = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), C3 = jh.map((t, e) => t.map((n) => $b[e][n])), T3 = Rh.map((t, e) => t.map((n) => $b[e][n])), N3 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), B3 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), gl = (t, e) => t << e | t >>> 32 - e;
function mg(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const yl = new Uint32Array(16);
let M3 = class extends Dh {
  constructor() {
    super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
  }
  get() {
    const { h0: e, h1: n, h2: r, h3: s, h4: o } = this;
    return [e, n, r, s, o];
  }
  set(e, n, r, s, o) {
    this.h0 = e | 0, this.h1 = n | 0, this.h2 = r | 0, this.h3 = s | 0, this.h4 = o | 0;
  }
  process(e, n) {
    for (let w = 0; w < 16; w++, n += 4)
      yl[w] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, a = c, d = this.h3 | 0, h = d, u = this.h4 | 0, g = u;
    for (let w = 0; w < 5; w++) {
      const v = 4 - w, y = N3[w], E = B3[w], U = jh[w], F = Rh[w], k = C3[w], $ = T3[w];
      for (let M = 0; M < 16; M++) {
        const tt = gl(r + mg(w, o, c, d) + yl[U[M]] + y, k[M]) + u | 0;
        r = u, u = d, d = gl(c, 10) | 0, c = o, o = tt;
      }
      for (let M = 0; M < 16; M++) {
        const tt = gl(s + mg(v, i, a, h) + yl[F[M]] + E, $[M]) + g | 0;
        s = g, g = h, h = gl(a, 10) | 0, a = i, i = tt;
      }
    }
    this.set(this.h1 + c + h | 0, this.h2 + d + g | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + a | 0);
  }
  roundClean() {
    yl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const _3 = Yi(() => new M3()), ml = BigInt(2 ** 32 - 1), Mf = BigInt(32);
function Ib(t, e = !1) {
  return e ? { h: Number(t & ml), l: Number(t >> Mf & ml) } : { h: Number(t >> Mf & ml) | 0, l: Number(t & ml) | 0 };
}
function P3(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: o, l: i } = Ib(t[s], e);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const H3 = (t, e) => BigInt(t >>> 0) << Mf | BigInt(e >>> 0), U3 = (t, e, n) => t >>> n, O3 = (t, e, n) => t << 32 - n | e >>> n, D3 = (t, e, n) => t >>> n | e << 32 - n, F3 = (t, e, n) => t << 32 - n | e >>> n, j3 = (t, e, n) => t << 64 - n | e >>> n - 32, R3 = (t, e, n) => t >>> n - 32 | e << 64 - n, z3 = (t, e) => e, V3 = (t, e) => t, G3 = (t, e, n) => t << n | e >>> 32 - n, X3 = (t, e, n) => e << n | t >>> 32 - n, K3 = (t, e, n) => e << n - 32 | t >>> 64 - n, Y3 = (t, e, n) => t << n - 32 | e >>> 64 - n;
function q3(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const W3 = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), Z3 = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, J3 = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), Q3 = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, tE = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), eE = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, Le = {
  fromBig: Ib,
  split: P3,
  toBig: H3,
  shrSH: U3,
  shrSL: O3,
  rotrSH: D3,
  rotrSL: F3,
  rotrBH: j3,
  rotrBL: R3,
  rotr32H: z3,
  rotr32L: V3,
  rotlSH: G3,
  rotlSL: X3,
  rotlBH: K3,
  rotlBL: Y3,
  add: q3,
  add3L: W3,
  add3H: Z3,
  add4L: J3,
  add4H: Q3,
  add5H: eE,
  add5L: tE
}, [nE, rE] = Le.split([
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
].map((t) => BigInt(t))), _s = new Uint32Array(80), Ps = new Uint32Array(80);
let zu = class extends Dh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: d, El: h, Fh: u, Fl: g, Gh: w, Gl: v, Hh: y, Hl: E } = this;
    return [e, n, r, s, o, i, c, a, d, h, u, g, w, v, y, E];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a, d, h, u, g, w, v, y, E) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = w | 0, this.Gl = v | 0, this.Hh = y | 0, this.Hl = E | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      _s[k] = e.getUint32(n), Ps[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const $ = _s[k - 15] | 0, M = Ps[k - 15] | 0, tt = Le.rotrSH($, M, 1) ^ Le.rotrSH($, M, 8) ^ Le.shrSH($, M, 7), it = Le.rotrSL($, M, 1) ^ Le.rotrSL($, M, 8) ^ Le.shrSL($, M, 7), nt = _s[k - 2] | 0, j = Ps[k - 2] | 0, b = Le.rotrSH(nt, j, 19) ^ Le.rotrBH(nt, j, 61) ^ Le.shrSH(nt, j, 6), N = Le.rotrSL(nt, j, 19) ^ Le.rotrBL(nt, j, 61) ^ Le.shrSL(nt, j, 6), K = Le.add4L(it, N, Ps[k - 7], Ps[k - 16]), P = Le.add4H(K, tt, b, _s[k - 7], _s[k - 16]);
      _s[k] = P | 0, Ps[k] = K | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: d, Dl: h, Eh: u, El: g, Fh: w, Fl: v, Gh: y, Gl: E, Hh: U, Hl: F } = this;
    for (let k = 0; k < 80; k++) {
      const $ = Le.rotrSH(u, g, 14) ^ Le.rotrSH(u, g, 18) ^ Le.rotrBH(u, g, 41), M = Le.rotrSL(u, g, 14) ^ Le.rotrSL(u, g, 18) ^ Le.rotrBL(u, g, 41), tt = u & w ^ ~u & y, it = g & v ^ ~g & E, nt = Le.add5L(F, M, it, rE[k], Ps[k]), j = Le.add5H(nt, U, $, tt, nE[k], _s[k]), b = nt | 0, N = Le.rotrSH(r, s, 28) ^ Le.rotrBH(r, s, 34) ^ Le.rotrBH(r, s, 39), K = Le.rotrSL(r, s, 28) ^ Le.rotrBL(r, s, 34) ^ Le.rotrBL(r, s, 39), P = r & o ^ r & c ^ o & c, ot = s & i ^ s & a ^ i & a;
      U = y | 0, F = E | 0, y = w | 0, E = v | 0, w = u | 0, v = g | 0, { h: u, l: g } = Le.add(d | 0, h | 0, j | 0, b | 0), d = c | 0, h = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const Q = Le.add3L(b, K, ot);
      r = Le.add3H(Q, j, N, P), s = Q | 0;
    }
    ({ h: r, l: s } = Le.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Le.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = Le.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: h } = Le.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: g } = Le.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: w, l: v } = Le.add(this.Fh | 0, this.Fl | 0, w | 0, v | 0), { h: y, l: E } = Le.add(this.Gh | 0, this.Gl | 0, y | 0, E | 0), { h: U, l: F } = Le.add(this.Hh | 0, this.Hl | 0, U | 0, F | 0), this.set(r, s, o, i, c, a, d, h, u, g, w, v, y, E, U, F);
  }
  roundClean() {
    _s.fill(0), Ps.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, oE = class extends zu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, sE = class extends zu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, iE = class extends zu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Yi(() => new zu());
Yi(() => new oE());
const aE = Yi(() => new sE());
Yi(() => new iE());
var Ve;
(function(t) {
  t.Int = "int", t.UInt = "uint", t.Buffer = "buffer", t.BoolTrue = "true", t.BoolFalse = "false", t.PrincipalStandard = "address", t.PrincipalContract = "contract", t.ResponseOk = "ok", t.ResponseErr = "err", t.OptionalNone = "none", t.OptionalSome = "some", t.List = "list", t.Tuple = "tuple", t.StringASCII = "ascii", t.StringUTF8 = "utf8";
})(Ve || (Ve = {}));
var Kn;
(function(t) {
  t[t.int = 0] = "int", t[t.uint = 1] = "uint", t[t.buffer = 2] = "buffer", t[t.true = 3] = "true", t[t.false = 4] = "false", t[t.address = 5] = "address", t[t.contract = 6] = "contract", t[t.ok = 7] = "ok", t[t.err = 8] = "err", t[t.none = 9] = "none", t[t.some = 10] = "some", t[t.list = 11] = "list", t[t.tuple = 12] = "tuple", t[t.ascii = 13] = "ascii", t[t.utf8 = 14] = "utf8";
})(Kn || (Kn = {}));
function zh(t) {
  return Kn[t];
}
const cE = () => ({ type: Ve.BoolTrue }), lE = () => ({ type: Ve.BoolFalse }), uE = (t) => {
  if (t.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: Ve.Buffer, value: ne(t) };
}, wg = BigInt("0xffffffffffffffffffffffffffffffff"), dE = BigInt(0), bg = BigInt("0x7fffffffffffffffffffffffffffffff"), Sg = BigInt("-170141183460469231731687303715884105728"), fE = (t) => {
  typeof t == "string" && t.toLowerCase().startsWith("0x") && (t = ff(qe(t))), Lr(t, Uint8Array) && (t = ff(t));
  const e = fr(t);
  if (e > bg)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${bg}`);
  if (e < Sg)
    throw new RangeError(`Cannot construct clarity integer form value less than ${Sg}`);
  return { type: Ve.Int, value: e };
}, hE = (t) => {
  const e = fr(t);
  if (e < dE)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (e > wg)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${wg}`);
  return { type: Ve.UInt, value: e };
};
function pE(t) {
  return { type: Ve.List, value: t };
}
function Lb() {
  return { type: Ve.OptionalNone };
}
function Cb(t) {
  return { type: Ve.OptionalSome, value: t };
}
var Ht;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.Asset = 4] = "Asset", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(Ht || (Ht = {}));
function gE() {
  return {
    type: Ht.Address,
    version: Di.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function xg(t) {
  if (t && Ob(t, cu))
    throw new Error(`Memo exceeds maximum length of ${cu} bytes`);
  return { type: Ht.MemoString, content: t };
}
function Vh(t, e) {
  return {
    type: Ht.LengthPrefixedList,
    lengthPrefixBytes: e || 4,
    values: t
  };
}
function _f(t) {
  if (qe(t).byteLength != ju)
    throw Error("Invalid signature");
  return {
    type: Ht.MessageSignature,
    data: t
  };
}
function yE(t, e, n) {
  return typeof t == "string" && (t = BE(t)), typeof n == "string" && (n = xg(n)), {
    type: Ht.Payload,
    payloadType: tn.TokenTransfer,
    recipient: t,
    amount: fr(e),
    memo: n ?? xg("")
  };
}
function mE(t, e, n, r) {
  return typeof e == "string" && (e = mo(e)), typeof n == "string" && (n = mo(n)), {
    type: Ht.Payload,
    payloadType: tn.ContractCall,
    contractAddress: typeof t == "string" ? ai(t) : t,
    contractName: e,
    functionName: n,
    functionArgs: r
  };
}
function wE(t) {
  return mo(t, 4, 1e5);
}
function vg(t, e, n) {
  return typeof t == "string" && (t = mo(t)), typeof e == "string" && (e = wE(e)), typeof n == "number" ? {
    type: Ht.Payload,
    payloadType: tn.VersionedSmartContract,
    clarityVersion: n,
    contractName: t,
    codeBody: e
  } : {
    type: Ht.Payload,
    payloadType: tn.SmartContract,
    contractName: t,
    codeBody: e
  };
}
function bE() {
  return { type: Ht.Payload, payloadType: tn.PoisonMicroblock };
}
function kg(t, e) {
  if (t.byteLength != Ii)
    throw Error(`Coinbase buffer size must be ${Ii} bytes`);
  return e != null ? {
    type: Ht.Payload,
    payloadType: tn.CoinbaseToAltRecipient,
    coinbaseBytes: t,
    recipient: e
  } : {
    type: Ht.Payload,
    payloadType: tn.Coinbase,
    coinbaseBytes: t
  };
}
function SE(t, e, n) {
  if (t.byteLength != Ii)
    throw Error(`Coinbase buffer size must be ${Ii} bytes`);
  if (n.byteLength != If)
    throw Error(`VRF proof buffer size must be ${If} bytes`);
  return {
    type: Ht.Payload,
    payloadType: tn.NakamotoCoinbase,
    coinbaseBytes: t,
    recipient: e.type === Ve.OptionalSome ? e.value : void 0,
    vrfProof: n
  };
}
function xE(t, e, n, r, s, o, i) {
  return {
    type: Ht.Payload,
    payloadType: tn.TenureChange,
    tenureHash: t,
    previousTenureHash: e,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function mo(t, e, n) {
  const r = e || 1, s = n || o3;
  if (Ob(t, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Ht.LengthPrefixedString,
    content: t,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function vE(t, e, n) {
  return {
    type: Ht.Asset,
    address: ai(t),
    contractName: mo(e),
    assetName: mo(n)
  };
}
function ai(t) {
  const e = Ki.c32addressDecode(t);
  return {
    type: Ht.Address,
    version: e[0],
    hash160: e[1]
  };
}
function kE(t, e) {
  const n = ai(t), r = mo(e);
  return {
    type: Ht.Principal,
    prefix: wr.Contract,
    address: n,
    contractName: r
  };
}
function AE(t) {
  const e = ai(t);
  return {
    type: Ht.Principal,
    prefix: wr.Standard,
    address: e
  };
}
function va(t, e) {
  return {
    pubKeyEncoding: t,
    type: Ht.TransactionAuthField,
    contents: e
  };
}
function Yo(t) {
  switch (t.type) {
    case Ht.Address:
      return Gc(t);
    case Ht.Principal:
      return Tb(t);
    case Ht.LengthPrefixedString:
      return ja(t);
    case Ht.MemoString:
      return $E(t);
    case Ht.Asset:
      return Bb(t);
    case Ht.PostCondition:
      return _b(t);
    case Ht.PublicKey:
      return Uf(t);
    case Ht.LengthPrefixedList:
      return Gh(t);
    case Ht.Payload:
      return Pb(t);
    case Ht.TransactionAuthField:
      return NE(t);
    case Ht.MessageSignature:
      return Xh(t);
  }
}
function Gc(t) {
  const e = [];
  return e.push(qe(Fc(t.version, 1))), e.push(qe(t.hash160)), Un(e);
}
function Fa(t) {
  const e = Lr(t, pn) ? t : new pn(t), n = Cu(ne(e.readBytes(1))), r = ne(e.readBytes(20));
  return { type: Ht.Address, version: n, hash160: r };
}
function Tb(t) {
  const e = [];
  return e.push(t.prefix), (t.prefix === wr.Standard || t.prefix === wr.Contract) && e.push(Gc(t.address)), t.prefix === wr.Contract && e.push(ja(t.contractName)), Un(e);
}
function EE(t) {
  const e = Lr(t, pn) ? t : new pn(t), n = e.readUInt8Enum(wr, (o) => {
    throw new gr(`Unexpected Principal payload type: ${o}`);
  });
  if (n === wr.Origin)
    return { type: Ht.Principal, prefix: n };
  const r = Fa(e);
  if (n === wr.Standard)
    return { type: Ht.Principal, prefix: n, address: r };
  const s = to(e);
  return {
    type: Ht.Principal,
    prefix: n,
    address: r,
    contractName: s
  };
}
function ja(t) {
  const e = [], n = Vi(t.content), r = n.byteLength;
  return e.push(qe(Fc(r, t.lengthPrefixBytes))), e.push(n), Un(e);
}
function to(t, e, n) {
  e = e || 1;
  const r = Lr(t, pn) ? t : new pn(t), s = Cu(ne(r.readBytes(e))), o = jc(r.readBytes(s));
  return mo(o, e, n ?? 128);
}
function $E(t) {
  const e = [], n = Vi(t.content), r = t4(ne(n), cu * 2);
  return e.push(qe(r)), Un(e);
}
function Nb(t) {
  const e = Lr(t, pn) ? t : new pn(t);
  let n = jc(e.readBytes(cu));
  return n = n.replace(/\u0000*$/, ""), { type: Ht.MemoString, content: n };
}
function Bb(t) {
  const e = [];
  return e.push(Gc(t.address)), e.push(ja(t.contractName)), e.push(ja(t.assetName)), Un(e);
}
function Pf(t) {
  const e = Lr(t, pn) ? t : new pn(t);
  return {
    type: Ht.Asset,
    address: Fa(e),
    contractName: to(e),
    assetName: to(e)
  };
}
function Gh(t) {
  const e = t.values, n = [];
  n.push(qe(Fc(e.length, t.lengthPrefixBytes)));
  for (const r of e)
    n.push(Yo(r));
  return Un(n);
}
function Mb(t, e, n) {
  const r = Lr(t, pn) ? t : new pn(t), s = Cu(ne(r.readBytes(4))), o = [];
  for (let i = 0; i < s; i++)
    switch (e) {
      case Ht.Address:
        o.push(Fa(r));
        break;
      case Ht.LengthPrefixedString:
        o.push(to(r));
        break;
      case Ht.MemoString:
        o.push(Nb(r));
        break;
      case Ht.Asset:
        o.push(Pf(r));
        break;
      case Ht.PostCondition:
        o.push(LE(r));
        break;
      case Ht.PublicKey:
        o.push(Of(r));
        break;
      case Ht.TransactionAuthField:
        o.push(TE(r));
        break;
    }
  return Vh(o, n);
}
function IE(t) {
  return ne(_b(t));
}
function _b(t) {
  const e = [];
  if (e.push(t.conditionType), e.push(Tb(t.principal)), (t.conditionType === wn.Fungible || t.conditionType === wn.NonFungible) && e.push(Bb(t.asset)), t.conditionType === wn.NonFungible && e.push(Mo(t.assetName)), e.push(t.conditionCode), t.conditionType === wn.STX || t.conditionType === wn.Fungible || t.conditionType === wn.Staking) {
    if (t.amount > BigInt("0xffffffffffffffff"))
      throw new xa("The post-condition amount may not be larger than 8 bytes");
    e.push(ni(t.amount, 8));
  }
  return Un(e);
}
function LE(t) {
  const e = Lr(t, pn) ? t : new pn(t), n = e.readUInt8Enum(wn, (c) => {
    throw new gr(`Could not read ${c} as PostConditionType`);
  }), r = EE(e);
  let s, o, i;
  switch (n) {
    case wn.STX:
      return s = e.readUInt8Enum(kc, (a) => {
        throw new gr(`Could not read ${a} as FungibleConditionCode`);
      }), i = BigInt(`0x${ne(e.readBytes(8))}`), {
        type: Ht.PostCondition,
        conditionType: wn.STX,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case wn.Fungible:
      return o = Pf(e), s = e.readUInt8Enum(kc, (a) => {
        throw new gr(`Could not read ${a} as FungibleConditionCode`);
      }), i = BigInt(`0x${ne(e.readBytes(8))}`), {
        type: Ht.PostCondition,
        conditionType: wn.Fungible,
        principal: r,
        conditionCode: s,
        amount: i,
        asset: o
      };
    case wn.NonFungible:
      o = Pf(e);
      const c = No(e);
      return s = e.readUInt8Enum(Cf, (a) => {
        throw new gr(`Could not read ${a} as FungibleConditionCode`);
      }), {
        type: Ht.PostCondition,
        conditionType: wn.NonFungible,
        principal: r,
        conditionCode: s,
        asset: o,
        assetName: c
      };
    case wn.Staking:
      return s = e.readUInt8Enum(kc, (a) => {
        throw new gr(`Could not read ${a} as FungibleConditionCode`);
      }), i = BigInt(`0x${ne(e.readBytes(8))}`), {
        type: Ht.PostCondition,
        conditionType: wn.Staking,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case wn.PoX: {
      const a = e.readUInt8Enum(Tf, (d) => {
        throw new gr(`Could not read ${d} as PoxConditionCode`);
      });
      return {
        type: Ht.PostCondition,
        conditionType: wn.PoX,
        principal: r,
        conditionCode: a
      };
    }
  }
}
function Pb(t) {
  const e = [];
  switch (e.push(t.payloadType), t.payloadType) {
    case tn.TokenTransfer:
      e.push(Mo(t.recipient)), e.push(ni(t.amount, 8)), e.push(Yo(t.memo));
      break;
    case tn.ContractCall:
      e.push(Yo(t.contractAddress)), e.push(Yo(t.contractName)), e.push(Yo(t.functionName));
      const n = new Uint8Array(4);
      Ti(n, t.functionArgs.length, 0), e.push(n), t.functionArgs.forEach((r) => {
        e.push(Mo(r));
      });
      break;
    case tn.SmartContract:
      e.push(Yo(t.contractName)), e.push(Yo(t.codeBody));
      break;
    case tn.VersionedSmartContract:
      e.push(t.clarityVersion), e.push(Yo(t.contractName)), e.push(Yo(t.codeBody));
      break;
    case tn.PoisonMicroblock:
      break;
    case tn.Coinbase:
      e.push(t.coinbaseBytes);
      break;
    case tn.CoinbaseToAltRecipient:
      e.push(t.coinbaseBytes), e.push(Mo(t.recipient));
      break;
    case tn.NakamotoCoinbase:
      e.push(t.coinbaseBytes), e.push(Mo(t.recipient ? Cb(t.recipient) : Lb())), e.push(t.vrfProof);
      break;
    case tn.TenureChange:
      e.push(qe(t.tenureHash)), e.push(qe(t.previousTenureHash)), e.push(qe(t.burnViewHash)), e.push(qe(t.previousTenureEnd)), e.push(Ti(new Uint8Array(4), t.previousTenureBlocks)), e.push(KS(new Uint8Array(1), t.cause)), e.push(qe(t.publicKeyHash));
      break;
  }
  return Un(e);
}
function CE(t) {
  const e = Lr(t, pn) ? t : new pn(t);
  switch (e.readUInt8Enum(tn, (r) => {
    throw new Error(`Cannot recognize PayloadType: ${r}`);
  })) {
    case tn.TokenTransfer:
      const r = No(e), s = fr(e.readBytes(8)), o = Nb(e);
      return yE(r, s, o);
    case tn.ContractCall:
      const i = Fa(e), c = to(e), a = to(e), d = [], h = e.readUInt32BE();
      for (let $ = 0; $ < h; $++) {
        const M = No(e);
        d.push(M);
      }
      return mE(i, c, a, d);
    case tn.SmartContract:
      const u = to(e), g = to(e, 4, 1e5);
      return vg(u, g);
    case tn.VersionedSmartContract: {
      const $ = e.readUInt8Enum(Lf, (it) => {
        throw new Error(`Cannot recognize ClarityVersion: ${it}`);
      }), M = to(e), tt = to(e, 4, g3);
      return vg(M, tt, $);
    }
    case tn.PoisonMicroblock:
      return bE();
    case tn.Coinbase: {
      const $ = e.readBytes(Ii);
      return kg($);
    }
    case tn.CoinbaseToAltRecipient: {
      const $ = e.readBytes(Ii), M = No(e);
      return kg($, M);
    }
    case tn.NakamotoCoinbase: {
      const $ = e.readBytes(Ii), M = No(e), tt = e.readBytes(If);
      return SE($, M, tt);
    }
    case tn.TenureChange:
      const w = ne(e.readBytes(20)), v = ne(e.readBytes(20)), y = ne(e.readBytes(20)), E = ne(e.readBytes(32)), U = e.readUInt32BE(), F = e.readUInt8Enum(Nf, ($) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${$}`);
      }), k = ne(e.readBytes(20));
      return xE(w, v, y, E, U, F, k);
  }
}
function Hf(t) {
  const e = Lr(t, pn) ? t : new pn(t);
  return _f(ne(e.readBytes(ju)));
}
function TE(t) {
  const e = Lr(t, pn) ? t : new pn(t), n = e.readUInt8Enum(ho, (r) => {
    throw new gr(`Could not read ${r} as AuthFieldType`);
  });
  switch (n) {
    case ho.PublicKeyCompressed:
      return va(An.Compressed, Of(e));
    case ho.PublicKeyUncompressed:
      return va(An.Uncompressed, qa(d4(Of(e).data)));
    case ho.SignatureCompressed:
      return va(An.Compressed, Hf(e));
    case ho.SignatureUncompressed:
      return va(An.Uncompressed, Hf(e));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(n)}`);
  }
}
function Xh(t) {
  return qe(t.data);
}
function NE(t) {
  const e = [];
  switch (t.contents.type) {
    case Ht.PublicKey:
      e.push(t.pubKeyEncoding === An.Compressed ? ho.PublicKeyCompressed : ho.PublicKeyUncompressed), e.push(qe(u4(t.contents.data)));
      break;
    case Ht.MessageSignature:
      e.push(t.pubKeyEncoding === An.Compressed ? ho.SignatureCompressed : ho.SignatureUncompressed), e.push(Xh(t.contents));
      break;
  }
  return Un(e);
}
function Uf(t) {
  return t.data.slice();
}
function Of(t) {
  const e = Lr(t, pn) ? t : new pn(t), n = e.readUInt8(), r = n === 4 ? a3 : i3;
  return qa(Un([n, e.readBytes(r)]));
}
function Kh(t, e, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((e === un.P2PKH || e === un.P2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((e === un.P2WPKH || e === un.P2WSH || e === un.P2WSHNonSequential) && !r.map((s) => s.data).every(Wa))
    throw Error("Public keys must be compressed for segwit");
  switch (e) {
    case un.P2PKH:
      return wl(t, e4(r[0].data));
    case un.P2WPKH:
      return wl(t, n4(r[0].data));
    case un.P2SH:
    case un.P2SHNonSequential:
      return wl(t, r4(n, r.map(Uf)));
    case un.P2WSH:
    case un.P2WSHNonSequential:
      return wl(t, o4(n, r.map(Uf)));
  }
}
function wl(t, e) {
  return { type: Ht.Address, version: t, hash160: e };
}
function Yh(t) {
  return Ki.c32address(t.version, t.hash160);
}
function Ag(t) {
  const [e, n, r] = t.split(/\.|::/);
  return vE(e, n, r);
}
function dc(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return kE(e, n);
  } else
    return AE(t);
}
function BE(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return PE(e, n);
  } else
    return ME(t);
}
function ME(t) {
  const e = ai(t);
  return { type: Ve.PrincipalStandard, value: Yh(e) };
}
function _E(t) {
  return { type: Ve.PrincipalStandard, value: Yh(t) };
}
function PE(t, e) {
  const n = ai(t), r = mo(e);
  return Hb(n, r);
}
function Hb(t, e) {
  if (Vi(e.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return {
    type: Ve.PrincipalContract,
    value: `${Yh(t)}.${e.content}`
  };
}
function HE(t) {
  return { type: Ve.ResponseErr, value: t };
}
function UE(t) {
  return { type: Ve.ResponseOk, value: t };
}
const OE = (t) => ({ type: Ve.StringASCII, value: t }), DE = (t) => ({ type: Ve.StringUTF8, value: t });
function FE(t) {
  for (const e in t)
    if (!s4(e))
      throw new Error(`"${e}" is not a valid Clarity name`);
  return { type: Ve.Tuple, value: t };
}
function No(t) {
  let e;
  if (typeof t == "string") {
    const r = t.slice(0, 2).toLowerCase() === "0x";
    e = new pn(qe(r ? t.slice(2) : t));
  } else t instanceof Uint8Array ? e = new pn(t) : e = t;
  switch (e.readUInt8Enum(Kn, (r) => {
    throw new gr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case Kn.int:
      return fE(ff(e.readBytes(16)));
    case Kn.uint:
      return hE(e.readBytes(16));
    case Kn.buffer:
      const r = e.readUInt32BE();
      return uE(e.readBytes(r));
    case Kn.true:
      return cE();
    case Kn.false:
      return lE();
    case Kn.address:
      const s = Fa(e);
      return _E(s);
    case Kn.contract:
      const o = Fa(e), i = to(e);
      return Hb(o, i);
    case Kn.ok:
      return UE(No(e));
    case Kn.err:
      return HE(No(e));
    case Kn.none:
      return Lb();
    case Kn.some:
      return Cb(No(e));
    case Kn.list:
      const c = e.readUInt32BE(), a = [];
      for (let y = 0; y < c; y++)
        a.push(No(e));
      return pE(a);
    case Kn.tuple:
      const d = e.readUInt32BE(), h = {};
      for (let y = 0; y < d; y++) {
        const E = to(e).content;
        if (E === void 0)
          throw new gr('"content" is undefined');
        h[E] = No(e);
      }
      return FE(h);
    case Kn.ascii:
      const u = e.readUInt32BE(), g = DS(e.readBytes(u));
      return OE(g);
    case Kn.utf8:
      const w = e.readUInt32BE(), v = jc(e.readBytes(w));
      return DE(v);
    default:
      throw new gr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
function Uo(t, e) {
  return Un([zh(t), e]);
}
function jE(t) {
  return new Uint8Array([zh(t.type)]);
}
function RE(t) {
  return t.type === Ve.OptionalNone ? new Uint8Array([zh(t.type)]) : Uo(t.type, Mo(t.value));
}
function zE(t) {
  const e = new Uint8Array(4);
  return Ti(e, Math.ceil(t.value.length / 2), 0), Uo(t.type, Po(e, qe(t.value)));
}
function VE(t) {
  const e = Sh(_S(BigInt(t.value), BigInt(s3)), bb);
  return Uo(t.type, e);
}
function GE(t) {
  const e = Sh(BigInt(t.value), bb);
  return Uo(t.type, e);
}
function XE(t) {
  return Uo(t.type, Gc(ai(t.value)));
}
function KE(t) {
  const [e, n] = i4(t.value);
  return Uo(t.type, Po(Gc(ai(e)), ja(mo(n))));
}
function YE(t) {
  return Uo(t.type, Mo(t.value));
}
function qE(t) {
  const e = [], n = new Uint8Array(4);
  Ti(n, t.value.length, 0), e.push(n);
  for (const r of t.value) {
    const s = Mo(r);
    e.push(s);
  }
  return Uo(t.type, Un(e));
}
function WE(t) {
  const e = [], n = new Uint8Array(4);
  Ti(n, Object.keys(t.value).length, 0), e.push(n);
  const r = Object.keys(t.value).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = mo(s);
    e.push(ja(o));
    const i = Mo(t.value[s]);
    e.push(i);
  }
  return Uo(t.type, Un(e));
}
function Ub(t, e) {
  const n = [], r = e == "ascii" ? OS(t.value) : Vi(t.value), s = new Uint8Array(4);
  return Ti(s, r.length, 0), n.push(s), n.push(r), Uo(t.type, Un(n));
}
function ZE(t) {
  return Ub(t, "ascii");
}
function JE(t) {
  return Ub(t, "utf8");
}
function Df(t) {
  return ne(Mo(t));
}
function Mo(t) {
  switch (t.type) {
    case Ve.BoolTrue:
    case Ve.BoolFalse:
      return jE(t);
    case Ve.OptionalNone:
    case Ve.OptionalSome:
      return RE(t);
    case Ve.Buffer:
      return zE(t);
    case Ve.UInt:
      return GE(t);
    case Ve.Int:
      return VE(t);
    case Ve.PrincipalStandard:
      return XE(t);
    case Ve.PrincipalContract:
      return KE(t);
    case Ve.ResponseOk:
    case Ve.ResponseErr:
      return YE(t);
    case Ve.List:
      return qE(t);
    case Ve.Tuple:
      return WE(t);
    case Ve.StringASCII:
      return ZE(t);
    case Ve.StringUTF8:
      return JE(t);
    default:
      throw new xa("Unable to serialize. Invalid Clarity Value.");
  }
}
const QE = (t) => t.length % 2 ? `0${t}` : t, t4 = (t, e) => t.padEnd(e, "0"), Ob = (t, e) => t ? Vi(t).length > e : !1;
function Ff(t) {
  return gb(t);
}
const Tc = (t) => _3(Fh(t)), qh = (t) => ne(aE(t)), e4 = (t) => ne(Tc(t)), n4 = (t) => {
  const e = Tc(t), n = Po(new Uint8Array([0]), new Uint8Array([e.length]), e), r = Tc(n);
  return ne(r);
}, r4 = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + e.length), n.push(174);
  const r = Un(n), s = Tc(r);
  return ne(s);
}, o4 = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((a) => {
    n.push(a.length), n.push(a);
  }), n.push(80 + e.length), n.push(174);
  const r = Un(n), s = Fh(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = Un(o), c = Tc(i);
  return ne(c);
};
function s4(t) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(t) && t.length < 128;
}
function i4(t) {
  const [e, n] = t.split(".");
  if (!e || !n)
    throw new Error(`Invalid contract identifier: ${t}`);
  return [e, n];
}
Pn.hmacSha256Sync = (t, ...e) => {
  const n = kb.create(Fh, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function qa(t) {
  return t = typeof t == "string" ? qe(t) : t, {
    type: Ht.PublicKey,
    data: t
  };
}
function a4(t, e, n = An.Compressed) {
  const r = zS(e), s = new zr($0(r.r), $0(r.s)), o = Pe.fromSignature(t, s, r.recoveryId), i = n === An.Compressed;
  return o.toHex(i);
}
function c4(t) {
  return typeof t == "string" ? t : ne(t);
}
const Wh = c4;
function Db(t) {
  return (typeof t == "string" ? t.length / 2 : t.byteLength) === RS;
}
function Wa(t) {
  return !Wh(t).startsWith("04");
}
function l4(t) {
  t = xh(t);
  const e = Db(t);
  return ne(Rc(t.slice(0, 32), e));
}
function u4(t) {
  return Pe.fromHex(Wh(t)).toHex(!0);
}
function d4(t) {
  return Pe.fromHex(Wh(t)).toHex(!1);
}
function f4(t, e) {
  t = xh(t);
  const [n, r] = Nu(e, t.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  return Fc(r, 1) + zr.fromHex(n).toCompactHex();
}
function Zh() {
  return {
    type: Ht.MessageSignature,
    data: ne(new Uint8Array(ju))
  };
}
function Fb(t, e, n, r) {
  const s = Kh(0, t, 1, [qa(e)]).hash160, o = Wa(e) ? An.Compressed : An.Uncompressed;
  return {
    hashMode: t,
    signer: s,
    nonce: fr(n),
    fee: fr(r),
    keyEncoding: o,
    signature: Zh()
  };
}
function Nc(t) {
  return "signature" in t;
}
function Eg(t) {
  return t === un.P2SH || t === un.P2WSH;
}
function h4(t) {
  return t === un.P2SHNonSequential || t === un.P2WSHNonSequential;
}
function $g(t) {
  const e = Ff(t);
  return e.nonce = 0, e.fee = 0, Nc(e) ? e.signature = Zh() : e.fields = [], {
    ...e,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function p4(t) {
  const e = [
    t.hashMode,
    qe(t.signer),
    ni(t.nonce, 8),
    ni(t.fee, 8),
    t.keyEncoding,
    Xh(t.signature)
  ];
  return Un(e);
}
function g4(t) {
  const e = [
    t.hashMode,
    qe(t.signer),
    ni(t.nonce, 8),
    ni(t.fee, 8)
  ], n = Vh(t.fields);
  e.push(Gh(n));
  const r = new Uint8Array(2);
  return GS(r, t.signaturesRequired, 0), e.push(r), Un(e);
}
function y4(t, e) {
  const n = ne(e.readBytes(20)), r = BigInt(`0x${ne(e.readBytes(8))}`), s = BigInt(`0x${ne(e.readBytes(8))}`), o = e.readUInt8Enum(An, (c) => {
    throw new gr(`Could not parse ${c} as PubKeyEncoding`);
  });
  if (t === un.P2WPKH && o != An.Compressed)
    throw new gr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = Hf(e);
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function m4(t, e) {
  const n = ne(e.readBytes(20)), r = BigInt("0x" + ne(e.readBytes(8))), s = BigInt("0x" + ne(e.readBytes(8))), o = Mb(e, Ht.TransactionAuthField).values;
  let i = !1, c = 0;
  for (const d of o)
    switch (d.contents.type) {
      case Ht.PublicKey:
        Wa(d.contents.data) || (i = !0);
        break;
      case Ht.MessageSignature:
        if (d.pubKeyEncoding === An.Uncompressed && (i = !0), c += 1, c === 65536)
          throw new vi("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const a = e.readUInt16BE();
  if (i && (t === un.P2WSH || t === un.P2WSHNonSequential))
    throw new vi("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: a
  };
}
function Ed(t) {
  return Nc(t) ? p4(t) : g4(t);
}
function $d(t) {
  const e = t.readUInt8Enum(un, (n) => {
    throw new gr(`Could not parse ${n} as AddressHashMode`);
  });
  return e === un.P2PKH || e === un.P2WPKH ? y4(e, t) : m4(e, t);
}
function jb(t, e, n, r) {
  const o = t + ne(new Uint8Array([e])) + ne(ni(n, 8)) + ne(ni(r, 8));
  if (qe(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return qh(qe(o));
}
function Rb(t, e, n) {
  const r = 33 + ju, s = Wa(e.data) ? An.Compressed : An.Uncompressed, o = t + QE(s.toString(16)) + n, i = qe(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return qh(i);
}
function w4(t, e, n, r, s) {
  const o = jb(t, e, n, r), i = f4(s, o), c = qa(l4(s)), a = Rb(o, c, i);
  return {
    nextSig: i,
    nextSigHash: a
  };
}
function zb(t, e, n, r, s, o) {
  const i = jb(t, e, n, r), c = qa(a4(i, o, s)), a = Rb(i, c, o);
  return {
    pubKey: c,
    nextSigHash: a
  };
}
function b4() {
  const t = Fb(un.P2PKH, "", 0, 0);
  return t.signer = gE().hash160, t.keyEncoding = An.Compressed, t.signature = Zh(), t;
}
function Ig(t, e, n) {
  return Nc(t) ? S4(t, e, n) : x4(t, e, n);
}
function S4(t, e, n) {
  const { pubKey: r, nextSigHash: s } = zb(e, n, t.fee, t.nonce, t.keyEncoding, t.signature.data), o = Kh(0, t.hashMode, 1, [r]).hash160;
  if (o !== t.signer)
    throw new vi(`Signer hash does not equal hash of public key(s): ${o} != ${t.signer}`);
  return s;
}
function x4(t, e, n) {
  const r = [];
  let s = e, o = !1, i = 0;
  for (const a of t.fields)
    switch (a.contents.type) {
      case Ht.PublicKey:
        Wa(a.contents.data) || (o = !0), r.push(a.contents);
        break;
      case Ht.MessageSignature:
        a.pubKeyEncoding === An.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: h } = zb(s, n, t.fee, t.nonce, a.pubKeyEncoding, a.contents.data);
        if (Eg(t.hashMode) && (s = h), r.push(d), i += 1, i === 65536)
          throw new vi("Too many signatures");
        break;
    }
  if (Eg(t.hashMode) && i !== t.signaturesRequired || h4(t.hashMode) && i < t.signaturesRequired)
    throw new vi("Incorrect number of signatures");
  if (o && (t.hashMode === un.P2WSH || t.hashMode === un.P2WSHNonSequential))
    throw new vi("Uncompressed keys are not allowed in this hash mode");
  const c = Kh(0, t.hashMode, t.signaturesRequired, r).hash160;
  if (c !== t.signer)
    throw new vi(`Signer hash does not equal hash of public key(s): ${c} != ${t.signer}`);
  return s;
}
function Vb(t) {
  return {
    authType: Mn.Standard,
    spendingCondition: t
  };
}
function Gb(t, e) {
  return {
    authType: Mn.Sponsored,
    spendingCondition: t,
    sponsorSpendingCondition: e || Fb(un.P2PKH, "0".repeat(66), 0, 0)
  };
}
function Lg(t) {
  if (t.spendingCondition)
    switch (t.authType) {
      case Mn.Standard:
        return Vb($g(t.spendingCondition));
      case Mn.Sponsored:
        return Gb($g(t.spendingCondition), b4());
      default:
        throw new uu("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function v4(t, e) {
  switch (t.authType) {
    case Mn.Standard:
      return Ig(t.spendingCondition, e, Mn.Standard);
    case Mn.Sponsored:
      return Ig(t.spendingCondition, e, Mn.Standard);
    default:
      throw new uu("Invalid origin auth type");
  }
}
function k4(t, e) {
  switch (t.authType) {
    case Mn.Standard:
      const n = {
        ...t.spendingCondition,
        fee: fr(e)
      };
      return { ...t, spendingCondition: n };
    case Mn.Sponsored:
      const r = {
        ...t.sponsorSpendingCondition,
        fee: fr(e)
      };
      return { ...t, sponsorSpendingCondition: r };
  }
}
function A4(t, e) {
  const n = {
    ...t.spendingCondition,
    nonce: fr(e)
  };
  return {
    ...t,
    spendingCondition: n
  };
}
function E4(t, e) {
  const n = {
    ...t.sponsorSpendingCondition,
    nonce: fr(e)
  };
  return {
    ...t,
    sponsorSpendingCondition: n
  };
}
function $4(t, e) {
  const n = {
    ...e,
    nonce: fr(e.nonce),
    fee: fr(e.fee)
  };
  return {
    ...t,
    sponsorSpendingCondition: n
  };
}
function I4(t) {
  const e = [];
  switch (e.push(t.authType), t.authType) {
    case Mn.Standard:
      e.push(Ed(t.spendingCondition));
      break;
    case Mn.Sponsored:
      e.push(Ed(t.spendingCondition)), e.push(Ed(t.sponsorSpendingCondition));
      break;
  }
  return Un(e);
}
function L4(t) {
  const e = t.readUInt8Enum(Mn, (r) => {
    throw new gr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (e) {
    case Mn.Standard:
      return n = $d(t), Vb(n);
    case Mn.Sponsored:
      n = $d(t);
      const r = $d(t);
      return Gb(n, r);
  }
}
class C4 {
  constructor({ auth: e, payload: n, postConditions: r = Vh([]), postConditionMode: s = lu.Deny, transactionVersion: o, chainId: i, network: c = "mainnet" }) {
    c = n3(c), this.transactionVersion = o ?? c.transactionVersion, this.chainId = i ?? c.chainId, this.auth = e, "amount" in n ? this.payload = {
      ...n,
      amount: fr(n.amount)
    } : this.payload = n, this.postConditionMode = s, this.postConditions = r, this.anchorMode = Hr.Any;
  }
  signBegin() {
    const e = Ff(this);
    return e.auth = Lg(e.auth), e.txid();
  }
  verifyBegin() {
    const e = Ff(this);
    return e.auth = Lg(e.auth), e.txid();
  }
  verifyOrigin() {
    return v4(this.auth, this.verifyBegin());
  }
  signNextOrigin(e, n) {
    if (this.auth.spendingCondition === void 0)
      throw new Error('"auth.spendingCondition" is undefined');
    if (this.auth.authType === void 0)
      throw new Error('"auth.authType" is undefined');
    return this.signAndAppend(this.auth.spendingCondition, e, Mn.Standard, n);
  }
  signNextSponsor(e, n) {
    if (this.auth.authType === Mn.Sponsored)
      return this.signAndAppend(this.auth.sponsorSpendingCondition, e, Mn.Sponsored, n);
    throw new Error('"auth.sponsorSpendingCondition" is undefined');
  }
  appendPubkey(e) {
    const n = typeof e == "object" && "type" in e ? e : qa(e), r = this.auth.spendingCondition;
    if (r && !Nc(r)) {
      const s = Wa(n.data);
      r.fields.push(va(s ? An.Compressed : An.Uncompressed, n));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(e, n, r, s) {
    const { nextSig: o, nextSigHash: i } = w4(n, r, e.fee, e.nonce, s);
    if (Nc(e))
      e.signature = _f(o);
    else {
      const c = Db(s);
      e.fields.push(va(c ? An.Compressed : An.Uncompressed, _f(o)));
    }
    return i;
  }
  txid() {
    const e = this.serializeBytes();
    return qh(e);
  }
  setSponsor(e) {
    if (this.auth.authType != Mn.Sponsored)
      throw new uu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = $4(this.auth, e);
  }
  setFee(e) {
    this.auth = k4(this.auth, e);
  }
  setNonce(e) {
    this.auth = A4(this.auth, e);
  }
  setSponsorNonce(e) {
    if (this.auth.authType != Mn.Sponsored)
      throw new uu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = E4(this.auth, e);
  }
  serialize() {
    return ne(this.serializeBytes());
  }
  serializeBytes() {
    if (this.transactionVersion === void 0)
      throw new xa('"transactionVersion" is undefined');
    if (this.chainId === void 0)
      throw new xa('"chainId" is undefined');
    if (this.auth === void 0)
      throw new xa('"auth" is undefined');
    if (this.payload === void 0)
      throw new xa('"payload" is undefined');
    const e = [];
    e.push(this.transactionVersion);
    const n = new Uint8Array(4);
    return Ti(n, this.chainId, 0), e.push(n), e.push(I4(this.auth)), e.push(this.anchorMode), e.push(this.postConditionMode), e.push(Gh(this.postConditions)), e.push(Pb(this.payload)), Un(e);
  }
}
function T4(t) {
  const e = Lr(t, pn) ? t : new pn(t), n = e.readUInt8Enum(Oi, (h) => {
    throw new Error(`Could not parse ${h} as TransactionVersion`);
  }), r = e.readUInt32BE(), s = L4(e), o = e.readUInt8Enum(Hr, (h) => {
    throw new Error(`Could not parse ${h} as AnchorMode`);
  }), i = e.readUInt8Enum(lu, (h) => {
    throw new Error(`Could not parse ${h} as PostConditionMode`);
  }), c = Mb(e, Ht.PostCondition), a = CE(e), d = new C4({
    transactionVersion: n,
    chainId: r,
    auth: s,
    payload: a,
    postConditions: c,
    postConditionMode: i
  });
  return d.anchorMode = o, d;
}
const Cg = BigInt("18446744073709551615");
function Id(t) {
  const e = fr(t);
  if (e < 0n || e > Cg)
    throw new RangeError(`Post-condition amount must be between 0 and ${Cg} (u64 max), received: ${e}`);
  return e;
}
var jf;
(function(t) {
  t[t.eq = 1] = "eq", t[t.gt = 2] = "gt", t[t.lt = 4] = "lt", t[t.gte = 3] = "gte", t[t.lte = 5] = "lte", t[t.sent = 16] = "sent", t[t["not-sent"] = 17] = "not-sent", t[t["maybe-sent"] = 18] = "maybe-sent";
})(jf || (jf = {}));
var Rf;
(function(t) {
  t[t["will-not-perform"] = 48] = "will-not-perform", t[t["may-perform"] = 49] = "may-perform", t[t["will-perform"] = 50] = "will-perform";
})(Rf || (Rf = {}));
function N4(t) {
  switch (t.type) {
    case "stx-postcondition":
      return {
        type: Ht.PostCondition,
        conditionType: wn.STX,
        principal: t.address === "origin" ? { type: Ht.Principal, prefix: wr.Origin } : dc(t.address),
        conditionCode: bl(t.condition),
        amount: Id(t.amount)
      };
    case "ft-postcondition":
      return {
        type: Ht.PostCondition,
        conditionType: wn.Fungible,
        principal: t.address === "origin" ? { type: Ht.Principal, prefix: wr.Origin } : dc(t.address),
        conditionCode: bl(t.condition),
        amount: Id(t.amount),
        asset: Ag(t.asset)
      };
    case "nft-postcondition":
      return {
        type: Ht.PostCondition,
        conditionType: wn.NonFungible,
        principal: t.address === "origin" ? { type: Ht.Principal, prefix: wr.Origin } : dc(t.address),
        conditionCode: bl(t.condition),
        asset: Ag(t.asset),
        assetName: t.assetId
      };
    case "staking-postcondition":
      return {
        type: Ht.PostCondition,
        conditionType: wn.Staking,
        principal: t.address === "origin" ? { type: Ht.Principal, prefix: wr.Origin } : dc(t.address),
        conditionCode: bl(t.condition),
        amount: Id(t.amount)
      };
    case "pox-postcondition":
      return {
        type: Ht.PostCondition,
        conditionType: wn.PoX,
        principal: t.address === "origin" ? { type: Ht.Principal, prefix: wr.Origin } : dc(t.address),
        conditionCode: B4(t.condition)
      };
    default:
      throw new Error("Invalid post condition type");
  }
}
function bl(t) {
  return jf[t];
}
function B4(t) {
  return Rf[t];
}
function Xb(t) {
  const e = N4(t);
  return IE(e);
}
function M4(t, e, n) {
  return Qh(Kb(t), n);
}
function Kb(t, e) {
  let n = t;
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
      r = r.padStart(r.length + r.length % 2, "0"), n = Bc(r);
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
    return BigInt(`0x${H4(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function Jh(t, e = 8) {
  return (typeof t == "bigint" ? t : Kb(t)).toString(16).padStart(e * 2, "0");
}
function Qh(t, e = 16) {
  const n = Jh(t, e);
  return Bc(n);
}
function _4(t, e) {
  if (t < -(BigInt(1) << e - BigInt(1)) || (BigInt(1) << e - BigInt(1)) - BigInt(1) < t)
    throw `Unable to represent integer in width: ${e}`;
  return t >= BigInt(0) ? BigInt(t) : t + (BigInt(1) << e);
}
const P4 = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function H4(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let e = "";
  for (const n of t)
    e += P4[n];
  return e;
}
function Bc(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof t}`);
  t = t.startsWith("0x") || t.startsWith("0X") ? t.slice(2) : t;
  const e = t.length % 2 ? `0${t}` : t, n = new Uint8Array(e.length / 2);
  for (let r = 0; r < n.length; r++) {
    const s = r * 2, o = e.slice(s, s + 2), i = Number.parseInt(o, 16);
    if (Number.isNaN(i) || i < 0)
      throw new Error("Invalid byte sequence");
    n[r] = i;
  }
  return n;
}
function tp(t) {
  return new TextEncoder().encode(t);
}
function U4(t) {
  const e = [];
  for (let n = 0; n < t.length; n++)
    e.push(t.charCodeAt(n) & 255);
  return new Uint8Array(e);
}
function O4(t) {
  return !Number.isInteger(t) || t < 0 || t > 255;
}
function Tg(t) {
  if (t.some(O4))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(t);
}
function ep(...t) {
  if (!t.every((r) => r instanceof Uint8Array))
    throw new Error("Uint8Array list expected");
  if (t.length === 1)
    return t[0];
  const e = t.reduce((r, s) => r + s.length, 0), n = new Uint8Array(e);
  for (let r = 0, s = 0; r < t.length; r++) {
    const o = t[r];
    n.set(o, s), s += o.length;
  }
  return n;
}
function ss(t) {
  return ep(...t.map((e) => typeof e == "number" ? Tg([e]) : e instanceof Array ? Tg(e) : e));
}
function Vu(t, e, n = 0) {
  return t[n + 3] = e, e >>>= 8, t[n + 2] = e, e >>>= 8, t[n + 1] = e, e >>>= 8, t[n] = e, t;
}
var zf;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(zf || (zf = {}));
zf.Mainnet;
const D4 = 128, F4 = 128, Yb = 16;
var Vf;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.AssetInfo = 4] = "AssetInfo", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(Vf || (Vf = {}));
var Ng;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Ng || (Ng = {}));
var Bg;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3";
})(Bg || (Bg = {}));
var co;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(co || (co = {}));
const Ld = ["onChainOnly", "offChainOnly", "any"];
Ld[0] + "", co.OnChainOnly, Ld[1] + "", co.OffChainOnly, Ld[2] + "", co.Any, co.OnChainOnly + "", co.OnChainOnly, co.OffChainOnly + "", co.OffChainOnly, co.Any + "", co.Any;
var Gf;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Gf || (Gf = {}));
Gf.Mainnet;
var Mg;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny";
})(Mg || (Mg = {}));
var mi;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(mi || (mi = {}));
var _g;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(_g || (_g = {}));
var Pg;
(function(t) {
  t[t.SerializeP2PKH = 0] = "SerializeP2PKH", t[t.SerializeP2SH = 1] = "SerializeP2SH", t[t.SerializeP2WPKH = 2] = "SerializeP2WPKH", t[t.SerializeP2WSH = 3] = "SerializeP2WSH", t[t.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", t[t.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(Pg || (Pg = {}));
var Hg;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Hg || (Hg = {}));
var Ug;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(Ug || (Ug = {}));
var Og;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(Og || (Og = {}));
var Dg;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend";
})(Dg || (Dg = {}));
var Xf;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(Xf || (Xf = {}));
var Fg;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(Fg || (Fg = {}));
var jg;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.TooMuchChaining = "TooMuchChaining", t.ConflictingNonceInMempool = "ConflictingNonceInMempool", t.BadTransactionVersion = "BadTransactionVersion", t.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", t.TransferAmountMustBePositive = "TransferAmountMustBePositive", t.ServerFailureDatabase = "ServerFailureDatabase", t.EstimatorError = "EstimatorError", t.TemporarilyBlacklisted = "TemporarilyBlacklisted", t.ServerFailureOther = "ServerFailureOther";
})(jg || (jg = {}));
function Kf(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function j4(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function qb(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function R4(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Kf(t.outputLen), Kf(t.blockLen);
}
function z4(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function V4(t, e) {
  qb(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Cd = {
  number: Kf,
  bool: j4,
  bytes: qb,
  hash: R4,
  exists: z4,
  output: V4
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Td = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), Io = (t, e) => t << 32 - e | t >>> e, G4 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!G4)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function X4(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function Wb(t) {
  if (typeof t == "string" && (t = X4(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let K4 = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function qi(t) {
  const e = (r) => t().update(Wb(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function Y4(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
let np = class extends K4 {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = Td(this.buffer);
  }
  update(e) {
    Cd.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = Wb(e);
    const o = e.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = Td(e);
        for (; s <= o - i; i += s)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    Cd.exists(this), Cd.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    Y4(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = Td(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, h[u], o);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: c } = this;
    return e.length = s, e.pos = c, e.finished = o, e.destroyed = i, s % n && e.buffer.set(r), e;
  }
};
const q4 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Zb = Uint8Array.from({ length: 16 }, (t, e) => e), W4 = Zb.map((t) => (9 * t + 5) % 16);
let rp = [Zb], op = [W4];
for (let t = 0; t < 4; t++)
  for (let e of [rp, op])
    e.push(e[t].map((n) => q4[n]));
const Jb = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), Z4 = rp.map((t, e) => t.map((n) => Jb[e][n])), J4 = op.map((t, e) => t.map((n) => Jb[e][n])), Q4 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), t$ = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Sl = (t, e) => t << e | t >>> 32 - e;
function Rg(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const xl = new Uint32Array(16);
let e$ = class extends np {
  constructor() {
    super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
  }
  get() {
    const { h0: e, h1: n, h2: r, h3: s, h4: o } = this;
    return [e, n, r, s, o];
  }
  set(e, n, r, s, o) {
    this.h0 = e | 0, this.h1 = n | 0, this.h2 = r | 0, this.h3 = s | 0, this.h4 = o | 0;
  }
  process(e, n) {
    for (let w = 0; w < 16; w++, n += 4)
      xl[w] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, a = c, d = this.h3 | 0, h = d, u = this.h4 | 0, g = u;
    for (let w = 0; w < 5; w++) {
      const v = 4 - w, y = Q4[w], E = t$[w], U = rp[w], F = op[w], k = Z4[w], $ = J4[w];
      for (let M = 0; M < 16; M++) {
        const tt = Sl(r + Rg(w, o, c, d) + xl[U[M]] + y, k[M]) + u | 0;
        r = u, u = d, d = Sl(c, 10) | 0, c = o, o = tt;
      }
      for (let M = 0; M < 16; M++) {
        const tt = Sl(s + Rg(v, i, a, h) + xl[F[M]] + E, $[M]) + g | 0;
        s = g, g = h, h = Sl(a, 10) | 0, a = i, i = tt;
      }
    }
    this.set(this.h1 + c + h | 0, this.h2 + d + g | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + a | 0);
  }
  roundClean() {
    xl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
qi(() => new e$());
const n$ = (t, e, n) => t & e ^ ~t & n, r$ = (t, e, n) => t & e ^ t & n ^ e & n, o$ = new Uint32Array([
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
]), Hs = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Us = new Uint32Array(64);
let Qb = class extends np {
  constructor() {
    super(64, 32, 8, !1), this.A = Hs[0] | 0, this.B = Hs[1] | 0, this.C = Hs[2] | 0, this.D = Hs[3] | 0, this.E = Hs[4] | 0, this.F = Hs[5] | 0, this.G = Hs[6] | 0, this.H = Hs[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: s, E: o, F: i, G: c, H: a } = this;
    return [e, n, r, s, o, i, c, a];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = c | 0, this.H = a | 0;
  }
  process(e, n) {
    for (let u = 0; u < 16; u++, n += 4)
      Us[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = Us[u - 15], w = Us[u - 2], v = Io(g, 7) ^ Io(g, 18) ^ g >>> 3, y = Io(w, 17) ^ Io(w, 19) ^ w >>> 10;
      Us[u] = y + Us[u - 7] + v + Us[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const g = Io(c, 6) ^ Io(c, 11) ^ Io(c, 25), w = h + g + n$(c, a, d) + o$[u] + Us[u] | 0, y = (Io(r, 2) ^ Io(r, 13) ^ Io(r, 22)) + r$(r, s, o) | 0;
      h = d, d = a, a = c, c = i + w | 0, i = o, o = s, s = r, r = w + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, a, d, h);
  }
  roundClean() {
    Us.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, s$ = class extends Qb {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
qi(() => new Qb());
qi(() => new s$());
const vl = BigInt(2 ** 32 - 1), Yf = BigInt(32);
function t1(t, e = !1) {
  return e ? { h: Number(t & vl), l: Number(t >> Yf & vl) } : { h: Number(t >> Yf & vl) | 0, l: Number(t & vl) | 0 };
}
function i$(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: o, l: i } = t1(t[s], e);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const a$ = (t, e) => BigInt(t >>> 0) << Yf | BigInt(e >>> 0), c$ = (t, e, n) => t >>> n, l$ = (t, e, n) => t << 32 - n | e >>> n, u$ = (t, e, n) => t >>> n | e << 32 - n, d$ = (t, e, n) => t << 32 - n | e >>> n, f$ = (t, e, n) => t << 64 - n | e >>> n - 32, h$ = (t, e, n) => t >>> n - 32 | e << 64 - n, p$ = (t, e) => e, g$ = (t, e) => t, y$ = (t, e, n) => t << n | e >>> 32 - n, m$ = (t, e, n) => e << n | t >>> 32 - n, w$ = (t, e, n) => e << n - 32 | t >>> 64 - n, b$ = (t, e, n) => t << n - 32 | e >>> 64 - n;
function S$(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const x$ = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), v$ = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, k$ = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), A$ = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, E$ = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), $$ = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, Ce = {
  fromBig: t1,
  split: i$,
  toBig: a$,
  shrSH: c$,
  shrSL: l$,
  rotrSH: u$,
  rotrSL: d$,
  rotrBH: f$,
  rotrBL: h$,
  rotr32H: p$,
  rotr32L: g$,
  rotlSH: y$,
  rotlSL: m$,
  rotlBH: w$,
  rotlBL: b$,
  add: S$,
  add3L: x$,
  add3H: v$,
  add4L: k$,
  add4H: A$,
  add5H: $$,
  add5L: E$
}, [I$, L$] = Ce.split([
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
].map((t) => BigInt(t))), Os = new Uint32Array(80), Ds = new Uint32Array(80);
let Gu = class extends np {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: d, El: h, Fh: u, Fl: g, Gh: w, Gl: v, Hh: y, Hl: E } = this;
    return [e, n, r, s, o, i, c, a, d, h, u, g, w, v, y, E];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a, d, h, u, g, w, v, y, E) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = w | 0, this.Gl = v | 0, this.Hh = y | 0, this.Hl = E | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      Os[k] = e.getUint32(n), Ds[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const $ = Os[k - 15] | 0, M = Ds[k - 15] | 0, tt = Ce.rotrSH($, M, 1) ^ Ce.rotrSH($, M, 8) ^ Ce.shrSH($, M, 7), it = Ce.rotrSL($, M, 1) ^ Ce.rotrSL($, M, 8) ^ Ce.shrSL($, M, 7), nt = Os[k - 2] | 0, j = Ds[k - 2] | 0, b = Ce.rotrSH(nt, j, 19) ^ Ce.rotrBH(nt, j, 61) ^ Ce.shrSH(nt, j, 6), N = Ce.rotrSL(nt, j, 19) ^ Ce.rotrBL(nt, j, 61) ^ Ce.shrSL(nt, j, 6), K = Ce.add4L(it, N, Ds[k - 7], Ds[k - 16]), P = Ce.add4H(K, tt, b, Os[k - 7], Os[k - 16]);
      Os[k] = P | 0, Ds[k] = K | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: d, Dl: h, Eh: u, El: g, Fh: w, Fl: v, Gh: y, Gl: E, Hh: U, Hl: F } = this;
    for (let k = 0; k < 80; k++) {
      const $ = Ce.rotrSH(u, g, 14) ^ Ce.rotrSH(u, g, 18) ^ Ce.rotrBH(u, g, 41), M = Ce.rotrSL(u, g, 14) ^ Ce.rotrSL(u, g, 18) ^ Ce.rotrBL(u, g, 41), tt = u & w ^ ~u & y, it = g & v ^ ~g & E, nt = Ce.add5L(F, M, it, L$[k], Ds[k]), j = Ce.add5H(nt, U, $, tt, I$[k], Os[k]), b = nt | 0, N = Ce.rotrSH(r, s, 28) ^ Ce.rotrBH(r, s, 34) ^ Ce.rotrBH(r, s, 39), K = Ce.rotrSL(r, s, 28) ^ Ce.rotrBL(r, s, 34) ^ Ce.rotrBL(r, s, 39), P = r & o ^ r & c ^ o & c, ot = s & i ^ s & a ^ i & a;
      U = y | 0, F = E | 0, y = w | 0, E = v | 0, w = u | 0, v = g | 0, { h: u, l: g } = Ce.add(d | 0, h | 0, j | 0, b | 0), d = c | 0, h = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const Q = Ce.add3L(b, K, ot);
      r = Ce.add3H(Q, j, N, P), s = Q | 0;
    }
    ({ h: r, l: s } = Ce.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Ce.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = Ce.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: h } = Ce.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: g } = Ce.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: w, l: v } = Ce.add(this.Fh | 0, this.Fl | 0, w | 0, v | 0), { h: y, l: E } = Ce.add(this.Gh | 0, this.Gl | 0, y | 0, E | 0), { h: U, l: F } = Ce.add(this.Hh | 0, this.Hl | 0, U | 0, F | 0), this.set(r, s, o, i, c, a, d, h, u, g, w, v, y, E, U, F);
  }
  roundClean() {
    Os.fill(0), Ds.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, C$ = class extends Gu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, T$ = class extends Gu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, N$ = class extends Gu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
qi(() => new Gu());
qi(() => new C$());
qi(() => new T$());
qi(() => new N$());
function B$(t, e, n) {
  const s = D4;
  if (Y$(t, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Vf.LengthPrefixedString,
    content: t,
    lengthPrefixBytes: 1,
    maxLengthBytes: s
  };
}
var Jn;
(function(t) {
  t[t.Int = 0] = "Int", t[t.UInt = 1] = "UInt", t[t.Buffer = 2] = "Buffer", t[t.BoolTrue = 3] = "BoolTrue", t[t.BoolFalse = 4] = "BoolFalse", t[t.PrincipalStandard = 5] = "PrincipalStandard", t[t.PrincipalContract = 6] = "PrincipalContract", t[t.ResponseOk = 7] = "ResponseOk", t[t.ResponseErr = 8] = "ResponseErr", t[t.OptionalNone = 9] = "OptionalNone", t[t.OptionalSome = 10] = "OptionalSome", t[t.List = 11] = "List", t[t.Tuple = 12] = "Tuple", t[t.StringASCII = 13] = "StringASCII", t[t.StringUTF8 = 14] = "StringUTF8";
})(Jn || (Jn = {}));
let M$ = class extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, e1 = class extends M$ {
  constructor(e) {
    super(e);
  }
};
function Xu(t) {
  const e = [];
  return e.push(Bc(Jh(t.version, 1))), e.push(Bc(t.hash160)), ss(e);
}
function _$(t) {
  const e = [];
  return e.push(t.prefix), e.push(Xu(t.address)), t.prefix === Xf.Contract && e.push(Mc(t.contractName)), ss(e);
}
function Mc(t) {
  const e = [], n = tp(t.content), r = n.byteLength;
  return e.push(Bc(Jh(r, t.lengthPrefixBytes))), e.push(n), ss(e);
}
function P$(t) {
  const e = [];
  return e.push(Xu(t.address)), e.push(Mc(t.contractName)), e.push(Mc(t.assetName)), ss(e);
}
function n1(t) {
  const e = [];
  if (e.push(t.conditionType), e.push(_$(t.principal)), (t.conditionType === mi.Fungible || t.conditionType === mi.NonFungible) && e.push(P$(t.assetInfo)), t.conditionType === mi.NonFungible && e.push(ri(t.assetName)), e.push(t.conditionCode), t.conditionType === mi.STX || t.conditionType === mi.Fungible) {
    if (t.amount > BigInt("0xffffffffffffffff"))
      throw new e1("The post-condition amount may not be larger than 8 bytes");
    e.push(M4(t.amount, !1, 8));
  }
  return ss(e);
}
function Oo(t, e) {
  return ss([t, e]);
}
function H$(t) {
  return new Uint8Array([t.type]);
}
function U$(t) {
  return t.type === Jn.OptionalNone ? new Uint8Array([t.type]) : Oo(t.type, ri(t.value));
}
function O$(t) {
  const e = new Uint8Array(4);
  return Vu(e, t.buffer.length, 0), Oo(t.type, ep(e, t.buffer));
}
function D$(t) {
  const e = Qh(_4(t.value, BigInt(F4)), Yb);
  return Oo(t.type, e);
}
function F$(t) {
  const e = Qh(t.value, Yb);
  return Oo(t.type, e);
}
function j$(t) {
  return Oo(t.type, Xu(t.address));
}
function R$(t) {
  return Oo(t.type, ep(Xu(t.address), Mc(t.contractName)));
}
function z$(t) {
  return Oo(t.type, ri(t.value));
}
function V$(t) {
  const e = [], n = new Uint8Array(4);
  Vu(n, t.list.length, 0), e.push(n);
  for (const r of t.list) {
    const s = ri(r);
    e.push(s);
  }
  return Oo(t.type, ss(e));
}
function G$(t) {
  const e = [], n = new Uint8Array(4);
  Vu(n, Object.keys(t.data).length, 0), e.push(n);
  const r = Object.keys(t.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = B$(s);
    e.push(Mc(o));
    const i = ri(t.data[s]);
    e.push(i);
  }
  return Oo(t.type, ss(e));
}
function r1(t, e) {
  const n = [], r = e == "ascii" ? U4(t.data) : tp(t.data), s = new Uint8Array(4);
  return Vu(s, r.length, 0), n.push(s), n.push(r), Oo(t.type, ss(n));
}
function X$(t) {
  return r1(t, "ascii");
}
function K$(t) {
  return r1(t, "utf8");
}
function ri(t) {
  switch (t.type) {
    case Jn.BoolTrue:
    case Jn.BoolFalse:
      return H$(t);
    case Jn.OptionalNone:
    case Jn.OptionalSome:
      return U$(t);
    case Jn.Buffer:
      return O$(t);
    case Jn.UInt:
      return F$(t);
    case Jn.Int:
      return D$(t);
    case Jn.PrincipalStandard:
      return j$(t);
    case Jn.PrincipalContract:
      return R$(t);
    case Jn.ResponseOk:
    case Jn.ResponseErr:
      return z$(t);
    case Jn.List:
      return V$(t);
    case Jn.Tuple:
      return G$(t);
    case Jn.StringASCII:
      return X$(t);
    case Jn.StringUTF8:
      return K$(t);
    default:
      throw new e1("Unable to serialize. Invalid Clarity Value.");
  }
}
const Y$ = (t, e) => t ? tp(t).length > e : !1, q$ = "connect-ui";
let Gl, o1, Ur = !1, qf = !1;
const rs = (t, e = "") => () => {
}, W$ = (t, e) => () => {
}, Z$ = "{visibility:hidden}.hydrated{visibility:inherit}", zg = {}, J$ = "http://www.w3.org/2000/svg", Q$ = "http://www.w3.org/1999/xhtml", t5 = (t) => t != null, sp = (t) => (t = typeof t, t === "object" || t === "function");
function s1(t) {
  var e, n, r;
  return (r = (n = (e = t.head) === null || e === void 0 ? void 0 : e.querySelector('meta[name="csp-nonce"]')) === null || n === void 0 ? void 0 : n.getAttribute("content")) !== null && r !== void 0 ? r : void 0;
}
const ve = (t, e, ...n) => {
  let r = null, s = !1, o = !1;
  const i = [], c = (d) => {
    for (let h = 0; h < d.length; h++)
      r = d[h], Array.isArray(r) ? c(r) : r != null && typeof r != "boolean" && ((s = typeof t != "function" && !sp(r)) && (r = String(r)), s && o ? i[i.length - 1].$text$ += r : i.push(s ? Wf(null, r) : r), o = s);
  };
  if (c(n), e) {
    const d = e.className || e.class;
    d && (e.class = typeof d != "object" ? d : Object.keys(d).filter((h) => d[h]).join(" "));
  }
  const a = Wf(t, null);
  return a.$attrs$ = e, i.length > 0 && (a.$children$ = i), a;
}, Wf = (t, e) => {
  const n = {
    $flags$: 0,
    $tag$: t,
    $text$: e,
    $elm$: null,
    $children$: null
  };
  return n.$attrs$ = null, n;
}, e5 = {}, n5 = (t) => t && t.$tag$ === e5, r5 = (t, e) => t != null && !sp(t) && e & 4 ? t === "false" ? !1 : t === "" || !!t : t, o5 = (t) => Za(t).$hostElement$, s5 = (t, e, n) => {
  const r = dr.ce(e, n);
  return t.dispatchEvent(r), r;
}, Vg = /* @__PURE__ */ new WeakMap(), i5 = (t, e, n) => {
  let r = du.get(t);
  $5 && n ? (r = r || new CSSStyleSheet(), typeof r == "string" ? r = e : r.replaceSync(e)) : r = e, du.set(t, r);
}, a5 = (t, e, n, r) => {
  var s;
  let o = i1(e);
  const i = du.get(o);
  if (t = t.nodeType === 11 ? t : _o, i)
    if (typeof i == "string") {
      t = t.head || t;
      let c = Vg.get(t), a;
      if (c || Vg.set(t, c = /* @__PURE__ */ new Set()), !c.has(o)) {
        {
          a = _o.createElement("style"), a.innerHTML = i;
          const d = (s = dr.$nonce$) !== null && s !== void 0 ? s : s1(_o);
          d != null && a.setAttribute("nonce", d), t.insertBefore(a, t.querySelector("link"));
        }
        c && c.add(o);
      }
    } else t.adoptedStyleSheets.includes(i) || (t.adoptedStyleSheets = [...t.adoptedStyleSheets, i]);
  return o;
}, c5 = (t) => {
  const e = t.$cmpMeta$, n = t.$hostElement$, r = e.$flags$, s = rs("attachStyles", e.$tagName$), o = a5(n.shadowRoot ? n.shadowRoot : n.getRootNode(), e);
  r & 10 && (n["s-sc"] = o, n.classList.add(o + "-h")), s();
}, i1 = (t, e) => "sc-" + t.$tagName$, Gg = (t, e, n, r, s, o) => {
  if (n !== r) {
    let i = Kg(t, e), c = e.toLowerCase();
    if (e === "class") {
      const a = t.classList, d = Xg(n), h = Xg(r);
      a.remove(...d.filter((u) => u && !h.includes(u))), a.add(...h.filter((u) => u && !d.includes(u)));
    } else if (!i && e[0] === "o" && e[1] === "n")
      e[2] === "-" ? e = e.slice(3) : Kg(Ku, c) ? e = c.slice(2) : e = c[2] + e.slice(3), n && dr.rel(t, e, n, !1), r && dr.ael(t, e, r, !1);
    else {
      const a = sp(r);
      if ((i || a && r !== null) && !s)
        try {
          if (t.tagName.includes("-"))
            t[e] = r;
          else {
            const d = r ?? "";
            e === "list" ? i = !1 : (n == null || t[e] != d) && (t[e] = d);
          }
        } catch {
        }
      r == null || r === !1 ? (r !== !1 || t.getAttribute(e) === "") && t.removeAttribute(e) : (!i || o & 4 || s) && !a && (r = r === !0 ? "" : r, t.setAttribute(e, r));
    }
  }
}, l5 = /\s/, Xg = (t) => t ? t.split(l5) : [], a1 = (t, e, n, r) => {
  const s = e.$elm$.nodeType === 11 && e.$elm$.host ? e.$elm$.host : e.$elm$, o = t && t.$attrs$ || zg, i = e.$attrs$ || zg;
  for (r in o)
    r in i || Gg(s, r, o[r], void 0, n, e.$flags$);
  for (r in i)
    Gg(s, r, o[r], i[r], n, e.$flags$);
}, ip = (t, e, n, r) => {
  const s = e.$children$[n];
  let o = 0, i, c;
  if (s.$text$ !== null)
    i = s.$elm$ = _o.createTextNode(s.$text$);
  else {
    if (Ur || (Ur = s.$tag$ === "svg"), i = s.$elm$ = _o.createElementNS(Ur ? J$ : Q$, s.$tag$), Ur && s.$tag$ === "foreignObject" && (Ur = !1), a1(null, s, Ur), t5(Gl) && i["s-si"] !== Gl && i.classList.add(i["s-si"] = Gl), s.$children$)
      for (o = 0; o < s.$children$.length; ++o)
        c = ip(t, s, o), c && i.appendChild(c);
    s.$tag$ === "svg" ? Ur = !1 : i.tagName === "foreignObject" && (Ur = !0);
  }
  return i;
}, c1 = (t, e, n, r, s, o) => {
  let i = t, c;
  for (i.shadowRoot && i.tagName === o1 && (i = i.shadowRoot); s <= o; ++s)
    r[s] && (c = ip(null, n, s), c && (r[s].$elm$ = c, i.insertBefore(c, e)));
}, l1 = (t, e, n, r, s) => {
  for (; e <= n; ++e)
    (r = t[e]) && (s = r.$elm$, s.remove());
}, u5 = (t, e, n, r) => {
  let s = 0, o = 0, i = e.length - 1, c = e[0], a = e[i], d = r.length - 1, h = r[0], u = r[d], g;
  for (; s <= i && o <= d; )
    c == null ? c = e[++s] : a == null ? a = e[--i] : h == null ? h = r[++o] : u == null ? u = r[--d] : kl(c, h) ? (mc(c, h), c = e[++s], h = r[++o]) : kl(a, u) ? (mc(a, u), a = e[--i], u = r[--d]) : kl(c, u) ? (mc(c, u), t.insertBefore(c.$elm$, a.$elm$.nextSibling), c = e[++s], u = r[--d]) : kl(a, h) ? (mc(a, h), t.insertBefore(a.$elm$, c.$elm$), a = e[--i], h = r[++o]) : (g = ip(e && e[o], n, o), h = r[++o], g && c.$elm$.parentNode.insertBefore(g, c.$elm$));
  s > i ? c1(t, r[d + 1] == null ? null : r[d + 1].$elm$, n, r, o, d) : o > d && l1(e, s, i);
}, kl = (t, e) => t.$tag$ === e.$tag$, mc = (t, e) => {
  const n = e.$elm$ = t.$elm$, r = t.$children$, s = e.$children$, o = e.$tag$, i = e.$text$;
  i === null ? (Ur = o === "svg" ? !0 : o === "foreignObject" ? !1 : Ur, a1(t, e, Ur), r !== null && s !== null ? u5(n, r, e, s) : s !== null ? (t.$text$ !== null && (n.textContent = ""), c1(n, null, e, s, 0, s.length - 1)) : r !== null && l1(r, 0, r.length - 1), Ur && o === "svg" && (Ur = !1)) : t.$text$ !== i && (n.data = i);
}, d5 = (t, e) => {
  const n = t.$hostElement$, r = t.$vnode$ || Wf(null, null), s = n5(e) ? e : ve(null, null, e);
  o1 = n.tagName, s.$tag$ = null, s.$flags$ |= 4, t.$vnode$ = s, s.$elm$ = r.$elm$ = n.shadowRoot || n, Gl = n["s-sc"], mc(r, s);
}, u1 = (t, e) => {
  e && !t.$onRenderResolve$ && e["s-p"] && e["s-p"].push(new Promise((n) => t.$onRenderResolve$ = n));
}, ap = (t, e) => {
  if (t.$flags$ |= 16, t.$flags$ & 4) {
    t.$flags$ |= 512;
    return;
  }
  return u1(t, t.$ancestorComponent$), L5(() => f5(t, e));
}, f5 = (t, e) => {
  const n = rs("scheduleUpdate", t.$cmpMeta$.$tagName$), r = t.$lazyInstance$;
  let s;
  return n(), y5(s, () => h5(t, r, e));
}, h5 = async (t, e, n) => {
  const r = t.$hostElement$, s = rs("update", t.$cmpMeta$.$tagName$), o = r["s-rc"];
  n && c5(t);
  const i = rs("render", t.$cmpMeta$.$tagName$);
  p5(t, e), o && (o.map((c) => c()), r["s-rc"] = void 0), i(), s();
  {
    const c = r["s-p"], a = () => g5(t);
    c.length === 0 ? a() : (Promise.all(c).then(a), t.$flags$ |= 4, c.length = 0);
  }
}, p5 = (t, e, n) => {
  try {
    e = e.render(), t.$flags$ &= -17, t.$flags$ |= 2, d5(t, e);
  } catch (r) {
    _c(r, t.$hostElement$);
  }
  return null;
}, g5 = (t) => {
  const e = t.$cmpMeta$.$tagName$, n = t.$hostElement$, r = rs("postUpdate", e), s = t.$ancestorComponent$;
  t.$flags$ & 64 ? r() : (t.$flags$ |= 64, f1(n), r(), t.$onReadyResolve$(n), s || d1()), t.$onRenderResolve$ && (t.$onRenderResolve$(), t.$onRenderResolve$ = void 0), t.$flags$ & 512 && lp(() => ap(t, !1)), t.$flags$ &= -517;
}, d1 = (t) => {
  f1(_o.documentElement), lp(() => s5(Ku, "appload", { detail: { namespace: q$ } }));
}, y5 = (t, e) => t && t.then ? t.then(e) : e(), f1 = (t) => t.classList.add("hydrated"), m5 = (t, e) => Za(t).$instanceValues$.get(e), w5 = (t, e, n, r) => {
  const s = Za(t), o = s.$instanceValues$.get(e), i = s.$flags$, c = s.$lazyInstance$;
  n = r5(n, r.$members$[e][0]);
  const a = Number.isNaN(o) && Number.isNaN(n), d = n !== o && !a;
  (!(i & 8) || o === void 0) && d && (s.$instanceValues$.set(e, n), c && (i & 18) === 2 && ap(s, !1));
}, h1 = (t, e, n) => {
  if (e.$members$) {
    const r = Object.entries(e.$members$), s = t.prototype;
    if (r.map(([o, [i]]) => {
      (i & 31 || n & 2 && i & 32) && Object.defineProperty(s, o, {
        get() {
          return m5(this, o);
        },
        set(c) {
          w5(this, o, c, e);
        },
        configurable: !0,
        enumerable: !0
      });
    }), n & 1) {
      const o = /* @__PURE__ */ new Map();
      s.attributeChangedCallback = function(i, c, a) {
        dr.jmp(() => {
          const d = o.get(i);
          if (this.hasOwnProperty(d))
            a = this[d], delete this[d];
          else if (s.hasOwnProperty(d) && typeof this[d] == "number" && this[d] == a)
            return;
          this[d] = a === null && typeof this[d] == "boolean" ? !1 : a;
        });
      }, t.observedAttributes = r.filter(
        ([i, c]) => c[0] & 15
        /* MEMBER_FLAGS.HasAttribute */
      ).map(([i, c]) => {
        const a = c[1] || i;
        return o.set(a, i), a;
      });
    }
  }
  return t;
}, b5 = async (t, e, n, r, s) => {
  if (!(e.$flags$ & 32)) {
    {
      if (e.$flags$ |= 32, s = E5(n), s.then) {
        const a = W$();
        s = await s, a();
      }
      s.isProxied || (h1(
        s,
        n,
        2
        /* PROXY_FLAGS.proxyState */
      ), s.isProxied = !0);
      const c = rs("createInstance", n.$tagName$);
      e.$flags$ |= 8;
      try {
        new s(e);
      } catch (a) {
        _c(a);
      }
      e.$flags$ &= -9, c();
    }
    if (s.style) {
      let c = s.style;
      const a = i1(n);
      if (!du.has(a)) {
        const d = rs("registerStyles", n.$tagName$);
        i5(a, c, !!(n.$flags$ & 1)), d();
      }
    }
  }
  const o = e.$ancestorComponent$, i = () => ap(e, !0);
  o && o["s-rc"] ? o["s-rc"].push(i) : i();
}, S5 = (t) => {
  if (!(dr.$flags$ & 1)) {
    const e = Za(t), n = e.$cmpMeta$, r = rs("connectedCallback", n.$tagName$);
    if (!(e.$flags$ & 1)) {
      e.$flags$ |= 1;
      {
        let s = t;
        for (; s = s.parentNode || s.host; )
          if (s["s-p"]) {
            u1(e, e.$ancestorComponent$ = s);
            break;
          }
      }
      n.$members$ && Object.entries(n.$members$).map(([s, [o]]) => {
        if (o & 31 && t.hasOwnProperty(s)) {
          const i = t[s];
          delete t[s], t[s] = i;
        }
      }), b5(t, e, n);
    }
    r();
  }
}, x5 = (t) => {
  dr.$flags$ & 1 || Za(t);
}, v5 = (t, e = {}) => {
  var n;
  const r = rs(), s = [], o = e.exclude || [], i = Ku.customElements, c = _o.head, a = /* @__PURE__ */ c.querySelector("meta[charset]"), d = /* @__PURE__ */ _o.createElement("style"), h = [];
  let u, g = !0;
  Object.assign(dr, e), dr.$resourcesUrl$ = new URL(e.resourcesUrl || "./", _o.baseURI).href, t.map((w) => {
    w[1].map((v) => {
      const y = {
        $flags$: v[0],
        $tagName$: v[1],
        $members$: v[2],
        $listeners$: v[3]
      };
      y.$members$ = v[2];
      const E = y.$tagName$, U = class extends HTMLElement {
        // StencilLazyHost
        constructor(F) {
          super(F), F = this, A5(F, y), y.$flags$ & 1 && F.attachShadow({ mode: "open" });
        }
        connectedCallback() {
          u && (clearTimeout(u), u = null), g ? h.push(this) : dr.jmp(() => S5(this));
        }
        disconnectedCallback() {
          dr.jmp(() => x5(this));
        }
        componentOnReady() {
          return Za(this).$onReadyPromise$;
        }
      };
      y.$lazyBundleId$ = w[0], !o.includes(E) && !i.get(E) && (s.push(E), i.define(E, h1(
        U,
        y,
        1
        /* PROXY_FLAGS.isElementConstructor */
      )));
    });
  });
  {
    d.innerHTML = s + Z$, d.setAttribute("data-styles", "");
    const w = (n = dr.$nonce$) !== null && n !== void 0 ? n : s1(_o);
    w != null && d.setAttribute("nonce", w), c.insertBefore(d, a ? a.nextSibling : c.firstChild);
  }
  g = !1, h.length ? h.map((w) => w.connectedCallback()) : dr.jmp(() => u = setTimeout(d1, 30)), r();
}, cp = /* @__PURE__ */ new WeakMap(), Za = (t) => cp.get(t), k5 = (t, e) => cp.set(e.$lazyInstance$ = t, e), A5 = (t, e) => {
  const n = {
    $flags$: 0,
    $hostElement$: t,
    $cmpMeta$: e,
    $instanceValues$: /* @__PURE__ */ new Map()
  };
  return n.$onReadyPromise$ = new Promise((r) => n.$onReadyResolve$ = r), t["s-p"] = [], t["s-rc"] = [], cp.set(t, n);
}, Kg = (t, e) => e in t, _c = (t, e) => (0, console.error)(t, e), Nd = /* @__PURE__ */ new Map(), E5 = (t, e, n) => {
  const r = t.$tagName$.replace(/-/g, "_"), s = t.$lazyBundleId$, o = Nd.get(s);
  if (o)
    return o[r];
  {
    const i = (c) => (Nd.set(s, c), c[r]);
    switch (s) {
      case "connect-modal":
        return Promise.resolve().then(() => i7).then(i, _c);
    }
  }
  return import(
    /* @vite-ignore */
    /* webpackInclude: /\.entry\.js$/ */
    /* webpackExclude: /\.system\.entry\.js$/ */
    /* webpackMode: "lazy" */
    `./${s}.entry.js`
  ).then((i) => (Nd.set(s, i), i[r]), _c);
}, du = /* @__PURE__ */ new Map(), Ku = typeof window < "u" ? window : {}, _o = Ku.document || { head: {} }, dr = {
  $flags$: 0,
  $resourcesUrl$: "",
  jmp: (t) => t(),
  raf: (t) => requestAnimationFrame(t),
  ael: (t, e, n, r) => t.addEventListener(e, n, r),
  rel: (t, e, n, r) => t.removeEventListener(e, n, r),
  ce: (t, e) => new CustomEvent(t, e)
}, p1 = (t) => Promise.resolve(t), $5 = /* @__PURE__ */ (() => {
  try {
    return new CSSStyleSheet(), typeof new CSSStyleSheet().replaceSync == "function";
  } catch {
  }
  return !1;
})(), Yg = [], g1 = [], I5 = (t, e) => (n) => {
  t.push(n), qf || (qf = !0, dr.$flags$ & 4 ? lp(Zf) : dr.raf(Zf));
}, qg = (t) => {
  for (let e = 0; e < t.length; e++)
    try {
      t[e](performance.now());
    } catch (n) {
      _c(n);
    }
  t.length = 0;
}, Zf = () => {
  qg(Yg), qg(g1), (qf = Yg.length > 0) && dr.raf(Zf);
}, lp = (t) => p1().then(t), L5 = /* @__PURE__ */ I5(g1), C5 = () => p1(), T5 = (t, e) => typeof window > "u" ? Promise.resolve() : C5().then(() => v5([["connect-modal", [[1, "connect-modal", { defaultProviders: [16], installedProviders: [16], persistSelection: [4, "persist-selection"], callback: [16], cancelCallback: [16] }]]]], e));
(function() {
  if (typeof window < "u" && window.Reflect !== void 0 && window.customElements !== void 0) {
    var t = HTMLElement;
    window.HTMLElement = function() {
      return Reflect.construct(t, [], this.constructor);
    }, HTMLElement.prototype = t.prototype, HTMLElement.prototype.constructor = HTMLElement, Object.setPrototypeOf(HTMLElement, t);
  }
})();
var N5 = Object.defineProperty, B5 = Object.defineProperties, M5 = Object.getOwnPropertyDescriptors, fu = Object.getOwnPropertySymbols, y1 = Object.prototype.hasOwnProperty, m1 = Object.prototype.propertyIsEnumerable, Wg = (t, e, n) => e in t ? N5(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n, Sr = (t, e) => {
  for (var n in e || (e = {})) y1.call(e, n) && Wg(t, n, e[n]);
  if (fu) for (var n of fu(e)) m1.call(e, n) && Wg(t, n, e[n]);
  return t;
}, Gr = (t, e) => B5(t, M5(e)), up = (t, e) => {
  var n = {};
  for (var r in t) y1.call(t, r) && e.indexOf(r) < 0 && (n[r] = t[r]);
  if (t != null && fu) for (var r of fu(t)) e.indexOf(r) < 0 && m1.call(t, r) && (n[r] = t[r]);
  return n;
};
function dp() {
  return Fu(ns()) || window.StacksProvider || window.BlockstackProvider;
}
function Yu(t) {
  return t ? typeof t == "string" ? Hi.fromName(t) : "version" in t ? t : "url" in t ? new Af({ url: t.url }) : t.transactionVersion === Oi.Mainnet ? new Af({ url: t.client.baseUrl }) : new Ef({ url: t.client.baseUrl }) : new Ef();
}
typeof window < "u" && (window.__CONNECT_VERSION__ = "__VERSION__");
var _5 = ((t) => (t.ContractCall = "contract_call", t.ContractDeploy = "smart_contract", t.STXTransfer = "token_transfer", t))(_5 || {}), P5 = ((t) => (t.BUFFER = "buffer", t.UINT = "uint", t.INT = "int", t.PRINCIPAL = "principal", t.BOOL = "bool", t))(P5 || {}), fp = (t) => {
  let e = t;
  if (!e) {
    let n = new Hm(["store_write"], document.location.href);
    e = new kf({ appConfig: n });
  }
  return e;
};
function hp(t) {
  try {
    return fp(t).loadUserData().appPrivateKey;
  } catch {
    return !1;
  }
}
var pp = (t) => {
  let e = fp(t).loadUserData().appPrivateKey, n = rr.SECP256K1Client.derivePublicKey(e);
  return { privateKey: e, publicKey: n };
};
function H5(t) {
  var e;
  let { stxAddress: n, userSession: r, network: s } = t;
  if (n) return n;
  if (!r || !s) return;
  let o = (e = r == null ? void 0 : r.loadUserData().profile) == null ? void 0 : e.stxAddress, i = { [Ui.Mainnet]: "mainnet", [Ui.Testnet]: "testnet" }, c = Yu(s);
  return o == null ? void 0 : o[i[c.chainId]];
}
function U5(t) {
  let e = Yu(t.network), n = fp(t.userSession), r = Gr(Sr({}, t), { network: e, userSession: n });
  return Sr({ stxAddress: H5(r) }, r);
}
async function w1(t, e) {
  let { postConditions: n } = t;
  return n && n.length > 0 && typeof n[0] != "string" && (typeof n[0].type == "string" ? n = n.map(Xb) : n = n.map((r) => ne(n1(r)))), new rr.TokenSigner("ES256k", e).signAsync(Gr(Sr({}, t), { postConditions: n }));
}
function b1(t) {
  let { postConditions: e } = t;
  return e && e.length > 0 && typeof e[0] != "string" && (typeof e[0].type == "string" ? e = e.map(Xb) : e = e.map((n) => ne(n1(n)))), rr.createUnsecuredToken(Gr(Sr({}, t), { postConditions: e }));
}
var O5 = async ({ token: t, options: e }, n) => {
  var r, s, o;
  try {
    let i = await n.transactionRequest(t), { txRaw: c } = i, a = qe(c.replace(/^0x/, "")), d = T4(a);
    if ("sponsored" in e && e.sponsored) {
      (r = e.onFinish) == null || r.call(e, Gr(Sr({}, i), { stacksTransaction: d }));
      return;
    }
    (s = e.onFinish) == null || s.call(e, Gr(Sr({}, i), { stacksTransaction: d }));
  } catch (i) {
    console.error("[Connect] Error during transaction request", i), (o = e.onCancel) == null || o.call(e);
  }
}, D5 = async (t) => {
  let e = t, { functionArgs: n, appDetails: r, userSession: s } = e, o = up(e, ["functionArgs", "appDetails", "userSession"]), i = n.map((a) => typeof a == "string" ? a : typeof a.type == "string" ? Df(a) : ne(ri(a)));
  if (hp(s)) {
    let { privateKey: a, publicKey: d } = pp(s), h = Gr(Sr({}, o), { functionArgs: i, txType: "contract_call", publicKey: d });
    return r && (h.appDetails = r), w1(h, a);
  }
  let c = Gr(Sr({}, o), { functionArgs: i, txType: "contract_call" });
  return r && (c.appDetails = r), b1(c);
}, F5 = async (t) => {
  let e = t, { amount: n, appDetails: r, userSession: s } = e, o = up(e, ["amount", "appDetails", "userSession"]);
  if (hp(s)) {
    let { privateKey: c, publicKey: a } = pp(s), d = Gr(Sr({}, o), { amount: n.toString(10), publicKey: a, txType: "token_transfer" });
    return r && (d.appDetails = r), w1(d, c);
  }
  let i = Gr(Sr({}, o), { amount: n.toString(10), txType: "token_transfer" });
  return r && (i.appDetails = r), b1(i);
};
async function S1(t, e, n) {
  let r = await e(Gr(Sr(Sr({}, U5(t)), t), { network: Yu(t.network) }));
  return O5({ token: r, options: t }, n);
}
function j5(t, e = dp()) {
  if (!e) throw new Error("[Connect] No installed Stacks wallet found");
  return S1(t, D5, e);
}
function R5(t, e = dp()) {
  if (!e) throw new Error("[Connect] No installed Stacks wallet found");
  return S1(t, F5, e);
}
function x1(t) {
  let { message: e, domain: n } = t;
  return typeof e.type == "string" && typeof n.type == "string" ? Gr(Sr({}, t), { message: Df(e), domain: Df(n) }) : Gr(Sr({}, t), { message: ne(ri(e)), domain: ne(ri(n)) });
}
async function z5(t, e) {
  return new rr.TokenSigner("ES256k", e).signAsync(x1(t));
}
async function V5(t) {
  let e = t, { userSession: n } = e, r = up(e, ["userSession"]);
  if (hp(n)) {
    let { privateKey: s, publicKey: o } = pp(n), i = Gr(Sr({}, r), { publicKey: o });
    return z5(i, s);
  }
  return rr.createUnsecuredToken(x1(t));
}
var G5 = ((t) => (t[t.DEFAULT = 0] = "DEFAULT", t[t.ALL = 1] = "ALL", t[t.NONE = 2] = "NONE", t[t.SINGLE = 3] = "SINGLE", t[t.ANYONECANPAY = 128] = "ANYONECANPAY", t))(G5 || {}), v1 = "asigna-stx", Zg = (t, e) => new Promise((n) => {
  function r(s) {
    s.data.source === v1 && s.data[e] && (n(s.data[e]), window.removeEventListener("message", r));
  }
  window.addEventListener("message", r), window.top.postMessage(K5(t, e), "*");
}), X5 = { authenticationRequest: async (t) => Zg(t, "authenticationRequest"), transactionRequest: async (t) => Zg(t, "transactionRequest") }, K5 = (t, e) => ({ source: v1, [e]: t }), Y5 = () => {
  typeof window > "u" || window.top !== window.self && (window.AsignaProvider = X5);
};
Y5();
var q5 = [{ id: "LeatherProvider", name: "Leather", icon: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiByeD0iMjYuODM4NyIgZmlsbD0iIzEyMTAwRiIvPgo8cGF0aCBkPSJNNzQuOTE3MSA1Mi43MTE0QzgyLjQ3NjYgNTEuNTQwOCA5My40MDg3IDQzLjU4MDQgOTMuNDA4NyAzNy4zNzYxQzkzLjQwODcgMzUuNTAzMSA5MS44OTY4IDM0LjIxNTQgODkuNjg3MSAzNC4yMTU0Qzg1LjUwMDQgMzQuMjE1NCA3OC40MDYxIDQwLjUzNjggNzQuOTE3MSA1Mi43MTE0Wk0zOS45MTEgODMuNDk5MUMzMC4wMjU2IDgzLjQ5OTEgMjkuMjExNSA5My4zMzI0IDM5LjA5NjkgOTMuMzMyNEM0My41MTYzIDkzLjMzMjQgNDguODY2MSA5MS41NzY0IDUxLjY1NzMgODguNDE1N0M0Ny41ODY4IDg0LjkwMzggNDQuMjE0MSA4My40OTkxIDM5LjkxMSA4My40OTkxWk0xMDIuODI5IDc5LjI4NDhDMTAzLjQxIDk1Ljc5MDcgOTUuMDM2OSAxMDUuMDM5IDgwLjg0ODQgMTA1LjAzOUM3Mi40NzQ4IDEwNS4wMzkgNjguMjg4MSAxMDEuODc4IDU5LjMzMyA5Ni4wMjQ5QzU0LjY4MSAxMDEuMTc2IDQ1Ljg0MjMgMTA1LjAzOSAzOC41MTU0IDEwNS4wMzlDMTMuMjc4NSAxMDUuMDM5IDE0LjMyNTIgNzIuODQ2MyA0MC4wMjczIDcyLjg0NjNDNDUuMzc3MSA3Mi44NDYzIDQ5LjkxMjggNzQuMjUxMSA1NS43Mjc3IDc3Ljg4TDU5LjU2NTYgNjQuNDE3N0M0My43NDg5IDYwLjA4NjQgMzUuODQwNSA0Ny45MTE4IDQzLjYzMjYgMzAuNDY5M0g1Ni4xOTI5QzQ5LjIxNSA0Mi4wNTg2IDUzLjk4MzIgNTEuNjU3OCA2Mi44MjIgNTIuNzExNEM2Ny41OTAzIDM1LjczNzIgNzcuODI0NiAyMi41MDkgOTEuNDMxNiAyMi41MDlDOTkuMTA3NCAyMi41MDkgMTA1LjE1NSAyNy41NDI4IDEwNS4xNTUgMzYuNjczN0MxMDUuMTU1IDUxLjMwNjYgODYuMDgxOSA2My4yNDcxIDcxLjY2MDcgNjQuNDE3N0w2NS43Mjk1IDg1LjM3MjFDNzIuNDc0OCA5My4yMTUzIDkxLjE5OSAxMDAuODI0IDkxLjE5OSA3OS4yODQ4SDEwMi44MjlaIiBmaWxsPSIjRjVGMUVEIi8+Cjwvc3ZnPgo=", webUrl: "https://leather.io", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/hiro-wallet/ldinpeekobnhjjdofggfgjlcehhmanlj", mozillaAddOnsUrl: "https://leather.io/install-extension" }, { id: "XverseProviders.StacksProvider", name: "Xverse Wallet", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MDAiIGhlaWdodD0iNjAwIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMxNzE3MTciIGQ9Ik0wIDBoNjAwdjYwMEgweiIvPjxwYXRoIGZpbGw9IiNGRkYiIGZpbGwtcnVsZT0ibm9uemVybyIgZD0iTTQ0MCA0MzUuNHYtNTFjMC0yLS44LTMuOS0yLjItNS4zTDIyMCAxNjIuMmE3LjYgNy42IDAgMCAwLTUuNC0yLjJoLTUxLjFjLTIuNSAwLTQuNiAyLTQuNiA0LjZ2NDcuM2MwIDIgLjggNCAyLjIgNS40bDc4LjIgNzcuOGE0LjYgNC42IDAgMCAxIDAgNi41bC03OSA3OC43Yy0xIC45LTEuNCAyLTEuNCAzLjJ2NTJjMCAyLjQgMiA0LjUgNC42IDQuNUgyNDljMi42IDAgNC42LTIgNC42LTQuNlY0MDVjMC0xLjIuNS0yLjQgMS40LTMuM2w0Mi40LTQyLjJhNC42IDQuNiAwIDAgMSA2LjQgMGw3OC43IDc4LjRhNy42IDcuNiAwIDAgMCA1LjQgMi4yaDQ3LjVjMi41IDAgNC42LTIgNC42LTQuNloiLz48cGF0aCBmaWxsPSIjRUU3QTMwIiBmaWxsLXJ1bGU9Im5vbnplcm8iIGQ9Ik0zMjUuNiAyMjcuMmg0Mi44YzIuNiAwIDQuNiAyLjEgNC42IDQuNnY0Mi42YzAgNCA1IDYuMSA4IDMuMmw1OC43LTU4LjVjLjgtLjggMS4zLTIgMS4zLTMuMnYtNTEuMmMwLTIuNi0yLTQuNi00LjYtNC42TDM4NCAxNjBjLTEuMiAwLTIuNC41LTMuMyAxLjNsLTU4LjQgNTguMWE0LjYgNC42IDAgMCAwIDMuMiA3LjhaIi8+PC9nPjwvc3ZnPg==", webUrl: "https://xverse.app", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/xverse-wallet/idnnbdplmphpflfnlkomgpfbpcgelopg", googlePlayStoreUrl: "https://play.google.com/store/apps/details?id=com.secretkeylabs.xverse", iOSAppStoreUrl: "https://apps.apple.com/app/xverse-bitcoin-web3-wallet/id1552272513", mozillaAddOnsUrl: "https://www.xverse.app/download" }, { id: "AsignaProvider", name: "Asigna Multisig", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iIzAwMDEwMCIgZD0iTTAgMGgzMnYzMkgweiIvPjxwYXRoIGZpbGw9InVybCgjYSkiIGQ9Ik0xNS4xMSA1LjU1YTMgMyAwIDAgMC0xLjgyIDEuM2wtLjA1LjA4LS40My43Mi0uMDcuMTEtLjUuODUtLjA1LjA5LTEuMjkgMi4xOC0uMDQuMDctLjQ3LjgtLjA2LjEtLjQ2Ljc4LS4wNy4xMS0xLjYzIDIuNzYtLjA3LjExLS4zOC42Ni0uMDUuMDgtLjczIDEuMjQtLjM1LjYtLjQuNjctLjA1LjA5TDUuMSAyMC43bC0uMTEuMTgtLjE0LjIzLS4wNy4xMy0uMzMuNTUtLjA0LjA3di4wMWExLjI2IDEuMjYgMCAwIDAtLjE0LjQ3IDEuMzEgMS4zMSAwIDAgMCAxLjI0IDEuNGgxLjVsLjA1LS4wNi4wNC0uMDYuODctMS4yMS4wNS0uMDguNzctMS4wNy4wNS0uMDcuNC0uNTcuMDUtLjA2LjI0LS4zNGExLjUyIDEuNTIgMCAwIDEgMS4zOS0uNjIgMS41IDEuNSAwIDAgMSAuNjQuMiAxLjQ3IDEuNDcgMCAwIDEgLjczIDEuMjcgMS40NCAxLjQ0IDAgMCAxLS4yNy44NGwtLjYzLjg4LS4wNS4wNy0uMzIuNDUtLjA2LjA4LS4wOC4xMi0uMTIuMTYtLjA1LjA4aDIuMTNhMi4zMiAyLjMyIDAgMCAwIDEuNzctLjk2bDEuMTgtMS42My43Ny0xLjA4IDEuMy0xLjhhMS4yNCAxLjI0IDAgMCAxIC41NS0uNDNsLjA4LS4wM2ExLjMgMS4zIDAgMCAxIC4zLS4wNiAxLjI4IDEuMjggMCAwIDEgMS4xNS41NGwuMTEuMmExLjEzIDEuMTMgMCAwIDEgLjEuNDEgMS4xOSAxLjE5IDAgMCAxLS4yMy43N2wtLjAzLjA1LS41Ny44LS43Ljk4LS4yNy4zN2ExLjIyIDEuMjIgMCAwIDAtLjIuNSAxLjA1IDEuMDUgMCAwIDAtLjAyLjIzdi4wNmExLjE3IDEuMTcgMCAwIDAgLjE0LjQzbC4wMi4wNS4wNy4xYTEuNDQgMS40NCAwIDAgMCAuMS4xMWwuMDUuMDYuMDEuMDFhMS44IDEuOCAwIDAgMCAuMTQuMWMwIC4wMi4wMi4wMy4wNC4wM2ExIDEgMCAwIDAgLjA4LjA1bC4wNy4wNGExLjI1IDEuMjUgMCAwIDAgLjUuMWg2LjljLjEgMCAuMi0uMDEuMjktLjAzbC4wNi0uMDJhMS4yNyAxLjI3IDAgMCAwIC4yNy0uMS41Ny41NyAwIDAgMCAuMDctLjAzIDEuMjEgMS4yMSAwIDAgMCAuMjYtLjE5bC4wOC0uMDdhLjkyLjkyIDAgMCAwIC4xNS0uMTkgMS41NSAxLjU1IDAgMCAwIC4wOS0uMTdsLjAyLS4wNWExLjIyIDEuMjIgMCAwIDAgLjA4LS4yNnYtLjA0bC4wMi0uMDh2LS4wOGExLjMyIDEuMzIgMCAwIDAtLjItLjc0bC0xLjYtMi42NC0uMDYtLjEtLjItLjMyLS4zMy0uNTR2LS4wMWwtLjA1LS4wOC0xLjMtMi4xNS0uMDctLjEtLjA0LS4wNi0uOC0xLjMyLS4wNC0uMDctLjItLjM0LS4xLS4xNC0uMS0uMTYtLjUzLS45LS4xMy0uMi0uMDktLjE0LTIuMTctMy41Ny0uMDQtLjA3LS43Mi0xLjE5LS4wNS0uMDctLjQtLjY1YTIuNjUgMi42NSAwIDAgMC0uMy0uNCAyLjk2IDIuOTYgMCAwIDAtLjk3LS43NCAzLjA0IDMuMDQgMCAwIDAtMS4zLS4zYy0uMjUgMC0uNS4wNC0uNzQuMVoiLz48cGF0aCBmaWxsPSJ1cmwoI2IpIiBkPSJNMTkgMTYuM2E1LjQ1IDUuNDUgMCAwIDAtLjgzIDEuNTZsLS4wNC4xNWExLjM2IDEuMzYgMCAwIDEgLjI4LS4xNiAxLjI0IDEuMjQgMCAwIDEgLjM4LS4wOGguMWExLjI4IDEuMjggMCAwIDEgMS4wNS41NGMuMDQuMDYuMDguMTMuMS4yYTEuMjQgMS4yNCAwIDAgMSAuMDkuMjcgMS4xOSAxLjE5IDAgMCAxLS4yLjkxbC0uMDQuMDUtLjU3Ljc5LS43Ljk5LS4yNy4zN2ExLjIzIDEuMjMgMCAwIDAtLjIuNDIgMS4wNiAxLjA2IDAgMCAwLS4wMi4zMXYuMDZhMS4xNyAxLjE3IDAgMCAwIC4xNi40Ny45My45MyAwIDAgMCAuMDcuMSAxLjUgMS41IDAgMCAwIC4xLjEybC4wNS4wNmguMDFhMS45NCAxLjk0IDAgMCAwIC4wOS4wOCAxIDEgMCAwIDAgLjE3LjFsLjA3LjA0YTEuMjUgMS4yNSAwIDAgMCAuNS4xaDYuOWMuMSAwIC4yIDAgLjI4LS4wMmwuMDctLjAyYTEuMzIgMS4zMiAwIDAgMCAuMzQtLjEzbC4xNi0uMS4wMy0uMDNhMS4yOSAxLjI5IDAgMCAwIC4yLS4yIDIuNDMgMi40MyAwIDAgMCAuMTItLjE3Yy4wMy0uMDMuMDUtLjA4LjA3LS4xMmwuMDItLjA1YTEuMjEgMS4yMSAwIDAgMCAuMDktLjN2LS4wOGwuMDEtLjA5YTEuMzIgMS4zMiAwIDAgMC0uMi0uNzNsLTEuNi0yLjY0LS4wNi0uMS0uMi0uMzItLjMzLS41NHYtLjAybC0uMDUtLjA3LTEuMy0yLjE1LS4xMi0uMDctLjA3LS4wNGE0Ljk0IDQuOTQgMCAwIDAtMi40Ni0uNjdjLTEuMDMgMC0xLjc2LjU3LTIuMjYgMS4yWiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMi4yOSAyMS4wOGMwIC4yOS0uMDkuNTgtLjI3Ljg0bC0xLjMxIDEuODRIN2wyLjUyLTMuNTNhMS41NCAxLjU0IDAgMCAxIDIuMS0uMzZjLjQzLjI4LjY2Ljc0LjY2IDEuMloiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMTEuMTYgMjEuMjVhLjU2LjU2IDAgMCAxLS41Ny41NS41Ni41NiAwIDAgMS0uNTctLjU2LjU2LjU2IDAgMCAxIC41Ny0uNTUuNTYuNTYgMCAwIDEgLjU3LjU2WiIvPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYSIgeDE9IjE1LjIzIiB4Mj0iMTkuMyIgeTE9IjI1Ljc4IiB5Mj0iNi4xMSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM2NTIyRjQiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzlCNkJGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0E1ODVGRiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJiIiB4MT0iMjIuNTkiIHgyPSIyNC44IiB5MT0iMjQuNzEiIHkyPSIxNS41MyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM0MjFGOEIiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzcyMzBGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzk3NzNGRiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPg==", webUrl: "https://asigna.io", chromeWebStoreUrl: "https://stx.asigna.io/" }];
function k1(t, e = !0) {
  return function(n, r) {
    var s;
    if (r) return t(n, r);
    let o = ns(), i = dp();
    if (o && i) return t(n, i);
    if (typeof window > "u") return;
    T5();
    let c = (s = n == null ? void 0 : n.defaultProviders) != null ? s : q5, a = RA(c), d = document.createElement("connect-modal");
    d.defaultProviders = c, d.installedProviders = a, d.persistSelection = e;
    let h = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let u = () => {
      d.remove(), document.body.style.overflow = h;
    };
    d.callback = (w) => {
      u(), t(n, w);
    }, d.cancelCallback = () => {
      var w;
      u(), (w = n.onCancel) == null || w.call(n);
    }, document.body.appendChild(d);
    let g = (w) => {
      w.key === "Escape" && (document.removeEventListener("keydown", g), d.remove());
    };
    document.addEventListener("keydown", g);
  };
}
var Al = k1(R5), Jg = k1(j5);
function oi(t, e, n) {
  return gp(hr(t, e), n);
}
function hr(t, e) {
  let n = t;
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
      r = r.padStart(r.length + r.length % 2, "0"), n = Sn(r);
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
    if (e) {
      const r = J5(BigInt(`0x${Ue(n)}`), BigInt(n.byteLength * 8));
      return BigInt(r.toString());
    } else
      return BigInt(`0x${Ue(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function Qg(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof t}`);
  return BigInt(`0x${t}`);
}
function Xc(t, e = 8) {
  return (typeof t == "bigint" ? t : hr(t, !1)).toString(16).padStart(e * 2, "0");
}
function qu(t) {
  return parseInt(t, 16);
}
function gp(t, e = 16) {
  const n = Xc(t, e);
  return Sn(n);
}
function W5(t, e) {
  if (t < -(BigInt(1) << e - BigInt(1)) || (BigInt(1) << e - BigInt(1)) - BigInt(1) < t)
    throw `Unable to represent integer in width: ${e}`;
  return t >= BigInt(0) ? BigInt(t) : t + (BigInt(1) << e);
}
function Z5(t, e) {
  return t & BigInt(1) << e;
}
function J5(t, e) {
  return Z5(t, e - BigInt(1)) ? t - (BigInt(1) << e) : t;
}
const Q5 = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function Ue(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let e = "";
  for (const n of t)
    e += Q5[n];
  return e;
}
function Sn(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof t}`);
  t = t.startsWith("0x") || t.startsWith("0X") ? t.slice(2) : t;
  const e = t.length % 2 ? `0${t}` : t, n = new Uint8Array(e.length / 2);
  for (let r = 0; r < n.length; r++) {
    const s = r * 2, o = e.slice(s, s + 2), i = Number.parseInt(o, 16);
    if (Number.isNaN(i) || i < 0)
      throw new Error("Invalid byte sequence");
    n[r] = i;
  }
  return n;
}
function Ja(t) {
  return new TextEncoder().encode(t);
}
function yp(t) {
  return new TextDecoder().decode(t);
}
function A1(t) {
  const e = [];
  for (let n = 0; n < t.length; n++)
    e.push(t.charCodeAt(n) & 255);
  return new Uint8Array(e);
}
function t8(t) {
  return String.fromCharCode.apply(null, t);
}
function e8(t) {
  return !Number.isInteger(t) || t < 0 || t > 255;
}
function ty(t) {
  if (t.some(e8))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(t);
}
function Wu(...t) {
  if (!t.every((r) => r instanceof Uint8Array))
    throw new Error("Uint8Array list expected");
  if (t.length === 1)
    return t[0];
  const e = t.reduce((r, s) => r + s.length, 0), n = new Uint8Array(e);
  for (let r = 0, s = 0; r < t.length; r++) {
    const o = t[r];
    n.set(o, s), s += o.length;
  }
  return n;
}
function On(t) {
  return Wu(...t.map((e) => typeof e == "number" ? ty([e]) : e instanceof Array ? ty(e) : e));
}
var ey;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(ey || (ey = {}));
var ny;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(ny || (ny = {}));
var ry;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(ry || (ry = {}));
const E1 = 33, Bd = 32;
function n8(t) {
  if (t.length < Bd * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const e = t.slice(0, 2), n = t.slice(2, 2 + Bd * 2), r = t.slice(2 + Bd * 2);
  return {
    recoveryId: qu(e),
    r: n,
    s: r
  };
}
function r8(t) {
  const e = typeof t == "string" ? Sn(t) : t;
  if (e.length != 32 && e.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${e.length}`);
  if (e.length == 33 && e[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return e;
}
function o8(t, e) {
  return (t[e + 0] << 8 | t[e + 1]) >>> 0;
}
function s8(t, e, n = 0) {
  return t[n + 0] = e >>> 8, t[n + 1] = e >>> 0, t;
}
function i8(t, e) {
  return t[e];
}
function a8(t, e, n = 0) {
  return t[n] = e, t;
}
function c8(t, e) {
  return t[e] * 2 ** 24 + t[e + 1] * 2 ** 16 + t[e + 2] * 2 ** 8 + t[e + 3];
}
function Fi(t, e, n = 0) {
  return t[n + 3] = e, e >>>= 8, t[n + 2] = e, e >>>= 8, t[n + 1] = e, e >>>= 8, t[n] = e, t;
}
var Jf;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Jf || (Jf = {}));
const l8 = Jf.Mainnet, u8 = 128, d8 = 128, $1 = 16, Li = 32, Qf = 80, Zu = 65, f8 = 32, h8 = 64, hu = 34;
var Kt;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.AssetInfo = 4] = "AssetInfo", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(Kt || (Kt = {}));
var _e;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(_e || (_e = {}));
var th;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3";
})(th || (th = {}));
var Ar;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(Ar || (Ar = {}));
const Xl = ["onChainOnly", "offChainOnly", "any"], oy = {
  [Xl[0]]: Ar.OnChainOnly,
  [Xl[1]]: Ar.OffChainOnly,
  [Xl[2]]: Ar.Any,
  [Ar.OnChainOnly]: Ar.OnChainOnly,
  [Ar.OffChainOnly]: Ar.OffChainOnly,
  [Ar.Any]: Ar.Any
};
function p8(t) {
  if (t in oy)
    return oy[t];
  throw new Error(`Invalid anchor mode "${t}", must be one of: ${Xl.join(", ")}`);
}
var pu;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(pu || (pu = {}));
pu.Mainnet;
var si;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny";
})(si || (si = {}));
var pr;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(pr || (pr = {}));
var _n;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(_n || (_n = {}));
var dn;
(function(t) {
  t[t.SerializeP2PKH = 0] = "SerializeP2PKH", t[t.SerializeP2SH = 1] = "SerializeP2SH", t[t.SerializeP2WPKH = 2] = "SerializeP2WPKH", t[t.SerializeP2WSH = 3] = "SerializeP2WSH", t[t.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", t[t.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(dn || (dn = {}));
var gu;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(gu || (gu = {}));
var En;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(En || (En = {}));
var Ra;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(Ra || (Ra = {}));
var eh;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend";
})(eh || (eh = {}));
var ji;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(ji || (ji = {}));
var sy;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(sy || (sy = {}));
var iy;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.TooMuchChaining = "TooMuchChaining", t.ConflictingNonceInMempool = "ConflictingNonceInMempool", t.BadTransactionVersion = "BadTransactionVersion", t.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", t.TransferAmountMustBePositive = "TransferAmountMustBePositive", t.ServerFailureDatabase = "ServerFailureDatabase", t.EstimatorError = "EstimatorError", t.TemporarilyBlacklisted = "TemporarilyBlacklisted", t.ServerFailureOther = "ServerFailureOther";
})(iy || (iy = {}));
function nh(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function g8(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function I1(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function y8(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  nh(t.outputLen), nh(t.blockLen);
}
function m8(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function w8(t, e) {
  I1(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Ai = {
  number: nh,
  bool: g8,
  bytes: I1,
  hash: y8,
  exists: m8,
  output: w8
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Md = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), Lo = (t, e) => t << 32 - e | t >>> e, b8 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!b8)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function S8(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function mp(t) {
  if (typeof t == "string" && (t = S8(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let L1 = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Wi(t) {
  const e = (r) => t().update(mp(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function x8(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
class wp extends L1 {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = Md(this.buffer);
  }
  update(e) {
    Ai.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = mp(e);
    const o = e.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = Md(e);
        for (; s <= o - i; i += s)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    Ai.exists(this), Ai.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    x8(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = Md(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, h[u], o);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: c } = this;
    return e.length = s, e.pos = c, e.finished = o, e.destroyed = i, s % n && e.buffer.set(r), e;
  }
}
const v8 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), C1 = Uint8Array.from({ length: 16 }, (t, e) => e), k8 = C1.map((t) => (9 * t + 5) % 16);
let bp = [C1], Sp = [k8];
for (let t = 0; t < 4; t++)
  for (let e of [bp, Sp])
    e.push(e[t].map((n) => v8[n]));
const T1 = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), A8 = bp.map((t, e) => t.map((n) => T1[e][n])), E8 = Sp.map((t, e) => t.map((n) => T1[e][n])), $8 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), I8 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), El = (t, e) => t << e | t >>> 32 - e;
function ay(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const $l = new Uint32Array(16);
class L8 extends wp {
  constructor() {
    super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
  }
  get() {
    const { h0: e, h1: n, h2: r, h3: s, h4: o } = this;
    return [e, n, r, s, o];
  }
  set(e, n, r, s, o) {
    this.h0 = e | 0, this.h1 = n | 0, this.h2 = r | 0, this.h3 = s | 0, this.h4 = o | 0;
  }
  process(e, n) {
    for (let w = 0; w < 16; w++, n += 4)
      $l[w] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, a = c, d = this.h3 | 0, h = d, u = this.h4 | 0, g = u;
    for (let w = 0; w < 5; w++) {
      const v = 4 - w, y = $8[w], E = I8[w], U = bp[w], F = Sp[w], k = A8[w], $ = E8[w];
      for (let M = 0; M < 16; M++) {
        const tt = El(r + ay(w, o, c, d) + $l[U[M]] + y, k[M]) + u | 0;
        r = u, u = d, d = El(c, 10) | 0, c = o, o = tt;
      }
      for (let M = 0; M < 16; M++) {
        const tt = El(s + ay(v, i, a, h) + $l[F[M]] + E, $[M]) + g | 0;
        s = g, g = h, h = El(a, 10) | 0, a = i, i = tt;
      }
    }
    this.set(this.h1 + c + h | 0, this.h2 + d + g | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + a | 0);
  }
  roundClean() {
    $l.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
}
const C8 = Wi(() => new L8()), T8 = (t, e, n) => t & e ^ ~t & n, N8 = (t, e, n) => t & e ^ t & n ^ e & n, B8 = new Uint32Array([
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
]), Fs = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), js = new Uint32Array(64);
let N1 = class extends wp {
  constructor() {
    super(64, 32, 8, !1), this.A = Fs[0] | 0, this.B = Fs[1] | 0, this.C = Fs[2] | 0, this.D = Fs[3] | 0, this.E = Fs[4] | 0, this.F = Fs[5] | 0, this.G = Fs[6] | 0, this.H = Fs[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: s, E: o, F: i, G: c, H: a } = this;
    return [e, n, r, s, o, i, c, a];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = c | 0, this.H = a | 0;
  }
  process(e, n) {
    for (let u = 0; u < 16; u++, n += 4)
      js[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = js[u - 15], w = js[u - 2], v = Lo(g, 7) ^ Lo(g, 18) ^ g >>> 3, y = Lo(w, 17) ^ Lo(w, 19) ^ w >>> 10;
      js[u] = y + js[u - 7] + v + js[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const g = Lo(c, 6) ^ Lo(c, 11) ^ Lo(c, 25), w = h + g + T8(c, a, d) + B8[u] + js[u] | 0, y = (Lo(r, 2) ^ Lo(r, 13) ^ Lo(r, 22)) + N8(r, s, o) | 0;
      h = d, d = a, a = c, c = i + w | 0, i = o, o = s, s = r, r = w + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, a, d, h);
  }
  roundClean() {
    js.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
};
class M8 extends N1 {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
}
const xp = Wi(() => new N1());
Wi(() => new M8());
const Il = BigInt(2 ** 32 - 1), rh = BigInt(32);
function B1(t, e = !1) {
  return e ? { h: Number(t & Il), l: Number(t >> rh & Il) } : { h: Number(t >> rh & Il) | 0, l: Number(t & Il) | 0 };
}
function _8(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: o, l: i } = B1(t[s], e);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const P8 = (t, e) => BigInt(t >>> 0) << rh | BigInt(e >>> 0), H8 = (t, e, n) => t >>> n, U8 = (t, e, n) => t << 32 - n | e >>> n, O8 = (t, e, n) => t >>> n | e << 32 - n, D8 = (t, e, n) => t << 32 - n | e >>> n, F8 = (t, e, n) => t << 64 - n | e >>> n - 32, j8 = (t, e, n) => t >>> n - 32 | e << 64 - n, R8 = (t, e) => e, z8 = (t, e) => t, V8 = (t, e, n) => t << n | e >>> 32 - n, G8 = (t, e, n) => e << n | t >>> 32 - n, X8 = (t, e, n) => e << n - 32 | t >>> 64 - n, K8 = (t, e, n) => t << n - 32 | e >>> 64 - n;
function Y8(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const q8 = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), W8 = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, Z8 = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), J8 = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, Q8 = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), t6 = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, Te = {
  fromBig: B1,
  split: _8,
  toBig: P8,
  shrSH: H8,
  shrSL: U8,
  rotrSH: O8,
  rotrSL: D8,
  rotrBH: F8,
  rotrBL: j8,
  rotr32H: R8,
  rotr32L: z8,
  rotlSH: V8,
  rotlSL: G8,
  rotlBH: X8,
  rotlBL: K8,
  add: Y8,
  add3L: q8,
  add3H: W8,
  add4L: Z8,
  add4H: J8,
  add5H: t6,
  add5L: Q8
}, [e6, n6] = Te.split([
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
].map((t) => BigInt(t))), Rs = new Uint32Array(80), zs = new Uint32Array(80);
class Ju extends wp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: d, El: h, Fh: u, Fl: g, Gh: w, Gl: v, Hh: y, Hl: E } = this;
    return [e, n, r, s, o, i, c, a, d, h, u, g, w, v, y, E];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a, d, h, u, g, w, v, y, E) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = w | 0, this.Gl = v | 0, this.Hh = y | 0, this.Hl = E | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      Rs[k] = e.getUint32(n), zs[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const $ = Rs[k - 15] | 0, M = zs[k - 15] | 0, tt = Te.rotrSH($, M, 1) ^ Te.rotrSH($, M, 8) ^ Te.shrSH($, M, 7), it = Te.rotrSL($, M, 1) ^ Te.rotrSL($, M, 8) ^ Te.shrSL($, M, 7), nt = Rs[k - 2] | 0, j = zs[k - 2] | 0, b = Te.rotrSH(nt, j, 19) ^ Te.rotrBH(nt, j, 61) ^ Te.shrSH(nt, j, 6), N = Te.rotrSL(nt, j, 19) ^ Te.rotrBL(nt, j, 61) ^ Te.shrSL(nt, j, 6), K = Te.add4L(it, N, zs[k - 7], zs[k - 16]), P = Te.add4H(K, tt, b, Rs[k - 7], Rs[k - 16]);
      Rs[k] = P | 0, zs[k] = K | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: d, Dl: h, Eh: u, El: g, Fh: w, Fl: v, Gh: y, Gl: E, Hh: U, Hl: F } = this;
    for (let k = 0; k < 80; k++) {
      const $ = Te.rotrSH(u, g, 14) ^ Te.rotrSH(u, g, 18) ^ Te.rotrBH(u, g, 41), M = Te.rotrSL(u, g, 14) ^ Te.rotrSL(u, g, 18) ^ Te.rotrBL(u, g, 41), tt = u & w ^ ~u & y, it = g & v ^ ~g & E, nt = Te.add5L(F, M, it, n6[k], zs[k]), j = Te.add5H(nt, U, $, tt, e6[k], Rs[k]), b = nt | 0, N = Te.rotrSH(r, s, 28) ^ Te.rotrBH(r, s, 34) ^ Te.rotrBH(r, s, 39), K = Te.rotrSL(r, s, 28) ^ Te.rotrBL(r, s, 34) ^ Te.rotrBL(r, s, 39), P = r & o ^ r & c ^ o & c, ot = s & i ^ s & a ^ i & a;
      U = y | 0, F = E | 0, y = w | 0, E = v | 0, w = u | 0, v = g | 0, { h: u, l: g } = Te.add(d | 0, h | 0, j | 0, b | 0), d = c | 0, h = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const Q = Te.add3L(b, K, ot);
      r = Te.add3H(Q, j, N, P), s = Q | 0;
    }
    ({ h: r, l: s } = Te.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Te.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = Te.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: h } = Te.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: g } = Te.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: w, l: v } = Te.add(this.Fh | 0, this.Fl | 0, w | 0, v | 0), { h: y, l: E } = Te.add(this.Gh | 0, this.Gl | 0, y | 0, E | 0), { h: U, l: F } = Te.add(this.Hh | 0, this.Hl | 0, U | 0, F | 0), this.set(r, s, o, i, c, a, d, h, u, g, w, v, y, E, U, F);
  }
  roundClean() {
    Rs.fill(0), zs.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}
class r6 extends Ju {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}
class o6 extends Ju {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}
class s6 extends Ju {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
}
Wi(() => new Ju());
Wi(() => new r6());
const i6 = Wi(() => new o6());
Wi(() => new s6());
function M1(t) {
  if (Sn(t).byteLength != Zu)
    throw Error("Invalid signature");
  return {
    type: Kt.MessageSignature,
    data: t
  };
}
function wc(t, e) {
  return { type: Kt.Address, version: t, hash160: e };
}
function ka(t) {
  return Ki.c32address(t.version, t.hash160);
}
function ii(t, e, n) {
  const r = e || 1, s = n || u8;
  if (Q1(t, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Kt.LengthPrefixedString,
    content: t,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function Kc(t) {
  const e = Ki.c32addressDecode(t);
  return {
    type: Kt.Address,
    version: e[0],
    hash160: e[1]
  };
}
function a6(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return c6(e, n);
  } else
    return _1(t);
}
function c6(t, e) {
  const n = Kc(t), r = ii(e);
  return {
    type: Kt.Principal,
    prefix: ji.Contract,
    address: n,
    contractName: r
  };
}
function _1(t) {
  const e = Kc(t);
  return {
    type: Kt.Principal,
    prefix: ji.Standard,
    address: e
  };
}
var kt;
(function(t) {
  t[t.Int = 0] = "Int", t[t.UInt = 1] = "UInt", t[t.Buffer = 2] = "Buffer", t[t.BoolTrue = 3] = "BoolTrue", t[t.BoolFalse = 4] = "BoolFalse", t[t.PrincipalStandard = 5] = "PrincipalStandard", t[t.PrincipalContract = 6] = "PrincipalContract", t[t.ResponseOk = 7] = "ResponseOk", t[t.ResponseErr = 8] = "ResponseErr", t[t.OptionalNone = 9] = "OptionalNone", t[t.OptionalSome = 10] = "OptionalSome", t[t.List = 11] = "List", t[t.Tuple = 12] = "Tuple", t[t.StringASCII = 13] = "StringASCII", t[t.StringUTF8 = 14] = "StringUTF8";
})(kt || (kt = {}));
function l6(t) {
  if (t.type === kt.PrincipalStandard)
    return ka(t.address);
  if (t.type === kt.PrincipalContract)
    return `${ka(t.address)}.${t.contractName.content}`;
  throw new Error(`Unexpected principal data: ${JSON.stringify(t)}`);
}
function P1(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return d6(e, n);
  } else
    return H1(t);
}
function H1(t) {
  const e = Kc(t);
  return { type: kt.PrincipalStandard, address: e };
}
function u6(t) {
  return { type: kt.PrincipalStandard, address: t };
}
function d6(t, e) {
  const n = Kc(t), r = ii(e);
  return U1(n, r);
}
function U1(t, e) {
  if (Ja(e.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return { type: kt.PrincipalContract, address: t, contractName: e };
}
function _d(t, e = !1) {
  switch (t.type) {
    case kt.BoolTrue:
      return !0;
    case kt.BoolFalse:
      return !1;
    case kt.Int:
    case kt.UInt:
      return e ? t.value.toString() : t.value;
    case kt.Buffer:
      return `0x${Ue(t.buffer)}`;
    case kt.OptionalNone:
      return null;
    case kt.OptionalSome:
      return Fr(t.value);
    case kt.ResponseErr:
      return Fr(t.value);
    case kt.ResponseOk:
      return Fr(t.value);
    case kt.PrincipalStandard:
    case kt.PrincipalContract:
      return l6(t);
    case kt.List:
      return t.list.map((r) => Fr(r));
    case kt.Tuple:
      const n = {};
      return Object.keys(t.data).forEach((r) => {
        n[r] = Fr(t.data[r]);
      }), n;
    case kt.StringASCII:
      return t.data;
    case kt.StringUTF8:
      return t.data;
  }
}
function Fr(t) {
  switch (t.type) {
    case kt.ResponseErr:
      return { type: qs(t), value: _d(t, !0), success: !1 };
    case kt.ResponseOk:
      return { type: qs(t), value: _d(t, !0), success: !0 };
    default:
      return { type: qs(t), value: _d(t, !0) };
  }
}
function qs(t) {
  switch (t.type) {
    case kt.BoolTrue:
    case kt.BoolFalse:
      return "bool";
    case kt.Int:
      return "int";
    case kt.UInt:
      return "uint";
    case kt.Buffer:
      return `(buff ${t.buffer.length})`;
    case kt.OptionalNone:
      return "(optional none)";
    case kt.OptionalSome:
      return `(optional ${qs(t.value)})`;
    case kt.ResponseErr:
      return `(response UnknownType ${qs(t.value)})`;
    case kt.ResponseOk:
      return `(response ${qs(t.value)} UnknownType)`;
    case kt.PrincipalStandard:
    case kt.PrincipalContract:
      return "principal";
    case kt.List:
      return `(list ${t.list.length} ${t.list.length ? qs(t.list[0]) : "UnknownType"})`;
    case kt.Tuple:
      return `(tuple ${Object.keys(t.data).map((e) => `(${e} ${qs(t.data[e])})`).join(" ")})`;
    case kt.StringASCII:
      return `(string-ascii ${A1(t.data).length})`;
    case kt.StringUTF8:
      return `(string-utf8 ${Ja(t.data).length})`;
  }
}
const O1 = () => ({ type: kt.BoolTrue }), D1 = () => ({ type: kt.BoolFalse }), f6 = (t) => t ? O1() : D1(), cy = BigInt("0xffffffffffffffffffffffffffffffff"), h6 = BigInt(0), ly = BigInt("0x7fffffffffffffffffffffffffffffff"), uy = BigInt("-170141183460469231731687303715884105728"), p6 = (t) => {
  const e = hr(t, !0);
  if (e > ly)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${ly}`);
  if (e < uy)
    throw new RangeError(`Cannot construct clarity integer form value less than ${uy}`);
  return { type: kt.Int, value: e };
}, Yn = (t) => {
  const e = hr(t, !1);
  if (e < h6)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (e > cy)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${cy}`);
  return { type: kt.UInt, value: e };
}, vp = (t) => {
  if (t.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: kt.Buffer, buffer: t };
};
function F1() {
  return { type: kt.OptionalNone };
}
function j1(t) {
  return { type: kt.OptionalSome, value: t };
}
function g6(t) {
  return { type: kt.ResponseErr, value: t };
}
function y6(t) {
  return { type: kt.ResponseOk, value: t };
}
function R1(t) {
  return { type: kt.List, list: t };
}
function Ir(t) {
  for (const e in t)
    if (!oI(e))
      throw new Error(`"${e}" is not a valid Clarity name`);
  return { type: kt.Tuple, data: t };
}
const We = (t) => ({ type: kt.StringASCII, data: t }), m6 = (t) => ({ type: kt.StringUTF8, data: t });
class z1 extends L1 {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, Ai.hash(e);
    const r = mp(n);
    if (this.iHash = e.create(), typeof this.iHash.update != "function")
      throw new TypeError("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const s = this.blockLen, o = new Uint8Array(s);
    o.set(r.length > s ? e.create().update(r).digest() : r);
    for (let i = 0; i < o.length; i++)
      o[i] ^= 54;
    this.iHash.update(o), this.oHash = e.create();
    for (let i = 0; i < o.length; i++)
      o[i] ^= 106;
    this.oHash.update(o), o.fill(0);
  }
  update(e) {
    return Ai.exists(this), this.iHash.update(e), this;
  }
  digestInto(e) {
    Ai.exists(this), Ai.bytes(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
  }
  digest() {
    const e = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(e), e;
  }
  _cloneInto(e) {
    e || (e = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: c } = this;
    return e = e, e.finished = s, e.destroyed = o, e.blockLen = i, e.outputLen = c, e.oHash = n._cloneInto(e.oHash), e.iHash = r._cloneInto(e.iHash), e;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
}
const V1 = (t, e, n) => new z1(t, e).update(n).digest();
V1.create = (t, e) => new z1(t, e);
Pn.hmacSha256Sync = (t, ...e) => {
  const n = V1.create(xp, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function za(t) {
  return {
    type: Kt.PublicKey,
    data: Sn(t)
  };
}
function w6(t, e, n = En.Compressed) {
  const r = n8(e.data), s = new zr(Qg(r.r), Qg(r.s)), o = Pe.fromSignature(t, s, r.recoveryId), i = n === En.Compressed;
  return o.toHex(i);
}
function b6(t) {
  return { type: Kt.PublicKey, data: t };
}
function Qa(t) {
  return !Ue(t.data).startsWith("04");
}
function yu(t) {
  return t.data.slice();
}
function S6(t) {
  const e = k6(t), n = Rc(e.data.slice(0, 32), e.compressed);
  return za(Ue(n));
}
function x6(t) {
  const e = typeof t == "string" ? t : Ue(t), n = Pe.fromHex(e).toHex(!0);
  return za(n);
}
function v6(t) {
  const e = typeof t == "string" ? t : Ue(t), n = Pe.fromHex(e).toHex(!1);
  return za(n);
}
function oh(t) {
  const e = t.readUInt8(), n = e === 4 ? h8 : f8;
  return b6(On([e, t.readBytes(n)]));
}
function k6(t) {
  const e = r8(t), n = e.length == E1;
  return { data: e, compressed: n };
}
function A6(t, e) {
  const [n, r] = Nu(e, t.data.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  const o = Xc(r, 1) + zr.fromHex(n).toCompactHex();
  return M1(o);
}
function E6(t) {
  return S6(t.data);
}
function $6(t, e, n) {
  return typeof t == "string" && (t = P1(t)), typeof n == "string" && (n = hy(n)), {
    type: Kt.Payload,
    payloadType: _e.TokenTransfer,
    recipient: t,
    amount: hr(e, !1),
    memo: n ?? hy("")
  };
}
function I6(t, e, n, r) {
  return typeof t == "string" && (t = Kc(t)), typeof e == "string" && (e = ii(e)), typeof n == "string" && (n = ii(n)), {
    type: Kt.Payload,
    payloadType: _e.ContractCall,
    contractAddress: t,
    contractName: e,
    functionName: n,
    functionArgs: r
  };
}
function dy(t, e, n) {
  return typeof t == "string" && (t = ii(t)), typeof e == "string" && (e = H6(e)), typeof n == "number" ? {
    type: Kt.Payload,
    payloadType: _e.VersionedSmartContract,
    clarityVersion: n,
    contractName: t,
    codeBody: e
  } : {
    type: Kt.Payload,
    payloadType: _e.SmartContract,
    contractName: t,
    codeBody: e
  };
}
function L6() {
  return { type: Kt.Payload, payloadType: _e.PoisonMicroblock };
}
function fy(t, e) {
  if (t.byteLength != Li)
    throw Error(`Coinbase buffer size must be ${Li} bytes`);
  return e != null ? {
    type: Kt.Payload,
    payloadType: _e.CoinbaseToAltRecipient,
    coinbaseBytes: t,
    recipient: e
  } : {
    type: Kt.Payload,
    payloadType: _e.Coinbase,
    coinbaseBytes: t
  };
}
function C6(t, e, n) {
  if (t.byteLength != Li)
    throw Error(`Coinbase buffer size must be ${Li} bytes`);
  if (n.byteLength != Qf)
    throw Error(`VRF proof buffer size must be ${Qf} bytes`);
  return {
    type: Kt.Payload,
    payloadType: _e.NakamotoCoinbase,
    coinbaseBytes: t,
    recipient: e.type === kt.OptionalSome ? e.value : void 0,
    vrfProof: n
  };
}
var sh;
(function(t) {
  t[t.BlockFound = 0] = "BlockFound", t[t.Extended = 1] = "Extended";
})(sh || (sh = {}));
function T6(t, e, n, r, s, o, i) {
  return {
    type: Kt.Payload,
    payloadType: _e.TenureChange,
    tenureHash: t,
    previousTenureHash: e,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function G1(t) {
  const e = [];
  switch (e.push(t.payloadType), t.payloadType) {
    case _e.TokenTransfer:
      e.push(Bn(t.recipient)), e.push(oi(t.amount, !1, 8)), e.push(qo(t.memo));
      break;
    case _e.ContractCall:
      e.push(qo(t.contractAddress)), e.push(qo(t.contractName)), e.push(qo(t.functionName));
      const n = new Uint8Array(4);
      Fi(n, t.functionArgs.length, 0), e.push(n), t.functionArgs.forEach((r) => {
        e.push(Bn(r));
      });
      break;
    case _e.SmartContract:
      e.push(qo(t.contractName)), e.push(qo(t.codeBody));
      break;
    case _e.VersionedSmartContract:
      e.push(t.clarityVersion), e.push(qo(t.contractName)), e.push(qo(t.codeBody));
      break;
    case _e.PoisonMicroblock:
      break;
    case _e.Coinbase:
      e.push(t.coinbaseBytes);
      break;
    case _e.CoinbaseToAltRecipient:
      e.push(t.coinbaseBytes), e.push(Bn(t.recipient));
      break;
    case _e.NakamotoCoinbase:
      e.push(t.coinbaseBytes), e.push(Bn(t.recipient ? j1(t.recipient) : F1())), e.push(t.vrfProof);
      break;
    case _e.TenureChange:
      e.push(Sn(t.tenureHash)), e.push(Sn(t.previousTenureHash)), e.push(Sn(t.burnViewHash)), e.push(Sn(t.previousTenureEnd)), e.push(Fi(new Uint8Array(4), t.previousTenureBlocks)), e.push(a8(new Uint8Array(1), t.cause)), e.push(Sn(t.publicKeyHash));
      break;
  }
  return On(e);
}
function N6(t) {
  switch (t.readUInt8Enum(_e, (n) => {
    throw new Error(`Cannot recognize PayloadType: ${n}`);
  })) {
    case _e.TokenTransfer:
      const n = no(t), r = hr(t.readBytes(8), !1), s = K1(t);
      return $6(n, r, s);
    case _e.ContractCall:
      const o = Va(t), i = eo(t), c = eo(t), a = [], d = t.readUInt32BE();
      for (let k = 0; k < d; k++) {
        const $ = no(t);
        a.push($);
      }
      return I6(o, i, c, a);
    case _e.SmartContract:
      const h = eo(t), u = eo(t, 4, 1e5);
      return dy(h, u);
    case _e.VersionedSmartContract: {
      const k = t.readUInt8Enum(th, (tt) => {
        throw new Error(`Cannot recognize ClarityVersion: ${tt}`);
      }), $ = eo(t), M = eo(t, 4, 1e5);
      return dy($, M, k);
    }
    case _e.PoisonMicroblock:
      return L6();
    case _e.Coinbase: {
      const k = t.readBytes(Li);
      return fy(k);
    }
    case _e.CoinbaseToAltRecipient: {
      const k = t.readBytes(Li), $ = no(t);
      return fy(k, $);
    }
    case _e.NakamotoCoinbase: {
      const k = t.readBytes(Li), $ = no(t), M = t.readBytes(Qf);
      return C6(k, $, M);
    }
    case _e.TenureChange:
      const g = Ue(t.readBytes(20)), w = Ue(t.readBytes(20)), v = Ue(t.readBytes(20)), y = Ue(t.readBytes(32)), E = t.readUInt32BE(), U = t.readUInt8Enum(sh, (k) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${k}`);
      }), F = Ue(t.readBytes(20));
      return T6(g, w, v, y, E, U, F);
  }
}
class Qu extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}
class wi extends Qu {
  constructor(e) {
    super(e);
  }
}
class Rr extends Qu {
  constructor(e) {
    super(e);
  }
}
class mu extends Qu {
  constructor(e) {
    super(e);
  }
}
class Ei extends Qu {
  constructor(e) {
    super(e);
  }
}
var po;
(function(t) {
  t[t.PublicKeyCompressed = 0] = "PublicKeyCompressed", t[t.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", t[t.SignatureCompressed = 2] = "SignatureCompressed", t[t.SignatureUncompressed = 3] = "SignatureUncompressed";
})(po || (po = {}));
function ih(t) {
  return M1(Ue(t.readBytes(Zu)));
}
function Aa(t, e) {
  return {
    pubKeyEncoding: t,
    type: Kt.TransactionAuthField,
    contents: e
  };
}
function B6(t) {
  const e = t.readUInt8Enum(po, (n) => {
    throw new Rr(`Could not read ${n} as AuthFieldType`);
  });
  switch (e) {
    case po.PublicKeyCompressed:
      return Aa(En.Compressed, oh(t));
    case po.PublicKeyUncompressed:
      return Aa(En.Uncompressed, v6(oh(t).data));
    case po.SignatureCompressed:
      return Aa(En.Compressed, ih(t));
    case po.SignatureUncompressed:
      return Aa(En.Uncompressed, ih(t));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(e)}`);
  }
}
function kp(t) {
  return Sn(t.data);
}
function M6(t) {
  const e = [];
  switch (t.contents.type) {
    case Kt.PublicKey:
      e.push(t.pubKeyEncoding === En.Compressed ? po.PublicKeyCompressed : po.PublicKeyUncompressed), e.push(yu(x6(t.contents.data)));
      break;
    case Kt.MessageSignature:
      e.push(t.pubKeyEncoding === En.Compressed ? po.SignatureCompressed : po.SignatureUncompressed), e.push(kp(t.contents));
      break;
  }
  return On(e);
}
function qo(t) {
  switch (t.type) {
    case Kt.Address:
      return Yc(t);
    case Kt.Principal:
      return X1(t);
    case Kt.LengthPrefixedString:
      return Ga(t);
    case Kt.MemoString:
      return U6(t);
    case Kt.AssetInfo:
      return Y1(t);
    case Kt.PostCondition:
      return W1(t);
    case Kt.PublicKey:
      return yu(t);
    case Kt.LengthPrefixedList:
      return $p(t);
    case Kt.Payload:
      return G1(t);
    case Kt.TransactionAuthField:
      return M6(t);
    case Kt.MessageSignature:
      return kp(t);
  }
}
function _6() {
  return {
    type: Kt.Address,
    version: gu.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function Ap(t, e, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((e === dn.SerializeP2PKH || e === dn.SerializeP2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((e === dn.SerializeP2WPKH || e === dn.SerializeP2WSH || e === dn.SerializeP2WSHNonSequential) && !r.every(Qa))
    throw Error("Public keys must be compressed for segwit");
  switch (e) {
    case dn.SerializeP2PKH:
      return wc(t, tI(r[0].data));
    case dn.SerializeP2WPKH:
      return wc(t, eI(r[0].data));
    case dn.SerializeP2SH:
    case dn.SerializeP2SHNonSequential:
      return wc(t, nI(n, r.map(yu)));
    case dn.SerializeP2WSH:
    case dn.SerializeP2WSHNonSequential:
      return wc(t, rI(n, r.map(yu)));
  }
}
function Yc(t) {
  const e = [];
  return e.push(Sn(Xc(t.version, 1))), e.push(Sn(t.hash160)), On(e);
}
function Va(t) {
  const e = qu(Ue(t.readBytes(1))), n = Ue(t.readBytes(20));
  return { type: Kt.Address, version: e, hash160: n };
}
function X1(t) {
  const e = [];
  return e.push(t.prefix), e.push(Yc(t.address)), t.prefix === ji.Contract && e.push(Ga(t.contractName)), On(e);
}
function P6(t) {
  const e = t.readUInt8Enum(ji, (s) => {
    throw new Rr(`Unexpected Principal payload type: ${s}`);
  }), n = Va(t);
  if (e === ji.Standard)
    return { type: Kt.Principal, prefix: e, address: n };
  const r = eo(t);
  return {
    type: Kt.Principal,
    prefix: e,
    address: n,
    contractName: r
  };
}
function Ga(t) {
  const e = [], n = Ja(t.content), r = n.byteLength;
  return e.push(Sn(Xc(r, t.lengthPrefixBytes))), e.push(n), On(e);
}
function eo(t, e, n) {
  e = e || 1;
  const r = qu(Ue(t.readBytes(e))), s = yp(t.readBytes(r));
  return ii(s, e, n ?? 128);
}
function H6(t) {
  return ii(t, 4, 1e5);
}
function hy(t) {
  if (t && Q1(t, hu))
    throw new Error(`Memo exceeds maximum length of ${hu} bytes`);
  return { type: Kt.MemoString, content: t };
}
function U6(t) {
  const e = [], n = Ja(t.content), r = Q6(Ue(n), hu * 2);
  return e.push(Sn(r)), On(e);
}
function K1(t) {
  let e = yp(t.readBytes(hu));
  return e = e.replace(/\u0000*$/, ""), { type: Kt.MemoString, content: e };
}
function Y1(t) {
  const e = [];
  return e.push(Yc(t.address)), e.push(Ga(t.contractName)), e.push(Ga(t.assetName)), On(e);
}
function ah(t) {
  return {
    type: Kt.AssetInfo,
    address: Va(t),
    contractName: eo(t),
    assetName: eo(t)
  };
}
function Ep(t, e) {
  return {
    type: Kt.LengthPrefixedList,
    lengthPrefixBytes: e || 4,
    values: t
  };
}
function $p(t) {
  const e = t.values, n = [];
  n.push(Sn(Xc(e.length, t.lengthPrefixBytes)));
  for (const r of e)
    n.push(qo(r));
  return On(n);
}
function q1(t, e, n) {
  const r = qu(Ue(t.readBytes(4))), s = [];
  for (let o = 0; o < r; o++)
    switch (e) {
      case Kt.Address:
        s.push(Va(t));
        break;
      case Kt.LengthPrefixedString:
        s.push(eo(t));
        break;
      case Kt.MemoString:
        s.push(K1(t));
        break;
      case Kt.AssetInfo:
        s.push(ah(t));
        break;
      case Kt.PostCondition:
        s.push(O6(t));
        break;
      case Kt.PublicKey:
        s.push(oh(t));
        break;
      case Kt.TransactionAuthField:
        s.push(B6(t));
        break;
    }
  return Ep(s, n);
}
function W1(t) {
  const e = [];
  if (e.push(t.conditionType), e.push(X1(t.principal)), (t.conditionType === pr.Fungible || t.conditionType === pr.NonFungible) && e.push(Y1(t.assetInfo)), t.conditionType === pr.NonFungible && e.push(Bn(t.assetName)), e.push(t.conditionCode), t.conditionType === pr.STX || t.conditionType === pr.Fungible) {
    if (t.amount > BigInt("0xffffffffffffffff"))
      throw new wi("The post-condition amount may not be larger than 8 bytes");
    e.push(oi(t.amount, !1, 8));
  }
  return On(e);
}
function O6(t) {
  const e = t.readUInt8Enum(pr, (i) => {
    throw new Rr(`Could not read ${i} as PostConditionType`);
  }), n = P6(t);
  let r, s, o;
  switch (e) {
    case pr.STX:
      return r = t.readUInt8Enum(Ra, (c) => {
        throw new Rr(`Could not read ${c} as FungibleConditionCode`);
      }), o = BigInt(`0x${Ue(t.readBytes(8))}`), {
        type: Kt.PostCondition,
        conditionType: pr.STX,
        principal: n,
        conditionCode: r,
        amount: o
      };
    case pr.Fungible:
      return s = ah(t), r = t.readUInt8Enum(Ra, (c) => {
        throw new Rr(`Could not read ${c} as FungibleConditionCode`);
      }), o = BigInt(`0x${Ue(t.readBytes(8))}`), {
        type: Kt.PostCondition,
        conditionType: pr.Fungible,
        principal: n,
        conditionCode: r,
        amount: o,
        assetInfo: s
      };
    case pr.NonFungible:
      s = ah(t);
      const i = no(t);
      return r = t.readUInt8Enum(eh, (c) => {
        throw new Rr(`Could not read ${c} as FungibleConditionCode`);
      }), {
        type: Kt.PostCondition,
        conditionType: pr.NonFungible,
        principal: n,
        conditionCode: r,
        assetInfo: s,
        assetName: i
      };
  }
}
function Do(t, e) {
  return On([t, e]);
}
function D6(t) {
  return new Uint8Array([t.type]);
}
function F6(t) {
  return t.type === kt.OptionalNone ? new Uint8Array([t.type]) : Do(t.type, Bn(t.value));
}
function j6(t) {
  const e = new Uint8Array(4);
  return Fi(e, t.buffer.length, 0), Do(t.type, Wu(e, t.buffer));
}
function R6(t) {
  const e = gp(W5(t.value, BigInt(d8)), $1);
  return Do(t.type, e);
}
function z6(t) {
  const e = gp(t.value, $1);
  return Do(t.type, e);
}
function V6(t) {
  return Do(t.type, Yc(t.address));
}
function G6(t) {
  return Do(t.type, Wu(Yc(t.address), Ga(t.contractName)));
}
function X6(t) {
  return Do(t.type, Bn(t.value));
}
function K6(t) {
  const e = [], n = new Uint8Array(4);
  Fi(n, t.list.length, 0), e.push(n);
  for (const r of t.list) {
    const s = Bn(r);
    e.push(s);
  }
  return Do(t.type, On(e));
}
function Y6(t) {
  const e = [], n = new Uint8Array(4);
  Fi(n, Object.keys(t.data).length, 0), e.push(n);
  const r = Object.keys(t.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = ii(s);
    e.push(Ga(o));
    const i = Bn(t.data[s]);
    e.push(i);
  }
  return Do(t.type, On(e));
}
function Z1(t, e) {
  const n = [], r = e == "ascii" ? A1(t.data) : Ja(t.data), s = new Uint8Array(4);
  return Fi(s, r.length, 0), n.push(s), n.push(r), Do(t.type, On(n));
}
function q6(t) {
  return Z1(t, "ascii");
}
function W6(t) {
  return Z1(t, "utf8");
}
function Bn(t) {
  switch (t.type) {
    case kt.BoolTrue:
    case kt.BoolFalse:
      return D6(t);
    case kt.OptionalNone:
    case kt.OptionalSome:
      return F6(t);
    case kt.Buffer:
      return j6(t);
    case kt.UInt:
      return z6(t);
    case kt.Int:
      return R6(t);
    case kt.PrincipalStandard:
      return V6(t);
    case kt.PrincipalContract:
      return G6(t);
    case kt.ResponseOk:
    case kt.ResponseErr:
      return X6(t);
    case kt.List:
      return K6(t);
    case kt.Tuple:
      return Y6(t);
    case kt.StringASCII:
      return q6(t);
    case kt.StringUTF8:
      return W6(t);
    default:
      throw new wi("Unable to serialize. Invalid Clarity Value.");
  }
}
function Z6(t) {
  const e = Object.values(t).filter((r) => typeof r == "number"), n = new Set(e);
  return (r) => n.has(r);
}
const py = /* @__PURE__ */ new Map();
function J1(t, e) {
  const n = py.get(t);
  if (n !== void 0)
    return n(e);
  const r = Z6(t);
  return py.set(t, r), J1(t, e);
}
class Ac {
  constructor(e) {
    this.consumed = 0, this.source = e;
  }
  readBytes(e) {
    const n = this.source.subarray(this.consumed, this.consumed + e);
    return this.consumed += e, n;
  }
  readUInt32BE() {
    return c8(this.readBytes(4), 0);
  }
  readUInt8() {
    return i8(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return o8(this.readBytes(2), 0);
  }
  readBigUIntLE(e) {
    const n = this.readBytes(e).slice().reverse(), r = Ue(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(e) {
    const n = this.readBytes(e), r = Ue(n);
    return BigInt(`0x${r}`);
  }
  get readOffset() {
    return this.consumed;
  }
  set readOffset(e) {
    this.consumed = e;
  }
  get internalBytes() {
    return this.source;
  }
  readUInt8Enum(e, n) {
    const r = this.readUInt8();
    if (J1(e, r))
      return r;
    throw n(r);
  }
}
function no(t) {
  let e;
  if (typeof t == "string") {
    const r = t.slice(0, 2).toLowerCase() === "0x";
    e = new Ac(Sn(r ? t.slice(2) : t));
  } else t instanceof Uint8Array ? e = new Ac(t) : e = t;
  switch (e.readUInt8Enum(kt, (r) => {
    throw new Rr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case kt.Int:
      return p6(e.readBytes(16));
    case kt.UInt:
      return Yn(e.readBytes(16));
    case kt.Buffer:
      const r = e.readUInt32BE();
      return vp(e.readBytes(r));
    case kt.BoolTrue:
      return O1();
    case kt.BoolFalse:
      return D1();
    case kt.PrincipalStandard:
      const s = Va(e);
      return u6(s);
    case kt.PrincipalContract:
      const o = Va(e), i = eo(e);
      return U1(o, i);
    case kt.ResponseOk:
      return y6(no(e));
    case kt.ResponseErr:
      return g6(no(e));
    case kt.OptionalNone:
      return F1();
    case kt.OptionalSome:
      return j1(no(e));
    case kt.List:
      const c = e.readUInt32BE(), a = [];
      for (let y = 0; y < c; y++)
        a.push(no(e));
      return R1(a);
    case kt.Tuple:
      const d = e.readUInt32BE(), h = {};
      for (let y = 0; y < d; y++) {
        const E = eo(e).content;
        if (E === void 0)
          throw new Rr('"content" is undefined');
        h[E] = no(e);
      }
      return Ir(h);
    case kt.StringASCII:
      const u = e.readUInt32BE(), g = t8(e.readBytes(u));
      return We(g);
    case kt.StringUTF8:
      const w = e.readUInt32BE(), v = yp(e.readBytes(w));
      return m6(v);
    default:
      throw new Rr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
const J6 = (t) => t.length % 2 == 0 ? t : `0${t}`, Q6 = (t, e) => t.padEnd(e, "0"), Q1 = (t, e) => t ? Ja(t).length > e : !1;
function ch(t) {
  return gb(t);
}
const Pc = (t) => C8(xp(t)), Ip = (t) => Ue(i6(t)), tI = (t) => Ue(Pc(t)), eI = (t) => {
  const e = Pc(t), n = Wu(new Uint8Array([0]), new Uint8Array([e.length]), e), r = Pc(n);
  return Ue(r);
}, nI = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + e.length), n.push(174);
  const r = On(n), s = Pc(r);
  return Ue(s);
}, rI = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((a) => {
    n.push(a.length), n.push(a);
  }), n.push(80 + e.length), n.push(174);
  const r = On(n), s = xp(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = On(o), c = Pc(i);
  return Ue(c);
};
function oI(t) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(t) && t.length < 128;
}
function t2(t) {
  const e = Bn(t);
  return `0x${Ue(e)}`;
}
function sI(t) {
  return no(t);
}
const Ia = (t) => {
  try {
    return Ki.c32addressDecode(t), !0;
  } catch {
    return !1;
  }
};
function Lp() {
  return {
    type: Kt.MessageSignature,
    data: Ue(new Uint8Array(Zu))
  };
}
function e2(t, e, n, r) {
  const s = Ap(0, t, 1, [za(e)]).hash160, o = Qa(za(e)) ? En.Compressed : En.Uncompressed;
  return {
    hashMode: t,
    signer: s,
    nonce: hr(n, !1),
    fee: hr(r, !1),
    keyEncoding: o,
    signature: Lp()
  };
}
function Hc(t) {
  return "signature" in t;
}
function gy(t) {
  return t === dn.SerializeP2SH || t === dn.SerializeP2WSH;
}
function iI(t) {
  return t === dn.SerializeP2SHNonSequential || t === dn.SerializeP2WSHNonSequential;
}
function yy(t) {
  const e = ch(t);
  return e.nonce = 0, e.fee = 0, Hc(e) ? e.signature = Lp() : e.fields = [], {
    ...e,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function aI(t) {
  const e = [
    t.hashMode,
    Sn(t.signer),
    oi(t.nonce, !1, 8),
    oi(t.fee, !1, 8),
    t.keyEncoding,
    kp(t.signature)
  ];
  return On(e);
}
function cI(t) {
  const e = [
    t.hashMode,
    Sn(t.signer),
    oi(t.nonce, !1, 8),
    oi(t.fee, !1, 8)
  ], n = Ep(t.fields);
  e.push($p(n));
  const r = new Uint8Array(2);
  return s8(r, t.signaturesRequired, 0), e.push(r), On(e);
}
function lI(t, e) {
  const n = Ue(e.readBytes(20)), r = BigInt(`0x${Ue(e.readBytes(8))}`), s = BigInt(`0x${Ue(e.readBytes(8))}`), o = e.readUInt8Enum(En, (c) => {
    throw new Rr(`Could not parse ${c} as PubKeyEncoding`);
  });
  if (t === dn.SerializeP2WPKH && o != En.Compressed)
    throw new Rr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = ih(e);
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function uI(t, e) {
  const n = Ue(e.readBytes(20)), r = BigInt("0x" + Ue(e.readBytes(8))), s = BigInt("0x" + Ue(e.readBytes(8))), o = q1(e, Kt.TransactionAuthField).values;
  let i = !1, c = 0;
  for (const d of o)
    switch (d.contents.type) {
      case Kt.PublicKey:
        Qa(d.contents) || (i = !0);
        break;
      case Kt.MessageSignature:
        if (d.pubKeyEncoding === En.Uncompressed && (i = !0), c += 1, c === 65536)
          throw new Ei("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const a = e.readUInt16BE();
  if (i && (t === dn.SerializeP2WSH || t === dn.SerializeP2WSHNonSequential))
    throw new Ei("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: a
  };
}
function Pd(t) {
  return Hc(t) ? aI(t) : cI(t);
}
function Hd(t) {
  const e = t.readUInt8Enum(dn, (n) => {
    throw new Rr(`Could not parse ${n} as AddressHashMode`);
  });
  return e === dn.SerializeP2PKH || e === dn.SerializeP2WPKH ? lI(e, t) : uI(e, t);
}
function n2(t, e, n, r) {
  const o = t + Ue(new Uint8Array([e])) + Ue(oi(n, !1, 8)) + Ue(oi(r, !1, 8));
  if (Sn(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return Ip(Sn(o));
}
function r2(t, e, n) {
  const r = 33 + Zu, s = Qa(e) ? En.Compressed : En.Uncompressed, o = t + J6(s.toString(16)) + n.data, i = Sn(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return Ip(i);
}
function dI(t, e, n, r, s) {
  const o = n2(t, e, n, r), i = A6(s, o), c = E6(s), a = r2(o, c, i);
  return {
    nextSig: i,
    nextSigHash: a
  };
}
function o2(t, e, n, r, s, o) {
  const i = n2(t, e, n, r), c = za(w6(i, o, s)), a = r2(i, c, o);
  return {
    pubKey: c,
    nextSigHash: a
  };
}
function fI() {
  const t = e2(dn.SerializeP2PKH, "", 0, 0);
  return t.signer = _6().hash160, t.keyEncoding = En.Compressed, t.signature = Lp(), t;
}
function my(t, e, n) {
  return Hc(t) ? hI(t, e, n) : pI(t, e, n);
}
function hI(t, e, n) {
  const { pubKey: r, nextSigHash: s } = o2(e, n, t.fee, t.nonce, t.keyEncoding, t.signature), o = Ap(0, t.hashMode, 1, [r]).hash160;
  if (o !== t.signer)
    throw new Ei(`Signer hash does not equal hash of public key(s): ${o} != ${t.signer}`);
  return s;
}
function pI(t, e, n) {
  const r = [];
  let s = e, o = !1, i = 0;
  for (const a of t.fields)
    switch (a.contents.type) {
      case Kt.PublicKey:
        Qa(a.contents) || (o = !0), r.push(a.contents);
        break;
      case Kt.MessageSignature:
        a.pubKeyEncoding === En.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: h } = o2(s, n, t.fee, t.nonce, a.pubKeyEncoding, a.contents);
        if (gy(t.hashMode) && (s = h), r.push(d), i += 1, i === 65536)
          throw new Ei("Too many signatures");
        break;
    }
  if (gy(t.hashMode) && i !== t.signaturesRequired || iI(t.hashMode) && i < t.signaturesRequired)
    throw new Ei("Incorrect number of signatures");
  if (o && (t.hashMode === dn.SerializeP2WSH || t.hashMode === dn.SerializeP2WSHNonSequential))
    throw new Ei("Uncompressed keys are not allowed in this hash mode");
  const c = Ap(0, t.hashMode, t.signaturesRequired, r).hash160;
  if (c !== t.signer)
    throw new Ei(`Signer hash does not equal hash of public key(s): ${c} != ${t.signer}`);
  return s;
}
function s2(t) {
  return {
    authType: _n.Standard,
    spendingCondition: t
  };
}
function i2(t, e) {
  return {
    authType: _n.Sponsored,
    spendingCondition: t,
    sponsorSpendingCondition: e || e2(dn.SerializeP2PKH, "0".repeat(66), 0, 0)
  };
}
function wy(t) {
  if (t.spendingCondition)
    switch (t.authType) {
      case _n.Standard:
        return s2(yy(t.spendingCondition));
      case _n.Sponsored:
        return i2(yy(t.spendingCondition), fI());
      default:
        throw new mu("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function gI(t, e) {
  switch (t.authType) {
    case _n.Standard:
      return my(t.spendingCondition, e, _n.Standard);
    case _n.Sponsored:
      return my(t.spendingCondition, e, _n.Standard);
    default:
      throw new mu("Invalid origin auth type");
  }
}
function yI(t, e) {
  switch (t.authType) {
    case _n.Standard:
      const n = {
        ...t.spendingCondition,
        fee: hr(e, !1)
      };
      return { ...t, spendingCondition: n };
    case _n.Sponsored:
      const r = {
        ...t.sponsorSpendingCondition,
        fee: hr(e, !1)
      };
      return { ...t, sponsorSpendingCondition: r };
  }
}
function mI(t, e) {
  const n = {
    ...t.spendingCondition,
    nonce: hr(e, !1)
  };
  return {
    ...t,
    spendingCondition: n
  };
}
function wI(t, e) {
  const n = {
    ...t.sponsorSpendingCondition,
    nonce: hr(e, !1)
  };
  return {
    ...t,
    sponsorSpendingCondition: n
  };
}
function bI(t, e) {
  const n = {
    ...e,
    nonce: hr(e.nonce, !1),
    fee: hr(e.fee, !1)
  };
  return {
    ...t,
    sponsorSpendingCondition: n
  };
}
function SI(t) {
  const e = [];
  switch (e.push(t.authType), t.authType) {
    case _n.Standard:
      e.push(Pd(t.spendingCondition));
      break;
    case _n.Sponsored:
      e.push(Pd(t.spendingCondition)), e.push(Pd(t.sponsorSpendingCondition));
      break;
  }
  return On(e);
}
function xI(t) {
  const e = t.readUInt8Enum(_n, (r) => {
    throw new Rr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (e) {
    case _n.Standard:
      return n = Hd(t), s2(n);
    case _n.Sponsored:
      n = Hd(t);
      const r = Hd(t);
      return i2(n, r);
  }
}
function vI(t, e, n) {
  return typeof t == "string" && (t = a6(t)), {
    type: Kt.PostCondition,
    conditionType: pr.STX,
    principal: t,
    conditionCode: e,
    amount: hr(n, !1)
  };
}
class kI {
  constructor(e, n, r, s, o, i, c) {
    if (this.version = e, this.auth = n, "amount" in r ? this.payload = {
      ...r,
      amount: hr(r.amount, !1)
    } : this.payload = r, this.chainId = c ?? l8, this.postConditionMode = o ?? si.Deny, this.postConditions = s ?? Ep([]), i)
      this.anchorMode = p8(i);
    else
      switch (r.payloadType) {
        case _e.Coinbase:
        case _e.CoinbaseToAltRecipient:
        case _e.NakamotoCoinbase:
        case _e.PoisonMicroblock:
        case _e.TenureChange:
          this.anchorMode = Ar.OnChainOnly;
          break;
        case _e.ContractCall:
        case _e.SmartContract:
        case _e.VersionedSmartContract:
        case _e.TokenTransfer:
          this.anchorMode = Ar.Any;
          break;
      }
  }
  signBegin() {
    const e = ch(this);
    return e.auth = wy(e.auth), e.txid();
  }
  verifyBegin() {
    const e = ch(this);
    return e.auth = wy(e.auth), e.txid();
  }
  verifyOrigin() {
    return gI(this.auth, this.verifyBegin());
  }
  signNextOrigin(e, n) {
    if (this.auth.spendingCondition === void 0)
      throw new Error('"auth.spendingCondition" is undefined');
    if (this.auth.authType === void 0)
      throw new Error('"auth.authType" is undefined');
    return this.signAndAppend(this.auth.spendingCondition, e, _n.Standard, n);
  }
  signNextSponsor(e, n) {
    if (this.auth.authType === _n.Sponsored)
      return this.signAndAppend(this.auth.sponsorSpendingCondition, e, _n.Sponsored, n);
    throw new Error('"auth.sponsorSpendingCondition" is undefined');
  }
  appendPubkey(e) {
    const n = this.auth.spendingCondition;
    if (n && !Hc(n)) {
      const r = Qa(e);
      n.fields.push(Aa(r ? En.Compressed : En.Uncompressed, e));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(e, n, r, s) {
    const { nextSig: o, nextSigHash: i } = dI(n, r, e.fee, e.nonce, s);
    return Hc(e) ? e.signature = o : e.fields.push(Aa(s.data.byteLength === E1 ? En.Compressed : En.Uncompressed, o)), i;
  }
  txid() {
    const e = this.serialize();
    return Ip(e);
  }
  setSponsor(e) {
    if (this.auth.authType != _n.Sponsored)
      throw new mu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = bI(this.auth, e);
  }
  setFee(e) {
    this.auth = yI(this.auth, e);
  }
  setNonce(e) {
    this.auth = mI(this.auth, e);
  }
  setSponsorNonce(e) {
    if (this.auth.authType != _n.Sponsored)
      throw new mu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = wI(this.auth, e);
  }
  serialize() {
    if (this.version === void 0)
      throw new wi('"version" is undefined');
    if (this.chainId === void 0)
      throw new wi('"chainId" is undefined');
    if (this.auth === void 0)
      throw new wi('"auth" is undefined');
    if (this.anchorMode === void 0)
      throw new wi('"anchorMode" is undefined');
    if (this.payload === void 0)
      throw new wi('"payload" is undefined');
    const e = [];
    e.push(this.version);
    const n = new Uint8Array(4);
    return Fi(n, this.chainId, 0), e.push(n), e.push(SI(this.auth)), e.push(this.anchorMode), e.push(this.postConditionMode), e.push($p(this.postConditions)), e.push(G1(this.payload)), On(e);
  }
}
function bi(t) {
  let e;
  typeof t == "string" ? t.slice(0, 2).toLowerCase() === "0x" ? e = new Ac(Sn(t.slice(2))) : e = new Ac(Sn(t)) : t instanceof Uint8Array ? e = new Ac(t) : e = t;
  const n = e.readUInt8Enum(pu, (d) => {
    throw new Error(`Could not parse ${d} as TransactionVersion`);
  }), r = e.readUInt32BE(), s = xI(e), o = e.readUInt8Enum(Ar, (d) => {
    throw new Error(`Could not parse ${d} as AnchorMode`);
  }), i = e.readUInt8Enum(si, (d) => {
    throw new Error(`Could not parse ${d} as PostConditionMode`);
  }), c = q1(e, Kt.PostCondition), a = N6(e);
  return new kI(n, s, a, c, i, o, r);
}
function AI(t, e, n) {
  return vI(_1(t), e, n);
}
const EI = f6, Ec = Yn, $I = vp;
const a2 = (t) => {
  let e = "";
  for (const n of t)
    e += n.toString(16).padStart(2, "0");
  return e;
}, II = /* @__PURE__ */ new Set([4001, -31001]), LI = [
  "XverseProviders.BitcoinProvider",
  "xverseProviders.BitcoinProvider",
  "BitcoinProvider"
], CI = ["result", "data", "payload", "response", "params"], by = [
  "txRaw",
  "txHex",
  "rawTx",
  "rawTransaction",
  "transaction",
  "signedTransaction",
  "hex",
  "serializedTx"
], td = (t) => typeof t == "string" && t.toLowerCase().includes("xverse"), Zi = () => {
  if (!(typeof window > "u")) {
    try {
      const t = window.top;
      if (t && t !== window.self && t.location.origin === window.location.origin)
        return t;
    } catch {
    }
    return window;
  }
}, ts = (t, e) => {
  if (!(!t || !e))
    return e.split(".").reduce((n, r) => n == null ? void 0 : n[r], t);
}, TI = (t, e) => t.id === e.id || !!(t.name && e.name && t.name.toLowerCase() === e.name.toLowerCase()), c2 = (t) => {
  if (!t)
    return [];
  const e = t, n = [
    ...e.btc_providers ?? [],
    ...e.webbtc_providers ?? [],
    ...e.webbtc_stx_providers ?? []
  ];
  return n.filter(
    (r, s) => !!(r != null && r.id) && n.findIndex((o) => TI(o, r)) === s
  );
}, l2 = (t) => t ? c2(Zi()).some(
  (e) => {
    var n;
    return e.id === t && (td(e.id) || ((n = e.name) == null ? void 0 : n.toLowerCase().includes("xverse")));
  }
) : !1, u2 = () => {
  if (typeof window > "u")
    return;
  const t = Zi(), e = c2(t).filter(
    (n) => {
      var r;
      return td(n.id) || ((r = n.name) == null ? void 0 : r.toLowerCase().includes("xverse"));
    }
  );
  for (const n of e) {
    const r = ts(t, n.id);
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
  for (const n of LI) {
    const r = ts(t, n) ?? (t === window ? void 0 : ts(window, n));
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
}, NI = (t) => {
  if (typeof window > "u" || !t)
    return;
  const e = Zi(), n = ts(e, t) ?? (e === window ? void 0 : ts(window, t)) ?? Fu(t);
  if (n)
    return n;
  if (td(t) || l2(t))
    return u2();
}, Zs = (t, e) => {
  try {
    t == null || t(e);
  } catch {
  }
}, BI = ["blockstack-session", "blockstack"], MI = () => {
  if (!(typeof window > "u" || !window.localStorage))
    for (const t of BI) {
      let e = null;
      try {
        e = window.localStorage.getItem(t);
      } catch {
        continue;
      }
      if (!e)
        continue;
      let n = !1;
      try {
        const r = JSON.parse(e);
        n = typeof (r == null ? void 0 : r.version) == "string" && r.version.length > 0;
      } catch {
        n = !1;
      }
      if (!n)
        try {
          window.localStorage.removeItem(t);
        } catch {
        }
    }
};
MI();
const ed = (t) => t.startsWith("0x") || t.startsWith("0X") ? t.slice(2) : t, Or = (t) => {
  if (typeof t != "string")
    return null;
  const e = t.trim();
  return e.length > 0 ? e : null;
}, _I = (t) => {
  const e = Or(t);
  if (!e)
    return null;
  const n = ed(e);
  return !/^[0-9a-f]+$/i.test(n) || n.length !== 64 ? null : e.startsWith("0x") || e.startsWith("0X") ? e : `0x${n}`;
}, PI = (t) => {
  const e = Or(t);
  if (!e)
    return null;
  const n = ed(e);
  return n.length < 128 || n.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(n) ? null : n;
}, wu = (t, e = "mainnet") => {
  if (typeof t == "string") {
    const n = t.toLowerCase();
    if (n.includes("testnet") || n === "test")
      return "testnet";
    if (n.includes("mainnet") || n === "main")
      return "mainnet";
  }
  if (t && typeof t == "object") {
    const n = t;
    if (typeof n.network == "string")
      return wu(n.network, e);
    const r = typeof n.coreApiUrl == "string" && n.coreApiUrl || typeof n.url == "string" && n.url || "";
    if (r)
      return wu(r, e);
  }
  return e;
}, yo = (t) => {
  if (typeof t > "u" || t === null)
    return;
  if (typeof t == "bigint")
    return t.toString(10);
  if (typeof t == "number")
    return Number.isFinite(t) ? String(t) : void 0;
  const e = String(t).trim();
  return e.length > 0 ? e : void 0;
}, HI = (t) => typeof t == "string" ? ed(t) : a2(Bn(t)), UI = (t) => typeof t == "string" ? ed(t) : a2(W1(t)), OI = (t) => t === si.Allow ? "allow" : "deny", Uc = (t, e = 0) => {
  if (e > 8)
    return null;
  if (typeof t == "string") {
    const s = t.trim();
    return Ia(s) ? s : null;
  }
  if (!t)
    return null;
  if (Array.isArray(t)) {
    for (const s of t) {
      const o = Uc(s, e + 1);
      if (o)
        return o;
    }
    return null;
  }
  if (typeof t != "object")
    return null;
  const n = t, r = [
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
    const o = Uc(n[s], e + 1);
    if (o)
      return o;
  }
  return typeof n.mainnet == "string" && Ia(n.mainnet) ? n.mainnet.trim() : typeof n.testnet == "string" && Ia(n.testnet) ? n.testnet.trim() : null;
}, lh = (t) => {
  const e = t && typeof t == "object" && "code" in t ? t.code : void 0, r = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return e === -32601 || r.includes("method not found") || r.includes("not supported") || r.includes("unsupported") || r.includes("not available") || r.includes("not implemented") || r.includes("request function is not implemented");
}, Cp = (t) => {
  if (t && typeof t == "object") {
    const r = "code" in t ? t.code : void 0;
    if (typeof r == "number" && II.has(r))
      return !0;
  }
  const n = (t instanceof Error ? t.message : String(t ?? "")).trim().toLowerCase();
  return /\buser (?:cancelled|canceled|rejected|denied|closed)\b/.test(n) || /\b(?:cancelled|canceled|rejected|denied) by (?:the )?user\b/.test(n) || /\b(?:wallet )?request (?:cancelled|canceled|rejected|denied)\b/.test(n) || n === "cancelled" || n === "canceled";
}, Ri = (t) => {
  if (t instanceof Error)
    return t;
  const e = t && typeof t == "object" ? t : {}, n = e.error && typeof e.error == "object" ? e.error : null, r = Or(n == null ? void 0 : n.message) ?? Or(e.message) ?? Or(e.error) ?? Or(t) ?? "Wallet provider request failed.", s = new Error(r);
  return s.code = (n == null ? void 0 : n.code) ?? e.code, s.data = (n == null ? void 0 : n.data) ?? e.data, s;
}, Xa = (t) => {
  if (t && typeof t == "object") {
    const e = t;
    if (e.error)
      throw Ri(e);
    if (e.status === "error")
      throw Ri(e.result ?? e);
  }
  return t;
}, uh = async (t, e, n) => {
  if (typeof t.request != "function")
    throw new Error(`Wallet provider does not support request("${e}").`);
  try {
    const r = await t.request(e, n);
    return Xa(r);
  } catch (r) {
    throw Ri(r);
  }
}, Tp = () => u2(), Np = () => {
  if (typeof window > "u")
    return;
  const t = Zi();
  for (const e of ["XverseProviders.StacksProvider", "xverseProviders.StacksProvider"]) {
    const n = ts(t, e) ?? (t === window ? void 0 : ts(window, e));
    if (n)
      return n;
  }
}, Sy = () => {
  if (typeof window > "u")
    return;
  const t = Np();
  if (typeof (t == null ? void 0 : t.transactionRequest) == "function")
    return t;
  const e = Zi();
  for (const n of ["StacksProvider", "BlockstackProvider"]) {
    const r = ts(e, n) ?? (e === window ? void 0 : ts(window, n));
    if (typeof (r == null ? void 0 : r.transactionRequest) == "function")
      return r;
  }
}, La = (t) => {
  var r, s;
  const e = ns();
  if (td(e) || l2(e))
    return !0;
  if (typeof window > "u")
    return !1;
  const n = Zi() ?? window;
  return t === ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) || t === ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) || t === Tp();
}, Ud = (t) => {
  const e = PI(t);
  if (!e)
    return null;
  try {
    const n = bi(e).txid();
    return n.startsWith("0x") ? n : `0x${n}`;
  } catch {
    return null;
  }
}, bu = (t, e = 0) => {
  if (e > 6 || typeof t > "u" || t === null)
    return null;
  const n = Ud(t), r = _I(t) ?? n;
  if (r)
    return {
      txId: r,
      txid: r,
      txRaw: n ? Or(t) ?? void 0 : void 0
    };
  if (Array.isArray(t)) {
    for (const c of t) {
      const a = bu(c, e + 1);
      if (a)
        return a;
    }
    return null;
  }
  if (typeof t != "object")
    return null;
  const s = t;
  let o = null;
  for (const c of by)
    if (Ud(s[c])) {
      o = Or(s[c]);
      break;
    }
  const i = Or(s.txId) || Or(s.txid) || Or(s.transactionId);
  if (i)
    return {
      ...s,
      txId: i,
      txid: i,
      txRaw: o ?? Or(s.txRaw) ?? void 0
    };
  for (const c of by) {
    const a = Ud(s[c]);
    if (a)
      return {
        ...s,
        txId: a,
        txid: a,
        txRaw: Or(s[c]) ?? void 0
      };
  }
  for (const c of CI) {
    const a = s[c], d = bu(a, e + 1);
    if (d)
      return {
        ...s,
        ...a && typeof a == "object" ? a : {},
        ...d,
        txId: d.txId,
        txid: d.txid ?? d.txId
      };
  }
  return null;
}, $c = (t) => {
  const e = bu(t);
  if (e)
    return e;
  throw new Error("Wallet response did not include a transaction id.");
}, DI = (t) => {
  const e = bu(t);
  return e || (t && typeof t == "object" ? t : { result: t });
}, FI = (t) => ({
  ...t,
  fee: yo(t.fee),
  nonce: yo(t.nonce),
  sponsored: t.sponsored === !0
}), jI = (t) => ({
  ...t,
  fee: yo(t.fee),
  nonce: yo(t.nonce),
  sponsored: t.sponsored === !0
}), d2 = (t) => {
  const e = t.postConditions && t.postConditions.length > 0 ? t.postConditions.map((n) => UI(n)) : void 0;
  return {
    contract: `${t.contractAddress}.${t.contractName}`,
    functionName: t.functionName,
    functionArgs: t.functionArgs.map((n) => HI(n)),
    network: wu(t.network),
    address: t.stxAddress,
    fee: yo(t.fee),
    nonce: yo(t.nonce),
    sponsored: t.sponsored ?? !1,
    postConditionMode: OI(t.postConditionMode),
    postConditions: e
  };
}, RI = (t) => {
  const e = d2(t);
  return {
    contract: e.contract,
    functionName: e.functionName,
    functionArgs: e.functionArgs,
    // Older Xverse builds validate with a schema that only reads `arguments`
    // and silently drop `functionArgs`; send both spellings.
    arguments: e.functionArgs,
    postConditionMode: e.postConditionMode,
    postConditions: e.postConditions
  };
}, xy = (t) => ({
  recipient: t.recipient,
  amount: yo(t.amount) ?? "0",
  memo: t.memo,
  network: wu(t.network),
  address: t.stxAddress,
  fee: yo(t.fee),
  nonce: yo(t.nonce),
  sponsored: t.sponsored ?? !1
}), f2 = "WALLET_ADDRESS_MISMATCH";
let vy = 9e4;
const zI = 45e3;
let Ic = null;
const dh = (t) => {
  t && (Ic = { address: t, at: Date.now() });
}, VI = () => {
  Ic = null;
}, GI = () => Ic && Date.now() - Ic.at <= zI ? Ic.address : null, XI = (t) => {
  const e = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return e.includes("network mismatch") || e.includes("mismatch") && e.includes("network");
}, KI = async (t) => {
  VI();
  try {
    await t.request("wallet_disconnect");
  } catch {
  }
  const e = Xa(await t.request("wallet_connect")), n = Uc(e);
  return dh(n), n;
}, h2 = async (t, e, n, r) => {
  try {
    return Xa(await t.request(e, n));
  } catch (s) {
    const o = Ri(s);
    if (!XI(o))
      throw o;
    console.info("[wallet:xverse-preflight]", {
      stage: "NETWORK_MISMATCH_RECOVERY",
      method: e,
      message: o.message
    });
    let i = null;
    try {
      i = await KI(t);
    } catch (c) {
      throw console.info("[wallet:xverse-preflight]", {
        stage: "RECOVERY_RECONNECT_FAILED",
        message: c instanceof Error ? c.message : String(c)
      }), o;
    }
    if (!i || r && i !== r)
      throw Object.assign(
        new Error(
          i ? `Xverse reconnected as ${i}, not the expected ${r}. Switch back to that account and retry.` : o.message
        ),
        { code: i ? f2 : void 0 }
      );
    console.info("[wallet:xverse-preflight]", { stage: "RECOVERY_RETRY", method: e, address: i });
    try {
      return Xa(await t.request(e, n));
    } catch (c) {
      throw Ri(c);
    }
  }
};
let ky = 3e4;
const YI = (t, e) => {
  let n;
  const r = new Promise((s, o) => {
    n = setTimeout(() => {
      o(
        Object.assign(
          new Error(`Xverse did not answer ${e} within ${ky / 1e3}s.`),
          { code: "XVERSE_ACCOUNT_READ_TIMEOUT" }
        )
      );
    }, ky);
  });
  return Promise.race([t, r]).finally(() => {
    n && clearTimeout(n);
  });
}, p2 = async (t, e, n) => {
  const r = (a, d) => {
    if (e && a !== e)
      throw Object.assign(
        new Error(
          `Xverse active account ${a} (via ${d}) does not match the connected address ${e}. Disconnect and reconnect the wallet, or switch back to the connected account.`
        ),
        { code: f2 }
      );
    return a;
  }, s = GI();
  if (s)
    return Zs(n, "account-cached"), console.info("[wallet:xverse-preflight]", { stage: "CACHED_SESSION", address: s }), r(s, "cached-session");
  let o = null;
  Zs(n, "account-read");
  try {
    const a = Xa(
      await YI(t.request("wallet_getAccount"), "wallet_getAccount")
    );
    o = Uc(a), console.info("[wallet:xverse-preflight]", {
      stage: o ? "READ_OK" : "READ_EMPTY",
      method: "wallet_getAccount",
      address: o
    });
  } catch (a) {
    if (Cp(a))
      throw Ri(a);
    Zs(n, "account-read-failed"), console.info("[wallet:xverse-preflight]", {
      stage: "READ_FAILED",
      method: "wallet_getAccount",
      message: a instanceof Error ? a.message : String(a)
    });
  }
  if (o)
    return dh(o), r(o, "wallet_getAccount");
  let i;
  Zs(n, "account-reconnect");
  try {
    i = Xa(await t.request("wallet_connect"));
  } catch (a) {
    throw console.info("[wallet:xverse-preflight]", {
      stage: "WALLET_CONNECT_FAILED",
      message: a instanceof Error ? a.message : String(a)
    }), Ri(a);
  }
  const c = Uc(i);
  if (console.info("[wallet:xverse-preflight]", { stage: "WALLET_CONNECT_OK", address: c }), !c)
    throw Object.assign(new Error("Xverse did not return a Stacks account from wallet_connect."), {
      code: "WALLET_ACCOUNT_UNAVAILABLE"
    });
  return dh(c), r(c, "wallet_connect");
}, qI = async (t, e) => {
  if (!La(t)) {
    Zs(e.onProgress, "signing-request");
    const a = await uh(
      t,
      "stx_callContract",
      d2(e)
    );
    return $c(a);
  }
  const n = Tp();
  if (!n)
    throw Object.assign(new Error("Xverse modern request provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  let r = "account-preflight", s;
  const o = async () => {
    var h;
    s = await p2(n, e.stxAddress, e.onProgress), r = "stx_callContract", Zs(e.onProgress, "signing-request");
    const a = RI(e);
    console.info("[wallet:contract-call]", {
      stage: "XVERSE_SIGNING_REQUEST",
      providerId: ns(),
      contract: a.contract,
      functionName: a.functionName,
      functionArgCount: a.functionArgs.length,
      postConditionMode: a.postConditionMode,
      postConditionCount: ((h = a.postConditions) == null ? void 0 : h.length) ?? 0,
      expectedAddress: e.stxAddress,
      activeAddress: s
    });
    const d = await h2(
      n,
      "stx_callContract",
      a,
      e.stxAddress ?? s
    );
    return $c(d);
  };
  let i;
  const c = new Promise((a, d) => {
    i = setTimeout(() => {
      d(
        Object.assign(
          new Error(
            `Xverse did not answer the ${r} request within ${Math.round(
              vy / 1e3
            )}s (provider=${ns() ?? "unknown"}, expected=${e.stxAddress ?? "none"}, active=${s ?? "unknown"}, call=${e.contractAddress}.${e.contractName}::${e.functionName}). If Xverse showed an error toast, note its exact text; if you approved a transaction, it may still broadcast.`
          ),
          { code: "XVERSE_SIGNING_TIMEOUT", stage: r }
        )
      );
    }, vy);
  });
  try {
    return await Promise.race([o(), c]);
  } finally {
    i && clearTimeout(i);
  }
}, WI = async (t, e) => {
  if (!La(t)) {
    const o = await uh(
      t,
      "stx_transferStx",
      xy(e)
    );
    return $c(o);
  }
  const n = Np();
  if (typeof (n == null ? void 0 : n.request) == "function") {
    const o = await uh(
      n,
      "stx_transferStx",
      xy(e)
    );
    return $c(o);
  }
  const r = Tp();
  if (!r)
    throw Object.assign(new Error("Xverse payment provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  await p2(r, e.stxAddress);
  const s = await h2(
    r,
    "stx_transferStx",
    {
      recipient: e.recipient,
      amount: yo(e.amount) ?? "0",
      ...e.memo ? { memo: e.memo } : {},
      ...e.fee !== void 0 ? { fee: yo(e.fee) } : {}
    },
    e.stxAddress
  );
  return $c(s);
}, ZI = () => ns(), Bp = () => {
  var r, s;
  if (typeof window > "u")
    return;
  const t = ns(), e = t ? NI(t) : void 0;
  if (e)
    return e;
  const n = Zi() ?? window;
  return n.LeatherProvider ?? ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) ?? ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) ?? n.StacksProvider ?? n.BlockstackProvider;
}, JI = (t, e) => {
  const n = Bp(), r = FI(t);
  return Zs(t.onProgress, "provider-selected"), !n || typeof n.request != "function" ? (Zs(t.onProgress, "legacy-request"), Jg(r, e)) : void qI(n, t).then((s) => {
    var o;
    (o = t.onFinish) == null || o.call(t, s);
  }).catch((s) => {
    var o, i;
    if (lh(s) && !La(n)) {
      Jg(r, n);
      return;
    }
    if (console.error("[wallet] contract call request failed", s), Cp(s)) {
      (o = t.onCancel) == null || o.call(t);
      return;
    }
    if (t.onError) {
      t.onError(s);
      return;
    }
    (i = t.onCancel) == null || i.call(t);
  });
}, Ay = (t, e) => {
  const n = Bp(), r = jI({
    ...t,
    onFinish: (s) => {
      var o;
      (o = t.onFinish) == null || o.call(t, DI(s));
    }
  });
  if (!n || typeof n.request != "function")
    return Al(r, e);
  if (La(n) && !Np()) {
    const s = Sy();
    if (s)
      return console.info("[wallet:stx-transfer]", {
        stage: "PROVIDER_ROUTE",
        providerId: ns(),
        route: "legacy-transaction-request"
      }), Al(r, s);
  }
  return void WI(n, t).then((s) => {
    var o;
    (o = t.onFinish) == null || o.call(t, s);
  }).catch((s) => {
    var o, i;
    if (lh(s) && La(n)) {
      const c = Sy();
      if (c) {
        console.info("[wallet:stx-transfer]", {
          stage: "PROVIDER_ROUTE_RECOVERY",
          providerId: ns(),
          route: "legacy-transaction-request"
        }), Al(r, c);
        return;
      }
    }
    if (lh(s) && !La(n)) {
      Al(r, n);
      return;
    }
    if (console.error("[wallet] STX transfer request failed", s), Cp(s)) {
      (o = t.onCancel) == null || o.call(t);
      return;
    }
    if (t.onError) {
      t.onError(s);
      return;
    }
    (i = t.onCancel) == null || i.call(t);
  });
}, QI = () => ({ name: "Xtrata", icon: `${typeof location < "u" && location.origin && location.origin !== "null" ? location.origin : "https://xtrata.xyz"}/favicons/xtrata-apple-touch-icon.png` }), Ey = (t) => t2(t).replace(/^0x/, ""), $y = "This wallet cannot sign messages. Try Xverse or Leather.", Iy = (t) => typeof (t == null ? void 0 : t.request) == "function", Ly = (t) => typeof (t == null ? void 0 : t.structuredDataSignatureRequest) == "function", tL = (t) => {
  const e = t && typeof t == "object" ? t.code : void 0, n = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return e === -32601 || n.includes("method not found") || n.includes("not supported") || n.includes("unsupported") || n.includes("not implemented") || n.includes("not available");
}, eL = (t) => {
  const e = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return /legacy (method|api|bridge)/.test(e) || e.includes("no longer supported") || e.includes("request() rpc") || e.includes("upgrade to the");
};
async function nL(t, e) {
  const n = await t.request("stx_signStructuredMessage", {
    message: Ey(e.message),
    domain: Ey(e.domain)
  });
  if (n != null && n.error)
    throw Object.assign(new Error(n.error.message || "The wallet rejected the signing request."), {
      code: n.error.code
    });
  const r = (n == null ? void 0 : n.result) ?? n;
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function rL(t, e) {
  const n = await V5({
    domain: e.domain,
    message: e.message,
    network: Yu(e.network),
    stxAddress: e.stxAddress,
    appDetails: e.appDetails ?? QI()
  }), r = await t.structuredDataSignatureRequest(n);
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function Od(t) {
  var s, o;
  const e = ZI() || "", n = /xverse/i.test(e);
  let r = Bp();
  if (n && !Ly(r)) {
    const i = window;
    r = ((s = i.XverseProviders) == null ? void 0 : s.StacksProvider) ?? ((o = i.xverseProviders) == null ? void 0 : o.StacksProvider);
  }
  if (Ly(r))
    try {
      return await rL(r, t);
    } catch (i) {
      if (n || !Iy(r) || !eL(i)) throw i;
    }
  if (!n && Iy(r))
    try {
      return await nL(r, t);
    } catch (i) {
      throw tL(i) ? new Error($y) : i;
    }
  throw new Error($y);
}
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function oL(t) {
  return t instanceof Uint8Array || ArrayBuffer.isView(t) && t.constructor.name === "Uint8Array";
}
function nd(t, ...e) {
  if (!oL(t))
    throw new Error("Uint8Array expected");
  if (e.length > 0 && !e.includes(t.length))
    throw new Error("Uint8Array expected of length " + e + ", got length=" + t.length);
}
function Cy(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function sL(t, e) {
  nd(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error("digestInto() expects output buffer of length at least " + n);
}
function fh(...t) {
  for (let e = 0; e < t.length; e++)
    t[e].fill(0);
}
function Dd(t) {
  return new DataView(t.buffer, t.byteOffset, t.byteLength);
}
function Co(t, e) {
  return t << 32 - e | t >>> e;
}
const iL = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", aL = /* @__PURE__ */ Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function g2(t) {
  if (nd(t), iL)
    return t.toHex();
  let e = "";
  for (let n = 0; n < t.length; n++)
    e += aL[t[n]];
  return e;
}
function cL(t) {
  if (typeof t != "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(t));
}
function y2(t) {
  return typeof t == "string" && (t = cL(t)), nd(t), t;
}
class lL {
}
function uL(t) {
  const e = (r) => t().update(y2(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function dL(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
function fL(t, e, n) {
  return t & e ^ ~t & n;
}
function hL(t, e, n) {
  return t & e ^ t & n ^ e & n;
}
class pL extends lL {
  constructor(e, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(e), this.view = Dd(this.buffer);
  }
  update(e) {
    Cy(this), e = y2(e), nd(e);
    const { view: n, buffer: r, blockLen: s } = this, o = e.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = Dd(e);
        for (; s <= o - i; i += s)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    Cy(this), sL(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, fh(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    dL(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = Dd(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, h[u], o);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: c } = this;
    return e.destroyed = i, e.finished = o, e.length = s, e.pos = c, s % n && e.buffer.set(r), e;
  }
  clone() {
    return this._cloneInto();
  }
}
const Vs = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), gL = /* @__PURE__ */ Uint32Array.from([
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
]), Gs = /* @__PURE__ */ new Uint32Array(64);
class yL extends pL {
  constructor(e = 32) {
    super(64, e, 8, !1), this.A = Vs[0] | 0, this.B = Vs[1] | 0, this.C = Vs[2] | 0, this.D = Vs[3] | 0, this.E = Vs[4] | 0, this.F = Vs[5] | 0, this.G = Vs[6] | 0, this.H = Vs[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: s, E: o, F: i, G: c, H: a } = this;
    return [e, n, r, s, o, i, c, a];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = c | 0, this.H = a | 0;
  }
  process(e, n) {
    for (let u = 0; u < 16; u++, n += 4)
      Gs[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = Gs[u - 15], w = Gs[u - 2], v = Co(g, 7) ^ Co(g, 18) ^ g >>> 3, y = Co(w, 17) ^ Co(w, 19) ^ w >>> 10;
      Gs[u] = y + Gs[u - 7] + v + Gs[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const g = Co(c, 6) ^ Co(c, 11) ^ Co(c, 25), w = h + g + fL(c, a, d) + gL[u] + Gs[u] | 0, y = (Co(r, 2) ^ Co(r, 13) ^ Co(r, 22)) + hL(r, s, o) | 0;
      h = d, d = a, a = c, c = i + w | 0, i = o, o = s, s = r, r = w + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, a, d, h);
  }
  roundClean() {
    fh(Gs);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), fh(this.buffer);
  }
}
const mL = /* @__PURE__ */ uL(() => new yL()), m2 = mL, wL = "xtrata.xyz/radio/listening-wallet", bL = "Link a temporary listening wallet for pay-per-play; no spending permission", Er = (t) => typeof t == "string" && /^SP[0-9A-HJKMNP-TV-Z]{20,41}$/.test(t) && Ia(t), SL = (t) => ({
  domain: Ir({ name: We(wL), version: We("1"), "chain-id": Yn(1) }),
  message: Ir({
    purpose: We(bL),
    main: We(t.main),
    listening: We(t.listening),
    issued: Yn(t.issued)
  })
}), Ty = 1000000n, Jo = 1000000n, Su = 50n, kn = 3000n, ro = 300n, fc = 3000n, xL = 50000n, vL = 300n, kL = 200n, rd = 15000n, Vn = (t) => t + Su;
function lo(t) {
  const e = t < 0n ? "-" : "", n = t < 0n ? -t : t;
  return `${e}${n / Ty}.${(n % Ty).toString().padStart(6, "0")}`;
}
function Fd(t, e = ro) {
  return t <= kn ? 0 : Number((t - kn) / Vn(e));
}
function jd(t, e = 0n) {
  const n = Jo - t - e;
  return n > 0n ? n : 0n;
}
function AL(t, e = ro) {
  return t > Jo ? "over" : t < kn + Vn(e) ? "empty" : t < xL ? "low" : "ok";
}
const w2 = 10000n, Mp = 1000000n, xu = 3000n, EL = (t, e) => `${t}#gift=${e}`, $L = 100, hc = (t, e = ro) => t <= kn ? 0 : Number((t - kn) / Vn(e)), Ny = (t) => typeof t == "string" && /^[A-Za-z0-9_-]{22}$/.test(t), _p = "xtrata.xyz/radio/gifts", By = 40, IL = "Create an Xtrata radio gift player", Kl = (t) => typeof t == "string" && /^[0-9a-f]{16}$/.test(t), LL = /^[^\u0000-\u001f\u007f<>]+$/u;
function My(t, e, n) {
  return typeof t != "string" ? !1 : t.length ? t.length <= e && t === t.trim() && LL.test(t) : !n;
}
function b2(t) {
  if (!t || typeof t != "object") throw new Error("A player needs a definition.");
  if (!My(t.title, 60, !0)) throw new Error("Title: 1 to 60 plain characters.");
  if (!My(t.subtitle ?? "", 80, !1)) throw new Error("Subtitle: up to 80 plain characters.");
  if (!Array.isArray(t.tracks) || t.tracks.length < 1 || t.tracks.length > By) throw new Error(`A player holds 1 to ${By} songs.`);
  const e = /* @__PURE__ */ new Set();
  for (const s of t.tracks) {
    if (!Number.isSafeInteger(s) || s < 1) throw new Error("Songs are catalogue token numbers.");
    if (e.has(s)) throw new Error("A song appears twice in the list.");
    e.add(s);
  }
  if (t.cover !== null && t.cover !== void 0 && (!Number.isSafeInteger(t.cover) || t.cover < 1)) throw new Error("Cover is a catalogue token number.");
  const n = t.explicit ?? [];
  if (!Array.isArray(n)) throw new Error("Explicit songs: a list of song numbers from the album.");
  for (const s of n) if (!e.has(s)) throw new Error("An explicit song must be one of the album’s songs.");
  const r = [...new Set(n)].sort((s, o) => s - o);
  return { title: t.title, subtitle: t.subtitle ?? "", tracks: [...t.tracks], cover: t.cover ?? null, ...r.length ? { explicit: r } : {} };
}
const S2 = (t) => {
  const e = [...new Set(t.explicit ?? [])].sort((n, r) => n - r);
  return g2(m2(new TextEncoder().encode(JSON.stringify({ title: t.title, subtitle: t.subtitle ?? "", tracks: t.tracks, cover: t.cover ?? null, ...e.length ? { explicit: e } : {} }))));
}, CL = (t) => ({
  domain: Ir({ name: We(_p), version: We("1"), "chain-id": Yn(1) }),
  message: Ir({
    purpose: We(IL),
    admin: We(t.admin),
    player: We(t.hash),
    issued: Yn(t.issued)
  })
}), $r = (t) => t.tracks.filter((e) => !e.hidden), TL = (t) => t.tracks.find((e) => e.hidden) ?? null, Rd = [300, 500, 1e3], x2 = "xtrata.xyz/music/release", NL = "Release music on Xtrata Music; no spending permission", BL = (t) => ({
  domain: Ir({ name: We(x2), version: We("1"), "chain-id": Yn(1) }),
  message: Ir({ purpose: We(NL), artist: We(t.artist), release: We(t.hash), issued: Yn(t.issued) })
}), ML = "Set the price of my release on Xtrata Music; no spending permission", v2 = 100000n, k2 = 1000000000n, _L = (t) => t === 0n || t >= v2 && t <= k2, PL = (t) => ({
  domain: Ir({ name: We(x2), version: We("1"), "chain-id": Yn(1) }),
  message: Ir({ purpose: We(ML), artist: We(t.artist), release: We(t.release), price: Yn(BigInt(t.price)), issued: Yn(t.issued) })
});
function HL(t) {
  const e = (n, r, s) => Ir({ to: H1(n), ustx: Yn(BigInt(r)), memo: vp(new TextEncoder().encode(s)) });
  return [R1([e(t.artist, t.artistAmount, t.memo), e(t.playsTo, t.plays, t.playsMemo)])];
}
const Wo = (t) => {
  const e = BigInt(t), n = e / 1000000n, r = (e % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return r ? `${n}.${r}` : `${n}`;
}, UL = (t) => {
  const e = /^\s*(\d{1,6})(?:\.(\d{1,6}))?\s*$/.exec(t);
  return e ? BigInt(e[1]) * 1000000n + BigInt((e[2] ?? "").padEnd(6, "0") || "0") : null;
}, OL = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X", DL = "b81f1a0e1de406102e739f78d200041a270f498edab1bb3320aec54f33cbbbe1", FL = ["xtrata-v1-1-1", "xtrata-v2-1-0", "xtrata-v3-2-3"];
function jL(t) {
  var n, r, s, o;
  const e = (t == null ? void 0 : t.success) === !0 ? (n = t.value) == null ? void 0 : n.value : null;
  return !e || ((r = e.version) == null ? void 0 : r.value) !== "1" || ((s = e["holder-payment"]) == null ? void 0 : s.value) !== "50" || ((o = e["receipt-bytes"]) == null ? void 0 : o.value) !== "16" || FL.some((i, c) => {
    var a;
    return ((a = e["core-" + (c + 1)]) == null ? void 0 : a.value) !== OL + "." + i;
  }) ? ["Deployed paid-play configuration does not match the release."] : [];
}
const A2 = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-plays-v1-0", zd = 3, RL = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-likes-v1-0", zL = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-music-awards-v1-0", _y = 1, [hh, E2] = A2.split("."), Jr = (t) => Array.from(t, (e) => e.toString(16).padStart(2, "0")).join("");
function ph(t) {
  if (!/^(?:[a-f0-9]{2})+$/i.test(t)) throw Error("Invalid encoded data.");
  return Uint8Array.from(t.match(/../g), (e) => parseInt(e, 16));
}
async function VL(t) {
  return Jr(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t))));
}
async function ei(t, e = {}) {
  const n = await fetch("/hiro/mainnet" + t, { ...e, cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (!n.ok) throw Error(`Blockchain service HTTP ${n.status}; no automatic retry payment was made.`);
  return n.json();
}
async function $2(t, e = []) {
  const n = await ei(`/v2/contracts/call-read/${hh}/${E2}/${t}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sender: hh, arguments: e.map((r) => "0x" + Jr(Bn(r))) }) });
  if (!n.okay || !n.result) throw Error("Contract read unavailable.");
  return Fr(no(n.result));
}
async function GL() {
  const t = await ei(`/v2/contracts/source/${hh}/${E2}?proof=0`);
  if (typeof t.source != "string" || await VL(t.source) !== DL) throw Error("Deployed source does not match the tested helper.");
  if (jL(await $2("get-config")).length) throw Error("Paid-play contract configuration mismatch.");
}
function I2(t) {
  return t.startsWith("SP") && Ia(t) && !t.includes(".");
}
async function XL(t) {
  var r;
  if (!I2(t)) throw Error("Invalid mainnet wallet address.");
  const e = await ei(`/v2/accounts/${t}?proof=0`);
  if (!/^0x[0-9a-f]+$/i.test(e.balance) || !Number.isSafeInteger(e.nonce) || e.nonce < 0) throw Error("Malformed account data.");
  const n = await ei(`/extended/v1/address/${t}/nonces`);
  if (!Number.isSafeInteger(n.possible_next_nonce) || n.possible_next_nonce !== e.nonce || (r = n.detected_missing_nonces) != null && r.length || n.last_mempool_tx_nonce !== null && n.last_mempool_tx_nonce !== void 0 && n.last_mempool_tx_nonce >= e.nonce) throw Error("This wallet has an unresolved transaction or nonce gap. Reconcile first.");
  return { balance: BigInt(e.balance), nonce: BigInt(e.nonce) };
}
async function KL(t) {
  const e = await ei(`/v2/accounts/${t}?proof=0`);
  return BigInt(e.balance);
}
async function YL(t, e) {
  var s, o;
  const n = await $2("get-owner", [Ec(t), Ec(e)]), r = (n == null ? void 0 : n.success) === !0 ? (o = (s = n.value) == null ? void 0 : s.value) == null ? void 0 : o.value : null;
  if (typeof r != "string" || !I2(r)) throw Error("Master missing or held by an unsupported escrow contract.");
  return r;
}
async function qL(t, e) {
  let n;
  try {
    n = await fetch("/hiro/mainnet/v2/transactions", { method: "POST", headers: { "content-type": "application/octet-stream" }, body: ph(t), signal: AbortSignal.timeout(15e3) });
  } catch {
    throw Error("Submission outcome unknown. Reconcile the saved transaction before doing anything else.");
  }
  const r = await n.json();
  if (n.status === 400 && (r == null ? void 0 : r.reason) === "FeeTooLow") {
    const s = new Error("Node rejected the fee as too low. No automatic increase. Preview a new test with another fee.");
    throw Object.assign(s, { feeRejected: !0 }), s;
  }
  if (!n.ok || typeof r != "string" || r.replace(/^0x/, "") !== e.replace(/^0x/, "")) throw Error(`Submission unconfirmed (${n.status}). Reconcile or resend the same saved transaction; do not create a replacement.`);
  return r;
}
async function WL(t) {
  if (!/^(0x)?[0-9a-f]{64}$/i.test(t)) throw Error("Invalid transaction ID.");
  const e = await fetch(`/hiro/mainnet/extended/v1/tx/${t}?unanchored=false`, { cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (e.status === 404) return null;
  if (!e.ok) throw Error("Transaction lookup unavailable.");
  return e.json();
}
function ZL(t) {
  if (!t.raw || t.raw.length > 16384 || !t.txid) throw Error("Missing or oversized signed transaction.");
  const e = bi(ph(t.raw)), n = e.auth, r = e.payload, s = n.spendingCondition;
  if (e.version !== 0 || e.chainId !== 1 || n.authType !== 4 || s.hashMode !== 0 || ka(wc(gu.MainnetSingleSig, s.signer)) !== t.address || s.fee !== BigInt(t.fee) || s.nonce !== BigInt(t.nonce) || e.txid() !== t.txid.replace(/^0x/, "")) throw Error("Saved transaction does not match its approved terms.");
  if (e.verifyOrigin(), t.kind === "play") {
    const o = e.postConditions.values[0];
    if (r.payloadType !== 2 || ka(r.contractAddress) + "." + r.contractName.content !== A2 || r.functionName.content !== "play" || r.functionArgs.length !== 3 || Jr(Bn(r.functionArgs[0])) !== Jr(Bn(Ec(t.core))) || Jr(Bn(r.functionArgs[1])) !== Jr(Bn(Ec(t.song))) || Jr(Bn(r.functionArgs[2])) !== Jr(Bn($I(ph(t.id)))) || t.amount !== "50" || e.postConditionMode !== si.Deny || e.postConditions.values.length !== 1 || o.conditionType !== 0 || o.amount !== 50n || o.conditionCode !== Ra.Equal || o.principal.prefix !== 2 || ka(o.principal.address) !== t.address) throw Error("Saved play protection or master does not match.");
  } else if (t.kind === "like") {
    if (r.payloadType !== 2 || ka(r.contractAddress) + "." + r.contractName.content !== RL || r.functionName.content !== "set-liked" || r.functionArgs.length !== 2 || Jr(Bn(r.functionArgs[0])) !== Jr(Bn(Ec(t.song))) || typeof t.liked != "boolean" || Jr(Bn(r.functionArgs[1])) !== Jr(Bn(EI(t.liked))) || t.amount !== "0" || e.postConditionMode !== si.Deny || e.postConditions.values.length !== 0) throw Error("Saved like does not match.");
  } else if (r.payloadType !== 0 || Fr(r.recipient).value !== t.recipient || r.amount !== BigInt(t.amount)) throw Error("Saved withdrawal does not match.");
}
const L2 = 100000n, JL = (t, e) => t.blockHeight - e.blockHeight || t.txIndex - e.txIndex;
function QL(t, e) {
  const n = t.filter((s) => !s || typeof s.sender != "string" || s.sender === e || !Er(s.sender) || !/^\d+$/.test(s.amount) ? !1 : BigInt(s.amount) >= L2).sort(JL);
  if (!n.length) return { ok: !0, funder: null, distinct: 0 };
  const r = n[0];
  return { ok: !0, funder: r.sender, txId: r.txId, amount: r.amount, distinct: new Set(n.map((s) => s.sender)).size };
}
const Ll = 50;
function vu(t) {
  const e = t;
  if (!e || typeof e.total != "number" || !Number.isSafeInteger(e.total) || e.total < 0 || !Array.isArray(e.results)) return null;
  const n = [];
  for (const r of e.results) {
    if (typeof (r == null ? void 0 : r.sender) != "string" || typeof r.amount != "string" || typeof r.tx_id != "string") return null;
    const s = Number(r.block_height), o = Number(r.tx_index ?? 0);
    if (!Number.isSafeInteger(s) || !Number.isSafeInteger(o)) return null;
    n.push({ sender: r.sender, amount: r.amount, txId: r.tx_id, blockHeight: s, txIndex: o, ...typeof r.transfer_type == "string" ? { transferType: r.transfer_type } : {} });
  }
  return { total: e.total, transfers: n };
}
async function tC(t, e, n = 4) {
  if (!Er(t)) return { ok: !1 };
  try {
    const r = (i) => `/extended/v1/address/${t}/stx_inbound?limit=${Ll}&offset=${i}`, s = vu(await e(r(0)));
    if (!s || s.total > 0 && !s.transfers.length) return { ok: !1 };
    if (s.total === 0) return { ok: !0, funder: null, distinct: 0 };
    let o = Math.max(0, s.total - Ll);
    for (let i = 0; i < n; i++) {
      const c = o === 0 && s.total <= Ll ? s : vu(await e(r(o)));
      if (!c || !c.transfers.length) return { ok: !1 };
      const a = QL(c.transfers, t);
      if (a.ok && a.funder) return o > 0 ? { ...a, distinct: Math.max(a.distinct, 2) } : a;
      if (o === 0) return a;
      o = Math.max(0, o - Ll);
    }
    return { ok: !1 };
  } catch {
    return { ok: !1 };
  }
}
const Xo = 50, eC = 6, nC = 20, Py = (t, e) => t.blockHeight - e.blockHeight || t.txIndex - e.txIndex;
function Hy(t, e) {
  const n = t;
  if (!n || typeof n.total != "number" || !Number.isSafeInteger(n.total) || n.total < 0 || !Array.isArray(n.results)) return null;
  const r = [], s = [];
  for (const o of n.results) {
    const i = o && typeof o == "object" && o.tx && typeof o.tx == "object" ? o.tx : o;
    if (!i || typeof i.tx_id != "string" || typeof i.tx_type != "string") return null;
    if (s.push(i.tx_id), i.tx_type !== "token_transfer" || i.sender_address !== e || i.tx_status !== "success") continue;
    const c = i.token_transfer;
    if (!c || typeof c.recipient_address != "string" || typeof c.amount != "string" || !/^\d+$/.test(c.amount)) return null;
    const a = Number(i.block_height), d = Number(i.tx_index ?? 0);
    if (!Number.isSafeInteger(a) || !Number.isSafeInteger(d)) return null;
    r.push({ recipient: c.recipient_address, amount: BigInt(c.amount), txId: i.tx_id, blockHeight: a, txIndex: d });
  }
  return { total: n.total, sent: r, rows: s };
}
async function rC(t, e, n) {
  if (!Er(t)) return { ok: !1 };
  try {
    const r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set(), o = (a) => {
      s.add(`${a.txId}:${a.txIndex}:${a.transferType ?? ""}`), r.set(`${a.txId}:${a.txIndex}:${a.sender}:${a.amount}`, a);
    }, i = vu(await e(`/extended/v1/address/${t}/stx_inbound?limit=${Xo}&offset=0`));
    if (!i || i.total > eC * Xo) return { ok: !1 };
    i.transfers.forEach(o);
    for (let a = Xo; a < i.total; a += Xo) {
      const d = vu(await e(`/extended/v1/address/${t}/stx_inbound?limit=${Xo}&offset=${a}`));
      if (!d || !d.transfers.length) return { ok: !1 };
      d.transfers.forEach(o);
    }
    if (s.size !== i.total) return { ok: !1 };
    const c = /* @__PURE__ */ new Map();
    if (n) {
      const a = (u) => `/extended/v1/address/${t}/transactions?limit=${Xo}&offset=${u}`, d = Hy(await e(a(0)), t);
      if (!d || d.total > nC * Xo) return { ok: !1 };
      const h = new Set(d.rows);
      for (const u of d.sent) c.set(u.txId, u);
      for (let u = Xo; u < d.total; u += Xo) {
        const g = Hy(await e(a(u)), t);
        if (!g || !g.rows.length) return { ok: !1 };
        for (const w of g.rows) h.add(w);
        for (const w of g.sent) c.set(w.txId, w);
      }
      if (h.size !== d.total) return { ok: !1 };
    }
    return { ok: !0, inbound: [...r.values()], outgoing: [...c.values()] };
  } catch {
    return { ok: !1 };
  }
}
function oC(t) {
  const { self: e, balance: n, gift: r } = t;
  if (typeof n != "bigint" || n < 0n) return { ok: !1, reason: "balance" };
  const s = [...t.inbound].filter((u) => u && typeof u.sender == "string" && u.sender !== e && /^\d+$/.test(u.amount) && BigInt(u.amount) > 0n).sort(Py).map((u, g) => {
    const w = BigInt(u.amount);
    return r && u.sender === r.sender ? { sender: u.sender, left: w, kind: "gift", to: r.payer, at: g } : Er(u.sender) && w >= L2 ? { sender: u.sender, left: w, kind: "deposit", to: u.sender, at: g } : { sender: u.sender, left: w, kind: "dust", to: null, at: g };
  }), o = s.reduce((u, g) => u + g.left, 0n), i = [...t.outgoing].filter((u) => u && u.recipient !== e && Er(u.recipient) && u.amount > 0n).sort(Py), c = i.reduce((u, g) => u + g.amount, 0n), a = o - n - c;
  if (a < 0n) return { ok: !1, reason: "balance is higher than the deposits and returns account for" };
  const d = (u, g) => {
    let w = g;
    for (const v of u) {
      if (w <= 0n) break;
      const y = v.left < w ? v.left : w;
      v.left -= y, w -= y;
    }
    return w;
  };
  for (const u of i) {
    const g = d(s.filter((w) => w.to === u.recipient || !!t.chosen && u.recipient === t.chosen && w.kind === "deposit"), u.amount);
    g > 0n && d(s, g);
  }
  if (d(s, a) > 0n) return { ok: !1, reason: "more has left the wallet than was deposited" };
  if (s.reduce((u, g) => u + g.left, 0n) !== n) return { ok: !1, reason: "the ledger does not add up to the balance" };
  const h = /* @__PURE__ */ new Map();
  for (const u of s) {
    if (u.left <= 0n) continue;
    const g = `${u.kind}:${u.to ?? ""}`, w = h.get(g);
    w ? (w.amount += u.left, w.newest = Math.max(w.newest, u.at)) : h.set(g, { to: u.to, kind: u.kind, amount: u.left, newest: u.at });
  }
  return {
    ok: !0,
    parts: [...h.values()].sort((u, g) => u.newest - g.newest),
    hasTopUp: s.some((u) => u.kind === "deposit")
  };
}
function sC(t, e) {
  const n = t.filter((d) => d.kind === "deposit").sort((d, h) => d.newest - h.newest), r = t.find((d) => d.kind === "gift"), s = t.filter((d) => d.kind === "dust"), o = ((r == null ? void 0 : r.amount) ?? 0n) + s.reduce((d, h) => d + h.amount, 0n), i = [], c = [], a = o > e;
  return n.forEach((d, h) => {
    if (d.amount <= e) {
      c.push(d);
      return;
    }
    const u = h === n.length - 1 && !a;
    i.push({ to: d.to, kind: "deposit", mode: u ? "all" : "amount", send: d.amount - e });
  }), a ? i.push({ to: (r == null ? void 0 : r.to) ?? null, kind: r ? "gift" : "rest", mode: "all", send: o - e }) : (r && c.push(r), c.push(...s)), { steps: i, tooSmall: c };
}
function Uy(t) {
  const e = t.filter((n) => n.kind === "deposit" && n.to).sort((n, r) => r.newest - n.newest)[0];
  return (e == null ? void 0 : e.to) ?? null;
}
const da = 1500n, Yl = [100, 250, 500], iC = (t, e) => BigInt(t) * Vn(e), fa = ["prepared", "signed", "unknown", "pending"], aC = 30 * 6e4, ku = 6e4, ha = (t) => {
  const e = t;
  return (e == null ? void 0 : e.feeRejected) === !0 || /\(400\)/.test((e == null ? void 0 : e.message) ?? "");
}, cC = 3e3, Au = "Your album keeps playing. Likes need a little STX in your main listener wallet, which is empty right now: top it up and your likes carry on.", Vd = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (t) => t.toString(16).padStart(2, "0")).join("");
function lC(t) {
  let e = null, n = -1 / 0, r, s = null, o = null, i, c = -1 / 0, a = null, d = null, h = !1, u = !1, g = !1, w = null, v = !1, y = "", E = "", U = 0, F, k = null, $, M = [], tt, it = -1 / 0;
  const nt = /* @__PURE__ */ new Set();
  let j = null, b = !1, N = 0, K = null, P = null, ot = !1, Q = null, Yt = !1, Ot = null, rt = !1, L = !1, B = !1, wt = !1, St = !1, Dt = 0, Rt = null, Gt = Promise.resolve();
  const $t = () => BigInt((e == null ? void 0 : e.limits.playFee) ?? ro.toString()), mt = (S) => !!o && !(o.features ?? []).includes(S), Lt = (S, I) => `xtrata.ppp.v1.${S}:${I}`, ye = "xtrata.ppp.v1.as-main", X = () => {
    if (t.main()) return;
    const S = t.store.get(ye);
    return S && Er(S) ? S : void 0;
  }, A = () => t.main() ?? X(), _ = (S = o == null ? void 0 : o.address) => {
    if (!S) return [];
    try {
      const I = JSON.parse(t.store.get(Lt("entries", S)) || "[]");
      return Array.isArray(I) ? I : [];
    } catch {
      return [];
    }
  }, H = (S) => {
    const I = [S, ..._(S.address).filter((Z) => !(Z.txid === S.txid && Z.kind === S.kind))].slice(0, 200);
    t.store.set(Lt("entries", S.address), JSON.stringify(I));
  }, J = (S = o == null ? void 0 : o.address) => !!S && t.store.get(Lt("on", S)) !== "0", at = (S) => {
    o != null && o.address && t.store.set(Lt("on", o.address), S ? "1" : "0");
  }, xt = () => _().filter((S) => fa.includes(S.status)), It = () => ue() ? [...xt(), ..._(fe()).filter((S) => fa.includes(S.status))] : xt(), dt = () => et(o == null ? void 0 : o.address), et = (S) => {
    if (!S) return null;
    try {
      return JSON.parse(t.store.get(Lt("deposit", S)) || "null");
    } catch {
      return null;
    }
  }, Ft = (S, I = o == null ? void 0 : o.address) => {
    I && t.store.set(Lt("deposit", I), JSON.stringify(S));
  };
  let qt = null;
  const Ke = (S = ku) => {
    const I = t.now();
    qt = { since: qt && I < qt.until ? qt.since : I, until: Math.max((qt == null ? void 0 : qt.until) ?? 0, I + S) };
  }, le = () => !!qt && t.now() < qt.until && (i === void 0 || i < kn + Vn($t())), be = () => !!dt() || le(), fe = () => mt("rootLike") ? o == null ? void 0 : o.address : (o == null ? void 0 : o.root) ?? (o == null ? void 0 : o.address), ue = () => !!(o != null && o.address) && fe() !== o.address, me = () => ue() ? a && a.for === fe() ? a.value : void 0 : i, en = () => mt("likeFee") ? kL : vL, D = (S) => S !== void 0 && S < kn + en(), z = () => xt().filter((S) => t.now() - S.created > aC && nt.has(S.txid)), W = () => (e == null ? void 0 : e.passkeyOnly) === !0 && (!A() || r === A() && !e.allowed), R = () => W() && !(o != null && o.linked), ft = () => {
    const S = A();
    return !R() && !!S && !!(o != null && o.linked) && o.linked !== S;
  }, Et = (S) => Lt("return-to", S), Ut = (S = o == null ? void 0 : o.address) => {
    if (!S) return;
    const I = t.store.get(Et(S));
    return I && Er(I) && I !== S ? I : void 0;
  }, Se = (S = o == null ? void 0 : o.address) => j && j.for === S ? j.res : null;
  function we() {
    if (!(o != null && o.address)) return;
    if (o.linked) return { to: o.linked, kind: "linked" };
    const S = Ut();
    if (S) return { to: S, kind: "chosen" };
    const I = Se();
    if (I != null && I.ok && I.funder) return { to: I.funder, kind: "funder" };
  }
  const At = (S) => Lt("gift", S);
  function ke() {
    const S = o == null ? void 0 : o.address;
    if (!S) return null;
    if ((Q == null ? void 0 : Q.for) === S) return Q.info;
    try {
      const I = JSON.parse(t.store.get(At(S)) || "null");
      return I && typeof I.returnTo == "string" && typeof I.treasury == "string" ? I : null;
    } catch {
      return null;
    }
  }
  const Jt = () => (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : ((o == null ? void 0 : o.slot) ?? 0) === 0 ? o == null ? void 0 : o.address : void 0;
  let Qt = null, de = null, $n = !1;
  const tr = (S) => Lt("award-claim", S), C = (S) => Lt("award-send", S), Y = (S) => {
    try {
      const I = JSON.parse(t.store.get(C(S)) || "null");
      return I && typeof I.txid == "string" && t.now() - I.at < 2 * 36e5 ? I : null;
    } catch {
      return null;
    }
  }, st = (S) => Lt("sent", S), q = (S) => {
    try {
      const I = JSON.parse(t.store.get(st(S)) || "{}");
      return Object.fromEntries(Object.entries(I && typeof I == "object" ? I : {}).filter(([Z, lt]) => /^\d+$/.test(Z) && lt && typeof lt.txid == "string" && typeof lt.to == "string" && t.now() - Number(lt.at) < 24 * 36e5));
    } catch {
      return {};
    }
  }, ht = (S) => {
    try {
      const I = JSON.parse(t.store.get(tr(S)) || "null");
      return I && typeof I.txid == "string" && t.now() - I.at < 2 * 36e5 ? I : null;
    } catch {
      return null;
    }
  };
  async function bt(S = !1) {
    var x;
    const I = Jt();
    if (!I || !t.awardStatus || $n) return;
    const Z = (Qt == null ? void 0 : Qt.for) === I ? Qt : null, lt = Z == null ? void 0 : Z.view.state, jt = lt === "not-a-player" && ((x = ke()) == null ? void 0 : x.drop) === "players", ct = Z ? jt ? 2e4 : lt === "off" || lt === "not-a-player" ? 30 * 6e4 : ht(I) || Y(I) ? 2e4 : lt === "claimed" ? 10 * 6e4 : 6e4 : 0;
    if (!(Z && !S && t.now() - Z.at < ct)) {
      $n = !0;
      try {
        const T = await t.awardStatus(I);
        if (Qt = { for: I, view: T, at: t.now() }, T.state === "claimed" && t.store.set(tr(I), ""), T.state === "claimed" && T.holds === !1 && t.store.set(C(I), ""), T.state === "ready" && t.awardName && (de == null ? void 0 : de.for) !== I)
          try {
            de = { for: I, name: await t.awardName(I), at: t.now() };
          } catch {
            de = { for: I, name: void 0, at: t.now() };
          }
      } catch {
        Qt = { for: I, view: Z && Z.view.state !== "off" && Z.view.state !== "not-a-player" ? { ...Z.view, state: "unavailable" } : { state: "unavailable" }, at: t.now() };
      } finally {
        $n = !1;
      }
    }
  }
  function Wt() {
    const S = Jt();
    if (!S || (Qt == null ? void 0 : Qt.for) !== S) return null;
    const I = Qt.view;
    if (I.state === "off" || I.state === "not-a-player") return null;
    const Z = I.state === "claimed" ? null : ht(S), lt = I.state === "claimed" && I.holds !== !1 ? Y(S) : null;
    return { ...I, ...(de == null ? void 0 : de.for) === S ? { name: de.name } : {}, ...Z ? { claimTx: Z.txid } : {}, ...lt ? { sendTx: lt.txid } : {} };
  }
  async function zt() {
    var jt;
    const S = o == null ? void 0 : o.address;
    if (!S || !t.giftInfo || !((jt = e == null ? void 0 : e.gifts) != null && jt.enabled) || Yt) return;
    const I = (Q == null ? void 0 : Q.for) === S ? Q : null, Z = I ? I.ok ? I.info ? 30 * 6e4 : 10 * 6e4 : 6e4 : 0;
    if (I && t.now() - I.at < Z) return;
    Yt = !0;
    const lt = ke();
    try {
      const ct = await t.giftInfo(S);
      Q = { for: S, info: ct, ok: !0, at: t.now() }, t.store.set(At(S), JSON.stringify(ct));
    } catch {
      Q = { for: S, info: lt, ok: !1, at: t.now() };
    } finally {
      Yt = !1;
    }
  }
  const se = (S) => S.reduce((I, Z) => fa.includes(Z.status) ? I + BigInt(Z.amount || "0") + BigInt(Z.fee || "0") : I, 0n), ae = () => se(_());
  function xe() {
    if (i === void 0) return 0;
    if (He()) {
      const I = me() - se(_(fe())) - BigInt(ln.length) * Vn($t());
      return I > 0n ? Fd(I, $t()) : 0;
    }
    const S = i - ae() - BigInt(ln.length) * Vn($t());
    return S > 0n ? Fd(S, $t()) : 0;
  }
  function He() {
    if (!ue() || mt("rootPlay") || i === void 0 || i >= kn + Vn($t())) return !1;
    const S = me();
    return S !== void 0 && S - se(_(fe())) >= kn + Vn($t());
  }
  const Re = "OUT OF PLAYS — ADD MORE TO KEEP LISTENING", je = "EMPTY — ADD STX TO PLAY";
  function yn() {
    if (!(e != null && e.here)) return null;
    const S = (I, Z) => ({ reason: I, text: Z });
    switch (Tr()) {
      case "connect":
      case "wrong-wallet":
        return S("connect", "CONNECT YOUR WALLET TO LISTEN");
      case "intro":
        return S("setup", "SET UP YOUR PLAYER TO LISTEN");
      case "loading":
        return S("checking", "CHECKING YOUR LISTENING WALLET");
      case "unsupported":
        return S("unavailable", "OPEN IN A BROWSER THAT SUPPORTS PASSKEYS");
      case "not-invited":
      case "off":
        return S("unavailable", "PAID RADIO IS UNAVAILABLE");
      case "locked":
        return S("locked", "UNLOCK TO LISTEN");
      case "link":
        return S("link", "FINISH SETUP TO LISTEN");
      case "over":
        return S("over", "OVER 1 STX — RETURN THE EXCESS");
      case "fund":
        return be() ? S("arriving", "YOUR PLAYS ARE ARRIVING") : S("out", ue() ? Re : je);
      case "ready":
        return !J() || !(o != null && o.session) || o.session.playsLeft < 1 || o.session.expires <= t.now() ? S("off", "SWITCH ON MUSIC SUPPORT TO LISTEN") : B ? xe() < 1 ? S("out", ue() ? Re : je) : null : S("tab", "PLAYING IN ANOTHER TAB");
      default:
        return null;
    }
  }
  const In = () => {
    var S;
    return !!(o != null && o.address) && ue() && !!((S = ke()) != null && S.player);
  };
  function Dn() {
    return In() ? { locked: !0, known: !0 } : null;
  }
  const gn = 3 * 6e4, Fo = () => !!ke() && !!t.history && !(o != null && o.linked);
  async function Cr() {
    const S = o.address, I = ke(), { balance: Z, nonce: lt } = await t.chain.account(S), jt = await t.history(S, !0);
    if (!jt.ok) return null;
    const ct = Ut(), x = oC({ self: S, balance: Z, inbound: jt.inbound, outgoing: jt.outgoing, gift: { sender: I.treasury, payer: I.returnTo }, ...ct ? { chosen: ct } : {} });
    if (!x.ok) return null;
    const T = x.parts.filter((oe) => oe.kind === "deposit"), G = ct && T.length ? [...x.parts.filter((oe) => oe.kind !== "deposit"), { to: ct, kind: "deposit", amount: T.reduce((oe, ie) => oe + ie.amount, 0n), newest: Math.max(...T.map((oe) => oe.newest)) }].sort((oe, ie) => oe.newest - ie.newest) : x.parts, ut = sC(G, fc);
    return { balance: Z, nonce: lt, parts: G, steps: ut.steps, tooSmall: ut.tooSmall.length };
  }
  const ci = () => rt ? { state: "unavailable" } : !Ot || t.now() - Ot.at > gn || i !== void 0 && i !== Ot.balance ? { state: "none" } : Ot.plan;
  function Tr() {
    if (!(e != null && e.enabled)) return "off";
    if (!e.here) return "elsewhere";
    const S = A();
    if (!R()) {
      if (!S) return "connect";
      if (!e.allowed) return "not-invited";
    }
    return o ? o.state === "unsupported" ? "unsupported" : o.state === "none" ? "intro" : ft() ? "wrong-wallet" : o.state === "known" ? "locked" : !R() && o.linked !== S ? "link" : i === void 0 ? "loading" : i > Jo && !o.backedUp ? "over" : i < kn + Vn($t()) ? He() ? "ready" : "fund" : "ready" : "loading";
  }
  const tc = () => {
    var S, I, Z, lt, jt;
    return {
      step: Tr(),
      busy: d,
      message: y,
      error: E,
      notice: xr(),
      gate: e,
      main: A(),
      mainConnected: !!t.main(),
      standIn: X(),
      listening: o == null ? void 0 : o.address,
      linked: o == null ? void 0 : o.linked,
      award: Wt(),
      unproven: !!(o != null && o.unproven),
      phrase: !!(o != null && o.hasBackup),
      backedUp: !!(o != null && o.backedUp),
      balance: i,
      balanceState: i === void 0 ? void 0 : ((ct) => ct === "over" && (o != null && o.backedUp) ? "ok" : ct)(AL(i, $t())),
      // backed up: over 1 STX reads as a healthy balance
      aboveTarget: i !== void 0 && i > Jo && !!(o != null && o.backedUp),
      playsLeft: i === void 0 ? 0 : Fd(i, $t()),
      allowance: i === void 0 ? Jo : jd(i, BigInt(((S = dt()) == null ? void 0 : S.amount) ?? "0")),
      session: (o == null ? void 0 : o.session) ?? null,
      payingOn: J(),
      entries: _(),
      depositTxid: ((I = dt()) == null ? void 0 : I.txid) ?? F,
      depositPending: be(),
      arrival: be() ? { since: ((Z = dt()) == null ? void 0 : Z.at) ?? (qt == null ? void 0 : qt.since) ?? t.now(), graceMs: ku } : null,
      walletOutdated: mt("like"),
      canAnother: !!o && !mt("another"),
      canForget: !!o && !mt("forget"),
      passkeyName: o == null ? void 0 : o.passkeyName,
      hadGift: o != null && o.address && (Q == null ? void 0 : Q.for) === o.address && Q.ok ? !!Q.info : null,
      linkedListening: tt && tt === A() ? M.map((ct) => ct.listening) : [],
      serverLinked: !!k && $ === `${A()}:${o == null ? void 0 : o.address}`,
      stuck: z().length,
      armed: wt,
      queued: ln.length,
      solo: R(),
      returnTo: (lt = we()) == null ? void 0 : lt.to,
      returnToKind: (jt = we()) == null ? void 0 : jt.kind,
      funderState: (() => {
        const ct = Se();
        return ct ? ct.ok ? ct.funder ? "found" : "none" : "failed" : "unknown";
      })(),
      funderMultiple: (() => {
        const ct = Se();
        return !!ct && ct.ok && ct.distinct > 1;
      })(),
      walletCannotSolo: R() && mt("standalone"),
      walletCannotMulti: mt("multi"),
      others: ((o == null ? void 0 : o.others) ?? []).filter((ct) => ct !== A() && ct !== (o == null ? void 0 : o.linked)),
      creditedTo: R() && (o != null && o.address) && (K == null ? void 0 : K.for) === o.address && K.main ? K.main : void 0,
      createdHere: !!(o != null && o.address) && t.store.get(Lt("created", o.address)) === "1",
      brandNew: !!(o != null && o.address) && i === 0n && (P == null ? void 0 : P.for) === o.address && P.unused,
      gift: (() => {
        const ct = ke();
        return ct ? { player: ct.player, from: ct.from, source: ct.source, amount: ct.amount, ...ct.drop !== void 0 ? { drop: ct.drop } : {} } : null;
      })(),
      giftPlays: ke() ? xe() : 0,
      albumFromMain: He(),
      playCost: Vn($t()),
      giftStop: yn(),
      albumLock: Dn(),
      returnPlan: ci(),
      slot: (o == null ? void 0 : o.state) === "unlocked" ? o.slot ?? 0 : 0,
      root: (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : void 0,
      walletCannotAlbums: mt("slots"),
      likeFunds: (() => {
        var T;
        const ct = fe();
        if (!ct || (o == null ? void 0 : o.state) !== "unlocked") return null;
        const x = me();
        return { address: ct, balance: x, low: D(x), album: ue(), pending: !!et(ct), txid: (T = et(ct)) == null ? void 0 : T.txid, main: A() };
      })()
    };
  }, xr = () => U ? U < 3 ? "Checking the network…" : "The network is slow to answer. Still trying: nothing is lost." : "", Oe = (S, I = "") => {
    y = S, E = I, t.changed();
  };
  async function xn(S, I) {
    if (!d) {
      d = S, E = "", t.changed();
      try {
        await I();
      } catch (Z) {
        const lt = Z instanceof Error ? Z.message : String(Z);
        E = /Cancelled in the listening wallet/.test(lt) ? "" : lt, E || (y = "Not now. Nothing was signed.", St = !0);
      } finally {
        d = null, await Br(!0);
      }
    }
  }
  const Ji = () => !!(e != null && e.enabled) && e.here && (R() || !!A() && e.allowed), Nr = () => Ji() && !ft(), O = () => "This device's listening wallet belongs to another wallet. Connect that wallet to pay artists or like songs.", re = () => {
    if (ft()) throw new Error(O());
  };
  async function Ge() {
    if (!Ji()) throw new Error("Pay-per-play is not open to this wallet yet.");
    if (!(e != null && e.walletOrigin)) throw new Error("Pay-per-play is switched off right now.");
    return s ?? (s = await t.bridge(e.walletOrigin)), s;
  }
  const Fn = (S) => {
    const I = A();
    return S.request("listening.status", I ? { main: I } : void 0);
  };
  async function is(S = !1) {
    o != null && o.address && (!S && t.now() - c < 3e4 || (i = await t.chain.balance(o.address), c = t.now(), await Xr(S)));
  }
  async function Xr(S = !1) {
    const I = fe();
    if (!(!ue() || !I || (o == null ? void 0 : o.state) !== "unlocked") && !(!S && (a == null ? void 0 : a.for) === I && t.now() - a.at < 3e4))
      try {
        a = { for: I, value: await t.chain.balance(I), at: t.now() };
      } catch {
      }
  }
  async function Qi(S) {
    if ((tt !== S || t.now() - it >= 6e4) && (M = await t.links(S), tt = S, it = t.now()), (o == null ? void 0 : o.state) !== "unlocked" || o.linked === S) return;
    const I = `${S}:${o.address}`;
    $ === I && k || (k = M.find((Z) => Z.listening === o.address) ?? null, $ = I);
  }
  async function ec() {
    const S = o == null ? void 0 : o.address;
    if (!R() || !S || o != null && o.linked || !t.funder || b || !i || i <= 0n) return;
    const I = Se(S);
    if (I != null && I.ok && I.funder) return;
    const Z = I != null && I.ok ? 3e4 : Math.min(6e4 * 2 ** Math.max(0, N - 1), 30 * 6e4);
    if (!(j && j.for === S && t.now() - j.at < Z)) {
      b = !0;
      try {
        j = { for: S, res: await t.funder(S), at: t.now() };
      } catch {
        j = { for: S, res: { ok: !1 }, at: t.now() };
      } finally {
        b = !1;
      }
      N = j.res.ok ? 0 : N + 1;
    }
  }
  async function ta() {
    const S = o == null ? void 0 : o.address;
    if (!(!R() || !S || o != null && o.linked || !t.mainOf || ot) && !(K && K.for === S && (K.ok || t.now() - K.at < 6e4))) {
      ot = !0;
      try {
        K = { for: S, main: await t.mainOf(S), ok: !0, at: t.now() };
      } catch {
        K = { for: S, main: null, ok: !1, at: t.now() };
      } finally {
        ot = !1;
      }
    }
  }
  async function li() {
    const S = o == null ? void 0 : o.address;
    if (!(!S || (o == null ? void 0 : o.state) !== "unlocked" || i !== 0n || (P == null ? void 0 : P.for) === S) && t.store.get(Lt("created", S)) !== "1")
      try {
        P = { for: S, unused: await t.chain.confirmedNonce(S) === 0n };
      } catch {
      }
  }
  async function as() {
    var jt;
    const S = o == null ? void 0 : o.address;
    if (!S) return !1;
    let I, Z = !1;
    const lt = /* @__PURE__ */ new Map();
    for (const ct of It())
      try {
        const x = await t.chain.transaction(ct.txid);
        if (!x) {
          if (nt.add(ct.txid), t.now() - ct.created > 15 * 6e4 && !lt.has(ct.address) && lt.set(ct.address, await t.chain.confirmedNonce(ct.address)), I = lt.get(ct.address), I !== void 0 && I > BigInt(ct.nonce)) {
            H({ ...ct, status: "failed", note: "nonce used by another transaction", raw: void 0 });
            continue;
          }
          if ((ct.status === "unknown" || ct.status === "signed") && ct.raw)
            try {
              await t.chain.broadcast(ct.raw, ct.txid), H({ ...ct, status: "pending" });
            } catch (G) {
              ha(G) && H({ ...ct, status: "failed", note: G.message, raw: void 0 });
            }
          continue;
        }
        nt.delete(ct.txid);
        const T = String(x.tx_status);
        if (T === "success" && x.canonical !== !1 && x.is_unanchored === !1) {
          if (H({ ...ct, status: "confirmed", confirmedAt: t.now(), actualFee: String(x.fee_rate ?? ct.fee), raw: void 0 }), Z = !0, ct.kind === "like" && (v = !0, ct.status !== "confirmed" && typeof ct.liked == "boolean"))
            try {
              (jt = t.likeConfirmed) == null || jt.call(t, ct.song, ct.liked);
            } catch {
            }
        } else T.startsWith("abort_") || T.startsWith("dropped_") ? H({ ...ct, status: "failed", note: T, raw: void 0 }) : ct.status !== "pending" && H({ ...ct, status: "pending" });
      } catch {
      }
    for (const ct of ue() ? [S, fe()] : [S]) {
      const x = et(ct);
      if (x)
        try {
          const T = await t.chain.transaction(x.txid), G = String((T == null ? void 0 : T.tx_status) ?? "");
          (G === "success" && T.is_unanchored === !1 || G.startsWith("abort_") || G.startsWith("dropped_") || !T && t.now() - x.at > 2 * 36e5) && (Ft(null, ct), G === "success" && Ke(2e4), c = -1 / 0, a = null, /on its way/i.test(y) && (y = ""));
        } catch {
        }
    }
    return Z;
  }
  async function Br(S = !1) {
    var I;
    try {
      const Z = A();
      if ((S || !e || r !== Z || t.now() - n > 3e5) && (e = await t.config(Z), n = t.now(), r = Z), !e.enabled || !e.here || !R() && (!Z || !e.allowed)) {
        s && (o != null && o.session) && await s.request("listening.stop").catch(() => {
        }), wt && Be(), t.changed();
        return;
      }
      await Ge(), o = await Fn(s), ft() && o.state === "unlocked" && (Wr(), await s.request("listening.lock").catch(() => {
      }), i = void 0, o = await Fn(s)), Z && e.allowed && await Qi(Z), await is(S), await ec(), await ta(), await li(), await zt(), await bt(), await as() && await is(!0), await Xr(), await ea(), U = 0;
    } catch {
      U++;
    }
    if (Tr() === "locked" ? nc() : wt && Be(), v) {
      v = !1;
      try {
        (I = t.likesChanged) == null || I.call(t);
      } catch {
      }
    }
    t.changed(), ln.length && !zo && vo();
  }
  async function wo(S) {
    const I = o == null ? void 0 : o.root;
    if (!I || o != null && o.slot || !(o != null && o.address) || mt("slots")) return;
    const Z = Number(t.store.get(Lt("slot", I)));
    if (!(!Number.isSafeInteger(Z) || Z < 1))
      try {
        const { balance: lt } = await t.chain.account(o.address);
        if (lt >= kn + Vn($t())) return;
        await S.request("listening.openSlot", { slot: Z }), o = await Fn(S), i = void 0, c = -1 / 0;
      } catch {
      }
  }
  async function bo(S, I) {
    var ct;
    re();
    const Z = !(o != null && o.address) || J(o.address), lt = o != null && o.linked ? (ct = t.nameOf) == null ? void 0 : ct.call(t, o.linked) : void 0;
    await S.request("listening.unlock", { mode: "unlock", terms: Z ? cs() : void 0, anyPasskey: I, ...A() ? { main: A() } : {}, ...lt ? { label: lt } : {} }), o = await Fn(S), Z && (J(o.address) ? await oo() : await S.request("listening.stop")), await wo(S), Oe(Z ? "Unlocked ✓" : "Unlocked ✓ Paying is off.");
    const jt = w;
    w = null, jt && t.now() - jt.at < 12e4 && setTimeout(() => void Br(!0).then(() => Vo(jt)), 0);
  }
  function nc() {
    wt || d || St || Dt >= 3 || !s || !(o != null && o.address) || (wt = !0, Gt = (async () => {
      try {
        await bo(s, !1), Dt = 0;
      } catch (S) {
        const I = S instanceof Error ? S.message : String(S);
        /Cancelled in the listening wallet/.test(I) ? Rt || (St = !0, Oe("Not now. Nothing was signed.")) : /did not answer/.test(I) ? await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
        })) : (Dt++, E = I);
      } finally {
        wt = !1;
        const S = Rt;
        Rt = null, S ? await S() : await Br(!0);
      }
    })());
  }
  async function Be(S) {
    wt && (Rt = async () => {
    }, await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
    })), await Gt), S && await S(), t.changed();
  }
  const cs = () => ({
    fee: $t().toString(),
    maxPlays: e.limits.maxSessionPlays,
    budget: Jo.toString(),
    expires: t.now() + e.limits.sessionHours * 36e5
  });
  async function oo() {
    if (!(o != null && o.address)) return !1;
    if (B || (B = await t.tabLock(o.address)), !B)
      throw await (s == null ? void 0 : s.request("listening.stop").catch(() => {
      })), new Error("Pay-per-play is already running in another tab. Listen from that tab.");
    return !0;
  }
  async function jo(S, I) {
    const Z = o.address, { balance: lt, nonce: jt } = I ?? await t.chain.account(Z);
    i = lt;
    const ct = await s.request("listening.prepareReturn", {
      mode: S.mode,
      balance: lt.toString(),
      nonce: jt.toString(),
      fee: fc.toString(),
      ...S.amount !== void 0 ? { amount: S.amount.toString() } : {},
      ...S.linked ? {} : { destination: S.to }
    });
    if (ct.recipient !== S.to) throw new Error("Return destination does not match what you approved. Nothing was sent.");
    const x = S.mode === "amount" ? S.amount : S.mode === "all" ? lt - fc : lt - Jo - fc, T = bi(ct.raw);
    if (Fr(T.payload.recipient).value !== S.to || String(T.payload.amount) !== ct.amount || x !== void 0 && ct.amount !== x.toString())
      throw new Error("Signed return does not match what you approved. Nothing was sent.");
    const G = {
      id: Vd(),
      address: Z,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: ct.recipient,
      amount: ct.amount,
      fee: ct.fee,
      nonce: jt.toString(),
      created: t.now(),
      status: "signed",
      raw: ct.raw,
      txid: ct.txid
    };
    t.validate(G), H(G);
    try {
      await t.chain.broadcast(ct.raw, ct.txid), H({ ...G, status: "pending" });
    } catch (ut) {
      throw H({ ...G, status: "unknown", note: ut.message }), ut;
    }
    return ct;
  }
  const ui = rd, Kr = fc;
  async function Ro(S, I, Z) {
    if ((o == null ? void 0 : o.state) !== "unlocked" || !o.address) throw new Error("Unlock the listening wallet first.");
    if (mt("slots") || mt("move")) throw new Error("The listening wallet box needs an update before it can move funds. Try again shortly.");
    const lt = o.slot ?? 0;
    if (S === I || ![S, I].includes(lt) || ![S, I].includes(0)) throw new Error("Funds move between My player and the open album only.");
    const jt = o.root ?? o.address, ct = S === 0 ? jt : o.address, x = I === 0 ? jt : o.address, { balance: T, nonce: G } = await t.chain.account(ct);
    if (T < Z + Kr + kn) throw new Error(S === 0 ? "My player does not hold enough for that. Add STX to it first." : "This album does not hold enough to move.");
    const ut = await s.request("listening.signMove", { from: S, to: I, amount: Z.toString(), fee: Kr.toString(), nonce: G.toString(), balance: T.toString() }), oe = bi(ut.raw);
    if (ut.from !== ct || ut.to !== x || ut.amount !== Z.toString() || Fr(oe.payload.recipient).value !== x || String(oe.payload.amount) !== Z.toString())
      throw new Error("Signed move does not match what was asked. Nothing was sent.");
    const ie = {
      id: Vd(),
      address: ct,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: x,
      amount: ut.amount,
      fee: ut.fee,
      nonce: G.toString(),
      created: t.now(),
      status: "signed",
      raw: ut.raw,
      txid: ut.txid
    };
    t.validate(ie), H(ie);
    try {
      await t.chain.broadcast(ut.raw, ut.txid), H({ ...ie, status: "pending" });
    } catch (rn) {
      throw H({ ...ie, status: "unknown", note: rn.message }), rn;
    }
    return Ft({ txid: ut.txid, amount: ut.amount, at: t.now() }, x), x === jt && jt !== o.address ? a = null : c = -1 / 0, ut;
  }
  let So = !1;
  const xo = /* @__PURE__ */ new Map(), Yr = (S) => Lt("float", S);
  async function ea() {
    if (So || (o == null ? void 0 : o.state) !== "unlocked" || !ue() || mt("move") || mt("rootLike") || !o.address) return;
    const S = o.address;
    if (t.store.get(Yr(S)) === "1") return;
    const I = ke();
    if (!(I != null && I.player) || I.state !== "arrived") return;
    const Z = me();
    if (Z === void 0 || i === void 0) return;
    if (!D(Z)) {
      t.store.set(Yr(S), "1");
      return;
    }
    if (et(fe()) || jn() || It().length || i < ui * 4n + kn + Kr) return;
    const lt = xo.get(S);
    if (!(lt && (lt.n >= 3 || t.now() - lt.at < 5 * 6e4))) {
      So = !0, xo.set(S, { n: ((lt == null ? void 0 : lt.n) ?? 0) + 1, at: t.now() });
      try {
        await Ro(o.slot ?? 0, 0, ui), t.store.set(Yr(S), "1");
      } catch (jt) {
        console.warn("[radio] likes float not sent yet", jt);
      } finally {
        So = !1;
      }
    }
  }
  async function Gn(S) {
    if (xt().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
    if (mt("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
    const I = await Cr().catch(() => null);
    if (!I)
      throw Ot = null, rt = !0, new Error("Could not check where the funds came from right now. Nothing was sent. Try again shortly.");
    rt = !1, i = I.balance;
    const Z = { balance: I.balance, nonce: I.nonce };
    if (S === "excess") {
      const T = Uy(I.parts) ?? Ut();
      if (!T) throw new Error("Choose where to send the excess first.");
      await jo({ mode: "excess", to: T, linked: !1 }, Z), Ot = null, Oe("Excess returned ✓ Switch paying back on to continue.");
      return;
    }
    const lt = I.steps;
    if (!lt.length) throw new Error("What is left is too small to return: the network fee would take all of it.");
    if (!(!!Ot && Ot.balance === I.balance && t.now() - Ot.at <= gn && Ot.steps.length === lt.length && Ot.steps.every((T, G) => T.to === lt[G].to && T.mode === lt[G].mode && T.send === lt[G].send))) {
      Ot = {
        at: t.now(),
        balance: I.balance,
        steps: lt,
        parts: I.parts,
        plan: { state: "ready", steps: lt.map((T) => ({ to: T.to, kind: T.kind, send: T.send.toString() })), kept: I.tooSmall, excess: Uy(I.parts) }
      }, Oe(lt.length > 1 ? `This goes back in ${lt.length} parts, each to whoever it came from. Check below, then confirm.` : "Check where it goes, then confirm.");
      return;
    }
    const ct = lt[0], x = ct.to ?? Ut();
    if (!x) throw new Error("Choose where to send the rest first.");
    if (ct.mode === "amount" && mt("partial")) throw new Error("The listening wallet box needs an update before it can return in parts. Try again shortly.");
    await jo({ mode: ct.mode, to: x, linked: !1, ...ct.mode === "amount" ? { amount: ct.send } : {} }, Z), Ot = null, lt.length === 1 ? (at(!1), Oe("Returned ✓ Paying is off.")) : Oe(`Returned ✓ ${lt.length - 1} more ${lt.length === 2 ? "part" : "parts"} to go. Return again once this one confirms.`);
  }
  async function or() {
    if (!(o != null && o.unproven)) return;
    const S = await Ge();
    await S.request("listening.prove"), o = await Fn(S);
  }
  const ls = {
    forceRefresh: () => Br(!0),
    /**
     * Use this device's listening wallet for `main` without connecting that Stacks wallet (the connect pop-up's
     * "Xtrata Music Wallet · jim.btc"). `null` goes back to asking for a Stacks wallet. Ignored while one is connected.
     */
    useLinked: async (S) => {
      if (!t.main() && !(S !== null && !Er(S))) {
        if (S === X()) return Br(!0);
        t.store.set(ye, S ?? ""), E = "", y = "", i = void 0, c = -1 / 0, a = null, await Br(!0);
      }
    },
    /**
     * Remove the open player from this device (the wallet box asks in its own panel; the passkey is not touched). Only
     * the listener's own player, only when it is empty and nothing is on its way: checked here as well as on the page.
     */
    forget: () => xn("Check the listening wallet…", async () => {
      const S = await Ge();
      if (mt("forget")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if ((o == null ? void 0 : o.state) !== "unlocked" || (o.slot ?? 0) !== 0) throw new Error("Unlock your own player first.");
      if (i === void 0) throw new Error("Could not read what this player holds. Nothing was removed.");
      if (i > BigInt((e == null ? void 0 : e.limits.returnFee) ?? "3000")) throw new Error("Empty this player first. Nothing was removed.");
      if (xt().length) throw new Error("Wait for the pending payment to confirm. Nothing was removed.");
      Wr(), await S.request("listening.forget"), i = void 0, o = await Fn(S), at(!1), Oe("Removed from this device ✓");
    }),
    /** `quick`: a free starter player is being claimed, so the wallet box may put off its second passkey check. */
    create: (S) => xn("Waiting for your passkey…", async () => {
      const I = await Ge(), Z = !!(S != null && S.another) && !t.main() && !mt("another");
      Z && (o == null ? void 0 : o.state) === "unlocked" && await I.request("listening.lock"), await I.request("listening.unlock", { mode: "create", terms: cs(), ...t.main() ? { main: t.main() } : {}, ...S != null && S.quick && !t.main() ? { quick: !0 } : {}, ...Z ? { another: !0 } : {} }), o = await Fn(I), o.address && t.store.set(Lt("created", o.address), "1"), at(!0), Oe(R() ? "Wallet created ✓ Next: add 1 STX." : "Wallet created ✓ Next: link it."), await oo();
    }),
    /**
     * A gift funded this wallet (the server sent it from the gift treasury): tracked exactly like a
     * deposit, so the panel says it is on its way and paying starts by itself once it confirms.
     */
    /** The intro song has started for someone claiming a new player: its play waits for the plays to land (30 minutes at most). */
    holdFirstPlay: () => {
      so = t.now() + us;
    },
    /** A gift claim started (true) or stopped for good (false): the plays are expected, so nothing reads as empty meanwhile. */
    giftClaiming: (S) => {
      S ? Ke() : qt = null, t.changed();
    },
    giftSent: (S, I) => {
      !(o != null && o.address) || dt() || (Ft({ txid: S, amount: I.toString(), at: t.now() }), c = -1 / 0, Q = null, Qt && (Qt = { ...Qt, at: -1 / 0 }), Oe("🎁 Gift on its way ✓ Usually arrives in a few minutes."));
    },
    /**
     * Albums live in numbered wallets of the open passkey. `bindAlbum` proves a number belongs to the passkey (both
     * signatures, no popup) so the server can credit its plays to this listener; the gift claim carries the proof.
     */
    bindAlbum: async (S) => {
      if (re(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (mt("slots")) throw new Error("The listening wallet box needs an update before it can hold albums. Try again shortly.");
      return (await Ge()).request("listening.bindSlot", { slot: S, issued: t.now() });
    },
    /** An album's gift was sent to its wallet (the server sent it from the gift treasury): track it, and open the album. */
    albumArriving: async (S, I, Z, lt) => {
      Ft({ txid: Z, amount: lt.toString(), at: t.now() }, I), Q = null, await ls.openAlbum(S), Oe("🎁 Album on its way ✓ Usually arrives in a few minutes.");
    },
    /** Make a numbered wallet the open one (0 = the listener's own). Plays, funds and the heart's album follow it. */
    openAlbum: (S) => xn("Opening…", async () => {
      if (re(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (mt("slots")) throw new Error("The listening wallet box needs an update before it can open albums. Try again shortly.");
      if (h || u || g) throw new Error("Still sending a payment. Open the album again in a moment.");
      if ((o.slot ?? 0) === S) return;
      Wr(), await s.request("listening.openSlot", { slot: S }), o = await Fn(s), i = void 0, c = -1 / 0, Ot = null, rt = !1;
      const I = o.root;
      I && S > 0 && t.store.set(Lt("slot", I), String(S)), Oe(S === 0 ? "My player ✓" : "Album opened ✓");
    }),
    unlock: (S = !1) => {
      const I = () => xn("Waiting for your passkey…", async () => bo(await Ge(), S));
      return wt ? S ? mt("cancel") ? (Oe("Tap Cancel in the listening wallet box first, then choose a different wallet."), Promise.resolve()) : Be(async () => {
        (Tr() === "locked" || Tr() === "intro") && await I();
      }) : Gt : I();
    },
    link: () => xn("Sign in your wallet…", async () => {
      re();
      const S = t.main();
      if (!S || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      const I = (await t.links(S)).find((Z) => Z.listening === o.address);
      if (I)
        await s.request("listening.link", { main: S, issued: I.issued, mainSignature: I.mainSignature });
      else {
        const Z = { main: S, listening: o.address, issued: t.now() }, lt = await t.signWithMain(S, SL(Z)), jt = await s.request("listening.link", { main: S, issued: Z.issued, mainSignature: lt });
        await t.saveLink({ ...Z, mainSignature: lt, listeningSignature: jt.listeningSignature }), it = -1 / 0;
      }
      Oe("Linked ✓");
    }),
    /**
     * Before the listener adds anything of their own: a starter player whose passkey was checked once gets its second
     * check now. Resolves true once the wallet is proven (or always was); false if the check failed or was closed.
     */
    prove: async () => o != null && o.unproven ? (await xn("One more passkey check…", or), !(o != null && o.unproven)) : !0,
    deposit: () => xn("Approve the deposit in your wallet…", async () => {
      re(), await or();
      const S = t.main();
      if (!S || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      if (dt()) throw new Error("A deposit is still confirming. Wait for it before adding more.");
      if (le()) throw new Error("Your plays are still arriving. There is nothing to add: wait for them, and add STX only once they are used up.");
      await is(!0);
      const I = jd(i ?? 0n);
      if (I <= 0n) throw new Error("This wallet already holds 1 STX. No deposit needed.");
      F = await t.deposit(S, o.address, I), F && Ft({ txid: F, amount: I.toString(), at: t.now() }), Oe("Deposit sent ✓ Usually confirms in a few minutes.");
    }),
    /**
     * Top up the main listener wallet (the one that signs every like) from the connected main wallet. Works whichever
     * album is open; with the main listener wallet open it is the same deposit as `deposit`.
     */
    topUpLikes: () => xn("Approve the top-up in your wallet…", async () => {
      re(), await or();
      const S = t.main(), I = fe();
      if (!S || !I) throw new Error("Connect your main wallet first, or send STX to the address shown.");
      if (et(I)) throw new Error("A top-up is still confirming. Wait for it before adding more.");
      const Z = await t.chain.balance(I);
      ue() ? a = { for: I, value: Z, at: t.now() } : (i = Z, c = t.now());
      const lt = jd(Z);
      if (lt <= 0n) throw new Error("Your main listener wallet already holds 1 STX. No top-up needed.");
      const jt = await t.deposit(S, I, lt);
      jt && Ft({ txid: jt, amount: lt.toString(), at: t.now() }, I), Oe("Top-up sent ✓ Likes carry on once it confirms, usually a few minutes.");
    }),
    /** Add plays to the open album from My player (the first wallet). One of `TOP_UP_PLAYS`. */
    topUpAlbum: (S) => xn("Adding plays…", async () => {
      if (re(), !ue()) throw new Error("Open the album you want to add plays to first.");
      if (!Yl.includes(S)) throw new Error("Choose one of the amounts offered.");
      const I = iC(S, $t());
      if (h || u || g) throw new Error("Still sending a payment. Try again in a moment.");
      if (It().length || dt()) throw new Error("Wait for the pending payment to confirm, then add more.");
      await Ro(0, o.slot ?? 0, I), Oe("Plays added ✓ They arrive in a few minutes.");
    }),
    switchOn: () => xn("Confirm in the listening wallet…", async () => {
      if (!Nr()) throw new Error("Connect your wallet first.");
      await oo(), await s.request("listening.approveSession", cs()), at(!0), Oe("Paying is on ✓");
    }),
    /** Give up on payments the chain has never seen after 30 minutes. Their signed bytes are discarded. */
    clearStuck: () => xn("Clearing…", async () => {
      for (const S of z())
        await t.chain.transaction(S.txid) || H({ ...S, status: "failed", note: "never seen on-chain; cleared by listener", raw: void 0 });
      Oe("Cleared ✓");
    }),
    switchOff: () => xn("Switching off…", async () => {
      Wr(), await (s == null ? void 0 : s.request("listening.stop")), at(!1), Oe("Music support is off. Playback is paused.");
    }),
    /**
     * Write down the backup words. The wallet box shows them and asks three back; this page never sees a word, only
     * that it was done. For a player that has a phrase, while it is open.
     */
    backup: () => xn("Showing your backup words in the box…", async () => {
      if (!(o != null && o.hasBackup)) throw new Error("This player was made before backup words existed, so it has none.");
      const S = await Ge();
      await S.request("listening.backup"), o = await Fn(S), Oe("Backed up ✓ Keep those 24 words somewhere safe and private.");
    }),
    /**
     * The open player signs a request about the albums it keeps (releases.ts). No panel: it is a structured message
     * that can move nothing. Rejects when the player is locked or the wallet box is too old.
     */
    signShelf: async (S, I) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first.");
      if (mt("shelf")) throw new Error("The listening wallet box needs an update before it can keep albums. Try again shortly.");
      return (await Ge()).request("listening.signShelf", { action: S, ...I ? { release: I } : {} });
    },
    /**
     * The player's own wallet signs an edition, or new sale terms for one (claude/editions-design.md). The box shows
     * what is signed in its own panel and the listener confirms it there. Signatures only: nothing is spent or moved.
     */
    signEdition: async (S, I, Z) => {
      var jt, ct;
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (mt("edition")) throw new Error("The listening wallet box needs an update before it can sign editions. Try again shortly.");
      if (Z.plays && Z.plays !== "0" && mt("playsIncluded")) throw new Error("The listening wallet box needs an update before it can include plays. Try again shortly.");
      const lt = I ?? {};
      if (((jt = lt.notes) != null && jt.liner || (ct = lt.songNotes) != null && ct.length || lt.humanMade) && mt("editionWords")) throw new Error("The listening wallet box needs an update before it can print words or “human made” into an edition. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", E = "", t.changed();
      try {
        return await (await Ge()).request("listening.signEdition", { mode: S, content: I, terms: Z });
      } finally {
        d = null, t.changed();
      }
    },
    /** A statement about an edition this player made: "human made" (once, for good) or its shop note. Shown in the box first. */
    signEditionStatement: async (S, I, Z) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (mt("editionWords")) throw new Error("The listening wallet box needs an update before it can sign this. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", E = "", t.changed();
      try {
        return await (await Ge()).request("listening.signEditionStatement", { kind: S, content: I, ...Z !== void 0 ? { note: Z } : {} });
      } finally {
        d = null, t.changed();
      }
    },
    /** Ask again where the player's record stands, and what name it would carry (after linking a wallet, say). */
    awardRefresh: async () => {
      de = null, await bt(!0), t.changed();
    },
    /**
     * Claim the player's Music Hero record. The server signs the record (with the name, or the address alone); the
     * wallet box reads it, shows it and signs the claim; this page sends it. The player pays the network fee only.
     */
    claimAward: (S) => xn("Confirm in the listening wallet…", async () => {
      var G, ut, oe, ie;
      const I = Jt();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !I) throw new Error("Unlock your player first.");
      if (!t.awardNote) throw new Error("Awards are not available here.");
      if (mt("award")) throw new Error("The listening wallet box needs an update before it can claim a record. Try again shortly.");
      if (ht(I)) throw new Error("Your claim is already on its way. It usually confirms in a minute or two.");
      if (h || u || g || It().length) throw new Error("A payment is still confirming. Claim as soon as it has.");
      await oo();
      const Z = await t.awardNote(I, S), { balance: lt, nonce: jt } = await t.chain.account(I);
      if (lt < da) throw new Error("Your player needs a little STX for the network fee to claim. Add plays first.");
      const x = await (await Ge()).request("listening.signAward", {
        cls: Z.cls,
        number: Z.number,
        plays: Z.plays,
        record: Z.record,
        signature: Z.signature,
        fee: da.toString(),
        nonce: jt.toString(),
        balance: lt.toString()
      }), T = bi(x.raw);
      if (x.hero !== I || x.number !== Z.number || ((ut = (G = T.payload) == null ? void 0 : G.functionName) == null ? void 0 : ut.content) !== "claim" || ((ie = (oe = T.payload) == null ? void 0 : oe.contractName) == null ? void 0 : ie.content) !== zL.split(".")[1])
        throw new Error("The signed claim does not match what was asked. Nothing was sent.");
      await t.chain.broadcast(x.raw, x.txid), t.store.set(tr(I), JSON.stringify({ txid: x.txid, at: t.now() })), c = -1 / 0, Qt && (Qt = { ...Qt, at: -1 / 0 }), Oe("Record claimed ✓ It is being made now: about a minute.");
    }),
    /**
     * Send the player's claimed record to another address. The wallet box shows the inscription and the full address
     * and the listener confirms there; the transaction can move that one inscription and nothing else.
     */
    sendAward: (S) => xn("Confirm in the listening wallet…", async () => {
      var ut, oe, ie;
      const I = Jt(), Z = Wt();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !I) throw new Error("Unlock your player first.");
      if ((Z == null ? void 0 : Z.state) !== "claimed" || Z.inscription === void 0) throw new Error("There is no record to send yet.");
      if (Z.holds === !1) throw new Error("This record has already been sent.");
      if (Z.holds !== !0) throw new Error("Could not check that your player still holds the record. Try again shortly.");
      if (Y(I)) throw new Error("Your record is already on its way.");
      const lt = S.trim();
      if (!Er(lt)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (lt === I) throw new Error("That is your player itself. Enter the address to send it to.");
      if (mt("sendRecord")) throw new Error("The listening wallet box needs an update before it can send a record. Try again shortly.");
      if (h || u || g || It().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await oo();
      const { balance: jt, nonce: ct } = await t.chain.account(I);
      if (jt < da) throw new Error("Your player needs a little STX for the network fee. Add plays first.");
      const T = await (await Ge()).request("listening.signSendRecord", { inscription: Z.inscription, recipient: lt, fee: da.toString(), nonce: ct.toString(), balance: jt.toString() }), G = bi(T.raw);
      if (T.from !== I || T.recipient !== lt || T.inscription !== Z.inscription || ((oe = (ut = G.payload) == null ? void 0 : ut.functionName) == null ? void 0 : oe.content) !== "transfer" || Fr((ie = G.payload.functionArgs) == null ? void 0 : ie[2]).value !== lt)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await t.chain.broadcast(T.raw, T.txid), t.store.set(C(I), JSON.stringify({ txid: T.txid, at: t.now() })), c = -1 / 0, Qt && (Qt = { ...Qt, at: -1 / 0 }), Oe("Record sent ✓ It arrives in a minute or two.");
    }),
    /**
     * Send one inscription this player holds (a song, a cover, its record) to another address, as when moving to a new
     * player (claude/player-migration-plan.md). The wallet box shows the number and the FULL address and the listener
     * confirms there; the transaction can move that one inscription and nothing else, and the network refuses it if the
     * player does not hold it. Signed as the passkey's own wallet.
     */
    sendInscription: (S, I) => xn("Confirm in the listening wallet…", async () => {
      var oe, ie, rn, on;
      const Z = Jt();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !Z) throw new Error("Unlock your player first.");
      if (!Number.isSafeInteger(S) || S < 0) throw new Error("That cannot be sent.");
      if (q(Z)[String(S)]) throw new Error("That is already on its way.");
      const lt = String(I ?? "").trim();
      if (!Er(lt)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (lt === Z) throw new Error("That is your player itself. Enter the address to send it to.");
      if (mt("sendRecord")) throw new Error("The listening wallet box needs an update before it can send this. Try again shortly.");
      if (h || u || g || It().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await oo();
      const { balance: jt, nonce: ct } = await t.chain.account(Z);
      if (jt < da) throw new Error("Your player needs a little STX for the network fee.");
      const T = await (await Ge()).request("listening.signSendRecord", { inscription: S, recipient: lt, fee: da.toString(), nonce: ct.toString(), balance: jt.toString() }), G = bi(T.raw);
      if (T.from !== Z || T.recipient !== lt || T.inscription !== S || ((ie = (oe = G.payload) == null ? void 0 : oe.functionName) == null ? void 0 : ie.content) !== "transfer" || Fr((rn = G.payload.functionArgs) == null ? void 0 : rn[0]).value !== String(S) || Fr((on = G.payload.functionArgs) == null ? void 0 : on[2]).value !== lt)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await t.chain.broadcast(T.raw, T.txid), t.store.set(st(Z), JSON.stringify({ ...q(Z), [String(S)]: { txid: T.txid, at: t.now(), to: lt } }));
      const ut = Wt();
      (ut == null ? void 0 : ut.state) === "claimed" && ut.inscription === S && (t.store.set(C(Z), JSON.stringify({ txid: T.txid, at: t.now() })), Qt && (Qt = { ...Qt, at: -1 / 0 })), c = -1 / 0, Oe(`#${S} sent ✓ It arrives in a minute or two.`);
    }),
    /** What this player sent on in the last day (by inscription number): where, and its transaction. */
    sentInscriptions: () => {
      const S = Jt();
      return S ? q(S) : {};
    },
    /**
     * The open player signs a gift of its copy of an edition to another player (the server moves the copy). The wallet
     * box shows the FULL recipient and the listener confirms there. A signature, never a transaction: no money moves.
     */
    signGive: async (S, I, Z = {}) => {
      var ct;
      const lt = Jt();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !lt) throw new Error("Unlock your player first.");
      if (mt("give")) throw new Error("The listening wallet box needs an update before it can give a copy. Try again shortly.");
      const jt = String(I ?? "").trim();
      if (!Er(jt)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (jt === lt) throw new Error("That is your player itself. Enter the player to give it to.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", E = "", t.changed();
      try {
        const T = await (await Ge()).request("listening.signGive", { release: S, to: jt, ...Z });
        if (((ct = T == null ? void 0 : T.request) == null ? void 0 : ct.release) !== S || T.request.to !== jt || T.request.from !== lt) throw new Error("The signed gift does not match what was asked. Nothing was given.");
        return T;
      } finally {
        d = null, t.changed();
      }
    },
    lock: () => xn("Locking…", async () => {
      Wr(), await (s == null ? void 0 : s.request("listening.lock")), i = void 0, Oe("Locked ✓");
    }),
    /** Passkey-only: send returns to this address instead of the funder. Public data, kept on this device. */
    setReturnAddress: (S) => {
      const I = String(S ?? "").trim();
      if (!(o != null && o.address)) return Oe("", "Unlock the listening wallet first.");
      if (!Er(I)) return Oe("", "Enter a standard mainnet address (it starts with SP).");
      if (I === o.address) return Oe("", "That is this listening wallet itself. Enter a different address.");
      t.store.set(Et(o.address), I), Oe("Returns will go to that address. You confirm it in the listening wallet before anything is sent.");
    },
    clearReturnAddress: () => {
      o != null && o.address && t.store.set(Et(o.address), ""), t.changed();
    },
    returnFunds: (S) => xn("Check the return in the listening wallet…", async () => {
      if (!Nr()) throw new Error("Connect your wallet first.");
      if (!(o != null && o.address)) throw new Error("Unlock the listening wallet first.");
      if (Fo()) return Gn(S);
      const I = we();
      if (!I) throw new Error(R() ? "Choose where to send the funds first." : "Link your main wallet first.");
      if (I.kind !== "linked" && mt("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
      if (xt().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
      await jo({ mode: S, to: I.to, linked: I.kind === "linked" }), S === "all" && at(!1), Oe(S === "all" ? I.kind === "linked" ? "Returned to your wallet ✓ Paying is off." : "Returned ✓ Paying is off." : "Excess returned ✓ Switch paying back on to continue.");
    })
  }, ln = [], na = 10, us = 30 * 6e4;
  let zo = !1, so = 0;
  const qr = (S) => t.now() < so && (S === "intro" || S === "locked" || S === "link" || S === "fund" && be()), jn = () => h || !!d || u || g, Wr = () => {
    ln.length && (ln.length = 0, t.changed());
  };
  async function ds(S) {
    if (!ln.some((I) => I.id === S.id) && !_().some((I) => I.id === S.id) && (ln.push({ ...S, at: t.now() }), ln.length > na && ln.shift()), jn() || xt().length) {
      const I = ln.length;
      y = `Queued ${I === 1 ? "this song" : I + " songs"}: paid as soon as the wallet is free.`, t.changed();
    }
    await vo();
  }
  async function vo() {
    if (!zo) {
      zo = !0;
      try {
        for (; ln.length; ) {
          for (; ln.length && t.now() - ln[0].at > us; ) ln.shift();
          if (!ln.length || jn() || await ra(ln[0]) === "wait") return;
          ln.shift();
        }
      } finally {
        zo = !1, t.changed();
      }
    }
  }
  async function ra(S) {
    var I;
    h = !0;
    try {
      await Br();
      const Z = Tr();
      if (Z === "loading" || qr(Z)) return "wait";
      if (Z !== "ready" || !J() || !(o != null && o.session) || o.session.playsLeft < 1 || !B) return "done";
      const lt = He();
      if (lt ? _(fe()).some((ie) => fa.includes(ie.status)) : xt().length) return "wait";
      L || (await t.chain.verify(), L = !0);
      const jt = lt ? fe() : o.address, { balance: ct, nonce: x } = await t.chain.account(jt);
      lt ? a = { for: jt, value: ct, at: t.now() } : (i = ct, c = t.now());
      const T = await t.chain.owner(zd, S.song);
      if (T === jt || T === o.address || T === A()) return "done";
      const G = await s.request("listening.signPlay", {
        core: zd,
        song: S.song,
        receipt: S.id,
        fee: $t().toString(),
        nonce: x.toString(),
        balance: ct.toString(),
        ...lt ? { from: "root" } : {}
      }), ut = {
        id: S.id,
        address: jt,
        kind: "play",
        core: zd,
        song: S.song,
        recipient: T,
        amount: "50",
        fee: $t().toString(),
        nonce: x.toString(),
        created: t.now(),
        status: "signed",
        raw: G.raw,
        txid: G.txid,
        // Display only: the radio's title and artist for this song, kept with the public history.
        ...S.title ? { title: String(S.title).slice(0, 120) } : {},
        ...S.artist ? { artist: String(S.artist).slice(0, 120) } : {}
      };
      t.validate(ut), H(ut);
      const oe = S.title ? `“${S.title}”${S.artist ? ` by ${S.artist}` : ""}` : `song #${S.song}`;
      try {
        await t.chain.broadcast(G.raw, G.txid), H({ ...ut, status: "pending" }), y = `♪ Paid ${oe}${lt ? " from your main credits" : ""}`, E = "";
      } catch (ie) {
        H({ ...ut, status: ha(ie) ? "failed" : "unknown", note: ie.message, ...ha(ie) ? { raw: void 0 } : {} }), E = ie.message;
      }
      return o = await Fn(s), "done";
    } catch (Z) {
      const lt = Z instanceof Error ? Z.message : "payment unavailable";
      return (I = ke()) != null && I.player ? (y = "Payment is taking a moment: " + lt, "wait") : (y = "This song played free: " + lt, "done");
    } finally {
      h = !1, t.changed();
    }
  }
  function sr(S) {
    return !(e != null && e.here) || !["ready", "fund", "over", "locked", "link", "loading"].includes(Tr()) || mt("like") ? !1 : (Vo(S), !0);
  }
  async function Vo(S) {
    const I = S.title ? `“${S.title}”` : `song #${S.song}`, Z = (on) => {
      var fs;
      E = on, y = "";
      try {
        (fs = t.likeFailed) == null || fs.call(t, S.song);
      } catch {
      }
      t.changed();
    }, lt = ue(), jt = Tr(), ct = A(), x = lt && (jt === "fund" || jt === "over") ? "ready" : jt, T = R() ? fe() : ct;
    if (x === "locked") {
      w = { ...S, at: t.now() }, Oe(`Unlock to like ${I}. It sends straight after.`);
      return;
    }
    if (x === "wrong-wallet") return Z(O());
    if (x === "link") return Z("Link the listening wallet to your main wallet first, so your likes count for it.");
    if (R() && mt("standalone")) return Z("The listening wallet box needs an update before it can like on its own. Try again shortly.");
    if (x === "fund") return Z("Top up the listening wallet to like: each like or unlike costs 0.0003 STX.");
    if (x === "over") return Z("Return the excess first: the listening wallet holds more than 1 STX.");
    if (lt) {
      await Xr(!0);
      const on = me();
      if (D(on))
        return t.changed(), Z(Au);
    }
    if (x !== "ready" || !T) return Z("Still checking the listening wallet. Try the heart again in a moment.");
    if (!(o != null && o.session)) return Z("Paying is switched off. Switch it on to like from the listening wallet.");
    if (!B) return Z("Pay-per-play is running in another tab. Like from that tab.");
    const G = _(fe()).find((on) => on.kind === "like" && on.song === S.song);
    if (G && fa.includes(G.status))
      return Z(`Your last like for ${I} is still on its way. It can change again once it confirms.`);
    if (u) return Z("One like at a time: your last one is still being sent.");
    if ((G == null ? void 0 : G.status) === "confirmed" && t.now() - (G.confirmedAt ?? 0) < cC)
      return Z(`Your like for ${I} has only just confirmed. Try again in a moment.`);
    let ut;
    g = !0;
    try {
      ut = t.likeState ? (await t.likeState(T, S.song)).by : S.likedBy ?? [];
    } catch {
      ut = S.likedBy;
    } finally {
      g = !1;
    }
    if (!ut) return Z(`Could not check ${I} right now. Try the heart again.`);
    const oe = fe(), rn = ((G == null ? void 0 : G.status) === "confirmed" && typeof G.liked == "boolean" && t.now() - (G.confirmedAt ?? G.created) < 5 * 6e4 ? G.liked : void 0) ?? ut.includes(oe);
    if (!rn && ut.some((on) => on !== oe)) return Z(R() ? `${I} was liked from another wallet of yours. Unlike it there.` : `${I} was liked from your main wallet${ut.includes(ct) ? "" : " or another listening wallet"}. Unlike it there (♥ ON-CHAIN).`);
    await oa({ song: S.song, liked: !rn, title: S.title, artist: S.artist });
  }
  async function oa(S) {
    var lt, jt, ct;
    if (u) {
      Oe("Still sending your last like. Try again in a moment.");
      return;
    }
    u = !0;
    const I = S.title ? `“${S.title}”${S.artist ? ` by ${S.artist}` : ""}` : `song #${S.song}`, Z = t.wait ?? ((x) => new Promise((T) => setTimeout(T, x)));
    try {
      Oe(`${S.liked ? "Liking" : "Unliking"} ${I}…`);
      const x = t.now() + 12e4;
      for (; h || (ue() ? _(fe()).some((rn) => fa.includes(rn.status)) : xt().length); ) {
        if (t.now() > x) throw new Error("An earlier payment is still confirming. Try the like again shortly.");
        await Z(5e3), await Br(!0);
      }
      if (!ue() && Tr() !== "ready" || (o == null ? void 0 : o.state) !== "unlocked" || !o.session) throw new Error("Paying stopped before the like was sent.");
      const T = fe(), { balance: G, nonce: ut } = await t.chain.account(T);
      if (ue() ? a = { for: T, value: G, at: t.now() } : (i = G, c = t.now()), D(G)) throw new Error(Au);
      const oe = await s.request("listening.signLike", {
        song: S.song,
        liked: S.liked,
        fee: en().toString(),
        nonce: ut.toString(),
        balance: G.toString()
      }), ie = {
        id: Vd(),
        address: T,
        kind: "like",
        core: 0,
        song: S.song,
        liked: S.liked,
        recipient: "",
        amount: "0",
        fee: en().toString(),
        nonce: ut.toString(),
        created: t.now(),
        status: "signed",
        raw: oe.raw,
        txid: oe.txid,
        ...S.title ? { title: String(S.title).slice(0, 120) } : {},
        ...S.artist ? { artist: String(S.artist).slice(0, 120) } : {}
      };
      t.validate(ie), H(ie);
      try {
        await t.chain.broadcast(oe.raw, oe.txid), H({ ...ie, status: "pending" }), y = `${S.liked ? "♥ Liked" : "Unliked"} ${I}`, E = "";
        try {
          (lt = t.likeSent) == null || lt.call(t, S.song, S.liked);
        } catch {
        }
      } catch (rn) {
        if (H({ ...ie, status: ha(rn) ? "failed" : "unknown", note: rn.message, ...ha(rn) ? { raw: void 0 } : {} }), E = rn.message, ha(rn)) try {
          (jt = t.likeFailed) == null || jt.call(t, S.song);
        } catch {
        }
      }
      o = await Fn(s);
    } catch (x) {
      E = "Like not sent: " + (x instanceof Error ? x.message : "the listening wallet is unavailable");
      try {
        (ct = t.likeFailed) == null || ct.call(t, S.song);
      } catch {
      }
    } finally {
      u = !1, t.changed(), vo();
    }
  }
  return { snapshot: tc, refresh: Br, onListened: ds, heart: sr, toggleLike: Vo, ...ls };
}
const C2 = ["Connect", "Passkey", "Link & fund", "Listen"], T2 = ["Passkey", "Add 1 STX", "Listen"], gh = (t) => t ? T2 : C2;
function uC(t) {
  if (t.solo) return dC(t);
  const e = C2.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= e ? s : `Step ${r + 1} of ${e} · ${s}` });
  switch (t.step) {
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
      return n(2, t.depositPending ? "funds on their way: nothing to do" : "add up to 1 STX");
    case "over":
      return n(2, "over 1 STX: return the excess", !0);
    case "ready": {
      if (!t.payingOn || !t.session || t.session.playsLeft < 1) return n(3, "switch paying on");
      const r = t.entries.filter((s) => s.kind === "play");
      return r.some((s) => s.status === "confirmed") ? n(e, "Paid plays are taking place") : r.some((s) => ["signed", "pending", "unknown"].includes(s.status)) ? n(3, "first paid play sent, confirming") : n(3, "listen to a song for 30 seconds");
    }
    default:
      return null;
  }
}
function dC(t) {
  const e = T2.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= e ? s : `Step ${r + 1} of ${e} · ${s}` });
  switch (t.step) {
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
      return n(1, t.depositPending ? "your funds are on their way: nothing to do" : "add 1 STX: anyone can send it to your address");
    case "over":
      return n(1, "over 1 STX: return the excess", !0);
    case "ready": {
      if (!t.payingOn || !t.session || t.session.playsLeft < 1) return n(2, "switch paying on");
      const r = t.entries.filter((s) => s.kind === "play");
      return r.some((s) => s.status === "confirmed") ? n(e, "Paid plays are taking place") : r.some((s) => ["signed", "pending", "unknown"].includes(s.status)) ? n(2, "first paid play sent, confirming") : n(2, "listen to a song for 30 seconds");
    }
    default:
      return null;
  }
}
function fC(t, e) {
  return !e || e.at >= gh(!!t.solo).length || t.heard || t.step === "wrong-wallet" || t.entries.some((n) => n.kind === "play") || t.creditedTo ? !1 : !(t.step === "locked" && t.linked);
}
const hC = (t) => typeof t == "string" && t.toLowerCase().includes("asigna");
function pC(t = typeof window > "u" ? void 0 : window) {
  if (!t) return !1;
  let e = t;
  try {
    const n = t;
    n.top && n.top !== n.self && n.top.location.origin === n.location.origin && (e = n.top);
  } catch {
  }
  return e.LeatherProvider || e.XverseProviders || e.HiroWalletProvider || e.StacksProvider ? !0 : [e.btc_providers, e.webbtc_providers, e.webbtc_stx_providers].some((n) => Array.isArray(n) && n.some((r) => (r == null ? void 0 : r.id) && !hC(r.id)));
}
const gC = {}, yC = {
  mainnet: [
    "https://stacks-node-api.mainnet.stacks.co",
    "https://api.mainnet.hiro.so"
  ],
  testnet: [
    "https://stacks-node-api.testnet.stacks.co",
    "https://api.testnet.hiro.so"
  ]
}, mC = (t) => {
  const e = gC;
  return t === "mainnet" ? e.VITE_STACKS_API_MAINNET : e.VITE_STACKS_API_TESTNET;
}, wC = (t) => `/hiro/${t}`, bC = (t) => t.startsWith("/") && typeof window < "u" ? `${window.location.origin}${t}` : t, SC = (t) => {
  const e = mC(t);
  if (e)
    return [bC(e)];
  const n = yC[t];
  return typeof window < "u" ? [`${window.location.origin}${wC(t)}`, ...n.filter((s) => !s.includes("hiro.so"))] : n;
}, xC = {}, Oy = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
}, vC = "xtrata.log.enabled", kC = "xtrata.log.level", AC = "xtrata.log.tags", EC = "xtrata.log.dedupe", Cl = (t) => {
  try {
    return typeof localStorage > "u" ? null : localStorage.getItem(t);
  } catch {
    return null;
  }
}, $C = (t) => {
  if (!t)
    return !0;
  const e = t.toLowerCase();
  return e !== "false" && e !== "0" && e !== "off";
}, IC = (t) => {
  if (!t)
    return null;
  const e = t.toLowerCase();
  return e === "debug" || e === "info" || e === "warn" || e === "error" ? e : null;
}, LC = (t) => {
  if (!t)
    return !1;
  const e = t.toLowerCase();
  return e === "true" || e === "1" || e === "on";
}, CC = (t) => {
  if (!t)
    return null;
  const e = t.split(",").map((n) => n.trim().toLowerCase()).filter((n) => n.length > 0);
  return e.length === 0 ? null : e.includes("*") || e.includes("all") ? /* @__PURE__ */ new Set(["*"]) : new Set(e);
}, TC = () => {
  const t = xC ?? {}, e = Cl(vC) ?? t.VITE_LOG_ENABLED, n = Cl(kC) ?? t.VITE_LOG_LEVEL, r = Cl(AC) ?? t.VITE_LOG_TAGS, s = Cl(EC) ?? t.VITE_LOG_DEDUPE;
  return {
    enabled: $C(e),
    level: IC(n) ?? "warn",
    tags: CC(r),
    dedupe: LC(s)
  };
}, NC = (t, e, n) => !t.enabled || Oy[n] < Oy[t.level] ? !1 : !t.tags || t.tags.has("*") ? !0 : t.tags.has(e.toLowerCase()), BC = (t, e, n, r) => {
  const s = TC();
  if (!NC(s, e, t) || _C(s.dedupe))
    return;
  const o = `[xtrata:${e}] ${n}`, i = console[t] ?? console.log;
  r !== void 0 ? i(o, r) : i(o);
}, MC = /* @__PURE__ */ new Set();
let Dy = null;
const _C = (t, e, n, r, s) => (Dy !== t && (MC.clear(), Dy = t), !1), PC = (t, e, n) => BC("debug", t, e, n), HC = {}, UC = {
  mainnet: "SP2QEZ06AGJ3RKJPBV14SY1V5BBFNAW33D96YPGZF.BNS-V2",
  testnet: null
}, OC = (t) => {
  const e = HC, n = t === "testnet" ? e.VITE_BNSV2_CONTRACT_TESTNET : e.VITE_BNSV2_CONTRACT_MAINNET, r = typeof n == "string" ? n.trim() : "";
  return r ? r.includes(".") ? r : null : UC[t];
}, DC = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/, FC = (t) => {
  if (!t)
    return null;
  const e = t.trim();
  if (!e)
    return null;
  const n = e.toLowerCase();
  return DC.test(n) ? n : null;
}, jC = (t) => t.replace(/\/+$/, ""), RC = (t) => t instanceof Error ? t.message || t.name || "Error" : typeof t == "string" ? t : String(t), Fy = (t) => {
  if (typeof t != "string")
    return null;
  const e = t.startsWith("0x") ? t.slice(2) : t;
  if (!e || e.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(e))
    return null;
  let n = "";
  for (let r = 0; r < e.length; r += 2) {
    const s = Number.parseInt(e.slice(r, r + 2), 16);
    if (s < 32 || s > 126)
      return null;
    n += String.fromCharCode(s);
  }
  return n;
}, pa = (t) => t && typeof t == "object" && !Array.isArray(t) ? t : null, zC = (t) => {
  var a, d;
  let e;
  try {
    e = Fr(sI(t));
  } catch {
    return null;
  }
  const n = pa(e);
  if (!n || n.success === !1)
    return null;
  const r = pa(n.value), s = pa(r == null ? void 0 : r.value), o = pa(s == null ? void 0 : s.value);
  if (!o)
    return null;
  const i = Fy((a = pa(o.name)) == null ? void 0 : a.value), c = Fy((d = pa(o.namespace)) == null ? void 0 : d.value);
  return !i || !c ? null : FC(`${i}.${c}`);
}, VC = async (t) => {
  const [e, n] = t.contractId.split("."), r = `${jC(
    t.baseUrl
  )}/v2/contracts/call-read/${e}/${n}/get-primary`, s = await fetch(r, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender: t.address,
      arguments: [t2(P1(t.address))]
    }),
    signal: t.signal
  });
  if (!s.ok)
    throw new Error(`BNS primary lookup failed (${s.status})`);
  const o = await s.json();
  return !(o != null && o.okay) || typeof o.result != "string" ? null : zC(o.result);
}, GC = async (t) => {
  const e = t.address.trim();
  if (!Ia(e))
    return null;
  const n = OC(t.network);
  if (!n)
    return null;
  let r = null;
  for (const s of SC(t.network))
    try {
      return await VC({
        baseUrl: s,
        contractId: n,
        address: e,
        signal: t.signal
      });
    } catch (o) {
      r = o;
    }
  return PC("bns", "Primary BNS name lookup unavailable", {
    address: e,
    network: t.network,
    error: RC(r)
  }), null;
};
function XC(t, e, n = {}) {
  const r = n.retryAfterMs ?? 3e4, s = n.now ?? Date.now, o = /* @__PURE__ */ new Map(), i = (c, a) => {
    a.pending = !0, a.failedAt = void 0, Promise.resolve().then(() => t(c)).then((d) => {
      a.pending = !1, d && (a.name = d, e());
    }).catch(() => {
      a.pending = !1, a.failedAt = s();
    });
  };
  return {
    get(c) {
      if (!c) return null;
      let a = o.get(c);
      return a ? !a.pending && a.name === null && a.failedAt !== void 0 && s() - a.failedAt >= r && i(c, a) : (a = { name: null, pending: !1 }, o.set(c, a), i(c, a)), a.name;
    }
  };
}
const jy = Object.freeze({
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
}), Ry = Object.freeze({ 139: "melophonic" });
function zy(t, e = "") {
  const n = String(t);
  return Object.hasOwn(jy, n) ? jy[n] : Object.hasOwn(Ry, n) ? Ry[n] : e;
}
const Vy = Object.freeze({ 139: "Subterranean (Extended Mix with Phil Hartnoll)", 312: "Smalltalk", 315: "Entertainment" });
function Gy(t, e = "") {
  return Object.hasOwn(Vy, String(t)) ? Vy[String(t)] : e;
}
const bc = $L, KC = "Create a prefunded Xtrata radio gift batch", YC = (t) => ({
  domain: Ir({ name: We(_p), version: We("1"), "chain-id": Yn(1) }),
  message: Ir({
    purpose: We(KC),
    creator: We(t.creator),
    count: Yn(t.count),
    amount: Yn(BigInt(t.amount)),
    label: We(t.label),
    issued: Yn(t.issued),
    ...t.player ? { player: We(t.player) } : {}
  })
}), N2 = (t, e, n = ro) => kn + BigInt(t) * Vn(n) + (e ? rd : 0n), qC = (t, e = ro) => Number((Mp - kn - (t ? rd : 0n)) / Vn(e)), B2 = (t, e) => BigInt(t) * (e + xu);
function WC(t, e, n, r = ro) {
  const s = n ? rd : 0n, o = e > kn + s ? e - kn - s : 0n, i = Number(o / Vn(r));
  return {
    plays: i,
    /** Of one copy: what goes to song holders, and what is network fee, if all its plays are used. */
    holders: BigInt(i) * Su,
    fees: BigInt(i) * r,
    reserve: kn,
    float: s,
    /** Network fee the treasury spends sending the copy (or refunding it). */
    sendFee: xu,
    perCopy: e + xu,
    total: B2(t, e)
  };
}
const ZC = (t) => t >= w2 && t <= Mp, JC = 90, Xy = [30, 90], QC = "Extend my prefunded Xtrata radio gift batches; no spending permission", tT = (t) => ({
  domain: Ir({ name: We(_p), version: We("1"), "chain-id": Yn(1) }),
  message: Ir({ purpose: We(QC), creator: We(t.creator), batch: We(t.batch), days: Yn(t.days), issued: Yn(t.issued) })
}), Lc = [
  { id: "diamond", name: "Diamond", min: 1e3, mark: "◆" },
  { id: "gold", name: "Gold", min: 500, mark: "★" },
  { id: "silver", name: "Silver", min: 250, mark: "✦" },
  { id: "bronze", name: "Bronze", min: 100, mark: "●" },
  { id: "classic", name: "Classic", min: 0, mark: "♪" }
], Tl = (t) => typeof t == "string" && Lc.some((e) => e.id === t), $i = (t) => Lc.find((e) => e.id === t), eT = (t) => Lc.find((e) => t >= e.min) ?? Lc[Lc.length - 1];
function nT(t, e = ro) {
  return eT(t <= kn ? 0 : Number((t - kn) / Vn(e)));
}
const M2 = [
  { tier: "diamond", plays: 1e3, count: 5 },
  { tier: "gold", plays: 500, count: 10 },
  { tier: "silver", plays: 250, count: 20 },
  { tier: "bronze", plays: 100, count: 100 },
  { tier: "classic", plays: 50, count: 865 }
], rT = "1000 Players";
function Pp(t = bc) {
  const e = [];
  for (const n of M2) {
    const r = N2(n.plays, !1);
    for (let s = n.count; s > 0; s -= t) {
      const o = Math.min(s, t), i = e.length + 1;
      e.push({ n: i, tier: n.tier, plays: n.plays, count: o, label: `${rT} ${String(i).padStart(2, "0")}`, amount: r, deposit: B2(o, r) });
    }
  }
  return e;
}
const Hp = (t = Pp()) => ({
  batches: t.length,
  players: t.reduce((e, n) => e + n.count, 0),
  deposit: t.reduce((e, n) => e + n.deposit, 0n),
  tiers: M2.map((e) => ({ id: e.tier, plays: e.plays, count: e.count }))
}), oT = 23 * 36e5, Ky = (t) => ["todo", "unpaid", "confirming", "touched", "live"].indexOf(t);
function sT(t, e) {
  const n = t.view;
  return (n == null ? void 0 : n.status) === "live" ? n.copies.waiting === t.count ? "live" : "touched" : t.txid ? "confirming" : e - t.at < oT ? "unpaid" : "todo";
}
function iT(t, e, n) {
  var c;
  const r = e.filter((a) => a.label === t.label && a.player === null && a.count === t.count && a.amount === t.amount.toString() && a.codes.length === t.count).map((a) => ({ b: a, state: sT(a, n) })).filter((a) => a.state !== "todo").sort((a, d) => Ky(d.state) - Ky(a.state) || d.b.at - a.b.at), s = r[0];
  if (!s) return { step: t, state: "todo", extras: 0, detail: "not made yet" };
  const o = (c = s.b.view) == null ? void 0 : c.copies, i = s.state === "live" ? `live · all ${t.count} waiting to be claimed` : s.state === "touched" ? `live, but only ${(o == null ? void 0 : o.waiting) ?? 0} of ${t.count} still waiting (${(o == null ? void 0 : o.claimed) ?? 0} claimed)` : s.state === "confirming" ? "paid · waiting for the payment to confirm" : "made · links saved · not paid yet";
  return { step: t, state: s.state, batch: s.b, extras: r.length - 1, detail: s.b.error ? `${i} (${s.b.error})` : i };
}
function Yy(t, e, n = Pp()) {
  var d;
  const r = n.map((h) => iT(h, t, e)), s = [];
  for (const h of r)
    h.extras && s.push(`Batch ${h.step.n} was made more than once. The extra ${h.extras === 1 ? "one is" : "ones are"} not part of the drop: leave ${h.extras === 1 ? "it" : "them"} unpaid, or if paid the money comes back when the copies run out.`), h.state === "touched" && s.push(`Batch ${h.step.n} has copies that are no longer waiting, so the wall would come up short.`);
  const o = r.every((h) => h.state === "live"), i = o ? r.flatMap((h) => h.batch.codes) : [], c = Hp(n).players;
  o && new Set(i).size !== c && s.push(`The links do not add up: ${new Set(i).size} different links for ${c} players.`);
  const a = o && new Set(i).size === c;
  return { steps: r, next: ((d = r.find((h) => h.state === "todo")) == null ? void 0 : d.step) ?? null, done: r.filter((h) => h.state === "live").length, ready: a, codes: a ? i : [], problems: s };
}
function aT(t, e = Pp()) {
  const n = t;
  if (!n || typeof n.total != "number") return { ok: !1, text: "The wall could not be read just now." };
  const r = Hp(e);
  if (n.total === 0) return { ok: !1, text: "The wall is empty: nothing is loaded." };
  const s = n.total - (n.free ?? 0) - (n.held ?? 0) - (n.claimed ?? 0), o = r.tiers.map((d) => {
    var u;
    const h = (u = n.tiers) == null ? void 0 : u.find((g) => g.plays === d.plays);
    return { ...d, got: (h == null ? void 0 : h.total) ?? 0 };
  }), i = o.map((d) => `${d.got} ${$i(d.id).name}`).join(", "), c = (n.tiers ?? []).filter((d) => !r.tiers.some((h) => h.plays === d.plays)), a = n.total === r.players && s === 0 && !!n.tiers && o.every((d) => d.got === d.count) && c.length === 0;
  return a ? { ok: a, text: `The wall holds ${n.total.toLocaleString("en-GB")} players: ${i}. ${n.claimed ?? 0} claimed so far${n.state === "paused" ? " · PAUSED" : ""}.` } : { ok: a, text: `The wall is not the 1,000 yet: ${n.total.toLocaleString("en-GB")} spots${n.tiers ? ` (${i}${c.length ? `, and ${c.reduce((d, h) => d + h.total, 0)} of another size` : ""})` : ""}${s ? `, ${s} no longer available` : ""}.` };
}
const qy = 1800, Gd = /* @__PURE__ */ new Map();
async function _2(t) {
  try {
    return await navigator.clipboard.writeText(t), !0;
  } catch {
  }
  try {
    const e = document.createElement("textarea");
    e.value = t, e.setAttribute("readonly", ""), e.style.position = "fixed", e.style.opacity = "0", document.body.append(e), e.select();
    const n = document.execCommand("copy");
    return e.remove(), n;
  } catch {
    return !1;
  }
}
function cT(t, e, n, r, s) {
  const o = document.createElement("button");
  return o.type = "button", o.className = r, o.dataset.feedback = t, (() => {
    const c = Gd.get(t), a = !!c && c.until > Date.now();
    o.textContent = a ? c.label : e, o.classList.toggle("is-done", a && c.ok), o.classList.toggle("is-failed", a && !c.ok);
  })(), o.onclick = async () => {
    const c = await n();
    if (c) {
      Gd.set(t, { ...c, until: Date.now() + qy });
      for (const a of document.querySelectorAll("button[data-feedback]"))
        a.dataset.feedback === t && (a.textContent = c.label, a.classList.remove("is-done", "is-failed", "is-pop"), a.offsetWidth, a.classList.add(c.ok ? "is-done" : "is-failed", "is-pop"));
      setTimeout(() => {
        Gd.delete(t), s();
      }, qy + 50);
    }
  }, o;
}
const Dr = (t, e, n, r, s) => cT(t, e, async () => await _2(n()) ? { label: "Copied ✓", ok: !0 } : { label: "Copy failed", ok: !1 }, r, s);
function Eu() {
  var e;
  const t = window.XtrataRadioConnectStacks;
  t ? t() : (e = document.getElementById("radio-wallet-connect")) == null || e.click();
}
const pi = "xtrata.radio.gift.incoming.v1", Wy = (t) => "xtrata.radio.gift.mine.v1:" + t, Zy = (t) => "xtrata.radio.gift.batches.v1:" + t, Bt = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, Tn = (t, e, n = "") => {
  const r = Bt("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, pc = (t, e) => {
  const n = document.createElement("option");
  return n.textContent = t, n.value = e, n;
}, kr = (t) => lo(t).replace(/\.?0+$/, "");
function lT(t) {
  let e = null;
  const n = (C) => [5e3, 1e4, 2e4, 3e4][C] ?? 6e4, r = (() => {
    try {
      const C = new URL(location.href), Y = new URLSearchParams(C.hash.slice(1)).get("gift") ?? C.searchParams.get("gift");
      return Y !== null && (C.searchParams.delete("gift"), history.replaceState(null, "", C.pathname + (C.search || ""))), Ny(Y) ? Y : null;
    } catch {
      return null;
    }
  })(), s = (() => {
    try {
      const C = JSON.parse(t.store.get(pi) || "null");
      return Ny(C == null ? void 0 : C.code) ? C.code : null;
    } catch {
      return null;
    }
  })(), o = r ?? s;
  if (o) {
    e = { code: o }, t.store.set(pi, JSON.stringify({ code: o, at: t.now() }));
    let C = 0;
    const Y = () => fetch("/radio/gift/status", { method: "POST", headers: { "content-type": "application/json" }, cache: "no-store", body: JSON.stringify({ code: o }), signal: AbortSignal.timeout(15e3) }).then(async (st) => {
      const q = await st.json().catch(() => ({}));
      if (st.status === 404) {
        t.store.set(pi, null), e = { ...e, error: (q == null ? void 0 : q.error) || "That gift link is not valid." }, t.changed();
        return;
      }
      if (!st.ok) throw new Error("busy");
      const ht = q;
      e = { ...e, view: ht, retry: void 0 }, ["claimed", "expired", "refunding", "refunded"].includes(ht.status) && t.store.set(pi, null), t.changed();
    }).catch(() => {
      !e || e.view || (e = { ...e, retry: { text: "Still looking up your gift… the network is slow, trying again." } }, t.changed(), setTimeout(() => void Y(), n(C++)));
    });
    Y();
  }
  const i = () => !!(e != null && e.view) && e.view.status === "live" && !e.done, c = () => {
    const C = e == null ? void 0 : e.view;
    return !(C != null && C.player) || !i() ? null : { player: C.player, from: u(C), plays: hc(BigInt(C.amount)) };
  }, a = () => {
    const C = e == null ? void 0 : e.view;
    return !C || C.player || !i() ? null : { plays: hc(BigInt(C.amount)), from: C.from ? t.who(C.from) : null };
  }, d = () => {
    const C = e == null ? void 0 : e.code;
    if (!C) return [];
    const Y = `${location.origin}${location.pathname}#gift=${C}`;
    return [Dr("gift-pass-on", "Copy the link to pass on", () => Y, "primary", t.changed)];
  }, h = () => {
    e = null, t.store.set(pi, null), t.changed();
  }, u = (C) => C.from ? t.who(C.from) : C.label ? `Xtrata Radio · ${C.label}` : "Xtrata Radio";
  let g = {};
  const w = (C) => {
    if (g.box) return g.box;
    const Y = Bt("div", "", "ppp-gift-check");
    g.box = Y;
    const st = () => {
      const q = window.turnstile;
      !q || g.rendered || (g.rendered = !0, q.render(Y, { sitekey: C, callback: (ht) => {
        g.token = ht, t.changed();
      }, "expired-callback": () => {
        g.token = void 0;
      } }));
    };
    if (window.turnstile) st();
    else {
      const q = document.createElement("script");
      q.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit", q.async = !0, q.onload = st, document.head.append(q);
    }
    return Y;
  }, v = (C) => {
    queueMicrotask(() => void C());
  };
  let y;
  async function E(C) {
    var q, ht, bt, Wt, zt, se, ae, xe, He;
    if (!e || e.claiming || !C.listening) return;
    const Y = !!((q = e.view) != null && q.player);
    if (Y && !C.root) return;
    e.claiming = !0, e.error = void 0, (ht = t.claiming) == null || ht.call(t, !0), t.changed();
    const st = async (Re) => {
      const je = await fetch("/radio/gift/claim", {
        method: "POST",
        headers: { "content-type": "application/json" },
        cache: "no-store",
        signal: AbortSignal.timeout(3e4),
        body: JSON.stringify({ code: e.code, turnstile: g.token, ...Re })
      });
      return { res: je, r: await je.json().catch(() => ({})) };
    };
    try {
      let Re = 0, je = C.listening, yn;
      if (Y) {
        const gn = Number((bt = await t.json("/radio/gift/slots?root=" + encodeURIComponent(C.root))) == null ? void 0 : bt.next);
        if (!Number.isSafeInteger(gn) || gn < 1) throw new Error("Could not pick a wallet number for this album. Try again.");
        Re = gn;
        for (let Fo = 0; ; Fo++) {
          const Cr = await t.album.bind(Re);
          if (je = Cr.address, yn = await st({ wallet: je, binding: Cr }), yn.res.status === 409 && /just taken/.test(((Wt = yn.r) == null ? void 0 : Wt.error) || "") && Fo < 5) {
            Re += 1;
            continue;
          }
          break;
        }
      } else yn = await st({ wallet: je });
      const { res: In, r: Dn } = yn;
      if (In.status === 503 && /sending another gift/.test((Dn == null ? void 0 : Dn.error) || "")) {
        e.waiting = !0, (zt = t.claiming) == null || zt.call(t, !0), clearTimeout(y), y = setTimeout(() => {
          e && (e.waiting = !1, t.changed());
        }, 12e3);
        return;
      }
      if (!In.ok) {
        const gn = String((Dn == null ? void 0 : Dn.error) || "");
        if (In.status === 404 || In.status === 410 || In.status === 409 && /already had a gift|brand-new|already have this album/.test(gn))
          throw t.store.set(pi, null), new Error(gn || "This gift cannot be opened.");
        if (In.status === 429 || In.status === 403 || In.status === 400 && !/wallet number/i.test(gn)) throw new Error(gn || `Could not open the gift (${In.status}).`);
        const Cr = /topping up/.test(gn) ? "Your gift is waiting for the gift fund to be topped up. It arrives by itself once it is: you can leave this page open." : /not paid for yet/.test(gn) ? "Your gift is waiting for its sender’s payment to confirm. It arrives by itself once it does." : /being sent to another wallet/.test(gn) ? "Your gift is busy for a moment. Checking again…" : "Still sending your gift… the network is slow, trying again.";
        throw Object.assign(new Error(Cr), { retry: !0, slow: /topping up|not paid for yet/.test(gn) });
      }
      e.done = !0, t.store.set(pi, null), Y ? await t.album.arrived(Re, je, Dn.txid, BigInt(Dn.amount)) : t.giftSent(Dn.txid, BigInt(Dn.amount));
    } catch (Re) {
      const je = Re, yn = je.name === "TypeError" || je.name === "AbortError" || je.name === "TimeoutError" || /wallet number/i.test(je.message);
      if (je.retry || yn) {
        const In = e.tries ?? 0;
        e.tries = In + 1, e.retry = { text: je.retry ? je.message : "Still sending your gift… the network is slow, trying again." }, (se = t.claiming) == null || se.call(t, !0), clearTimeout(y), y = setTimeout(() => {
          e && (e.retry = void 0, t.changed());
        }, je.slow ? 6e4 : n(In));
      } else
        e.error = je.message, (ae = t.claiming) == null || ae.call(t, !1);
      g.token = void 0;
      try {
        (He = (xe = window.turnstile) == null ? void 0 : xe.reset) == null || He.call(xe, g.box);
      } catch {
      }
    } finally {
      e.claiming = !1, t.changed();
    }
  }
  let U = null;
  function F(C) {
    if (!C.listening || !C.depositPending || C.step !== "fund")
      return U = null, [];
    if (!U || U.wallet !== C.listening || t.now() - U.at > 3e4) {
      const st = C.listening;
      U = { ...(U == null ? void 0 : U.wallet) === st ? U : {}, wallet: st, at: t.now() }, t.json("/radio/gift/for?wallet=" + encodeURIComponent(st)).then((q) => {
        var ht, bt;
        (U == null ? void 0 : U.wallet) === st && (U.state = (ht = q == null ? void 0 : q.gift) == null ? void 0 : ht.state, U.problem = ((bt = q == null ? void 0 : q.gift) == null ? void 0 : bt.problem) ?? null, t.changed());
      }).catch(() => {
      });
    }
    if (!(U.state === "sending" && U.problem)) return [];
    const Y = Bt("p", "🎁 Your gift is taking a little longer than usual to go out. It is retried automatically: no need to do anything.", "ppp-warn");
    return Y.title = `Network reply: ${U.problem}`, [Y];
  }
  function k(C, Y, st = !1) {
    var se, ae;
    const q = Y.player, ht = BigInt(Y.amount), bt = st ? [] : [Bt("p", `🎁 ${u(Y)} sent you “${q.title}”${q.subtitle ? ` by ${q.subtitle}` : ""}: ${$r(q).length} ${$r(q).length === 1 ? "song" : "songs"} and ${hc(ht).toLocaleString()} plays of on-chain music.`, "ppp-gift")];
    if (!(!!C.root && ["fund", "ready", "over", "link"].includes(C.step))) {
      if (st) return bt;
      if (bt.push(Bt("p", C.step === "intro" ? "Tap below and use your face or fingerprint. Your album arrives in a few seconds." : C.step === "locked" ? "Unlock your player and the album arrives." : "Open your player and the album arrives.", "ppp-mute")), C.step === "intro") {
        const xe = document.createElement("details");
        xe.className = "ppp-how";
        const He = document.createElement("summary");
        He.textContent = "How does this work?", xe.append(He, Bt("p", "Your device makes a passkey: a private key that never leaves it, and that works as your wallet on Stacks. Each album goes into its own numbered wallet under that passkey, so you can keep as many albums as you like.", "ppp-mute")), bt.push(xe);
      }
      return bt;
    }
    if (C.walletCannotAlbums)
      return bt.push(Bt("p", "The listening wallet box is still updating. The album arrives as soon as it has: reload in a few minutes.", "ppp-warn")), bt;
    const zt = (ae = (se = C.gate) == null ? void 0 : se.gifts) == null ? void 0 : ae.turnstileSiteKey;
    return zt && !g.token ? bt.push(Bt("p", "One quick check and it is yours:", "ppp-mute"), w(zt)) : !e.claiming && !e.error && !e.waiting && !e.retry && v(() => E(C)), bt.push(...$(C, "Sending your album…")), bt;
  }
  function $(C, Y) {
    const st = [];
    return e.claiming || e.waiting ? st.push(Bt("p", e.waiting ? "Another gift is on its way out first. Yours is next…" : Y, "ppp-cyan")) : e.retry && st.push(Bt("p", e.retry.text, "ppp-warn"), Tn("Try now", () => {
      clearTimeout(y), e.retry = void 0, E(C);
    }, "quiet")), e.error && /already have this album/i.test(e.error) ? st.push(Bt("p", "You already have this album: it is in My albums. This copy is still free, so pass it on to a friend who would love it.", "ppp-mute"), ...d(), Tn("Forget this gift link here", h, "quiet")) : e.error && st.push(Bt("p", e.error, "ppp-bad"), Tn("Try again", () => {
      e.error = void 0, E(C);
    })), st;
  }
  const M = (C) => {
    var Y;
    return !!e && !e.done && !e.error && i() && !!C.listening && // A claim that is running (or waiting its turn, or retrying) is always a gift on its way, even for a wallet that
    // is already linked or has history: it is receiving the gift right now, so it must not read as empty.
    (!!(e.claiming || e.waiting || e.retry) || !C.linked && !C.creditedTo && (C.createdHere || C.brandNew || !!((Y = e.view) != null && Y.player)) && (C.balance ?? 0n) === 0n && !C.entries.length);
  };
  function tt(C, Y = {}) {
    var je, yn, In, Dn;
    const st = F(C);
    if (!e || ["off", "elsewhere"].includes(C.step)) return st;
    const q = e.view;
    if (e.error && !q) return [Bt("p", `🎁 ${e.error}`, "ppp-warn")];
    if (!q) return [Bt("p", e.retry ? `🎁 ${e.retry.text}` : "🎁 Checking your gift…", e.retry ? "ppp-warn" : "ppp-mute")];
    if (e.done) return st;
    if (q.status === "claimed" || q.status === "claiming") return [Bt("p", "🎁 This gift link has already been used.", "ppp-mute")];
    if (["expired", "refunding", "refunded"].includes(q.status)) return [Bt("p", "🎁 This gift link has expired.", "ppp-mute")];
    if (q.status === "pending-deposit") return [Bt("p", `🎁 ${u(q)} is still sending this gift. Check back in a few minutes.`, "ppp-warn")];
    if (q.player) return [...k(C, q, !!Y.bare), ...st];
    const ht = !!C.listening && (!(C.createdHere || C.brandNew) || !!C.linked || !!C.creditedTo || (C.balance ?? 0n) > 0n || C.entries.length > 0), bt = ht ? ((je = t.claimNew) == null ? void 0 : je.call(t, C)) ?? null : null, Wt = bt ? ((yn = t.replaceOld) == null ? void 0 : yn.call(t, C)) ?? null : null;
    if (bt && Wt)
      return [
        Bt("p", "🎁 A free player is waiting, and this device already has a player you made before. Replace the old one to end up with a single player that has 24 backup words: its balance is sent back first, then it is removed from this device. Or keep both as two separate players.", "ppp-mute"),
        Tn("Replace my old player", Wt, "primary"),
        Tn("Keep both players", bt, "quiet"),
        Tn("Not now", h, "quiet")
      ];
    if (bt)
      return [
        Bt("p", "🎁 This device already has a player you made before. You can claim this free one as a new, separate player with its own passkey. Your existing player, and anything in it, stays exactly as it is; you can switch between them with “Use a different listening wallet”.", "ppp-mute"),
        Tn("Claim it as a new player", bt, "primary"),
        Tn("Not now", h, "quiet")
      ];
    if (ht)
      return [Bt("p", "🎁 You already have a player, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Tn("Forget this gift link here", h, "quiet")];
    const zt = BigInt(q.amount), se = hc(zt).toLocaleString(), ae = Bt(
      "p",
      `🎁 ${u(q)} sent you ${kr(zt)} STX of on-chain music: about ${se} paid plays.`,
      "ppp-gift"
    ), xe = Y.bare ? [] : [ae], He = !!C.listening && (C.createdHere || C.brandNew) && !C.linked && !C.creditedTo && C.step === "fund" && (C.balance ?? 1n) === 0n && !C.depositPending && !C.entries.length, Re = (Dn = (In = C.gate) == null ? void 0 : In.gifts) == null ? void 0 : Dn.turnstileSiteKey;
    return He ? (Re && !g.token ? xe.push(Bt("p", "One quick check and it is yours:", "ppp-mute"), w(Re)) : !e.claiming && !e.error && !e.waiting && !e.retry && v(() => E(C)), xe.push(...$(C, "Sending your gift…"))) : C.step === "intro" ? Y.bare || xe.push(Bt("p", "Tap below and use your face or fingerprint. Your gift arrives in a few seconds.", "ppp-mute")) : C.listening && C.linked ? xe.push(Bt("p", "You already have a player linked to your Stacks wallet, so this free one is for someone new. Know a friend who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Tn("Forget this gift link here", h, "quiet")) : C.listening && (C.balance ?? 0n) > 0n && xe.push(Bt("p", "Your player already has plays, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Tn("Forget this gift link here", h, "quiet")), xe;
  }
  async function it(C, Y, st) {
    var q;
    try {
      const ht = await t.json("/radio/gift/for?wallet=" + encodeURIComponent(C));
      if ((q = ht == null ? void 0 : ht.gift) != null && q.returnTo) return { ok: !0, funder: ht.gift.returnTo, txId: ht.gift.txid ?? void 0, amount: ht.gift.amount, distinct: 1 };
    } catch {
      if (st) return { ok: !1 };
    }
    return Y();
  }
  const nt = Bt("div", "", "ppp-gift-fold");
  let j = 250000n, b = "", N = "";
  const K = (C) => {
    try {
      const Y = JSON.parse(t.store.get(Wy(C)) || "[]");
      return Array.isArray(Y) ? Y : [];
    } catch {
      return [];
    }
  }, P = (C, Y) => t.store.set(Wy(C), JSON.stringify(Y.slice(0, 50)));
  async function ot(C) {
    const Y = K(C);
    for (const st of Y)
      if (!(st.view && ["claimed", "refunded", "expired"].includes(st.view.status)))
        try {
          st.view = !st.view || st.view.status === "pending-deposit" ? await t.json("/radio/gift/confirm", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: st.id, ...st.txid ? { txid: st.txid } : {} }) }) : await t.json("/radio/gift?id=" + st.id), st.error = void 0;
        } catch (q) {
          st.error = q.message;
        }
    P(C, Y), t.changed();
  }
  async function Q(C) {
    if (b) return;
    b = "Starting your gift…", N = "", t.changed();
    let Y = null;
    try {
      Y = await t.json("/radio/gift/create", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ gifter: C, amount: j.toString() }) });
      const st = K(C);
      st.unshift({ id: Y.id, code: Y.code, amount: j.toString(), at: t.now() }), P(C, st), b = "Approve the gift in your wallet…", t.changed();
      const q = await t.pay(C, Y.depositTo, BigInt(Y.deposit), Y.memo), ht = K(C), bt = ht.find((Wt) => Wt.id === Y.id);
      bt && (bt.txid = q, bt.view = { status: "pending-deposit", amount: j.toString(), source: "friend", from: C, label: "", expires: 0 }), P(C, ht), N = "Sent ✓ Your link works as soon as the payment confirms (a few minutes).", ot(C);
    } catch (st) {
      N = st.message || "Not sent.";
    } finally {
      b = "", t.changed();
    }
  }
  const Yt = (C) => "xtrata.radio.gift.players.v1:" + C, Ot = (C) => {
    try {
      const Y = JSON.parse(t.store.get(Yt(C)) || "[]");
      return Array.isArray(Y) ? Y.filter((st) => st && /^[0-9a-f]{16}$/.test(st.id)) : [];
    } catch {
      return [];
    }
  };
  async function rt(C, Y) {
    var st;
    if (!b) {
      b = "Checking the player…", N = "", t.changed();
      try {
        const q = Y.tracks.split(/[\s,]+/).filter(Boolean).map((xe) => Number(xe.replace(/^#/, ""))), ht = (Y.explicit ?? "").split(/[\s,]+/).map((xe) => xe.replace(/^#/, "")).filter(Boolean).map(Number), bt = b2({ title: Y.title.trim(), subtitle: Y.subtitle.trim(), tracks: q, cover: (st = Y.cover) != null && st.trim() ? Number(Y.cover.trim().replace(/^#/, "")) : null, ...ht.length ? { explicit: ht } : {} });
        b = "Sign in your wallet…", t.changed();
        const Wt = { admin: C, hash: S2(bt), issued: t.now() }, zt = await t.sign(C, CL(Wt));
        b = "Making the player…", t.changed();
        const se = await t.json("/radio/gift/player", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ definition: bt, request: Wt, signature: zt }) }), ae = Ot(C).filter((xe) => xe.id !== se.id);
        ae.unshift({ id: se.id, title: se.title, tracks: se.tracks }), t.store.set(Yt(C), JSON.stringify(ae.slice(0, 30))), N = `${se.existing ? "That player already exists" : "Player made"} ✓ “${se.title}” · ${se.tracks} songs. Pick it below for a batch.`;
      } catch (q) {
        N = q.message || "Not made.";
      } finally {
        b = "", t.changed();
      }
    }
  }
  const L = (C, Y) => EL(C || location.origin + "/radio.html", Y), B = (C) => {
    try {
      const Y = JSON.parse(t.store.get(Zy(C)) || "[]");
      return Array.isArray(Y) ? Y.filter((st) => st && /^[0-9a-f]{16}$/.test(st.id) && Array.isArray(st.codes)) : [];
    } catch {
      return [];
    }
  }, wt = (C, Y) => t.store.set(Zy(C), JSON.stringify([...Y.filter((st) => st.codes.length), ...Y.filter((st) => !st.codes.length)].slice(0, 80))), St = (C) => !!C.view && C.view.status === "live" && C.view.copies.waiting + C.view.copies.claiming + C.view.copies.refunding === 0, Dt = (C, Y) => t.json(C, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(Y) });
  let Rt = 0;
  async function Gt(C) {
    const Y = B(C);
    for (const q of Y)
      if (!St(q))
        try {
          q.view = !q.view || q.view.status === "pending-deposit" ? await Dt("/radio/gift/batch/confirm", { id: q.id, ...q.txid ? { txid: q.txid } : {} }) : await t.json("/radio/gift/batch?id=" + q.id), q.error = void 0;
        } catch (ht) {
          q.error = ht.message;
        }
    try {
      const q = await t.json("/radio/gift/batches?creator=" + encodeURIComponent(C));
      for (const ht of (q == null ? void 0 : q.batches) ?? []) {
        const bt = Y.find((Wt) => Wt.id === ht.id);
        if (bt) {
          bt.error || (bt.view = ht);
          continue;
        }
        Y.push({ id: ht.id, codes: [], count: ht.count, amount: ht.amount, label: ht.label, player: ht.player, depositTo: "", deposit: ht.deposit, memo: ht.memo, at: 0, view: ht });
      }
    } catch {
    }
    const st = /* @__PURE__ */ new Map();
    for (const q of B(C)) (!st.has(q.id) || q.codes.length > st.get(q.id).codes.length) && st.set(q.id, q);
    for (const q of Y) {
      const ht = st.get(q.id);
      ht ? st.set(q.id, { ...ht, view: q.view ?? ht.view, error: q.error, txid: ht.txid ?? q.txid, codes: ht.codes.length >= q.codes.length ? ht.codes : q.codes, depositTo: ht.depositTo || q.depositTo }) : st.set(q.id, q);
    }
    wt(C, [...st.values()]), t.changed();
  }
  async function $t(C, Y) {
    const st = B(C).find((q) => q.id === Y);
    if (!(!st || !st.depositTo || b)) {
      b = "Approve the payment in your wallet…", N = "", t.changed();
      try {
        const q = await t.pay(C, st.depositTo, BigInt(st.deposit), st.memo), ht = B(C), bt = ht.find((Wt) => Wt.id === Y);
        bt && (bt.txid = q), wt(C, ht), N = "Paid ✓ Your links work as soon as the payment confirms (a few minutes).", b = "", Gt(C);
      } catch (q) {
        N = `${/cancel/i.test(q.message) ? "Payment cancelled." : q.message || "Not paid."} Your links are saved below. Tap Pay now when you are ready.`;
      } finally {
        b = "", t.changed();
      }
    }
  }
  async function mt(C, Y, st, q) {
    if (b) return;
    if (!Y.ok) {
      N = Y.reason, t.changed();
      return;
    }
    b = "Sign in your wallet…", N = "", t.changed();
    let ht = null;
    try {
      const bt = { creator: C, count: Y.count, amount: Y.amount.toString(), label: st, issued: t.now(), ...q ? { player: q } : {} }, Wt = await t.sign(C, YC(bt));
      b = "Making your links…", t.changed(), ht = await Dt("/radio/gift/batch", { request: bt, signature: Wt });
      const zt = B(C);
      zt.unshift({ id: ht.id, codes: ht.codes, count: Y.count, amount: ht.amount, label: st, player: q ?? null, depositTo: ht.depositTo, deposit: ht.deposit, memo: ht.memo, at: t.now() }), wt(C, zt);
    } catch (bt) {
      N = bt.message || "Not made.", b = "", t.changed();
      return;
    }
    b = "", t.changed(), await $t(C, ht.id);
  }
  async function Lt(C, Y, st) {
    if (!b) {
      b = "Sign in your wallet (nothing is spent)…", N = "", t.changed();
      try {
        const q = { creator: C, batch: Y, days: st, issued: t.now() }, ht = await t.sign(C, tT(q));
        b = "Extending…", t.changed();
        const bt = await Dt("/radio/gift/batch/extend", { request: q, signature: ht }), Wt = B(C);
        for (const zt of (bt == null ? void 0 : bt.batches) ?? []) {
          const se = Wt.find((ae) => ae.id === zt.id);
          se && (se.view = zt, se.error = void 0);
        }
        wt(C, Wt), N = bt != null && bt.extended ? `Extended ✓ ${bt.extended === 1 ? "That batch has" : `${bt.extended} batches have`} ${st} more days.` : "There was nothing live to extend.";
      } catch (q) {
        N = /cancel/i.test(q.message || "") ? "Cancelled. Nothing changed." : q.message || "Not extended.";
      } finally {
        b = "", t.changed();
      }
    }
  }
  const ye = (C) => Math.max(0, Math.ceil((C - t.now()) / 864e5));
  function X(C, Y) {
    const st = Y.filter((bt) => {
      var Wt;
      return ((Wt = bt.view) == null ? void 0 : Wt.status) === "live" && bt.view.copies.waiting > 0;
    });
    if (!st.length) return null;
    const q = Math.min(...st.map((bt) => bt.view.expires)), ht = Bt("p", "", "ppp-batch-extend");
    ht.append(Bt("span", `${st.length} live ${st.length === 1 ? "batch" : "batches"} · the first runs out in ${ye(q)} days. Extend ${st.length === 1 ? "it" : "them all"}: `));
    for (const bt of Xy) {
      const Wt = Tn(`+${bt} days`, () => void Lt(C, "all", bt), "tiny");
      Wt.disabled = !!b, ht.append(Wt);
    }
    return ht;
  }
  const A = () => _(!!ue.value, me.value, en.value);
  function _(C, Y, st) {
    const q = Y === "max" ? qC(C) : Number(Y), ht = N2(q, C), bt = Number(st);
    return !Number.isInteger(bt) || bt < 1 || bt > bc ? { ok: !1, reason: `Make 1 to ${bc} copies at a time.`, album: C, plays: q, amount: ht, count: bt } : ZC(ht) ? { ok: !0, reason: "", album: C, plays: q, amount: ht, count: bt, bill: WC(bt, ht, C) } : { ok: !1, reason: "Each copy must be 0.01 to 1 STX.", album: C, plays: q, amount: ht, count: bt };
  }
  const H = () => {
    var C;
    return ((C = t.batchDays) == null ? void 0 : C.call(t)) ?? JC;
  }, J = (C = A()) => {
    if (!C.ok) return C.reason;
    const Y = C.bill;
    return `Each copy: ${C.plays.toLocaleString()} paid plays (${kr(Y.holders)} to song holders, ${kr(Y.fees)} network fees)${C.album ? `, ${kr(Y.float)} for the album’s likes` : ""}, ${kr(Y.reserve)} kept so a listener can return what is left, + ${kr(Y.sendFee)} to send it = ${kr(Y.perCopy)} STX. ${C.count} copies = ${kr(Y.total)} STX, paid now in one payment. Copies nobody claims within ${H()} days come back to you, and you can extend that at any time.`;
  }, at = (C, Y) => Y.codes.map((st) => L(C, st)), xt = Bt("input");
  xt.type = "range", xt.min = String(w2), xt.max = String(Mp), xt.step = "10000", xt.value = String(j), xt.setAttribute("aria-label", "Gift amount");
  const It = Bt("p", "", "ppp-gift-amount"), dt = Tn("", () => {
    const C = t.main();
    C && Q(C);
  }, "primary"), et = () => {
    It.textContent = Ft(), dt.textContent = `Gift ${kr(j)} STX`;
  };
  xt.oninput = () => {
    j = BigInt(xt.value), et();
  };
  const Ft = () => `${kr(j)} STX · about ${hc(j).toLocaleString()} paid plays · you pay ${kr(j + xu)} STX with the network fee`;
  et();
  const qt = Bt("input");
  qt.maxLength = 60, qt.placeholder = "Title, e.g. Proof of Sound", qt.setAttribute("aria-label", "Player title");
  const Ke = Bt("input");
  Ke.maxLength = 80, Ke.placeholder = "Artist (optional)", Ke.setAttribute("aria-label", "Player subtitle");
  const le = Bt("textarea");
  le.rows = 3, le.placeholder = "Radio song numbers in play order, e.g. 1021, 1022, 1023", le.setAttribute("aria-label", "Songs");
  const be = Bt("input");
  be.placeholder = "Explicit songs (optional): their numbers, e.g. 1022. Never played unless asked for, with a warning", be.setAttribute("aria-label", "Explicit songs");
  const fe = Bt("input");
  fe.inputMode = "numeric", fe.placeholder = "Cover inscription number (optional), shown when the album loads", fe.setAttribute("aria-label", "Cover inscription");
  const ue = Bt("select");
  ue.setAttribute("aria-label", "Batch album");
  const me = Bt("select");
  me.setAttribute("aria-label", "Plays per copy");
  for (const C of [.../* @__PURE__ */ new Set([50, 100, 250, ...Rd])].sort((Y, st) => Y - st)) me.append(pc(`${C.toLocaleString()} plays`, String(C)));
  me.append(pc("Max (1 STX)", "max")), me.value = String(Rd[0]);
  const en = Bt("input");
  en.type = "number", en.min = "1", en.max = String(bc), en.value = "10", en.setAttribute("aria-label", "Copies");
  const D = Bt("input");
  D.maxLength = 40, D.placeholder = "Label, e.g. Opera launch", D.setAttribute("aria-label", "Batch label");
  const z = Bt("p", "", "ppp-mute"), W = () => {
    z.textContent = J();
  };
  for (const C of [ue, me, en])
    C.oninput = W, C.onchange = W;
  W();
  let R = null, ft = 0;
  async function Et() {
    ft = t.now();
    try {
      R = aT(await t.json("/radio/giveaway/players"));
    } catch {
      R = { ok: !1, text: "The wall could not be read just now." };
    }
    t.changed();
  }
  const Ut = (C, Y) => {
    var q;
    if (((q = Yy(B(C), t.now()).next) == null ? void 0 : q.n) !== Y.n) {
      N = "That batch is already made. Check again.", t.changed();
      return;
    }
    mt(C, _(!1, String(Y.plays), String(Y.count)), Y.label);
  };
  function Se(C) {
    var Wt;
    const Y = Yy(B(C), t.now()), st = Hp(), q = Bt("div", "", "ppp-drop");
    q.append(
      Bt("p", `The ${st.players.toLocaleString("en-GB")} players (admin) · ${Y.done} of ${st.batches} batches live`, "ppp-cyan"),
      Bt("p", `${st.tiers.map((zt) => `${zt.count} ${$i(zt.id).name}`).join(", ")}. ${st.batches} batches, ${kr(st.deposit)} STX in all, paid from this wallet. One batch at a time, top to bottom: each is a signature, then a payment. The links are saved on this device the moment they are made, so make every batch in this browser.`, "ppp-mute")
    );
    const ht = Bt("ol", "", "ppp-gift-list ppp-drop-steps");
    for (const zt of Y.steps) {
      const se = Bt("li"), ae = zt.state === "live" ? "✓" : zt.state === "touched" ? "!" : zt.state === "todo" ? "○" : "…";
      if (se.append(Bt("span", `${ae} ${zt.step.n}. ${$i(zt.step.tier).name} · ${zt.step.count} × ${zt.step.plays.toLocaleString("en-GB")} plays · ${kr(zt.step.deposit)} STX`, "t"), Bt("span", zt.detail, zt.state === "live" ? "ppp-ok" : zt.state === "touched" ? "ppp-warn" : "ppp-mute")), zt.state === "todo" && ((Wt = Y.next) == null ? void 0 : Wt.n) === zt.step.n) {
        const xe = Tn("Sign and pay", () => Ut(C, zt.step), "tiny");
        xe.disabled = !!b, se.append(xe);
      }
      if (zt.state === "unpaid" && zt.batch) {
        const xe = Tn("Pay now", () => void $t(C, zt.batch.id), "tiny");
        xe.disabled = !!b, se.append(xe);
      }
      ht.append(se);
    }
    q.append(ht);
    for (const zt of Y.problems) q.append(Bt("p", zt, "ppp-warn"));
    Y.ready ? q.append(
      Bt("p", `All ${st.batches} batches are live: ${Y.codes.length.toLocaleString("en-GB")} links, none claimed. Copy them, then in Terminal (in the xtrata-2.0 folder) run:  node scripts/load-players-wall.mjs`, "ppp-ok"),
      Dr("drop-copy", `Copy the ${Y.codes.length.toLocaleString("en-GB")} links`, () => Y.codes.join(`
`), "tiny", t.changed)
    ) : q.append(Bt("p", "The links can be copied for the wall once every batch is live.", "ppp-mute")), t.now() - ft > 6e4 && Et(), R && q.append(Bt("p", R.text, R.ok ? "ppp-ok" : "ppp-mute"));
    const bt = Tn("Check again", () => {
      Rt = t.now(), Gt(C), Et();
    }, "tiny");
    return bt.disabled = !!b, q.append(bt), q;
  }
  function we(C, Y, st) {
    const q = Y.view, ht = q == null ? void 0 : q.copies, bt = Y.error ? Y.error : !q || q.status === "pending-deposit" ? Y.txid ? "payment confirming…" : "waiting for your payment" : `${ht.claimed} of ${q.count} claimed${ht.refunding + ht.refunded ? ` · ${ht.refunded} refunded${ht.refunding ? `, ${ht.refunding} on their way` : ""}` : ""}`, Wt = Bt("li");
    if (Wt.append(Bt("span", `${Y.label || "Batch"} · ${Y.count} × ${kr(BigInt(Y.amount))} STX`, "t"), Bt("span", bt, "ppp-mute")), !Y.txid && Y.depositTo && (!q || q.status === "pending-deposit") && Wt.append(Tn("Pay now", () => void $t(C, Y.id), "tiny")), (q == null ? void 0 : q.status) === "live" && ht.waiting > 0) {
      Wt.append(Bt("span", `${ye(q.expires)} days left`, "ppp-mute"));
      for (const zt of Xy) {
        const se = Tn(`+${zt}`, () => void Lt(C, Y.id, zt), "tiny");
        se.title = `Extend this batch by ${zt} days (a signature, no payment)`, se.setAttribute("aria-label", `Extend ${Y.label || "this batch"} by ${zt} days`), se.disabled = !!b, Wt.append(se);
      }
    }
    if (Y.codes.length && (q == null ? void 0 : q.status) === "live") {
      const zt = at(st, Y);
      Wt.append(
        Dr("batch-copy:" + Y.id, "Copy all links", () => zt.join(`
`), "tiny", t.changed),
        Dr("batch-csv:" + Y.id, "Copy as CSV", () => ["copy,link", ...zt.map((se, ae) => `${ae + 1},${se}`)].join(`
`), "tiny", t.changed)
      );
    } else Y.codes.length || Wt.append(Bt("span", "links were made on another device", "ppp-mute"));
    return Wt;
  }
  const At = Bt("select");
  At.setAttribute("aria-label", "Plays in each copy");
  for (const C of [.../* @__PURE__ */ new Set([50, 100, 250, ...Rd])].sort((Y, st) => Y - st)) At.append(pc(`${C.toLocaleString()} plays`, String(C)));
  At.value = "50";
  const ke = Bt("input");
  ke.type = "number", ke.min = "1", ke.max = String(bc), ke.value = "10", ke.setAttribute("aria-label", "How many copies");
  const Jt = Bt("input");
  Jt.maxLength = 40, Jt.placeholder = "A note recipients see, e.g. Launch week (optional)", Jt.setAttribute("aria-label", "Note for recipients");
  const Qt = Bt("p", "", "ppp-mute");
  function de(C, Y, st) {
    const q = () => _(!0, At.value, ke.value), ht = () => {
      Qt.textContent = J(q());
    };
    for (const He of [At, ke])
      He.oninput = ht, He.onchange = ht;
    ht();
    const bt = () => (Jt.value.trim() || Y.title).replace(/[^ -~]/g, "").slice(0, 40), Wt = Tn("Sign, pay and make links", () => {
      mt(C, q(), bt(), Y.id);
    }, "primary");
    Wt.disabled = !!b;
    const zt = (He, Re) => {
      const je = Bt("label", He);
      return je.append(Re), je;
    }, se = [
      Bt("p", "Each copy is a link. Whoever opens it gets this album with its own plays, paid for by you. You pay for every copy now, in one payment; copies nobody claims come back to you when their time runs out, and you can extend that.", "ppp-mute"),
      zt("Plays in each ", At),
      zt("Copies ", ke),
      Jt,
      Qt,
      Wt
    ];
    t.now() - Rt > 3e4 && (Rt = t.now(), Gt(C));
    const ae = B(C).filter((He) => He.player === Y.id);
    if (ae.length) {
      const He = Bt("ul", "", "ppp-gift-list");
      for (const Re of ae.slice(0, 10)) He.append(we(C, Re, st));
      se.push(He);
    }
    const xe = X(C, B(C));
    return xe && se.push(xe), b && se.push(Bt("p", b, "ppp-cyan")), N && se.push(Bt("p", N, /✓/.test(N) ? "ppp-ok" : "ppp-warn")), se;
  }
  function $n(C) {
    var ht, bt;
    const Y = (ht = C.gate) == null ? void 0 : ht.gifts;
    if (!(Y != null && Y.enabled) || !Y.admin || ["off", "elsewhere", "unsupported"].includes(C.step)) return null;
    const st = t.main(), q = [Bt("p", "Make an album and fund copies of it to give away.", "ppp-mute")];
    if (!st)
      q.push(Bt("p", "Connect a Stacks wallet (Xverse or Leather) to make albums."), Tn("Connect Stacks wallet", Eu, "primary"));
    else if (Y.admin) {
      const Wt = Bt("div", "", "ppp-gift-admin"), zt = (Re, je) => {
        const yn = Bt("label", Re);
        return yn.append(je), yn;
      }, se = Ot(st);
      Wt.append(
        Bt("p", "Gift players (admin) · an album that comes with the gift", "ppp-cyan"),
        qt,
        Ke,
        le,
        fe,
        be,
        Tn("Sign and make player", () => void rt(st, { title: qt.value, subtitle: Ke.value, tracks: le.value, cover: fe.value, explicit: be.value }))
      );
      const ae = Tn("Sign, pay and make links", () => {
        mt(st, A(), D.value.trim(), ue.value || void 0);
      });
      ae.disabled = !!b;
      const xe = ue.value;
      ue.replaceChildren(pc("No album (starter copies)", ""), ...se.map((Re) => pc(`${Re.title} · ${Re.tracks} songs`, Re.id))), se.some((Re) => Re.id === xe) && (ue.value = xe), W(), Wt.append(
        Bt("p", `Prefunded batch (admin) · you pay up front, unclaimed copies come back to you after ${H()} days unless you extend`, "ppp-cyan"),
        zt("Album ", ue),
        zt("Plays each ", me),
        zt("Copies ", en),
        D,
        z,
        ae
      ), t.now() - Rt > 3e4 && (Rt = t.now(), Gt(st));
      const He = B(st);
      if (He.length) {
        const Re = Bt("ul", "", "ppp-gift-list");
        for (const yn of He.slice(0, 20)) Re.append(we(st, yn, ((bt = C.gate) == null ? void 0 : bt.radioUrl) ?? null));
        Wt.append(Re);
        const je = X(st, He);
        je && Wt.append(je);
      }
      Wt.append(Se(st)), q.push(Wt);
    }
    return b && q.push(Bt("p", b, "ppp-cyan")), N && q.push(Bt("p", N, /✓/.test(N) ? "ppp-ok" : "ppp-warn")), nt.replaceChildren(...q), nt;
  }
  return { banner: tt, funder: it, renderFold: $n, copies: de, liveGift: i, incomingAlbum: c, incomingStarter: a, setAside: h, pendingCode: () => e && !e.done && (!e.view || e.view.status === "live") ? e.code : null, inProgress: M };
}
const uT = [
  { value: "recent", label: "Recently played" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title A–Z" }
];
function dT(t) {
  if (!Array.isArray(t)) return [];
  const e = [];
  for (const n of t) {
    if (!n || !Number.isSafeInteger(n.slot) || n.slot < 1 || typeof n.address != "string") continue;
    const r = n.player, s = r && typeof r.id == "string" && typeof r.title == "string" && Array.isArray(r.tracks) ? r : null;
    s && e.push({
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
  return e;
}
const fT = (t) => {
  var e, n, r;
  return [(e = t.player) == null ? void 0 : e.title, (n = t.player) == null ? void 0 : n.subtitle, t.label, `#${t.slot}`, ...(((r = t.player) == null ? void 0 : r.tracks) ?? []).filter((s) => !s.hidden).flatMap((s) => [s.title, s.artist])].filter(Boolean).join(" ").toLowerCase();
};
function hT(t, e) {
  const n = e.query.toLowerCase().split(/\s+/).filter(Boolean), r = t.filter((o) => (!e.pinnedOnly || e.pins.has(o.slot)) && (() => {
    const i = fT(o);
    return n.every((c) => i.includes(c));
  })()), s = {
    recent: (o, i) => (e.recents[i.slot] ?? 0) - (e.recents[o.slot] ?? 0) || i.slot - o.slot,
    newest: (o, i) => i.slot - o.slot,
    oldest: (o, i) => o.slot - i.slot,
    title: (o, i) => {
      var c, a;
      return (((c = o.player) == null ? void 0 : c.title) ?? "").localeCompare(((a = i.player) == null ? void 0 : a.title) ?? "") || o.slot - i.slot;
    }
  };
  return r.sort((o, i) => Number(e.pins.has(i.slot)) - Number(e.pins.has(o.slot)) || s[e.sort](o, i));
}
function pT(t, e = 100) {
  const n = Object.entries(t).sort((r, s) => s[1] - r[1]).slice(0, e);
  return Object.fromEntries(n.map(([r, s]) => [Number(r), s]));
}
const yh = /* @__PURE__ */ new Set(), Oc = (t) => (yh.add(t), () => {
  yh.delete(t);
}), $u = () => {
  for (const t of [...yh])
    try {
      t();
    } catch {
    }
}, Jy = "xtrata:al-thumb:v1:", Up = "-", gc = 96, gT = 24 * 1024 * 1024, Qn = /* @__PURE__ */ new Map(), Qy = /* @__PURE__ */ new Set(), mh = [];
let Xd = !1, Kd;
const Dc = (t, e) => {
  try {
    if (e === void 0) return window.localStorage.getItem(Jy + t);
    window.localStorage.setItem(Jy + t, e);
  } catch {
  }
  return null;
};
function Op(t) {
  return new Promise((e) => {
    var n;
    try {
      const r = document.createElement("canvas"), s = (n = r.getContext) == null ? void 0 : n.call(r, "2d");
      if (!s) return e(t);
      const o = new Image(), i = setTimeout(() => e(t), 8e3);
      o.onload = () => {
        clearTimeout(i);
        try {
          const c = Math.min(o.naturalWidth, o.naturalHeight);
          if (!c) return e(t);
          r.width = r.height = gc, s.fillStyle = "#143a40", s.fillRect(0, 0, gc, gc), s.drawImage(o, (o.naturalWidth - c) / 2, (o.naturalHeight - c) / 2, c, c, 0, 0, gc, gc), e(r.toDataURL("image/jpeg", 0.82));
        } catch {
          e(t);
        }
      }, o.onerror = () => {
        clearTimeout(i), e(t);
      }, o.src = t;
    } catch {
      e(t);
    }
  });
}
async function yT(t) {
  var a, d, h, u, g;
  const e = await fetch("/inscription/" + t, { signal: AbortSignal.timeout(6e4) }), n = (e.headers.get("content-type") || "").toLowerCase();
  if (!e.ok)
    return await ((a = e.body) == null ? void 0 : a.cancel()), null;
  if (n.startsWith("image/"))
    return await ((d = e.body) == null ? void 0 : d.cancel()), "/inscription/" + t;
  if (!n.includes("text/html"))
    return await ((h = e.body) == null ? void 0 : h.cancel()), "";
  let r = "", s = 0;
  const o = (w) => {
    let v = 0;
    for (; ; ) {
      const y = r.slice(v).search(/<img\b/i);
      if (y < 0)
        return r = w ? "" : r.slice(Math.max(0, r.length - 4)), null;
      const E = v + y, U = r.indexOf(">", E);
      if (U < 0)
        return r = r.slice(E), null;
      const F = r.slice(E, U + 1), k = F.match(/\bsrc="(data:image\/[^"]+)"/i);
      if (k) return k[1].replace(/&amp;/g, "&");
      const $ = F.match(/\bsrc=["'](?:https?:\/\/(?:radio\.)?xtrata\.xyz)?\/inscription\/(\d{1,9})["']/i);
      if ($) return "/inscription/" + $[1];
      v = U + 1;
    }
  }, i = (g = (u = e.body) == null ? void 0 : u.getReader) == null ? void 0 : g.call(u);
  if (!i)
    return r = await e.text(), o(!0) ?? "";
  const c = new TextDecoder();
  for (; ; ) {
    const { done: w, value: v } = await i.read();
    if (w) break;
    s += v.byteLength, r += c.decode(v, { stream: !0 });
    const y = o(!1);
    if (y)
      return await i.cancel(), y;
    if (s > gT)
      return await i.cancel(), null;
  }
  return r += c.decode(), o(!0) ?? "";
}
async function mT() {
  if (!Xd) {
    Xd = !0;
    try {
      for (; mh.length; ) {
        const t = mh.shift();
        if (!Qn.has(t))
          try {
            const e = await yT(t);
            if (e === null) continue;
            if (!e) {
              Qn.set(t, ""), Dc(t, Up), $u();
              continue;
            }
            const n = await Op(e);
            Qn.set(t, n), n.startsWith("data:image/jpeg") && Dc(t, n), $u();
          } catch {
          }
      }
    } finally {
      Xd = !1;
    }
  }
}
function uo(t, e) {
  if (e && !Qn.get(t) ? (Qn.set(t, e), Op(e).then((r) => {
    r !== e && (Qn.set(t, r), r.startsWith("data:image/jpeg") && Dc(t, r), $u());
  })) : e === "" && !Qn.has(t) && Qn.set(t, ""), Qn.has(t)) return Qn.get(t);
  const n = Dc(t);
  if (n != null) {
    const r = n === Up ? "" : n;
    return Qn.set(t, r), r;
  }
  return Qy.has(t) || (Qy.add(t), mh.push(t), Kd || (Kd = setTimeout(() => {
    Kd = void 0, mT();
  }, 1200))), "";
}
function Nl(t) {
  if (Qn.has(t)) return Qn.get(t);
  const e = Dc(t);
  if (e == null) return null;
  const n = e === Up ? "" : e;
  return Qn.set(t, n), n;
}
const Yd = /* @__PURE__ */ new Map(), qd = /* @__PURE__ */ new Set();
function ba(t) {
  return !t || !Number.isSafeInteger(t) || t < 0 ? "" : Yd.has(t) ? Yd.get(t) : (qd.has(t) || (qd.add(t), fetch("/inscription/" + t, { signal: AbortSignal.timeout(2e4) }).then(async (e) => {
    var r, s, o, i;
    const n = (e.headers.get("content-type") || "").toLowerCase();
    if (!e.ok)
      throw await ((r = e.body) == null ? void 0 : r.cancel()), new Error("no cover");
    return n.startsWith("image/") ? (await ((s = e.body) == null ? void 0 : s.cancel()), "/inscription/" + t) : n.includes("text/html") ? (((o = (await e.text()).match(/<img[^>]+src="(data:image\/[^"]+)"/i)) == null ? void 0 : o[1]) ?? "").replace(/&amp;/g, "&") : (await ((i = e.body) == null ? void 0 : i.cancel()), "");
  }).then((e) => {
    Yd.set(t, e), $u();
  }).catch(() => {
    qd.delete(t);
  })), "");
}
const ga = 12, wT = 5e3, ur = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, ya = (t, e, n = "") => {
  const r = ur("button", t, n);
  return r.type = "button", r.onclick = e, r;
};
function bT(t) {
  let e, n = [], r = 0, s = !1, o = !1, i = -1 / 0, c = "", a = "recent", d = !1, h = ga;
  const u = ur("div", "", "ppp-shelf-box");
  Oc(() => t.changed());
  const g = (P) => "xtrata.radio.shelf.pins.v1:" + P, w = (P) => "xtrata.radio.shelf.recent.v1:" + P, v = (P, ot) => {
    try {
      return JSON.parse(t.store.get(P) || "null") ?? ot;
    } catch {
      return ot;
    }
  }, y = (P) => new Set(v(g(P), []).filter((ot) => Number.isSafeInteger(ot))), E = (P) => {
    const ot = v(w(P), {}), Q = {};
    for (const [Yt, Ot] of Object.entries(ot)) Number.isSafeInteger(Number(Yt)) && typeof Ot == "number" && (Q[Number(Yt)] = Ot);
    return Q;
  };
  async function U(P) {
    if (!s) {
      s = !0, o = !1;
      try {
        const ot = [];
        let Q = 0, Yt = 0;
        for (let Ot = 0; Ot < wT / 100 + 1; Ot++) {
          const rt = await t.json(`/radio/gift/shelf?root=${encodeURIComponent(P)}&after=${Q}&limit=100`);
          if (ot.push(...dT(rt == null ? void 0 : rt.shelf)), Yt = Number(rt == null ? void 0 : rt.total) || ot.length, !(rt != null && rt.next) || !Number.isSafeInteger(rt.next)) break;
          Q = rt.next;
        }
        P === e && (n = ot, r = Yt, i = t.now());
      } catch {
        o = !0;
      } finally {
        s = !1, t.changed();
      }
    }
  }
  const F = () => {
    i = -1 / 0;
  }, k = ur("input");
  k.type = "search", k.placeholder = "Search title, artist or #", k.setAttribute("aria-label", "Search your albums"), k.oninput = () => {
    c = k.value, h = ga, t.changed();
  };
  const $ = ur("select");
  $.setAttribute("aria-label", "Sort albums");
  for (const P of uT) {
    const ot = document.createElement("option");
    ot.value = P.value, ot.textContent = P.label, $.append(ot);
  }
  $.onchange = () => {
    a = $.value, h = ga, t.changed();
  };
  const M = ya("", () => {
    d = !d, h = ga, t.changed();
  }, "tiny"), tt = ur("div", "", "ppp-shelf-tools");
  tt.append(k, $, M);
  const it = ur("div"), nt = ur("div");
  function j(P) {
    const ot = P.step === "off" || P.step === "elsewhere" ? void 0 : P.root;
    if (ot !== e && (e = ot, n = [], r = 0, i = -1 / 0, h = ga), !ot || P.walletCannotAlbums) return null;
    if (!s && t.now() - i > 5 * 6e4 && U(ot), !n.length)
      return o ? (nt.replaceChildren(ur("p", "Could not read your albums right now. They are safe in your wallet.", "ppp-warn"), ya("Try again", () => {
        i = -1 / 0, t.changed();
      }, "quiet")), u.replaceChildren(nt), u) : null;
    const Q = y(ot), Yt = E(ot), Ot = hT(n.filter((L) => {
      var B;
      return !((B = t.archived) != null && B.call(t, L.player.id));
    }), { query: c, sort: a, pinnedOnly: d, pins: Q, recents: Yt });
    k.value !== c && (k.value = c), $.value = a, M.textContent = d ? "★ Pinned only" : "☆ Pinned only", M.setAttribute("aria-pressed", String(d));
    const rt = [];
    if (P.slot > 0 && rt.push(ya("← My player", () => t.open(0), "quiet")), !Ot.length) rt.push(ur("p", "No album matches that.", "ppp-mute"));
    else {
      const L = ur("ul", "", "ppp-shelf-list");
      for (const B of Ot.slice(0, h)) {
        const wt = ur("li", "", B.slot === P.slot ? "now" : ""), St = Q.has(B.slot), Dt = ya(St ? "★" : "☆", () => {
          const _ = new Set(Q);
          St ? _.delete(B.slot) : _.add(B.slot), t.store.set(g(ot), JSON.stringify([..._])), t.changed();
        }, "tiny");
        Dt.setAttribute("aria-label", St ? `Unpin ${B.player.title}` : `Pin ${B.player.title}`);
        const Rt = [B.player.subtitle, `${$r(B.player).length} ${$r(B.player).length === 1 ? "song" : "songs"}`, B.state === "sending" ? "arriving…" : ""].filter(Boolean).join(" · "), Gt = B.slot === P.slot, $t = ya(Gt ? "Playing" : "Select", () => {
          t.store.set(w(ot), JSON.stringify(pT({ ...Yt, [B.slot]: t.now() }))), t.open(B.slot);
        }, Gt ? "tiny ppp-pick" : "tiny primary ppp-pick");
        $t.disabled = Gt, $t.setAttribute("aria-label", Gt ? `${B.player.title}, playing now` : `Open ${B.player.title}`);
        const mt = $r(B.player)[0], Lt = B.player.cover ?? (mt == null ? void 0 : mt.id), ye = Lt ? uo(String(Lt)) : "", X = ur("span", "", "ppp-shelf-art");
        if (ye) {
          const _ = document.createElement("img");
          _.src = ye, _.alt = "", _.decoding = "async", X.append(_);
        } else X.textContent = "💿";
        const A = ur("span", "", "ppp-shelf-txt");
        A.append(ur("span", B.player.title, "t"), ur("span", Rt, "ppp-mute")), wt.append(Dt, X, A, $t), L.append(wt);
      }
      rt.push(L), Ot.length > h && rt.push(ya(`Show more (${Ot.length - h} left)`, () => {
        h += ga, t.changed();
      }, "quiet"));
    }
    return o && rt.push(ur("p", "Could not refresh your albums just now. This is the last list read.", "ppp-mute")), it.replaceChildren(...rt), u.firstChild !== tt && u.replaceChildren(tt, it), u;
  }
  return { render: j, invalidate: F, count: () => r || n.length, latest: () => {
    if (!e || !n.length) return null;
    const P = E(e), ot = [...n].filter((Q) => Q.player).sort((Q, Yt) => (P[Yt.slot] ?? 0) - (P[Q.slot] ?? 0) || Yt.slot - Q.slot)[0];
    return ot ? { slot: ot.slot, title: ot.player.title } : null;
  }, all: () => n };
}
const tm = "http://www.w3.org/2000/svg", ST = [
  ["#ececec", "M17 65 18 66V191L243 192 424 391H427L609 192H729L730 191H833V66L834 65 833 64H558L426 209H424L292 64H18zM29 119 32 117 271 118 423 284H428L580 118H794L795 117 820 118 822 120V179L821 180H603L428 372 424 373 248 180H31L30 179zM29 77 31 75 287 76 425 227 447 205 564 76 816 75 822 77V105L820 107H582L574 107 426 268H424L277 107H31L29 105z"],
  ["#3a7db5", "M812 193 809 197 760 238H620L605 253 589 272 436 439 541 555 621 641H759L764 643 809 681 825 682 826 681 822 676 784 645V643L792 641H837L758 555 753 552H742L640 440V437L734 333 741 326 755 325 807 268 836 239V238H784L783 235 791 227 828 196V194L826 193zM657 326H719L720 329 667 387H664V390L625 433 621 439 674 498 704 529 721 549 720 552H657L555 441 556 437zM626 251H802L803 254 748 313H651L537 438V440L648 562 652 565H750L797 616 804 625 803 628H627L455 441V439L463 429zM23 193 34 205 69 235 68 238H15V239L19 241 94 323 101 326H110L211 436V440L113 548 109 552H99L94 554 17 638 16 641H63L67 643V645L28 678 26 681 27 682 43 681 90 641H230L309 556 354 505 384 474 399 456 406 450 414 441V439L231 238H92L41 196 40 193zM136 326H193L195 327 295 437V442L279 458 194 552H131L130 549 230 439 179 381 174 377 132 331V328zM49 251H226L344 380 395 438V442L224 628H48L47 625 101 565H199L299 457 314 439 300 422 199 313H103L48 255z"],
  ["#e98a32", "M834 687 831 684H822L817 686 812 684 811 685H606L427 490 423 491 413 501 246 685H28L27 684 18 685 17 689 18 791H288L291 790 424 644H427L562 791H831L833 790zM30 700 32 697H252L424 509H427L597 695 601 697H818L821 701V775L819 778H567L460 660 427 626 422 627 411 638 284 778H32L30 773z"]
];
function Iu(t = "", e = !1) {
  const n = document.createElementNS(tm, "svg");
  n.setAttribute("viewBox", "0 40 850 770"), n.setAttribute("aria-hidden", "true"), t && n.setAttribute("class", t);
  for (const [r, s] of ST) {
    const o = document.createElementNS(tm, "path");
    o.setAttribute("fill-rule", "evenodd"), o.setAttribute("fill", e ? "currentColor" : r), o.setAttribute("d", s), n.append(o);
  }
  return n;
}
const Ne = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Xn = (t, e, n, r = !1) => {
  const s = Ne("button", t, e);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, P2 = (t) => t.toLocaleString(), em = { gift: ["Picked", "Passkey", "Listen"], fresh: ["Welcome", "Passkey", "Listen"] }, xT = (t) => t === "gift" || t === "new" ? 1 : t === "arriving" ? 2 : t === "landed" ? 3 : -1;
function Lu(t, e) {
  const n = Ne("ol", "al-steps");
  return n.setAttribute("aria-label", e >= t.length ? "All steps done" : `Step ${e + 1} of ${t.length}: ${t[e]}`), t.forEach((r, s) => {
    const o = Ne("li", s < e ? "is-done" : s === e ? "is-now" : "");
    o.append(Ne("i", "", s < e ? "✓" : String(s + 1)), Ne("span", "", r)), n.append(o);
  }), n;
}
function vT() {
  const t = Ne("div", "tier-disc tier-disc--mid");
  return t.dataset.tier = "mystery", t.setAttribute("role", "img"), t.setAttribute("aria-label", "A player waiting to be opened"), t.append(Ne("span", "tier-disc__mark", "?")), t;
}
const Zn = {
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
}, kT = (t) => t ? `Disc ${t} is yours` : Zn.gift.title, AT = (t, e, n = !1) => n ? "What is inside? Play it to find out." : t ? `${P2(t)} plays inside. Every play pays the artist.` : "Every play pays the artist.", ET = (t) => t ? `${P2(t)} plays. Every one pays the artist.` : "Every play pays the artist.";
function nm(t, e = !1) {
  const n = Ne("div", "al-now" + (e ? " al-now--big" : "")), r = Ne("img", "al-now__art");
  r.src = t.art, r.alt = "";
  const s = Ne("div", "al-now__t");
  s.append(Ne("b", "", t.title || "Playing now"), Ne("span", "", t.artist));
  const o = Ne("i", "al-now__eq" + (t.playing ? " is-on" : ""));
  return o.setAttribute("aria-hidden", "true"), o.append(Ne("s"), Ne("s"), Ne("s")), n.append(r, s, o), n.setAttribute("role", "group"), n.setAttribute("aria-label", `${t.playing ? "Playing" : "Starting"}: ${t.title || "your first song"}${t.artist ? ` by ${t.artist}` : ""}`), n;
}
const $T = (t) => t ? `You got a ${t.name} player` : Zn.landed.title;
function IT(t, e = !0) {
  const n = Ne("div", "tier-disc" + (e ? " tier-disc--big" : ""));
  return n.dataset.tier = t.id, n.setAttribute("role", "img"), n.setAttribute("aria-label", `${t.name} player`), n.append(Ne("span", "tier-disc__mark", t.mark)), n;
}
function LT(t) {
  const e = document.documentElement;
  let n = !1;
  return {
    showing: () => n,
    /** `albumActive`: the album view owns the mount right now, so this view only steps aside and touches nothing. */
    render(r, s = !1) {
      var h, u;
      if (!r) {
        n && !s && (t.hidden = !0, t.replaceChildren(), delete e.dataset.view, delete e.dataset.asking), n = !1, delete e.dataset.welcome;
        return;
      }
      n = !0, e.dataset.view = "album", e.dataset.welcome = r.mode, r.asking ? e.dataset.asking = "1" : delete e.dataset.asking;
      const o = Ne("header", "al-top"), i = Ne("a", "al-brand");
      i.href = "/radio", i.append(Iu("al-logo"), Ne("span", "", "Xtrata "), Ne("b", "", "Music")), o.append(i);
      const c = Ne("div", "al-body al-body--welcome"), a = Ne("div", "al-welcome"), d = r.mode;
      if (d === "checking")
        a.append(Ne("p", "al-welcome-wait", Zn.checking));
      else {
        const g = xT(d);
        g >= 0 && a.append(Lu(d === "new" ? em.fresh : em.gift, g)), r.tier && (d === "landed" || d === "back" || d === "empty") ? a.append(IT(r.tier)) : d === "gift" || d === "arriving" ? a.append(vT()) : d === "new" && a.append(Iu("al-hero-mark"));
        const w = r.now && (d === "gift" || d === "arriving" || d === "landed") ? r.now : null, v = d === "new" && !!r.installed;
        if (a.append(Ne("h1", "", d === "landed" ? $T(r.tier) : d === "back" && r.tier ? `Your ${r.tier.name} player` : d === "gift" ? kT(r.spot) : v ? Zn.installedNew.title : Zn[d].title)), w && d === "arriving" ? a.append(nm(w, !0)) : a.append(Ne("p", "", d === "gift" ? AT(r.plays, r.from, r.mystery) : d === "landed" ? ET(r.plays) : v ? Zn.installedNew.body : Zn[d].body)), w && d !== "arriving" && a.append(nm(w)), r.status.length) {
          const y = Ne("div", "al-status");
          y.setAttribute("role", "status"), y.append(...r.status), a.append(y);
        }
        if (r.asking) a.append(Ne("p", "al-hint al-hint--ask", Zn.asking));
        else if (d === "back" && r.claimNew) {
          const y = Zn.backClaim;
          a.append(Ne("p", "al-hint", y.body)), r.canStart && r.replaceOld ? a.append(Xn("al-primary", y.replace, r.replaceOld, r.busy), Ne("p", "al-hint", y.replaceHint), Xn("al-link", y.both, r.claimNew, r.busy), Xn("al-link", y.unlock, r.unlock, r.busy)) : r.canStart && a.append(Xn("al-primary", y.primary, r.claimNew, r.busy), Ne("p", "al-hint", y.hint), Xn("al-link", y.unlock, r.unlock, r.busy)), a.append(Xn("al-link", Zn.back.full, r.full));
        } else if (d === "gift") {
          const y = Zn.gift;
          if (r.canStart) {
            const E = Xn("al-primary" + (r.intro ? " al-primary--play" : ""), r.intro ? y.play : y.primary, r.start, r.busy);
            a.append(E, Ne("p", "al-hint", y.hint));
          }
          r.canStart ? a.append(Xn("al-link", y.returning, r.returning, r.busy)) : a.append(Xn("al-link", y.full, r.full));
        } else if (d === "new" && r.installed) {
          const y = Zn.installedNew;
          r.canStart && a.append(Xn("al-primary", y.primary, r.returning, r.busy), Ne("p", "al-hint", y.hint), Xn("al-link", y.fresh, r.start, r.busy)), a.append(Xn("al-link", Zn.new.full, r.full));
        } else if (d === "new" || d === "back") {
          const y = Zn[d];
          r.canStart && a.append(Xn("al-primary", y.primary, d === "back" ? r.unlock : r.start, r.busy), Ne("p", "al-hint", y.hint)), r.canStart && a.append(Xn("al-link", y.returning, r.returning, r.busy)), a.append(Xn("al-link", y.full, r.full));
        } else if (d === "landed") {
          if (a.append(Xn("al-primary", (h = r.now) != null && h.playing ? Zn.landed.playing : Zn.landed.primary, r.full)), (u = r.albums) != null && u.length && !r.now) {
            a.append(Ne("p", "al-hint", "Or start with an album that comes with your player:"));
            for (const y of r.albums) {
              const E = Xn("al-album", "", y.run);
              if (y.cover) {
                const F = Ne("img", "al-album__art");
                F.src = y.cover, F.alt = "", E.classList.add("al-album--art"), E.append(F);
              }
              const U = Ne("span", "al-album__t");
              U.append(Ne("b", "", y.title), Ne("span", "", y.by)), E.append(U), a.append(E);
            }
          }
        } else d === "empty" && a.append(Xn("al-primary", Zn.empty.primary, r.restock), Xn("al-link", Zn.empty.full, r.full));
      }
      c.append(a), t.hidden = !1, t.replaceChildren(o, c);
    }
  };
}
const CT = 20, TT = ["Album", "Passkey", "Listen"], er = (t, e = 22, n = !1) => `<svg width="${e}" height="${e}" viewBox="0 0 24 24" ${n ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${t}</svg>`, Nn = {
  grid: er('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'),
  heart: er('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
  heartOn: er('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', 22, !0),
  prev: er('<rect x="5" y="6" width="2.4" height="12" rx="1"/><path d="M19 6.5v11a.8.8 0 0 1-1.2.7L9.5 12.7a.8.8 0 0 1 0-1.4l8.3-5.5a.8.8 0 0 1 1.2.7z"/>', 26, !0),
  next: er('<rect x="16.6" y="6" width="2.4" height="12" rx="1"/><path d="M5 6.5v11a.8.8 0 0 0 1.2.7l8.3-5.5a.8.8 0 0 0 0-1.4L6.2 5.8A.8.8 0 0 0 5 6.5z"/>', 26, !0),
  play: er('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 26, !0),
  playSmall: er('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 20, !0),
  pause: er('<rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/>', 26, !0),
  eq: er('<rect x="4" y="10" width="3" height="10" rx="1"/><rect x="10.5" y="5" width="3" height="15" rx="1"/><rect x="17" y="12" width="3" height="8" rx="1"/>', 16, !0),
  down: er('<path d="M6 9l6 6 6-6"/>', 18),
  right: er('<path d="M9 6l6 6-6 6"/>', 16),
  close: er('<path d="M6 6l12 12M18 6L6 18"/>', 20),
  gift: er('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M3.5 13h17M12 9v11M12 9c-1.5-3-5-3.5-5-1.2C7 9 9.5 9 12 9zM12 9c1.5-3 5-3.5 5-1.2C17 9 14.5 9 12 9z"/>', 18),
  radio: er('<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M7 9l10-5"/><circle cx="15.5" cy="14.5" r="2.5"/><path d="M6 13h4M6 16h4"/>', 18),
  device: er('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>', 18),
  flip: er('<path d="M7 7h11l-3-3M17 17H6l3 3"/>', 16),
  info: er('<circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v5h1"/>', 18)
};
function vt(t, e = {}, ...n) {
  const r = document.createElement(t);
  for (const [s, o] of Object.entries(e))
    o == null || o === !1 || (s === "class" ? r.className = String(o) : s === "html" ? r.innerHTML = String(o) : s.startsWith("on") && typeof o == "function" ? r[s.toLowerCase()] = o : s === "disabled" ? r.disabled = !!o : r.setAttribute(s, o === !0 ? "" : String(o)));
  for (const s of n) s != null && s !== !1 && r.append(s);
  return r;
}
const lr = (t, ...e) => vt("button", { type: "button", ...t }, ...e), Bl = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`, yc = (t, e, n) => `${t.toLocaleString()} ${t === 1 ? e : n}`, NT = { music: "My music", device: "This device", gifts: "Albums (admin)" }, BT = { music: [".ppp-shelf"], device: [".ppp-wallets", ".ppp-recent", ".ppp-more"], gifts: [".ppp-gifts"] };
function rm(t, e, n = {}) {
  const r = !!n.list;
  let s = null, o = "", i = !1;
  const c = document.documentElement;
  function a(b) {
    var K, P, ot;
    if (!b || !Number.isSafeInteger(b)) return "";
    const N = (ot = (P = (K = e.radio()) == null ? void 0 : K.getState) == null ? void 0 : P.call(K)) == null ? void 0 : ot.albumCover;
    return N != null && N.url && Number(N.tokenId) === b ? N.url : ba(b);
  }
  Oc(() => j());
  function d(b) {
    var K;
    o = b, b ? c.dataset.sheet = b : delete c.dataset.sheet;
    const N = document.querySelector(".side");
    if (b && b !== "more") {
      for (const Q of BT[b]) {
        const Yt = N == null ? void 0 : N.querySelector(Q);
        Yt && (Yt.open = !0);
      }
      const P = document.getElementById("sheetTitle");
      P && (P.textContent = NT[b]);
      const ot = document.getElementById("sheetExtra");
      ot && ot.replaceChildren(...b === "music" ? [u()] : []), (K = N == null ? void 0 : N.scrollTo) == null || K.call(N, { top: 0 });
    }
    j();
  }
  const h = r ? null : document.getElementById("sheetClose");
  h && (h.onclick = () => d("")), r || document.addEventListener("keydown", (b) => {
    b.key === "Escape" && o && c.dataset.view === "album" && d("");
  });
  const u = () => lr(
    { class: "al-row", onClick: () => {
      d(""), e.openPlayer();
    } },
    vt("span", { class: "al-row-i", html: Nn.radio }),
    vt("span", { class: "al-row-t" }, vt("b", {}, "Xtrata Radio"), vt("small", {}, "Every song on-chain · FM, liked, all")),
    vt("span", { class: "al-row-go", html: Nn.right })
  );
  let g = null, w = !1;
  const v = () => {
    var N;
    const b = e.radio();
    w || !(b != null && b.subscribe) || (w = !0, b.subscribe((K) => {
      g = K, (s == null ? void 0 : s.mode) === "open" && j();
    }), g = ((N = b.getState) == null ? void 0 : N.call(b)) ?? null);
  };
  r || setInterval(() => {
    var P, ot;
    if ((s == null ? void 0 : s.mode) !== "open" || !(g != null && g.playing)) return;
    const b = (ot = (P = e.radio()) == null ? void 0 : P.getPosition) == null ? void 0 : ot.call(P), N = t.querySelector(".al-bar > i"), K = t.querySelectorAll(".al-times span");
    !b || !N || (N.style.width = b.duration ? `${Math.min(100, b.current / b.duration * 100)}%` : "0%", K.length === 2 && (K[0].textContent = Bl(b.current || 0), K[1].textContent = b.duration ? Bl(b.duration) : "–:––"));
  }, 500);
  let y = "", E = null;
  function U(b, N, K = {}) {
    const P = K.song || a(b.cover), Q = [P ? vt("img", { src: P, alt: K.song ? "Song artwork" : `${b.title} cover` }) : vt("div", { class: "al-cover-fallback" }, vt("b", {}, b.title), b.subtitle ? vt("span", {}, b.subtitle) : null), K.paused ? vt("span", { class: "al-paused" }, vt("i", { html: Nn.pause.replace(/width="\d+" height="\d+"/, 'width="14" height="14"') }), "Paused") : null], Yt = "al-cover" + (N ? "" : " al-cover--small") + (K.paused ? " is-paused" : "");
    return K.flip ? (Q.push(vt("span", { class: "al-flip", "aria-hidden": "true", html: Nn.flip })), lr({ class: Yt + " is-flippable", "aria-label": K.flipped ? "Show this song’s artwork" : `Show the ${b.title} cover`, onClick: K.flip }, ...Q)) : vt("div", { class: Yt }, ...Q);
  }
  function F(b) {
    return b.plays === null || b.plays === void 0 ? vt("span", { class: "al-chip al-chip--quiet" }, b.playsComing ? "Plays on their way…" : "…") : b.plays === 0 ? vt("span", { class: "al-chip al-chip--out" }, b.playsComing ? "Plays on their way…" : "No plays left") : vt("span", { class: "al-chip" + (b.plays <= CT ? " al-chip--low" : "") }, `${yc(b.plays, "play", "plays")} left`);
  }
  function k(b) {
    const N = b.player, K = N.tracks.filter((ot) => !ot.hidden), P = [];
    return b.step !== void 0 && P.push(Lu(TT, b.step)), b.mode === "arrive" && b.from && P.push(vt("p", { class: "al-from" }, vt("span", { html: Nn.gift }), vt("span", {}, vt("b", {}, b.from), " sent you an album"))), P.push(U(N, !0)), P.push(vt(
      "div",
      { class: "al-intro" },
      vt("h1", {}, N.title),
      N.subtitle ? vt("p", { class: "al-artist" }, N.subtitle) : null,
      K.length ? vt("p", { class: "al-songline" }, K.map((ot) => ot.title || `#${ot.id}`).join(" · ")) : null,
      vt("span", { class: "al-chip" }, [yc(K.length, "song", "songs"), b.offered ? yc(b.offered, "play", "plays") : ""].filter(Boolean).join(" · "))
    )), b.status.length && P.push(vt("div", { class: "al-status", role: "status" }, ...b.status)), P.push(vt("div", { class: "al-grow" })), b.asking ? P.push(vt("p", { class: "al-hint al-hint--ask" }, "Continue in the box below.")) : b.primary && P.push(lr({ class: "al-primary", onClick: b.primary.run, disabled: b.busy }, vt("span", { html: Nn.playSmall }), b.primary.label)), b.hint && !b.asking && P.push(vt("p", { class: "al-hint" }, b.hint)), b.secondary && !b.asking && P.push(lr({ class: "al-link", onClick: b.secondary.run, disabled: b.busy }, b.secondary.label)), P;
  }
  function $(b, N) {
    const { songs: K, current: P, started: ot, own: Q, out: Yt, waiting: Ot } = N, rt = b.player, L = e.radio(), B = [];
    B.push(vt("div", { class: "al-listhead" }, vt("span", {}, vt("b", {}, rt.title), ` · ${yc(K.length, "song", "songs")}`), F(b)));
    const wt = a(rt.cover), St = "album:" + rt.cover;
    wt && !Qn.has(St) && (Qn.set(St, wt), Op(wt).then((Rt) => {
      Rt !== wt && (Qn.set(St, Rt), j());
    }));
    const Dt = wt ? Qn.get(St) || wt : "";
    return B.push(vt("ol", { class: "al-tracks" }, ...K.map((Rt, Gt) => {
      const $t = String(Rt.id) === P, mt = uo(String(Rt.id), $t && ot ? Q : void 0);
      return vt("li", {}, lr(
        { class: "al-track" + ($t ? " is-on" : ""), "aria-label": `Play ${Rt.title || "#" + Rt.id}`, "aria-current": $t ? "true" : void 0, disabled: Yt || Ot, onClick: () => {
          var Lt;
          return (Lt = L == null ? void 0 : L.playToken) == null ? void 0 : Lt.call(L, Rt.id);
        } },
        vt(
          "span",
          { class: "al-th" + (mt ? "" : " is-blank") },
          mt ? vt("img", { src: mt, alt: "", decoding: "async" }) : Dt ? vt("img", { src: Dt, alt: "", decoding: "async" }) : null,
          mt ? null : vt("span", { class: "al-n" }, String(Gt + 1)),
          $t ? vt("span", { class: "al-eq", html: Nn.eq }) : null
        ),
        vt("span", { class: "al-tt" }, Rt.title || `#${Rt.id}`, Rt.explicit ? vt("span", { class: "exp", title: "Explicit lyrics: only plays when you choose it" }, "E") : null)
      ));
    }))), B;
  }
  function M(b) {
    var mt;
    const N = b.player, K = N.tracks.filter((Lt) => !Lt.hidden), P = e.radio(), ot = g == null ? void 0 : g.nowPlaying, Q = ot && N.tracks.some((Lt) => String(Lt.id) === String(ot.tokenId)) ? String(ot.tokenId) : null, Yt = Q ? N.tracks.find((Lt) => String(Lt.id) === Q) : null, Ot = b.plays === 0 && !b.playsComing, rt = !!b.playsComing && !b.plays, L = !!(g != null && g.playing) && !!Q, B = g == null ? void 0 : g.heart, wt = Q ? (mt = P == null ? void 0 : P.getPosition) == null ? void 0 : mt.call(P) : null;
    Q && (L || ((wt == null ? void 0 : wt.current) ?? 0) > 0.5) && (y = N.id);
    const St = !!Q && y === N.id;
    E && E !== Q && (E = null);
    const Dt = St ? String((ot == null ? void 0 : ot.cover) || "") : "", Rt = !!Dt && E === Q, $t = [U(N, !Ot, { song: Rt ? "" : Dt, paused: St && !L, flip: Dt ? () => {
      E = E === Q ? null : Q, j();
    } : void 0, flipped: Rt })];
    if ($t.push(vt(
      "div",
      { class: "al-now" },
      vt(
        "div",
        { class: "al-now-t" },
        vt("div", { class: "al-song" }, Yt ? Yt.title || (ot == null ? void 0 : ot.title) || `#${Yt.id}` : N.title),
        vt("div", { class: "al-artist" }, Yt ? Yt.artist || (ot == null ? void 0 : ot.artist) || N.subtitle : N.subtitle || "Press play")
      ),
      Q ? lr({ class: "al-icon" + (B != null && B.liked ? " is-on" : ""), "aria-label": B != null && B.liked ? "Unlike this song" : "Like this song", "aria-pressed": String(!!(B != null && B.liked)), disabled: !!(B != null && B.pending) || !!(B != null && B.locked) || rt, onClick: () => {
        var Lt;
        return (Lt = P == null ? void 0 : P.toggleLike) == null ? void 0 : Lt.call(P);
      }, html: B != null && B.liked ? Nn.heartOn : Nn.heart }) : null
    )), Ot)
      $t.push(vt(
        "div",
        { class: "al-out" },
        vt("p", { class: "al-out-k" }, "0 PLAYS LEFT"),
        vt("p", { class: "al-out-t" }, "You've played this album out"),
        vt("p", { class: "al-out-s" }, "Add plays to keep listening."),
        tt(b, !0)
      ));
    else {
      const Lt = wt != null && wt.duration ? Math.min(100, wt.current / wt.duration * 100) : 0;
      $t.push(vt(
        "div",
        { class: "al-prog" },
        vt("div", { class: "al-bar" }, vt("i", { style: `width: ${Lt}%` })),
        vt("div", { class: "al-times" }, vt("span", {}, Bl((wt == null ? void 0 : wt.current) || 0)), vt("span", {}, wt != null && wt.duration ? Bl(wt.duration) : "–:––"))
      ));
    }
    return $t.push(vt(
      "div",
      { class: "al-ctl" + (Ot || rt ? " is-off" : "") },
      lr({ class: "al-icon al-icon--big", "aria-label": "Previous song", disabled: Ot || rt, onClick: () => {
        var Lt;
        return (Lt = P == null ? void 0 : P.prev) == null ? void 0 : Lt.call(P);
      }, html: Nn.prev }),
      lr({ class: "al-play", "aria-label": L ? "Pause" : "Play", disabled: Ot || rt, onClick: () => {
        var Lt;
        return (Lt = P == null ? void 0 : P.playPause) == null ? void 0 : Lt.call(P);
      }, html: L ? Nn.pause : Nn.play }),
      lr({ class: "al-icon al-icon--big", "aria-label": "Next song", disabled: Ot || rt, onClick: () => {
        var Lt;
        return (Lt = P == null ? void 0 : P.next) == null ? void 0 : Lt.call(P);
      }, html: Nn.next })
    )), b.status.length && $t.push(vt("div", { class: "al-status", role: "status" }, ...b.status)), $t.push(...$(b, { songs: K, current: Q, started: St, own: Dt, out: Ot, waiting: rt })), $t.push(vt("div", { class: "al-grow" })), $t.push(lr(
      { class: "al-more", "aria-expanded": String(o === "more"), onClick: () => d(o === "more" ? "" : "more") },
      vt("span", {}, "More ", vt("span", { class: "al-mute" }, "· add plays, send, radio, settings")),
      vt("span", { html: Nn.down })
    )), $t;
  }
  function tt(b, N) {
    const K = vt("div", { class: "al-topups" + (N ? " al-topups--primary" : "") }), P = N ? [b.topUps[1] ?? b.topUps[0]] : [...b.topUps];
    for (const ot of P) {
      const Q = b.myPlays !== void 0 && b.myPlays >= ot && !b.playsComing && !b.busy;
      K.append(lr({ class: "al-topup", disabled: !Q, onClick: () => e.topUp(ot) }, N ? `Add ${ot.toLocaleString()} plays` : `+${ot.toLocaleString()}`));
    }
    return N && K.append(lr({ class: "al-link", onClick: () => d("more") }, "Other amounts")), K;
  }
  function it(b) {
    const N = b.myPlays !== void 0 && b.myPlays >= (b.topUps[0] ?? 0), K = vt(
      "div",
      { class: "al-card" },
      vt("div", { class: "al-card-h" }, vt("b", {}, `Add plays to ${b.player.title}`), vt("span", { class: "al-mono" }, b.plays === null || b.plays === void 0 ? "" : `${b.plays.toLocaleString()} left`)),
      tt(b, !1),
      vt("p", { class: "al-mute al-small" }, b.playsComing ? "Plays are on their way. Add more once they arrive." : b.myPlays === void 0 ? "Checking My player…" : N ? `Moved from My player · ${yc(b.myPlays, "play", "plays")} there.` : "My player needs plays first."),
      !N && !b.playsComing && b.myPlays !== void 0 ? lr({ class: "al-link", onClick: () => {
        d(""), e.openPlayer();
      } }, "Open My player") : null
    ), P = (Q, Yt, Ot, rt) => lr(
      { class: "al-row", onClick: rt },
      vt("span", { class: "al-row-i", html: Q }),
      vt("span", { class: "al-row-t" }, vt("b", {}, Yt), vt("small", {}, Ot)),
      vt("span", { class: "al-row-go", html: Nn.right })
    ), ot = vt(
      "div",
      { class: "al-how" + (i ? " is-open" : "") },
      P(Nn.info, "How plays work", "Every play counts for the song’s owner", () => {
        i = !i, j();
      }),
      i ? vt("p", { class: "al-mute al-small" }, "A song counts as a play once you have heard 30 seconds of it, and that play goes to whoever owns the song, recorded on-chain for good. Skipping is free. When the plays run out the album waits for more: it never plays for free.") : null
    );
    return vt(
      "div",
      { class: "al-sheet", role: "dialog", "aria-label": "More" },
      vt("div", { class: "al-sheet-h" }, vt("b", {}, "More"), lr({ class: "al-icon", "aria-label": "Close", onClick: () => d(""), html: Nn.close })),
      b.mode === "open" ? K : null,
      vt(
        "div",
        { class: "al-rows" },
        P(Nn.grid, "My music", "Your albums and the radio", () => d("music")),
        P(Nn.radio, "Xtrata Radio", "FM · Liked · every song", () => {
          d(""), e.openPlayer();
        }),
        b.canMake ? P(Nn.gift, "Albums (admin)", "Make an album and fund copies", () => d("gifts")) : null,
        P(Nn.device, "This device", "Backup, history, Stacks wallet, returns", () => d("device")),
        ot
      )
    );
  }
  function nt(b) {
    var Ot, rt;
    const N = b.player, K = g == null ? void 0 : g.nowPlaying, P = K && N.tracks.some((L) => String(L.id) === String(K.tokenId)) ? String(K.tokenId) : null, ot = !!(g != null && g.playing) && !!P, Q = P ? (rt = (Ot = e.radio()) == null ? void 0 : Ot.getPosition) == null ? void 0 : rt.call(Ot) : null;
    P && (ot || ((Q == null ? void 0 : Q.current) ?? 0) > 0.5) && (y = N.id);
    const Yt = !!P && y === N.id;
    return $(b, {
      songs: N.tracks.filter((L) => !L.hidden),
      current: P,
      started: Yt,
      own: Yt ? String((K == null ? void 0 : K.cover) || "") : "",
      out: b.plays === 0 && !b.playsComing,
      waiting: !!b.playsComing && !b.plays
    });
  }
  function j() {
    const b = s;
    if (r) {
      if (!b || b.mode !== "open") {
        t.hidden = !0, t.replaceChildren(), delete c.dataset.albumlist;
        return;
      }
      v(), t.hidden = !1, c.dataset.albumlist = "1", t.replaceChildren(...nt(b));
      return;
    }
    if (!b) {
      t.hidden = !0, t.replaceChildren();
      return;
    }
    v(), t.hidden = !1;
    const N = vt(
      "header",
      { class: "al-top" },
      vt("a", { class: "al-brand", href: "/radio" }, Iu("al-logo"), "Xtrata ", vt("b", {}, "Music")),
      b.mode === "open" ? lr({ class: "al-icon", "aria-label": "My music", onClick: () => d("music"), html: Nn.grid }) : null
    ), K = vt("div", { class: "al-body al-body--" + b.mode }, ...b.mode === "open" ? M(b) : k(b));
    t.replaceChildren(N, K, ...o === "more" ? [vt("div", { class: "al-scrim", onClick: () => d("") }), it(b)] : []);
  }
  return {
    render(b) {
      if (r) {
        s = b, j();
        return;
      }
      const N = !!s;
      s = b, !b && (N || o) && (o = "", delete c.dataset.sheet), b ? c.dataset.view = "album" : delete c.dataset.view, b != null && b.asking ? c.dataset.asking = "1" : delete c.dataset.asking, j();
    },
    sheet: () => o,
    setSheet: d
  };
}
const MT = "(?:https?:\\/\\/(?:radio\\.)?xtrata\\.xyz)?", _T = (t, e) => {
  if (typeof e != "string") return null;
  const n = e.match(new RegExp(`<(?:${t})\\b[^>]*\\bsrc=["']${MT}\\/inscription\\/(\\d{1,9})["']`, "i"));
  return n ? Number(n[1]) : null;
}, PT = (t) => _T("source|audio", t), HT = 48 * 1024 * 1024;
function UT(t) {
  const e = /^data:(audio\/[^;,]+)[^,]*?(;base64)?,(.*)$/s.exec(t);
  if (!e) throw new Error("unreadable audio");
  if (!e[2]) return t;
  const n = atob(e[3].replace(/\s+/g, "")), r = new Uint8Array(n.length);
  for (let s = 0; s < n.length; s++) r[s] = n.charCodeAt(s);
  return URL.createObjectURL(new Blob([r], { type: e[1] }));
}
function OT(t) {
  const e = t.fetch ?? ((...h) => fetch(...h));
  let n = null, r = null, s = "", o = null;
  const i = (h) => {
    n = h, t.changed();
  }, c = () => {
    var h;
    if (o == null || o.abort(), o = null, r)
      try {
        r.pause(), r.removeAttribute("src"), (h = r.load) == null || h.call(r);
      } catch {
      }
    s.startsWith("blob:") && URL.revokeObjectURL(s), s = "";
  };
  async function a(h, u, g = 0) {
    var k, $, M;
    const w = "/inscription/" + h, v = await e(w, { signal: u }), y = (v.headers.get("content-type") || "").toLowerCase();
    if (!v.ok)
      throw await ((k = v.body) == null ? void 0 : k.cancel()), new Error("not found");
    if (y.startsWith("audio/"))
      return await (($ = v.body) == null ? void 0 : $.cancel()), w;
    if (!y.includes("text/html"))
      throw await ((M = v.body) == null ? void 0 : M.cancel()), new Error("not a song");
    const E = await v.text();
    if (E.length > HT) throw new Error("too large");
    const U = E.match(/<(?:source|audio)\b[^>]*\bsrc=["'](data:audio\/[^"']+)["']/i);
    if (U) return UT(U[1].replace(/&amp;/g, "&"));
    const F = g === 0 ? PT(E) : null;
    if (F) return a(Number(F), u, 1);
    throw new Error("no audio");
  }
  async function d(h) {
    var g;
    c();
    const u = o = new AbortController();
    i({ id: h, state: "loading" });
    try {
      const w = await a(h, u.signal);
      if (u.signal.aborted) {
        w.startsWith("blob:") && URL.revokeObjectURL(w);
        return;
      }
      if (s = w, r || (r = t.audio ? t.audio() : new Audio(), r.addEventListener("ended", () => {
        (n == null ? void 0 : n.state) === "playing" && (c(), i(null));
      }), r.addEventListener("error", () => {
        if ((n == null ? void 0 : n.state) === "playing") {
          const v = n.id;
          c(), i({ id: v, state: "error" });
        }
      })), (g = t.quiet) == null || g.call(t), r.src = w, await r.play(), u.signal.aborted) return;
      i({ id: h, state: "playing" });
    } catch {
      if (u.signal.aborted) return;
      c(), i({ id: h, state: "error" });
    }
  }
  return {
    state: (h) => (n == null ? void 0 : n.id) === h ? n.state : "idle",
    toggle: (h) => {
      (n == null ? void 0 : n.id) === h && n.state !== "error" ? (c(), i(null)) : d(h);
    },
    stop: () => {
      n && (c(), i(null));
    }
  };
}
const DT = ["Earned", "Claim", "Yours"], FT = ["Connect", "Link", "Name"], an = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Wn = (t, e, n, r = !1) => {
  const s = an("button", t, e);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, om = (t, e, n, r = !1) => {
  const s = Wn("al-album", "", n, r), o = an("span", "al-album__t");
  return o.append(an("b", "", t), an("span", "", e)), s.append(o), s;
}, jT = (t) => `No. ${String(t).padStart(4, "0")}`, RT = (t) => t.main ? t.linked ? 2 : 1 : 0;
function zT(t) {
  const e = document.documentElement;
  let n = !1, r = "", s = null;
  const o = (i) => {
    if (s && r === i.art) return s;
    r = i.art, s = an("div", "aw-art");
    const c = document.createElement("iframe");
    return c.src = i.art, c.title = `${i.tier.name} record. Drag to turn it.`, c.setAttribute("sandbox", "allow-scripts"), s.append(c), s;
  };
  return {
    showing: () => n,
    /** `otherActive`: an album or a welcome screen owns the mount right now, so this view only steps aside. */
    render(i, c = !1) {
      if (!i) {
        n && !c && (t.hidden = !0, t.replaceChildren(), delete e.dataset.view, delete e.dataset.asking), n && (delete e.dataset.award, r = "", s = null), n = !1;
        return;
      }
      n = !0, e.dataset.view = "album", e.dataset.award = i.screen, i.asking ? e.dataset.asking = "1" : delete e.dataset.asking;
      const a = an("header", "al-top"), d = an("a", "al-brand");
      d.href = "/radio", d.append(Iu("al-logo"), an("span", "", "Xtrata "), an("b", "", "Music")), a.append(d);
      const h = an("div", "al-welcome"), u = i.screen, g = i.tier.name, w = typeof i.name == "string" && i.name ? i.name : null;
      if (h.append(u === "have" ? Lu(FT, RT(i)) : Lu(DT, u === "making" ? 2 : u === "yours" ? 3 : 1)), u === "making") {
        const F = an("div", "tier-disc tier-disc--mid");
        F.dataset.tier = i.tier.id, F.append(an("span", "tier-disc__mark", i.tier.mark)), h.append(F);
      } else if (u !== "have" && u !== "get") {
        const F = o(i);
        F.classList.toggle("aw-art--small", u === "name"), h.append(F);
      }
      const v = u === "ready" ? `Your ${g} record is ready` : u === "name" ? "Put your name on it?" : u === "have" ? "Use the name in your wallet" : u === "get" ? "Get a .btc name" : u === "making" ? "Making your record" : "It’s yours";
      h.append(an("h1", "", v));
      const y = (F, k = "") => h.append(an("p", k, F)), E = [];
      if (u === "ready")
        y(`You’ve paid artists for ${i.need.toLocaleString()} plays. That makes you an Xtrata Music Hero.`), E.push(Wn("al-primary", `Claim my ${g} record`, () => i.go("name"), i.busy), an("p", "al-hint", "Free. One tap with Face ID or your fingerprint."), Wn("al-link", "Later", i.later));
      else if (u === "name")
        w ? (y(`Your record will carry ${w} beside your player’s address.`), E.push(Wn("al-primary", `Claim with ${w}`, () => i.claim("auto"), i.busy), Wn("al-link", "Use my address only", () => i.claim("none"), i.busy))) : i.name === null ? (y("Right now it will carry your player’s address. A .btc name makes it yours at a glance."), E.push(
          om("I have a name in Leather or Xverse", "Connect that wallet and link your player to it", () => i.go("have"), i.busy),
          om("I want to get a name", "Where to get one, and how to put it on your player", () => i.go("get"), i.busy),
          Wn("al-primary", "Claim with my address", () => i.claim("none"), i.busy)
        )) : (y("Could not check for a .btc name just now.", "ppp-warn"), E.push(Wn("al-primary", "Check again", i.refresh, i.busy), Wn("al-link", "Claim with my address only", () => i.claim("none"), i.busy))), E.push(an("p", "al-hint", "What is on the plaque cannot be changed afterwards.")), E.push(Wn("al-link", "Later", i.later));
      else if (u === "have")
        i.main ? !i.linked && i.canLink ? (y(`Link this player to ${i.main}. Your plays and likes are then credited to that wallet’s name. One signature in your wallet: nothing is spent.`), E.push(Wn("al-primary", "Link my player", i.link, i.busy))) : i.linked ? w ? (y(`Found it: ${w}. It goes on your plaque beside your player’s address.`), E.push(Wn("al-primary", `Claim with ${w}`, () => i.claim("auto"), i.busy))) : (y(i.name === null ? `${i.main} has no primary .btc name yet. Set one in your wallet, then check again.` : "Could not check for the name just now.", i.name === null ? "" : "ppp-warn"), E.push(Wn("al-primary", "Check again", i.refresh, i.busy))) : (y(`Linking is not open for ${i.main} right now. You can send a name to your player instead.`, "ppp-warn"), E.push(Wn("al-primary", "Show me how", () => i.go("get"), i.busy))) : (y("Connect the Leather or Xverse wallet that holds your .btc name."), E.push(Wn("al-primary", "Connect my wallet", i.connect, i.busy))), E.push(Wn("al-link", "Back", () => i.go("name")));
      else if (u === "get") {
        const F = an("ol", "aw-steps"), k = an("li");
        k.append("Get a name at BNS One. You need a Stacks wallet (Leather or Xverse) with a little STX. ");
        const $ = an("a", "", "Open BNS One ↗");
        $.href = "https://bns.one", $.target = "_blank", $.rel = "noopener", k.append($);
        const M = an("li");
        M.append("Then come back and choose “I have a name in Leather or Xverse”. Or send the name to your player’s own address:", an("span", "ppp-addr-full", i.player), i.copyAddress());
        const tt = an("li", "", "Check again, and your name shows on the preview before you claim.");
        F.append(k, M, tt), h.append(F), E.push(Wn("al-primary", "I have my name: check again", () => {
          i.refresh(), i.go("name");
        }, i.busy), Wn("al-link", "Back", () => i.go("name")));
      } else if (u === "making") {
        if (y("It is being written to Xtrata with your plaque on it. About a minute: keep this page open and it carries on by itself."), i.claimLink) {
          const F = an("p", "al-hint"), k = an("a", "", "See the claim on-chain ↗");
          k.href = i.claimLink, k.target = "_blank", k.rel = "noopener", F.append(k), h.append(F);
        }
      } else if (y(`${g} record ${jT(i.number)}${i.inscription !== void 0 ? ` · Xtrata inscription #${i.inscription}` : ""}. In your player now, and yours for good.`), E.push(Wn("al-primary", "See it in my player", i.done)), i.inscription !== void 0) {
        const F = an("a", "al-link", "Open it full screen ↗");
        F.href = `/i/${i.inscription}`, F.target = "_blank", F.rel = "noopener", E.push(F);
      }
      if (i.status.length) {
        const F = an("div", "al-status");
        F.setAttribute("role", "status"), F.append(...i.status), h.append(F);
      }
      i.asking ? h.append(an("p", "al-hint al-hint--ask", "Continue in the box below.")) : h.append(...E);
      const U = an("div", "al-body al-body--welcome");
      U.append(h), t.hidden = !1, t.replaceChildren(a, U);
    }
  };
}
const Nt = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, Hn = (t, e, n = "") => {
  const r = Nt("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, Ml = (t) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(t) }), sm = (t) => {
  const e = $r(t).length;
  return `${e} ${e === 1 ? "song" : "songs"}`;
};
function _l(t, e, n = "", r = "") {
  const s = Nt("span", "", "ppp-rel-art" + (t ? "" : " is-blank") + (r ? " " + r : "")), o = t || n;
  if (o) {
    const i = document.createElement("img");
    i.src = o, i.alt = "", i.decoding = "async", s.append(i);
  }
  return t || s.append(Nt("span", e)), s;
}
const Wd = (t) => !!t && Kl(t.id) && typeof t.title == "string" && Array.isArray(t.tracks) && t.tracks.length > 0 && typeof t.artist == "string";
function VT(t) {
  let e = null, n = { copies: !1, sales: !1 }, r = !1, s = "", o = "";
  const i = (() => {
    try {
      const D = new URLSearchParams(location.search).get("release");
      return Kl(D) ? D : null;
    } catch {
      return null;
    }
  })();
  let c = i ? { id: i } : null;
  const a = (D) => "xtrata.radio.releases.shelf.v1:" + D;
  let d = null;
  const h = (D) => "xtrata.radio.rack.archived.v1:" + D;
  let u = null;
  const g = (D, z, W) => {
    const R = Array.isArray(z) ? z.filter(Kl) : [];
    u = { for: D, ids: new Set(R) }, W && t.store.set(h(D), R.length ? JSON.stringify(R) : null);
  }, w = () => {
    const D = t.player().address;
    if (!D) return /* @__PURE__ */ new Set();
    if ((u == null ? void 0 : u.for) !== D)
      try {
        g(D, JSON.parse(t.store.get(h(D)) || "[]"), !1);
      } catch {
        g(D, [], !1);
      }
    return u.ids;
  };
  let v = !1, y = -1 / 0;
  const E = (D, z, W) => {
    const R = Array.isArray(z) ? z.filter(Wd).map((ft) => ({ ...ft, hidden: !!ft.hidden })) : [];
    d = { for: D, albums: R, fresh: W }, W && t.store.set(a(D), JSON.stringify(R));
  }, U = (D) => {
    try {
      E(D, JSON.parse(t.store.get(a(D)) || "[]"), !1);
    } catch {
      E(D, [], !1);
    }
  }, F = () => {
    const D = t.player().address;
    return D && (d == null ? void 0 : d.for) === D ? d.albums : [];
  };
  async function k(D, z = "", W) {
    const R = t.player();
    if (!R.address || !R.unlocked)
      return o = "Unlock your player first.", t.changed(), !1;
    if (v) return !1;
    v = !0, o = "", t.changed();
    try {
      const ft = await t.signShelf(D, z), Et = await t.json("/radio/release/shelf", Ml(W ? { ...ft, fund: W } : ft));
      return E(R.address, Et == null ? void 0 : Et.albums, !0), Array.isArray(Et == null ? void 0 : Et.archived) && g(R.address, Et.archived, !0), M(Et == null ? void 0 : Et.pay) ? it(R.address, Et.pay) : D === "add" && it(R.address, null, z), !0;
    } catch (ft) {
      return D !== "list" && (o = ft.message || "That did not work. Try again."), !1;
    } finally {
      v = !1, t.changed();
    }
  }
  const $ = (D) => "xtrata.radio.releases.orders.v1:" + D, M = (D) => !!D && /^[0-9a-f]{16}$/.test(D.order) && Kl(D.release) && typeof D.to == "string" && /^\d{1,12}$/.test(D.amount) && typeof D.memo == "string", tt = (D) => {
    if (!D) return {};
    try {
      const z = JSON.parse(t.store.get($(D)) || "{}");
      return z && typeof z == "object" ? Object.fromEntries(Object.entries(z).filter(([, W]) => M(W))) : {};
    } catch {
      return {};
    }
  };
  function it(D, z, W = (z == null ? void 0 : z.release) ?? "") {
    var ft;
    const R = tt(D);
    z ? R[z.release] = { ...((ft = R[z.release]) == null ? void 0 : ft.order) === z.order ? R[z.release] : {}, ...z } : delete R[W], t.store.set($(D), Object.keys(R).length ? JSON.stringify(R) : null);
  }
  const nt = /* @__PURE__ */ new Set(), j = /* @__PURE__ */ new Map();
  async function b(D, z, W = !1) {
    var R, ft;
    if (!nt.has(z.order)) {
      nt.add(z.order), j.set(z.order, t.now()), W && (o = "", t.changed());
      try {
        const Et = await t.json("/radio/release/paid", Ml({ order: z.order, ...z.txid ? { txid: z.txid } : {} }));
        (Et == null ? void 0 : Et.status) === "paid" ? (it(D, null, z.release), z.split && ((R = t.albumArrived) == null || R.call(t)), ((ft = c == null ? void 0 : c.view) == null ? void 0 : ft.id) === z.release && (c.view = { ...c.view, added: c.view.added + 1 }), o = "", nt.delete(z.order), (d == null ? void 0 : d.for) === D && (d.fresh = !1), t.player().unlocked && await k("list")) : (M(Et) && it(D, { ...z, ...Et }), W && (Et == null ? void 0 : Et.status) === "pending" && (o = "No payment found yet. If you have just paid, give it a minute and check again."));
      } catch (Et) {
        /did not go through|does not pay this order/.test(Et.message || "") && it(D, { ...z, txid: void 0, status: "pending" }), (W || z.txid) && (o = Et.message || "The payment could not be checked right now. Nothing is lost.");
      } finally {
        nt.delete(z.order), t.changed();
      }
    }
  }
  async function N(D, z, W) {
    if (!s) {
      s = "Approve the payment in your wallet…", o = "", t.changed();
      try {
        if (W.split && !t.paySplit) throw new Error("Paying for this album is not available here.");
        const R = W.split ? await t.paySplit(D, W) : await t.pay(D, W.to, BigInt(W.amount), W.memo), ft = { ...W, txid: R || void 0, status: "confirming" };
        it(z, ft), s = "", b(z, ft);
      } catch (R) {
        o = /cancel/i.test(R.message || "") ? "Payment cancelled. Nothing was sent." : R.message || "Not paid. Nothing was sent.";
      } finally {
        s = "", t.changed();
      }
    }
  }
  async function K(D) {
    const z = t.player();
    if (P(D) > 0n) {
      if (!await ot(D) || !z.address) return;
    } else if (!await k("add", D.id) || !z.address) return;
    const W = tt(z.address)[D.id], R = t.main();
    W && R && await N(R, z.address, W);
  }
  const P = (D) => {
    var W, R;
    const z = (R = (W = D.edition) == null ? void 0 : W.terms) == null ? void 0 : R.plays;
    return z && /^\d{1,12}$/.test(z) ? BigInt(z) : 0n;
  };
  async function ot(D) {
    const z = t.player();
    if (!z.address || !t.album)
      return o = "Your player needs an update before it can take this album. Try again shortly.", t.changed(), !1;
    let W;
    try {
      W = await t.album.next(z.address);
    } catch {
      return o = "Could not pick a wallet for this album right now. Try again.", t.changed(), !1;
    }
    if (!Number.isSafeInteger(W) || W < 1)
      return o = "Could not pick a wallet for this album right now. Try again.", t.changed(), !1;
    for (let R = 0; R < 5; R++, W++) {
      let ft;
      try {
        ft = await t.album.bind(W);
      } catch (Et) {
        return o = Et.message || "Your player could not make a wallet for this album.", t.changed(), !1;
      }
      if (await k("add", D.id, ft)) return !0;
      if (!/just taken/.test(o)) return !1;
    }
    return !1;
  }
  function Q() {
    if (r || (r = !0, t.json("/radio/release/config").then((z) => {
      e = (z == null ? void 0 : z.enabled) === !0, n = { copies: e && (z == null ? void 0 : z.copies) === !0, sales: e && (z == null ? void 0 : z.sales) === !0 };
    }, () => {
      e = !1, r = !1;
    }).finally(t.changed)), !e) return;
    if (c && !c.view && !c.error) {
      const z = c;
      z.error = "", t.json("/radio/release/view?id=" + z.id).then(
        (W) => {
          Wd(W) ? (z.view = W, delete z.error) : z.error = "This release could not be read.";
        },
        (W) => {
          z.error = W.message || "This release could not be opened right now.";
        }
      ).finally(t.changed);
    }
    const D = t.player();
    if (D.address) {
      (d == null ? void 0 : d.for) !== D.address && U(D.address), D.unlocked && !(d != null && d.fresh) && !v && t.now() - y > 6e4 && (y = t.now(), k("list"));
      for (const z of Object.values(tt(D.address)))
        if ((z.txid || z.status === "confirming") && !nt.has(z.order) && t.now() - (j.get(z.order) ?? -1 / 0) > 2e4) {
          const W = D.address;
          b(W, z).then(() => {
            setTimeout(() => t.changed(), 20500);
          });
        }
    }
  }
  const Yt = () => e ? F().filter((D) => !D.hidden) : [];
  function Ot(D, z) {
    const W = Nt("ol", "", "ppp-rel-songs");
    return D.forEach((R, ft) => {
      const Et = Nt("li");
      Et.append(_l(t.art.song(R.id, !0) || "", String(ft + 1), z), Nt("span", R.title)), W.append(Et);
    }), W;
  }
  function rt() {
    if (!e || !c || c.dismissed) return [];
    if (!c.view) return c.error ? [Nt("p", `♫ ${c.error}`, "ppp-warn")] : [Nt("p", "♫ Opening this release…", "ppp-mute")];
    const D = c.view, z = Nt("div", "", "ppp-release-in"), W = Nt("p", "", "ppp-release-in__h"), R = BigInt(/^\d{1,12}$/.test(D.price ?? "") ? D.price : "0");
    W.append(Nt("b", D.title), Nt("span", `${D.subtitle || t.who(D.artist)} · ${sm(D)}${R > 0n ? ` · ${Wo(R)} STX` : ""}`));
    const ft = $r(D), Et = t.art.cover(D.cover) || (D.cover ? "" : ft[0] && t.art.song(ft[0].id, !0) || ""), Ut = Nt("div", "", "ppp-rel-top");
    Ut.append(_l(Et, "💿", "", "is-cover"), W), z.append(Ut, Ot(ft.map((At) => ({ id: At.id, title: At.title || `#${At.id}` })), t.art.cover(D.cover))), z.append(Nt("p", `Released by ${t.who(D.artist)}. ${D.added === 1 ? "1 player has" : `${D.added.toLocaleString()} players have`} added it.`, "ppp-mute"));
    const { lines: Se, row: we } = L(D, "above");
    return z.append(...Se), we.append(Hn("Not now", () => {
      c && (c.dismissed = !0), t.changed();
    }, "quiet")), z.append(we), s && z.append(Nt("p", s, "ppp-cyan")), o && z.append(Nt("p", o, "ppp-warn")), [z];
  }
  function L(D, z) {
    var Se, we;
    const W = { lines: [], append(...At) {
      this.lines.push(...At);
    } }, R = BigInt(/^\d{1,12}$/.test(D.price ?? "") ? D.price : "0"), ft = t.player(), Et = F().find((At) => At.id === D.id), Ut = Nt("div", "", "ppp-award__row");
    if (Et)
      W.append(Nt("p", "In your player ✓ It stays there until you hide or remove it.", "ppp-ok")), Ut.append(Hn("Play it", () => t.open(D), "primary"));
    else if (!ft.address)
      W.append(Nt("p", `Make your player first (${z}), then add this album to it. It plays with your own plays, and every play pays the artist.`, "ppp-mute")), z !== "above" && Ut.append(Hn("Make my player", () => window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), "primary"));
    else if (!ft.unlocked)
      W.append(Nt("p", "Unlock your player to add this album to it.", "ppp-mute")), z !== "above" && Ut.append(Hn("Unlock my player", () => window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), "primary"));
    else if (R > 0n) {
      const At = tt(ft.address)[D.id], ke = t.main(), Jt = `${Wo((At == null ? void 0 : At.amount) ?? R)} STX`;
      if (At != null && At.txid || (At == null ? void 0 : At.status) === "confirming") {
        W.append(Nt("p", "Payment sent ✓ Waiting for it to confirm (a few minutes). The album appears in your player by itself.", "ppp-ok"));
        const Qt = Hn("Check now", () => void b(ft.address, At, !0));
        Qt.disabled = nt.has(At.order), Ut.append(Qt);
      } else {
        const Qt = P(D);
        if (Qt > 0n) {
          const de = BigInt((At == null ? void 0 : At.amount) ?? R);
          W.append(Nt("p", `This album costs ${Jt}, paid in one go: ${Wo(de - Qt)} STX goes straight to ${t.who(D.artist)}, and ${Wo(Qt)} STX goes into a new album wallet in your player, as about ${(((we = (Se = D.edition) == null ? void 0 : Se.terms) == null ? void 0 : we.playsApprox) ?? 0).toLocaleString()} plays of this album. Xtrata takes nothing and never holds the money. When those plays run out it plays from your own.`, "ppp-mute"));
        } else W.append(Nt("p", `This album costs ${Jt}. You pay ${t.who(D.artist)} directly: Xtrata takes nothing, never holds the money and cannot refund it. Once paid it is in your player for good, and it plays with your own plays.`, "ppp-mute"));
        if (!n.sales && !At) W.append(Nt("p", "Buying is paused right now.", "ppp-warn"));
        else if (At) {
          if (ke) {
            const $n = Hn(`Pay ${Jt} from my wallet`, () => void N(ke, ft.address, At), "primary");
            $n.disabled = !!s, Ut.append($n);
          } else At.split ? (W.append(Nt("p", "Connect a Stacks wallet (Xverse or Leather) to pay: one approval pays the artist and your album wallet together.", "ppp-mute")), Ut.append(Hn("Connect Stacks wallet", Eu, "primary"))) : (W.append(Nt("p", "Connect a Stacks wallet to pay here. Or pay from any wallet, exactly like this:", "ppp-mute")), Ut.append(Hn("Connect Stacks wallet", Eu, "primary")));
          if (!At.split) {
            const $n = Nt("div", "", "ppp-rel-pay"), tr = (C, Y, st) => {
              const q = Nt("p");
              return q.append(Nt("span", C), Nt("code", Y), Dr(`order-${st}:${At.order}`, "Copy", () => Y, "tiny", t.changed)), q;
            };
            $n.append(tr("Send", Wo(At.amount) + " STX", "amount"), tr("To", At.to, "to"), tr("Memo", At.memo, "memo")), W.append($n, Nt("p", "The memo is what ties the payment to your player. Without it the album cannot be added.", "ppp-mute"));
          }
          const de = Hn("I have paid: check", () => void b(ft.address, At, !0));
          de.disabled = nt.has(At.order), Ut.append(de);
        } else {
          const de = Hn(`Buy · ${Jt}`, () => void K(D), "primary");
          de.disabled = v || !!s, Ut.append(de);
        }
      }
    } else {
      W.append(Nt("p", "Add it and it stays in your player. It plays with your own plays, and every play pays the artist.", "ppp-mute"));
      const At = Hn("Add to my player", () => {
        k("add", D.id).then((ke) => {
          var Jt;
          ke && ((Jt = c == null ? void 0 : c.view) == null ? void 0 : Jt.id) === D.id && (c.view = { ...c.view, added: c.view.added + 1 });
        });
      }, "primary");
      At.disabled = v, Ut.append(At);
    }
    return { lines: W.lines, row: Ut };
  }
  function B(D) {
    if (!e) return [Nt("p", "Buying is not open right now.", "ppp-mute")];
    const { lines: z, row: W } = L(D, "under You");
    return [...z, ...W.childElementCount ? [W] : [], ...s ? [Nt("p", s, "ppp-cyan")] : [], ...o ? [Nt("p", o, "ppp-warn")] : []];
  }
  const wt = () => `${s}|${o}|${v}|${JSON.stringify(tt(t.player().address))}|${F().map((D) => D.id + ":" + (D.copy ?? "")).join(",")}`, St = (D) => {
    const z = F().find((W) => W.id === D);
    return z ? z.copy ?? null : void 0;
  };
  let Dt = !1;
  function Rt() {
    const D = e ? F() : [];
    if (!D.length) return null;
    const z = Nt("details", "", "ppp-release-manage");
    z.open = Dt, z.ontoggle = () => {
      Dt = z.open;
    };
    const W = D.filter((ft) => ft.hidden).length;
    z.append(Nt("summary", `Albums I added (${D.length}${W ? `, ${W} hidden` : ""})`));
    const R = t.player().unlocked;
    R || z.append(Nt("p", "Unlock your player to hide or remove an album.", "ppp-mute"));
    for (const ft of D) {
      const Et = Nt("div", "", "ppp-release-row" + (ft.hidden ? " is-hidden" : "")), Ut = Nt("span", "", "ppp-release-row__t");
      Ut.append(Nt("b", ft.title), Nt("span", `${ft.subtitle || t.who(ft.artist)}${ft.hidden ? " · hidden" : ""}`));
      const Se = Hn(ft.hidden ? "Show" : "Hide", () => void k(ft.hidden ? "show" : "hide", ft.id), "tiny"), we = Hn("Remove", () => void k("remove", ft.id), "tiny");
      Se.disabled = we.disabled = !R || v, Et.append(Ut, Se, we), z.append(Et);
    }
    return z.append(Nt("p", "Hide keeps an album but out of sight. Remove takes it off your player; you can add it again from its link.", "ppp-mute")), o && !c && z.append(Nt("p", o, "ppp-warn")), z;
  }
  let Gt = null, $t = [], mt = null;
  const Lt = Nt("input");
  Lt.maxLength = 60, Lt.placeholder = "Title of the single, EP or album", Lt.setAttribute("aria-label", "Release title");
  const ye = Nt("input");
  ye.maxLength = 80, ye.placeholder = "Artist name shown under the title", ye.setAttribute("aria-label", "Artist name");
  const X = Nt("input");
  X.inputMode = "numeric", X.placeholder = "Cover: an inscription number (optional; the first song’s artwork if left empty)", X.setAttribute("aria-label", "Cover inscription number");
  const A = Nt("input");
  A.inputMode = "decimal", A.placeholder = "Price in STX, e.g. 2 (0 makes it free)", A.setAttribute("aria-label", "Price in STX");
  let _ = null;
  const H = (D, z, W = "") => {
    _ = (_ == null ? void 0 : _.id) === D && _.what === z ? null : { id: D, what: z }, (_ == null ? void 0 : _.what) === "price" && (A.value = W), o = "", t.changed();
  };
  async function J(D, z) {
    if (s) return;
    const W = UL(A.value);
    if (W === null || !_L(W)) {
      o = "A price is 0 (free), or 0.1 to 1,000 STX.", t.changed();
      return;
    }
    s = "Sign in your wallet (nothing is spent)…", o = "", t.changed();
    try {
      const R = { artist: D, release: z.id, price: W.toString(), issued: t.now() }, ft = await t.sign(D, PL(R));
      s = "Saving the price…", t.changed(), await t.json("/radio/release/price", Ml({ request: R, signature: ft })), o = W > 0n ? `Price set ✓ “${z.title}” now costs ${Wo(W)} STX, paid straight to this wallet.` : `“${z.title}” is free again ✓`, _ = null, It(D, !0);
    } catch (R) {
      o = R.message || "The price was not changed.";
    } finally {
      s = "", t.changed();
    }
  }
  const at = (D) => `${location.origin}${location.pathname}?release=${D}`;
  function xt(D) {
    Gt = { for: D, loading: !0 }, $t = [], t.changed(), t.json("/radio/release/songs?wallet=" + encodeURIComponent(D)).then(
      (z) => {
        const W = Array.isArray(z == null ? void 0 : z.songs) ? z.songs.filter((R) => Number.isSafeInteger(R == null ? void 0 : R.id) && typeof R.title == "string") : null;
        Gt = W ? { for: D, songs: W, more: !!z.more } : { for: D, error: "Your songs could not be read right now." };
      },
      (z) => {
        Gt = { for: D, error: z.message || "Your songs could not be read right now." };
      }
    ).finally(t.changed);
  }
  function It(D, z = !1) {
    !z && (mt == null ? void 0 : mt.for) === D && t.now() - mt.at < 6e4 || (mt = { for: D, list: (mt == null ? void 0 : mt.for) === D ? mt.list : [], at: t.now() }, t.json("/radio/release/by?artist=" + encodeURIComponent(D)).then((W) => {
      Array.isArray(W == null ? void 0 : W.releases) && (mt = { for: D, list: W.releases.filter(Wd), at: t.now() });
    }, () => {
    }).finally(t.changed));
  }
  async function dt(D) {
    if (!s) {
      s = "Checking your release…", o = "", t.changed();
      try {
        const z = X.value.trim().replace(/^#/, ""), W = b2({ title: Lt.value.trim(), subtitle: ye.value.trim(), tracks: [...$t], cover: z ? Number(z) : null });
        s = "Sign in your wallet (nothing is spent)…", t.changed();
        const R = { artist: D, hash: S2(W), issued: t.now() }, ft = await t.sign(D, BL(R));
        s = "Releasing…", t.changed();
        const Et = await t.json("/radio/release/create", Ml({ definition: W, request: R, signature: ft }));
        o = `${Et.existing ? "Already released" : "Released"} ✓ “${Et.title}”. Its link is below.`, $t = [], Lt.value = "", X.value = "", t.audition.stop(), It(D, !0);
      } catch (z) {
        o = z.message || "Not released.";
      } finally {
        s = "", t.changed();
      }
    }
  }
  const et = () => {
    queueMicrotask(() => t.audition.stop());
  }, Ft = /* @__PURE__ */ new Set();
  function qt(D) {
    const z = $t.map((de) => D.find(($n) => $n.id === de)).filter((de) => !!de), W = X.value.trim().replace(/^#/, ""), R = /^\d{1,9}$/.test(W) ? Number(W) : null, ft = t.art.cover(R), Et = z[0] ? t.art.song(z[0].id, !0) : null, Ut = Nt("div", "", "ppp-release-preview");
    Ut.append(Nt("p", "How it will look", "ppp-featured__h"));
    const Se = Nt("p", "", "ppp-release-in__h"), we = Nt("b", Lt.value.trim() || "Untitled"), At = Nt("span", `${ye.value.trim() || t.who(t.main())} · ${z.length} ${z.length === 1 ? "song" : "songs"}`);
    Se.append(we, At);
    const ke = Nt("div", "", "ppp-rel-top");
    ke.append(_l(R ? ft : Et || "", "💿", "", "is-cover"), Se), Ut.append(ke, Ot(z.map((de) => ({ id: de.id, title: de.title })), ft));
    const Jt = z.filter((de) => t.art.song(de.id, !0) === null).length, Qt = [];
    R && !ft && Qt.push(`Looking for an image in #${R}… If none appears, that inscription is not a picture.`), Jt && Qt.push(`Finding artwork for ${Jt} ${Jt === 1 ? "song" : "songs"}…`), !Jt && z.some((de) => t.art.song(de.id, !1) === "") && Qt.push(`A numbered square is a song with no artwork of its own${ft ? ": it shows the cover, dimmed" : ""}.`);
    for (const de of Qt) Ut.append(Nt("p", de, "ppp-mute"));
    return Lt.oninput = () => {
      we.textContent = Lt.value.trim() || "Untitled";
    }, ye.oninput = () => {
      At.textContent = `${ye.value.trim() || t.who(t.main())} · ${z.length} ${z.length === 1 ? "song" : "songs"}`;
    }, X.onchange = () => t.changed(), Ut;
  }
  function Ke() {
    var W;
    const D = t.main();
    if (!e || !D)
      return Gt && (Gt = null, $t = [], et()), null;
    const z = [Nt("p", "Put your own songs out as a single, an EP or an album. Listeners add it to their player, and every play pays you. Nothing to pay, and no money passes through Xtrata.", "ppp-mute")];
    if (Gt && Gt.for !== D && (Gt = null, $t = [], Ft.clear(), et()), !Gt) z.push(Hn("Show the songs in my wallet", () => xt(D), "primary"));
    else if (Gt.loading) z.push(Nt("p", "Reading your wallet…", "ppp-cyan"));
    else if (Gt.error) z.push(Nt("p", Gt.error, "ppp-warn"), Hn("Try again", () => xt(D)));
    else if (!Gt.songs.length) z.push(Nt("p", "No songs found in this wallet. A release is made by the wallet that holds its song masters.", "ppp-mute"));
    else {
      z.push(Nt("p", "Tap your songs in the order they should play. Tap one again to take it out.", "ppp-cyan"));
      const R = Nt("div", "", "ppp-release-songs");
      for (const Ut of Gt.songs) {
        const Se = $t.indexOf(Ut.id), we = Nt("div", "", "ppp-release-song" + (Se >= 0 ? " is-on" : "")), At = t.audition.state(Ut.id);
        At !== "idle" && Ft.add(Ut.id);
        const ke = Hn(At === "playing" ? "❚❚" : At === "loading" ? "…" : "▶", () => t.audition.toggle(Ut.id), "ppp-release-hear" + (At === "playing" ? " is-on" : ""));
        ke.setAttribute("aria-label", At === "playing" ? `Stop ${Ut.title}` : `Listen to ${Ut.title}`), ke.title = At === "error" ? "This song could not be played just now" : At === "playing" ? "Stop" : "Listen (free: it is your own song)";
        const Jt = t.art.song(Ut.id, Se >= 0 || Ft.has(Ut.id)), Qt = Hn("", () => {
          $t = Se >= 0 ? $t.filter((de) => de !== Ut.id) : [...$t, Ut.id], t.changed();
        }, "ppp-release-pick");
        Qt.setAttribute("aria-pressed", String(Se >= 0)), Qt.append(Nt("i", Se >= 0 ? String(Se + 1) : "+"), Nt("b", Ut.title), Nt("span", At === "error" ? "could not play" : `${Ut.artist ? Ut.artist + " · " : ""}#${Ut.id}`, At === "error" ? "ppp-warn" : "")), we.append(ke, _l(Jt || "", Jt === "" ? "♪" : "", ""), Qt), R.append(we);
      }
      z.push(R), Gt.more && z.push(Nt("p", "This wallet holds a lot: only the first few hundred inscriptions were looked through.", "ppp-mute")), !ye.value && $t.length && (ye.value = ((W = Gt.songs.find((Ut) => Ut.id === $t[0])) == null ? void 0 : W.artist) || "");
      const ft = $t.length === 0 ? "release" : $t.length === 1 ? "single" : $t.length <= 6 ? "EP" : "album", Et = Hn($t.length ? `Sign and release this ${ft} · ${$t.length} ${$t.length === 1 ? "song" : "songs"}` : "Pick at least one song", () => void dt(D), "primary");
      Et.disabled = !$t.length || !!s, z.push(Lt, ye, X), $t.length && z.push(qt(Gt.songs)), z.push(Et);
    }
    if (s && z.push(Nt("p", s, "ppp-cyan")), o && !c && z.push(Nt("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), It(D), (mt == null ? void 0 : mt.for) === D && mt.list.length) {
      z.push(Nt("p", "Your releases", "ppp-featured__h"));
      for (const R of mt.list) {
        const ft = Nt("div", "", "ppp-release-row"), Et = Nt("span", "", "ppp-release-row__t"), Ut = BigInt(/^\d{1,12}$/.test(R.price ?? "") ? R.price : "0"), Se = Ut > 0n ? ` · ${Wo(Ut)} STX · ${(R.sold ?? 0).toLocaleString()} sold` : n.sales ? " · free" : "";
        if (Et.append(Nt("b", R.title), Nt("span", `${sm(R)} · added by ${R.added.toLocaleString()} ${R.added === 1 ? "player" : "players"}${Se}`)), ft.append(Et, Dr("release-link:" + R.id, "Copy link", () => at(R.id), "tiny", t.changed)), n.sales) {
          const At = Hn("Price", () => H(R.id, "price", Ut > 0n ? Wo(Ut) : ""), "tiny");
          At.setAttribute("aria-expanded", String((_ == null ? void 0 : _.id) === R.id && _.what === "price")), ft.append(At);
        }
        if (n.copies && t.copies) {
          const At = Hn("Send copies", () => H(R.id, "copies"), "tiny");
          At.setAttribute("aria-expanded", String((_ == null ? void 0 : _.id) === R.id && _.what === "copies")), ft.append(At);
        }
        if (z.push(ft), (_ == null ? void 0 : _.id) !== R.id) continue;
        const we = Nt("div", "", "ppp-release-way");
        if (_.what === "price" && n.sales) {
          const At = Hn("Sign this price", () => void J(D, R), "primary");
          At.disabled = !!s, we.append(
            Nt("p", "Put a price on this release. Each listener then pays you that price once to add it, straight to this wallet. Xtrata takes nothing, never holds the money and cannot refund a sale: a refund is between you and the buyer. Players that already have it keep it.", "ppp-mute"),
            A,
            At
          );
        } else _.what === "copies" && n.copies && t.copies && we.append(...t.copies(D, { id: R.id, title: R.title }));
        we.childNodes.length && z.push(we);
      }
    }
    return z;
  }
  const le = () => e === !0 && (!!(c != null && c.view) && !c.dismissed || !!(Gt != null && Gt.songs) && !!t.main()), be = () => e ? F() : [];
  return { sync: Q, albums: Yt, banner: rt, manage: Rt, fold: Ke, wantsArt: le, enabled: () => e === !0, all: be, isArchived: (D) => w().has(D) || be().some((z) => z.id === D && z.hidden), putAway: (D, z) => k(z ? "hide" : "show", D), removeAlbum: (D) => k("remove", D), gave: (D, z) => {
    const W = t.player().address;
    W && (E(W, D, !0), Array.isArray(z) && g(W, z, !0), t.changed());
  }, buyBox: B, buyState: wt, owned: St, note: () => o, busy: () => v };
}
const Zd = "xtrata.radio.replace.v1", nr = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, Ko = (t, e, n = "") => {
  const r = nr("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, im = (t) => (Number(t) / 1e6).toLocaleString("en-GB", { maximumFractionDigits: 6 });
function GT(t) {
  let n = (() => {
    try {
      const v = JSON.parse(t.store.get(Zd) || "null");
      return v && typeof v.old == "string" ? v : null;
    } catch {
      return null;
    }
  })();
  const r = (v) => {
    n = v, t.store.set(Zd, v ? JSON.stringify(v) : null), t.changed();
  };
  let s = null, o = !1, i = "", c = !1;
  function a(v) {
    o || (s == null ? void 0 : s.for) === v && (s.n !== null || Date.now() - s.at < 3e4) || (o = !0, t.json("/radio/gift/shelf?root=" + encodeURIComponent(v) + "&limit=1").then(
      (y) => {
        s = { for: v, n: Number.isSafeInteger(y == null ? void 0 : y.total) ? y.total : null, at: Date.now() };
      },
      () => {
        s = { for: v, n: null, at: Date.now() };
      }
    ).finally(() => {
      o = !1, t.changed();
    }));
  }
  const d = () => !!n, h = () => !!(n != null && n.removed);
  function u(v) {
    v.listening && (i = "", r({ old: v.listening }));
  }
  const g = () => {
    i = "", r(null);
  };
  function w(v) {
    var M;
    if (!n) return null;
    n.removed && v.listening === n.old && (n = { old: n.old }, t.store.set(Zd, JSON.stringify(n)));
    const y = [], E = (tt, it) => y.push(nr("p", `Replacing your old player · step ${tt} of 3 · ${it}`, "ppp-cyan")), U = () => Ko("Stop · keep my old player", g, "quiet");
    if (v.listening && v.listening !== n.old) {
      if (!n.removed)
        return g(), null;
      y.push(nr("p", "Your new player is ready ✓ Your old one is empty and no longer on this device.", "ppp-ok")), v.phrase && !v.backedUp ? y.push(nr("p", "First, write down your new player’s 24 backup words. They are the only way back in if this passkey is ever lost."), Ko("Back up my player · 24 words", t.backup, "primary")) : v.backedUp && y.push(nr("p", "Its 24 backup words are written down ✓", "ppp-ok"));
      const tt = v.passkeyName ? `the one called “${v.passkeyName}”` : "the newest one";
      return y.push(nr("p", `Your phone still has the old player’s passkey. You can delete it in your phone’s saved passwords (search for “xtrata”) if you like: keep ${tt}, which is this new player. Deleting a passkey cannot be undone, so do it only after the backup words are written down, and only if you are sure which is which. Leaving it there does no harm.`, "ppp-mute")), y.push(Ko("Done", g, "quiet")), y;
    }
    if (!v.listening || n.removed)
      return n.removed ? (E(3, "claim your new player"), y.push(nr("p", "Old player removed from this device ✓ Now claim your free player: it is made with a new passkey and comes with 24 backup words.", "ppp-ok")), y.push(Ko("Hide this", g, "quiet")), y) : null;
    if (a(n.old), v.step === "locked" || v.step === "intro")
      return E(1, "empty it"), y.push(nr("p", "Unlock your old player so it can be emptied."), Ko("Unlock my old player", t.unlock, "primary"), U()), y;
    const F = t.keepBoth(v), k = (tt) => (E(1, "empty it"), y.push(nr("p", tt, "ppp-warn")), F && y.push(Ko("Keep both players instead", () => {
      g(), F();
    }, "primary")), y.push(U()), y);
    if (v.slot !== 0) return k("An album is open. Go back to your own player first.");
    if ((s == null ? void 0 : s.for) !== n.old)
      return E(1, "empty it"), y.push(nr("p", "Checking what this player has…", "ppp-mute"), U()), y;
    if (s.n === null) return k("Could not check whether this player has albums of its own, so it will not be removed. Try again shortly.");
    if (s.n > 0) return k(`This player has ${s.n === 1 ? "an album" : `${s.n} albums`} of its own. Replacing it would leave ${s.n === 1 ? "it" : "them"} behind, so it stays.`);
    if (((M = v.award) == null ? void 0 : M.state) === "claimed" && v.award.holds !== !1) return k("This player holds a Music Hero record. Send the record to another address first, or keep both players.");
    if (v.depositPending || v.entries.some((tt) => ["prepared", "signed", "unknown", "pending"].includes(String(tt.status))))
      return E(1, "empty it"), y.push(nr("p", "Something is still on its way in or out of this player. This carries on by itself once it has settled.", "ppp-mute"), U()), y;
    if (v.balance === void 0)
      return E(1, "empty it"), y.push(nr("p", "Checking what it holds…", "ppp-mute"), U()), y;
    if (v.balance > t.dust(v))
      return E(1, "empty it"), y.push(nr("p", `It holds ${im(v.balance)} STX. Send it back${v.returnTo ? ` to ${t.who(v.returnTo)}` : ""} first: nothing may be left in a player you are about to remove.`)), v.returnTo || v.gift ? y.push(Ko("Send everything back", t.returnAll, "primary")) : y.push(nr("p", "There is nowhere set to send it. Connect a Stacks wallet and link it to this player, then come back here.", "ppp-warn"), Ko("Connect Stacks wallet", Eu, "primary")), y.push(U()), y;
    E(2, "remove it from this device"), y.push(nr("p", v.balance > 0n ? `Empty ✓ (the ${im(v.balance)} STX left is less than the network fee to move it).` : "Empty ✓", "ppp-ok")), y.push(nr("p", "What stays behind with the old player: its likes, its play history and any progress toward a Music Hero award. Your new player starts fresh.", "ppp-mute"));
    const $ = Ko(c ? "Check the box below…" : "Remove my old player", () => {
      c || (c = !0, i = "", t.changed(), t.forget().then(() => {
        r({ old: n.old, removed: !0 });
      }, (tt) => {
        i = /cancel/i.test((tt == null ? void 0 : tt.message) || "") ? "" : (tt == null ? void 0 : tt.message) || "It was not removed.";
      }).finally(() => {
        c = !1, t.changed();
      }));
    }, "primary");
    return $.disabled = c || !!v.busy, y.push($, U()), i && y.push(nr("p", i, "ppp-warn")), y;
  }
  return { active: d, claiming: h, start: u, stop: g, lines: w };
}
const sn = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, ma = (t, e, n = "") => {
  const r = sn("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, XT = (t) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(t) });
function KT(t) {
  const e = (g) => "xtrata.radio.move.to.v1:" + g;
  let n = null, r = !1, s = "", o = "", i = "", c = null;
  const a = (g) => {
    const w = (t.store.get(e(g)) || "").trim();
    return Er(w) && w !== g ? w : "";
  };
  async function d(g) {
    if (!r) {
      r = !0, t.changed();
      try {
        const w = encodeURIComponent(g), [v, y] = await Promise.all([t.json("/radio/release/songs?wallet=" + w), t.json("/radio/release/images?wallet=" + w)]);
        if (!Array.isArray(v == null ? void 0 : v.songs) || !Array.isArray(y == null ? void 0 : y.images)) throw new Error("unreadable");
        n = { for: g, at: Date.now(), error: "", view: {
          songs: v.songs.filter((E) => Number.isSafeInteger(E == null ? void 0 : E.id)).map((E) => ({ id: E.id, title: String(E.title ?? "") })),
          images: y.images.filter((E) => Number.isSafeInteger(E)),
          more: !!v.more || !!y.more
        } };
      } catch {
        n = { for: g, at: Date.now(), view: null, error: "Could not read what this player holds right now. Try again shortly." };
      } finally {
        r = !1, t.changed();
      }
    }
  }
  async function h(g, w) {
    if (!s) {
      s = g.id, o = "", t.changed();
      try {
        const v = await t.signGive(g.id, w, { title: g.title, copy: g.copy }), y = await t.json("/radio/release/give", XT(v));
        t.gave(y == null ? void 0 : y.albums, y == null ? void 0 : y.archived), o = `Given ✓ ${g.title} No. ${g.copy} is now in that player.`;
      } catch (v) {
        const y = (v == null ? void 0 : v.message) || "";
        o = /cancel/i.test(y) ? "" : y || "It was not given. Try again.";
      } finally {
        s = "", t.changed();
      }
    }
  }
  function u(g) {
    const w = t.player();
    if (!w.address) return null;
    const v = w.address, y = [];
    if (y.push(sn("p", "For moving what this player holds to another player of yours, such as a new one with 24 backup words. Each thing goes only when you confirm it in the listening wallet box.", "ppp-mute")), !w.unlocked)
      return y.push(sn("p", "Unlock your player first.", "ppp-warn")), y;
    const E = a(v);
    if (c || (c = sn("input"), c.type = "text", c.placeholder = "SP… address of your other player", c.autocomplete = "off", c.spellcheck = !1, c.setAttribute("aria-label", "Address of the player to move to"), c.oninput = () => {
      i = c.value;
    }), !E) {
      c.value = i;
      const nt = ma("Move to this player", () => {
        const b = i.trim();
        if (!Er(b)) {
          o = "Enter a Stacks address starting SP (a .btc name will not work here).", t.changed();
          return;
        }
        if (b === v) {
          o = "That is this player itself. Enter the other player’s address.", t.changed();
          return;
        }
        t.store.set(e(v), b), i = "", o = "", t.changed();
      }, "tiny"), j = sn("div", "", "ppp-pick");
      return j.append(c, " ", nt), y.push(j), o && y.push(sn("p", o, "ppp-warn")), y;
    }
    const U = sn("p", "Moving to ", "");
    if (U.append(sn("code", E, "ppp-addr-full"), " ", ma("Change", () => {
      t.store.set(e(v), null), t.changed();
    }, "tiny")), y.push(U), !g) return y;
    const F = t.busy() || !!s, k = t.copies();
    y.push(sn("p", "1 · Your copies of editions", "ppp-cyan")), k.length || y.push(sn("p", "This player has no copies of editions.", "ppp-mute"));
    for (const nt of k) {
      const j = sn("p", `${nt.title} · No. ${nt.copy} `, "");
      if (nt.plays) j.append(sn("span", "stays: its plays are in an album wallet of this player", "ppp-mute"));
      else {
        const b = ma(s === nt.id ? "Confirm in the box below…" : "Give to that player", () => void h(nt, E), "tiny");
        b.disabled = F, j.append(b);
      }
      y.push(j);
    }
    y.push(sn("p", "2 · Songs, covers and your record", "ppp-cyan")), ((n == null ? void 0 : n.for) !== v || n.error && Date.now() - n.at > 3e4) && (r || d(v));
    const $ = t.sent(), M = t.record(), tt = (nt, j) => {
      const b = sn("p", `#${nt} · ${j} `, ""), N = $[String(nt)];
      if (N) {
        b.append(sn("span", N.to === E ? "on its way ✓ " : `sent to ${N.to} `, "ppp-ok"));
        const K = sn("a", "tx");
        K.href = t.explorer(N.txid), K.target = "_blank", K.rel = "noopener", b.append(K);
      } else {
        const K = ma("Send", () => void t.sendInscription(nt, E), "tiny");
        K.disabled = F, b.append(K);
      }
      return b;
    };
    if (!n || n.for !== v || r) y.push(sn("p", "Checking what this player holds…", "ppp-mute"));
    else if (!n.view) y.push(sn("p", n.error, "ppp-warn"), ma("Try again", () => void d(v), "tiny"));
    else {
      const nt = n.view;
      nt.songs.length && y.push(sn("p", "Sending a song ends any edition made from it, for good (copies already made stay theirs). End your editions in Masters first if you would rather do it yourself. You can make new ones from the other player.", "ppp-warn"));
      for (const j of nt.songs) y.push(tt(j.id, `${j.title || "Song"} (song)`));
      for (const j of nt.images) j !== M && y.push(tt(j, "image"));
      nt.more && y.push(sn("p", "This player holds more than fits here. Send these, then look again.", "ppp-mute"));
    }
    M !== null && y.push(tt(M, "your Music Hero record")), n != null && n.view && !n.view.songs.length && !n.view.images.length && M === null && y.push(sn("p", "Nothing to send: this player holds no songs, covers or record.", "ppp-mute")), y.push(sn("p", "One at a time: send one, wait a minute or two for it to confirm, then the next. Each costs a small network fee from this player, so send these before the STX.", "ppp-mute")), y.push(sn("p", "3 · Last, the STX", "ppp-cyan"));
    const it = t.linked();
    if (it) y.push(sn("p", `This player is linked to ${it}, so its STX can only go back there. Return all, then send it on from that wallet if you want it in the other player.`, "ppp-mute"));
    else if (t.returnTo() === E) y.push(sn("p", "Returns now go to that player ✓ Once everything else has arrived, tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.", "ppp-ok"));
    else {
      y.push(sn("p", "Point this player’s returns at that player, then tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.", "ppp-mute"));
      const nt = ma("Send returns to that player", () => t.setReturnTo(E), "tiny");
      nt.disabled = F, y.push(nt);
    }
    return y.push(sn("p", "What stays with this player: its likes, its play history and its place on the giveaway wall. Its record’s plaque keeps this player’s address for good.", "ppp-mute")), o && y.push(sn("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), y;
  }
  return { body: u };
}
const Ct = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, qn = (t, e, n, r) => {
  const s = Ct("button", t, e);
  return s.type = "button", s.onclick = (o) => {
    o.stopPropagation(), n(o);
  }, r && s.setAttribute("aria-label", r), s;
}, YT = (t) => [...t].reduce((e, n) => e * 31 + n.charCodeAt(0) >>> 0, 7) % 360, Pl = (t) => String(t).padStart(2, "0"), am = (t) => t <= 1 ? 1 : t <= 4 ? 2 : t <= 9 ? 3 : Math.ceil(Math.sqrt(t)), qT = (t) => t <= 8 ? 1 : 2;
function WT(t) {
  let e = [...t].reduce((r, s) => r * 33 + s.charCodeAt(0) >>> 0, 5381);
  const n = [];
  for (let r = 0; r < 34; r++)
    e = e * 1103515245 + 12345 >>> 0, n.push(1 + (e >>> 16) % 4);
  return n;
}
const cm = () => {
  try {
    return window.matchMedia("(min-width: 700px)").matches;
  } catch {
    return !1;
  }
}, ZT = () => {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}, Jd = (t, e, n) => Math.min(n, Math.max(e, t)), JT = (t, e) => {
  const n = e ? 180 : 0;
  return n + Math.round((t - n) / 360) * 360;
}, Hl = (t) => Math.cos(t * Math.PI / 180) > 0;
function H2(t) {
  const e = t.layout === "shop", n = Ct("section", e ? "rk rk--shop" : "rk");
  n.setAttribute("aria-label", e ? "Shop" : "Your albums");
  let r = "", s = null, o = "front", i = "book", c = !1, a = "", d = !1;
  const h = () => ({ yaw: 0, pitch: 0, lid: 0, rec: 0.3, shift: 0, zoom: 1, panX: 0, panY: 0 });
  let u = h(), g = h(), w = 0, v = 0, y = null;
  function E() {
    if (!y) return;
    const A = u, { body: _, zoom: H, faces: J } = y;
    if (H.style.transform = `translate(${A.panX.toFixed(1)}px, ${A.panY.toFixed(1)}px) scale(${A.zoom.toFixed(3)})`, y.cd) {
      _.style.transformOrigin = `${(50 - 50 * A.lid).toFixed(2)}% 50%`, _.style.transform = `translateX(${(A.shift * 100).toFixed(2)}%) rotateX(${A.pitch.toFixed(2)}deg) rotateY(${A.yaw.toFixed(2)}deg)`;
      const at = -178 * A.lid;
      J.lid && (J.lid.style.transform = `translateZ(6px) rotateY(${at.toFixed(2)}deg)`);
      const xt = Hl(A.yaw), It = Hl(A.yaw + at);
      U(J.tray, xt), U(J.rear, !xt), U(J.out, It && (A.lid > 0.02 || xt)), U(J.in, !It && A.lid > 0.02);
    } else {
      _.style.transform = `rotateX(${A.pitch.toFixed(2)}deg) rotateY(${A.yaw.toFixed(2)}deg)`;
      const at = Hl(A.yaw);
      U(J.front, at), U(J.back, !at), J.rec && (J.rec.style.transform = `translateX(${(A.rec * 100).toFixed(2)}%) translateZ(0)`), J.wrap && (J.wrap.style.transform = `translateX(${(-40 * Math.max(0, A.rec - 0.3)).toFixed(2)}%)`);
    }
  }
  const U = (A, _) => {
    if (!A) return;
    const H = _ ? "" : "hidden";
    A.style.visibility !== H && (A.style.visibility = H);
  };
  function F(A) {
    w = 0;
    const _ = v ? Math.min(0.05, (A - v) / 1e3) : 1 / 60;
    v = A;
    const H = ZT() ? 1 : 1 - Math.exp(-_ * 9);
    let J = !1;
    for (const at of Object.keys(u)) {
      const xt = g[at] - u[at];
      Math.abs(xt) < (at === "zoom" || at === "lid" || at === "rec" || at === "shift" ? 1e-3 : 0.05) ? u[at] = g[at] : (u[at] += xt * H, J = !0);
    }
    E(), J ? w = requestAnimationFrame(F) : v = 0;
  }
  const k = () => {
    w || (v = 0, w = requestAnimationFrame(F));
  }, $ = () => {
    u = { ...g }, E();
  };
  function M(A) {
    const _ = /* @__PURE__ */ new Map();
    let H = null, J = !1, at = 0;
    const xt = () => {
      const [et, Ft] = [..._.values()];
      return et && Ft ? Math.hypot(et.x - Ft.x, et.y - Ft.y) : 0;
    }, It = () => {
      const [et] = [..._.values()];
      H = { x: et.x, y: et.y, yaw: g.yaw, pitch: g.pitch, panX: g.panX, panY: g.panY, dist: xt(), zoom: g.zoom };
    };
    A.addEventListener("pointerdown", (et) => {
      _.set(et.pointerId, { x: et.clientX, y: et.clientY }), _.size === 1 && (J = !1), It();
    }), A.addEventListener("pointermove", (et) => {
      if (!_.has(et.pointerId) || !H) return;
      if (_.set(et.pointerId, { x: et.clientX, y: et.clientY }), _.size >= 2) {
        const Ke = xt();
        H.dist > 0 && (g.zoom = Jd(H.zoom * (Ke / H.dist), 1, 3), g.zoom === 1 && (g.panX = 0, g.panY = 0), J = !0, $());
        return;
      }
      const Ft = et.clientX - H.x, qt = et.clientY - H.y;
      if (!(!J && Math.hypot(Ft, qt) < 6)) {
        if (!J) {
          J = !0;
          try {
            A.setPointerCapture(et.pointerId);
          } catch {
          }
        }
        g.zoom > 1.02 ? (g.panX = H.panX + Ft, g.panY = H.panY + qt) : (g.yaw = H.yaw + Ft * 0.6, et.pointerType === "mouse" && (g.pitch = Jd(H.pitch - qt * 0.3, -35, 35))), $();
      }
    });
    const dt = (et) => {
      if (_.delete(et.pointerId), _.size) {
        It();
        return;
      }
      if (H = null, J) {
        it();
        return;
      }
      if (et.pointerType !== "mouse") {
        const Ft = Date.now();
        Ft - at < 320 ? (tt(g.zoom > 1.02 ? 1 : 2.2), at = 0, J = !0) : at = Ft;
      }
    };
    A.addEventListener("pointerup", dt), A.addEventListener("pointercancel", dt), A.addEventListener("click", (et) => {
      J && (et.stopPropagation(), et.preventDefault(), J = !1);
    }, !0), A.addEventListener("dblclick", (et) => {
      et.preventDefault(), tt(g.zoom > 1.02 ? 1 : 2.2);
    }), A.addEventListener("wheel", (et) => {
      et.ctrlKey && (et.preventDefault(), g.zoom = Jd(g.zoom * Math.exp(-et.deltaY / 200), 1, 3), g.zoom === 1 && (g.panX = 0, g.panY = 0), $());
    }, { passive: !1 });
  }
  function tt(A) {
    g.zoom = A, A === 1 && (g.panX = 0, g.panY = 0), k();
  }
  function it() {
    const A = b();
    if (!A) return;
    const _ = !Hl(g.yaw);
    _ && o !== "back" ? (o = "back", Dt(A)) : !_ && o === "back" && (o = "front", Dt(A));
  }
  const nt = (A, _, H) => (_ ? A.style.backgroundImage = `url("${_.replace(/"/g, "%22")}")` : A.style.backgroundColor = `hsl(${YT(H)} 45% 32%)`, A), j = (A, _) => nt(Ct("span", _), t.art(A), A.id), b = () => s ? t.albums().find((A) => A.key === s) : void 0;
  function N(A) {
    const _ = qn(`rk-sp${A.playing ? " is-on" : ""}${s === A.key ? " is-out" : ""}`, "", () => ot(A.key), `${A.title}${A.by ? ", " + A.by : ""}${A.playing ? ", playing now" : ""}`), H = Ct("span", "rk-sp-band");
    return H.append(Ct("span", "rk-sp-t", A.title), ...A.by ? [Ct("span", "rk-sp-b", A.by)] : []), _.append(j(A, "rk-sp-art"), H), _.setAttribute("aria-expanded", String(s === A.key)), _;
  }
  function K(A) {
    const _ = qn(`rk-lp${A.playing ? " is-on" : ""}${s === A.key ? " is-out" : ""}`, "", () => ot(A.key), `${A.title}${A.by ? ", " + A.by : ""}, vinyl${A.playing ? ", playing now" : ""}`);
    return _.append(j(A, "rk-lp-art")), _.setAttribute("aria-expanded", String(s === A.key)), _;
  }
  function P(A) {
    const _ = qn(
      `rk-fc rk-fc--${A.format}${A.playing ? " is-on" : ""}${s === A.key ? " is-out" : ""}`,
      "",
      () => ot(A.key),
      [A.title, A.by, A.format === "vinyl" ? "vinyl" : "CD", A.tag, A.badge].filter(Boolean).join(", ")
    ), H = j(A, "rk-fc-art");
    return A.badge && H.append(Ct("span", "rk-fc-badge", A.badge)), _.append(H, Ct("b", "rk-fc-t", A.title), ...A.by ? [Ct("span", "rk-fc-b", A.by)] : [], ...A.tag ? [Ct("span", "rk-fc-tag", A.tag)] : [], ...A.mark ? [Ct("span", "rk-fc-mark", A.mark)] : []), _.setAttribute("aria-haspopup", "dialog"), _;
  }
  function ot(A) {
    if (A === null || s === A) {
      s = null, mt(!0);
      return;
    }
    s = A, o = "front", c = !1, d = !0, u = h(), g = h(), mt(!0), requestAnimationFrame(e ? () => {
      var _;
      return (_ = n.querySelector(".rk-out .rk-close")) == null ? void 0 : _.focus({ preventScroll: !0 });
    } : () => {
      var _;
      return (_ = n.querySelector(".rk-out")) == null ? void 0 : _.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }
  function Q(A, _) {
    const H = Ct("div", `rk-rear ${_}`);
    H.append(Ct("b", "rk-rear-t", A.title), Ct("span", "rk-rear-b", [A.by, `${A.songs.length} ${A.songs.length === 1 ? "song" : "songs"}`, A.copy].filter(Boolean).join(" · ")));
    const J = Ct("ol", "rk-songs"), at = qT(A.songs.length);
    J.style.setProperty("--cols", String(at)), J.style.setProperty("--rows", String(Math.ceil(A.songs.length / at))), A.songs.forEach((dt, et) => {
      const Ft = Ct("li"), qt = qn("rk-song", "", () => t.play(A, dt.id), `Play ${dt.title}`);
      qt.dataset.song = String(dt.id), qt.append(Ct("span", "rk-n", Pl(et + 1)), Ct("span", "rk-st", dt.title)), Ft.append(qt), J.append(Ft);
    });
    const xt = Ct("div", "rk-rear-f"), It = Ct("span", "rk-bars");
    It.setAttribute("aria-hidden", "true");
    for (const dt of WT(A.id)) {
      const et = Ct("i");
      et.style.width = `${dt}px`, It.append(et);
    }
    return xt.append(Ct("span", "rk-mark", A.format === "vinyl" ? "XTRATA MUSIC · PERMANENT RECORDS" : "XTRATA MUSIC · PERMANENT RECORDS & CDS"), It), H.append(J, xt), H;
  }
  function Yt(A) {
    const _ = qn("rk-cdisc", "", () => t.play(A), `Play ${A.title}`), H = nt(Ct("span", "rk-cdisc-face"), t.art(A), A.id);
    return H.append(Ct("b", "rk-cdisc-t", A.title), Ct("span", "rk-cdisc-b", A.by), Ct("span", "rk-cdisc-m", "XTRATA MUSIC · COMPACT DISC"), Ct("span", "rk-hub")), _.append(H), _;
  }
  function Ot(A) {
    const _ = Ct("div", "rk-book"), H = Ct("div", "rk-book-h");
    H.append(Ct("b", "", A.title), Ct("span", "", A.by));
    const J = Ct("div", "rk-tiles");
    return J.style.setProperty("--cols", String(am(A.songs.length))), J.style.setProperty("--rows", String(Math.ceil(A.songs.length / am(A.songs.length)))), A.songs.forEach((at, xt) => {
      const It = qn("rk-tile", "", () => t.play(A, at.id), `Play ${at.title}`);
      It.dataset.song = String(at.id);
      const dt = Ct("span", "rk-tile-art"), et = t.songArt(at.id);
      et ? nt(dt, et, A.id) : (nt(dt, t.art(A), A.id), dt.append(Ct("span", "rk-tile-no", Pl(xt + 1)))), dt.append(Ct("span", "rk-tile-now", "▶ PLAYING")), It.append(dt, Ct("span", "rk-tile-t", `${Pl(xt + 1)} · ${at.title}`)), J.append(It);
    }), _.append(H, J), _;
  }
  function rt(A) {
    const _ = Ct("div", "rk-stage rk-cdstage"), H = Ct("div", "rk-zoom"), J = Ct("div", "rk-case"), at = Ct("div", "rk-face rk-tray");
    at.append(Yt(A));
    const xt = Q(A, "rk-face rk-cd-rear"), It = Ct("div", "rk-lid"), dt = Ct("div", "rk-face rk-lid-out");
    dt.append(j(A, "rk-front-art"), Ct("span", "rk-hinge")), A.copy && dt.append(Ct("span", "rk-sticker", `${A.copy} · CD`)), dt.addEventListener("click", () => St(A, "open"));
    const et = Ct("div", "rk-face rk-lid-in");
    return et.append(Ot(A)), It.append(dt, et), J.append(at, xt, It), H.append(J), _.append(H), M(_), y = { stage: _, zoom: H, body: J, faces: { tray: at, rear: xt, lid: It, out: dt, in: et }, cd: !0 }, _;
  }
  function L(A) {
    const _ = Ct("div", "rk-stage rk-lpstage"), H = Ct("div", "rk-zoom"), J = Ct("div", "rk-lpwrap"), at = Ct("div", "rk-jacket"), xt = qn("rk-rec", "", () => t.play(A), `Play ${A.title}`), It = Ct("span", "rk-rec-spin");
    It.append(nt(Ct("span", "rk-rec-label"), t.art(A), A.id), Ct("span", "rk-rec-hole")), xt.append(It);
    const dt = Ct("div", "rk-face rk-jk-front");
    dt.append(j(A, "rk-front-art")), A.copy && dt.append(Ct("span", "rk-sticker", `${A.copy} · Vinyl`)), dt.addEventListener("click", () => St(A, o === "out" ? "front" : "out"));
    const et = Q(A, "rk-face rk-jk-back");
    return at.append(xt, dt, et), J.append(at), H.append(J), _.append(H), M(_), y = { stage: _, zoom: H, body: at, faces: { front: dt, back: et, rec: xt, wrap: J }, cd: !1 }, _;
  }
  function B(A) {
    const _ = Ct("div", "rk-acts"), H = A.format === "cd", J = [qn("rk-play", A.playing ? "▶ Playing · go to it" : "▶ Play album", () => t.play(A))];
    A.playing && J.push(qn("rk-btn", "Back to the radio", () => t.stop(A)));
    const at = qn("rk-btn", o === "back" ? "Front" : "Turn over", () => St(A, o === "back" ? "front" : "back"));
    if (H ? J.push(qn("rk-btn", o === "open" ? "Close case" : "Open case", () => St(A, o === "open" ? "front" : "open")), at) : J.push(qn("rk-btn", o === "out" ? "Record back in" : "Take record out", () => St(A, o === "out" ? "front" : "out")), at), !e) {
      const et = qn("rk-btn", "Put away", () => {
        s = null, t.archive(A, !0), mt(!0);
      });
      et.disabled = t.busy(), J.push(et);
    }
    _.append(...J);
    const xt = [];
    if (H && o === "open") {
      const et = Ct("div", "rk-parts");
      et.setAttribute("role", "group"), et.setAttribute("aria-label", "What to look at");
      const Ft = [["book", "Booklet"], ["disc", "Disc"], ...cm() ? [["both", "Both"]] : []];
      for (const [qt, Ke] of Ft) {
        const le = qn("rk-part", Ke, () => {
          i = qt, wt(), Dt(A);
        });
        le.setAttribute("aria-pressed", String(i === qt)), et.append(le);
      }
      xt.push(et);
    }
    xt.push(_, Ct("p", "rk-tip", "Drag to turn it · pinch or double-tap to zoom"));
    const It = H ? o === "open" : o === "out", dt = A.songs.filter((et) => {
      var Ft;
      return (Ft = A.songNotes) == null ? void 0 : Ft[et.id];
    });
    if (It && (A.liner || dt.length)) {
      const et = Ct("div", "rk-words");
      if (et.append(Ct("h4", "rk-words-h", H ? "In the booklet" : "On the inner sleeve")), A.liner) for (const Ft of A.liner.split(/\n{2,}/)) et.append(Ct("p", "rk-liner", Ft));
      if (dt.length) {
        const Ft = Ct("ol", "rk-snotes");
        for (const qt of dt) {
          const Ke = Ct("li");
          Ke.dataset.song = String(qt.id), Ke.append(Ct("b", "", `${Pl(A.songs.indexOf(qt) + 1)} · ${qt.title}`), Ct("p", "", A.songNotes[qt.id])), Ft.append(Ke);
        }
        et.append(Ft);
      }
      xt.push(et);
    }
    return xt;
  }
  function wt() {
    const A = b();
    g.pitch = 0, g.zoom = 1, g.panX = 0, g.panY = 0, g.yaw = JT(g.yaw, o === "back"), g.lid = o === "open" ? 1 : 0, g.rec = o === "out" ? 0.78 : 0.3, g.shift = o === "open" && (A == null ? void 0 : A.format) === "cd" ? i === "book" ? 1 : i === "both" ? 0.5 : 0 : 0, k();
  }
  function St(A, _) {
    _ === "open" && o !== "open" && (i = cm() ? "both" : "book"), o = _, wt(), Dt(A);
  }
  function Dt(A, _) {
    const H = n.querySelector(".rk-out");
    if (!H) return;
    H.dataset.view = o, H.dataset.part = i, H.querySelectorAll(".rk-parts, .rk-acts, .rk-tip, .rk-words").forEach((at) => at.remove());
    const J = H.querySelector(".rk-detail") ?? H.querySelector(".rk-close");
    for (const at of B(A)) H.insertBefore(at, J);
    Gt();
  }
  function Rt(A) {
    var J;
    const _ = Ct("div", `rk-out rk-${A.format}${d ? " is-enter" : ""}${e ? " rk-sheet" : ""}`);
    d = !1, _.dataset.view = o, _.dataset.part = i, e && (_.setAttribute("role", "dialog"), _.setAttribute("aria-modal", "true"), _.setAttribute("aria-label", A.title));
    const H = (J = t.detail) == null ? void 0 : J.call(t, A);
    return H && H.classList.add("rk-detail"), _.append(
      A.format === "cd" ? rt(A) : L(A),
      ...B(A),
      ...H ? [H] : [],
      qn("rk-close", "✕", () => {
        s = null, mt(!0);
      }, e ? "Back to the shelves" : "Put it back on the rack")
    ), e && _.addEventListener("keydown", (at) => {
      at.key === "Escape" && (s = null, mt(!0));
    }), _;
  }
  function Gt() {
    const A = t.now(), _ = b(), H = !!(_ != null && _.playing) && A.playing;
    n.querySelectorAll("[data-song]").forEach((J) => J.classList.toggle("is-now", !!(_ != null && _.playing) && Number(J.dataset.song) === A.id)), n.querySelectorAll(".rk-cdisc, .rk-rec").forEach((J) => J.classList.toggle("is-spin", H));
  }
  function $t(A) {
    const _ = Ct("div", "rk-arc");
    if (!A.length)
      return _.append(Ct("p", "rk-mute", "Nothing put away.")), _;
    for (const H of A) {
      const J = Ct("div", "rk-arc-row"), at = Ct("span", "rk-arc-t");
      at.append(Ct("b", "", H.title), Ct("small", "", [H.by, H.format === "vinyl" ? "Vinyl" : "", H.copy].filter(Boolean).join(" · "))), J.append(j(H, "rk-arc-art"), at, qn("rk-btn", "Back on the rack", () => t.archive(H, !1))), H.removable && J.append(qn("rk-btn rk-rm", "Remove", () => t.remove(H), `Remove ${H.title} from your player`));
      for (const xt of J.querySelectorAll("button")) xt.disabled = t.busy();
      _.append(J);
    }
    return _.append(Ct("p", "rk-mute", "Put away is not gone: an album stays yours, out of sight, until you bring it back. Remove takes an album you added off your player; its link adds it again.")), _;
  }
  function mt(A = !1) {
    var ue, me, en, D, z;
    const _ = t.albums(), H = s ? _.find((W) => W.key === s) : void 0, J = JSON.stringify([_.map((W) => [W.key, W.archived, W.playing, W.copy, W.format, W.tag, W.badge, W.mark, !!W.liner, W.songNotes ? Object.keys(W.songNotes).length : 0, !!t.art(W)]), s, H == null ? void 0 : H.songs.map((W) => !!t.songArt(W.id)), c, t.note(), t.busy(), _.length ? "" : ((ue = t.empty) == null ? void 0 : ue.call(t)) ?? ""]), at = ((me = t.stamp) == null ? void 0 : me.call(t)) ?? "";
    if (!A && J === a) {
      if (at !== r && H) {
        r = at;
        const W = n.querySelector(".rk-out .rk-detail"), R = (en = t.detail) == null ? void 0 : en.call(t, H);
        R && R.classList.add("rk-detail"), W && R ? W.replaceWith(R) : W ? W.remove() : R && ((D = n.querySelector(".rk-out .rk-close")) == null || D.before(R));
      }
      Gt();
      return;
    }
    a = J, r = at;
    const xt = _.filter((W) => !W.archived), It = _.filter((W) => W.archived);
    s && !xt.some((W) => W.key === s) && (s = null), w && (cancelAnimationFrame(w), w = 0), y = null;
    const dt = [], et = Ct("div", "rk-head"), Ft = t.heading === void 0 ? "Your albums" : t.heading;
    if (Ft && et.append(Ct("h3", "rk-h", Ft)), !e && (It.length || c)) {
      const W = qn("rk-arc-btn", `Archived (${It.length})`, () => {
        c = !c, s = null, mt(!0);
      });
      W.setAttribute("aria-expanded", String(c)), et.append(W);
    }
    et.childElementCount && dt.push(et);
    const qt = t.note();
    qt && dt.push(Ct("p", "rk-warn", qt)), c && dt.push($t(It));
    const Ke = xt.filter((W) => W.format === "cd"), le = xt.filter((W) => W.format === "vinyl");
    xt.length || dt.push(Ct("p", "rk-mute", ((z = t.empty) == null ? void 0 : z.call(t)) ?? (It.length ? "Your rack is empty. The albums you put away are under Archived." : "No albums yet.")));
    const be = (W, R, ft, Et) => {
      if (!R.length) return;
      const Ut = Ct("div", `rk-shelf ${Et}`);
      Ut.setAttribute("role", "list"), Ut.setAttribute("aria-label", W);
      for (const we of R) {
        const At = ft(we);
        At.setAttribute("role", "listitem"), Ut.append(At);
      }
      dt.push(Ct("p", "rk-lab", `${W} · ${R.length.toLocaleString()}`), Ut);
      const Se = R.find((we) => we.key === s);
      Se && dt.push(Rt(Se));
    };
    e ? (be("CDs", Ke, P, "rk-faces"), be("Vinyl", le, P, "rk-faces rk-faces--lp")) : (be("CDs", Ke, N, "rk-cds"), be("Vinyl", le, K, "rk-crate")), e && document.documentElement.classList.toggle("rk-sheet-open", !!s);
    const fe = [...n.querySelectorAll(".rk-shelf")].map((W) => W.scrollLeft);
    n.replaceChildren(...dt), [...n.querySelectorAll(".rk-shelf")].forEach((W, R) => {
      fe[R] && (W.scrollLeft = fe[R]);
    }), y && (E(), JSON.stringify(u) !== JSON.stringify(g) && k()), Gt();
  }
  function Lt() {
    return !e && !t.albums().length ? null : (mt(), n);
  }
  return { render: Lt, takeOut: (A) => ot(A), current: () => s };
}
const lm = [["new", "Newest"], ["price", "Price"], ["left", "Fewest left"]], um = "xtrata.radio.shop.format.v1", dm = "xtrata.radio.shop.human.v1", QT = 6e4, tN = { single: "Single", ep: "EP", album: "Album" }, Fe = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, fm = (t) => Number.isSafeInteger(t) && t >= 0;
function eN(t) {
  const e = t == null ? void 0 : t.edition, n = e == null ? void 0 : e.content, r = e == null ? void 0 : e.terms;
  return !t || typeof t.id != "string" || typeof t.title != "string" || !Array.isArray(t.tracks) || !t.tracks.length || typeof t.artist != "string" || !n || n.format !== "cd" && n.format !== "vinyl" || !fm(n.size) || n.size < 1 || !r || typeof r.price != "string" || !/^\d{1,12}$/.test(r.price) || !["on-sale", "paused", "ended"].includes(r.status) || ![e.sold, e.reserved, e.remaining].every(fm) || typeof e.name != "string" ? null : { ...t, createdAt: Number(t.createdAt) || 0, edition: { ...e, soldOut: !!e.soldOut || e.sold >= n.size } };
}
const nN = (t) => t.edition.terms.inShop !== !1 && !(t.edition.terms.status === "ended" && !t.edition.soldOut && t.edition.terms.endedReason !== "sold-out"), rN = (t) => t.edition.terms.status === "on-sale" && !t.edition.soldOut, hm = (t) => BigInt(t.edition.terms.price) === 0n ? "Free" : `${Wo(t.edition.terms.price)} STX`, pm = (t) => {
  const e = t.edition.terms.plays;
  return e && /^\d{1,12}$/.test(e) ? BigInt(e) : 0n;
};
function oN(t, e) {
  const n = [...t];
  return e === "price" ? n.sort((r, s) => Number(BigInt(r.edition.terms.price) - BigInt(s.edition.terms.price)) || s.createdAt - r.createdAt) : e === "left" ? n.sort((r, s) => Number(r.edition.soldOut) - Number(s.edition.soldOut) || r.edition.remaining - s.edition.remaining || s.createdAt - r.createdAt) : n.sort((r, s) => s.createdAt - r.createdAt), n;
}
function sN(t) {
  let e = { items: null, at: -1 / 0, error: "" }, n = !1, r = t.store.get(um) === "vinyl" ? "vinyl" : "cd", s = "", o = "new", i = t.store.get(dm) === "1", c = (() => {
    try {
      const rt = new URLSearchParams(location.search), L = rt.get("release");
      return L && rt.get("buy") === "1" ? L : null;
    } catch {
      return null;
    }
  })();
  const a = /* @__PURE__ */ new Map();
  async function d() {
    if (!n) {
      n = !0;
      try {
        const rt = await t.json("/radio/release/shop");
        if (!Array.isArray(rt == null ? void 0 : rt.editions)) throw new Error("unreadable");
        e = { items: rt.editions.map(eN).filter((L) => !!L && nN(L)), at: Date.now(), error: "" };
      } catch {
        e = { items: e.items, at: Date.now(), error: "The shop can’t be shown right now. Try again shortly." };
      } finally {
        n = !1, t.changed();
      }
    }
  }
  const h = (rt) => {
    var L;
    return [rt.title, rt.subtitle, t.who(rt.artist), ((L = rt.edition.content.notes) == null ? void 0 : L.genre) ?? "", rt.edition.name].join(" ").toLowerCase();
  }, u = () => {
    const rt = e.items ?? [], L = s.trim().toLowerCase();
    return oN(rt.filter((B) => B.edition.content.format === r && (!i || !!B.edition.human) && (!L || L.split(/\s+/).every((wt) => h(B).includes(wt)))), o);
  }, g = (rt) => {
    if (t.owned(rt.id) !== void 0) return "In your rack";
    if (rt.edition.soldOut) return "Sold out";
    if (rt.edition.terms.status === "paused") return "Not on sale";
    if (rt.edition.remaining <= 5) return rt.edition.remaining === 0 ? "Being bought" : `${rt.edition.remaining} left`;
  }, w = (rt) => {
    var wt, St;
    const L = t.owned(rt.id), B = rt.edition.content.size;
    return {
      key: "e:" + rt.id,
      id: rt.id,
      title: rt.title,
      by: rt.subtitle || t.who(rt.artist),
      format: rt.edition.content.format,
      songs: $r(rt).map((Dt) => ({ id: Dt.id, title: Dt.title || `#${Dt.id}` })),
      ...typeof L == "number" ? { copy: `No. ${L} of ${B.toLocaleString()}` } : {},
      removable: !1,
      archived: !1,
      playing: t.playing(rt),
      tag: hm(rt) + (pm(rt) > 0n ? " · plays incl." : ""),
      ...g(rt) ? { badge: g(rt) } : {},
      ...rt.edition.human ? { mark: "Human made" } : {},
      ...(wt = rt.edition.content.notes) != null && wt.liner ? { liner: rt.edition.content.notes.liner } : {},
      ...(St = rt.edition.content.songNotes) != null && St.length ? { songNotes: Object.fromEntries(rt.edition.content.songNotes.map((Dt) => [Dt.id, Dt.note])) } : {}
    };
  }, v = () => (a.clear(), u().map((rt) => (a.set("e:" + rt.id, rt), w(rt))));
  function y(rt) {
    var mt, Lt;
    const L = a.get(rt.key);
    if (!L) return null;
    const B = L.edition, wt = B.content.size, St = Fe("div", "", "shp-deal");
    if (St.append(Fe("p", [B.name, B.content.format === "vinyl" ? "Vinyl" : "CD", tN[B.content.kind ?? ""] ?? ""].filter(Boolean).join(" · "), "shp-ed")), St.append(Fe("h3", L.title, "shp-t")), St.append(Fe("p", `Released by ${L.subtitle ? `${L.subtitle} · ` : ""}${t.who(L.artist)}`, "shp-by")), B.human) {
      const ye = Fe("details", "", "shp-human"), X = B.human.how === "declared" && B.human.at ? ` · declared later, ${new Date(B.human.at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}` : "";
      ye.append(Fe("summary", `✋ Human made${X}`), Fe("p", `Declared and signed by the artist. ${B.human.definition ?? ""} Xtrata does not check it: it is the artist’s own word, signed for good.`.trim())), St.append(ye);
    }
    const Dt = Fe("p", "", "shp-price");
    Dt.append(Fe("b", hm(L))), pm(L) > 0n && Dt.append(Fe("span", ` + about ${(B.terms.playsApprox ?? 0).toLocaleString()} plays of it included`)), St.append(Dt);
    const Rt = B.soldOut ? `Sold out · all ${wt.toLocaleString()} copies have gone` : `${B.sold.toLocaleString()} of ${wt.toLocaleString()} sold · ${B.remaining.toLocaleString()} left${B.reserved ? ` (${B.reserved.toLocaleString()} being paid for)` : ""}`;
    St.append(Fe("p", Rt, B.soldOut ? "shp-count is-out" : "shp-count"));
    const Gt = t.owned(L.id);
    if (B.terms.status === "paused" && Gt === void 0) St.append(Fe("p", "Not on sale right now. The artist can put it back on sale.", "shp-warn"));
    else if (Gt !== void 0 || rN(L)) {
      const ye = Fe("div", "", "shp-buy");
      ye.append(...t.buyBox(L)), St.append(ye);
    }
    const $t = B.content.notes ?? {};
    if ((mt = B.shopNote) != null && mt.text) {
      const ye = Fe("div", "", "shp-words shp-note");
      ye.append(Fe("h4", "From the artist"), ...B.shopNote.text.split(/\n{2,}/).map((X) => Fe("p", X))), St.append(ye);
    }
    if ($t.genre && St.append(Fe("p", $t.genre, "shp-genre")), $t.description) {
      const ye = Fe("div", "", "shp-words");
      ye.append(Fe("h4", "About it"), ...$t.description.split(/\n{2,}/).map((X) => Fe("p", X))), St.append(ye);
    }
    if ($t.credits) {
      const ye = Fe("div", "", "shp-words");
      ye.append(Fe("h4", "Credits"), ...$t.credits.split(/\n+/).map((X) => Fe("p", X))), St.append(ye);
    }
    return ($t.liner || (Lt = B.content.songNotes) != null && Lt.length) && St.append(Fe("p", B.content.format === "vinyl" ? "Take the record out to read the words on its inner sleeve." : "Open the case to read the words in its booklet.", "shp-hint")), St;
  }
  const E = H2({
    layout: "shop",
    heading: null,
    albums: v,
    art: (rt) => {
      const L = a.get(rt.key);
      return L ? t.coverArt(L) : "";
    },
    songArt: t.songArt,
    now: t.now,
    play: (rt, L) => {
      const B = a.get(rt.key);
      B && t.play(B, L);
    },
    stop: (rt) => {
      const L = a.get(rt.key);
      L && t.stop(L);
    },
    archive: () => {
    },
    remove: () => {
    },
    note: () => "",
    busy: () => !1,
    detail: y,
    stamp: () => `${t.buyState()}|${e.at}`,
    empty: () => e.items ? e.error ? e.error : s.trim() ? `Nothing on the ${r === "cd" ? "CD" : "vinyl"} shelves matches “${s.trim()}”${i ? " and is human made" : ""}.` : i ? `No ${r === "cd" ? "CDs" : "vinyl"} declared human made yet. Turn “Human made only” off to see everything.` : r === "cd" ? "No CDs in the shop yet." : "No vinyl in the shop yet." : e.error || "Opening the shop…"
  }), U = Fe("div", "", "shp"), F = Fe("div", "", "shp-top"), k = Fe("p", "Editions artists have pressed. Take one out to look inside, play it, and buy it if you love it.", "shp-intro"), $ = Fe("div", "", "shp-fmt");
  $.setAttribute("role", "tablist"), $.setAttribute("aria-label", "Shelves");
  const M = (rt) => {
    const L = Fe("button", "", "shp-fmt-b");
    return L.type = "button", L.setAttribute("role", "tab"), L.dataset.f = rt, L.onclick = () => {
      r !== rt && (r = rt, t.store.set(um, rt), E.takeOut(null), Q(), t.changed());
    }, L;
  }, tt = M("cd"), it = M("vinyl");
  $.append(tt, it);
  const nt = Fe("div", "", "shp-find"), j = Fe("input");
  j.type = "search", j.placeholder = "Search the shop", j.autocomplete = "off", j.spellcheck = !1, j.setAttribute("aria-label", "Search the shop"), j.oninput = () => {
    s = j.value, E.takeOut(null), t.changed();
  };
  const b = Fe("select");
  b.setAttribute("aria-label", "Sort");
  for (const [rt, L] of lm) {
    const B = Fe("option", L);
    B.value = rt, b.append(B);
  }
  b.onchange = () => {
    var rt;
    o = ((rt = lm.find(([L]) => L === b.value)) == null ? void 0 : rt[0]) ?? "new", t.changed();
  };
  const N = Fe("label", "", "shp-hm"), K = Fe("input");
  K.type = "checkbox", K.checked = i, K.onchange = () => {
    i = K.checked, t.store.set(dm, i ? "1" : null), E.takeOut(null), Q(), t.changed();
  }, N.append(K, document.createTextNode(" Human made only")), N.title = "Only editions whose artist declared and signed that the music is human made", nt.append(j, b);
  const P = Fe("a", "Walk into the 3D record shop ↗", "shp-walk");
  P.href = t.walkUrl, P.target = "_blank", P.rel = "noopener", F.append(k, $, nt, N);
  const ot = Fe("div", "", "shp-body");
  U.append(F, ot, P);
  function Q() {
    const rt = e.items ?? [], L = (B) => rt.filter((wt) => wt.edition.content.format === B && (!i || !!wt.edition.human)).length;
    tt.textContent = e.items ? `CDs · ${L("cd")}` : "CDs", it.textContent = e.items ? `Vinyl · ${L("vinyl")}` : "Vinyl";
    for (const B of [tt, it]) B.setAttribute("aria-selected", String(B.dataset.f === r));
  }
  function Yt(rt) {
    if (!rt)
      return E.current() && E.takeOut(null), U;
    if (!n && Date.now() - e.at > (e.error ? 15e3 : QT) && d(), c && e.items) {
      const B = e.items.find((wt) => wt.id === c);
      if (c = null, B) {
        r = B.edition.content.format, s = "", j.value = "", Q();
        const wt = E.render();
        wt && ot.firstChild !== wt && ot.replaceChildren(wt), E.takeOut("e:" + B.id);
      }
    }
    Q();
    const L = E.render();
    return L && ot.firstChild !== L && ot.replaceChildren(L), U;
  }
  return { render: Yt, wants: () => !!c };
}
const gm = (t) => {
  if (t.step === "off" || t.step === "elsewhere" || t.step === "not-invited" || t.step === "unsupported") return;
  const e = t.root ?? t.listening;
  return e && /^S[PM][0-9A-Z]{20,60}$/.test(e) ? e : void 0;
}, iN = (t) => t.length > 12 ? `${t.slice(0, 6)}…${t.slice(-4)}` : t, aN = (t, e = 16) => {
  const n = [...t];
  if (n.length <= e) return t;
  const r = Math.min(7, Math.max(4, Math.floor((e - 1) / 2)));
  return n.slice(0, e - 1 - r).join("") + "…" + n.slice(-r).join("");
}, ym = { cd: "CD", vinyl: "Vinyl" }, Qd = 1e4, gi = { description: 1e3, credits: 1e3, genre: 40, liner: 4e3 }, tf = 500, cN = 1e3, ef = {
  v1: "Human made: the music, the melodies and the words come from people. Using tools along the way is fine, AI tools included, as long as a person wrote and shaped it. Music generated by an AI from a prompt is not human made."
}, nf = "v1", lN = 10000n, uN = (t) => Number(t / Vn(ro)), gt = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, mn = (t, e, n, r) => {
  const s = gt("button", t, e);
  return s.type = "button", s.onclick = n, r && (s.dataset.k = r), s;
}, dN = 5 * 6e4, Ul = (t) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(t) }), fN = (t) => t <= 1 ? "Single" : t <= 5 ? "EP" : "Album", mm = { single: "Single", ep: "EP", album: "Album" }, yi = (t) => {
  if (!/^\d{1,18}$/.test(t)) return "Price unavailable";
  const e = BigInt(t);
  if (e === 0n) return "Free";
  const n = e / 1000000n, r = (e % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return `${n}${r ? "." + r : ""} STX`;
}, Ol = (t) => {
  const e = t.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(e);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r === 0n || r >= v2 && r <= k2 ? r.toString() : null;
}, wm = (t) => t === "0" ? "" : yi(t).replace(/ STX$/, ""), rf = (t) => {
  const e = t.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(e);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r >= lN ? r.toString() : null;
}, Xs = (t, e, n = e + "s") => `${t.toLocaleString()} ${t === 1 ? e : n}`, hN = { artist: "Ended by you", "sold-out": "Sold out", "master-moved": "Ended: a song or the cover left this player" }, of = () => ({ tracks: [], title: "", format: "vinyl", cover: null, size: "100", free: !1, price: "1", genre: "", description: "", credits: "", inShop: !0, start: "on-sale", withPlays: !1, plays: "0.1", liner: "", songNotes: {}, human: !1 }), sf = (t) => `about ${uN(BigInt(t)).toLocaleString()} plays`;
function pN(t, e) {
  let n, r = null, s = null, o = null, i = !1, c = !1, a = !1, d = !1, h = null, u = -1 / 0, g = !1, w, v = "closed", y = of(), E = null, U = "", F = "", k = "", $ = null, M = !1, tt = !1, it = 0, nt = "";
  Oc(() => {
    r != null && r.length && (it++, Lt());
  });
  const j = () => {
    it++, Lt();
  }, b = (X) => {
    X !== w && (w = X, window.dispatchEvent(new CustomEvent("xtrata:radio-masters", { detail: { has: X } })));
  };
  async function N(X) {
    var at, xt, It, dt;
    if (g) return;
    g = !0, tt || (tt = !0, e.json("/radio/release/config").then((et) => {
      M = (et == null ? void 0 : et.playsIncluded) === !0, it++, e.changed();
    }, () => {
      tt = !1;
    }));
    const [A, _, H, J] = await Promise.allSettled([
      e.json(`/radio/release/songs?wallet=${encodeURIComponent(X)}`),
      e.json(`/radio/release/by?artist=${encodeURIComponent(X)}`),
      h ? Promise.resolve(null) : e.json("/radio/counts?range=all&chainLikes=0"),
      v !== "closed" ? e.json(`/radio/release/images?wallet=${encodeURIComponent(X)}`) : Promise.resolve(null)
    ]);
    if (g = !1, X === n) {
      if (u = e.now(), A.status === "fulfilled" && Array.isArray((at = A.value) == null ? void 0 : at.songs) ? (r = A.value.songs.filter((et) => Number.isSafeInteger(et == null ? void 0 : et.id) && typeof (et == null ? void 0 : et.title) == "string").map((et) => ({ id: et.id, title: et.title, artist: typeof et.artist == "string" ? et.artist : "" })), i = !1) : i = !0, _.status === "fulfilled" && Array.isArray((xt = _.value) == null ? void 0 : xt.releases) ? (s = _.value.releases, c = !1) : c = !0, H.status === "fulfilled" && H.value) {
        const et = /* @__PURE__ */ new Map();
        for (const Ft of Array.isArray((It = H.value) == null ? void 0 : It.tracks) ? H.value.tracks : []) {
          const qt = Number(Ft == null ? void 0 : Ft.id);
          Number.isSafeInteger(qt) && et.set(qt, { plays: Number.isFinite(Ft == null ? void 0 : Ft.paid_plays) ? Ft.paid_plays : null, likes: Number.isFinite(Ft == null ? void 0 : Ft.onchain_likes) ? Ft.onchain_likes : null });
        }
        h = et, a = !1;
      } else H.status === "rejected" && (a = !0);
      J.status === "fulfilled" && J.value ? Array.isArray((dt = J.value) == null ? void 0 : dt.images) ? (o = J.value.images.filter((et) => Number.isSafeInteger(et)), d = !1) : d = !0 : J.status === "rejected" && (d = !0), it++, e.changed();
    }
  }
  const K = () => {
    u = -1 / 0, e.changed();
  }, P = (X) => /Cancelled in the listening wallet|cancel/i.test((X == null ? void 0 : X.message) ?? "");
  async function ot(X, A) {
    var _;
    if (!U) {
      if (!e.signEdition) {
        k = "Signing is not available here.", j();
        return;
      }
      U = X, k = "", F = "", j();
      try {
        return await A();
      } catch (H) {
        k = P(H) ? "Not signed. Nothing changed." : (H == null ? void 0 : H.message) || "Something went wrong. Nothing changed.";
        return;
      } finally {
        U = "", (_ = e.show) == null || _.call(e, "masters"), j();
      }
    }
  }
  function Q() {
    const X = y, A = Number(X.size), _ = X.free ? "0" : Ol(X.price), H = (It) => (k = It, j(), null);
    if (!X.tracks.length) return H("Choose at least one song.");
    if (!X.title.trim()) return H("Give it a title.");
    if (X.cover === null) return H("Choose a cover.");
    if (!Number.isSafeInteger(A) || A < 1 || A > Qd) return H(`Copies: 1 to ${Qd.toLocaleString()}.`);
    if (_ === null) return H("A price is free, or 0.1 to 1,000 STX.");
    const J = M && X.withPlays && _ !== "0" ? rf(X.plays) : "0";
    if (J === null || J !== "0" && BigInt(J) >= BigInt(_)) return H("Plays included: at least 0.01 STX, and less than the price.");
    const at = Object.fromEntries(["genre", "description", "credits"].map((It) => [It, X[It].trim()]).filter(([, It]) => It));
    if (X.liner.trim() && (at.liner = X.liner.trim()), X.liner.trim().length > gi.liner) return H(`Liner notes: up to ${gi.liner.toLocaleString()} characters.`);
    const xt = X.tracks.filter((It) => (X.songNotes[It] ?? "").trim()).map((It) => ({ id: It, note: X.songNotes[It].trim() }));
    return xt.some((It) => It.note.length > tf) ? H(`A song note: up to ${tf} characters.`) : {
      draft: {
        artist: n,
        title: X.title.trim(),
        format: X.format,
        tracks: X.tracks,
        cover: X.cover,
        explicit: [],
        size: A,
        notes: at,
        ...xt.length ? { songNotes: xt } : {},
        ...X.human ? { humanMade: nf } : {}
      },
      terms: { price: _, status: X.start, inShop: X.inShop, ...J !== "0" ? { plays: J } : {} }
    };
  }
  async function Yt() {
    const X = Q();
    if (!(!X || U)) {
      U = "Checking your edition…", k = "", j();
      try {
        E = await e.json("/radio/release/edition/prepare", Ul({ draft: X.draft })), v = "review";
      } catch (A) {
        k = (A == null ? void 0 : A.message) || "Your edition could not be checked just now.";
      } finally {
        U = "", j();
      }
    }
  }
  async function Ot() {
    var H;
    const X = Q();
    if (!X || !E) return;
    const A = E.content, _ = await ot("Waiting for your player…", async () => {
      var at;
      (at = e.show) == null || at.call(e, "you");
      const J = await e.signEdition("create", A, X.terms);
      return U = "Saving your edition…", j(), e.json("/radio/release/edition/create", Ul({ content: J.content, signature: J.signature, terms: J.terms, termsSignature: J.termsSignature }));
    });
    if (!_) {
      k && /changed since|would now be/.test(k) && (v = "form");
      return;
    }
    F = `Made ✓ ${((H = _ == null ? void 0 : _.edition) == null ? void 0 : H.label) ?? E.name}. ${X.terms.status === "on-sale" ? "It is on sale now." : "It is paused until you put it on sale."}`, v = "closed", y = of(), E = null, K();
  }
  async function rt(X, A) {
    var xt, It;
    const _ = X.edition, H = { price: _.terms.price, status: _.terms.status, inShop: _.terms.inShop, ..._.terms.plays && _.terms.plays !== "0" ? { plays: _.terms.plays } : {}, ...A };
    H.plays === "0" && delete H.plays;
    const J = await ot("Waiting for your player…", async () => {
      var et;
      (et = e.show) == null || et.call(e, "you");
      const dt = await e.signEdition("terms", _.content, H);
      return U = "Saving…", j(), e.json("/radio/release/edition/terms", Ul({ request: dt.terms, signature: dt.termsSignature }));
    });
    if (!J) return;
    $ = null;
    const at = ((It = (xt = J == null ? void 0 : J.edition) == null ? void 0 : xt.terms) == null ? void 0 : It.status) ?? H.status;
    F = at === "ended" ? `${_.label} has ended. No more copies will be sold.` : `Saved ✓ ${_.label}: ${yi(H.price)}, ${at === "on-sale" ? "on sale" : "paused"}${H.inShop ? ", in the shop" : ""}.`, K();
  }
  async function L(X, A, _) {
    const H = X.edition;
    if (!e.signStatement) {
      k = "Signing is not available here.", j();
      return;
    }
    await ot("Waiting for your player…", async () => {
      var xt;
      (xt = e.show) == null || xt.call(e, "you");
      const at = await e.signStatement(A, H.content, _);
      return U = "Saving…", j(), e.json(A === "human" ? "/radio/release/edition/human" : "/radio/release/edition/note", Ul({ request: at.request, signature: at.signature }));
    }) && ($ = null, F = A === "human" ? `Declared ✓ ${H.label} is human made, for good.` : _ ? `Saved ✓ The shop note for ${H.label} is up.` : `Saved ✓ The shop note for ${H.label} is gone.`, K());
  }
  function B(X) {
    const A = gt("span", "mst-art"), _ = X ? uo(String(X)) : "";
    if (_) {
      const H = document.createElement("img");
      H.src = _, H.alt = "", H.decoding = "async", A.append(H);
    }
    return A;
  }
  function wt(X) {
    const A = gt("li", "mst-song"), _ = mn("mst-play", "", () => e.play(X.id));
    _.setAttribute("aria-label", `Play ${X.title}`);
    const H = gt("span", "mst-txt");
    H.append(gt("b", "", X.title), gt("small", "", [X.artist, `#${X.id}`].filter(Boolean).join(" · ")));
    const J = h == null ? void 0 : h.get(X.id), at = gt("span", "mst-stats");
    return h && J ? (at.append(gt("span", "", J.plays === null ? "▶ –" : `▶ ${J.plays.toLocaleString()}`), gt("span", "", J.likes === null ? "♥ –" : `♥ ${J.likes.toLocaleString()}`)), at.title = `${J.plays === null ? "Paid plays unavailable" : Xs(J.plays, "paid play")} · ${J.likes === null ? "likes unavailable" : Xs(J.likes, "like")}`) : (a || h) && at.append(gt("span", "mst-mute", "Plays unavailable")), _.append(B(X.id), H, at), A.append(_), A;
  }
  function St(X) {
    var at;
    const A = gt("li", "mst-rel"), _ = gt("span", "mst-txt"), H = X.tracks.length;
    _.append(gt("b", "", X.title), gt("small", "", `${fN(H)} · ${Xs(H, "song")}`));
    const J = gt("span", "mst-facts");
    return J.append(gt("span", "mst-price", yi(X.price))), X.price !== "0" && J.append(gt("span", "", `${Xs(X.sold, "sold", "sold")}`)), J.append(gt("span", "", `In ${Xs(X.added, "player")}`)), A.append(B(X.cover ?? ((at = X.tracks[0]) == null ? void 0 : at.id)), _, J), A;
  }
  function Dt(X) {
    var qt, Ke;
    const A = X.edition, _ = A.content, H = A.terms, J = gt("li", "mst-ed");
    J.dataset.ed = X.id;
    const at = gt("div", "mst-rel"), xt = gt("span", "mst-txt");
    xt.append(gt("b", "", _.title), gt("small", "", `${A.name} · ${ym[_.format]} · ${mm[_.kind]} · ${Xs(_.tracks.length, "song")}`));
    const It = gt("span", "mst-facts");
    It.append(gt("span", "mst-price", yi(H.price)), gt("span", "", `${A.sold.toLocaleString()} of ${_.size.toLocaleString()} sold`));
    const dt = H.status === "ended" ? hN[H.endedReason ?? "artist"] : H.status === "on-sale" ? H.inShop ? "On sale · in the shop" : "On sale" : "Paused";
    if (H.plays && H.plays !== "0" && It.append(gt("span", "", `+ ${sf(H.plays)}`)), A.human && It.append(gt("span", "mst-human", A.human.how === "declared" ? "Human made · declared later" : "Human made")), It.append(gt("span", `mst-state mst-${H.status}`, dt)), at.append(B(_.cover), xt, It), J.append(at), (qt = A.shopNote) != null && qt.text && H.status !== "ended" && J.append(gt("p", "mst-note", `Shop note: “${A.shopNote.text}”`)), H.status === "ended") return J;
    const et = gt("div", "mst-acts"), Ft = !!U;
    if (($ == null ? void 0 : $.id) === X.id && $.step === "price") {
      const le = gt("label", "mst-inline"), be = gt("input", "mst-in");
      be.inputMode = "decimal", be.value = $.price, be.dataset.k = `price-${X.id}`, be.placeholder = "0 = free", be.setAttribute("aria-label", "New price in STX (0 for free)"), be.oninput = () => {
        $ && ($.price = be.value);
      }, le.append(be, gt("span", "mst-unit", "STX"));
      const fe = [];
      if (M || H.plays && H.plays !== "0") {
        const ue = gt("label", "mst-inline"), me = gt("input", "mst-in");
        me.inputMode = "decimal", me.value = $.plays, me.dataset.k = `plays-${X.id}`, me.placeholder = "0 = album only", me.setAttribute("aria-label", "Plays included in STX (0 for the album only)"), me.oninput = () => {
          $ && ($.plays = me.value);
        }, ue.append(gt("span", "mst-unit", "of it as plays"), me, gt("span", "mst-unit", "STX")), fe.push(ue);
      }
      et.append(le, ...fe, mn("mst-go", "Sign new price", () => {
        const ue = ($ == null ? void 0 : $.price.trim()) ?? "", me = ue === "" || ue === "0" ? "0" : Ol(ue);
        if (me === null) {
          k = "A price is free (0), or 0.1 to 1,000 STX.", j();
          return;
        }
        const en = ($ == null ? void 0 : $.plays.trim()) ?? "", D = !fe.length || en === "" || en === "0" || me === "0" ? "0" : rf(en);
        if (D === null || D !== "0" && BigInt(D) >= BigInt(me)) {
          k = "Plays included: at least 0.01 STX, and less than the price.", j();
          return;
        }
        rt(X, { price: me, plays: D });
      }, `save-${X.id}`), mn("mst-ghost", "Keep it", () => {
        $ = null, j();
      }));
    } else if (($ == null ? void 0 : $.id) === X.id && $.step === "human")
      et.append(
        gt("span", "mst-warn", `Declare it human made, for good? ${ef[nf]} Once declared it can never be taken back; the shop shows it as declared after pressing.`),
        mn("mst-go", "Declare human made", () => void L(X, "human"), `human-${X.id}`),
        mn("mst-ghost", "Not now", () => {
          $ = null, j();
        })
      );
    else if (($ == null ? void 0 : $.id) === X.id && $.step === "note") {
      const le = gt("textarea", "mst-in");
      le.maxLength = cN, le.value = $.note ?? "", le.dataset.k = `note-${X.id}`, le.placeholder = "A few words beside it in the shop: news, a story, a thank you. You can change it any time.", le.setAttribute("aria-label", "Shop note"), le.oninput = () => {
        $ && ($.note = le.value);
      }, et.append(
        le,
        mn("mst-go", ($.note ?? "").trim() || !A.shopNote ? "Sign note" : "Take the note away", () => void L(X, "note", (($ == null ? void 0 : $.note) ?? "").trim()), `note-save-${X.id}`),
        mn("mst-ghost", "Keep it", () => {
          $ = null, j();
        })
      );
    } else ($ == null ? void 0 : $.id) === X.id && $.step === "end" ? et.append(
      gt("span", "mst-warn", `End it for good? The ${A.remaining.toLocaleString()} unsold ${A.remaining === 1 ? "copy" : "copies"} can never be sold.`),
      mn("mst-danger", "End for good", () => void rt(X, { status: "ended" })),
      mn("mst-ghost", "Keep it", () => {
        $ = null, j();
      })
    ) : et.append(
      mn("mst-ghost", "Change price", () => {
        $ = { id: X.id, step: "price", price: wm(H.price) || "0", plays: H.plays && H.plays !== "0" ? wm(H.plays) : "0" }, k = "", j();
      }, `price-open-${X.id}`),
      mn("mst-ghost", H.status === "on-sale" ? "Pause" : "Put on sale", () => void rt(X, { status: H.status === "on-sale" ? "paused" : "on-sale" })),
      mn("mst-ghost", H.inShop ? "Take out of shop" : "Put in shop", () => void rt(X, { inShop: !H.inShop })),
      mn("mst-ghost", (Ke = A.shopNote) != null && Ke.text ? "Change shop note" : "Add shop note", () => {
        var le;
        $ = { id: X.id, step: "note", price: "", plays: "", note: ((le = A.shopNote) == null ? void 0 : le.text) ?? "" }, k = "", j();
      }, `note-open-${X.id}`),
      ...A.human ? [] : [mn("mst-ghost", "Declare human made…", () => {
        $ = { id: X.id, step: "human", price: "", plays: "" }, k = "", j();
      }, `human-open-${X.id}`)],
      mn("mst-ghost mst-end", "End…", () => {
        $ = { id: X.id, step: "end", price: "", plays: "" }, k = "", j();
      })
    );
    for (const le of et.querySelectorAll("button")) le.disabled = Ft;
    return J.append(et), J;
  }
  function Rt(X, A, _) {
    const H = gt("div", "mst-f"), J = gt("span", "mst-fl", X);
    return H.append(J, _), A && H.append(gt("small", "mst-hint", A)), H;
  }
  function Gt(X, A, _ = "", H = !1) {
    const J = gt(H ? "textarea" : "input", "mst-in");
    return J.maxLength = A, J.value = String(y[X]), J.placeholder = _, J.dataset.k = `d-${X}`, J.oninput = () => {
      y[X] = J.value;
    }, J;
  }
  function $t(X, A) {
    const _ = gt("div", "mst-seg");
    _.setAttribute("role", "radiogroup");
    for (const [H, J] of A) {
      const at = mn("mst-segb", J, () => {
        y[X] = H, j();
      }, `d-${X}-${H}`);
      at.setAttribute("role", "radio"), at.setAttribute("aria-checked", String(y[X] === H)), _.append(at);
    }
    return _;
  }
  function mt() {
    var en, D, z, W;
    const X = gt("section", "mst-make");
    if (X.setAttribute("aria-label", "Make an edition"), v === "review" && E) {
      const R = E.content, ft = y, Et = ft.free ? "Free" : yi(Ol(ft.price) ?? "x");
      X.append(gt("h4", "mst-mh", "Check your edition"));
      const Ut = gt("div", "mst-rel"), Se = gt("span", "mst-txt");
      Se.append(gt("b", "", R.title), gt("small", "", `${E.name} · ${ym[R.format]} · ${mm[R.kind]}`)), Ut.append(B(R.cover), Se);
      const we = gt("ol", "mst-tl");
      for (const Jt of R.tracks) we.append(gt("li", "", ((en = r == null ? void 0 : r.find((Qt) => Qt.id === Jt)) == null ? void 0 : en.title) ?? `#${Jt}`));
      const At = gt("ul", "mst-sum");
      for (const Jt of [
        `${R.size.toLocaleString()} ${R.size === 1 ? "copy" : "copies"}, numbered 1 to ${R.size.toLocaleString()}. One per player.`,
        (() => {
          const Qt = M && ft.withPlays && !ft.free ? rf(ft.plays) : null;
          return `${Et === "Free" ? "Free" : Qt ? `${Et} each: ${yi((BigInt(Ol(ft.price) ?? "0") - BigInt(Qt)).toString())} paid straight to this player, and ${yi(Qt)} into the buyer's player as ${sf(Qt)} of this album` : `${Et} each, paid straight to this player`}. ${ft.start === "on-sale" ? "On sale as soon as it is made" : "Paused until you put it on sale"}${ft.inShop ? ", in the Xtrata record shop" : ""}.`;
        })(),
        R.art.length ? `Includes ${Xs(R.art.length, "piece")} of artwork this player holds.` : "",
        R.notes.liner || (D = R.songNotes) != null && D.length ? `Printed in it: ${[R.notes.liner ? "liner notes" : "", (z = R.songNotes) != null && z.length ? Xs(R.songNotes.length, "song note") : ""].filter(Boolean).join(" and ")}.` : "",
        R.humanMade ? `You declare it human made. ${ef[R.humanMade]}` : "",
        "Once signed, the songs, cover, format, size, notes and words are fixed for good, like a pressing. Only the price, pausing and ending can change, and the shop note any time."
      ].filter(Boolean)) At.append(gt("li", "", Jt));
      X.append(Ut, we, At, gt("p", "mst-hint", "Next, your player shows this and asks you to sign it. A signature, not a payment: nothing is spent."));
      const ke = gt("div", "mst-acts");
      return ke.append(mn("mst-go", "Sign in my player", () => void Ot(), "sign"), mn("mst-ghost", "Back", () => {
        v = "form", E = null, k = "", j();
      })), X.append(ke), X;
    }
    X.append(gt("h4", "mst-mh", "New edition"));
    const A = gt("ol", "mst-pick");
    for (const R of r ?? []) {
      const ft = y.tracks.indexOf(R.id), Et = mn(`mst-pk${ft >= 0 ? " on" : ""}`, "", () => {
        y.tracks = ft >= 0 ? y.tracks.filter((Se) => Se !== R.id) : [...y.tracks, R.id], y.cover !== null && !y.tracks.includes(y.cover) && !(o ?? []).includes(y.cover) && (y.cover = null), y.cover === null && y.tracks.length && !(o ?? []).length && (y.cover = y.tracks[0]), k = "", j();
      }, `pick-${R.id}`);
      Et.setAttribute("aria-pressed", String(ft >= 0)), Et.append(gt("span", "mst-no", ft >= 0 ? String(ft + 1) : "+"), B(R.id), gt("span", "mst-pkt", R.title));
      const Ut = gt("li");
      Ut.append(Et), A.append(Ut);
    }
    X.append(Rt("Songs", "Tap them in the order they play. Tap again to take one out.", A)), X.append(Rt("Title", "", Gt("title", 60, "Name of the release"))), X.append(Rt("Format", "CD and vinyl are separate editions, each numbered on its own.", $t("format", [["vinyl", "Vinyl"], ["cd", "CD"]])));
    const _ = gt("div", "mst-covers"), H = [.../* @__PURE__ */ new Set([...y.tracks, ...o ?? []])];
    for (const R of H) {
      const ft = mn(`mst-cv${y.cover === R ? " on" : ""}`, "", () => {
        y.cover = R, k = "", j();
      }, `cover-${R}`);
      ft.setAttribute("aria-pressed", String(y.cover === R)), ft.setAttribute("aria-label", y.tracks.includes(R) ? `Cover: the artwork of song #${R}` : `Cover: image #${R}`), ft.append(B(R), gt("small", "", `#${R}`)), _.append(ft);
    }
    const J = d ? "Your images could not be read just now, so only the songs’ own artwork is offered." : o === null ? "Reading the images this player holds…" : H.length ? "Covers must be held by this player." : "Choose a song first. Covers must be held by this player.";
    X.append(Rt("Cover", J, _));
    const at = Gt("size", 5);
    at.inputMode = "numeric", X.append(Rt("Copies", `1 to ${Qd.toLocaleString()}. Each copy is numbered. Fixed for good.`, at));
    const xt = gt("div", "mst-inline"), It = gt("label", "mst-check"), dt = gt("input");
    if (dt.type = "checkbox", dt.checked = y.free, dt.dataset.k = "d-free", dt.onchange = () => {
      y.free = dt.checked, j();
    }, It.append(dt, document.createTextNode(" Free")), !y.free) {
      const R = Gt("price", 12, "1");
      R.inputMode = "decimal", xt.append(R, gt("span", "mst-unit", "STX"));
    }
    if (xt.append(It), X.append(Rt("Price each", "Free, or 0.1 to 1,000 STX, paid straight to this player. You can change it later.", xt)), M && !y.free) {
      const R = gt("div", "mst-f"), ft = gt("label", "mst-check"), Et = gt("input");
      if (Et.type = "checkbox", Et.checked = y.withPlays, Et.dataset.k = "d-withPlays", Et.onchange = () => {
        y.withPlays = Et.checked, j();
      }, ft.append(Et, document.createTextNode(" Include plays with each copy")), R.append(ft), y.withPlays) {
        const Ut = gt("div", "mst-inline"), Se = Gt("plays", 12, "0.1");
        Se.inputMode = "decimal", Ut.append(Se, gt("span", "mst-unit", "STX of each price")), R.append(Ut, gt("small", "mst-hint", `Goes into the buyer's player for this album only (0.1 STX is ${sf("100000")}); the rest of the price is yours. A buyer with no player gets one. When these plays run out, the album plays from their own credits.`));
      } else R.append(gt("small", "mst-hint", "Off: the album only, played with the buyer's own plays."));
      X.append(R);
    }
    const et = gt("details", "mst-more");
    et.dataset.k = "d-more", et.append(
      gt("summary", "", "Notes (optional)"),
      Rt("Genre", "", Gt("genre", gi.genre, "e.g. Chiptune")),
      Rt("About it", "", Gt("description", gi.description, "A few words for the shop", !0)),
      Rt("Credits", "", Gt("credits", gi.credits, "Who made it", !0))
    ), (y.genre || y.description || y.credits) && (et.open = !0), X.append(et);
    const Ft = gt("details", "mst-more");
    Ft.dataset.k = "d-words";
    const qt = Gt("liner", gi.liner, y.format === "vinyl" ? "Printed on the inner sleeve: the story of the record, thanks, whatever you want to say" : "Printed inside the booklet: the story of the record, thanks, whatever you want to say", !0);
    qt.rows = 6, Ft.append(
      gt("summary", "", "Words on the record (optional)"),
      Rt("Liner notes", `Up to ${gi.liner.toLocaleString()} characters. Paragraphs are kept.`, qt)
    );
    for (const R of y.tracks) {
      const ft = gt("textarea", "mst-in");
      ft.maxLength = tf, ft.rows = 2, ft.value = y.songNotes[R] ?? "", ft.dataset.k = `d-sn-${R}`, ft.placeholder = "Its story, or a line of its words", ft.oninput = () => {
        y.songNotes[R] = ft.value;
      }, Ft.append(Rt(`${y.tracks.indexOf(R) + 1}. ${((W = r == null ? void 0 : r.find((Et) => Et.id === R)) == null ? void 0 : W.title) ?? `#${R}`}`, "", ft));
    }
    y.tracks.length || Ft.append(gt("small", "mst-hint", "Choose songs above to add a note to each.")), Ft.append(gt("small", "mst-hint", "Printed into the edition: fixed for good, like the rest of a pressing. A shop note you can change comes later, on the edition itself.")), (y.liner || Object.values(y.songNotes).some((R) => R.trim())) && (Ft.open = !0), X.append(Ft);
    const Ke = gt("label", "mst-check"), le = gt("input");
    le.type = "checkbox", le.checked = y.human, le.dataset.k = "d-human", le.onchange = () => {
      y.human = le.checked;
    }, Ke.append(le, document.createTextNode(" This music is human made")), X.append(Rt("Human made", `${ef[nf]} Signed with the edition, shown in the shop, and fixed for good.`, Ke));
    const be = gt("label", "mst-check"), fe = gt("input");
    fe.type = "checkbox", fe.checked = y.inShop, fe.dataset.k = "d-shop", fe.onchange = () => {
      y.inShop = fe.checked;
    }, be.append(fe, document.createTextNode(" List it in the Xtrata record shop")), X.append(Rt("Start", "", $t("start", [["on-sale", "On sale"], ["paused", "Paused"]])), be);
    const ue = gt("div", "mst-acts"), me = mn("mst-go", "Check edition", () => void Yt(), "check");
    return me.disabled = !!U, ue.append(me, mn("mst-ghost", "Cancel", () => {
      v = "closed", k = "", j();
    })), X.append(ue), X;
  }
  function Lt() {
    const X = JSON.stringify([it, n, !!r, i, c]);
    if (X === nt && t.childElementCount) return;
    nt = X;
    const A = document.activeElement, _ = A && t.contains(A) ? A.dataset.k : void 0, H = A instanceof HTMLInputElement || A instanceof HTMLTextAreaElement ? [A.selectionStart, A.selectionEnd] : null, J = [...t.querySelectorAll("details[data-k]")].filter((dt) => dt.open).map((dt) => dt.dataset.k), at = [];
    if (at.push(gt("p", "mst-lead", "You hold the master of these songs. Every play of them, by anyone on Xtrata, pays this player.")), i && !r) {
      const dt = gt("p", "mst-warn", "Your masters could not be read just now. ");
      dt.append(mn("mst-again", "Try again", K)), at.push(dt);
    } else if (r) {
      const dt = gt("ol", "mst-songs");
      for (const et of r) dt.append(wt(et));
      at.push(gt("h3", "mst-h", `Your masters · ${r.length.toLocaleString()}`), dt);
    }
    if (at.push(gt("h3", "mst-h", "Your editions")), U && at.push(gt("p", "mst-work", U)), k && at.push(gt("p", "mst-warn", k)), F && !U && at.push(gt("p", "mst-ok", F)), v !== "closed" && (r != null && r.length)) at.push(mt());
    else if (r != null && r.length) {
      const dt = mn("mst-go mst-new", "Make an edition", () => {
        v = "form", F = "", k = "", (o === null || d) && e.json(`/radio/release/images?wallet=${encodeURIComponent(n)}`).then((et) => {
          o = Array.isArray(et == null ? void 0 : et.images) ? et.images : [], d = !Array.isArray(et == null ? void 0 : et.images);
        }, () => {
          d = !0;
        }).finally(j), j();
      }, "new");
      e.signEdition || (dt.disabled = !0), at.push(dt);
    }
    const xt = (s ?? []).filter((dt) => dt.edition), It = (s ?? []).filter((dt) => !dt.edition);
    if (c && !s) at.push(gt("p", "mst-warn", "Your editions could not be read just now."));
    else if (xt.length) {
      const dt = gt("ol", "mst-eds");
      for (const et of xt) dt.append(Dt(et));
      at.push(dt);
    } else s && v === "closed" && at.push(gt("p", "mst-mute", "None yet. Turn your masters into a single, EP or album: a numbered edition on CD or vinyl, with a price, for the Xtrata record shop."));
    if (It.length) {
      const dt = gt("ol", "mst-rels");
      for (const et of It) dt.append(St(et));
      at.push(gt("h3", "mst-h", "Earlier releases"), dt);
    }
    t.replaceChildren(...at);
    for (const dt of J) {
      const et = t.querySelector(`details[data-k="${dt}"]`);
      et && (et.open = !0);
    }
    if (_) {
      const dt = t.querySelector(`[data-k="${CSS.escape(_)}"]`);
      if (dt == null || dt.focus(), H && (dt instanceof HTMLInputElement || dt instanceof HTMLTextAreaElement))
        try {
          dt.setSelectionRange(H[0], H[1]);
        } catch {
        }
    }
  }
  function ye(X) {
    if (X !== n && (n = X, r = null, s = null, o = null, i = c = d = !1, u = -1 / 0, v = "closed", y = of(), E = null, $ = null, F = k = "", it++, t.replaceChildren()), !X) {
      b(!1);
      return;
    }
    !g && !U && e.now() - u > dN && N(X), b(!!(r != null && r.length)), r != null && r.length && Lt();
  }
  return { render: ye };
}
const gN = [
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
function yN(t) {
  for (const [e, n] of gN) if (n.test(t)) return e;
  return null;
}
const U2 = (t) => /iP(hone|ad|od)/.test(t) || /Macintosh/.test(t) && /Mobile\//.test(t), O2 = (t) => /Android/.test(t);
function mN(t, e) {
  const n = new URL(t);
  return n.protocol !== "https:" ? null : U2(e) ? "x-safari-" + n.href : O2(e) ? `intent://${n.host}${n.pathname}${n.search}${n.hash}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(n.href)};end` : null;
}
const wN = (t) => U2(t) ? "Safari" : O2(t) ? "Chrome" : "your browser", wa = "Xtrata Music player", bN = /* @__PURE__ */ new Set(["fund", "over", "ready", "link", "wrong-wallet"]);
function bm(t, e = (n) => n) {
  var o, i, c;
  if (t.mainConnected ?? !!t.main) return [];
  if (t.step === "off" || t.step === "elsewhere") return [];
  if (t.gate && (t.gate.enabled === !1 || t.gate.here === !1)) return [];
  if (t.step === "unsupported")
    return ((o = t.gate) == null ? void 0 : o.passkeyOnly) || t.linked || ((i = t.others) == null ? void 0 : i.length) ? [{ action: null, label: wa, detail: "This browser can't use one. Open the page in Safari or Chrome.", disabled: !0 }] : [];
  const r = [], s = [...new Set([t.standIn, t.linked, ...t.others ?? []].filter((a) => !!a))];
  for (const a of s) {
    const d = t.standIn === a && bN.has(t.step);
    r.push({
      action: "linked",
      main: a,
      label: `${wa} · ${e(a)}`,
      detail: d ? "Open on this device." : `Face ID or your fingerprint. Plays and likes count for ${e(a)}.`
    });
  }
  if ((c = t.gate) != null && c.passkeyOnly && t.solo)
    switch (t.step) {
      case "intro":
        r.push({ action: "create", label: wa, detail: "Make one with Face ID or your fingerprint. Nothing to install." });
        break;
      case "locked":
        r.push({ action: "unlock", label: wa, detail: "Open the one on this device with Face ID or your fingerprint." });
        break;
      case "loading":
        r.push({ action: "show", label: wa, detail: "Face ID or your fingerprint. Nothing to install." });
        break;
      case "connect":
      case "not-invited":
        break;
      default:
        r.push({ action: "show", label: wa, detail: "Open on this device." });
    }
  return r;
}
const af = "xtrata.radio.novice", D2 = "xtrata.radio.novice.previewed.v1", Sm = 6 * 6e4;
function SN(t, e) {
  let n = null;
  try {
    const r = new URLSearchParams(t).get("novice");
    if (r === "1" || r === "preview")
      e.set(af, r), n = r;
    else {
      if (r === "0")
        return e.set(af, null), { on: !1, preview: !1 };
      n = e.get(af);
    }
  } catch {
    n = null;
  }
  return { on: n === "1" || n === "preview", preview: n === "preview" };
}
const xN = /\b(?:STX|wallets?|address(?:es)?|seed(?: phrase)?|sign(?:s|ed|ing|ature|atures)?)\b/i, xm = (t) => xN.test(t ?? ""), vN = {
  "Start listening · no wallet needed": "Start listening",
  "Claim my gift · no wallet needed": "Open my gift",
  "I already have a listening wallet": "I’ve listened here before",
  "Use a different listening wallet": "Use a different passkey"
}, kN = {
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
}, AN = (t, e) => kN[t] ?? e;
function EN(t, e) {
  switch (t) {
    case "fund":
      return e.arriving ? [] : [
        e.played ? "Out of plays." : "No plays yet.",
        "Tap “Add plays” to top up, or open an album someone shares with you."
      ];
    case "over":
      return ["Your player is holding more than it should, so plays are paused. Open “This device” below to send the extra back."];
    default:
      return [];
  }
}
const $N = "Make your player once, with Face ID or your fingerprint, and the music starts.", IN = "Checking your player…", wh = () => ({ album: null, phase: "idle", track: null, since: 0, heard: 0 });
function F2(t) {
  try {
    const e = JSON.parse(t.get(D2) || "[]");
    return Array.isArray(e) ? e.filter((n) => typeof n == "string").slice(-50) : [];
  } catch {
    return [];
  }
}
function LN(t, e) {
  const n = F2(t).filter((r) => r !== e);
  n.push(e), t.set(D2, JSON.stringify(n.slice(-50)));
}
function cf(t, e) {
  switch (e.kind) {
    case "offer":
      return t.album === e.album && t.phase !== "idle" ? t : { ...wh(), album: e.album, phase: e.already ? "done" : "open" };
    case "withdraw":
      return t.phase === "idle" ? t : wh();
    case "now":
      return t.phase === "open" && e.playing && e.track ? { ...t, phase: "playing", track: e.track, since: e.at } : t.phase === "playing" && e.track && e.track !== t.track ? { ...t, phase: "done" } : t.phase === "playing" && e.at - t.since > Sm ? { ...t, phase: "done" } : t;
    case "listened":
      return t.phase !== "playing" ? t : t.heard >= 1 ? { ...t, phase: "done" } : { ...t, heard: t.heard + 1 };
    case "tick":
      return t.phase === "playing" && e.at - t.since > Sm ? { ...t, phase: "done" } : t;
  }
}
const Dl = (t) => t.phase === "open" || t.phase === "playing";
function CN(t = {}) {
  return [
    { id: "stx", label: "STX", blurb: "Send STX straight to your player.", unit: "microSTX", settles: "direct", on: !0 },
    { id: "card", label: "Card", blurb: "Pay by card or Apple Pay.", unit: "pence", settles: "converted", on: t.card === !0 },
    { id: "sbtc", label: "Bitcoin", blurb: "Pay with sBTC.", unit: "sats", settles: "converted", on: t.sbtc === !0 }
  ];
}
const TN = [100, 250, 500, 1e3], NN = (t, e = ro) => BigInt(t) * Vn(e);
function BN(t, e = ro, n = 0n) {
  const r = Jo - t - n;
  return r > 0n ? Number(r / Vn(e)) : 0;
}
function MN(t, e = ro, n = 0n) {
  const r = t === void 0 ? 0 : BN(t, e, n);
  return TN.map((s) => ({ plays: s, stx: NN(s, e), fits: t !== void 0 && s <= r }));
}
const _N = {
  microSTX: (t) => `${t / 1000000n}.${(t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "").padEnd(2, "0")} STX`,
  sats: (t) => `${t.toLocaleString("en-GB")} sats`,
  pence: (t) => `£${t / 100n}.${(t % 100n).toString().padStart(2, "0")}`
}, PN = (t) => _N[t.unit](t.amount), vn = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, ql = (t, e, n) => `${t.toLocaleString()} ${t === 1 ? e : n}`;
function HN(t) {
  if (!t || t.plays < 1) return "";
  const e = [`paid for ${ql(t.plays, "play", "plays")}${t.artists > 0 ? ` to ${ql(t.artists, "artist", "artists")}` : ""}`];
  return t.likes > 0 && e.push(`saved ${ql(t.likes, "like", "likes")}`), `So far your player has ${e.join(" and ")}, all on the public record.`;
}
function UN(t) {
  let e = null, n = 0, r = "stx";
  const s = (i) => {
    var a;
    if (i.some((d) => d.plays === n && d.fits)) return;
    const c = i.filter((d) => d.fits);
    n = ((a = c.find((d) => {
      var h;
      return d.plays === ((h = i[1]) == null ? void 0 : h.plays);
    }) ?? c.at(-1)) == null ? void 0 : a.plays) ?? 0;
  };
  function o() {
    var w;
    if (!e) return;
    const i = t.input();
    if (!i) {
      e.close();
      return;
    }
    const c = MN(i.balance, i.fee, i.incoming);
    s(c);
    const a = CN(i.switches);
    (w = a.find((v) => v.id === r)) != null && w.on || (r = "stx");
    const d = [], h = vn("h2", "ppp-connect__title", "Add plays");
    h.id = "ppp-restock-title", d.push(h), d.push(vn("p", "ppp-restock__left", i.playsLeft === null ? "Checking your player…" : i.playsLeft === 0 ? "Your player is out of plays." : `Your player has ${ql(i.playsLeft, "play", "plays")} left.`));
    const u = HN(i.done);
    if (u && d.push(vn("p", "ppp-restock__done", u)), i.arriving)
      d.push(vn("p", "ppp-restock__wait", "Plays are already on their way to your player. They start by themselves when they land, so there is nothing to add right now."));
    else if (i.balance === void 0)
      d.push(vn("p", "ppp-restock__wait", "Your player’s balance is unavailable right now, so nothing can be worked out. Try again in a moment."));
    else if (!c.some((v) => v.fits))
      d.push(vn("p", "ppp-restock__wait", "Your player is full: it holds as many plays as one player can. Come back when you have used some."));
    else {
      const v = vn("div", "ppp-restock__packs");
      v.setAttribute("role", "group"), v.setAttribute("aria-label", "How many plays");
      for (const U of c) {
        const F = vn("button", "ppp-restock__pack" + (U.plays === n ? " is-on" : ""));
        F.type = "button", F.disabled = !U.fits, F.setAttribute("aria-pressed", String(U.plays === n)), F.append(vn("b", "", U.plays.toLocaleString()), vn("span", "", "plays")), F.onclick = () => {
          n = U.plays, o();
        }, v.append(F);
      }
      d.push(v);
      const y = vn("div", "ppp-restock__ways");
      y.setAttribute("role", "group"), y.setAttribute("aria-label", "How to pay");
      for (const U of a) {
        const F = vn("button", "ppp-restock__way" + (U.id === r ? " is-on" : ""));
        F.type = "button", F.disabled = !U.on, F.setAttribute("aria-pressed", String(U.id === r)), F.append(vn("b", "", U.label), vn("span", "", U.on ? U.blurb : "Soon")), F.onclick = () => {
          r = U.id, o();
        }, y.append(F);
      }
      d.push(y);
      const E = c.find((U) => U.plays === n);
      if (E && r === "stx") {
        const U = vn("div", "ppp-restock__pay"), F = PN({ unit: "microSTX", amount: E.stx }), k = vn("p", "ppp-restock__amount");
        k.append("Send ", vn("b", "", F), " to your player:"), U.append(k, vn("p", "ppp-addr-full ppp-restock__addr", i.address));
        const $ = vn("div", "ppp-restock__row");
        $.append(t.copyButton("restock-address", "Copy address", () => i.address, "primary"), t.copyButton("restock-amount", "Copy amount", () => lo(E.stx), "")), U.append($), U.append(vn("p", "ppp-restock__note", `From any Stacks wallet or an exchange, on the Stacks network. A different amount is fine: ${i.backedUp ? "your player is backed up, though larger amounts are safer in your main wallet" : "your player holds up to 1 STX"}. The plays appear here by themselves, usually within a few minutes, so you can close this.`)), d.push(U);
      }
    }
    d.push(vn("p", "ppp-restock__why", "Every play pays whoever owns the song, directly. Nobody sits in between, and anyone can check it."));
    const g = vn("button", "quiet ppp-connect__cancel", "Close");
    g.type = "button", g.onclick = () => e == null ? void 0 : e.close(), d.push(g), e.replaceChildren(...d);
  }
  return {
    isOpen: () => !!e,
    open() {
      if (e || !t.input()) return;
      e = vn("dialog", "ppp-connect ppp-restock"), e.setAttribute("aria-labelledby", "ppp-restock-title");
      const i = e;
      i.addEventListener("close", () => {
        i.remove(), e === i && (e = null);
      }), i.addEventListener("click", (c) => {
        c.target === i && i.close();
      }), document.body.appendChild(i), o(), typeof i.showModal == "function" ? i.showModal() : i.setAttribute("open", "");
    },
    /** The page redrew (a balance changed, plays landed): keep the sheet in step. */
    refresh: o,
    close() {
      e == null || e.close();
    }
  };
}
const fo = (t) => t.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().trim(), ON = (t) => !t || /^(?:Inscription )?#\d+$/.test(t.trim());
function DN(t, e) {
  const n = /* @__PURE__ */ new Set(), r = [];
  for (const s of Array.isArray(t) ? t : []) {
    const o = Number(s == null ? void 0 : s.id);
    if (!Number.isSafeInteger(o) || o < 0 || n.has(o)) continue;
    n.add(o);
    const i = e(o, { title: typeof s.title == "string" ? s.title : void 0, artist: typeof s.artist == "string" ? s.artist : void 0 });
    r.push({ id: o, title: ON(i.title) ? `#${o}` : i.title.trim(), artist: (i.artist || "").trim() });
  }
  return r.sort((s, o) => s.id - o.id);
}
function FN(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t) {
    if (!n.artist) continue;
    const r = fo(n.artist), s = e.get(r);
    s ? s.songs++ : e.set(r, { name: n.artist, songs: 1 });
  }
  return [...e.values()].sort((n, r) => r.songs - n.songs || n.name.localeCompare(r.name));
}
function jN(t, e, n = "", r = 60) {
  const s = fo(e).split(/\s+/).filter(Boolean), o = fo(n);
  if (!s.length && !o) return { songs: [], total: 0 };
  const i = [];
  for (const c of t) {
    const a = fo(c.artist), d = fo(c.title), h = String(c.id);
    if (o && a !== o) continue;
    let u = 0, g = !0;
    for (const w of s) {
      const v = w.replace(/^#/, "");
      if (d.includes(w)) u += d.startsWith(w) ? 0 : 1;
      else if (/^\d+$/.test(v) && h === v) u += 0;
      else if (a.includes(w)) u += 2;
      else if (/^\d+$/.test(v) && h.startsWith(v)) u += 3;
      else {
        g = !1;
        break;
      }
    }
    g && i.push({ s: c, rank: u });
  }
  return i.sort((c, a) => c.rank - a.rank || c.s.id - a.s.id), { songs: i.slice(0, r).map((c) => c.s), total: i.length };
}
const _r = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, vm = 12, RN = 14, km = (t) => [...t.trim()].length <= RN;
function zN(t, e) {
  let n = null, r = "idle", s = "", o = "", i = !1;
  const c = _r("input", "find-q");
  c.type = "search", c.placeholder = "Search songs, artists or #", c.setAttribute("aria-label", "Search all music"), c.autocomplete = "off";
  const a = _r("div", "hint"), d = _r("div", "find-artists" + (e.grid ? " find-artists--grid" : "")), h = _r("ol", "likesList find-list");
  a.setAttribute("role", "status");
  const u = _r("div", "likesTools");
  u.append(c), e.artistsMount ? (t.replaceChildren(u, a, h), e.artistsMount.replaceChildren(d)) : t.replaceChildren(u, a, d, h), c.oninput = () => {
    s = c.value, w();
  };
  function g() {
    r === "loading" || r === "ready" || (r = "loading", w(), e.load().then((v) => {
      n = v, r = "ready", w();
    }, () => {
      r = "failed", w();
    }));
  }
  function w() {
    const v = e.locked();
    if (c.disabled = v, v) {
      if (a.textContent = "An album is open and plays only its own songs. Go back to My player to find other music.", e.leaveAlbum) {
        const $ = _r("button", "find-back", "Back to My player");
        $.type = "button", $.onclick = () => e.leaveAlbum(), a.append(" ", $);
      }
      d.replaceChildren(), h.replaceChildren();
      return;
    }
    if (r === "idle") {
      a.textContent = "";
      return;
    }
    if (r === "loading") {
      a.textContent = "Loading the catalogue…";
      return;
    }
    if (r === "failed" || !n) {
      a.textContent = "The catalogue is unavailable right now. ";
      const $ = _r("button", "", "Try again");
      $.type = "button", $.onclick = () => {
        r = "idle", g();
      }, a.append($), d.replaceChildren(), h.replaceChildren();
      return;
    }
    const y = FN(n), E = ($, M, tt, it = "", nt = "") => {
      const j = _r("button", "find-chip" + (nt ? " " + nt : "") + (M ? " is-on" : ""), $);
      return j.type = "button", j.setAttribute("aria-pressed", String(M)), it && (j.title = it), j.onclick = tt, j;
    }, U = ($, M, tt = "") => E(M, fo($.name) === fo(o), () => {
      var it;
      o = fo($.name) === fo(o) ? "" : $.name, w(), o && e.artistsMount && ((it = t.scrollIntoView) == null || it.call(t, { block: "start", behavior: "smooth" }));
    }, `Show ${$.name}’s ${$.songs === 1 ? "song" : `${$.songs} songs`}`, tt);
    if (e.grid) {
      const $ = y.filter((it) => km(it.name)), M = y.filter((it) => !km(it.name)), tt = i ? M : M.filter((it) => fo(it.name) === fo(o));
      d.replaceChildren(
        ...$.map((it) => U(it, it.name)),
        ...M.length ? [E(i ? "Fewer artists" : `${M.length} more ${M.length === 1 ? "artist" : "artists"}`, !1, () => {
          i = !i, w();
        }, "", "find-more")] : [],
        ...tt.map((it) => U(it, `${it.name} · ${it.songs}`, "find-chip--long"))
      );
    } else {
      const $ = i ? y : y.slice(0, vm);
      d.replaceChildren(
        ...$.map((M) => U(M, `${M.name} · ${M.songs}`)),
        ...y.length > vm ? [E(i ? "Fewer artists" : `All ${y.length} artists`, !1, () => {
          i = !i, w();
        })] : []
      );
    }
    const F = jN(n, s, o), k = e.current();
    h.replaceChildren(...F.songs.map(($) => {
      var it, nt;
      const M = _r("li", "lrow" + ($.id === k ? " now" : "")), tt = _r("button", "lt", $.title);
      if (tt.type = "button", tt.title = `Play “${$.title}”${$.artist ? ` by ${$.artist}` : ""}`, tt.onclick = () => e.play($.id), (it = e.explicit) != null && it.call(e, $.id)) {
        const j = _r("span", "exp", "E");
        j.title = "Explicit lyrics: only plays when you choose it", tt.append(" ", j);
      }
      if ((nt = e.liked) != null && nt.call(e, $.id)) {
        const j = _r("span", "find-liked", "♥");
        j.title = "You like this song", j.setAttribute("role", "img"), j.setAttribute("aria-label", "Liked"), M.append(tt, j);
      } else M.append(tt);
      return M.append(_r("span", "find-by", `${$.artist ? $.artist + " · " : ""}#${$.id}`)), M;
    })), a.textContent = !s.trim() && !o ? `${n.length.toLocaleString()} songs by ${y.length.toLocaleString()} artists. Search, or pick an artist.` : F.total === 0 ? "Nothing matches. Try fewer words, or pick an artist." : F.total > F.songs.length ? `Showing ${F.songs.length} of ${F.total.toLocaleString()}. Type more to narrow it down.` : `${F.total} ${F.total === 1 ? "song" : "songs"}${o ? ` by ${o}` : ""}. Tap one to play it.`;
  }
  return { load: g, refresh: w };
}
function VN(t) {
  return /(CriOS|FxiOS|EdgiOS|OPiOS)\//.test(t) || /iP(hone|ad|od)/.test(t) ? !0 : /AppleWebKit\//.test(t) && /Safari\//.test(t) && !/(Chrome|Chromium|Edg|OPR|Firefox)\//.test(t);
}
const Am = (t, e, n) => g2(m2(new TextEncoder().encode(`xtrata-music-hero:${t}:${e}:${n}`))).slice(0, 8), GN = 317, XN = (t) => typeof t == "number" && Number.isSafeInteger(t) && t >= 1 && t <= 999999999, KN = 15 * 6e4, YN = (t) => /iPhone|iPad|iPod/.test(t.userAgent) || /Macintosh/.test(t.userAgent) && t.maxTouchPoints > 1;
function lf(t, e) {
  return t.standalone ? null : e ? "prompt" : YN(t) ? "ios" : null;
}
const Ea = {
  label: "Add to Home Screen",
  title: "Add it to your Home Screen",
  body: "Your phone only lets you do this from its own menu. It takes a few taps:",
  close: "Got it"
};
function qN(t) {
  var n;
  return /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/.test(t) ? "other" : Number(((n = /Version\/(\d+)/.exec(t)) == null ? void 0 : n[1]) ?? 0) >= 26 ? "safari-dots" : "safari";
}
function WN(t) {
  return t === "safari-dots" ? { steps: ["Tap ••• at the bottom right of your screen", "Tap Share", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom-right" } : t === "safari" ? { steps: ["Tap the Share button at the bottom of your screen (a square with an arrow)", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom" } : { steps: ["Tap the Share button beside the address bar (a square with an arrow)", "Tap “Add to Home Screen”", "Tap Add"], where: "top-right" };
}
const Pr = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, ZN = (t) => {
  const e = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  e.setAttribute("viewBox", "0 0 26 26"), e.setAttribute("aria-hidden", "true");
  const n = document.createElementNS("http://www.w3.org/2000/svg", "path");
  return n.setAttribute("d", t), e.append(n), e;
};
function JN(t, e, n = "safari") {
  const r = WN(n), s = Pr("div", "a2hs-sheet a2hs-sheet--" + r.where);
  s.setAttribute("role", "dialog"), s.setAttribute("aria-modal", "true"), s.setAttribute("aria-label", Ea.title);
  const o = Pr("div", "a2hs-card"), i = Pr("div", "a2hs-head"), c = Pr("img", "a2hs-icon");
  c.src = t, c.alt = "";
  const a = Pr("div");
  a.append(Pr("h2", "", Ea.title), Pr("p", "", Ea.body)), i.append(c, a);
  const d = Pr("ol", "a2hs-steps");
  r.steps.forEach((g, w) => {
    const v = Pr("li");
    v.append(Pr("i", "", String(w + 1)), Pr("span", "", g)), d.append(v);
  });
  const h = Pr("div", "a2hs-arrow");
  h.setAttribute("aria-hidden", "true"), h.append(ZN(r.where === "top-right" ? "M13 22V5M6 12l7-7 7 7" : "M13 4v17M6 14l7 7 7-7"));
  const u = Pr("button", "a2hs-close", Ea.close);
  return u.type = "button", u.onclick = e, o.append(i, d, u), s.append(o, h), s.onclick = (g) => {
    g.target === s && e();
  }, s;
}
function QN(t) {
  let e = null, n = null, r = !1;
  const s = () => {
    n == null || n.remove(), n = null, t.button.focus();
  }, o = () => {
    const i = r ? null : lf(t.env(), !!e);
    t.button.hidden = !i, t.button.dataset.kind = i ?? "";
  };
  return t.button.setAttribute("aria-label", Ea.label), t.button.title = Ea.label, t.button.onclick = () => {
    var c;
    const i = lf(t.env(), !!e);
    if (i === "prompt" && e) {
      const a = e;
      e = null;
      try {
        a.prompt();
      } catch {
      }
      o();
      return;
    }
    i === "ios" && !n && (n = JN(t.icon, s, qN(t.env().userAgent)), t.mount.append(n), (c = n.querySelector(".a2hs-close")) == null || c.focus());
  }, t.target.addEventListener("beforeinstallprompt", (i) => {
    i.preventDefault(), e = i, o();
  }), t.target.addEventListener("appinstalled", () => {
    r = !0, e = null, s(), o();
  }), o(), { sync: o, kind: () => r ? null : lf(t.env(), !!e) };
}
const Em = document.getElementById("ppp");
Em && t7(Em);
function t7(t) {
  var Yp, qp;
  const e = document.documentElement.dataset.radioPaidOnly === "true", n = document.getElementById("paidRadioStatus"), r = vS(), s = (l) => t.querySelector(l), o = s(".ppp-frame");
  let i = null;
  const c = async (l, p) => {
    const m = await fetch(l, { cache: "no-store", ...p, signal: AbortSignal.timeout(15e3) }), f = await m.json().catch(() => ({}));
    if (!m.ok) throw new Error((f == null ? void 0 : f.error) || `Request failed (${m.status}).`);
    return f;
  }, a = lC({
    now: Date.now,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    config: (l) => c("/radio/listening-wallet/config?main=" + encodeURIComponent(l || "")),
    links: async (l) => (await c("/radio/listening-wallet/link?main=" + encodeURIComponent(l))).links ?? [],
    mainOf: async (l) => {
      var m;
      const p = (await c("/radio/listening-wallet/link?listening=" + encodeURIComponent(l))).links;
      return ((m = p == null ? void 0 : p.find((f) => f.listening === l)) == null ? void 0 : m.main) ?? null;
    },
    saveLink: async (l) => {
      await c("/radio/listening-wallet/link", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(l) });
    },
    bridge: async (l) => {
      i = document.createElement("iframe"), i.title = "Xtrata listening wallet", i.setAttribute("allow", `publickey-credentials-get ${l}; publickey-credentials-create ${l}`), i.referrerPolicy = "no-referrer";
      const p = new Promise((pt, Tt) => {
        i.addEventListener("load", () => pt(), { once: !0 }), setTimeout(() => Tt(new Error("The listening wallet did not load.")), 15e3);
      });
      i.src = l + "/", o.replaceChildren(i), await p;
      const m = new hS({ walletOrigin: l, frame: i, timeoutMs: 30 * 6e4 }), f = /* @__PURE__ */ new Set(["listening.unlock", "listening.link", "listening.prove", "listening.backup", "listening.signAward", "listening.approveSession", "listening.prepareReturn", "listening.signEdition"]), V = (pt, Tt) => f.has(pt) ? m.request(pt, Tt) : Promise.race([
        m.request(pt, Tt),
        new Promise((Mt, he) => setTimeout(() => he(new Error("The listening wallet is not answering.")), 1e4))
      ]);
      return await V("listening.status"), { request: V };
    },
    chain: {
      verify: GL,
      balance: KL,
      account: XL,
      owner: YL,
      broadcast: qL,
      transaction: WL,
      confirmedNonce: async (l) => {
        const p = await ei(`/v2/accounts/${l}?proof=0`);
        if (!Number.isSafeInteger(p == null ? void 0 : p.nonce) || p.nonce < 0) throw new Error("Malformed account data.");
        return BigInt(p.nonce);
      }
    },
    signWithMain: (l, p) => Od({ ...p, network: "mainnet", stxAddress: l }),
    deposit: (l, p, m) => new Promise((f, V) => Ay({
      recipient: p,
      amount: m.toString(),
      memo: "Xtrata listening wallet",
      stxAddress: l,
      network: new Fl(),
      appDetails: { name: "Xtrata Radio · pay-per-play", icon: "/favicon.svg" },
      onFinish: (pt) => f(pt.txId || ""),
      onCancel: () => V(new Error("Deposit cancelled. Nothing was sent.")),
      onError: V
    })),
    validate: ZL,
    tabLock: (l) => new Promise((p) => {
      const m = navigator.locks;
      if (!(m != null && m.request)) {
        p(!0);
        return;
      }
      m.request("xtrata-ppp:" + l, { ifAvailable: !0 }, async (f) => {
        p(!!f), f && await new Promise(() => {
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
    changed: () => Ae(a.snapshot()),
    // A gifted wallet returns to whoever paid for the gift (the gift record), else to its first funder.
    funder: (l) => {
      var p, m;
      return y.funder(l, () => tC(l, ei), !!((m = (p = a.snapshot().gate) == null ? void 0 : p.gifts) != null && m.enabled));
    },
    // Was this wallet gifted, and with which album? A failed request throws: it is never read as "not a gift".
    giftInfo: async (l) => {
      const p = await c("/radio/gift/for?wallet=" + encodeURIComponent(l)), m = p == null ? void 0 : p.gift;
      if (!m) return null;
      if (typeof m.returnTo != "string" || typeof m.treasury != "string") throw new Error("Unreadable gift record.");
      return {
        returnTo: m.returnTo,
        from: typeof m.from == "string" ? m.from : null,
        source: String(m.source ?? ""),
        amount: String(m.amount ?? "0"),
        treasury: m.treasury,
        state: m.state === "sending" ? "sending" : "arrived",
        player: m.player ?? null,
        ...m.drop === "players" || m.drop === null ? { drop: m.drop } : {}
      };
    },
    // Music Hero awards: a failed request throws (shown as "can't check"), it is never read as "no award" or "no plays".
    awardStatus: async (l) => {
      const p = await c("/radio/awards/status?address=" + encodeURIComponent(l));
      if (typeof (p == null ? void 0 : p.state) != "string") throw new Error("Unreadable award status.");
      return p;
    },
    awardName: async (l) => {
      const p = await c("/radio/awards/name?address=" + encodeURIComponent(l));
      if ((p == null ? void 0 : p.name) !== null && typeof (p == null ? void 0 : p.name) != "string") throw new Error("Unreadable name.");
      return p.name;
    },
    awardNote: async (l, p) => {
      const m = await c("/radio/awards/note", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ address: l, name: p }) });
      if (typeof (m == null ? void 0 : m.record) != "string" || typeof (m == null ? void 0 : m.signature) != "string" || !Number.isSafeInteger(m == null ? void 0 : m.cls) || !Number.isSafeInteger(m == null ? void 0 : m.number) || !Number.isSafeInteger(m == null ? void 0 : m.plays)) throw new Error("Unreadable award note.");
      return { cls: m.cls, number: m.number, plays: m.plays, record: m.record, signature: m.signature, name: typeof m.name == "string" ? m.name : null };
    },
    history: (l, p) => rC(l, (m) => ei(m), p),
    likesChanged: () => {
      var l, p;
      (p = (l = window.XtrataRadio) == null ? void 0 : l.refreshLikes) == null || p.call(l);
    },
    likeState: async (l, p) => {
      const m = await c("/radio/chain-likes?" + new URLSearchParams({ wallet: l, ids: String(p) })), f = Array.isArray(m == null ? void 0 : m.rows) ? m.rows.find((V) => (V == null ? void 0 : V.id) === p) : null;
      if (!f || typeof f.liked != "boolean") throw new Error("Like state unavailable.");
      return { liked: f.liked, by: Array.isArray(f.by) ? f.by.filter((V) => typeof V == "string") : f.liked ? [l] : [] };
    },
    likeSent: (l, p) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-sent", { detail: { song: l, liked: p } })),
    nameOf: (l) => wo(l) ?? void 0,
    likeConfirmed: (l, p) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-confirmed", { detail: { song: l, liked: p } })),
    likeFailed: (l) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-failed", { detail: { song: l } }))
  }), d = (l, p, m, f, V, pt) => new Promise((Tt, Mt) => Ay({
    recipient: f,
    amount: V.toString(),
    memo: pt,
    stxAddress: m,
    network: new Fl(),
    appDetails: { name: l, icon: "/favicon.svg" },
    onFinish: (he) => Tt(he.txId || ""),
    onCancel: () => Mt(new Error(p)),
    onError: Mt
  })), h = (l, p) => new Promise((m, f) => {
    const [V, pt] = p.split.contract.split(".");
    JI({
      contractAddress: V,
      contractName: pt,
      functionName: "send-many",
      functionArgs: HL({ ...p.split, memo: p.memo }),
      postConditionMode: si.Deny,
      postConditions: [AI(l, Ra.Equal, BigInt(p.amount))],
      network: new Fl(),
      stxAddress: l,
      appDetails: { name: "Xtrata Music · album", icon: "/favicon.svg" },
      onFinish: (Tt) => m(Tt.txId || ""),
      onCancel: () => f(new Error("Payment cancelled. Nothing was sent.")),
      onError: f
    });
  }), u = (l) => y.incomingStarter() && l.canAnother && l.hadGift === !1 && !l.main && l.listening && !l.createdHere && !l.brandNew && ["locked", "ready", "fund", "over", "link"].includes(l.step) && !l.busy ? () => void a.create({ quick: !0, another: !0 }) : null, g = (l) => u(l) && l.canForget ? () => {
    w.start(l), Ae(a.snapshot());
  } : null, w = GT({
    json: c,
    unlock: () => void a.unlock(),
    returnAll: () => void a.returnFunds("all"),
    forget: () => a.forget(),
    backup: () => void a.backup(),
    keepBoth: (l) => u(l),
    who: (l) => Be(l),
    changed: () => Ae(a.snapshot()),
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
  }), v = () => ({ quick: !!y.incomingStarter(), ...w.claiming() ? { another: !0 } : {} }), y = lT({
    json: c,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    pay: (l, p, m, f) => d("Xtrata Radio · gift", "Gift cancelled. Nothing was sent.", l, p, m, f),
    sign: (l, p) => Od({ ...p, network: "mainnet", stxAddress: l }),
    giftSent: (l, p) => a.giftSent(l, p),
    claiming: (l) => a.giftClaiming(l),
    batchDays: () => {
      var l, p;
      return (p = (l = a.snapshot().gate) == null ? void 0 : l.gifts) == null ? void 0 : p.batchDays;
    },
    claimNew: (l) => u(l),
    replaceOld: (l) => g(l),
    album: { bind: (l) => a.bindAlbum(l), arrived: async (l, p, m, f) => {
      M.invalidate(), await a.albumArriving(l, p, m, f);
    } },
    who: (l) => Be(l),
    changed: () => Ae(a.snapshot()),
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
  }), E = (l) => {
    Promise.resolve(a.openAlbum(l)).then(() => {
      if (!Wc()) return;
      const p = a.snapshot();
      window.dispatchEvent(new CustomEvent(p.slot === l && !p.error ? "xtrata:radio-listen" : "xtrata:radio-panel"));
    });
  };
  let U;
  const F = (l) => {
    l !== U && (U = l, window.dispatchEvent(new CustomEvent("xtrata:radio-albums", { detail: { has: l } })));
  }, k = document.getElementById("mastersBox"), $ = k ? pN(k, {
    json: c,
    now: Date.now,
    changed: () => Ae(a.snapshot()),
    signEdition: (l, p, m) => a.signEdition(l, p, m),
    signStatement: (l, p, m) => a.signEditionStatement(l, p, m),
    show: (l) => window.dispatchEvent(new CustomEvent(l === "you" ? "xtrata:radio-panel" : "xtrata:radio-masters-open")),
    play: (l) => {
      var p, m;
      (m = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || m.call(p, l), window.dispatchEvent(new CustomEvent("xtrata:radio-listen"));
    }
  }) : null, M = bT({
    json: c,
    open: E,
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
    changed: () => Ae(a.snapshot()),
    archived: (l) => P.isArchived(l)
  }), tt = {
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
  }, it = SN(location.search, tt);
  it.on && (document.documentElement.dataset.novice = it.preview ? "preview" : "1");
  const nt = (l) => it.on && l.solo, j = it.on || (() => {
    try {
      return /[?&]albumpage=1\b/.test(location.search) || localStorage.getItem("xtrata.radio.albumpage") === "1";
    } catch {
      return !1;
    }
  })(), b = j ? document.getElementById("album") : null, N = {
    radio: () => window.XtrataRadio ?? null,
    topUp: (l) => void a.topUpAlbum(l),
    openPlayer: () => void a.openAlbum(0)
  }, K = b ? rm(b, N) : null, P = VT({
    json: c,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    sign: (l, p) => Od({ ...p, network: "mainnet", stxAddress: l }),
    signShelf: (l, p) => a.signShelf(l, p),
    pay: (l, p, m, f) => d("Xtrata Music · album", "Payment cancelled. Nothing was sent.", l, p, m, f),
    paySplit: h,
    album: { next: async (l) => {
      var p;
      return Number((p = await c("/radio/gift/slots?root=" + encodeURIComponent(l))) == null ? void 0 : p.next);
    }, bind: (l) => a.bindAlbum(l) },
    albumArrived: () => {
      M.invalidate(), Ae(a.snapshot());
    },
    copies: (l, p) => {
      var m;
      return y.copies(l, p, ((m = a.snapshot().gate) == null ? void 0 : m.radioUrl) ?? null);
    },
    player: () => {
      const l = a.snapshot(), p = l.slot === 0 ? l.listening : l.root;
      return { address: p, unlocked: !!p && ["ready", "fund", "over", "link"].includes(l.step) };
    },
    open: (l) => $n(l, !0),
    who: (l) => Be(l),
    art: { song: (l, p) => p && uo(String(l)) || Nl(String(l)), cover: (l) => ba(l) },
    audition: OT({
      changed: () => Ae(a.snapshot()),
      quiet: () => {
        var p;
        const l = window.XtrataRadio;
        try {
          (p = l == null ? void 0 : l.getState) != null && p.call(l).playing && l.playPause();
        } catch {
        }
      }
    }),
    changed: () => Ae(a.snapshot()),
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
  }), ot = KT({
    json: c,
    player: () => {
      const l = a.snapshot(), p = l.slot === 0 ? l.listening : l.root;
      return { address: p, unlocked: !!p && ["ready", "fund", "over", "link"].includes(l.step) };
    },
    record: () => {
      const l = a.snapshot().award;
      return (l == null ? void 0 : l.state) === "claimed" && l.holds === !0 && !l.sendTx && Number.isSafeInteger(l.inscription) ? l.inscription : null;
    },
    copies: () => P.all().filter((l) => Number.isSafeInteger(l.copy) && !!l.edition).map((l) => {
      var p, m;
      return { id: l.id, title: l.title, copy: l.copy, plays: !!((m = (p = l.edition) == null ? void 0 : p.terms) != null && m.plays) && l.edition.terms.plays !== "0" };
    }),
    sendInscription: (l, p) => a.sendInscription(l, p),
    sent: () => a.sentInscriptions(),
    signGive: (l, p, m) => a.signGive(l, p, m),
    gave: (l, p) => P.gave(l, p),
    returnTo: () => {
      const l = a.snapshot();
      return l.returnToKind === "chosen" ? l.returnTo : void 0;
    },
    linked: () => a.snapshot().linked,
    setReturnTo: (l) => a.setReturnAddress(l),
    busy: () => !!a.snapshot().busy,
    changed: () => Ae(a.snapshot()),
    explorer: (l) => `https://explorer.hiro.so/txid/${l}?chain=mainnet`,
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
    }
  }), Q = b ? zT(b) : null, Yt = "xtrata.radio.award.later.v1";
  let Ot = "ready", rt = !1, L = (() => {
    try {
      return Date.now() - Number(localStorage.getItem(Yt) || 0) < 24 * 36e5;
    } catch {
      return !1;
    }
  })(), B = !1;
  const wt = "xtrata.radio.tier.v1";
  let St = (() => {
    const l = tt.get(wt);
    return Tl(l) ? $i(l) : null;
  })();
  const Dt = (() => {
    try {
      return new URLSearchParams(location.search).get("mystery") === "1" && sessionStorage.setItem("xtrata.radio.mystery", "1"), sessionStorage.getItem("xtrata.radio.mystery") === "1";
    } catch {
      return !1;
    }
  })();
  function Rt(l) {
    var V;
    if (l.listening && l.slot === 0 && ["fund", "ready", "over"].includes(l.step) && !(l.gift && l.gift.drop === void 0)) {
      let pt = null;
      try {
        pt = l.gift && !l.gift.player && l.gift.drop === "players" ? nT(BigInt(l.gift.amount)) : null;
      } catch {
        pt = null;
      }
      ((V = l.award) == null ? void 0 : V.state) === "claimed" && l.award.holds === !1 && (pt = null), ((pt == null ? void 0 : pt.id) ?? null) !== ((St == null ? void 0 : St.id) ?? null) && (St = pt, tt.set(wt, pt ? pt.id : null));
    }
    const p = document.documentElement;
    St ? p.dataset.tier = St.id : delete p.dataset.tier;
    const m = document.querySelector("#ppp .ppp-head h3");
    if (!m) return;
    let f = m.querySelector(".ppp-tier");
    if (!St) {
      f == null || f.remove();
      return;
    }
    f || (f = O("span", "", "ppp-tier"), m.append(f)), f.dataset.tier = St.id, f.textContent = `${St.mark} ${St.name.toUpperCase()} PLAYER`, f.title = `A ${St.name} player from the Xtrata Music giveaway`;
  }
  const Gt = (() => {
    var l;
    try {
      return !!((l = window.matchMedia) != null && l.call(window, "(display-mode: standalone)").matches) || navigator.standalone === !0;
    } catch {
      return !1;
    }
  })(), $t = document.getElementById("a2hs");
  $t && QN({
    button: $t,
    icon: "/radio/icons/app-192.png",
    mount: document.body,
    target: window,
    env: () => ({ userAgent: navigator.userAgent, maxTouchPoints: navigator.maxTouchPoints || 0, standalone: Gt })
  });
  let mt = it.on ? GN : null, Lt = !1, ye = 0, X = "";
  it.on && c("/radio/giveaway/players/intro").then((l) => {
    const p = l && l.song === null ? null : XN(l == null ? void 0 : l.song) ? l.song : mt;
    p !== mt && !Lt && (mt = p, Ae(a.snapshot()));
  }).catch(() => {
  });
  const A = (() => {
    try {
      const l = Number(new URLSearchParams(location.search).get("n"));
      Number.isSafeInteger(l) && l >= 1 && l <= 1e5 && sessionStorage.setItem("xtrata.radio.spot", String(l));
      const p = Number(sessionStorage.getItem("xtrata.radio.spot"));
      return Number.isSafeInteger(p) && p >= 1 ? p : null;
    } catch {
      return null;
    }
  })(), _ = (l) => {
    var f, V, pt;
    if (!Lt || mt === null) return !1;
    if (Date.now() - ye > KN || l.step === "ready")
      return l.step !== "ready" && (Lt = !1), !1;
    const p = (V = (f = window.XtrataRadio) == null ? void 0 : f.getState) == null ? void 0 : V.call(f), m = Number((pt = p == null ? void 0 : p.nowPlaying) == null ? void 0 : pt.tokenId);
    return Date.now() - ye < 2e4 && !Number.isSafeInteger(m) ? !0 : m !== mt ? (Lt = !1, !1) : !0;
  };
  function H() {
    const l = window.XtrataRadio;
    if (!(mt === null || !(l != null && l.playToken))) {
      Lt = !0, ye = Date.now(), a.holdFirstPlay(), Ae(a.snapshot());
      try {
        l.playToken(mt);
      } catch {
        Lt = !1;
      }
    }
  }
  const J = () => {
    var f, V;
    if (!Lt || mt === null) return null;
    const l = (V = (f = window.XtrataRadio) == null ? void 0 : f.getState) == null ? void 0 : V.call(f), p = l != null && l.nowPlaying && Number(l.nowPlaying.tokenId) === mt ? l.nowPlaying : null, m = id.get(mt);
    return { title: (p == null ? void 0 : p.title) || (m == null ? void 0 : m.title) || "", artist: (p == null ? void 0 : p.artist) || (m == null ? void 0 : m.artist) || "", art: `/radio/artwork?id=${mt}`, playing: !!(l != null && l.playing) };
  }, at = it.on && b ? LT(b) : null, xt = Date.now();
  let It = !1, dt = null, et = (() => {
    try {
      return sessionStorage.getItem("xtrata.radio.novice.full") === "1";
    } catch {
      return !1;
    }
  })();
  const Ft = () => {
    et = !0;
    try {
      sessionStorage.setItem("xtrata.radio.novice.full", "1");
    } catch {
    }
    Ae(a.snapshot());
  }, qt = (l, p) => {
    var pt;
    if (!at || p || et) return null;
    if (!l.gate || l.step === "loading" || (It = !0), !It) return Date.now() - xt < 1e4 ? "checking" : null;
    if (!nt(l) || w.active() && l.step !== "intro") return null;
    if (l.step === "intro" || l.step === "unsupported") return y.incomingStarter() ? "gift" : "new";
    if (l.step === "locked") return "back";
    const f = l.slot === 0 && !((pt = l.gift) != null && pt.player), V = f && !l.entries.some((Tt) => Tt.kind === "play");
    return l.step === "fund" && V ? l.depositPending ? "arriving" : "empty" : l.step === "ready" && f && (dt === "landed" || dt === "arriving" && (V || Lt)) ? "landed" : l.step === "loading" && dt !== "checking" ? dt : null;
  };
  let Ke = !1;
  const le = (() => {
    try {
      return VN(navigator.userAgent);
    } catch {
      return !1;
    }
  })();
  function be(l, p, m = [], f) {
    if (!at) return;
    const V = f !== void 0 ? f : qt(l, p);
    if (dt = V, delete document.documentElement.dataset.noviceBoot, !V) {
      at.render(null, p);
      return;
    }
    const pt = [...m];
    V === "arriving" && l.arrival && pt.push(di(l.arrival)), l.step === "unsupported" ? pt.push(O("p", "This browser cannot make a player. Open this page in Safari or Chrome.", "ppp-warn")) : l.error && pt.push(O("p", l.error, "ppp-warn"));
    const Tt = V === "gift" ? y.incomingStarter() : null;
    Tt && (mt === null || le) && !Ke && l.step === "intro" && !l.busy && !l.armed && !l.error && !bo && (Ke = !0, a.create({ quick: !0, ...w.claiming() ? { another: !0 } : {} })), at.render({
      mode: V,
      status: pt,
      asking: !!l.busy || l.armed,
      busy: !!l.busy,
      canStart: (l.step === "intro" || l.step === "locked") && !bo,
      plays: Tt ? Tt.plays : V === "landed" ? l.playsLeft : null,
      from: (Tt == null ? void 0 : Tt.from) ?? null,
      tier: St,
      mystery: Dt,
      spot: A,
      installed: Gt,
      intro: Tt && mt !== null && !le && l.step === "intro" ? { ready: !0 } : null,
      now: J(),
      albums: V === "landed" ? we.map((Mt) => ({ title: Mt.title, by: Mt.subtitle, cover: ba(Mt.cover), run: () => {
        Ft(), $n(Mt, !0);
      } })) : [],
      claimNew: V === "back" ? u(l) : null,
      replaceOld: V === "back" ? g(l) : null,
      start: () => {
        Tt && mt !== null && !le && H(), a.create(v());
      },
      unlock: () => void a.unlock(),
      returning: () => void a.unlock(!0),
      restock: () => me(),
      full: () => {
        var Ze, Me, te;
        const Mt = window.XtrataRadio, he = V === "landed" && !((Me = (Ze = Mt == null ? void 0 : Mt.getState) == null ? void 0 : Ze.call(Mt)) != null && Me.playing);
        Lt = !1, Ft(), he && ((te = Mt == null ? void 0 : Mt.playPause) == null || te.call(Mt));
      }
    });
  }
  at && setTimeout(() => {
    It || Ae(a.snapshot());
  }, 10100), Oc(() => {
    (at != null && at.showing() || document.documentElement.dataset.asking || P.wantsArt()) && Ae(a.snapshot());
  });
  const ue = UN({
    input: () => {
      var V, pt, Tt, Mt;
      const l = a.snapshot();
      if (!["fund", "ready", "over"].includes(l.step)) return null;
      const p = l.slot === 0 ? { address: l.listening, balance: l.balance } : { address: l.root, balance: (V = l.likeFunds) == null ? void 0 : V.balance };
      if (!p.address) return null;
      const m = l.slot === 0 ? l.entries : [], f = m.filter((he) => he.kind === "play" && he.status === "confirmed");
      return {
        playsLeft: p.balance === void 0 ? null : Oe(p.balance),
        balance: p.balance,
        incoming: 0n,
        fee: BigInt(((pt = l.gate) == null ? void 0 : pt.limits.playFee) ?? "300"),
        address: p.address,
        switches: ((Tt = l.gate) == null ? void 0 : Tt.restock) ?? {},
        backedUp: l.backedUp,
        done: f.length ? { plays: f.length, artists: new Set(f.map((he) => he.recipient)).size, likes: m.filter((he) => he.kind === "like" && he.status === "confirmed" && he.liked).length } : null,
        arriving: l.slot === 0 ? l.depositPending : !!((Mt = l.likeFunds) != null && Mt.pending)
      };
    },
    copyButton: (l, p, m, f) => Dr(l, p, m, f, () => {
      Ae(a.snapshot());
    })
  }), me = () => {
    if (!a.snapshot().unproven) {
      ue.open();
      return;
    }
    a.prove().then((l) => {
      l && ue.open();
    });
  }, en = document.getElementById("albumList"), D = en ? rm(en, N, { list: !0 }) : null, z = "xtrata.radio.album.last.v1", W = () => {
    try {
      const l = JSON.parse(localStorage.getItem(z) || "null");
      return l && typeof l.root == "string" && Number.isSafeInteger(l.slot) && l.slot > 0 && l.player && Array.isArray(l.player.tracks) ? l : null;
    } catch {
      return null;
    }
  };
  let R = "";
  const ft = (l) => {
    const p = JSON.stringify(l);
    if (p !== R) {
      R = p;
      try {
        localStorage.setItem(z, p);
      } catch {
      }
    }
  };
  let Et = null;
  window.XtrataRadioLikeHandler = (l) => {
    var m;
    if (!l || !Number.isSafeInteger(l.song) || l.song < 0) return !1;
    (m = a.snapshot().likeFunds) != null && m.album && (Cr = !0), Kr();
    const p = Ro(l.song, { title: l.title, artist: l.artist });
    return a.heart({ song: l.song, title: p.title || void 0, artist: p.artist || void 0, likedBy: Array.isArray(l.likedBy) ? l.likedBy : void 0 });
  };
  let Ut;
  window.XtrataRadioListeningIdentity = () => {
    const l = a.snapshot();
    return l.solo && l.step !== "off" && l.step !== "elsewhere" ? l.listening : void 0;
  };
  const Se = (l) => {
    var m, f;
    const p = window.XtrataRadioListeningIdentity();
    p !== Ut && (Ut = p, (f = (m = window.XtrataRadio) == null ? void 0 : m.refreshLikes) == null || f.call(m));
  };
  let we = [], At = 0, ke = !1, Jt = null;
  const Qt = (l) => {
    var p, m;
    ke || !((m = (p = l.gate) == null ? void 0 : p.gifts) != null && m.enabled) || Date.now() - At < 6e4 || (At = Date.now(), c("/radio/gift/featured").then((f) => {
      we = (Array.isArray(f == null ? void 0 : f.players) ? f.players : []).filter((V) => V && typeof V.id == "string" && typeof V.title == "string" && Array.isArray(V.tracks) && V.tracks.length > 0).slice(0, 6), ke = !0, we.length && Ae(a.snapshot());
    }).catch(() => {
    }));
  }, de = (l) => {
    var p;
    return Jt && l.slot === 0 && !((p = l.gift) != null && p.player) && ["ready", "fund", "loading"].includes(l.step) ? Jt : null;
  }, $n = (l, p = !1) => {
    var f, V;
    Jt = l, Ae(a.snapshot());
    const m = l && p ? $r(l)[0] : null;
    m && ((V = (f = window.XtrataRadio) == null ? void 0 : f.playToken) == null || V.call(f, m.id));
  }, tr = /* @__PURE__ */ new Map(), C = () => {
    var he, Ze, Me, te, Ye, Xt, ze, ce, Ln;
    const l = a.snapshot(), p = [], m = /* @__PURE__ */ new Set(), f = (Zt) => $r(Zt).map((De) => ({ id: De.id, title: De.title })), V = (Zt) => {
      var gs, io;
      const De = (gs = Zt == null ? void 0 : Zt.edition) == null ? void 0 : gs.content, Cn = typeof ((io = De == null ? void 0 : De.notes) == null ? void 0 : io.liner) == "string" && De.notes.liner ? De.notes.liner : "", Rn = Array.isArray(De == null ? void 0 : De.songNotes) ? De.songNotes.filter((Vt) => Number.isSafeInteger(Vt == null ? void 0 : Vt.id) && typeof (Vt == null ? void 0 : Vt.note) == "string") : [];
      return { ...Cn ? { liner: Cn } : {}, ...Rn.length ? { songNotes: Object.fromEntries(Rn.map((Vt) => [Vt.id, Vt.note])) } : {} };
    };
    tr.clear();
    const pt = l.slot === 0 && !((he = l.gift) != null && he.player);
    for (const Zt of we)
      m.add(Zt.id), tr.set(Zt.id, Zt), p.push({ key: "f:" + Zt.id, id: Zt.id, title: Zt.title, by: Zt.subtitle, format: "cd", songs: f(Zt), removable: !1, archived: P.isArchived(Zt.id), playing: pt && (Jt == null ? void 0 : Jt.id) === Zt.id });
    const Tt = new Set(M.all().map((Zt) => {
      var De;
      return (De = Zt.player) == null ? void 0 : De.id;
    }).filter(Boolean)), Mt = new Map(P.all().map((Zt) => [Zt.id, Zt]));
    for (const Zt of P.all()) {
      if (m.has(Zt.id) || Tt.has(Zt.id)) continue;
      m.add(Zt.id), tr.set(Zt.id, Zt);
      const De = (Me = (Ze = Zt.edition) == null ? void 0 : Ze.content) == null ? void 0 : Me.size;
      p.push({
        key: "r:" + Zt.id,
        id: Zt.id,
        title: Zt.title,
        by: Zt.subtitle || Be(Zt.artist),
        format: ((Ye = (te = Zt.edition) == null ? void 0 : te.content) == null ? void 0 : Ye.format) === "vinyl" ? "vinyl" : "cd",
        songs: f(Zt),
        ...V(Zt),
        ...Zt.copy ? { copy: De ? `No. ${Zt.copy} of ${De.toLocaleString()}` : `No. ${Zt.copy}` } : {},
        removable: !0,
        archived: P.isArchived(Zt.id),
        playing: pt && (Jt == null ? void 0 : Jt.id) === Zt.id
      });
    }
    for (const Zt of M.all()) {
      const De = Zt.player;
      if (!De) continue;
      tr.set("s:" + Zt.slot, De);
      const Cn = Mt.get(De.id), Rn = (ze = (Xt = Cn == null ? void 0 : Cn.edition) == null ? void 0 : Xt.content) == null ? void 0 : ze.size;
      p.push({
        key: "s:" + Zt.slot,
        id: De.id,
        title: De.title,
        by: De.subtitle,
        format: ((Ln = (ce = Cn == null ? void 0 : Cn.edition) == null ? void 0 : ce.content) == null ? void 0 : Ln.format) === "vinyl" ? "vinyl" : "cd",
        songs: f(De),
        ...V(Cn),
        ...Cn != null && Cn.copy ? { copy: Rn ? `No. ${Cn.copy} of ${Rn.toLocaleString()}` : `No. ${Cn.copy}` } : {},
        removable: !1,
        archived: P.isArchived(De.id),
        playing: l.slot === Zt.slot
      });
    }
    return p;
  }, Y = () => window.dispatchEvent(new CustomEvent("xtrata:radio-listen")), st = (l) => {
    var p, m;
    l && ((m = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || m.call(p, l));
  }, q = H2({
    albums: C,
    songArt: (l) => uo(String(l)) || Nl(String(l)) || "",
    now: () => {
      var m, f, V;
      const l = (f = (m = window.XtrataRadio) == null ? void 0 : m.getState) == null ? void 0 : f.call(m), p = Number((V = l == null ? void 0 : l.nowPlaying) == null ? void 0 : V.tokenId);
      return { id: Number.isSafeInteger(p) ? p : null, playing: !!(l != null && l.playing) };
    },
    art: (l) => {
      var f;
      const p = tr.get(l.key.startsWith("s:") ? l.key : l.id), m = p ? (f = $r(p)[0]) == null ? void 0 : f.id : void 0;
      return (p == null ? void 0 : p.cover) != null && ba(p.cover) || ((p == null ? void 0 : p.cover) != null ? uo(String(p.cover)) : "") || (m ? uo(String(m)) : "");
    },
    play: (l, p) => {
      const m = a.snapshot();
      if (l.key.startsWith("s:")) {
        const pt = Number(l.key.slice(2));
        if (m.slot === pt) {
          st(p), Y();
          return;
        }
        Promise.resolve(a.openAlbum(pt)).then(() => {
          const Tt = a.snapshot();
          if (Tt.slot !== pt || Tt.error) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-panel"));
            return;
          }
          setTimeout(() => st(p), 300), Y();
        });
        return;
      }
      const f = tr.get(l.id);
      if (!f) return;
      const V = () => {
        if (l.playing && !p) {
          Y();
          return;
        }
        $n(f, !p), st(p), Y();
      };
      m.slot > 0 ? Promise.resolve(a.openAlbum(0)).then(() => {
        a.snapshot().slot === 0 && V();
      }) : V();
    },
    stop: (l) => {
      l.key.startsWith("s:") ? a.openAlbum(0) : $n(null);
    },
    archive: (l, p) => void P.putAway(l.id, p),
    remove: (l) => void P.removeAlbum(l.id),
    note: () => P.note(),
    busy: () => P.busy()
  }), ht = document.getElementById("shopBox"), bt = () => document.documentElement.getAttribute("data-tab");
  let Wt = !1;
  const zt = ht ? sN({
    json: c,
    who: (l) => Be(l),
    coverArt: (l) => {
      var m;
      const p = (m = $r(l)[0]) == null ? void 0 : m.id;
      return l.cover != null && ba(l.cover) || (l.cover != null ? uo(String(l.cover)) : "") || (p ? uo(String(p)) : "");
    },
    songArt: (l) => uo(String(l)) || Nl(String(l)) || "",
    now: () => {
      var m, f, V;
      const l = (f = (m = window.XtrataRadio) == null ? void 0 : m.getState) == null ? void 0 : f.call(m), p = Number((V = l == null ? void 0 : l.nowPlaying) == null ? void 0 : V.tokenId);
      return { id: Number.isSafeInteger(p) ? p : null, playing: !!(l != null && l.playing) };
    },
    playing: (l) => {
      var m;
      const p = a.snapshot();
      return p.slot === 0 && !((m = p.gift) != null && m.player) && (Jt == null ? void 0 : Jt.id) === l.id;
    },
    // Played from the listener's own player, with their own plays (as any album on the rack), staying in the shop.
    play: (l, p) => {
      const m = () => {
        if (!p && (Jt == null ? void 0 : Jt.id) === l.id) {
          Y();
          return;
        }
        $n(l, !p), st(p);
      };
      a.snapshot().slot > 0 ? Promise.resolve(a.openAlbum(0)).then(() => {
        a.snapshot().slot === 0 && m();
      }) : m();
    },
    stop: () => $n(null),
    buyBox: (l) => P.buyBox(l),
    buyState: () => P.buyState(),
    owned: (l) => P.owned(l),
    changed: () => Ae(a.snapshot()),
    walkUrl: "https://xtrata.xyz/music/shop",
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
    }
  }) : null, se = () => {
    if (!zt || !ht) return;
    const l = zt.render(bt() === "shop");
    ht.firstChild !== l && ht.replaceChildren(l), zt.wants() && bt() !== "shop" && !Wt && (Wt = !0, window.dispatchEvent(new CustomEvent("xtrata:radio-shop-open")));
  };
  window.addEventListener("xtrata:radio-tab", () => Ae(a.snapshot())), zt && ((Yp = document.querySelector("#tabs [data-t=shop]")) == null || Yp.removeAttribute("hidden"));
  let ae = wh(), xe = null;
  const He = (l) => {
    const p = it.preview && !bo && l.step === "intro" ? y.incomingAlbum() : null;
    return p ? (ae = cf(ae, { kind: "offer", album: p.player.id, already: F2(tt).includes(p.player.id) }), Dl(ae) ? p.player : null) : (ae = cf(ae, { kind: "withdraw" }), null);
  }, Re = (l) => {
    const p = ae.phase;
    ae = cf(ae, l), ae.phase !== p && (ae.album && (ae.phase === "playing" || ae.phase === "done") && LN(tt, ae.album), Ae(a.snapshot()));
  };
  setInterval(() => {
    ae.phase === "playing" && Re({ kind: "tick", at: Date.now() });
  }, 5e3);
  let je = "", yn, In = !1, Dn = !1, gn;
  const Fo = (l, p) => {
    var Zt, De, Cn, Rn, gs, io, Vt, Je, nn, ir;
    const m = window.XtrataRadio;
    if (!(m != null && m.setGiftPlayer) || !(m != null && m.setGiftStop)) return;
    const f = p.depositPending && l.step === "fund" && ((Zt = l.giftStop) == null ? void 0 : Zt.reason) === "out" ? { reason: "arriving", text: "YOUR PLAYS ARE ARRIVING" } : l.giftStop, V = xe, pt = _(l), Tt = f ? nt(l) ? AN(f.reason, f.text) : f.text : null, Mt = V || pt ? null : Tt ?? (e && (!((De = l.gate) != null && De.here) || l.step === "off") ? "PAID RADIO IS UNAVAILABLE" : null), he = l.slot === 0 && !((Cn = l.gift) != null && Cn.player) && !l.entries.some((ys) => ys.kind === "play"), Ze = !!at && !et && nt(l) && (l.step === "intro" || l.step === "unsupported" || l.step === "locked" || l.step === "fund" && he), Me = (f == null ? void 0 : f.reason) === "arriving" || (f == null ? void 0 : f.reason) === "tab" || Ze, te = !!Mt && !Me, Ye = te ? null : Mt;
    te !== gn && ((Rn = m.setSample) == null || Rn.call(m, te), gn = te), Ye && Ye !== yn && (m.setGiftStop(Ye), yn = Ye);
    const Xt = l.step === "off" || l.step === "elsewhere" ? null : ((gs = l.gift) == null ? void 0 : gs.player) ?? V ?? de(l) ?? null, ze = Xt ? Xt.id + ":" + Xt.cover + ":" + Xt.tracks.map((ys) => ys.id).join(",") : "";
    ze !== je && (m.setGiftPlayer(Xt ? { id: Xt.id, title: Xt.title, subtitle: Xt.subtitle, tracks: $r(Xt).map((ys) => ys.id), hidden: ((io = TL(Xt)) == null ? void 0 : io.id) ?? null, cover: Xt.cover } : null), je = ze), Ye !== yn && (m.setGiftStop(Ye), yn = Ye);
    const ce = !pt && (f == null ? void 0 : f.reason) === "arriving";
    ce !== Dn && ((Vt = m.setGiftWait) == null || Vt.call(m, ce), Dn = ce);
    const Ln = !!Xt && (!!V || !!((Je = l.albumLock) != null && Je.locked));
    Ln !== In && ((nn = m.setGiftLock) == null || nn.call(m, Ln), In = Ln), ["locked", "intro", "wrong-wallet", "unsupported", "connect", "not-invited", "off", "elsewhere"].includes(l.step) && ((ir = m.forgetWallets) == null || ir.call(m));
  };
  let Cr = !1;
  const ci = /* @__PURE__ */ new Map(), Tr = (l) => {
    if (!(l.step === "fund" && !l.depositPending && !!l.gift && !!l.listening && l.balance === 0n && !l.entries.some((f) => f.kind === "play") && (l.brandNew || l.createdHere))) return null;
    let m = ci.get(l.listening);
    return m === void 0 && (m = Date.now(), ci.set(l.listening, m)), Date.now() - m < ku ? m : null;
  }, tc = (l) => l.step === "fund" && !l.depositPending && !!l.gift && l.balance === 0n && !l.entries.some((p) => p.kind === "play") && !!l.listening && ci.has(l.listening), xr = (l) => l ? l.slice(0, 6) + "…" + l.slice(-4) : "", Oe = (l) => {
    const p = a.snapshot().playCost || 350n;
    return l > kn ? Number((l - kn) / p) : 0;
  }, xn = (l) => (Number(l) / 1e6).toFixed(l < 1000n ? 6 : 4), Ji = (l) => {
    const p = Math.round((Date.now() - l) / 6e4);
    return p < 1 ? "now" : p < 60 ? `${p}m` : p < 1440 ? `${Math.round(p / 60)}h` : `${Math.round(p / 1440)}d`;
  }, Nr = (l) => `https://explorer.hiro.so/txid/${l}?chain=mainnet`, O = (l, p = "", m = "") => {
    const f = document.createElement(l);
    return p && (f.textContent = p), m && (f.className = m), f;
  }, re = (l, p, m = "") => {
    const f = O("button", l, m);
    return f.type = "button", f.onclick = p, f;
  }, Ge = (l, p) => {
    const m = O("a", l);
    return m.href = p, m.target = "_blank", m.rel = "noopener", m;
  }, Fn = 6, is = 20;
  let Xr = !1, Qi = !1;
  const ec = (l) => {
    const p = Math.round((Date.now() - l) / 6e4);
    return p < 1 ? "just now" : p < 60 ? `${p} min ago` : p < 1440 ? `${Math.round(p / 60)} h ago` : `${Math.round(p / 1440)} ${Math.round(p / 1440) === 1 ? "day" : "days"} ago`;
  };
  Oc(() => {
    Qi && Ae(a.snapshot());
  });
  let ta = null, li = location.hash === "#give";
  li && history.replaceState(null, "", location.pathname + location.search);
  let as = !1;
  const Br = XC((l) => GC({ address: l, network: "mainnet" }), () => Ae(a.snapshot())), wo = (l) => Br.get(l), bo = yN(navigator.userAgent), nc = (l, p) => {
    const m = navigator.userAgent, f = wN(m), V = `${location.origin}${location.pathname}${p ? `#gift=${p}` : ""}`, pt = [O("p", `You are in ${l}'s built-in browser, where passkeys often do not work. Open this page in ${f} to make your ${it.on ? "player" : "listening wallet"}${p ? it.on ? " and open your gift" : " and claim your gift" : ""}.`, "ppp-warn")], Tt = O("div", "", "ppp-open-row"), Mt = mN(V, m);
    if (Mt) {
      const he = O("a", `Open in ${f}`, "primary ppp-open-in");
      he.href = Mt, he.dataset.homeAction = "radio:open-in-browser", Tt.append(he);
    }
    return Tt.append(Dr("copy-page-link", "Copy link", () => V, Mt ? "" : "primary", () => Ae(a.snapshot()))), pt.push(Tt, O("p", `If that does not open ${f}, use ${l}'s menu (••• or ⋮) and choose "Open in ${f === "your browser" ? "browser" : f}", or paste the copied link there.`, "ppp-mute")), pt;
  }, Be = (l) => wo(l) ?? xr(l), cs = (l) => l.slice(0, 2).map(Be).join(" and ") + (l.length > 2 ? ` and ${l.length - 2} more` : ""), oo = /* @__PURE__ */ new Map();
  let jo = !1;
  const ui = (l) => !l || /^(?:Inscription )?#\d+$/.test(l.trim()), Kr = () => {
    jo || (jo = !0, fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((l) => l.ok ? l.json() : null).then((l) => {
      for (const p of Array.isArray(l == null ? void 0 : l.tracks) ? l.tracks : []) {
        const m = Number(p == null ? void 0 : p.id);
        Number.isSafeInteger(m) && oo.set(m, { title: typeof p.title == "string" ? p.title : void 0, artist: typeof p.artist == "string" ? p.artist : void 0 });
      }
      Ae(a.snapshot());
    }).catch(() => {
      jo = !1;
    }));
  }, Ro = (l, p) => {
    const m = oo.get(l), f = Gy(l, [m == null ? void 0 : m.title, p == null ? void 0 : p.title].find((pt) => !ui(pt)) || ""), V = zy(l, (m == null ? void 0 : m.artist) || (p == null ? void 0 : p.artist) || "");
    return { title: f, artist: V };
  }, So = (l) => {
    const { title: p, artist: m } = Ro(l.song, l);
    return p ? `“${p}”${m ? ` — ${m}` : ""}` : `Song #${l.song}${m ? ` — ${m}` : ""}`;
  }, xo = { confirmed: "ppp-ok", pending: "ppp-warn", signed: "ppp-warn", unknown: "ppp-warn", prepared: "ppp-warn", failed: "ppp-bad", cancelled: "ppp-mute" }, Yr = { confirmed: "confirmed", pending: "confirming", signed: "sending", unknown: "checking", prepared: "preparing", failed: "failed", cancelled: "cancelled" };
  function ea(l) {
    return ["elsewhere", "connect", "not-invited", "unsupported", "loading"].includes(l.step) ? ["", ""] : l.step === "wrong-wallet" ? ["WRONG WALLET", "warn"] : l.step === "over" ? ["TOO MUCH", "bad"] : l.step === "locked" ? ["LOCKED", "mute"] : l.step === "intro" || l.step === "link" ? ["", ""] : l.step === "fund" ? l.depositPending ? ["ON ITS WAY", "warn"] : l.entries.length ? ["NO PLAYS", "bad"] : ["ADD PLAYS", "warn"] : l.payingOn && l.session && l.session.playsLeft > 0 ? ["ON", "ok"] : ["OFF", "mute"];
  }
  function Gn(l, p, m = "", f) {
    const V = O("dt", l), pt = O("dd", p, m);
    return f && pt.append(" ", f), [V, pt];
  }
  const or = document.getElementById("ppp-top"), ls = () => {
    window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), (o.hidden || o.classList.contains("ppp-frame--rest") ? t : o).scrollIntoView({ behavior: "smooth", block: "center" }), t.classList.remove("ppp-flash"), t.offsetWidth, t.classList.add("ppp-flash");
  }, ln = () => {
    var p;
    const l = window.XtrataRadioConnectStacks;
    l ? l() : (p = document.getElementById("radio-wallet-connect")) == null || p.click();
  }, na = () => {
    var p, m;
    const l = a.snapshot();
    if (l.step === "connect" || l.step === "wrong-wallet") {
      ln();
      return;
    }
    if (l.step === "elsewhere" && ((p = l.gate) != null && p.radioUrl)) {
      location.href = l.gate.radioUrl;
      return;
    }
    if (l.step === "locked" && !l.armed && !l.busy && a.unlock(), l.step === "ready" && ((m = l.giftStop) == null ? void 0 : m.reason) === "off" && !l.busy && a.switchOn(), l.step === "fund" && l.solo && !l.depositPending && !l.busy) {
      me();
      return;
    }
    ls();
  };
  or && (or.onclick = na);
  const us = (l, p, m, f = "") => l.standIn && !l.mainConnected ? re(`Connect ${Be(l.standIn)} to add STX`, ln, f) : re(p, m, f), zo = (l) => {
    a.useLinked(l).then(() => ls());
  };
  let so = null;
  const qr = () => {
    const l = bm(a.snapshot(), Be);
    return l.length ? so || (so = new Promise((p) => {
      var Me;
      const m = O("dialog", "", "ppp-connect");
      m.setAttribute("aria-labelledby", "ppp-connect-title");
      let f = null;
      const V = (te) => {
        f = te, m.close();
      };
      m.addEventListener("close", () => {
        m.remove(), so = null, p(f);
      }), m.addEventListener("click", (te) => {
        te.target === m && V(null);
      });
      const pt = (te, Ye, Xt, ze, ce = !1) => {
        const Ln = O("button", "", "ppp-connect__opt " + Xt);
        return Ln.type = "button", Ln.disabled = ce, Ln.onclick = ze, Ln.append(O("b", te), O("span", Ye)), Ln;
      }, Tt = O("h2", "Connect to Xtrata Music", "ppp-connect__title");
      Tt.id = "ppp-connect-title";
      const Mt = l.map((te) => pt(te.label, te.detail, "is-music", () => {
        if (V("music"), te.action === "linked" && te.main) {
          zo(te.main);
          return;
        }
        const Ye = bm(a.snapshot(), Be).find((Xt) => Xt.action !== "linked");
        (Ye == null ? void 0 : Ye.action) === "create" ? a.create() : (Ye == null ? void 0 : Ye.action) === "unlock" && a.unlock(), ls();
      }, !!te.disabled)), he = pt("Xverse or Leather", "If you already use one.", "is-stacks", () => V("stacks")), Ze = re("Cancel", () => V(null), "quiet ppp-connect__cancel");
      m.append(Tt, ...Mt, he, Ze), document.body.appendChild(m), m.showModal(), (Me = Mt.find((te) => !te.disabled)) == null || Me.focus();
    }), so) : Promise.resolve("stacks");
  };
  window.XtrataRadioConnectChooser = qr;
  const jn = document.getElementById("playerId");
  let Wr = 0, ds = "";
  jn && (jn.onclick = async () => {
    const l = jn.dataset.address;
    if (!l) return;
    const p = await _2(l);
    Wr = Date.now(), jn.classList.toggle("is-copied", p), jn.querySelector(".who-t").textContent = p ? "Copied ✓" : "Copy failed", setTimeout(() => {
      Date.now() - Wr >= 1400 && (jn.classList.remove("is-copied"), ds = "", vo(a.snapshot()));
    }, 1500);
  });
  function vo(l) {
    if (!jn) return;
    const p = gm(l);
    if (jn.hidden = !p, !p) {
      delete jn.dataset.address, ds = "";
      return;
    }
    if (Date.now() - Wr < 1400) return;
    const m = wo(p), f = m ? aN(m) : iN(p);
    if (f + p === ds) return;
    ds = f + p, jn.dataset.address = p, jn.classList.toggle("is-name", !!m), jn.querySelector(".who-t").textContent = f;
    const V = `Your player${m ? ` · ${m}` : ""} · ${p}. Tap to copy the address.`;
    jn.title = V, jn.setAttribute("aria-label", V);
  }
  function ra(l) {
    if (vo(l), !or) return;
    const p = (V, pt, Tt) => {
      or.hidden = !1, or.className = "ppp-top" + (pt ? " is-" + pt : ""), or.replaceChildren(O("span", "", "dot"), document.createTextNode(V)), or.title = Tt;
    }, m = (V) => {
      p("", "on", "Every play counts for the song’s owner");
      const pt = O("span");
      pt.append(`${V.toLocaleString()} plays`, O("span", " left", "ppp-top-left")), or.append(pt);
    }, f = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0;
    switch (l.step) {
      case "off":
      case "not-invited":
      case "unsupported":
        or.hidden = !0;
        return;
      case "elsewhere":
        return p("Xtrata Music", "quiet", "Open Xtrata Music");
      case "connect":
        or.hidden = !0;
        return;
      case "intro":
        return p("Set up your player", "", "Create a passkey listening wallet");
      case "wrong-wallet":
        return p(`Connect ${Be(l.linked)}`, "warn", `This device's listening wallet belongs to ${Be(l.linked)}. Connect that wallet to pay artists or like songs.`);
      case "locked":
        return p("Unlock", "", "One tap with your face or fingerprint");
      case "link":
        return p("Finish setup", "warn", "Link the listening wallet to your main wallet");
      case "fund":
        return l.depositPending ? p("Plays on their way", "quiet", "Plays start by themselves when they land") : p(l.entries.some((V) => V.kind === "play") ? "No plays left · add plays" : "Add plays", "warn", "Add plays to keep listening");
      case "over":
        return l.phrase ? p("Back up your player", "warn", "Write down your 24 backup words to hold more than 1 STX and keep playing") : p("Too much in your player", "warn", "Return the extra to keep counting plays");
      case "loading":
        return p("Xtrata Music", "quiet", "Checking your player");
      case "ready":
        return l.payingOn && f > 0 && !l.giftStop ? m(f) : p("Plays off · switch on", "off", "Plays are switched off");
    }
  }
  const sr = document.getElementById("pppNudge"), Vo = document.getElementById("onair");
  (qp = sr == null ? void 0 : sr.querySelector("button")) == null || qp.addEventListener("click", () => na());
  const oa = {
    connect: "Connect your player to hear whole songs",
    intro: "Set up your player to hear whole songs",
    locked: "Unlock your player to hear whole songs",
    "wrong-wallet": "Switch wallets to hear whole songs",
    link: "Finish setup to hear whole songs",
    fund: "Previews only: no plays left",
    over: "Return the excess to hear whole songs",
    ready: "Music support is paused"
  }, S = {
    elsewhere: "Open",
    connect: "Connect",
    "wrong-wallet": "Switch wallet",
    intro: "Set up",
    locked: "Unlock",
    link: "Finish setup",
    fund: "Add plays",
    over: "Fix it",
    ready: "Switch on"
  }, I = document.getElementById("claimCard");
  let Z = !1, lt = 0, jt = 0;
  function ct(l) {
    if (!I) return;
    const p = (l.step === "intro" || l.step === "connect" || l.step === "elsewhere") && !l.gift;
    p && !Z && (Z = !0, c("/radio/giveaway/players").then((f) => {
      (f == null ? void 0 : f.state) !== "open" || typeof f.free != "number" || typeof f.total != "number" || f.free <= 0 || (lt = f.free, jt = f.total, ct(a.snapshot()));
    }).catch(() => {
    })), I.hidden = !(p && lt > 0);
    const m = I.querySelector(".claim-n");
    m && lt > 0 && (m.textContent = `${lt.toLocaleString()} of ${jt.toLocaleString()} left`);
  }
  const x = document.getElementById("youStatus");
  function T(l) {
    if (!x || l.step === "loading") return;
    const p = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0, m = l.step === "ready" && l.payingOn && p > 0 && !l.giftStop, f = l.step === "intro" || l.step === "connect" || l.step === "elsewhere";
    x.dataset.on = m ? "1" : "0";
    const V = x.querySelector("b"), pt = x.querySelector(".you-status__t > span");
    !V || !pt || (V.textContent = m ? "Connected to Xtrata Music" : f ? "No player connected" : "Your player is not connected", pt.textContent = m ? "Every play goes to the artist, and your likes are saved." : f ? "Connect a player to play songs and pay the artists you listen to." : l.step === "locked" ? "Unlock it below to carry on listening." : "See below for what it needs.");
  }
  function G(l) {
    if (l.step === "loading") return;
    const p = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0, m = l.step === "ready" && l.payingOn && p > 0 && !l.giftStop, f = l.step === "fund" && l.depositPending, V = l.step === "elsewhere" && !e, pt = m || f || V ? "" : oa[l.step] ?? "", Tt = m ? "on" : V ? "free" : pt ? "off" : "";
    Tt ? document.documentElement.dataset.ppp = Tt : delete document.documentElement.dataset.ppp, Vo && (Vo.hidden = !Tt || Tt === "free", Vo.querySelector(".onair-sub").textContent = m ? `${p.toLocaleString()} plays left` : "Plays off"), sr && (sr.hidden = Tt !== "off" && Tt !== "free", sr.classList.toggle("is-free", Tt === "free"), Tt === "free" ? (sr.querySelector(".nudge-t").textContent = "You’re on the free player", sr.querySelector(".nudge-s").textContent = "This one doesn’t pay anyone. To join the new music economy, where every play pays the artist on-chain, get yourself an album player.", sr.querySelector("button").textContent = "Get a player") : Tt === "off" && (sr.querySelector(".nudge-t").textContent = pt, sr.querySelector(".nudge-s").textContent = nt(l) && l.step === "intro" ? $N : "Until then you hear the first 30 seconds of each song.", sr.querySelector("button").textContent = S[l.step] ?? "Start"));
  }
  let ut = "";
  function oe(l) {
    var pt;
    let p = t.querySelector(".ppp-move");
    if (!p) {
      const Tt = t.querySelector(".ppp-wallets");
      if (!Tt) return;
      p = document.createElement("details"), p.className = "ppp-fold ppp-move", p.append(O("summary", "⇄ Move to another player"), O("div", "", "ppp-move-body")), Tt.after(p);
    }
    p.ontoggle ?? (p.ontoggle = () => Ae(a.snapshot()));
    const m = l.slot === 0 && !!l.listening && ["ready", "fund", "over", "link"].includes(l.step);
    if (p.hidden = !m, !m) return;
    const f = p.querySelector(".ppp-move-body"), V = ot.body(p.open);
    f.contains(document.activeElement) && ((pt = document.activeElement) == null ? void 0 : pt.tagName) === "INPUT" || f.replaceChildren(...V ?? []);
  }
  function ie(l) {
    const p = O("div", "", "ppp-pick");
    l.funderMultiple && l.returnToKind === "funder" && p.append(O("p", "More than one address has sent funds. Returns go to the first. Choose another below if that is not right.", "ppp-warn")), l.returnToKind === "funder" && p.append(O("p", "If the funds came from an exchange, choose your own address instead: exchanges often cannot take a refund.", "ppp-mute"));
    const m = O("input");
    m.type = "text", m.placeholder = "SP… address to send returns to", m.autocomplete = "off", m.spellcheck = !1, m.setAttribute("aria-label", "Address to return funds to"), m.value = ut, m.oninput = () => {
      ut = m.value;
    };
    const f = re(l.returnToKind === "chosen" ? "Change address" : "Use this address", () => {
      a.setReturnAddress(m.value), ut = "";
    }, "tiny");
    return p.append(m, " ", f), l.returnToKind === "chosen" && p.append(" ", re("Back to the funder", () => a.clearReturnAddress(), "tiny")), p;
  }
  const rn = "Your plays and likes are listed under this listening address. To keep them under a wallet of your own, get Xverse or Leather (both free), connect it here, and link this listening wallet to it.";
  function on() {
    const l = O("p", rn + " ", "ppp-mute");
    return l.append(Ge("Xverse", "https://www.xverse.app/download"), " · ", Ge("Leather", "https://leather.io/install-extension")), l;
  }
  let fs = "";
  const hs = (l) => {
    const p = document.documentElement, m = l.solo && !l.main ? l.listening ? xr(l.listening) : "new" : "", f = pC() ? "1" : "", V = l.standIn && !l.mainConnected ? Be(l.standIn) : "";
    `${m}|${f}|${V}` !== fs && (fs = `${m}|${f}|${V}`, m ? p.dataset.pppSolo = m : delete p.dataset.pppSolo, V ? p.dataset.pppAs = V : delete p.dataset.pppAs, f ? p.dataset.pppWalletInstalled = f : delete p.dataset.pppWalletInstalled, window.dispatchEvent(new Event("xtrata:ppp-header")));
  };
  for (const l of [1500, 4e3, 9e3]) setTimeout(() => Ae(a.snapshot()), l);
  function rc(l, p = "") {
    const m = O("div", "", "ppp-topup"), f = oc(l);
    m.append(O("span", "Add plays from My player: ", "ppp-mute"));
    for (const V of Yl) {
      const pt = re(`+${V.toLocaleString()}`, () => void a.topUpAlbum(V), p);
      pt.disabled = f === void 0 || f < V || l.depositPending || !!l.busy, m.append(pt);
    }
    return f !== void 0 && f < Yl[0] && m.append(O("p", "My player needs plays first (switch to My player above).", "ppp-mute")), m;
  }
  const oc = (l) => {
    var f;
    const p = (f = l.likeFunds) == null ? void 0 : f.balance;
    if (p === void 0 || !l.playCost) return;
    const m = p - kn - 6000n;
    return m > 0n ? Number(m / l.playCost) : 0;
  };
  function qc(l) {
    const p = l.likeFunds;
    if (!p || !p.album || !p.low && !p.pending) return [];
    if (p.low || (Cr = !1), p.low && !Cr) return [];
    const m = O("div", "", "ppp-pick ppp-lowbox");
    if (!p.low) {
      if (!p.txid) return [];
      const V = O("p", "Top-up for liking songs is on its way. ", "ppp-warn");
      return p.txid && V.append(Ge("View", Nr(p.txid))), m.append(V), [m];
    }
    m.append(O("p", "♥ Liking songs needs a little STX", "ppp-warn ppp-lowtitle")), m.append(O("p", "Your album keeps playing as normal. Likes are signed by your main listener wallet, which is empty right now. 0.1 STX there is hundreds of likes, for all your albums.")), m.append(O("p", p.address, "ppp-addr-full"));
    const f = O("div", "", "ppp-open-row");
    if (f.append(Dr("copy-likes-address", "Copy address", () => p.address, "primary", () => Ae(a.snapshot()))), p.main && !l.solo) {
      const V = Jo - (p.balance ?? 0n);
      V > 0n && f.append(us(l, `Pay ${lo(V)} STX from my wallet`, () => void a.topUpLikes(), "primary"));
    }
    return m.append(f), m.append(O("p", "Send STX to that address from any Stacks wallet or an exchange. Likes carry on by themselves once it arrives.", "ppp-mute")), [m];
  }
  const di = (l) => {
    const p = O("div", "", "ppp-wait");
    p.dataset.since = String(l.since), p.dataset.grace = String(l.graceMs), p.setAttribute("role", "progressbar"), p.setAttribute("aria-label", "Your plays are arriving");
    const m = O("p", "", "ppp-wait-t"), f = O("div", "", "ppp-wait-track");
    return f.append(O("div", "", "ppp-wait-fill")), p.append(m, f), fi(p), p;
  };
  function fi(l) {
    const p = Number(l.dataset.since), m = Number(l.dataset.grace) || 6e4, f = Math.max(0, Date.now() - p), V = l.querySelector(".ppp-wait-fill"), pt = l.querySelector(".ppp-wait-t");
    if (f < m) {
      const Tt = Math.ceil((m - f) / 1e3);
      V.style.width = Math.max(4, Math.min(95, f / m * 100)).toFixed(0) + "%", pt.textContent = `Loading your plays · ${Tt}s`, l.classList.remove("is-long"), l.setAttribute("aria-valuenow", String(Math.round(f / m * 100)));
    } else
      V.style.width = "", pt.textContent = "Your plays are taking longer than usual to arrive. Still watching for them: keep this page open and it starts by itself.", l.classList.add("is-long"), l.removeAttribute("aria-valuenow");
  }
  let Dp = 0;
  setInterval(() => {
    const l = document.querySelectorAll(".ppp-wait");
    if (!l.length) {
      Dp = 0;
      return;
    }
    l.forEach(fi), ++Dp % 10 === 0 && Ae(a.snapshot());
  }, 1e3);
  let od = null;
  function R2(l) {
    if (l.step === "loading" && od !== null) return;
    const m = ["intro", "locked", "link", "connect", "wrong-wallet", "unsupported"].includes(l.step) || !!l.busy || l.armed || !!y.pendingCode() && !["ready", "fund", "over"].includes(l.step);
    m !== od && (od = m, m ? document.documentElement.dataset.pppFirst = "1" : delete document.documentElement.dataset.pppFirst);
  }
  function Ae(l) {
    var n0, r0, o0, s0, i0, a0, c0, l0, u0, d0, f0, h0, p0, g0, y0, m0, w0;
    if (P.sync(), Et && ["ready", "fund", "over"].includes(l.step) && !l.busy) {
      const yt = Et;
      Et = null, l.root === yt.root && l.slot !== yt.slot && a.openAlbum(yt.slot);
    }
    const p = y.inProgress(l), m = Tr(l), f = p && l.step === "fund" ? { ...l, depositPending: !0 } : m !== null ? { ...l, depositPending: !0, arrival: { since: m, graceMs: ku } } : l, V = f.error === Au;
    if (Se(), Qt(l), Rt(l), xe = He(l), Fo(l, f), R2(f), hs(f), !p && y.inProgress(l)) return;
    if (ra(f), $ == null || $.render(gm(f)), se(), G(f), ct(f), T(f), e && n && (n.hidden = !["off", "elsewhere", "loading"].includes(f.step), n.textContent = f.step === "loading" || !f.gate ? it.on ? IN : "Checking your listening wallet…" : it.on ? "Xtrata Music is unavailable here. Reload to check again." : "Paid radio is unavailable. Reload to check again."), t.hidden = f.step === "off", t.hidden) {
      be(f, !1);
      return;
    }
    const [pt, Tt] = ea(f), Mt = s(".ppp-state");
    Mt.textContent = pt, Mt.className = "ppp-state" + (Tt ? " ppp-state--" + Tt : ""), Mt.hidden = !pt;
    const he = !!f.busy || f.armed, Ze = !["elsewhere", "connect", "wrong-wallet", "not-invited", "unsupported", "off"].includes(f.step) && (he || !["intro", "loading"].includes(f.step));
    o.hidden = !Ze, o.classList.toggle("ppp-frame--rest", !he && !as);
    const Me = s(".ppp-frame-label");
    Me.hidden = !0;
    const te = uC(f) ?? ta;
    ta = te;
    const Ye = "xtrata.radio.ppp.heard.v1", Xt = (() => {
      try {
        return localStorage.getItem(Ye) === "1";
      } catch {
        return !1;
      }
    })();
    if (!Xt && f.entries.some((yt) => yt.kind === "play"))
      try {
        localStorage.setItem(Ye, "1");
      } catch {
      }
    const ze = Xt || f.slot > 0 && ((((n0 = f.likeFunds) == null ? void 0 : n0.balance) ?? 0n) > 0n || M.count() > 1), ce = nt(f), Ln = !ce && fC({ ...f, heard: ze }, te);
    s(".ppp-badge").hidden = !Ln;
    const Zt = s(".ppp-steps"), De = s(".ppp-stage");
    Zt.hidden = De.hidden = !Ln, te && Ln && (Zt.replaceChildren(...gh(f.solo).map((yt, Pt) => {
      const pe = O("li", "", Pt < te.at ? "done" : Pt === te.at ? te.blocked ? "now blocked" : "now" : "");
      return pe.append(O("span", Pt < te.at ? "✓" : String(Pt + 1), "n"), yt), Pt === te.at && pe.setAttribute("aria-current", "step"), pe;
    })), De.textContent = te.caption, De.className = "ppp-stage " + (te.at >= gh(f.solo).length ? "ppp-ok" : te.blocked ? "ppp-bad" : "ppp-cyan"));
    const Cn = s(".ppp-facts"), Rn = [];
    f.main && ((r0 = f.gate) != null && r0.here) && !f.solo && Rn.push(...Gn("Your wallet", Be(f.main), "ppp-addr-short"));
    const gs = () => {
      if (!f.listening) return;
      const yt = Dr("copy-listening", "Copy", () => f.listening || "", "tiny", () => Ae(a.snapshot()));
      Rn.push(...Gn(f.slot > 0 ? "Album wallet" : f.linked ? "My player (technical)" : "My player wallet", xr(f.listening), "ppp-addr-short", yt));
    };
    if (f.linked || gs(), f.listening && f.step !== "intro")
      if (f.linked)
        Rn.push(...Gn("Credited to", `${Be(f.linked)} · plays, likes and returns`, f.linked === f.main || f.solo ? "ppp-ok" : "ppp-warn")), gs();
      else if (f.solo) {
        f.creditedTo && Rn.push(...Gn("Credited to", `${Be(f.creditedTo)} · plays and likes`, "ppp-ok"));
        const yt = f.gift ? "to whoever it came from: the unused gift to the sender, your own top-ups to you" : f.returnTo ? `${Be(f.returnTo)} · ${f.returnToKind === "chosen" ? "chosen by you" : "sent the first funds"}` : f.funderState === "failed" ? "could not check who funded it right now" : "set when it is funded";
        Rn.push(...Gn("Returns go to", f.gift ? yt : f.returnTo && !wo(f.returnTo) ? yt.replace(xr(f.returnTo), f.returnTo) : yt, f.returnTo && !f.gift ? "ppp-addr-full" : "ppp-mute"));
      } else Rn.push(...Gn("Linked to", "not linked yet", "ppp-warn"));
    if (f.linkedListening.length && ((o0 = f.gate) != null && o0.here)) {
      const yt = f.linkedListening.map((Pt) => xr(Pt) + (Pt === f.listening ? " (this one)" : "")).join(", ");
      Rn.push(...Gn(f.linkedListening.length === 1 ? "Listening wallet linked to you" : "Listening wallets linked to you", yt, "ppp-addr-short"));
    }
    if (f.balance !== void 0 && ["fund", "ready", "over"].includes(f.step)) {
      const yt = f.step === "fund" && f.depositPending ? "ppp-mute" : f.balanceState === "ok" ? "ppp-ok" : f.balanceState === "low" ? "ppp-warn" : "ppp-bad";
      Rn.push(...Gn("Balance", `${lo(f.balance)} STX · about ${f.playsLeft.toLocaleString()} plays`, yt));
    }
    const io = f.entries.find((yt) => yt.kind === "play");
    io && Kr(), io && Rn.push(...Gn("Last paid song", `${So(io)} → ${Be(io.recipient)}`, xo[io.status] || "")), Cn.replaceChildren(...Rn), Cn.hidden = !Rn.length;
    const Vt = [], Je = [], nn = [], ir = [], ys = Vn(BigInt(((s0 = f.gate) == null ? void 0 : s0.limits.playFee) ?? "300")), Wp = `After 30 seconds of audible listening (half the length for songs under a minute), an eligible play sends ${lo(Su)} STX to the song holder, plus a ${lo(ys - Su)} STX network fee.`, Zp = !!f.busy;
    switch (f.step) {
      case "elsewhere": {
        if (Vt.push(O("p", "Pay artists as you listen.")), (i0 = f.gate) != null && i0.radioUrl) {
          const Pt = O("p");
          Pt.append(Ge("Open the pay-per-play radio →", f.gate.radioUrl)), Vt.push(Pt);
        }
        Je.push(O("p", "Pay-per-play has its own address, where nothing else on Xtrata can reach your listening wallet."));
        break;
      }
      case "connect":
        if (f.linked) {
          const Pt = [f.linked, ...f.others];
          Vt.push(O("p", Pt.length > 1 ? `This device has listening wallets for ${cs(Pt)}.` : `This device has a listening wallet for ${Be(f.linked)}.`)), Je.push(O("p", "Open it with your passkey, or connect a different Stacks wallet to set up a separate player.")), Pt.slice(0, 3).forEach((pe, fn) => nn.push(re(`Open ${Be(pe)}`, () => zo(pe), fn === 0 ? "primary" : "")));
        } else
          Vt.push(O("p", "Connect your wallet to pay artists as you listen.")), Je.push(O("p", "Every payment is recorded on-chain."));
        break;
      case "wrong-wallet":
        Vt.push(O("p", `This device's listening wallet belongs to ${Be(f.linked)}. Connect that wallet to pay artists or like songs.`, "ppp-warn")), Je.push(O("p", `You are connected as ${Be(f.main)}. Switch to the linked wallet to continue listening.`)), Je.push(O("p", "The listening wallet box is updating. Once it has, each wallet address gets its own listening wallet on this device.", "ppp-mute")), nn.push(re("Switch wallet", ln, "primary"));
        break;
      case "not-invited":
        Vt.push(O("p", "Paid radio access is unavailable for this wallet.", "ppp-mute"));
        break;
      case "unsupported":
        Vt.push(O("p", "Needs a passkey this browser cannot make. Try Chrome or Safari.", "ppp-warn"));
        break;
      case "intro":
        Vt.push(O("p", "Every play counts for the song’s owner, on-chain.")), Je.push(O("p", Wp)), Je.push(O("p", "Once your wallet is funded and music support is on, eligible plays pay automatically.", "ppp-ok")), Je.push(O("p", f.solo ? "You get a small listening wallet made from a passkey on this device: no app or Stacks wallet needed, and no key stored anywhere. Keep no more than 1 STX in it. Anything left can be sent back to whoever funded it." : "You get a small listening wallet made from a passkey on this device: nothing to install, and no key stored anywhere. Keep no more than 1 STX in it. You can return everything to your main wallet at any time.", "ppp-warn")), !f.solo && f.main && f.others.length ? (Vt.push(O("p", `This device already has a listening wallet for ${cs(f.others)}. If you meant to use that one, switch to that wallet.`, "ppp-warn")), Je.push(O("p", `Otherwise, set up a new listening wallet for ${Be(f.main)} below. Each address keeps its own plays, likes and funds, like a playlist per profile.`))) : !f.solo && f.main && Je.push(O("p", `This is the listening wallet for ${Be(f.main)}. Each wallet address you connect gets its own on this device, so plays and likes stay separate, like a playlist per profile.`, "ppp-mute")), f.solo && Je.push(O("p", "Already have a Stacks wallet? Connect it first (the Connect button at the bottom of this page) so your plays and likes count for it. No wallet? Carry on: you do not need one.", "ppp-mute"));
        const yt = y.liveGift();
        nn.push(re(yt ? "Claim my gift · no wallet needed" : f.solo ? "Start listening · no wallet needed" : f.others.length && f.main ? `Set up for ${Be(f.main)}` : "Start listening", () => void a.create(w.claiming() ? { another: !0 } : void 0), "primary")), !yt && !f.solo && f.main && f.others.length && nn.push(re("Switch wallet", ln)), !yt && f.solo && nn.push(re("I have a Stacks wallet", ln)), nn.push(re("I already have a listening wallet", () => void a.unlock(!0))), yt && nn.push(re("Not now", () => y.setAside(), "quiet"));
        break;
      case "locked":
        f.armed || (Vt.push(O("p", "Locked.", "ppp-mute")), nn.push(re("Unlock", () => void a.unlock(), "primary"))), f.standIn ? ir.push(re("Use a different listening wallet", () => void qr().then((Pt) => {
          Pt === "stacks" && ln();
        }), "quiet")) : ir.push(re("Use a different listening wallet", () => void a.unlock(!0), "quiet"));
        break;
      case "link":
        Vt.push(O("p", `Link to ${Be(f.main)} · free`)), Je.push(O("p", "Linking is a signature, not a transaction: no fee and no spending permission. Afterwards, funds can only be returned to this main wallet, and your likes and paid plays count for it.")), Je.push(O("p", "The listening wallet will show the full address. Check it is yours before confirming.", "ppp-warn")), nn.push(re(f.serverLinked ? "Confirm my wallet" : "Link to my wallet", () => void a.link(), "primary"));
        break;
      case "loading":
        Vt.push(O("p", "Checking the listening wallet balance…", "ppp-mute"));
        break;
      case "fund": {
        if (f.depositPending ? f.arrival && Vt.push(di(f.arrival)) : tc(f) ? Vt.push(O("p", "Your plays have not arrived yet. Keep this page open: they start by themselves when they land. If nothing happens in a few minutes, open your album link again.", "ppp-bad")) : (a0 = f.gift) != null && a0.player ? Vt.push(O("p", "Out of plays · add more to keep listening", "ppp-bad")) : f.entries.length ? Vt.push(O("p", "No plays left · add plays to keep counting", "ppp-bad")) : Vt.push(O("p", `Add plays · 1 STX ≈ ${Math.floor(Number(1000000n / ys)).toLocaleString()} plays`)), f.entries.length && Je.push(O("p", "Playback is paused until your top-up confirms.")), f.payingOn && !f.entries.length && Je.push(O("p", "Paying is switched on. Once funds arrive it starts with the next song you listen to for 30 seconds.", "ppp-ok")), p ? Je.push(O("p", "Your gift is on its way, so there is nothing to add. STX is only needed once these plays are used up.", "ppp-mute")) : f.depositPending ? Je.push(O("p", "Nothing to add: your plays are on their way. Add STX only once they are used up.", "ppp-mute")) : f.solo ? (Je.push(O("p", "Ask a friend, or send from an exchange or any Stacks wallet, to this address. About 1 STX is plenty. Whatever is left can be returned to whoever sent it.")), Je.push(O("p", f.listening || "", "ppp-addr-full")), f.listening && !f.depositPending && nn.push(Dr("copy-address", "Copy my address", () => f.listening || "", "primary", () => Ae(a.snapshot())))) : Je.push(O("p", "Or send STX from an exchange to the listening wallet address (Copy above).", "ppp-mute")), f.depositPending && f.depositTxid) {
          const Pt = O("p", "Funds on their way · paying starts by itself when they land. ", "ppp-warn");
          Pt.append(Ge("View", Nr(f.depositTxid))), Vt.push(Pt);
        } else f.allowance > 0n && !f.solo && !f.depositPending && nn.push(us(f, `Deposit ${lo(f.allowance)} STX from my wallet`, () => void a.deposit(), "primary"));
        break;
      }
      case "over":
        f.phrase ? (Vt.push(O("p", "Over 1 STX · back up your player to keep playing", "ppp-bad")), Vt.push(O("p", "Write down your 24 backup words and this player can hold more than 1 STX from then on. Or return the extra instead.", "ppp-mute")), nn.push(re("Back up my player · 24 words", () => void a.backup(), "primary"))) : (Vt.push(O("p", "Over 1 STX · return the excess to keep paying", "ppp-bad")), Vt.push(O("p", "This player was made before backup words existed, so it cannot hold more than 1 STX: a lost passkey would be lost money. Return the extra to your wallet.", "ppp-mute"))), f.solo && !f.returnTo && (Vt.push(O("p", f.funderState === "failed" ? "Could not check who funded this wallet. Enter an address to send the excess to." : "Enter an address to send the excess to.")), Vt.push(ie(f))), (!f.solo || f.returnTo) && nn.push(re("Return excess", () => void a.returnFunds("excess"), f.phrase ? "" : "primary"), re("Return all", () => void a.returnFunds("all")));
        break;
      case "ready":
        if (f.payingOn && f.session && f.session.playsLeft > 0 && ((c0 = f.giftStop) == null ? void 0 : c0.reason) !== "off") {
          const Pt = Math.min(f.session.playsLeft, f.playsLeft);
          Vt.push(O("p", `${Pt.toLocaleString()} plays left`, "ppp-ok")), Je.push(O("p", Wp + " The heart likes or unlikes from this wallet for 0.0003 STX.")), nn.push(re("Switch off", () => void a.switchOff()));
        } else
          Vt.push(O("p", "Switch on music support to listen.", "ppp-mute")), nn.push(re("Switch plays on", () => void a.switchOn(), "primary"));
        f.queued && Vt.push(O("p", f.queued === 1 ? "1 song waiting to be paid · sends as soon as the last transaction confirms" : `${f.queued} songs waiting to be paid · sent one at a time as each transaction confirms`, "ppp-warn")), f.balanceState === "low" && Vt.push(O("p", "Running low on plays", "ppp-warn")), f.aboveTarget && Vt.push(O("p", "More than 1 STX here · backed up ✓ This player pays from this page as you listen, so keep larger amounts in your main wallet.", "ppp-mute")), f.depositPending ? Vt.push(O("p", "Plays on their way…", "ppp-warn")) : f.allowance > 0n && f.balanceState !== "ok" && !f.solo && nn.push(us(f, `Top up ${lo(f.allowance)} STX`, () => void a.deposit()));
        break;
    }
    if (f.solo && f.listening && !f.depositPending) {
      const yt = f.step === "fund", Pt = f.step === "ready" && (f.balanceState === "low" || !!f.gift && f.giftPlays <= 20);
      yt ? nn.unshift(re("Add plays", () => me(), "primary")) : Pt ? nn.push(re("Add plays", () => me(), "primary")) : f.step === "ready" && ir.push(re("Add plays", () => me(), "quiet"));
    }
    if (f.solo && f.walletCannotSolo && Je.push(O("p", "The listening wallet box is still updating. Paid plays work; returning to another address and likes start working once it has.", "ppp-warn")), f.solo && ["fund", "ready"].includes(f.step) && ((f.balance ?? 0n) > 0n && f.slot === 0 && Je.push(ie(f)), Je.push(on()), f.slot === 0 && f.step === "ready" && f.entries.some((yt) => yt.kind === "play" && yt.status === "confirmed"))) {
      const yt = O("p", "New to Stacks? ", "ppp-mute");
      yt.append(Ge("Get Xverse or Leather", "https://www.xverse.app/download"), " (free) to keep your plays and likes under a wallet of your own."), Vt.push(yt);
    }
    if (f.walletOutdated && Je.push(O("p", "The listening wallet box is an older version, so likes go through your main wallet for now. Paid plays work as normal.", "ppp-warn")), f.stuck && (Vt.push(O("p", f.stuck === 1 ? "1 payment has not appeared on-chain after 30 minutes." : `${f.stuck} payments have not appeared on-chain after 30 minutes.`, "ppp-warn")), nn.push(re("Clear stuck payments", () => void a.clearStuck()))), ["ready", "fund"].includes(f.step) && (f.returnTo || f.gift) && (f.balance ?? 0n) > 0n && ir.push(re(f.linked ? "Return all to my wallet" : f.gift ? "Return what is left…" : `Return all to ${Be(f.returnTo)}`, () => void a.returnFunds("all"), "quiet")), f.slot > 0 && ((l0 = f.gift) != null && l0.player) && ["ready", "fund"].includes(f.step) && f.giftPlays > 20 && ir.push(rc(f, "quiet")), f.phrase && ["ready", "fund", "over"].includes(f.step) && ir.push(re(f.backedUp ? "Show my 24 backup words again" : "Back up my player · 24 words", () => void a.backup(), "quiet")), ["ready", "fund", "link", "over"].includes(f.step) && ir.push(re("Lock", () => void a.lock(), "quiet")), Ze && !he && ir.push(re(as ? "Hide listening wallet box" : "Show listening wallet box", () => {
      as = !as, Ae(a.snapshot());
    }, "quiet")), [...nn, ...ir].forEach((yt) => yt.disabled = Zp), Zp && (nn.length = 0), !ce && f.balance !== void 0 && ["fund", "ready", "over"].includes(f.step) && !(f.step === "fund" && f.depositPending && f.balance === 0n) && !((u0 = f.gift) != null && u0.player)) {
      const yt = f.balanceState === "ok" ? "ppp-ok" : f.balanceState === "low" ? "ppp-warn" : "ppp-bad", Pt = Vt.at(0);
      f.step === "ready" && Pt ? Pt.append(O("span", ` · ${xn(f.balance)} STX`, yt)) : Vt.push(O("p", `Balance ${xn(f.balance)} STX`, yt));
    }
    if (ce) {
      for (const pe of [...nn, ...ir]) {
        const fn = vN[pe.textContent ?? ""];
        fn && (pe.textContent = fn);
      }
      for (let pe = Vt.length - 1; pe >= 0; pe--) xm(Vt[pe].textContent) && Je.unshift(...Vt.splice(pe, 1));
      for (let pe = nn.length - 1; pe >= 0; pe--) xm(nn[pe].textContent) && ir.unshift(...nn.splice(pe, 1));
      const yt = f.entries.some((pe) => pe.kind === "play"), Pt = EN(f.step, { played: yt, arriving: f.depositPending });
      Pt.length && Vt.length && Pt.shift(), Vt.push(...Pt.map((pe) => O("p", pe, "ppp-mute")));
    }
    if ((d0 = f.gift) != null && d0.player && ["fund", "ready", "over", "locked", "link", "loading"].includes(f.step)) {
      const yt = O("p", "", "ppp-gift");
      yt.append(`💿 Album · ${f.gift.player.title}`), f.gift.player.subtitle && yt.append(" · ", f.gift.player.subtitle);
      const Pt = ["ready", "fund", "over"].includes(f.step) && f.balance !== void 0 ? f.giftPlays === 0 && f.depositPending ? O("span", " · plays on their way", "ppp-warn") : O("span", f.giftPlays === 0 ? " · no plays left" : ` · ${f.giftPlays.toLocaleString()} ${f.giftPlays === 1 ? "play" : "plays"} left`, f.giftPlays === 0 ? "ppp-bad" : f.giftPlays <= 20 ? "ppp-warn" : "ppp-ok") : null;
      Pt && yt.append(Pt);
      const pe = (f0 = Vt.at(0)) == null ? void 0 : f0.querySelector(":scope > span.ppp-ok, :scope > span.ppp-warn, :scope > span.ppp-bad");
      if (f.step === "ready" && pe && /STX/.test(pe.textContent ?? "") && pe.remove(), Vt.unshift(yt), f.giftPlays <= 20 && ["ready", "fund"].includes(f.step) && !f.depositPending)
        if (f.slot > 0)
          Vt.splice(1, 0, O("p", f.giftPlays === 0 ? "This album is out of plays." : "Running low on plays for this album.", "ppp-mute"), rc(f, "primary"));
        else {
          const fn = O("p", f.giftPlays === 0 ? "Your gift plays are all used. " : "Running low. ", "ppp-mute");
          fn.append("To keep going, send STX to your listening address (shown below) from any Stacks wallet or an exchange. "), fn.append(Ge("Xverse", "https://www.xverse.app/download"), " and ", Ge("Leather", "https://leather.io/install-extension"), " are free and make it one tap."), Vt.splice(1, 0, fn);
        }
    }
    if (f.gift && !f.linked && ["fund", "ready", "over"].includes(f.step) && f.returnPlan.state === "ready") {
      const yt = f.returnPlan, Pt = O("div", "", "ppp-pick");
      Pt.append(O("p", yt.steps.length > 1 ? "This goes back in parts, each to whoever it came from:" : "This goes back to whoever it came from:", "ppp-cyan"));
      const pe = O("ul", "", "ppp-gift-list");
      yt.steps.forEach((fn, ac) => {
        const Ss = fn.kind === "gift" ? "the unused gift" : fn.kind === "deposit" ? "what was added to it" : "the rest", vr = O("li");
        vr.append(O("span", `${ac + 1}. ${lo(BigInt(fn.send))} STX · ${Ss}`, "t"), O("span", fn.to ? ` → ${Be(fn.to)}` : " → choose an address below", fn.to ? "ppp-mute" : "ppp-warn")), pe.append(vr);
      }), Pt.append(pe), yt.kept && Pt.append(O("p", "A very small part is not worth its network fee, so it stays in the wallet or travels with the last part.", "ppp-mute")), yt.steps.some((fn) => !fn.to) && Pt.append(ie(f)), Pt.append(re(yt.steps.length > 1 ? `Confirm part 1 of ${yt.steps.length}` : "Confirm and return", () => void a.returnFunds("all"), "primary")), Vt.push(Pt);
    }
    const ms = z2(f), Go = j ? ms : null, sa = qt(f, !!Go), W2 = sa === "gift" || sa === "arriving" || sa === "new", ad = Go ? null : w.lines(l), cd = ad && !w.claiming() ? ad : [...ad ?? [], ...y.banner(l, { bare: !!Go || sa === "gift" || sa === "arriving" })], Zc = bo && (y.pendingCode() || ["intro", "locked", "unsupported"].includes(f.step)) ? nc(bo, y.pendingCode()) : [];
    Go || (Vt.unshift(...cd), Vt.push(...qc(f)), Vt.unshift(...Zc)), f.solo && f.creditedTo && f.listening && !["intro", "off", "elsewhere", "loading"].includes(f.step) && Vt.unshift(O("p", `This is ${Be(f.creditedTo)}'s listening wallet. Plays and likes count for ${Be(f.creditedTo)}. Connect its Stacks wallet (the button at the bottom of this page) to see its likes here too.`, "ppp-ok")), s(".ppp-key").replaceChildren(...Vt);
    const ld = document.querySelector(".ppp-switch");
    if (ld) {
      const yt = M.latest(), Pt = f.slot > 0, pe = ["fund", "ready", "over"].includes(f.step) && (Pt || !!yt);
      if (ld.hidden = !pe, pe) {
        const fn = (vr, Qc, tl, pd) => {
          const la = re("", pd, "ppp-tab");
          return la.setAttribute("aria-pressed", String(tl)), la.append(O("span", vr, "tt"), O("span", Qc === void 0 ? "…" : `${Oe(Qc).toLocaleString()} plays`, "ts")), la.disabled = !!f.busy, la;
        }, ac = Pt ? ((p0 = (h0 = f.gift) == null ? void 0 : h0.player) == null ? void 0 : p0.title) ?? "Album" : yt.title, Ss = re("View all albums" + (M.count() > 1 ? ` (${M.count()})` : ""), () => {
          if (Wc()) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-browse", { detail: { tab: "albums" } }));
            return;
          }
          const vr = document.querySelector(".ppp-shelf");
          vr && (vr.hidden = !1, vr.open = !vr.open, Ss.setAttribute("aria-expanded", String(vr.open)), vr.open && requestAnimationFrame(() => vr.scrollIntoView({ block: "nearest", behavior: "smooth" })));
        }, "ppp-all-albums");
        Ss.setAttribute("aria-expanded", String(!!((g0 = document.querySelector(".ppp-shelf")) != null && g0.open))), ld.replaceChildren(
          fn("🎧 My player", Pt ? (y0 = f.likeFunds) == null ? void 0 : y0.balance : f.balance, !Pt, () => {
            Pt && a.openAlbum(0);
          }),
          fn("💿 " + ac, Pt ? f.balance : void 0, Pt, () => {
            !Pt && yt && a.openAlbum(yt.slot);
          }),
          Ss
        );
      }
    }
    const ws = M.render(f), ia = document.querySelector(".ppp-shelf"), aa = Wc() ? document.getElementById("shelfBox") : null;
    if (aa)
      M.count() > 6 ? aa.dataset.many = "1" : delete aa.dataset.many, ws ? aa.firstChild !== ws && aa.replaceChildren(ws) : aa.replaceChildren(), ia && (ia.hidden = !0), F(!!ws);
    else if (ia) {
      ia.hidden = !ws;
      const yt = ia.querySelector("summary");
      yt && (yt.textContent = M.count() > 0 ? `♪ My albums (${M.count()})` : "♪ My albums");
      const Pt = ia.querySelector(".ppp-shelf-body");
      ws && Pt && !Pt.contains(ws) && Pt.replaceChildren(ws);
    }
    const ic = y.renderFold(l);
    if (s(".ppp-gifts").hidden = !ic, ic && !s(".ppp-gift-body").contains(ic) && s(".ppp-gift-body").replaceChildren(ic), ic && li) {
      li = !1;
      const yt = s(".ppp-gifts");
      yt.open = !0, requestAnimationFrame(() => yt.scrollIntoView({ block: "center", behavior: "smooth" }));
    }
    const bs = document.querySelector("#ppp .ppp-featured"), Jc = Wc() ? document.getElementById("rackBox") : null, hi = f.step === "ready" ? q.render() : null;
    Jc ? (hi ? Jc.firstChild !== hi && Jc.replaceChildren(hi) : Jc.replaceChildren(), bs && (bs.hidden = !0, bs.firstChild && bs.replaceChildren())) : bs && (bs.hidden = !hi, hi && bs.firstChild !== hi && bs.replaceChildren(hi));
    const ud = document.querySelector("#ppp .ppp-release-in-slot");
    if (ud) {
      const yt = ["off", "elsewhere", "unsupported"].includes(f.step) ? [] : P.banner();
      ud.hidden = !yt.length, ud.replaceChildren(...yt);
    }
    const ca = document.querySelector("#ppp .ppp-release");
    if (ca) {
      const yt = ["off", "elsewhere", "unsupported"].includes(f.step) ? null : P.fold();
      if (ca.hidden = !yt, yt) {
        const Pt = document.activeElement instanceof HTMLElement && ca.contains(document.activeElement) ? document.activeElement : null, pe = ((m0 = ca.querySelector(".ppp-release-songs")) == null ? void 0 : m0.scrollTop) ?? 0;
        (w0 = ca.querySelector(".ppp-release-body")) == null || w0.replaceChildren(...yt);
        const fn = ca.querySelector(".ppp-release-songs");
        fn && pe && (fn.scrollTop = pe), Pt && Pt.isConnected && document.activeElement !== Pt && Pt.focus({ preventScroll: !0 });
      }
    }
    Y2(f);
    const dd = document.querySelector("#ppp .ppp-yours");
    if (dd) {
      const yt = f.solo && !!f.listening && f.slot === 0 && ["fund", "ready"].includes(f.step);
      dd.hidden = !yt;
      const Pt = dd.querySelector(".ppp-yours-body");
      if (yt && Pt && Pt.getAttribute("data-for") !== f.listening) {
        Pt.setAttribute("data-for", f.listening);
        const pe = (pd, ...la) => {
          const b0 = O("details", "", "ppp-yours-item");
          return b0.append(O("summary", pd), ...la), b0;
        }, fn = O("p", "Your player is a real account on Stacks, the network built on Bitcoin that Xtrata runs on. Right now it is known by a long code. A ");
        fn.append(O("b", ".btc name"), " (for example yourname.btc) is a name you own on that network. Give your player one and your plays, likes and station show under that name everywhere on Xtrata.");
        const ac = O("p", "Names are registered at BNS One. You need a little STX and a Stacks wallet to buy one; then send the name to your player using the code below.", "ppp-mute"), Ss = O("p");
        Ss.append(Ge("Find a name at BNS One →", "https://bns.one"));
        const vr = O("p", "Already have a Stacks wallet with a name (Xverse or Leather)? Connect it (the button at the bottom of this page) and link this player to it. The player stays on this device and keeps its plays; everything it does is then credited to your name, like a second device on one account."), Qc = O("p", "Know someone who loves music? When there is a giveaway on, send them the page and they can claim a free player of their own."), tl = O("p");
        tl.append(Ge("See the giveaway →", "https://xtrata.xyz/giveaway")), Pt.replaceChildren(
          pe("Give your player a name", fn, ac, O("p", f.listening, "ppp-addr-full"), Dr("copy-yours-address", "Copy my player’s code", () => a.snapshot().listening || "", "tiny", () => Ae(a.snapshot())), Ss),
          pe("Link it to a wallet you already have", vr),
          pe("Bring a friend in", Qc, tl)
        );
      }
    }
    s(".ppp-body").replaceChildren(...Je), s(".ppp-actions").replaceChildren(...nn), s(".ppp-actions2").replaceChildren(...ir);
    const fd = f.busy || f.message || "", Jp = s(".ppp-msg"), hd = fd && Vt.some((yt) => (yt.textContent ?? "").startsWith(fd.replace(/[.✓\s]+$/, ""))) ? "" : fd, Qp = !hd && !f.error ? f.notice : V && !hd ? f.error : "";
    Jp.textContent = hd || Qp, Jp.classList.toggle("is-warn", !!Qp), s(".ppp-err").textContent = V ? "" : f.error;
    const Z2 = f.entries.filter((yt) => yt.kind === "play");
    s(".ppp-recent").hidden = !f.entries.length, s(".ppp-recent-list").replaceChildren(...Z2.slice(0, 5).map((yt) => {
      const Pt = O("li"), pe = yt.status === "confirmed" ? "ok" : yt.status === "failed" ? "bad" : "warn";
      return Pt.append(O("span", "", "d " + pe), O("span", So(yt), "t"), O("span", Ji(yt.created), "ppp-mute")), yt.txid && Pt.append(Ge("tx", Nr(yt.txid))), Pt;
    })), K2(f), s(".ppp-wallets").hidden = !(Cn.childElementCount || ir.length), oe(f), s(".ppp-more").hidden = !Je.length;
    const t0 = s(".ppp-history");
    t0.hidden = !f.entries.length, f.entries.length && Kr(), t0.replaceChildren(O("summary", `All activity (${f.entries.length})`), ...f.entries.slice(0, 20).map((yt) => {
      const Pt = O("div", "", "ppp-row"), pe = yt.kind === "play" ? [O("span", So(yt), "ppp-song"), O("span", ` · ${lo(BigInt(yt.amount))} STX to ${Be(yt.recipient)}`, "ppp-mute")] : yt.kind === "like" ? [O("span", `${yt.liked ? "♥ Liked" : "Unliked"} ${So(yt)}`, "ppp-song"), O("span", ` · for ${f.linked ? Be(f.linked) : "this listening wallet"}`, "ppp-mute")] : [O("span", `Returned ${lo(BigInt(yt.amount))} STX`, "ppp-song"), O("span", ` to ${Be(yt.recipient)}`, "ppp-mute")];
      return Pt.append(
        O("span", Yr[yt.status] || yt.status, "ppp-status " + (xo[yt.status] || "")),
        ...pe,
        O("span", ` · ${new Date(yt.created).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} `, "ppp-mute")
      ), yt.txid && Pt.append(Ge("tx ↗", Nr(yt.txid))), Pt;
    })), K == null || K.render(Go ? sd(f, Go, [...Zc, ...cd]) : null), be(f, !!Go, W2 ? [...Zc, ...cd] : Zc, sa), X2(f, !!Go || !!(at != null && at.showing())), q2(f, Go), ue.isOpen() && ue.refresh(), Vp();
    const e0 = (ms == null ? void 0 : ms.mode) === "open" ? null : de(f);
    D == null || D.render((ms == null ? void 0 : ms.mode) === "open" ? sd(f, ms, []) : e0 ? { ...sd(f, { mode: "open", player: e0 }, []), plays: f.balance === void 0 ? null : f.playsLeft } : null);
  }
  function Wc() {
    const l = document.documentElement;
    return l.hasAttribute("data-skin") && !l.hasAttribute("data-view") && !!document.getElementById("shelfBox");
  }
  function z2(l) {
    var f;
    if (["off", "elsewhere", "not-invited"].includes(l.step)) return null;
    if (l.slot > 0 && ((f = l.gift) != null && f.player) && ["fund", "ready", "over", "link", "loading"].includes(l.step))
      return l.root && ft({ root: l.root, slot: l.slot, player: l.gift.player }), { mode: "open", player: l.gift.player };
    const p = y.incomingAlbum();
    if (p) return { mode: "arrive", player: p.player, from: p.from, offered: p.plays };
    const m = W();
    return m && (l.step === "locked" || Et && l.step === "loading") ? { mode: "locked", player: m.player } : null;
  }
  const V2 = (l, p, m, f, V) => `/awards/${l.id}#${new URLSearchParams({ n: String(p), a: m, ...V ? { b: V } : {}, p: String(f), s: Am(_y, p, m) })}`;
  function G2(l) {
    const p = l.award;
    return !p || !["ready", "fund", "over", "link"].includes(l.step) ? null : p.claimTx ? rt ? "making" : null : p.state === "claimed" ? rt && p.inscription !== void 0 ? "yours" : null : p.state !== "ready" || L || l.step === "link" && Ot !== "have" ? null : Ot === "making" || Ot === "yours" ? "ready" : Ot;
  }
  function X2(l, p) {
    if (!Q) return;
    const m = l.award, f = m != null && m.cls && Tl(m.cls) ? $i(m.cls) : null, V = l.slot === 0 ? l.listening : l.root, pt = p || !m || !f || !V || m.number === void 0 ? null : G2(l);
    if (!pt || !m || !f || !V) {
      Q.render(null, p);
      return;
    }
    pt === "have" && l.linked && !B && (B = !0, a.awardRefresh());
    const Tt = typeof m.name == "string" && m.name ? m.name : null, Mt = [];
    l.error && Mt.push(O("p", l.error, "ppp-warn"));
    const he = (Ze) => {
      Ot = Ze, Ze === "name" && (rt = !0), Ae(a.snapshot());
    };
    Q.render({
      screen: pt,
      tier: f,
      number: m.number,
      need: m.need ?? 0,
      player: V,
      name: m.name,
      inscription: m.inscription,
      art: pt === "yours" && m.inscription !== void 0 ? `/i/${m.inscription}` : V2(f, m.number, V, m.need ?? 0, Tt),
      claimLink: m.claimTx ? Nr(m.claimTx) : void 0,
      status: Mt,
      asking: !!l.busy || l.armed,
      busy: !!l.busy,
      main: l.main ? Be(l.main) : null,
      canLink: l.step === "link",
      linked: !!l.linked,
      copyAddress: () => Dr("award-player-address", "Copy my player’s address", () => V, "tiny", () => Ae(a.snapshot())),
      go: he,
      claim: (Ze) => {
        rt = !0, a.claimAward(Ze);
      },
      refresh: () => void a.awardRefresh(),
      connect: () => {
        var Ze;
        return (Ze = document.getElementById("radio-wallet-connect")) == null ? void 0 : Ze.click();
      },
      link: () => void a.link(),
      later: () => {
        L = !0;
        try {
          localStorage.setItem(Yt, String(Date.now()));
        } catch {
        }
        Ae(a.snapshot());
      },
      done: () => {
        rt = !1, Ot = "ready", Ae(a.snapshot());
      }
    }, p);
  }
  function K2(l) {
    const p = document.querySelector("#ppp .ppp-paid");
    if (!p) return;
    const m = document.documentElement, f = l.entries.filter((Mt) => Mt.kind === "play" && !["failed", "cancelled"].includes(Mt.status)), V = m.hasAttribute("data-skin") && !m.hasAttribute("data-view") && f.length > 0;
    if (Qi = V, p.hidden = !V, !V) {
      p.replaceChildren();
      return;
    }
    Kr();
    const pt = O("ol");
    for (const Mt of f.slice(0, Xr ? is : Fn)) {
      const { title: he, artist: Ze } = Ro(Mt.song, Mt), Me = he || `Song #${Mt.song}`, te = O("li", "", "ppp-paid__row"), Ye = O("span", "", "ppp-paid__art"), Xt = uo(String(Mt.song));
      if (Xt) {
        const ce = document.createElement("img");
        ce.src = Xt, ce.alt = "", ce.decoding = "async", Ye.append(ce);
      } else
        Ye.textContent = "♪", Ye.setAttribute("aria-hidden", "true");
      const ze = O("span", "", "ppp-paid__t");
      if (ze.append(O("b", Me), O("span", [Ze, ec(Mt.created)].filter(Boolean).join(" · "))), te.append(Ye, ze), Mt.status === "confirmed" && Mt.txid) {
        const ce = Ge("Receipt", Nr(Mt.txid));
        ce.className = "ppp-paid__r", ce.setAttribute("aria-label", `Receipt for ${Me}`), te.append(ce);
      } else te.append(O("span", Mt.status === "unknown" ? "Checking…" : "Paying…", "ppp-paid__r ppp-mute"));
      pt.append(te);
    }
    const Tt = [O("h4", "Who you have paid"), pt];
    if (f.length > Fn) {
      const Mt = re(Xr ? "Show fewer" : `Show more (${Math.min(f.length, is) - Fn})`, () => {
        Xr = !Xr, Ae(a.snapshot());
      }, "ppp-paid__more");
      Tt.push(Mt);
    }
    Tt.push(O("p", "Every play pays the artist, and anyone can check it.", "ppp-paid__note")), p.replaceChildren(...Tt);
  }
  let Fp = !1;
  function Y2(l) {
    var Ye;
    const p = document.querySelector("#ppp .ppp-award");
    if (!p) return;
    const m = l.award, f = l.slot === 0 ? l.listening : l.root, V = m != null && m.cls && Tl(m.cls) ? $i(m.cls) : null, pt = !!m && !!V && !!f && ["ready", "fund", "over"].includes(l.step) && !(m.state === "unavailable" && m.number === void 0);
    if (p.hidden = !pt, !pt || !m || !V || !f) {
      p.replaceChildren();
      return;
    }
    const Tt = JSON.stringify([m, f, !!l.busy]);
    if (p.getAttribute("data-sig") === Tt) return;
    p.setAttribute("data-sig", Tt);
    const Mt = (Xt) => {
      const ze = O("p", "", "ppp-award__h");
      return ze.append(O("b", `${V.mark} Music Hero award`), O("span", Xt)), ze;
    }, he = `No. ${String(m.number ?? 0).padStart(4, "0")}`, Ze = (Xt) => {
      const ze = O("div", "", "ppp-award__art"), ce = document.createElement("iframe");
      return ce.src = Xt, ce.title = `${V.name} record`, ce.setAttribute("sandbox", "allow-scripts"), ce.setAttribute("loading", "lazy"), ze.append(ce), ze;
    }, Me = [];
    let te = null;
    if (m.state === "claimed") {
      te = O("details", "", "ppp-award__fold"), te.open = Fp, te.ontoggle = () => {
        Fp = te.open;
      };
      const Xt = O("summary");
      if (Xt.append(Mt(`${V.name} record · ${he}`)), te.append(Xt), m.inscription !== void 0 && Me.push(Ze(`/i/${m.inscription}`)), Me.push(O("p", m.holds === !1 ? "You sent this record to another wallet, so your player has gone back to plain. Whoever holds it keeps a record that still names you." : m.holds === null || m.holds === void 0 ? `Yours: Xtrata inscription #${m.inscription}.` : `Yours for good: Xtrata inscription #${m.inscription}. It gives your player its ${V.name} colours.`, m.holds === !1 ? "ppp-mute" : "ppp-ok")), m.inscription !== void 0) {
        const ze = O("p");
        ze.append(Ge("Open it full screen ↗", `/i/${m.inscription}`)), Me.push(ze);
      }
      if (m.sendTx) {
        const ze = O("p", "Your record is on its way to its new address. About a minute. ", "ppp-cyan");
        ze.append(Ge("View", Nr(m.sendTx))), Me.push(ze);
      } else if (m.holds === !0 && m.inscription !== void 0) {
        const ze = O("details", "", "ppp-award__send"), ce = document.createElement("input");
        ce.type = "text", ce.placeholder = "SP… address to send it to", ce.autocomplete = "off", ce.spellcheck = !1, ce.setAttribute("aria-label", "Address to send your record to");
        const Ln = re("Send my record…", () => void a.sendAward(ce.value), "");
        Ln.disabled = !!l.busy, ze.append(
          O("summary", "Send this record to someone"),
          O("p", "It is yours to give or sell. Whoever holds it keeps a record that still names you, and your player goes back to plain without it. This cannot be undone.", "ppp-mute"),
          ce,
          Ln
        ), Me.push(ze);
      }
    } else if (m.claimTx) {
      Me.push(Mt(`${V.name} record · ${he}`));
      const Xt = O("p", "Your record is being made: written to Xtrata with your plaque on it. About a minute. ", "ppp-cyan");
      Xt.append(Ge("View", Nr(m.claimTx))), Me.push(Xt);
    } else if (m.state === "ready") {
      Me.push(Mt(`${V.name} record · ${he}`));
      const Xt = typeof m.name == "string" && m.name ? m.name : null, ze = new URLSearchParams({ n: String(m.number), a: f, ...Xt ? { b: Xt } : {}, p: String(m.need), s: Am(_y, m.number, f) });
      Me.push(Ze(`/awards/${V.id}#${ze}`)), Me.push(O("p", `Your ${V.name} record is ready. You have paid artists for ${(Ye = m.need) == null ? void 0 : Ye.toLocaleString()} plays: that makes you an Xtrata Music Hero.`));
      const ce = O("div", "", "ppp-award__row");
      Xt ? (Me.push(O("p", `Its plaque will carry ${Xt} beside your player’s address. What is on it cannot be changed afterwards.`, "ppp-mute")), ce.append(re("Claim my record", () => {
        rt = !0, a.claimAward("auto");
      }, "primary"), re("Use my address only", () => {
        rt = !0, a.claimAward("none");
      }, "quiet"))) : m.name === null ? (Me.push(O("p", "Its plaque will carry your player’s address. Want a .btc name on it? Link a wallet that has one (see “Make it yours” below), then check again. What is on it cannot be changed afterwards.", "ppp-mute")), ce.append(re("Claim my record", () => {
        rt = !0, a.claimAward("none");
      }, "primary"), re("Check for a name again", () => void a.awardRefresh(), "quiet"))) : (Me.push(O("p", "Could not check for a .btc name just now. Check again, or claim with your player’s address alone.", "ppp-warn")), ce.append(re("Check for a name again", () => void a.awardRefresh(), "primary"), re("Claim with my address only", () => void a.claimAward("none"), "quiet"))), ce.querySelectorAll("button").forEach((Ln) => {
        Ln.disabled = !!l.busy;
      }), Me.push(ce, O("p", "Free to claim: your player pays only a tiny network fee.", "ppp-mute"));
    } else if (m.state === "earning" && m.have !== void 0 && m.need) {
      Me.push(Mt(`${m.have.toLocaleString()} of ${m.need.toLocaleString()} paid plays`));
      const Xt = O("div", "", "ppp-award__bar"), ze = document.createElement("i");
      ze.style.width = `${Math.min(100, Math.round(m.have / m.need * 100))}%`, Xt.append(ze);
      const ce = m.need - m.have;
      Me.push(Xt, O("p", `${ce.toLocaleString()} more ${ce === 1 ? "play" : "plays"} and your ${V.name} record is yours to claim.`, "ppp-mute"));
    } else
      Me.push(Mt(`${V.name} record · ${he}`)), Me.push(O("p", m.state === "paused" ? "Claiming is paused for a moment. Your record is safe: try again later." : m.state === "class-full" || m.state === "not-open" ? "Claiming is not open for this record right now." : "Can’t check your award right now. Your plays still count: this updates by itself.", "ppp-mute"));
    te ? (te.append(...Me), p.replaceChildren(te)) : p.replaceChildren(...Me);
  }
  function q2(l, p) {
    var Mt;
    const m = document.querySelector(".ppp-skin");
    if (!m) return;
    if (!p && (Q != null && Q.showing()) && ((Mt = l.award) != null && Mt.cls) && Tl(l.award.cls) && (l.busy || l.armed)) {
      const he = $i(l.award.cls), Ze = O("span", "", "ppp-skin__t");
      Ze.append(O("b", `${he.name} record · No. ${String(l.award.number ?? 0).padStart(4, "0")}`), O("span", "Xtrata Music Hero")), m.hidden = !1, m.replaceChildren(O("span", he.mark, "ppp-skin__art ppp-skin__art--none"), Ze);
      return;
    }
    const f = !!p && (!!l.busy || l.armed);
    if (m.hidden = !f, !f || !p) {
      m.replaceChildren();
      return;
    }
    const V = ba(p.player.cover), pt = V ? O("img", "", "ppp-skin__art") : O("span", "♪", "ppp-skin__art ppp-skin__art--none");
    V && (pt.src = V, pt.alt = "");
    const Tt = O("span", "", "ppp-skin__t");
    Tt.append(O("b", p.player.title), O("span", p.mode === "arrive" && p.from ? `A gift from ${p.from}` : p.player.subtitle || "Your album")), m.replaceChildren(pt, Tt);
  }
  function sd(l, p, m) {
    var he, Ze, Me, te, Ye;
    const f = !!l.busy || l.armed, V = [...m];
    l.depositPending && l.arrival && V.push(di(l.arrival)), l.error ? V.push(O("p", l.error, l.error === Au ? "ppp-warn" : "ppp-bad")) : l.message && !f ? V.push(O("p", l.message, "ppp-cyan")) : l.notice && V.push(O("p", l.notice, "ppp-warn")), p.mode === "open" && Cr && ((he = l.likeFunds) != null && he.album) && l.likeFunds.low && !l.likeFunds.pending && V.push(O("p", "Likes are paused: My player needs a few plays to sign them.", "ppp-warn"));
    let pt = "Kept on this device with Face ID or your passkey. No app or account needed.", Tt = null, Mt = null;
    if (p.mode === "locked")
      Tt = { label: "Continue listening", run: () => {
        Et = W(), a.unlock();
      } }, Mt = { label: "Use a different passkey", run: () => {
        Et = null, a.unlock(!0);
      } };
    else if (p.mode === "arrive")
      if (l.step === "intro" && Dl(ae) && ae.album === p.player.id) {
        const Xt = window.XtrataRadio, ze = $r(p.player)[0], ce = ae.phase === "playing";
        Tt = { label: ce && !!((Me = (Ze = Xt == null ? void 0 : Xt.getState) == null ? void 0 : Ze.call(Xt)) != null && Me.playing) ? "Pause" : ce ? "Carry on" : "Play the first song", run: () => {
          var Zt, De;
          ce ? (Zt = Xt == null ? void 0 : Xt.playPause) == null || Zt.call(Xt) : ze && ((De = Xt == null ? void 0 : Xt.playToken) == null || De.call(Xt, ze.id));
        } }, Mt = { label: "Make my player and hear it all", run: () => void a.create() }, pt = "The first song is free. Nothing to set up yet.";
      } else if (l.step === "intro") {
        const Xt = ae.phase === "done" && ae.album === p.player.id;
        Xt && !V.length && V.push(O("p", "That was the first song. Make your player to hear the rest: one tap with Face ID or your fingerprint.", "ppp-cyan")), Tt = { label: Xt ? "Keep listening" : "Open album", run: () => void a.create() }, Mt = { label: "I've used Xtrata Music here before", run: () => void a.unlock(!0) };
      } else l.step === "locked" ? (Tt = { label: "Open album", run: () => void a.unlock() }, Mt = { label: "Use a different passkey", run: () => void a.unlock(!0) }) : l.step === "unsupported" ? V.push(O("p", "This browser cannot keep albums. Open the link in Safari or Chrome.", "ppp-warn")) : V.length || V.push(O("p", "Opening your album…", "ppp-cyan"));
    return {
      mode: p.mode,
      player: p.player,
      from: p.from,
      offered: p.offered,
      // A newcomer opening a gifted album: where they are, as three lights. Not for someone who already has a player.
      step: p.mode === "arrive" && l.step === "intro" ? 1 : void 0,
      plays: p.mode === "open" ? l.balance === void 0 ? null : l.giftPlays : void 0,
      playsComing: l.depositPending,
      status: V,
      primary: Tt,
      secondary: Mt,
      hint: Tt ? pt : void 0,
      asking: f,
      busy: !!l.busy,
      myPlays: oc(l),
      topUps: Yl,
      canMake: !!((Ye = (te = l.gate) == null ? void 0 : te.gifts) != null && Ye.admin)
    };
  }
  const ps = document.getElementById("findBox"), jp = document.getElementById("findBody"), sc = ps && jp ? zN(jp, {
    load: () => fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((l) => l.ok ? l.json() : Promise.reject(new Error("catalogue unavailable"))).then((l) => DN(l == null ? void 0 : l.tracks, (p, m) => ({ title: Gy(p, ui(m.title) ? "" : m.title), artist: zy(p, m.artist || "") }))),
    play: (l) => {
      var p, m;
      (m = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || m.call(p, l);
    },
    current: () => {
      var p, m, f, V;
      const l = Number((V = (f = (m = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : m.call(p)) == null ? void 0 : f.nowPlaying) == null ? void 0 : V.tokenId);
      return Number.isSafeInteger(l) ? l : null;
    },
    locked: () => {
      var l;
      return !!((l = a.snapshot().albumLock) != null && l.locked);
    },
    explicit: (l) => {
      var p, m;
      return !!((m = (p = window.XtrataRadio) == null ? void 0 : p.isExplicit) != null && m.call(p, l));
    },
    liked: (l) => zp().has(l),
    grid: document.documentElement.hasAttribute("data-skin"),
    // the new look lists artist names three across
    // ...and draws them in their own section of Browse, under the listener's albums
    artistsMount: document.documentElement.hasAttribute("data-skin") && document.getElementById("artistBox") || void 0,
    leaveAlbum: () => E(0)
  }) : null;
  ps == null || ps.addEventListener("toggle", () => {
    ps.open && (sc == null || sc.load());
  });
  let Rp = "";
  const zp = () => {
    var p, m, f;
    const l = (f = (m = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : m.call(p)) == null ? void 0 : f.likes;
    return new Set(Array.isArray(l) ? l.map((V) => Number(V == null ? void 0 : V.tokenId)).filter(Number.isSafeInteger) : []);
  }, Vp = () => {
    var p, m, f, V, pt;
    if (!sc || !(ps != null && ps.open)) return;
    const l = `${!!((p = a.snapshot().albumLock) != null && p.locked)}|${((pt = (V = (f = (m = window.XtrataRadio) == null ? void 0 : m.getState) == null ? void 0 : f.call(m)) == null ? void 0 : V.nowPlaying) == null ? void 0 : pt.tokenId) ?? ""}|${[...zp()].sort((Tt, Mt) => Tt - Mt).join(",")}`;
    l !== Rp && (Rp = l, sc.refresh());
  }, id = /* @__PURE__ */ new Map();
  let Gp = !1, Xp = "";
  const Kp = () => {
    const l = window.XtrataRadio;
    return l != null && l.subscribe ? (l.subscribe((p) => {
      const m = p == null ? void 0 : p.nowPlaying;
      m && Number.isSafeInteger(Number(m.tokenId)) && id.set(Number(m.tokenId), { title: m.title || void 0, artist: m.artist || void 0 });
      const f = `${(m == null ? void 0 : m.tokenId) ?? ""}|${!!(p != null && p.playing)}`;
      if (f !== Xp && (Xp = f, q.render(), se()), Vp(), Lt) {
        const V = `${(m == null ? void 0 : m.tokenId) ?? ""}|${!!(p != null && p.playing)}`;
        V !== X && (X = V, Ae(a.snapshot()));
      }
      if (Dl(ae)) {
        const V = !!(p != null && p.playing);
        Re({ kind: "now", track: m && m.tokenId != null ? String(m.tokenId) : null, playing: V, at: Date.now() }), V !== Gp && (Gp = V, Ae(a.snapshot()));
      }
    }), !0) : !1;
  };
  if (!Kp()) {
    const l = setInterval(() => {
      Kp() && clearInterval(l);
    }, 500);
    setTimeout(() => clearInterval(l), 6e4);
  }
  window.addEventListener("xtrata:radio-listened", (l) => {
    const p = l.detail;
    if (Dl(ae) && Re({ kind: "listened", at: Date.now() }), p && Number.isSafeInteger(p.song) && typeof p.id == "string" && /^[0-9a-f]{32}$/.test(p.id)) {
      Kr();
      const m = Ro(p.song, id.get(p.song));
      a.onListened({ song: p.song, id: p.id, title: m.title || void 0, artist: m.artist || void 0 });
    }
  }), window.addEventListener("xtrata:wallet-changed", () => void a.refresh()), document.addEventListener("visibilitychange", () => {
    document.hidden || a.refresh();
  }), setInterval(() => {
    !document.hidden && (e || a.snapshot().step !== "off") && a.refresh();
  }, 15e3), a.refresh();
}
const e7 = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0ibTcgNyAxMCAxME0xNyA3IDcgMTciIHN0cm9rZT0iIzI0MjYyOSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==", n7 = () => {
  const t = !!window.chrome, e = window.navigator, n = e.vendor, r = typeof window.opr < "u", s = e.userAgent.includes("Edge"), o = /CriOS/.exec(e.userAgent), i = e.userAgent.includes("Mobile");
  return o ? !1 : t !== null && typeof t < "u" && n === "Google Inc." && r === !1 && s === !1 && i === !1;
}, r7 = () => n7() ? "Chrome" : window.navigator.userAgent.includes("Firefox") ? "Firefox" : null, o7 = () => window.navigator.userAgent.includes("Mobile") ? window.navigator.userAgent.includes("iPhone") ? "IOS" : "Android" : null, s7 = '*,:after,:before{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;border:0 solid #e5e7eb;box-sizing:border-box}::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;}/*! tailwindcss v3.4.14 | MIT License | https://tailwindcss.com*/:after,:before{--tw-content:""}:host,html{-webkit-text-size-adjust:100%;font-feature-settings:normal;-webkit-tap-highlight-color:transparent;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-variation-settings:normal;line-height:1.5;-moz-tab-size:4;tab-size:4}body{line-height:inherit;margin:0}hr{border-top-width:1px;color:inherit;height:0}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-feature-settings:normal;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-size:1em;font-variation-settings:normal}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{border-collapse:collapse;border-color:inherit;text-indent:0}button,input,optgroup,select,textarea{font-feature-settings:inherit;color:inherit;font-family:inherit;font-size:100%;font-variation-settings:inherit;font-weight:inherit;letter-spacing:inherit;line-height:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dd,dl,fieldset,figure,h1,h2,h3,h4,h5,h6,hr,p,pre{margin:0}fieldset,legend{padding:0}menu,ol,ul{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{color:#9ca3af;opacity:1}[role=button],button{cursor:pointer}:disabled{cursor:default}audio,canvas,embed,iframe,img,object,svg,video{display:block;vertical-align:middle}img,video{height:auto;max-width:100%}[hidden]:where(:not([hidden=until-found])){display:none}:host{all:initial}.modal-container{color:#74777d;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol}.modal-body{-ms-overflow-style:none;scrollbar-width:none}.modal-body::-webkit-scrollbar{display:none}.sr-only{clip:rect(0,0,0,0);border-width:0;height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.static{position:static}.fixed{position:fixed}.inset-0{inset:0}.z-\\[8999\\]{z-index:8999}.z-\\[9000\\]{z-index:9000}.mx-auto{margin-left:auto;margin-right:auto}.mb-4{margin-bottom:1rem}.mb-5{margin-bottom:1.25rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.box-border{box-sizing:border-box}.flex{display:flex}.aspect-square{aspect-ratio:1/1}.h-full{height:100%}.max-h-\\[calc\\(100\\%-24px\\)\\]{max-height:calc(100% - 24px)}.w-full{width:100%}.max-w-full{max-width:100%}.flex-1{flex:1 1 0%}.basis-9{flex-basis:2.25rem}.cursor-default{cursor:default}.cursor-pointer{cursor:pointer}.flex-col{flex-direction:column}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-between{justify-content:space-between}.gap-3{gap:.75rem}.space-x-\\[5px\\]>:not([hidden])~:not([hidden]){--tw-space-x-reverse:0;margin-left:calc(5px*(1 - var(--tw-space-x-reverse)));margin-right:calc(5px*var(--tw-space-x-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(.75rem*var(--tw-space-y-reverse));margin-top:calc(.75rem*(1 - var(--tw-space-y-reverse)))}.space-y-\\[10px\\]>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(10px*var(--tw-space-y-reverse));margin-top:calc(10px*(1 - var(--tw-space-y-reverse)))}.overflow-hidden{overflow:hidden}.overflow-y-scroll{overflow-y:scroll}.rounded-2xl{border-radius:1rem}.rounded-\\[10px\\]{border-radius:10px}.rounded-full{border-radius:9999px}.rounded-xl{border-radius:.75rem}.rounded-b-none{border-bottom-left-radius:0;border-bottom-right-radius:0}.border{border-width:1px}.border-\\[\\#333\\]{--tw-border-opacity:1;border-color:rgb(51 51 51/var(--tw-border-opacity))}.border-\\[\\#EFEFF2\\]{--tw-border-opacity:1;border-color:rgb(239 239 242/var(--tw-border-opacity))}.bg-\\[\\#00000040\\]{background-color:#00000040}.bg-\\[\\#323232\\]{--tw-bg-opacity:1;background-color:rgb(50 50 50/var(--tw-bg-opacity))}.bg-gray-200{--tw-bg-opacity:1;background-color:rgb(229 231 235/var(--tw-bg-opacity))}.bg-gray-700{--tw-bg-opacity:1;background-color:rgb(55 65 81/var(--tw-bg-opacity))}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity:1;background-color:rgb(255 255 255/var(--tw-bg-opacity))}.p-1{padding:.25rem}.p-6{padding:1.5rem}.p-\\[14px\\]{padding:14px}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.py-1\\.5{padding-bottom:.375rem;padding-top:.375rem}.py-2{padding-bottom:.5rem;padding-top:.5rem}.align-text-bottom{vertical-align:text-bottom}.text-\\[9px\\]{font-size:9px}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-medium{font-weight:500}.leading-snug{line-height:1.375}.text-\\[\\#242629\\]{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.text-\\[\\#EFEFEF\\]{--tw-text-opacity:1;color:rgb(239 239 239/var(--tw-text-opacity))}.text-gray-500{--tw-text-opacity:1;color:rgb(107 114 128/var(--tw-text-opacity))}.shadow{--tw-shadow:0 1px 3px 0 rgba(0,0,0,.1),0 1px 2px -1px rgba(0,0,0,.1);--tw-shadow-colored:0 1px 3px 0 var(--tw-shadow-color),0 1px 2px -1px var(--tw-shadow-color)}.shadow,.shadow-\\[0_1px_2px_0_\\#0000000A\\]{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-\\[0_1px_2px_0_\\#0000000A\\]{--tw-shadow:0 1px 2px 0 #0000000a;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.shadow-\\[0_4px_5px_0_\\#00000005\\2c 0_16px_40px_0_\\#00000014\\]{--tw-shadow:0 4px 5px 0 #00000005,0 16px 40px 0 #00000014;--tw-shadow-colored:0 4px 5px 0 var(--tw-shadow-color),0 16px 40px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.outline-\\[\\#FFBD7A\\]{outline-color:#ffbd7a}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-duration:.15s;transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1)}.transition-colors{transition-duration:.15s;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity,1);transform:translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0) scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1)) rotate(var(--tw-enter-rotate,0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity,1);transform:translate3d(var(--tw-exit-translate-x,0),var(--tw-exit-translate-y,0),0) scale3d(var(--tw-exit-scale,1),var(--tw-exit-scale,1),var(--tw-exit-scale,1)) rotate(var(--tw-exit-rotate,0))}}.animate-in{--tw-enter-opacity:initial;--tw-enter-scale:initial;--tw-enter-rotate:initial;--tw-enter-translate-x:initial;--tw-enter-translate-y:initial;animation-duration:.15s;animation-name:enter}.fade-in{--tw-enter-opacity:0}.slide-in-from-bottom{--tw-enter-translate-y:100%}.hover\\:bg-\\[\\#0C0C0D\\]:hover{--tw-bg-opacity:1;background-color:rgb(12 12 13/var(--tw-bg-opacity))}.hover\\:bg-gray-100:hover{--tw-bg-opacity:1;background-color:rgb(243 244 246/var(--tw-bg-opacity))}.hover\\:text-\\[\\#242629\\]:hover{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.hover\\:text-white:hover{--tw-text-opacity:1;color:rgb(255 255 255/var(--tw-text-opacity))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover{--tw-shadow:0 1px 2px 0 #00000010;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover,.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{--tw-shadow:0 8px 16px 0 #00000020;--tw-shadow-colored:0 8px 16px 0 var(--tw-shadow-color)}.focus\\:underline:focus{text-decoration-line:underline}.focus\\:outline:focus{outline-style:solid}.focus\\:outline-\\[3px\\]:focus{outline-width:3px}.active\\:scale-95:active{--tw-scale-x:.95;--tw-scale-y:.95;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@media (min-width:768px){.md\\:max-h-\\[calc\\(100\\%-48px\\)\\]{max-height:calc(100% - 48px)}.md\\:w-\\[400px\\]{width:400px}.md\\:items-center{align-items:center}.md\\:justify-center{justify-content:center}.md\\:rounded-b-2xl{border-bottom-left-radius:1rem;border-bottom-right-radius:1rem}.md\\:zoom-in-50{--tw-enter-scale:.5}.md\\:slide-in-from-bottom-0{--tw-enter-translate-y:0px}}', j2 = class {
  constructor(t) {
    k5(this, t), this.defaultProviders = void 0, this.installedProviders = void 0, this.persistSelection = void 0, this.callback = void 0, this.cancelCallback = void 0;
  }
  handleSelectProvider(t) {
    this.persistSelection && zA(t), this.callback(Fu(t));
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
  getBrowserUrl(t) {
    var e;
    return (e = t.chromeWebStoreUrl) !== null && e !== void 0 ? e : t.mozillaAddOnsUrl;
  }
  getMobileUrl(t) {
    var e;
    return (e = t.iOSAppStoreUrl) !== null && e !== void 0 ? e : t.googlePlayStoreUrl;
  }
  getInstallUrl(t, e, n) {
    var r, s, o, i, c, a, d, h, u, g;
    return n === "IOS" ? (s = (r = t.iOSAppStoreUrl) !== null && r !== void 0 ? r : this.getBrowserUrl(t)) !== null && s !== void 0 ? s : t.webUrl : e === "Chrome" ? (i = (o = t.chromeWebStoreUrl) !== null && o !== void 0 ? o : this.getMobileUrl(t)) !== null && i !== void 0 ? i : t.webUrl : e === "Firefox" ? (a = (c = t.mozillaAddOnsUrl) !== null && c !== void 0 ? c : this.getMobileUrl(t)) !== null && a !== void 0 ? a : t.webUrl : n === "Android" ? (h = (d = t.googlePlayStoreUrl) !== null && d !== void 0 ? d : this.getBrowserUrl(t)) !== null && h !== void 0 ? h : t.webUrl : (g = (u = this.getBrowserUrl(t)) !== null && u !== void 0 ? u : t.webUrl) !== null && g !== void 0 ? g : this.getMobileUrl(t);
  }
  render() {
    const t = r7(), e = o7(), n = this.defaultProviders.filter(
      (o) => this.installedProviders.findIndex((i) => i.id === o.id) === -1
      // keep providers NOT already in installed list
    ), r = this.installedProviders.length > 0, s = n.length > 0;
    return ve("div", { class: "modal-container animate-in fade-in fixed inset-0 z-[8999] box-border flex h-full w-full items-end bg-[#00000040] md:items-center md:justify-center" }, ve("div", { class: "fixed inset-0 z-[8999]", onClick: () => this.handleCloseModal() }), ve("div", { class: "modal-body animate-in md:zoom-in-50 slide-in-from-bottom md:slide-in-from-bottom-0 z-[9000] box-border flex max-h-[calc(100%-24px)] w-full max-w-full cursor-default flex-col overflow-y-scroll rounded-2xl rounded-b-none bg-white p-6 text-sm leading-snug shadow-[0_4px_5px_0_#00000005,0_16px_40px_0_#00000014] md:max-h-[calc(100%-48px)] md:w-[400px] md:rounded-b-2xl" }, ve("div", { class: "flex flex-col space-y-[10px]" }, ve("div", { class: "flex items-center" }, ve("div", { class: "flex-1 text-xl font-medium text-[#242629]" }, "Connect a wallet"), ve("button", { class: "rounded-full bg-transparent p-1 transition-colors hover:bg-gray-100 active:scale-95", onClick: () => this.handleCloseModal() }, ve("span", { class: "sr-only" }, "Close popup"), ve("img", { src: e7 }))), r ? ve("p", null, "Select the wallet you want to connect to.") : ve("p", null, "You don't have any wallets in your browser that support this app. You need to install a wallet to proceed.")), !e && !t && ve("div", { class: "mx-auto mt-4 rounded-xl bg-gray-200 px-3 py-1.5 text-sm font-medium text-gray-500" }, "Unfortunately, your browser isn't supported"), r && ve("div", { class: "mt-6" }, ve("p", { class: "mb-4 text-sm font-medium" }, "Installed wallets"), ve("ul", { class: "space-y-3" }, this.installedProviders.map((o) => ve("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, ve("div", { class: "aspect-square basis-9 overflow-hidden" }, ve("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), ve("div", { class: "flex-1" }, ve("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && ve("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), ve("button", { class: "rounded-[10px] border border-[#333] bg-[#323232] px-4 py-2 text-sm font-medium text-[#EFEFEF] shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-all hover:bg-[#0C0C0D] hover:text-white hover:shadow-[0_8px_16px_0_#00000020] focus:outline focus:outline-[3px] active:scale-95", onClick: () => this.handleSelectProvider(o.id) }, "Connect"))))), s && ve("div", { class: "mt-6" }, r ? ve("p", { class: "mb-4 text-sm font-medium" }, "Other wallets") : ve("div", { class: "mb-5 flex justify-between" }, ve("p", { class: "text-sm font-medium" }, "Recommended wallets"), ve("a", { class: "flex cursor-pointer items-center space-x-[5px] text-xs transition-colors hover:text-[#242629] hover:underline focus:underline", href: "https://docs.hiro.so/what-is-a-wallet", rel: "noopener noreferrer", target: "_blank" }, ve("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 16 16", fill: "none" }, ve("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M8.006 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" }), ve("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M5.97 5.9a2.1 2.1 0 0 1 4.08.7c0 1.4-2.1 2.1-2.1 2.1M8.006 11.5h.01" })), ve("p", null, "What is a wallet? ", ve("span", { class: "align-text-bottom text-[9px]" }, "↗")))), ve("ul", { class: "space-y-3" }, n.map((o) => ve("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, ve("div", { class: "aspect-square basis-9 overflow-hidden" }, ve("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), ve("div", { class: "flex-1" }, ve("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && ve("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), this.getInstallUrl(o, t, e) && ve("a", { class: "rounded-[10px] border border-[#EFEFF2] px-4 py-2 text-sm font-medium shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-colors hover:text-[#242629] hover:shadow-[0_1px_2px_0_#00000010] focus:outline focus:outline-[3px] active:scale-95", href: this.getInstallUrl(o, t, e), rel: "noopener noreferrer", target: "_blank" }, o.id === "AsignaProvider" ? "Open" : "Install", " →")))))));
  }
  static get assetsDirs() {
    return ["assets"];
  }
  get modalEl() {
    return o5(this);
  }
};
j2.style = s7;
const i7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  connect_modal: j2
}, Symbol.toStringTag, { value: "Module" }));

var gS = Object.defineProperty;
var yS = (e, t, n) => t in e ? gS(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var gc = (e, t, n) => yS(e, typeof t != "symbol" ? t + "" : t, n);
var Ar = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Vm(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function Gm(e) {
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
      typeof Ar < "u" && Ar || {}, r = {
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
      function s(S) {
        return S && DataView.prototype.isPrototypeOf(S);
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
        ], i = ArrayBuffer.isView || function(S) {
          return S && o.indexOf(Object.prototype.toString.call(S)) > -1;
        };
      function c(S) {
        if (typeof S != "string" && (S = String(S)), /[^a-z0-9\-#$%&'*+.^_`|~!]/i.test(S) || S === "")
          throw new TypeError('Invalid character in header field name: "' + S + '"');
        return S.toLowerCase();
      }
      function a(S) {
        return typeof S != "string" && (S = String(S)), S;
      }
      function u(S) {
        var T = {
          next: function() {
            var F = S.shift();
            return { done: F === void 0, value: F };
          }
        };
        return r.iterable && (T[Symbol.iterator] = function() {
          return T;
        }), T;
      }
      function p(S) {
        this.map = {}, S instanceof p ? S.forEach(function(T, F) {
          this.append(F, T);
        }, this) : Array.isArray(S) ? S.forEach(function(T) {
          if (T.length != 2)
            throw new TypeError("Headers constructor: expected name/value pair to be length 2, found" + T.length);
          this.append(T[0], T[1]);
        }, this) : S && Object.getOwnPropertyNames(S).forEach(function(T) {
          this.append(T, S[T]);
        }, this);
      }
      p.prototype.append = function(S, T) {
        S = c(S), T = a(T);
        var F = this.map[S];
        this.map[S] = F ? F + ", " + T : T;
      }, p.prototype.delete = function(S) {
        delete this.map[c(S)];
      }, p.prototype.get = function(S) {
        return S = c(S), this.has(S) ? this.map[S] : null;
      }, p.prototype.has = function(S) {
        return this.map.hasOwnProperty(c(S));
      }, p.prototype.set = function(S, T) {
        this.map[c(S)] = a(T);
      }, p.prototype.forEach = function(S, T) {
        for (var F in this.map)
          this.map.hasOwnProperty(F) && S.call(T, this.map[F], F, this);
      }, p.prototype.keys = function() {
        var S = [];
        return this.forEach(function(T, F) {
          S.push(F);
        }), u(S);
      }, p.prototype.values = function() {
        var S = [];
        return this.forEach(function(T) {
          S.push(T);
        }), u(S);
      }, p.prototype.entries = function() {
        var S = [];
        return this.forEach(function(T, F) {
          S.push([F, T]);
        }), u(S);
      }, r.iterable && (p.prototype[Symbol.iterator] = p.prototype.entries);
      function d(S) {
        if (!S._noBody) {
          if (S.bodyUsed)
            return Promise.reject(new TypeError("Already read"));
          S.bodyUsed = !0;
        }
      }
      function g(S) {
        return new Promise(function(T, F) {
          S.onload = function() {
            T(S.result);
          }, S.onerror = function() {
            F(S.error);
          };
        });
      }
      function b(S) {
        var T = new FileReader(), F = g(T);
        return T.readAsArrayBuffer(S), F;
      }
      function v(S) {
        var T = new FileReader(), F = g(T), L = /charset=([A-Za-z0-9_-]+)/.exec(S.type), V = L ? L[1] : "utf-8";
        return T.readAsText(S, V), F;
      }
      function y(S) {
        for (var T = new Uint8Array(S), F = new Array(T.length), L = 0; L < T.length; L++)
          F[L] = String.fromCharCode(T[L]);
        return F.join("");
      }
      function $(S) {
        if (S.slice)
          return S.slice(0);
        var T = new Uint8Array(S.byteLength);
        return T.set(new Uint8Array(S)), T.buffer;
      }
      function U() {
        return this.bodyUsed = !1, this._initBody = function(S) {
          this.bodyUsed = this.bodyUsed, this._bodyInit = S, S ? typeof S == "string" ? this._bodyText = S : r.blob && Blob.prototype.isPrototypeOf(S) ? this._bodyBlob = S : r.formData && FormData.prototype.isPrototypeOf(S) ? this._bodyFormData = S : r.searchParams && URLSearchParams.prototype.isPrototypeOf(S) ? this._bodyText = S.toString() : r.arrayBuffer && r.blob && s(S) ? (this._bodyArrayBuffer = $(S.buffer), this._bodyInit = new Blob([this._bodyArrayBuffer])) : r.arrayBuffer && (ArrayBuffer.prototype.isPrototypeOf(S) || i(S)) ? this._bodyArrayBuffer = $(S) : this._bodyText = S = Object.prototype.toString.call(S) : (this._noBody = !0, this._bodyText = ""), this.headers.get("content-type") || (typeof S == "string" ? this.headers.set("content-type", "text/plain;charset=UTF-8") : this._bodyBlob && this._bodyBlob.type ? this.headers.set("content-type", this._bodyBlob.type) : r.searchParams && URLSearchParams.prototype.isPrototypeOf(S) && this.headers.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"));
        }, r.blob && (this.blob = function() {
          var S = d(this);
          if (S)
            return S;
          if (this._bodyBlob)
            return Promise.resolve(this._bodyBlob);
          if (this._bodyArrayBuffer)
            return Promise.resolve(new Blob([this._bodyArrayBuffer]));
          if (this._bodyFormData)
            throw new Error("could not read FormData body as blob");
          return Promise.resolve(new Blob([this._bodyText]));
        }), this.arrayBuffer = function() {
          if (this._bodyArrayBuffer) {
            var S = d(this);
            return S || (ArrayBuffer.isView(this._bodyArrayBuffer) ? Promise.resolve(
              this._bodyArrayBuffer.buffer.slice(
                this._bodyArrayBuffer.byteOffset,
                this._bodyArrayBuffer.byteOffset + this._bodyArrayBuffer.byteLength
              )
            ) : Promise.resolve(this._bodyArrayBuffer));
          } else {
            if (r.blob)
              return this.blob().then(b);
            throw new Error("could not read as ArrayBuffer");
          }
        }, this.text = function() {
          var S = d(this);
          if (S)
            return S;
          if (this._bodyBlob)
            return v(this._bodyBlob);
          if (this._bodyArrayBuffer)
            return Promise.resolve(y(this._bodyArrayBuffer));
          if (this._bodyFormData)
            throw new Error("could not read FormData body as text");
          return Promise.resolve(this._bodyText);
        }, r.formData && (this.formData = function() {
          return this.text().then(H);
        }), this.json = function() {
          return this.text().then(JSON.parse);
        }, this;
      }
      var R = ["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"];
      function A(S) {
        var T = S.toUpperCase();
        return R.indexOf(T) > -1 ? T : S;
      }
      function M(S, T) {
        if (!(this instanceof M))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        T = T || {};
        var F = T.body;
        if (S instanceof M) {
          if (S.bodyUsed)
            throw new TypeError("Already read");
          this.url = S.url, this.credentials = S.credentials, T.headers || (this.headers = new p(S.headers)), this.method = S.method, this.mode = S.mode, this.signal = S.signal, !F && S._bodyInit != null && (F = S._bodyInit, S.bodyUsed = !0);
        } else
          this.url = String(S);
        if (this.credentials = T.credentials || this.credentials || "same-origin", (T.headers || !this.headers) && (this.headers = new p(T.headers)), this.method = A(T.method || this.method || "GET"), this.mode = T.mode || this.mode || null, this.signal = T.signal || this.signal || function() {
          if ("AbortController" in n) {
            var J = new AbortController();
            return J.signal;
          }
        }(), this.referrer = null, (this.method === "GET" || this.method === "HEAD") && F)
          throw new TypeError("Body not allowed for GET or HEAD requests");
        if (this._initBody(F), (this.method === "GET" || this.method === "HEAD") && (T.cache === "no-store" || T.cache === "no-cache")) {
          var L = /([?&])_=[^&]*/;
          if (L.test(this.url))
            this.url = this.url.replace(L, "$1_=" + (/* @__PURE__ */ new Date()).getTime());
          else {
            var V = /\?/;
            this.url += (V.test(this.url) ? "&" : "?") + "_=" + (/* @__PURE__ */ new Date()).getTime();
          }
        }
      }
      M.prototype.clone = function() {
        return new M(this, { body: this._bodyInit });
      };
      function H(S) {
        var T = new FormData();
        return S.trim().split("&").forEach(function(F) {
          if (F) {
            var L = F.split("="), V = L.shift().replace(/\+/g, " "), J = L.join("=").replace(/\+/g, " ");
            T.append(decodeURIComponent(V), decodeURIComponent(J));
          }
        }), T;
      }
      function Q(S) {
        var T = new p(), F = S.replace(/\r?\n[\t ]+/g, " ");
        return F.split("\r").map(function(L) {
          return L.indexOf(`
`) === 0 ? L.substr(1, L.length) : L;
        }).forEach(function(L) {
          var V = L.split(":"), J = V.shift().trim();
          if (J) {
            var Te = V.join(":").trim();
            try {
              T.append(J, Te);
            } catch (Me) {
              console.warn("Response " + Me.message);
            }
          }
        }), T;
      }
      U.call(M.prototype);
      function ie(S, T) {
        if (!(this instanceof ie))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        if (T || (T = {}), this.type = "default", this.status = T.status === void 0 ? 200 : T.status, this.status < 200 || this.status > 599)
          throw new RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");
        this.ok = this.status >= 200 && this.status < 300, this.statusText = T.statusText === void 0 ? "" : "" + T.statusText, this.headers = new p(T.headers), this.url = T.url || "", this._initBody(S);
      }
      U.call(ie.prototype), ie.prototype.clone = function() {
        return new ie(this._bodyInit, {
          status: this.status,
          statusText: this.statusText,
          headers: new p(this.headers),
          url: this.url
        });
      }, ie.error = function() {
        var S = new ie(null, { status: 200, statusText: "" });
        return S.ok = !1, S.status = 0, S.type = "error", S;
      };
      var ee = [301, 302, 303, 307, 308];
      ie.redirect = function(S, T) {
        if (ee.indexOf(T) === -1)
          throw new RangeError("Invalid status code");
        return new ie(null, { status: T, headers: { location: S } });
      }, t.DOMException = n.DOMException;
      try {
        new t.DOMException();
      } catch {
        t.DOMException = function(T, F) {
          this.message = T, this.name = F;
          var L = Error(T);
          this.stack = L.stack;
        }, t.DOMException.prototype = Object.create(Error.prototype), t.DOMException.prototype.constructor = t.DOMException;
      }
      function q(S, T) {
        return new Promise(function(F, L) {
          var V = new M(S, T);
          if (V.signal && V.signal.aborted)
            return L(new t.DOMException("Aborted", "AbortError"));
          var J = new XMLHttpRequest();
          function Te() {
            J.abort();
          }
          J.onload = function() {
            var N = {
              statusText: J.statusText,
              headers: Q(J.getAllResponseHeaders() || "")
            };
            V.url.indexOf("file://") === 0 && (J.status < 200 || J.status > 599) ? N.status = 200 : N.status = J.status, N.url = "responseURL" in J ? J.responseURL : N.headers.get("X-Request-URL");
            var _ = "response" in J ? J.response : J.responseText;
            setTimeout(function() {
              F(new ie(_, N));
            }, 0);
          }, J.onerror = function() {
            setTimeout(function() {
              L(new TypeError("Network request failed"));
            }, 0);
          }, J.ontimeout = function() {
            setTimeout(function() {
              L(new TypeError("Network request timed out"));
            }, 0);
          }, J.onabort = function() {
            setTimeout(function() {
              L(new t.DOMException("Aborted", "AbortError"));
            }, 0);
          };
          function Me(N) {
            try {
              return N === "" && n.location.href ? n.location.href : N;
            } catch {
              return N;
            }
          }
          if (J.open(V.method, Me(V.url), !0), V.credentials === "include" ? J.withCredentials = !0 : V.credentials === "omit" && (J.withCredentials = !1), "responseType" in J && (r.blob ? J.responseType = "blob" : r.arrayBuffer && (J.responseType = "arraybuffer")), T && typeof T.headers == "object" && !(T.headers instanceof p || n.Headers && T.headers instanceof n.Headers)) {
            var Re = [];
            Object.getOwnPropertyNames(T.headers).forEach(function(N) {
              Re.push(c(N)), J.setRequestHeader(N, a(T.headers[N]));
            }), V.headers.forEach(function(N, _) {
              Re.indexOf(_) === -1 && J.setRequestHeader(_, N);
            });
          } else
            V.headers.forEach(function(N, _) {
              J.setRequestHeader(_, N);
            });
          V.signal && (V.signal.addEventListener("abort", Te), J.onreadystatechange = function() {
            J.readyState === 4 && V.signal.removeEventListener("abort", Te);
          }), J.send(typeof V._bodyInit > "u" ? null : V._bodyInit);
        });
      }
      return q.polyfill = !0, n.fetch || (n.fetch = q, n.Headers = p, n.Request = M, n.Response = ie), t.Headers = p, t.Request = M, t.Response = ie, t.fetch = q, Object.defineProperty(t, "__esModule", { value: !0 }), t;
    })({});
  })(typeof self < "u" ? self : Ar);
})();
const mS = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function wS(e, t) {
  const n = {};
  return Object.assign(n, mS, t), await fetch(e, n);
}
function bS(e) {
  let t = wS, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function SS(...e) {
  const { fetchLib: t, middlewares: n } = bS(e);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const a of n)
      typeof a.pre == "function" && (i = await Promise.resolve(a.pre({
        fetch: t,
        ...i
      })) ?? i);
    let c = await t(i.url, i.init);
    for (const a of n)
      typeof a.post == "function" && (c = await Promise.resolve(a.post({
        fetch: t,
        url: i.url,
        init: i.init,
        response: (c == null ? void 0 : c.clone()) ?? c
      })) ?? c);
    return c;
  };
}
var Ua;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(Ua || (Ua = {}));
var Fi;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Fi || (Fi = {}));
var B0;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(B0 || (B0 = {}));
const xS = "https://api.mainnet.hiro.so", vS = "https://api.testnet.hiro.so", kS = "http://localhost:3999", AS = ["mainnet", "testnet", "devnet", "mocknet"];
let Oa = class {
  constructor(t) {
    this.version = Fi.Mainnet, this.chainId = Ua.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === Fi.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = t.url, this.fetchFn = t.fetchFn ?? SS();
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
Oa.fromName = (e) => {
  switch (e) {
    case "mainnet":
      return new Yl();
    case "testnet":
      return new ES();
    case "devnet":
      return new $S();
    case "mocknet":
      return new Xm();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${AS.join(", ")}`);
  }
};
Oa.fromNameOrNetwork = (e) => typeof e != "string" && "version" in e ? e : Oa.fromName(e);
let Yl = class extends Oa {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? xS,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Fi.Mainnet, this.chainId = Ua.Mainnet;
  }
}, ES = class extends Oa {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? vS,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Fi.Testnet, this.chainId = Ua.Testnet;
  }
}, Xm = class extends Oa {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? kS,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Fi.Testnet, this.chainId = Ua.Testnet;
  }
};
const $S = Xm, qm = "xtrata.wallet.bridge.v1", IS = (e) => typeof e == "object" && e !== null && e.protocol === qm, LS = (e) => IS(e) && e.kind === "response" && typeof e.id == "string" && e.id.length > 0 && typeof e.ok == "boolean", CS = () => {
  const e = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
};
class yc extends Error {
  constructor(t, n) {
    super(n), this.code = t, this.name = "BridgeClientError";
  }
}
const M0 = 12e4;
class TS {
  constructor(t) {
    gc(this, "pending", /* @__PURE__ */ new Map());
    gc(this, "listenTarget");
    gc(this, "closed", !1);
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
    gc(this, "onMessage", (t) => {
      if (t.origin !== this.options.walletOrigin || t.source !== this.options.frame.contentWindow || !LS(t.data)) return;
      const n = this.pending.get(t.data.id);
      if (n)
        if (this.pending.delete(t.data.id), clearTimeout(n.timer), t.data.ok)
          n.resolve(t.data.result);
        else {
          const r = t.data.error;
          n.reject(
            new yc("WALLET_ERROR", (r == null ? void 0 : r.message) ?? "The wallet rejected the request.")
          );
        }
    });
    this.options = t, this.listenTarget = t.listenTarget ?? window, this.listenTarget.addEventListener("message", this.onMessage);
  }
  /** Send a request and await its reply. */
  request(t, n) {
    if (this.closed)
      return Promise.reject(new yc("CLOSED", "Bridge client is closed."));
    const r = this.options.frame.contentWindow;
    if (!r)
      return Promise.reject(
        new yc("NO_FRAME", "Wallet iframe has no content window (not loaded?).")
      );
    const s = CS(), o = { protocol: qm, kind: "request", id: s, method: t, params: n };
    return new Promise((i, c) => {
      const a = setTimeout(() => {
        this.pending.delete(s), c(
          new yc(
            "TIMEOUT",
            `Wallet did not answer "${t}" within ${this.options.timeoutMs ?? M0}ms.`
          )
        );
      }, this.options.timeoutMs ?? M0);
      this.pending.set(s, { resolve: i, reject: c, timer: a }), r.postMessage(o, this.options.walletOrigin);
    });
  }
  /** Drop the listener and fail everything outstanding. */
  close() {
    this.closed = !0, this.listenTarget.removeEventListener("message", this.onMessage);
    for (const [, t] of this.pending)
      clearTimeout(t.timer), t.reject(new yc("CLOSED", "Bridge client closed before the reply arrived."));
    this.pending.clear();
  }
  /** Outstanding request count. Test/diagnostic aid. */
  get pendingCount() {
    return this.pending.size;
  }
}
const NS = ["SP", "SM"], BS = ["ST", "SN"], MS = (e) => {
  const [t] = e.split(".");
  if (!t || t.length < 2)
    return null;
  const n = t.slice(0, 2).toUpperCase();
  return NS.includes(n) ? "mainnet" : BS.includes(n) ? "testnet" : null;
}, _S = () => {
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
}, PS = () => typeof window > "u" || !window.localStorage ? _S() : window.localStorage, xd = "xtrata.v15.1.wallet.session", _0 = "mainnet", ou = { isConnected: !1 }, HS = (e) => e.address ? MS(e.address) ?? e.network : e.network, Ym = (e) => !e.isConnected || !e.address ? { ...ou } : HS(e) !== _0 ? { ...ou } : {
  isConnected: !0,
  address: e.address,
  network: _0,
  ...typeof e.publicKey == "string" && /^[0-9a-f]{66}$/i.test(e.publicKey) ? { publicKey: e.publicKey } : {}
}, US = (e) => {
  if (!e)
    return { ...ou };
  try {
    const t = JSON.parse(e);
    return Ym(t);
  } catch {
    return { ...ou };
  }
}, OS = (e) => {
  const t = Ym(e);
  return JSON.stringify(t);
}, DS = (e) => {
  const t = PS();
  return {
    load: () => US(t.getItem(xd)),
    save: (n) => {
      t.setItem(xd, OS(n));
    },
    clear: () => {
      t.removeItem(xd);
    }
  };
}, FS = "https://browser.blockstack.org/auth", jS = {
  "@type": "Person",
  "@context": "http://schema.org"
}, Km = ["store_write"], RS = "blockstack-session", zS = {
  logLevel: "debug"
}, ea = {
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
Object.freeze(ea);
class tc extends Error {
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
class VS extends tc {
  constructor(t, n = "") {
    super({ code: ea.MISSING_PARAMETER, message: n, parameter: t }), this.name = "MissingParametersError";
  }
}
class P0 extends tc {
  constructor(t = "") {
    super({ code: ea.INVALID_DID_ERROR, message: t }), this.name = "InvalidDIDError";
  }
}
class cl extends tc {
  constructor(t) {
    const n = `Failed to login: ${t}`;
    super({ code: ea.LOGIN_FAILED_ERROR, message: n }), this.message = n, this.name = "LoginFailedError";
  }
}
class H0 extends tc {
  constructor(t = "Unable to decrypt cipher object.") {
    super({ code: ea.FAILED_DECRYPTION_ERROR, message: t }), this.message = t, this.name = "FailedDecryptionError";
  }
}
class bf extends tc {
  constructor(t) {
    super({ code: ea.INVALID_STATE, message: t }), this.message = t, this.name = "InvalidStateError";
  }
}
class Wm extends tc {
  constructor(t) {
    super({ code: ea.INVALID_STATE, message: t }), this.message = t, this.name = "NoSessionDataError";
  }
}
const U0 = ["debug", "info", "warn", "error", "none"], Sf = {};
for (let e = 0; e < U0.length; e++) {
  const t = U0[e];
  Sf[t] = e;
}
class La {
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
    return Sf[zS.logLevel] <= Sf[t];
  }
}
function GS() {
  return new Date((/* @__PURE__ */ new Date()).setMonth((/* @__PURE__ */ new Date()).getMonth() + 1));
}
function XS() {
  return new Date((/* @__PURE__ */ new Date()).setHours((/* @__PURE__ */ new Date()).getHours() + 1));
}
function vd(e, t) {
  (e === void 0 || e === "") && (e = "0.0.0"), (t === void 0 || e === "") && (t = "0.0.0");
  const n = e.split(".").map((s) => parseInt(s, 10)), r = t.split(".").map((s) => parseInt(s, 10));
  for (let s = 0; s < t.length; s++)
    if (s >= e.length && r.push(0), n[s] < r[s])
      return !1;
  return !0;
}
function qS() {
  let e = (/* @__PURE__ */ new Date()).getTime();
  return typeof performance < "u" && typeof performance.now == "function" && (e += performance.now()), "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (t) => {
    const n = (e + Math.random() * 16) % 16 | 0;
    return e = Math.floor(e / 16), (t === "x" ? n : n & 3 | 8).toString(16);
  });
}
function YS() {
  if (typeof self < "u")
    return self;
  if (typeof window < "u")
    return window;
  if (typeof global < "u")
    return global;
  throw new Error("Unexpected runtime environment - no supported global scope (`window`, `self`, `global`) available");
}
function KS(e, t, n) {
  return n ? `Use of '${n}' requires \`${t}\` which is unavailable on the '${e}' object within the currently executing environment.` : `\`${t}\` is unavailable on the '${e}' object within the currently executing environment.`;
}
function Ch(e, { throwIfUnavailable: t, usageDesc: n, returnEmptyObject: r } = {}) {
  let s;
  try {
    if (s = YS(), s) {
      const o = s[e];
      if (o)
        return o;
    }
  } catch (o) {
    La.error(`Error getting object '${e}' from global scope '${s}': ${o}`);
  }
  if (t) {
    const o = KS(s, e.toString(), n);
    throw La.error(o), new Error(o);
  }
  if (r)
    return {};
}
function di(e, t) {
  return Th(hr(e), t);
}
function hr(e) {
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
  if (Mr(e, Uint8Array))
    return BigInt(`0x${ot(e)}`);
  throw new TypeError("intToBigInt: Invalid value type. Must be a number, bigint, BigInt-compatible string, or Uint8Array.");
}
function WS(e) {
  return /^0x/i.test(e) ? e.slice(2) : e;
}
function O0(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof e}`);
  return BigInt(`0x${e}`);
}
function Xc(e, t = 8) {
  return (typeof e == "bigint" ? e : hr(e)).toString(16).padStart(t * 2, "0");
}
function Pu(e) {
  return parseInt(e, 16);
}
function Th(e, t = 16) {
  const n = Xc(e, t);
  return Kt(n);
}
function JS(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
function ZS(e, t) {
  return e & BigInt(1) << t;
}
function xf(e) {
  return QS(BigInt(`0x${ot(e)}`), BigInt(e.byteLength * 8));
}
function QS(e, t) {
  return ZS(e, t - BigInt(1)) ? e - (BigInt(1) << t) : e;
}
const ex = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function ot(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += ex[n];
  return t;
}
function Kt(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof e}`);
  e = WS(e), e = e.length % 2 ? `0${e}` : e;
  const t = new Uint8Array(e.length / 2);
  for (let n = 0; n < t.length; n++) {
    const r = n * 2, s = e.slice(r, r + 2), o = Number.parseInt(s, 16);
    if (Number.isNaN(o) || o < 0)
      throw new Error("Invalid byte sequence");
    t[n] = o;
  }
  return t;
}
function ta(e) {
  return new TextEncoder().encode(e);
}
function qc(e) {
  return new TextDecoder().decode(e);
}
function tx(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function nx(e) {
  return String.fromCharCode.apply(null, e);
}
function rx(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function D0(e) {
  if (e.some(rx))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function Do(...e) {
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
function jn(e) {
  return Do(...e.map((t) => typeof t == "number" ? D0([t]) : t instanceof Array ? D0(t) : t));
}
function Mr(e, t) {
  var n, r;
  return e instanceof t || ((r = (n = e == null ? void 0 : e.constructor) == null ? void 0 : n.name) == null ? void 0 : r.toLowerCase()) === t.name;
}
const Jm = "https://api.mainnet.hiro.so", Zm = "https://api.testnet.hiro.so", Qm = "http://localhost:3999", ox = "https://hub.blockstack.org", sx = 33, kd = 32;
function ix(e) {
  if (e.length < kd * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const t = e.slice(0, 2), n = e.slice(2, 2 + kd * 2), r = e.slice(2 + kd * 2);
  return {
    recoveryId: Pu(t),
    r: n,
    s: r
  };
}
function Nh(e) {
  const t = typeof e == "string" ? Kt(e) : e;
  if (t.length != 32 && t.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${t.length}`);
  if (t.length == 33 && t[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return t;
}
function ax(e, t) {
  return (e[t + 0] << 8 | e[t + 1]) >>> 0;
}
function cx(e, t, n = 0) {
  return e[n + 0] = t >>> 8, e[n + 1] = t >>> 0, e;
}
function lx(e, t) {
  return e[t];
}
function ux(e, t, n = 0) {
  return e[n] = t, e;
}
function dx(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function ji(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
const fx = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function hx(e, t) {
  const n = {};
  return Object.assign(n, fx, t), await fetch(e, n);
}
function px(e) {
  let t = hx, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function gx(...e) {
  const { fetchLib: t, middlewares: n } = px(e);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const a of n)
      typeof a.pre == "function" && (i = await Promise.resolve(a.pre({
        fetch: t,
        ...i
      })) ?? i);
    let c = await t(i.url, i.init);
    for (const a of n)
      typeof a.post == "function" && (c = await Promise.resolve(a.post({
        fetch: t,
        url: i.url,
        init: i.init,
        response: (c == null ? void 0 : c.clone()) ?? c
      })) ?? c);
    return c;
  };
}
class ew {
  constructor(t = Km.slice(), n = ((c) => (c = Ch("location", { returnEmptyObject: !0 })) == null ? void 0 : c.origin)(), r = "", s = "/manifest.json", o = void 0, i = FS) {
    this.appDomain = n, this.scopes = t, this.redirectPath = r, this.manifestPath = s, this.coreNode = o, this.authenticatorURL = i;
  }
  redirectURI() {
    return `${this.appDomain}${this.redirectPath}`;
  }
  manifestURI() {
    return `${this.appDomain}${this.manifestPath}`;
  }
}
function vf(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function yx(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function tw(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function mx(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  vf(e.outputLen), vf(e.blockLen);
}
function wx(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function bx(e, t) {
  tw(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Ni = {
  number: vf,
  bool: yx,
  bytes: tw,
  hash: mx,
  exists: wx,
  output: bx
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Ad = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), $o = (e, t) => e << 32 - t | e >>> t, Sx = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!Sx)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function xx(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function Bh(e) {
  if (typeof e == "string" && (e = xx(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let nw = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function na(e) {
  const t = (r) => e().update(Bh(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let rw = class extends nw {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, Ni.hash(t);
    const r = Bh(n);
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
    return Ni.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    Ni.exists(this), Ni.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
  }
  digest() {
    const t = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(t), t;
  }
  _cloneInto(t) {
    t || (t = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: c } = this;
    return t = t, t.finished = s, t.destroyed = o, t.blockLen = i, t.outputLen = c, t.oHash = n._cloneInto(t.oHash), t.iHash = r._cloneInto(t.iHash), t;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const Hu = (e, t, n) => new rw(e, t).update(n).digest();
Hu.create = (e, t) => new rw(e, t);
function vx(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, u = r ? 0 : 4;
  e.setUint32(t + a, i, r), e.setUint32(t + u, c, r);
}
let Mh = class extends nw {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = Ad(this.buffer);
  }
  update(t) {
    Ni.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = Bh(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = Ad(t);
        for (; s <= o - i; i += s)
          this.process(a, i);
        continue;
      }
      r.set(t.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Ni.exists(this), Ni.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let d = i; d < s; d++)
      n[d] = 0;
    vx(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = Ad(t), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const u = a / 4, p = this.get();
    if (u > p.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let d = 0; d < u; d++)
      c.setUint32(4 * d, p[d], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: c } = this;
    return t.length = s, t.pos = c, t.finished = o, t.destroyed = i, s % n && t.buffer.set(r), t;
  }
};
const kx = (e, t, n) => e & t ^ ~e & n, Ax = (e, t, n) => e & t ^ e & n ^ t & n, Ex = new Uint32Array([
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
]), Is = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Ls = new Uint32Array(64);
let ow = class extends Mh {
  constructor() {
    super(64, 32, 8, !1), this.A = Is[0] | 0, this.B = Is[1] | 0, this.C = Is[2] | 0, this.D = Is[3] | 0, this.E = Is[4] | 0, this.F = Is[5] | 0, this.G = Is[6] | 0, this.H = Is[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: c, H: a } = this;
    return [t, n, r, s, o, i, c, a];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, a) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = c | 0, this.H = a | 0;
  }
  process(t, n) {
    for (let d = 0; d < 16; d++, n += 4)
      Ls[d] = t.getUint32(n, !1);
    for (let d = 16; d < 64; d++) {
      const g = Ls[d - 15], b = Ls[d - 2], v = $o(g, 7) ^ $o(g, 18) ^ g >>> 3, y = $o(b, 17) ^ $o(b, 19) ^ b >>> 10;
      Ls[d] = y + Ls[d - 7] + v + Ls[d - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: u, H: p } = this;
    for (let d = 0; d < 64; d++) {
      const g = $o(c, 6) ^ $o(c, 11) ^ $o(c, 25), b = p + g + kx(c, a, u) + Ex[d] + Ls[d] | 0, y = ($o(r, 2) ^ $o(r, 13) ^ $o(r, 22)) + Ax(r, s, o) | 0;
      p = u, u = a, a = c, c = i + b | 0, i = o, o = s, s = r, r = b + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, u = u + this.G | 0, p = p + this.H | 0, this.set(r, s, o, i, c, a, u, p);
  }
  roundClean() {
    Ls.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, $x = class extends ow {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Da = na(() => new ow());
na(() => new $x());
const Ix = {}, sw = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ix
}, Symbol.toStringTag, { value: "Module" }));
/*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) */
const Gt = BigInt(0), xn = BigInt(1), ri = BigInt(2), $c = BigInt(3), F0 = BigInt(8), ln = Object.freeze({
  a: Gt,
  b: BigInt(7),
  P: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: xn,
  Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
  Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee")
}), j0 = (e, t) => (e + t / ri) / t, ll = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  splitScalar(e) {
    const { n: t } = ln, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -xn * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), s = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), o = n, i = BigInt("0x100000000000000000000000000000000"), c = j0(o * e, t), a = j0(-r * e, t);
    let u = Ue(e - c * n - a * s, t), p = Ue(-c * r - a * o, t);
    const d = u > i, g = p > i;
    if (d && (u = t - u), g && (p = t - p), u > i || p > i)
      throw new Error("splitScalarEndo: Endomorphism failed, k=" + e);
    return { k1neg: d, k1: u, k2neg: g, k2: p };
  }
}, po = 32, Ri = 32, iw = 32, su = po + 1, iu = 2 * po + 1;
function R0(e) {
  const { a: t, b: n } = ln, r = Ue(e * e), s = Ue(r * e);
  return Ue(s + t * e + n);
}
const ul = ln.a === Gt;
class _h extends Error {
  constructor(t) {
    super(t);
  }
}
function z0(e) {
  if (!(e instanceof Qt))
    throw new TypeError("JacobianPoint expected");
}
class Qt {
  constructor(t, n, r) {
    this.x = t, this.y = n, this.z = r;
  }
  static fromAffine(t) {
    if (!(t instanceof Mt))
      throw new TypeError("JacobianPoint#fromAffine: expected Point");
    return t.equals(Mt.ZERO) ? Qt.ZERO : new Qt(t.x, t.y, xn);
  }
  static toAffineBatch(t) {
    const n = Bx(t.map((r) => r.z));
    return t.map((r, s) => r.toAffine(n[s]));
  }
  static normalizeZ(t) {
    return Qt.toAffineBatch(t).map(Qt.fromAffine);
  }
  equals(t) {
    z0(t);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: c } = t, a = Ue(s * s), u = Ue(c * c), p = Ue(n * u), d = Ue(o * a), g = Ue(Ue(r * c) * u), b = Ue(Ue(i * s) * a);
    return p === d && g === b;
  }
  negate() {
    return new Qt(this.x, Ue(-this.y), this.z);
  }
  double() {
    const { x: t, y: n, z: r } = this, s = Ue(t * t), o = Ue(n * n), i = Ue(o * o), c = t + o, a = Ue(ri * (Ue(c * c) - s - i)), u = Ue($c * s), p = Ue(u * u), d = Ue(p - ri * a), g = Ue(u * (a - d) - F0 * i), b = Ue(ri * n * r);
    return new Qt(d, g, b);
  }
  add(t) {
    z0(t);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: c } = t;
    if (o === Gt || i === Gt)
      return this;
    if (n === Gt || r === Gt)
      return t;
    const a = Ue(s * s), u = Ue(c * c), p = Ue(n * u), d = Ue(o * a), g = Ue(Ue(r * c) * u), b = Ue(Ue(i * s) * a), v = Ue(d - p), y = Ue(b - g);
    if (v === Gt)
      return y === Gt ? this.double() : Qt.ZERO;
    const $ = Ue(v * v), U = Ue(v * $), R = Ue(p * $), A = Ue(y * y - U - ri * R), M = Ue(y * (R - A) - g * U), H = Ue(s * c * v);
    return new Qt(A, M, H);
  }
  subtract(t) {
    return this.add(t.negate());
  }
  multiplyUnsafe(t) {
    const n = Qt.ZERO;
    if (typeof t == "bigint" && t === Gt)
      return n;
    let r = X0(t);
    if (r === xn)
      return this;
    if (!ul) {
      let d = n, g = this;
      for (; r > Gt; )
        r & xn && (d = d.add(g)), g = g.double(), r >>= xn;
      return d;
    }
    let { k1neg: s, k1: o, k2neg: i, k2: c } = ll.splitScalar(r), a = n, u = n, p = this;
    for (; o > Gt || c > Gt; )
      o & xn && (a = a.add(p)), c & xn && (u = u.add(p)), p = p.double(), o >>= xn, c >>= xn;
    return s && (a = a.negate()), i && (u = u.negate()), u = new Qt(Ue(u.x * ll.beta), u.y, u.z), a.add(u);
  }
  precomputeWindow(t) {
    const n = ul ? 128 / t + 1 : 256 / t + 1, r = [];
    let s = this, o = s;
    for (let i = 0; i < n; i++) {
      o = s, r.push(o);
      for (let c = 1; c < 2 ** (t - 1); c++)
        o = o.add(s), r.push(o);
      s = o.double();
    }
    return r;
  }
  wNAF(t, n) {
    !n && this.equals(Qt.BASE) && (n = Mt.BASE);
    const r = n && n._WINDOW_SIZE || 1;
    if (256 % r)
      throw new Error("Point#wNAF: Invalid precomputation window, must be power of 2");
    let s = n && kf.get(n);
    s || (s = this.precomputeWindow(r), n && r !== 1 && (s = Qt.normalizeZ(s), kf.set(n, s)));
    let o = Qt.ZERO, i = Qt.BASE;
    const c = 1 + (ul ? 128 / r : 256 / r), a = 2 ** (r - 1), u = BigInt(2 ** r - 1), p = 2 ** r, d = BigInt(r);
    for (let g = 0; g < c; g++) {
      const b = g * a;
      let v = Number(t & u);
      t >>= d, v > a && (v -= p, t += xn);
      const y = b, $ = b + Math.abs(v) - 1, U = g % 2 !== 0, R = v < 0;
      v === 0 ? i = i.add(dl(U, s[y])) : o = o.add(dl(R, s[$]));
    }
    return { p: o, f: i };
  }
  multiply(t, n) {
    let r = X0(t), s, o;
    if (ul) {
      const { k1neg: i, k1: c, k2neg: a, k2: u } = ll.splitScalar(r);
      let { p, f: d } = this.wNAF(c, n), { p: g, f: b } = this.wNAF(u, n);
      p = dl(i, p), g = dl(a, g), g = new Qt(Ue(g.x * ll.beta), g.y, g.z), s = p.add(g), o = d.add(b);
    } else {
      const { p: i, f: c } = this.wNAF(r, n);
      s = i, o = c;
    }
    return Qt.normalizeZ([s, o])[0];
  }
  toAffine(t) {
    const { x: n, y: r, z: s } = this, o = this.equals(Qt.ZERO);
    t == null && (t = o ? F0 : nc(s));
    const i = t, c = Ue(i * i), a = Ue(c * i), u = Ue(n * c), p = Ue(r * a), d = Ue(s * i);
    if (o)
      return Mt.ZERO;
    if (d !== xn)
      throw new Error("invZ was invalid");
    return new Mt(u, p);
  }
}
Qt.BASE = new Qt(ln.Gx, ln.Gy, xn);
Qt.ZERO = new Qt(Gt, xn, Gt);
function dl(e, t) {
  const n = t.negate();
  return e ? n : t;
}
const kf = /* @__PURE__ */ new WeakMap();
class Mt {
  constructor(t, n) {
    this.x = t, this.y = n;
  }
  _setWindowSize(t) {
    this._WINDOW_SIZE = t, kf.delete(this);
  }
  hasEvenY() {
    return this.y % ri === Gt;
  }
  static fromCompressedHex(t) {
    const n = t.length === 32, r = qr(n ? t : t.subarray(1));
    if (!Kl(r))
      throw new Error("Point is not on curve");
    const s = R0(r);
    let o = Nx(s);
    const i = (o & xn) === xn;
    n ? i && (o = Ue(-o)) : (t[0] & 1) === 1 !== i && (o = Ue(-o));
    const c = new Mt(r, o);
    return c.assertValidity(), c;
  }
  static fromUncompressedHex(t) {
    const n = qr(t.subarray(1, po + 1)), r = qr(t.subarray(po + 1, po * 2 + 1)), s = new Mt(n, r);
    return s.assertValidity(), s;
  }
  static fromHex(t) {
    const n = Fo(t), r = n.length, s = n[0];
    if (r === po)
      return this.fromCompressedHex(n);
    if (r === su && (s === 2 || s === 3))
      return this.fromCompressedHex(n);
    if (r === iu && s === 4)
      return this.fromUncompressedHex(n);
    throw new Error(`Point.fromHex: received invalid point. Expected 32-${su} compressed bytes or ${iu} uncompressed bytes, not ${r}`);
  }
  static fromPrivateKey(t) {
    return Mt.BASE.multiply(zi(t));
  }
  static fromSignature(t, n, r) {
    const { r: s, s: o } = lw(n);
    if (![0, 1, 2, 3].includes(r))
      throw new Error("Cannot recover: invalid recovery bit");
    const i = Ph(Fo(t)), { n: c } = ln, a = r === 2 || r === 3 ? s + c : s, u = nc(a, c), p = Ue(-i * u, c), d = Ue(o * u, c), g = r & 1 ? "03" : "02", b = Mt.fromHex(g + ai(a)), v = Mt.BASE.multiplyAndAddUnsafe(b, p, d);
    if (!v)
      throw new Error("Cannot recover signature: point at infinify");
    return v.assertValidity(), v;
  }
  toRawBytes(t = !1) {
    return ci(this.toHex(t));
  }
  toHex(t = !1) {
    const n = ai(this.x);
    return t ? `${this.hasEvenY() ? "02" : "03"}${n}` : `04${n}${ai(this.y)}`;
  }
  toHexX() {
    return this.toHex(!0).slice(2);
  }
  toRawX() {
    return this.toRawBytes(!0).slice(1);
  }
  assertValidity() {
    const t = "Point is not on elliptic curve", { x: n, y: r } = this;
    if (!Kl(n) || !Kl(r))
      throw new Error(t);
    const s = Ue(r * r), o = R0(n);
    if (Ue(s - o) !== Gt)
      throw new Error(t);
  }
  equals(t) {
    return this.x === t.x && this.y === t.y;
  }
  negate() {
    return new Mt(this.x, Ue(-this.y));
  }
  double() {
    return Qt.fromAffine(this).double().toAffine();
  }
  add(t) {
    return Qt.fromAffine(this).add(Qt.fromAffine(t)).toAffine();
  }
  subtract(t) {
    return this.add(t.negate());
  }
  multiply(t) {
    return Qt.fromAffine(this).multiply(t, this).toAffine();
  }
  multiplyAndAddUnsafe(t, n, r) {
    const s = Qt.fromAffine(this), o = n === Gt || n === xn || this !== Mt.BASE ? s.multiplyUnsafe(n) : s.multiply(n), i = Qt.fromAffine(t).multiplyUnsafe(r), c = o.add(i);
    return c.equals(Qt.ZERO) ? void 0 : c.toAffine();
  }
}
Mt.BASE = new Mt(ln.Gx, ln.Gy);
Mt.ZERO = new Mt(Gt, Gt);
function V0(e) {
  return Number.parseInt(e[0], 16) >= 8 ? "00" + e : e;
}
function G0(e) {
  if (e.length < 2 || e[0] !== 2)
    throw new Error(`Invalid signature integer tag: ${Fa(e)}`);
  const t = e[1], n = e.subarray(2, t + 2);
  if (!t || n.length !== t)
    throw new Error("Invalid signature integer: wrong length");
  if (n[0] === 0 && n[1] <= 127)
    throw new Error("Invalid signature integer: trailing length");
  return { data: qr(n), left: e.subarray(t + 2) };
}
function Lx(e) {
  if (e.length < 2 || e[0] != 48)
    throw new Error(`Invalid signature tag: ${Fa(e)}`);
  if (e[1] !== e.length - 2)
    throw new Error("Invalid signature: incorrect length");
  const { data: t, left: n } = G0(e.subarray(2)), { data: r, left: s } = G0(n);
  if (s.length)
    throw new Error(`Invalid signature: left bytes after parsing: ${Fa(s)}`);
  return { r: t, s: r };
}
class Xr {
  constructor(t, n) {
    this.r = t, this.s = n, this.assertValidity();
  }
  static fromCompact(t) {
    const n = t instanceof Uint8Array, r = "Signature.fromCompact";
    if (typeof t != "string" && !n)
      throw new TypeError(`${r}: Expected string or Uint8Array`);
    const s = n ? Fa(t) : t;
    if (s.length !== 128)
      throw new Error(`${r}: Expected 64-byte hex`);
    return new Xr(au(s.slice(0, 64)), au(s.slice(64, 128)));
  }
  static fromDER(t) {
    const n = t instanceof Uint8Array;
    if (typeof t != "string" && !n)
      throw new TypeError("Signature.fromDER: Expected string or Uint8Array");
    const { r, s } = Lx(n ? t : ci(t));
    return new Xr(r, s);
  }
  static fromHex(t) {
    return this.fromDER(t);
  }
  assertValidity() {
    const { r: t, s: n } = this;
    if (!Ra(t))
      throw new Error("Invalid Signature: r must be 0 < r < n");
    if (!Ra(n))
      throw new Error("Invalid Signature: s must be 0 < s < n");
  }
  hasHighS() {
    const t = ln.n >> xn;
    return this.s > t;
  }
  normalizeS() {
    return this.hasHighS() ? new Xr(this.r, Ue(-this.s, ln.n)) : this;
  }
  toDERRawBytes() {
    return ci(this.toDERHex());
  }
  toDERHex() {
    const t = V0(mc(this.s)), n = V0(mc(this.r)), r = t.length / 2, s = n.length / 2, o = mc(r), i = mc(s);
    return `30${mc(s + r + 4)}02${i}${n}02${o}${t}`;
  }
  toRawBytes() {
    return this.toDERRawBytes();
  }
  toHex() {
    return this.toDERHex();
  }
  toCompactRawBytes() {
    return ci(this.toCompactHex());
  }
  toCompactHex() {
    return ai(this.r) + ai(this.s);
  }
}
function ti(...e) {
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
const Cx = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Fa(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Expected Uint8Array");
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += Cx[e[n]];
  return t;
}
const Tx = BigInt("0x10000000000000000000000000000000000000000000000000000000000000000");
function ai(e) {
  if (typeof e != "bigint")
    throw new Error("Expected bigint");
  if (!(Gt <= e && e < Tx))
    throw new Error("Expected number 0 <= n < 2^256");
  return e.toString(16).padStart(64, "0");
}
function ja(e) {
  const t = ci(ai(e));
  if (t.length !== 32)
    throw new Error("Error: expected 32 bytes");
  return t;
}
function mc(e) {
  const t = e.toString(16);
  return t.length & 1 ? `0${t}` : t;
}
function au(e) {
  if (typeof e != "string")
    throw new TypeError("hexToNumber: expected string, got " + typeof e);
  return BigInt(`0x${e}`);
}
function ci(e) {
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
function qr(e) {
  return au(Fa(e));
}
function Fo(e) {
  return e instanceof Uint8Array ? Uint8Array.from(e) : ci(e);
}
function X0(e) {
  if (typeof e == "number" && Number.isSafeInteger(e) && e > 0)
    return BigInt(e);
  if (typeof e == "bigint" && Ra(e))
    return e;
  throw new TypeError("Expected valid private scalar: 0 < scalar < curve.n");
}
function Ue(e, t = ln.P) {
  const n = e % t;
  return n >= Gt ? n : t + n;
}
function Jr(e, t) {
  const { P: n } = ln;
  let r = e;
  for (; t-- > Gt; )
    r *= r, r %= n;
  return r;
}
function Nx(e) {
  const { P: t } = ln, n = BigInt(6), r = BigInt(11), s = BigInt(22), o = BigInt(23), i = BigInt(44), c = BigInt(88), a = e * e * e % t, u = a * a * e % t, p = Jr(u, $c) * u % t, d = Jr(p, $c) * u % t, g = Jr(d, ri) * a % t, b = Jr(g, r) * g % t, v = Jr(b, s) * b % t, y = Jr(v, i) * v % t, $ = Jr(y, c) * y % t, U = Jr($, i) * v % t, R = Jr(U, $c) * u % t, A = Jr(R, o) * b % t, M = Jr(A, n) * a % t, H = Jr(M, ri);
  if (H * H % t !== e)
    throw new Error("Cannot find square root");
  return H;
}
function nc(e, t = ln.P) {
  if (e === Gt || t <= Gt)
    throw new Error(`invert: expected positive integers, got n=${e} mod=${t}`);
  let n = Ue(e, t), r = t, s = Gt, o = xn;
  for (; n !== Gt; ) {
    const c = r / n, a = r % n, u = s - o * c;
    r = n, n = a, s = o, o = u;
  }
  if (r !== xn)
    throw new Error("invert: does not exist");
  return Ue(s, t);
}
function Bx(e, t = ln.P) {
  const n = new Array(e.length), r = e.reduce((o, i, c) => i === Gt ? o : (n[c] = o, Ue(o * i, t)), xn), s = nc(r, t);
  return e.reduceRight((o, i, c) => i === Gt ? o : (n[c] = Ue(o * n[c], t), Ue(o * i, t)), s), n;
}
function Mx(e) {
  const t = e.length * 8 - Ri * 8, n = qr(e);
  return t > 0 ? n >> BigInt(t) : n;
}
function Ph(e, t = !1) {
  const n = Mx(e);
  if (t)
    return n;
  const { n: r } = ln;
  return n >= r ? n - r : n;
}
let _a, Ic;
class aw {
  constructor(t, n) {
    if (this.hashLen = t, this.qByteLen = n, typeof t != "number" || t < 2)
      throw new Error("hashLen must be a number");
    if (typeof n != "number" || n < 2)
      throw new Error("qByteLen must be a number");
    this.v = new Uint8Array(t).fill(1), this.k = new Uint8Array(t).fill(0), this.counter = 0;
  }
  hmac(...t) {
    return On.hmacSha256(this.k, ...t);
  }
  hmacSync(...t) {
    return Ic(this.k, ...t);
  }
  checkSync() {
    if (typeof Ic != "function")
      throw new _h("hmacSha256Sync needs to be set");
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
    return ti(...n);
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
    return ti(...n);
  }
}
function Ra(e) {
  return Gt < e && e < ln.n;
}
function Kl(e) {
  return Gt < e && e < ln.P;
}
function cw(e, t, n, r = !0) {
  const { n: s } = ln, o = Ph(e, !0);
  if (!Ra(o))
    return;
  const i = nc(o, s), c = Mt.BASE.multiply(o), a = Ue(c.x, s);
  if (a === Gt)
    return;
  const u = Ue(i * Ue(t + n * a, s), s);
  if (u === Gt)
    return;
  let p = new Xr(a, u), d = (c.x === p.r ? 0 : 2) | Number(c.y & xn);
  return r && p.hasHighS() && (p = p.normalizeS(), d ^= 1), { sig: p, recovery: d };
}
function zi(e) {
  let t;
  if (typeof e == "bigint")
    t = e;
  else if (typeof e == "number" && Number.isSafeInteger(e) && e > 0)
    t = BigInt(e);
  else if (typeof e == "string") {
    if (e.length !== 2 * Ri)
      throw new Error("Expected 32 bytes of private key");
    t = au(e);
  } else if (e instanceof Uint8Array) {
    if (e.length !== Ri)
      throw new Error("Expected 32 bytes of private key");
    t = qr(e);
  } else
    throw new TypeError("Expected valid private key");
  if (!Ra(t))
    throw new Error("Expected private key: 0 < key < n");
  return t;
}
function Hh(e) {
  return e instanceof Mt ? (e.assertValidity(), e) : Mt.fromHex(e);
}
function lw(e) {
  if (e instanceof Xr)
    return e.assertValidity(), e;
  try {
    return Xr.fromDER(e);
  } catch {
    return Xr.fromCompact(e);
  }
}
function Yc(e, t = !1) {
  return Mt.fromPrivateKey(e).toRawBytes(t);
}
function _x(e, t, n, r = !1) {
  return Mt.fromSignature(e, t, n).toRawBytes(r);
}
function q0(e) {
  const t = e instanceof Uint8Array, n = typeof e == "string", r = (t || n) && e.length;
  return t ? r === su || r === iu : n ? r === su * 2 || r === iu * 2 : e instanceof Mt;
}
function Uh(e, t, n = !1) {
  if (q0(e))
    throw new TypeError("getSharedSecret: first arg must be private key");
  if (!q0(t))
    throw new TypeError("getSharedSecret: second arg must be public key");
  const r = Hh(t);
  return r.assertValidity(), r.multiply(zi(e)).toRawBytes(n);
}
function uw(e) {
  const t = e.length > po ? e.slice(0, po) : e;
  return qr(t);
}
function Px(e) {
  const t = uw(e), n = Ue(t, ln.n);
  return dw(n < Gt ? t : n);
}
function dw(e) {
  return ja(e);
}
function fw(e, t, n) {
  if (e == null)
    throw new Error(`sign: expected valid message hash, not "${e}"`);
  const r = Fo(e), s = zi(t), o = [dw(s), Px(r)];
  if (n != null) {
    n === !0 && (n = On.randomBytes(po));
    const a = Fo(n);
    if (a.length !== po)
      throw new Error(`sign: Expected ${po} bytes of extra data`);
    o.push(a);
  }
  const i = ti(...o), c = uw(r);
  return { seed: i, m: c, d: s };
}
function hw(e, t) {
  const { sig: n, recovery: r } = e, { der: s, recovered: o } = Object.assign({ canonical: !0, der: !0 }, t), i = s ? n.toDERRawBytes() : n.toCompactRawBytes();
  return o ? [i, r] : i;
}
async function Hx(e, t, n = {}) {
  const { seed: r, m: s, d: o } = fw(e, t, n.extraEntropy), i = new aw(iw, Ri);
  await i.reseed(r);
  let c;
  for (; !(c = cw(await i.generate(), s, o, n.canonical)); )
    await i.reseed();
  return hw(c, n);
}
function Uu(e, t, n = {}) {
  const { seed: r, m: s, d: o } = fw(e, t, n.extraEntropy), i = new aw(iw, Ri);
  i.reseedSync(r);
  let c;
  for (; !(c = cw(i.generateSync(), s, o, n.canonical)); )
    i.reseedSync();
  return hw(c, n);
}
const Ux = { strict: !0 };
function Ox(e, t, n, r = Ux) {
  let s;
  try {
    s = lw(e), t = Fo(t);
  } catch {
    return !1;
  }
  const { r: o, s: i } = s;
  if (r.strict && s.hasHighS())
    return !1;
  const c = Ph(t);
  let a;
  try {
    a = Hh(n);
  } catch {
    return !1;
  }
  const { n: u } = ln, p = nc(i, u), d = Ue(c * p, u), g = Ue(o * p, u), b = Mt.BASE.multiplyAndAddUnsafe(a, d, g);
  return b ? Ue(b.x, u) === o : !1;
}
function cu(e) {
  return Ue(qr(e), ln.n);
}
class za {
  constructor(t, n) {
    this.r = t, this.s = n, this.assertValidity();
  }
  static fromHex(t) {
    const n = Fo(t);
    if (n.length !== 64)
      throw new TypeError(`SchnorrSignature.fromHex: expected 64 bytes, not ${n.length}`);
    const r = qr(n.subarray(0, 32)), s = qr(n.subarray(32, 64));
    return new za(r, s);
  }
  assertValidity() {
    const { r: t, s: n } = this;
    if (!Kl(t) || !Ra(n))
      throw new Error("Invalid signature");
  }
  toHex() {
    return ai(this.r) + ai(this.s);
  }
  toRawBytes() {
    return ci(this.toHex());
  }
}
function Dx(e) {
  return Mt.fromPrivateKey(e).toRawX();
}
class pw {
  constructor(t, n, r = On.randomBytes()) {
    if (t == null)
      throw new TypeError(`sign: Expected valid message, not "${t}"`);
    this.m = Fo(t);
    const { x: s, scalar: o } = this.getScalar(zi(n));
    if (this.px = s, this.d = o, this.rand = Fo(r), this.rand.length !== 32)
      throw new TypeError("sign: Expected 32 bytes of aux randomness");
  }
  getScalar(t) {
    const n = Mt.fromPrivateKey(t), r = n.hasEvenY() ? t : ln.n - t;
    return { point: n, scalar: r, x: n.toRawX() };
  }
  initNonce(t, n) {
    return ja(t ^ qr(n));
  }
  finalizeNonce(t) {
    const n = Ue(qr(t), ln.n);
    if (n === Gt)
      throw new Error("sign: Creation of signature failed. k is zero");
    const { point: r, x: s, scalar: o } = this.getScalar(n);
    return { R: r, rx: s, k: o };
  }
  finalizeSig(t, n, r, s) {
    return new za(t.x, Ue(n + r * s, ln.n)).toRawBytes();
  }
  error() {
    throw new Error("sign: Invalid signature produced");
  }
  async calc() {
    const { m: t, d: n, px: r, rand: s } = this, o = On.taggedHash, i = this.initNonce(n, await o(Qs.aux, s)), { R: c, rx: a, k: u } = this.finalizeNonce(await o(Qs.nonce, i, r, t)), p = cu(await o(Qs.challenge, a, r, t)), d = this.finalizeSig(c, u, p, n);
    return await mw(d, t, r) || this.error(), d;
  }
  calcSync() {
    const { m: t, d: n, px: r, rand: s } = this, o = On.taggedHashSync, i = this.initNonce(n, o(Qs.aux, s)), { R: c, rx: a, k: u } = this.finalizeNonce(o(Qs.nonce, i, r, t)), p = cu(o(Qs.challenge, a, r, t)), d = this.finalizeSig(c, u, p, n);
    return ww(d, t, r) || this.error(), d;
  }
}
async function Fx(e, t, n) {
  return new pw(e, t, n).calc();
}
function jx(e, t, n) {
  return new pw(e, t, n).calcSync();
}
function gw(e, t, n) {
  const r = e instanceof za, s = r ? e : za.fromHex(e);
  return r && s.assertValidity(), {
    ...s,
    m: Fo(t),
    P: Hh(n)
  };
}
function yw(e, t, n, r) {
  const s = Mt.BASE.multiplyAndAddUnsafe(t, zi(n), Ue(-r, ln.n));
  return !(!s || !s.hasEvenY() || s.x !== e);
}
async function mw(e, t, n) {
  try {
    const { r, s, m: o, P: i } = gw(e, t, n), c = cu(await On.taggedHash(Qs.challenge, ja(r), i.toRawX(), o));
    return yw(r, i, s, c);
  } catch {
    return !1;
  }
}
function ww(e, t, n) {
  try {
    const { r, s, m: o, P: i } = gw(e, t, n), c = cu(On.taggedHashSync(Qs.challenge, ja(r), i.toRawX(), o));
    return yw(r, i, s, c);
  } catch (r) {
    if (r instanceof _h)
      throw r;
    return !1;
  }
}
const Rx = {
  Signature: za,
  getPublicKey: Dx,
  sign: Fx,
  verify: mw,
  signSync: jx,
  verifySync: ww
};
Mt.BASE._setWindowSize(8);
const Ur = {
  node: sw,
  web: typeof self == "object" && "crypto" in self ? self.crypto : void 0
}, Qs = {
  challenge: "BIP0340/challenge",
  aux: "BIP0340/aux",
  nonce: "BIP0340/nonce"
}, fl = {}, On = {
  bytesToHex: Fa,
  hexToBytes: ci,
  concatBytes: ti,
  mod: Ue,
  invert: nc,
  isValidPrivateKey(e) {
    try {
      return zi(e), !0;
    } catch {
      return !1;
    }
  },
  _bigintTo32Bytes: ja,
  _normalizePrivateKey: zi,
  hashToPrivateKey: (e) => {
    e = Fo(e);
    const t = Ri + 8;
    if (e.length < t || e.length > 1024)
      throw new Error("Expected valid bytes of private key as per FIPS 186");
    const n = Ue(qr(e), ln.n - xn) + xn;
    return ja(n);
  },
  randomBytes: (e = 32) => {
    if (Ur.web)
      return Ur.web.getRandomValues(new Uint8Array(e));
    if (Ur.node) {
      const { randomBytes: t } = Ur.node;
      return Uint8Array.from(t(e));
    } else
      throw new Error("The environment doesn't have randomBytes function");
  },
  randomPrivateKey: () => On.hashToPrivateKey(On.randomBytes(Ri + 8)),
  precompute(e = 8, t = Mt.BASE) {
    const n = t === Mt.BASE ? t : new Mt(t.x, t.y);
    return n._setWindowSize(e), n.multiply($c), n;
  },
  sha256: async (...e) => {
    if (Ur.web) {
      const t = await Ur.web.subtle.digest("SHA-256", ti(...e));
      return new Uint8Array(t);
    } else if (Ur.node) {
      const { createHash: t } = Ur.node, n = t("sha256");
      return e.forEach((r) => n.update(r)), Uint8Array.from(n.digest());
    } else
      throw new Error("The environment doesn't have sha256 function");
  },
  hmacSha256: async (e, ...t) => {
    if (Ur.web) {
      const n = await Ur.web.subtle.importKey("raw", e, { name: "HMAC", hash: { name: "SHA-256" } }, !1, ["sign"]), r = ti(...t), s = await Ur.web.subtle.sign("HMAC", n, r);
      return new Uint8Array(s);
    } else if (Ur.node) {
      const { createHmac: n } = Ur.node, r = n("sha256", e);
      return t.forEach((s) => r.update(s)), Uint8Array.from(r.digest());
    } else
      throw new Error("The environment doesn't have hmac-sha256 function");
  },
  sha256Sync: void 0,
  hmacSha256Sync: void 0,
  taggedHash: async (e, ...t) => {
    let n = fl[e];
    if (n === void 0) {
      const r = await On.sha256(Uint8Array.from(e, (s) => s.charCodeAt(0)));
      n = ti(r, r), fl[e] = n;
    }
    return On.sha256(n, ...t);
  },
  taggedHashSync: (e, ...t) => {
    if (typeof _a != "function")
      throw new _h("sha256Sync is undefined, you need to set it");
    let n = fl[e];
    if (n === void 0) {
      const r = _a(Uint8Array.from(e, (s) => s.charCodeAt(0)));
      n = ti(r, r), fl[e] = n;
    }
    return _a(n, ...t);
  },
  _JacobianPoint: Qt
};
Object.defineProperties(On, {
  sha256Sync: {
    configurable: !1,
    get() {
      return _a;
    },
    set(e) {
      _a || (_a = e);
    }
  },
  hmacSha256Sync: {
    configurable: !1,
    get() {
      return Ic;
    },
    set(e) {
      Ic || (Ic = e);
    }
  }
});
const zx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CURVE: ln,
  Point: Mt,
  Signature: Xr,
  getPublicKey: Yc,
  getSharedSecret: Uh,
  recoverPublicKey: _x,
  schnorr: Rx,
  sign: Hx,
  signSync: Uu,
  utils: On,
  verify: Ox
}, Symbol.toStringTag, { value: "Module" }));
var Kc = {};
Kc.byteLength = Yx;
var Vx = Kc.toByteArray = Wx, Gx = Kc.fromByteArray = Qx, Mo = [], Qr = [], Xx = typeof Uint8Array < "u" ? Uint8Array : Array, Ed = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var wa = 0, qx = Ed.length; wa < qx; ++wa)
  Mo[wa] = Ed[wa], Qr[Ed.charCodeAt(wa)] = wa;
Qr[45] = 62;
Qr[95] = 63;
function bw(e) {
  var t = e.length;
  if (t % 4 > 0)
    throw new Error("Invalid string. Length must be a multiple of 4");
  var n = e.indexOf("=");
  n === -1 && (n = t);
  var r = n === t ? 0 : 4 - n % 4;
  return [n, r];
}
function Yx(e) {
  var t = bw(e), n = t[0], r = t[1];
  return (n + r) * 3 / 4 - r;
}
function Kx(e, t, n) {
  return (t + n) * 3 / 4 - n;
}
function Wx(e) {
  var t, n = bw(e), r = n[0], s = n[1], o = new Xx(Kx(e, r, s)), i = 0, c = s > 0 ? r - 4 : r, a;
  for (a = 0; a < c; a += 4)
    t = Qr[e.charCodeAt(a)] << 18 | Qr[e.charCodeAt(a + 1)] << 12 | Qr[e.charCodeAt(a + 2)] << 6 | Qr[e.charCodeAt(a + 3)], o[i++] = t >> 16 & 255, o[i++] = t >> 8 & 255, o[i++] = t & 255;
  return s === 2 && (t = Qr[e.charCodeAt(a)] << 2 | Qr[e.charCodeAt(a + 1)] >> 4, o[i++] = t & 255), s === 1 && (t = Qr[e.charCodeAt(a)] << 10 | Qr[e.charCodeAt(a + 1)] << 4 | Qr[e.charCodeAt(a + 2)] >> 2, o[i++] = t >> 8 & 255, o[i++] = t & 255), o;
}
function Jx(e) {
  return Mo[e >> 18 & 63] + Mo[e >> 12 & 63] + Mo[e >> 6 & 63] + Mo[e & 63];
}
function Zx(e, t, n) {
  for (var r, s = [], o = t; o < n; o += 3)
    r = (e[o] << 16 & 16711680) + (e[o + 1] << 8 & 65280) + (e[o + 2] & 255), s.push(Jx(r));
  return s.join("");
}
function Qx(e) {
  for (var t, n = e.length, r = n % 3, s = [], o = 16383, i = 0, c = n - r; i < c; i += o)
    s.push(Zx(e, i, i + o > c ? c : i + o));
  return r === 1 ? (t = e[n - 1], s.push(
    Mo[t >> 2] + Mo[t << 4 & 63] + "=="
  )) : r === 2 && (t = (e[n - 2] << 8) + e[n - 1], s.push(
    Mo[t >> 10] + Mo[t >> 4 & 63] + Mo[t << 2 & 63] + "="
  )), s.join("");
}
function ev() {
  return typeof crypto < "u" && typeof crypto.subtle < "u";
}
const tv = 'Crypto lib not found. Either the WebCrypto "crypto.subtle" or Node.js "crypto" module must be available.';
async function nv() {
  if (ev())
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
    throw new Error(tv);
  }
}
class rv {
  constructor(t, n) {
    this.createCipher = t, this.createDecipher = n;
  }
  async encrypt(t, n, r, s) {
    if (t !== "aes-128-cbc" && t !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${t}"`);
    const o = this.createCipher(t, n, r), i = new Uint8Array(Do(o.update(s), o.final()));
    return Promise.resolve(i);
  }
  async decrypt(t, n, r, s) {
    if (t !== "aes-128-cbc" && t !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${t}"`);
    const o = this.createDecipher(t, n, r), i = new Uint8Array(Do(o.update(s), o.final()));
    return Promise.resolve(i);
  }
}
class ov {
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
    const c = await this.subtleCrypto.importKey("raw", n, { name: o, length: i }, !1, ["encrypt"]), a = await this.subtleCrypto.encrypt({ name: o, iv: r }, c, s);
    return new Uint8Array(a);
  }
  async decrypt(t, n, r, s) {
    let o, i;
    if (t === "aes-128-cbc")
      o = "AES-CBC", i = 128;
    else if (t === "aes-256-cbc")
      o = "AES-CBC", i = 256;
    else
      throw new Error(`Unsupported cipher algorithm "${t}"`);
    const c = await this.subtleCrypto.importKey("raw", n, { name: o, length: i }, !1, ["decrypt"]), a = await this.subtleCrypto.decrypt({ name: o, iv: r }, c, s);
    return new Uint8Array(a);
  }
}
async function Sw() {
  const e = await nv();
  return e.name === "subtleCrypto" ? new ov(e.lib) : new rv(e.lib.createCipheriv, e.lib.createDecipheriv);
}
function sv(e) {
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
  var i = e.length, c = e.charAt(0), a = Math.log(i) / Math.log(256), u = Math.log(256) / Math.log(i);
  function p(b) {
    if (b instanceof Uint8Array || (ArrayBuffer.isView(b) ? b = new Uint8Array(b.buffer, b.byteOffset, b.byteLength) : Array.isArray(b) && (b = Uint8Array.from(b))), !(b instanceof Uint8Array))
      throw new TypeError("Expected Uint8Array");
    if (b.length === 0)
      return "";
    for (var v = 0, y = 0, $ = 0, U = b.length; $ !== U && b[$] === 0; )
      $++, v++;
    for (var R = (U - $) * u + 1 >>> 0, A = new Uint8Array(R); $ !== U; ) {
      for (var M = b[$], H = 0, Q = R - 1; (M !== 0 || H < y) && Q !== -1; Q--, H++)
        M += 256 * A[Q] >>> 0, A[Q] = M % i >>> 0, M = M / i >>> 0;
      if (M !== 0)
        throw new Error("Non-zero carry");
      y = H, $++;
    }
    for (var ie = R - y; ie !== R && A[ie] === 0; )
      ie++;
    for (var ee = c.repeat(v); ie < R; ++ie)
      ee += e.charAt(A[ie]);
    return ee;
  }
  function d(b) {
    if (typeof b != "string")
      throw new TypeError("Expected String");
    if (b.length === 0)
      return new Uint8Array();
    for (var v = 0, y = 0, $ = 0; b[v] === c; )
      y++, v++;
    for (var U = (b.length - v) * a + 1 >>> 0, R = new Uint8Array(U); b[v]; ) {
      var A = b.charCodeAt(v);
      if (A > 255)
        return;
      var M = t[A];
      if (M === 255)
        return;
      for (var H = 0, Q = U - 1; (M !== 0 || H < $) && Q !== -1; Q--, H++)
        M += i * R[Q] >>> 0, R[Q] = M % 256 >>> 0, M = M / 256 >>> 0;
      if (M !== 0)
        throw new Error("Non-zero carry");
      $ = H, v++;
    }
    for (var ie = U - $; ie !== U && R[ie] === 0; )
      ie++;
    for (var ee = new Uint8Array(y + (U - ie)), q = y; ie !== U; )
      ee[q++] = R[ie++];
    return ee;
  }
  function g(b) {
    var v = d(b);
    if (v)
      return v;
    throw new Error("Non-base" + i + " character");
  }
  return {
    encode: p,
    decodeUnsafe: d,
    decode: g
  };
}
var xw = sv;
const iv = xw, av = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var cv = iv(av);
const lv = /* @__PURE__ */ Vm(cv), uv = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), vw = Uint8Array.from({ length: 16 }, (e, t) => t), dv = vw.map((e) => (9 * e + 5) % 16);
let Oh = [vw], Dh = [dv];
for (let e = 0; e < 4; e++)
  for (let t of [Oh, Dh])
    t.push(t[e].map((n) => uv[n]));
const kw = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), fv = Oh.map((e, t) => e.map((n) => kw[t][n])), hv = Dh.map((e, t) => e.map((n) => kw[t][n])), pv = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), gv = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), hl = (e, t) => e << t | e >>> 32 - t;
function Y0(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const pl = new Uint32Array(16);
let yv = class extends Mh {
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
    for (let b = 0; b < 16; b++, n += 4)
      pl[b] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, a = c, u = this.h3 | 0, p = u, d = this.h4 | 0, g = d;
    for (let b = 0; b < 5; b++) {
      const v = 4 - b, y = pv[b], $ = gv[b], U = Oh[b], R = Dh[b], A = fv[b], M = hv[b];
      for (let H = 0; H < 16; H++) {
        const Q = hl(r + Y0(b, o, c, u) + pl[U[H]] + y, A[H]) + d | 0;
        r = d, d = u, u = hl(c, 10) | 0, c = o, o = Q;
      }
      for (let H = 0; H < 16; H++) {
        const Q = hl(s + Y0(v, i, a, p) + pl[R[H]] + $, M[H]) + g | 0;
        s = g, g = p, p = hl(a, 10) | 0, a = i, i = Q;
      }
    }
    this.set(this.h1 + c + p | 0, this.h2 + u + g | 0, this.h3 + d + s | 0, this.h4 + r + i | 0, this.h0 + o + a | 0);
  }
  roundClean() {
    pl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const mv = na(() => new yv());
function wv(e) {
  return mv(e);
}
const gl = BigInt(2 ** 32 - 1), Af = BigInt(32);
function Aw(e, t = !1) {
  return t ? { h: Number(e & gl), l: Number(e >> Af & gl) } : { h: Number(e >> Af & gl) | 0, l: Number(e & gl) | 0 };
}
function bv(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = Aw(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const Sv = (e, t) => BigInt(e >>> 0) << Af | BigInt(t >>> 0), xv = (e, t, n) => e >>> n, vv = (e, t, n) => e << 32 - n | t >>> n, kv = (e, t, n) => e >>> n | t << 32 - n, Av = (e, t, n) => e << 32 - n | t >>> n, Ev = (e, t, n) => e << 64 - n | t >>> n - 32, $v = (e, t, n) => e >>> n - 32 | t << 64 - n, Iv = (e, t) => t, Lv = (e, t) => e, Cv = (e, t, n) => e << n | t >>> 32 - n, Tv = (e, t, n) => t << n | e >>> 32 - n, Nv = (e, t, n) => t << n - 32 | e >>> 64 - n, Bv = (e, t, n) => e << n - 32 | t >>> 64 - n;
function Mv(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const _v = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), Pv = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, Hv = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), Uv = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, Ov = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), Dv = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, kt = {
  fromBig: Aw,
  split: bv,
  toBig: Sv,
  shrSH: xv,
  shrSL: vv,
  rotrSH: kv,
  rotrSL: Av,
  rotrBH: Ev,
  rotrBL: $v,
  rotr32H: Iv,
  rotr32L: Lv,
  rotlSH: Cv,
  rotlSL: Tv,
  rotlBH: Nv,
  rotlBL: Bv,
  add: Mv,
  add3L: _v,
  add3H: Pv,
  add4L: Hv,
  add4H: Uv,
  add5H: Dv,
  add5L: Ov
}, [Fv, jv] = kt.split([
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
].map((e) => BigInt(e))), Cs = new Uint32Array(80), Ts = new Uint32Array(80);
let Ou = class extends Mh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: u, El: p, Fh: d, Fl: g, Gh: b, Gl: v, Hh: y, Hl: $ } = this;
    return [t, n, r, s, o, i, c, a, u, p, d, g, b, v, y, $];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, a, u, p, d, g, b, v, y, $) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = u | 0, this.El = p | 0, this.Fh = d | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = v | 0, this.Hh = y | 0, this.Hl = $ | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Cs[A] = t.getUint32(n), Ts[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const M = Cs[A - 15] | 0, H = Ts[A - 15] | 0, Q = kt.rotrSH(M, H, 1) ^ kt.rotrSH(M, H, 8) ^ kt.shrSH(M, H, 7), ie = kt.rotrSL(M, H, 1) ^ kt.rotrSL(M, H, 8) ^ kt.shrSL(M, H, 7), ee = Cs[A - 2] | 0, q = Ts[A - 2] | 0, S = kt.rotrSH(ee, q, 19) ^ kt.rotrBH(ee, q, 61) ^ kt.shrSH(ee, q, 6), T = kt.rotrSL(ee, q, 19) ^ kt.rotrBL(ee, q, 61) ^ kt.shrSL(ee, q, 6), F = kt.add4L(ie, T, Ts[A - 7], Ts[A - 16]), L = kt.add4H(F, Q, S, Cs[A - 7], Cs[A - 16]);
      Cs[A] = L | 0, Ts[A] = F | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: u, Dl: p, Eh: d, El: g, Fh: b, Fl: v, Gh: y, Gl: $, Hh: U, Hl: R } = this;
    for (let A = 0; A < 80; A++) {
      const M = kt.rotrSH(d, g, 14) ^ kt.rotrSH(d, g, 18) ^ kt.rotrBH(d, g, 41), H = kt.rotrSL(d, g, 14) ^ kt.rotrSL(d, g, 18) ^ kt.rotrBL(d, g, 41), Q = d & b ^ ~d & y, ie = g & v ^ ~g & $, ee = kt.add5L(R, H, ie, jv[A], Ts[A]), q = kt.add5H(ee, U, M, Q, Fv[A], Cs[A]), S = ee | 0, T = kt.rotrSH(r, s, 28) ^ kt.rotrBH(r, s, 34) ^ kt.rotrBH(r, s, 39), F = kt.rotrSL(r, s, 28) ^ kt.rotrBL(r, s, 34) ^ kt.rotrBL(r, s, 39), L = r & o ^ r & c ^ o & c, V = s & i ^ s & a ^ i & a;
      U = y | 0, R = $ | 0, y = b | 0, $ = v | 0, b = d | 0, v = g | 0, { h: d, l: g } = kt.add(u | 0, p | 0, q | 0, S | 0), u = c | 0, p = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const J = kt.add3L(S, F, V);
      r = kt.add3H(J, q, T, L), s = J | 0;
    }
    ({ h: r, l: s } = kt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = kt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = kt.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: u, l: p } = kt.add(this.Dh | 0, this.Dl | 0, u | 0, p | 0), { h: d, l: g } = kt.add(this.Eh | 0, this.El | 0, d | 0, g | 0), { h: b, l: v } = kt.add(this.Fh | 0, this.Fl | 0, b | 0, v | 0), { h: y, l: $ } = kt.add(this.Gh | 0, this.Gl | 0, y | 0, $ | 0), { h: U, l: R } = kt.add(this.Hh | 0, this.Hl | 0, U | 0, R | 0), this.set(r, s, o, i, c, a, u, p, d, g, b, v, y, $, U, R);
  }
  roundClean() {
    Cs.fill(0), Ts.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, Rv = class extends Ou {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, zv = class extends Ou {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, Vv = class extends Ou {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
const Gv = na(() => new Ou());
na(() => new Rv());
na(() => new zv());
na(() => new Vv());
function Ew(e) {
  return Da(e);
}
function Xv(e) {
  return Gv(e);
}
const qv = 0;
On.hmacSha256Sync = (e, ...t) => {
  const n = Hu.create(Da, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function Yv() {
  return ot(On.randomPrivateKey());
}
function Kv(e) {
  const t = Da(Da(e));
  return lv.encode(Do(e, t).slice(0, e.length + 4));
}
function Wv(e, t) {
  return Kv(Do(new Uint8Array([e]), t.slice(0, 20)));
}
function $w(e, t = qv) {
  const n = typeof e == "string" ? Kt(e) : e, r = wv(Ew(n));
  return Wv(t, r);
}
function Iw(e) {
  const t = Nh(e);
  return ot(Yc(t.slice(0, 32), !0));
}
On.hmacSha256Sync = (e, ...t) => {
  const n = Hu.create(Da, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
var lu;
(function(e) {
  e.InvalidFormat = "InvalidFormat", e.IsNotPoint = "IsNotPoint";
})(lu || (lu = {}));
async function Jv(e, t, n) {
  return await (await Sw()).encrypt("aes-256-cbc", t, e, n);
}
async function Zv(e, t, n) {
  return await (await Sw()).decrypt("aes-256-cbc", t, e, n);
}
function Lw(e, t) {
  return Hu(Da, e, t);
}
function Qv(e, t) {
  if (e.length !== t.length)
    return !1;
  let n = 0;
  for (let r = 0; r < e.length; r++)
    n |= e[r] ^ t[r];
  return n === 0;
}
function Cw(e) {
  const t = Xv(e);
  return {
    encryptionKey: t.slice(0, 32),
    hmacKey: t.slice(32)
  };
}
function ek(e) {
  return e.match(/^[0-9a-f]+$/i) !== null;
}
function tk(e) {
  const t = {
    result: !1,
    reason_data: "Invalid public key format",
    reason: lu.InvalidFormat
  }, n = {
    result: !1,
    reason_data: "Public key is not a point",
    reason: lu.IsNotPoint
  };
  if (e.length !== 66 && e.length !== 130)
    return t;
  const r = e.slice(0, 2);
  if (e.length === 130 && r !== "04" || e.length === 66 && r !== "02" && r !== "03" || !ek(e))
    return t;
  try {
    return Mt.fromHex(e).assertValidity(), {
      result: !0,
      reason_data: null,
      reason: null
    };
  } catch {
    return n;
  }
}
async function nk(e, t, n, r) {
  const s = tk(e);
  if (!s.result)
    throw s;
  const o = On.randomPrivateKey(), i = Yc(o, !0);
  let c = Uh(o, e, !0);
  c = c.slice(1);
  const a = Cw(c), u = On.randomBytes(16), p = await Jv(u, a.encryptionKey, t), d = Do(u, i, p), g = Lw(a.hmacKey, d);
  let b;
  if (!r || r === "hex")
    b = ot(p);
  else if (r === "base64")
    b = Gx(p);
  else
    throw new Error(`Unexpected cipherTextEncoding "${r}"`);
  const v = {
    iv: ot(u),
    ephemeralPK: ot(i),
    cipherText: b,
    mac: ot(g),
    wasString: n
  };
  return r && r !== "hex" && (v.cipherTextEncoding = r), v;
}
async function Tw(e, t) {
  if (!t.ephemeralPK)
    throw new H0("Unable to get public key from cipher object. You might be trying to decrypt an unencrypted object.");
  const n = t.ephemeralPK;
  let r = Uh(e, n, !0);
  r = r.slice(1);
  const s = Cw(r), o = Kt(t.iv);
  let i;
  if (!t.cipherTextEncoding || t.cipherTextEncoding === "hex")
    i = Kt(t.cipherText);
  else if (t.cipherTextEncoding === "base64")
    i = Vx(t.cipherText);
  else
    throw new Error(`Unexpected cipherTextEncoding "${t.cipherText}"`);
  const c = Do(o, Kt(n), i), a = Lw(s.hmacKey, c), u = Kt(t.mac);
  if (!Qv(u, a))
    throw new H0("Decryption failed: failure in MAC check");
  const p = await Zv(o, s.encryptionKey, i);
  return t.wasString ? qc(p) : p;
}
function rk(e, t) {
  const n = typeof t == "string" ? ta(t) : t, r = Iw(e), s = Ew(n), o = Uu(s, e);
  return {
    signature: ot(o),
    publicKey: r
  };
}
async function ok(e, t) {
  const n = Object.assign({}, t);
  let r;
  if (!n.publicKey) {
    if (!n.privateKey)
      throw new Error("Either public key or private key must be supplied for encryption.");
    n.publicKey = Iw(n.privateKey);
  }
  const s = typeof n.wasString == "boolean" ? n.wasString : typeof e == "string", o = typeof e == "string" ? ta(e) : e, i = await nk(n.publicKey, o, s, n.cipherTextEncoding);
  let c = JSON.stringify(i);
  if (n.sign) {
    typeof n.sign == "string" ? r = n.sign : r || (r = n.privateKey);
    const a = rk(r, c), u = {
      signature: a.signature,
      publicKey: a.publicKey,
      cipherText: c
    };
    c = JSON.stringify(u);
  }
  return c;
}
function sk(e, t) {
  const n = Object.assign({}, t);
  if (!n.privateKey)
    throw new Error("Private key is required for decryption.");
  try {
    const r = JSON.parse(e);
    return Tw(n.privateKey, r);
  } catch (r) {
    throw r instanceof SyntaxError ? new Error("Failed to parse encrypted content JSON. The content may not be encrypted. If using getFile, try passing { decrypt: false }.") : r;
  }
}
var rr = {}, Va = {}, xr = {};
Object.defineProperty(xr, "__esModule", { value: !0 });
xr.decode = xr.encode = xr.unescape = xr.escape = xr.pad = void 0;
const Nw = Kc;
function Fh(e) {
  return `${e}${"=".repeat(4 - (e.length % 4 || 4))}`;
}
xr.pad = Fh;
function Bw(e) {
  return e.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
xr.escape = Bw;
function Mw(e) {
  return Fh(e).replace(/-/g, "+").replace(/_/g, "/");
}
xr.unescape = Mw;
function ik(e) {
  return Bw((0, Nw.fromByteArray)(new TextEncoder().encode(e)));
}
xr.encode = ik;
function ak(e) {
  return new TextDecoder().decode((0, Nw.toByteArray)(Fh(Mw(e))));
}
xr.decode = ak;
var Du = {}, Fu = {}, _w = {}, ls = {}, ju = {};
Object.defineProperty(ju, "__esModule", { value: !0 });
ju.crypto = void 0;
ju.crypto = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
(function(e) {
  /*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
  Object.defineProperty(e, "__esModule", { value: !0 }), e.wrapXOFConstructorWithOpts = e.wrapConstructorWithOpts = e.wrapConstructor = e.Hash = e.nextTick = e.swap32IfBE = e.byteSwapIfBE = e.swap8IfBE = e.isLE = void 0, e.isBytes = n, e.anumber = r, e.abytes = s, e.ahash = o, e.aexists = i, e.aoutput = c, e.u8 = a, e.u32 = u, e.clean = p, e.createView = d, e.rotr = g, e.rotl = b, e.byteSwap = v, e.byteSwap32 = y, e.bytesToHex = R, e.hexToBytes = H, e.asyncLoop = ie, e.utf8ToBytes = ee, e.bytesToUtf8 = q, e.toBytes = S, e.kdfInputToBytes = T, e.concatBytes = F, e.checkOpts = L, e.createHasher = J, e.createOptHasher = Te, e.createXOFer = Me, e.randomBytes = Re;
  const t = ju;
  function n(N) {
    return N instanceof Uint8Array || ArrayBuffer.isView(N) && N.constructor.name === "Uint8Array";
  }
  function r(N) {
    if (!Number.isSafeInteger(N) || N < 0)
      throw new Error("positive integer expected, got " + N);
  }
  function s(N, ..._) {
    if (!n(N))
      throw new Error("Uint8Array expected");
    if (_.length > 0 && !_.includes(N.length))
      throw new Error("Uint8Array expected of length " + _ + ", got length=" + N.length);
  }
  function o(N) {
    if (typeof N != "function" || typeof N.create != "function")
      throw new Error("Hash should be wrapped by utils.createHasher");
    r(N.outputLen), r(N.blockLen);
  }
  function i(N, _ = !0) {
    if (N.destroyed)
      throw new Error("Hash instance has been destroyed");
    if (_ && N.finished)
      throw new Error("Hash#digest() has already been called");
  }
  function c(N, _) {
    s(N);
    const se = _.outputLen;
    if (N.length < se)
      throw new Error("digestInto() expects output buffer of length at least " + se);
  }
  function a(N) {
    return new Uint8Array(N.buffer, N.byteOffset, N.byteLength);
  }
  function u(N) {
    return new Uint32Array(N.buffer, N.byteOffset, Math.floor(N.byteLength / 4));
  }
  function p(...N) {
    for (let _ = 0; _ < N.length; _++)
      N[_].fill(0);
  }
  function d(N) {
    return new DataView(N.buffer, N.byteOffset, N.byteLength);
  }
  function g(N, _) {
    return N << 32 - _ | N >>> _;
  }
  function b(N, _) {
    return N << _ | N >>> 32 - _ >>> 0;
  }
  e.isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
  function v(N) {
    return N << 24 & 4278190080 | N << 8 & 16711680 | N >>> 8 & 65280 | N >>> 24 & 255;
  }
  e.swap8IfBE = e.isLE ? (N) => N : (N) => v(N), e.byteSwapIfBE = e.swap8IfBE;
  function y(N) {
    for (let _ = 0; _ < N.length; _++)
      N[_] = v(N[_]);
    return N;
  }
  e.swap32IfBE = e.isLE ? (N) => N : y;
  const $ = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", U = /* @__PURE__ */ Array.from({ length: 256 }, (N, _) => _.toString(16).padStart(2, "0"));
  function R(N) {
    if (s(N), $)
      return N.toHex();
    let _ = "";
    for (let se = 0; se < N.length; se++)
      _ += U[N[se]];
    return _;
  }
  const A = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
  function M(N) {
    if (N >= A._0 && N <= A._9)
      return N - A._0;
    if (N >= A.A && N <= A.F)
      return N - (A.A - 10);
    if (N >= A.a && N <= A.f)
      return N - (A.a - 10);
  }
  function H(N) {
    if (typeof N != "string")
      throw new Error("hex string expected, got " + typeof N);
    if ($)
      return Uint8Array.fromHex(N);
    const _ = N.length, se = _ / 2;
    if (_ % 2)
      throw new Error("hex string expected, got unpadded hex of length " + _);
    const $e = new Uint8Array(se);
    for (let Se = 0, Le = 0; Se < se; Se++, Le += 2) {
      const Ae = M(N.charCodeAt(Le)), Ee = M(N.charCodeAt(Le + 1));
      if (Ae === void 0 || Ee === void 0) {
        const ye = N[Le] + N[Le + 1];
        throw new Error('hex string expected, got non-hex character "' + ye + '" at index ' + Le);
      }
      $e[Se] = Ae * 16 + Ee;
    }
    return $e;
  }
  const Q = async () => {
  };
  e.nextTick = Q;
  async function ie(N, _, se) {
    let $e = Date.now();
    for (let Se = 0; Se < N; Se++) {
      se(Se);
      const Le = Date.now() - $e;
      Le >= 0 && Le < _ || (await (0, e.nextTick)(), $e += Le);
    }
  }
  function ee(N) {
    if (typeof N != "string")
      throw new Error("string expected");
    return new Uint8Array(new TextEncoder().encode(N));
  }
  function q(N) {
    return new TextDecoder().decode(N);
  }
  function S(N) {
    return typeof N == "string" && (N = ee(N)), s(N), N;
  }
  function T(N) {
    return typeof N == "string" && (N = ee(N)), s(N), N;
  }
  function F(...N) {
    let _ = 0;
    for (let $e = 0; $e < N.length; $e++) {
      const Se = N[$e];
      s(Se), _ += Se.length;
    }
    const se = new Uint8Array(_);
    for (let $e = 0, Se = 0; $e < N.length; $e++) {
      const Le = N[$e];
      se.set(Le, Se), Se += Le.length;
    }
    return se;
  }
  function L(N, _) {
    if (_ !== void 0 && {}.toString.call(_) !== "[object Object]")
      throw new Error("options should be object or undefined");
    return Object.assign(N, _);
  }
  class V {
  }
  e.Hash = V;
  function J(N) {
    const _ = ($e) => N().update(S($e)).digest(), se = N();
    return _.outputLen = se.outputLen, _.blockLen = se.blockLen, _.create = () => N(), _;
  }
  function Te(N) {
    const _ = ($e, Se) => N(Se).update(S($e)).digest(), se = N({});
    return _.outputLen = se.outputLen, _.blockLen = se.blockLen, _.create = ($e) => N($e), _;
  }
  function Me(N) {
    const _ = ($e, Se) => N(Se).update(S($e)).digest(), se = N({});
    return _.outputLen = se.outputLen, _.blockLen = se.blockLen, _.create = ($e) => N($e), _;
  }
  e.wrapConstructor = J, e.wrapConstructorWithOpts = Te, e.wrapXOFConstructorWithOpts = Me;
  function Re(N = 32) {
    if (t.crypto && typeof t.crypto.getRandomValues == "function")
      return t.crypto.getRandomValues(new Uint8Array(N));
    if (t.crypto && typeof t.crypto.randomBytes == "function")
      return Uint8Array.from(t.crypto.randomBytes(N));
    throw new Error("crypto.getRandomValues must be defined");
  }
})(ls);
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.hmac = e.HMAC = void 0;
  const t = ls;
  class n extends t.Hash {
    constructor(o, i) {
      super(), this.finished = !1, this.destroyed = !1, (0, t.ahash)(o);
      const c = (0, t.toBytes)(i);
      if (this.iHash = o.create(), typeof this.iHash.update != "function")
        throw new Error("Expected instance of class which extends utils.Hash");
      this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
      const a = this.blockLen, u = new Uint8Array(a);
      u.set(c.length > a ? o.create().update(c).digest() : c);
      for (let p = 0; p < u.length; p++)
        u[p] ^= 54;
      this.iHash.update(u), this.oHash = o.create();
      for (let p = 0; p < u.length; p++)
        u[p] ^= 106;
      this.oHash.update(u), (0, t.clean)(u);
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
      const { oHash: i, iHash: c, finished: a, destroyed: u, blockLen: p, outputLen: d } = this;
      return o = o, o.finished = a, o.destroyed = u, o.blockLen = p, o.outputLen = d, o.oHash = i._cloneInto(o.oHash), o.iHash = c._cloneInto(o.iHash), o;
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
})(_w);
var Vr = {}, fn = {}, vr = {};
Object.defineProperty(vr, "__esModule", { value: !0 });
vr.SHA512_IV = vr.SHA384_IV = vr.SHA224_IV = vr.SHA256_IV = vr.HashMD = void 0;
vr.setBigUint64 = Pw;
vr.Chi = ck;
vr.Maj = lk;
const Io = ls;
function Pw(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, u = r ? 0 : 4;
  e.setUint32(t + a, i, r), e.setUint32(t + u, c, r);
}
function ck(e, t, n) {
  return e & t ^ ~e & n;
}
function lk(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
let uk = class extends Io.Hash {
  constructor(t, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(t), this.view = (0, Io.createView)(this.buffer);
  }
  update(t) {
    (0, Io.aexists)(this), t = (0, Io.toBytes)(t), (0, Io.abytes)(t);
    const { view: n, buffer: r, blockLen: s } = this, o = t.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = (0, Io.createView)(t);
        for (; s <= o - i; i += s)
          this.process(a, i);
        continue;
      }
      r.set(t.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    (0, Io.aexists)(this), (0, Io.aoutput)(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, (0, Io.clean)(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let d = i; d < s; d++)
      n[d] = 0;
    Pw(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = (0, Io.createView)(t), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const u = a / 4, p = this.get();
    if (u > p.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let d = 0; d < u; d++)
      c.setUint32(4 * d, p[d], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: c } = this;
    return t.destroyed = i, t.finished = o, t.length = s, t.pos = c, s % n && t.buffer.set(r), t;
  }
  clone() {
    return this._cloneInto();
  }
};
vr.HashMD = uk;
vr.SHA256_IV = Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]);
vr.SHA224_IV = Uint32Array.from([
  3238371032,
  914150663,
  812702999,
  4144912697,
  4290775857,
  1750603025,
  1694076839,
  3204075428
]);
vr.SHA384_IV = Uint32Array.from([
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
vr.SHA512_IV = Uint32Array.from([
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
var gt = {};
Object.defineProperty(gt, "__esModule", { value: !0 });
gt.toBig = gt.shrSL = gt.shrSH = gt.rotrSL = gt.rotrSH = gt.rotrBL = gt.rotrBH = gt.rotr32L = gt.rotr32H = gt.rotlSL = gt.rotlSH = gt.rotlBL = gt.rotlBH = gt.add5L = gt.add5H = gt.add4L = gt.add4H = gt.add3L = gt.add3H = void 0;
gt.add = Ww;
gt.fromBig = jh;
gt.split = Hw;
const yl = /* @__PURE__ */ BigInt(2 ** 32 - 1), Ef = /* @__PURE__ */ BigInt(32);
function jh(e, t = !1) {
  return t ? { h: Number(e & yl), l: Number(e >> Ef & yl) } : { h: Number(e >> Ef & yl) | 0, l: Number(e & yl) | 0 };
}
function Hw(e, t = !1) {
  const n = e.length;
  let r = new Uint32Array(n), s = new Uint32Array(n);
  for (let o = 0; o < n; o++) {
    const { h: i, l: c } = jh(e[o], t);
    [r[o], s[o]] = [i, c];
  }
  return [r, s];
}
const Uw = (e, t) => BigInt(e >>> 0) << Ef | BigInt(t >>> 0);
gt.toBig = Uw;
const Ow = (e, t, n) => e >>> n;
gt.shrSH = Ow;
const Dw = (e, t, n) => e << 32 - n | t >>> n;
gt.shrSL = Dw;
const Fw = (e, t, n) => e >>> n | t << 32 - n;
gt.rotrSH = Fw;
const jw = (e, t, n) => e << 32 - n | t >>> n;
gt.rotrSL = jw;
const Rw = (e, t, n) => e << 64 - n | t >>> n - 32;
gt.rotrBH = Rw;
const zw = (e, t, n) => e >>> n - 32 | t << 64 - n;
gt.rotrBL = zw;
const Vw = (e, t) => t;
gt.rotr32H = Vw;
const Gw = (e, t) => e;
gt.rotr32L = Gw;
const Xw = (e, t, n) => e << n | t >>> 32 - n;
gt.rotlSH = Xw;
const qw = (e, t, n) => t << n | e >>> 32 - n;
gt.rotlSL = qw;
const Yw = (e, t, n) => t << n - 32 | e >>> 64 - n;
gt.rotlBH = Yw;
const Kw = (e, t, n) => e << n - 32 | t >>> 64 - n;
gt.rotlBL = Kw;
function Ww(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const Jw = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0);
gt.add3L = Jw;
const Zw = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0;
gt.add3H = Zw;
const Qw = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0);
gt.add4L = Qw;
const eb = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0;
gt.add4H = eb;
const tb = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0);
gt.add5L = tb;
const nb = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0;
gt.add5H = nb;
const dk = {
  fromBig: jh,
  split: Hw,
  toBig: Uw,
  shrSH: Ow,
  shrSL: Dw,
  rotrSH: Fw,
  rotrSL: jw,
  rotrBH: Rw,
  rotrBL: zw,
  rotr32H: Vw,
  rotr32L: Gw,
  rotlSH: Xw,
  rotlSL: qw,
  rotlBH: Yw,
  rotlBL: Kw,
  add: Ww,
  add3L: Jw,
  add3H: Zw,
  add4L: Qw,
  add4H: eb,
  add5H: nb,
  add5L: tb
};
gt.default = dk;
Object.defineProperty(fn, "__esModule", { value: !0 });
fn.sha512_224 = fn.sha512_256 = fn.sha384 = fn.sha512 = fn.sha224 = fn.sha256 = fn.SHA512_256 = fn.SHA512_224 = fn.SHA384 = fn.SHA512 = fn.SHA224 = fn.SHA256 = void 0;
const rt = vr, At = gt, Gn = ls, fk = /* @__PURE__ */ Uint32Array.from([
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
]), Ns = /* @__PURE__ */ new Uint32Array(64);
let Rh = class extends rt.HashMD {
  constructor(t = 32) {
    super(64, t, 8, !1), this.A = rt.SHA256_IV[0] | 0, this.B = rt.SHA256_IV[1] | 0, this.C = rt.SHA256_IV[2] | 0, this.D = rt.SHA256_IV[3] | 0, this.E = rt.SHA256_IV[4] | 0, this.F = rt.SHA256_IV[5] | 0, this.G = rt.SHA256_IV[6] | 0, this.H = rt.SHA256_IV[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: c, H: a } = this;
    return [t, n, r, s, o, i, c, a];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, a) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = c | 0, this.H = a | 0;
  }
  process(t, n) {
    for (let d = 0; d < 16; d++, n += 4)
      Ns[d] = t.getUint32(n, !1);
    for (let d = 16; d < 64; d++) {
      const g = Ns[d - 15], b = Ns[d - 2], v = (0, Gn.rotr)(g, 7) ^ (0, Gn.rotr)(g, 18) ^ g >>> 3, y = (0, Gn.rotr)(b, 17) ^ (0, Gn.rotr)(b, 19) ^ b >>> 10;
      Ns[d] = y + Ns[d - 7] + v + Ns[d - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: u, H: p } = this;
    for (let d = 0; d < 64; d++) {
      const g = (0, Gn.rotr)(c, 6) ^ (0, Gn.rotr)(c, 11) ^ (0, Gn.rotr)(c, 25), b = p + g + (0, rt.Chi)(c, a, u) + fk[d] + Ns[d] | 0, y = ((0, Gn.rotr)(r, 2) ^ (0, Gn.rotr)(r, 13) ^ (0, Gn.rotr)(r, 22)) + (0, rt.Maj)(r, s, o) | 0;
      p = u, u = a, a = c, c = i + b | 0, i = o, o = s, s = r, r = b + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, u = u + this.G | 0, p = p + this.H | 0, this.set(r, s, o, i, c, a, u, p);
  }
  roundClean() {
    (0, Gn.clean)(Ns);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), (0, Gn.clean)(this.buffer);
  }
};
fn.SHA256 = Rh;
let rb = class extends Rh {
  constructor() {
    super(28), this.A = rt.SHA224_IV[0] | 0, this.B = rt.SHA224_IV[1] | 0, this.C = rt.SHA224_IV[2] | 0, this.D = rt.SHA224_IV[3] | 0, this.E = rt.SHA224_IV[4] | 0, this.F = rt.SHA224_IV[5] | 0, this.G = rt.SHA224_IV[6] | 0, this.H = rt.SHA224_IV[7] | 0;
  }
};
fn.SHA224 = rb;
const ob = At.split([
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
].map((e) => BigInt(e))), hk = ob[0], pk = ob[1], Bs = /* @__PURE__ */ new Uint32Array(80), Ms = /* @__PURE__ */ new Uint32Array(80);
let Wc = class extends rt.HashMD {
  constructor(t = 64) {
    super(128, t, 16, !1), this.Ah = rt.SHA512_IV[0] | 0, this.Al = rt.SHA512_IV[1] | 0, this.Bh = rt.SHA512_IV[2] | 0, this.Bl = rt.SHA512_IV[3] | 0, this.Ch = rt.SHA512_IV[4] | 0, this.Cl = rt.SHA512_IV[5] | 0, this.Dh = rt.SHA512_IV[6] | 0, this.Dl = rt.SHA512_IV[7] | 0, this.Eh = rt.SHA512_IV[8] | 0, this.El = rt.SHA512_IV[9] | 0, this.Fh = rt.SHA512_IV[10] | 0, this.Fl = rt.SHA512_IV[11] | 0, this.Gh = rt.SHA512_IV[12] | 0, this.Gl = rt.SHA512_IV[13] | 0, this.Hh = rt.SHA512_IV[14] | 0, this.Hl = rt.SHA512_IV[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: u, El: p, Fh: d, Fl: g, Gh: b, Gl: v, Hh: y, Hl: $ } = this;
    return [t, n, r, s, o, i, c, a, u, p, d, g, b, v, y, $];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, a, u, p, d, g, b, v, y, $) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = u | 0, this.El = p | 0, this.Fh = d | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = v | 0, this.Hh = y | 0, this.Hl = $ | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Bs[A] = t.getUint32(n), Ms[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const M = Bs[A - 15] | 0, H = Ms[A - 15] | 0, Q = At.rotrSH(M, H, 1) ^ At.rotrSH(M, H, 8) ^ At.shrSH(M, H, 7), ie = At.rotrSL(M, H, 1) ^ At.rotrSL(M, H, 8) ^ At.shrSL(M, H, 7), ee = Bs[A - 2] | 0, q = Ms[A - 2] | 0, S = At.rotrSH(ee, q, 19) ^ At.rotrBH(ee, q, 61) ^ At.shrSH(ee, q, 6), T = At.rotrSL(ee, q, 19) ^ At.rotrBL(ee, q, 61) ^ At.shrSL(ee, q, 6), F = At.add4L(ie, T, Ms[A - 7], Ms[A - 16]), L = At.add4H(F, Q, S, Bs[A - 7], Bs[A - 16]);
      Bs[A] = L | 0, Ms[A] = F | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: u, Dl: p, Eh: d, El: g, Fh: b, Fl: v, Gh: y, Gl: $, Hh: U, Hl: R } = this;
    for (let A = 0; A < 80; A++) {
      const M = At.rotrSH(d, g, 14) ^ At.rotrSH(d, g, 18) ^ At.rotrBH(d, g, 41), H = At.rotrSL(d, g, 14) ^ At.rotrSL(d, g, 18) ^ At.rotrBL(d, g, 41), Q = d & b ^ ~d & y, ie = g & v ^ ~g & $, ee = At.add5L(R, H, ie, pk[A], Ms[A]), q = At.add5H(ee, U, M, Q, hk[A], Bs[A]), S = ee | 0, T = At.rotrSH(r, s, 28) ^ At.rotrBH(r, s, 34) ^ At.rotrBH(r, s, 39), F = At.rotrSL(r, s, 28) ^ At.rotrBL(r, s, 34) ^ At.rotrBL(r, s, 39), L = r & o ^ r & c ^ o & c, V = s & i ^ s & a ^ i & a;
      U = y | 0, R = $ | 0, y = b | 0, $ = v | 0, b = d | 0, v = g | 0, { h: d, l: g } = At.add(u | 0, p | 0, q | 0, S | 0), u = c | 0, p = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const J = At.add3L(S, F, V);
      r = At.add3H(J, q, T, L), s = J | 0;
    }
    ({ h: r, l: s } = At.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = At.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = At.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: u, l: p } = At.add(this.Dh | 0, this.Dl | 0, u | 0, p | 0), { h: d, l: g } = At.add(this.Eh | 0, this.El | 0, d | 0, g | 0), { h: b, l: v } = At.add(this.Fh | 0, this.Fl | 0, b | 0, v | 0), { h: y, l: $ } = At.add(this.Gh | 0, this.Gl | 0, y | 0, $ | 0), { h: U, l: R } = At.add(this.Hh | 0, this.Hl | 0, U | 0, R | 0), this.set(r, s, o, i, c, a, u, p, d, g, b, v, y, $, U, R);
  }
  roundClean() {
    (0, Gn.clean)(Bs, Ms);
  }
  destroy() {
    (0, Gn.clean)(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
};
fn.SHA512 = Wc;
let sb = class extends Wc {
  constructor() {
    super(48), this.Ah = rt.SHA384_IV[0] | 0, this.Al = rt.SHA384_IV[1] | 0, this.Bh = rt.SHA384_IV[2] | 0, this.Bl = rt.SHA384_IV[3] | 0, this.Ch = rt.SHA384_IV[4] | 0, this.Cl = rt.SHA384_IV[5] | 0, this.Dh = rt.SHA384_IV[6] | 0, this.Dl = rt.SHA384_IV[7] | 0, this.Eh = rt.SHA384_IV[8] | 0, this.El = rt.SHA384_IV[9] | 0, this.Fh = rt.SHA384_IV[10] | 0, this.Fl = rt.SHA384_IV[11] | 0, this.Gh = rt.SHA384_IV[12] | 0, this.Gl = rt.SHA384_IV[13] | 0, this.Hh = rt.SHA384_IV[14] | 0, this.Hl = rt.SHA384_IV[15] | 0;
  }
};
fn.SHA384 = sb;
const cr = /* @__PURE__ */ Uint32Array.from([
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
]), lr = /* @__PURE__ */ Uint32Array.from([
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
let ib = class extends Wc {
  constructor() {
    super(28), this.Ah = cr[0] | 0, this.Al = cr[1] | 0, this.Bh = cr[2] | 0, this.Bl = cr[3] | 0, this.Ch = cr[4] | 0, this.Cl = cr[5] | 0, this.Dh = cr[6] | 0, this.Dl = cr[7] | 0, this.Eh = cr[8] | 0, this.El = cr[9] | 0, this.Fh = cr[10] | 0, this.Fl = cr[11] | 0, this.Gh = cr[12] | 0, this.Gl = cr[13] | 0, this.Hh = cr[14] | 0, this.Hl = cr[15] | 0;
  }
};
fn.SHA512_224 = ib;
let ab = class extends Wc {
  constructor() {
    super(32), this.Ah = lr[0] | 0, this.Al = lr[1] | 0, this.Bh = lr[2] | 0, this.Bl = lr[3] | 0, this.Ch = lr[4] | 0, this.Cl = lr[5] | 0, this.Dh = lr[6] | 0, this.Dl = lr[7] | 0, this.Eh = lr[8] | 0, this.El = lr[9] | 0, this.Fh = lr[10] | 0, this.Fl = lr[11] | 0, this.Gh = lr[12] | 0, this.Gl = lr[13] | 0, this.Hh = lr[14] | 0, this.Hl = lr[15] | 0;
  }
};
fn.SHA512_256 = ab;
fn.sha256 = (0, Gn.createHasher)(() => new Rh());
fn.sha224 = (0, Gn.createHasher)(() => new rb());
fn.sha512 = (0, Gn.createHasher)(() => new Wc());
fn.sha384 = (0, Gn.createHasher)(() => new sb());
fn.sha512_256 = (0, Gn.createHasher)(() => new ab());
fn.sha512_224 = (0, Gn.createHasher)(() => new ib());
Object.defineProperty(Vr, "__esModule", { value: !0 });
Vr.sha224 = Vr.SHA224 = Vr.sha256 = Vr.SHA256 = void 0;
const Ru = fn;
Vr.SHA256 = Ru.SHA256;
Vr.sha256 = Ru.sha256;
Vr.SHA224 = Ru.SHA224;
Vr.sha224 = Ru.sha224;
const gk = /* @__PURE__ */ Gm(zx);
var Ga = {};
Object.defineProperty(Ga, "__esModule", { value: !0 });
Ga.joseToDer = Ga.derToJose = void 0;
const cb = Kc, lb = xr;
function $d(e) {
  return (e / 8 | 0) + (e % 8 === 0 ? 0 : 1);
}
const yk = {
  ES256: $d(256),
  ES384: $d(384),
  ES512: $d(521)
};
function ub(e) {
  const t = yk[e];
  if (t)
    return t;
  throw new Error(`Unknown algorithm "${e}"`);
}
const uu = 128, db = 0, mk = 32, wk = 16, bk = 2, fb = wk | mk | db << 6, du = bk | db << 6;
function hb(e) {
  if (e instanceof Uint8Array)
    return e;
  if (typeof e == "string")
    return (0, cb.toByteArray)((0, lb.pad)(e));
  throw new TypeError("ECDSA signature must be a Base64 string or a Uint8Array");
}
function Sk(e, t) {
  const n = hb(e), r = ub(t), s = r + 1, o = n.length;
  let i = 0;
  if (n[i++] !== fb)
    throw new Error('Could not find expected "seq"');
  let c = n[i++];
  if (c === (uu | 1) && (c = n[i++]), o - i < c)
    throw new Error(`"seq" specified length of "${c}", only "${o - i}" remaining`);
  if (n[i++] !== du)
    throw new Error('Could not find expected "int" for "r"');
  const a = n[i++];
  if (o - i - 2 < a)
    throw new Error(`"r" specified length of "${a}", only "${o - i - 2}" available`);
  if (s < a)
    throw new Error(`"r" specified length of "${a}", max of "${s}" is acceptable`);
  const u = i;
  if (i += a, n[i++] !== du)
    throw new Error('Could not find expected "int" for "s"');
  const p = n[i++];
  if (o - i !== p)
    throw new Error(`"s" specified length of "${p}", expected "${o - i}"`);
  if (s < p)
    throw new Error(`"s" specified length of "${p}", max of "${s}" is acceptable`);
  const d = i;
  if (i += p, i !== o)
    throw new Error(`Expected to consume entire array, but "${o - i}" bytes remain`);
  const g = r - a, b = r - p, v = new Uint8Array(g + a + b + p);
  for (i = 0; i < g; ++i)
    v[i] = 0;
  v.set(n.subarray(u + Math.max(-g, 0), u + a), i), i = r;
  for (const y = i; i < y + b; ++i)
    v[i] = 0;
  return v.set(n.subarray(d + Math.max(-b, 0), d + p), i), (0, lb.escape)((0, cb.fromByteArray)(v));
}
Ga.derToJose = Sk;
function K0(e, t, n) {
  let r = 0;
  for (; t + r < n && e[t + r] === 0; )
    ++r;
  return e[t + r] >= uu && --r, r;
}
function xk(e, t) {
  e = hb(e);
  const n = ub(t), r = e.length;
  if (r !== n * 2)
    throw new TypeError(`"${t}" signatures must be "${n * 2}" bytes, saw "${r}"`);
  const s = K0(e, 0, n), o = K0(e, n, e.length), i = n - s, c = n - o, a = 2 + i + 1 + 1 + c, u = a < uu, p = new Uint8Array((u ? 2 : 3) + a);
  let d = 0;
  return p[d++] = fb, u ? p[d++] = a : (p[d++] = uu | 1, p[d++] = a & 255), p[d++] = du, p[d++] = i, s < 0 ? (p[d++] = 0, p.set(e.subarray(0, n), d), d += n) : (p.set(e.subarray(s, n), d), d += n - s), p[d++] = du, p[d++] = c, o < 0 ? (p[d++] = 0, p.set(e.subarray(n), d)) : p.set(e.subarray(n + o), d), p;
}
Ga.joseToDer = xk;
var is = {};
Object.defineProperty(is, "__esModule", { value: !0 });
is.InvalidTokenError = is.MissingParametersError = void 0;
class vk extends Error {
  constructor(t) {
    super(), this.name = "MissingParametersError", this.message = t || "";
  }
}
is.MissingParametersError = vk;
class kk extends Error {
  constructor(t) {
    super(), this.name = "InvalidTokenError", this.message = t || "";
  }
}
is.InvalidTokenError = kk;
Object.defineProperty(Fu, "__esModule", { value: !0 });
Fu.SECP256K1Client = void 0;
const Ak = _w, Ek = Vr, Wl = gk, W0 = Ga, J0 = is, Z0 = ls;
Wl.utils.hmacSha256Sync = (e, ...t) => {
  const n = Ak.hmac.create(Ek.sha256, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
class pb {
  static derivePublicKey(t, n = !0) {
    return t.length === 66 && (t = t.slice(0, 64)), t.length < 64 && (t = t.padStart(64, "0")), (0, Z0.bytesToHex)(Wl.getPublicKey(t, n));
  }
  static signHash(t, n, r = "jose") {
    if (!t || !n)
      throw new J0.MissingParametersError("a signing input hash and private key are all required");
    const s = Wl.signSync(t, n.slice(0, 64), {
      der: !0,
      canonical: !1
    });
    if (r === "der")
      return (0, Z0.bytesToHex)(s);
    if (r === "jose")
      return (0, W0.derToJose)(s, "ES256");
    throw Error("Invalid signature format");
  }
  static loadSignature(t) {
    return (0, W0.joseToDer)(t, "ES256");
  }
  static verifyHash(t, n, r) {
    if (!t || !n || !r)
      throw new J0.MissingParametersError("a signing input hash, der signature, and public key are all required");
    return Wl.verify(n, t, r, { strict: !1 });
  }
}
Fu.SECP256K1Client = pb;
pb.algorithmName = "ES256K";
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.cryptoClients = e.SECP256K1Client = void 0;
  const t = Fu;
  Object.defineProperty(e, "SECP256K1Client", { enumerable: !0, get: function() {
    return t.SECP256K1Client;
  } });
  const n = {
    ES256K: t.SECP256K1Client
  };
  e.cryptoClients = n;
})(Du);
var Vi = {};
const $k = /* @__PURE__ */ Gm(sw);
var Ik = Ar && Ar.__awaiter || function(e, t, n, r) {
  function s(o) {
    return o instanceof n ? o : new n(function(i) {
      i(o);
    });
  }
  return new (n || (n = Promise))(function(o, i) {
    function c(p) {
      try {
        u(r.next(p));
      } catch (d) {
        i(d);
      }
    }
    function a(p) {
      try {
        u(r.throw(p));
      } catch (d) {
        i(d);
      }
    }
    function u(p) {
      p.done ? o(p.value) : s(p.value).then(c, a);
    }
    u((r = r.apply(e, t || [])).next());
  });
};
Object.defineProperty(Vi, "__esModule", { value: !0 });
Vi.hashSha256Async = Vi.hashSha256 = void 0;
const Lk = Vr;
function gb(e) {
  return (0, Lk.sha256)(e);
}
Vi.hashSha256 = gb;
function Ck(e) {
  return Ik(this, void 0, void 0, function* () {
    try {
      if (typeof crypto < "u" && typeof crypto.subtle < "u") {
        const n = typeof e == "string" ? new TextEncoder().encode(e) : e, r = yield crypto.subtle.digest("SHA-256", n);
        return new Uint8Array(r);
      } else {
        const n = $k;
        if (!n.createHash)
          throw new Error("`crypto` module does not contain `createHash`");
        return Promise.resolve(n.createHash("sha256").update(e).digest());
      }
    } catch (t) {
      return console.log(t), console.log('Crypto lib not found. Neither the global `crypto.subtle` Web Crypto API, nor the or the Node.js `require("crypto").createHash` module is available. Falling back to JS implementation.'), Promise.resolve(gb(e));
    }
  });
}
Vi.hashSha256Async = Ck;
var Tk = Ar && Ar.__awaiter || function(e, t, n, r) {
  function s(o) {
    return o instanceof n ? o : new n(function(i) {
      i(o);
    });
  }
  return new (n || (n = Promise))(function(o, i) {
    function c(p) {
      try {
        u(r.next(p));
      } catch (d) {
        i(d);
      }
    }
    function a(p) {
      try {
        u(r.throw(p));
      } catch (d) {
        i(d);
      }
    }
    function u(p) {
      p.done ? o(p.value) : s(p.value).then(c, a);
    }
    u((r = r.apply(e, t || [])).next());
  });
};
Object.defineProperty(Va, "__esModule", { value: !0 });
Va.TokenSigner = Va.createUnsecuredToken = void 0;
const $f = xr, Q0 = Du, Nk = is, eg = Vi;
function If(e, t) {
  const n = [], r = $f.encode(JSON.stringify(t));
  n.push(r);
  const s = $f.encode(JSON.stringify(e));
  return n.push(s), n.join(".");
}
function Bk(e) {
  return If(e, { typ: "JWT", alg: "none" }) + ".";
}
Va.createUnsecuredToken = Bk;
class Mk {
  constructor(t, n) {
    if (!(t && n))
      throw new Nk.MissingParametersError("a signing algorithm and private key are required");
    if (typeof t != "string")
      throw new Error("signing algorithm parameter must be a string");
    if (t = t.toUpperCase(), !Q0.cryptoClients.hasOwnProperty(t))
      throw new Error("invalid signing algorithm");
    this.tokenType = "JWT", this.cryptoClient = Q0.cryptoClients[t], this.rawPrivateKey = n;
  }
  header(t = {}) {
    const n = { typ: this.tokenType, alg: this.cryptoClient.algorithmName };
    return Object.assign({}, n, t);
  }
  sign(t, n = !1, r = {}) {
    const s = this.header(r), o = If(t, s), i = (0, eg.hashSha256)(o);
    return this.createWithSignedHash(t, n, s, o, i);
  }
  signAsync(t, n = !1, r = {}) {
    return Tk(this, void 0, void 0, function* () {
      const s = this.header(r), o = If(t, s), i = yield (0, eg.hashSha256Async)(o);
      return this.createWithSignedHash(t, n, s, o, i);
    });
  }
  createWithSignedHash(t, n, r, s, o) {
    const i = this.cryptoClient.signHash(o, this.rawPrivateKey);
    return n ? {
      header: [$f.encode(JSON.stringify(r))],
      payload: JSON.stringify(t),
      signature: [i]
    } : [s, i].join(".");
  }
}
Va.TokenSigner = Mk;
var zu = {};
Object.defineProperty(zu, "__esModule", { value: !0 });
zu.TokenVerifier = void 0;
const _k = xr, tg = Du, Pk = is, ml = Vi;
class Hk {
  constructor(t, n) {
    if (!(t && n))
      throw new Pk.MissingParametersError("a signing algorithm and public key are required");
    if (typeof t != "string")
      throw "signing algorithm parameter must be a string";
    if (t = t.toUpperCase(), !tg.cryptoClients.hasOwnProperty(t))
      throw "invalid signing algorithm";
    this.tokenType = "JWT", this.cryptoClient = tg.cryptoClients[t], this.rawPublicKey = n;
  }
  verify(t) {
    return typeof t == "string" ? this.verifyCompact(t, !1) : typeof t == "object" ? this.verifyExpanded(t, !1) : !1;
  }
  verifyAsync(t) {
    return typeof t == "string" ? this.verifyCompact(t, !0) : typeof t == "object" ? this.verifyExpanded(t, !0) : Promise.resolve(!1);
  }
  verifyCompact(t, n) {
    const r = t.split("."), s = r[0] + "." + r[1], o = (i) => {
      const c = this.cryptoClient.loadSignature(r[2]);
      return this.cryptoClient.verifyHash(i, c, this.rawPublicKey);
    };
    if (n)
      return (0, ml.hashSha256Async)(s).then((i) => o(i));
    {
      const i = (0, ml.hashSha256)(s);
      return o(i);
    }
  }
  verifyExpanded(t, n) {
    const r = [t.header.join("."), _k.encode(t.payload)].join(".");
    let s = !0;
    const o = (i) => (t.signature.map((c) => {
      const a = this.cryptoClient.loadSignature(c);
      this.cryptoClient.verifyHash(i, a, this.rawPublicKey) || (s = !1);
    }), s);
    if (n)
      return (0, ml.hashSha256Async)(r).then((i) => o(i));
    {
      const i = (0, ml.hashSha256)(r);
      return o(i);
    }
  }
}
zu.TokenVerifier = Hk;
var Vu = {};
Object.defineProperty(Vu, "__esModule", { value: !0 });
Vu.decodeToken = void 0;
const wl = xr;
function Uk(e) {
  if (typeof e == "string") {
    const t = e.split("."), n = JSON.parse(wl.decode(t[0])), r = JSON.parse(wl.decode(t[1])), s = t[2];
    return {
      header: n,
      payload: r,
      signature: s
    };
  } else if (typeof e == "object") {
    if (typeof e.payload != "string")
      throw new Error("Expected token payload to be a base64 or json string");
    let t = e.payload;
    e.payload[0] !== "{" && (t = wl.decode(t));
    const n = [];
    return e.header.map((r) => {
      const s = JSON.parse(wl.decode(r));
      n.push(s);
    }), {
      header: n,
      payload: JSON.parse(t),
      signature: e.signature
    };
  }
}
Vu.decodeToken = Uk;
(function(e) {
  var t = Ar && Ar.__createBinding || (Object.create ? function(r, s, o, i) {
    i === void 0 && (i = o);
    var c = Object.getOwnPropertyDescriptor(s, o);
    (!c || ("get" in c ? !s.__esModule : c.writable || c.configurable)) && (c = { enumerable: !0, get: function() {
      return s[o];
    } }), Object.defineProperty(r, i, c);
  } : function(r, s, o, i) {
    i === void 0 && (i = o), r[i] = s[o];
  }), n = Ar && Ar.__exportStar || function(r, s) {
    for (var o in r) o !== "default" && !Object.prototype.hasOwnProperty.call(s, o) && t(s, r, o);
  };
  Object.defineProperty(e, "__esModule", { value: !0 }), n(Va, e), n(zu, e), n(Vu, e), n(is, e), n(Du, e);
})(rr);
function Ok(e) {
  return `did:btc-addr:${e}`;
}
function Dk(e) {
  const t = e.split(":");
  if (t.length !== 3)
    throw new P0("Decentralized IDs must have 3 parts");
  if (t[0].toLowerCase() !== "did")
    throw new P0('Decentralized IDs must start with "did"');
  return t[1].toLowerCase();
}
function yb(e) {
  if (e)
    return Dk(e) === "btc-addr" ? e.split(":")[2] : void 0;
}
const Fk = "1.4.0";
function jk() {
  return Yv();
}
function Rk(e, t, n, r = Km.slice(), s, o = GS().getTime(), i = {}) {
  const c = (b) => {
    const v = Ch("location", {
      throwIfUnavailable: !0,
      usageDesc: `makeAuthRequest([${b}=undefined])`
    });
    return v == null ? void 0 : v.origin;
  };
  t || (t = `${c("redirectURI")}/`), n || (n = `${c("manifestURI")}/manifest.json`), s || (s = c("appDomain"));
  const a = Object.assign({}, i, {
    jti: qS(),
    iat: Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3),
    exp: Math.floor(o / 1e3),
    iss: null,
    public_keys: [],
    domain_name: s,
    manifest_uri: n,
    redirect_uri: t,
    version: Fk,
    do_not_include_profile: !0,
    supports_hub_url: !0,
    scopes: r
  }), u = rr.SECP256K1Client.derivePublicKey(e);
  a.public_keys = [u];
  const p = $w(u);
  return a.iss = Ok(p), new rr.TokenSigner("ES256k", e).sign(a);
}
async function ng(e, t) {
  const n = qc(Kt(t)), r = JSON.parse(n), s = await Tw(e, r);
  if (typeof s != "string")
    throw new Error("Unable to correctly decrypt private key");
  return s;
}
function zk(e) {
  const t = rr.decodeToken(e).payload;
  if (typeof t == "string")
    throw new Error("Unexpected token payload type of string");
  const n = t.public_keys;
  if (n.length === 1) {
    const r = n[0];
    try {
      return new rr.TokenVerifier("ES256k", r).verify(e);
    } catch {
      return !1;
    }
  } else
    throw new Error("Multiple public keys are not supported");
}
function Vk(e) {
  const t = rr.decodeToken(e).payload;
  if (typeof t == "string")
    throw new Error("Unexpected token payload type of string");
  const n = t.public_keys, r = yb(t.iss);
  if (n.length === 1) {
    if ($w(n[0]) === r)
      return !0;
  } else
    throw new Error("Multiple public keys are not supported");
  return !1;
}
function Gk(e) {
  const t = rr.decodeToken(e).payload;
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
function Xk(e) {
  const t = rr.decodeToken(e).payload;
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
function qk(e) {
  const t = [
    Xk(e),
    Gk(e),
    zk(e),
    Vk(e)
  ];
  return Promise.resolve(t.every((n) => n));
}
const rg = "1.0.0";
class li {
  constructor(t) {
    this.version = rg, this.userData = t.userData, this.transitKey = t.transitKey, this.etags = t.etags ? t.etags : {};
  }
  static fromJSON(t) {
    if (t.version !== rg)
      throw new bf(`JSON data version ${t.version} not supported by SessionData`);
    const n = {
      coreNode: t.coreNode,
      userData: t.userData,
      transitKey: t.transitKey,
      etags: t.etags
    };
    return new li(n);
  }
  toString() {
    return JSON.stringify(this);
  }
}
class mb {
  constructor(t) {
    if (t) {
      const n = new li(t);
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
class og extends mb {
  constructor(t) {
    super(t), this.sessionData || this.setSessionData(new li({}));
  }
  getSessionData() {
    if (!this.sessionData)
      throw new Wm("No session data was found.");
    return this.sessionData;
  }
  setSessionData(t) {
    return this.sessionData = t, !0;
  }
  deleteSessionData() {
    return this.setSessionData(new li({})), !0;
  }
}
class sg extends mb {
  constructor(t) {
    if (super(t), t && t.storeOptions && t.storeOptions.localStorageKey && typeof t.storeOptions.localStorageKey == "string" ? this.key = t.storeOptions.localStorageKey : this.key = RS, !localStorage.getItem(this.key)) {
      const r = new li({});
      this.setSessionData(r);
    }
  }
  getSessionData() {
    const t = localStorage.getItem(this.key);
    if (!t)
      throw new Wm("No session data was found in localStorage");
    const n = JSON.parse(t);
    return li.fromJSON(n);
  }
  setSessionData(t) {
    return localStorage.setItem(this.key, t.toString()), !0;
  }
  deleteSessionData() {
    return localStorage.removeItem(this.key), this.setSessionData(new li({})), !0;
  }
}
var Pc;
(function(e) {
  e[e.Mainnet = 1] = "Mainnet", e[e.Testnet = 2147483648] = "Testnet";
})(Pc || (Pc = {}));
var fu;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(fu || (fu = {}));
Pc.Mainnet;
var os;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(os || (os = {}));
var Po;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Po || (Po = {}));
os.Mainnet;
const wb = {
  chainId: Pc.Mainnet,
  transactionVersion: os.Mainnet,
  peerNetworkId: fu.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: Po.MainnetSingleSig,
    multiSig: Po.MainnetMultiSig
  },
  client: { baseUrl: Jm }
}, Lf = {
  chainId: Pc.Testnet,
  transactionVersion: os.Testnet,
  peerNetworkId: fu.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: Po.TestnetSingleSig,
    multiSig: Po.TestnetMultiSig
  },
  client: { baseUrl: Zm }
}, Jl = {
  ...Lf,
  addressVersion: { ...Lf.addressVersion },
  magicBytes: "id",
  client: { baseUrl: Qm }
}, Yk = {
  ...Jl,
  addressVersion: { ...Jl.addressVersion },
  client: { ...Jl.client }
};
function Kk(e) {
  switch (e) {
    case "mainnet":
      return wb;
    case "testnet":
      return Lf;
    case "devnet":
      return Jl;
    case "mocknet":
      return Yk;
    default:
      throw new Error(`Unknown network name: ${e}`);
  }
}
function bb(e) {
  return typeof e == "string" ? Kk(e) : e;
}
var ig;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(ig || (ig = {}));
var ag;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3", e[e.Clarity4 = 4] = "Clarity4", e[e.Clarity5 = 5] = "Clarity5", e[e.Clarity6 = 6] = "Clarity6";
})(ag || (ag = {}));
var ao;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(ao || (ao = {}));
const Id = ["onChainOnly", "offChainOnly", "any"];
Id[0] + "", ao.OnChainOnly, Id[1] + "", ao.OffChainOnly, Id[2] + "", ao.Any, ao.OnChainOnly + "", ao.OnChainOnly, ao.OffChainOnly + "", ao.OffChainOnly, ao.Any + "", ao.Any;
var cg;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny", e[e.Originator = 3] = "Originator";
})(cg || (cg = {}));
var lg;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible", e[e.Staking = 3] = "Staking", e[e.PoX = 4] = "PoX";
})(lg || (lg = {}));
var ug;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(ug || (ug = {}));
var ns;
(function(e) {
  e[e.P2PKH = 0] = "P2PKH", e[e.P2SH = 1] = "P2SH", e[e.P2WPKH = 2] = "P2WPKH", e[e.P2WSH = 3] = "P2WSH", e[e.P2SHNonSequential = 5] = "P2SHNonSequential", e[e.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(ns || (ns = {}));
var dg;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(dg || (dg = {}));
var fg;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(fg || (fg = {}));
var hg;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend", e[e.MaybeSent = 18] = "MaybeSent";
})(hg || (hg = {}));
var pg;
(function(e) {
  e[e.WillNotPerform = 48] = "WillNotPerform", e[e.MayPerform = 49] = "MayPerform", e[e.WillPerform = 50] = "WillPerform";
})(pg || (pg = {}));
var gg;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(gg || (gg = {}));
var yg;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(yg || (yg = {}));
var mg;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended", e[e.ExtendedRuntime = 2] = "ExtendedRuntime", e[e.ExtendedReadCount = 3] = "ExtendedReadCount", e[e.ExtendedReadLength = 4] = "ExtendedReadLength", e[e.ExtendedWriteCount = 5] = "ExtendedWriteCount", e[e.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(mg || (mg = {}));
var wg;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(wg || (wg = {}));
var bg;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.ServerFailureDatabase = "ServerFailureDatabase", e.ServerFailureOther = "ServerFailureOther";
})(bg || (bg = {}));
function Cf(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function Wk(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function Sb(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function Jk(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Cf(e.outputLen), Cf(e.blockLen);
}
function Zk(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function Qk(e, t) {
  Sb(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Bi = {
  number: Cf,
  bool: Wk,
  bytes: Sb,
  hash: Jk,
  exists: Zk,
  output: Qk
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Ld = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Lo = (e, t) => e << 32 - t | e >>> t, eA = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!eA)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function tA(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function zh(e) {
  if (typeof e == "string" && (e = tA(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let xb = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function ra(e) {
  const t = (r) => e().update(zh(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let vb = class extends xb {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, Bi.hash(t);
    const r = zh(n);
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
    return Bi.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    Bi.exists(this), Bi.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
  }
  digest() {
    const t = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(t), t;
  }
  _cloneInto(t) {
    t || (t = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: c } = this;
    return t = t, t.finished = s, t.destroyed = o, t.blockLen = i, t.outputLen = c, t.oHash = n._cloneInto(t.oHash), t.iHash = r._cloneInto(t.iHash), t;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const kb = (e, t, n) => new vb(e, t).update(n).digest();
kb.create = (e, t) => new vb(e, t);
function nA(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, u = r ? 0 : 4;
  e.setUint32(t + a, i, r), e.setUint32(t + u, c, r);
}
let Vh = class extends xb {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = Ld(this.buffer);
  }
  update(t) {
    Bi.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = zh(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = Ld(t);
        for (; s <= o - i; i += s)
          this.process(a, i);
        continue;
      }
      r.set(t.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Bi.exists(this), Bi.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let d = i; d < s; d++)
      n[d] = 0;
    nA(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = Ld(t), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const u = a / 4, p = this.get();
    if (u > p.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let d = 0; d < u; d++)
      c.setUint32(4 * d, p[d], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: c } = this;
    return t.length = s, t.pos = c, t.finished = o, t.destroyed = i, s % n && t.buffer.set(r), t;
  }
};
const rA = (e, t, n) => e & t ^ ~e & n, oA = (e, t, n) => e & t ^ e & n ^ t & n, sA = new Uint32Array([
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
]), _s = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Ps = new Uint32Array(64);
let Ab = class extends Vh {
  constructor() {
    super(64, 32, 8, !1), this.A = _s[0] | 0, this.B = _s[1] | 0, this.C = _s[2] | 0, this.D = _s[3] | 0, this.E = _s[4] | 0, this.F = _s[5] | 0, this.G = _s[6] | 0, this.H = _s[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: c, H: a } = this;
    return [t, n, r, s, o, i, c, a];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, a) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = c | 0, this.H = a | 0;
  }
  process(t, n) {
    for (let d = 0; d < 16; d++, n += 4)
      Ps[d] = t.getUint32(n, !1);
    for (let d = 16; d < 64; d++) {
      const g = Ps[d - 15], b = Ps[d - 2], v = Lo(g, 7) ^ Lo(g, 18) ^ g >>> 3, y = Lo(b, 17) ^ Lo(b, 19) ^ b >>> 10;
      Ps[d] = y + Ps[d - 7] + v + Ps[d - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: u, H: p } = this;
    for (let d = 0; d < 64; d++) {
      const g = Lo(c, 6) ^ Lo(c, 11) ^ Lo(c, 25), b = p + g + rA(c, a, u) + sA[d] + Ps[d] | 0, y = (Lo(r, 2) ^ Lo(r, 13) ^ Lo(r, 22)) + oA(r, s, o) | 0;
      p = u, u = a, a = c, c = i + b | 0, i = o, o = s, s = r, r = b + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, u = u + this.G | 0, p = p + this.H | 0, this.set(r, s, o, i, c, a, u, p);
  }
  roundClean() {
    Ps.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, iA = class extends Ab {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Eb = ra(() => new Ab());
ra(() => new iA());
var oa = {}, Gh = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.c32decode = e.c32normalize = e.c32encode = e.c32 = void 0;
  const t = ls;
  e.c32 = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  const n = "0123456789abcdef";
  function r(i, c) {
    if (!i.match(/^[0-9a-fA-F]*$/))
      throw new Error("Not a hex-encoded string");
    i.length % 2 !== 0 && (i = `0${i}`), i = i.toLowerCase();
    let a = [], u = 0;
    for (let b = i.length - 1; b >= 0; b--)
      if (u < 4) {
        const v = n.indexOf(i[b]) >> u;
        let y = 0;
        b !== 0 && (y = n.indexOf(i[b - 1]));
        const $ = 1 + u, U = y % (1 << $) << 5 - $, R = e.c32[v + U];
        u = $, a.unshift(R);
      } else
        u = 0;
    let p = 0;
    for (let b = 0; b < a.length && a[b] === "0"; b++)
      p++;
    a = a.slice(p);
    const d = new TextDecoder().decode((0, t.hexToBytes)(i)).match(/^\u0000*/), g = d ? d[0].length : 0;
    for (let b = 0; b < g; b++)
      a.unshift(e.c32[0]);
    if (c) {
      const b = c - a.length;
      for (let v = 0; v < b; v++)
        a.unshift(e.c32[0]);
    }
    return a.join("");
  }
  e.c32encode = r;
  function s(i) {
    return i.toUpperCase().replace(/O/g, "0").replace(/L|I/g, "1");
  }
  e.c32normalize = s;
  function o(i, c) {
    if (i = s(i), !i.match(`^[${e.c32}]*$`))
      throw new Error("Not a c32-encoded string");
    const a = i.match(`^${e.c32[0]}*`), u = a ? a[0].length : 0;
    let p = [], d = 0, g = 0;
    for (let y = i.length - 1; y >= 0; y--) {
      g === 4 && (p.unshift(n[d]), g = 0, d = 0);
      const U = (e.c32.indexOf(i[y]) << g) + d, R = n[U % 16];
      if (g += 1, d = U >> 4, d > 1 << g)
        throw new Error("Panic error in decoding.");
      p.unshift(R);
    }
    p.unshift(n[d]), p.length % 2 === 1 && p.unshift("0");
    let b = 0;
    for (let y = 0; y < p.length && p[y] === "0"; y++)
      b++;
    p = p.slice(b - b % 2);
    let v = p.join("");
    for (let y = 0; y < u; y++)
      v = `00${v}`;
    if (c) {
      const y = c * 2 - v.length;
      for (let $ = 0; $ < y; $ += 2)
        v = `00${v}`;
    }
    return v;
  }
  e.c32decode = o;
})(Gh);
var Gi = {};
Object.defineProperty(Gi, "__esModule", { value: !0 });
Gi.c32checkDecode = Gi.c32checkEncode = void 0;
const Sg = Vr, xg = ls, Lc = Gh;
function $b(e) {
  const t = (0, Sg.sha256)((0, Sg.sha256)((0, xg.hexToBytes)(e)));
  return (0, xg.bytesToHex)(t.slice(0, 4));
}
function aA(e, t) {
  if (e < 0 || e >= 32)
    throw new Error("Invalid version (must be between 0 and 31)");
  if (!t.match(/^[0-9a-fA-F]*$/))
    throw new Error("Invalid data (not a hex string)");
  t = t.toLowerCase(), t.length % 2 !== 0 && (t = `0${t}`);
  let n = e.toString(16);
  n.length === 1 && (n = `0${n}`);
  const r = $b(`${n}${t}`), s = (0, Lc.c32encode)(`${t}${r}`);
  return `${Lc.c32[e]}${s}`;
}
Gi.c32checkEncode = aA;
function cA(e) {
  e = (0, Lc.c32normalize)(e);
  const t = (0, Lc.c32decode)(e.slice(1)), n = e[0], r = Lc.c32.indexOf(n), s = t.slice(-8);
  let o = r.toString(16);
  if (o.length === 1 && (o = `0${o}`), $b(`${o}${t.substring(0, t.length - 8)}`) !== s)
    throw new Error("Invalid c32check string: checksum mismatch");
  return [r, t.substring(0, t.length - 8)];
}
Gi.c32checkDecode = cA;
var Ib = {}, Xa = {};
Object.defineProperty(Xa, "__esModule", { value: !0 });
Xa.decode = Xa.encode = void 0;
const hu = Vr, vg = ls, Lb = xw, Cb = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function lA(e, t = "00") {
  const n = typeof e == "string" ? (0, vg.hexToBytes)(e) : e, r = typeof t == "string" ? (0, vg.hexToBytes)(t) : e;
  if (!(n instanceof Uint8Array) || !(r instanceof Uint8Array))
    throw new TypeError("Argument must be of type Uint8Array or string");
  const s = (0, hu.sha256)((0, hu.sha256)(new Uint8Array([...r, ...n])));
  return Lb(Cb).encode([...r, ...n, ...s.slice(0, 4)]);
}
Xa.encode = lA;
function uA(e) {
  const t = Lb(Cb).decode(e), n = t.slice(0, 1), r = t.slice(1, -4), s = (0, hu.sha256)((0, hu.sha256)(new Uint8Array([...n, ...r])));
  return t.slice(-4).forEach((o, i) => {
    if (o !== s[i])
      throw new Error("Invalid checksum");
  }), { prefix: n, data: r };
}
Xa.decode = uA;
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.c32ToB58 = e.b58ToC32 = e.c32addressDecode = e.c32address = e.versions = void 0;
  const t = Gi, n = Xa, r = ls;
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
  function i(p, d) {
    if (!d.match(/^[0-9a-fA-F]{40}$/))
      throw new Error("Invalid argument: not a hash160 hex string");
    return `S${(0, t.c32checkEncode)(p, d)}`;
  }
  e.c32address = i;
  function c(p) {
    if (p.length <= 5)
      throw new Error("Invalid c32 address: invalid length");
    if (p[0] != "S")
      throw new Error('Invalid c32 address: must start with "S"');
    return (0, t.c32checkDecode)(p.slice(1));
  }
  e.c32addressDecode = c;
  function a(p, d = -1) {
    const g = n.decode(p), b = (0, r.bytesToHex)(g.data), v = parseInt((0, r.bytesToHex)(g.prefix), 16);
    let y;
    return d < 0 ? (y = v, s[v] !== void 0 && (y = s[v])) : y = d, i(y, b);
  }
  e.b58ToC32 = a;
  function u(p, d = -1) {
    const g = c(p), b = g[0], v = g[1];
    let y;
    d < 0 ? (y = b, o[b] !== void 0 && (y = o[b])) : y = d;
    let $ = y.toString(16);
    return $.length === 1 && ($ = `0${$}`), n.encode(v, $);
  }
  e.c32ToB58 = u;
})(Ib);
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.b58ToC32 = e.c32ToB58 = e.versions = e.c32normalize = e.c32addressDecode = e.c32address = e.c32checkDecode = e.c32checkEncode = e.c32decode = e.c32encode = void 0;
  const t = Gh;
  Object.defineProperty(e, "c32encode", { enumerable: !0, get: function() {
    return t.c32encode;
  } }), Object.defineProperty(e, "c32decode", { enumerable: !0, get: function() {
    return t.c32decode;
  } }), Object.defineProperty(e, "c32normalize", { enumerable: !0, get: function() {
    return t.c32normalize;
  } });
  const n = Gi;
  Object.defineProperty(e, "c32checkEncode", { enumerable: !0, get: function() {
    return n.c32checkEncode;
  } }), Object.defineProperty(e, "c32checkDecode", { enumerable: !0, get: function() {
    return n.c32checkDecode;
  } });
  const r = Ib;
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
})(oa);
function dA(e, t) {
  switch (t = bb(t ?? wb), e) {
    case ns.P2PKH:
      switch (t.transactionVersion) {
        case os.Mainnet:
          return Po.MainnetSingleSig;
        case os.Testnet:
          return Po.TestnetSingleSig;
        default:
          throw new Error(`Unexpected transactionVersion ${t.transactionVersion} for hashMode ${e}`);
      }
    case ns.P2SH:
    case ns.P2SHNonSequential:
    case ns.P2WPKH:
    case ns.P2WSH:
    case ns.P2WSHNonSequential:
      switch (t.transactionVersion) {
        case os.Mainnet:
          return Po.MainnetMultiSig;
        case os.Testnet:
          return Po.TestnetMultiSig;
        default:
          throw new Error(`Unexpected transactionVersion ${t.transactionVersion} for hashMode ${e}`);
      }
    default:
      throw new Error(`Unexpected hashMode ${e}`);
  }
}
const fA = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Tb = Uint8Array.from({ length: 16 }, (e, t) => t), hA = Tb.map((e) => (9 * e + 5) % 16);
let Xh = [Tb], qh = [hA];
for (let e = 0; e < 4; e++)
  for (let t of [Xh, qh])
    t.push(t[e].map((n) => fA[n]));
const Nb = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), pA = Xh.map((e, t) => e.map((n) => Nb[t][n])), gA = qh.map((e, t) => e.map((n) => Nb[t][n])), yA = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), mA = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), bl = (e, t) => e << t | e >>> 32 - t;
function kg(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Sl = new Uint32Array(16);
let wA = class extends Vh {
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
    for (let b = 0; b < 16; b++, n += 4)
      Sl[b] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, a = c, u = this.h3 | 0, p = u, d = this.h4 | 0, g = d;
    for (let b = 0; b < 5; b++) {
      const v = 4 - b, y = yA[b], $ = mA[b], U = Xh[b], R = qh[b], A = pA[b], M = gA[b];
      for (let H = 0; H < 16; H++) {
        const Q = bl(r + kg(b, o, c, u) + Sl[U[H]] + y, A[H]) + d | 0;
        r = d, d = u, u = bl(c, 10) | 0, c = o, o = Q;
      }
      for (let H = 0; H < 16; H++) {
        const Q = bl(s + kg(v, i, a, p) + Sl[R[H]] + $, M[H]) + g | 0;
        s = g, g = p, p = bl(a, 10) | 0, a = i, i = Q;
      }
    }
    this.set(this.h1 + c + p | 0, this.h2 + u + g | 0, this.h3 + d + s | 0, this.h4 + r + i | 0, this.h0 + o + a | 0);
  }
  roundClean() {
    Sl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const bA = ra(() => new wA()), xl = BigInt(2 ** 32 - 1), Tf = BigInt(32);
function Bb(e, t = !1) {
  return t ? { h: Number(e & xl), l: Number(e >> Tf & xl) } : { h: Number(e >> Tf & xl) | 0, l: Number(e & xl) | 0 };
}
function SA(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = Bb(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const xA = (e, t) => BigInt(e >>> 0) << Tf | BigInt(t >>> 0), vA = (e, t, n) => e >>> n, kA = (e, t, n) => e << 32 - n | t >>> n, AA = (e, t, n) => e >>> n | t << 32 - n, EA = (e, t, n) => e << 32 - n | t >>> n, $A = (e, t, n) => e << 64 - n | t >>> n - 32, IA = (e, t, n) => e >>> n - 32 | t << 64 - n, LA = (e, t) => t, CA = (e, t) => e, TA = (e, t, n) => e << n | t >>> 32 - n, NA = (e, t, n) => t << n | e >>> 32 - n, BA = (e, t, n) => t << n - 32 | e >>> 64 - n, MA = (e, t, n) => e << n - 32 | t >>> 64 - n;
function _A(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const PA = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), HA = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, UA = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), OA = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, DA = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), FA = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Et = {
  fromBig: Bb,
  split: SA,
  toBig: xA,
  shrSH: vA,
  shrSL: kA,
  rotrSH: AA,
  rotrSL: EA,
  rotrBH: $A,
  rotrBL: IA,
  rotr32H: LA,
  rotr32L: CA,
  rotlSH: TA,
  rotlSL: NA,
  rotlBH: BA,
  rotlBL: MA,
  add: _A,
  add3L: PA,
  add3H: HA,
  add4L: UA,
  add4H: OA,
  add5H: FA,
  add5L: DA
}, [jA, RA] = Et.split([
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
].map((e) => BigInt(e))), Hs = new Uint32Array(80), Us = new Uint32Array(80);
let Gu = class extends Vh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: u, El: p, Fh: d, Fl: g, Gh: b, Gl: v, Hh: y, Hl: $ } = this;
    return [t, n, r, s, o, i, c, a, u, p, d, g, b, v, y, $];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, a, u, p, d, g, b, v, y, $) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = u | 0, this.El = p | 0, this.Fh = d | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = v | 0, this.Hh = y | 0, this.Hl = $ | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Hs[A] = t.getUint32(n), Us[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const M = Hs[A - 15] | 0, H = Us[A - 15] | 0, Q = Et.rotrSH(M, H, 1) ^ Et.rotrSH(M, H, 8) ^ Et.shrSH(M, H, 7), ie = Et.rotrSL(M, H, 1) ^ Et.rotrSL(M, H, 8) ^ Et.shrSL(M, H, 7), ee = Hs[A - 2] | 0, q = Us[A - 2] | 0, S = Et.rotrSH(ee, q, 19) ^ Et.rotrBH(ee, q, 61) ^ Et.shrSH(ee, q, 6), T = Et.rotrSL(ee, q, 19) ^ Et.rotrBL(ee, q, 61) ^ Et.shrSL(ee, q, 6), F = Et.add4L(ie, T, Us[A - 7], Us[A - 16]), L = Et.add4H(F, Q, S, Hs[A - 7], Hs[A - 16]);
      Hs[A] = L | 0, Us[A] = F | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: u, Dl: p, Eh: d, El: g, Fh: b, Fl: v, Gh: y, Gl: $, Hh: U, Hl: R } = this;
    for (let A = 0; A < 80; A++) {
      const M = Et.rotrSH(d, g, 14) ^ Et.rotrSH(d, g, 18) ^ Et.rotrBH(d, g, 41), H = Et.rotrSL(d, g, 14) ^ Et.rotrSL(d, g, 18) ^ Et.rotrBL(d, g, 41), Q = d & b ^ ~d & y, ie = g & v ^ ~g & $, ee = Et.add5L(R, H, ie, RA[A], Us[A]), q = Et.add5H(ee, U, M, Q, jA[A], Hs[A]), S = ee | 0, T = Et.rotrSH(r, s, 28) ^ Et.rotrBH(r, s, 34) ^ Et.rotrBH(r, s, 39), F = Et.rotrSL(r, s, 28) ^ Et.rotrBL(r, s, 34) ^ Et.rotrBL(r, s, 39), L = r & o ^ r & c ^ o & c, V = s & i ^ s & a ^ i & a;
      U = y | 0, R = $ | 0, y = b | 0, $ = v | 0, b = d | 0, v = g | 0, { h: d, l: g } = Et.add(u | 0, p | 0, q | 0, S | 0), u = c | 0, p = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const J = Et.add3L(S, F, V);
      r = Et.add3H(J, q, T, L), s = J | 0;
    }
    ({ h: r, l: s } = Et.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Et.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = Et.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: u, l: p } = Et.add(this.Dh | 0, this.Dl | 0, u | 0, p | 0), { h: d, l: g } = Et.add(this.Eh | 0, this.El | 0, d | 0, g | 0), { h: b, l: v } = Et.add(this.Fh | 0, this.Fl | 0, b | 0, v | 0), { h: y, l: $ } = Et.add(this.Gh | 0, this.Gl | 0, y | 0, $ | 0), { h: U, l: R } = Et.add(this.Hh | 0, this.Hl | 0, U | 0, R | 0), this.set(r, s, o, i, c, a, u, p, d, g, b, v, y, $, U, R);
  }
  roundClean() {
    Hs.fill(0), Us.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, zA = class extends Gu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, VA = class extends Gu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, GA = class extends Gu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
ra(() => new Gu());
ra(() => new zA());
ra(() => new VA());
ra(() => new GA());
var pu = { exports: {} };
pu.exports;
(function(e, t) {
  var n = 200, r = "__lodash_hash_undefined__", s = 9007199254740991, o = "[object Arguments]", i = "[object Array]", c = "[object Boolean]", a = "[object Date]", u = "[object Error]", p = "[object Function]", d = "[object GeneratorFunction]", g = "[object Map]", b = "[object Number]", v = "[object Object]", y = "[object Promise]", $ = "[object RegExp]", U = "[object Set]", R = "[object String]", A = "[object Symbol]", M = "[object WeakMap]", H = "[object ArrayBuffer]", Q = "[object DataView]", ie = "[object Float32Array]", ee = "[object Float64Array]", q = "[object Int8Array]", S = "[object Int16Array]", T = "[object Int32Array]", F = "[object Uint8Array]", L = "[object Uint8ClampedArray]", V = "[object Uint16Array]", J = "[object Uint32Array]", Te = /[\\^$.*+?()[\]{}|]/g, Me = /\w*$/, Re = /^\[object .+?Constructor\]$/, N = /^(?:0|[1-9]\d*)$/, _ = {};
  _[o] = _[i] = _[H] = _[Q] = _[c] = _[a] = _[ie] = _[ee] = _[q] = _[S] = _[T] = _[g] = _[b] = _[v] = _[$] = _[U] = _[R] = _[A] = _[F] = _[L] = _[V] = _[J] = !0, _[u] = _[p] = _[M] = !1;
  var se = typeof Ar == "object" && Ar && Ar.Object === Object && Ar, $e = typeof self == "object" && self && self.Object === Object && self, Se = se || $e || Function("return this")(), Le = t && !t.nodeType && t, Ae = Le && !0 && e && !e.nodeType && e, Ee = Ae && Ae.exports === Le;
  function ye(m, I) {
    return m.set(I[0], I[1]), m;
  }
  function le(m, I) {
    return m.add(I), m;
  }
  function Ze(m, I) {
    for (var G = -1, X = m ? m.length : 0; ++G < X && I(m[G], G, m) !== !1; )
      ;
    return m;
  }
  function z(m, I) {
    for (var G = -1, X = I.length, ve = m.length; ++G < X; )
      m[ve + G] = I[G];
    return m;
  }
  function k(m, I, G, X) {
    for (var ve = -1, he = m ? m.length : 0; ++ve < he; )
      G = I(G, m[ve], ve, m);
    return G;
  }
  function O(m, I) {
    for (var G = -1, X = Array(m); ++G < m; )
      X[G] = I(G);
    return X;
  }
  function D(m, I) {
    return m == null ? void 0 : m[I];
  }
  function Z(m) {
    var I = !1;
    if (m != null && typeof m.toString != "function")
      try {
        I = !!(m + "");
      } catch {
      }
    return I;
  }
  function oe(m) {
    var I = -1, G = Array(m.size);
    return m.forEach(function(X, ve) {
      G[++I] = [ve, X];
    }), G;
  }
  function me(m, I) {
    return function(G) {
      return m(I(G));
    };
  }
  function Ne(m) {
    var I = -1, G = Array(m.size);
    return m.forEach(function(X) {
      G[++I] = X;
    }), G;
  }
  var de = Array.prototype, te = Function.prototype, je = Object.prototype, et = Se["__core-js_shared__"], Rt = function() {
    var m = /[^.]+$/.exec(et && et.keys && et.keys.IE_PROTO || "");
    return m ? "Symbol(src)_1." + m : "";
  }(), it = te.toString, wt = je.hasOwnProperty, lt = je.toString, yt = RegExp(
    "^" + it.call(wt).replace(Te, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  ), ft = Ee ? Se.Buffer : void 0, Wt = Se.Symbol, sn = Se.Uint8Array, Kn = me(Object.getPrototypeOf, Object), Qe = Object.create, C = je.propertyIsEnumerable, P = de.splice, ne = Object.getOwnPropertySymbols, ae = ft ? ft.isBuffer : void 0, be = me(Object.keys, Object), Ve = Pr(Se, "DataView"), Pe = Pr(Se, "Map"), at = Pr(Se, "Promise"), ut = Pr(Se, "Set"), ce = Pr(Se, "WeakMap"), Xt = Pr(Object, "create"), nn = wr(Ve), en = wr(Pe), E = wr(at), K = wr(ut), re = wr(ce), W = Wt ? Wt.prototype : void 0, fe = W ? W.valueOf : void 0;
  function we(m) {
    var I = -1, G = m ? m.length : 0;
    for (this.clear(); ++I < G; ) {
      var X = m[I];
      this.set(X[0], X[1]);
    }
  }
  function Je() {
    this.__data__ = Xt ? Xt(null) : {};
  }
  function Ge(m) {
    return this.has(m) && delete this.__data__[m];
  }
  function st(m) {
    var I = this.__data__;
    if (Xt) {
      var G = I[m];
      return G === r ? void 0 : G;
    }
    return wt.call(I, m) ? I[m] : void 0;
  }
  function rn(m) {
    var I = this.__data__;
    return Xt ? I[m] !== void 0 : wt.call(I, m);
  }
  function Ke(m, I) {
    var G = this.__data__;
    return G[m] = Xt && I === void 0 ? r : I, this;
  }
  we.prototype.clear = Je, we.prototype.delete = Ge, we.prototype.get = st, we.prototype.has = rn, we.prototype.set = Ke;
  function Tt(m) {
    var I = -1, G = m ? m.length : 0;
    for (this.clear(); ++I < G; ) {
      var X = m[I];
      this.set(X[0], X[1]);
    }
  }
  function qt() {
    this.__data__ = [];
  }
  function Ut(m) {
    var I = this.__data__, G = zt(I, m);
    if (G < 0)
      return !1;
    var X = I.length - 1;
    return G == X ? I.pop() : P.call(I, G, 1), !0;
  }
  function Tn(m) {
    var I = this.__data__, G = zt(I, m);
    return G < 0 ? void 0 : I[G][1];
  }
  function yn(m) {
    return zt(this.__data__, m) > -1;
  }
  function zn(m, I) {
    var G = this.__data__, X = zt(G, m);
    return X < 0 ? G.push([m, I]) : G[X][1] = I, this;
  }
  Tt.prototype.clear = qt, Tt.prototype.delete = Ut, Tt.prototype.get = Tn, Tt.prototype.has = yn, Tt.prototype.set = zn;
  function pn(m) {
    var I = -1, G = m ? m.length : 0;
    for (this.clear(); ++I < G; ) {
      var X = m[I];
      this.set(X[0], X[1]);
    }
  }
  function mo() {
    this.__data__ = {
      hash: new we(),
      map: new (Pe || Tt)(),
      string: new we()
    };
  }
  function wo(m) {
    return Wr(this, m).delete(m);
  }
  function ds(m) {
    return Wr(this, m).get(m);
  }
  function yr(m) {
    return Wr(this, m).has(m);
  }
  function cc(m, I) {
    return Wr(this, m).set(m, I), this;
  }
  pn.prototype.clear = mo, pn.prototype.delete = wo, pn.prototype.get = ds, pn.prototype.has = yr, pn.prototype.set = cc;
  function bo(m) {
    this.__data__ = new Tt(m);
  }
  function xt() {
    this.__data__ = new Tt();
  }
  function kn(m) {
    return this.__data__.delete(m);
  }
  function mi(m) {
    return this.__data__.get(m);
  }
  function la(m) {
    return this.__data__.has(m);
  }
  function _r(m, I) {
    var G = this.__data__;
    if (G instanceof Tt) {
      var X = G.__data__;
      if (!Pe || X.length < n - 1)
        return X.push([m, I]), this;
      G = this.__data__ = new pn(X);
    }
    return G.set(m, I), this;
  }
  bo.prototype.clear = xt, bo.prototype.delete = kn, bo.prototype.get = mi, bo.prototype.has = la, bo.prototype.set = _r;
  function j(m, I) {
    var G = Ao(m) || gs(m) ? O(m.length, String) : [], X = G.length, ve = !!X;
    for (var he in m)
      wt.call(m, he) && !(ve && (he == "length" || ko(he, X))) && G.push(he);
    return G;
  }
  function qe(m, I, G) {
    var X = m[I];
    (!(wt.call(m, I) && Nn(X, G)) || G === void 0 && !(I in m)) && (m[I] = G);
  }
  function zt(m, I) {
    for (var G = m.length; G--; )
      if (Nn(m[G][0], I))
        return G;
    return -1;
  }
  function Vo(m, I) {
    return m && qo(I, ms(I), m);
  }
  function So(m, I, G, X, ve, he, De) {
    var ze;
    if (X && (ze = he ? X(m, ve, he, De) : X(m)), ze !== void 0)
      return ze;
    if (!ys(m))
      return m;
    var vt = Ao(m);
    if (vt) {
      if (ze = $r(m), !I)
        return Xo(m, ze);
    } else {
      var bt = Hr(m), An = bt == p || bt == d;
      if (ir(m))
        return or(m, I);
      if (bt == v || bt == o || An && !he) {
        if (Z(m))
          return he ? m : {};
        if (ze = sr(An ? {} : m), !I)
          return mr(m, Vo(ze, m));
      } else {
        if (!_[bt])
          return he ? m : {};
        ze = xi(m, bt, So, I);
      }
    }
    De || (De = new bo());
    var wn = De.get(m);
    if (wn)
      return wn;
    if (De.set(m, ze), !vt)
      var Ir = G ? vo(m) : ms(m);
    return Ze(Ir || m, function(ws, bs) {
      Ir && (bs = ws, ws = m[bs]), qe(ze, bs, So(ws, I, G, X, bs, m, De));
    }), ze;
  }
  function fs(m) {
    return ys(m) ? Qe(m) : {};
  }
  function ua(m, I, G) {
    var X = I(m);
    return Ao(m) ? X : z(X, G(m));
  }
  function lc(m) {
    return lt.call(m);
  }
  function da(m) {
    if (!ys(m) || ps(m))
      return !1;
    var I = Eo(m) || Z(m) ? yt : Re;
    return I.test(wr(m));
  }
  function wi(m) {
    if (!mn(m))
      return be(m);
    var I = [];
    for (var G in Object(m))
      wt.call(m, G) && G != "constructor" && I.push(G);
    return I;
  }
  function or(m, I) {
    if (I)
      return m.slice();
    var G = new m.constructor(m.length);
    return m.copy(G), G;
  }
  function xo(m) {
    var I = new m.constructor(m.byteLength);
    return new sn(I).set(new sn(m)), I;
  }
  function Kr(m, I) {
    var G = I ? xo(m.buffer) : m.buffer;
    return new m.constructor(G, m.byteOffset, m.byteLength);
  }
  function Go(m, I, G) {
    var X = I ? G(oe(m), !0) : oe(m);
    return k(X, ye, new m.constructor());
  }
  function uc(m) {
    var I = new m.constructor(m.source, Me.exec(m));
    return I.lastIndex = m.lastIndex, I;
  }
  function Pt(m, I, G) {
    var X = I ? G(Ne(m), !0) : Ne(m);
    return k(X, le, new m.constructor());
  }
  function bi(m) {
    return fe ? Object(fe.call(m)) : {};
  }
  function fa(m, I) {
    var G = I ? xo(m.buffer) : m.buffer;
    return new m.constructor(G, m.byteOffset, m.length);
  }
  function Xo(m, I) {
    var G = -1, X = m.length;
    for (I || (I = Array(X)); ++G < X; )
      I[G] = m[G];
    return I;
  }
  function qo(m, I, G, X) {
    G || (G = {});
    for (var ve = -1, he = I.length; ++ve < he; ) {
      var De = I[ve], ze = void 0;
      qe(G, De, ze === void 0 ? m[De] : ze);
    }
    return G;
  }
  function mr(m, I) {
    return qo(m, Si(m), I);
  }
  function vo(m) {
    return ua(m, ms, Si);
  }
  function Wr(m, I) {
    var G = m.__data__;
    return hs(I) ? G[typeof I == "string" ? "string" : "hash"] : G.map;
  }
  function Pr(m, I) {
    var G = D(m, I);
    return da(G) ? G : void 0;
  }
  var Si = ne ? me(ne, Object) : x, Hr = lc;
  (Ve && Hr(new Ve(new ArrayBuffer(1))) != Q || Pe && Hr(new Pe()) != g || at && Hr(at.resolve()) != y || ut && Hr(new ut()) != U || ce && Hr(new ce()) != M) && (Hr = function(m) {
    var I = lt.call(m), G = I == v ? m.constructor : void 0, X = G ? wr(G) : void 0;
    if (X)
      switch (X) {
        case nn:
          return Q;
        case en:
          return g;
        case E:
          return y;
        case K:
          return U;
        case re:
          return M;
      }
    return I;
  });
  function $r(m) {
    var I = m.length, G = m.constructor(I);
    return I && typeof m[0] == "string" && wt.call(m, "index") && (G.index = m.index, G.input = m.input), G;
  }
  function sr(m) {
    return typeof m.constructor == "function" && !mn(m) ? fs(Kn(m)) : {};
  }
  function xi(m, I, G, X) {
    var ve = m.constructor;
    switch (I) {
      case H:
        return xo(m);
      case c:
      case a:
        return new ve(+m);
      case Q:
        return Kr(m, X);
      case ie:
      case ee:
      case q:
      case S:
      case T:
      case F:
      case L:
      case V:
      case J:
        return fa(m, X);
      case g:
        return Go(m, X, G);
      case b:
      case R:
        return new ve(m);
      case $:
        return uc(m);
      case U:
        return Pt(m, X, G);
      case A:
        return bi(m);
    }
  }
  function ko(m, I) {
    return I = I ?? s, !!I && (typeof m == "number" || N.test(m)) && m > -1 && m % 1 == 0 && m < I;
  }
  function hs(m) {
    var I = typeof m;
    return I == "string" || I == "number" || I == "symbol" || I == "boolean" ? m !== "__proto__" : m === null;
  }
  function ps(m) {
    return !!Rt && Rt in m;
  }
  function mn(m) {
    var I = m && m.constructor, G = typeof I == "function" && I.prototype || je;
    return m === G;
  }
  function wr(m) {
    if (m != null) {
      try {
        return it.call(m);
      } catch {
      }
      try {
        return m + "";
      } catch {
      }
    }
    return "";
  }
  function vi(m) {
    return So(m, !0, !0);
  }
  function Nn(m, I) {
    return m === I || m !== m && I !== I;
  }
  function gs(m) {
    return Ko(m) && wt.call(m, "callee") && (!C.call(m, "callee") || lt.call(m) == o);
  }
  var Ao = Array.isArray;
  function Yo(m) {
    return m != null && dc(m.length) && !Eo(m);
  }
  function Ko(m) {
    return Wo(m) && Yo(m);
  }
  var ir = ae || B;
  function Eo(m) {
    var I = ys(m) ? lt.call(m) : "";
    return I == p || I == d;
  }
  function dc(m) {
    return typeof m == "number" && m > -1 && m % 1 == 0 && m <= s;
  }
  function ys(m) {
    var I = typeof m;
    return !!m && (I == "object" || I == "function");
  }
  function Wo(m) {
    return !!m && typeof m == "object";
  }
  function ms(m) {
    return Yo(m) ? j(m) : wi(m);
  }
  function x() {
    return [];
  }
  function B() {
    return !1;
  }
  e.exports = vi;
})(pu, pu.exports);
var XA = pu.exports;
const Mb = /* @__PURE__ */ Vm(XA);
var Nf;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.Asset = 4] = "Asset", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(Nf || (Nf = {}));
function qA(e, t) {
  return { type: Nf.Address, version: e, hash160: t };
}
function YA(e) {
  return oa.c32address(e.version, e.hash160);
}
const KA = (e) => bA(Eb(e)), WA = (e) => ot(KA(e));
On.hmacSha256Sync = (e, ...t) => {
  const n = kb.create(Eb, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function JA(e, t = "mainnet") {
  t = bb(t), e = typeof e == "string" ? Kt(e) : e;
  const n = dA(ns.P2PKH, t), r = qA(n, WA(e));
  return YA(r);
}
function ZA(e, t) {
  const n = rr.decodeToken(e), r = n.payload;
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
  const s = r.issuer.publicKey, o = JA(s);
  if (t !== s) {
    if (t !== o) throw new Error("Token issuer public key does not match the verifying value");
  }
  const i = new rr.TokenVerifier(n.header.alg, s);
  if (!i)
    throw new Error("Invalid token verifier");
  if (!i.verify(e))
    throw new Error("Token verification failed");
  return n;
}
function QA(e, t = null) {
  let n;
  t ? n = ZA(e, t) : n = rr.decodeToken(e);
  let r = {};
  if (n.hasOwnProperty("payload")) {
    const s = n.payload;
    if (typeof s == "string")
      throw new Error("Unexpected token payload type of string");
    s.hasOwnProperty("claim") && (r = s.claim);
  }
  return r;
}
const Ag = "_blockstackDidCheckEchoReply", eE = "echoReply", tE = "authContinuation";
function nE(e) {
  return e ? (/^[?#]/.test(e) ? e.slice(1) : e).split("&").reduce((n, r) => {
    const [s, o] = r.split("=");
    return n[s] = o ? decodeURIComponent(o.replace(/\+/g, " ")) : "", n;
  }, {}) : {};
}
function rE() {
  let e;
  if (typeof self < "u")
    e = self;
  else if (typeof window < "u")
    e = window;
  else
    return !1;
  if (!e.location || !e.localStorage)
    return !1;
  const t = e[Ag];
  if (typeof t == "boolean")
    return t;
  const n = nE(e.location.search), r = n[eE];
  if (r) {
    e[Ag] = !0;
    const s = `echo-reply-${r}`;
    return e.localStorage.setItem(s, "success"), e.setTimeout(() => {
      const o = n[tE];
      e.location.href = o;
    }, 10), !0;
  }
  return !1;
}
class Bf {
  constructor(t) {
    let n = !0;
    if (typeof window > "u" && typeof self > "u" && (n = !1), t && t.appConfig)
      this.appConfig = t.appConfig;
    else if (n)
      this.appConfig = new ew();
    else
      throw new VS("You need to specify options.appConfig");
    t && t.sessionStore ? this.store = t.sessionStore : n ? t ? this.store = new sg(t.sessionOptions) : this.store = new sg() : t ? this.store = new og(t.sessionOptions) : this.store = new og();
  }
  makeAuthRequestToken(t, n, r, s, o, i = XS().getTime(), c = {}) {
    const a = this.appConfig;
    if (!a)
      throw new bf("Missing AppConfig");
    return t = t || this.generateAndStoreTransitKey(), n = n || a.redirectURI(), r = r || a.manifestURI(), s = s || a.scopes, o = o || a.appDomain, Rk(t, n, r, s, o, i, c);
  }
  generateAndStoreTransitKey() {
    const t = this.store.getSessionData(), n = jk();
    return t.transitKey = n, this.store.setSessionData(t), n;
  }
  getAuthResponseToken() {
    var r;
    const t = (r = Ch("location", {
      throwIfUnavailable: !0,
      usageDesc: "getAuthResponseToken"
    })) == null ? void 0 : r.search;
    return new URLSearchParams(t).get("authResponse") ?? "";
  }
  isSignInPending() {
    try {
      if (rE())
        return La.info("protocolEchoReply detected from isSignInPending call, the page is about to redirect."), !0;
    } catch (t) {
      La.error(`Error checking for protocol echo reply isSignInPending: ${t}`);
    }
    return !!this.getAuthResponseToken();
  }
  isUserSignedIn() {
    return !!this.store.getSessionData().userData;
  }
  async handlePendingSignIn(t = this.getAuthResponseToken(), n = gx()) {
    const r = this.store.getSessionData();
    if (r.userData)
      throw new cl("Existing user session found.");
    const s = this.store.getSessionData().transitKey;
    this.appConfig && this.appConfig.coreNode;
    const o = rr.decodeToken(t).payload;
    if (typeof o == "string")
      throw new Error("Unexpected token payload type of string");
    if (!await qk(t))
      throw new cl("Invalid authentication response.");
    let c = o.private_key, a = o.core_token;
    if (vd(o.version, "1.1.0"))
      if (s !== void 0 && s != null) {
        if (o.private_key !== void 0 && o.private_key !== null)
          try {
            c = await ng(s, o.private_key);
          } catch {
            if (La.warn("Failed decryption of appPrivateKey, will try to use as given"), !On.isValidPrivateKey(o.private_key))
              throw new cl("Failed decrypting appPrivateKey. Usually means that the transit key has changed during login.");
          }
        if (a != null)
          try {
            a = await ng(s, a);
          } catch {
            La.info("Failed decryption of coreSessionToken, will try to use as given");
          }
      } else
        throw new cl("Authenticating with protocol > 1.1.0 requires transit key, and none found.");
    let u = ox, p;
    vd(o.version, "1.2.0") && o.hubUrl !== null && o.hubUrl !== void 0 && (u = o.hubUrl), vd(o.version, "1.3.0") && o.associationToken !== null && o.associationToken !== void 0 && (p = o.associationToken);
    const d = {
      profile: o.profile,
      email: o.email,
      decentralizedID: o.iss,
      identityAddress: yb(o.iss),
      appPrivateKey: c,
      coreSessionToken: a,
      authResponseToken: t,
      hubUrl: u,
      appPrivateKeyFromWalletSalt: o.appPrivateKeyFromWalletSalt,
      coreNode: o.blockstackAPIUrl,
      gaiaAssociationToken: p
    }, g = o.profile_url;
    if (!d.profile && g) {
      const b = await n(g);
      if (!b.ok)
        d.profile = Object.assign({}, jS);
      else {
        const v = await b.text(), y = JSON.parse(v);
        d.profile = QA(y[0].token);
      }
    } else
      d.profile = o.profile;
    return r.userData = d, this.store.setSessionData(r), d;
  }
  loadUserData() {
    const t = this.store.getSessionData().userData;
    if (!t)
      throw new bf("No user data found. Did the user sign in?");
    return t;
  }
  encryptContent(t, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), ok(t, r);
  }
  decryptContent(t, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), sk(t, r);
  }
  signUserOut(t) {
    this.store.deleteSessionData(), t && typeof location < "u" && location.href && (location.href = t);
  }
}
Bf.prototype.makeAuthRequest = Bf.prototype.makeAuthRequestToken;
const oE = () => typeof window > "u" ? [] : window.webbtc_stx_providers ? window.webbtc_stx_providers : [], sE = (e = []) => {
  if (typeof window > "u")
    return [];
  const t = oE(), n = e.filter((r) => t.find((o) => o.id === r.id) ? !1 : !!Xu(r.id));
  return t.concat(n);
}, Xu = (e) => e == null ? void 0 : e.split(".").reduce((t, n) => t == null ? void 0 : t[n], window), _b = "STX_PROVIDER", as = () => typeof window > "u" ? null : window.localStorage.getItem(_b), iE = (e) => {
  typeof window < "u" && window.localStorage.setItem(_b, e);
}, aE = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function cE(e, t) {
  const n = {};
  return Object.assign(n, aE, t), await fetch(e, n);
}
function lE(e) {
  let t = cE, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function uE(...e) {
  const { fetchLib: t, middlewares: n } = lE(e);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const a of n)
      typeof a.pre == "function" && (i = await Promise.resolve(a.pre({
        fetch: t,
        ...i
      })) ?? i);
    let c = await t(i.url, i.init);
    for (const a of n)
      typeof a.post == "function" && (c = await Promise.resolve(a.post({
        fetch: t,
        url: i.url,
        init: i.init,
        response: (c == null ? void 0 : c.clone()) ?? c
      })) ?? c);
    return c;
  };
}
var qa;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(qa || (qa = {}));
var Xi;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Xi || (Xi = {}));
var Eg;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Eg || (Eg = {}));
const dE = "https://api.mainnet.hiro.so", fE = "https://api.testnet.hiro.so", hE = "http://localhost:3999", pE = ["mainnet", "testnet", "devnet", "mocknet"];
class qi {
  constructor(t) {
    this.version = Xi.Mainnet, this.chainId = qa.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === Xi.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = t.url, this.fetchFn = t.fetchFn ?? uE();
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
qi.fromName = (e) => {
  switch (e) {
    case "mainnet":
      return new Mf();
    case "testnet":
      return new _f();
    case "devnet":
      return new gE();
    case "mocknet":
      return new Pb();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${pE.join(", ")}`);
  }
};
qi.fromNameOrNetwork = (e) => typeof e != "string" && "version" in e ? e : qi.fromName(e);
class Mf extends qi {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? dE,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Xi.Mainnet, this.chainId = qa.Mainnet;
  }
}
class _f extends qi {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? fE,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Xi.Testnet, this.chainId = qa.Testnet;
  }
}
class Pb extends qi {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? hE,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Xi.Testnet, this.chainId = qa.Testnet;
  }
}
const gE = Pb;
var Yi;
(function(e) {
  e[e.Mainnet = 1] = "Mainnet", e[e.Testnet = 2147483648] = "Testnet";
})(Yi || (Yi = {}));
var gu;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(gu || (gu = {}));
Yi.Mainnet;
var Ki;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Ki || (Ki = {}));
var Wi;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Wi || (Wi = {}));
Ki.Mainnet;
const yE = {
  chainId: Yi.Mainnet,
  transactionVersion: Ki.Mainnet,
  peerNetworkId: gu.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: Wi.MainnetSingleSig,
    multiSig: Wi.MainnetMultiSig
  },
  client: { baseUrl: Jm }
}, Pf = {
  chainId: Yi.Testnet,
  transactionVersion: Ki.Testnet,
  peerNetworkId: gu.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: Wi.TestnetSingleSig,
    multiSig: Wi.TestnetMultiSig
  },
  client: { baseUrl: Zm }
}, Zl = {
  ...Pf,
  addressVersion: { ...Pf.addressVersion },
  magicBytes: "id",
  client: { baseUrl: Qm }
}, mE = {
  ...Zl,
  addressVersion: { ...Zl.addressVersion },
  client: { ...Zl.client }
};
function wE(e) {
  switch (e) {
    case "mainnet":
      return yE;
    case "testnet":
      return Pf;
    case "devnet":
      return Zl;
    case "mocknet":
      return mE;
    default:
      throw new Error(`Unknown network name: ${e}`);
  }
}
function bE(e) {
  return typeof e == "string" ? wE(e) : e;
}
function SE(e) {
  const t = Object.values(e).filter((r) => typeof r == "number"), n = new Set(t);
  return (r) => n.has(r);
}
const $g = /* @__PURE__ */ new Map();
function Hb(e, t) {
  const n = $g.get(e);
  if (n !== void 0)
    return n(t);
  const r = SE(e);
  return $g.set(e, r), Hb(e, t);
}
let hn = class {
  constructor(t) {
    this.consumed = 0, this.source = typeof t == "string" ? Kt(t) : t;
  }
  readBytes(t) {
    const n = this.source.subarray(this.consumed, this.consumed + t);
    return this.consumed += t, n;
  }
  readUInt32BE() {
    return dx(this.readBytes(4), 0);
  }
  readUInt8() {
    return lx(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return ax(this.readBytes(2), 0);
  }
  readBigUIntLE(t) {
    const n = this.readBytes(t).slice().reverse(), r = ot(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(t) {
    const n = this.readBytes(t), r = ot(n);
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
    if (Hb(t, r))
      return r;
    throw n(r);
  }
};
const xE = 128, vE = 128, Ub = 16, Oi = 32, Hf = 80, qu = 65, kE = 32, AE = 64, yu = 34, EE = 1 + 16 * 1024 * 1024, $E = 165, IE = 16, LE = 16, CE = 20, TE = LE + 2 + CE, NE = TE + 4, BE = EE + ($E + IE * NE);
var tn;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(tn || (tn = {}));
var Uf;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3", e[e.Clarity4 = 4] = "Clarity4", e[e.Clarity5 = 5] = "Clarity5", e[e.Clarity6 = 6] = "Clarity6";
})(Uf || (Uf = {}));
var Fr;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(Fr || (Fr = {}));
const Cd = ["onChainOnly", "offChainOnly", "any"];
Cd[0] + "", Fr.OnChainOnly, Cd[1] + "", Fr.OffChainOnly, Cd[2] + "", Fr.Any, Fr.OnChainOnly + "", Fr.OnChainOnly, Fr.OffChainOnly + "", Fr.OffChainOnly, Fr.Any + "", Fr.Any;
var mu;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny", e[e.Originator = 3] = "Originator";
})(mu || (mu = {}));
var Sn;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible", e[e.Staking = 3] = "Staking", e[e.PoX = 4] = "PoX";
})(Sn || (Sn = {}));
var Hn;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(Hn || (Hn = {}));
var un;
(function(e) {
  e[e.P2PKH = 0] = "P2PKH", e[e.P2SH = 1] = "P2SH", e[e.P2WPKH = 2] = "P2WPKH", e[e.P2WSH = 3] = "P2WSH", e[e.P2SHNonSequential = 5] = "P2SHNonSequential", e[e.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(un || (un = {}));
var Cn;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(Cn || (Cn = {}));
var Cc;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(Cc || (Cc = {}));
var Of;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend", e[e.MaybeSent = 18] = "MaybeSent";
})(Of || (Of = {}));
var Df;
(function(e) {
  e[e.WillNotPerform = 48] = "WillNotPerform", e[e.MayPerform = 49] = "MayPerform", e[e.WillPerform = 50] = "WillPerform";
})(Df || (Df = {}));
var kr;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(kr || (kr = {}));
var Ig;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Ig || (Ig = {}));
var Ff;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended", e[e.ExtendedRuntime = 2] = "ExtendedRuntime", e[e.ExtendedReadCount = 3] = "ExtendedReadCount", e[e.ExtendedReadLength = 4] = "ExtendedReadLength", e[e.ExtendedWriteCount = 5] = "ExtendedWriteCount", e[e.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(Ff || (Ff = {}));
var fo;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(fo || (fo = {}));
var Lg;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.ServerFailureDatabase = "ServerFailureDatabase", e.ServerFailureOther = "ServerFailureOther";
})(Lg || (Lg = {}));
let Yu = class extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, Ca = class extends Yu {
  constructor(t) {
    super(t);
  }
}, Sr = class extends Yu {
  constructor(t) {
    super(t);
  }
}, wu = class extends Yu {
  constructor(t) {
    super(t);
  }
}, Mi = class extends Yu {
  constructor(t) {
    super(t);
  }
};
function jf(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function ME(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function Ob(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function _E(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  jf(e.outputLen), jf(e.blockLen);
}
function PE(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function HE(e, t) {
  Ob(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const _i = {
  number: jf,
  bool: ME,
  bytes: Ob,
  hash: _E,
  exists: PE,
  output: HE
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Td = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Co = (e, t) => e << 32 - t | e >>> t, UE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!UE)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function OE(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function Yh(e) {
  if (typeof e == "string" && (e = OE(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let Db = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function sa(e) {
  const t = (r) => e().update(Yh(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let Fb = class extends Db {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, _i.hash(t);
    const r = Yh(n);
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
    return _i.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    _i.exists(this), _i.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
  }
  digest() {
    const t = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(t), t;
  }
  _cloneInto(t) {
    t || (t = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: c } = this;
    return t = t, t.finished = s, t.destroyed = o, t.blockLen = i, t.outputLen = c, t.oHash = n._cloneInto(t.oHash), t.iHash = r._cloneInto(t.iHash), t;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const jb = (e, t, n) => new Fb(e, t).update(n).digest();
jb.create = (e, t) => new Fb(e, t);
function DE(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, u = r ? 0 : 4;
  e.setUint32(t + a, i, r), e.setUint32(t + u, c, r);
}
let Kh = class extends Db {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = Td(this.buffer);
  }
  update(t) {
    _i.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = Yh(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = Td(t);
        for (; s <= o - i; i += s)
          this.process(a, i);
        continue;
      }
      r.set(t.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    _i.exists(this), _i.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let d = i; d < s; d++)
      n[d] = 0;
    DE(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = Td(t), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const u = a / 4, p = this.get();
    if (u > p.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let d = 0; d < u; d++)
      c.setUint32(4 * d, p[d], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: c } = this;
    return t.length = s, t.pos = c, t.finished = o, t.destroyed = i, s % n && t.buffer.set(r), t;
  }
};
const FE = (e, t, n) => e & t ^ ~e & n, jE = (e, t, n) => e & t ^ e & n ^ t & n, RE = new Uint32Array([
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
]), Os = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Ds = new Uint32Array(64);
let Rb = class extends Kh {
  constructor() {
    super(64, 32, 8, !1), this.A = Os[0] | 0, this.B = Os[1] | 0, this.C = Os[2] | 0, this.D = Os[3] | 0, this.E = Os[4] | 0, this.F = Os[5] | 0, this.G = Os[6] | 0, this.H = Os[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: c, H: a } = this;
    return [t, n, r, s, o, i, c, a];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, a) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = c | 0, this.H = a | 0;
  }
  process(t, n) {
    for (let d = 0; d < 16; d++, n += 4)
      Ds[d] = t.getUint32(n, !1);
    for (let d = 16; d < 64; d++) {
      const g = Ds[d - 15], b = Ds[d - 2], v = Co(g, 7) ^ Co(g, 18) ^ g >>> 3, y = Co(b, 17) ^ Co(b, 19) ^ b >>> 10;
      Ds[d] = y + Ds[d - 7] + v + Ds[d - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: u, H: p } = this;
    for (let d = 0; d < 64; d++) {
      const g = Co(c, 6) ^ Co(c, 11) ^ Co(c, 25), b = p + g + FE(c, a, u) + RE[d] + Ds[d] | 0, y = (Co(r, 2) ^ Co(r, 13) ^ Co(r, 22)) + jE(r, s, o) | 0;
      p = u, u = a, a = c, c = i + b | 0, i = o, o = s, s = r, r = b + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, u = u + this.G | 0, p = p + this.H | 0, this.set(r, s, o, i, c, a, u, p);
  }
  roundClean() {
    Ds.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, zE = class extends Rb {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Wh = sa(() => new Rb());
sa(() => new zE());
const VE = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), zb = Uint8Array.from({ length: 16 }, (e, t) => t), GE = zb.map((e) => (9 * e + 5) % 16);
let Jh = [zb], Zh = [GE];
for (let e = 0; e < 4; e++)
  for (let t of [Jh, Zh])
    t.push(t[e].map((n) => VE[n]));
const Vb = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), XE = Jh.map((e, t) => e.map((n) => Vb[t][n])), qE = Zh.map((e, t) => e.map((n) => Vb[t][n])), YE = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), KE = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), vl = (e, t) => e << t | e >>> 32 - t;
function Cg(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const kl = new Uint32Array(16);
let WE = class extends Kh {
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
    for (let b = 0; b < 16; b++, n += 4)
      kl[b] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, a = c, u = this.h3 | 0, p = u, d = this.h4 | 0, g = d;
    for (let b = 0; b < 5; b++) {
      const v = 4 - b, y = YE[b], $ = KE[b], U = Jh[b], R = Zh[b], A = XE[b], M = qE[b];
      for (let H = 0; H < 16; H++) {
        const Q = vl(r + Cg(b, o, c, u) + kl[U[H]] + y, A[H]) + d | 0;
        r = d, d = u, u = vl(c, 10) | 0, c = o, o = Q;
      }
      for (let H = 0; H < 16; H++) {
        const Q = vl(s + Cg(v, i, a, p) + kl[R[H]] + $, M[H]) + g | 0;
        s = g, g = p, p = vl(a, 10) | 0, a = i, i = Q;
      }
    }
    this.set(this.h1 + c + p | 0, this.h2 + u + g | 0, this.h3 + d + s | 0, this.h4 + r + i | 0, this.h0 + o + a | 0);
  }
  roundClean() {
    kl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const JE = sa(() => new WE()), Al = BigInt(2 ** 32 - 1), Rf = BigInt(32);
function Gb(e, t = !1) {
  return t ? { h: Number(e & Al), l: Number(e >> Rf & Al) } : { h: Number(e >> Rf & Al) | 0, l: Number(e & Al) | 0 };
}
function ZE(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = Gb(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const QE = (e, t) => BigInt(e >>> 0) << Rf | BigInt(t >>> 0), e3 = (e, t, n) => e >>> n, t3 = (e, t, n) => e << 32 - n | t >>> n, n3 = (e, t, n) => e >>> n | t << 32 - n, r3 = (e, t, n) => e << 32 - n | t >>> n, o3 = (e, t, n) => e << 64 - n | t >>> n - 32, s3 = (e, t, n) => e >>> n - 32 | t << 64 - n, i3 = (e, t) => t, a3 = (e, t) => e, c3 = (e, t, n) => e << n | t >>> 32 - n, l3 = (e, t, n) => t << n | e >>> 32 - n, u3 = (e, t, n) => t << n - 32 | e >>> 64 - n, d3 = (e, t, n) => e << n - 32 | t >>> 64 - n;
function f3(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const h3 = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), p3 = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, g3 = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), y3 = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, m3 = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), w3 = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, $t = {
  fromBig: Gb,
  split: ZE,
  toBig: QE,
  shrSH: e3,
  shrSL: t3,
  rotrSH: n3,
  rotrSL: r3,
  rotrBH: o3,
  rotrBL: s3,
  rotr32H: i3,
  rotr32L: a3,
  rotlSH: c3,
  rotlSL: l3,
  rotlBH: u3,
  rotlBL: d3,
  add: f3,
  add3L: h3,
  add3H: p3,
  add4L: g3,
  add4H: y3,
  add5H: w3,
  add5L: m3
}, [b3, S3] = $t.split([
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
].map((e) => BigInt(e))), Fs = new Uint32Array(80), js = new Uint32Array(80);
let Ku = class extends Kh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: u, El: p, Fh: d, Fl: g, Gh: b, Gl: v, Hh: y, Hl: $ } = this;
    return [t, n, r, s, o, i, c, a, u, p, d, g, b, v, y, $];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, a, u, p, d, g, b, v, y, $) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = u | 0, this.El = p | 0, this.Fh = d | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = v | 0, this.Hh = y | 0, this.Hl = $ | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Fs[A] = t.getUint32(n), js[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const M = Fs[A - 15] | 0, H = js[A - 15] | 0, Q = $t.rotrSH(M, H, 1) ^ $t.rotrSH(M, H, 8) ^ $t.shrSH(M, H, 7), ie = $t.rotrSL(M, H, 1) ^ $t.rotrSL(M, H, 8) ^ $t.shrSL(M, H, 7), ee = Fs[A - 2] | 0, q = js[A - 2] | 0, S = $t.rotrSH(ee, q, 19) ^ $t.rotrBH(ee, q, 61) ^ $t.shrSH(ee, q, 6), T = $t.rotrSL(ee, q, 19) ^ $t.rotrBL(ee, q, 61) ^ $t.shrSL(ee, q, 6), F = $t.add4L(ie, T, js[A - 7], js[A - 16]), L = $t.add4H(F, Q, S, Fs[A - 7], Fs[A - 16]);
      Fs[A] = L | 0, js[A] = F | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: u, Dl: p, Eh: d, El: g, Fh: b, Fl: v, Gh: y, Gl: $, Hh: U, Hl: R } = this;
    for (let A = 0; A < 80; A++) {
      const M = $t.rotrSH(d, g, 14) ^ $t.rotrSH(d, g, 18) ^ $t.rotrBH(d, g, 41), H = $t.rotrSL(d, g, 14) ^ $t.rotrSL(d, g, 18) ^ $t.rotrBL(d, g, 41), Q = d & b ^ ~d & y, ie = g & v ^ ~g & $, ee = $t.add5L(R, H, ie, S3[A], js[A]), q = $t.add5H(ee, U, M, Q, b3[A], Fs[A]), S = ee | 0, T = $t.rotrSH(r, s, 28) ^ $t.rotrBH(r, s, 34) ^ $t.rotrBH(r, s, 39), F = $t.rotrSL(r, s, 28) ^ $t.rotrBL(r, s, 34) ^ $t.rotrBL(r, s, 39), L = r & o ^ r & c ^ o & c, V = s & i ^ s & a ^ i & a;
      U = y | 0, R = $ | 0, y = b | 0, $ = v | 0, b = d | 0, v = g | 0, { h: d, l: g } = $t.add(u | 0, p | 0, q | 0, S | 0), u = c | 0, p = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const J = $t.add3L(S, F, V);
      r = $t.add3H(J, q, T, L), s = J | 0;
    }
    ({ h: r, l: s } = $t.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = $t.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = $t.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: u, l: p } = $t.add(this.Dh | 0, this.Dl | 0, u | 0, p | 0), { h: d, l: g } = $t.add(this.Eh | 0, this.El | 0, d | 0, g | 0), { h: b, l: v } = $t.add(this.Fh | 0, this.Fl | 0, b | 0, v | 0), { h: y, l: $ } = $t.add(this.Gh | 0, this.Gl | 0, y | 0, $ | 0), { h: U, l: R } = $t.add(this.Hh | 0, this.Hl | 0, U | 0, R | 0), this.set(r, s, o, i, c, a, u, p, d, g, b, v, y, $, U, R);
  }
  roundClean() {
    Fs.fill(0), js.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, x3 = class extends Ku {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, v3 = class extends Ku {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, k3 = class extends Ku {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
sa(() => new Ku());
sa(() => new x3());
const A3 = sa(() => new v3());
sa(() => new k3());
var jt;
(function(e) {
  e.Int = "int", e.UInt = "uint", e.Buffer = "buffer", e.BoolTrue = "true", e.BoolFalse = "false", e.PrincipalStandard = "address", e.PrincipalContract = "contract", e.ResponseOk = "ok", e.ResponseErr = "err", e.OptionalNone = "none", e.OptionalSome = "some", e.List = "list", e.Tuple = "tuple", e.StringASCII = "ascii", e.StringUTF8 = "utf8";
})(jt || (jt = {}));
var Yn;
(function(e) {
  e[e.int = 0] = "int", e[e.uint = 1] = "uint", e[e.buffer = 2] = "buffer", e[e.true = 3] = "true", e[e.false = 4] = "false", e[e.address = 5] = "address", e[e.contract = 6] = "contract", e[e.ok = 7] = "ok", e[e.err = 8] = "err", e[e.none = 9] = "none", e[e.some = 10] = "some", e[e.list = 11] = "list", e[e.tuple = 12] = "tuple", e[e.ascii = 13] = "ascii", e[e.utf8 = 14] = "utf8";
})(Yn || (Yn = {}));
function Qh(e) {
  return Yn[e];
}
const E3 = () => ({ type: jt.BoolTrue }), $3 = () => ({ type: jt.BoolFalse }), I3 = (e) => {
  if (e.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: jt.Buffer, value: ot(e) };
}, Tg = BigInt("0xffffffffffffffffffffffffffffffff"), L3 = BigInt(0), Ng = BigInt("0x7fffffffffffffffffffffffffffffff"), Bg = BigInt("-170141183460469231731687303715884105728"), C3 = (e) => {
  typeof e == "string" && e.toLowerCase().startsWith("0x") && (e = xf(Kt(e))), Mr(e, Uint8Array) && (e = xf(e));
  const t = hr(e);
  if (t > Ng)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${Ng}`);
  if (t < Bg)
    throw new RangeError(`Cannot construct clarity integer form value less than ${Bg}`);
  return { type: jt.Int, value: t };
}, T3 = (e) => {
  const t = hr(e);
  if (t < L3)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (t > Tg)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${Tg}`);
  return { type: jt.UInt, value: t };
};
function N3(e) {
  return { type: jt.List, value: e };
}
function Xb() {
  return { type: jt.OptionalNone };
}
function qb(e) {
  return { type: jt.OptionalSome, value: e };
}
var Fe;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.Asset = 4] = "Asset", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(Fe || (Fe = {}));
function B3() {
  return {
    type: Fe.Address,
    version: Wi.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function Mg(e) {
  if (e && n1(e, yu))
    throw new Error(`Memo exceeds maximum length of ${yu} bytes`);
  return { type: Fe.MemoString, content: e };
}
function ep(e, t) {
  return {
    type: Fe.LengthPrefixedList,
    lengthPrefixBytes: t || 4,
    values: e
  };
}
function zf(e) {
  if (Kt(e).byteLength != qu)
    throw Error("Invalid signature");
  return {
    type: Fe.MessageSignature,
    data: e
  };
}
function M3(e, t, n) {
  return typeof e == "string" && (e = K3(e)), typeof n == "string" && (n = Mg(n)), {
    type: Fe.Payload,
    payloadType: tn.TokenTransfer,
    recipient: e,
    amount: hr(t),
    memo: n ?? Mg("")
  };
}
function _3(e, t, n, r) {
  return typeof t == "string" && (t = yo(t)), typeof n == "string" && (n = yo(n)), {
    type: Fe.Payload,
    payloadType: tn.ContractCall,
    contractAddress: typeof e == "string" ? yi(e) : e,
    contractName: t,
    functionName: n,
    functionArgs: r
  };
}
function P3(e) {
  return yo(e, 4, 1e5);
}
function _g(e, t, n) {
  return typeof e == "string" && (e = yo(e)), typeof t == "string" && (t = P3(t)), typeof n == "number" ? {
    type: Fe.Payload,
    payloadType: tn.VersionedSmartContract,
    clarityVersion: n,
    contractName: e,
    codeBody: t
  } : {
    type: Fe.Payload,
    payloadType: tn.SmartContract,
    contractName: e,
    codeBody: t
  };
}
function H3() {
  return { type: Fe.Payload, payloadType: tn.PoisonMicroblock };
}
function Pg(e, t) {
  if (e.byteLength != Oi)
    throw Error(`Coinbase buffer size must be ${Oi} bytes`);
  return t != null ? {
    type: Fe.Payload,
    payloadType: tn.CoinbaseToAltRecipient,
    coinbaseBytes: e,
    recipient: t
  } : {
    type: Fe.Payload,
    payloadType: tn.Coinbase,
    coinbaseBytes: e
  };
}
function U3(e, t, n) {
  if (e.byteLength != Oi)
    throw Error(`Coinbase buffer size must be ${Oi} bytes`);
  if (n.byteLength != Hf)
    throw Error(`VRF proof buffer size must be ${Hf} bytes`);
  return {
    type: Fe.Payload,
    payloadType: tn.NakamotoCoinbase,
    coinbaseBytes: e,
    recipient: t.type === jt.OptionalSome ? t.value : void 0,
    vrfProof: n
  };
}
function O3(e, t, n, r, s, o, i) {
  return {
    type: Fe.Payload,
    payloadType: tn.TenureChange,
    tenureHash: e,
    previousTenureHash: t,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function yo(e, t, n) {
  const r = t || 1, s = n || xE;
  if (n1(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Fe.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function D3(e, t, n) {
  return {
    type: Fe.Asset,
    address: yi(e),
    contractName: yo(t),
    assetName: yo(n)
  };
}
function yi(e) {
  const t = oa.c32addressDecode(e);
  return {
    type: Fe.Address,
    version: t[0],
    hash160: t[1]
  };
}
function F3(e, t) {
  const n = yi(e), r = yo(t);
  return {
    type: Fe.Principal,
    prefix: kr.Contract,
    address: n,
    contractName: r
  };
}
function j3(e) {
  const t = yi(e);
  return {
    type: Fe.Principal,
    prefix: kr.Standard,
    address: t
  };
}
function Ta(e, t) {
  return {
    pubKeyEncoding: e,
    type: Fe.TransactionAuthField,
    contents: t
  };
}
function es(e) {
  switch (e.type) {
    case Fe.Address:
      return Jc(e);
    case Fe.Principal:
      return Yb(e);
    case Fe.LengthPrefixedString:
      return Ka(e);
    case Fe.MemoString:
      return z3(e);
    case Fe.Asset:
      return Wb(e);
    case Fe.PostCondition:
      return Zb(e);
    case Fe.PublicKey:
      return Xf(e);
    case Fe.LengthPrefixedList:
      return tp(e);
    case Fe.Payload:
      return Qb(e);
    case Fe.TransactionAuthField:
      return Y3(e);
    case Fe.MessageSignature:
      return np(e);
  }
}
function Jc(e) {
  const t = [];
  return t.push(Kt(Xc(e.version, 1))), t.push(Kt(e.hash160)), jn(t);
}
function Ya(e) {
  const t = Mr(e, hn) ? e : new hn(e), n = Pu(ot(t.readBytes(1))), r = ot(t.readBytes(20));
  return { type: Fe.Address, version: n, hash160: r };
}
function Yb(e) {
  const t = [];
  return t.push(e.prefix), (e.prefix === kr.Standard || e.prefix === kr.Contract) && t.push(Jc(e.address)), e.prefix === kr.Contract && t.push(Ka(e.contractName)), jn(t);
}
function R3(e) {
  const t = Mr(e, hn) ? e : new hn(e), n = t.readUInt8Enum(kr, (o) => {
    throw new Sr(`Unexpected Principal payload type: ${o}`);
  });
  if (n === kr.Origin)
    return { type: Fe.Principal, prefix: n };
  const r = Ya(t);
  if (n === kr.Standard)
    return { type: Fe.Principal, prefix: n, address: r };
  const s = to(t);
  return {
    type: Fe.Principal,
    prefix: n,
    address: r,
    contractName: s
  };
}
function Ka(e) {
  const t = [], n = ta(e.content), r = n.byteLength;
  return t.push(Kt(Xc(r, e.lengthPrefixBytes))), t.push(n), jn(t);
}
function to(e, t, n) {
  t = t || 1;
  const r = Mr(e, hn) ? e : new hn(e), s = Pu(ot(r.readBytes(t))), o = qc(r.readBytes(s));
  return yo(o, t, n ?? 128);
}
function z3(e) {
  const t = [], n = ta(e.content), r = m4(ot(n), yu * 2);
  return t.push(Kt(r)), jn(t);
}
function Kb(e) {
  const t = Mr(e, hn) ? e : new hn(e);
  let n = qc(t.readBytes(yu));
  return n = n.replace(/\u0000*$/, ""), { type: Fe.MemoString, content: n };
}
function Wb(e) {
  const t = [];
  return t.push(Jc(e.address)), t.push(Ka(e.contractName)), t.push(Ka(e.assetName)), jn(t);
}
function Vf(e) {
  const t = Mr(e, hn) ? e : new hn(e);
  return {
    type: Fe.Asset,
    address: Ya(t),
    contractName: to(t),
    assetName: to(t)
  };
}
function tp(e) {
  const t = e.values, n = [];
  n.push(Kt(Xc(t.length, e.lengthPrefixBytes)));
  for (const r of t)
    n.push(es(r));
  return jn(n);
}
function Jb(e, t, n) {
  const r = Mr(e, hn) ? e : new hn(e), s = Pu(ot(r.readBytes(4))), o = [];
  for (let i = 0; i < s; i++)
    switch (t) {
      case Fe.Address:
        o.push(Ya(r));
        break;
      case Fe.LengthPrefixedString:
        o.push(to(r));
        break;
      case Fe.MemoString:
        o.push(Kb(r));
        break;
      case Fe.Asset:
        o.push(Vf(r));
        break;
      case Fe.PostCondition:
        o.push(G3(r));
        break;
      case Fe.PublicKey:
        o.push(qf(r));
        break;
      case Fe.TransactionAuthField:
        o.push(q3(r));
        break;
    }
  return ep(o, n);
}
function V3(e) {
  return ot(Zb(e));
}
function Zb(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(Yb(e.principal)), (e.conditionType === Sn.Fungible || e.conditionType === Sn.NonFungible) && t.push(Wb(e.asset)), e.conditionType === Sn.NonFungible && t.push(Ho(e.assetName)), t.push(e.conditionCode), e.conditionType === Sn.STX || e.conditionType === Sn.Fungible || e.conditionType === Sn.Staking) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new Ca("The post-condition amount may not be larger than 8 bytes");
    t.push(di(e.amount, 8));
  }
  return jn(t);
}
function G3(e) {
  const t = Mr(e, hn) ? e : new hn(e), n = t.readUInt8Enum(Sn, (c) => {
    throw new Sr(`Could not read ${c} as PostConditionType`);
  }), r = R3(t);
  let s, o, i;
  switch (n) {
    case Sn.STX:
      return s = t.readUInt8Enum(Cc, (a) => {
        throw new Sr(`Could not read ${a} as FungibleConditionCode`);
      }), i = BigInt(`0x${ot(t.readBytes(8))}`), {
        type: Fe.PostCondition,
        conditionType: Sn.STX,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case Sn.Fungible:
      return o = Vf(t), s = t.readUInt8Enum(Cc, (a) => {
        throw new Sr(`Could not read ${a} as FungibleConditionCode`);
      }), i = BigInt(`0x${ot(t.readBytes(8))}`), {
        type: Fe.PostCondition,
        conditionType: Sn.Fungible,
        principal: r,
        conditionCode: s,
        amount: i,
        asset: o
      };
    case Sn.NonFungible:
      o = Vf(t);
      const c = _o(t);
      return s = t.readUInt8Enum(Of, (a) => {
        throw new Sr(`Could not read ${a} as FungibleConditionCode`);
      }), {
        type: Fe.PostCondition,
        conditionType: Sn.NonFungible,
        principal: r,
        conditionCode: s,
        asset: o,
        assetName: c
      };
    case Sn.Staking:
      return s = t.readUInt8Enum(Cc, (a) => {
        throw new Sr(`Could not read ${a} as FungibleConditionCode`);
      }), i = BigInt(`0x${ot(t.readBytes(8))}`), {
        type: Fe.PostCondition,
        conditionType: Sn.Staking,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case Sn.PoX: {
      const a = t.readUInt8Enum(Df, (u) => {
        throw new Sr(`Could not read ${u} as PoxConditionCode`);
      });
      return {
        type: Fe.PostCondition,
        conditionType: Sn.PoX,
        principal: r,
        conditionCode: a
      };
    }
  }
}
function Qb(e) {
  const t = [];
  switch (t.push(e.payloadType), e.payloadType) {
    case tn.TokenTransfer:
      t.push(Ho(e.recipient)), t.push(di(e.amount, 8)), t.push(es(e.memo));
      break;
    case tn.ContractCall:
      t.push(es(e.contractAddress)), t.push(es(e.contractName)), t.push(es(e.functionName));
      const n = new Uint8Array(4);
      ji(n, e.functionArgs.length, 0), t.push(n), e.functionArgs.forEach((r) => {
        t.push(Ho(r));
      });
      break;
    case tn.SmartContract:
      t.push(es(e.contractName)), t.push(es(e.codeBody));
      break;
    case tn.VersionedSmartContract:
      t.push(e.clarityVersion), t.push(es(e.contractName)), t.push(es(e.codeBody));
      break;
    case tn.PoisonMicroblock:
      break;
    case tn.Coinbase:
      t.push(e.coinbaseBytes);
      break;
    case tn.CoinbaseToAltRecipient:
      t.push(e.coinbaseBytes), t.push(Ho(e.recipient));
      break;
    case tn.NakamotoCoinbase:
      t.push(e.coinbaseBytes), t.push(Ho(e.recipient ? qb(e.recipient) : Xb())), t.push(e.vrfProof);
      break;
    case tn.TenureChange:
      t.push(Kt(e.tenureHash)), t.push(Kt(e.previousTenureHash)), t.push(Kt(e.burnViewHash)), t.push(Kt(e.previousTenureEnd)), t.push(ji(new Uint8Array(4), e.previousTenureBlocks)), t.push(ux(new Uint8Array(1), e.cause)), t.push(Kt(e.publicKeyHash));
      break;
  }
  return jn(t);
}
function X3(e) {
  const t = Mr(e, hn) ? e : new hn(e);
  switch (t.readUInt8Enum(tn, (r) => {
    throw new Error(`Cannot recognize PayloadType: ${r}`);
  })) {
    case tn.TokenTransfer:
      const r = _o(t), s = hr(t.readBytes(8)), o = Kb(t);
      return M3(r, s, o);
    case tn.ContractCall:
      const i = Ya(t), c = to(t), a = to(t), u = [], p = t.readUInt32BE();
      for (let M = 0; M < p; M++) {
        const H = _o(t);
        u.push(H);
      }
      return _3(i, c, a, u);
    case tn.SmartContract:
      const d = to(t), g = to(t, 4, 1e5);
      return _g(d, g);
    case tn.VersionedSmartContract: {
      const M = t.readUInt8Enum(Uf, (ie) => {
        throw new Error(`Cannot recognize ClarityVersion: ${ie}`);
      }), H = to(t), Q = to(t, 4, BE);
      return _g(H, Q, M);
    }
    case tn.PoisonMicroblock:
      return H3();
    case tn.Coinbase: {
      const M = t.readBytes(Oi);
      return Pg(M);
    }
    case tn.CoinbaseToAltRecipient: {
      const M = t.readBytes(Oi), H = _o(t);
      return Pg(M, H);
    }
    case tn.NakamotoCoinbase: {
      const M = t.readBytes(Oi), H = _o(t), Q = t.readBytes(Hf);
      return U3(M, H, Q);
    }
    case tn.TenureChange:
      const b = ot(t.readBytes(20)), v = ot(t.readBytes(20)), y = ot(t.readBytes(20)), $ = ot(t.readBytes(32)), U = t.readUInt32BE(), R = t.readUInt8Enum(Ff, (M) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${M}`);
      }), A = ot(t.readBytes(20));
      return O3(b, v, y, $, U, R, A);
  }
}
function Gf(e) {
  const t = Mr(e, hn) ? e : new hn(e);
  return zf(ot(t.readBytes(qu)));
}
function q3(e) {
  const t = Mr(e, hn) ? e : new hn(e), n = t.readUInt8Enum(fo, (r) => {
    throw new Sr(`Could not read ${r} as AuthFieldType`);
  });
  switch (n) {
    case fo.PublicKeyCompressed:
      return Ta(Cn.Compressed, qf(t));
    case fo.PublicKeyUncompressed:
      return Ta(Cn.Uncompressed, rc(L4(qf(t).data)));
    case fo.SignatureCompressed:
      return Ta(Cn.Compressed, Gf(t));
    case fo.SignatureUncompressed:
      return Ta(Cn.Uncompressed, Gf(t));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(n)}`);
  }
}
function np(e) {
  return Kt(e.data);
}
function Y3(e) {
  const t = [];
  switch (e.contents.type) {
    case Fe.PublicKey:
      t.push(e.pubKeyEncoding === Cn.Compressed ? fo.PublicKeyCompressed : fo.PublicKeyUncompressed), t.push(Kt(I4(e.contents.data)));
      break;
    case Fe.MessageSignature:
      t.push(e.pubKeyEncoding === Cn.Compressed ? fo.SignatureCompressed : fo.SignatureUncompressed), t.push(np(e.contents));
      break;
  }
  return jn(t);
}
function Xf(e) {
  return e.data.slice();
}
function qf(e) {
  const t = Mr(e, hn) ? e : new hn(e), n = t.readUInt8(), r = n === 4 ? AE : kE;
  return rc(jn([n, t.readBytes(r)]));
}
function rp(e, t, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((t === un.P2PKH || t === un.P2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((t === un.P2WPKH || t === un.P2WSH || t === un.P2WSHNonSequential) && !r.map((s) => s.data).every(oc))
    throw Error("Public keys must be compressed for segwit");
  switch (t) {
    case un.P2PKH:
      return El(e, w4(r[0].data));
    case un.P2WPKH:
      return El(e, b4(r[0].data));
    case un.P2SH:
    case un.P2SHNonSequential:
      return El(e, S4(n, r.map(Xf)));
    case un.P2WSH:
    case un.P2WSHNonSequential:
      return El(e, x4(n, r.map(Xf)));
  }
}
function El(e, t) {
  return { type: Fe.Address, version: e, hash160: t };
}
function op(e) {
  return oa.c32address(e.version, e.hash160);
}
function Hg(e) {
  const [t, n, r] = e.split(/\.|::/);
  return D3(t, n, r);
}
function wc(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return F3(t, n);
  } else
    return j3(e);
}
function K3(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return Z3(t, n);
  } else
    return W3(e);
}
function W3(e) {
  const t = yi(e);
  return { type: jt.PrincipalStandard, value: op(t) };
}
function J3(e) {
  return { type: jt.PrincipalStandard, value: op(e) };
}
function Z3(e, t) {
  const n = yi(e), r = yo(t);
  return e1(n, r);
}
function e1(e, t) {
  if (ta(t.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return {
    type: jt.PrincipalContract,
    value: `${op(e)}.${t.content}`
  };
}
function Q3(e) {
  return { type: jt.ResponseErr, value: e };
}
function e4(e) {
  return { type: jt.ResponseOk, value: e };
}
const t4 = (e) => ({ type: jt.StringASCII, value: e }), n4 = (e) => ({ type: jt.StringUTF8, value: e });
function r4(e) {
  for (const t in e)
    if (!v4(t))
      throw new Error(`"${t}" is not a valid Clarity name`);
  return { type: jt.Tuple, value: e };
}
function _o(e) {
  let t;
  if (typeof e == "string") {
    const r = e.slice(0, 2).toLowerCase() === "0x";
    t = new hn(Kt(r ? e.slice(2) : e));
  } else e instanceof Uint8Array ? t = new hn(e) : t = e;
  switch (t.readUInt8Enum(Yn, (r) => {
    throw new Sr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case Yn.int:
      return C3(xf(t.readBytes(16)));
    case Yn.uint:
      return T3(t.readBytes(16));
    case Yn.buffer:
      const r = t.readUInt32BE();
      return I3(t.readBytes(r));
    case Yn.true:
      return E3();
    case Yn.false:
      return $3();
    case Yn.address:
      const s = Ya(t);
      return J3(s);
    case Yn.contract:
      const o = Ya(t), i = to(t);
      return e1(o, i);
    case Yn.ok:
      return e4(_o(t));
    case Yn.err:
      return Q3(_o(t));
    case Yn.none:
      return Xb();
    case Yn.some:
      return qb(_o(t));
    case Yn.list:
      const c = t.readUInt32BE(), a = [];
      for (let y = 0; y < c; y++)
        a.push(_o(t));
      return N3(a);
    case Yn.tuple:
      const u = t.readUInt32BE(), p = {};
      for (let y = 0; y < u; y++) {
        const $ = to(t).content;
        if ($ === void 0)
          throw new Sr('"content" is undefined');
        p[$] = _o(t);
      }
      return r4(p);
    case Yn.ascii:
      const d = t.readUInt32BE(), g = nx(t.readBytes(d));
      return t4(g);
    case Yn.utf8:
      const b = t.readUInt32BE(), v = qc(t.readBytes(b));
      return n4(v);
    default:
      throw new Sr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
function jo(e, t) {
  return jn([Qh(e), t]);
}
function o4(e) {
  return new Uint8Array([Qh(e.type)]);
}
function s4(e) {
  return e.type === jt.OptionalNone ? new Uint8Array([Qh(e.type)]) : jo(e.type, Ho(e.value));
}
function i4(e) {
  const t = new Uint8Array(4);
  return ji(t, Math.ceil(e.value.length / 2), 0), jo(e.type, Do(t, Kt(e.value)));
}
function a4(e) {
  const t = Th(JS(BigInt(e.value), BigInt(vE)), Ub);
  return jo(e.type, t);
}
function c4(e) {
  const t = Th(BigInt(e.value), Ub);
  return jo(e.type, t);
}
function l4(e) {
  return jo(e.type, Jc(yi(e.value)));
}
function u4(e) {
  const [t, n] = k4(e.value);
  return jo(e.type, Do(Jc(yi(t)), Ka(yo(n))));
}
function d4(e) {
  return jo(e.type, Ho(e.value));
}
function f4(e) {
  const t = [], n = new Uint8Array(4);
  ji(n, e.value.length, 0), t.push(n);
  for (const r of e.value) {
    const s = Ho(r);
    t.push(s);
  }
  return jo(e.type, jn(t));
}
function h4(e) {
  const t = [], n = new Uint8Array(4);
  ji(n, Object.keys(e.value).length, 0), t.push(n);
  const r = Object.keys(e.value).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = yo(s);
    t.push(Ka(o));
    const i = Ho(e.value[s]);
    t.push(i);
  }
  return jo(e.type, jn(t));
}
function t1(e, t) {
  const n = [], r = t == "ascii" ? tx(e.value) : ta(e.value), s = new Uint8Array(4);
  return ji(s, r.length, 0), n.push(s), n.push(r), jo(e.type, jn(n));
}
function p4(e) {
  return t1(e, "ascii");
}
function g4(e) {
  return t1(e, "utf8");
}
function Yf(e) {
  return ot(Ho(e));
}
function Ho(e) {
  switch (e.type) {
    case jt.BoolTrue:
    case jt.BoolFalse:
      return o4(e);
    case jt.OptionalNone:
    case jt.OptionalSome:
      return s4(e);
    case jt.Buffer:
      return i4(e);
    case jt.UInt:
      return c4(e);
    case jt.Int:
      return a4(e);
    case jt.PrincipalStandard:
      return l4(e);
    case jt.PrincipalContract:
      return u4(e);
    case jt.ResponseOk:
    case jt.ResponseErr:
      return d4(e);
    case jt.List:
      return f4(e);
    case jt.Tuple:
      return h4(e);
    case jt.StringASCII:
      return p4(e);
    case jt.StringUTF8:
      return g4(e);
    default:
      throw new Ca("Unable to serialize. Invalid Clarity Value.");
  }
}
const y4 = (e) => e.length % 2 ? `0${e}` : e, m4 = (e, t) => e.padEnd(t, "0"), n1 = (e, t) => e ? ta(e).length > t : !1;
function Kf(e) {
  return Mb(e);
}
const Hc = (e) => JE(Wh(e)), sp = (e) => ot(A3(e)), w4 = (e) => ot(Hc(e)), b4 = (e) => {
  const t = Hc(e), n = Do(new Uint8Array([0]), new Uint8Array([t.length]), t), r = Hc(n);
  return ot(r);
}, S4 = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + t.length), n.push(174);
  const r = jn(n), s = Hc(r);
  return ot(s);
}, x4 = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((a) => {
    n.push(a.length), n.push(a);
  }), n.push(80 + t.length), n.push(174);
  const r = jn(n), s = Wh(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = jn(o), c = Hc(i);
  return ot(c);
};
function v4(e) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(e) && e.length < 128;
}
function k4(e) {
  const [t, n] = e.split(".");
  if (!t || !n)
    throw new Error(`Invalid contract identifier: ${e}`);
  return [t, n];
}
On.hmacSha256Sync = (e, ...t) => {
  const n = jb.create(Wh, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function rc(e) {
  return e = typeof e == "string" ? Kt(e) : e, {
    type: Fe.PublicKey,
    data: e
  };
}
function A4(e, t, n = Cn.Compressed) {
  const r = ix(t), s = new Xr(O0(r.r), O0(r.s)), o = Mt.fromSignature(e, s, r.recoveryId), i = n === Cn.Compressed;
  return o.toHex(i);
}
function E4(e) {
  return typeof e == "string" ? e : ot(e);
}
const ip = E4;
function r1(e) {
  return (typeof e == "string" ? e.length / 2 : e.byteLength) === sx;
}
function oc(e) {
  return !ip(e).startsWith("04");
}
function $4(e) {
  e = Nh(e);
  const t = r1(e);
  return ot(Yc(e.slice(0, 32), t));
}
function I4(e) {
  return Mt.fromHex(ip(e)).toHex(!0);
}
function L4(e) {
  return Mt.fromHex(ip(e)).toHex(!1);
}
function C4(e, t) {
  e = Nh(e);
  const [n, r] = Uu(t, e.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  return Xc(r, 1) + Xr.fromHex(n).toCompactHex();
}
function ap() {
  return {
    type: Fe.MessageSignature,
    data: ot(new Uint8Array(qu))
  };
}
function o1(e, t, n, r) {
  const s = rp(0, e, 1, [rc(t)]).hash160, o = oc(t) ? Cn.Compressed : Cn.Uncompressed;
  return {
    hashMode: e,
    signer: s,
    nonce: hr(n),
    fee: hr(r),
    keyEncoding: o,
    signature: ap()
  };
}
function Uc(e) {
  return "signature" in e;
}
function Ug(e) {
  return e === un.P2SH || e === un.P2WSH;
}
function T4(e) {
  return e === un.P2SHNonSequential || e === un.P2WSHNonSequential;
}
function Og(e) {
  const t = Kf(e);
  return t.nonce = 0, t.fee = 0, Uc(t) ? t.signature = ap() : t.fields = [], {
    ...t,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function N4(e) {
  const t = [
    e.hashMode,
    Kt(e.signer),
    di(e.nonce, 8),
    di(e.fee, 8),
    e.keyEncoding,
    np(e.signature)
  ];
  return jn(t);
}
function B4(e) {
  const t = [
    e.hashMode,
    Kt(e.signer),
    di(e.nonce, 8),
    di(e.fee, 8)
  ], n = ep(e.fields);
  t.push(tp(n));
  const r = new Uint8Array(2);
  return cx(r, e.signaturesRequired, 0), t.push(r), jn(t);
}
function M4(e, t) {
  const n = ot(t.readBytes(20)), r = BigInt(`0x${ot(t.readBytes(8))}`), s = BigInt(`0x${ot(t.readBytes(8))}`), o = t.readUInt8Enum(Cn, (c) => {
    throw new Sr(`Could not parse ${c} as PubKeyEncoding`);
  });
  if (e === un.P2WPKH && o != Cn.Compressed)
    throw new Sr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = Gf(t);
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function _4(e, t) {
  const n = ot(t.readBytes(20)), r = BigInt("0x" + ot(t.readBytes(8))), s = BigInt("0x" + ot(t.readBytes(8))), o = Jb(t, Fe.TransactionAuthField).values;
  let i = !1, c = 0;
  for (const u of o)
    switch (u.contents.type) {
      case Fe.PublicKey:
        oc(u.contents.data) || (i = !0);
        break;
      case Fe.MessageSignature:
        if (u.pubKeyEncoding === Cn.Uncompressed && (i = !0), c += 1, c === 65536)
          throw new Mi("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const a = t.readUInt16BE();
  if (i && (e === un.P2WSH || e === un.P2WSHNonSequential))
    throw new Mi("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: a
  };
}
function Nd(e) {
  return Uc(e) ? N4(e) : B4(e);
}
function Bd(e) {
  const t = e.readUInt8Enum(un, (n) => {
    throw new Sr(`Could not parse ${n} as AddressHashMode`);
  });
  return t === un.P2PKH || t === un.P2WPKH ? M4(t, e) : _4(t, e);
}
function s1(e, t, n, r) {
  const o = e + ot(new Uint8Array([t])) + ot(di(n, 8)) + ot(di(r, 8));
  if (Kt(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return sp(Kt(o));
}
function i1(e, t, n) {
  const r = 33 + qu, s = oc(t.data) ? Cn.Compressed : Cn.Uncompressed, o = e + y4(s.toString(16)) + n, i = Kt(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return sp(i);
}
function P4(e, t, n, r, s) {
  const o = s1(e, t, n, r), i = C4(s, o), c = rc($4(s)), a = i1(o, c, i);
  return {
    nextSig: i,
    nextSigHash: a
  };
}
function a1(e, t, n, r, s, o) {
  const i = s1(e, t, n, r), c = rc(A4(i, o, s)), a = i1(i, c, o);
  return {
    pubKey: c,
    nextSigHash: a
  };
}
function H4() {
  const e = o1(un.P2PKH, "", 0, 0);
  return e.signer = B3().hash160, e.keyEncoding = Cn.Compressed, e.signature = ap(), e;
}
function Dg(e, t, n) {
  return Uc(e) ? U4(e, t, n) : O4(e, t, n);
}
function U4(e, t, n) {
  const { pubKey: r, nextSigHash: s } = a1(t, n, e.fee, e.nonce, e.keyEncoding, e.signature.data), o = rp(0, e.hashMode, 1, [r]).hash160;
  if (o !== e.signer)
    throw new Mi(`Signer hash does not equal hash of public key(s): ${o} != ${e.signer}`);
  return s;
}
function O4(e, t, n) {
  const r = [];
  let s = t, o = !1, i = 0;
  for (const a of e.fields)
    switch (a.contents.type) {
      case Fe.PublicKey:
        oc(a.contents.data) || (o = !0), r.push(a.contents);
        break;
      case Fe.MessageSignature:
        a.pubKeyEncoding === Cn.Uncompressed && (o = !0);
        const { pubKey: u, nextSigHash: p } = a1(s, n, e.fee, e.nonce, a.pubKeyEncoding, a.contents.data);
        if (Ug(e.hashMode) && (s = p), r.push(u), i += 1, i === 65536)
          throw new Mi("Too many signatures");
        break;
    }
  if (Ug(e.hashMode) && i !== e.signaturesRequired || T4(e.hashMode) && i < e.signaturesRequired)
    throw new Mi("Incorrect number of signatures");
  if (o && (e.hashMode === un.P2WSH || e.hashMode === un.P2WSHNonSequential))
    throw new Mi("Uncompressed keys are not allowed in this hash mode");
  const c = rp(0, e.hashMode, e.signaturesRequired, r).hash160;
  if (c !== e.signer)
    throw new Mi(`Signer hash does not equal hash of public key(s): ${c} != ${e.signer}`);
  return s;
}
function c1(e) {
  return {
    authType: Hn.Standard,
    spendingCondition: e
  };
}
function l1(e, t) {
  return {
    authType: Hn.Sponsored,
    spendingCondition: e,
    sponsorSpendingCondition: t || o1(un.P2PKH, "0".repeat(66), 0, 0)
  };
}
function Fg(e) {
  if (e.spendingCondition)
    switch (e.authType) {
      case Hn.Standard:
        return c1(Og(e.spendingCondition));
      case Hn.Sponsored:
        return l1(Og(e.spendingCondition), H4());
      default:
        throw new wu("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function D4(e, t) {
  switch (e.authType) {
    case Hn.Standard:
      return Dg(e.spendingCondition, t, Hn.Standard);
    case Hn.Sponsored:
      return Dg(e.spendingCondition, t, Hn.Standard);
    default:
      throw new wu("Invalid origin auth type");
  }
}
function F4(e, t) {
  switch (e.authType) {
    case Hn.Standard:
      const n = {
        ...e.spendingCondition,
        fee: hr(t)
      };
      return { ...e, spendingCondition: n };
    case Hn.Sponsored:
      const r = {
        ...e.sponsorSpendingCondition,
        fee: hr(t)
      };
      return { ...e, sponsorSpendingCondition: r };
  }
}
function j4(e, t) {
  const n = {
    ...e.spendingCondition,
    nonce: hr(t)
  };
  return {
    ...e,
    spendingCondition: n
  };
}
function R4(e, t) {
  const n = {
    ...e.sponsorSpendingCondition,
    nonce: hr(t)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function z4(e, t) {
  const n = {
    ...t,
    nonce: hr(t.nonce),
    fee: hr(t.fee)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function V4(e) {
  const t = [];
  switch (t.push(e.authType), e.authType) {
    case Hn.Standard:
      t.push(Nd(e.spendingCondition));
      break;
    case Hn.Sponsored:
      t.push(Nd(e.spendingCondition)), t.push(Nd(e.sponsorSpendingCondition));
      break;
  }
  return jn(t);
}
function G4(e) {
  const t = e.readUInt8Enum(Hn, (r) => {
    throw new Sr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (t) {
    case Hn.Standard:
      return n = Bd(e), c1(n);
    case Hn.Sponsored:
      n = Bd(e);
      const r = Bd(e);
      return l1(n, r);
  }
}
class X4 {
  constructor({ auth: t, payload: n, postConditions: r = ep([]), postConditionMode: s = mu.Deny, transactionVersion: o, chainId: i, network: c = "mainnet" }) {
    c = bE(c), this.transactionVersion = o ?? c.transactionVersion, this.chainId = i ?? c.chainId, this.auth = t, "amount" in n ? this.payload = {
      ...n,
      amount: hr(n.amount)
    } : this.payload = n, this.postConditionMode = s, this.postConditions = r, this.anchorMode = Fr.Any;
  }
  signBegin() {
    const t = Kf(this);
    return t.auth = Fg(t.auth), t.txid();
  }
  verifyBegin() {
    const t = Kf(this);
    return t.auth = Fg(t.auth), t.txid();
  }
  verifyOrigin() {
    return D4(this.auth, this.verifyBegin());
  }
  signNextOrigin(t, n) {
    if (this.auth.spendingCondition === void 0)
      throw new Error('"auth.spendingCondition" is undefined');
    if (this.auth.authType === void 0)
      throw new Error('"auth.authType" is undefined');
    return this.signAndAppend(this.auth.spendingCondition, t, Hn.Standard, n);
  }
  signNextSponsor(t, n) {
    if (this.auth.authType === Hn.Sponsored)
      return this.signAndAppend(this.auth.sponsorSpendingCondition, t, Hn.Sponsored, n);
    throw new Error('"auth.sponsorSpendingCondition" is undefined');
  }
  appendPubkey(t) {
    const n = typeof t == "object" && "type" in t ? t : rc(t), r = this.auth.spendingCondition;
    if (r && !Uc(r)) {
      const s = oc(n.data);
      r.fields.push(Ta(s ? Cn.Compressed : Cn.Uncompressed, n));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(t, n, r, s) {
    const { nextSig: o, nextSigHash: i } = P4(n, r, t.fee, t.nonce, s);
    if (Uc(t))
      t.signature = zf(o);
    else {
      const c = r1(s);
      t.fields.push(Ta(c ? Cn.Compressed : Cn.Uncompressed, zf(o)));
    }
    return i;
  }
  txid() {
    const t = this.serializeBytes();
    return sp(t);
  }
  setSponsor(t) {
    if (this.auth.authType != Hn.Sponsored)
      throw new wu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = z4(this.auth, t);
  }
  setFee(t) {
    this.auth = F4(this.auth, t);
  }
  setNonce(t) {
    this.auth = j4(this.auth, t);
  }
  setSponsorNonce(t) {
    if (this.auth.authType != Hn.Sponsored)
      throw new wu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = R4(this.auth, t);
  }
  serialize() {
    return ot(this.serializeBytes());
  }
  serializeBytes() {
    if (this.transactionVersion === void 0)
      throw new Ca('"transactionVersion" is undefined');
    if (this.chainId === void 0)
      throw new Ca('"chainId" is undefined');
    if (this.auth === void 0)
      throw new Ca('"auth" is undefined');
    if (this.payload === void 0)
      throw new Ca('"payload" is undefined');
    const t = [];
    t.push(this.transactionVersion);
    const n = new Uint8Array(4);
    return ji(n, this.chainId, 0), t.push(n), t.push(V4(this.auth)), t.push(this.anchorMode), t.push(this.postConditionMode), t.push(tp(this.postConditions)), t.push(Qb(this.payload)), jn(t);
  }
}
function q4(e) {
  const t = Mr(e, hn) ? e : new hn(e), n = t.readUInt8Enum(Ki, (p) => {
    throw new Error(`Could not parse ${p} as TransactionVersion`);
  }), r = t.readUInt32BE(), s = G4(t), o = t.readUInt8Enum(Fr, (p) => {
    throw new Error(`Could not parse ${p} as AnchorMode`);
  }), i = t.readUInt8Enum(mu, (p) => {
    throw new Error(`Could not parse ${p} as PostConditionMode`);
  }), c = Jb(t, Fe.PostCondition), a = X3(t), u = new X4({
    transactionVersion: n,
    chainId: r,
    auth: s,
    payload: a,
    postConditions: c,
    postConditionMode: i
  });
  return u.anchorMode = o, u;
}
const jg = BigInt("18446744073709551615");
function Md(e) {
  const t = hr(e);
  if (t < 0n || t > jg)
    throw new RangeError(`Post-condition amount must be between 0 and ${jg} (u64 max), received: ${t}`);
  return t;
}
var Wf;
(function(e) {
  e[e.eq = 1] = "eq", e[e.gt = 2] = "gt", e[e.lt = 4] = "lt", e[e.gte = 3] = "gte", e[e.lte = 5] = "lte", e[e.sent = 16] = "sent", e[e["not-sent"] = 17] = "not-sent", e[e["maybe-sent"] = 18] = "maybe-sent";
})(Wf || (Wf = {}));
var Jf;
(function(e) {
  e[e["will-not-perform"] = 48] = "will-not-perform", e[e["may-perform"] = 49] = "may-perform", e[e["will-perform"] = 50] = "will-perform";
})(Jf || (Jf = {}));
function Y4(e) {
  switch (e.type) {
    case "stx-postcondition":
      return {
        type: Fe.PostCondition,
        conditionType: Sn.STX,
        principal: e.address === "origin" ? { type: Fe.Principal, prefix: kr.Origin } : wc(e.address),
        conditionCode: $l(e.condition),
        amount: Md(e.amount)
      };
    case "ft-postcondition":
      return {
        type: Fe.PostCondition,
        conditionType: Sn.Fungible,
        principal: e.address === "origin" ? { type: Fe.Principal, prefix: kr.Origin } : wc(e.address),
        conditionCode: $l(e.condition),
        amount: Md(e.amount),
        asset: Hg(e.asset)
      };
    case "nft-postcondition":
      return {
        type: Fe.PostCondition,
        conditionType: Sn.NonFungible,
        principal: e.address === "origin" ? { type: Fe.Principal, prefix: kr.Origin } : wc(e.address),
        conditionCode: $l(e.condition),
        asset: Hg(e.asset),
        assetName: e.assetId
      };
    case "staking-postcondition":
      return {
        type: Fe.PostCondition,
        conditionType: Sn.Staking,
        principal: e.address === "origin" ? { type: Fe.Principal, prefix: kr.Origin } : wc(e.address),
        conditionCode: $l(e.condition),
        amount: Md(e.amount)
      };
    case "pox-postcondition":
      return {
        type: Fe.PostCondition,
        conditionType: Sn.PoX,
        principal: e.address === "origin" ? { type: Fe.Principal, prefix: kr.Origin } : wc(e.address),
        conditionCode: K4(e.condition)
      };
    default:
      throw new Error("Invalid post condition type");
  }
}
function $l(e) {
  return Wf[e];
}
function K4(e) {
  return Jf[e];
}
function u1(e) {
  const t = Y4(e);
  return V3(t);
}
function W4(e, t, n) {
  return lp(d1(e), n);
}
function d1(e, t) {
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
      r = r.padStart(r.length + r.length % 2, "0"), n = Oc(r);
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
    return BigInt(`0x${Q4(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function cp(e, t = 8) {
  return (typeof e == "bigint" ? e : d1(e)).toString(16).padStart(t * 2, "0");
}
function lp(e, t = 16) {
  const n = cp(e, t);
  return Oc(n);
}
function J4(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
const Z4 = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Q4(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += Z4[n];
  return t;
}
function Oc(e) {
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
function up(e) {
  return new TextEncoder().encode(e);
}
function e$(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function t$(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function Rg(e) {
  if (e.some(t$))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function dp(...e) {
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
function us(e) {
  return dp(...e.map((t) => typeof t == "number" ? Rg([t]) : t instanceof Array ? Rg(t) : t));
}
function Wu(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
var Zf;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(Zf || (Zf = {}));
Zf.Mainnet;
const n$ = 128, r$ = 128, f1 = 16;
var Qf;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.AssetInfo = 4] = "AssetInfo", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(Qf || (Qf = {}));
var zg;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(zg || (zg = {}));
var Vg;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3";
})(Vg || (Vg = {}));
var co;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(co || (co = {}));
const _d = ["onChainOnly", "offChainOnly", "any"];
_d[0] + "", co.OnChainOnly, _d[1] + "", co.OffChainOnly, _d[2] + "", co.Any, co.OnChainOnly + "", co.OnChainOnly, co.OffChainOnly + "", co.OffChainOnly, co.Any + "", co.Any;
var eh;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(eh || (eh = {}));
eh.Mainnet;
var Gg;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny";
})(Gg || (Gg = {}));
var Ci;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Ci || (Ci = {}));
var Xg;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(Xg || (Xg = {}));
var qg;
(function(e) {
  e[e.SerializeP2PKH = 0] = "SerializeP2PKH", e[e.SerializeP2SH = 1] = "SerializeP2SH", e[e.SerializeP2WPKH = 2] = "SerializeP2WPKH", e[e.SerializeP2WSH = 3] = "SerializeP2WSH", e[e.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", e[e.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(qg || (qg = {}));
var Yg;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Yg || (Yg = {}));
var Kg;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(Kg || (Kg = {}));
var Wg;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(Wg || (Wg = {}));
var Jg;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend";
})(Jg || (Jg = {}));
var th;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(th || (th = {}));
var Zg;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Zg || (Zg = {}));
var Qg;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.TooMuchChaining = "TooMuchChaining", e.ConflictingNonceInMempool = "ConflictingNonceInMempool", e.BadTransactionVersion = "BadTransactionVersion", e.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", e.TransferAmountMustBePositive = "TransferAmountMustBePositive", e.ServerFailureDatabase = "ServerFailureDatabase", e.EstimatorError = "EstimatorError", e.TemporarilyBlacklisted = "TemporarilyBlacklisted", e.ServerFailureOther = "ServerFailureOther";
})(Qg || (Qg = {}));
function nh(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function o$(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function h1(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function s$(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  nh(e.outputLen), nh(e.blockLen);
}
function i$(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function a$(e, t) {
  h1(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Pd = {
  number: nh,
  bool: o$,
  bytes: h1,
  hash: s$,
  exists: i$,
  output: a$
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Hd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), To = (e, t) => e << 32 - t | e >>> t, c$ = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!c$)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function l$(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function p1(e) {
  if (typeof e == "string" && (e = l$(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let u$ = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function ia(e) {
  const t = (r) => e().update(p1(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function d$(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, u = r ? 0 : 4;
  e.setUint32(t + a, i, r), e.setUint32(t + u, c, r);
}
let fp = class extends u$ {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = Hd(this.buffer);
  }
  update(t) {
    Pd.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = p1(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = Hd(t);
        for (; s <= o - i; i += s)
          this.process(a, i);
        continue;
      }
      r.set(t.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Pd.exists(this), Pd.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let d = i; d < s; d++)
      n[d] = 0;
    d$(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = Hd(t), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const u = a / 4, p = this.get();
    if (u > p.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let d = 0; d < u; d++)
      c.setUint32(4 * d, p[d], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: c } = this;
    return t.length = s, t.pos = c, t.finished = o, t.destroyed = i, s % n && t.buffer.set(r), t;
  }
};
const f$ = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), g1 = Uint8Array.from({ length: 16 }, (e, t) => t), h$ = g1.map((e) => (9 * e + 5) % 16);
let hp = [g1], pp = [h$];
for (let e = 0; e < 4; e++)
  for (let t of [hp, pp])
    t.push(t[e].map((n) => f$[n]));
const y1 = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), p$ = hp.map((e, t) => e.map((n) => y1[t][n])), g$ = pp.map((e, t) => e.map((n) => y1[t][n])), y$ = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), m$ = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Il = (e, t) => e << t | e >>> 32 - t;
function ey(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Ll = new Uint32Array(16);
let w$ = class extends fp {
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
    for (let b = 0; b < 16; b++, n += 4)
      Ll[b] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, a = c, u = this.h3 | 0, p = u, d = this.h4 | 0, g = d;
    for (let b = 0; b < 5; b++) {
      const v = 4 - b, y = y$[b], $ = m$[b], U = hp[b], R = pp[b], A = p$[b], M = g$[b];
      for (let H = 0; H < 16; H++) {
        const Q = Il(r + ey(b, o, c, u) + Ll[U[H]] + y, A[H]) + d | 0;
        r = d, d = u, u = Il(c, 10) | 0, c = o, o = Q;
      }
      for (let H = 0; H < 16; H++) {
        const Q = Il(s + ey(v, i, a, p) + Ll[R[H]] + $, M[H]) + g | 0;
        s = g, g = p, p = Il(a, 10) | 0, a = i, i = Q;
      }
    }
    this.set(this.h1 + c + p | 0, this.h2 + u + g | 0, this.h3 + d + s | 0, this.h4 + r + i | 0, this.h0 + o + a | 0);
  }
  roundClean() {
    Ll.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
ia(() => new w$());
const b$ = (e, t, n) => e & t ^ ~e & n, S$ = (e, t, n) => e & t ^ e & n ^ t & n, x$ = new Uint32Array([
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
]), Rs = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), zs = new Uint32Array(64);
let m1 = class extends fp {
  constructor() {
    super(64, 32, 8, !1), this.A = Rs[0] | 0, this.B = Rs[1] | 0, this.C = Rs[2] | 0, this.D = Rs[3] | 0, this.E = Rs[4] | 0, this.F = Rs[5] | 0, this.G = Rs[6] | 0, this.H = Rs[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: c, H: a } = this;
    return [t, n, r, s, o, i, c, a];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, a) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = c | 0, this.H = a | 0;
  }
  process(t, n) {
    for (let d = 0; d < 16; d++, n += 4)
      zs[d] = t.getUint32(n, !1);
    for (let d = 16; d < 64; d++) {
      const g = zs[d - 15], b = zs[d - 2], v = To(g, 7) ^ To(g, 18) ^ g >>> 3, y = To(b, 17) ^ To(b, 19) ^ b >>> 10;
      zs[d] = y + zs[d - 7] + v + zs[d - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: u, H: p } = this;
    for (let d = 0; d < 64; d++) {
      const g = To(c, 6) ^ To(c, 11) ^ To(c, 25), b = p + g + b$(c, a, u) + x$[d] + zs[d] | 0, y = (To(r, 2) ^ To(r, 13) ^ To(r, 22)) + S$(r, s, o) | 0;
      p = u, u = a, a = c, c = i + b | 0, i = o, o = s, s = r, r = b + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, u = u + this.G | 0, p = p + this.H | 0, this.set(r, s, o, i, c, a, u, p);
  }
  roundClean() {
    zs.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, v$ = class extends m1 {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
ia(() => new m1());
ia(() => new v$());
const Cl = BigInt(2 ** 32 - 1), rh = BigInt(32);
function w1(e, t = !1) {
  return t ? { h: Number(e & Cl), l: Number(e >> rh & Cl) } : { h: Number(e >> rh & Cl) | 0, l: Number(e & Cl) | 0 };
}
function k$(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = w1(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const A$ = (e, t) => BigInt(e >>> 0) << rh | BigInt(t >>> 0), E$ = (e, t, n) => e >>> n, $$ = (e, t, n) => e << 32 - n | t >>> n, I$ = (e, t, n) => e >>> n | t << 32 - n, L$ = (e, t, n) => e << 32 - n | t >>> n, C$ = (e, t, n) => e << 64 - n | t >>> n - 32, T$ = (e, t, n) => e >>> n - 32 | t << 64 - n, N$ = (e, t) => t, B$ = (e, t) => e, M$ = (e, t, n) => e << n | t >>> 32 - n, _$ = (e, t, n) => t << n | e >>> 32 - n, P$ = (e, t, n) => t << n - 32 | e >>> 64 - n, H$ = (e, t, n) => e << n - 32 | t >>> 64 - n;
function U$(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const O$ = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), D$ = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, F$ = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), j$ = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, R$ = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), z$ = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, It = {
  fromBig: w1,
  split: k$,
  toBig: A$,
  shrSH: E$,
  shrSL: $$,
  rotrSH: I$,
  rotrSL: L$,
  rotrBH: C$,
  rotrBL: T$,
  rotr32H: N$,
  rotr32L: B$,
  rotlSH: M$,
  rotlSL: _$,
  rotlBH: P$,
  rotlBL: H$,
  add: U$,
  add3L: O$,
  add3H: D$,
  add4L: F$,
  add4H: j$,
  add5H: z$,
  add5L: R$
}, [V$, G$] = It.split([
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
].map((e) => BigInt(e))), Vs = new Uint32Array(80), Gs = new Uint32Array(80);
let Ju = class extends fp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: u, El: p, Fh: d, Fl: g, Gh: b, Gl: v, Hh: y, Hl: $ } = this;
    return [t, n, r, s, o, i, c, a, u, p, d, g, b, v, y, $];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, a, u, p, d, g, b, v, y, $) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = u | 0, this.El = p | 0, this.Fh = d | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = v | 0, this.Hh = y | 0, this.Hl = $ | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Vs[A] = t.getUint32(n), Gs[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const M = Vs[A - 15] | 0, H = Gs[A - 15] | 0, Q = It.rotrSH(M, H, 1) ^ It.rotrSH(M, H, 8) ^ It.shrSH(M, H, 7), ie = It.rotrSL(M, H, 1) ^ It.rotrSL(M, H, 8) ^ It.shrSL(M, H, 7), ee = Vs[A - 2] | 0, q = Gs[A - 2] | 0, S = It.rotrSH(ee, q, 19) ^ It.rotrBH(ee, q, 61) ^ It.shrSH(ee, q, 6), T = It.rotrSL(ee, q, 19) ^ It.rotrBL(ee, q, 61) ^ It.shrSL(ee, q, 6), F = It.add4L(ie, T, Gs[A - 7], Gs[A - 16]), L = It.add4H(F, Q, S, Vs[A - 7], Vs[A - 16]);
      Vs[A] = L | 0, Gs[A] = F | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: u, Dl: p, Eh: d, El: g, Fh: b, Fl: v, Gh: y, Gl: $, Hh: U, Hl: R } = this;
    for (let A = 0; A < 80; A++) {
      const M = It.rotrSH(d, g, 14) ^ It.rotrSH(d, g, 18) ^ It.rotrBH(d, g, 41), H = It.rotrSL(d, g, 14) ^ It.rotrSL(d, g, 18) ^ It.rotrBL(d, g, 41), Q = d & b ^ ~d & y, ie = g & v ^ ~g & $, ee = It.add5L(R, H, ie, G$[A], Gs[A]), q = It.add5H(ee, U, M, Q, V$[A], Vs[A]), S = ee | 0, T = It.rotrSH(r, s, 28) ^ It.rotrBH(r, s, 34) ^ It.rotrBH(r, s, 39), F = It.rotrSL(r, s, 28) ^ It.rotrBL(r, s, 34) ^ It.rotrBL(r, s, 39), L = r & o ^ r & c ^ o & c, V = s & i ^ s & a ^ i & a;
      U = y | 0, R = $ | 0, y = b | 0, $ = v | 0, b = d | 0, v = g | 0, { h: d, l: g } = It.add(u | 0, p | 0, q | 0, S | 0), u = c | 0, p = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const J = It.add3L(S, F, V);
      r = It.add3H(J, q, T, L), s = J | 0;
    }
    ({ h: r, l: s } = It.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = It.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = It.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: u, l: p } = It.add(this.Dh | 0, this.Dl | 0, u | 0, p | 0), { h: d, l: g } = It.add(this.Eh | 0, this.El | 0, d | 0, g | 0), { h: b, l: v } = It.add(this.Fh | 0, this.Fl | 0, b | 0, v | 0), { h: y, l: $ } = It.add(this.Gh | 0, this.Gl | 0, y | 0, $ | 0), { h: U, l: R } = It.add(this.Hh | 0, this.Hl | 0, U | 0, R | 0), this.set(r, s, o, i, c, a, u, p, d, g, b, v, y, $, U, R);
  }
  roundClean() {
    Vs.fill(0), Gs.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, X$ = class extends Ju {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, q$ = class extends Ju {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, Y$ = class extends Ju {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
ia(() => new Ju());
ia(() => new X$());
ia(() => new q$());
ia(() => new Y$());
function K$(e, t, n) {
  const s = n$;
  if (d5(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Qf.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: 1,
    maxLengthBytes: s
  };
}
var Qn;
(function(e) {
  e[e.Int = 0] = "Int", e[e.UInt = 1] = "UInt", e[e.Buffer = 2] = "Buffer", e[e.BoolTrue = 3] = "BoolTrue", e[e.BoolFalse = 4] = "BoolFalse", e[e.PrincipalStandard = 5] = "PrincipalStandard", e[e.PrincipalContract = 6] = "PrincipalContract", e[e.ResponseOk = 7] = "ResponseOk", e[e.ResponseErr = 8] = "ResponseErr", e[e.OptionalNone = 9] = "OptionalNone", e[e.OptionalSome = 10] = "OptionalSome", e[e.List = 11] = "List", e[e.Tuple = 12] = "Tuple", e[e.StringASCII = 13] = "StringASCII", e[e.StringUTF8 = 14] = "StringUTF8";
})(Qn || (Qn = {}));
let W$ = class extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, b1 = class extends W$ {
  constructor(t) {
    super(t);
  }
};
function Zu(e) {
  const t = [];
  return t.push(Oc(cp(e.version, 1))), t.push(Oc(e.hash160)), us(t);
}
function J$(e) {
  const t = [];
  return t.push(e.prefix), t.push(Zu(e.address)), e.prefix === th.Contract && t.push(Dc(e.contractName)), us(t);
}
function Dc(e) {
  const t = [], n = up(e.content), r = n.byteLength;
  return t.push(Oc(cp(r, e.lengthPrefixBytes))), t.push(n), us(t);
}
function Z$(e) {
  const t = [];
  return t.push(Zu(e.address)), t.push(Dc(e.contractName)), t.push(Dc(e.assetName)), us(t);
}
function S1(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(J$(e.principal)), (e.conditionType === Ci.Fungible || e.conditionType === Ci.NonFungible) && t.push(Z$(e.assetInfo)), e.conditionType === Ci.NonFungible && t.push(fi(e.assetName)), t.push(e.conditionCode), e.conditionType === Ci.STX || e.conditionType === Ci.Fungible) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new b1("The post-condition amount may not be larger than 8 bytes");
    t.push(W4(e.amount, !1, 8));
  }
  return us(t);
}
function Ro(e, t) {
  return us([e, t]);
}
function Q$(e) {
  return new Uint8Array([e.type]);
}
function e5(e) {
  return e.type === Qn.OptionalNone ? new Uint8Array([e.type]) : Ro(e.type, fi(e.value));
}
function t5(e) {
  const t = new Uint8Array(4);
  return Wu(t, e.buffer.length, 0), Ro(e.type, dp(t, e.buffer));
}
function n5(e) {
  const t = lp(J4(e.value, BigInt(r$)), f1);
  return Ro(e.type, t);
}
function r5(e) {
  const t = lp(e.value, f1);
  return Ro(e.type, t);
}
function o5(e) {
  return Ro(e.type, Zu(e.address));
}
function s5(e) {
  return Ro(e.type, dp(Zu(e.address), Dc(e.contractName)));
}
function i5(e) {
  return Ro(e.type, fi(e.value));
}
function a5(e) {
  const t = [], n = new Uint8Array(4);
  Wu(n, e.list.length, 0), t.push(n);
  for (const r of e.list) {
    const s = fi(r);
    t.push(s);
  }
  return Ro(e.type, us(t));
}
function c5(e) {
  const t = [], n = new Uint8Array(4);
  Wu(n, Object.keys(e.data).length, 0), t.push(n);
  const r = Object.keys(e.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = K$(s);
    t.push(Dc(o));
    const i = fi(e.data[s]);
    t.push(i);
  }
  return Ro(e.type, us(t));
}
function x1(e, t) {
  const n = [], r = t == "ascii" ? e$(e.data) : up(e.data), s = new Uint8Array(4);
  return Wu(s, r.length, 0), n.push(s), n.push(r), Ro(e.type, us(n));
}
function l5(e) {
  return x1(e, "ascii");
}
function u5(e) {
  return x1(e, "utf8");
}
function fi(e) {
  switch (e.type) {
    case Qn.BoolTrue:
    case Qn.BoolFalse:
      return Q$(e);
    case Qn.OptionalNone:
    case Qn.OptionalSome:
      return e5(e);
    case Qn.Buffer:
      return t5(e);
    case Qn.UInt:
      return r5(e);
    case Qn.Int:
      return n5(e);
    case Qn.PrincipalStandard:
      return o5(e);
    case Qn.PrincipalContract:
      return s5(e);
    case Qn.ResponseOk:
    case Qn.ResponseErr:
      return i5(e);
    case Qn.List:
      return a5(e);
    case Qn.Tuple:
      return c5(e);
    case Qn.StringASCII:
      return l5(e);
    case Qn.StringUTF8:
      return u5(e);
    default:
      throw new b1("Unable to serialize. Invalid Clarity Value.");
  }
}
const d5 = (e, t) => e ? up(e).length > t : !1, f5 = "connect-ui";
let Ql, v1, jr = !1, oh = !1;
const cs = (e, t = "") => () => {
}, h5 = (e, t) => () => {
}, p5 = "{visibility:hidden}.hydrated{visibility:inherit}", ty = {}, g5 = "http://www.w3.org/2000/svg", y5 = "http://www.w3.org/1999/xhtml", m5 = (e) => e != null, gp = (e) => (e = typeof e, e === "object" || e === "function");
function k1(e) {
  var t, n, r;
  return (r = (n = (t = e.head) === null || t === void 0 ? void 0 : t.querySelector('meta[name="csp-nonce"]')) === null || n === void 0 ? void 0 : n.getAttribute("content")) !== null && r !== void 0 ? r : void 0;
}
const St = (e, t, ...n) => {
  let r = null, s = !1, o = !1;
  const i = [], c = (u) => {
    for (let p = 0; p < u.length; p++)
      r = u[p], Array.isArray(r) ? c(r) : r != null && typeof r != "boolean" && ((s = typeof e != "function" && !gp(r)) && (r = String(r)), s && o ? i[i.length - 1].$text$ += r : i.push(s ? sh(null, r) : r), o = s);
  };
  if (c(n), t) {
    const u = t.className || t.class;
    u && (t.class = typeof u != "object" ? u : Object.keys(u).filter((p) => u[p]).join(" "));
  }
  const a = sh(e, null);
  return a.$attrs$ = t, i.length > 0 && (a.$children$ = i), a;
}, sh = (e, t) => {
  const n = {
    $flags$: 0,
    $tag$: e,
    $text$: t,
    $elm$: null,
    $children$: null
  };
  return n.$attrs$ = null, n;
}, w5 = {}, b5 = (e) => e && e.$tag$ === w5, S5 = (e, t) => e != null && !gp(e) && t & 4 ? e === "false" ? !1 : e === "" || !!e : e, x5 = (e) => sc(e).$hostElement$, v5 = (e, t, n) => {
  const r = fr.ce(t, n);
  return e.dispatchEvent(r), r;
}, ny = /* @__PURE__ */ new WeakMap(), k5 = (e, t, n) => {
  let r = bu.get(e);
  z5 && n ? (r = r || new CSSStyleSheet(), typeof r == "string" ? r = t : r.replaceSync(t)) : r = t, bu.set(e, r);
}, A5 = (e, t, n, r) => {
  var s;
  let o = A1(t);
  const i = bu.get(o);
  if (e = e.nodeType === 11 ? e : Uo, i)
    if (typeof i == "string") {
      e = e.head || e;
      let c = ny.get(e), a;
      if (c || ny.set(e, c = /* @__PURE__ */ new Set()), !c.has(o)) {
        {
          a = Uo.createElement("style"), a.innerHTML = i;
          const u = (s = fr.$nonce$) !== null && s !== void 0 ? s : k1(Uo);
          u != null && a.setAttribute("nonce", u), e.insertBefore(a, e.querySelector("link"));
        }
        c && c.add(o);
      }
    } else e.adoptedStyleSheets.includes(i) || (e.adoptedStyleSheets = [...e.adoptedStyleSheets, i]);
  return o;
}, E5 = (e) => {
  const t = e.$cmpMeta$, n = e.$hostElement$, r = t.$flags$, s = cs("attachStyles", t.$tagName$), o = A5(n.shadowRoot ? n.shadowRoot : n.getRootNode(), t);
  r & 10 && (n["s-sc"] = o, n.classList.add(o + "-h")), s();
}, A1 = (e, t) => "sc-" + e.$tagName$, ry = (e, t, n, r, s, o) => {
  if (n !== r) {
    let i = sy(e, t), c = t.toLowerCase();
    if (t === "class") {
      const a = e.classList, u = oy(n), p = oy(r);
      a.remove(...u.filter((d) => d && !p.includes(d))), a.add(...p.filter((d) => d && !u.includes(d)));
    } else if (!i && t[0] === "o" && t[1] === "n")
      t[2] === "-" ? t = t.slice(3) : sy(Qu, c) ? t = c.slice(2) : t = c[2] + t.slice(3), n && fr.rel(e, t, n, !1), r && fr.ael(e, t, r, !1);
    else {
      const a = gp(r);
      if ((i || a && r !== null) && !s)
        try {
          if (e.tagName.includes("-"))
            e[t] = r;
          else {
            const u = r ?? "";
            t === "list" ? i = !1 : (n == null || e[t] != u) && (e[t] = u);
          }
        } catch {
        }
      r == null || r === !1 ? (r !== !1 || e.getAttribute(t) === "") && e.removeAttribute(t) : (!i || o & 4 || s) && !a && (r = r === !0 ? "" : r, e.setAttribute(t, r));
    }
  }
}, $5 = /\s/, oy = (e) => e ? e.split($5) : [], E1 = (e, t, n, r) => {
  const s = t.$elm$.nodeType === 11 && t.$elm$.host ? t.$elm$.host : t.$elm$, o = e && e.$attrs$ || ty, i = t.$attrs$ || ty;
  for (r in o)
    r in i || ry(s, r, o[r], void 0, n, t.$flags$);
  for (r in i)
    ry(s, r, o[r], i[r], n, t.$flags$);
}, yp = (e, t, n, r) => {
  const s = t.$children$[n];
  let o = 0, i, c;
  if (s.$text$ !== null)
    i = s.$elm$ = Uo.createTextNode(s.$text$);
  else {
    if (jr || (jr = s.$tag$ === "svg"), i = s.$elm$ = Uo.createElementNS(jr ? g5 : y5, s.$tag$), jr && s.$tag$ === "foreignObject" && (jr = !1), E1(null, s, jr), m5(Ql) && i["s-si"] !== Ql && i.classList.add(i["s-si"] = Ql), s.$children$)
      for (o = 0; o < s.$children$.length; ++o)
        c = yp(e, s, o), c && i.appendChild(c);
    s.$tag$ === "svg" ? jr = !1 : i.tagName === "foreignObject" && (jr = !0);
  }
  return i;
}, $1 = (e, t, n, r, s, o) => {
  let i = e, c;
  for (i.shadowRoot && i.tagName === v1 && (i = i.shadowRoot); s <= o; ++s)
    r[s] && (c = yp(null, n, s), c && (r[s].$elm$ = c, i.insertBefore(c, t)));
}, I1 = (e, t, n, r, s) => {
  for (; t <= n; ++t)
    (r = e[t]) && (s = r.$elm$, s.remove());
}, I5 = (e, t, n, r) => {
  let s = 0, o = 0, i = t.length - 1, c = t[0], a = t[i], u = r.length - 1, p = r[0], d = r[u], g;
  for (; s <= i && o <= u; )
    c == null ? c = t[++s] : a == null ? a = t[--i] : p == null ? p = r[++o] : d == null ? d = r[--u] : Tl(c, p) ? (Ac(c, p), c = t[++s], p = r[++o]) : Tl(a, d) ? (Ac(a, d), a = t[--i], d = r[--u]) : Tl(c, d) ? (Ac(c, d), e.insertBefore(c.$elm$, a.$elm$.nextSibling), c = t[++s], d = r[--u]) : Tl(a, p) ? (Ac(a, p), e.insertBefore(a.$elm$, c.$elm$), a = t[--i], p = r[++o]) : (g = yp(t && t[o], n, o), p = r[++o], g && c.$elm$.parentNode.insertBefore(g, c.$elm$));
  s > i ? $1(e, r[u + 1] == null ? null : r[u + 1].$elm$, n, r, o, u) : o > u && I1(t, s, i);
}, Tl = (e, t) => e.$tag$ === t.$tag$, Ac = (e, t) => {
  const n = t.$elm$ = e.$elm$, r = e.$children$, s = t.$children$, o = t.$tag$, i = t.$text$;
  i === null ? (jr = o === "svg" ? !0 : o === "foreignObject" ? !1 : jr, E1(e, t, jr), r !== null && s !== null ? I5(n, r, t, s) : s !== null ? (e.$text$ !== null && (n.textContent = ""), $1(n, null, t, s, 0, s.length - 1)) : r !== null && I1(r, 0, r.length - 1), jr && o === "svg" && (jr = !1)) : e.$text$ !== i && (n.data = i);
}, L5 = (e, t) => {
  const n = e.$hostElement$, r = e.$vnode$ || sh(null, null), s = b5(t) ? t : St(null, null, t);
  v1 = n.tagName, s.$tag$ = null, s.$flags$ |= 4, e.$vnode$ = s, s.$elm$ = r.$elm$ = n.shadowRoot || n, Ql = n["s-sc"], Ac(r, s);
}, L1 = (e, t) => {
  t && !e.$onRenderResolve$ && t["s-p"] && t["s-p"].push(new Promise((n) => e.$onRenderResolve$ = n));
}, mp = (e, t) => {
  if (e.$flags$ |= 16, e.$flags$ & 4) {
    e.$flags$ |= 512;
    return;
  }
  return L1(e, e.$ancestorComponent$), G5(() => C5(e, t));
}, C5 = (e, t) => {
  const n = cs("scheduleUpdate", e.$cmpMeta$.$tagName$), r = e.$lazyInstance$;
  let s;
  return n(), M5(s, () => T5(e, r, t));
}, T5 = async (e, t, n) => {
  const r = e.$hostElement$, s = cs("update", e.$cmpMeta$.$tagName$), o = r["s-rc"];
  n && E5(e);
  const i = cs("render", e.$cmpMeta$.$tagName$);
  N5(e, t), o && (o.map((c) => c()), r["s-rc"] = void 0), i(), s();
  {
    const c = r["s-p"], a = () => B5(e);
    c.length === 0 ? a() : (Promise.all(c).then(a), e.$flags$ |= 4, c.length = 0);
  }
}, N5 = (e, t, n) => {
  try {
    t = t.render(), e.$flags$ &= -17, e.$flags$ |= 2, L5(e, t);
  } catch (r) {
    Fc(r, e.$hostElement$);
  }
  return null;
}, B5 = (e) => {
  const t = e.$cmpMeta$.$tagName$, n = e.$hostElement$, r = cs("postUpdate", t), s = e.$ancestorComponent$;
  e.$flags$ & 64 ? r() : (e.$flags$ |= 64, T1(n), r(), e.$onReadyResolve$(n), s || C1()), e.$onRenderResolve$ && (e.$onRenderResolve$(), e.$onRenderResolve$ = void 0), e.$flags$ & 512 && bp(() => mp(e, !1)), e.$flags$ &= -517;
}, C1 = (e) => {
  T1(Uo.documentElement), bp(() => v5(Qu, "appload", { detail: { namespace: f5 } }));
}, M5 = (e, t) => e && e.then ? e.then(t) : t(), T1 = (e) => e.classList.add("hydrated"), _5 = (e, t) => sc(e).$instanceValues$.get(t), P5 = (e, t, n, r) => {
  const s = sc(e), o = s.$instanceValues$.get(t), i = s.$flags$, c = s.$lazyInstance$;
  n = S5(n, r.$members$[t][0]);
  const a = Number.isNaN(o) && Number.isNaN(n), u = n !== o && !a;
  (!(i & 8) || o === void 0) && u && (s.$instanceValues$.set(t, n), c && (i & 18) === 2 && mp(s, !1));
}, N1 = (e, t, n) => {
  if (t.$members$) {
    const r = Object.entries(t.$members$), s = e.prototype;
    if (r.map(([o, [i]]) => {
      (i & 31 || n & 2 && i & 32) && Object.defineProperty(s, o, {
        get() {
          return _5(this, o);
        },
        set(c) {
          P5(this, o, c, t);
        },
        configurable: !0,
        enumerable: !0
      });
    }), n & 1) {
      const o = /* @__PURE__ */ new Map();
      s.attributeChangedCallback = function(i, c, a) {
        fr.jmp(() => {
          const u = o.get(i);
          if (this.hasOwnProperty(u))
            a = this[u], delete this[u];
          else if (s.hasOwnProperty(u) && typeof this[u] == "number" && this[u] == a)
            return;
          this[u] = a === null && typeof this[u] == "boolean" ? !1 : a;
        });
      }, e.observedAttributes = r.filter(
        ([i, c]) => c[0] & 15
        /* MEMBER_FLAGS.HasAttribute */
      ).map(([i, c]) => {
        const a = c[1] || i;
        return o.set(a, i), a;
      });
    }
  }
  return e;
}, H5 = async (e, t, n, r, s) => {
  if (!(t.$flags$ & 32)) {
    {
      if (t.$flags$ |= 32, s = R5(n), s.then) {
        const a = h5();
        s = await s, a();
      }
      s.isProxied || (N1(
        s,
        n,
        2
        /* PROXY_FLAGS.proxyState */
      ), s.isProxied = !0);
      const c = cs("createInstance", n.$tagName$);
      t.$flags$ |= 8;
      try {
        new s(t);
      } catch (a) {
        Fc(a);
      }
      t.$flags$ &= -9, c();
    }
    if (s.style) {
      let c = s.style;
      const a = A1(n);
      if (!bu.has(a)) {
        const u = cs("registerStyles", n.$tagName$);
        k5(a, c, !!(n.$flags$ & 1)), u();
      }
    }
  }
  const o = t.$ancestorComponent$, i = () => mp(t, !0);
  o && o["s-rc"] ? o["s-rc"].push(i) : i();
}, U5 = (e) => {
  if (!(fr.$flags$ & 1)) {
    const t = sc(e), n = t.$cmpMeta$, r = cs("connectedCallback", n.$tagName$);
    if (!(t.$flags$ & 1)) {
      t.$flags$ |= 1;
      {
        let s = e;
        for (; s = s.parentNode || s.host; )
          if (s["s-p"]) {
            L1(t, t.$ancestorComponent$ = s);
            break;
          }
      }
      n.$members$ && Object.entries(n.$members$).map(([s, [o]]) => {
        if (o & 31 && e.hasOwnProperty(s)) {
          const i = e[s];
          delete e[s], e[s] = i;
        }
      }), H5(e, t, n);
    }
    r();
  }
}, O5 = (e) => {
  fr.$flags$ & 1 || sc(e);
}, D5 = (e, t = {}) => {
  var n;
  const r = cs(), s = [], o = t.exclude || [], i = Qu.customElements, c = Uo.head, a = /* @__PURE__ */ c.querySelector("meta[charset]"), u = /* @__PURE__ */ Uo.createElement("style"), p = [];
  let d, g = !0;
  Object.assign(fr, t), fr.$resourcesUrl$ = new URL(t.resourcesUrl || "./", Uo.baseURI).href, e.map((b) => {
    b[1].map((v) => {
      const y = {
        $flags$: v[0],
        $tagName$: v[1],
        $members$: v[2],
        $listeners$: v[3]
      };
      y.$members$ = v[2];
      const $ = y.$tagName$, U = class extends HTMLElement {
        // StencilLazyHost
        constructor(R) {
          super(R), R = this, j5(R, y), y.$flags$ & 1 && R.attachShadow({ mode: "open" });
        }
        connectedCallback() {
          d && (clearTimeout(d), d = null), g ? p.push(this) : fr.jmp(() => U5(this));
        }
        disconnectedCallback() {
          fr.jmp(() => O5(this));
        }
        componentOnReady() {
          return sc(this).$onReadyPromise$;
        }
      };
      y.$lazyBundleId$ = b[0], !o.includes($) && !i.get($) && (s.push($), i.define($, N1(
        U,
        y,
        1
        /* PROXY_FLAGS.isElementConstructor */
      )));
    });
  });
  {
    u.innerHTML = s + p5, u.setAttribute("data-styles", "");
    const b = (n = fr.$nonce$) !== null && n !== void 0 ? n : k1(Uo);
    b != null && u.setAttribute("nonce", b), c.insertBefore(u, a ? a.nextSibling : c.firstChild);
  }
  g = !1, p.length ? p.map((b) => b.connectedCallback()) : fr.jmp(() => d = setTimeout(C1, 30)), r();
}, wp = /* @__PURE__ */ new WeakMap(), sc = (e) => wp.get(e), F5 = (e, t) => wp.set(t.$lazyInstance$ = e, t), j5 = (e, t) => {
  const n = {
    $flags$: 0,
    $hostElement$: e,
    $cmpMeta$: t,
    $instanceValues$: /* @__PURE__ */ new Map()
  };
  return n.$onReadyPromise$ = new Promise((r) => n.$onReadyResolve$ = r), e["s-p"] = [], e["s-rc"] = [], wp.set(e, n);
}, sy = (e, t) => t in e, Fc = (e, t) => (0, console.error)(e, t), Ud = /* @__PURE__ */ new Map(), R5 = (e, t, n) => {
  const r = e.$tagName$.replace(/-/g, "_"), s = e.$lazyBundleId$, o = Ud.get(s);
  if (o)
    return o[r];
  {
    const i = (c) => (Ud.set(s, c), c[r]);
    switch (s) {
      case "connect-modal":
        return Promise.resolve().then(() => M7).then(i, Fc);
    }
  }
  return import(
    /* @vite-ignore */
    /* webpackInclude: /\.entry\.js$/ */
    /* webpackExclude: /\.system\.entry\.js$/ */
    /* webpackMode: "lazy" */
    `./${s}.entry.js`
  ).then((i) => (Ud.set(s, i), i[r]), Fc);
}, bu = /* @__PURE__ */ new Map(), Qu = typeof window < "u" ? window : {}, Uo = Qu.document || { head: {} }, fr = {
  $flags$: 0,
  $resourcesUrl$: "",
  jmp: (e) => e(),
  raf: (e) => requestAnimationFrame(e),
  ael: (e, t, n, r) => e.addEventListener(t, n, r),
  rel: (e, t, n, r) => e.removeEventListener(t, n, r),
  ce: (e, t) => new CustomEvent(e, t)
}, B1 = (e) => Promise.resolve(e), z5 = /* @__PURE__ */ (() => {
  try {
    return new CSSStyleSheet(), typeof new CSSStyleSheet().replaceSync == "function";
  } catch {
  }
  return !1;
})(), iy = [], M1 = [], V5 = (e, t) => (n) => {
  e.push(n), oh || (oh = !0, fr.$flags$ & 4 ? bp(ih) : fr.raf(ih));
}, ay = (e) => {
  for (let t = 0; t < e.length; t++)
    try {
      e[t](performance.now());
    } catch (n) {
      Fc(n);
    }
  e.length = 0;
}, ih = () => {
  ay(iy), ay(M1), (oh = iy.length > 0) && fr.raf(ih);
}, bp = (e) => B1().then(e), G5 = /* @__PURE__ */ V5(M1), X5 = () => B1(), q5 = (e, t) => typeof window > "u" ? Promise.resolve() : X5().then(() => D5([["connect-modal", [[1, "connect-modal", { defaultProviders: [16], installedProviders: [16], persistSelection: [4, "persist-selection"], callback: [16], cancelCallback: [16] }]]]], t));
(function() {
  if (typeof window < "u" && window.Reflect !== void 0 && window.customElements !== void 0) {
    var e = HTMLElement;
    window.HTMLElement = function() {
      return Reflect.construct(e, [], this.constructor);
    }, HTMLElement.prototype = e.prototype, HTMLElement.prototype.constructor = HTMLElement, Object.setPrototypeOf(HTMLElement, e);
  }
})();
var Y5 = Object.defineProperty, K5 = Object.defineProperties, W5 = Object.getOwnPropertyDescriptors, Su = Object.getOwnPropertySymbols, _1 = Object.prototype.hasOwnProperty, P1 = Object.prototype.propertyIsEnumerable, cy = (e, t, n) => t in e ? Y5(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Er = (e, t) => {
  for (var n in t || (t = {})) _1.call(t, n) && cy(e, n, t[n]);
  if (Su) for (var n of Su(t)) P1.call(t, n) && cy(e, n, t[n]);
  return e;
}, Yr = (e, t) => K5(e, W5(t)), Sp = (e, t) => {
  var n = {};
  for (var r in e) _1.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && Su) for (var r of Su(e)) t.indexOf(r) < 0 && P1.call(e, r) && (n[r] = e[r]);
  return n;
};
function xp() {
  return Xu(as()) || window.StacksProvider || window.BlockstackProvider;
}
function ed(e) {
  return e ? typeof e == "string" ? qi.fromName(e) : "version" in e ? e : "url" in e ? new Mf({ url: e.url }) : e.transactionVersion === Ki.Mainnet ? new Mf({ url: e.client.baseUrl }) : new _f({ url: e.client.baseUrl }) : new _f();
}
typeof window < "u" && (window.__CONNECT_VERSION__ = "__VERSION__");
var J5 = ((e) => (e.ContractCall = "contract_call", e.ContractDeploy = "smart_contract", e.STXTransfer = "token_transfer", e))(J5 || {}), Z5 = ((e) => (e.BUFFER = "buffer", e.UINT = "uint", e.INT = "int", e.PRINCIPAL = "principal", e.BOOL = "bool", e))(Z5 || {}), vp = (e) => {
  let t = e;
  if (!t) {
    let n = new ew(["store_write"], document.location.href);
    t = new Bf({ appConfig: n });
  }
  return t;
};
function kp(e) {
  try {
    return vp(e).loadUserData().appPrivateKey;
  } catch {
    return !1;
  }
}
var Ap = (e) => {
  let t = vp(e).loadUserData().appPrivateKey, n = rr.SECP256K1Client.derivePublicKey(t);
  return { privateKey: t, publicKey: n };
};
function Q5(e) {
  var t;
  let { stxAddress: n, userSession: r, network: s } = e;
  if (n) return n;
  if (!r || !s) return;
  let o = (t = r == null ? void 0 : r.loadUserData().profile) == null ? void 0 : t.stxAddress, i = { [Yi.Mainnet]: "mainnet", [Yi.Testnet]: "testnet" }, c = ed(s);
  return o == null ? void 0 : o[i[c.chainId]];
}
function e8(e) {
  let t = ed(e.network), n = vp(e.userSession), r = Yr(Er({}, e), { network: t, userSession: n });
  return Er({ stxAddress: Q5(r) }, r);
}
async function H1(e, t) {
  let { postConditions: n } = e;
  return n && n.length > 0 && typeof n[0] != "string" && (typeof n[0].type == "string" ? n = n.map(u1) : n = n.map((r) => ot(S1(r)))), new rr.TokenSigner("ES256k", t).signAsync(Yr(Er({}, e), { postConditions: n }));
}
function U1(e) {
  let { postConditions: t } = e;
  return t && t.length > 0 && typeof t[0] != "string" && (typeof t[0].type == "string" ? t = t.map(u1) : t = t.map((n) => ot(S1(n)))), rr.createUnsecuredToken(Yr(Er({}, e), { postConditions: t }));
}
var t8 = async ({ token: e, options: t }, n) => {
  var r, s, o;
  try {
    let i = await n.transactionRequest(e), { txRaw: c } = i, a = Kt(c.replace(/^0x/, "")), u = q4(a);
    if ("sponsored" in t && t.sponsored) {
      (r = t.onFinish) == null || r.call(t, Yr(Er({}, i), { stacksTransaction: u }));
      return;
    }
    (s = t.onFinish) == null || s.call(t, Yr(Er({}, i), { stacksTransaction: u }));
  } catch (i) {
    console.error("[Connect] Error during transaction request", i), (o = t.onCancel) == null || o.call(t);
  }
}, n8 = async (e) => {
  let t = e, { functionArgs: n, appDetails: r, userSession: s } = t, o = Sp(t, ["functionArgs", "appDetails", "userSession"]), i = n.map((a) => typeof a == "string" ? a : typeof a.type == "string" ? Yf(a) : ot(fi(a)));
  if (kp(s)) {
    let { privateKey: a, publicKey: u } = Ap(s), p = Yr(Er({}, o), { functionArgs: i, txType: "contract_call", publicKey: u });
    return r && (p.appDetails = r), H1(p, a);
  }
  let c = Yr(Er({}, o), { functionArgs: i, txType: "contract_call" });
  return r && (c.appDetails = r), U1(c);
}, r8 = async (e) => {
  let t = e, { amount: n, appDetails: r, userSession: s } = t, o = Sp(t, ["amount", "appDetails", "userSession"]);
  if (kp(s)) {
    let { privateKey: c, publicKey: a } = Ap(s), u = Yr(Er({}, o), { amount: n.toString(10), publicKey: a, txType: "token_transfer" });
    return r && (u.appDetails = r), H1(u, c);
  }
  let i = Yr(Er({}, o), { amount: n.toString(10), txType: "token_transfer" });
  return r && (i.appDetails = r), U1(i);
};
async function O1(e, t, n) {
  let r = await t(Yr(Er(Er({}, e8(e)), e), { network: ed(e.network) }));
  return t8({ token: r, options: e }, n);
}
function o8(e, t = xp()) {
  if (!t) throw new Error("[Connect] No installed Stacks wallet found");
  return O1(e, n8, t);
}
function s8(e, t = xp()) {
  if (!t) throw new Error("[Connect] No installed Stacks wallet found");
  return O1(e, r8, t);
}
function D1(e) {
  let { message: t, domain: n } = e;
  return typeof t.type == "string" && typeof n.type == "string" ? Yr(Er({}, e), { message: Yf(t), domain: Yf(n) }) : Yr(Er({}, e), { message: ot(fi(t)), domain: ot(fi(n)) });
}
async function i8(e, t) {
  return new rr.TokenSigner("ES256k", t).signAsync(D1(e));
}
async function a8(e) {
  let t = e, { userSession: n } = t, r = Sp(t, ["userSession"]);
  if (kp(n)) {
    let { privateKey: s, publicKey: o } = Ap(n), i = Yr(Er({}, r), { publicKey: o });
    return i8(i, s);
  }
  return rr.createUnsecuredToken(D1(e));
}
var c8 = ((e) => (e[e.DEFAULT = 0] = "DEFAULT", e[e.ALL = 1] = "ALL", e[e.NONE = 2] = "NONE", e[e.SINGLE = 3] = "SINGLE", e[e.ANYONECANPAY = 128] = "ANYONECANPAY", e))(c8 || {}), F1 = "asigna-stx", ly = (e, t) => new Promise((n) => {
  function r(s) {
    s.data.source === F1 && s.data[t] && (n(s.data[t]), window.removeEventListener("message", r));
  }
  window.addEventListener("message", r), window.top.postMessage(u8(e, t), "*");
}), l8 = { authenticationRequest: async (e) => ly(e, "authenticationRequest"), transactionRequest: async (e) => ly(e, "transactionRequest") }, u8 = (e, t) => ({ source: F1, [t]: e }), d8 = () => {
  typeof window > "u" || window.top !== window.self && (window.AsignaProvider = l8);
};
d8();
var f8 = [{ id: "LeatherProvider", name: "Leather", icon: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiByeD0iMjYuODM4NyIgZmlsbD0iIzEyMTAwRiIvPgo8cGF0aCBkPSJNNzQuOTE3MSA1Mi43MTE0QzgyLjQ3NjYgNTEuNTQwOCA5My40MDg3IDQzLjU4MDQgOTMuNDA4NyAzNy4zNzYxQzkzLjQwODcgMzUuNTAzMSA5MS44OTY4IDM0LjIxNTQgODkuNjg3MSAzNC4yMTU0Qzg1LjUwMDQgMzQuMjE1NCA3OC40MDYxIDQwLjUzNjggNzQuOTE3MSA1Mi43MTE0Wk0zOS45MTEgODMuNDk5MUMzMC4wMjU2IDgzLjQ5OTEgMjkuMjExNSA5My4zMzI0IDM5LjA5NjkgOTMuMzMyNEM0My41MTYzIDkzLjMzMjQgNDguODY2MSA5MS41NzY0IDUxLjY1NzMgODguNDE1N0M0Ny41ODY4IDg0LjkwMzggNDQuMjE0MSA4My40OTkxIDM5LjkxMSA4My40OTkxWk0xMDIuODI5IDc5LjI4NDhDMTAzLjQxIDk1Ljc5MDcgOTUuMDM2OSAxMDUuMDM5IDgwLjg0ODQgMTA1LjAzOUM3Mi40NzQ4IDEwNS4wMzkgNjguMjg4MSAxMDEuODc4IDU5LjMzMyA5Ni4wMjQ5QzU0LjY4MSAxMDEuMTc2IDQ1Ljg0MjMgMTA1LjAzOSAzOC41MTU0IDEwNS4wMzlDMTMuMjc4NSAxMDUuMDM5IDE0LjMyNTIgNzIuODQ2MyA0MC4wMjczIDcyLjg0NjNDNDUuMzc3MSA3Mi44NDYzIDQ5LjkxMjggNzQuMjUxMSA1NS43Mjc3IDc3Ljg4TDU5LjU2NTYgNjQuNDE3N0M0My43NDg5IDYwLjA4NjQgMzUuODQwNSA0Ny45MTE4IDQzLjYzMjYgMzAuNDY5M0g1Ni4xOTI5QzQ5LjIxNSA0Mi4wNTg2IDUzLjk4MzIgNTEuNjU3OCA2Mi44MjIgNTIuNzExNEM2Ny41OTAzIDM1LjczNzIgNzcuODI0NiAyMi41MDkgOTEuNDMxNiAyMi41MDlDOTkuMTA3NCAyMi41MDkgMTA1LjE1NSAyNy41NDI4IDEwNS4xNTUgMzYuNjczN0MxMDUuMTU1IDUxLjMwNjYgODYuMDgxOSA2My4yNDcxIDcxLjY2MDcgNjQuNDE3N0w2NS43Mjk1IDg1LjM3MjFDNzIuNDc0OCA5My4yMTUzIDkxLjE5OSAxMDAuODI0IDkxLjE5OSA3OS4yODQ4SDEwMi44MjlaIiBmaWxsPSIjRjVGMUVEIi8+Cjwvc3ZnPgo=", webUrl: "https://leather.io", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/hiro-wallet/ldinpeekobnhjjdofggfgjlcehhmanlj", mozillaAddOnsUrl: "https://leather.io/install-extension" }, { id: "XverseProviders.StacksProvider", name: "Xverse Wallet", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MDAiIGhlaWdodD0iNjAwIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMxNzE3MTciIGQ9Ik0wIDBoNjAwdjYwMEgweiIvPjxwYXRoIGZpbGw9IiNGRkYiIGZpbGwtcnVsZT0ibm9uemVybyIgZD0iTTQ0MCA0MzUuNHYtNTFjMC0yLS44LTMuOS0yLjItNS4zTDIyMCAxNjIuMmE3LjYgNy42IDAgMCAwLTUuNC0yLjJoLTUxLjFjLTIuNSAwLTQuNiAyLTQuNiA0LjZ2NDcuM2MwIDIgLjggNCAyLjIgNS40bDc4LjIgNzcuOGE0LjYgNC42IDAgMCAxIDAgNi41bC03OSA3OC43Yy0xIC45LTEuNCAyLTEuNCAzLjJ2NTJjMCAyLjQgMiA0LjUgNC42IDQuNUgyNDljMi42IDAgNC42LTIgNC42LTQuNlY0MDVjMC0xLjIuNS0yLjQgMS40LTMuM2w0Mi40LTQyLjJhNC42IDQuNiAwIDAgMSA2LjQgMGw3OC43IDc4LjRhNy42IDcuNiAwIDAgMCA1LjQgMi4yaDQ3LjVjMi41IDAgNC42LTIgNC42LTQuNloiLz48cGF0aCBmaWxsPSIjRUU3QTMwIiBmaWxsLXJ1bGU9Im5vbnplcm8iIGQ9Ik0zMjUuNiAyMjcuMmg0Mi44YzIuNiAwIDQuNiAyLjEgNC42IDQuNnY0Mi42YzAgNCA1IDYuMSA4IDMuMmw1OC43LTU4LjVjLjgtLjggMS4zLTIgMS4zLTMuMnYtNTEuMmMwLTIuNi0yLTQuNi00LjYtNC42TDM4NCAxNjBjLTEuMiAwLTIuNC41LTMuMyAxLjNsLTU4LjQgNTguMWE0LjYgNC42IDAgMCAwIDMuMiA3LjhaIi8+PC9nPjwvc3ZnPg==", webUrl: "https://xverse.app", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/xverse-wallet/idnnbdplmphpflfnlkomgpfbpcgelopg", googlePlayStoreUrl: "https://play.google.com/store/apps/details?id=com.secretkeylabs.xverse", iOSAppStoreUrl: "https://apps.apple.com/app/xverse-bitcoin-web3-wallet/id1552272513", mozillaAddOnsUrl: "https://www.xverse.app/download" }, { id: "AsignaProvider", name: "Asigna Multisig", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iIzAwMDEwMCIgZD0iTTAgMGgzMnYzMkgweiIvPjxwYXRoIGZpbGw9InVybCgjYSkiIGQ9Ik0xNS4xMSA1LjU1YTMgMyAwIDAgMC0xLjgyIDEuM2wtLjA1LjA4LS40My43Mi0uMDcuMTEtLjUuODUtLjA1LjA5LTEuMjkgMi4xOC0uMDQuMDctLjQ3LjgtLjA2LjEtLjQ2Ljc4LS4wNy4xMS0xLjYzIDIuNzYtLjA3LjExLS4zOC42Ni0uMDUuMDgtLjczIDEuMjQtLjM1LjYtLjQuNjctLjA1LjA5TDUuMSAyMC43bC0uMTEuMTgtLjE0LjIzLS4wNy4xMy0uMzMuNTUtLjA0LjA3di4wMWExLjI2IDEuMjYgMCAwIDAtLjE0LjQ3IDEuMzEgMS4zMSAwIDAgMCAxLjI0IDEuNGgxLjVsLjA1LS4wNi4wNC0uMDYuODctMS4yMS4wNS0uMDguNzctMS4wNy4wNS0uMDcuNC0uNTcuMDUtLjA2LjI0LS4zNGExLjUyIDEuNTIgMCAwIDEgMS4zOS0uNjIgMS41IDEuNSAwIDAgMSAuNjQuMiAxLjQ3IDEuNDcgMCAwIDEgLjczIDEuMjcgMS40NCAxLjQ0IDAgMCAxLS4yNy44NGwtLjYzLjg4LS4wNS4wNy0uMzIuNDUtLjA2LjA4LS4wOC4xMi0uMTIuMTYtLjA1LjA4aDIuMTNhMi4zMiAyLjMyIDAgMCAwIDEuNzctLjk2bDEuMTgtMS42My43Ny0xLjA4IDEuMy0xLjhhMS4yNCAxLjI0IDAgMCAxIC41NS0uNDNsLjA4LS4wM2ExLjMgMS4zIDAgMCAxIC4zLS4wNiAxLjI4IDEuMjggMCAwIDEgMS4xNS41NGwuMTEuMmExLjEzIDEuMTMgMCAwIDEgLjEuNDEgMS4xOSAxLjE5IDAgMCAxLS4yMy43N2wtLjAzLjA1LS41Ny44LS43Ljk4LS4yNy4zN2ExLjIyIDEuMjIgMCAwIDAtLjIuNSAxLjA1IDEuMDUgMCAwIDAtLjAyLjIzdi4wNmExLjE3IDEuMTcgMCAwIDAgLjE0LjQzbC4wMi4wNS4wNy4xYTEuNDQgMS40NCAwIDAgMCAuMS4xMWwuMDUuMDYuMDEuMDFhMS44IDEuOCAwIDAgMCAuMTQuMWMwIC4wMi4wMi4wMy4wNC4wM2ExIDEgMCAwIDAgLjA4LjA1bC4wNy4wNGExLjI1IDEuMjUgMCAwIDAgLjUuMWg2LjljLjEgMCAuMi0uMDEuMjktLjAzbC4wNi0uMDJhMS4yNyAxLjI3IDAgMCAwIC4yNy0uMS41Ny41NyAwIDAgMCAuMDctLjAzIDEuMjEgMS4yMSAwIDAgMCAuMjYtLjE5bC4wOC0uMDdhLjkyLjkyIDAgMCAwIC4xNS0uMTkgMS41NSAxLjU1IDAgMCAwIC4wOS0uMTdsLjAyLS4wNWExLjIyIDEuMjIgMCAwIDAgLjA4LS4yNnYtLjA0bC4wMi0uMDh2LS4wOGExLjMyIDEuMzIgMCAwIDAtLjItLjc0bC0xLjYtMi42NC0uMDYtLjEtLjItLjMyLS4zMy0uNTR2LS4wMWwtLjA1LS4wOC0xLjMtMi4xNS0uMDctLjEtLjA0LS4wNi0uOC0xLjMyLS4wNC0uMDctLjItLjM0LS4xLS4xNC0uMS0uMTYtLjUzLS45LS4xMy0uMi0uMDktLjE0LTIuMTctMy41Ny0uMDQtLjA3LS43Mi0xLjE5LS4wNS0uMDctLjQtLjY1YTIuNjUgMi42NSAwIDAgMC0uMy0uNCAyLjk2IDIuOTYgMCAwIDAtLjk3LS43NCAzLjA0IDMuMDQgMCAwIDAtMS4zLS4zYy0uMjUgMC0uNS4wNC0uNzQuMVoiLz48cGF0aCBmaWxsPSJ1cmwoI2IpIiBkPSJNMTkgMTYuM2E1LjQ1IDUuNDUgMCAwIDAtLjgzIDEuNTZsLS4wNC4xNWExLjM2IDEuMzYgMCAwIDEgLjI4LS4xNiAxLjI0IDEuMjQgMCAwIDEgLjM4LS4wOGguMWExLjI4IDEuMjggMCAwIDEgMS4wNS41NGMuMDQuMDYuMDguMTMuMS4yYTEuMjQgMS4yNCAwIDAgMSAuMDkuMjcgMS4xOSAxLjE5IDAgMCAxLS4yLjkxbC0uMDQuMDUtLjU3Ljc5LS43Ljk5LS4yNy4zN2ExLjIzIDEuMjMgMCAwIDAtLjIuNDIgMS4wNiAxLjA2IDAgMCAwLS4wMi4zMXYuMDZhMS4xNyAxLjE3IDAgMCAwIC4xNi40Ny45My45MyAwIDAgMCAuMDcuMSAxLjUgMS41IDAgMCAwIC4xLjEybC4wNS4wNmguMDFhMS45NCAxLjk0IDAgMCAwIC4wOS4wOCAxIDEgMCAwIDAgLjE3LjFsLjA3LjA0YTEuMjUgMS4yNSAwIDAgMCAuNS4xaDYuOWMuMSAwIC4yIDAgLjI4LS4wMmwuMDctLjAyYTEuMzIgMS4zMiAwIDAgMCAuMzQtLjEzbC4xNi0uMS4wMy0uMDNhMS4yOSAxLjI5IDAgMCAwIC4yLS4yIDIuNDMgMi40MyAwIDAgMCAuMTItLjE3Yy4wMy0uMDMuMDUtLjA4LjA3LS4xMmwuMDItLjA1YTEuMjEgMS4yMSAwIDAgMCAuMDktLjN2LS4wOGwuMDEtLjA5YTEuMzIgMS4zMiAwIDAgMC0uMi0uNzNsLTEuNi0yLjY0LS4wNi0uMS0uMi0uMzItLjMzLS41NHYtLjAybC0uMDUtLjA3LTEuMy0yLjE1LS4xMi0uMDctLjA3LS4wNGE0Ljk0IDQuOTQgMCAwIDAtMi40Ni0uNjdjLTEuMDMgMC0xLjc2LjU3LTIuMjYgMS4yWiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMi4yOSAyMS4wOGMwIC4yOS0uMDkuNTgtLjI3Ljg0bC0xLjMxIDEuODRIN2wyLjUyLTMuNTNhMS41NCAxLjU0IDAgMCAxIDIuMS0uMzZjLjQzLjI4LjY2Ljc0LjY2IDEuMloiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMTEuMTYgMjEuMjVhLjU2LjU2IDAgMCAxLS41Ny41NS41Ni41NiAwIDAgMS0uNTctLjU2LjU2LjU2IDAgMCAxIC41Ny0uNTUuNTYuNTYgMCAwIDEgLjU3LjU2WiIvPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYSIgeDE9IjE1LjIzIiB4Mj0iMTkuMyIgeTE9IjI1Ljc4IiB5Mj0iNi4xMSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM2NTIyRjQiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzlCNkJGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0E1ODVGRiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJiIiB4MT0iMjIuNTkiIHgyPSIyNC44IiB5MT0iMjQuNzEiIHkyPSIxNS41MyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM0MjFGOEIiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzcyMzBGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzk3NzNGRiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPg==", webUrl: "https://asigna.io", chromeWebStoreUrl: "https://stx.asigna.io/" }];
function j1(e, t = !0) {
  return function(n, r) {
    var s;
    if (r) return e(n, r);
    let o = as(), i = xp();
    if (o && i) return e(n, i);
    if (typeof window > "u") return;
    q5();
    let c = (s = n == null ? void 0 : n.defaultProviders) != null ? s : f8, a = sE(c), u = document.createElement("connect-modal");
    u.defaultProviders = c, u.installedProviders = a, u.persistSelection = t;
    let p = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let d = () => {
      u.remove(), document.body.style.overflow = p;
    };
    u.callback = (b) => {
      d(), e(n, b);
    }, u.cancelCallback = () => {
      var b;
      d(), (b = n.onCancel) == null || b.call(n);
    }, document.body.appendChild(u);
    let g = (b) => {
      b.key === "Escape" && (document.removeEventListener("keydown", g), u.remove());
    };
    document.addEventListener("keydown", g);
  };
}
var Nl = j1(s8), uy = j1(o8);
function hi(e, t, n) {
  return Ep(pr(e, t), n);
}
function pr(e, t) {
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
      r = r.padStart(r.length + r.length % 2, "0"), n = gn(r);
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
      const r = g8(BigInt(`0x${_t(n)}`), BigInt(n.byteLength * 8));
      return BigInt(r.toString());
    } else
      return BigInt(`0x${_t(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function dy(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof e}`);
  return BigInt(`0x${e}`);
}
function Zc(e, t = 8) {
  return (typeof e == "bigint" ? e : pr(e, !1)).toString(16).padStart(t * 2, "0");
}
function td(e) {
  return parseInt(e, 16);
}
function Ep(e, t = 16) {
  const n = Zc(e, t);
  return gn(n);
}
function h8(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
function p8(e, t) {
  return e & BigInt(1) << t;
}
function g8(e, t) {
  return p8(e, t - BigInt(1)) ? e - (BigInt(1) << t) : e;
}
const y8 = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function _t(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += y8[n];
  return t;
}
function gn(e) {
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
function ic(e) {
  return new TextEncoder().encode(e);
}
function $p(e) {
  return new TextDecoder().decode(e);
}
function R1(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function m8(e) {
  return String.fromCharCode.apply(null, e);
}
function w8(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function fy(e) {
  if (e.some(w8))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function Qc(...e) {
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
function Rn(e) {
  return Qc(...e.map((t) => typeof t == "number" ? fy([t]) : t instanceof Array ? fy(t) : t));
}
var hy;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(hy || (hy = {}));
var py;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(py || (py = {}));
var gy;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(gy || (gy = {}));
const z1 = 33, Od = 32;
function b8(e) {
  if (e.length < Od * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const t = e.slice(0, 2), n = e.slice(2, 2 + Od * 2), r = e.slice(2 + Od * 2);
  return {
    recoveryId: td(t),
    r: n,
    s: r
  };
}
function S8(e) {
  return e.slice(-2) + e.slice(0, -2);
}
function x8(e) {
  const t = typeof e == "string" ? gn(e) : e;
  if (t.length != 32 && t.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${t.length}`);
  if (t.length == 33 && t[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return t;
}
function v8(e, t) {
  return (e[t + 0] << 8 | e[t + 1]) >>> 0;
}
function k8(e, t, n = 0) {
  return e[n + 0] = t >>> 8, e[n + 1] = t >>> 0, e;
}
function A8(e, t) {
  return e[t];
}
function E8(e, t, n = 0) {
  return e[n] = t, e;
}
function $8(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function Ji(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
var ah;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(ah || (ah = {}));
const I8 = ah.Mainnet, L8 = 128, C8 = 128, V1 = 16, Di = 32, ch = 80, nd = 65, T8 = 32, N8 = 64, xu = 34;
var We;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.AssetInfo = 4] = "AssetInfo", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(We || (We = {}));
var Bt;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Bt || (Bt = {}));
var lh;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3";
})(lh || (lh = {}));
var Tr;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(Tr || (Tr = {}));
const eu = ["onChainOnly", "offChainOnly", "any"], yy = {
  [eu[0]]: Tr.OnChainOnly,
  [eu[1]]: Tr.OffChainOnly,
  [eu[2]]: Tr.Any,
  [Tr.OnChainOnly]: Tr.OnChainOnly,
  [Tr.OffChainOnly]: Tr.OffChainOnly,
  [Tr.Any]: Tr.Any
};
function B8(e) {
  if (e in yy)
    return yy[e];
  throw new Error(`Invalid anchor mode "${e}", must be one of: ${eu.join(", ")}`);
}
var Oo;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Oo || (Oo = {}));
Oo.Mainnet;
var pi;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny";
})(pi || (pi = {}));
var br;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(br || (br = {}));
var Un;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(Un || (Un = {}));
var Vt;
(function(e) {
  e[e.SerializeP2PKH = 0] = "SerializeP2PKH", e[e.SerializeP2SH = 1] = "SerializeP2SH", e[e.SerializeP2WPKH = 2] = "SerializeP2WPKH", e[e.SerializeP2WSH = 3] = "SerializeP2WSH", e[e.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", e[e.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(Vt || (Vt = {}));
var oi;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(oi || (oi = {}));
var vn;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(vn || (vn = {}));
var Wa;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(Wa || (Wa = {}));
var uh;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend";
})(uh || (uh = {}));
var Zi;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(Zi || (Zi = {}));
var my;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(my || (my = {}));
var wy;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.TooMuchChaining = "TooMuchChaining", e.ConflictingNonceInMempool = "ConflictingNonceInMempool", e.BadTransactionVersion = "BadTransactionVersion", e.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", e.TransferAmountMustBePositive = "TransferAmountMustBePositive", e.ServerFailureDatabase = "ServerFailureDatabase", e.EstimatorError = "EstimatorError", e.TemporarilyBlacklisted = "TemporarilyBlacklisted", e.ServerFailureOther = "ServerFailureOther";
})(wy || (wy = {}));
function dh(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function M8(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function G1(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function _8(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  dh(e.outputLen), dh(e.blockLen);
}
function P8(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function H8(e, t) {
  G1(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Pi = {
  number: dh,
  bool: M8,
  bytes: G1,
  hash: _8,
  exists: P8,
  output: H8
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Dd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), No = (e, t) => e << 32 - t | e >>> t, U8 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!U8)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function O8(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function Ip(e) {
  if (typeof e == "string" && (e = O8(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let X1 = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function aa(e) {
  const t = (r) => e().update(Ip(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function D8(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, u = r ? 0 : 4;
  e.setUint32(t + a, i, r), e.setUint32(t + u, c, r);
}
class Lp extends X1 {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = Dd(this.buffer);
  }
  update(t) {
    Pi.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = Ip(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = Dd(t);
        for (; s <= o - i; i += s)
          this.process(a, i);
        continue;
      }
      r.set(t.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Pi.exists(this), Pi.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let d = i; d < s; d++)
      n[d] = 0;
    D8(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = Dd(t), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const u = a / 4, p = this.get();
    if (u > p.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let d = 0; d < u; d++)
      c.setUint32(4 * d, p[d], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: c } = this;
    return t.length = s, t.pos = c, t.finished = o, t.destroyed = i, s % n && t.buffer.set(r), t;
  }
}
const F8 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), q1 = Uint8Array.from({ length: 16 }, (e, t) => t), j8 = q1.map((e) => (9 * e + 5) % 16);
let Cp = [q1], Tp = [j8];
for (let e = 0; e < 4; e++)
  for (let t of [Cp, Tp])
    t.push(t[e].map((n) => F8[n]));
const Y1 = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), R8 = Cp.map((e, t) => e.map((n) => Y1[t][n])), z8 = Tp.map((e, t) => e.map((n) => Y1[t][n])), V8 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), G8 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Bl = (e, t) => e << t | e >>> 32 - t;
function by(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Ml = new Uint32Array(16);
class X8 extends Lp {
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
    for (let b = 0; b < 16; b++, n += 4)
      Ml[b] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, a = c, u = this.h3 | 0, p = u, d = this.h4 | 0, g = d;
    for (let b = 0; b < 5; b++) {
      const v = 4 - b, y = V8[b], $ = G8[b], U = Cp[b], R = Tp[b], A = R8[b], M = z8[b];
      for (let H = 0; H < 16; H++) {
        const Q = Bl(r + by(b, o, c, u) + Ml[U[H]] + y, A[H]) + d | 0;
        r = d, d = u, u = Bl(c, 10) | 0, c = o, o = Q;
      }
      for (let H = 0; H < 16; H++) {
        const Q = Bl(s + by(v, i, a, p) + Ml[R[H]] + $, M[H]) + g | 0;
        s = g, g = p, p = Bl(a, 10) | 0, a = i, i = Q;
      }
    }
    this.set(this.h1 + c + p | 0, this.h2 + u + g | 0, this.h3 + d + s | 0, this.h4 + r + i | 0, this.h0 + o + a | 0);
  }
  roundClean() {
    Ml.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
}
const q8 = aa(() => new X8()), Y8 = (e, t, n) => e & t ^ ~e & n, K8 = (e, t, n) => e & t ^ e & n ^ t & n, W8 = new Uint32Array([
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
]), Xs = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), qs = new Uint32Array(64);
let K1 = class extends Lp {
  constructor() {
    super(64, 32, 8, !1), this.A = Xs[0] | 0, this.B = Xs[1] | 0, this.C = Xs[2] | 0, this.D = Xs[3] | 0, this.E = Xs[4] | 0, this.F = Xs[5] | 0, this.G = Xs[6] | 0, this.H = Xs[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: c, H: a } = this;
    return [t, n, r, s, o, i, c, a];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, a) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = c | 0, this.H = a | 0;
  }
  process(t, n) {
    for (let d = 0; d < 16; d++, n += 4)
      qs[d] = t.getUint32(n, !1);
    for (let d = 16; d < 64; d++) {
      const g = qs[d - 15], b = qs[d - 2], v = No(g, 7) ^ No(g, 18) ^ g >>> 3, y = No(b, 17) ^ No(b, 19) ^ b >>> 10;
      qs[d] = y + qs[d - 7] + v + qs[d - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: u, H: p } = this;
    for (let d = 0; d < 64; d++) {
      const g = No(c, 6) ^ No(c, 11) ^ No(c, 25), b = p + g + Y8(c, a, u) + W8[d] + qs[d] | 0, y = (No(r, 2) ^ No(r, 13) ^ No(r, 22)) + K8(r, s, o) | 0;
      p = u, u = a, a = c, c = i + b | 0, i = o, o = s, s = r, r = b + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, u = u + this.G | 0, p = p + this.H | 0, this.set(r, s, o, i, c, a, u, p);
  }
  roundClean() {
    qs.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
};
class J8 extends K1 {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
}
const rd = aa(() => new K1());
aa(() => new J8());
const _l = BigInt(2 ** 32 - 1), fh = BigInt(32);
function W1(e, t = !1) {
  return t ? { h: Number(e & _l), l: Number(e >> fh & _l) } : { h: Number(e >> fh & _l) | 0, l: Number(e & _l) | 0 };
}
function Z8(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = W1(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const Q8 = (e, t) => BigInt(e >>> 0) << fh | BigInt(t >>> 0), e6 = (e, t, n) => e >>> n, t6 = (e, t, n) => e << 32 - n | t >>> n, n6 = (e, t, n) => e >>> n | t << 32 - n, r6 = (e, t, n) => e << 32 - n | t >>> n, o6 = (e, t, n) => e << 64 - n | t >>> n - 32, s6 = (e, t, n) => e >>> n - 32 | t << 64 - n, i6 = (e, t) => t, a6 = (e, t) => e, c6 = (e, t, n) => e << n | t >>> 32 - n, l6 = (e, t, n) => t << n | e >>> 32 - n, u6 = (e, t, n) => t << n - 32 | e >>> 64 - n, d6 = (e, t, n) => e << n - 32 | t >>> 64 - n;
function f6(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const h6 = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), p6 = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, g6 = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), y6 = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, m6 = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), w6 = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Lt = {
  fromBig: W1,
  split: Z8,
  toBig: Q8,
  shrSH: e6,
  shrSL: t6,
  rotrSH: n6,
  rotrSL: r6,
  rotrBH: o6,
  rotrBL: s6,
  rotr32H: i6,
  rotr32L: a6,
  rotlSH: c6,
  rotlSL: l6,
  rotlBH: u6,
  rotlBL: d6,
  add: f6,
  add3L: h6,
  add3H: p6,
  add4L: g6,
  add4H: y6,
  add5H: w6,
  add5L: m6
}, [b6, S6] = Lt.split([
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
].map((e) => BigInt(e))), Ys = new Uint32Array(80), Ks = new Uint32Array(80);
class od extends Lp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: u, El: p, Fh: d, Fl: g, Gh: b, Gl: v, Hh: y, Hl: $ } = this;
    return [t, n, r, s, o, i, c, a, u, p, d, g, b, v, y, $];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, a, u, p, d, g, b, v, y, $) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = u | 0, this.El = p | 0, this.Fh = d | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = v | 0, this.Hh = y | 0, this.Hl = $ | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Ys[A] = t.getUint32(n), Ks[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const M = Ys[A - 15] | 0, H = Ks[A - 15] | 0, Q = Lt.rotrSH(M, H, 1) ^ Lt.rotrSH(M, H, 8) ^ Lt.shrSH(M, H, 7), ie = Lt.rotrSL(M, H, 1) ^ Lt.rotrSL(M, H, 8) ^ Lt.shrSL(M, H, 7), ee = Ys[A - 2] | 0, q = Ks[A - 2] | 0, S = Lt.rotrSH(ee, q, 19) ^ Lt.rotrBH(ee, q, 61) ^ Lt.shrSH(ee, q, 6), T = Lt.rotrSL(ee, q, 19) ^ Lt.rotrBL(ee, q, 61) ^ Lt.shrSL(ee, q, 6), F = Lt.add4L(ie, T, Ks[A - 7], Ks[A - 16]), L = Lt.add4H(F, Q, S, Ys[A - 7], Ys[A - 16]);
      Ys[A] = L | 0, Ks[A] = F | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: u, Dl: p, Eh: d, El: g, Fh: b, Fl: v, Gh: y, Gl: $, Hh: U, Hl: R } = this;
    for (let A = 0; A < 80; A++) {
      const M = Lt.rotrSH(d, g, 14) ^ Lt.rotrSH(d, g, 18) ^ Lt.rotrBH(d, g, 41), H = Lt.rotrSL(d, g, 14) ^ Lt.rotrSL(d, g, 18) ^ Lt.rotrBL(d, g, 41), Q = d & b ^ ~d & y, ie = g & v ^ ~g & $, ee = Lt.add5L(R, H, ie, S6[A], Ks[A]), q = Lt.add5H(ee, U, M, Q, b6[A], Ys[A]), S = ee | 0, T = Lt.rotrSH(r, s, 28) ^ Lt.rotrBH(r, s, 34) ^ Lt.rotrBH(r, s, 39), F = Lt.rotrSL(r, s, 28) ^ Lt.rotrBL(r, s, 34) ^ Lt.rotrBL(r, s, 39), L = r & o ^ r & c ^ o & c, V = s & i ^ s & a ^ i & a;
      U = y | 0, R = $ | 0, y = b | 0, $ = v | 0, b = d | 0, v = g | 0, { h: d, l: g } = Lt.add(u | 0, p | 0, q | 0, S | 0), u = c | 0, p = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const J = Lt.add3L(S, F, V);
      r = Lt.add3H(J, q, T, L), s = J | 0;
    }
    ({ h: r, l: s } = Lt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Lt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = Lt.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: u, l: p } = Lt.add(this.Dh | 0, this.Dl | 0, u | 0, p | 0), { h: d, l: g } = Lt.add(this.Eh | 0, this.El | 0, d | 0, g | 0), { h: b, l: v } = Lt.add(this.Fh | 0, this.Fl | 0, b | 0, v | 0), { h: y, l: $ } = Lt.add(this.Gh | 0, this.Gl | 0, y | 0, $ | 0), { h: U, l: R } = Lt.add(this.Hh | 0, this.Hl | 0, U | 0, R | 0), this.set(r, s, o, i, c, a, u, p, d, g, b, v, y, $, U, R);
  }
  roundClean() {
    Ys.fill(0), Ks.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}
class x6 extends od {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}
class v6 extends od {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}
class k6 extends od {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
}
aa(() => new od());
aa(() => new x6());
const A6 = aa(() => new v6());
aa(() => new k6());
function Np(e) {
  if (gn(e).byteLength != nd)
    throw Error("Invalid signature");
  return {
    type: We.MessageSignature,
    data: e
  };
}
function E6(e, t) {
  switch (e) {
    case Vt.SerializeP2PKH:
      switch (t) {
        case Oo.Mainnet:
          return oi.MainnetSingleSig;
        case Oo.Testnet:
          return oi.TestnetSingleSig;
        default:
          throw new Error(`Unexpected txVersion ${JSON.stringify(t)} for hashMode ${e}`);
      }
    case Vt.SerializeP2SH:
    case Vt.SerializeP2SHNonSequential:
    case Vt.SerializeP2WPKH:
    case Vt.SerializeP2WSH:
    case Vt.SerializeP2WSHNonSequential:
      switch (t) {
        case Oo.Mainnet:
          return oi.MainnetMultiSig;
        case Oo.Testnet:
          return oi.TestnetMultiSig;
        default:
          throw new Error(`Unexpected txVersion ${JSON.stringify(t)} for hashMode ${e}`);
      }
    default:
      throw new Error(`Unexpected hashMode ${JSON.stringify(e)}`);
  }
}
function Na(e, t) {
  return { type: We.Address, version: e, hash160: t };
}
function si(e) {
  return oa.c32address(e.version, e.hash160);
}
function gi(e, t, n) {
  const r = t || 1, s = n || L8;
  if (m2(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: We.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function el(e) {
  const t = oa.c32addressDecode(e);
  return {
    type: We.Address,
    version: t[0],
    hash160: t[1]
  };
}
function $6(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return I6(t, n);
  } else
    return J1(e);
}
function I6(e, t) {
  const n = el(e), r = gi(t);
  return {
    type: We.Principal,
    prefix: Zi.Contract,
    address: n,
    contractName: r
  };
}
function J1(e) {
  const t = el(e);
  return {
    type: We.Principal,
    prefix: Zi.Standard,
    address: t
  };
}
var xe;
(function(e) {
  e[e.Int = 0] = "Int", e[e.UInt = 1] = "UInt", e[e.Buffer = 2] = "Buffer", e[e.BoolTrue = 3] = "BoolTrue", e[e.BoolFalse = 4] = "BoolFalse", e[e.PrincipalStandard = 5] = "PrincipalStandard", e[e.PrincipalContract = 6] = "PrincipalContract", e[e.ResponseOk = 7] = "ResponseOk", e[e.ResponseErr = 8] = "ResponseErr", e[e.OptionalNone = 9] = "OptionalNone", e[e.OptionalSome = 10] = "OptionalSome", e[e.List = 11] = "List", e[e.Tuple = 12] = "Tuple", e[e.StringASCII = 13] = "StringASCII", e[e.StringUTF8 = 14] = "StringUTF8";
})(xe || (xe = {}));
function L6(e) {
  if (e.type === xe.PrincipalStandard)
    return si(e.address);
  if (e.type === xe.PrincipalContract)
    return `${si(e.address)}.${e.contractName.content}`;
  throw new Error(`Unexpected principal data: ${JSON.stringify(e)}`);
}
function Z1(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return T6(t, n);
  } else
    return Q1(e);
}
function Q1(e) {
  const t = el(e);
  return { type: xe.PrincipalStandard, address: t };
}
function C6(e) {
  return { type: xe.PrincipalStandard, address: e };
}
function T6(e, t) {
  const n = el(e), r = gi(t);
  return e2(n, r);
}
function e2(e, t) {
  if (ic(t.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return { type: xe.PrincipalContract, address: e, contractName: t };
}
function Fd(e, t = !1) {
  switch (e.type) {
    case xe.BoolTrue:
      return !0;
    case xe.BoolFalse:
      return !1;
    case xe.Int:
    case xe.UInt:
      return t ? e.value.toString() : e.value;
    case xe.Buffer:
      return `0x${_t(e.buffer)}`;
    case xe.OptionalNone:
      return null;
    case xe.OptionalSome:
      return Nr(e.value);
    case xe.ResponseErr:
      return Nr(e.value);
    case xe.ResponseOk:
      return Nr(e.value);
    case xe.PrincipalStandard:
    case xe.PrincipalContract:
      return L6(e);
    case xe.List:
      return e.list.map((r) => Nr(r));
    case xe.Tuple:
      const n = {};
      return Object.keys(e.data).forEach((r) => {
        n[r] = Nr(e.data[r]);
      }), n;
    case xe.StringASCII:
      return e.data;
    case xe.StringUTF8:
      return e.data;
  }
}
function Nr(e) {
  switch (e.type) {
    case xe.ResponseErr:
      return { type: ni(e), value: Fd(e, !0), success: !1 };
    case xe.ResponseOk:
      return { type: ni(e), value: Fd(e, !0), success: !0 };
    default:
      return { type: ni(e), value: Fd(e, !0) };
  }
}
function ni(e) {
  switch (e.type) {
    case xe.BoolTrue:
    case xe.BoolFalse:
      return "bool";
    case xe.Int:
      return "int";
    case xe.UInt:
      return "uint";
    case xe.Buffer:
      return `(buff ${e.buffer.length})`;
    case xe.OptionalNone:
      return "(optional none)";
    case xe.OptionalSome:
      return `(optional ${ni(e.value)})`;
    case xe.ResponseErr:
      return `(response UnknownType ${ni(e.value)})`;
    case xe.ResponseOk:
      return `(response ${ni(e.value)} UnknownType)`;
    case xe.PrincipalStandard:
    case xe.PrincipalContract:
      return "principal";
    case xe.List:
      return `(list ${e.list.length} ${e.list.length ? ni(e.list[0]) : "UnknownType"})`;
    case xe.Tuple:
      return `(tuple ${Object.keys(e.data).map((t) => `(${t} ${ni(e.data[t])})`).join(" ")})`;
    case xe.StringASCII:
      return `(string-ascii ${R1(e.data).length})`;
    case xe.StringUTF8:
      return `(string-utf8 ${ic(e.data).length})`;
  }
}
const t2 = () => ({ type: xe.BoolTrue }), n2 = () => ({ type: xe.BoolFalse }), N6 = (e) => e ? t2() : n2(), Sy = BigInt("0xffffffffffffffffffffffffffffffff"), B6 = BigInt(0), xy = BigInt("0x7fffffffffffffffffffffffffffffff"), vy = BigInt("-170141183460469231731687303715884105728"), M6 = (e) => {
  const t = pr(e, !0);
  if (t > xy)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${xy}`);
  if (t < vy)
    throw new RangeError(`Cannot construct clarity integer form value less than ${vy}`);
  return { type: xe.Int, value: t };
}, Fn = (e) => {
  const t = pr(e, !1);
  if (t < B6)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (t > Sy)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${Sy}`);
  return { type: xe.UInt, value: t };
}, Bp = (e) => {
  if (e.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: xe.Buffer, buffer: e };
};
function r2() {
  return { type: xe.OptionalNone };
}
function o2(e) {
  return { type: xe.OptionalSome, value: e };
}
function _6(e) {
  return { type: xe.ResponseErr, value: e };
}
function P6(e) {
  return { type: xe.ResponseOk, value: e };
}
function s2(e) {
  return { type: xe.List, list: e };
}
function gr(e) {
  for (const t in e)
    if (!kI(t))
      throw new Error(`"${t}" is not a valid Clarity name`);
  return { type: xe.Tuple, data: e };
}
const Ht = (e) => ({ type: xe.StringASCII, data: e }), H6 = (e) => ({ type: xe.StringUTF8, data: e });
class i2 extends X1 {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, Pi.hash(t);
    const r = Ip(n);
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
    return Pi.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    Pi.exists(this), Pi.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
  }
  digest() {
    const t = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(t), t;
  }
  _cloneInto(t) {
    t || (t = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: c } = this;
    return t = t, t.finished = s, t.destroyed = o, t.blockLen = i, t.outputLen = c, t.oHash = n._cloneInto(t.oHash), t.iHash = r._cloneInto(t.iHash), t;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
}
const a2 = (e, t, n) => new i2(e, t).update(n).digest();
a2.create = (e, t) => new i2(e, t);
On.hmacSha256Sync = (e, ...t) => {
  const n = a2.create(rd, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function U6(e, t = Oo.Mainnet) {
  e = typeof e == "string" ? e : _t(e);
  const n = E6(Vt.SerializeP2PKH, t), r = Na(n, w2(gn(e)));
  return si(r);
}
function Ja(e) {
  return {
    type: We.PublicKey,
    data: gn(e)
  };
}
function c2(e, t, n = vn.Compressed) {
  const r = b8(t.data), s = new Xr(dy(r.r), dy(r.s)), o = Mt.fromSignature(e, s, r.recoveryId), i = n === vn.Compressed;
  return o.toHex(i);
}
function O6(e, t, n = vn.Compressed) {
  return c2(e, { ...t, data: S8(t.data) }, n);
}
function D6(e) {
  return { type: We.PublicKey, data: e };
}
function ac(e) {
  return !_t(e.data).startsWith("04");
}
function vu(e) {
  return e.data.slice();
}
function F6(e) {
  const t = z6(e), n = Yc(t.data.slice(0, 32), t.compressed);
  return Ja(_t(n));
}
function j6(e) {
  const t = typeof e == "string" ? e : _t(e), n = Mt.fromHex(t).toHex(!0);
  return Ja(n);
}
function R6(e) {
  const t = typeof e == "string" ? e : _t(e), n = Mt.fromHex(t).toHex(!1);
  return Ja(n);
}
function hh(e) {
  const t = e.readUInt8(), n = t === 4 ? N8 : T8;
  return D6(Rn([t, e.readBytes(n)]));
}
function z6(e) {
  const t = x8(e), n = t.length == z1;
  return { data: t, compressed: n };
}
function V6(e, t) {
  const [n, r] = Uu(t, e.data.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  const o = Zc(r, 1) + Xr.fromHex(n).toCompactHex();
  return Np(o);
}
function G6(e) {
  return F6(e.data);
}
function X6(e, t, n) {
  return typeof e == "string" && (e = Z1(e)), typeof n == "string" && (n = Ey(n)), {
    type: We.Payload,
    payloadType: Bt.TokenTransfer,
    recipient: e,
    amount: pr(t, !1),
    memo: n ?? Ey("")
  };
}
function q6(e, t, n, r) {
  return typeof e == "string" && (e = el(e)), typeof t == "string" && (t = gi(t)), typeof n == "string" && (n = gi(n)), {
    type: We.Payload,
    payloadType: Bt.ContractCall,
    contractAddress: e,
    contractName: t,
    functionName: n,
    functionArgs: r
  };
}
function ky(e, t, n) {
  return typeof e == "string" && (e = gi(e)), typeof t == "string" && (t = nI(t)), typeof n == "number" ? {
    type: We.Payload,
    payloadType: Bt.VersionedSmartContract,
    clarityVersion: n,
    contractName: e,
    codeBody: t
  } : {
    type: We.Payload,
    payloadType: Bt.SmartContract,
    contractName: e,
    codeBody: t
  };
}
function Y6() {
  return { type: We.Payload, payloadType: Bt.PoisonMicroblock };
}
function Ay(e, t) {
  if (e.byteLength != Di)
    throw Error(`Coinbase buffer size must be ${Di} bytes`);
  return t != null ? {
    type: We.Payload,
    payloadType: Bt.CoinbaseToAltRecipient,
    coinbaseBytes: e,
    recipient: t
  } : {
    type: We.Payload,
    payloadType: Bt.Coinbase,
    coinbaseBytes: e
  };
}
function K6(e, t, n) {
  if (e.byteLength != Di)
    throw Error(`Coinbase buffer size must be ${Di} bytes`);
  if (n.byteLength != ch)
    throw Error(`VRF proof buffer size must be ${ch} bytes`);
  return {
    type: We.Payload,
    payloadType: Bt.NakamotoCoinbase,
    coinbaseBytes: e,
    recipient: t.type === xe.OptionalSome ? t.value : void 0,
    vrfProof: n
  };
}
var ph;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended";
})(ph || (ph = {}));
function W6(e, t, n, r, s, o, i) {
  return {
    type: We.Payload,
    payloadType: Bt.TenureChange,
    tenureHash: e,
    previousTenureHash: t,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function l2(e) {
  const t = [];
  switch (t.push(e.payloadType), e.payloadType) {
    case Bt.TokenTransfer:
      t.push(In(e.recipient)), t.push(hi(e.amount, !1, 8)), t.push(ts(e.memo));
      break;
    case Bt.ContractCall:
      t.push(ts(e.contractAddress)), t.push(ts(e.contractName)), t.push(ts(e.functionName));
      const n = new Uint8Array(4);
      Ji(n, e.functionArgs.length, 0), t.push(n), e.functionArgs.forEach((r) => {
        t.push(In(r));
      });
      break;
    case Bt.SmartContract:
      t.push(ts(e.contractName)), t.push(ts(e.codeBody));
      break;
    case Bt.VersionedSmartContract:
      t.push(e.clarityVersion), t.push(ts(e.contractName)), t.push(ts(e.codeBody));
      break;
    case Bt.PoisonMicroblock:
      break;
    case Bt.Coinbase:
      t.push(e.coinbaseBytes);
      break;
    case Bt.CoinbaseToAltRecipient:
      t.push(e.coinbaseBytes), t.push(In(e.recipient));
      break;
    case Bt.NakamotoCoinbase:
      t.push(e.coinbaseBytes), t.push(In(e.recipient ? o2(e.recipient) : r2())), t.push(e.vrfProof);
      break;
    case Bt.TenureChange:
      t.push(gn(e.tenureHash)), t.push(gn(e.previousTenureHash)), t.push(gn(e.burnViewHash)), t.push(gn(e.previousTenureEnd)), t.push(Ji(new Uint8Array(4), e.previousTenureBlocks)), t.push(E8(new Uint8Array(1), e.cause)), t.push(gn(e.publicKeyHash));
      break;
  }
  return Rn(t);
}
function J6(e) {
  switch (e.readUInt8Enum(Bt, (n) => {
    throw new Error(`Cannot recognize PayloadType: ${n}`);
  })) {
    case Bt.TokenTransfer:
      const n = ro(e), r = pr(e.readBytes(8), !1), s = d2(e);
      return X6(n, r, s);
    case Bt.ContractCall:
      const o = Za(e), i = no(e), c = no(e), a = [], u = e.readUInt32BE();
      for (let A = 0; A < u; A++) {
        const M = ro(e);
        a.push(M);
      }
      return q6(o, i, c, a);
    case Bt.SmartContract:
      const p = no(e), d = no(e, 4, 1e5);
      return ky(p, d);
    case Bt.VersionedSmartContract: {
      const A = e.readUInt8Enum(lh, (Q) => {
        throw new Error(`Cannot recognize ClarityVersion: ${Q}`);
      }), M = no(e), H = no(e, 4, 1e5);
      return ky(M, H, A);
    }
    case Bt.PoisonMicroblock:
      return Y6();
    case Bt.Coinbase: {
      const A = e.readBytes(Di);
      return Ay(A);
    }
    case Bt.CoinbaseToAltRecipient: {
      const A = e.readBytes(Di), M = ro(e);
      return Ay(A, M);
    }
    case Bt.NakamotoCoinbase: {
      const A = e.readBytes(Di), M = ro(e), H = e.readBytes(ch);
      return K6(A, M, H);
    }
    case Bt.TenureChange:
      const g = _t(e.readBytes(20)), b = _t(e.readBytes(20)), v = _t(e.readBytes(20)), y = _t(e.readBytes(32)), $ = e.readUInt32BE(), U = e.readUInt8Enum(ph, (A) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${A}`);
      }), R = _t(e.readBytes(20));
      return W6(g, b, v, y, $, U, R);
  }
}
class sd extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}
class Ti extends sd {
  constructor(t) {
    super(t);
  }
}
class Gr extends sd {
  constructor(t) {
    super(t);
  }
}
class ku extends sd {
  constructor(t) {
    super(t);
  }
}
class Hi extends sd {
  constructor(t) {
    super(t);
  }
}
var ho;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(ho || (ho = {}));
function gh(e) {
  return Np(_t(e.readBytes(nd)));
}
function Ba(e, t) {
  return {
    pubKeyEncoding: e,
    type: We.TransactionAuthField,
    contents: t
  };
}
function Z6(e) {
  const t = e.readUInt8Enum(ho, (n) => {
    throw new Gr(`Could not read ${n} as AuthFieldType`);
  });
  switch (t) {
    case ho.PublicKeyCompressed:
      return Ba(vn.Compressed, hh(e));
    case ho.PublicKeyUncompressed:
      return Ba(vn.Uncompressed, R6(hh(e).data));
    case ho.SignatureCompressed:
      return Ba(vn.Compressed, gh(e));
    case ho.SignatureUncompressed:
      return Ba(vn.Uncompressed, gh(e));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(t)}`);
  }
}
function Mp(e) {
  return gn(e.data);
}
function Q6(e) {
  const t = [];
  switch (e.contents.type) {
    case We.PublicKey:
      t.push(e.pubKeyEncoding === vn.Compressed ? ho.PublicKeyCompressed : ho.PublicKeyUncompressed), t.push(vu(j6(e.contents.data)));
      break;
    case We.MessageSignature:
      t.push(e.pubKeyEncoding === vn.Compressed ? ho.SignatureCompressed : ho.SignatureUncompressed), t.push(Mp(e.contents));
      break;
  }
  return Rn(t);
}
function ts(e) {
  switch (e.type) {
    case We.Address:
      return tl(e);
    case We.Principal:
      return u2(e);
    case We.LengthPrefixedString:
      return Qa(e);
    case We.MemoString:
      return rI(e);
    case We.AssetInfo:
      return f2(e);
    case We.PostCondition:
      return p2(e);
    case We.PublicKey:
      return vu(e);
    case We.LengthPrefixedList:
      return Hp(e);
    case We.Payload:
      return l2(e);
    case We.TransactionAuthField:
      return Q6(e);
    case We.MessageSignature:
      return Mp(e);
  }
}
function eI() {
  return {
    type: We.Address,
    version: oi.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function _p(e, t, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((t === Vt.SerializeP2PKH || t === Vt.SerializeP2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((t === Vt.SerializeP2WPKH || t === Vt.SerializeP2WSH || t === Vt.SerializeP2WSHNonSequential) && !r.every(ac))
    throw Error("Public keys must be compressed for segwit");
  switch (t) {
    case Vt.SerializeP2PKH:
      return Na(e, w2(r[0].data));
    case Vt.SerializeP2WPKH:
      return Na(e, SI(r[0].data));
    case Vt.SerializeP2SH:
    case Vt.SerializeP2SHNonSequential:
      return Na(e, xI(n, r.map(vu)));
    case Vt.SerializeP2WSH:
    case Vt.SerializeP2WSHNonSequential:
      return Na(e, vI(n, r.map(vu)));
  }
}
function tl(e) {
  const t = [];
  return t.push(gn(Zc(e.version, 1))), t.push(gn(e.hash160)), Rn(t);
}
function Za(e) {
  const t = td(_t(e.readBytes(1))), n = _t(e.readBytes(20));
  return { type: We.Address, version: t, hash160: n };
}
function u2(e) {
  const t = [];
  return t.push(e.prefix), t.push(tl(e.address)), e.prefix === Zi.Contract && t.push(Qa(e.contractName)), Rn(t);
}
function tI(e) {
  const t = e.readUInt8Enum(Zi, (s) => {
    throw new Gr(`Unexpected Principal payload type: ${s}`);
  }), n = Za(e);
  if (t === Zi.Standard)
    return { type: We.Principal, prefix: t, address: n };
  const r = no(e);
  return {
    type: We.Principal,
    prefix: t,
    address: n,
    contractName: r
  };
}
function Qa(e) {
  const t = [], n = ic(e.content), r = n.byteLength;
  return t.push(gn(Zc(r, e.lengthPrefixBytes))), t.push(n), Rn(t);
}
function no(e, t, n) {
  t = t || 1;
  const r = td(_t(e.readBytes(t))), s = $p(e.readBytes(r));
  return gi(s, t, n ?? 128);
}
function nI(e) {
  return gi(e, 4, 1e5);
}
function Ey(e) {
  if (e && m2(e, xu))
    throw new Error(`Memo exceeds maximum length of ${xu} bytes`);
  return { type: We.MemoString, content: e };
}
function rI(e) {
  const t = [], n = ic(e.content), r = bI(_t(n), xu * 2);
  return t.push(gn(r)), Rn(t);
}
function d2(e) {
  let t = $p(e.readBytes(xu));
  return t = t.replace(/\u0000*$/, ""), { type: We.MemoString, content: t };
}
function f2(e) {
  const t = [];
  return t.push(tl(e.address)), t.push(Qa(e.contractName)), t.push(Qa(e.assetName)), Rn(t);
}
function yh(e) {
  return {
    type: We.AssetInfo,
    address: Za(e),
    contractName: no(e),
    assetName: no(e)
  };
}
function Pp(e, t) {
  return {
    type: We.LengthPrefixedList,
    lengthPrefixBytes: t || 4,
    values: e
  };
}
function Hp(e) {
  const t = e.values, n = [];
  n.push(gn(Zc(t.length, e.lengthPrefixBytes)));
  for (const r of t)
    n.push(ts(r));
  return Rn(n);
}
function h2(e, t, n) {
  const r = td(_t(e.readBytes(4))), s = [];
  for (let o = 0; o < r; o++)
    switch (t) {
      case We.Address:
        s.push(Za(e));
        break;
      case We.LengthPrefixedString:
        s.push(no(e));
        break;
      case We.MemoString:
        s.push(d2(e));
        break;
      case We.AssetInfo:
        s.push(yh(e));
        break;
      case We.PostCondition:
        s.push(oI(e));
        break;
      case We.PublicKey:
        s.push(hh(e));
        break;
      case We.TransactionAuthField:
        s.push(Z6(e));
        break;
    }
  return Pp(s, n);
}
function p2(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(u2(e.principal)), (e.conditionType === br.Fungible || e.conditionType === br.NonFungible) && t.push(f2(e.assetInfo)), e.conditionType === br.NonFungible && t.push(In(e.assetName)), t.push(e.conditionCode), e.conditionType === br.STX || e.conditionType === br.Fungible) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new Ti("The post-condition amount may not be larger than 8 bytes");
    t.push(hi(e.amount, !1, 8));
  }
  return Rn(t);
}
function oI(e) {
  const t = e.readUInt8Enum(br, (i) => {
    throw new Gr(`Could not read ${i} as PostConditionType`);
  }), n = tI(e);
  let r, s, o;
  switch (t) {
    case br.STX:
      return r = e.readUInt8Enum(Wa, (c) => {
        throw new Gr(`Could not read ${c} as FungibleConditionCode`);
      }), o = BigInt(`0x${_t(e.readBytes(8))}`), {
        type: We.PostCondition,
        conditionType: br.STX,
        principal: n,
        conditionCode: r,
        amount: o
      };
    case br.Fungible:
      return s = yh(e), r = e.readUInt8Enum(Wa, (c) => {
        throw new Gr(`Could not read ${c} as FungibleConditionCode`);
      }), o = BigInt(`0x${_t(e.readBytes(8))}`), {
        type: We.PostCondition,
        conditionType: br.Fungible,
        principal: n,
        conditionCode: r,
        amount: o,
        assetInfo: s
      };
    case br.NonFungible:
      s = yh(e);
      const i = ro(e);
      return r = e.readUInt8Enum(uh, (c) => {
        throw new Gr(`Could not read ${c} as FungibleConditionCode`);
      }), {
        type: We.PostCondition,
        conditionType: br.NonFungible,
        principal: n,
        conditionCode: r,
        assetInfo: s,
        assetName: i
      };
  }
}
function zo(e, t) {
  return Rn([e, t]);
}
function sI(e) {
  return new Uint8Array([e.type]);
}
function iI(e) {
  return e.type === xe.OptionalNone ? new Uint8Array([e.type]) : zo(e.type, In(e.value));
}
function aI(e) {
  const t = new Uint8Array(4);
  return Ji(t, e.buffer.length, 0), zo(e.type, Qc(t, e.buffer));
}
function cI(e) {
  const t = Ep(h8(e.value, BigInt(C8)), V1);
  return zo(e.type, t);
}
function lI(e) {
  const t = Ep(e.value, V1);
  return zo(e.type, t);
}
function uI(e) {
  return zo(e.type, tl(e.address));
}
function dI(e) {
  return zo(e.type, Qc(tl(e.address), Qa(e.contractName)));
}
function fI(e) {
  return zo(e.type, In(e.value));
}
function hI(e) {
  const t = [], n = new Uint8Array(4);
  Ji(n, e.list.length, 0), t.push(n);
  for (const r of e.list) {
    const s = In(r);
    t.push(s);
  }
  return zo(e.type, Rn(t));
}
function pI(e) {
  const t = [], n = new Uint8Array(4);
  Ji(n, Object.keys(e.data).length, 0), t.push(n);
  const r = Object.keys(e.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = gi(s);
    t.push(Qa(o));
    const i = In(e.data[s]);
    t.push(i);
  }
  return zo(e.type, Rn(t));
}
function g2(e, t) {
  const n = [], r = t == "ascii" ? R1(e.data) : ic(e.data), s = new Uint8Array(4);
  return Ji(s, r.length, 0), n.push(s), n.push(r), zo(e.type, Rn(n));
}
function gI(e) {
  return g2(e, "ascii");
}
function yI(e) {
  return g2(e, "utf8");
}
function In(e) {
  switch (e.type) {
    case xe.BoolTrue:
    case xe.BoolFalse:
      return sI(e);
    case xe.OptionalNone:
    case xe.OptionalSome:
      return iI(e);
    case xe.Buffer:
      return aI(e);
    case xe.UInt:
      return lI(e);
    case xe.Int:
      return cI(e);
    case xe.PrincipalStandard:
      return uI(e);
    case xe.PrincipalContract:
      return dI(e);
    case xe.ResponseOk:
    case xe.ResponseErr:
      return fI(e);
    case xe.List:
      return hI(e);
    case xe.Tuple:
      return pI(e);
    case xe.StringASCII:
      return gI(e);
    case xe.StringUTF8:
      return yI(e);
    default:
      throw new Ti("Unable to serialize. Invalid Clarity Value.");
  }
}
function mI(e) {
  const t = Object.values(e).filter((r) => typeof r == "number"), n = new Set(t);
  return (r) => n.has(r);
}
const $y = /* @__PURE__ */ new Map();
function y2(e, t) {
  const n = $y.get(e);
  if (n !== void 0)
    return n(t);
  const r = mI(e);
  return $y.set(e, r), y2(e, t);
}
class Tc {
  constructor(t) {
    this.consumed = 0, this.source = t;
  }
  readBytes(t) {
    const n = this.source.subarray(this.consumed, this.consumed + t);
    return this.consumed += t, n;
  }
  readUInt32BE() {
    return $8(this.readBytes(4), 0);
  }
  readUInt8() {
    return A8(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return v8(this.readBytes(2), 0);
  }
  readBigUIntLE(t) {
    const n = this.readBytes(t).slice().reverse(), r = _t(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(t) {
    const n = this.readBytes(t), r = _t(n);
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
    if (y2(t, r))
      return r;
    throw n(r);
  }
}
function ro(e) {
  let t;
  if (typeof e == "string") {
    const r = e.slice(0, 2).toLowerCase() === "0x";
    t = new Tc(gn(r ? e.slice(2) : e));
  } else e instanceof Uint8Array ? t = new Tc(e) : t = e;
  switch (t.readUInt8Enum(xe, (r) => {
    throw new Gr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case xe.Int:
      return M6(t.readBytes(16));
    case xe.UInt:
      return Fn(t.readBytes(16));
    case xe.Buffer:
      const r = t.readUInt32BE();
      return Bp(t.readBytes(r));
    case xe.BoolTrue:
      return t2();
    case xe.BoolFalse:
      return n2();
    case xe.PrincipalStandard:
      const s = Za(t);
      return C6(s);
    case xe.PrincipalContract:
      const o = Za(t), i = no(t);
      return e2(o, i);
    case xe.ResponseOk:
      return P6(ro(t));
    case xe.ResponseErr:
      return _6(ro(t));
    case xe.OptionalNone:
      return r2();
    case xe.OptionalSome:
      return o2(ro(t));
    case xe.List:
      const c = t.readUInt32BE(), a = [];
      for (let y = 0; y < c; y++)
        a.push(ro(t));
      return s2(a);
    case xe.Tuple:
      const u = t.readUInt32BE(), p = {};
      for (let y = 0; y < u; y++) {
        const $ = no(t).content;
        if ($ === void 0)
          throw new Gr('"content" is undefined');
        p[$] = ro(t);
      }
      return gr(p);
    case xe.StringASCII:
      const d = t.readUInt32BE(), g = m8(t.readBytes(d));
      return Ht(g);
    case xe.StringUTF8:
      const b = t.readUInt32BE(), v = $p(t.readBytes(b));
      return H6(v);
    default:
      throw new Gr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
const wI = (e) => e.length % 2 == 0 ? e : `0${e}`, bI = (e, t) => e.padEnd(t, "0"), m2 = (e, t) => e ? ic(e).length > t : !1;
function mh(e) {
  return Mb(e);
}
const jc = (e) => q8(rd(e)), Up = (e) => _t(A6(e)), w2 = (e) => _t(jc(e)), SI = (e) => {
  const t = jc(e), n = Qc(new Uint8Array([0]), new Uint8Array([t.length]), t), r = jc(n);
  return _t(r);
}, xI = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + t.length), n.push(174);
  const r = Rn(n), s = jc(r);
  return _t(s);
}, vI = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((a) => {
    n.push(a.length), n.push(a);
  }), n.push(80 + t.length), n.push(174);
  const r = Rn(n), s = rd(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = Rn(o), c = jc(i);
  return _t(c);
};
function kI(e) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(e) && e.length < 128;
}
function b2(e) {
  const t = In(e);
  return `0x${_t(t)}`;
}
function AI(e) {
  return ro(e);
}
const Pa = (e) => {
  try {
    return oa.c32addressDecode(e), !0;
  } catch {
    return !1;
  }
};
function Op() {
  return {
    type: We.MessageSignature,
    data: _t(new Uint8Array(nd))
  };
}
function S2(e, t, n, r) {
  const s = _p(0, e, 1, [Ja(t)]).hash160, o = ac(Ja(t)) ? vn.Compressed : vn.Uncompressed;
  return {
    hashMode: e,
    signer: s,
    nonce: pr(n, !1),
    fee: pr(r, !1),
    keyEncoding: o,
    signature: Op()
  };
}
function Rc(e) {
  return "signature" in e;
}
function Iy(e) {
  return e === Vt.SerializeP2SH || e === Vt.SerializeP2WSH;
}
function EI(e) {
  return e === Vt.SerializeP2SHNonSequential || e === Vt.SerializeP2WSHNonSequential;
}
function Ly(e) {
  const t = mh(e);
  return t.nonce = 0, t.fee = 0, Rc(t) ? t.signature = Op() : t.fields = [], {
    ...t,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function $I(e) {
  const t = [
    e.hashMode,
    gn(e.signer),
    hi(e.nonce, !1, 8),
    hi(e.fee, !1, 8),
    e.keyEncoding,
    Mp(e.signature)
  ];
  return Rn(t);
}
function II(e) {
  const t = [
    e.hashMode,
    gn(e.signer),
    hi(e.nonce, !1, 8),
    hi(e.fee, !1, 8)
  ], n = Pp(e.fields);
  t.push(Hp(n));
  const r = new Uint8Array(2);
  return k8(r, e.signaturesRequired, 0), t.push(r), Rn(t);
}
function LI(e, t) {
  const n = _t(t.readBytes(20)), r = BigInt(`0x${_t(t.readBytes(8))}`), s = BigInt(`0x${_t(t.readBytes(8))}`), o = t.readUInt8Enum(vn, (c) => {
    throw new Gr(`Could not parse ${c} as PubKeyEncoding`);
  });
  if (e === Vt.SerializeP2WPKH && o != vn.Compressed)
    throw new Gr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = gh(t);
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function CI(e, t) {
  const n = _t(t.readBytes(20)), r = BigInt("0x" + _t(t.readBytes(8))), s = BigInt("0x" + _t(t.readBytes(8))), o = h2(t, We.TransactionAuthField).values;
  let i = !1, c = 0;
  for (const u of o)
    switch (u.contents.type) {
      case We.PublicKey:
        ac(u.contents) || (i = !0);
        break;
      case We.MessageSignature:
        if (u.pubKeyEncoding === vn.Uncompressed && (i = !0), c += 1, c === 65536)
          throw new Hi("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const a = t.readUInt16BE();
  if (i && (e === Vt.SerializeP2WSH || e === Vt.SerializeP2WSHNonSequential))
    throw new Hi("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: a
  };
}
function jd(e) {
  return Rc(e) ? $I(e) : II(e);
}
function Rd(e) {
  const t = e.readUInt8Enum(Vt, (n) => {
    throw new Gr(`Could not parse ${n} as AddressHashMode`);
  });
  return t === Vt.SerializeP2PKH || t === Vt.SerializeP2WPKH ? LI(t, e) : CI(t, e);
}
function x2(e, t, n, r) {
  const o = e + _t(new Uint8Array([t])) + _t(hi(n, !1, 8)) + _t(hi(r, !1, 8));
  if (gn(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return Up(gn(o));
}
function v2(e, t, n) {
  const r = 33 + nd, s = ac(t) ? vn.Compressed : vn.Uncompressed, o = e + wI(s.toString(16)) + n.data, i = gn(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return Up(i);
}
function TI(e, t, n, r, s) {
  const o = x2(e, t, n, r), i = V6(s, o), c = G6(s), a = v2(o, c, i);
  return {
    nextSig: i,
    nextSigHash: a
  };
}
function k2(e, t, n, r, s, o) {
  const i = x2(e, t, n, r), c = Ja(c2(i, o, s)), a = v2(i, c, o);
  return {
    pubKey: c,
    nextSigHash: a
  };
}
function NI() {
  const e = S2(Vt.SerializeP2PKH, "", 0, 0);
  return e.signer = eI().hash160, e.keyEncoding = vn.Compressed, e.signature = Op(), e;
}
function Cy(e, t, n) {
  return Rc(e) ? BI(e, t, n) : MI(e, t, n);
}
function BI(e, t, n) {
  const { pubKey: r, nextSigHash: s } = k2(t, n, e.fee, e.nonce, e.keyEncoding, e.signature), o = _p(0, e.hashMode, 1, [r]).hash160;
  if (o !== e.signer)
    throw new Hi(`Signer hash does not equal hash of public key(s): ${o} != ${e.signer}`);
  return s;
}
function MI(e, t, n) {
  const r = [];
  let s = t, o = !1, i = 0;
  for (const a of e.fields)
    switch (a.contents.type) {
      case We.PublicKey:
        ac(a.contents) || (o = !0), r.push(a.contents);
        break;
      case We.MessageSignature:
        a.pubKeyEncoding === vn.Uncompressed && (o = !0);
        const { pubKey: u, nextSigHash: p } = k2(s, n, e.fee, e.nonce, a.pubKeyEncoding, a.contents);
        if (Iy(e.hashMode) && (s = p), r.push(u), i += 1, i === 65536)
          throw new Hi("Too many signatures");
        break;
    }
  if (Iy(e.hashMode) && i !== e.signaturesRequired || EI(e.hashMode) && i < e.signaturesRequired)
    throw new Hi("Incorrect number of signatures");
  if (o && (e.hashMode === Vt.SerializeP2WSH || e.hashMode === Vt.SerializeP2WSHNonSequential))
    throw new Hi("Uncompressed keys are not allowed in this hash mode");
  const c = _p(0, e.hashMode, e.signaturesRequired, r).hash160;
  if (c !== e.signer)
    throw new Hi(`Signer hash does not equal hash of public key(s): ${c} != ${e.signer}`);
  return s;
}
function A2(e) {
  return {
    authType: Un.Standard,
    spendingCondition: e
  };
}
function E2(e, t) {
  return {
    authType: Un.Sponsored,
    spendingCondition: e,
    sponsorSpendingCondition: t || S2(Vt.SerializeP2PKH, "0".repeat(66), 0, 0)
  };
}
function Ty(e) {
  if (e.spendingCondition)
    switch (e.authType) {
      case Un.Standard:
        return A2(Ly(e.spendingCondition));
      case Un.Sponsored:
        return E2(Ly(e.spendingCondition), NI());
      default:
        throw new ku("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function _I(e, t) {
  switch (e.authType) {
    case Un.Standard:
      return Cy(e.spendingCondition, t, Un.Standard);
    case Un.Sponsored:
      return Cy(e.spendingCondition, t, Un.Standard);
    default:
      throw new ku("Invalid origin auth type");
  }
}
function PI(e, t) {
  switch (e.authType) {
    case Un.Standard:
      const n = {
        ...e.spendingCondition,
        fee: pr(t, !1)
      };
      return { ...e, spendingCondition: n };
    case Un.Sponsored:
      const r = {
        ...e.sponsorSpendingCondition,
        fee: pr(t, !1)
      };
      return { ...e, sponsorSpendingCondition: r };
  }
}
function HI(e, t) {
  const n = {
    ...e.spendingCondition,
    nonce: pr(t, !1)
  };
  return {
    ...e,
    spendingCondition: n
  };
}
function UI(e, t) {
  const n = {
    ...e.sponsorSpendingCondition,
    nonce: pr(t, !1)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function OI(e, t) {
  const n = {
    ...t,
    nonce: pr(t.nonce, !1),
    fee: pr(t.fee, !1)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function DI(e) {
  const t = [];
  switch (t.push(e.authType), e.authType) {
    case Un.Standard:
      t.push(jd(e.spendingCondition));
      break;
    case Un.Sponsored:
      t.push(jd(e.spendingCondition)), t.push(jd(e.sponsorSpendingCondition));
      break;
  }
  return Rn(t);
}
function FI(e) {
  const t = e.readUInt8Enum(Un, (r) => {
    throw new Gr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (t) {
    case Un.Standard:
      return n = Rd(e), A2(n);
    case Un.Sponsored:
      n = Rd(e);
      const r = Rd(e);
      return E2(n, r);
  }
}
function jI(e, t, n) {
  return typeof e == "string" && (e = $6(e)), {
    type: We.PostCondition,
    conditionType: br.STX,
    principal: e,
    conditionCode: t,
    amount: pr(n, !1)
  };
}
class RI {
  constructor(t, n, r, s, o, i, c) {
    if (this.version = t, this.auth = n, "amount" in r ? this.payload = {
      ...r,
      amount: pr(r.amount, !1)
    } : this.payload = r, this.chainId = c ?? I8, this.postConditionMode = o ?? pi.Deny, this.postConditions = s ?? Pp([]), i)
      this.anchorMode = B8(i);
    else
      switch (r.payloadType) {
        case Bt.Coinbase:
        case Bt.CoinbaseToAltRecipient:
        case Bt.NakamotoCoinbase:
        case Bt.PoisonMicroblock:
        case Bt.TenureChange:
          this.anchorMode = Tr.OnChainOnly;
          break;
        case Bt.ContractCall:
        case Bt.SmartContract:
        case Bt.VersionedSmartContract:
        case Bt.TokenTransfer:
          this.anchorMode = Tr.Any;
          break;
      }
  }
  signBegin() {
    const t = mh(this);
    return t.auth = Ty(t.auth), t.txid();
  }
  verifyBegin() {
    const t = mh(this);
    return t.auth = Ty(t.auth), t.txid();
  }
  verifyOrigin() {
    return _I(this.auth, this.verifyBegin());
  }
  signNextOrigin(t, n) {
    if (this.auth.spendingCondition === void 0)
      throw new Error('"auth.spendingCondition" is undefined');
    if (this.auth.authType === void 0)
      throw new Error('"auth.authType" is undefined');
    return this.signAndAppend(this.auth.spendingCondition, t, Un.Standard, n);
  }
  signNextSponsor(t, n) {
    if (this.auth.authType === Un.Sponsored)
      return this.signAndAppend(this.auth.sponsorSpendingCondition, t, Un.Sponsored, n);
    throw new Error('"auth.sponsorSpendingCondition" is undefined');
  }
  appendPubkey(t) {
    const n = this.auth.spendingCondition;
    if (n && !Rc(n)) {
      const r = ac(t);
      n.fields.push(Ba(r ? vn.Compressed : vn.Uncompressed, t));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(t, n, r, s) {
    const { nextSig: o, nextSigHash: i } = TI(n, r, t.fee, t.nonce, s);
    return Rc(t) ? t.signature = o : t.fields.push(Ba(s.data.byteLength === z1 ? vn.Compressed : vn.Uncompressed, o)), i;
  }
  txid() {
    const t = this.serialize();
    return Up(t);
  }
  setSponsor(t) {
    if (this.auth.authType != Un.Sponsored)
      throw new ku("Cannot sponsor sign a non-sponsored transaction");
    this.auth = OI(this.auth, t);
  }
  setFee(t) {
    this.auth = PI(this.auth, t);
  }
  setNonce(t) {
    this.auth = HI(this.auth, t);
  }
  setSponsorNonce(t) {
    if (this.auth.authType != Un.Sponsored)
      throw new ku("Cannot sponsor sign a non-sponsored transaction");
    this.auth = UI(this.auth, t);
  }
  serialize() {
    if (this.version === void 0)
      throw new Ti('"version" is undefined');
    if (this.chainId === void 0)
      throw new Ti('"chainId" is undefined');
    if (this.auth === void 0)
      throw new Ti('"auth" is undefined');
    if (this.anchorMode === void 0)
      throw new Ti('"anchorMode" is undefined');
    if (this.payload === void 0)
      throw new Ti('"payload" is undefined');
    const t = [];
    t.push(this.version);
    const n = new Uint8Array(4);
    return Ji(n, this.chainId, 0), t.push(n), t.push(DI(this.auth)), t.push(this.anchorMode), t.push(this.postConditionMode), t.push(Hp(this.postConditions)), t.push(l2(this.payload)), Rn(t);
  }
}
function ei(e) {
  let t;
  typeof e == "string" ? e.slice(0, 2).toLowerCase() === "0x" ? t = new Tc(gn(e.slice(2))) : t = new Tc(gn(e)) : e instanceof Uint8Array ? t = new Tc(e) : t = e;
  const n = t.readUInt8Enum(Oo, (u) => {
    throw new Error(`Could not parse ${u} as TransactionVersion`);
  }), r = t.readUInt32BE(), s = FI(t), o = t.readUInt8Enum(Tr, (u) => {
    throw new Error(`Could not parse ${u} as AnchorMode`);
  }), i = t.readUInt8Enum(pi, (u) => {
    throw new Error(`Could not parse ${u} as PostConditionMode`);
  }), c = h2(t, We.PostCondition), a = J6(t);
  return new RI(n, s, a, c, i, o, r);
}
function zI(e, t, n) {
  return jI(J1(e), t, n);
}
const VI = N6, Nc = Fn, GI = Bp, XI = new Uint8Array([83, 73, 80, 48, 49, 56]);
function Ny(e) {
  return rd(In(e));
}
function qI(e) {
  return !(e.type !== xe.Tuple || !["name", "version", "chain-id"].every((t) => t in e.data) || !["name", "version"].every((t) => e.data[t].type === xe.StringASCII) || e.data["chain-id"].type !== xe.UInt);
}
function YI({ message: e, domain: t }) {
  const n = Ny(e);
  if (!qI(t))
    throw new Error("domain parameter must be a valid domain of type TupleCV with keys 'name', 'version', 'chain-id' with respective types StringASCII, StringASCII, UInt");
  const r = Ny(t);
  return Qc(XI, r, n);
}
const $2 = (e) => {
  let t = "";
  for (const n of e)
    t += n.toString(16).padStart(2, "0");
  return t;
}, KI = /* @__PURE__ */ new Set([4001, -31001]), WI = [
  "XverseProviders.BitcoinProvider",
  "xverseProviders.BitcoinProvider",
  "BitcoinProvider"
], JI = ["result", "data", "payload", "response", "params"], By = [
  "txRaw",
  "txHex",
  "rawTx",
  "rawTransaction",
  "transaction",
  "signedTransaction",
  "hex",
  "serializedTx"
], id = (e) => typeof e == "string" && e.toLowerCase().includes("xverse"), ca = () => {
  if (!(typeof window > "u")) {
    try {
      const e = window.top;
      if (e && e !== window.self && e.location.origin === window.location.origin)
        return e;
    } catch {
    }
    return window;
  }
}, ss = (e, t) => {
  if (!(!e || !t))
    return t.split(".").reduce((n, r) => n == null ? void 0 : n[r], e);
}, ZI = (e, t) => e.id === t.id || !!(e.name && t.name && e.name.toLowerCase() === t.name.toLowerCase()), I2 = (e) => {
  if (!e)
    return [];
  const t = e, n = [
    ...t.btc_providers ?? [],
    ...t.webbtc_providers ?? [],
    ...t.webbtc_stx_providers ?? []
  ];
  return n.filter(
    (r, s) => !!(r != null && r.id) && n.findIndex((o) => ZI(o, r)) === s
  );
}, L2 = (e) => e ? I2(ca()).some(
  (t) => {
    var n;
    return t.id === e && (id(t.id) || ((n = t.name) == null ? void 0 : n.toLowerCase().includes("xverse")));
  }
) : !1, C2 = () => {
  if (typeof window > "u")
    return;
  const e = ca(), t = I2(e).filter(
    (n) => {
      var r;
      return id(n.id) || ((r = n.name) == null ? void 0 : r.toLowerCase().includes("xverse"));
    }
  );
  for (const n of t) {
    const r = ss(e, n.id);
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
  for (const n of WI) {
    const r = ss(e, n) ?? (e === window ? void 0 : ss(window, n));
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
}, QI = (e) => {
  if (typeof window > "u" || !e)
    return;
  const t = ca(), n = ss(t, e) ?? (t === window ? void 0 : ss(window, e)) ?? Xu(e);
  if (n)
    return n;
  if (id(e) || L2(e))
    return C2();
}, ii = (e, t) => {
  try {
    e == null || e(t);
  } catch {
  }
}, eL = ["blockstack-session", "blockstack"], tL = () => {
  if (!(typeof window > "u" || !window.localStorage))
    for (const e of eL) {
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
tL();
const ad = (e) => e.startsWith("0x") || e.startsWith("0X") ? e.slice(2) : e, Rr = (e) => {
  if (typeof e != "string")
    return null;
  const t = e.trim();
  return t.length > 0 ? t : null;
}, nL = (e) => {
  const t = Rr(e);
  if (!t)
    return null;
  const n = ad(t);
  return !/^[0-9a-f]+$/i.test(n) || n.length !== 64 ? null : t.startsWith("0x") || t.startsWith("0X") ? t : `0x${n}`;
}, rL = (e) => {
  const t = Rr(e);
  if (!t)
    return null;
  const n = ad(t);
  return n.length < 128 || n.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(n) ? null : n;
}, Au = (e, t = "mainnet") => {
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
      return Au(n.network, t);
    const r = typeof n.coreApiUrl == "string" && n.coreApiUrl || typeof n.url == "string" && n.url || "";
    if (r)
      return Au(r, t);
  }
  return t;
}, go = (e) => {
  if (typeof e > "u" || e === null)
    return;
  if (typeof e == "bigint")
    return e.toString(10);
  if (typeof e == "number")
    return Number.isFinite(e) ? String(e) : void 0;
  const t = String(e).trim();
  return t.length > 0 ? t : void 0;
}, oL = (e) => typeof e == "string" ? ad(e) : $2(In(e)), sL = (e) => typeof e == "string" ? ad(e) : $2(p2(e)), iL = (e) => e === pi.Allow ? "allow" : "deny", zc = (e, t = 0) => {
  if (t > 8)
    return null;
  if (typeof e == "string") {
    const s = e.trim();
    return Pa(s) ? s : null;
  }
  if (!e)
    return null;
  if (Array.isArray(e)) {
    for (const s of e) {
      const o = zc(s, t + 1);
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
    const o = zc(n[s], t + 1);
    if (o)
      return o;
  }
  return typeof n.mainnet == "string" && Pa(n.mainnet) ? n.mainnet.trim() : typeof n.testnet == "string" && Pa(n.testnet) ? n.testnet.trim() : null;
}, wh = (e) => {
  const t = e && typeof e == "object" && "code" in e ? e.code : void 0, r = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t === -32601 || r.includes("method not found") || r.includes("not supported") || r.includes("unsupported") || r.includes("not available") || r.includes("not implemented") || r.includes("request function is not implemented");
}, Dp = (e) => {
  if (e && typeof e == "object") {
    const r = "code" in e ? e.code : void 0;
    if (typeof r == "number" && KI.has(r))
      return !0;
  }
  const n = (e instanceof Error ? e.message : String(e ?? "")).trim().toLowerCase();
  return /\buser (?:cancelled|canceled|rejected|denied|closed)\b/.test(n) || /\b(?:cancelled|canceled|rejected|denied) by (?:the )?user\b/.test(n) || /\b(?:wallet )?request (?:cancelled|canceled|rejected|denied)\b/.test(n) || n === "cancelled" || n === "canceled";
}, Qi = (e) => {
  if (e instanceof Error)
    return e;
  const t = e && typeof e == "object" ? e : {}, n = t.error && typeof t.error == "object" ? t.error : null, r = Rr(n == null ? void 0 : n.message) ?? Rr(t.message) ?? Rr(t.error) ?? Rr(e) ?? "Wallet provider request failed.", s = new Error(r);
  return s.code = (n == null ? void 0 : n.code) ?? t.code, s.data = (n == null ? void 0 : n.data) ?? t.data, s;
}, ec = (e) => {
  if (e && typeof e == "object") {
    const t = e;
    if (t.error)
      throw Qi(t);
    if (t.status === "error")
      throw Qi(t.result ?? t);
  }
  return e;
}, bh = async (e, t, n) => {
  if (typeof e.request != "function")
    throw new Error(`Wallet provider does not support request("${t}").`);
  try {
    const r = await e.request(t, n);
    return ec(r);
  } catch (r) {
    throw Qi(r);
  }
}, Fp = () => C2(), jp = () => {
  if (typeof window > "u")
    return;
  const e = ca();
  for (const t of ["XverseProviders.StacksProvider", "xverseProviders.StacksProvider"]) {
    const n = ss(e, t) ?? (e === window ? void 0 : ss(window, t));
    if (n)
      return n;
  }
}, My = () => {
  if (typeof window > "u")
    return;
  const e = jp();
  if (typeof (e == null ? void 0 : e.transactionRequest) == "function")
    return e;
  const t = ca();
  for (const n of ["StacksProvider", "BlockstackProvider"]) {
    const r = ss(t, n) ?? (t === window ? void 0 : ss(window, n));
    if (typeof (r == null ? void 0 : r.transactionRequest) == "function")
      return r;
  }
}, Ha = (e) => {
  var r, s;
  const t = as();
  if (id(t) || L2(t))
    return !0;
  if (typeof window > "u")
    return !1;
  const n = ca() ?? window;
  return e === ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) || e === ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) || e === Fp();
}, zd = (e) => {
  const t = rL(e);
  if (!t)
    return null;
  try {
    const n = ei(t).txid();
    return n.startsWith("0x") ? n : `0x${n}`;
  } catch {
    return null;
  }
}, Eu = (e, t = 0) => {
  if (t > 6 || typeof e > "u" || e === null)
    return null;
  const n = zd(e), r = nL(e) ?? n;
  if (r)
    return {
      txId: r,
      txid: r,
      txRaw: n ? Rr(e) ?? void 0 : void 0
    };
  if (Array.isArray(e)) {
    for (const c of e) {
      const a = Eu(c, t + 1);
      if (a)
        return a;
    }
    return null;
  }
  if (typeof e != "object")
    return null;
  const s = e;
  let o = null;
  for (const c of By)
    if (zd(s[c])) {
      o = Rr(s[c]);
      break;
    }
  const i = Rr(s.txId) || Rr(s.txid) || Rr(s.transactionId);
  if (i)
    return {
      ...s,
      txId: i,
      txid: i,
      txRaw: o ?? Rr(s.txRaw) ?? void 0
    };
  for (const c of By) {
    const a = zd(s[c]);
    if (a)
      return {
        ...s,
        txId: a,
        txid: a,
        txRaw: Rr(s[c]) ?? void 0
      };
  }
  for (const c of JI) {
    const a = s[c], u = Eu(a, t + 1);
    if (u)
      return {
        ...s,
        ...a && typeof a == "object" ? a : {},
        ...u,
        txId: u.txId,
        txid: u.txid ?? u.txId
      };
  }
  return null;
}, Bc = (e) => {
  const t = Eu(e);
  if (t)
    return t;
  throw new Error("Wallet response did not include a transaction id.");
}, aL = (e) => {
  const t = Eu(e);
  return t || (e && typeof e == "object" ? e : { result: e });
}, cL = (e) => ({
  ...e,
  fee: go(e.fee),
  nonce: go(e.nonce),
  sponsored: e.sponsored === !0
}), lL = (e) => ({
  ...e,
  fee: go(e.fee),
  nonce: go(e.nonce),
  sponsored: e.sponsored === !0
}), T2 = (e) => {
  const t = e.postConditions && e.postConditions.length > 0 ? e.postConditions.map((n) => sL(n)) : void 0;
  return {
    contract: `${e.contractAddress}.${e.contractName}`,
    functionName: e.functionName,
    functionArgs: e.functionArgs.map((n) => oL(n)),
    network: Au(e.network),
    address: e.stxAddress,
    fee: go(e.fee),
    nonce: go(e.nonce),
    sponsored: e.sponsored ?? !1,
    postConditionMode: iL(e.postConditionMode),
    postConditions: t
  };
}, uL = (e) => {
  const t = T2(e);
  return {
    contract: t.contract,
    functionName: t.functionName,
    functionArgs: t.functionArgs,
    // Older Xverse builds validate with a schema that only reads `arguments`
    // and silently drop `functionArgs`; send both spellings.
    arguments: t.functionArgs,
    postConditionMode: t.postConditionMode,
    postConditions: t.postConditions
  };
}, _y = (e) => ({
  recipient: e.recipient,
  amount: go(e.amount) ?? "0",
  memo: e.memo,
  network: Au(e.network),
  address: e.stxAddress,
  fee: go(e.fee),
  nonce: go(e.nonce),
  sponsored: e.sponsored ?? !1
}), N2 = "WALLET_ADDRESS_MISMATCH";
let Py = 9e4;
const dL = 45e3;
let Mc = null;
const Sh = (e) => {
  e && (Mc = { address: e, at: Date.now() });
}, fL = () => {
  Mc = null;
}, hL = () => Mc && Date.now() - Mc.at <= dL ? Mc.address : null, pL = (e) => {
  const t = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t.includes("network mismatch") || t.includes("mismatch") && t.includes("network");
}, gL = async (e) => {
  fL();
  try {
    await e.request("wallet_disconnect");
  } catch {
  }
  const t = ec(await e.request("wallet_connect")), n = zc(t);
  return Sh(n), n;
}, B2 = async (e, t, n, r) => {
  try {
    return ec(await e.request(t, n));
  } catch (s) {
    const o = Qi(s);
    if (!pL(o))
      throw o;
    console.info("[wallet:xverse-preflight]", {
      stage: "NETWORK_MISMATCH_RECOVERY",
      method: t,
      message: o.message
    });
    let i = null;
    try {
      i = await gL(e);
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
        { code: i ? N2 : void 0 }
      );
    console.info("[wallet:xverse-preflight]", { stage: "RECOVERY_RETRY", method: t, address: i });
    try {
      return ec(await e.request(t, n));
    } catch (c) {
      throw Qi(c);
    }
  }
};
let Hy = 3e4;
const yL = (e, t) => {
  let n;
  const r = new Promise((s, o) => {
    n = setTimeout(() => {
      o(
        Object.assign(
          new Error(`Xverse did not answer ${t} within ${Hy / 1e3}s.`),
          { code: "XVERSE_ACCOUNT_READ_TIMEOUT" }
        )
      );
    }, Hy);
  });
  return Promise.race([e, r]).finally(() => {
    n && clearTimeout(n);
  });
}, M2 = async (e, t, n) => {
  const r = (a, u) => {
    if (t && a !== t)
      throw Object.assign(
        new Error(
          `Xverse active account ${a} (via ${u}) does not match the connected address ${t}. Disconnect and reconnect the wallet, or switch back to the connected account.`
        ),
        { code: N2 }
      );
    return a;
  }, s = hL();
  if (s)
    return ii(n, "account-cached"), console.info("[wallet:xverse-preflight]", { stage: "CACHED_SESSION", address: s }), r(s, "cached-session");
  let o = null;
  ii(n, "account-read");
  try {
    const a = ec(
      await yL(e.request("wallet_getAccount"), "wallet_getAccount")
    );
    o = zc(a), console.info("[wallet:xverse-preflight]", {
      stage: o ? "READ_OK" : "READ_EMPTY",
      method: "wallet_getAccount",
      address: o
    });
  } catch (a) {
    if (Dp(a))
      throw Qi(a);
    ii(n, "account-read-failed"), console.info("[wallet:xverse-preflight]", {
      stage: "READ_FAILED",
      method: "wallet_getAccount",
      message: a instanceof Error ? a.message : String(a)
    });
  }
  if (o)
    return Sh(o), r(o, "wallet_getAccount");
  let i;
  ii(n, "account-reconnect");
  try {
    i = ec(await e.request("wallet_connect"));
  } catch (a) {
    throw console.info("[wallet:xverse-preflight]", {
      stage: "WALLET_CONNECT_FAILED",
      message: a instanceof Error ? a.message : String(a)
    }), Qi(a);
  }
  const c = zc(i);
  if (console.info("[wallet:xverse-preflight]", { stage: "WALLET_CONNECT_OK", address: c }), !c)
    throw Object.assign(new Error("Xverse did not return a Stacks account from wallet_connect."), {
      code: "WALLET_ACCOUNT_UNAVAILABLE"
    });
  return Sh(c), r(c, "wallet_connect");
}, mL = async (e, t) => {
  if (!Ha(e)) {
    ii(t.onProgress, "signing-request");
    const a = await bh(
      e,
      "stx_callContract",
      T2(t)
    );
    return Bc(a);
  }
  const n = Fp();
  if (!n)
    throw Object.assign(new Error("Xverse modern request provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  let r = "account-preflight", s;
  const o = async () => {
    var p;
    s = await M2(n, t.stxAddress, t.onProgress), r = "stx_callContract", ii(t.onProgress, "signing-request");
    const a = uL(t);
    console.info("[wallet:contract-call]", {
      stage: "XVERSE_SIGNING_REQUEST",
      providerId: as(),
      contract: a.contract,
      functionName: a.functionName,
      functionArgCount: a.functionArgs.length,
      postConditionMode: a.postConditionMode,
      postConditionCount: ((p = a.postConditions) == null ? void 0 : p.length) ?? 0,
      expectedAddress: t.stxAddress,
      activeAddress: s
    });
    const u = await B2(
      n,
      "stx_callContract",
      a,
      t.stxAddress ?? s
    );
    return Bc(u);
  };
  let i;
  const c = new Promise((a, u) => {
    i = setTimeout(() => {
      u(
        Object.assign(
          new Error(
            `Xverse did not answer the ${r} request within ${Math.round(
              Py / 1e3
            )}s (provider=${as() ?? "unknown"}, expected=${t.stxAddress ?? "none"}, active=${s ?? "unknown"}, call=${t.contractAddress}.${t.contractName}::${t.functionName}). If Xverse showed an error toast, note its exact text; if you approved a transaction, it may still broadcast.`
          ),
          { code: "XVERSE_SIGNING_TIMEOUT", stage: r }
        )
      );
    }, Py);
  });
  try {
    return await Promise.race([o(), c]);
  } finally {
    i && clearTimeout(i);
  }
}, wL = async (e, t) => {
  if (!Ha(e)) {
    const o = await bh(
      e,
      "stx_transferStx",
      _y(t)
    );
    return Bc(o);
  }
  const n = jp();
  if (typeof (n == null ? void 0 : n.request) == "function") {
    const o = await bh(
      n,
      "stx_transferStx",
      _y(t)
    );
    return Bc(o);
  }
  const r = Fp();
  if (!r)
    throw Object.assign(new Error("Xverse payment provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  await M2(r, t.stxAddress);
  const s = await B2(
    r,
    "stx_transferStx",
    {
      recipient: t.recipient,
      amount: go(t.amount) ?? "0",
      ...t.memo ? { memo: t.memo } : {},
      ...t.fee !== void 0 ? { fee: go(t.fee) } : {}
    },
    t.stxAddress
  );
  return Bc(s);
}, bL = () => as(), Rp = () => {
  var r, s;
  if (typeof window > "u")
    return;
  const e = as(), t = e ? QI(e) : void 0;
  if (t)
    return t;
  const n = ca() ?? window;
  return n.LeatherProvider ?? ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) ?? ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) ?? n.StacksProvider ?? n.BlockstackProvider;
}, SL = (e, t) => {
  const n = Rp(), r = cL(e);
  return ii(e.onProgress, "provider-selected"), !n || typeof n.request != "function" ? (ii(e.onProgress, "legacy-request"), uy(r, t)) : void mL(n, e).then((s) => {
    var o;
    (o = e.onFinish) == null || o.call(e, s);
  }).catch((s) => {
    var o, i;
    if (wh(s) && !Ha(n)) {
      uy(r, n);
      return;
    }
    if (console.error("[wallet] contract call request failed", s), Dp(s)) {
      (o = e.onCancel) == null || o.call(e);
      return;
    }
    if (e.onError) {
      e.onError(s);
      return;
    }
    (i = e.onCancel) == null || i.call(e);
  });
}, Uy = (e, t) => {
  const n = Rp(), r = lL({
    ...e,
    onFinish: (s) => {
      var o;
      (o = e.onFinish) == null || o.call(e, aL(s));
    }
  });
  if (!n || typeof n.request != "function")
    return Nl(r, t);
  if (Ha(n) && !jp()) {
    const s = My();
    if (s)
      return console.info("[wallet:stx-transfer]", {
        stage: "PROVIDER_ROUTE",
        providerId: as(),
        route: "legacy-transaction-request"
      }), Nl(r, s);
  }
  return void wL(n, e).then((s) => {
    var o;
    (o = e.onFinish) == null || o.call(e, s);
  }).catch((s) => {
    var o, i;
    if (wh(s) && Ha(n)) {
      const c = My();
      if (c) {
        console.info("[wallet:stx-transfer]", {
          stage: "PROVIDER_ROUTE_RECOVERY",
          providerId: as(),
          route: "legacy-transaction-request"
        }), Nl(r, c);
        return;
      }
    }
    if (wh(s) && !Ha(n)) {
      Nl(r, n);
      return;
    }
    if (console.error("[wallet] STX transfer request failed", s), Dp(s)) {
      (o = e.onCancel) == null || o.call(e);
      return;
    }
    if (e.onError) {
      e.onError(s);
      return;
    }
    (i = e.onCancel) == null || i.call(e);
  });
}, xL = () => ({ name: "Xtrata", icon: `${typeof location < "u" && location.origin && location.origin !== "null" ? location.origin : "https://xtrata.xyz"}/favicons/xtrata-apple-touch-icon.png` }), Oy = (e) => b2(e).replace(/^0x/, ""), Dy = "This wallet cannot sign messages. Try Xverse or Leather.", Fy = (e) => typeof (e == null ? void 0 : e.request) == "function", jy = (e) => typeof (e == null ? void 0 : e.structuredDataSignatureRequest) == "function", vL = (e) => {
  const t = e && typeof e == "object" ? e.code : void 0, n = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t === -32601 || n.includes("method not found") || n.includes("not supported") || n.includes("unsupported") || n.includes("not implemented") || n.includes("not available");
}, kL = (e) => {
  const t = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return /legacy (method|api|bridge)/.test(t) || t.includes("no longer supported") || t.includes("request() rpc") || t.includes("upgrade to the");
};
async function AL(e, t) {
  const n = await e.request("stx_signStructuredMessage", {
    message: Oy(t.message),
    domain: Oy(t.domain)
  });
  if (n != null && n.error)
    throw Object.assign(new Error(n.error.message || "The wallet rejected the signing request."), {
      code: n.error.code
    });
  const r = (n == null ? void 0 : n.result) ?? n;
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function EL(e, t) {
  const n = await a8({
    domain: t.domain,
    message: t.message,
    network: ed(t.network),
    stxAddress: t.stxAddress,
    appDetails: t.appDetails ?? xL()
  }), r = await e.structuredDataSignatureRequest(n);
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function Pl(e) {
  var s, o;
  const t = bL() || "", n = /xverse/i.test(t);
  let r = Rp();
  if (n && !jy(r)) {
    const i = window;
    r = ((s = i.XverseProviders) == null ? void 0 : s.StacksProvider) ?? ((o = i.xverseProviders) == null ? void 0 : o.StacksProvider);
  }
  if (jy(r))
    try {
      return await EL(r, e);
    } catch (i) {
      if (n || !Fy(r) || !kL(i)) throw i;
    }
  if (!n && Fy(r))
    try {
      return await AL(r, e);
    } catch (i) {
      throw vL(i) ? new Error(Dy) : i;
    }
  throw new Error(Dy);
}
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function $L(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function cd(e, ...t) {
  if (!$L(e))
    throw new Error("Uint8Array expected");
  if (t.length > 0 && !t.includes(e.length))
    throw new Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function Ry(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function IL(e, t) {
  cd(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error("digestInto() expects output buffer of length at least " + n);
}
function xh(...e) {
  for (let t = 0; t < e.length; t++)
    e[t].fill(0);
}
function Vd(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function Bo(e, t) {
  return e << 32 - t | e >>> t;
}
const LL = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", CL = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function zp(e) {
  if (cd(e), LL)
    return e.toHex();
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += CL[e[n]];
  return t;
}
function TL(e) {
  if (typeof e != "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(e));
}
function _2(e) {
  return typeof e == "string" && (e = TL(e)), cd(e), e;
}
class NL {
}
function BL(e) {
  const t = (r) => e().update(_2(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function ML(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, u = r ? 0 : 4;
  e.setUint32(t + a, i, r), e.setUint32(t + u, c, r);
}
function _L(e, t, n) {
  return e & t ^ ~e & n;
}
function PL(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
class HL extends NL {
  constructor(t, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(t), this.view = Vd(this.buffer);
  }
  update(t) {
    Ry(this), t = _2(t), cd(t);
    const { view: n, buffer: r, blockLen: s } = this, o = t.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = Vd(t);
        for (; s <= o - i; i += s)
          this.process(a, i);
        continue;
      }
      r.set(t.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Ry(this), IL(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, xh(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let d = i; d < s; d++)
      n[d] = 0;
    ML(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = Vd(t), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const u = a / 4, p = this.get();
    if (u > p.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let d = 0; d < u; d++)
      c.setUint32(4 * d, p[d], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: c } = this;
    return t.destroyed = i, t.finished = o, t.length = s, t.pos = c, s % n && t.buffer.set(r), t;
  }
  clone() {
    return this._cloneInto();
  }
}
const Ws = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), UL = /* @__PURE__ */ Uint32Array.from([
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
]), Js = /* @__PURE__ */ new Uint32Array(64);
class OL extends HL {
  constructor(t = 32) {
    super(64, t, 8, !1), this.A = Ws[0] | 0, this.B = Ws[1] | 0, this.C = Ws[2] | 0, this.D = Ws[3] | 0, this.E = Ws[4] | 0, this.F = Ws[5] | 0, this.G = Ws[6] | 0, this.H = Ws[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: c, H: a } = this;
    return [t, n, r, s, o, i, c, a];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, a) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = c | 0, this.H = a | 0;
  }
  process(t, n) {
    for (let d = 0; d < 16; d++, n += 4)
      Js[d] = t.getUint32(n, !1);
    for (let d = 16; d < 64; d++) {
      const g = Js[d - 15], b = Js[d - 2], v = Bo(g, 7) ^ Bo(g, 18) ^ g >>> 3, y = Bo(b, 17) ^ Bo(b, 19) ^ b >>> 10;
      Js[d] = y + Js[d - 7] + v + Js[d - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: u, H: p } = this;
    for (let d = 0; d < 64; d++) {
      const g = Bo(c, 6) ^ Bo(c, 11) ^ Bo(c, 25), b = p + g + _L(c, a, u) + UL[d] + Js[d] | 0, y = (Bo(r, 2) ^ Bo(r, 13) ^ Bo(r, 22)) + PL(r, s, o) | 0;
      p = u, u = a, a = c, c = i + b | 0, i = o, o = s, s = r, r = b + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, u = u + this.G | 0, p = p + this.H | 0, this.set(r, s, o, i, c, a, u, p);
  }
  roundClean() {
    xh(Js);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), xh(this.buffer);
  }
}
const DL = /* @__PURE__ */ BL(() => new OL()), Vp = DL, FL = "xtrata.xyz/radio/listening-wallet", jL = "Link a temporary listening wallet for pay-per-play; no spending permission", Dn = (e) => typeof e == "string" && /^SP[0-9A-HJKMNP-TV-Z]{20,41}$/.test(e) && Pa(e), RL = (e) => ({
  domain: gr({ name: Ht(FL), version: Ht("1"), "chain-id": Fn(1) }),
  message: gr({
    purpose: Ht(jL),
    main: Ht(e.main),
    listening: Ht(e.listening),
    issued: Fn(e.issued)
  })
}), zy = 1000000n, rs = 1000000n, $u = 50n, Ln = 3000n, oo = 300n, bc = 3000n, zL = 50000n, VL = 300n, GL = 200n, ld = 15000n, Xn = (e) => e + $u;
function eo(e) {
  const t = e < 0n ? "-" : "", n = e < 0n ? -e : e;
  return `${t}${n / zy}.${(n % zy).toString().padStart(6, "0")}`;
}
function Gd(e, t = oo) {
  return e <= Ln ? 0 : Number((e - Ln) / Xn(t));
}
function Xd(e, t = 0n) {
  const n = rs - e - t;
  return n > 0n ? n : 0n;
}
function XL(e, t = oo) {
  return e > rs ? "over" : e < Ln + Xn(t) ? "empty" : e < zL ? "low" : "ok";
}
const P2 = 10000n, Gp = 1000000n, Iu = 3000n, qL = (e, t) => `${e}#gift=${t}`, YL = 100, Sc = (e, t = oo) => e <= Ln ? 0 : Number((e - Ln) / Xn(t)), Vy = (e) => typeof e == "string" && /^[A-Za-z0-9_-]{22}$/.test(e), Xp = "xtrata.xyz/radio/gifts", Gy = 40, KL = "Create an Xtrata radio gift player", tu = (e) => typeof e == "string" && /^[0-9a-f]{16}$/.test(e), WL = /^[^\u0000-\u001f\u007f<>]+$/u;
function Xy(e, t, n) {
  return typeof e != "string" ? !1 : e.length ? e.length <= t && e === e.trim() && WL.test(e) : !n;
}
function H2(e) {
  if (!e || typeof e != "object") throw new Error("A player needs a definition.");
  if (!Xy(e.title, 60, !0)) throw new Error("Title: 1 to 60 plain characters.");
  if (!Xy(e.subtitle ?? "", 80, !1)) throw new Error("Subtitle: up to 80 plain characters.");
  if (!Array.isArray(e.tracks) || e.tracks.length < 1 || e.tracks.length > Gy) throw new Error(`A player holds 1 to ${Gy} songs.`);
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
const U2 = (e) => {
  const t = [...new Set(e.explicit ?? [])].sort((n, r) => n - r);
  return zp(Vp(new TextEncoder().encode(JSON.stringify({ title: e.title, subtitle: e.subtitle ?? "", tracks: e.tracks, cover: e.cover ?? null, ...t.length ? { explicit: t } : {} }))));
}, JL = (e) => ({
  domain: gr({ name: Ht(Xp), version: Ht("1"), "chain-id": Fn(1) }),
  message: gr({
    purpose: Ht(KL),
    admin: Ht(e.admin),
    player: Ht(e.hash),
    issued: Fn(e.issued)
  })
}), Br = (e) => e.tracks.filter((t) => !t.hidden), ZL = (e) => e.tracks.find((t) => t.hidden) ?? null, qd = [300, 500, 1e3], O2 = "xtrata.xyz/music/release", QL = "Release music on Xtrata Music; no spending permission", eC = (e) => ({
  domain: gr({ name: Ht(O2), version: Ht("1"), "chain-id": Fn(1) }),
  message: gr({ purpose: Ht(QL), artist: Ht(e.artist), release: Ht(e.hash), issued: Fn(e.issued) })
}), tC = "Set the price of my release on Xtrata Music; no spending permission", D2 = 100000n, F2 = 1000000000n, nC = (e) => e === 0n || e >= D2 && e <= F2, rC = (e) => ({
  domain: gr({ name: Ht(O2), version: Ht("1"), "chain-id": Fn(1) }),
  message: gr({ purpose: Ht(tC), artist: Ht(e.artist), release: Ht(e.release), price: Fn(BigInt(e.price)), issued: Fn(e.issued) })
});
function oC(e) {
  const t = (n, r, s) => gr({ to: Q1(n), ustx: Fn(BigInt(r)), memo: Bp(new TextEncoder().encode(s)) });
  return [s2([t(e.artist, e.artistAmount, e.memo), t(e.playsTo, e.plays, e.playsMemo)])];
}
const io = (e) => {
  const t = BigInt(e), n = t / 1000000n, r = (t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return r ? `${n}.${r}` : `${n}`;
}, sC = (e) => {
  const t = /^\s*(\d{1,6})(?:\.(\d{1,6}))?\s*$/.exec(e);
  return t ? BigInt(t[1]) * 1000000n + BigInt((t[2] ?? "").padEnd(6, "0") || "0") : null;
}, iC = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X", aC = "b81f1a0e1de406102e739f78d200041a270f498edab1bb3320aec54f33cbbbe1", cC = ["xtrata-v1-1-1", "xtrata-v2-1-0", "xtrata-v3-2-3"];
function lC(e) {
  var n, r, s, o;
  const t = (e == null ? void 0 : e.success) === !0 ? (n = e.value) == null ? void 0 : n.value : null;
  return !t || ((r = t.version) == null ? void 0 : r.value) !== "1" || ((s = t["holder-payment"]) == null ? void 0 : s.value) !== "50" || ((o = t["receipt-bytes"]) == null ? void 0 : o.value) !== "16" || cC.some((i, c) => {
    var a;
    return ((a = t["core-" + (c + 1)]) == null ? void 0 : a.value) !== iC + "." + i;
  }) ? ["Deployed paid-play configuration does not match the release."] : [];
}
const j2 = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-plays-v1-0", Yd = 3, uC = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-likes-v1-0", dC = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-music-awards-v1-0", qy = 1, [vh, R2] = j2.split("."), Zr = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
function kh(e) {
  if (!/^(?:[a-f0-9]{2})+$/i.test(e)) throw Error("Invalid encoded data.");
  return Uint8Array.from(e.match(/../g), (t) => parseInt(t, 16));
}
async function fC(e) {
  return Zr(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(e))));
}
async function ui(e, t = {}) {
  const n = await fetch("/hiro/mainnet" + e, { ...t, cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (!n.ok) throw Error(`Blockchain service HTTP ${n.status}; no automatic retry payment was made.`);
  return n.json();
}
async function z2(e, t = []) {
  const n = await ui(`/v2/contracts/call-read/${vh}/${R2}/${e}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sender: vh, arguments: t.map((r) => "0x" + Zr(In(r))) }) });
  if (!n.okay || !n.result) throw Error("Contract read unavailable.");
  return Nr(ro(n.result));
}
async function hC() {
  const e = await ui(`/v2/contracts/source/${vh}/${R2}?proof=0`);
  if (typeof e.source != "string" || await fC(e.source) !== aC) throw Error("Deployed source does not match the tested helper.");
  if (lC(await z2("get-config")).length) throw Error("Paid-play contract configuration mismatch.");
}
function V2(e) {
  return e.startsWith("SP") && Pa(e) && !e.includes(".");
}
async function pC(e) {
  var r;
  if (!V2(e)) throw Error("Invalid mainnet wallet address.");
  const t = await ui(`/v2/accounts/${e}?proof=0`);
  if (!/^0x[0-9a-f]+$/i.test(t.balance) || !Number.isSafeInteger(t.nonce) || t.nonce < 0) throw Error("Malformed account data.");
  const n = await ui(`/extended/v1/address/${e}/nonces`);
  if (!Number.isSafeInteger(n.possible_next_nonce) || n.possible_next_nonce !== t.nonce || (r = n.detected_missing_nonces) != null && r.length || n.last_mempool_tx_nonce !== null && n.last_mempool_tx_nonce !== void 0 && n.last_mempool_tx_nonce >= t.nonce) throw Error("This wallet has an unresolved transaction or nonce gap. Reconcile first.");
  return { balance: BigInt(t.balance), nonce: BigInt(t.nonce) };
}
async function gC(e) {
  const t = await ui(`/v2/accounts/${e}?proof=0`);
  return BigInt(t.balance);
}
async function yC(e, t) {
  var s, o;
  const n = await z2("get-owner", [Nc(e), Nc(t)]), r = (n == null ? void 0 : n.success) === !0 ? (o = (s = n.value) == null ? void 0 : s.value) == null ? void 0 : o.value : null;
  if (typeof r != "string" || !V2(r)) throw Error("Master missing or held by an unsupported escrow contract.");
  return r;
}
async function mC(e, t) {
  let n;
  try {
    n = await fetch("/hiro/mainnet/v2/transactions", { method: "POST", headers: { "content-type": "application/octet-stream" }, body: kh(e), signal: AbortSignal.timeout(15e3) });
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
async function wC(e) {
  if (!/^(0x)?[0-9a-f]{64}$/i.test(e)) throw Error("Invalid transaction ID.");
  const t = await fetch(`/hiro/mainnet/extended/v1/tx/${e}?unanchored=false`, { cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (t.status === 404) return null;
  if (!t.ok) throw Error("Transaction lookup unavailable.");
  return t.json();
}
function bC(e) {
  if (!e.raw || e.raw.length > 16384 || !e.txid) throw Error("Missing or oversized signed transaction.");
  const t = ei(kh(e.raw)), n = t.auth, r = t.payload, s = n.spendingCondition;
  if (t.version !== 0 || t.chainId !== 1 || n.authType !== 4 || s.hashMode !== 0 || si(Na(oi.MainnetSingleSig, s.signer)) !== e.address || s.fee !== BigInt(e.fee) || s.nonce !== BigInt(e.nonce) || t.txid() !== e.txid.replace(/^0x/, "")) throw Error("Saved transaction does not match its approved terms.");
  if (t.verifyOrigin(), e.kind === "play") {
    const o = t.postConditions.values[0];
    if (r.payloadType !== 2 || si(r.contractAddress) + "." + r.contractName.content !== j2 || r.functionName.content !== "play" || r.functionArgs.length !== 3 || Zr(In(r.functionArgs[0])) !== Zr(In(Nc(e.core))) || Zr(In(r.functionArgs[1])) !== Zr(In(Nc(e.song))) || Zr(In(r.functionArgs[2])) !== Zr(In(GI(kh(e.id)))) || e.amount !== "50" || t.postConditionMode !== pi.Deny || t.postConditions.values.length !== 1 || o.conditionType !== 0 || o.amount !== 50n || o.conditionCode !== Wa.Equal || o.principal.prefix !== 2 || si(o.principal.address) !== e.address) throw Error("Saved play protection or master does not match.");
  } else if (e.kind === "like") {
    if (r.payloadType !== 2 || si(r.contractAddress) + "." + r.contractName.content !== uC || r.functionName.content !== "set-liked" || r.functionArgs.length !== 2 || Zr(In(r.functionArgs[0])) !== Zr(In(Nc(e.song))) || typeof e.liked != "boolean" || Zr(In(r.functionArgs[1])) !== Zr(In(VI(e.liked))) || e.amount !== "0" || t.postConditionMode !== pi.Deny || t.postConditions.values.length !== 0) throw Error("Saved like does not match.");
  } else if (r.payloadType !== 0 || Nr(r.recipient).value !== e.recipient || r.amount !== BigInt(e.amount)) throw Error("Saved withdrawal does not match.");
}
const G2 = 100000n, SC = (e, t) => e.blockHeight - t.blockHeight || e.txIndex - t.txIndex;
function xC(e, t) {
  const n = e.filter((s) => !s || typeof s.sender != "string" || s.sender === t || !Dn(s.sender) || !/^\d+$/.test(s.amount) ? !1 : BigInt(s.amount) >= G2).sort(SC);
  if (!n.length) return { ok: !0, funder: null, distinct: 0 };
  const r = n[0];
  return { ok: !0, funder: r.sender, txId: r.txId, amount: r.amount, distinct: new Set(n.map((s) => s.sender)).size };
}
const Hl = 50;
function Lu(e) {
  const t = e;
  if (!t || typeof t.total != "number" || !Number.isSafeInteger(t.total) || t.total < 0 || !Array.isArray(t.results)) return null;
  const n = [];
  for (const r of t.results) {
    if (typeof (r == null ? void 0 : r.sender) != "string" || typeof r.amount != "string" || typeof r.tx_id != "string") return null;
    const s = Number(r.block_height), o = Number(r.tx_index ?? 0);
    if (!Number.isSafeInteger(s) || !Number.isSafeInteger(o)) return null;
    n.push({ sender: r.sender, amount: r.amount, txId: r.tx_id, blockHeight: s, txIndex: o, ...typeof r.transfer_type == "string" ? { transferType: r.transfer_type } : {} });
  }
  return { total: t.total, transfers: n };
}
async function vC(e, t, n = 4) {
  if (!Dn(e)) return { ok: !1 };
  try {
    const r = (i) => `/extended/v1/address/${e}/stx_inbound?limit=${Hl}&offset=${i}`, s = Lu(await t(r(0)));
    if (!s || s.total > 0 && !s.transfers.length) return { ok: !1 };
    if (s.total === 0) return { ok: !0, funder: null, distinct: 0 };
    let o = Math.max(0, s.total - Hl);
    for (let i = 0; i < n; i++) {
      const c = o === 0 && s.total <= Hl ? s : Lu(await t(r(o)));
      if (!c || !c.transfers.length) return { ok: !1 };
      const a = xC(c.transfers, e);
      if (a.ok && a.funder) return o > 0 ? { ...a, distinct: Math.max(a.distinct, 2) } : a;
      if (o === 0) return a;
      o = Math.max(0, o - Hl);
    }
    return { ok: !1 };
  } catch {
    return { ok: !1 };
  }
}
const Zo = 50, kC = 6, AC = 20, Yy = (e, t) => e.blockHeight - t.blockHeight || e.txIndex - t.txIndex;
function Ky(e, t) {
  const n = e;
  if (!n || typeof n.total != "number" || !Number.isSafeInteger(n.total) || n.total < 0 || !Array.isArray(n.results)) return null;
  const r = [], s = [];
  for (const o of n.results) {
    const i = o && typeof o == "object" && o.tx && typeof o.tx == "object" ? o.tx : o;
    if (!i || typeof i.tx_id != "string" || typeof i.tx_type != "string") return null;
    if (s.push(i.tx_id), i.tx_type !== "token_transfer" || i.sender_address !== t || i.tx_status !== "success") continue;
    const c = i.token_transfer;
    if (!c || typeof c.recipient_address != "string" || typeof c.amount != "string" || !/^\d+$/.test(c.amount)) return null;
    const a = Number(i.block_height), u = Number(i.tx_index ?? 0);
    if (!Number.isSafeInteger(a) || !Number.isSafeInteger(u)) return null;
    r.push({ recipient: c.recipient_address, amount: BigInt(c.amount), txId: i.tx_id, blockHeight: a, txIndex: u });
  }
  return { total: n.total, sent: r, rows: s };
}
async function EC(e, t, n) {
  if (!Dn(e)) return { ok: !1 };
  try {
    const r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set(), o = (a) => {
      s.add(`${a.txId}:${a.txIndex}:${a.transferType ?? ""}`), r.set(`${a.txId}:${a.txIndex}:${a.sender}:${a.amount}`, a);
    }, i = Lu(await t(`/extended/v1/address/${e}/stx_inbound?limit=${Zo}&offset=0`));
    if (!i || i.total > kC * Zo) return { ok: !1 };
    i.transfers.forEach(o);
    for (let a = Zo; a < i.total; a += Zo) {
      const u = Lu(await t(`/extended/v1/address/${e}/stx_inbound?limit=${Zo}&offset=${a}`));
      if (!u || !u.transfers.length) return { ok: !1 };
      u.transfers.forEach(o);
    }
    if (s.size !== i.total) return { ok: !1 };
    const c = /* @__PURE__ */ new Map();
    if (n) {
      const a = (d) => `/extended/v1/address/${e}/transactions?limit=${Zo}&offset=${d}`, u = Ky(await t(a(0)), e);
      if (!u || u.total > AC * Zo) return { ok: !1 };
      const p = new Set(u.rows);
      for (const d of u.sent) c.set(d.txId, d);
      for (let d = Zo; d < u.total; d += Zo) {
        const g = Ky(await t(a(d)), e);
        if (!g || !g.rows.length) return { ok: !1 };
        for (const b of g.rows) p.add(b);
        for (const b of g.sent) c.set(b.txId, b);
      }
      if (p.size !== u.total) return { ok: !1 };
    }
    return { ok: !0, inbound: [...r.values()], outgoing: [...c.values()] };
  } catch {
    return { ok: !1 };
  }
}
function $C(e) {
  const { self: t, balance: n, gift: r } = e;
  if (typeof n != "bigint" || n < 0n) return { ok: !1, reason: "balance" };
  const s = [...e.inbound].filter((d) => d && typeof d.sender == "string" && d.sender !== t && /^\d+$/.test(d.amount) && BigInt(d.amount) > 0n).sort(Yy).map((d, g) => {
    const b = BigInt(d.amount);
    return r && d.sender === r.sender ? { sender: d.sender, left: b, kind: "gift", to: r.payer, at: g } : Dn(d.sender) && b >= G2 ? { sender: d.sender, left: b, kind: "deposit", to: d.sender, at: g } : { sender: d.sender, left: b, kind: "dust", to: null, at: g };
  }), o = s.reduce((d, g) => d + g.left, 0n), i = [...e.outgoing].filter((d) => d && d.recipient !== t && Dn(d.recipient) && d.amount > 0n).sort(Yy), c = i.reduce((d, g) => d + g.amount, 0n), a = o - n - c;
  if (a < 0n) return { ok: !1, reason: "balance is higher than the deposits and returns account for" };
  const u = (d, g) => {
    let b = g;
    for (const v of d) {
      if (b <= 0n) break;
      const y = v.left < b ? v.left : b;
      v.left -= y, b -= y;
    }
    return b;
  };
  for (const d of i) {
    const g = u(s.filter((b) => b.to === d.recipient || !!e.chosen && d.recipient === e.chosen && b.kind === "deposit"), d.amount);
    g > 0n && u(s, g);
  }
  if (u(s, a) > 0n) return { ok: !1, reason: "more has left the wallet than was deposited" };
  if (s.reduce((d, g) => d + g.left, 0n) !== n) return { ok: !1, reason: "the ledger does not add up to the balance" };
  const p = /* @__PURE__ */ new Map();
  for (const d of s) {
    if (d.left <= 0n) continue;
    const g = `${d.kind}:${d.to ?? ""}`, b = p.get(g);
    b ? (b.amount += d.left, b.newest = Math.max(b.newest, d.at)) : p.set(g, { to: d.to, kind: d.kind, amount: d.left, newest: d.at });
  }
  return {
    ok: !0,
    parts: [...p.values()].sort((d, g) => d.newest - g.newest),
    hasTopUp: s.some((d) => d.kind === "deposit")
  };
}
function IC(e, t) {
  const n = e.filter((u) => u.kind === "deposit").sort((u, p) => u.newest - p.newest), r = e.find((u) => u.kind === "gift"), s = e.filter((u) => u.kind === "dust"), o = ((r == null ? void 0 : r.amount) ?? 0n) + s.reduce((u, p) => u + p.amount, 0n), i = [], c = [], a = o > t;
  return n.forEach((u, p) => {
    if (u.amount <= t) {
      c.push(u);
      return;
    }
    const d = p === n.length - 1 && !a;
    i.push({ to: u.to, kind: "deposit", mode: d ? "all" : "amount", send: u.amount - t });
  }), a ? i.push({ to: (r == null ? void 0 : r.to) ?? null, kind: r ? "gift" : "rest", mode: "all", send: o - t }) : (r && c.push(r), c.push(...s)), { steps: i, tooSmall: c };
}
function Wy(e) {
  const t = e.filter((n) => n.kind === "deposit" && n.to).sort((n, r) => r.newest - n.newest)[0];
  return (t == null ? void 0 : t.to) ?? null;
}
const ba = 1500n, Jy = 3000n, Zy = 6000n, nu = [100, 250, 500], LC = (e, t) => BigInt(e) * Xn(t), Sa = ["prepared", "signed", "unknown", "pending"], CC = 30 * 6e4, Cu = 6e4, xa = (e) => {
  const t = e;
  return (t == null ? void 0 : t.feeRejected) === !0 || /\(400\)/.test((t == null ? void 0 : t.message) ?? "");
}, TC = 3e3, Tu = "Your album keeps playing. Likes need a little STX in your main listener wallet, which is empty right now: top it up and your likes carry on.", Kd = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (e) => e.toString(16).padStart(2, "0")).join("");
function NC(e) {
  let t = null, n = -1 / 0, r, s = null, o = null, i, c = -1 / 0, a = null, u = null, p = !1, d = !1, g = !1, b = null, v = !1, y = "", $ = "", U = 0, R, A = null, M, H = [], Q, ie = -1 / 0;
  const ee = /* @__PURE__ */ new Set();
  let q = null, S = !1, T = 0, F = null, L = null, V = !1, J = null, Te = !1, Me = null, Re = !1, N = !1, _ = !1, se = !1, $e = !1, Se = 0, Le = null, Ae = Promise.resolve();
  const Ee = () => BigInt((t == null ? void 0 : t.limits.playFee) ?? oo.toString()), ye = (x) => !!o && !(o.features ?? []).includes(x), le = (x, B) => `xtrata.ppp.v1.${x}:${B}`, Ze = "xtrata.ppp.v1.as-main", z = () => {
    if (e.main()) return;
    const x = e.store.get(Ze);
    return x && Dn(x) ? x : void 0;
  }, k = () => e.main() ?? z(), O = (x = o == null ? void 0 : o.address) => {
    if (!x) return [];
    try {
      const B = JSON.parse(e.store.get(le("entries", x)) || "[]");
      return Array.isArray(B) ? B : [];
    } catch {
      return [];
    }
  }, D = (x) => {
    const B = [x, ...O(x.address).filter((m) => !(m.txid === x.txid && m.kind === x.kind))].slice(0, 200);
    e.store.set(le("entries", x.address), JSON.stringify(B));
  }, Z = (x = o == null ? void 0 : o.address) => !!x && e.store.get(le("on", x)) !== "0", oe = (x) => {
    o != null && o.address && e.store.set(le("on", o.address), x ? "1" : "0");
  }, me = () => O().filter((x) => Sa.includes(x.status)), Ne = () => yt() ? [...me(), ...O(lt()).filter((x) => Sa.includes(x.status))] : me(), de = () => te(o == null ? void 0 : o.address), te = (x) => {
    if (!x) return null;
    try {
      return JSON.parse(e.store.get(le("deposit", x)) || "null");
    } catch {
      return null;
    }
  }, je = (x, B = o == null ? void 0 : o.address) => {
    B && e.store.set(le("deposit", B), JSON.stringify(x));
  };
  let et = null;
  const Rt = (x = Cu) => {
    const B = e.now();
    et = { since: et && B < et.until ? et.since : B, until: Math.max((et == null ? void 0 : et.until) ?? 0, B + x) };
  }, it = () => !!et && e.now() < et.until && (i === void 0 || i < Ln + Xn(Ee())), wt = () => !!de() || it(), lt = () => ye("rootLike") ? o == null ? void 0 : o.address : (o == null ? void 0 : o.root) ?? (o == null ? void 0 : o.address), yt = () => !!(o != null && o.address) && lt() !== o.address, ft = () => yt() ? a && a.for === lt() ? a.value : void 0 : i, Wt = () => ye("likeFee") ? GL : VL, sn = (x) => x !== void 0 && x < Ln + Wt(), Kn = () => me().filter((x) => e.now() - x.created > CC && ee.has(x.txid)), Qe = () => (t == null ? void 0 : t.passkeyOnly) === !0 && (!k() || r === k() && !t.allowed), C = () => Qe() && !(o != null && o.linked), P = () => {
    const x = k();
    return !C() && !!x && !!(o != null && o.linked) && o.linked !== x;
  }, ne = (x) => le("return-to", x), ae = (x = o == null ? void 0 : o.address) => {
    if (!x) return;
    const B = e.store.get(ne(x));
    return B && Dn(B) && B !== x ? B : void 0;
  }, be = (x = o == null ? void 0 : o.address) => q && q.for === x ? q.res : null;
  function Ve() {
    if (!(o != null && o.address)) return;
    if (o.linked) return { to: o.linked, kind: "linked" };
    const x = ae();
    if (x) return { to: x, kind: "chosen" };
    const B = be();
    if (B != null && B.ok && B.funder) return { to: B.funder, kind: "funder" };
  }
  const Pe = (x) => le("gift", x);
  function at() {
    const x = o == null ? void 0 : o.address;
    if (!x) return null;
    if ((J == null ? void 0 : J.for) === x) return J.info;
    try {
      const B = JSON.parse(e.store.get(Pe(x)) || "null");
      return B && typeof B.returnTo == "string" && typeof B.treasury == "string" ? B : null;
    } catch {
      return null;
    }
  }
  const ut = () => (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : ((o == null ? void 0 : o.slot) ?? 0) === 0 ? o == null ? void 0 : o.address : void 0;
  let ce = null, Xt = null, nn = !1;
  const en = (x) => le("award-claim", x), E = (x) => le("award-send", x), K = (x) => {
    try {
      const B = JSON.parse(e.store.get(E(x)) || "null");
      return B && typeof B.txid == "string" && e.now() - B.at < 2 * 36e5 ? B : null;
    } catch {
      return null;
    }
  }, re = (x) => le("sent", x), W = (x) => {
    try {
      const B = JSON.parse(e.store.get(re(x)) || "{}");
      return Object.fromEntries(Object.entries(B && typeof B == "object" ? B : {}).filter(([m, I]) => /^\d+$/.test(m) && I && typeof I.txid == "string" && typeof I.to == "string" && e.now() - Number(I.at) < 24 * 36e5));
    } catch {
      return {};
    }
  }, fe = (x) => {
    try {
      const B = JSON.parse(e.store.get(en(x)) || "null");
      return B && typeof B.txid == "string" && e.now() - B.at < 2 * 36e5 ? B : null;
    } catch {
      return null;
    }
  };
  async function we(x = !1) {
    var ve;
    const B = ut();
    if (!B || !e.awardStatus || nn) return;
    const m = (ce == null ? void 0 : ce.for) === B ? ce : null, I = m == null ? void 0 : m.view.state, G = I === "not-a-player" && ((ve = at()) == null ? void 0 : ve.drop) === "players", X = m ? G ? 2e4 : I === "off" || I === "not-a-player" ? 30 * 6e4 : fe(B) || K(B) ? 2e4 : I === "claimed" ? 10 * 6e4 : 6e4 : 0;
    if (!(m && !x && e.now() - m.at < X)) {
      nn = !0;
      try {
        const he = await e.awardStatus(B);
        if (ce = { for: B, view: he, at: e.now() }, he.state === "claimed" && e.store.set(en(B), ""), he.state === "claimed" && he.holds === !1 && e.store.set(E(B), ""), he.state === "ready" && e.awardName && (Xt == null ? void 0 : Xt.for) !== B)
          try {
            Xt = { for: B, name: await e.awardName(B), at: e.now() };
          } catch {
            Xt = { for: B, name: void 0, at: e.now() };
          }
      } catch {
        ce = { for: B, view: m && m.view.state !== "off" && m.view.state !== "not-a-player" ? { ...m.view, state: "unavailable" } : { state: "unavailable" }, at: e.now() };
      } finally {
        nn = !1;
      }
    }
  }
  function Je() {
    const x = ut();
    if (!x || (ce == null ? void 0 : ce.for) !== x) return null;
    const B = ce.view;
    if (B.state === "off" || B.state === "not-a-player") return null;
    const m = B.state === "claimed" ? null : fe(x), I = B.state === "claimed" && B.holds !== !1 ? K(x) : null;
    return { ...B, ...(Xt == null ? void 0 : Xt.for) === x ? { name: Xt.name } : {}, ...m ? { claimTx: m.txid } : {}, ...I ? { sendTx: I.txid } : {} };
  }
  async function Ge() {
    var G;
    const x = o == null ? void 0 : o.address;
    if (!x || !e.giftInfo || !((G = t == null ? void 0 : t.gifts) != null && G.enabled) || Te) return;
    const B = (J == null ? void 0 : J.for) === x ? J : null, m = B ? B.ok ? B.info ? 30 * 6e4 : 10 * 6e4 : 6e4 : 0;
    if (B && e.now() - B.at < m) return;
    Te = !0;
    const I = at();
    try {
      const X = await e.giftInfo(x);
      J = { for: x, info: X, ok: !0, at: e.now() }, e.store.set(Pe(x), JSON.stringify(X));
    } catch {
      J = { for: x, info: I, ok: !1, at: e.now() };
    } finally {
      Te = !1;
    }
  }
  const st = (x) => x.reduce((B, m) => Sa.includes(m.status) ? B + BigInt(m.amount || "0") + BigInt(m.fee || "0") : B, 0n), rn = () => st(O());
  function Ke() {
    if (i === void 0) return 0;
    if (Tt()) {
      const B = ft() - st(O(lt())) - BigInt(mn.length) * Xn(Ee());
      return B > 0n ? Gd(B, Ee()) : 0;
    }
    const x = i - rn() - BigInt(mn.length) * Xn(Ee());
    return x > 0n ? Gd(x, Ee()) : 0;
  }
  function Tt() {
    if (!yt() || ye("rootPlay") || i === void 0 || i >= Ln + Xn(Ee())) return !1;
    const x = ft();
    return x !== void 0 && x - st(O(lt())) >= Ln + Xn(Ee());
  }
  const qt = "OUT OF PLAYS — ADD MORE TO KEEP LISTENING", Ut = "EMPTY — ADD STX TO PLAY";
  function Tn() {
    if (!(t != null && t.here)) return null;
    const x = (B, m) => ({ reason: B, text: m });
    switch (yr()) {
      case "connect":
      case "wrong-wallet":
        return x("connect", "CONNECT YOUR WALLET TO LISTEN");
      case "intro":
        return x("setup", "SET UP YOUR PLAYER TO LISTEN");
      case "loading":
        return x("checking", "CHECKING YOUR LISTENING WALLET");
      case "unsupported":
        return x("unavailable", "OPEN IN A BROWSER THAT SUPPORTS PASSKEYS");
      case "not-invited":
      case "off":
        return x("unavailable", "PAID RADIO IS UNAVAILABLE");
      case "locked":
        return x("locked", "UNLOCK TO LISTEN");
      case "link":
        return x("link", "FINISH SETUP TO LISTEN");
      case "over":
        return x("over", "OVER 1 STX — RETURN THE EXCESS");
      case "fund":
        return wt() ? x("arriving", "YOUR PLAYS ARE ARRIVING") : x("out", yt() ? qt : Ut);
      case "ready":
        return !Z() || !(o != null && o.session) || o.session.playsLeft < 1 || o.session.expires <= e.now() ? x("off", "SWITCH ON MUSIC SUPPORT TO LISTEN") : _ ? Ke() < 1 ? x("out", yt() ? qt : Ut) : null : x("tab", "PLAYING IN ANOTHER TAB");
      default:
        return null;
    }
  }
  const yn = () => {
    var x;
    return !!(o != null && o.address) && yt() && !!((x = at()) != null && x.player);
  };
  function zn() {
    return yn() ? { locked: !0, known: !0 } : null;
  }
  const pn = 3 * 6e4, mo = () => !!at() && !!e.history && !(o != null && o.linked);
  async function wo() {
    const x = o.address, B = at(), { balance: m, nonce: I } = await e.chain.account(x), G = await e.history(x, !0);
    if (!G.ok) return null;
    const X = ae(), ve = $C({ self: x, balance: m, inbound: G.inbound, outgoing: G.outgoing, gift: { sender: B.treasury, payer: B.returnTo }, ...X ? { chosen: X } : {} });
    if (!ve.ok) return null;
    const he = ve.parts.filter((vt) => vt.kind === "deposit"), De = X && he.length ? [...ve.parts.filter((vt) => vt.kind !== "deposit"), { to: X, kind: "deposit", amount: he.reduce((vt, bt) => vt + bt.amount, 0n), newest: Math.max(...he.map((vt) => vt.newest)) }].sort((vt, bt) => vt.newest - bt.newest) : ve.parts, ze = IC(De, bc);
    return { balance: m, nonce: I, parts: De, steps: ze.steps, tooSmall: ze.tooSmall.length };
  }
  const ds = () => Re ? { state: "unavailable" } : !Me || e.now() - Me.at > pn || i !== void 0 && i !== Me.balance ? { state: "none" } : Me.plan;
  function yr() {
    if (!(t != null && t.enabled)) return "off";
    if (!t.here) return "elsewhere";
    const x = k();
    if (!C()) {
      if (!x) return "connect";
      if (!t.allowed) return "not-invited";
    }
    return o ? o.state === "unsupported" ? "unsupported" : o.state === "none" ? "intro" : P() ? "wrong-wallet" : o.state === "known" ? "locked" : !C() && o.linked !== x ? "link" : i === void 0 ? "loading" : i > rs && !o.backedUp ? "over" : i < Ln + Xn(Ee()) ? Tt() ? "ready" : "fund" : "ready" : "loading";
  }
  const cc = () => {
    var x, B, m, I, G;
    return {
      step: yr(),
      busy: u,
      message: y,
      error: $,
      notice: bo(),
      gate: t,
      main: k(),
      mainConnected: !!e.main(),
      standIn: z(),
      listening: o == null ? void 0 : o.address,
      linked: o == null ? void 0 : o.linked,
      award: Je(),
      unproven: !!(o != null && o.unproven),
      phrase: !!(o != null && o.hasBackup),
      backedUp: !!(o != null && o.backedUp),
      balance: i,
      balanceState: i === void 0 ? void 0 : ((X) => X === "over" && (o != null && o.backedUp) ? "ok" : X)(XL(i, Ee())),
      // backed up: over 1 STX reads as a healthy balance
      aboveTarget: i !== void 0 && i > rs && !!(o != null && o.backedUp),
      playsLeft: i === void 0 ? 0 : Gd(i, Ee()),
      allowance: i === void 0 ? rs : Xd(i, BigInt(((x = de()) == null ? void 0 : x.amount) ?? "0")),
      session: (o == null ? void 0 : o.session) ?? null,
      payingOn: Z(),
      entries: O(),
      depositTxid: ((B = de()) == null ? void 0 : B.txid) ?? R,
      depositPending: wt(),
      arrival: wt() ? { since: ((m = de()) == null ? void 0 : m.at) ?? (et == null ? void 0 : et.since) ?? e.now(), graceMs: Cu } : null,
      walletOutdated: ye("like"),
      canAnother: !!o && !ye("another"),
      canForget: !!o && !ye("forget"),
      passkeyName: o == null ? void 0 : o.passkeyName,
      hadGift: o != null && o.address && (J == null ? void 0 : J.for) === o.address && J.ok ? !!J.info : null,
      linkedListening: Q && Q === k() ? H.map((X) => X.listening) : [],
      serverLinked: !!A && M === `${k()}:${o == null ? void 0 : o.address}`,
      stuck: Kn().length,
      armed: se,
      queued: mn.length,
      solo: C(),
      returnTo: (I = Ve()) == null ? void 0 : I.to,
      returnToKind: (G = Ve()) == null ? void 0 : G.kind,
      funderState: (() => {
        const X = be();
        return X ? X.ok ? X.funder ? "found" : "none" : "failed" : "unknown";
      })(),
      funderMultiple: (() => {
        const X = be();
        return !!X && X.ok && X.distinct > 1;
      })(),
      walletCannotSolo: C() && ye("standalone"),
      walletCannotMulti: ye("multi"),
      others: ((o == null ? void 0 : o.others) ?? []).filter((X) => X !== k() && X !== (o == null ? void 0 : o.linked)),
      creditedTo: C() && (o != null && o.address) && (F == null ? void 0 : F.for) === o.address && F.main ? F.main : void 0,
      createdHere: !!(o != null && o.address) && e.store.get(le("created", o.address)) === "1",
      brandNew: !!(o != null && o.address) && i === 0n && (L == null ? void 0 : L.for) === o.address && L.unused,
      gift: (() => {
        const X = at();
        return X ? { player: X.player, from: X.from, source: X.source, amount: X.amount, ...X.drop !== void 0 ? { drop: X.drop } : {} } : null;
      })(),
      giftPlays: at() ? Ke() : 0,
      albumFromMain: Tt(),
      playCost: Xn(Ee()),
      giftStop: Tn(),
      albumLock: zn(),
      returnPlan: ds(),
      slot: (o == null ? void 0 : o.state) === "unlocked" ? o.slot ?? 0 : 0,
      root: (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : void 0,
      walletCannotAlbums: ye("slots"),
      likeFunds: (() => {
        var he;
        const X = lt();
        if (!X || (o == null ? void 0 : o.state) !== "unlocked") return null;
        const ve = ft();
        return { address: X, balance: ve, low: sn(ve), album: yt(), pending: !!te(X), txid: (he = te(X)) == null ? void 0 : he.txid, main: k() };
      })()
    };
  }, bo = () => U ? U < 3 ? "Checking the network…" : "The network is slow to answer. Still trying: nothing is lost." : "", xt = (x, B = "") => {
    y = x, $ = B, e.changed();
  };
  async function kn(x, B) {
    if (!u) {
      u = x, $ = "", e.changed();
      try {
        await B();
      } catch (m) {
        const I = m instanceof Error ? m.message : String(m);
        $ = /Cancelled in the listening wallet/.test(I) ? "" : I, $ || (y = "Not now. Nothing was signed.", $e = !0);
      } finally {
        u = null, await or(!0);
      }
    }
  }
  const mi = () => !!(t != null && t.enabled) && t.here && (C() || !!k() && t.allowed), la = () => mi() && !P(), _r = () => "This device's listening wallet belongs to another wallet. Connect that wallet to pay artists or like songs.", j = () => {
    if (P()) throw new Error(_r());
  };
  async function qe() {
    if (!mi()) throw new Error("Pay-per-play is not open to this wallet yet.");
    if (!(t != null && t.walletOrigin)) throw new Error("Pay-per-play is switched off right now.");
    return s ?? (s = await e.bridge(t.walletOrigin)), s;
  }
  const zt = (x) => {
    const B = k();
    return x.request("listening.status", B ? { main: B } : void 0);
  };
  async function Vo(x = !1) {
    o != null && o.address && (!x && e.now() - c < 3e4 || (i = await e.chain.balance(o.address), c = e.now(), await So(x)));
  }
  async function So(x = !1) {
    const B = lt();
    if (!(!yt() || !B || (o == null ? void 0 : o.state) !== "unlocked") && !(!x && (a == null ? void 0 : a.for) === B && e.now() - a.at < 3e4))
      try {
        a = { for: B, value: await e.chain.balance(B), at: e.now() };
      } catch {
      }
  }
  async function fs(x) {
    if ((Q !== x || e.now() - ie >= 6e4) && (H = await e.links(x), Q = x, ie = e.now()), (o == null ? void 0 : o.state) !== "unlocked" || o.linked === x) return;
    const B = `${x}:${o.address}`;
    M === B && A || (A = H.find((m) => m.listening === o.address) ?? null, M = B);
  }
  async function ua() {
    const x = o == null ? void 0 : o.address;
    if (!C() || !x || o != null && o.linked || !e.funder || S || !i || i <= 0n) return;
    const B = be(x);
    if (B != null && B.ok && B.funder) return;
    const m = B != null && B.ok ? 3e4 : Math.min(6e4 * 2 ** Math.max(0, T - 1), 30 * 6e4);
    if (!(q && q.for === x && e.now() - q.at < m)) {
      S = !0;
      try {
        q = { for: x, res: await e.funder(x), at: e.now() };
      } catch {
        q = { for: x, res: { ok: !1 }, at: e.now() };
      } finally {
        S = !1;
      }
      T = q.res.ok ? 0 : T + 1;
    }
  }
  async function lc() {
    const x = o == null ? void 0 : o.address;
    if (!(!C() || !x || o != null && o.linked || !e.mainOf || V) && !(F && F.for === x && (F.ok || e.now() - F.at < 6e4))) {
      V = !0;
      try {
        F = { for: x, main: await e.mainOf(x), ok: !0, at: e.now() };
      } catch {
        F = { for: x, main: null, ok: !1, at: e.now() };
      } finally {
        V = !1;
      }
    }
  }
  async function da() {
    const x = o == null ? void 0 : o.address;
    if (!(!x || (o == null ? void 0 : o.state) !== "unlocked" || i !== 0n || (L == null ? void 0 : L.for) === x) && e.store.get(le("created", x)) !== "1")
      try {
        L = { for: x, unused: await e.chain.confirmedNonce(x) === 0n };
      } catch {
      }
  }
  async function wi() {
    var G;
    const x = o == null ? void 0 : o.address;
    if (!x) return !1;
    let B, m = !1;
    const I = /* @__PURE__ */ new Map();
    for (const X of Ne())
      try {
        const ve = await e.chain.transaction(X.txid);
        if (!ve) {
          if (ee.add(X.txid), e.now() - X.created > 15 * 6e4 && !I.has(X.address) && I.set(X.address, await e.chain.confirmedNonce(X.address)), B = I.get(X.address), B !== void 0 && B > BigInt(X.nonce)) {
            D({ ...X, status: "failed", note: "nonce used by another transaction", raw: void 0 });
            continue;
          }
          if ((X.status === "unknown" || X.status === "signed") && X.raw)
            try {
              await e.chain.broadcast(X.raw, X.txid), D({ ...X, status: "pending" });
            } catch (De) {
              xa(De) && D({ ...X, status: "failed", note: De.message, raw: void 0 });
            }
          continue;
        }
        ee.delete(X.txid);
        const he = String(ve.tx_status);
        if (he === "success" && ve.canonical !== !1 && ve.is_unanchored === !1) {
          if (D({ ...X, status: "confirmed", confirmedAt: e.now(), actualFee: String(ve.fee_rate ?? X.fee), raw: void 0 }), m = !0, X.kind === "like" && (v = !0, X.status !== "confirmed" && typeof X.liked == "boolean"))
            try {
              (G = e.likeConfirmed) == null || G.call(e, X.song, X.liked);
            } catch {
            }
        } else he.startsWith("abort_") || he.startsWith("dropped_") ? D({ ...X, status: "failed", note: he, raw: void 0 }) : X.status !== "pending" && D({ ...X, status: "pending" });
      } catch {
      }
    for (const X of yt() ? [x, lt()] : [x]) {
      const ve = te(X);
      if (ve)
        try {
          const he = await e.chain.transaction(ve.txid), De = String((he == null ? void 0 : he.tx_status) ?? "");
          (De === "success" && he.is_unanchored === !1 || De.startsWith("abort_") || De.startsWith("dropped_") || !he && e.now() - ve.at > 2 * 36e5) && (je(null, X), De === "success" && Rt(2e4), c = -1 / 0, a = null, /on its way/i.test(y) && (y = ""));
        } catch {
        }
    }
    return m;
  }
  async function or(x = !1) {
    var B;
    try {
      const m = k();
      if ((x || !t || r !== m || e.now() - n > 3e5) && (t = await e.config(m), n = e.now(), r = m), !t.enabled || !t.here || !C() && (!m || !t.allowed)) {
        s && (o != null && o.session) && await s.request("listening.stop").catch(() => {
        }), se && Xo(), e.changed();
        return;
      }
      await qe(), o = await zt(s), P() && o.state === "unlocked" && (Ko(), await s.request("listening.lock").catch(() => {
      }), i = void 0, o = await zt(s)), m && t.allowed && await fs(m), (o == null ? void 0 : o.state) !== "unlocked" && Kr.clear(), await uc().catch(() => {
      }), await Vo(x), await ua(), await lc(), await da(), await Ge(), await we(), await wi() && await Vo(!0), await So(), await xi(), U = 0;
    } catch {
      U++;
    }
    if (yr() === "locked" ? fa() : se && Xo(), v) {
      v = !1;
      try {
        (B = e.likesChanged) == null || B.call(e);
      } catch {
      }
    }
    e.changed(), mn.length && !Nn && Eo();
  }
  const xo = (x) => le("backup-sent", x), Kr = /* @__PURE__ */ new Map(), Go = 10 * 6e4;
  async function uc() {
    if (!e.backups || (o == null ? void 0 : o.state) !== "unlocked" || !o.hasBackup || ye("backupProof") || !s) return;
    const x = o.root ?? o.address;
    if (x) {
      if (o.backedUp) {
        if (e.store.get(xo(x)) === "1") return;
        await e.backups.save(await s.request("listening.backupProof")), e.store.set(xo(x), "1");
        return;
      }
      if (!(e.now() - (Kr.get(x) ?? -1 / 0) < Go)) {
        Kr.set(x, e.now());
        try {
          const B = await e.backups.get(x);
          if (!B) return;
          await s.request("listening.restoreBackup", B), o = await zt(s), o.backedUp && (e.store.set(xo(x), "1"), y = "Your 24 backup words were checked on another device ✓ This player can hold more than 1 STX here too.");
        } catch (B) {
          throw Kr.delete(x), B;
        }
      }
    }
  }
  async function Pt(x) {
    const B = o == null ? void 0 : o.root;
    if (!B || o != null && o.slot || !(o != null && o.address) || ye("slots")) return;
    const m = Number(e.store.get(le("slot", B)));
    if (!(!Number.isSafeInteger(m) || m < 1))
      try {
        const { balance: I } = await e.chain.account(o.address);
        if (I >= Ln + Xn(Ee())) return;
        await x.request("listening.openSlot", { slot: m }), o = await zt(x), i = void 0, c = -1 / 0;
      } catch {
      }
  }
  async function bi(x, B) {
    var X;
    j();
    const m = !(o != null && o.address) || Z(o.address), I = o != null && o.linked ? (X = e.nameOf) == null ? void 0 : X.call(e, o.linked) : void 0;
    await x.request("listening.unlock", { mode: "unlock", terms: m ? qo() : void 0, anyPasskey: B, ...k() ? { main: k() } : {}, ...I ? { label: I } : {} }), o = await zt(x), m && (Z(o.address) ? await mr() : await x.request("listening.stop")), await Pt(x), xt(m ? "Unlocked ✓" : "Unlocked ✓ Paying is off.");
    const G = b;
    b = null, G && e.now() - G.at < 12e4 && setTimeout(() => void or(!0).then(() => Wo(G)), 0);
  }
  function fa() {
    se || u || $e || Se >= 3 || !s || !(o != null && o.address) || (se = !0, Ae = (async () => {
      try {
        await bi(s, !1), Se = 0;
      } catch (x) {
        const B = x instanceof Error ? x.message : String(x);
        /Cancelled in the listening wallet/.test(B) ? Le || ($e = !0, xt("Not now. Nothing was signed.")) : /did not answer/.test(B) ? await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
        })) : (Se++, $ = B);
      } finally {
        se = !1;
        const x = Le;
        Le = null, x ? await x() : await or(!0);
      }
    })());
  }
  async function Xo(x) {
    se && (Le = async () => {
    }, await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
    })), await Ae), x && await x(), e.changed();
  }
  const qo = () => ({
    fee: Ee().toString(),
    maxPlays: t.limits.maxSessionPlays,
    budget: rs.toString(),
    expires: e.now() + t.limits.sessionHours * 36e5
  });
  async function mr() {
    if (!(o != null && o.address)) return !1;
    if (_ || (_ = await e.tabLock(o.address)), !_)
      throw await (s == null ? void 0 : s.request("listening.stop").catch(() => {
      })), new Error("Pay-per-play is already running in another tab. Listen from that tab.");
    return !0;
  }
  async function vo(x, B) {
    const m = o.address, { balance: I, nonce: G } = B ?? await e.chain.account(m);
    i = I;
    const X = await s.request("listening.prepareReturn", {
      mode: x.mode,
      balance: I.toString(),
      nonce: G.toString(),
      fee: bc.toString(),
      ...x.amount !== void 0 ? { amount: x.amount.toString() } : {},
      ...x.linked ? {} : { destination: x.to }
    });
    if (X.recipient !== x.to) throw new Error("Return destination does not match what you approved. Nothing was sent.");
    const ve = x.mode === "amount" ? x.amount : x.mode === "all" ? I - bc : I - rs - bc, he = ei(X.raw);
    if (Nr(he.payload.recipient).value !== x.to || String(he.payload.amount) !== X.amount || ve !== void 0 && X.amount !== ve.toString())
      throw new Error("Signed return does not match what you approved. Nothing was sent.");
    const De = {
      id: Kd(),
      address: m,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: X.recipient,
      amount: X.amount,
      fee: X.fee,
      nonce: G.toString(),
      created: e.now(),
      status: "signed",
      raw: X.raw,
      txid: X.txid
    };
    e.validate(De), D(De);
    try {
      await e.chain.broadcast(X.raw, X.txid), D({ ...De, status: "pending" });
    } catch (ze) {
      throw D({ ...De, status: "unknown", note: ze.message }), ze;
    }
    return X;
  }
  const Wr = ld, Pr = bc;
  async function Si(x, B, m) {
    if ((o == null ? void 0 : o.state) !== "unlocked" || !o.address) throw new Error("Unlock the listening wallet first.");
    if (ye("slots") || ye("move")) throw new Error("The listening wallet box needs an update before it can move funds. Try again shortly.");
    const I = o.slot ?? 0;
    if (x === B || ![x, B].includes(I) || ![x, B].includes(0)) throw new Error("Funds move between My player and the open album only.");
    const G = o.root ?? o.address, X = x === 0 ? G : o.address, ve = B === 0 ? G : o.address, { balance: he, nonce: De } = await e.chain.account(X);
    if (he < m + Pr + Ln) throw new Error(x === 0 ? "My player does not hold enough for that. Add STX to it first." : "This album does not hold enough to move.");
    const ze = await s.request("listening.signMove", { from: x, to: B, amount: m.toString(), fee: Pr.toString(), nonce: De.toString(), balance: he.toString() }), vt = ei(ze.raw);
    if (ze.from !== X || ze.to !== ve || ze.amount !== m.toString() || Nr(vt.payload.recipient).value !== ve || String(vt.payload.amount) !== m.toString())
      throw new Error("Signed move does not match what was asked. Nothing was sent.");
    const bt = {
      id: Kd(),
      address: X,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: ve,
      amount: ze.amount,
      fee: ze.fee,
      nonce: De.toString(),
      created: e.now(),
      status: "signed",
      raw: ze.raw,
      txid: ze.txid
    };
    e.validate(bt), D(bt);
    try {
      await e.chain.broadcast(ze.raw, ze.txid), D({ ...bt, status: "pending" });
    } catch (An) {
      throw D({ ...bt, status: "unknown", note: An.message }), An;
    }
    return je({ txid: ze.txid, amount: ze.amount, at: e.now() }, ve), ve === G && G !== o.address ? a = null : c = -1 / 0, ze;
  }
  let Hr = !1;
  const $r = /* @__PURE__ */ new Map(), sr = (x) => le("float", x);
  async function xi() {
    if (Hr || (o == null ? void 0 : o.state) !== "unlocked" || !yt() || ye("move") || ye("rootLike") || !o.address) return;
    const x = o.address;
    if (e.store.get(sr(x)) === "1") return;
    const B = at();
    if (!(B != null && B.player) || B.state !== "arrived") return;
    const m = ft();
    if (m === void 0 || i === void 0) return;
    if (!sn(m)) {
      e.store.set(sr(x), "1");
      return;
    }
    if (te(lt()) || Yo() || Ne().length || i < Wr * 4n + Ln + Pr) return;
    const I = $r.get(x);
    if (!(I && (I.n >= 3 || e.now() - I.at < 5 * 6e4))) {
      Hr = !0, $r.set(x, { n: ((I == null ? void 0 : I.n) ?? 0) + 1, at: e.now() });
      try {
        await Si(o.slot ?? 0, 0, Wr), e.store.set(sr(x), "1");
      } catch (G) {
        console.warn("[radio] likes float not sent yet", G);
      } finally {
        Hr = !1;
      }
    }
  }
  async function ko(x) {
    if (me().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
    if (ye("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
    const B = await wo().catch(() => null);
    if (!B)
      throw Me = null, Re = !0, new Error("Could not check where the funds came from right now. Nothing was sent. Try again shortly.");
    Re = !1, i = B.balance;
    const m = { balance: B.balance, nonce: B.nonce };
    if (x === "excess") {
      const he = Wy(B.parts) ?? ae();
      if (!he) throw new Error("Choose where to send the excess first.");
      await vo({ mode: "excess", to: he, linked: !1 }, m), Me = null, xt("Excess returned ✓ Switch paying back on to continue.");
      return;
    }
    const I = B.steps;
    if (!I.length) throw new Error("What is left is too small to return: the network fee would take all of it.");
    if (!(!!Me && Me.balance === B.balance && e.now() - Me.at <= pn && Me.steps.length === I.length && Me.steps.every((he, De) => he.to === I[De].to && he.mode === I[De].mode && he.send === I[De].send))) {
      Me = {
        at: e.now(),
        balance: B.balance,
        steps: I,
        parts: B.parts,
        plan: { state: "ready", steps: I.map((he) => ({ to: he.to, kind: he.kind, send: he.send.toString() })), kept: B.tooSmall, excess: Wy(B.parts) }
      }, xt(I.length > 1 ? `This goes back in ${I.length} parts, each to whoever it came from. Check below, then confirm.` : "Check where it goes, then confirm.");
      return;
    }
    const X = I[0], ve = X.to ?? ae();
    if (!ve) throw new Error("Choose where to send the rest first.");
    if (X.mode === "amount" && ye("partial")) throw new Error("The listening wallet box needs an update before it can return in parts. Try again shortly.");
    await vo({ mode: X.mode, to: ve, linked: !1, ...X.mode === "amount" ? { amount: X.send } : {} }, m), Me = null, I.length === 1 ? (oe(!1), xt("Returned ✓ Paying is off.")) : xt(`Returned ✓ ${I.length - 1} more ${I.length === 2 ? "part" : "parts"} to go. Return again once this one confirms.`);
  }
  async function hs() {
    if (!(o != null && o.unproven)) return;
    const x = await qe();
    await x.request("listening.prove"), o = await zt(x);
  }
  const ps = {
    forceRefresh: () => or(!0),
    /**
     * Use this device's listening wallet for `main` without connecting that Stacks wallet (the connect pop-up's
     * "Xtrata Music Wallet · jim.btc"). `null` goes back to asking for a Stacks wallet. Ignored while one is connected.
     */
    useLinked: async (x) => {
      if (!e.main() && !(x !== null && !Dn(x))) {
        if (x === z()) return or(!0);
        e.store.set(Ze, x ?? ""), $ = "", y = "", i = void 0, c = -1 / 0, a = null, await or(!0);
      }
    },
    /**
     * Remove the open player from this device (the wallet box asks in its own panel; the passkey is not touched). Only
     * the listener's own player, only when it is empty and nothing is on its way: checked here as well as on the page.
     */
    forget: () => kn("Check the listening wallet…", async () => {
      const x = await qe();
      if (ye("forget")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if ((o == null ? void 0 : o.state) !== "unlocked" || (o.slot ?? 0) !== 0) throw new Error("Unlock your own player first.");
      if (i === void 0) throw new Error("Could not read what this player holds. Nothing was removed.");
      if (i > BigInt((t == null ? void 0 : t.limits.returnFee) ?? "3000")) throw new Error("Empty this player first. Nothing was removed.");
      if (me().length) throw new Error("Wait for the pending payment to confirm. Nothing was removed.");
      Ko(), await x.request("listening.forget"), i = void 0, o = await zt(x), oe(!1), xt("Removed from this device ✓");
    }),
    /** `quick`: a free starter player is being claimed, so the wallet box may put off its second passkey check. */
    create: (x) => kn("Waiting for your passkey…", async () => {
      const B = await qe(), m = !!(x != null && x.another) && !e.main() && !ye("another");
      m && (o == null ? void 0 : o.state) === "unlocked" && await B.request("listening.lock"), await B.request("listening.unlock", { mode: "create", terms: qo(), ...e.main() ? { main: e.main() } : {}, ...x != null && x.quick && !e.main() ? { quick: !0 } : {}, ...m ? { another: !0 } : {} }), o = await zt(B), o.address && e.store.set(le("created", o.address), "1"), oe(!0), xt(C() ? "Wallet created ✓ Next: add 1 STX." : "Wallet created ✓ Next: link it."), await mr();
    }),
    /**
     * A gift funded this wallet (the server sent it from the gift treasury): tracked exactly like a
     * deposit, so the panel says it is on its way and paying starts by itself once it confirms.
     */
    /** The intro song has started for someone claiming a new player: its play waits for the plays to land (30 minutes at most). */
    holdFirstPlay: () => {
      gs = e.now() + vi;
    },
    /** A gift claim started (true) or stopped for good (false): the plays are expected, so nothing reads as empty meanwhile. */
    giftClaiming: (x) => {
      x ? Rt() : et = null, e.changed();
    },
    giftSent: (x, B) => {
      !(o != null && o.address) || de() || (je({ txid: x, amount: B.toString(), at: e.now() }), c = -1 / 0, J = null, ce && (ce = { ...ce, at: -1 / 0 }), xt("🎁 Gift on its way ✓ Usually arrives in a few minutes."));
    },
    /**
     * Albums live in numbered wallets of the open passkey. `bindAlbum` proves a number belongs to the passkey (both
     * signatures, no popup) so the server can credit its plays to this listener; the gift claim carries the proof.
     */
    bindAlbum: async (x) => {
      if (j(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (ye("slots")) throw new Error("The listening wallet box needs an update before it can hold albums. Try again shortly.");
      return (await qe()).request("listening.bindSlot", { slot: x, issued: e.now() });
    },
    /** An album's gift was sent to its wallet (the server sent it from the gift treasury): track it, and open the album. */
    albumArriving: async (x, B, m, I) => {
      je({ txid: m, amount: I.toString(), at: e.now() }, B), J = null, await ps.openAlbum(x), xt("🎁 Album on its way ✓ Usually arrives in a few minutes.");
    },
    /** Make a numbered wallet the open one (0 = the listener's own). Plays, funds and the heart's album follow it. */
    openAlbum: (x) => kn("Opening…", async () => {
      if (j(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (ye("slots")) throw new Error("The listening wallet box needs an update before it can open albums. Try again shortly.");
      if (p || d || g) throw new Error("Still sending a payment. Open the album again in a moment.");
      if ((o.slot ?? 0) === x) return;
      Ko(), await s.request("listening.openSlot", { slot: x }), o = await zt(s), i = void 0, c = -1 / 0, Me = null, Re = !1;
      const B = o.root;
      B && x > 0 && e.store.set(le("slot", B), String(x)), xt(x === 0 ? "My player ✓" : "Album opened ✓");
    }),
    unlock: (x = !1) => {
      const B = () => kn("Waiting for your passkey…", async () => bi(await qe(), x));
      return se ? x ? ye("cancel") ? (xt("Tap Cancel in the listening wallet box first, then choose a different wallet."), Promise.resolve()) : Xo(async () => {
        (yr() === "locked" || yr() === "intro") && await B();
      }) : Ae : B();
    },
    link: () => kn("Sign in your wallet…", async () => {
      j();
      const x = e.main();
      if (!x || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      const B = (await e.links(x)).find((m) => m.listening === o.address);
      if (B)
        await s.request("listening.link", { main: x, issued: B.issued, mainSignature: B.mainSignature });
      else {
        const m = { main: x, listening: o.address, issued: e.now() }, I = await e.signWithMain(x, RL(m)), G = await s.request("listening.link", { main: x, issued: m.issued, mainSignature: I });
        await e.saveLink({ ...m, mainSignature: I, listeningSignature: G.listeningSignature }), ie = -1 / 0;
      }
      xt("Linked ✓");
    }),
    /**
     * Before the listener adds anything of their own: a starter player whose passkey was checked once gets its second
     * check now. Resolves true once the wallet is proven (or always was); false if the check failed or was closed.
     */
    prove: async () => o != null && o.unproven ? (await kn("One more passkey check…", hs), !(o != null && o.unproven)) : !0,
    deposit: () => kn("Approve the deposit in your wallet…", async () => {
      j(), await hs();
      const x = e.main();
      if (!x || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      if (de()) throw new Error("A deposit is still confirming. Wait for it before adding more.");
      if (it()) throw new Error("Your plays are still arriving. There is nothing to add: wait for them, and add STX only once they are used up.");
      await Vo(!0);
      const B = Xd(i ?? 0n);
      if (B <= 0n) throw new Error("This wallet already holds 1 STX. No deposit needed.");
      R = await e.deposit(x, o.address, B), R && je({ txid: R, amount: B.toString(), at: e.now() }), xt("Deposit sent ✓ Usually confirms in a few minutes.");
    }),
    /**
     * Top up the main listener wallet (the one that signs every like) from the connected main wallet. Works whichever
     * album is open; with the main listener wallet open it is the same deposit as `deposit`.
     */
    topUpLikes: () => kn("Approve the top-up in your wallet…", async () => {
      j(), await hs();
      const x = e.main(), B = lt();
      if (!x || !B) throw new Error("Connect your main wallet first, or send STX to the address shown.");
      if (te(B)) throw new Error("A top-up is still confirming. Wait for it before adding more.");
      const m = await e.chain.balance(B);
      yt() ? a = { for: B, value: m, at: e.now() } : (i = m, c = e.now());
      const I = Xd(m);
      if (I <= 0n) throw new Error("Your main listener wallet already holds 1 STX. No top-up needed.");
      const G = await e.deposit(x, B, I);
      G && je({ txid: G, amount: I.toString(), at: e.now() }, B), xt("Top-up sent ✓ Likes carry on once it confirms, usually a few minutes.");
    }),
    /** Add plays to the open album from My player (the first wallet). One of `TOP_UP_PLAYS`. */
    topUpAlbum: (x) => kn("Adding plays…", async () => {
      if (j(), !yt()) throw new Error("Open the album you want to add plays to first.");
      if (!nu.includes(x)) throw new Error("Choose one of the amounts offered.");
      const B = LC(x, Ee());
      if (p || d || g) throw new Error("Still sending a payment. Try again in a moment.");
      if (Ne().length || de()) throw new Error("Wait for the pending payment to confirm, then add more.");
      await Si(0, o.slot ?? 0, B), xt("Plays added ✓ They arrive in a few minutes.");
    }),
    switchOn: () => kn("Confirm in the listening wallet…", async () => {
      if (!la()) throw new Error("Connect your wallet first.");
      await mr(), await s.request("listening.approveSession", qo()), oe(!0), xt("Paying is on ✓");
    }),
    /** Give up on payments the chain has never seen after 30 minutes. Their signed bytes are discarded. */
    clearStuck: () => kn("Clearing…", async () => {
      for (const x of Kn())
        await e.chain.transaction(x.txid) || D({ ...x, status: "failed", note: "never seen on-chain; cleared by listener", raw: void 0 });
      xt("Cleared ✓");
    }),
    switchOff: () => kn("Switching off…", async () => {
      Ko(), await (s == null ? void 0 : s.request("listening.stop")), oe(!1), xt("Music support is off. Playback is paused.");
    }),
    /**
     * Write down the backup words. The wallet box shows them and asks three back; this page never sees a word, only
     * that it was done. For a player that has a phrase, while it is open.
     */
    backup: () => kn("Showing your backup words in the box…", async () => {
      if (!(o != null && o.hasBackup)) throw new Error("This player was made before backup words existed, so it has none.");
      const x = await qe(), B = await x.request("listening.backup");
      o = await zt(x);
      const m = o.root ?? o.address;
      B != null && B.proof && m && e.backups && await e.backups.save(B.proof).then(() => e.store.set(xo(m), "1"), () => {
      }), xt("Backed up ✓ Keep those 24 words somewhere safe and private.");
    }),
    /**
     * The open player signs a request about the albums it keeps (releases.ts). No panel: it is a structured message
     * that can move nothing. Rejects when the player is locked or the wallet box is too old.
     */
    signShelf: async (x, B) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first.");
      if (ye("shelf")) throw new Error("The listening wallet box needs an update before it can keep albums. Try again shortly.");
      return (await qe()).request("listening.signShelf", { action: x, ...B ? { release: B } : {} });
    },
    /**
     * The player's own wallet signs an edition, or new sale terms for one (claude/editions-design.md). The box shows
     * what is signed in its own panel and the listener confirms it there. Signatures only: nothing is spent or moved.
     */
    signEdition: async (x, B, m) => {
      var G, X;
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (ye("edition")) throw new Error("The listening wallet box needs an update before it can sign editions. Try again shortly.");
      if (m.plays && m.plays !== "0" && ye("playsIncluded")) throw new Error("The listening wallet box needs an update before it can include plays. Try again shortly.");
      const I = B ?? {};
      if (((G = I.notes) != null && G.liner || (X = I.songNotes) != null && X.length || I.humanMade) && ye("editionWords")) throw new Error("The listening wallet box needs an update before it can print words or “human made” into an edition. Try again shortly.");
      if (u) throw new Error("Your player is busy. Try again in a moment.");
      u = "Confirm in the listening wallet…", $ = "", e.changed();
      try {
        return await (await qe()).request("listening.signEdition", { mode: x, content: B, terms: m });
      } finally {
        u = null, e.changed();
      }
    },
    /** A statement about an edition this player made: "human made" (once, for good) or its shop note. Shown in the box first. */
    signEditionStatement: async (x, B, m) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (ye("editionWords")) throw new Error("The listening wallet box needs an update before it can sign this. Try again shortly.");
      if (u) throw new Error("Your player is busy. Try again in a moment.");
      u = "Confirm in the listening wallet…", $ = "", e.changed();
      try {
        return await (await qe()).request("listening.signEditionStatement", { kind: x, content: B, ...m !== void 0 ? { note: m } : {} });
      } finally {
        u = null, e.changed();
      }
    },
    /** Whether this box can sign for the wallets under the player (claude/listener-umbrella-plan.md). */
    canListener: () => (o == null ? void 0 : o.state) === "unlocked" && !ye("listener"),
    /** The player's side of a statement about a Stacks wallet under it. Shown in the box first; moves nothing. */
    signListener: async (x, B, m, I) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (ye("listener")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if (u) throw new Error("Your player is busy. Try again in a moment.");
      u = "Confirm in the listening wallet…", $ = "", e.changed();
      try {
        return await (await qe()).request("listening.signListener", { action: x, wallet: B, ...m ? { name: m } : {}, ...I !== void 0 ? { issued: I } : {} });
      } finally {
        u = null, e.changed();
      }
    },
    /** The player's own signed read of the wallets under it (no panel). */
    listenerRead: async () => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first.");
      if (ye("listener")) throw new Error("The listening wallet box needs an update first.");
      return (await qe()).request("listening.listenerRead");
    },
    /** Ask again where the player's record stands, and what name it would carry (after linking a wallet, say). */
    awardRefresh: async () => {
      Xt = null, await we(!0), e.changed();
    },
    /**
     * Claim the player's Music Hero record. The server signs the record (with the name, or the address alone); the
     * wallet box reads it, shows it and signs the claim; this page sends it. The player pays the network fee only.
     */
    claimAward: (x) => kn("Confirm in the listening wallet…", async () => {
      var De, ze, vt, bt;
      const B = ut();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !B) throw new Error("Unlock your player first.");
      if (!e.awardNote) throw new Error("Awards are not available here.");
      if (ye("award")) throw new Error("The listening wallet box needs an update before it can claim a record. Try again shortly.");
      if (fe(B)) throw new Error("Your claim is already on its way. It usually confirms in a minute or two.");
      if (p || d || g || Ne().length) throw new Error("A payment is still confirming. Claim as soon as it has.");
      await mr();
      const m = await e.awardNote(B, x), { balance: I, nonce: G } = await e.chain.account(B);
      if (I < ba) throw new Error("Your player needs a little STX for the network fee to claim. Add plays first.");
      const ve = await (await qe()).request("listening.signAward", {
        cls: m.cls,
        number: m.number,
        plays: m.plays,
        record: m.record,
        signature: m.signature,
        fee: ba.toString(),
        nonce: G.toString(),
        balance: I.toString()
      }), he = ei(ve.raw);
      if (ve.hero !== B || ve.number !== m.number || ((ze = (De = he.payload) == null ? void 0 : De.functionName) == null ? void 0 : ze.content) !== "claim" || ((bt = (vt = he.payload) == null ? void 0 : vt.contractName) == null ? void 0 : bt.content) !== dC.split(".")[1])
        throw new Error("The signed claim does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(ve.raw, ve.txid), e.store.set(en(B), JSON.stringify({ txid: ve.txid, at: e.now() })), c = -1 / 0, ce && (ce = { ...ce, at: -1 / 0 }), xt("Record claimed ✓ It is being made now: about a minute.");
    }),
    /**
     * Send the player's claimed record to another address. The wallet box shows the inscription and the full address
     * and the listener confirms there; the transaction can move that one inscription and nothing else.
     */
    sendAward: (x) => kn("Confirm in the listening wallet…", async () => {
      var ze, vt, bt;
      const B = ut(), m = Je();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !B) throw new Error("Unlock your player first.");
      if ((m == null ? void 0 : m.state) !== "claimed" || m.inscription === void 0) throw new Error("There is no record to send yet.");
      if (m.holds === !1) throw new Error("This record has already been sent.");
      if (m.holds !== !0) throw new Error("Could not check that your player still holds the record. Try again shortly.");
      if (K(B)) throw new Error("Your record is already on its way.");
      const I = x.trim();
      if (!Dn(I)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (I === B) throw new Error("That is your player itself. Enter the address to send it to.");
      if (ye("sendRecord")) throw new Error("The listening wallet box needs an update before it can send a record. Try again shortly.");
      if (p || d || g || Ne().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await mr();
      const { balance: G, nonce: X } = await e.chain.account(B);
      if (G < ba) throw new Error("Your player needs a little STX for the network fee. Add plays first.");
      const he = await (await qe()).request("listening.signSendRecord", { inscription: m.inscription, recipient: I, fee: ba.toString(), nonce: X.toString(), balance: G.toString() }), De = ei(he.raw);
      if (he.from !== B || he.recipient !== I || he.inscription !== m.inscription || ((vt = (ze = De.payload) == null ? void 0 : ze.functionName) == null ? void 0 : vt.content) !== "transfer" || Nr((bt = De.payload.functionArgs) == null ? void 0 : bt[2]).value !== I)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(he.raw, he.txid), e.store.set(E(B), JSON.stringify({ txid: he.txid, at: e.now() })), c = -1 / 0, ce && (ce = { ...ce, at: -1 / 0 }), xt("Record sent ✓ It arrives in a minute or two.");
    }),
    /**
     * Send one inscription this player holds (a song, a cover, its record) to another address, as when moving to a new
     * player (claude/player-migration-plan.md). The wallet box shows the number and the FULL address and the listener
     * confirms there; the transaction can move that one inscription and nothing else, and the network refuses it if the
     * player does not hold it. Signed as the passkey's own wallet.
     */
    sendInscription: (x, B) => kn("Confirm in the listening wallet…", async () => {
      var vt, bt, An, wn;
      const m = ut();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !m) throw new Error("Unlock your player first.");
      if (!Number.isSafeInteger(x) || x < 0) throw new Error("That cannot be sent.");
      if (W(m)[String(x)]) throw new Error("That is already on its way.");
      const I = String(B ?? "").trim();
      if (!Dn(I)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (I === m) throw new Error("That is your player itself. Enter the address to send it to.");
      if (ye("sendRecord")) throw new Error("The listening wallet box needs an update before it can send this. Try again shortly.");
      if (p || d || g || Ne().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await mr();
      const { balance: G, nonce: X } = await e.chain.account(m);
      if (G < ba) throw new Error("Your player needs a little STX for the network fee.");
      const he = await (await qe()).request("listening.signSendRecord", { inscription: x, recipient: I, fee: ba.toString(), nonce: X.toString(), balance: G.toString() }), De = ei(he.raw);
      if (he.from !== m || he.recipient !== I || he.inscription !== x || ((bt = (vt = De.payload) == null ? void 0 : vt.functionName) == null ? void 0 : bt.content) !== "transfer" || Nr((An = De.payload.functionArgs) == null ? void 0 : An[0]).value !== String(x) || Nr((wn = De.payload.functionArgs) == null ? void 0 : wn[2]).value !== I)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(he.raw, he.txid), e.store.set(re(m), JSON.stringify({ ...W(m), [String(x)]: { txid: he.txid, at: e.now(), to: I } }));
      const ze = Je();
      (ze == null ? void 0 : ze.state) === "claimed" && ze.inscription === x && (e.store.set(E(m), JSON.stringify({ txid: he.txid, at: e.now() })), ce && (ce = { ...ce, at: -1 / 0 })), c = -1 / 0, xt(`#${x} sent ✓ It arrives in a minute or two.`);
    }),
    /**
     * Buy an edition with the player's own STX (claude/radio-pay-from-player.md). The wallet box shows the artist's full
     * address, the amounts and the fee, and signs a transaction that can move exactly the price. Paid by the passkey's own
     * wallet ("My player"), whichever album is open. Resolves with the txid, or rejects with why it cannot (not enough in
     * the player, a payment still confirming, an older box). Not a task: the shop shows its own progress.
     */
    payFromPlayer: async (x, B) => {
      var X, ve, he, De, ze;
      const m = ut();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !m) throw new Error("Unlock your player first (under You).");
      if (ye("payFromPlayer")) throw new Error("The listening wallet box needs an update before your player can buy albums. Try again shortly, or pay from a Stacks wallet.");
      if (u) throw new Error("Your player is busy. Try again in a moment.");
      if (p || d || g || Ne().length) throw new Error("A payment is still confirming. Buy as soon as it has.");
      const I = BigInt(x.amount), G = x.split ? Zy : Jy;
      u = "Confirm in the listening wallet…", $ = "", e.changed();
      try {
        await mr();
        const { balance: vt, nonce: bt } = await e.chain.account(m);
        if (vt < I + G) {
          const ki = (nl) => eo(nl).replace(/\.?0+$/, "");
          throw new Error(`Your player has ${ki(vt)} STX: this costs ${ki(I)} STX plus a ${ki(G)} STX network fee. Add plays under You, or pay from a Stacks wallet.`);
        }
        const wn = await (await qe()).request("listening.signPurchase", {
          order: x.order,
          ...B ? { title: B } : {},
          to: x.to,
          amount: x.amount,
          memo: x.memo,
          ...x.split ? { split: x.split } : {},
          fee: G.toString(),
          nonce: bt.toString(),
          balance: vt.toString()
        }), Ir = ei(wn.raw), ws = wn.from === m && wn.to === x.to && wn.amount === x.amount, bs = x.split ? ((ve = (X = Ir.payload) == null ? void 0 : X.functionName) == null ? void 0 : ve.content) === "send-many" && `${si(Ir.payload.contractAddress)}.${(he = Ir.payload.contractName) == null ? void 0 : he.content}` === x.split.contract : Nr((De = Ir.payload) == null ? void 0 : De.recipient).value === x.to && String((ze = Ir.payload) == null ? void 0 : ze.amount) === x.amount;
        if (!ws || !bs) throw new Error("The signed payment does not match the order. Nothing was paid.");
        return await e.chain.broadcast(wn.raw, wn.txid), c = -1 / 0, wn.txid;
      } finally {
        u = null, e.changed();
      }
    },
    /** The player's own balance (the wallet that buys), when known; and whether its wallet box can buy at all. */
    ownBalance: () => ft(),
    canPayFromPlayer: () => (o == null ? void 0 : o.state) === "unlocked" && !!ut() && !ye("payFromPlayer"),
    purchaseFee: (x) => x ? Zy : Jy,
    /** What this player sent on in the last day (by inscription number): where, and its transaction. */
    sentInscriptions: () => {
      const x = ut();
      return x ? W(x) : {};
    },
    /**
     * The open player signs a gift of its copy of an edition to another player (the server moves the copy). The wallet
     * box shows the FULL recipient and the listener confirms there. A signature, never a transaction: no money moves.
     */
    signGive: async (x, B, m = {}) => {
      var X;
      const I = ut();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !I) throw new Error("Unlock your player first.");
      if (ye("give")) throw new Error("The listening wallet box needs an update before it can give a copy. Try again shortly.");
      const G = String(B ?? "").trim();
      if (!Dn(G)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (G === I) throw new Error("That is your player itself. Enter the player to give it to.");
      if (u) throw new Error("Your player is busy. Try again in a moment.");
      u = "Confirm in the listening wallet…", $ = "", e.changed();
      try {
        const he = await (await qe()).request("listening.signGive", { release: x, to: G, ...m });
        if (((X = he == null ? void 0 : he.request) == null ? void 0 : X.release) !== x || he.request.to !== G || he.request.from !== I) throw new Error("The signed gift does not match what was asked. Nothing was given.");
        return he;
      } finally {
        u = null, e.changed();
      }
    },
    lock: () => kn("Locking…", async () => {
      Ko(), await (s == null ? void 0 : s.request("listening.lock")), i = void 0, xt("Locked ✓");
    }),
    /** Passkey-only: send returns to this address instead of the funder. Public data, kept on this device. */
    setReturnAddress: (x) => {
      const B = String(x ?? "").trim();
      if (!(o != null && o.address)) return xt("", "Unlock the listening wallet first.");
      if (!Dn(B)) return xt("", "Enter a standard mainnet address (it starts with SP).");
      if (B === o.address) return xt("", "That is this listening wallet itself. Enter a different address.");
      e.store.set(ne(o.address), B), xt("Returns will go to that address. You confirm it in the listening wallet before anything is sent.");
    },
    clearReturnAddress: () => {
      o != null && o.address && e.store.set(ne(o.address), ""), e.changed();
    },
    returnFunds: (x) => kn("Check the return in the listening wallet…", async () => {
      if (!la()) throw new Error("Connect your wallet first.");
      if (!(o != null && o.address)) throw new Error("Unlock the listening wallet first.");
      if (mo()) return ko(x);
      const B = Ve();
      if (!B) throw new Error(C() ? "Choose where to send the funds first." : "Link your main wallet first.");
      if (B.kind !== "linked" && ye("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
      if (me().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
      await vo({ mode: x, to: B.to, linked: B.kind === "linked" }), x === "all" && oe(!1), xt(x === "all" ? B.kind === "linked" ? "Returned to your wallet ✓ Paying is off." : "Returned ✓ Paying is off." : "Excess returned ✓ Switch paying back on to continue.");
    })
  }, mn = [], wr = 10, vi = 30 * 6e4;
  let Nn = !1, gs = 0;
  const Ao = (x) => e.now() < gs && (x === "intro" || x === "locked" || x === "link" || x === "fund" && wt()), Yo = () => p || !!u || d || g, Ko = () => {
    mn.length && (mn.length = 0, e.changed());
  };
  async function ir(x) {
    if (!mn.some((B) => B.id === x.id) && !O().some((B) => B.id === x.id) && (mn.push({ ...x, at: e.now() }), mn.length > wr && mn.shift()), Yo() || me().length) {
      const B = mn.length;
      y = `Queued ${B === 1 ? "this song" : B + " songs"}: paid as soon as the wallet is free.`, e.changed();
    }
    await Eo();
  }
  async function Eo() {
    if (!Nn) {
      Nn = !0;
      try {
        for (; mn.length; ) {
          for (; mn.length && e.now() - mn[0].at > vi; ) mn.shift();
          if (!mn.length || Yo() || await dc(mn[0]) === "wait") return;
          mn.shift();
        }
      } finally {
        Nn = !1, e.changed();
      }
    }
  }
  async function dc(x) {
    var B;
    p = !0;
    try {
      await or();
      const m = yr();
      if (m === "loading" || Ao(m)) return "wait";
      if (m !== "ready" || !Z() || !(o != null && o.session) || o.session.playsLeft < 1 || !_) return "done";
      const I = Tt();
      if (I ? O(lt()).some((bt) => Sa.includes(bt.status)) : me().length) return "wait";
      N || (await e.chain.verify(), N = !0);
      const G = I ? lt() : o.address, { balance: X, nonce: ve } = await e.chain.account(G);
      I ? a = { for: G, value: X, at: e.now() } : (i = X, c = e.now());
      const he = await e.chain.owner(Yd, x.song);
      if (he === G || he === o.address || he === k()) return "done";
      const De = await s.request("listening.signPlay", {
        core: Yd,
        song: x.song,
        receipt: x.id,
        fee: Ee().toString(),
        nonce: ve.toString(),
        balance: X.toString(),
        ...I ? { from: "root" } : {}
      }), ze = {
        id: x.id,
        address: G,
        kind: "play",
        core: Yd,
        song: x.song,
        recipient: he,
        amount: "50",
        fee: Ee().toString(),
        nonce: ve.toString(),
        created: e.now(),
        status: "signed",
        raw: De.raw,
        txid: De.txid,
        // Display only: the radio's title and artist for this song, kept with the public history.
        ...x.title ? { title: String(x.title).slice(0, 120) } : {},
        ...x.artist ? { artist: String(x.artist).slice(0, 120) } : {}
      };
      e.validate(ze), D(ze);
      const vt = x.title ? `“${x.title}”${x.artist ? ` by ${x.artist}` : ""}` : `song #${x.song}`;
      try {
        await e.chain.broadcast(De.raw, De.txid), D({ ...ze, status: "pending" }), y = `♪ Paid ${vt}${I ? " from your main credits" : ""}`, $ = "";
      } catch (bt) {
        D({ ...ze, status: xa(bt) ? "failed" : "unknown", note: bt.message, ...xa(bt) ? { raw: void 0 } : {} }), $ = bt.message;
      }
      return o = await zt(s), "done";
    } catch (m) {
      const I = m instanceof Error ? m.message : "payment unavailable";
      return (B = at()) != null && B.player ? (y = "Payment is taking a moment: " + I, "wait") : (y = "This song played free: " + I, "done");
    } finally {
      p = !1, e.changed();
    }
  }
  function ys(x) {
    return !(t != null && t.here) || !["ready", "fund", "over", "locked", "link", "loading"].includes(yr()) || ye("like") ? !1 : (Wo(x), !0);
  }
  async function Wo(x) {
    const B = x.title ? `“${x.title}”` : `song #${x.song}`, m = (wn) => {
      var Ir;
      $ = wn, y = "";
      try {
        (Ir = e.likeFailed) == null || Ir.call(e, x.song);
      } catch {
      }
      e.changed();
    }, I = yt(), G = yr(), X = k(), ve = I && (G === "fund" || G === "over") ? "ready" : G, he = C() ? lt() : X;
    if (ve === "locked") {
      b = { ...x, at: e.now() }, xt(`Unlock to like ${B}. It sends straight after.`);
      return;
    }
    if (ve === "wrong-wallet") return m(_r());
    if (ve === "link") return m("Link the listening wallet to your main wallet first, so your likes count for it.");
    if (C() && ye("standalone")) return m("The listening wallet box needs an update before it can like on its own. Try again shortly.");
    if (ve === "fund") return m("Top up the listening wallet to like: each like or unlike costs 0.0003 STX.");
    if (ve === "over") return m("Return the excess first: the listening wallet holds more than 1 STX.");
    if (I) {
      await So(!0);
      const wn = ft();
      if (sn(wn))
        return e.changed(), m(Tu);
    }
    if (ve !== "ready" || !he) return m("Still checking the listening wallet. Try the heart again in a moment.");
    if (!(o != null && o.session)) return m("Paying is switched off. Switch it on to like from the listening wallet.");
    if (!_) return m("Pay-per-play is running in another tab. Like from that tab.");
    const De = O(lt()).find((wn) => wn.kind === "like" && wn.song === x.song);
    if (De && Sa.includes(De.status))
      return m(`Your last like for ${B} is still on its way. It can change again once it confirms.`);
    if (d) return m("One like at a time: your last one is still being sent.");
    if ((De == null ? void 0 : De.status) === "confirmed" && e.now() - (De.confirmedAt ?? 0) < TC)
      return m(`Your like for ${B} has only just confirmed. Try again in a moment.`);
    let ze;
    g = !0;
    try {
      ze = e.likeState ? (await e.likeState(he, x.song)).by : x.likedBy ?? [];
    } catch {
      ze = x.likedBy;
    } finally {
      g = !1;
    }
    if (!ze) return m(`Could not check ${B} right now. Try the heart again.`);
    const vt = lt(), An = ((De == null ? void 0 : De.status) === "confirmed" && typeof De.liked == "boolean" && e.now() - (De.confirmedAt ?? De.created) < 5 * 6e4 ? De.liked : void 0) ?? ze.includes(vt);
    if (!An && ze.some((wn) => wn !== vt)) return m(C() ? `${B} was liked from another wallet of yours. Unlike it there.` : `${B} was liked from your main wallet${ze.includes(X) ? "" : " or another listening wallet"}. Unlike it there (♥ ON-CHAIN).`);
    await ms({ song: x.song, liked: !An, title: x.title, artist: x.artist });
  }
  async function ms(x) {
    var I, G, X;
    if (d) {
      xt("Still sending your last like. Try again in a moment.");
      return;
    }
    d = !0;
    const B = x.title ? `“${x.title}”${x.artist ? ` by ${x.artist}` : ""}` : `song #${x.song}`, m = e.wait ?? ((ve) => new Promise((he) => setTimeout(he, ve)));
    try {
      xt(`${x.liked ? "Liking" : "Unliking"} ${B}…`);
      const ve = e.now() + 12e4;
      for (; p || (yt() ? O(lt()).some((An) => Sa.includes(An.status)) : me().length); ) {
        if (e.now() > ve) throw new Error("An earlier payment is still confirming. Try the like again shortly.");
        await m(5e3), await or(!0);
      }
      if (!yt() && yr() !== "ready" || (o == null ? void 0 : o.state) !== "unlocked" || !o.session) throw new Error("Paying stopped before the like was sent.");
      const he = lt(), { balance: De, nonce: ze } = await e.chain.account(he);
      if (yt() ? a = { for: he, value: De, at: e.now() } : (i = De, c = e.now()), sn(De)) throw new Error(Tu);
      const vt = await s.request("listening.signLike", {
        song: x.song,
        liked: x.liked,
        fee: Wt().toString(),
        nonce: ze.toString(),
        balance: De.toString()
      }), bt = {
        id: Kd(),
        address: he,
        kind: "like",
        core: 0,
        song: x.song,
        liked: x.liked,
        recipient: "",
        amount: "0",
        fee: Wt().toString(),
        nonce: ze.toString(),
        created: e.now(),
        status: "signed",
        raw: vt.raw,
        txid: vt.txid,
        ...x.title ? { title: String(x.title).slice(0, 120) } : {},
        ...x.artist ? { artist: String(x.artist).slice(0, 120) } : {}
      };
      e.validate(bt), D(bt);
      try {
        await e.chain.broadcast(vt.raw, vt.txid), D({ ...bt, status: "pending" }), y = `${x.liked ? "♥ Liked" : "Unliked"} ${B}`, $ = "";
        try {
          (I = e.likeSent) == null || I.call(e, x.song, x.liked);
        } catch {
        }
      } catch (An) {
        if (D({ ...bt, status: xa(An) ? "failed" : "unknown", note: An.message, ...xa(An) ? { raw: void 0 } : {} }), $ = An.message, xa(An)) try {
          (G = e.likeFailed) == null || G.call(e, x.song);
        } catch {
        }
      }
      o = await zt(s);
    } catch (ve) {
      $ = "Like not sent: " + (ve instanceof Error ? ve.message : "the listening wallet is unavailable");
      try {
        (X = e.likeFailed) == null || X.call(e, x.song);
      } catch {
      }
    } finally {
      d = !1, e.changed(), Eo();
    }
  }
  return { snapshot: cc, refresh: or, onListened: ir, heart: ys, toggleLike: Wo, ...ps };
}
const X2 = ["Connect", "Passkey", "Link & fund", "Listen"], q2 = ["Passkey", "Add 1 STX", "Listen"], Ah = (e) => e ? q2 : X2;
function BC(e) {
  if (e.solo) return MC(e);
  const t = X2.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= t ? s : `Step ${r + 1} of ${t} · ${s}` });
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
function MC(e) {
  const t = q2.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= t ? s : `Step ${r + 1} of ${t} · ${s}` });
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
function _C(e, t) {
  return !t || t.at >= Ah(!!e.solo).length || e.heard || e.step === "wrong-wallet" || e.entries.some((n) => n.kind === "play") || e.creditedTo ? !1 : !(e.step === "locked" && e.linked);
}
const PC = (e) => e && typeof e.player == "string" && Number.isSafeInteger(e.at) && typeof e.signature == "string" ? { player: e.player, at: e.at, signature: e.signature } : null, HC = (e) => typeof e == "string" && e.toLowerCase().includes("asigna");
function Qy(e = typeof window > "u" ? void 0 : window) {
  if (!e) return !1;
  let t = e;
  try {
    const n = e;
    n.top && n.top !== n.self && n.top.location.origin === n.location.origin && (t = n.top);
  } catch {
  }
  return t.LeatherProvider || t.XverseProviders || t.HiroWalletProvider || t.StacksProvider ? !0 : [t.btc_providers, t.webbtc_providers, t.webbtc_stx_providers].some((n) => Array.isArray(n) && n.some((r) => (r == null ? void 0 : r.id) && !HC(r.id)));
}
const UC = {}, OC = {
  mainnet: [
    "https://stacks-node-api.mainnet.stacks.co",
    "https://api.mainnet.hiro.so"
  ],
  testnet: [
    "https://stacks-node-api.testnet.stacks.co",
    "https://api.testnet.hiro.so"
  ]
}, DC = (e) => {
  const t = UC;
  return e === "mainnet" ? t.VITE_STACKS_API_MAINNET : t.VITE_STACKS_API_TESTNET;
}, FC = (e) => `/hiro/${e}`, jC = (e) => e.startsWith("/") && typeof window < "u" ? `${window.location.origin}${e}` : e, RC = (e) => {
  const t = DC(e);
  if (t)
    return [jC(t)];
  const n = OC[e];
  return typeof window < "u" ? [`${window.location.origin}${FC(e)}`, ...n.filter((s) => !s.includes("hiro.so"))] : n;
}, zC = {}, em = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
}, VC = "xtrata.log.enabled", GC = "xtrata.log.level", XC = "xtrata.log.tags", qC = "xtrata.log.dedupe", Ul = (e) => {
  try {
    return typeof localStorage > "u" ? null : localStorage.getItem(e);
  } catch {
    return null;
  }
}, YC = (e) => {
  if (!e)
    return !0;
  const t = e.toLowerCase();
  return t !== "false" && t !== "0" && t !== "off";
}, KC = (e) => {
  if (!e)
    return null;
  const t = e.toLowerCase();
  return t === "debug" || t === "info" || t === "warn" || t === "error" ? t : null;
}, WC = (e) => {
  if (!e)
    return !1;
  const t = e.toLowerCase();
  return t === "true" || t === "1" || t === "on";
}, JC = (e) => {
  if (!e)
    return null;
  const t = e.split(",").map((n) => n.trim().toLowerCase()).filter((n) => n.length > 0);
  return t.length === 0 ? null : t.includes("*") || t.includes("all") ? /* @__PURE__ */ new Set(["*"]) : new Set(t);
}, ZC = () => {
  const e = zC ?? {}, t = Ul(VC) ?? e.VITE_LOG_ENABLED, n = Ul(GC) ?? e.VITE_LOG_LEVEL, r = Ul(XC) ?? e.VITE_LOG_TAGS, s = Ul(qC) ?? e.VITE_LOG_DEDUPE;
  return {
    enabled: YC(t),
    level: KC(n) ?? "warn",
    tags: JC(r),
    dedupe: WC(s)
  };
}, QC = (e, t, n) => !e.enabled || em[n] < em[e.level] ? !1 : !e.tags || e.tags.has("*") ? !0 : e.tags.has(t.toLowerCase()), eT = (e, t, n, r) => {
  const s = ZC();
  if (!QC(s, t, e) || nT(s.dedupe))
    return;
  const o = `[xtrata:${t}] ${n}`, i = console[e] ?? console.log;
  r !== void 0 ? i(o, r) : i(o);
}, tT = /* @__PURE__ */ new Set();
let tm = null;
const nT = (e, t, n, r, s) => (tm !== e && (tT.clear(), tm = e), !1), rT = (e, t, n) => eT("debug", e, t, n), oT = {}, sT = {
  mainnet: "SP2QEZ06AGJ3RKJPBV14SY1V5BBFNAW33D96YPGZF.BNS-V2",
  testnet: null
}, iT = (e) => {
  const t = oT, n = e === "testnet" ? t.VITE_BNSV2_CONTRACT_TESTNET : t.VITE_BNSV2_CONTRACT_MAINNET, r = typeof n == "string" ? n.trim() : "";
  return r ? r.includes(".") ? r : null : sT[e];
}, aT = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/, cT = (e) => {
  if (!e)
    return null;
  const t = e.trim();
  if (!t)
    return null;
  const n = t.toLowerCase();
  return aT.test(n) ? n : null;
}, lT = (e) => e.replace(/\/+$/, ""), uT = (e) => e instanceof Error ? e.message || e.name || "Error" : typeof e == "string" ? e : String(e), nm = (e) => {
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
}, va = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : null, dT = (e) => {
  var a, u;
  let t;
  try {
    t = Nr(AI(e));
  } catch {
    return null;
  }
  const n = va(t);
  if (!n || n.success === !1)
    return null;
  const r = va(n.value), s = va(r == null ? void 0 : r.value), o = va(s == null ? void 0 : s.value);
  if (!o)
    return null;
  const i = nm((a = va(o.name)) == null ? void 0 : a.value), c = nm((u = va(o.namespace)) == null ? void 0 : u.value);
  return !i || !c ? null : cT(`${i}.${c}`);
}, fT = async (e) => {
  const [t, n] = e.contractId.split("."), r = `${lT(
    e.baseUrl
  )}/v2/contracts/call-read/${t}/${n}/get-primary`, s = await fetch(r, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender: e.address,
      arguments: [b2(Z1(e.address))]
    }),
    signal: e.signal
  });
  if (!s.ok)
    throw new Error(`BNS primary lookup failed (${s.status})`);
  const o = await s.json();
  return !(o != null && o.okay) || typeof o.result != "string" ? null : dT(o.result);
}, hT = async (e) => {
  const t = e.address.trim();
  if (!Pa(t))
    return null;
  const n = iT(e.network);
  if (!n)
    return null;
  let r = null;
  for (const s of RC(e.network))
    try {
      return await fT({
        baseUrl: s,
        contractId: n,
        address: t,
        signal: e.signal
      });
    } catch (o) {
      r = o;
    }
  return rT("bns", "Primary BNS name lookup unavailable", {
    address: t,
    network: e.network,
    error: uT(r)
  }), null;
};
function pT(e, t, n = {}) {
  const r = n.retryAfterMs ?? 3e4, s = n.now ?? Date.now, o = /* @__PURE__ */ new Map(), i = (c, a) => {
    a.pending = !0, a.failedAt = void 0, Promise.resolve().then(() => e(c)).then((u) => {
      a.pending = !1, u && (a.name = u, t());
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
const rm = Object.freeze({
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
}), om = Object.freeze({ 139: "melophonic" });
function sm(e, t = "") {
  const n = String(e);
  return Object.hasOwn(rm, n) ? rm[n] : Object.hasOwn(om, n) ? om[n] : t;
}
const im = Object.freeze({ 139: "Subterranean (Extended Mix with Phil Hartnoll)", 312: "Smalltalk", 315: "Entertainment" });
function am(e, t = "") {
  return Object.hasOwn(im, String(e)) ? im[String(e)] : t;
}
const Ec = YL, gT = "Create a prefunded Xtrata radio gift batch", yT = (e) => ({
  domain: gr({ name: Ht(Xp), version: Ht("1"), "chain-id": Fn(1) }),
  message: gr({
    purpose: Ht(gT),
    creator: Ht(e.creator),
    count: Fn(e.count),
    amount: Fn(BigInt(e.amount)),
    label: Ht(e.label),
    issued: Fn(e.issued),
    ...e.player ? { player: Ht(e.player) } : {}
  })
}), Y2 = (e, t, n = oo) => Ln + BigInt(e) * Xn(n) + (t ? ld : 0n), mT = (e, t = oo) => Number((Gp - Ln - (e ? ld : 0n)) / Xn(t)), K2 = (e, t) => BigInt(e) * (t + Iu);
function wT(e, t, n, r = oo) {
  const s = n ? ld : 0n, o = t > Ln + s ? t - Ln - s : 0n, i = Number(o / Xn(r));
  return {
    plays: i,
    /** Of one copy: what goes to song holders, and what is network fee, if all its plays are used. */
    holders: BigInt(i) * $u,
    fees: BigInt(i) * r,
    reserve: Ln,
    float: s,
    /** Network fee the treasury spends sending the copy (or refunding it). */
    sendFee: Iu,
    perCopy: t + Iu,
    total: K2(e, t)
  };
}
const bT = (e) => e >= P2 && e <= Gp, ST = 90, cm = [30, 90], xT = "Extend my prefunded Xtrata radio gift batches; no spending permission", vT = (e) => ({
  domain: gr({ name: Ht(Xp), version: Ht("1"), "chain-id": Fn(1) }),
  message: gr({ purpose: Ht(xT), creator: Ht(e.creator), batch: Ht(e.batch), days: Fn(e.days), issued: Fn(e.issued) })
}), _c = [
  { id: "diamond", name: "Diamond", min: 1e3, mark: "◆" },
  { id: "gold", name: "Gold", min: 500, mark: "★" },
  { id: "silver", name: "Silver", min: 250, mark: "✦" },
  { id: "bronze", name: "Bronze", min: 100, mark: "●" },
  { id: "classic", name: "Classic", min: 0, mark: "♪" }
], Ol = (e) => typeof e == "string" && _c.some((t) => t.id === e), Ui = (e) => _c.find((t) => t.id === e), kT = (e) => _c.find((t) => e >= t.min) ?? _c[_c.length - 1];
function AT(e, t = oo) {
  return kT(e <= Ln ? 0 : Number((e - Ln) / Xn(t)));
}
const W2 = [
  { tier: "diamond", plays: 1e3, count: 5 },
  { tier: "gold", plays: 500, count: 10 },
  { tier: "silver", plays: 250, count: 20 },
  { tier: "bronze", plays: 100, count: 100 },
  { tier: "classic", plays: 50, count: 865 }
], ET = "1000 Players";
function qp(e = Ec) {
  const t = [];
  for (const n of W2) {
    const r = Y2(n.plays, !1);
    for (let s = n.count; s > 0; s -= e) {
      const o = Math.min(s, e), i = t.length + 1;
      t.push({ n: i, tier: n.tier, plays: n.plays, count: o, label: `${ET} ${String(i).padStart(2, "0")}`, amount: r, deposit: K2(o, r) });
    }
  }
  return t;
}
const Yp = (e = qp()) => ({
  batches: e.length,
  players: e.reduce((t, n) => t + n.count, 0),
  deposit: e.reduce((t, n) => t + n.deposit, 0n),
  tiers: W2.map((t) => ({ id: t.tier, plays: t.plays, count: t.count }))
}), $T = 23 * 36e5, lm = (e) => ["todo", "unpaid", "confirming", "touched", "live"].indexOf(e);
function IT(e, t) {
  const n = e.view;
  return (n == null ? void 0 : n.status) === "live" ? n.copies.waiting === e.count ? "live" : "touched" : e.txid ? "confirming" : t - e.at < $T ? "unpaid" : "todo";
}
function LT(e, t, n) {
  var c;
  const r = t.filter((a) => a.label === e.label && a.player === null && a.count === e.count && a.amount === e.amount.toString() && a.codes.length === e.count).map((a) => ({ b: a, state: IT(a, n) })).filter((a) => a.state !== "todo").sort((a, u) => lm(u.state) - lm(a.state) || u.b.at - a.b.at), s = r[0];
  if (!s) return { step: e, state: "todo", extras: 0, detail: "not made yet" };
  const o = (c = s.b.view) == null ? void 0 : c.copies, i = s.state === "live" ? `live · all ${e.count} waiting to be claimed` : s.state === "touched" ? `live, but only ${(o == null ? void 0 : o.waiting) ?? 0} of ${e.count} still waiting (${(o == null ? void 0 : o.claimed) ?? 0} claimed)` : s.state === "confirming" ? "paid · waiting for the payment to confirm" : "made · links saved · not paid yet";
  return { step: e, state: s.state, batch: s.b, extras: r.length - 1, detail: s.b.error ? `${i} (${s.b.error})` : i };
}
function um(e, t, n = qp()) {
  var u;
  const r = n.map((p) => LT(p, e, t)), s = [];
  for (const p of r)
    p.extras && s.push(`Batch ${p.step.n} was made more than once. The extra ${p.extras === 1 ? "one is" : "ones are"} not part of the drop: leave ${p.extras === 1 ? "it" : "them"} unpaid, or if paid the money comes back when the copies run out.`), p.state === "touched" && s.push(`Batch ${p.step.n} has copies that are no longer waiting, so the wall would come up short.`);
  const o = r.every((p) => p.state === "live"), i = o ? r.flatMap((p) => p.batch.codes) : [], c = Yp(n).players;
  o && new Set(i).size !== c && s.push(`The links do not add up: ${new Set(i).size} different links for ${c} players.`);
  const a = o && new Set(i).size === c;
  return { steps: r, next: ((u = r.find((p) => p.state === "todo")) == null ? void 0 : u.step) ?? null, done: r.filter((p) => p.state === "live").length, ready: a, codes: a ? i : [], problems: s };
}
function CT(e, t = qp()) {
  const n = e;
  if (!n || typeof n.total != "number") return { ok: !1, text: "The wall could not be read just now." };
  const r = Yp(t);
  if (n.total === 0) return { ok: !1, text: "The wall is empty: nothing is loaded." };
  const s = n.total - (n.free ?? 0) - (n.held ?? 0) - (n.claimed ?? 0), o = r.tiers.map((u) => {
    var d;
    const p = (d = n.tiers) == null ? void 0 : d.find((g) => g.plays === u.plays);
    return { ...u, got: (p == null ? void 0 : p.total) ?? 0 };
  }), i = o.map((u) => `${u.got} ${Ui(u.id).name}`).join(", "), c = (n.tiers ?? []).filter((u) => !r.tiers.some((p) => p.plays === u.plays)), a = n.total === r.players && s === 0 && !!n.tiers && o.every((u) => u.got === u.count) && c.length === 0;
  return a ? { ok: a, text: `The wall holds ${n.total.toLocaleString("en-GB")} players: ${i}. ${n.claimed ?? 0} claimed so far${n.state === "paused" ? " · PAUSED" : ""}.` } : { ok: a, text: `The wall is not the 1,000 yet: ${n.total.toLocaleString("en-GB")} spots${n.tiers ? ` (${i}${c.length ? `, and ${c.reduce((u, p) => u + p.total, 0)} of another size` : ""})` : ""}${s ? `, ${s} no longer available` : ""}.` };
}
const dm = 1800, Wd = /* @__PURE__ */ new Map();
async function J2(e) {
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
function TT(e, t, n, r, s) {
  const o = document.createElement("button");
  return o.type = "button", o.className = r, o.dataset.feedback = e, (() => {
    const c = Wd.get(e), a = !!c && c.until > Date.now();
    o.textContent = a ? c.label : t, o.classList.toggle("is-done", a && c.ok), o.classList.toggle("is-failed", a && !c.ok);
  })(), o.onclick = async () => {
    const c = await n();
    if (c) {
      Wd.set(e, { ...c, until: Date.now() + dm });
      for (const a of document.querySelectorAll("button[data-feedback]"))
        a.dataset.feedback === e && (a.textContent = c.label, a.classList.remove("is-done", "is-failed", "is-pop"), a.offsetWidth, a.classList.add(c.ok ? "is-done" : "is-failed", "is-pop"));
      setTimeout(() => {
        Wd.delete(e), s();
      }, dm + 50);
    }
  }, o;
}
const zr = (e, t, n, r, s) => TT(e, t, async () => await J2(n()) ? { label: "Copied ✓", ok: !0 } : { label: "Copy failed", ok: !1 }, r, s);
function Nu() {
  var t;
  const e = window.XtrataRadioConnectStacks;
  e ? e() : (t = document.getElementById("radio-wallet-connect")) == null || t.click();
}
const Ei = "xtrata.radio.gift.incoming.v1", fm = (e) => "xtrata.radio.gift.mine.v1:" + e, hm = (e) => "xtrata.radio.gift.batches.v1:" + e, _e = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, _n = (e, t, n = "") => {
  const r = _e("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, xc = (e, t) => {
  const n = document.createElement("option");
  return n.textContent = e, n.value = t, n;
}, Cr = (e) => eo(e).replace(/\.?0+$/, "");
function NT(e) {
  let t = null;
  const n = (E) => [5e3, 1e4, 2e4, 3e4][E] ?? 6e4, r = (() => {
    try {
      const E = new URL(location.href), K = new URLSearchParams(E.hash.slice(1)).get("gift") ?? E.searchParams.get("gift");
      return K !== null && (E.searchParams.delete("gift"), history.replaceState(null, "", E.pathname + (E.search || ""))), Vy(K) ? K : null;
    } catch {
      return null;
    }
  })(), s = (() => {
    try {
      const E = JSON.parse(e.store.get(Ei) || "null");
      return Vy(E == null ? void 0 : E.code) ? E.code : null;
    } catch {
      return null;
    }
  })(), o = r ?? s;
  if (o) {
    t = { code: o }, e.store.set(Ei, JSON.stringify({ code: o, at: e.now() }));
    let E = 0;
    const K = () => fetch("/radio/gift/status", { method: "POST", headers: { "content-type": "application/json" }, cache: "no-store", body: JSON.stringify({ code: o }), signal: AbortSignal.timeout(15e3) }).then(async (re) => {
      const W = await re.json().catch(() => ({}));
      if (re.status === 404) {
        e.store.set(Ei, null), t = { ...t, error: (W == null ? void 0 : W.error) || "That gift link is not valid." }, e.changed();
        return;
      }
      if (!re.ok) throw new Error("busy");
      const fe = W;
      t = { ...t, view: fe, retry: void 0 }, ["claimed", "expired", "refunding", "refunded"].includes(fe.status) && e.store.set(Ei, null), e.changed();
    }).catch(() => {
      !t || t.view || (t = { ...t, retry: { text: "Still looking up your gift… the network is slow, trying again." } }, e.changed(), setTimeout(() => void K(), n(E++)));
    });
    K();
  }
  const i = () => !!(t != null && t.view) && t.view.status === "live" && !t.done, c = () => {
    const E = t == null ? void 0 : t.view;
    return !(E != null && E.player) || !i() ? null : { player: E.player, from: d(E), plays: Sc(BigInt(E.amount)) };
  }, a = () => {
    const E = t == null ? void 0 : t.view;
    return !E || E.player || !i() ? null : { plays: Sc(BigInt(E.amount)), from: E.from ? e.who(E.from) : null };
  }, u = () => {
    const E = t == null ? void 0 : t.code;
    if (!E) return [];
    const K = `${location.origin}${location.pathname}#gift=${E}`;
    return [zr("gift-pass-on", "Copy the link to pass on", () => K, "primary", e.changed)];
  }, p = () => {
    t = null, e.store.set(Ei, null), e.changed();
  }, d = (E) => E.from ? e.who(E.from) : E.label ? `Xtrata Radio · ${E.label}` : "Xtrata Radio";
  let g = {};
  const b = (E) => {
    if (g.box) return g.box;
    const K = _e("div", "", "ppp-gift-check");
    g.box = K;
    const re = () => {
      const W = window.turnstile;
      !W || g.rendered || (g.rendered = !0, W.render(K, { sitekey: E, callback: (fe) => {
        g.token = fe, e.changed();
      }, "expired-callback": () => {
        g.token = void 0;
      } }));
    };
    if (window.turnstile) re();
    else {
      const W = document.createElement("script");
      W.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit", W.async = !0, W.onload = re, document.head.append(W);
    }
    return K;
  }, v = (E) => {
    queueMicrotask(() => void E());
  };
  let y;
  async function $(E) {
    var W, fe, we, Je, Ge, st, rn, Ke, Tt;
    if (!t || t.claiming || !E.listening) return;
    const K = !!((W = t.view) != null && W.player);
    if (K && !E.root) return;
    t.claiming = !0, t.error = void 0, (fe = e.claiming) == null || fe.call(e, !0), e.changed();
    const re = async (qt) => {
      const Ut = await fetch("/radio/gift/claim", {
        method: "POST",
        headers: { "content-type": "application/json" },
        cache: "no-store",
        signal: AbortSignal.timeout(3e4),
        body: JSON.stringify({ code: t.code, turnstile: g.token, ...qt })
      });
      return { res: Ut, r: await Ut.json().catch(() => ({})) };
    };
    try {
      let qt = 0, Ut = E.listening, Tn;
      if (K) {
        const pn = Number((we = await e.json("/radio/gift/slots?root=" + encodeURIComponent(E.root))) == null ? void 0 : we.next);
        if (!Number.isSafeInteger(pn) || pn < 1) throw new Error("Could not pick a wallet number for this album. Try again.");
        qt = pn;
        for (let mo = 0; ; mo++) {
          const wo = await e.album.bind(qt);
          if (Ut = wo.address, Tn = await re({ wallet: Ut, binding: wo }), Tn.res.status === 409 && /just taken/.test(((Je = Tn.r) == null ? void 0 : Je.error) || "") && mo < 5) {
            qt += 1;
            continue;
          }
          break;
        }
      } else Tn = await re({ wallet: Ut });
      const { res: yn, r: zn } = Tn;
      if (yn.status === 503 && /sending another gift/.test((zn == null ? void 0 : zn.error) || "")) {
        t.waiting = !0, (Ge = e.claiming) == null || Ge.call(e, !0), clearTimeout(y), y = setTimeout(() => {
          t && (t.waiting = !1, e.changed());
        }, 12e3);
        return;
      }
      if (!yn.ok) {
        const pn = String((zn == null ? void 0 : zn.error) || "");
        if (yn.status === 404 || yn.status === 410 || yn.status === 409 && /already had a gift|brand-new|already have this album/.test(pn))
          throw e.store.set(Ei, null), new Error(pn || "This gift cannot be opened.");
        if (yn.status === 429 || yn.status === 403 || yn.status === 400 && !/wallet number/i.test(pn)) throw new Error(pn || `Could not open the gift (${yn.status}).`);
        const wo = /topping up/.test(pn) ? "Your gift is waiting for the gift fund to be topped up. It arrives by itself once it is: you can leave this page open." : /not paid for yet/.test(pn) ? "Your gift is waiting for its sender’s payment to confirm. It arrives by itself once it does." : /being sent to another wallet/.test(pn) ? "Your gift is busy for a moment. Checking again…" : "Still sending your gift… the network is slow, trying again.";
        throw Object.assign(new Error(wo), { retry: !0, slow: /topping up|not paid for yet/.test(pn) });
      }
      t.done = !0, e.store.set(Ei, null), K ? await e.album.arrived(qt, Ut, zn.txid, BigInt(zn.amount)) : e.giftSent(zn.txid, BigInt(zn.amount));
    } catch (qt) {
      const Ut = qt, Tn = Ut.name === "TypeError" || Ut.name === "AbortError" || Ut.name === "TimeoutError" || /wallet number/i.test(Ut.message);
      if (Ut.retry || Tn) {
        const yn = t.tries ?? 0;
        t.tries = yn + 1, t.retry = { text: Ut.retry ? Ut.message : "Still sending your gift… the network is slow, trying again." }, (st = e.claiming) == null || st.call(e, !0), clearTimeout(y), y = setTimeout(() => {
          t && (t.retry = void 0, e.changed());
        }, Ut.slow ? 6e4 : n(yn));
      } else
        t.error = Ut.message, (rn = e.claiming) == null || rn.call(e, !1);
      g.token = void 0;
      try {
        (Tt = (Ke = window.turnstile) == null ? void 0 : Ke.reset) == null || Tt.call(Ke, g.box);
      } catch {
      }
    } finally {
      t.claiming = !1, e.changed();
    }
  }
  let U = null;
  function R(E) {
    if (!E.listening || !E.depositPending || E.step !== "fund")
      return U = null, [];
    if (!U || U.wallet !== E.listening || e.now() - U.at > 3e4) {
      const re = E.listening;
      U = { ...(U == null ? void 0 : U.wallet) === re ? U : {}, wallet: re, at: e.now() }, e.json("/radio/gift/for?wallet=" + encodeURIComponent(re)).then((W) => {
        var fe, we;
        (U == null ? void 0 : U.wallet) === re && (U.state = (fe = W == null ? void 0 : W.gift) == null ? void 0 : fe.state, U.problem = ((we = W == null ? void 0 : W.gift) == null ? void 0 : we.problem) ?? null, e.changed());
      }).catch(() => {
      });
    }
    if (!(U.state === "sending" && U.problem)) return [];
    const K = _e("p", "🎁 Your gift is taking a little longer than usual to go out. It is retried automatically: no need to do anything.", "ppp-warn");
    return K.title = `Network reply: ${U.problem}`, [K];
  }
  function A(E, K, re = !1) {
    var st, rn;
    const W = K.player, fe = BigInt(K.amount), we = re ? [] : [_e("p", `🎁 ${d(K)} sent you “${W.title}”${W.subtitle ? ` by ${W.subtitle}` : ""}: ${Br(W).length} ${Br(W).length === 1 ? "song" : "songs"} and ${Sc(fe).toLocaleString()} plays of on-chain music.`, "ppp-gift")];
    if (!(!!E.root && ["fund", "ready", "over", "link"].includes(E.step))) {
      if (re) return we;
      if (we.push(_e("p", E.step === "intro" ? "Tap below and use your face or fingerprint. Your album arrives in a few seconds." : E.step === "locked" ? "Unlock your player and the album arrives." : "Open your player and the album arrives.", "ppp-mute")), E.step === "intro") {
        const Ke = document.createElement("details");
        Ke.className = "ppp-how";
        const Tt = document.createElement("summary");
        Tt.textContent = "How does this work?", Ke.append(Tt, _e("p", "Your device makes a passkey: a private key that never leaves it, and that works as your wallet on Stacks. Each album goes into its own numbered wallet under that passkey, so you can keep as many albums as you like.", "ppp-mute")), we.push(Ke);
      }
      return we;
    }
    if (E.walletCannotAlbums)
      return we.push(_e("p", "The listening wallet box is still updating. The album arrives as soon as it has: reload in a few minutes.", "ppp-warn")), we;
    const Ge = (rn = (st = E.gate) == null ? void 0 : st.gifts) == null ? void 0 : rn.turnstileSiteKey;
    return Ge && !g.token ? we.push(_e("p", "One quick check and it is yours:", "ppp-mute"), b(Ge)) : !t.claiming && !t.error && !t.waiting && !t.retry && v(() => $(E)), we.push(...M(E, "Sending your album…")), we;
  }
  function M(E, K) {
    const re = [];
    return t.claiming || t.waiting ? re.push(_e("p", t.waiting ? "Another gift is on its way out first. Yours is next…" : K, "ppp-cyan")) : t.retry && re.push(_e("p", t.retry.text, "ppp-warn"), _n("Try now", () => {
      clearTimeout(y), t.retry = void 0, $(E);
    }, "quiet")), t.error && /already have this album/i.test(t.error) ? re.push(_e("p", "You already have this album: it is in My albums. This copy is still free, so pass it on to a friend who would love it.", "ppp-mute"), ...u(), _n("Forget this gift link here", p, "quiet")) : t.error && re.push(_e("p", t.error, "ppp-bad"), _n("Try again", () => {
      t.error = void 0, $(E);
    })), re;
  }
  const H = (E) => {
    var K;
    return !!t && !t.done && !t.error && i() && !!E.listening && // A claim that is running (or waiting its turn, or retrying) is always a gift on its way, even for a wallet that
    // is already linked or has history: it is receiving the gift right now, so it must not read as empty.
    (!!(t.claiming || t.waiting || t.retry) || !E.linked && !E.creditedTo && (E.createdHere || E.brandNew || !!((K = t.view) != null && K.player)) && (E.balance ?? 0n) === 0n && !E.entries.length);
  };
  function Q(E, K = {}) {
    var Ut, Tn, yn, zn;
    const re = R(E);
    if (!t || ["off", "elsewhere"].includes(E.step)) return re;
    const W = t.view;
    if (t.error && !W) return [_e("p", `🎁 ${t.error}`, "ppp-warn")];
    if (!W) return [_e("p", t.retry ? `🎁 ${t.retry.text}` : "🎁 Checking your gift…", t.retry ? "ppp-warn" : "ppp-mute")];
    if (t.done) return re;
    if (W.status === "claimed" || W.status === "claiming") return [_e("p", "🎁 This gift link has already been used.", "ppp-mute")];
    if (["expired", "refunding", "refunded"].includes(W.status)) return [_e("p", "🎁 This gift link has expired.", "ppp-mute")];
    if (W.status === "pending-deposit") return [_e("p", `🎁 ${d(W)} is still sending this gift. Check back in a few minutes.`, "ppp-warn")];
    if (W.player) return [...A(E, W, !!K.bare), ...re];
    const fe = !!E.listening && (!(E.createdHere || E.brandNew) || !!E.linked || !!E.creditedTo || (E.balance ?? 0n) > 0n || E.entries.length > 0), we = fe ? ((Ut = e.claimNew) == null ? void 0 : Ut.call(e, E)) ?? null : null, Je = we ? ((Tn = e.replaceOld) == null ? void 0 : Tn.call(e, E)) ?? null : null;
    if (we && Je)
      return [
        _e("p", "🎁 A free player is waiting, and this device already has a player you made before. Replace the old one to end up with a single player that has 24 backup words: its balance is sent back first, then it is removed from this device. Or keep both as two separate players.", "ppp-mute"),
        _n("Replace my old player", Je, "primary"),
        _n("Keep both players", we, "quiet"),
        _n("Not now", p, "quiet")
      ];
    if (we)
      return [
        _e("p", "🎁 This device already has a player you made before. You can claim this free one as a new, separate player with its own passkey. Your existing player, and anything in it, stays exactly as it is; you can switch between them with “Use a different listening wallet”.", "ppp-mute"),
        _n("Claim it as a new player", we, "primary"),
        _n("Not now", p, "quiet")
      ];
    if (fe)
      return [_e("p", "🎁 You already have a player, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...u(), _n("Forget this gift link here", p, "quiet")];
    const Ge = BigInt(W.amount), st = Sc(Ge).toLocaleString(), rn = _e(
      "p",
      `🎁 ${d(W)} sent you ${Cr(Ge)} STX of on-chain music: about ${st} paid plays.`,
      "ppp-gift"
    ), Ke = K.bare ? [] : [rn], Tt = !!E.listening && (E.createdHere || E.brandNew) && !E.linked && !E.creditedTo && E.step === "fund" && (E.balance ?? 1n) === 0n && !E.depositPending && !E.entries.length, qt = (zn = (yn = E.gate) == null ? void 0 : yn.gifts) == null ? void 0 : zn.turnstileSiteKey;
    return Tt ? (qt && !g.token ? Ke.push(_e("p", "One quick check and it is yours:", "ppp-mute"), b(qt)) : !t.claiming && !t.error && !t.waiting && !t.retry && v(() => $(E)), Ke.push(...M(E, "Sending your gift…"))) : E.step === "intro" ? K.bare || Ke.push(_e("p", "Tap below and use your face or fingerprint. Your gift arrives in a few seconds.", "ppp-mute")) : E.listening && E.linked ? Ke.push(_e("p", "You already have a player linked to your Stacks wallet, so this free one is for someone new. Know a friend who loves music? Pass it on and bring them in.", "ppp-mute"), ...u(), _n("Forget this gift link here", p, "quiet")) : E.listening && (E.balance ?? 0n) > 0n && Ke.push(_e("p", "Your player already has plays, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...u(), _n("Forget this gift link here", p, "quiet")), Ke;
  }
  async function ie(E, K, re) {
    var W;
    try {
      const fe = await e.json("/radio/gift/for?wallet=" + encodeURIComponent(E));
      if ((W = fe == null ? void 0 : fe.gift) != null && W.returnTo) return { ok: !0, funder: fe.gift.returnTo, txId: fe.gift.txid ?? void 0, amount: fe.gift.amount, distinct: 1 };
    } catch {
      if (re) return { ok: !1 };
    }
    return K();
  }
  const ee = _e("div", "", "ppp-gift-fold");
  let q = 250000n, S = "", T = "";
  const F = (E) => {
    try {
      const K = JSON.parse(e.store.get(fm(E)) || "[]");
      return Array.isArray(K) ? K : [];
    } catch {
      return [];
    }
  }, L = (E, K) => e.store.set(fm(E), JSON.stringify(K.slice(0, 50)));
  async function V(E) {
    const K = F(E);
    for (const re of K)
      if (!(re.view && ["claimed", "refunded", "expired"].includes(re.view.status)))
        try {
          re.view = !re.view || re.view.status === "pending-deposit" ? await e.json("/radio/gift/confirm", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: re.id, ...re.txid ? { txid: re.txid } : {} }) }) : await e.json("/radio/gift?id=" + re.id), re.error = void 0;
        } catch (W) {
          re.error = W.message;
        }
    L(E, K), e.changed();
  }
  async function J(E) {
    if (S) return;
    S = "Starting your gift…", T = "", e.changed();
    let K = null;
    try {
      K = await e.json("/radio/gift/create", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ gifter: E, amount: q.toString() }) });
      const re = F(E);
      re.unshift({ id: K.id, code: K.code, amount: q.toString(), at: e.now() }), L(E, re), S = "Approve the gift in your wallet…", e.changed();
      const W = await e.pay(E, K.depositTo, BigInt(K.deposit), K.memo), fe = F(E), we = fe.find((Je) => Je.id === K.id);
      we && (we.txid = W, we.view = { status: "pending-deposit", amount: q.toString(), source: "friend", from: E, label: "", expires: 0 }), L(E, fe), T = "Sent ✓ Your link works as soon as the payment confirms (a few minutes).", V(E);
    } catch (re) {
      T = re.message || "Not sent.";
    } finally {
      S = "", e.changed();
    }
  }
  const Te = (E) => "xtrata.radio.gift.players.v1:" + E, Me = (E) => {
    try {
      const K = JSON.parse(e.store.get(Te(E)) || "[]");
      return Array.isArray(K) ? K.filter((re) => re && /^[0-9a-f]{16}$/.test(re.id)) : [];
    } catch {
      return [];
    }
  };
  async function Re(E, K) {
    var re;
    if (!S) {
      S = "Checking the player…", T = "", e.changed();
      try {
        const W = K.tracks.split(/[\s,]+/).filter(Boolean).map((Ke) => Number(Ke.replace(/^#/, ""))), fe = (K.explicit ?? "").split(/[\s,]+/).map((Ke) => Ke.replace(/^#/, "")).filter(Boolean).map(Number), we = H2({ title: K.title.trim(), subtitle: K.subtitle.trim(), tracks: W, cover: (re = K.cover) != null && re.trim() ? Number(K.cover.trim().replace(/^#/, "")) : null, ...fe.length ? { explicit: fe } : {} });
        S = "Sign in your wallet…", e.changed();
        const Je = { admin: E, hash: U2(we), issued: e.now() }, Ge = await e.sign(E, JL(Je));
        S = "Making the player…", e.changed();
        const st = await e.json("/radio/gift/player", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ definition: we, request: Je, signature: Ge }) }), rn = Me(E).filter((Ke) => Ke.id !== st.id);
        rn.unshift({ id: st.id, title: st.title, tracks: st.tracks }), e.store.set(Te(E), JSON.stringify(rn.slice(0, 30))), T = `${st.existing ? "That player already exists" : "Player made"} ✓ “${st.title}” · ${st.tracks} songs. Pick it below for a batch.`;
      } catch (W) {
        T = W.message || "Not made.";
      } finally {
        S = "", e.changed();
      }
    }
  }
  const N = (E, K) => qL(E || location.origin + "/radio.html", K), _ = (E) => {
    try {
      const K = JSON.parse(e.store.get(hm(E)) || "[]");
      return Array.isArray(K) ? K.filter((re) => re && /^[0-9a-f]{16}$/.test(re.id) && Array.isArray(re.codes)) : [];
    } catch {
      return [];
    }
  }, se = (E, K) => e.store.set(hm(E), JSON.stringify([...K.filter((re) => re.codes.length), ...K.filter((re) => !re.codes.length)].slice(0, 80))), $e = (E) => !!E.view && E.view.status === "live" && E.view.copies.waiting + E.view.copies.claiming + E.view.copies.refunding === 0, Se = (E, K) => e.json(E, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(K) });
  let Le = 0;
  async function Ae(E) {
    const K = _(E);
    for (const W of K)
      if (!$e(W))
        try {
          W.view = !W.view || W.view.status === "pending-deposit" ? await Se("/radio/gift/batch/confirm", { id: W.id, ...W.txid ? { txid: W.txid } : {} }) : await e.json("/radio/gift/batch?id=" + W.id), W.error = void 0;
        } catch (fe) {
          W.error = fe.message;
        }
    try {
      const W = await e.json("/radio/gift/batches?creator=" + encodeURIComponent(E));
      for (const fe of (W == null ? void 0 : W.batches) ?? []) {
        const we = K.find((Je) => Je.id === fe.id);
        if (we) {
          we.error || (we.view = fe);
          continue;
        }
        K.push({ id: fe.id, codes: [], count: fe.count, amount: fe.amount, label: fe.label, player: fe.player, depositTo: "", deposit: fe.deposit, memo: fe.memo, at: 0, view: fe });
      }
    } catch {
    }
    const re = /* @__PURE__ */ new Map();
    for (const W of _(E)) (!re.has(W.id) || W.codes.length > re.get(W.id).codes.length) && re.set(W.id, W);
    for (const W of K) {
      const fe = re.get(W.id);
      fe ? re.set(W.id, { ...fe, view: W.view ?? fe.view, error: W.error, txid: fe.txid ?? W.txid, codes: fe.codes.length >= W.codes.length ? fe.codes : W.codes, depositTo: fe.depositTo || W.depositTo }) : re.set(W.id, W);
    }
    se(E, [...re.values()]), e.changed();
  }
  async function Ee(E, K) {
    const re = _(E).find((W) => W.id === K);
    if (!(!re || !re.depositTo || S)) {
      S = "Approve the payment in your wallet…", T = "", e.changed();
      try {
        const W = await e.pay(E, re.depositTo, BigInt(re.deposit), re.memo), fe = _(E), we = fe.find((Je) => Je.id === K);
        we && (we.txid = W), se(E, fe), T = "Paid ✓ Your links work as soon as the payment confirms (a few minutes).", S = "", Ae(E);
      } catch (W) {
        T = `${/cancel/i.test(W.message) ? "Payment cancelled." : W.message || "Not paid."} Your links are saved below. Tap Pay now when you are ready.`;
      } finally {
        S = "", e.changed();
      }
    }
  }
  async function ye(E, K, re, W) {
    if (S) return;
    if (!K.ok) {
      T = K.reason, e.changed();
      return;
    }
    S = "Sign in your wallet…", T = "", e.changed();
    let fe = null;
    try {
      const we = { creator: E, count: K.count, amount: K.amount.toString(), label: re, issued: e.now(), ...W ? { player: W } : {} }, Je = await e.sign(E, yT(we));
      S = "Making your links…", e.changed(), fe = await Se("/radio/gift/batch", { request: we, signature: Je });
      const Ge = _(E);
      Ge.unshift({ id: fe.id, codes: fe.codes, count: K.count, amount: fe.amount, label: re, player: W ?? null, depositTo: fe.depositTo, deposit: fe.deposit, memo: fe.memo, at: e.now() }), se(E, Ge);
    } catch (we) {
      T = we.message || "Not made.", S = "", e.changed();
      return;
    }
    S = "", e.changed(), await Ee(E, fe.id);
  }
  async function le(E, K, re) {
    if (!S) {
      S = "Sign in your wallet (nothing is spent)…", T = "", e.changed();
      try {
        const W = { creator: E, batch: K, days: re, issued: e.now() }, fe = await e.sign(E, vT(W));
        S = "Extending…", e.changed();
        const we = await Se("/radio/gift/batch/extend", { request: W, signature: fe }), Je = _(E);
        for (const Ge of (we == null ? void 0 : we.batches) ?? []) {
          const st = Je.find((rn) => rn.id === Ge.id);
          st && (st.view = Ge, st.error = void 0);
        }
        se(E, Je), T = we != null && we.extended ? `Extended ✓ ${we.extended === 1 ? "That batch has" : `${we.extended} batches have`} ${re} more days.` : "There was nothing live to extend.";
      } catch (W) {
        T = /cancel/i.test(W.message || "") ? "Cancelled. Nothing changed." : W.message || "Not extended.";
      } finally {
        S = "", e.changed();
      }
    }
  }
  const Ze = (E) => Math.max(0, Math.ceil((E - e.now()) / 864e5));
  function z(E, K) {
    const re = K.filter((we) => {
      var Je;
      return ((Je = we.view) == null ? void 0 : Je.status) === "live" && we.view.copies.waiting > 0;
    });
    if (!re.length) return null;
    const W = Math.min(...re.map((we) => we.view.expires)), fe = _e("p", "", "ppp-batch-extend");
    fe.append(_e("span", `${re.length} live ${re.length === 1 ? "batch" : "batches"} · the first runs out in ${Ze(W)} days. Extend ${re.length === 1 ? "it" : "them all"}: `));
    for (const we of cm) {
      const Je = _n(`+${we} days`, () => void le(E, "all", we), "tiny");
      Je.disabled = !!S, fe.append(Je);
    }
    return fe;
  }
  const k = () => O(!!yt.value, ft.value, Wt.value);
  function O(E, K, re) {
    const W = K === "max" ? mT(E) : Number(K), fe = Y2(W, E), we = Number(re);
    return !Number.isInteger(we) || we < 1 || we > Ec ? { ok: !1, reason: `Make 1 to ${Ec} copies at a time.`, album: E, plays: W, amount: fe, count: we } : bT(fe) ? { ok: !0, reason: "", album: E, plays: W, amount: fe, count: we, bill: wT(we, fe, E) } : { ok: !1, reason: "Each copy must be 0.01 to 1 STX.", album: E, plays: W, amount: fe, count: we };
  }
  const D = () => {
    var E;
    return ((E = e.batchDays) == null ? void 0 : E.call(e)) ?? ST;
  }, Z = (E = k()) => {
    if (!E.ok) return E.reason;
    const K = E.bill;
    return `Each copy: ${E.plays.toLocaleString()} paid plays (${Cr(K.holders)} to song holders, ${Cr(K.fees)} network fees)${E.album ? `, ${Cr(K.float)} for the album’s likes` : ""}, ${Cr(K.reserve)} kept so a listener can return what is left, + ${Cr(K.sendFee)} to send it = ${Cr(K.perCopy)} STX. ${E.count} copies = ${Cr(K.total)} STX, paid now in one payment. Copies nobody claims within ${D()} days come back to you, and you can extend that at any time.`;
  }, oe = (E, K) => K.codes.map((re) => N(E, re)), me = _e("input");
  me.type = "range", me.min = String(P2), me.max = String(Gp), me.step = "10000", me.value = String(q), me.setAttribute("aria-label", "Gift amount");
  const Ne = _e("p", "", "ppp-gift-amount"), de = _n("", () => {
    const E = e.main();
    E && J(E);
  }, "primary"), te = () => {
    Ne.textContent = je(), de.textContent = `Gift ${Cr(q)} STX`;
  };
  me.oninput = () => {
    q = BigInt(me.value), te();
  };
  const je = () => `${Cr(q)} STX · about ${Sc(q).toLocaleString()} paid plays · you pay ${Cr(q + Iu)} STX with the network fee`;
  te();
  const et = _e("input");
  et.maxLength = 60, et.placeholder = "Title, e.g. Proof of Sound", et.setAttribute("aria-label", "Player title");
  const Rt = _e("input");
  Rt.maxLength = 80, Rt.placeholder = "Artist (optional)", Rt.setAttribute("aria-label", "Player subtitle");
  const it = _e("textarea");
  it.rows = 3, it.placeholder = "Radio song numbers in play order, e.g. 1021, 1022, 1023", it.setAttribute("aria-label", "Songs");
  const wt = _e("input");
  wt.placeholder = "Explicit songs (optional): their numbers, e.g. 1022. Never played unless asked for, with a warning", wt.setAttribute("aria-label", "Explicit songs");
  const lt = _e("input");
  lt.inputMode = "numeric", lt.placeholder = "Cover inscription number (optional), shown when the album loads", lt.setAttribute("aria-label", "Cover inscription");
  const yt = _e("select");
  yt.setAttribute("aria-label", "Batch album");
  const ft = _e("select");
  ft.setAttribute("aria-label", "Plays per copy");
  for (const E of [.../* @__PURE__ */ new Set([50, 100, 250, ...qd])].sort((K, re) => K - re)) ft.append(xc(`${E.toLocaleString()} plays`, String(E)));
  ft.append(xc("Max (1 STX)", "max")), ft.value = String(qd[0]);
  const Wt = _e("input");
  Wt.type = "number", Wt.min = "1", Wt.max = String(Ec), Wt.value = "10", Wt.setAttribute("aria-label", "Copies");
  const sn = _e("input");
  sn.maxLength = 40, sn.placeholder = "Label, e.g. Opera launch", sn.setAttribute("aria-label", "Batch label");
  const Kn = _e("p", "", "ppp-mute"), Qe = () => {
    Kn.textContent = Z();
  };
  for (const E of [yt, ft, Wt])
    E.oninput = Qe, E.onchange = Qe;
  Qe();
  let C = null, P = 0;
  async function ne() {
    P = e.now();
    try {
      C = CT(await e.json("/radio/giveaway/players"));
    } catch {
      C = { ok: !1, text: "The wall could not be read just now." };
    }
    e.changed();
  }
  const ae = (E, K) => {
    var W;
    if (((W = um(_(E), e.now()).next) == null ? void 0 : W.n) !== K.n) {
      T = "That batch is already made. Check again.", e.changed();
      return;
    }
    ye(E, O(!1, String(K.plays), String(K.count)), K.label);
  };
  function be(E) {
    var Je;
    const K = um(_(E), e.now()), re = Yp(), W = _e("div", "", "ppp-drop");
    W.append(
      _e("p", `The ${re.players.toLocaleString("en-GB")} players (admin) · ${K.done} of ${re.batches} batches live`, "ppp-cyan"),
      _e("p", `${re.tiers.map((Ge) => `${Ge.count} ${Ui(Ge.id).name}`).join(", ")}. ${re.batches} batches, ${Cr(re.deposit)} STX in all, paid from this wallet. One batch at a time, top to bottom: each is a signature, then a payment. The links are saved on this device the moment they are made, so make every batch in this browser.`, "ppp-mute")
    );
    const fe = _e("ol", "", "ppp-gift-list ppp-drop-steps");
    for (const Ge of K.steps) {
      const st = _e("li"), rn = Ge.state === "live" ? "✓" : Ge.state === "touched" ? "!" : Ge.state === "todo" ? "○" : "…";
      if (st.append(_e("span", `${rn} ${Ge.step.n}. ${Ui(Ge.step.tier).name} · ${Ge.step.count} × ${Ge.step.plays.toLocaleString("en-GB")} plays · ${Cr(Ge.step.deposit)} STX`, "t"), _e("span", Ge.detail, Ge.state === "live" ? "ppp-ok" : Ge.state === "touched" ? "ppp-warn" : "ppp-mute")), Ge.state === "todo" && ((Je = K.next) == null ? void 0 : Je.n) === Ge.step.n) {
        const Ke = _n("Sign and pay", () => ae(E, Ge.step), "tiny");
        Ke.disabled = !!S, st.append(Ke);
      }
      if (Ge.state === "unpaid" && Ge.batch) {
        const Ke = _n("Pay now", () => void Ee(E, Ge.batch.id), "tiny");
        Ke.disabled = !!S, st.append(Ke);
      }
      fe.append(st);
    }
    W.append(fe);
    for (const Ge of K.problems) W.append(_e("p", Ge, "ppp-warn"));
    K.ready ? W.append(
      _e("p", `All ${re.batches} batches are live: ${K.codes.length.toLocaleString("en-GB")} links, none claimed. Copy them, then in Terminal (in the xtrata-2.0 folder) run:  node scripts/load-players-wall.mjs`, "ppp-ok"),
      zr("drop-copy", `Copy the ${K.codes.length.toLocaleString("en-GB")} links`, () => K.codes.join(`
`), "tiny", e.changed)
    ) : W.append(_e("p", "The links can be copied for the wall once every batch is live.", "ppp-mute")), e.now() - P > 6e4 && ne(), C && W.append(_e("p", C.text, C.ok ? "ppp-ok" : "ppp-mute"));
    const we = _n("Check again", () => {
      Le = e.now(), Ae(E), ne();
    }, "tiny");
    return we.disabled = !!S, W.append(we), W;
  }
  function Ve(E, K, re) {
    const W = K.view, fe = W == null ? void 0 : W.copies, we = K.error ? K.error : !W || W.status === "pending-deposit" ? K.txid ? "payment confirming…" : "waiting for your payment" : `${fe.claimed} of ${W.count} claimed${fe.refunding + fe.refunded ? ` · ${fe.refunded} refunded${fe.refunding ? `, ${fe.refunding} on their way` : ""}` : ""}`, Je = _e("li");
    if (Je.append(_e("span", `${K.label || "Batch"} · ${K.count} × ${Cr(BigInt(K.amount))} STX`, "t"), _e("span", we, "ppp-mute")), !K.txid && K.depositTo && (!W || W.status === "pending-deposit") && Je.append(_n("Pay now", () => void Ee(E, K.id), "tiny")), (W == null ? void 0 : W.status) === "live" && fe.waiting > 0) {
      Je.append(_e("span", `${Ze(W.expires)} days left`, "ppp-mute"));
      for (const Ge of cm) {
        const st = _n(`+${Ge}`, () => void le(E, K.id, Ge), "tiny");
        st.title = `Extend this batch by ${Ge} days (a signature, no payment)`, st.setAttribute("aria-label", `Extend ${K.label || "this batch"} by ${Ge} days`), st.disabled = !!S, Je.append(st);
      }
    }
    if (K.codes.length && (W == null ? void 0 : W.status) === "live") {
      const Ge = oe(re, K);
      Je.append(
        zr("batch-copy:" + K.id, "Copy all links", () => Ge.join(`
`), "tiny", e.changed),
        zr("batch-csv:" + K.id, "Copy as CSV", () => ["copy,link", ...Ge.map((st, rn) => `${rn + 1},${st}`)].join(`
`), "tiny", e.changed)
      );
    } else K.codes.length || Je.append(_e("span", "links were made on another device", "ppp-mute"));
    return Je;
  }
  const Pe = _e("select");
  Pe.setAttribute("aria-label", "Plays in each copy");
  for (const E of [.../* @__PURE__ */ new Set([50, 100, 250, ...qd])].sort((K, re) => K - re)) Pe.append(xc(`${E.toLocaleString()} plays`, String(E)));
  Pe.value = "50";
  const at = _e("input");
  at.type = "number", at.min = "1", at.max = String(Ec), at.value = "10", at.setAttribute("aria-label", "How many copies");
  const ut = _e("input");
  ut.maxLength = 40, ut.placeholder = "A note recipients see, e.g. Launch week (optional)", ut.setAttribute("aria-label", "Note for recipients");
  const ce = _e("p", "", "ppp-mute");
  function Xt(E, K, re) {
    const W = () => O(!0, Pe.value, at.value), fe = () => {
      ce.textContent = Z(W());
    };
    for (const Tt of [Pe, at])
      Tt.oninput = fe, Tt.onchange = fe;
    fe();
    const we = () => (ut.value.trim() || K.title).replace(/[^ -~]/g, "").slice(0, 40), Je = _n("Sign, pay and make links", () => {
      ye(E, W(), we(), K.id);
    }, "primary");
    Je.disabled = !!S;
    const Ge = (Tt, qt) => {
      const Ut = _e("label", Tt);
      return Ut.append(qt), Ut;
    }, st = [
      _e("p", "Each copy is a link. Whoever opens it gets this album with its own plays, paid for by you. You pay for every copy now, in one payment; copies nobody claims come back to you when their time runs out, and you can extend that.", "ppp-mute"),
      Ge("Plays in each ", Pe),
      Ge("Copies ", at),
      ut,
      ce,
      Je
    ];
    e.now() - Le > 3e4 && (Le = e.now(), Ae(E));
    const rn = _(E).filter((Tt) => Tt.player === K.id);
    if (rn.length) {
      const Tt = _e("ul", "", "ppp-gift-list");
      for (const qt of rn.slice(0, 10)) Tt.append(Ve(E, qt, re));
      st.push(Tt);
    }
    const Ke = z(E, _(E));
    return Ke && st.push(Ke), S && st.push(_e("p", S, "ppp-cyan")), T && st.push(_e("p", T, /✓/.test(T) ? "ppp-ok" : "ppp-warn")), st;
  }
  function nn(E) {
    var fe, we;
    const K = (fe = E.gate) == null ? void 0 : fe.gifts;
    if (!(K != null && K.enabled) || !K.admin || ["off", "elsewhere", "unsupported"].includes(E.step)) return null;
    const re = e.main(), W = [_e("p", "Make an album and fund copies of it to give away.", "ppp-mute")];
    if (!re)
      W.push(_e("p", "Connect a Stacks wallet (Xverse or Leather) to make albums."), _n("Connect Stacks wallet", Nu, "primary"));
    else if (K.admin) {
      const Je = _e("div", "", "ppp-gift-admin"), Ge = (qt, Ut) => {
        const Tn = _e("label", qt);
        return Tn.append(Ut), Tn;
      }, st = Me(re);
      Je.append(
        _e("p", "Gift players (admin) · an album that comes with the gift", "ppp-cyan"),
        et,
        Rt,
        it,
        lt,
        wt,
        _n("Sign and make player", () => void Re(re, { title: et.value, subtitle: Rt.value, tracks: it.value, cover: lt.value, explicit: wt.value }))
      );
      const rn = _n("Sign, pay and make links", () => {
        ye(re, k(), sn.value.trim(), yt.value || void 0);
      });
      rn.disabled = !!S;
      const Ke = yt.value;
      yt.replaceChildren(xc("No album (starter copies)", ""), ...st.map((qt) => xc(`${qt.title} · ${qt.tracks} songs`, qt.id))), st.some((qt) => qt.id === Ke) && (yt.value = Ke), Qe(), Je.append(
        _e("p", `Prefunded batch (admin) · you pay up front, unclaimed copies come back to you after ${D()} days unless you extend`, "ppp-cyan"),
        Ge("Album ", yt),
        Ge("Plays each ", ft),
        Ge("Copies ", Wt),
        sn,
        Kn,
        rn
      ), e.now() - Le > 3e4 && (Le = e.now(), Ae(re));
      const Tt = _(re);
      if (Tt.length) {
        const qt = _e("ul", "", "ppp-gift-list");
        for (const Tn of Tt.slice(0, 20)) qt.append(Ve(re, Tn, ((we = E.gate) == null ? void 0 : we.radioUrl) ?? null));
        Je.append(qt);
        const Ut = z(re, Tt);
        Ut && Je.append(Ut);
      }
      Je.append(be(re)), W.push(Je);
    }
    return S && W.push(_e("p", S, "ppp-cyan")), T && W.push(_e("p", T, /✓/.test(T) ? "ppp-ok" : "ppp-warn")), ee.replaceChildren(...W), ee;
  }
  return { banner: Q, funder: ie, renderFold: nn, copies: Xt, liveGift: i, incomingAlbum: c, incomingStarter: a, setAside: p, pendingCode: () => t && !t.done && (!t.view || t.view.status === "live") ? t.code : null, inProgress: H };
}
const BT = [
  { value: "recent", label: "Recently played" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title A–Z" }
];
function MT(e) {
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
const _T = (e) => {
  var t, n, r;
  return [(t = e.player) == null ? void 0 : t.title, (n = e.player) == null ? void 0 : n.subtitle, e.label, `#${e.slot}`, ...(((r = e.player) == null ? void 0 : r.tracks) ?? []).filter((s) => !s.hidden).flatMap((s) => [s.title, s.artist])].filter(Boolean).join(" ").toLowerCase();
};
function PT(e, t) {
  const n = t.query.toLowerCase().split(/\s+/).filter(Boolean), r = e.filter((o) => (!t.pinnedOnly || t.pins.has(o.slot)) && (() => {
    const i = _T(o);
    return n.every((c) => i.includes(c));
  })()), s = {
    recent: (o, i) => (t.recents[i.slot] ?? 0) - (t.recents[o.slot] ?? 0) || i.slot - o.slot,
    newest: (o, i) => i.slot - o.slot,
    oldest: (o, i) => o.slot - i.slot,
    title: (o, i) => {
      var c, a;
      return (((c = o.player) == null ? void 0 : c.title) ?? "").localeCompare(((a = i.player) == null ? void 0 : a.title) ?? "") || o.slot - i.slot;
    }
  };
  return r.sort((o, i) => Number(t.pins.has(i.slot)) - Number(t.pins.has(o.slot)) || s[t.sort](o, i));
}
function HT(e, t = 100) {
  const n = Object.entries(e).sort((r, s) => s[1] - r[1]).slice(0, t);
  return Object.fromEntries(n.map(([r, s]) => [Number(r), s]));
}
const Eh = /* @__PURE__ */ new Set(), Vc = (e) => (Eh.add(e), () => {
  Eh.delete(e);
}), Bu = () => {
  for (const e of [...Eh])
    try {
      e();
    } catch {
    }
}, pm = "xtrata:al-thumb:v1:", Kp = "-", vc = 96, UT = 24 * 1024 * 1024, er = /* @__PURE__ */ new Map(), gm = /* @__PURE__ */ new Set(), $h = [];
let Jd = !1, Zd;
const Gc = (e, t) => {
  try {
    if (t === void 0) return window.localStorage.getItem(pm + e);
    window.localStorage.setItem(pm + e, t);
  } catch {
  }
  return null;
};
function Wp(e) {
  return new Promise((t) => {
    var n;
    try {
      const r = document.createElement("canvas"), s = (n = r.getContext) == null ? void 0 : n.call(r, "2d");
      if (!s) return t(e);
      const o = new Image(), i = setTimeout(() => t(e), 8e3);
      o.onload = () => {
        clearTimeout(i);
        try {
          const c = Math.min(o.naturalWidth, o.naturalHeight);
          if (!c) return t(e);
          r.width = r.height = vc, s.fillStyle = "#143a40", s.fillRect(0, 0, vc, vc), s.drawImage(o, (o.naturalWidth - c) / 2, (o.naturalHeight - c) / 2, c, c, 0, 0, vc, vc), t(r.toDataURL("image/jpeg", 0.82));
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
async function OT(e) {
  var a, u, p, d, g;
  const t = await fetch("/inscription/" + e, { signal: AbortSignal.timeout(6e4) }), n = (t.headers.get("content-type") || "").toLowerCase();
  if (!t.ok)
    return await ((a = t.body) == null ? void 0 : a.cancel()), null;
  if (n.startsWith("image/"))
    return await ((u = t.body) == null ? void 0 : u.cancel()), "/inscription/" + e;
  if (!n.includes("text/html"))
    return await ((p = t.body) == null ? void 0 : p.cancel()), "";
  let r = "", s = 0;
  const o = (b) => {
    let v = 0;
    for (; ; ) {
      const y = r.slice(v).search(/<img\b/i);
      if (y < 0)
        return r = b ? "" : r.slice(Math.max(0, r.length - 4)), null;
      const $ = v + y, U = r.indexOf(">", $);
      if (U < 0)
        return r = r.slice($), null;
      const R = r.slice($, U + 1), A = R.match(/\bsrc="(data:image\/[^"]+)"/i);
      if (A) return A[1].replace(/&amp;/g, "&");
      const M = R.match(/\bsrc=["'](?:https?:\/\/(?:radio\.)?xtrata\.xyz)?\/inscription\/(\d{1,9})["']/i);
      if (M) return "/inscription/" + M[1];
      v = U + 1;
    }
  }, i = (g = (d = t.body) == null ? void 0 : d.getReader) == null ? void 0 : g.call(d);
  if (!i)
    return r = await t.text(), o(!0) ?? "";
  const c = new TextDecoder();
  for (; ; ) {
    const { done: b, value: v } = await i.read();
    if (b) break;
    s += v.byteLength, r += c.decode(v, { stream: !0 });
    const y = o(!1);
    if (y)
      return await i.cancel(), y;
    if (s > UT)
      return await i.cancel(), null;
  }
  return r += c.decode(), o(!0) ?? "";
}
async function DT() {
  if (!Jd) {
    Jd = !0;
    try {
      for (; $h.length; ) {
        const e = $h.shift();
        if (!er.has(e))
          try {
            const t = await OT(e);
            if (t === null) continue;
            if (!t) {
              er.set(e, ""), Gc(e, Kp), Bu();
              continue;
            }
            const n = await Wp(t);
            er.set(e, n), n.startsWith("data:image/jpeg") && Gc(e, n), Bu();
          } catch {
          }
      }
    } finally {
      Jd = !1;
    }
  }
}
function lo(e, t) {
  if (t && !er.get(e) ? (er.set(e, t), Wp(t).then((r) => {
    r !== t && (er.set(e, r), r.startsWith("data:image/jpeg") && Gc(e, r), Bu());
  })) : t === "" && !er.has(e) && er.set(e, ""), er.has(e)) return er.get(e);
  const n = Gc(e);
  if (n != null) {
    const r = n === Kp ? "" : n;
    return er.set(e, r), r;
  }
  return gm.has(e) || (gm.add(e), $h.push(e), Zd || (Zd = setTimeout(() => {
    Zd = void 0, DT();
  }, 1200))), "";
}
function Dl(e) {
  if (er.has(e)) return er.get(e);
  const t = Gc(e);
  if (t == null) return null;
  const n = t === Kp ? "" : t;
  return er.set(e, n), n;
}
const Qd = /* @__PURE__ */ new Map(), ef = /* @__PURE__ */ new Set();
function Ia(e) {
  return !e || !Number.isSafeInteger(e) || e < 0 ? "" : Qd.has(e) ? Qd.get(e) : (ef.has(e) || (ef.add(e), fetch("/inscription/" + e, { signal: AbortSignal.timeout(2e4) }).then(async (t) => {
    var r, s, o, i;
    const n = (t.headers.get("content-type") || "").toLowerCase();
    if (!t.ok)
      throw await ((r = t.body) == null ? void 0 : r.cancel()), new Error("no cover");
    return n.startsWith("image/") ? (await ((s = t.body) == null ? void 0 : s.cancel()), "/inscription/" + e) : n.includes("text/html") ? (((o = (await t.text()).match(/<img[^>]+src="(data:image\/[^"]+)"/i)) == null ? void 0 : o[1]) ?? "").replace(/&amp;/g, "&") : (await ((i = t.body) == null ? void 0 : i.cancel()), "");
  }).then((t) => {
    Qd.set(e, t), Bu();
  }).catch(() => {
    ef.delete(e);
  })), "");
}
const ka = 12, FT = 5e3, dr = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Aa = (e, t, n = "") => {
  const r = dr("button", e, n);
  return r.type = "button", r.onclick = t, r;
};
function jT(e) {
  let t, n = [], r = 0, s = !1, o = !1, i = -1 / 0, c = "", a = "recent", u = !1, p = ka;
  const d = dr("div", "", "ppp-shelf-box");
  Vc(() => e.changed());
  const g = (L) => "xtrata.radio.shelf.pins.v1:" + L, b = (L) => "xtrata.radio.shelf.recent.v1:" + L, v = (L, V) => {
    try {
      return JSON.parse(e.store.get(L) || "null") ?? V;
    } catch {
      return V;
    }
  }, y = (L) => new Set(v(g(L), []).filter((V) => Number.isSafeInteger(V))), $ = (L) => {
    const V = v(b(L), {}), J = {};
    for (const [Te, Me] of Object.entries(V)) Number.isSafeInteger(Number(Te)) && typeof Me == "number" && (J[Number(Te)] = Me);
    return J;
  };
  async function U(L) {
    if (!s) {
      s = !0, o = !1;
      try {
        const V = [];
        let J = 0, Te = 0;
        for (let Me = 0; Me < FT / 100 + 1; Me++) {
          const Re = await e.json(`/radio/gift/shelf?root=${encodeURIComponent(L)}&after=${J}&limit=100`);
          if (V.push(...MT(Re == null ? void 0 : Re.shelf)), Te = Number(Re == null ? void 0 : Re.total) || V.length, !(Re != null && Re.next) || !Number.isSafeInteger(Re.next)) break;
          J = Re.next;
        }
        L === t && (n = V, r = Te, i = e.now());
      } catch {
        o = !0;
      } finally {
        s = !1, e.changed();
      }
    }
  }
  const R = () => {
    i = -1 / 0;
  }, A = dr("input");
  A.type = "search", A.placeholder = "Search title, artist or #", A.setAttribute("aria-label", "Search your albums"), A.oninput = () => {
    c = A.value, p = ka, e.changed();
  };
  const M = dr("select");
  M.setAttribute("aria-label", "Sort albums");
  for (const L of BT) {
    const V = document.createElement("option");
    V.value = L.value, V.textContent = L.label, M.append(V);
  }
  M.onchange = () => {
    a = M.value, p = ka, e.changed();
  };
  const H = Aa("", () => {
    u = !u, p = ka, e.changed();
  }, "tiny"), Q = dr("div", "", "ppp-shelf-tools");
  Q.append(A, M, H);
  const ie = dr("div"), ee = dr("div");
  function q(L) {
    const V = L.step === "off" || L.step === "elsewhere" ? void 0 : L.root;
    if (V !== t && (t = V, n = [], r = 0, i = -1 / 0, p = ka), !V || L.walletCannotAlbums) return null;
    if (!s && e.now() - i > 5 * 6e4 && U(V), !n.length)
      return o ? (ee.replaceChildren(dr("p", "Could not read your albums right now. They are safe in your wallet.", "ppp-warn"), Aa("Try again", () => {
        i = -1 / 0, e.changed();
      }, "quiet")), d.replaceChildren(ee), d) : null;
    const J = y(V), Te = $(V), Me = PT(n.filter((N) => {
      var _;
      return !((_ = e.archived) != null && _.call(e, N.player.id));
    }), { query: c, sort: a, pinnedOnly: u, pins: J, recents: Te });
    A.value !== c && (A.value = c), M.value = a, H.textContent = u ? "★ Pinned only" : "☆ Pinned only", H.setAttribute("aria-pressed", String(u));
    const Re = [];
    if (L.slot > 0 && Re.push(Aa("← My player", () => e.open(0), "quiet")), !Me.length) Re.push(dr("p", "No album matches that.", "ppp-mute"));
    else {
      const N = dr("ul", "", "ppp-shelf-list");
      for (const _ of Me.slice(0, p)) {
        const se = dr("li", "", _.slot === L.slot ? "now" : ""), $e = J.has(_.slot), Se = Aa($e ? "★" : "☆", () => {
          const O = new Set(J);
          $e ? O.delete(_.slot) : O.add(_.slot), e.store.set(g(V), JSON.stringify([...O])), e.changed();
        }, "tiny");
        Se.setAttribute("aria-label", $e ? `Unpin ${_.player.title}` : `Pin ${_.player.title}`);
        const Le = [_.player.subtitle, `${Br(_.player).length} ${Br(_.player).length === 1 ? "song" : "songs"}`, _.state === "sending" ? "arriving…" : ""].filter(Boolean).join(" · "), Ae = _.slot === L.slot, Ee = Aa(Ae ? "Playing" : "Select", () => {
          e.store.set(b(V), JSON.stringify(HT({ ...Te, [_.slot]: e.now() }))), e.open(_.slot);
        }, Ae ? "tiny ppp-pick" : "tiny primary ppp-pick");
        Ee.disabled = Ae, Ee.setAttribute("aria-label", Ae ? `${_.player.title}, playing now` : `Open ${_.player.title}`);
        const ye = Br(_.player)[0], le = _.player.cover ?? (ye == null ? void 0 : ye.id), Ze = le ? lo(String(le)) : "", z = dr("span", "", "ppp-shelf-art");
        if (Ze) {
          const O = document.createElement("img");
          O.src = Ze, O.alt = "", O.decoding = "async", z.append(O);
        } else z.textContent = "💿";
        const k = dr("span", "", "ppp-shelf-txt");
        k.append(dr("span", _.player.title, "t"), dr("span", Le, "ppp-mute")), se.append(Se, z, k, Ee), N.append(se);
      }
      Re.push(N), Me.length > p && Re.push(Aa(`Show more (${Me.length - p} left)`, () => {
        p += ka, e.changed();
      }, "quiet"));
    }
    return o && Re.push(dr("p", "Could not refresh your albums just now. This is the last list read.", "ppp-mute")), ie.replaceChildren(...Re), d.firstChild !== Q && d.replaceChildren(Q, ie), d;
  }
  return { render: q, invalidate: R, count: () => r || n.length, latest: () => {
    if (!t || !n.length) return null;
    const L = $(t), V = [...n].filter((J) => J.player).sort((J, Te) => (L[Te.slot] ?? 0) - (L[J.slot] ?? 0) || Te.slot - J.slot)[0];
    return V ? { slot: V.slot, title: V.player.title } : null;
  }, all: () => n };
}
const ym = "http://www.w3.org/2000/svg", RT = [
  ["#ececec", "M17 65 18 66V191L243 192 424 391H427L609 192H729L730 191H833V66L834 65 833 64H558L426 209H424L292 64H18zM29 119 32 117 271 118 423 284H428L580 118H794L795 117 820 118 822 120V179L821 180H603L428 372 424 373 248 180H31L30 179zM29 77 31 75 287 76 425 227 447 205 564 76 816 75 822 77V105L820 107H582L574 107 426 268H424L277 107H31L29 105z"],
  ["#3a7db5", "M812 193 809 197 760 238H620L605 253 589 272 436 439 541 555 621 641H759L764 643 809 681 825 682 826 681 822 676 784 645V643L792 641H837L758 555 753 552H742L640 440V437L734 333 741 326 755 325 807 268 836 239V238H784L783 235 791 227 828 196V194L826 193zM657 326H719L720 329 667 387H664V390L625 433 621 439 674 498 704 529 721 549 720 552H657L555 441 556 437zM626 251H802L803 254 748 313H651L537 438V440L648 562 652 565H750L797 616 804 625 803 628H627L455 441V439L463 429zM23 193 34 205 69 235 68 238H15V239L19 241 94 323 101 326H110L211 436V440L113 548 109 552H99L94 554 17 638 16 641H63L67 643V645L28 678 26 681 27 682 43 681 90 641H230L309 556 354 505 384 474 399 456 406 450 414 441V439L231 238H92L41 196 40 193zM136 326H193L195 327 295 437V442L279 458 194 552H131L130 549 230 439 179 381 174 377 132 331V328zM49 251H226L344 380 395 438V442L224 628H48L47 625 101 565H199L299 457 314 439 300 422 199 313H103L48 255z"],
  ["#e98a32", "M834 687 831 684H822L817 686 812 684 811 685H606L427 490 423 491 413 501 246 685H28L27 684 18 685 17 689 18 791H288L291 790 424 644H427L562 791H831L833 790zM30 700 32 697H252L424 509H427L597 695 601 697H818L821 701V775L819 778H567L460 660 427 626 422 627 411 638 284 778H32L30 773z"]
];
function Mu(e = "", t = !1) {
  const n = document.createElementNS(ym, "svg");
  n.setAttribute("viewBox", "0 40 850 770"), n.setAttribute("aria-hidden", "true"), e && n.setAttribute("class", e);
  for (const [r, s] of RT) {
    const o = document.createElementNS(ym, "path");
    o.setAttribute("fill-rule", "evenodd"), o.setAttribute("fill", t ? "currentColor" : r), o.setAttribute("d", s), n.append(o);
  }
  return n;
}
const Ct = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, qn = (e, t, n, r = !1) => {
  const s = Ct("button", e, t);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, Z2 = (e) => e.toLocaleString(), mm = { gift: ["Picked", "Passkey", "Listen"], fresh: ["Welcome", "Passkey", "Listen"] }, zT = (e) => e === "gift" || e === "new" ? 1 : e === "arriving" ? 2 : e === "landed" ? 3 : -1;
function _u(e, t) {
  const n = Ct("ol", "al-steps");
  return n.setAttribute("aria-label", t >= e.length ? "All steps done" : `Step ${t + 1} of ${e.length}: ${e[t]}`), e.forEach((r, s) => {
    const o = Ct("li", s < t ? "is-done" : s === t ? "is-now" : "");
    o.append(Ct("i", "", s < t ? "✓" : String(s + 1)), Ct("span", "", r)), n.append(o);
  }), n;
}
function VT() {
  const e = Ct("div", "tier-disc tier-disc--mid");
  return e.dataset.tier = "mystery", e.setAttribute("role", "img"), e.setAttribute("aria-label", "A player waiting to be opened"), e.append(Ct("span", "tier-disc__mark", "?")), e;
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
}, GT = (e) => e ? `Disc ${e} is yours` : Zn.gift.title, XT = (e, t, n = !1) => n ? "What is inside? Play it to find out." : e ? `${Z2(e)} plays inside. Every play pays the artist.` : "Every play pays the artist.", qT = (e) => e ? `${Z2(e)} plays. Every one pays the artist.` : "Every play pays the artist.";
function wm(e, t = !1) {
  const n = Ct("div", "al-now" + (t ? " al-now--big" : "")), r = Ct("img", "al-now__art");
  r.src = e.art, r.alt = "";
  const s = Ct("div", "al-now__t");
  s.append(Ct("b", "", e.title || "Playing now"), Ct("span", "", e.artist));
  const o = Ct("i", "al-now__eq" + (e.playing ? " is-on" : ""));
  return o.setAttribute("aria-hidden", "true"), o.append(Ct("s"), Ct("s"), Ct("s")), n.append(r, s, o), n.setAttribute("role", "group"), n.setAttribute("aria-label", `${e.playing ? "Playing" : "Starting"}: ${e.title || "your first song"}${e.artist ? ` by ${e.artist}` : ""}`), n;
}
const YT = (e) => e ? `You got a ${e.name} player` : Zn.landed.title;
function KT(e, t = !0) {
  const n = Ct("div", "tier-disc" + (t ? " tier-disc--big" : ""));
  return n.dataset.tier = e.id, n.setAttribute("role", "img"), n.setAttribute("aria-label", `${e.name} player`), n.append(Ct("span", "tier-disc__mark", e.mark)), n;
}
function WT(e) {
  const t = document.documentElement;
  let n = !1;
  return {
    showing: () => n,
    /** `albumActive`: the album view owns the mount right now, so this view only steps aside and touches nothing. */
    render(r, s = !1) {
      var p, d;
      if (!r) {
        n && !s && (e.hidden = !0, e.replaceChildren(), delete t.dataset.view, delete t.dataset.asking), n = !1, delete t.dataset.welcome;
        return;
      }
      n = !0, t.dataset.view = "album", t.dataset.welcome = r.mode, r.asking ? t.dataset.asking = "1" : delete t.dataset.asking;
      const o = Ct("header", "al-top"), i = Ct("a", "al-brand");
      i.href = "/radio", i.append(Mu("al-logo"), Ct("span", "", "Xtrata "), Ct("b", "", "Music")), o.append(i);
      const c = Ct("div", "al-body al-body--welcome"), a = Ct("div", "al-welcome"), u = r.mode;
      if (u === "checking")
        a.append(Ct("p", "al-welcome-wait", Zn.checking));
      else {
        const g = zT(u);
        g >= 0 && a.append(_u(u === "new" ? mm.fresh : mm.gift, g)), r.tier && (u === "landed" || u === "back" || u === "empty") ? a.append(KT(r.tier)) : u === "gift" || u === "arriving" ? a.append(VT()) : u === "new" && a.append(Mu("al-hero-mark"));
        const b = r.now && (u === "gift" || u === "arriving" || u === "landed") ? r.now : null, v = u === "new" && !!r.installed;
        if (a.append(Ct("h1", "", u === "landed" ? YT(r.tier) : u === "back" && r.tier ? `Your ${r.tier.name} player` : u === "gift" ? GT(r.spot) : v ? Zn.installedNew.title : Zn[u].title)), b && u === "arriving" ? a.append(wm(b, !0)) : a.append(Ct("p", "", u === "gift" ? XT(r.plays, r.from, r.mystery) : u === "landed" ? qT(r.plays) : v ? Zn.installedNew.body : Zn[u].body)), b && u !== "arriving" && a.append(wm(b)), r.status.length) {
          const y = Ct("div", "al-status");
          y.setAttribute("role", "status"), y.append(...r.status), a.append(y);
        }
        if (r.asking) a.append(Ct("p", "al-hint al-hint--ask", Zn.asking));
        else if (u === "back" && r.claimNew) {
          const y = Zn.backClaim;
          a.append(Ct("p", "al-hint", y.body)), r.canStart && r.replaceOld ? a.append(qn("al-primary", y.replace, r.replaceOld, r.busy), Ct("p", "al-hint", y.replaceHint), qn("al-link", y.both, r.claimNew, r.busy), qn("al-link", y.unlock, r.unlock, r.busy)) : r.canStart && a.append(qn("al-primary", y.primary, r.claimNew, r.busy), Ct("p", "al-hint", y.hint), qn("al-link", y.unlock, r.unlock, r.busy)), a.append(qn("al-link", Zn.back.full, r.full));
        } else if (u === "gift") {
          const y = Zn.gift;
          if (r.canStart) {
            const $ = qn("al-primary" + (r.intro ? " al-primary--play" : ""), r.intro ? y.play : y.primary, r.start, r.busy);
            a.append($, Ct("p", "al-hint", y.hint));
          }
          r.canStart ? a.append(qn("al-link", y.returning, r.returning, r.busy)) : a.append(qn("al-link", y.full, r.full));
        } else if (u === "new" && r.installed) {
          const y = Zn.installedNew;
          r.canStart && a.append(qn("al-primary", y.primary, r.returning, r.busy), Ct("p", "al-hint", y.hint), qn("al-link", y.fresh, r.start, r.busy)), a.append(qn("al-link", Zn.new.full, r.full));
        } else if (u === "new" || u === "back") {
          const y = Zn[u];
          r.canStart && a.append(qn("al-primary", y.primary, u === "back" ? r.unlock : r.start, r.busy), Ct("p", "al-hint", y.hint)), r.canStart && a.append(qn("al-link", y.returning, r.returning, r.busy)), a.append(qn("al-link", y.full, r.full));
        } else if (u === "landed") {
          if (a.append(qn("al-primary", (p = r.now) != null && p.playing ? Zn.landed.playing : Zn.landed.primary, r.full)), (d = r.albums) != null && d.length && !r.now) {
            a.append(Ct("p", "al-hint", "Or start with an album that comes with your player:"));
            for (const y of r.albums) {
              const $ = qn("al-album", "", y.run);
              if (y.cover) {
                const R = Ct("img", "al-album__art");
                R.src = y.cover, R.alt = "", $.classList.add("al-album--art"), $.append(R);
              }
              const U = Ct("span", "al-album__t");
              U.append(Ct("b", "", y.title), Ct("span", "", y.by)), $.append(U), a.append($);
            }
          }
        } else u === "empty" && a.append(qn("al-primary", Zn.empty.primary, r.restock), qn("al-link", Zn.empty.full, r.full));
      }
      c.append(a), e.hidden = !1, e.replaceChildren(o, c);
    }
  };
}
const JT = 20, ZT = ["Album", "Passkey", "Listen"], tr = (e, t = 22, n = !1) => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" ${n ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${e}</svg>`, Pn = {
  grid: tr('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'),
  heart: tr('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
  heartOn: tr('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', 22, !0),
  prev: tr('<rect x="5" y="6" width="2.4" height="12" rx="1"/><path d="M19 6.5v11a.8.8 0 0 1-1.2.7L9.5 12.7a.8.8 0 0 1 0-1.4l8.3-5.5a.8.8 0 0 1 1.2.7z"/>', 26, !0),
  next: tr('<rect x="16.6" y="6" width="2.4" height="12" rx="1"/><path d="M5 6.5v11a.8.8 0 0 0 1.2.7l8.3-5.5a.8.8 0 0 0 0-1.4L6.2 5.8A.8.8 0 0 0 5 6.5z"/>', 26, !0),
  play: tr('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 26, !0),
  playSmall: tr('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 20, !0),
  pause: tr('<rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/>', 26, !0),
  eq: tr('<rect x="4" y="10" width="3" height="10" rx="1"/><rect x="10.5" y="5" width="3" height="15" rx="1"/><rect x="17" y="12" width="3" height="8" rx="1"/>', 16, !0),
  down: tr('<path d="M6 9l6 6 6-6"/>', 18),
  right: tr('<path d="M9 6l6 6-6 6"/>', 16),
  close: tr('<path d="M6 6l12 12M18 6L6 18"/>', 20),
  gift: tr('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M3.5 13h17M12 9v11M12 9c-1.5-3-5-3.5-5-1.2C7 9 9.5 9 12 9zM12 9c1.5-3 5-3.5 5-1.2C17 9 14.5 9 12 9z"/>', 18),
  radio: tr('<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M7 9l10-5"/><circle cx="15.5" cy="14.5" r="2.5"/><path d="M6 13h4M6 16h4"/>', 18),
  device: tr('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>', 18),
  flip: tr('<path d="M7 7h11l-3-3M17 17H6l3 3"/>', 16),
  info: tr('<circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v5h1"/>', 18)
};
function ke(e, t = {}, ...n) {
  const r = document.createElement(e);
  for (const [s, o] of Object.entries(t))
    o == null || o === !1 || (s === "class" ? r.className = String(o) : s === "html" ? r.innerHTML = String(o) : s.startsWith("on") && typeof o == "function" ? r[s.toLowerCase()] = o : s === "disabled" ? r.disabled = !!o : r.setAttribute(s, o === !0 ? "" : String(o)));
  for (const s of n) s != null && s !== !1 && r.append(s);
  return r;
}
const ur = (e, ...t) => ke("button", { type: "button", ...e }, ...t), Fl = (e) => `${Math.floor(e / 60)}:${String(Math.floor(e % 60)).padStart(2, "0")}`, kc = (e, t, n) => `${e.toLocaleString()} ${e === 1 ? t : n}`, QT = { music: "My music", device: "This device", gifts: "Albums (admin)" }, eN = { music: [".ppp-shelf"], device: [".ppp-wallets", ".ppp-recent", ".ppp-more"], gifts: [".ppp-gifts"] };
function bm(e, t, n = {}) {
  const r = !!n.list;
  let s = null, o = "", i = !1;
  const c = document.documentElement;
  function a(S) {
    var F, L, V;
    if (!S || !Number.isSafeInteger(S)) return "";
    const T = (V = (L = (F = t.radio()) == null ? void 0 : F.getState) == null ? void 0 : L.call(F)) == null ? void 0 : V.albumCover;
    return T != null && T.url && Number(T.tokenId) === S ? T.url : Ia(S);
  }
  Vc(() => q());
  function u(S) {
    var F;
    o = S, S ? c.dataset.sheet = S : delete c.dataset.sheet;
    const T = document.querySelector(".side");
    if (S && S !== "more") {
      for (const J of eN[S]) {
        const Te = T == null ? void 0 : T.querySelector(J);
        Te && (Te.open = !0);
      }
      const L = document.getElementById("sheetTitle");
      L && (L.textContent = QT[S]);
      const V = document.getElementById("sheetExtra");
      V && V.replaceChildren(...S === "music" ? [d()] : []), (F = T == null ? void 0 : T.scrollTo) == null || F.call(T, { top: 0 });
    }
    q();
  }
  const p = r ? null : document.getElementById("sheetClose");
  p && (p.onclick = () => u("")), r || document.addEventListener("keydown", (S) => {
    S.key === "Escape" && o && c.dataset.view === "album" && u("");
  });
  const d = () => ur(
    { class: "al-row", onClick: () => {
      u(""), t.openPlayer();
    } },
    ke("span", { class: "al-row-i", html: Pn.radio }),
    ke("span", { class: "al-row-t" }, ke("b", {}, "Xtrata Radio"), ke("small", {}, "Every song on-chain · FM, liked, all")),
    ke("span", { class: "al-row-go", html: Pn.right })
  );
  let g = null, b = !1;
  const v = () => {
    var T;
    const S = t.radio();
    b || !(S != null && S.subscribe) || (b = !0, S.subscribe((F) => {
      g = F, (s == null ? void 0 : s.mode) === "open" && q();
    }), g = ((T = S.getState) == null ? void 0 : T.call(S)) ?? null);
  };
  r || setInterval(() => {
    var L, V;
    if ((s == null ? void 0 : s.mode) !== "open" || !(g != null && g.playing)) return;
    const S = (V = (L = t.radio()) == null ? void 0 : L.getPosition) == null ? void 0 : V.call(L), T = e.querySelector(".al-bar > i"), F = e.querySelectorAll(".al-times span");
    !S || !T || (T.style.width = S.duration ? `${Math.min(100, S.current / S.duration * 100)}%` : "0%", F.length === 2 && (F[0].textContent = Fl(S.current || 0), F[1].textContent = S.duration ? Fl(S.duration) : "–:––"));
  }, 500);
  let y = "", $ = null;
  function U(S, T, F = {}) {
    const L = F.song || a(S.cover), J = [L ? ke("img", { src: L, alt: F.song ? "Song artwork" : `${S.title} cover` }) : ke("div", { class: "al-cover-fallback" }, ke("b", {}, S.title), S.subtitle ? ke("span", {}, S.subtitle) : null), F.paused ? ke("span", { class: "al-paused" }, ke("i", { html: Pn.pause.replace(/width="\d+" height="\d+"/, 'width="14" height="14"') }), "Paused") : null], Te = "al-cover" + (T ? "" : " al-cover--small") + (F.paused ? " is-paused" : "");
    return F.flip ? (J.push(ke("span", { class: "al-flip", "aria-hidden": "true", html: Pn.flip })), ur({ class: Te + " is-flippable", "aria-label": F.flipped ? "Show this song’s artwork" : `Show the ${S.title} cover`, onClick: F.flip }, ...J)) : ke("div", { class: Te }, ...J);
  }
  function R(S) {
    return S.plays === null || S.plays === void 0 ? ke("span", { class: "al-chip al-chip--quiet" }, S.playsComing ? "Plays on their way…" : "…") : S.plays === 0 ? ke("span", { class: "al-chip al-chip--out" }, S.playsComing ? "Plays on their way…" : "No plays left") : ke("span", { class: "al-chip" + (S.plays <= JT ? " al-chip--low" : "") }, `${kc(S.plays, "play", "plays")} left`);
  }
  function A(S) {
    const T = S.player, F = T.tracks.filter((V) => !V.hidden), L = [];
    return S.step !== void 0 && L.push(_u(ZT, S.step)), S.mode === "arrive" && S.from && L.push(ke("p", { class: "al-from" }, ke("span", { html: Pn.gift }), ke("span", {}, ke("b", {}, S.from), " sent you an album"))), L.push(U(T, !0)), L.push(ke(
      "div",
      { class: "al-intro" },
      ke("h1", {}, T.title),
      T.subtitle ? ke("p", { class: "al-artist" }, T.subtitle) : null,
      F.length ? ke("p", { class: "al-songline" }, F.map((V) => V.title || `#${V.id}`).join(" · ")) : null,
      ke("span", { class: "al-chip" }, [kc(F.length, "song", "songs"), S.offered ? kc(S.offered, "play", "plays") : ""].filter(Boolean).join(" · "))
    )), S.status.length && L.push(ke("div", { class: "al-status", role: "status" }, ...S.status)), L.push(ke("div", { class: "al-grow" })), S.asking ? L.push(ke("p", { class: "al-hint al-hint--ask" }, "Continue in the box below.")) : S.primary && L.push(ur({ class: "al-primary", onClick: S.primary.run, disabled: S.busy }, ke("span", { html: Pn.playSmall }), S.primary.label)), S.hint && !S.asking && L.push(ke("p", { class: "al-hint" }, S.hint)), S.secondary && !S.asking && L.push(ur({ class: "al-link", onClick: S.secondary.run, disabled: S.busy }, S.secondary.label)), L;
  }
  function M(S, T) {
    const { songs: F, current: L, started: V, own: J, out: Te, waiting: Me } = T, Re = S.player, N = t.radio(), _ = [];
    _.push(ke("div", { class: "al-listhead" }, ke("span", {}, ke("b", {}, Re.title), ` · ${kc(F.length, "song", "songs")}`), R(S)));
    const se = a(Re.cover), $e = "album:" + Re.cover;
    se && !er.has($e) && (er.set($e, se), Wp(se).then((Le) => {
      Le !== se && (er.set($e, Le), q());
    }));
    const Se = se ? er.get($e) || se : "";
    return _.push(ke("ol", { class: "al-tracks" }, ...F.map((Le, Ae) => {
      const Ee = String(Le.id) === L, ye = lo(String(Le.id), Ee && V ? J : void 0);
      return ke("li", {}, ur(
        { class: "al-track" + (Ee ? " is-on" : ""), "aria-label": `Play ${Le.title || "#" + Le.id}`, "aria-current": Ee ? "true" : void 0, disabled: Te || Me, onClick: () => {
          var le;
          return (le = N == null ? void 0 : N.playToken) == null ? void 0 : le.call(N, Le.id);
        } },
        ke(
          "span",
          { class: "al-th" + (ye ? "" : " is-blank") },
          ye ? ke("img", { src: ye, alt: "", decoding: "async" }) : Se ? ke("img", { src: Se, alt: "", decoding: "async" }) : null,
          ye ? null : ke("span", { class: "al-n" }, String(Ae + 1)),
          Ee ? ke("span", { class: "al-eq", html: Pn.eq }) : null
        ),
        ke("span", { class: "al-tt" }, Le.title || `#${Le.id}`, Le.explicit ? ke("span", { class: "exp", title: "Explicit lyrics: only plays when you choose it" }, "E") : null)
      ));
    }))), _;
  }
  function H(S) {
    var ye;
    const T = S.player, F = T.tracks.filter((le) => !le.hidden), L = t.radio(), V = g == null ? void 0 : g.nowPlaying, J = V && T.tracks.some((le) => String(le.id) === String(V.tokenId)) ? String(V.tokenId) : null, Te = J ? T.tracks.find((le) => String(le.id) === J) : null, Me = S.plays === 0 && !S.playsComing, Re = !!S.playsComing && !S.plays, N = !!(g != null && g.playing) && !!J, _ = g == null ? void 0 : g.heart, se = J ? (ye = L == null ? void 0 : L.getPosition) == null ? void 0 : ye.call(L) : null;
    J && (N || ((se == null ? void 0 : se.current) ?? 0) > 0.5) && (y = T.id);
    const $e = !!J && y === T.id;
    $ && $ !== J && ($ = null);
    const Se = $e ? String((V == null ? void 0 : V.cover) || "") : "", Le = !!Se && $ === J, Ee = [U(T, !Me, { song: Le ? "" : Se, paused: $e && !N, flip: Se ? () => {
      $ = $ === J ? null : J, q();
    } : void 0, flipped: Le })];
    if (Ee.push(ke(
      "div",
      { class: "al-now" },
      ke(
        "div",
        { class: "al-now-t" },
        ke("div", { class: "al-song" }, Te ? Te.title || (V == null ? void 0 : V.title) || `#${Te.id}` : T.title),
        ke("div", { class: "al-artist" }, Te ? Te.artist || (V == null ? void 0 : V.artist) || T.subtitle : T.subtitle || "Press play")
      ),
      J ? ur({ class: "al-icon" + (_ != null && _.liked ? " is-on" : ""), "aria-label": _ != null && _.liked ? "Unlike this song" : "Like this song", "aria-pressed": String(!!(_ != null && _.liked)), disabled: !!(_ != null && _.pending) || !!(_ != null && _.locked) || Re, onClick: () => {
        var le;
        return (le = L == null ? void 0 : L.toggleLike) == null ? void 0 : le.call(L);
      }, html: _ != null && _.liked ? Pn.heartOn : Pn.heart }) : null
    )), Me)
      Ee.push(ke(
        "div",
        { class: "al-out" },
        ke("p", { class: "al-out-k" }, "0 PLAYS LEFT"),
        ke("p", { class: "al-out-t" }, "You've played this album out"),
        ke("p", { class: "al-out-s" }, "Add plays to keep listening."),
        Q(S, !0)
      ));
    else {
      const le = se != null && se.duration ? Math.min(100, se.current / se.duration * 100) : 0;
      Ee.push(ke(
        "div",
        { class: "al-prog" },
        ke("div", { class: "al-bar" }, ke("i", { style: `width: ${le}%` })),
        ke("div", { class: "al-times" }, ke("span", {}, Fl((se == null ? void 0 : se.current) || 0)), ke("span", {}, se != null && se.duration ? Fl(se.duration) : "–:––"))
      ));
    }
    return Ee.push(ke(
      "div",
      { class: "al-ctl" + (Me || Re ? " is-off" : "") },
      ur({ class: "al-icon al-icon--big", "aria-label": "Previous song", disabled: Me || Re, onClick: () => {
        var le;
        return (le = L == null ? void 0 : L.prev) == null ? void 0 : le.call(L);
      }, html: Pn.prev }),
      ur({ class: "al-play", "aria-label": N ? "Pause" : "Play", disabled: Me || Re, onClick: () => {
        var le;
        return (le = L == null ? void 0 : L.playPause) == null ? void 0 : le.call(L);
      }, html: N ? Pn.pause : Pn.play }),
      ur({ class: "al-icon al-icon--big", "aria-label": "Next song", disabled: Me || Re, onClick: () => {
        var le;
        return (le = L == null ? void 0 : L.next) == null ? void 0 : le.call(L);
      }, html: Pn.next })
    )), S.status.length && Ee.push(ke("div", { class: "al-status", role: "status" }, ...S.status)), Ee.push(...M(S, { songs: F, current: J, started: $e, own: Se, out: Me, waiting: Re })), Ee.push(ke("div", { class: "al-grow" })), Ee.push(ur(
      { class: "al-more", "aria-expanded": String(o === "more"), onClick: () => u(o === "more" ? "" : "more") },
      ke("span", {}, "More ", ke("span", { class: "al-mute" }, "· add plays, send, radio, settings")),
      ke("span", { html: Pn.down })
    )), Ee;
  }
  function Q(S, T) {
    const F = ke("div", { class: "al-topups" + (T ? " al-topups--primary" : "") }), L = T ? [S.topUps[1] ?? S.topUps[0]] : [...S.topUps];
    for (const V of L) {
      const J = S.myPlays !== void 0 && S.myPlays >= V && !S.playsComing && !S.busy;
      F.append(ur({ class: "al-topup", disabled: !J, onClick: () => t.topUp(V) }, T ? `Add ${V.toLocaleString()} plays` : `+${V.toLocaleString()}`));
    }
    return T && F.append(ur({ class: "al-link", onClick: () => u("more") }, "Other amounts")), F;
  }
  function ie(S) {
    const T = S.myPlays !== void 0 && S.myPlays >= (S.topUps[0] ?? 0), F = ke(
      "div",
      { class: "al-card" },
      ke("div", { class: "al-card-h" }, ke("b", {}, `Add plays to ${S.player.title}`), ke("span", { class: "al-mono" }, S.plays === null || S.plays === void 0 ? "" : `${S.plays.toLocaleString()} left`)),
      Q(S, !1),
      ke("p", { class: "al-mute al-small" }, S.playsComing ? "Plays are on their way. Add more once they arrive." : S.myPlays === void 0 ? "Checking My player…" : T ? `Moved from My player · ${kc(S.myPlays, "play", "plays")} there.` : "My player needs plays first."),
      !T && !S.playsComing && S.myPlays !== void 0 ? ur({ class: "al-link", onClick: () => {
        u(""), t.openPlayer();
      } }, "Open My player") : null
    ), L = (J, Te, Me, Re) => ur(
      { class: "al-row", onClick: Re },
      ke("span", { class: "al-row-i", html: J }),
      ke("span", { class: "al-row-t" }, ke("b", {}, Te), ke("small", {}, Me)),
      ke("span", { class: "al-row-go", html: Pn.right })
    ), V = ke(
      "div",
      { class: "al-how" + (i ? " is-open" : "") },
      L(Pn.info, "How plays work", "Every play counts for the song’s owner", () => {
        i = !i, q();
      }),
      i ? ke("p", { class: "al-mute al-small" }, "A song counts as a play once you have heard 30 seconds of it, and that play goes to whoever owns the song, recorded on-chain for good. Skipping is free. When the plays run out the album waits for more: it never plays for free.") : null
    );
    return ke(
      "div",
      { class: "al-sheet", role: "dialog", "aria-label": "More" },
      ke("div", { class: "al-sheet-h" }, ke("b", {}, "More"), ur({ class: "al-icon", "aria-label": "Close", onClick: () => u(""), html: Pn.close })),
      S.mode === "open" ? F : null,
      ke(
        "div",
        { class: "al-rows" },
        L(Pn.grid, "My music", "Your albums and the radio", () => u("music")),
        L(Pn.radio, "Xtrata Radio", "FM · Liked · every song", () => {
          u(""), t.openPlayer();
        }),
        S.canMake ? L(Pn.gift, "Albums (admin)", "Make an album and fund copies", () => u("gifts")) : null,
        L(Pn.device, "This device", "Backup, history, Stacks wallet, returns", () => u("device")),
        V
      )
    );
  }
  function ee(S) {
    var Me, Re;
    const T = S.player, F = g == null ? void 0 : g.nowPlaying, L = F && T.tracks.some((N) => String(N.id) === String(F.tokenId)) ? String(F.tokenId) : null, V = !!(g != null && g.playing) && !!L, J = L ? (Re = (Me = t.radio()) == null ? void 0 : Me.getPosition) == null ? void 0 : Re.call(Me) : null;
    L && (V || ((J == null ? void 0 : J.current) ?? 0) > 0.5) && (y = T.id);
    const Te = !!L && y === T.id;
    return M(S, {
      songs: T.tracks.filter((N) => !N.hidden),
      current: L,
      started: Te,
      own: Te ? String((F == null ? void 0 : F.cover) || "") : "",
      out: S.plays === 0 && !S.playsComing,
      waiting: !!S.playsComing && !S.plays
    });
  }
  function q() {
    const S = s;
    if (r) {
      if (!S || S.mode !== "open") {
        e.hidden = !0, e.replaceChildren(), delete c.dataset.albumlist;
        return;
      }
      v(), e.hidden = !1, c.dataset.albumlist = "1", e.replaceChildren(...ee(S));
      return;
    }
    if (!S) {
      e.hidden = !0, e.replaceChildren();
      return;
    }
    v(), e.hidden = !1;
    const T = ke(
      "header",
      { class: "al-top" },
      ke("a", { class: "al-brand", href: "/radio" }, Mu("al-logo"), "Xtrata ", ke("b", {}, "Music")),
      S.mode === "open" ? ur({ class: "al-icon", "aria-label": "My music", onClick: () => u("music"), html: Pn.grid }) : null
    ), F = ke("div", { class: "al-body al-body--" + S.mode }, ...S.mode === "open" ? H(S) : A(S));
    e.replaceChildren(T, F, ...o === "more" ? [ke("div", { class: "al-scrim", onClick: () => u("") }), ie(S)] : []);
  }
  return {
    render(S) {
      if (r) {
        s = S, q();
        return;
      }
      const T = !!s;
      s = S, !S && (T || o) && (o = "", delete c.dataset.sheet), S ? c.dataset.view = "album" : delete c.dataset.view, S != null && S.asking ? c.dataset.asking = "1" : delete c.dataset.asking, q();
    },
    sheet: () => o,
    setSheet: u
  };
}
const tN = "(?:https?:\\/\\/(?:radio\\.)?xtrata\\.xyz)?", nN = (e, t) => {
  if (typeof t != "string") return null;
  const n = t.match(new RegExp(`<(?:${e})\\b[^>]*\\bsrc=["']${tN}\\/inscription\\/(\\d{1,9})["']`, "i"));
  return n ? Number(n[1]) : null;
}, rN = (e) => nN("source|audio", e), oN = 48 * 1024 * 1024;
function sN(e) {
  const t = /^data:(audio\/[^;,]+)[^,]*?(;base64)?,(.*)$/s.exec(e);
  if (!t) throw new Error("unreadable audio");
  if (!t[2]) return e;
  const n = atob(t[3].replace(/\s+/g, "")), r = new Uint8Array(n.length);
  for (let s = 0; s < n.length; s++) r[s] = n.charCodeAt(s);
  return URL.createObjectURL(new Blob([r], { type: t[1] }));
}
function iN(e) {
  const t = e.fetch ?? ((...p) => fetch(...p));
  let n = null, r = null, s = "", o = null;
  const i = (p) => {
    n = p, e.changed();
  }, c = () => {
    var p;
    if (o == null || o.abort(), o = null, r)
      try {
        r.pause(), r.removeAttribute("src"), (p = r.load) == null || p.call(r);
      } catch {
      }
    s.startsWith("blob:") && URL.revokeObjectURL(s), s = "";
  };
  async function a(p, d, g = 0) {
    var A, M, H;
    const b = "/inscription/" + p, v = await t(b, { signal: d }), y = (v.headers.get("content-type") || "").toLowerCase();
    if (!v.ok)
      throw await ((A = v.body) == null ? void 0 : A.cancel()), new Error("not found");
    if (y.startsWith("audio/"))
      return await ((M = v.body) == null ? void 0 : M.cancel()), b;
    if (!y.includes("text/html"))
      throw await ((H = v.body) == null ? void 0 : H.cancel()), new Error("not a song");
    const $ = await v.text();
    if ($.length > oN) throw new Error("too large");
    const U = $.match(/<(?:source|audio)\b[^>]*\bsrc=["'](data:audio\/[^"']+)["']/i);
    if (U) return sN(U[1].replace(/&amp;/g, "&"));
    const R = g === 0 ? rN($) : null;
    if (R) return a(Number(R), d, 1);
    throw new Error("no audio");
  }
  async function u(p) {
    var g;
    c();
    const d = o = new AbortController();
    i({ id: p, state: "loading" });
    try {
      const b = await a(p, d.signal);
      if (d.signal.aborted) {
        b.startsWith("blob:") && URL.revokeObjectURL(b);
        return;
      }
      if (s = b, r || (r = e.audio ? e.audio() : new Audio(), r.addEventListener("ended", () => {
        (n == null ? void 0 : n.state) === "playing" && (c(), i(null));
      }), r.addEventListener("error", () => {
        if ((n == null ? void 0 : n.state) === "playing") {
          const v = n.id;
          c(), i({ id: v, state: "error" });
        }
      })), (g = e.quiet) == null || g.call(e), r.src = b, await r.play(), d.signal.aborted) return;
      i({ id: p, state: "playing" });
    } catch {
      if (d.signal.aborted) return;
      c(), i({ id: p, state: "error" });
    }
  }
  return {
    state: (p) => (n == null ? void 0 : n.id) === p ? n.state : "idle",
    toggle: (p) => {
      (n == null ? void 0 : n.id) === p && n.state !== "error" ? (c(), i(null)) : u(p);
    },
    stop: () => {
      n && (c(), i(null));
    }
  };
}
const aN = ["Earned", "Claim", "Yours"], cN = ["Connect", "Link", "Name"], cn = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, Jn = (e, t, n, r = !1) => {
  const s = cn("button", e, t);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, Sm = (e, t, n, r = !1) => {
  const s = Jn("al-album", "", n, r), o = cn("span", "al-album__t");
  return o.append(cn("b", "", e), cn("span", "", t)), s.append(o), s;
}, lN = (e) => `No. ${String(e).padStart(4, "0")}`, uN = (e) => e.main ? e.linked ? 2 : 1 : 0;
function dN(e) {
  const t = document.documentElement;
  let n = !1, r = "", s = null;
  const o = (i) => {
    if (s && r === i.art) return s;
    r = i.art, s = cn("div", "aw-art");
    const c = document.createElement("iframe");
    return c.src = i.art, c.title = `${i.tier.name} record. Drag to turn it.`, c.setAttribute("sandbox", "allow-scripts"), s.append(c), s;
  };
  return {
    showing: () => n,
    /** `otherActive`: an album or a welcome screen owns the mount right now, so this view only steps aside. */
    render(i, c = !1) {
      if (!i) {
        n && !c && (e.hidden = !0, e.replaceChildren(), delete t.dataset.view, delete t.dataset.asking), n && (delete t.dataset.award, r = "", s = null), n = !1;
        return;
      }
      n = !0, t.dataset.view = "album", t.dataset.award = i.screen, i.asking ? t.dataset.asking = "1" : delete t.dataset.asking;
      const a = cn("header", "al-top"), u = cn("a", "al-brand");
      u.href = "/radio", u.append(Mu("al-logo"), cn("span", "", "Xtrata "), cn("b", "", "Music")), a.append(u);
      const p = cn("div", "al-welcome"), d = i.screen, g = i.tier.name, b = typeof i.name == "string" && i.name ? i.name : null;
      if (p.append(d === "have" ? _u(cN, uN(i)) : _u(aN, d === "making" ? 2 : d === "yours" ? 3 : 1)), d === "making") {
        const R = cn("div", "tier-disc tier-disc--mid");
        R.dataset.tier = i.tier.id, R.append(cn("span", "tier-disc__mark", i.tier.mark)), p.append(R);
      } else if (d !== "have" && d !== "get") {
        const R = o(i);
        R.classList.toggle("aw-art--small", d === "name"), p.append(R);
      }
      const v = d === "ready" ? `Your ${g} record is ready` : d === "name" ? "Put your name on it?" : d === "have" ? "Use the name in your wallet" : d === "get" ? "Get a .btc name" : d === "making" ? "Making your record" : "It’s yours";
      p.append(cn("h1", "", v));
      const y = (R, A = "") => p.append(cn("p", A, R)), $ = [];
      if (d === "ready")
        y(`You’ve paid artists for ${i.need.toLocaleString()} plays. That makes you an Xtrata Music Hero.`), $.push(Jn("al-primary", `Claim my ${g} record`, () => i.go("name"), i.busy), cn("p", "al-hint", "Free. One tap with Face ID or your fingerprint."), Jn("al-link", "Later", i.later));
      else if (d === "name")
        b ? (y(`Your record will carry ${b} beside your player’s address.`), $.push(Jn("al-primary", `Claim with ${b}`, () => i.claim("auto"), i.busy), Jn("al-link", "Use my address only", () => i.claim("none"), i.busy))) : i.name === null ? (y("Right now it will carry your player’s address. A .btc name makes it yours at a glance."), $.push(
          Sm("I have a name in Leather or Xverse", "Connect that wallet and link your player to it", () => i.go("have"), i.busy),
          Sm("I want to get a name", "Where to get one, and how to put it on your player", () => i.go("get"), i.busy),
          Jn("al-primary", "Claim with my address", () => i.claim("none"), i.busy)
        )) : (y("Could not check for a .btc name just now.", "ppp-warn"), $.push(Jn("al-primary", "Check again", i.refresh, i.busy), Jn("al-link", "Claim with my address only", () => i.claim("none"), i.busy))), $.push(cn("p", "al-hint", "What is on the plaque cannot be changed afterwards.")), $.push(Jn("al-link", "Later", i.later));
      else if (d === "have")
        i.main ? !i.linked && i.canLink ? (y(`Link this player to ${i.main}. Your plays and likes are then credited to that wallet’s name. One signature in your wallet: nothing is spent.`), $.push(Jn("al-primary", "Link my player", i.link, i.busy))) : i.linked ? b ? (y(`Found it: ${b}. It goes on your plaque beside your player’s address.`), $.push(Jn("al-primary", `Claim with ${b}`, () => i.claim("auto"), i.busy))) : (y(i.name === null ? `${i.main} has no primary .btc name yet. Set one in your wallet, then check again.` : "Could not check for the name just now.", i.name === null ? "" : "ppp-warn"), $.push(Jn("al-primary", "Check again", i.refresh, i.busy))) : (y(`Linking is not open for ${i.main} right now. You can send a name to your player instead.`, "ppp-warn"), $.push(Jn("al-primary", "Show me how", () => i.go("get"), i.busy))) : (y("Connect the Leather or Xverse wallet that holds your .btc name."), $.push(Jn("al-primary", "Connect my wallet", i.connect, i.busy))), $.push(Jn("al-link", "Back", () => i.go("name")));
      else if (d === "get") {
        const R = cn("ol", "aw-steps"), A = cn("li");
        A.append("Get a name at BNS One. You need a Stacks wallet (Leather or Xverse) with a little STX. ");
        const M = cn("a", "", "Open BNS One ↗");
        M.href = "https://bns.one", M.target = "_blank", M.rel = "noopener", A.append(M);
        const H = cn("li");
        H.append("Then come back and choose “I have a name in Leather or Xverse”. Or send the name to your player’s own address:", cn("span", "ppp-addr-full", i.player), i.copyAddress());
        const Q = cn("li", "", "Check again, and your name shows on the preview before you claim.");
        R.append(A, H, Q), p.append(R), $.push(Jn("al-primary", "I have my name: check again", () => {
          i.refresh(), i.go("name");
        }, i.busy), Jn("al-link", "Back", () => i.go("name")));
      } else if (d === "making") {
        if (y("It is being written to Xtrata with your plaque on it. About a minute: keep this page open and it carries on by itself."), i.claimLink) {
          const R = cn("p", "al-hint"), A = cn("a", "", "See the claim on-chain ↗");
          A.href = i.claimLink, A.target = "_blank", A.rel = "noopener", R.append(A), p.append(R);
        }
      } else if (y(`${g} record ${lN(i.number)}${i.inscription !== void 0 ? ` · Xtrata inscription #${i.inscription}` : ""}. In your player now, and yours for good.`), $.push(Jn("al-primary", "See it in my player", i.done)), i.inscription !== void 0) {
        const R = cn("a", "al-link", "Open it full screen ↗");
        R.href = `/i/${i.inscription}`, R.target = "_blank", R.rel = "noopener", $.push(R);
      }
      if (i.status.length) {
        const R = cn("div", "al-status");
        R.setAttribute("role", "status"), R.append(...i.status), p.append(R);
      }
      i.asking ? p.append(cn("p", "al-hint al-hint--ask", "Continue in the box below.")) : p.append(...$);
      const U = cn("div", "al-body al-body--welcome");
      U.append(p), e.hidden = !1, e.replaceChildren(a, U);
    }
  };
}
const Be = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, En = (e, t, n = "") => {
  const r = Be("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, jl = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), xm = (e) => {
  const t = Br(e).length;
  return `${t} ${t === 1 ? "song" : "songs"}`;
};
function Rl(e, t, n = "", r = "") {
  const s = Be("span", "", "ppp-rel-art" + (e ? "" : " is-blank") + (r ? " " + r : "")), o = e || n;
  if (o) {
    const i = document.createElement("img");
    i.src = o, i.alt = "", i.decoding = "async", s.append(i);
  }
  return e || s.append(Be("span", t)), s;
}
const tf = (e) => !!e && tu(e.id) && typeof e.title == "string" && Array.isArray(e.tracks) && e.tracks.length > 0 && typeof e.artist == "string";
function fN(e) {
  let t = null, n = { copies: !1, sales: !1 }, r = !1, s = "", o = "";
  const i = (() => {
    try {
      const C = new URLSearchParams(location.search).get("release");
      return tu(C) ? C : null;
    } catch {
      return null;
    }
  })();
  let c = i ? { id: i } : null;
  const a = (C) => "xtrata.radio.releases.shelf.v1:" + C;
  let u = null;
  const p = (C) => "xtrata.radio.rack.archived.v1:" + C;
  let d = null;
  const g = (C, P, ne) => {
    const ae = Array.isArray(P) ? P.filter(tu) : [];
    d = { for: C, ids: new Set(ae) }, ne && e.store.set(p(C), ae.length ? JSON.stringify(ae) : null);
  }, b = () => {
    const C = e.player().address;
    if (!C) return /* @__PURE__ */ new Set();
    if ((d == null ? void 0 : d.for) !== C)
      try {
        g(C, JSON.parse(e.store.get(p(C)) || "[]"), !1);
      } catch {
        g(C, [], !1);
      }
    return d.ids;
  };
  let v = !1, y = -1 / 0;
  const $ = (C, P, ne) => {
    const ae = Array.isArray(P) ? P.filter(tf).map((be) => ({ ...be, hidden: !!be.hidden })) : [];
    u = { for: C, albums: ae, fresh: ne }, ne && e.store.set(a(C), JSON.stringify(ae));
  }, U = (C) => {
    try {
      $(C, JSON.parse(e.store.get(a(C)) || "[]"), !1);
    } catch {
      $(C, [], !1);
    }
  }, R = () => {
    const C = e.player().address;
    return C && (u == null ? void 0 : u.for) === C ? u.albums : [];
  };
  async function A(C, P = "", ne) {
    const ae = e.player();
    if (!ae.address || !ae.unlocked)
      return o = "Unlock your player first.", e.changed(), !1;
    if (v) return !1;
    v = !0, o = "", e.changed();
    try {
      const be = await e.signShelf(C, P), Ve = await e.json("/radio/release/shelf", jl(ne ? { ...be, fund: ne } : be));
      return $(ae.address, Ve == null ? void 0 : Ve.albums, !0), Array.isArray(Ve == null ? void 0 : Ve.archived) && g(ae.address, Ve.archived, !0), H(Ve == null ? void 0 : Ve.pay) ? ie(ae.address, Ve.pay) : C === "add" && ie(ae.address, null, P), !0;
    } catch (be) {
      return C !== "list" && (o = be.message || "That did not work. Try again."), !1;
    } finally {
      v = !1, e.changed();
    }
  }
  const M = (C) => "xtrata.radio.releases.orders.v1:" + C, H = (C) => !!C && /^[0-9a-f]{16}$/.test(C.order) && tu(C.release) && typeof C.to == "string" && /^\d{1,12}$/.test(C.amount) && typeof C.memo == "string", Q = (C) => {
    if (!C) return {};
    try {
      const P = JSON.parse(e.store.get(M(C)) || "{}");
      return P && typeof P == "object" ? Object.fromEntries(Object.entries(P).filter(([, ne]) => H(ne))) : {};
    } catch {
      return {};
    }
  };
  function ie(C, P, ne = (P == null ? void 0 : P.release) ?? "") {
    var be;
    const ae = Q(C);
    P ? ae[P.release] = { ...((be = ae[P.release]) == null ? void 0 : be.order) === P.order ? ae[P.release] : {}, ...P } : delete ae[ne], e.store.set(M(C), Object.keys(ae).length ? JSON.stringify(ae) : null);
  }
  const ee = /* @__PURE__ */ new Set(), q = /* @__PURE__ */ new Map();
  async function S(C, P, ne = !1) {
    var ae, be;
    if (!ee.has(P.order)) {
      ee.add(P.order), q.set(P.order, e.now()), ne && (o = "", e.changed());
      try {
        const Ve = await e.json("/radio/release/paid", jl({ order: P.order, ...P.txid ? { txid: P.txid } : {} }));
        (Ve == null ? void 0 : Ve.status) === "paid" ? (ie(C, null, P.release), P.split && ((ae = e.albumArrived) == null || ae.call(e)), ((be = c == null ? void 0 : c.view) == null ? void 0 : be.id) === P.release && (c.view = { ...c.view, added: c.view.added + 1 }), o = "", ee.delete(P.order), (u == null ? void 0 : u.for) === C && (u.fresh = !1), e.player().unlocked && await A("list")) : (H(Ve) && ie(C, { ...P, ...Ve }), ne && (Ve == null ? void 0 : Ve.status) === "pending" && (o = "No payment found yet. If you have just paid, give it a minute and check again."));
      } catch (Ve) {
        /did not go through|does not pay this order/.test(Ve.message || "") && ie(C, { ...P, txid: void 0, status: "pending" }), (ne || P.txid) && (o = Ve.message || "The payment could not be checked right now. Nothing is lost.");
      } finally {
        ee.delete(P.order), e.changed();
      }
    }
  }
  async function T(C, P, ne) {
    if (!s) {
      s = "Approve the payment in your wallet…", o = "", e.changed();
      try {
        if (ne.split && !e.paySplit) throw new Error("Paying for this album is not available here.");
        const ae = ne.split ? await e.paySplit(C, ne) : await e.pay(C, ne.to, BigInt(ne.amount), ne.memo), be = { ...ne, txid: ae || void 0, status: "confirming" };
        ie(P, be), s = "", S(P, be);
      } catch (ae) {
        o = /cancel/i.test(ae.message || "") ? "Payment cancelled. Nothing was sent." : ae.message || "Not paid. Nothing was sent.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  async function F(C, P, ne) {
    if (!(s || !e.playerPay)) {
      s = "Confirm in the listening wallet box…", o = "", e.changed();
      try {
        const ae = await e.playerPay.pay(P, ne), be = { ...P, txid: ae || void 0, status: "confirming" };
        ie(C, be), s = "", S(C, be);
      } catch (ae) {
        o = /cancel/i.test(ae.message || "") ? "Payment cancelled. Nothing was paid." : ae.message || "Not paid. Nothing was sent.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  async function L(C) {
    const P = e.player();
    if (Te(C) > 0n) {
      if (!await Me(C) || !P.address) return;
    } else if (!await A("add", C.id) || !P.address) return;
    const ne = Q(P.address)[C.id];
    ne && await F(P.address, ne, C.title);
  }
  const V = (C, P) => {
    const ne = e.playerPay;
    if (!(ne != null && ne.can())) return null;
    const ae = ne.balance(), be = C + ne.fee(P);
    return ae === void 0 ? { ok: !0 } : ae >= be ? { ok: !0 } : { ok: !1, has: ae, needs: be };
  };
  async function J(C) {
    const P = e.player();
    if (Te(C) > 0n) {
      if (!await Me(C) || !P.address) return;
    } else if (!await A("add", C.id) || !P.address) return;
    const ne = Q(P.address)[C.id], ae = e.main();
    ne && ae && await T(ae, P.address, ne);
  }
  const Te = (C) => {
    var ne, ae;
    const P = (ae = (ne = C.edition) == null ? void 0 : ne.terms) == null ? void 0 : ae.plays;
    return P && /^\d{1,12}$/.test(P) ? BigInt(P) : 0n;
  };
  async function Me(C) {
    const P = e.player();
    if (!P.address || !e.album)
      return o = "Your player needs an update before it can take this album. Try again shortly.", e.changed(), !1;
    let ne;
    try {
      ne = await e.album.next(P.address);
    } catch {
      return o = "Could not pick a wallet for this album right now. Try again.", e.changed(), !1;
    }
    if (!Number.isSafeInteger(ne) || ne < 1)
      return o = "Could not pick a wallet for this album right now. Try again.", e.changed(), !1;
    for (let ae = 0; ae < 5; ae++, ne++) {
      let be;
      try {
        be = await e.album.bind(ne);
      } catch (Ve) {
        return o = Ve.message || "Your player could not make a wallet for this album.", e.changed(), !1;
      }
      if (await A("add", C.id, be)) return !0;
      if (!/just taken/.test(o)) return !1;
    }
    return !1;
  }
  function Re() {
    if (r || (r = !0, e.json("/radio/release/config").then((P) => {
      t = (P == null ? void 0 : P.enabled) === !0, n = { copies: t && (P == null ? void 0 : P.copies) === !0, sales: t && (P == null ? void 0 : P.sales) === !0 };
    }, () => {
      t = !1, r = !1;
    }).finally(e.changed)), !t) return;
    if (c && !c.view && !c.error) {
      const P = c;
      P.error = "", e.json("/radio/release/view?id=" + P.id).then(
        (ne) => {
          tf(ne) ? (P.view = ne, delete P.error) : P.error = "This release could not be read.";
        },
        (ne) => {
          P.error = ne.message || "This release could not be opened right now.";
        }
      ).finally(e.changed);
    }
    const C = e.player();
    if (C.address) {
      (u == null ? void 0 : u.for) !== C.address && U(C.address), C.unlocked && !(u != null && u.fresh) && !v && e.now() - y > 6e4 && (y = e.now(), A("list"));
      for (const P of Object.values(Q(C.address)))
        if ((P.txid || P.status === "confirming") && !ee.has(P.order) && e.now() - (q.get(P.order) ?? -1 / 0) > 2e4) {
          const ne = C.address;
          S(ne, P).then(() => {
            setTimeout(() => e.changed(), 20500);
          });
        }
    }
  }
  const N = () => t ? R().filter((C) => !C.hidden) : [];
  function _(C, P) {
    const ne = Be("ol", "", "ppp-rel-songs");
    return C.forEach((ae, be) => {
      const Ve = Be("li");
      Ve.append(Rl(e.art.song(ae.id, !0) || "", String(be + 1), P), Be("span", ae.title)), ne.append(Ve);
    }), ne;
  }
  function se() {
    if (!t || !c || c.dismissed) return [];
    if (!c.view) return c.error ? [Be("p", `♫ ${c.error}`, "ppp-warn")] : [Be("p", "♫ Opening this release…", "ppp-mute")];
    const C = c.view, P = Be("div", "", "ppp-release-in"), ne = Be("p", "", "ppp-release-in__h"), ae = BigInt(/^\d{1,12}$/.test(C.price ?? "") ? C.price : "0");
    ne.append(Be("b", C.title), Be("span", `${C.subtitle || e.who(C.artist)} · ${xm(C)}${ae > 0n ? ` · ${io(ae)} STX` : ""}`));
    const be = Br(C), Ve = e.art.cover(C.cover) || (C.cover ? "" : be[0] && e.art.song(be[0].id, !0) || ""), Pe = Be("div", "", "ppp-rel-top");
    Pe.append(Rl(Ve, "💿", "", "is-cover"), ne), P.append(Pe, _(be.map((ce) => ({ id: ce.id, title: ce.title || `#${ce.id}` })), e.art.cover(C.cover))), P.append(Be("p", `Released by ${e.who(C.artist)}. ${C.added === 1 ? "1 player has" : `${C.added.toLocaleString()} players have`} added it.`, "ppp-mute"));
    const { lines: at, row: ut } = $e(C, "above");
    return P.append(...at), ut.append(En("Not now", () => {
      c && (c.dismissed = !0), e.changed();
    }, "quiet")), P.append(ut), s && P.append(Be("p", s, "ppp-cyan")), o && P.append(Be("p", o, "ppp-warn")), [P];
  }
  function $e(C, P) {
    var at, ut;
    const ne = { lines: [], append(...ce) {
      this.lines.push(...ce);
    } }, ae = BigInt(/^\d{1,12}$/.test(C.price ?? "") ? C.price : "0"), be = e.player(), Ve = R().find((ce) => ce.id === C.id), Pe = Be("div", "", "ppp-award__row");
    if (Ve)
      ne.append(Be("p", "In your player ✓ It stays there until you hide or remove it.", "ppp-ok")), Pe.append(En("Play it", () => e.open(C), "primary"));
    else if (!be.address)
      ne.append(Be("p", `Make your player first (${P}), then add this album to it. It plays with your own plays, and every play pays the artist.`, "ppp-mute")), P !== "above" && Pe.append(En("Make my player", () => window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), "primary"));
    else if (!be.unlocked)
      ne.append(Be("p", "Unlock your player to add this album to it.", "ppp-mute")), P !== "above" && Pe.append(En("Unlock my player", () => window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), "primary"));
    else if (ae > 0n) {
      const ce = Q(be.address)[C.id], Xt = e.main(), nn = `${io((ce == null ? void 0 : ce.amount) ?? ae)} STX`;
      if (ce != null && ce.txid || (ce == null ? void 0 : ce.status) === "confirming") {
        ne.append(Be("p", "Payment sent ✓ Waiting for it to confirm (a few minutes). The album appears in your player by itself.", "ppp-ok"));
        const en = En("Check now", () => void S(be.address, ce, !0));
        en.disabled = ee.has(ce.order), Pe.append(en);
      } else {
        const en = Te(C);
        if (en > 0n) {
          const K = BigInt((ce == null ? void 0 : ce.amount) ?? ae);
          ne.append(Be("p", `This album costs ${nn}, paid in one go: ${io(K - en)} STX goes straight to ${e.who(C.artist)}, and ${io(en)} STX goes into a new album wallet in your player, as about ${(((ut = (at = C.edition) == null ? void 0 : at.terms) == null ? void 0 : ut.playsApprox) ?? 0).toLocaleString()} plays of this album. Xtrata takes nothing and never holds the money. When those plays run out it plays from your own.`, "ppp-mute"));
        } else ne.append(Be("p", `This album costs ${nn}. You pay ${e.who(C.artist)} directly: Xtrata takes nothing, never holds the money and cannot refund it. Once paid it is in your player for good, and it plays with your own plays.`, "ppp-mute"));
        const E = V(BigInt((ce == null ? void 0 : ce.amount) ?? ae), en > 0n || !!(ce != null && ce.split));
        if (E && !E.ok && ne.append(Be("p", `Your player has ${io(E.has)} STX: not enough for ${nn} and the network fee (${io(E.needs)} STX in all). Add plays under You, or pay from a Stacks wallet.`, "ppp-warn")), !n.sales && !ce) ne.append(Be("p", "Buying is paused right now.", "ppp-warn"));
        else if (ce) {
          if (E != null && E.ok) {
            const re = En(`Pay ${nn} from my player`, () => void F(be.address, ce, C.title), "primary");
            re.disabled = !!s, Pe.append(re);
          }
          if (Xt) {
            const re = En(`Pay ${nn} from my wallet`, () => void T(Xt, be.address, ce), E != null && E.ok ? "" : "primary");
            re.disabled = !!s, Pe.append(re);
          } else ce.split ? (ne.append(Be("p", E != null && E.ok ? "Or connect a Stacks wallet (Xverse or Leather): one approval pays the artist and your album wallet together." : "Connect a Stacks wallet (Xverse or Leather) to pay: one approval pays the artist and your album wallet together.", "ppp-mute")), Pe.append(En("Connect Stacks wallet", Nu, E != null && E.ok ? "" : "primary"))) : (ne.append(Be("p", E != null && E.ok ? "Or connect a Stacks wallet, or pay from any wallet exactly like this:" : "Connect a Stacks wallet to pay here. Or pay from any wallet, exactly like this:", "ppp-mute")), Pe.append(En("Connect Stacks wallet", Nu, E != null && E.ok ? "" : "primary")));
          if (!ce.split) {
            const re = Be("div", "", "ppp-rel-pay"), W = (fe, we, Je) => {
              const Ge = Be("p");
              return Ge.append(Be("span", fe), Be("code", we), zr(`order-${Je}:${ce.order}`, "Copy", () => we, "tiny", e.changed)), Ge;
            };
            re.append(W("Send", io(ce.amount) + " STX", "amount"), W("To", ce.to, "to"), W("Memo", ce.memo, "memo")), ne.append(re, Be("p", "The memo is what ties the payment to your player. Without it the album cannot be added.", "ppp-mute"));
          }
          const K = En("I have paid: check", () => void S(be.address, ce, !0));
          K.disabled = ee.has(ce.order), Pe.append(K);
        } else {
          if (E != null && E.ok) {
            const re = En(`Buy · ${nn} from my player`, () => void L(C), "primary");
            re.disabled = v || !!s, Pe.append(re);
          }
          const K = En(E != null && E.ok ? "Pay from a Stacks wallet" : `Buy · ${nn}`, () => void J(C), E != null && E.ok ? "" : "primary");
          K.disabled = v || !!s, Pe.append(K);
        }
      }
    } else {
      ne.append(Be("p", "Add it and it stays in your player. It plays with your own plays, and every play pays the artist.", "ppp-mute"));
      const ce = En("Add to my player", () => {
        A("add", C.id).then((Xt) => {
          var nn;
          Xt && ((nn = c == null ? void 0 : c.view) == null ? void 0 : nn.id) === C.id && (c.view = { ...c.view, added: c.view.added + 1 });
        });
      }, "primary");
      ce.disabled = v, Pe.append(ce);
    }
    return { lines: ne.lines, row: Pe };
  }
  function Se(C) {
    if (!t) return [Be("p", "Buying is not open right now.", "ppp-mute")];
    const { lines: P, row: ne } = $e(C, "under You");
    return [...P, ...ne.childElementCount ? [ne] : [], ...s ? [Be("p", s, "ppp-cyan")] : [], ...o ? [Be("p", o, "ppp-warn")] : []];
  }
  const Le = () => {
    var C;
    return `${s}|${o}|${v}|${(C = e.playerPay) != null && C.can() ? String(e.playerPay.balance() ?? "?") : "-"}|${JSON.stringify(Q(e.player().address))}|${R().map((P) => P.id + ":" + (P.copy ?? "")).join(",")}`;
  }, Ae = (C) => {
    const P = R().find((ne) => ne.id === C);
    return P ? P.copy ?? null : void 0;
  };
  let Ee = !1;
  function ye() {
    const C = t ? R() : [];
    if (!C.length) return null;
    const P = Be("details", "", "ppp-release-manage");
    P.open = Ee, P.ontoggle = () => {
      Ee = P.open;
    };
    const ne = C.filter((be) => be.hidden).length;
    P.append(Be("summary", `Albums I added (${C.length}${ne ? `, ${ne} hidden` : ""})`));
    const ae = e.player().unlocked;
    ae || P.append(Be("p", "Unlock your player to hide or remove an album.", "ppp-mute"));
    for (const be of C) {
      const Ve = Be("div", "", "ppp-release-row" + (be.hidden ? " is-hidden" : "")), Pe = Be("span", "", "ppp-release-row__t");
      Pe.append(Be("b", be.title), Be("span", `${be.subtitle || e.who(be.artist)}${be.hidden ? " · hidden" : ""}`));
      const at = En(be.hidden ? "Show" : "Hide", () => void A(be.hidden ? "show" : "hide", be.id), "tiny"), ut = En("Remove", () => void A("remove", be.id), "tiny");
      at.disabled = ut.disabled = !ae || v, Ve.append(Pe, at, ut), P.append(Ve);
    }
    return P.append(Be("p", "Hide keeps an album but out of sight. Remove takes it off your player; you can add it again from its link.", "ppp-mute")), o && !c && P.append(Be("p", o, "ppp-warn")), P;
  }
  let le = null, Ze = [], z = null;
  const k = Be("input");
  k.maxLength = 60, k.placeholder = "Title of the single, EP or album", k.setAttribute("aria-label", "Release title");
  const O = Be("input");
  O.maxLength = 80, O.placeholder = "Artist name shown under the title", O.setAttribute("aria-label", "Artist name");
  const D = Be("input");
  D.inputMode = "numeric", D.placeholder = "Cover: an inscription number (optional; the first song’s artwork if left empty)", D.setAttribute("aria-label", "Cover inscription number");
  const Z = Be("input");
  Z.inputMode = "decimal", Z.placeholder = "Price in STX, e.g. 2 (0 makes it free)", Z.setAttribute("aria-label", "Price in STX");
  let oe = null;
  const me = (C, P, ne = "") => {
    oe = (oe == null ? void 0 : oe.id) === C && oe.what === P ? null : { id: C, what: P }, (oe == null ? void 0 : oe.what) === "price" && (Z.value = ne), o = "", e.changed();
  };
  async function Ne(C, P) {
    if (s) return;
    const ne = sC(Z.value);
    if (ne === null || !nC(ne)) {
      o = "A price is 0 (free), or 0.1 to 1,000 STX.", e.changed();
      return;
    }
    s = "Sign in your wallet (nothing is spent)…", o = "", e.changed();
    try {
      const ae = { artist: C, release: P.id, price: ne.toString(), issued: e.now() }, be = await e.sign(C, rC(ae));
      s = "Saving the price…", e.changed(), await e.json("/radio/release/price", jl({ request: ae, signature: be })), o = ne > 0n ? `Price set ✓ “${P.title}” now costs ${io(ne)} STX, paid straight to this wallet.` : `“${P.title}” is free again ✓`, oe = null, je(C, !0);
    } catch (ae) {
      o = ae.message || "The price was not changed.";
    } finally {
      s = "", e.changed();
    }
  }
  const de = (C) => `${location.origin}${location.pathname}?release=${C}`;
  function te(C) {
    le = { for: C, loading: !0 }, Ze = [], e.changed(), e.json("/radio/release/songs?wallet=" + encodeURIComponent(C)).then(
      (P) => {
        const ne = Array.isArray(P == null ? void 0 : P.songs) ? P.songs.filter((ae) => Number.isSafeInteger(ae == null ? void 0 : ae.id) && typeof ae.title == "string") : null;
        le = ne ? { for: C, songs: ne, more: !!P.more } : { for: C, error: "Your songs could not be read right now." };
      },
      (P) => {
        le = { for: C, error: P.message || "Your songs could not be read right now." };
      }
    ).finally(e.changed);
  }
  function je(C, P = !1) {
    !P && (z == null ? void 0 : z.for) === C && e.now() - z.at < 6e4 || (z = { for: C, list: (z == null ? void 0 : z.for) === C ? z.list : [], at: e.now() }, e.json("/radio/release/by?artist=" + encodeURIComponent(C)).then((ne) => {
      Array.isArray(ne == null ? void 0 : ne.releases) && (z = { for: C, list: ne.releases.filter(tf), at: e.now() });
    }, () => {
    }).finally(e.changed));
  }
  async function et(C) {
    if (!s) {
      s = "Checking your release…", o = "", e.changed();
      try {
        const P = D.value.trim().replace(/^#/, ""), ne = H2({ title: k.value.trim(), subtitle: O.value.trim(), tracks: [...Ze], cover: P ? Number(P) : null });
        s = "Sign in your wallet (nothing is spent)…", e.changed();
        const ae = { artist: C, hash: U2(ne), issued: e.now() }, be = await e.sign(C, eC(ae));
        s = "Releasing…", e.changed();
        const Ve = await e.json("/radio/release/create", jl({ definition: ne, request: ae, signature: be }));
        o = `${Ve.existing ? "Already released" : "Released"} ✓ “${Ve.title}”. Its link is below.`, Ze = [], k.value = "", D.value = "", e.audition.stop(), je(C, !0);
      } catch (P) {
        o = P.message || "Not released.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  const Rt = () => {
    queueMicrotask(() => e.audition.stop());
  }, it = /* @__PURE__ */ new Set();
  function wt(C) {
    const P = Ze.map((E) => C.find((K) => K.id === E)).filter((E) => !!E), ne = D.value.trim().replace(/^#/, ""), ae = /^\d{1,9}$/.test(ne) ? Number(ne) : null, be = e.art.cover(ae), Ve = P[0] ? e.art.song(P[0].id, !0) : null, Pe = Be("div", "", "ppp-release-preview");
    Pe.append(Be("p", "How it will look", "ppp-featured__h"));
    const at = Be("p", "", "ppp-release-in__h"), ut = Be("b", k.value.trim() || "Untitled"), ce = Be("span", `${O.value.trim() || e.who(e.main())} · ${P.length} ${P.length === 1 ? "song" : "songs"}`);
    at.append(ut, ce);
    const Xt = Be("div", "", "ppp-rel-top");
    Xt.append(Rl(ae ? be : Ve || "", "💿", "", "is-cover"), at), Pe.append(Xt, _(P.map((E) => ({ id: E.id, title: E.title })), be));
    const nn = P.filter((E) => e.art.song(E.id, !0) === null).length, en = [];
    ae && !be && en.push(`Looking for an image in #${ae}… If none appears, that inscription is not a picture.`), nn && en.push(`Finding artwork for ${nn} ${nn === 1 ? "song" : "songs"}…`), !nn && P.some((E) => e.art.song(E.id, !1) === "") && en.push(`A numbered square is a song with no artwork of its own${be ? ": it shows the cover, dimmed" : ""}.`);
    for (const E of en) Pe.append(Be("p", E, "ppp-mute"));
    return k.oninput = () => {
      ut.textContent = k.value.trim() || "Untitled";
    }, O.oninput = () => {
      ce.textContent = `${O.value.trim() || e.who(e.main())} · ${P.length} ${P.length === 1 ? "song" : "songs"}`;
    }, D.onchange = () => e.changed(), Pe;
  }
  function lt() {
    var ne;
    const C = e.main();
    if (!t || !C)
      return le && (le = null, Ze = [], Rt()), null;
    const P = [Be("p", "Put your own songs out as a single, an EP or an album. Listeners add it to their player, and every play pays you. Nothing to pay, and no money passes through Xtrata.", "ppp-mute")];
    if (le && le.for !== C && (le = null, Ze = [], it.clear(), Rt()), !le) P.push(En("Show the songs in my wallet", () => te(C), "primary"));
    else if (le.loading) P.push(Be("p", "Reading your wallet…", "ppp-cyan"));
    else if (le.error) P.push(Be("p", le.error, "ppp-warn"), En("Try again", () => te(C)));
    else if (!le.songs.length) P.push(Be("p", "No songs found in this wallet. A release is made by the wallet that holds its song masters.", "ppp-mute"));
    else {
      P.push(Be("p", "Tap your songs in the order they should play. Tap one again to take it out.", "ppp-cyan"));
      const ae = Be("div", "", "ppp-release-songs");
      for (const Pe of le.songs) {
        const at = Ze.indexOf(Pe.id), ut = Be("div", "", "ppp-release-song" + (at >= 0 ? " is-on" : "")), ce = e.audition.state(Pe.id);
        ce !== "idle" && it.add(Pe.id);
        const Xt = En(ce === "playing" ? "❚❚" : ce === "loading" ? "…" : "▶", () => e.audition.toggle(Pe.id), "ppp-release-hear" + (ce === "playing" ? " is-on" : ""));
        Xt.setAttribute("aria-label", ce === "playing" ? `Stop ${Pe.title}` : `Listen to ${Pe.title}`), Xt.title = ce === "error" ? "This song could not be played just now" : ce === "playing" ? "Stop" : "Listen (free: it is your own song)";
        const nn = e.art.song(Pe.id, at >= 0 || it.has(Pe.id)), en = En("", () => {
          Ze = at >= 0 ? Ze.filter((E) => E !== Pe.id) : [...Ze, Pe.id], e.changed();
        }, "ppp-release-pick");
        en.setAttribute("aria-pressed", String(at >= 0)), en.append(Be("i", at >= 0 ? String(at + 1) : "+"), Be("b", Pe.title), Be("span", ce === "error" ? "could not play" : `${Pe.artist ? Pe.artist + " · " : ""}#${Pe.id}`, ce === "error" ? "ppp-warn" : "")), ut.append(Xt, Rl(nn || "", nn === "" ? "♪" : "", ""), en), ae.append(ut);
      }
      P.push(ae), le.more && P.push(Be("p", "This wallet holds a lot: only the first few hundred inscriptions were looked through.", "ppp-mute")), !O.value && Ze.length && (O.value = ((ne = le.songs.find((Pe) => Pe.id === Ze[0])) == null ? void 0 : ne.artist) || "");
      const be = Ze.length === 0 ? "release" : Ze.length === 1 ? "single" : Ze.length <= 6 ? "EP" : "album", Ve = En(Ze.length ? `Sign and release this ${be} · ${Ze.length} ${Ze.length === 1 ? "song" : "songs"}` : "Pick at least one song", () => void et(C), "primary");
      Ve.disabled = !Ze.length || !!s, P.push(k, O, D), Ze.length && P.push(wt(le.songs)), P.push(Ve);
    }
    if (s && P.push(Be("p", s, "ppp-cyan")), o && !c && P.push(Be("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), je(C), (z == null ? void 0 : z.for) === C && z.list.length) {
      P.push(Be("p", "Your releases", "ppp-featured__h"));
      for (const ae of z.list) {
        const be = Be("div", "", "ppp-release-row"), Ve = Be("span", "", "ppp-release-row__t"), Pe = BigInt(/^\d{1,12}$/.test(ae.price ?? "") ? ae.price : "0"), at = Pe > 0n ? ` · ${io(Pe)} STX · ${(ae.sold ?? 0).toLocaleString()} sold` : n.sales ? " · free" : "";
        if (Ve.append(Be("b", ae.title), Be("span", `${xm(ae)} · added by ${ae.added.toLocaleString()} ${ae.added === 1 ? "player" : "players"}${at}`)), be.append(Ve, zr("release-link:" + ae.id, "Copy link", () => de(ae.id), "tiny", e.changed)), n.sales) {
          const ce = En("Price", () => me(ae.id, "price", Pe > 0n ? io(Pe) : ""), "tiny");
          ce.setAttribute("aria-expanded", String((oe == null ? void 0 : oe.id) === ae.id && oe.what === "price")), be.append(ce);
        }
        if (n.copies && e.copies) {
          const ce = En("Send copies", () => me(ae.id, "copies"), "tiny");
          ce.setAttribute("aria-expanded", String((oe == null ? void 0 : oe.id) === ae.id && oe.what === "copies")), be.append(ce);
        }
        if (P.push(be), (oe == null ? void 0 : oe.id) !== ae.id) continue;
        const ut = Be("div", "", "ppp-release-way");
        if (oe.what === "price" && n.sales) {
          const ce = En("Sign this price", () => void Ne(C, ae), "primary");
          ce.disabled = !!s, ut.append(
            Be("p", "Put a price on this release. Each listener then pays you that price once to add it, straight to this wallet. Xtrata takes nothing, never holds the money and cannot refund a sale: a refund is between you and the buyer. Players that already have it keep it.", "ppp-mute"),
            Z,
            ce
          );
        } else oe.what === "copies" && n.copies && e.copies && ut.append(...e.copies(C, { id: ae.id, title: ae.title }));
        ut.childNodes.length && P.push(ut);
      }
    }
    return P;
  }
  const yt = () => t === !0 && (!!(c != null && c.view) && !c.dismissed || !!(le != null && le.songs) && !!e.main()), ft = () => t ? R() : [];
  return { sync: Re, albums: N, banner: se, manage: ye, fold: lt, wantsArt: yt, enabled: () => t === !0, all: ft, isArchived: (C) => b().has(C) || ft().some((P) => P.id === C && P.hidden), putAway: (C, P) => A(P ? "hide" : "show", C), removeAlbum: (C) => A("remove", C), gave: (C, P) => {
    const ne = e.player().address;
    ne && ($(ne, C, !0), Array.isArray(P) && g(ne, P, !0), e.changed());
  }, buyBox: Se, buyState: Le, owned: Ae, note: () => o, busy: () => v };
}
const nf = "xtrata.radio.replace.v1", nr = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Qo = (e, t, n = "") => {
  const r = nr("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, vm = (e) => (Number(e) / 1e6).toLocaleString("en-GB", { maximumFractionDigits: 6 });
function hN(e) {
  let n = (() => {
    try {
      const v = JSON.parse(e.store.get(nf) || "null");
      return v && typeof v.old == "string" ? v : null;
    } catch {
      return null;
    }
  })();
  const r = (v) => {
    n = v, e.store.set(nf, v ? JSON.stringify(v) : null), e.changed();
  };
  let s = null, o = !1, i = "", c = !1;
  function a(v) {
    o || (s == null ? void 0 : s.for) === v && (s.n !== null || Date.now() - s.at < 3e4) || (o = !0, e.json("/radio/gift/shelf?root=" + encodeURIComponent(v) + "&limit=1").then(
      (y) => {
        s = { for: v, n: Number.isSafeInteger(y == null ? void 0 : y.total) ? y.total : null, at: Date.now() };
      },
      () => {
        s = { for: v, n: null, at: Date.now() };
      }
    ).finally(() => {
      o = !1, e.changed();
    }));
  }
  const u = () => !!n, p = () => !!(n != null && n.removed);
  function d(v) {
    v.listening && (i = "", r({ old: v.listening }));
  }
  const g = () => {
    i = "", r(null);
  };
  function b(v) {
    var H;
    if (!n) return null;
    n.removed && v.listening === n.old && (n = { old: n.old }, e.store.set(nf, JSON.stringify(n)));
    const y = [], $ = (Q, ie) => y.push(nr("p", `Replacing your old player · step ${Q} of 3 · ${ie}`, "ppp-cyan")), U = () => Qo("Stop · keep my old player", g, "quiet");
    if (v.listening && v.listening !== n.old) {
      if (!n.removed)
        return g(), null;
      y.push(nr("p", "Your new player is ready ✓ Your old one is empty and no longer on this device.", "ppp-ok")), v.phrase && !v.backedUp ? y.push(nr("p", "First, write down your new player’s 24 backup words. They are the only way back in if this passkey is ever lost."), Qo("Back up my player · 24 words", e.backup, "primary")) : v.backedUp && y.push(nr("p", "Its 24 backup words are written down ✓", "ppp-ok"));
      const Q = v.passkeyName ? `the one called “${v.passkeyName}”` : "the newest one";
      return y.push(nr("p", `Your phone still has the old player’s passkey. You can delete it in your phone’s saved passwords (search for “xtrata”) if you like: keep ${Q}, which is this new player. Deleting a passkey cannot be undone, so do it only after the backup words are written down, and only if you are sure which is which. Leaving it there does no harm.`, "ppp-mute")), y.push(Qo("Done", g, "quiet")), y;
    }
    if (!v.listening || n.removed)
      return n.removed ? ($(3, "claim your new player"), y.push(nr("p", "Old player removed from this device ✓ Now claim your free player: it is made with a new passkey and comes with 24 backup words.", "ppp-ok")), y.push(Qo("Hide this", g, "quiet")), y) : null;
    if (a(n.old), v.step === "locked" || v.step === "intro")
      return $(1, "empty it"), y.push(nr("p", "Unlock your old player so it can be emptied."), Qo("Unlock my old player", e.unlock, "primary"), U()), y;
    const R = e.keepBoth(v), A = (Q) => ($(1, "empty it"), y.push(nr("p", Q, "ppp-warn")), R && y.push(Qo("Keep both players instead", () => {
      g(), R();
    }, "primary")), y.push(U()), y);
    if (v.slot !== 0) return A("An album is open. Go back to your own player first.");
    if ((s == null ? void 0 : s.for) !== n.old)
      return $(1, "empty it"), y.push(nr("p", "Checking what this player has…", "ppp-mute"), U()), y;
    if (s.n === null) return A("Could not check whether this player has albums of its own, so it will not be removed. Try again shortly.");
    if (s.n > 0) return A(`This player has ${s.n === 1 ? "an album" : `${s.n} albums`} of its own. Replacing it would leave ${s.n === 1 ? "it" : "them"} behind, so it stays.`);
    if (((H = v.award) == null ? void 0 : H.state) === "claimed" && v.award.holds !== !1) return A("This player holds a Music Hero record. Send the record to another address first, or keep both players.");
    if (v.depositPending || v.entries.some((Q) => ["prepared", "signed", "unknown", "pending"].includes(String(Q.status))))
      return $(1, "empty it"), y.push(nr("p", "Something is still on its way in or out of this player. This carries on by itself once it has settled.", "ppp-mute"), U()), y;
    if (v.balance === void 0)
      return $(1, "empty it"), y.push(nr("p", "Checking what it holds…", "ppp-mute"), U()), y;
    if (v.balance > e.dust(v))
      return $(1, "empty it"), y.push(nr("p", `It holds ${vm(v.balance)} STX. Send it back${v.returnTo ? ` to ${e.who(v.returnTo)}` : ""} first: nothing may be left in a player you are about to remove.`)), v.returnTo || v.gift ? y.push(Qo("Send everything back", e.returnAll, "primary")) : y.push(nr("p", "There is nowhere set to send it. Connect a Stacks wallet and link it to this player, then come back here.", "ppp-warn"), Qo("Connect Stacks wallet", Nu, "primary")), y.push(U()), y;
    $(2, "remove it from this device"), y.push(nr("p", v.balance > 0n ? `Empty ✓ (the ${vm(v.balance)} STX left is less than the network fee to move it).` : "Empty ✓", "ppp-ok")), y.push(nr("p", "What stays behind with the old player: its likes, its play history and any progress toward a Music Hero award. Your new player starts fresh.", "ppp-mute"));
    const M = Qo(c ? "Check the box below…" : "Remove my old player", () => {
      c || (c = !0, i = "", e.changed(), e.forget().then(() => {
        r({ old: n.old, removed: !0 });
      }, (Q) => {
        i = /cancel/i.test((Q == null ? void 0 : Q.message) || "") ? "" : (Q == null ? void 0 : Q.message) || "It was not removed.";
      }).finally(() => {
        c = !1, e.changed();
      }));
    }, "primary");
    return M.disabled = c || !!v.busy, y.push(M, U()), i && y.push(nr("p", i, "ppp-warn")), y;
  }
  return { active: u, claiming: p, start: d, stop: g, lines: b };
}
const an = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Ea = (e, t, n = "") => {
  const r = an("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, pN = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) });
function gN(e) {
  const t = (g) => "xtrata.radio.move.to.v1:" + g;
  let n = null, r = !1, s = "", o = "", i = "", c = null;
  const a = (g) => {
    const b = (e.store.get(t(g)) || "").trim();
    return Dn(b) && b !== g ? b : "";
  };
  async function u(g) {
    if (!r) {
      r = !0, e.changed();
      try {
        const b = encodeURIComponent(g), [v, y] = await Promise.all([e.json("/radio/release/songs?wallet=" + b), e.json("/radio/release/images?wallet=" + b)]);
        if (!Array.isArray(v == null ? void 0 : v.songs) || !Array.isArray(y == null ? void 0 : y.images)) throw new Error("unreadable");
        n = { for: g, at: Date.now(), error: "", view: {
          songs: v.songs.filter(($) => Number.isSafeInteger($ == null ? void 0 : $.id)).map(($) => ({ id: $.id, title: String($.title ?? "") })),
          images: y.images.filter(($) => Number.isSafeInteger($)),
          more: !!v.more || !!y.more
        } };
      } catch {
        n = { for: g, at: Date.now(), view: null, error: "Could not read what this player holds right now. Try again shortly." };
      } finally {
        r = !1, e.changed();
      }
    }
  }
  async function p(g, b) {
    if (!s) {
      s = g.id, o = "", e.changed();
      try {
        const v = await e.signGive(g.id, b, { title: g.title, copy: g.copy }), y = await e.json("/radio/release/give", pN(v));
        e.gave(y == null ? void 0 : y.albums, y == null ? void 0 : y.archived), o = `Given ✓ ${g.title} No. ${g.copy} is now in that player.`;
      } catch (v) {
        const y = (v == null ? void 0 : v.message) || "";
        o = /cancel/i.test(y) ? "" : y || "It was not given. Try again.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  function d(g) {
    const b = e.player();
    if (!b.address) return null;
    const v = b.address, y = [];
    if (y.push(an("p", "For moving what this player holds to another player of yours, such as a new one with 24 backup words. Each thing goes only when you confirm it in the listening wallet box.", "ppp-mute")), !b.unlocked)
      return y.push(an("p", "Unlock your player first.", "ppp-warn")), y;
    const $ = a(v);
    if (c || (c = an("input"), c.type = "text", c.placeholder = "SP… address of your other player", c.autocomplete = "off", c.spellcheck = !1, c.setAttribute("aria-label", "Address of the player to move to"), c.oninput = () => {
      i = c.value;
    }), !$) {
      c.value = i;
      const ee = Ea("Move to this player", () => {
        const S = i.trim();
        if (!Dn(S)) {
          o = "Enter a Stacks address starting SP (a .btc name will not work here).", e.changed();
          return;
        }
        if (S === v) {
          o = "That is this player itself. Enter the other player’s address.", e.changed();
          return;
        }
        e.store.set(t(v), S), i = "", o = "", e.changed();
      }, "tiny"), q = an("div", "", "ppp-pick");
      return q.append(c, " ", ee), y.push(q), o && y.push(an("p", o, "ppp-warn")), y;
    }
    const U = an("p", "Moving to ", "");
    if (U.append(an("code", $, "ppp-addr-full"), " ", Ea("Change", () => {
      e.store.set(t(v), null), e.changed();
    }, "tiny")), y.push(U), !g) return y;
    const R = e.busy() || !!s, A = e.copies();
    y.push(an("p", "1 · Your copies of editions", "ppp-cyan")), A.length || y.push(an("p", "This player has no copies of editions.", "ppp-mute"));
    for (const ee of A) {
      const q = an("p", `${ee.title} · No. ${ee.copy} `, "");
      if (ee.plays) q.append(an("span", "stays: its plays are in an album wallet of this player", "ppp-mute"));
      else {
        const S = Ea(s === ee.id ? "Confirm in the box below…" : "Give to that player", () => void p(ee, $), "tiny");
        S.disabled = R, q.append(S);
      }
      y.push(q);
    }
    y.push(an("p", "2 · Songs, covers and your record", "ppp-cyan")), ((n == null ? void 0 : n.for) !== v || n.error && Date.now() - n.at > 3e4) && (r || u(v));
    const M = e.sent(), H = e.record(), Q = (ee, q) => {
      const S = an("p", `#${ee} · ${q} `, ""), T = M[String(ee)];
      if (T) {
        S.append(an("span", T.to === $ ? "on its way ✓ " : `sent to ${T.to} `, "ppp-ok"));
        const F = an("a", "tx");
        F.href = e.explorer(T.txid), F.target = "_blank", F.rel = "noopener", S.append(F);
      } else {
        const F = Ea("Send", () => void e.sendInscription(ee, $), "tiny");
        F.disabled = R, S.append(F);
      }
      return S;
    };
    if (!n || n.for !== v || r) y.push(an("p", "Checking what this player holds…", "ppp-mute"));
    else if (!n.view) y.push(an("p", n.error, "ppp-warn"), Ea("Try again", () => void u(v), "tiny"));
    else {
      const ee = n.view;
      ee.songs.length && y.push(an("p", "Sending a song ends any edition made from it, for good (copies already made stay theirs). End your editions in Masters first if you would rather do it yourself. You can make new ones from the other player.", "ppp-warn"));
      for (const q of ee.songs) y.push(Q(q.id, `${q.title || "Song"} (song)`));
      for (const q of ee.images) q !== H && y.push(Q(q, "image"));
      ee.more && y.push(an("p", "This player holds more than fits here. Send these, then look again.", "ppp-mute"));
    }
    H !== null && y.push(Q(H, "your Music Hero record")), n != null && n.view && !n.view.songs.length && !n.view.images.length && H === null && y.push(an("p", "Nothing to send: this player holds no songs, covers or record.", "ppp-mute")), y.push(an("p", "One at a time: send one, wait a minute or two for it to confirm, then the next. Each costs a small network fee from this player, so send these before the STX.", "ppp-mute")), y.push(an("p", "3 · Last, the STX", "ppp-cyan"));
    const ie = e.linked();
    if (ie) y.push(an("p", `This player is linked to ${ie}, so its STX can only go back there. Return all, then send it on from that wallet if you want it in the other player.`, "ppp-mute"));
    else if (e.returnTo() === $) y.push(an("p", "Returns now go to that player ✓ Once everything else has arrived, tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.", "ppp-ok"));
    else {
      y.push(an("p", "Point this player’s returns at that player, then tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.", "ppp-mute"));
      const ee = Ea("Send returns to that player", () => e.setReturnTo($), "tiny");
      ee.disabled = R, y.push(ee);
    }
    return y.push(an("p", "What stays with this player: its likes, its play history and its place on the giveaway wall. Its record’s plaque keeps this player’s address for good.", "ppp-mute")), o && y.push(an("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), y;
  }
  return { body: d };
}
const yN = "xtrata.xyz/radio/listener", mN = {
  join: "Join this wallet to an Xtrata Music player as the same holder; that player may sign compilations of its songs; no spending permission",
  leave: "Take this wallet out of an Xtrata Music player; no spending permission",
  primary: "Make this wallet the main name of an Xtrata Music player; no spending permission",
  hide: "Hide this wallet from the public list of an Xtrata Music player; no spending permission",
  show: "Show this wallet in the public list of an Xtrata Music player; no spending permission",
  read: "Read my own Xtrata Music player, hidden wallets included; no spending permission"
}, km = 10, wN = 7 * 24 * 60 * 60 * 1e3, Ih = (e) => ({
  domain: gr({ name: Ht(yN), version: Ht("1"), "chain-id": Fn(1) }),
  message: gr({
    purpose: Ht(mN[e.action]),
    action: Ht(e.action),
    listener: Ht(e.listener),
    wallet: Ht(e.wallet),
    issued: Fn(e.issued)
  })
}), bN = (e) => zp(Vp(YI(Ih(e))));
function Am(e, t) {
  try {
    if (typeof t != "string") return null;
    const n = t.replace(/^0x/, "");
    return /^[a-fA-F0-9]{130}$/.test(n) ? U6(O6(bN(e), Np(n)), Oo.Mainnet) : null;
  } catch {
    return null;
  }
}
function rf(e) {
  if (!e || !Dn(e.listener) || !Array.isArray(e.members)) return null;
  const t = e.members.filter((o) => Dn(o == null ? void 0 : o.wallet) && Number.isSafeInteger(o == null ? void 0 : o.joinedAt)).map((o) => ({ wallet: o.wallet, joinedAt: o.joinedAt, ...o.hidden ? { hidden: !0 } : {} })), n = e.primary, r = n && Dn(n.wallet) && (n.source === "chosen" || n.source === "linked") ? { wallet: n.wallet, source: n.source, setAt: Number.isSafeInteger(n.setAt) ? n.setAt : null } : null, s = e.previous && Dn(e.previous.wallet) && Number.isSafeInteger(e.previous.until) ? { wallet: e.previous.wallet, until: e.previous.until } : null;
  return {
    listener: e.listener,
    linked: Dn(e.linked) ? e.linked : null,
    members: t,
    hiddenCount: Number.isSafeInteger(e.hiddenCount) && e.hiddenCount > 0 ? e.hiddenCount : 0,
    primary: r,
    previous: s,
    nextPrimaryAt: Number.isSafeInteger(e.nextPrimaryAt) ? e.nextPrimaryAt : null,
    own: e.own === !0
  };
}
const dt = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, $i = (e, t, n = "tiny") => {
  const r = dt("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, of = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), sf = (e) => new Date(e).toLocaleDateString(void 0, { day: "numeric", month: "short" }), af = (e) => /cancel|reject|denied|closed/i.test(e);
function SN(e) {
  let t = null, n = "", r = "", s = !1, o = 0;
  const i = /* @__PURE__ */ new Map();
  let c = !1, a = !1, u = "", p = "", d = !1, g = "", b = "", v = null, y = null;
  const $ = (S, T = !1) => {
    p = S, d = T, e.changed();
  };
  async function U(S, T = !1) {
    if (!(s || !T && n === S && Date.now() - o < 6e4 && !r)) {
      s = !0, e.changed();
      try {
        let F;
        if (e.player().canSign) {
          const V = await e.readOwn();
          F = (await e.json("/radio/listener", of({ request: V.request, listenerSignature: V.signature }))).view;
        } else F = (await e.json("/radio/listener?listener=" + encodeURIComponent(S))).view;
        const L = rf(F);
        if (!L || L.listener !== S) throw new Error("unreadable");
        t = L, n = S, r = "";
      } catch {
        n = S, r = "Could not read the wallets under this player right now.";
      } finally {
        o = Date.now(), s = !1, e.changed();
      }
    }
  }
  const R = (S) => [S, ...t != null && t.linked ? [t.linked] : [], ...(t == null ? void 0 : t.members.map((T) => T.wallet)) ?? []];
  async function A(S) {
    if (!c) {
      c = !0, e.changed();
      try {
        await Promise.all(R(S).map(async (T) => {
          const F = i.get(T);
          if (!(F != null && F.songs && Date.now() - F.at < 12e4))
            try {
              const L = await e.json("/radio/release/songs?wallet=" + encodeURIComponent(T));
              if (!Array.isArray(L == null ? void 0 : L.songs)) throw new Error("unreadable");
              i.set(T, { at: Date.now(), more: !!L.more, songs: L.songs.filter((V) => Number.isSafeInteger(V == null ? void 0 : V.id)).map((V) => ({ id: V.id, title: String(V.title ?? ""), artist: String(V.artist ?? "") })) });
            } catch {
              i.set(T, { at: Date.now(), more: !1, songs: null });
            }
        }));
      } finally {
        c = !1, e.changed();
      }
    }
  }
  async function M(S, T) {
    const F = await e.json("/radio/listener", of(S)), L = rf(F == null ? void 0 : F.view);
    L && L.listener === n ? t = L : n && await U(n, !0), $(T, !0);
  }
  async function H(S, T, F) {
    const L = e.player().root;
    if (!(!L || u)) {
      u = S + T, $("");
      try {
        const V = { action: S, listener: L, wallet: T, issued: e.now() };
        $(`Step 1 of 2: sign in Xverse or Leather as ${e.who(T)}. Switch to that wallet there first.`, !0);
        const J = await e.signWallet(T, Ih(V)), Te = Am(V, J);
        if (Te !== T) throw new Error(Te ? `Your wallet signed as ${Te}, not ${T}. Switch to that wallet in Xverse or Leather, then try again.` : "The wallet did not sign. Nothing changed.");
        $("Step 2 of 2: confirm in the listening wallet box below.", !0);
        const Me = await e.signListener(S, T, e.nameOf(T), V.issued);
        if (Me.request.issued !== V.issued || Me.request.wallet !== T || Me.request.listener !== L) throw new Error("The box signed something different. Nothing changed: try again.");
        await M({ request: Me.request, walletSignature: J, listenerSignature: Me.signature }, F), S === "join" && (g = "", a = !1, v && (v.value = ""), A(L));
      } catch (V) {
        const J = (V == null ? void 0 : V.message) || "";
        $(af(J) ? "Stopped. Nothing changed." : J || "Nothing changed. Try again.");
      } finally {
        u = "", e.changed();
      }
    }
  }
  async function Q(S, T, F) {
    if (!u) {
      u = S + T, $("");
      try {
        const L = await e.signListener(S, T, e.nameOf(T));
        await M({ request: L.request, listenerSignature: L.signature }, F), S === "leave" && i.delete(T);
      } catch (L) {
        const V = (L == null ? void 0 : L.message) || "";
        $(af(V) ? "Stopped. Nothing changed." : V || "Nothing changed. Try again.");
      } finally {
        u = "", e.changed();
      }
    }
  }
  async function ie(S) {
    var T;
    if (!u) {
      u = "out" + S, $("");
      try {
        const F = { action: "leave", listener: "", wallet: S, issued: e.now() };
        $(`Sign in Xverse or Leather as ${e.who(S)}. Switch to that wallet there first.`, !0);
        const L = await e.signWallet(S, Ih(F)), V = Am(F, L);
        if (V !== S) throw new Error(V ? `Your wallet signed as ${V}, not ${S}. Switch to that wallet, then try again.` : "The wallet did not sign. Nothing changed.");
        const J = await e.json("/radio/listener", of({ request: F, walletSignature: L }));
        if (b = "", y && (y.value = ""), (T = J == null ? void 0 : J.view) != null && T.listener && J.view.listener === n) {
          const Te = rf(J.view);
          Te && (t = { ...Te, own: (t == null ? void 0 : t.own) ?? !1 }), await U(n, !0);
        }
        $(`Taken out ✓ ${e.who(S)} is no longer under that player.`, !0);
      } catch (F) {
        const L = (F == null ? void 0 : F.message) || "";
        $(af(L) ? "Stopped. Nothing changed." : L || "Nothing changed. Try again.");
      } finally {
        u = "", e.changed();
      }
    }
  }
  function ee(S, T, F, L) {
    const V = dt("input");
    return V.type = "text", V.placeholder = S, V.autocomplete = "off", V.spellcheck = !1, V.setAttribute("aria-label", T), V.value = F, V.oninput = () => L(V.value), V;
  }
  function q(S) {
    const T = e.player();
    if (!T.root) return null;
    const F = T.root, L = [dt("p", "Bring your other Stacks wallets under this player: their names and songs in one place, as one holder. Either side can take a wallet out again.", "ppp-mute")];
    if (!T.unlocked)
      return L.push(dt("p", "Unlock your player first.", "ppp-warn")), L;
    if (!T.canSign)
      return L.push(dt("p", "The listening wallet box needs an update before wallets can be joined. Try again shortly.", "ppp-warn")), L;
    if (!S) return L;
    if ((n !== F || !s && r && Date.now() - o > 3e4) && U(F), s && !t)
      return L.push(dt("p", "Checking the wallets under this player…", "ppp-mute")), L;
    if (r || !t || t.listener !== F)
      return L.push(dt("p", r || "Checking…", "ppp-warn"), $i("Try again", () => void U(F, !0))), L;
    const V = t, J = e.busy() || !!u, Te = e.now();
    if (L.push(dt("p", "Main name", "ppp-cyan")), V.primary) {
      const Ae = dt("p", "");
      Ae.append(dt("strong", e.who(V.primary.wallet)), V.primary.source === "linked" ? " (your linked wallet)" : ""), L.push(Ae);
    } else L.push(dt("p", "None yet: the player shows under its own address. Choose a wallet below once it has been under the player for 7 days.", "ppp-mute"));
    V.previous && L.push(dt("p", `Previously ${e.who(V.previous.wallet)}, shown until ${sf(V.previous.until)}.`, "ppp-mute")), V.nextPrimaryAt && L.push(dt("p", `The main name can change again from ${sf(V.nextPrimaryAt)} (once a week).`, "ppp-mute")), L.push(dt("p", `Wallets under this player (${V.members.length} of ${km})`, "ppp-cyan"));
    const Me = (Ae) => {
      var Ee;
      return ((Ee = V.primary) == null ? void 0 : Ee.wallet) === Ae;
    }, Re = (Ae, Ee) => {
      if (Me(Ae)) return dt("span", "main name ✓", "ppp-ok");
      const ye = Math.max(Ee !== null ? Ee + wN : 0, V.nextPrimaryAt ?? 0);
      if (ye > Te) return dt("span", `can be the main name from ${sf(ye)}`, "ppp-mute");
      const le = $i(u === "primary" + Ae ? "Confirm…" : "Make main name", () => void H("primary", Ae, `Main name set ✓ Your player now shows as ${e.who(Ae)}.`));
      return le.disabled = J, le;
    };
    if (V.linked) {
      const Ae = dt("p", "");
      Ae.append(dt("strong", e.who(V.linked)), " · linked to this player ", Re(V.linked, null)), L.push(Ae);
    }
    for (const Ae of V.members) {
      const Ee = dt("p", "");
      Ee.append(dt("strong", e.who(Ae.wallet)), Ae.hidden ? " · hidden " : " ", Re(Ae.wallet, Ae.joinedAt), " ");
      const ye = $i(Ae.hidden ? "Show" : "Hide", () => void Q(Ae.hidden ? "show" : "hide", Ae.wallet, Ae.hidden ? "Shown ✓ It is listed with your player again." : "Hidden ✓ It is off the public list, and still yours here."));
      ye.disabled = J || !Ae.hidden && Me(Ae.wallet);
      const le = $i(u === "leave" + Ae.wallet ? "Confirm…" : "Take out", () => void Q("leave", Ae.wallet, `Taken out ✓ ${e.who(Ae.wallet)} is no longer under this player. Anything made before stays.`));
      le.disabled = J, Ee.append(ye, " ", le);
      const Ze = dt("code", Ae.wallet, "ppp-addr-full");
      L.push(Ee, Ze);
    }
    if (V.members.length || L.push(dt("p", "No other wallets yet.", "ppp-mute")), V.members.length < km) {
      L.push(dt("p", "Add a wallet", "ppp-cyan"));
      const Ae = dt("div", "", "ppp-umbrella-warn");
      Ae.append(
        dt("p", "⚠ Joining wallets ties them together in public", "ppp-warn"),
        dt("p", "Anyone can see that a joined wallet and this player belong to the same holder. You can hide a wallet from the list later, but this player can still use its songs.", ""),
        dt("p", "This player can sign compilations of the songs a joined wallet holds. Either side can take the wallet out at any time: nothing made before is undone, and its songs stop counting for anything new.", ""),
        dt("p", "Only join a wallet of yours, or of someone you make music with.", "")
      );
      const Ee = dt("label", "", "ppp-umbrella-ack"), ye = dt("input");
      ye.type = "checkbox", ye.checked = a, ye.onchange = () => {
        a = ye.checked, e.changed();
      }, Ee.append(ye, " I understand"), Ae.append(Ee), L.push(Ae), e.hasStacksWallet() || L.push(dt("p", "Adding a wallet needs Xverse or Leather in this browser, switched to the wallet you add.", "ppp-mute"));
      const le = e.connected(), Ze = new Set(R(F));
      !g && le && !Ze.has(le) && (g = le), v ? document.activeElement !== v && (v.value = g) : v = ee("SP… address of the wallet to add", "Address of the wallet to add", g, (O) => {
        g = O;
      });
      const z = $i(u.startsWith("join") ? "Signing…" : "Add this wallet", () => {
        const O = g.trim();
        if (!Dn(O)) {
          $("Enter a Stacks address starting SP (a .btc name will not work here).");
          return;
        }
        if (Ze.has(O)) {
          $(O === F ? "That is this player itself." : "That wallet is under this player already.");
          return;
        }
        H("join", O, `Added ✓ ${e.who(O)} is now under this player.`);
      });
      z.disabled = J || !a;
      const k = dt("div", "", "ppp-pick");
      k.append(v, " ", z), L.push(k, dt("p", "You sign twice: first in Xverse or Leather as that wallet (switch to it there), then in the box below. A player with 24 backup words can join too: open its words in Xverse or Leather.", "ppp-mute"));
    }
    p && L.push(dt("p", p, d ? "ppp-ok" : "ppp-warn")), L.push(dt("p", "Songs across your wallets", "ppp-cyan"));
    const N = R(F);
    N.some((Ae) => !i.has(Ae)) && !c && A(F);
    let _ = 0, se = 0;
    for (const Ae of N) {
      const Ee = i.get(Ae), ye = Ae === F ? "this player" : e.who(Ae);
      if (!Ee) {
        L.push(dt("p", `${ye}: checking…`, "ppp-mute"));
        continue;
      }
      if (!Ee.songs) {
        se++, L.push(dt("p", `${ye}: unavailable right now`, "ppp-warn"));
        continue;
      }
      _ += Ee.songs.length;
      const le = dt("p", "");
      if (le.append(dt("strong", ye), ` · ${Ee.songs.length}${Ee.more ? "+" : ""} song${Ee.songs.length === 1 ? "" : "s"}`), L.push(le), Ee.songs.length) {
        const Ze = dt("ul", "", "ppp-umbrella-songs");
        for (const z of Ee.songs.slice(0, 40)) Ze.append(dt("li", `#${z.id} · ${z.title || "Song"}${z.artist ? ` · ${z.artist}` : ""}`));
        Ee.songs.length > 40 && Ze.append(dt("li", `and ${Ee.songs.length - 40} more`, "ppp-mute")), L.push(Ze);
      }
    }
    i.size && L.push(dt("p", se ? `${_} songs so far; ${se} wallet${se === 1 ? "" : "s"} could not be read.` : `${_} songs in all, under one holder.`, "ppp-mute"));
    const $e = $i("Look again", () => {
      i.clear(), A(F);
    });
    $e.disabled = c, L.push($e), L.push(
      dt("p", "Take a wallet out of another player", "ppp-cyan"),
      dt("p", "Is one of your wallets under someone else’s player? The wallet itself can step out: sign in Xverse or Leather as that wallet.", "ppp-mute")
    ), y ? document.activeElement !== y && (y.value = b) : y = ee("SP… address of your wallet", "Address of your wallet to take out", b, (Ae) => {
      b = Ae;
    });
    const Se = $i(u.startsWith("out") ? "Signing…" : "Take it out", () => {
      const Ae = b.trim();
      if (!Dn(Ae)) {
        $("Enter a Stacks address starting SP.");
        return;
      }
      ie(Ae);
    });
    Se.disabled = J;
    const Le = dt("div", "", "ppp-pick");
    return Le.append(y, " ", Se), L.push(Le), L;
  }
  return { body: q, refresh: () => {
    n = "", i.clear(), e.changed();
  } };
}
const Ce = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, Wn = (e, t, n, r) => {
  const s = Ce("button", e, t);
  return s.type = "button", s.onclick = (o) => {
    o.stopPropagation(), n(o);
  }, r && s.setAttribute("aria-label", r), s;
}, xN = (e) => [...e].reduce((t, n) => t * 31 + n.charCodeAt(0) >>> 0, 7) % 360, zl = (e) => String(e).padStart(2, "0"), Em = (e) => e <= 1 ? 1 : e <= 4 ? 2 : e <= 9 ? 3 : Math.ceil(Math.sqrt(e)), vN = (e) => e <= 8 ? 1 : 2;
function kN(e) {
  let t = [...e].reduce((r, s) => r * 33 + s.charCodeAt(0) >>> 0, 5381);
  const n = [];
  for (let r = 0; r < 34; r++)
    t = t * 1103515245 + 12345 >>> 0, n.push(1 + (t >>> 16) % 4);
  return n;
}
const $m = () => {
  try {
    return window.matchMedia("(min-width: 700px)").matches;
  } catch {
    return !1;
  }
}, AN = () => {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}, cf = (e, t, n) => Math.min(n, Math.max(t, e)), EN = (e, t) => {
  const n = t ? 180 : 0;
  return n + Math.round((e - n) / 360) * 360;
}, Vl = (e) => Math.cos(e * Math.PI / 180) > 0;
function Q2(e) {
  const t = e.layout === "shop", n = Ce("section", t ? "rk rk--shop" : "rk");
  n.setAttribute("aria-label", t ? "Shop" : "Your albums");
  let r = "", s = null, o = "front", i = "book", c = !1, a = "", u = !1;
  const p = () => ({ yaw: 0, pitch: 0, lid: 0, rec: 0.3, shift: 0, zoom: 1, panX: 0, panY: 0 });
  let d = p(), g = p(), b = 0, v = 0, y = null;
  function $() {
    if (!y) return;
    const k = d, { body: O, zoom: D, faces: Z } = y;
    if (D.style.transform = `translate(${k.panX.toFixed(1)}px, ${k.panY.toFixed(1)}px) scale(${k.zoom.toFixed(3)})`, y.cd) {
      O.style.transformOrigin = `${(50 - 50 * k.lid).toFixed(2)}% 50%`, O.style.transform = `translateX(${(k.shift * 100).toFixed(2)}%) rotateX(${k.pitch.toFixed(2)}deg) rotateY(${k.yaw.toFixed(2)}deg)`;
      const oe = -178 * k.lid;
      Z.lid && (Z.lid.style.transform = `translateZ(6px) rotateY(${oe.toFixed(2)}deg)`);
      const me = Vl(k.yaw), Ne = Vl(k.yaw + oe);
      U(Z.tray, me), U(Z.rear, !me), U(Z.out, Ne && (k.lid > 0.02 || me)), U(Z.in, !Ne && k.lid > 0.02);
    } else {
      O.style.transform = `rotateX(${k.pitch.toFixed(2)}deg) rotateY(${k.yaw.toFixed(2)}deg)`;
      const oe = Vl(k.yaw);
      U(Z.front, oe), U(Z.back, !oe), Z.rec && (Z.rec.style.transform = `translateX(${(k.rec * 100).toFixed(2)}%) translateZ(0)`), Z.wrap && (Z.wrap.style.transform = `translateX(${(-40 * Math.max(0, k.rec - 0.3)).toFixed(2)}%)`);
    }
  }
  const U = (k, O) => {
    if (!k) return;
    const D = O ? "" : "hidden";
    k.style.visibility !== D && (k.style.visibility = D);
  };
  function R(k) {
    b = 0;
    const O = v ? Math.min(0.05, (k - v) / 1e3) : 1 / 60;
    v = k;
    const D = AN() ? 1 : 1 - Math.exp(-O * 9);
    let Z = !1;
    for (const oe of Object.keys(d)) {
      const me = g[oe] - d[oe];
      Math.abs(me) < (oe === "zoom" || oe === "lid" || oe === "rec" || oe === "shift" ? 1e-3 : 0.05) ? d[oe] = g[oe] : (d[oe] += me * D, Z = !0);
    }
    $(), Z ? b = requestAnimationFrame(R) : v = 0;
  }
  const A = () => {
    b || (v = 0, b = requestAnimationFrame(R));
  }, M = () => {
    d = { ...g }, $();
  };
  function H(k) {
    const O = /* @__PURE__ */ new Map();
    let D = null, Z = !1, oe = 0;
    const me = () => {
      const [te, je] = [...O.values()];
      return te && je ? Math.hypot(te.x - je.x, te.y - je.y) : 0;
    }, Ne = () => {
      const [te] = [...O.values()];
      D = { x: te.x, y: te.y, yaw: g.yaw, pitch: g.pitch, panX: g.panX, panY: g.panY, dist: me(), zoom: g.zoom };
    };
    k.addEventListener("pointerdown", (te) => {
      O.set(te.pointerId, { x: te.clientX, y: te.clientY }), O.size === 1 && (Z = !1), Ne();
    }), k.addEventListener("pointermove", (te) => {
      if (!O.has(te.pointerId) || !D) return;
      if (O.set(te.pointerId, { x: te.clientX, y: te.clientY }), O.size >= 2) {
        const Rt = me();
        D.dist > 0 && (g.zoom = cf(D.zoom * (Rt / D.dist), 1, 3), g.zoom === 1 && (g.panX = 0, g.panY = 0), Z = !0, M());
        return;
      }
      const je = te.clientX - D.x, et = te.clientY - D.y;
      if (!(!Z && Math.hypot(je, et) < 6)) {
        if (!Z) {
          Z = !0;
          try {
            k.setPointerCapture(te.pointerId);
          } catch {
          }
        }
        g.zoom > 1.02 ? (g.panX = D.panX + je, g.panY = D.panY + et) : (g.yaw = D.yaw + je * 0.6, te.pointerType === "mouse" && (g.pitch = cf(D.pitch - et * 0.3, -35, 35))), M();
      }
    });
    const de = (te) => {
      if (O.delete(te.pointerId), O.size) {
        Ne();
        return;
      }
      if (D = null, Z) {
        ie();
        return;
      }
      if (te.pointerType !== "mouse") {
        const je = Date.now();
        je - oe < 320 ? (Q(g.zoom > 1.02 ? 1 : 2.2), oe = 0, Z = !0) : oe = je;
      }
    };
    k.addEventListener("pointerup", de), k.addEventListener("pointercancel", de), k.addEventListener("click", (te) => {
      Z && (te.stopPropagation(), te.preventDefault(), Z = !1);
    }, !0), k.addEventListener("dblclick", (te) => {
      te.preventDefault(), Q(g.zoom > 1.02 ? 1 : 2.2);
    }), k.addEventListener("wheel", (te) => {
      te.ctrlKey && (te.preventDefault(), g.zoom = cf(g.zoom * Math.exp(-te.deltaY / 200), 1, 3), g.zoom === 1 && (g.panX = 0, g.panY = 0), M());
    }, { passive: !1 });
  }
  function Q(k) {
    g.zoom = k, k === 1 && (g.panX = 0, g.panY = 0), A();
  }
  function ie() {
    const k = S();
    if (!k) return;
    const O = !Vl(g.yaw);
    O && o !== "back" ? (o = "back", Se(k)) : !O && o === "back" && (o = "front", Se(k));
  }
  const ee = (k, O, D) => (O ? k.style.backgroundImage = `url("${O.replace(/"/g, "%22")}")` : k.style.backgroundColor = `hsl(${xN(D)} 45% 32%)`, k), q = (k, O) => ee(Ce("span", O), e.art(k), k.id), S = () => s ? e.albums().find((k) => k.key === s) : void 0;
  function T(k) {
    const O = Wn(`rk-sp${k.playing ? " is-on" : ""}${s === k.key ? " is-out" : ""}`, "", () => V(k.key), `${k.title}${k.by ? ", " + k.by : ""}${k.playing ? ", playing now" : ""}`), D = Ce("span", "rk-sp-band");
    return D.append(Ce("span", "rk-sp-t", k.title), ...k.by ? [Ce("span", "rk-sp-b", k.by)] : []), O.append(q(k, "rk-sp-art"), D), O.setAttribute("aria-expanded", String(s === k.key)), O;
  }
  function F(k) {
    const O = Wn(`rk-lp${k.playing ? " is-on" : ""}${s === k.key ? " is-out" : ""}`, "", () => V(k.key), `${k.title}${k.by ? ", " + k.by : ""}, vinyl${k.playing ? ", playing now" : ""}`);
    return O.append(q(k, "rk-lp-art")), O.setAttribute("aria-expanded", String(s === k.key)), O;
  }
  function L(k) {
    const O = Wn(
      `rk-fc rk-fc--${k.format}${k.playing ? " is-on" : ""}${s === k.key ? " is-out" : ""}`,
      "",
      () => V(k.key),
      [k.title, k.by, k.format === "vinyl" ? "vinyl" : "CD", k.tag, k.badge].filter(Boolean).join(", ")
    ), D = q(k, "rk-fc-art");
    return k.badge && D.append(Ce("span", "rk-fc-badge", k.badge)), O.append(D, Ce("b", "rk-fc-t", k.title), ...k.by ? [Ce("span", "rk-fc-b", k.by)] : [], ...k.tag ? [Ce("span", "rk-fc-tag", k.tag)] : [], ...k.mark ? [Ce("span", "rk-fc-mark", k.mark)] : []), O.setAttribute("aria-haspopup", "dialog"), O;
  }
  function V(k) {
    if (k === null || s === k) {
      s = null, ye(!0);
      return;
    }
    s = k, o = "front", c = !1, u = !0, d = p(), g = p(), ye(!0), requestAnimationFrame(t ? () => {
      var O;
      return (O = n.querySelector(".rk-out .rk-close")) == null ? void 0 : O.focus({ preventScroll: !0 });
    } : () => {
      var O;
      return (O = n.querySelector(".rk-out")) == null ? void 0 : O.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }
  function J(k, O) {
    const D = Ce("div", `rk-rear ${O}`);
    D.append(Ce("b", "rk-rear-t", k.title), Ce("span", "rk-rear-b", [k.by, `${k.songs.length} ${k.songs.length === 1 ? "song" : "songs"}`, k.copy].filter(Boolean).join(" · ")));
    const Z = Ce("ol", "rk-songs"), oe = vN(k.songs.length);
    Z.style.setProperty("--cols", String(oe)), Z.style.setProperty("--rows", String(Math.ceil(k.songs.length / oe))), k.songs.forEach((de, te) => {
      const je = Ce("li"), et = Wn("rk-song", "", () => e.play(k, de.id), `Play ${de.title}`);
      et.dataset.song = String(de.id), et.append(Ce("span", "rk-n", zl(te + 1)), Ce("span", "rk-st", de.title)), je.append(et), Z.append(je);
    });
    const me = Ce("div", "rk-rear-f"), Ne = Ce("span", "rk-bars");
    Ne.setAttribute("aria-hidden", "true");
    for (const de of kN(k.id)) {
      const te = Ce("i");
      te.style.width = `${de}px`, Ne.append(te);
    }
    return me.append(Ce("span", "rk-mark", k.format === "vinyl" ? "XTRATA MUSIC · PERMANENT RECORDS" : "XTRATA MUSIC · PERMANENT RECORDS & CDS"), Ne), D.append(Z, me), D;
  }
  function Te(k) {
    const O = Wn("rk-cdisc", "", () => e.play(k), `Play ${k.title}`), D = ee(Ce("span", "rk-cdisc-face"), e.art(k), k.id);
    return D.append(Ce("b", "rk-cdisc-t", k.title), Ce("span", "rk-cdisc-b", k.by), Ce("span", "rk-cdisc-m", "XTRATA MUSIC · COMPACT DISC"), Ce("span", "rk-hub")), O.append(D), O;
  }
  function Me(k) {
    const O = Ce("div", "rk-book"), D = Ce("div", "rk-book-h");
    D.append(Ce("b", "", k.title), Ce("span", "", k.by));
    const Z = Ce("div", "rk-tiles");
    return Z.style.setProperty("--cols", String(Em(k.songs.length))), Z.style.setProperty("--rows", String(Math.ceil(k.songs.length / Em(k.songs.length)))), k.songs.forEach((oe, me) => {
      const Ne = Wn("rk-tile", "", () => e.play(k, oe.id), `Play ${oe.title}`);
      Ne.dataset.song = String(oe.id);
      const de = Ce("span", "rk-tile-art"), te = e.songArt(oe.id);
      te ? ee(de, te, k.id) : (ee(de, e.art(k), k.id), de.append(Ce("span", "rk-tile-no", zl(me + 1)))), de.append(Ce("span", "rk-tile-now", "▶ PLAYING")), Ne.append(de, Ce("span", "rk-tile-t", `${zl(me + 1)} · ${oe.title}`)), Z.append(Ne);
    }), O.append(D, Z), O;
  }
  function Re(k) {
    const O = Ce("div", "rk-stage rk-cdstage"), D = Ce("div", "rk-zoom"), Z = Ce("div", "rk-case"), oe = Ce("div", "rk-face rk-tray");
    oe.append(Te(k));
    const me = J(k, "rk-face rk-cd-rear"), Ne = Ce("div", "rk-lid"), de = Ce("div", "rk-face rk-lid-out");
    de.append(q(k, "rk-front-art"), Ce("span", "rk-hinge")), k.copy && de.append(Ce("span", "rk-sticker", `${k.copy} · CD`)), de.addEventListener("click", () => $e(k, "open"));
    const te = Ce("div", "rk-face rk-lid-in");
    return te.append(Me(k)), Ne.append(de, te), Z.append(oe, me, Ne), D.append(Z), O.append(D), H(O), y = { stage: O, zoom: D, body: Z, faces: { tray: oe, rear: me, lid: Ne, out: de, in: te }, cd: !0 }, O;
  }
  function N(k) {
    const O = Ce("div", "rk-stage rk-lpstage"), D = Ce("div", "rk-zoom"), Z = Ce("div", "rk-lpwrap"), oe = Ce("div", "rk-jacket"), me = Wn("rk-rec", "", () => e.play(k), `Play ${k.title}`), Ne = Ce("span", "rk-rec-spin");
    Ne.append(ee(Ce("span", "rk-rec-label"), e.art(k), k.id), Ce("span", "rk-rec-hole")), me.append(Ne);
    const de = Ce("div", "rk-face rk-jk-front");
    de.append(q(k, "rk-front-art")), k.copy && de.append(Ce("span", "rk-sticker", `${k.copy} · Vinyl`)), de.addEventListener("click", () => $e(k, o === "out" ? "front" : "out"));
    const te = J(k, "rk-face rk-jk-back");
    return oe.append(me, de, te), Z.append(oe), D.append(Z), O.append(D), H(O), y = { stage: O, zoom: D, body: oe, faces: { front: de, back: te, rec: me, wrap: Z }, cd: !1 }, O;
  }
  function _(k) {
    const O = Ce("div", "rk-acts"), D = k.format === "cd", Z = [Wn("rk-play", k.playing ? "▶ Playing · go to it" : "▶ Play album", () => e.play(k))];
    k.playing && Z.push(Wn("rk-btn", "Back to the radio", () => e.stop(k)));
    const oe = Wn("rk-btn", o === "back" ? "Front" : "Turn over", () => $e(k, o === "back" ? "front" : "back"));
    if (D ? Z.push(Wn("rk-btn", o === "open" ? "Close case" : "Open case", () => $e(k, o === "open" ? "front" : "open")), oe) : Z.push(Wn("rk-btn", o === "out" ? "Record back in" : "Take record out", () => $e(k, o === "out" ? "front" : "out")), oe), !t) {
      const te = Wn("rk-btn", "Put away", () => {
        s = null, e.archive(k, !0), ye(!0);
      });
      te.disabled = e.busy(), Z.push(te);
    }
    O.append(...Z);
    const me = [];
    if (D && o === "open") {
      const te = Ce("div", "rk-parts");
      te.setAttribute("role", "group"), te.setAttribute("aria-label", "What to look at");
      const je = [["book", "Booklet"], ["disc", "Disc"], ...$m() ? [["both", "Both"]] : []];
      for (const [et, Rt] of je) {
        const it = Wn("rk-part", Rt, () => {
          i = et, se(), Se(k);
        });
        it.setAttribute("aria-pressed", String(i === et)), te.append(it);
      }
      me.push(te);
    }
    me.push(O, Ce("p", "rk-tip", "Drag to turn it · pinch or double-tap to zoom"));
    const Ne = D ? o === "open" : o === "out", de = k.songs.filter((te) => {
      var je;
      return (je = k.songNotes) == null ? void 0 : je[te.id];
    });
    if (Ne && (k.liner || de.length)) {
      const te = Ce("div", "rk-words");
      if (te.append(Ce("h4", "rk-words-h", D ? "In the booklet" : "On the inner sleeve")), k.liner) for (const je of k.liner.split(/\n{2,}/)) te.append(Ce("p", "rk-liner", je));
      if (de.length) {
        const je = Ce("ol", "rk-snotes");
        for (const et of de) {
          const Rt = Ce("li");
          Rt.dataset.song = String(et.id), Rt.append(Ce("b", "", `${zl(k.songs.indexOf(et) + 1)} · ${et.title}`), Ce("p", "", k.songNotes[et.id])), je.append(Rt);
        }
        te.append(je);
      }
      me.push(te);
    }
    return me;
  }
  function se() {
    const k = S();
    g.pitch = 0, g.zoom = 1, g.panX = 0, g.panY = 0, g.yaw = EN(g.yaw, o === "back"), g.lid = o === "open" ? 1 : 0, g.rec = o === "out" ? 0.78 : 0.3, g.shift = o === "open" && (k == null ? void 0 : k.format) === "cd" ? i === "book" ? 1 : i === "both" ? 0.5 : 0 : 0, A();
  }
  function $e(k, O) {
    O === "open" && o !== "open" && (i = $m() ? "both" : "book"), o = O, se(), Se(k);
  }
  function Se(k, O) {
    const D = n.querySelector(".rk-out");
    if (!D) return;
    D.dataset.view = o, D.dataset.part = i, D.querySelectorAll(".rk-parts, .rk-acts, .rk-tip, .rk-words").forEach((oe) => oe.remove());
    const Z = D.querySelector(".rk-detail") ?? D.querySelector(".rk-close");
    for (const oe of _(k)) D.insertBefore(oe, Z);
    Ae();
  }
  function Le(k) {
    var Z;
    const O = Ce("div", `rk-out rk-${k.format}${u ? " is-enter" : ""}${t ? " rk-sheet" : ""}`);
    u = !1, O.dataset.view = o, O.dataset.part = i, t && (O.setAttribute("role", "dialog"), O.setAttribute("aria-modal", "true"), O.setAttribute("aria-label", k.title));
    const D = (Z = e.detail) == null ? void 0 : Z.call(e, k);
    return D && D.classList.add("rk-detail"), O.append(
      k.format === "cd" ? Re(k) : N(k),
      ..._(k),
      ...D ? [D] : [],
      Wn("rk-close", "✕", () => {
        s = null, ye(!0);
      }, t ? "Back to the shelves" : "Put it back on the rack")
    ), t && O.addEventListener("keydown", (oe) => {
      oe.key === "Escape" && (s = null, ye(!0));
    }), O;
  }
  function Ae() {
    const k = e.now(), O = S(), D = !!(O != null && O.playing) && k.playing;
    n.querySelectorAll("[data-song]").forEach((Z) => Z.classList.toggle("is-now", !!(O != null && O.playing) && Number(Z.dataset.song) === k.id)), n.querySelectorAll(".rk-cdisc, .rk-rec").forEach((Z) => Z.classList.toggle("is-spin", D));
  }
  function Ee(k) {
    const O = Ce("div", "rk-arc");
    if (!k.length)
      return O.append(Ce("p", "rk-mute", "Nothing put away.")), O;
    for (const D of k) {
      const Z = Ce("div", "rk-arc-row"), oe = Ce("span", "rk-arc-t");
      oe.append(Ce("b", "", D.title), Ce("small", "", [D.by, D.format === "vinyl" ? "Vinyl" : "", D.copy].filter(Boolean).join(" · "))), Z.append(q(D, "rk-arc-art"), oe, Wn("rk-btn", "Back on the rack", () => e.archive(D, !1))), D.removable && Z.append(Wn("rk-btn rk-rm", "Remove", () => e.remove(D), `Remove ${D.title} from your player`));
      for (const me of Z.querySelectorAll("button")) me.disabled = e.busy();
      O.append(Z);
    }
    return O.append(Ce("p", "rk-mute", "Put away is not gone: an album stays yours, out of sight, until you bring it back. Remove takes an album you added off your player; its link adds it again.")), O;
  }
  function ye(k = !1) {
    var yt, ft, Wt, sn, Kn;
    const O = e.albums(), D = s ? O.find((Qe) => Qe.key === s) : void 0, Z = JSON.stringify([O.map((Qe) => [Qe.key, Qe.archived, Qe.playing, Qe.copy, Qe.format, Qe.tag, Qe.badge, Qe.mark, !!Qe.liner, Qe.songNotes ? Object.keys(Qe.songNotes).length : 0, !!e.art(Qe)]), s, D == null ? void 0 : D.songs.map((Qe) => !!e.songArt(Qe.id)), c, e.note(), e.busy(), O.length ? "" : ((yt = e.empty) == null ? void 0 : yt.call(e)) ?? ""]), oe = ((ft = e.stamp) == null ? void 0 : ft.call(e)) ?? "";
    if (!k && Z === a) {
      if (oe !== r && D) {
        r = oe;
        const Qe = n.querySelector(".rk-out .rk-detail"), C = (Wt = e.detail) == null ? void 0 : Wt.call(e, D);
        C && C.classList.add("rk-detail"), Qe && C ? Qe.replaceWith(C) : Qe ? Qe.remove() : C && ((sn = n.querySelector(".rk-out .rk-close")) == null || sn.before(C));
      }
      Ae();
      return;
    }
    a = Z, r = oe;
    const me = O.filter((Qe) => !Qe.archived), Ne = O.filter((Qe) => Qe.archived);
    s && !me.some((Qe) => Qe.key === s) && (s = null), b && (cancelAnimationFrame(b), b = 0), y = null;
    const de = [], te = Ce("div", "rk-head"), je = e.heading === void 0 ? "Your albums" : e.heading;
    if (je && te.append(Ce("h3", "rk-h", je)), !t && (Ne.length || c)) {
      const Qe = Wn("rk-arc-btn", `Archived (${Ne.length})`, () => {
        c = !c, s = null, ye(!0);
      });
      Qe.setAttribute("aria-expanded", String(c)), te.append(Qe);
    }
    te.childElementCount && de.push(te);
    const et = e.note();
    et && de.push(Ce("p", "rk-warn", et)), c && de.push(Ee(Ne));
    const Rt = me.filter((Qe) => Qe.format === "cd"), it = me.filter((Qe) => Qe.format === "vinyl");
    me.length || de.push(Ce("p", "rk-mute", ((Kn = e.empty) == null ? void 0 : Kn.call(e)) ?? (Ne.length ? "Your rack is empty. The albums you put away are under Archived." : "No albums yet.")));
    const wt = (Qe, C, P, ne) => {
      if (!C.length) return;
      const ae = Ce("div", `rk-shelf ${ne}`);
      ae.setAttribute("role", "list"), ae.setAttribute("aria-label", Qe);
      for (const Ve of C) {
        const Pe = P(Ve);
        Pe.setAttribute("role", "listitem"), ae.append(Pe);
      }
      de.push(Ce("p", "rk-lab", `${Qe} · ${C.length.toLocaleString()}`), ae);
      const be = C.find((Ve) => Ve.key === s);
      be && de.push(Le(be));
    };
    t ? (wt("CDs", Rt, L, "rk-faces"), wt("Vinyl", it, L, "rk-faces rk-faces--lp")) : (wt("CDs", Rt, T, "rk-cds"), wt("Vinyl", it, F, "rk-crate")), t && document.documentElement.classList.toggle("rk-sheet-open", !!s);
    const lt = [...n.querySelectorAll(".rk-shelf")].map((Qe) => Qe.scrollLeft);
    n.replaceChildren(...de), [...n.querySelectorAll(".rk-shelf")].forEach((Qe, C) => {
      lt[C] && (Qe.scrollLeft = lt[C]);
    }), y && ($(), JSON.stringify(d) !== JSON.stringify(g) && A()), Ae();
  }
  function le() {
    return !t && !e.albums().length ? null : (ye(), n);
  }
  return { render: le, takeOut: (k) => V(k), current: () => s };
}
const Im = [["new", "Newest"], ["price", "Price"], ["left", "Fewest left"]], Lm = "xtrata.radio.shop.format.v1", Cm = "xtrata.radio.shop.human.v1", $N = 6e4, IN = { single: "Single", ep: "EP", album: "Album" }, Dt = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Tm = (e) => Number.isSafeInteger(e) && e >= 0;
function LN(e) {
  const t = e == null ? void 0 : e.edition, n = t == null ? void 0 : t.content, r = t == null ? void 0 : t.terms;
  return !e || typeof e.id != "string" || typeof e.title != "string" || !Array.isArray(e.tracks) || !e.tracks.length || typeof e.artist != "string" || !n || n.format !== "cd" && n.format !== "vinyl" || !Tm(n.size) || n.size < 1 || !r || typeof r.price != "string" || !/^\d{1,12}$/.test(r.price) || !["on-sale", "paused", "ended"].includes(r.status) || ![t.sold, t.reserved, t.remaining].every(Tm) || typeof t.name != "string" ? null : { ...e, createdAt: Number(e.createdAt) || 0, edition: { ...t, soldOut: !!t.soldOut || t.sold >= n.size } };
}
const CN = (e) => e.edition.terms.inShop !== !1 && !(e.edition.terms.status === "ended" && !e.edition.soldOut && e.edition.terms.endedReason !== "sold-out"), TN = (e) => e.edition.terms.status === "on-sale" && !e.edition.soldOut, Nm = (e) => BigInt(e.edition.terms.price) === 0n ? "Free" : `${io(e.edition.terms.price)} STX`, Bm = (e) => {
  const t = e.edition.terms.plays;
  return t && /^\d{1,12}$/.test(t) ? BigInt(t) : 0n;
};
function NN(e, t) {
  const n = [...e];
  return t === "price" ? n.sort((r, s) => Number(BigInt(r.edition.terms.price) - BigInt(s.edition.terms.price)) || s.createdAt - r.createdAt) : t === "left" ? n.sort((r, s) => Number(r.edition.soldOut) - Number(s.edition.soldOut) || r.edition.remaining - s.edition.remaining || s.createdAt - r.createdAt) : n.sort((r, s) => s.createdAt - r.createdAt), n;
}
function BN(e) {
  let t = { items: null, at: -1 / 0, error: "" }, n = !1, r = e.store.get(Lm) === "vinyl" ? "vinyl" : "cd", s = "", o = "new", i = e.store.get(Cm) === "1", c = (() => {
    try {
      const N = new URLSearchParams(location.search), _ = N.get("release");
      return _ && N.get("buy") === "1" ? _ : null;
    } catch {
      return null;
    }
  })();
  const a = /* @__PURE__ */ new Map();
  let u = null;
  async function p() {
    if (!n) {
      n = !0;
      try {
        const N = await e.json("/radio/release/shop");
        if (!Array.isArray(N == null ? void 0 : N.editions)) throw new Error("unreadable");
        t = { items: N.editions.map(LN).filter((_) => !!_ && CN(_)), at: Date.now(), error: "" };
      } catch {
        t = { items: t.items, at: Date.now(), error: "The shop can’t be shown right now. Try again shortly." };
      } finally {
        n = !1, e.changed();
      }
    }
  }
  const d = (N) => {
    var _;
    return [N.title, N.subtitle, e.who(N.artist), ((_ = N.edition.content.notes) == null ? void 0 : _.genre) ?? "", N.edition.name].join(" ").toLowerCase();
  }, g = () => {
    const N = t.items ?? [], _ = s.trim().toLowerCase();
    return NN(N.filter((se) => se.edition.content.format === r && (!i || !!se.edition.human) && (!_ || _.split(/\s+/).every(($e) => d(se).includes($e)))), o);
  }, b = (N) => {
    if (e.owned(N.id) !== void 0) return "In your rack";
    if (N.edition.soldOut) return "Sold out";
    if (N.edition.terms.status === "paused") return "Not on sale";
    if (N.edition.remaining <= 5) return N.edition.remaining === 0 ? "Being bought" : `${N.edition.remaining} left`;
  }, v = (N) => {
    var $e, Se;
    const _ = e.owned(N.id), se = N.edition.content.size;
    return {
      key: "e:" + N.id,
      id: N.id,
      title: N.title,
      by: N.subtitle || e.who(N.artist),
      format: N.edition.content.format,
      songs: Br(N).map((Le) => ({ id: Le.id, title: Le.title || `#${Le.id}` })),
      ...typeof _ == "number" ? { copy: `No. ${_} of ${se.toLocaleString()}` } : {},
      removable: !1,
      archived: !1,
      playing: e.playing(N),
      tag: Nm(N) + (Bm(N) > 0n ? " · plays incl." : ""),
      ...b(N) ? { badge: b(N) } : {},
      ...N.edition.human ? { mark: "Human made" } : {},
      ...($e = N.edition.content.notes) != null && $e.liner ? { liner: N.edition.content.notes.liner } : {},
      ...(Se = N.edition.content.songNotes) != null && Se.length ? { songNotes: Object.fromEntries(N.edition.content.songNotes.map((Le) => [Le.id, Le.note])) } : {}
    };
  }, y = () => (a.clear(), g().map((N) => (a.set("e:" + N.id, N), v(N))));
  function $(N) {
    var le, Ze;
    const _ = a.get(N.key);
    if (!_) return null;
    const se = _.edition, $e = se.content.size, Se = Dt("div", "", "shp-deal");
    if (Se.append(Dt("p", [se.name, se.content.format === "vinyl" ? "Vinyl" : "CD", IN[se.content.kind ?? ""] ?? ""].filter(Boolean).join(" · "), "shp-ed")), Se.append(Dt("h3", _.title, "shp-t")), Se.append(Dt("p", `Released by ${_.subtitle ? `${_.subtitle} · ` : ""}${e.who(_.artist)}`, "shp-by")), se.human) {
      const z = Dt("details", "", "shp-human"), k = se.human.how === "declared" && se.human.at ? ` · declared later, ${new Date(se.human.at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}` : "";
      z.append(Dt("summary", `✋ Human made${k}`), Dt("p", `Declared and signed by the artist. ${se.human.definition ?? ""} Xtrata does not check it: it is the artist’s own word, signed for good.`.trim())), Se.append(z);
    }
    const Le = Dt("p", "", "shp-price");
    Le.append(Dt("b", Nm(_))), Bm(_) > 0n && Le.append(Dt("span", ` + about ${(se.terms.playsApprox ?? 0).toLocaleString()} plays of it included`)), Se.append(Le);
    const Ae = se.soldOut ? `Sold out · all ${$e.toLocaleString()} copies have gone` : `${se.sold.toLocaleString()} of ${$e.toLocaleString()} sold · ${se.remaining.toLocaleString()} left${se.reserved ? ` (${se.reserved.toLocaleString()} being paid for)` : ""}`;
    Se.append(Dt("p", Ae, se.soldOut ? "shp-count is-out" : "shp-count"));
    const Ee = e.owned(_.id);
    if (se.terms.status === "paused" && Ee === void 0) Se.append(Dt("p", "Not on sale right now. The artist can put it back on sale.", "shp-warn"));
    else if (Ee !== void 0 || TN(_)) {
      const z = Dt("div", "", "shp-buy");
      z.append(...e.buyBox(_)), Se.append(z);
    }
    const ye = se.content.notes ?? {};
    if ((le = se.shopNote) != null && le.text) {
      const z = Dt("div", "", "shp-words shp-note");
      z.append(Dt("h4", "From the artist"), ...se.shopNote.text.split(/\n{2,}/).map((k) => Dt("p", k))), Se.append(z);
    }
    if (ye.genre && Se.append(Dt("p", ye.genre, "shp-genre")), ye.description) {
      const z = Dt("div", "", "shp-words");
      z.append(Dt("h4", "About it"), ...ye.description.split(/\n{2,}/).map((k) => Dt("p", k))), Se.append(z);
    }
    if (ye.credits) {
      const z = Dt("div", "", "shp-words");
      z.append(Dt("h4", "Credits"), ...ye.credits.split(/\n+/).map((k) => Dt("p", k))), Se.append(z);
    }
    return (ye.liner || (Ze = se.content.songNotes) != null && Ze.length) && Se.append(Dt("p", se.content.format === "vinyl" ? "Take the record out to read the words on its inner sleeve." : "Open the case to read the words in its booklet.", "shp-hint")), Se;
  }
  const U = Q2({
    layout: "shop",
    heading: null,
    albums: y,
    art: (N) => {
      const _ = a.get(N.key);
      return _ ? e.coverArt(_) : "";
    },
    songArt: e.songArt,
    now: e.now,
    play: (N, _) => {
      const se = a.get(N.key);
      se && e.play(se, _);
    },
    stop: (N) => {
      const _ = a.get(N.key);
      _ && e.stop(_);
    },
    archive: () => {
    },
    remove: () => {
    },
    note: () => "",
    busy: () => !1,
    detail: $,
    stamp: () => `${e.buyState()}|${t.at}`,
    empty: () => t.items ? t.error ? t.error : s.trim() ? `Nothing on the ${r === "cd" ? "CD" : "vinyl"} shelves matches “${s.trim()}”${i ? " and is human made" : ""}.` : i ? `No ${r === "cd" ? "CDs" : "vinyl"} declared human made yet. Turn “Human made only” off to see everything.` : r === "cd" ? "No CDs in the shop yet." : "No vinyl in the shop yet." : t.error || "Opening the shop…"
  }), R = Dt("div", "", "shp"), A = Dt("div", "", "shp-top"), M = Dt("p", "Editions artists have pressed. Take one out to look inside, play it, and buy it if you love it.", "shp-intro"), H = Dt("div", "", "shp-fmt");
  H.setAttribute("role", "tablist"), H.setAttribute("aria-label", "Shelves");
  const Q = (N) => {
    const _ = Dt("button", "", "shp-fmt-b");
    return _.type = "button", _.setAttribute("role", "tab"), _.dataset.f = N, _.onclick = () => {
      r !== N && (r = N, e.store.set(Lm, N), U.takeOut(null), Te(), e.changed());
    }, _;
  }, ie = Q("cd"), ee = Q("vinyl");
  H.append(ie, ee);
  const q = Dt("div", "", "shp-find"), S = Dt("input");
  S.type = "search", S.placeholder = "Search the shop", S.autocomplete = "off", S.spellcheck = !1, S.setAttribute("aria-label", "Search the shop"), S.oninput = () => {
    s = S.value, U.takeOut(null), e.changed();
  };
  const T = Dt("select");
  T.setAttribute("aria-label", "Sort");
  for (const [N, _] of Im) {
    const se = Dt("option", _);
    se.value = N, T.append(se);
  }
  T.onchange = () => {
    var N;
    o = ((N = Im.find(([_]) => _ === T.value)) == null ? void 0 : N[0]) ?? "new", e.changed();
  };
  const F = Dt("label", "", "shp-hm"), L = Dt("input");
  L.type = "checkbox", L.checked = i, L.onchange = () => {
    i = L.checked, e.store.set(Cm, i ? "1" : null), U.takeOut(null), Te(), e.changed();
  }, F.append(L, document.createTextNode(" Human made only")), F.title = "Only editions whose artist declared and signed that the music is human made", q.append(S, T);
  const V = Dt("a", "Walk into the 3D record shop ↗", "shp-walk");
  V.href = e.walkUrl, V.target = "_blank", V.rel = "noopener", A.append(M, H, q, F);
  const J = Dt("div", "", "shp-body");
  R.append(A, J, V);
  function Te() {
    const N = t.items ?? [], _ = (se) => N.filter(($e) => $e.edition.content.format === se && (!i || !!$e.edition.human)).length;
    ie.textContent = t.items ? `CDs · ${_("cd")}` : "CDs", ee.textContent = t.items ? `Vinyl · ${_("vinyl")}` : "Vinyl";
    for (const se of [ie, ee]) se.setAttribute("aria-selected", String(se.dataset.f === r));
  }
  function Me(N) {
    if (!N) {
      const se = U.current();
      return se && (u = se, U.takeOut(null)), R;
    }
    if (u) {
      const se = u;
      u = null, (a.has(se) || g().some(($e) => "e:" + $e.id === se)) && (U.render(), U.takeOut(se));
    }
    if (!n && Date.now() - t.at > (t.error ? 15e3 : $N) && p(), c && t.items) {
      const se = t.items.find(($e) => $e.id === c);
      if (c = null, se) {
        r = se.edition.content.format, s = "", S.value = "", Te();
        const $e = U.render();
        $e && J.firstChild !== $e && J.replaceChildren($e), U.takeOut("e:" + se.id);
      }
    }
    Te();
    const _ = U.render();
    return _ && J.firstChild !== _ && J.replaceChildren(_), R;
  }
  return { render: Me, wants: () => !!c };
}
const Mm = (e) => {
  if (e.step === "off" || e.step === "elsewhere" || e.step === "not-invited" || e.step === "unsupported") return;
  const t = e.root ?? e.listening;
  return t && /^S[PM][0-9A-Z]{20,60}$/.test(t) ? t : void 0;
}, MN = (e) => e.length > 12 ? `${e.slice(0, 6)}…${e.slice(-4)}` : e, _N = (e, t = 16) => {
  const n = [...e];
  if (n.length <= t) return e;
  const r = Math.min(7, Math.max(4, Math.floor((t - 1) / 2)));
  return n.slice(0, t - 1 - r).join("") + "…" + n.slice(-r).join("");
}, _m = { cd: "CD", vinyl: "Vinyl" }, lf = 1e4, Ii = { description: 1e3, credits: 1e3, genre: 40, liner: 4e3 }, uf = 500, PN = 1e3, df = {
  v1: "Human made: the music, the melodies and the words come from people. Using tools along the way is fine, AI tools included, as long as a person wrote and shaped it. Music generated by an AI from a prompt is not human made."
}, ff = "v1", HN = 10000n, UN = (e) => Number(e / Xn(oo)), pe = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, bn = (e, t, n, r) => {
  const s = pe("button", e, t);
  return s.type = "button", s.onclick = n, r && (s.dataset.k = r), s;
}, ON = 5 * 6e4, Gl = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), DN = (e) => e <= 1 ? "Single" : e <= 5 ? "EP" : "Album", Pm = { single: "Single", ep: "EP", album: "Album" }, Li = (e) => {
  if (!/^\d{1,18}$/.test(e)) return "Price unavailable";
  const t = BigInt(e);
  if (t === 0n) return "Free";
  const n = t / 1000000n, r = (t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return `${n}${r ? "." + r : ""} STX`;
}, Xl = (e) => {
  const t = e.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(t);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r === 0n || r >= D2 && r <= F2 ? r.toString() : null;
}, Hm = (e) => e === "0" ? "" : Li(e).replace(/ STX$/, ""), hf = (e) => {
  const t = e.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(t);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r >= HN ? r.toString() : null;
}, Zs = (e, t, n = t + "s") => `${e.toLocaleString()} ${e === 1 ? t : n}`, FN = { artist: "Ended by you", "sold-out": "Sold out", "master-moved": "Ended: a song or the cover left this player" }, pf = () => ({ tracks: [], title: "", format: "vinyl", cover: null, size: "100", free: !1, price: "1", genre: "", description: "", credits: "", inShop: !0, start: "on-sale", withPlays: !1, plays: "0.1", liner: "", songNotes: {}, human: !1 }), gf = (e) => `about ${UN(BigInt(e)).toLocaleString()} plays`;
function jN(e, t) {
  let n, r = null, s = null, o = null, i = !1, c = !1, a = !1, u = !1, p = null, d = -1 / 0, g = !1, b, v = "closed", y = pf(), $ = null, U = "", R = "", A = "", M = null, H = !1, Q = !1, ie = 0, ee = "";
  Vc(() => {
    r != null && r.length && (ie++, le());
  });
  const q = () => {
    ie++, le();
  }, S = (z) => {
    z !== b && (b = z, window.dispatchEvent(new CustomEvent("xtrata:radio-masters", { detail: { has: z } })));
  };
  async function T(z) {
    var oe, me, Ne, de;
    if (g) return;
    g = !0, Q || (Q = !0, t.json("/radio/release/config").then((te) => {
      H = (te == null ? void 0 : te.playsIncluded) === !0, ie++, t.changed();
    }, () => {
      Q = !1;
    }));
    const [k, O, D, Z] = await Promise.allSettled([
      t.json(`/radio/release/songs?wallet=${encodeURIComponent(z)}`),
      t.json(`/radio/release/by?artist=${encodeURIComponent(z)}`),
      p ? Promise.resolve(null) : t.json("/radio/counts?range=all&chainLikes=0"),
      v !== "closed" ? t.json(`/radio/release/images?wallet=${encodeURIComponent(z)}`) : Promise.resolve(null)
    ]);
    if (g = !1, z === n) {
      if (d = t.now(), k.status === "fulfilled" && Array.isArray((oe = k.value) == null ? void 0 : oe.songs) ? (r = k.value.songs.filter((te) => Number.isSafeInteger(te == null ? void 0 : te.id) && typeof (te == null ? void 0 : te.title) == "string").map((te) => ({ id: te.id, title: te.title, artist: typeof te.artist == "string" ? te.artist : "" })), i = !1) : i = !0, O.status === "fulfilled" && Array.isArray((me = O.value) == null ? void 0 : me.releases) ? (s = O.value.releases, c = !1) : c = !0, D.status === "fulfilled" && D.value) {
        const te = /* @__PURE__ */ new Map();
        for (const je of Array.isArray((Ne = D.value) == null ? void 0 : Ne.tracks) ? D.value.tracks : []) {
          const et = Number(je == null ? void 0 : je.id);
          Number.isSafeInteger(et) && te.set(et, { plays: Number.isFinite(je == null ? void 0 : je.paid_plays) ? je.paid_plays : null, likes: Number.isFinite(je == null ? void 0 : je.onchain_likes) ? je.onchain_likes : null });
        }
        p = te, a = !1;
      } else D.status === "rejected" && (a = !0);
      Z.status === "fulfilled" && Z.value ? Array.isArray((de = Z.value) == null ? void 0 : de.images) ? (o = Z.value.images.filter((te) => Number.isSafeInteger(te)), u = !1) : u = !0 : Z.status === "rejected" && (u = !0), ie++, t.changed();
    }
  }
  const F = () => {
    d = -1 / 0, t.changed();
  }, L = (z) => /Cancelled in the listening wallet|cancel/i.test((z == null ? void 0 : z.message) ?? "");
  async function V(z, k) {
    var O;
    if (!U) {
      if (!t.signEdition) {
        A = "Signing is not available here.", q();
        return;
      }
      U = z, A = "", R = "", q();
      try {
        return await k();
      } catch (D) {
        A = L(D) ? "Not signed. Nothing changed." : (D == null ? void 0 : D.message) || "Something went wrong. Nothing changed.";
        return;
      } finally {
        U = "", (O = t.show) == null || O.call(t, "masters"), q();
      }
    }
  }
  function J() {
    const z = y, k = Number(z.size), O = z.free ? "0" : Xl(z.price), D = (Ne) => (A = Ne, q(), null);
    if (!z.tracks.length) return D("Choose at least one song.");
    if (!z.title.trim()) return D("Give it a title.");
    if (z.cover === null) return D("Choose a cover.");
    if (!Number.isSafeInteger(k) || k < 1 || k > lf) return D(`Copies: 1 to ${lf.toLocaleString()}.`);
    if (O === null) return D("A price is free, or 0.1 to 1,000 STX.");
    const Z = H && z.withPlays && O !== "0" ? hf(z.plays) : "0";
    if (Z === null || Z !== "0" && BigInt(Z) >= BigInt(O)) return D("Plays included: at least 0.01 STX, and less than the price.");
    const oe = Object.fromEntries(["genre", "description", "credits"].map((Ne) => [Ne, z[Ne].trim()]).filter(([, Ne]) => Ne));
    if (z.liner.trim() && (oe.liner = z.liner.trim()), z.liner.trim().length > Ii.liner) return D(`Liner notes: up to ${Ii.liner.toLocaleString()} characters.`);
    const me = z.tracks.filter((Ne) => (z.songNotes[Ne] ?? "").trim()).map((Ne) => ({ id: Ne, note: z.songNotes[Ne].trim() }));
    return me.some((Ne) => Ne.note.length > uf) ? D(`A song note: up to ${uf} characters.`) : {
      draft: {
        artist: n,
        title: z.title.trim(),
        format: z.format,
        tracks: z.tracks,
        cover: z.cover,
        explicit: [],
        size: k,
        notes: oe,
        ...me.length ? { songNotes: me } : {},
        ...z.human ? { humanMade: ff } : {}
      },
      terms: { price: O, status: z.start, inShop: z.inShop, ...Z !== "0" ? { plays: Z } : {} }
    };
  }
  async function Te() {
    const z = J();
    if (!(!z || U)) {
      U = "Checking your edition…", A = "", q();
      try {
        $ = await t.json("/radio/release/edition/prepare", Gl({ draft: z.draft })), v = "review";
      } catch (k) {
        A = (k == null ? void 0 : k.message) || "Your edition could not be checked just now.";
      } finally {
        U = "", q();
      }
    }
  }
  async function Me() {
    var D;
    const z = J();
    if (!z || !$) return;
    const k = $.content, O = await V("Waiting for your player…", async () => {
      var oe;
      (oe = t.show) == null || oe.call(t, "you");
      const Z = await t.signEdition("create", k, z.terms);
      return U = "Saving your edition…", q(), t.json("/radio/release/edition/create", Gl({ content: Z.content, signature: Z.signature, terms: Z.terms, termsSignature: Z.termsSignature }));
    });
    if (!O) {
      A && /changed since|would now be/.test(A) && (v = "form");
      return;
    }
    R = `Made ✓ ${((D = O == null ? void 0 : O.edition) == null ? void 0 : D.label) ?? $.name}. ${z.terms.status === "on-sale" ? "It is on sale now." : "It is paused until you put it on sale."}`, v = "closed", y = pf(), $ = null, F();
  }
  async function Re(z, k) {
    var me, Ne;
    const O = z.edition, D = { price: O.terms.price, status: O.terms.status, inShop: O.terms.inShop, ...O.terms.plays && O.terms.plays !== "0" ? { plays: O.terms.plays } : {}, ...k };
    D.plays === "0" && delete D.plays;
    const Z = await V("Waiting for your player…", async () => {
      var te;
      (te = t.show) == null || te.call(t, "you");
      const de = await t.signEdition("terms", O.content, D);
      return U = "Saving…", q(), t.json("/radio/release/edition/terms", Gl({ request: de.terms, signature: de.termsSignature }));
    });
    if (!Z) return;
    M = null;
    const oe = ((Ne = (me = Z == null ? void 0 : Z.edition) == null ? void 0 : me.terms) == null ? void 0 : Ne.status) ?? D.status;
    R = oe === "ended" ? `${O.label} has ended. No more copies will be sold.` : `Saved ✓ ${O.label}: ${Li(D.price)}, ${oe === "on-sale" ? "on sale" : "paused"}${D.inShop ? ", in the shop" : ""}.`, F();
  }
  async function N(z, k, O) {
    const D = z.edition;
    if (!t.signStatement) {
      A = "Signing is not available here.", q();
      return;
    }
    await V("Waiting for your player…", async () => {
      var me;
      (me = t.show) == null || me.call(t, "you");
      const oe = await t.signStatement(k, D.content, O);
      return U = "Saving…", q(), t.json(k === "human" ? "/radio/release/edition/human" : "/radio/release/edition/note", Gl({ request: oe.request, signature: oe.signature }));
    }) && (M = null, R = k === "human" ? `Declared ✓ ${D.label} is human made, for good.` : O ? `Saved ✓ The shop note for ${D.label} is up.` : `Saved ✓ The shop note for ${D.label} is gone.`, F());
  }
  function _(z) {
    const k = pe("span", "mst-art"), O = z ? lo(String(z)) : "";
    if (O) {
      const D = document.createElement("img");
      D.src = O, D.alt = "", D.decoding = "async", k.append(D);
    }
    return k;
  }
  function se(z) {
    const k = pe("li", "mst-song"), O = bn("mst-play", "", () => t.play(z.id));
    O.setAttribute("aria-label", `Play ${z.title}`);
    const D = pe("span", "mst-txt");
    D.append(pe("b", "", z.title), pe("small", "", [z.artist, `#${z.id}`].filter(Boolean).join(" · ")));
    const Z = p == null ? void 0 : p.get(z.id), oe = pe("span", "mst-stats");
    return p && Z ? (oe.append(pe("span", "", Z.plays === null ? "▶ –" : `▶ ${Z.plays.toLocaleString()}`), pe("span", "", Z.likes === null ? "♥ –" : `♥ ${Z.likes.toLocaleString()}`)), oe.title = `${Z.plays === null ? "Paid plays unavailable" : Zs(Z.plays, "paid play")} · ${Z.likes === null ? "likes unavailable" : Zs(Z.likes, "like")}`) : (a || p) && oe.append(pe("span", "mst-mute", "Plays unavailable")), O.append(_(z.id), D, oe), k.append(O), k;
  }
  function $e(z) {
    var oe;
    const k = pe("li", "mst-rel"), O = pe("span", "mst-txt"), D = z.tracks.length;
    O.append(pe("b", "", z.title), pe("small", "", `${DN(D)} · ${Zs(D, "song")}`));
    const Z = pe("span", "mst-facts");
    return Z.append(pe("span", "mst-price", Li(z.price))), z.price !== "0" && Z.append(pe("span", "", `${Zs(z.sold, "sold", "sold")}`)), Z.append(pe("span", "", `In ${Zs(z.added, "player")}`)), k.append(_(z.cover ?? ((oe = z.tracks[0]) == null ? void 0 : oe.id)), O, Z), k;
  }
  function Se(z) {
    var et, Rt;
    const k = z.edition, O = k.content, D = k.terms, Z = pe("li", "mst-ed");
    Z.dataset.ed = z.id;
    const oe = pe("div", "mst-rel"), me = pe("span", "mst-txt");
    me.append(pe("b", "", O.title), pe("small", "", `${k.name} · ${_m[O.format]} · ${Pm[O.kind]} · ${Zs(O.tracks.length, "song")}`));
    const Ne = pe("span", "mst-facts");
    Ne.append(pe("span", "mst-price", Li(D.price)), pe("span", "", `${k.sold.toLocaleString()} of ${O.size.toLocaleString()} sold`));
    const de = D.status === "ended" ? FN[D.endedReason ?? "artist"] : D.status === "on-sale" ? D.inShop ? "On sale · in the shop" : "On sale" : "Paused";
    if (D.plays && D.plays !== "0" && Ne.append(pe("span", "", `+ ${gf(D.plays)}`)), k.human && Ne.append(pe("span", "mst-human", k.human.how === "declared" ? "Human made · declared later" : "Human made")), Ne.append(pe("span", `mst-state mst-${D.status}`, de)), oe.append(_(O.cover), me, Ne), Z.append(oe), (et = k.shopNote) != null && et.text && D.status !== "ended" && Z.append(pe("p", "mst-note", `Shop note: “${k.shopNote.text}”`)), D.status === "ended") return Z;
    const te = pe("div", "mst-acts"), je = !!U;
    if ((M == null ? void 0 : M.id) === z.id && M.step === "price") {
      const it = pe("label", "mst-inline"), wt = pe("input", "mst-in");
      wt.inputMode = "decimal", wt.value = M.price, wt.dataset.k = `price-${z.id}`, wt.placeholder = "0 = free", wt.setAttribute("aria-label", "New price in STX (0 for free)"), wt.oninput = () => {
        M && (M.price = wt.value);
      }, it.append(wt, pe("span", "mst-unit", "STX"));
      const lt = [];
      if (H || D.plays && D.plays !== "0") {
        const yt = pe("label", "mst-inline"), ft = pe("input", "mst-in");
        ft.inputMode = "decimal", ft.value = M.plays, ft.dataset.k = `plays-${z.id}`, ft.placeholder = "0 = album only", ft.setAttribute("aria-label", "Plays included in STX (0 for the album only)"), ft.oninput = () => {
          M && (M.plays = ft.value);
        }, yt.append(pe("span", "mst-unit", "of it as plays"), ft, pe("span", "mst-unit", "STX")), lt.push(yt);
      }
      te.append(it, ...lt, bn("mst-go", "Sign new price", () => {
        const yt = (M == null ? void 0 : M.price.trim()) ?? "", ft = yt === "" || yt === "0" ? "0" : Xl(yt);
        if (ft === null) {
          A = "A price is free (0), or 0.1 to 1,000 STX.", q();
          return;
        }
        const Wt = (M == null ? void 0 : M.plays.trim()) ?? "", sn = !lt.length || Wt === "" || Wt === "0" || ft === "0" ? "0" : hf(Wt);
        if (sn === null || sn !== "0" && BigInt(sn) >= BigInt(ft)) {
          A = "Plays included: at least 0.01 STX, and less than the price.", q();
          return;
        }
        Re(z, { price: ft, plays: sn });
      }, `save-${z.id}`), bn("mst-ghost", "Keep it", () => {
        M = null, q();
      }));
    } else if ((M == null ? void 0 : M.id) === z.id && M.step === "human")
      te.append(
        pe("span", "mst-warn", `Declare it human made, for good? ${df[ff]} Once declared it can never be taken back; the shop shows it as declared after pressing.`),
        bn("mst-go", "Declare human made", () => void N(z, "human"), `human-${z.id}`),
        bn("mst-ghost", "Not now", () => {
          M = null, q();
        })
      );
    else if ((M == null ? void 0 : M.id) === z.id && M.step === "note") {
      const it = pe("textarea", "mst-in");
      it.maxLength = PN, it.value = M.note ?? "", it.dataset.k = `note-${z.id}`, it.placeholder = "A few words beside it in the shop: news, a story, a thank you. You can change it any time.", it.setAttribute("aria-label", "Shop note"), it.oninput = () => {
        M && (M.note = it.value);
      }, te.append(
        it,
        bn("mst-go", (M.note ?? "").trim() || !k.shopNote ? "Sign note" : "Take the note away", () => void N(z, "note", ((M == null ? void 0 : M.note) ?? "").trim()), `note-save-${z.id}`),
        bn("mst-ghost", "Keep it", () => {
          M = null, q();
        })
      );
    } else (M == null ? void 0 : M.id) === z.id && M.step === "end" ? te.append(
      pe("span", "mst-warn", `End it for good? The ${k.remaining.toLocaleString()} unsold ${k.remaining === 1 ? "copy" : "copies"} can never be sold.`),
      bn("mst-danger", "End for good", () => void Re(z, { status: "ended" })),
      bn("mst-ghost", "Keep it", () => {
        M = null, q();
      })
    ) : te.append(
      bn("mst-ghost", "Change price", () => {
        M = { id: z.id, step: "price", price: Hm(D.price) || "0", plays: D.plays && D.plays !== "0" ? Hm(D.plays) : "0" }, A = "", q();
      }, `price-open-${z.id}`),
      bn("mst-ghost", D.status === "on-sale" ? "Pause" : "Put on sale", () => void Re(z, { status: D.status === "on-sale" ? "paused" : "on-sale" })),
      bn("mst-ghost", D.inShop ? "Take out of shop" : "Put in shop", () => void Re(z, { inShop: !D.inShop })),
      bn("mst-ghost", (Rt = k.shopNote) != null && Rt.text ? "Change shop note" : "Add shop note", () => {
        var it;
        M = { id: z.id, step: "note", price: "", plays: "", note: ((it = k.shopNote) == null ? void 0 : it.text) ?? "" }, A = "", q();
      }, `note-open-${z.id}`),
      ...k.human ? [] : [bn("mst-ghost", "Declare human made…", () => {
        M = { id: z.id, step: "human", price: "", plays: "" }, A = "", q();
      }, `human-open-${z.id}`)],
      bn("mst-ghost mst-end", "End…", () => {
        M = { id: z.id, step: "end", price: "", plays: "" }, A = "", q();
      })
    );
    for (const it of te.querySelectorAll("button")) it.disabled = je;
    return Z.append(te), Z;
  }
  function Le(z, k, O) {
    const D = pe("div", "mst-f"), Z = pe("span", "mst-fl", z);
    return D.append(Z, O), k && D.append(pe("small", "mst-hint", k)), D;
  }
  function Ae(z, k, O = "", D = !1) {
    const Z = pe(D ? "textarea" : "input", "mst-in");
    return Z.maxLength = k, Z.value = String(y[z]), Z.placeholder = O, Z.dataset.k = `d-${z}`, Z.oninput = () => {
      y[z] = Z.value;
    }, Z;
  }
  function Ee(z, k) {
    const O = pe("div", "mst-seg");
    O.setAttribute("role", "radiogroup");
    for (const [D, Z] of k) {
      const oe = bn("mst-segb", Z, () => {
        y[z] = D, q();
      }, `d-${z}-${D}`);
      oe.setAttribute("role", "radio"), oe.setAttribute("aria-checked", String(y[z] === D)), O.append(oe);
    }
    return O;
  }
  function ye() {
    var Wt, sn, Kn, Qe;
    const z = pe("section", "mst-make");
    if (z.setAttribute("aria-label", "Make an edition"), v === "review" && $) {
      const C = $.content, P = y, ne = P.free ? "Free" : Li(Xl(P.price) ?? "x");
      z.append(pe("h4", "mst-mh", "Check your edition"));
      const ae = pe("div", "mst-rel"), be = pe("span", "mst-txt");
      be.append(pe("b", "", C.title), pe("small", "", `${$.name} · ${_m[C.format]} · ${Pm[C.kind]}`)), ae.append(_(C.cover), be);
      const Ve = pe("ol", "mst-tl");
      for (const ut of C.tracks) Ve.append(pe("li", "", ((Wt = r == null ? void 0 : r.find((ce) => ce.id === ut)) == null ? void 0 : Wt.title) ?? `#${ut}`));
      const Pe = pe("ul", "mst-sum");
      for (const ut of [
        `${C.size.toLocaleString()} ${C.size === 1 ? "copy" : "copies"}, numbered 1 to ${C.size.toLocaleString()}. One per player.`,
        (() => {
          const ce = H && P.withPlays && !P.free ? hf(P.plays) : null;
          return `${ne === "Free" ? "Free" : ce ? `${ne} each: ${Li((BigInt(Xl(P.price) ?? "0") - BigInt(ce)).toString())} paid straight to this player, and ${Li(ce)} into the buyer's player as ${gf(ce)} of this album` : `${ne} each, paid straight to this player`}. ${P.start === "on-sale" ? "On sale as soon as it is made" : "Paused until you put it on sale"}${P.inShop ? ", in the Xtrata record shop" : ""}.`;
        })(),
        C.art.length ? `Includes ${Zs(C.art.length, "piece")} of artwork this player holds.` : "",
        C.notes.liner || (sn = C.songNotes) != null && sn.length ? `Printed in it: ${[C.notes.liner ? "liner notes" : "", (Kn = C.songNotes) != null && Kn.length ? Zs(C.songNotes.length, "song note") : ""].filter(Boolean).join(" and ")}.` : "",
        C.humanMade ? `You declare it human made. ${df[C.humanMade]}` : "",
        "Once signed, the songs, cover, format, size, notes and words are fixed for good, like a pressing. Only the price, pausing and ending can change, and the shop note any time."
      ].filter(Boolean)) Pe.append(pe("li", "", ut));
      z.append(ae, Ve, Pe, pe("p", "mst-hint", "Next, your player shows this and asks you to sign it. A signature, not a payment: nothing is spent."));
      const at = pe("div", "mst-acts");
      return at.append(bn("mst-go", "Sign in my player", () => void Me(), "sign"), bn("mst-ghost", "Back", () => {
        v = "form", $ = null, A = "", q();
      })), z.append(at), z;
    }
    z.append(pe("h4", "mst-mh", "New edition"));
    const k = pe("ol", "mst-pick");
    for (const C of r ?? []) {
      const P = y.tracks.indexOf(C.id), ne = bn(`mst-pk${P >= 0 ? " on" : ""}`, "", () => {
        y.tracks = P >= 0 ? y.tracks.filter((be) => be !== C.id) : [...y.tracks, C.id], y.cover !== null && !y.tracks.includes(y.cover) && !(o ?? []).includes(y.cover) && (y.cover = null), y.cover === null && y.tracks.length && !(o ?? []).length && (y.cover = y.tracks[0]), A = "", q();
      }, `pick-${C.id}`);
      ne.setAttribute("aria-pressed", String(P >= 0)), ne.append(pe("span", "mst-no", P >= 0 ? String(P + 1) : "+"), _(C.id), pe("span", "mst-pkt", C.title));
      const ae = pe("li");
      ae.append(ne), k.append(ae);
    }
    z.append(Le("Songs", "Tap them in the order they play. Tap again to take one out.", k)), z.append(Le("Title", "", Ae("title", 60, "Name of the release"))), z.append(Le("Format", "CD and vinyl are separate editions, each numbered on its own.", Ee("format", [["vinyl", "Vinyl"], ["cd", "CD"]])));
    const O = pe("div", "mst-covers"), D = [.../* @__PURE__ */ new Set([...y.tracks, ...o ?? []])];
    for (const C of D) {
      const P = bn(`mst-cv${y.cover === C ? " on" : ""}`, "", () => {
        y.cover = C, A = "", q();
      }, `cover-${C}`);
      P.setAttribute("aria-pressed", String(y.cover === C)), P.setAttribute("aria-label", y.tracks.includes(C) ? `Cover: the artwork of song #${C}` : `Cover: image #${C}`), P.append(_(C), pe("small", "", `#${C}`)), O.append(P);
    }
    const Z = u ? "Your images could not be read just now, so only the songs’ own artwork is offered." : o === null ? "Reading the images this player holds…" : D.length ? "Covers must be held by this player." : "Choose a song first. Covers must be held by this player.";
    z.append(Le("Cover", Z, O));
    const oe = Ae("size", 5);
    oe.inputMode = "numeric", z.append(Le("Copies", `1 to ${lf.toLocaleString()}. Each copy is numbered. Fixed for good.`, oe));
    const me = pe("div", "mst-inline"), Ne = pe("label", "mst-check"), de = pe("input");
    if (de.type = "checkbox", de.checked = y.free, de.dataset.k = "d-free", de.onchange = () => {
      y.free = de.checked, q();
    }, Ne.append(de, document.createTextNode(" Free")), !y.free) {
      const C = Ae("price", 12, "1");
      C.inputMode = "decimal", me.append(C, pe("span", "mst-unit", "STX"));
    }
    if (me.append(Ne), z.append(Le("Price each", "Free, or 0.1 to 1,000 STX, paid straight to this player. You can change it later.", me)), H && !y.free) {
      const C = pe("div", "mst-f"), P = pe("label", "mst-check"), ne = pe("input");
      if (ne.type = "checkbox", ne.checked = y.withPlays, ne.dataset.k = "d-withPlays", ne.onchange = () => {
        y.withPlays = ne.checked, q();
      }, P.append(ne, document.createTextNode(" Include plays with each copy")), C.append(P), y.withPlays) {
        const ae = pe("div", "mst-inline"), be = Ae("plays", 12, "0.1");
        be.inputMode = "decimal", ae.append(be, pe("span", "mst-unit", "STX of each price")), C.append(ae, pe("small", "mst-hint", `Goes into the buyer's player for this album only (0.1 STX is ${gf("100000")}); the rest of the price is yours. A buyer with no player gets one. When these plays run out, the album plays from their own credits.`));
      } else C.append(pe("small", "mst-hint", "Off: the album only, played with the buyer's own plays."));
      z.append(C);
    }
    const te = pe("details", "mst-more");
    te.dataset.k = "d-more", te.append(
      pe("summary", "", "Notes (optional)"),
      Le("Genre", "", Ae("genre", Ii.genre, "e.g. Chiptune")),
      Le("About it", "", Ae("description", Ii.description, "A few words for the shop", !0)),
      Le("Credits", "", Ae("credits", Ii.credits, "Who made it", !0))
    ), (y.genre || y.description || y.credits) && (te.open = !0), z.append(te);
    const je = pe("details", "mst-more");
    je.dataset.k = "d-words";
    const et = Ae("liner", Ii.liner, y.format === "vinyl" ? "Printed on the inner sleeve: the story of the record, thanks, whatever you want to say" : "Printed inside the booklet: the story of the record, thanks, whatever you want to say", !0);
    et.rows = 6, je.append(
      pe("summary", "", "Words on the record (optional)"),
      Le("Liner notes", `Up to ${Ii.liner.toLocaleString()} characters. Paragraphs are kept.`, et)
    );
    for (const C of y.tracks) {
      const P = pe("textarea", "mst-in");
      P.maxLength = uf, P.rows = 2, P.value = y.songNotes[C] ?? "", P.dataset.k = `d-sn-${C}`, P.placeholder = "Its story, or a line of its words", P.oninput = () => {
        y.songNotes[C] = P.value;
      }, je.append(Le(`${y.tracks.indexOf(C) + 1}. ${((Qe = r == null ? void 0 : r.find((ne) => ne.id === C)) == null ? void 0 : Qe.title) ?? `#${C}`}`, "", P));
    }
    y.tracks.length || je.append(pe("small", "mst-hint", "Choose songs above to add a note to each.")), je.append(pe("small", "mst-hint", "Printed into the edition: fixed for good, like the rest of a pressing. A shop note you can change comes later, on the edition itself.")), (y.liner || Object.values(y.songNotes).some((C) => C.trim())) && (je.open = !0), z.append(je);
    const Rt = pe("label", "mst-check"), it = pe("input");
    it.type = "checkbox", it.checked = y.human, it.dataset.k = "d-human", it.onchange = () => {
      y.human = it.checked;
    }, Rt.append(it, document.createTextNode(" This music is human made")), z.append(Le("Human made", `${df[ff]} Signed with the edition, shown in the shop, and fixed for good.`, Rt));
    const wt = pe("label", "mst-check"), lt = pe("input");
    lt.type = "checkbox", lt.checked = y.inShop, lt.dataset.k = "d-shop", lt.onchange = () => {
      y.inShop = lt.checked;
    }, wt.append(lt, document.createTextNode(" List it in the Xtrata record shop")), z.append(Le("Start", "", Ee("start", [["on-sale", "On sale"], ["paused", "Paused"]])), wt);
    const yt = pe("div", "mst-acts"), ft = bn("mst-go", "Check edition", () => void Te(), "check");
    return ft.disabled = !!U, yt.append(ft, bn("mst-ghost", "Cancel", () => {
      v = "closed", A = "", q();
    })), z.append(yt), z;
  }
  function le() {
    const z = JSON.stringify([ie, n, !!r, i, c]);
    if (z === ee && e.childElementCount) return;
    ee = z;
    const k = document.activeElement, O = k && e.contains(k) ? k.dataset.k : void 0, D = k instanceof HTMLInputElement || k instanceof HTMLTextAreaElement ? [k.selectionStart, k.selectionEnd] : null, Z = [...e.querySelectorAll("details[data-k]")].filter((de) => de.open).map((de) => de.dataset.k), oe = [];
    if (oe.push(pe("p", "mst-lead", "You hold the master of these songs. Every play of them, by anyone on Xtrata, pays this player.")), i && !r) {
      const de = pe("p", "mst-warn", "Your masters could not be read just now. ");
      de.append(bn("mst-again", "Try again", F)), oe.push(de);
    } else if (r) {
      const de = pe("ol", "mst-songs");
      for (const te of r) de.append(se(te));
      oe.push(pe("h3", "mst-h", `Your masters · ${r.length.toLocaleString()}`), de);
    }
    if (oe.push(pe("h3", "mst-h", "Your editions")), U && oe.push(pe("p", "mst-work", U)), A && oe.push(pe("p", "mst-warn", A)), R && !U && oe.push(pe("p", "mst-ok", R)), v !== "closed" && (r != null && r.length)) oe.push(ye());
    else if (r != null && r.length) {
      const de = bn("mst-go mst-new", "Make an edition", () => {
        v = "form", R = "", A = "", (o === null || u) && t.json(`/radio/release/images?wallet=${encodeURIComponent(n)}`).then((te) => {
          o = Array.isArray(te == null ? void 0 : te.images) ? te.images : [], u = !Array.isArray(te == null ? void 0 : te.images);
        }, () => {
          u = !0;
        }).finally(q), q();
      }, "new");
      t.signEdition || (de.disabled = !0), oe.push(de);
    }
    const me = (s ?? []).filter((de) => de.edition), Ne = (s ?? []).filter((de) => !de.edition);
    if (c && !s) oe.push(pe("p", "mst-warn", "Your editions could not be read just now."));
    else if (me.length) {
      const de = pe("ol", "mst-eds");
      for (const te of me) de.append(Se(te));
      oe.push(de);
    } else s && v === "closed" && oe.push(pe("p", "mst-mute", "None yet. Turn your masters into a single, EP or album: a numbered edition on CD or vinyl, with a price, for the Xtrata record shop."));
    if (Ne.length) {
      const de = pe("ol", "mst-rels");
      for (const te of Ne) de.append($e(te));
      oe.push(pe("h3", "mst-h", "Earlier releases"), de);
    }
    e.replaceChildren(...oe);
    for (const de of Z) {
      const te = e.querySelector(`details[data-k="${de}"]`);
      te && (te.open = !0);
    }
    if (O) {
      const de = e.querySelector(`[data-k="${CSS.escape(O)}"]`);
      if (de == null || de.focus(), D && (de instanceof HTMLInputElement || de instanceof HTMLTextAreaElement))
        try {
          de.setSelectionRange(D[0], D[1]);
        } catch {
        }
    }
  }
  function Ze(z) {
    if (z !== n && (n = z, r = null, s = null, o = null, i = c = u = !1, d = -1 / 0, v = "closed", y = pf(), $ = null, M = null, R = A = "", ie++, e.replaceChildren()), !z) {
      S(!1);
      return;
    }
    !g && !U && t.now() - d > ON && T(z), S(!!(r != null && r.length)), r != null && r.length && le();
  }
  return { render: Ze };
}
const RN = [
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
function zN(e) {
  for (const [t, n] of RN) if (n.test(e)) return t;
  return null;
}
const eS = (e) => /iP(hone|ad|od)/.test(e) || /Macintosh/.test(e) && /Mobile\//.test(e), tS = (e) => /Android/.test(e);
function VN(e, t) {
  const n = new URL(e);
  return n.protocol !== "https:" ? null : eS(t) ? "x-safari-" + n.href : tS(t) ? `intent://${n.host}${n.pathname}${n.search}${n.hash}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(n.href)};end` : null;
}
const GN = (e) => eS(e) ? "Safari" : tS(e) ? "Chrome" : "your browser", $a = "Xtrata Music player", XN = /* @__PURE__ */ new Set(["fund", "over", "ready", "link", "wrong-wallet"]);
function Um(e, t = (n) => n) {
  var o, i, c;
  if (e.mainConnected ?? !!e.main) return [];
  if (e.step === "off" || e.step === "elsewhere") return [];
  if (e.gate && (e.gate.enabled === !1 || e.gate.here === !1)) return [];
  if (e.step === "unsupported")
    return ((o = e.gate) == null ? void 0 : o.passkeyOnly) || e.linked || ((i = e.others) == null ? void 0 : i.length) ? [{ action: null, label: $a, detail: "This browser can't use one. Open the page in Safari or Chrome.", disabled: !0 }] : [];
  const r = [], s = [...new Set([e.standIn, e.linked, ...e.others ?? []].filter((a) => !!a))];
  for (const a of s) {
    const u = e.standIn === a && XN.has(e.step);
    r.push({
      action: "linked",
      main: a,
      label: `${$a} · ${t(a)}`,
      detail: u ? "Open on this device." : `Face ID or your fingerprint. Plays and likes count for ${t(a)}.`
    });
  }
  if ((c = e.gate) != null && c.passkeyOnly && e.solo)
    switch (e.step) {
      case "intro":
        r.push({ action: "create", label: $a, detail: "Make one with Face ID or your fingerprint. Nothing to install." });
        break;
      case "locked":
        r.push({ action: "unlock", label: $a, detail: "Open the one on this device with Face ID or your fingerprint." });
        break;
      case "loading":
        r.push({ action: "show", label: $a, detail: "Face ID or your fingerprint. Nothing to install." });
        break;
      case "connect":
      case "not-invited":
        break;
      default:
        r.push({ action: "show", label: $a, detail: "Open on this device." });
    }
  return r;
}
const yf = "xtrata.radio.novice", nS = "xtrata.radio.novice.previewed.v1", Om = 6 * 6e4;
function qN(e, t) {
  let n = null;
  try {
    const r = new URLSearchParams(e).get("novice");
    if (r === "1" || r === "preview")
      t.set(yf, r), n = r;
    else {
      if (r === "0")
        return t.set(yf, null), { on: !1, preview: !1 };
      n = t.get(yf);
    }
  } catch {
    n = null;
  }
  return { on: n === "1" || n === "preview", preview: n === "preview" };
}
const YN = /\b(?:STX|wallets?|address(?:es)?|seed(?: phrase)?|sign(?:s|ed|ing|ature|atures)?)\b/i, Dm = (e) => YN.test(e ?? ""), KN = {
  "Start listening · no wallet needed": "Start listening",
  "Claim my gift · no wallet needed": "Open my gift",
  "I already have a listening wallet": "I’ve listened here before",
  "Use a different listening wallet": "Use a different passkey"
}, WN = {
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
}, JN = (e, t) => WN[e] ?? t;
function ZN(e, t) {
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
const QN = "Make your player once, with Face ID or your fingerprint, and the music starts.", e7 = "Checking your player…", Lh = () => ({ album: null, phase: "idle", track: null, since: 0, heard: 0 });
function rS(e) {
  try {
    const t = JSON.parse(e.get(nS) || "[]");
    return Array.isArray(t) ? t.filter((n) => typeof n == "string").slice(-50) : [];
  } catch {
    return [];
  }
}
function t7(e, t) {
  const n = rS(e).filter((r) => r !== t);
  n.push(t), e.set(nS, JSON.stringify(n.slice(-50)));
}
function mf(e, t) {
  switch (t.kind) {
    case "offer":
      return e.album === t.album && e.phase !== "idle" ? e : { ...Lh(), album: t.album, phase: t.already ? "done" : "open" };
    case "withdraw":
      return e.phase === "idle" ? e : Lh();
    case "now":
      return e.phase === "open" && t.playing && t.track ? { ...e, phase: "playing", track: t.track, since: t.at } : e.phase === "playing" && t.track && t.track !== e.track ? { ...e, phase: "done" } : e.phase === "playing" && t.at - e.since > Om ? { ...e, phase: "done" } : e;
    case "listened":
      return e.phase !== "playing" ? e : e.heard >= 1 ? { ...e, phase: "done" } : { ...e, heard: e.heard + 1 };
    case "tick":
      return e.phase === "playing" && t.at - e.since > Om ? { ...e, phase: "done" } : e;
  }
}
const ql = (e) => e.phase === "open" || e.phase === "playing";
function n7(e = {}) {
  return [
    { id: "stx", label: "STX", blurb: "Send STX straight to your player.", unit: "microSTX", settles: "direct", on: !0 },
    { id: "card", label: "Card", blurb: "Pay by card or Apple Pay.", unit: "pence", settles: "converted", on: e.card === !0 },
    { id: "sbtc", label: "Bitcoin", blurb: "Pay with sBTC.", unit: "sats", settles: "converted", on: e.sbtc === !0 }
  ];
}
const r7 = [100, 250, 500, 1e3], o7 = (e, t = oo) => BigInt(e) * Xn(t);
function s7(e, t = oo, n = 0n) {
  const r = rs - e - n;
  return r > 0n ? Number(r / Xn(t)) : 0;
}
function i7(e, t = oo, n = 0n) {
  const r = e === void 0 ? 0 : s7(e, t, n);
  return r7.map((s) => ({ plays: s, stx: o7(s, t), fits: e !== void 0 && s <= r }));
}
const a7 = {
  microSTX: (e) => `${e / 1000000n}.${(e % 1000000n).toString().padStart(6, "0").replace(/0+$/, "").padEnd(2, "0")} STX`,
  sats: (e) => `${e.toLocaleString("en-GB")} sats`,
  pence: (e) => `£${e / 100n}.${(e % 100n).toString().padStart(2, "0")}`
}, c7 = (e) => a7[e.unit](e.amount), $n = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, ru = (e, t, n) => `${e.toLocaleString()} ${e === 1 ? t : n}`;
function l7(e) {
  if (!e || e.plays < 1) return "";
  const t = [`paid for ${ru(e.plays, "play", "plays")}${e.artists > 0 ? ` to ${ru(e.artists, "artist", "artists")}` : ""}`];
  return e.likes > 0 && t.push(`saved ${ru(e.likes, "like", "likes")}`), `So far your player has ${t.join(" and ")}, all on the public record.`;
}
function u7(e) {
  let t = null, n = 0, r = "stx";
  const s = (i) => {
    var a;
    if (i.some((u) => u.plays === n && u.fits)) return;
    const c = i.filter((u) => u.fits);
    n = ((a = c.find((u) => {
      var p;
      return u.plays === ((p = i[1]) == null ? void 0 : p.plays);
    }) ?? c.at(-1)) == null ? void 0 : a.plays) ?? 0;
  };
  function o() {
    var b;
    if (!t) return;
    const i = e.input();
    if (!i) {
      t.close();
      return;
    }
    const c = i7(i.balance, i.fee, i.incoming);
    s(c);
    const a = n7(i.switches);
    (b = a.find((v) => v.id === r)) != null && b.on || (r = "stx");
    const u = [], p = $n("h2", "ppp-connect__title", "Add plays");
    p.id = "ppp-restock-title", u.push(p), u.push($n("p", "ppp-restock__left", i.playsLeft === null ? "Checking your player…" : i.playsLeft === 0 ? "Your player is out of plays." : `Your player has ${ru(i.playsLeft, "play", "plays")} left.`));
    const d = l7(i.done);
    if (d && u.push($n("p", "ppp-restock__done", d)), i.arriving)
      u.push($n("p", "ppp-restock__wait", "Plays are already on their way to your player. They start by themselves when they land, so there is nothing to add right now."));
    else if (i.balance === void 0)
      u.push($n("p", "ppp-restock__wait", "Your player’s balance is unavailable right now, so nothing can be worked out. Try again in a moment."));
    else if (!c.some((v) => v.fits))
      u.push($n("p", "ppp-restock__wait", "Your player is full: it holds as many plays as one player can. Come back when you have used some."));
    else {
      const v = $n("div", "ppp-restock__packs");
      v.setAttribute("role", "group"), v.setAttribute("aria-label", "How many plays");
      for (const U of c) {
        const R = $n("button", "ppp-restock__pack" + (U.plays === n ? " is-on" : ""));
        R.type = "button", R.disabled = !U.fits, R.setAttribute("aria-pressed", String(U.plays === n)), R.append($n("b", "", U.plays.toLocaleString()), $n("span", "", "plays")), R.onclick = () => {
          n = U.plays, o();
        }, v.append(R);
      }
      u.push(v);
      const y = $n("div", "ppp-restock__ways");
      y.setAttribute("role", "group"), y.setAttribute("aria-label", "How to pay");
      for (const U of a) {
        const R = $n("button", "ppp-restock__way" + (U.id === r ? " is-on" : ""));
        R.type = "button", R.disabled = !U.on, R.setAttribute("aria-pressed", String(U.id === r)), R.append($n("b", "", U.label), $n("span", "", U.on ? U.blurb : "Soon")), R.onclick = () => {
          r = U.id, o();
        }, y.append(R);
      }
      u.push(y);
      const $ = c.find((U) => U.plays === n);
      if ($ && r === "stx") {
        const U = $n("div", "ppp-restock__pay"), R = c7({ unit: "microSTX", amount: $.stx }), A = $n("p", "ppp-restock__amount");
        A.append("Send ", $n("b", "", R), " to your player:"), U.append(A, $n("p", "ppp-addr-full ppp-restock__addr", i.address));
        const M = $n("div", "ppp-restock__row");
        M.append(e.copyButton("restock-address", "Copy address", () => i.address, "primary"), e.copyButton("restock-amount", "Copy amount", () => eo($.stx), "")), U.append(M), U.append($n("p", "ppp-restock__note", `From any Stacks wallet or an exchange, on the Stacks network. A different amount is fine: ${i.backedUp ? "your player is backed up, though larger amounts are safer in your main wallet" : "your player holds up to 1 STX"}. The plays appear here by themselves, usually within a few minutes, so you can close this.`)), u.push(U);
      }
    }
    u.push($n("p", "ppp-restock__why", "Every play pays whoever owns the song, directly. Nobody sits in between, and anyone can check it."));
    const g = $n("button", "quiet ppp-connect__cancel", "Close");
    g.type = "button", g.onclick = () => t == null ? void 0 : t.close(), u.push(g), t.replaceChildren(...u);
  }
  return {
    isOpen: () => !!t,
    open() {
      if (t || !e.input()) return;
      t = $n("dialog", "ppp-connect ppp-restock"), t.setAttribute("aria-labelledby", "ppp-restock-title");
      const i = t;
      i.addEventListener("close", () => {
        i.remove(), t === i && (t = null);
      }), i.addEventListener("click", (c) => {
        c.target === i && i.close();
      }), document.body.appendChild(i), o(), typeof i.showModal == "function" ? i.showModal() : i.setAttribute("open", "");
    },
    /** The page redrew (a balance changed, plays landed): keep the sheet in step. */
    refresh: o,
    close() {
      t == null || t.close();
    }
  };
}
const uo = (e) => e.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().trim(), d7 = (e) => !e || /^(?:Inscription )?#\d+$/.test(e.trim());
function f7(e, t) {
  const n = /* @__PURE__ */ new Set(), r = [];
  for (const s of Array.isArray(e) ? e : []) {
    const o = Number(s == null ? void 0 : s.id);
    if (!Number.isSafeInteger(o) || o < 0 || n.has(o)) continue;
    n.add(o);
    const i = t(o, { title: typeof s.title == "string" ? s.title : void 0, artist: typeof s.artist == "string" ? s.artist : void 0 });
    r.push({ id: o, title: d7(i.title) ? `#${o}` : i.title.trim(), artist: (i.artist || "").trim() });
  }
  return r.sort((s, o) => s.id - o.id);
}
function h7(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n.artist) continue;
    const r = uo(n.artist), s = t.get(r);
    s ? s.songs++ : t.set(r, { name: n.artist, songs: 1 });
  }
  return [...t.values()].sort((n, r) => r.songs - n.songs || n.name.localeCompare(r.name));
}
function p7(e, t, n = "", r = 60) {
  const s = uo(t).split(/\s+/).filter(Boolean), o = uo(n);
  if (!s.length && !o) return { songs: [], total: 0 };
  const i = [];
  for (const c of e) {
    const a = uo(c.artist), u = uo(c.title), p = String(c.id);
    if (o && a !== o) continue;
    let d = 0, g = !0;
    for (const b of s) {
      const v = b.replace(/^#/, "");
      if (u.includes(b)) d += u.startsWith(b) ? 0 : 1;
      else if (/^\d+$/.test(v) && p === v) d += 0;
      else if (a.includes(b)) d += 2;
      else if (/^\d+$/.test(v) && p.startsWith(v)) d += 3;
      else {
        g = !1;
        break;
      }
    }
    g && i.push({ s: c, rank: d });
  }
  return i.sort((c, a) => c.rank - a.rank || c.s.id - a.s.id), { songs: i.slice(0, r).map((c) => c.s), total: i.length };
}
const Or = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, Fm = 12, g7 = 14, jm = (e) => [...e.trim()].length <= g7;
function y7(e, t) {
  let n = null, r = "idle", s = "", o = "", i = !1;
  const c = Or("input", "find-q");
  c.type = "search", c.placeholder = "Search songs, artists or #", c.setAttribute("aria-label", "Search all music"), c.autocomplete = "off";
  const a = Or("div", "hint"), u = Or("div", "find-artists" + (t.grid ? " find-artists--grid" : "")), p = Or("ol", "likesList find-list");
  a.setAttribute("role", "status");
  const d = Or("div", "likesTools");
  d.append(c), t.artistsMount ? (e.replaceChildren(d, a, p), t.artistsMount.replaceChildren(u)) : e.replaceChildren(d, a, u, p), c.oninput = () => {
    s = c.value, b();
  };
  function g() {
    r === "loading" || r === "ready" || (r = "loading", b(), t.load().then((v) => {
      n = v, r = "ready", b();
    }, () => {
      r = "failed", b();
    }));
  }
  function b() {
    const v = t.locked();
    if (c.disabled = v, v) {
      if (a.textContent = "An album is open and plays only its own songs. Go back to My player to find other music.", t.leaveAlbum) {
        const M = Or("button", "find-back", "Back to My player");
        M.type = "button", M.onclick = () => t.leaveAlbum(), a.append(" ", M);
      }
      u.replaceChildren(), p.replaceChildren();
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
      const M = Or("button", "", "Try again");
      M.type = "button", M.onclick = () => {
        r = "idle", g();
      }, a.append(M), u.replaceChildren(), p.replaceChildren();
      return;
    }
    const y = h7(n), $ = (M, H, Q, ie = "", ee = "") => {
      const q = Or("button", "find-chip" + (ee ? " " + ee : "") + (H ? " is-on" : ""), M);
      return q.type = "button", q.setAttribute("aria-pressed", String(H)), ie && (q.title = ie), q.onclick = Q, q;
    }, U = (M, H, Q = "") => $(H, uo(M.name) === uo(o), () => {
      var ie;
      o = uo(M.name) === uo(o) ? "" : M.name, b(), o && t.artistsMount && ((ie = e.scrollIntoView) == null || ie.call(e, { block: "start", behavior: "smooth" }));
    }, `Show ${M.name}’s ${M.songs === 1 ? "song" : `${M.songs} songs`}`, Q);
    if (t.grid) {
      const M = y.filter((ie) => jm(ie.name)), H = y.filter((ie) => !jm(ie.name)), Q = i ? H : H.filter((ie) => uo(ie.name) === uo(o));
      u.replaceChildren(
        ...M.map((ie) => U(ie, ie.name)),
        ...H.length ? [$(i ? "Fewer artists" : `${H.length} more ${H.length === 1 ? "artist" : "artists"}`, !1, () => {
          i = !i, b();
        }, "", "find-more")] : [],
        ...Q.map((ie) => U(ie, `${ie.name} · ${ie.songs}`, "find-chip--long"))
      );
    } else {
      const M = i ? y : y.slice(0, Fm);
      u.replaceChildren(
        ...M.map((H) => U(H, `${H.name} · ${H.songs}`)),
        ...y.length > Fm ? [$(i ? "Fewer artists" : `All ${y.length} artists`, !1, () => {
          i = !i, b();
        })] : []
      );
    }
    const R = p7(n, s, o), A = t.current();
    p.replaceChildren(...R.songs.map((M) => {
      var ie, ee;
      const H = Or("li", "lrow" + (M.id === A ? " now" : "")), Q = Or("button", "lt", M.title);
      if (Q.type = "button", Q.title = `Play “${M.title}”${M.artist ? ` by ${M.artist}` : ""}`, Q.onclick = () => t.play(M.id), (ie = t.explicit) != null && ie.call(t, M.id)) {
        const q = Or("span", "exp", "E");
        q.title = "Explicit lyrics: only plays when you choose it", Q.append(" ", q);
      }
      if ((ee = t.liked) != null && ee.call(t, M.id)) {
        const q = Or("span", "find-liked", "♥");
        q.title = "You like this song", q.setAttribute("role", "img"), q.setAttribute("aria-label", "Liked"), H.append(Q, q);
      } else H.append(Q);
      return H.append(Or("span", "find-by", `${M.artist ? M.artist + " · " : ""}#${M.id}`)), H;
    })), a.textContent = !s.trim() && !o ? `${n.length.toLocaleString()} songs by ${y.length.toLocaleString()} artists. Search, or pick an artist.` : R.total === 0 ? "Nothing matches. Try fewer words, or pick an artist." : R.total > R.songs.length ? `Showing ${R.songs.length} of ${R.total.toLocaleString()}. Type more to narrow it down.` : `${R.total} ${R.total === 1 ? "song" : "songs"}${o ? ` by ${o}` : ""}. Tap one to play it.`;
  }
  return { load: g, refresh: b };
}
function m7(e) {
  return /(CriOS|FxiOS|EdgiOS|OPiOS)\//.test(e) || /iP(hone|ad|od)/.test(e) ? !0 : /AppleWebKit\//.test(e) && /Safari\//.test(e) && !/(Chrome|Chromium|Edg|OPR|Firefox)\//.test(e);
}
const Rm = (e, t, n) => zp(Vp(new TextEncoder().encode(`xtrata-music-hero:${e}:${t}:${n}`))).slice(0, 8), w7 = 317, b7 = (e) => typeof e == "number" && Number.isSafeInteger(e) && e >= 1 && e <= 999999999, S7 = 15 * 6e4, x7 = (e) => /iPhone|iPad|iPod/.test(e.userAgent) || /Macintosh/.test(e.userAgent) && e.maxTouchPoints > 1;
function wf(e, t) {
  return e.standalone ? null : t ? "prompt" : x7(e) ? "ios" : null;
}
const Ma = {
  label: "Add to Home Screen",
  title: "Add it to your Home Screen",
  body: "Your phone only lets you do this from its own menu. It takes a few taps:",
  close: "Got it"
};
function v7(e) {
  var n;
  return /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/.test(e) ? "other" : Number(((n = /Version\/(\d+)/.exec(e)) == null ? void 0 : n[1]) ?? 0) >= 26 ? "safari-dots" : "safari";
}
function k7(e) {
  return e === "safari-dots" ? { steps: ["Tap ••• at the bottom right of your screen", "Tap Share", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom-right" } : e === "safari" ? { steps: ["Tap the Share button at the bottom of your screen (a square with an arrow)", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom" } : { steps: ["Tap the Share button beside the address bar (a square with an arrow)", "Tap “Add to Home Screen”", "Tap Add"], where: "top-right" };
}
const Dr = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, A7 = (e) => {
  const t = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  t.setAttribute("viewBox", "0 0 26 26"), t.setAttribute("aria-hidden", "true");
  const n = document.createElementNS("http://www.w3.org/2000/svg", "path");
  return n.setAttribute("d", e), t.append(n), t;
};
function E7(e, t, n = "safari") {
  const r = k7(n), s = Dr("div", "a2hs-sheet a2hs-sheet--" + r.where);
  s.setAttribute("role", "dialog"), s.setAttribute("aria-modal", "true"), s.setAttribute("aria-label", Ma.title);
  const o = Dr("div", "a2hs-card"), i = Dr("div", "a2hs-head"), c = Dr("img", "a2hs-icon");
  c.src = e, c.alt = "";
  const a = Dr("div");
  a.append(Dr("h2", "", Ma.title), Dr("p", "", Ma.body)), i.append(c, a);
  const u = Dr("ol", "a2hs-steps");
  r.steps.forEach((g, b) => {
    const v = Dr("li");
    v.append(Dr("i", "", String(b + 1)), Dr("span", "", g)), u.append(v);
  });
  const p = Dr("div", "a2hs-arrow");
  p.setAttribute("aria-hidden", "true"), p.append(A7(r.where === "top-right" ? "M13 22V5M6 12l7-7 7 7" : "M13 4v17M6 14l7 7 7-7"));
  const d = Dr("button", "a2hs-close", Ma.close);
  return d.type = "button", d.onclick = t, o.append(i, u, d), s.append(o, p), s.onclick = (g) => {
    g.target === s && t();
  }, s;
}
function $7(e) {
  let t = null, n = null, r = !1;
  const s = () => {
    n == null || n.remove(), n = null, e.button.focus();
  }, o = () => {
    const i = r ? null : wf(e.env(), !!t);
    e.button.hidden = !i, e.button.dataset.kind = i ?? "";
  };
  return e.button.setAttribute("aria-label", Ma.label), e.button.title = Ma.label, e.button.onclick = () => {
    var c;
    const i = wf(e.env(), !!t);
    if (i === "prompt" && t) {
      const a = t;
      t = null;
      try {
        a.prompt();
      } catch {
      }
      o();
      return;
    }
    i === "ios" && !n && (n = E7(e.icon, s, v7(e.env().userAgent)), e.mount.append(n), (c = n.querySelector(".a2hs-close")) == null || c.focus());
  }, e.target.addEventListener("beforeinstallprompt", (i) => {
    i.preventDefault(), t = i, o();
  }), e.target.addEventListener("appinstalled", () => {
    r = !0, t = null, s(), o();
  }), o(), { sync: o, kind: () => r ? null : wf(e.env(), !!t) };
}
const zm = document.getElementById("ppp");
zm && I7(zm);
function I7(e) {
  var i0, a0;
  const t = document.documentElement.dataset.radioPaidOnly === "true", n = document.getElementById("paidRadioStatus"), r = DS(), s = (l) => e.querySelector(l), o = s(".ppp-frame");
  let i = null;
  const c = async (l, f) => {
    const w = await fetch(l, { cache: "no-store", ...f, signal: AbortSignal.timeout(15e3) }), h = await w.json().catch(() => ({}));
    if (!w.ok) throw new Error((h == null ? void 0 : h.error) || `Request failed (${w.status}).`);
    return h;
  }, a = NC({
    now: Date.now,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    config: (l) => c("/radio/listening-wallet/config?main=" + encodeURIComponent(l || "")),
    links: async (l) => (await c("/radio/listening-wallet/link?main=" + encodeURIComponent(l))).links ?? [],
    mainOf: async (l) => {
      var w;
      const f = (await c("/radio/listening-wallet/link?listening=" + encodeURIComponent(l))).links;
      return ((w = f == null ? void 0 : f.find((h) => h.listening === l)) == null ? void 0 : w.main) ?? null;
    },
    saveLink: async (l) => {
      await c("/radio/listening-wallet/link", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(l) });
    },
    bridge: async (l) => {
      i = document.createElement("iframe"), i.title = "Xtrata listening wallet", i.setAttribute("allow", `publickey-credentials-get ${l}; publickey-credentials-create ${l}`), i.referrerPolicy = "no-referrer";
      const f = new Promise((ue, Ie) => {
        i.addEventListener("load", () => ue(), { once: !0 }), setTimeout(() => Ie(new Error("The listening wallet did not load.")), 15e3);
      });
      i.src = l + "/", o.replaceChildren(i), await f;
      const w = new TS({ walletOrigin: l, frame: i, timeoutMs: 30 * 6e4 }), h = /* @__PURE__ */ new Set([
        "listening.unlock",
        "listening.link",
        "listening.prove",
        "listening.backup",
        "listening.signAward",
        "listening.approveSession",
        "listening.prepareReturn",
        "listening.signEdition",
        "listening.signSendRecord",
        "listening.signGive",
        "listening.signEditionStatement",
        "listening.signPurchase",
        "listening.forget",
        "listening.signListener"
      ]), Y = (ue, Ie) => h.has(ue) ? w.request(ue, Ie) : Promise.race([
        w.request(ue, Ie),
        new Promise((He, ht) => setTimeout(() => ht(new Error("The listening wallet is not answering.")), 1e4))
      ]);
      return await Y("listening.status"), { request: Y };
    },
    chain: {
      verify: hC,
      balance: gC,
      account: pC,
      owner: yC,
      broadcast: mC,
      transaction: wC,
      confirmedNonce: async (l) => {
        const f = await ui(`/v2/accounts/${l}?proof=0`);
        if (!Number.isSafeInteger(f == null ? void 0 : f.nonce) || f.nonce < 0) throw new Error("Malformed account data.");
        return BigInt(f.nonce);
      }
    },
    signWithMain: (l, f) => Pl({ ...f, network: "mainnet", stxAddress: l }),
    deposit: (l, f, w) => new Promise((h, Y) => Uy({
      recipient: f,
      amount: w.toString(),
      memo: "Xtrata listening wallet",
      stxAddress: l,
      network: new Yl(),
      appDetails: { name: "Xtrata Radio · pay-per-play", icon: "/favicon.svg" },
      onFinish: (ue) => h(ue.txId || ""),
      onCancel: () => Y(new Error("Deposit cancelled. Nothing was sent.")),
      onError: Y
    })),
    validate: bC,
    tabLock: (l) => new Promise((f) => {
      const w = navigator.locks;
      if (!(w != null && w.request)) {
        f(!0);
        return;
      }
      w.request("xtrata-ppp:" + l, { ifAvailable: !0 }, async (h) => {
        f(!!h), h && await new Promise(() => {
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
      set: (l, f) => {
        try {
          localStorage.setItem(l, f);
        } catch {
        }
      }
    },
    changed: () => mt(a.snapshot()),
    // A gifted wallet returns to whoever paid for the gift (the gift record), else to its first funder.
    funder: (l) => {
      var f, w;
      return y.funder(l, () => vC(l, ui), !!((w = (f = a.snapshot().gate) == null ? void 0 : f.gifts) != null && w.enabled));
    },
    // Was this wallet gifted, and with which album? A failed request throws: it is never read as "not a gift".
    // Backup proofs (claude/radio-backup-proof.md): kept by the server so another device's wallet box can take one back.
    backups: {
      get: async (l) => {
        var f;
        return PC((f = await c("/radio/listening-wallet/backup?player=" + encodeURIComponent(l))) == null ? void 0 : f.backup);
      },
      save: async (l) => {
        await c("/radio/listening-wallet/backup", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(l) });
      }
    },
    giftInfo: async (l) => {
      const f = await c("/radio/gift/for?wallet=" + encodeURIComponent(l)), w = f == null ? void 0 : f.gift;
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
      const f = await c("/radio/awards/status?address=" + encodeURIComponent(l));
      if (typeof (f == null ? void 0 : f.state) != "string") throw new Error("Unreadable award status.");
      return f;
    },
    awardName: async (l) => {
      const f = await c("/radio/awards/name?address=" + encodeURIComponent(l));
      if ((f == null ? void 0 : f.name) !== null && typeof (f == null ? void 0 : f.name) != "string") throw new Error("Unreadable name.");
      return f.name;
    },
    awardNote: async (l, f) => {
      const w = await c("/radio/awards/note", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ address: l, name: f }) });
      if (typeof (w == null ? void 0 : w.record) != "string" || typeof (w == null ? void 0 : w.signature) != "string" || !Number.isSafeInteger(w == null ? void 0 : w.cls) || !Number.isSafeInteger(w == null ? void 0 : w.number) || !Number.isSafeInteger(w == null ? void 0 : w.plays)) throw new Error("Unreadable award note.");
      return { cls: w.cls, number: w.number, plays: w.plays, record: w.record, signature: w.signature, name: typeof w.name == "string" ? w.name : null };
    },
    history: (l, f) => EC(l, (w) => ui(w), f),
    likesChanged: () => {
      var l, f;
      (f = (l = window.XtrataRadio) == null ? void 0 : l.refreshLikes) == null || f.call(l);
    },
    likeState: async (l, f) => {
      const w = await c("/radio/chain-likes?" + new URLSearchParams({ wallet: l, ids: String(f) })), h = Array.isArray(w == null ? void 0 : w.rows) ? w.rows.find((Y) => (Y == null ? void 0 : Y.id) === f) : null;
      if (!h || typeof h.liked != "boolean") throw new Error("Like state unavailable.");
      return { liked: h.liked, by: Array.isArray(h.by) ? h.by.filter((Y) => typeof Y == "string") : h.liked ? [l] : [] };
    },
    likeSent: (l, f) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-sent", { detail: { song: l, liked: f } })),
    nameOf: (l) => Kr(l) ?? void 0,
    likeConfirmed: (l, f) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-confirmed", { detail: { song: l, liked: f } })),
    likeFailed: (l) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-failed", { detail: { song: l } }))
  }), u = (l, f, w, h, Y, ue) => new Promise((Ie, He) => Uy({
    recipient: h,
    amount: Y.toString(),
    memo: ue,
    stxAddress: w,
    network: new Yl(),
    appDetails: { name: l, icon: "/favicon.svg" },
    onFinish: (ht) => Ie(ht.txId || ""),
    onCancel: () => He(new Error(f)),
    onError: He
  })), p = (l, f) => new Promise((w, h) => {
    const [Y, ue] = f.split.contract.split(".");
    SL({
      contractAddress: Y,
      contractName: ue,
      functionName: "send-many",
      functionArgs: oC({ ...f.split, memo: f.memo }),
      postConditionMode: pi.Deny,
      postConditions: [zI(l, Wa.Equal, BigInt(f.amount))],
      network: new Yl(),
      stxAddress: l,
      appDetails: { name: "Xtrata Music · album", icon: "/favicon.svg" },
      onFinish: (Ie) => w(Ie.txId || ""),
      onCancel: () => h(new Error("Payment cancelled. Nothing was sent.")),
      onError: h
    });
  }), d = (l) => y.incomingStarter() && l.canAnother && l.hadGift === !1 && !l.main && l.listening && !l.createdHere && !l.brandNew && ["locked", "ready", "fund", "over", "link"].includes(l.step) && !l.busy ? () => void a.create({ quick: !0, another: !0 }) : null, g = (l) => d(l) && l.canForget ? () => {
    b.start(l), mt(a.snapshot());
  } : null, b = hN({
    json: c,
    unlock: () => void a.unlock(),
    returnAll: () => void a.returnFunds("all"),
    forget: () => a.forget(),
    backup: () => void a.backup(),
    keepBoth: (l) => d(l),
    who: (l) => Pt(l),
    changed: () => mt(a.snapshot()),
    store: {
      get: (l) => {
        try {
          return localStorage.getItem(l);
        } catch {
          return null;
        }
      },
      set: (l, f) => {
        try {
          f === null ? localStorage.removeItem(l) : localStorage.setItem(l, f);
        } catch {
        }
      }
    },
    dust: (l) => {
      var f;
      return BigInt(((f = l.gate) == null ? void 0 : f.limits.returnFee) ?? "3000");
    }
  }), v = () => ({ quick: !!y.incomingStarter(), ...b.claiming() ? { another: !0 } : {} }), y = NT({
    json: c,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    pay: (l, f, w, h) => u("Xtrata Radio · gift", "Gift cancelled. Nothing was sent.", l, f, w, h),
    sign: (l, f) => Pl({ ...f, network: "mainnet", stxAddress: l }),
    giftSent: (l, f) => a.giftSent(l, f),
    claiming: (l) => a.giftClaiming(l),
    batchDays: () => {
      var l, f;
      return (f = (l = a.snapshot().gate) == null ? void 0 : l.gifts) == null ? void 0 : f.batchDays;
    },
    claimNew: (l) => d(l),
    replaceOld: (l) => g(l),
    album: { bind: (l) => a.bindAlbum(l), arrived: async (l, f, w, h) => {
      H.invalidate(), await a.albumArriving(l, f, w, h);
    } },
    who: (l) => Pt(l),
    changed: () => mt(a.snapshot()),
    store: {
      get: (l) => {
        try {
          return localStorage.getItem(l);
        } catch {
          return null;
        }
      },
      set: (l, f) => {
        try {
          f === null ? localStorage.removeItem(l) : localStorage.setItem(l, f);
        } catch {
        }
      }
    },
    now: Date.now
  }), $ = (l) => {
    Promise.resolve(a.openAlbum(l)).then(() => {
      if (!rl()) return;
      const f = a.snapshot();
      window.dispatchEvent(new CustomEvent(f.slot === l && !f.error ? "xtrata:radio-listen" : "xtrata:radio-panel"));
    });
  };
  let U;
  const R = (l) => {
    l !== U && (U = l, window.dispatchEvent(new CustomEvent("xtrata:radio-albums", { detail: { has: l } })));
  }, A = document.getElementById("mastersBox"), M = A ? jN(A, {
    json: c,
    now: Date.now,
    changed: () => mt(a.snapshot()),
    signEdition: (l, f, w) => a.signEdition(l, f, w),
    signStatement: (l, f, w) => a.signEditionStatement(l, f, w),
    show: (l) => window.dispatchEvent(new CustomEvent(l === "you" ? "xtrata:radio-panel" : "xtrata:radio-masters-open")),
    play: (l) => {
      var f, w;
      (w = (f = window.XtrataRadio) == null ? void 0 : f.playToken) == null || w.call(f, l), window.dispatchEvent(new CustomEvent("xtrata:radio-listen"));
    }
  }) : null, H = jT({
    json: c,
    open: $,
    store: {
      get: (l) => {
        try {
          return localStorage.getItem(l);
        } catch {
          return null;
        }
      },
      set: (l, f) => {
        try {
          f === null ? localStorage.removeItem(l) : localStorage.setItem(l, f);
        } catch {
        }
      }
    },
    now: Date.now,
    changed: () => mt(a.snapshot()),
    archived: (l) => L.isArchived(l)
  }), Q = {
    get: (l) => {
      try {
        return localStorage.getItem(l);
      } catch {
        return null;
      }
    },
    set: (l, f) => {
      try {
        f === null ? localStorage.removeItem(l) : localStorage.setItem(l, f);
      } catch {
      }
    }
  }, ie = qN(location.search, Q);
  ie.on && (document.documentElement.dataset.novice = ie.preview ? "preview" : "1");
  const ee = (l) => ie.on && l.solo, q = ie.on || (() => {
    try {
      return /[?&]albumpage=1\b/.test(location.search) || localStorage.getItem("xtrata.radio.albumpage") === "1";
    } catch {
      return !1;
    }
  })(), S = q ? document.getElementById("album") : null, T = {
    radio: () => window.XtrataRadio ?? null,
    topUp: (l) => void a.topUpAlbum(l),
    openPlayer: () => void a.openAlbum(0)
  }, F = S ? bm(S, T) : null, L = fN({
    json: c,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    sign: (l, f) => Pl({ ...f, network: "mainnet", stxAddress: l }),
    signShelf: (l, f) => a.signShelf(l, f),
    pay: (l, f, w, h) => u("Xtrata Music · album", "Payment cancelled. Nothing was sent.", l, f, w, h),
    paySplit: p,
    // Paying with the player's own STX (claude/radio-pay-from-player.md): the wallet box shows and signs it.
    // The wallet box lives under You: from the Shop, go there while it asks, then back to the same edition.
    playerPay: {
      can: () => a.canPayFromPlayer(),
      balance: () => a.ownBalance(),
      fee: (l) => a.purchaseFee(l),
      pay: async (l, f) => {
        const w = document.documentElement.getAttribute("data-tab") === "shop";
        w && window.dispatchEvent(new CustomEvent("xtrata:radio-panel"));
        try {
          return await a.payFromPlayer(l, f);
        } finally {
          w && window.dispatchEvent(new CustomEvent("xtrata:radio-shop-open"));
        }
      }
    },
    album: { next: async (l) => {
      var f;
      return Number((f = await c("/radio/gift/slots?root=" + encodeURIComponent(l))) == null ? void 0 : f.next);
    }, bind: (l) => a.bindAlbum(l) },
    albumArrived: () => {
      H.invalidate(), mt(a.snapshot());
    },
    copies: (l, f) => {
      var w;
      return y.copies(l, f, ((w = a.snapshot().gate) == null ? void 0 : w.radioUrl) ?? null);
    },
    player: () => {
      const l = a.snapshot(), f = l.slot === 0 ? l.listening : l.root;
      return { address: f, unlocked: !!f && ["ready", "fund", "over", "link"].includes(l.step) };
    },
    open: (l) => en(l, !0),
    who: (l) => Pt(l),
    art: { song: (l, f) => f && lo(String(l)) || Dl(String(l)), cover: (l) => Ia(l) },
    audition: iN({
      changed: () => mt(a.snapshot()),
      quiet: () => {
        var f;
        const l = window.XtrataRadio;
        try {
          (f = l == null ? void 0 : l.getState) != null && f.call(l).playing && l.playPause();
        } catch {
        }
      }
    }),
    changed: () => mt(a.snapshot()),
    store: {
      get: (l) => {
        try {
          return localStorage.getItem(l);
        } catch {
          return null;
        }
      },
      set: (l, f) => {
        try {
          f === null ? localStorage.removeItem(l) : localStorage.setItem(l, f);
        } catch {
        }
      }
    },
    now: () => Date.now()
  }), V = gN({
    json: c,
    player: () => {
      const l = a.snapshot(), f = l.slot === 0 ? l.listening : l.root;
      return { address: f, unlocked: !!f && ["ready", "fund", "over", "link"].includes(l.step) };
    },
    record: () => {
      const l = a.snapshot().award;
      return (l == null ? void 0 : l.state) === "claimed" && l.holds === !0 && !l.sendTx && Number.isSafeInteger(l.inscription) ? l.inscription : null;
    },
    copies: () => L.all().filter((l) => Number.isSafeInteger(l.copy) && !!l.edition).map((l) => {
      var f, w;
      return { id: l.id, title: l.title, copy: l.copy, plays: !!((w = (f = l.edition) == null ? void 0 : f.terms) != null && w.plays) && l.edition.terms.plays !== "0" };
    }),
    sendInscription: (l, f) => a.sendInscription(l, f),
    sent: () => a.sentInscriptions(),
    signGive: (l, f, w) => a.signGive(l, f, w),
    gave: (l, f) => L.gave(l, f),
    returnTo: () => {
      const l = a.snapshot();
      return l.returnToKind === "chosen" ? l.returnTo : void 0;
    },
    linked: () => a.snapshot().linked,
    setReturnTo: (l) => a.setReturnAddress(l),
    busy: () => !!a.snapshot().busy,
    changed: () => mt(a.snapshot()),
    explorer: (l) => `https://explorer.hiro.so/txid/${l}?chain=mainnet`,
    store: {
      get: (l) => {
        try {
          return localStorage.getItem(l);
        } catch {
          return null;
        }
      },
      set: (l, f) => {
        try {
          f === null ? localStorage.removeItem(l) : localStorage.setItem(l, f);
        } catch {
        }
      }
    }
  }), J = SN({
    json: c,
    player: () => {
      const l = a.snapshot(), f = l.slot === 0 ? l.listening : l.root, w = !!f && ["ready", "fund", "over", "link"].includes(l.step);
      return { root: f, unlocked: w, canSign: w && a.canListener() };
    },
    connected: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    hasStacksWallet: () => Qy(),
    signWallet: (l, f) => Pl({ ...f, network: "mainnet", stxAddress: l }),
    signListener: (l, f, w, h) => a.signListener(l, f, w, h),
    readOwn: () => a.listenerRead(),
    nameOf: (l) => Kr(l) ?? void 0,
    who: (l) => Pt(l),
    busy: () => !!a.snapshot().busy,
    changed: () => mt(a.snapshot()),
    now: () => Date.now()
  }), Te = S ? dN(S) : null, Me = "xtrata.radio.award.later.v1";
  let Re = "ready", N = !1, _ = (() => {
    try {
      return Date.now() - Number(localStorage.getItem(Me) || 0) < 24 * 36e5;
    } catch {
      return !1;
    }
  })(), se = !1;
  const $e = "xtrata.radio.tier.v1";
  let Se = (() => {
    const l = Q.get($e);
    return Ol(l) ? Ui(l) : null;
  })();
  const Le = (() => {
    try {
      return new URLSearchParams(location.search).get("mystery") === "1" && sessionStorage.setItem("xtrata.radio.mystery", "1"), sessionStorage.getItem("xtrata.radio.mystery") === "1";
    } catch {
      return !1;
    }
  })();
  function Ae(l) {
    var Y;
    if (l.listening && l.slot === 0 && ["fund", "ready", "over"].includes(l.step) && !(l.gift && l.gift.drop === void 0)) {
      let ue = null;
      try {
        ue = l.gift && !l.gift.player && l.gift.drop === "players" ? AT(BigInt(l.gift.amount)) : null;
      } catch {
        ue = null;
      }
      ((Y = l.award) == null ? void 0 : Y.state) === "claimed" && l.award.holds === !1 && (ue = null), ((ue == null ? void 0 : ue.id) ?? null) !== ((Se == null ? void 0 : Se.id) ?? null) && (Se = ue, Q.set($e, ue ? ue.id : null));
    }
    const f = document.documentElement;
    Se ? f.dataset.tier = Se.id : delete f.dataset.tier;
    const w = document.querySelector("#ppp .ppp-head h3");
    if (!w) return;
    let h = w.querySelector(".ppp-tier");
    if (!Se) {
      h == null || h.remove();
      return;
    }
    h || (h = j("span", "", "ppp-tier"), w.append(h)), h.dataset.tier = Se.id, h.textContent = `${Se.mark} ${Se.name.toUpperCase()} PLAYER`, h.title = `A ${Se.name} player from the Xtrata Music giveaway`;
  }
  const Ee = (() => {
    var l;
    try {
      return !!((l = window.matchMedia) != null && l.call(window, "(display-mode: standalone)").matches) || navigator.standalone === !0;
    } catch {
      return !1;
    }
  })(), ye = document.getElementById("a2hs");
  ye && $7({
    button: ye,
    icon: "/radio/icons/app-192.png",
    mount: document.body,
    target: window,
    env: () => ({ userAgent: navigator.userAgent, maxTouchPoints: navigator.maxTouchPoints || 0, standalone: Ee })
  });
  let le = ie.on ? w7 : null, Ze = !1, z = 0, k = "";
  ie.on && c("/radio/giveaway/players/intro").then((l) => {
    const f = l && l.song === null ? null : b7(l == null ? void 0 : l.song) ? l.song : le;
    f !== le && !Ze && (le = f, mt(a.snapshot()));
  }).catch(() => {
  });
  const O = (() => {
    try {
      const l = Number(new URLSearchParams(location.search).get("n"));
      Number.isSafeInteger(l) && l >= 1 && l <= 1e5 && sessionStorage.setItem("xtrata.radio.spot", String(l));
      const f = Number(sessionStorage.getItem("xtrata.radio.spot"));
      return Number.isSafeInteger(f) && f >= 1 ? f : null;
    } catch {
      return null;
    }
  })(), D = (l) => {
    var h, Y, ue;
    if (!Ze || le === null) return !1;
    if (Date.now() - z > S7 || l.step === "ready")
      return l.step !== "ready" && (Ze = !1), !1;
    const f = (Y = (h = window.XtrataRadio) == null ? void 0 : h.getState) == null ? void 0 : Y.call(h), w = Number((ue = f == null ? void 0 : f.nowPlaying) == null ? void 0 : ue.tokenId);
    return Date.now() - z < 2e4 && !Number.isSafeInteger(w) ? !0 : w !== le ? (Ze = !1, !1) : !0;
  };
  function Z() {
    const l = window.XtrataRadio;
    if (!(le === null || !(l != null && l.playToken))) {
      Ze = !0, z = Date.now(), a.holdFirstPlay(), mt(a.snapshot());
      try {
        l.playToken(le);
      } catch {
        Ze = !1;
      }
    }
  }
  const oe = () => {
    var h, Y;
    if (!Ze || le === null) return null;
    const l = (Y = (h = window.XtrataRadio) == null ? void 0 : h.getState) == null ? void 0 : Y.call(h), f = l != null && l.nowPlaying && Number(l.nowPlaying.tokenId) === le ? l.nowPlaying : null, w = fd.get(le);
    return { title: (f == null ? void 0 : f.title) || (w == null ? void 0 : w.title) || "", artist: (f == null ? void 0 : f.artist) || (w == null ? void 0 : w.artist) || "", art: `/radio/artwork?id=${le}`, playing: !!(l != null && l.playing) };
  }, me = ie.on && S ? WT(S) : null, Ne = Date.now();
  let de = !1, te = null, je = (() => {
    try {
      return sessionStorage.getItem("xtrata.radio.novice.full") === "1";
    } catch {
      return !1;
    }
  })();
  const et = () => {
    je = !0;
    try {
      sessionStorage.setItem("xtrata.radio.novice.full", "1");
    } catch {
    }
    mt(a.snapshot());
  }, Rt = (l, f) => {
    var ue;
    if (!me || f || je) return null;
    if (!l.gate || l.step === "loading" || (de = !0), !de) return Date.now() - Ne < 1e4 ? "checking" : null;
    if (!ee(l) || b.active() && l.step !== "intro") return null;
    if (l.step === "intro" || l.step === "unsupported") return y.incomingStarter() ? "gift" : "new";
    if (l.step === "locked") return "back";
    const h = l.slot === 0 && !((ue = l.gift) != null && ue.player), Y = h && !l.entries.some((Ie) => Ie.kind === "play");
    return l.step === "fund" && Y ? l.depositPending ? "arriving" : "empty" : l.step === "ready" && h && (te === "landed" || te === "arriving" && (Y || Ze)) ? "landed" : l.step === "loading" && te !== "checking" ? te : null;
  };
  let it = !1;
  const wt = (() => {
    try {
      return m7(navigator.userAgent);
    } catch {
      return !1;
    }
  })();
  function lt(l, f, w = [], h) {
    if (!me) return;
    const Y = h !== void 0 ? h : Rt(l, f);
    if (te = Y, delete document.documentElement.dataset.noviceBoot, !Y) {
      me.render(null, f);
      return;
    }
    const ue = [...w];
    Y === "arriving" && l.arrival && ue.push(ki(l.arrival)), l.step === "unsupported" ? ue.push(j("p", "This browser cannot make a player. Open this page in Safari or Chrome.", "ppp-warn")) : l.error && ue.push(j("p", l.error, "ppp-warn"));
    const Ie = Y === "gift" ? y.incomingStarter() : null;
    Ie && (le === null || wt) && !it && l.step === "intro" && !l.busy && !l.armed && !l.error && !Go && (it = !0, a.create({ quick: !0, ...b.claiming() ? { another: !0 } : {} })), me.render({
      mode: Y,
      status: ue,
      asking: !!l.busy || l.armed,
      busy: !!l.busy,
      canStart: (l.step === "intro" || l.step === "locked") && !Go,
      plays: Ie ? Ie.plays : Y === "landed" ? l.playsLeft : null,
      from: (Ie == null ? void 0 : Ie.from) ?? null,
      tier: Se,
      mystery: Le,
      spot: O,
      installed: Ee,
      intro: Ie && le !== null && !wt && l.step === "intro" ? { ready: !0 } : null,
      now: oe(),
      albums: Y === "landed" ? Pe.map((He) => ({ title: He.title, by: He.subtitle, cover: Ia(He.cover), run: () => {
        et(), en(He, !0);
      } })) : [],
      claimNew: Y === "back" ? d(l) : null,
      replaceOld: Y === "back" ? g(l) : null,
      start: () => {
        Ie && le !== null && !wt && Z(), a.create(v());
      },
      unlock: () => void a.unlock(),
      returning: () => void a.unlock(!0),
      restock: () => Wt(),
      full: () => {
        var Jt, Nt, nt;
        const He = window.XtrataRadio, ht = Y === "landed" && !((Nt = (Jt = He == null ? void 0 : He.getState) == null ? void 0 : Jt.call(He)) != null && Nt.playing);
        Ze = !1, et(), ht && ((nt = He == null ? void 0 : He.playPause) == null || nt.call(He));
      }
    });
  }
  me && setTimeout(() => {
    de || mt(a.snapshot());
  }, 10100), Vc(() => {
    (me != null && me.showing() || document.documentElement.dataset.asking || L.wantsArt()) && mt(a.snapshot());
  });
  const ft = u7({
    input: () => {
      var Y, ue, Ie, He;
      const l = a.snapshot();
      if (!["fund", "ready", "over"].includes(l.step)) return null;
      const f = l.slot === 0 ? { address: l.listening, balance: l.balance } : { address: l.root, balance: (Y = l.likeFunds) == null ? void 0 : Y.balance };
      if (!f.address) return null;
      const w = l.slot === 0 ? l.entries : [], h = w.filter((ht) => ht.kind === "play" && ht.status === "confirmed");
      return {
        playsLeft: f.balance === void 0 ? null : kn(f.balance),
        balance: f.balance,
        incoming: 0n,
        fee: BigInt(((ue = l.gate) == null ? void 0 : ue.limits.playFee) ?? "300"),
        address: f.address,
        switches: ((Ie = l.gate) == null ? void 0 : Ie.restock) ?? {},
        backedUp: l.backedUp,
        done: h.length ? { plays: h.length, artists: new Set(h.map((ht) => ht.recipient)).size, likes: w.filter((ht) => ht.kind === "like" && ht.status === "confirmed" && ht.liked).length } : null,
        arriving: l.slot === 0 ? l.depositPending : !!((He = l.likeFunds) != null && He.pending)
      };
    },
    copyButton: (l, f, w, h) => zr(l, f, w, h, () => {
      mt(a.snapshot());
    })
  }), Wt = () => {
    if (!a.snapshot().unproven) {
      ft.open();
      return;
    }
    a.prove().then((l) => {
      l && ft.open();
    });
  }, sn = document.getElementById("albumList"), Kn = sn ? bm(sn, T, { list: !0 }) : null, Qe = "xtrata.radio.album.last.v1", C = () => {
    try {
      const l = JSON.parse(localStorage.getItem(Qe) || "null");
      return l && typeof l.root == "string" && Number.isSafeInteger(l.slot) && l.slot > 0 && l.player && Array.isArray(l.player.tracks) ? l : null;
    } catch {
      return null;
    }
  };
  let P = "";
  const ne = (l) => {
    const f = JSON.stringify(l);
    if (f !== P) {
      P = f;
      try {
        localStorage.setItem(Qe, f);
      } catch {
      }
    }
  };
  let ae = null;
  window.XtrataRadioLikeHandler = (l) => {
    var w;
    if (!l || !Number.isSafeInteger(l.song) || l.song < 0) return !1;
    (w = a.snapshot().likeFunds) != null && w.album && (ds = !0), mr();
    const f = vo(l.song, { title: l.title, artist: l.artist });
    return a.heart({ song: l.song, title: f.title || void 0, artist: f.artist || void 0, likedBy: Array.isArray(l.likedBy) ? l.likedBy : void 0 });
  };
  let be;
  window.XtrataRadioListeningIdentity = () => {
    const l = a.snapshot();
    return l.solo && l.step !== "off" && l.step !== "elsewhere" ? l.listening : void 0;
  };
  const Ve = (l) => {
    var w, h;
    const f = window.XtrataRadioListeningIdentity();
    f !== be && (be = f, (h = (w = window.XtrataRadio) == null ? void 0 : w.refreshLikes) == null || h.call(w));
  };
  let Pe = [], at = 0, ut = !1, ce = null;
  const Xt = (l) => {
    var f, w;
    ut || !((w = (f = l.gate) == null ? void 0 : f.gifts) != null && w.enabled) || Date.now() - at < 6e4 || (at = Date.now(), c("/radio/gift/featured").then((h) => {
      Pe = (Array.isArray(h == null ? void 0 : h.players) ? h.players : []).filter((Y) => Y && typeof Y.id == "string" && typeof Y.title == "string" && Array.isArray(Y.tracks) && Y.tracks.length > 0).slice(0, 6), ut = !0, Pe.length && mt(a.snapshot());
    }).catch(() => {
    }));
  }, nn = (l) => {
    var f;
    return ce && l.slot === 0 && !((f = l.gift) != null && f.player) && ["ready", "fund", "loading"].includes(l.step) ? ce : null;
  }, en = (l, f = !1) => {
    var h, Y;
    ce = l, mt(a.snapshot());
    const w = l && f ? Br(l)[0] : null;
    w && ((Y = (h = window.XtrataRadio) == null ? void 0 : h.playToken) == null || Y.call(h, w.id));
  }, E = /* @__PURE__ */ new Map(), K = () => {
    var ht, Jt, Nt, nt, Yt, Ye, Ft, ct, Bn;
    const l = a.snapshot(), f = [], w = /* @__PURE__ */ new Set(), h = (tt) => Br(tt).map((Ot) => ({ id: Ot.id, title: Ot.title })), Y = (tt) => {
      var xs, so;
      const Ot = (xs = tt == null ? void 0 : tt.edition) == null ? void 0 : xs.content, Mn = typeof ((so = Ot == null ? void 0 : Ot.notes) == null ? void 0 : so.liner) == "string" && Ot.notes.liner ? Ot.notes.liner : "", Vn = Array.isArray(Ot == null ? void 0 : Ot.songNotes) ? Ot.songNotes.filter((Xe) => Number.isSafeInteger(Xe == null ? void 0 : Xe.id) && typeof (Xe == null ? void 0 : Xe.note) == "string") : [];
      return { ...Mn ? { liner: Mn } : {}, ...Vn.length ? { songNotes: Object.fromEntries(Vn.map((Xe) => [Xe.id, Xe.note])) } : {} };
    };
    E.clear();
    const ue = l.slot === 0 && !((ht = l.gift) != null && ht.player);
    for (const tt of Pe)
      w.add(tt.id), E.set(tt.id, tt), f.push({ key: "f:" + tt.id, id: tt.id, title: tt.title, by: tt.subtitle, format: "cd", songs: h(tt), removable: !1, archived: L.isArchived(tt.id), playing: ue && (ce == null ? void 0 : ce.id) === tt.id });
    const Ie = new Set(H.all().map((tt) => {
      var Ot;
      return (Ot = tt.player) == null ? void 0 : Ot.id;
    }).filter(Boolean)), He = new Map(L.all().map((tt) => [tt.id, tt]));
    for (const tt of L.all()) {
      if (w.has(tt.id) || Ie.has(tt.id)) continue;
      w.add(tt.id), E.set(tt.id, tt);
      const Ot = (Nt = (Jt = tt.edition) == null ? void 0 : Jt.content) == null ? void 0 : Nt.size;
      f.push({
        key: "r:" + tt.id,
        id: tt.id,
        title: tt.title,
        by: tt.subtitle || Pt(tt.artist),
        format: ((Yt = (nt = tt.edition) == null ? void 0 : nt.content) == null ? void 0 : Yt.format) === "vinyl" ? "vinyl" : "cd",
        songs: h(tt),
        ...Y(tt),
        ...tt.copy ? { copy: Ot ? `No. ${tt.copy} of ${Ot.toLocaleString()}` : `No. ${tt.copy}` } : {},
        removable: !0,
        archived: L.isArchived(tt.id),
        playing: ue && (ce == null ? void 0 : ce.id) === tt.id
      });
    }
    for (const tt of H.all()) {
      const Ot = tt.player;
      if (!Ot) continue;
      E.set("s:" + tt.slot, Ot);
      const Mn = He.get(Ot.id), Vn = (Ft = (Ye = Mn == null ? void 0 : Mn.edition) == null ? void 0 : Ye.content) == null ? void 0 : Ft.size;
      f.push({
        key: "s:" + tt.slot,
        id: Ot.id,
        title: Ot.title,
        by: Ot.subtitle,
        format: ((Bn = (ct = Mn == null ? void 0 : Mn.edition) == null ? void 0 : ct.content) == null ? void 0 : Bn.format) === "vinyl" ? "vinyl" : "cd",
        songs: h(Ot),
        ...Y(Mn),
        ...Mn != null && Mn.copy ? { copy: Vn ? `No. ${Mn.copy} of ${Vn.toLocaleString()}` : `No. ${Mn.copy}` } : {},
        removable: !1,
        archived: L.isArchived(Ot.id),
        playing: l.slot === tt.slot
      });
    }
    return f;
  }, re = () => window.dispatchEvent(new CustomEvent("xtrata:radio-listen")), W = (l) => {
    var f, w;
    l && ((w = (f = window.XtrataRadio) == null ? void 0 : f.playToken) == null || w.call(f, l));
  }, fe = Q2({
    albums: K,
    songArt: (l) => lo(String(l)) || Dl(String(l)) || "",
    now: () => {
      var w, h, Y;
      const l = (h = (w = window.XtrataRadio) == null ? void 0 : w.getState) == null ? void 0 : h.call(w), f = Number((Y = l == null ? void 0 : l.nowPlaying) == null ? void 0 : Y.tokenId);
      return { id: Number.isSafeInteger(f) ? f : null, playing: !!(l != null && l.playing) };
    },
    art: (l) => {
      var h;
      const f = E.get(l.key.startsWith("s:") ? l.key : l.id), w = f ? (h = Br(f)[0]) == null ? void 0 : h.id : void 0;
      return (f == null ? void 0 : f.cover) != null && Ia(f.cover) || ((f == null ? void 0 : f.cover) != null ? lo(String(f.cover)) : "") || (w ? lo(String(w)) : "");
    },
    play: (l, f) => {
      const w = a.snapshot();
      if (l.key.startsWith("s:")) {
        const ue = Number(l.key.slice(2));
        if (w.slot === ue) {
          W(f), re();
          return;
        }
        Promise.resolve(a.openAlbum(ue)).then(() => {
          const Ie = a.snapshot();
          if (Ie.slot !== ue || Ie.error) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-panel"));
            return;
          }
          setTimeout(() => W(f), 300), re();
        });
        return;
      }
      const h = E.get(l.id);
      if (!h) return;
      const Y = () => {
        if (l.playing && !f) {
          re();
          return;
        }
        en(h, !f), W(f), re();
      };
      w.slot > 0 ? Promise.resolve(a.openAlbum(0)).then(() => {
        a.snapshot().slot === 0 && Y();
      }) : Y();
    },
    stop: (l) => {
      l.key.startsWith("s:") ? a.openAlbum(0) : en(null);
    },
    archive: (l, f) => void L.putAway(l.id, f),
    remove: (l) => void L.removeAlbum(l.id),
    note: () => L.note(),
    busy: () => L.busy()
  }), we = document.getElementById("shopBox"), Je = () => document.documentElement.getAttribute("data-tab");
  let Ge = !1;
  const st = we ? BN({
    json: c,
    who: (l) => Pt(l),
    coverArt: (l) => {
      var w;
      const f = (w = Br(l)[0]) == null ? void 0 : w.id;
      return l.cover != null && Ia(l.cover) || (l.cover != null ? lo(String(l.cover)) : "") || (f ? lo(String(f)) : "");
    },
    songArt: (l) => lo(String(l)) || Dl(String(l)) || "",
    now: () => {
      var w, h, Y;
      const l = (h = (w = window.XtrataRadio) == null ? void 0 : w.getState) == null ? void 0 : h.call(w), f = Number((Y = l == null ? void 0 : l.nowPlaying) == null ? void 0 : Y.tokenId);
      return { id: Number.isSafeInteger(f) ? f : null, playing: !!(l != null && l.playing) };
    },
    playing: (l) => {
      var w;
      const f = a.snapshot();
      return f.slot === 0 && !((w = f.gift) != null && w.player) && (ce == null ? void 0 : ce.id) === l.id;
    },
    // Played from the listener's own player, with their own plays (as any album on the rack), staying in the shop.
    play: (l, f) => {
      const w = () => {
        if (!f && (ce == null ? void 0 : ce.id) === l.id) {
          re();
          return;
        }
        en(l, !f), W(f);
      };
      a.snapshot().slot > 0 ? Promise.resolve(a.openAlbum(0)).then(() => {
        a.snapshot().slot === 0 && w();
      }) : w();
    },
    stop: () => en(null),
    buyBox: (l) => L.buyBox(l),
    buyState: () => L.buyState(),
    owned: (l) => L.owned(l),
    changed: () => mt(a.snapshot()),
    walkUrl: "https://xtrata.xyz/music/shop",
    store: {
      get: (l) => {
        try {
          return localStorage.getItem(l);
        } catch {
          return null;
        }
      },
      set: (l, f) => {
        try {
          f === null ? localStorage.removeItem(l) : localStorage.setItem(l, f);
        } catch {
        }
      }
    }
  }) : null, rn = () => {
    if (!st || !we) return;
    const l = st.render(Je() === "shop");
    we.firstChild !== l && we.replaceChildren(l), st.wants() && Je() !== "shop" && !Ge && (Ge = !0, window.dispatchEvent(new CustomEvent("xtrata:radio-shop-open")));
  };
  window.addEventListener("xtrata:radio-tab", () => mt(a.snapshot())), st && ((i0 = document.querySelector("#tabs [data-t=shop]")) == null || i0.removeAttribute("hidden"));
  let Ke = Lh(), Tt = null;
  const qt = (l) => {
    const f = ie.preview && !Go && l.step === "intro" ? y.incomingAlbum() : null;
    return f ? (Ke = mf(Ke, { kind: "offer", album: f.player.id, already: rS(Q).includes(f.player.id) }), ql(Ke) ? f.player : null) : (Ke = mf(Ke, { kind: "withdraw" }), null);
  }, Ut = (l) => {
    const f = Ke.phase;
    Ke = mf(Ke, l), Ke.phase !== f && (Ke.album && (Ke.phase === "playing" || Ke.phase === "done") && t7(Q, Ke.album), mt(a.snapshot()));
  };
  setInterval(() => {
    Ke.phase === "playing" && Ut({ kind: "tick", at: Date.now() });
  }, 5e3);
  let Tn = "", yn, zn = !1, pn = !1, mo;
  const wo = (l, f) => {
    var tt, Ot, Mn, Vn, xs, so, Xe, Zt, on, ar;
    const w = window.XtrataRadio;
    if (!(w != null && w.setGiftPlayer) || !(w != null && w.setGiftStop)) return;
    const h = f.depositPending && l.step === "fund" && ((tt = l.giftStop) == null ? void 0 : tt.reason) === "out" ? { reason: "arriving", text: "YOUR PLAYS ARE ARRIVING" } : l.giftStop, Y = Tt, ue = D(l), Ie = h ? ee(l) ? JN(h.reason, h.text) : h.text : null, He = Y || ue ? null : Ie ?? (t && (!((Ot = l.gate) != null && Ot.here) || l.step === "off") ? "PAID RADIO IS UNAVAILABLE" : null), ht = l.slot === 0 && !((Mn = l.gift) != null && Mn.player) && !l.entries.some((vs) => vs.kind === "play"), Jt = !!me && !je && ee(l) && (l.step === "intro" || l.step === "unsupported" || l.step === "locked" || l.step === "fund" && ht), Nt = (h == null ? void 0 : h.reason) === "arriving" || (h == null ? void 0 : h.reason) === "tab" || Jt, nt = !!He && !Nt, Yt = nt ? null : He;
    nt !== mo && ((Vn = w.setSample) == null || Vn.call(w, nt), mo = nt), Yt && Yt !== yn && (w.setGiftStop(Yt), yn = Yt);
    const Ye = l.step === "off" || l.step === "elsewhere" ? null : ((xs = l.gift) == null ? void 0 : xs.player) ?? Y ?? nn(l) ?? null, Ft = Ye ? Ye.id + ":" + Ye.cover + ":" + Ye.tracks.map((vs) => vs.id).join(",") : "";
    Ft !== Tn && (w.setGiftPlayer(Ye ? { id: Ye.id, title: Ye.title, subtitle: Ye.subtitle, tracks: Br(Ye).map((vs) => vs.id), hidden: ((so = ZL(Ye)) == null ? void 0 : so.id) ?? null, cover: Ye.cover } : null), Tn = Ft), Yt !== yn && (w.setGiftStop(Yt), yn = Yt);
    const ct = !ue && (h == null ? void 0 : h.reason) === "arriving";
    ct !== pn && ((Xe = w.setGiftWait) == null || Xe.call(w, ct), pn = ct);
    const Bn = !!Ye && (!!Y || !!((Zt = l.albumLock) != null && Zt.locked));
    Bn !== zn && ((on = w.setGiftLock) == null || on.call(w, Bn), zn = Bn), ["locked", "intro", "wrong-wallet", "unsupported", "connect", "not-invited", "off", "elsewhere"].includes(l.step) && ((ar = w.forgetWallets) == null || ar.call(w));
  };
  let ds = !1;
  const yr = /* @__PURE__ */ new Map(), cc = (l) => {
    if (!(l.step === "fund" && !l.depositPending && !!l.gift && !!l.listening && l.balance === 0n && !l.entries.some((h) => h.kind === "play") && (l.brandNew || l.createdHere))) return null;
    let w = yr.get(l.listening);
    return w === void 0 && (w = Date.now(), yr.set(l.listening, w)), Date.now() - w < Cu ? w : null;
  }, bo = (l) => l.step === "fund" && !l.depositPending && !!l.gift && l.balance === 0n && !l.entries.some((f) => f.kind === "play") && !!l.listening && yr.has(l.listening), xt = (l) => l ? l.slice(0, 6) + "…" + l.slice(-4) : "", kn = (l) => {
    const f = a.snapshot().playCost || 350n;
    return l > Ln ? Number((l - Ln) / f) : 0;
  }, mi = (l) => (Number(l) / 1e6).toFixed(l < 1000n ? 6 : 4), la = (l) => {
    const f = Math.round((Date.now() - l) / 6e4);
    return f < 1 ? "now" : f < 60 ? `${f}m` : f < 1440 ? `${Math.round(f / 60)}h` : `${Math.round(f / 1440)}d`;
  }, _r = (l) => `https://explorer.hiro.so/txid/${l}?chain=mainnet`, j = (l, f = "", w = "") => {
    const h = document.createElement(l);
    return f && (h.textContent = f), w && (h.className = w), h;
  }, qe = (l, f, w = "") => {
    const h = j("button", l, w);
    return h.type = "button", h.onclick = f, h;
  }, zt = (l, f) => {
    const w = j("a", l);
    return w.href = f, w.target = "_blank", w.rel = "noopener", w;
  }, Vo = 6, So = 20;
  let fs = !1, ua = !1;
  const lc = (l) => {
    const f = Math.round((Date.now() - l) / 6e4);
    return f < 1 ? "just now" : f < 60 ? `${f} min ago` : f < 1440 ? `${Math.round(f / 60)} h ago` : `${Math.round(f / 1440)} ${Math.round(f / 1440) === 1 ? "day" : "days"} ago`;
  };
  Vc(() => {
    ua && mt(a.snapshot());
  });
  let da = null, wi = location.hash === "#give";
  wi && history.replaceState(null, "", location.pathname + location.search);
  let or = !1;
  const xo = pT((l) => hT({ address: l, network: "mainnet" }), () => mt(a.snapshot())), Kr = (l) => xo.get(l), Go = zN(navigator.userAgent), uc = (l, f) => {
    const w = navigator.userAgent, h = GN(w), Y = `${location.origin}${location.pathname}${f ? `#gift=${f}` : ""}`, ue = [j("p", `You are in ${l}'s built-in browser, where passkeys often do not work. Open this page in ${h} to make your ${ie.on ? "player" : "listening wallet"}${f ? ie.on ? " and open your gift" : " and claim your gift" : ""}.`, "ppp-warn")], Ie = j("div", "", "ppp-open-row"), He = VN(Y, w);
    if (He) {
      const ht = j("a", `Open in ${h}`, "primary ppp-open-in");
      ht.href = He, ht.dataset.homeAction = "radio:open-in-browser", Ie.append(ht);
    }
    return Ie.append(zr("copy-page-link", "Copy link", () => Y, He ? "" : "primary", () => mt(a.snapshot()))), ue.push(Ie, j("p", `If that does not open ${h}, use ${l}'s menu (••• or ⋮) and choose "Open in ${h === "your browser" ? "browser" : h}", or paste the copied link there.`, "ppp-mute")), ue;
  }, Pt = (l) => Kr(l) ?? xt(l), bi = (l) => l.slice(0, 2).map(Pt).join(" and ") + (l.length > 2 ? ` and ${l.length - 2} more` : ""), fa = /* @__PURE__ */ new Map();
  let Xo = !1;
  const qo = (l) => !l || /^(?:Inscription )?#\d+$/.test(l.trim()), mr = () => {
    Xo || (Xo = !0, fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((l) => l.ok ? l.json() : null).then((l) => {
      for (const f of Array.isArray(l == null ? void 0 : l.tracks) ? l.tracks : []) {
        const w = Number(f == null ? void 0 : f.id);
        Number.isSafeInteger(w) && fa.set(w, { title: typeof f.title == "string" ? f.title : void 0, artist: typeof f.artist == "string" ? f.artist : void 0 });
      }
      mt(a.snapshot());
    }).catch(() => {
      Xo = !1;
    }));
  }, vo = (l, f) => {
    const w = fa.get(l), h = am(l, [w == null ? void 0 : w.title, f == null ? void 0 : f.title].find((ue) => !qo(ue)) || ""), Y = sm(l, (w == null ? void 0 : w.artist) || (f == null ? void 0 : f.artist) || "");
    return { title: h, artist: Y };
  }, Wr = (l) => {
    const { title: f, artist: w } = vo(l.song, l);
    return f ? `“${f}”${w ? ` — ${w}` : ""}` : `Song #${l.song}${w ? ` — ${w}` : ""}`;
  }, Pr = { confirmed: "ppp-ok", pending: "ppp-warn", signed: "ppp-warn", unknown: "ppp-warn", prepared: "ppp-warn", failed: "ppp-bad", cancelled: "ppp-mute" }, Si = { confirmed: "confirmed", pending: "confirming", signed: "sending", unknown: "checking", prepared: "preparing", failed: "failed", cancelled: "cancelled" };
  function Hr(l) {
    return ["elsewhere", "connect", "not-invited", "unsupported", "loading"].includes(l.step) ? ["", ""] : l.step === "wrong-wallet" ? ["WRONG WALLET", "warn"] : l.step === "over" ? ["TOO MUCH", "bad"] : l.step === "locked" ? ["LOCKED", "mute"] : l.step === "intro" || l.step === "link" ? ["", ""] : l.step === "fund" ? l.depositPending ? ["ON ITS WAY", "warn"] : l.entries.length ? ["NO PLAYS", "bad"] : ["ADD PLAYS", "warn"] : l.payingOn && l.session && l.session.playsLeft > 0 ? ["ON", "ok"] : ["OFF", "mute"];
  }
  function $r(l, f, w = "", h) {
    const Y = j("dt", l), ue = j("dd", f, w);
    return h && ue.append(" ", h), [Y, ue];
  }
  const sr = document.getElementById("ppp-top"), xi = () => {
    window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), (o.hidden || o.classList.contains("ppp-frame--rest") ? e : o).scrollIntoView({ behavior: "smooth", block: "center" }), e.classList.remove("ppp-flash"), e.offsetWidth, e.classList.add("ppp-flash");
  }, ko = () => {
    var f;
    const l = window.XtrataRadioConnectStacks;
    l ? l() : (f = document.getElementById("radio-wallet-connect")) == null || f.click();
  }, hs = () => {
    var f, w;
    const l = a.snapshot();
    if (l.step === "connect" || l.step === "wrong-wallet") {
      ko();
      return;
    }
    if (l.step === "elsewhere" && ((f = l.gate) != null && f.radioUrl)) {
      location.href = l.gate.radioUrl;
      return;
    }
    if (l.step === "locked" && !l.armed && !l.busy && a.unlock(), l.step === "ready" && ((w = l.giftStop) == null ? void 0 : w.reason) === "off" && !l.busy && a.switchOn(), l.step === "fund" && l.solo && !l.depositPending && !l.busy) {
      Wt();
      return;
    }
    xi();
  };
  sr && (sr.onclick = hs);
  const ps = (l, f, w, h = "") => l.standIn && !l.mainConnected ? qe(`Connect ${Pt(l.standIn)} to add STX`, ko, h) : qe(f, w, h), mn = (l) => {
    a.useLinked(l).then(() => xi());
  };
  let wr = null;
  const vi = () => {
    const l = Um(a.snapshot(), Pt);
    return l.length ? wr || (wr = new Promise((f) => {
      var Nt;
      const w = j("dialog", "", "ppp-connect");
      w.setAttribute("aria-labelledby", "ppp-connect-title");
      let h = null;
      const Y = (nt) => {
        h = nt, w.close();
      };
      w.addEventListener("close", () => {
        w.remove(), wr = null, f(h);
      }), w.addEventListener("click", (nt) => {
        nt.target === w && Y(null);
      });
      const ue = (nt, Yt, Ye, Ft, ct = !1) => {
        const Bn = j("button", "", "ppp-connect__opt " + Ye);
        return Bn.type = "button", Bn.disabled = ct, Bn.onclick = Ft, Bn.append(j("b", nt), j("span", Yt)), Bn;
      }, Ie = j("h2", "Connect to Xtrata Music", "ppp-connect__title");
      Ie.id = "ppp-connect-title";
      const He = l.map((nt) => ue(nt.label, nt.detail, "is-music", () => {
        if (Y("music"), nt.action === "linked" && nt.main) {
          mn(nt.main);
          return;
        }
        const Yt = Um(a.snapshot(), Pt).find((Ye) => Ye.action !== "linked");
        (Yt == null ? void 0 : Yt.action) === "create" ? a.create() : (Yt == null ? void 0 : Yt.action) === "unlock" && a.unlock(), xi();
      }, !!nt.disabled)), ht = ue("Xverse or Leather", "If you already use one.", "is-stacks", () => Y("stacks")), Jt = qe("Cancel", () => Y(null), "quiet ppp-connect__cancel");
      w.append(Ie, ...He, ht, Jt), document.body.appendChild(w), w.showModal(), (Nt = He.find((nt) => !nt.disabled)) == null || Nt.focus();
    }), wr) : Promise.resolve("stacks");
  };
  window.XtrataRadioConnectChooser = vi;
  const Nn = document.getElementById("playerId");
  let gs = 0, Ao = "";
  Nn && (Nn.onclick = async () => {
    const l = Nn.dataset.address;
    if (!l) return;
    const f = await J2(l);
    gs = Date.now(), Nn.classList.toggle("is-copied", f), Nn.querySelector(".who-t").textContent = f ? "Copied ✓" : "Copy failed", setTimeout(() => {
      Date.now() - gs >= 1400 && (Nn.classList.remove("is-copied"), Ao = "", Yo(a.snapshot()));
    }, 1500);
  });
  function Yo(l) {
    if (!Nn) return;
    const f = Mm(l);
    if (Nn.hidden = !f, !f) {
      delete Nn.dataset.address, Ao = "";
      return;
    }
    if (Date.now() - gs < 1400) return;
    const w = Kr(f), h = w ? _N(w) : MN(f);
    if (h + f === Ao) return;
    Ao = h + f, Nn.dataset.address = f, Nn.classList.toggle("is-name", !!w), Nn.querySelector(".who-t").textContent = h;
    const Y = `Your player${w ? ` · ${w}` : ""} · ${f}. Tap to copy the address.`;
    Nn.title = Y, Nn.setAttribute("aria-label", Y);
  }
  function Ko(l) {
    if (Yo(l), !sr) return;
    const f = (Y, ue, Ie) => {
      sr.hidden = !1, sr.className = "ppp-top" + (ue ? " is-" + ue : ""), sr.replaceChildren(j("span", "", "dot"), document.createTextNode(Y)), sr.title = Ie;
    }, w = (Y) => {
      f("", "on", "Every play counts for the song’s owner");
      const ue = j("span");
      ue.append(`${Y.toLocaleString()} plays`, j("span", " left", "ppp-top-left")), sr.append(ue);
    }, h = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0;
    switch (l.step) {
      case "off":
      case "not-invited":
      case "unsupported":
        sr.hidden = !0;
        return;
      case "elsewhere":
        return f("Xtrata Music", "quiet", "Open Xtrata Music");
      case "connect":
        sr.hidden = !0;
        return;
      case "intro":
        return f("Set up your player", "", "Create a passkey listening wallet");
      case "wrong-wallet":
        return f(`Connect ${Pt(l.linked)}`, "warn", `This device's listening wallet belongs to ${Pt(l.linked)}. Connect that wallet to pay artists or like songs.`);
      case "locked":
        return f("Unlock", "", "One tap with your face or fingerprint");
      case "link":
        return f("Finish setup", "warn", "Link the listening wallet to your main wallet");
      case "fund":
        return l.depositPending ? f("Plays on their way", "quiet", "Plays start by themselves when they land") : f(l.entries.some((Y) => Y.kind === "play") ? "No plays left · add plays" : "Add plays", "warn", "Add plays to keep listening");
      case "over":
        return l.phrase ? f("Back up your player", "warn", "Write down your 24 backup words to hold more than 1 STX and keep playing") : f("Too much in your player", "warn", "Return the extra to keep counting plays");
      case "loading":
        return f("Xtrata Music", "quiet", "Checking your player");
      case "ready":
        return l.payingOn && h > 0 && !l.giftStop ? w(h) : f("Plays off · switch on", "off", "Plays are switched off");
    }
  }
  const ir = document.getElementById("pppNudge"), Eo = document.getElementById("onair");
  (a0 = ir == null ? void 0 : ir.querySelector("button")) == null || a0.addEventListener("click", () => hs());
  const dc = {
    connect: "Connect your player to hear whole songs",
    intro: "Set up your player to hear whole songs",
    locked: "Unlock your player to hear whole songs",
    "wrong-wallet": "Switch wallets to hear whole songs",
    link: "Finish setup to hear whole songs",
    fund: "Previews only: no plays left",
    over: "Return the excess to hear whole songs",
    ready: "Music support is paused"
  }, ys = {
    elsewhere: "Open",
    connect: "Connect",
    "wrong-wallet": "Switch wallet",
    intro: "Set up",
    locked: "Unlock",
    link: "Finish setup",
    fund: "Add plays",
    over: "Fix it",
    ready: "Switch on"
  }, Wo = document.getElementById("claimCard");
  let ms = !1, x = 0, B = 0;
  function m(l) {
    if (!Wo) return;
    const f = (l.step === "intro" || l.step === "connect" || l.step === "elsewhere") && !l.gift;
    f && !ms && (ms = !0, c("/radio/giveaway/players").then((h) => {
      (h == null ? void 0 : h.state) !== "open" || typeof h.free != "number" || typeof h.total != "number" || h.free <= 0 || (x = h.free, B = h.total, m(a.snapshot()));
    }).catch(() => {
    })), Wo.hidden = !(f && x > 0);
    const w = Wo.querySelector(".claim-n");
    w && x > 0 && (w.textContent = `${x.toLocaleString()} of ${B.toLocaleString()} left`);
  }
  const I = document.getElementById("youStatus");
  function G(l) {
    if (!I || l.step === "loading") return;
    const f = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0, w = l.step === "ready" && l.payingOn && f > 0 && !l.giftStop, h = l.step === "intro" || l.step === "connect" || l.step === "elsewhere";
    I.dataset.on = w ? "1" : "0";
    const Y = I.querySelector("b"), ue = I.querySelector(".you-status__t > span");
    !Y || !ue || (Y.textContent = w ? "Connected to Xtrata Music" : h ? "No player connected" : "Your player is not connected", ue.textContent = w ? "Every play goes to the artist, and your likes are saved." : h ? "Connect a player to play songs and pay the artists you listen to." : l.step === "locked" ? "Unlock it below to carry on listening." : "See below for what it needs.");
  }
  function X(l) {
    if (l.step === "loading") return;
    const f = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0, w = l.step === "ready" && l.payingOn && f > 0 && !l.giftStop, h = l.step === "fund" && l.depositPending, Y = l.step === "elsewhere" && !t, ue = w || h || Y ? "" : dc[l.step] ?? "", Ie = w ? "on" : Y ? "free" : ue ? "off" : "";
    Ie ? document.documentElement.dataset.ppp = Ie : delete document.documentElement.dataset.ppp, Eo && (Eo.hidden = !Ie || Ie === "free", Eo.querySelector(".onair-sub").textContent = w ? `${f.toLocaleString()} plays left` : "Plays off"), ir && (ir.hidden = Ie !== "off" && Ie !== "free", ir.classList.toggle("is-free", Ie === "free"), Ie === "free" ? (ir.querySelector(".nudge-t").textContent = "You’re on the free player", ir.querySelector(".nudge-s").textContent = "This one doesn’t pay anyone. To join the new music economy, where every play pays the artist on-chain, get yourself an album player.", ir.querySelector("button").textContent = "Get a player") : Ie === "off" && (ir.querySelector(".nudge-t").textContent = ue, ir.querySelector(".nudge-s").textContent = ee(l) && l.step === "intro" ? QN : "Until then you hear the first 30 seconds of each song.", ir.querySelector("button").textContent = ys[l.step] ?? "Start"));
  }
  let ve = "";
  function he(l) {
    var ue;
    let f = e.querySelector(".ppp-move");
    if (!f) {
      const Ie = e.querySelector(".ppp-wallets");
      if (!Ie) return;
      f = document.createElement("details"), f.className = "ppp-fold ppp-move", f.append(j("summary", "⇄ Move to another player"), j("div", "", "ppp-move-body")), Ie.after(f);
    }
    f.ontoggle ?? (f.ontoggle = () => mt(a.snapshot()));
    const w = l.slot === 0 && !!l.listening && ["ready", "fund", "over", "link"].includes(l.step);
    if (f.hidden = !w, !w) return;
    const h = f.querySelector(".ppp-move-body"), Y = V.body(f.open);
    h.contains(document.activeElement) && ((ue = document.activeElement) == null ? void 0 : ue.tagName) === "INPUT" || h.replaceChildren(...Y ?? []);
  }
  function De(l) {
    let f = e.querySelector(".ppp-umbrella");
    if (!f) {
      const Ie = e.querySelector(".ppp-move") ?? e.querySelector(".ppp-wallets");
      if (!Ie) return;
      f = document.createElement("details"), f.className = "ppp-fold ppp-umbrella", f.append(j("summary", "👥 Your wallets"), j("div", "", "ppp-umbrella-body")), Ie.after(f);
    }
    f.ontoggle ?? (f.ontoggle = () => mt(a.snapshot()));
    const w = l.slot === 0 && !!l.listening && ["ready", "fund", "over", "link"].includes(l.step);
    if (f.hidden = !w, !w) return;
    const h = f.querySelector(".ppp-umbrella-body"), Y = J.body(f.open), ue = document.activeElement;
    ue && h.contains(ue) && ue.tagName === "INPUT" && ue.type === "text" || h.replaceChildren(...Y ?? []);
  }
  function ze(l) {
    const f = j("div", "", "ppp-pick");
    l.funderMultiple && l.returnToKind === "funder" && f.append(j("p", "More than one address has sent funds. Returns go to the first. Choose another below if that is not right.", "ppp-warn")), l.returnToKind === "funder" && f.append(j("p", "If the funds came from an exchange, choose your own address instead: exchanges often cannot take a refund.", "ppp-mute"));
    const w = j("input");
    w.type = "text", w.placeholder = "SP… address to send returns to", w.autocomplete = "off", w.spellcheck = !1, w.setAttribute("aria-label", "Address to return funds to"), w.value = ve, w.oninput = () => {
      ve = w.value;
    };
    const h = qe(l.returnToKind === "chosen" ? "Change address" : "Use this address", () => {
      a.setReturnAddress(w.value), ve = "";
    }, "tiny");
    return f.append(w, " ", h), l.returnToKind === "chosen" && f.append(" ", qe("Back to the funder", () => a.clearReturnAddress(), "tiny")), f;
  }
  const vt = "Your plays and likes are listed under this listening address. To keep them under a wallet of your own, get Xverse or Leather (both free), connect it here, and link this listening wallet to it.";
  function bt() {
    const l = j("p", vt + " ", "ppp-mute");
    return l.append(zt("Xverse", "https://www.xverse.app/download"), " · ", zt("Leather", "https://leather.io/install-extension")), l;
  }
  let An = "";
  const wn = (l) => {
    const f = document.documentElement, w = l.solo && !l.main ? l.listening ? xt(l.listening) : "new" : "", h = Qy() ? "1" : "", Y = l.standIn && !l.mainConnected ? Pt(l.standIn) : "";
    `${w}|${h}|${Y}` !== An && (An = `${w}|${h}|${Y}`, w ? f.dataset.pppSolo = w : delete f.dataset.pppSolo, Y ? f.dataset.pppAs = Y : delete f.dataset.pppAs, h ? f.dataset.pppWalletInstalled = h : delete f.dataset.pppWalletInstalled, window.dispatchEvent(new Event("xtrata:ppp-header")));
  };
  for (const l of [1500, 4e3, 9e3]) setTimeout(() => mt(a.snapshot()), l);
  function Ir(l, f = "") {
    const w = j("div", "", "ppp-topup"), h = ws(l);
    w.append(j("span", "Add plays from My player: ", "ppp-mute"));
    for (const Y of nu) {
      const ue = qe(`+${Y.toLocaleString()}`, () => void a.topUpAlbum(Y), f);
      ue.disabled = h === void 0 || h < Y || l.depositPending || !!l.busy, w.append(ue);
    }
    return h !== void 0 && h < nu[0] && w.append(j("p", "My player needs plays first (switch to My player above).", "ppp-mute")), w;
  }
  const ws = (l) => {
    var h;
    const f = (h = l.likeFunds) == null ? void 0 : h.balance;
    if (f === void 0 || !l.playCost) return;
    const w = f - Ln - 6000n;
    return w > 0n ? Number(w / l.playCost) : 0;
  };
  function bs(l) {
    const f = l.likeFunds;
    if (!f || !f.album || !f.low && !f.pending) return [];
    if (f.low || (ds = !1), f.low && !ds) return [];
    const w = j("div", "", "ppp-pick ppp-lowbox");
    if (!f.low) {
      if (!f.txid) return [];
      const Y = j("p", "Top-up for liking songs is on its way. ", "ppp-warn");
      return f.txid && Y.append(zt("View", _r(f.txid))), w.append(Y), [w];
    }
    w.append(j("p", "♥ Liking songs needs a little STX", "ppp-warn ppp-lowtitle")), w.append(j("p", "Your album keeps playing as normal. Likes are signed by your main listener wallet, which is empty right now. 0.1 STX there is hundreds of likes, for all your albums.")), w.append(j("p", f.address, "ppp-addr-full"));
    const h = j("div", "", "ppp-open-row");
    if (h.append(zr("copy-likes-address", "Copy address", () => f.address, "primary", () => mt(a.snapshot()))), f.main && !l.solo) {
      const Y = rs - (f.balance ?? 0n);
      Y > 0n && h.append(ps(l, `Pay ${eo(Y)} STX from my wallet`, () => void a.topUpLikes(), "primary"));
    }
    return w.append(h), w.append(j("p", "Send STX to that address from any Stacks wallet or an exchange. Likes carry on by themselves once it arrives.", "ppp-mute")), [w];
  }
  const ki = (l) => {
    const f = j("div", "", "ppp-wait");
    f.dataset.since = String(l.since), f.dataset.grace = String(l.graceMs), f.setAttribute("role", "progressbar"), f.setAttribute("aria-label", "Your plays are arriving");
    const w = j("p", "", "ppp-wait-t"), h = j("div", "", "ppp-wait-track");
    return h.append(j("div", "", "ppp-wait-fill")), f.append(w, h), nl(f), f;
  };
  function nl(l) {
    const f = Number(l.dataset.since), w = Number(l.dataset.grace) || 6e4, h = Math.max(0, Date.now() - f), Y = l.querySelector(".ppp-wait-fill"), ue = l.querySelector(".ppp-wait-t");
    if (h < w) {
      const Ie = Math.ceil((w - h) / 1e3);
      Y.style.width = Math.max(4, Math.min(95, h / w * 100)).toFixed(0) + "%", ue.textContent = `Loading your plays · ${Ie}s`, l.classList.remove("is-long"), l.setAttribute("aria-valuenow", String(Math.round(h / w * 100)));
    } else
      Y.style.width = "", ue.textContent = "Your plays are taking longer than usual to arrive. Still watching for them: keep this page open and it starts by itself.", l.classList.add("is-long"), l.removeAttribute("aria-valuenow");
  }
  let Jp = 0;
  setInterval(() => {
    const l = document.querySelectorAll(".ppp-wait");
    if (!l.length) {
      Jp = 0;
      return;
    }
    l.forEach(nl), ++Jp % 10 === 0 && mt(a.snapshot());
  }, 1e3);
  let ud = null;
  function sS(l) {
    if (l.step === "loading" && ud !== null) return;
    const w = ["intro", "locked", "link", "connect", "wrong-wallet", "unsupported"].includes(l.step) || !!l.busy || l.armed || !!y.pendingCode() && !["ready", "fund", "over"].includes(l.step);
    w !== ud && (ud = w, w ? document.documentElement.dataset.pppFirst = "1" : delete document.documentElement.dataset.pppFirst);
  }
  function mt(l) {
    var p0, g0, y0, m0, w0, b0, S0, x0, v0, k0, A0, E0, $0, I0, L0, C0, T0;
    if (L.sync(), ae && ["ready", "fund", "over"].includes(l.step) && !l.busy) {
      const ge = ae;
      ae = null, l.root === ge.root && l.slot !== ge.slot && a.openAlbum(ge.slot);
    }
    const f = y.inProgress(l), w = cc(l), h = f && l.step === "fund" ? { ...l, depositPending: !0 } : w !== null ? { ...l, depositPending: !0, arrival: { since: w, graceMs: Cu } } : l, Y = h.error === Tu;
    if (Ve(), Xt(l), Ae(l), Tt = qt(l), wo(l, h), sS(h), wn(h), !f && y.inProgress(l)) return;
    if (Ko(h), M == null || M.render(Mm(h)), rn(), X(h), m(h), G(h), t && n && (n.hidden = !["off", "elsewhere", "loading"].includes(h.step), n.textContent = h.step === "loading" || !h.gate ? ie.on ? e7 : "Checking your listening wallet…" : ie.on ? "Xtrata Music is unavailable here. Reload to check again." : "Paid radio is unavailable. Reload to check again."), e.hidden = h.step === "off", e.hidden) {
      lt(h, !1);
      return;
    }
    const [ue, Ie] = Hr(h), He = s(".ppp-state");
    He.textContent = ue, He.className = "ppp-state" + (Ie ? " ppp-state--" + Ie : ""), He.hidden = !ue;
    const ht = !!h.busy || h.armed, Jt = !["elsewhere", "connect", "wrong-wallet", "not-invited", "unsupported", "off"].includes(h.step) && (ht || !["intro", "loading"].includes(h.step));
    o.hidden = !Jt, o.classList.toggle("ppp-frame--rest", !ht && !or);
    const Nt = s(".ppp-frame-label");
    Nt.hidden = !0;
    const nt = BC(h) ?? da;
    da = nt;
    const Yt = "xtrata.radio.ppp.heard.v1", Ye = (() => {
      try {
        return localStorage.getItem(Yt) === "1";
      } catch {
        return !1;
      }
    })();
    if (!Ye && h.entries.some((ge) => ge.kind === "play"))
      try {
        localStorage.setItem(Yt, "1");
      } catch {
      }
    const Ft = Ye || h.slot > 0 && ((((p0 = h.likeFunds) == null ? void 0 : p0.balance) ?? 0n) > 0n || H.count() > 1), ct = ee(h), Bn = !ct && _C({ ...h, heard: Ft }, nt);
    s(".ppp-badge").hidden = !Bn;
    const tt = s(".ppp-steps"), Ot = s(".ppp-stage");
    tt.hidden = Ot.hidden = !Bn, nt && Bn && (tt.replaceChildren(...Ah(h.solo).map((ge, Oe) => {
      const pt = j("li", "", Oe < nt.at ? "done" : Oe === nt.at ? nt.blocked ? "now blocked" : "now" : "");
      return pt.append(j("span", Oe < nt.at ? "✓" : String(Oe + 1), "n"), ge), Oe === nt.at && pt.setAttribute("aria-current", "step"), pt;
    })), Ot.textContent = nt.caption, Ot.className = "ppp-stage " + (nt.at >= Ah(h.solo).length ? "ppp-ok" : nt.blocked ? "ppp-bad" : "ppp-cyan"));
    const Mn = s(".ppp-facts"), Vn = [];
    h.main && ((g0 = h.gate) != null && g0.here) && !h.solo && Vn.push(...$r("Your wallet", Pt(h.main), "ppp-addr-short"));
    const xs = () => {
      if (!h.listening) return;
      const ge = zr("copy-listening", "Copy", () => h.listening || "", "tiny", () => mt(a.snapshot()));
      Vn.push(...$r(h.slot > 0 ? "Album wallet" : h.linked ? "My player (technical)" : "My player wallet", xt(h.listening), "ppp-addr-short", ge));
    };
    if (h.linked || xs(), h.listening && h.step !== "intro")
      if (h.linked)
        Vn.push(...$r("Credited to", `${Pt(h.linked)} · plays, likes and returns`, h.linked === h.main || h.solo ? "ppp-ok" : "ppp-warn")), xs();
      else if (h.solo) {
        h.creditedTo && Vn.push(...$r("Credited to", `${Pt(h.creditedTo)} · plays and likes`, "ppp-ok"));
        const ge = h.gift ? "to whoever it came from: the unused gift to the sender, your own top-ups to you" : h.returnTo ? `${Pt(h.returnTo)} · ${h.returnToKind === "chosen" ? "chosen by you" : "sent the first funds"}` : h.funderState === "failed" ? "could not check who funded it right now" : "set when it is funded";
        Vn.push(...$r("Returns go to", h.gift ? ge : h.returnTo && !Kr(h.returnTo) ? ge.replace(xt(h.returnTo), h.returnTo) : ge, h.returnTo && !h.gift ? "ppp-addr-full" : "ppp-mute"));
      } else Vn.push(...$r("Linked to", "not linked yet", "ppp-warn"));
    if (h.linkedListening.length && ((y0 = h.gate) != null && y0.here)) {
      const ge = h.linkedListening.map((Oe) => xt(Oe) + (Oe === h.listening ? " (this one)" : "")).join(", ");
      Vn.push(...$r(h.linkedListening.length === 1 ? "Listening wallet linked to you" : "Listening wallets linked to you", ge, "ppp-addr-short"));
    }
    if (h.balance !== void 0 && ["fund", "ready", "over"].includes(h.step)) {
      const ge = h.step === "fund" && h.depositPending ? "ppp-mute" : h.balanceState === "ok" ? "ppp-ok" : h.balanceState === "low" ? "ppp-warn" : "ppp-bad";
      Vn.push(...$r("Balance", `${eo(h.balance)} STX · about ${h.playsLeft.toLocaleString()} plays`, ge));
    }
    const so = h.entries.find((ge) => ge.kind === "play");
    so && mr(), so && Vn.push(...$r("Last paid song", `${Wr(so)} → ${Pt(so.recipient)}`, Pr[so.status] || "")), Mn.replaceChildren(...Vn), Mn.hidden = !Vn.length;
    const Xe = [], Zt = [], on = [], ar = [], vs = Xn(BigInt(((m0 = h.gate) == null ? void 0 : m0.limits.playFee) ?? "300")), c0 = `After 30 seconds of audible listening (half the length for songs under a minute), an eligible play sends ${eo($u)} STX to the song holder, plus a ${eo(vs - $u)} STX network fee.`, l0 = !!h.busy;
    switch (h.step) {
      case "elsewhere": {
        if (Xe.push(j("p", "Pay artists as you listen.")), (w0 = h.gate) != null && w0.radioUrl) {
          const Oe = j("p");
          Oe.append(zt("Open the pay-per-play radio →", h.gate.radioUrl)), Xe.push(Oe);
        }
        Zt.push(j("p", "Pay-per-play has its own address, where nothing else on Xtrata can reach your listening wallet."));
        break;
      }
      case "connect":
        if (h.linked) {
          const Oe = [h.linked, ...h.others];
          Xe.push(j("p", Oe.length > 1 ? `This device has listening wallets for ${bi(Oe)}.` : `This device has a listening wallet for ${Pt(h.linked)}.`)), Zt.push(j("p", "Open it with your passkey, or connect a different Stacks wallet to set up a separate player.")), Oe.slice(0, 3).forEach((pt, dn) => on.push(qe(`Open ${Pt(pt)}`, () => mn(pt), dn === 0 ? "primary" : "")));
        } else
          Xe.push(j("p", "Connect your wallet to pay artists as you listen.")), Zt.push(j("p", "Every payment is recorded on-chain."));
        break;
      case "wrong-wallet":
        Xe.push(j("p", `This device's listening wallet belongs to ${Pt(h.linked)}. Connect that wallet to pay artists or like songs.`, "ppp-warn")), Zt.push(j("p", `You are connected as ${Pt(h.main)}. Switch to the linked wallet to continue listening.`)), Zt.push(j("p", "The listening wallet box is updating. Once it has, each wallet address gets its own listening wallet on this device.", "ppp-mute")), on.push(qe("Switch wallet", ko, "primary"));
        break;
      case "not-invited":
        Xe.push(j("p", "Paid radio access is unavailable for this wallet.", "ppp-mute"));
        break;
      case "unsupported":
        Xe.push(j("p", "Needs a passkey this browser cannot make. Try Chrome or Safari.", "ppp-warn"));
        break;
      case "intro":
        Xe.push(j("p", "Every play counts for the song’s owner, on-chain.")), Zt.push(j("p", c0)), Zt.push(j("p", "Once your wallet is funded and music support is on, eligible plays pay automatically.", "ppp-ok")), Zt.push(j("p", h.solo ? "You get a small listening wallet made from a passkey on this device: no app or Stacks wallet needed, and no key stored anywhere. Keep no more than 1 STX in it. Anything left can be sent back to whoever funded it." : "You get a small listening wallet made from a passkey on this device: nothing to install, and no key stored anywhere. Keep no more than 1 STX in it. You can return everything to your main wallet at any time.", "ppp-warn")), !h.solo && h.main && h.others.length ? (Xe.push(j("p", `This device already has a listening wallet for ${bi(h.others)}. If you meant to use that one, switch to that wallet.`, "ppp-warn")), Zt.push(j("p", `Otherwise, set up a new listening wallet for ${Pt(h.main)} below. Each address keeps its own plays, likes and funds, like a playlist per profile.`))) : !h.solo && h.main && Zt.push(j("p", `This is the listening wallet for ${Pt(h.main)}. Each wallet address you connect gets its own on this device, so plays and likes stay separate, like a playlist per profile.`, "ppp-mute")), h.solo && Zt.push(j("p", "Already have a Stacks wallet? Connect it first (the Connect button at the bottom of this page) so your plays and likes count for it. No wallet? Carry on: you do not need one.", "ppp-mute"));
        const ge = y.liveGift();
        on.push(qe(ge ? "Claim my gift · no wallet needed" : h.solo ? "Start listening · no wallet needed" : h.others.length && h.main ? `Set up for ${Pt(h.main)}` : "Start listening", () => void a.create(b.claiming() ? { another: !0 } : void 0), "primary")), !ge && !h.solo && h.main && h.others.length && on.push(qe("Switch wallet", ko)), !ge && h.solo && on.push(qe("I have a Stacks wallet", ko)), on.push(qe("I already have a listening wallet", () => void a.unlock(!0))), ge && on.push(qe("Not now", () => y.setAside(), "quiet"));
        break;
      case "locked":
        h.armed || (Xe.push(j("p", "Locked.", "ppp-mute")), on.push(qe("Unlock", () => void a.unlock(), "primary"))), h.standIn ? ar.push(qe("Use a different listening wallet", () => void vi().then((Oe) => {
          Oe === "stacks" && ko();
        }), "quiet")) : ar.push(qe("Use a different listening wallet", () => void a.unlock(!0), "quiet"));
        break;
      case "link":
        Xe.push(j("p", `Link to ${Pt(h.main)} · free`)), Zt.push(j("p", "Linking is a signature, not a transaction: no fee and no spending permission. Afterwards, funds can only be returned to this main wallet, and your likes and paid plays count for it.")), Zt.push(j("p", "The listening wallet will show the full address. Check it is yours before confirming.", "ppp-warn")), on.push(qe(h.serverLinked ? "Confirm my wallet" : "Link to my wallet", () => void a.link(), "primary"));
        break;
      case "loading":
        Xe.push(j("p", "Checking the listening wallet balance…", "ppp-mute"));
        break;
      case "fund": {
        if (h.depositPending ? h.arrival && Xe.push(ki(h.arrival)) : bo(h) ? Xe.push(j("p", "Your plays have not arrived yet. Keep this page open: they start by themselves when they land. If nothing happens in a few minutes, open your album link again.", "ppp-bad")) : (b0 = h.gift) != null && b0.player ? Xe.push(j("p", "Out of plays · add more to keep listening", "ppp-bad")) : h.entries.length ? Xe.push(j("p", "No plays left · add plays to keep counting", "ppp-bad")) : Xe.push(j("p", `Add plays · 1 STX ≈ ${Math.floor(Number(1000000n / vs)).toLocaleString()} plays`)), h.entries.length && Zt.push(j("p", "Playback is paused until your top-up confirms.")), h.payingOn && !h.entries.length && Zt.push(j("p", "Paying is switched on. Once funds arrive it starts with the next song you listen to for 30 seconds.", "ppp-ok")), f ? Zt.push(j("p", "Your gift is on its way, so there is nothing to add. STX is only needed once these plays are used up.", "ppp-mute")) : h.depositPending ? Zt.push(j("p", "Nothing to add: your plays are on their way. Add STX only once they are used up.", "ppp-mute")) : h.solo ? (Zt.push(j("p", "Ask a friend, or send from an exchange or any Stacks wallet, to this address. About 1 STX is plenty. Whatever is left can be returned to whoever sent it.")), Zt.push(j("p", h.listening || "", "ppp-addr-full")), h.listening && !h.depositPending && on.push(zr("copy-address", "Copy my address", () => h.listening || "", "primary", () => mt(a.snapshot())))) : Zt.push(j("p", "Or send STX from an exchange to the listening wallet address (Copy above).", "ppp-mute")), h.depositPending && h.depositTxid) {
          const Oe = j("p", "Funds on their way · paying starts by itself when they land. ", "ppp-warn");
          Oe.append(zt("View", _r(h.depositTxid))), Xe.push(Oe);
        } else h.allowance > 0n && !h.solo && !h.depositPending && on.push(ps(h, `Deposit ${eo(h.allowance)} STX from my wallet`, () => void a.deposit(), "primary"));
        break;
      }
      case "over":
        h.phrase ? (Xe.push(j("p", "Over 1 STX · back up your player to keep playing", "ppp-bad")), Xe.push(j("p", "Write down your 24 backup words and this player can hold more than 1 STX from then on. Or return the extra instead.", "ppp-mute")), on.push(qe("Back up my player · 24 words", () => void a.backup(), "primary"))) : (Xe.push(j("p", "Over 1 STX · return the excess to keep paying", "ppp-bad")), Xe.push(j("p", "This player was made before backup words existed, so it cannot hold more than 1 STX: a lost passkey would be lost money. Return the extra to your wallet.", "ppp-mute"))), h.solo && !h.returnTo && (Xe.push(j("p", h.funderState === "failed" ? "Could not check who funded this wallet. Enter an address to send the excess to." : "Enter an address to send the excess to.")), Xe.push(ze(h))), (!h.solo || h.returnTo) && on.push(qe("Return excess", () => void a.returnFunds("excess"), h.phrase ? "" : "primary"), qe("Return all", () => void a.returnFunds("all")));
        break;
      case "ready":
        if (h.payingOn && h.session && h.session.playsLeft > 0 && ((S0 = h.giftStop) == null ? void 0 : S0.reason) !== "off") {
          const Oe = Math.min(h.session.playsLeft, h.playsLeft);
          Xe.push(j("p", `${Oe.toLocaleString()} plays left`, "ppp-ok")), Zt.push(j("p", c0 + " The heart likes or unlikes from this wallet for 0.0003 STX.")), on.push(qe("Switch off", () => void a.switchOff()));
        } else
          Xe.push(j("p", "Switch on music support to listen.", "ppp-mute")), on.push(qe("Switch plays on", () => void a.switchOn(), "primary"));
        h.queued && Xe.push(j("p", h.queued === 1 ? "1 song waiting to be paid · sends as soon as the last transaction confirms" : `${h.queued} songs waiting to be paid · sent one at a time as each transaction confirms`, "ppp-warn")), h.balanceState === "low" && Xe.push(j("p", "Running low on plays", "ppp-warn")), h.aboveTarget && Xe.push(j("p", "More than 1 STX here · backed up ✓ This player pays from this page as you listen, so keep larger amounts in your main wallet.", "ppp-mute")), h.depositPending ? Xe.push(j("p", "Plays on their way…", "ppp-warn")) : h.allowance > 0n && h.balanceState !== "ok" && !h.solo && on.push(ps(h, `Top up ${eo(h.allowance)} STX`, () => void a.deposit()));
        break;
    }
    if (h.solo && h.listening && !h.depositPending) {
      const ge = h.step === "fund", Oe = h.step === "ready" && (h.balanceState === "low" || !!h.gift && h.giftPlays <= 20);
      ge ? on.unshift(qe("Add plays", () => Wt(), "primary")) : Oe ? on.push(qe("Add plays", () => Wt(), "primary")) : h.step === "ready" && ar.push(qe("Add plays", () => Wt(), "quiet"));
    }
    if (h.solo && h.walletCannotSolo && Zt.push(j("p", "The listening wallet box is still updating. Paid plays work; returning to another address and likes start working once it has.", "ppp-warn")), h.solo && ["fund", "ready"].includes(h.step) && ((h.balance ?? 0n) > 0n && h.slot === 0 && Zt.push(ze(h)), Zt.push(bt()), h.slot === 0 && h.step === "ready" && h.entries.some((ge) => ge.kind === "play" && ge.status === "confirmed"))) {
      const ge = j("p", "New to Stacks? ", "ppp-mute");
      ge.append(zt("Get Xverse or Leather", "https://www.xverse.app/download"), " (free) to keep your plays and likes under a wallet of your own."), Xe.push(ge);
    }
    if (h.walletOutdated && Zt.push(j("p", "The listening wallet box is an older version, so likes go through your main wallet for now. Paid plays work as normal.", "ppp-warn")), h.stuck && (Xe.push(j("p", h.stuck === 1 ? "1 payment has not appeared on-chain after 30 minutes." : `${h.stuck} payments have not appeared on-chain after 30 minutes.`, "ppp-warn")), on.push(qe("Clear stuck payments", () => void a.clearStuck()))), ["ready", "fund"].includes(h.step) && (h.returnTo || h.gift) && (h.balance ?? 0n) > 0n && ar.push(qe(h.linked ? "Return all to my wallet" : h.gift ? "Return what is left…" : `Return all to ${Pt(h.returnTo)}`, () => void a.returnFunds("all"), "quiet")), h.slot > 0 && ((x0 = h.gift) != null && x0.player) && ["ready", "fund"].includes(h.step) && h.giftPlays > 20 && ar.push(Ir(h, "quiet")), h.phrase && ["ready", "fund", "over"].includes(h.step) && ar.push(qe(h.backedUp ? "Show my 24 backup words again" : "Back up my player · 24 words", () => void a.backup(), "quiet")), ["ready", "fund", "link", "over"].includes(h.step) && ar.push(qe("Lock", () => void a.lock(), "quiet")), Jt && !ht && ar.push(qe(or ? "Hide listening wallet box" : "Show listening wallet box", () => {
      or = !or, mt(a.snapshot());
    }, "quiet")), [...on, ...ar].forEach((ge) => ge.disabled = l0), l0 && (on.length = 0), !ct && h.balance !== void 0 && ["fund", "ready", "over"].includes(h.step) && !(h.step === "fund" && h.depositPending && h.balance === 0n) && !((v0 = h.gift) != null && v0.player)) {
      const ge = h.balanceState === "ok" ? "ppp-ok" : h.balanceState === "low" ? "ppp-warn" : "ppp-bad", Oe = Xe.at(0);
      h.step === "ready" && Oe ? Oe.append(j("span", ` · ${mi(h.balance)} STX`, ge)) : Xe.push(j("p", `Balance ${mi(h.balance)} STX`, ge));
    }
    if (ct) {
      for (const pt of [...on, ...ar]) {
        const dn = KN[pt.textContent ?? ""];
        dn && (pt.textContent = dn);
      }
      for (let pt = Xe.length - 1; pt >= 0; pt--) Dm(Xe[pt].textContent) && Zt.unshift(...Xe.splice(pt, 1));
      for (let pt = on.length - 1; pt >= 0; pt--) Dm(on[pt].textContent) && ar.unshift(...on.splice(pt, 1));
      const ge = h.entries.some((pt) => pt.kind === "play"), Oe = ZN(h.step, { played: ge, arriving: h.depositPending });
      Oe.length && Xe.length && Oe.shift(), Xe.push(...Oe.map((pt) => j("p", pt, "ppp-mute")));
    }
    if ((k0 = h.gift) != null && k0.player && ["fund", "ready", "over", "locked", "link", "loading"].includes(h.step)) {
      const ge = j("p", "", "ppp-gift");
      ge.append(`💿 Album · ${h.gift.player.title}`), h.gift.player.subtitle && ge.append(" · ", h.gift.player.subtitle);
      const Oe = ["ready", "fund", "over"].includes(h.step) && h.balance !== void 0 ? h.giftPlays === 0 && h.depositPending ? j("span", " · plays on their way", "ppp-warn") : j("span", h.giftPlays === 0 ? " · no plays left" : ` · ${h.giftPlays.toLocaleString()} ${h.giftPlays === 1 ? "play" : "plays"} left`, h.giftPlays === 0 ? "ppp-bad" : h.giftPlays <= 20 ? "ppp-warn" : "ppp-ok") : null;
      Oe && ge.append(Oe);
      const pt = (A0 = Xe.at(0)) == null ? void 0 : A0.querySelector(":scope > span.ppp-ok, :scope > span.ppp-warn, :scope > span.ppp-bad");
      if (h.step === "ready" && pt && /STX/.test(pt.textContent ?? "") && pt.remove(), Xe.unshift(ge), h.giftPlays <= 20 && ["ready", "fund"].includes(h.step) && !h.depositPending)
        if (h.slot > 0)
          Xe.splice(1, 0, j("p", h.giftPlays === 0 ? "This album is out of plays." : "Running low on plays for this album.", "ppp-mute"), Ir(h, "primary"));
        else {
          const dn = j("p", h.giftPlays === 0 ? "Your gift plays are all used. " : "Running low. ", "ppp-mute");
          dn.append("To keep going, send STX to your listening address (shown below) from any Stacks wallet or an exchange. "), dn.append(zt("Xverse", "https://www.xverse.app/download"), " and ", zt("Leather", "https://leather.io/install-extension"), " are free and make it one tap."), Xe.splice(1, 0, dn);
        }
    }
    if (h.gift && !h.linked && ["fund", "ready", "over"].includes(h.step) && h.returnPlan.state === "ready") {
      const ge = h.returnPlan, Oe = j("div", "", "ppp-pick");
      Oe.append(j("p", ge.steps.length > 1 ? "This goes back in parts, each to whoever it came from:" : "This goes back to whoever it came from:", "ppp-cyan"));
      const pt = j("ul", "", "ppp-gift-list");
      ge.steps.forEach((dn, pc) => {
        const $s = dn.kind === "gift" ? "the unused gift" : dn.kind === "deposit" ? "what was added to it" : "the rest", Lr = j("li");
        Lr.append(j("span", `${pc + 1}. ${eo(BigInt(dn.send))} STX · ${$s}`, "t"), j("span", dn.to ? ` → ${Pt(dn.to)}` : " → choose an address below", dn.to ? "ppp-mute" : "ppp-warn")), pt.append(Lr);
      }), Oe.append(pt), ge.kept && Oe.append(j("p", "A very small part is not worth its network fee, so it stays in the wallet or travels with the last part.", "ppp-mute")), ge.steps.some((dn) => !dn.to) && Oe.append(ze(h)), Oe.append(qe(ge.steps.length > 1 ? `Confirm part 1 of ${ge.steps.length}` : "Confirm and return", () => void a.returnFunds("all"), "primary")), Xe.push(Oe);
    }
    const ks = iS(h), Jo = q ? ks : null, ha = Rt(h, !!Jo), hS = ha === "gift" || ha === "arriving" || ha === "new", hd = Jo ? null : b.lines(l), pd = hd && !b.claiming() ? hd : [...hd ?? [], ...y.banner(l, { bare: !!Jo || ha === "gift" || ha === "arriving" })], ol = Go && (y.pendingCode() || ["intro", "locked", "unsupported"].includes(h.step)) ? uc(Go, y.pendingCode()) : [];
    Jo || (Xe.unshift(...pd), Xe.push(...bs(h)), Xe.unshift(...ol)), h.solo && h.creditedTo && h.listening && !["intro", "off", "elsewhere", "loading"].includes(h.step) && Xe.unshift(j("p", `This is ${Pt(h.creditedTo)}'s listening wallet. Plays and likes count for ${Pt(h.creditedTo)}. Connect its Stacks wallet (the button at the bottom of this page) to see its likes here too.`, "ppp-ok")), s(".ppp-key").replaceChildren(...Xe);
    const gd = document.querySelector(".ppp-switch");
    if (gd) {
      const ge = H.latest(), Oe = h.slot > 0, pt = ["fund", "ready", "over"].includes(h.step) && (Oe || !!ge);
      if (gd.hidden = !pt, pt) {
        const dn = (Lr, il, al, Sd) => {
          const ma = qe("", Sd, "ppp-tab");
          return ma.setAttribute("aria-pressed", String(al)), ma.append(j("span", Lr, "tt"), j("span", il === void 0 ? "…" : `${kn(il).toLocaleString()} plays`, "ts")), ma.disabled = !!h.busy, ma;
        }, pc = Oe ? (($0 = (E0 = h.gift) == null ? void 0 : E0.player) == null ? void 0 : $0.title) ?? "Album" : ge.title, $s = qe("View all albums" + (H.count() > 1 ? ` (${H.count()})` : ""), () => {
          if (rl()) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-browse", { detail: { tab: "albums" } }));
            return;
          }
          const Lr = document.querySelector(".ppp-shelf");
          Lr && (Lr.hidden = !1, Lr.open = !Lr.open, $s.setAttribute("aria-expanded", String(Lr.open)), Lr.open && requestAnimationFrame(() => Lr.scrollIntoView({ block: "nearest", behavior: "smooth" })));
        }, "ppp-all-albums");
        $s.setAttribute("aria-expanded", String(!!((I0 = document.querySelector(".ppp-shelf")) != null && I0.open))), gd.replaceChildren(
          dn("🎧 My player", Oe ? (L0 = h.likeFunds) == null ? void 0 : L0.balance : h.balance, !Oe, () => {
            Oe && a.openAlbum(0);
          }),
          dn("💿 " + pc, Oe ? h.balance : void 0, Oe, () => {
            !Oe && ge && a.openAlbum(ge.slot);
          }),
          $s
        );
      }
    }
    const As = H.render(h), pa = document.querySelector(".ppp-shelf"), ga = rl() ? document.getElementById("shelfBox") : null;
    if (ga)
      H.count() > 6 ? ga.dataset.many = "1" : delete ga.dataset.many, As ? ga.firstChild !== As && ga.replaceChildren(As) : ga.replaceChildren(), pa && (pa.hidden = !0), R(!!As);
    else if (pa) {
      pa.hidden = !As;
      const ge = pa.querySelector("summary");
      ge && (ge.textContent = H.count() > 0 ? `♪ My albums (${H.count()})` : "♪ My albums");
      const Oe = pa.querySelector(".ppp-shelf-body");
      As && Oe && !Oe.contains(As) && Oe.replaceChildren(As);
    }
    const hc = y.renderFold(l);
    if (s(".ppp-gifts").hidden = !hc, hc && !s(".ppp-gift-body").contains(hc) && s(".ppp-gift-body").replaceChildren(hc), hc && wi) {
      wi = !1;
      const ge = s(".ppp-gifts");
      ge.open = !0, requestAnimationFrame(() => ge.scrollIntoView({ block: "center", behavior: "smooth" }));
    }
    const Es = document.querySelector("#ppp .ppp-featured"), sl = rl() ? document.getElementById("rackBox") : null, Ai = h.step === "ready" ? fe.render() : null;
    sl ? (Ai ? sl.firstChild !== Ai && sl.replaceChildren(Ai) : sl.replaceChildren(), Es && (Es.hidden = !0, Es.firstChild && Es.replaceChildren())) : Es && (Es.hidden = !Ai, Ai && Es.firstChild !== Ai && Es.replaceChildren(Ai));
    const yd = document.querySelector("#ppp .ppp-release-in-slot");
    if (yd) {
      const ge = ["off", "elsewhere", "unsupported"].includes(h.step) ? [] : L.banner();
      yd.hidden = !ge.length, yd.replaceChildren(...ge);
    }
    const ya = document.querySelector("#ppp .ppp-release");
    if (ya) {
      const ge = ["off", "elsewhere", "unsupported"].includes(h.step) ? null : L.fold();
      if (ya.hidden = !ge, ge) {
        const Oe = document.activeElement instanceof HTMLElement && ya.contains(document.activeElement) ? document.activeElement : null, pt = ((C0 = ya.querySelector(".ppp-release-songs")) == null ? void 0 : C0.scrollTop) ?? 0;
        (T0 = ya.querySelector(".ppp-release-body")) == null || T0.replaceChildren(...ge);
        const dn = ya.querySelector(".ppp-release-songs");
        dn && pt && (dn.scrollTop = pt), Oe && Oe.isConnected && document.activeElement !== Oe && Oe.focus({ preventScroll: !0 });
      }
    }
    dS(h);
    const md = document.querySelector("#ppp .ppp-yours");
    if (md) {
      const ge = h.solo && !!h.listening && h.slot === 0 && ["fund", "ready"].includes(h.step);
      md.hidden = !ge;
      const Oe = md.querySelector(".ppp-yours-body");
      if (ge && Oe && Oe.getAttribute("data-for") !== h.listening) {
        Oe.setAttribute("data-for", h.listening);
        const pt = (Sd, ...ma) => {
          const N0 = j("details", "", "ppp-yours-item");
          return N0.append(j("summary", Sd), ...ma), N0;
        }, dn = j("p", "Your player is a real account on Stacks, the network built on Bitcoin that Xtrata runs on. Right now it is known by a long code. A ");
        dn.append(j("b", ".btc name"), " (for example yourname.btc) is a name you own on that network. Give your player one and your plays, likes and station show under that name everywhere on Xtrata.");
        const pc = j("p", "Names are registered at BNS One. You need a little STX and a Stacks wallet to buy one; then send the name to your player using the code below.", "ppp-mute"), $s = j("p");
        $s.append(zt("Find a name at BNS One →", "https://bns.one"));
        const Lr = j("p", "Already have a Stacks wallet with a name (Xverse or Leather)? Connect it (the button at the bottom of this page) and link this player to it. The player stays on this device and keeps its plays; everything it does is then credited to your name, like a second device on one account."), il = j("p", "Know someone who loves music? When there is a giveaway on, send them the page and they can claim a free player of their own."), al = j("p");
        al.append(zt("See the giveaway →", "https://xtrata.xyz/giveaway")), Oe.replaceChildren(
          pt("Give your player a name", dn, pc, j("p", h.listening, "ppp-addr-full"), zr("copy-yours-address", "Copy my player’s code", () => a.snapshot().listening || "", "tiny", () => mt(a.snapshot())), $s),
          pt("Link it to a wallet you already have", Lr),
          pt("Bring a friend in", il, al)
        );
      }
    }
    s(".ppp-body").replaceChildren(...Zt), s(".ppp-actions").replaceChildren(...on), s(".ppp-actions2").replaceChildren(...ar);
    const wd = h.busy || h.message || "", u0 = s(".ppp-msg"), bd = wd && Xe.some((ge) => (ge.textContent ?? "").startsWith(wd.replace(/[.✓\s]+$/, ""))) ? "" : wd, d0 = !bd && !h.error ? h.notice : Y && !bd ? h.error : "";
    u0.textContent = bd || d0, u0.classList.toggle("is-warn", !!d0), s(".ppp-err").textContent = Y ? "" : h.error;
    const pS = h.entries.filter((ge) => ge.kind === "play");
    s(".ppp-recent").hidden = !h.entries.length, s(".ppp-recent-list").replaceChildren(...pS.slice(0, 5).map((ge) => {
      const Oe = j("li"), pt = ge.status === "confirmed" ? "ok" : ge.status === "failed" ? "bad" : "warn";
      return Oe.append(j("span", "", "d " + pt), j("span", Wr(ge), "t"), j("span", la(ge.created), "ppp-mute")), ge.txid && Oe.append(zt("tx", _r(ge.txid))), Oe;
    })), uS(h), s(".ppp-wallets").hidden = !(Mn.childElementCount || ar.length), he(h), De(h), s(".ppp-more").hidden = !Zt.length;
    const f0 = s(".ppp-history");
    f0.hidden = !h.entries.length, h.entries.length && mr(), f0.replaceChildren(j("summary", `All activity (${h.entries.length})`), ...h.entries.slice(0, 20).map((ge) => {
      const Oe = j("div", "", "ppp-row"), pt = ge.kind === "play" ? [j("span", Wr(ge), "ppp-song"), j("span", ` · ${eo(BigInt(ge.amount))} STX to ${Pt(ge.recipient)}`, "ppp-mute")] : ge.kind === "like" ? [j("span", `${ge.liked ? "♥ Liked" : "Unliked"} ${Wr(ge)}`, "ppp-song"), j("span", ` · for ${h.linked ? Pt(h.linked) : "this listening wallet"}`, "ppp-mute")] : [j("span", `Returned ${eo(BigInt(ge.amount))} STX`, "ppp-song"), j("span", ` to ${Pt(ge.recipient)}`, "ppp-mute")];
      return Oe.append(
        j("span", Si[ge.status] || ge.status, "ppp-status " + (Pr[ge.status] || "")),
        ...pt,
        j("span", ` · ${new Date(ge.created).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} `, "ppp-mute")
      ), ge.txid && Oe.append(zt("tx ↗", _r(ge.txid))), Oe;
    })), F == null || F.render(Jo ? dd(h, Jo, [...ol, ...pd]) : null), lt(h, !!Jo, hS ? [...ol, ...pd] : ol, ha), lS(h, !!Jo || !!(me != null && me.showing())), fS(h, Jo), ft.isOpen() && ft.refresh(), n0();
    const h0 = (ks == null ? void 0 : ks.mode) === "open" ? null : nn(h);
    Kn == null || Kn.render((ks == null ? void 0 : ks.mode) === "open" ? dd(h, ks, []) : h0 ? { ...dd(h, { mode: "open", player: h0 }, []), plays: h.balance === void 0 ? null : h.playsLeft } : null);
  }
  function rl() {
    const l = document.documentElement;
    return l.hasAttribute("data-skin") && !l.hasAttribute("data-view") && !!document.getElementById("shelfBox");
  }
  function iS(l) {
    var h;
    if (["off", "elsewhere", "not-invited"].includes(l.step)) return null;
    if (l.slot > 0 && ((h = l.gift) != null && h.player) && ["fund", "ready", "over", "link", "loading"].includes(l.step))
      return l.root && ne({ root: l.root, slot: l.slot, player: l.gift.player }), { mode: "open", player: l.gift.player };
    const f = y.incomingAlbum();
    if (f) return { mode: "arrive", player: f.player, from: f.from, offered: f.plays };
    const w = C();
    return w && (l.step === "locked" || ae && l.step === "loading") ? { mode: "locked", player: w.player } : null;
  }
  const aS = (l, f, w, h, Y) => `/awards/${l.id}#${new URLSearchParams({ n: String(f), a: w, ...Y ? { b: Y } : {}, p: String(h), s: Rm(qy, f, w) })}`;
  function cS(l) {
    const f = l.award;
    return !f || !["ready", "fund", "over", "link"].includes(l.step) ? null : f.claimTx ? N ? "making" : null : f.state === "claimed" ? N && f.inscription !== void 0 ? "yours" : null : f.state !== "ready" || _ || l.step === "link" && Re !== "have" ? null : Re === "making" || Re === "yours" ? "ready" : Re;
  }
  function lS(l, f) {
    if (!Te) return;
    const w = l.award, h = w != null && w.cls && Ol(w.cls) ? Ui(w.cls) : null, Y = l.slot === 0 ? l.listening : l.root, ue = f || !w || !h || !Y || w.number === void 0 ? null : cS(l);
    if (!ue || !w || !h || !Y) {
      Te.render(null, f);
      return;
    }
    ue === "have" && l.linked && !se && (se = !0, a.awardRefresh());
    const Ie = typeof w.name == "string" && w.name ? w.name : null, He = [];
    l.error && He.push(j("p", l.error, "ppp-warn"));
    const ht = (Jt) => {
      Re = Jt, Jt === "name" && (N = !0), mt(a.snapshot());
    };
    Te.render({
      screen: ue,
      tier: h,
      number: w.number,
      need: w.need ?? 0,
      player: Y,
      name: w.name,
      inscription: w.inscription,
      art: ue === "yours" && w.inscription !== void 0 ? `/i/${w.inscription}` : aS(h, w.number, Y, w.need ?? 0, Ie),
      claimLink: w.claimTx ? _r(w.claimTx) : void 0,
      status: He,
      asking: !!l.busy || l.armed,
      busy: !!l.busy,
      main: l.main ? Pt(l.main) : null,
      canLink: l.step === "link",
      linked: !!l.linked,
      copyAddress: () => zr("award-player-address", "Copy my player’s address", () => Y, "tiny", () => mt(a.snapshot())),
      go: ht,
      claim: (Jt) => {
        N = !0, a.claimAward(Jt);
      },
      refresh: () => void a.awardRefresh(),
      connect: () => {
        var Jt;
        return (Jt = document.getElementById("radio-wallet-connect")) == null ? void 0 : Jt.click();
      },
      link: () => void a.link(),
      later: () => {
        _ = !0;
        try {
          localStorage.setItem(Me, String(Date.now()));
        } catch {
        }
        mt(a.snapshot());
      },
      done: () => {
        N = !1, Re = "ready", mt(a.snapshot());
      }
    }, f);
  }
  function uS(l) {
    const f = document.querySelector("#ppp .ppp-paid");
    if (!f) return;
    const w = document.documentElement, h = l.entries.filter((He) => He.kind === "play" && !["failed", "cancelled"].includes(He.status)), Y = w.hasAttribute("data-skin") && !w.hasAttribute("data-view") && h.length > 0;
    if (ua = Y, f.hidden = !Y, !Y) {
      f.replaceChildren();
      return;
    }
    mr();
    const ue = j("ol");
    for (const He of h.slice(0, fs ? So : Vo)) {
      const { title: ht, artist: Jt } = vo(He.song, He), Nt = ht || `Song #${He.song}`, nt = j("li", "", "ppp-paid__row"), Yt = j("span", "", "ppp-paid__art"), Ye = lo(String(He.song));
      if (Ye) {
        const ct = document.createElement("img");
        ct.src = Ye, ct.alt = "", ct.decoding = "async", Yt.append(ct);
      } else
        Yt.textContent = "♪", Yt.setAttribute("aria-hidden", "true");
      const Ft = j("span", "", "ppp-paid__t");
      if (Ft.append(j("b", Nt), j("span", [Jt, lc(He.created)].filter(Boolean).join(" · "))), nt.append(Yt, Ft), He.status === "confirmed" && He.txid) {
        const ct = zt("Receipt", _r(He.txid));
        ct.className = "ppp-paid__r", ct.setAttribute("aria-label", `Receipt for ${Nt}`), nt.append(ct);
      } else nt.append(j("span", He.status === "unknown" ? "Checking…" : "Paying…", "ppp-paid__r ppp-mute"));
      ue.append(nt);
    }
    const Ie = [j("h4", "Who you have paid"), ue];
    if (h.length > Vo) {
      const He = qe(fs ? "Show fewer" : `Show more (${Math.min(h.length, So) - Vo})`, () => {
        fs = !fs, mt(a.snapshot());
      }, "ppp-paid__more");
      Ie.push(He);
    }
    Ie.push(j("p", "Every play pays the artist, and anyone can check it.", "ppp-paid__note")), f.replaceChildren(...Ie);
  }
  let Zp = !1;
  function dS(l) {
    var Yt;
    const f = document.querySelector("#ppp .ppp-award");
    if (!f) return;
    const w = l.award, h = l.slot === 0 ? l.listening : l.root, Y = w != null && w.cls && Ol(w.cls) ? Ui(w.cls) : null, ue = !!w && !!Y && !!h && ["ready", "fund", "over"].includes(l.step) && !(w.state === "unavailable" && w.number === void 0);
    if (f.hidden = !ue, !ue || !w || !Y || !h) {
      f.replaceChildren();
      return;
    }
    const Ie = JSON.stringify([w, h, !!l.busy]);
    if (f.getAttribute("data-sig") === Ie) return;
    f.setAttribute("data-sig", Ie);
    const He = (Ye) => {
      const Ft = j("p", "", "ppp-award__h");
      return Ft.append(j("b", `${Y.mark} Music Hero award`), j("span", Ye)), Ft;
    }, ht = `No. ${String(w.number ?? 0).padStart(4, "0")}`, Jt = (Ye) => {
      const Ft = j("div", "", "ppp-award__art"), ct = document.createElement("iframe");
      return ct.src = Ye, ct.title = `${Y.name} record`, ct.setAttribute("sandbox", "allow-scripts"), ct.setAttribute("loading", "lazy"), Ft.append(ct), Ft;
    }, Nt = [];
    let nt = null;
    if (w.state === "claimed") {
      nt = j("details", "", "ppp-award__fold"), nt.open = Zp, nt.ontoggle = () => {
        Zp = nt.open;
      };
      const Ye = j("summary");
      if (Ye.append(He(`${Y.name} record · ${ht}`)), nt.append(Ye), w.inscription !== void 0 && Nt.push(Jt(`/i/${w.inscription}`)), Nt.push(j("p", w.holds === !1 ? "You sent this record to another wallet, so your player has gone back to plain. Whoever holds it keeps a record that still names you." : w.holds === null || w.holds === void 0 ? `Yours: Xtrata inscription #${w.inscription}.` : `Yours for good: Xtrata inscription #${w.inscription}. It gives your player its ${Y.name} colours.`, w.holds === !1 ? "ppp-mute" : "ppp-ok")), w.inscription !== void 0) {
        const Ft = j("p");
        Ft.append(zt("Open it full screen ↗", `/i/${w.inscription}`)), Nt.push(Ft);
      }
      if (w.sendTx) {
        const Ft = j("p", "Your record is on its way to its new address. About a minute. ", "ppp-cyan");
        Ft.append(zt("View", _r(w.sendTx))), Nt.push(Ft);
      } else if (w.holds === !0 && w.inscription !== void 0) {
        const Ft = j("details", "", "ppp-award__send"), ct = document.createElement("input");
        ct.type = "text", ct.placeholder = "SP… address to send it to", ct.autocomplete = "off", ct.spellcheck = !1, ct.setAttribute("aria-label", "Address to send your record to");
        const Bn = qe("Send my record…", () => void a.sendAward(ct.value), "");
        Bn.disabled = !!l.busy, Ft.append(
          j("summary", "Send this record to someone"),
          j("p", "It is yours to give or sell. Whoever holds it keeps a record that still names you, and your player goes back to plain without it. This cannot be undone.", "ppp-mute"),
          ct,
          Bn
        ), Nt.push(Ft);
      }
    } else if (w.claimTx) {
      Nt.push(He(`${Y.name} record · ${ht}`));
      const Ye = j("p", "Your record is being made: written to Xtrata with your plaque on it. About a minute. ", "ppp-cyan");
      Ye.append(zt("View", _r(w.claimTx))), Nt.push(Ye);
    } else if (w.state === "ready") {
      Nt.push(He(`${Y.name} record · ${ht}`));
      const Ye = typeof w.name == "string" && w.name ? w.name : null, Ft = new URLSearchParams({ n: String(w.number), a: h, ...Ye ? { b: Ye } : {}, p: String(w.need), s: Rm(qy, w.number, h) });
      Nt.push(Jt(`/awards/${Y.id}#${Ft}`)), Nt.push(j("p", `Your ${Y.name} record is ready. You have paid artists for ${(Yt = w.need) == null ? void 0 : Yt.toLocaleString()} plays: that makes you an Xtrata Music Hero.`));
      const ct = j("div", "", "ppp-award__row");
      Ye ? (Nt.push(j("p", `Its plaque will carry ${Ye} beside your player’s address. What is on it cannot be changed afterwards.`, "ppp-mute")), ct.append(qe("Claim my record", () => {
        N = !0, a.claimAward("auto");
      }, "primary"), qe("Use my address only", () => {
        N = !0, a.claimAward("none");
      }, "quiet"))) : w.name === null ? (Nt.push(j("p", "Its plaque will carry your player’s address. Want a .btc name on it? Link a wallet that has one (see “Make it yours” below), then check again. What is on it cannot be changed afterwards.", "ppp-mute")), ct.append(qe("Claim my record", () => {
        N = !0, a.claimAward("none");
      }, "primary"), qe("Check for a name again", () => void a.awardRefresh(), "quiet"))) : (Nt.push(j("p", "Could not check for a .btc name just now. Check again, or claim with your player’s address alone.", "ppp-warn")), ct.append(qe("Check for a name again", () => void a.awardRefresh(), "primary"), qe("Claim with my address only", () => void a.claimAward("none"), "quiet"))), ct.querySelectorAll("button").forEach((Bn) => {
        Bn.disabled = !!l.busy;
      }), Nt.push(ct, j("p", "Free to claim: your player pays only a tiny network fee.", "ppp-mute"));
    } else if (w.state === "earning" && w.have !== void 0 && w.need) {
      Nt.push(He(`${w.have.toLocaleString()} of ${w.need.toLocaleString()} paid plays`));
      const Ye = j("div", "", "ppp-award__bar"), Ft = document.createElement("i");
      Ft.style.width = `${Math.min(100, Math.round(w.have / w.need * 100))}%`, Ye.append(Ft);
      const ct = w.need - w.have;
      Nt.push(Ye, j("p", `${ct.toLocaleString()} more ${ct === 1 ? "play" : "plays"} and your ${Y.name} record is yours to claim.`, "ppp-mute"));
    } else
      Nt.push(He(`${Y.name} record · ${ht}`)), Nt.push(j("p", w.state === "paused" ? "Claiming is paused for a moment. Your record is safe: try again later." : w.state === "class-full" || w.state === "not-open" ? "Claiming is not open for this record right now." : "Can’t check your award right now. Your plays still count: this updates by itself.", "ppp-mute"));
    nt ? (nt.append(...Nt), f.replaceChildren(nt)) : f.replaceChildren(...Nt);
  }
  function fS(l, f) {
    var He;
    const w = document.querySelector(".ppp-skin");
    if (!w) return;
    if (!f && (Te != null && Te.showing()) && ((He = l.award) != null && He.cls) && Ol(l.award.cls) && (l.busy || l.armed)) {
      const ht = Ui(l.award.cls), Jt = j("span", "", "ppp-skin__t");
      Jt.append(j("b", `${ht.name} record · No. ${String(l.award.number ?? 0).padStart(4, "0")}`), j("span", "Xtrata Music Hero")), w.hidden = !1, w.replaceChildren(j("span", ht.mark, "ppp-skin__art ppp-skin__art--none"), Jt);
      return;
    }
    const h = !!f && (!!l.busy || l.armed);
    if (w.hidden = !h, !h || !f) {
      w.replaceChildren();
      return;
    }
    const Y = Ia(f.player.cover), ue = Y ? j("img", "", "ppp-skin__art") : j("span", "♪", "ppp-skin__art ppp-skin__art--none");
    Y && (ue.src = Y, ue.alt = "");
    const Ie = j("span", "", "ppp-skin__t");
    Ie.append(j("b", f.player.title), j("span", f.mode === "arrive" && f.from ? `A gift from ${f.from}` : f.player.subtitle || "Your album")), w.replaceChildren(ue, Ie);
  }
  function dd(l, f, w) {
    var ht, Jt, Nt, nt, Yt;
    const h = !!l.busy || l.armed, Y = [...w];
    l.depositPending && l.arrival && Y.push(ki(l.arrival)), l.error ? Y.push(j("p", l.error, l.error === Tu ? "ppp-warn" : "ppp-bad")) : l.message && !h ? Y.push(j("p", l.message, "ppp-cyan")) : l.notice && Y.push(j("p", l.notice, "ppp-warn")), f.mode === "open" && ds && ((ht = l.likeFunds) != null && ht.album) && l.likeFunds.low && !l.likeFunds.pending && Y.push(j("p", "Likes are paused: My player needs a few plays to sign them.", "ppp-warn"));
    let ue = "Kept on this device with Face ID or your passkey. No app or account needed.", Ie = null, He = null;
    if (f.mode === "locked")
      Ie = { label: "Continue listening", run: () => {
        ae = C(), a.unlock();
      } }, He = { label: "Use a different passkey", run: () => {
        ae = null, a.unlock(!0);
      } };
    else if (f.mode === "arrive")
      if (l.step === "intro" && ql(Ke) && Ke.album === f.player.id) {
        const Ye = window.XtrataRadio, Ft = Br(f.player)[0], ct = Ke.phase === "playing";
        Ie = { label: ct && !!((Nt = (Jt = Ye == null ? void 0 : Ye.getState) == null ? void 0 : Jt.call(Ye)) != null && Nt.playing) ? "Pause" : ct ? "Carry on" : "Play the first song", run: () => {
          var tt, Ot;
          ct ? (tt = Ye == null ? void 0 : Ye.playPause) == null || tt.call(Ye) : Ft && ((Ot = Ye == null ? void 0 : Ye.playToken) == null || Ot.call(Ye, Ft.id));
        } }, He = { label: "Make my player and hear it all", run: () => void a.create() }, ue = "The first song is free. Nothing to set up yet.";
      } else if (l.step === "intro") {
        const Ye = Ke.phase === "done" && Ke.album === f.player.id;
        Ye && !Y.length && Y.push(j("p", "That was the first song. Make your player to hear the rest: one tap with Face ID or your fingerprint.", "ppp-cyan")), Ie = { label: Ye ? "Keep listening" : "Open album", run: () => void a.create() }, He = { label: "I've used Xtrata Music here before", run: () => void a.unlock(!0) };
      } else l.step === "locked" ? (Ie = { label: "Open album", run: () => void a.unlock() }, He = { label: "Use a different passkey", run: () => void a.unlock(!0) }) : l.step === "unsupported" ? Y.push(j("p", "This browser cannot keep albums. Open the link in Safari or Chrome.", "ppp-warn")) : Y.length || Y.push(j("p", "Opening your album…", "ppp-cyan"));
    return {
      mode: f.mode,
      player: f.player,
      from: f.from,
      offered: f.offered,
      // A newcomer opening a gifted album: where they are, as three lights. Not for someone who already has a player.
      step: f.mode === "arrive" && l.step === "intro" ? 1 : void 0,
      plays: f.mode === "open" ? l.balance === void 0 ? null : l.giftPlays : void 0,
      playsComing: l.depositPending,
      status: Y,
      primary: Ie,
      secondary: He,
      hint: Ie ? ue : void 0,
      asking: h,
      busy: !!l.busy,
      myPlays: ws(l),
      topUps: nu,
      canMake: !!((Yt = (nt = l.gate) == null ? void 0 : nt.gifts) != null && Yt.admin)
    };
  }
  const Ss = document.getElementById("findBox"), Qp = document.getElementById("findBody"), fc = Ss && Qp ? y7(Qp, {
    load: () => fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((l) => l.ok ? l.json() : Promise.reject(new Error("catalogue unavailable"))).then((l) => f7(l == null ? void 0 : l.tracks, (f, w) => ({ title: am(f, qo(w.title) ? "" : w.title), artist: sm(f, w.artist || "") }))),
    play: (l) => {
      var f, w;
      (w = (f = window.XtrataRadio) == null ? void 0 : f.playToken) == null || w.call(f, l);
    },
    current: () => {
      var f, w, h, Y;
      const l = Number((Y = (h = (w = (f = window.XtrataRadio) == null ? void 0 : f.getState) == null ? void 0 : w.call(f)) == null ? void 0 : h.nowPlaying) == null ? void 0 : Y.tokenId);
      return Number.isSafeInteger(l) ? l : null;
    },
    locked: () => {
      var l;
      return !!((l = a.snapshot().albumLock) != null && l.locked);
    },
    explicit: (l) => {
      var f, w;
      return !!((w = (f = window.XtrataRadio) == null ? void 0 : f.isExplicit) != null && w.call(f, l));
    },
    liked: (l) => t0().has(l),
    grid: document.documentElement.hasAttribute("data-skin"),
    // the new look lists artist names three across
    // ...and draws them in their own section of Browse, under the listener's albums
    artistsMount: document.documentElement.hasAttribute("data-skin") && document.getElementById("artistBox") || void 0,
    leaveAlbum: () => $(0)
  }) : null;
  Ss == null || Ss.addEventListener("toggle", () => {
    Ss.open && (fc == null || fc.load());
  });
  let e0 = "";
  const t0 = () => {
    var f, w, h;
    const l = (h = (w = (f = window.XtrataRadio) == null ? void 0 : f.getState) == null ? void 0 : w.call(f)) == null ? void 0 : h.likes;
    return new Set(Array.isArray(l) ? l.map((Y) => Number(Y == null ? void 0 : Y.tokenId)).filter(Number.isSafeInteger) : []);
  }, n0 = () => {
    var f, w, h, Y, ue;
    if (!fc || !(Ss != null && Ss.open)) return;
    const l = `${!!((f = a.snapshot().albumLock) != null && f.locked)}|${((ue = (Y = (h = (w = window.XtrataRadio) == null ? void 0 : w.getState) == null ? void 0 : h.call(w)) == null ? void 0 : Y.nowPlaying) == null ? void 0 : ue.tokenId) ?? ""}|${[...t0()].sort((Ie, He) => Ie - He).join(",")}`;
    l !== e0 && (e0 = l, fc.refresh());
  }, fd = /* @__PURE__ */ new Map();
  let r0 = !1, o0 = "";
  const s0 = () => {
    const l = window.XtrataRadio;
    return l != null && l.subscribe ? (l.subscribe((f) => {
      const w = f == null ? void 0 : f.nowPlaying;
      w && Number.isSafeInteger(Number(w.tokenId)) && fd.set(Number(w.tokenId), { title: w.title || void 0, artist: w.artist || void 0 });
      const h = `${(w == null ? void 0 : w.tokenId) ?? ""}|${!!(f != null && f.playing)}`;
      if (h !== o0 && (o0 = h, fe.render(), rn()), n0(), Ze) {
        const Y = `${(w == null ? void 0 : w.tokenId) ?? ""}|${!!(f != null && f.playing)}`;
        Y !== k && (k = Y, mt(a.snapshot()));
      }
      if (ql(Ke)) {
        const Y = !!(f != null && f.playing);
        Ut({ kind: "now", track: w && w.tokenId != null ? String(w.tokenId) : null, playing: Y, at: Date.now() }), Y !== r0 && (r0 = Y, mt(a.snapshot()));
      }
    }), !0) : !1;
  };
  if (!s0()) {
    const l = setInterval(() => {
      s0() && clearInterval(l);
    }, 500);
    setTimeout(() => clearInterval(l), 6e4);
  }
  window.addEventListener("xtrata:radio-listened", (l) => {
    const f = l.detail;
    if (ql(Ke) && Ut({ kind: "listened", at: Date.now() }), f && Number.isSafeInteger(f.song) && typeof f.id == "string" && /^[0-9a-f]{32}$/.test(f.id)) {
      mr();
      const w = vo(f.song, fd.get(f.song));
      a.onListened({ song: f.song, id: f.id, title: w.title || void 0, artist: w.artist || void 0 });
    }
  }), window.addEventListener("xtrata:wallet-changed", () => void a.refresh()), document.addEventListener("visibilitychange", () => {
    document.hidden || a.refresh();
  }), setInterval(() => {
    !document.hidden && (t || a.snapshot().step !== "off") && a.refresh();
  }, 15e3), a.refresh();
}
const L7 = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0ibTcgNyAxMCAxME0xNyA3IDcgMTciIHN0cm9rZT0iIzI0MjYyOSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==", C7 = () => {
  const e = !!window.chrome, t = window.navigator, n = t.vendor, r = typeof window.opr < "u", s = t.userAgent.includes("Edge"), o = /CriOS/.exec(t.userAgent), i = t.userAgent.includes("Mobile");
  return o ? !1 : e !== null && typeof e < "u" && n === "Google Inc." && r === !1 && s === !1 && i === !1;
}, T7 = () => C7() ? "Chrome" : window.navigator.userAgent.includes("Firefox") ? "Firefox" : null, N7 = () => window.navigator.userAgent.includes("Mobile") ? window.navigator.userAgent.includes("iPhone") ? "IOS" : "Android" : null, B7 = '*,:after,:before{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;border:0 solid #e5e7eb;box-sizing:border-box}::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;}/*! tailwindcss v3.4.14 | MIT License | https://tailwindcss.com*/:after,:before{--tw-content:""}:host,html{-webkit-text-size-adjust:100%;font-feature-settings:normal;-webkit-tap-highlight-color:transparent;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-variation-settings:normal;line-height:1.5;-moz-tab-size:4;tab-size:4}body{line-height:inherit;margin:0}hr{border-top-width:1px;color:inherit;height:0}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-feature-settings:normal;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-size:1em;font-variation-settings:normal}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{border-collapse:collapse;border-color:inherit;text-indent:0}button,input,optgroup,select,textarea{font-feature-settings:inherit;color:inherit;font-family:inherit;font-size:100%;font-variation-settings:inherit;font-weight:inherit;letter-spacing:inherit;line-height:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dd,dl,fieldset,figure,h1,h2,h3,h4,h5,h6,hr,p,pre{margin:0}fieldset,legend{padding:0}menu,ol,ul{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{color:#9ca3af;opacity:1}[role=button],button{cursor:pointer}:disabled{cursor:default}audio,canvas,embed,iframe,img,object,svg,video{display:block;vertical-align:middle}img,video{height:auto;max-width:100%}[hidden]:where(:not([hidden=until-found])){display:none}:host{all:initial}.modal-container{color:#74777d;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol}.modal-body{-ms-overflow-style:none;scrollbar-width:none}.modal-body::-webkit-scrollbar{display:none}.sr-only{clip:rect(0,0,0,0);border-width:0;height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.static{position:static}.fixed{position:fixed}.inset-0{inset:0}.z-\\[8999\\]{z-index:8999}.z-\\[9000\\]{z-index:9000}.mx-auto{margin-left:auto;margin-right:auto}.mb-4{margin-bottom:1rem}.mb-5{margin-bottom:1.25rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.box-border{box-sizing:border-box}.flex{display:flex}.aspect-square{aspect-ratio:1/1}.h-full{height:100%}.max-h-\\[calc\\(100\\%-24px\\)\\]{max-height:calc(100% - 24px)}.w-full{width:100%}.max-w-full{max-width:100%}.flex-1{flex:1 1 0%}.basis-9{flex-basis:2.25rem}.cursor-default{cursor:default}.cursor-pointer{cursor:pointer}.flex-col{flex-direction:column}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-between{justify-content:space-between}.gap-3{gap:.75rem}.space-x-\\[5px\\]>:not([hidden])~:not([hidden]){--tw-space-x-reverse:0;margin-left:calc(5px*(1 - var(--tw-space-x-reverse)));margin-right:calc(5px*var(--tw-space-x-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(.75rem*var(--tw-space-y-reverse));margin-top:calc(.75rem*(1 - var(--tw-space-y-reverse)))}.space-y-\\[10px\\]>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(10px*var(--tw-space-y-reverse));margin-top:calc(10px*(1 - var(--tw-space-y-reverse)))}.overflow-hidden{overflow:hidden}.overflow-y-scroll{overflow-y:scroll}.rounded-2xl{border-radius:1rem}.rounded-\\[10px\\]{border-radius:10px}.rounded-full{border-radius:9999px}.rounded-xl{border-radius:.75rem}.rounded-b-none{border-bottom-left-radius:0;border-bottom-right-radius:0}.border{border-width:1px}.border-\\[\\#333\\]{--tw-border-opacity:1;border-color:rgb(51 51 51/var(--tw-border-opacity))}.border-\\[\\#EFEFF2\\]{--tw-border-opacity:1;border-color:rgb(239 239 242/var(--tw-border-opacity))}.bg-\\[\\#00000040\\]{background-color:#00000040}.bg-\\[\\#323232\\]{--tw-bg-opacity:1;background-color:rgb(50 50 50/var(--tw-bg-opacity))}.bg-gray-200{--tw-bg-opacity:1;background-color:rgb(229 231 235/var(--tw-bg-opacity))}.bg-gray-700{--tw-bg-opacity:1;background-color:rgb(55 65 81/var(--tw-bg-opacity))}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity:1;background-color:rgb(255 255 255/var(--tw-bg-opacity))}.p-1{padding:.25rem}.p-6{padding:1.5rem}.p-\\[14px\\]{padding:14px}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.py-1\\.5{padding-bottom:.375rem;padding-top:.375rem}.py-2{padding-bottom:.5rem;padding-top:.5rem}.align-text-bottom{vertical-align:text-bottom}.text-\\[9px\\]{font-size:9px}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-medium{font-weight:500}.leading-snug{line-height:1.375}.text-\\[\\#242629\\]{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.text-\\[\\#EFEFEF\\]{--tw-text-opacity:1;color:rgb(239 239 239/var(--tw-text-opacity))}.text-gray-500{--tw-text-opacity:1;color:rgb(107 114 128/var(--tw-text-opacity))}.shadow{--tw-shadow:0 1px 3px 0 rgba(0,0,0,.1),0 1px 2px -1px rgba(0,0,0,.1);--tw-shadow-colored:0 1px 3px 0 var(--tw-shadow-color),0 1px 2px -1px var(--tw-shadow-color)}.shadow,.shadow-\\[0_1px_2px_0_\\#0000000A\\]{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-\\[0_1px_2px_0_\\#0000000A\\]{--tw-shadow:0 1px 2px 0 #0000000a;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.shadow-\\[0_4px_5px_0_\\#00000005\\2c 0_16px_40px_0_\\#00000014\\]{--tw-shadow:0 4px 5px 0 #00000005,0 16px 40px 0 #00000014;--tw-shadow-colored:0 4px 5px 0 var(--tw-shadow-color),0 16px 40px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.outline-\\[\\#FFBD7A\\]{outline-color:#ffbd7a}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-duration:.15s;transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1)}.transition-colors{transition-duration:.15s;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity,1);transform:translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0) scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1)) rotate(var(--tw-enter-rotate,0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity,1);transform:translate3d(var(--tw-exit-translate-x,0),var(--tw-exit-translate-y,0),0) scale3d(var(--tw-exit-scale,1),var(--tw-exit-scale,1),var(--tw-exit-scale,1)) rotate(var(--tw-exit-rotate,0))}}.animate-in{--tw-enter-opacity:initial;--tw-enter-scale:initial;--tw-enter-rotate:initial;--tw-enter-translate-x:initial;--tw-enter-translate-y:initial;animation-duration:.15s;animation-name:enter}.fade-in{--tw-enter-opacity:0}.slide-in-from-bottom{--tw-enter-translate-y:100%}.hover\\:bg-\\[\\#0C0C0D\\]:hover{--tw-bg-opacity:1;background-color:rgb(12 12 13/var(--tw-bg-opacity))}.hover\\:bg-gray-100:hover{--tw-bg-opacity:1;background-color:rgb(243 244 246/var(--tw-bg-opacity))}.hover\\:text-\\[\\#242629\\]:hover{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.hover\\:text-white:hover{--tw-text-opacity:1;color:rgb(255 255 255/var(--tw-text-opacity))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover{--tw-shadow:0 1px 2px 0 #00000010;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover,.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{--tw-shadow:0 8px 16px 0 #00000020;--tw-shadow-colored:0 8px 16px 0 var(--tw-shadow-color)}.focus\\:underline:focus{text-decoration-line:underline}.focus\\:outline:focus{outline-style:solid}.focus\\:outline-\\[3px\\]:focus{outline-width:3px}.active\\:scale-95:active{--tw-scale-x:.95;--tw-scale-y:.95;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@media (min-width:768px){.md\\:max-h-\\[calc\\(100\\%-48px\\)\\]{max-height:calc(100% - 48px)}.md\\:w-\\[400px\\]{width:400px}.md\\:items-center{align-items:center}.md\\:justify-center{justify-content:center}.md\\:rounded-b-2xl{border-bottom-left-radius:1rem;border-bottom-right-radius:1rem}.md\\:zoom-in-50{--tw-enter-scale:.5}.md\\:slide-in-from-bottom-0{--tw-enter-translate-y:0px}}', oS = class {
  constructor(e) {
    F5(this, e), this.defaultProviders = void 0, this.installedProviders = void 0, this.persistSelection = void 0, this.callback = void 0, this.cancelCallback = void 0;
  }
  handleSelectProvider(e) {
    this.persistSelection && iE(e), this.callback(Xu(e));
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
    var r, s, o, i, c, a, u, p, d, g;
    return n === "IOS" ? (s = (r = e.iOSAppStoreUrl) !== null && r !== void 0 ? r : this.getBrowserUrl(e)) !== null && s !== void 0 ? s : e.webUrl : t === "Chrome" ? (i = (o = e.chromeWebStoreUrl) !== null && o !== void 0 ? o : this.getMobileUrl(e)) !== null && i !== void 0 ? i : e.webUrl : t === "Firefox" ? (a = (c = e.mozillaAddOnsUrl) !== null && c !== void 0 ? c : this.getMobileUrl(e)) !== null && a !== void 0 ? a : e.webUrl : n === "Android" ? (p = (u = e.googlePlayStoreUrl) !== null && u !== void 0 ? u : this.getBrowserUrl(e)) !== null && p !== void 0 ? p : e.webUrl : (g = (d = this.getBrowserUrl(e)) !== null && d !== void 0 ? d : e.webUrl) !== null && g !== void 0 ? g : this.getMobileUrl(e);
  }
  render() {
    const e = T7(), t = N7(), n = this.defaultProviders.filter(
      (o) => this.installedProviders.findIndex((i) => i.id === o.id) === -1
      // keep providers NOT already in installed list
    ), r = this.installedProviders.length > 0, s = n.length > 0;
    return St("div", { class: "modal-container animate-in fade-in fixed inset-0 z-[8999] box-border flex h-full w-full items-end bg-[#00000040] md:items-center md:justify-center" }, St("div", { class: "fixed inset-0 z-[8999]", onClick: () => this.handleCloseModal() }), St("div", { class: "modal-body animate-in md:zoom-in-50 slide-in-from-bottom md:slide-in-from-bottom-0 z-[9000] box-border flex max-h-[calc(100%-24px)] w-full max-w-full cursor-default flex-col overflow-y-scroll rounded-2xl rounded-b-none bg-white p-6 text-sm leading-snug shadow-[0_4px_5px_0_#00000005,0_16px_40px_0_#00000014] md:max-h-[calc(100%-48px)] md:w-[400px] md:rounded-b-2xl" }, St("div", { class: "flex flex-col space-y-[10px]" }, St("div", { class: "flex items-center" }, St("div", { class: "flex-1 text-xl font-medium text-[#242629]" }, "Connect a wallet"), St("button", { class: "rounded-full bg-transparent p-1 transition-colors hover:bg-gray-100 active:scale-95", onClick: () => this.handleCloseModal() }, St("span", { class: "sr-only" }, "Close popup"), St("img", { src: L7 }))), r ? St("p", null, "Select the wallet you want to connect to.") : St("p", null, "You don't have any wallets in your browser that support this app. You need to install a wallet to proceed.")), !t && !e && St("div", { class: "mx-auto mt-4 rounded-xl bg-gray-200 px-3 py-1.5 text-sm font-medium text-gray-500" }, "Unfortunately, your browser isn't supported"), r && St("div", { class: "mt-6" }, St("p", { class: "mb-4 text-sm font-medium" }, "Installed wallets"), St("ul", { class: "space-y-3" }, this.installedProviders.map((o) => St("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, St("div", { class: "aspect-square basis-9 overflow-hidden" }, St("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), St("div", { class: "flex-1" }, St("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && St("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), St("button", { class: "rounded-[10px] border border-[#333] bg-[#323232] px-4 py-2 text-sm font-medium text-[#EFEFEF] shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-all hover:bg-[#0C0C0D] hover:text-white hover:shadow-[0_8px_16px_0_#00000020] focus:outline focus:outline-[3px] active:scale-95", onClick: () => this.handleSelectProvider(o.id) }, "Connect"))))), s && St("div", { class: "mt-6" }, r ? St("p", { class: "mb-4 text-sm font-medium" }, "Other wallets") : St("div", { class: "mb-5 flex justify-between" }, St("p", { class: "text-sm font-medium" }, "Recommended wallets"), St("a", { class: "flex cursor-pointer items-center space-x-[5px] text-xs transition-colors hover:text-[#242629] hover:underline focus:underline", href: "https://docs.hiro.so/what-is-a-wallet", rel: "noopener noreferrer", target: "_blank" }, St("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 16 16", fill: "none" }, St("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M8.006 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" }), St("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M5.97 5.9a2.1 2.1 0 0 1 4.08.7c0 1.4-2.1 2.1-2.1 2.1M8.006 11.5h.01" })), St("p", null, "What is a wallet? ", St("span", { class: "align-text-bottom text-[9px]" }, "↗")))), St("ul", { class: "space-y-3" }, n.map((o) => St("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, St("div", { class: "aspect-square basis-9 overflow-hidden" }, St("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), St("div", { class: "flex-1" }, St("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && St("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), this.getInstallUrl(o, e, t) && St("a", { class: "rounded-[10px] border border-[#EFEFF2] px-4 py-2 text-sm font-medium shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-colors hover:text-[#242629] hover:shadow-[0_1px_2px_0_#00000010] focus:outline focus:outline-[3px] active:scale-95", href: this.getInstallUrl(o, e, t), rel: "noopener noreferrer", target: "_blank" }, o.id === "AsignaProvider" ? "Open" : "Install", " →")))))));
  }
  static get assetsDirs() {
    return ["assets"];
  }
  get modalEl() {
    return x5(this);
  }
};
oS.style = B7;
const M7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  connect_modal: oS
}, Symbol.toStringTag, { value: "Module" }));

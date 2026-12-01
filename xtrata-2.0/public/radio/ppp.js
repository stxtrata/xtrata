var sx = Object.defineProperty;
var ix = (e, t, n) => t in e ? sx(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Ci = (e, t, n) => ix(e, typeof t != "symbol" ? t + "" : t, n);
var Lr = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Aw(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function Ew(e) {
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
      typeof Lr < "u" && Lr || {}, r = {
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
      function a(S) {
        if (typeof S != "string" && (S = String(S)), /[^a-z0-9\-#$%&'*+.^_`|~!]/i.test(S) || S === "")
          throw new TypeError('Invalid character in header field name: "' + S + '"');
        return S.toLowerCase();
      }
      function u(S) {
        return typeof S != "string" && (S = String(S)), S;
      }
      function d(S) {
        var P = {
          next: function() {
            var K = S.shift();
            return { done: K === void 0, value: K };
          }
        };
        return r.iterable && (P[Symbol.iterator] = function() {
          return P;
        }), P;
      }
      function f(S) {
        this.map = {}, S instanceof f ? S.forEach(function(P, K) {
          this.append(K, P);
        }, this) : Array.isArray(S) ? S.forEach(function(P) {
          if (P.length != 2)
            throw new TypeError("Headers constructor: expected name/value pair to be length 2, found" + P.length);
          this.append(P[0], P[1]);
        }, this) : S && Object.getOwnPropertyNames(S).forEach(function(P) {
          this.append(P, S[P]);
        }, this);
      }
      f.prototype.append = function(S, P) {
        S = a(S), P = u(P);
        var K = this.map[S];
        this.map[S] = K ? K + ", " + P : P;
      }, f.prototype.delete = function(S) {
        delete this.map[a(S)];
      }, f.prototype.get = function(S) {
        return S = a(S), this.has(S) ? this.map[S] : null;
      }, f.prototype.has = function(S) {
        return this.map.hasOwnProperty(a(S));
      }, f.prototype.set = function(S, P) {
        this.map[a(S)] = u(P);
      }, f.prototype.forEach = function(S, P) {
        for (var K in this.map)
          this.map.hasOwnProperty(K) && S.call(P, this.map[K], K, this);
      }, f.prototype.keys = function() {
        var S = [];
        return this.forEach(function(P, K) {
          S.push(K);
        }), d(S);
      }, f.prototype.values = function() {
        var S = [];
        return this.forEach(function(P) {
          S.push(P);
        }), d(S);
      }, f.prototype.entries = function() {
        var S = [];
        return this.forEach(function(P, K) {
          S.push([K, P]);
        }), d(S);
      }, r.iterable && (f.prototype[Symbol.iterator] = f.prototype.entries);
      function l(S) {
        if (!S._noBody) {
          if (S.bodyUsed)
            return Promise.reject(new TypeError("Already read"));
          S.bodyUsed = !0;
        }
      }
      function g(S) {
        return new Promise(function(P, K) {
          S.onload = function() {
            P(S.result);
          }, S.onerror = function() {
            K(S.error);
          };
        });
      }
      function b(S) {
        var P = new FileReader(), K = g(P);
        return P.readAsArrayBuffer(S), K;
      }
      function k(S) {
        var P = new FileReader(), K = g(P), z = /charset=([A-Za-z0-9_-]+)/.exec(S.type), te = z ? z[1] : "utf-8";
        return P.readAsText(S, te), K;
      }
      function y(S) {
        for (var P = new Uint8Array(S), K = new Array(P.length), z = 0; z < P.length; z++)
          K[z] = String.fromCharCode(P[z]);
        return K.join("");
      }
      function L(S) {
        if (S.slice)
          return S.slice(0);
        var P = new Uint8Array(S.byteLength);
        return P.set(new Uint8Array(S)), P.buffer;
      }
      function U() {
        return this.bodyUsed = !1, this._initBody = function(S) {
          this.bodyUsed = this.bodyUsed, this._bodyInit = S, S ? typeof S == "string" ? this._bodyText = S : r.blob && Blob.prototype.isPrototypeOf(S) ? this._bodyBlob = S : r.formData && FormData.prototype.isPrototypeOf(S) ? this._bodyFormData = S : r.searchParams && URLSearchParams.prototype.isPrototypeOf(S) ? this._bodyText = S.toString() : r.arrayBuffer && r.blob && s(S) ? (this._bodyArrayBuffer = L(S.buffer), this._bodyInit = new Blob([this._bodyArrayBuffer])) : r.arrayBuffer && (ArrayBuffer.prototype.isPrototypeOf(S) || i(S)) ? this._bodyArrayBuffer = L(S) : this._bodyText = S = Object.prototype.toString.call(S) : (this._noBody = !0, this._bodyText = ""), this.headers.get("content-type") || (typeof S == "string" ? this.headers.set("content-type", "text/plain;charset=UTF-8") : this._bodyBlob && this._bodyBlob.type ? this.headers.set("content-type", this._bodyBlob.type) : r.searchParams && URLSearchParams.prototype.isPrototypeOf(S) && this.headers.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"));
        }, r.blob && (this.blob = function() {
          var S = l(this);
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
            var S = l(this);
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
          var S = l(this);
          if (S)
            return S;
          if (this._bodyBlob)
            return k(this._bodyBlob);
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
      var j = ["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"];
      function A(S) {
        var P = S.toUpperCase();
        return j.indexOf(P) > -1 ? P : S;
      }
      function E(S, P) {
        if (!(this instanceof E))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        P = P || {};
        var K = P.body;
        if (S instanceof E) {
          if (S.bodyUsed)
            throw new TypeError("Already read");
          this.url = S.url, this.credentials = S.credentials, P.headers || (this.headers = new f(S.headers)), this.method = S.method, this.mode = S.mode, this.signal = S.signal, !K && S._bodyInit != null && (K = S._bodyInit, S.bodyUsed = !0);
        } else
          this.url = String(S);
        if (this.credentials = P.credentials || this.credentials || "same-origin", (P.headers || !this.headers) && (this.headers = new f(P.headers)), this.method = A(P.method || this.method || "GET"), this.mode = P.mode || this.mode || null, this.signal = P.signal || this.signal || function() {
          if ("AbortController" in n) {
            var W = new AbortController();
            return W.signal;
          }
        }(), this.referrer = null, (this.method === "GET" || this.method === "HEAD") && K)
          throw new TypeError("Body not allowed for GET or HEAD requests");
        if (this._initBody(K), (this.method === "GET" || this.method === "HEAD") && (P.cache === "no-store" || P.cache === "no-cache")) {
          var z = /([?&])_=[^&]*/;
          if (z.test(this.url))
            this.url = this.url.replace(z, "$1_=" + (/* @__PURE__ */ new Date()).getTime());
          else {
            var te = /\?/;
            this.url += (te.test(this.url) ? "&" : "?") + "_=" + (/* @__PURE__ */ new Date()).getTime();
          }
        }
      }
      E.prototype.clone = function() {
        return new E(this, { body: this._bodyInit });
      };
      function M(S) {
        var P = new FormData();
        return S.trim().split("&").forEach(function(K) {
          if (K) {
            var z = K.split("="), te = z.shift().replace(/\+/g, " "), W = z.join("=").replace(/\+/g, " ");
            P.append(decodeURIComponent(te), decodeURIComponent(W));
          }
        }), P;
      }
      function Y(S) {
        var P = new f(), K = S.replace(/\r?\n[\t ]+/g, " ");
        return K.split("\r").map(function(z) {
          return z.indexOf(`
`) === 0 ? z.substr(1, z.length) : z;
        }).forEach(function(z) {
          var te = z.split(":"), W = te.shift().trim();
          if (W) {
            var ge = te.join(":").trim();
            try {
              P.append(W, ge);
            } catch (_e) {
              console.warn("Response " + _e.message);
            }
          }
        }), P;
      }
      U.call(E.prototype);
      function re(S, P) {
        if (!(this instanceof re))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        if (P || (P = {}), this.type = "default", this.status = P.status === void 0 ? 200 : P.status, this.status < 200 || this.status > 599)
          throw new RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");
        this.ok = this.status >= 200 && this.status < 300, this.statusText = P.statusText === void 0 ? "" : "" + P.statusText, this.headers = new f(P.headers), this.url = P.url || "", this._initBody(S);
      }
      U.call(re.prototype), re.prototype.clone = function() {
        return new re(this._bodyInit, {
          status: this.status,
          statusText: this.statusText,
          headers: new f(this.headers),
          url: this.url
        });
      }, re.error = function() {
        var S = new re(null, { status: 200, statusText: "" });
        return S.ok = !1, S.status = 0, S.type = "error", S;
      };
      var q = [301, 302, 303, 307, 308];
      re.redirect = function(S, P) {
        if (q.indexOf(P) === -1)
          throw new RangeError("Invalid status code");
        return new re(null, { status: P, headers: { location: S } });
      }, t.DOMException = n.DOMException;
      try {
        new t.DOMException();
      } catch {
        t.DOMException = function(P, K) {
          this.message = P, this.name = K;
          var z = Error(P);
          this.stack = z.stack;
        }, t.DOMException.prototype = Object.create(Error.prototype), t.DOMException.prototype.constructor = t.DOMException;
      }
      function F(S, P) {
        return new Promise(function(K, z) {
          var te = new E(S, P);
          if (te.signal && te.signal.aborted)
            return z(new t.DOMException("Aborted", "AbortError"));
          var W = new XMLHttpRequest();
          function ge() {
            W.abort();
          }
          W.onload = function() {
            var N = {
              statusText: W.statusText,
              headers: Y(W.getAllResponseHeaders() || "")
            };
            te.url.indexOf("file://") === 0 && (W.status < 200 || W.status > 599) ? N.status = 200 : N.status = W.status, N.url = "responseURL" in W ? W.responseURL : N.headers.get("X-Request-URL");
            var H = "response" in W ? W.response : W.responseText;
            setTimeout(function() {
              K(new re(H, N));
            }, 0);
          }, W.onerror = function() {
            setTimeout(function() {
              z(new TypeError("Network request failed"));
            }, 0);
          }, W.ontimeout = function() {
            setTimeout(function() {
              z(new TypeError("Network request timed out"));
            }, 0);
          }, W.onabort = function() {
            setTimeout(function() {
              z(new t.DOMException("Aborted", "AbortError"));
            }, 0);
          };
          function _e(N) {
            try {
              return N === "" && n.location.href ? n.location.href : N;
            } catch {
              return N;
            }
          }
          if (W.open(te.method, _e(te.url), !0), te.credentials === "include" ? W.withCredentials = !0 : te.credentials === "omit" && (W.withCredentials = !1), "responseType" in W && (r.blob ? W.responseType = "blob" : r.arrayBuffer && (W.responseType = "arraybuffer")), P && typeof P.headers == "object" && !(P.headers instanceof f || n.Headers && P.headers instanceof n.Headers)) {
            var He = [];
            Object.getOwnPropertyNames(P.headers).forEach(function(N) {
              He.push(a(N)), W.setRequestHeader(N, u(P.headers[N]));
            }), te.headers.forEach(function(N, H) {
              He.indexOf(H) === -1 && W.setRequestHeader(H, N);
            });
          } else
            te.headers.forEach(function(N, H) {
              W.setRequestHeader(H, N);
            });
          te.signal && (te.signal.addEventListener("abort", ge), W.onreadystatechange = function() {
            W.readyState === 4 && te.signal.removeEventListener("abort", ge);
          }), W.send(typeof te._bodyInit > "u" ? null : te._bodyInit);
        });
      }
      return F.polyfill = !0, n.fetch || (n.fetch = F, n.Headers = f, n.Request = E, n.Response = re), t.Headers = f, t.Request = E, t.Response = re, t.fetch = F, Object.defineProperty(t, "__esModule", { value: !0 }), t;
    })({});
  })(typeof self < "u" ? self : Lr);
})();
const ax = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function cx(e, t) {
  const n = {};
  return Object.assign(n, ax, t), await fetch(e, n);
}
function lx(e) {
  let t = cx, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function ux(...e) {
  const { fetchLib: t, middlewares: n } = lx(e);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const u of n)
      typeof u.pre == "function" && (i = await Promise.resolve(u.pre({
        fetch: t,
        ...i
      })) ?? i);
    let a = await t(i.url, i.init);
    for (const u of n)
      typeof u.post == "function" && (a = await Promise.resolve(u.post({
        fetch: t,
        url: i.url,
        init: i.init,
        response: (a == null ? void 0 : a.clone()) ?? a
      })) ?? a);
    return a;
  };
}
var za;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(za || (za = {}));
var Vi;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Vi || (Vi = {}));
var og;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(og || (og = {}));
const dx = "https://api.mainnet.hiro.so", fx = "https://api.testnet.hiro.so", hx = "http://localhost:3999", px = ["mainnet", "testnet", "devnet", "mocknet"];
let Va = class {
  constructor(t) {
    this.version = Vi.Mainnet, this.chainId = za.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === Vi.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = t.url, this.fetchFn = t.fetchFn ?? ux();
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
Va.fromName = (e) => {
  switch (e) {
    case "mainnet":
      return new iu();
    case "testnet":
      return new gx();
    case "devnet":
      return new yx();
    case "mocknet":
      return new $w();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${px.join(", ")}`);
  }
};
Va.fromNameOrNetwork = (e) => typeof e != "string" && "version" in e ? e : Va.fromName(e);
let iu = class extends Va {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? dx,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Vi.Mainnet, this.chainId = za.Mainnet;
  }
}, gx = class extends Va {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? fx,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Vi.Testnet, this.chainId = za.Testnet;
  }
}, $w = class extends Va {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? hx,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Vi.Testnet, this.chainId = za.Testnet;
  }
};
const yx = $w, Iw = "xtrata.wallet.bridge.v1", mx = (e) => typeof e == "object" && e !== null && e.protocol === Iw, wx = (e) => mx(e) && e.kind === "response" && typeof e.id == "string" && e.id.length > 0 && typeof e.ok == "boolean", bx = () => {
  const e = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
};
class xc extends Error {
  constructor(t, n) {
    super(n), this.code = t, this.name = "BridgeClientError";
  }
}
const sg = 12e4;
class Sx {
  constructor(t) {
    Ci(this, "pending", /* @__PURE__ */ new Map());
    Ci(this, "listenTarget");
    Ci(this, "closed", !1);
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
    Ci(this, "onMessage", (t) => {
      if (t.origin !== this.options.walletOrigin || t.source !== this.options.frame.contentWindow || !wx(t.data)) return;
      const n = this.pending.get(t.data.id);
      if (n)
        if (this.pending.delete(t.data.id), clearTimeout(n.timer), t.data.ok)
          n.resolve(t.data.result);
        else {
          const r = t.data.error;
          n.reject(
            new xc("WALLET_ERROR", (r == null ? void 0 : r.message) ?? "The wallet rejected the request.")
          );
        }
    });
    this.options = t, this.listenTarget = t.listenTarget ?? window, this.listenTarget.addEventListener("message", this.onMessage);
  }
  /** Send a request and await its reply. */
  request(t, n) {
    if (this.closed)
      return Promise.reject(new xc("CLOSED", "Bridge client is closed."));
    const r = this.options.frame.contentWindow;
    if (!r)
      return Promise.reject(
        new xc("NO_FRAME", "Wallet iframe has no content window (not loaded?).")
      );
    const s = bx(), o = { protocol: Iw, kind: "request", id: s, method: t, params: n };
    return new Promise((i, a) => {
      const u = setTimeout(() => {
        this.pending.delete(s), a(
          new xc(
            "TIMEOUT",
            `Wallet did not answer "${t}" within ${this.options.timeoutMs ?? sg}ms.`
          )
        );
      }, this.options.timeoutMs ?? sg);
      this.pending.set(s, { resolve: i, reject: a, timer: u }), r.postMessage(o, this.options.walletOrigin);
    });
  }
  /** Drop the listener and fail everything outstanding. */
  close() {
    this.closed = !0, this.listenTarget.removeEventListener("message", this.onMessage);
    for (const [, t] of this.pending)
      clearTimeout(t.timer), t.reject(new xc("CLOSED", "Bridge client closed before the reply arrived."));
    this.pending.clear();
  }
  /** Outstanding request count. Test/diagnostic aid. */
  get pendingCount() {
    return this.pending.size;
  }
}
const xx = ["SP", "SM"], kx = ["ST", "SN"], vx = (e) => {
  const [t] = e.split(".");
  if (!t || t.length < 2)
    return null;
  const n = t.slice(0, 2).toUpperCase();
  return xx.includes(n) ? "mainnet" : kx.includes(n) ? "testnet" : null;
}, Ax = () => {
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
}, Ex = () => typeof window > "u" || !window.localStorage ? Ax() : window.localStorage, Hd = "xtrata.v15.1.wallet.session", ig = "mainnet", mu = { isConnected: !1 }, $x = (e) => e.address ? vx(e.address) ?? e.network : e.network, Cw = (e) => !e.isConnected || !e.address ? { ...mu } : $x(e) !== ig ? { ...mu } : {
  isConnected: !0,
  address: e.address,
  network: ig,
  ...typeof e.publicKey == "string" && /^[0-9a-f]{66}$/i.test(e.publicKey) ? { publicKey: e.publicKey } : {}
}, Ix = (e) => {
  if (!e)
    return { ...mu };
  try {
    const t = JSON.parse(e);
    return Cw(t);
  } catch {
    return { ...mu };
  }
}, Cx = (e) => {
  const t = Cw(e);
  return JSON.stringify(t);
}, Lx = (e) => {
  const t = Ex();
  return {
    load: () => Ix(t.getItem(Hd)),
    save: (n) => {
      t.setItem(Hd, Cx(n));
    },
    clear: () => {
      t.removeItem(Hd);
    }
  };
}, Tx = "https://browser.blockstack.org/auth", Nx = {
  "@type": "Person",
  "@context": "http://schema.org"
}, Lw = ["store_write"], Bx = "blockstack-session", _x = {
  logLevel: "debug"
}, oa = {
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
Object.freeze(oa);
class cc extends Error {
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
class Mx extends cc {
  constructor(t, n = "") {
    super({ code: oa.MISSING_PARAMETER, message: n, parameter: t }), this.name = "MissingParametersError";
  }
}
class ag extends cc {
  constructor(t = "") {
    super({ code: oa.INVALID_DID_ERROR, message: t }), this.name = "InvalidDIDError";
  }
}
class gl extends cc {
  constructor(t) {
    const n = `Failed to login: ${t}`;
    super({ code: oa.LOGIN_FAILED_ERROR, message: n }), this.message = n, this.name = "LoginFailedError";
  }
}
class cg extends cc {
  constructor(t = "Unable to decrypt cipher object.") {
    super({ code: oa.FAILED_DECRYPTION_ERROR, message: t }), this.message = t, this.name = "FailedDecryptionError";
  }
}
class Pf extends cc {
  constructor(t) {
    super({ code: oa.INVALID_STATE, message: t }), this.message = t, this.name = "InvalidStateError";
  }
}
class Tw extends cc {
  constructor(t) {
    super({ code: oa.INVALID_STATE, message: t }), this.message = t, this.name = "NoSessionDataError";
  }
}
const lg = ["debug", "info", "warn", "error", "none"], Hf = {};
for (let e = 0; e < lg.length; e++) {
  const t = lg[e];
  Hf[t] = e;
}
class Pa {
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
    return Hf[_x.logLevel] <= Hf[t];
  }
}
function Px() {
  return new Date((/* @__PURE__ */ new Date()).setMonth((/* @__PURE__ */ new Date()).getMonth() + 1));
}
function Hx() {
  return new Date((/* @__PURE__ */ new Date()).setHours((/* @__PURE__ */ new Date()).getHours() + 1));
}
function Od(e, t) {
  (e === void 0 || e === "") && (e = "0.0.0"), (t === void 0 || e === "") && (t = "0.0.0");
  const n = e.split(".").map((s) => parseInt(s, 10)), r = t.split(".").map((s) => parseInt(s, 10));
  for (let s = 0; s < t.length; s++)
    if (s >= e.length && r.push(0), n[s] < r[s])
      return !1;
  return !0;
}
function Ox() {
  let e = (/* @__PURE__ */ new Date()).getTime();
  return typeof performance < "u" && typeof performance.now == "function" && (e += performance.now()), "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (t) => {
    const n = (e + Math.random() * 16) % 16 | 0;
    return e = Math.floor(e / 16), (t === "x" ? n : n & 3 | 8).toString(16);
  });
}
function Ux() {
  if (typeof self < "u")
    return self;
  if (typeof window < "u")
    return window;
  if (typeof global < "u")
    return global;
  throw new Error("Unexpected runtime environment - no supported global scope (`window`, `self`, `global`) available");
}
function Dx(e, t, n) {
  return n ? `Use of '${n}' requires \`${t}\` which is unavailable on the '${e}' object within the currently executing environment.` : `\`${t}\` is unavailable on the '${e}' object within the currently executing environment.`;
}
function qh(e, { throwIfUnavailable: t, usageDesc: n, returnEmptyObject: r } = {}) {
  let s;
  try {
    if (s = Ux(), s) {
      const o = s[e];
      if (o)
        return o;
    }
  } catch (o) {
    Pa.error(`Error getting object '${e}' from global scope '${s}': ${o}`);
  }
  if (t) {
    const o = Dx(s, e.toString(), n);
    throw Pa.error(o), new Error(o);
  }
  if (r)
    return {};
}
function pi(e, t) {
  return Kh(wr(e), t);
}
function wr(e) {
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
  if (Dr(e, Uint8Array))
    return BigInt(`0x${it(e)}`);
  throw new TypeError("intToBigInt: Invalid value type. Must be a number, bigint, BigInt-compatible string, or Uint8Array.");
}
function Fx(e) {
  return /^0x/i.test(e) ? e.slice(2) : e;
}
function ug(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof e}`);
  return BigInt(`0x${e}`);
}
function el(e, t = 8) {
  return (typeof e == "bigint" ? e : wr(e)).toString(16).padStart(t * 2, "0");
}
function Ku(e) {
  return parseInt(e, 16);
}
function Kh(e, t = 16) {
  const n = el(e, t);
  return Zt(n);
}
function jx(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
function Rx(e, t) {
  return e & BigInt(1) << t;
}
function Of(e) {
  return zx(BigInt(`0x${it(e)}`), BigInt(e.byteLength * 8));
}
function zx(e, t) {
  return Rx(e, t - BigInt(1)) ? e - (BigInt(1) << t) : e;
}
const Vx = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function it(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += Vx[n];
  return t;
}
function Zt(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof e}`);
  e = Fx(e), e = e.length % 2 ? `0${e}` : e;
  const t = new Uint8Array(e.length / 2);
  for (let n = 0; n < t.length; n++) {
    const r = n * 2, s = e.slice(r, r + 2), o = Number.parseInt(s, 16);
    if (Number.isNaN(o) || o < 0)
      throw new Error("Invalid byte sequence");
    t[n] = o;
  }
  return t;
}
function sa(e) {
  return new TextEncoder().encode(e);
}
function tl(e) {
  return new TextDecoder().decode(e);
}
function Xx(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function Gx(e) {
  return String.fromCharCode.apply(null, e);
}
function qx(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function dg(e) {
  if (e.some(qx))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function Go(...e) {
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
function zn(e) {
  return Go(...e.map((t) => typeof t == "number" ? dg([t]) : t instanceof Array ? dg(t) : t));
}
function Dr(e, t) {
  var n, r;
  return e instanceof t || ((r = (n = e == null ? void 0 : e.constructor) == null ? void 0 : n.name) == null ? void 0 : r.toLowerCase()) === t.name;
}
const Nw = "https://api.mainnet.hiro.so", Bw = "https://api.testnet.hiro.so", _w = "http://localhost:3999", Kx = "https://hub.blockstack.org", Yx = 33, Ud = 32;
function Wx(e) {
  if (e.length < Ud * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const t = e.slice(0, 2), n = e.slice(2, 2 + Ud * 2), r = e.slice(2 + Ud * 2);
  return {
    recoveryId: Ku(t),
    r: n,
    s: r
  };
}
function Yh(e) {
  const t = typeof e == "string" ? Zt(e) : e;
  if (t.length != 32 && t.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${t.length}`);
  if (t.length == 33 && t[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return t;
}
function Jx(e, t) {
  return (e[t + 0] << 8 | e[t + 1]) >>> 0;
}
function Zx(e, t, n = 0) {
  return e[n + 0] = t >>> 8, e[n + 1] = t >>> 0, e;
}
function Qx(e, t) {
  return e[t];
}
function ek(e, t, n = 0) {
  return e[n] = t, e;
}
function tk(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function Xi(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
const nk = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function rk(e, t) {
  const n = {};
  return Object.assign(n, nk, t), await fetch(e, n);
}
function ok(e) {
  let t = rk, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function sk(...e) {
  const { fetchLib: t, middlewares: n } = ok(e);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const u of n)
      typeof u.pre == "function" && (i = await Promise.resolve(u.pre({
        fetch: t,
        ...i
      })) ?? i);
    let a = await t(i.url, i.init);
    for (const u of n)
      typeof u.post == "function" && (a = await Promise.resolve(u.post({
        fetch: t,
        url: i.url,
        init: i.init,
        response: (a == null ? void 0 : a.clone()) ?? a
      })) ?? a);
    return a;
  };
}
class Mw {
  constructor(t = Lw.slice(), n = ((a) => (a = qh("location", { returnEmptyObject: !0 })) == null ? void 0 : a.origin)(), r = "", s = "/manifest.json", o = void 0, i = Tx) {
    this.appDomain = n, this.scopes = t, this.redirectPath = r, this.manifestPath = s, this.coreNode = o, this.authenticatorURL = i;
  }
  redirectURI() {
    return `${this.appDomain}${this.redirectPath}`;
  }
  manifestURI() {
    return `${this.appDomain}${this.manifestPath}`;
  }
}
function Uf(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function ik(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function Pw(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function ak(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Uf(e.outputLen), Uf(e.blockLen);
}
function ck(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function lk(e, t) {
  Pw(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Mi = {
  number: Uf,
  bool: ik,
  bytes: Pw,
  hash: ak,
  exists: ck,
  output: lk
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Dd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), _o = (e, t) => e << 32 - t | e >>> t, uk = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!uk)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function dk(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function Wh(e) {
  if (typeof e == "string" && (e = dk(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let Hw = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function ia(e) {
  const t = (r) => e().update(Wh(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let Ow = class extends Hw {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, Mi.hash(t);
    const r = Wh(n);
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
    return Mi.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    Mi.exists(this), Mi.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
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
const Yu = (e, t, n) => new Ow(e, t).update(n).digest();
Yu.create = (e, t) => new Ow(e, t);
function fk(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
let Jh = class extends Hw {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = Dd(this.buffer);
  }
  update(t) {
    Mi.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = Wh(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = Dd(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Mi.exists(this), Mi.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    fk(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = Dd(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      a.setUint32(4 * l, f[l], o);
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
const hk = (e, t, n) => e & t ^ ~e & n, pk = (e, t, n) => e & t ^ e & n ^ t & n, gk = new Uint32Array([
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
]), Cs = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Ls = new Uint32Array(64);
let Uw = class extends Jh {
  constructor() {
    super(64, 32, 8, !1), this.A = Cs[0] | 0, this.B = Cs[1] | 0, this.C = Cs[2] | 0, this.D = Cs[3] | 0, this.E = Cs[4] | 0, this.F = Cs[5] | 0, this.G = Cs[6] | 0, this.H = Cs[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: u } = this;
    return [t, n, r, s, o, i, a, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      Ls[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Ls[l - 15], b = Ls[l - 2], k = _o(g, 7) ^ _o(g, 18) ^ g >>> 3, y = _o(b, 17) ^ _o(b, 19) ^ b >>> 10;
      Ls[l] = y + Ls[l - 7] + k + Ls[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = _o(a, 6) ^ _o(a, 11) ^ _o(a, 25), b = f + g + hk(a, u, d) + gk[l] + Ls[l] | 0, y = (_o(r, 2) ^ _o(r, 13) ^ _o(r, 22)) + pk(r, s, o) | 0;
      f = d, d = u, u = a, a = i + b | 0, i = o, o = s, s = r, r = b + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    Ls.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, yk = class extends Uw {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Xa = ia(() => new Uw());
ia(() => new yk());
const mk = {}, Dw = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: mk
}, Symbol.toStringTag, { value: "Module" }));
/*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) */
const Jt = BigInt(0), vn = BigInt(1), oi = BigInt(2), Bc = BigInt(3), fg = BigInt(8), ln = Object.freeze({
  a: Jt,
  b: BigInt(7),
  P: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: vn,
  Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
  Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee")
}), hg = (e, t) => (e + t / oi) / t, yl = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  splitScalar(e) {
    const { n: t } = ln, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -vn * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), s = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), o = n, i = BigInt("0x100000000000000000000000000000000"), a = hg(o * e, t), u = hg(-r * e, t);
    let d = De(e - a * n - u * s, t), f = De(-a * r - u * o, t);
    const l = d > i, g = f > i;
    if (l && (d = t - d), g && (f = t - f), d > i || f > i)
      throw new Error("splitScalarEndo: Endomorphism failed, k=" + e);
    return { k1neg: l, k1: d, k2neg: g, k2: f };
  }
}, Eo = 32, Gi = 32, Fw = 32, wu = Eo + 1, bu = 2 * Eo + 1;
function pg(e) {
  const { a: t, b: n } = ln, r = De(e * e), s = De(r * e);
  return De(s + t * e + n);
}
const ml = ln.a === Jt;
class Zh extends Error {
  constructor(t) {
    super(t);
  }
}
function gg(e) {
  if (!(e instanceof nn))
    throw new TypeError("JacobianPoint expected");
}
class nn {
  constructor(t, n, r) {
    this.x = t, this.y = n, this.z = r;
  }
  static fromAffine(t) {
    if (!(t instanceof Dt))
      throw new TypeError("JacobianPoint#fromAffine: expected Point");
    return t.equals(Dt.ZERO) ? nn.ZERO : new nn(t.x, t.y, vn);
  }
  static toAffineBatch(t) {
    const n = kk(t.map((r) => r.z));
    return t.map((r, s) => r.toAffine(n[s]));
  }
  static normalizeZ(t) {
    return nn.toAffineBatch(t).map(nn.fromAffine);
  }
  equals(t) {
    gg(t);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: a } = t, u = De(s * s), d = De(a * a), f = De(n * d), l = De(o * u), g = De(De(r * a) * d), b = De(De(i * s) * u);
    return f === l && g === b;
  }
  negate() {
    return new nn(this.x, De(-this.y), this.z);
  }
  double() {
    const { x: t, y: n, z: r } = this, s = De(t * t), o = De(n * n), i = De(o * o), a = t + o, u = De(oi * (De(a * a) - s - i)), d = De(Bc * s), f = De(d * d), l = De(f - oi * u), g = De(d * (u - l) - fg * i), b = De(oi * n * r);
    return new nn(l, g, b);
  }
  add(t) {
    gg(t);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: a } = t;
    if (o === Jt || i === Jt)
      return this;
    if (n === Jt || r === Jt)
      return t;
    const u = De(s * s), d = De(a * a), f = De(n * d), l = De(o * u), g = De(De(r * a) * d), b = De(De(i * s) * u), k = De(l - f), y = De(b - g);
    if (k === Jt)
      return y === Jt ? this.double() : nn.ZERO;
    const L = De(k * k), U = De(k * L), j = De(f * L), A = De(y * y - U - oi * j), E = De(y * (j - A) - g * U), M = De(s * a * k);
    return new nn(A, E, M);
  }
  subtract(t) {
    return this.add(t.negate());
  }
  multiplyUnsafe(t) {
    const n = nn.ZERO;
    if (typeof t == "bigint" && t === Jt)
      return n;
    let r = wg(t);
    if (r === vn)
      return this;
    if (!ml) {
      let l = n, g = this;
      for (; r > Jt; )
        r & vn && (l = l.add(g)), g = g.double(), r >>= vn;
      return l;
    }
    let { k1neg: s, k1: o, k2neg: i, k2: a } = yl.splitScalar(r), u = n, d = n, f = this;
    for (; o > Jt || a > Jt; )
      o & vn && (u = u.add(f)), a & vn && (d = d.add(f)), f = f.double(), o >>= vn, a >>= vn;
    return s && (u = u.negate()), i && (d = d.negate()), d = new nn(De(d.x * yl.beta), d.y, d.z), u.add(d);
  }
  precomputeWindow(t) {
    const n = ml ? 128 / t + 1 : 256 / t + 1, r = [];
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
    !n && this.equals(nn.BASE) && (n = Dt.BASE);
    const r = n && n._WINDOW_SIZE || 1;
    if (256 % r)
      throw new Error("Point#wNAF: Invalid precomputation window, must be power of 2");
    let s = n && Df.get(n);
    s || (s = this.precomputeWindow(r), n && r !== 1 && (s = nn.normalizeZ(s), Df.set(n, s)));
    let o = nn.ZERO, i = nn.BASE;
    const a = 1 + (ml ? 128 / r : 256 / r), u = 2 ** (r - 1), d = BigInt(2 ** r - 1), f = 2 ** r, l = BigInt(r);
    for (let g = 0; g < a; g++) {
      const b = g * u;
      let k = Number(t & d);
      t >>= l, k > u && (k -= f, t += vn);
      const y = b, L = b + Math.abs(k) - 1, U = g % 2 !== 0, j = k < 0;
      k === 0 ? i = i.add(wl(U, s[y])) : o = o.add(wl(j, s[L]));
    }
    return { p: o, f: i };
  }
  multiply(t, n) {
    let r = wg(t), s, o;
    if (ml) {
      const { k1neg: i, k1: a, k2neg: u, k2: d } = yl.splitScalar(r);
      let { p: f, f: l } = this.wNAF(a, n), { p: g, f: b } = this.wNAF(d, n);
      f = wl(i, f), g = wl(u, g), g = new nn(De(g.x * yl.beta), g.y, g.z), s = f.add(g), o = l.add(b);
    } else {
      const { p: i, f: a } = this.wNAF(r, n);
      s = i, o = a;
    }
    return nn.normalizeZ([s, o])[0];
  }
  toAffine(t) {
    const { x: n, y: r, z: s } = this, o = this.equals(nn.ZERO);
    t == null && (t = o ? fg : lc(s));
    const i = t, a = De(i * i), u = De(a * i), d = De(n * a), f = De(r * u), l = De(s * i);
    if (o)
      return Dt.ZERO;
    if (l !== vn)
      throw new Error("invZ was invalid");
    return new Dt(d, f);
  }
}
nn.BASE = new nn(ln.Gx, ln.Gy, vn);
nn.ZERO = new nn(Jt, vn, Jt);
function wl(e, t) {
  const n = t.negate();
  return e ? n : t;
}
const Df = /* @__PURE__ */ new WeakMap();
class Dt {
  constructor(t, n) {
    this.x = t, this.y = n;
  }
  _setWindowSize(t) {
    this._WINDOW_SIZE = t, Df.delete(this);
  }
  hasEvenY() {
    return this.y % oi === Jt;
  }
  static fromCompressedHex(t) {
    const n = t.length === 32, r = Zr(n ? t : t.subarray(1));
    if (!au(r))
      throw new Error("Point is not on curve");
    const s = pg(r);
    let o = xk(s);
    const i = (o & vn) === vn;
    n ? i && (o = De(-o)) : (t[0] & 1) === 1 !== i && (o = De(-o));
    const a = new Dt(r, o);
    return a.assertValidity(), a;
  }
  static fromUncompressedHex(t) {
    const n = Zr(t.subarray(1, Eo + 1)), r = Zr(t.subarray(Eo + 1, Eo * 2 + 1)), s = new Dt(n, r);
    return s.assertValidity(), s;
  }
  static fromHex(t) {
    const n = qo(t), r = n.length, s = n[0];
    if (r === Eo)
      return this.fromCompressedHex(n);
    if (r === wu && (s === 2 || s === 3))
      return this.fromCompressedHex(n);
    if (r === bu && s === 4)
      return this.fromUncompressedHex(n);
    throw new Error(`Point.fromHex: received invalid point. Expected 32-${wu} compressed bytes or ${bu} uncompressed bytes, not ${r}`);
  }
  static fromPrivateKey(t) {
    return Dt.BASE.multiply(qi(t));
  }
  static fromSignature(t, n, r) {
    const { r: s, s: o } = zw(n);
    if (![0, 1, 2, 3].includes(r))
      throw new Error("Cannot recover: invalid recovery bit");
    const i = Qh(qo(t)), { n: a } = ln, u = r === 2 || r === 3 ? s + a : s, d = lc(u, a), f = De(-i * d, a), l = De(o * d, a), g = r & 1 ? "03" : "02", b = Dt.fromHex(g + ci(u)), k = Dt.BASE.multiplyAndAddUnsafe(b, f, l);
    if (!k)
      throw new Error("Cannot recover signature: point at infinify");
    return k.assertValidity(), k;
  }
  toRawBytes(t = !1) {
    return li(this.toHex(t));
  }
  toHex(t = !1) {
    const n = ci(this.x);
    return t ? `${this.hasEvenY() ? "02" : "03"}${n}` : `04${n}${ci(this.y)}`;
  }
  toHexX() {
    return this.toHex(!0).slice(2);
  }
  toRawX() {
    return this.toRawBytes(!0).slice(1);
  }
  assertValidity() {
    const t = "Point is not on elliptic curve", { x: n, y: r } = this;
    if (!au(n) || !au(r))
      throw new Error(t);
    const s = De(r * r), o = pg(n);
    if (De(s - o) !== Jt)
      throw new Error(t);
  }
  equals(t) {
    return this.x === t.x && this.y === t.y;
  }
  negate() {
    return new Dt(this.x, De(-this.y));
  }
  double() {
    return nn.fromAffine(this).double().toAffine();
  }
  add(t) {
    return nn.fromAffine(this).add(nn.fromAffine(t)).toAffine();
  }
  subtract(t) {
    return this.add(t.negate());
  }
  multiply(t) {
    return nn.fromAffine(this).multiply(t, this).toAffine();
  }
  multiplyAndAddUnsafe(t, n, r) {
    const s = nn.fromAffine(this), o = n === Jt || n === vn || this !== Dt.BASE ? s.multiplyUnsafe(n) : s.multiply(n), i = nn.fromAffine(t).multiplyUnsafe(r), a = o.add(i);
    return a.equals(nn.ZERO) ? void 0 : a.toAffine();
  }
}
Dt.BASE = new Dt(ln.Gx, ln.Gy);
Dt.ZERO = new Dt(Jt, Jt);
function yg(e) {
  return Number.parseInt(e[0], 16) >= 8 ? "00" + e : e;
}
function mg(e) {
  if (e.length < 2 || e[0] !== 2)
    throw new Error(`Invalid signature integer tag: ${Ga(e)}`);
  const t = e[1], n = e.subarray(2, t + 2);
  if (!t || n.length !== t)
    throw new Error("Invalid signature integer: wrong length");
  if (n[0] === 0 && n[1] <= 127)
    throw new Error("Invalid signature integer: trailing length");
  return { data: Zr(n), left: e.subarray(t + 2) };
}
function wk(e) {
  if (e.length < 2 || e[0] != 48)
    throw new Error(`Invalid signature tag: ${Ga(e)}`);
  if (e[1] !== e.length - 2)
    throw new Error("Invalid signature: incorrect length");
  const { data: t, left: n } = mg(e.subarray(2)), { data: r, left: s } = mg(n);
  if (s.length)
    throw new Error(`Invalid signature: left bytes after parsing: ${Ga(s)}`);
  return { r: t, s: r };
}
class Jr {
  constructor(t, n) {
    this.r = t, this.s = n, this.assertValidity();
  }
  static fromCompact(t) {
    const n = t instanceof Uint8Array, r = "Signature.fromCompact";
    if (typeof t != "string" && !n)
      throw new TypeError(`${r}: Expected string or Uint8Array`);
    const s = n ? Ga(t) : t;
    if (s.length !== 128)
      throw new Error(`${r}: Expected 64-byte hex`);
    return new Jr(Su(s.slice(0, 64)), Su(s.slice(64, 128)));
  }
  static fromDER(t) {
    const n = t instanceof Uint8Array;
    if (typeof t != "string" && !n)
      throw new TypeError("Signature.fromDER: Expected string or Uint8Array");
    const { r, s } = wk(n ? t : li(t));
    return new Jr(r, s);
  }
  static fromHex(t) {
    return this.fromDER(t);
  }
  assertValidity() {
    const { r: t, s: n } = this;
    if (!Ka(t))
      throw new Error("Invalid Signature: r must be 0 < r < n");
    if (!Ka(n))
      throw new Error("Invalid Signature: s must be 0 < s < n");
  }
  hasHighS() {
    const t = ln.n >> vn;
    return this.s > t;
  }
  normalizeS() {
    return this.hasHighS() ? new Jr(this.r, De(-this.s, ln.n)) : this;
  }
  toDERRawBytes() {
    return li(this.toDERHex());
  }
  toDERHex() {
    const t = yg(kc(this.s)), n = yg(kc(this.r)), r = t.length / 2, s = n.length / 2, o = kc(r), i = kc(s);
    return `30${kc(s + r + 4)}02${i}${n}02${o}${t}`;
  }
  toRawBytes() {
    return this.toDERRawBytes();
  }
  toHex() {
    return this.toDERHex();
  }
  toCompactRawBytes() {
    return li(this.toCompactHex());
  }
  toCompactHex() {
    return ci(this.r) + ci(this.s);
  }
}
function ni(...e) {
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
const bk = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Ga(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Expected Uint8Array");
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += bk[e[n]];
  return t;
}
const Sk = BigInt("0x10000000000000000000000000000000000000000000000000000000000000000");
function ci(e) {
  if (typeof e != "bigint")
    throw new Error("Expected bigint");
  if (!(Jt <= e && e < Sk))
    throw new Error("Expected number 0 <= n < 2^256");
  return e.toString(16).padStart(64, "0");
}
function qa(e) {
  const t = li(ci(e));
  if (t.length !== 32)
    throw new Error("Error: expected 32 bytes");
  return t;
}
function kc(e) {
  const t = e.toString(16);
  return t.length & 1 ? `0${t}` : t;
}
function Su(e) {
  if (typeof e != "string")
    throw new TypeError("hexToNumber: expected string, got " + typeof e);
  return BigInt(`0x${e}`);
}
function li(e) {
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
function Zr(e) {
  return Su(Ga(e));
}
function qo(e) {
  return e instanceof Uint8Array ? Uint8Array.from(e) : li(e);
}
function wg(e) {
  if (typeof e == "number" && Number.isSafeInteger(e) && e > 0)
    return BigInt(e);
  if (typeof e == "bigint" && Ka(e))
    return e;
  throw new TypeError("Expected valid private scalar: 0 < scalar < curve.n");
}
function De(e, t = ln.P) {
  const n = e % t;
  return n >= Jt ? n : t + n;
}
function ro(e, t) {
  const { P: n } = ln;
  let r = e;
  for (; t-- > Jt; )
    r *= r, r %= n;
  return r;
}
function xk(e) {
  const { P: t } = ln, n = BigInt(6), r = BigInt(11), s = BigInt(22), o = BigInt(23), i = BigInt(44), a = BigInt(88), u = e * e * e % t, d = u * u * e % t, f = ro(d, Bc) * d % t, l = ro(f, Bc) * d % t, g = ro(l, oi) * u % t, b = ro(g, r) * g % t, k = ro(b, s) * b % t, y = ro(k, i) * k % t, L = ro(y, a) * y % t, U = ro(L, i) * k % t, j = ro(U, Bc) * d % t, A = ro(j, o) * b % t, E = ro(A, n) * u % t, M = ro(E, oi);
  if (M * M % t !== e)
    throw new Error("Cannot find square root");
  return M;
}
function lc(e, t = ln.P) {
  if (e === Jt || t <= Jt)
    throw new Error(`invert: expected positive integers, got n=${e} mod=${t}`);
  let n = De(e, t), r = t, s = Jt, o = vn;
  for (; n !== Jt; ) {
    const a = r / n, u = r % n, d = s - o * a;
    r = n, n = u, s = o, o = d;
  }
  if (r !== vn)
    throw new Error("invert: does not exist");
  return De(s, t);
}
function kk(e, t = ln.P) {
  const n = new Array(e.length), r = e.reduce((o, i, a) => i === Jt ? o : (n[a] = o, De(o * i, t)), vn), s = lc(r, t);
  return e.reduceRight((o, i, a) => i === Jt ? o : (n[a] = De(o * n[a], t), De(o * i, t)), s), n;
}
function vk(e) {
  const t = e.length * 8 - Gi * 8, n = Zr(e);
  return t > 0 ? n >> BigInt(t) : n;
}
function Qh(e, t = !1) {
  const n = vk(e);
  if (t)
    return n;
  const { n: r } = ln;
  return n >= r ? n - r : n;
}
let ja, _c;
class jw {
  constructor(t, n) {
    if (this.hashLen = t, this.qByteLen = n, typeof t != "number" || t < 2)
      throw new Error("hashLen must be a number");
    if (typeof n != "number" || n < 2)
      throw new Error("qByteLen must be a number");
    this.v = new Uint8Array(t).fill(1), this.k = new Uint8Array(t).fill(0), this.counter = 0;
  }
  hmac(...t) {
    return Dn.hmacSha256(this.k, ...t);
  }
  hmacSync(...t) {
    return _c(this.k, ...t);
  }
  checkSync() {
    if (typeof _c != "function")
      throw new Zh("hmacSha256Sync needs to be set");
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
    return ni(...n);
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
    return ni(...n);
  }
}
function Ka(e) {
  return Jt < e && e < ln.n;
}
function au(e) {
  return Jt < e && e < ln.P;
}
function Rw(e, t, n, r = !0) {
  const { n: s } = ln, o = Qh(e, !0);
  if (!Ka(o))
    return;
  const i = lc(o, s), a = Dt.BASE.multiply(o), u = De(a.x, s);
  if (u === Jt)
    return;
  const d = De(i * De(t + n * u, s), s);
  if (d === Jt)
    return;
  let f = new Jr(u, d), l = (a.x === f.r ? 0 : 2) | Number(a.y & vn);
  return r && f.hasHighS() && (f = f.normalizeS(), l ^= 1), { sig: f, recovery: l };
}
function qi(e) {
  let t;
  if (typeof e == "bigint")
    t = e;
  else if (typeof e == "number" && Number.isSafeInteger(e) && e > 0)
    t = BigInt(e);
  else if (typeof e == "string") {
    if (e.length !== 2 * Gi)
      throw new Error("Expected 32 bytes of private key");
    t = Su(e);
  } else if (e instanceof Uint8Array) {
    if (e.length !== Gi)
      throw new Error("Expected 32 bytes of private key");
    t = Zr(e);
  } else
    throw new TypeError("Expected valid private key");
  if (!Ka(t))
    throw new Error("Expected private key: 0 < key < n");
  return t;
}
function ep(e) {
  return e instanceof Dt ? (e.assertValidity(), e) : Dt.fromHex(e);
}
function zw(e) {
  if (e instanceof Jr)
    return e.assertValidity(), e;
  try {
    return Jr.fromDER(e);
  } catch {
    return Jr.fromCompact(e);
  }
}
function nl(e, t = !1) {
  return Dt.fromPrivateKey(e).toRawBytes(t);
}
function Ak(e, t, n, r = !1) {
  return Dt.fromSignature(e, t, n).toRawBytes(r);
}
function bg(e) {
  const t = e instanceof Uint8Array, n = typeof e == "string", r = (t || n) && e.length;
  return t ? r === wu || r === bu : n ? r === wu * 2 || r === bu * 2 : e instanceof Dt;
}
function tp(e, t, n = !1) {
  if (bg(e))
    throw new TypeError("getSharedSecret: first arg must be private key");
  if (!bg(t))
    throw new TypeError("getSharedSecret: second arg must be public key");
  const r = ep(t);
  return r.assertValidity(), r.multiply(qi(e)).toRawBytes(n);
}
function Vw(e) {
  const t = e.length > Eo ? e.slice(0, Eo) : e;
  return Zr(t);
}
function Ek(e) {
  const t = Vw(e), n = De(t, ln.n);
  return Xw(n < Jt ? t : n);
}
function Xw(e) {
  return qa(e);
}
function Gw(e, t, n) {
  if (e == null)
    throw new Error(`sign: expected valid message hash, not "${e}"`);
  const r = qo(e), s = qi(t), o = [Xw(s), Ek(r)];
  if (n != null) {
    n === !0 && (n = Dn.randomBytes(Eo));
    const u = qo(n);
    if (u.length !== Eo)
      throw new Error(`sign: Expected ${Eo} bytes of extra data`);
    o.push(u);
  }
  const i = ni(...o), a = Vw(r);
  return { seed: i, m: a, d: s };
}
function qw(e, t) {
  const { sig: n, recovery: r } = e, { der: s, recovered: o } = Object.assign({ canonical: !0, der: !0 }, t), i = s ? n.toDERRawBytes() : n.toCompactRawBytes();
  return o ? [i, r] : i;
}
async function $k(e, t, n = {}) {
  const { seed: r, m: s, d: o } = Gw(e, t, n.extraEntropy), i = new jw(Fw, Gi);
  await i.reseed(r);
  let a;
  for (; !(a = Rw(await i.generate(), s, o, n.canonical)); )
    await i.reseed();
  return qw(a, n);
}
function Wu(e, t, n = {}) {
  const { seed: r, m: s, d: o } = Gw(e, t, n.extraEntropy), i = new jw(Fw, Gi);
  i.reseedSync(r);
  let a;
  for (; !(a = Rw(i.generateSync(), s, o, n.canonical)); )
    i.reseedSync();
  return qw(a, n);
}
const Ik = { strict: !0 };
function Ck(e, t, n, r = Ik) {
  let s;
  try {
    s = zw(e), t = qo(t);
  } catch {
    return !1;
  }
  const { r: o, s: i } = s;
  if (r.strict && s.hasHighS())
    return !1;
  const a = Qh(t);
  let u;
  try {
    u = ep(n);
  } catch {
    return !1;
  }
  const { n: d } = ln, f = lc(i, d), l = De(a * f, d), g = De(o * f, d), b = Dt.BASE.multiplyAndAddUnsafe(u, l, g);
  return b ? De(b.x, d) === o : !1;
}
function xu(e) {
  return De(Zr(e), ln.n);
}
class Ya {
  constructor(t, n) {
    this.r = t, this.s = n, this.assertValidity();
  }
  static fromHex(t) {
    const n = qo(t);
    if (n.length !== 64)
      throw new TypeError(`SchnorrSignature.fromHex: expected 64 bytes, not ${n.length}`);
    const r = Zr(n.subarray(0, 32)), s = Zr(n.subarray(32, 64));
    return new Ya(r, s);
  }
  assertValidity() {
    const { r: t, s: n } = this;
    if (!au(t) || !Ka(n))
      throw new Error("Invalid signature");
  }
  toHex() {
    return ci(this.r) + ci(this.s);
  }
  toRawBytes() {
    return li(this.toHex());
  }
}
function Lk(e) {
  return Dt.fromPrivateKey(e).toRawX();
}
class Kw {
  constructor(t, n, r = Dn.randomBytes()) {
    if (t == null)
      throw new TypeError(`sign: Expected valid message, not "${t}"`);
    this.m = qo(t);
    const { x: s, scalar: o } = this.getScalar(qi(n));
    if (this.px = s, this.d = o, this.rand = qo(r), this.rand.length !== 32)
      throw new TypeError("sign: Expected 32 bytes of aux randomness");
  }
  getScalar(t) {
    const n = Dt.fromPrivateKey(t), r = n.hasEvenY() ? t : ln.n - t;
    return { point: n, scalar: r, x: n.toRawX() };
  }
  initNonce(t, n) {
    return qa(t ^ Zr(n));
  }
  finalizeNonce(t) {
    const n = De(Zr(t), ln.n);
    if (n === Jt)
      throw new Error("sign: Creation of signature failed. k is zero");
    const { point: r, x: s, scalar: o } = this.getScalar(n);
    return { R: r, rx: s, k: o };
  }
  finalizeSig(t, n, r, s) {
    return new Ya(t.x, De(n + r * s, ln.n)).toRawBytes();
  }
  error() {
    throw new Error("sign: Invalid signature produced");
  }
  async calc() {
    const { m: t, d: n, px: r, rand: s } = this, o = Dn.taggedHash, i = this.initNonce(n, await o(ei.aux, s)), { R: a, rx: u, k: d } = this.finalizeNonce(await o(ei.nonce, i, r, t)), f = xu(await o(ei.challenge, u, r, t)), l = this.finalizeSig(a, d, f, n);
    return await Jw(l, t, r) || this.error(), l;
  }
  calcSync() {
    const { m: t, d: n, px: r, rand: s } = this, o = Dn.taggedHashSync, i = this.initNonce(n, o(ei.aux, s)), { R: a, rx: u, k: d } = this.finalizeNonce(o(ei.nonce, i, r, t)), f = xu(o(ei.challenge, u, r, t)), l = this.finalizeSig(a, d, f, n);
    return Zw(l, t, r) || this.error(), l;
  }
}
async function Tk(e, t, n) {
  return new Kw(e, t, n).calc();
}
function Nk(e, t, n) {
  return new Kw(e, t, n).calcSync();
}
function Yw(e, t, n) {
  const r = e instanceof Ya, s = r ? e : Ya.fromHex(e);
  return r && s.assertValidity(), {
    ...s,
    m: qo(t),
    P: ep(n)
  };
}
function Ww(e, t, n, r) {
  const s = Dt.BASE.multiplyAndAddUnsafe(t, qi(n), De(-r, ln.n));
  return !(!s || !s.hasEvenY() || s.x !== e);
}
async function Jw(e, t, n) {
  try {
    const { r, s, m: o, P: i } = Yw(e, t, n), a = xu(await Dn.taggedHash(ei.challenge, qa(r), i.toRawX(), o));
    return Ww(r, i, s, a);
  } catch {
    return !1;
  }
}
function Zw(e, t, n) {
  try {
    const { r, s, m: o, P: i } = Yw(e, t, n), a = xu(Dn.taggedHashSync(ei.challenge, qa(r), i.toRawX(), o));
    return Ww(r, i, s, a);
  } catch (r) {
    if (r instanceof Zh)
      throw r;
    return !1;
  }
}
const Bk = {
  Signature: Ya,
  getPublicKey: Lk,
  sign: Tk,
  verify: Jw,
  signSync: Nk,
  verifySync: Zw
};
Dt.BASE._setWindowSize(8);
const Rr = {
  node: Dw,
  web: typeof self == "object" && "crypto" in self ? self.crypto : void 0
}, ei = {
  challenge: "BIP0340/challenge",
  aux: "BIP0340/aux",
  nonce: "BIP0340/nonce"
}, bl = {}, Dn = {
  bytesToHex: Ga,
  hexToBytes: li,
  concatBytes: ni,
  mod: De,
  invert: lc,
  isValidPrivateKey(e) {
    try {
      return qi(e), !0;
    } catch {
      return !1;
    }
  },
  _bigintTo32Bytes: qa,
  _normalizePrivateKey: qi,
  hashToPrivateKey: (e) => {
    e = qo(e);
    const t = Gi + 8;
    if (e.length < t || e.length > 1024)
      throw new Error("Expected valid bytes of private key as per FIPS 186");
    const n = De(Zr(e), ln.n - vn) + vn;
    return qa(n);
  },
  randomBytes: (e = 32) => {
    if (Rr.web)
      return Rr.web.getRandomValues(new Uint8Array(e));
    if (Rr.node) {
      const { randomBytes: t } = Rr.node;
      return Uint8Array.from(t(e));
    } else
      throw new Error("The environment doesn't have randomBytes function");
  },
  randomPrivateKey: () => Dn.hashToPrivateKey(Dn.randomBytes(Gi + 8)),
  precompute(e = 8, t = Dt.BASE) {
    const n = t === Dt.BASE ? t : new Dt(t.x, t.y);
    return n._setWindowSize(e), n.multiply(Bc), n;
  },
  sha256: async (...e) => {
    if (Rr.web) {
      const t = await Rr.web.subtle.digest("SHA-256", ni(...e));
      return new Uint8Array(t);
    } else if (Rr.node) {
      const { createHash: t } = Rr.node, n = t("sha256");
      return e.forEach((r) => n.update(r)), Uint8Array.from(n.digest());
    } else
      throw new Error("The environment doesn't have sha256 function");
  },
  hmacSha256: async (e, ...t) => {
    if (Rr.web) {
      const n = await Rr.web.subtle.importKey("raw", e, { name: "HMAC", hash: { name: "SHA-256" } }, !1, ["sign"]), r = ni(...t), s = await Rr.web.subtle.sign("HMAC", n, r);
      return new Uint8Array(s);
    } else if (Rr.node) {
      const { createHmac: n } = Rr.node, r = n("sha256", e);
      return t.forEach((s) => r.update(s)), Uint8Array.from(r.digest());
    } else
      throw new Error("The environment doesn't have hmac-sha256 function");
  },
  sha256Sync: void 0,
  hmacSha256Sync: void 0,
  taggedHash: async (e, ...t) => {
    let n = bl[e];
    if (n === void 0) {
      const r = await Dn.sha256(Uint8Array.from(e, (s) => s.charCodeAt(0)));
      n = ni(r, r), bl[e] = n;
    }
    return Dn.sha256(n, ...t);
  },
  taggedHashSync: (e, ...t) => {
    if (typeof ja != "function")
      throw new Zh("sha256Sync is undefined, you need to set it");
    let n = bl[e];
    if (n === void 0) {
      const r = ja(Uint8Array.from(e, (s) => s.charCodeAt(0)));
      n = ni(r, r), bl[e] = n;
    }
    return ja(n, ...t);
  },
  _JacobianPoint: nn
};
Object.defineProperties(Dn, {
  sha256Sync: {
    configurable: !1,
    get() {
      return ja;
    },
    set(e) {
      ja || (ja = e);
    }
  },
  hmacSha256Sync: {
    configurable: !1,
    get() {
      return _c;
    },
    set(e) {
      _c || (_c = e);
    }
  }
});
const _k = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CURVE: ln,
  Point: Dt,
  Signature: Jr,
  getPublicKey: nl,
  getSharedSecret: tp,
  recoverPublicKey: Ak,
  schnorr: Bk,
  sign: $k,
  signSync: Wu,
  utils: Dn,
  verify: Ck
}, Symbol.toStringTag, { value: "Module" }));
var rl = {};
rl.byteLength = Uk;
var Mk = rl.toByteArray = Fk, Pk = rl.fromByteArray = zk, Fo = [], so = [], Hk = typeof Uint8Array < "u" ? Uint8Array : Array, Fd = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var Ea = 0, Ok = Fd.length; Ea < Ok; ++Ea)
  Fo[Ea] = Fd[Ea], so[Fd.charCodeAt(Ea)] = Ea;
so[45] = 62;
so[95] = 63;
function Qw(e) {
  var t = e.length;
  if (t % 4 > 0)
    throw new Error("Invalid string. Length must be a multiple of 4");
  var n = e.indexOf("=");
  n === -1 && (n = t);
  var r = n === t ? 0 : 4 - n % 4;
  return [n, r];
}
function Uk(e) {
  var t = Qw(e), n = t[0], r = t[1];
  return (n + r) * 3 / 4 - r;
}
function Dk(e, t, n) {
  return (t + n) * 3 / 4 - n;
}
function Fk(e) {
  var t, n = Qw(e), r = n[0], s = n[1], o = new Hk(Dk(e, r, s)), i = 0, a = s > 0 ? r - 4 : r, u;
  for (u = 0; u < a; u += 4)
    t = so[e.charCodeAt(u)] << 18 | so[e.charCodeAt(u + 1)] << 12 | so[e.charCodeAt(u + 2)] << 6 | so[e.charCodeAt(u + 3)], o[i++] = t >> 16 & 255, o[i++] = t >> 8 & 255, o[i++] = t & 255;
  return s === 2 && (t = so[e.charCodeAt(u)] << 2 | so[e.charCodeAt(u + 1)] >> 4, o[i++] = t & 255), s === 1 && (t = so[e.charCodeAt(u)] << 10 | so[e.charCodeAt(u + 1)] << 4 | so[e.charCodeAt(u + 2)] >> 2, o[i++] = t >> 8 & 255, o[i++] = t & 255), o;
}
function jk(e) {
  return Fo[e >> 18 & 63] + Fo[e >> 12 & 63] + Fo[e >> 6 & 63] + Fo[e & 63];
}
function Rk(e, t, n) {
  for (var r, s = [], o = t; o < n; o += 3)
    r = (e[o] << 16 & 16711680) + (e[o + 1] << 8 & 65280) + (e[o + 2] & 255), s.push(jk(r));
  return s.join("");
}
function zk(e) {
  for (var t, n = e.length, r = n % 3, s = [], o = 16383, i = 0, a = n - r; i < a; i += o)
    s.push(Rk(e, i, i + o > a ? a : i + o));
  return r === 1 ? (t = e[n - 1], s.push(
    Fo[t >> 2] + Fo[t << 4 & 63] + "=="
  )) : r === 2 && (t = (e[n - 2] << 8) + e[n - 1], s.push(
    Fo[t >> 10] + Fo[t >> 4 & 63] + Fo[t << 2 & 63] + "="
  )), s.join("");
}
function Vk() {
  return typeof crypto < "u" && typeof crypto.subtle < "u";
}
const Xk = 'Crypto lib not found. Either the WebCrypto "crypto.subtle" or Node.js "crypto" module must be available.';
async function Gk() {
  if (Vk())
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
    throw new Error(Xk);
  }
}
class qk {
  constructor(t, n) {
    this.createCipher = t, this.createDecipher = n;
  }
  async encrypt(t, n, r, s) {
    if (t !== "aes-128-cbc" && t !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${t}"`);
    const o = this.createCipher(t, n, r), i = new Uint8Array(Go(o.update(s), o.final()));
    return Promise.resolve(i);
  }
  async decrypt(t, n, r, s) {
    if (t !== "aes-128-cbc" && t !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${t}"`);
    const o = this.createDecipher(t, n, r), i = new Uint8Array(Go(o.update(s), o.final()));
    return Promise.resolve(i);
  }
}
class Kk {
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
    const a = await this.subtleCrypto.importKey("raw", n, { name: o, length: i }, !1, ["encrypt"]), u = await this.subtleCrypto.encrypt({ name: o, iv: r }, a, s);
    return new Uint8Array(u);
  }
  async decrypt(t, n, r, s) {
    let o, i;
    if (t === "aes-128-cbc")
      o = "AES-CBC", i = 128;
    else if (t === "aes-256-cbc")
      o = "AES-CBC", i = 256;
    else
      throw new Error(`Unsupported cipher algorithm "${t}"`);
    const a = await this.subtleCrypto.importKey("raw", n, { name: o, length: i }, !1, ["decrypt"]), u = await this.subtleCrypto.decrypt({ name: o, iv: r }, a, s);
    return new Uint8Array(u);
  }
}
async function eb() {
  const e = await Gk();
  return e.name === "subtleCrypto" ? new Kk(e.lib) : new qk(e.lib.createCipheriv, e.lib.createDecipheriv);
}
function Yk(e) {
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
  var i = e.length, a = e.charAt(0), u = Math.log(i) / Math.log(256), d = Math.log(256) / Math.log(i);
  function f(b) {
    if (b instanceof Uint8Array || (ArrayBuffer.isView(b) ? b = new Uint8Array(b.buffer, b.byteOffset, b.byteLength) : Array.isArray(b) && (b = Uint8Array.from(b))), !(b instanceof Uint8Array))
      throw new TypeError("Expected Uint8Array");
    if (b.length === 0)
      return "";
    for (var k = 0, y = 0, L = 0, U = b.length; L !== U && b[L] === 0; )
      L++, k++;
    for (var j = (U - L) * d + 1 >>> 0, A = new Uint8Array(j); L !== U; ) {
      for (var E = b[L], M = 0, Y = j - 1; (E !== 0 || M < y) && Y !== -1; Y--, M++)
        E += 256 * A[Y] >>> 0, A[Y] = E % i >>> 0, E = E / i >>> 0;
      if (E !== 0)
        throw new Error("Non-zero carry");
      y = M, L++;
    }
    for (var re = j - y; re !== j && A[re] === 0; )
      re++;
    for (var q = a.repeat(k); re < j; ++re)
      q += e.charAt(A[re]);
    return q;
  }
  function l(b) {
    if (typeof b != "string")
      throw new TypeError("Expected String");
    if (b.length === 0)
      return new Uint8Array();
    for (var k = 0, y = 0, L = 0; b[k] === a; )
      y++, k++;
    for (var U = (b.length - k) * u + 1 >>> 0, j = new Uint8Array(U); b[k]; ) {
      var A = b.charCodeAt(k);
      if (A > 255)
        return;
      var E = t[A];
      if (E === 255)
        return;
      for (var M = 0, Y = U - 1; (E !== 0 || M < L) && Y !== -1; Y--, M++)
        E += i * j[Y] >>> 0, j[Y] = E % 256 >>> 0, E = E / 256 >>> 0;
      if (E !== 0)
        throw new Error("Non-zero carry");
      L = M, k++;
    }
    for (var re = U - L; re !== U && j[re] === 0; )
      re++;
    for (var q = new Uint8Array(y + (U - re)), F = y; re !== U; )
      q[F++] = j[re++];
    return q;
  }
  function g(b) {
    var k = l(b);
    if (k)
      return k;
    throw new Error("Non-base" + i + " character");
  }
  return {
    encode: f,
    decodeUnsafe: l,
    decode: g
  };
}
var tb = Yk;
const Wk = tb, Jk = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var Zk = Wk(Jk);
const Qk = /* @__PURE__ */ Aw(Zk), ev = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), nb = Uint8Array.from({ length: 16 }, (e, t) => t), tv = nb.map((e) => (9 * e + 5) % 16);
let np = [nb], rp = [tv];
for (let e = 0; e < 4; e++)
  for (let t of [np, rp])
    t.push(t[e].map((n) => ev[n]));
const rb = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), nv = np.map((e, t) => e.map((n) => rb[t][n])), rv = rp.map((e, t) => e.map((n) => rb[t][n])), ov = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), sv = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Sl = (e, t) => e << t | e >>> 32 - t;
function Sg(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const xl = new Uint32Array(16);
let iv = class extends Jh {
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
      xl[b] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, u = a, d = this.h3 | 0, f = d, l = this.h4 | 0, g = l;
    for (let b = 0; b < 5; b++) {
      const k = 4 - b, y = ov[b], L = sv[b], U = np[b], j = rp[b], A = nv[b], E = rv[b];
      for (let M = 0; M < 16; M++) {
        const Y = Sl(r + Sg(b, o, a, d) + xl[U[M]] + y, A[M]) + l | 0;
        r = l, l = d, d = Sl(a, 10) | 0, a = o, o = Y;
      }
      for (let M = 0; M < 16; M++) {
        const Y = Sl(s + Sg(k, i, u, f) + xl[j[M]] + L, E[M]) + g | 0;
        s = g, g = f, f = Sl(u, 10) | 0, u = i, i = Y;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    xl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const av = ia(() => new iv());
function cv(e) {
  return av(e);
}
const kl = BigInt(2 ** 32 - 1), Ff = BigInt(32);
function ob(e, t = !1) {
  return t ? { h: Number(e & kl), l: Number(e >> Ff & kl) } : { h: Number(e >> Ff & kl) | 0, l: Number(e & kl) | 0 };
}
function lv(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = ob(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const uv = (e, t) => BigInt(e >>> 0) << Ff | BigInt(t >>> 0), dv = (e, t, n) => e >>> n, fv = (e, t, n) => e << 32 - n | t >>> n, hv = (e, t, n) => e >>> n | t << 32 - n, pv = (e, t, n) => e << 32 - n | t >>> n, gv = (e, t, n) => e << 64 - n | t >>> n - 32, yv = (e, t, n) => e >>> n - 32 | t << 64 - n, mv = (e, t) => t, wv = (e, t) => e, bv = (e, t, n) => e << n | t >>> 32 - n, Sv = (e, t, n) => t << n | e >>> 32 - n, xv = (e, t, n) => t << n - 32 | e >>> 64 - n, kv = (e, t, n) => e << n - 32 | t >>> 64 - n;
function vv(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const Av = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), Ev = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, $v = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), Iv = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, Cv = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), Lv = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Lt = {
  fromBig: ob,
  split: lv,
  toBig: uv,
  shrSH: dv,
  shrSL: fv,
  rotrSH: hv,
  rotrSL: pv,
  rotrBH: gv,
  rotrBL: yv,
  rotr32H: mv,
  rotr32L: wv,
  rotlSH: bv,
  rotlSL: Sv,
  rotlBH: xv,
  rotlBL: kv,
  add: vv,
  add3L: Av,
  add3H: Ev,
  add4L: $v,
  add4H: Iv,
  add5H: Lv,
  add5L: Cv
}, [Tv, Nv] = Lt.split([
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
].map((e) => BigInt(e))), Ts = new Uint32Array(80), Ns = new Uint32Array(80);
let Ju = class extends Jh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: u, Eh: d, El: f, Fh: l, Fl: g, Gh: b, Gl: k, Hh: y, Hl: L } = this;
    return [t, n, r, s, o, i, a, u, d, f, l, g, b, k, y, L];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u, d, f, l, g, b, k, y, L) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = k | 0, this.Hh = y | 0, this.Hl = L | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Ts[A] = t.getUint32(n), Ns[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const E = Ts[A - 15] | 0, M = Ns[A - 15] | 0, Y = Lt.rotrSH(E, M, 1) ^ Lt.rotrSH(E, M, 8) ^ Lt.shrSH(E, M, 7), re = Lt.rotrSL(E, M, 1) ^ Lt.rotrSL(E, M, 8) ^ Lt.shrSL(E, M, 7), q = Ts[A - 2] | 0, F = Ns[A - 2] | 0, S = Lt.rotrSH(q, F, 19) ^ Lt.rotrBH(q, F, 61) ^ Lt.shrSH(q, F, 6), P = Lt.rotrSL(q, F, 19) ^ Lt.rotrBL(q, F, 61) ^ Lt.shrSL(q, F, 6), K = Lt.add4L(re, P, Ns[A - 7], Ns[A - 16]), z = Lt.add4H(K, Y, S, Ts[A - 7], Ts[A - 16]);
      Ts[A] = z | 0, Ns[A] = K | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: u, Dh: d, Dl: f, Eh: l, El: g, Fh: b, Fl: k, Gh: y, Gl: L, Hh: U, Hl: j } = this;
    for (let A = 0; A < 80; A++) {
      const E = Lt.rotrSH(l, g, 14) ^ Lt.rotrSH(l, g, 18) ^ Lt.rotrBH(l, g, 41), M = Lt.rotrSL(l, g, 14) ^ Lt.rotrSL(l, g, 18) ^ Lt.rotrBL(l, g, 41), Y = l & b ^ ~l & y, re = g & k ^ ~g & L, q = Lt.add5L(j, M, re, Nv[A], Ns[A]), F = Lt.add5H(q, U, E, Y, Tv[A], Ts[A]), S = q | 0, P = Lt.rotrSH(r, s, 28) ^ Lt.rotrBH(r, s, 34) ^ Lt.rotrBH(r, s, 39), K = Lt.rotrSL(r, s, 28) ^ Lt.rotrBL(r, s, 34) ^ Lt.rotrBL(r, s, 39), z = r & o ^ r & a ^ o & a, te = s & i ^ s & u ^ i & u;
      U = y | 0, j = L | 0, y = b | 0, L = k | 0, b = l | 0, k = g | 0, { h: l, l: g } = Lt.add(d | 0, f | 0, F | 0, S | 0), d = a | 0, f = u | 0, a = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const W = Lt.add3L(S, K, te);
      r = Lt.add3H(W, F, P, z), s = W | 0;
    }
    ({ h: r, l: s } = Lt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Lt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: u } = Lt.add(this.Ch | 0, this.Cl | 0, a | 0, u | 0), { h: d, l: f } = Lt.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: l, l: g } = Lt.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: b, l: k } = Lt.add(this.Fh | 0, this.Fl | 0, b | 0, k | 0), { h: y, l: L } = Lt.add(this.Gh | 0, this.Gl | 0, y | 0, L | 0), { h: U, l: j } = Lt.add(this.Hh | 0, this.Hl | 0, U | 0, j | 0), this.set(r, s, o, i, a, u, d, f, l, g, b, k, y, L, U, j);
  }
  roundClean() {
    Ts.fill(0), Ns.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, Bv = class extends Ju {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, _v = class extends Ju {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, Mv = class extends Ju {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
const Pv = ia(() => new Ju());
ia(() => new Bv());
ia(() => new _v());
ia(() => new Mv());
function sb(e) {
  return Xa(e);
}
function Hv(e) {
  return Pv(e);
}
const Ov = 0;
Dn.hmacSha256Sync = (e, ...t) => {
  const n = Yu.create(Xa, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function Uv() {
  return it(Dn.randomPrivateKey());
}
function Dv(e) {
  const t = Xa(Xa(e));
  return Qk.encode(Go(e, t).slice(0, e.length + 4));
}
function Fv(e, t) {
  return Dv(Go(new Uint8Array([e]), t.slice(0, 20)));
}
function ib(e, t = Ov) {
  const n = typeof e == "string" ? Zt(e) : e, r = cv(sb(n));
  return Fv(t, r);
}
function ab(e) {
  const t = Yh(e);
  return it(nl(t.slice(0, 32), !0));
}
Dn.hmacSha256Sync = (e, ...t) => {
  const n = Yu.create(Xa, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
var ku;
(function(e) {
  e.InvalidFormat = "InvalidFormat", e.IsNotPoint = "IsNotPoint";
})(ku || (ku = {}));
async function jv(e, t, n) {
  return await (await eb()).encrypt("aes-256-cbc", t, e, n);
}
async function Rv(e, t, n) {
  return await (await eb()).decrypt("aes-256-cbc", t, e, n);
}
function cb(e, t) {
  return Yu(Xa, e, t);
}
function zv(e, t) {
  if (e.length !== t.length)
    return !1;
  let n = 0;
  for (let r = 0; r < e.length; r++)
    n |= e[r] ^ t[r];
  return n === 0;
}
function lb(e) {
  const t = Hv(e);
  return {
    encryptionKey: t.slice(0, 32),
    hmacKey: t.slice(32)
  };
}
function Vv(e) {
  return e.match(/^[0-9a-f]+$/i) !== null;
}
function Xv(e) {
  const t = {
    result: !1,
    reason_data: "Invalid public key format",
    reason: ku.InvalidFormat
  }, n = {
    result: !1,
    reason_data: "Public key is not a point",
    reason: ku.IsNotPoint
  };
  if (e.length !== 66 && e.length !== 130)
    return t;
  const r = e.slice(0, 2);
  if (e.length === 130 && r !== "04" || e.length === 66 && r !== "02" && r !== "03" || !Vv(e))
    return t;
  try {
    return Dt.fromHex(e).assertValidity(), {
      result: !0,
      reason_data: null,
      reason: null
    };
  } catch {
    return n;
  }
}
async function Gv(e, t, n, r) {
  const s = Xv(e);
  if (!s.result)
    throw s;
  const o = Dn.randomPrivateKey(), i = nl(o, !0);
  let a = tp(o, e, !0);
  a = a.slice(1);
  const u = lb(a), d = Dn.randomBytes(16), f = await jv(d, u.encryptionKey, t), l = Go(d, i, f), g = cb(u.hmacKey, l);
  let b;
  if (!r || r === "hex")
    b = it(f);
  else if (r === "base64")
    b = Pk(f);
  else
    throw new Error(`Unexpected cipherTextEncoding "${r}"`);
  const k = {
    iv: it(d),
    ephemeralPK: it(i),
    cipherText: b,
    mac: it(g),
    wasString: n
  };
  return r && r !== "hex" && (k.cipherTextEncoding = r), k;
}
async function ub(e, t) {
  if (!t.ephemeralPK)
    throw new cg("Unable to get public key from cipher object. You might be trying to decrypt an unencrypted object.");
  const n = t.ephemeralPK;
  let r = tp(e, n, !0);
  r = r.slice(1);
  const s = lb(r), o = Zt(t.iv);
  let i;
  if (!t.cipherTextEncoding || t.cipherTextEncoding === "hex")
    i = Zt(t.cipherText);
  else if (t.cipherTextEncoding === "base64")
    i = Mk(t.cipherText);
  else
    throw new Error(`Unexpected cipherTextEncoding "${t.cipherText}"`);
  const a = Go(o, Zt(n), i), u = cb(s.hmacKey, a), d = Zt(t.mac);
  if (!zv(d, u))
    throw new cg("Decryption failed: failure in MAC check");
  const f = await Rv(o, s.encryptionKey, i);
  return t.wasString ? tl(f) : f;
}
function qv(e, t) {
  const n = typeof t == "string" ? sa(t) : t, r = ab(e), s = sb(n), o = Wu(s, e);
  return {
    signature: it(o),
    publicKey: r
  };
}
async function Kv(e, t) {
  const n = Object.assign({}, t);
  let r;
  if (!n.publicKey) {
    if (!n.privateKey)
      throw new Error("Either public key or private key must be supplied for encryption.");
    n.publicKey = ab(n.privateKey);
  }
  const s = typeof n.wasString == "boolean" ? n.wasString : typeof e == "string", o = typeof e == "string" ? sa(e) : e, i = await Gv(n.publicKey, o, s, n.cipherTextEncoding);
  let a = JSON.stringify(i);
  if (n.sign) {
    typeof n.sign == "string" ? r = n.sign : r || (r = n.privateKey);
    const u = qv(r, a), d = {
      signature: u.signature,
      publicKey: u.publicKey,
      cipherText: a
    };
    a = JSON.stringify(d);
  }
  return a;
}
function Yv(e, t) {
  const n = Object.assign({}, t);
  if (!n.privateKey)
    throw new Error("Private key is required for decryption.");
  try {
    const r = JSON.parse(e);
    return ub(n.privateKey, r);
  } catch (r) {
    throw r instanceof SyntaxError ? new Error("Failed to parse encrypted content JSON. The content may not be encrypted. If using getFile, try passing { decrypt: false }.") : r;
  }
}
var lr = {}, Wa = {}, $r = {};
Object.defineProperty($r, "__esModule", { value: !0 });
$r.decode = $r.encode = $r.unescape = $r.escape = $r.pad = void 0;
const db = rl;
function op(e) {
  return `${e}${"=".repeat(4 - (e.length % 4 || 4))}`;
}
$r.pad = op;
function fb(e) {
  return e.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
$r.escape = fb;
function hb(e) {
  return op(e).replace(/-/g, "+").replace(/_/g, "/");
}
$r.unescape = hb;
function Wv(e) {
  return fb((0, db.fromByteArray)(new TextEncoder().encode(e)));
}
$r.encode = Wv;
function Jv(e) {
  return new TextDecoder().decode((0, db.toByteArray)(op(hb(e))));
}
$r.decode = Jv;
var Zu = {}, Qu = {}, pb = {}, ps = {}, ed = {};
Object.defineProperty(ed, "__esModule", { value: !0 });
ed.crypto = void 0;
ed.crypto = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
(function(e) {
  /*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
  Object.defineProperty(e, "__esModule", { value: !0 }), e.wrapXOFConstructorWithOpts = e.wrapConstructorWithOpts = e.wrapConstructor = e.Hash = e.nextTick = e.swap32IfBE = e.byteSwapIfBE = e.swap8IfBE = e.isLE = void 0, e.isBytes = n, e.anumber = r, e.abytes = s, e.ahash = o, e.aexists = i, e.aoutput = a, e.u8 = u, e.u32 = d, e.clean = f, e.createView = l, e.rotr = g, e.rotl = b, e.byteSwap = k, e.byteSwap32 = y, e.bytesToHex = j, e.hexToBytes = M, e.asyncLoop = re, e.utf8ToBytes = q, e.bytesToUtf8 = F, e.toBytes = S, e.kdfInputToBytes = P, e.concatBytes = K, e.checkOpts = z, e.createHasher = W, e.createOptHasher = ge, e.createXOFer = _e, e.randomBytes = He;
  const t = ed;
  function n(N) {
    return N instanceof Uint8Array || ArrayBuffer.isView(N) && N.constructor.name === "Uint8Array";
  }
  function r(N) {
    if (!Number.isSafeInteger(N) || N < 0)
      throw new Error("positive integer expected, got " + N);
  }
  function s(N, ...H) {
    if (!n(N))
      throw new Error("Uint8Array expected");
    if (H.length > 0 && !H.includes(N.length))
      throw new Error("Uint8Array expected of length " + H + ", got length=" + N.length);
  }
  function o(N) {
    if (typeof N != "function" || typeof N.create != "function")
      throw new Error("Hash should be wrapped by utils.createHasher");
    r(N.outputLen), r(N.blockLen);
  }
  function i(N, H = !0) {
    if (N.destroyed)
      throw new Error("Hash instance has been destroyed");
    if (H && N.finished)
      throw new Error("Hash#digest() has already been called");
  }
  function a(N, H) {
    s(N);
    const ae = H.outputLen;
    if (N.length < ae)
      throw new Error("digestInto() expects output buffer of length at least " + ae);
  }
  function u(N) {
    return new Uint8Array(N.buffer, N.byteOffset, N.byteLength);
  }
  function d(N) {
    return new Uint32Array(N.buffer, N.byteOffset, Math.floor(N.byteLength / 4));
  }
  function f(...N) {
    for (let H = 0; H < N.length; H++)
      N[H].fill(0);
  }
  function l(N) {
    return new DataView(N.buffer, N.byteOffset, N.byteLength);
  }
  function g(N, H) {
    return N << 32 - H | N >>> H;
  }
  function b(N, H) {
    return N << H | N >>> 32 - H >>> 0;
  }
  e.isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
  function k(N) {
    return N << 24 & 4278190080 | N << 8 & 16711680 | N >>> 8 & 65280 | N >>> 24 & 255;
  }
  e.swap8IfBE = e.isLE ? (N) => N : (N) => k(N), e.byteSwapIfBE = e.swap8IfBE;
  function y(N) {
    for (let H = 0; H < N.length; H++)
      N[H] = k(N[H]);
    return N;
  }
  e.swap32IfBE = e.isLE ? (N) => N : y;
  const L = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", U = /* @__PURE__ */ Array.from({ length: 256 }, (N, H) => H.toString(16).padStart(2, "0"));
  function j(N) {
    if (s(N), L)
      return N.toHex();
    let H = "";
    for (let ae = 0; ae < N.length; ae++)
      H += U[N[ae]];
    return H;
  }
  const A = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
  function E(N) {
    if (N >= A._0 && N <= A._9)
      return N - A._0;
    if (N >= A.A && N <= A.F)
      return N - (A.A - 10);
    if (N >= A.a && N <= A.f)
      return N - (A.a - 10);
  }
  function M(N) {
    if (typeof N != "string")
      throw new Error("hex string expected, got " + typeof N);
    if (L)
      return Uint8Array.fromHex(N);
    const H = N.length, ae = H / 2;
    if (H % 2)
      throw new Error("hex string expected, got unpadded hex of length " + H);
    const Ee = new Uint8Array(ae);
    for (let Ce = 0, Ne = 0; Ce < ae; Ce++, Ne += 2) {
      const pt = E(N.charCodeAt(Ne)), Qe = E(N.charCodeAt(Ne + 1));
      if (pt === void 0 || Qe === void 0) {
        const be = N[Ne] + N[Ne + 1];
        throw new Error('hex string expected, got non-hex character "' + be + '" at index ' + Ne);
      }
      Ee[Ce] = pt * 16 + Qe;
    }
    return Ee;
  }
  const Y = async () => {
  };
  e.nextTick = Y;
  async function re(N, H, ae) {
    let Ee = Date.now();
    for (let Ce = 0; Ce < N; Ce++) {
      ae(Ce);
      const Ne = Date.now() - Ee;
      Ne >= 0 && Ne < H || (await (0, e.nextTick)(), Ee += Ne);
    }
  }
  function q(N) {
    if (typeof N != "string")
      throw new Error("string expected");
    return new Uint8Array(new TextEncoder().encode(N));
  }
  function F(N) {
    return new TextDecoder().decode(N);
  }
  function S(N) {
    return typeof N == "string" && (N = q(N)), s(N), N;
  }
  function P(N) {
    return typeof N == "string" && (N = q(N)), s(N), N;
  }
  function K(...N) {
    let H = 0;
    for (let Ee = 0; Ee < N.length; Ee++) {
      const Ce = N[Ee];
      s(Ce), H += Ce.length;
    }
    const ae = new Uint8Array(H);
    for (let Ee = 0, Ce = 0; Ee < N.length; Ee++) {
      const Ne = N[Ee];
      ae.set(Ne, Ce), Ce += Ne.length;
    }
    return ae;
  }
  function z(N, H) {
    if (H !== void 0 && {}.toString.call(H) !== "[object Object]")
      throw new Error("options should be object or undefined");
    return Object.assign(N, H);
  }
  class te {
  }
  e.Hash = te;
  function W(N) {
    const H = (Ee) => N().update(S(Ee)).digest(), ae = N();
    return H.outputLen = ae.outputLen, H.blockLen = ae.blockLen, H.create = () => N(), H;
  }
  function ge(N) {
    const H = (Ee, Ce) => N(Ce).update(S(Ee)).digest(), ae = N({});
    return H.outputLen = ae.outputLen, H.blockLen = ae.blockLen, H.create = (Ee) => N(Ee), H;
  }
  function _e(N) {
    const H = (Ee, Ce) => N(Ce).update(S(Ee)).digest(), ae = N({});
    return H.outputLen = ae.outputLen, H.blockLen = ae.blockLen, H.create = (Ee) => N(Ee), H;
  }
  e.wrapConstructor = W, e.wrapConstructorWithOpts = ge, e.wrapXOFConstructorWithOpts = _e;
  function He(N = 32) {
    if (t.crypto && typeof t.crypto.getRandomValues == "function")
      return t.crypto.getRandomValues(new Uint8Array(N));
    if (t.crypto && typeof t.crypto.randomBytes == "function")
      return Uint8Array.from(t.crypto.randomBytes(N));
    throw new Error("crypto.getRandomValues must be defined");
  }
})(ps);
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.hmac = e.HMAC = void 0;
  const t = ps;
  class n extends t.Hash {
    constructor(o, i) {
      super(), this.finished = !1, this.destroyed = !1, (0, t.ahash)(o);
      const a = (0, t.toBytes)(i);
      if (this.iHash = o.create(), typeof this.iHash.update != "function")
        throw new Error("Expected instance of class which extends utils.Hash");
      this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
      const u = this.blockLen, d = new Uint8Array(u);
      d.set(a.length > u ? o.create().update(a).digest() : a);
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
      const { oHash: i, iHash: a, finished: u, destroyed: d, blockLen: f, outputLen: l } = this;
      return o = o, o.finished = u, o.destroyed = d, o.blockLen = f, o.outputLen = l, o.oHash = i._cloneInto(o.oHash), o.iHash = a._cloneInto(o.iHash), o;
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
})(pb);
var Yr = {}, pn = {}, Ir = {};
Object.defineProperty(Ir, "__esModule", { value: !0 });
Ir.SHA512_IV = Ir.SHA384_IV = Ir.SHA224_IV = Ir.SHA256_IV = Ir.HashMD = void 0;
Ir.setBigUint64 = gb;
Ir.Chi = Zv;
Ir.Maj = Qv;
const Mo = ps;
function gb(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
function Zv(e, t, n) {
  return e & t ^ ~e & n;
}
function Qv(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
let eA = class extends Mo.Hash {
  constructor(t, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(t), this.view = (0, Mo.createView)(this.buffer);
  }
  update(t) {
    (0, Mo.aexists)(this), t = (0, Mo.toBytes)(t), (0, Mo.abytes)(t);
    const { view: n, buffer: r, blockLen: s } = this, o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = (0, Mo.createView)(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    (0, Mo.aexists)(this), (0, Mo.aoutput)(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, (0, Mo.clean)(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    gb(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = (0, Mo.createView)(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      a.setUint32(4 * l, f[l], o);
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
Ir.HashMD = eA;
Ir.SHA256_IV = Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]);
Ir.SHA224_IV = Uint32Array.from([
  3238371032,
  914150663,
  812702999,
  4144912697,
  4290775857,
  1750603025,
  1694076839,
  3204075428
]);
Ir.SHA384_IV = Uint32Array.from([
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
Ir.SHA512_IV = Uint32Array.from([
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
var bt = {};
Object.defineProperty(bt, "__esModule", { value: !0 });
bt.toBig = bt.shrSL = bt.shrSH = bt.rotrSL = bt.rotrSH = bt.rotrBL = bt.rotrBH = bt.rotr32L = bt.rotr32H = bt.rotlSL = bt.rotlSH = bt.rotlBL = bt.rotlBH = bt.add5L = bt.add5H = bt.add4L = bt.add4H = bt.add3L = bt.add3H = void 0;
bt.add = Tb;
bt.fromBig = sp;
bt.split = yb;
const vl = /* @__PURE__ */ BigInt(2 ** 32 - 1), jf = /* @__PURE__ */ BigInt(32);
function sp(e, t = !1) {
  return t ? { h: Number(e & vl), l: Number(e >> jf & vl) } : { h: Number(e >> jf & vl) | 0, l: Number(e & vl) | 0 };
}
function yb(e, t = !1) {
  const n = e.length;
  let r = new Uint32Array(n), s = new Uint32Array(n);
  for (let o = 0; o < n; o++) {
    const { h: i, l: a } = sp(e[o], t);
    [r[o], s[o]] = [i, a];
  }
  return [r, s];
}
const mb = (e, t) => BigInt(e >>> 0) << jf | BigInt(t >>> 0);
bt.toBig = mb;
const wb = (e, t, n) => e >>> n;
bt.shrSH = wb;
const bb = (e, t, n) => e << 32 - n | t >>> n;
bt.shrSL = bb;
const Sb = (e, t, n) => e >>> n | t << 32 - n;
bt.rotrSH = Sb;
const xb = (e, t, n) => e << 32 - n | t >>> n;
bt.rotrSL = xb;
const kb = (e, t, n) => e << 64 - n | t >>> n - 32;
bt.rotrBH = kb;
const vb = (e, t, n) => e >>> n - 32 | t << 64 - n;
bt.rotrBL = vb;
const Ab = (e, t) => t;
bt.rotr32H = Ab;
const Eb = (e, t) => e;
bt.rotr32L = Eb;
const $b = (e, t, n) => e << n | t >>> 32 - n;
bt.rotlSH = $b;
const Ib = (e, t, n) => t << n | e >>> 32 - n;
bt.rotlSL = Ib;
const Cb = (e, t, n) => t << n - 32 | e >>> 64 - n;
bt.rotlBH = Cb;
const Lb = (e, t, n) => e << n - 32 | t >>> 64 - n;
bt.rotlBL = Lb;
function Tb(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const Nb = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0);
bt.add3L = Nb;
const Bb = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0;
bt.add3H = Bb;
const _b = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0);
bt.add4L = _b;
const Mb = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0;
bt.add4H = Mb;
const Pb = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0);
bt.add5L = Pb;
const Hb = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0;
bt.add5H = Hb;
const tA = {
  fromBig: sp,
  split: yb,
  toBig: mb,
  shrSH: wb,
  shrSL: bb,
  rotrSH: Sb,
  rotrSL: xb,
  rotrBH: kb,
  rotrBL: vb,
  rotr32H: Ab,
  rotr32L: Eb,
  rotlSH: $b,
  rotlSL: Ib,
  rotlBH: Cb,
  rotlBL: Lb,
  add: Tb,
  add3L: Nb,
  add3H: Bb,
  add4L: _b,
  add4H: Mb,
  add5H: Hb,
  add5L: Pb
};
bt.default = tA;
Object.defineProperty(pn, "__esModule", { value: !0 });
pn.sha512_224 = pn.sha512_256 = pn.sha384 = pn.sha512 = pn.sha224 = pn.sha256 = pn.SHA512_256 = pn.SHA512_224 = pn.SHA384 = pn.SHA512 = pn.SHA224 = pn.SHA256 = void 0;
const st = Ir, Tt = bt, Gn = ps, nA = /* @__PURE__ */ Uint32Array.from([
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
]), Bs = /* @__PURE__ */ new Uint32Array(64);
let ip = class extends st.HashMD {
  constructor(t = 32) {
    super(64, t, 8, !1), this.A = st.SHA256_IV[0] | 0, this.B = st.SHA256_IV[1] | 0, this.C = st.SHA256_IV[2] | 0, this.D = st.SHA256_IV[3] | 0, this.E = st.SHA256_IV[4] | 0, this.F = st.SHA256_IV[5] | 0, this.G = st.SHA256_IV[6] | 0, this.H = st.SHA256_IV[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: u } = this;
    return [t, n, r, s, o, i, a, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      Bs[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Bs[l - 15], b = Bs[l - 2], k = (0, Gn.rotr)(g, 7) ^ (0, Gn.rotr)(g, 18) ^ g >>> 3, y = (0, Gn.rotr)(b, 17) ^ (0, Gn.rotr)(b, 19) ^ b >>> 10;
      Bs[l] = y + Bs[l - 7] + k + Bs[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = (0, Gn.rotr)(a, 6) ^ (0, Gn.rotr)(a, 11) ^ (0, Gn.rotr)(a, 25), b = f + g + (0, st.Chi)(a, u, d) + nA[l] + Bs[l] | 0, y = ((0, Gn.rotr)(r, 2) ^ (0, Gn.rotr)(r, 13) ^ (0, Gn.rotr)(r, 22)) + (0, st.Maj)(r, s, o) | 0;
      f = d, d = u, u = a, a = i + b | 0, i = o, o = s, s = r, r = b + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    (0, Gn.clean)(Bs);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), (0, Gn.clean)(this.buffer);
  }
};
pn.SHA256 = ip;
let Ob = class extends ip {
  constructor() {
    super(28), this.A = st.SHA224_IV[0] | 0, this.B = st.SHA224_IV[1] | 0, this.C = st.SHA224_IV[2] | 0, this.D = st.SHA224_IV[3] | 0, this.E = st.SHA224_IV[4] | 0, this.F = st.SHA224_IV[5] | 0, this.G = st.SHA224_IV[6] | 0, this.H = st.SHA224_IV[7] | 0;
  }
};
pn.SHA224 = Ob;
const Ub = Tt.split([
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
].map((e) => BigInt(e))), rA = Ub[0], oA = Ub[1], _s = /* @__PURE__ */ new Uint32Array(80), Ms = /* @__PURE__ */ new Uint32Array(80);
let ol = class extends st.HashMD {
  constructor(t = 64) {
    super(128, t, 16, !1), this.Ah = st.SHA512_IV[0] | 0, this.Al = st.SHA512_IV[1] | 0, this.Bh = st.SHA512_IV[2] | 0, this.Bl = st.SHA512_IV[3] | 0, this.Ch = st.SHA512_IV[4] | 0, this.Cl = st.SHA512_IV[5] | 0, this.Dh = st.SHA512_IV[6] | 0, this.Dl = st.SHA512_IV[7] | 0, this.Eh = st.SHA512_IV[8] | 0, this.El = st.SHA512_IV[9] | 0, this.Fh = st.SHA512_IV[10] | 0, this.Fl = st.SHA512_IV[11] | 0, this.Gh = st.SHA512_IV[12] | 0, this.Gl = st.SHA512_IV[13] | 0, this.Hh = st.SHA512_IV[14] | 0, this.Hl = st.SHA512_IV[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: u, Eh: d, El: f, Fh: l, Fl: g, Gh: b, Gl: k, Hh: y, Hl: L } = this;
    return [t, n, r, s, o, i, a, u, d, f, l, g, b, k, y, L];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u, d, f, l, g, b, k, y, L) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = k | 0, this.Hh = y | 0, this.Hl = L | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      _s[A] = t.getUint32(n), Ms[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const E = _s[A - 15] | 0, M = Ms[A - 15] | 0, Y = Tt.rotrSH(E, M, 1) ^ Tt.rotrSH(E, M, 8) ^ Tt.shrSH(E, M, 7), re = Tt.rotrSL(E, M, 1) ^ Tt.rotrSL(E, M, 8) ^ Tt.shrSL(E, M, 7), q = _s[A - 2] | 0, F = Ms[A - 2] | 0, S = Tt.rotrSH(q, F, 19) ^ Tt.rotrBH(q, F, 61) ^ Tt.shrSH(q, F, 6), P = Tt.rotrSL(q, F, 19) ^ Tt.rotrBL(q, F, 61) ^ Tt.shrSL(q, F, 6), K = Tt.add4L(re, P, Ms[A - 7], Ms[A - 16]), z = Tt.add4H(K, Y, S, _s[A - 7], _s[A - 16]);
      _s[A] = z | 0, Ms[A] = K | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: u, Dh: d, Dl: f, Eh: l, El: g, Fh: b, Fl: k, Gh: y, Gl: L, Hh: U, Hl: j } = this;
    for (let A = 0; A < 80; A++) {
      const E = Tt.rotrSH(l, g, 14) ^ Tt.rotrSH(l, g, 18) ^ Tt.rotrBH(l, g, 41), M = Tt.rotrSL(l, g, 14) ^ Tt.rotrSL(l, g, 18) ^ Tt.rotrBL(l, g, 41), Y = l & b ^ ~l & y, re = g & k ^ ~g & L, q = Tt.add5L(j, M, re, oA[A], Ms[A]), F = Tt.add5H(q, U, E, Y, rA[A], _s[A]), S = q | 0, P = Tt.rotrSH(r, s, 28) ^ Tt.rotrBH(r, s, 34) ^ Tt.rotrBH(r, s, 39), K = Tt.rotrSL(r, s, 28) ^ Tt.rotrBL(r, s, 34) ^ Tt.rotrBL(r, s, 39), z = r & o ^ r & a ^ o & a, te = s & i ^ s & u ^ i & u;
      U = y | 0, j = L | 0, y = b | 0, L = k | 0, b = l | 0, k = g | 0, { h: l, l: g } = Tt.add(d | 0, f | 0, F | 0, S | 0), d = a | 0, f = u | 0, a = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const W = Tt.add3L(S, K, te);
      r = Tt.add3H(W, F, P, z), s = W | 0;
    }
    ({ h: r, l: s } = Tt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Tt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: u } = Tt.add(this.Ch | 0, this.Cl | 0, a | 0, u | 0), { h: d, l: f } = Tt.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: l, l: g } = Tt.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: b, l: k } = Tt.add(this.Fh | 0, this.Fl | 0, b | 0, k | 0), { h: y, l: L } = Tt.add(this.Gh | 0, this.Gl | 0, y | 0, L | 0), { h: U, l: j } = Tt.add(this.Hh | 0, this.Hl | 0, U | 0, j | 0), this.set(r, s, o, i, a, u, d, f, l, g, b, k, y, L, U, j);
  }
  roundClean() {
    (0, Gn.clean)(_s, Ms);
  }
  destroy() {
    (0, Gn.clean)(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
};
pn.SHA512 = ol;
let Db = class extends ol {
  constructor() {
    super(48), this.Ah = st.SHA384_IV[0] | 0, this.Al = st.SHA384_IV[1] | 0, this.Bh = st.SHA384_IV[2] | 0, this.Bl = st.SHA384_IV[3] | 0, this.Ch = st.SHA384_IV[4] | 0, this.Cl = st.SHA384_IV[5] | 0, this.Dh = st.SHA384_IV[6] | 0, this.Dl = st.SHA384_IV[7] | 0, this.Eh = st.SHA384_IV[8] | 0, this.El = st.SHA384_IV[9] | 0, this.Fh = st.SHA384_IV[10] | 0, this.Fl = st.SHA384_IV[11] | 0, this.Gh = st.SHA384_IV[12] | 0, this.Gl = st.SHA384_IV[13] | 0, this.Hh = st.SHA384_IV[14] | 0, this.Hl = st.SHA384_IV[15] | 0;
  }
};
pn.SHA384 = Db;
const fr = /* @__PURE__ */ Uint32Array.from([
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
]), hr = /* @__PURE__ */ Uint32Array.from([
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
let Fb = class extends ol {
  constructor() {
    super(28), this.Ah = fr[0] | 0, this.Al = fr[1] | 0, this.Bh = fr[2] | 0, this.Bl = fr[3] | 0, this.Ch = fr[4] | 0, this.Cl = fr[5] | 0, this.Dh = fr[6] | 0, this.Dl = fr[7] | 0, this.Eh = fr[8] | 0, this.El = fr[9] | 0, this.Fh = fr[10] | 0, this.Fl = fr[11] | 0, this.Gh = fr[12] | 0, this.Gl = fr[13] | 0, this.Hh = fr[14] | 0, this.Hl = fr[15] | 0;
  }
};
pn.SHA512_224 = Fb;
let jb = class extends ol {
  constructor() {
    super(32), this.Ah = hr[0] | 0, this.Al = hr[1] | 0, this.Bh = hr[2] | 0, this.Bl = hr[3] | 0, this.Ch = hr[4] | 0, this.Cl = hr[5] | 0, this.Dh = hr[6] | 0, this.Dl = hr[7] | 0, this.Eh = hr[8] | 0, this.El = hr[9] | 0, this.Fh = hr[10] | 0, this.Fl = hr[11] | 0, this.Gh = hr[12] | 0, this.Gl = hr[13] | 0, this.Hh = hr[14] | 0, this.Hl = hr[15] | 0;
  }
};
pn.SHA512_256 = jb;
pn.sha256 = (0, Gn.createHasher)(() => new ip());
pn.sha224 = (0, Gn.createHasher)(() => new Ob());
pn.sha512 = (0, Gn.createHasher)(() => new ol());
pn.sha384 = (0, Gn.createHasher)(() => new Db());
pn.sha512_256 = (0, Gn.createHasher)(() => new jb());
pn.sha512_224 = (0, Gn.createHasher)(() => new Fb());
Object.defineProperty(Yr, "__esModule", { value: !0 });
Yr.sha224 = Yr.SHA224 = Yr.sha256 = Yr.SHA256 = void 0;
const td = pn;
Yr.SHA256 = td.SHA256;
Yr.sha256 = td.sha256;
Yr.SHA224 = td.SHA224;
Yr.sha224 = td.sha224;
const sA = /* @__PURE__ */ Ew(_k);
var Ja = {};
Object.defineProperty(Ja, "__esModule", { value: !0 });
Ja.joseToDer = Ja.derToJose = void 0;
const Rb = rl, zb = $r;
function jd(e) {
  return (e / 8 | 0) + (e % 8 === 0 ? 0 : 1);
}
const iA = {
  ES256: jd(256),
  ES384: jd(384),
  ES512: jd(521)
};
function Vb(e) {
  const t = iA[e];
  if (t)
    return t;
  throw new Error(`Unknown algorithm "${e}"`);
}
const vu = 128, Xb = 0, aA = 32, cA = 16, lA = 2, Gb = cA | aA | Xb << 6, Au = lA | Xb << 6;
function qb(e) {
  if (e instanceof Uint8Array)
    return e;
  if (typeof e == "string")
    return (0, Rb.toByteArray)((0, zb.pad)(e));
  throw new TypeError("ECDSA signature must be a Base64 string or a Uint8Array");
}
function uA(e, t) {
  const n = qb(e), r = Vb(t), s = r + 1, o = n.length;
  let i = 0;
  if (n[i++] !== Gb)
    throw new Error('Could not find expected "seq"');
  let a = n[i++];
  if (a === (vu | 1) && (a = n[i++]), o - i < a)
    throw new Error(`"seq" specified length of "${a}", only "${o - i}" remaining`);
  if (n[i++] !== Au)
    throw new Error('Could not find expected "int" for "r"');
  const u = n[i++];
  if (o - i - 2 < u)
    throw new Error(`"r" specified length of "${u}", only "${o - i - 2}" available`);
  if (s < u)
    throw new Error(`"r" specified length of "${u}", max of "${s}" is acceptable`);
  const d = i;
  if (i += u, n[i++] !== Au)
    throw new Error('Could not find expected "int" for "s"');
  const f = n[i++];
  if (o - i !== f)
    throw new Error(`"s" specified length of "${f}", expected "${o - i}"`);
  if (s < f)
    throw new Error(`"s" specified length of "${f}", max of "${s}" is acceptable`);
  const l = i;
  if (i += f, i !== o)
    throw new Error(`Expected to consume entire array, but "${o - i}" bytes remain`);
  const g = r - u, b = r - f, k = new Uint8Array(g + u + b + f);
  for (i = 0; i < g; ++i)
    k[i] = 0;
  k.set(n.subarray(d + Math.max(-g, 0), d + u), i), i = r;
  for (const y = i; i < y + b; ++i)
    k[i] = 0;
  return k.set(n.subarray(l + Math.max(-b, 0), l + f), i), (0, zb.escape)((0, Rb.fromByteArray)(k));
}
Ja.derToJose = uA;
function xg(e, t, n) {
  let r = 0;
  for (; t + r < n && e[t + r] === 0; )
    ++r;
  return e[t + r] >= vu && --r, r;
}
function dA(e, t) {
  e = qb(e);
  const n = Vb(t), r = e.length;
  if (r !== n * 2)
    throw new TypeError(`"${t}" signatures must be "${n * 2}" bytes, saw "${r}"`);
  const s = xg(e, 0, n), o = xg(e, n, e.length), i = n - s, a = n - o, u = 2 + i + 1 + 1 + a, d = u < vu, f = new Uint8Array((d ? 2 : 3) + u);
  let l = 0;
  return f[l++] = Gb, d ? f[l++] = u : (f[l++] = vu | 1, f[l++] = u & 255), f[l++] = Au, f[l++] = i, s < 0 ? (f[l++] = 0, f.set(e.subarray(0, n), l), l += n) : (f.set(e.subarray(s, n), l), l += n - s), f[l++] = Au, f[l++] = a, o < 0 ? (f[l++] = 0, f.set(e.subarray(n), l)) : f.set(e.subarray(n + o), l), f;
}
Ja.joseToDer = dA;
var ds = {};
Object.defineProperty(ds, "__esModule", { value: !0 });
ds.InvalidTokenError = ds.MissingParametersError = void 0;
class fA extends Error {
  constructor(t) {
    super(), this.name = "MissingParametersError", this.message = t || "";
  }
}
ds.MissingParametersError = fA;
class hA extends Error {
  constructor(t) {
    super(), this.name = "InvalidTokenError", this.message = t || "";
  }
}
ds.InvalidTokenError = hA;
Object.defineProperty(Qu, "__esModule", { value: !0 });
Qu.SECP256K1Client = void 0;
const pA = pb, gA = Yr, cu = sA, kg = Ja, vg = ds, Ag = ps;
cu.utils.hmacSha256Sync = (e, ...t) => {
  const n = pA.hmac.create(gA.sha256, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
class Kb {
  static derivePublicKey(t, n = !0) {
    return t.length === 66 && (t = t.slice(0, 64)), t.length < 64 && (t = t.padStart(64, "0")), (0, Ag.bytesToHex)(cu.getPublicKey(t, n));
  }
  static signHash(t, n, r = "jose") {
    if (!t || !n)
      throw new vg.MissingParametersError("a signing input hash and private key are all required");
    const s = cu.signSync(t, n.slice(0, 64), {
      der: !0,
      canonical: !1
    });
    if (r === "der")
      return (0, Ag.bytesToHex)(s);
    if (r === "jose")
      return (0, kg.derToJose)(s, "ES256");
    throw Error("Invalid signature format");
  }
  static loadSignature(t) {
    return (0, kg.joseToDer)(t, "ES256");
  }
  static verifyHash(t, n, r) {
    if (!t || !n || !r)
      throw new vg.MissingParametersError("a signing input hash, der signature, and public key are all required");
    return cu.verify(n, t, r, { strict: !1 });
  }
}
Qu.SECP256K1Client = Kb;
Kb.algorithmName = "ES256K";
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.cryptoClients = e.SECP256K1Client = void 0;
  const t = Qu;
  Object.defineProperty(e, "SECP256K1Client", { enumerable: !0, get: function() {
    return t.SECP256K1Client;
  } });
  const n = {
    ES256K: t.SECP256K1Client
  };
  e.cryptoClients = n;
})(Zu);
var Ki = {};
const yA = /* @__PURE__ */ Ew(Dw);
var mA = Lr && Lr.__awaiter || function(e, t, n, r) {
  function s(o) {
    return o instanceof n ? o : new n(function(i) {
      i(o);
    });
  }
  return new (n || (n = Promise))(function(o, i) {
    function a(f) {
      try {
        d(r.next(f));
      } catch (l) {
        i(l);
      }
    }
    function u(f) {
      try {
        d(r.throw(f));
      } catch (l) {
        i(l);
      }
    }
    function d(f) {
      f.done ? o(f.value) : s(f.value).then(a, u);
    }
    d((r = r.apply(e, t || [])).next());
  });
};
Object.defineProperty(Ki, "__esModule", { value: !0 });
Ki.hashSha256Async = Ki.hashSha256 = void 0;
const wA = Yr;
function Yb(e) {
  return (0, wA.sha256)(e);
}
Ki.hashSha256 = Yb;
function bA(e) {
  return mA(this, void 0, void 0, function* () {
    try {
      if (typeof crypto < "u" && typeof crypto.subtle < "u") {
        const n = typeof e == "string" ? new TextEncoder().encode(e) : e, r = yield crypto.subtle.digest("SHA-256", n);
        return new Uint8Array(r);
      } else {
        const n = yA;
        if (!n.createHash)
          throw new Error("`crypto` module does not contain `createHash`");
        return Promise.resolve(n.createHash("sha256").update(e).digest());
      }
    } catch (t) {
      return console.log(t), console.log('Crypto lib not found. Neither the global `crypto.subtle` Web Crypto API, nor the or the Node.js `require("crypto").createHash` module is available. Falling back to JS implementation.'), Promise.resolve(Yb(e));
    }
  });
}
Ki.hashSha256Async = bA;
var SA = Lr && Lr.__awaiter || function(e, t, n, r) {
  function s(o) {
    return o instanceof n ? o : new n(function(i) {
      i(o);
    });
  }
  return new (n || (n = Promise))(function(o, i) {
    function a(f) {
      try {
        d(r.next(f));
      } catch (l) {
        i(l);
      }
    }
    function u(f) {
      try {
        d(r.throw(f));
      } catch (l) {
        i(l);
      }
    }
    function d(f) {
      f.done ? o(f.value) : s(f.value).then(a, u);
    }
    d((r = r.apply(e, t || [])).next());
  });
};
Object.defineProperty(Wa, "__esModule", { value: !0 });
Wa.TokenSigner = Wa.createUnsecuredToken = void 0;
const Rf = $r, Eg = Zu, xA = ds, $g = Ki;
function zf(e, t) {
  const n = [], r = Rf.encode(JSON.stringify(t));
  n.push(r);
  const s = Rf.encode(JSON.stringify(e));
  return n.push(s), n.join(".");
}
function kA(e) {
  return zf(e, { typ: "JWT", alg: "none" }) + ".";
}
Wa.createUnsecuredToken = kA;
class vA {
  constructor(t, n) {
    if (!(t && n))
      throw new xA.MissingParametersError("a signing algorithm and private key are required");
    if (typeof t != "string")
      throw new Error("signing algorithm parameter must be a string");
    if (t = t.toUpperCase(), !Eg.cryptoClients.hasOwnProperty(t))
      throw new Error("invalid signing algorithm");
    this.tokenType = "JWT", this.cryptoClient = Eg.cryptoClients[t], this.rawPrivateKey = n;
  }
  header(t = {}) {
    const n = { typ: this.tokenType, alg: this.cryptoClient.algorithmName };
    return Object.assign({}, n, t);
  }
  sign(t, n = !1, r = {}) {
    const s = this.header(r), o = zf(t, s), i = (0, $g.hashSha256)(o);
    return this.createWithSignedHash(t, n, s, o, i);
  }
  signAsync(t, n = !1, r = {}) {
    return SA(this, void 0, void 0, function* () {
      const s = this.header(r), o = zf(t, s), i = yield (0, $g.hashSha256Async)(o);
      return this.createWithSignedHash(t, n, s, o, i);
    });
  }
  createWithSignedHash(t, n, r, s, o) {
    const i = this.cryptoClient.signHash(o, this.rawPrivateKey);
    return n ? {
      header: [Rf.encode(JSON.stringify(r))],
      payload: JSON.stringify(t),
      signature: [i]
    } : [s, i].join(".");
  }
}
Wa.TokenSigner = vA;
var nd = {};
Object.defineProperty(nd, "__esModule", { value: !0 });
nd.TokenVerifier = void 0;
const AA = $r, Ig = Zu, EA = ds, Al = Ki;
class $A {
  constructor(t, n) {
    if (!(t && n))
      throw new EA.MissingParametersError("a signing algorithm and public key are required");
    if (typeof t != "string")
      throw "signing algorithm parameter must be a string";
    if (t = t.toUpperCase(), !Ig.cryptoClients.hasOwnProperty(t))
      throw "invalid signing algorithm";
    this.tokenType = "JWT", this.cryptoClient = Ig.cryptoClients[t], this.rawPublicKey = n;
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
      return (0, Al.hashSha256Async)(s).then((i) => o(i));
    {
      const i = (0, Al.hashSha256)(s);
      return o(i);
    }
  }
  verifyExpanded(t, n) {
    const r = [t.header.join("."), AA.encode(t.payload)].join(".");
    let s = !0;
    const o = (i) => (t.signature.map((a) => {
      const u = this.cryptoClient.loadSignature(a);
      this.cryptoClient.verifyHash(i, u, this.rawPublicKey) || (s = !1);
    }), s);
    if (n)
      return (0, Al.hashSha256Async)(r).then((i) => o(i));
    {
      const i = (0, Al.hashSha256)(r);
      return o(i);
    }
  }
}
nd.TokenVerifier = $A;
var rd = {};
Object.defineProperty(rd, "__esModule", { value: !0 });
rd.decodeToken = void 0;
const El = $r;
function IA(e) {
  if (typeof e == "string") {
    const t = e.split("."), n = JSON.parse(El.decode(t[0])), r = JSON.parse(El.decode(t[1])), s = t[2];
    return {
      header: n,
      payload: r,
      signature: s
    };
  } else if (typeof e == "object") {
    if (typeof e.payload != "string")
      throw new Error("Expected token payload to be a base64 or json string");
    let t = e.payload;
    e.payload[0] !== "{" && (t = El.decode(t));
    const n = [];
    return e.header.map((r) => {
      const s = JSON.parse(El.decode(r));
      n.push(s);
    }), {
      header: n,
      payload: JSON.parse(t),
      signature: e.signature
    };
  }
}
rd.decodeToken = IA;
(function(e) {
  var t = Lr && Lr.__createBinding || (Object.create ? function(r, s, o, i) {
    i === void 0 && (i = o);
    var a = Object.getOwnPropertyDescriptor(s, o);
    (!a || ("get" in a ? !s.__esModule : a.writable || a.configurable)) && (a = { enumerable: !0, get: function() {
      return s[o];
    } }), Object.defineProperty(r, i, a);
  } : function(r, s, o, i) {
    i === void 0 && (i = o), r[i] = s[o];
  }), n = Lr && Lr.__exportStar || function(r, s) {
    for (var o in r) o !== "default" && !Object.prototype.hasOwnProperty.call(s, o) && t(s, r, o);
  };
  Object.defineProperty(e, "__esModule", { value: !0 }), n(Wa, e), n(nd, e), n(rd, e), n(ds, e), n(Zu, e);
})(lr);
function CA(e) {
  return `did:btc-addr:${e}`;
}
function LA(e) {
  const t = e.split(":");
  if (t.length !== 3)
    throw new ag("Decentralized IDs must have 3 parts");
  if (t[0].toLowerCase() !== "did")
    throw new ag('Decentralized IDs must start with "did"');
  return t[1].toLowerCase();
}
function Wb(e) {
  if (e)
    return LA(e) === "btc-addr" ? e.split(":")[2] : void 0;
}
const TA = "1.4.0";
function NA() {
  return Uv();
}
function BA(e, t, n, r = Lw.slice(), s, o = Px().getTime(), i = {}) {
  const a = (b) => {
    const k = qh("location", {
      throwIfUnavailable: !0,
      usageDesc: `makeAuthRequest([${b}=undefined])`
    });
    return k == null ? void 0 : k.origin;
  };
  t || (t = `${a("redirectURI")}/`), n || (n = `${a("manifestURI")}/manifest.json`), s || (s = a("appDomain"));
  const u = Object.assign({}, i, {
    jti: Ox(),
    iat: Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3),
    exp: Math.floor(o / 1e3),
    iss: null,
    public_keys: [],
    domain_name: s,
    manifest_uri: n,
    redirect_uri: t,
    version: TA,
    do_not_include_profile: !0,
    supports_hub_url: !0,
    scopes: r
  }), d = lr.SECP256K1Client.derivePublicKey(e);
  u.public_keys = [d];
  const f = ib(d);
  return u.iss = CA(f), new lr.TokenSigner("ES256k", e).sign(u);
}
async function Cg(e, t) {
  const n = tl(Zt(t)), r = JSON.parse(n), s = await ub(e, r);
  if (typeof s != "string")
    throw new Error("Unable to correctly decrypt private key");
  return s;
}
function _A(e) {
  const t = lr.decodeToken(e).payload;
  if (typeof t == "string")
    throw new Error("Unexpected token payload type of string");
  const n = t.public_keys;
  if (n.length === 1) {
    const r = n[0];
    try {
      return new lr.TokenVerifier("ES256k", r).verify(e);
    } catch {
      return !1;
    }
  } else
    throw new Error("Multiple public keys are not supported");
}
function MA(e) {
  const t = lr.decodeToken(e).payload;
  if (typeof t == "string")
    throw new Error("Unexpected token payload type of string");
  const n = t.public_keys, r = Wb(t.iss);
  if (n.length === 1) {
    if (ib(n[0]) === r)
      return !0;
  } else
    throw new Error("Multiple public keys are not supported");
  return !1;
}
function PA(e) {
  const t = lr.decodeToken(e).payload;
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
function HA(e) {
  const t = lr.decodeToken(e).payload;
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
function OA(e) {
  const t = [
    HA(e),
    PA(e),
    _A(e),
    MA(e)
  ];
  return Promise.resolve(t.every((n) => n));
}
const Lg = "1.0.0";
class ui {
  constructor(t) {
    this.version = Lg, this.userData = t.userData, this.transitKey = t.transitKey, this.etags = t.etags ? t.etags : {};
  }
  static fromJSON(t) {
    if (t.version !== Lg)
      throw new Pf(`JSON data version ${t.version} not supported by SessionData`);
    const n = {
      coreNode: t.coreNode,
      userData: t.userData,
      transitKey: t.transitKey,
      etags: t.etags
    };
    return new ui(n);
  }
  toString() {
    return JSON.stringify(this);
  }
}
class Jb {
  constructor(t) {
    if (t) {
      const n = new ui(t);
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
class Tg extends Jb {
  constructor(t) {
    super(t), this.sessionData || this.setSessionData(new ui({}));
  }
  getSessionData() {
    if (!this.sessionData)
      throw new Tw("No session data was found.");
    return this.sessionData;
  }
  setSessionData(t) {
    return this.sessionData = t, !0;
  }
  deleteSessionData() {
    return this.setSessionData(new ui({})), !0;
  }
}
class Ng extends Jb {
  constructor(t) {
    if (super(t), t && t.storeOptions && t.storeOptions.localStorageKey && typeof t.storeOptions.localStorageKey == "string" ? this.key = t.storeOptions.localStorageKey : this.key = Bx, !localStorage.getItem(this.key)) {
      const r = new ui({});
      this.setSessionData(r);
    }
  }
  getSessionData() {
    const t = localStorage.getItem(this.key);
    if (!t)
      throw new Tw("No session data was found in localStorage");
    const n = JSON.parse(t);
    return ui.fromJSON(n);
  }
  setSessionData(t) {
    return localStorage.setItem(this.key, t.toString()), !0;
  }
  deleteSessionData() {
    return localStorage.removeItem(this.key), this.setSessionData(new ui({})), !0;
  }
}
var zc;
(function(e) {
  e[e.Mainnet = 1] = "Mainnet", e[e.Testnet = 2147483648] = "Testnet";
})(zc || (zc = {}));
var Eu;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Eu || (Eu = {}));
zc.Mainnet;
var ls;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(ls || (ls = {}));
var Ro;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Ro || (Ro = {}));
ls.Mainnet;
const Zb = {
  chainId: zc.Mainnet,
  transactionVersion: ls.Mainnet,
  peerNetworkId: Eu.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: Ro.MainnetSingleSig,
    multiSig: Ro.MainnetMultiSig
  },
  client: { baseUrl: Nw }
}, Vf = {
  chainId: zc.Testnet,
  transactionVersion: ls.Testnet,
  peerNetworkId: Eu.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: Ro.TestnetSingleSig,
    multiSig: Ro.TestnetMultiSig
  },
  client: { baseUrl: Bw }
}, lu = {
  ...Vf,
  addressVersion: { ...Vf.addressVersion },
  magicBytes: "id",
  client: { baseUrl: _w }
}, UA = {
  ...lu,
  addressVersion: { ...lu.addressVersion },
  client: { ...lu.client }
};
function DA(e) {
  switch (e) {
    case "mainnet":
      return Zb;
    case "testnet":
      return Vf;
    case "devnet":
      return lu;
    case "mocknet":
      return UA;
    default:
      throw new Error(`Unknown network name: ${e}`);
  }
}
function Qb(e) {
  return typeof e == "string" ? DA(e) : e;
}
var Bg;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Bg || (Bg = {}));
var _g;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3", e[e.Clarity4 = 4] = "Clarity4", e[e.Clarity5 = 5] = "Clarity5", e[e.Clarity6 = 6] = "Clarity6";
})(_g || (_g = {}));
var bo;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(bo || (bo = {}));
const Rd = ["onChainOnly", "offChainOnly", "any"];
Rd[0] + "", bo.OnChainOnly, Rd[1] + "", bo.OffChainOnly, Rd[2] + "", bo.Any, bo.OnChainOnly + "", bo.OnChainOnly, bo.OffChainOnly + "", bo.OffChainOnly, bo.Any + "", bo.Any;
var Mg;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny", e[e.Originator = 3] = "Originator";
})(Mg || (Mg = {}));
var Pg;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible", e[e.Staking = 3] = "Staking", e[e.PoX = 4] = "PoX";
})(Pg || (Pg = {}));
var Hg;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(Hg || (Hg = {}));
var as;
(function(e) {
  e[e.P2PKH = 0] = "P2PKH", e[e.P2SH = 1] = "P2SH", e[e.P2WPKH = 2] = "P2WPKH", e[e.P2WSH = 3] = "P2WSH", e[e.P2SHNonSequential = 5] = "P2SHNonSequential", e[e.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(as || (as = {}));
var Og;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(Og || (Og = {}));
var Ug;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(Ug || (Ug = {}));
var Dg;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend", e[e.MaybeSent = 18] = "MaybeSent";
})(Dg || (Dg = {}));
var Fg;
(function(e) {
  e[e.WillNotPerform = 48] = "WillNotPerform", e[e.MayPerform = 49] = "MayPerform", e[e.WillPerform = 50] = "WillPerform";
})(Fg || (Fg = {}));
var jg;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(jg || (jg = {}));
var Rg;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Rg || (Rg = {}));
var zg;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended", e[e.ExtendedRuntime = 2] = "ExtendedRuntime", e[e.ExtendedReadCount = 3] = "ExtendedReadCount", e[e.ExtendedReadLength = 4] = "ExtendedReadLength", e[e.ExtendedWriteCount = 5] = "ExtendedWriteCount", e[e.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(zg || (zg = {}));
var Vg;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(Vg || (Vg = {}));
var Xg;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.ServerFailureDatabase = "ServerFailureDatabase", e.ServerFailureOther = "ServerFailureOther";
})(Xg || (Xg = {}));
function Xf(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function FA(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function e1(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function jA(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Xf(e.outputLen), Xf(e.blockLen);
}
function RA(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function zA(e, t) {
  e1(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Pi = {
  number: Xf,
  bool: FA,
  bytes: e1,
  hash: jA,
  exists: RA,
  output: zA
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const zd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Po = (e, t) => e << 32 - t | e >>> t, VA = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!VA)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function XA(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function ap(e) {
  if (typeof e == "string" && (e = XA(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let t1 = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function aa(e) {
  const t = (r) => e().update(ap(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let n1 = class extends t1 {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, Pi.hash(t);
    const r = ap(n);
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
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: a } = this;
    return t = t, t.finished = s, t.destroyed = o, t.blockLen = i, t.outputLen = a, t.oHash = n._cloneInto(t.oHash), t.iHash = r._cloneInto(t.iHash), t;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const r1 = (e, t, n) => new n1(e, t).update(n).digest();
r1.create = (e, t) => new n1(e, t);
function GA(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
let cp = class extends t1 {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = zd(this.buffer);
  }
  update(t) {
    Pi.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = ap(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = zd(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Pi.exists(this), Pi.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    GA(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = zd(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      a.setUint32(4 * l, f[l], o);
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
const qA = (e, t, n) => e & t ^ ~e & n, KA = (e, t, n) => e & t ^ e & n ^ t & n, YA = new Uint32Array([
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
]), Ps = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Hs = new Uint32Array(64);
let o1 = class extends cp {
  constructor() {
    super(64, 32, 8, !1), this.A = Ps[0] | 0, this.B = Ps[1] | 0, this.C = Ps[2] | 0, this.D = Ps[3] | 0, this.E = Ps[4] | 0, this.F = Ps[5] | 0, this.G = Ps[6] | 0, this.H = Ps[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: u } = this;
    return [t, n, r, s, o, i, a, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      Hs[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Hs[l - 15], b = Hs[l - 2], k = Po(g, 7) ^ Po(g, 18) ^ g >>> 3, y = Po(b, 17) ^ Po(b, 19) ^ b >>> 10;
      Hs[l] = y + Hs[l - 7] + k + Hs[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = Po(a, 6) ^ Po(a, 11) ^ Po(a, 25), b = f + g + qA(a, u, d) + YA[l] + Hs[l] | 0, y = (Po(r, 2) ^ Po(r, 13) ^ Po(r, 22)) + KA(r, s, o) | 0;
      f = d, d = u, u = a, a = i + b | 0, i = o, o = s, s = r, r = b + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    Hs.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, WA = class extends o1 {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const s1 = aa(() => new o1());
aa(() => new WA());
var ca = {}, lp = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.c32decode = e.c32normalize = e.c32encode = e.c32 = void 0;
  const t = ps;
  e.c32 = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  const n = "0123456789abcdef";
  function r(i, a) {
    if (!i.match(/^[0-9a-fA-F]*$/))
      throw new Error("Not a hex-encoded string");
    i.length % 2 !== 0 && (i = `0${i}`), i = i.toLowerCase();
    let u = [], d = 0;
    for (let b = i.length - 1; b >= 0; b--)
      if (d < 4) {
        const k = n.indexOf(i[b]) >> d;
        let y = 0;
        b !== 0 && (y = n.indexOf(i[b - 1]));
        const L = 1 + d, U = y % (1 << L) << 5 - L, j = e.c32[k + U];
        d = L, u.unshift(j);
      } else
        d = 0;
    let f = 0;
    for (let b = 0; b < u.length && u[b] === "0"; b++)
      f++;
    u = u.slice(f);
    const l = new TextDecoder().decode((0, t.hexToBytes)(i)).match(/^\u0000*/), g = l ? l[0].length : 0;
    for (let b = 0; b < g; b++)
      u.unshift(e.c32[0]);
    if (a) {
      const b = a - u.length;
      for (let k = 0; k < b; k++)
        u.unshift(e.c32[0]);
    }
    return u.join("");
  }
  e.c32encode = r;
  function s(i) {
    return i.toUpperCase().replace(/O/g, "0").replace(/L|I/g, "1");
  }
  e.c32normalize = s;
  function o(i, a) {
    if (i = s(i), !i.match(`^[${e.c32}]*$`))
      throw new Error("Not a c32-encoded string");
    const u = i.match(`^${e.c32[0]}*`), d = u ? u[0].length : 0;
    let f = [], l = 0, g = 0;
    for (let y = i.length - 1; y >= 0; y--) {
      g === 4 && (f.unshift(n[l]), g = 0, l = 0);
      const U = (e.c32.indexOf(i[y]) << g) + l, j = n[U % 16];
      if (g += 1, l = U >> 4, l > 1 << g)
        throw new Error("Panic error in decoding.");
      f.unshift(j);
    }
    f.unshift(n[l]), f.length % 2 === 1 && f.unshift("0");
    let b = 0;
    for (let y = 0; y < f.length && f[y] === "0"; y++)
      b++;
    f = f.slice(b - b % 2);
    let k = f.join("");
    for (let y = 0; y < d; y++)
      k = `00${k}`;
    if (a) {
      const y = a * 2 - k.length;
      for (let L = 0; L < y; L += 2)
        k = `00${k}`;
    }
    return k;
  }
  e.c32decode = o;
})(lp);
var Yi = {};
Object.defineProperty(Yi, "__esModule", { value: !0 });
Yi.c32checkDecode = Yi.c32checkEncode = void 0;
const Gg = Yr, qg = ps, Mc = lp;
function i1(e) {
  const t = (0, Gg.sha256)((0, Gg.sha256)((0, qg.hexToBytes)(e)));
  return (0, qg.bytesToHex)(t.slice(0, 4));
}
function JA(e, t) {
  if (e < 0 || e >= 32)
    throw new Error("Invalid version (must be between 0 and 31)");
  if (!t.match(/^[0-9a-fA-F]*$/))
    throw new Error("Invalid data (not a hex string)");
  t = t.toLowerCase(), t.length % 2 !== 0 && (t = `0${t}`);
  let n = e.toString(16);
  n.length === 1 && (n = `0${n}`);
  const r = i1(`${n}${t}`), s = (0, Mc.c32encode)(`${t}${r}`);
  return `${Mc.c32[e]}${s}`;
}
Yi.c32checkEncode = JA;
function ZA(e) {
  e = (0, Mc.c32normalize)(e);
  const t = (0, Mc.c32decode)(e.slice(1)), n = e[0], r = Mc.c32.indexOf(n), s = t.slice(-8);
  let o = r.toString(16);
  if (o.length === 1 && (o = `0${o}`), i1(`${o}${t.substring(0, t.length - 8)}`) !== s)
    throw new Error("Invalid c32check string: checksum mismatch");
  return [r, t.substring(0, t.length - 8)];
}
Yi.c32checkDecode = ZA;
var a1 = {}, Za = {};
Object.defineProperty(Za, "__esModule", { value: !0 });
Za.decode = Za.encode = void 0;
const $u = Yr, Kg = ps, c1 = tb, l1 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function QA(e, t = "00") {
  const n = typeof e == "string" ? (0, Kg.hexToBytes)(e) : e, r = typeof t == "string" ? (0, Kg.hexToBytes)(t) : e;
  if (!(n instanceof Uint8Array) || !(r instanceof Uint8Array))
    throw new TypeError("Argument must be of type Uint8Array or string");
  const s = (0, $u.sha256)((0, $u.sha256)(new Uint8Array([...r, ...n])));
  return c1(l1).encode([...r, ...n, ...s.slice(0, 4)]);
}
Za.encode = QA;
function eE(e) {
  const t = c1(l1).decode(e), n = t.slice(0, 1), r = t.slice(1, -4), s = (0, $u.sha256)((0, $u.sha256)(new Uint8Array([...n, ...r])));
  return t.slice(-4).forEach((o, i) => {
    if (o !== s[i])
      throw new Error("Invalid checksum");
  }), { prefix: n, data: r };
}
Za.decode = eE;
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.c32ToB58 = e.b58ToC32 = e.c32addressDecode = e.c32address = e.versions = void 0;
  const t = Yi, n = Za, r = ps;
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
  function i(f, l) {
    if (!l.match(/^[0-9a-fA-F]{40}$/))
      throw new Error("Invalid argument: not a hash160 hex string");
    return `S${(0, t.c32checkEncode)(f, l)}`;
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
  function u(f, l = -1) {
    const g = n.decode(f), b = (0, r.bytesToHex)(g.data), k = parseInt((0, r.bytesToHex)(g.prefix), 16);
    let y;
    return l < 0 ? (y = k, s[k] !== void 0 && (y = s[k])) : y = l, i(y, b);
  }
  e.b58ToC32 = u;
  function d(f, l = -1) {
    const g = a(f), b = g[0], k = g[1];
    let y;
    l < 0 ? (y = b, o[b] !== void 0 && (y = o[b])) : y = l;
    let L = y.toString(16);
    return L.length === 1 && (L = `0${L}`), n.encode(k, L);
  }
  e.c32ToB58 = d;
})(a1);
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.b58ToC32 = e.c32ToB58 = e.versions = e.c32normalize = e.c32addressDecode = e.c32address = e.c32checkDecode = e.c32checkEncode = e.c32decode = e.c32encode = void 0;
  const t = lp;
  Object.defineProperty(e, "c32encode", { enumerable: !0, get: function() {
    return t.c32encode;
  } }), Object.defineProperty(e, "c32decode", { enumerable: !0, get: function() {
    return t.c32decode;
  } }), Object.defineProperty(e, "c32normalize", { enumerable: !0, get: function() {
    return t.c32normalize;
  } });
  const n = Yi;
  Object.defineProperty(e, "c32checkEncode", { enumerable: !0, get: function() {
    return n.c32checkEncode;
  } }), Object.defineProperty(e, "c32checkDecode", { enumerable: !0, get: function() {
    return n.c32checkDecode;
  } });
  const r = a1;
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
})(ca);
function tE(e, t) {
  switch (t = Qb(t ?? Zb), e) {
    case as.P2PKH:
      switch (t.transactionVersion) {
        case ls.Mainnet:
          return Ro.MainnetSingleSig;
        case ls.Testnet:
          return Ro.TestnetSingleSig;
        default:
          throw new Error(`Unexpected transactionVersion ${t.transactionVersion} for hashMode ${e}`);
      }
    case as.P2SH:
    case as.P2SHNonSequential:
    case as.P2WPKH:
    case as.P2WSH:
    case as.P2WSHNonSequential:
      switch (t.transactionVersion) {
        case ls.Mainnet:
          return Ro.MainnetMultiSig;
        case ls.Testnet:
          return Ro.TestnetMultiSig;
        default:
          throw new Error(`Unexpected transactionVersion ${t.transactionVersion} for hashMode ${e}`);
      }
    default:
      throw new Error(`Unexpected hashMode ${e}`);
  }
}
const nE = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), u1 = Uint8Array.from({ length: 16 }, (e, t) => t), rE = u1.map((e) => (9 * e + 5) % 16);
let up = [u1], dp = [rE];
for (let e = 0; e < 4; e++)
  for (let t of [up, dp])
    t.push(t[e].map((n) => nE[n]));
const d1 = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), oE = up.map((e, t) => e.map((n) => d1[t][n])), sE = dp.map((e, t) => e.map((n) => d1[t][n])), iE = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), aE = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), $l = (e, t) => e << t | e >>> 32 - t;
function Yg(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Il = new Uint32Array(16);
let cE = class extends cp {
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
      Il[b] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, u = a, d = this.h3 | 0, f = d, l = this.h4 | 0, g = l;
    for (let b = 0; b < 5; b++) {
      const k = 4 - b, y = iE[b], L = aE[b], U = up[b], j = dp[b], A = oE[b], E = sE[b];
      for (let M = 0; M < 16; M++) {
        const Y = $l(r + Yg(b, o, a, d) + Il[U[M]] + y, A[M]) + l | 0;
        r = l, l = d, d = $l(a, 10) | 0, a = o, o = Y;
      }
      for (let M = 0; M < 16; M++) {
        const Y = $l(s + Yg(k, i, u, f) + Il[j[M]] + L, E[M]) + g | 0;
        s = g, g = f, f = $l(u, 10) | 0, u = i, i = Y;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    Il.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const lE = aa(() => new cE()), Cl = BigInt(2 ** 32 - 1), Gf = BigInt(32);
function f1(e, t = !1) {
  return t ? { h: Number(e & Cl), l: Number(e >> Gf & Cl) } : { h: Number(e >> Gf & Cl) | 0, l: Number(e & Cl) | 0 };
}
function uE(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = f1(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const dE = (e, t) => BigInt(e >>> 0) << Gf | BigInt(t >>> 0), fE = (e, t, n) => e >>> n, hE = (e, t, n) => e << 32 - n | t >>> n, pE = (e, t, n) => e >>> n | t << 32 - n, gE = (e, t, n) => e << 32 - n | t >>> n, yE = (e, t, n) => e << 64 - n | t >>> n - 32, mE = (e, t, n) => e >>> n - 32 | t << 64 - n, wE = (e, t) => t, bE = (e, t) => e, SE = (e, t, n) => e << n | t >>> 32 - n, xE = (e, t, n) => t << n | e >>> 32 - n, kE = (e, t, n) => t << n - 32 | e >>> 64 - n, vE = (e, t, n) => e << n - 32 | t >>> 64 - n;
function AE(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const EE = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), $E = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, IE = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), CE = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, LE = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), TE = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Nt = {
  fromBig: f1,
  split: uE,
  toBig: dE,
  shrSH: fE,
  shrSL: hE,
  rotrSH: pE,
  rotrSL: gE,
  rotrBH: yE,
  rotrBL: mE,
  rotr32H: wE,
  rotr32L: bE,
  rotlSH: SE,
  rotlSL: xE,
  rotlBH: kE,
  rotlBL: vE,
  add: AE,
  add3L: EE,
  add3H: $E,
  add4L: IE,
  add4H: CE,
  add5H: TE,
  add5L: LE
}, [NE, BE] = Nt.split([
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
].map((e) => BigInt(e))), Os = new Uint32Array(80), Us = new Uint32Array(80);
let od = class extends cp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: u, Eh: d, El: f, Fh: l, Fl: g, Gh: b, Gl: k, Hh: y, Hl: L } = this;
    return [t, n, r, s, o, i, a, u, d, f, l, g, b, k, y, L];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u, d, f, l, g, b, k, y, L) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = k | 0, this.Hh = y | 0, this.Hl = L | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Os[A] = t.getUint32(n), Us[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const E = Os[A - 15] | 0, M = Us[A - 15] | 0, Y = Nt.rotrSH(E, M, 1) ^ Nt.rotrSH(E, M, 8) ^ Nt.shrSH(E, M, 7), re = Nt.rotrSL(E, M, 1) ^ Nt.rotrSL(E, M, 8) ^ Nt.shrSL(E, M, 7), q = Os[A - 2] | 0, F = Us[A - 2] | 0, S = Nt.rotrSH(q, F, 19) ^ Nt.rotrBH(q, F, 61) ^ Nt.shrSH(q, F, 6), P = Nt.rotrSL(q, F, 19) ^ Nt.rotrBL(q, F, 61) ^ Nt.shrSL(q, F, 6), K = Nt.add4L(re, P, Us[A - 7], Us[A - 16]), z = Nt.add4H(K, Y, S, Os[A - 7], Os[A - 16]);
      Os[A] = z | 0, Us[A] = K | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: u, Dh: d, Dl: f, Eh: l, El: g, Fh: b, Fl: k, Gh: y, Gl: L, Hh: U, Hl: j } = this;
    for (let A = 0; A < 80; A++) {
      const E = Nt.rotrSH(l, g, 14) ^ Nt.rotrSH(l, g, 18) ^ Nt.rotrBH(l, g, 41), M = Nt.rotrSL(l, g, 14) ^ Nt.rotrSL(l, g, 18) ^ Nt.rotrBL(l, g, 41), Y = l & b ^ ~l & y, re = g & k ^ ~g & L, q = Nt.add5L(j, M, re, BE[A], Us[A]), F = Nt.add5H(q, U, E, Y, NE[A], Os[A]), S = q | 0, P = Nt.rotrSH(r, s, 28) ^ Nt.rotrBH(r, s, 34) ^ Nt.rotrBH(r, s, 39), K = Nt.rotrSL(r, s, 28) ^ Nt.rotrBL(r, s, 34) ^ Nt.rotrBL(r, s, 39), z = r & o ^ r & a ^ o & a, te = s & i ^ s & u ^ i & u;
      U = y | 0, j = L | 0, y = b | 0, L = k | 0, b = l | 0, k = g | 0, { h: l, l: g } = Nt.add(d | 0, f | 0, F | 0, S | 0), d = a | 0, f = u | 0, a = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const W = Nt.add3L(S, K, te);
      r = Nt.add3H(W, F, P, z), s = W | 0;
    }
    ({ h: r, l: s } = Nt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Nt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: u } = Nt.add(this.Ch | 0, this.Cl | 0, a | 0, u | 0), { h: d, l: f } = Nt.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: l, l: g } = Nt.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: b, l: k } = Nt.add(this.Fh | 0, this.Fl | 0, b | 0, k | 0), { h: y, l: L } = Nt.add(this.Gh | 0, this.Gl | 0, y | 0, L | 0), { h: U, l: j } = Nt.add(this.Hh | 0, this.Hl | 0, U | 0, j | 0), this.set(r, s, o, i, a, u, d, f, l, g, b, k, y, L, U, j);
  }
  roundClean() {
    Os.fill(0), Us.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, _E = class extends od {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, ME = class extends od {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, PE = class extends od {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
aa(() => new od());
aa(() => new _E());
aa(() => new ME());
aa(() => new PE());
var Iu = { exports: {} };
Iu.exports;
(function(e, t) {
  var n = 200, r = "__lodash_hash_undefined__", s = 9007199254740991, o = "[object Arguments]", i = "[object Array]", a = "[object Boolean]", u = "[object Date]", d = "[object Error]", f = "[object Function]", l = "[object GeneratorFunction]", g = "[object Map]", b = "[object Number]", k = "[object Object]", y = "[object Promise]", L = "[object RegExp]", U = "[object Set]", j = "[object String]", A = "[object Symbol]", E = "[object WeakMap]", M = "[object ArrayBuffer]", Y = "[object DataView]", re = "[object Float32Array]", q = "[object Float64Array]", F = "[object Int8Array]", S = "[object Int16Array]", P = "[object Int32Array]", K = "[object Uint8Array]", z = "[object Uint8ClampedArray]", te = "[object Uint16Array]", W = "[object Uint32Array]", ge = /[\\^$.*+?()[\]{}|]/g, _e = /\w*$/, He = /^\[object .+?Constructor\]$/, N = /^(?:0|[1-9]\d*)$/, H = {};
  H[o] = H[i] = H[M] = H[Y] = H[a] = H[u] = H[re] = H[q] = H[F] = H[S] = H[P] = H[g] = H[b] = H[k] = H[L] = H[U] = H[j] = H[A] = H[K] = H[z] = H[te] = H[W] = !0, H[d] = H[f] = H[E] = !1;
  var ae = typeof Lr == "object" && Lr && Lr.Object === Object && Lr, Ee = typeof self == "object" && self && self.Object === Object && self, Ce = ae || Ee || Function("return this")(), Ne = t && !t.nodeType && t, pt = Ne && !0 && e && !e.nodeType && e, Qe = pt && pt.exports === Ne;
  function be(m, T) {
    return m.set(T[0], T[1]), m;
  }
  function ne(m, T) {
    return m.add(T), m;
  }
  function le(m, T) {
    for (var V = -1, X = m ? m.length : 0; ++V < X && T(m[V], V, m) !== !1; )
      ;
    return m;
  }
  function C(m, T) {
    for (var V = -1, X = T.length, Le = m.length; ++V < X; )
      m[Le + V] = T[V];
    return m;
  }
  function v(m, T, V, X) {
    for (var Le = -1, pe = m ? m.length : 0; ++Le < pe; )
      V = T(V, m[Le], Le, m);
    return V;
  }
  function _(m, T) {
    for (var V = -1, X = Array(m); ++V < m; )
      X[V] = T(V);
    return X;
  }
  function O(m, T) {
    return m == null ? void 0 : m[T];
  }
  function Q(m) {
    var T = !1;
    if (m != null && typeof m.toString != "function")
      try {
        T = !!(m + "");
      } catch {
      }
    return T;
  }
  function oe(m) {
    var T = -1, V = Array(m.size);
    return m.forEach(function(X, Le) {
      V[++T] = [Le, X];
    }), V;
  }
  function Se(m, T) {
    return function(V) {
      return m(T(V));
    };
  }
  function ve(m) {
    var T = -1, V = Array(m.size);
    return m.forEach(function(X) {
      V[++T] = X;
    }), V;
  }
  var ue = Array.prototype, ee = Function.prototype, we = Object.prototype, Xe = Ce["__core-js_shared__"], ut = function() {
    var m = /[^.]+$/.exec(Xe && Xe.keys && Xe.keys.IE_PROTO || "");
    return m ? "Symbol(src)_1." + m : "";
  }(), Je = ee.toString, ft = we.hasOwnProperty, tt = we.toString, Te = RegExp(
    "^" + Je.call(ft).replace(ge, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  ), Ve = Qe ? Ce.Buffer : void 0, at = Ce.Symbol, jt = Ce.Uint8Array, Fn = Se(Object.getPrototypeOf, Object), qe = Object.create, I = we.propertyIsEnumerable, D = ue.splice, se = Object.getOwnPropertySymbols, ce = Ve ? Ve.isBuffer : void 0, ke = Se(Object.keys, Object), Ge = jr(Ce, "DataView"), ze = jr(Ce, "Map"), ot = jr(Ce, "Promise"), lt = jr(Ce, "Set"), he = jr(Ce, "WeakMap"), Vt = jr(Object, "create"), on = dr(Ge), dn = dr(ze), $ = dr(ot), J = dr(lt), ie = dr(he), Z = at ? at.prototype : void 0, fe = Z ? Z.valueOf : void 0;
  function xe(m) {
    var T = -1, V = m ? m.length : 0;
    for (this.clear(); ++T < V; ) {
      var X = m[T];
      this.set(X[0], X[1]);
    }
  }
  function Ze() {
    this.__data__ = Vt ? Vt(null) : {};
  }
  function Ke(m) {
    return this.has(m) && delete this.__data__[m];
  }
  function ct(m) {
    var T = this.__data__;
    if (Vt) {
      var V = T[m];
      return V === r ? void 0 : V;
    }
    return ft.call(T, m) ? T[m] : void 0;
  }
  function Qt(m) {
    var T = this.__data__;
    return Vt ? T[m] !== void 0 : ft.call(T, m);
  }
  function Et(m, T) {
    var V = this.__data__;
    return V[m] = Vt && T === void 0 ? r : T, this;
  }
  xe.prototype.clear = Ze, xe.prototype.delete = Ke, xe.prototype.get = ct, xe.prototype.has = Qt, xe.prototype.set = Et;
  function Ht(m) {
    var T = -1, V = m ? m.length : 0;
    for (this.clear(); ++T < V; ) {
      var X = m[T];
      this.set(X[0], X[1]);
    }
  }
  function Xt() {
    this.__data__ = [];
  }
  function Gt(m) {
    var T = this.__data__, V = Yn(T, m);
    if (V < 0)
      return !1;
    var X = T.length - 1;
    return V == X ? T.pop() : D.call(T, V, 1), !0;
  }
  function $t(m) {
    var T = this.__data__, V = Yn(T, m);
    return V < 0 ? void 0 : T[V][1];
  }
  function Tn(m) {
    return Yn(this.__data__, m) > -1;
  }
  function Kn(m, T) {
    var V = this.__data__, X = Yn(V, m);
    return X < 0 ? V.push([m, T]) : V[X][1] = T, this;
  }
  Ht.prototype.clear = Xt, Ht.prototype.delete = Gt, Ht.prototype.get = $t, Ht.prototype.has = Tn, Ht.prototype.set = Kn;
  function fn(m) {
    var T = -1, V = m ? m.length : 0;
    for (this.clear(); ++T < V; ) {
      var X = m[T];
      this.set(X[0], X[1]);
    }
  }
  function Co() {
    this.__data__ = {
      hash: new xe(),
      map: new (ze || Ht)(),
      string: new xe()
    };
  }
  function Fr(m) {
    return fo(this, m).delete(m);
  }
  function ha(m) {
    return fo(this, m).get(m);
  }
  function Nr(m) {
    return fo(this, m).has(m);
  }
  function pa(m, T) {
    return fo(this, m).set(m, T), this;
  }
  fn.prototype.clear = Co, fn.prototype.delete = Fr, fn.prototype.get = ha, fn.prototype.has = Nr, fn.prototype.set = pa;
  function Lo(m) {
    this.__data__ = new Ht(m);
  }
  function Ot() {
    this.__data__ = new Ht();
  }
  function wn(m) {
    return this.__data__.delete(m);
  }
  function ga(m) {
    return this.__data__.get(m);
  }
  function ya(m) {
    return this.__data__.has(m);
  }
  function To(m, T) {
    var V = this.__data__;
    if (V instanceof Ht) {
      var X = V.__data__;
      if (!ze || X.length < n - 1)
        return X.push([m, T]), this;
      V = this.__data__ = new fn(X);
    }
    return V.set(m, T), this;
  }
  Lo.prototype.clear = Ot, Lo.prototype.delete = wn, Lo.prototype.get = ga, Lo.prototype.has = ya, Lo.prototype.set = To;
  function eo(m, T) {
    var V = go(m) || Ai(m) ? _(m.length, String) : [], X = V.length, Le = !!X;
    for (var pe in m)
      ft.call(m, pe) && !(Le && (pe == "length" || mc(pe, X))) && V.push(pe);
    return V;
  }
  function bn(m, T, V) {
    var X = m[T];
    (!(ft.call(m, T) && po(X, V)) || V === void 0 && !(T in m)) && (m[T] = V);
  }
  function Yn(m, T) {
    for (var V = m.length; V--; )
      if (po(m[V][0], T))
        return V;
    return -1;
  }
  function Br(m, T) {
    return m && xt(T, ts(T), m);
  }
  function R(m, T, V, X, Le, pe, je) {
    var Ye;
    if (X && (Ye = pe ? X(m, Le, pe, je) : X(m)), Ye !== void 0)
      return Ye;
    if (!Ss(m))
      return m;
    var kt = go(m);
    if (kt) {
      if (Ye = Qo(m), !T)
        return ki(m, Ye);
    } else {
      var It = ur(m), Bn = It == f || It == l;
      if (Ei(m))
        return _r(m, T);
      if (It == k || It == o || Bn && !pe) {
        if (Q(m))
          return pe ? m : {};
        if (Ye = bs(Bn ? {} : m), !T)
          return to(m, Br(Ye, m));
      } else {
        if (!H[It])
          return pe ? m : {};
        Ye = yc(m, It, R, T);
      }
    }
    je || (je = new Lo());
    var Sn = je.get(m);
    if (Sn)
      return Sn;
    if (je.set(m, Ye), !kt)
      var vr = V ? ws(m) : ts(m);
    return le(vr || m, function($i, xs) {
      vr && (xs = $i, $i = m[xs]), bn(Ye, xs, R($i, T, V, X, xs, m, je));
    }), Ye;
  }
  function ht(m) {
    return Ss(m) ? qe(m) : {};
  }
  function Xn(m, T, V) {
    var X = T(m);
    return go(m) ? X : C(X, V(m));
  }
  function Si(m) {
    return tt.call(m);
  }
  function ma(m) {
    if (!Ss(m) || kr(m))
      return !1;
    var T = yo(m) || Q(m) ? Te : He;
    return T.test(dr(m));
  }
  function ys(m) {
    if (!yn(m))
      return ke(m);
    var T = [];
    for (var V in Object(m))
      ft.call(m, V) && V != "constructor" && T.push(V);
    return T;
  }
  function _r(m, T) {
    if (T)
      return m.slice();
    var V = new m.constructor(m.length);
    return m.copy(V), V;
  }
  function No(m) {
    var T = new m.constructor(m.byteLength);
    return new jt(T).set(new jt(m)), T;
  }
  function Jo(m, T) {
    var V = T ? No(m.buffer) : m.buffer;
    return new m.constructor(V, m.byteOffset, m.byteLength);
  }
  function xi(m, T, V) {
    var X = T ? V(oe(m), !0) : oe(m);
    return v(X, be, new m.constructor());
  }
  function ms(m) {
    var T = new m.constructor(m.source, _e.exec(m));
    return T.lastIndex = m.lastIndex, T;
  }
  function gc(m, T, V) {
    var X = T ? V(ve(m), !0) : ve(m);
    return v(X, ne, new m.constructor());
  }
  function Bo(m) {
    return fe ? Object(fe.call(m)) : {};
  }
  function Zo(m, T) {
    var V = T ? No(m.buffer) : m.buffer;
    return new m.constructor(V, m.byteOffset, m.length);
  }
  function ki(m, T) {
    var V = -1, X = m.length;
    for (T || (T = Array(X)); ++V < X; )
      T[V] = m[V];
    return T;
  }
  function xt(m, T, V, X) {
    V || (V = {});
    for (var Le = -1, pe = T.length; ++Le < pe; ) {
      var je = T[Le], Ye = void 0;
      bn(V, je, Ye === void 0 ? m[je] : Ye);
    }
    return V;
  }
  function to(m, T) {
    return xt(m, ho(m), T);
  }
  function ws(m) {
    return Xn(m, ts, ho);
  }
  function fo(m, T) {
    var V = m.__data__;
    return xr(T) ? V[typeof T == "string" ? "string" : "hash"] : V.map;
  }
  function jr(m, T) {
    var V = O(m, T);
    return ma(V) ? V : void 0;
  }
  var ho = se ? Se(se, Object) : x, ur = Si;
  (Ge && ur(new Ge(new ArrayBuffer(1))) != Y || ze && ur(new ze()) != g || ot && ur(ot.resolve()) != y || lt && ur(new lt()) != U || he && ur(new he()) != E) && (ur = function(m) {
    var T = tt.call(m), V = T == k ? m.constructor : void 0, X = V ? dr(V) : void 0;
    if (X)
      switch (X) {
        case on:
          return Y;
        case dn:
          return g;
        case $:
          return y;
        case J:
          return U;
        case ie:
          return E;
      }
    return T;
  });
  function Qo(m) {
    var T = m.length, V = m.constructor(T);
    return T && typeof m[0] == "string" && ft.call(m, "index") && (V.index = m.index, V.input = m.input), V;
  }
  function bs(m) {
    return typeof m.constructor == "function" && !yn(m) ? ht(Fn(m)) : {};
  }
  function yc(m, T, V, X) {
    var Le = m.constructor;
    switch (T) {
      case M:
        return No(m);
      case a:
      case u:
        return new Le(+m);
      case Y:
        return Jo(m, X);
      case re:
      case q:
      case F:
      case S:
      case P:
      case K:
      case z:
      case te:
      case W:
        return Zo(m, X);
      case g:
        return xi(m, X, V);
      case b:
      case j:
        return new Le(m);
      case L:
        return ms(m);
      case U:
        return gc(m, X, V);
      case A:
        return Bo(m);
    }
  }
  function mc(m, T) {
    return T = T ?? s, !!T && (typeof m == "number" || N.test(m)) && m > -1 && m % 1 == 0 && m < T;
  }
  function xr(m) {
    var T = typeof m;
    return T == "string" || T == "number" || T == "symbol" || T == "boolean" ? m !== "__proto__" : m === null;
  }
  function kr(m) {
    return !!ut && ut in m;
  }
  function yn(m) {
    var T = m && m.constructor, V = typeof T == "function" && T.prototype || we;
    return m === V;
  }
  function dr(m) {
    if (m != null) {
      try {
        return Je.call(m);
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
    return R(m, !0, !0);
  }
  function po(m, T) {
    return m === T || m !== m && T !== T;
  }
  function Ai(m) {
    return Nn(m) && ft.call(m, "callee") && (!I.call(m, "callee") || tt.call(m) == o);
  }
  var go = Array.isArray;
  function es(m) {
    return m != null && wa(m.length) && !yo(m);
  }
  function Nn(m) {
    return Qn(m) && es(m);
  }
  var Ei = ce || B;
  function yo(m) {
    var T = Ss(m) ? tt.call(m) : "";
    return T == f || T == l;
  }
  function wa(m) {
    return typeof m == "number" && m > -1 && m % 1 == 0 && m <= s;
  }
  function Ss(m) {
    var T = typeof m;
    return !!m && (T == "object" || T == "function");
  }
  function Qn(m) {
    return !!m && typeof m == "object";
  }
  function ts(m) {
    return es(m) ? eo(m) : ys(m);
  }
  function x() {
    return [];
  }
  function B() {
    return !1;
  }
  e.exports = vi;
})(Iu, Iu.exports);
var HE = Iu.exports;
const h1 = /* @__PURE__ */ Aw(HE);
var qf;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.Asset = 4] = "Asset", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(qf || (qf = {}));
function OE(e, t) {
  return { type: qf.Address, version: e, hash160: t };
}
function UE(e) {
  return ca.c32address(e.version, e.hash160);
}
const DE = (e) => lE(s1(e)), FE = (e) => it(DE(e));
Dn.hmacSha256Sync = (e, ...t) => {
  const n = r1.create(s1, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function jE(e, t = "mainnet") {
  t = Qb(t), e = typeof e == "string" ? Zt(e) : e;
  const n = tE(as.P2PKH, t), r = OE(n, FE(e));
  return UE(r);
}
function RE(e, t) {
  const n = lr.decodeToken(e), r = n.payload;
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
  const s = r.issuer.publicKey, o = jE(s);
  if (t !== s) {
    if (t !== o) throw new Error("Token issuer public key does not match the verifying value");
  }
  const i = new lr.TokenVerifier(n.header.alg, s);
  if (!i)
    throw new Error("Invalid token verifier");
  if (!i.verify(e))
    throw new Error("Token verification failed");
  return n;
}
function zE(e, t = null) {
  let n;
  t ? n = RE(e, t) : n = lr.decodeToken(e);
  let r = {};
  if (n.hasOwnProperty("payload")) {
    const s = n.payload;
    if (typeof s == "string")
      throw new Error("Unexpected token payload type of string");
    s.hasOwnProperty("claim") && (r = s.claim);
  }
  return r;
}
const Wg = "_blockstackDidCheckEchoReply", VE = "echoReply", XE = "authContinuation";
function GE(e) {
  return e ? (/^[?#]/.test(e) ? e.slice(1) : e).split("&").reduce((n, r) => {
    const [s, o] = r.split("=");
    return n[s] = o ? decodeURIComponent(o.replace(/\+/g, " ")) : "", n;
  }, {}) : {};
}
function qE() {
  let e;
  if (typeof self < "u")
    e = self;
  else if (typeof window < "u")
    e = window;
  else
    return !1;
  if (!e.location || !e.localStorage)
    return !1;
  const t = e[Wg];
  if (typeof t == "boolean")
    return t;
  const n = GE(e.location.search), r = n[VE];
  if (r) {
    e[Wg] = !0;
    const s = `echo-reply-${r}`;
    return e.localStorage.setItem(s, "success"), e.setTimeout(() => {
      const o = n[XE];
      e.location.href = o;
    }, 10), !0;
  }
  return !1;
}
class Kf {
  constructor(t) {
    let n = !0;
    if (typeof window > "u" && typeof self > "u" && (n = !1), t && t.appConfig)
      this.appConfig = t.appConfig;
    else if (n)
      this.appConfig = new Mw();
    else
      throw new Mx("You need to specify options.appConfig");
    t && t.sessionStore ? this.store = t.sessionStore : n ? t ? this.store = new Ng(t.sessionOptions) : this.store = new Ng() : t ? this.store = new Tg(t.sessionOptions) : this.store = new Tg();
  }
  makeAuthRequestToken(t, n, r, s, o, i = Hx().getTime(), a = {}) {
    const u = this.appConfig;
    if (!u)
      throw new Pf("Missing AppConfig");
    return t = t || this.generateAndStoreTransitKey(), n = n || u.redirectURI(), r = r || u.manifestURI(), s = s || u.scopes, o = o || u.appDomain, BA(t, n, r, s, o, i, a);
  }
  generateAndStoreTransitKey() {
    const t = this.store.getSessionData(), n = NA();
    return t.transitKey = n, this.store.setSessionData(t), n;
  }
  getAuthResponseToken() {
    var r;
    const t = (r = qh("location", {
      throwIfUnavailable: !0,
      usageDesc: "getAuthResponseToken"
    })) == null ? void 0 : r.search;
    return new URLSearchParams(t).get("authResponse") ?? "";
  }
  isSignInPending() {
    try {
      if (qE())
        return Pa.info("protocolEchoReply detected from isSignInPending call, the page is about to redirect."), !0;
    } catch (t) {
      Pa.error(`Error checking for protocol echo reply isSignInPending: ${t}`);
    }
    return !!this.getAuthResponseToken();
  }
  isUserSignedIn() {
    return !!this.store.getSessionData().userData;
  }
  async handlePendingSignIn(t = this.getAuthResponseToken(), n = sk()) {
    const r = this.store.getSessionData();
    if (r.userData)
      throw new gl("Existing user session found.");
    const s = this.store.getSessionData().transitKey;
    this.appConfig && this.appConfig.coreNode;
    const o = lr.decodeToken(t).payload;
    if (typeof o == "string")
      throw new Error("Unexpected token payload type of string");
    if (!await OA(t))
      throw new gl("Invalid authentication response.");
    let a = o.private_key, u = o.core_token;
    if (Od(o.version, "1.1.0"))
      if (s !== void 0 && s != null) {
        if (o.private_key !== void 0 && o.private_key !== null)
          try {
            a = await Cg(s, o.private_key);
          } catch {
            if (Pa.warn("Failed decryption of appPrivateKey, will try to use as given"), !Dn.isValidPrivateKey(o.private_key))
              throw new gl("Failed decrypting appPrivateKey. Usually means that the transit key has changed during login.");
          }
        if (u != null)
          try {
            u = await Cg(s, u);
          } catch {
            Pa.info("Failed decryption of coreSessionToken, will try to use as given");
          }
      } else
        throw new gl("Authenticating with protocol > 1.1.0 requires transit key, and none found.");
    let d = Kx, f;
    Od(o.version, "1.2.0") && o.hubUrl !== null && o.hubUrl !== void 0 && (d = o.hubUrl), Od(o.version, "1.3.0") && o.associationToken !== null && o.associationToken !== void 0 && (f = o.associationToken);
    const l = {
      profile: o.profile,
      email: o.email,
      decentralizedID: o.iss,
      identityAddress: Wb(o.iss),
      appPrivateKey: a,
      coreSessionToken: u,
      authResponseToken: t,
      hubUrl: d,
      appPrivateKeyFromWalletSalt: o.appPrivateKeyFromWalletSalt,
      coreNode: o.blockstackAPIUrl,
      gaiaAssociationToken: f
    }, g = o.profile_url;
    if (!l.profile && g) {
      const b = await n(g);
      if (!b.ok)
        l.profile = Object.assign({}, Nx);
      else {
        const k = await b.text(), y = JSON.parse(k);
        l.profile = zE(y[0].token);
      }
    } else
      l.profile = o.profile;
    return r.userData = l, this.store.setSessionData(r), l;
  }
  loadUserData() {
    const t = this.store.getSessionData().userData;
    if (!t)
      throw new Pf("No user data found. Did the user sign in?");
    return t;
  }
  encryptContent(t, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), Kv(t, r);
  }
  decryptContent(t, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), Yv(t, r);
  }
  signUserOut(t) {
    this.store.deleteSessionData(), t && typeof location < "u" && location.href && (location.href = t);
  }
}
Kf.prototype.makeAuthRequest = Kf.prototype.makeAuthRequestToken;
const KE = () => typeof window > "u" ? [] : window.webbtc_stx_providers ? window.webbtc_stx_providers : [], YE = (e = []) => {
  if (typeof window > "u")
    return [];
  const t = KE(), n = e.filter((r) => t.find((o) => o.id === r.id) ? !1 : !!sd(r.id));
  return t.concat(n);
}, sd = (e) => e == null ? void 0 : e.split(".").reduce((t, n) => t == null ? void 0 : t[n], window), p1 = "STX_PROVIDER", fs = () => typeof window > "u" ? null : window.localStorage.getItem(p1), WE = (e) => {
  typeof window < "u" && window.localStorage.setItem(p1, e);
}, JE = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function ZE(e, t) {
  const n = {};
  return Object.assign(n, JE, t), await fetch(e, n);
}
function QE(e) {
  let t = ZE, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function e3(...e) {
  const { fetchLib: t, middlewares: n } = QE(e);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const u of n)
      typeof u.pre == "function" && (i = await Promise.resolve(u.pre({
        fetch: t,
        ...i
      })) ?? i);
    let a = await t(i.url, i.init);
    for (const u of n)
      typeof u.post == "function" && (a = await Promise.resolve(u.post({
        fetch: t,
        url: i.url,
        init: i.init,
        response: (a == null ? void 0 : a.clone()) ?? a
      })) ?? a);
    return a;
  };
}
var Qa;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(Qa || (Qa = {}));
var Wi;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Wi || (Wi = {}));
var Jg;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Jg || (Jg = {}));
const t3 = "https://api.mainnet.hiro.so", n3 = "https://api.testnet.hiro.so", r3 = "http://localhost:3999", o3 = ["mainnet", "testnet", "devnet", "mocknet"];
class Ji {
  constructor(t) {
    this.version = Wi.Mainnet, this.chainId = Qa.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === Wi.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = t.url, this.fetchFn = t.fetchFn ?? e3();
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
Ji.fromName = (e) => {
  switch (e) {
    case "mainnet":
      return new Yf();
    case "testnet":
      return new Wf();
    case "devnet":
      return new s3();
    case "mocknet":
      return new g1();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${o3.join(", ")}`);
  }
};
Ji.fromNameOrNetwork = (e) => typeof e != "string" && "version" in e ? e : Ji.fromName(e);
class Yf extends Ji {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? t3,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Wi.Mainnet, this.chainId = Qa.Mainnet;
  }
}
class Wf extends Ji {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? n3,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Wi.Testnet, this.chainId = Qa.Testnet;
  }
}
class g1 extends Ji {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? r3,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Wi.Testnet, this.chainId = Qa.Testnet;
  }
}
const s3 = g1;
var Zi;
(function(e) {
  e[e.Mainnet = 1] = "Mainnet", e[e.Testnet = 2147483648] = "Testnet";
})(Zi || (Zi = {}));
var Cu;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Cu || (Cu = {}));
Zi.Mainnet;
var Qi;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Qi || (Qi = {}));
var ea;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(ea || (ea = {}));
Qi.Mainnet;
const i3 = {
  chainId: Zi.Mainnet,
  transactionVersion: Qi.Mainnet,
  peerNetworkId: Cu.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: ea.MainnetSingleSig,
    multiSig: ea.MainnetMultiSig
  },
  client: { baseUrl: Nw }
}, Jf = {
  chainId: Zi.Testnet,
  transactionVersion: Qi.Testnet,
  peerNetworkId: Cu.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: ea.TestnetSingleSig,
    multiSig: ea.TestnetMultiSig
  },
  client: { baseUrl: Bw }
}, uu = {
  ...Jf,
  addressVersion: { ...Jf.addressVersion },
  magicBytes: "id",
  client: { baseUrl: _w }
}, a3 = {
  ...uu,
  addressVersion: { ...uu.addressVersion },
  client: { ...uu.client }
};
function c3(e) {
  switch (e) {
    case "mainnet":
      return i3;
    case "testnet":
      return Jf;
    case "devnet":
      return uu;
    case "mocknet":
      return a3;
    default:
      throw new Error(`Unknown network name: ${e}`);
  }
}
function l3(e) {
  return typeof e == "string" ? c3(e) : e;
}
function u3(e) {
  const t = Object.values(e).filter((r) => typeof r == "number"), n = new Set(t);
  return (r) => n.has(r);
}
const Zg = /* @__PURE__ */ new Map();
function y1(e, t) {
  const n = Zg.get(e);
  if (n !== void 0)
    return n(t);
  const r = u3(e);
  return Zg.set(e, r), y1(e, t);
}
let gn = class {
  constructor(t) {
    this.consumed = 0, this.source = typeof t == "string" ? Zt(t) : t;
  }
  readBytes(t) {
    const n = this.source.subarray(this.consumed, this.consumed + t);
    return this.consumed += t, n;
  }
  readUInt32BE() {
    return tk(this.readBytes(4), 0);
  }
  readUInt8() {
    return Qx(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return Jx(this.readBytes(2), 0);
  }
  readBigUIntLE(t) {
    const n = this.readBytes(t).slice().reverse(), r = it(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(t) {
    const n = this.readBytes(t), r = it(n);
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
    if (y1(t, r))
      return r;
    throw n(r);
  }
};
const d3 = 128, f3 = 128, m1 = 16, Ri = 32, Zf = 80, id = 65, h3 = 32, p3 = 64, Lu = 34, g3 = 1 + 16 * 1024 * 1024, y3 = 165, m3 = 16, w3 = 16, b3 = 20, S3 = w3 + 2 + b3, x3 = S3 + 4, k3 = g3 + (y3 + m3 * x3);
var rn;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(rn || (rn = {}));
var Qf;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3", e[e.Clarity4 = 4] = "Clarity4", e[e.Clarity5 = 5] = "Clarity5", e[e.Clarity6 = 6] = "Clarity6";
})(Qf || (Qf = {}));
var Xr;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(Xr || (Xr = {}));
const Vd = ["onChainOnly", "offChainOnly", "any"];
Vd[0] + "", Xr.OnChainOnly, Vd[1] + "", Xr.OffChainOnly, Vd[2] + "", Xr.Any, Xr.OnChainOnly + "", Xr.OnChainOnly, Xr.OffChainOnly + "", Xr.OffChainOnly, Xr.Any + "", Xr.Any;
var Tu;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny", e[e.Originator = 3] = "Originator";
})(Tu || (Tu = {}));
var kn;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible", e[e.Staking = 3] = "Staking", e[e.PoX = 4] = "PoX";
})(kn || (kn = {}));
var On;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(On || (On = {}));
var un;
(function(e) {
  e[e.P2PKH = 0] = "P2PKH", e[e.P2SH = 1] = "P2SH", e[e.P2WPKH = 2] = "P2WPKH", e[e.P2WSH = 3] = "P2WSH", e[e.P2SHNonSequential = 5] = "P2SHNonSequential", e[e.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(un || (un = {}));
var Ln;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(Ln || (Ln = {}));
var Pc;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(Pc || (Pc = {}));
var eh;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend", e[e.MaybeSent = 18] = "MaybeSent";
})(eh || (eh = {}));
var th;
(function(e) {
  e[e.WillNotPerform = 48] = "WillNotPerform", e[e.MayPerform = 49] = "MayPerform", e[e.WillPerform = 50] = "WillPerform";
})(th || (th = {}));
var Cr;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(Cr || (Cr = {}));
var Qg;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Qg || (Qg = {}));
var nh;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended", e[e.ExtendedRuntime = 2] = "ExtendedRuntime", e[e.ExtendedReadCount = 3] = "ExtendedReadCount", e[e.ExtendedReadLength = 4] = "ExtendedReadLength", e[e.ExtendedWriteCount = 5] = "ExtendedWriteCount", e[e.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(nh || (nh = {}));
var vo;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(vo || (vo = {}));
var ey;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.ServerFailureDatabase = "ServerFailureDatabase", e.ServerFailureOther = "ServerFailureOther";
})(ey || (ey = {}));
let ad = class extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, Ha = class extends ad {
  constructor(t) {
    super(t);
  }
}, Er = class extends ad {
  constructor(t) {
    super(t);
  }
}, Nu = class extends ad {
  constructor(t) {
    super(t);
  }
}, Hi = class extends ad {
  constructor(t) {
    super(t);
  }
};
function rh(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function v3(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function w1(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function A3(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  rh(e.outputLen), rh(e.blockLen);
}
function E3(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function $3(e, t) {
  w1(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Oi = {
  number: rh,
  bool: v3,
  bytes: w1,
  hash: A3,
  exists: E3,
  output: $3
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Xd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Ho = (e, t) => e << 32 - t | e >>> t, I3 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!I3)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function C3(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function fp(e) {
  if (typeof e == "string" && (e = C3(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let b1 = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function la(e) {
  const t = (r) => e().update(fp(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let S1 = class extends b1 {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, Oi.hash(t);
    const r = fp(n);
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
    return Oi.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    Oi.exists(this), Oi.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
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
const x1 = (e, t, n) => new S1(e, t).update(n).digest();
x1.create = (e, t) => new S1(e, t);
function L3(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
let hp = class extends b1 {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = Xd(this.buffer);
  }
  update(t) {
    Oi.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = fp(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = Xd(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Oi.exists(this), Oi.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    L3(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = Xd(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      a.setUint32(4 * l, f[l], o);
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
const T3 = (e, t, n) => e & t ^ ~e & n, N3 = (e, t, n) => e & t ^ e & n ^ t & n, B3 = new Uint32Array([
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
]), Ds = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Fs = new Uint32Array(64);
let k1 = class extends hp {
  constructor() {
    super(64, 32, 8, !1), this.A = Ds[0] | 0, this.B = Ds[1] | 0, this.C = Ds[2] | 0, this.D = Ds[3] | 0, this.E = Ds[4] | 0, this.F = Ds[5] | 0, this.G = Ds[6] | 0, this.H = Ds[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: u } = this;
    return [t, n, r, s, o, i, a, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      Fs[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Fs[l - 15], b = Fs[l - 2], k = Ho(g, 7) ^ Ho(g, 18) ^ g >>> 3, y = Ho(b, 17) ^ Ho(b, 19) ^ b >>> 10;
      Fs[l] = y + Fs[l - 7] + k + Fs[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = Ho(a, 6) ^ Ho(a, 11) ^ Ho(a, 25), b = f + g + T3(a, u, d) + B3[l] + Fs[l] | 0, y = (Ho(r, 2) ^ Ho(r, 13) ^ Ho(r, 22)) + N3(r, s, o) | 0;
      f = d, d = u, u = a, a = i + b | 0, i = o, o = s, s = r, r = b + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    Fs.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, _3 = class extends k1 {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const pp = la(() => new k1());
la(() => new _3());
const M3 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), v1 = Uint8Array.from({ length: 16 }, (e, t) => t), P3 = v1.map((e) => (9 * e + 5) % 16);
let gp = [v1], yp = [P3];
for (let e = 0; e < 4; e++)
  for (let t of [gp, yp])
    t.push(t[e].map((n) => M3[n]));
const A1 = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), H3 = gp.map((e, t) => e.map((n) => A1[t][n])), O3 = yp.map((e, t) => e.map((n) => A1[t][n])), U3 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), D3 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Ll = (e, t) => e << t | e >>> 32 - t;
function ty(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Tl = new Uint32Array(16);
let F3 = class extends hp {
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
      Tl[b] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, u = a, d = this.h3 | 0, f = d, l = this.h4 | 0, g = l;
    for (let b = 0; b < 5; b++) {
      const k = 4 - b, y = U3[b], L = D3[b], U = gp[b], j = yp[b], A = H3[b], E = O3[b];
      for (let M = 0; M < 16; M++) {
        const Y = Ll(r + ty(b, o, a, d) + Tl[U[M]] + y, A[M]) + l | 0;
        r = l, l = d, d = Ll(a, 10) | 0, a = o, o = Y;
      }
      for (let M = 0; M < 16; M++) {
        const Y = Ll(s + ty(k, i, u, f) + Tl[j[M]] + L, E[M]) + g | 0;
        s = g, g = f, f = Ll(u, 10) | 0, u = i, i = Y;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    Tl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const j3 = la(() => new F3()), Nl = BigInt(2 ** 32 - 1), oh = BigInt(32);
function E1(e, t = !1) {
  return t ? { h: Number(e & Nl), l: Number(e >> oh & Nl) } : { h: Number(e >> oh & Nl) | 0, l: Number(e & Nl) | 0 };
}
function R3(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = E1(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const z3 = (e, t) => BigInt(e >>> 0) << oh | BigInt(t >>> 0), V3 = (e, t, n) => e >>> n, X3 = (e, t, n) => e << 32 - n | t >>> n, G3 = (e, t, n) => e >>> n | t << 32 - n, q3 = (e, t, n) => e << 32 - n | t >>> n, K3 = (e, t, n) => e << 64 - n | t >>> n - 32, Y3 = (e, t, n) => e >>> n - 32 | t << 64 - n, W3 = (e, t) => t, J3 = (e, t) => e, Z3 = (e, t, n) => e << n | t >>> 32 - n, Q3 = (e, t, n) => t << n | e >>> 32 - n, e4 = (e, t, n) => t << n - 32 | e >>> 64 - n, t4 = (e, t, n) => e << n - 32 | t >>> 64 - n;
function n4(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const r4 = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), o4 = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, s4 = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), i4 = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, a4 = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), c4 = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Bt = {
  fromBig: E1,
  split: R3,
  toBig: z3,
  shrSH: V3,
  shrSL: X3,
  rotrSH: G3,
  rotrSL: q3,
  rotrBH: K3,
  rotrBL: Y3,
  rotr32H: W3,
  rotr32L: J3,
  rotlSH: Z3,
  rotlSL: Q3,
  rotlBH: e4,
  rotlBL: t4,
  add: n4,
  add3L: r4,
  add3H: o4,
  add4L: s4,
  add4H: i4,
  add5H: c4,
  add5L: a4
}, [l4, u4] = Bt.split([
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
].map((e) => BigInt(e))), js = new Uint32Array(80), Rs = new Uint32Array(80);
let cd = class extends hp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: u, Eh: d, El: f, Fh: l, Fl: g, Gh: b, Gl: k, Hh: y, Hl: L } = this;
    return [t, n, r, s, o, i, a, u, d, f, l, g, b, k, y, L];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u, d, f, l, g, b, k, y, L) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = k | 0, this.Hh = y | 0, this.Hl = L | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      js[A] = t.getUint32(n), Rs[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const E = js[A - 15] | 0, M = Rs[A - 15] | 0, Y = Bt.rotrSH(E, M, 1) ^ Bt.rotrSH(E, M, 8) ^ Bt.shrSH(E, M, 7), re = Bt.rotrSL(E, M, 1) ^ Bt.rotrSL(E, M, 8) ^ Bt.shrSL(E, M, 7), q = js[A - 2] | 0, F = Rs[A - 2] | 0, S = Bt.rotrSH(q, F, 19) ^ Bt.rotrBH(q, F, 61) ^ Bt.shrSH(q, F, 6), P = Bt.rotrSL(q, F, 19) ^ Bt.rotrBL(q, F, 61) ^ Bt.shrSL(q, F, 6), K = Bt.add4L(re, P, Rs[A - 7], Rs[A - 16]), z = Bt.add4H(K, Y, S, js[A - 7], js[A - 16]);
      js[A] = z | 0, Rs[A] = K | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: u, Dh: d, Dl: f, Eh: l, El: g, Fh: b, Fl: k, Gh: y, Gl: L, Hh: U, Hl: j } = this;
    for (let A = 0; A < 80; A++) {
      const E = Bt.rotrSH(l, g, 14) ^ Bt.rotrSH(l, g, 18) ^ Bt.rotrBH(l, g, 41), M = Bt.rotrSL(l, g, 14) ^ Bt.rotrSL(l, g, 18) ^ Bt.rotrBL(l, g, 41), Y = l & b ^ ~l & y, re = g & k ^ ~g & L, q = Bt.add5L(j, M, re, u4[A], Rs[A]), F = Bt.add5H(q, U, E, Y, l4[A], js[A]), S = q | 0, P = Bt.rotrSH(r, s, 28) ^ Bt.rotrBH(r, s, 34) ^ Bt.rotrBH(r, s, 39), K = Bt.rotrSL(r, s, 28) ^ Bt.rotrBL(r, s, 34) ^ Bt.rotrBL(r, s, 39), z = r & o ^ r & a ^ o & a, te = s & i ^ s & u ^ i & u;
      U = y | 0, j = L | 0, y = b | 0, L = k | 0, b = l | 0, k = g | 0, { h: l, l: g } = Bt.add(d | 0, f | 0, F | 0, S | 0), d = a | 0, f = u | 0, a = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const W = Bt.add3L(S, K, te);
      r = Bt.add3H(W, F, P, z), s = W | 0;
    }
    ({ h: r, l: s } = Bt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Bt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: u } = Bt.add(this.Ch | 0, this.Cl | 0, a | 0, u | 0), { h: d, l: f } = Bt.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: l, l: g } = Bt.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: b, l: k } = Bt.add(this.Fh | 0, this.Fl | 0, b | 0, k | 0), { h: y, l: L } = Bt.add(this.Gh | 0, this.Gl | 0, y | 0, L | 0), { h: U, l: j } = Bt.add(this.Hh | 0, this.Hl | 0, U | 0, j | 0), this.set(r, s, o, i, a, u, d, f, l, g, b, k, y, L, U, j);
  }
  roundClean() {
    js.fill(0), Rs.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, d4 = class extends cd {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, f4 = class extends cd {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, h4 = class extends cd {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
la(() => new cd());
la(() => new d4());
const p4 = la(() => new f4());
la(() => new h4());
var Yt;
(function(e) {
  e.Int = "int", e.UInt = "uint", e.Buffer = "buffer", e.BoolTrue = "true", e.BoolFalse = "false", e.PrincipalStandard = "address", e.PrincipalContract = "contract", e.ResponseOk = "ok", e.ResponseErr = "err", e.OptionalNone = "none", e.OptionalSome = "some", e.List = "list", e.Tuple = "tuple", e.StringASCII = "ascii", e.StringUTF8 = "utf8";
})(Yt || (Yt = {}));
var Zn;
(function(e) {
  e[e.int = 0] = "int", e[e.uint = 1] = "uint", e[e.buffer = 2] = "buffer", e[e.true = 3] = "true", e[e.false = 4] = "false", e[e.address = 5] = "address", e[e.contract = 6] = "contract", e[e.ok = 7] = "ok", e[e.err = 8] = "err", e[e.none = 9] = "none", e[e.some = 10] = "some", e[e.list = 11] = "list", e[e.tuple = 12] = "tuple", e[e.ascii = 13] = "ascii", e[e.utf8 = 14] = "utf8";
})(Zn || (Zn = {}));
function mp(e) {
  return Zn[e];
}
const g4 = () => ({ type: Yt.BoolTrue }), y4 = () => ({ type: Yt.BoolFalse }), m4 = (e) => {
  if (e.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: Yt.Buffer, value: it(e) };
}, ny = BigInt("0xffffffffffffffffffffffffffffffff"), w4 = BigInt(0), ry = BigInt("0x7fffffffffffffffffffffffffffffff"), oy = BigInt("-170141183460469231731687303715884105728"), b4 = (e) => {
  typeof e == "string" && e.toLowerCase().startsWith("0x") && (e = Of(Zt(e))), Dr(e, Uint8Array) && (e = Of(e));
  const t = wr(e);
  if (t > ry)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${ry}`);
  if (t < oy)
    throw new RangeError(`Cannot construct clarity integer form value less than ${oy}`);
  return { type: Yt.Int, value: t };
}, S4 = (e) => {
  const t = wr(e);
  if (t < w4)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (t > ny)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${ny}`);
  return { type: Yt.UInt, value: t };
};
function x4(e) {
  return { type: Yt.List, value: e };
}
function $1() {
  return { type: Yt.OptionalNone };
}
function I1(e) {
  return { type: Yt.OptionalSome, value: e };
}
var Re;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.Asset = 4] = "Asset", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(Re || (Re = {}));
function k4() {
  return {
    type: Re.Address,
    version: ea.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function sy(e) {
  if (e && H1(e, Lu))
    throw new Error(`Memo exceeds maximum length of ${Lu} bytes`);
  return { type: Re.MemoString, content: e };
}
function wp(e, t) {
  return {
    type: Re.LengthPrefixedList,
    lengthPrefixBytes: t || 4,
    values: e
  };
}
function sh(e) {
  if (Zt(e).byteLength != id)
    throw Error("Invalid signature");
  return {
    type: Re.MessageSignature,
    data: e
  };
}
function v4(e, t, n) {
  return typeof e == "string" && (e = D4(e)), typeof n == "string" && (n = sy(n)), {
    type: Re.Payload,
    payloadType: rn.TokenTransfer,
    recipient: e,
    amount: wr(t),
    memo: n ?? sy("")
  };
}
function A4(e, t, n, r) {
  return typeof t == "string" && (t = Io(t)), typeof n == "string" && (n = Io(n)), {
    type: Re.Payload,
    payloadType: rn.ContractCall,
    contractAddress: typeof e == "string" ? bi(e) : e,
    contractName: t,
    functionName: n,
    functionArgs: r
  };
}
function E4(e) {
  return Io(e, 4, 1e5);
}
function iy(e, t, n) {
  return typeof e == "string" && (e = Io(e)), typeof t == "string" && (t = E4(t)), typeof n == "number" ? {
    type: Re.Payload,
    payloadType: rn.VersionedSmartContract,
    clarityVersion: n,
    contractName: e,
    codeBody: t
  } : {
    type: Re.Payload,
    payloadType: rn.SmartContract,
    contractName: e,
    codeBody: t
  };
}
function $4() {
  return { type: Re.Payload, payloadType: rn.PoisonMicroblock };
}
function ay(e, t) {
  if (e.byteLength != Ri)
    throw Error(`Coinbase buffer size must be ${Ri} bytes`);
  return t != null ? {
    type: Re.Payload,
    payloadType: rn.CoinbaseToAltRecipient,
    coinbaseBytes: e,
    recipient: t
  } : {
    type: Re.Payload,
    payloadType: rn.Coinbase,
    coinbaseBytes: e
  };
}
function I4(e, t, n) {
  if (e.byteLength != Ri)
    throw Error(`Coinbase buffer size must be ${Ri} bytes`);
  if (n.byteLength != Zf)
    throw Error(`VRF proof buffer size must be ${Zf} bytes`);
  return {
    type: Re.Payload,
    payloadType: rn.NakamotoCoinbase,
    coinbaseBytes: e,
    recipient: t.type === Yt.OptionalSome ? t.value : void 0,
    vrfProof: n
  };
}
function C4(e, t, n, r, s, o, i) {
  return {
    type: Re.Payload,
    payloadType: rn.TenureChange,
    tenureHash: e,
    previousTenureHash: t,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function Io(e, t, n) {
  const r = t || 1, s = n || d3;
  if (H1(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Re.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function L4(e, t, n) {
  return {
    type: Re.Asset,
    address: bi(e),
    contractName: Io(t),
    assetName: Io(n)
  };
}
function bi(e) {
  const t = ca.c32addressDecode(e);
  return {
    type: Re.Address,
    version: t[0],
    hash160: t[1]
  };
}
function T4(e, t) {
  const n = bi(e), r = Io(t);
  return {
    type: Re.Principal,
    prefix: Cr.Contract,
    address: n,
    contractName: r
  };
}
function N4(e) {
  const t = bi(e);
  return {
    type: Re.Principal,
    prefix: Cr.Standard,
    address: t
  };
}
function Oa(e, t) {
  return {
    pubKeyEncoding: e,
    type: Re.TransactionAuthField,
    contents: t
  };
}
function ss(e) {
  switch (e.type) {
    case Re.Address:
      return sl(e);
    case Re.Principal:
      return C1(e);
    case Re.LengthPrefixedString:
      return tc(e);
    case Re.MemoString:
      return _4(e);
    case Re.Asset:
      return T1(e);
    case Re.PostCondition:
      return B1(e);
    case Re.PublicKey:
      return ch(e);
    case Re.LengthPrefixedList:
      return bp(e);
    case Re.Payload:
      return _1(e);
    case Re.TransactionAuthField:
      return U4(e);
    case Re.MessageSignature:
      return Sp(e);
  }
}
function sl(e) {
  const t = [];
  return t.push(Zt(el(e.version, 1))), t.push(Zt(e.hash160)), zn(t);
}
function ec(e) {
  const t = Dr(e, gn) ? e : new gn(e), n = Ku(it(t.readBytes(1))), r = it(t.readBytes(20));
  return { type: Re.Address, version: n, hash160: r };
}
function C1(e) {
  const t = [];
  return t.push(e.prefix), (e.prefix === Cr.Standard || e.prefix === Cr.Contract) && t.push(sl(e.address)), e.prefix === Cr.Contract && t.push(tc(e.contractName)), zn(t);
}
function B4(e) {
  const t = Dr(e, gn) ? e : new gn(e), n = t.readUInt8Enum(Cr, (o) => {
    throw new Er(`Unexpected Principal payload type: ${o}`);
  });
  if (n === Cr.Origin)
    return { type: Re.Principal, prefix: n };
  const r = ec(t);
  if (n === Cr.Standard)
    return { type: Re.Principal, prefix: n, address: r };
  const s = ao(t);
  return {
    type: Re.Principal,
    prefix: n,
    address: r,
    contractName: s
  };
}
function tc(e) {
  const t = [], n = sa(e.content), r = n.byteLength;
  return t.push(Zt(el(r, e.lengthPrefixBytes))), t.push(n), zn(t);
}
function ao(e, t, n) {
  t = t || 1;
  const r = Dr(e, gn) ? e : new gn(e), s = Ku(it(r.readBytes(t))), o = tl(r.readBytes(s));
  return Io(o, t, n ?? 128);
}
function _4(e) {
  const t = [], n = sa(e.content), r = a$(it(n), Lu * 2);
  return t.push(Zt(r)), zn(t);
}
function L1(e) {
  const t = Dr(e, gn) ? e : new gn(e);
  let n = tl(t.readBytes(Lu));
  return n = n.replace(/\u0000*$/, ""), { type: Re.MemoString, content: n };
}
function T1(e) {
  const t = [];
  return t.push(sl(e.address)), t.push(tc(e.contractName)), t.push(tc(e.assetName)), zn(t);
}
function ih(e) {
  const t = Dr(e, gn) ? e : new gn(e);
  return {
    type: Re.Asset,
    address: ec(t),
    contractName: ao(t),
    assetName: ao(t)
  };
}
function bp(e) {
  const t = e.values, n = [];
  n.push(Zt(el(t.length, e.lengthPrefixBytes)));
  for (const r of t)
    n.push(ss(r));
  return zn(n);
}
function N1(e, t, n) {
  const r = Dr(e, gn) ? e : new gn(e), s = Ku(it(r.readBytes(4))), o = [];
  for (let i = 0; i < s; i++)
    switch (t) {
      case Re.Address:
        o.push(ec(r));
        break;
      case Re.LengthPrefixedString:
        o.push(ao(r));
        break;
      case Re.MemoString:
        o.push(L1(r));
        break;
      case Re.Asset:
        o.push(ih(r));
        break;
      case Re.PostCondition:
        o.push(P4(r));
        break;
      case Re.PublicKey:
        o.push(lh(r));
        break;
      case Re.TransactionAuthField:
        o.push(O4(r));
        break;
    }
  return wp(o, n);
}
function M4(e) {
  return it(B1(e));
}
function B1(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(C1(e.principal)), (e.conditionType === kn.Fungible || e.conditionType === kn.NonFungible) && t.push(T1(e.asset)), e.conditionType === kn.NonFungible && t.push(zo(e.assetName)), t.push(e.conditionCode), e.conditionType === kn.STX || e.conditionType === kn.Fungible || e.conditionType === kn.Staking) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new Ha("The post-condition amount may not be larger than 8 bytes");
    t.push(pi(e.amount, 8));
  }
  return zn(t);
}
function P4(e) {
  const t = Dr(e, gn) ? e : new gn(e), n = t.readUInt8Enum(kn, (a) => {
    throw new Er(`Could not read ${a} as PostConditionType`);
  }), r = B4(t);
  let s, o, i;
  switch (n) {
    case kn.STX:
      return s = t.readUInt8Enum(Pc, (u) => {
        throw new Er(`Could not read ${u} as FungibleConditionCode`);
      }), i = BigInt(`0x${it(t.readBytes(8))}`), {
        type: Re.PostCondition,
        conditionType: kn.STX,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case kn.Fungible:
      return o = ih(t), s = t.readUInt8Enum(Pc, (u) => {
        throw new Er(`Could not read ${u} as FungibleConditionCode`);
      }), i = BigInt(`0x${it(t.readBytes(8))}`), {
        type: Re.PostCondition,
        conditionType: kn.Fungible,
        principal: r,
        conditionCode: s,
        amount: i,
        asset: o
      };
    case kn.NonFungible:
      o = ih(t);
      const a = jo(t);
      return s = t.readUInt8Enum(eh, (u) => {
        throw new Er(`Could not read ${u} as FungibleConditionCode`);
      }), {
        type: Re.PostCondition,
        conditionType: kn.NonFungible,
        principal: r,
        conditionCode: s,
        asset: o,
        assetName: a
      };
    case kn.Staking:
      return s = t.readUInt8Enum(Pc, (u) => {
        throw new Er(`Could not read ${u} as FungibleConditionCode`);
      }), i = BigInt(`0x${it(t.readBytes(8))}`), {
        type: Re.PostCondition,
        conditionType: kn.Staking,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case kn.PoX: {
      const u = t.readUInt8Enum(th, (d) => {
        throw new Er(`Could not read ${d} as PoxConditionCode`);
      });
      return {
        type: Re.PostCondition,
        conditionType: kn.PoX,
        principal: r,
        conditionCode: u
      };
    }
  }
}
function _1(e) {
  const t = [];
  switch (t.push(e.payloadType), e.payloadType) {
    case rn.TokenTransfer:
      t.push(zo(e.recipient)), t.push(pi(e.amount, 8)), t.push(ss(e.memo));
      break;
    case rn.ContractCall:
      t.push(ss(e.contractAddress)), t.push(ss(e.contractName)), t.push(ss(e.functionName));
      const n = new Uint8Array(4);
      Xi(n, e.functionArgs.length, 0), t.push(n), e.functionArgs.forEach((r) => {
        t.push(zo(r));
      });
      break;
    case rn.SmartContract:
      t.push(ss(e.contractName)), t.push(ss(e.codeBody));
      break;
    case rn.VersionedSmartContract:
      t.push(e.clarityVersion), t.push(ss(e.contractName)), t.push(ss(e.codeBody));
      break;
    case rn.PoisonMicroblock:
      break;
    case rn.Coinbase:
      t.push(e.coinbaseBytes);
      break;
    case rn.CoinbaseToAltRecipient:
      t.push(e.coinbaseBytes), t.push(zo(e.recipient));
      break;
    case rn.NakamotoCoinbase:
      t.push(e.coinbaseBytes), t.push(zo(e.recipient ? I1(e.recipient) : $1())), t.push(e.vrfProof);
      break;
    case rn.TenureChange:
      t.push(Zt(e.tenureHash)), t.push(Zt(e.previousTenureHash)), t.push(Zt(e.burnViewHash)), t.push(Zt(e.previousTenureEnd)), t.push(Xi(new Uint8Array(4), e.previousTenureBlocks)), t.push(ek(new Uint8Array(1), e.cause)), t.push(Zt(e.publicKeyHash));
      break;
  }
  return zn(t);
}
function H4(e) {
  const t = Dr(e, gn) ? e : new gn(e);
  switch (t.readUInt8Enum(rn, (r) => {
    throw new Error(`Cannot recognize PayloadType: ${r}`);
  })) {
    case rn.TokenTransfer:
      const r = jo(t), s = wr(t.readBytes(8)), o = L1(t);
      return v4(r, s, o);
    case rn.ContractCall:
      const i = ec(t), a = ao(t), u = ao(t), d = [], f = t.readUInt32BE();
      for (let E = 0; E < f; E++) {
        const M = jo(t);
        d.push(M);
      }
      return A4(i, a, u, d);
    case rn.SmartContract:
      const l = ao(t), g = ao(t, 4, 1e5);
      return iy(l, g);
    case rn.VersionedSmartContract: {
      const E = t.readUInt8Enum(Qf, (re) => {
        throw new Error(`Cannot recognize ClarityVersion: ${re}`);
      }), M = ao(t), Y = ao(t, 4, k3);
      return iy(M, Y, E);
    }
    case rn.PoisonMicroblock:
      return $4();
    case rn.Coinbase: {
      const E = t.readBytes(Ri);
      return ay(E);
    }
    case rn.CoinbaseToAltRecipient: {
      const E = t.readBytes(Ri), M = jo(t);
      return ay(E, M);
    }
    case rn.NakamotoCoinbase: {
      const E = t.readBytes(Ri), M = jo(t), Y = t.readBytes(Zf);
      return I4(E, M, Y);
    }
    case rn.TenureChange:
      const b = it(t.readBytes(20)), k = it(t.readBytes(20)), y = it(t.readBytes(20)), L = it(t.readBytes(32)), U = t.readUInt32BE(), j = t.readUInt8Enum(nh, (E) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${E}`);
      }), A = it(t.readBytes(20));
      return C4(b, k, y, L, U, j, A);
  }
}
function ah(e) {
  const t = Dr(e, gn) ? e : new gn(e);
  return sh(it(t.readBytes(id)));
}
function O4(e) {
  const t = Dr(e, gn) ? e : new gn(e), n = t.readUInt8Enum(vo, (r) => {
    throw new Er(`Could not read ${r} as AuthFieldType`);
  });
  switch (n) {
    case vo.PublicKeyCompressed:
      return Oa(Ln.Compressed, lh(t));
    case vo.PublicKeyUncompressed:
      return Oa(Ln.Uncompressed, uc(w$(lh(t).data)));
    case vo.SignatureCompressed:
      return Oa(Ln.Compressed, ah(t));
    case vo.SignatureUncompressed:
      return Oa(Ln.Uncompressed, ah(t));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(n)}`);
  }
}
function Sp(e) {
  return Zt(e.data);
}
function U4(e) {
  const t = [];
  switch (e.contents.type) {
    case Re.PublicKey:
      t.push(e.pubKeyEncoding === Ln.Compressed ? vo.PublicKeyCompressed : vo.PublicKeyUncompressed), t.push(Zt(m$(e.contents.data)));
      break;
    case Re.MessageSignature:
      t.push(e.pubKeyEncoding === Ln.Compressed ? vo.SignatureCompressed : vo.SignatureUncompressed), t.push(Sp(e.contents));
      break;
  }
  return zn(t);
}
function ch(e) {
  return e.data.slice();
}
function lh(e) {
  const t = Dr(e, gn) ? e : new gn(e), n = t.readUInt8(), r = n === 4 ? p3 : h3;
  return uc(zn([n, t.readBytes(r)]));
}
function xp(e, t, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((t === un.P2PKH || t === un.P2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((t === un.P2WPKH || t === un.P2WSH || t === un.P2WSHNonSequential) && !r.map((s) => s.data).every(dc))
    throw Error("Public keys must be compressed for segwit");
  switch (t) {
    case un.P2PKH:
      return Bl(e, c$(r[0].data));
    case un.P2WPKH:
      return Bl(e, l$(r[0].data));
    case un.P2SH:
    case un.P2SHNonSequential:
      return Bl(e, u$(n, r.map(ch)));
    case un.P2WSH:
    case un.P2WSHNonSequential:
      return Bl(e, d$(n, r.map(ch)));
  }
}
function Bl(e, t) {
  return { type: Re.Address, version: e, hash160: t };
}
function kp(e) {
  return ca.c32address(e.version, e.hash160);
}
function cy(e) {
  const [t, n, r] = e.split(/\.|::/);
  return L4(t, n, r);
}
function vc(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return T4(t, n);
  } else
    return N4(e);
}
function D4(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return R4(t, n);
  } else
    return F4(e);
}
function F4(e) {
  const t = bi(e);
  return { type: Yt.PrincipalStandard, value: kp(t) };
}
function j4(e) {
  return { type: Yt.PrincipalStandard, value: kp(e) };
}
function R4(e, t) {
  const n = bi(e), r = Io(t);
  return M1(n, r);
}
function M1(e, t) {
  if (sa(t.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return {
    type: Yt.PrincipalContract,
    value: `${kp(e)}.${t.content}`
  };
}
function z4(e) {
  return { type: Yt.ResponseErr, value: e };
}
function V4(e) {
  return { type: Yt.ResponseOk, value: e };
}
const X4 = (e) => ({ type: Yt.StringASCII, value: e }), G4 = (e) => ({ type: Yt.StringUTF8, value: e });
function q4(e) {
  for (const t in e)
    if (!f$(t))
      throw new Error(`"${t}" is not a valid Clarity name`);
  return { type: Yt.Tuple, value: e };
}
function jo(e) {
  let t;
  if (typeof e == "string") {
    const r = e.slice(0, 2).toLowerCase() === "0x";
    t = new gn(Zt(r ? e.slice(2) : e));
  } else e instanceof Uint8Array ? t = new gn(e) : t = e;
  switch (t.readUInt8Enum(Zn, (r) => {
    throw new Er(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case Zn.int:
      return b4(Of(t.readBytes(16)));
    case Zn.uint:
      return S4(t.readBytes(16));
    case Zn.buffer:
      const r = t.readUInt32BE();
      return m4(t.readBytes(r));
    case Zn.true:
      return g4();
    case Zn.false:
      return y4();
    case Zn.address:
      const s = ec(t);
      return j4(s);
    case Zn.contract:
      const o = ec(t), i = ao(t);
      return M1(o, i);
    case Zn.ok:
      return V4(jo(t));
    case Zn.err:
      return z4(jo(t));
    case Zn.none:
      return $1();
    case Zn.some:
      return I1(jo(t));
    case Zn.list:
      const a = t.readUInt32BE(), u = [];
      for (let y = 0; y < a; y++)
        u.push(jo(t));
      return x4(u);
    case Zn.tuple:
      const d = t.readUInt32BE(), f = {};
      for (let y = 0; y < d; y++) {
        const L = ao(t).content;
        if (L === void 0)
          throw new Er('"content" is undefined');
        f[L] = jo(t);
      }
      return q4(f);
    case Zn.ascii:
      const l = t.readUInt32BE(), g = Gx(t.readBytes(l));
      return X4(g);
    case Zn.utf8:
      const b = t.readUInt32BE(), k = tl(t.readBytes(b));
      return G4(k);
    default:
      throw new Er("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
function Ko(e, t) {
  return zn([mp(e), t]);
}
function K4(e) {
  return new Uint8Array([mp(e.type)]);
}
function Y4(e) {
  return e.type === Yt.OptionalNone ? new Uint8Array([mp(e.type)]) : Ko(e.type, zo(e.value));
}
function W4(e) {
  const t = new Uint8Array(4);
  return Xi(t, Math.ceil(e.value.length / 2), 0), Ko(e.type, Go(t, Zt(e.value)));
}
function J4(e) {
  const t = Kh(jx(BigInt(e.value), BigInt(f3)), m1);
  return Ko(e.type, t);
}
function Z4(e) {
  const t = Kh(BigInt(e.value), m1);
  return Ko(e.type, t);
}
function Q4(e) {
  return Ko(e.type, sl(bi(e.value)));
}
function e$(e) {
  const [t, n] = h$(e.value);
  return Ko(e.type, Go(sl(bi(t)), tc(Io(n))));
}
function t$(e) {
  return Ko(e.type, zo(e.value));
}
function n$(e) {
  const t = [], n = new Uint8Array(4);
  Xi(n, e.value.length, 0), t.push(n);
  for (const r of e.value) {
    const s = zo(r);
    t.push(s);
  }
  return Ko(e.type, zn(t));
}
function r$(e) {
  const t = [], n = new Uint8Array(4);
  Xi(n, Object.keys(e.value).length, 0), t.push(n);
  const r = Object.keys(e.value).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = Io(s);
    t.push(tc(o));
    const i = zo(e.value[s]);
    t.push(i);
  }
  return Ko(e.type, zn(t));
}
function P1(e, t) {
  const n = [], r = t == "ascii" ? Xx(e.value) : sa(e.value), s = new Uint8Array(4);
  return Xi(s, r.length, 0), n.push(s), n.push(r), Ko(e.type, zn(n));
}
function o$(e) {
  return P1(e, "ascii");
}
function s$(e) {
  return P1(e, "utf8");
}
function uh(e) {
  return it(zo(e));
}
function zo(e) {
  switch (e.type) {
    case Yt.BoolTrue:
    case Yt.BoolFalse:
      return K4(e);
    case Yt.OptionalNone:
    case Yt.OptionalSome:
      return Y4(e);
    case Yt.Buffer:
      return W4(e);
    case Yt.UInt:
      return Z4(e);
    case Yt.Int:
      return J4(e);
    case Yt.PrincipalStandard:
      return Q4(e);
    case Yt.PrincipalContract:
      return e$(e);
    case Yt.ResponseOk:
    case Yt.ResponseErr:
      return t$(e);
    case Yt.List:
      return n$(e);
    case Yt.Tuple:
      return r$(e);
    case Yt.StringASCII:
      return o$(e);
    case Yt.StringUTF8:
      return s$(e);
    default:
      throw new Ha("Unable to serialize. Invalid Clarity Value.");
  }
}
const i$ = (e) => e.length % 2 ? `0${e}` : e, a$ = (e, t) => e.padEnd(t, "0"), H1 = (e, t) => e ? sa(e).length > t : !1;
function dh(e) {
  return h1(e);
}
const Vc = (e) => j3(pp(e)), vp = (e) => it(p4(e)), c$ = (e) => it(Vc(e)), l$ = (e) => {
  const t = Vc(e), n = Go(new Uint8Array([0]), new Uint8Array([t.length]), t), r = Vc(n);
  return it(r);
}, u$ = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + t.length), n.push(174);
  const r = zn(n), s = Vc(r);
  return it(s);
}, d$ = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((u) => {
    n.push(u.length), n.push(u);
  }), n.push(80 + t.length), n.push(174);
  const r = zn(n), s = pp(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = zn(o), a = Vc(i);
  return it(a);
};
function f$(e) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(e) && e.length < 128;
}
function h$(e) {
  const [t, n] = e.split(".");
  if (!t || !n)
    throw new Error(`Invalid contract identifier: ${e}`);
  return [t, n];
}
Dn.hmacSha256Sync = (e, ...t) => {
  const n = x1.create(pp, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function uc(e) {
  return e = typeof e == "string" ? Zt(e) : e, {
    type: Re.PublicKey,
    data: e
  };
}
function p$(e, t, n = Ln.Compressed) {
  const r = Wx(t), s = new Jr(ug(r.r), ug(r.s)), o = Dt.fromSignature(e, s, r.recoveryId), i = n === Ln.Compressed;
  return o.toHex(i);
}
function g$(e) {
  return typeof e == "string" ? e : it(e);
}
const Ap = g$;
function O1(e) {
  return (typeof e == "string" ? e.length / 2 : e.byteLength) === Yx;
}
function dc(e) {
  return !Ap(e).startsWith("04");
}
function y$(e) {
  e = Yh(e);
  const t = O1(e);
  return it(nl(e.slice(0, 32), t));
}
function m$(e) {
  return Dt.fromHex(Ap(e)).toHex(!0);
}
function w$(e) {
  return Dt.fromHex(Ap(e)).toHex(!1);
}
function b$(e, t) {
  e = Yh(e);
  const [n, r] = Wu(t, e.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  return el(r, 1) + Jr.fromHex(n).toCompactHex();
}
function Ep() {
  return {
    type: Re.MessageSignature,
    data: it(new Uint8Array(id))
  };
}
function U1(e, t, n, r) {
  const s = xp(0, e, 1, [uc(t)]).hash160, o = dc(t) ? Ln.Compressed : Ln.Uncompressed;
  return {
    hashMode: e,
    signer: s,
    nonce: wr(n),
    fee: wr(r),
    keyEncoding: o,
    signature: Ep()
  };
}
function Xc(e) {
  return "signature" in e;
}
function ly(e) {
  return e === un.P2SH || e === un.P2WSH;
}
function S$(e) {
  return e === un.P2SHNonSequential || e === un.P2WSHNonSequential;
}
function uy(e) {
  const t = dh(e);
  return t.nonce = 0, t.fee = 0, Xc(t) ? t.signature = Ep() : t.fields = [], {
    ...t,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function x$(e) {
  const t = [
    e.hashMode,
    Zt(e.signer),
    pi(e.nonce, 8),
    pi(e.fee, 8),
    e.keyEncoding,
    Sp(e.signature)
  ];
  return zn(t);
}
function k$(e) {
  const t = [
    e.hashMode,
    Zt(e.signer),
    pi(e.nonce, 8),
    pi(e.fee, 8)
  ], n = wp(e.fields);
  t.push(bp(n));
  const r = new Uint8Array(2);
  return Zx(r, e.signaturesRequired, 0), t.push(r), zn(t);
}
function v$(e, t) {
  const n = it(t.readBytes(20)), r = BigInt(`0x${it(t.readBytes(8))}`), s = BigInt(`0x${it(t.readBytes(8))}`), o = t.readUInt8Enum(Ln, (a) => {
    throw new Er(`Could not parse ${a} as PubKeyEncoding`);
  });
  if (e === un.P2WPKH && o != Ln.Compressed)
    throw new Er("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = ah(t);
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function A$(e, t) {
  const n = it(t.readBytes(20)), r = BigInt("0x" + it(t.readBytes(8))), s = BigInt("0x" + it(t.readBytes(8))), o = N1(t, Re.TransactionAuthField).values;
  let i = !1, a = 0;
  for (const d of o)
    switch (d.contents.type) {
      case Re.PublicKey:
        dc(d.contents.data) || (i = !0);
        break;
      case Re.MessageSignature:
        if (d.pubKeyEncoding === Ln.Uncompressed && (i = !0), a += 1, a === 65536)
          throw new Hi("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const u = t.readUInt16BE();
  if (i && (e === un.P2WSH || e === un.P2WSHNonSequential))
    throw new Hi("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: u
  };
}
function Gd(e) {
  return Xc(e) ? x$(e) : k$(e);
}
function qd(e) {
  const t = e.readUInt8Enum(un, (n) => {
    throw new Er(`Could not parse ${n} as AddressHashMode`);
  });
  return t === un.P2PKH || t === un.P2WPKH ? v$(t, e) : A$(t, e);
}
function D1(e, t, n, r) {
  const o = e + it(new Uint8Array([t])) + it(pi(n, 8)) + it(pi(r, 8));
  if (Zt(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return vp(Zt(o));
}
function F1(e, t, n) {
  const r = 33 + id, s = dc(t.data) ? Ln.Compressed : Ln.Uncompressed, o = e + i$(s.toString(16)) + n, i = Zt(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return vp(i);
}
function E$(e, t, n, r, s) {
  const o = D1(e, t, n, r), i = b$(s, o), a = uc(y$(s)), u = F1(o, a, i);
  return {
    nextSig: i,
    nextSigHash: u
  };
}
function j1(e, t, n, r, s, o) {
  const i = D1(e, t, n, r), a = uc(p$(i, o, s)), u = F1(i, a, o);
  return {
    pubKey: a,
    nextSigHash: u
  };
}
function $$() {
  const e = U1(un.P2PKH, "", 0, 0);
  return e.signer = k4().hash160, e.keyEncoding = Ln.Compressed, e.signature = Ep(), e;
}
function dy(e, t, n) {
  return Xc(e) ? I$(e, t, n) : C$(e, t, n);
}
function I$(e, t, n) {
  const { pubKey: r, nextSigHash: s } = j1(t, n, e.fee, e.nonce, e.keyEncoding, e.signature.data), o = xp(0, e.hashMode, 1, [r]).hash160;
  if (o !== e.signer)
    throw new Hi(`Signer hash does not equal hash of public key(s): ${o} != ${e.signer}`);
  return s;
}
function C$(e, t, n) {
  const r = [];
  let s = t, o = !1, i = 0;
  for (const u of e.fields)
    switch (u.contents.type) {
      case Re.PublicKey:
        dc(u.contents.data) || (o = !0), r.push(u.contents);
        break;
      case Re.MessageSignature:
        u.pubKeyEncoding === Ln.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: f } = j1(s, n, e.fee, e.nonce, u.pubKeyEncoding, u.contents.data);
        if (ly(e.hashMode) && (s = f), r.push(d), i += 1, i === 65536)
          throw new Hi("Too many signatures");
        break;
    }
  if (ly(e.hashMode) && i !== e.signaturesRequired || S$(e.hashMode) && i < e.signaturesRequired)
    throw new Hi("Incorrect number of signatures");
  if (o && (e.hashMode === un.P2WSH || e.hashMode === un.P2WSHNonSequential))
    throw new Hi("Uncompressed keys are not allowed in this hash mode");
  const a = xp(0, e.hashMode, e.signaturesRequired, r).hash160;
  if (a !== e.signer)
    throw new Hi(`Signer hash does not equal hash of public key(s): ${a} != ${e.signer}`);
  return s;
}
function R1(e) {
  return {
    authType: On.Standard,
    spendingCondition: e
  };
}
function z1(e, t) {
  return {
    authType: On.Sponsored,
    spendingCondition: e,
    sponsorSpendingCondition: t || U1(un.P2PKH, "0".repeat(66), 0, 0)
  };
}
function fy(e) {
  if (e.spendingCondition)
    switch (e.authType) {
      case On.Standard:
        return R1(uy(e.spendingCondition));
      case On.Sponsored:
        return z1(uy(e.spendingCondition), $$());
      default:
        throw new Nu("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function L$(e, t) {
  switch (e.authType) {
    case On.Standard:
      return dy(e.spendingCondition, t, On.Standard);
    case On.Sponsored:
      return dy(e.spendingCondition, t, On.Standard);
    default:
      throw new Nu("Invalid origin auth type");
  }
}
function T$(e, t) {
  switch (e.authType) {
    case On.Standard:
      const n = {
        ...e.spendingCondition,
        fee: wr(t)
      };
      return { ...e, spendingCondition: n };
    case On.Sponsored:
      const r = {
        ...e.sponsorSpendingCondition,
        fee: wr(t)
      };
      return { ...e, sponsorSpendingCondition: r };
  }
}
function N$(e, t) {
  const n = {
    ...e.spendingCondition,
    nonce: wr(t)
  };
  return {
    ...e,
    spendingCondition: n
  };
}
function B$(e, t) {
  const n = {
    ...e.sponsorSpendingCondition,
    nonce: wr(t)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function _$(e, t) {
  const n = {
    ...t,
    nonce: wr(t.nonce),
    fee: wr(t.fee)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function M$(e) {
  const t = [];
  switch (t.push(e.authType), e.authType) {
    case On.Standard:
      t.push(Gd(e.spendingCondition));
      break;
    case On.Sponsored:
      t.push(Gd(e.spendingCondition)), t.push(Gd(e.sponsorSpendingCondition));
      break;
  }
  return zn(t);
}
function P$(e) {
  const t = e.readUInt8Enum(On, (r) => {
    throw new Er(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (t) {
    case On.Standard:
      return n = qd(e), R1(n);
    case On.Sponsored:
      n = qd(e);
      const r = qd(e);
      return z1(n, r);
  }
}
class H$ {
  constructor({ auth: t, payload: n, postConditions: r = wp([]), postConditionMode: s = Tu.Deny, transactionVersion: o, chainId: i, network: a = "mainnet" }) {
    a = l3(a), this.transactionVersion = o ?? a.transactionVersion, this.chainId = i ?? a.chainId, this.auth = t, "amount" in n ? this.payload = {
      ...n,
      amount: wr(n.amount)
    } : this.payload = n, this.postConditionMode = s, this.postConditions = r, this.anchorMode = Xr.Any;
  }
  signBegin() {
    const t = dh(this);
    return t.auth = fy(t.auth), t.txid();
  }
  verifyBegin() {
    const t = dh(this);
    return t.auth = fy(t.auth), t.txid();
  }
  verifyOrigin() {
    return L$(this.auth, this.verifyBegin());
  }
  signNextOrigin(t, n) {
    if (this.auth.spendingCondition === void 0)
      throw new Error('"auth.spendingCondition" is undefined');
    if (this.auth.authType === void 0)
      throw new Error('"auth.authType" is undefined');
    return this.signAndAppend(this.auth.spendingCondition, t, On.Standard, n);
  }
  signNextSponsor(t, n) {
    if (this.auth.authType === On.Sponsored)
      return this.signAndAppend(this.auth.sponsorSpendingCondition, t, On.Sponsored, n);
    throw new Error('"auth.sponsorSpendingCondition" is undefined');
  }
  appendPubkey(t) {
    const n = typeof t == "object" && "type" in t ? t : uc(t), r = this.auth.spendingCondition;
    if (r && !Xc(r)) {
      const s = dc(n.data);
      r.fields.push(Oa(s ? Ln.Compressed : Ln.Uncompressed, n));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(t, n, r, s) {
    const { nextSig: o, nextSigHash: i } = E$(n, r, t.fee, t.nonce, s);
    if (Xc(t))
      t.signature = sh(o);
    else {
      const a = O1(s);
      t.fields.push(Oa(a ? Ln.Compressed : Ln.Uncompressed, sh(o)));
    }
    return i;
  }
  txid() {
    const t = this.serializeBytes();
    return vp(t);
  }
  setSponsor(t) {
    if (this.auth.authType != On.Sponsored)
      throw new Nu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = _$(this.auth, t);
  }
  setFee(t) {
    this.auth = T$(this.auth, t);
  }
  setNonce(t) {
    this.auth = N$(this.auth, t);
  }
  setSponsorNonce(t) {
    if (this.auth.authType != On.Sponsored)
      throw new Nu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = B$(this.auth, t);
  }
  serialize() {
    return it(this.serializeBytes());
  }
  serializeBytes() {
    if (this.transactionVersion === void 0)
      throw new Ha('"transactionVersion" is undefined');
    if (this.chainId === void 0)
      throw new Ha('"chainId" is undefined');
    if (this.auth === void 0)
      throw new Ha('"auth" is undefined');
    if (this.payload === void 0)
      throw new Ha('"payload" is undefined');
    const t = [];
    t.push(this.transactionVersion);
    const n = new Uint8Array(4);
    return Xi(n, this.chainId, 0), t.push(n), t.push(M$(this.auth)), t.push(this.anchorMode), t.push(this.postConditionMode), t.push(bp(this.postConditions)), t.push(_1(this.payload)), zn(t);
  }
}
function O$(e) {
  const t = Dr(e, gn) ? e : new gn(e), n = t.readUInt8Enum(Qi, (f) => {
    throw new Error(`Could not parse ${f} as TransactionVersion`);
  }), r = t.readUInt32BE(), s = P$(t), o = t.readUInt8Enum(Xr, (f) => {
    throw new Error(`Could not parse ${f} as AnchorMode`);
  }), i = t.readUInt8Enum(Tu, (f) => {
    throw new Error(`Could not parse ${f} as PostConditionMode`);
  }), a = N1(t, Re.PostCondition), u = H4(t), d = new H$({
    transactionVersion: n,
    chainId: r,
    auth: s,
    payload: u,
    postConditions: a,
    postConditionMode: i
  });
  return d.anchorMode = o, d;
}
const hy = BigInt("18446744073709551615");
function Kd(e) {
  const t = wr(e);
  if (t < 0n || t > hy)
    throw new RangeError(`Post-condition amount must be between 0 and ${hy} (u64 max), received: ${t}`);
  return t;
}
var fh;
(function(e) {
  e[e.eq = 1] = "eq", e[e.gt = 2] = "gt", e[e.lt = 4] = "lt", e[e.gte = 3] = "gte", e[e.lte = 5] = "lte", e[e.sent = 16] = "sent", e[e["not-sent"] = 17] = "not-sent", e[e["maybe-sent"] = 18] = "maybe-sent";
})(fh || (fh = {}));
var hh;
(function(e) {
  e[e["will-not-perform"] = 48] = "will-not-perform", e[e["may-perform"] = 49] = "may-perform", e[e["will-perform"] = 50] = "will-perform";
})(hh || (hh = {}));
function U$(e) {
  switch (e.type) {
    case "stx-postcondition":
      return {
        type: Re.PostCondition,
        conditionType: kn.STX,
        principal: e.address === "origin" ? { type: Re.Principal, prefix: Cr.Origin } : vc(e.address),
        conditionCode: _l(e.condition),
        amount: Kd(e.amount)
      };
    case "ft-postcondition":
      return {
        type: Re.PostCondition,
        conditionType: kn.Fungible,
        principal: e.address === "origin" ? { type: Re.Principal, prefix: Cr.Origin } : vc(e.address),
        conditionCode: _l(e.condition),
        amount: Kd(e.amount),
        asset: cy(e.asset)
      };
    case "nft-postcondition":
      return {
        type: Re.PostCondition,
        conditionType: kn.NonFungible,
        principal: e.address === "origin" ? { type: Re.Principal, prefix: Cr.Origin } : vc(e.address),
        conditionCode: _l(e.condition),
        asset: cy(e.asset),
        assetName: e.assetId
      };
    case "staking-postcondition":
      return {
        type: Re.PostCondition,
        conditionType: kn.Staking,
        principal: e.address === "origin" ? { type: Re.Principal, prefix: Cr.Origin } : vc(e.address),
        conditionCode: _l(e.condition),
        amount: Kd(e.amount)
      };
    case "pox-postcondition":
      return {
        type: Re.PostCondition,
        conditionType: kn.PoX,
        principal: e.address === "origin" ? { type: Re.Principal, prefix: Cr.Origin } : vc(e.address),
        conditionCode: D$(e.condition)
      };
    default:
      throw new Error("Invalid post condition type");
  }
}
function _l(e) {
  return fh[e];
}
function D$(e) {
  return hh[e];
}
function V1(e) {
  const t = U$(e);
  return M4(t);
}
function F$(e, t, n) {
  return Ip(X1(e), n);
}
function X1(e, t) {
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
      r = r.padStart(r.length + r.length % 2, "0"), n = Gc(r);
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
    return BigInt(`0x${z$(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function $p(e, t = 8) {
  return (typeof e == "bigint" ? e : X1(e)).toString(16).padStart(t * 2, "0");
}
function Ip(e, t = 16) {
  const n = $p(e, t);
  return Gc(n);
}
function j$(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
const R$ = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function z$(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += R$[n];
  return t;
}
function Gc(e) {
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
function Cp(e) {
  return new TextEncoder().encode(e);
}
function V$(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function X$(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function py(e) {
  if (e.some(X$))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function Lp(...e) {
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
function gs(e) {
  return Lp(...e.map((t) => typeof t == "number" ? py([t]) : t instanceof Array ? py(t) : t));
}
function ld(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
var ph;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(ph || (ph = {}));
ph.Mainnet;
const G$ = 128, q$ = 128, G1 = 16;
var gh;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.AssetInfo = 4] = "AssetInfo", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(gh || (gh = {}));
var gy;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(gy || (gy = {}));
var yy;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3";
})(yy || (yy = {}));
var So;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(So || (So = {}));
const Yd = ["onChainOnly", "offChainOnly", "any"];
Yd[0] + "", So.OnChainOnly, Yd[1] + "", So.OffChainOnly, Yd[2] + "", So.Any, So.OnChainOnly + "", So.OnChainOnly, So.OffChainOnly + "", So.OffChainOnly, So.Any + "", So.Any;
var yh;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(yh || (yh = {}));
yh.Mainnet;
var my;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny";
})(my || (my = {}));
var Bi;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Bi || (Bi = {}));
var wy;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(wy || (wy = {}));
var by;
(function(e) {
  e[e.SerializeP2PKH = 0] = "SerializeP2PKH", e[e.SerializeP2SH = 1] = "SerializeP2SH", e[e.SerializeP2WPKH = 2] = "SerializeP2WPKH", e[e.SerializeP2WSH = 3] = "SerializeP2WSH", e[e.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", e[e.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(by || (by = {}));
var Sy;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Sy || (Sy = {}));
var xy;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(xy || (xy = {}));
var ky;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(ky || (ky = {}));
var vy;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend";
})(vy || (vy = {}));
var mh;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(mh || (mh = {}));
var Ay;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Ay || (Ay = {}));
var Ey;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.TooMuchChaining = "TooMuchChaining", e.ConflictingNonceInMempool = "ConflictingNonceInMempool", e.BadTransactionVersion = "BadTransactionVersion", e.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", e.TransferAmountMustBePositive = "TransferAmountMustBePositive", e.ServerFailureDatabase = "ServerFailureDatabase", e.EstimatorError = "EstimatorError", e.TemporarilyBlacklisted = "TemporarilyBlacklisted", e.ServerFailureOther = "ServerFailureOther";
})(Ey || (Ey = {}));
function wh(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function K$(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function q1(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function Y$(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  wh(e.outputLen), wh(e.blockLen);
}
function W$(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function J$(e, t) {
  q1(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Wd = {
  number: wh,
  bool: K$,
  bytes: q1,
  hash: Y$,
  exists: W$,
  output: J$
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Jd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Oo = (e, t) => e << 32 - t | e >>> t, Z$ = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!Z$)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Q$(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function K1(e) {
  if (typeof e == "string" && (e = Q$(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let e8 = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function ua(e) {
  const t = (r) => e().update(K1(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function t8(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
let Tp = class extends e8 {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = Jd(this.buffer);
  }
  update(t) {
    Wd.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = K1(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = Jd(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Wd.exists(this), Wd.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    t8(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = Jd(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      a.setUint32(4 * l, f[l], o);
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
const n8 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Y1 = Uint8Array.from({ length: 16 }, (e, t) => t), r8 = Y1.map((e) => (9 * e + 5) % 16);
let Np = [Y1], Bp = [r8];
for (let e = 0; e < 4; e++)
  for (let t of [Np, Bp])
    t.push(t[e].map((n) => n8[n]));
const W1 = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), o8 = Np.map((e, t) => e.map((n) => W1[t][n])), s8 = Bp.map((e, t) => e.map((n) => W1[t][n])), i8 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), a8 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Ml = (e, t) => e << t | e >>> 32 - t;
function $y(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Pl = new Uint32Array(16);
let c8 = class extends Tp {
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
      Pl[b] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, u = a, d = this.h3 | 0, f = d, l = this.h4 | 0, g = l;
    for (let b = 0; b < 5; b++) {
      const k = 4 - b, y = i8[b], L = a8[b], U = Np[b], j = Bp[b], A = o8[b], E = s8[b];
      for (let M = 0; M < 16; M++) {
        const Y = Ml(r + $y(b, o, a, d) + Pl[U[M]] + y, A[M]) + l | 0;
        r = l, l = d, d = Ml(a, 10) | 0, a = o, o = Y;
      }
      for (let M = 0; M < 16; M++) {
        const Y = Ml(s + $y(k, i, u, f) + Pl[j[M]] + L, E[M]) + g | 0;
        s = g, g = f, f = Ml(u, 10) | 0, u = i, i = Y;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    Pl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
ua(() => new c8());
const l8 = (e, t, n) => e & t ^ ~e & n, u8 = (e, t, n) => e & t ^ e & n ^ t & n, d8 = new Uint32Array([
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
]), zs = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Vs = new Uint32Array(64);
let J1 = class extends Tp {
  constructor() {
    super(64, 32, 8, !1), this.A = zs[0] | 0, this.B = zs[1] | 0, this.C = zs[2] | 0, this.D = zs[3] | 0, this.E = zs[4] | 0, this.F = zs[5] | 0, this.G = zs[6] | 0, this.H = zs[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: u } = this;
    return [t, n, r, s, o, i, a, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      Vs[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Vs[l - 15], b = Vs[l - 2], k = Oo(g, 7) ^ Oo(g, 18) ^ g >>> 3, y = Oo(b, 17) ^ Oo(b, 19) ^ b >>> 10;
      Vs[l] = y + Vs[l - 7] + k + Vs[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = Oo(a, 6) ^ Oo(a, 11) ^ Oo(a, 25), b = f + g + l8(a, u, d) + d8[l] + Vs[l] | 0, y = (Oo(r, 2) ^ Oo(r, 13) ^ Oo(r, 22)) + u8(r, s, o) | 0;
      f = d, d = u, u = a, a = i + b | 0, i = o, o = s, s = r, r = b + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    Vs.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, f8 = class extends J1 {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
ua(() => new J1());
ua(() => new f8());
const Hl = BigInt(2 ** 32 - 1), bh = BigInt(32);
function Z1(e, t = !1) {
  return t ? { h: Number(e & Hl), l: Number(e >> bh & Hl) } : { h: Number(e >> bh & Hl) | 0, l: Number(e & Hl) | 0 };
}
function h8(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = Z1(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const p8 = (e, t) => BigInt(e >>> 0) << bh | BigInt(t >>> 0), g8 = (e, t, n) => e >>> n, y8 = (e, t, n) => e << 32 - n | t >>> n, m8 = (e, t, n) => e >>> n | t << 32 - n, w8 = (e, t, n) => e << 32 - n | t >>> n, b8 = (e, t, n) => e << 64 - n | t >>> n - 32, S8 = (e, t, n) => e >>> n - 32 | t << 64 - n, x8 = (e, t) => t, k8 = (e, t) => e, v8 = (e, t, n) => e << n | t >>> 32 - n, A8 = (e, t, n) => t << n | e >>> 32 - n, E8 = (e, t, n) => t << n - 32 | e >>> 64 - n, $8 = (e, t, n) => e << n - 32 | t >>> 64 - n;
function I8(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const C8 = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), L8 = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, T8 = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), N8 = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, B8 = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), _8 = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, _t = {
  fromBig: Z1,
  split: h8,
  toBig: p8,
  shrSH: g8,
  shrSL: y8,
  rotrSH: m8,
  rotrSL: w8,
  rotrBH: b8,
  rotrBL: S8,
  rotr32H: x8,
  rotr32L: k8,
  rotlSH: v8,
  rotlSL: A8,
  rotlBH: E8,
  rotlBL: $8,
  add: I8,
  add3L: C8,
  add3H: L8,
  add4L: T8,
  add4H: N8,
  add5H: _8,
  add5L: B8
}, [M8, P8] = _t.split([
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
].map((e) => BigInt(e))), Xs = new Uint32Array(80), Gs = new Uint32Array(80);
let ud = class extends Tp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: u, Eh: d, El: f, Fh: l, Fl: g, Gh: b, Gl: k, Hh: y, Hl: L } = this;
    return [t, n, r, s, o, i, a, u, d, f, l, g, b, k, y, L];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u, d, f, l, g, b, k, y, L) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = k | 0, this.Hh = y | 0, this.Hl = L | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Xs[A] = t.getUint32(n), Gs[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const E = Xs[A - 15] | 0, M = Gs[A - 15] | 0, Y = _t.rotrSH(E, M, 1) ^ _t.rotrSH(E, M, 8) ^ _t.shrSH(E, M, 7), re = _t.rotrSL(E, M, 1) ^ _t.rotrSL(E, M, 8) ^ _t.shrSL(E, M, 7), q = Xs[A - 2] | 0, F = Gs[A - 2] | 0, S = _t.rotrSH(q, F, 19) ^ _t.rotrBH(q, F, 61) ^ _t.shrSH(q, F, 6), P = _t.rotrSL(q, F, 19) ^ _t.rotrBL(q, F, 61) ^ _t.shrSL(q, F, 6), K = _t.add4L(re, P, Gs[A - 7], Gs[A - 16]), z = _t.add4H(K, Y, S, Xs[A - 7], Xs[A - 16]);
      Xs[A] = z | 0, Gs[A] = K | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: u, Dh: d, Dl: f, Eh: l, El: g, Fh: b, Fl: k, Gh: y, Gl: L, Hh: U, Hl: j } = this;
    for (let A = 0; A < 80; A++) {
      const E = _t.rotrSH(l, g, 14) ^ _t.rotrSH(l, g, 18) ^ _t.rotrBH(l, g, 41), M = _t.rotrSL(l, g, 14) ^ _t.rotrSL(l, g, 18) ^ _t.rotrBL(l, g, 41), Y = l & b ^ ~l & y, re = g & k ^ ~g & L, q = _t.add5L(j, M, re, P8[A], Gs[A]), F = _t.add5H(q, U, E, Y, M8[A], Xs[A]), S = q | 0, P = _t.rotrSH(r, s, 28) ^ _t.rotrBH(r, s, 34) ^ _t.rotrBH(r, s, 39), K = _t.rotrSL(r, s, 28) ^ _t.rotrBL(r, s, 34) ^ _t.rotrBL(r, s, 39), z = r & o ^ r & a ^ o & a, te = s & i ^ s & u ^ i & u;
      U = y | 0, j = L | 0, y = b | 0, L = k | 0, b = l | 0, k = g | 0, { h: l, l: g } = _t.add(d | 0, f | 0, F | 0, S | 0), d = a | 0, f = u | 0, a = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const W = _t.add3L(S, K, te);
      r = _t.add3H(W, F, P, z), s = W | 0;
    }
    ({ h: r, l: s } = _t.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = _t.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: u } = _t.add(this.Ch | 0, this.Cl | 0, a | 0, u | 0), { h: d, l: f } = _t.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: l, l: g } = _t.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: b, l: k } = _t.add(this.Fh | 0, this.Fl | 0, b | 0, k | 0), { h: y, l: L } = _t.add(this.Gh | 0, this.Gl | 0, y | 0, L | 0), { h: U, l: j } = _t.add(this.Hh | 0, this.Hl | 0, U | 0, j | 0), this.set(r, s, o, i, a, u, d, f, l, g, b, k, y, L, U, j);
  }
  roundClean() {
    Xs.fill(0), Gs.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, H8 = class extends ud {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, O8 = class extends ud {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, U8 = class extends ud {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
ua(() => new ud());
ua(() => new H8());
ua(() => new O8());
ua(() => new U8());
function D8(e, t, n) {
  const s = G$;
  if (t5(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: gh.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: 1,
    maxLengthBytes: s
  };
}
var or;
(function(e) {
  e[e.Int = 0] = "Int", e[e.UInt = 1] = "UInt", e[e.Buffer = 2] = "Buffer", e[e.BoolTrue = 3] = "BoolTrue", e[e.BoolFalse = 4] = "BoolFalse", e[e.PrincipalStandard = 5] = "PrincipalStandard", e[e.PrincipalContract = 6] = "PrincipalContract", e[e.ResponseOk = 7] = "ResponseOk", e[e.ResponseErr = 8] = "ResponseErr", e[e.OptionalNone = 9] = "OptionalNone", e[e.OptionalSome = 10] = "OptionalSome", e[e.List = 11] = "List", e[e.Tuple = 12] = "Tuple", e[e.StringASCII = 13] = "StringASCII", e[e.StringUTF8 = 14] = "StringUTF8";
})(or || (or = {}));
let F8 = class extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, Q1 = class extends F8 {
  constructor(t) {
    super(t);
  }
};
function dd(e) {
  const t = [];
  return t.push(Gc($p(e.version, 1))), t.push(Gc(e.hash160)), gs(t);
}
function j8(e) {
  const t = [];
  return t.push(e.prefix), t.push(dd(e.address)), e.prefix === mh.Contract && t.push(qc(e.contractName)), gs(t);
}
function qc(e) {
  const t = [], n = Cp(e.content), r = n.byteLength;
  return t.push(Gc($p(r, e.lengthPrefixBytes))), t.push(n), gs(t);
}
function R8(e) {
  const t = [];
  return t.push(dd(e.address)), t.push(qc(e.contractName)), t.push(qc(e.assetName)), gs(t);
}
function eS(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(j8(e.principal)), (e.conditionType === Bi.Fungible || e.conditionType === Bi.NonFungible) && t.push(R8(e.assetInfo)), e.conditionType === Bi.NonFungible && t.push(gi(e.assetName)), t.push(e.conditionCode), e.conditionType === Bi.STX || e.conditionType === Bi.Fungible) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new Q1("The post-condition amount may not be larger than 8 bytes");
    t.push(F$(e.amount, !1, 8));
  }
  return gs(t);
}
function Yo(e, t) {
  return gs([e, t]);
}
function z8(e) {
  return new Uint8Array([e.type]);
}
function V8(e) {
  return e.type === or.OptionalNone ? new Uint8Array([e.type]) : Yo(e.type, gi(e.value));
}
function X8(e) {
  const t = new Uint8Array(4);
  return ld(t, e.buffer.length, 0), Yo(e.type, Lp(t, e.buffer));
}
function G8(e) {
  const t = Ip(j$(e.value, BigInt(q$)), G1);
  return Yo(e.type, t);
}
function q8(e) {
  const t = Ip(e.value, G1);
  return Yo(e.type, t);
}
function K8(e) {
  return Yo(e.type, dd(e.address));
}
function Y8(e) {
  return Yo(e.type, Lp(dd(e.address), qc(e.contractName)));
}
function W8(e) {
  return Yo(e.type, gi(e.value));
}
function J8(e) {
  const t = [], n = new Uint8Array(4);
  ld(n, e.list.length, 0), t.push(n);
  for (const r of e.list) {
    const s = gi(r);
    t.push(s);
  }
  return Yo(e.type, gs(t));
}
function Z8(e) {
  const t = [], n = new Uint8Array(4);
  ld(n, Object.keys(e.data).length, 0), t.push(n);
  const r = Object.keys(e.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = D8(s);
    t.push(qc(o));
    const i = gi(e.data[s]);
    t.push(i);
  }
  return Yo(e.type, gs(t));
}
function tS(e, t) {
  const n = [], r = t == "ascii" ? V$(e.data) : Cp(e.data), s = new Uint8Array(4);
  return ld(s, r.length, 0), n.push(s), n.push(r), Yo(e.type, gs(n));
}
function Q8(e) {
  return tS(e, "ascii");
}
function e5(e) {
  return tS(e, "utf8");
}
function gi(e) {
  switch (e.type) {
    case or.BoolTrue:
    case or.BoolFalse:
      return z8(e);
    case or.OptionalNone:
    case or.OptionalSome:
      return V8(e);
    case or.Buffer:
      return X8(e);
    case or.UInt:
      return q8(e);
    case or.Int:
      return G8(e);
    case or.PrincipalStandard:
      return K8(e);
    case or.PrincipalContract:
      return Y8(e);
    case or.ResponseOk:
    case or.ResponseErr:
      return W8(e);
    case or.List:
      return J8(e);
    case or.Tuple:
      return Z8(e);
    case or.StringASCII:
      return Q8(e);
    case or.StringUTF8:
      return e5(e);
    default:
      throw new Q1("Unable to serialize. Invalid Clarity Value.");
  }
}
const t5 = (e, t) => e ? Cp(e).length > t : !1, n5 = "connect-ui";
let du, nS, Gr = !1, Sh = !1;
const hs = (e, t = "") => () => {
}, r5 = (e, t) => () => {
}, o5 = "{visibility:hidden}.hydrated{visibility:inherit}", Iy = {}, s5 = "http://www.w3.org/2000/svg", i5 = "http://www.w3.org/1999/xhtml", a5 = (e) => e != null, _p = (e) => (e = typeof e, e === "object" || e === "function");
function rS(e) {
  var t, n, r;
  return (r = (n = (t = e.head) === null || t === void 0 ? void 0 : t.querySelector('meta[name="csp-nonce"]')) === null || n === void 0 ? void 0 : n.getAttribute("content")) !== null && r !== void 0 ? r : void 0;
}
const Ct = (e, t, ...n) => {
  let r = null, s = !1, o = !1;
  const i = [], a = (d) => {
    for (let f = 0; f < d.length; f++)
      r = d[f], Array.isArray(r) ? a(r) : r != null && typeof r != "boolean" && ((s = typeof e != "function" && !_p(r)) && (r = String(r)), s && o ? i[i.length - 1].$text$ += r : i.push(s ? xh(null, r) : r), o = s);
  };
  if (a(n), t) {
    const d = t.className || t.class;
    d && (t.class = typeof d != "object" ? d : Object.keys(d).filter((f) => d[f]).join(" "));
  }
  const u = xh(e, null);
  return u.$attrs$ = t, i.length > 0 && (u.$children$ = i), u;
}, xh = (e, t) => {
  const n = {
    $flags$: 0,
    $tag$: e,
    $text$: t,
    $elm$: null,
    $children$: null
  };
  return n.$attrs$ = null, n;
}, c5 = {}, l5 = (e) => e && e.$tag$ === c5, u5 = (e, t) => e != null && !_p(e) && t & 4 ? e === "false" ? !1 : e === "" || !!e : e, d5 = (e) => fc(e).$hostElement$, f5 = (e, t, n) => {
  const r = mr.ce(t, n);
  return e.dispatchEvent(r), r;
}, Cy = /* @__PURE__ */ new WeakMap(), h5 = (e, t, n) => {
  let r = Bu.get(e);
  _5 && n ? (r = r || new CSSStyleSheet(), typeof r == "string" ? r = t : r.replaceSync(t)) : r = t, Bu.set(e, r);
}, p5 = (e, t, n, r) => {
  var s;
  let o = oS(t);
  const i = Bu.get(o);
  if (e = e.nodeType === 11 ? e : Vo, i)
    if (typeof i == "string") {
      e = e.head || e;
      let a = Cy.get(e), u;
      if (a || Cy.set(e, a = /* @__PURE__ */ new Set()), !a.has(o)) {
        {
          u = Vo.createElement("style"), u.innerHTML = i;
          const d = (s = mr.$nonce$) !== null && s !== void 0 ? s : rS(Vo);
          d != null && u.setAttribute("nonce", d), e.insertBefore(u, e.querySelector("link"));
        }
        a && a.add(o);
      }
    } else e.adoptedStyleSheets.includes(i) || (e.adoptedStyleSheets = [...e.adoptedStyleSheets, i]);
  return o;
}, g5 = (e) => {
  const t = e.$cmpMeta$, n = e.$hostElement$, r = t.$flags$, s = hs("attachStyles", t.$tagName$), o = p5(n.shadowRoot ? n.shadowRoot : n.getRootNode(), t);
  r & 10 && (n["s-sc"] = o, n.classList.add(o + "-h")), s();
}, oS = (e, t) => "sc-" + e.$tagName$, Ly = (e, t, n, r, s, o) => {
  if (n !== r) {
    let i = Ny(e, t), a = t.toLowerCase();
    if (t === "class") {
      const u = e.classList, d = Ty(n), f = Ty(r);
      u.remove(...d.filter((l) => l && !f.includes(l))), u.add(...f.filter((l) => l && !d.includes(l)));
    } else if (!i && t[0] === "o" && t[1] === "n")
      t[2] === "-" ? t = t.slice(3) : Ny(fd, a) ? t = a.slice(2) : t = a[2] + t.slice(3), n && mr.rel(e, t, n, !1), r && mr.ael(e, t, r, !1);
    else {
      const u = _p(r);
      if ((i || u && r !== null) && !s)
        try {
          if (e.tagName.includes("-"))
            e[t] = r;
          else {
            const d = r ?? "";
            t === "list" ? i = !1 : (n == null || e[t] != d) && (e[t] = d);
          }
        } catch {
        }
      r == null || r === !1 ? (r !== !1 || e.getAttribute(t) === "") && e.removeAttribute(t) : (!i || o & 4 || s) && !u && (r = r === !0 ? "" : r, e.setAttribute(t, r));
    }
  }
}, y5 = /\s/, Ty = (e) => e ? e.split(y5) : [], sS = (e, t, n, r) => {
  const s = t.$elm$.nodeType === 11 && t.$elm$.host ? t.$elm$.host : t.$elm$, o = e && e.$attrs$ || Iy, i = t.$attrs$ || Iy;
  for (r in o)
    r in i || Ly(s, r, o[r], void 0, n, t.$flags$);
  for (r in i)
    Ly(s, r, o[r], i[r], n, t.$flags$);
}, Mp = (e, t, n, r) => {
  const s = t.$children$[n];
  let o = 0, i, a;
  if (s.$text$ !== null)
    i = s.$elm$ = Vo.createTextNode(s.$text$);
  else {
    if (Gr || (Gr = s.$tag$ === "svg"), i = s.$elm$ = Vo.createElementNS(Gr ? s5 : i5, s.$tag$), Gr && s.$tag$ === "foreignObject" && (Gr = !1), sS(null, s, Gr), a5(du) && i["s-si"] !== du && i.classList.add(i["s-si"] = du), s.$children$)
      for (o = 0; o < s.$children$.length; ++o)
        a = Mp(e, s, o), a && i.appendChild(a);
    s.$tag$ === "svg" ? Gr = !1 : i.tagName === "foreignObject" && (Gr = !0);
  }
  return i;
}, iS = (e, t, n, r, s, o) => {
  let i = e, a;
  for (i.shadowRoot && i.tagName === nS && (i = i.shadowRoot); s <= o; ++s)
    r[s] && (a = Mp(null, n, s), a && (r[s].$elm$ = a, i.insertBefore(a, t)));
}, aS = (e, t, n, r, s) => {
  for (; t <= n; ++t)
    (r = e[t]) && (s = r.$elm$, s.remove());
}, m5 = (e, t, n, r) => {
  let s = 0, o = 0, i = t.length - 1, a = t[0], u = t[i], d = r.length - 1, f = r[0], l = r[d], g;
  for (; s <= i && o <= d; )
    a == null ? a = t[++s] : u == null ? u = t[--i] : f == null ? f = r[++o] : l == null ? l = r[--d] : Ol(a, f) ? (Tc(a, f), a = t[++s], f = r[++o]) : Ol(u, l) ? (Tc(u, l), u = t[--i], l = r[--d]) : Ol(a, l) ? (Tc(a, l), e.insertBefore(a.$elm$, u.$elm$.nextSibling), a = t[++s], l = r[--d]) : Ol(u, f) ? (Tc(u, f), e.insertBefore(u.$elm$, a.$elm$), u = t[--i], f = r[++o]) : (g = Mp(t && t[o], n, o), f = r[++o], g && a.$elm$.parentNode.insertBefore(g, a.$elm$));
  s > i ? iS(e, r[d + 1] == null ? null : r[d + 1].$elm$, n, r, o, d) : o > d && aS(t, s, i);
}, Ol = (e, t) => e.$tag$ === t.$tag$, Tc = (e, t) => {
  const n = t.$elm$ = e.$elm$, r = e.$children$, s = t.$children$, o = t.$tag$, i = t.$text$;
  i === null ? (Gr = o === "svg" ? !0 : o === "foreignObject" ? !1 : Gr, sS(e, t, Gr), r !== null && s !== null ? m5(n, r, t, s) : s !== null ? (e.$text$ !== null && (n.textContent = ""), iS(n, null, t, s, 0, s.length - 1)) : r !== null && aS(r, 0, r.length - 1), Gr && o === "svg" && (Gr = !1)) : e.$text$ !== i && (n.data = i);
}, w5 = (e, t) => {
  const n = e.$hostElement$, r = e.$vnode$ || xh(null, null), s = l5(t) ? t : Ct(null, null, t);
  nS = n.tagName, s.$tag$ = null, s.$flags$ |= 4, e.$vnode$ = s, s.$elm$ = r.$elm$ = n.shadowRoot || n, du = n["s-sc"], Tc(r, s);
}, cS = (e, t) => {
  t && !e.$onRenderResolve$ && t["s-p"] && t["s-p"].push(new Promise((n) => e.$onRenderResolve$ = n));
}, Pp = (e, t) => {
  if (e.$flags$ |= 16, e.$flags$ & 4) {
    e.$flags$ |= 512;
    return;
  }
  return cS(e, e.$ancestorComponent$), P5(() => b5(e, t));
}, b5 = (e, t) => {
  const n = hs("scheduleUpdate", e.$cmpMeta$.$tagName$), r = e.$lazyInstance$;
  let s;
  return n(), v5(s, () => S5(e, r, t));
}, S5 = async (e, t, n) => {
  const r = e.$hostElement$, s = hs("update", e.$cmpMeta$.$tagName$), o = r["s-rc"];
  n && g5(e);
  const i = hs("render", e.$cmpMeta$.$tagName$);
  x5(e, t), o && (o.map((a) => a()), r["s-rc"] = void 0), i(), s();
  {
    const a = r["s-p"], u = () => k5(e);
    a.length === 0 ? u() : (Promise.all(a).then(u), e.$flags$ |= 4, a.length = 0);
  }
}, x5 = (e, t, n) => {
  try {
    t = t.render(), e.$flags$ &= -17, e.$flags$ |= 2, w5(e, t);
  } catch (r) {
    Kc(r, e.$hostElement$);
  }
  return null;
}, k5 = (e) => {
  const t = e.$cmpMeta$.$tagName$, n = e.$hostElement$, r = hs("postUpdate", t), s = e.$ancestorComponent$;
  e.$flags$ & 64 ? r() : (e.$flags$ |= 64, uS(n), r(), e.$onReadyResolve$(n), s || lS()), e.$onRenderResolve$ && (e.$onRenderResolve$(), e.$onRenderResolve$ = void 0), e.$flags$ & 512 && Op(() => Pp(e, !1)), e.$flags$ &= -517;
}, lS = (e) => {
  uS(Vo.documentElement), Op(() => f5(fd, "appload", { detail: { namespace: n5 } }));
}, v5 = (e, t) => e && e.then ? e.then(t) : t(), uS = (e) => e.classList.add("hydrated"), A5 = (e, t) => fc(e).$instanceValues$.get(t), E5 = (e, t, n, r) => {
  const s = fc(e), o = s.$instanceValues$.get(t), i = s.$flags$, a = s.$lazyInstance$;
  n = u5(n, r.$members$[t][0]);
  const u = Number.isNaN(o) && Number.isNaN(n), d = n !== o && !u;
  (!(i & 8) || o === void 0) && d && (s.$instanceValues$.set(t, n), a && (i & 18) === 2 && Pp(s, !1));
}, dS = (e, t, n) => {
  if (t.$members$) {
    const r = Object.entries(t.$members$), s = e.prototype;
    if (r.map(([o, [i]]) => {
      (i & 31 || n & 2 && i & 32) && Object.defineProperty(s, o, {
        get() {
          return A5(this, o);
        },
        set(a) {
          E5(this, o, a, t);
        },
        configurable: !0,
        enumerable: !0
      });
    }), n & 1) {
      const o = /* @__PURE__ */ new Map();
      s.attributeChangedCallback = function(i, a, u) {
        mr.jmp(() => {
          const d = o.get(i);
          if (this.hasOwnProperty(d))
            u = this[d], delete this[d];
          else if (s.hasOwnProperty(d) && typeof this[d] == "number" && this[d] == u)
            return;
          this[d] = u === null && typeof this[d] == "boolean" ? !1 : u;
        });
      }, e.observedAttributes = r.filter(
        ([i, a]) => a[0] & 15
        /* MEMBER_FLAGS.HasAttribute */
      ).map(([i, a]) => {
        const u = a[1] || i;
        return o.set(u, i), u;
      });
    }
  }
  return e;
}, $5 = async (e, t, n, r, s) => {
  if (!(t.$flags$ & 32)) {
    {
      if (t.$flags$ |= 32, s = B5(n), s.then) {
        const u = r5();
        s = await s, u();
      }
      s.isProxied || (dS(
        s,
        n,
        2
        /* PROXY_FLAGS.proxyState */
      ), s.isProxied = !0);
      const a = hs("createInstance", n.$tagName$);
      t.$flags$ |= 8;
      try {
        new s(t);
      } catch (u) {
        Kc(u);
      }
      t.$flags$ &= -9, a();
    }
    if (s.style) {
      let a = s.style;
      const u = oS(n);
      if (!Bu.has(u)) {
        const d = hs("registerStyles", n.$tagName$);
        h5(u, a, !!(n.$flags$ & 1)), d();
      }
    }
  }
  const o = t.$ancestorComponent$, i = () => Pp(t, !0);
  o && o["s-rc"] ? o["s-rc"].push(i) : i();
}, I5 = (e) => {
  if (!(mr.$flags$ & 1)) {
    const t = fc(e), n = t.$cmpMeta$, r = hs("connectedCallback", n.$tagName$);
    if (!(t.$flags$ & 1)) {
      t.$flags$ |= 1;
      {
        let s = e;
        for (; s = s.parentNode || s.host; )
          if (s["s-p"]) {
            cS(t, t.$ancestorComponent$ = s);
            break;
          }
      }
      n.$members$ && Object.entries(n.$members$).map(([s, [o]]) => {
        if (o & 31 && e.hasOwnProperty(s)) {
          const i = e[s];
          delete e[s], e[s] = i;
        }
      }), $5(e, t, n);
    }
    r();
  }
}, C5 = (e) => {
  mr.$flags$ & 1 || fc(e);
}, L5 = (e, t = {}) => {
  var n;
  const r = hs(), s = [], o = t.exclude || [], i = fd.customElements, a = Vo.head, u = /* @__PURE__ */ a.querySelector("meta[charset]"), d = /* @__PURE__ */ Vo.createElement("style"), f = [];
  let l, g = !0;
  Object.assign(mr, t), mr.$resourcesUrl$ = new URL(t.resourcesUrl || "./", Vo.baseURI).href, e.map((b) => {
    b[1].map((k) => {
      const y = {
        $flags$: k[0],
        $tagName$: k[1],
        $members$: k[2],
        $listeners$: k[3]
      };
      y.$members$ = k[2];
      const L = y.$tagName$, U = class extends HTMLElement {
        // StencilLazyHost
        constructor(j) {
          super(j), j = this, N5(j, y), y.$flags$ & 1 && j.attachShadow({ mode: "open" });
        }
        connectedCallback() {
          l && (clearTimeout(l), l = null), g ? f.push(this) : mr.jmp(() => I5(this));
        }
        disconnectedCallback() {
          mr.jmp(() => C5(this));
        }
        componentOnReady() {
          return fc(this).$onReadyPromise$;
        }
      };
      y.$lazyBundleId$ = b[0], !o.includes(L) && !i.get(L) && (s.push(L), i.define(L, dS(
        U,
        y,
        1
        /* PROXY_FLAGS.isElementConstructor */
      )));
    });
  });
  {
    d.innerHTML = s + o5, d.setAttribute("data-styles", "");
    const b = (n = mr.$nonce$) !== null && n !== void 0 ? n : rS(Vo);
    b != null && d.setAttribute("nonce", b), a.insertBefore(d, u ? u.nextSibling : a.firstChild);
  }
  g = !1, f.length ? f.map((b) => b.connectedCallback()) : mr.jmp(() => l = setTimeout(lS, 30)), r();
}, Hp = /* @__PURE__ */ new WeakMap(), fc = (e) => Hp.get(e), T5 = (e, t) => Hp.set(t.$lazyInstance$ = e, t), N5 = (e, t) => {
  const n = {
    $flags$: 0,
    $hostElement$: e,
    $cmpMeta$: t,
    $instanceValues$: /* @__PURE__ */ new Map()
  };
  return n.$onReadyPromise$ = new Promise((r) => n.$onReadyResolve$ = r), e["s-p"] = [], e["s-rc"] = [], Hp.set(e, n);
}, Ny = (e, t) => t in e, Kc = (e, t) => (0, console.error)(e, t), Zd = /* @__PURE__ */ new Map(), B5 = (e, t, n) => {
  const r = e.$tagName$.replace(/-/g, "_"), s = e.$lazyBundleId$, o = Zd.get(s);
  if (o)
    return o[r];
  {
    const i = (a) => (Zd.set(s, a), a[r]);
    switch (s) {
      case "connect-modal":
        return Promise.resolve().then(() => sM).then(i, Kc);
    }
  }
  return import(
    /* @vite-ignore */
    /* webpackInclude: /\.entry\.js$/ */
    /* webpackExclude: /\.system\.entry\.js$/ */
    /* webpackMode: "lazy" */
    `./${s}.entry.js`
  ).then((i) => (Zd.set(s, i), i[r]), Kc);
}, Bu = /* @__PURE__ */ new Map(), fd = typeof window < "u" ? window : {}, Vo = fd.document || { head: {} }, mr = {
  $flags$: 0,
  $resourcesUrl$: "",
  jmp: (e) => e(),
  raf: (e) => requestAnimationFrame(e),
  ael: (e, t, n, r) => e.addEventListener(t, n, r),
  rel: (e, t, n, r) => e.removeEventListener(t, n, r),
  ce: (e, t) => new CustomEvent(e, t)
}, fS = (e) => Promise.resolve(e), _5 = /* @__PURE__ */ (() => {
  try {
    return new CSSStyleSheet(), typeof new CSSStyleSheet().replaceSync == "function";
  } catch {
  }
  return !1;
})(), By = [], hS = [], M5 = (e, t) => (n) => {
  e.push(n), Sh || (Sh = !0, mr.$flags$ & 4 ? Op(kh) : mr.raf(kh));
}, _y = (e) => {
  for (let t = 0; t < e.length; t++)
    try {
      e[t](performance.now());
    } catch (n) {
      Kc(n);
    }
  e.length = 0;
}, kh = () => {
  _y(By), _y(hS), (Sh = By.length > 0) && mr.raf(kh);
}, Op = (e) => fS().then(e), P5 = /* @__PURE__ */ M5(hS), H5 = () => fS(), O5 = (e, t) => typeof window > "u" ? Promise.resolve() : H5().then(() => L5([["connect-modal", [[1, "connect-modal", { defaultProviders: [16], installedProviders: [16], persistSelection: [4, "persist-selection"], callback: [16], cancelCallback: [16] }]]]], t));
(function() {
  if (typeof window < "u" && window.Reflect !== void 0 && window.customElements !== void 0) {
    var e = HTMLElement;
    window.HTMLElement = function() {
      return Reflect.construct(e, [], this.constructor);
    }, HTMLElement.prototype = e.prototype, HTMLElement.prototype.constructor = HTMLElement, Object.setPrototypeOf(HTMLElement, e);
  }
})();
var U5 = Object.defineProperty, D5 = Object.defineProperties, F5 = Object.getOwnPropertyDescriptors, _u = Object.getOwnPropertySymbols, pS = Object.prototype.hasOwnProperty, gS = Object.prototype.propertyIsEnumerable, My = (e, t, n) => t in e ? U5(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Tr = (e, t) => {
  for (var n in t || (t = {})) pS.call(t, n) && My(e, n, t[n]);
  if (_u) for (var n of _u(t)) gS.call(t, n) && My(e, n, t[n]);
  return e;
}, Qr = (e, t) => D5(e, F5(t)), Up = (e, t) => {
  var n = {};
  for (var r in e) pS.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && _u) for (var r of _u(e)) t.indexOf(r) < 0 && gS.call(e, r) && (n[r] = e[r]);
  return n;
};
function Dp() {
  return sd(fs()) || window.StacksProvider || window.BlockstackProvider;
}
function hd(e) {
  return e ? typeof e == "string" ? Ji.fromName(e) : "version" in e ? e : "url" in e ? new Yf({ url: e.url }) : e.transactionVersion === Qi.Mainnet ? new Yf({ url: e.client.baseUrl }) : new Wf({ url: e.client.baseUrl }) : new Wf();
}
typeof window < "u" && (window.__CONNECT_VERSION__ = "__VERSION__");
var j5 = ((e) => (e.ContractCall = "contract_call", e.ContractDeploy = "smart_contract", e.STXTransfer = "token_transfer", e))(j5 || {}), R5 = ((e) => (e.BUFFER = "buffer", e.UINT = "uint", e.INT = "int", e.PRINCIPAL = "principal", e.BOOL = "bool", e))(R5 || {}), Fp = (e) => {
  let t = e;
  if (!t) {
    let n = new Mw(["store_write"], document.location.href);
    t = new Kf({ appConfig: n });
  }
  return t;
};
function jp(e) {
  try {
    return Fp(e).loadUserData().appPrivateKey;
  } catch {
    return !1;
  }
}
var Rp = (e) => {
  let t = Fp(e).loadUserData().appPrivateKey, n = lr.SECP256K1Client.derivePublicKey(t);
  return { privateKey: t, publicKey: n };
};
function z5(e) {
  var t;
  let { stxAddress: n, userSession: r, network: s } = e;
  if (n) return n;
  if (!r || !s) return;
  let o = (t = r == null ? void 0 : r.loadUserData().profile) == null ? void 0 : t.stxAddress, i = { [Zi.Mainnet]: "mainnet", [Zi.Testnet]: "testnet" }, a = hd(s);
  return o == null ? void 0 : o[i[a.chainId]];
}
function V5(e) {
  let t = hd(e.network), n = Fp(e.userSession), r = Qr(Tr({}, e), { network: t, userSession: n });
  return Tr({ stxAddress: z5(r) }, r);
}
async function yS(e, t) {
  let { postConditions: n } = e;
  return n && n.length > 0 && typeof n[0] != "string" && (typeof n[0].type == "string" ? n = n.map(V1) : n = n.map((r) => it(eS(r)))), new lr.TokenSigner("ES256k", t).signAsync(Qr(Tr({}, e), { postConditions: n }));
}
function mS(e) {
  let { postConditions: t } = e;
  return t && t.length > 0 && typeof t[0] != "string" && (typeof t[0].type == "string" ? t = t.map(V1) : t = t.map((n) => it(eS(n)))), lr.createUnsecuredToken(Qr(Tr({}, e), { postConditions: t }));
}
var X5 = async ({ token: e, options: t }, n) => {
  var r, s, o;
  try {
    let i = await n.transactionRequest(e), { txRaw: a } = i, u = Zt(a.replace(/^0x/, "")), d = O$(u);
    if ("sponsored" in t && t.sponsored) {
      (r = t.onFinish) == null || r.call(t, Qr(Tr({}, i), { stacksTransaction: d }));
      return;
    }
    (s = t.onFinish) == null || s.call(t, Qr(Tr({}, i), { stacksTransaction: d }));
  } catch (i) {
    console.error("[Connect] Error during transaction request", i), (o = t.onCancel) == null || o.call(t);
  }
}, G5 = async (e) => {
  let t = e, { functionArgs: n, appDetails: r, userSession: s } = t, o = Up(t, ["functionArgs", "appDetails", "userSession"]), i = n.map((u) => typeof u == "string" ? u : typeof u.type == "string" ? uh(u) : it(gi(u)));
  if (jp(s)) {
    let { privateKey: u, publicKey: d } = Rp(s), f = Qr(Tr({}, o), { functionArgs: i, txType: "contract_call", publicKey: d });
    return r && (f.appDetails = r), yS(f, u);
  }
  let a = Qr(Tr({}, o), { functionArgs: i, txType: "contract_call" });
  return r && (a.appDetails = r), mS(a);
}, q5 = async (e) => {
  let t = e, { amount: n, appDetails: r, userSession: s } = t, o = Up(t, ["amount", "appDetails", "userSession"]);
  if (jp(s)) {
    let { privateKey: a, publicKey: u } = Rp(s), d = Qr(Tr({}, o), { amount: n.toString(10), publicKey: u, txType: "token_transfer" });
    return r && (d.appDetails = r), yS(d, a);
  }
  let i = Qr(Tr({}, o), { amount: n.toString(10), txType: "token_transfer" });
  return r && (i.appDetails = r), mS(i);
};
async function wS(e, t, n) {
  let r = await t(Qr(Tr(Tr({}, V5(e)), e), { network: hd(e.network) }));
  return X5({ token: r, options: e }, n);
}
function K5(e, t = Dp()) {
  if (!t) throw new Error("[Connect] No installed Stacks wallet found");
  return wS(e, G5, t);
}
function Y5(e, t = Dp()) {
  if (!t) throw new Error("[Connect] No installed Stacks wallet found");
  return wS(e, q5, t);
}
function bS(e) {
  let { message: t, domain: n } = e;
  return typeof t.type == "string" && typeof n.type == "string" ? Qr(Tr({}, e), { message: uh(t), domain: uh(n) }) : Qr(Tr({}, e), { message: it(gi(t)), domain: it(gi(n)) });
}
async function W5(e, t) {
  return new lr.TokenSigner("ES256k", t).signAsync(bS(e));
}
async function J5(e) {
  let t = e, { userSession: n } = t, r = Up(t, ["userSession"]);
  if (jp(n)) {
    let { privateKey: s, publicKey: o } = Rp(n), i = Qr(Tr({}, r), { publicKey: o });
    return W5(i, s);
  }
  return lr.createUnsecuredToken(bS(e));
}
var Z5 = ((e) => (e[e.DEFAULT = 0] = "DEFAULT", e[e.ALL = 1] = "ALL", e[e.NONE = 2] = "NONE", e[e.SINGLE = 3] = "SINGLE", e[e.ANYONECANPAY = 128] = "ANYONECANPAY", e))(Z5 || {}), SS = "asigna-stx", Py = (e, t) => new Promise((n) => {
  function r(s) {
    s.data.source === SS && s.data[t] && (n(s.data[t]), window.removeEventListener("message", r));
  }
  window.addEventListener("message", r), window.top.postMessage(e6(e, t), "*");
}), Q5 = { authenticationRequest: async (e) => Py(e, "authenticationRequest"), transactionRequest: async (e) => Py(e, "transactionRequest") }, e6 = (e, t) => ({ source: SS, [t]: e }), t6 = () => {
  typeof window > "u" || window.top !== window.self && (window.AsignaProvider = Q5);
};
t6();
var n6 = [{ id: "LeatherProvider", name: "Leather", icon: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiByeD0iMjYuODM4NyIgZmlsbD0iIzEyMTAwRiIvPgo8cGF0aCBkPSJNNzQuOTE3MSA1Mi43MTE0QzgyLjQ3NjYgNTEuNTQwOCA5My40MDg3IDQzLjU4MDQgOTMuNDA4NyAzNy4zNzYxQzkzLjQwODcgMzUuNTAzMSA5MS44OTY4IDM0LjIxNTQgODkuNjg3MSAzNC4yMTU0Qzg1LjUwMDQgMzQuMjE1NCA3OC40MDYxIDQwLjUzNjggNzQuOTE3MSA1Mi43MTE0Wk0zOS45MTEgODMuNDk5MUMzMC4wMjU2IDgzLjQ5OTEgMjkuMjExNSA5My4zMzI0IDM5LjA5NjkgOTMuMzMyNEM0My41MTYzIDkzLjMzMjQgNDguODY2MSA5MS41NzY0IDUxLjY1NzMgODguNDE1N0M0Ny41ODY4IDg0LjkwMzggNDQuMjE0MSA4My40OTkxIDM5LjkxMSA4My40OTkxWk0xMDIuODI5IDc5LjI4NDhDMTAzLjQxIDk1Ljc5MDcgOTUuMDM2OSAxMDUuMDM5IDgwLjg0ODQgMTA1LjAzOUM3Mi40NzQ4IDEwNS4wMzkgNjguMjg4MSAxMDEuODc4IDU5LjMzMyA5Ni4wMjQ5QzU0LjY4MSAxMDEuMTc2IDQ1Ljg0MjMgMTA1LjAzOSAzOC41MTU0IDEwNS4wMzlDMTMuMjc4NSAxMDUuMDM5IDE0LjMyNTIgNzIuODQ2MyA0MC4wMjczIDcyLjg0NjNDNDUuMzc3MSA3Mi44NDYzIDQ5LjkxMjggNzQuMjUxMSA1NS43Mjc3IDc3Ljg4TDU5LjU2NTYgNjQuNDE3N0M0My43NDg5IDYwLjA4NjQgMzUuODQwNSA0Ny45MTE4IDQzLjYzMjYgMzAuNDY5M0g1Ni4xOTI5QzQ5LjIxNSA0Mi4wNTg2IDUzLjk4MzIgNTEuNjU3OCA2Mi44MjIgNTIuNzExNEM2Ny41OTAzIDM1LjczNzIgNzcuODI0NiAyMi41MDkgOTEuNDMxNiAyMi41MDlDOTkuMTA3NCAyMi41MDkgMTA1LjE1NSAyNy41NDI4IDEwNS4xNTUgMzYuNjczN0MxMDUuMTU1IDUxLjMwNjYgODYuMDgxOSA2My4yNDcxIDcxLjY2MDcgNjQuNDE3N0w2NS43Mjk1IDg1LjM3MjFDNzIuNDc0OCA5My4yMTUzIDkxLjE5OSAxMDAuODI0IDkxLjE5OSA3OS4yODQ4SDEwMi44MjlaIiBmaWxsPSIjRjVGMUVEIi8+Cjwvc3ZnPgo=", webUrl: "https://leather.io", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/hiro-wallet/ldinpeekobnhjjdofggfgjlcehhmanlj", mozillaAddOnsUrl: "https://leather.io/install-extension" }, { id: "XverseProviders.StacksProvider", name: "Xverse Wallet", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MDAiIGhlaWdodD0iNjAwIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMxNzE3MTciIGQ9Ik0wIDBoNjAwdjYwMEgweiIvPjxwYXRoIGZpbGw9IiNGRkYiIGZpbGwtcnVsZT0ibm9uemVybyIgZD0iTTQ0MCA0MzUuNHYtNTFjMC0yLS44LTMuOS0yLjItNS4zTDIyMCAxNjIuMmE3LjYgNy42IDAgMCAwLTUuNC0yLjJoLTUxLjFjLTIuNSAwLTQuNiAyLTQuNiA0LjZ2NDcuM2MwIDIgLjggNCAyLjIgNS40bDc4LjIgNzcuOGE0LjYgNC42IDAgMCAxIDAgNi41bC03OSA3OC43Yy0xIC45LTEuNCAyLTEuNCAzLjJ2NTJjMCAyLjQgMiA0LjUgNC42IDQuNUgyNDljMi42IDAgNC42LTIgNC42LTQuNlY0MDVjMC0xLjIuNS0yLjQgMS40LTMuM2w0Mi40LTQyLjJhNC42IDQuNiAwIDAgMSA2LjQgMGw3OC43IDc4LjRhNy42IDcuNiAwIDAgMCA1LjQgMi4yaDQ3LjVjMi41IDAgNC42LTIgNC42LTQuNloiLz48cGF0aCBmaWxsPSIjRUU3QTMwIiBmaWxsLXJ1bGU9Im5vbnplcm8iIGQ9Ik0zMjUuNiAyMjcuMmg0Mi44YzIuNiAwIDQuNiAyLjEgNC42IDQuNnY0Mi42YzAgNCA1IDYuMSA4IDMuMmw1OC43LTU4LjVjLjgtLjggMS4zLTIgMS4zLTMuMnYtNTEuMmMwLTIuNi0yLTQuNi00LjYtNC42TDM4NCAxNjBjLTEuMiAwLTIuNC41LTMuMyAxLjNsLTU4LjQgNTguMWE0LjYgNC42IDAgMCAwIDMuMiA3LjhaIi8+PC9nPjwvc3ZnPg==", webUrl: "https://xverse.app", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/xverse-wallet/idnnbdplmphpflfnlkomgpfbpcgelopg", googlePlayStoreUrl: "https://play.google.com/store/apps/details?id=com.secretkeylabs.xverse", iOSAppStoreUrl: "https://apps.apple.com/app/xverse-bitcoin-web3-wallet/id1552272513", mozillaAddOnsUrl: "https://www.xverse.app/download" }, { id: "AsignaProvider", name: "Asigna Multisig", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iIzAwMDEwMCIgZD0iTTAgMGgzMnYzMkgweiIvPjxwYXRoIGZpbGw9InVybCgjYSkiIGQ9Ik0xNS4xMSA1LjU1YTMgMyAwIDAgMC0xLjgyIDEuM2wtLjA1LjA4LS40My43Mi0uMDcuMTEtLjUuODUtLjA1LjA5LTEuMjkgMi4xOC0uMDQuMDctLjQ3LjgtLjA2LjEtLjQ2Ljc4LS4wNy4xMS0xLjYzIDIuNzYtLjA3LjExLS4zOC42Ni0uMDUuMDgtLjczIDEuMjQtLjM1LjYtLjQuNjctLjA1LjA5TDUuMSAyMC43bC0uMTEuMTgtLjE0LjIzLS4wNy4xMy0uMzMuNTUtLjA0LjA3di4wMWExLjI2IDEuMjYgMCAwIDAtLjE0LjQ3IDEuMzEgMS4zMSAwIDAgMCAxLjI0IDEuNGgxLjVsLjA1LS4wNi4wNC0uMDYuODctMS4yMS4wNS0uMDguNzctMS4wNy4wNS0uMDcuNC0uNTcuMDUtLjA2LjI0LS4zNGExLjUyIDEuNTIgMCAwIDEgMS4zOS0uNjIgMS41IDEuNSAwIDAgMSAuNjQuMiAxLjQ3IDEuNDcgMCAwIDEgLjczIDEuMjcgMS40NCAxLjQ0IDAgMCAxLS4yNy44NGwtLjYzLjg4LS4wNS4wNy0uMzIuNDUtLjA2LjA4LS4wOC4xMi0uMTIuMTYtLjA1LjA4aDIuMTNhMi4zMiAyLjMyIDAgMCAwIDEuNzctLjk2bDEuMTgtMS42My43Ny0xLjA4IDEuMy0xLjhhMS4yNCAxLjI0IDAgMCAxIC41NS0uNDNsLjA4LS4wM2ExLjMgMS4zIDAgMCAxIC4zLS4wNiAxLjI4IDEuMjggMCAwIDEgMS4xNS41NGwuMTEuMmExLjEzIDEuMTMgMCAwIDEgLjEuNDEgMS4xOSAxLjE5IDAgMCAxLS4yMy43N2wtLjAzLjA1LS41Ny44LS43Ljk4LS4yNy4zN2ExLjIyIDEuMjIgMCAwIDAtLjIuNSAxLjA1IDEuMDUgMCAwIDAtLjAyLjIzdi4wNmExLjE3IDEuMTcgMCAwIDAgLjE0LjQzbC4wMi4wNS4wNy4xYTEuNDQgMS40NCAwIDAgMCAuMS4xMWwuMDUuMDYuMDEuMDFhMS44IDEuOCAwIDAgMCAuMTQuMWMwIC4wMi4wMi4wMy4wNC4wM2ExIDEgMCAwIDAgLjA4LjA1bC4wNy4wNGExLjI1IDEuMjUgMCAwIDAgLjUuMWg2LjljLjEgMCAuMi0uMDEuMjktLjAzbC4wNi0uMDJhMS4yNyAxLjI3IDAgMCAwIC4yNy0uMS41Ny41NyAwIDAgMCAuMDctLjAzIDEuMjEgMS4yMSAwIDAgMCAuMjYtLjE5bC4wOC0uMDdhLjkyLjkyIDAgMCAwIC4xNS0uMTkgMS41NSAxLjU1IDAgMCAwIC4wOS0uMTdsLjAyLS4wNWExLjIyIDEuMjIgMCAwIDAgLjA4LS4yNnYtLjA0bC4wMi0uMDh2LS4wOGExLjMyIDEuMzIgMCAwIDAtLjItLjc0bC0xLjYtMi42NC0uMDYtLjEtLjItLjMyLS4zMy0uNTR2LS4wMWwtLjA1LS4wOC0xLjMtMi4xNS0uMDctLjEtLjA0LS4wNi0uOC0xLjMyLS4wNC0uMDctLjItLjM0LS4xLS4xNC0uMS0uMTYtLjUzLS45LS4xMy0uMi0uMDktLjE0LTIuMTctMy41Ny0uMDQtLjA3LS43Mi0xLjE5LS4wNS0uMDctLjQtLjY1YTIuNjUgMi42NSAwIDAgMC0uMy0uNCAyLjk2IDIuOTYgMCAwIDAtLjk3LS43NCAzLjA0IDMuMDQgMCAwIDAtMS4zLS4zYy0uMjUgMC0uNS4wNC0uNzQuMVoiLz48cGF0aCBmaWxsPSJ1cmwoI2IpIiBkPSJNMTkgMTYuM2E1LjQ1IDUuNDUgMCAwIDAtLjgzIDEuNTZsLS4wNC4xNWExLjM2IDEuMzYgMCAwIDEgLjI4LS4xNiAxLjI0IDEuMjQgMCAwIDEgLjM4LS4wOGguMWExLjI4IDEuMjggMCAwIDEgMS4wNS41NGMuMDQuMDYuMDguMTMuMS4yYTEuMjQgMS4yNCAwIDAgMSAuMDkuMjcgMS4xOSAxLjE5IDAgMCAxLS4yLjkxbC0uMDQuMDUtLjU3Ljc5LS43Ljk5LS4yNy4zN2ExLjIzIDEuMjMgMCAwIDAtLjIuNDIgMS4wNiAxLjA2IDAgMCAwLS4wMi4zMXYuMDZhMS4xNyAxLjE3IDAgMCAwIC4xNi40Ny45My45MyAwIDAgMCAuMDcuMSAxLjUgMS41IDAgMCAwIC4xLjEybC4wNS4wNmguMDFhMS45NCAxLjk0IDAgMCAwIC4wOS4wOCAxIDEgMCAwIDAgLjE3LjFsLjA3LjA0YTEuMjUgMS4yNSAwIDAgMCAuNS4xaDYuOWMuMSAwIC4yIDAgLjI4LS4wMmwuMDctLjAyYTEuMzIgMS4zMiAwIDAgMCAuMzQtLjEzbC4xNi0uMS4wMy0uMDNhMS4yOSAxLjI5IDAgMCAwIC4yLS4yIDIuNDMgMi40MyAwIDAgMCAuMTItLjE3Yy4wMy0uMDMuMDUtLjA4LjA3LS4xMmwuMDItLjA1YTEuMjEgMS4yMSAwIDAgMCAuMDktLjN2LS4wOGwuMDEtLjA5YTEuMzIgMS4zMiAwIDAgMC0uMi0uNzNsLTEuNi0yLjY0LS4wNi0uMS0uMi0uMzItLjMzLS41NHYtLjAybC0uMDUtLjA3LTEuMy0yLjE1LS4xMi0uMDctLjA3LS4wNGE0Ljk0IDQuOTQgMCAwIDAtMi40Ni0uNjdjLTEuMDMgMC0xLjc2LjU3LTIuMjYgMS4yWiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMi4yOSAyMS4wOGMwIC4yOS0uMDkuNTgtLjI3Ljg0bC0xLjMxIDEuODRIN2wyLjUyLTMuNTNhMS41NCAxLjU0IDAgMCAxIDIuMS0uMzZjLjQzLjI4LjY2Ljc0LjY2IDEuMloiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMTEuMTYgMjEuMjVhLjU2LjU2IDAgMCAxLS41Ny41NS41Ni41NiAwIDAgMS0uNTctLjU2LjU2LjU2IDAgMCAxIC41Ny0uNTUuNTYuNTYgMCAwIDEgLjU3LjU2WiIvPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYSIgeDE9IjE1LjIzIiB4Mj0iMTkuMyIgeTE9IjI1Ljc4IiB5Mj0iNi4xMSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM2NTIyRjQiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzlCNkJGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0E1ODVGRiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJiIiB4MT0iMjIuNTkiIHgyPSIyNC44IiB5MT0iMjQuNzEiIHkyPSIxNS41MyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM0MjFGOEIiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzcyMzBGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzk3NzNGRiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPg==", webUrl: "https://asigna.io", chromeWebStoreUrl: "https://stx.asigna.io/" }];
function xS(e, t = !0) {
  return function(n, r) {
    var s;
    if (r) return e(n, r);
    let o = fs(), i = Dp();
    if (o && i) return e(n, i);
    if (typeof window > "u") return;
    O5();
    let a = (s = n == null ? void 0 : n.defaultProviders) != null ? s : n6, u = YE(a), d = document.createElement("connect-modal");
    d.defaultProviders = a, d.installedProviders = u, d.persistSelection = t;
    let f = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let l = () => {
      d.remove(), document.body.style.overflow = f;
    };
    d.callback = (b) => {
      l(), e(n, b);
    }, d.cancelCallback = () => {
      var b;
      l(), (b = n.onCancel) == null || b.call(n);
    }, document.body.appendChild(d);
    let g = (b) => {
      b.key === "Escape" && (document.removeEventListener("keydown", g), d.remove());
    };
    document.addEventListener("keydown", g);
  };
}
var Ul = xS(Y5), Hy = xS(K5);
function yi(e, t, n) {
  return zp(br(e, t), n);
}
function br(e, t) {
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
      r = r.padStart(r.length + r.length % 2, "0"), n = mn(r);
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
      const r = s6(BigInt(`0x${Ft(n)}`), BigInt(n.byteLength * 8));
      return BigInt(r.toString());
    } else
      return BigInt(`0x${Ft(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function Oy(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof e}`);
  return BigInt(`0x${e}`);
}
function il(e, t = 8) {
  return (typeof e == "bigint" ? e : br(e, !1)).toString(16).padStart(t * 2, "0");
}
function pd(e) {
  return parseInt(e, 16);
}
function zp(e, t = 16) {
  const n = il(e, t);
  return mn(n);
}
function r6(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
function o6(e, t) {
  return e & BigInt(1) << t;
}
function s6(e, t) {
  return o6(e, t - BigInt(1)) ? e - (BigInt(1) << t) : e;
}
const i6 = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Ft(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += i6[n];
  return t;
}
function mn(e) {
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
function hc(e) {
  return new TextEncoder().encode(e);
}
function Vp(e) {
  return new TextDecoder().decode(e);
}
function kS(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function a6(e) {
  return String.fromCharCode.apply(null, e);
}
function c6(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function Uy(e) {
  if (e.some(c6))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function al(...e) {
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
function Vn(e) {
  return al(...e.map((t) => typeof t == "number" ? Uy([t]) : t instanceof Array ? Uy(t) : t));
}
var Dy;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(Dy || (Dy = {}));
var Fy;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Fy || (Fy = {}));
var jy;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(jy || (jy = {}));
const vS = 33, Qd = 32;
function l6(e) {
  if (e.length < Qd * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const t = e.slice(0, 2), n = e.slice(2, 2 + Qd * 2), r = e.slice(2 + Qd * 2);
  return {
    recoveryId: pd(t),
    r: n,
    s: r
  };
}
function u6(e) {
  return e.slice(-2) + e.slice(0, -2);
}
function d6(e) {
  const t = typeof e == "string" ? mn(e) : e;
  if (t.length != 32 && t.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${t.length}`);
  if (t.length == 33 && t[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return t;
}
function f6(e, t) {
  return (e[t + 0] << 8 | e[t + 1]) >>> 0;
}
function h6(e, t, n = 0) {
  return e[n + 0] = t >>> 8, e[n + 1] = t >>> 0, e;
}
function p6(e, t) {
  return e[t];
}
function g6(e, t, n = 0) {
  return e[n] = t, e;
}
function y6(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function ta(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
var vh;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(vh || (vh = {}));
const m6 = vh.Mainnet, w6 = 128, b6 = 128, AS = 16, zi = 32, Ah = 80, gd = 65, S6 = 32, x6 = 64, Mu = 34;
var et;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.AssetInfo = 4] = "AssetInfo", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(et || (et = {}));
var Ut;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Ut || (Ut = {}));
var Eh;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3";
})(Eh || (Eh = {}));
var Hr;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(Hr || (Hr = {}));
const fu = ["onChainOnly", "offChainOnly", "any"], Ry = {
  [fu[0]]: Hr.OnChainOnly,
  [fu[1]]: Hr.OffChainOnly,
  [fu[2]]: Hr.Any,
  [Hr.OnChainOnly]: Hr.OnChainOnly,
  [Hr.OffChainOnly]: Hr.OffChainOnly,
  [Hr.Any]: Hr.Any
};
function k6(e) {
  if (e in Ry)
    return Ry[e];
  throw new Error(`Invalid anchor mode "${e}", must be one of: ${fu.join(", ")}`);
}
var Xo;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Xo || (Xo = {}));
Xo.Mainnet;
var mi;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny";
})(mi || (mi = {}));
var Ar;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Ar || (Ar = {}));
var Un;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(Un || (Un = {}));
var Wt;
(function(e) {
  e[e.SerializeP2PKH = 0] = "SerializeP2PKH", e[e.SerializeP2SH = 1] = "SerializeP2SH", e[e.SerializeP2WPKH = 2] = "SerializeP2WPKH", e[e.SerializeP2WSH = 3] = "SerializeP2WSH", e[e.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", e[e.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(Wt || (Wt = {}));
var si;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(si || (si = {}));
var An;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(An || (An = {}));
var nc;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(nc || (nc = {}));
var $h;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend";
})($h || ($h = {}));
var na;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(na || (na = {}));
var zy;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(zy || (zy = {}));
var Vy;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.TooMuchChaining = "TooMuchChaining", e.ConflictingNonceInMempool = "ConflictingNonceInMempool", e.BadTransactionVersion = "BadTransactionVersion", e.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", e.TransferAmountMustBePositive = "TransferAmountMustBePositive", e.ServerFailureDatabase = "ServerFailureDatabase", e.EstimatorError = "EstimatorError", e.TemporarilyBlacklisted = "TemporarilyBlacklisted", e.ServerFailureOther = "ServerFailureOther";
})(Vy || (Vy = {}));
function Ih(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function v6(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function ES(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function A6(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Ih(e.outputLen), Ih(e.blockLen);
}
function E6(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function $6(e, t) {
  ES(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Ui = {
  number: Ih,
  bool: v6,
  bytes: ES,
  hash: A6,
  exists: E6,
  output: $6
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const ef = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Uo = (e, t) => e << 32 - t | e >>> t, I6 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!I6)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function C6(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function Xp(e) {
  if (typeof e == "string" && (e = C6(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let $S = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function da(e) {
  const t = (r) => e().update(Xp(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function L6(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
class Gp extends $S {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = ef(this.buffer);
  }
  update(t) {
    Ui.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = Xp(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = ef(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Ui.exists(this), Ui.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    L6(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = ef(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      a.setUint32(4 * l, f[l], o);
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
const T6 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), IS = Uint8Array.from({ length: 16 }, (e, t) => t), N6 = IS.map((e) => (9 * e + 5) % 16);
let qp = [IS], Kp = [N6];
for (let e = 0; e < 4; e++)
  for (let t of [qp, Kp])
    t.push(t[e].map((n) => T6[n]));
const CS = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), B6 = qp.map((e, t) => e.map((n) => CS[t][n])), _6 = Kp.map((e, t) => e.map((n) => CS[t][n])), M6 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), P6 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Dl = (e, t) => e << t | e >>> 32 - t;
function Xy(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Fl = new Uint32Array(16);
class H6 extends Gp {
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
      Fl[b] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, u = a, d = this.h3 | 0, f = d, l = this.h4 | 0, g = l;
    for (let b = 0; b < 5; b++) {
      const k = 4 - b, y = M6[b], L = P6[b], U = qp[b], j = Kp[b], A = B6[b], E = _6[b];
      for (let M = 0; M < 16; M++) {
        const Y = Dl(r + Xy(b, o, a, d) + Fl[U[M]] + y, A[M]) + l | 0;
        r = l, l = d, d = Dl(a, 10) | 0, a = o, o = Y;
      }
      for (let M = 0; M < 16; M++) {
        const Y = Dl(s + Xy(k, i, u, f) + Fl[j[M]] + L, E[M]) + g | 0;
        s = g, g = f, f = Dl(u, 10) | 0, u = i, i = Y;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    Fl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
}
const O6 = da(() => new H6()), U6 = (e, t, n) => e & t ^ ~e & n, D6 = (e, t, n) => e & t ^ e & n ^ t & n, F6 = new Uint32Array([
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
]), qs = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Ks = new Uint32Array(64);
let LS = class extends Gp {
  constructor() {
    super(64, 32, 8, !1), this.A = qs[0] | 0, this.B = qs[1] | 0, this.C = qs[2] | 0, this.D = qs[3] | 0, this.E = qs[4] | 0, this.F = qs[5] | 0, this.G = qs[6] | 0, this.H = qs[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: u } = this;
    return [t, n, r, s, o, i, a, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      Ks[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Ks[l - 15], b = Ks[l - 2], k = Uo(g, 7) ^ Uo(g, 18) ^ g >>> 3, y = Uo(b, 17) ^ Uo(b, 19) ^ b >>> 10;
      Ks[l] = y + Ks[l - 7] + k + Ks[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = Uo(a, 6) ^ Uo(a, 11) ^ Uo(a, 25), b = f + g + U6(a, u, d) + F6[l] + Ks[l] | 0, y = (Uo(r, 2) ^ Uo(r, 13) ^ Uo(r, 22)) + D6(r, s, o) | 0;
      f = d, d = u, u = a, a = i + b | 0, i = o, o = s, s = r, r = b + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    Ks.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
};
class j6 extends LS {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
}
const yd = da(() => new LS());
da(() => new j6());
const jl = BigInt(2 ** 32 - 1), Ch = BigInt(32);
function TS(e, t = !1) {
  return t ? { h: Number(e & jl), l: Number(e >> Ch & jl) } : { h: Number(e >> Ch & jl) | 0, l: Number(e & jl) | 0 };
}
function R6(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = TS(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const z6 = (e, t) => BigInt(e >>> 0) << Ch | BigInt(t >>> 0), V6 = (e, t, n) => e >>> n, X6 = (e, t, n) => e << 32 - n | t >>> n, G6 = (e, t, n) => e >>> n | t << 32 - n, q6 = (e, t, n) => e << 32 - n | t >>> n, K6 = (e, t, n) => e << 64 - n | t >>> n - 32, Y6 = (e, t, n) => e >>> n - 32 | t << 64 - n, W6 = (e, t) => t, J6 = (e, t) => e, Z6 = (e, t, n) => e << n | t >>> 32 - n, Q6 = (e, t, n) => t << n | e >>> 32 - n, eI = (e, t, n) => t << n - 32 | e >>> 64 - n, tI = (e, t, n) => e << n - 32 | t >>> 64 - n;
function nI(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const rI = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), oI = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, sI = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), iI = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, aI = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), cI = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Mt = {
  fromBig: TS,
  split: R6,
  toBig: z6,
  shrSH: V6,
  shrSL: X6,
  rotrSH: G6,
  rotrSL: q6,
  rotrBH: K6,
  rotrBL: Y6,
  rotr32H: W6,
  rotr32L: J6,
  rotlSH: Z6,
  rotlSL: Q6,
  rotlBH: eI,
  rotlBL: tI,
  add: nI,
  add3L: rI,
  add3H: oI,
  add4L: sI,
  add4H: iI,
  add5H: cI,
  add5L: aI
}, [lI, uI] = Mt.split([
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
].map((e) => BigInt(e))), Ys = new Uint32Array(80), Ws = new Uint32Array(80);
class md extends Gp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: u, Eh: d, El: f, Fh: l, Fl: g, Gh: b, Gl: k, Hh: y, Hl: L } = this;
    return [t, n, r, s, o, i, a, u, d, f, l, g, b, k, y, L];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u, d, f, l, g, b, k, y, L) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = k | 0, this.Hh = y | 0, this.Hl = L | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Ys[A] = t.getUint32(n), Ws[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const E = Ys[A - 15] | 0, M = Ws[A - 15] | 0, Y = Mt.rotrSH(E, M, 1) ^ Mt.rotrSH(E, M, 8) ^ Mt.shrSH(E, M, 7), re = Mt.rotrSL(E, M, 1) ^ Mt.rotrSL(E, M, 8) ^ Mt.shrSL(E, M, 7), q = Ys[A - 2] | 0, F = Ws[A - 2] | 0, S = Mt.rotrSH(q, F, 19) ^ Mt.rotrBH(q, F, 61) ^ Mt.shrSH(q, F, 6), P = Mt.rotrSL(q, F, 19) ^ Mt.rotrBL(q, F, 61) ^ Mt.shrSL(q, F, 6), K = Mt.add4L(re, P, Ws[A - 7], Ws[A - 16]), z = Mt.add4H(K, Y, S, Ys[A - 7], Ys[A - 16]);
      Ys[A] = z | 0, Ws[A] = K | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: u, Dh: d, Dl: f, Eh: l, El: g, Fh: b, Fl: k, Gh: y, Gl: L, Hh: U, Hl: j } = this;
    for (let A = 0; A < 80; A++) {
      const E = Mt.rotrSH(l, g, 14) ^ Mt.rotrSH(l, g, 18) ^ Mt.rotrBH(l, g, 41), M = Mt.rotrSL(l, g, 14) ^ Mt.rotrSL(l, g, 18) ^ Mt.rotrBL(l, g, 41), Y = l & b ^ ~l & y, re = g & k ^ ~g & L, q = Mt.add5L(j, M, re, uI[A], Ws[A]), F = Mt.add5H(q, U, E, Y, lI[A], Ys[A]), S = q | 0, P = Mt.rotrSH(r, s, 28) ^ Mt.rotrBH(r, s, 34) ^ Mt.rotrBH(r, s, 39), K = Mt.rotrSL(r, s, 28) ^ Mt.rotrBL(r, s, 34) ^ Mt.rotrBL(r, s, 39), z = r & o ^ r & a ^ o & a, te = s & i ^ s & u ^ i & u;
      U = y | 0, j = L | 0, y = b | 0, L = k | 0, b = l | 0, k = g | 0, { h: l, l: g } = Mt.add(d | 0, f | 0, F | 0, S | 0), d = a | 0, f = u | 0, a = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const W = Mt.add3L(S, K, te);
      r = Mt.add3H(W, F, P, z), s = W | 0;
    }
    ({ h: r, l: s } = Mt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Mt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: u } = Mt.add(this.Ch | 0, this.Cl | 0, a | 0, u | 0), { h: d, l: f } = Mt.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: l, l: g } = Mt.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: b, l: k } = Mt.add(this.Fh | 0, this.Fl | 0, b | 0, k | 0), { h: y, l: L } = Mt.add(this.Gh | 0, this.Gl | 0, y | 0, L | 0), { h: U, l: j } = Mt.add(this.Hh | 0, this.Hl | 0, U | 0, j | 0), this.set(r, s, o, i, a, u, d, f, l, g, b, k, y, L, U, j);
  }
  roundClean() {
    Ys.fill(0), Ws.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}
class dI extends md {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}
class fI extends md {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}
class hI extends md {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
}
da(() => new md());
da(() => new dI());
const pI = da(() => new fI());
da(() => new hI());
function Yp(e) {
  if (mn(e).byteLength != gd)
    throw Error("Invalid signature");
  return {
    type: et.MessageSignature,
    data: e
  };
}
function gI(e, t) {
  switch (e) {
    case Wt.SerializeP2PKH:
      switch (t) {
        case Xo.Mainnet:
          return si.MainnetSingleSig;
        case Xo.Testnet:
          return si.TestnetSingleSig;
        default:
          throw new Error(`Unexpected txVersion ${JSON.stringify(t)} for hashMode ${e}`);
      }
    case Wt.SerializeP2SH:
    case Wt.SerializeP2SHNonSequential:
    case Wt.SerializeP2WPKH:
    case Wt.SerializeP2WSH:
    case Wt.SerializeP2WSHNonSequential:
      switch (t) {
        case Xo.Mainnet:
          return si.MainnetMultiSig;
        case Xo.Testnet:
          return si.TestnetMultiSig;
        default:
          throw new Error(`Unexpected txVersion ${JSON.stringify(t)} for hashMode ${e}`);
      }
    default:
      throw new Error(`Unexpected hashMode ${JSON.stringify(e)}`);
  }
}
function Ua(e, t) {
  return { type: et.Address, version: e, hash160: t };
}
function ii(e) {
  return ca.c32address(e.version, e.hash160);
}
function wi(e, t, n) {
  const r = t || 1, s = n || w6;
  if (JS(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: et.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function cl(e) {
  const t = ca.c32addressDecode(e);
  return {
    type: et.Address,
    version: t[0],
    hash160: t[1]
  };
}
function yI(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return mI(t, n);
  } else
    return NS(e);
}
function mI(e, t) {
  const n = cl(e), r = wi(t);
  return {
    type: et.Principal,
    prefix: na.Contract,
    address: n,
    contractName: r
  };
}
function NS(e) {
  const t = cl(e);
  return {
    type: et.Principal,
    prefix: na.Standard,
    address: t
  };
}
var Ae;
(function(e) {
  e[e.Int = 0] = "Int", e[e.UInt = 1] = "UInt", e[e.Buffer = 2] = "Buffer", e[e.BoolTrue = 3] = "BoolTrue", e[e.BoolFalse = 4] = "BoolFalse", e[e.PrincipalStandard = 5] = "PrincipalStandard", e[e.PrincipalContract = 6] = "PrincipalContract", e[e.ResponseOk = 7] = "ResponseOk", e[e.ResponseErr = 8] = "ResponseErr", e[e.OptionalNone = 9] = "OptionalNone", e[e.OptionalSome = 10] = "OptionalSome", e[e.List = 11] = "List", e[e.Tuple = 12] = "Tuple", e[e.StringASCII = 13] = "StringASCII", e[e.StringUTF8 = 14] = "StringUTF8";
})(Ae || (Ae = {}));
function wI(e) {
  if (e.type === Ae.PrincipalStandard)
    return ii(e.address);
  if (e.type === Ae.PrincipalContract)
    return `${ii(e.address)}.${e.contractName.content}`;
  throw new Error(`Unexpected principal data: ${JSON.stringify(e)}`);
}
function BS(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return SI(t, n);
  } else
    return _S(e);
}
function _S(e) {
  const t = cl(e);
  return { type: Ae.PrincipalStandard, address: t };
}
function bI(e) {
  return { type: Ae.PrincipalStandard, address: e };
}
function SI(e, t) {
  const n = cl(e), r = wi(t);
  return MS(n, r);
}
function MS(e, t) {
  if (hc(t.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return { type: Ae.PrincipalContract, address: e, contractName: t };
}
function tf(e, t = !1) {
  switch (e.type) {
    case Ae.BoolTrue:
      return !0;
    case Ae.BoolFalse:
      return !1;
    case Ae.Int:
    case Ae.UInt:
      return t ? e.value.toString() : e.value;
    case Ae.Buffer:
      return `0x${Ft(e.buffer)}`;
    case Ae.OptionalNone:
      return null;
    case Ae.OptionalSome:
      return Or(e.value);
    case Ae.ResponseErr:
      return Or(e.value);
    case Ae.ResponseOk:
      return Or(e.value);
    case Ae.PrincipalStandard:
    case Ae.PrincipalContract:
      return wI(e);
    case Ae.List:
      return e.list.map((r) => Or(r));
    case Ae.Tuple:
      const n = {};
      return Object.keys(e.data).forEach((r) => {
        n[r] = Or(e.data[r]);
      }), n;
    case Ae.StringASCII:
      return e.data;
    case Ae.StringUTF8:
      return e.data;
  }
}
function Or(e) {
  switch (e.type) {
    case Ae.ResponseErr:
      return { type: ri(e), value: tf(e, !0), success: !1 };
    case Ae.ResponseOk:
      return { type: ri(e), value: tf(e, !0), success: !0 };
    default:
      return { type: ri(e), value: tf(e, !0) };
  }
}
function ri(e) {
  switch (e.type) {
    case Ae.BoolTrue:
    case Ae.BoolFalse:
      return "bool";
    case Ae.Int:
      return "int";
    case Ae.UInt:
      return "uint";
    case Ae.Buffer:
      return `(buff ${e.buffer.length})`;
    case Ae.OptionalNone:
      return "(optional none)";
    case Ae.OptionalSome:
      return `(optional ${ri(e.value)})`;
    case Ae.ResponseErr:
      return `(response UnknownType ${ri(e.value)})`;
    case Ae.ResponseOk:
      return `(response ${ri(e.value)} UnknownType)`;
    case Ae.PrincipalStandard:
    case Ae.PrincipalContract:
      return "principal";
    case Ae.List:
      return `(list ${e.list.length} ${e.list.length ? ri(e.list[0]) : "UnknownType"})`;
    case Ae.Tuple:
      return `(tuple ${Object.keys(e.data).map((t) => `(${t} ${ri(e.data[t])})`).join(" ")})`;
    case Ae.StringASCII:
      return `(string-ascii ${kS(e.data).length})`;
    case Ae.StringUTF8:
      return `(string-utf8 ${hc(e.data).length})`;
  }
}
const PS = () => ({ type: Ae.BoolTrue }), HS = () => ({ type: Ae.BoolFalse }), xI = (e) => e ? PS() : HS(), Gy = BigInt("0xffffffffffffffffffffffffffffffff"), kI = BigInt(0), qy = BigInt("0x7fffffffffffffffffffffffffffffff"), Ky = BigInt("-170141183460469231731687303715884105728"), vI = (e) => {
  const t = br(e, !0);
  if (t > qy)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${qy}`);
  if (t < Ky)
    throw new RangeError(`Cannot construct clarity integer form value less than ${Ky}`);
  return { type: Ae.Int, value: t };
}, Rn = (e) => {
  const t = br(e, !1);
  if (t < kI)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (t > Gy)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${Gy}`);
  return { type: Ae.UInt, value: t };
}, Wp = (e) => {
  if (e.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: Ae.Buffer, buffer: e };
};
function OS() {
  return { type: Ae.OptionalNone };
}
function US(e) {
  return { type: Ae.OptionalSome, value: e };
}
function AI(e) {
  return { type: Ae.ResponseErr, value: e };
}
function EI(e) {
  return { type: Ae.ResponseOk, value: e };
}
function DS(e) {
  return { type: Ae.List, list: e };
}
function Sr(e) {
  for (const t in e)
    if (!hC(t))
      throw new Error(`"${t}" is not a valid Clarity name`);
  return { type: Ae.Tuple, data: e };
}
const Rt = (e) => ({ type: Ae.StringASCII, data: e }), $I = (e) => ({ type: Ae.StringUTF8, data: e });
class FS extends $S {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, Ui.hash(t);
    const r = Xp(n);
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
    return Ui.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    Ui.exists(this), Ui.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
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
const jS = (e, t, n) => new FS(e, t).update(n).digest();
jS.create = (e, t) => new FS(e, t);
Dn.hmacSha256Sync = (e, ...t) => {
  const n = jS.create(yd, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function II(e, t = Xo.Mainnet) {
  e = typeof e == "string" ? e : Ft(e);
  const n = gI(Wt.SerializeP2PKH, t), r = Ua(n, ZS(mn(e)));
  return ii(r);
}
function rc(e) {
  return {
    type: et.PublicKey,
    data: mn(e)
  };
}
function RS(e, t, n = An.Compressed) {
  const r = l6(t.data), s = new Jr(Oy(r.r), Oy(r.s)), o = Dt.fromSignature(e, s, r.recoveryId), i = n === An.Compressed;
  return o.toHex(i);
}
function CI(e, t, n = An.Compressed) {
  return RS(e, { ...t, data: u6(t.data) }, n);
}
function LI(e) {
  return { type: et.PublicKey, data: e };
}
function pc(e) {
  return !Ft(e.data).startsWith("04");
}
function Pu(e) {
  return e.data.slice();
}
function TI(e) {
  const t = _I(e), n = nl(t.data.slice(0, 32), t.compressed);
  return rc(Ft(n));
}
function NI(e) {
  const t = typeof e == "string" ? e : Ft(e), n = Dt.fromHex(t).toHex(!0);
  return rc(n);
}
function BI(e) {
  const t = typeof e == "string" ? e : Ft(e), n = Dt.fromHex(t).toHex(!1);
  return rc(n);
}
function Lh(e) {
  const t = e.readUInt8(), n = t === 4 ? x6 : S6;
  return LI(Vn([t, e.readBytes(n)]));
}
function _I(e) {
  const t = d6(e), n = t.length == vS;
  return { data: t, compressed: n };
}
function MI(e, t) {
  const [n, r] = Wu(t, e.data.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  const o = il(r, 1) + Jr.fromHex(n).toCompactHex();
  return Yp(o);
}
function PI(e) {
  return TI(e.data);
}
function HI(e, t, n) {
  return typeof e == "string" && (e = BS(e)), typeof n == "string" && (n = Jy(n)), {
    type: et.Payload,
    payloadType: Ut.TokenTransfer,
    recipient: e,
    amount: br(t, !1),
    memo: n ?? Jy("")
  };
}
function OI(e, t, n, r) {
  return typeof e == "string" && (e = cl(e)), typeof t == "string" && (t = wi(t)), typeof n == "string" && (n = wi(n)), {
    type: et.Payload,
    payloadType: Ut.ContractCall,
    contractAddress: e,
    contractName: t,
    functionName: n,
    functionArgs: r
  };
}
function Yy(e, t, n) {
  return typeof e == "string" && (e = wi(e)), typeof t == "string" && (t = GI(t)), typeof n == "number" ? {
    type: et.Payload,
    payloadType: Ut.VersionedSmartContract,
    clarityVersion: n,
    contractName: e,
    codeBody: t
  } : {
    type: et.Payload,
    payloadType: Ut.SmartContract,
    contractName: e,
    codeBody: t
  };
}
function UI() {
  return { type: et.Payload, payloadType: Ut.PoisonMicroblock };
}
function Wy(e, t) {
  if (e.byteLength != zi)
    throw Error(`Coinbase buffer size must be ${zi} bytes`);
  return t != null ? {
    type: et.Payload,
    payloadType: Ut.CoinbaseToAltRecipient,
    coinbaseBytes: e,
    recipient: t
  } : {
    type: et.Payload,
    payloadType: Ut.Coinbase,
    coinbaseBytes: e
  };
}
function DI(e, t, n) {
  if (e.byteLength != zi)
    throw Error(`Coinbase buffer size must be ${zi} bytes`);
  if (n.byteLength != Ah)
    throw Error(`VRF proof buffer size must be ${Ah} bytes`);
  return {
    type: et.Payload,
    payloadType: Ut.NakamotoCoinbase,
    coinbaseBytes: e,
    recipient: t.type === Ae.OptionalSome ? t.value : void 0,
    vrfProof: n
  };
}
var Th;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended";
})(Th || (Th = {}));
function FI(e, t, n, r, s, o, i) {
  return {
    type: et.Payload,
    payloadType: Ut.TenureChange,
    tenureHash: e,
    previousTenureHash: t,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function zS(e) {
  const t = [];
  switch (t.push(e.payloadType), e.payloadType) {
    case Ut.TokenTransfer:
      t.push(In(e.recipient)), t.push(yi(e.amount, !1, 8)), t.push(is(e.memo));
      break;
    case Ut.ContractCall:
      t.push(is(e.contractAddress)), t.push(is(e.contractName)), t.push(is(e.functionName));
      const n = new Uint8Array(4);
      ta(n, e.functionArgs.length, 0), t.push(n), e.functionArgs.forEach((r) => {
        t.push(In(r));
      });
      break;
    case Ut.SmartContract:
      t.push(is(e.contractName)), t.push(is(e.codeBody));
      break;
    case Ut.VersionedSmartContract:
      t.push(e.clarityVersion), t.push(is(e.contractName)), t.push(is(e.codeBody));
      break;
    case Ut.PoisonMicroblock:
      break;
    case Ut.Coinbase:
      t.push(e.coinbaseBytes);
      break;
    case Ut.CoinbaseToAltRecipient:
      t.push(e.coinbaseBytes), t.push(In(e.recipient));
      break;
    case Ut.NakamotoCoinbase:
      t.push(e.coinbaseBytes), t.push(In(e.recipient ? US(e.recipient) : OS())), t.push(e.vrfProof);
      break;
    case Ut.TenureChange:
      t.push(mn(e.tenureHash)), t.push(mn(e.previousTenureHash)), t.push(mn(e.burnViewHash)), t.push(mn(e.previousTenureEnd)), t.push(ta(new Uint8Array(4), e.previousTenureBlocks)), t.push(g6(new Uint8Array(1), e.cause)), t.push(mn(e.publicKeyHash));
      break;
  }
  return Vn(t);
}
function jI(e) {
  switch (e.readUInt8Enum(Ut, (n) => {
    throw new Error(`Cannot recognize PayloadType: ${n}`);
  })) {
    case Ut.TokenTransfer:
      const n = lo(e), r = br(e.readBytes(8), !1), s = XS(e);
      return HI(n, r, s);
    case Ut.ContractCall:
      const o = oc(e), i = co(e), a = co(e), u = [], d = e.readUInt32BE();
      for (let A = 0; A < d; A++) {
        const E = lo(e);
        u.push(E);
      }
      return OI(o, i, a, u);
    case Ut.SmartContract:
      const f = co(e), l = co(e, 4, 1e5);
      return Yy(f, l);
    case Ut.VersionedSmartContract: {
      const A = e.readUInt8Enum(Eh, (Y) => {
        throw new Error(`Cannot recognize ClarityVersion: ${Y}`);
      }), E = co(e), M = co(e, 4, 1e5);
      return Yy(E, M, A);
    }
    case Ut.PoisonMicroblock:
      return UI();
    case Ut.Coinbase: {
      const A = e.readBytes(zi);
      return Wy(A);
    }
    case Ut.CoinbaseToAltRecipient: {
      const A = e.readBytes(zi), E = lo(e);
      return Wy(A, E);
    }
    case Ut.NakamotoCoinbase: {
      const A = e.readBytes(zi), E = lo(e), M = e.readBytes(Ah);
      return DI(A, E, M);
    }
    case Ut.TenureChange:
      const g = Ft(e.readBytes(20)), b = Ft(e.readBytes(20)), k = Ft(e.readBytes(20)), y = Ft(e.readBytes(32)), L = e.readUInt32BE(), U = e.readUInt8Enum(Th, (A) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${A}`);
      }), j = Ft(e.readBytes(20));
      return FI(g, b, k, y, L, U, j);
  }
}
class wd extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}
class _i extends wd {
  constructor(t) {
    super(t);
  }
}
class Wr extends wd {
  constructor(t) {
    super(t);
  }
}
class Hu extends wd {
  constructor(t) {
    super(t);
  }
}
class Di extends wd {
  constructor(t) {
    super(t);
  }
}
var Ao;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(Ao || (Ao = {}));
function Nh(e) {
  return Yp(Ft(e.readBytes(gd)));
}
function Da(e, t) {
  return {
    pubKeyEncoding: e,
    type: et.TransactionAuthField,
    contents: t
  };
}
function RI(e) {
  const t = e.readUInt8Enum(Ao, (n) => {
    throw new Wr(`Could not read ${n} as AuthFieldType`);
  });
  switch (t) {
    case Ao.PublicKeyCompressed:
      return Da(An.Compressed, Lh(e));
    case Ao.PublicKeyUncompressed:
      return Da(An.Uncompressed, BI(Lh(e).data));
    case Ao.SignatureCompressed:
      return Da(An.Compressed, Nh(e));
    case Ao.SignatureUncompressed:
      return Da(An.Uncompressed, Nh(e));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(t)}`);
  }
}
function Jp(e) {
  return mn(e.data);
}
function zI(e) {
  const t = [];
  switch (e.contents.type) {
    case et.PublicKey:
      t.push(e.pubKeyEncoding === An.Compressed ? Ao.PublicKeyCompressed : Ao.PublicKeyUncompressed), t.push(Pu(NI(e.contents.data)));
      break;
    case et.MessageSignature:
      t.push(e.pubKeyEncoding === An.Compressed ? Ao.SignatureCompressed : Ao.SignatureUncompressed), t.push(Jp(e.contents));
      break;
  }
  return Vn(t);
}
function is(e) {
  switch (e.type) {
    case et.Address:
      return ll(e);
    case et.Principal:
      return VS(e);
    case et.LengthPrefixedString:
      return sc(e);
    case et.MemoString:
      return qI(e);
    case et.AssetInfo:
      return GS(e);
    case et.PostCondition:
      return KS(e);
    case et.PublicKey:
      return Pu(e);
    case et.LengthPrefixedList:
      return e0(e);
    case et.Payload:
      return zS(e);
    case et.TransactionAuthField:
      return zI(e);
    case et.MessageSignature:
      return Jp(e);
  }
}
function VI() {
  return {
    type: et.Address,
    version: si.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function Zp(e, t, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((t === Wt.SerializeP2PKH || t === Wt.SerializeP2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((t === Wt.SerializeP2WPKH || t === Wt.SerializeP2WSH || t === Wt.SerializeP2WSHNonSequential) && !r.every(pc))
    throw Error("Public keys must be compressed for segwit");
  switch (t) {
    case Wt.SerializeP2PKH:
      return Ua(e, ZS(r[0].data));
    case Wt.SerializeP2WPKH:
      return Ua(e, uC(r[0].data));
    case Wt.SerializeP2SH:
    case Wt.SerializeP2SHNonSequential:
      return Ua(e, dC(n, r.map(Pu)));
    case Wt.SerializeP2WSH:
    case Wt.SerializeP2WSHNonSequential:
      return Ua(e, fC(n, r.map(Pu)));
  }
}
function ll(e) {
  const t = [];
  return t.push(mn(il(e.version, 1))), t.push(mn(e.hash160)), Vn(t);
}
function oc(e) {
  const t = pd(Ft(e.readBytes(1))), n = Ft(e.readBytes(20));
  return { type: et.Address, version: t, hash160: n };
}
function VS(e) {
  const t = [];
  return t.push(e.prefix), t.push(ll(e.address)), e.prefix === na.Contract && t.push(sc(e.contractName)), Vn(t);
}
function XI(e) {
  const t = e.readUInt8Enum(na, (s) => {
    throw new Wr(`Unexpected Principal payload type: ${s}`);
  }), n = oc(e);
  if (t === na.Standard)
    return { type: et.Principal, prefix: t, address: n };
  const r = co(e);
  return {
    type: et.Principal,
    prefix: t,
    address: n,
    contractName: r
  };
}
function sc(e) {
  const t = [], n = hc(e.content), r = n.byteLength;
  return t.push(mn(il(r, e.lengthPrefixBytes))), t.push(n), Vn(t);
}
function co(e, t, n) {
  t = t || 1;
  const r = pd(Ft(e.readBytes(t))), s = Vp(e.readBytes(r));
  return wi(s, t, n ?? 128);
}
function GI(e) {
  return wi(e, 4, 1e5);
}
function Jy(e) {
  if (e && JS(e, Mu))
    throw new Error(`Memo exceeds maximum length of ${Mu} bytes`);
  return { type: et.MemoString, content: e };
}
function qI(e) {
  const t = [], n = hc(e.content), r = lC(Ft(n), Mu * 2);
  return t.push(mn(r)), Vn(t);
}
function XS(e) {
  let t = Vp(e.readBytes(Mu));
  return t = t.replace(/\u0000*$/, ""), { type: et.MemoString, content: t };
}
function GS(e) {
  const t = [];
  return t.push(ll(e.address)), t.push(sc(e.contractName)), t.push(sc(e.assetName)), Vn(t);
}
function Bh(e) {
  return {
    type: et.AssetInfo,
    address: oc(e),
    contractName: co(e),
    assetName: co(e)
  };
}
function Qp(e, t) {
  return {
    type: et.LengthPrefixedList,
    lengthPrefixBytes: t || 4,
    values: e
  };
}
function e0(e) {
  const t = e.values, n = [];
  n.push(mn(il(t.length, e.lengthPrefixBytes)));
  for (const r of t)
    n.push(is(r));
  return Vn(n);
}
function qS(e, t, n) {
  const r = pd(Ft(e.readBytes(4))), s = [];
  for (let o = 0; o < r; o++)
    switch (t) {
      case et.Address:
        s.push(oc(e));
        break;
      case et.LengthPrefixedString:
        s.push(co(e));
        break;
      case et.MemoString:
        s.push(XS(e));
        break;
      case et.AssetInfo:
        s.push(Bh(e));
        break;
      case et.PostCondition:
        s.push(KI(e));
        break;
      case et.PublicKey:
        s.push(Lh(e));
        break;
      case et.TransactionAuthField:
        s.push(RI(e));
        break;
    }
  return Qp(s, n);
}
function KS(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(VS(e.principal)), (e.conditionType === Ar.Fungible || e.conditionType === Ar.NonFungible) && t.push(GS(e.assetInfo)), e.conditionType === Ar.NonFungible && t.push(In(e.assetName)), t.push(e.conditionCode), e.conditionType === Ar.STX || e.conditionType === Ar.Fungible) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new _i("The post-condition amount may not be larger than 8 bytes");
    t.push(yi(e.amount, !1, 8));
  }
  return Vn(t);
}
function KI(e) {
  const t = e.readUInt8Enum(Ar, (i) => {
    throw new Wr(`Could not read ${i} as PostConditionType`);
  }), n = XI(e);
  let r, s, o;
  switch (t) {
    case Ar.STX:
      return r = e.readUInt8Enum(nc, (a) => {
        throw new Wr(`Could not read ${a} as FungibleConditionCode`);
      }), o = BigInt(`0x${Ft(e.readBytes(8))}`), {
        type: et.PostCondition,
        conditionType: Ar.STX,
        principal: n,
        conditionCode: r,
        amount: o
      };
    case Ar.Fungible:
      return s = Bh(e), r = e.readUInt8Enum(nc, (a) => {
        throw new Wr(`Could not read ${a} as FungibleConditionCode`);
      }), o = BigInt(`0x${Ft(e.readBytes(8))}`), {
        type: et.PostCondition,
        conditionType: Ar.Fungible,
        principal: n,
        conditionCode: r,
        amount: o,
        assetInfo: s
      };
    case Ar.NonFungible:
      s = Bh(e);
      const i = lo(e);
      return r = e.readUInt8Enum($h, (a) => {
        throw new Wr(`Could not read ${a} as FungibleConditionCode`);
      }), {
        type: et.PostCondition,
        conditionType: Ar.NonFungible,
        principal: n,
        conditionCode: r,
        assetInfo: s,
        assetName: i
      };
  }
}
function Wo(e, t) {
  return Vn([e, t]);
}
function YI(e) {
  return new Uint8Array([e.type]);
}
function WI(e) {
  return e.type === Ae.OptionalNone ? new Uint8Array([e.type]) : Wo(e.type, In(e.value));
}
function JI(e) {
  const t = new Uint8Array(4);
  return ta(t, e.buffer.length, 0), Wo(e.type, al(t, e.buffer));
}
function ZI(e) {
  const t = zp(r6(e.value, BigInt(b6)), AS);
  return Wo(e.type, t);
}
function QI(e) {
  const t = zp(e.value, AS);
  return Wo(e.type, t);
}
function eC(e) {
  return Wo(e.type, ll(e.address));
}
function tC(e) {
  return Wo(e.type, al(ll(e.address), sc(e.contractName)));
}
function nC(e) {
  return Wo(e.type, In(e.value));
}
function rC(e) {
  const t = [], n = new Uint8Array(4);
  ta(n, e.list.length, 0), t.push(n);
  for (const r of e.list) {
    const s = In(r);
    t.push(s);
  }
  return Wo(e.type, Vn(t));
}
function oC(e) {
  const t = [], n = new Uint8Array(4);
  ta(n, Object.keys(e.data).length, 0), t.push(n);
  const r = Object.keys(e.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = wi(s);
    t.push(sc(o));
    const i = In(e.data[s]);
    t.push(i);
  }
  return Wo(e.type, Vn(t));
}
function YS(e, t) {
  const n = [], r = t == "ascii" ? kS(e.data) : hc(e.data), s = new Uint8Array(4);
  return ta(s, r.length, 0), n.push(s), n.push(r), Wo(e.type, Vn(n));
}
function sC(e) {
  return YS(e, "ascii");
}
function iC(e) {
  return YS(e, "utf8");
}
function In(e) {
  switch (e.type) {
    case Ae.BoolTrue:
    case Ae.BoolFalse:
      return YI(e);
    case Ae.OptionalNone:
    case Ae.OptionalSome:
      return WI(e);
    case Ae.Buffer:
      return JI(e);
    case Ae.UInt:
      return QI(e);
    case Ae.Int:
      return ZI(e);
    case Ae.PrincipalStandard:
      return eC(e);
    case Ae.PrincipalContract:
      return tC(e);
    case Ae.ResponseOk:
    case Ae.ResponseErr:
      return nC(e);
    case Ae.List:
      return rC(e);
    case Ae.Tuple:
      return oC(e);
    case Ae.StringASCII:
      return sC(e);
    case Ae.StringUTF8:
      return iC(e);
    default:
      throw new _i("Unable to serialize. Invalid Clarity Value.");
  }
}
function aC(e) {
  const t = Object.values(e).filter((r) => typeof r == "number"), n = new Set(t);
  return (r) => n.has(r);
}
const Zy = /* @__PURE__ */ new Map();
function WS(e, t) {
  const n = Zy.get(e);
  if (n !== void 0)
    return n(t);
  const r = aC(e);
  return Zy.set(e, r), WS(e, t);
}
class Hc {
  constructor(t) {
    this.consumed = 0, this.source = t;
  }
  readBytes(t) {
    const n = this.source.subarray(this.consumed, this.consumed + t);
    return this.consumed += t, n;
  }
  readUInt32BE() {
    return y6(this.readBytes(4), 0);
  }
  readUInt8() {
    return p6(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return f6(this.readBytes(2), 0);
  }
  readBigUIntLE(t) {
    const n = this.readBytes(t).slice().reverse(), r = Ft(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(t) {
    const n = this.readBytes(t), r = Ft(n);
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
    if (WS(t, r))
      return r;
    throw n(r);
  }
}
function lo(e) {
  let t;
  if (typeof e == "string") {
    const r = e.slice(0, 2).toLowerCase() === "0x";
    t = new Hc(mn(r ? e.slice(2) : e));
  } else e instanceof Uint8Array ? t = new Hc(e) : t = e;
  switch (t.readUInt8Enum(Ae, (r) => {
    throw new Wr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case Ae.Int:
      return vI(t.readBytes(16));
    case Ae.UInt:
      return Rn(t.readBytes(16));
    case Ae.Buffer:
      const r = t.readUInt32BE();
      return Wp(t.readBytes(r));
    case Ae.BoolTrue:
      return PS();
    case Ae.BoolFalse:
      return HS();
    case Ae.PrincipalStandard:
      const s = oc(t);
      return bI(s);
    case Ae.PrincipalContract:
      const o = oc(t), i = co(t);
      return MS(o, i);
    case Ae.ResponseOk:
      return EI(lo(t));
    case Ae.ResponseErr:
      return AI(lo(t));
    case Ae.OptionalNone:
      return OS();
    case Ae.OptionalSome:
      return US(lo(t));
    case Ae.List:
      const a = t.readUInt32BE(), u = [];
      for (let y = 0; y < a; y++)
        u.push(lo(t));
      return DS(u);
    case Ae.Tuple:
      const d = t.readUInt32BE(), f = {};
      for (let y = 0; y < d; y++) {
        const L = co(t).content;
        if (L === void 0)
          throw new Wr('"content" is undefined');
        f[L] = lo(t);
      }
      return Sr(f);
    case Ae.StringASCII:
      const l = t.readUInt32BE(), g = a6(t.readBytes(l));
      return Rt(g);
    case Ae.StringUTF8:
      const b = t.readUInt32BE(), k = Vp(t.readBytes(b));
      return $I(k);
    default:
      throw new Wr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
const cC = (e) => e.length % 2 == 0 ? e : `0${e}`, lC = (e, t) => e.padEnd(t, "0"), JS = (e, t) => e ? hc(e).length > t : !1;
function _h(e) {
  return h1(e);
}
const Yc = (e) => O6(yd(e)), t0 = (e) => Ft(pI(e)), ZS = (e) => Ft(Yc(e)), uC = (e) => {
  const t = Yc(e), n = al(new Uint8Array([0]), new Uint8Array([t.length]), t), r = Yc(n);
  return Ft(r);
}, dC = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + t.length), n.push(174);
  const r = Vn(n), s = Yc(r);
  return Ft(s);
}, fC = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((u) => {
    n.push(u.length), n.push(u);
  }), n.push(80 + t.length), n.push(174);
  const r = Vn(n), s = yd(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = Vn(o), a = Yc(i);
  return Ft(a);
};
function hC(e) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(e) && e.length < 128;
}
function QS(e) {
  const t = In(e);
  return `0x${Ft(t)}`;
}
function pC(e) {
  return lo(e);
}
const di = (e) => {
  try {
    return ca.c32addressDecode(e), !0;
  } catch {
    return !1;
  }
};
function n0() {
  return {
    type: et.MessageSignature,
    data: Ft(new Uint8Array(gd))
  };
}
function e2(e, t, n, r) {
  const s = Zp(0, e, 1, [rc(t)]).hash160, o = pc(rc(t)) ? An.Compressed : An.Uncompressed;
  return {
    hashMode: e,
    signer: s,
    nonce: br(n, !1),
    fee: br(r, !1),
    keyEncoding: o,
    signature: n0()
  };
}
function Wc(e) {
  return "signature" in e;
}
function Qy(e) {
  return e === Wt.SerializeP2SH || e === Wt.SerializeP2WSH;
}
function gC(e) {
  return e === Wt.SerializeP2SHNonSequential || e === Wt.SerializeP2WSHNonSequential;
}
function em(e) {
  const t = _h(e);
  return t.nonce = 0, t.fee = 0, Wc(t) ? t.signature = n0() : t.fields = [], {
    ...t,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function yC(e) {
  const t = [
    e.hashMode,
    mn(e.signer),
    yi(e.nonce, !1, 8),
    yi(e.fee, !1, 8),
    e.keyEncoding,
    Jp(e.signature)
  ];
  return Vn(t);
}
function mC(e) {
  const t = [
    e.hashMode,
    mn(e.signer),
    yi(e.nonce, !1, 8),
    yi(e.fee, !1, 8)
  ], n = Qp(e.fields);
  t.push(e0(n));
  const r = new Uint8Array(2);
  return h6(r, e.signaturesRequired, 0), t.push(r), Vn(t);
}
function wC(e, t) {
  const n = Ft(t.readBytes(20)), r = BigInt(`0x${Ft(t.readBytes(8))}`), s = BigInt(`0x${Ft(t.readBytes(8))}`), o = t.readUInt8Enum(An, (a) => {
    throw new Wr(`Could not parse ${a} as PubKeyEncoding`);
  });
  if (e === Wt.SerializeP2WPKH && o != An.Compressed)
    throw new Wr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = Nh(t);
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function bC(e, t) {
  const n = Ft(t.readBytes(20)), r = BigInt("0x" + Ft(t.readBytes(8))), s = BigInt("0x" + Ft(t.readBytes(8))), o = qS(t, et.TransactionAuthField).values;
  let i = !1, a = 0;
  for (const d of o)
    switch (d.contents.type) {
      case et.PublicKey:
        pc(d.contents) || (i = !0);
        break;
      case et.MessageSignature:
        if (d.pubKeyEncoding === An.Uncompressed && (i = !0), a += 1, a === 65536)
          throw new Di("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const u = t.readUInt16BE();
  if (i && (e === Wt.SerializeP2WSH || e === Wt.SerializeP2WSHNonSequential))
    throw new Di("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: u
  };
}
function nf(e) {
  return Wc(e) ? yC(e) : mC(e);
}
function rf(e) {
  const t = e.readUInt8Enum(Wt, (n) => {
    throw new Wr(`Could not parse ${n} as AddressHashMode`);
  });
  return t === Wt.SerializeP2PKH || t === Wt.SerializeP2WPKH ? wC(t, e) : bC(t, e);
}
function t2(e, t, n, r) {
  const o = e + Ft(new Uint8Array([t])) + Ft(yi(n, !1, 8)) + Ft(yi(r, !1, 8));
  if (mn(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return t0(mn(o));
}
function n2(e, t, n) {
  const r = 33 + gd, s = pc(t) ? An.Compressed : An.Uncompressed, o = e + cC(s.toString(16)) + n.data, i = mn(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return t0(i);
}
function SC(e, t, n, r, s) {
  const o = t2(e, t, n, r), i = MI(s, o), a = PI(s), u = n2(o, a, i);
  return {
    nextSig: i,
    nextSigHash: u
  };
}
function r2(e, t, n, r, s, o) {
  const i = t2(e, t, n, r), a = rc(RS(i, o, s)), u = n2(i, a, o);
  return {
    pubKey: a,
    nextSigHash: u
  };
}
function xC() {
  const e = e2(Wt.SerializeP2PKH, "", 0, 0);
  return e.signer = VI().hash160, e.keyEncoding = An.Compressed, e.signature = n0(), e;
}
function tm(e, t, n) {
  return Wc(e) ? kC(e, t, n) : vC(e, t, n);
}
function kC(e, t, n) {
  const { pubKey: r, nextSigHash: s } = r2(t, n, e.fee, e.nonce, e.keyEncoding, e.signature), o = Zp(0, e.hashMode, 1, [r]).hash160;
  if (o !== e.signer)
    throw new Di(`Signer hash does not equal hash of public key(s): ${o} != ${e.signer}`);
  return s;
}
function vC(e, t, n) {
  const r = [];
  let s = t, o = !1, i = 0;
  for (const u of e.fields)
    switch (u.contents.type) {
      case et.PublicKey:
        pc(u.contents) || (o = !0), r.push(u.contents);
        break;
      case et.MessageSignature:
        u.pubKeyEncoding === An.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: f } = r2(s, n, e.fee, e.nonce, u.pubKeyEncoding, u.contents);
        if (Qy(e.hashMode) && (s = f), r.push(d), i += 1, i === 65536)
          throw new Di("Too many signatures");
        break;
    }
  if (Qy(e.hashMode) && i !== e.signaturesRequired || gC(e.hashMode) && i < e.signaturesRequired)
    throw new Di("Incorrect number of signatures");
  if (o && (e.hashMode === Wt.SerializeP2WSH || e.hashMode === Wt.SerializeP2WSHNonSequential))
    throw new Di("Uncompressed keys are not allowed in this hash mode");
  const a = Zp(0, e.hashMode, e.signaturesRequired, r).hash160;
  if (a !== e.signer)
    throw new Di(`Signer hash does not equal hash of public key(s): ${a} != ${e.signer}`);
  return s;
}
function o2(e) {
  return {
    authType: Un.Standard,
    spendingCondition: e
  };
}
function s2(e, t) {
  return {
    authType: Un.Sponsored,
    spendingCondition: e,
    sponsorSpendingCondition: t || e2(Wt.SerializeP2PKH, "0".repeat(66), 0, 0)
  };
}
function nm(e) {
  if (e.spendingCondition)
    switch (e.authType) {
      case Un.Standard:
        return o2(em(e.spendingCondition));
      case Un.Sponsored:
        return s2(em(e.spendingCondition), xC());
      default:
        throw new Hu("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function AC(e, t) {
  switch (e.authType) {
    case Un.Standard:
      return tm(e.spendingCondition, t, Un.Standard);
    case Un.Sponsored:
      return tm(e.spendingCondition, t, Un.Standard);
    default:
      throw new Hu("Invalid origin auth type");
  }
}
function EC(e, t) {
  switch (e.authType) {
    case Un.Standard:
      const n = {
        ...e.spendingCondition,
        fee: br(t, !1)
      };
      return { ...e, spendingCondition: n };
    case Un.Sponsored:
      const r = {
        ...e.sponsorSpendingCondition,
        fee: br(t, !1)
      };
      return { ...e, sponsorSpendingCondition: r };
  }
}
function $C(e, t) {
  const n = {
    ...e.spendingCondition,
    nonce: br(t, !1)
  };
  return {
    ...e,
    spendingCondition: n
  };
}
function IC(e, t) {
  const n = {
    ...e.sponsorSpendingCondition,
    nonce: br(t, !1)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function CC(e, t) {
  const n = {
    ...t,
    nonce: br(t.nonce, !1),
    fee: br(t.fee, !1)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function LC(e) {
  const t = [];
  switch (t.push(e.authType), e.authType) {
    case Un.Standard:
      t.push(nf(e.spendingCondition));
      break;
    case Un.Sponsored:
      t.push(nf(e.spendingCondition)), t.push(nf(e.sponsorSpendingCondition));
      break;
  }
  return Vn(t);
}
function TC(e) {
  const t = e.readUInt8Enum(Un, (r) => {
    throw new Wr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (t) {
    case Un.Standard:
      return n = rf(e), o2(n);
    case Un.Sponsored:
      n = rf(e);
      const r = rf(e);
      return s2(n, r);
  }
}
function NC(e, t, n) {
  return typeof e == "string" && (e = yI(e)), {
    type: et.PostCondition,
    conditionType: Ar.STX,
    principal: e,
    conditionCode: t,
    amount: br(n, !1)
  };
}
class BC {
  constructor(t, n, r, s, o, i, a) {
    if (this.version = t, this.auth = n, "amount" in r ? this.payload = {
      ...r,
      amount: br(r.amount, !1)
    } : this.payload = r, this.chainId = a ?? m6, this.postConditionMode = o ?? mi.Deny, this.postConditions = s ?? Qp([]), i)
      this.anchorMode = k6(i);
    else
      switch (r.payloadType) {
        case Ut.Coinbase:
        case Ut.CoinbaseToAltRecipient:
        case Ut.NakamotoCoinbase:
        case Ut.PoisonMicroblock:
        case Ut.TenureChange:
          this.anchorMode = Hr.OnChainOnly;
          break;
        case Ut.ContractCall:
        case Ut.SmartContract:
        case Ut.VersionedSmartContract:
        case Ut.TokenTransfer:
          this.anchorMode = Hr.Any;
          break;
      }
  }
  signBegin() {
    const t = _h(this);
    return t.auth = nm(t.auth), t.txid();
  }
  verifyBegin() {
    const t = _h(this);
    return t.auth = nm(t.auth), t.txid();
  }
  verifyOrigin() {
    return AC(this.auth, this.verifyBegin());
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
    if (n && !Wc(n)) {
      const r = pc(t);
      n.fields.push(Da(r ? An.Compressed : An.Uncompressed, t));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(t, n, r, s) {
    const { nextSig: o, nextSigHash: i } = SC(n, r, t.fee, t.nonce, s);
    return Wc(t) ? t.signature = o : t.fields.push(Da(s.data.byteLength === vS ? An.Compressed : An.Uncompressed, o)), i;
  }
  txid() {
    const t = this.serialize();
    return t0(t);
  }
  setSponsor(t) {
    if (this.auth.authType != Un.Sponsored)
      throw new Hu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = CC(this.auth, t);
  }
  setFee(t) {
    this.auth = EC(this.auth, t);
  }
  setNonce(t) {
    this.auth = $C(this.auth, t);
  }
  setSponsorNonce(t) {
    if (this.auth.authType != Un.Sponsored)
      throw new Hu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = IC(this.auth, t);
  }
  serialize() {
    if (this.version === void 0)
      throw new _i('"version" is undefined');
    if (this.chainId === void 0)
      throw new _i('"chainId" is undefined');
    if (this.auth === void 0)
      throw new _i('"auth" is undefined');
    if (this.anchorMode === void 0)
      throw new _i('"anchorMode" is undefined');
    if (this.payload === void 0)
      throw new _i('"payload" is undefined');
    const t = [];
    t.push(this.version);
    const n = new Uint8Array(4);
    return ta(n, this.chainId, 0), t.push(n), t.push(LC(this.auth)), t.push(this.anchorMode), t.push(this.postConditionMode), t.push(e0(this.postConditions)), t.push(zS(this.payload)), Vn(t);
  }
}
function ti(e) {
  let t;
  typeof e == "string" ? e.slice(0, 2).toLowerCase() === "0x" ? t = new Hc(mn(e.slice(2))) : t = new Hc(mn(e)) : e instanceof Uint8Array ? t = new Hc(e) : t = e;
  const n = t.readUInt8Enum(Xo, (d) => {
    throw new Error(`Could not parse ${d} as TransactionVersion`);
  }), r = t.readUInt32BE(), s = TC(t), o = t.readUInt8Enum(Hr, (d) => {
    throw new Error(`Could not parse ${d} as AnchorMode`);
  }), i = t.readUInt8Enum(mi, (d) => {
    throw new Error(`Could not parse ${d} as PostConditionMode`);
  }), a = qS(t, et.PostCondition), u = jI(t);
  return new BC(n, s, u, a, i, o, r);
}
function _C(e, t, n) {
  return NC(NS(e), t, n);
}
const MC = xI, Oc = Rn, PC = Wp, HC = new Uint8Array([83, 73, 80, 48, 49, 56]);
function rm(e) {
  return yd(In(e));
}
function OC(e) {
  return !(e.type !== Ae.Tuple || !["name", "version", "chain-id"].every((t) => t in e.data) || !["name", "version"].every((t) => e.data[t].type === Ae.StringASCII) || e.data["chain-id"].type !== Ae.UInt);
}
function UC({ message: e, domain: t }) {
  const n = rm(e);
  if (!OC(t))
    throw new Error("domain parameter must be a valid domain of type TupleCV with keys 'name', 'version', 'chain-id' with respective types StringASCII, StringASCII, UInt");
  const r = rm(t);
  return al(HC, r, n);
}
const i2 = (e) => {
  let t = "";
  for (const n of e)
    t += n.toString(16).padStart(2, "0");
  return t;
}, DC = /* @__PURE__ */ new Set([4001, -31001]), FC = [
  "XverseProviders.BitcoinProvider",
  "xverseProviders.BitcoinProvider",
  "BitcoinProvider"
], jC = ["result", "data", "payload", "response", "params"], om = [
  "txRaw",
  "txHex",
  "rawTx",
  "rawTransaction",
  "transaction",
  "signedTransaction",
  "hex",
  "serializedTx"
], bd = (e) => typeof e == "string" && e.toLowerCase().includes("xverse"), fa = () => {
  if (!(typeof window > "u")) {
    try {
      const e = window.top;
      if (e && e !== window.self && e.location.origin === window.location.origin)
        return e;
    } catch {
    }
    return window;
  }
}, us = (e, t) => {
  if (!(!e || !t))
    return t.split(".").reduce((n, r) => n == null ? void 0 : n[r], e);
}, RC = (e, t) => e.id === t.id || !!(e.name && t.name && e.name.toLowerCase() === t.name.toLowerCase()), a2 = (e) => {
  if (!e)
    return [];
  const t = e, n = [
    ...t.btc_providers ?? [],
    ...t.webbtc_providers ?? [],
    ...t.webbtc_stx_providers ?? []
  ];
  return n.filter(
    (r, s) => !!(r != null && r.id) && n.findIndex((o) => RC(o, r)) === s
  );
}, c2 = (e) => e ? a2(fa()).some(
  (t) => {
    var n;
    return t.id === e && (bd(t.id) || ((n = t.name) == null ? void 0 : n.toLowerCase().includes("xverse")));
  }
) : !1, l2 = () => {
  if (typeof window > "u")
    return;
  const e = fa(), t = a2(e).filter(
    (n) => {
      var r;
      return bd(n.id) || ((r = n.name) == null ? void 0 : r.toLowerCase().includes("xverse"));
    }
  );
  for (const n of t) {
    const r = us(e, n.id);
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
  for (const n of FC) {
    const r = us(e, n) ?? (e === window ? void 0 : us(window, n));
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
}, zC = (e) => {
  if (typeof window > "u" || !e)
    return;
  const t = fa(), n = us(t, e) ?? (t === window ? void 0 : us(window, e)) ?? sd(e);
  if (n)
    return n;
  if (bd(e) || c2(e))
    return l2();
}, ai = (e, t) => {
  try {
    e == null || e(t);
  } catch {
  }
}, VC = ["blockstack-session", "blockstack"], XC = () => {
  if (!(typeof window > "u" || !window.localStorage))
    for (const e of VC) {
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
XC();
const Sd = (e) => e.startsWith("0x") || e.startsWith("0X") ? e.slice(2) : e, qr = (e) => {
  if (typeof e != "string")
    return null;
  const t = e.trim();
  return t.length > 0 ? t : null;
}, GC = (e) => {
  const t = qr(e);
  if (!t)
    return null;
  const n = Sd(t);
  return !/^[0-9a-f]+$/i.test(n) || n.length !== 64 ? null : t.startsWith("0x") || t.startsWith("0X") ? t : `0x${n}`;
}, qC = (e) => {
  const t = qr(e);
  if (!t)
    return null;
  const n = Sd(t);
  return n.length < 128 || n.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(n) ? null : n;
}, Ou = (e, t = "mainnet") => {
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
      return Ou(n.network, t);
    const r = typeof n.coreApiUrl == "string" && n.coreApiUrl || typeof n.url == "string" && n.url || "";
    if (r)
      return Ou(r, t);
  }
  return t;
}, $o = (e) => {
  if (typeof e > "u" || e === null)
    return;
  if (typeof e == "bigint")
    return e.toString(10);
  if (typeof e == "number")
    return Number.isFinite(e) ? String(e) : void 0;
  const t = String(e).trim();
  return t.length > 0 ? t : void 0;
}, KC = (e) => typeof e == "string" ? Sd(e) : i2(In(e)), YC = (e) => typeof e == "string" ? Sd(e) : i2(KS(e)), WC = (e) => e === mi.Allow ? "allow" : "deny", Jc = (e, t = 0) => {
  if (t > 8)
    return null;
  if (typeof e == "string") {
    const s = e.trim();
    return di(s) ? s : null;
  }
  if (!e)
    return null;
  if (Array.isArray(e)) {
    for (const s of e) {
      const o = Jc(s, t + 1);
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
    const o = Jc(n[s], t + 1);
    if (o)
      return o;
  }
  return typeof n.mainnet == "string" && di(n.mainnet) ? n.mainnet.trim() : typeof n.testnet == "string" && di(n.testnet) ? n.testnet.trim() : null;
}, Mh = (e) => {
  const t = e && typeof e == "object" && "code" in e ? e.code : void 0, r = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t === -32601 || r.includes("method not found") || r.includes("not supported") || r.includes("unsupported") || r.includes("not available") || r.includes("not implemented") || r.includes("request function is not implemented");
}, r0 = (e) => {
  if (e && typeof e == "object") {
    const r = "code" in e ? e.code : void 0;
    if (typeof r == "number" && DC.has(r))
      return !0;
  }
  const n = (e instanceof Error ? e.message : String(e ?? "")).trim().toLowerCase();
  return /\buser (?:cancelled|canceled|rejected|denied|closed)\b/.test(n) || /\b(?:cancelled|canceled|rejected|denied) by (?:the )?user\b/.test(n) || /\b(?:wallet )?request (?:cancelled|canceled|rejected|denied)\b/.test(n) || n === "cancelled" || n === "canceled";
}, ra = (e) => {
  if (e instanceof Error)
    return e;
  const t = e && typeof e == "object" ? e : {}, n = t.error && typeof t.error == "object" ? t.error : null, r = qr(n == null ? void 0 : n.message) ?? qr(t.message) ?? qr(t.error) ?? qr(e) ?? "Wallet provider request failed.", s = new Error(r);
  return s.code = (n == null ? void 0 : n.code) ?? t.code, s.data = (n == null ? void 0 : n.data) ?? t.data, s;
}, ic = (e) => {
  if (e && typeof e == "object") {
    const t = e;
    if (t.error)
      throw ra(t);
    if (t.status === "error")
      throw ra(t.result ?? t);
  }
  return e;
}, Ph = async (e, t, n) => {
  if (typeof e.request != "function")
    throw new Error(`Wallet provider does not support request("${t}").`);
  try {
    const r = await e.request(t, n);
    return ic(r);
  } catch (r) {
    throw ra(r);
  }
}, o0 = () => l2(), s0 = () => {
  if (typeof window > "u")
    return;
  const e = fa();
  for (const t of ["XverseProviders.StacksProvider", "xverseProviders.StacksProvider"]) {
    const n = us(e, t) ?? (e === window ? void 0 : us(window, t));
    if (n)
      return n;
  }
}, sm = () => {
  if (typeof window > "u")
    return;
  const e = s0();
  if (typeof (e == null ? void 0 : e.transactionRequest) == "function")
    return e;
  const t = fa();
  for (const n of ["StacksProvider", "BlockstackProvider"]) {
    const r = us(t, n) ?? (t === window ? void 0 : us(window, n));
    if (typeof (r == null ? void 0 : r.transactionRequest) == "function")
      return r;
  }
}, Ra = (e) => {
  var r, s;
  const t = fs();
  if (bd(t) || c2(t))
    return !0;
  if (typeof window > "u")
    return !1;
  const n = fa() ?? window;
  return e === ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) || e === ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) || e === o0();
}, of = (e) => {
  const t = qC(e);
  if (!t)
    return null;
  try {
    const n = ti(t).txid();
    return n.startsWith("0x") ? n : `0x${n}`;
  } catch {
    return null;
  }
}, Uu = (e, t = 0) => {
  if (t > 6 || typeof e > "u" || e === null)
    return null;
  const n = of(e), r = GC(e) ?? n;
  if (r)
    return {
      txId: r,
      txid: r,
      txRaw: n ? qr(e) ?? void 0 : void 0
    };
  if (Array.isArray(e)) {
    for (const a of e) {
      const u = Uu(a, t + 1);
      if (u)
        return u;
    }
    return null;
  }
  if (typeof e != "object")
    return null;
  const s = e;
  let o = null;
  for (const a of om)
    if (of(s[a])) {
      o = qr(s[a]);
      break;
    }
  const i = qr(s.txId) || qr(s.txid) || qr(s.transactionId);
  if (i)
    return {
      ...s,
      txId: i,
      txid: i,
      txRaw: o ?? qr(s.txRaw) ?? void 0
    };
  for (const a of om) {
    const u = of(s[a]);
    if (u)
      return {
        ...s,
        txId: u,
        txid: u,
        txRaw: qr(s[a]) ?? void 0
      };
  }
  for (const a of jC) {
    const u = s[a], d = Uu(u, t + 1);
    if (d)
      return {
        ...s,
        ...u && typeof u == "object" ? u : {},
        ...d,
        txId: d.txId,
        txid: d.txid ?? d.txId
      };
  }
  return null;
}, Uc = (e) => {
  const t = Uu(e);
  if (t)
    return t;
  throw new Error("Wallet response did not include a transaction id.");
}, JC = (e) => {
  const t = Uu(e);
  return t || (e && typeof e == "object" ? e : { result: e });
}, ZC = (e) => ({
  ...e,
  fee: $o(e.fee),
  nonce: $o(e.nonce),
  sponsored: e.sponsored === !0
}), QC = (e) => ({
  ...e,
  fee: $o(e.fee),
  nonce: $o(e.nonce),
  sponsored: e.sponsored === !0
}), u2 = (e) => {
  const t = e.postConditions && e.postConditions.length > 0 ? e.postConditions.map((n) => YC(n)) : void 0;
  return {
    contract: `${e.contractAddress}.${e.contractName}`,
    functionName: e.functionName,
    functionArgs: e.functionArgs.map((n) => KC(n)),
    network: Ou(e.network),
    address: e.stxAddress,
    fee: $o(e.fee),
    nonce: $o(e.nonce),
    sponsored: e.sponsored ?? !1,
    postConditionMode: WC(e.postConditionMode),
    postConditions: t
  };
}, eL = (e) => {
  const t = u2(e);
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
}, im = (e) => ({
  recipient: e.recipient,
  amount: $o(e.amount) ?? "0",
  memo: e.memo,
  network: Ou(e.network),
  address: e.stxAddress,
  fee: $o(e.fee),
  nonce: $o(e.nonce),
  sponsored: e.sponsored ?? !1
}), d2 = "WALLET_ADDRESS_MISMATCH";
let am = 9e4;
const tL = 45e3;
let Dc = null;
const Hh = (e) => {
  e && (Dc = { address: e, at: Date.now() });
}, nL = () => {
  Dc = null;
}, rL = () => Dc && Date.now() - Dc.at <= tL ? Dc.address : null, oL = (e) => {
  const t = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t.includes("network mismatch") || t.includes("mismatch") && t.includes("network");
}, sL = async (e) => {
  nL();
  try {
    await e.request("wallet_disconnect");
  } catch {
  }
  const t = ic(await e.request("wallet_connect")), n = Jc(t);
  return Hh(n), n;
}, f2 = async (e, t, n, r) => {
  try {
    return ic(await e.request(t, n));
  } catch (s) {
    const o = ra(s);
    if (!oL(o))
      throw o;
    console.info("[wallet:xverse-preflight]", {
      stage: "NETWORK_MISMATCH_RECOVERY",
      method: t,
      message: o.message
    });
    let i = null;
    try {
      i = await sL(e);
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
        { code: i ? d2 : void 0 }
      );
    console.info("[wallet:xverse-preflight]", { stage: "RECOVERY_RETRY", method: t, address: i });
    try {
      return ic(await e.request(t, n));
    } catch (a) {
      throw ra(a);
    }
  }
};
let cm = 3e4;
const iL = (e, t) => {
  let n;
  const r = new Promise((s, o) => {
    n = setTimeout(() => {
      o(
        Object.assign(
          new Error(`Xverse did not answer ${t} within ${cm / 1e3}s.`),
          { code: "XVERSE_ACCOUNT_READ_TIMEOUT" }
        )
      );
    }, cm);
  });
  return Promise.race([e, r]).finally(() => {
    n && clearTimeout(n);
  });
}, h2 = async (e, t, n) => {
  const r = (u, d) => {
    if (t && u !== t)
      throw Object.assign(
        new Error(
          `Xverse active account ${u} (via ${d}) does not match the connected address ${t}. Disconnect and reconnect the wallet, or switch back to the connected account.`
        ),
        { code: d2 }
      );
    return u;
  }, s = rL();
  if (s)
    return ai(n, "account-cached"), console.info("[wallet:xverse-preflight]", { stage: "CACHED_SESSION", address: s }), r(s, "cached-session");
  let o = null;
  ai(n, "account-read");
  try {
    const u = ic(
      await iL(e.request("wallet_getAccount"), "wallet_getAccount")
    );
    o = Jc(u), console.info("[wallet:xverse-preflight]", {
      stage: o ? "READ_OK" : "READ_EMPTY",
      method: "wallet_getAccount",
      address: o
    });
  } catch (u) {
    if (r0(u))
      throw ra(u);
    ai(n, "account-read-failed"), console.info("[wallet:xverse-preflight]", {
      stage: "READ_FAILED",
      method: "wallet_getAccount",
      message: u instanceof Error ? u.message : String(u)
    });
  }
  if (o)
    return Hh(o), r(o, "wallet_getAccount");
  let i;
  ai(n, "account-reconnect");
  try {
    i = ic(await e.request("wallet_connect"));
  } catch (u) {
    throw console.info("[wallet:xverse-preflight]", {
      stage: "WALLET_CONNECT_FAILED",
      message: u instanceof Error ? u.message : String(u)
    }), ra(u);
  }
  const a = Jc(i);
  if (console.info("[wallet:xverse-preflight]", { stage: "WALLET_CONNECT_OK", address: a }), !a)
    throw Object.assign(new Error("Xverse did not return a Stacks account from wallet_connect."), {
      code: "WALLET_ACCOUNT_UNAVAILABLE"
    });
  return Hh(a), r(a, "wallet_connect");
}, aL = async (e, t) => {
  if (!Ra(e)) {
    ai(t.onProgress, "signing-request");
    const u = await Ph(
      e,
      "stx_callContract",
      u2(t)
    );
    return Uc(u);
  }
  const n = o0();
  if (!n)
    throw Object.assign(new Error("Xverse modern request provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  let r = "account-preflight", s;
  const o = async () => {
    var f;
    s = await h2(n, t.stxAddress, t.onProgress), r = "stx_callContract", ai(t.onProgress, "signing-request");
    const u = eL(t);
    console.info("[wallet:contract-call]", {
      stage: "XVERSE_SIGNING_REQUEST",
      providerId: fs(),
      contract: u.contract,
      functionName: u.functionName,
      functionArgCount: u.functionArgs.length,
      postConditionMode: u.postConditionMode,
      postConditionCount: ((f = u.postConditions) == null ? void 0 : f.length) ?? 0,
      expectedAddress: t.stxAddress,
      activeAddress: s
    });
    const d = await f2(
      n,
      "stx_callContract",
      u,
      t.stxAddress ?? s
    );
    return Uc(d);
  };
  let i;
  const a = new Promise((u, d) => {
    i = setTimeout(() => {
      d(
        Object.assign(
          new Error(
            `Xverse did not answer the ${r} request within ${Math.round(
              am / 1e3
            )}s (provider=${fs() ?? "unknown"}, expected=${t.stxAddress ?? "none"}, active=${s ?? "unknown"}, call=${t.contractAddress}.${t.contractName}::${t.functionName}). If Xverse showed an error toast, note its exact text; if you approved a transaction, it may still broadcast.`
          ),
          { code: "XVERSE_SIGNING_TIMEOUT", stage: r }
        )
      );
    }, am);
  });
  try {
    return await Promise.race([o(), a]);
  } finally {
    i && clearTimeout(i);
  }
}, cL = async (e, t) => {
  if (!Ra(e)) {
    const o = await Ph(
      e,
      "stx_transferStx",
      im(t)
    );
    return Uc(o);
  }
  const n = s0();
  if (typeof (n == null ? void 0 : n.request) == "function") {
    const o = await Ph(
      n,
      "stx_transferStx",
      im(t)
    );
    return Uc(o);
  }
  const r = o0();
  if (!r)
    throw Object.assign(new Error("Xverse payment provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  await h2(r, t.stxAddress);
  const s = await f2(
    r,
    "stx_transferStx",
    {
      recipient: t.recipient,
      amount: $o(t.amount) ?? "0",
      ...t.memo ? { memo: t.memo } : {},
      ...t.fee !== void 0 ? { fee: $o(t.fee) } : {}
    },
    t.stxAddress
  );
  return Uc(s);
}, lL = () => fs(), i0 = () => {
  var r, s;
  if (typeof window > "u")
    return;
  const e = fs(), t = e ? zC(e) : void 0;
  if (t)
    return t;
  const n = fa() ?? window;
  return n.LeatherProvider ?? ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) ?? ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) ?? n.StacksProvider ?? n.BlockstackProvider;
}, uL = (e, t) => {
  const n = i0(), r = ZC(e);
  return ai(e.onProgress, "provider-selected"), !n || typeof n.request != "function" ? (ai(e.onProgress, "legacy-request"), Hy(r, t)) : void aL(n, e).then((s) => {
    var o;
    (o = e.onFinish) == null || o.call(e, s);
  }).catch((s) => {
    var o, i;
    if (Mh(s) && !Ra(n)) {
      Hy(r, n);
      return;
    }
    if (console.error("[wallet] contract call request failed", s), r0(s)) {
      (o = e.onCancel) == null || o.call(e);
      return;
    }
    if (e.onError) {
      e.onError(s);
      return;
    }
    (i = e.onCancel) == null || i.call(e);
  });
}, lm = (e, t) => {
  const n = i0(), r = QC({
    ...e,
    onFinish: (s) => {
      var o;
      (o = e.onFinish) == null || o.call(e, JC(s));
    }
  });
  if (!n || typeof n.request != "function")
    return Ul(r, t);
  if (Ra(n) && !s0()) {
    const s = sm();
    if (s)
      return console.info("[wallet:stx-transfer]", {
        stage: "PROVIDER_ROUTE",
        providerId: fs(),
        route: "legacy-transaction-request"
      }), Ul(r, s);
  }
  return void cL(n, e).then((s) => {
    var o;
    (o = e.onFinish) == null || o.call(e, s);
  }).catch((s) => {
    var o, i;
    if (Mh(s) && Ra(n)) {
      const a = sm();
      if (a) {
        console.info("[wallet:stx-transfer]", {
          stage: "PROVIDER_ROUTE_RECOVERY",
          providerId: fs(),
          route: "legacy-transaction-request"
        }), Ul(r, a);
        return;
      }
    }
    if (Mh(s) && !Ra(n)) {
      Ul(r, n);
      return;
    }
    if (console.error("[wallet] STX transfer request failed", s), r0(s)) {
      (o = e.onCancel) == null || o.call(e);
      return;
    }
    if (e.onError) {
      e.onError(s);
      return;
    }
    (i = e.onCancel) == null || i.call(e);
  });
}, dL = () => ({ name: "Xtrata", icon: `${typeof location < "u" && location.origin && location.origin !== "null" ? location.origin : "https://xtrata.xyz"}/favicons/xtrata-apple-touch-icon.png` }), um = (e) => QS(e).replace(/^0x/, ""), dm = "This wallet cannot sign messages. Try Xverse or Leather.", fm = (e) => typeof (e == null ? void 0 : e.request) == "function", hm = (e) => typeof (e == null ? void 0 : e.structuredDataSignatureRequest) == "function", fL = (e) => {
  const t = e && typeof e == "object" ? e.code : void 0, n = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t === -32601 || n.includes("method not found") || n.includes("not supported") || n.includes("unsupported") || n.includes("not implemented") || n.includes("not available");
}, hL = (e) => {
  const t = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return /legacy (method|api|bridge)/.test(t) || t.includes("no longer supported") || t.includes("request() rpc") || t.includes("upgrade to the");
};
async function pL(e, t) {
  const n = await e.request("stx_signStructuredMessage", {
    message: um(t.message),
    domain: um(t.domain)
  });
  if (n != null && n.error)
    throw Object.assign(new Error(n.error.message || "The wallet rejected the signing request."), {
      code: n.error.code
    });
  const r = (n == null ? void 0 : n.result) ?? n;
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function gL(e, t) {
  const n = await J5({
    domain: t.domain,
    message: t.message,
    network: hd(t.network),
    stxAddress: t.stxAddress,
    appDetails: t.appDetails ?? dL()
  }), r = await e.structuredDataSignatureRequest(n);
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function Rl(e) {
  var s, o;
  const t = lL() || "", n = /xverse/i.test(t);
  let r = i0();
  if (n && !hm(r)) {
    const i = window;
    r = ((s = i.XverseProviders) == null ? void 0 : s.StacksProvider) ?? ((o = i.xverseProviders) == null ? void 0 : o.StacksProvider);
  }
  if (hm(r))
    try {
      return await gL(r, e);
    } catch (i) {
      if (n || !fm(r) || !hL(i)) throw i;
    }
  if (!n && fm(r))
    try {
      return await pL(r, e);
    } catch (i) {
      throw fL(i) ? new Error(dm) : i;
    }
  throw new Error(dm);
}
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function yL(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function xd(e, ...t) {
  if (!yL(e))
    throw new Error("Uint8Array expected");
  if (t.length > 0 && !t.includes(e.length))
    throw new Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function pm(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function mL(e, t) {
  xd(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error("digestInto() expects output buffer of length at least " + n);
}
function Oh(...e) {
  for (let t = 0; t < e.length; t++)
    e[t].fill(0);
}
function sf(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function Do(e, t) {
  return e << 32 - t | e >>> t;
}
const wL = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", bL = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function a0(e) {
  if (xd(e), wL)
    return e.toHex();
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += bL[e[n]];
  return t;
}
function SL(e) {
  if (typeof e != "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(e));
}
function p2(e) {
  return typeof e == "string" && (e = SL(e)), xd(e), e;
}
class xL {
}
function kL(e) {
  const t = (r) => e().update(p2(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function vL(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
function AL(e, t, n) {
  return e & t ^ ~e & n;
}
function EL(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
class $L extends xL {
  constructor(t, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(t), this.view = sf(this.buffer);
  }
  update(t) {
    pm(this), t = p2(t), xd(t);
    const { view: n, buffer: r, blockLen: s } = this, o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = sf(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    pm(this), mL(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, Oh(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    vL(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = sf(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      a.setUint32(4 * l, f[l], o);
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
const Js = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), IL = /* @__PURE__ */ Uint32Array.from([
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
]), Zs = /* @__PURE__ */ new Uint32Array(64);
class CL extends $L {
  constructor(t = 32) {
    super(64, t, 8, !1), this.A = Js[0] | 0, this.B = Js[1] | 0, this.C = Js[2] | 0, this.D = Js[3] | 0, this.E = Js[4] | 0, this.F = Js[5] | 0, this.G = Js[6] | 0, this.H = Js[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: u } = this;
    return [t, n, r, s, o, i, a, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      Zs[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Zs[l - 15], b = Zs[l - 2], k = Do(g, 7) ^ Do(g, 18) ^ g >>> 3, y = Do(b, 17) ^ Do(b, 19) ^ b >>> 10;
      Zs[l] = y + Zs[l - 7] + k + Zs[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = Do(a, 6) ^ Do(a, 11) ^ Do(a, 25), b = f + g + AL(a, u, d) + IL[l] + Zs[l] | 0, y = (Do(r, 2) ^ Do(r, 13) ^ Do(r, 22)) + EL(r, s, o) | 0;
      f = d, d = u, u = a, a = i + b | 0, i = o, o = s, s = r, r = b + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    Oh(Zs);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), Oh(this.buffer);
  }
}
const LL = /* @__PURE__ */ kL(() => new CL()), c0 = LL, TL = "xtrata.xyz/radio/listening-wallet", NL = "Link a temporary listening wallet for pay-per-play; no spending permission", jn = (e) => typeof e == "string" && /^SP[0-9A-HJKMNP-TV-Z]{20,41}$/.test(e) && di(e), BL = (e) => ({
  domain: Sr({ name: Rt(TL), version: Rt("1"), "chain-id": Rn(1) }),
  message: Sr({
    purpose: Rt(NL),
    main: Rt(e.main),
    listening: Rt(e.listening),
    issued: Rn(e.issued)
  })
}), gm = 1000000n, cs = 1000000n, Du = 50n, Cn = 3000n, uo = 300n, Ac = 3000n, _L = 50000n, ML = 300n, PL = 200n, kd = 15000n, qn = (e) => e + Du;
function io(e) {
  const t = e < 0n ? "-" : "", n = e < 0n ? -e : e;
  return `${t}${n / gm}.${(n % gm).toString().padStart(6, "0")}`;
}
function af(e, t = uo) {
  return e <= Cn ? 0 : Number((e - Cn) / qn(t));
}
function cf(e, t = 0n) {
  const n = cs - e - t;
  return n > 0n ? n : 0n;
}
function HL(e, t = uo) {
  return e > cs ? "over" : e < Cn + qn(t) ? "empty" : e < _L ? "low" : "ok";
}
const g2 = 10000n, l0 = 1000000n, Fu = 3000n, OL = (e, t) => `${e}#gift=${t}`, UL = 100, Ec = (e, t = uo) => e <= Cn ? 0 : Number((e - Cn) / qn(t)), ym = (e) => typeof e == "string" && /^[A-Za-z0-9_-]{22}$/.test(e), u0 = "xtrata.xyz/radio/gifts", Fc = 40, DL = "Create an Xtrata radio gift player", hu = (e) => typeof e == "string" && /^[0-9a-f]{16}$/.test(e), FL = /^[^\u0000-\u001f\u007f<>]+$/u;
function mm(e, t, n) {
  return typeof e != "string" ? !1 : e.length ? e.length <= t && e === e.trim() && FL.test(e) : !n;
}
function d0(e) {
  if (!e || typeof e != "object") throw new Error("A player needs a definition.");
  if (!mm(e.title, 60, !0)) throw new Error("Title: 1 to 60 plain characters.");
  if (!mm(e.subtitle ?? "", 80, !1)) throw new Error("Subtitle: up to 80 plain characters.");
  if (!Array.isArray(e.tracks) || e.tracks.length < 1 || e.tracks.length > Fc) throw new Error(`A player holds 1 to ${Fc} songs.`);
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
const y2 = (e) => {
  const t = [...new Set(e.explicit ?? [])].sort((n, r) => n - r);
  return a0(c0(new TextEncoder().encode(JSON.stringify({ title: e.title, subtitle: e.subtitle ?? "", tracks: e.tracks, cover: e.cover ?? null, ...t.length ? { explicit: t } : {} }))));
}, jL = (e) => ({
  domain: Sr({ name: Rt(u0), version: Rt("1"), "chain-id": Rn(1) }),
  message: Sr({
    purpose: Rt(DL),
    admin: Rt(e.admin),
    player: Rt(e.hash),
    issued: Rn(e.issued)
  })
}), Ur = (e) => e.tracks.filter((t) => !t.hidden), RL = (e) => e.tracks.find((t) => t.hidden) ?? null, lf = [300, 500, 1e3], m2 = "xtrata.xyz/music/release", zL = "Release music on Xtrata Music; no spending permission", VL = (e) => ({
  domain: Sr({ name: Rt(m2), version: Rt("1"), "chain-id": Rn(1) }),
  message: Sr({ purpose: Rt(zL), artist: Rt(e.artist), release: Rt(e.hash), issued: Rn(e.issued) })
}), XL = "Set the price of my release on Xtrata Music; no spending permission", w2 = 100000n, b2 = 1000000000n, GL = (e) => e === 0n || e >= w2 && e <= b2, qL = (e) => ({
  domain: Sr({ name: Rt(m2), version: Rt("1"), "chain-id": Rn(1) }),
  message: Sr({ purpose: Rt(XL), artist: Rt(e.artist), release: Rt(e.release), price: Rn(BigInt(e.price)), issued: Rn(e.issued) })
});
function KL(e) {
  const t = (n, r, s) => Sr({ to: _S(n), ustx: Rn(BigInt(r)), memo: Wp(new TextEncoder().encode(s)) });
  return [DS([t(e.artist, e.artistAmount, e.memo), t(e.playsTo, e.plays, e.playsMemo)])];
}
const wo = (e) => {
  const t = BigInt(e), n = t / 1000000n, r = (t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return r ? `${n}.${r}` : `${n}`;
}, YL = (e) => {
  const t = /^\s*(\d{1,6})(?:\.(\d{1,6}))?\s*$/.exec(e);
  return t ? BigInt(t[1]) * 1000000n + BigInt((t[2] ?? "").padEnd(6, "0") || "0") : null;
}, WL = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X", JL = "b81f1a0e1de406102e739f78d200041a270f498edab1bb3320aec54f33cbbbe1", ZL = ["xtrata-v1-1-1", "xtrata-v2-1-0", "xtrata-v3-2-3"];
function QL(e) {
  var n, r, s, o;
  const t = (e == null ? void 0 : e.success) === !0 ? (n = e.value) == null ? void 0 : n.value : null;
  return !t || ((r = t.version) == null ? void 0 : r.value) !== "1" || ((s = t["holder-payment"]) == null ? void 0 : s.value) !== "50" || ((o = t["receipt-bytes"]) == null ? void 0 : o.value) !== "16" || ZL.some((i, a) => {
    var u;
    return ((u = t["core-" + (a + 1)]) == null ? void 0 : u.value) !== WL + "." + i;
  }) ? ["Deployed paid-play configuration does not match the release."] : [];
}
const S2 = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-plays-v1-0", uf = 3, eT = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-likes-v1-0", tT = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-music-awards-v1-0", wm = 1, [Uh, x2] = S2.split("."), oo = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
function Dh(e) {
  if (!/^(?:[a-f0-9]{2})+$/i.test(e)) throw Error("Invalid encoded data.");
  return Uint8Array.from(e.match(/../g), (t) => parseInt(t, 16));
}
async function nT(e) {
  return oo(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(e))));
}
async function fi(e, t = {}) {
  const n = await fetch("/hiro/mainnet" + e, { ...t, cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (!n.ok) throw Error(`Blockchain service HTTP ${n.status}; no automatic retry payment was made.`);
  return n.json();
}
async function k2(e, t = []) {
  const n = await fi(`/v2/contracts/call-read/${Uh}/${x2}/${e}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sender: Uh, arguments: t.map((r) => "0x" + oo(In(r))) }) });
  if (!n.okay || !n.result) throw Error("Contract read unavailable.");
  return Or(lo(n.result));
}
async function rT() {
  const e = await fi(`/v2/contracts/source/${Uh}/${x2}?proof=0`);
  if (typeof e.source != "string" || await nT(e.source) !== JL) throw Error("Deployed source does not match the tested helper.");
  if (QL(await k2("get-config")).length) throw Error("Paid-play contract configuration mismatch.");
}
function v2(e) {
  return e.startsWith("SP") && di(e) && !e.includes(".");
}
async function oT(e) {
  var r;
  if (!v2(e)) throw Error("Invalid mainnet wallet address.");
  const t = await fi(`/v2/accounts/${e}?proof=0`);
  if (!/^0x[0-9a-f]+$/i.test(t.balance) || !Number.isSafeInteger(t.nonce) || t.nonce < 0) throw Error("Malformed account data.");
  const n = await fi(`/extended/v1/address/${e}/nonces`);
  if (!Number.isSafeInteger(n.possible_next_nonce) || n.possible_next_nonce !== t.nonce || (r = n.detected_missing_nonces) != null && r.length || n.last_mempool_tx_nonce !== null && n.last_mempool_tx_nonce !== void 0 && n.last_mempool_tx_nonce >= t.nonce) throw Error("This wallet has an unresolved transaction or nonce gap. Reconcile first.");
  return { balance: BigInt(t.balance), nonce: BigInt(t.nonce) };
}
async function sT(e) {
  const t = await fi(`/v2/accounts/${e}?proof=0`);
  return BigInt(t.balance);
}
async function iT(e, t) {
  var s, o;
  const n = await k2("get-owner", [Oc(e), Oc(t)]), r = (n == null ? void 0 : n.success) === !0 ? (o = (s = n.value) == null ? void 0 : s.value) == null ? void 0 : o.value : null;
  if (typeof r != "string" || !v2(r)) throw Error("Master missing or held by an unsupported escrow contract.");
  return r;
}
async function aT(e, t) {
  let n;
  try {
    n = await fetch("/hiro/mainnet/v2/transactions", { method: "POST", headers: { "content-type": "application/octet-stream" }, body: Dh(e), signal: AbortSignal.timeout(15e3) });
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
async function cT(e) {
  if (!/^(0x)?[0-9a-f]{64}$/i.test(e)) throw Error("Invalid transaction ID.");
  const t = await fetch(`/hiro/mainnet/extended/v1/tx/${e}?unanchored=false`, { cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (t.status === 404) return null;
  if (!t.ok) throw Error("Transaction lookup unavailable.");
  return t.json();
}
function lT(e) {
  if (!e.raw || e.raw.length > 16384 || !e.txid) throw Error("Missing or oversized signed transaction.");
  const t = ti(Dh(e.raw)), n = t.auth, r = t.payload, s = n.spendingCondition;
  if (t.version !== 0 || t.chainId !== 1 || n.authType !== 4 || s.hashMode !== 0 || ii(Ua(si.MainnetSingleSig, s.signer)) !== e.address || s.fee !== BigInt(e.fee) || s.nonce !== BigInt(e.nonce) || t.txid() !== e.txid.replace(/^0x/, "")) throw Error("Saved transaction does not match its approved terms.");
  if (t.verifyOrigin(), e.kind === "play") {
    const o = t.postConditions.values[0];
    if (r.payloadType !== 2 || ii(r.contractAddress) + "." + r.contractName.content !== S2 || r.functionName.content !== "play" || r.functionArgs.length !== 3 || oo(In(r.functionArgs[0])) !== oo(In(Oc(e.core))) || oo(In(r.functionArgs[1])) !== oo(In(Oc(e.song))) || oo(In(r.functionArgs[2])) !== oo(In(PC(Dh(e.id)))) || e.amount !== "50" || t.postConditionMode !== mi.Deny || t.postConditions.values.length !== 1 || o.conditionType !== 0 || o.amount !== 50n || o.conditionCode !== nc.Equal || o.principal.prefix !== 2 || ii(o.principal.address) !== e.address) throw Error("Saved play protection or master does not match.");
  } else if (e.kind === "like") {
    if (r.payloadType !== 2 || ii(r.contractAddress) + "." + r.contractName.content !== eT || r.functionName.content !== "set-liked" || r.functionArgs.length !== 2 || oo(In(r.functionArgs[0])) !== oo(In(Oc(e.song))) || typeof e.liked != "boolean" || oo(In(r.functionArgs[1])) !== oo(In(MC(e.liked))) || e.amount !== "0" || t.postConditionMode !== mi.Deny || t.postConditions.values.length !== 0) throw Error("Saved like does not match.");
  } else if (r.payloadType !== 0 || Or(r.recipient).value !== e.recipient || r.amount !== BigInt(e.amount)) throw Error("Saved withdrawal does not match.");
}
const A2 = 100000n, uT = (e, t) => e.blockHeight - t.blockHeight || e.txIndex - t.txIndex;
function dT(e, t) {
  const n = e.filter((s) => !s || typeof s.sender != "string" || s.sender === t || !jn(s.sender) || !/^\d+$/.test(s.amount) ? !1 : BigInt(s.amount) >= A2).sort(uT);
  if (!n.length) return { ok: !0, funder: null, distinct: 0 };
  const r = n[0];
  return { ok: !0, funder: r.sender, txId: r.txId, amount: r.amount, distinct: new Set(n.map((s) => s.sender)).size };
}
const zl = 50;
function ju(e) {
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
async function fT(e, t, n = 4) {
  if (!jn(e)) return { ok: !1 };
  try {
    const r = (i) => `/extended/v1/address/${e}/stx_inbound?limit=${zl}&offset=${i}`, s = ju(await t(r(0)));
    if (!s || s.total > 0 && !s.transfers.length) return { ok: !1 };
    if (s.total === 0) return { ok: !0, funder: null, distinct: 0 };
    let o = Math.max(0, s.total - zl);
    for (let i = 0; i < n; i++) {
      const a = o === 0 && s.total <= zl ? s : ju(await t(r(o)));
      if (!a || !a.transfers.length) return { ok: !1 };
      const u = dT(a.transfers, e);
      if (u.ok && u.funder) return o > 0 ? { ...u, distinct: Math.max(u.distinct, 2) } : u;
      if (o === 0) return u;
      o = Math.max(0, o - zl);
    }
    return { ok: !1 };
  } catch {
    return { ok: !1 };
  }
}
const rs = 50, hT = 6, pT = 20, bm = (e, t) => e.blockHeight - t.blockHeight || e.txIndex - t.txIndex;
function Sm(e, t) {
  const n = e;
  if (!n || typeof n.total != "number" || !Number.isSafeInteger(n.total) || n.total < 0 || !Array.isArray(n.results)) return null;
  const r = [], s = [];
  for (const o of n.results) {
    const i = o && typeof o == "object" && o.tx && typeof o.tx == "object" ? o.tx : o;
    if (!i || typeof i.tx_id != "string" || typeof i.tx_type != "string") return null;
    if (s.push(i.tx_id), i.tx_type !== "token_transfer" || i.sender_address !== t || i.tx_status !== "success") continue;
    const a = i.token_transfer;
    if (!a || typeof a.recipient_address != "string" || typeof a.amount != "string" || !/^\d+$/.test(a.amount)) return null;
    const u = Number(i.block_height), d = Number(i.tx_index ?? 0);
    if (!Number.isSafeInteger(u) || !Number.isSafeInteger(d)) return null;
    r.push({ recipient: a.recipient_address, amount: BigInt(a.amount), txId: i.tx_id, blockHeight: u, txIndex: d });
  }
  return { total: n.total, sent: r, rows: s };
}
async function gT(e, t, n) {
  if (!jn(e)) return { ok: !1 };
  try {
    const r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set(), o = (u) => {
      s.add(`${u.txId}:${u.txIndex}:${u.transferType ?? ""}`), r.set(`${u.txId}:${u.txIndex}:${u.sender}:${u.amount}`, u);
    }, i = ju(await t(`/extended/v1/address/${e}/stx_inbound?limit=${rs}&offset=0`));
    if (!i || i.total > hT * rs) return { ok: !1 };
    i.transfers.forEach(o);
    for (let u = rs; u < i.total; u += rs) {
      const d = ju(await t(`/extended/v1/address/${e}/stx_inbound?limit=${rs}&offset=${u}`));
      if (!d || !d.transfers.length) return { ok: !1 };
      d.transfers.forEach(o);
    }
    if (s.size !== i.total) return { ok: !1 };
    const a = /* @__PURE__ */ new Map();
    if (n) {
      const u = (l) => `/extended/v1/address/${e}/transactions?limit=${rs}&offset=${l}`, d = Sm(await t(u(0)), e);
      if (!d || d.total > pT * rs) return { ok: !1 };
      const f = new Set(d.rows);
      for (const l of d.sent) a.set(l.txId, l);
      for (let l = rs; l < d.total; l += rs) {
        const g = Sm(await t(u(l)), e);
        if (!g || !g.rows.length) return { ok: !1 };
        for (const b of g.rows) f.add(b);
        for (const b of g.sent) a.set(b.txId, b);
      }
      if (f.size !== d.total) return { ok: !1 };
    }
    return { ok: !0, inbound: [...r.values()], outgoing: [...a.values()] };
  } catch {
    return { ok: !1 };
  }
}
function yT(e) {
  const { self: t, balance: n, gift: r } = e;
  if (typeof n != "bigint" || n < 0n) return { ok: !1, reason: "balance" };
  const s = [...e.inbound].filter((l) => l && typeof l.sender == "string" && l.sender !== t && /^\d+$/.test(l.amount) && BigInt(l.amount) > 0n).sort(bm).map((l, g) => {
    const b = BigInt(l.amount);
    return r && l.sender === r.sender ? { sender: l.sender, left: b, kind: "gift", to: r.payer, at: g } : jn(l.sender) && b >= A2 ? { sender: l.sender, left: b, kind: "deposit", to: l.sender, at: g } : { sender: l.sender, left: b, kind: "dust", to: null, at: g };
  }), o = s.reduce((l, g) => l + g.left, 0n), i = [...e.outgoing].filter((l) => l && l.recipient !== t && jn(l.recipient) && l.amount > 0n).sort(bm), a = i.reduce((l, g) => l + g.amount, 0n), u = o - n - a;
  if (u < 0n) return { ok: !1, reason: "balance is higher than the deposits and returns account for" };
  const d = (l, g) => {
    let b = g;
    for (const k of l) {
      if (b <= 0n) break;
      const y = k.left < b ? k.left : b;
      k.left -= y, b -= y;
    }
    return b;
  };
  for (const l of i) {
    const g = d(s.filter((b) => b.to === l.recipient || !!e.chosen && l.recipient === e.chosen && b.kind === "deposit"), l.amount);
    g > 0n && d(s, g);
  }
  if (d(s, u) > 0n) return { ok: !1, reason: "more has left the wallet than was deposited" };
  if (s.reduce((l, g) => l + g.left, 0n) !== n) return { ok: !1, reason: "the ledger does not add up to the balance" };
  const f = /* @__PURE__ */ new Map();
  for (const l of s) {
    if (l.left <= 0n) continue;
    const g = `${l.kind}:${l.to ?? ""}`, b = f.get(g);
    b ? (b.amount += l.left, b.newest = Math.max(b.newest, l.at)) : f.set(g, { to: l.to, kind: l.kind, amount: l.left, newest: l.at });
  }
  return {
    ok: !0,
    parts: [...f.values()].sort((l, g) => l.newest - g.newest),
    hasTopUp: s.some((l) => l.kind === "deposit")
  };
}
function mT(e, t) {
  const n = e.filter((d) => d.kind === "deposit").sort((d, f) => d.newest - f.newest), r = e.find((d) => d.kind === "gift"), s = e.filter((d) => d.kind === "dust"), o = ((r == null ? void 0 : r.amount) ?? 0n) + s.reduce((d, f) => d + f.amount, 0n), i = [], a = [], u = o > t;
  return n.forEach((d, f) => {
    if (d.amount <= t) {
      a.push(d);
      return;
    }
    const l = f === n.length - 1 && !u;
    i.push({ to: d.to, kind: "deposit", mode: l ? "all" : "amount", send: d.amount - t });
  }), u ? i.push({ to: (r == null ? void 0 : r.to) ?? null, kind: r ? "gift" : "rest", mode: "all", send: o - t }) : (r && a.push(r), a.push(...s)), { steps: i, tooSmall: a };
}
function xm(e) {
  const t = e.filter((n) => n.kind === "deposit" && n.to).sort((n, r) => r.newest - n.newest)[0];
  return (t == null ? void 0 : t.to) ?? null;
}
const $a = 1500n, km = 3000n, vm = 6000n, pu = [100, 250, 500], wT = (e, t) => BigInt(e) * qn(t), Ia = ["prepared", "signed", "unknown", "pending"], bT = 30 * 6e4, Ru = 6e4, Ca = (e) => {
  const t = e;
  return (t == null ? void 0 : t.feeRejected) === !0 || /\(400\)/.test((t == null ? void 0 : t.message) ?? "");
}, ST = 3e3, zu = "Your album keeps playing. Likes need a little STX in your main listener wallet, which is empty right now: top it up and your likes carry on.", df = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (e) => e.toString(16).padStart(2, "0")).join("");
function xT(e) {
  let t = null, n = -1 / 0, r, s = null, o = null, i, a = -1 / 0, u = null, d = null, f = !1, l = !1, g = !1, b = null, k = !1, y = "", L = "", U = 0, j, A = null, E, M = [], Y, re = -1 / 0;
  const q = /* @__PURE__ */ new Set();
  let F = null, S = !1, P = 0, K = null, z = null, te = !1, W = null, ge = !1, _e = null, He = !1, N = !1, H = !1, ae = !1, Ee = !1, Ce = 0, Ne = null, pt = Promise.resolve();
  const Qe = () => BigInt((t == null ? void 0 : t.limits.playFee) ?? uo.toString()), be = (x) => !!o && !(o.features ?? []).includes(x), ne = (x, B) => `xtrata.ppp.v1.${x}:${B}`, le = "xtrata.ppp.v1.as-main", C = () => {
    if (e.main()) return;
    const x = e.store.get(le);
    return x && jn(x) ? x : void 0;
  }, v = () => e.main() ?? C(), _ = (x = o == null ? void 0 : o.address) => {
    if (!x) return [];
    try {
      const B = JSON.parse(e.store.get(ne("entries", x)) || "[]");
      return Array.isArray(B) ? B : [];
    } catch {
      return [];
    }
  }, O = (x) => {
    const B = [x, ..._(x.address).filter((m) => !(m.txid === x.txid && m.kind === x.kind))].slice(0, 200);
    e.store.set(ne("entries", x.address), JSON.stringify(B));
  }, Q = (x = o == null ? void 0 : o.address) => !!x && e.store.get(ne("on", x)) !== "0", oe = (x) => {
    o != null && o.address && e.store.set(ne("on", o.address), x ? "1" : "0");
  }, Se = () => _().filter((x) => Ia.includes(x.status)), ve = () => Te() ? [...Se(), ..._(tt()).filter((x) => Ia.includes(x.status))] : Se(), ue = () => ee(o == null ? void 0 : o.address), ee = (x) => {
    if (!x) return null;
    try {
      return JSON.parse(e.store.get(ne("deposit", x)) || "null");
    } catch {
      return null;
    }
  }, we = (x, B = o == null ? void 0 : o.address) => {
    B && e.store.set(ne("deposit", B), JSON.stringify(x));
  };
  let Xe = null;
  const ut = (x = Ru) => {
    const B = e.now();
    Xe = { since: Xe && B < Xe.until ? Xe.since : B, until: Math.max((Xe == null ? void 0 : Xe.until) ?? 0, B + x) };
  }, Je = () => !!Xe && e.now() < Xe.until && (i === void 0 || i < Cn + qn(Qe())), ft = () => !!ue() || Je(), tt = () => be("rootLike") ? o == null ? void 0 : o.address : (o == null ? void 0 : o.root) ?? (o == null ? void 0 : o.address), Te = () => !!(o != null && o.address) && tt() !== o.address, Ve = () => Te() ? u && u.for === tt() ? u.value : void 0 : i, at = () => be("likeFee") ? PL : ML, jt = (x) => x !== void 0 && x < Cn + at(), Fn = () => Se().filter((x) => e.now() - x.created > bT && q.has(x.txid)), qe = () => (t == null ? void 0 : t.passkeyOnly) === !0 && (!v() || r === v() && !t.allowed), I = () => qe() && !(o != null && o.linked), D = () => {
    const x = v();
    return !I() && !!x && !!(o != null && o.linked) && o.linked !== x;
  }, se = (x) => ne("return-to", x), ce = (x = o == null ? void 0 : o.address) => {
    if (!x) return;
    const B = e.store.get(se(x));
    return B && jn(B) && B !== x ? B : void 0;
  }, ke = (x = o == null ? void 0 : o.address) => F && F.for === x ? F.res : null;
  function Ge() {
    if (!(o != null && o.address)) return;
    if (o.linked) return { to: o.linked, kind: "linked" };
    const x = ce();
    if (x) return { to: x, kind: "chosen" };
    const B = ke();
    if (B != null && B.ok && B.funder) return { to: B.funder, kind: "funder" };
  }
  const ze = (x) => ne("gift", x);
  function ot() {
    const x = o == null ? void 0 : o.address;
    if (!x) return null;
    if ((W == null ? void 0 : W.for) === x) return W.info;
    try {
      const B = JSON.parse(e.store.get(ze(x)) || "null");
      return B && typeof B.returnTo == "string" && typeof B.treasury == "string" ? B : null;
    } catch {
      return null;
    }
  }
  const lt = () => (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : ((o == null ? void 0 : o.slot) ?? 0) === 0 ? o == null ? void 0 : o.address : void 0;
  let he = null, Vt = null, on = !1;
  const dn = (x) => ne("award-claim", x), $ = (x) => ne("award-send", x), J = (x) => {
    try {
      const B = JSON.parse(e.store.get($(x)) || "null");
      return B && typeof B.txid == "string" && e.now() - B.at < 2 * 36e5 ? B : null;
    } catch {
      return null;
    }
  }, ie = (x) => ne("sent", x), Z = (x) => {
    try {
      const B = JSON.parse(e.store.get(ie(x)) || "{}");
      return Object.fromEntries(Object.entries(B && typeof B == "object" ? B : {}).filter(([m, T]) => /^\d+$/.test(m) && T && typeof T.txid == "string" && typeof T.to == "string" && e.now() - Number(T.at) < 24 * 36e5));
    } catch {
      return {};
    }
  }, fe = (x) => {
    try {
      const B = JSON.parse(e.store.get(dn(x)) || "null");
      return B && typeof B.txid == "string" && e.now() - B.at < 2 * 36e5 ? B : null;
    } catch {
      return null;
    }
  };
  async function xe(x = !1) {
    var Le;
    const B = lt();
    if (!B || !e.awardStatus || on) return;
    const m = (he == null ? void 0 : he.for) === B ? he : null, T = m == null ? void 0 : m.view.state, V = T === "not-a-player" && ((Le = ot()) == null ? void 0 : Le.drop) === "players", X = m ? V ? 2e4 : T === "off" || T === "not-a-player" ? 30 * 6e4 : fe(B) || J(B) ? 2e4 : T === "claimed" ? 10 * 6e4 : 6e4 : 0;
    if (!(m && !x && e.now() - m.at < X)) {
      on = !0;
      try {
        const pe = await e.awardStatus(B);
        if (he = { for: B, view: pe, at: e.now() }, pe.state === "claimed" && e.store.set(dn(B), ""), pe.state === "claimed" && pe.holds === !1 && e.store.set($(B), ""), pe.state === "ready" && e.awardName && (Vt == null ? void 0 : Vt.for) !== B)
          try {
            Vt = { for: B, name: await e.awardName(B), at: e.now() };
          } catch {
            Vt = { for: B, name: void 0, at: e.now() };
          }
      } catch {
        he = { for: B, view: m && m.view.state !== "off" && m.view.state !== "not-a-player" ? { ...m.view, state: "unavailable" } : { state: "unavailable" }, at: e.now() };
      } finally {
        on = !1;
      }
    }
  }
  function Ze() {
    const x = lt();
    if (!x || (he == null ? void 0 : he.for) !== x) return null;
    const B = he.view;
    if (B.state === "off" || B.state === "not-a-player") return null;
    const m = B.state === "claimed" ? null : fe(x), T = B.state === "claimed" && B.holds !== !1 ? J(x) : null;
    return { ...B, ...(Vt == null ? void 0 : Vt.for) === x ? { name: Vt.name } : {}, ...m ? { claimTx: m.txid } : {}, ...T ? { sendTx: T.txid } : {} };
  }
  async function Ke() {
    var V;
    const x = o == null ? void 0 : o.address;
    if (!x || !e.giftInfo || !((V = t == null ? void 0 : t.gifts) != null && V.enabled) || ge) return;
    const B = (W == null ? void 0 : W.for) === x ? W : null, m = B ? B.ok ? B.info ? 30 * 6e4 : 10 * 6e4 : 6e4 : 0;
    if (B && e.now() - B.at < m) return;
    ge = !0;
    const T = ot();
    try {
      const X = await e.giftInfo(x);
      W = { for: x, info: X, ok: !0, at: e.now() }, e.store.set(ze(x), JSON.stringify(X));
    } catch {
      W = { for: x, info: T, ok: !1, at: e.now() };
    } finally {
      ge = !1;
    }
  }
  const ct = (x) => x.reduce((B, m) => Ia.includes(m.status) ? B + BigInt(m.amount || "0") + BigInt(m.fee || "0") : B, 0n), Qt = () => ct(_());
  function Et() {
    if (i === void 0) return 0;
    if (Ht()) {
      const B = Ve() - ct(_(tt())) - BigInt(yn.length) * qn(Qe());
      return B > 0n ? af(B, Qe()) : 0;
    }
    const x = i - Qt() - BigInt(yn.length) * qn(Qe());
    return x > 0n ? af(x, Qe()) : 0;
  }
  function Ht() {
    if (!Te() || be("rootPlay") || i === void 0 || i >= Cn + qn(Qe())) return !1;
    const x = Ve();
    return x !== void 0 && x - ct(_(tt())) >= Cn + qn(Qe());
  }
  const Xt = "OUT OF PLAYS — ADD MORE TO KEEP LISTENING", Gt = "EMPTY — ADD STX TO PLAY";
  function $t() {
    if (!(t != null && t.here)) return null;
    const x = (B, m) => ({ reason: B, text: m });
    switch (Nr()) {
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
        return ft() ? x("arriving", "YOUR PLAYS ARE ARRIVING") : x("out", Te() ? Xt : Gt);
      case "ready":
        return !Q() || !(o != null && o.session) || o.session.playsLeft < 1 || o.session.expires <= e.now() ? x("off", "SWITCH ON MUSIC SUPPORT TO LISTEN") : H ? Et() < 1 ? x("out", Te() ? Xt : Gt) : null : x("tab", "PLAYING IN ANOTHER TAB");
      default:
        return null;
    }
  }
  const Tn = () => {
    var x;
    return !!(o != null && o.address) && Te() && !!((x = ot()) != null && x.player);
  };
  function Kn() {
    return Tn() ? { locked: !0, known: !0 } : null;
  }
  const fn = 3 * 6e4, Co = () => !!ot() && !!e.history && !(o != null && o.linked);
  async function Fr() {
    const x = o.address, B = ot(), { balance: m, nonce: T } = await e.chain.account(x), V = await e.history(x, !0);
    if (!V.ok) return null;
    const X = ce(), Le = yT({ self: x, balance: m, inbound: V.inbound, outgoing: V.outgoing, gift: { sender: B.treasury, payer: B.returnTo }, ...X ? { chosen: X } : {} });
    if (!Le.ok) return null;
    const pe = Le.parts.filter((kt) => kt.kind === "deposit"), je = X && pe.length ? [...Le.parts.filter((kt) => kt.kind !== "deposit"), { to: X, kind: "deposit", amount: pe.reduce((kt, It) => kt + It.amount, 0n), newest: Math.max(...pe.map((kt) => kt.newest)) }].sort((kt, It) => kt.newest - It.newest) : Le.parts, Ye = mT(je, Ac);
    return { balance: m, nonce: T, parts: je, steps: Ye.steps, tooSmall: Ye.tooSmall.length };
  }
  const ha = () => He ? { state: "unavailable" } : !_e || e.now() - _e.at > fn || i !== void 0 && i !== _e.balance ? { state: "none" } : _e.plan;
  function Nr() {
    if (!(t != null && t.enabled)) return "off";
    if (!t.here) return "elsewhere";
    const x = v();
    if (!I()) {
      if (!x) return "connect";
      if (!t.allowed) return "not-invited";
    }
    return o ? o.state === "unsupported" ? "unsupported" : o.state === "none" ? "intro" : D() ? "wrong-wallet" : o.state === "known" ? "locked" : !I() && o.linked !== x ? "link" : i === void 0 ? "loading" : i > cs && !o.backedUp ? "over" : i < Cn + qn(Qe()) ? Ht() ? "ready" : "fund" : "ready" : "loading";
  }
  const pa = () => {
    var x, B, m, T, V;
    return {
      step: Nr(),
      busy: d,
      message: y,
      error: L,
      notice: Lo(),
      gate: t,
      main: v(),
      mainConnected: !!e.main(),
      standIn: C(),
      listening: o == null ? void 0 : o.address,
      linked: o == null ? void 0 : o.linked,
      award: Ze(),
      unproven: !!(o != null && o.unproven),
      phrase: !!(o != null && o.hasBackup),
      backedUp: !!(o != null && o.backedUp),
      balance: i,
      balanceState: i === void 0 ? void 0 : ((X) => X === "over" && (o != null && o.backedUp) ? "ok" : X)(HL(i, Qe())),
      // backed up: over 1 STX reads as a healthy balance
      aboveTarget: i !== void 0 && i > cs && !!(o != null && o.backedUp),
      playsLeft: i === void 0 ? 0 : af(i, Qe()),
      allowance: i === void 0 ? cs : cf(i, BigInt(((x = ue()) == null ? void 0 : x.amount) ?? "0")),
      session: (o == null ? void 0 : o.session) ?? null,
      payingOn: Q(),
      entries: _(),
      depositTxid: ((B = ue()) == null ? void 0 : B.txid) ?? j,
      depositPending: ft(),
      arrival: ft() ? { since: ((m = ue()) == null ? void 0 : m.at) ?? (Xe == null ? void 0 : Xe.since) ?? e.now(), graceMs: Ru } : null,
      walletOutdated: be("like"),
      canAnother: !!o && !be("another"),
      canForget: !!o && !be("forget"),
      passkeyName: o == null ? void 0 : o.passkeyName,
      hadGift: o != null && o.address && (W == null ? void 0 : W.for) === o.address && W.ok ? !!W.info : null,
      linkedListening: Y && Y === v() ? M.map((X) => X.listening) : [],
      serverLinked: !!A && E === `${v()}:${o == null ? void 0 : o.address}`,
      stuck: Fn().length,
      armed: ae,
      queued: yn.length,
      solo: I(),
      returnTo: (T = Ge()) == null ? void 0 : T.to,
      returnToKind: (V = Ge()) == null ? void 0 : V.kind,
      funderState: (() => {
        const X = ke();
        return X ? X.ok ? X.funder ? "found" : "none" : "failed" : "unknown";
      })(),
      funderMultiple: (() => {
        const X = ke();
        return !!X && X.ok && X.distinct > 1;
      })(),
      walletCannotSolo: I() && be("standalone"),
      walletCannotMulti: be("multi"),
      others: ((o == null ? void 0 : o.others) ?? []).filter((X) => X !== v() && X !== (o == null ? void 0 : o.linked)),
      creditedTo: I() && (o != null && o.address) && (K == null ? void 0 : K.for) === o.address && K.main ? K.main : void 0,
      createdHere: !!(o != null && o.address) && e.store.get(ne("created", o.address)) === "1",
      brandNew: !!(o != null && o.address) && i === 0n && (z == null ? void 0 : z.for) === o.address && z.unused,
      gift: (() => {
        const X = ot();
        return X ? { player: X.player, from: X.from, source: X.source, amount: X.amount, ...X.drop !== void 0 ? { drop: X.drop } : {} } : null;
      })(),
      giftPlays: ot() ? Et() : 0,
      albumFromMain: Ht(),
      playCost: qn(Qe()),
      giftStop: $t(),
      albumLock: Kn(),
      returnPlan: ha(),
      slot: (o == null ? void 0 : o.state) === "unlocked" ? o.slot ?? 0 : 0,
      root: (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : void 0,
      walletCannotAlbums: be("slots"),
      likeFunds: (() => {
        var pe;
        const X = tt();
        if (!X || (o == null ? void 0 : o.state) !== "unlocked") return null;
        const Le = Ve();
        return { address: X, balance: Le, low: jt(Le), album: Te(), pending: !!ee(X), txid: (pe = ee(X)) == null ? void 0 : pe.txid, main: v() };
      })()
    };
  }, Lo = () => U ? U < 3 ? "Checking the network…" : "The network is slow to answer. Still trying: nothing is lost." : "", Ot = (x, B = "") => {
    y = x, L = B, e.changed();
  };
  async function wn(x, B) {
    if (!d) {
      d = x, L = "", e.changed();
      try {
        await B();
      } catch (m) {
        const T = m instanceof Error ? m.message : String(m);
        L = /Cancelled in the listening wallet/.test(T) ? "" : T, L || (y = "Not now. Nothing was signed.", Ee = !0);
      } finally {
        d = null, await _r(!0);
      }
    }
  }
  const ga = () => !!(t != null && t.enabled) && t.here && (I() || !!v() && t.allowed), ya = () => ga() && !D(), To = () => "This device's listening wallet belongs to another wallet. Connect that wallet to pay artists or like songs.", eo = () => {
    if (D()) throw new Error(To());
  };
  async function bn() {
    if (!ga()) throw new Error("Pay-per-play is not open to this wallet yet.");
    if (!(t != null && t.walletOrigin)) throw new Error("Pay-per-play is switched off right now.");
    return s ?? (s = await e.bridge(t.walletOrigin)), s;
  }
  const Yn = (x) => {
    const B = v();
    return x.request("listening.status", B ? { main: B } : void 0);
  };
  async function Br(x = !1) {
    o != null && o.address && (!x && e.now() - a < 3e4 || (i = await e.chain.balance(o.address), a = e.now(), await R(x)));
  }
  async function R(x = !1) {
    const B = tt();
    if (!(!Te() || !B || (o == null ? void 0 : o.state) !== "unlocked") && !(!x && (u == null ? void 0 : u.for) === B && e.now() - u.at < 3e4))
      try {
        u = { for: B, value: await e.chain.balance(B), at: e.now() };
      } catch {
      }
  }
  async function ht(x) {
    if ((Y !== x || e.now() - re >= 6e4) && (M = await e.links(x), Y = x, re = e.now()), (o == null ? void 0 : o.state) !== "unlocked" || o.linked === x) return;
    const B = `${x}:${o.address}`;
    E === B && A || (A = M.find((m) => m.listening === o.address) ?? null, E = B);
  }
  async function Xn() {
    const x = o == null ? void 0 : o.address;
    if (!I() || !x || o != null && o.linked || !e.funder || S || !i || i <= 0n) return;
    const B = ke(x);
    if (B != null && B.ok && B.funder) return;
    const m = B != null && B.ok ? 3e4 : Math.min(6e4 * 2 ** Math.max(0, P - 1), 30 * 6e4);
    if (!(F && F.for === x && e.now() - F.at < m)) {
      S = !0;
      try {
        F = { for: x, res: await e.funder(x), at: e.now() };
      } catch {
        F = { for: x, res: { ok: !1 }, at: e.now() };
      } finally {
        S = !1;
      }
      P = F.res.ok ? 0 : P + 1;
    }
  }
  async function Si() {
    const x = o == null ? void 0 : o.address;
    if (!(!I() || !x || o != null && o.linked || !e.mainOf || te) && !(K && K.for === x && (K.ok || e.now() - K.at < 6e4))) {
      te = !0;
      try {
        K = { for: x, main: await e.mainOf(x), ok: !0, at: e.now() };
      } catch {
        K = { for: x, main: null, ok: !1, at: e.now() };
      } finally {
        te = !1;
      }
    }
  }
  async function ma() {
    const x = o == null ? void 0 : o.address;
    if (!(!x || (o == null ? void 0 : o.state) !== "unlocked" || i !== 0n || (z == null ? void 0 : z.for) === x) && e.store.get(ne("created", x)) !== "1")
      try {
        z = { for: x, unused: await e.chain.confirmedNonce(x) === 0n };
      } catch {
      }
  }
  async function ys() {
    var V;
    const x = o == null ? void 0 : o.address;
    if (!x) return !1;
    let B, m = !1;
    const T = /* @__PURE__ */ new Map();
    for (const X of ve())
      try {
        const Le = await e.chain.transaction(X.txid);
        if (!Le) {
          if (q.add(X.txid), e.now() - X.created > 15 * 6e4 && !T.has(X.address) && T.set(X.address, await e.chain.confirmedNonce(X.address)), B = T.get(X.address), B !== void 0 && B > BigInt(X.nonce)) {
            O({ ...X, status: "failed", note: "nonce used by another transaction", raw: void 0 });
            continue;
          }
          if ((X.status === "unknown" || X.status === "signed") && X.raw)
            try {
              await e.chain.broadcast(X.raw, X.txid), O({ ...X, status: "pending" });
            } catch (je) {
              Ca(je) && O({ ...X, status: "failed", note: je.message, raw: void 0 });
            }
          continue;
        }
        q.delete(X.txid);
        const pe = String(Le.tx_status);
        if (pe === "success" && Le.canonical !== !1 && Le.is_unanchored === !1) {
          if (O({ ...X, status: "confirmed", confirmedAt: e.now(), actualFee: String(Le.fee_rate ?? X.fee), raw: void 0 }), m = !0, X.kind === "like" && (k = !0, X.status !== "confirmed" && typeof X.liked == "boolean"))
            try {
              (V = e.likeConfirmed) == null || V.call(e, X.song, X.liked);
            } catch {
            }
        } else pe.startsWith("abort_") || pe.startsWith("dropped_") ? O({ ...X, status: "failed", note: pe, raw: void 0 }) : X.status !== "pending" && O({ ...X, status: "pending" });
      } catch {
      }
    for (const X of Te() ? [x, tt()] : [x]) {
      const Le = ee(X);
      if (Le)
        try {
          const pe = await e.chain.transaction(Le.txid), je = String((pe == null ? void 0 : pe.tx_status) ?? "");
          (je === "success" && pe.is_unanchored === !1 || je.startsWith("abort_") || je.startsWith("dropped_") || !pe && e.now() - Le.at > 2 * 36e5) && (we(null, X), je === "success" && ut(2e4), a = -1 / 0, u = null, /on its way/i.test(y) && (y = ""));
        } catch {
        }
    }
    return m;
  }
  async function _r(x = !1) {
    var B;
    try {
      const m = v();
      if ((x || !t || r !== m || e.now() - n > 3e5) && (t = await e.config(m), n = e.now(), r = m), !t.enabled || !t.here || !I() && (!m || !t.allowed)) {
        s && (o != null && o.session) && await s.request("listening.stop").catch(() => {
        }), ae && ki(), e.changed();
        return;
      }
      await bn(), o = await Yn(s), D() && o.state === "unlocked" && (Nn(), await s.request("listening.lock").catch(() => {
      }), i = void 0, o = await Yn(s)), m && t.allowed && await ht(m), (o == null ? void 0 : o.state) !== "unlocked" && Jo.clear(), await ms().catch(() => {
      }), await Br(x), await Xn(), await Si(), await ma(), await Ke(), await xe(), await ys() && await Br(!0), await R(), await yc(), U = 0;
    } catch {
      U++;
    }
    if (Nr() === "locked" ? Zo() : ae && ki(), k) {
      k = !1;
      try {
        (B = e.likesChanged) == null || B.call(e);
      } catch {
      }
    }
    e.changed(), yn.length && !po && yo();
  }
  const No = (x) => ne("backup-sent", x), Jo = /* @__PURE__ */ new Map(), xi = 10 * 6e4;
  async function ms() {
    if (!e.backups || (o == null ? void 0 : o.state) !== "unlocked" || !o.hasBackup || be("backupProof") || !s) return;
    const x = o.root ?? o.address;
    if (x) {
      if (o.backedUp) {
        if (e.store.get(No(x)) === "1") return;
        await e.backups.save(await s.request("listening.backupProof")), e.store.set(No(x), "1");
        return;
      }
      if (!(e.now() - (Jo.get(x) ?? -1 / 0) < xi)) {
        Jo.set(x, e.now());
        try {
          const B = await e.backups.get(x);
          if (!B) return;
          await s.request("listening.restoreBackup", B), o = await Yn(s), o.backedUp && (e.store.set(No(x), "1"), y = "Your 24 backup words were checked on another device ✓ This player can hold more than 1 STX here too.");
        } catch (B) {
          throw Jo.delete(x), B;
        }
      }
    }
  }
  async function gc(x) {
    const B = o == null ? void 0 : o.root;
    if (!B || o != null && o.slot || !(o != null && o.address) || be("slots")) return;
    const m = Number(e.store.get(ne("slot", B)));
    if (!(!Number.isSafeInteger(m) || m < 1))
      try {
        const { balance: T } = await e.chain.account(o.address);
        if (T >= Cn + qn(Qe())) return;
        await x.request("listening.openSlot", { slot: m }), o = await Yn(x), i = void 0, a = -1 / 0;
      } catch {
      }
  }
  async function Bo(x, B) {
    var X;
    eo();
    const m = !(o != null && o.address) || Q(o.address), T = o != null && o.linked ? (X = e.nameOf) == null ? void 0 : X.call(e, o.linked) : void 0;
    await x.request("listening.unlock", { mode: "unlock", terms: m ? xt() : void 0, anyPasskey: B, ...v() ? { main: v() } : {}, ...T ? { label: T } : {} }), o = await Yn(x), m && (Q(o.address) ? await to() : await x.request("listening.stop")), await gc(x), Ot(m ? "Unlocked ✓" : "Unlocked ✓ Paying is off.");
    const V = b;
    b = null, V && e.now() - V.at < 12e4 && setTimeout(() => void _r(!0).then(() => Qn(V)), 0);
  }
  function Zo() {
    ae || d || Ee || Ce >= 3 || !s || !(o != null && o.address) || (ae = !0, pt = (async () => {
      try {
        await Bo(s, !1), Ce = 0;
      } catch (x) {
        const B = x instanceof Error ? x.message : String(x);
        /Cancelled in the listening wallet/.test(B) ? Ne || (Ee = !0, Ot("Not now. Nothing was signed.")) : /did not answer/.test(B) ? await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
        })) : (Ce++, L = B);
      } finally {
        ae = !1;
        const x = Ne;
        Ne = null, x ? await x() : await _r(!0);
      }
    })());
  }
  async function ki(x) {
    ae && (Ne = async () => {
    }, await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
    })), await pt), x && await x(), e.changed();
  }
  const xt = () => ({
    fee: Qe().toString(),
    maxPlays: t.limits.maxSessionPlays,
    budget: cs.toString(),
    expires: e.now() + t.limits.sessionHours * 36e5
  });
  async function to() {
    if (!(o != null && o.address)) return !1;
    if (H || (H = await e.tabLock(o.address)), !H)
      throw await (s == null ? void 0 : s.request("listening.stop").catch(() => {
      })), new Error("Pay-per-play is already running in another tab. Listen from that tab.");
    return !0;
  }
  async function ws(x, B) {
    const m = o.address, { balance: T, nonce: V } = B ?? await e.chain.account(m);
    i = T;
    const X = await s.request("listening.prepareReturn", {
      mode: x.mode,
      balance: T.toString(),
      nonce: V.toString(),
      fee: Ac.toString(),
      ...x.amount !== void 0 ? { amount: x.amount.toString() } : {},
      ...x.linked ? {} : { destination: x.to }
    });
    if (X.recipient !== x.to) throw new Error("Return destination does not match what you approved. Nothing was sent.");
    const Le = x.mode === "amount" ? x.amount : x.mode === "all" ? T - Ac : T - cs - Ac, pe = ti(X.raw);
    if (Or(pe.payload.recipient).value !== x.to || String(pe.payload.amount) !== X.amount || Le !== void 0 && X.amount !== Le.toString())
      throw new Error("Signed return does not match what you approved. Nothing was sent.");
    const je = {
      id: df(),
      address: m,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: X.recipient,
      amount: X.amount,
      fee: X.fee,
      nonce: V.toString(),
      created: e.now(),
      status: "signed",
      raw: X.raw,
      txid: X.txid
    };
    e.validate(je), O(je);
    try {
      await e.chain.broadcast(X.raw, X.txid), O({ ...je, status: "pending" });
    } catch (Ye) {
      throw O({ ...je, status: "unknown", note: Ye.message }), Ye;
    }
    return X;
  }
  const fo = kd, jr = Ac;
  async function ho(x, B, m) {
    if ((o == null ? void 0 : o.state) !== "unlocked" || !o.address) throw new Error("Unlock the listening wallet first.");
    if (be("slots") || be("move")) throw new Error("The listening wallet box needs an update before it can move funds. Try again shortly.");
    const T = o.slot ?? 0;
    if (x === B || ![x, B].includes(T) || ![x, B].includes(0)) throw new Error("Funds move between My player and the open album only.");
    const V = o.root ?? o.address, X = x === 0 ? V : o.address, Le = B === 0 ? V : o.address, { balance: pe, nonce: je } = await e.chain.account(X);
    if (pe < m + jr + Cn) throw new Error(x === 0 ? "My player does not hold enough for that. Add STX to it first." : "This album does not hold enough to move.");
    const Ye = await s.request("listening.signMove", { from: x, to: B, amount: m.toString(), fee: jr.toString(), nonce: je.toString(), balance: pe.toString() }), kt = ti(Ye.raw);
    if (Ye.from !== X || Ye.to !== Le || Ye.amount !== m.toString() || Or(kt.payload.recipient).value !== Le || String(kt.payload.amount) !== m.toString())
      throw new Error("Signed move does not match what was asked. Nothing was sent.");
    const It = {
      id: df(),
      address: X,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: Le,
      amount: Ye.amount,
      fee: Ye.fee,
      nonce: je.toString(),
      created: e.now(),
      status: "signed",
      raw: Ye.raw,
      txid: Ye.txid
    };
    e.validate(It), O(It);
    try {
      await e.chain.broadcast(Ye.raw, Ye.txid), O({ ...It, status: "pending" });
    } catch (Bn) {
      throw O({ ...It, status: "unknown", note: Bn.message }), Bn;
    }
    return we({ txid: Ye.txid, amount: Ye.amount, at: e.now() }, Le), Le === V && V !== o.address ? u = null : a = -1 / 0, Ye;
  }
  let ur = !1;
  const Qo = /* @__PURE__ */ new Map(), bs = (x) => ne("float", x);
  async function yc() {
    if (ur || (o == null ? void 0 : o.state) !== "unlocked" || !Te() || be("move") || be("rootLike") || !o.address) return;
    const x = o.address;
    if (e.store.get(bs(x)) === "1") return;
    const B = ot();
    if (!(B != null && B.player) || B.state !== "arrived") return;
    const m = Ve();
    if (m === void 0 || i === void 0) return;
    if (!jt(m)) {
      e.store.set(bs(x), "1");
      return;
    }
    if (ee(tt()) || es() || ve().length || i < fo * 4n + Cn + jr) return;
    const T = Qo.get(x);
    if (!(T && (T.n >= 3 || e.now() - T.at < 5 * 6e4))) {
      ur = !0, Qo.set(x, { n: ((T == null ? void 0 : T.n) ?? 0) + 1, at: e.now() });
      try {
        await ho(o.slot ?? 0, 0, fo), e.store.set(bs(x), "1");
      } catch (V) {
        console.warn("[radio] likes float not sent yet", V);
      } finally {
        ur = !1;
      }
    }
  }
  async function mc(x) {
    if (Se().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
    if (be("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
    const B = await Fr().catch(() => null);
    if (!B)
      throw _e = null, He = !0, new Error("Could not check where the funds came from right now. Nothing was sent. Try again shortly.");
    He = !1, i = B.balance;
    const m = { balance: B.balance, nonce: B.nonce };
    if (x === "excess") {
      const pe = xm(B.parts) ?? ce();
      if (!pe) throw new Error("Choose where to send the excess first.");
      await ws({ mode: "excess", to: pe, linked: !1 }, m), _e = null, Ot("Excess returned ✓ Switch paying back on to continue.");
      return;
    }
    const T = B.steps;
    if (!T.length) throw new Error("What is left is too small to return: the network fee would take all of it.");
    if (!(!!_e && _e.balance === B.balance && e.now() - _e.at <= fn && _e.steps.length === T.length && _e.steps.every((pe, je) => pe.to === T[je].to && pe.mode === T[je].mode && pe.send === T[je].send))) {
      _e = {
        at: e.now(),
        balance: B.balance,
        steps: T,
        parts: B.parts,
        plan: { state: "ready", steps: T.map((pe) => ({ to: pe.to, kind: pe.kind, send: pe.send.toString() })), kept: B.tooSmall, excess: xm(B.parts) }
      }, Ot(T.length > 1 ? `This goes back in ${T.length} parts, each to whoever it came from. Check below, then confirm.` : "Check where it goes, then confirm.");
      return;
    }
    const X = T[0], Le = X.to ?? ce();
    if (!Le) throw new Error("Choose where to send the rest first.");
    if (X.mode === "amount" && be("partial")) throw new Error("The listening wallet box needs an update before it can return in parts. Try again shortly.");
    await ws({ mode: X.mode, to: Le, linked: !1, ...X.mode === "amount" ? { amount: X.send } : {} }, m), _e = null, T.length === 1 ? (oe(!1), Ot("Returned ✓ Paying is off.")) : Ot(`Returned ✓ ${T.length - 1} more ${T.length === 2 ? "part" : "parts"} to go. Return again once this one confirms.`);
  }
  async function xr() {
    if (!(o != null && o.unproven)) return;
    const x = await bn();
    await x.request("listening.prove"), o = await Yn(x);
  }
  const kr = {
    forceRefresh: () => _r(!0),
    /**
     * Use this device's listening wallet for `main` without connecting that Stacks wallet (the connect pop-up's
     * "Xtrata Music Wallet · jim.btc"). `null` goes back to asking for a Stacks wallet. Ignored while one is connected.
     */
    useLinked: async (x) => {
      if (!e.main() && !(x !== null && !jn(x))) {
        if (x === C()) return _r(!0);
        e.store.set(le, x ?? ""), L = "", y = "", i = void 0, a = -1 / 0, u = null, await _r(!0);
      }
    },
    /**
     * Remove the open player from this device (the wallet box asks in its own panel; the passkey is not touched). Only
     * the listener's own player, only when it is empty and nothing is on its way: checked here as well as on the page.
     */
    forget: () => wn("Check the listening wallet…", async () => {
      const x = await bn();
      if (be("forget")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if ((o == null ? void 0 : o.state) !== "unlocked" || (o.slot ?? 0) !== 0) throw new Error("Unlock your own player first.");
      if (i === void 0) throw new Error("Could not read what this player holds. Nothing was removed.");
      if (i > BigInt((t == null ? void 0 : t.limits.returnFee) ?? "3000")) throw new Error("Empty this player first. Nothing was removed.");
      if (Se().length) throw new Error("Wait for the pending payment to confirm. Nothing was removed.");
      Nn(), await x.request("listening.forget"), i = void 0, o = await Yn(x), oe(!1), Ot("Removed from this device ✓");
    }),
    /** `quick`: a free starter player is being claimed, so the wallet box may put off its second passkey check. */
    create: (x) => wn("Waiting for your passkey…", async () => {
      const B = await bn(), m = !!(x != null && x.another) && !e.main() && !be("another");
      m && (o == null ? void 0 : o.state) === "unlocked" && await B.request("listening.lock"), await B.request("listening.unlock", { mode: "create", terms: xt(), ...e.main() ? { main: e.main() } : {}, ...x != null && x.quick && !e.main() ? { quick: !0 } : {}, ...m ? { another: !0 } : {} }), o = await Yn(B), o.address && e.store.set(ne("created", o.address), "1"), oe(!0), Ot(I() ? "Wallet created ✓ Next: add 1 STX." : "Wallet created ✓ Next: link it."), await to();
    }),
    /**
     * A gift funded this wallet (the server sent it from the gift treasury): tracked exactly like a
     * deposit, so the panel says it is on its way and paying starts by itself once it confirms.
     */
    /** The intro song has started for someone claiming a new player: its play waits for the plays to land (30 minutes at most). */
    holdFirstPlay: () => {
      Ai = e.now() + vi;
    },
    /** A gift claim started (true) or stopped for good (false): the plays are expected, so nothing reads as empty meanwhile. */
    giftClaiming: (x) => {
      x ? ut() : Xe = null, e.changed();
    },
    giftSent: (x, B) => {
      !(o != null && o.address) || ue() || (we({ txid: x, amount: B.toString(), at: e.now() }), a = -1 / 0, W = null, he && (he = { ...he, at: -1 / 0 }), Ot("🎁 Gift on its way ✓ Usually arrives in a few minutes."));
    },
    /**
     * Albums live in numbered wallets of the open passkey. `bindAlbum` proves a number belongs to the passkey (both
     * signatures, no popup) so the server can credit its plays to this listener; the gift claim carries the proof.
     */
    bindAlbum: async (x) => {
      if (eo(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (be("slots")) throw new Error("The listening wallet box needs an update before it can hold albums. Try again shortly.");
      return (await bn()).request("listening.bindSlot", { slot: x, issued: e.now() });
    },
    /** An album's gift was sent to its wallet (the server sent it from the gift treasury): track it, and open the album. */
    albumArriving: async (x, B, m, T) => {
      we({ txid: m, amount: T.toString(), at: e.now() }, B), W = null, await kr.openAlbum(x), Ot("🎁 Album on its way ✓ Usually arrives in a few minutes.");
    },
    /** Make a numbered wallet the open one (0 = the listener's own). Plays, funds and the heart's album follow it. */
    openAlbum: (x) => wn("Opening…", async () => {
      if (eo(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (be("slots")) throw new Error("The listening wallet box needs an update before it can open albums. Try again shortly.");
      if (f || l || g) throw new Error("Still sending a payment. Open the album again in a moment.");
      if ((o.slot ?? 0) === x) return;
      Nn(), await s.request("listening.openSlot", { slot: x }), o = await Yn(s), i = void 0, a = -1 / 0, _e = null, He = !1;
      const B = o.root;
      B && x > 0 && e.store.set(ne("slot", B), String(x)), Ot(x === 0 ? "My player ✓" : "Album opened ✓");
    }),
    unlock: (x = !1) => {
      const B = () => wn("Waiting for your passkey…", async () => Bo(await bn(), x));
      return ae ? x ? be("cancel") ? (Ot("Tap Cancel in the listening wallet box first, then choose a different wallet."), Promise.resolve()) : ki(async () => {
        (Nr() === "locked" || Nr() === "intro") && await B();
      }) : pt : B();
    },
    link: () => wn("Sign in your wallet…", async () => {
      eo();
      const x = e.main();
      if (!x || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      const B = (await e.links(x)).find((m) => m.listening === o.address);
      if (B)
        await s.request("listening.link", { main: x, issued: B.issued, mainSignature: B.mainSignature });
      else {
        const m = { main: x, listening: o.address, issued: e.now() }, T = await e.signWithMain(x, BL(m)), V = await s.request("listening.link", { main: x, issued: m.issued, mainSignature: T });
        await e.saveLink({ ...m, mainSignature: T, listeningSignature: V.listeningSignature }), re = -1 / 0;
      }
      Ot("Linked ✓");
    }),
    /**
     * Before the listener adds anything of their own: a starter player whose passkey was checked once gets its second
     * check now. Resolves true once the wallet is proven (or always was); false if the check failed or was closed.
     */
    prove: async () => o != null && o.unproven ? (await wn("One more passkey check…", xr), !(o != null && o.unproven)) : !0,
    deposit: () => wn("Approve the deposit in your wallet…", async () => {
      eo(), await xr();
      const x = e.main();
      if (!x || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      if (ue()) throw new Error("A deposit is still confirming. Wait for it before adding more.");
      if (Je()) throw new Error("Your plays are still arriving. There is nothing to add: wait for them, and add STX only once they are used up.");
      await Br(!0);
      const B = cf(i ?? 0n);
      if (B <= 0n) throw new Error("This wallet already holds 1 STX. No deposit needed.");
      j = await e.deposit(x, o.address, B), j && we({ txid: j, amount: B.toString(), at: e.now() }), Ot("Deposit sent ✓ Usually confirms in a few minutes.");
    }),
    /**
     * Top up the main listener wallet (the one that signs every like) from the connected main wallet. Works whichever
     * album is open; with the main listener wallet open it is the same deposit as `deposit`.
     */
    topUpLikes: () => wn("Approve the top-up in your wallet…", async () => {
      eo(), await xr();
      const x = e.main(), B = tt();
      if (!x || !B) throw new Error("Connect your main wallet first, or send STX to the address shown.");
      if (ee(B)) throw new Error("A top-up is still confirming. Wait for it before adding more.");
      const m = await e.chain.balance(B);
      Te() ? u = { for: B, value: m, at: e.now() } : (i = m, a = e.now());
      const T = cf(m);
      if (T <= 0n) throw new Error("Your main listener wallet already holds 1 STX. No top-up needed.");
      const V = await e.deposit(x, B, T);
      V && we({ txid: V, amount: T.toString(), at: e.now() }, B), Ot("Top-up sent ✓ Likes carry on once it confirms, usually a few minutes.");
    }),
    /** Add plays to the open album from My player (the first wallet). One of `TOP_UP_PLAYS`. */
    topUpAlbum: (x) => wn("Adding plays…", async () => {
      if (eo(), !Te()) throw new Error("Open the album you want to add plays to first.");
      if (!pu.includes(x)) throw new Error("Choose one of the amounts offered.");
      const B = wT(x, Qe());
      if (f || l || g) throw new Error("Still sending a payment. Try again in a moment.");
      if (ve().length || ue()) throw new Error("Wait for the pending payment to confirm, then add more.");
      await ho(0, o.slot ?? 0, B), Ot("Plays added ✓ They arrive in a few minutes.");
    }),
    switchOn: () => wn("Confirm in the listening wallet…", async () => {
      if (!ya()) throw new Error("Connect your wallet first.");
      await to(), await s.request("listening.approveSession", xt()), oe(!0), Ot("Paying is on ✓");
    }),
    /** Give up on payments the chain has never seen after 30 minutes. Their signed bytes are discarded. */
    clearStuck: () => wn("Clearing…", async () => {
      for (const x of Fn())
        await e.chain.transaction(x.txid) || O({ ...x, status: "failed", note: "never seen on-chain; cleared by listener", raw: void 0 });
      Ot("Cleared ✓");
    }),
    switchOff: () => wn("Switching off…", async () => {
      Nn(), await (s == null ? void 0 : s.request("listening.stop")), oe(!1), Ot("Music support is off. Playback is paused.");
    }),
    /**
     * Write down the backup words. The wallet box shows them and asks three back; this page never sees a word, only
     * that it was done. For a player that has a phrase, while it is open.
     */
    backup: () => wn("Showing your backup words in the box…", async () => {
      if (!(o != null && o.hasBackup)) throw new Error("This player was made before backup words existed, so it has none.");
      const x = await bn(), B = await x.request("listening.backup");
      o = await Yn(x);
      const m = o.root ?? o.address;
      B != null && B.proof && m && e.backups && await e.backups.save(B.proof).then(() => e.store.set(No(m), "1"), () => {
      }), Ot("Backed up ✓ Keep those 24 words somewhere safe and private.");
    }),
    /**
     * The open player signs a request about the albums it keeps (releases.ts). No panel: it is a structured message
     * that can move nothing. Rejects when the player is locked or the wallet box is too old.
     */
    signShelf: async (x, B) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first.");
      if (be("shelf")) throw new Error("The listening wallet box needs an update before it can keep albums. Try again shortly.");
      return (await bn()).request("listening.signShelf", { action: x, ...B ? { release: B } : {} });
    },
    /**
     * The player's own wallet signs an edition, or new sale terms for one (claude/editions-design.md). The box shows
     * what is signed in its own panel and the listener confirms it there. Signatures only: nothing is spent or moved.
     */
    signEdition: async (x, B, m) => {
      var V, X;
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (be("edition")) throw new Error("The listening wallet box needs an update before it can sign editions. Try again shortly.");
      if (m.plays && m.plays !== "0" && be("playsIncluded")) throw new Error("The listening wallet box needs an update before it can include plays. Try again shortly.");
      const T = B ?? {};
      if (((V = T.notes) != null && V.liner || (X = T.songNotes) != null && X.length || T.humanMade) && be("editionWords")) throw new Error("The listening wallet box needs an update before it can print words or “human made” into an edition. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", L = "", e.changed();
      try {
        return await (await bn()).request("listening.signEdition", { mode: x, content: B, terms: m });
      } finally {
        d = null, e.changed();
      }
    },
    /** A statement about an edition this player made: "human made" (once, for good) or its shop note. Shown in the box first. */
    signEditionStatement: async (x, B, m) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (be("editionWords")) throw new Error("The listening wallet box needs an update before it can sign this. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", L = "", e.changed();
      try {
        return await (await bn()).request("listening.signEditionStatement", { kind: x, content: B, ...m !== void 0 ? { note: m } : {} });
      } finally {
        d = null, e.changed();
      }
    },
    /** Whether this box can sign for the wallets under the player (claude/listener-umbrella-plan.md). */
    canListener: () => (o == null ? void 0 : o.state) === "unlocked" && !be("listener"),
    /** The player's side of a statement about a Stacks wallet under it. Shown in the box first; moves nothing. */
    signListener: async (x, B, m, T) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (be("listener")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", L = "", e.changed();
      try {
        return await (await bn()).request("listening.signListener", { action: x, wallet: B, ...m ? { name: m } : {}, ...T !== void 0 ? { issued: T } : {} });
      } finally {
        d = null, e.changed();
      }
    },
    /** Whether this box can sign an album made from the wallets under the player (stage 3). */
    canCompile: () => (o == null ? void 0 : o.state) === "unlocked" && !be("compilation"),
    /** An album made from songs the wallets under this player hold, signed by the player. Shown in the box first. */
    signCompilation: async (x, B) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (be("compilation")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", L = "", e.changed();
      try {
        return await (await bn()).request("listening.signCompilation", { definition: x, ...B ? { wallets: B } : {} });
      } finally {
        d = null, e.changed();
      }
    },
    /** The player's own signed read of the wallets under it (no panel). */
    listenerRead: async () => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first.");
      if (be("listener")) throw new Error("The listening wallet box needs an update first.");
      return (await bn()).request("listening.listenerRead");
    },
    /** Ask again where the player's record stands, and what name it would carry (after linking a wallet, say). */
    awardRefresh: async () => {
      Vt = null, await xe(!0), e.changed();
    },
    /**
     * Claim the player's Music Hero record. The server signs the record (with the name, or the address alone); the
     * wallet box reads it, shows it and signs the claim; this page sends it. The player pays the network fee only.
     */
    claimAward: (x) => wn("Confirm in the listening wallet…", async () => {
      var je, Ye, kt, It;
      const B = lt();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !B) throw new Error("Unlock your player first.");
      if (!e.awardNote) throw new Error("Awards are not available here.");
      if (be("award")) throw new Error("The listening wallet box needs an update before it can claim a record. Try again shortly.");
      if (fe(B)) throw new Error("Your claim is already on its way. It usually confirms in a minute or two.");
      if (f || l || g || ve().length) throw new Error("A payment is still confirming. Claim as soon as it has.");
      await to();
      const m = await e.awardNote(B, x), { balance: T, nonce: V } = await e.chain.account(B);
      if (T < $a) throw new Error("Your player needs a little STX for the network fee to claim. Add plays first.");
      const Le = await (await bn()).request("listening.signAward", {
        cls: m.cls,
        number: m.number,
        plays: m.plays,
        record: m.record,
        signature: m.signature,
        fee: $a.toString(),
        nonce: V.toString(),
        balance: T.toString()
      }), pe = ti(Le.raw);
      if (Le.hero !== B || Le.number !== m.number || ((Ye = (je = pe.payload) == null ? void 0 : je.functionName) == null ? void 0 : Ye.content) !== "claim" || ((It = (kt = pe.payload) == null ? void 0 : kt.contractName) == null ? void 0 : It.content) !== tT.split(".")[1])
        throw new Error("The signed claim does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(Le.raw, Le.txid), e.store.set(dn(B), JSON.stringify({ txid: Le.txid, at: e.now() })), a = -1 / 0, he && (he = { ...he, at: -1 / 0 }), Ot("Record claimed ✓ It is being made now: about a minute.");
    }),
    /**
     * Send the player's claimed record to another address. The wallet box shows the inscription and the full address
     * and the listener confirms there; the transaction can move that one inscription and nothing else.
     */
    sendAward: (x) => wn("Confirm in the listening wallet…", async () => {
      var Ye, kt, It;
      const B = lt(), m = Ze();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !B) throw new Error("Unlock your player first.");
      if ((m == null ? void 0 : m.state) !== "claimed" || m.inscription === void 0) throw new Error("There is no record to send yet.");
      if (m.holds === !1) throw new Error("This record has already been sent.");
      if (m.holds !== !0) throw new Error("Could not check that your player still holds the record. Try again shortly.");
      if (J(B)) throw new Error("Your record is already on its way.");
      const T = x.trim();
      if (!jn(T)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (T === B) throw new Error("That is your player itself. Enter the address to send it to.");
      if (be("sendRecord")) throw new Error("The listening wallet box needs an update before it can send a record. Try again shortly.");
      if (f || l || g || ve().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await to();
      const { balance: V, nonce: X } = await e.chain.account(B);
      if (V < $a) throw new Error("Your player needs a little STX for the network fee. Add plays first.");
      const pe = await (await bn()).request("listening.signSendRecord", { inscription: m.inscription, recipient: T, fee: $a.toString(), nonce: X.toString(), balance: V.toString() }), je = ti(pe.raw);
      if (pe.from !== B || pe.recipient !== T || pe.inscription !== m.inscription || ((kt = (Ye = je.payload) == null ? void 0 : Ye.functionName) == null ? void 0 : kt.content) !== "transfer" || Or((It = je.payload.functionArgs) == null ? void 0 : It[2]).value !== T)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(pe.raw, pe.txid), e.store.set($(B), JSON.stringify({ txid: pe.txid, at: e.now() })), a = -1 / 0, he && (he = { ...he, at: -1 / 0 }), Ot("Record sent ✓ It arrives in a minute or two.");
    }),
    /**
     * Send one inscription this player holds (a song, a cover, its record) to another address, as when moving to a new
     * player (claude/player-migration-plan.md). The wallet box shows the number and the FULL address and the listener
     * confirms there; the transaction can move that one inscription and nothing else, and the network refuses it if the
     * player does not hold it. Signed as the passkey's own wallet.
     */
    sendInscription: (x, B) => wn("Confirm in the listening wallet…", async () => {
      var kt, It, Bn, Sn;
      const m = lt();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !m) throw new Error("Unlock your player first.");
      if (!Number.isSafeInteger(x) || x < 0) throw new Error("That cannot be sent.");
      if (Z(m)[String(x)]) throw new Error("That is already on its way.");
      const T = String(B ?? "").trim();
      if (!jn(T)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (T === m) throw new Error("That is your player itself. Enter the address to send it to.");
      if (be("sendRecord")) throw new Error("The listening wallet box needs an update before it can send this. Try again shortly.");
      if (f || l || g || ve().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await to();
      const { balance: V, nonce: X } = await e.chain.account(m);
      if (V < $a) throw new Error("Your player needs a little STX for the network fee.");
      const pe = await (await bn()).request("listening.signSendRecord", { inscription: x, recipient: T, fee: $a.toString(), nonce: X.toString(), balance: V.toString() }), je = ti(pe.raw);
      if (pe.from !== m || pe.recipient !== T || pe.inscription !== x || ((It = (kt = je.payload) == null ? void 0 : kt.functionName) == null ? void 0 : It.content) !== "transfer" || Or((Bn = je.payload.functionArgs) == null ? void 0 : Bn[0]).value !== String(x) || Or((Sn = je.payload.functionArgs) == null ? void 0 : Sn[2]).value !== T)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(pe.raw, pe.txid), e.store.set(ie(m), JSON.stringify({ ...Z(m), [String(x)]: { txid: pe.txid, at: e.now(), to: T } }));
      const Ye = Ze();
      (Ye == null ? void 0 : Ye.state) === "claimed" && Ye.inscription === x && (e.store.set($(m), JSON.stringify({ txid: pe.txid, at: e.now() })), he && (he = { ...he, at: -1 / 0 })), a = -1 / 0, Ot(`#${x} sent ✓ It arrives in a minute or two.`);
    }),
    /**
     * Buy an edition with the player's own STX (claude/radio-pay-from-player.md). The wallet box shows the artist's full
     * address, the amounts and the fee, and signs a transaction that can move exactly the price. Paid by the passkey's own
     * wallet ("My player"), whichever album is open. Resolves with the txid, or rejects with why it cannot (not enough in
     * the player, a payment still confirming, an older box). Not a task: the shop shows its own progress.
     */
    payFromPlayer: async (x, B) => {
      var X, Le, pe, je, Ye;
      const m = lt();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !m) throw new Error("Unlock your player first (under You).");
      if (be("payFromPlayer")) throw new Error("The listening wallet box needs an update before your player can buy albums. Try again shortly, or pay from a Stacks wallet.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      if (f || l || g || ve().length) throw new Error("A payment is still confirming. Buy as soon as it has.");
      const T = BigInt(x.amount), V = x.split ? vm : km;
      d = "Confirm in the listening wallet…", L = "", e.changed();
      try {
        await to();
        const { balance: kt, nonce: It } = await e.chain.account(m);
        if (kt < T + V) {
          const ba = (vd) => io(vd).replace(/\.?0+$/, "");
          throw new Error(`Your player has ${ba(kt)} STX: this costs ${ba(T)} STX plus a ${ba(V)} STX network fee. Add plays under You, or pay from a Stacks wallet.`);
        }
        const Sn = await (await bn()).request("listening.signPurchase", {
          order: x.order,
          ...B ? { title: B } : {},
          to: x.to,
          amount: x.amount,
          memo: x.memo,
          ...x.split ? { split: x.split } : {},
          fee: V.toString(),
          nonce: It.toString(),
          balance: kt.toString()
        }), vr = ti(Sn.raw), $i = Sn.from === m && Sn.to === x.to && Sn.amount === x.amount, xs = x.split ? ((Le = (X = vr.payload) == null ? void 0 : X.functionName) == null ? void 0 : Le.content) === "send-many" && `${ii(vr.payload.contractAddress)}.${(pe = vr.payload.contractName) == null ? void 0 : pe.content}` === x.split.contract : Or((je = vr.payload) == null ? void 0 : je.recipient).value === x.to && String((Ye = vr.payload) == null ? void 0 : Ye.amount) === x.amount;
        if (!$i || !xs) throw new Error("The signed payment does not match the order. Nothing was paid.");
        return await e.chain.broadcast(Sn.raw, Sn.txid), a = -1 / 0, Sn.txid;
      } finally {
        d = null, e.changed();
      }
    },
    /** The player's own balance (the wallet that buys), when known; and whether its wallet box can buy at all. */
    ownBalance: () => Ve(),
    canPayFromPlayer: () => (o == null ? void 0 : o.state) === "unlocked" && !!lt() && !be("payFromPlayer"),
    purchaseFee: (x) => x ? vm : km,
    /** What this player sent on in the last day (by inscription number): where, and its transaction. */
    sentInscriptions: () => {
      const x = lt();
      return x ? Z(x) : {};
    },
    /**
     * The open player signs a gift of its copy of an edition to another player (the server moves the copy). The wallet
     * box shows the FULL recipient and the listener confirms there. A signature, never a transaction: no money moves.
     */
    signGive: async (x, B, m = {}) => {
      var X;
      const T = lt();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !T) throw new Error("Unlock your player first.");
      if (be("give")) throw new Error("The listening wallet box needs an update before it can give a copy. Try again shortly.");
      const V = String(B ?? "").trim();
      if (!jn(V)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (V === T) throw new Error("That is your player itself. Enter the player to give it to.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", L = "", e.changed();
      try {
        const pe = await (await bn()).request("listening.signGive", { release: x, to: V, ...m });
        if (((X = pe == null ? void 0 : pe.request) == null ? void 0 : X.release) !== x || pe.request.to !== V || pe.request.from !== T) throw new Error("The signed gift does not match what was asked. Nothing was given.");
        return pe;
      } finally {
        d = null, e.changed();
      }
    },
    lock: () => wn("Locking…", async () => {
      Nn(), await (s == null ? void 0 : s.request("listening.lock")), i = void 0, Ot("Locked ✓");
    }),
    /** Passkey-only: send returns to this address instead of the funder. Public data, kept on this device. */
    setReturnAddress: (x) => {
      const B = String(x ?? "").trim();
      if (!(o != null && o.address)) return Ot("", "Unlock the listening wallet first.");
      if (!jn(B)) return Ot("", "Enter a standard mainnet address (it starts with SP).");
      if (B === o.address) return Ot("", "That is this listening wallet itself. Enter a different address.");
      e.store.set(se(o.address), B), Ot("Returns will go to that address. You confirm it in the listening wallet before anything is sent.");
    },
    clearReturnAddress: () => {
      o != null && o.address && e.store.set(se(o.address), ""), e.changed();
    },
    returnFunds: (x) => wn("Check the return in the listening wallet…", async () => {
      if (!ya()) throw new Error("Connect your wallet first.");
      if (!(o != null && o.address)) throw new Error("Unlock the listening wallet first.");
      if (Co()) return mc(x);
      const B = Ge();
      if (!B) throw new Error(I() ? "Choose where to send the funds first." : "Link your main wallet first.");
      if (B.kind !== "linked" && be("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
      if (Se().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
      await ws({ mode: x, to: B.to, linked: B.kind === "linked" }), x === "all" && oe(!1), Ot(x === "all" ? B.kind === "linked" ? "Returned to your wallet ✓ Paying is off." : "Returned ✓ Paying is off." : "Excess returned ✓ Switch paying back on to continue.");
    })
  }, yn = [], dr = 10, vi = 30 * 6e4;
  let po = !1, Ai = 0;
  const go = (x) => e.now() < Ai && (x === "intro" || x === "locked" || x === "link" || x === "fund" && ft()), es = () => f || !!d || l || g, Nn = () => {
    yn.length && (yn.length = 0, e.changed());
  };
  async function Ei(x) {
    if (!yn.some((B) => B.id === x.id) && !_().some((B) => B.id === x.id) && (yn.push({ ...x, at: e.now() }), yn.length > dr && yn.shift()), es() || Se().length) {
      const B = yn.length;
      y = `Queued ${B === 1 ? "this song" : B + " songs"}: paid as soon as the wallet is free.`, e.changed();
    }
    await yo();
  }
  async function yo() {
    if (!po) {
      po = !0;
      try {
        for (; yn.length; ) {
          for (; yn.length && e.now() - yn[0].at > vi; ) yn.shift();
          if (!yn.length || es() || await wa(yn[0]) === "wait") return;
          yn.shift();
        }
      } finally {
        po = !1, e.changed();
      }
    }
  }
  async function wa(x) {
    var B;
    f = !0;
    try {
      await _r();
      const m = Nr();
      if (m === "loading" || go(m)) return "wait";
      if (m !== "ready" || !Q() || !(o != null && o.session) || o.session.playsLeft < 1 || !H) return "done";
      const T = Ht();
      if (T ? _(tt()).some((It) => Ia.includes(It.status)) : Se().length) return "wait";
      N || (await e.chain.verify(), N = !0);
      const V = T ? tt() : o.address, { balance: X, nonce: Le } = await e.chain.account(V);
      T ? u = { for: V, value: X, at: e.now() } : (i = X, a = e.now());
      const pe = await e.chain.owner(uf, x.song);
      if (pe === V || pe === o.address || pe === v()) return "done";
      const je = await s.request("listening.signPlay", {
        core: uf,
        song: x.song,
        receipt: x.id,
        fee: Qe().toString(),
        nonce: Le.toString(),
        balance: X.toString(),
        ...T ? { from: "root" } : {}
      }), Ye = {
        id: x.id,
        address: V,
        kind: "play",
        core: uf,
        song: x.song,
        recipient: pe,
        amount: "50",
        fee: Qe().toString(),
        nonce: Le.toString(),
        created: e.now(),
        status: "signed",
        raw: je.raw,
        txid: je.txid,
        // Display only: the radio's title and artist for this song, kept with the public history.
        ...x.title ? { title: String(x.title).slice(0, 120) } : {},
        ...x.artist ? { artist: String(x.artist).slice(0, 120) } : {}
      };
      e.validate(Ye), O(Ye);
      const kt = x.title ? `“${x.title}”${x.artist ? ` by ${x.artist}` : ""}` : `song #${x.song}`;
      try {
        await e.chain.broadcast(je.raw, je.txid), O({ ...Ye, status: "pending" }), y = `♪ Paid ${kt}${T ? " from your main credits" : ""}`, L = "";
      } catch (It) {
        O({ ...Ye, status: Ca(It) ? "failed" : "unknown", note: It.message, ...Ca(It) ? { raw: void 0 } : {} }), L = It.message;
      }
      return o = await Yn(s), "done";
    } catch (m) {
      const T = m instanceof Error ? m.message : "payment unavailable";
      return (B = ot()) != null && B.player ? (y = "Payment is taking a moment: " + T, "wait") : (y = "This song played free: " + T, "done");
    } finally {
      f = !1, e.changed();
    }
  }
  function Ss(x) {
    return !(t != null && t.here) || !["ready", "fund", "over", "locked", "link", "loading"].includes(Nr()) || be("like") ? !1 : (Qn(x), !0);
  }
  async function Qn(x) {
    const B = x.title ? `“${x.title}”` : `song #${x.song}`, m = (Sn) => {
      var vr;
      L = Sn, y = "";
      try {
        (vr = e.likeFailed) == null || vr.call(e, x.song);
      } catch {
      }
      e.changed();
    }, T = Te(), V = Nr(), X = v(), Le = T && (V === "fund" || V === "over") ? "ready" : V, pe = I() ? tt() : X;
    if (Le === "locked") {
      b = { ...x, at: e.now() }, Ot(`Unlock to like ${B}. It sends straight after.`);
      return;
    }
    if (Le === "wrong-wallet") return m(To());
    if (Le === "link") return m("Link the listening wallet to your main wallet first, so your likes count for it.");
    if (I() && be("standalone")) return m("The listening wallet box needs an update before it can like on its own. Try again shortly.");
    if (Le === "fund") return m("Top up the listening wallet to like: each like or unlike costs 0.0003 STX.");
    if (Le === "over") return m("Return the excess first: the listening wallet holds more than 1 STX.");
    if (T) {
      await R(!0);
      const Sn = Ve();
      if (jt(Sn))
        return e.changed(), m(zu);
    }
    if (Le !== "ready" || !pe) return m("Still checking the listening wallet. Try the heart again in a moment.");
    if (!(o != null && o.session)) return m("Paying is switched off. Switch it on to like from the listening wallet.");
    if (!H) return m("Pay-per-play is running in another tab. Like from that tab.");
    const je = _(tt()).find((Sn) => Sn.kind === "like" && Sn.song === x.song);
    if (je && Ia.includes(je.status))
      return m(`Your last like for ${B} is still on its way. It can change again once it confirms.`);
    if (l) return m("One like at a time: your last one is still being sent.");
    if ((je == null ? void 0 : je.status) === "confirmed" && e.now() - (je.confirmedAt ?? 0) < ST)
      return m(`Your like for ${B} has only just confirmed. Try again in a moment.`);
    let Ye;
    g = !0;
    try {
      Ye = e.likeState ? (await e.likeState(pe, x.song)).by : x.likedBy ?? [];
    } catch {
      Ye = x.likedBy;
    } finally {
      g = !1;
    }
    if (!Ye) return m(`Could not check ${B} right now. Try the heart again.`);
    const kt = tt(), Bn = ((je == null ? void 0 : je.status) === "confirmed" && typeof je.liked == "boolean" && e.now() - (je.confirmedAt ?? je.created) < 5 * 6e4 ? je.liked : void 0) ?? Ye.includes(kt);
    if (!Bn && Ye.some((Sn) => Sn !== kt)) return m(I() ? `${B} was liked from another wallet of yours. Unlike it there.` : `${B} was liked from your main wallet${Ye.includes(X) ? "" : " or another listening wallet"}. Unlike it there (♥ ON-CHAIN).`);
    await ts({ song: x.song, liked: !Bn, title: x.title, artist: x.artist });
  }
  async function ts(x) {
    var T, V, X;
    if (l) {
      Ot("Still sending your last like. Try again in a moment.");
      return;
    }
    l = !0;
    const B = x.title ? `“${x.title}”${x.artist ? ` by ${x.artist}` : ""}` : `song #${x.song}`, m = e.wait ?? ((Le) => new Promise((pe) => setTimeout(pe, Le)));
    try {
      Ot(`${x.liked ? "Liking" : "Unliking"} ${B}…`);
      const Le = e.now() + 12e4;
      for (; f || (Te() ? _(tt()).some((Bn) => Ia.includes(Bn.status)) : Se().length); ) {
        if (e.now() > Le) throw new Error("An earlier payment is still confirming. Try the like again shortly.");
        await m(5e3), await _r(!0);
      }
      if (!Te() && Nr() !== "ready" || (o == null ? void 0 : o.state) !== "unlocked" || !o.session) throw new Error("Paying stopped before the like was sent.");
      const pe = tt(), { balance: je, nonce: Ye } = await e.chain.account(pe);
      if (Te() ? u = { for: pe, value: je, at: e.now() } : (i = je, a = e.now()), jt(je)) throw new Error(zu);
      const kt = await s.request("listening.signLike", {
        song: x.song,
        liked: x.liked,
        fee: at().toString(),
        nonce: Ye.toString(),
        balance: je.toString()
      }), It = {
        id: df(),
        address: pe,
        kind: "like",
        core: 0,
        song: x.song,
        liked: x.liked,
        recipient: "",
        amount: "0",
        fee: at().toString(),
        nonce: Ye.toString(),
        created: e.now(),
        status: "signed",
        raw: kt.raw,
        txid: kt.txid,
        ...x.title ? { title: String(x.title).slice(0, 120) } : {},
        ...x.artist ? { artist: String(x.artist).slice(0, 120) } : {}
      };
      e.validate(It), O(It);
      try {
        await e.chain.broadcast(kt.raw, kt.txid), O({ ...It, status: "pending" }), y = `${x.liked ? "♥ Liked" : "Unliked"} ${B}`, L = "";
        try {
          (T = e.likeSent) == null || T.call(e, x.song, x.liked);
        } catch {
        }
      } catch (Bn) {
        if (O({ ...It, status: Ca(Bn) ? "failed" : "unknown", note: Bn.message, ...Ca(Bn) ? { raw: void 0 } : {} }), L = Bn.message, Ca(Bn)) try {
          (V = e.likeFailed) == null || V.call(e, x.song);
        } catch {
        }
      }
      o = await Yn(s);
    } catch (Le) {
      L = "Like not sent: " + (Le instanceof Error ? Le.message : "the listening wallet is unavailable");
      try {
        (X = e.likeFailed) == null || X.call(e, x.song);
      } catch {
      }
    } finally {
      l = !1, e.changed(), yo();
    }
  }
  return { snapshot: pa, refresh: _r, onListened: Ei, heart: Ss, toggleLike: Qn, ...kr };
}
const E2 = ["Connect", "Passkey", "Link & fund", "Listen"], $2 = ["Passkey", "Add 1 STX", "Listen"], Fh = (e) => e ? $2 : E2;
function kT(e) {
  if (e.solo) return vT(e);
  const t = E2.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= t ? s : `Step ${r + 1} of ${t} · ${s}` });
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
function vT(e) {
  const t = $2.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= t ? s : `Step ${r + 1} of ${t} · ${s}` });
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
function AT(e, t) {
  return !t || t.at >= Fh(!!e.solo).length || e.heard || e.step === "wrong-wallet" || e.entries.some((n) => n.kind === "play") || e.creditedTo ? !1 : !(e.step === "locked" && e.linked);
}
const ET = (e) => e && typeof e.player == "string" && Number.isSafeInteger(e.at) && typeof e.signature == "string" ? { player: e.player, at: e.at, signature: e.signature } : null, $T = (e) => typeof e == "string" && e.toLowerCase().includes("asigna");
function Am(e = typeof window > "u" ? void 0 : window) {
  if (!e) return !1;
  let t = e;
  try {
    const n = e;
    n.top && n.top !== n.self && n.top.location.origin === n.location.origin && (t = n.top);
  } catch {
  }
  return t.LeatherProvider || t.XverseProviders || t.HiroWalletProvider || t.StacksProvider ? !0 : [t.btc_providers, t.webbtc_providers, t.webbtc_stx_providers].some((n) => Array.isArray(n) && n.some((r) => (r == null ? void 0 : r.id) && !$T(r.id)));
}
const IT = {}, CT = {
  mainnet: [
    "https://stacks-node-api.mainnet.stacks.co",
    "https://api.mainnet.hiro.so"
  ],
  testnet: [
    "https://stacks-node-api.testnet.stacks.co",
    "https://api.testnet.hiro.so"
  ]
}, LT = (e) => {
  const t = IT;
  return e === "mainnet" ? t.VITE_STACKS_API_MAINNET : t.VITE_STACKS_API_TESTNET;
}, TT = (e) => `/hiro/${e}`, NT = (e) => e.startsWith("/") && typeof window < "u" ? `${window.location.origin}${e}` : e, I2 = (e) => {
  const t = LT(e);
  if (t)
    return [NT(t)];
  const n = CT[e];
  return typeof window < "u" ? [`${window.location.origin}${TT(e)}`, ...n.filter((s) => !s.includes("hiro.so"))] : n;
}, BT = {}, Em = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
}, _T = "xtrata.log.enabled", MT = "xtrata.log.level", PT = "xtrata.log.tags", HT = "xtrata.log.dedupe", Vl = (e) => {
  try {
    return typeof localStorage > "u" ? null : localStorage.getItem(e);
  } catch {
    return null;
  }
}, OT = (e) => {
  if (!e)
    return !0;
  const t = e.toLowerCase();
  return t !== "false" && t !== "0" && t !== "off";
}, UT = (e) => {
  if (!e)
    return null;
  const t = e.toLowerCase();
  return t === "debug" || t === "info" || t === "warn" || t === "error" ? t : null;
}, DT = (e) => {
  if (!e)
    return !1;
  const t = e.toLowerCase();
  return t === "true" || t === "1" || t === "on";
}, FT = (e) => {
  if (!e)
    return null;
  const t = e.split(",").map((n) => n.trim().toLowerCase()).filter((n) => n.length > 0);
  return t.length === 0 ? null : t.includes("*") || t.includes("all") ? /* @__PURE__ */ new Set(["*"]) : new Set(t);
}, jT = () => {
  const e = BT ?? {}, t = Vl(_T) ?? e.VITE_LOG_ENABLED, n = Vl(MT) ?? e.VITE_LOG_LEVEL, r = Vl(PT) ?? e.VITE_LOG_TAGS, s = Vl(HT) ?? e.VITE_LOG_DEDUPE;
  return {
    enabled: OT(t),
    level: UT(n) ?? "warn",
    tags: FT(r),
    dedupe: DT(s)
  };
}, RT = (e, t, n) => !e.enabled || Em[n] < Em[e.level] ? !1 : !e.tags || e.tags.has("*") ? !0 : e.tags.has(t.toLowerCase()), C2 = (e, t, n, r) => {
  const s = jT();
  if (!RT(s, t, e) || GT(s.dedupe, e, t, n))
    return;
  const o = `[xtrata:${t}] ${n}`, i = console[e] ?? console.log;
  r !== void 0 ? i(o, r) : i(o);
}, $c = /* @__PURE__ */ new Set();
let $m = null;
const zT = 800, VT = (e) => e.replace(/\s+/g, " ").trim(), XT = (e, t, n, r) => [
  `level:${e}`,
  `tag:${t}`,
  `msg:${VT(n)}`
].join("|"), GT = (e, t, n, r, s) => {
  if ($m !== e && ($c.clear(), $m = e), !e || t === "debug")
    return !1;
  const o = XT(t, n, r);
  return $c.has(o) ? !0 : ($c.add(o), $c.size > zT && $c.clear(), !1);
}, jh = (e, t, n) => C2("debug", e, t, n), Im = (e, t, n) => C2("warn", e, t, n), f0 = {}, qT = "https://explorer.hiro.so", KT = {
  mainnet: ["https://api.bnsv2.com"],
  testnet: ["https://api.bnsv2.com/testnet"]
}, YT = {
  mainnet: "SP2QEZ06AGJ3RKJPBV14SY1V5BBFNAW33D96YPGZF.BNS-V2",
  testnet: null
}, WT = (e) => {
  const t = f0;
  return e === "testnet" ? t.VITE_STACKS_EXPLORER_BASE_TESTNET || t.VITE_STACKS_EXPLORER_BASE : t.VITE_STACKS_EXPLORER_BASE_MAINNET || t.VITE_STACKS_EXPLORER_BASE;
}, JT = (e) => {
  const t = f0;
  return e === "testnet" ? t.VITE_BNSV2_API_BASE_TESTNET || t.VITE_BNSV2_API_BASE : t.VITE_BNSV2_API_BASE_MAINNET || t.VITE_BNSV2_API_BASE;
}, ZT = () => "/explorer", QT = (e) => `/bnsv2/${e}`, L2 = (e) => e.startsWith("/") && typeof window < "u" ? `${window.location.origin}${e}` : e, eN = (e) => {
  const t = WT(e);
  return t ? [L2(t)] : typeof window < "u" ? [`${window.location.origin}${ZT()}`] : [qT];
}, tN = (e) => {
  const t = f0, n = e === "testnet" ? t.VITE_BNSV2_CONTRACT_TESTNET : t.VITE_BNSV2_CONTRACT_MAINNET, r = typeof n == "string" ? n.trim() : "";
  return r ? r.includes(".") ? r : null : YT[e];
}, nN = (e) => {
  const t = JT(e);
  if (t)
    return [L2(t)];
  const n = KT[e];
  if (typeof window < "u") {
    const r = `${window.location.origin}${QT(e)}`;
    return [r, ...n.filter((s) => s !== r)];
  }
  return n;
}, rN = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/, oN = "v5", sN = (e) => e.trim().toLowerCase(), T2 = (e) => {
  if (!e)
    return null;
  const t = e.trim();
  if (!t)
    return null;
  const n = t.toLowerCase();
  return rN.test(n) ? n : null;
}, iN = (e) => `xtrata.bns.${oN}.${e.network}.${e.kind}.${sN(
  e.value
)}`, aN = (e) => e.replace(/\/+$/, ""), cN = (e) => e instanceof Error ? e.message || e.name || "Error" : typeof e == "string" ? e : String(e), Cm = (e) => {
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
}, La = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : null, lN = (e) => {
  var u, d;
  let t;
  try {
    t = Or(pC(e));
  } catch {
    return null;
  }
  const n = La(t);
  if (!n || n.success === !1)
    return null;
  const r = La(n.value), s = La(r == null ? void 0 : r.value), o = La(s == null ? void 0 : s.value);
  if (!o)
    return null;
  const i = Cm((u = La(o.name)) == null ? void 0 : u.value), a = Cm((d = La(o.namespace)) == null ? void 0 : d.value);
  return !i || !a ? null : T2(`${i}.${a}`);
}, uN = async (e) => {
  const [t, n] = e.contractId.split("."), r = `${aN(
    e.baseUrl
  )}/v2/contracts/call-read/${t}/${n}/get-primary`, s = await fetch(r, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender: e.address,
      arguments: [QS(BS(e.address))]
    }),
    signal: e.signal
  });
  if (!s.ok)
    throw new Error(`BNS primary lookup failed (${s.status})`);
  const o = await s.json();
  return !(o != null && o.okay) || typeof o.result != "string" ? null : lN(o.result);
}, dN = async (e) => {
  const t = e.address.trim();
  if (!di(t))
    return null;
  const n = tN(e.network);
  if (!n)
    return null;
  let r = null;
  for (const s of I2(e.network))
    try {
      return await uN({
        baseUrl: s,
        contractId: n,
        address: t,
        signal: e.signal
      });
    } catch (o) {
      r = o;
    }
  return jh("bns", "Primary BNS name lookup unavailable", {
    address: t,
    network: e.network,
    error: cN(r)
  }), null;
}, fN = 2, ff = 2, hN = 400, pN = 1200, gN = 120, yN = 1e4, mN = 3, N2 = 1e4, wN = 6e4, Lm = 6 * 60 * 60 * 1e3, bN = (e) => new Promise((t) => {
  setTimeout(t, e);
}), hi = (e) => {
  if (!e)
    return "Unknown error";
  if (typeof e == "string")
    return e;
  if (e instanceof Error)
    return e.message || e.name || "Error";
  try {
    return JSON.stringify(e);
  } catch {
    return String(e);
  }
};
class ac extends Error {
  constructor(n, r) {
    super(`BNS calls paused for ${n}ms`);
    Ci(this, "retryAfterMs");
    Ci(this, "scope");
    this.name = "BnsBackoffError", this.retryAfterMs = n, this.scope = r;
  }
}
const B2 = (e) => {
  const t = hi(e).toLowerCase();
  return t.includes("429") || t.includes("too many requests") || t.includes("rate limit");
}, SN = (e) => {
  const n = hi(e).match(/\((\d{3})\)/);
  if (!n)
    return null;
  const r = Number(n[1]);
  return Number.isFinite(r) ? r : null;
}, xN = (e) => {
  const t = hi(e).toLowerCase();
  return t.includes("failed to fetch") || t.includes("networkerror") || t.includes("timeout") || t.includes("cors") || t.includes("access-control-allow-origin");
}, _2 = (e) => {
  if (e instanceof ac || B2(e) || xN(e))
    return !0;
  const t = SN(e);
  return t !== null && t >= 500 && t < 600;
}, Tm = /* @__PURE__ */ new Map(), kN = (e) => {
  var n;
  return ((n = e.split(":")[0]) == null ? void 0 : n.trim().toLowerCase()) || "default";
}, h0 = (e) => {
  const t = Tm.get(e);
  if (t)
    return t;
  const n = {
    failureCount: 0,
    failureWindowStart: 0,
    backoffUntil: 0,
    backoffMs: N2
  };
  return Tm.set(e, n), n;
}, Rh = (e) => Math.max(0, h0(e).backoffUntil - Date.now()), Nm = (e) => Rh(e) > 0, vN = (e) => {
  const t = h0(e);
  t.failureCount = 0, t.failureWindowStart = 0, t.backoffUntil = 0, t.backoffMs = N2;
}, AN = (e, t) => {
  if (!_2(t))
    return;
  const n = h0(e), r = Date.now();
  r - n.failureWindowStart > yN && (n.failureWindowStart = r, n.failureCount = 0), n.failureCount += 1, !(n.failureCount < mN) && (n.failureCount = 0, n.failureWindowStart = r, !(r < n.backoffUntil) && (n.backoffUntil = r + n.backoffMs, n.backoffMs = Math.min(
    wN,
    Math.floor(n.backoffMs * 1.6)
  )));
}, EN = (e, t, n) => {
  const r = t ? Math.max(n, pN) : n, s = Math.floor(Math.random() * gN);
  return r * Math.pow(2, e) + s;
};
let Xl = 0;
const Bm = [], $N = async (e) => new Promise((t, n) => {
  const r = () => {
    Xl += 1, e().then(t).catch(n).finally(() => {
      Xl = Math.max(0, Xl - 1);
      const s = Bm.shift();
      s && s();
    });
  };
  if (Xl < fN) {
    r();
    return;
  }
  Bm.push(r);
}), p0 = async (e) => {
  var r;
  const t = kN(e.context);
  if (Nm(t))
    throw new ac(Rh(t), t);
  let n = null;
  for (let s = 0; s <= ff; s += 1) {
    if ((r = e.signal) != null && r.aborted)
      throw new Error("BNS request aborted");
    try {
      const o = await $N(e.task);
      return vN(t), o;
    } catch (o) {
      n = o;
      const i = B2(o);
      if (AN(t, o), (i || s >= ff) && jh("bns", "BNS request failed", {
        context: e.context,
        scope: t,
        attempt: s,
        rateLimited: i,
        error: hi(o)
      }), s >= ff)
        break;
      const a = EN(s, i, hN);
      await bN(a);
    }
  }
  throw jh("bns", "BNS request exhausted retries", {
    context: e.context,
    scope: t,
    error: hi(n)
  }), n && _2(n) && Nm(t) ? new ac(Rh(t), t) : n instanceof Error ? n : new Error(hi(n));
}, Gl = "bnsv2-api", _m = "hiro-names-api", hf = "explorer-html", Mm = /\/address\/([A-Z0-9]{40,64})(?:[?"'/<#]|$)/gi, Pm = /"(?:address|owner|owner_address|principal)"\s*:\s*"([A-Z0-9.]+)"/gi, Hm = /\b(S[PTMN][A-Z0-9]{38})\b/g, M2 = (e) => e.replace(/\/+$/, ""), Fi = (e) => {
  const t = e.trim();
  if (!t)
    return null;
  const n = t.split(".")[0] ?? t;
  return di(n) ? n : null;
}, IN = (e) => {
  const t = /* @__PURE__ */ new Set();
  Mm.lastIndex = 0;
  let n = null;
  for (; (n = Mm.exec(e)) !== null; ) {
    const o = Fi(n[1] ?? "");
    o && t.add(o);
  }
  Pm.lastIndex = 0;
  let r = null;
  for (; (r = Pm.exec(e)) !== null; ) {
    const o = Fi(r[1] ?? "");
    o && t.add(o);
  }
  Hm.lastIndex = 0;
  let s = null;
  for (; (s = Hm.exec(e)) !== null; ) {
    const o = Fi(s[1] ?? "");
    o && t.add(o);
  }
  return Array.from(t.values())[0] ?? null;
}, jc = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : null, P2 = (e) => {
  const t = jc(e);
  if (!t)
    return null;
  const n = [
    t.address,
    t.owner,
    t.owner_address,
    t.principal
  ];
  for (const o of n) {
    if (typeof o != "string")
      continue;
    const i = Fi(o);
    if (i)
      return i;
  }
  const r = (o) => {
    if (!o)
      return null;
    if (typeof o == "string") {
      const d = Fi(o);
      if (d)
        return d;
      const f = o.trim();
      if (f.startsWith("{") && f.endsWith("}") || f.startsWith("[") && f.endsWith("]"))
        try {
          return r(JSON.parse(f));
        } catch {
          return null;
        }
      return null;
    }
    if (Array.isArray(o)) {
      for (const d of o) {
        const f = r(d);
        if (f)
          return f;
      }
      return null;
    }
    const i = jc(o);
    if (!i)
      return null;
    const a = [
      i.owner,
      i.address,
      i.owner_address,
      i.principal,
      i.stx,
      i.stacks,
      i.stacks_address,
      i.stacksAddress
    ];
    for (const d of a) {
      if (typeof d != "string")
        continue;
      const f = Fi(d);
      if (f)
        return f;
    }
    const u = i.addresses;
    if (Array.isArray(u))
      for (const d of u) {
        const f = jc(d);
        if (!f || typeof f.address != "string")
          continue;
        const l = typeof f.network == "string" ? f.network.trim().toLowerCase() : "";
        if (l && l !== "stx" && l !== "stacks" && l !== "stacks-mainnet" && l !== "stacks-testnet")
          continue;
        const g = Fi(
          f.address
        );
        if (g)
          return g;
      }
    return null;
  }, s = [
    t.zonefile,
    t.zonefile_json,
    t.zonefileJson,
    t.resolved_zonefile,
    t.resolvedZonefile,
    t.profile,
    t.data
  ];
  for (const o of s) {
    const i = r(o);
    if (i)
      return i;
  }
  return null;
}, H2 = async (e, t, n) => {
  const r = t.startsWith("/") ? t : `/${t}`, s = `${M2(e)}${r}`, o = await fetch(s, {
    method: "GET",
    headers: { accept: "application/json" },
    signal: n
  });
  if (o.status === 404)
    return { status: "not-found", json: null };
  if (!o.ok)
    throw new Error(`BNS API lookup failed (${o.status})`);
  return { status: "ok", json: await o.json() };
}, CN = async (e, t, n, r) => {
  const s = t.startsWith("/") ? t : `/${t}`, o = s.includes("?") ? "&" : "?", i = `${M2(e)}${s}${o}chain=${encodeURIComponent(
    n
  )}`, a = await fetch(i, {
    method: "GET",
    headers: { accept: "text/html,application/xhtml+xml" },
    signal: r
  });
  if (a.status === 404)
    return { status: "not-found", html: "" };
  if (!a.ok)
    throw new Error(`Explorer page lookup failed (${a.status})`);
  return { status: "ok", html: await a.text() };
}, gu = /* @__PURE__ */ new Map(), pf = /* @__PURE__ */ new Map(), LN = (e) => {
  const t = Date.now(), n = gu.get(e);
  if (n) {
    if (t - n.updatedAt < Lm)
      return n;
    gu.delete(e);
  }
  if (typeof window > "u" || !window.localStorage)
    return null;
  try {
    const r = window.localStorage.getItem(e);
    if (!r)
      return null;
    const s = JSON.parse(r);
    return !s || typeof s.updatedAt != "number" ? null : t - s.updatedAt >= Lm ? (window.localStorage.removeItem(e), null) : (gu.set(e, s), s);
  } catch {
    return null;
  }
}, TN = (e, t) => {
  const n = { value: t, updatedAt: Date.now() };
  if (gu.set(e, n), !(typeof window > "u" || !window.localStorage))
    try {
      window.localStorage.setItem(e, JSON.stringify(n));
    } catch {
    }
}, NN = async (e, t) => {
  const n = pf.get(e);
  if (n)
    return n;
  const r = t().finally(() => pf.delete(e));
  return pf.set(e, r), r;
}, BN = async (e) => {
  let t = null;
  const n = I2(e.network);
  for (const r of n)
    try {
      const s = await p0({
        task: () => H2(
          r,
          `/v1/names/${encodeURIComponent(e.name)}`,
          e.signal
        ),
        context: `${_m}:name:${e.name}`,
        signal: e.signal
      });
      if (s.status === "not-found")
        continue;
      const o = P2(s.json);
      if (!o)
        continue;
      return {
        name: e.name,
        address: o,
        source: _m
      };
    } catch (s) {
      if (t = s, s instanceof ac)
        break;
    }
  if (t)
    throw t;
  return null;
}, _N = async (e) => {
  let t = null;
  const n = nN(e.network);
  for (const r of n)
    try {
      const s = await p0({
        task: () => H2(
          r,
          `/names/${encodeURIComponent(e.name)}`,
          e.signal
        ),
        context: `${Gl}:name:${e.name}`,
        signal: e.signal
      });
      if (s.status === "not-found")
        continue;
      const o = jc(s.json), i = jc(o == null ? void 0 : o.data), a = i && typeof i.is_valid == "boolean" ? i.is_valid : !0, u = i && typeof i.revoked == "boolean" ? i.revoked : !1, d = o && typeof o.status == "string" ? o.status.trim().toLowerCase() : "";
      if (!a || u || d && d !== "active")
        return {
          name: e.name,
          address: null,
          source: Gl
        };
      const f = P2(s.json);
      return f ? {
        name: e.name,
        address: f,
        source: Gl
      } : {
        name: e.name,
        address: null,
        source: Gl
      };
    } catch (s) {
      if (t = s, s instanceof ac)
        break;
    }
  if (t)
    throw t;
  return null;
}, MN = async (e) => {
  let t = null, n = !1;
  const r = eN(e.network);
  for (const s of r)
    try {
      const o = await p0({
        task: () => CN(
          s,
          `/name/${encodeURIComponent(e.name)}`,
          e.network,
          e.signal
        ),
        context: `${hf}:name:${e.name}`,
        signal: e.signal
      });
      if (o.status === "not-found") {
        n = !0;
        continue;
      }
      const i = IN(o.html);
      if (!i) {
        n = !0;
        continue;
      }
      if (!di(i)) {
        Im("bns", "Explorer name resolved to non-Stacks address", {
          name: e.name,
          address: i,
          source: hf
        }), n = !0;
        continue;
      }
      return {
        name: e.name,
        address: i,
        source: hf
      };
    } catch (o) {
      if (t = o, o instanceof ac)
        break;
      continue;
    }
  if (t)
    throw Im("bns", "Explorer name lookup failed", {
      name: e.name,
      error: hi(t)
    }), t;
  return n ? { name: e.name, address: null, source: null } : { name: e.name, address: null, source: null };
}, PN = async (e) => {
  const t = T2(e.name);
  if (!t)
    return { name: e.name.trim(), address: null, source: null };
  const n = iN({
    network: e.network,
    kind: "name",
    value: t
  }), r = LN(n);
  return r ? r.value : NN(n, async () => {
    let s = null, o = null, i = null;
    try {
      s = await _N({
        name: t,
        network: e.network,
        signal: e.signal
      });
    } catch (a) {
      o = a;
    }
    if (!s)
      try {
        s = await BN({
          name: t,
          network: e.network,
          signal: e.signal
        });
      } catch (a) {
        i = a;
      }
    if (!s)
      try {
        s = await MN({
          name: t,
          network: e.network,
          signal: e.signal
        });
      } catch (a) {
        throw o || i || a;
      }
    if (!s) {
      const a = o ?? i;
      throw a instanceof Error ? a : new Error(hi(a));
    }
    return TN(n, s), s;
  });
};
function HN(e, t, n = {}) {
  const r = n.retryAfterMs ?? 3e4, s = n.now ?? Date.now, o = /* @__PURE__ */ new Map(), i = (a, u) => {
    u.pending = !0, u.failedAt = void 0, Promise.resolve().then(() => e(a)).then((d) => {
      u.pending = !1, d && (u.name = d, t());
    }).catch(() => {
      u.pending = !1, u.failedAt = s();
    });
  };
  return {
    get(a) {
      if (!a) return null;
      let u = o.get(a);
      return u ? !u.pending && u.name === null && u.failedAt !== void 0 && s() - u.failedAt >= r && i(a, u) : (u = { name: null, pending: !1 }, o.set(a, u), i(a, u)), u.name;
    }
  };
}
const Om = Object.freeze({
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
}), Um = Object.freeze({ 139: "melophonic" });
function Dm(e, t = "") {
  const n = String(e);
  return Object.hasOwn(Om, n) ? Om[n] : Object.hasOwn(Um, n) ? Um[n] : t;
}
const Fm = Object.freeze({ 139: "Subterranean (Extended Mix with Phil Hartnoll)", 312: "Smalltalk", 315: "Entertainment" });
function jm(e, t = "") {
  return Object.hasOwn(Fm, String(e)) ? Fm[String(e)] : t;
}
const Nc = UL, ON = "Create a prefunded Xtrata radio gift batch", UN = (e) => ({
  domain: Sr({ name: Rt(u0), version: Rt("1"), "chain-id": Rn(1) }),
  message: Sr({
    purpose: Rt(ON),
    creator: Rt(e.creator),
    count: Rn(e.count),
    amount: Rn(BigInt(e.amount)),
    label: Rt(e.label),
    issued: Rn(e.issued),
    ...e.player ? { player: Rt(e.player) } : {}
  })
}), O2 = (e, t, n = uo) => Cn + BigInt(e) * qn(n) + (t ? kd : 0n), DN = (e, t = uo) => Number((l0 - Cn - (e ? kd : 0n)) / qn(t)), U2 = (e, t) => BigInt(e) * (t + Fu);
function FN(e, t, n, r = uo) {
  const s = n ? kd : 0n, o = t > Cn + s ? t - Cn - s : 0n, i = Number(o / qn(r));
  return {
    plays: i,
    /** Of one copy: what goes to song holders, and what is network fee, if all its plays are used. */
    holders: BigInt(i) * Du,
    fees: BigInt(i) * r,
    reserve: Cn,
    float: s,
    /** Network fee the treasury spends sending the copy (or refunding it). */
    sendFee: Fu,
    perCopy: t + Fu,
    total: U2(e, t)
  };
}
const jN = (e) => e >= g2 && e <= l0, RN = 90, Rm = [30, 90], zN = "Extend my prefunded Xtrata radio gift batches; no spending permission", VN = (e) => ({
  domain: Sr({ name: Rt(u0), version: Rt("1"), "chain-id": Rn(1) }),
  message: Sr({ purpose: Rt(zN), creator: Rt(e.creator), batch: Rt(e.batch), days: Rn(e.days), issued: Rn(e.issued) })
}), Rc = [
  { id: "diamond", name: "Diamond", min: 1e3, mark: "◆" },
  { id: "gold", name: "Gold", min: 500, mark: "★" },
  { id: "silver", name: "Silver", min: 250, mark: "✦" },
  { id: "bronze", name: "Bronze", min: 100, mark: "●" },
  { id: "classic", name: "Classic", min: 0, mark: "♪" }
], ql = (e) => typeof e == "string" && Rc.some((t) => t.id === e), ji = (e) => Rc.find((t) => t.id === e), XN = (e) => Rc.find((t) => e >= t.min) ?? Rc[Rc.length - 1];
function GN(e, t = uo) {
  return XN(e <= Cn ? 0 : Number((e - Cn) / qn(t)));
}
const D2 = [
  { tier: "diamond", plays: 1e3, count: 5 },
  { tier: "gold", plays: 500, count: 10 },
  { tier: "silver", plays: 250, count: 20 },
  { tier: "bronze", plays: 100, count: 100 },
  { tier: "classic", plays: 50, count: 865 }
], qN = "1000 Players";
function g0(e = Nc) {
  const t = [];
  for (const n of D2) {
    const r = O2(n.plays, !1);
    for (let s = n.count; s > 0; s -= e) {
      const o = Math.min(s, e), i = t.length + 1;
      t.push({ n: i, tier: n.tier, plays: n.plays, count: o, label: `${qN} ${String(i).padStart(2, "0")}`, amount: r, deposit: U2(o, r) });
    }
  }
  return t;
}
const y0 = (e = g0()) => ({
  batches: e.length,
  players: e.reduce((t, n) => t + n.count, 0),
  deposit: e.reduce((t, n) => t + n.deposit, 0n),
  tiers: D2.map((t) => ({ id: t.tier, plays: t.plays, count: t.count }))
}), KN = 23 * 36e5, zm = (e) => ["todo", "unpaid", "confirming", "touched", "live"].indexOf(e);
function YN(e, t) {
  const n = e.view;
  return (n == null ? void 0 : n.status) === "live" ? n.copies.waiting === e.count ? "live" : "touched" : e.txid ? "confirming" : t - e.at < KN ? "unpaid" : "todo";
}
function WN(e, t, n) {
  var a;
  const r = t.filter((u) => u.label === e.label && u.player === null && u.count === e.count && u.amount === e.amount.toString() && u.codes.length === e.count).map((u) => ({ b: u, state: YN(u, n) })).filter((u) => u.state !== "todo").sort((u, d) => zm(d.state) - zm(u.state) || d.b.at - u.b.at), s = r[0];
  if (!s) return { step: e, state: "todo", extras: 0, detail: "not made yet" };
  const o = (a = s.b.view) == null ? void 0 : a.copies, i = s.state === "live" ? `live · all ${e.count} waiting to be claimed` : s.state === "touched" ? `live, but only ${(o == null ? void 0 : o.waiting) ?? 0} of ${e.count} still waiting (${(o == null ? void 0 : o.claimed) ?? 0} claimed)` : s.state === "confirming" ? "paid · waiting for the payment to confirm" : "made · links saved · not paid yet";
  return { step: e, state: s.state, batch: s.b, extras: r.length - 1, detail: s.b.error ? `${i} (${s.b.error})` : i };
}
function Vm(e, t, n = g0()) {
  var d;
  const r = n.map((f) => WN(f, e, t)), s = [];
  for (const f of r)
    f.extras && s.push(`Batch ${f.step.n} was made more than once. The extra ${f.extras === 1 ? "one is" : "ones are"} not part of the drop: leave ${f.extras === 1 ? "it" : "them"} unpaid, or if paid the money comes back when the copies run out.`), f.state === "touched" && s.push(`Batch ${f.step.n} has copies that are no longer waiting, so the wall would come up short.`);
  const o = r.every((f) => f.state === "live"), i = o ? r.flatMap((f) => f.batch.codes) : [], a = y0(n).players;
  o && new Set(i).size !== a && s.push(`The links do not add up: ${new Set(i).size} different links for ${a} players.`);
  const u = o && new Set(i).size === a;
  return { steps: r, next: ((d = r.find((f) => f.state === "todo")) == null ? void 0 : d.step) ?? null, done: r.filter((f) => f.state === "live").length, ready: u, codes: u ? i : [], problems: s };
}
function JN(e, t = g0()) {
  const n = e;
  if (!n || typeof n.total != "number") return { ok: !1, text: "The wall could not be read just now." };
  const r = y0(t);
  if (n.total === 0) return { ok: !1, text: "The wall is empty: nothing is loaded." };
  const s = n.total - (n.free ?? 0) - (n.held ?? 0) - (n.claimed ?? 0), o = r.tiers.map((d) => {
    var l;
    const f = (l = n.tiers) == null ? void 0 : l.find((g) => g.plays === d.plays);
    return { ...d, got: (f == null ? void 0 : f.total) ?? 0 };
  }), i = o.map((d) => `${d.got} ${ji(d.id).name}`).join(", "), a = (n.tiers ?? []).filter((d) => !r.tiers.some((f) => f.plays === d.plays)), u = n.total === r.players && s === 0 && !!n.tiers && o.every((d) => d.got === d.count) && a.length === 0;
  return u ? { ok: u, text: `The wall holds ${n.total.toLocaleString("en-GB")} players: ${i}. ${n.claimed ?? 0} claimed so far${n.state === "paused" ? " · PAUSED" : ""}.` } : { ok: u, text: `The wall is not the 1,000 yet: ${n.total.toLocaleString("en-GB")} spots${n.tiers ? ` (${i}${a.length ? `, and ${a.reduce((d, f) => d + f.total, 0)} of another size` : ""})` : ""}${s ? `, ${s} no longer available` : ""}.` };
}
const Xm = 1800, gf = /* @__PURE__ */ new Map();
async function zh(e) {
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
function ZN(e, t, n, r, s) {
  const o = document.createElement("button");
  return o.type = "button", o.className = r, o.dataset.feedback = e, (() => {
    const a = gf.get(e), u = !!a && a.until > Date.now();
    o.textContent = u ? a.label : t, o.classList.toggle("is-done", u && a.ok), o.classList.toggle("is-failed", u && !a.ok);
  })(), o.onclick = async () => {
    const a = await n();
    if (a) {
      gf.set(e, { ...a, until: Date.now() + Xm });
      for (const u of document.querySelectorAll("button[data-feedback]"))
        u.dataset.feedback === e && (u.textContent = a.label, u.classList.remove("is-done", "is-failed", "is-pop"), u.offsetWidth, u.classList.add(a.ok ? "is-done" : "is-failed", "is-pop"));
      setTimeout(() => {
        gf.delete(e), s();
      }, Xm + 50);
    }
  }, o;
}
const Kr = (e, t, n, r, s) => ZN(e, t, async () => await zh(n()) ? { label: "Copied ✓", ok: !0 } : { label: "Copy failed", ok: !1 }, r, s);
function Vu() {
  var t;
  const e = window.XtrataRadioConnectStacks;
  e ? e() : (t = document.getElementById("radio-wallet-connect")) == null || t.click();
}
const Li = "xtrata.radio.gift.incoming.v1", Gm = (e) => "xtrata.radio.gift.mine.v1:" + e, qm = (e) => "xtrata.radio.gift.batches.v1:" + e, Oe = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Pn = (e, t, n = "") => {
  const r = Oe("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, Ic = (e, t) => {
  const n = document.createElement("option");
  return n.textContent = e, n.value = t, n;
}, Pr = (e) => io(e).replace(/\.?0+$/, "");
function QN(e) {
  let t = null;
  const n = ($) => [5e3, 1e4, 2e4, 3e4][$] ?? 6e4, r = (() => {
    try {
      const $ = new URL(location.href), J = new URLSearchParams($.hash.slice(1)).get("gift") ?? $.searchParams.get("gift");
      return J !== null && ($.searchParams.delete("gift"), history.replaceState(null, "", $.pathname + ($.search || ""))), ym(J) ? J : null;
    } catch {
      return null;
    }
  })(), s = (() => {
    try {
      const $ = JSON.parse(e.store.get(Li) || "null");
      return ym($ == null ? void 0 : $.code) ? $.code : null;
    } catch {
      return null;
    }
  })(), o = r ?? s;
  if (o) {
    t = { code: o }, e.store.set(Li, JSON.stringify({ code: o, at: e.now() }));
    let $ = 0;
    const J = () => fetch("/radio/gift/status", { method: "POST", headers: { "content-type": "application/json" }, cache: "no-store", body: JSON.stringify({ code: o }), signal: AbortSignal.timeout(15e3) }).then(async (ie) => {
      const Z = await ie.json().catch(() => ({}));
      if (ie.status === 404) {
        e.store.set(Li, null), t = { ...t, error: (Z == null ? void 0 : Z.error) || "That gift link is not valid." }, e.changed();
        return;
      }
      if (!ie.ok) throw new Error("busy");
      const fe = Z;
      t = { ...t, view: fe, retry: void 0 }, ["claimed", "expired", "refunding", "refunded"].includes(fe.status) && e.store.set(Li, null), e.changed();
    }).catch(() => {
      !t || t.view || (t = { ...t, retry: { text: "Still looking up your gift… the network is slow, trying again." } }, e.changed(), setTimeout(() => void J(), n($++)));
    });
    J();
  }
  const i = () => !!(t != null && t.view) && t.view.status === "live" && !t.done, a = () => {
    const $ = t == null ? void 0 : t.view;
    return !($ != null && $.player) || !i() ? null : { player: $.player, from: l($), plays: Ec(BigInt($.amount)) };
  }, u = () => {
    const $ = t == null ? void 0 : t.view;
    return !$ || $.player || !i() ? null : { plays: Ec(BigInt($.amount)), from: $.from ? e.who($.from) : null };
  }, d = () => {
    const $ = t == null ? void 0 : t.code;
    if (!$) return [];
    const J = `${location.origin}${location.pathname}#gift=${$}`;
    return [Kr("gift-pass-on", "Copy the link to pass on", () => J, "primary", e.changed)];
  }, f = () => {
    t = null, e.store.set(Li, null), e.changed();
  }, l = ($) => $.from ? e.who($.from) : $.label ? `Xtrata Radio · ${$.label}` : "Xtrata Radio";
  let g = {};
  const b = ($) => {
    if (g.box) return g.box;
    const J = Oe("div", "", "ppp-gift-check");
    g.box = J;
    const ie = () => {
      const Z = window.turnstile;
      !Z || g.rendered || (g.rendered = !0, Z.render(J, { sitekey: $, callback: (fe) => {
        g.token = fe, e.changed();
      }, "expired-callback": () => {
        g.token = void 0;
      } }));
    };
    if (window.turnstile) ie();
    else {
      const Z = document.createElement("script");
      Z.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit", Z.async = !0, Z.onload = ie, document.head.append(Z);
    }
    return J;
  }, k = ($) => {
    queueMicrotask(() => void $());
  };
  let y;
  async function L($) {
    var Z, fe, xe, Ze, Ke, ct, Qt, Et, Ht;
    if (!t || t.claiming || !$.listening) return;
    const J = !!((Z = t.view) != null && Z.player);
    if (J && !$.root) return;
    t.claiming = !0, t.error = void 0, (fe = e.claiming) == null || fe.call(e, !0), e.changed();
    const ie = async (Xt) => {
      const Gt = await fetch("/radio/gift/claim", {
        method: "POST",
        headers: { "content-type": "application/json" },
        cache: "no-store",
        signal: AbortSignal.timeout(3e4),
        body: JSON.stringify({ code: t.code, turnstile: g.token, ...Xt })
      });
      return { res: Gt, r: await Gt.json().catch(() => ({})) };
    };
    try {
      let Xt = 0, Gt = $.listening, $t;
      if (J) {
        const fn = Number((xe = await e.json("/radio/gift/slots?root=" + encodeURIComponent($.root))) == null ? void 0 : xe.next);
        if (!Number.isSafeInteger(fn) || fn < 1) throw new Error("Could not pick a wallet number for this album. Try again.");
        Xt = fn;
        for (let Co = 0; ; Co++) {
          const Fr = await e.album.bind(Xt);
          if (Gt = Fr.address, $t = await ie({ wallet: Gt, binding: Fr }), $t.res.status === 409 && /just taken/.test(((Ze = $t.r) == null ? void 0 : Ze.error) || "") && Co < 5) {
            Xt += 1;
            continue;
          }
          break;
        }
      } else $t = await ie({ wallet: Gt });
      const { res: Tn, r: Kn } = $t;
      if (Tn.status === 503 && /sending another gift/.test((Kn == null ? void 0 : Kn.error) || "")) {
        t.waiting = !0, (Ke = e.claiming) == null || Ke.call(e, !0), clearTimeout(y), y = setTimeout(() => {
          t && (t.waiting = !1, e.changed());
        }, 12e3);
        return;
      }
      if (!Tn.ok) {
        const fn = String((Kn == null ? void 0 : Kn.error) || "");
        if (Tn.status === 404 || Tn.status === 410 || Tn.status === 409 && /already had a gift|brand-new|already have this album/.test(fn))
          throw e.store.set(Li, null), new Error(fn || "This gift cannot be opened.");
        if (Tn.status === 429 || Tn.status === 403 || Tn.status === 400 && !/wallet number/i.test(fn)) throw new Error(fn || `Could not open the gift (${Tn.status}).`);
        const Fr = /topping up/.test(fn) ? "Your gift is waiting for the gift fund to be topped up. It arrives by itself once it is: you can leave this page open." : /not paid for yet/.test(fn) ? "Your gift is waiting for its sender’s payment to confirm. It arrives by itself once it does." : /being sent to another wallet/.test(fn) ? "Your gift is busy for a moment. Checking again…" : "Still sending your gift… the network is slow, trying again.";
        throw Object.assign(new Error(Fr), { retry: !0, slow: /topping up|not paid for yet/.test(fn) });
      }
      t.done = !0, e.store.set(Li, null), J ? await e.album.arrived(Xt, Gt, Kn.txid, BigInt(Kn.amount)) : e.giftSent(Kn.txid, BigInt(Kn.amount));
    } catch (Xt) {
      const Gt = Xt, $t = Gt.name === "TypeError" || Gt.name === "AbortError" || Gt.name === "TimeoutError" || /wallet number/i.test(Gt.message);
      if (Gt.retry || $t) {
        const Tn = t.tries ?? 0;
        t.tries = Tn + 1, t.retry = { text: Gt.retry ? Gt.message : "Still sending your gift… the network is slow, trying again." }, (ct = e.claiming) == null || ct.call(e, !0), clearTimeout(y), y = setTimeout(() => {
          t && (t.retry = void 0, e.changed());
        }, Gt.slow ? 6e4 : n(Tn));
      } else
        t.error = Gt.message, (Qt = e.claiming) == null || Qt.call(e, !1);
      g.token = void 0;
      try {
        (Ht = (Et = window.turnstile) == null ? void 0 : Et.reset) == null || Ht.call(Et, g.box);
      } catch {
      }
    } finally {
      t.claiming = !1, e.changed();
    }
  }
  let U = null;
  function j($) {
    if (!$.listening || !$.depositPending || $.step !== "fund")
      return U = null, [];
    if (!U || U.wallet !== $.listening || e.now() - U.at > 3e4) {
      const ie = $.listening;
      U = { ...(U == null ? void 0 : U.wallet) === ie ? U : {}, wallet: ie, at: e.now() }, e.json("/radio/gift/for?wallet=" + encodeURIComponent(ie)).then((Z) => {
        var fe, xe;
        (U == null ? void 0 : U.wallet) === ie && (U.state = (fe = Z == null ? void 0 : Z.gift) == null ? void 0 : fe.state, U.problem = ((xe = Z == null ? void 0 : Z.gift) == null ? void 0 : xe.problem) ?? null, e.changed());
      }).catch(() => {
      });
    }
    if (!(U.state === "sending" && U.problem)) return [];
    const J = Oe("p", "🎁 Your gift is taking a little longer than usual to go out. It is retried automatically: no need to do anything.", "ppp-warn");
    return J.title = `Network reply: ${U.problem}`, [J];
  }
  function A($, J, ie = !1) {
    var ct, Qt;
    const Z = J.player, fe = BigInt(J.amount), xe = ie ? [] : [Oe("p", `🎁 ${l(J)} sent you “${Z.title}”${Z.subtitle ? ` by ${Z.subtitle}` : ""}: ${Ur(Z).length} ${Ur(Z).length === 1 ? "song" : "songs"} and ${Ec(fe).toLocaleString()} plays of on-chain music.`, "ppp-gift")];
    if (!(!!$.root && ["fund", "ready", "over", "link"].includes($.step))) {
      if (ie) return xe;
      if (xe.push(Oe("p", $.step === "intro" ? "Tap below and use your face or fingerprint. Your album arrives in a few seconds." : $.step === "locked" ? "Unlock your player and the album arrives." : "Open your player and the album arrives.", "ppp-mute")), $.step === "intro") {
        const Et = document.createElement("details");
        Et.className = "ppp-how";
        const Ht = document.createElement("summary");
        Ht.textContent = "How does this work?", Et.append(Ht, Oe("p", "Your device makes a passkey: a private key that never leaves it, and that works as your wallet on Stacks. Each album goes into its own numbered wallet under that passkey, so you can keep as many albums as you like.", "ppp-mute")), xe.push(Et);
      }
      return xe;
    }
    if ($.walletCannotAlbums)
      return xe.push(Oe("p", "The listening wallet box is still updating. The album arrives as soon as it has: reload in a few minutes.", "ppp-warn")), xe;
    const Ke = (Qt = (ct = $.gate) == null ? void 0 : ct.gifts) == null ? void 0 : Qt.turnstileSiteKey;
    return Ke && !g.token ? xe.push(Oe("p", "One quick check and it is yours:", "ppp-mute"), b(Ke)) : !t.claiming && !t.error && !t.waiting && !t.retry && k(() => L($)), xe.push(...E($, "Sending your album…")), xe;
  }
  function E($, J) {
    const ie = [];
    return t.claiming || t.waiting ? ie.push(Oe("p", t.waiting ? "Another gift is on its way out first. Yours is next…" : J, "ppp-cyan")) : t.retry && ie.push(Oe("p", t.retry.text, "ppp-warn"), Pn("Try now", () => {
      clearTimeout(y), t.retry = void 0, L($);
    }, "quiet")), t.error && /already have this album/i.test(t.error) ? ie.push(Oe("p", "You already have this album: it is in My albums. This copy is still free, so pass it on to a friend who would love it.", "ppp-mute"), ...d(), Pn("Forget this gift link here", f, "quiet")) : t.error && ie.push(Oe("p", t.error, "ppp-bad"), Pn("Try again", () => {
      t.error = void 0, L($);
    })), ie;
  }
  const M = ($) => {
    var J;
    return !!t && !t.done && !t.error && i() && !!$.listening && // A claim that is running (or waiting its turn, or retrying) is always a gift on its way, even for a wallet that
    // is already linked or has history: it is receiving the gift right now, so it must not read as empty.
    (!!(t.claiming || t.waiting || t.retry) || !$.linked && !$.creditedTo && ($.createdHere || $.brandNew || !!((J = t.view) != null && J.player)) && ($.balance ?? 0n) === 0n && !$.entries.length);
  };
  function Y($, J = {}) {
    var Gt, $t, Tn, Kn;
    const ie = j($);
    if (!t || ["off", "elsewhere"].includes($.step)) return ie;
    const Z = t.view;
    if (t.error && !Z) return [Oe("p", `🎁 ${t.error}`, "ppp-warn")];
    if (!Z) return [Oe("p", t.retry ? `🎁 ${t.retry.text}` : "🎁 Checking your gift…", t.retry ? "ppp-warn" : "ppp-mute")];
    if (t.done) return ie;
    if (Z.status === "claimed" || Z.status === "claiming") return [Oe("p", "🎁 This gift link has already been used.", "ppp-mute")];
    if (["expired", "refunding", "refunded"].includes(Z.status)) return [Oe("p", "🎁 This gift link has expired.", "ppp-mute")];
    if (Z.status === "pending-deposit") return [Oe("p", `🎁 ${l(Z)} is still sending this gift. Check back in a few minutes.`, "ppp-warn")];
    if (Z.player) return [...A($, Z, !!J.bare), ...ie];
    const fe = !!$.listening && (!($.createdHere || $.brandNew) || !!$.linked || !!$.creditedTo || ($.balance ?? 0n) > 0n || $.entries.length > 0), xe = fe ? ((Gt = e.claimNew) == null ? void 0 : Gt.call(e, $)) ?? null : null, Ze = xe ? (($t = e.replaceOld) == null ? void 0 : $t.call(e, $)) ?? null : null;
    if (xe && Ze)
      return [
        Oe("p", "🎁 A free player is waiting, and this device already has a player you made before. Replace the old one to end up with a single player that has 24 backup words: its balance is sent back first, then it is removed from this device. Or keep both as two separate players.", "ppp-mute"),
        Pn("Replace my old player", Ze, "primary"),
        Pn("Keep both players", xe, "quiet"),
        Pn("Not now", f, "quiet")
      ];
    if (xe)
      return [
        Oe("p", "🎁 This device already has a player you made before. You can claim this free one as a new, separate player with its own passkey. Your existing player, and anything in it, stays exactly as it is; you can switch between them with “Use a different listening wallet”.", "ppp-mute"),
        Pn("Claim it as a new player", xe, "primary"),
        Pn("Not now", f, "quiet")
      ];
    if (fe)
      return [Oe("p", "🎁 You already have a player, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Pn("Forget this gift link here", f, "quiet")];
    const Ke = BigInt(Z.amount), ct = Ec(Ke).toLocaleString(), Qt = Oe(
      "p",
      `🎁 ${l(Z)} sent you ${Pr(Ke)} STX of on-chain music: about ${ct} paid plays.`,
      "ppp-gift"
    ), Et = J.bare ? [] : [Qt], Ht = !!$.listening && ($.createdHere || $.brandNew) && !$.linked && !$.creditedTo && $.step === "fund" && ($.balance ?? 1n) === 0n && !$.depositPending && !$.entries.length, Xt = (Kn = (Tn = $.gate) == null ? void 0 : Tn.gifts) == null ? void 0 : Kn.turnstileSiteKey;
    return Ht ? (Xt && !g.token ? Et.push(Oe("p", "One quick check and it is yours:", "ppp-mute"), b(Xt)) : !t.claiming && !t.error && !t.waiting && !t.retry && k(() => L($)), Et.push(...E($, "Sending your gift…"))) : $.step === "intro" ? J.bare || Et.push(Oe("p", "Tap below and use your face or fingerprint. Your gift arrives in a few seconds.", "ppp-mute")) : $.listening && $.linked ? Et.push(Oe("p", "You already have a player linked to your Stacks wallet, so this free one is for someone new. Know a friend who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Pn("Forget this gift link here", f, "quiet")) : $.listening && ($.balance ?? 0n) > 0n && Et.push(Oe("p", "Your player already has plays, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Pn("Forget this gift link here", f, "quiet")), Et;
  }
  async function re($, J, ie) {
    var Z;
    try {
      const fe = await e.json("/radio/gift/for?wallet=" + encodeURIComponent($));
      if ((Z = fe == null ? void 0 : fe.gift) != null && Z.returnTo) return { ok: !0, funder: fe.gift.returnTo, txId: fe.gift.txid ?? void 0, amount: fe.gift.amount, distinct: 1 };
    } catch {
      if (ie) return { ok: !1 };
    }
    return J();
  }
  const q = Oe("div", "", "ppp-gift-fold");
  let F = 250000n, S = "", P = "";
  const K = ($) => {
    try {
      const J = JSON.parse(e.store.get(Gm($)) || "[]");
      return Array.isArray(J) ? J : [];
    } catch {
      return [];
    }
  }, z = ($, J) => e.store.set(Gm($), JSON.stringify(J.slice(0, 50)));
  async function te($) {
    const J = K($);
    for (const ie of J)
      if (!(ie.view && ["claimed", "refunded", "expired"].includes(ie.view.status)))
        try {
          ie.view = !ie.view || ie.view.status === "pending-deposit" ? await e.json("/radio/gift/confirm", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: ie.id, ...ie.txid ? { txid: ie.txid } : {} }) }) : await e.json("/radio/gift?id=" + ie.id), ie.error = void 0;
        } catch (Z) {
          ie.error = Z.message;
        }
    z($, J), e.changed();
  }
  async function W($) {
    if (S) return;
    S = "Starting your gift…", P = "", e.changed();
    let J = null;
    try {
      J = await e.json("/radio/gift/create", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ gifter: $, amount: F.toString() }) });
      const ie = K($);
      ie.unshift({ id: J.id, code: J.code, amount: F.toString(), at: e.now() }), z($, ie), S = "Approve the gift in your wallet…", e.changed();
      const Z = await e.pay($, J.depositTo, BigInt(J.deposit), J.memo), fe = K($), xe = fe.find((Ze) => Ze.id === J.id);
      xe && (xe.txid = Z, xe.view = { status: "pending-deposit", amount: F.toString(), source: "friend", from: $, label: "", expires: 0 }), z($, fe), P = "Sent ✓ Your link works as soon as the payment confirms (a few minutes).", te($);
    } catch (ie) {
      P = ie.message || "Not sent.";
    } finally {
      S = "", e.changed();
    }
  }
  const ge = ($) => "xtrata.radio.gift.players.v1:" + $, _e = ($) => {
    try {
      const J = JSON.parse(e.store.get(ge($)) || "[]");
      return Array.isArray(J) ? J.filter((ie) => ie && /^[0-9a-f]{16}$/.test(ie.id)) : [];
    } catch {
      return [];
    }
  };
  async function He($, J) {
    var ie;
    if (!S) {
      S = "Checking the player…", P = "", e.changed();
      try {
        const Z = J.tracks.split(/[\s,]+/).filter(Boolean).map((Et) => Number(Et.replace(/^#/, ""))), fe = (J.explicit ?? "").split(/[\s,]+/).map((Et) => Et.replace(/^#/, "")).filter(Boolean).map(Number), xe = d0({ title: J.title.trim(), subtitle: J.subtitle.trim(), tracks: Z, cover: (ie = J.cover) != null && ie.trim() ? Number(J.cover.trim().replace(/^#/, "")) : null, ...fe.length ? { explicit: fe } : {} });
        S = "Sign in your wallet…", e.changed();
        const Ze = { admin: $, hash: y2(xe), issued: e.now() }, Ke = await e.sign($, jL(Ze));
        S = "Making the player…", e.changed();
        const ct = await e.json("/radio/gift/player", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ definition: xe, request: Ze, signature: Ke }) }), Qt = _e($).filter((Et) => Et.id !== ct.id);
        Qt.unshift({ id: ct.id, title: ct.title, tracks: ct.tracks }), e.store.set(ge($), JSON.stringify(Qt.slice(0, 30))), P = `${ct.existing ? "That player already exists" : "Player made"} ✓ “${ct.title}” · ${ct.tracks} songs. Pick it below for a batch.`;
      } catch (Z) {
        P = Z.message || "Not made.";
      } finally {
        S = "", e.changed();
      }
    }
  }
  const N = ($, J) => OL($ || location.origin + "/radio.html", J), H = ($) => {
    try {
      const J = JSON.parse(e.store.get(qm($)) || "[]");
      return Array.isArray(J) ? J.filter((ie) => ie && /^[0-9a-f]{16}$/.test(ie.id) && Array.isArray(ie.codes)) : [];
    } catch {
      return [];
    }
  }, ae = ($, J) => e.store.set(qm($), JSON.stringify([...J.filter((ie) => ie.codes.length), ...J.filter((ie) => !ie.codes.length)].slice(0, 80))), Ee = ($) => !!$.view && $.view.status === "live" && $.view.copies.waiting + $.view.copies.claiming + $.view.copies.refunding === 0, Ce = ($, J) => e.json($, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(J) });
  let Ne = 0;
  async function pt($) {
    const J = H($);
    for (const Z of J)
      if (!Ee(Z))
        try {
          Z.view = !Z.view || Z.view.status === "pending-deposit" ? await Ce("/radio/gift/batch/confirm", { id: Z.id, ...Z.txid ? { txid: Z.txid } : {} }) : await e.json("/radio/gift/batch?id=" + Z.id), Z.error = void 0;
        } catch (fe) {
          Z.error = fe.message;
        }
    try {
      const Z = await e.json("/radio/gift/batches?creator=" + encodeURIComponent($));
      for (const fe of (Z == null ? void 0 : Z.batches) ?? []) {
        const xe = J.find((Ze) => Ze.id === fe.id);
        if (xe) {
          xe.error || (xe.view = fe);
          continue;
        }
        J.push({ id: fe.id, codes: [], count: fe.count, amount: fe.amount, label: fe.label, player: fe.player, depositTo: "", deposit: fe.deposit, memo: fe.memo, at: 0, view: fe });
      }
    } catch {
    }
    const ie = /* @__PURE__ */ new Map();
    for (const Z of H($)) (!ie.has(Z.id) || Z.codes.length > ie.get(Z.id).codes.length) && ie.set(Z.id, Z);
    for (const Z of J) {
      const fe = ie.get(Z.id);
      fe ? ie.set(Z.id, { ...fe, view: Z.view ?? fe.view, error: Z.error, txid: fe.txid ?? Z.txid, codes: fe.codes.length >= Z.codes.length ? fe.codes : Z.codes, depositTo: fe.depositTo || Z.depositTo }) : ie.set(Z.id, Z);
    }
    ae($, [...ie.values()]), e.changed();
  }
  async function Qe($, J) {
    const ie = H($).find((Z) => Z.id === J);
    if (!(!ie || !ie.depositTo || S)) {
      S = "Approve the payment in your wallet…", P = "", e.changed();
      try {
        const Z = await e.pay($, ie.depositTo, BigInt(ie.deposit), ie.memo), fe = H($), xe = fe.find((Ze) => Ze.id === J);
        xe && (xe.txid = Z), ae($, fe), P = "Paid ✓ Your links work as soon as the payment confirms (a few minutes).", S = "", pt($);
      } catch (Z) {
        P = `${/cancel/i.test(Z.message) ? "Payment cancelled." : Z.message || "Not paid."} Your links are saved below. Tap Pay now when you are ready.`;
      } finally {
        S = "", e.changed();
      }
    }
  }
  async function be($, J, ie, Z) {
    if (S) return;
    if (!J.ok) {
      P = J.reason, e.changed();
      return;
    }
    S = "Sign in your wallet…", P = "", e.changed();
    let fe = null;
    try {
      const xe = { creator: $, count: J.count, amount: J.amount.toString(), label: ie, issued: e.now(), ...Z ? { player: Z } : {} }, Ze = await e.sign($, UN(xe));
      S = "Making your links…", e.changed(), fe = await Ce("/radio/gift/batch", { request: xe, signature: Ze });
      const Ke = H($);
      Ke.unshift({ id: fe.id, codes: fe.codes, count: J.count, amount: fe.amount, label: ie, player: Z ?? null, depositTo: fe.depositTo, deposit: fe.deposit, memo: fe.memo, at: e.now() }), ae($, Ke);
    } catch (xe) {
      P = xe.message || "Not made.", S = "", e.changed();
      return;
    }
    S = "", e.changed(), await Qe($, fe.id);
  }
  async function ne($, J, ie) {
    if (!S) {
      S = "Sign in your wallet (nothing is spent)…", P = "", e.changed();
      try {
        const Z = { creator: $, batch: J, days: ie, issued: e.now() }, fe = await e.sign($, VN(Z));
        S = "Extending…", e.changed();
        const xe = await Ce("/radio/gift/batch/extend", { request: Z, signature: fe }), Ze = H($);
        for (const Ke of (xe == null ? void 0 : xe.batches) ?? []) {
          const ct = Ze.find((Qt) => Qt.id === Ke.id);
          ct && (ct.view = Ke, ct.error = void 0);
        }
        ae($, Ze), P = xe != null && xe.extended ? `Extended ✓ ${xe.extended === 1 ? "That batch has" : `${xe.extended} batches have`} ${ie} more days.` : "There was nothing live to extend.";
      } catch (Z) {
        P = /cancel/i.test(Z.message || "") ? "Cancelled. Nothing changed." : Z.message || "Not extended.";
      } finally {
        S = "", e.changed();
      }
    }
  }
  const le = ($) => Math.max(0, Math.ceil(($ - e.now()) / 864e5));
  function C($, J) {
    const ie = J.filter((xe) => {
      var Ze;
      return ((Ze = xe.view) == null ? void 0 : Ze.status) === "live" && xe.view.copies.waiting > 0;
    });
    if (!ie.length) return null;
    const Z = Math.min(...ie.map((xe) => xe.view.expires)), fe = Oe("p", "", "ppp-batch-extend");
    fe.append(Oe("span", `${ie.length} live ${ie.length === 1 ? "batch" : "batches"} · the first runs out in ${le(Z)} days. Extend ${ie.length === 1 ? "it" : "them all"}: `));
    for (const xe of Rm) {
      const Ze = Pn(`+${xe} days`, () => void ne($, "all", xe), "tiny");
      Ze.disabled = !!S, fe.append(Ze);
    }
    return fe;
  }
  const v = () => _(!!Te.value, Ve.value, at.value);
  function _($, J, ie) {
    const Z = J === "max" ? DN($) : Number(J), fe = O2(Z, $), xe = Number(ie);
    return !Number.isInteger(xe) || xe < 1 || xe > Nc ? { ok: !1, reason: `Make 1 to ${Nc} copies at a time.`, album: $, plays: Z, amount: fe, count: xe } : jN(fe) ? { ok: !0, reason: "", album: $, plays: Z, amount: fe, count: xe, bill: FN(xe, fe, $) } : { ok: !1, reason: "Each copy must be 0.01 to 1 STX.", album: $, plays: Z, amount: fe, count: xe };
  }
  const O = () => {
    var $;
    return (($ = e.batchDays) == null ? void 0 : $.call(e)) ?? RN;
  }, Q = ($ = v()) => {
    if (!$.ok) return $.reason;
    const J = $.bill;
    return `Each copy: ${$.plays.toLocaleString()} paid plays (${Pr(J.holders)} to song holders, ${Pr(J.fees)} network fees)${$.album ? `, ${Pr(J.float)} for the album’s likes` : ""}, ${Pr(J.reserve)} kept so a listener can return what is left, + ${Pr(J.sendFee)} to send it = ${Pr(J.perCopy)} STX. ${$.count} copies = ${Pr(J.total)} STX, paid now in one payment. Copies nobody claims within ${O()} days come back to you, and you can extend that at any time.`;
  }, oe = ($, J) => J.codes.map((ie) => N($, ie)), Se = Oe("input");
  Se.type = "range", Se.min = String(g2), Se.max = String(l0), Se.step = "10000", Se.value = String(F), Se.setAttribute("aria-label", "Gift amount");
  const ve = Oe("p", "", "ppp-gift-amount"), ue = Pn("", () => {
    const $ = e.main();
    $ && W($);
  }, "primary"), ee = () => {
    ve.textContent = we(), ue.textContent = `Gift ${Pr(F)} STX`;
  };
  Se.oninput = () => {
    F = BigInt(Se.value), ee();
  };
  const we = () => `${Pr(F)} STX · about ${Ec(F).toLocaleString()} paid plays · you pay ${Pr(F + Fu)} STX with the network fee`;
  ee();
  const Xe = Oe("input");
  Xe.maxLength = 60, Xe.placeholder = "Title, e.g. Proof of Sound", Xe.setAttribute("aria-label", "Player title");
  const ut = Oe("input");
  ut.maxLength = 80, ut.placeholder = "Artist (optional)", ut.setAttribute("aria-label", "Player subtitle");
  const Je = Oe("textarea");
  Je.rows = 3, Je.placeholder = "Radio song numbers in play order, e.g. 1021, 1022, 1023", Je.setAttribute("aria-label", "Songs");
  const ft = Oe("input");
  ft.placeholder = "Explicit songs (optional): their numbers, e.g. 1022. Never played unless asked for, with a warning", ft.setAttribute("aria-label", "Explicit songs");
  const tt = Oe("input");
  tt.inputMode = "numeric", tt.placeholder = "Cover inscription number (optional), shown when the album loads", tt.setAttribute("aria-label", "Cover inscription");
  const Te = Oe("select");
  Te.setAttribute("aria-label", "Batch album");
  const Ve = Oe("select");
  Ve.setAttribute("aria-label", "Plays per copy");
  for (const $ of [.../* @__PURE__ */ new Set([50, 100, 250, ...lf])].sort((J, ie) => J - ie)) Ve.append(Ic(`${$.toLocaleString()} plays`, String($)));
  Ve.append(Ic("Max (1 STX)", "max")), Ve.value = String(lf[0]);
  const at = Oe("input");
  at.type = "number", at.min = "1", at.max = String(Nc), at.value = "10", at.setAttribute("aria-label", "Copies");
  const jt = Oe("input");
  jt.maxLength = 40, jt.placeholder = "Label, e.g. Opera launch", jt.setAttribute("aria-label", "Batch label");
  const Fn = Oe("p", "", "ppp-mute"), qe = () => {
    Fn.textContent = Q();
  };
  for (const $ of [Te, Ve, at])
    $.oninput = qe, $.onchange = qe;
  qe();
  let I = null, D = 0;
  async function se() {
    D = e.now();
    try {
      I = JN(await e.json("/radio/giveaway/players"));
    } catch {
      I = { ok: !1, text: "The wall could not be read just now." };
    }
    e.changed();
  }
  const ce = ($, J) => {
    var Z;
    if (((Z = Vm(H($), e.now()).next) == null ? void 0 : Z.n) !== J.n) {
      P = "That batch is already made. Check again.", e.changed();
      return;
    }
    be($, _(!1, String(J.plays), String(J.count)), J.label);
  };
  function ke($) {
    var Ze;
    const J = Vm(H($), e.now()), ie = y0(), Z = Oe("div", "", "ppp-drop");
    Z.append(
      Oe("p", `The ${ie.players.toLocaleString("en-GB")} players (admin) · ${J.done} of ${ie.batches} batches live`, "ppp-cyan"),
      Oe("p", `${ie.tiers.map((Ke) => `${Ke.count} ${ji(Ke.id).name}`).join(", ")}. ${ie.batches} batches, ${Pr(ie.deposit)} STX in all, paid from this wallet. One batch at a time, top to bottom: each is a signature, then a payment. The links are saved on this device the moment they are made, so make every batch in this browser.`, "ppp-mute")
    );
    const fe = Oe("ol", "", "ppp-gift-list ppp-drop-steps");
    for (const Ke of J.steps) {
      const ct = Oe("li"), Qt = Ke.state === "live" ? "✓" : Ke.state === "touched" ? "!" : Ke.state === "todo" ? "○" : "…";
      if (ct.append(Oe("span", `${Qt} ${Ke.step.n}. ${ji(Ke.step.tier).name} · ${Ke.step.count} × ${Ke.step.plays.toLocaleString("en-GB")} plays · ${Pr(Ke.step.deposit)} STX`, "t"), Oe("span", Ke.detail, Ke.state === "live" ? "ppp-ok" : Ke.state === "touched" ? "ppp-warn" : "ppp-mute")), Ke.state === "todo" && ((Ze = J.next) == null ? void 0 : Ze.n) === Ke.step.n) {
        const Et = Pn("Sign and pay", () => ce($, Ke.step), "tiny");
        Et.disabled = !!S, ct.append(Et);
      }
      if (Ke.state === "unpaid" && Ke.batch) {
        const Et = Pn("Pay now", () => void Qe($, Ke.batch.id), "tiny");
        Et.disabled = !!S, ct.append(Et);
      }
      fe.append(ct);
    }
    Z.append(fe);
    for (const Ke of J.problems) Z.append(Oe("p", Ke, "ppp-warn"));
    J.ready ? Z.append(
      Oe("p", `All ${ie.batches} batches are live: ${J.codes.length.toLocaleString("en-GB")} links, none claimed. Copy them, then in Terminal (in the xtrata-2.0 folder) run:  node scripts/load-players-wall.mjs`, "ppp-ok"),
      Kr("drop-copy", `Copy the ${J.codes.length.toLocaleString("en-GB")} links`, () => J.codes.join(`
`), "tiny", e.changed)
    ) : Z.append(Oe("p", "The links can be copied for the wall once every batch is live.", "ppp-mute")), e.now() - D > 6e4 && se(), I && Z.append(Oe("p", I.text, I.ok ? "ppp-ok" : "ppp-mute"));
    const xe = Pn("Check again", () => {
      Ne = e.now(), pt($), se();
    }, "tiny");
    return xe.disabled = !!S, Z.append(xe), Z;
  }
  function Ge($, J, ie) {
    const Z = J.view, fe = Z == null ? void 0 : Z.copies, xe = J.error ? J.error : !Z || Z.status === "pending-deposit" ? J.txid ? "payment confirming…" : "waiting for your payment" : `${fe.claimed} of ${Z.count} claimed${fe.refunding + fe.refunded ? ` · ${fe.refunded} refunded${fe.refunding ? `, ${fe.refunding} on their way` : ""}` : ""}`, Ze = Oe("li");
    if (Ze.append(Oe("span", `${J.label || "Batch"} · ${J.count} × ${Pr(BigInt(J.amount))} STX`, "t"), Oe("span", xe, "ppp-mute")), !J.txid && J.depositTo && (!Z || Z.status === "pending-deposit") && Ze.append(Pn("Pay now", () => void Qe($, J.id), "tiny")), (Z == null ? void 0 : Z.status) === "live" && fe.waiting > 0) {
      Ze.append(Oe("span", `${le(Z.expires)} days left`, "ppp-mute"));
      for (const Ke of Rm) {
        const ct = Pn(`+${Ke}`, () => void ne($, J.id, Ke), "tiny");
        ct.title = `Extend this batch by ${Ke} days (a signature, no payment)`, ct.setAttribute("aria-label", `Extend ${J.label || "this batch"} by ${Ke} days`), ct.disabled = !!S, Ze.append(ct);
      }
    }
    if (J.codes.length && (Z == null ? void 0 : Z.status) === "live") {
      const Ke = oe(ie, J);
      Ze.append(
        Kr("batch-copy:" + J.id, "Copy all links", () => Ke.join(`
`), "tiny", e.changed),
        Kr("batch-csv:" + J.id, "Copy as CSV", () => ["copy,link", ...Ke.map((ct, Qt) => `${Qt + 1},${ct}`)].join(`
`), "tiny", e.changed)
      );
    } else J.codes.length || Ze.append(Oe("span", "links were made on another device", "ppp-mute"));
    return Ze;
  }
  const ze = Oe("select");
  ze.setAttribute("aria-label", "Plays in each copy");
  for (const $ of [.../* @__PURE__ */ new Set([50, 100, 250, ...lf])].sort((J, ie) => J - ie)) ze.append(Ic(`${$.toLocaleString()} plays`, String($)));
  ze.value = "50";
  const ot = Oe("input");
  ot.type = "number", ot.min = "1", ot.max = String(Nc), ot.value = "10", ot.setAttribute("aria-label", "How many copies");
  const lt = Oe("input");
  lt.maxLength = 40, lt.placeholder = "A note recipients see, e.g. Launch week (optional)", lt.setAttribute("aria-label", "Note for recipients");
  const he = Oe("p", "", "ppp-mute");
  function Vt($, J, ie) {
    const Z = () => _(!0, ze.value, ot.value), fe = () => {
      he.textContent = Q(Z());
    };
    for (const Ht of [ze, ot])
      Ht.oninput = fe, Ht.onchange = fe;
    fe();
    const xe = () => (lt.value.trim() || J.title).replace(/[^ -~]/g, "").slice(0, 40), Ze = Pn("Sign, pay and make links", () => {
      be($, Z(), xe(), J.id);
    }, "primary");
    Ze.disabled = !!S;
    const Ke = (Ht, Xt) => {
      const Gt = Oe("label", Ht);
      return Gt.append(Xt), Gt;
    }, ct = [
      Oe("p", "Each copy is a link. Whoever opens it gets this album with its own plays, paid for by you. You pay for every copy now, in one payment; copies nobody claims come back to you when their time runs out, and you can extend that.", "ppp-mute"),
      Ke("Plays in each ", ze),
      Ke("Copies ", ot),
      lt,
      he,
      Ze
    ];
    e.now() - Ne > 3e4 && (Ne = e.now(), pt($));
    const Qt = H($).filter((Ht) => Ht.player === J.id);
    if (Qt.length) {
      const Ht = Oe("ul", "", "ppp-gift-list");
      for (const Xt of Qt.slice(0, 10)) Ht.append(Ge($, Xt, ie));
      ct.push(Ht);
    }
    const Et = C($, H($));
    return Et && ct.push(Et), S && ct.push(Oe("p", S, "ppp-cyan")), P && ct.push(Oe("p", P, /✓/.test(P) ? "ppp-ok" : "ppp-warn")), ct;
  }
  function on($) {
    var fe, xe;
    const J = (fe = $.gate) == null ? void 0 : fe.gifts;
    if (!(J != null && J.enabled) || !J.admin || ["off", "elsewhere", "unsupported"].includes($.step)) return null;
    const ie = e.main(), Z = [Oe("p", "Make an album and fund copies of it to give away.", "ppp-mute")];
    if (!ie)
      Z.push(Oe("p", "Connect a Stacks wallet (Xverse or Leather) to make albums."), Pn("Connect Stacks wallet", Vu, "primary"));
    else if (J.admin) {
      const Ze = Oe("div", "", "ppp-gift-admin"), Ke = (Xt, Gt) => {
        const $t = Oe("label", Xt);
        return $t.append(Gt), $t;
      }, ct = _e(ie);
      Ze.append(
        Oe("p", "Gift players (admin) · an album that comes with the gift", "ppp-cyan"),
        Xe,
        ut,
        Je,
        tt,
        ft,
        Pn("Sign and make player", () => void He(ie, { title: Xe.value, subtitle: ut.value, tracks: Je.value, cover: tt.value, explicit: ft.value }))
      );
      const Qt = Pn("Sign, pay and make links", () => {
        be(ie, v(), jt.value.trim(), Te.value || void 0);
      });
      Qt.disabled = !!S;
      const Et = Te.value;
      Te.replaceChildren(Ic("No album (starter copies)", ""), ...ct.map((Xt) => Ic(`${Xt.title} · ${Xt.tracks} songs`, Xt.id))), ct.some((Xt) => Xt.id === Et) && (Te.value = Et), qe(), Ze.append(
        Oe("p", `Prefunded batch (admin) · you pay up front, unclaimed copies come back to you after ${O()} days unless you extend`, "ppp-cyan"),
        Ke("Album ", Te),
        Ke("Plays each ", Ve),
        Ke("Copies ", at),
        jt,
        Fn,
        Qt
      ), e.now() - Ne > 3e4 && (Ne = e.now(), pt(ie));
      const Ht = H(ie);
      if (Ht.length) {
        const Xt = Oe("ul", "", "ppp-gift-list");
        for (const $t of Ht.slice(0, 20)) Xt.append(Ge(ie, $t, ((xe = $.gate) == null ? void 0 : xe.radioUrl) ?? null));
        Ze.append(Xt);
        const Gt = C(ie, Ht);
        Gt && Ze.append(Gt);
      }
      Ze.append(ke(ie)), Z.push(Ze);
    }
    return S && Z.push(Oe("p", S, "ppp-cyan")), P && Z.push(Oe("p", P, /✓/.test(P) ? "ppp-ok" : "ppp-warn")), q.replaceChildren(...Z), q;
  }
  return { banner: Y, funder: re, renderFold: on, copies: Vt, liveGift: i, incomingAlbum: a, incomingStarter: u, setAside: f, pendingCode: () => t && !t.done && (!t.view || t.view.status === "live") ? t.code : null, inProgress: M };
}
const eB = [
  { value: "recent", label: "Recently played" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title A–Z" }
];
function tB(e) {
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
const nB = (e) => {
  var t, n, r;
  return [(t = e.player) == null ? void 0 : t.title, (n = e.player) == null ? void 0 : n.subtitle, e.label, `#${e.slot}`, ...(((r = e.player) == null ? void 0 : r.tracks) ?? []).filter((s) => !s.hidden).flatMap((s) => [s.title, s.artist])].filter(Boolean).join(" ").toLowerCase();
};
function rB(e, t) {
  const n = t.query.toLowerCase().split(/\s+/).filter(Boolean), r = e.filter((o) => (!t.pinnedOnly || t.pins.has(o.slot)) && (() => {
    const i = nB(o);
    return n.every((a) => i.includes(a));
  })()), s = {
    recent: (o, i) => (t.recents[i.slot] ?? 0) - (t.recents[o.slot] ?? 0) || i.slot - o.slot,
    newest: (o, i) => i.slot - o.slot,
    oldest: (o, i) => o.slot - i.slot,
    title: (o, i) => {
      var a, u;
      return (((a = o.player) == null ? void 0 : a.title) ?? "").localeCompare(((u = i.player) == null ? void 0 : u.title) ?? "") || o.slot - i.slot;
    }
  };
  return r.sort((o, i) => Number(t.pins.has(i.slot)) - Number(t.pins.has(o.slot)) || s[t.sort](o, i));
}
function oB(e, t = 100) {
  const n = Object.entries(e).sort((r, s) => s[1] - r[1]).slice(0, t);
  return Object.fromEntries(n.map(([r, s]) => [Number(r), s]));
}
const Vh = /* @__PURE__ */ new Set(), Zc = (e) => (Vh.add(e), () => {
  Vh.delete(e);
}), Xu = () => {
  for (const e of [...Vh])
    try {
      e();
    } catch {
    }
}, Km = "xtrata:al-thumb:v1:", m0 = "-", Cc = 96, sB = 24 * 1024 * 1024, sr = /* @__PURE__ */ new Map(), Ym = /* @__PURE__ */ new Set(), Xh = [];
let yf = !1, mf;
const Qc = (e, t) => {
  try {
    if (t === void 0) return window.localStorage.getItem(Km + e);
    window.localStorage.setItem(Km + e, t);
  } catch {
  }
  return null;
};
function w0(e) {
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
          r.width = r.height = Cc, s.fillStyle = "#143a40", s.fillRect(0, 0, Cc, Cc), s.drawImage(o, (o.naturalWidth - a) / 2, (o.naturalHeight - a) / 2, a, a, 0, 0, Cc, Cc), t(r.toDataURL("image/jpeg", 0.82));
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
async function iB(e) {
  var u, d, f, l, g;
  const t = await fetch("/inscription/" + e, { signal: AbortSignal.timeout(6e4) }), n = (t.headers.get("content-type") || "").toLowerCase();
  if (!t.ok)
    return await ((u = t.body) == null ? void 0 : u.cancel()), null;
  if (n.startsWith("image/"))
    return await ((d = t.body) == null ? void 0 : d.cancel()), "/inscription/" + e;
  if (!n.includes("text/html"))
    return await ((f = t.body) == null ? void 0 : f.cancel()), "";
  let r = "", s = 0;
  const o = (b) => {
    let k = 0;
    for (; ; ) {
      const y = r.slice(k).search(/<img\b/i);
      if (y < 0)
        return r = b ? "" : r.slice(Math.max(0, r.length - 4)), null;
      const L = k + y, U = r.indexOf(">", L);
      if (U < 0)
        return r = r.slice(L), null;
      const j = r.slice(L, U + 1), A = j.match(/\bsrc="(data:image\/[^"]+)"/i);
      if (A) return A[1].replace(/&amp;/g, "&");
      const E = j.match(/\bsrc=["'](?:https?:\/\/(?:radio\.)?xtrata\.xyz)?\/inscription\/(\d{1,9})["']/i);
      if (E) return "/inscription/" + E[1];
      k = U + 1;
    }
  }, i = (g = (l = t.body) == null ? void 0 : l.getReader) == null ? void 0 : g.call(l);
  if (!i)
    return r = await t.text(), o(!0) ?? "";
  const a = new TextDecoder();
  for (; ; ) {
    const { done: b, value: k } = await i.read();
    if (b) break;
    s += k.byteLength, r += a.decode(k, { stream: !0 });
    const y = o(!1);
    if (y)
      return await i.cancel(), y;
    if (s > sB)
      return await i.cancel(), null;
  }
  return r += a.decode(), o(!0) ?? "";
}
async function aB() {
  if (!yf) {
    yf = !0;
    try {
      for (; Xh.length; ) {
        const e = Xh.shift();
        if (!sr.has(e))
          try {
            const t = await iB(e);
            if (t === null) continue;
            if (!t) {
              sr.set(e, ""), Qc(e, m0), Xu();
              continue;
            }
            const n = await w0(t);
            sr.set(e, n), n.startsWith("data:image/jpeg") && Qc(e, n), Xu();
          } catch {
          }
      }
    } finally {
      yf = !1;
    }
  }
}
function xo(e, t) {
  if (t && !sr.get(e) ? (sr.set(e, t), w0(t).then((r) => {
    r !== t && (sr.set(e, r), r.startsWith("data:image/jpeg") && Qc(e, r), Xu());
  })) : t === "" && !sr.has(e) && sr.set(e, ""), sr.has(e)) return sr.get(e);
  const n = Qc(e);
  if (n != null) {
    const r = n === m0 ? "" : n;
    return sr.set(e, r), r;
  }
  return Ym.has(e) || (Ym.add(e), Xh.push(e), mf || (mf = setTimeout(() => {
    mf = void 0, aB();
  }, 1200))), "";
}
function Kl(e) {
  if (sr.has(e)) return sr.get(e);
  const t = Qc(e);
  if (t == null) return null;
  const n = t === m0 ? "" : t;
  return sr.set(e, n), n;
}
const wf = /* @__PURE__ */ new Map(), bf = /* @__PURE__ */ new Set();
function Ma(e) {
  return !e || !Number.isSafeInteger(e) || e < 0 ? "" : wf.has(e) ? wf.get(e) : (bf.has(e) || (bf.add(e), fetch("/inscription/" + e, { signal: AbortSignal.timeout(2e4) }).then(async (t) => {
    var r, s, o, i;
    const n = (t.headers.get("content-type") || "").toLowerCase();
    if (!t.ok)
      throw await ((r = t.body) == null ? void 0 : r.cancel()), new Error("no cover");
    return n.startsWith("image/") ? (await ((s = t.body) == null ? void 0 : s.cancel()), "/inscription/" + e) : n.includes("text/html") ? (((o = (await t.text()).match(/<img[^>]+src="(data:image\/[^"]+)"/i)) == null ? void 0 : o[1]) ?? "").replace(/&amp;/g, "&") : (await ((i = t.body) == null ? void 0 : i.cancel()), "");
  }).then((t) => {
    wf.set(e, t), Xu();
  }).catch(() => {
    bf.delete(e);
  })), "");
}
const Ta = 12, cB = 5e3, yr = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Na = (e, t, n = "") => {
  const r = yr("button", e, n);
  return r.type = "button", r.onclick = t, r;
};
function lB(e) {
  let t, n = [], r = 0, s = !1, o = !1, i = -1 / 0, a = "", u = "recent", d = !1, f = Ta;
  const l = yr("div", "", "ppp-shelf-box");
  Zc(() => e.changed());
  const g = (z) => "xtrata.radio.shelf.pins.v1:" + z, b = (z) => "xtrata.radio.shelf.recent.v1:" + z, k = (z, te) => {
    try {
      return JSON.parse(e.store.get(z) || "null") ?? te;
    } catch {
      return te;
    }
  }, y = (z) => new Set(k(g(z), []).filter((te) => Number.isSafeInteger(te))), L = (z) => {
    const te = k(b(z), {}), W = {};
    for (const [ge, _e] of Object.entries(te)) Number.isSafeInteger(Number(ge)) && typeof _e == "number" && (W[Number(ge)] = _e);
    return W;
  };
  async function U(z) {
    if (!s) {
      s = !0, o = !1;
      try {
        const te = [];
        let W = 0, ge = 0;
        for (let _e = 0; _e < cB / 100 + 1; _e++) {
          const He = await e.json(`/radio/gift/shelf?root=${encodeURIComponent(z)}&after=${W}&limit=100`);
          if (te.push(...tB(He == null ? void 0 : He.shelf)), ge = Number(He == null ? void 0 : He.total) || te.length, !(He != null && He.next) || !Number.isSafeInteger(He.next)) break;
          W = He.next;
        }
        z === t && (n = te, r = ge, i = e.now());
      } catch {
        o = !0;
      } finally {
        s = !1, e.changed();
      }
    }
  }
  const j = () => {
    i = -1 / 0;
  }, A = yr("input");
  A.type = "search", A.placeholder = "Search title, artist or #", A.setAttribute("aria-label", "Search your albums"), A.oninput = () => {
    a = A.value, f = Ta, e.changed();
  };
  const E = yr("select");
  E.setAttribute("aria-label", "Sort albums");
  for (const z of eB) {
    const te = document.createElement("option");
    te.value = z.value, te.textContent = z.label, E.append(te);
  }
  E.onchange = () => {
    u = E.value, f = Ta, e.changed();
  };
  const M = Na("", () => {
    d = !d, f = Ta, e.changed();
  }, "tiny"), Y = yr("div", "", "ppp-shelf-tools");
  Y.append(A, E, M);
  const re = yr("div"), q = yr("div");
  function F(z) {
    const te = z.step === "off" || z.step === "elsewhere" ? void 0 : z.root;
    if (te !== t && (t = te, n = [], r = 0, i = -1 / 0, f = Ta), !te || z.walletCannotAlbums) return null;
    if (!s && e.now() - i > 5 * 6e4 && U(te), !n.length)
      return o ? (q.replaceChildren(yr("p", "Could not read your albums right now. They are safe in your wallet.", "ppp-warn"), Na("Try again", () => {
        i = -1 / 0, e.changed();
      }, "quiet")), l.replaceChildren(q), l) : null;
    const W = y(te), ge = L(te), _e = rB(n.filter((N) => {
      var H;
      return !((H = e.archived) != null && H.call(e, N.player.id));
    }), { query: a, sort: u, pinnedOnly: d, pins: W, recents: ge });
    A.value !== a && (A.value = a), E.value = u, M.textContent = d ? "★ Pinned only" : "☆ Pinned only", M.setAttribute("aria-pressed", String(d));
    const He = [];
    if (z.slot > 0 && He.push(Na("← My player", () => e.open(0), "quiet")), !_e.length) He.push(yr("p", "No album matches that.", "ppp-mute"));
    else {
      const N = yr("ul", "", "ppp-shelf-list");
      for (const H of _e.slice(0, f)) {
        const ae = yr("li", "", H.slot === z.slot ? "now" : ""), Ee = W.has(H.slot), Ce = Na(Ee ? "★" : "☆", () => {
          const _ = new Set(W);
          Ee ? _.delete(H.slot) : _.add(H.slot), e.store.set(g(te), JSON.stringify([..._])), e.changed();
        }, "tiny");
        Ce.setAttribute("aria-label", Ee ? `Unpin ${H.player.title}` : `Pin ${H.player.title}`);
        const Ne = [H.player.subtitle, `${Ur(H.player).length} ${Ur(H.player).length === 1 ? "song" : "songs"}`, H.state === "sending" ? "arriving…" : ""].filter(Boolean).join(" · "), pt = H.slot === z.slot, Qe = Na(pt ? "Playing" : "Select", () => {
          e.store.set(b(te), JSON.stringify(oB({ ...ge, [H.slot]: e.now() }))), e.open(H.slot);
        }, pt ? "tiny ppp-pick" : "tiny primary ppp-pick");
        Qe.disabled = pt, Qe.setAttribute("aria-label", pt ? `${H.player.title}, playing now` : `Open ${H.player.title}`);
        const be = Ur(H.player)[0], ne = H.player.cover ?? (be == null ? void 0 : be.id), le = ne ? xo(String(ne)) : "", C = yr("span", "", "ppp-shelf-art");
        if (le) {
          const _ = document.createElement("img");
          _.src = le, _.alt = "", _.decoding = "async", C.append(_);
        } else C.textContent = "💿";
        const v = yr("span", "", "ppp-shelf-txt");
        v.append(yr("span", H.player.title, "t"), yr("span", Ne, "ppp-mute")), ae.append(Ce, C, v, Qe), N.append(ae);
      }
      He.push(N), _e.length > f && He.push(Na(`Show more (${_e.length - f} left)`, () => {
        f += Ta, e.changed();
      }, "quiet"));
    }
    return o && He.push(yr("p", "Could not refresh your albums just now. This is the last list read.", "ppp-mute")), re.replaceChildren(...He), l.firstChild !== Y && l.replaceChildren(Y, re), l;
  }
  return { render: F, invalidate: j, count: () => r || n.length, latest: () => {
    if (!t || !n.length) return null;
    const z = L(t), te = [...n].filter((W) => W.player).sort((W, ge) => (z[ge.slot] ?? 0) - (z[W.slot] ?? 0) || ge.slot - W.slot)[0];
    return te ? { slot: te.slot, title: te.player.title } : null;
  }, all: () => n };
}
const Wm = "http://www.w3.org/2000/svg", uB = [
  ["#ececec", "M17 65 18 66V191L243 192 424 391H427L609 192H729L730 191H833V66L834 65 833 64H558L426 209H424L292 64H18zM29 119 32 117 271 118 423 284H428L580 118H794L795 117 820 118 822 120V179L821 180H603L428 372 424 373 248 180H31L30 179zM29 77 31 75 287 76 425 227 447 205 564 76 816 75 822 77V105L820 107H582L574 107 426 268H424L277 107H31L29 105z"],
  ["#3a7db5", "M812 193 809 197 760 238H620L605 253 589 272 436 439 541 555 621 641H759L764 643 809 681 825 682 826 681 822 676 784 645V643L792 641H837L758 555 753 552H742L640 440V437L734 333 741 326 755 325 807 268 836 239V238H784L783 235 791 227 828 196V194L826 193zM657 326H719L720 329 667 387H664V390L625 433 621 439 674 498 704 529 721 549 720 552H657L555 441 556 437zM626 251H802L803 254 748 313H651L537 438V440L648 562 652 565H750L797 616 804 625 803 628H627L455 441V439L463 429zM23 193 34 205 69 235 68 238H15V239L19 241 94 323 101 326H110L211 436V440L113 548 109 552H99L94 554 17 638 16 641H63L67 643V645L28 678 26 681 27 682 43 681 90 641H230L309 556 354 505 384 474 399 456 406 450 414 441V439L231 238H92L41 196 40 193zM136 326H193L195 327 295 437V442L279 458 194 552H131L130 549 230 439 179 381 174 377 132 331V328zM49 251H226L344 380 395 438V442L224 628H48L47 625 101 565H199L299 457 314 439 300 422 199 313H103L48 255z"],
  ["#e98a32", "M834 687 831 684H822L817 686 812 684 811 685H606L427 490 423 491 413 501 246 685H28L27 684 18 685 17 689 18 791H288L291 790 424 644H427L562 791H831L833 790zM30 700 32 697H252L424 509H427L597 695 601 697H818L821 701V775L819 778H567L460 660 427 626 422 627 411 638 284 778H32L30 773z"]
];
function Gu(e = "", t = !1) {
  const n = document.createElementNS(Wm, "svg");
  n.setAttribute("viewBox", "0 40 850 770"), n.setAttribute("aria-hidden", "true"), e && n.setAttribute("class", e);
  for (const [r, s] of uB) {
    const o = document.createElementNS(Wm, "path");
    o.setAttribute("fill-rule", "evenodd"), o.setAttribute("fill", t ? "currentColor" : r), o.setAttribute("d", s), n.append(o);
  }
  return n;
}
const Pt = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, Jn = (e, t, n, r = !1) => {
  const s = Pt("button", e, t);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, F2 = (e) => e.toLocaleString(), Jm = { gift: ["Picked", "Passkey", "Listen"], fresh: ["Welcome", "Passkey", "Listen"] }, dB = (e) => e === "gift" || e === "new" ? 1 : e === "arriving" ? 2 : e === "landed" ? 3 : -1;
function qu(e, t) {
  const n = Pt("ol", "al-steps");
  return n.setAttribute("aria-label", t >= e.length ? "All steps done" : `Step ${t + 1} of ${e.length}: ${e[t]}`), e.forEach((r, s) => {
    const o = Pt("li", s < t ? "is-done" : s === t ? "is-now" : "");
    o.append(Pt("i", "", s < t ? "✓" : String(s + 1)), Pt("span", "", r)), n.append(o);
  }), n;
}
function fB() {
  const e = Pt("div", "tier-disc tier-disc--mid");
  return e.dataset.tier = "mystery", e.setAttribute("role", "img"), e.setAttribute("aria-label", "A player waiting to be opened"), e.append(Pt("span", "tier-disc__mark", "?")), e;
}
const rr = {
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
}, hB = (e) => e ? `Disc ${e} is yours` : rr.gift.title, pB = (e, t, n = !1) => n ? "What is inside? Play it to find out." : e ? `${F2(e)} plays inside. Every play pays the artist.` : "Every play pays the artist.", gB = (e) => e ? `${F2(e)} plays. Every one pays the artist.` : "Every play pays the artist.";
function Zm(e, t = !1) {
  const n = Pt("div", "al-now" + (t ? " al-now--big" : "")), r = Pt("img", "al-now__art");
  r.src = e.art, r.alt = "";
  const s = Pt("div", "al-now__t");
  s.append(Pt("b", "", e.title || "Playing now"), Pt("span", "", e.artist));
  const o = Pt("i", "al-now__eq" + (e.playing ? " is-on" : ""));
  return o.setAttribute("aria-hidden", "true"), o.append(Pt("s"), Pt("s"), Pt("s")), n.append(r, s, o), n.setAttribute("role", "group"), n.setAttribute("aria-label", `${e.playing ? "Playing" : "Starting"}: ${e.title || "your first song"}${e.artist ? ` by ${e.artist}` : ""}`), n;
}
const yB = (e) => e ? `You got a ${e.name} player` : rr.landed.title;
function mB(e, t = !0) {
  const n = Pt("div", "tier-disc" + (t ? " tier-disc--big" : ""));
  return n.dataset.tier = e.id, n.setAttribute("role", "img"), n.setAttribute("aria-label", `${e.name} player`), n.append(Pt("span", "tier-disc__mark", e.mark)), n;
}
function wB(e) {
  const t = document.documentElement;
  let n = !1;
  return {
    showing: () => n,
    /** `albumActive`: the album view owns the mount right now, so this view only steps aside and touches nothing. */
    render(r, s = !1) {
      var f, l;
      if (!r) {
        n && !s && (e.hidden = !0, e.replaceChildren(), delete t.dataset.view, delete t.dataset.asking), n = !1, delete t.dataset.welcome;
        return;
      }
      n = !0, t.dataset.view = "album", t.dataset.welcome = r.mode, r.asking ? t.dataset.asking = "1" : delete t.dataset.asking;
      const o = Pt("header", "al-top"), i = Pt("a", "al-brand");
      i.href = "/radio", i.append(Gu("al-logo"), Pt("span", "", "Xtrata "), Pt("b", "", "Music")), o.append(i);
      const a = Pt("div", "al-body al-body--welcome"), u = Pt("div", "al-welcome"), d = r.mode;
      if (d === "checking")
        u.append(Pt("p", "al-welcome-wait", rr.checking));
      else {
        const g = dB(d);
        g >= 0 && u.append(qu(d === "new" ? Jm.fresh : Jm.gift, g)), r.tier && (d === "landed" || d === "back" || d === "empty") ? u.append(mB(r.tier)) : d === "gift" || d === "arriving" ? u.append(fB()) : d === "new" && u.append(Gu("al-hero-mark"));
        const b = r.now && (d === "gift" || d === "arriving" || d === "landed") ? r.now : null, k = d === "new" && !!r.installed;
        if (u.append(Pt("h1", "", d === "landed" ? yB(r.tier) : d === "back" && r.tier ? `Your ${r.tier.name} player` : d === "gift" ? hB(r.spot) : k ? rr.installedNew.title : rr[d].title)), b && d === "arriving" ? u.append(Zm(b, !0)) : u.append(Pt("p", "", d === "gift" ? pB(r.plays, r.from, r.mystery) : d === "landed" ? gB(r.plays) : k ? rr.installedNew.body : rr[d].body)), b && d !== "arriving" && u.append(Zm(b)), r.status.length) {
          const y = Pt("div", "al-status");
          y.setAttribute("role", "status"), y.append(...r.status), u.append(y);
        }
        if (r.asking) u.append(Pt("p", "al-hint al-hint--ask", rr.asking));
        else if (d === "back" && r.claimNew) {
          const y = rr.backClaim;
          u.append(Pt("p", "al-hint", y.body)), r.canStart && r.replaceOld ? u.append(Jn("al-primary", y.replace, r.replaceOld, r.busy), Pt("p", "al-hint", y.replaceHint), Jn("al-link", y.both, r.claimNew, r.busy), Jn("al-link", y.unlock, r.unlock, r.busy)) : r.canStart && u.append(Jn("al-primary", y.primary, r.claimNew, r.busy), Pt("p", "al-hint", y.hint), Jn("al-link", y.unlock, r.unlock, r.busy)), u.append(Jn("al-link", rr.back.full, r.full));
        } else if (d === "gift") {
          const y = rr.gift;
          if (r.canStart) {
            const L = Jn("al-primary" + (r.intro ? " al-primary--play" : ""), r.intro ? y.play : y.primary, r.start, r.busy);
            u.append(L, Pt("p", "al-hint", y.hint));
          }
          r.canStart ? u.append(Jn("al-link", y.returning, r.returning, r.busy)) : u.append(Jn("al-link", y.full, r.full));
        } else if (d === "new" && r.installed) {
          const y = rr.installedNew;
          r.canStart && u.append(Jn("al-primary", y.primary, r.returning, r.busy), Pt("p", "al-hint", y.hint), Jn("al-link", y.fresh, r.start, r.busy)), u.append(Jn("al-link", rr.new.full, r.full));
        } else if (d === "new" || d === "back") {
          const y = rr[d];
          r.canStart && u.append(Jn("al-primary", y.primary, d === "back" ? r.unlock : r.start, r.busy), Pt("p", "al-hint", y.hint)), r.canStart && u.append(Jn("al-link", y.returning, r.returning, r.busy)), u.append(Jn("al-link", y.full, r.full));
        } else if (d === "landed") {
          if (u.append(Jn("al-primary", (f = r.now) != null && f.playing ? rr.landed.playing : rr.landed.primary, r.full)), (l = r.albums) != null && l.length && !r.now) {
            u.append(Pt("p", "al-hint", "Or start with an album that comes with your player:"));
            for (const y of r.albums) {
              const L = Jn("al-album", "", y.run);
              if (y.cover) {
                const j = Pt("img", "al-album__art");
                j.src = y.cover, j.alt = "", L.classList.add("al-album--art"), L.append(j);
              }
              const U = Pt("span", "al-album__t");
              U.append(Pt("b", "", y.title), Pt("span", "", y.by)), L.append(U), u.append(L);
            }
          }
        } else d === "empty" && u.append(Jn("al-primary", rr.empty.primary, r.restock), Jn("al-link", rr.empty.full, r.full));
      }
      a.append(u), e.hidden = !1, e.replaceChildren(o, a);
    }
  };
}
const bB = 20, SB = ["Album", "Passkey", "Listen"], ar = (e, t = 22, n = !1) => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" ${n ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${e}</svg>`, Hn = {
  grid: ar('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'),
  heart: ar('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
  heartOn: ar('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', 22, !0),
  prev: ar('<rect x="5" y="6" width="2.4" height="12" rx="1"/><path d="M19 6.5v11a.8.8 0 0 1-1.2.7L9.5 12.7a.8.8 0 0 1 0-1.4l8.3-5.5a.8.8 0 0 1 1.2.7z"/>', 26, !0),
  next: ar('<rect x="16.6" y="6" width="2.4" height="12" rx="1"/><path d="M5 6.5v11a.8.8 0 0 0 1.2.7l8.3-5.5a.8.8 0 0 0 0-1.4L6.2 5.8A.8.8 0 0 0 5 6.5z"/>', 26, !0),
  play: ar('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 26, !0),
  playSmall: ar('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 20, !0),
  pause: ar('<rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/>', 26, !0),
  eq: ar('<rect x="4" y="10" width="3" height="10" rx="1"/><rect x="10.5" y="5" width="3" height="15" rx="1"/><rect x="17" y="12" width="3" height="8" rx="1"/>', 16, !0),
  down: ar('<path d="M6 9l6 6 6-6"/>', 18),
  right: ar('<path d="M9 6l6 6-6 6"/>', 16),
  close: ar('<path d="M6 6l12 12M18 6L6 18"/>', 20),
  gift: ar('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M3.5 13h17M12 9v11M12 9c-1.5-3-5-3.5-5-1.2C7 9 9.5 9 12 9zM12 9c1.5-3 5-3.5 5-1.2C17 9 14.5 9 12 9z"/>', 18),
  radio: ar('<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M7 9l10-5"/><circle cx="15.5" cy="14.5" r="2.5"/><path d="M6 13h4M6 16h4"/>', 18),
  device: ar('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>', 18),
  flip: ar('<path d="M7 7h11l-3-3M17 17H6l3 3"/>', 16),
  info: ar('<circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v5h1"/>', 18)
};
function Ie(e, t = {}, ...n) {
  const r = document.createElement(e);
  for (const [s, o] of Object.entries(t))
    o == null || o === !1 || (s === "class" ? r.className = String(o) : s === "html" ? r.innerHTML = String(o) : s.startsWith("on") && typeof o == "function" ? r[s.toLowerCase()] = o : s === "disabled" ? r.disabled = !!o : r.setAttribute(s, o === !0 ? "" : String(o)));
  for (const s of n) s != null && s !== !1 && r.append(s);
  return r;
}
const pr = (e, ...t) => Ie("button", { type: "button", ...e }, ...t), Yl = (e) => `${Math.floor(e / 60)}:${String(Math.floor(e % 60)).padStart(2, "0")}`, Lc = (e, t, n) => `${e.toLocaleString()} ${e === 1 ? t : n}`, xB = { music: "My music", device: "This device", gifts: "Albums (admin)" }, kB = { music: [".ppp-shelf"], device: [".ppp-wallets", ".ppp-recent", ".ppp-more"], gifts: [".ppp-gifts"] };
function Qm(e, t, n = {}) {
  const r = !!n.list;
  let s = null, o = "", i = !1;
  const a = document.documentElement;
  function u(S) {
    var K, z, te;
    if (!S || !Number.isSafeInteger(S)) return "";
    const P = (te = (z = (K = t.radio()) == null ? void 0 : K.getState) == null ? void 0 : z.call(K)) == null ? void 0 : te.albumCover;
    return P != null && P.url && Number(P.tokenId) === S ? P.url : Ma(S);
  }
  Zc(() => F());
  function d(S) {
    var K;
    o = S, S ? a.dataset.sheet = S : delete a.dataset.sheet;
    const P = document.querySelector(".side");
    if (S && S !== "more") {
      for (const W of kB[S]) {
        const ge = P == null ? void 0 : P.querySelector(W);
        ge && (ge.open = !0);
      }
      const z = document.getElementById("sheetTitle");
      z && (z.textContent = xB[S]);
      const te = document.getElementById("sheetExtra");
      te && te.replaceChildren(...S === "music" ? [l()] : []), (K = P == null ? void 0 : P.scrollTo) == null || K.call(P, { top: 0 });
    }
    F();
  }
  const f = r ? null : document.getElementById("sheetClose");
  f && (f.onclick = () => d("")), r || document.addEventListener("keydown", (S) => {
    S.key === "Escape" && o && a.dataset.view === "album" && d("");
  });
  const l = () => pr(
    { class: "al-row", onClick: () => {
      d(""), t.openPlayer();
    } },
    Ie("span", { class: "al-row-i", html: Hn.radio }),
    Ie("span", { class: "al-row-t" }, Ie("b", {}, "Xtrata Radio"), Ie("small", {}, "Every song on-chain · FM, liked, all")),
    Ie("span", { class: "al-row-go", html: Hn.right })
  );
  let g = null, b = !1;
  const k = () => {
    var P;
    const S = t.radio();
    b || !(S != null && S.subscribe) || (b = !0, S.subscribe((K) => {
      g = K, (s == null ? void 0 : s.mode) === "open" && F();
    }), g = ((P = S.getState) == null ? void 0 : P.call(S)) ?? null);
  };
  r || setInterval(() => {
    var z, te;
    if ((s == null ? void 0 : s.mode) !== "open" || !(g != null && g.playing)) return;
    const S = (te = (z = t.radio()) == null ? void 0 : z.getPosition) == null ? void 0 : te.call(z), P = e.querySelector(".al-bar > i"), K = e.querySelectorAll(".al-times span");
    !S || !P || (P.style.width = S.duration ? `${Math.min(100, S.current / S.duration * 100)}%` : "0%", K.length === 2 && (K[0].textContent = Yl(S.current || 0), K[1].textContent = S.duration ? Yl(S.duration) : "–:––"));
  }, 500);
  let y = "", L = null;
  function U(S, P, K = {}) {
    const z = K.song || u(S.cover), W = [z ? Ie("img", { src: z, alt: K.song ? "Song artwork" : `${S.title} cover` }) : Ie("div", { class: "al-cover-fallback" }, Ie("b", {}, S.title), S.subtitle ? Ie("span", {}, S.subtitle) : null), K.paused ? Ie("span", { class: "al-paused" }, Ie("i", { html: Hn.pause.replace(/width="\d+" height="\d+"/, 'width="14" height="14"') }), "Paused") : null], ge = "al-cover" + (P ? "" : " al-cover--small") + (K.paused ? " is-paused" : "");
    return K.flip ? (W.push(Ie("span", { class: "al-flip", "aria-hidden": "true", html: Hn.flip })), pr({ class: ge + " is-flippable", "aria-label": K.flipped ? "Show this song’s artwork" : `Show the ${S.title} cover`, onClick: K.flip }, ...W)) : Ie("div", { class: ge }, ...W);
  }
  function j(S) {
    return S.plays === null || S.plays === void 0 ? Ie("span", { class: "al-chip al-chip--quiet" }, S.playsComing ? "Plays on their way…" : "…") : S.plays === 0 ? Ie("span", { class: "al-chip al-chip--out" }, S.playsComing ? "Plays on their way…" : "No plays left") : Ie("span", { class: "al-chip" + (S.plays <= bB ? " al-chip--low" : "") }, `${Lc(S.plays, "play", "plays")} left`);
  }
  function A(S) {
    const P = S.player, K = P.tracks.filter((te) => !te.hidden), z = [];
    return S.step !== void 0 && z.push(qu(SB, S.step)), S.mode === "arrive" && S.from && z.push(Ie("p", { class: "al-from" }, Ie("span", { html: Hn.gift }), Ie("span", {}, Ie("b", {}, S.from), " sent you an album"))), z.push(U(P, !0)), z.push(Ie(
      "div",
      { class: "al-intro" },
      Ie("h1", {}, P.title),
      P.subtitle ? Ie("p", { class: "al-artist" }, P.subtitle) : null,
      K.length ? Ie("p", { class: "al-songline" }, K.map((te) => te.title || `#${te.id}`).join(" · ")) : null,
      Ie("span", { class: "al-chip" }, [Lc(K.length, "song", "songs"), S.offered ? Lc(S.offered, "play", "plays") : ""].filter(Boolean).join(" · "))
    )), S.status.length && z.push(Ie("div", { class: "al-status", role: "status" }, ...S.status)), z.push(Ie("div", { class: "al-grow" })), S.asking ? z.push(Ie("p", { class: "al-hint al-hint--ask" }, "Continue in the box below.")) : S.primary && z.push(pr({ class: "al-primary", onClick: S.primary.run, disabled: S.busy }, Ie("span", { html: Hn.playSmall }), S.primary.label)), S.hint && !S.asking && z.push(Ie("p", { class: "al-hint" }, S.hint)), S.secondary && !S.asking && z.push(pr({ class: "al-link", onClick: S.secondary.run, disabled: S.busy }, S.secondary.label)), z;
  }
  function E(S, P) {
    const { songs: K, current: z, started: te, own: W, out: ge, waiting: _e } = P, He = S.player, N = t.radio(), H = [];
    H.push(Ie("div", { class: "al-listhead" }, Ie("span", {}, Ie("b", {}, He.title), ` · ${Lc(K.length, "song", "songs")}`), j(S)));
    const ae = u(He.cover), Ee = "album:" + He.cover;
    ae && !sr.has(Ee) && (sr.set(Ee, ae), w0(ae).then((Ne) => {
      Ne !== ae && (sr.set(Ee, Ne), F());
    }));
    const Ce = ae ? sr.get(Ee) || ae : "";
    return H.push(Ie("ol", { class: "al-tracks" }, ...K.map((Ne, pt) => {
      const Qe = String(Ne.id) === z, be = xo(String(Ne.id), Qe && te ? W : void 0);
      return Ie("li", {}, pr(
        { class: "al-track" + (Qe ? " is-on" : ""), "aria-label": `Play ${Ne.title || "#" + Ne.id}`, "aria-current": Qe ? "true" : void 0, disabled: ge || _e, onClick: () => {
          var ne;
          return (ne = N == null ? void 0 : N.playToken) == null ? void 0 : ne.call(N, Ne.id);
        } },
        Ie(
          "span",
          { class: "al-th" + (be ? "" : " is-blank") },
          be ? Ie("img", { src: be, alt: "", decoding: "async" }) : Ce ? Ie("img", { src: Ce, alt: "", decoding: "async" }) : null,
          be ? null : Ie("span", { class: "al-n" }, String(pt + 1)),
          Qe ? Ie("span", { class: "al-eq", html: Hn.eq }) : null
        ),
        Ie("span", { class: "al-tt" }, Ne.title || `#${Ne.id}`, Ne.explicit ? Ie("span", { class: "exp", title: "Explicit lyrics: only plays when you choose it" }, "E") : null)
      ));
    }))), H;
  }
  function M(S) {
    var be;
    const P = S.player, K = P.tracks.filter((ne) => !ne.hidden), z = t.radio(), te = g == null ? void 0 : g.nowPlaying, W = te && P.tracks.some((ne) => String(ne.id) === String(te.tokenId)) ? String(te.tokenId) : null, ge = W ? P.tracks.find((ne) => String(ne.id) === W) : null, _e = S.plays === 0 && !S.playsComing, He = !!S.playsComing && !S.plays, N = !!(g != null && g.playing) && !!W, H = g == null ? void 0 : g.heart, ae = W ? (be = z == null ? void 0 : z.getPosition) == null ? void 0 : be.call(z) : null;
    W && (N || ((ae == null ? void 0 : ae.current) ?? 0) > 0.5) && (y = P.id);
    const Ee = !!W && y === P.id;
    L && L !== W && (L = null);
    const Ce = Ee ? String((te == null ? void 0 : te.cover) || "") : "", Ne = !!Ce && L === W, Qe = [U(P, !_e, { song: Ne ? "" : Ce, paused: Ee && !N, flip: Ce ? () => {
      L = L === W ? null : W, F();
    } : void 0, flipped: Ne })];
    if (Qe.push(Ie(
      "div",
      { class: "al-now" },
      Ie(
        "div",
        { class: "al-now-t" },
        Ie("div", { class: "al-song" }, ge ? ge.title || (te == null ? void 0 : te.title) || `#${ge.id}` : P.title),
        Ie("div", { class: "al-artist" }, ge ? ge.artist || (te == null ? void 0 : te.artist) || P.subtitle : P.subtitle || "Press play")
      ),
      W ? pr({ class: "al-icon" + (H != null && H.liked ? " is-on" : ""), "aria-label": H != null && H.liked ? "Unlike this song" : "Like this song", "aria-pressed": String(!!(H != null && H.liked)), disabled: !!(H != null && H.pending) || !!(H != null && H.locked) || He, onClick: () => {
        var ne;
        return (ne = z == null ? void 0 : z.toggleLike) == null ? void 0 : ne.call(z);
      }, html: H != null && H.liked ? Hn.heartOn : Hn.heart }) : null
    )), _e)
      Qe.push(Ie(
        "div",
        { class: "al-out" },
        Ie("p", { class: "al-out-k" }, "0 PLAYS LEFT"),
        Ie("p", { class: "al-out-t" }, "You've played this album out"),
        Ie("p", { class: "al-out-s" }, "Add plays to keep listening."),
        Y(S, !0)
      ));
    else {
      const ne = ae != null && ae.duration ? Math.min(100, ae.current / ae.duration * 100) : 0;
      Qe.push(Ie(
        "div",
        { class: "al-prog" },
        Ie("div", { class: "al-bar" }, Ie("i", { style: `width: ${ne}%` })),
        Ie("div", { class: "al-times" }, Ie("span", {}, Yl((ae == null ? void 0 : ae.current) || 0)), Ie("span", {}, ae != null && ae.duration ? Yl(ae.duration) : "–:––"))
      ));
    }
    return Qe.push(Ie(
      "div",
      { class: "al-ctl" + (_e || He ? " is-off" : "") },
      pr({ class: "al-icon al-icon--big", "aria-label": "Previous song", disabled: _e || He, onClick: () => {
        var ne;
        return (ne = z == null ? void 0 : z.prev) == null ? void 0 : ne.call(z);
      }, html: Hn.prev }),
      pr({ class: "al-play", "aria-label": N ? "Pause" : "Play", disabled: _e || He, onClick: () => {
        var ne;
        return (ne = z == null ? void 0 : z.playPause) == null ? void 0 : ne.call(z);
      }, html: N ? Hn.pause : Hn.play }),
      pr({ class: "al-icon al-icon--big", "aria-label": "Next song", disabled: _e || He, onClick: () => {
        var ne;
        return (ne = z == null ? void 0 : z.next) == null ? void 0 : ne.call(z);
      }, html: Hn.next })
    )), S.status.length && Qe.push(Ie("div", { class: "al-status", role: "status" }, ...S.status)), Qe.push(...E(S, { songs: K, current: W, started: Ee, own: Ce, out: _e, waiting: He })), Qe.push(Ie("div", { class: "al-grow" })), Qe.push(pr(
      { class: "al-more", "aria-expanded": String(o === "more"), onClick: () => d(o === "more" ? "" : "more") },
      Ie("span", {}, "More ", Ie("span", { class: "al-mute" }, "· add plays, send, radio, settings")),
      Ie("span", { html: Hn.down })
    )), Qe;
  }
  function Y(S, P) {
    const K = Ie("div", { class: "al-topups" + (P ? " al-topups--primary" : "") }), z = P ? [S.topUps[1] ?? S.topUps[0]] : [...S.topUps];
    for (const te of z) {
      const W = S.myPlays !== void 0 && S.myPlays >= te && !S.playsComing && !S.busy;
      K.append(pr({ class: "al-topup", disabled: !W, onClick: () => t.topUp(te) }, P ? `Add ${te.toLocaleString()} plays` : `+${te.toLocaleString()}`));
    }
    return P && K.append(pr({ class: "al-link", onClick: () => d("more") }, "Other amounts")), K;
  }
  function re(S) {
    const P = S.myPlays !== void 0 && S.myPlays >= (S.topUps[0] ?? 0), K = Ie(
      "div",
      { class: "al-card" },
      Ie("div", { class: "al-card-h" }, Ie("b", {}, `Add plays to ${S.player.title}`), Ie("span", { class: "al-mono" }, S.plays === null || S.plays === void 0 ? "" : `${S.plays.toLocaleString()} left`)),
      Y(S, !1),
      Ie("p", { class: "al-mute al-small" }, S.playsComing ? "Plays are on their way. Add more once they arrive." : S.myPlays === void 0 ? "Checking My player…" : P ? `Moved from My player · ${Lc(S.myPlays, "play", "plays")} there.` : "My player needs plays first."),
      !P && !S.playsComing && S.myPlays !== void 0 ? pr({ class: "al-link", onClick: () => {
        d(""), t.openPlayer();
      } }, "Open My player") : null
    ), z = (W, ge, _e, He) => pr(
      { class: "al-row", onClick: He },
      Ie("span", { class: "al-row-i", html: W }),
      Ie("span", { class: "al-row-t" }, Ie("b", {}, ge), Ie("small", {}, _e)),
      Ie("span", { class: "al-row-go", html: Hn.right })
    ), te = Ie(
      "div",
      { class: "al-how" + (i ? " is-open" : "") },
      z(Hn.info, "How plays work", "Every play counts for the song’s owner", () => {
        i = !i, F();
      }),
      i ? Ie("p", { class: "al-mute al-small" }, "A song counts as a play once you have heard 30 seconds of it, and that play goes to whoever owns the song, recorded on-chain for good. Skipping is free. When the plays run out the album waits for more: it never plays for free.") : null
    );
    return Ie(
      "div",
      { class: "al-sheet", role: "dialog", "aria-label": "More" },
      Ie("div", { class: "al-sheet-h" }, Ie("b", {}, "More"), pr({ class: "al-icon", "aria-label": "Close", onClick: () => d(""), html: Hn.close })),
      S.mode === "open" ? K : null,
      Ie(
        "div",
        { class: "al-rows" },
        z(Hn.grid, "My music", "Your albums and the radio", () => d("music")),
        z(Hn.radio, "Xtrata Radio", "FM · Liked · every song", () => {
          d(""), t.openPlayer();
        }),
        S.canMake ? z(Hn.gift, "Albums (admin)", "Make an album and fund copies", () => d("gifts")) : null,
        z(Hn.device, "This device", "Backup, history, Stacks wallet, returns", () => d("device")),
        te
      )
    );
  }
  function q(S) {
    var _e, He;
    const P = S.player, K = g == null ? void 0 : g.nowPlaying, z = K && P.tracks.some((N) => String(N.id) === String(K.tokenId)) ? String(K.tokenId) : null, te = !!(g != null && g.playing) && !!z, W = z ? (He = (_e = t.radio()) == null ? void 0 : _e.getPosition) == null ? void 0 : He.call(_e) : null;
    z && (te || ((W == null ? void 0 : W.current) ?? 0) > 0.5) && (y = P.id);
    const ge = !!z && y === P.id;
    return E(S, {
      songs: P.tracks.filter((N) => !N.hidden),
      current: z,
      started: ge,
      own: ge ? String((K == null ? void 0 : K.cover) || "") : "",
      out: S.plays === 0 && !S.playsComing,
      waiting: !!S.playsComing && !S.plays
    });
  }
  function F() {
    const S = s;
    if (r) {
      if (!S || S.mode !== "open") {
        e.hidden = !0, e.replaceChildren(), delete a.dataset.albumlist;
        return;
      }
      k(), e.hidden = !1, a.dataset.albumlist = "1", e.replaceChildren(...q(S));
      return;
    }
    if (!S) {
      e.hidden = !0, e.replaceChildren();
      return;
    }
    k(), e.hidden = !1;
    const P = Ie(
      "header",
      { class: "al-top" },
      Ie("a", { class: "al-brand", href: "/radio" }, Gu("al-logo"), "Xtrata ", Ie("b", {}, "Music")),
      S.mode === "open" ? pr({ class: "al-icon", "aria-label": "My music", onClick: () => d("music"), html: Hn.grid }) : null
    ), K = Ie("div", { class: "al-body al-body--" + S.mode }, ...S.mode === "open" ? M(S) : A(S));
    e.replaceChildren(P, K, ...o === "more" ? [Ie("div", { class: "al-scrim", onClick: () => d("") }), re(S)] : []);
  }
  return {
    render(S) {
      if (r) {
        s = S, F();
        return;
      }
      const P = !!s;
      s = S, !S && (P || o) && (o = "", delete a.dataset.sheet), S ? a.dataset.view = "album" : delete a.dataset.view, S != null && S.asking ? a.dataset.asking = "1" : delete a.dataset.asking, F();
    },
    sheet: () => o,
    setSheet: d
  };
}
const vB = "(?:https?:\\/\\/(?:radio\\.)?xtrata\\.xyz)?", AB = (e, t) => {
  if (typeof t != "string") return null;
  const n = t.match(new RegExp(`<(?:${e})\\b[^>]*\\bsrc=["']${vB}\\/inscription\\/(\\d{1,9})["']`, "i"));
  return n ? Number(n[1]) : null;
}, EB = (e) => AB("source|audio", e), $B = 48 * 1024 * 1024;
function IB(e) {
  const t = /^data:(audio\/[^;,]+)[^,]*?(;base64)?,(.*)$/s.exec(e);
  if (!t) throw new Error("unreadable audio");
  if (!t[2]) return e;
  const n = atob(t[3].replace(/\s+/g, "")), r = new Uint8Array(n.length);
  for (let s = 0; s < n.length; s++) r[s] = n.charCodeAt(s);
  return URL.createObjectURL(new Blob([r], { type: t[1] }));
}
function CB(e) {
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
  async function u(f, l, g = 0) {
    var A, E, M;
    const b = "/inscription/" + f, k = await t(b, { signal: l }), y = (k.headers.get("content-type") || "").toLowerCase();
    if (!k.ok)
      throw await ((A = k.body) == null ? void 0 : A.cancel()), new Error("not found");
    if (y.startsWith("audio/"))
      return await ((E = k.body) == null ? void 0 : E.cancel()), b;
    if (!y.includes("text/html"))
      throw await ((M = k.body) == null ? void 0 : M.cancel()), new Error("not a song");
    const L = await k.text();
    if (L.length > $B) throw new Error("too large");
    const U = L.match(/<(?:source|audio)\b[^>]*\bsrc=["'](data:audio\/[^"']+)["']/i);
    if (U) return IB(U[1].replace(/&amp;/g, "&"));
    const j = g === 0 ? EB(L) : null;
    if (j) return u(Number(j), l, 1);
    throw new Error("no audio");
  }
  async function d(f) {
    var g;
    a();
    const l = o = new AbortController();
    i({ id: f, state: "loading" });
    try {
      const b = await u(f, l.signal);
      if (l.signal.aborted) {
        b.startsWith("blob:") && URL.revokeObjectURL(b);
        return;
      }
      if (s = b, r || (r = e.audio ? e.audio() : new Audio(), r.addEventListener("ended", () => {
        (n == null ? void 0 : n.state) === "playing" && (a(), i(null));
      }), r.addEventListener("error", () => {
        if ((n == null ? void 0 : n.state) === "playing") {
          const k = n.id;
          a(), i({ id: k, state: "error" });
        }
      })), (g = e.quiet) == null || g.call(e), r.src = b, await r.play(), l.signal.aborted) return;
      i({ id: f, state: "playing" });
    } catch {
      if (l.signal.aborted) return;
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
const LB = ["Earned", "Claim", "Yours"], TB = ["Connect", "Link", "Name"], cn = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, nr = (e, t, n, r = !1) => {
  const s = cn("button", e, t);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, ew = (e, t, n, r = !1) => {
  const s = nr("al-album", "", n, r), o = cn("span", "al-album__t");
  return o.append(cn("b", "", e), cn("span", "", t)), s.append(o), s;
}, NB = (e) => `No. ${String(e).padStart(4, "0")}`, BB = (e) => e.main ? e.linked ? 2 : 1 : 0;
function _B(e) {
  const t = document.documentElement;
  let n = !1, r = "", s = null;
  const o = (i) => {
    if (s && r === i.art) return s;
    r = i.art, s = cn("div", "aw-art");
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
      const u = cn("header", "al-top"), d = cn("a", "al-brand");
      d.href = "/radio", d.append(Gu("al-logo"), cn("span", "", "Xtrata "), cn("b", "", "Music")), u.append(d);
      const f = cn("div", "al-welcome"), l = i.screen, g = i.tier.name, b = typeof i.name == "string" && i.name ? i.name : null;
      if (f.append(l === "have" ? qu(TB, BB(i)) : qu(LB, l === "making" ? 2 : l === "yours" ? 3 : 1)), l === "making") {
        const j = cn("div", "tier-disc tier-disc--mid");
        j.dataset.tier = i.tier.id, j.append(cn("span", "tier-disc__mark", i.tier.mark)), f.append(j);
      } else if (l !== "have" && l !== "get") {
        const j = o(i);
        j.classList.toggle("aw-art--small", l === "name"), f.append(j);
      }
      const k = l === "ready" ? `Your ${g} record is ready` : l === "name" ? "Put your name on it?" : l === "have" ? "Use the name in your wallet" : l === "get" ? "Get a .btc name" : l === "making" ? "Making your record" : "It’s yours";
      f.append(cn("h1", "", k));
      const y = (j, A = "") => f.append(cn("p", A, j)), L = [];
      if (l === "ready")
        y(`You’ve paid artists for ${i.need.toLocaleString()} plays. That makes you an Xtrata Music Hero.`), L.push(nr("al-primary", `Claim my ${g} record`, () => i.go("name"), i.busy), cn("p", "al-hint", "Free. One tap with Face ID or your fingerprint."), nr("al-link", "Later", i.later));
      else if (l === "name")
        b ? (y(`Your record will carry ${b} beside your player’s address.`), L.push(nr("al-primary", `Claim with ${b}`, () => i.claim("auto"), i.busy), nr("al-link", "Use my address only", () => i.claim("none"), i.busy))) : i.name === null ? (y("Right now it will carry your player’s address. A .btc name makes it yours at a glance."), L.push(
          ew("I have a name in Leather or Xverse", "Connect that wallet and link your player to it", () => i.go("have"), i.busy),
          ew("I want to get a name", "Where to get one, and how to put it on your player", () => i.go("get"), i.busy),
          nr("al-primary", "Claim with my address", () => i.claim("none"), i.busy)
        )) : (y("Could not check for a .btc name just now.", "ppp-warn"), L.push(nr("al-primary", "Check again", i.refresh, i.busy), nr("al-link", "Claim with my address only", () => i.claim("none"), i.busy))), L.push(cn("p", "al-hint", "What is on the plaque cannot be changed afterwards.")), L.push(nr("al-link", "Later", i.later));
      else if (l === "have")
        i.main ? !i.linked && i.canLink ? (y(`Link this player to ${i.main}. Your plays and likes are then credited to that wallet’s name. One signature in your wallet: nothing is spent.`), L.push(nr("al-primary", "Link my player", i.link, i.busy))) : i.linked ? b ? (y(`Found it: ${b}. It goes on your plaque beside your player’s address.`), L.push(nr("al-primary", `Claim with ${b}`, () => i.claim("auto"), i.busy))) : (y(i.name === null ? `${i.main} has no primary .btc name yet. Set one in your wallet, then check again.` : "Could not check for the name just now.", i.name === null ? "" : "ppp-warn"), L.push(nr("al-primary", "Check again", i.refresh, i.busy))) : (y(`Linking is not open for ${i.main} right now. You can send a name to your player instead.`, "ppp-warn"), L.push(nr("al-primary", "Show me how", () => i.go("get"), i.busy))) : (y("Connect the Leather or Xverse wallet that holds your .btc name."), L.push(nr("al-primary", "Connect my wallet", i.connect, i.busy))), L.push(nr("al-link", "Back", () => i.go("name")));
      else if (l === "get") {
        const j = cn("ol", "aw-steps"), A = cn("li");
        A.append("Get a name at BNS One. You need a Stacks wallet (Leather or Xverse) with a little STX. ");
        const E = cn("a", "", "Open BNS One ↗");
        E.href = "https://bns.one", E.target = "_blank", E.rel = "noopener", A.append(E);
        const M = cn("li");
        M.append("Then come back and choose “I have a name in Leather or Xverse”. Or send the name to your player’s own address:", cn("span", "ppp-addr-full", i.player), i.copyAddress());
        const Y = cn("li", "", "Check again, and your name shows on the preview before you claim.");
        j.append(A, M, Y), f.append(j), L.push(nr("al-primary", "I have my name: check again", () => {
          i.refresh(), i.go("name");
        }, i.busy), nr("al-link", "Back", () => i.go("name")));
      } else if (l === "making") {
        if (y("It is being written to Xtrata with your plaque on it. About a minute: keep this page open and it carries on by itself."), i.claimLink) {
          const j = cn("p", "al-hint"), A = cn("a", "", "See the claim on-chain ↗");
          A.href = i.claimLink, A.target = "_blank", A.rel = "noopener", j.append(A), f.append(j);
        }
      } else if (y(`${g} record ${NB(i.number)}${i.inscription !== void 0 ? ` · Xtrata inscription #${i.inscription}` : ""}. In your player now, and yours for good.`), L.push(nr("al-primary", "See it in my player", i.done)), i.inscription !== void 0) {
        const j = cn("a", "al-link", "Open it full screen ↗");
        j.href = `/i/${i.inscription}`, j.target = "_blank", j.rel = "noopener", L.push(j);
      }
      if (i.status.length) {
        const j = cn("div", "al-status");
        j.setAttribute("role", "status"), j.append(...i.status), f.append(j);
      }
      i.asking ? f.append(cn("p", "al-hint al-hint--ask", "Continue in the box below.")) : f.append(...L);
      const U = cn("div", "al-body al-body--welcome");
      U.append(f), e.hidden = !1, e.replaceChildren(u, U);
    }
  };
}
const Sf = (e) => {
  var t;
  return ((t = e.compilation) == null ? void 0 : t.primary) ?? e.artist;
}, Pe = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, En = (e, t, n = "") => {
  const r = Pe("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, Wl = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), tw = (e) => {
  const t = Ur(e).length;
  return `${t} ${t === 1 ? "song" : "songs"}`;
};
function Jl(e, t, n = "", r = "") {
  const s = Pe("span", "", "ppp-rel-art" + (e ? "" : " is-blank") + (r ? " " + r : "")), o = e || n;
  if (o) {
    const i = document.createElement("img");
    i.src = o, i.alt = "", i.decoding = "async", s.append(i);
  }
  return e || s.append(Pe("span", t)), s;
}
const xf = (e) => !!e && hu(e.id) && typeof e.title == "string" && Array.isArray(e.tracks) && e.tracks.length > 0 && typeof e.artist == "string";
function MB(e) {
  let t = null, n = { copies: !1, sales: !1 }, r = !1, s = "", o = "";
  const i = (() => {
    try {
      const I = new URLSearchParams(location.search).get("release");
      return hu(I) ? I : null;
    } catch {
      return null;
    }
  })();
  let a = i ? { id: i } : null;
  const u = (I) => "xtrata.radio.releases.shelf.v1:" + I;
  let d = null;
  const f = (I) => "xtrata.radio.rack.archived.v1:" + I;
  let l = null;
  const g = (I, D, se) => {
    const ce = Array.isArray(D) ? D.filter(hu) : [];
    l = { for: I, ids: new Set(ce) }, se && e.store.set(f(I), ce.length ? JSON.stringify(ce) : null);
  }, b = () => {
    const I = e.player().address;
    if (!I) return /* @__PURE__ */ new Set();
    if ((l == null ? void 0 : l.for) !== I)
      try {
        g(I, JSON.parse(e.store.get(f(I)) || "[]"), !1);
      } catch {
        g(I, [], !1);
      }
    return l.ids;
  };
  let k = !1, y = -1 / 0;
  const L = (I, D, se) => {
    const ce = Array.isArray(D) ? D.filter(xf).map((ke) => ({ ...ke, hidden: !!ke.hidden })) : [];
    d = { for: I, albums: ce, fresh: se }, se && e.store.set(u(I), JSON.stringify(ce));
  }, U = (I) => {
    try {
      L(I, JSON.parse(e.store.get(u(I)) || "[]"), !1);
    } catch {
      L(I, [], !1);
    }
  }, j = () => {
    const I = e.player().address;
    return I && (d == null ? void 0 : d.for) === I ? d.albums : [];
  };
  async function A(I, D = "", se) {
    const ce = e.player();
    if (!ce.address || !ce.unlocked)
      return o = "Unlock your player first.", e.changed(), !1;
    if (k) return !1;
    k = !0, o = "", e.changed();
    try {
      const ke = await e.signShelf(I, D), Ge = await e.json("/radio/release/shelf", Wl(se ? { ...ke, fund: se } : ke));
      return L(ce.address, Ge == null ? void 0 : Ge.albums, !0), Array.isArray(Ge == null ? void 0 : Ge.archived) && g(ce.address, Ge.archived, !0), M(Ge == null ? void 0 : Ge.pay) ? re(ce.address, Ge.pay) : I === "add" && re(ce.address, null, D), !0;
    } catch (ke) {
      return I !== "list" && (o = ke.message || "That did not work. Try again."), !1;
    } finally {
      k = !1, e.changed();
    }
  }
  const E = (I) => "xtrata.radio.releases.orders.v1:" + I, M = (I) => !!I && /^[0-9a-f]{16}$/.test(I.order) && hu(I.release) && typeof I.to == "string" && /^\d{1,12}$/.test(I.amount) && typeof I.memo == "string", Y = (I) => {
    if (!I) return {};
    try {
      const D = JSON.parse(e.store.get(E(I)) || "{}");
      return D && typeof D == "object" ? Object.fromEntries(Object.entries(D).filter(([, se]) => M(se))) : {};
    } catch {
      return {};
    }
  };
  function re(I, D, se = (D == null ? void 0 : D.release) ?? "") {
    var ke;
    const ce = Y(I);
    D ? ce[D.release] = { ...((ke = ce[D.release]) == null ? void 0 : ke.order) === D.order ? ce[D.release] : {}, ...D } : delete ce[se], e.store.set(E(I), Object.keys(ce).length ? JSON.stringify(ce) : null);
  }
  const q = /* @__PURE__ */ new Set(), F = /* @__PURE__ */ new Map();
  async function S(I, D, se = !1) {
    var ce, ke;
    if (!q.has(D.order)) {
      q.add(D.order), F.set(D.order, e.now()), se && (o = "", e.changed());
      try {
        const Ge = await e.json("/radio/release/paid", Wl({ order: D.order, ...D.txid ? { txid: D.txid } : {} }));
        (Ge == null ? void 0 : Ge.status) === "paid" ? (re(I, null, D.release), D.split && ((ce = e.albumArrived) == null || ce.call(e)), ((ke = a == null ? void 0 : a.view) == null ? void 0 : ke.id) === D.release && (a.view = { ...a.view, added: a.view.added + 1 }), o = "", q.delete(D.order), (d == null ? void 0 : d.for) === I && (d.fresh = !1), e.player().unlocked && await A("list")) : (M(Ge) && re(I, { ...D, ...Ge }), se && (Ge == null ? void 0 : Ge.status) === "pending" && (o = "No payment found yet. If you have just paid, give it a minute and check again."));
      } catch (Ge) {
        /did not go through|does not pay this order/.test(Ge.message || "") && re(I, { ...D, txid: void 0, status: "pending" }), (se || D.txid) && (o = Ge.message || "The payment could not be checked right now. Nothing is lost.");
      } finally {
        q.delete(D.order), e.changed();
      }
    }
  }
  async function P(I, D, se) {
    if (!s) {
      s = "Approve the payment in your wallet…", o = "", e.changed();
      try {
        if (se.split && !e.paySplit) throw new Error("Paying for this album is not available here.");
        const ce = se.split ? await e.paySplit(I, se) : await e.pay(I, se.to, BigInt(se.amount), se.memo), ke = { ...se, txid: ce || void 0, status: "confirming" };
        re(D, ke), s = "", S(D, ke);
      } catch (ce) {
        o = /cancel/i.test(ce.message || "") ? "Payment cancelled. Nothing was sent." : ce.message || "Not paid. Nothing was sent.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  async function K(I, D, se) {
    if (!(s || !e.playerPay)) {
      s = "Confirm in the listening wallet box…", o = "", e.changed();
      try {
        const ce = await e.playerPay.pay(D, se), ke = { ...D, txid: ce || void 0, status: "confirming" };
        re(I, ke), s = "", S(I, ke);
      } catch (ce) {
        o = /cancel/i.test(ce.message || "") ? "Payment cancelled. Nothing was paid." : ce.message || "Not paid. Nothing was sent.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  async function z(I) {
    const D = e.player();
    if (ge(I) > 0n) {
      if (!await _e(I) || !D.address) return;
    } else if (!await A("add", I.id) || !D.address) return;
    const se = Y(D.address)[I.id];
    se && await K(D.address, se, I.title);
  }
  const te = (I, D) => {
    const se = e.playerPay;
    if (!(se != null && se.can())) return null;
    const ce = se.balance(), ke = I + se.fee(D);
    return ce === void 0 ? { ok: !0 } : ce >= ke ? { ok: !0 } : { ok: !1, has: ce, needs: ke };
  };
  async function W(I) {
    const D = e.player();
    if (ge(I) > 0n) {
      if (!await _e(I) || !D.address) return;
    } else if (!await A("add", I.id) || !D.address) return;
    const se = Y(D.address)[I.id], ce = e.main();
    se && ce && await P(ce, D.address, se);
  }
  const ge = (I) => {
    var se, ce;
    const D = (ce = (se = I.edition) == null ? void 0 : se.terms) == null ? void 0 : ce.plays;
    return D && /^\d{1,12}$/.test(D) ? BigInt(D) : 0n;
  };
  async function _e(I) {
    const D = e.player();
    if (!D.address || !e.album)
      return o = "Your player needs an update before it can take this album. Try again shortly.", e.changed(), !1;
    let se;
    try {
      se = await e.album.next(D.address);
    } catch {
      return o = "Could not pick a wallet for this album right now. Try again.", e.changed(), !1;
    }
    if (!Number.isSafeInteger(se) || se < 1)
      return o = "Could not pick a wallet for this album right now. Try again.", e.changed(), !1;
    for (let ce = 0; ce < 5; ce++, se++) {
      let ke;
      try {
        ke = await e.album.bind(se);
      } catch (Ge) {
        return o = Ge.message || "Your player could not make a wallet for this album.", e.changed(), !1;
      }
      if (await A("add", I.id, ke)) return !0;
      if (!/just taken/.test(o)) return !1;
    }
    return !1;
  }
  function He() {
    if (r || (r = !0, e.json("/radio/release/config").then((D) => {
      t = (D == null ? void 0 : D.enabled) === !0, n = { copies: t && (D == null ? void 0 : D.copies) === !0, sales: t && (D == null ? void 0 : D.sales) === !0 };
    }, () => {
      t = !1, r = !1;
    }).finally(e.changed)), !t) return;
    if (a && !a.view && !a.error) {
      const D = a;
      D.error = "", e.json("/radio/release/view?id=" + D.id).then(
        (se) => {
          xf(se) ? (D.view = se, delete D.error) : D.error = "This release could not be read.";
        },
        (se) => {
          D.error = se.message || "This release could not be opened right now.";
        }
      ).finally(e.changed);
    }
    const I = e.player();
    if (I.address) {
      (d == null ? void 0 : d.for) !== I.address && U(I.address), I.unlocked && !(d != null && d.fresh) && !k && e.now() - y > 6e4 && (y = e.now(), A("list"));
      for (const D of Object.values(Y(I.address)))
        if ((D.txid || D.status === "confirming") && !q.has(D.order) && e.now() - (F.get(D.order) ?? -1 / 0) > 2e4) {
          const se = I.address;
          S(se, D).then(() => {
            setTimeout(() => e.changed(), 20500);
          });
        }
    }
  }
  const N = () => t ? j().filter((I) => !I.hidden) : [];
  function H(I, D) {
    const se = Pe("ol", "", "ppp-rel-songs");
    return I.forEach((ce, ke) => {
      const Ge = Pe("li");
      Ge.append(Jl(e.art.song(ce.id, !0) || "", String(ke + 1), D), Pe("span", ce.title)), se.append(Ge);
    }), se;
  }
  function ae() {
    if (!t || !a || a.dismissed) return [];
    if (!a.view) return a.error ? [Pe("p", `♫ ${a.error}`, "ppp-warn")] : [Pe("p", "♫ Opening this release…", "ppp-mute")];
    const I = a.view, D = Pe("div", "", "ppp-release-in"), se = Pe("p", "", "ppp-release-in__h"), ce = BigInt(/^\d{1,12}$/.test(I.price ?? "") ? I.price : "0");
    se.append(Pe("b", I.title), Pe("span", `${I.subtitle || e.who(Sf(I))} · ${tw(I)}${ce > 0n ? ` · ${wo(ce)} STX` : ""}`));
    const ke = Ur(I), Ge = e.art.cover(I.cover) || (I.cover ? "" : ke[0] && e.art.song(ke[0].id, !0) || ""), ze = Pe("div", "", "ppp-rel-top");
    ze.append(Jl(Ge, "💿", "", "is-cover"), se), D.append(ze, H(ke.map((he) => ({ id: he.id, title: he.title || `#${he.id}` })), e.art.cover(I.cover))), D.append(Pe("p", `${I.compilation ? `Made by ${e.who(Sf(I))} from their own collection` : `Released by ${e.who(I.artist)}`}. ${I.added === 1 ? "1 player has" : `${I.added.toLocaleString()} players have`} added it.`, "ppp-mute"));
    const { lines: ot, row: lt } = Ee(I, "above");
    return D.append(...ot), lt.append(En("Not now", () => {
      a && (a.dismissed = !0), e.changed();
    }, "quiet")), D.append(lt), s && D.append(Pe("p", s, "ppp-cyan")), o && D.append(Pe("p", o, "ppp-warn")), [D];
  }
  function Ee(I, D) {
    var ot, lt;
    const se = { lines: [], append(...he) {
      this.lines.push(...he);
    } }, ce = BigInt(/^\d{1,12}$/.test(I.price ?? "") ? I.price : "0"), ke = e.player(), Ge = j().find((he) => he.id === I.id), ze = Pe("div", "", "ppp-award__row");
    if (Ge)
      se.append(Pe("p", "In your player ✓ It stays there until you hide or remove it.", "ppp-ok")), ze.append(En("Play it", () => e.open(I), "primary"));
    else if (!ke.address)
      se.append(Pe("p", `Make your player first (${D}), then add this album to it. It plays with your own plays, and every play pays the artist.`, "ppp-mute")), D !== "above" && ze.append(En("Make my player", () => window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), "primary"));
    else if (!ke.unlocked)
      se.append(Pe("p", "Unlock your player to add this album to it.", "ppp-mute")), D !== "above" && ze.append(En("Unlock my player", () => window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), "primary"));
    else if (ce > 0n) {
      const he = Y(ke.address)[I.id], Vt = e.main(), on = `${wo((he == null ? void 0 : he.amount) ?? ce)} STX`;
      if (he != null && he.txid || (he == null ? void 0 : he.status) === "confirming") {
        se.append(Pe("p", "Payment sent ✓ Waiting for it to confirm (a few minutes). The album appears in your player by itself.", "ppp-ok"));
        const dn = En("Check now", () => void S(ke.address, he, !0));
        dn.disabled = q.has(he.order), ze.append(dn);
      } else {
        const dn = ge(I);
        if (dn > 0n) {
          const J = BigInt((he == null ? void 0 : he.amount) ?? ce);
          se.append(Pe("p", `This album costs ${on}, paid in one go: ${wo(J - dn)} STX goes straight to ${e.who(I.artist)}, and ${wo(dn)} STX goes into a new album wallet in your player, as about ${(((lt = (ot = I.edition) == null ? void 0 : ot.terms) == null ? void 0 : lt.playsApprox) ?? 0).toLocaleString()} plays of this album. Xtrata takes nothing and never holds the money. When those plays run out it plays from your own.`, "ppp-mute"));
        } else se.append(Pe("p", `This album costs ${on}. You pay ${e.who(I.artist)} directly: Xtrata takes nothing, never holds the money and cannot refund it. Once paid it is in your player for good, and it plays with your own plays.`, "ppp-mute"));
        const $ = te(BigInt((he == null ? void 0 : he.amount) ?? ce), dn > 0n || !!(he != null && he.split));
        if ($ && !$.ok && se.append(Pe("p", `Your player has ${wo($.has)} STX: not enough for ${on} and the network fee (${wo($.needs)} STX in all). Add plays under You, or pay from a Stacks wallet.`, "ppp-warn")), !n.sales && !he) se.append(Pe("p", "Buying is paused right now.", "ppp-warn"));
        else if (he) {
          if ($ != null && $.ok) {
            const ie = En(`Pay ${on} from my player`, () => void K(ke.address, he, I.title), "primary");
            ie.disabled = !!s, ze.append(ie);
          }
          if (Vt) {
            const ie = En(`Pay ${on} from my wallet`, () => void P(Vt, ke.address, he), $ != null && $.ok ? "" : "primary");
            ie.disabled = !!s, ze.append(ie);
          } else he.split ? (se.append(Pe("p", $ != null && $.ok ? "Or connect a Stacks wallet (Xverse or Leather): one approval pays the artist and your album wallet together." : "Connect a Stacks wallet (Xverse or Leather) to pay: one approval pays the artist and your album wallet together.", "ppp-mute")), ze.append(En("Connect Stacks wallet", Vu, $ != null && $.ok ? "" : "primary"))) : (se.append(Pe("p", $ != null && $.ok ? "Or connect a Stacks wallet, or pay from any wallet exactly like this:" : "Connect a Stacks wallet to pay here. Or pay from any wallet, exactly like this:", "ppp-mute")), ze.append(En("Connect Stacks wallet", Vu, $ != null && $.ok ? "" : "primary")));
          if (!he.split) {
            const ie = Pe("div", "", "ppp-rel-pay"), Z = (fe, xe, Ze) => {
              const Ke = Pe("p");
              return Ke.append(Pe("span", fe), Pe("code", xe), Kr(`order-${Ze}:${he.order}`, "Copy", () => xe, "tiny", e.changed)), Ke;
            };
            ie.append(Z("Send", wo(he.amount) + " STX", "amount"), Z("To", he.to, "to"), Z("Memo", he.memo, "memo")), se.append(ie, Pe("p", "The memo is what ties the payment to your player. Without it the album cannot be added.", "ppp-mute"));
          }
          const J = En("I have paid: check", () => void S(ke.address, he, !0));
          J.disabled = q.has(he.order), ze.append(J);
        } else {
          if ($ != null && $.ok) {
            const ie = En(`Buy · ${on} from my player`, () => void z(I), "primary");
            ie.disabled = k || !!s, ze.append(ie);
          }
          const J = En($ != null && $.ok ? "Pay from a Stacks wallet" : `Buy · ${on}`, () => void W(I), $ != null && $.ok ? "" : "primary");
          J.disabled = k || !!s, ze.append(J);
        }
      }
    } else {
      se.append(Pe("p", "Add it and it stays in your player. It plays with your own plays, and every play pays the artist.", "ppp-mute"));
      const he = En("Add to my player", () => {
        A("add", I.id).then((Vt) => {
          var on;
          Vt && ((on = a == null ? void 0 : a.view) == null ? void 0 : on.id) === I.id && (a.view = { ...a.view, added: a.view.added + 1 });
        });
      }, "primary");
      he.disabled = k, ze.append(he);
    }
    return { lines: se.lines, row: ze };
  }
  function Ce(I) {
    if (!t) return [Pe("p", "Buying is not open right now.", "ppp-mute")];
    const { lines: D, row: se } = Ee(I, "under You");
    return [...D, ...se.childElementCount ? [se] : [], ...s ? [Pe("p", s, "ppp-cyan")] : [], ...o ? [Pe("p", o, "ppp-warn")] : []];
  }
  const Ne = () => {
    var I;
    return `${s}|${o}|${k}|${(I = e.playerPay) != null && I.can() ? String(e.playerPay.balance() ?? "?") : "-"}|${JSON.stringify(Y(e.player().address))}|${j().map((D) => D.id + ":" + (D.copy ?? "")).join(",")}`;
  }, pt = (I) => {
    const D = j().find((se) => se.id === I);
    return D ? D.copy ?? null : void 0;
  };
  let Qe = !1;
  function be() {
    const I = t ? j() : [];
    if (!I.length) return null;
    const D = Pe("details", "", "ppp-release-manage");
    D.open = Qe, D.ontoggle = () => {
      Qe = D.open;
    };
    const se = I.filter((ke) => ke.hidden).length;
    D.append(Pe("summary", `Albums I added (${I.length}${se ? `, ${se} hidden` : ""})`));
    const ce = e.player().unlocked;
    ce || D.append(Pe("p", "Unlock your player to hide or remove an album.", "ppp-mute"));
    for (const ke of I) {
      const Ge = Pe("div", "", "ppp-release-row" + (ke.hidden ? " is-hidden" : "")), ze = Pe("span", "", "ppp-release-row__t");
      ze.append(Pe("b", ke.title), Pe("span", `${ke.subtitle || e.who(Sf(ke))}${ke.hidden ? " · hidden" : ""}`));
      const ot = En(ke.hidden ? "Show" : "Hide", () => void A(ke.hidden ? "show" : "hide", ke.id), "tiny"), lt = En("Remove", () => void A("remove", ke.id), "tiny");
      ot.disabled = lt.disabled = !ce || k, Ge.append(ze, ot, lt), D.append(Ge);
    }
    return D.append(Pe("p", "Hide keeps an album but out of sight. Remove takes it off your player; you can add it again from its link.", "ppp-mute")), o && !a && D.append(Pe("p", o, "ppp-warn")), D;
  }
  let ne = null, le = [], C = null;
  const v = Pe("input");
  v.maxLength = 60, v.placeholder = "Title of the single, EP or album", v.setAttribute("aria-label", "Release title");
  const _ = Pe("input");
  _.maxLength = 80, _.placeholder = "Artist name shown under the title", _.setAttribute("aria-label", "Artist name");
  const O = Pe("input");
  O.inputMode = "numeric", O.placeholder = "Cover: an inscription number (optional; the first song’s artwork if left empty)", O.setAttribute("aria-label", "Cover inscription number");
  const Q = Pe("input");
  Q.inputMode = "decimal", Q.placeholder = "Price in STX, e.g. 2 (0 makes it free)", Q.setAttribute("aria-label", "Price in STX");
  let oe = null;
  const Se = (I, D, se = "") => {
    oe = (oe == null ? void 0 : oe.id) === I && oe.what === D ? null : { id: I, what: D }, (oe == null ? void 0 : oe.what) === "price" && (Q.value = se), o = "", e.changed();
  };
  async function ve(I, D) {
    if (s) return;
    const se = YL(Q.value);
    if (se === null || !GL(se)) {
      o = "A price is 0 (free), or 0.1 to 1,000 STX.", e.changed();
      return;
    }
    s = "Sign in your wallet (nothing is spent)…", o = "", e.changed();
    try {
      const ce = { artist: I, release: D.id, price: se.toString(), issued: e.now() }, ke = await e.sign(I, qL(ce));
      s = "Saving the price…", e.changed(), await e.json("/radio/release/price", Wl({ request: ce, signature: ke })), o = se > 0n ? `Price set ✓ “${D.title}” now costs ${wo(se)} STX, paid straight to this wallet.` : `“${D.title}” is free again ✓`, oe = null, we(I, !0);
    } catch (ce) {
      o = ce.message || "The price was not changed.";
    } finally {
      s = "", e.changed();
    }
  }
  const ue = (I) => `${location.origin}${location.pathname}?release=${I}`;
  function ee(I) {
    ne = { for: I, loading: !0 }, le = [], e.changed(), e.json("/radio/release/songs?wallet=" + encodeURIComponent(I)).then(
      (D) => {
        const se = Array.isArray(D == null ? void 0 : D.songs) ? D.songs.filter((ce) => Number.isSafeInteger(ce == null ? void 0 : ce.id) && typeof ce.title == "string") : null;
        ne = se ? { for: I, songs: se, more: !!D.more } : { for: I, error: "Your songs could not be read right now." };
      },
      (D) => {
        ne = { for: I, error: D.message || "Your songs could not be read right now." };
      }
    ).finally(e.changed);
  }
  function we(I, D = !1) {
    !D && (C == null ? void 0 : C.for) === I && e.now() - C.at < 6e4 || (C = { for: I, list: (C == null ? void 0 : C.for) === I ? C.list : [], at: e.now() }, e.json("/radio/release/by?artist=" + encodeURIComponent(I)).then((se) => {
      Array.isArray(se == null ? void 0 : se.releases) && (C = { for: I, list: se.releases.filter(xf), at: e.now() });
    }, () => {
    }).finally(e.changed));
  }
  async function Xe(I) {
    if (!s) {
      s = "Checking your release…", o = "", e.changed();
      try {
        const D = O.value.trim().replace(/^#/, ""), se = d0({ title: v.value.trim(), subtitle: _.value.trim(), tracks: [...le], cover: D ? Number(D) : null });
        s = "Sign in your wallet (nothing is spent)…", e.changed();
        const ce = { artist: I, hash: y2(se), issued: e.now() }, ke = await e.sign(I, VL(ce));
        s = "Releasing…", e.changed();
        const Ge = await e.json("/radio/release/create", Wl({ definition: se, request: ce, signature: ke }));
        o = `${Ge.existing ? "Already released" : "Released"} ✓ “${Ge.title}”. Its link is below.`, le = [], v.value = "", O.value = "", e.audition.stop(), we(I, !0);
      } catch (D) {
        o = D.message || "Not released.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  const ut = () => {
    queueMicrotask(() => e.audition.stop());
  }, Je = /* @__PURE__ */ new Set();
  function ft(I) {
    const D = le.map(($) => I.find((J) => J.id === $)).filter(($) => !!$), se = O.value.trim().replace(/^#/, ""), ce = /^\d{1,9}$/.test(se) ? Number(se) : null, ke = e.art.cover(ce), Ge = D[0] ? e.art.song(D[0].id, !0) : null, ze = Pe("div", "", "ppp-release-preview");
    ze.append(Pe("p", "How it will look", "ppp-featured__h"));
    const ot = Pe("p", "", "ppp-release-in__h"), lt = Pe("b", v.value.trim() || "Untitled"), he = Pe("span", `${_.value.trim() || e.who(e.main())} · ${D.length} ${D.length === 1 ? "song" : "songs"}`);
    ot.append(lt, he);
    const Vt = Pe("div", "", "ppp-rel-top");
    Vt.append(Jl(ce ? ke : Ge || "", "💿", "", "is-cover"), ot), ze.append(Vt, H(D.map(($) => ({ id: $.id, title: $.title })), ke));
    const on = D.filter(($) => e.art.song($.id, !0) === null).length, dn = [];
    ce && !ke && dn.push(`Looking for an image in #${ce}… If none appears, that inscription is not a picture.`), on && dn.push(`Finding artwork for ${on} ${on === 1 ? "song" : "songs"}…`), !on && D.some(($) => e.art.song($.id, !1) === "") && dn.push(`A numbered square is a song with no artwork of its own${ke ? ": it shows the cover, dimmed" : ""}.`);
    for (const $ of dn) ze.append(Pe("p", $, "ppp-mute"));
    return v.oninput = () => {
      lt.textContent = v.value.trim() || "Untitled";
    }, _.oninput = () => {
      he.textContent = `${_.value.trim() || e.who(e.main())} · ${D.length} ${D.length === 1 ? "song" : "songs"}`;
    }, O.onchange = () => e.changed(), ze;
  }
  function tt() {
    var se;
    const I = e.main();
    if (!t || !I)
      return ne && (ne = null, le = [], ut()), null;
    const D = [Pe("p", "Put your own songs out as a single, an EP or an album. Listeners add it to their player, and every play pays you. Nothing to pay, and no money passes through Xtrata.", "ppp-mute")];
    if (ne && ne.for !== I && (ne = null, le = [], Je.clear(), ut()), !ne) D.push(En("Show the songs in my wallet", () => ee(I), "primary"));
    else if (ne.loading) D.push(Pe("p", "Reading your wallet…", "ppp-cyan"));
    else if (ne.error) D.push(Pe("p", ne.error, "ppp-warn"), En("Try again", () => ee(I)));
    else if (!ne.songs.length) D.push(Pe("p", "No songs found in this wallet. A release is made by the wallet that holds its song masters.", "ppp-mute"));
    else {
      D.push(Pe("p", "Tap your songs in the order they should play. Tap one again to take it out.", "ppp-cyan"));
      const ce = Pe("div", "", "ppp-release-songs");
      for (const ze of ne.songs) {
        const ot = le.indexOf(ze.id), lt = Pe("div", "", "ppp-release-song" + (ot >= 0 ? " is-on" : "")), he = e.audition.state(ze.id);
        he !== "idle" && Je.add(ze.id);
        const Vt = En(he === "playing" ? "❚❚" : he === "loading" ? "…" : "▶", () => e.audition.toggle(ze.id), "ppp-release-hear" + (he === "playing" ? " is-on" : ""));
        Vt.setAttribute("aria-label", he === "playing" ? `Stop ${ze.title}` : `Listen to ${ze.title}`), Vt.title = he === "error" ? "This song could not be played just now" : he === "playing" ? "Stop" : "Listen (free: it is your own song)";
        const on = e.art.song(ze.id, ot >= 0 || Je.has(ze.id)), dn = En("", () => {
          le = ot >= 0 ? le.filter(($) => $ !== ze.id) : [...le, ze.id], e.changed();
        }, "ppp-release-pick");
        dn.setAttribute("aria-pressed", String(ot >= 0)), dn.append(Pe("i", ot >= 0 ? String(ot + 1) : "+"), Pe("b", ze.title), Pe("span", he === "error" ? "could not play" : `${ze.artist ? ze.artist + " · " : ""}#${ze.id}`, he === "error" ? "ppp-warn" : "")), lt.append(Vt, Jl(on || "", on === "" ? "♪" : "", ""), dn), ce.append(lt);
      }
      D.push(ce), ne.more && D.push(Pe("p", "This wallet holds a lot: only the first few hundred inscriptions were looked through.", "ppp-mute")), !_.value && le.length && (_.value = ((se = ne.songs.find((ze) => ze.id === le[0])) == null ? void 0 : se.artist) || "");
      const ke = le.length === 0 ? "release" : le.length === 1 ? "single" : le.length <= 6 ? "EP" : "album", Ge = En(le.length ? `Sign and release this ${ke} · ${le.length} ${le.length === 1 ? "song" : "songs"}` : "Pick at least one song", () => void Xe(I), "primary");
      Ge.disabled = !le.length || !!s, D.push(v, _, O), le.length && D.push(ft(ne.songs)), D.push(Ge);
    }
    if (s && D.push(Pe("p", s, "ppp-cyan")), o && !a && D.push(Pe("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), we(I), (C == null ? void 0 : C.for) === I && C.list.length) {
      D.push(Pe("p", "Your releases", "ppp-featured__h"));
      for (const ce of C.list) {
        const ke = Pe("div", "", "ppp-release-row"), Ge = Pe("span", "", "ppp-release-row__t"), ze = BigInt(/^\d{1,12}$/.test(ce.price ?? "") ? ce.price : "0"), ot = ze > 0n ? ` · ${wo(ze)} STX · ${(ce.sold ?? 0).toLocaleString()} sold` : n.sales ? " · free" : "";
        if (Ge.append(Pe("b", ce.title), Pe("span", `${tw(ce)} · added by ${ce.added.toLocaleString()} ${ce.added === 1 ? "player" : "players"}${ot}`)), ke.append(Ge, Kr("release-link:" + ce.id, "Copy link", () => ue(ce.id), "tiny", e.changed)), n.sales) {
          const he = En("Price", () => Se(ce.id, "price", ze > 0n ? wo(ze) : ""), "tiny");
          he.setAttribute("aria-expanded", String((oe == null ? void 0 : oe.id) === ce.id && oe.what === "price")), ke.append(he);
        }
        if (n.copies && e.copies) {
          const he = En("Send copies", () => Se(ce.id, "copies"), "tiny");
          he.setAttribute("aria-expanded", String((oe == null ? void 0 : oe.id) === ce.id && oe.what === "copies")), ke.append(he);
        }
        if (D.push(ke), (oe == null ? void 0 : oe.id) !== ce.id) continue;
        const lt = Pe("div", "", "ppp-release-way");
        if (oe.what === "price" && n.sales) {
          const he = En("Sign this price", () => void ve(I, ce), "primary");
          he.disabled = !!s, lt.append(
            Pe("p", "Put a price on this release. Each listener then pays you that price once to add it, straight to this wallet. Xtrata takes nothing, never holds the money and cannot refund a sale: a refund is between you and the buyer. Players that already have it keep it.", "ppp-mute"),
            Q,
            he
          );
        } else oe.what === "copies" && n.copies && e.copies && lt.append(...e.copies(I, { id: ce.id, title: ce.title }));
        lt.childNodes.length && D.push(lt);
      }
    }
    return D;
  }
  const Te = () => t === !0 && (!!(a != null && a.view) && !a.dismissed || !!(ne != null && ne.songs) && !!e.main()), Ve = () => t ? j() : [];
  return { sync: He, albums: N, banner: ae, manage: be, fold: tt, wantsArt: Te, enabled: () => t === !0, all: Ve, isArchived: (I) => b().has(I) || Ve().some((D) => D.id === I && D.hidden), putAway: (I, D) => A(D ? "hide" : "show", I), removeAlbum: (I) => A("remove", I), gave: (I, D) => {
    const se = e.player().address;
    se && (L(se, I, !0), Array.isArray(D) && g(se, D, !0), e.changed());
  }, buyBox: Ce, buyState: Ne, owned: pt, note: () => o, busy: () => k };
}
const kf = "xtrata.radio.replace.v1", cr = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, os = (e, t, n = "") => {
  const r = cr("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, nw = (e) => (Number(e) / 1e6).toLocaleString("en-GB", { maximumFractionDigits: 6 });
function PB(e) {
  let n = (() => {
    try {
      const k = JSON.parse(e.store.get(kf) || "null");
      return k && typeof k.old == "string" ? k : null;
    } catch {
      return null;
    }
  })();
  const r = (k) => {
    n = k, e.store.set(kf, k ? JSON.stringify(k) : null), e.changed();
  };
  let s = null, o = !1, i = "", a = !1;
  function u(k) {
    o || (s == null ? void 0 : s.for) === k && (s.n !== null || Date.now() - s.at < 3e4) || (o = !0, e.json("/radio/gift/shelf?root=" + encodeURIComponent(k) + "&limit=1").then(
      (y) => {
        s = { for: k, n: Number.isSafeInteger(y == null ? void 0 : y.total) ? y.total : null, at: Date.now() };
      },
      () => {
        s = { for: k, n: null, at: Date.now() };
      }
    ).finally(() => {
      o = !1, e.changed();
    }));
  }
  const d = () => !!n, f = () => !!(n != null && n.removed);
  function l(k) {
    k.listening && (i = "", r({ old: k.listening }));
  }
  const g = () => {
    i = "", r(null);
  };
  function b(k) {
    var M;
    if (!n) return null;
    n.removed && k.listening === n.old && (n = { old: n.old }, e.store.set(kf, JSON.stringify(n)));
    const y = [], L = (Y, re) => y.push(cr("p", `Replacing your old player · step ${Y} of 3 · ${re}`, "ppp-cyan")), U = () => os("Stop · keep my old player", g, "quiet");
    if (k.listening && k.listening !== n.old) {
      if (!n.removed)
        return g(), null;
      y.push(cr("p", "Your new player is ready ✓ Your old one is empty and no longer on this device.", "ppp-ok")), k.phrase && !k.backedUp ? y.push(cr("p", "First, write down your new player’s 24 backup words. They are the only way back in if this passkey is ever lost."), os("Back up my player · 24 words", e.backup, "primary")) : k.backedUp && y.push(cr("p", "Its 24 backup words are written down ✓", "ppp-ok"));
      const Y = k.passkeyName ? `the one called “${k.passkeyName}”` : "the newest one";
      return y.push(cr("p", `Your phone still has the old player’s passkey. You can delete it in your phone’s saved passwords (search for “xtrata”) if you like: keep ${Y}, which is this new player. Deleting a passkey cannot be undone, so do it only after the backup words are written down, and only if you are sure which is which. Leaving it there does no harm.`, "ppp-mute")), y.push(os("Done", g, "quiet")), y;
    }
    if (!k.listening || n.removed)
      return n.removed ? (L(3, "claim your new player"), y.push(cr("p", "Old player removed from this device ✓ Now claim your free player: it is made with a new passkey and comes with 24 backup words.", "ppp-ok")), y.push(os("Hide this", g, "quiet")), y) : null;
    if (u(n.old), k.step === "locked" || k.step === "intro")
      return L(1, "empty it"), y.push(cr("p", "Unlock your old player so it can be emptied."), os("Unlock my old player", e.unlock, "primary"), U()), y;
    const j = e.keepBoth(k), A = (Y) => (L(1, "empty it"), y.push(cr("p", Y, "ppp-warn")), j && y.push(os("Keep both players instead", () => {
      g(), j();
    }, "primary")), y.push(U()), y);
    if (k.slot !== 0) return A("An album is open. Go back to your own player first.");
    if ((s == null ? void 0 : s.for) !== n.old)
      return L(1, "empty it"), y.push(cr("p", "Checking what this player has…", "ppp-mute"), U()), y;
    if (s.n === null) return A("Could not check whether this player has albums of its own, so it will not be removed. Try again shortly.");
    if (s.n > 0) return A(`This player has ${s.n === 1 ? "an album" : `${s.n} albums`} of its own. Replacing it would leave ${s.n === 1 ? "it" : "them"} behind, so it stays.`);
    if (((M = k.award) == null ? void 0 : M.state) === "claimed" && k.award.holds !== !1) return A("This player holds a Music Hero record. Send the record to another address first, or keep both players.");
    if (k.depositPending || k.entries.some((Y) => ["prepared", "signed", "unknown", "pending"].includes(String(Y.status))))
      return L(1, "empty it"), y.push(cr("p", "Something is still on its way in or out of this player. This carries on by itself once it has settled.", "ppp-mute"), U()), y;
    if (k.balance === void 0)
      return L(1, "empty it"), y.push(cr("p", "Checking what it holds…", "ppp-mute"), U()), y;
    if (k.balance > e.dust(k))
      return L(1, "empty it"), y.push(cr("p", `It holds ${nw(k.balance)} STX. Send it back${k.returnTo ? ` to ${e.who(k.returnTo)}` : ""} first: nothing may be left in a player you are about to remove.`)), k.returnTo || k.gift ? y.push(os("Send everything back", e.returnAll, "primary")) : y.push(cr("p", "There is nowhere set to send it. Connect a Stacks wallet and link it to this player, then come back here.", "ppp-warn"), os("Connect Stacks wallet", Vu, "primary")), y.push(U()), y;
    L(2, "remove it from this device"), y.push(cr("p", k.balance > 0n ? `Empty ✓ (the ${nw(k.balance)} STX left is less than the network fee to move it).` : "Empty ✓", "ppp-ok")), y.push(cr("p", "What stays behind with the old player: its likes, its play history and any progress toward a Music Hero award. Your new player starts fresh.", "ppp-mute"));
    const E = os(a ? "Check the box below…" : "Remove my old player", () => {
      a || (a = !0, i = "", e.changed(), e.forget().then(() => {
        r({ old: n.old, removed: !0 });
      }, (Y) => {
        i = /cancel/i.test((Y == null ? void 0 : Y.message) || "") ? "" : (Y == null ? void 0 : Y.message) || "It was not removed.";
      }).finally(() => {
        a = !1, e.changed();
      }));
    }, "primary");
    return E.disabled = a || !!k.busy, y.push(E, U()), i && y.push(cr("p", i, "ppp-warn")), y;
  }
  return { active: d, claiming: f, start: l, stop: g, lines: b };
}
const an = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Ba = (e, t, n = "") => {
  const r = an("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, HB = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) });
function OB(e) {
  const t = (g) => "xtrata.radio.move.to.v1:" + g;
  let n = null, r = !1, s = "", o = "", i = "", a = null;
  const u = (g) => {
    const b = (e.store.get(t(g)) || "").trim();
    return jn(b) && b !== g ? b : "";
  };
  async function d(g) {
    if (!r) {
      r = !0, e.changed();
      try {
        const b = encodeURIComponent(g), [k, y] = await Promise.all([e.json("/radio/release/songs?wallet=" + b), e.json("/radio/release/images?wallet=" + b)]);
        if (!Array.isArray(k == null ? void 0 : k.songs) || !Array.isArray(y == null ? void 0 : y.images)) throw new Error("unreadable");
        n = { for: g, at: Date.now(), error: "", view: {
          songs: k.songs.filter((L) => Number.isSafeInteger(L == null ? void 0 : L.id)).map((L) => ({ id: L.id, title: String(L.title ?? "") })),
          images: y.images.filter((L) => Number.isSafeInteger(L)),
          more: !!k.more || !!y.more
        } };
      } catch {
        n = { for: g, at: Date.now(), view: null, error: "Could not read what this player holds right now. Try again shortly." };
      } finally {
        r = !1, e.changed();
      }
    }
  }
  async function f(g, b) {
    if (!s) {
      s = g.id, o = "", e.changed();
      try {
        const k = await e.signGive(g.id, b, { title: g.title, copy: g.copy }), y = await e.json("/radio/release/give", HB(k));
        e.gave(y == null ? void 0 : y.albums, y == null ? void 0 : y.archived), o = `Given ✓ ${g.title} No. ${g.copy} is now in that player.`;
      } catch (k) {
        const y = (k == null ? void 0 : k.message) || "";
        o = /cancel/i.test(y) ? "" : y || "It was not given. Try again.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  function l(g) {
    const b = e.player();
    if (!b.address) return null;
    const k = b.address, y = [];
    if (y.push(an("p", "For moving what this player holds to another player of yours, such as a new one with 24 backup words. Each thing goes only when you confirm it in the listening wallet box.", "ppp-mute")), !b.unlocked)
      return y.push(an("p", "Unlock your player first.", "ppp-warn")), y;
    const L = u(k);
    if (a || (a = an("input"), a.type = "text", a.placeholder = "SP… address of your other player", a.autocomplete = "off", a.spellcheck = !1, a.setAttribute("aria-label", "Address of the player to move to"), a.oninput = () => {
      i = a.value;
    }), !L) {
      a.value = i;
      const q = Ba("Move to this player", () => {
        const S = i.trim();
        if (!jn(S)) {
          o = "Enter a Stacks address starting SP (a .btc name will not work here).", e.changed();
          return;
        }
        if (S === k) {
          o = "That is this player itself. Enter the other player’s address.", e.changed();
          return;
        }
        e.store.set(t(k), S), i = "", o = "", e.changed();
      }, "tiny"), F = an("div", "", "ppp-pick");
      return F.append(a, " ", q), y.push(F), o && y.push(an("p", o, "ppp-warn")), y;
    }
    const U = an("p", "Moving to ", "");
    if (U.append(an("code", L, "ppp-addr-full"), " ", Ba("Change", () => {
      e.store.set(t(k), null), e.changed();
    }, "tiny")), y.push(U), !g) return y;
    const j = e.busy() || !!s, A = e.copies();
    y.push(an("p", "1 · Your copies of editions", "ppp-cyan")), A.length || y.push(an("p", "This player has no copies of editions.", "ppp-mute"));
    for (const q of A) {
      const F = an("p", `${q.title} · No. ${q.copy} `, "");
      if (q.plays) F.append(an("span", "stays: its plays are in an album wallet of this player", "ppp-mute"));
      else {
        const S = Ba(s === q.id ? "Confirm in the box below…" : "Give to that player", () => void f(q, L), "tiny");
        S.disabled = j, F.append(S);
      }
      y.push(F);
    }
    y.push(an("p", "2 · Songs, covers and your record", "ppp-cyan")), ((n == null ? void 0 : n.for) !== k || n.error && Date.now() - n.at > 3e4) && (r || d(k));
    const E = e.sent(), M = e.record(), Y = (q, F) => {
      const S = an("p", `#${q} · ${F} `, ""), P = E[String(q)];
      if (P) {
        S.append(an("span", P.to === L ? "on its way ✓ " : `sent to ${P.to} `, "ppp-ok"));
        const K = an("a", "tx");
        K.href = e.explorer(P.txid), K.target = "_blank", K.rel = "noopener", S.append(K);
      } else {
        const K = Ba("Send", () => void e.sendInscription(q, L), "tiny");
        K.disabled = j, S.append(K);
      }
      return S;
    };
    if (!n || n.for !== k || r) y.push(an("p", "Checking what this player holds…", "ppp-mute"));
    else if (!n.view) y.push(an("p", n.error, "ppp-warn"), Ba("Try again", () => void d(k), "tiny"));
    else {
      const q = n.view;
      q.songs.length && y.push(an("p", "Sending a song ends any edition made from it, for good (copies already made stay theirs). End your editions in Masters first if you would rather do it yourself. You can make new ones from the other player.", "ppp-warn"));
      for (const F of q.songs) y.push(Y(F.id, `${F.title || "Song"} (song)`));
      for (const F of q.images) F !== M && y.push(Y(F, "image"));
      q.more && y.push(an("p", "This player holds more than fits here. Send these, then look again.", "ppp-mute"));
    }
    M !== null && y.push(Y(M, "your Music Hero record")), n != null && n.view && !n.view.songs.length && !n.view.images.length && M === null && y.push(an("p", "Nothing to send: this player holds no songs, covers or record.", "ppp-mute")), y.push(an("p", "One at a time: send one, wait a minute or two for it to confirm, then the next. Each costs a small network fee from this player, so send these before the STX.", "ppp-mute")), y.push(an("p", "3 · Last, the STX", "ppp-cyan"));
    const re = e.linked();
    if (re) y.push(an("p", `This player is linked to ${re}, so its STX can only go back there. Return all, then send it on from that wallet if you want it in the other player.`, "ppp-mute"));
    else if (e.returnTo() === L) y.push(an("p", "Returns now go to that player ✓ Once everything else has arrived, tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.", "ppp-ok"));
    else {
      y.push(an("p", "Point this player’s returns at that player, then tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.", "ppp-mute"));
      const q = Ba("Send returns to that player", () => e.setReturnTo(L), "tiny");
      q.disabled = j, y.push(q);
    }
    return y.push(an("p", "What stays with this player: its likes, its play history and its place on the giveaway wall. Its record’s plaque keeps this player’s address for good.", "ppp-mute")), o && y.push(an("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), y;
  }
  return { body: l };
}
const UB = "xtrata.xyz/radio/listener", DB = {
  join: "Join this wallet to an Xtrata Music player as the same holder; that player may sign compilations of its songs; no spending permission",
  leave: "Take this wallet out of an Xtrata Music player; no spending permission",
  primary: "Make this wallet the main name of an Xtrata Music player; no spending permission",
  hide: "Hide this wallet from the public list of an Xtrata Music player; no spending permission",
  show: "Show this wallet in the public list of an Xtrata Music player; no spending permission",
  read: "Read my own Xtrata Music player, hidden wallets included; no spending permission"
}, Zl = 10, rw = 7 * 24 * 60 * 60 * 1e3, j2 = (e) => ({
  domain: Sr({ name: Rt(UB), version: Rt("1"), "chain-id": Rn(1) }),
  message: Sr({
    purpose: Rt(DB[e.action]),
    action: Rt(e.action),
    listener: Rt(e.listener),
    wallet: Rt(e.wallet),
    issued: Rn(e.issued)
  })
}), FB = (e) => a0(c0(UC(j2(e))));
function jB(e, t) {
  try {
    if (typeof t != "string") return null;
    const n = t.replace(/^0x/, "");
    return /^[a-fA-F0-9]{130}$/.test(n) ? II(CI(FB(e), Yp(n)), Xo.Mainnet) : null;
  } catch {
    return null;
  }
}
function ow(e) {
  if (!e || !jn(e.listener) || !Array.isArray(e.members)) return null;
  const t = e.members.filter((o) => jn(o == null ? void 0 : o.wallet) && Number.isSafeInteger(o == null ? void 0 : o.joinedAt)).map((o) => ({ wallet: o.wallet, joinedAt: o.joinedAt, ...o.hidden ? { hidden: !0 } : {} })), n = e.primary, r = n && jn(n.wallet) && (n.source === "chosen" || n.source === "linked") ? { wallet: n.wallet, source: n.source, setAt: Number.isSafeInteger(n.setAt) ? n.setAt : null } : null, s = e.previous && jn(e.previous.wallet) && Number.isSafeInteger(e.previous.until) ? { wallet: e.previous.wallet, until: e.previous.until } : null;
  return {
    listener: e.listener,
    linked: jn(e.linked) ? e.linked : null,
    members: t,
    hiddenCount: Number.isSafeInteger(e.hiddenCount) && e.hiddenCount > 0 ? e.hiddenCount : 0,
    primary: r,
    previous: s,
    nextPrimaryAt: Number.isSafeInteger(e.nextPrimaryAt) ? e.nextPrimaryAt : null,
    own: e.own === !0
  };
}
const Ue = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, gr = (e, t, n = "tiny") => {
  const r = Ue("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, vf = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), Ql = (e) => new Date(e).toLocaleDateString(void 0, { day: "numeric", month: "short" }), eu = (e) => /cancel|reject|denied|closed|not now/i.test(e), RB = /^[a-z0-9-]{1,48}\.[a-z]{2,16}$/i;
function zB(e) {
  let t = null, n = "", r = "", s = !1, o = 0;
  const i = /* @__PURE__ */ new Map();
  let a = !1, u = null, d = !1, f = "", l = "", g = "", b = !1, k = "", y = "", L = null, U = "", j = "", A = !1, E = "", M = null, Y = null, re = !1, q = !1;
  const F = (ne, le = !1) => {
    j = ne, A = le, e.changed();
  }, S = (ne) => {
    k = ne, e.changed();
  };
  async function P(ne, le = !1) {
    if (!(s || !le && n === ne && Date.now() - o < 6e4 && !r)) {
      s = !0, e.changed();
      try {
        let C;
        if (e.player().canSign) {
          const _ = await e.readOwn();
          C = (await e.json("/radio/listener", vf({ request: _.request, listenerSignature: _.signature }))).view;
        } else C = (await e.json("/radio/listener?listener=" + encodeURIComponent(ne))).view;
        const v = ow(C);
        if (!v || v.listener !== ne) throw new Error("unreadable");
        t = v, n = ne, r = "";
      } catch {
        n = ne, r = "Could not read the wallets under this player right now.";
      } finally {
        o = Date.now(), s = !1, e.changed();
      }
    }
  }
  const K = (ne) => [ne, ...t != null && t.linked ? [t.linked] : [], ...(t == null ? void 0 : t.members.map((le) => le.wallet)) ?? []];
  async function z(ne) {
    if (!a) {
      a = !0, e.changed();
      try {
        await Promise.all(K(ne).map(async (le) => {
          const C = i.get(le);
          if (!(C != null && C.songs && Date.now() - C.at < 12e4))
            try {
              const v = await e.json("/radio/release/songs?wallet=" + encodeURIComponent(le));
              if (!Array.isArray(v == null ? void 0 : v.songs)) throw new Error("unreadable");
              i.set(le, { at: Date.now(), more: !!v.more, songs: v.songs.filter((_) => Number.isSafeInteger(_ == null ? void 0 : _.id)).map((_) => ({ id: _.id, title: String(_.title ?? ""), artist: String(_.artist ?? "") })) });
            } catch {
              i.set(le, { at: Date.now(), more: !1, songs: null });
            }
        }));
      } finally {
        a = !1, e.changed();
      }
    }
  }
  async function te(ne) {
    const le = await e.json("/radio/listener", vf(ne)), C = ow(le == null ? void 0 : le.view);
    C && C.listener === n ? t = C : n && await P(n, !0);
  }
  async function W(ne) {
    const le = await e.signWallet(ne.wallet, j2(ne)), C = jB(ne, le);
    if (C === ne.wallet) return le;
    if (!C) throw new Error("The wallet did not sign. Nothing changed.");
    return y = C, null;
  }
  const ge = (ne = !1) => {
    u = ne ? "choose" : "about", d = ne, f = "", l = "", g = "", k = "", y = "", L = null, M && (M.value = ""), j = "", e.changed();
  }, _e = () => {
    u = null, k = "", y = "", e.changed();
  };
  async function He(ne) {
    const le = g.trim();
    k = "";
    let C = le, v = "";
    if (RB.test(le)) {
      b = !0, e.changed();
      try {
        C = await e.resolveName(le.toLowerCase()) ?? "";
      } catch {
        C = "";
      } finally {
        b = !1;
      }
      if (!C) {
        S(`Could not find a wallet for ${le}. Check the name, or paste its SP address instead.`);
        return;
      }
      v = le.toLowerCase();
    }
    if (!jn(C)) {
      S("Enter the wallet’s SP address, or its .btc name.");
      return;
    }
    if (C === ne) {
      S("That is this player itself. Enter another wallet.");
      return;
    }
    if (K(ne).includes(C)) {
      S(`${e.who(C)} is under this player already.`);
      return;
    }
    f = C, l = v || e.nameOf(C) || "", u = "sign", k = "", y = "", e.changed();
  }
  async function N(ne) {
    if (!U) {
      U = "join", k = "", y = "", e.changed();
      try {
        const le = { action: "join", listener: ne, wallet: f, issued: e.now() }, C = await W(le);
        if (!C) return;
        u = "confirm", e.changed();
        const v = await e.signListener("join", f, l || e.nameOf(f), le.issued);
        if (v.request.issued !== le.issued || v.request.wallet !== f || v.request.listener !== ne) throw new Error("The box signed something different. Nothing changed: try again.");
        await te({ request: v.request, walletSignature: C, listenerSignature: v.signature }), L = f, u = "done", i.delete(f), z(ne);
      } catch (le) {
        const C = (le == null ? void 0 : le.message) || "";
        u = "sign", k = eu(C) ? "Stopped. Nothing changed. Sign again when you are ready." : C || "Nothing changed. Try again.";
      } finally {
        U = "", e.changed();
      }
    }
  }
  function H(ne, le) {
    const C = Ue("div", "", "ppp-walk"), v = { about: 1, choose: 2, sign: 3, confirm: 4, done: 4 }[u];
    C.append(Ue("p", u === "done" ? "Added ✓" : `Add a wallet · step ${v} of 4`, "ppp-walk-step"));
    const _ = e.busy() || !!U, O = () => gr(u === "done" ? "Finished" : "Cancel", _e, "tiny");
    if (u === "about") {
      C.append(
        Ue("p", "What joining means", "ppp-walk-title"),
        Ue("p", "⚠ Anyone can see that a joined wallet and this player belong to the same holder. You can hide it from your list later, and its songs still count.", "ppp-warn"),
        Ue("p", "This player can sign compilations of the songs a joined wallet holds."),
        Ue("p", "Either side can take the wallet out at any time. Nothing made before is undone, and its songs stop counting for anything new."),
        Ue("p", "Only add a wallet of yours, or of someone you make music with.", "ppp-mute")
      );
      const ee = Ue("div", "", "ppp-walk-actions");
      return ee.append(gr("I understand, continue", () => {
        u = "choose", e.changed();
      }, "primary"), " ", O()), C.append(ee), C;
    }
    if (u === "choose") {
      C.append(Ue("p", d ? "Which wallet next?" : "Which wallet?", "ppp-walk-title"));
      const ee = Ue("ol", "", "ppp-walk-list");
      ee.append(
        Ue("li", "Open Xverse or Leather from your browser’s toolbar and switch to the wallet you want to add. Use the extension’s own account menu: this page’s Switch button changes something else."),
        Ue("li", "Enter that wallet’s .btc name, or copy its address (starting SP) from the extension.")
      ), C.append(ee), e.hasStacksWallet() || C.append(Ue("p", "This browser has no Xverse or Leather. Open the radio in the browser where you use them.", "ppp-warn")), M || (M = Ue("input"), M.type = "text", M.placeholder = "name.btc or SP… address", M.autocomplete = "off", M.spellcheck = !1, M.setAttribute("aria-label", "The .btc name or address of the wallet to add"), M.oninput = () => {
        g = M.value;
      }, M.onkeydown = (Je) => {
        Je.key === "Enter" && He(ne);
      }), document.activeElement !== M && (M.value = g);
      const we = gr(b ? "Looking up…" : "Next", () => void He(ne), "primary");
      we.disabled = b;
      const Xe = Ue("div", "", "ppp-pick");
      Xe.append(M, " ", we), C.append(Xe), k && C.append(Ue("p", k, "ppp-warn"));
      const ut = Ue("div", "", "ppp-walk-actions");
      return ut.append(O()), C.append(ut), C;
    }
    const Q = `${l ? l + " · " : ""}${f}`;
    if (u === "sign") {
      if (C.append(Ue("p", "Sign in Xverse or Leather", "ppp-walk-title"), Ue("p", "Adding:"), Ue("code", Q, "ppp-addr-full")), y) {
        C.append(Ue("p", `Xverse or Leather signed as ${e.who(y)} (${y}), not the wallet above: it was still on that account. Nothing changed.`, "ppp-warn"));
        const ut = Ue("div", "", "ppp-walk-actions"), Je = gr(`Add ${e.who(y)} instead`, () => {
          if (y === ne || K(ne).includes(y)) {
            S(`${e.who(y)} is ${y === ne ? "this player itself" : "under this player already"}. Switch the extension to the wallet above, then sign again.`);
            return;
          }
          f = y, l = e.nameOf(y) || "", y = "", k = "", e.changed();
        }, "tiny");
        return ut.append(gr("I switched: sign again", () => void N(ne), "primary"), " ", Je, " ", O()), C.append(ut), k && C.append(Ue("p", k, "ppp-warn")), C;
      }
      C.append(Ue("p", "Make sure Xverse or Leather is on this wallet, then tap Sign. The extension asks you to sign “Join this wallet to an Xtrata Music player as the same holder…”. It is a signature, not a payment: nothing is spent.", "ppp-mute"));
      const ee = Ue("div", "", "ppp-walk-actions"), we = gr(U ? "Waiting for Xverse or Leather…" : "Sign", () => void N(ne), "primary");
      we.disabled = _;
      const Xe = gr("Change wallet", () => {
        u = "choose", k = "", e.changed();
      }, "tiny");
      return Xe.disabled = !!U, ee.append(we, " ", Xe, " ", O()), C.append(ee), U && C.append(Ue("p", "Look for the Xverse or Leather window. If nothing opened, click the extension’s icon in the toolbar.", "ppp-mute")), k && C.append(Ue("p", k, "ppp-warn")), C;
    }
    if (u === "confirm") {
      C.append(
        Ue("p", "Now confirm in your player", "ppp-walk-title"),
        Ue("p", "Xverse or Leather signed ✓", "ppp-ok"),
        Ue("p", "Your player’s box is lit up higher on this page. Check the address there and tap “Add it”.")
      );
      const ee = Ue("div", "", "ppp-walk-actions");
      return ee.append(gr("Show me the box", () => e.showBox(), "primary")), C.append(ee), C;
    }
    const oe = L, Se = le.members.find((ee) => ee.wallet === oe), ve = i.get(oe);
    C.append(Ue("p", `${e.who(oe)} is under your player`, "ppp-walk-title")), C.append(Ue("p", ve ? ve.songs ? `${ve.songs.length}${ve.more ? "+" : ""} song${ve.songs.length === 1 ? "" : "s"} now count as this player’s.` : "Its songs could not be read right now: they show below once they can." : "Checking its songs…", ve != null && ve.songs ? "ppp-ok" : "ppp-mute")), Se && C.append(Ue("p", `It can be your main name from ${Ql(Math.max(Se.joinedAt + rw, le.nextPrimaryAt ?? 0))}.`, "ppp-mute"));
    const ue = Ue("div", "", "ppp-walk-actions");
    return le.members.length < Zl && ue.append(gr("Add another wallet", () => ge(!0), "primary"), " "), ue.append(O()), C.append(ue), le.members.length < Zl && C.append(Ue("p", "For another wallet, switch Xverse or Leather to it first.", "ppp-mute")), C;
  }
  async function ae(ne, le) {
    if (!U) {
      U = "primary" + le, y = "", F(`Step 1 of 2: sign in Xverse or Leather as ${e.who(le)}. Switch to that wallet in the extension first.`, !0);
      try {
        const C = { action: "primary", listener: ne, wallet: le, issued: e.now() }, v = await W(C);
        if (!v) {
          F(`Xverse or Leather signed as ${e.who(y)}, not ${e.who(le)}. Switch to ${e.who(le)} in the extension, then tap Make main name again.`);
          return;
        }
        F("Step 2 of 2: tap “Make it the main name” in your player’s box (lit up above).", !0);
        const _ = await e.signListener("primary", le, e.nameOf(le), C.issued);
        await te({ request: _.request, walletSignature: v, listenerSignature: _.signature }), F(`Main name set ✓ Your player now shows as ${e.who(le)}.`, !0);
      } catch (C) {
        const v = (C == null ? void 0 : C.message) || "";
        F(eu(v) ? "Stopped. Nothing changed." : v || "Nothing changed. Try again.");
      } finally {
        U = "", e.changed();
      }
    }
  }
  async function Ee(ne, le, C) {
    if (!U) {
      U = ne + le, F("Tap to confirm in your player’s box (lit up above).", !0);
      try {
        const v = await e.signListener(ne, le, e.nameOf(le));
        await te({ request: v.request, listenerSignature: v.signature }), ne === "leave" && i.delete(le), F(C, !0);
      } catch (v) {
        const _ = (v == null ? void 0 : v.message) || "";
        F(eu(_) ? "Stopped. Nothing changed." : _ || "Nothing changed. Try again.");
      } finally {
        U = "", e.changed();
      }
    }
  }
  async function Ce(ne) {
    var le;
    if (!U) {
      U = "out" + ne, y = "", F(`Sign in Xverse or Leather as ${e.who(ne)}. Switch to that wallet in the extension first.`, !0);
      try {
        const C = { action: "leave", listener: "", wallet: ne, issued: e.now() }, v = await W(C);
        if (!v) {
          F(`Xverse or Leather signed as ${e.who(y)}, not ${e.who(ne)}. Switch to it in the extension, then try again.`);
          return;
        }
        const _ = await e.json("/radio/listener", vf({ request: C, walletSignature: v }));
        E = "", Y && (Y.value = ""), (le = _ == null ? void 0 : _.view) != null && le.listener && _.view.listener === n && await P(n, !0), F(`Taken out ✓ ${e.who(ne)} is no longer under that player.`, !0);
      } catch (C) {
        const v = (C == null ? void 0 : C.message) || "";
        F(eu(v) ? "Stopped. Nothing changed." : v || "Nothing changed. Try again.");
      } finally {
        U = "", e.changed();
      }
    }
  }
  function Ne() {
    const ne = e.player().root;
    if (!t || t.listener !== ne) return "";
    const le = t.members.length, C = t.primary ? e.who(t.primary.wallet) : "";
    return C ? `${C}${le ? ` + ${le} wallet${le === 1 ? "" : "s"}` : ""}` : le ? `${le} wallet${le === 1 ? "" : "s"}` : "";
  }
  function pt(ne) {
    const le = e.player();
    if (!le.root) return null;
    const C = le.root;
    if (le.canSign && (n !== C || !s && r && Date.now() - o > 3e4 || Date.now() - o > 6e4) && P(C), !ne) return [];
    const v = [];
    if (!le.unlocked)
      return v.push(Ue("p", "Unlock your player first.", "ppp-warn")), v;
    if (!le.canSign)
      return v.push(Ue("p", "The listening wallet box needs an update before wallets can be joined. Try again shortly.", "ppp-warn")), v;
    if (s && !t)
      return v.push(Ue("p", "Checking the wallets under this player…", "ppp-mute")), v;
    if (r || !t || t.listener !== C)
      return v.push(Ue("p", r || "Checking…", "ppp-warn"), gr("Try again", () => void P(C, !0))), v;
    const _ = t, O = e.busy() || !!U, Q = e.now();
    if (u)
      return v.push(H(C, _)), v;
    v.push(Ue("p", "Your other Stacks wallets, under this player: their names and songs in one place, as one holder.", "ppp-mute"));
    const oe = Ue("p", "Main name: ");
    _.primary ? oe.append(Ue("strong", e.who(_.primary.wallet)), _.primary.source === "linked" ? " (your linked wallet)" : "") : oe.append(Ue("span", "none yet (the player shows under its own address)", "ppp-mute")), v.push(oe), _.previous && v.push(Ue("p", `Previously ${e.who(_.previous.wallet)}, shown beside it until ${Ql(_.previous.until)}.`, "ppp-mute")), _.nextPrimaryAt && v.push(Ue("p", `The main name can change again from ${Ql(_.nextPrimaryAt)} (once a week).`, "ppp-mute"));
    const Se = Ue("div", "", "ppp-umbrella-list"), ve = (Te) => {
      var Ve;
      return ((Ve = _.primary) == null ? void 0 : Ve.wallet) === Te;
    }, ue = (Te, Ve) => {
      if (ve(Te)) return Ue("span", "main name ✓", "ppp-ok");
      const at = Math.max(Ve !== null ? Ve + rw : 0, _.nextPrimaryAt ?? 0);
      if (at > Q) return Ue("span", `main name from ${Ql(at)}`, "ppp-mute");
      const jt = gr(U === "primary" + Te ? "Signing…" : "Make main name", () => void ae(C, Te));
      return jt.disabled = O, jt;
    }, ee = (Te, Ve, at) => {
      const jt = Ue("div", "", "ppp-umbrella-row"), Fn = Ue("div", "", "ppp-umbrella-who");
      Fn.append(Ue("strong", e.who(Te)), Ue("span", " · " + Ve, "ppp-mute"), Ue("code", Te, "ppp-addr-full"));
      const qe = Ue("div", "", "ppp-umbrella-act");
      return qe.append(...at), jt.append(Fn, qe), jt;
    };
    _.linked && Se.append(ee(_.linked, "linked to this player", [ue(_.linked, null)]));
    for (const Te of _.members) {
      const Ve = gr(Te.hidden ? "Show" : "Hide", () => void Ee(Te.hidden ? "show" : "hide", Te.wallet, Te.hidden ? "Shown ✓ It is listed with your player again." : "Hidden ✓ It is off the public list, and still yours here."));
      Ve.disabled = O || !Te.hidden && ve(Te.wallet), !Te.hidden && ve(Te.wallet) && (Ve.title = "The wallet with the main name is always shown.");
      const at = gr(U === "leave" + Te.wallet ? "Confirm…" : "Take out", () => void Ee("leave", Te.wallet, `Taken out ✓ ${e.who(Te.wallet)} is no longer under this player. Anything made before stays.`));
      at.disabled = O, Se.append(ee(Te.wallet, Te.hidden ? "hidden" : "joined", [ue(Te.wallet, Te.joinedAt), Ve, at]));
    }
    if (v.push(Se), v.push(Ue("p", `${_.members.length} of ${Zl} wallets joined. Album wallets are part of your player already and never count.`, "ppp-mute")), _.members.length < Zl) {
      const Te = gr("＋ Add a wallet", () => ge(), "primary ppp-umbrella-add");
      Te.disabled = O, v.push(Te);
    }
    j && v.push(Ue("p", j, A ? "ppp-ok" : "ppp-warn"));
    const we = Ue("details", "", "ppp-umbrella-fold");
    we.open = re, we.ontoggle = () => {
      re !== we.open && (re = we.open, e.changed());
    };
    const Xe = K(C);
    let ut = 0, Je = 0, ft = 0;
    for (const Te of Xe) {
      const Ve = i.get(Te);
      Ve && (ft++, Ve.songs ? ut += Ve.songs.length : Je++);
    }
    if (we.append(Ue("summary", ft === Xe.length ? `Songs across your wallets (${ut}${Je ? "+" : ""})` : "Songs across your wallets")), re) {
      Xe.some((Ve) => !i.has(Ve)) && !a && z(C);
      for (const Ve of Xe) {
        const at = i.get(Ve), jt = Ve === C ? "this player" : e.who(Ve);
        if (!at) {
          we.append(Ue("p", `${jt}: checking…`, "ppp-mute"));
          continue;
        }
        if (!at.songs) {
          we.append(Ue("p", `${jt}: unavailable right now`, "ppp-warn"));
          continue;
        }
        const Fn = Ue("p", "");
        if (Fn.append(Ue("strong", jt), ` · ${at.songs.length}${at.more ? "+" : ""} song${at.songs.length === 1 ? "" : "s"}`), we.append(Fn), at.songs.length) {
          const qe = Ue("ul", "", "ppp-umbrella-songs");
          for (const I of at.songs.slice(0, 40)) qe.append(Ue("li", `#${I.id} · ${I.title || "Song"}${I.artist ? ` · ${I.artist}` : ""}`));
          at.songs.length > 40 && qe.append(Ue("li", `and ${at.songs.length - 40} more`, "ppp-mute")), we.append(qe);
        }
      }
      ft === Xe.length && we.append(Ue("p", Je ? `${ut} songs so far; ${Je} wallet${Je === 1 ? "" : "s"} could not be read.` : `${ut} songs in all, under one holder.`, "ppp-mute"));
      const Te = gr("Look again", () => {
        i.clear(), z(C);
      });
      Te.disabled = a, we.append(Te);
    }
    v.push(we);
    const tt = Ue("details", "", "ppp-umbrella-fold");
    if (tt.open = q, tt.ontoggle = () => {
      q !== tt.open && (q = tt.open, e.changed());
    }, tt.append(Ue("summary", "A wallet of yours under someone else’s player?")), q) {
      tt.append(Ue("p", "The wallet itself can step out. Switch Xverse or Leather to it, enter its address, and sign.", "ppp-mute")), Y || (Y = Ue("input"), Y.type = "text", Y.placeholder = "SP… address of your wallet", Y.autocomplete = "off", Y.spellcheck = !1, Y.setAttribute("aria-label", "Address of your wallet to take out"), Y.oninput = () => {
        E = Y.value;
      }), document.activeElement !== Y && (Y.value = E);
      const Te = gr(U.startsWith("out") ? "Signing…" : "Take it out", () => {
        const at = E.trim();
        if (!jn(at)) {
          F("Enter a Stacks address starting SP.");
          return;
        }
        Ce(at);
      });
      Te.disabled = O;
      const Ve = Ue("div", "", "ppp-pick");
      Ve.append(Y, " ", Te), tt.append(Ve);
    }
    return v.push(tt), v;
  }
  function Qe() {
    const ne = e.player().root;
    return !ne || !t || t.listener !== ne ? null : K(ne).map((le) => ({ wallet: le, songs: i.has(le) ? i.get(le).songs : void 0 }));
  }
  function be() {
    const ne = e.player().root;
    ne && (i.clear(), (t == null ? void 0 : t.listener) === ne ? z(ne) : P(ne).then(() => {
      (t == null ? void 0 : t.listener) === ne && z(ne);
    }));
  }
  return {
    body: pt,
    summary: Ne,
    songsByWallet: Qe,
    readSongs: be,
    mainWallet: () => {
      var ne;
      return (ne = t == null ? void 0 : t.primary) == null ? void 0 : ne.wallet;
    },
    walking: () => u !== null,
    refresh: () => {
      n = "", i.clear(), e.changed();
    }
  };
}
const St = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, mo = (e, t, n = "tiny") => {
  const r = St("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, VB = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), XB = (e) => /cancel|reject|denied|closed|not now/i.test(e);
function GB(e) {
  let t = null, n = [], r = "", s = "", o = "", i = "", a = !1, u = null, d = !1, f = null;
  const l = {};
  function g(A, E, M, Y, re, q) {
    let F = l[A];
    return F || (F = St("input"), F.type = "text", F.placeholder = E, F.autocomplete = "off", F.maxLength = Y, F.setAttribute("aria-label", M), F.oninput = () => q(F.value), l[A] = F), document.activeElement !== F && (F.value = re()), F;
  }
  function b(A, E = !1) {
    !E && (f == null ? void 0 : f.for) === A && Date.now() - f.at < 6e4 || (f = { for: A, list: (f == null ? void 0 : f.for) === A ? f.list : [], at: Date.now() }, e.json("/radio/release/by?artist=" + encodeURIComponent(A)).then(
      (M) => {
        Array.isArray(M == null ? void 0 : M.releases) && (f = { for: A, at: Date.now(), list: M.releases.filter((Y) => typeof (Y == null ? void 0 : Y.id) == "string" && typeof (Y == null ? void 0 : Y.title) == "string" && Y.compilation) });
      },
      () => {
      }
    ).finally(e.changed));
  }
  const k = () => {
    t = "pick", n = [], r = "", o = "", i = "", u = null, d = !1;
    const A = e.mainWallet();
    s = A ? e.who(A) : "";
    for (const E of Object.keys(l)) l[E].value = "";
    e.readSongs(), e.changed();
  }, y = () => {
    t = null, i = "", e.changed();
  };
  async function L(A, E) {
    if (a) return;
    let M;
    try {
      M = d0({ title: r.trim(), subtitle: s.trim(), tracks: [...n], cover: /^\d{1,9}$/.test(o.trim().replace(/^#/, "")) ? Number(o.trim().replace(/^#/, "")) : null });
    } catch (re) {
      i = re.message, t = "name", e.changed();
      return;
    }
    const Y = new Set(n.map((re) => {
      var q;
      return (q = E.find((F) => {
        var S;
        return (S = F.songs) == null ? void 0 : S.some((P) => P.id === re);
      })) == null ? void 0 : q.wallet;
    }).filter(Boolean)).size;
    a = !0, i = "", e.changed();
    try {
      const re = await e.sign(M, Y), q = await e.json("/radio/release/create", VB({ definition: re.definition, request: re.request, signature: re.signature, compilation: !0 }));
      u = { id: String(q.id), title: String(q.title ?? M.title), existing: !!q.existing }, t = "done", b(A, !0);
    } catch (re) {
      const q = (re == null ? void 0 : re.message) || "";
      i = XB(q) ? "Stopped. Nothing was made. Confirm again when you are ready." : q || "Nothing was made. Try again.";
    } finally {
      a = !1, e.changed();
    }
  }
  function U(A) {
    const E = St("div", "", "ppp-walk"), M = e.songs(), Y = { pick: 1, name: 2, sign: 3, done: 3 }[t];
    E.append(St("p", t === "done" ? "Made ✓" : `Make an album · step ${Y} of 3`, "ppp-walk-step"));
    const re = (...te) => {
      const W = St("div", "", "ppp-walk-actions");
      return W.append(...te), W;
    }, q = () => mo(t === "done" ? "Finished" : "Cancel", y), F = (te) => M == null ? void 0 : M.flatMap((W) => W.songs ?? []).find((W) => W.id === te);
    if (t === "pick") {
      if (E.append(
        St("p", "Pick the songs", "ppp-walk-title"),
        St("p", `Tap songs in the order they should play (up to ${Fc}). Tap one again to take it out.`, "ppp-mute")
      ), !M)
        return E.append(St("p", "Reading your wallets…", "ppp-mute"), re(q())), E;
      for (const W of M) {
        const ge = W.wallet === A ? "this player" : e.who(W.wallet);
        if (W.songs === void 0) {
          E.append(St("p", `${ge}: checking…`, "ppp-mute"));
          continue;
        }
        if (W.songs === null) {
          E.append(St("p", `${ge}: unavailable right now (its songs are not offered)`, "ppp-warn"));
          continue;
        }
        if (!W.songs.length) continue;
        const _e = St("p", "");
        _e.append(St("strong", ge), ` · ${W.songs.length} song${W.songs.length === 1 ? "" : "s"}`), E.append(_e);
        const He = St("div", "", "ppp-compile-songs");
        for (const N of W.songs) {
          const H = n.indexOf(N.id), ae = St("button", "", "ppp-compile-song" + (H >= 0 ? " is-on" : ""));
          ae.type = "button", ae.append(St("i", H >= 0 ? String(H + 1) : "+"), St("b", N.title || "Song"), St("span", `${N.artist ? N.artist + " · " : ""}#${N.id}`)), ae.onclick = () => {
            const Ee = n.indexOf(N.id);
            if (Ee >= 0) n.splice(Ee, 1);
            else if (n.length >= Fc) {
              i = `An album holds up to ${Fc} songs.`, e.changed();
              return;
            } else n.push(N.id);
            i = "", e.changed();
          }, He.append(ae);
        }
        E.append(He);
      }
      M.every((W) => W.songs !== void 0) && !M.some((W) => {
        var ge;
        return (ge = W.songs) == null ? void 0 : ge.length;
      }) && E.append(St("p", "No songs found in your wallets yet.", "ppp-mute")), i && E.append(St("p", i, "ppp-warn"));
      const te = mo(n.length ? `Next · ${n.length} song${n.length === 1 ? "" : "s"}` : "Next", () => {
        t = "name", i = "", e.changed();
      }, "primary");
      return te.disabled = !n.length, E.append(re(te, q(), mo("Look again", () => e.readSongs()))), E;
    }
    if (t === "name") {
      E.append(St("p", "Name it", "ppp-walk-title"));
      const te = (ge, _e, He = "") => {
        const N = St("label", "", "ppp-compile-field");
        return N.append(St("span", ge), _e), He && N.append(St("small", He, "ppp-mute")), N;
      };
      E.append(
        te("Title", g("title", "e.g. From the collection", "Album title", 60, () => r, (ge) => {
          r = ge;
        })),
        te("By", g("by", "Your name", "Shown under the title", 80, () => s, (ge) => {
          s = ge;
        }), "Shown under the title."),
        te("Cover (optional)", g("cover", "#1234", "Cover inscription number", 10, () => o, (ge) => {
          o = ge;
        }), "An image’s number. Left empty, the first song’s artwork fronts it.")
      );
      const W = St("ol", "", "ppp-compile-order");
      for (const ge of n) {
        const _e = F(ge);
        W.append(St("li", `${(_e == null ? void 0 : _e.title) || "Song"} · #${ge}`));
      }
      return E.append(St("p", "In this order:", "ppp-mute"), W), i && E.append(St("p", i, "ppp-warn")), E.append(re(
        mo("Next", () => {
          if (!r.trim()) {
            i = "Give it a title.", e.changed();
            return;
          }
          if (o.trim() && !/^#?\d{1,9}$/.test(o.trim())) {
            i = "A cover is an inscription number, like #1234. Or leave it empty.", e.changed();
            return;
          }
          t = "sign", i = "", e.changed();
        }, "primary"),
        mo("Back", () => {
          t = "pick", i = "", e.changed();
        }),
        q()
      )), E;
    }
    if (t === "sign") {
      E.append(St("p", "Confirm in your player", "ppp-walk-title"));
      const te = St("p", "");
      te.append(St("strong", `“${r.trim()}”`), `${s.trim() ? " · " + s.trim() : ""} · ${n.length} song${n.length === 1 ? "" : "s"}`), E.append(
        te,
        St("p", "Tap “Make the album”, then confirm in your player’s box (it lights up). No Xverse or Leather needed: the wallets you joined already agreed to this.", "ppp-mute"),
        St("p", "Listeners can add it to their player. Each play pays whichever of your wallets holds that song. It is free to add for now.", "ppp-mute")
      ), i && E.append(St("p", i, "ppp-warn"));
      const W = mo(a ? "Confirm in the box…" : "Make the album", () => void L(A, M ?? []), "primary");
      W.disabled = a || e.busy();
      const ge = mo("Show me the box", () => e.showBox());
      return E.append(re(W, ...a ? [ge] : [mo("Back", () => {
        t = "name", i = "", e.changed();
      })], q())), E;
    }
    const S = u;
    E.append(
      St("p", `${S.existing ? "It was made already" : "Made"}: “${S.title}”`, "ppp-walk-title"),
      St("p", "Share its link. Anyone who opens it can add it to their player.", "ppp-mute")
    );
    const P = e.link(S.id), K = St("a", P, "ppp-addr-full");
    K.href = P, K.target = "_blank", K.rel = "noopener", E.append(K);
    const z = mo(d ? "Copied ✓" : "Copy link", () => {
      e.copy(P).then((te) => {
        d = te, e.changed();
      });
    }, "primary");
    return E.append(re(z, mo("Make another", k), q())), E;
  }
  function j(A) {
    const E = e.player();
    if (!E.root) return null;
    if (!A) return [];
    const M = E.root;
    if (!E.unlocked) return [St("p", "Unlock your player first.", "ppp-warn")];
    if (!E.canSign) return [St("p", "The listening wallet box needs an update before it can make albums. Try again shortly.", "ppp-warn")];
    if (t) return [U(M)];
    b(M);
    const Y = [
      St("p", "Put songs from all your wallets together as one album: the player, your linked wallet and every wallet under it. Your player signs it alone, so it works on your phone too.", "ppp-mute")
    ], re = mo("♫ Make an album", k, "primary ppp-umbrella-add");
    if (re.disabled = e.busy(), Y.push(re), (f == null ? void 0 : f.for) === M && f.list.length) {
      Y.push(St("p", "Albums made from your wallets", "ppp-cyan"));
      for (const q of f.list) {
        const F = St("p", ""), S = St("a", q.title);
        S.href = e.link(q.id), S.target = "_blank", S.rel = "noopener", F.append(S, St("span", ` · ${q.tracks.length} song${q.tracks.length === 1 ? "" : "s"}`, "ppp-mute")), Y.push(F);
      }
    }
    return Y;
  }
  return { body: j, walking: () => t !== null };
}
const Be = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, tr = (e, t, n, r) => {
  const s = Be("button", e, t);
  return s.type = "button", s.onclick = (o) => {
    o.stopPropagation(), n(o);
  }, r && s.setAttribute("aria-label", r), s;
}, qB = (e) => [...e].reduce((t, n) => t * 31 + n.charCodeAt(0) >>> 0, 7) % 360, tu = (e) => String(e).padStart(2, "0"), sw = (e) => e <= 1 ? 1 : e <= 4 ? 2 : e <= 9 ? 3 : Math.ceil(Math.sqrt(e)), KB = (e) => e <= 8 ? 1 : 2;
function YB(e) {
  let t = [...e].reduce((r, s) => r * 33 + s.charCodeAt(0) >>> 0, 5381);
  const n = [];
  for (let r = 0; r < 34; r++)
    t = t * 1103515245 + 12345 >>> 0, n.push(1 + (t >>> 16) % 4);
  return n;
}
const iw = () => {
  try {
    return window.matchMedia("(min-width: 700px)").matches;
  } catch {
    return !1;
  }
}, WB = () => {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}, Af = (e, t, n) => Math.min(n, Math.max(t, e)), JB = (e, t) => {
  const n = t ? 180 : 0;
  return n + Math.round((e - n) / 360) * 360;
}, nu = (e) => Math.cos(e * Math.PI / 180) > 0;
function R2(e) {
  const t = e.layout === "shop", n = Be("section", t ? "rk rk--shop" : "rk");
  n.setAttribute("aria-label", t ? "Shop" : "Your albums");
  let r = "", s = null, o = "front", i = "book", a = !1, u = "", d = !1;
  const f = () => ({ yaw: 0, pitch: 0, lid: 0, rec: 0.3, shift: 0, zoom: 1, panX: 0, panY: 0 });
  let l = f(), g = f(), b = 0, k = 0, y = null;
  function L() {
    if (!y) return;
    const v = l, { body: _, zoom: O, faces: Q } = y;
    if (O.style.transform = `translate(${v.panX.toFixed(1)}px, ${v.panY.toFixed(1)}px) scale(${v.zoom.toFixed(3)})`, y.cd) {
      _.style.transformOrigin = `${(50 - 50 * v.lid).toFixed(2)}% 50%`, _.style.transform = `translateX(${(v.shift * 100).toFixed(2)}%) rotateX(${v.pitch.toFixed(2)}deg) rotateY(${v.yaw.toFixed(2)}deg)`;
      const oe = -178 * v.lid;
      Q.lid && (Q.lid.style.transform = `translateZ(6px) rotateY(${oe.toFixed(2)}deg)`);
      const Se = nu(v.yaw), ve = nu(v.yaw + oe);
      U(Q.tray, Se), U(Q.rear, !Se), U(Q.out, ve && (v.lid > 0.02 || Se)), U(Q.in, !ve && v.lid > 0.02);
    } else {
      _.style.transform = `rotateX(${v.pitch.toFixed(2)}deg) rotateY(${v.yaw.toFixed(2)}deg)`;
      const oe = nu(v.yaw);
      U(Q.front, oe), U(Q.back, !oe), Q.rec && (Q.rec.style.transform = `translateX(${(v.rec * 100).toFixed(2)}%) translateZ(0)`), Q.wrap && (Q.wrap.style.transform = `translateX(${(-40 * Math.max(0, v.rec - 0.3)).toFixed(2)}%)`);
    }
  }
  const U = (v, _) => {
    if (!v) return;
    const O = _ ? "" : "hidden";
    v.style.visibility !== O && (v.style.visibility = O);
  };
  function j(v) {
    b = 0;
    const _ = k ? Math.min(0.05, (v - k) / 1e3) : 1 / 60;
    k = v;
    const O = WB() ? 1 : 1 - Math.exp(-_ * 9);
    let Q = !1;
    for (const oe of Object.keys(l)) {
      const Se = g[oe] - l[oe];
      Math.abs(Se) < (oe === "zoom" || oe === "lid" || oe === "rec" || oe === "shift" ? 1e-3 : 0.05) ? l[oe] = g[oe] : (l[oe] += Se * O, Q = !0);
    }
    L(), Q ? b = requestAnimationFrame(j) : k = 0;
  }
  const A = () => {
    b || (k = 0, b = requestAnimationFrame(j));
  }, E = () => {
    l = { ...g }, L();
  };
  function M(v) {
    const _ = /* @__PURE__ */ new Map();
    let O = null, Q = !1, oe = 0;
    const Se = () => {
      const [ee, we] = [..._.values()];
      return ee && we ? Math.hypot(ee.x - we.x, ee.y - we.y) : 0;
    }, ve = () => {
      const [ee] = [..._.values()];
      O = { x: ee.x, y: ee.y, yaw: g.yaw, pitch: g.pitch, panX: g.panX, panY: g.panY, dist: Se(), zoom: g.zoom };
    };
    v.addEventListener("pointerdown", (ee) => {
      _.set(ee.pointerId, { x: ee.clientX, y: ee.clientY }), _.size === 1 && (Q = !1), ve();
    }), v.addEventListener("pointermove", (ee) => {
      if (!_.has(ee.pointerId) || !O) return;
      if (_.set(ee.pointerId, { x: ee.clientX, y: ee.clientY }), _.size >= 2) {
        const ut = Se();
        O.dist > 0 && (g.zoom = Af(O.zoom * (ut / O.dist), 1, 3), g.zoom === 1 && (g.panX = 0, g.panY = 0), Q = !0, E());
        return;
      }
      const we = ee.clientX - O.x, Xe = ee.clientY - O.y;
      if (!(!Q && Math.hypot(we, Xe) < 6)) {
        if (!Q) {
          Q = !0;
          try {
            v.setPointerCapture(ee.pointerId);
          } catch {
          }
        }
        g.zoom > 1.02 ? (g.panX = O.panX + we, g.panY = O.panY + Xe) : (g.yaw = O.yaw + we * 0.6, ee.pointerType === "mouse" && (g.pitch = Af(O.pitch - Xe * 0.3, -35, 35))), E();
      }
    });
    const ue = (ee) => {
      if (_.delete(ee.pointerId), _.size) {
        ve();
        return;
      }
      if (O = null, Q) {
        re();
        return;
      }
      if (ee.pointerType !== "mouse") {
        const we = Date.now();
        we - oe < 320 ? (Y(g.zoom > 1.02 ? 1 : 2.2), oe = 0, Q = !0) : oe = we;
      }
    };
    v.addEventListener("pointerup", ue), v.addEventListener("pointercancel", ue), v.addEventListener("click", (ee) => {
      Q && (ee.stopPropagation(), ee.preventDefault(), Q = !1);
    }, !0), v.addEventListener("dblclick", (ee) => {
      ee.preventDefault(), Y(g.zoom > 1.02 ? 1 : 2.2);
    }), v.addEventListener("wheel", (ee) => {
      ee.ctrlKey && (ee.preventDefault(), g.zoom = Af(g.zoom * Math.exp(-ee.deltaY / 200), 1, 3), g.zoom === 1 && (g.panX = 0, g.panY = 0), E());
    }, { passive: !1 });
  }
  function Y(v) {
    g.zoom = v, v === 1 && (g.panX = 0, g.panY = 0), A();
  }
  function re() {
    const v = S();
    if (!v) return;
    const _ = !nu(g.yaw);
    _ && o !== "back" ? (o = "back", Ce(v)) : !_ && o === "back" && (o = "front", Ce(v));
  }
  const q = (v, _, O) => (_ ? v.style.backgroundImage = `url("${_.replace(/"/g, "%22")}")` : v.style.backgroundColor = `hsl(${qB(O)} 45% 32%)`, v), F = (v, _) => q(Be("span", _), e.art(v), v.id), S = () => s ? e.albums().find((v) => v.key === s) : void 0;
  function P(v) {
    const _ = tr(`rk-sp${v.playing ? " is-on" : ""}${s === v.key ? " is-out" : ""}`, "", () => te(v.key), `${v.title}${v.by ? ", " + v.by : ""}${v.playing ? ", playing now" : ""}`), O = Be("span", "rk-sp-band");
    return O.append(Be("span", "rk-sp-t", v.title), ...v.by ? [Be("span", "rk-sp-b", v.by)] : []), _.append(F(v, "rk-sp-art"), O), _.setAttribute("aria-expanded", String(s === v.key)), _;
  }
  function K(v) {
    const _ = tr(`rk-lp${v.playing ? " is-on" : ""}${s === v.key ? " is-out" : ""}`, "", () => te(v.key), `${v.title}${v.by ? ", " + v.by : ""}, vinyl${v.playing ? ", playing now" : ""}`);
    return _.append(F(v, "rk-lp-art")), _.setAttribute("aria-expanded", String(s === v.key)), _;
  }
  function z(v) {
    const _ = tr(
      `rk-fc rk-fc--${v.format}${v.playing ? " is-on" : ""}${s === v.key ? " is-out" : ""}`,
      "",
      () => te(v.key),
      [v.title, v.by, v.format === "vinyl" ? "vinyl" : "CD", v.tag, v.badge].filter(Boolean).join(", ")
    ), O = F(v, "rk-fc-art");
    return v.badge && O.append(Be("span", "rk-fc-badge", v.badge)), _.append(O, Be("b", "rk-fc-t", v.title), ...v.by ? [Be("span", "rk-fc-b", v.by)] : [], ...v.tag ? [Be("span", "rk-fc-tag", v.tag)] : [], ...v.mark ? [Be("span", "rk-fc-mark", v.mark)] : []), _.setAttribute("aria-haspopup", "dialog"), _;
  }
  function te(v) {
    if (v === null || s === v) {
      s = null, be(!0);
      return;
    }
    s = v, o = "front", a = !1, d = !0, l = f(), g = f(), be(!0), requestAnimationFrame(t ? () => {
      var _;
      return (_ = n.querySelector(".rk-out .rk-close")) == null ? void 0 : _.focus({ preventScroll: !0 });
    } : () => {
      var _;
      return (_ = n.querySelector(".rk-out")) == null ? void 0 : _.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }
  function W(v, _) {
    const O = Be("div", `rk-rear ${_}`);
    O.append(Be("b", "rk-rear-t", v.title), Be("span", "rk-rear-b", [v.by, `${v.songs.length} ${v.songs.length === 1 ? "song" : "songs"}`, v.copy].filter(Boolean).join(" · ")));
    const Q = Be("ol", "rk-songs"), oe = KB(v.songs.length);
    Q.style.setProperty("--cols", String(oe)), Q.style.setProperty("--rows", String(Math.ceil(v.songs.length / oe))), v.songs.forEach((ue, ee) => {
      const we = Be("li"), Xe = tr("rk-song", "", () => e.play(v, ue.id), `Play ${ue.title}`);
      Xe.dataset.song = String(ue.id), Xe.append(Be("span", "rk-n", tu(ee + 1)), Be("span", "rk-st", ue.title)), we.append(Xe), Q.append(we);
    });
    const Se = Be("div", "rk-rear-f"), ve = Be("span", "rk-bars");
    ve.setAttribute("aria-hidden", "true");
    for (const ue of YB(v.id)) {
      const ee = Be("i");
      ee.style.width = `${ue}px`, ve.append(ee);
    }
    return Se.append(Be("span", "rk-mark", v.format === "vinyl" ? "XTRATA MUSIC · PERMANENT RECORDS" : "XTRATA MUSIC · PERMANENT RECORDS & CDS"), ve), O.append(Q, Se), O;
  }
  function ge(v) {
    const _ = tr("rk-cdisc", "", () => e.play(v), `Play ${v.title}`), O = q(Be("span", "rk-cdisc-face"), e.art(v), v.id);
    return O.append(Be("b", "rk-cdisc-t", v.title), Be("span", "rk-cdisc-b", v.by), Be("span", "rk-cdisc-m", "XTRATA MUSIC · COMPACT DISC"), Be("span", "rk-hub")), _.append(O), _;
  }
  function _e(v) {
    const _ = Be("div", "rk-book"), O = Be("div", "rk-book-h");
    O.append(Be("b", "", v.title), Be("span", "", v.by));
    const Q = Be("div", "rk-tiles");
    return Q.style.setProperty("--cols", String(sw(v.songs.length))), Q.style.setProperty("--rows", String(Math.ceil(v.songs.length / sw(v.songs.length)))), v.songs.forEach((oe, Se) => {
      const ve = tr("rk-tile", "", () => e.play(v, oe.id), `Play ${oe.title}`);
      ve.dataset.song = String(oe.id);
      const ue = Be("span", "rk-tile-art"), ee = e.songArt(oe.id);
      ee ? q(ue, ee, v.id) : (q(ue, e.art(v), v.id), ue.append(Be("span", "rk-tile-no", tu(Se + 1)))), ue.append(Be("span", "rk-tile-now", "▶ PLAYING")), ve.append(ue, Be("span", "rk-tile-t", `${tu(Se + 1)} · ${oe.title}`)), Q.append(ve);
    }), _.append(O, Q), _;
  }
  function He(v) {
    const _ = Be("div", "rk-stage rk-cdstage"), O = Be("div", "rk-zoom"), Q = Be("div", "rk-case"), oe = Be("div", "rk-face rk-tray");
    oe.append(ge(v));
    const Se = W(v, "rk-face rk-cd-rear"), ve = Be("div", "rk-lid"), ue = Be("div", "rk-face rk-lid-out");
    ue.append(F(v, "rk-front-art"), Be("span", "rk-hinge")), v.copy && ue.append(Be("span", "rk-sticker", `${v.copy} · CD`)), ue.addEventListener("click", () => Ee(v, "open"));
    const ee = Be("div", "rk-face rk-lid-in");
    return ee.append(_e(v)), ve.append(ue, ee), Q.append(oe, Se, ve), O.append(Q), _.append(O), M(_), y = { stage: _, zoom: O, body: Q, faces: { tray: oe, rear: Se, lid: ve, out: ue, in: ee }, cd: !0 }, _;
  }
  function N(v) {
    const _ = Be("div", "rk-stage rk-lpstage"), O = Be("div", "rk-zoom"), Q = Be("div", "rk-lpwrap"), oe = Be("div", "rk-jacket"), Se = tr("rk-rec", "", () => e.play(v), `Play ${v.title}`), ve = Be("span", "rk-rec-spin");
    ve.append(q(Be("span", "rk-rec-label"), e.art(v), v.id), Be("span", "rk-rec-hole")), Se.append(ve);
    const ue = Be("div", "rk-face rk-jk-front");
    ue.append(F(v, "rk-front-art")), v.copy && ue.append(Be("span", "rk-sticker", `${v.copy} · Vinyl`)), ue.addEventListener("click", () => Ee(v, o === "out" ? "front" : "out"));
    const ee = W(v, "rk-face rk-jk-back");
    return oe.append(Se, ue, ee), Q.append(oe), O.append(Q), _.append(O), M(_), y = { stage: _, zoom: O, body: oe, faces: { front: ue, back: ee, rec: Se, wrap: Q }, cd: !1 }, _;
  }
  function H(v) {
    const _ = Be("div", "rk-acts"), O = v.format === "cd", Q = [tr("rk-play", v.playing ? "▶ Playing · go to it" : "▶ Play album", () => e.play(v))];
    v.playing && Q.push(tr("rk-btn", "Back to the radio", () => e.stop(v)));
    const oe = tr("rk-btn", o === "back" ? "Front" : "Turn over", () => Ee(v, o === "back" ? "front" : "back"));
    if (O ? Q.push(tr("rk-btn", o === "open" ? "Close case" : "Open case", () => Ee(v, o === "open" ? "front" : "open")), oe) : Q.push(tr("rk-btn", o === "out" ? "Record back in" : "Take record out", () => Ee(v, o === "out" ? "front" : "out")), oe), !t) {
      const ee = tr("rk-btn", "Put away", () => {
        s = null, e.archive(v, !0), be(!0);
      });
      ee.disabled = e.busy(), Q.push(ee);
    }
    _.append(...Q);
    const Se = [];
    if (O && o === "open") {
      const ee = Be("div", "rk-parts");
      ee.setAttribute("role", "group"), ee.setAttribute("aria-label", "What to look at");
      const we = [["book", "Booklet"], ["disc", "Disc"], ...iw() ? [["both", "Both"]] : []];
      for (const [Xe, ut] of we) {
        const Je = tr("rk-part", ut, () => {
          i = Xe, ae(), Ce(v);
        });
        Je.setAttribute("aria-pressed", String(i === Xe)), ee.append(Je);
      }
      Se.push(ee);
    }
    Se.push(_, Be("p", "rk-tip", "Drag to turn it · pinch or double-tap to zoom"));
    const ve = O ? o === "open" : o === "out", ue = v.songs.filter((ee) => {
      var we;
      return (we = v.songNotes) == null ? void 0 : we[ee.id];
    });
    if (ve && (v.liner || ue.length)) {
      const ee = Be("div", "rk-words");
      if (ee.append(Be("h4", "rk-words-h", O ? "In the booklet" : "On the inner sleeve")), v.liner) for (const we of v.liner.split(/\n{2,}/)) ee.append(Be("p", "rk-liner", we));
      if (ue.length) {
        const we = Be("ol", "rk-snotes");
        for (const Xe of ue) {
          const ut = Be("li");
          ut.dataset.song = String(Xe.id), ut.append(Be("b", "", `${tu(v.songs.indexOf(Xe) + 1)} · ${Xe.title}`), Be("p", "", v.songNotes[Xe.id])), we.append(ut);
        }
        ee.append(we);
      }
      Se.push(ee);
    }
    return Se;
  }
  function ae() {
    const v = S();
    g.pitch = 0, g.zoom = 1, g.panX = 0, g.panY = 0, g.yaw = JB(g.yaw, o === "back"), g.lid = o === "open" ? 1 : 0, g.rec = o === "out" ? 0.78 : 0.3, g.shift = o === "open" && (v == null ? void 0 : v.format) === "cd" ? i === "book" ? 1 : i === "both" ? 0.5 : 0 : 0, A();
  }
  function Ee(v, _) {
    _ === "open" && o !== "open" && (i = iw() ? "both" : "book"), o = _, ae(), Ce(v);
  }
  function Ce(v, _) {
    const O = n.querySelector(".rk-out");
    if (!O) return;
    O.dataset.view = o, O.dataset.part = i, O.querySelectorAll(".rk-parts, .rk-acts, .rk-tip, .rk-words").forEach((oe) => oe.remove());
    const Q = O.querySelector(".rk-detail") ?? O.querySelector(".rk-close");
    for (const oe of H(v)) O.insertBefore(oe, Q);
    pt();
  }
  function Ne(v) {
    var Q;
    const _ = Be("div", `rk-out rk-${v.format}${d ? " is-enter" : ""}${t ? " rk-sheet" : ""}`);
    d = !1, _.dataset.view = o, _.dataset.part = i, t && (_.setAttribute("role", "dialog"), _.setAttribute("aria-modal", "true"), _.setAttribute("aria-label", v.title));
    const O = (Q = e.detail) == null ? void 0 : Q.call(e, v);
    return O && O.classList.add("rk-detail"), _.append(
      v.format === "cd" ? He(v) : N(v),
      ...H(v),
      ...O ? [O] : [],
      tr("rk-close", "✕", () => {
        s = null, be(!0);
      }, t ? "Back to the shelves" : "Put it back on the rack")
    ), t && _.addEventListener("keydown", (oe) => {
      oe.key === "Escape" && (s = null, be(!0));
    }), _;
  }
  function pt() {
    const v = e.now(), _ = S(), O = !!(_ != null && _.playing) && v.playing;
    n.querySelectorAll("[data-song]").forEach((Q) => Q.classList.toggle("is-now", !!(_ != null && _.playing) && Number(Q.dataset.song) === v.id)), n.querySelectorAll(".rk-cdisc, .rk-rec").forEach((Q) => Q.classList.toggle("is-spin", O));
  }
  function Qe(v) {
    const _ = Be("div", "rk-arc");
    if (!v.length)
      return _.append(Be("p", "rk-mute", "Nothing put away.")), _;
    for (const O of v) {
      const Q = Be("div", "rk-arc-row"), oe = Be("span", "rk-arc-t");
      oe.append(Be("b", "", O.title), Be("small", "", [O.by, O.format === "vinyl" ? "Vinyl" : "", O.copy].filter(Boolean).join(" · "))), Q.append(F(O, "rk-arc-art"), oe, tr("rk-btn", "Back on the rack", () => e.archive(O, !1))), O.removable && Q.append(tr("rk-btn rk-rm", "Remove", () => e.remove(O), `Remove ${O.title} from your player`));
      for (const Se of Q.querySelectorAll("button")) Se.disabled = e.busy();
      _.append(Q);
    }
    return _.append(Be("p", "rk-mute", "Put away is not gone: an album stays yours, out of sight, until you bring it back. Remove takes an album you added off your player; its link adds it again.")), _;
  }
  function be(v = !1) {
    var Te, Ve, at, jt, Fn;
    const _ = e.albums(), O = s ? _.find((qe) => qe.key === s) : void 0, Q = JSON.stringify([_.map((qe) => [qe.key, qe.archived, qe.playing, qe.copy, qe.format, qe.tag, qe.badge, qe.mark, !!qe.liner, qe.songNotes ? Object.keys(qe.songNotes).length : 0, !!e.art(qe)]), s, O == null ? void 0 : O.songs.map((qe) => !!e.songArt(qe.id)), a, e.note(), e.busy(), _.length ? "" : ((Te = e.empty) == null ? void 0 : Te.call(e)) ?? ""]), oe = ((Ve = e.stamp) == null ? void 0 : Ve.call(e)) ?? "";
    if (!v && Q === u) {
      if (oe !== r && O) {
        r = oe;
        const qe = n.querySelector(".rk-out .rk-detail"), I = (at = e.detail) == null ? void 0 : at.call(e, O);
        I && I.classList.add("rk-detail"), qe && I ? qe.replaceWith(I) : qe ? qe.remove() : I && ((jt = n.querySelector(".rk-out .rk-close")) == null || jt.before(I));
      }
      pt();
      return;
    }
    u = Q, r = oe;
    const Se = _.filter((qe) => !qe.archived), ve = _.filter((qe) => qe.archived);
    s && !Se.some((qe) => qe.key === s) && (s = null), b && (cancelAnimationFrame(b), b = 0), y = null;
    const ue = [], ee = Be("div", "rk-head"), we = e.heading === void 0 ? "Your albums" : e.heading;
    if (we && ee.append(Be("h3", "rk-h", we)), !t && (ve.length || a)) {
      const qe = tr("rk-arc-btn", `Archived (${ve.length})`, () => {
        a = !a, s = null, be(!0);
      });
      qe.setAttribute("aria-expanded", String(a)), ee.append(qe);
    }
    ee.childElementCount && ue.push(ee);
    const Xe = e.note();
    Xe && ue.push(Be("p", "rk-warn", Xe)), a && ue.push(Qe(ve));
    const ut = Se.filter((qe) => qe.format === "cd"), Je = Se.filter((qe) => qe.format === "vinyl");
    Se.length || ue.push(Be("p", "rk-mute", ((Fn = e.empty) == null ? void 0 : Fn.call(e)) ?? (ve.length ? "Your rack is empty. The albums you put away are under Archived." : "No albums yet.")));
    const ft = (qe, I, D, se) => {
      if (!I.length) return;
      const ce = Be("div", `rk-shelf ${se}`);
      ce.setAttribute("role", "list"), ce.setAttribute("aria-label", qe);
      for (const Ge of I) {
        const ze = D(Ge);
        ze.setAttribute("role", "listitem"), ce.append(ze);
      }
      ue.push(Be("p", "rk-lab", `${qe} · ${I.length.toLocaleString()}`), ce);
      const ke = I.find((Ge) => Ge.key === s);
      ke && ue.push(Ne(ke));
    };
    t ? (ft("CDs", ut, z, "rk-faces"), ft("Vinyl", Je, z, "rk-faces rk-faces--lp")) : (ft("CDs", ut, P, "rk-cds"), ft("Vinyl", Je, K, "rk-crate")), t && document.documentElement.classList.toggle("rk-sheet-open", !!s);
    const tt = [...n.querySelectorAll(".rk-shelf")].map((qe) => qe.scrollLeft);
    n.replaceChildren(...ue), [...n.querySelectorAll(".rk-shelf")].forEach((qe, I) => {
      tt[I] && (qe.scrollLeft = tt[I]);
    }), y && (L(), JSON.stringify(l) !== JSON.stringify(g) && A()), pt();
  }
  function ne() {
    return !t && !e.albums().length ? null : (be(), n);
  }
  return { render: ne, takeOut: (v) => te(v), current: () => s };
}
const aw = [["new", "Newest"], ["price", "Price"], ["left", "Fewest left"]], cw = "xtrata.radio.shop.format.v1", lw = "xtrata.radio.shop.human.v1", ZB = 6e4, QB = { single: "Single", ep: "EP", album: "Album" }, zt = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, uw = (e) => Number.isSafeInteger(e) && e >= 0;
function e_(e) {
  const t = e == null ? void 0 : e.edition, n = t == null ? void 0 : t.content, r = t == null ? void 0 : t.terms;
  return !e || typeof e.id != "string" || typeof e.title != "string" || !Array.isArray(e.tracks) || !e.tracks.length || typeof e.artist != "string" || !n || n.format !== "cd" && n.format !== "vinyl" || !uw(n.size) || n.size < 1 || !r || typeof r.price != "string" || !/^\d{1,12}$/.test(r.price) || !["on-sale", "paused", "ended"].includes(r.status) || ![t.sold, t.reserved, t.remaining].every(uw) || typeof t.name != "string" ? null : { ...e, createdAt: Number(e.createdAt) || 0, edition: { ...t, soldOut: !!t.soldOut || t.sold >= n.size } };
}
const t_ = (e) => e.edition.terms.inShop !== !1 && !(e.edition.terms.status === "ended" && !e.edition.soldOut && e.edition.terms.endedReason !== "sold-out"), n_ = (e) => e.edition.terms.status === "on-sale" && !e.edition.soldOut, dw = (e) => BigInt(e.edition.terms.price) === 0n ? "Free" : `${wo(e.edition.terms.price)} STX`, fw = (e) => {
  const t = e.edition.terms.plays;
  return t && /^\d{1,12}$/.test(t) ? BigInt(t) : 0n;
};
function r_(e, t) {
  const n = [...e];
  return t === "price" ? n.sort((r, s) => Number(BigInt(r.edition.terms.price) - BigInt(s.edition.terms.price)) || s.createdAt - r.createdAt) : t === "left" ? n.sort((r, s) => Number(r.edition.soldOut) - Number(s.edition.soldOut) || r.edition.remaining - s.edition.remaining || s.createdAt - r.createdAt) : n.sort((r, s) => s.createdAt - r.createdAt), n;
}
function o_(e) {
  let t = { items: null, at: -1 / 0, error: "" }, n = !1, r = e.store.get(cw) === "vinyl" ? "vinyl" : "cd", s = "", o = "new", i = e.store.get(lw) === "1", a = (() => {
    try {
      const N = new URLSearchParams(location.search), H = N.get("release");
      return H && N.get("buy") === "1" ? H : null;
    } catch {
      return null;
    }
  })();
  const u = /* @__PURE__ */ new Map();
  let d = null;
  async function f() {
    if (!n) {
      n = !0;
      try {
        const N = await e.json("/radio/release/shop");
        if (!Array.isArray(N == null ? void 0 : N.editions)) throw new Error("unreadable");
        t = { items: N.editions.map(e_).filter((H) => !!H && t_(H)), at: Date.now(), error: "" };
      } catch {
        t = { items: t.items, at: Date.now(), error: "The shop can’t be shown right now. Try again shortly." };
      } finally {
        n = !1, e.changed();
      }
    }
  }
  const l = (N) => {
    var H;
    return [N.title, N.subtitle, e.who(N.artist), ((H = N.edition.content.notes) == null ? void 0 : H.genre) ?? "", N.edition.name].join(" ").toLowerCase();
  }, g = () => {
    const N = t.items ?? [], H = s.trim().toLowerCase();
    return r_(N.filter((ae) => ae.edition.content.format === r && (!i || !!ae.edition.human) && (!H || H.split(/\s+/).every((Ee) => l(ae).includes(Ee)))), o);
  }, b = (N) => {
    if (e.owned(N.id) !== void 0) return "In your rack";
    if (N.edition.soldOut) return "Sold out";
    if (N.edition.terms.status === "paused") return "Not on sale";
    if (N.edition.remaining <= 5) return N.edition.remaining === 0 ? "Being bought" : `${N.edition.remaining} left`;
  }, k = (N) => {
    var Ee, Ce;
    const H = e.owned(N.id), ae = N.edition.content.size;
    return {
      key: "e:" + N.id,
      id: N.id,
      title: N.title,
      by: N.subtitle || e.who(N.artist),
      format: N.edition.content.format,
      songs: Ur(N).map((Ne) => ({ id: Ne.id, title: Ne.title || `#${Ne.id}` })),
      ...typeof H == "number" ? { copy: `No. ${H} of ${ae.toLocaleString()}` } : {},
      removable: !1,
      archived: !1,
      playing: e.playing(N),
      tag: dw(N) + (fw(N) > 0n ? " · plays incl." : ""),
      ...b(N) ? { badge: b(N) } : {},
      ...N.edition.human ? { mark: "Human made" } : {},
      ...(Ee = N.edition.content.notes) != null && Ee.liner ? { liner: N.edition.content.notes.liner } : {},
      ...(Ce = N.edition.content.songNotes) != null && Ce.length ? { songNotes: Object.fromEntries(N.edition.content.songNotes.map((Ne) => [Ne.id, Ne.note])) } : {}
    };
  }, y = () => (u.clear(), g().map((N) => (u.set("e:" + N.id, N), k(N))));
  function L(N) {
    var ne, le;
    const H = u.get(N.key);
    if (!H) return null;
    const ae = H.edition, Ee = ae.content.size, Ce = zt("div", "", "shp-deal");
    if (Ce.append(zt("p", [ae.name, ae.content.format === "vinyl" ? "Vinyl" : "CD", QB[ae.content.kind ?? ""] ?? ""].filter(Boolean).join(" · "), "shp-ed")), Ce.append(zt("h3", H.title, "shp-t")), Ce.append(zt("p", `Released by ${H.subtitle ? `${H.subtitle} · ` : ""}${e.who(H.artist)}`, "shp-by")), ae.human) {
      const C = zt("details", "", "shp-human"), v = ae.human.how === "declared" && ae.human.at ? ` · declared later, ${new Date(ae.human.at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}` : "";
      C.append(zt("summary", `✋ Human made${v}`), zt("p", `Declared and signed by the artist. ${ae.human.definition ?? ""} Xtrata does not check it: it is the artist’s own word, signed for good.`.trim())), Ce.append(C);
    }
    const Ne = zt("p", "", "shp-price");
    Ne.append(zt("b", dw(H))), fw(H) > 0n && Ne.append(zt("span", ` + about ${(ae.terms.playsApprox ?? 0).toLocaleString()} plays of it included`)), Ce.append(Ne);
    const pt = ae.soldOut ? `Sold out · all ${Ee.toLocaleString()} copies have gone` : `${ae.sold.toLocaleString()} of ${Ee.toLocaleString()} sold · ${ae.remaining.toLocaleString()} left${ae.reserved ? ` (${ae.reserved.toLocaleString()} being paid for)` : ""}`;
    Ce.append(zt("p", pt, ae.soldOut ? "shp-count is-out" : "shp-count"));
    const Qe = e.owned(H.id);
    if (ae.terms.status === "paused" && Qe === void 0) Ce.append(zt("p", "Not on sale right now. The artist can put it back on sale.", "shp-warn"));
    else if (Qe !== void 0 || n_(H)) {
      const C = zt("div", "", "shp-buy");
      C.append(...e.buyBox(H)), Ce.append(C);
    }
    const be = ae.content.notes ?? {};
    if ((ne = ae.shopNote) != null && ne.text) {
      const C = zt("div", "", "shp-words shp-note");
      C.append(zt("h4", "From the artist"), ...ae.shopNote.text.split(/\n{2,}/).map((v) => zt("p", v))), Ce.append(C);
    }
    if (be.genre && Ce.append(zt("p", be.genre, "shp-genre")), be.description) {
      const C = zt("div", "", "shp-words");
      C.append(zt("h4", "About it"), ...be.description.split(/\n{2,}/).map((v) => zt("p", v))), Ce.append(C);
    }
    if (be.credits) {
      const C = zt("div", "", "shp-words");
      C.append(zt("h4", "Credits"), ...be.credits.split(/\n+/).map((v) => zt("p", v))), Ce.append(C);
    }
    return (be.liner || (le = ae.content.songNotes) != null && le.length) && Ce.append(zt("p", ae.content.format === "vinyl" ? "Take the record out to read the words on its inner sleeve." : "Open the case to read the words in its booklet.", "shp-hint")), Ce;
  }
  const U = R2({
    layout: "shop",
    heading: null,
    albums: y,
    art: (N) => {
      const H = u.get(N.key);
      return H ? e.coverArt(H) : "";
    },
    songArt: e.songArt,
    now: e.now,
    play: (N, H) => {
      const ae = u.get(N.key);
      ae && e.play(ae, H);
    },
    stop: (N) => {
      const H = u.get(N.key);
      H && e.stop(H);
    },
    archive: () => {
    },
    remove: () => {
    },
    note: () => "",
    busy: () => !1,
    detail: L,
    stamp: () => `${e.buyState()}|${t.at}`,
    empty: () => t.items ? t.error ? t.error : s.trim() ? `Nothing on the ${r === "cd" ? "CD" : "vinyl"} shelves matches “${s.trim()}”${i ? " and is human made" : ""}.` : i ? `No ${r === "cd" ? "CDs" : "vinyl"} declared human made yet. Turn “Human made only” off to see everything.` : r === "cd" ? "No CDs in the shop yet." : "No vinyl in the shop yet." : t.error || "Opening the shop…"
  }), j = zt("div", "", "shp"), A = zt("div", "", "shp-top"), E = zt("p", "Editions artists have pressed. Take one out to look inside, play it, and buy it if you love it.", "shp-intro"), M = zt("div", "", "shp-fmt");
  M.setAttribute("role", "tablist"), M.setAttribute("aria-label", "Shelves");
  const Y = (N) => {
    const H = zt("button", "", "shp-fmt-b");
    return H.type = "button", H.setAttribute("role", "tab"), H.dataset.f = N, H.onclick = () => {
      r !== N && (r = N, e.store.set(cw, N), U.takeOut(null), ge(), e.changed());
    }, H;
  }, re = Y("cd"), q = Y("vinyl");
  M.append(re, q);
  const F = zt("div", "", "shp-find"), S = zt("input");
  S.type = "search", S.placeholder = "Search the shop", S.autocomplete = "off", S.spellcheck = !1, S.setAttribute("aria-label", "Search the shop"), S.oninput = () => {
    s = S.value, U.takeOut(null), e.changed();
  };
  const P = zt("select");
  P.setAttribute("aria-label", "Sort");
  for (const [N, H] of aw) {
    const ae = zt("option", H);
    ae.value = N, P.append(ae);
  }
  P.onchange = () => {
    var N;
    o = ((N = aw.find(([H]) => H === P.value)) == null ? void 0 : N[0]) ?? "new", e.changed();
  };
  const K = zt("label", "", "shp-hm"), z = zt("input");
  z.type = "checkbox", z.checked = i, z.onchange = () => {
    i = z.checked, e.store.set(lw, i ? "1" : null), U.takeOut(null), ge(), e.changed();
  }, K.append(z, document.createTextNode(" Human made only")), K.title = "Only editions whose artist declared and signed that the music is human made", F.append(S, P);
  const te = zt("a", "Walk into the 3D record shop ↗", "shp-walk");
  te.href = e.walkUrl, te.target = "_blank", te.rel = "noopener", A.append(E, M, F, K);
  const W = zt("div", "", "shp-body");
  j.append(A, W, te);
  function ge() {
    const N = t.items ?? [], H = (ae) => N.filter((Ee) => Ee.edition.content.format === ae && (!i || !!Ee.edition.human)).length;
    re.textContent = t.items ? `CDs · ${H("cd")}` : "CDs", q.textContent = t.items ? `Vinyl · ${H("vinyl")}` : "Vinyl";
    for (const ae of [re, q]) ae.setAttribute("aria-selected", String(ae.dataset.f === r));
  }
  function _e(N) {
    if (!N) {
      const ae = U.current();
      return ae && (d = ae, U.takeOut(null)), j;
    }
    if (d) {
      const ae = d;
      d = null, (u.has(ae) || g().some((Ee) => "e:" + Ee.id === ae)) && (U.render(), U.takeOut(ae));
    }
    if (!n && Date.now() - t.at > (t.error ? 15e3 : ZB) && f(), a && t.items) {
      const ae = t.items.find((Ee) => Ee.id === a);
      if (a = null, ae) {
        r = ae.edition.content.format, s = "", S.value = "", ge();
        const Ee = U.render();
        Ee && W.firstChild !== Ee && W.replaceChildren(Ee), U.takeOut("e:" + ae.id);
      }
    }
    ge();
    const H = U.render();
    return H && W.firstChild !== H && W.replaceChildren(H), j;
  }
  return { render: _e, wants: () => !!a };
}
const hw = (e) => {
  if (e.step === "off" || e.step === "elsewhere" || e.step === "not-invited" || e.step === "unsupported") return;
  const t = e.root ?? e.listening;
  return t && /^S[PM][0-9A-Z]{20,60}$/.test(t) ? t : void 0;
}, s_ = (e) => e.length > 12 ? `${e.slice(0, 6)}…${e.slice(-4)}` : e, i_ = (e, t = 16) => {
  const n = [...e];
  if (n.length <= t) return e;
  const r = Math.min(7, Math.max(4, Math.floor((t - 1) / 2)));
  return n.slice(0, t - 1 - r).join("") + "…" + n.slice(-r).join("");
}, pw = { cd: "CD", vinyl: "Vinyl" }, Ef = 1e4, Ti = { description: 1e3, credits: 1e3, genre: 40, liner: 4e3 }, $f = 500, a_ = 1e3, If = {
  v1: "Human made: the music, the melodies and the words come from people. Using tools along the way is fine, AI tools included, as long as a person wrote and shaped it. Music generated by an AI from a prompt is not human made."
}, Cf = "v1", c_ = 10000n, l_ = (e) => Number(e / qn(uo)), ye = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, xn = (e, t, n, r) => {
  const s = ye("button", e, t);
  return s.type = "button", s.onclick = n, r && (s.dataset.k = r), s;
}, u_ = 5 * 6e4, ru = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), d_ = (e) => e <= 1 ? "Single" : e <= 5 ? "EP" : "Album", gw = { single: "Single", ep: "EP", album: "Album" }, Ni = (e) => {
  if (!/^\d{1,18}$/.test(e)) return "Price unavailable";
  const t = BigInt(e);
  if (t === 0n) return "Free";
  const n = t / 1000000n, r = (t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return `${n}${r ? "." + r : ""} STX`;
}, ou = (e) => {
  const t = e.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(t);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r === 0n || r >= w2 && r <= b2 ? r.toString() : null;
}, yw = (e) => e === "0" ? "" : Ni(e).replace(/ STX$/, ""), Lf = (e) => {
  const t = e.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(t);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r >= c_ ? r.toString() : null;
}, Qs = (e, t, n = t + "s") => `${e.toLocaleString()} ${e === 1 ? t : n}`, f_ = { artist: "Ended by you", "sold-out": "Sold out", "master-moved": "Ended: a song or the cover left this player" }, Tf = () => ({ tracks: [], title: "", format: "vinyl", cover: null, size: "100", free: !1, price: "1", genre: "", description: "", credits: "", inShop: !0, start: "on-sale", withPlays: !1, plays: "0.1", liner: "", songNotes: {}, human: !1 }), Nf = (e) => `about ${l_(BigInt(e)).toLocaleString()} plays`;
function h_(e, t) {
  let n, r = null, s = null, o = null, i = !1, a = !1, u = !1, d = !1, f = null, l = -1 / 0, g = !1, b, k = "closed", y = Tf(), L = null, U = "", j = "", A = "", E = null, M = !1, Y = !1, re = 0, q = "";
  Zc(() => {
    r != null && r.length && (re++, ne());
  });
  const F = () => {
    re++, ne();
  }, S = (C) => {
    C !== b && (b = C, window.dispatchEvent(new CustomEvent("xtrata:radio-masters", { detail: { has: C } })));
  };
  async function P(C) {
    var oe, Se, ve, ue;
    if (g) return;
    g = !0, Y || (Y = !0, t.json("/radio/release/config").then((ee) => {
      M = (ee == null ? void 0 : ee.playsIncluded) === !0, re++, t.changed();
    }, () => {
      Y = !1;
    }));
    const [v, _, O, Q] = await Promise.allSettled([
      t.json(`/radio/release/songs?wallet=${encodeURIComponent(C)}`),
      t.json(`/radio/release/by?artist=${encodeURIComponent(C)}`),
      f ? Promise.resolve(null) : t.json("/radio/counts?range=all&chainLikes=0"),
      k !== "closed" ? t.json(`/radio/release/images?wallet=${encodeURIComponent(C)}`) : Promise.resolve(null)
    ]);
    if (g = !1, C === n) {
      if (l = t.now(), v.status === "fulfilled" && Array.isArray((oe = v.value) == null ? void 0 : oe.songs) ? (r = v.value.songs.filter((ee) => Number.isSafeInteger(ee == null ? void 0 : ee.id) && typeof (ee == null ? void 0 : ee.title) == "string").map((ee) => ({ id: ee.id, title: ee.title, artist: typeof ee.artist == "string" ? ee.artist : "" })), i = !1) : i = !0, _.status === "fulfilled" && Array.isArray((Se = _.value) == null ? void 0 : Se.releases) ? (s = _.value.releases, a = !1) : a = !0, O.status === "fulfilled" && O.value) {
        const ee = /* @__PURE__ */ new Map();
        for (const we of Array.isArray((ve = O.value) == null ? void 0 : ve.tracks) ? O.value.tracks : []) {
          const Xe = Number(we == null ? void 0 : we.id);
          Number.isSafeInteger(Xe) && ee.set(Xe, { plays: Number.isFinite(we == null ? void 0 : we.paid_plays) ? we.paid_plays : null, likes: Number.isFinite(we == null ? void 0 : we.onchain_likes) ? we.onchain_likes : null });
        }
        f = ee, u = !1;
      } else O.status === "rejected" && (u = !0);
      Q.status === "fulfilled" && Q.value ? Array.isArray((ue = Q.value) == null ? void 0 : ue.images) ? (o = Q.value.images.filter((ee) => Number.isSafeInteger(ee)), d = !1) : d = !0 : Q.status === "rejected" && (d = !0), re++, t.changed();
    }
  }
  const K = () => {
    l = -1 / 0, t.changed();
  }, z = (C) => /Cancelled in the listening wallet|cancel/i.test((C == null ? void 0 : C.message) ?? "");
  async function te(C, v) {
    var _;
    if (!U) {
      if (!t.signEdition) {
        A = "Signing is not available here.", F();
        return;
      }
      U = C, A = "", j = "", F();
      try {
        return await v();
      } catch (O) {
        A = z(O) ? "Not signed. Nothing changed." : (O == null ? void 0 : O.message) || "Something went wrong. Nothing changed.";
        return;
      } finally {
        U = "", (_ = t.show) == null || _.call(t, "masters"), F();
      }
    }
  }
  function W() {
    const C = y, v = Number(C.size), _ = C.free ? "0" : ou(C.price), O = (ve) => (A = ve, F(), null);
    if (!C.tracks.length) return O("Choose at least one song.");
    if (!C.title.trim()) return O("Give it a title.");
    if (C.cover === null) return O("Choose a cover.");
    if (!Number.isSafeInteger(v) || v < 1 || v > Ef) return O(`Copies: 1 to ${Ef.toLocaleString()}.`);
    if (_ === null) return O("A price is free, or 0.1 to 1,000 STX.");
    const Q = M && C.withPlays && _ !== "0" ? Lf(C.plays) : "0";
    if (Q === null || Q !== "0" && BigInt(Q) >= BigInt(_)) return O("Plays included: at least 0.01 STX, and less than the price.");
    const oe = Object.fromEntries(["genre", "description", "credits"].map((ve) => [ve, C[ve].trim()]).filter(([, ve]) => ve));
    if (C.liner.trim() && (oe.liner = C.liner.trim()), C.liner.trim().length > Ti.liner) return O(`Liner notes: up to ${Ti.liner.toLocaleString()} characters.`);
    const Se = C.tracks.filter((ve) => (C.songNotes[ve] ?? "").trim()).map((ve) => ({ id: ve, note: C.songNotes[ve].trim() }));
    return Se.some((ve) => ve.note.length > $f) ? O(`A song note: up to ${$f} characters.`) : {
      draft: {
        artist: n,
        title: C.title.trim(),
        format: C.format,
        tracks: C.tracks,
        cover: C.cover,
        explicit: [],
        size: v,
        notes: oe,
        ...Se.length ? { songNotes: Se } : {},
        ...C.human ? { humanMade: Cf } : {}
      },
      terms: { price: _, status: C.start, inShop: C.inShop, ...Q !== "0" ? { plays: Q } : {} }
    };
  }
  async function ge() {
    const C = W();
    if (!(!C || U)) {
      U = "Checking your edition…", A = "", F();
      try {
        L = await t.json("/radio/release/edition/prepare", ru({ draft: C.draft })), k = "review";
      } catch (v) {
        A = (v == null ? void 0 : v.message) || "Your edition could not be checked just now.";
      } finally {
        U = "", F();
      }
    }
  }
  async function _e() {
    var O;
    const C = W();
    if (!C || !L) return;
    const v = L.content, _ = await te("Waiting for your player…", async () => {
      var oe;
      (oe = t.show) == null || oe.call(t, "you");
      const Q = await t.signEdition("create", v, C.terms);
      return U = "Saving your edition…", F(), t.json("/radio/release/edition/create", ru({ content: Q.content, signature: Q.signature, terms: Q.terms, termsSignature: Q.termsSignature }));
    });
    if (!_) {
      A && /changed since|would now be/.test(A) && (k = "form");
      return;
    }
    j = `Made ✓ ${((O = _ == null ? void 0 : _.edition) == null ? void 0 : O.label) ?? L.name}. ${C.terms.status === "on-sale" ? "It is on sale now." : "It is paused until you put it on sale."}`, k = "closed", y = Tf(), L = null, K();
  }
  async function He(C, v) {
    var Se, ve;
    const _ = C.edition, O = { price: _.terms.price, status: _.terms.status, inShop: _.terms.inShop, ..._.terms.plays && _.terms.plays !== "0" ? { plays: _.terms.plays } : {}, ...v };
    O.plays === "0" && delete O.plays;
    const Q = await te("Waiting for your player…", async () => {
      var ee;
      (ee = t.show) == null || ee.call(t, "you");
      const ue = await t.signEdition("terms", _.content, O);
      return U = "Saving…", F(), t.json("/radio/release/edition/terms", ru({ request: ue.terms, signature: ue.termsSignature }));
    });
    if (!Q) return;
    E = null;
    const oe = ((ve = (Se = Q == null ? void 0 : Q.edition) == null ? void 0 : Se.terms) == null ? void 0 : ve.status) ?? O.status;
    j = oe === "ended" ? `${_.label} has ended. No more copies will be sold.` : `Saved ✓ ${_.label}: ${Ni(O.price)}, ${oe === "on-sale" ? "on sale" : "paused"}${O.inShop ? ", in the shop" : ""}.`, K();
  }
  async function N(C, v, _) {
    const O = C.edition;
    if (!t.signStatement) {
      A = "Signing is not available here.", F();
      return;
    }
    await te("Waiting for your player…", async () => {
      var Se;
      (Se = t.show) == null || Se.call(t, "you");
      const oe = await t.signStatement(v, O.content, _);
      return U = "Saving…", F(), t.json(v === "human" ? "/radio/release/edition/human" : "/radio/release/edition/note", ru({ request: oe.request, signature: oe.signature }));
    }) && (E = null, j = v === "human" ? `Declared ✓ ${O.label} is human made, for good.` : _ ? `Saved ✓ The shop note for ${O.label} is up.` : `Saved ✓ The shop note for ${O.label} is gone.`, K());
  }
  function H(C) {
    const v = ye("span", "mst-art"), _ = C ? xo(String(C)) : "";
    if (_) {
      const O = document.createElement("img");
      O.src = _, O.alt = "", O.decoding = "async", v.append(O);
    }
    return v;
  }
  function ae(C) {
    const v = ye("li", "mst-song"), _ = xn("mst-play", "", () => t.play(C.id));
    _.setAttribute("aria-label", `Play ${C.title}`);
    const O = ye("span", "mst-txt");
    O.append(ye("b", "", C.title), ye("small", "", [C.artist, `#${C.id}`].filter(Boolean).join(" · ")));
    const Q = f == null ? void 0 : f.get(C.id), oe = ye("span", "mst-stats");
    return f && Q ? (oe.append(ye("span", "", Q.plays === null ? "▶ –" : `▶ ${Q.plays.toLocaleString()}`), ye("span", "", Q.likes === null ? "♥ –" : `♥ ${Q.likes.toLocaleString()}`)), oe.title = `${Q.plays === null ? "Paid plays unavailable" : Qs(Q.plays, "paid play")} · ${Q.likes === null ? "likes unavailable" : Qs(Q.likes, "like")}`) : (u || f) && oe.append(ye("span", "mst-mute", "Plays unavailable")), _.append(H(C.id), O, oe), v.append(_), v;
  }
  function Ee(C) {
    var oe;
    const v = ye("li", "mst-rel"), _ = ye("span", "mst-txt"), O = C.tracks.length;
    _.append(ye("b", "", C.title), ye("small", "", `${d_(O)} · ${Qs(O, "song")}`));
    const Q = ye("span", "mst-facts");
    return Q.append(ye("span", "mst-price", Ni(C.price))), C.price !== "0" && Q.append(ye("span", "", `${Qs(C.sold, "sold", "sold")}`)), Q.append(ye("span", "", `In ${Qs(C.added, "player")}`)), v.append(H(C.cover ?? ((oe = C.tracks[0]) == null ? void 0 : oe.id)), _, Q), v;
  }
  function Ce(C) {
    var Xe, ut;
    const v = C.edition, _ = v.content, O = v.terms, Q = ye("li", "mst-ed");
    Q.dataset.ed = C.id;
    const oe = ye("div", "mst-rel"), Se = ye("span", "mst-txt");
    Se.append(ye("b", "", _.title), ye("small", "", `${v.name} · ${pw[_.format]} · ${gw[_.kind]} · ${Qs(_.tracks.length, "song")}`));
    const ve = ye("span", "mst-facts");
    ve.append(ye("span", "mst-price", Ni(O.price)), ye("span", "", `${v.sold.toLocaleString()} of ${_.size.toLocaleString()} sold`));
    const ue = O.status === "ended" ? f_[O.endedReason ?? "artist"] : O.status === "on-sale" ? O.inShop ? "On sale · in the shop" : "On sale" : "Paused";
    if (O.plays && O.plays !== "0" && ve.append(ye("span", "", `+ ${Nf(O.plays)}`)), v.human && ve.append(ye("span", "mst-human", v.human.how === "declared" ? "Human made · declared later" : "Human made")), ve.append(ye("span", `mst-state mst-${O.status}`, ue)), oe.append(H(_.cover), Se, ve), Q.append(oe), (Xe = v.shopNote) != null && Xe.text && O.status !== "ended" && Q.append(ye("p", "mst-note", `Shop note: “${v.shopNote.text}”`)), O.status === "ended") return Q;
    const ee = ye("div", "mst-acts"), we = !!U;
    if ((E == null ? void 0 : E.id) === C.id && E.step === "price") {
      const Je = ye("label", "mst-inline"), ft = ye("input", "mst-in");
      ft.inputMode = "decimal", ft.value = E.price, ft.dataset.k = `price-${C.id}`, ft.placeholder = "0 = free", ft.setAttribute("aria-label", "New price in STX (0 for free)"), ft.oninput = () => {
        E && (E.price = ft.value);
      }, Je.append(ft, ye("span", "mst-unit", "STX"));
      const tt = [];
      if (M || O.plays && O.plays !== "0") {
        const Te = ye("label", "mst-inline"), Ve = ye("input", "mst-in");
        Ve.inputMode = "decimal", Ve.value = E.plays, Ve.dataset.k = `plays-${C.id}`, Ve.placeholder = "0 = album only", Ve.setAttribute("aria-label", "Plays included in STX (0 for the album only)"), Ve.oninput = () => {
          E && (E.plays = Ve.value);
        }, Te.append(ye("span", "mst-unit", "of it as plays"), Ve, ye("span", "mst-unit", "STX")), tt.push(Te);
      }
      ee.append(Je, ...tt, xn("mst-go", "Sign new price", () => {
        const Te = (E == null ? void 0 : E.price.trim()) ?? "", Ve = Te === "" || Te === "0" ? "0" : ou(Te);
        if (Ve === null) {
          A = "A price is free (0), or 0.1 to 1,000 STX.", F();
          return;
        }
        const at = (E == null ? void 0 : E.plays.trim()) ?? "", jt = !tt.length || at === "" || at === "0" || Ve === "0" ? "0" : Lf(at);
        if (jt === null || jt !== "0" && BigInt(jt) >= BigInt(Ve)) {
          A = "Plays included: at least 0.01 STX, and less than the price.", F();
          return;
        }
        He(C, { price: Ve, plays: jt });
      }, `save-${C.id}`), xn("mst-ghost", "Keep it", () => {
        E = null, F();
      }));
    } else if ((E == null ? void 0 : E.id) === C.id && E.step === "human")
      ee.append(
        ye("span", "mst-warn", `Declare it human made, for good? ${If[Cf]} Once declared it can never be taken back; the shop shows it as declared after pressing.`),
        xn("mst-go", "Declare human made", () => void N(C, "human"), `human-${C.id}`),
        xn("mst-ghost", "Not now", () => {
          E = null, F();
        })
      );
    else if ((E == null ? void 0 : E.id) === C.id && E.step === "note") {
      const Je = ye("textarea", "mst-in");
      Je.maxLength = a_, Je.value = E.note ?? "", Je.dataset.k = `note-${C.id}`, Je.placeholder = "A few words beside it in the shop: news, a story, a thank you. You can change it any time.", Je.setAttribute("aria-label", "Shop note"), Je.oninput = () => {
        E && (E.note = Je.value);
      }, ee.append(
        Je,
        xn("mst-go", (E.note ?? "").trim() || !v.shopNote ? "Sign note" : "Take the note away", () => void N(C, "note", ((E == null ? void 0 : E.note) ?? "").trim()), `note-save-${C.id}`),
        xn("mst-ghost", "Keep it", () => {
          E = null, F();
        })
      );
    } else (E == null ? void 0 : E.id) === C.id && E.step === "end" ? ee.append(
      ye("span", "mst-warn", `End it for good? The ${v.remaining.toLocaleString()} unsold ${v.remaining === 1 ? "copy" : "copies"} can never be sold.`),
      xn("mst-danger", "End for good", () => void He(C, { status: "ended" })),
      xn("mst-ghost", "Keep it", () => {
        E = null, F();
      })
    ) : ee.append(
      xn("mst-ghost", "Change price", () => {
        E = { id: C.id, step: "price", price: yw(O.price) || "0", plays: O.plays && O.plays !== "0" ? yw(O.plays) : "0" }, A = "", F();
      }, `price-open-${C.id}`),
      xn("mst-ghost", O.status === "on-sale" ? "Pause" : "Put on sale", () => void He(C, { status: O.status === "on-sale" ? "paused" : "on-sale" })),
      xn("mst-ghost", O.inShop ? "Take out of shop" : "Put in shop", () => void He(C, { inShop: !O.inShop })),
      xn("mst-ghost", (ut = v.shopNote) != null && ut.text ? "Change shop note" : "Add shop note", () => {
        var Je;
        E = { id: C.id, step: "note", price: "", plays: "", note: ((Je = v.shopNote) == null ? void 0 : Je.text) ?? "" }, A = "", F();
      }, `note-open-${C.id}`),
      ...v.human ? [] : [xn("mst-ghost", "Declare human made…", () => {
        E = { id: C.id, step: "human", price: "", plays: "" }, A = "", F();
      }, `human-open-${C.id}`)],
      xn("mst-ghost mst-end", "End…", () => {
        E = { id: C.id, step: "end", price: "", plays: "" }, A = "", F();
      })
    );
    for (const Je of ee.querySelectorAll("button")) Je.disabled = we;
    return Q.append(ee), Q;
  }
  function Ne(C, v, _) {
    const O = ye("div", "mst-f"), Q = ye("span", "mst-fl", C);
    return O.append(Q, _), v && O.append(ye("small", "mst-hint", v)), O;
  }
  function pt(C, v, _ = "", O = !1) {
    const Q = ye(O ? "textarea" : "input", "mst-in");
    return Q.maxLength = v, Q.value = String(y[C]), Q.placeholder = _, Q.dataset.k = `d-${C}`, Q.oninput = () => {
      y[C] = Q.value;
    }, Q;
  }
  function Qe(C, v) {
    const _ = ye("div", "mst-seg");
    _.setAttribute("role", "radiogroup");
    for (const [O, Q] of v) {
      const oe = xn("mst-segb", Q, () => {
        y[C] = O, F();
      }, `d-${C}-${O}`);
      oe.setAttribute("role", "radio"), oe.setAttribute("aria-checked", String(y[C] === O)), _.append(oe);
    }
    return _;
  }
  function be() {
    var at, jt, Fn, qe;
    const C = ye("section", "mst-make");
    if (C.setAttribute("aria-label", "Make an edition"), k === "review" && L) {
      const I = L.content, D = y, se = D.free ? "Free" : Ni(ou(D.price) ?? "x");
      C.append(ye("h4", "mst-mh", "Check your edition"));
      const ce = ye("div", "mst-rel"), ke = ye("span", "mst-txt");
      ke.append(ye("b", "", I.title), ye("small", "", `${L.name} · ${pw[I.format]} · ${gw[I.kind]}`)), ce.append(H(I.cover), ke);
      const Ge = ye("ol", "mst-tl");
      for (const lt of I.tracks) Ge.append(ye("li", "", ((at = r == null ? void 0 : r.find((he) => he.id === lt)) == null ? void 0 : at.title) ?? `#${lt}`));
      const ze = ye("ul", "mst-sum");
      for (const lt of [
        `${I.size.toLocaleString()} ${I.size === 1 ? "copy" : "copies"}, numbered 1 to ${I.size.toLocaleString()}. One per player.`,
        (() => {
          const he = M && D.withPlays && !D.free ? Lf(D.plays) : null;
          return `${se === "Free" ? "Free" : he ? `${se} each: ${Ni((BigInt(ou(D.price) ?? "0") - BigInt(he)).toString())} paid straight to this player, and ${Ni(he)} into the buyer's player as ${Nf(he)} of this album` : `${se} each, paid straight to this player`}. ${D.start === "on-sale" ? "On sale as soon as it is made" : "Paused until you put it on sale"}${D.inShop ? ", in the Xtrata record shop" : ""}.`;
        })(),
        I.art.length ? `Includes ${Qs(I.art.length, "piece")} of artwork this player holds.` : "",
        I.notes.liner || (jt = I.songNotes) != null && jt.length ? `Printed in it: ${[I.notes.liner ? "liner notes" : "", (Fn = I.songNotes) != null && Fn.length ? Qs(I.songNotes.length, "song note") : ""].filter(Boolean).join(" and ")}.` : "",
        I.humanMade ? `You declare it human made. ${If[I.humanMade]}` : "",
        "Once signed, the songs, cover, format, size, notes and words are fixed for good, like a pressing. Only the price, pausing and ending can change, and the shop note any time."
      ].filter(Boolean)) ze.append(ye("li", "", lt));
      C.append(ce, Ge, ze, ye("p", "mst-hint", "Next, your player shows this and asks you to sign it. A signature, not a payment: nothing is spent."));
      const ot = ye("div", "mst-acts");
      return ot.append(xn("mst-go", "Sign in my player", () => void _e(), "sign"), xn("mst-ghost", "Back", () => {
        k = "form", L = null, A = "", F();
      })), C.append(ot), C;
    }
    C.append(ye("h4", "mst-mh", "New edition"));
    const v = ye("ol", "mst-pick");
    for (const I of r ?? []) {
      const D = y.tracks.indexOf(I.id), se = xn(`mst-pk${D >= 0 ? " on" : ""}`, "", () => {
        y.tracks = D >= 0 ? y.tracks.filter((ke) => ke !== I.id) : [...y.tracks, I.id], y.cover !== null && !y.tracks.includes(y.cover) && !(o ?? []).includes(y.cover) && (y.cover = null), y.cover === null && y.tracks.length && !(o ?? []).length && (y.cover = y.tracks[0]), A = "", F();
      }, `pick-${I.id}`);
      se.setAttribute("aria-pressed", String(D >= 0)), se.append(ye("span", "mst-no", D >= 0 ? String(D + 1) : "+"), H(I.id), ye("span", "mst-pkt", I.title));
      const ce = ye("li");
      ce.append(se), v.append(ce);
    }
    C.append(Ne("Songs", "Tap them in the order they play. Tap again to take one out.", v)), C.append(Ne("Title", "", pt("title", 60, "Name of the release"))), C.append(Ne("Format", "CD and vinyl are separate editions, each numbered on its own.", Qe("format", [["vinyl", "Vinyl"], ["cd", "CD"]])));
    const _ = ye("div", "mst-covers"), O = [.../* @__PURE__ */ new Set([...y.tracks, ...o ?? []])];
    for (const I of O) {
      const D = xn(`mst-cv${y.cover === I ? " on" : ""}`, "", () => {
        y.cover = I, A = "", F();
      }, `cover-${I}`);
      D.setAttribute("aria-pressed", String(y.cover === I)), D.setAttribute("aria-label", y.tracks.includes(I) ? `Cover: the artwork of song #${I}` : `Cover: image #${I}`), D.append(H(I), ye("small", "", `#${I}`)), _.append(D);
    }
    const Q = d ? "Your images could not be read just now, so only the songs’ own artwork is offered." : o === null ? "Reading the images this player holds…" : O.length ? "Covers must be held by this player." : "Choose a song first. Covers must be held by this player.";
    C.append(Ne("Cover", Q, _));
    const oe = pt("size", 5);
    oe.inputMode = "numeric", C.append(Ne("Copies", `1 to ${Ef.toLocaleString()}. Each copy is numbered. Fixed for good.`, oe));
    const Se = ye("div", "mst-inline"), ve = ye("label", "mst-check"), ue = ye("input");
    if (ue.type = "checkbox", ue.checked = y.free, ue.dataset.k = "d-free", ue.onchange = () => {
      y.free = ue.checked, F();
    }, ve.append(ue, document.createTextNode(" Free")), !y.free) {
      const I = pt("price", 12, "1");
      I.inputMode = "decimal", Se.append(I, ye("span", "mst-unit", "STX"));
    }
    if (Se.append(ve), C.append(Ne("Price each", "Free, or 0.1 to 1,000 STX, paid straight to this player. You can change it later.", Se)), M && !y.free) {
      const I = ye("div", "mst-f"), D = ye("label", "mst-check"), se = ye("input");
      if (se.type = "checkbox", se.checked = y.withPlays, se.dataset.k = "d-withPlays", se.onchange = () => {
        y.withPlays = se.checked, F();
      }, D.append(se, document.createTextNode(" Include plays with each copy")), I.append(D), y.withPlays) {
        const ce = ye("div", "mst-inline"), ke = pt("plays", 12, "0.1");
        ke.inputMode = "decimal", ce.append(ke, ye("span", "mst-unit", "STX of each price")), I.append(ce, ye("small", "mst-hint", `Goes into the buyer's player for this album only (0.1 STX is ${Nf("100000")}); the rest of the price is yours. A buyer with no player gets one. When these plays run out, the album plays from their own credits.`));
      } else I.append(ye("small", "mst-hint", "Off: the album only, played with the buyer's own plays."));
      C.append(I);
    }
    const ee = ye("details", "mst-more");
    ee.dataset.k = "d-more", ee.append(
      ye("summary", "", "Notes (optional)"),
      Ne("Genre", "", pt("genre", Ti.genre, "e.g. Chiptune")),
      Ne("About it", "", pt("description", Ti.description, "A few words for the shop", !0)),
      Ne("Credits", "", pt("credits", Ti.credits, "Who made it", !0))
    ), (y.genre || y.description || y.credits) && (ee.open = !0), C.append(ee);
    const we = ye("details", "mst-more");
    we.dataset.k = "d-words";
    const Xe = pt("liner", Ti.liner, y.format === "vinyl" ? "Printed on the inner sleeve: the story of the record, thanks, whatever you want to say" : "Printed inside the booklet: the story of the record, thanks, whatever you want to say", !0);
    Xe.rows = 6, we.append(
      ye("summary", "", "Words on the record (optional)"),
      Ne("Liner notes", `Up to ${Ti.liner.toLocaleString()} characters. Paragraphs are kept.`, Xe)
    );
    for (const I of y.tracks) {
      const D = ye("textarea", "mst-in");
      D.maxLength = $f, D.rows = 2, D.value = y.songNotes[I] ?? "", D.dataset.k = `d-sn-${I}`, D.placeholder = "Its story, or a line of its words", D.oninput = () => {
        y.songNotes[I] = D.value;
      }, we.append(Ne(`${y.tracks.indexOf(I) + 1}. ${((qe = r == null ? void 0 : r.find((se) => se.id === I)) == null ? void 0 : qe.title) ?? `#${I}`}`, "", D));
    }
    y.tracks.length || we.append(ye("small", "mst-hint", "Choose songs above to add a note to each.")), we.append(ye("small", "mst-hint", "Printed into the edition: fixed for good, like the rest of a pressing. A shop note you can change comes later, on the edition itself.")), (y.liner || Object.values(y.songNotes).some((I) => I.trim())) && (we.open = !0), C.append(we);
    const ut = ye("label", "mst-check"), Je = ye("input");
    Je.type = "checkbox", Je.checked = y.human, Je.dataset.k = "d-human", Je.onchange = () => {
      y.human = Je.checked;
    }, ut.append(Je, document.createTextNode(" This music is human made")), C.append(Ne("Human made", `${If[Cf]} Signed with the edition, shown in the shop, and fixed for good.`, ut));
    const ft = ye("label", "mst-check"), tt = ye("input");
    tt.type = "checkbox", tt.checked = y.inShop, tt.dataset.k = "d-shop", tt.onchange = () => {
      y.inShop = tt.checked;
    }, ft.append(tt, document.createTextNode(" List it in the Xtrata record shop")), C.append(Ne("Start", "", Qe("start", [["on-sale", "On sale"], ["paused", "Paused"]])), ft);
    const Te = ye("div", "mst-acts"), Ve = xn("mst-go", "Check edition", () => void ge(), "check");
    return Ve.disabled = !!U, Te.append(Ve, xn("mst-ghost", "Cancel", () => {
      k = "closed", A = "", F();
    })), C.append(Te), C;
  }
  function ne() {
    const C = JSON.stringify([re, n, !!r, i, a]);
    if (C === q && e.childElementCount) return;
    q = C;
    const v = document.activeElement, _ = v && e.contains(v) ? v.dataset.k : void 0, O = v instanceof HTMLInputElement || v instanceof HTMLTextAreaElement ? [v.selectionStart, v.selectionEnd] : null, Q = [...e.querySelectorAll("details[data-k]")].filter((ue) => ue.open).map((ue) => ue.dataset.k), oe = [];
    if (oe.push(ye("p", "mst-lead", "You hold the master of these songs. Every play of them, by anyone on Xtrata, pays this player.")), i && !r) {
      const ue = ye("p", "mst-warn", "Your masters could not be read just now. ");
      ue.append(xn("mst-again", "Try again", K)), oe.push(ue);
    } else if (r) {
      const ue = ye("ol", "mst-songs");
      for (const ee of r) ue.append(ae(ee));
      oe.push(ye("h3", "mst-h", `Your masters · ${r.length.toLocaleString()}`), ue);
    }
    if (oe.push(ye("h3", "mst-h", "Your editions")), U && oe.push(ye("p", "mst-work", U)), A && oe.push(ye("p", "mst-warn", A)), j && !U && oe.push(ye("p", "mst-ok", j)), k !== "closed" && (r != null && r.length)) oe.push(be());
    else if (r != null && r.length) {
      const ue = xn("mst-go mst-new", "Make an edition", () => {
        k = "form", j = "", A = "", (o === null || d) && t.json(`/radio/release/images?wallet=${encodeURIComponent(n)}`).then((ee) => {
          o = Array.isArray(ee == null ? void 0 : ee.images) ? ee.images : [], d = !Array.isArray(ee == null ? void 0 : ee.images);
        }, () => {
          d = !0;
        }).finally(F), F();
      }, "new");
      t.signEdition || (ue.disabled = !0), oe.push(ue);
    }
    const Se = (s ?? []).filter((ue) => ue.edition), ve = (s ?? []).filter((ue) => !ue.edition);
    if (a && !s) oe.push(ye("p", "mst-warn", "Your editions could not be read just now."));
    else if (Se.length) {
      const ue = ye("ol", "mst-eds");
      for (const ee of Se) ue.append(Ce(ee));
      oe.push(ue);
    } else s && k === "closed" && oe.push(ye("p", "mst-mute", "None yet. Turn your masters into a single, EP or album: a numbered edition on CD or vinyl, with a price, for the Xtrata record shop."));
    if (ve.length) {
      const ue = ye("ol", "mst-rels");
      for (const ee of ve) ue.append(Ee(ee));
      oe.push(ye("h3", "mst-h", "Earlier releases"), ue);
    }
    e.replaceChildren(...oe);
    for (const ue of Q) {
      const ee = e.querySelector(`details[data-k="${ue}"]`);
      ee && (ee.open = !0);
    }
    if (_) {
      const ue = e.querySelector(`[data-k="${CSS.escape(_)}"]`);
      if (ue == null || ue.focus(), O && (ue instanceof HTMLInputElement || ue instanceof HTMLTextAreaElement))
        try {
          ue.setSelectionRange(O[0], O[1]);
        } catch {
        }
    }
  }
  function le(C) {
    if (C !== n && (n = C, r = null, s = null, o = null, i = a = d = !1, l = -1 / 0, k = "closed", y = Tf(), L = null, E = null, j = A = "", re++, e.replaceChildren()), !C) {
      S(!1);
      return;
    }
    !g && !U && t.now() - l > u_ && P(C), S(!!(r != null && r.length)), r != null && r.length && ne();
  }
  return { render: le };
}
const p_ = [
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
function g_(e) {
  for (const [t, n] of p_) if (n.test(e)) return t;
  return null;
}
const z2 = (e) => /iP(hone|ad|od)/.test(e) || /Macintosh/.test(e) && /Mobile\//.test(e), V2 = (e) => /Android/.test(e);
function y_(e, t) {
  const n = new URL(e);
  return n.protocol !== "https:" ? null : z2(t) ? "x-safari-" + n.href : V2(t) ? `intent://${n.host}${n.pathname}${n.search}${n.hash}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(n.href)};end` : null;
}
const m_ = (e) => z2(e) ? "Safari" : V2(e) ? "Chrome" : "your browser", _a = "Xtrata Music player", w_ = /* @__PURE__ */ new Set(["fund", "over", "ready", "link", "wrong-wallet"]);
function mw(e, t = (n) => n) {
  var o, i, a;
  if (e.mainConnected ?? !!e.main) return [];
  if (e.step === "off" || e.step === "elsewhere") return [];
  if (e.gate && (e.gate.enabled === !1 || e.gate.here === !1)) return [];
  if (e.step === "unsupported")
    return ((o = e.gate) == null ? void 0 : o.passkeyOnly) || e.linked || ((i = e.others) == null ? void 0 : i.length) ? [{ action: null, label: _a, detail: "This browser can't use one. Open the page in Safari or Chrome.", disabled: !0 }] : [];
  const r = [], s = [...new Set([e.standIn, e.linked, ...e.others ?? []].filter((u) => !!u))];
  for (const u of s) {
    const d = e.standIn === u && w_.has(e.step);
    r.push({
      action: "linked",
      main: u,
      label: `${_a} · ${t(u)}`,
      detail: d ? "Open on this device." : `Face ID or your fingerprint. Plays and likes count for ${t(u)}.`
    });
  }
  if ((a = e.gate) != null && a.passkeyOnly && e.solo)
    switch (e.step) {
      case "intro":
        r.push({ action: "create", label: _a, detail: "Make one with Face ID or your fingerprint. Nothing to install." });
        break;
      case "locked":
        r.push({ action: "unlock", label: _a, detail: "Open the one on this device with Face ID or your fingerprint." });
        break;
      case "loading":
        r.push({ action: "show", label: _a, detail: "Face ID or your fingerprint. Nothing to install." });
        break;
      case "connect":
      case "not-invited":
        break;
      default:
        r.push({ action: "show", label: _a, detail: "Open on this device." });
    }
  return r;
}
const Bf = "xtrata.radio.novice", X2 = "xtrata.radio.novice.previewed.v1", ww = 6 * 6e4;
function b_(e, t) {
  let n = null;
  try {
    const r = new URLSearchParams(e).get("novice");
    if (r === "1" || r === "preview")
      t.set(Bf, r), n = r;
    else {
      if (r === "0")
        return t.set(Bf, null), { on: !1, preview: !1 };
      n = t.get(Bf);
    }
  } catch {
    n = null;
  }
  return { on: n === "1" || n === "preview", preview: n === "preview" };
}
const S_ = /\b(?:STX|wallets?|address(?:es)?|seed(?: phrase)?|sign(?:s|ed|ing|ature|atures)?)\b/i, bw = (e) => S_.test(e ?? ""), x_ = {
  "Start listening · no wallet needed": "Start listening",
  "Claim my gift · no wallet needed": "Open my gift",
  "I already have a listening wallet": "I’ve listened here before",
  "Use a different listening wallet": "Use a different passkey"
}, k_ = {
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
}, v_ = (e, t) => k_[e] ?? t;
function A_(e, t) {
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
const E_ = "Make your player once, with Face ID or your fingerprint, and the music starts.", $_ = "Checking your player…", Gh = () => ({ album: null, phase: "idle", track: null, since: 0, heard: 0 });
function G2(e) {
  try {
    const t = JSON.parse(e.get(X2) || "[]");
    return Array.isArray(t) ? t.filter((n) => typeof n == "string").slice(-50) : [];
  } catch {
    return [];
  }
}
function I_(e, t) {
  const n = G2(e).filter((r) => r !== t);
  n.push(t), e.set(X2, JSON.stringify(n.slice(-50)));
}
function _f(e, t) {
  switch (t.kind) {
    case "offer":
      return e.album === t.album && e.phase !== "idle" ? e : { ...Gh(), album: t.album, phase: t.already ? "done" : "open" };
    case "withdraw":
      return e.phase === "idle" ? e : Gh();
    case "now":
      return e.phase === "open" && t.playing && t.track ? { ...e, phase: "playing", track: t.track, since: t.at } : e.phase === "playing" && t.track && t.track !== e.track ? { ...e, phase: "done" } : e.phase === "playing" && t.at - e.since > ww ? { ...e, phase: "done" } : e;
    case "listened":
      return e.phase !== "playing" ? e : e.heard >= 1 ? { ...e, phase: "done" } : { ...e, heard: e.heard + 1 };
    case "tick":
      return e.phase === "playing" && t.at - e.since > ww ? { ...e, phase: "done" } : e;
  }
}
const su = (e) => e.phase === "open" || e.phase === "playing";
function C_(e = {}) {
  return [
    { id: "stx", label: "STX", blurb: "Send STX straight to your player.", unit: "microSTX", settles: "direct", on: !0 },
    { id: "card", label: "Card", blurb: "Pay by card or Apple Pay.", unit: "pence", settles: "converted", on: e.card === !0 },
    { id: "sbtc", label: "Bitcoin", blurb: "Pay with sBTC.", unit: "sats", settles: "converted", on: e.sbtc === !0 }
  ];
}
const L_ = [100, 250, 500, 1e3], T_ = (e, t = uo) => BigInt(e) * qn(t);
function N_(e, t = uo, n = 0n) {
  const r = cs - e - n;
  return r > 0n ? Number(r / qn(t)) : 0;
}
function B_(e, t = uo, n = 0n) {
  const r = e === void 0 ? 0 : N_(e, t, n);
  return L_.map((s) => ({ plays: s, stx: T_(s, t), fits: e !== void 0 && s <= r }));
}
const __ = {
  microSTX: (e) => `${e / 1000000n}.${(e % 1000000n).toString().padStart(6, "0").replace(/0+$/, "").padEnd(2, "0")} STX`,
  sats: (e) => `${e.toLocaleString("en-GB")} sats`,
  pence: (e) => `£${e / 100n}.${(e % 100n).toString().padStart(2, "0")}`
}, M_ = (e) => __[e.unit](e.amount), $n = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, yu = (e, t, n) => `${e.toLocaleString()} ${e === 1 ? t : n}`;
function P_(e) {
  if (!e || e.plays < 1) return "";
  const t = [`paid for ${yu(e.plays, "play", "plays")}${e.artists > 0 ? ` to ${yu(e.artists, "artist", "artists")}` : ""}`];
  return e.likes > 0 && t.push(`saved ${yu(e.likes, "like", "likes")}`), `So far your player has ${t.join(" and ")}, all on the public record.`;
}
function H_(e) {
  let t = null, n = 0, r = "stx";
  const s = (i) => {
    var u;
    if (i.some((d) => d.plays === n && d.fits)) return;
    const a = i.filter((d) => d.fits);
    n = ((u = a.find((d) => {
      var f;
      return d.plays === ((f = i[1]) == null ? void 0 : f.plays);
    }) ?? a.at(-1)) == null ? void 0 : u.plays) ?? 0;
  };
  function o() {
    var b;
    if (!t) return;
    const i = e.input();
    if (!i) {
      t.close();
      return;
    }
    const a = B_(i.balance, i.fee, i.incoming);
    s(a);
    const u = C_(i.switches);
    (b = u.find((k) => k.id === r)) != null && b.on || (r = "stx");
    const d = [], f = $n("h2", "ppp-connect__title", "Add plays");
    f.id = "ppp-restock-title", d.push(f), d.push($n("p", "ppp-restock__left", i.playsLeft === null ? "Checking your player…" : i.playsLeft === 0 ? "Your player is out of plays." : `Your player has ${yu(i.playsLeft, "play", "plays")} left.`));
    const l = P_(i.done);
    if (l && d.push($n("p", "ppp-restock__done", l)), i.arriving)
      d.push($n("p", "ppp-restock__wait", "Plays are already on their way to your player. They start by themselves when they land, so there is nothing to add right now."));
    else if (i.balance === void 0)
      d.push($n("p", "ppp-restock__wait", "Your player’s balance is unavailable right now, so nothing can be worked out. Try again in a moment."));
    else if (!a.some((k) => k.fits))
      d.push($n("p", "ppp-restock__wait", "Your player is full: it holds as many plays as one player can. Come back when you have used some."));
    else {
      const k = $n("div", "ppp-restock__packs");
      k.setAttribute("role", "group"), k.setAttribute("aria-label", "How many plays");
      for (const U of a) {
        const j = $n("button", "ppp-restock__pack" + (U.plays === n ? " is-on" : ""));
        j.type = "button", j.disabled = !U.fits, j.setAttribute("aria-pressed", String(U.plays === n)), j.append($n("b", "", U.plays.toLocaleString()), $n("span", "", "plays")), j.onclick = () => {
          n = U.plays, o();
        }, k.append(j);
      }
      d.push(k);
      const y = $n("div", "ppp-restock__ways");
      y.setAttribute("role", "group"), y.setAttribute("aria-label", "How to pay");
      for (const U of u) {
        const j = $n("button", "ppp-restock__way" + (U.id === r ? " is-on" : ""));
        j.type = "button", j.disabled = !U.on, j.setAttribute("aria-pressed", String(U.id === r)), j.append($n("b", "", U.label), $n("span", "", U.on ? U.blurb : "Soon")), j.onclick = () => {
          r = U.id, o();
        }, y.append(j);
      }
      d.push(y);
      const L = a.find((U) => U.plays === n);
      if (L && r === "stx") {
        const U = $n("div", "ppp-restock__pay"), j = M_({ unit: "microSTX", amount: L.stx }), A = $n("p", "ppp-restock__amount");
        A.append("Send ", $n("b", "", j), " to your player:"), U.append(A, $n("p", "ppp-addr-full ppp-restock__addr", i.address));
        const E = $n("div", "ppp-restock__row");
        E.append(e.copyButton("restock-address", "Copy address", () => i.address, "primary"), e.copyButton("restock-amount", "Copy amount", () => io(L.stx), "")), U.append(E), U.append($n("p", "ppp-restock__note", `From any Stacks wallet or an exchange, on the Stacks network. A different amount is fine: ${i.backedUp ? "your player is backed up, though larger amounts are safer in your main wallet" : "your player holds up to 1 STX"}. The plays appear here by themselves, usually within a few minutes, so you can close this.`)), d.push(U);
      }
    }
    d.push($n("p", "ppp-restock__why", "Every play pays whoever owns the song, directly. Nobody sits in between, and anyone can check it."));
    const g = $n("button", "quiet ppp-connect__cancel", "Close");
    g.type = "button", g.onclick = () => t == null ? void 0 : t.close(), d.push(g), t.replaceChildren(...d);
  }
  return {
    isOpen: () => !!t,
    open() {
      if (t || !e.input()) return;
      t = $n("dialog", "ppp-connect ppp-restock"), t.setAttribute("aria-labelledby", "ppp-restock-title");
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
const ko = (e) => e.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().trim(), O_ = (e) => !e || /^(?:Inscription )?#\d+$/.test(e.trim());
function U_(e, t) {
  const n = /* @__PURE__ */ new Set(), r = [];
  for (const s of Array.isArray(e) ? e : []) {
    const o = Number(s == null ? void 0 : s.id);
    if (!Number.isSafeInteger(o) || o < 0 || n.has(o)) continue;
    n.add(o);
    const i = t(o, { title: typeof s.title == "string" ? s.title : void 0, artist: typeof s.artist == "string" ? s.artist : void 0 });
    r.push({ id: o, title: O_(i.title) ? `#${o}` : i.title.trim(), artist: (i.artist || "").trim() });
  }
  return r.sort((s, o) => s.id - o.id);
}
function D_(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n.artist) continue;
    const r = ko(n.artist), s = t.get(r);
    s ? s.songs++ : t.set(r, { name: n.artist, songs: 1 });
  }
  return [...t.values()].sort((n, r) => r.songs - n.songs || n.name.localeCompare(r.name));
}
function F_(e, t, n = "", r = 60) {
  const s = ko(t).split(/\s+/).filter(Boolean), o = ko(n);
  if (!s.length && !o) return { songs: [], total: 0 };
  const i = [];
  for (const a of e) {
    const u = ko(a.artist), d = ko(a.title), f = String(a.id);
    if (o && u !== o) continue;
    let l = 0, g = !0;
    for (const b of s) {
      const k = b.replace(/^#/, "");
      if (d.includes(b)) l += d.startsWith(b) ? 0 : 1;
      else if (/^\d+$/.test(k) && f === k) l += 0;
      else if (u.includes(b)) l += 2;
      else if (/^\d+$/.test(k) && f.startsWith(k)) l += 3;
      else {
        g = !1;
        break;
      }
    }
    g && i.push({ s: a, rank: l });
  }
  return i.sort((a, u) => a.rank - u.rank || a.s.id - u.s.id), { songs: i.slice(0, r).map((a) => a.s), total: i.length };
}
const zr = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, Sw = 12, j_ = 14, xw = (e) => [...e.trim()].length <= j_;
function R_(e, t) {
  let n = null, r = "idle", s = "", o = "", i = !1;
  const a = zr("input", "find-q");
  a.type = "search", a.placeholder = "Search songs, artists or #", a.setAttribute("aria-label", "Search all music"), a.autocomplete = "off";
  const u = zr("div", "hint"), d = zr("div", "find-artists" + (t.grid ? " find-artists--grid" : "")), f = zr("ol", "likesList find-list");
  u.setAttribute("role", "status");
  const l = zr("div", "likesTools");
  l.append(a), t.artistsMount ? (e.replaceChildren(l, u, f), t.artistsMount.replaceChildren(d)) : e.replaceChildren(l, u, d, f), a.oninput = () => {
    s = a.value, b();
  };
  function g() {
    r === "loading" || r === "ready" || (r = "loading", b(), t.load().then((k) => {
      n = k, r = "ready", b();
    }, () => {
      r = "failed", b();
    }));
  }
  function b() {
    const k = t.locked();
    if (a.disabled = k, k) {
      if (u.textContent = "An album is open and plays only its own songs. Go back to My player to find other music.", t.leaveAlbum) {
        const E = zr("button", "find-back", "Back to My player");
        E.type = "button", E.onclick = () => t.leaveAlbum(), u.append(" ", E);
      }
      d.replaceChildren(), f.replaceChildren();
      return;
    }
    if (r === "idle") {
      u.textContent = "";
      return;
    }
    if (r === "loading") {
      u.textContent = "Loading the catalogue…";
      return;
    }
    if (r === "failed" || !n) {
      u.textContent = "The catalogue is unavailable right now. ";
      const E = zr("button", "", "Try again");
      E.type = "button", E.onclick = () => {
        r = "idle", g();
      }, u.append(E), d.replaceChildren(), f.replaceChildren();
      return;
    }
    const y = D_(n), L = (E, M, Y, re = "", q = "") => {
      const F = zr("button", "find-chip" + (q ? " " + q : "") + (M ? " is-on" : ""), E);
      return F.type = "button", F.setAttribute("aria-pressed", String(M)), re && (F.title = re), F.onclick = Y, F;
    }, U = (E, M, Y = "") => L(M, ko(E.name) === ko(o), () => {
      var re;
      o = ko(E.name) === ko(o) ? "" : E.name, b(), o && t.artistsMount && ((re = e.scrollIntoView) == null || re.call(e, { block: "start", behavior: "smooth" }));
    }, `Show ${E.name}’s ${E.songs === 1 ? "song" : `${E.songs} songs`}`, Y);
    if (t.grid) {
      const E = y.filter((re) => xw(re.name)), M = y.filter((re) => !xw(re.name)), Y = i ? M : M.filter((re) => ko(re.name) === ko(o));
      d.replaceChildren(
        ...E.map((re) => U(re, re.name)),
        ...M.length ? [L(i ? "Fewer artists" : `${M.length} more ${M.length === 1 ? "artist" : "artists"}`, !1, () => {
          i = !i, b();
        }, "", "find-more")] : [],
        ...Y.map((re) => U(re, `${re.name} · ${re.songs}`, "find-chip--long"))
      );
    } else {
      const E = i ? y : y.slice(0, Sw);
      d.replaceChildren(
        ...E.map((M) => U(M, `${M.name} · ${M.songs}`)),
        ...y.length > Sw ? [L(i ? "Fewer artists" : `All ${y.length} artists`, !1, () => {
          i = !i, b();
        })] : []
      );
    }
    const j = F_(n, s, o), A = t.current();
    f.replaceChildren(...j.songs.map((E) => {
      var re, q;
      const M = zr("li", "lrow" + (E.id === A ? " now" : "")), Y = zr("button", "lt", E.title);
      if (Y.type = "button", Y.title = `Play “${E.title}”${E.artist ? ` by ${E.artist}` : ""}`, Y.onclick = () => t.play(E.id), (re = t.explicit) != null && re.call(t, E.id)) {
        const F = zr("span", "exp", "E");
        F.title = "Explicit lyrics: only plays when you choose it", Y.append(" ", F);
      }
      if ((q = t.liked) != null && q.call(t, E.id)) {
        const F = zr("span", "find-liked", "♥");
        F.title = "You like this song", F.setAttribute("role", "img"), F.setAttribute("aria-label", "Liked"), M.append(Y, F);
      } else M.append(Y);
      return M.append(zr("span", "find-by", `${E.artist ? E.artist + " · " : ""}#${E.id}`)), M;
    })), u.textContent = !s.trim() && !o ? `${n.length.toLocaleString()} songs by ${y.length.toLocaleString()} artists. Search, or pick an artist.` : j.total === 0 ? "Nothing matches. Try fewer words, or pick an artist." : j.total > j.songs.length ? `Showing ${j.songs.length} of ${j.total.toLocaleString()}. Type more to narrow it down.` : `${j.total} ${j.total === 1 ? "song" : "songs"}${o ? ` by ${o}` : ""}. Tap one to play it.`;
  }
  return { load: g, refresh: b };
}
function z_(e) {
  return /(CriOS|FxiOS|EdgiOS|OPiOS)\//.test(e) || /iP(hone|ad|od)/.test(e) ? !0 : /AppleWebKit\//.test(e) && /Safari\//.test(e) && !/(Chrome|Chromium|Edg|OPR|Firefox)\//.test(e);
}
const kw = (e, t, n) => a0(c0(new TextEncoder().encode(`xtrata-music-hero:${e}:${t}:${n}`))).slice(0, 8), V_ = 317, X_ = (e) => typeof e == "number" && Number.isSafeInteger(e) && e >= 1 && e <= 999999999, G_ = 15 * 6e4, q_ = (e) => /iPhone|iPad|iPod/.test(e.userAgent) || /Macintosh/.test(e.userAgent) && e.maxTouchPoints > 1;
function Mf(e, t) {
  return e.standalone ? null : t ? "prompt" : q_(e) ? "ios" : null;
}
const Fa = {
  label: "Add to Home Screen",
  title: "Add it to your Home Screen",
  body: "Your phone only lets you do this from its own menu. It takes a few taps:",
  close: "Got it"
};
function K_(e) {
  var n;
  return /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/.test(e) ? "other" : Number(((n = /Version\/(\d+)/.exec(e)) == null ? void 0 : n[1]) ?? 0) >= 26 ? "safari-dots" : "safari";
}
function Y_(e) {
  return e === "safari-dots" ? { steps: ["Tap ••• at the bottom right of your screen", "Tap Share", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom-right" } : e === "safari" ? { steps: ["Tap the Share button at the bottom of your screen (a square with an arrow)", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom" } : { steps: ["Tap the Share button beside the address bar (a square with an arrow)", "Tap “Add to Home Screen”", "Tap Add"], where: "top-right" };
}
const Vr = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, W_ = (e) => {
  const t = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  t.setAttribute("viewBox", "0 0 26 26"), t.setAttribute("aria-hidden", "true");
  const n = document.createElementNS("http://www.w3.org/2000/svg", "path");
  return n.setAttribute("d", e), t.append(n), t;
};
function J_(e, t, n = "safari") {
  const r = Y_(n), s = Vr("div", "a2hs-sheet a2hs-sheet--" + r.where);
  s.setAttribute("role", "dialog"), s.setAttribute("aria-modal", "true"), s.setAttribute("aria-label", Fa.title);
  const o = Vr("div", "a2hs-card"), i = Vr("div", "a2hs-head"), a = Vr("img", "a2hs-icon");
  a.src = e, a.alt = "";
  const u = Vr("div");
  u.append(Vr("h2", "", Fa.title), Vr("p", "", Fa.body)), i.append(a, u);
  const d = Vr("ol", "a2hs-steps");
  r.steps.forEach((g, b) => {
    const k = Vr("li");
    k.append(Vr("i", "", String(b + 1)), Vr("span", "", g)), d.append(k);
  });
  const f = Vr("div", "a2hs-arrow");
  f.setAttribute("aria-hidden", "true"), f.append(W_(r.where === "top-right" ? "M13 22V5M6 12l7-7 7 7" : "M13 4v17M6 14l7 7 7-7"));
  const l = Vr("button", "a2hs-close", Fa.close);
  return l.type = "button", l.onclick = t, o.append(i, d, l), s.append(o, f), s.onclick = (g) => {
    g.target === s && t();
  }, s;
}
function Z_(e) {
  let t = null, n = null, r = !1;
  const s = () => {
    n == null || n.remove(), n = null, e.button.focus();
  }, o = () => {
    const i = r ? null : Mf(e.env(), !!t);
    e.button.hidden = !i, e.button.dataset.kind = i ?? "";
  };
  return e.button.setAttribute("aria-label", Fa.label), e.button.title = Fa.label, e.button.onclick = () => {
    var a;
    const i = Mf(e.env(), !!t);
    if (i === "prompt" && t) {
      const u = t;
      t = null;
      try {
        u.prompt();
      } catch {
      }
      o();
      return;
    }
    i === "ios" && !n && (n = J_(e.icon, s, K_(e.env().userAgent)), e.mount.append(n), (a = n.querySelector(".a2hs-close")) == null || a.focus());
  }, e.target.addEventListener("beforeinstallprompt", (i) => {
    i.preventDefault(), t = i, o();
  }), e.target.addEventListener("appinstalled", () => {
    r = !0, t = null, s(), o();
  }), o(), { sync: o, kind: () => r ? null : Mf(e.env(), !!t) };
}
const vw = document.getElementById("ppp");
vw && Q_(vw);
function Q_(e) {
  var N0, B0;
  const t = document.documentElement.dataset.radioPaidOnly === "true", n = document.getElementById("paidRadioStatus"), r = Lx(), s = (c) => e.querySelector(c), o = s(".ppp-frame"), i = /in the listening wallet|One more passkey check|backup words in the box/;
  let a = "";
  function u(c) {
    o.getClientRects().length || window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), requestAnimationFrame(() => {
      const h = o.getBoundingClientRect(), w = h.height > 0 && h.top >= 0 && h.bottom <= (window.innerHeight || document.documentElement.clientHeight);
      (c || !w) && o.scrollIntoView({ behavior: "smooth", block: "center" }), o.classList.remove("ppp-flash"), o.offsetWidth, o.classList.add("ppp-flash");
    });
  }
  let d = null;
  const f = async (c, h) => {
    const w = await fetch(c, { cache: "no-store", ...h, signal: AbortSignal.timeout(15e3) }), p = await w.json().catch(() => ({}));
    if (!w.ok) throw new Error((p == null ? void 0 : p.error) || `Request failed (${w.status}).`);
    return p;
  }, l = xT({
    now: Date.now,
    main: () => {
      const c = r.load();
      return c.isConnected && c.network === "mainnet" ? c.address : void 0;
    },
    config: (c) => f("/radio/listening-wallet/config?main=" + encodeURIComponent(c || "")),
    links: async (c) => (await f("/radio/listening-wallet/link?main=" + encodeURIComponent(c))).links ?? [],
    mainOf: async (c) => {
      var w;
      const h = (await f("/radio/listening-wallet/link?listening=" + encodeURIComponent(c))).links;
      return ((w = h == null ? void 0 : h.find((p) => p.listening === c)) == null ? void 0 : w.main) ?? null;
    },
    saveLink: async (c) => {
      await f("/radio/listening-wallet/link", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(c) });
    },
    bridge: async (c) => {
      d = document.createElement("iframe"), d.title = "Xtrata listening wallet", d.setAttribute("allow", `publickey-credentials-get ${c}; publickey-credentials-create ${c}`), d.referrerPolicy = "no-referrer";
      const h = new Promise((de, $e) => {
        d.addEventListener("load", () => de(), { once: !0 }), setTimeout(() => $e(new Error("The listening wallet did not load.")), 15e3);
      });
      d.src = c + "/", o.replaceChildren(d), await h;
      const w = new Sx({ walletOrigin: c, frame: d, timeoutMs: 30 * 6e4 }), p = /* @__PURE__ */ new Set([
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
        "listening.signListener",
        "listening.signCompilation"
      ]), G = (de, $e) => p.has(de) ? w.request(de, $e) : Promise.race([
        w.request(de, $e),
        new Promise((Me, yt) => setTimeout(() => yt(new Error("The listening wallet is not answering.")), 1e4))
      ]);
      return await G("listening.status"), { request: G };
    },
    chain: {
      verify: rT,
      balance: sT,
      account: oT,
      owner: iT,
      broadcast: aT,
      transaction: cT,
      confirmedNonce: async (c) => {
        const h = await fi(`/v2/accounts/${c}?proof=0`);
        if (!Number.isSafeInteger(h == null ? void 0 : h.nonce) || h.nonce < 0) throw new Error("Malformed account data.");
        return BigInt(h.nonce);
      }
    },
    signWithMain: (c, h) => Rl({ ...h, network: "mainnet", stxAddress: c }),
    deposit: (c, h, w) => new Promise((p, G) => lm({
      recipient: h,
      amount: w.toString(),
      memo: "Xtrata listening wallet",
      stxAddress: c,
      network: new iu(),
      appDetails: { name: "Xtrata Radio · pay-per-play", icon: "/favicon.svg" },
      onFinish: (de) => p(de.txId || ""),
      onCancel: () => G(new Error("Deposit cancelled. Nothing was sent.")),
      onError: G
    })),
    validate: lT,
    tabLock: (c) => new Promise((h) => {
      const w = navigator.locks;
      if (!(w != null && w.request)) {
        h(!0);
        return;
      }
      w.request("xtrata-ppp:" + c, { ifAvailable: !0 }, async (p) => {
        h(!!p), p && await new Promise(() => {
        });
      });
    }),
    store: {
      get: (c) => {
        try {
          return localStorage.getItem(c);
        } catch {
          return null;
        }
      },
      set: (c, h) => {
        try {
          localStorage.setItem(c, h);
        } catch {
        }
      }
    },
    changed: () => gt(l.snapshot()),
    // A gifted wallet returns to whoever paid for the gift (the gift record), else to its first funder.
    funder: (c) => {
      var h, w;
      return j.funder(c, () => fT(c, fi), !!((w = (h = l.snapshot().gate) == null ? void 0 : h.gifts) != null && w.enabled));
    },
    // Was this wallet gifted, and with which album? A failed request throws: it is never read as "not a gift".
    // Backup proofs (claude/radio-backup-proof.md): kept by the server so another device's wallet box can take one back.
    backups: {
      get: async (c) => {
        var h;
        return ET((h = await f("/radio/listening-wallet/backup?player=" + encodeURIComponent(c))) == null ? void 0 : h.backup);
      },
      save: async (c) => {
        await f("/radio/listening-wallet/backup", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(c) });
      }
    },
    giftInfo: async (c) => {
      const h = await f("/radio/gift/for?wallet=" + encodeURIComponent(c)), w = h == null ? void 0 : h.gift;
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
    awardStatus: async (c) => {
      const h = await f("/radio/awards/status?address=" + encodeURIComponent(c));
      if (typeof (h == null ? void 0 : h.state) != "string") throw new Error("Unreadable award status.");
      return h;
    },
    awardName: async (c) => {
      const h = await f("/radio/awards/name?address=" + encodeURIComponent(c));
      if ((h == null ? void 0 : h.name) !== null && typeof (h == null ? void 0 : h.name) != "string") throw new Error("Unreadable name.");
      return h.name;
    },
    awardNote: async (c, h) => {
      const w = await f("/radio/awards/note", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ address: c, name: h }) });
      if (typeof (w == null ? void 0 : w.record) != "string" || typeof (w == null ? void 0 : w.signature) != "string" || !Number.isSafeInteger(w == null ? void 0 : w.cls) || !Number.isSafeInteger(w == null ? void 0 : w.number) || !Number.isSafeInteger(w == null ? void 0 : w.plays)) throw new Error("Unreadable award note.");
      return { cls: w.cls, number: w.number, plays: w.plays, record: w.record, signature: w.signature, name: typeof w.name == "string" ? w.name : null };
    },
    history: (c, h) => gT(c, (w) => fi(w), h),
    likesChanged: () => {
      var c, h;
      (h = (c = window.XtrataRadio) == null ? void 0 : c.refreshLikes) == null || h.call(c);
    },
    likeState: async (c, h) => {
      const w = await f("/radio/chain-likes?" + new URLSearchParams({ wallet: c, ids: String(h) })), p = Array.isArray(w == null ? void 0 : w.rows) ? w.rows.find((G) => (G == null ? void 0 : G.id) === h) : null;
      if (!p || typeof p.liked != "boolean") throw new Error("Like state unavailable.");
      return { liked: p.liked, by: Array.isArray(p.by) ? p.by.filter((G) => typeof G == "string") : p.liked ? [c] : [] };
    },
    likeSent: (c, h) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-sent", { detail: { song: c, liked: h } })),
    nameOf: (c) => Bo(c) ?? void 0,
    likeConfirmed: (c, h) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-confirmed", { detail: { song: c, liked: h } })),
    likeFailed: (c) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-failed", { detail: { song: c } }))
  }), g = (c, h, w, p, G, de) => new Promise(($e, Me) => lm({
    recipient: p,
    amount: G.toString(),
    memo: de,
    stxAddress: w,
    network: new iu(),
    appDetails: { name: c, icon: "/favicon.svg" },
    onFinish: (yt) => $e(yt.txId || ""),
    onCancel: () => Me(new Error(h)),
    onError: Me
  })), b = (c, h) => new Promise((w, p) => {
    const [G, de] = h.split.contract.split(".");
    uL({
      contractAddress: G,
      contractName: de,
      functionName: "send-many",
      functionArgs: KL({ ...h.split, memo: h.memo }),
      postConditionMode: mi.Deny,
      postConditions: [_C(c, nc.Equal, BigInt(h.amount))],
      network: new iu(),
      stxAddress: c,
      appDetails: { name: "Xtrata Music · album", icon: "/favicon.svg" },
      onFinish: ($e) => w($e.txId || ""),
      onCancel: () => p(new Error("Payment cancelled. Nothing was sent.")),
      onError: p
    });
  }), k = (c) => j.incomingStarter() && c.canAnother && c.hadGift === !1 && !c.main && c.listening && !c.createdHere && !c.brandNew && ["locked", "ready", "fund", "over", "link"].includes(c.step) && !c.busy ? () => void l.create({ quick: !0, another: !0 }) : null, y = (c) => k(c) && c.canForget ? () => {
    L.start(c), gt(l.snapshot());
  } : null, L = PB({
    json: f,
    unlock: () => void l.unlock(),
    returnAll: () => void l.returnFunds("all"),
    forget: () => l.forget(),
    backup: () => void l.backup(),
    keepBoth: (c) => k(c),
    who: (c) => xt(c),
    changed: () => gt(l.snapshot()),
    store: {
      get: (c) => {
        try {
          return localStorage.getItem(c);
        } catch {
          return null;
        }
      },
      set: (c, h) => {
        try {
          h === null ? localStorage.removeItem(c) : localStorage.setItem(c, h);
        } catch {
        }
      }
    },
    dust: (c) => {
      var h;
      return BigInt(((h = c.gate) == null ? void 0 : h.limits.returnFee) ?? "3000");
    }
  }), U = () => ({ quick: !!j.incomingStarter(), ...L.claiming() ? { another: !0 } : {} }), j = QN({
    json: f,
    main: () => {
      const c = r.load();
      return c.isConnected && c.network === "mainnet" ? c.address : void 0;
    },
    pay: (c, h, w, p) => g("Xtrata Radio · gift", "Gift cancelled. Nothing was sent.", c, h, w, p),
    sign: (c, h) => Rl({ ...h, network: "mainnet", stxAddress: c }),
    giftSent: (c, h) => l.giftSent(c, h),
    claiming: (c) => l.giftClaiming(c),
    batchDays: () => {
      var c, h;
      return (h = (c = l.snapshot().gate) == null ? void 0 : c.gifts) == null ? void 0 : h.batchDays;
    },
    claimNew: (c) => k(c),
    replaceOld: (c) => y(c),
    album: { bind: (c) => l.bindAlbum(c), arrived: async (c, h, w, p) => {
      q.invalidate(), await l.albumArriving(c, h, w, p);
    } },
    who: (c) => xt(c),
    changed: () => gt(l.snapshot()),
    store: {
      get: (c) => {
        try {
          return localStorage.getItem(c);
        } catch {
          return null;
        }
      },
      set: (c, h) => {
        try {
          h === null ? localStorage.removeItem(c) : localStorage.setItem(c, h);
        } catch {
        }
      }
    },
    now: Date.now
  }), A = (c) => {
    Promise.resolve(l.openAlbum(c)).then(() => {
      if (!ul()) return;
      const h = l.snapshot();
      window.dispatchEvent(new CustomEvent(h.slot === c && !h.error ? "xtrata:radio-listen" : "xtrata:radio-panel"));
    });
  };
  let E;
  const M = (c) => {
    c !== E && (E = c, window.dispatchEvent(new CustomEvent("xtrata:radio-albums", { detail: { has: c } })));
  }, Y = document.getElementById("mastersBox"), re = Y ? h_(Y, {
    json: f,
    now: Date.now,
    changed: () => gt(l.snapshot()),
    signEdition: (c, h, w) => l.signEdition(c, h, w),
    signStatement: (c, h, w) => l.signEditionStatement(c, h, w),
    show: (c) => window.dispatchEvent(new CustomEvent(c === "you" ? "xtrata:radio-panel" : "xtrata:radio-masters-open")),
    play: (c) => {
      var h, w;
      (w = (h = window.XtrataRadio) == null ? void 0 : h.playToken) == null || w.call(h, c), window.dispatchEvent(new CustomEvent("xtrata:radio-listen"));
    }
  }) : null, q = lB({
    json: f,
    open: A,
    store: {
      get: (c) => {
        try {
          return localStorage.getItem(c);
        } catch {
          return null;
        }
      },
      set: (c, h) => {
        try {
          h === null ? localStorage.removeItem(c) : localStorage.setItem(c, h);
        } catch {
        }
      }
    },
    now: Date.now,
    changed: () => gt(l.snapshot()),
    archived: (c) => ge.isArchived(c)
  }), F = {
    get: (c) => {
      try {
        return localStorage.getItem(c);
      } catch {
        return null;
      }
    },
    set: (c, h) => {
      try {
        h === null ? localStorage.removeItem(c) : localStorage.setItem(c, h);
      } catch {
      }
    }
  }, S = b_(location.search, F);
  S.on && (document.documentElement.dataset.novice = S.preview ? "preview" : "1");
  const P = (c) => S.on && c.solo, K = S.on || (() => {
    try {
      return /[?&]albumpage=1\b/.test(location.search) || localStorage.getItem("xtrata.radio.albumpage") === "1";
    } catch {
      return !1;
    }
  })(), z = K ? document.getElementById("album") : null, te = {
    radio: () => window.XtrataRadio ?? null,
    topUp: (c) => void l.topUpAlbum(c),
    openPlayer: () => void l.openAlbum(0)
  }, W = z ? Qm(z, te) : null, ge = MB({
    json: f,
    main: () => {
      const c = r.load();
      return c.isConnected && c.network === "mainnet" ? c.address : void 0;
    },
    sign: (c, h) => Rl({ ...h, network: "mainnet", stxAddress: c }),
    signShelf: (c, h) => l.signShelf(c, h),
    pay: (c, h, w, p) => g("Xtrata Music · album", "Payment cancelled. Nothing was sent.", c, h, w, p),
    paySplit: b,
    // Paying with the player's own STX (claude/radio-pay-from-player.md): the wallet box shows and signs it.
    // The wallet box lives under You: from the Shop, go there while it asks, then back to the same edition.
    playerPay: {
      can: () => l.canPayFromPlayer(),
      balance: () => l.ownBalance(),
      fee: (c) => l.purchaseFee(c),
      pay: async (c, h) => {
        const w = document.documentElement.getAttribute("data-tab") === "shop";
        w && window.dispatchEvent(new CustomEvent("xtrata:radio-panel"));
        try {
          return await l.payFromPlayer(c, h);
        } finally {
          w && window.dispatchEvent(new CustomEvent("xtrata:radio-shop-open"));
        }
      }
    },
    album: { next: async (c) => {
      var h;
      return Number((h = await f("/radio/gift/slots?root=" + encodeURIComponent(c))) == null ? void 0 : h.next);
    }, bind: (c) => l.bindAlbum(c) },
    albumArrived: () => {
      q.invalidate(), gt(l.snapshot());
    },
    copies: (c, h) => {
      var w;
      return j.copies(c, h, ((w = l.snapshot().gate) == null ? void 0 : w.radioUrl) ?? null);
    },
    player: () => {
      const c = l.snapshot(), h = c.slot === 0 ? c.listening : c.root;
      return { address: h, unlocked: !!h && ["ready", "fund", "over", "link"].includes(c.step) };
    },
    open: (c) => Z(c, !0),
    who: (c) => xt(c),
    art: { song: (c, h) => h && xo(String(c)) || Kl(String(c)), cover: (c) => Ma(c) },
    audition: CB({
      changed: () => gt(l.snapshot()),
      quiet: () => {
        var h;
        const c = window.XtrataRadio;
        try {
          (h = c == null ? void 0 : c.getState) != null && h.call(c).playing && c.playPause();
        } catch {
        }
      }
    }),
    changed: () => gt(l.snapshot()),
    store: {
      get: (c) => {
        try {
          return localStorage.getItem(c);
        } catch {
          return null;
        }
      },
      set: (c, h) => {
        try {
          h === null ? localStorage.removeItem(c) : localStorage.setItem(c, h);
        } catch {
        }
      }
    },
    now: () => Date.now()
  }), _e = OB({
    json: f,
    player: () => {
      const c = l.snapshot(), h = c.slot === 0 ? c.listening : c.root;
      return { address: h, unlocked: !!h && ["ready", "fund", "over", "link"].includes(c.step) };
    },
    record: () => {
      const c = l.snapshot().award;
      return (c == null ? void 0 : c.state) === "claimed" && c.holds === !0 && !c.sendTx && Number.isSafeInteger(c.inscription) ? c.inscription : null;
    },
    copies: () => ge.all().filter((c) => Number.isSafeInteger(c.copy) && !!c.edition).map((c) => {
      var h, w;
      return { id: c.id, title: c.title, copy: c.copy, plays: !!((w = (h = c.edition) == null ? void 0 : h.terms) != null && w.plays) && c.edition.terms.plays !== "0" };
    }),
    sendInscription: (c, h) => l.sendInscription(c, h),
    sent: () => l.sentInscriptions(),
    signGive: (c, h, w) => l.signGive(c, h, w),
    gave: (c, h) => ge.gave(c, h),
    returnTo: () => {
      const c = l.snapshot();
      return c.returnToKind === "chosen" ? c.returnTo : void 0;
    },
    linked: () => l.snapshot().linked,
    setReturnTo: (c) => l.setReturnAddress(c),
    busy: () => !!l.snapshot().busy,
    changed: () => gt(l.snapshot()),
    explorer: (c) => `https://explorer.hiro.so/txid/${c}?chain=mainnet`,
    store: {
      get: (c) => {
        try {
          return localStorage.getItem(c);
        } catch {
          return null;
        }
      },
      set: (c, h) => {
        try {
          h === null ? localStorage.removeItem(c) : localStorage.setItem(c, h);
        } catch {
        }
      }
    }
  }), He = zB({
    json: f,
    player: () => {
      const c = l.snapshot(), h = c.slot === 0 ? c.listening : c.root, w = !!h && ["ready", "fund", "over", "link"].includes(c.step);
      return { root: h, unlocked: w, canSign: w && l.canListener() };
    },
    hasStacksWallet: () => Am(),
    signWallet: (c, h) => Rl({ ...h, network: "mainnet", stxAddress: c }),
    signListener: (c, h, w, p) => l.signListener(c, h, w, p),
    readOwn: () => l.listenerRead(),
    resolveName: async (c) => {
      var h;
      return ((h = await PN({ name: c, network: "mainnet" })) == null ? void 0 : h.address) ?? null;
    },
    showBox: () => u(!0),
    nameOf: (c) => Bo(c) ?? void 0,
    who: (c) => xt(c),
    busy: () => !!l.snapshot().busy,
    changed: () => gt(l.snapshot()),
    now: () => Date.now()
  }), N = GB({
    json: f,
    player: () => {
      const c = l.snapshot(), h = c.slot === 0 ? c.listening : c.root, w = !!h && ["ready", "fund", "over", "link"].includes(c.step);
      return { root: h, unlocked: w, canSign: w && l.canCompile() && l.canListener() };
    },
    songs: () => He.songsByWallet(),
    readSongs: () => He.readSongs(),
    mainWallet: () => He.mainWallet(),
    sign: (c, h) => l.signCompilation(c, h),
    who: (c) => xt(c),
    showBox: () => u(!0),
    copy: (c) => zh(c),
    link: (c) => `${location.origin}${location.pathname}?release=${c}`,
    busy: () => !!l.snapshot().busy,
    changed: () => gt(l.snapshot())
  }), H = z ? _B(z) : null, ae = "xtrata.radio.award.later.v1";
  let Ee = "ready", Ce = !1, Ne = (() => {
    try {
      return Date.now() - Number(localStorage.getItem(ae) || 0) < 24 * 36e5;
    } catch {
      return !1;
    }
  })(), pt = !1;
  const Qe = "xtrata.radio.tier.v1";
  let be = (() => {
    const c = F.get(Qe);
    return ql(c) ? ji(c) : null;
  })();
  const ne = (() => {
    try {
      return new URLSearchParams(location.search).get("mystery") === "1" && sessionStorage.setItem("xtrata.radio.mystery", "1"), sessionStorage.getItem("xtrata.radio.mystery") === "1";
    } catch {
      return !1;
    }
  })();
  function le(c) {
    var G;
    if (c.listening && c.slot === 0 && ["fund", "ready", "over"].includes(c.step) && !(c.gift && c.gift.drop === void 0)) {
      let de = null;
      try {
        de = c.gift && !c.gift.player && c.gift.drop === "players" ? GN(BigInt(c.gift.amount)) : null;
      } catch {
        de = null;
      }
      ((G = c.award) == null ? void 0 : G.state) === "claimed" && c.award.holds === !1 && (de = null), ((de == null ? void 0 : de.id) ?? null) !== ((be == null ? void 0 : be.id) ?? null) && (be = de, F.set(Qe, de ? de.id : null));
    }
    const h = document.documentElement;
    be ? h.dataset.tier = be.id : delete h.dataset.tier;
    const w = document.querySelector("#ppp .ppp-head h3");
    if (!w) return;
    let p = w.querySelector(".ppp-tier");
    if (!be) {
      p == null || p.remove();
      return;
    }
    p || (p = R("span", "", "ppp-tier"), w.append(p)), p.dataset.tier = be.id, p.textContent = `${be.mark} ${be.name.toUpperCase()} PLAYER`, p.title = `A ${be.name} player from the Xtrata Music giveaway`;
  }
  const C = (() => {
    var c;
    try {
      return !!((c = window.matchMedia) != null && c.call(window, "(display-mode: standalone)").matches) || navigator.standalone === !0;
    } catch {
      return !1;
    }
  })(), v = document.getElementById("a2hs");
  v && Z_({
    button: v,
    icon: "/radio/icons/app-192.png",
    mount: document.body,
    target: window,
    env: () => ({ userAgent: navigator.userAgent, maxTouchPoints: navigator.maxTouchPoints || 0, standalone: C })
  });
  let _ = S.on ? V_ : null, O = !1, Q = 0, oe = "";
  S.on && f("/radio/giveaway/players/intro").then((c) => {
    const h = c && c.song === null ? null : X_(c == null ? void 0 : c.song) ? c.song : _;
    h !== _ && !O && (_ = h, gt(l.snapshot()));
  }).catch(() => {
  });
  const Se = (() => {
    try {
      const c = Number(new URLSearchParams(location.search).get("n"));
      Number.isSafeInteger(c) && c >= 1 && c <= 1e5 && sessionStorage.setItem("xtrata.radio.spot", String(c));
      const h = Number(sessionStorage.getItem("xtrata.radio.spot"));
      return Number.isSafeInteger(h) && h >= 1 ? h : null;
    } catch {
      return null;
    }
  })(), ve = (c) => {
    var p, G, de;
    if (!O || _ === null) return !1;
    if (Date.now() - Q > G_ || c.step === "ready")
      return c.step !== "ready" && (O = !1), !1;
    const h = (G = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : G.call(p), w = Number((de = h == null ? void 0 : h.nowPlaying) == null ? void 0 : de.tokenId);
    return Date.now() - Q < 2e4 && !Number.isSafeInteger(w) ? !0 : w !== _ ? (O = !1, !1) : !0;
  };
  function ue() {
    const c = window.XtrataRadio;
    if (!(_ === null || !(c != null && c.playToken))) {
      O = !0, Q = Date.now(), l.holdFirstPlay(), gt(l.snapshot());
      try {
        c.playToken(_);
      } catch {
        O = !1;
      }
    }
  }
  const ee = () => {
    var p, G;
    if (!O || _ === null) return null;
    const c = (G = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : G.call(p), h = c != null && c.nowPlaying && Number(c.nowPlaying.tokenId) === _ ? c.nowPlaying : null, w = Id.get(_);
    return { title: (h == null ? void 0 : h.title) || (w == null ? void 0 : w.title) || "", artist: (h == null ? void 0 : h.artist) || (w == null ? void 0 : w.artist) || "", art: `/radio/artwork?id=${_}`, playing: !!(c != null && c.playing) };
  }, we = S.on && z ? wB(z) : null, Xe = Date.now();
  let ut = !1, Je = null, ft = (() => {
    try {
      return sessionStorage.getItem("xtrata.radio.novice.full") === "1";
    } catch {
      return !1;
    }
  })();
  const tt = () => {
    ft = !0;
    try {
      sessionStorage.setItem("xtrata.radio.novice.full", "1");
    } catch {
    }
    gt(l.snapshot());
  }, Te = (c, h) => {
    var de;
    if (!we || h || ft) return null;
    if (!c.gate || c.step === "loading" || (ut = !0), !ut) return Date.now() - Xe < 1e4 ? "checking" : null;
    if (!P(c) || L.active() && c.step !== "intro") return null;
    if (c.step === "intro" || c.step === "unsupported") return j.incomingStarter() ? "gift" : "new";
    if (c.step === "locked") return "back";
    const p = c.slot === 0 && !((de = c.gift) != null && de.player), G = p && !c.entries.some(($e) => $e.kind === "play");
    return c.step === "fund" && G ? c.depositPending ? "arriving" : "empty" : c.step === "ready" && p && (Je === "landed" || Je === "arriving" && (G || O)) ? "landed" : c.step === "loading" && Je !== "checking" ? Je : null;
  };
  let Ve = !1;
  const at = (() => {
    try {
      return z_(navigator.userAgent);
    } catch {
      return !1;
    }
  })();
  function jt(c, h, w = [], p) {
    if (!we) return;
    const G = p !== void 0 ? p : Te(c, h);
    if (Je = G, delete document.documentElement.dataset.noviceBoot, !G) {
      we.render(null, h);
      return;
    }
    const de = [...w];
    G === "arriving" && c.arrival && de.push(Ad(c.arrival)), c.step === "unsupported" ? de.push(R("p", "This browser cannot make a player. Open this page in Safari or Chrome.", "ppp-warn")) : c.error && de.push(R("p", c.error, "ppp-warn"));
    const $e = G === "gift" ? j.incomingStarter() : null;
    $e && (_ === null || at) && !Ve && c.step === "intro" && !c.busy && !c.armed && !c.error && !Zo && (Ve = !0, l.create({ quick: !0, ...L.claiming() ? { another: !0 } : {} })), we.render({
      mode: G,
      status: de,
      asking: !!c.busy || c.armed,
      busy: !!c.busy,
      canStart: (c.step === "intro" || c.step === "locked") && !Zo,
      plays: $e ? $e.plays : G === "landed" ? c.playsLeft : null,
      from: ($e == null ? void 0 : $e.from) ?? null,
      tier: be,
      mystery: ne,
      spot: Se,
      installed: C,
      intro: $e && _ !== null && !at && c.step === "intro" ? { ready: !0 } : null,
      now: ee(),
      albums: G === "landed" ? Vt.map((Me) => ({ title: Me.title, by: Me.subtitle, cover: Ma(Me.cover), run: () => {
        tt(), Z(Me, !0);
      } })) : [],
      claimNew: G === "back" ? k(c) : null,
      replaceOld: G === "back" ? y(c) : null,
      start: () => {
        $e && _ !== null && !at && ue(), l.create(U());
      },
      unlock: () => void l.unlock(),
      returning: () => void l.unlock(!0),
      restock: () => I(),
      full: () => {
        var en, vt, mt;
        const Me = window.XtrataRadio, yt = G === "landed" && !((vt = (en = Me == null ? void 0 : Me.getState) == null ? void 0 : en.call(Me)) != null && vt.playing);
        O = !1, tt(), yt && ((mt = Me == null ? void 0 : Me.playPause) == null || mt.call(Me));
      }
    });
  }
  we && setTimeout(() => {
    ut || gt(l.snapshot());
  }, 10100), Zc(() => {
    (we != null && we.showing() || document.documentElement.dataset.asking || ge.wantsArt()) && gt(l.snapshot());
  });
  const qe = H_({
    input: () => {
      var G, de, $e, Me;
      const c = l.snapshot();
      if (!["fund", "ready", "over"].includes(c.step)) return null;
      const h = c.slot === 0 ? { address: c.listening, balance: c.balance } : { address: c.root, balance: (G = c.likeFunds) == null ? void 0 : G.balance };
      if (!h.address) return null;
      const w = c.slot === 0 ? c.entries : [], p = w.filter((yt) => yt.kind === "play" && yt.status === "confirmed");
      return {
        playsLeft: h.balance === void 0 ? null : eo(h.balance),
        balance: h.balance,
        incoming: 0n,
        fee: BigInt(((de = c.gate) == null ? void 0 : de.limits.playFee) ?? "300"),
        address: h.address,
        switches: (($e = c.gate) == null ? void 0 : $e.restock) ?? {},
        backedUp: c.backedUp,
        done: p.length ? { plays: p.length, artists: new Set(p.map((yt) => yt.recipient)).size, likes: w.filter((yt) => yt.kind === "like" && yt.status === "confirmed" && yt.liked).length } : null,
        arriving: c.slot === 0 ? c.depositPending : !!((Me = c.likeFunds) != null && Me.pending)
      };
    },
    copyButton: (c, h, w, p) => Kr(c, h, w, p, () => {
      gt(l.snapshot());
    })
  }), I = () => {
    if (!l.snapshot().unproven) {
      qe.open();
      return;
    }
    l.prove().then((c) => {
      c && qe.open();
    });
  }, D = document.getElementById("albumList"), se = D ? Qm(D, te, { list: !0 }) : null, ce = "xtrata.radio.album.last.v1", ke = () => {
    try {
      const c = JSON.parse(localStorage.getItem(ce) || "null");
      return c && typeof c.root == "string" && Number.isSafeInteger(c.slot) && c.slot > 0 && c.player && Array.isArray(c.player.tracks) ? c : null;
    } catch {
      return null;
    }
  };
  let Ge = "";
  const ze = (c) => {
    const h = JSON.stringify(c);
    if (h !== Ge) {
      Ge = h;
      try {
        localStorage.setItem(ce, h);
      } catch {
      }
    }
  };
  let ot = null;
  window.XtrataRadioLikeHandler = (c) => {
    var w;
    if (!c || !Number.isSafeInteger(c.song) || c.song < 0) return !1;
    (w = l.snapshot().likeFunds) != null && w.album && (Ot = !0), ho();
    const h = ur(c.song, { title: c.title, artist: c.artist });
    return l.heart({ song: c.song, title: h.title || void 0, artist: h.artist || void 0, likedBy: Array.isArray(c.likedBy) ? c.likedBy : void 0 });
  };
  let lt;
  window.XtrataRadioListeningIdentity = () => {
    const c = l.snapshot();
    return c.solo && c.step !== "off" && c.step !== "elsewhere" ? c.listening : void 0;
  };
  const he = (c) => {
    var w, p;
    const h = window.XtrataRadioListeningIdentity();
    h !== lt && (lt = h, (p = (w = window.XtrataRadio) == null ? void 0 : w.refreshLikes) == null || p.call(w));
  };
  let Vt = [], on = 0, dn = !1, $ = null;
  const J = (c) => {
    var h, w;
    dn || !((w = (h = c.gate) == null ? void 0 : h.gifts) != null && w.enabled) || Date.now() - on < 6e4 || (on = Date.now(), f("/radio/gift/featured").then((p) => {
      Vt = (Array.isArray(p == null ? void 0 : p.players) ? p.players : []).filter((G) => G && typeof G.id == "string" && typeof G.title == "string" && Array.isArray(G.tracks) && G.tracks.length > 0).slice(0, 6), dn = !0, Vt.length && gt(l.snapshot());
    }).catch(() => {
    }));
  }, ie = (c) => {
    var h;
    return $ && c.slot === 0 && !((h = c.gift) != null && h.player) && ["ready", "fund", "loading"].includes(c.step) ? $ : null;
  }, Z = (c, h = !1) => {
    var p, G;
    $ = c, gt(l.snapshot());
    const w = c && h ? Ur(c)[0] : null;
    w && ((G = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || G.call(p, w.id));
  }, fe = /* @__PURE__ */ new Map(), xe = () => {
    var yt, en, vt, mt, At, We, qt, dt, _n;
    const c = l.snapshot(), h = [], w = /* @__PURE__ */ new Set(), p = (nt) => Ur(nt).map((Kt) => ({ id: Kt.id, title: Kt.title })), G = (nt) => {
      var ir, vs;
      const Kt = (ir = nt == null ? void 0 : nt.edition) == null ? void 0 : ir.content, Mn = typeof ((vs = Kt == null ? void 0 : Kt.notes) == null ? void 0 : vs.liner) == "string" && Kt.notes.liner ? Kt.notes.liner : "", no = Array.isArray(Kt == null ? void 0 : Kt.songNotes) ? Kt.songNotes.filter((er) => Number.isSafeInteger(er == null ? void 0 : er.id) && typeof (er == null ? void 0 : er.note) == "string") : [];
      return { ...Mn ? { liner: Mn } : {}, ...no.length ? { songNotes: Object.fromEntries(no.map((er) => [er.id, er.note])) } : {} };
    };
    fe.clear();
    const de = c.slot === 0 && !((yt = c.gift) != null && yt.player);
    for (const nt of Vt)
      w.add(nt.id), fe.set(nt.id, nt), h.push({ key: "f:" + nt.id, id: nt.id, title: nt.title, by: nt.subtitle, format: "cd", songs: p(nt), removable: !1, archived: ge.isArchived(nt.id), playing: de && ($ == null ? void 0 : $.id) === nt.id });
    const $e = new Set(q.all().map((nt) => {
      var Kt;
      return (Kt = nt.player) == null ? void 0 : Kt.id;
    }).filter(Boolean)), Me = new Map(ge.all().map((nt) => [nt.id, nt]));
    for (const nt of ge.all()) {
      if (w.has(nt.id) || $e.has(nt.id)) continue;
      w.add(nt.id), fe.set(nt.id, nt);
      const Kt = (vt = (en = nt.edition) == null ? void 0 : en.content) == null ? void 0 : vt.size;
      h.push({
        key: "r:" + nt.id,
        id: nt.id,
        title: nt.title,
        by: nt.subtitle || xt(nt.artist),
        format: ((At = (mt = nt.edition) == null ? void 0 : mt.content) == null ? void 0 : At.format) === "vinyl" ? "vinyl" : "cd",
        songs: p(nt),
        ...G(nt),
        ...nt.copy ? { copy: Kt ? `No. ${nt.copy} of ${Kt.toLocaleString()}` : `No. ${nt.copy}` } : {},
        removable: !0,
        archived: ge.isArchived(nt.id),
        playing: de && ($ == null ? void 0 : $.id) === nt.id
      });
    }
    for (const nt of q.all()) {
      const Kt = nt.player;
      if (!Kt) continue;
      fe.set("s:" + nt.slot, Kt);
      const Mn = Me.get(Kt.id), no = (qt = (We = Mn == null ? void 0 : Mn.edition) == null ? void 0 : We.content) == null ? void 0 : qt.size;
      h.push({
        key: "s:" + nt.slot,
        id: Kt.id,
        title: Kt.title,
        by: Kt.subtitle,
        format: ((_n = (dt = Mn == null ? void 0 : Mn.edition) == null ? void 0 : dt.content) == null ? void 0 : _n.format) === "vinyl" ? "vinyl" : "cd",
        songs: p(Kt),
        ...G(Mn),
        ...Mn != null && Mn.copy ? { copy: no ? `No. ${Mn.copy} of ${no.toLocaleString()}` : `No. ${Mn.copy}` } : {},
        removable: !1,
        archived: ge.isArchived(Kt.id),
        playing: c.slot === nt.slot
      });
    }
    return h;
  }, Ze = () => window.dispatchEvent(new CustomEvent("xtrata:radio-listen")), Ke = (c) => {
    var h, w;
    c && ((w = (h = window.XtrataRadio) == null ? void 0 : h.playToken) == null || w.call(h, c));
  }, ct = R2({
    albums: xe,
    songArt: (c) => xo(String(c)) || Kl(String(c)) || "",
    now: () => {
      var w, p, G;
      const c = (p = (w = window.XtrataRadio) == null ? void 0 : w.getState) == null ? void 0 : p.call(w), h = Number((G = c == null ? void 0 : c.nowPlaying) == null ? void 0 : G.tokenId);
      return { id: Number.isSafeInteger(h) ? h : null, playing: !!(c != null && c.playing) };
    },
    art: (c) => {
      var p;
      const h = fe.get(c.key.startsWith("s:") ? c.key : c.id), w = h ? (p = Ur(h)[0]) == null ? void 0 : p.id : void 0;
      return (h == null ? void 0 : h.cover) != null && Ma(h.cover) || ((h == null ? void 0 : h.cover) != null ? xo(String(h.cover)) : "") || (w ? xo(String(w)) : "");
    },
    play: (c, h) => {
      const w = l.snapshot();
      if (c.key.startsWith("s:")) {
        const de = Number(c.key.slice(2));
        if (w.slot === de) {
          Ke(h), Ze();
          return;
        }
        Promise.resolve(l.openAlbum(de)).then(() => {
          const $e = l.snapshot();
          if ($e.slot !== de || $e.error) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-panel"));
            return;
          }
          setTimeout(() => Ke(h), 300), Ze();
        });
        return;
      }
      const p = fe.get(c.id);
      if (!p) return;
      const G = () => {
        if (c.playing && !h) {
          Ze();
          return;
        }
        Z(p, !h), Ke(h), Ze();
      };
      w.slot > 0 ? Promise.resolve(l.openAlbum(0)).then(() => {
        l.snapshot().slot === 0 && G();
      }) : G();
    },
    stop: (c) => {
      c.key.startsWith("s:") ? l.openAlbum(0) : Z(null);
    },
    archive: (c, h) => void ge.putAway(c.id, h),
    remove: (c) => void ge.removeAlbum(c.id),
    note: () => ge.note(),
    busy: () => ge.busy()
  }), Qt = document.getElementById("shopBox"), Et = () => document.documentElement.getAttribute("data-tab");
  let Ht = !1;
  const Xt = Qt ? o_({
    json: f,
    who: (c) => xt(c),
    coverArt: (c) => {
      var w;
      const h = (w = Ur(c)[0]) == null ? void 0 : w.id;
      return c.cover != null && Ma(c.cover) || (c.cover != null ? xo(String(c.cover)) : "") || (h ? xo(String(h)) : "");
    },
    songArt: (c) => xo(String(c)) || Kl(String(c)) || "",
    now: () => {
      var w, p, G;
      const c = (p = (w = window.XtrataRadio) == null ? void 0 : w.getState) == null ? void 0 : p.call(w), h = Number((G = c == null ? void 0 : c.nowPlaying) == null ? void 0 : G.tokenId);
      return { id: Number.isSafeInteger(h) ? h : null, playing: !!(c != null && c.playing) };
    },
    playing: (c) => {
      var w;
      const h = l.snapshot();
      return h.slot === 0 && !((w = h.gift) != null && w.player) && ($ == null ? void 0 : $.id) === c.id;
    },
    // Played from the listener's own player, with their own plays (as any album on the rack), staying in the shop.
    play: (c, h) => {
      const w = () => {
        if (!h && ($ == null ? void 0 : $.id) === c.id) {
          Ze();
          return;
        }
        Z(c, !h), Ke(h);
      };
      l.snapshot().slot > 0 ? Promise.resolve(l.openAlbum(0)).then(() => {
        l.snapshot().slot === 0 && w();
      }) : w();
    },
    stop: () => Z(null),
    buyBox: (c) => ge.buyBox(c),
    buyState: () => ge.buyState(),
    owned: (c) => ge.owned(c),
    changed: () => gt(l.snapshot()),
    walkUrl: "https://xtrata.xyz/music/shop",
    store: {
      get: (c) => {
        try {
          return localStorage.getItem(c);
        } catch {
          return null;
        }
      },
      set: (c, h) => {
        try {
          h === null ? localStorage.removeItem(c) : localStorage.setItem(c, h);
        } catch {
        }
      }
    }
  }) : null, Gt = () => {
    if (!Xt || !Qt) return;
    const c = Xt.render(Et() === "shop");
    Qt.firstChild !== c && Qt.replaceChildren(c), Xt.wants() && Et() !== "shop" && !Ht && (Ht = !0, window.dispatchEvent(new CustomEvent("xtrata:radio-shop-open")));
  };
  window.addEventListener("xtrata:radio-tab", () => gt(l.snapshot())), Xt && ((N0 = document.querySelector("#tabs [data-t=shop]")) == null || N0.removeAttribute("hidden"));
  let $t = Gh(), Tn = null;
  const Kn = (c) => {
    const h = S.preview && !Zo && c.step === "intro" ? j.incomingAlbum() : null;
    return h ? ($t = _f($t, { kind: "offer", album: h.player.id, already: G2(F).includes(h.player.id) }), su($t) ? h.player : null) : ($t = _f($t, { kind: "withdraw" }), null);
  }, fn = (c) => {
    const h = $t.phase;
    $t = _f($t, c), $t.phase !== h && ($t.album && ($t.phase === "playing" || $t.phase === "done") && I_(F, $t.album), gt(l.snapshot()));
  };
  setInterval(() => {
    $t.phase === "playing" && fn({ kind: "tick", at: Date.now() });
  }, 5e3);
  let Co = "", Fr, ha = !1, Nr = !1, pa;
  const Lo = (c, h) => {
    var nt, Kt, Mn, no, ir, vs, er, rt, tn, sn;
    const w = window.XtrataRadio;
    if (!(w != null && w.setGiftPlayer) || !(w != null && w.setGiftStop)) return;
    const p = h.depositPending && c.step === "fund" && ((nt = c.giftStop) == null ? void 0 : nt.reason) === "out" ? { reason: "arriving", text: "YOUR PLAYS ARE ARRIVING" } : c.giftStop, G = Tn, de = ve(c), $e = p ? P(c) ? v_(p.reason, p.text) : p.text : null, Me = G || de ? null : $e ?? (t && (!((Kt = c.gate) != null && Kt.here) || c.step === "off") ? "PAID RADIO IS UNAVAILABLE" : null), yt = c.slot === 0 && !((Mn = c.gift) != null && Mn.player) && !c.entries.some((Wn) => Wn.kind === "play"), en = !!we && !ft && P(c) && (c.step === "intro" || c.step === "unsupported" || c.step === "locked" || c.step === "fund" && yt), vt = (p == null ? void 0 : p.reason) === "arriving" || (p == null ? void 0 : p.reason) === "tab" || en, mt = !!Me && !vt, At = mt ? null : Me;
    mt !== pa && ((no = w.setSample) == null || no.call(w, mt), pa = mt), At && At !== Fr && (w.setGiftStop(At), Fr = At);
    const We = c.step === "off" || c.step === "elsewhere" ? null : ((ir = c.gift) == null ? void 0 : ir.player) ?? G ?? ie(c) ?? null, qt = We ? We.id + ":" + We.cover + ":" + We.tracks.map((Wn) => Wn.id).join(",") : "";
    qt !== Co && (w.setGiftPlayer(We ? { id: We.id, title: We.title, subtitle: We.subtitle, tracks: Ur(We).map((Wn) => Wn.id), hidden: ((vs = RL(We)) == null ? void 0 : vs.id) ?? null, cover: We.cover } : null), Co = qt), At !== Fr && (w.setGiftStop(At), Fr = At);
    const dt = !de && (p == null ? void 0 : p.reason) === "arriving";
    dt !== Nr && ((er = w.setGiftWait) == null || er.call(w, dt), Nr = dt);
    const _n = !!We && (!!G || !!((rt = c.albumLock) != null && rt.locked));
    _n !== ha && ((tn = w.setGiftLock) == null || tn.call(w, _n), ha = _n), ["locked", "intro", "wrong-wallet", "unsupported", "connect", "not-invited", "off", "elsewhere"].includes(c.step) && ((sn = w.forgetWallets) == null || sn.call(w));
  };
  let Ot = !1;
  const wn = /* @__PURE__ */ new Map(), ga = (c) => {
    if (!(c.step === "fund" && !c.depositPending && !!c.gift && !!c.listening && c.balance === 0n && !c.entries.some((p) => p.kind === "play") && (c.brandNew || c.createdHere))) return null;
    let w = wn.get(c.listening);
    return w === void 0 && (w = Date.now(), wn.set(c.listening, w)), Date.now() - w < Ru ? w : null;
  }, ya = (c) => c.step === "fund" && !c.depositPending && !!c.gift && c.balance === 0n && !c.entries.some((h) => h.kind === "play") && !!c.listening && wn.has(c.listening), To = (c) => c ? c.slice(0, 6) + "…" + c.slice(-4) : "", eo = (c) => {
    const h = l.snapshot().playCost || 350n;
    return c > Cn ? Number((c - Cn) / h) : 0;
  }, bn = (c) => (Number(c) / 1e6).toFixed(c < 1000n ? 6 : 4), Yn = (c) => {
    const h = Math.round((Date.now() - c) / 6e4);
    return h < 1 ? "now" : h < 60 ? `${h}m` : h < 1440 ? `${Math.round(h / 60)}h` : `${Math.round(h / 1440)}d`;
  }, Br = (c) => `https://explorer.hiro.so/txid/${c}?chain=mainnet`, R = (c, h = "", w = "") => {
    const p = document.createElement(c);
    return h && (p.textContent = h), w && (p.className = w), p;
  }, ht = (c, h, w = "") => {
    const p = R("button", c, w);
    return p.type = "button", p.onclick = h, p;
  }, Xn = (c, h) => {
    const w = R("a", c);
    return w.href = h, w.target = "_blank", w.rel = "noopener", w;
  }, Si = 6, ma = 20;
  let ys = !1, _r = !1;
  const No = (c) => {
    const h = Math.round((Date.now() - c) / 6e4);
    return h < 1 ? "just now" : h < 60 ? `${h} min ago` : h < 1440 ? `${Math.round(h / 60)} h ago` : `${Math.round(h / 1440)} ${Math.round(h / 1440) === 1 ? "day" : "days"} ago`;
  };
  Zc(() => {
    _r && gt(l.snapshot());
  });
  let Jo = null, xi = location.hash === "#give";
  xi && history.replaceState(null, "", location.pathname + location.search);
  let ms = !1;
  const gc = HN((c) => dN({ address: c, network: "mainnet" }), () => gt(l.snapshot())), Bo = (c) => gc.get(c), Zo = g_(navigator.userAgent), ki = (c, h) => {
    const w = navigator.userAgent, p = m_(w), G = `${location.origin}${location.pathname}${h ? `#gift=${h}` : ""}`, de = [R("p", `You are in ${c}'s built-in browser, where passkeys often do not work. Open this page in ${p} to make your ${S.on ? "player" : "listening wallet"}${h ? S.on ? " and open your gift" : " and claim your gift" : ""}.`, "ppp-warn")], $e = R("div", "", "ppp-open-row"), Me = y_(G, w);
    if (Me) {
      const yt = R("a", `Open in ${p}`, "primary ppp-open-in");
      yt.href = Me, yt.dataset.homeAction = "radio:open-in-browser", $e.append(yt);
    }
    return $e.append(Kr("copy-page-link", "Copy link", () => G, Me ? "" : "primary", () => gt(l.snapshot()))), de.push($e, R("p", `If that does not open ${p}, use ${c}'s menu (••• or ⋮) and choose "Open in ${p === "your browser" ? "browser" : p}", or paste the copied link there.`, "ppp-mute")), de;
  }, xt = (c) => Bo(c) ?? To(c), to = (c) => c.slice(0, 2).map(xt).join(" and ") + (c.length > 2 ? ` and ${c.length - 2} more` : ""), ws = /* @__PURE__ */ new Map();
  let fo = !1;
  const jr = (c) => !c || /^(?:Inscription )?#\d+$/.test(c.trim()), ho = () => {
    fo || (fo = !0, fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((c) => c.ok ? c.json() : null).then((c) => {
      for (const h of Array.isArray(c == null ? void 0 : c.tracks) ? c.tracks : []) {
        const w = Number(h == null ? void 0 : h.id);
        Number.isSafeInteger(w) && ws.set(w, { title: typeof h.title == "string" ? h.title : void 0, artist: typeof h.artist == "string" ? h.artist : void 0 });
      }
      gt(l.snapshot());
    }).catch(() => {
      fo = !1;
    }));
  }, ur = (c, h) => {
    const w = ws.get(c), p = jm(c, [w == null ? void 0 : w.title, h == null ? void 0 : h.title].find((de) => !jr(de)) || ""), G = Dm(c, (w == null ? void 0 : w.artist) || (h == null ? void 0 : h.artist) || "");
    return { title: p, artist: G };
  }, Qo = (c) => {
    const { title: h, artist: w } = ur(c.song, c);
    return h ? `“${h}”${w ? ` — ${w}` : ""}` : `Song #${c.song}${w ? ` — ${w}` : ""}`;
  }, bs = { confirmed: "ppp-ok", pending: "ppp-warn", signed: "ppp-warn", unknown: "ppp-warn", prepared: "ppp-warn", failed: "ppp-bad", cancelled: "ppp-mute" }, yc = { confirmed: "confirmed", pending: "confirming", signed: "sending", unknown: "checking", prepared: "preparing", failed: "failed", cancelled: "cancelled" };
  function mc(c) {
    return ["elsewhere", "connect", "not-invited", "unsupported", "loading"].includes(c.step) ? ["", ""] : c.step === "wrong-wallet" ? ["WRONG WALLET", "warn"] : c.step === "over" ? ["TOO MUCH", "bad"] : c.step === "locked" ? ["LOCKED", "mute"] : c.step === "intro" || c.step === "link" ? ["", ""] : c.step === "fund" ? c.depositPending ? ["ON ITS WAY", "warn"] : c.entries.length ? ["NO PLAYS", "bad"] : ["ADD PLAYS", "warn"] : c.payingOn && c.session && c.session.playsLeft > 0 ? ["ON", "ok"] : ["OFF", "mute"];
  }
  function xr(c, h, w = "", p) {
    const G = R("dt", c), de = R("dd", h, w);
    return p && de.append(" ", p), [G, de];
  }
  const kr = document.getElementById("ppp-top"), yn = () => {
    window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), (o.hidden || o.classList.contains("ppp-frame--rest") ? e : o).scrollIntoView({ behavior: "smooth", block: "center" }), e.classList.remove("ppp-flash"), e.offsetWidth, e.classList.add("ppp-flash");
  }, dr = () => {
    var h;
    const c = window.XtrataRadioConnectStacks;
    c ? c() : (h = document.getElementById("radio-wallet-connect")) == null || h.click();
  }, vi = () => {
    var h, w;
    const c = l.snapshot();
    if (c.step === "connect" || c.step === "wrong-wallet") {
      dr();
      return;
    }
    if (c.step === "elsewhere" && ((h = c.gate) != null && h.radioUrl)) {
      location.href = c.gate.radioUrl;
      return;
    }
    if (c.step === "locked" && !c.armed && !c.busy && l.unlock(), c.step === "ready" && ((w = c.giftStop) == null ? void 0 : w.reason) === "off" && !c.busy && l.switchOn(), c.step === "fund" && c.solo && !c.depositPending && !c.busy) {
      I();
      return;
    }
    yn();
  };
  kr && (kr.onclick = vi);
  const po = (c, h, w, p = "") => c.standIn && !c.mainConnected ? ht(`Connect ${xt(c.standIn)} to add STX`, dr, p) : ht(h, w, p), Ai = (c) => {
    l.useLinked(c).then(() => yn());
  };
  let go = null;
  const es = () => {
    const c = mw(l.snapshot(), xt);
    return c.length ? go || (go = new Promise((h) => {
      var vt;
      const w = R("dialog", "", "ppp-connect");
      w.setAttribute("aria-labelledby", "ppp-connect-title");
      let p = null;
      const G = (mt) => {
        p = mt, w.close();
      };
      w.addEventListener("close", () => {
        w.remove(), go = null, h(p);
      }), w.addEventListener("click", (mt) => {
        mt.target === w && G(null);
      });
      const de = (mt, At, We, qt, dt = !1) => {
        const _n = R("button", "", "ppp-connect__opt " + We);
        return _n.type = "button", _n.disabled = dt, _n.onclick = qt, _n.append(R("b", mt), R("span", At)), _n;
      }, $e = R("h2", "Connect to Xtrata Music", "ppp-connect__title");
      $e.id = "ppp-connect-title";
      const Me = c.map((mt) => de(mt.label, mt.detail, "is-music", () => {
        if (G("music"), mt.action === "linked" && mt.main) {
          Ai(mt.main);
          return;
        }
        const At = mw(l.snapshot(), xt).find((We) => We.action !== "linked");
        (At == null ? void 0 : At.action) === "create" ? l.create() : (At == null ? void 0 : At.action) === "unlock" && l.unlock(), yn();
      }, !!mt.disabled)), yt = de("Xverse or Leather", "If you already use one.", "is-stacks", () => G("stacks")), en = ht("Cancel", () => G(null), "quiet ppp-connect__cancel");
      w.append($e, ...Me, yt, en), document.body.appendChild(w), w.showModal(), (vt = Me.find((mt) => !mt.disabled)) == null || vt.focus();
    }), go) : Promise.resolve("stacks");
  };
  window.XtrataRadioConnectChooser = es;
  const Nn = document.getElementById("playerId");
  let Ei = 0, yo = "";
  Nn && (Nn.onclick = async () => {
    const c = Nn.dataset.address;
    if (!c) return;
    const h = await zh(c);
    Ei = Date.now(), Nn.classList.toggle("is-copied", h), Nn.querySelector(".who-t").textContent = h ? "Copied ✓" : "Copy failed", setTimeout(() => {
      Date.now() - Ei >= 1400 && (Nn.classList.remove("is-copied"), yo = "", wa(l.snapshot()));
    }, 1500);
  });
  function wa(c) {
    if (!Nn) return;
    const h = hw(c);
    if (Nn.hidden = !h, !h) {
      delete Nn.dataset.address, yo = "";
      return;
    }
    if (Date.now() - Ei < 1400) return;
    const w = Bo(h), p = w ? i_(w) : s_(h);
    if (p + h === yo) return;
    yo = p + h, Nn.dataset.address = h, Nn.classList.toggle("is-name", !!w), Nn.querySelector(".who-t").textContent = p;
    const G = `Your player${w ? ` · ${w}` : ""} · ${h}. Tap to copy the address.`;
    Nn.title = G, Nn.setAttribute("aria-label", G);
  }
  function Ss(c) {
    if (wa(c), !kr) return;
    const h = (G, de, $e) => {
      kr.hidden = !1, kr.className = "ppp-top" + (de ? " is-" + de : ""), kr.replaceChildren(R("span", "", "dot"), document.createTextNode(G)), kr.title = $e;
    }, w = (G) => {
      h("", "on", "Every play counts for the song’s owner");
      const de = R("span");
      de.append(`${G.toLocaleString()} plays`, R("span", " left", "ppp-top-left")), kr.append(de);
    }, p = c.session ? Math.min(c.session.playsLeft, c.playsLeft) : 0;
    switch (c.step) {
      case "off":
      case "not-invited":
      case "unsupported":
        kr.hidden = !0;
        return;
      case "elsewhere":
        return h("Xtrata Music", "quiet", "Open Xtrata Music");
      case "connect":
        kr.hidden = !0;
        return;
      case "intro":
        return h("Set up your player", "", "Create a passkey listening wallet");
      case "wrong-wallet":
        return h(`Connect ${xt(c.linked)}`, "warn", `This device's listening wallet belongs to ${xt(c.linked)}. Connect that wallet to pay artists or like songs.`);
      case "locked":
        return h("Unlock", "", "One tap with your face or fingerprint");
      case "link":
        return h("Finish setup", "warn", "Link the listening wallet to your main wallet");
      case "fund":
        return c.depositPending ? h("Plays on their way", "quiet", "Plays start by themselves when they land") : h(c.entries.some((G) => G.kind === "play") ? "No plays left · add plays" : "Add plays", "warn", "Add plays to keep listening");
      case "over":
        return c.phrase ? h("Back up your player", "warn", "Write down your 24 backup words to hold more than 1 STX and keep playing") : h("Too much in your player", "warn", "Return the extra to keep counting plays");
      case "loading":
        return h("Xtrata Music", "quiet", "Checking your player");
      case "ready":
        return c.payingOn && p > 0 && !c.giftStop ? w(p) : h("Plays off · switch on", "off", "Plays are switched off");
    }
  }
  const Qn = document.getElementById("pppNudge"), ts = document.getElementById("onair");
  (B0 = Qn == null ? void 0 : Qn.querySelector("button")) == null || B0.addEventListener("click", () => vi());
  const x = {
    connect: "Connect your player to hear whole songs",
    intro: "Set up your player to hear whole songs",
    locked: "Unlock your player to hear whole songs",
    "wrong-wallet": "Switch wallets to hear whole songs",
    link: "Finish setup to hear whole songs",
    fund: "Previews only: no plays left",
    over: "Return the excess to hear whole songs",
    ready: "Music support is paused"
  }, B = {
    elsewhere: "Open",
    connect: "Connect",
    "wrong-wallet": "Switch wallet",
    intro: "Set up",
    locked: "Unlock",
    link: "Finish setup",
    fund: "Add plays",
    over: "Fix it",
    ready: "Switch on"
  }, m = document.getElementById("claimCard");
  let T = !1, V = 0, X = 0;
  function Le(c) {
    if (!m) return;
    const h = (c.step === "intro" || c.step === "connect" || c.step === "elsewhere") && !c.gift;
    h && !T && (T = !0, f("/radio/giveaway/players").then((p) => {
      (p == null ? void 0 : p.state) !== "open" || typeof p.free != "number" || typeof p.total != "number" || p.free <= 0 || (V = p.free, X = p.total, Le(l.snapshot()));
    }).catch(() => {
    })), m.hidden = !(h && V > 0);
    const w = m.querySelector(".claim-n");
    w && V > 0 && (w.textContent = `${V.toLocaleString()} of ${X.toLocaleString()} left`);
  }
  const pe = document.getElementById("youStatus");
  function je(c) {
    if (!pe || c.step === "loading") return;
    const h = c.session ? Math.min(c.session.playsLeft, c.playsLeft) : 0, w = c.step === "ready" && c.payingOn && h > 0 && !c.giftStop, p = c.step === "intro" || c.step === "connect" || c.step === "elsewhere";
    pe.dataset.on = w ? "1" : "0";
    const G = pe.querySelector("b"), de = pe.querySelector(".you-status__t > span");
    !G || !de || (G.textContent = w ? "Connected to Xtrata Music" : p ? "No player connected" : "Your player is not connected", de.textContent = w ? "Every play goes to the artist, and your likes are saved." : p ? "Connect a player to play songs and pay the artists you listen to." : c.step === "locked" ? "Unlock it below to carry on listening." : "See below for what it needs.");
  }
  function Ye(c) {
    if (c.step === "loading") return;
    const h = c.session ? Math.min(c.session.playsLeft, c.playsLeft) : 0, w = c.step === "ready" && c.payingOn && h > 0 && !c.giftStop, p = c.step === "fund" && c.depositPending, G = c.step === "elsewhere" && !t, de = w || p || G ? "" : x[c.step] ?? "", $e = w ? "on" : G ? "free" : de ? "off" : "";
    $e ? document.documentElement.dataset.ppp = $e : delete document.documentElement.dataset.ppp, ts && (ts.hidden = !$e || $e === "free", ts.querySelector(".onair-sub").textContent = w ? `${h.toLocaleString()} plays left` : "Plays off"), Qn && (Qn.hidden = $e !== "off" && $e !== "free", Qn.classList.toggle("is-free", $e === "free"), $e === "free" ? (Qn.querySelector(".nudge-t").textContent = "You’re on the free player", Qn.querySelector(".nudge-s").textContent = "This one doesn’t pay anyone. To join the new music economy, where every play pays the artist on-chain, get yourself an album player.", Qn.querySelector("button").textContent = "Get a player") : $e === "off" && (Qn.querySelector(".nudge-t").textContent = de, Qn.querySelector(".nudge-s").textContent = P(c) && c.step === "intro" ? E_ : "Until then you hear the first 30 seconds of each song.", Qn.querySelector("button").textContent = B[c.step] ?? "Start"));
  }
  let kt = "";
  function It(c) {
    var de;
    let h = e.querySelector(".ppp-move");
    if (!h) {
      const $e = e.querySelector(".ppp-wallets");
      if (!$e) return;
      h = document.createElement("details"), h.className = "ppp-fold ppp-move", h.append(R("summary", "⇄ Move to another player"), R("div", "", "ppp-move-body")), (e.querySelector(".ppp-compile") ?? e.querySelector(".ppp-umbrella:not(.ppp-compile)") ?? $e).after(h);
    }
    h.ontoggle ?? (h.ontoggle = () => gt(l.snapshot()));
    const w = c.slot === 0 && !!c.listening && ["ready", "fund", "over", "link"].includes(c.step);
    if (h.hidden = !w, !w) return;
    const p = h.querySelector(".ppp-move-body"), G = _e.body(h.open);
    p.contains(document.activeElement) && ((de = document.activeElement) == null ? void 0 : de.tagName) === "INPUT" || p.replaceChildren(...G ?? []);
  }
  function Bn(c) {
    let h = e.querySelector(".ppp-umbrella:not(.ppp-compile)");
    if (!h) {
      const Me = e.querySelector(".ppp-wallets");
      if (!Me) return;
      h = document.createElement("details"), h.className = "ppp-fold ppp-umbrella", h.append(R("summary", "👥 Your wallets"), R("div", "", "ppp-umbrella-body")), Me.after(h);
    }
    He.walking() && (h.open = !0), h.ontoggle ?? (h.ontoggle = () => gt(l.snapshot()));
    const w = c.slot === 0 && !!c.listening && ["ready", "fund", "over", "link"].includes(c.step);
    if (h.hidden = !w, !w) return;
    const p = h.querySelector(".ppp-umbrella-body"), G = He.body(h.open), de = He.summary();
    h.querySelector("summary").textContent = "👥 Your wallets" + (de ? " · " + de : "");
    const $e = document.activeElement;
    $e && p.contains($e) && $e.tagName === "INPUT" && $e.type === "text" || p.replaceChildren(...G ?? []);
  }
  function Sn(c) {
    let h = e.querySelector(".ppp-compile");
    if (!h) {
      const $e = e.querySelector(".ppp-umbrella:not(.ppp-compile)");
      if (!$e) return;
      h = document.createElement("details"), h.className = "ppp-fold ppp-umbrella ppp-compile", h.append(R("summary", "♫ Make an album from your wallets"), R("div", "", "ppp-umbrella-body")), $e.after(h);
    }
    h.ontoggle ?? (h.ontoggle = () => gt(l.snapshot())), N.walking() && (h.open = !0);
    const w = c.slot === 0 && !!c.listening && ["ready", "fund", "over", "link"].includes(c.step);
    if (h.hidden = !w, !w) return;
    const p = h.querySelector(".ppp-umbrella-body"), G = N.body(h.open), de = document.activeElement;
    de && p.contains(de) && de.tagName === "INPUT" && de.type === "text" || p.replaceChildren(...G ?? []);
  }
  function vr(c) {
    const h = R("div", "", "ppp-pick");
    c.funderMultiple && c.returnToKind === "funder" && h.append(R("p", "More than one address has sent funds. Returns go to the first. Choose another below if that is not right.", "ppp-warn")), c.returnToKind === "funder" && h.append(R("p", "If the funds came from an exchange, choose your own address instead: exchanges often cannot take a refund.", "ppp-mute"));
    const w = R("input");
    w.type = "text", w.placeholder = "SP… address to send returns to", w.autocomplete = "off", w.spellcheck = !1, w.setAttribute("aria-label", "Address to return funds to"), w.value = kt, w.oninput = () => {
      kt = w.value;
    };
    const p = ht(c.returnToKind === "chosen" ? "Change address" : "Use this address", () => {
      l.setReturnAddress(w.value), kt = "";
    }, "tiny");
    return h.append(w, " ", p), c.returnToKind === "chosen" && h.append(" ", ht("Back to the funder", () => l.clearReturnAddress(), "tiny")), h;
  }
  const $i = "Your plays and likes are listed under this listening address. To keep them under a wallet of your own, get Xverse or Leather (both free), connect it here, and link this listening wallet to it.";
  function xs() {
    const c = R("p", $i + " ", "ppp-mute");
    return c.append(Xn("Xverse", "https://www.xverse.app/download"), " · ", Xn("Leather", "https://leather.io/install-extension")), c;
  }
  let ba = "";
  const vd = (c) => {
    const h = document.documentElement, w = c.solo && !c.main ? c.listening ? To(c.listening) : "new" : "", p = Am() ? "1" : "", G = c.standIn && !c.mainConnected ? xt(c.standIn) : "";
    `${w}|${p}|${G}` !== ba && (ba = `${w}|${p}|${G}`, w ? h.dataset.pppSolo = w : delete h.dataset.pppSolo, G ? h.dataset.pppAs = G : delete h.dataset.pppAs, p ? h.dataset.pppWalletInstalled = p : delete h.dataset.pppWalletInstalled, window.dispatchEvent(new Event("xtrata:ppp-header")));
  };
  for (const c of [1500, 4e3, 9e3]) setTimeout(() => gt(l.snapshot()), c);
  function b0(c, h = "") {
    const w = R("div", "", "ppp-topup"), p = S0(c);
    w.append(R("span", "Add plays from My player: ", "ppp-mute"));
    for (const G of pu) {
      const de = ht(`+${G.toLocaleString()}`, () => void l.topUpAlbum(G), h);
      de.disabled = p === void 0 || p < G || c.depositPending || !!c.busy, w.append(de);
    }
    return p !== void 0 && p < pu[0] && w.append(R("p", "My player needs plays first (switch to My player above).", "ppp-mute")), w;
  }
  const S0 = (c) => {
    var p;
    const h = (p = c.likeFunds) == null ? void 0 : p.balance;
    if (h === void 0 || !c.playCost) return;
    const w = h - Cn - 6000n;
    return w > 0n ? Number(w / c.playCost) : 0;
  };
  function K2(c) {
    const h = c.likeFunds;
    if (!h || !h.album || !h.low && !h.pending) return [];
    if (h.low || (Ot = !1), h.low && !Ot) return [];
    const w = R("div", "", "ppp-pick ppp-lowbox");
    if (!h.low) {
      if (!h.txid) return [];
      const G = R("p", "Top-up for liking songs is on its way. ", "ppp-warn");
      return h.txid && G.append(Xn("View", Br(h.txid))), w.append(G), [w];
    }
    w.append(R("p", "♥ Liking songs needs a little STX", "ppp-warn ppp-lowtitle")), w.append(R("p", "Your album keeps playing as normal. Likes are signed by your main listener wallet, which is empty right now. 0.1 STX there is hundreds of likes, for all your albums.")), w.append(R("p", h.address, "ppp-addr-full"));
    const p = R("div", "", "ppp-open-row");
    if (p.append(Kr("copy-likes-address", "Copy address", () => h.address, "primary", () => gt(l.snapshot()))), h.main && !c.solo) {
      const G = cs - (h.balance ?? 0n);
      G > 0n && p.append(po(c, `Pay ${io(G)} STX from my wallet`, () => void l.topUpLikes(), "primary"));
    }
    return w.append(p), w.append(R("p", "Send STX to that address from any Stacks wallet or an exchange. Likes carry on by themselves once it arrives.", "ppp-mute")), [w];
  }
  const Ad = (c) => {
    const h = R("div", "", "ppp-wait");
    h.dataset.since = String(c.since), h.dataset.grace = String(c.graceMs), h.setAttribute("role", "progressbar"), h.setAttribute("aria-label", "Your plays are arriving");
    const w = R("p", "", "ppp-wait-t"), p = R("div", "", "ppp-wait-track");
    return p.append(R("div", "", "ppp-wait-fill")), h.append(w, p), x0(h), h;
  };
  function x0(c) {
    const h = Number(c.dataset.since), w = Number(c.dataset.grace) || 6e4, p = Math.max(0, Date.now() - h), G = c.querySelector(".ppp-wait-fill"), de = c.querySelector(".ppp-wait-t");
    if (p < w) {
      const $e = Math.ceil((w - p) / 1e3);
      G.style.width = Math.max(4, Math.min(95, p / w * 100)).toFixed(0) + "%", de.textContent = `Loading your plays · ${$e}s`, c.classList.remove("is-long"), c.setAttribute("aria-valuenow", String(Math.round(p / w * 100)));
    } else
      G.style.width = "", de.textContent = "Your plays are taking longer than usual to arrive. Still watching for them: keep this page open and it starts by itself.", c.classList.add("is-long"), c.removeAttribute("aria-valuenow");
  }
  let k0 = 0;
  setInterval(() => {
    const c = document.querySelectorAll(".ppp-wait");
    if (!c.length) {
      k0 = 0;
      return;
    }
    c.forEach(x0), ++k0 % 10 === 0 && gt(l.snapshot());
  }, 1e3);
  let Ed = null;
  function Y2(c) {
    if (c.step === "loading" && Ed !== null) return;
    const w = ["intro", "locked", "link", "connect", "wrong-wallet", "unsupported"].includes(c.step) || !!c.busy || c.armed || !!j.pendingCode() && !["ready", "fund", "over"].includes(c.step);
    w !== Ed && (Ed = w, w ? document.documentElement.dataset.pppFirst = "1" : delete document.documentElement.dataset.pppFirst);
  }
  function gt(c) {
    var F0, j0, R0, z0, V0, X0, G0, q0, K0, Y0, W0, J0, Z0, Q0, eg, tg, ng;
    if (ge.sync(), ot && ["ready", "fund", "over"].includes(c.step) && !c.busy) {
      const me = ot;
      ot = null, c.root === me.root && c.slot !== me.slot && l.openAlbum(me.slot);
    }
    const h = j.inProgress(c), w = ga(c), p = h && c.step === "fund" ? { ...c, depositPending: !0 } : w !== null ? { ...c, depositPending: !0, arrival: { since: w, graceMs: Ru } } : c, G = p.error === zu;
    if (he(), J(c), le(c), Tn = Kn(c), Lo(c, p), Y2(p), vd(p), !h && j.inProgress(c)) return;
    if (Ss(p), re == null || re.render(hw(p)), Gt(), Ye(p), Le(p), je(p), t && n && (n.hidden = !["off", "elsewhere", "loading"].includes(p.step), n.textContent = p.step === "loading" || !p.gate ? S.on ? $_ : "Checking your listening wallet…" : S.on ? "Xtrata Music is unavailable here. Reload to check again." : "Paid radio is unavailable. Reload to check again."), e.hidden = p.step === "off", e.hidden) {
      jt(p, !1);
      return;
    }
    const [de, $e] = mc(p), Me = s(".ppp-state");
    Me.textContent = de, Me.className = "ppp-state" + ($e ? " ppp-state--" + $e : ""), Me.hidden = !de;
    const yt = !!p.busy || p.armed, en = !["elsewhere", "connect", "wrong-wallet", "not-invited", "unsupported", "off"].includes(p.step) && (yt || !["intro", "loading"].includes(p.step));
    o.hidden = !en, o.classList.toggle("ppp-frame--rest", !yt && !ms);
    const vt = p.busy && i.test(p.busy) ? p.busy : "";
    o.classList.toggle("ppp-frame--ask", !!vt), vt && vt !== a && requestAnimationFrame(() => u(!1)), a = vt;
    const mt = s(".ppp-frame-label");
    mt.hidden = !0;
    const At = kT(p) ?? Jo;
    Jo = At;
    const We = "xtrata.radio.ppp.heard.v1", qt = (() => {
      try {
        return localStorage.getItem(We) === "1";
      } catch {
        return !1;
      }
    })();
    if (!qt && p.entries.some((me) => me.kind === "play"))
      try {
        localStorage.setItem(We, "1");
      } catch {
      }
    const dt = qt || p.slot > 0 && ((((F0 = p.likeFunds) == null ? void 0 : F0.balance) ?? 0n) > 0n || q.count() > 1), _n = P(p), nt = !_n && AT({ ...p, heard: dt }, At);
    s(".ppp-badge").hidden = !nt;
    const Kt = s(".ppp-steps"), Mn = s(".ppp-stage");
    Kt.hidden = Mn.hidden = !nt, At && nt && (Kt.replaceChildren(...Fh(p.solo).map((me, Fe) => {
      const wt = R("li", "", Fe < At.at ? "done" : Fe === At.at ? At.blocked ? "now blocked" : "now" : "");
      return wt.append(R("span", Fe < At.at ? "✓" : String(Fe + 1), "n"), me), Fe === At.at && wt.setAttribute("aria-current", "step"), wt;
    })), Mn.textContent = At.caption, Mn.className = "ppp-stage " + (At.at >= Fh(p.solo).length ? "ppp-ok" : At.blocked ? "ppp-bad" : "ppp-cyan"));
    const no = s(".ppp-facts"), ir = [];
    p.main && ((j0 = p.gate) != null && j0.here) && !p.solo && ir.push(...xr("Your wallet", xt(p.main), "ppp-addr-short"));
    const vs = () => {
      if (!p.listening) return;
      const me = Kr("copy-listening", "Copy", () => p.listening || "", "tiny", () => gt(l.snapshot()));
      ir.push(...xr(p.slot > 0 ? "Album wallet" : p.linked ? "My player (technical)" : "My player wallet", To(p.listening), "ppp-addr-short", me));
    };
    if (p.linked || vs(), p.listening && p.step !== "intro")
      if (p.linked)
        ir.push(...xr("Credited to", `${xt(p.linked)} · plays, likes and returns`, p.linked === p.main || p.solo ? "ppp-ok" : "ppp-warn")), vs();
      else if (p.solo) {
        p.creditedTo && ir.push(...xr("Credited to", `${xt(p.creditedTo)} · plays and likes`, "ppp-ok"));
        const me = p.gift ? "to whoever it came from: the unused gift to the sender, your own top-ups to you" : p.returnTo ? `${xt(p.returnTo)} · ${p.returnToKind === "chosen" ? "chosen by you" : "sent the first funds"}` : p.funderState === "failed" ? "could not check who funded it right now" : "set when it is funded";
        ir.push(...xr("Returns go to", p.gift ? me : p.returnTo && !Bo(p.returnTo) ? me.replace(To(p.returnTo), p.returnTo) : me, p.returnTo && !p.gift ? "ppp-addr-full" : "ppp-mute"));
      } else ir.push(...xr("Linked to", "not linked yet", "ppp-warn"));
    if (p.linkedListening.length && ((R0 = p.gate) != null && R0.here)) {
      const me = p.linkedListening.map((Fe) => To(Fe) + (Fe === p.listening ? " (this one)" : "")).join(", ");
      ir.push(...xr(p.linkedListening.length === 1 ? "Listening wallet linked to you" : "Listening wallets linked to you", me, "ppp-addr-short"));
    }
    if (p.balance !== void 0 && ["fund", "ready", "over"].includes(p.step)) {
      const me = p.step === "fund" && p.depositPending ? "ppp-mute" : p.balanceState === "ok" ? "ppp-ok" : p.balanceState === "low" ? "ppp-warn" : "ppp-bad";
      ir.push(...xr("Balance", `${io(p.balance)} STX · about ${p.playsLeft.toLocaleString()} plays`, me));
    }
    const er = p.entries.find((me) => me.kind === "play");
    er && ho(), er && ir.push(...xr("Last paid song", `${Qo(er)} → ${xt(er.recipient)}`, bs[er.status] || "")), no.replaceChildren(...ir), no.hidden = !ir.length;
    const rt = [], tn = [], sn = [], Wn = [], _0 = qn(BigInt(((z0 = p.gate) == null ? void 0 : z0.limits.playFee) ?? "300")), M0 = `After 30 seconds of audible listening (half the length for songs under a minute), an eligible play sends ${io(Du)} STX to the song holder, plus a ${io(_0 - Du)} STX network fee.`, P0 = !!p.busy;
    switch (p.step) {
      case "elsewhere": {
        if (rt.push(R("p", "Pay artists as you listen.")), (V0 = p.gate) != null && V0.radioUrl) {
          const Fe = R("p");
          Fe.append(Xn("Open the pay-per-play radio →", p.gate.radioUrl)), rt.push(Fe);
        }
        tn.push(R("p", "Pay-per-play has its own address, where nothing else on Xtrata can reach your listening wallet."));
        break;
      }
      case "connect":
        if (p.linked) {
          const Fe = [p.linked, ...p.others];
          rt.push(R("p", Fe.length > 1 ? `This device has listening wallets for ${to(Fe)}.` : `This device has a listening wallet for ${xt(p.linked)}.`)), tn.push(R("p", "Open it with your passkey, or connect a different Stacks wallet to set up a separate player.")), Fe.slice(0, 3).forEach((wt, hn) => sn.push(ht(`Open ${xt(wt)}`, () => Ai(wt), hn === 0 ? "primary" : "")));
        } else
          rt.push(R("p", "Connect your wallet to pay artists as you listen.")), tn.push(R("p", "Every payment is recorded on-chain."));
        break;
      case "wrong-wallet":
        rt.push(R("p", `This device's listening wallet belongs to ${xt(p.linked)}. Connect that wallet to pay artists or like songs.`, "ppp-warn")), tn.push(R("p", `You are connected as ${xt(p.main)}. Switch to the linked wallet to continue listening.`)), tn.push(R("p", "The listening wallet box is updating. Once it has, each wallet address gets its own listening wallet on this device.", "ppp-mute")), sn.push(ht("Switch wallet", dr, "primary"));
        break;
      case "not-invited":
        rt.push(R("p", "Paid radio access is unavailable for this wallet.", "ppp-mute"));
        break;
      case "unsupported":
        rt.push(R("p", "Needs a passkey this browser cannot make. Try Chrome or Safari.", "ppp-warn"));
        break;
      case "intro":
        rt.push(R("p", "Every play counts for the song’s owner, on-chain.")), tn.push(R("p", M0)), tn.push(R("p", "Once your wallet is funded and music support is on, eligible plays pay automatically.", "ppp-ok")), tn.push(R("p", p.solo ? "You get a small listening wallet made from a passkey on this device: no app or Stacks wallet needed, and no key stored anywhere. Keep no more than 1 STX in it. Anything left can be sent back to whoever funded it." : "You get a small listening wallet made from a passkey on this device: nothing to install, and no key stored anywhere. Keep no more than 1 STX in it. You can return everything to your main wallet at any time.", "ppp-warn")), !p.solo && p.main && p.others.length ? (rt.push(R("p", `This device already has a listening wallet for ${to(p.others)}. If you meant to use that one, switch to that wallet.`, "ppp-warn")), tn.push(R("p", `Otherwise, set up a new listening wallet for ${xt(p.main)} below. Each address keeps its own plays, likes and funds, like a playlist per profile.`))) : !p.solo && p.main && tn.push(R("p", `This is the listening wallet for ${xt(p.main)}. Each wallet address you connect gets its own on this device, so plays and likes stay separate, like a playlist per profile.`, "ppp-mute")), p.solo && tn.push(R("p", "Already have a Stacks wallet? Connect it first (the Connect button at the bottom of this page) so your plays and likes count for it. No wallet? Carry on: you do not need one.", "ppp-mute"));
        const me = j.liveGift();
        sn.push(ht(me ? "Claim my gift · no wallet needed" : p.solo ? "Start listening · no wallet needed" : p.others.length && p.main ? `Set up for ${xt(p.main)}` : "Start listening", () => void l.create(L.claiming() ? { another: !0 } : void 0), "primary")), !me && !p.solo && p.main && p.others.length && sn.push(ht("Switch wallet", dr)), !me && p.solo && sn.push(ht("I have a Stacks wallet", dr)), sn.push(ht("I already have a listening wallet", () => void l.unlock(!0))), me && sn.push(ht("Not now", () => j.setAside(), "quiet"));
        break;
      case "locked":
        p.armed || (rt.push(R("p", "Locked.", "ppp-mute")), sn.push(ht("Unlock", () => void l.unlock(), "primary"))), p.standIn ? Wn.push(ht("Use a different listening wallet", () => void es().then((Fe) => {
          Fe === "stacks" && dr();
        }), "quiet")) : Wn.push(ht("Use a different listening wallet", () => void l.unlock(!0), "quiet"));
        break;
      case "link":
        rt.push(R("p", `Link to ${xt(p.main)} · free`)), tn.push(R("p", "Linking is a signature, not a transaction: no fee and no spending permission. Afterwards, funds can only be returned to this main wallet, and your likes and paid plays count for it.")), tn.push(R("p", "The listening wallet will show the full address. Check it is yours before confirming.", "ppp-warn")), sn.push(ht(p.serverLinked ? "Confirm my wallet" : "Link to my wallet", () => void l.link(), "primary"));
        break;
      case "loading":
        rt.push(R("p", "Checking the listening wallet balance…", "ppp-mute"));
        break;
      case "fund": {
        if (p.depositPending ? p.arrival && rt.push(Ad(p.arrival)) : ya(p) ? rt.push(R("p", "Your plays have not arrived yet. Keep this page open: they start by themselves when they land. If nothing happens in a few minutes, open your album link again.", "ppp-bad")) : (X0 = p.gift) != null && X0.player ? rt.push(R("p", "Out of plays · add more to keep listening", "ppp-bad")) : p.entries.length ? rt.push(R("p", "No plays left · add plays to keep counting", "ppp-bad")) : rt.push(R("p", `Add plays · 1 STX ≈ ${Math.floor(Number(1000000n / _0)).toLocaleString()} plays`)), p.entries.length && tn.push(R("p", "Playback is paused until your top-up confirms.")), p.payingOn && !p.entries.length && tn.push(R("p", "Paying is switched on. Once funds arrive it starts with the next song you listen to for 30 seconds.", "ppp-ok")), h ? tn.push(R("p", "Your gift is on its way, so there is nothing to add. STX is only needed once these plays are used up.", "ppp-mute")) : p.depositPending ? tn.push(R("p", "Nothing to add: your plays are on their way. Add STX only once they are used up.", "ppp-mute")) : p.solo ? (tn.push(R("p", "Ask a friend, or send from an exchange or any Stacks wallet, to this address. About 1 STX is plenty. Whatever is left can be returned to whoever sent it.")), tn.push(R("p", p.listening || "", "ppp-addr-full")), p.listening && !p.depositPending && sn.push(Kr("copy-address", "Copy my address", () => p.listening || "", "primary", () => gt(l.snapshot())))) : tn.push(R("p", "Or send STX from an exchange to the listening wallet address (Copy above).", "ppp-mute")), p.depositPending && p.depositTxid) {
          const Fe = R("p", "Funds on their way · paying starts by itself when they land. ", "ppp-warn");
          Fe.append(Xn("View", Br(p.depositTxid))), rt.push(Fe);
        } else p.allowance > 0n && !p.solo && !p.depositPending && sn.push(po(p, `Deposit ${io(p.allowance)} STX from my wallet`, () => void l.deposit(), "primary"));
        break;
      }
      case "over":
        p.phrase ? (rt.push(R("p", "Over 1 STX · back up your player to keep playing", "ppp-bad")), rt.push(R("p", "Write down your 24 backup words and this player can hold more than 1 STX from then on. Or return the extra instead.", "ppp-mute")), sn.push(ht("Back up my player · 24 words", () => void l.backup(), "primary"))) : (rt.push(R("p", "Over 1 STX · return the excess to keep paying", "ppp-bad")), rt.push(R("p", "This player was made before backup words existed, so it cannot hold more than 1 STX: a lost passkey would be lost money. Return the extra to your wallet.", "ppp-mute"))), p.solo && !p.returnTo && (rt.push(R("p", p.funderState === "failed" ? "Could not check who funded this wallet. Enter an address to send the excess to." : "Enter an address to send the excess to.")), rt.push(vr(p))), (!p.solo || p.returnTo) && sn.push(ht("Return excess", () => void l.returnFunds("excess"), p.phrase ? "" : "primary"), ht("Return all", () => void l.returnFunds("all")));
        break;
      case "ready":
        if (p.payingOn && p.session && p.session.playsLeft > 0 && ((G0 = p.giftStop) == null ? void 0 : G0.reason) !== "off") {
          const Fe = Math.min(p.session.playsLeft, p.playsLeft);
          rt.push(R("p", `${Fe.toLocaleString()} plays left`, "ppp-ok")), tn.push(R("p", M0 + " The heart likes or unlikes from this wallet for 0.0003 STX.")), sn.push(ht("Switch off", () => void l.switchOff()));
        } else
          rt.push(R("p", "Switch on music support to listen.", "ppp-mute")), sn.push(ht("Switch plays on", () => void l.switchOn(), "primary"));
        p.queued && rt.push(R("p", p.queued === 1 ? "1 song waiting to be paid · sends as soon as the last transaction confirms" : `${p.queued} songs waiting to be paid · sent one at a time as each transaction confirms`, "ppp-warn")), p.balanceState === "low" && rt.push(R("p", "Running low on plays", "ppp-warn")), p.aboveTarget && rt.push(R("p", "More than 1 STX here · backed up ✓ This player pays from this page as you listen, so keep larger amounts in your main wallet.", "ppp-mute")), p.depositPending ? rt.push(R("p", "Plays on their way…", "ppp-warn")) : p.allowance > 0n && p.balanceState !== "ok" && !p.solo && sn.push(po(p, `Top up ${io(p.allowance)} STX`, () => void l.deposit()));
        break;
    }
    if (p.solo && p.listening && !p.depositPending) {
      const me = p.step === "fund", Fe = p.step === "ready" && (p.balanceState === "low" || !!p.gift && p.giftPlays <= 20);
      me ? sn.unshift(ht("Add plays", () => I(), "primary")) : Fe ? sn.push(ht("Add plays", () => I(), "primary")) : p.step === "ready" && Wn.push(ht("Add plays", () => I(), "quiet"));
    }
    if (p.solo && p.walletCannotSolo && tn.push(R("p", "The listening wallet box is still updating. Paid plays work; returning to another address and likes start working once it has.", "ppp-warn")), p.solo && ["fund", "ready"].includes(p.step) && ((p.balance ?? 0n) > 0n && p.slot === 0 && tn.push(vr(p)), tn.push(xs()), p.slot === 0 && p.step === "ready" && p.entries.some((me) => me.kind === "play" && me.status === "confirmed"))) {
      const me = R("p", "New to Stacks? ", "ppp-mute");
      me.append(Xn("Get Xverse or Leather", "https://www.xverse.app/download"), " (free) to keep your plays and likes under a wallet of your own."), rt.push(me);
    }
    if (p.walletOutdated && tn.push(R("p", "The listening wallet box is an older version, so likes go through your main wallet for now. Paid plays work as normal.", "ppp-warn")), p.stuck && (rt.push(R("p", p.stuck === 1 ? "1 payment has not appeared on-chain after 30 minutes." : `${p.stuck} payments have not appeared on-chain after 30 minutes.`, "ppp-warn")), sn.push(ht("Clear stuck payments", () => void l.clearStuck()))), ["ready", "fund"].includes(p.step) && (p.returnTo || p.gift) && (p.balance ?? 0n) > 0n && Wn.push(ht(p.linked ? "Return all to my wallet" : p.gift ? "Return what is left…" : `Return all to ${xt(p.returnTo)}`, () => void l.returnFunds("all"), "quiet")), p.slot > 0 && ((q0 = p.gift) != null && q0.player) && ["ready", "fund"].includes(p.step) && p.giftPlays > 20 && Wn.push(b0(p, "quiet")), p.phrase && ["ready", "fund", "over"].includes(p.step) && Wn.push(ht(p.backedUp ? "Show my 24 backup words again" : "Back up my player · 24 words", () => void l.backup(), "quiet")), ["ready", "fund", "link", "over"].includes(p.step) && Wn.push(ht("Lock", () => void l.lock(), "quiet")), en && !yt && Wn.push(ht(ms ? "Hide listening wallet box" : "Show listening wallet box", () => {
      ms = !ms, gt(l.snapshot());
    }, "quiet")), [...sn, ...Wn].forEach((me) => me.disabled = P0), P0 && (sn.length = 0), !_n && p.balance !== void 0 && ["fund", "ready", "over"].includes(p.step) && !(p.step === "fund" && p.depositPending && p.balance === 0n) && !((K0 = p.gift) != null && K0.player)) {
      const me = p.balanceState === "ok" ? "ppp-ok" : p.balanceState === "low" ? "ppp-warn" : "ppp-bad", Fe = rt.at(0);
      p.step === "ready" && Fe ? Fe.append(R("span", ` · ${bn(p.balance)} STX`, me)) : rt.push(R("p", `Balance ${bn(p.balance)} STX`, me));
    }
    if (_n) {
      for (const wt of [...sn, ...Wn]) {
        const hn = x_[wt.textContent ?? ""];
        hn && (wt.textContent = hn);
      }
      for (let wt = rt.length - 1; wt >= 0; wt--) bw(rt[wt].textContent) && tn.unshift(...rt.splice(wt, 1));
      for (let wt = sn.length - 1; wt >= 0; wt--) bw(sn[wt].textContent) && Wn.unshift(...sn.splice(wt, 1));
      const me = p.entries.some((wt) => wt.kind === "play"), Fe = A_(p.step, { played: me, arriving: p.depositPending });
      Fe.length && rt.length && Fe.shift(), rt.push(...Fe.map((wt) => R("p", wt, "ppp-mute")));
    }
    if ((Y0 = p.gift) != null && Y0.player && ["fund", "ready", "over", "locked", "link", "loading"].includes(p.step)) {
      const me = R("p", "", "ppp-gift");
      me.append(`💿 Album · ${p.gift.player.title}`), p.gift.player.subtitle && me.append(" · ", p.gift.player.subtitle);
      const Fe = ["ready", "fund", "over"].includes(p.step) && p.balance !== void 0 ? p.giftPlays === 0 && p.depositPending ? R("span", " · plays on their way", "ppp-warn") : R("span", p.giftPlays === 0 ? " · no plays left" : ` · ${p.giftPlays.toLocaleString()} ${p.giftPlays === 1 ? "play" : "plays"} left`, p.giftPlays === 0 ? "ppp-bad" : p.giftPlays <= 20 ? "ppp-warn" : "ppp-ok") : null;
      Fe && me.append(Fe);
      const wt = (W0 = rt.at(0)) == null ? void 0 : W0.querySelector(":scope > span.ppp-ok, :scope > span.ppp-warn, :scope > span.ppp-bad");
      if (p.step === "ready" && wt && /STX/.test(wt.textContent ?? "") && wt.remove(), rt.unshift(me), p.giftPlays <= 20 && ["ready", "fund"].includes(p.step) && !p.depositPending)
        if (p.slot > 0)
          rt.splice(1, 0, R("p", p.giftPlays === 0 ? "This album is out of plays." : "Running low on plays for this album.", "ppp-mute"), b0(p, "primary"));
        else {
          const hn = R("p", p.giftPlays === 0 ? "Your gift plays are all used. " : "Running low. ", "ppp-mute");
          hn.append("To keep going, send STX to your listening address (shown below) from any Stacks wallet or an exchange. "), hn.append(Xn("Xverse", "https://www.xverse.app/download"), " and ", Xn("Leather", "https://leather.io/install-extension"), " are free and make it one tap."), rt.splice(1, 0, hn);
        }
    }
    if (p.gift && !p.linked && ["fund", "ready", "over"].includes(p.step) && p.returnPlan.state === "ready") {
      const me = p.returnPlan, Fe = R("div", "", "ppp-pick");
      Fe.append(R("p", me.steps.length > 1 ? "This goes back in parts, each to whoever it came from:" : "This goes back to whoever it came from:", "ppp-cyan"));
      const wt = R("ul", "", "ppp-gift-list");
      me.steps.forEach((hn, Sc) => {
        const Is = hn.kind === "gift" ? "the unused gift" : hn.kind === "deposit" ? "what was added to it" : "the rest", Mr = R("li");
        Mr.append(R("span", `${Sc + 1}. ${io(BigInt(hn.send))} STX · ${Is}`, "t"), R("span", hn.to ? ` → ${xt(hn.to)}` : " → choose an address below", hn.to ? "ppp-mute" : "ppp-warn")), wt.append(Mr);
      }), Fe.append(wt), me.kept && Fe.append(R("p", "A very small part is not worth its network fee, so it stays in the wallet or travels with the last part.", "ppp-mute")), me.steps.some((hn) => !hn.to) && Fe.append(vr(p)), Fe.append(ht(me.steps.length > 1 ? `Confirm part 1 of ${me.steps.length}` : "Confirm and return", () => void l.returnFunds("all"), "primary")), rt.push(Fe);
    }
    const As = W2(p), ns = K ? As : null, Sa = Te(p, !!ns), rx = Sa === "gift" || Sa === "arriving" || Sa === "new", Cd = ns ? null : L.lines(c), Ld = Cd && !L.claiming() ? Cd : [...Cd ?? [], ...j.banner(c, { bare: !!ns || Sa === "gift" || Sa === "arriving" })], dl = Zo && (j.pendingCode() || ["intro", "locked", "unsupported"].includes(p.step)) ? ki(Zo, j.pendingCode()) : [];
    ns || (rt.unshift(...Ld), rt.push(...K2(p)), rt.unshift(...dl)), p.solo && p.creditedTo && p.listening && !["intro", "off", "elsewhere", "loading"].includes(p.step) && rt.unshift(R("p", `This is ${xt(p.creditedTo)}'s listening wallet. Plays and likes count for ${xt(p.creditedTo)}. Connect its Stacks wallet (the button at the bottom of this page) to see its likes here too.`, "ppp-ok")), s(".ppp-key").replaceChildren(...rt);
    const Td = document.querySelector(".ppp-switch");
    if (Td) {
      const me = q.latest(), Fe = p.slot > 0, wt = ["fund", "ready", "over"].includes(p.step) && (Fe || !!me);
      if (Td.hidden = !wt, wt) {
        const hn = (Mr, hl, pl, Pd) => {
          const Aa = ht("", Pd, "ppp-tab");
          return Aa.setAttribute("aria-pressed", String(pl)), Aa.append(R("span", Mr, "tt"), R("span", hl === void 0 ? "…" : `${eo(hl).toLocaleString()} plays`, "ts")), Aa.disabled = !!p.busy, Aa;
        }, Sc = Fe ? ((Z0 = (J0 = p.gift) == null ? void 0 : J0.player) == null ? void 0 : Z0.title) ?? "Album" : me.title, Is = ht("View all albums" + (q.count() > 1 ? ` (${q.count()})` : ""), () => {
          if (ul()) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-browse", { detail: { tab: "albums" } }));
            return;
          }
          const Mr = document.querySelector(".ppp-shelf");
          Mr && (Mr.hidden = !1, Mr.open = !Mr.open, Is.setAttribute("aria-expanded", String(Mr.open)), Mr.open && requestAnimationFrame(() => Mr.scrollIntoView({ block: "nearest", behavior: "smooth" })));
        }, "ppp-all-albums");
        Is.setAttribute("aria-expanded", String(!!((Q0 = document.querySelector(".ppp-shelf")) != null && Q0.open))), Td.replaceChildren(
          hn("🎧 My player", Fe ? (eg = p.likeFunds) == null ? void 0 : eg.balance : p.balance, !Fe, () => {
            Fe && l.openAlbum(0);
          }),
          hn("💿 " + Sc, Fe ? p.balance : void 0, Fe, () => {
            !Fe && me && l.openAlbum(me.slot);
          }),
          Is
        );
      }
    }
    const Es = q.render(p), xa = document.querySelector(".ppp-shelf"), ka = ul() ? document.getElementById("shelfBox") : null;
    if (ka)
      q.count() > 6 ? ka.dataset.many = "1" : delete ka.dataset.many, Es ? ka.firstChild !== Es && ka.replaceChildren(Es) : ka.replaceChildren(), xa && (xa.hidden = !0), M(!!Es);
    else if (xa) {
      xa.hidden = !Es;
      const me = xa.querySelector("summary");
      me && (me.textContent = q.count() > 0 ? `♪ My albums (${q.count()})` : "♪ My albums");
      const Fe = xa.querySelector(".ppp-shelf-body");
      Es && Fe && !Fe.contains(Es) && Fe.replaceChildren(Es);
    }
    const bc = j.renderFold(c);
    if (s(".ppp-gifts").hidden = !bc, bc && !s(".ppp-gift-body").contains(bc) && s(".ppp-gift-body").replaceChildren(bc), bc && xi) {
      xi = !1;
      const me = s(".ppp-gifts");
      me.open = !0, requestAnimationFrame(() => me.scrollIntoView({ block: "center", behavior: "smooth" }));
    }
    const $s = document.querySelector("#ppp .ppp-featured"), fl = ul() ? document.getElementById("rackBox") : null, Ii = p.step === "ready" ? ct.render() : null;
    fl ? (Ii ? fl.firstChild !== Ii && fl.replaceChildren(Ii) : fl.replaceChildren(), $s && ($s.hidden = !0, $s.firstChild && $s.replaceChildren())) : $s && ($s.hidden = !Ii, Ii && $s.firstChild !== Ii && $s.replaceChildren(Ii));
    const Nd = document.querySelector("#ppp .ppp-release-in-slot");
    if (Nd) {
      const me = ["off", "elsewhere", "unsupported"].includes(p.step) ? [] : ge.banner();
      Nd.hidden = !me.length, Nd.replaceChildren(...me);
    }
    const va = document.querySelector("#ppp .ppp-release");
    if (va) {
      const me = ["off", "elsewhere", "unsupported"].includes(p.step) ? null : ge.fold();
      if (va.hidden = !me, me) {
        const Fe = document.activeElement instanceof HTMLElement && va.contains(document.activeElement) ? document.activeElement : null, wt = ((tg = va.querySelector(".ppp-release-songs")) == null ? void 0 : tg.scrollTop) ?? 0;
        (ng = va.querySelector(".ppp-release-body")) == null || ng.replaceChildren(...me);
        const hn = va.querySelector(".ppp-release-songs");
        hn && wt && (hn.scrollTop = wt), Fe && Fe.isConnected && document.activeElement !== Fe && Fe.focus({ preventScroll: !0 });
      }
    }
    tx(p);
    const Bd = document.querySelector("#ppp .ppp-yours");
    if (Bd) {
      const me = p.solo && !!p.listening && p.slot === 0 && ["fund", "ready"].includes(p.step);
      Bd.hidden = !me;
      const Fe = Bd.querySelector(".ppp-yours-body");
      if (me && Fe && Fe.getAttribute("data-for") !== p.listening) {
        Fe.setAttribute("data-for", p.listening);
        const wt = (Pd, ...Aa) => {
          const rg = R("details", "", "ppp-yours-item");
          return rg.append(R("summary", Pd), ...Aa), rg;
        }, hn = R("p", "Your player is a real account on Stacks, the network built on Bitcoin that Xtrata runs on. Right now it is known by a long code. A ");
        hn.append(R("b", ".btc name"), " (for example yourname.btc) is a name you own on that network. Give your player one and your plays, likes and station show under that name everywhere on Xtrata.");
        const Sc = R("p", "Names are registered at BNS One. You need a little STX and a Stacks wallet to buy one; then send the name to your player using the code below.", "ppp-mute"), Is = R("p");
        Is.append(Xn("Find a name at BNS One →", "https://bns.one"));
        const Mr = R("p", "Already have a Stacks wallet with a name (Xverse or Leather)? Connect it (the button at the bottom of this page) and link this player to it. The player stays on this device and keeps its plays; everything it does is then credited to your name, like a second device on one account."), hl = R("p", "Know someone who loves music? When there is a giveaway on, send them the page and they can claim a free player of their own."), pl = R("p");
        pl.append(Xn("See the giveaway →", "https://xtrata.xyz/giveaway")), Fe.replaceChildren(
          wt("Give your player a name", hn, Sc, R("p", p.listening, "ppp-addr-full"), Kr("copy-yours-address", "Copy my player’s code", () => l.snapshot().listening || "", "tiny", () => gt(l.snapshot())), Is),
          wt("Link it to a wallet you already have", Mr),
          wt("Bring a friend in", hl, pl)
        );
      }
    }
    s(".ppp-body").replaceChildren(...tn), s(".ppp-actions").replaceChildren(...sn), s(".ppp-actions2").replaceChildren(...Wn);
    const _d = p.busy || p.message || "", H0 = s(".ppp-msg"), Md = _d && rt.some((me) => (me.textContent ?? "").startsWith(_d.replace(/[.✓\s]+$/, ""))) ? "" : _d, O0 = !Md && !p.error ? p.notice : G && !Md ? p.error : "";
    H0.textContent = Md || O0, H0.classList.toggle("is-warn", !!O0), s(".ppp-err").textContent = G ? "" : p.error;
    const ox = p.entries.filter((me) => me.kind === "play");
    s(".ppp-recent").hidden = !p.entries.length, s(".ppp-recent-list").replaceChildren(...ox.slice(0, 5).map((me) => {
      const Fe = R("li"), wt = me.status === "confirmed" ? "ok" : me.status === "failed" ? "bad" : "warn";
      return Fe.append(R("span", "", "d " + wt), R("span", Qo(me), "t"), R("span", Yn(me.created), "ppp-mute")), me.txid && Fe.append(Xn("tx", Br(me.txid))), Fe;
    })), ex(p), s(".ppp-wallets").hidden = !(no.childElementCount || Wn.length), Bn(p), Sn(p), It(p), s(".ppp-more").hidden = !tn.length;
    const U0 = s(".ppp-history");
    U0.hidden = !p.entries.length, p.entries.length && ho(), U0.replaceChildren(R("summary", `All activity (${p.entries.length})`), ...p.entries.slice(0, 20).map((me) => {
      const Fe = R("div", "", "ppp-row"), wt = me.kind === "play" ? [R("span", Qo(me), "ppp-song"), R("span", ` · ${io(BigInt(me.amount))} STX to ${xt(me.recipient)}`, "ppp-mute")] : me.kind === "like" ? [R("span", `${me.liked ? "♥ Liked" : "Unliked"} ${Qo(me)}`, "ppp-song"), R("span", ` · for ${p.linked ? xt(p.linked) : "this listening wallet"}`, "ppp-mute")] : [R("span", `Returned ${io(BigInt(me.amount))} STX`, "ppp-song"), R("span", ` to ${xt(me.recipient)}`, "ppp-mute")];
      return Fe.append(
        R("span", yc[me.status] || me.status, "ppp-status " + (bs[me.status] || "")),
        ...wt,
        R("span", ` · ${new Date(me.created).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} `, "ppp-mute")
      ), me.txid && Fe.append(Xn("tx ↗", Br(me.txid))), Fe;
    })), W == null || W.render(ns ? $d(p, ns, [...dl, ...Ld]) : null), jt(p, !!ns, rx ? [...dl, ...Ld] : dl, Sa), Q2(p, !!ns || !!(we != null && we.showing())), nx(p, ns), qe.isOpen() && qe.refresh(), I0();
    const D0 = (As == null ? void 0 : As.mode) === "open" ? null : ie(p);
    se == null || se.render((As == null ? void 0 : As.mode) === "open" ? $d(p, As, []) : D0 ? { ...$d(p, { mode: "open", player: D0 }, []), plays: p.balance === void 0 ? null : p.playsLeft } : null);
  }
  function ul() {
    const c = document.documentElement;
    return c.hasAttribute("data-skin") && !c.hasAttribute("data-view") && !!document.getElementById("shelfBox");
  }
  function W2(c) {
    var p;
    if (["off", "elsewhere", "not-invited"].includes(c.step)) return null;
    if (c.slot > 0 && ((p = c.gift) != null && p.player) && ["fund", "ready", "over", "link", "loading"].includes(c.step))
      return c.root && ze({ root: c.root, slot: c.slot, player: c.gift.player }), { mode: "open", player: c.gift.player };
    const h = j.incomingAlbum();
    if (h) return { mode: "arrive", player: h.player, from: h.from, offered: h.plays };
    const w = ke();
    return w && (c.step === "locked" || ot && c.step === "loading") ? { mode: "locked", player: w.player } : null;
  }
  const J2 = (c, h, w, p, G) => `/awards/${c.id}#${new URLSearchParams({ n: String(h), a: w, ...G ? { b: G } : {}, p: String(p), s: kw(wm, h, w) })}`;
  function Z2(c) {
    const h = c.award;
    return !h || !["ready", "fund", "over", "link"].includes(c.step) ? null : h.claimTx ? Ce ? "making" : null : h.state === "claimed" ? Ce && h.inscription !== void 0 ? "yours" : null : h.state !== "ready" || Ne || c.step === "link" && Ee !== "have" ? null : Ee === "making" || Ee === "yours" ? "ready" : Ee;
  }
  function Q2(c, h) {
    if (!H) return;
    const w = c.award, p = w != null && w.cls && ql(w.cls) ? ji(w.cls) : null, G = c.slot === 0 ? c.listening : c.root, de = h || !w || !p || !G || w.number === void 0 ? null : Z2(c);
    if (!de || !w || !p || !G) {
      H.render(null, h);
      return;
    }
    de === "have" && c.linked && !pt && (pt = !0, l.awardRefresh());
    const $e = typeof w.name == "string" && w.name ? w.name : null, Me = [];
    c.error && Me.push(R("p", c.error, "ppp-warn"));
    const yt = (en) => {
      Ee = en, en === "name" && (Ce = !0), gt(l.snapshot());
    };
    H.render({
      screen: de,
      tier: p,
      number: w.number,
      need: w.need ?? 0,
      player: G,
      name: w.name,
      inscription: w.inscription,
      art: de === "yours" && w.inscription !== void 0 ? `/i/${w.inscription}` : J2(p, w.number, G, w.need ?? 0, $e),
      claimLink: w.claimTx ? Br(w.claimTx) : void 0,
      status: Me,
      asking: !!c.busy || c.armed,
      busy: !!c.busy,
      main: c.main ? xt(c.main) : null,
      canLink: c.step === "link",
      linked: !!c.linked,
      copyAddress: () => Kr("award-player-address", "Copy my player’s address", () => G, "tiny", () => gt(l.snapshot())),
      go: yt,
      claim: (en) => {
        Ce = !0, l.claimAward(en);
      },
      refresh: () => void l.awardRefresh(),
      connect: () => {
        var en;
        return (en = document.getElementById("radio-wallet-connect")) == null ? void 0 : en.click();
      },
      link: () => void l.link(),
      later: () => {
        Ne = !0;
        try {
          localStorage.setItem(ae, String(Date.now()));
        } catch {
        }
        gt(l.snapshot());
      },
      done: () => {
        Ce = !1, Ee = "ready", gt(l.snapshot());
      }
    }, h);
  }
  function ex(c) {
    const h = document.querySelector("#ppp .ppp-paid");
    if (!h) return;
    const w = document.documentElement, p = c.entries.filter((Me) => Me.kind === "play" && !["failed", "cancelled"].includes(Me.status)), G = w.hasAttribute("data-skin") && !w.hasAttribute("data-view") && p.length > 0;
    if (_r = G, h.hidden = !G, !G) {
      h.replaceChildren();
      return;
    }
    ho();
    const de = R("ol");
    for (const Me of p.slice(0, ys ? ma : Si)) {
      const { title: yt, artist: en } = ur(Me.song, Me), vt = yt || `Song #${Me.song}`, mt = R("li", "", "ppp-paid__row"), At = R("span", "", "ppp-paid__art"), We = xo(String(Me.song));
      if (We) {
        const dt = document.createElement("img");
        dt.src = We, dt.alt = "", dt.decoding = "async", At.append(dt);
      } else
        At.textContent = "♪", At.setAttribute("aria-hidden", "true");
      const qt = R("span", "", "ppp-paid__t");
      if (qt.append(R("b", vt), R("span", [en, No(Me.created)].filter(Boolean).join(" · "))), mt.append(At, qt), Me.status === "confirmed" && Me.txid) {
        const dt = Xn("Receipt", Br(Me.txid));
        dt.className = "ppp-paid__r", dt.setAttribute("aria-label", `Receipt for ${vt}`), mt.append(dt);
      } else mt.append(R("span", Me.status === "unknown" ? "Checking…" : "Paying…", "ppp-paid__r ppp-mute"));
      de.append(mt);
    }
    const $e = [R("h4", "Who you have paid"), de];
    if (p.length > Si) {
      const Me = ht(ys ? "Show fewer" : `Show more (${Math.min(p.length, ma) - Si})`, () => {
        ys = !ys, gt(l.snapshot());
      }, "ppp-paid__more");
      $e.push(Me);
    }
    $e.push(R("p", "Every play pays the artist, and anyone can check it.", "ppp-paid__note")), h.replaceChildren(...$e);
  }
  let v0 = !1;
  function tx(c) {
    var At;
    const h = document.querySelector("#ppp .ppp-award");
    if (!h) return;
    const w = c.award, p = c.slot === 0 ? c.listening : c.root, G = w != null && w.cls && ql(w.cls) ? ji(w.cls) : null, de = !!w && !!G && !!p && ["ready", "fund", "over"].includes(c.step) && !(w.state === "unavailable" && w.number === void 0);
    if (h.hidden = !de, !de || !w || !G || !p) {
      h.replaceChildren();
      return;
    }
    const $e = JSON.stringify([w, p, !!c.busy]);
    if (h.getAttribute("data-sig") === $e) return;
    h.setAttribute("data-sig", $e);
    const Me = (We) => {
      const qt = R("p", "", "ppp-award__h");
      return qt.append(R("b", `${G.mark} Music Hero award`), R("span", We)), qt;
    }, yt = `No. ${String(w.number ?? 0).padStart(4, "0")}`, en = (We) => {
      const qt = R("div", "", "ppp-award__art"), dt = document.createElement("iframe");
      return dt.src = We, dt.title = `${G.name} record`, dt.setAttribute("sandbox", "allow-scripts"), dt.setAttribute("loading", "lazy"), qt.append(dt), qt;
    }, vt = [];
    let mt = null;
    if (w.state === "claimed") {
      mt = R("details", "", "ppp-award__fold"), mt.open = v0, mt.ontoggle = () => {
        v0 = mt.open;
      };
      const We = R("summary");
      if (We.append(Me(`${G.name} record · ${yt}`)), mt.append(We), w.inscription !== void 0 && vt.push(en(`/i/${w.inscription}`)), vt.push(R("p", w.holds === !1 ? "You sent this record to another wallet, so your player has gone back to plain. Whoever holds it keeps a record that still names you." : w.holds === null || w.holds === void 0 ? `Yours: Xtrata inscription #${w.inscription}.` : `Yours for good: Xtrata inscription #${w.inscription}. It gives your player its ${G.name} colours.`, w.holds === !1 ? "ppp-mute" : "ppp-ok")), w.inscription !== void 0) {
        const qt = R("p");
        qt.append(Xn("Open it full screen ↗", `/i/${w.inscription}`)), vt.push(qt);
      }
      if (w.sendTx) {
        const qt = R("p", "Your record is on its way to its new address. About a minute. ", "ppp-cyan");
        qt.append(Xn("View", Br(w.sendTx))), vt.push(qt);
      } else if (w.holds === !0 && w.inscription !== void 0) {
        const qt = R("details", "", "ppp-award__send"), dt = document.createElement("input");
        dt.type = "text", dt.placeholder = "SP… address to send it to", dt.autocomplete = "off", dt.spellcheck = !1, dt.setAttribute("aria-label", "Address to send your record to");
        const _n = ht("Send my record…", () => void l.sendAward(dt.value), "");
        _n.disabled = !!c.busy, qt.append(
          R("summary", "Send this record to someone"),
          R("p", "It is yours to give or sell. Whoever holds it keeps a record that still names you, and your player goes back to plain without it. This cannot be undone.", "ppp-mute"),
          dt,
          _n
        ), vt.push(qt);
      }
    } else if (w.claimTx) {
      vt.push(Me(`${G.name} record · ${yt}`));
      const We = R("p", "Your record is being made: written to Xtrata with your plaque on it. About a minute. ", "ppp-cyan");
      We.append(Xn("View", Br(w.claimTx))), vt.push(We);
    } else if (w.state === "ready") {
      vt.push(Me(`${G.name} record · ${yt}`));
      const We = typeof w.name == "string" && w.name ? w.name : null, qt = new URLSearchParams({ n: String(w.number), a: p, ...We ? { b: We } : {}, p: String(w.need), s: kw(wm, w.number, p) });
      vt.push(en(`/awards/${G.id}#${qt}`)), vt.push(R("p", `Your ${G.name} record is ready. You have paid artists for ${(At = w.need) == null ? void 0 : At.toLocaleString()} plays: that makes you an Xtrata Music Hero.`));
      const dt = R("div", "", "ppp-award__row");
      We ? (vt.push(R("p", `Its plaque will carry ${We} beside your player’s address. What is on it cannot be changed afterwards.`, "ppp-mute")), dt.append(ht("Claim my record", () => {
        Ce = !0, l.claimAward("auto");
      }, "primary"), ht("Use my address only", () => {
        Ce = !0, l.claimAward("none");
      }, "quiet"))) : w.name === null ? (vt.push(R("p", "Its plaque will carry your player’s address. Want a .btc name on it? Link a wallet that has one (see “Make it yours” below), then check again. What is on it cannot be changed afterwards.", "ppp-mute")), dt.append(ht("Claim my record", () => {
        Ce = !0, l.claimAward("none");
      }, "primary"), ht("Check for a name again", () => void l.awardRefresh(), "quiet"))) : (vt.push(R("p", "Could not check for a .btc name just now. Check again, or claim with your player’s address alone.", "ppp-warn")), dt.append(ht("Check for a name again", () => void l.awardRefresh(), "primary"), ht("Claim with my address only", () => void l.claimAward("none"), "quiet"))), dt.querySelectorAll("button").forEach((_n) => {
        _n.disabled = !!c.busy;
      }), vt.push(dt, R("p", "Free to claim: your player pays only a tiny network fee.", "ppp-mute"));
    } else if (w.state === "earning" && w.have !== void 0 && w.need) {
      vt.push(Me(`${w.have.toLocaleString()} of ${w.need.toLocaleString()} paid plays`));
      const We = R("div", "", "ppp-award__bar"), qt = document.createElement("i");
      qt.style.width = `${Math.min(100, Math.round(w.have / w.need * 100))}%`, We.append(qt);
      const dt = w.need - w.have;
      vt.push(We, R("p", `${dt.toLocaleString()} more ${dt === 1 ? "play" : "plays"} and your ${G.name} record is yours to claim.`, "ppp-mute"));
    } else
      vt.push(Me(`${G.name} record · ${yt}`)), vt.push(R("p", w.state === "paused" ? "Claiming is paused for a moment. Your record is safe: try again later." : w.state === "class-full" || w.state === "not-open" ? "Claiming is not open for this record right now." : "Can’t check your award right now. Your plays still count: this updates by itself.", "ppp-mute"));
    mt ? (mt.append(...vt), h.replaceChildren(mt)) : h.replaceChildren(...vt);
  }
  function nx(c, h) {
    var Me;
    const w = document.querySelector(".ppp-skin");
    if (!w) return;
    if (!h && (H != null && H.showing()) && ((Me = c.award) != null && Me.cls) && ql(c.award.cls) && (c.busy || c.armed)) {
      const yt = ji(c.award.cls), en = R("span", "", "ppp-skin__t");
      en.append(R("b", `${yt.name} record · No. ${String(c.award.number ?? 0).padStart(4, "0")}`), R("span", "Xtrata Music Hero")), w.hidden = !1, w.replaceChildren(R("span", yt.mark, "ppp-skin__art ppp-skin__art--none"), en);
      return;
    }
    const p = !!h && (!!c.busy || c.armed);
    if (w.hidden = !p, !p || !h) {
      w.replaceChildren();
      return;
    }
    const G = Ma(h.player.cover), de = G ? R("img", "", "ppp-skin__art") : R("span", "♪", "ppp-skin__art ppp-skin__art--none");
    G && (de.src = G, de.alt = "");
    const $e = R("span", "", "ppp-skin__t");
    $e.append(R("b", h.player.title), R("span", h.mode === "arrive" && h.from ? `A gift from ${h.from}` : h.player.subtitle || "Your album")), w.replaceChildren(de, $e);
  }
  function $d(c, h, w) {
    var yt, en, vt, mt, At;
    const p = !!c.busy || c.armed, G = [...w];
    c.depositPending && c.arrival && G.push(Ad(c.arrival)), c.error ? G.push(R("p", c.error, c.error === zu ? "ppp-warn" : "ppp-bad")) : c.message && !p ? G.push(R("p", c.message, "ppp-cyan")) : c.notice && G.push(R("p", c.notice, "ppp-warn")), h.mode === "open" && Ot && ((yt = c.likeFunds) != null && yt.album) && c.likeFunds.low && !c.likeFunds.pending && G.push(R("p", "Likes are paused: My player needs a few plays to sign them.", "ppp-warn"));
    let de = "Kept on this device with Face ID or your passkey. No app or account needed.", $e = null, Me = null;
    if (h.mode === "locked")
      $e = { label: "Continue listening", run: () => {
        ot = ke(), l.unlock();
      } }, Me = { label: "Use a different passkey", run: () => {
        ot = null, l.unlock(!0);
      } };
    else if (h.mode === "arrive")
      if (c.step === "intro" && su($t) && $t.album === h.player.id) {
        const We = window.XtrataRadio, qt = Ur(h.player)[0], dt = $t.phase === "playing";
        $e = { label: dt && !!((vt = (en = We == null ? void 0 : We.getState) == null ? void 0 : en.call(We)) != null && vt.playing) ? "Pause" : dt ? "Carry on" : "Play the first song", run: () => {
          var nt, Kt;
          dt ? (nt = We == null ? void 0 : We.playPause) == null || nt.call(We) : qt && ((Kt = We == null ? void 0 : We.playToken) == null || Kt.call(We, qt.id));
        } }, Me = { label: "Make my player and hear it all", run: () => void l.create() }, de = "The first song is free. Nothing to set up yet.";
      } else if (c.step === "intro") {
        const We = $t.phase === "done" && $t.album === h.player.id;
        We && !G.length && G.push(R("p", "That was the first song. Make your player to hear the rest: one tap with Face ID or your fingerprint.", "ppp-cyan")), $e = { label: We ? "Keep listening" : "Open album", run: () => void l.create() }, Me = { label: "I've used Xtrata Music here before", run: () => void l.unlock(!0) };
      } else c.step === "locked" ? ($e = { label: "Open album", run: () => void l.unlock() }, Me = { label: "Use a different passkey", run: () => void l.unlock(!0) }) : c.step === "unsupported" ? G.push(R("p", "This browser cannot keep albums. Open the link in Safari or Chrome.", "ppp-warn")) : G.length || G.push(R("p", "Opening your album…", "ppp-cyan"));
    return {
      mode: h.mode,
      player: h.player,
      from: h.from,
      offered: h.offered,
      // A newcomer opening a gifted album: where they are, as three lights. Not for someone who already has a player.
      step: h.mode === "arrive" && c.step === "intro" ? 1 : void 0,
      plays: h.mode === "open" ? c.balance === void 0 ? null : c.giftPlays : void 0,
      playsComing: c.depositPending,
      status: G,
      primary: $e,
      secondary: Me,
      hint: $e ? de : void 0,
      asking: p,
      busy: !!c.busy,
      myPlays: S0(c),
      topUps: pu,
      canMake: !!((At = (mt = c.gate) == null ? void 0 : mt.gifts) != null && At.admin)
    };
  }
  const ks = document.getElementById("findBox"), A0 = document.getElementById("findBody"), wc = ks && A0 ? R_(A0, {
    load: () => fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((c) => c.ok ? c.json() : Promise.reject(new Error("catalogue unavailable"))).then((c) => U_(c == null ? void 0 : c.tracks, (h, w) => ({ title: jm(h, jr(w.title) ? "" : w.title), artist: Dm(h, w.artist || "") }))),
    play: (c) => {
      var h, w;
      (w = (h = window.XtrataRadio) == null ? void 0 : h.playToken) == null || w.call(h, c);
    },
    current: () => {
      var h, w, p, G;
      const c = Number((G = (p = (w = (h = window.XtrataRadio) == null ? void 0 : h.getState) == null ? void 0 : w.call(h)) == null ? void 0 : p.nowPlaying) == null ? void 0 : G.tokenId);
      return Number.isSafeInteger(c) ? c : null;
    },
    locked: () => {
      var c;
      return !!((c = l.snapshot().albumLock) != null && c.locked);
    },
    explicit: (c) => {
      var h, w;
      return !!((w = (h = window.XtrataRadio) == null ? void 0 : h.isExplicit) != null && w.call(h, c));
    },
    liked: (c) => $0().has(c),
    grid: document.documentElement.hasAttribute("data-skin"),
    // the new look lists artist names three across
    // ...and draws them in their own section of Browse, under the listener's albums
    artistsMount: document.documentElement.hasAttribute("data-skin") && document.getElementById("artistBox") || void 0,
    leaveAlbum: () => A(0)
  }) : null;
  ks == null || ks.addEventListener("toggle", () => {
    ks.open && (wc == null || wc.load());
  });
  let E0 = "";
  const $0 = () => {
    var h, w, p;
    const c = (p = (w = (h = window.XtrataRadio) == null ? void 0 : h.getState) == null ? void 0 : w.call(h)) == null ? void 0 : p.likes;
    return new Set(Array.isArray(c) ? c.map((G) => Number(G == null ? void 0 : G.tokenId)).filter(Number.isSafeInteger) : []);
  }, I0 = () => {
    var h, w, p, G, de;
    if (!wc || !(ks != null && ks.open)) return;
    const c = `${!!((h = l.snapshot().albumLock) != null && h.locked)}|${((de = (G = (p = (w = window.XtrataRadio) == null ? void 0 : w.getState) == null ? void 0 : p.call(w)) == null ? void 0 : G.nowPlaying) == null ? void 0 : de.tokenId) ?? ""}|${[...$0()].sort(($e, Me) => $e - Me).join(",")}`;
    c !== E0 && (E0 = c, wc.refresh());
  }, Id = /* @__PURE__ */ new Map();
  let C0 = !1, L0 = "";
  const T0 = () => {
    const c = window.XtrataRadio;
    return c != null && c.subscribe ? (c.subscribe((h) => {
      const w = h == null ? void 0 : h.nowPlaying;
      w && Number.isSafeInteger(Number(w.tokenId)) && Id.set(Number(w.tokenId), { title: w.title || void 0, artist: w.artist || void 0 });
      const p = `${(w == null ? void 0 : w.tokenId) ?? ""}|${!!(h != null && h.playing)}`;
      if (p !== L0 && (L0 = p, ct.render(), Gt()), I0(), O) {
        const G = `${(w == null ? void 0 : w.tokenId) ?? ""}|${!!(h != null && h.playing)}`;
        G !== oe && (oe = G, gt(l.snapshot()));
      }
      if (su($t)) {
        const G = !!(h != null && h.playing);
        fn({ kind: "now", track: w && w.tokenId != null ? String(w.tokenId) : null, playing: G, at: Date.now() }), G !== C0 && (C0 = G, gt(l.snapshot()));
      }
    }), !0) : !1;
  };
  if (!T0()) {
    const c = setInterval(() => {
      T0() && clearInterval(c);
    }, 500);
    setTimeout(() => clearInterval(c), 6e4);
  }
  window.addEventListener("xtrata:radio-listened", (c) => {
    const h = c.detail;
    if (su($t) && fn({ kind: "listened", at: Date.now() }), h && Number.isSafeInteger(h.song) && typeof h.id == "string" && /^[0-9a-f]{32}$/.test(h.id)) {
      ho();
      const w = ur(h.song, Id.get(h.song));
      l.onListened({ song: h.song, id: h.id, title: w.title || void 0, artist: w.artist || void 0 });
    }
  }), window.addEventListener("xtrata:wallet-changed", () => void l.refresh()), document.addEventListener("visibilitychange", () => {
    document.hidden || l.refresh();
  }), setInterval(() => {
    !document.hidden && (t || l.snapshot().step !== "off") && l.refresh();
  }, 15e3), l.refresh();
}
const eM = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0ibTcgNyAxMCAxME0xNyA3IDcgMTciIHN0cm9rZT0iIzI0MjYyOSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==", tM = () => {
  const e = !!window.chrome, t = window.navigator, n = t.vendor, r = typeof window.opr < "u", s = t.userAgent.includes("Edge"), o = /CriOS/.exec(t.userAgent), i = t.userAgent.includes("Mobile");
  return o ? !1 : e !== null && typeof e < "u" && n === "Google Inc." && r === !1 && s === !1 && i === !1;
}, nM = () => tM() ? "Chrome" : window.navigator.userAgent.includes("Firefox") ? "Firefox" : null, rM = () => window.navigator.userAgent.includes("Mobile") ? window.navigator.userAgent.includes("iPhone") ? "IOS" : "Android" : null, oM = '*,:after,:before{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;border:0 solid #e5e7eb;box-sizing:border-box}::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;}/*! tailwindcss v3.4.14 | MIT License | https://tailwindcss.com*/:after,:before{--tw-content:""}:host,html{-webkit-text-size-adjust:100%;font-feature-settings:normal;-webkit-tap-highlight-color:transparent;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-variation-settings:normal;line-height:1.5;-moz-tab-size:4;tab-size:4}body{line-height:inherit;margin:0}hr{border-top-width:1px;color:inherit;height:0}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-feature-settings:normal;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-size:1em;font-variation-settings:normal}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{border-collapse:collapse;border-color:inherit;text-indent:0}button,input,optgroup,select,textarea{font-feature-settings:inherit;color:inherit;font-family:inherit;font-size:100%;font-variation-settings:inherit;font-weight:inherit;letter-spacing:inherit;line-height:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dd,dl,fieldset,figure,h1,h2,h3,h4,h5,h6,hr,p,pre{margin:0}fieldset,legend{padding:0}menu,ol,ul{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{color:#9ca3af;opacity:1}[role=button],button{cursor:pointer}:disabled{cursor:default}audio,canvas,embed,iframe,img,object,svg,video{display:block;vertical-align:middle}img,video{height:auto;max-width:100%}[hidden]:where(:not([hidden=until-found])){display:none}:host{all:initial}.modal-container{color:#74777d;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol}.modal-body{-ms-overflow-style:none;scrollbar-width:none}.modal-body::-webkit-scrollbar{display:none}.sr-only{clip:rect(0,0,0,0);border-width:0;height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.static{position:static}.fixed{position:fixed}.inset-0{inset:0}.z-\\[8999\\]{z-index:8999}.z-\\[9000\\]{z-index:9000}.mx-auto{margin-left:auto;margin-right:auto}.mb-4{margin-bottom:1rem}.mb-5{margin-bottom:1.25rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.box-border{box-sizing:border-box}.flex{display:flex}.aspect-square{aspect-ratio:1/1}.h-full{height:100%}.max-h-\\[calc\\(100\\%-24px\\)\\]{max-height:calc(100% - 24px)}.w-full{width:100%}.max-w-full{max-width:100%}.flex-1{flex:1 1 0%}.basis-9{flex-basis:2.25rem}.cursor-default{cursor:default}.cursor-pointer{cursor:pointer}.flex-col{flex-direction:column}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-between{justify-content:space-between}.gap-3{gap:.75rem}.space-x-\\[5px\\]>:not([hidden])~:not([hidden]){--tw-space-x-reverse:0;margin-left:calc(5px*(1 - var(--tw-space-x-reverse)));margin-right:calc(5px*var(--tw-space-x-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(.75rem*var(--tw-space-y-reverse));margin-top:calc(.75rem*(1 - var(--tw-space-y-reverse)))}.space-y-\\[10px\\]>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(10px*var(--tw-space-y-reverse));margin-top:calc(10px*(1 - var(--tw-space-y-reverse)))}.overflow-hidden{overflow:hidden}.overflow-y-scroll{overflow-y:scroll}.rounded-2xl{border-radius:1rem}.rounded-\\[10px\\]{border-radius:10px}.rounded-full{border-radius:9999px}.rounded-xl{border-radius:.75rem}.rounded-b-none{border-bottom-left-radius:0;border-bottom-right-radius:0}.border{border-width:1px}.border-\\[\\#333\\]{--tw-border-opacity:1;border-color:rgb(51 51 51/var(--tw-border-opacity))}.border-\\[\\#EFEFF2\\]{--tw-border-opacity:1;border-color:rgb(239 239 242/var(--tw-border-opacity))}.bg-\\[\\#00000040\\]{background-color:#00000040}.bg-\\[\\#323232\\]{--tw-bg-opacity:1;background-color:rgb(50 50 50/var(--tw-bg-opacity))}.bg-gray-200{--tw-bg-opacity:1;background-color:rgb(229 231 235/var(--tw-bg-opacity))}.bg-gray-700{--tw-bg-opacity:1;background-color:rgb(55 65 81/var(--tw-bg-opacity))}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity:1;background-color:rgb(255 255 255/var(--tw-bg-opacity))}.p-1{padding:.25rem}.p-6{padding:1.5rem}.p-\\[14px\\]{padding:14px}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.py-1\\.5{padding-bottom:.375rem;padding-top:.375rem}.py-2{padding-bottom:.5rem;padding-top:.5rem}.align-text-bottom{vertical-align:text-bottom}.text-\\[9px\\]{font-size:9px}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-medium{font-weight:500}.leading-snug{line-height:1.375}.text-\\[\\#242629\\]{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.text-\\[\\#EFEFEF\\]{--tw-text-opacity:1;color:rgb(239 239 239/var(--tw-text-opacity))}.text-gray-500{--tw-text-opacity:1;color:rgb(107 114 128/var(--tw-text-opacity))}.shadow{--tw-shadow:0 1px 3px 0 rgba(0,0,0,.1),0 1px 2px -1px rgba(0,0,0,.1);--tw-shadow-colored:0 1px 3px 0 var(--tw-shadow-color),0 1px 2px -1px var(--tw-shadow-color)}.shadow,.shadow-\\[0_1px_2px_0_\\#0000000A\\]{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-\\[0_1px_2px_0_\\#0000000A\\]{--tw-shadow:0 1px 2px 0 #0000000a;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.shadow-\\[0_4px_5px_0_\\#00000005\\2c 0_16px_40px_0_\\#00000014\\]{--tw-shadow:0 4px 5px 0 #00000005,0 16px 40px 0 #00000014;--tw-shadow-colored:0 4px 5px 0 var(--tw-shadow-color),0 16px 40px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.outline-\\[\\#FFBD7A\\]{outline-color:#ffbd7a}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-duration:.15s;transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1)}.transition-colors{transition-duration:.15s;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity,1);transform:translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0) scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1)) rotate(var(--tw-enter-rotate,0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity,1);transform:translate3d(var(--tw-exit-translate-x,0),var(--tw-exit-translate-y,0),0) scale3d(var(--tw-exit-scale,1),var(--tw-exit-scale,1),var(--tw-exit-scale,1)) rotate(var(--tw-exit-rotate,0))}}.animate-in{--tw-enter-opacity:initial;--tw-enter-scale:initial;--tw-enter-rotate:initial;--tw-enter-translate-x:initial;--tw-enter-translate-y:initial;animation-duration:.15s;animation-name:enter}.fade-in{--tw-enter-opacity:0}.slide-in-from-bottom{--tw-enter-translate-y:100%}.hover\\:bg-\\[\\#0C0C0D\\]:hover{--tw-bg-opacity:1;background-color:rgb(12 12 13/var(--tw-bg-opacity))}.hover\\:bg-gray-100:hover{--tw-bg-opacity:1;background-color:rgb(243 244 246/var(--tw-bg-opacity))}.hover\\:text-\\[\\#242629\\]:hover{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.hover\\:text-white:hover{--tw-text-opacity:1;color:rgb(255 255 255/var(--tw-text-opacity))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover{--tw-shadow:0 1px 2px 0 #00000010;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover,.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{--tw-shadow:0 8px 16px 0 #00000020;--tw-shadow-colored:0 8px 16px 0 var(--tw-shadow-color)}.focus\\:underline:focus{text-decoration-line:underline}.focus\\:outline:focus{outline-style:solid}.focus\\:outline-\\[3px\\]:focus{outline-width:3px}.active\\:scale-95:active{--tw-scale-x:.95;--tw-scale-y:.95;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@media (min-width:768px){.md\\:max-h-\\[calc\\(100\\%-48px\\)\\]{max-height:calc(100% - 48px)}.md\\:w-\\[400px\\]{width:400px}.md\\:items-center{align-items:center}.md\\:justify-center{justify-content:center}.md\\:rounded-b-2xl{border-bottom-left-radius:1rem;border-bottom-right-radius:1rem}.md\\:zoom-in-50{--tw-enter-scale:.5}.md\\:slide-in-from-bottom-0{--tw-enter-translate-y:0px}}', q2 = class {
  constructor(e) {
    T5(this, e), this.defaultProviders = void 0, this.installedProviders = void 0, this.persistSelection = void 0, this.callback = void 0, this.cancelCallback = void 0;
  }
  handleSelectProvider(e) {
    this.persistSelection && WE(e), this.callback(sd(e));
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
    var r, s, o, i, a, u, d, f, l, g;
    return n === "IOS" ? (s = (r = e.iOSAppStoreUrl) !== null && r !== void 0 ? r : this.getBrowserUrl(e)) !== null && s !== void 0 ? s : e.webUrl : t === "Chrome" ? (i = (o = e.chromeWebStoreUrl) !== null && o !== void 0 ? o : this.getMobileUrl(e)) !== null && i !== void 0 ? i : e.webUrl : t === "Firefox" ? (u = (a = e.mozillaAddOnsUrl) !== null && a !== void 0 ? a : this.getMobileUrl(e)) !== null && u !== void 0 ? u : e.webUrl : n === "Android" ? (f = (d = e.googlePlayStoreUrl) !== null && d !== void 0 ? d : this.getBrowserUrl(e)) !== null && f !== void 0 ? f : e.webUrl : (g = (l = this.getBrowserUrl(e)) !== null && l !== void 0 ? l : e.webUrl) !== null && g !== void 0 ? g : this.getMobileUrl(e);
  }
  render() {
    const e = nM(), t = rM(), n = this.defaultProviders.filter(
      (o) => this.installedProviders.findIndex((i) => i.id === o.id) === -1
      // keep providers NOT already in installed list
    ), r = this.installedProviders.length > 0, s = n.length > 0;
    return Ct("div", { class: "modal-container animate-in fade-in fixed inset-0 z-[8999] box-border flex h-full w-full items-end bg-[#00000040] md:items-center md:justify-center" }, Ct("div", { class: "fixed inset-0 z-[8999]", onClick: () => this.handleCloseModal() }), Ct("div", { class: "modal-body animate-in md:zoom-in-50 slide-in-from-bottom md:slide-in-from-bottom-0 z-[9000] box-border flex max-h-[calc(100%-24px)] w-full max-w-full cursor-default flex-col overflow-y-scroll rounded-2xl rounded-b-none bg-white p-6 text-sm leading-snug shadow-[0_4px_5px_0_#00000005,0_16px_40px_0_#00000014] md:max-h-[calc(100%-48px)] md:w-[400px] md:rounded-b-2xl" }, Ct("div", { class: "flex flex-col space-y-[10px]" }, Ct("div", { class: "flex items-center" }, Ct("div", { class: "flex-1 text-xl font-medium text-[#242629]" }, "Connect a wallet"), Ct("button", { class: "rounded-full bg-transparent p-1 transition-colors hover:bg-gray-100 active:scale-95", onClick: () => this.handleCloseModal() }, Ct("span", { class: "sr-only" }, "Close popup"), Ct("img", { src: eM }))), r ? Ct("p", null, "Select the wallet you want to connect to.") : Ct("p", null, "You don't have any wallets in your browser that support this app. You need to install a wallet to proceed.")), !t && !e && Ct("div", { class: "mx-auto mt-4 rounded-xl bg-gray-200 px-3 py-1.5 text-sm font-medium text-gray-500" }, "Unfortunately, your browser isn't supported"), r && Ct("div", { class: "mt-6" }, Ct("p", { class: "mb-4 text-sm font-medium" }, "Installed wallets"), Ct("ul", { class: "space-y-3" }, this.installedProviders.map((o) => Ct("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, Ct("div", { class: "aspect-square basis-9 overflow-hidden" }, Ct("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), Ct("div", { class: "flex-1" }, Ct("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && Ct("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), Ct("button", { class: "rounded-[10px] border border-[#333] bg-[#323232] px-4 py-2 text-sm font-medium text-[#EFEFEF] shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-all hover:bg-[#0C0C0D] hover:text-white hover:shadow-[0_8px_16px_0_#00000020] focus:outline focus:outline-[3px] active:scale-95", onClick: () => this.handleSelectProvider(o.id) }, "Connect"))))), s && Ct("div", { class: "mt-6" }, r ? Ct("p", { class: "mb-4 text-sm font-medium" }, "Other wallets") : Ct("div", { class: "mb-5 flex justify-between" }, Ct("p", { class: "text-sm font-medium" }, "Recommended wallets"), Ct("a", { class: "flex cursor-pointer items-center space-x-[5px] text-xs transition-colors hover:text-[#242629] hover:underline focus:underline", href: "https://docs.hiro.so/what-is-a-wallet", rel: "noopener noreferrer", target: "_blank" }, Ct("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 16 16", fill: "none" }, Ct("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M8.006 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" }), Ct("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M5.97 5.9a2.1 2.1 0 0 1 4.08.7c0 1.4-2.1 2.1-2.1 2.1M8.006 11.5h.01" })), Ct("p", null, "What is a wallet? ", Ct("span", { class: "align-text-bottom text-[9px]" }, "↗")))), Ct("ul", { class: "space-y-3" }, n.map((o) => Ct("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, Ct("div", { class: "aspect-square basis-9 overflow-hidden" }, Ct("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), Ct("div", { class: "flex-1" }, Ct("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && Ct("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), this.getInstallUrl(o, e, t) && Ct("a", { class: "rounded-[10px] border border-[#EFEFF2] px-4 py-2 text-sm font-medium shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-colors hover:text-[#242629] hover:shadow-[0_1px_2px_0_#00000010] focus:outline focus:outline-[3px] active:scale-95", href: this.getInstallUrl(o, e, t), rel: "noopener noreferrer", target: "_blank" }, o.id === "AsignaProvider" ? "Open" : "Install", " →")))))));
  }
  static get assetsDirs() {
    return ["assets"];
  }
  get modalEl() {
    return d5(this);
  }
};
q2.style = oM;
const sM = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  connect_modal: q2
}, Symbol.toStringTag, { value: "Module" }));
